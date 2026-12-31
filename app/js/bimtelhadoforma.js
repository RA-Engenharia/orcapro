/*RA:c032a9d2cacdd5433f2c8f12d928038b:d074e939ab4bcdbea3cc8aa2b06e1d63*/
(function (a) {
"use strict";
function b(fa) { return Array.isArray(fa) ? fa : []; }
function c(fa) { return typeof fa === "number" && isFinite(fa); }
function d(fa, ga) { if (fa == null || fa === "") return ga; var ha = Number(fa); return isFinite(ha) ? ha : ga; }
function e(fa) { return Math.round(fa * 1e6) / 1e6; }
function f(fa, ga, ha) { return fa < ga ? ga : (fa > ha ? ha : fa); }
function g(fa, ga) { if (a[fa]) return a[fa]; if (typeof require === "function") { try { return require(ga); } catch (ha) {} } return null; }
var h = { k: "vao", rotulo: "Vão (largura)", un: "m", def: 10, min: 1, max: 80, passo: 0.1 };
var i = { k: "beiral", rotulo: "Beiral (cada lado)", un: "m", def: 0.5, min: 0, max: 3, passo: 0.05 };
var j = { k: "inclinacao", rotulo: "Inclinação", un: "%", def: 15, min: 2, max: 200, passo: 1 };
var k = { k: "espPortico", rotulo: "Espaçamento das treliças", un: "m", def: 5, min: 1, max: 12, passo: 0.1 };
var l = { k: "alturaTrelica", rotulo: "Altura da treliça (banzos)", un: "m", def: 0.5, min: 0.15, max: 3, passo: 0.05, dica: "distância entre o banzo de cima e o de baixo, medida na normal da curva" };
var m = { k: "espTerca", rotulo: "Espaçamento máx. das terças (vazio = vão da telha)", un: "m", def: null, min: 0.4, max: 3, passo: 0.05 };
var n = [
{ id: "arco", rotulo: "Curvo em arco", grupo: "perfil", icone: "arco",
descricao: "Arco circular de um apoio ao outro (galpão, quadra, garagem). Telha calandrada ou autoportante; treliça em arco que segue a curva.",
params: [h, { k: "flecha", rotulo: "Flecha (altura do arco)", un: "m", def: 1.5, min: 0.1, max: 40, passo: 0.05 }, i, k, l, m] },
{ id: "abobada", rotulo: "Abóbada (meio círculo)", grupo: "perfil", icone: "abobada",
descricao: "Abóbada de berço: arco alto até meio círculo (flecha = metade do vão). Telha calandrada.",
params: [h, { k: "flechaPct", rotulo: "Flecha em % do vão (50 = meio círculo)", un: "%", def: 50, min: 15, max: 50, passo: 1 }, k, l, m] },
{ id: "calandrado", rotulo: "2 águas com beiral calandrado", grupo: "perfil", icone: "calandrado",
descricao: "Duas águas e a ponta do beiral virando em curva para baixo (telha multidobra/calandrada).",
params: [h, j, { k: "beiral", rotulo: "Beiral até a face da curva", un: "m", def: 1.5, min: 0.3, max: 3, passo: 0.05 },
{ k: "raio", rotulo: "Raio da curva", un: "m", def: 0.4, min: 0.3, max: 3, passo: 0.05, dica: "raio mínimo de calandragem ~0,30–0,35 m (Tuper, DPMA, Ananda) — confira com o fabricante" },
{ k: "perna", rotulo: "Descida reta depois da curva", un: "m", def: 0.1, min: 0, max: 2, passo: 0.05 }, k, l, m] },
{ id: "lanternim", rotulo: "2 águas com lanternim (lateral vazada)", grupo: "perfil", icone: "lanternim",
descricao: "Lanternim na cumeeira com a lateral aberta para a ventilação (galpão, indústria).",
params: [h, j, i, { k: "larguraLanternim", rotulo: "Largura da abertura", un: "m", def: 1.5, min: 0.3, max: 10, passo: 0.05 },
{ k: "alturaAbertura", rotulo: "Altura da abertura lateral", un: "m", def: 0.5, min: 0.1, max: 3, passo: 0.05 },
{ k: "balancoLanternim", rotulo: "Aba do lanternim além da abertura", un: "m", def: 0.3, min: 0, max: 1.5, passo: 0.05 }, k, l, m] },
{ id: "shed", rotulo: "Shed (dente de serra)", grupo: "perfil", icone: "shed",
descricao: "Dentes de serra com a face vertical aberta (iluminação e ventilação natural). Reto ou curvo.",
params: [h, { k: "dentes", rotulo: "Número de dentes", un: "", def: 3, min: 1, max: 20, passo: 1 },
{ k: "alturaDente", rotulo: "Altura do dente (abertura)", un: "m", def: 1.2, min: 0.2, max: 6, passo: 0.05 },
{ k: "curvatura", rotulo: "Curvatura do dente (0 = reto)", un: "m", def: 0, min: 0, max: 3, passo: 0.05, dica: "flecha do arco de cada dente" }, i, k, l, m] },
{ id: "borboleta", rotulo: "Borboleta (V invertido)", grupo: "perfil", icone: "borboleta",
descricao: "Duas águas caindo para o meio, com a calha central.",
params: [h, j, i, k, l, m] },
{ id: "mansarda", rotulo: "Mansarda (quebrado)", grupo: "perfil", icone: "mansarda",
descricao: "Duas águas quebradas: trecho de baixo íngreme e o de cima suave (celeiro, sótão).",
params: [h, { k: "inclinacaoInferior", rotulo: "Inclinação de baixo", un: "%", def: 150, min: 30, max: 600, passo: 5 },
{ k: "inclinacao", rotulo: "Inclinação de cima", un: "%", def: 30, min: 5, max: 150, passo: 1 },
{ k: "larguraInferior", rotulo: "Largura em planta do trecho de baixo", un: "m", def: 1.5, min: 0.2, max: 20, passo: 0.05 }, i, k, l, m] },
{ id: "ondulado", rotulo: "Ondulado (ondas)", grupo: "perfil", icone: "ondulado",
descricao: "Ondas sucessivas no sentido do vão; cada vale é uma calha.",
params: [h, { k: "ondas", rotulo: "Número de ondas", un: "", def: 3, min: 1, max: 20, passo: 1 },
{ k: "amplitude", rotulo: "Altura da onda", un: "m", def: 0.8, min: 0.1, max: 10, passo: 0.05 }, i, k, l, m] },
{ id: "cupula", rotulo: "Cúpula", grupo: "revolucao", icone: "cupula",
descricao: "Calota esférica sobre planta circular (o centro é a origem). Nervuras em arco seguindo a curva e anéis de terça.",
params: [{ k: "raio", rotulo: "Raio da base", un: "m", def: 4, min: 0.5, max: 40, passo: 0.05 },
{ k: "altura", rotulo: "Altura da cúpula (= raio: meia esfera)", un: "m", def: 2.5, min: 0.2, max: 40, passo: 0.05 },
{ k: "gomos", rotulo: "Nervuras (gomos)", un: "", def: 16, min: 6, max: 64, passo: 1 }, l, m] },
{ id: "conico", rotulo: "Cônico (circular)", grupo: "revolucao", icone: "conico",
descricao: "Cone sobre planta circular (torre, quiosque redondo).",
params: [{ k: "raio", rotulo: "Raio da base", un: "m", def: 3, min: 0.5, max: 30, passo: 0.05 },
{ k: "altura", rotulo: "Altura do cone", un: "m", def: 2, min: 0.2, max: 30, passo: 0.05 },
{ k: "gomos", rotulo: "Caibros/nervuras", un: "", def: 12, min: 6, max: 64, passo: 1 }, l, m] }
];
var o = {}; n.forEach(function (fa) { o[fa.id] = fa; });
function p(fa) { return o[String(fa)] || null; }
function q(fa) {
var ga = fa && typeof fa === "object" ? fa : {}, ha = p(ga.tipo), ia = { tipo: ha ? ha.id : null }, ja = [];
if (!ha) return { ok: false, forma: ia, avisos: ["Forma de telhado desconhecida: " + String(ga.tipo)] };
ha.params.forEach(function (ka) {
var la = ga[ka.k];
if (la == null || la === "") { ia[ka.k] = ka.def; return; }
var ma = Number(la);
if (!isFinite(ma)) { ia[ka.k] = ka.def; ja.push(ka.rotulo + ": valor inválido, ficou o padrão."); return; }
var na = f(ma, ka.min, ka.max);
if (na !== ma) ja.push(ka.rotulo + ": " + ma + " fora da faixa (" + ka.min + " a " + ka.max + "), ficou " + na + ".");
ia[ka.k] = ka.passo === 1 && ka.un === "" ? Math.round(na) : na;
});
return { ok: true, forma: ia, avisos: ja, tipo: ha };
}
function r(fa) {
var ga = q(fa); if (!ga.ok) return null;
var ha = { tipo: ga.forma.tipo };
ga.tipo.params.forEach(function (ia) { if (ga.forma[ia.k] != null) ha[ia.k] = e(ga.forma[ia.k]); });
s.forEach(function (ia) { if (fa && typeof fa[ia] === "string" && fa[ia].length && fa[ia].length <= 80) ha[ia] = fa[ia]; });
if (fa && (fa.estrutura === 0 || fa.estrutura === 1)) ha.estrutura = fa.estrutura;
return ha;
}
var s = ["perfilTerca", "perfilBanzo", "perfilDiagonal"];
function t(fa) {
if (!fa || typeof fa !== "object" || Array.isArray(fa) || !p(fa.tipo)) return false;
for (var ga in fa) if (Object.prototype.hasOwnProperty.call(fa, ga) && ga !== "tipo") {
var ha = fa[ga];
if (s.indexOf(ga) >= 0) { if (ha !== null && !(typeof ha === "string" && ha.length <= 80)) return false; continue; }
if (ha !== null && !c(ha)) return false;
}
return true;
}
function u(fa, ga, ha, ia, ja, ka) {
var la = Math.max(2, Math.ceil(Math.abs(ja - ia) * ha / (ka || 0.12))), ma = [];
for (var na = 0; na <= la; na++) { var oa = ia + (ja - ia) * na / la; ma.push({ u: fa + ha * Math.cos(oa), y: ga + ha * Math.sin(oa) }); }
return ma;
}
function v(fa, ga) { if (!fa.length) return ga.slice(); var ha = fa[fa.length - 1], ia = ga[0]; return fa.concat(Math.abs(ha.u - ia.u) < 1e-9 && Math.abs(ha.y - ia.y) < 1e-9 ? ga.slice(1) : ga); }
function w(fa, ga) { return fa.slice().reverse().map(function (ha) { return { u: ga - ha.u, y: ha.y }; }); }
function x(fa) {
var ga = q(fa); if (!ga.ok) return { ok: false, avisos: ga.avisos };
var ha = ga.forma, ia = ga.avisos.slice(), ja = [], ka = ha.vao, la = ha.beiral || 0, ma;
if (ha.tipo === "arco" || ha.tipo === "abobada") {
var na = ha.tipo === "abobada" ? ka * ha.flechaPct / 100 : Math.min(ha.flecha, ka / 2);
if (ha.tipo === "arco" && ha.flecha > ka / 2) ia.push("Flecha maior que meio vão: limitada a meio círculo (" + (ka / 2) + " m).");
var oa = (na * na + ka * ka / 4) / (2 * na), pa = na - oa, qa = Math.atan2(0 - pa, 0 - ka / 2), ra = Math.atan2(0 - pa, ka - ka / 2);
var sa = u(ka / 2, pa, oa, qa, ra, 0.12);
if (la > 0 && ha.tipo === "arco") {
var ta = { u: sa[0].u - la * Math.sin(qa), y: sa[0].y + la * Math.cos(qa) };
sa.unshift(ta); sa.push({ u: ka - ta.u, y: ta.y });
}
ja.push(sa); ha.flechaEf = na; ha.raioEf = oa;
} else if (ha.tipo === "calandrado") {
var ua = ha.inclinacao / 100, va = ha.raio, wa = Math.sqrt(1 + ua * ua);
var xa = -la + va, ya = ua * xa - va * wa;
var za = Math.atan2(1, -ua);
var Aa = xa + va * (-ua / wa), Ba = ya + va * (1 / wa);
if (Aa > 0) ia.push("Raio grande para o beiral: a curva começa dentro do apoio.");
var Ca = u(xa, ya, va, Math.PI, za, 0.04);
var Da = [];
if (ha.perna > 0) Da.push({ u: -la, y: ya - ha.perna });
Da = v(Da, Ca);
Da = v(Da, [{ u: Aa, y: Ba }, { u: ka / 2, y: ua * ka / 2 }]);
ja.push(v(Da, w(Da, ka)));
ha.raioEf = va;
} else if (ha.tipo === "lanternim") {
var Ea = ha.inclinacao / 100, Fa = ka / 2 - ha.larguraLanternim / 2, Ga = Ea * Fa;
if (Fa <= 0.2) { ia.push("Abertura do lanternim maior que o vão."); return { ok: false, avisos: ia }; }
var Ha = [{ u: -la, y: -Ea * la }, { u: Fa, y: Ga }];
ja.push(Ha); ja.push(w(Ha, ka));
var Ia = Ga + ha.alturaAbertura + Ea * ha.larguraLanternim / 2, Ja = Fa - ha.balancoLanternim;
ja.push([{ u: Ja, y: Ia - Ea * (ka / 2 - Ja) }, { u: ka / 2, y: Ia }, { u: ka - Ja, y: Ia - Ea * (ka / 2 - Ja) }]);
} else if (ha.tipo === "shed") {
var Ka = ha.dentes, La = ka / Ka, Ma = ha.alturaDente, Na = ha.curvatura || 0;
for (ma = 0; ma < Ka; ma++) {
var Oa = ma * La, Pa = (ma + 1) * La, Qa;
if (Na > 1e-6) {
var Ra = (Oa + Pa) / 2, Sa = Ma / 2, Ta = Math.sqrt(La * La + Ma * Ma), Ua = (Na * Na + Ta * Ta / 4) / (2 * Na);
var Va = -Ma / Ta, Wa = La / Ta, Xa = Ra - Va * (Ua - Na), Ya = Sa - Wa * (Ua - Na);
ha.raioEf = ha.raioEf ? Math.min(ha.raioEf, Ua) : Ua;
Qa = u(Xa, Ya, Ua, Math.atan2(0 - Ya, Oa - Xa), Math.atan2(Ma - Ya, Pa - Xa), 0.12);
if (Qa[0].u > Qa[Qa.length - 1].u) Qa.reverse();
} else Qa = [{ u: Oa, y: 0 }, { u: Pa, y: Ma }];
if (ma === 0 && la > 0) Qa = v([{ u: -la, y: -la * Ma / La }], Qa);
ja.push(Qa);
}
} else if (ha.tipo === "borboleta") {
var Za = ha.inclinacao / 100;
ja.push([{ u: -la, y: Za * (ka / 2 + la) }, { u: ka / 2, y: 0 }, { u: ka + la, y: Za * (ka / 2 + la) }]);
} else if (ha.tipo === "mansarda") {
var _a = ha.inclinacaoInferior / 100, $a = ha.inclinacao / 100, ab = Math.min(ha.larguraInferior, ka / 2 - 0.1), bb = _a * ab;
var cb = [{ u: -la, y: -_a * la }, { u: ab, y: bb }, { u: ka / 2, y: bb + $a * (ka / 2 - ab) }];
ja.push(v(cb, w(cb, ka)));
} else if (ha.tipo === "ondulado") {
var db = ha.ondas, eb = ha.amplitude, fb = [], gb = Math.max(24, db * 24);
if (la > 0) fb.push({ u: -la, y: 0 });
for (ma = 0; ma <= gb; ma++) { var hb = ka * ma / gb; fb.push({ u: hb, y: eb * (1 - Math.cos(2 * Math.PI * db * hb / ka)) / 2 }); }
if (la > 0) fb.push({ u: ka + la, y: 0 });
ja.push(fb); ia.push("Cada vale da onda é uma calha: confira o escoamento no sentido do comprimento.");
var ib = 2 * Math.PI * db / ka; ha.raioEf = eb > 0 ? 2 / (eb * ib * ib) : null;
} else return { ok: false, avisos: ia.concat(["Esta forma é de revolução: use revolucao()."]) };
var jb = ja.some(function (kb) { for (var lb = 0; lb + 1 < kb.length; lb++) if (Math.abs(kb[lb + 1].u - kb[lb].u) < 1e-6) return true; return false; });
return { ok: true, cadeias: ja.map(function (kb) { return kb.map(function (lb) { return { u: e(lb.u), y: e(lb.y) }; }); }), verticais: jb, avisos: ia, forma: ha };
}
function y(fa) {
var ga = q(fa); if (!ga.ok) return { ok: false, avisos: ga.avisos };
var ha = ga.forma, ia = ga.avisos.slice(), ja = ha.raio, ka = ha.altura, la = [], ma;
if (ha.tipo === "cupula") {
if (ka > ja) { ia.push("Altura maior que o raio: limitada a meia esfera."); ka = ja; }
var na = (ja * ja + ka * ka) / (2 * ka), oa = ka - na, pa = Math.asin(f(ja / na, -1, 1)), qa = Math.max(4, Math.ceil(pa * na / 0.35));
for (ma = 0; ma <= qa; ma++) { var ra = pa * (1 - ma / qa); la.push({ r: e(na * Math.sin(ra)), y: e(oa + na * Math.cos(ra)) }); }
ha.raioEsfera = na;
} else if (ha.tipo === "conico") {
var sa = Math.max(2, Math.ceil(Math.sqrt(ja * ja + ka * ka) / 0.6));
for (ma = 0; ma <= sa; ma++) la.push({ r: e(ja * (1 - ma / sa)), y: e(ka * ma / sa) });
} else return { ok: false, avisos: ia.concat(["Esta forma é de perfil: use cadeias()."]) };
return { ok: true, aneis: la, gomos: ha.gomos, avisos: ia, forma: ha };
}
function z(fa) { var ga = p(fa && fa.tipo); return !!(ga && ga.grupo === "revolucao"); }
function A(fa) {
var ga = fa && fa.origem || {}, ha = d(fa && fa.ang, 0) * Math.PI / 180;
return { ox: d(ga.x, 0), oz: d(ga.z, 0), U: [Math.cos(ha), Math.sin(ha)], W: [-Math.sin(ha), Math.cos(ha)],
y0: d(fa && fa.cotaApoio, 0), w0: d(fa && fa.inicio, 0), w1: d(fa && fa.fim, 0) };
}
function B(fa, ga, ha, ia) { return [fa.ox + fa.U[0] * ga + fa.W[0] * ia, fa.y0 + ha, fa.oz + fa.U[1] * ga + fa.W[1] * ia]; }
function C(fa) {
var ga = y(fa.forma); if (!ga.ok) return [];
var ha = A(fa), ia = ga.gomos, ja = [], ka = ga.aneis;
for (var la = 0; la + 1 < ka.length; la++) for (var ma = 0; ma < ia; ma++) {
var na = 2 * Math.PI * ma / ia, oa = 2 * Math.PI * (ma + 1) / ia;
var pa = function (ra, sa) { return { x: e(ha.ox + ra.r * Math.cos(sa)), y: e(ha.y0 + ra.y), z: e(ha.oz + ra.r * Math.sin(sa)) }; };
var qa = [pa(ka[la], na), pa(ka[la], oa), pa(ka[la + 1], oa)];
if (ka[la + 1].r > 1e-6) qa.push(pa(ka[la + 1], na));
ja.push({ pts: qa });
}
return ja;
}
function D(fa) { var ga = 0; for (var ha = 0; ha + 1 < fa.length; ha++) ga += Math.sqrt(Math.pow(fa[ha + 1].u - fa[ha].u, 2) + Math.pow(fa[ha + 1].y - fa[ha].y, 2)); return ga; }
function E(fa) {
if (!fa || !fa.forma) return 0;
if (z(fa.forma)) {
var ga = y(fa.forma), ha = 0, ia = ga.gomos;
if (!ga.ok) return 0;
for (var ja = 0; ja + 1 < ga.aneis.length; ja++) {
var ka = ga.aneis[ja], la = ga.aneis[ja + 1], ma = Math.sin(Math.PI / ia), na = Math.sqrt(Math.pow(ka.r - la.r, 2) * Math.pow(Math.cos(Math.PI / ia), 2) + Math.pow(ka.y - la.y, 2));
ha += ia * (ka.r + la.r) * ma * na;
}
return ha;
}
var oa = x(fa.forma); if (!oa.ok) return 0;
var pa = d(fa.fim, 0) - d(fa.inicio, 0), qa = 0;
oa.cadeias.forEach(function (ra) { qa += D(ra); });
return qa * pa;
}
function F(fa) {
var ga = fa && fa.perfil, ha = fa && fa.forma || (fa && /fibro/.test(String(fa.familia)) ? "ondulada" : "trapezoidal");
var ia = ga && c(ga.passo) && ga.passo > 0.02 ? ga.passo : 0.25, ja = ga && c(ga.altura) ? ga.altura : 0.04;
if (ha === "plana") ja = 0;
return function (ka) {
var la = ((ka % ia) + ia) % ia / ia;
if (ha === "ondulada" || ha === "romana" || ha === "capa-canal") return ja * 0.5 * (1 - Math.cos(2 * Math.PI * la));
if (la < 0.5) return 0; if (la < 0.65) return ja * (la - 0.5) / 0.15; if (la < 0.85) return ja; return ja * (1 - (la - 0.85) / 0.15);
};
}
var G = { "RAL 1015": "#E6D2B5", "RAL 1013": "#E3D9C6", "RAL 3000": "#AF2B1E", "RAL 3009": "#642424", "RAL 3011": "#781F19", "RAL 5010": "#0E294B",
"RAL 5012": "#3B83BD", "RAL 6005": "#2F4538", "RAL 6029": "#20603D", "RAL 7016": "#293133", "RAL 7035": "#D7D7D7", "RAL 7040": "#9DA1AA",
"RAL 8017": "#45322E", "RAL 8004": "#8F4E35", "RAL 9002": "#E7EBDA", "RAL 9003": "#F4F4F4", "RAL 9006": "#A5A5A5", "RAL 9010": "#FFFFFF", "RAL 1021": "#F3DA0B" };
var H = {
metalica: [
{ id: "galvalume", nome: "Galvalume natural (sem pintura)", hex: "#B9BEC2", textura: "aluminio_escovado", obs: "aço sem pintura — tom de referência" },
{ id: "ral9003", nome: "Branco sinal", ral: "RAL 9003" }, { id: "ral9002", nome: "Branco acinzentado", ral: "RAL 9002" },
{ id: "ral7035", nome: "Cinza claro", ral: "RAL 7035" }, { id: "ral9006", nome: "Alumínio branco (prata)", ral: "RAL 9006" },
{ id: "ral7016", nome: "Cinza antracite", ral: "RAL 7016" }, { id: "ral1015", nome: "Marfim claro (bege)", ral: "RAL 1015" },
{ id: "ral3000", nome: "Vermelho fogo", ral: "RAL 3000" }, { id: "ral3009", nome: "Vermelho óxido (cerâmica)", ral: "RAL 3009" },
{ id: "ral8017", nome: "Marrom chocolate", ral: "RAL 8017" }, { id: "ral8004", nome: "Marrom cobre (terracota)", ral: "RAL 8004" },
{ id: "ral5010", nome: "Azul genciana", ral: "RAL 5010" }, { id: "ral5012", nome: "Azul claro", ral: "RAL 5012" },
{ id: "ral6005", nome: "Verde musgo", ral: "RAL 6005" }, { id: "ral6029", nome: "Verde menta", ral: "RAL 6029" }
],
ceramica: [
{ id: "natural", nome: "Natural (terracota)", hex: "#B5643C", obs: "cerâmica sem esmalte — tom de referência" },
{ id: "resinada-vermelha", nome: "Resinada vermelha", hex: "#9A3B26", obs: "tom de referência" },
{ id: "esmaltada-grafite", nome: "Esmaltada grafite", hex: "#3B3B3D", obs: "tom de referência" },
{ id: "esmaltada-marrom", nome: "Esmaltada marrom", hex: "#5A3A2A", obs: "tom de referência" },
{ id: "esmaltada-branca", nome: "Esmaltada branca", hex: "#EDEBE6", obs: "tom de referência" },
{ id: "mesclada", nome: "Mesclada (envelhecida)", hex: "#8E5A3E", obs: "tom de referência" }
],
concreto: [
{ id: "cinza", nome: "Cinza natural", hex: "#8A8D8F", obs: "tom de referência" }, { id: "grafite", nome: "Grafite", hex: "#3E4144", obs: "tom de referência" },
{ id: "vermelha", nome: "Vermelha", hex: "#8C3A2B", obs: "tom de referência" }, { id: "marrom", nome: "Marrom café", hex: "#4E3527", obs: "tom de referência" },
{ id: "areia", nome: "Areia", hex: "#C7B595", obs: "tom de referência" }, { id: "verde", nome: "Verde", hex: "#4B5E45", obs: "tom de referência" }
],
fibrocimento: [
{ id: "natural", nome: "Natural (cimento)", hex: "#B9BCBE", obs: "tom de referência" }, { id: "pintada-branca", nome: "Pintada branca", ral: "RAL 9010" },
{ id: "pintada-ceramica", nome: "Pintada cerâmica", ral: "RAL 8004" }
],
outros: [
{ id: "policarbonato-cristal", nome: "Policarbonato cristal", hex: "#DDEBF2", transparencia: 0.55, obs: "translúcido" },
{ id: "policarbonato-bronze", nome: "Policarbonato bronze", hex: "#8C6A4E", transparencia: 0.45, obs: "translúcido" },
{ id: "fibra-translucida", nome: "Fibra de vidro translúcida", hex: "#E8E2C8", transparencia: 0.45, obs: "translúcido" }
]
};
function I(fa) { if (!fa) return null; if (fa.hex) return String(fa.hex).toUpperCase(); if (fa.ral && G[fa.ral]) return G[fa.ral]; return null; }
function J(fa) {
var ga = String(fa && fa.familia || "").toLowerCase();
if (/ceram/.test(ga)) return "ceramica"; if (/concret/.test(ga)) return "concreto"; if (/fibro/.test(ga)) return "fibrocimento";
if (/policarb|fibra|pvc|vidro/.test(ga)) return "outros";
if (/shingle|ecolog/.test(ga)) return "concreto";
return "metalica";
}
function K(fa) {
var ga = [], ha = J(fa), ia = b(H[ha]).map(function (ja) { var ka = {}; for (var la in ja) ka[la] = ja[la]; ka.hex = I(ja); ka.hexDeRal = !ja.hex && !!ja.ral; return ka; });
b(fa && fa.cores).forEach(function (ja) { var ka = I(ja); if (ka) ga.push({ id: "fab-" + (ja.codigo || ja.ral || ja.nome), nome: (ja.nome || ja.ral) + (ja.nome && ja.ral ? " " + ja.ral : "") + " (" + String(fa.fabricante || "fabricante").replace(/\s*\(.*\)\s*$/, "") + ")" + (ja.aproximado ? " — tom aproximado" : ""), hex: ka, ral: ja.ral || null, codigo: ja.codigo || null,
hexDeRal: !!ja.hexDeRal || (!ja.hex && !!ja.ral), aproximado: !!ja.aproximado, transparencia: c(ja.transparencia) ? ja.transparencia : undefined }); });
return ga.concat(ia);
}
function L(fa) { return !!(fa && typeof fa === "object" && !Array.isArray(fa) && /^#[0-9A-Fa-f]{6}$/.test(String(fa.hex || ""))); }
function M(fa) { var ga = String(fa).replace("#", ""); return [parseInt(ga.slice(0, 2), 16) / 255, parseInt(ga.slice(2, 4), 16) / 255, parseInt(ga.slice(4, 6), 16) / 255].map(function (ha) { return Math.round(ha * 1000) / 1000; }); }
var N = { arco: 1, abobada: 1, calandrado: 1, ondulado: 1, cupula: 1 };
function O(fa) {
if (!fa) return null;
if (z(fa)) { var ga = y(fa); return ga.ok && ga.forma.raioEsfera ? { raioM: e(ga.forma.raioEsfera), onde: "raio da esfera da cúpula" } : null; }
var ha = x(fa); if (!ha.ok || !c(ha.forma.raioEf)) return null;
var ia = { arco: "raio do arco", abobada: "raio da abóbada", calandrado: "raio da curva do beiral", shed: "raio do dente curvo", ondulado: "raio na crista da onda" }[fa.tipo] || "raio da curva";
return { raioM: e(ha.forma.raioEf), onde: ia };
}
var P = /metal|fibro|sanduich|pvc|fibra|ecolog|policarb/;
function Q(fa) {
var ga = [], ha = fa && fa.forma; if (!ha) return ga;
var ia = g("BimTelhado", "./bimtelhado.js"), ja = null;
try { ja = ia && ia.telha ? ia.telha(fa.tipoId) : null; } catch (pa) { ja = null; }
if (!ja) return ga;
var ka = O(ha), la = !!N[ha.tipo] || (ha.tipo === "shed" && d(ha.curvatura, 0) > 0);
var ma = (ja.produto || "a telha") + (ja.fabricante ? " (" + ja.fabricante + ")" : "");
if (la && P.test(String(ja.familia || "")) && !ja.curvavel)
ga.push("A telha " + ma + " é reta: não segue curva. Para esta forma escolha uma telha calandrada, multidobra, autoportante ou policarbonato (grupos da lista Tipo).");
if (la && ka && ja.curvavel) {
var na = ia.raioMinDaTelha ? ia.raioMinDaTelha(fa.tipoId, ja.espessuraMm) : (c(ja.raioMinM) ? ja.raioMinM : null);
if (c(na)) {
if (ka.raioM < na - 1e-9) ga.push("Curva apertada demais para a telha: " + ka.onde + " " + ka.raioM.toFixed(2).replace(".", ",") + " m < raio mínimo " + na.toFixed(2).replace(".", ",") + " m de " + ma + " (" + (ja.raioFonte || "catálogo") + "). Aumente o raio (vão/flecha) ou troque a telha.");
} else ga.push("Raio mínimo de curvatura de " + ma + " não verificado no catálogo: confira com o fabricante (" + ka.onde + " = " + ka.raioM.toFixed(2).replace(".", ",") + " m).");
}
if (ja.autoportante) {
var oa = d(ha.vao, null);
if (!(ha.tipo === "arco" || ha.tipo === "abobada")) ga.push("Telha autoportante: o sistema modela o vão em ARCO (forma Arco ou Abóbada). Nesta forma ela vira telha comum sobre terças.");
else if (c(ja.vaoMaxEntreApoios) && c(oa) && oa > ja.vaoMaxEntreApoios + 1e-9) ga.push("Vão " + oa + " m maior que o vão máximo em arco de " + ma + " (" + ja.vaoMaxEntreApoios + " m na espessura " + ja.espessuraMm + " mm — " + ja.vaoFonte + ").");
}
return ga;
}
function R(fa, ga) { return !!(ga && ga.autoportante && fa && fa.forma && (fa.forma.tipo === "arco" || fa.forma.tipo === "abobada")); }
var S = 20000;
var T = { terca: "Ue 150 x 60 x 20 x 2,28", banzo: "Ue 100 x 50 x 17 x 2,28", diagonal: "TQ 50 x 50 x 2 Tuper" };
function U(fa) {
var ga = g("PerfisAco", "./perfisaco.js"), ha = null;
try { ha = ga && ga.obter ? ga.obter(fa) : null; } catch (ka) { ha = null; }
if (!ha) return { nome: fa, kgm: null, bw: 0.1, bh: 0.05, fonte: null };
var ia = d(ha.bw, d(ha.h, d(ha.d, d(ha.b, 100)))) / 1000, ja = d(ha.bf, d(ha.b, d(ha.a, 50))) / 1000;
return { nome: ha.nome, kgm: c(ha.massa) ? ha.massa : null, bh: ia, bw: ja, fonte: ha.fonte || null };
}
function V(fa, ga) {
var ha = fa[Math.max(0, ga - 1)], ia = fa[Math.min(fa.length - 1, ga + 1)], ja = ia.u - ha.u, ka = ia.y - ha.y, la = Math.sqrt(ja * ja + ka * ka) || 1;
var ma = -ka / la, na = ja / la;
if (na < 0 || (Math.abs(na) < 1e-9 && ma < 0)) { ma = -ma; na = -na; }
return [ma, na];
}
function W(fa, ga) {
var ha = D(fa), ia = Math.max(1, Math.ceil(ha / ga - 1e-9)), ja = [], ka = 0, la = 0;
var ma = []; for (var na = 0; na + 1 < fa.length; na++) ma.push(Math.sqrt(Math.pow(fa[na + 1].u - fa[na].u, 2) + Math.pow(fa[na + 1].y - fa[na].y, 2)));
for (var oa = 0; oa <= ia; oa++) {
var pa = ha * oa / ia;
while (la < ma.length - 1 && ka + ma[la] < pa - 1e-12) { ka += ma[la]; la++; }
var qa = ma[la] > 0 ? f((pa - ka) / ma[la], 0, 1) : 0, ra = fa[la], sa = fa[la + 1] || fa[la];
var ta = { u: ra.u + (sa.u - ra.u) * qa, y: ra.y + (sa.y - ra.y) * qa };
var ua = V(fa, qa < 0.5 ? la : la + 1); ta.nu = ua[0]; ta.ny = ua[1]; ja.push(ta);
}
return ja;
}
function X(fa, ga) {
var ha = g("BimTelhado", "./bimtelhado.js"), ia = null;
try { ia = ha && ha.telha ? ha.telha(fa.tipoId) : null; } catch (ka) { ia = null; }
var ja = ia && c(ia.vaoMaxEntreApoios) ? ia.vaoMaxEntreApoios : 1.5;
if (c(ga.espTerca) && ga.espTerca > 0) ja = Math.min(ja, ga.espTerca);
return { vao: ja, fonte: ia && c(ia.vaoMaxEntreApoios) ? (ia.vaoFonte || "catálogo da telha") : "1,50 m (telha sem vão no catálogo — valor de partida, confira)", tel: ia };
}
function Y(fa) {
if (!fa || !fa.forma) return { ok: false, membros: [] };
var ga = q(fa.forma); if (!ga.ok) return { ok: false, membros: [], avisos: ga.avisos };
var ha = ga.forma, ia = A(fa), ja = [], ka = [], la = X(fa, ha), ma = 0.06;
var na = U(fa.forma.perfilTerca || T.terca), oa = U(fa.forma.perfilBanzo || T.banzo), pa = U(fa.forma.perfilDiagonal || T.diagonal);
var qa = na.bh, ra = ha.alturaTrelica;
function sa(Ua, Va, Wa, Xa, Ya, Za) { ja.push({ grupo: Ua, rotulo: Va, a: Wa, b: Xa, perfil: Ya.nome, kgm: Ya.kgm, bw: Ya.bw, bh: Ya.bh, up: Za || [0, 1, 0] }); }
if (!z(ha)) {
var ta = x(ha); if (!ta.ok) return { ok: false, membros: [], avisos: ta.avisos };
var ua = ia.w1 - ia.w0, va = Math.max(1, Math.ceil(ua / ha.espPortico - 1e-9)), wa = [];
var xa = 0; ta.cadeias.forEach(function (Ua) { xa += (Math.ceil(D(Ua) / la.vao) + 1) * ((va + 1) * 4 + 1); });
if (xa > S) return { ok: false, membros: [], avisos: ["Estrutura não desenhada: daria cerca de " + xa + " barras (teto " + S + "). Divida o telhado em trechos ou aumente o espaçamento de pórticos/terças."] };
for (var ya = 0; ya <= va; ya++) wa.push(ia.w0 + ua * ya / va);
if (R(fa, la.tel)) {
ta.cadeias.forEach(function (Ua) {
var Va = Ua[0], Wa = Ua[Ua.length - 1], Xa = function (Ya) { return Ya.y - ma - oa.bh / 2; };
sa("apoio", "Viga de apoio do arco (lado 1)", B(ia, Va.u, Xa(Va), ia.w0), B(ia, Va.u, Xa(Va), ia.w1), oa);
sa("apoio", "Viga de apoio do arco (lado 2)", B(ia, Wa.u, Xa(Wa), ia.w0), B(ia, Wa.u, Xa(Wa), ia.w1), oa);
wa.forEach(function (Ya, Za) { sa("tirante", "Tirante " + (Za + 1), B(ia, Va.u, Xa(Va), Ya), B(ia, Wa.u, Xa(Wa), Ya), pa, [ia.W[0], 0, ia.W[1]]); });
});
ka.push("Telha autoportante: sem terças nem treliças — vigas de apoio nas bordas e tirantes a cada " + ha.espPortico + " m (empuxo do arco).");
} else
ta.cadeias.forEach(function (Ua, Va) {
var Wa = W(Ua, la.vao);
Wa.forEach(function (Xa, Ya) {
var Za = ma + qa / 2, _a = Xa.u - Xa.nu * Za, $a = Xa.y - Xa.ny * Za, ab = [ia.U[0] * Xa.nu, Xa.ny, ia.U[1] * Xa.nu];
sa("terca", "Terça " + (Va + 1) + "." + (Ya + 1), B(ia, _a, $a, ia.w0), B(ia, _a, $a, ia.w1), na, ab);
});
wa.forEach(function (Xa, Ya) {
var Za = [], _a = [];
Wa.forEach(function (eb) {
var fb = ma + qa, gb = fb + ra;
Za.push(B(ia, eb.u - eb.nu * fb, eb.y - eb.ny * fb, Xa)); _a.push(B(ia, eb.u - eb.nu * gb, eb.y - eb.ny * gb, Xa));
});
var $a = [ia.W[0], 0, ia.W[1]], ab = "Treliça " + (Ya + 1) + (ta.cadeias.length > 1 ? " · trecho " + (Va + 1) : "");
for (var bb = 0; bb + 1 < Za.length; bb++) { sa("banzoSup", ab + " — banzo superior", Za[bb], Za[bb + 1], oa, $a); sa("banzoInf", ab + " — banzo inferior", _a[bb], _a[bb + 1], oa, $a); }
for (var cb = 0; cb < Za.length; cb++) sa("montante", ab + " — montante", _a[cb], Za[cb], pa, $a);
for (var db = 0; db + 1 < Za.length; db++) sa("diagonal", ab + " — diagonal", db % 2 === 0 ? _a[db] : Za[db], db % 2 === 0 ? Za[db + 1] : _a[db + 1], pa, $a);
});
});
if (ta.cadeias.length > 1) {
var za = ta.cadeias.map(function (Ua) { return [Ua[0], Ua[Ua.length - 1]]; });
wa.forEach(function (Ua) {
for (var Va = 0; Va < za.length; Va++) for (var Wa = 0; Wa < za.length; Wa++) {
if (Va === Wa || ha.tipo === "lanternim") continue;
za[Va].forEach(function ($a) { za[Wa].forEach(function (ab) {
if (Math.abs($a.u - ab.u) < 0.05 && ab.y > $a.y + 0.05) sa("montante", "Montante da abertura", B(ia, $a.u, $a.y - ma - qa, Ua), B(ia, ab.u, ab.y - ma - qa, Ua), oa, [ia.W[0], 0, ia.W[1]]);
}); });
}
if (ha.tipo === "lanternim" && ta.cadeias.length === 3) {
var Xa = ta.cadeias[0][ta.cadeias[0].length - 1], Ya = ta.cadeias[2], Za = Ya[1].y - ha.inclinacao / 100 * (Ya[1].u - Xa.u);
var _a = ta.cadeias[1][0];
sa("montante", "Montante do lanternim", B(ia, Xa.u, Xa.y - ma - qa, Ua), B(ia, Xa.u, Za - ma - qa, Ua), oa, [ia.W[0], 0, ia.W[1]]);
sa("montante", "Montante do lanternim", B(ia, _a.u, _a.y - ma - qa, Ua), B(ia, _a.u, Za - ma - qa, Ua), oa, [ia.W[0], 0, ia.W[1]]);
}
});
}
} else {
var Aa = y(ha); if (!Aa.ok) return { ok: false, membros: [], avisos: Aa.avisos };
var Ba = Aa.aneis, Ca = Aa.gomos;
var Da = Ba.map(function (Ua) { return { u: Ua.r, y: Ua.y }; }).reverse();
var Ea = Da.map(function (Ua, Va) { var Wa = V(Da, Va); return { u: Ua.u, y: Ua.y, nu: Wa[0], ny: Wa[1] }; });
var Fa = W(Da, la.vao), Ga = Ca * (Ea.length * 4 + Fa.length);
if (Ga > S) return { ok: false, membros: [], avisos: ["Estrutura não desenhada: daria cerca de " + Ga + " barras (teto " + S + "). Reduza os gomos ou aumente o espaçamento das terças."] };
function P3(Ua, Va, Wa) { return [ia.ox + Ua * Math.cos(Wa), ia.y0 + Va, ia.oz + Ua * Math.sin(Wa)]; }
for (var Ha = 0; Ha < Ca; Ha++) {
var Ia = 2 * Math.PI * Ha / Ca, Ja = 2 * Math.PI * (Ha + 1) / Ca, Ka = "Nervura " + (Ha + 1), La = [-Math.sin(Ia), 0, Math.cos(Ia)];
var Ma = [], Na = [];
Ea.forEach(function (Ua) {
var Va = ma + qa, Wa = Va + ra, Xa = Math.max(0, Ua.u - Ua.nu * Va), Ya = Math.max(0, Ua.u - Ua.nu * Wa);
Ma.push(P3(Xa, Ua.y - Ua.ny * Va, Ia)); Na.push(P3(Ya, Ua.y - Ua.ny * Wa, Ia));
});
for (var Oa = 0; Oa + 1 < Ma.length; Oa++) { sa("banzoSup", Ka + " — banzo superior", Ma[Oa], Ma[Oa + 1], oa, La); sa("banzoInf", Ka + " — banzo inferior", Na[Oa], Na[Oa + 1], oa, La); }
for (var Pa = 0; Pa < Ma.length; Pa++) sa("montante", Ka + " — montante", Na[Pa], Ma[Pa], pa, La);
for (var Qa = 0; Qa + 1 < Ma.length; Qa++) sa("diagonal", Ka + " — diagonal", Qa % 2 === 0 ? Na[Qa] : Ma[Qa], Qa % 2 === 0 ? Ma[Qa + 1] : Na[Qa + 1], pa, La);
Fa.forEach(function (Ua, Va) {
var Wa = ma + qa / 2, Xa = Ua.u - Ua.nu * Wa, Ya = Ua.y - Ua.ny * Wa;
if (Xa < 0.05) return;
sa("terca", (Va === 0 ? "Anel de compressão" : "Anel de terça " + Va) + " · gomo " + (Ha + 1), P3(Xa, Ya, Ia), P3(Xa, Ya, Ja), na, [Math.cos((Ia + Ja) / 2) * Ua.nu, Ua.ny, Math.sin((Ia + Ja) / 2) * Ua.nu]);
});
}
}
var Ra = 0, Sa = {}, Ta = 0;
ja.forEach(function (Ua) {
var Va = Math.sqrt(Math.pow(Ua.b[0] - Ua.a[0], 2) + Math.pow(Ua.b[1] - Ua.a[1], 2) + Math.pow(Ua.b[2] - Ua.a[2], 2)); Ua.comprimento = e(Va);
var Wa = Sa[Ua.grupo] || (Sa[Ua.grupo] = { perfil: Ua.perfil, n: 0, m: 0, kg: 0, kgm: Ua.kgm });
Wa.n++; Wa.m += Va; if (c(Ua.kgm)) { Wa.kg += Va * Ua.kgm; Ra += Va * Ua.kgm; } else Ta++;
});
if (Ta) ka.push(Ta + " peça(s) com perfil fora do catálogo: peso não somado.");
ka.push("Estrutura de PRÉ-LANÇAMENTO (perfis escolhidos nos parâmetros): o dimensionamento é do módulo Metálica.");
return { ok: true, membros: ja, kg: e(Ra), porGrupo: Sa, vaoTerca: la.vao, vaoFonte: la.fonte, avisos: ka,
perfis: { terca: na.nome, banzo: oa.nome, diagonal: pa.nome } };
}
var Z = 90000;
function _(fa, ga, ha, ia) { fa.push(ga[0], ga[1], ga[2], ha[0], ha[1], ha[2], ia[0], ia[1], ia[2]); }
function $(fa, ga, ha, ia, ja) { _(fa, ga, ha, ia); _(fa, ga, ia, ja); }
function aa(fa, ga) {
var ha = ga.a, ia = ga.b, ja = [ia[0] - ha[0], ia[1] - ha[1], ia[2] - ha[2]], ka = Math.sqrt(ja[0] * ja[0] + ja[1] * ja[1] + ja[2] * ja[2]); if (!(ka > 1e-6)) return;
ja = [ja[0] / ka, ja[1] / ka, ja[2] / ka];
var la = ga.up || [0, 1, 0], ma = la[0] * ja[0] + la[1] * ja[1] + la[2] * ja[2];
var na = [la[0] - ja[0] * ma, la[1] - ja[1] * ma, la[2] - ja[2] * ma], oa = Math.sqrt(na[0] * na[0] + na[1] * na[1] + na[2] * na[2]);
if (oa < 1e-6) { na = Math.abs(ja[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; var pa = na[0] * ja[0] + na[1] * ja[1] + na[2] * ja[2]; na = [na[0] - ja[0] * pa, na[1] - ja[1] * pa, na[2] - ja[2] * pa]; oa = Math.sqrt(na[0] * na[0] + na[1] * na[1] + na[2] * na[2]); }
na = [na[0] / oa, na[1] / oa, na[2] / oa];
var qa = [ja[1] * na[2] - ja[2] * na[1], ja[2] * na[0] - ja[0] * na[2], ja[0] * na[1] - ja[1] * na[0]], ra = (ga.bh || 0.1) / 2, sa = (ga.bw || 0.05) / 2;
function ta(ya, za, Aa) { return [ya[0] + na[0] * za * ra + qa[0] * Aa * sa, ya[1] + na[1] * za * ra + qa[1] * Aa * sa, ya[2] + na[2] * za * ra + qa[2] * Aa * sa]; }
var ua = [ta(ha, -1, -1), ta(ha, 1, -1), ta(ha, 1, 1), ta(ha, -1, 1)], va = [ta(ia, -1, -1), ta(ia, 1, -1), ta(ia, 1, 1), ta(ia, -1, 1)];
for (var wa = 0; wa < 4; wa++) { var xa = (wa + 1) % 4; $(fa, ua[wa], ua[xa], va[xa], va[wa]); }
$(fa, ua[0], ua[3], ua[2], ua[1]); $(fa, va[0], va[1], va[2], va[3]);
}
function ba(fa, ga) {
if (!fa || !fa.forma) return { grupos: [], avisos: [] };
var ha = A(fa), ia = [], ja = g("BimTelhado", "./bimtelhado.js"), ka = null;
try { ka = ja && ja.telha ? ja.telha(fa.tipoId) : null; } catch (Ga) { ka = null; }
var la = F(ka), ma = [], na, oa;
if (!z(fa.forma)) {
var pa = x(fa.forma); if (!pa.ok) return { grupos: [], avisos: pa.avisos };
var qa = ha.w1 - ha.w0, ra = 0.25 / 6;
var sa = 0; pa.cadeias.forEach(function (Ga) { sa += Ga.length; });
var ta = Math.ceil(qa / ra), ua = sa * ta <= Z;
if (!ua) { ta = Math.max(1, Math.ceil(qa / 2)); ia.push("Telhado grande: a onda da telha não foi desenhada no 3D (só a superfície)."); }
pa.cadeias.forEach(function (Ga) {
var Ha = Ga.map(function (Qa, Ra) { return V(Ga, Ra); });
for (na = 0; na + 1 < Ga.length; na++) for (oa = 0; oa < ta; oa++) {
var Ia = ha.w0 + qa * oa / ta, Ja = ha.w0 + qa * (oa + 1) / ta, Ka = ua ? la(Ia - ha.w0) : 0, La = ua ? la(Ja - ha.w0) : 0;
var Ma = B(ha, Ga[na].u + Ha[na][0] * Ka, Ga[na].y + Ha[na][1] * Ka, Ia), Na = B(ha, Ga[na + 1].u + Ha[na + 1][0] * Ka, Ga[na + 1].y + Ha[na + 1][1] * Ka, Ia);
var Oa = B(ha, Ga[na + 1].u + Ha[na + 1][0] * La, Ga[na + 1].y + Ha[na + 1][1] * La, Ja), Pa = B(ha, Ga[na].u + Ha[na][0] * La, Ga[na].y + Ha[na][1] * La, Ja);
$(ma, Ma, Na, Oa, Pa);
}
});
} else {
var va = y(fa.forma); if (!va.ok) return { grupos: [], avisos: va.avisos };
var wa = va.aneis, xa = Math.max(va.gomos * 8, Math.ceil(2 * Math.PI * wa[0].r / (0.25 / 6)));
if (xa * wa.length > Z) xa = va.gomos * 4;
for (na = 0; na + 1 < wa.length; na++) for (oa = 0; oa < xa; oa++) {
var ya = 2 * Math.PI * oa / xa, za = 2 * Math.PI * (oa + 1) / xa;
var Aa = function (Ga, Ha, Ia) { var Ja = la(Ia) * (Ga.r > 0.3 ? 1 : 0); return [ha.ox + (Ga.r + Ja * 0.5) * Math.cos(Ha), ha.y0 + Ga.y + Ja * 0.85, ha.oz + (Ga.r + Ja * 0.5) * Math.sin(Ha)]; };
$(ma, Aa(wa[na], ya, wa[na].r * ya), Aa(wa[na], za, wa[na].r * za), Aa(wa[na + 1], za, wa[na + 1].r * za), Aa(wa[na + 1], ya, wa[na + 1].r * ya));
}
}
var Ba = [], Ca = L(fa.cor) ? fa.cor : null, Da = { chave: "telha-forma", material: "telha", pos: ma };
if (Ca) { Da.corRgb = M(Ca.hex); Da.textura = ca(ka); if (c(Ca.transparencia)) Da.transparencia = Ca.transparencia; }
Ba.push(Da);
var Ea = null;
if (!(ga && ga.semEstrutura) && fa.forma.estrutura !== 0) {
Ea = Y(fa);
if (Ea.ok) { var Fa = []; Ea.membros.forEach(function (Ga) { aa(Fa, Ga); }); Ba.push({ chave: "estrutura-forma", material: "aco", pos: Fa }); }
}
return { grupos: Ba, estrutura: Ea, avisos: ia };
}
function ca(fa) {
var ga = J(fa);
return { ceramica: "telha_ceramica", concreto: "cimento_queimado", fibrocimento: "concreto_liso_claro", outros: "aluminio_escovado" }[ga] || "aluminio_escovado";
}
function da(fa) {
if (!fa || !fa.forma) return null;
var ga = p(fa.forma.tipo), ha = Y(fa), ia = E(fa);
return { tipo: ga ? ga.rotulo : fa.forma.tipo, areaTelha: e(ia), kgEstrutura: ha.ok ? ha.kg : null, kgPorM2: ha.ok && ia > 0 ? e(ha.kg / ia) : null,
porGrupo: ha.ok ? ha.porGrupo : {}, vaoTerca: ha.vaoTerca, vaoFonte: ha.vaoFonte, curvatura: O(fa.forma), avisos: Q(fa).concat(ha.avisos || []) };
}
var ea = {
TIPOS: n, tipo: p, normalizar: q, paraOp: r, valida: t, cadeias: x, revolucao: y, eRevolucao: z,
facetas: C, areaDesenvolvida: E, estrutura: Y, geometria: ba, resumo: da,
CORES: H, RAL: G, paleta: K, corValida: L, rgbDe: M, hexDe: I, grupoCorDaTelha: J, texturaDaTelha: ca,
PERFIS_PADRAO: T, infoPerfil: U, curvatura: O, compatTelha: Q, ondaDe: F, comprimentoCadeia: D
};
a.BimTelhadoForma = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
