/*RA:cbfbc452ec0c1cb994619cc28c23d02b:6790a2c6ea9da05616eda1a5033570cd*/
(function (a) {
"use strict";
var b = Math.PI / 180;
function c(Na) { return Object.prototype.toString.call(Na) === "[object Array]" ? Na : []; }
function d(Na) { return Na == null ? "" : String(Na); }
function e(Na, Oa) { if (Na == null || Na === "") return Oa; var Pa = Number(String(Na).replace(",", ".")); return isFinite(Pa) ? Pa : Oa; }
function f(Na) { return typeof Na === "number" && isFinite(Na); }
function g(Na, Oa, Pa) { return Na < Oa ? Oa : (Na > Pa ? Pa : Na); }
function h(Na) { return Math.round(Na * 1000) / 1000; }
function i(Na) { return Math.round(Na * 10) / 10; }
function j(Na, Oa) {
if (a[Na]) return a[Na];
if (typeof require === "function") { try { return require(Oa); } catch (Pa) {} }
return null;
}
var k = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n" };
function l(Na) {
return d(Na).toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (Oa) { return k[Oa] || Oa; })
.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function m(Na) { Na = g(e(Na, 0), 0, 1); return Na <= 0.04045 ? Na / 12.92 : Math.pow((Na + 0.055) / 1.055, 2.4); }
function n(Na) { Na = Math.max(0, e(Na, 0)); return Na <= 0.0031308 ? Na * 12.92 : 1.055 * Math.pow(Na, 1 / 2.4) - 0.055; }
function o(Na) {
var Oa = /^#?([0-9a-f]{6})$/i.exec(d(Na).trim()); if (!Oa) return null;
var Pa = parseInt(Oa[1], 16); return [((Pa >> 16) & 255) / 255, ((Pa >> 8) & 255) / 255, (Pa & 255) / 255];
}
function p(Na) { var Oa = o(Na); return Oa ? [m(Oa[0]), m(Oa[1]), m(Oa[2])] : null; }
function q(Na) { return "#" + Na.map(function (Oa) { var Pa = Math.round(g(Oa, 0, 1) * 255).toString(16); return Pa.length < 2 ? "0" + Pa : Pa; }).join(""); }
function r(Na) { return 0.2126 * Na[0] + 0.7152 * Na[1] + 0.0722 * Na[2]; }
function s(Na) { var Oa = Math.max(Na[0], Na[1], Na[2]), Pa = Math.min(Na[0], Na[1], Na[2]); return Oa > 0.001 ? (Oa - Pa) / Oa : 0; }
function t(Na) {
if (!Na) return true;
var Oa = Math.max(Na[0], Na[1], Na[2]), Pa = Math.min(Na[0], Na[1], Na[2]);
return s(Na) < 0.08 && Oa < 0.93 && Pa > 0.25;
}
var u = [
[/\b(preto|preta|black|grafite|chumbo)\b/, "#222324"], [/\b(branco|branca|white|neve|gelo)\b/, "#f2f2ef"],
[/\b(bronze)\b/, "#5a4632"], [/\b(champanhe|champagne)\b/, "#b7a283"], [/\b(cinza claro|prata|silver)\b/, "#c8cacc"],
[/\b(cinza|grey|gray)\b/, "#8d8f91"], [/\b(bege|areia|marfim|off white)\b/, "#ddd2bd"], [/\b(azul)\b/, "#3f6c9a"],
[/\b(verde)\b/, "#4f7a4a"], [/\b(vermelho|vermelha|red)\b/, "#9c2f2a"], [/\b(amarelo|amarela)\b/, "#e0b43b"]
];
function v(Na) {
var Oa = l(Na);
for (var Pa = 0; Pa < u.length; Pa++) if (u[Pa][0].test(Oa)) return o(u[Pa][1]);
return null;
}
function w(Na) {
var Oa = d(Na).toLowerCase().replace(/,/g, ".");
var Pa = /(\d{1,3}(?:\.\d)?)\s*(?:x|×|\*)\s*(\d{1,3}(?:\.\d)?)\s*(mm|cm|m)?\b/.exec(Oa);
if (!Pa) return null;
var Qa = +Pa[1], Ra = +Pa[2], Sa = Pa[3] || "cm", Ta = Sa === "mm" ? 0.001 : (Sa === "m" ? 1 : 0.01);
var Ua = Qa * Ta, Va = Ra * Ta;
if (!(Ua >= 0.02 && Ua <= 3 && Va >= 0.02 && Va <= 3)) return null;
return [Math.round(Ua * 1000) / 1000, Math.round(Va * 1000) / 1000];
}
function x(Na) {
var Oa = /(\d{1,2}(?:[.,]\d)?)\s*mm\b/.exec(d(Na).toLowerCase());
if (!Oa) return null;
var Pa = +Oa[1].replace(",", ".") / 1000;
return Pa >= 0.002 && Pa <= 0.05 ? Pa : null;
}
var y = {
rugosidade: [0, 1], metalicidade: [0, 1], transmissao: [0, 1], ior: [1, 2.5], clearcoat: [0, 1], clearcoat_rugosidade: [0, 1],
sheen: [0, 1], sheen_rugosidade: [0, 1], relevo: [0, 1], espessura_m: [0, 5]
};
var z = ["sempre", "se_definida", "nunca"];
function A(Na) {
var Oa = [];
if (!Na || typeof Na !== "object") return { ok: false, erros: ["biblioteca vazia"] };
var Pa = Na.fontes || {}, Qa = {};
c(Na.materiais).forEach(function (Ta, Ua) {
var Va = "material " + (Ta && Ta.id || ("#" + Ua));
if (!Ta || !Ta.id || !/^[a-z0-9_]+$/.test(Ta.id)) { Oa.push(Va + ": id inválido"); return; }
if (Qa[Ta.id]) Oa.push(Va + ": id repetido"); Qa[Ta.id] = 1;
if (!d(Ta.nome)) Oa.push(Va + ": sem nome");
if (!c(Ta.termos).length) Oa.push(Va + ": sem termos");
c(Ta.termos).concat(c(Ta.genericos)).forEach(function (Za) { if (l(Za) !== Za) Oa.push(Va + ": termo \"" + Za + "\" não está normalizado (minúsculo, sem acento)"); });
if (!o(Ta.cor)) Oa.push(Va + ": cor inválida");
if (z.indexOf(Ta.corDoModelo) < 0) Oa.push(Va + ": corDoModelo inválido");
["rugosidade", "metalicidade", "ior", "transmissao"].forEach(function (Za) { if (!f(Ta[Za])) Oa.push(Va + ": falta " + Za); });
Object.keys(y).forEach(function (Za) {
if (Ta[Za] == null) return;
var _a = y[Za];
if (!f(Ta[Za]) || Ta[Za] < _a[0] || Ta[Za] > _a[1]) Oa.push(Va + ": " + Za + " = " + Ta[Za] + " fora da faixa física [" + _a[0] + ", " + _a[1] + "]");
});
if (Ta.metalicidade !== 0 && Ta.metalicidade !== 1) Oa.push(Va + ": metalicidade é 0 ou 1 (material real é metal ou não é)");
if (Ta.transmissao > 0 && !(Ta.metalicidade === 0)) Oa.push(Va + ": metal não transmite luz");
if (Ta.transmissao > 0 && !(Ta.espessura_m > 0)) Oa.push(Va + ": material transparente sem espessura de transmissão");
if (Ta.sheen > 0 && !o(Ta.sheen_cor)) Oa.push(Va + ": sheen sem cor");
if (Ta.atenuacao && (!o(Ta.atenuacao.cor) || !(Ta.atenuacao.distancia_m > 0))) Oa.push(Va + ": atenuação inválida");
var Wa = Ta.fontes || {};
["otica", "superficie", "cor"].forEach(function (Za) { if (!Wa[Za]) Oa.push(Va + ": sem fonte de " + Za); else if (!Pa[Wa[Za]]) Oa.push(Va + ": fonte \"" + Wa[Za] + "\" não existe"); });
var Xa = Ta.textura;
if (Xa) {
if (!Wa.textura || !Pa[Wa.textura]) Oa.push(Va + ": textura sem fonte");
if (Xa.tipo === "cc0") { if (!/^[a-z0-9_]+$/.test(d(Xa.slug))) Oa.push(Va + ": textura CC0 sem slug"); }
else if (Xa.tipo === "rejunte") {
var Ya = c(Xa.peca_m);
if (Ya.length !== 2 || !(Ya[0] > 0.02 && Ya[1] > 0.02 && Ya[0] <= 3 && Ya[1] <= 3)) Oa.push(Va + ": peça do rejunte inválida");
if (!(Xa.junta_mm >= 0.5 && Xa.junta_mm <= 20)) Oa.push(Va + ": junta inválida");
if (!o(Xa.cor_junta)) Oa.push(Va + ": cor da junta inválida");
} else Oa.push(Va + ": tipo de textura desconhecido");
}
});
var Ra = function (Ta, Ua) { if (Ta && !Qa[Ta]) Oa.push(Ua + ": aponta para material inexistente \"" + Ta + "\""); };
Object.keys(Na.porClasse || {}).forEach(function (Ta) { var Ua = Na.porClasse[Ta]; Ra(Ua.transparente, "porClasse." + Ta); Ra(Ua.opaco, "porClasse." + Ta); });
Ra(Na.transparenteSemNome, "transparenteSemNome"); Ra(Na.padrao, "padrao");
if (!Na.padrao) Oa.push("sem material padrão");
var Sa = {};
c(Na.materiais).forEach(function (Ta) { c(Ta && Ta.termos).concat(c(Ta && Ta.genericos)).forEach(function (Ua) { if (Sa[Ua] && Sa[Ua] !== Ta.id) Oa.push("termo \"" + Ua + "\" em dois materiais (" + Sa[Ua] + ", " + Ta.id + ")"); Sa[Ua] = Ta.id; }); });
return { ok: !Oa.length, erros: Oa };
}
var B = null, C = null;
function D(Na) {
var Oa = A(Na);
if (!Oa.ok) return Oa;
B = Na; C = { porId: {}, termos: [], genericos: [] };
c(Na.materiais).forEach(function (Qa) {
C.porId[Qa.id] = Qa;
c(Qa.termos).forEach(function (Ra) { C.termos.push({ t: Ra, id: Qa.id }); });
c(Qa.genericos).forEach(function (Ra) { C.genericos.push({ t: Ra, id: Qa.id }); });
});
var Pa = function (Qa, Ra) { return Ra.t.length - Qa.t.length || (Qa.t < Ra.t ? -1 : 1); };
C.termos.sort(Pa); C.genericos.sort(Pa);
return Oa;
}
function E() { return B; }
function F(Na) { return C && C.porId[Na] || null; }
function G() { return B ? c(B.materiais).map(function (Na) { return { id: Na.id, nome: Na.nome, categoria: Na.categoria }; }) : []; }
var H = "data/materiais-render-ra.json";
function I() {
if (B) return Promise.resolve(B);
if (typeof window === "undefined" && typeof require === "function") {
try { var Na = D(require("../data/materiais-render-ra.json")); return Na.ok ? Promise.resolve(B) : Promise.reject(new Error(Na.erros.join("; "))); }
catch (Oa) { return Promise.reject(Oa); }
}
if (typeof fetch !== "function") return Promise.reject(new Error("sem fetch"));
return fetch(H, { cache: "no-cache" }).then(function (Oa) { if (!Oa.ok) throw new Error(H + " " + Oa.status); return Oa.json(); })
.then(function (Oa) { var Pa = D(Oa); if (!Pa.ok) throw new Error("biblioteca de materiais inválida: " + Pa.erros.slice(0, 3).join("; ")); return B; });
}
var J = { "s": 1, "es": 1, "a": 1, "as": 1, "o": 1, "os": 1, "do": 1, "da": 1, "dos": 1, "das": 1, "ado": 1, "ada": 1, "ados": 1, "adas": 1 };
function K(Na, Oa) {
var Pa = 0;
while (true) {
var Qa = Na.indexOf(Oa, Pa); if (Qa < 0) return false;
var Ra = Qa === 0 || Na.charAt(Qa - 1) === " ";
if (Ra) {
var Sa = Qa + Oa.length, Ta = Sa;
while (Ta < Na.length && Na.charAt(Ta) !== " ") Ta++;
var Ua = Na.slice(Sa, Ta);
if (!Ua || (Oa.length >= 4 && J[Ua])) return true;
}
Pa = Qa + 1;
}
}
function L(Na) {
if (!C) return null;
var Oa = l(Na); if (!Oa) return null;
var Pa = [C.termos, C.genericos];
for (var Qa = 0; Qa < 2; Qa++) for (var Ra = 0; Ra < Pa[Qa].length; Ra++) {
var Sa = Pa[Qa][Ra];
if (K(Oa, Sa.t)) return { id: Sa.id, termo: Sa.t, generico: Qa === 1 };
}
return null;
}
function M(Na) { return l(Na); }
function N(Na) {
var Oa = Q(Na);
if (Oa) return "m:" + M(Oa);
return "c:" + d(Na && Na.ifc).toUpperCase() + ":" + (R(Na) ? "t" : "o");
}
function O(Na) {
var Oa = l(Na); if (!Oa) return true;
var Pa = c(B && B.semNome); for (var Qa = 0; Qa < Pa.length; Qa++) if (Oa === Pa[Qa]) return true;
return false;
}
function P(Na) { return c(Na && Na.materiais).map(function (Oa) { return d(Oa).trim(); }).filter(function (Oa) { return Oa && !O(Oa); }); }
function Q(Na) { return P(Na)[0] || ""; }
function R(Na) { return Na && f(Na.alfa) && Na.alfa < 0.6; }
function S(Na, Oa) {
Na = Na || {};
var Pa = { id: B ? B.padrao : "", fonte: "padrao", termo: "", material: "", casou: false };
if (!C) return Pa;
var Qa = N(Na), Ra = Oa && Oa[Qa];
if (Ra && C.porId[Ra]) return { id: Ra, fonte: "troca", termo: "", material: Q(Na), casou: true, chave: Qa };
var Sa = P(Na), Ta;
for (Ta = 0; Ta < Sa.length; Ta++) {
var Ua = L(Sa[Ta]);
if (Ua) {
var Va = C.porId[Ua.id];
if (R(Na) && !(Va.transmissao > 0) && B.transparenteSemNome) return { id: B.transparenteSemNome, fonte: "transparencia", termo: Ua.termo, material: Sa[Ta], casou: true, chave: Qa };
return { id: Ua.id, fonte: "nome", termo: Ua.termo, material: Sa[Ta], casou: true, chave: Qa };
}
}
var Wa = B.porClasse && B.porClasse[d(Na.ifc).toUpperCase()];
if (Wa) {
var Xa = R(Na) ? (Wa.transparente || B.transparenteSemNome) : Wa.opaco;
if (Xa) return { id: Xa, fonte: "classe", termo: d(Na.ifc).toUpperCase(), material: Q(Na), casou: true, chave: Qa };
}
if (R(Na) && B.transparenteSemNome) return { id: B.transparenteSemNome, fonte: "transparencia", termo: "", material: Q(Na), casou: true, chave: Qa };
Pa.chave = Qa; Pa.material = Q(Na);
return Pa;
}
var T = { IFCWINDOW: "Janela", IFCDOOR: "Porta", IFCSLAB: "Laje", IFCWALL: "Parede", IFCWALLSTANDARDCASE: "Parede", IFCROOF: "Cobertura", IFCCOLUMN: "Pilar",
IFCBEAM: "Viga", IFCCOVERING: "Revestimento", IFCRAILING: "Guarda-corpo", IFCPLATE: "Chapa", IFCSTAIR: "Escada", IFCFURNISHINGELEMENT: "Mobiliário",
IFCSANITARYTERMINAL: "Louça", IFCLIGHTFIXTURE: "Luminária", IFCMEMBER: "Peça estrutural", IFCPIPESEGMENT: "Tubo", IFCBUILDINGELEMENTPROXY: "Elemento" };
function U(Na, Oa) {
if (Na.indexOf("m:") === 0) return Q(Oa);
var Pa = Na.split(":"), Qa = T[Pa[1]] || (Pa[1] ? Pa[1].replace(/^IFC/, "").toLowerCase() : "peça");
return Qa.charAt(0).toUpperCase() + Qa.slice(1) + " sem material" + (Pa[2] === "t" ? " (transparente)" : "");
}
function V(Na, Oa) {
var Pa = {}, Qa = [];
c(Na).forEach(function (Ra) {
var Sa = S(Ra, Oa), Ta = Sa.chave || N(Ra);
if (!Pa[Ta]) { Pa[Ta] = { chave: Ta, modelo: U(Ta, Ra), id: Sa.id, nome: (F(Sa.id) || {}).nome || Sa.id, fonte: Sa.fonte, termo: Sa.termo, casou: Sa.casou, pecas: 0 }; Qa.push(Ta); }
Pa[Ta].pecas += Ra && Ra.n > 0 ? Ra.n : 1;
});
return Qa.map(function (Ra) { return Pa[Ra]; }).sort(function (Ra, Sa) { return (Ra.casou - Sa.casou) || (Sa.pecas - Ra.pecas) || (Ra.modelo < Sa.modelo ? -1 : 1); });
}
function W(Na, Oa) {
var Pa = F(Na) || F(B && B.padrao); if (!Pa) return null;
Oa = Oa || {};
var Qa = o(Pa.cor), Ra = Oa.cor && Oa.cor.length >= 3 ? [e(Oa.cor[0], 0), e(Oa.cor[1], 0), e(Oa.cor[2], 0)] : null;
var Sa = v(Oa.nome), Ta = Qa, Ua = "biblioteca";
if (Pa.corDoModelo === "sempre") { if (Sa) { Ta = Sa; Ua = "nome"; } else if (Ra && !t(Ra)) { Ta = Ra; Ua = "modelo"; } else if (Ra && Math.min(Ra[0], Ra[1], Ra[2]) > 0.93) { Ta = Ra; Ua = "modelo"; } }
else if (Pa.corDoModelo === "se_definida") { if (Sa) { Ta = Sa; Ua = "nome"; } else if (Ra && !t(Ra)) { Ta = Ra; Ua = "modelo"; } }
else if (Pa.metalicidade === 1 && Sa && Pa.categoria === "metal") { Ta = Sa; Ua = "nome"; }
var Va = {
id: Pa.id, nome: Pa.nome, cor: [m(Ta[0]), m(Ta[1]), m(Ta[2])], corSrgb: Ta.slice(), origemCor: Ua,
rugosidade: Pa.rugosidade, metalicidade: Pa.metalicidade, ior: Pa.ior, transmissao: Pa.transmissao, espessura: e(Pa.espessura_m, 0),
clearcoat: e(Pa.clearcoat, 0), clearcoatRugosidade: e(Pa.clearcoat_rugosidade, 0),
sheen: e(Pa.sheen, 0), sheenCor: Pa.sheen_cor ? p(Pa.sheen_cor) : [1, 1, 1], sheenRugosidade: e(Pa.sheen_rugosidade, 0.5),
relevo: e(Pa.relevo, 0), atenuacao: Pa.atenuacao ? { cor: p(Pa.atenuacao.cor), distancia: Pa.atenuacao.distancia_m } : null,
textura: null, fontes: Pa.fontes
};
if (Pa.metalicidade === 1 && Ua === "nome" && r(Va.cor) < 0.2) { Va.metalicidade = 0; Va.rugosidade = Math.max(Va.rugosidade, 0.4); Va.clearcoat = 0.3; Va.clearcoatRugosidade = 0.2; }
if (Va.transmissao > 0) { var Wa = x(Oa.nome); if (Wa) Va.espessura = Wa; }
var Xa = Pa.textura;
if (Pa.categoria === "madeira" && Sa && Pa.corDoModelo === "nunca") {
Va.cor = [m(Sa[0]), m(Sa[1]), m(Sa[2])]; Va.corSrgb = Sa.slice(); Va.origemCor = "nome";
Va.rugosidade = 0.45; Va.clearcoat = 0.3; Va.clearcoatRugosidade = 0.2; Va.relevo = 0; Va.pintada = true; Xa = null;
}
if (Xa && Xa.tipo === "rejunte") {
var Ya = w(Oa.nome) || Xa.peca_m;
Va.textura = { tipo: "rejunte", peca: [Ya[0], Ya[1]], junta: Xa.junta_mm / 1000, corJunta: o(Xa.cor_junta), variacao: e(Xa.variacao, 0.02), rugJunta: 0.9 };
} else if (Xa && Xa.tipo === "cc0") Va.textura = { tipo: "cc0", slug: Xa.slug };
return Va;
}
function X(Na, Oa) { var Pa = Math.sin(Na * 127.1 + Oa * 311.7) * 43758.5453; return Pa - Math.floor(Pa); }
function Y(Na) {
Na = Na || {};
var Oa = c(Na.peca).length === 2 ? Na.peca : [0.6, 0.6], Pa = e(Na.junta, 0.002), Qa = Math.max(64, Math.min(2048, e(Na.tamanho, 1024) | 0));
var Ra = Oa[1] / Oa[0], Sa = Qa, Ta = Math.max(16, Math.round(Qa * Ra));
if (Ta > 2048) { Sa = Math.round(Sa * 2048 / Ta); Ta = 2048; }
var Ua = Sa / 2, Va = Ta / 2, Wa = Math.max(1, (Pa / Oa[0]) * Ua / 2), Xa = Math.max(1, (Pa / Oa[1]) * Va / 2);
var Ya = Na.corJunta || [0.7, 0.68, 0.64], Za = Na.corPeca || [1, 1, 1], _a = [0, 1, 2].map(function (Db) { return g(Ya[Db] / Math.max(Za[Db], 0.05), 0, 1); });
var $a = g(e(Na.rugosidade, 0.4), 0, 1), ab = g(e(Na.rugJunta, 0.9), 0, 1), bb = e(Na.variacao, 0.02);
var cb = new Uint8Array(Sa * Ta * 4), db = new Uint8Array(Sa * Ta * 4), eb = new Uint8Array(Sa * Ta * 4), fb = new Float32Array(Sa * Ta);
for (var gb = 0; gb < Ta; gb++) for (var hb = 0; hb < Sa; hb++) {
var ib = Math.floor(hb / Ua), jb = Math.floor(gb / Va), kb = hb - ib * Ua, lb = gb - jb * Va;
var mb = Math.min(kb, Ua - 1 - kb), nb = Math.min(lb, Va - 1 - lb), ob = mb < Wa || nb < Xa;
var pb = (gb * Sa + hb) * 4, qb = 1 - bb + 2 * bb * X(ib + 1, jb + 7);
if (ob) { cb[pb] = Math.round(255 * _a[0]); cb[pb + 1] = Math.round(255 * _a[1]); cb[pb + 2] = Math.round(255 * _a[2]); }
else { cb[pb] = cb[pb + 1] = cb[pb + 2] = Math.round(255 * g(qb, 0, 1)); }
cb[pb + 3] = 255;
db[pb] = ob ? 0 : 255; db[pb + 1] = Math.round(255 * (ob ? ab : $a)); db[pb + 2] = 0; db[pb + 3] = 255;
var rb = Math.min(mb - Wa, nb - Xa);
fb[gb * Sa + hb] = ob ? 0 : g((rb + 1) / 2, 0, 1);
}
for (var sb = 0; sb < Ta; sb++) for (var tb = 0; tb < Sa; tb++) {
var ub = fb[sb * Sa + (tb + Sa - 1) % Sa], vb = fb[sb * Sa + (tb + 1) % Sa], wb = fb[((sb + Ta - 1) % Ta) * Sa + tb], xb = fb[((sb + 1) % Ta) * Sa + tb];
var yb = (ub - vb) * 0.5, zb = (wb - xb) * 0.5, Ab = 1, Bb = Math.sqrt(yb * yb + zb * zb + Ab * Ab), Cb = (sb * Sa + tb) * 4;
eb[Cb] = Math.round(255 * (yb / Bb * 0.5 + 0.5)); eb[Cb + 1] = Math.round(255 * (zb / Bb * 0.5 + 0.5)); eb[Cb + 2] = Math.round(255 * (Ab / Bb * 0.5 + 0.5)); eb[Cb + 3] = 255;
}
return { largura: Sa, altura: Ta, repeticao: [Oa[0] * 2, Oa[1] * 2], cor: cb, mascara: db, normal: eb, juntaPx: [Wa * 2, Xa * 2] };
}
function Z(Na) {
var Oa = g(e(Na, 6500), 1667, 25000), Pa, Qa;
if (Oa <= 4000) Pa = -0.2661239e9 / (Oa * Oa * Oa) - 0.2343589e6 / (Oa * Oa) + 0.8776956e3 / Oa + 0.179910;
else Pa = -3.0258469e9 / (Oa * Oa * Oa) + 2.1070379e6 / (Oa * Oa) + 0.2226347e3 / Oa + 0.240390;
if (Oa <= 2222) Qa = -1.1063814 * Pa * Pa * Pa - 1.34811020 * Pa * Pa + 2.18555832 * Pa - 0.20219683;
else if (Oa <= 4000) Qa = -0.9549476 * Pa * Pa * Pa - 1.37418593 * Pa * Pa + 2.09137015 * Pa - 0.16748867;
else Qa = 3.0817580 * Pa * Pa * Pa - 5.87338670 * Pa * Pa + 3.75112997 * Pa - 0.37001483;
return [Pa, Qa];
}
function _(Na, Oa, Pa) { if (Oa <= 0) return [0, 0, 0]; return [Na * Pa / Oa, Pa, (1 - Na - Oa) * Pa / Oa]; }
function $(Na, Oa, Pa) {
return [3.2406 * Na - 1.5372 * Oa - 0.4986 * Pa, -0.9689 * Na + 1.8758 * Oa + 0.0415 * Pa, 0.0557 * Na - 0.2040 * Oa + 1.0570 * Pa];
}
function aa(Na) {
return [0.4124 * Na[0] + 0.3576 * Na[1] + 0.1805 * Na[2], 0.2126 * Na[0] + 0.7152 * Na[1] + 0.0722 * Na[2], 0.0193 * Na[0] + 0.1192 * Na[1] + 0.9505 * Na[2]];
}
function ba(Na) {
var Oa = Z(Na), Pa = $.apply(null, _(Oa[0], Oa[1], 1));
Pa = Pa.map(function (Ra) { return Math.max(0, Ra); });
var Qa = r(Pa) || 1;
return Pa.map(function (Ra) { return Ra / Qa; });
}
var ca = [[0.8951, 0.2664, -0.1614], [-0.7502, 1.7135, 0.0367], [0.0389, -0.0685, 1.0296]];
var da = [[0.9869929, -0.1470543, 0.1599627], [0.4323053, 0.5183603, 0.0492912], [-0.0085287, 0.0400428, 0.9684867]];
var ea = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]];
var fa = [[3.2406, -1.5372, -0.4986], [-0.9689, 1.8758, 0.0415], [0.0557, -0.2040, 1.0570]];
function ga(Na, Oa) { var Pa = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (var Qa = 0; Qa < 3; Qa++) for (var Ra = 0; Ra < 3; Ra++) for (var Sa = 0; Sa < 3; Sa++) Pa[Qa][Ra] += Na[Qa][Sa] * Oa[Sa][Ra]; return Pa; }
function ha(Na, Oa) { return [Na[0][0] * Oa[0] + Na[0][1] * Oa[1] + Na[0][2] * Oa[2], Na[1][0] * Oa[0] + Na[1][1] * Oa[1] + Na[1][2] * Oa[2], Na[2][0] * Oa[0] + Na[2][1] * Oa[1] + Na[2][2] * Oa[2]]; }
function ia(Na) {
if (!f(e(Na, NaN)) || Math.abs(e(Na, 6504) - 6504) < 1) return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
var Oa = Z(Na), Pa = _(Oa[0], Oa[1], 1), Qa = [0.95047, 1, 1.08883];
var Ra = ha(ca, Pa), Sa = ha(ca, Qa), Ta = [[Sa[0] / Ra[0], 0, 0], [0, Sa[1] / Ra[1], 0], [0, 0, Sa[2] / Ra[2]]];
return ga(fa, ga(da, ga(Ta, ga(ca, ea))));
}
var ja = 80;
var ka = { plafon_quadrada: "painel", plafon_circular: "painel", painel_60x60: "painel", spot_par20: "spot", pendente: "pendente", arandela: "pendente" };
function la(Na, Oa, Pa) {
var Qa = Na || {}, Ra = Oa || {}, Sa = Pa || {};
var Ta = d(Qa.Modelo || Qa.modelo).toLowerCase(), Ua = d(Qa.Tipo_luz || Qa.tipo_luz).toLowerCase();
if (["painel", "spot", "pendente"].indexOf(Ua) < 0) Ua = ka[Ta] || "painel";
var Va = e(String(Qa.Potencia_W == null ? "" : Qa.Potencia_W).split("/")[0], NaN);
var Wa = e(Qa.Fluxo_lm, NaN), Xa = "família";
if (!(Wa > 0)) { if (Va > 0) { Wa = Va * ja; Xa = "potência × " + ja + " lm/W"; } else { Wa = Ua === "spot" ? 500 : 1000; Xa = "padrão"; } }
var Ya = e(Qa.Temperatura_K, NaN), Za = "família";
if (!(Ya >= 1667 && Ya <= 25000)) { Ya = Ua === "spot" ? 3000 : 4000; Za = "padrão"; }
var _a = g(e(Qa.Lado, 0.2), 0.03, 1.5), $a = e(Qa.Altura_montagem, 2.6), ab = g(e(Qa.Angulo_facho, 36), 5, 160);
var bb = /circular|redond/.test(Ta);
if (d(Qa.Instalacao).toLowerCase() === "sobrepor") $a -= g(e(Qa.Altura_corpo, 0), 0, 0.3);
var cb = {
id: d(Sa.id), nome: d(Sa.nome) || "Luminária", tipo: Ua, fluxo: Math.round(Wa), K: Math.round(Ya), origemFluxo: Xa, origemK: Za,
cor: ba(Ya), circuito: d(Qa.Circuito || Sa.circuito), ligada: Sa.ligada !== false,
posicao: [e(Ra.x, 0), e(Ra.y, 0) + $a - 0.004, e(Ra.z, 0)], rotY: e(Ra.rotY, 0),
largura: _a, profundidade: _a, circular: bb, angulo: ab
};
if (Ua === "painel") {
var db = bb ? Math.PI * _a * _a / 4 : _a * _a;
cb.luminancia = Wa / (Math.PI * db); cb.intensidade = cb.luminancia; cb.unidade = "cd/m²";
} else if (Ua === "spot") {
var eb = 2 * Math.PI * (1 - Math.cos(ab / 2 * b));
cb.intensidade = Wa / eb; cb.unidade = "cd";
} else {
cb.intensidade = Wa / (4 * Math.PI); cb.unidade = "cd";
}
return cb;
}
function ma(Na) {
var Oa = {};
c(Na).forEach(function (Pa) {
var Qa = l(Pa && (Pa.nome || Pa.n || Pa.name)), Ra = e(Pa && (Pa.valor != null ? Pa.valor : Pa.v), NaN);
if (!(Ra > 0)) return;
if (/\b(fluxo luminoso|luminous flux|fluxo|lumens?)\b/.test(Qa) && !Oa.Fluxo_lm) Oa.Fluxo_lm = Ra;
else if (/\b(temperatura de cor|colou?r temperature|cct|kelvin)\b/.test(Qa) && !Oa.Temperatura_K) Oa.Temperatura_K = Ra;
else if (/\b(potencia|power|wattage)\b/.test(Qa) && !Oa.Potencia_W) Oa.Potencia_W = Ra;
});
return Oa;
}
function na(Na, Oa, Pa) {
var Qa = Na.min, Ra = Na.max, Sa = g(Ra[0] - Qa[0], 0.05, 1.2), Ta = g(Ra[2] - Qa[2], 0.05, 1.2);
var Ua = ma(Oa); Ua.Lado = Math.sqrt(Sa * Ta); Ua.Altura_montagem = 0;
var Va = la(Ua, { x: (Qa[0] + Ra[0]) / 2, y: Qa[1], z: (Qa[2] + Ra[2]) / 2 }, Pa);
Va.largura = Sa; Va.profundidade = Ta;
if (Va.tipo === "painel") { Va.luminancia = Va.fluxo / (Math.PI * Sa * Ta); Va.intensidade = Va.luminancia; }
Va.daCaixa = true;
return Va;
}
function oa(Na, Oa, Pa) {
var Qa = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d(Na)), Ra = /^(\d{1,2}):(\d{2})/.exec(d(Oa) || "12:00");
if (!Qa) return NaN;
var Sa = Ra ? +Ra[1] : 12, Ta = Ra ? +Ra[2] : 0;
return Date.UTC(+Qa[1], +Qa[2] - 1, +Qa[3], Sa, Ta) - e(Pa, -3) * 3600000;
}
function pa(Na) {
Na = Na || {};
var Oa = j("IcarGeo", "./icargeo.js");
var Pa = e(Na.lat, NaN), Qa = e(Na.lon, NaN), Ra = f(Na.ms) ? Na.ms : oa(Na.data, Na.hora, Na.fuso);
if (!Oa || !f(Pa) || !f(Qa) || !f(Ra)) return null;
var Sa = Oa.sol(Pa, Qa, Ra), Ta = Sa.elevacao, Ua = Sa.azimute;
var Va = (Ua - e(Na.norte, 0)) * b, Wa = Math.cos(Ta * b);
return { elevacao: Ta, azimute: Ua, ms: Ra, direcao: [Wa * Math.sin(Va), Math.sin(Ta * b), -Wa * Math.cos(Va)] };
}
function qa(Na) { var Oa = Math.max(Na, 0); return 1 / (Math.sin(Oa * b) + 0.50572 * Math.pow(Oa + 6.07995, -1.6364)); }
function ra(Na, Oa) {
if (!(Na > 0)) return 0;
var Pa = g(e(Oa, 0), 0, 1), Qa = 0.21 + (0.80 - 0.21) * g(Pa / 0.6, 0, 1);
var Ra = 127500 * Math.exp(-Qa * qa(Na));
var Sa = Pa <= 0.6 ? 1 : (Pa >= 0.9 ? 0 : 1 - (Pa - 0.6) / 0.3);
return Ra * Sa;
}
function sa(Na) { var Oa = 2300 + 3500 * (1 - Math.exp(-Math.max(Na, 0) / 11)); return { K: Math.round(Oa), cor: ba(Oa) }; }
function ta(Na, Oa, Pa, Qa, Ra, Sa, Ta) { var Ua = Math.max(Math.cos(Na), 0.01), Va = Math.cos(Oa); return (1 + Pa * Math.exp(Qa / Ua)) * (1 + Ra * Math.exp(Sa * Oa) + Ta * Va * Va); }
function ua(Na, Oa) {
var Pa = Na * Na, Qa = Oa * Oa * Oa, Ra = Oa * Oa;
var Sa = (4 / 9 - Na / 120) * (Math.PI - 2 * Oa);
var Ta = Math.max(0.01, (4.0453 * Na - 4.9710) * Math.tan(Sa) - 0.2155 * Na + 2.4192) * 1000;
var Ua = Pa * (0.00166 * Qa - 0.00375 * Ra + 0.00209 * Oa) + Na * (-0.02903 * Qa + 0.06377 * Ra - 0.03202 * Oa + 0.00394) + (0.11693 * Qa - 0.21196 * Ra + 0.06052 * Oa + 0.25886);
var Va = Pa * (0.00275 * Qa - 0.00610 * Ra + 0.00317 * Oa) + Na * (-0.04214 * Qa + 0.08970 * Ra - 0.04153 * Oa + 0.00516) + (0.15346 * Qa - 0.26756 * Ra + 0.06670 * Oa + 0.26688);
return {
Yz: Ta, xz: Ua, yz: Va,
cY: [0.1787 * Na - 1.4630, -0.3554 * Na + 0.4275, -0.0227 * Na + 5.3251, 0.1206 * Na - 2.5771, -0.0670 * Na + 0.3703],
cx: [-0.0193 * Na - 0.2592, -0.0665 * Na + 0.0008, -0.0004 * Na + 0.2125, -0.0641 * Na - 0.8989, -0.0033 * Na + 0.0452],
cy: [-0.0167 * Na - 0.2608, -0.0950 * Na + 0.0092, -0.0079 * Na + 0.2102, -0.0441 * Na - 1.6537, -0.0109 * Na + 0.0529]
};
}
function va(Na, Oa, Pa, Qa) { return ta(Oa, Pa, Na[0], Na[1], Na[2], Na[3], Na[4]) / ta(0, Qa, Na[0], Na[1], Na[2], Na[3], Na[4]); }
function wa(Na, Oa) {
var Pa = Oa.solDir, Qa = Oa.elevacao, Ra = Oa.nuvens;
if (Na[1] < 0) return Oa.chao;
var Sa = Oa.dia;
if (!Sa) return Oa.noite;
var Ta = Math.acos(g(Na[1], -1, 1)), Ua = Math.acos(g(Na[0] * Pa[0] + Na[1] * Pa[1] + Na[2] * Pa[2], -1, 1));
var Va = Sa.P, Wa = Sa.thS, Xa = Va.Yz * va(Va.cY, Ta, Ua, Wa), Ya = Va.xz * va(Va.cx, Ta, Ua, Wa), Za = Va.yz * va(Va.cy, Ta, Ua, Wa);
var _a = $.apply(null, _(Ya, Za, Xa)).map(function (db) { return Math.max(0, db); });
var $a = Sa.Lzo * (1 + 2 * Na[1]) / 3, ab = [$a * 0.97, $a, $a * 1.04];
var bb = Sa.mix;
var cb = [_a[0] * (1 - bb) + ab[0] * bb, _a[1] * (1 - bb) + ab[1] * bb, _a[2] * (1 - bb) + ab[2] * bb];
return [cb[0] * Sa.f, cb[1] * Sa.f, cb[2] * Sa.f];
}
var xa = [0.006, 0.008, 0.014];
function ya(Na) {
var Oa = e(Na.elevacao, 45), Pa = g(e(Na.nuvens, 0), 0, 1), Qa = Na.solDir || [0, 1, 0];
var Ra = { solDir: Qa, elevacao: Oa, nuvens: Pa, noite: xa, dia: null };
if (Oa > -6) {
var Sa = Math.max(Oa, 0.5), Ta = (90 - Sa) * b, Ua = 2.2 + 3.8 * Pa, Va = ua(Ua, Ta);
var Wa = Oa >= 0 ? 1 : Math.exp(Math.log(0.004) * (-Oa / 6));
var Xa = 18000 * Math.max(Math.sin(Sa * b), 0.03);
Ra.dia = { P: Va, thS: Ta, f: Wa, Lzo: 9 / (7 * Math.PI) * Xa, mix: g((Pa - 0.35) / 0.55, 0, 1) };
}
var Ya = ra(Oa, Pa) * Math.max(Math.sin(Oa * b), 0);
var Za = Ra.dia ? Math.PI * wa([0, 1, 0], Ra)[1] * 0.75 : xa[1] * Math.PI;
var _a = 0.2 * (Ya + Za) / Math.PI;
Ra.chao = [_a * 1.0, _a * 0.93, _a * 0.82];
return Ra;
}
function za(Na) {
var Oa = Math.max(8, e(Na.largura, 256) | 0), Pa = Math.max(4, e(Na.altura, 128) | 0), Qa = ya(Na), Ra = new Float32Array(Oa * Pa * 4);
for (var Sa = 0; Sa < Pa; Sa++) {
var Ta = ((Sa + 0.5) / Pa - 0.5) * Math.PI, Ua = Math.cos(Ta), Va = Math.sin(Ta);
for (var Wa = 0; Wa < Oa; Wa++) {
var Xa = ((Wa + 0.5) / Oa - 0.5) * 2 * Math.PI, Ya = [Ua * Math.cos(Xa), Va, Ua * Math.sin(Xa)], Za = wa(Ya, Qa), _a = (Sa * Oa + Wa) * 4;
Ra[_a] = Za[0]; Ra[_a + 1] = Za[1]; Ra[_a + 2] = Za[2]; Ra[_a + 3] = 1;
}
}
return { largura: Oa, altura: Pa, dados: Ra, cfg: Qa };
}
function Aa(Na) { return Math.log(Math.max(e(Na, 0), 1e-6) * 100 / 12.5) / Math.LN2; }
function Ba(Na) { return 1 / (1.2 * Math.pow(2, e(Na, 12))); }
function Ca(Na, Oa) {
var Pa = 0, Qa = 0, Ra = Math.max(1, Oa | 0) * 4;
for (var Sa = 0; Sa < Na.length; Sa += Ra) {
var Ta = Na[Sa + 3]; if (!(Ta > 0)) continue;
var Ua = (0.2126 * Na[Sa] + 0.7152 * Na[Sa + 1] + 0.0722 * Na[Sa + 2]) / Ta;
if (!(Ua >= 0) || !isFinite(Ua)) continue;
Pa += Math.log(1e-4 + Ua); Qa++;
}
return Qa ? Math.exp(Pa / Qa) : 0;
}
var Da = {
dia: { nome: "Dia", hora: "10:30", nuvens: 0.15, ev: null, balanco: 6500 },
entardecer: { nome: "Entardecer", hora: null, nuvens: 0.25, ev: null, balanco: 5200 },
noite: { nome: "Noite", hora: "20:30", nuvens: 0.1, ev: null, balanco: 4300 }
};
function Ea(Na, Oa) {
var Pa = Da[Na] || Da.dia;
if (Pa.hora) return Pa.hora;
var Qa = j("IcarGeo", "./icargeo.js");
if (!Qa || !f(e(Oa && Oa.lat, NaN))) return "17:20";
var Ra = Qa.nascerPor(e(Oa.lat, 0), e(Oa.lon, 0), d(Oa.data));
if (!Ra || !Ra.por) return "17:20";
var Sa = new Date(Ra.por - 40 * 60000 + e(Oa.fuso, -3) * 3600000);
var Ta = Sa.getUTCHours(), Ua = Sa.getUTCMinutes();
return (Ta < 10 ? "0" : "") + Ta + ":" + (Ua < 10 ? "0" : "") + Ua;
}
var Fa = {
rascunho: { nome: "Rascunho", amostras: 64, quiques: 4 },
padrao: { nome: "Padrão", amostras: 512, quiques: 6 },
alta: { nome: "Alta", amostras: 2048, quiques: 8 },
final: { nome: "Final (impressão)", amostras: 4096, quiques: 10 }
};
var Ga = { tela: { nome: "Tamanho da tela", w: 0, h: 0 }, hd: { nome: "HD 1280 × 720", w: 1280, h: 720 }, fullhd: { nome: "Full HD 1920 × 1080", w: 1920, h: 1080 }, k4: { nome: "4K 3840 × 2160", w: 3840, h: 2160 } };
function Ha(Na, Oa, Pa) {
var Qa = Fa[Na] || Fa.padrao, Ra = Ga[Oa] || Ga.tela, Sa = Pa || {};
var Ta = { qualidade: Fa[Na] ? Na : "padrao", resolucao: Ga[Oa] ? Oa : "tela", amostras: Qa.amostras, quiques: Qa.quiques, w: Ra.w || e(Sa.telaW, 1280), h: Ra.h || e(Sa.telaH, 720), aviso: "" };
var Ua = !!Sa.fraco || (Sa.toque && e(Sa.telaMax, 9999) < 1000) || (e(Sa.memoria, 8) && e(Sa.memoria, 8) < 4);
if (Ua) {
Ta.amostras = Math.min(Ta.amostras, Fa.rascunho.amostras); Ta.quiques = Math.min(Ta.quiques, 4);
var Va = Math.min(1, 960 / Math.max(Ta.w, Ta.h)); Ta.w = Math.round(Ta.w * Va); Ta.h = Math.round(Ta.h * Va);
Ta.aviso = "Neste aparelho o render sai em rascunho e em tamanho reduzido. Para a qualidade alta ou o 4K, abra a obra no computador.";
Ta.reduzido = true;
}
Ta.w = Math.max(64, Math.round(Ta.w)); Ta.h = Math.max(64, Math.round(Ta.h));
return Ta;
}
function Ia(Na) { return g(0.5 * Math.sqrt(32 / Math.max(1, e(Na, 1))), 0.04, 0.3); }
function Ja(Na) {
Na = Math.max(0, Math.round(Na));
if (Na < 60) return Na + " s";
var Oa = Math.floor(Na / 60), Pa = Na % 60;
if (Oa < 60) return Oa + " min" + (Pa ? " " + Pa + " s" : "");
var Qa = Math.floor(Oa / 60); return Qa + " h " + (Oa % 60) + " min";
}
function Ka(Na, Oa, Pa) {
var Qa = Math.max(0, e(Oa, 0)), Ra = Math.max(Qa, e(Pa, 0)), Sa = e(Na, NaN);
if (!(Sa > 0) || Qa < 2) return { segundos: null, texto: "medindo a velocidade deste computador…" };
var Ta = (Ra - Qa) * Sa / 1000;
return { segundos: Ta, texto: Qa >= Ra ? "pronto" : "faltam ~" + Ja(Ta) + " (" + Math.round(100 * Qa / Ra) + "%)" };
}
function La(Na) {
Na = Na || {};
var Oa = c(Na.materiais).map(function (Ta) { return { modelo: Ta.modelo, render: Ta.id, nome: Ta.nome, pecas: Ta.pecas, fonte: Ta.fonte, casou: !!Ta.casou }; });
var Pa = c(Na.luzes).map(function (Ta) { return { id: Ta.id, nome: Ta.nome, tipo: Ta.tipo, fluxo_lm: Ta.fluxo, temperatura_K: Ta.K, ligada: Ta.ligada !== false, circuito: Ta.circuito || "" }; });
var Qa = Na.plano || {};
var Ra = {
versao: 1, motor: "path tracing (three-gpu-pathtracer)", obra: d(Na.obra), estilo: d(Na.estilo), data: d(Na.data), hora: d(Na.hora), fuso: e(Na.fuso, -3),
local: Na.local ? { lat: Na.local.lat, lon: Na.local.lon, fonte: d(Na.local.fonte), norte: e(Na.local.norte, 0) } : null,
sol: Na.sol ? { elevacao: i(Na.sol.elevacao), azimute: i(Na.sol.azimute), iluminancia_lux: Math.round(e(Na.sol.lux, 0)) } : null,
nuvens: h(e(Na.nuvens, 0)), exposicao_ev100: f(Na.ev) ? i(Na.ev) : null, balanco_K: e(Na.balanco, 6500), tom: d(Na.tom || "agx"),
camera: Na.camera || null, qualidade: { nome: d(Qa.qualidade), amostras: e(Na.amostras, Qa.amostras || 0), quiques: e(Qa.quiques, 0), largura: e(Qa.w, 0), altura: e(Qa.h, 0) },
materiais: Oa, luzes: Pa, naoCasaram: Oa.filter(function (Ta) { return !Ta.casou; }).length
};
var Sa = [];
Sa.push("Render físico (path tracing) — " + (Ra.obra || "obra") + ".");
Sa.push("Estilo: " + (Da[Ra.estilo] ? Da[Ra.estilo].nome : Ra.estilo || "dia") + "; " + (Ra.data || "") + " " + (Ra.hora || "") + (Ra.local ? " em " + Ra.local.lat.toFixed(4) + ", " + Ra.local.lon.toFixed(4) : "") + ".");
if (Ra.sol) Sa.push("Sol a " + Ra.sol.elevacao + "° de elevação, azimute " + Ra.sol.azimute + "° (" + Ra.sol.iluminancia_lux + " lx direto); nuvens " + Math.round(Ra.nuvens * 100) + "%.");
Sa.push("Câmera: " + (Ra.camera ? (Ra.camera.tipo || "perspectiva") + (Ra.camera.fov ? ", abertura " + i(Ra.camera.fov) + "°" : "") : "vista atual") + "; exposição EV100 " + (Ra.exposicao_ev100 == null ? "automática" : Ra.exposicao_ev100) + "; balanço de branco " + Ra.balanco_K + " K.");
Sa.push("Qualidade: " + Ra.qualidade.amostras + " amostras, " + Ra.qualidade.quiques + " quiques, " + Ra.qualidade.largura + " × " + Ra.qualidade.altura + " px.");
Sa.push("Materiais (" + Oa.length + "): " + Oa.map(function (Ta) { return Ta.modelo + " → " + Ta.nome + (Ta.casou ? "" : " [não casou]"); }).join("; ") + ".");
Sa.push("Luzes (" + Pa.length + "): " + (Pa.length ? Pa.map(function (Ta) { return Ta.nome + " " + Ta.fluxo_lm + " lm " + Ta.temperatura_K + " K " + (Ta.ligada ? "ligada" : "desligada"); }).join("; ") : "nenhuma luminária no modelo") + ".");
return { dados: Ra, texto: Sa.join("\n") };
}
var Ma = {
VERSAO: 1, URL_BIB: H, EFICACIA_LED: ja,
normalizar: l, linear: m, srgb: n, hexParaSrgb: o, hexParaLinear: p, srgbParaHex: q,
luminancia: r, cinzaGenerico: t, corPorNome: v, dimensaoPeca: w, espessuraNome: x,
validar: A, usar: D, carregar: I, biblioteca: E, material: F, lista: G,
casar: L, chaveTroca: M, chavePeca: N, mapear: S, conferencia: V, parametros: W,
rejunte: Y,
kelvinXY: Z, kelvinRGB: ba, xyzParaLinear: $, linearParaXYZ: aa, balancoBranco: ia,
luzDaLuminaria: la, luzDePropriedades: ma, luzDeCaixa: na,
instante: oa, sol: pa, massaDeAr: qa, iluminanciaSolar: ra, corSolar: sa, preetham: ua, prepararCeu: ya, ceuEm: wa, ceu: za,
ev100: Aa, exposicao: Ba, luminanciaMedia: Ca,
ESTILOS: Da, horaDoEstilo: Ea, QUALIDADES: Fa, RESOLUCOES: Ga, planoQualidade: Ha, limiarRuido: Ia, estimativa: Ka, duracaoTexto: Ja,
descritivo: La
};
a.RenderMat = Ma;
if (typeof module !== "undefined" && module.exports) module.exports = Ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
