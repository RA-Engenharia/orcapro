/*RA:611666c7e62512ce811429cf85ad4c94:8d78d10c2e449095463f23fc9c6a1ecf*/
(function (a) {
"use strict";
var b = "1.0";
var c = 1e10;
function d(La, Ma) { if (a[La]) return a[La]; if (typeof require === "function") { try { return require(Ma); } catch (Na) {} } return null; }
function e() { return d("PerfisAco", "./perfisaco.js"); }
function f() { return d("AcoMateriais", "./acomateriais.js"); }
function g(La, Ma) { if (La == null || La === "") return Ma; var Na = Number(La); return isFinite(Na) ? Na : Ma; }
function h(La) { return Array.isArray(La) ? La : []; }
function i(La) { return typeof La === "number" && isFinite(La); }
function j(La) { return new Error("AcoCype: " + La); }
function k(La, Ma) { if (!i(La)) return "—"; Ma = Ma == null ? 2 : Ma; var Na = Math.pow(10, Ma), Oa = Math.round(La * Na) / Na; if (Oa === 0) Oa = 0; return Oa.toFixed(Ma).replace(".", ","); }
function l(La) { return i(La) ? k(La * 100, 1) + " %" : "—"; }
function m(La) { return String(La == null ? "" : La).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(La) { var Ma = []; La.forEach(function (Na) { if (Ma.indexOf(Na) < 0) Ma.push(Na); }); return Ma; }
function o(La, Ma) { return [La[0] - Ma[0], La[1] - Ma[1], La[2] - Ma[2]]; }
function p(La, Ma) { return La[0] * Ma[0] + La[1] * Ma[1] + La[2] * Ma[2]; }
function q(La, Ma) { return [La[1] * Ma[2] - La[2] * Ma[1], La[2] * Ma[0] - La[0] * Ma[2], La[0] * Ma[1] - La[1] * Ma[0]]; }
function r(La) { return Math.sqrt(p(La, La)); }
function s(La, Ma) { return [La[0] * Ma, La[1] * Ma, La[2] * Ma]; }
function t(La) { var Ma = r(La); return Ma > 0 ? s(La, 1 / Ma) : [0, 0, 0]; }
function u(La) { var Ma = Math.round(La * 1e6) / 1e6; return Ma === 0 ? 0 : Ma; }
function v(La) { return [La[2], La[0], La[1]]; }
var w = ["uz", "ux", "uy", "rz", "rx", "ry"];
var x = ["DX", "DY", "DZ", "GX", "GY", "GZ"];
function y(La) {
var Ma = t(o(La.j.o, La.i.o)), Na = Array.isArray(La.b.vy) && La.b.vy.length === 3 ? La.b.vy.map(function (Qa) { return g(Qa, 0); }) : null;
if (!Na || !(r(Na) > 0) || r(q(Ma, t(Na))) < 1e-3) Na = Math.abs(Ma[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var Oa = t(o(Na, s(Ma, p(Na, Ma)))), Pa = q(Ma, Oa);
return { x: Ma, y: Oa, z: Pa };
}
function z(La) {
var Ma = t(o(La.j.c, La.i.c)), Na = Math.sqrt(Ma[0] * Ma[0] + Ma[1] * Ma[1]);
var Oa = Na < 1e-6 ? [0, 1, 0] : t([-Ma[2] * Ma[0], -Ma[2] * Ma[1], 1 - Ma[2] * Ma[2]]);
return { x: Ma, y: q(Oa, Ma), z: Oa };
}
function A(La) {
if (!Array.isArray(La.b.vy)) return null;
var Ma = p(v(y(La).y), z(La).z);
return Math.abs(Ma) < 0.5 ? 0 : (Ma > 0 ? 1 : -1);
}
var B = [
{ id: "PILAR", desc: "pilares dos pórticos" },
{ id: "VIGA", desc: "vigas de cobertura (do beiral à cumeeira)" },
{ id: "TAPAMENTO", desc: "colunas de tapamento dos oitões" },
{ id: "TERCA", desc: "terças (escoras da cobertura, biarticuladas)", escora: true },
{ id: "BEIRAL", desc: "escoras do beiral (biarticuladas)", escora: true },
{ id: "TRAVESSA", desc: "travessas das paredes laterais (biarticuladas)", escora: true },
{ id: "TRAVESSA_OITAO", desc: "travessas dos oitões (biarticuladas)", escora: true },
{ id: "PORTICO_TRAV", desc: "vigas do pórtico de travamento (beiral, ligação rígida)" },
{ id: "CONTRAV_PAREDE", desc: "contraventamento em X das paredes (só tração)", tirante: true },
{ id: "CONTRAV_COB", desc: "contraventamento em X da cobertura (só tração)", tirante: true },
{ id: "OUTRAS", desc: "outras barras" }
];
var C = {}; B.forEach(function (La, Ma) { La.ordem = Ma; C[La.id] = La; });
function D(La, Ma) {
if (Ma) return Ma.papel === "pilar" ? "PILAR" : Ma.papel === "viga" ? "VIGA" : Ma.papel === "tapamento" ? "TAPAMENTO" : "OUTRAS";
var Na = String(La.id);
if (La.papel === "contravento" || La.tracao) return /^XC/.test(Na) ? "CONTRAV_COB" : "CONTRAV_PAREDE";
if (/^ES/.test(Na)) return "TERCA";
if (/^BE/.test(Na)) return "BEIRAL";
if (/^TR[LR]/.test(Na)) return "TRAVESSA";
if (/^TO/.test(Na)) return "TRAVESSA_OITAO";
if (/^PT/.test(Na)) return "PORTICO_TRAV";
return "OUTRAS";
}
function E(La, Ma) { La = String(La).replace(",", "."); if (Ma && La.indexOf(".") < 0) La += ".0"; return La; }
function F(La) {
var Ma = String(La == null ? "" : La).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""), Na, Oa = e();
if (!Ma) return { nome: "", catalogo: null, certeza: "nenhuma", obs: "perfil sem nome" };
Na = /^(W|HP) ?(\d+) ?[xX×] ?(\d+(?:[.,]\d+)?) Gerdau$/.exec(Ma);
if (Na) return { nome: Na[1] + " " + Na[2] + " x " + E(Na[3], true), catalogo: "Açominas", certeza: "alta",
obs: "laminado Gerdau (antiga Açominas): biblioteca de perfis laminados do CYPE, catálogo Açominas" };
Na = /^(\d+) ?x ?(\d+(?:[.,]\d+)?) kg\/m \((I|H|HP)\) ArcelorMittal$/i.exec(Ma);
if (Na) {
var Pa = Oa && Oa.obter ? Oa.obter(Ma) : null, Qa = Pa && Pa.par ? F(Pa.par) : null;
return { nome: Qa && Qa.certeza === "alta" ? Qa.nome : (Na[3].toUpperCase() === "HP" ? "HP" : "W") + " " + Na[1] + " x " + E(Na[2], true), catalogo: "Açominas", certeza: "media",
obs: "perfil ArcelorMittal: mesmo W/HP nominal do catálogo Açominas" + (Pa && Pa.par ? " (" + Pa.par + ")" : "") + " — conferir d, bf, tw e tf" };
}
Na = /^(W|HP)(\d+)X(\d+(?:\.\d+)?)$/i.exec(Ma);
if (Na) {
var Ra = Na[1].toUpperCase(), Sa = Ra + " " + Na[2] + " x " + E(Na[3], true).replace(".", ",") + " Gerdau";
if (Oa && Oa.obter && Oa.obter(Sa)) return { nome: Ra + " " + Na[2] + " x " + E(Na[3], true), catalogo: "Açominas", certeza: "media", obs: "perfil da base AISC: o " + Ra + " de mesmo nome do catálogo Açominas tem as mesmas dimensões nominais — conferir" };
return { nome: Ra + Na[2] + "x" + Na[3], catalogo: "AISC (conferir no CYPE)", certeza: "baixa", obs: "procure pelo nome/dimensões na biblioteca AISC do CYPE ou crie a seção com as propriedades do roteiro" };
}
Na = /^(CS|CVS|VS) ?(\d+) ?[xX×] ?(\d+(?:[.,]\d+)?)$/i.exec(Ma);
if (Na) return { nome: Na[1].toUpperCase() + " " + Na[2] + "x" + E(Na[3], false), catalogo: "USIMINAS", certeza: "alta", obs: "soldado NBR 5884: biblioteca de perfis soldados do CYPE, catálogo USIMINAS" };
Na = /^(CE|CVE|VE) ?(\d+) ?[xX×] ?(\d+(?:[.,]\d+)?)$/i.exec(Ma);
if (Na) return { nome: Na[1].toUpperCase() + " " + Na[2] + "x" + E(Na[3], false), catalogo: "USIMINAS (conferir)", certeza: "baixa", obs: "eletrossoldado: o padrão de nome no CYPE não foi confirmado — procure pelas dimensões" };
Na = /^Barra redonda ?Ø ?(\d+(?:[.,]\d+)?) ?mm$/i.exec(Ma) || /^BR .*\(D ?(\d+(?:[.,]\d+)?) ?mm\)/i.exec(Ma);
if (Na) return { nome: "Redondo " + E(Na[1], false) + " mm", catalogo: "barras redondas (tirante)", certeza: "baixa",
obs: "no CYPE: tipo TIRANTE com barra redonda (varão) Ø " + k(g(String(Na[1]).replace(",", "."), 0), 1) + " mm; se o diâmetro não existir na série, use o comercial igual ou maior ou uma seção genérica de mesma área" };
Na = /^(TC|TQ|TR) (.+?) (VMB|Tuper)$/i.exec(Ma);
if (Na) return { nome: Na[1].toUpperCase() + " " + Na[2].replace(/,/g, ".").replace(/ ?x ?/g, "x"), catalogo: "tubos (" + Na[3] + ") — conferir", certeza: "baixa", obs: "tubo: o padrão de nome do catálogo do CYPE não foi confirmado — procure pelas dimensões" };
Na = /^(Ue|Ze|U|Z|L) (\d+(?:[.,]\d+)?(?: x \d+(?:[.,]\d+)?)+)( Isoeste)?$/.exec(Ma);
if (Na && !/"/.test(Ma)) return { nome: Na[1] + " " + Na[2].replace(/,/g, ".").replace(/ x /g, "x"), catalogo: "formados a frio (NBR 6355) — conferir", certeza: "baixa", obs: "formado a frio: procure pelas dimensões na série de perfis conformados/formados a frio do CYPE" };
Na = /^(L|U|I) (.+) (Gerdau|ArcelorMittal)$/.exec(Ma);
if (Na) return { nome: Ma.replace(/ (Gerdau|ArcelorMittal)$/, "").replace(/,/g, "."), catalogo: "laminados (" + Na[3] + ") — conferir", certeza: "baixa", obs: "laminado em polegadas/cantoneira: procure pelas dimensões na biblioteca do CYPE" };
if (/^Ter[cç]a \(escora\)$/i.test(Ma)) return { nome: "TERCA (definir no CYPE)", catalogo: null, certeza: "nenhuma", obs: "seção PROVISÓRIA do OrçaPRO (escora só de força normal): o perfil real vem do dimensionamento das terças (NBR 14762)" };
return { nome: L(Ma), catalogo: null, certeza: "nenhuma", obs: "sem equivalente conhecido no CYPE: crie uma seção genérica com as propriedades do roteiro" };
}
function G(La) {
if (!La || typeof La !== "object") throw j("resultado do cálculo ausente.");
var Ma = La.modelo && La.modelo.modelo && La.modelo.modelo.nos ? La.modelo : (La.modelo && Array.isArray(La.modelo.nos) && La.layout ? La : null);
if (!Ma) throw j(La.ok === false ? "o cálculo não terminou (" + (La.motivo || (La.problemas && La.problemas[0] && La.problemas[0].texto) || "sem modelo") + ") — não há o que exportar." : "resultado sem o modelo de cálculo (r.modelo.modelo).");
var Na = Ma.modelo, Oa = { r: La === Ma ? {} : La, G: Ma, mod: Na, L: Ma.layout || {}, par: Ma.par || {}, nos: [], porId: {}, barras: [], barraPorId: {}, membroDaBarra: {}, apoios: [], apoioDoNo: {} };
h(Na.nos).forEach(function (Pa, Qa) {
if (!Pa || typeof Pa !== "object" || Pa.id == null) throw j("nó na posição " + (Qa + 1) + " inválido — modelo incompleto (amostra enxugada?).");
if (!i(Pa.x) || !i(Pa.y) || !i(Pa.z)) throw j("nó " + Pa.id + " com coordenada inválida.");
var Ra = String(Pa.id); if (Oa.porId[Ra]) throw j("nó repetido: " + Ra + ".");
var Sa = { id: Ra, num: Oa.nos.length + 1, o: [Pa.x, Pa.y, Pa.z] }; Sa.c = v(Sa.o).map(u);
Oa.nos.push(Sa); Oa.porId[Ra] = Sa;
});
if (!Oa.nos.length) throw j("modelo sem nós.");
h(Na.barras).forEach(function (Pa, Qa) {
if (!Pa || typeof Pa !== "object" || Pa.id == null) throw j("barra na posição " + (Qa + 1) + " inválida — modelo incompleto (amostra enxugada?).");
var Ra = String(Pa.id); if (Oa.barraPorId[Ra]) throw j("barra repetida: " + Ra + ".");
var Sa = Oa.porId[String(Pa.i)], Ta = Oa.porId[String(Pa.j)];
if (!Sa || !Ta) throw j("a barra " + Ra + " liga um nó que não existe (" + Pa.i + " → " + Pa.j + ").");
if (Sa === Ta) throw j("a barra " + Ra + " tem as duas pontas no mesmo nó.");
var Ua = r(o(Ta.o, Sa.o)); if (!(Ua > 1e-6)) throw j("a barra " + Ra + " tem comprimento nulo.");
var Va = { id: Ra, num: Oa.barras.length + 1, b: Pa, i: Sa, j: Ta, L: Ua };
Oa.barras.push(Va); Oa.barraPorId[Ra] = Va;
});
if (!Oa.barras.length) throw j("modelo sem barras.");
h(Ma.membros).forEach(function (Pa) { h(Pa && Pa.segs).forEach(function (Qa) { Oa.membroDaBarra[String(Qa)] = Pa; }); });
h(Na.apoios).forEach(function (Pa) {
var Qa = Pa && Oa.porId[String(Pa.no)]; if (!Qa) throw j("apoio em nó que não existe: " + (Pa && Pa.no) + ".");
Oa.apoios.push({ no: Qa, a: Pa }); Oa.apoioDoNo[Qa.id] = Pa;
});
Oa.barras.forEach(function (Pa) {
Pa.membro = Oa.membroDaBarra[Pa.id] || null;
Pa.etiqueta = D(Pa.b, Pa.membro);
Pa.sec = J(Oa, Pa);
Pa.aco = I(Oa, Pa);
Pa.lado = A(Pa);
Pa.giro = Pa.lado === 0 ? 90 : 0;
});
return Oa;
}
function H(La) { var Ma = f(), Na = Ma && La && Ma.aco ? Ma.aco(La) : null; return Na || (La ? { id: La } : null); }
function I(La, Ma) {
var Na = La.G.grupos || {}, Oa = La.par.acos || {};
if (Ma.membro && Ma.membro.aco) return Ma.membro.aco;
if (C[Ma.etiqueta].tirante) return (Na.contravento && Na.contravento.aco) || H(Oa.barra || "ASTM A36");
if (Ma.etiqueta === "PORTICO_TRAV") return (Na.viga && Na.viga.aco) || H(Oa.perfil);
if (C[Ma.etiqueta].escora) return H(Oa.frio || "NBR 6650 CF-26");
return H(Oa.perfil || "ASTM A572 Gr.50");
}
function J(La, Ma) {
var Na = La.G.secoes || {}, Oa = Ma.etiqueta, Pa = null;
if (Ma.membro && Ma.membro.secao) Pa = Ma.membro.secao;
else if (C[Oa].escora) Pa = Na.escora || null;
else if (Oa === "PORTICO_TRAV") Pa = Na.viga || null;
else if (C[Oa].tirante) Pa = Na.contravento || null;
var Qa = Pa && i(Pa.A) ? Pa.A : g(Ma.b.secao && Ma.b.secao.A, null);
var Ra = Pa && Pa.nome ? String(Pa.nome) : null;
var Sa = !Pa || !Pa.mm;
var Ta = Ra && !Sa ? F(Ra) : { nome: Oa + " (definir no CYPE)", catalogo: null, certeza: "nenhuma",
obs: Ra ? "seção PROVISÓRIA do OrçaPRO (\"" + Ra + "\", escora só de força normal, A = " + k(Qa * 1e4, 2) + " cm²): o perfil real vem do dimensionamento à parte (NBR 14762)" : "barra sem seção identificada no modelo" };
if (Sa && Ra) Ta.nome = Oa + " (definir no CYPE)";
var Ua = Sa ? "ETQ:" + Oa : "SEC:" + Ra;
return { s: Pa, nome: Ra || "(sem seção)", cype: Ta, provisoria: Sa, chave: Ua, A: Qa, massa: Pa && i(Pa.massa) ? Pa.massa : null,
forma: Pa ? Pa.forma : null, mm: Pa && Pa.mm ? Pa.mm : null, cat: Pa && Pa.cat ? Pa.cat : null };
}
var K = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n",
"Á": "A", "À": "A", "Â": "A", "Ã": "A", "Ä": "A", "É": "E", "Ê": "E", "È": "E", "Í": "I", "Ó": "O", "Ô": "O", "Õ": "O", "Ö": "O", "Ú": "U", "Ü": "U", "Ç": "C", "Ñ": "N",
"Ø": "D", "ø": "d", "×": "x", "·": ".", "º": "o", "ª": "a", "°": "o", "²": "2", "³": "3", "—": "-", "–": "-", "−": "-", "→": "->", "’": "'", "‘": "'", "“": "\"", "”": "\"", "…": "...", "µ": "u", "Δ": "D", "λ": "l", "β": "b", "γ": "g", "ψ": "psi" };
function L(La) {
La = String(La == null ? "" : La); var Ma = "";
for (var Na = 0; Na < La.length; Na++) { var Oa = La.charAt(Na), Pa = La.charCodeAt(Na); if (Pa >= 32 && Pa < 127) Ma += Oa; else if (K[Oa] != null) Ma += K[Oa]; else if (Pa === 9 || Pa === 10 || Pa === 13) Ma += " "; else Ma += "?"; }
return Ma;
}
function M(La) { return La == null ? "$" : "'" + L(La).replace(/\\/g, "\\\\").replace(/'/g, "''") + "'"; }
function N(La) {
if (!i(La)) throw j("número inválido no IFC (" + La + ").");
if (La === 0) return "0.";
var Ma = Math.abs(La), Na;
if (Ma >= 1e-3 && Ma < 1e9) {
Na = String(Math.round(La * 1e9) / 1e9);
if (/e/i.test(Na)) Na = La.toFixed(9).replace(/0+$/, "");
return Na.indexOf(".") < 0 ? Na + "." : Na;
}
var Oa = La.toExponential(9).split("e"), Pa = Oa[0].replace(/0+$/, ""), Qa = parseInt(Oa[1], 10);
if (Pa.indexOf(".") < 0) Pa += ".";
return Pa + "E" + (Qa < 0 ? "-" : "+") + (Math.abs(Qa) < 10 ? "0" : "") + Math.abs(Qa);
}
function O(La) { return "(" + La.join(",") + ")"; }
function P(La, Ma) { var Na = (La >>> 16) & 0xffff, Oa = La & 0xffff, Pa = (Ma >>> 16) & 0xffff, Qa = Ma & 0xffff; return ((Oa * Qa) + (((Na * Qa + Oa * Pa) << 16) >>> 0)) >>> 0; }
function Q(La) { La ^= La >>> 16; La = P(La, 0x85ebca6b); La ^= La >>> 13; La = P(La, 0xc2b2ae35); La ^= La >>> 16; return La >>> 0; }
function R(La, Ma) {
var Na = (0x811c9dc5 ^ Ma) >>> 0;
for (var Oa = 0; Oa < La.length; Oa++) { var Pa = La.charCodeAt(Oa); Na = P((Na ^ (Pa & 0xff)) >>> 0, 0x01000193); Na = P((Na ^ (Pa >>> 8)) >>> 0, 0x01000193); }
return Q((Na ^ La.length) >>> 0);
}
var S = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
function T(La, Ma) { var Na = ""; for (var Oa = 0; Oa < Ma; Oa++) { Na = S.charAt(La % 64) + Na; La = Math.floor(La / 64); } return Na; }
function U(La) {
var Ma = [], Na = [0x9e3779b9, 0x7f4a7c15, 0x94d049bb, 0xbf58476d];
for (var Oa = 0; Oa < 4; Oa++) { var Pa = R(La, Na[Oa]); Ma.push((Pa >>> 24) & 255, (Pa >>> 16) & 255, (Pa >>> 8) & 255, Pa & 255); }
Ma[6] = (Ma[6] & 0x0f) | 0x40; Ma[8] = (Ma[8] & 0x3f) | 0x80;
var Qa = T(Ma[0], 2);
for (var Ra = 1; Ra < 16; Ra += 3) Qa += T(Ma[Ra] * 65536 + Ma[Ra + 1] * 256 + Ma[Ra + 2], 4);
return Qa;
}
function V(La) {
var Ma = La instanceof Date ? La.getTime() : (typeof La === "number" ? La : (typeof La === "string" ? Date.parse(La) : NaN));
if (!i(Ma)) Ma = Date.now();
return new Date(Ma);
}
function W(La) { return (La < 10 ? "0" : "") + La; }
function X(La) { return La.getUTCFullYear() + "-" + W(La.getUTCMonth() + 1) + "-" + W(La.getUTCDate()) + "T" + W(La.getUTCHours()) + ":" + W(La.getUTCMinutes()) + ":" + W(La.getUTCSeconds()); }
function Y(La) { return W(La.getUTCDate()) + "/" + W(La.getUTCMonth() + 1) + "/" + La.getUTCFullYear(); }
function Z(La) {
return w.map(function (Ma) { var Na = La[Ma]; if (Na === true) return c; if (typeof Na === "number" && Na > 0) return Na * 1000; return 0; });
}
function _(La) {
var Ma = La.slice(0, 3).every(function (Qa) { return Qa === c; }), Na = La[3] === c, Oa = La[4] === c, Pa = La[5] === c;
if (Ma && !Na && !Oa && !Pa) return "Articulado";
if (Ma && !Na && !Oa && Pa) return "Articulado - giro em Z impedido";
if (Ma && Na && !Oa && Pa) return "Engastado no plano YZ (portico) - giro em Y livre";
if (Ma && Na && Oa && Pa) return "Engastado";
return "Vinculo " + x.map(function (Qa, Ra) { return Qa + (La[Ra] === c ? "=fixo" : (La[Ra] > 0 ? "=mola" : "=livre")); }).join(" ");
}
function $(La) { return [c, c, c, La.rx ? 0 : c, La.ry ? 0 : c, La.rz ? 0 : c]; }
function aa(La) { return !!(La && (La.rx || La.ry || La.rz)); }
function ba(La, Ma, Na, Oa) {
var Pa = Ma.mm, Qa = Ma.cat || {}, Ra = Ma.forma, Sa = function (Wa) { return g(Wa, 0) / 1000; };
if (Pa && Ra === "I" && Pa.bf > 0 && Pa.d > 0 && Pa.tw > 0 && Pa.tf > 0 && Pa.tf < Pa.d / 2 && Pa.tw < Pa.bf) {
var Ta = Pa.r > 0 && Pa.r <= (Pa.bf - Pa.tw) / 2 && Pa.r <= (Pa.d - 2 * Pa.tf) / 2;
return La.add("IFCISHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Pa.bf)) + "," + N(Sa(Pa.d)) + "," + N(Sa(Pa.tw)) + "," + N(Sa(Pa.tf)) + "," + (Ta ? N(Sa(Pa.r)) : "$") + ")");
}
if (Pa && Ra === "U" && Pa.d > 0 && Pa.bf > 0 && Pa.tw > 0 && Pa.tf > 0 && Pa.tf < Pa.d / 2 && Pa.tw < Pa.bf)
return La.add("IFCUSHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Pa.d)) + "," + N(Sa(Pa.bf)) + "," + N(Sa(Pa.tw)) + "," + N(Sa(Pa.tf)) + ",$,$,$,$)");
if (Ra === "L" && Qa.a > 0 && Qa.t > 0 && Qa.t < Qa.a && (!(Qa.b > 0) || Qa.t < Qa.b))
return La.add("IFCLSHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Qa.a)) + "," + (Qa.b > 0 ? N(Sa(Qa.b)) : "$") + "," + N(Sa(Qa.t)) + ",$,$,$,$,$)");
if (Pa && Ra === "circ" && Pa.d > 0) return La.add("IFCCIRCLEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Pa.d) / 2) + ")");
if (Pa && Ra === "tubo-circ" && Pa.D > 0 && Pa.t > 0 && Pa.t < Pa.D / 2)
return La.add("IFCCIRCLEHOLLOWPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Pa.D) / 2) + "," + N(Sa(Pa.t)) + ")");
if (Pa && Ra === "tubo-ret" && Pa.b > 0 && Pa.h > 0 && Pa.t > 0 && Pa.t < Math.min(Pa.b, Pa.h) / 2)
return La.add("IFCRECTANGLEHOLLOWPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Pa.b)) + "," + N(Sa(Pa.h)) + "," + N(Sa(Pa.t)) + ",$,$)");
if (Ra === "frio" && Qa.bw > 0 && Qa.bf > 0 && Qa.t > 0) {
var Ua = Qa.tipoFrio;
if (Ua === "Ue" && Qa.D > 0 && Qa.D < Qa.bw / 2 && Qa.t < Qa.bf / 2 && Qa.t < Qa.bw / 2)
return La.add("IFCCSHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Qa.bw)) + "," + N(Sa(Qa.bf)) + "," + N(Sa(Qa.t)) + "," + N(Sa(Qa.D)) + ",$,$)");
if (Ua === "U" && Qa.t < Qa.bw / 2 && Qa.t < Qa.bf)
return La.add("IFCUSHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Qa.bw)) + "," + N(Sa(Qa.bf)) + "," + N(Sa(Qa.t)) + "," + N(Sa(Qa.t)) + ",$,$,$,$)");
if (/^Z/.test(Ua || "") && Qa.t < Qa.bw / 2)
return La.add("IFCZSHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Qa.bw)) + "," + N(Sa(Qa.bf)) + "," + N(Sa(Qa.t)) + "," + N(Sa(Qa.t)) + ",$,$)");
if (Ua === "L" && Qa.t < Qa.bw && Qa.t < Qa.bf)
return La.add("IFCLSHAPEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(Sa(Qa.bw)) + "," + N(Sa(Qa.bf)) + "," + N(Sa(Qa.t)) + ",$,$,$,$,$)");
}
var Va = i(Ma.A) && Ma.A > 0 ? Math.sqrt(Ma.A) : 0.01;
return La.add("IFCRECTANGLEPROFILEDEF(.AREA.," + M(Na) + "," + Oa + "," + N(u(Va)) + "," + N(u(Va)) + ")");
}
function ca() { this.l = []; this.n = 0; }
ca.prototype.add = function (La) { this.n++; this.l.push("#" + this.n + "=" + La + ";"); return "#" + this.n; };
function da(La, Ma) {
var Na = G(La), Oa = Ma || {}, Pa = new ca(), Qa = V(Oa.data);
var Ra = Oa.obra || ("Galpao " + k(Na.L.vao, 2) + " x " + k(Na.L.Lt, 2) + " m");
var Sa = "OrcaPRO|" + L(Ra) + "|" + Na.nos.length + "|" + Na.barras.length + "|";
var Ta = Oa.comRotulas !== false;
var Ua = Oa.arquivo || "galpao-orcapro.ifc";
var Va = Pa.add("IFCPERSON($,$," + M(Oa.autor || "OrcaPRO") + ",$,$,$,$,$)");
var Wa = Pa.add("IFCORGANIZATION($," + M(Oa.organizacao || "RA Engenharia") + ",$,$,$)");
var Xa = Pa.add("IFCPERSONANDORGANIZATION(" + Va + "," + Wa + ",$)");
var Ya = Pa.add("IFCAPPLICATION(" + Wa + "," + M(b) + ",'OrcaPRO - exportacao CYPE 3D','OrcaPRO')");
var Za = Pa.add("IFCOWNERHISTORY(" + Xa + "," + Ya + ",$,.ADDED.,$,$,$," + Math.floor(Qa.getTime() / 1000) + ")");
var _a = Pa.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"), $a = Pa.add("IFCSIUNIT(*,.FORCEUNIT.,.KILO.,.NEWTON.)");
var ab = Pa.add("IFCUNITASSIGNMENT((" + _a + "," + $a + "))");
var bb = Pa.add("IFCCARTESIANPOINT((0.,0.,0.))"), cb = Pa.add("IFCAXIS2PLACEMENT3D(" + bb + ",$,$)");
var db = Pa.add("IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05," + cb + ",$)");
var eb = Pa.add("IFCPROJECT('" + U(Sa + "projeto") + "'," + Za + "," + M(Ra) + "," + M("Exportado do OrcaPRO para o CYPE 3D (modelo analitico)") + ",$,$,$,(" + db + ")," + ab + ")");
var fb = Pa.add("IFCSTRUCTURALANALYSISMODEL('" + U(Sa + "modelo") + "'," + Za + ",'Modelo analitico'," +
M("OrcaPRO - galpao " + k(Na.L.vao, 2) + " x " + k(Na.L.Lt, 2) + " m; eixos: X = comprimento, Y = vao, Z = vertical") + ",$,.LOADING_3D.,$,$,$)");
if (Oa.comEdificio) {
var gb = Pa.add("IFCSITE('" + U(Sa + "site") + "'," + Za + ",'Terreno',$,$,$,$,$,.ELEMENT.,$,$,$,$,$)");
var hb = Pa.add("IFCBUILDING('" + U(Sa + "edificio") + "'," + Za + "," + M(Ra) + ",$,$,$,$,$,.ELEMENT.,$,$,$)");
Pa.add("IFCRELAGGREGATES('" + U(Sa + "agr1") + "'," + Za + ",$,$," + eb + ",(" + gb + "))");
Pa.add("IFCRELAGGREGATES('" + U(Sa + "agr2") + "'," + Za + ",$,$," + gb + ",(" + hb + "))");
Pa.add("IFCRELSERVICESBUILDINGS('" + U(Sa + "serve") + "'," + Za + ",$,$," + fb + ",(" + hb + "))");
}
var ib = {};
function jb(Ab) {
var Bb = Z(Ab), Cb = Bb.join("|");
if (!ib[Cb]) ib[Cb] = Pa.add("IFCBOUNDARYNODECONDITION(" + M(_(Bb)) + "," + Bb.map(N).join(",") + ")");
return ib[Cb];
}
var kb = {}, lb = {};
Na.nos.forEach(function (Ab) {
var Bb = Pa.add("IFCCARTESIANPOINT((" + Ab.c.map(N).join(",") + "))");
var Cb = Pa.add("IFCVERTEXPOINT(" + Bb + ")"); lb[Ab.id] = Cb;
var Db = Pa.add("IFCTOPOLOGYREPRESENTATION(" + db + ",'Reference','Vertex',(" + Cb + "))");
var Eb = Pa.add("IFCPRODUCTDEFINITIONSHAPE($,$,(" + Db + "))");
var Fb = Pa.add("IFCLOCALPLACEMENT($," + cb + ")");
var Gb = Na.apoioDoNo[Ab.id];
kb[Ab.id] = Pa.add("IFCSTRUCTURALPOINTCONNECTION('" + U(Sa + "no:" + Ab.id) + "'," + Za + "," + M(Ab.id) + "," + M("no " + Ab.num + (Gb ? " - apoio" : "")) + ",$," + Fb + "," + Eb + "," + (Gb ? jb(Gb) : "$") + ")");
});
var mb = {}, nb = {}, ob = {};
function pb(Ab) { var Bb = Ab.map(function (Cb) { return u(Cb).toFixed(6); }).join(","); if (!ob[Bb]) ob[Bb] = Pa.add("IFCDIRECTION((" + Ab.map(function (Cb) { return N(u(Cb)); }).join(",") + "))"); return ob[Bb]; }
function qb(Ab) {
var Bb = $(Ab), Cb = Bb.join("|");
if (!mb[Cb]) mb[Cb] = Pa.add("IFCBOUNDARYNODECONDITION(" + M(Bb[3] === 0 ? "Rotula (giros livres)" : "Rotula (torcao presa)") + "," + Bb.map(N).join(",") + ")");
return mb[Cb];
}
function rb(Ab) {
var Bb = y(Ab), Cb = v(Bb.x), Db = v(Bb.z), Eb = Cb.concat(Db).map(function (Fb) { return u(Fb).toFixed(6); }).join(",");
if (!nb[Eb]) nb[Eb] = Pa.add("IFCAXIS2PLACEMENT3D(" + bb + "," + pb(Db) + "," + pb(Cb) + ")");
return nb[Eb];
}
var sb = {};
Na.barras.forEach(function (Ab) {
var Bb = Pa.add("IFCEDGE(" + lb[Ab.i.id] + "," + lb[Ab.j.id] + ")");
var Cb = Pa.add("IFCTOPOLOGYREPRESENTATION(" + db + ",'Reference','Edge',(" + Bb + "))");
var Db = Pa.add("IFCPRODUCTDEFINITIONSHAPE($,$,(" + Cb + "))");
var Eb = Pa.add("IFCLOCALPLACEMENT($," + cb + ")");
var Fb = C[Ab.etiqueta].tirante ? ".TENSION_MEMBER." : (C[Ab.etiqueta].escora ? ".PIN_JOINED_MEMBER." : ".RIGID_JOINED_MEMBER.");
var Gb = "barra " + Ab.num + " - " + Ab.etiqueta + (Ab.membro ? " " + Ab.membro.id : "") + " - " + Ab.sec.nome;
sb[Ab.id] = Pa.add("IFCSTRUCTURALCURVEMEMBER('" + U(Sa + "barra:" + Ab.id) + "'," + Za + "," + M(Ab.id) + "," + M(Gb) + "," + M(Ab.etiqueta) + "," + Eb + "," + Db + "," + Fb + ")");
var Hb = Ab.b.libera || {};
[["i", Ab.i], ["j", Ab.j]].forEach(function (Ib) {
var Jb = Ta && aa(Hb[Ib[0]]) ? Hb[Ib[0]] : null;
Pa.add("IFCRELCONNECTSSTRUCTURALMEMBER('" + U(Sa + "lig:" + Ab.id + ":" + Ib[0]) + "'," + Za + "," + (Jb ? M("rotula " + Ib[0]) : "$") + ",$," + sb[Ab.id] + "," + kb[Ib[1].id] + "," +
(Jb ? qb(Jb) : "$") + ",$,$," + (Jb ? rb(Ab) : "$") + ")");
});
});
var tb = Pa.add("IFCAXIS2PLACEMENT2D(" + Pa.add("IFCCARTESIANPOINT((0.,0.))") + ",$)");
var ub = {}, vb = [];
Na.barras.forEach(function (Ab) { var Bb = Ab.sec.chave; if (!ub[Bb]) { ub[Bb] = { sec: Ab.sec, barras: [] }; vb.push(Bb); } ub[Bb].barras.push(sb[Ab.id]); });
vb.forEach(function (Ab) {
var Bb = ub[Ab], Cb = Bb.sec.cype.nome || Bb.sec.nome;
var Db = ba(Pa, Bb.sec, Cb, tb);
var Eb = Pa.add("IFCGENERALPROFILEPROPERTIES(" + M(Cb) + "," + Db + ",$,$,$,$,$)");
Pa.add("IFCRELASSOCIATESPROFILEPROPERTIES('" + U(Sa + "perfil:" + Ab) + "'," + Za + "," + M(Bb.sec.nome) + ",$," + O(Bb.barras) + "," + Eb + ",$,$)");
});
var wb = {}, xb = [];
Na.barras.forEach(function (Ab) { var Bb = Ab.aco && Ab.aco.id ? String(Ab.aco.id) : "aco"; if (!wb[Bb]) { wb[Bb] = []; xb.push(Bb); } wb[Bb].push(sb[Ab.id]); });
xb.forEach(function (Ab) {
var Bb = Pa.add("IFCMATERIAL(" + M(Ab) + ")");
Pa.add("IFCRELASSOCIATESMATERIAL('" + U(Sa + "aco:" + Ab) + "'," + Za + ",$,$," + O(wb[Ab]) + "," + Bb + ")");
});
var yb = Na.nos.map(function (Ab) { return kb[Ab.id]; }).concat(Na.barras.map(function (Ab) { return sb[Ab.id]; }));
Pa.add("IFCRELASSIGNSTOGROUP('" + U(Sa + "grupo") + "'," + Za + ",$,$," + O(yb) + ",$," + fb + ")");
var zb = ["ISO-10303-21;", "HEADER;",
"FILE_DESCRIPTION(('ViewDefinition [StructuralAnalysisView]'),'2;1');",
"FILE_NAME(" + M(Ua) + "," + M(X(Qa)) + ",(" + M(Oa.autor || "OrcaPRO") + "),(" + M(Oa.organizacao || "RA Engenharia") + "),'OrcaPRO','OrcaPRO acocype.js " + b + "','');",
"FILE_SCHEMA(('IFC2X3'));", "ENDSEC;", "DATA;"];
return zb.concat(Pa.l).concat(["ENDSEC;", "END-ISO-10303-21;"]).join("\r\n") + "\r\n";
}
function ea(La) { var Ma = (Math.round(La * 1e4) / 1e4).toFixed(4); return Ma === "-0.0000" ? "0.0000" : Ma; }
function fa(La, Ma) {
var Na = {}; Ma.forEach(function (Pa) { Na[Pa.i.id] = true; Na[Pa.j.id] = true; });
var Oa = ["NUDOS"];
La.nos.forEach(function (Pa) { if (Na[Pa.id]) Oa.push(Pa.num + " X=" + ea(Pa.c[0]) + " Y=" + ea(Pa.c[1]) + " Z=" + ea(Pa.c[2])); });
Oa.push("BARRAS");
Ma.forEach(function (Pa) { Oa.push(Pa.num + " " + Pa.i.num + " " + Pa.j.num); });
return Oa.join("\r\n") + "\r\n";
}
function ga(La) { var Ma = G(La); return fa(Ma, Ma.barras); }
function ha(La, Ma) {
var Na = G(La), Oa = String((Ma && Ma.base) || "galpao").replace(/[^A-Za-z0-9_-]+/g, "_");
return ia(Na).map(function (Pa) {
return { etiqueta: Pa.id, descricao: C[Pa.id].desc, arquivo: Oa + "_" + Pa.id + ".txt", barras: Pa.barras.length,
nos: n(Pa.barras.reduce(function (Qa, Ra) { return Qa.concat([Ra.i.id, Ra.j.id]); }, [])).length, texto: fa(Na, Pa.barras) };
});
}
function ia(La) {
var Ma = {}; La.barras.forEach(function (Na) { (Ma[Na.etiqueta] = Ma[Na.etiqueta] || []).push(Na); });
return B.filter(function (Na) { return Ma[Na.id]; }).map(function (Na) { return { id: Na.id, barras: Ma[Na.id] }; });
}
function ja(La, Ma) {
var Na = [0, La].concat(h(Ma)).filter(function (Qa) { return i(Qa) && Qa >= -1e-9 && Qa <= La + 1e-9; }).sort(function (Qa, Ra) { return Qa - Ra; }), Oa = [];
for (var Pa = 0; Pa + 1 < Na.length; Pa++) if (Na[Pa + 1] - Na[Pa] > 1e-6) Oa.push([Na[Pa], Na[Pa + 1]]);
return Oa;
}
function ka(La, Ma) { return ja(La, Ma).reduce(function (Na, Oa) { return Math.max(Na, Oa[1] - Oa[0]); }, 0); }
function la(La) { return La.length ? La.map(function (Ma) { return k(Ma, 2); }).join("; ") + " m" : "—"; }
function ma(La, Ma, Na) {
var Oa = "<div class=\"rola\"><table><thead><tr>" + La.map(function (Pa) { return "<th>" + Pa + "</th>"; }).join("") + "</tr></thead><tbody>";
Ma.forEach(function (Pa) { Oa += "<tr>" + Pa.map(function (Qa, Ra) { return "<td" + (Na && Na[Ra] ? " class=\"n\"" : "") + ">" + (Qa == null || Qa === "" ? "—" : Qa) + "</td>"; }).join("") + "</tr>"; });
return Oa + "</tbody></table></div>";
}
function na(La) { return "(" + k(La[0], 3) + "; " + k(La[1], 3) + "; " + k(La[2], 3) + ")"; }
function oa(La) {
var Ma = {}, Na = [];
La.slice().sort(function (Oa, Pa) { return Oa.c[1] - Pa.c[1] || Oa.c[2] - Pa.c[2] || Oa.c[0] - Pa.c[0]; }).forEach(function (Oa) {
var Pa = Oa.c[1].toFixed(3) + "|" + Oa.c[2].toFixed(3);
if (!Ma[Pa]) { Ma[Pa] = { Y: Oa.c[1], Z: Oa.c[2], X: [], nums: [] }; Na.push(Pa); }
Ma[Pa].X.push(Oa.c[0]); Ma[Pa].nums.push(Oa.num);
});
return Na.map(function (Oa) { var Pa = Ma[Oa]; return "Y " + k(Pa.Y, 3) + " · Z " + k(Pa.Z, 3) + " → X " + Pa.X.map(function (Qa) { return k(Qa, 3); }).join("; ") + " <span class=\"nota\">(nós " + Pa.nums.join(", ") + ")</span>"; }).join("<br>");
}
function pa(La) { return La.length > 1 && La[La.length - 1] - La[0] === La.length - 1 ? La[0] + "–" + La[La.length - 1] : La.join(", "); }
function qa(La, Ma) {
var Na = {}, Oa = [], Pa = [];
Ma.forEach(function (Ra) { if (Ra.membro) { if (!Na[Ra.membro.id]) { Na[Ra.membro.id] = []; Oa.push(Ra.membro.id); } Na[Ra.membro.id].push(Ra); } else Pa.push(Ra); });
var Qa = Oa.map(function (Ra) {
var Sa = Na[Ra], Ta = Sa[0].membro, Ua = h(Ta.segs).length === Sa.length;
var Va = Sa.map(function (Wa) { return Wa.num; }).sort(function (Wa, Xa) { return Wa - Xa; });
if (!Ua) return Ra + ": barra" + (Va.length > 1 ? "s " : " ") + pa(Va);
return Ra + " <span class=\"nota\">(barras " + pa(Va) + ")</span>";
});
if (Pa.length) Qa.push(Pa.map(function (Ra) { return Ra.id + " <span class=\"nota\">(" + Ra.num + ")</span>"; }).join(", "));
return Qa.join("; ");
}
function ra(La) {
var Ma = {}, Na = 0, Oa = 0, Pa = 0;
La.forEach(function (Qa) {
if (Qa.tipo === "G") { Oa++; Ma[Qa.id] = Oa > 1 ? "CP" + Oa : "CP"; }
else if (Qa.tipo === "Q") { Pa++; Ma[Qa.id] = Pa > 1 ? "SC" + Pa : "SC"; }
else if (Qa.tipo === "W") { Na++; Ma[Qa.id] = "V" + Na; }
else Ma[Qa.id] = String(Qa.id);
});
return Ma;
}
function sa(La) { return h(La && La.cargas).some(function (Ma) { return Ma && Ma.tipo === "pesoProprio"; }); }
function ta(La, Ma) { var Na = Ma[La.id] || String(La.id); return sa(La) ? "PP + " + Na : Na; }
function ua(La, Ma, Na) {
var Oa = {}; Na.forEach(function (Pa) { Oa[Pa.id] = Pa; });
return Object.keys(La || {}).map(function (Pa) { var Qa = La[Pa], Ra = Oa[Pa], Sa = Ra ? ta(Ra, Ma) : (Ma[Pa] || Pa); if (/\+/.test(Sa)) Sa = "(" + Sa + ")"; return (Qa === 1 ? "" : k(Qa, 2) + "·") + Sa; }).join(" + ") || "—";
}
function va() { return d("AcoCargas", "./acocargas.js"); }
function wa(La, Ma) {
var Na = va(), Oa = (Na && Na.GAMA_F) || {}, Pa = (Na && Na.PSI) || {}, Qa = { categoria: La.categoria || null, nomeCat: null, desf: null, fav: null, psi: null };
if (La.tipo === "G") { var Ra = Oa[La.categoria || "G-metalica"]; if (Ra) { Qa.desf = Ra.desf; Qa.fav = Ra.fav; Qa.nomeCat = Ra.nome; } }
else { var Sa = La.tipo === "W" ? Oa.W : (Oa[La.categoria] || Oa.Q); if (Sa) { Qa.desf = Sa.desf; Qa.nomeCat = Sa.nome || null; } var Ta = Pa[La.tipo === "W" ? "W" : (La.categoria || "Q-cobertura")]; if (Ta) { Qa.psi = Ta; if (!Qa.nomeCat) Qa.nomeCat = Ta.nome; } }
if (Qa.desf == null) {
var Ua = h(Ma).filter(function (Va) { return Va.tipo === "ELU" && Va.fatores && i(Va.fatores[La.id]); }).map(function (Va) { return Va.fatores[La.id]; });
if (Ua.length) { Qa.desf = Math.max.apply(null, Ua); if (La.tipo === "G") Qa.fav = Math.min.apply(null, Ua); }
}
return Qa;
}
function xa(La, Ma) {
var Na = h(Ma.q).map(function (Ta) { return g(Ta, 0); }), Oa = Ma.q2 ? h(Ma.q2).map(function (Ta) { return g(Ta, 0); }) : Na.slice();
while (Na.length < 3) Na.push(0); while (Oa.length < 3) Oa.push(0);
if (Ma.sistema === "local") {
var Pa = y(La), Qa = function (Ta) { return [Pa.x[0] * Ta[0] + Pa.y[0] * Ta[1] + Pa.z[0] * Ta[2], Pa.x[1] * Ta[0] + Pa.y[1] * Ta[1] + Pa.z[1] * Ta[2], Pa.x[2] * Ta[0] + Pa.y[2] * Ta[1] + Pa.z[2] * Ta[2]]; };
Na = Qa(Na); Oa = Qa(Oa);
} else if (Ma.projetada) {
var Ra = t(o(La.j.o, La.i.o)), Sa = Math.sqrt(Ra[0] * Ra[0] + Ra[2] * Ra[2]); Na = s(Na, Sa); Oa = s(Oa, Sa);
}
return { qa: v(Na), qb: v(Oa), a: Math.max(0, Math.min(1, g(Ma.a, 0))), b: Math.max(0, Math.min(1, g(Ma.b, 1))) };
}
function ya(La) { return La.map(function (Ma) { return k(Ma, 3); }).join("; "); }
function za(La, Ma) {
var Na = {}, Oa = [], Pa = {}, Qa = [], Ra = null;
h(Ma.cargas).forEach(function (Ua) {
if (!Ua || typeof Ua !== "object") return;
if (Ua.tipo === "no") {
var Va = La.porId[String(Ua.no)]; if (!Va) return;
var Wa = h(Ua.F).map(function (bb) { return g(bb, 0); }); while (Wa.length < 6) Wa.push(0);
var Xa = v(Wa.slice(0, 3)).concat(v(Wa.slice(3, 6)));
if (!Na[Va.id]) { Na[Va.id] = { no: Va, F: [0, 0, 0, 0, 0, 0] }; Oa.push(Va.id); }
for (var Ya = 0; Ya < 6; Ya++) Na[Va.id].F[Ya] += Xa[Ya];
} else if (Ua.tipo === "barra") {
var Za = La.barraPorId[String(Ua.barra)]; if (!Za) return;
var _a = xa(Za, Ua), $a = _a.qa.every(function (bb, cb) { return Math.abs(bb - _a.qb[cb]) < 1e-9; });
var ab = _a.qa.concat($a ? [] : _a.qb).map(function (bb) { return bb.toFixed(4); }).join("|") + "|" + _a.a.toFixed(4) + "|" + _a.b.toFixed(4);
if (!Pa[ab]) { Pa[ab] = { q: _a, uniforme: $a, barras: [] }; Qa.push(ab); }
Pa[ab].barras.push(Za);
} else if (Ua.tipo === "pesoProprio") {
Ra = { fator: g(Ua.fator, 1), barras: Ua.barras ? h(Ua.barras).map(function (bb) { return La.barraPorId[String(bb)]; }).filter(Boolean) : La.barras.slice() };
}
});
var Sa = {}, Ta = [];
Oa.forEach(function (Ua) {
var Va = Na[Ua]; if (Va.F.every(function (Xa) { return Math.abs(Xa) < 5e-4; })) return;
var Wa = Va.F.map(function (Xa) { return Xa.toFixed(3); }).join("|");
if (!Sa[Wa]) { Sa[Wa] = { F: Va.F, nos: [] }; Ta.push(Wa); }
Sa[Wa].nos.push(Va.no);
});
return { nos: Ta.map(function (Ua) { return Sa[Ua]; }), barras: Qa.map(function (Ua) { return Pa[Ua]; }), pp: Ra,
totalNos: Oa.length, totalBarras: Qa.reduce(function (Ua, Va) { return Ua + Pa[Va].barras.length; }, 0) };
}
function Aa(La, Ma, Na) {
var Oa = La && h(La.casos).filter(function (Sa) { return Sa && Sa.id === Ma.id; })[0];
if (!Oa) return "";
var Pa = "<p>q = " + k(Oa.q, 4) + " kN/m²" + (i(Oa.cpi) ? " · Cpi = " + k(Oa.cpi, 2) : "") + (Oa.classe ? " · classe " + m(Oa.classe) : "") +
(h(Oa.cpiMotivo).length ? "<br><span class=\"nota\">" + m(Oa.cpiMotivo.join(" | ")) + "</span>" : "") + "</p>";
var Qa = { frente: "frente (X = 0)", fundo: "fundo (X = " + k(Na.Lt, 2) + ")", esquerda: "esquerda (Y = 0)", direita: "direita (Y = " + k(Na.vao, 2) + ")" };
var Ra = [];
Object.keys((Oa.pressao && Oa.pressao.paredes) || {}).forEach(function (Sa) {
h(Oa.pressao.paredes[Sa]).forEach(function (Ta) {
var Ua = Sa === "frente" || Sa === "fundo" ? "Y" : "X";
Ra.push(["parede " + m(Qa[Sa] || Sa), m(Ta.zona), Ua + " " + k(Ta.s0, 2) + " a " + k(Ta.s1, 2), k(Ta.cpe, 2), k(Ta.coef, 2), k(Ta.p, 3)]);
});
});
h(Oa.pressao && Oa.pressao.cobertura).forEach(function (Sa) {
Ra.push(["cobertura" + (Sa.agua ? " (" + m(Sa.agua) + ")" : ""), m(Sa.zona), "X " + k(Sa.z0, 2) + " a " + k(Sa.z1, 2) + " · Y " + k(Sa.x0, 2) + " a " + k(Sa.x1, 2), k(Sa.cpe, 2), k(Sa.coef, 2), k(Sa.p, 3)]);
});
if (Ra.length) Pa += "<p class=\"nota\">Pressões por zona (NBR 6123; p = q·(Cpe − Cpi), positivo empurra a face para dentro / a cobertura para baixo):</p>" +
ma(["Face", "Zona", "Trecho (m, eixos do CYPE)", "Cpe", "Cpe − Cpi", "p (kN/m²)"], Ra, [0, 0, 0, 1, 1, 1]);
return Pa;
}
var Ba = "<span class=\"acf\">A conferir no CYPE</span>", Ca = "<span class=\"acf\">a conferir no CYPE</span>";
function Da(La, Ma) {
var Na = za(La, Ma), Oa = [0, 0, 0], Pa = [0, 0, 0];
Na.nos.forEach(function (Qa) { for (var Ra = 0; Ra < 3; Ra++) Oa[Ra] += Qa.F[Ra] * Qa.nos.length; });
Na.barras.forEach(function (Qa) { Qa.barras.forEach(function (Ra) { for (var Sa = 0; Sa < 3; Sa++) Pa[Sa] += (Qa.q.qa[Sa] + Qa.q.qb[Sa]) / 2 * (Qa.q.b - Qa.q.a) * Ra.L; }); });
return { nos: Oa, barras: Pa, temNos: Na.nos.length > 0, temBarras: Na.barras.length > 0, pp: Na.pp };
}
function Ea(La, Ma, Na) {
Na = Na || {}; Ma = Ma || {};
var Oa = { M: La, R: Ma, arqIfc: Na.arquivoIfc || "galpao-orcapro.ifc", baseTxt: Na.base || "galpao" };
if (!La) return Oa;
var Pa = La.L;
Oa.nNos = La.nos.length; Oa.nBarras = La.barras.length; Oa.nApoios = La.apoios.length; Oa.nPorticos = h(Pa.zs).length;
Oa.zMax = La.nos.reduce(function (Xa, Ya) { return Math.max(Xa, Ya.c[2]); }, -Infinity);
Oa.grupos = ia(La);
Oa.casos = h(Ma.casos).length ? Ma.casos : h(La.mod.casos); Oa.combs = h(Ma.combinacoes); Oa.nomeH = ra(Oa.casos);
var Qa = {}, Ra = [];
La.apoios.forEach(function (Xa) { var Ya = Z(Xa.a), Za = Ya.join("|"); if (!Qa[Za]) { Qa[Za] = { v: Ya, n: 0 }; Ra.push(Za); } Qa[Za].n++; });
Oa.vinculos = Ra.map(function (Xa) {
var Ya = Qa[Xa].v, Za = [], _a = [];
x.forEach(function ($a, ab) { if (Ya[ab] === c) Za.push($a); else if (!(Ya[ab] > 0)) _a.push($a); });
return { nome: _(Ya), n: Qa[Xa].n, texto: (Za.length ? Za.join(", ") + " fixos" : "") + (_a.length ? (Za.length ? "; " : "") + _a.join(" e ") + " livres" : "") };
});
var Sa = La.barras.filter(function (Xa) { return Xa.giro === 90; });
Oa.giro = { n: Sa.length, etqs: n(Sa.map(function (Xa) { return Xa.etiqueta; })) };
var Ta = La.barras.filter(function (Xa) { return C[Xa.etiqueta].tirante; });
Oa.tirante = Ta.length ? { n: Ta.length, etqs: n(Ta.map(function (Xa) { return Xa.etiqueta; })), secao: Ta[0].sec.nome } : null;
Oa.articuladas = Oa.grupos.filter(function (Xa) { return Xa.barras.every(function (Ya) { var Za = Ya.b.libera || {}; return aa(Za.i) && aa(Za.j); }); }).map(function (Xa) { return Xa.id; });
Oa.pontaSolta = Oa.grupos.filter(function (Xa) { return Oa.articuladas.indexOf(Xa.id) < 0 && Xa.barras.some(function (Ya) { var Za = Ya.b.libera || {}; return aa(Za.i) || aa(Za.j); }); }).map(function (Xa) { return Xa.id; });
Oa.secoes = [];
Oa.grupos.forEach(function (Xa) {
var Ya = {};
Xa.barras.forEach(function (Za) { if (Ya[Za.sec.chave]) return; Ya[Za.sec.chave] = 1; Oa.secoes.push({ etq: Xa.id, n: Xa.barras.filter(function (_a) { return _a.sec.chave === Za.sec.chave; }).length, sec: Za.sec, aco: Za.aco }); });
});
var Ua = {}, Va = [];
La.barras.forEach(function (Xa) { var Ya = Xa.aco && Xa.aco.id ? String(Xa.aco.id) : null; if (!Ya) return; if (!Ua[Ya]) { Ua[Ya] = { a: Xa.aco, etqs: [] }; Va.push(Ya); } if (Ua[Ya].etqs.indexOf(Xa.etiqueta) < 0) Ua[Ya].etqs.push(Xa.etiqueta); });
Oa.acos = Va.map(function (Xa) { return { id: Xa, fy: Ua[Xa].a.fy, etqs: Ua[Xa].etqs }; });
Oa.hip = Oa.casos.map(function (Xa) { return { rot: Oa.nomeH[Xa.id], id: Xa.id, nome: Xa.nome || Xa.id, tipo: Xa.tipo, co: wa(Xa, Oa.combs), tot: Da(La, Xa) }; });
var Wa = function (Xa) { return h(La.G.membros).filter(function (Ya) { return Ya.papel === Xa; })[0] || null; };
Oa.exPilar = Wa("pilar"); Oa.exViga = Wa("viga");
return Oa;
}
function Fa(La) { return La && i(La.desf) ? "γ " + k(La.desf, 2) + (La.psi ? ", ψ0 " + k(La.psi.psi0, 1) : "") : "γ —"; }
function Ga(La, Ma) {
var Na = Ma === "roteiro", Oa = La.M, Pa = La.R || {};
function Qa(mb, nb) { return Na ? "<a href=\"#" + nb + "\">seção " + mb + "</a>" : "seção " + mb + " do roteiro"; }
function Ra(mb, nb, ob, pb, qb) {
return "<li><p class=\"tit\"><b>" + mb + "</b></p><p class=\"onde\"><b>Onde:</b> " + nb + "</p><p><b>Faça:</b> " + ob + "</p>" + (qb || "") + "<p class=\"conf\"><b>Confira:</b> " + pb + "</p></li>";
}
function Sa(mb, nb, ob) { return ma(mb, nb, ob); }
var Ta = Oa ? La.nNos + " nós, " + La.nBarras + " barras e " + La.nApoios + " apoios" : "o número de nós, barras e apoios do roteiro";
var Ua = [];
Ua.push(Ra("Prepare os arquivos e o CYPE",
"OrçaPRO → exportar para o CYPE 3D; no CYPE, Arquivo → Salvar como (cópia de segurança).",
"baixe o IFC (<code>" + m(La.arqIfc) + "</code>), os arquivos de texto por etiqueta (<code>" + m(La.baseTxt) + "_PILAR.txt</code>, …) e o roteiro. No CYPE, salve a obra que estiver aberta: abrir ou criar outra obra grava a atual sem perguntar.",
"o modelo exportado tem " + Ta + "."));
Ua.push(Ra("Abra o CYPE 3D e crie a obra pelo IFC",
"menu geral dos programas CYPE → CYPE 3D; Arquivo → Novo → nome da obra → Aceitar → entrada automática por IFC (modelo analítico).",
"indique o arquivo <code>" + m(La.arqIfc) + "</code> e siga o assistente. As seções chegam como \"Não definido\": escolha já pela tabela do passo 5 ou deixe para o passo 5.",
"em Janela → 3D aparecem " + (Oa ? "os " + La.nPorticos + " pórticos" : "os pórticos") + ". " + Ba + ": a importação deste IFC ainda não foi testada dentro do CYPE. " +
"<b>Plano B</b> (se o IFC não entrar): obra vazia → Geometria → Importar → arquivo de texto, um arquivo por etiqueta, cada um na etiqueta de mesmo nome (os nós repetidos se unem); aí os vínculos e as rótulas vão à mão no passo 4."));
Ua.push(Ra("Normas, aço e unidades",
"Obra → Dados gerais (normas por material e aço dos perfis).",
"aço laminado e soldado: ABNT NBR 8800; formados a frio: ABNT NBR 14762; ações e combinações: ABNT NBR 8681; vento: ABNT NBR 6123. Aço: " +
(Oa && La.acos.length ? La.acos.map(function (mb) { return m(mb.id) + (i(mb.fy) ? " (fy " + k(mb.fy, 0) + " MPa)" : "") + " em " + m(mb.etqs.join(", ")); }).join("; ") : "o da tabela da " + Qa(3, "dados")) +
". Unidades: m e kN (o IFC e o texto estão em metros; as forças do roteiro, em kN).",
"se o CYPE estiver em outra unidade (t, kgf), ajuste antes de lançar cargas — ou as coordenadas e cargas saem fora de escala."));
Ua.push(Ra("Confira geometria, apoios e rótulas",
"Janela → 3D; Nó → Vinculação exterior; Barra → Articular extremos; Barra → Coeficientes de engastamento; contagem: Arquivo → Imprimir → Listagens da obra.",
"compare 2 ou 3 nós com o apêndice A do roteiro. Bases: " + (Oa && La.vinculos.length ? La.vinculos.map(function (mb) { return mb.n + " nós com " + m(mb.texto) + " (" + m(mb.nome) + ")"; }).join("; ") : "conforme a " + Qa(5, "vinculos")) + ". " +
(Oa && La.articuladas.length ? "Articuladas nas duas pontas: " + m(La.articuladas.join(", ")) + ". " : "") + (Oa && La.pontaSolta.length ? "Só o topo articulado: " + m(La.pontaSolta.join(", ")) + " (coeficiente de engastamento 0 nos planos xy e xz)." : ""),
(Oa ? La.nNos + " nós e " + La.nBarras + " barras; cumeeira em Z = " + k(La.zMax, 2) + " m. " : "contagens iguais às do roteiro. ") + Ba + ": se os vínculos e as rótulas do IFC foram aplicados — se não, lance pela " + Qa(5, "vinculos") + "."));
var Va = Oa ? La.secoes.map(function (mb) { return ["<b>" + mb.etq + "</b>", String(mb.n), m(mb.sec.nome), "<code>" + m(mb.sec.cype.nome) + "</code>", m(mb.sec.cype.catalogo || "—"), m(mb.sec.cype.certeza)]; }) : [];
Ua.push(Ra("Atribua as seções por etiqueta",
"assistente da importação, ou Barra → Descrever (selecione as barras e termine com o botão direito do mouse).",
"Perfil de aço laminado → Duplo T (soldados: perfil soldado) → série → perfil, pela tabela. Se a série não aparecer: Editar a lista de elementos → Importação de séries de perfis pré-definidas → fabricante (Açominas para W/HP, USIMINAS para CS/CVS/VS) → marque a série. Depois, Barra → Agrupar as barras de cada etiqueta do pórtico (pilares, vigas, tapamento): o CYPE trata o grupo com um perfil só, como o OrçaPRO.",
"o nome escolhido = coluna \"Nome no CYPE\"; certeza baixa ou nenhuma: procure pelas dimensões (" + Qa(4, "secoes") + "). As seções \"(definir no CYPE)\" são terças, travessas e beiral: use o perfil real adotado.",
Va.length ? Sa(["Etiqueta", "Barras", "Perfil no OrçaPRO", "Nome no CYPE", "Catálogo", "Certeza"], Va, [0, 1, 0, 0, 0, 0]) : ""));
Ua.push(Ra("Gire as colunas de tapamento",
"Barra → Descrever disposição → Rotação de 90 graus.",
Oa ? (La.giro.n ? "selecione as " + La.giro.n + " barras da(s) etiqueta(s) " + m(La.giro.etqs.join(", ")) + " e aplique a rotação de 90 graus." : "nenhuma barra deste modelo precisa de giro.") : "selecione as barras da etiqueta TAPAMENTO e aplique a rotação de 90 graus.",
"a alma do tapamento perpendicular ao oitão e a dos pilares no plano do pórtico. " + Ba + ": se os pilares chegarem com a alma fora do plano do pórtico, gire os pilares e não o tapamento (" + Qa(2, "eixos") + ")."));
if (!Oa || La.tirante) Ua.push(Ra("Contraventamento como tirante",
"Barra → Descrever → Tirante → barra redonda maciça.",
(Oa ? "nas etiquetas " + m(La.tirante.etqs.join(", ")) + " (" + La.tirante.n + " barras), " + m(La.tirante.secao) : "nas etiquetas de contraventamento, o diâmetro do roteiro") +
". Se a série de barras redondas não estiver na obra: Editar a lista de elementos → Importação de séries de perfis pré-definidas → Gerdau → Barra redonda.",
"o CYPE articula as pontas do tirante sozinho; cada X fica emoldurado e sem nó no cruzamento (" + Qa(5, "vinculos") + ")."));
var Wa = [];
if (Oa && La.exPilar && La.exPilar.flambagem) Wa.push("pilares: Lk " + k(La.exPilar.flambagem.Lx, 2) + " m (xz) e " + k(La.exPilar.flambagem.Ly, 2) + " m (xy); Lb da mesa de fora " + k(ka(La.exPilar.L, (La.exPilar.travamentos || {}).menos), 2) + " m");
if (Oa && La.exViga && La.exViga.flambagem) Wa.push("vigas: Lk " + k(La.exViga.flambagem.Lx, 2) + " m (xz) e " + k(La.exViga.flambagem.Ly, 2) + " m (xy); Lb da mesa de cima " + k(ka(La.exViga.L, (La.exViga.travamentos || {}).mais), 2) + " m");
Ua.push(Ra("Flambagem e flambagem lateral",
"Barra → Flambagem e Barra → Flambagem lateral (\"Encurvadura\" na versão de Portugal).",
"informe o comprimento de flambagem Lk nos planos xz e xy de cada membro e, em cada aba, a \"Separação entre travamentos\" = Lb — valores por membro na " + Qa(6, "flambagem") + (Wa.length ? " (ex.: " + Wa.join("; ") + ")" : "") + ".",
"no cálculo não pode aparecer o aviso de barras com valores \"por defeito\"."));
var Xa = Oa ? La.hip.map(function (mb) { return ["<b>" + m(mb.rot) + "</b>", m(mb.id), m(mb.nome), m(mb.co.nomeCat || "—"), m(Fa(mb.co))]; }) : [];
Ua.push(Ra("Crie as hipóteses",
"Obra → Dados gerais → Ações adicionais → Nova ação adicional (referência e descrição).",
Oa ? "crie " + La.hip.map(function (mb) { return m(mb.rot); }).join(", ") + " com a categoria de mesmos γ e ψ da tabela (o Peso próprio já existe)." : "uma hipótese permanente por caso do OrçaPRO (CP, CP2), a sobrecarga (SC) e uma de vento por caso (V1, V2, …), cada uma na categoria de mesmos γ e ψ do roteiro.",
"γ e ψ = tabela da " + Qa(7, "cargas") + ".",
Xa.length ? Sa(["CYPE", "OrçaPRO", "Nome", "Categoria (NBR 8681)", "Coeficientes"], Xa, [0, 0, 0, 0, 0]) : ""));
var Ya = Oa ? La.hip.map(function (mb) {
var nb = mb.tot; return ["<b>" + m(mb.rot) + "</b>", nb.temNos ? k(nb.nos[0], 2) + "; " + k(nb.nos[1], 2) + "; " + k(nb.nos[2], 2) : "—", nb.temBarras ? k(nb.barras[0], 2) + "; " + k(nb.barras[1], 2) + "; " + k(nb.barras[2], 2) : "—", nb.pp ? "+ peso próprio" + (nb.pp.fator > 1 + 1e-9 ? " e " + k((nb.pp.fator - 1) * 100, 0) + " % de ligações" : "") : ""];
}) : [];
Ua.push(Ra("Lance as cargas",
"Carga → Introduzir cargas sobre nós e cargas sobre barras (na 2026.a: Carga → Nós; Carga → Barras → Nova); para ver: Carga → Hipótese vista.",
"para cada hipótese, lance os grupos da " + Qa(7, "cargas") + ": selecione os nós ou barras do grupo, termine com o botão direito, escolha a hipótese, o valor e a direção (eixos gerais; FZ negativo = para baixo). O vento também pode vir do Gerador de pórticos (passo 11).",
"a soma das forças de cada hipótese bate com a tabela (kN). Se terças e travessas tiverem perfil no CYPE, desconte o peso delas, que já está nas cargas do OrçaPRO.",
Ya.length ? Sa(["Hipótese", "Σ nós FX; FY; FZ", "Σ barras qX·L; qY·L; qZ·L", "Além disso"], Ya, [0, 1, 1, 0]) : ""));
var Za = Pa.vento && i(Pa.vento.v0) ? Pa.vento : null;
Ua.push(Ra("Vento pelo Gerador de pórticos (alternativa para conferir)",
"menu geral dos programas CYPE → Gerador de pórticos → Dados gerais da obra → Com sobrecarga de vento.",
(Za ? "V0 = " + k(Za.v0, 1) + " m/s; S1 = " + k(Za.s1 && Za.s1.valor, 2) + "; S2: categoria " + m((Za.s2 && Za.s2.categoria) || "—") + ", classe " + m((Za.s2 && Za.s2.classe) || "—") + "; S3 = " + k(Za.s3, 2) : "V0, S1, categoria e classe de S2 e S3 do local") +
" e a geometria da " + Qa(9, "vento") + "; exporte para o CYPE 3D numa obra NOVA.",
"as pressões e as cargas de vento do Gerador × as do OrçaPRO (" + Qa(7, "cargas") + ")." + (Za || !Oa ? "" : " Este cálculo não trouxe V0, S1, S2 e S3: informe os do local.")));
var _a = Oa ? La.hip.filter(function (mb) { return mb.tipo === "G"; }).map(function (mb) { return m(mb.rot) + " " + k(mb.co.desf, 2); }).join("; ") : "";
Ua.push(Ra("Combinações",
"Obra → Dados gerais → Ações adicionais → Mostrar combinações.",
"deixe o CYPE gerar as combinações pela NBR 8681/8800 com as categorias do passo 9.",
(_a ? "γ das permanentes (" + _a + ") e " : "γ das permanentes e ") + "ψ0 (sobrecarga 0,8; vento 0,6) iguais aos do OrçaPRO — lista na " + Qa(8, "combinacoes") + "."));
Ua.push(Ra("Calcule",
"Cálculo → Calcular.",
"escolha \"Não dimensionar perfis\", com \"Verificar as barras\" ativo — assim o CYPE verifica os perfis do OrçaPRO sem trocá-los.",
"relatório final sem erro. O aviso de barras com valores \"por defeito\" indica flambagem faltando (passo 8)."));
var $a = [];
if (Oa && Pa.ok) {
Object.keys(Pa.grupos || {}).forEach(function (mb) {
var nb = Pa.grupos[mb] || {}, ob = F(nb.perfil || "");
$a.push(["Perfil e aproveitamento — " + m(mb), m(ob.certeza === "alta" || ob.certeza === "media" ? ob.nome : (nb.perfil || "—")) + " · " + l(nb.razao) + (nb.membro ? " (" + m(nb.membro) + ")" : "") + (nb.governaELS ? " — governa o deslocamento" : ""), "&nbsp;"]);
});
var ab = h(Pa.servico), bb = function (mb) { return ab.filter(function (nb) { return nb.tipo === mb; }).sort(function (nb, ob) { return ob.razao - nb.razao; })[0]; };
var cb = bb("pilarTopo"), db = bb("viga");
if (cb) $a.push(["Deslocamento do topo dos pilares (ELS)", k(cb.valor * 1000, 1) + " mm (limite " + k(cb.limite * 1000, 1) + " mm, " + m(cb.membro) + ")", "&nbsp;"]);
if (db) $a.push(["Flecha das vigas (ELS)", k(db.valor * 1000, 1) + " mm (limite " + k(db.limite * 1000, 1) + " mm, " + m(db.membro) + ")", "&nbsp;"]);
var eb = Pa.reacoes || {}, fb = null, gb = -Infinity;
Oa.apoios.forEach(function (mb) { var nb = eb[mb.no.id]; if (nb && nb.envELU && nb.envELU.Fy && i(nb.envELU.Fy[1]) && nb.envELU.Fy[1] > gb) { gb = nb.envELU.Fy[1]; fb = mb.no; } });
if (fb) {
var hb = eb[fb.id].porCaso || {};
$a.push(["Reação vertical da base " + fb.num + " (" + m(fb.id) + "), característica", La.casos.filter(function (mb) { return hb[mb.id]; }).map(function (mb) { return m(ta(mb, La.nomeH)) + " " + k(g(hb[mb.id][1], NaN), 1) + " kN"; }).join("; ") + " · máx. ELU " + k(gb, 1) + " kN", "&nbsp;"]);
}
if (i(Pa.peso)) $a.push(["Peso de aço (sem terças e travessas)", k(Pa.peso, 0) + " kg (" + k(Pa.taxa, 2) + " kg/m²)", "&nbsp;"]);
}
Ua.push(Ra("Compare com o OrçaPRO",
"Cálculo → Verificar elementos (cursor sobre a barra: aproveitamento de resistência e de flecha); Cálculo → deslocamentos, esforços e envoltórias; reações: Arquivo → Imprimir → Listagens da obra.",
"preencha a coluna do CYPE" + ($a.length ? " na tabela." : " com os valores da " + Qa(10, "resultado") + "."),
"diferença pequena é esperada (2ª ordem, imperfeições, Lb único por aba, peso de terças e travessas — " + Qa(10, "resultado") + "). Perfil aprovado num programa e reprovado no outro, ou diferença grande, indica dado lançado diferente: reveja os passos 4 a 12.",
$a.length ? Sa(["O que conferir", "OrçaPRO", "CYPE"], $a, [0, 0, 0]) : ""));
var ib = "<h3>O que vai no arquivo e o que é manual (e por quê)</h3>" + Sa(["O quê", "Como chega ao CYPE", "Por quê"], [
["Nós e barras", "automático (IFC ou texto)", "—"],
["Vínculos das bases e rótulas", "no IFC (" + Ca + " se o CYPE os lê); no texto não vão", "o arquivo de texto do CYPE só aceita nós, barras e lâminas"],
["Seção (perfil)", "só o NOME, no IFC; o engenheiro escolhe no catálogo (passo 5)", "o CYPE não importa a seção pelo IFC: ela chega \"Não definido\""],
["Aço", "vai no IFC, mas é escolhido no CYPE (passo 3)", "o CYPE não lê o material do arquivo"],
["Giro, tirante, flambagem e flambagem lateral", "à mão (passos 6 a 8)", "o CYPE 3D 2026.a não aceita esses dados por arquivo"],
["Hipóteses, cargas e combinações", "à mão (passos 9 a 12) ou vento pelo Gerador de pórticos", "o CYPE 3D 2026.a não importa cargas nem hipóteses (nem por IFC, nem por texto)"]
]);
var jb = [
["O IFC não abre ou chega vazio", "use o plano B do passo 2 (texto por etiqueta) e lance vínculos e rótulas pela " + Qa(5, "vinculos") + "."],
["A seção não aparece no catálogo", "importe a série (Editar a lista de elementos → Importação de séries de perfis pré-definidas); se o fabricante não tiver o perfil, procure pelas dimensões ou crie uma seção genérica com A, Ix, Iy e J da " + Qa(4, "secoes") + "."],
["Apoio invertido ou errado (engaste no lugar de rótula, nó solto)", "Nó → Vinculação exterior com os graus do passo 4."],
["Alma girada (pilar ou tapamento trabalhando no eixo fraco)", "Barra → Descrever disposição → Rotação de 90 graus (passo 6)."],
["O cálculo acusa mecanismo ou estrutura instável", "faltou vínculo ou articulação: confira apoios, terças e travessas articuladas e diagonais como tirante."],
["O CYPE recusa o tirante", "o X precisa estar emoldurado (4 lados, ou 3 com dois apoios), em painel retangular, com diagonais iguais e sem nó no cruzamento."],
["Aviso de barras com valores \"por defeito\"", "flambagem ou flambagem lateral faltando em alguma barra (passo 8)."],
["Permanente maior que a do OrçaPRO", "peso de terças e travessas contado duas vezes (perfil no CYPE + carga do OrçaPRO)."],
["A obra aberta mudou ao abrir outra", "o CYPE grava a obra aberta ao abrir outra: trabalhe numa cópia (Arquivo → Salvar como)."],
["Coordenadas ou cargas fora de escala", "unidades: m e kN (passo 3)."]
];
var kb = "<h3>Problemas comuns</h3><ul class=\"probs\">" + jb.map(function (mb) { return "<li><b>" + mb[0] + ":</b> " + mb[1] + "</li>"; }).join("") + "</ul>";
var lb = "<p>Do zero até comparar o resultado. Cada passo diz <b>onde</b> fica o comando no CYPE 3D (caminhos do manual do CYPE em português; na 2026.a os mesmos comandos ficam nas abas da faixa de opções), <b>o que fazer</b> e <b>o que conferir</b>. Marcado \"" + Ca + "\": ainda não foi visto funcionando dentro do CYPE com o arquivo do OrçaPRO.</p>";
return lb + "<ol class=\"guia\">" + Ua.join("") + "</ol>" + ib + kb;
}
function Ha(La, Ma) {
var Na = null; try { Na = G(La); } catch (Qa) { Na = null; }
var Oa = Ea(Na, Na ? Na.r : {}, Ma || {});
var Pa = ".acg{font-size:13px;line-height:1.45}.acg h3{font-size:14px;margin:14px 0 6px}.acg .guia{padding-left:22px;margin:6px 0}.acg .guia>li{margin:10px 0}" +
".acg p{margin:2px 0}.acg .onde{opacity:.85}.acg .acf{font-style:italic;white-space:nowrap}.acg .rola{overflow-x:auto;margin:4px 0}" +
".acg table{border-collapse:collapse;width:100%;font-size:12px}.acg th,.acg td{border:1px solid rgba(127,127,127,.4);padding:3px 5px;text-align:left;vertical-align:top}" +
".acg td.n{text-align:right;white-space:nowrap}.acg code{font-family:Consolas,monospace;font-size:12px}.acg .probs li{margin:4px 0}";
return "<section class=\"acg\" aria-label=\"Como usar no CYPE 3D\"><style>" + Pa + "</style><h3>Como usar no CYPE 3D</h3>" + Ga(Oa, "painel") + "</section>";
}
function Ia(La, Ma) {
var Na = G(La), Oa = Ma || {}, Pa = V(Oa.data), Qa = Na.L, Ra = Na.par, Sa = Na.r || {};
var Ta = h(Sa.casos).length ? Sa.casos : h(Na.mod.casos), Ua = h(Sa.combinacoes), Va = ra(Ta);
var Wa = Oa.obra || ("Galpão " + k(Qa.vao, 2) + " × " + k(Qa.Lt, 2) + " m");
var Xa = Oa.arquivoIfc || "galpao-orcapro.ifc", Ya = Oa.base || "galpao";
var Za = ia(Na), _a = [];
var $a = Sa.aprovado === true, ab = Sa.ok === true;
function bb(gc, hc) { _a.push("<section><h2>" + gc + "</h2>" + hc + "</section>"); }
_a.push("<header><h1>Roteiro CYPE 3D — " + m(Wa) + "</h1><p class=\"nota\">Gerado pelo OrçaPRO em " + Y(Pa) + " · " +
Na.nos.length + " nós · " + Na.barras.length + " barras · " + Na.apoios.length + " apoios · " + Ta.length + " hipóteses · " + Ua.length + " combinações</p>" +
(ab ? ($a ? "<p class=\"ok\">Cálculo do OrçaPRO: todas as barras e limites passam.</p>" : "<p class=\"erro\">Cálculo do OrçaPRO: " + g(Sa.falhas, 0) + " barra(s)/limite(s) NÃO passam — confira no CYPE antes de seguir.</p>") : "<p class=\"aviso\">Resultado sem verificação (só o modelo).</p>") +
"</header>");
var cb = Na.barras.some(function (gc) { return C[gc.etiqueta].tirante; });
bb("<a id=\"como-usar\"></a>1. Como usar no CYPE 3D", Ga(Ea(Na, Sa, { arquivoIfc: Xa, base: Ya }), "roteiro"));
bb("<a id=\"eixos\"></a>2. Eixos e numeração", "<p>Conversão dos eixos do OrçaPRO (X vão, Y para cima, Z comprimento) para os do CYPE (Z para cima), mantendo a regra da mão direita:</p>" +
ma(["CYPE", "OrçaPRO", "No galpão"], [["X", "Z", "comprimento (0 = oitão da frente → " + k(Qa.Lt, 2) + " m = fundo)"], ["Y", "X", "vão (0 = pilar esquerdo → " + k(Qa.vao, 2) + " m = direito)"], ["Z", "Y", "vertical (0 = topo da base)"]]) +
"<p>Os pórticos ficam no plano YZ, em X = " + h(Qa.zs).map(function (gc) { return k(gc, 3); }).join("; ") + " m. Pela regra dos eixos locais do CYPE (barra vertical: z local paralelo ao Y geral), a alma dos pilares já cai no plano do pórtico. <b>Conferir na primeira importação</b>: se a alma dos pilares aparecer perpendicular ao pórtico, gire os pilares 90° e NÃO gire o tapamento.</p>" +
"<p>Numeração: nós 1 a " + Na.nos.length + " e barras 1 a " + Na.barras.length + " (a mesma no IFC — campo descrição — e nos arquivos de texto). Tabelas completas nos <a href=\"#apendice\">apêndices</a>.</p>");
var db = {}; Na.barras.forEach(function (gc) { if (gc.aco && gc.aco.id) { var hc = String(gc.aco.id); (db[hc] = db[hc] || { a: gc.aco, etq: [] }); if (db[hc].etq.indexOf(gc.etiqueta) < 0) db[hc].etq.push(gc.etiqueta); } });
var eb = f(), fb = eb && eb.CONST ? eb.CONST : { E: 200000, G: 77000, nu: 0.3, gamma: 78.5 };
var gb = Object.keys(db).map(function (gc) { var hc = db[gc].a; return [m(gc), i(hc.fy) ? k(hc.fy, 0) : "—", i(hc.fu) ? k(hc.fu, 0) : "—", m(db[gc].etq.join(", "))]; });
var hb = Ua.some(function (gc) { return gc.segundaOrdem; }), ib = Ua.some(function (gc) { return gc.nocional; });
bb("<a id=\"dados\"></a>3. Dados gerais da obra",
"<ul><li>Normas: <b>NBR 8800</b> (aço laminado e soldado), <b>NBR 14762</b> (formados a frio), ações e combinações pela <b>NBR 8681</b>, vento pela <b>NBR 6123</b>.</li>" +
"<li>Aço: E = " + k(fb.E / 1000, 0) + " GPa · G = " + k(fb.G / 1000, 0) + " GPa · ν = " + k(fb.nu, 1) + " · peso específico " + k(fb.gamma, 1) + " kN/m³.</li></ul>" +
ma(["Aço", "fy (MPa)", "fu (MPa)", "Etiquetas"], gb, [0, 1, 1, 0]) +
"<p>Análise do OrçaPRO: " + (hb ? "<b>2ª ordem</b> (P-Δ e P-δ)" : "1ª ordem") + (ib ? " com forças nocionais (imperfeição geométrica, 0,3 % das cargas gravitacionais) em X e em Z do OrçaPRO" : "") +
(Sa.deslocabilidade ? "; deslocabilidade " + m(Sa.deslocabilidade.classe) + " (Δ2/Δ1 = " + k(Sa.deslocabilidade.razao, 3) + ")" + (Sa.deslocabilidade.classe !== "pequena" ? ", rigidez reduzida a 80 % nas combinações últimas" : "") : "") + ". " +
"Por isso os comprimentos de flambagem da seção 6 usam <b>K = 1</b> (NBR 8800, 4.9.7). No CYPE, ative os efeitos de 2ª ordem (P-Δ) na definição do vento; se a análise do CYPE não incluir as imperfeições, use no plano do pórtico um coeficiente de pórtico deslocável (β &gt; 1) — decisão do engenheiro.</p>");
var jb = [], kb = [], lb = [];
Za.forEach(function (gc) {
var hc = {}, ic = [];
gc.barras.forEach(function (jc) { var kc = jc.sec.chave; if (!hc[kc]) { hc[kc] = { sec: jc.sec, aco: jc.aco, n: 0, giro: jc.giro }; ic.push(kc); } hc[kc].n++; });
ic.forEach(function (jc) {
var kc = hc[jc], lc = kc.sec.cype;
jb.push(["<b>" + gc.id + "</b><br><span class=\"nota\">" + m(C[gc.id].desc) + "</span>", String(kc.n), m(kc.sec.nome), "<code>" + m(lc.nome) + "</code>", m(lc.catalogo || "—"),
"<span class=\"cert " + m(lc.certeza) + "\">" + m(lc.certeza) + "</span>", m(kc.aco && kc.aco.id ? kc.aco.id : "—"),
C[gc.id].tirante ? "TIRANTE" : "genérica (aço)", kc.giro ? "90°" : "0°", m(lc.obs || "")]);
if (kc.sec.provisoria) kb.push(gc.id);
else if (lc.certeza === "baixa" || lc.certeza === "nenhuma") lb.push(kc.sec);
});
});
var mb = "", nb = {};
var ob = lb.filter(function (gc) { if (nb[gc.chave]) return false; nb[gc.chave] = true; return true; });
function pb(gc) { return !i(gc) ? "—" : k(gc, Math.abs(gc) < 10 ? 3 : (Math.abs(gc) < 1000 ? 1 : 0)); }
if (ob.length) {
mb = "<h3>Propriedades das seções sem nome confirmado no CYPE (para conferir ou criar seção genérica)</h3>" +
ma(["Perfil (OrçaPRO)", "A (cm²)", "Ix (cm⁴)", "Iy (cm⁴)", "J (cm⁴)", "massa (kg/m)"], ob.map(function (gc) {
var hc = gc.mm || {}; return [m(gc.nome), pb(g(hc.A, NaN) / 100), pb(g(hc.Ix, NaN) / 1e4), pb(g(hc.Iy, NaN) / 1e4), pb(g(hc.J, NaN) / 1e4), k(gc.massa, 2)];
}), [0, 1, 1, 1, 1, 1]);
}
bb("<a id=\"secoes\"></a>4. Seções e materiais (por etiqueta)",
"<p>Certeza do nome: <b>alta</b> = mesmo perfil, nome no padrão confirmado do catálogo do CYPE · <b>media</b> = padrão confirmado, perfil de outra tabela (conferir dimensões) · <b>baixa</b> = catálogo do CYPE não confirmado (procurar pelas dimensões) · <b>nenhuma</b> = seção a definir no CYPE.</p>" +
ma(["Etiqueta", "Barras", "Perfil no OrçaPRO", "Nome no CYPE", "Catálogo", "Certeza", "Aço", "Tipo de barra", "Giro", "Observação"], jb, [0, 1, 0, 0, 0, 0, 0, 0, 1, 0]) +
(kb.length ? "<p class=\"aviso\">" + m(n(kb).join(", ")) + ": o OrçaPRO modela essas barras como ESCORAS biarticuladas com seção provisória (só força normal) — o perfil real (terça, travessa) vem do dimensionamento à parte pela NBR 14762. No CYPE, atribua o perfil formado a frio adotado" +
(n(kb).indexOf("TERCA") >= 0 && i(Qa.th) && Qa.th > 1e-6 ? "; a terça real costuma ficar com a alma perpendicular à telha — no modelo do OrçaPRO ela está na vertical: giro de " + k(Qa.th * 180 / Math.PI, 2) + "° (inclinação da cobertura) se for o caso" : "") +
". Atenção ao peso: veja a nota da seção 7.</p>" : "") + mb);
var qb = {}, rb = [];
Na.apoios.forEach(function (gc) { var hc = Z(gc.a), ic = hc.join("|"); if (!qb[ic]) { qb[ic] = { v: hc, nos: [] }; rb.push(ic); } qb[ic].nos.push(gc.no); });
var sb = rb.map(function (gc) {
var hc = qb[gc]; return [m(_(hc.v)), x.map(function (ic, jc) { return ic + " " + (hc.v[jc] === c ? "fixo" : hc.v[jc] > 0 ? "mola " + k(hc.v[jc] / 1000, 1) : "livre"); }).join(" · "), String(hc.nos.length), oa(hc.nos)];
});
var tb = [];
Za.forEach(function (gc) {
var hc = {}, ic = [];
gc.barras.forEach(function (jc) {
var kc = jc.b.libera || {}, lc = aa(kc.i), mc = aa(kc.j);
if (!lc && !mc) return;
var nc = (lc ? JSON.stringify(kc.i) : "-") + "|" + (mc ? JSON.stringify(kc.j) : "-");
if (!hc[nc]) { hc[nc] = { li: lc ? kc.i : null, lj: mc ? kc.j : null, barras: [] }; ic.push(nc); }
hc[nc].barras.push(jc);
});
ic.forEach(function (jc) {
var kc = hc[jc];
function lc(mc) { if (!mc) return "rígida (1 nos dois planos)"; var nc = []; if (mc.rz) nc.push("xz"); if (mc.ry) nc.push("xy"); return (nc.length ? "0 no" + (nc.length > 1 ? "s planos " : " plano ") + nc.join(" e ") : "rígida") + (mc.rx ? " · torção livre (o CYPE mantém a torção: sem efeito prático)" : ""); }
tb.push(["<b>" + gc.id + "</b>", String(kc.barras.length), lc(kc.li), lc(kc.lj), kc.barras.length === gc.barras.length ? "todas as barras da etiqueta" : qa(Na, kc.barras)]);
});
});
var ub = cb ? "<p>Contraventamento (" + m(Za.filter(function (gc) { return C[gc.id].tirante; }).map(function (gc) { return gc.id; }).join(", ")) + "): tipo de barra <b>TIRANTE</b>. O CYPE exige X (cruz de Santo André) emoldurado nos quatro lados (ou em três com dois apoios), painel retangular e diagonais iguais no mesmo plano; as diagonais NÃO se ligam no cruzamento (não gerar nó no ponto de corte). O OrçaPRO também as trata como só de tração.</p>" : "";
bb("<a id=\"vinculos\"></a>5. Vínculos e rótulas",
"<h3>Apoios (Nó → Vinculação exterior) — eixos gerais do CYPE</h3>" + ma(["Tipo", "Graus de liberdade", "Nós", "Onde (Y · Z → X)"], sb, [0, 0, 1, 0]) +
"<p class=\"nota\">Base " + m(Ra.geometria && Ra.geometria.base ? Ra.geometria.base : "rotulada") + " no OrçaPRO. O giro em torno do eixo vertical (GZ) fica preso para o pilar não girar em torno do próprio eixo; no plano do pórtico a base gira livre (rotulada).</p>" +
"<h3>Rótulas nas pontas (Barra → Coeficientes de engastamento: 0 = articulado, 1 = engastado)</h3>" +
(tb.length ? ma(["Etiqueta", "Barras", "Ponta inicial (nó 1 da barra)", "Ponta final (nó 2)", "Quais"], tb, [0, 1, 0, 0, 0]) : "<p>Nenhuma rótula: todas as ligações são rígidas.</p>") +
"<p class=\"nota\">Plano xz da seção = flexão no eixo forte (alma); plano xy = eixo fraco. No IFC as rótulas vão como condição de ligação na ponta da barra; confira se o CYPE as aplicou.</p>" + ub);
var vb = [], wb = {}, xb = [];
h(Na.G.membros).forEach(function (gc) {
var hc = g(gc.L, 0), ic = gc.flambagem || {}, jc = gc.travamentos || {};
var kc = h(gc.segs).map(function (uc) { return Na.barraPorId[String(uc)]; }).filter(Boolean);
var lc = kc[0], mc = lc ? lc.lado : null, nc = lc ? lc.etiqueta : (gc.papel || "").toUpperCase();
var oc = ka(hc, jc.mais), pc = ka(hc, jc.menos);
var qc = Sa.membros && Sa.membros[gc.id], rc = qc && qc.pior && qc.pior.flt ? qc.pior.flt : null;
var sc = [nc, k(hc, 3), k(ic.Lx, 3), k(ic.Ly, 3), k(ic.Lz, 3), la(h(jc.mais)), la(h(jc.menos)), String(mc)].join("|");
if (!wb[sc]) { wb[sc] = { etq: nc, L: hc, fl: ic, mais: h(jc.mais), menos: h(jc.menos), lbMais: oc, lbMenos: pc, lado: mc, papel: gc.papel, membros: [], cbs: [], razoes: [], mf: [] }; xb.push(sc); }
var tc = wb[sc]; tc.membros.push(gc.id);
if (rc && i(rc.cb)) tc.cbs.push(rc.cb);
if (qc && i(qc.razao)) tc.razoes.push(qc.razao);
if (h(gc.maosFrancesas).length) tc.mf.push(gc.id);
});
function yb(gc, hc) {
if (gc === "viga") return hc > 0 ? "mesa de CIMA" : "mesa de BAIXO";
if (gc === "pilar" || gc === "tapamento") return hc > 0 ? "mesa de DENTRO" : "mesa de FORA";
return hc > 0 ? "mesa +y" : "mesa −y";
}
function zb(gc, hc) {
if (gc === "viga") return hc > 0 ? "terças" : "mãos-francesas";
if (gc === "pilar") return hc > 0 ? "mãos-francesas" : "travessas";
if (gc === "tapamento") return hc > 0 ? "—" : "travessas do oitão";
return "travamentos";
}
function Ab(gc, hc) { if (gc === 1) return hc > 0 ? "aba superior (z+)" : "aba inferior (z−)"; if (gc === -1) return hc > 0 ? "aba inferior (z−)" : "aba superior (z+)"; return "aba: conferir nos eixos locais (seção girada)"; }
function Bb(gc, hc) {
var ic = hc > 0 ? gc.mais : gc.menos, jc = hc > 0 ? gc.lbMais : gc.lbMenos;
return "<b>Lb = " + k(jc, 2) + " m</b> — " + yb(gc.papel, hc) + "<br>" + Ab(gc.lado, hc) +
"<br><span class=\"nota\">" + (ic.length ? "travada em " + la(ic) + " (" + zb(gc.papel, hc) + ")" : "sem travamento intermediário") + "</span>";
}
xb.forEach(function (gc) {
var hc = wb[gc], ic = hc.fl;
var jc = hc.L > 0 ? g(ic.Lx, NaN) / hc.L : NaN, kc = hc.L > 0 ? g(ic.Ly, NaN) / hc.L : NaN;
var lc = n(hc.cbs.slice().sort(function (nc, oc) { return nc - oc; }).map(function (nc) { return k(nc, 2); }));
var mc = !lc.length ? "—" : (lc.length === 1 ? lc[0] : lc[0] + " a " + lc[lc.length - 1]);
vb.push(["<b>" + m(hc.etq) + "</b> " + m(hc.membros.join(", ")) + (hc.mf.length ? "<br><span class=\"nota\">com mão-francesa</span>" : ""), k(hc.L, 2),
"Lk = " + k(ic.Lx, 2) + " m<br><span class=\"nota\">β = " + k(jc, 3) + "</span>", "Lk = " + k(ic.Ly, 2) + " m<br><span class=\"nota\">β = " + k(kc, 3) + "</span>", k(g(ic.Lz, ic.Ly), 2),
Bb(hc, 1), Bb(hc, -1), mc, hc.razoes.length ? l(Math.max.apply(null, hc.razoes)) : "—"]);
});
var Cb = [];
Za.forEach(function (gc) {
if (!C[gc.id].escora && gc.id !== "PORTICO_TRAV" && gc.id !== "OUTRAS") return;
var hc = n(gc.barras.map(function (ic) { return k(ic.L, 3); }));
Cb.push(["<b>" + gc.id + "</b>", String(gc.barras.length), hc.join("; ") + " m", C[gc.id].escora ? "β = 1 nos planos xy e xz (biarticulada entre pórticos/colunas)" : "β = 1 (conferir)", "conforme o perfil adotado"]);
});
bb("<a id=\"flambagem\"></a>6. Flambagem e flambagem lateral (por barra)",
"<p><b>Barra → Flambagem</b>: informe o <b>comprimento de flambagem Lk</b> em cada plano — vale qualquer que seja a divisão das barras no CYPE. O β mostrado é Lk ÷ comprimento do membro inteiro (use-o só se as barras do membro estiverem unidas numa peça). Plano <b>xz</b> = eixo forte (no plano da alma; no pórtico, o plano do pórtico); plano <b>xy</b> = eixo fraco.</p>" +
"<p><b>Barra → Flambagem lateral</b>: comprimento destravado Lb de cada aba (o maior trecho entre travamentos dessa aba; as pontas contam como travadas). O OrçaPRO verifica cada trecho com o seu próprio diagrama de momentos — um Lb único por aba no CYPE é a favor da segurança. Cb: o do OrçaPRO no trecho que governa (o CYPE calcula pelo diagrama; 1,0 é a favor da segurança).</p>" +
ma(["Membros", "L (m)", "Plano xz (forte)", "Plano xy (fraco)", "Lz torção (m)", "FLT — aba +y do OrçaPRO", "FLT — aba −y do OrçaPRO", "Cb (OrçaPRO)", "Aproveitamento máx."], vb, [0, 1, 0, 0, 1, 0, 0, 1, 1]) +
"<p class=\"nota\">Aba superior/inferior pela regra dos eixos locais do CYPE (z local para cima; barra vertical: z local = +Y geral) — o diálogo desenha os eixos: confira o lado. Lz (flexo-torção): o OrçaPRO usa o mesmo vão destravado do eixo fraco.</p>" +
(Cb.length ? "<h3>Escoras, terças e travessas</h3>" + ma(["Etiqueta", "Barras", "Comprimento", "Flambagem", "Flambagem lateral"], Cb, [0, 1, 1, 0, 0]) +
"<p class=\"nota\">O OrçaPRO não verifica essas barras (seção provisória, só força normal): o perfil real e a sua flambagem saem do dimensionamento das terças/travessas.</p>" : ""));
var Db = Ta.filter(sa)[0] || null;
function Eb(gc, hc, ic, jc, kc, lc) {
var mc = kc && i(kc.desf) ? k(kc.desf, 2) + (i(kc.fav) ? " / " + k(kc.fav, 2) : "") : "—";
var nc = kc && kc.psi ? "ψ0 = " + k(kc.psi.psi0, 1) + " · ψ1 = " + k(kc.psi.psi1, 1) + " · ψ2 = " + k(kc.psi.psi2, 1) : "—";
return ["<b>" + gc + "</b>", hc, ic, jc + (kc && kc.nomeCat ? "<br><span class=\"nota\">" + m(kc.nomeCat) + "</span>" : ""), mc, nc, lc];
}
var Fb = [];
if (Db) Fb.push(Eb("PP", "(parte de " + m(Db.id) + ")", "Peso próprio dos perfis (automático no CYPE)", "Permanente", wa(Db, Ua), "—"));
Ta.forEach(function (gc) {
var hc = gc.tipo === "G" ? "Permanente" : gc.tipo === "Q" ? "Variável — sobrecarga" : gc.tipo === "W" ? "Variável — vento" : m(gc.tipo);
var ic = gc.tipo === "W" && i(gc.direcao) ? k(gc.direcao, 0) + "° (sopra no sentido " + ({ 0: "+X", 90: "+Y", 180: "−X", 270: "−Y" }[gc.direcao] || "?") + ")" : "—";
Fb.push(Eb(m(Va[gc.id]), m(gc.id), m(gc.nome || gc.id) + (sa(gc) ? " <span class=\"nota\">(sem o peso próprio, que é o PP)</span>" : ""), hc, wa(gc, Ua), ic));
});
var Gb = Sa.vento || null, Hb = (Sa.parametros && Sa.parametros.cargas) || {};
var Ib = g(Hb.tercaMassa, 6), Jb = g(Qa.esp, NaN);
var Kb = "<p>O <b>Peso próprio (PP)</b> o CYPE gera sozinho (pela seção e pelo aço). Crie as demais hipóteses abaixo, cada uma com a categoria de mesmos γ e ψ, e lance as cargas de cada uma. Todas as cargas estão nos <b>eixos gerais do CYPE</b> (FZ &lt; 0 = para baixo) e agrupadas por valor: selecione os nós/barras do grupo e lance uma vez.</p>" +
ma(["CYPE", "OrçaPRO", "Nome", "Tipo / categoria (NBR 8681)", "γ desf. / fav.", "ψ", "Direção"], Fb, [0, 0, 0, 0, 1, 0, 0]) +
"<p class=\"aviso\">Peso de terças e travessas: elas não têm perfil no modelo do OrçaPRO, então o peso delas já está nas cargas permanentes (terças de " + k(Ib, 1) + " kg/m → " + k(Ib * 0.00981 * Jb, 3) +
" kN por nó de terça nos pórticos internos, metade nos de extremidade; travessas dentro do peso do fechamento lateral dos pilares). Se você atribuir perfis a essas barras no CYPE, o peso próprio delas entra sozinho no PP — desconte essa parcela para não somar duas vezes.</p>";
Ta.forEach(function (gc) {
var hc = za(Na, gc);
Kb += "<h3>" + m(Va[gc.id]) + " — " + m(gc.nome || gc.id) + " <span class=\"nota\">(OrçaPRO \"" + m(gc.id) + "\")</span></h3>";
if (hc.pp) {
var ic = {}, jc = [];
hc.pp.barras.forEach(function (kc) { var lc = g(kc.b.secao && kc.b.secao.A, 0), mc = (hc.pp.fator - 1) * fb.gamma * lc, nc = kc.etiqueta + "|" + mc.toFixed(4); if (!ic[nc]) { ic[nc] = { etq: kc.etiqueta, q: mc, n: 0 }; jc.push(nc); } ic[nc].n++; });
Kb += "<p>Peso próprio dos perfis: automático no CYPE (hipótese Peso próprio)." + (hc.pp.fator > 1 + 1e-9 ? " O OrçaPRO soma <b>" + k((hc.pp.fator - 1) * 100, 0) + " %</b> para chapas, parafusos e enrijecedores — lance como carga permanente distribuída (FZ, kN/m):" : "") + "</p>";
if (hc.pp.fator > 1 + 1e-9) Kb += ma(["Etiqueta", "Barras", "qZ (kN/m)"], jc.map(function (kc) { var lc = ic[kc]; return ["<b>" + lc.etq + "</b>", String(lc.n), k(-lc.q, 4)]; }), [0, 1, 1]) +
(jc.some(function (kc) { return C[ic[kc].etq].tirante; }) ? "<p class=\"nota\">Tirantes não aceitam carga no CYPE: a parcela deles fica de fora.</p>" : "");
}
if (gc.tipo === "W") Kb += Aa(Gb, gc, Qa) || (Gb ? "" : "<p class=\"nota\">Pressões do vento: vento informado ao cálculo sem a tabela de zonas (as cargas abaixo já são as resultantes).</p>");
if (hc.nos.length) Kb += "<p>Cargas em <b>nós</b> (kN" + (hc.nos.some(function (kc) { return kc.F.slice(3).some(function (lc) { return Math.abs(lc) > 5e-4; }); }) ? "; momentos em kN·m" : "") + "):</p>" +
ma(["FX", "FY", "FZ", "Nós", "Onde (Y · Z → X)"], hc.nos.map(function (kc) {
var lc = kc.F.slice(3).some(function (mc) { return Math.abs(mc) > 5e-4; }) ? "<br><span class=\"nota\">MX; MY; MZ = " + ya(kc.F.slice(3)) + "</span>" : "";
return [k(kc.F[0], 3), k(kc.F[1], 3), k(kc.F[2], 3) + lc, String(kc.nos.length), oa(kc.nos)];
}), [1, 1, 1, 1, 0]);
if (hc.barras.length) Kb += "<p>Cargas em <b>barras</b> (kN/m, eixos gerais, uniformes salvo indicação):</p>" +
ma(["qX", "qY", "qZ", "Trecho", "Barras", "Quais"], hc.barras.map(function (kc) {
var lc = kc.q, mc = (lc.a > 1e-6 || lc.b < 1 - 1e-6) ? "de " + k(lc.a * 100, 0) + " % a " + k(lc.b * 100, 0) + " % do comprimento" : "barra inteira";
var nc = kc.uniforme ? [k(lc.qa[0], 3), k(lc.qa[1], 3), k(lc.qa[2], 3)] : [0, 1, 2].map(function (oc) { return k(lc.qa[oc], 3) + " → " + k(lc.qb[oc], 3); });
return nc.concat([mc, String(kc.barras.length), qa(Na, kc.barras)]);
}), [1, 1, 1, 0, 1, 0]);
if (!hc.nos.length && !hc.barras.length && !hc.pp) Kb += "<p>Sem cargas neste caso.</p>";
});
Kb += "<p class=\"nota\">Cobertura (premissas do OrçaPRO): telha " + k(g(Hb.telhaPeso, 0.05), 2) + " kN/m² na superfície; permanente extra (instalações, forro) " + k(g(Hb.permanenteExtra, 0.10), 2) + " kN/m² em projeção" +
(Sa.sobrecarga && i(Sa.sobrecarga.q) ? "; sobrecarga " + k(Sa.sobrecarga.q, 2) + " kN/m² em projeção" : "") + " — úteis se preferir lançar por panos no CYPE (a distribuição muda um pouco).</p>";
if (Sa.sobrecarga && Sa.sobrecarga.texto) Kb += "<p class=\"nota\">Sobrecarga: " + m(Sa.sobrecarga.texto) + " — " + m(Sa.sobrecarga.referencia || "") + ". " + m(Sa.sobrecarga.concentradaTexto || "") + "</p>";
bb("<a id=\"cargas\"></a>7. Hipóteses e cargas", Kb);
var Lb = Ua.map(function (gc) {
var hc = []; if (gc.segundaOrdem) hc.push("2ª ordem"); if (gc.nocional) hc.push("nocional " + (gc.nocional.dir && gc.nocional.dir[0] ? (gc.nocional.dir[0] < 0 ? "−" : "+") + "X OrçaPRO (= Y CYPE)" : (gc.nocional.dir && gc.nocional.dir[2] < 0 ? "−" : "+") + "Z OrçaPRO (= X CYPE)"));
return [m(gc.id), m(gc.tipo), m(gc.nome || ""), m(gc.descricao || ""), m(ua(gc.fatores, Va, Ta)), m(hc.join("; ")) || "—"];
});
bb("<a id=\"combinacoes\"></a>8. Combinações (as do OrçaPRO, para conferir)",
"<p>No CYPE, use a geração automática de combinações da NBR 8681/8800, com cada hipótese na categoria de mesmos γ e ψ da tabela da seção 7 (" +
m(Ta.filter(function (gc) { return gc.tipo === "G"; }).map(function (gc) { var hc = wa(gc, Ua); return ta(gc, Va) + ": γ = " + k(hc.desf, 2); }).join("; ")) +
"). Se uma permanente entrar no CYPE com outro γ, os esforços dos dois programas não batem.</p>" +
ma(["Id", "Tipo", "Nome", "Fatores (OrçaPRO)", "No CYPE (hipóteses)", "Análise"], Lb, [0, 0, 0, 0, 0, 0]));
var Mb = Ra.geometria || {}, Nb = Ra.fechamentos || {};
var Ob = ma(["Dado", "Valor"], [
["Vão", k(Qa.vao, 2) + " m"], ["Comprimento", k(Qa.Lt, 2) + " m"], ["Pórticos", (g(Qa.nV, 0) + 1) + " (vãos de " + k(Qa.esp, 3) + " m)"],
["Pé-direito (até o beiral)", k(Qa.H, 2) + " m"], ["Inclinação", k(g(Qa.i, 0) * 100, 1) + " % (" + k(Math.atan(g(Qa.i, 0)) * 180 / Math.PI, 2) + "°)"],
["Cobertura", (g(Qa.aguas, 2) === 1 ? "uma água" : "duas águas") + (Qa.aguas === 2 ? " · cumeeira a " + k(g(Qa.H, 0) + g(Qa.i, 0) * g(Qa.vao, 0) / 2, 2) + " m" : "")],
["Fechamentos", ["esquerda", "direita", "frente", "fundo"].map(function (gc) { var hc = Nb[gc] || {}; return gc + ": " + m(hc.tipo || "—") + (hc.tipo === "misto" && i(hc.alturaAlvenaria) ? " (alvenaria até " + k(hc.alturaAlvenaria, 2) + " m)" : ""); }).join("; ")],
["Base dos pilares", m(Mb.base || "rotulada")], ["Telha", m((Ra.cobertura && Ra.cobertura.telhaNome) || "—")],
["Permanente da cobertura", k(g(Hb.telhaPeso, 0.05), 2) + " kN/m² (telha) + " + k(g(Hb.permanenteExtra, 0.10), 2) + " kN/m² (extra)"],
["Sobrecarga de cobertura", k(Sa.sobrecarga ? Sa.sobrecarga.q : g(Hb.sobrecarga, NaN), 2) + " kN/m²"]
]);
var Pb;
if (Gb && i(Gb.v0)) {
var Qb = Gb.s2 || {}, Rb = Qb.porDirecao || {};
var Sb = [0, 90, 180, 270].filter(function (gc) { return Rb[gc]; }).map(function (gc) { return gc + "°: classe " + m(Rb[gc].classe) + " (S2 = " + k(Rb[gc].valor, 3) + ")"; }).join("; ");
Pb = ma(["Dado (NBR 6123)", "Valor", "De onde vem"], [
["V0", k(Gb.v0, 1) + " m/s", m((Gb.v0Info && Gb.v0Info.origem) || "") + (Gb.v0Info && i(Gb.v0Info.lat) ? " · " + k(Gb.v0Info.lat, 5) + "; " + k(Gb.v0Info.lon, 5) : "") + (Gb.v0Info && Gb.v0Info.descricao ? " · " + m(Gb.v0Info.descricao) : "")],
["S1", k(Gb.s1 && Gb.s1.valor, 3), m((Gb.s1 && Gb.s1.formula) || "")],
["S2 — categoria", m(Qb.categoria || "—"), "rugosidade do terreno (5.3.1)"],
["S2 — classe", m(Qb.classe || "—") + (Sb ? "<br><span class=\"nota\">" + Sb + "</span>" : ""), "dimensão frontal (5.3.2); z = " + k(Qb.z, 2) + " m"],
["S3", k(Gb.s3, 2), Gb.s3Info ? "grupo " + m(Gb.s3Info.grupo) + " (NBR 6123:" + m(Gb.s3Info.edicao || "1988") + ") — " + m(Gb.s3Info.desc || "") : ""],
["Vk / q", k(Gb.vk, 2) + " m/s · " + k(Gb.q, 4) + " kN/m²", "direção que governa"],
["Cpi", n(h(Gb.cpi).map(function (gc) { return k(gc.valor, 2); })).join(" ou ") || "—", m(n(h(Gb.cpi).map(function (gc) { return gc.cenarioNome || ""; })).join("; "))]
], [0, 1, 0]) + "<p class=\"nota\">" + m(Gb.edicoes || ((Gb.norma || "NBR 6123") + " — " + (Gb.edicao || "") + ".")) + "</p>";
} else if (Sa.parametros && Sa.parametros.vento && typeof Sa.parametros.vento === "object") {
var Tb = Sa.parametros.vento;
Pb = "<p>Entrada do vento informada ao cálculo (o resultado detalhado da NBR 6123 não veio junto): V0 = " + k(g(Tb.v0, NaN), 1) + " m/s · categoria " + m(Tb.categoria || "—") + " · grupo S3 " + (+Tb.grupoS3 > 20230 ? m(+Tb.grupoS3 - 20230) + " da edição de 2023" : m(Tb.grupoS3 || "—")) + (Tb.s1 && Tb.s1.tipo ? " · S1: " + m(Tb.s1.tipo) : "") + ".</p>";
} else {
Pb = "<p class=\"aviso\">Este cálculo não trouxe os dados da NBR 6123 (V0, S1, S2, S3): o vento foi informado já em pressões. Para usar o Gerador de pórticos, informe V0, S1, categoria/classe de S2 e S3 do local.</p>";
}
bb("<a id=\"vento\"></a>9. Vento — dados para o Gerador de pórticos do CYPE",
"<p>Caminho alternativo para CONFERIR o vento: o Gerador de pórticos do CYPE (só pela tela) gera as cargas de vento com estes dados e exporta para uma obra NOVA do CYPE 3D. Compare as pressões com as do OrçaPRO (seção 7).</p>" + Pb + "<h3>Geometria e cargas para o Gerador</h3>" + Ob);
var Ub = "";
if (ab) {
var Vb = Object.keys(Sa.grupos || {}).map(function (gc) {
var hc = Sa.grupos[gc] || {}, ic = hc.membro && Sa.membros ? Sa.membros[hc.membro] : null, jc = ic && ic.pior ? ic.pior : null;
return [m(gc), m(hc.perfil || ""), l(hc.razao), m(hc.membro || ""), m(hc.governaELS ? "deslocamento (ELS)" : (ic && ic.governante) || (gc === "contravento" ? "tração" : "")),
jc ? m(jc.comb || "") + " · x = " + k(jc.x, 2) + " m" : "—", jc ? "N = " + k(jc.N, 1) + " kN · |M| = " + k(Math.abs(g(jc.Mz, NaN)), 1) + " kN·m · V = " + k(Math.abs(g(jc.Vy, NaN)), 1) + " kN" : (gc === "contravento" && Sa.contravento ? "N = " + k(Sa.contravento.N, 1) + " kN" : "—")];
});
Ub += "<h3>Barras (aproveitamento máximo por grupo)</h3>" + ma(["Grupo", "Perfil", "Aproveitamento", "Membro", "Governa", "Combinação", "Esforços no ponto que governa"], Vb, [0, 0, 1, 0, 0, 0, 0]);
var Wb = h(Sa.servico), Xb = function (gc) { return Wb.filter(function (hc) { return hc.tipo === gc; }).sort(function (hc, ic) { return ic.razao - hc.razao; })[0]; };
var Yb = [Xb("pilarTopo"), Xb("viga")].filter(Boolean).map(function (gc) { return [m(gc.texto || gc.tipo), m(gc.membro), k(gc.valor * 1000, 1) + " mm", k(gc.limite * 1000, 1) + " mm", l(gc.razao), m(gc.comb || "")]; });
if (Yb.length) Ub += "<h3>Deslocamentos (ELS, combinações raras)</h3>" + ma(["Limite", "Membro", "Valor", "Limite", "Razão", "Combinação"], Yb, [0, 0, 1, 1, 1, 0]);
var Zb = [];
if (Sa.deslocabilidade) Zb.push("Deslocabilidade: Δ2/Δ1 = " + k(Sa.deslocabilidade.razao, 3) + " (" + m(Sa.deslocabilidade.classe) + ")");
h(Sa.flambagem).forEach(function (gc) { Zb.push("Flambagem global: λcr = " + k(gc.lambda, 2) + " na combinação " + m(gc.combinacao) + " (" + m(gc.nome || "") + ")"); });
if (i(Sa.peso)) Zb.push("Peso de aço: " + k(Sa.peso, 0) + " kg (" + k(Sa.taxa, 2) + " kg/m²; terças e travessas à parte)" + (Sa.pesoGrupos ? " — " + Object.keys(Sa.pesoGrupos).map(function (gc) { return m(gc) + " " + k(Sa.pesoGrupos[gc], 0) + " kg"; }).join(", ") : ""));
if (Zb.length) Ub += "<ul>" + Zb.map(function (gc) { return "<li>" + gc + "</li>"; }).join("") + "</ul>";
var _b = Sa.reacoes || {}, $b = Na.apoios.map(function (gc) { return gc.no.id; }).filter(function (gc) { return _b[gc]; });
if ($b.length) {
var ac = $b.map(function (gc) {
var hc = _b[gc].envELU || {}, ic = Na.porId[gc], jc = function (kc) { return kc ? k(kc[0], 1) + " / " + k(kc[1], 1) : "—"; };
return [String(ic.num) + " <span class=\"nota\">" + m(gc) + "</span>", k(ic.c[0], 3) + "; " + k(ic.c[1], 3), jc(hc.Fz), jc(hc.Fx), jc(hc.Fy), jc(hc.Mz), jc(hc.Mx)];
});
Ub += "<h3>Reações nas bases — envoltória das combinações últimas (mín / máx)</h3><p class=\"nota\">Força do apoio sobre a estrutura, eixos do CYPE (FZ &gt; 0 = para cima); kN e kN·m.</p>" +
ma(["Nó", "X; Y", "FX", "FY", "FZ", "MX", "MY"], ac, [0, 1, 1, 1, 1, 1, 1]);
var bc = [];
$b.forEach(function (gc) {
var hc = _b[gc].porCaso || {}, ic = Na.porId[gc];
Object.keys(hc).forEach(function (jc) {
var kc = h(hc[jc]).map(function (pc) { return g(pc, NaN); }); while (kc.length < 6) kc.push(NaN);
var lc = v(kc.slice(0, 3)), mc = v(kc.slice(3, 6)), nc = Ta.filter(function (pc) { return pc.id === jc; })[0];
var oc = nc ? ta(nc, Va) : (Va[jc] || jc);
bc.push([String(ic.num) + " <span class=\"nota\">" + m(gc) + "</span>", m(oc) + " <span class=\"nota\">(" + m(jc) + ")</span>", k(lc[0], 2), k(lc[1], 2), k(lc[2], 2), k(mc[0], 2), k(mc[1], 2)]);
});
});
if (bc.length) Ub += "<details><summary>Reações por hipótese (valores característicos)</summary>" + ma(["Nó", "Hipótese", "FX", "FY", "FZ", "MX", "MY"], bc, [0, 0, 1, 1, 1, 1, 1]) + "</details>";
}
if (h(Sa.avisos).length) Ub += "<h3>Avisos do cálculo</h3><ul>" + Sa.avisos.map(function (gc) { return "<li>" + m(gc) + "</li>"; }).join("") + "</ul>";
} else Ub += "<p class=\"aviso\">Sem resultado de verificação neste arquivo.</p>";
var cc = h(Sa.decisoes).length ? Sa.decisoes : h(Na.G.decisoes);
if (cc.length) Ub += "<h3>Decisões do OrçaPRO</h3>" + ma(["Tema", "Decisão", "Motivo"], cc.map(function (gc) { return [m(gc.tema), m(gc.decisao), m(gc.motivo)]; }));
Ub += "<h3>Diferenças esperadas entre os dois modelos</h3><ul>" +
"<li>2ª ordem e imperfeições: o OrçaPRO faz P-Δ e P-δ com forças nocionais e rigidez reduzida; o CYPE amplifica o vento (P-Δ aproximado).</li>" +
"<li>Acréscimo de ligações sobre o peso próprio (seção 7) e peso de terças/travessas (cargas nodais × peso próprio do perfil no CYPE).</li>" +
"<li>Terças e travessas: seção provisória no OrçaPRO × perfil real no CYPE (muda pouco o pórtico: são biarticuladas).</li>" +
"<li>Tirantes: o OrçaPRO tira a diagonal comprimida a cada combinação; o CYPE passa a compressão para a diagonal tracionada (método aproximado do CYPE).</li>" +
"<li>Flambagem lateral: Lb por trecho (OrçaPRO) × Lb único por aba (CYPE).</li></ul>";
bb("<a id=\"resultado\"></a>10. Resultado do OrçaPRO, para comparar", Ub);
var dc = Na.nos.map(function (gc) { var hc = Na.apoioDoNo[gc.id]; return [String(gc.num), m(gc.id), k(gc.c[0], 4), k(gc.c[1], 4), k(gc.c[2], 4), hc ? m(_(Z(hc))) : ""]; });
var ec = Na.barras.map(function (gc) {
var hc = gc.b.libera || {}; var ic = []; if (aa(hc.i)) ic.push("início"); if (aa(hc.j)) ic.push("fim");
return [String(gc.num), m(gc.id), gc.i.num + " → " + gc.j.num, k(gc.L, 3), gc.etiqueta, m(gc.sec.cype.nome), ic.join(" e ") || ""];
});
bb("<a id=\"apendice\"></a>Apêndices",
"<details><summary>A. Nós (" + Na.nos.length + ") — coordenadas em m, eixos do CYPE</summary>" + ma(["Nº", "Id OrçaPRO", "X", "Y", "Z", "Apoio"], dc, [1, 0, 1, 1, 1, 0]) + "</details>" +
"<details><summary>B. Barras (" + Na.barras.length + ")</summary>" + ma(["Nº", "Id OrçaPRO", "Nós", "L (m)", "Etiqueta", "Seção no CYPE", "Rótula"], ec, [1, 0, 0, 1, 0, 0, 0]) + "</details>" +
"<details><summary>C. Arquivos de texto por etiqueta</summary>" + ma(["Arquivo", "Etiqueta", "Barras", "Descrição"], Za.map(function (gc) { return ["<code>" + m(Ya) + "_" + gc.id + ".txt</code>", gc.id, String(gc.barras.length), m(C[gc.id].desc)]; }), [0, 0, 1, 0]) +
"<p class=\"nota\">Importe cada arquivo com a etiqueta do mesmo nome (Geometria → Importar → arquivo de texto). A numeração é única: os nós coincidentes se unem na importação.</p></details>");
var fc = ":root{--tinta:#1d2733;--suave:#5b6878;--linha:#d3dbe4;--fundo:#fff;--cab:#eef2f6;--zebra:#f6f8fa;--realce:#0b5cad;--aviso:#9a5b00;--erro:#a3241b;--ok:#1e7a3c}" +
"*{box-sizing:border-box}body{margin:0;background:var(--fundo);color:var(--tinta);font:14px/1.45 \"Segoe UI\",Arial,sans-serif}" +
"main{max-width:1180px;margin:0 auto;padding:24px 16px 64px}h1{font-size:22px;margin:0 0 4px}h2{font-size:17px;margin:30px 0 8px;padding-bottom:4px;border-bottom:2px solid var(--realce)}h3{font-size:15px;margin:18px 0 6px}" +
".rola{overflow-x:auto;margin:6px 0 12px}table{border-collapse:collapse;width:100%;font-size:12.5px}th,td{border:1px solid var(--linha);padding:4px 6px;text-align:left;vertical-align:top}" +
"th{background:var(--cab)}tbody tr:nth-child(even) td{background:var(--zebra)}td.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}" +
".nota{color:var(--suave);font-size:12.5px}.aviso{border-left:4px solid var(--aviso);background:#fff7e6;padding:8px 12px}.erro{border-left:4px solid var(--erro);background:#fdecea;padding:8px 12px}.ok{border-left:4px solid var(--ok);background:#eaf6ee;padding:8px 12px}" +
".cert{padding:1px 6px;border-radius:8px;font-size:12px}.cert.alta{background:#eaf6ee}.cert.media{background:#eef4fb}.cert.baixa{background:#fff7e6}.cert.nenhuma{background:#fdecea}" +
"ol.guia{padding-left:24px}ol.guia>li{margin:12px 0;padding:6px 10px;border-left:3px solid var(--linha)}ol.guia p{margin:2px 0}ol.guia .tit{font-size:14.5px}.onde{color:var(--suave)}.conf{margin-top:2px}" +
".acf{font-style:italic;color:var(--aviso);white-space:nowrap}ul.probs li{margin:5px 0}" +
"code{font:12.5px Consolas,monospace;background:#f2f4f7;padding:0 3px}details{margin:8px 0}summary{cursor:pointer;font-weight:600}" +
"@media print{h2{break-after:avoid}tr{break-inside:avoid}details>*{display:block}.rola{overflow:visible}}";
return "<!doctype html>\n<html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Roteiro CYPE 3D</title><style>" + fc + "</style></head><body><main>" + _a.join("\n") + "</main></body></html>\n";
}
function Ja(La, Ma) {
var Na = Ma || {}, Oa = String(Na.base || "galpao").replace(/[^A-Za-z0-9_-]+/g, "_"), Pa = {};
Object.keys(Na).forEach(function (Ra) { Pa[Ra] = Na[Ra]; });
Pa.base = Oa; Pa.arquivoIfc = Na.arquivoIfc || Oa + ".ifc"; Pa.arquivo = Pa.arquivoIfc;
var Qa = [{ nome: Pa.arquivoIfc, tipo: "application/x-step", conteudo: da(La, Pa) }, { nome: Oa + ".txt", tipo: "text/plain", conteudo: ga(La) }];
ha(La, Pa).forEach(function (Ra) { Qa.push({ nome: Ra.arquivo, tipo: "text/plain", conteudo: Ra.texto }); });
Qa.push({ nome: Oa + "-roteiro-cype.html", tipo: "text/html", conteudo: Ia(La, Pa) });
return Qa;
}
var Ka = { VERSAO: b, RIGIDO: c, ETIQUETAS: B, ifc: da, txt: ga, txtEtiquetas: ha, roteiro: Ia, comoUsarHTML: Ha, nomeCype: F, arquivos: Ja,
paraCype: v, _interno: { lerModelo: G, guid: U, sReal: N, ascii: L, vinculoCype: Z, liberacao: $, eixosOrca: y, eixosCypePadrao: z, cargasDoCaso: za } };
a.AcoCype = Ka;
if (typeof module !== "undefined" && module.exports) module.exports = Ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
