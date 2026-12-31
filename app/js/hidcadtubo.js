/*RA:d260f51378123dd1c179fe270b7144ea:d238d6fa2533ed0ad3bde32068c688d0*/
(function (a) {
"use strict";
function b(xa, ya) { if (a[xa]) return a[xa]; if (typeof require === "function") { try { return require(ya); } catch (za) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(xa) { return Array.isArray(xa) ? xa : []; }
function e(xa, ya) { if (xa === null || xa === undefined || xa === "") return ya; var za = Number(xa); return isFinite(za) ? za : ya; }
function f(xa) { return Math.round(xa * 10000) / 10000; }
function g(xa) { return Math.round(xa * 1e6) / 1e6; }
function h(xa) { return String(Math.round(Math.abs(xa) * 1000) / 10).replace(".", ","); }
function i(xa) { return String(Math.round(xa * 100) / 100).replace(".", ","); }
function j(xa) { return String(Math.round(xa * 100) / 100).replace(".", ","); }
function k(xa) { return String(xa == null ? "" : xa).toUpperCase(); }
var l = 0.02;
var m = 0.05;
var n = 3;
var o = 45;
var p = 1;
var q = 0.03;
var r = 1.0;
var s = 0.10;
var t = 0.9999;
var u = 1e-9;
var v = { eletrica: 1, ar: 1, frigorigeno: 1, bandeja: 1 };
function w(xa, ya) { var za = { ok: false, motivo: xa, erro: xa, mensagem: xa, ops: [], avisos: [], naoVirou: [], previa: [], ids: [], apagados: [] }; if (ya) Object.keys(ya).forEach(function (Aa) { za[Aa] = ya[Aa]; }); return za; }
function x(xa) {
var ya = {}, za = [];
d(xa).forEach(function (Aa) {
var Ba = String(Aa && Aa.layer != null && Aa.layer !== "" ? Aa.layer : "(sem camada)");
if (!ya[Ba]) { ya[Ba] = { nome: Ba, n: 0, comprimento: 0 }; za.push(Ba); }
var Ca = e(Aa.x2, 0) - e(Aa.x1, 0), Da = e(Aa.y2, 0) - e(Aa.y1, 0);
ya[Ba].n++; ya[Ba].comprimento += Math.sqrt(Ca * Ca + Da * Da);
});
return za.map(function (Aa) { ya[Aa].comprimento = Math.round(ya[Aa].comprimento * 100) / 100; return ya[Aa]; })
.sort(function (Aa, Ba) { return Ba.comprimento - Aa.comprimento; });
}
function y(xa, ya) {
var za = xa.map(function (Ga, Ha) { return Ha; }), Aa = {};
function Ba(Ga) { while (za[Ga] !== Ga) { za[Ga] = za[za[Ga]]; Ga = za[Ga]; } return Ga; }
xa.forEach(function (Ga, Ha) {
var Ia = Math.floor(Ga.x / ya), Ja = Math.floor(Ga.y / ya), Ka, La;
for (Ka = -1; Ka <= 1; Ka++) for (La = -1; La <= 1; La++) {
d(Aa[(Ia + Ka) + "," + (Ja + La)]).forEach(function (Na) {
var Oa = xa[Na].x - Ga.x, Pa = xa[Na].y - Ga.y;
if (Oa * Oa + Pa * Pa <= ya * ya) { var Qa = Ba(Ha), Ra = Ba(Na); if (Qa !== Ra) za[Qa] = Ra; }
});
}
var Ma = Ia + "," + Ja; (Aa[Ma] = Aa[Ma] || []).push(Ha);
});
var Ca = [], Da = [], Ea = {}, Fa = [];
xa.forEach(function (Ga, Ha) {
var Ia = Ba(Ha); if (Ea[Ia] == null) { Ea[Ia] = Da.length; Da.push({ x: 0, y: 0 }); Fa.push(0); }
var Ja = Ea[Ia]; Ca.push(Ja); Da[Ja].x += Ga.x; Da[Ja].y += Ga.y; Fa[Ja]++;
});
Da.forEach(function (Ga, Ha) { Ga.x /= Fa[Ha]; Ga.y /= Fa[Ha]; });
return { id: Ca, nos: Da };
}
function z(xa, ya) { var za = xa.x - ya.x, Aa = xa.y - ya.y; return Math.sqrt(za * za + Aa * Aa); }
function A(xa) { return Math.abs(xa) < 1e-12 ? 0 : xa; }
function B(xa) { return xa * 180 / Math.PI; }
function C(xa) { return xa * Math.PI / 180; }
function D(xa, ya) {
var za = null, Aa = [], Ba = 0;
if (d(ya.camadas).length) { za = {}; ya.camadas.forEach(function (Ca) { za[k(Ca)] = 1; }); }
d(xa).forEach(function (Ca, Da) {
if (!Ca || !isFinite(e(Ca.x1, NaN)) || !isFinite(e(Ca.y1, NaN)) || !isFinite(e(Ca.x2, NaN)) || !isFinite(e(Ca.y2, NaN))) return;
if (za && !za[k(Ca.layer != null && Ca.layer !== "" ? Ca.layer : "(sem camada)")]) return;
if (Ca.curva || Ca.bloco) { Ba++; return; }
Aa.push({ x1: +Ca.x1, y1: +Ca.y1, x2: +Ca.x2, y2: +Ca.y2, layer: Ca.layer, i: Da });
});
return { segs: Aa, curvas: Ba };
}
function E(xa, ya) {
var za = [], Aa = [];
var Ba = D(xa, ya);
if (Ba.curvas) Aa.push(Ba.curvas + " linha" + (Ba.curvas > 1 ? "s" : "") + " de curva ou de bloco do desenho não " + (Ba.curvas > 1 ? "entram" : "entra") + " (só linha reta vira tubo).");
var Ca = []; Ba.segs.forEach(function (Ia) { Ca.push({ x: Ia.x1, y: Ia.y1 }); Ca.push({ x: Ia.x2, y: Ia.y2 }); });
var Da = y(Ca, l), Ea = Da.nos, Fa = [];
Ba.segs.forEach(function (Ia, Ja) {
var Ka = Da.id[2 * Ja], La = Da.id[2 * Ja + 1];
if (Ka === La) { za.push({ motivo: "curto", texto: "linha menor que " + h(l) + " cm (as duas pontas são o mesmo ponto)", a: { x: Ia.x1, y: Ia.y1 }, b: { x: Ia.x2, y: Ia.y2 } }); return; }
Fa.push({ a: Ka, b: La });
});
var Ga = [];
Fa.forEach(function (Ia) {
var Ja = Ea[Ia.a], Ka = Ea[Ia.b], La = z(Ja, Ka), Ma = (Ka.x - Ja.x) / La, Na = (Ka.y - Ja.y) / La, Oa = [];
Ea.forEach(function (Qa, Ra) {
if (Ra === Ia.a || Ra === Ia.b) return;
if (Qa.x < Math.min(Ja.x, Ka.x) - l || Qa.x > Math.max(Ja.x, Ka.x) + l || Qa.y < Math.min(Ja.y, Ka.y) - l || Qa.y > Math.max(Ja.y, Ka.y) + l) return;
var Sa = (Qa.x - Ja.x) * Ma + (Qa.y - Ja.y) * Na, Ta = Math.abs(-(Qa.x - Ja.x) * Na + (Qa.y - Ja.y) * Ma);
if (Ta <= l && Sa > l && Sa < La - l) Oa.push({ k: Ra, t: Sa });
});
if (!Oa.length) { Ga.push(Ia); return; }
Oa.sort(function (Qa, Ra) { return Qa.t - Ra.t; });
var Pa = Ia.a; Oa.forEach(function (Qa) { Ga.push({ a: Pa, b: Qa.k }); Pa = Qa.k; }); Ga.push({ a: Pa, b: Ia.b });
});
Fa = [];
var Ha = {};
Ga.forEach(function (Ia) {
var Ja = Math.min(Ia.a, Ia.b) + "-" + Math.max(Ia.a, Ia.b); if (Ha[Ja]) return; Ha[Ja] = 1;
Ia.L = z(Ea[Ia.a], Ea[Ia.b]);
if (Ia.L < m) { za.push({ motivo: "curto", texto: "linha de " + h(Ia.L) + " cm (menor que " + h(m) + " cm)", a: { x: Ea[Ia.a].x, y: Ea[Ia.a].y }, b: { x: Ea[Ia.b].x, y: Ea[Ia.b].y } }); return; }
Fa.push(Ia);
});
return { nos: Ea, arestas: Fa, naoVirou: za, avisos: Aa };
}
function F(xa, ya) { return B(Math.atan2(ya.y - xa.y, ya.x - xa.x)); }
function G(xa) { xa = xa % 180; if (xa < 0) xa += 180; return xa; }
function H(xa, ya) {
var za = e(ya.eixo, 0), Aa = [];
xa.arestas.forEach(function (Ba) {
var Ca = F(xa.nos[Ba.a], xa.nos[Ba.b]), Da = Ca - za, Ea = Math.round(Da / o), Fa = Math.abs(Da - Ea * o);
if (Fa > n + u) {
xa.naoVirou.push({ motivo: "angulo", texto: "linha a " + j(G(Ca - za)) + "° (só 45° e 90° viram tubo; a mais próxima fica a " + j(Fa) + "° dela)", a: { x: xa.nos[Ba.a].x, y: xa.nos[Ba.a].y }, b: { x: xa.nos[Ba.b].x, y: xa.nos[Ba.b].y }, angulo: G(Ca - za) });
return;
}
var Ga = C(za + Ea * o);
Ba.dir = { x: A(Math.cos(Ga)), y: A(Math.sin(Ga)) }; Ba.corrigiu = Fa; Aa.push(Ba);
});
xa.arestas = Aa;
}
function I(xa) {
var ya = xa.nos.map(function () { return []; });
xa.arestas.forEach(function (za, Aa) { ya[za.a].push(Aa); ya[za.b].push(Aa); });
return ya;
}
function J(xa, ya) { return xa.a === ya ? xa.b : xa.a; }
function K(xa) {
var ya = I(xa), za = {}, Aa = [];
xa.nos.forEach(function (Ba, Ca) {
if (za[Ca] || !ya[Ca].length) return;
var Da = [Ca], Ea = []; za[Ca] = 1;
while (Da.length) { var Fa = Da.pop(); Ea.push(Fa); ya[Fa].forEach(function (Ga) { var Ha = J(xa.arestas[Ga], Fa); if (!za[Ha]) { za[Ha] = 1; Da.push(Ha); } }); }
Aa.push(Ea);
});
return Aa;
}
function L(xa, ya, za, Aa) {
var Ba = I(xa);
var Ca = za.saida && isFinite(e(za.saida.x, NaN)) && isFinite(e(za.saida.y != null ? za.saida.y : za.saida.z, NaN)) ? { x: +za.saida.x, y: +(za.saida.y != null ? za.saida.y : za.saida.z) } : null;
var Da = d(za.caixas).map(function (Ia) { return { x: e(Ia.x, NaN), y: e(Ia.y != null ? Ia.y : Ia.z, NaN) }; }).filter(function (Ia) { return isFinite(Ia.x) && isFinite(Ia.y); });
var Ea = [], Fa = null, Ga = Infinity;
function Ha(Ia) { var Ja = Ia.filter(function (Ka) { return Ba[Ka].length === 1; }); return Ja.length ? Ja : Ia; }
if (Ca) xa.nos.forEach(function (Ia, Ja) { var Ka = z(Ia, Ca); if (Ba[Ja].length && Ka < Ga) { Ga = Ka; Fa = Ja; } });
ya.forEach(function (Ia) {
var Ja = Ha(Ia), Ka = null, La = Infinity;
if (Ca && Ia.indexOf(Fa) >= 0) {
Ja.forEach(function (Ma) { var Na = z(xa.nos[Ma], Ca); if (Na < La) { La = Na; Ka = Ma; } });
if (La > r) Aa.push("O ponto de saída ficou a " + i(La) + " m da ponta mais perto do desenho: usei essa ponta (" + i(xa.nos[Ka].x) + "; " + i(xa.nos[Ka].y) + ").");
Ea.push(Ka); return;
}
Ja.forEach(function (Ma) { Da.forEach(function (Na) { var Oa = z(xa.nos[Ma], Na); if (Oa < La) { La = Oa; Ka = Ma; } }); });
Ea.push(Ka);
});
return { raizes: Ea };
}
function M(xa, ya, za, Aa, Ba) {
var Ca = I(xa), Da = {}, Ea = {}, Fa = {}, Ga = {}, Ha = [za];
ya.forEach(function (La) { Ea[La] = { x: xa.nos[La].x, y: xa.nos[La].y }; });
Da[za] = { x: Ea[za].x, y: Ea[za].y }; Ga[za] = null;
while (Ha.length) {
var Ia = Ha.shift();
Ca[Ia].forEach(function (La) {
var Ma = xa.arestas[La]; if (Fa[La]) return;
var Na = J(Ma, Ia); if (Da[Na]) return;
var Oa = Ma.a === Ia ? 1 : -1;
Da[Na] = { x: Da[Ia].x + Oa * Ma.dir.x * Ma.L, y: Da[Ia].y + Oa * Ma.dir.y * Ma.L };
Fa[La] = 1; Ga[Na] = Ia; Ha.push(Na);
});
}
var Ja = [], Ka = 0;
ya.forEach(function (La) { var Ma = z(Da[La], Ea[La]); if (Ma > Ka) Ka = Ma; });
xa.arestas.forEach(function (La, Ma) {
if (ya.indexOf(La.a) < 0 || Fa[Ma]) return;
var Na = Da[La.a], Oa = Da[La.b], Pa = F(Na, Oa), Qa = F({ x: 0, y: 0 }, La.dir), Ra = Math.abs(((Pa - Qa + 540) % 360) - 180);
var Sa = !Aa && z(Na, Oa) > 0 && Ra <= p && Math.abs(z(Na, Oa) - La.L) <= q;
if (Sa) { Fa[Ma] = 1; return; }
La.solta = true;
Ba.push({ motivo: "anel", texto: Aa ? "o esgoto não faz anel: este trecho fecharia uma volta (a rede de esgoto é uma árvore que escoa para a saída)" : "este trecho fecharia um anel e, endireitado a 45°/90°, não cai no ponto do desenho (diferença de " + h(Math.abs(z(Na, Oa) - La.L)) + " cm no comprimento)", a: { x: Na.x, y: Na.y }, b: { x: Oa.x, y: Oa.y } });
});
ya.forEach(function (La) { xa.nos[La].x = Da[La].x; xa.nos[La].y = Da[La].y; });
xa.arestas = xa.arestas.filter(function (La) { return !La.solta; });
return { desloc: Ka, pai: Ga };
}
function N(xa, ya) {
var za = true, Aa = 0;
while (za && Aa++ < 100000) {
za = false;
var Ba = I(xa);
for (var Ca = 0; Ca < xa.nos.length; Ca++) {
if (Ba[Ca].length !== 2 || ya[Ca]) continue;
var Da = xa.arestas[Ba[Ca][0]], Ea = xa.arestas[Ba[Ca][1]], Fa = J(Da, Ca), Ga = J(Ea, Ca);
var Ha = { x: xa.nos[Fa].x - xa.nos[Ca].x, y: xa.nos[Fa].y - xa.nos[Ca].y }, Ia = { x: xa.nos[Ga].x - xa.nos[Ca].x, y: xa.nos[Ga].y - xa.nos[Ca].y };
var Ja = Math.sqrt(Ha.x * Ha.x + Ha.y * Ha.y), Ka = Math.sqrt(Ia.x * Ia.x + Ia.y * Ia.y);
if ((Ha.x * Ia.x + Ha.y * Ia.y) / (Ja * Ka) > -t) continue;
if (Fa === Ga) continue;
var La = xa.arestas.some(function (Oa, Pa) { return Pa !== Ba[Ca][0] && Pa !== Ba[Ca][1] && ((Oa.a === Fa && Oa.b === Ga) || (Oa.a === Ga && Oa.b === Fa)); });
if (La) continue;
var Ma = { a: Fa, b: Ga, L: Ja + Ka }; Ma.dir = { x: (xa.nos[Ga].x - xa.nos[Fa].x) / Ma.L, y: (xa.nos[Ga].y - xa.nos[Fa].y) / Ma.L };
var Na = {}; Na[Ba[Ca][0]] = 1; Na[Ba[Ca][1]] = 1;
xa.arestas = xa.arestas.filter(function (Oa, Pa) { return !Na[Pa]; }); xa.arestas.push(Ma);
za = true; break;
}
}
}
function O(xa) {
var ya = 0, za, Aa;
for (za = 0; za < xa.arestas.length; za++) for (Aa = za + 1; Aa < xa.arestas.length; Aa++) {
var Ba = xa.arestas[za], Ca = xa.arestas[Aa];
if (Ba.a === Ca.a || Ba.a === Ca.b || Ba.b === Ca.a || Ba.b === Ca.b) continue;
var Da = xa.nos[Ba.a], Ea = xa.nos[Ba.b], Fa = xa.nos[Ca.a], Ga = xa.nos[Ca.b];
var Ha = Ea.x - Da.x, Ia = Ea.y - Da.y, Ja = Ga.x - Fa.x, Ka = Ga.y - Fa.y, La = Ha * Ka - Ia * Ja;
if (Math.abs(La) < 1e-12) continue;
var Ma = ((Fa.x - Da.x) * Ka - (Fa.y - Da.y) * Ja) / La, Na = ((Fa.x - Da.x) * Ia - (Fa.y - Da.y) * Ha) / La;
if (Ma > 0 && Ma < 1 && Na > 0 && Na < 1) ya++;
}
return ya;
}
function P(xa) {
var ya = {}, za = (xa && xa.instalacoes) || {};
d(za.trechos).forEach(function (Aa) { ya[Aa.id] = 1; }); d(za.pecas).forEach(function (Aa) { ya[Aa.id] = 1; }); d(za.acessorios).forEach(function (Aa) { ya[Aa.id] = 1; });
return ya;
}
function Q(xa) {
var ya = c(); if (!ya) return null;
try {
var za = ya.novoEstado(); for (var Aa = 0; Aa < xa.length; Aa++) if (!ya.aplicarOp(za, xa[Aa])) return null;
var Ba = ya.fechar(za), Ca = ya.rede({ instalacoes: { trechos: Ba.trechos, pecas: Ba.pecas, acessorios: Ba.acessorios || [] }, familias: [] }, null), Da = {}, Ea = 0;
d(Ca.conexoes).forEach(function (Fa) { if (Fa.juntaDe != null) return; Da[Fa.tipo] = (Da[Fa.tipo] || 0) + 1; Ea++; });
return { n: Ea, tipos: Da, R: Ca };
} catch (Fa) { return null; }
}
function R(xa) {
var ya = (xa && xa.instalacoes) || {}, za = [];
d(ya.pecas).forEach(function (Aa) { if (/caixa|ralo/.test(String(Aa.peca || "")) && isFinite(e(Aa.x, NaN)) && isFinite(e(Aa.z, NaN))) za.push({ x: +Aa.x, y: +Aa.z }); });
d(xa && xa.familias).forEach(function (Aa) { if (/caixa|ralo/i.test(String(Aa.famId || "")) && isFinite(e(Aa.x, NaN)) && isFinite(e(Aa.z, NaN))) za.push({ x: +Aa.x, y: +Aa.z }); });
return za;
}
function S(xa, ya, za) {
za = za || {}; var Aa = c(); if (!Aa) return w("O motor das instalações não está carregado.");
var Ba = Aa.SISTEMAS[za.sistema]; if (!Ba || v[za.sistema]) return w("Escolha um sistema hidrossanitário (água, esgoto, ventilação, pluvial…).");
var Ca = e(za.dn, NaN); if (!(Ca > 0)) return w("Informe o DN do tubo (maior que zero).");
var Da = [], Ea = Ba.materiais.indexOf(za.material) >= 0 ? za.material : Ba.material;
if (za.material && Ea !== za.material) Da.push("O material " + za.material + " não serve para " + Ba.nome.toLowerCase() + ": usei " + Ea + ".");
var Fa = Aa.MATERIAIS[Ea]; if (Fa && Fa.dns && Fa.dns.length && Fa.dns.map(Number).indexOf(Ca) < 0) Da.push("O DN " + Ca + " não está na lista comercial do material " + Ea + " (a lista é " + Fa.dns.join(", ") + "): o tubo fica, com pendência na SINAPI.");
var Ga = e(za.cota, NaN); if (!isFinite(Ga)) return w(Ba.gravidade ? "Informe a cota do início do esgoto." : "Informe a altura do tubo.");
var Ha = d(ya); if (!Ha.length) return w("Não há linhas do desenho para virar tubo. Vincule o DWG (Propriedades › Vínculos CAD) e escolha a camada do hidráulico.");
var Ia = E(Ha, za);
var Ja = Ia.naoVirou; Da = Da.concat(Ia.avisos);
if (!Ia.arestas.length) return w("Nenhuma linha serve para tubo (todas são menores que " + h(m) + " cm ou curvas).", { naoVirou: Ja, avisos: Da });
H(Ia, za); Ia.naoVirou = Ja;
if (!Ia.arestas.length) return w("Nenhuma linha está a menos de " + n + "° de 45° ou 90°: nada virou tubo (o desenho pode estar girado — informe o ângulo do eixo).", { naoVirou: Ja, avisos: Da });
var Ka = K(Ia), La = !!Ba.gravidade, Ma = [], Na = [];
if (La) {
var Oa = za.caixas != null ? za.caixas : R(xa);
var Pa = L(Ia, Ka, { saida: za.saida, caixas: Oa }, Da); Ma = Pa.raizes;
Ka.forEach(function (wb, xb) { if (Ma[xb] == null) Na.push(wb); });
if (Na.length === Ka.length) return w("Esgoto precisa de uma saída: clique o ponto onde o esgoto sai (a caixa ou a ponta mais baixa) — o projeto não tem caixa ou ralo perto para eu escolher.", { naoVirou: Ja, avisos: Da });
if (Na.length) {
Na.forEach(function (wb) { wb.forEach(function (xb) { var yb = I(Ia); yb[xb].forEach(function (zb) { Ia.arestas[zb].solta = true; }); }); });
var Qa = Ia.arestas.filter(function (wb) { return wb.solta; }).length;
Ja.push({ motivo: "sem-saida", texto: Qa + " trecho" + (Qa > 1 ? "s" : "") + " de " + Na.length + " rede" + (Na.length > 1 ? "s" : "") + " separada" + (Na.length > 1 ? "s" : "") + " sem saída definida (escolha a saída de cada uma)", a: null, b: null });
Ia.arestas = Ia.arestas.filter(function (wb) { return !wb.solta; });
}
} else {
Ka.forEach(function (wb) {
var xb = { x: 0, y: 0 }; wb.forEach(function (Ab) { xb.x += Ia.nos[Ab].x; xb.y += Ia.nos[Ab].y; }); xb.x /= wb.length; xb.y /= wb.length;
var yb = wb[0], zb = Infinity; wb.forEach(function (Ab) { var Bb = z(Ia.nos[Ab], xb); if (Bb < zb) { zb = Bb; yb = Ab; } });
Ma.push(yb);
});
}
var Ra = 0, Sa = K(Ia), Ta = {};
Ka.forEach(function (wb, xb) { if (Ma[xb] != null) wb.forEach(function (yb) { Ta[yb] = Ma[xb]; }); });
var Ua = {};
Sa.forEach(function (wb) {
var xb = Ta[wb[0]]; if (xb == null) return;
var yb = M(Ia, wb, xb, La, Ja); if (yb.desloc > Ra) Ra = yb.desloc;
if (La) Ua[xb] = true;
});
if (Ra > s) Da.push("Para endireitar a 45°/90° o desenho andou até " + h(Ra) + " cm em algum ponto: confira a prévia.");
N(Ia, Ua);
if (!Ia.arestas.length) return w("Nenhum trecho sobrou depois de endireitar.", { naoVirou: Ja, avisos: Da });
var Va = {}, Wa = {};
var Xa = 0, Ya = 0;
if (La) {
var Za = e(Aa.declMinDn(za.sistema, Ca), 0), _a = e(za.declividade, NaN);
Xa = isFinite(_a) ? _a : Za;
if (Xa < Za - u) { Da.push("A declividade pedida (" + j(Xa) + " %) está abaixo da mínima do DN " + Ca + " (" + j(Za) + " %): usei a mínima."); Xa = Za; }
var $a = I(Ia), ab = 0, bb = {}, cb = [], db = {};
Sa.forEach(function (wb) { var xb = Ta[wb[0]]; if (xb == null) return; bb[xb] = 0; db[xb] = true; cb.push(xb); });
while (cb.length) {
var eb = cb.shift();
$a[eb].forEach(function (wb) { var xb = Ia.arestas[wb], yb = J(xb, eb); if (db[yb]) return; db[yb] = true; bb[yb] = bb[eb] + z(Ia.nos[eb], Ia.nos[yb]); if (bb[yb] > ab) ab = bb[yb]; cb.push(yb); });
}
Ya = Xa / 100 * ab;
var fb = Ga - Ya;
Object.keys(bb).forEach(function (wb) { Va[wb] = g(fb + Xa / 100 * bb[wb]); });
} else {
Ia.nos.forEach(function (wb, xb) { Va[xb] = g(Ga); });
}
var gb = P(xa), hb = za.prefixo || "cad", ib = [], jb = [], kb = [], lb = 0;
function mb() {
var wb = c();
if (wb && wb.idLivre) return wb.idLivre(xa, hb, { sufixo: "", usados: gb, ops: za.ops });
var xb = 0; do { xb++; } while (gb[hb + xb]); gb[hb + xb] = 1; return hb + xb;
}
var nb = {};
Ia.arestas.forEach(function (wb) {
var xb = wb.a, yb = wb.b;
if (La) { if (Va[xb] == null || Va[yb] == null) return; if (Va[xb] < Va[yb]) { var zb = xb; xb = yb; yb = zb; } }
var Ab = mb(), Bb = { op: "trecho", id: Ab, sistema: za.sistema, material: Ea, dn: Ca,
p1: { x: f(Ia.nos[xb].x), y: Va[xb], z: f(Ia.nos[xb].y) }, p2: { x: f(Ia.nos[yb].x), y: Va[yb], z: f(Ia.nos[yb].y) } };
if (za.aplicacao) Bb.aplicacao = za.aplicacao;
ib.push(Bb); kb.push(Ab); lb += wb.L; nb[wb.a] = (nb[wb.a] || 0) + 1; nb[wb.b] = (nb[wb.b] || 0) + 1;
jb.push({ a: { x: Bb.p1.x, y: Bb.p1.z }, b: { x: Bb.p2.x, y: Bb.p2.z }, id: Ab });
});
if (!ib.length) return w("Nenhum trecho sobrou para criar.", { naoVirou: Ja, avisos: Da });
var ob = 0; Object.keys(nb).forEach(function (wb) { if (nb[wb] >= 2) ob++; });
var pb = Q(ib), qb = La ? 0 : O(Ia);
if (pb && pb.n !== ob) Da.push("A rede deduziu " + pb.n + " conexão(ões) e o desenho tem " + ob + " nó(s) de ligação: confira os cantos na prévia.");
if (qb) Da.push(qb + " cruzamento" + (qb > 1 ? "s" : "") + " de tubos sem ponto comum (ficam na mesma altura e se atravessam): confira — onde é só passagem, mude a altura de um deles depois.");
if (La && Ya > 0) Da.push("Do início à saída o esgoto desce " + i(Ya) + " m (" + j(Xa) + " %): confira se a saída fica na cota do coletor.");
var rb = Ja.length;
if (rb) Da.push(rb + " linha" + (rb > 1 ? "s" : "") + " do desenho não " + (rb > 1 ? "viraram" : "virou") + " tubo (veja a lista).");
var sb = null;
if (za.ligar !== false && _() && _()._int) {
var tb = null; try { tb = _()._int.estadoCom(xa, ib); } catch (wb) { tb = null; }
if (tb) { try { sb = va(tb, kb, { avaliarFam: za.avaliarFam, ops: za.ops, tol: za.tolLiga, soExistentes: true }); } catch (wb) { sb = null; Da.push("A ligação aos tubos que já existem não rodou (" + (wb && wb.message ? wb.message : wb) + "): os tubos novos ficam soltos."); } }
if (sb && sb.ok) {
var ub = [];
sb.ops.forEach(function (wb) {
var xb = -1; if (wb.op === "trecho" && kb.indexOf(wb.id) >= 0) ib.forEach(function (yb, zb) { if (yb.op === "trecho" && yb.id === wb.id) xb = zb; });
if (xb >= 0) { ib[xb].p1 = { x: wb.p1.x, y: wb.p1.y, z: wb.p1.z }; ib[xb].p2 = { x: wb.p2.x, y: wb.p2.y, z: wb.p2.z }; } else ub.push(wb);
});
ib = ib.concat(ub); Da = Da.concat(sb.avisos);
ib.forEach(function (wb) { if (wb.op !== "trecho") return; jb.forEach(function (xb) { if (xb.id === wb.id) { xb.a = { x: wb.p1.x, y: wb.p1.z }; xb.b = { x: wb.p2.x, y: wb.p2.z }; } }); });
}
}
var vb = kb.length + (kb.length > 1 ? " tubos" : " tubo") + " (" + i(lb) + " m) de " + Ba.nome.toLowerCase() + " DN " + Ca + ", ligados pelos nós do desenho" + (pb ? " — " + pb.n + (pb.n === 1 ? " conexão" : " conexões") + " na rede" : "") + (sb && sb.ligados.length ? ". " + sb.mensagem : "");
return { ok: true, ops: ib, ids: kb, apagados: [], avisos: Da, naoVirou: Ja, previa: jb, mensagem: vb, motivo: null,
resumo: { trechos: kb.length, comprimento: Math.round(lb * 100) / 100, conexoes: pb ? pb.n + (sb && sb.ok ? sb.ligados.filter(function (wb) { return wb.conexao !== "emenda sem luva"; }).length : 0) : null, esperado: ob, tipos: pb ? pb.tipos : null, declividade: La ? Xa : 0, queda: La ? Math.round(Ya * 1000) / 1000 : 0, cruzamentos: qb, deslocMax: Math.round(Ra * 1000) / 1000, ligacoes: sb ? sb.ligados.length : 0 },
cota: Ga, material: Ea, liga: sb && sb.ok ? { ligados: sb.ligados, recusados: sb.recusados, alterados: sb.alterados } : null };
}
function T(xa, ya, za) {
xa = d(xa); za = e(za, 0.1); var Aa = -1, Ba = Infinity;
xa.forEach(function (La, Ma) {
if (La.curva) return;
var Na = La.x2 - La.x1, Oa = La.y2 - La.y1, Pa = Na * Na + Oa * Oa, Qa = Pa > 0 ? Math.max(0, Math.min(1, ((ya.x - La.x1) * Na + (ya.y - La.y1) * Oa) / Pa)) : 0;
var Ra = z({ x: La.x1 + Qa * Na, y: La.y1 + Qa * Oa }, ya); if (Ra < Ba) { Ba = Ra; Aa = Ma; }
});
if (Aa < 0 || Ba > za) return null;
var Ca = k(xa[Aa].layer), Da = [];
xa.forEach(function (La, Ma) { if (k(La.layer) === Ca && !La.curva) Da.push(Ma); });
var Ea = []; Da.forEach(function (La) { Ea.push({ x: xa[La].x1, y: xa[La].y1 }); Ea.push({ x: xa[La].x2, y: xa[La].y2 }); });
var Fa = y(Ea, l), Ga = Da.map(function (La, Ma) { return Ma; });
function Ha(La) { while (Ga[La] !== La) { Ga[La] = Ga[Ga[La]]; La = Ga[La]; } return La; }
var Ia = {};
Da.forEach(function (La, Ma) { [Fa.id[2 * Ma], Fa.id[2 * Ma + 1]].forEach(function (Na) { if (Ia[Na] != null) { var Oa = Ha(Ma), Pa = Ha(Ia[Na]); if (Oa !== Pa) Ga[Oa] = Pa; } else Ia[Na] = Ma; }); });
Da.forEach(function (La, Ma) {
[[xa[La].x1, xa[La].y1], [xa[La].x2, xa[La].y2]].forEach(function (Na) {
Da.forEach(function (Oa, Pa) {
if (Pa === Ma) return;
var Qa = xa[Oa], Ra = Qa.x2 - Qa.x1, Sa = Qa.y2 - Qa.y1, Ta = Ra * Ra + Sa * Sa; if (!(Ta > 0)) return;
var Ua = ((Na[0] - Qa.x1) * Ra + (Na[1] - Qa.y1) * Sa) / Ta; if (Ua < 0 || Ua > 1) return;
if (z({ x: Qa.x1 + Ua * Ra, y: Qa.y1 + Ua * Sa }, { x: Na[0], y: Na[1] }) <= l) { var Va = Ha(Ma), Wa = Ha(Pa); if (Va !== Wa) Ga[Va] = Wa; }
});
});
});
var Ja = Ha(Da.indexOf(Aa)), Ka = [];
Da.forEach(function (La, Ma) { if (Ha(Ma) === Ja) Ka.push(La); });
return { camada: xa[Aa].layer, indices: Ka, dist: Ba };
}
var U = 0.05;
var V = 0.03;
var W = [35, 55];
var X = 80;
var Y = 0.05;
var Z = 0.5;
function _() { return b("HidEditar", "./hideditar.js"); }
function $(xa) { return JSON.parse(JSON.stringify(xa)); }
function aa(xa, ya) { var za = xa.x - ya.x, Aa = xa.y - ya.y, Ba = xa.z - ya.z; return Math.sqrt(za * za + Aa * Aa + Ba * Ba); }
function ba(xa, ya) { var za = xa.x - ya.x, Aa = xa.z - ya.z; return Math.sqrt(za * za + Aa * Aa); }
function ca(xa, ya, za) {
var Aa = za.x - ya.x, Ba = za.y - ya.y, Ca = za.z - ya.z, Da = Aa * Aa + Ba * Ba + Ca * Ca;
if (Da < 1e-12) return aa(xa, ya);
var Ea = ((xa.x - ya.x) * Aa + (xa.y - ya.y) * Ba + (xa.z - ya.z) * Ca) / Da; Ea = Math.max(0, Math.min(1, Ea));
return aa(xa, { x: ya.x + Aa * Ea, y: ya.y + Ba * Ea, z: ya.z + Ca * Ea });
}
function da(xa, ya, za) {
var Aa = za.x - ya.x, Ba = za.z - ya.z, Ca = Aa * Aa + Ba * Ba; if (Ca < 1e-6) return null;
var Da = ((xa.x - ya.x) * Aa + (xa.z - ya.z) * Ba) / Ca, Ea = Math.max(0, Math.min(1, Da)), Fa = ya.x + Aa * Ea, Ga = ya.z + Ba * Ea;
return { t: Da, d: Math.sqrt((xa.x - Fa) * (xa.x - Fa) + (xa.z - Ga) * (xa.z - Ga)), x: Fa, y: ya.y + (za.y - ya.y) * Ea, z: Ga, L: Math.sqrt(Ca) };
}
function ea(xa) { return d(xa && xa.instalacoes && xa.instalacoes.trechos); }
function fa(xa) { var ya = {}; ea(xa).forEach(function (za) { ya[String(za.id)] = za; }); return ya; }
function ga(xa) { return xa === "p1" ? "p2" : "p1"; }
function ha(xa, ya) { return (xa.SISTEMAS[ya] && xa.SISTEMAS[ya].nome ? xa.SISTEMAS[ya].nome : String(ya)).toLowerCase(); }
function ia(xa, ya) { var za = xa[ya].y - xa[ga(ya)].y; return za > 1e-6 ? "mont" : (za < -1e-6 ? "jus" : null); }
function ja(xa, ya, za, Aa, Ba) {
var Ca = [], Da = xa.TOL, Ea = d(ya.instalacoes && ya.instalacoes.pecas);
ea(ya).forEach(function (Fa) { if (Aa[String(Fa.id)]) return; if (aa(Fa.p1, za) <= Da || aa(Fa.p2, za) <= Da || ca(za, Fa.p1, Fa.p2) <= Da) Ca.push(String(Fa.id)); });
d(Ba).forEach(function (Fa) { if (aa(Fa, za) <= xa.TOL_CONECTOR) Ca.push("conector"); });
Ea.forEach(function (Fa) { var Ga = Fa.hub; if (Ga && ba(za, Ga) <= Ga.r + Da && za.y <= Ga.yTop + Da && za.y >= Ga.yBot - Da) Ca.push("peca:" + Fa.id); });
d(ya.instalacoes && ya.instalacoes.acessorios).forEach(function (Fa) { if ((Fa.a && aa(Fa.a, za) <= Da) || (Fa.b && aa(Fa.b, za) <= Da)) Ca.push("acessorio:" + Fa.id); });
return Ca;
}
function ka(xa, ya, za) {
var Aa = fa(ya), Ba = za.filter(function (Ma) { return Aa[Ma]; }), Ca = {};
Ba.forEach(function (Ma) { Ca[Ma] = Ma; });
function Da(Ma) { while (Ca[Ma] !== Ma) { Ca[Ma] = Ca[Ca[Ma]]; Ma = Ca[Ma]; } return Ma; }
for (var Ea = 0; Ea < Ba.length; Ea++) for (var Fa = Ea + 1; Fa < Ba.length; Fa++) {
var Ga = Aa[Ba[Ea]], Ha = Aa[Ba[Fa]], Ia = false;
[Ga.p1, Ga.p2].forEach(function (Ma) { if (ca(Ma, Ha.p1, Ha.p2) <= xa.TOL) Ia = true; });
[Ha.p1, Ha.p2].forEach(function (Ma) { if (ca(Ma, Ga.p1, Ga.p2) <= xa.TOL) Ia = true; });
if (Ia) { var Ja = Da(Ba[Ea]), Ka = Da(Ba[Fa]); if (Ja !== Ka) Ca[Ja] = Ka; }
}
var La = {}; Ba.forEach(function (Ma) { La[Ma] = Da(Ma); });
return La;
}
function la(xa, ya) { var za = { ok: false, motivo: xa }; if (ya) Object.keys(ya).forEach(function (Aa) { za[Aa] = ya[Aa]; }); return za; }
function ma(xa) { return ba(xa.p1, xa.p2) < 1e-3; }
function na(xa, ya, za) {
if (xa.fixa) return za <= xa.B.TOL + 1e-9;
if (xa.grav) return ya <= Y + 1e-9 && ya >= -(xa.qC + Y) - 1e-9;
return Math.abs(ya) <= V + 1e-9;
}
function oa(xa, ya) {
var za = Infinity, Aa = -Infinity;
ya.forEach(function (Ba) { var Ca = xa[Ba]; if (!Ca) return; [Ca.p1.y, Ca.p2.y].forEach(function (Da) { if (Da < za) za = Da; if (Da > Aa) Aa = Da; }); });
return Aa >= za ? Aa - za : 0;
}
function pa(xa, ya, za, Aa, Ba, Ca, Da) {
var Ea = [];
Aa.forEach(function (Fa) {
var Ga = za[Fa]; if (!Ga) return;
["p1", "p2"].forEach(function (Ha) {
if (Fa === Ca.id && Ha === Ca.lado) return;
ja(xa, ya, Ga[Ha], Ba, Da).forEach(function (Ia) { if (Ea.indexOf(Ia) < 0) Ea.push(Ia); });
});
});
return Ea;
}
function qa(xa, ya, za, Aa, Ba, Ca, Da) {
var Ea = fa(xa), Fa = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
function Ga(Ia) { if (Ia.x < Fa.x0) Fa.x0 = Ia.x; if (Ia.x > Fa.x1) Fa.x1 = Ia.x; if (Ia.y < Fa.y0) Fa.y0 = Ia.y; if (Ia.y > Fa.y1) Fa.y1 = Ia.y; if (Ia.z < Fa.z0) Fa.z0 = Ia.z; if (Ia.z > Fa.z1) Fa.z1 = Ia.z; }
ya.compIds.forEach(function (Ia) { var Ja = Ea[Ia]; if (!Ja) return; [Ja.p1, Ja.p2].forEach(function (Ka) { Ga(Ka); Ga({ x: Ka.x + Ba, y: Ka.y + Ca, z: Ka.z + Da }); }); });
Ga(Aa.p1); Ga(Aa.p2); Ga(za);
var Ha = Z; Fa.x0 -= Ha; Fa.x1 += Ha; Fa.y0 -= Ha; Fa.y1 += Ha; Fa.z0 -= Ha; Fa.z1 += Ha;
return Fa;
}
function ra(xa, ya) {
var za = (xa && xa.instalacoes) || {}, Aa = {};
function Ba(Ga, Ha, Ia) { return Ga >= ya.x0 - Ia && Ga <= ya.x1 + Ia && Ha >= ya.z0 - Ia && Ha <= ya.z1 + Ia; }
var Ca = ea(xa).filter(function (Ga) {
var Ha = Math.max(Ga.p1.x, Ga.p2.x) >= ya.x0 && Math.min(Ga.p1.x, Ga.p2.x) <= ya.x1 && Math.max(Ga.p1.y, Ga.p2.y) >= ya.y0 && Math.min(Ga.p1.y, Ga.p2.y) <= ya.y1 && Math.max(Ga.p1.z, Ga.p2.z) >= ya.z0 && Math.min(Ga.p1.z, Ga.p2.z) <= ya.z1;
if (Ha) Aa[String(Ga.id)] = 1; return Ha;
});
var Da = d(za.pecas).filter(function (Ga) { return !isFinite(e(Ga.x, NaN)) || !isFinite(e(Ga.z, NaN)) || Ba(+Ga.x, +Ga.z, 1.5); });
var Ea = d(za.acessorios).filter(function (Ga) { return Aa[String(Ga.trecho)] || (Ga.novoId != null && Aa[String(Ga.novoId)]) || (Ga.a && Ba(Ga.a.x, Ga.a.z, 1.5)) || (Ga.b && Ba(Ga.b.x, Ga.b.z, 1.5)) || (!Ga.a && !Ga.b && Ga.trecho == null); });
var Fa = d(xa && xa.familias).filter(function (Ga) { return !isFinite(e(Ga.x, NaN)) || !isFinite(e(Ga.z, NaN)) || Ba(+Ga.x, +Ga.z, 3); });
return { instalacoes: { trechos: Ca, pecas: Da, acessorios: Ea }, familias: Fa };
}
function sa(xa, ya) {
var za = {}; ea(ya).concat(d(ya.instalacoes.pecas), d(ya.instalacoes.acessorios)).forEach(function (Ba) { za[String(Ba.id)] = 1; });
var Aa = []; ea(xa).concat(d(xa.instalacoes.pecas), d(xa.instalacoes.acessorios)).forEach(function (Ba) { if (!za[String(Ba.id)]) Aa.push({ id: String(Ba.id) }); });
return Aa;
}
function ta(xa, ya, za, Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = za[Aa], Ha = null, Ia = [];
ea(ya).forEach(function (Ja) {
if (Ja.id === za.id) return;
if (Ba[String(Ja.id)] != null && Ba[String(Ja.id)] === Ba[String(za.id)]) return;
if (Ea && Ca[String(Ja.id)]) return;
if (v[Ja.sistema]) return;
var Ka = [], La = ma(Ja);
if (!La) ["p1", "p2"].forEach(function (Qa) { var Ra = ba(Ja[Qa], Ga); if (Ra <= Da + 1e-9) Ka.push({ kind: 0, x: Ja, lx: Qa, X: { x: Ja[Qa].x, y: Ja[Qa].y, z: Ja[Qa].z }, dh: Ra }); });
if (!Ka.length) {
if (La) {
var Ma = Math.min(Ja.p1.y, Ja.p2.y), Na = Math.max(Ja.p1.y, Ja.p2.y), Oa = ba(Ga, Ja.p1);
if (Oa <= Da + 1e-9 && Ga.y > Ma + xa.TOL && Ga.y < Na - xa.TOL) Ka.push({ kind: 1, x: Ja, J: { x: Ja.p1.x, y: Ga.y, z: Ja.p1.z }, dh: Oa, L: 0, t: null, vert: true });
} else {
var Pa = da(Ga, Ja.p1, Ja.p2);
if (Pa && Pa.d <= Da + 1e-9 && Pa.t > 0 && Pa.t < 1) Ka.push({ kind: 1, x: Ja, J: { x: Pa.x, y: Pa.y, z: Pa.z }, dh: Pa.d, L: Pa.L, t: Pa.t });
}
}
if (!Ka.length) return;
if (Ja.sistema !== za.sistema) { Ia.push({ id: String(Ja.id), sistema: Ja.sistema, d: Ka[0].dh }); return; }
Ka.forEach(function (Qa) {
var Ra = Qa.kind === 0 ? Qa.X : Qa.J; Qa.cabe = !Fa || na(Fa, Ra.y - Ga.y, aa(Ra, Ga));
if (!Ha || (Qa.cabe && !Ha.cabe) || (Qa.cabe === Ha.cabe && (Qa.kind < Ha.kind || (Qa.kind === Ha.kind && Qa.dh < Ha.dh)))) Ha = Qa;
});
});
return { alvo: Ha, difSis: Ia };
}
function ua(xa, ya, za, Aa, Ba) {
var Ca = Ba.B, Da = Ba.E, Ea = !!(Ca.SISTEMAS[ya.sistema] && Ca.SISTEMAS[ya.sistema].gravidade), Fa = ya[za], Ga = ya[ga(za)], Ha = Aa.x;
var Ia = String(Ha.id), Ja = Aa.kind === 0 ? Aa.X : Aa.J, Ka = Ja.x - Fa.x, La = Ja.z - Fa.z, Ma = Ja.y - Fa.y;
var Na = Math.sqrt(Ka * Ka + La * La), Oa = Aa.kind === 1 && ma(Ha);
var Pa = {}; Pa[String(ya.id)] = 1;
var Qa = ja(Ca, xa, Fa, Pa, Ba.cons).filter(function (Yb) { return Yb !== Ia; });
if (Qa.length) return la("a ponta do tubo novo já encosta em outra coisa (" + Qa.join(", ") + ")");
if (ya.continua === za || ya.continua === "ambos") return la("essa ponta do tubo novo é uma espera (o tubo continua fora do modelo)");
if (Aa.kind === 0) {
var Ra = {}; Ra[Ia] = 1; var Sa = Ba.compSet;
var Ta = ja(Ca, xa, Aa.X, Ra, Ba.cons).filter(function (Yb) { return !Sa[Yb]; });
if (Ta.length) return la("a ponta do " + Ia + " já tem outras ligações (" + Ta.join(", ") + ")");
if (Ha.continua === Aa.lx || Ha.continua === "ambos") return la("a ponta do " + Ia + " é uma espera (o tubo continua fora do modelo)");
}
var Ua = !!(Ba.ancorada || Ba.presa);
if (Ua) {
if (aa(Ja, Fa) > Ca.TOL) return la(Ba.ancorada
? "este segundo encontro com o " + Ia + " cai a " + h(aa(Ja, Fa)) + " cm da ponta depois de encaixar o primeiro (o desenho não fecha; o tubo não é entortado para fechar)"
: "o tubo novo já está preso pela outra ponta (" + Ba.presa.join(", ") + ") e não anda: o encontro com o " + Ia + " cai a " + h(aa(Ja, Fa)) + " cm da ponta (só liga com o encaixe de até " + h(Ca.TOL) + " cm; ligue com Ligar A → B)");
Ka = 0; La = 0; Ma = 0;
} else if (!Ea && Math.abs(Ma) > V + 1e-9) {
return la("o tubo novo fica a " + h(Ma) + " cm " + (Ma > 0 ? "abaixo" : "acima") + " do " + Ia + " (só liga na mesma altura; uma diferença assim pede uma subida — ligue com Ligar A → B)");
}
var Va = null;
if (Ea) {
var Wa = ia(ya, za);
if (!Wa) return la("o tubo novo não tem declividade nessa ponta");
if (Aa.kind === 1) {
if (Wa !== "jus") return la("o esgoto novo SAIRIA do meio do " + Ia + " (essa ponta é a de montante do tubo novo; o esgoto só entra no meio de outro por jusante): escolha a saída do outro lado");
var Xa = ba(Fa, Ga); if (!(Xa > 0.05)) return la("o tubo novo é vertical: a junção no meio do " + Ia + " pede o ramal deitado");
if (Oa) {
if (ya.dn > Ha.dn + 0.5) return la("o ramal novo (DN " + ya.dn + ") é mais largo que o " + Ia + " (DN " + Ha.dn + "): no esgoto o diâmetro não diminui a jusante");
} else {
var Ya = (Fa.x - Ga.x) / Xa, Za = (Fa.z - Ga.z) / Xa, _a = Ha.p1.y >= Ha.p2.y ? Ha.p1 : Ha.p2, $a = _a === Ha.p1 ? Ha.p2 : Ha.p1, ab = ba(_a, $a);
if (!(ab > 0.05)) return la("o " + Ia + " é vertical");
var bb = ($a.x - _a.x) / ab, cb = ($a.z - _a.z) / ab, db = Math.acos(Math.max(-1, Math.min(1, Ya * bb + Za * cb))) * 180 / Math.PI;
if (!(db >= W[0] && db <= W[1])) return la("no esgoto o ramal entra no coletor em JUNÇÃO de 45° a favor do escoamento; este chegaria a " + Math.round(db) + "° do sentido do escoamento do " + Ia + (db >= 80 && db <= 100 ? " (um tê a 90°, que a NBR 8160 não aceita no esgoto horizontal)" : db > 100 ? " (contra o fluxo)" : ""));
if (ya.dn > Ha.dn + 0.5) return la("o ramal novo (DN " + ya.dn + ") é mais largo que o " + Ia + " (DN " + Ha.dn + "): no esgoto o diâmetro não diminui a jusante");
Va = ["juncao", "juncao_reducao"];
}
} else {
var eb = ia(Ha, Aa.lx); if (!eb) return la("o " + Ia + " não tem declividade nessa ponta");
var fb = (Wa === "mont" ? 1 : 0) + (eb === "mont" ? 1 : 0);
if (fb === 2) return la("os dois tubos SAIRIAM desse ponto e nenhum chega (o esgoto novo correria em sentido oposto ao do " + Ia + ")");
if (fb === 0) return la("os dois tubos CHEGARIAM nesse ponto e nenhum sai (o esgoto empoçaria): a saída do esgoto novo tem de ser a outra ponta");
var gb = Wa === "jus" ? ya : Ha, hb = Wa === "jus" ? Ha : ya;
if (gb.dn > hb.dn + 0.5) return la("o diâmetro do esgoto não diminui a jusante (DN " + gb.dn + " chegando em DN " + hb.dn + ")");
}
} else if (Aa.kind === 1) {
var ib = ba(Fa, Ga); if (!(ib > 0.05)) return la("o tubo novo é vertical: o tê no meio do " + Ia + " pede o ramal deitado");
var jb = (Fa.x - Ga.x) / ib, kb = (Fa.z - Ga.z) / ib, lb = Oa ? 1 : ba(Ha.p1, Ha.p2), mb = Oa ? 0 : (Ha.p2.x - Ha.p1.x) / lb, nb = Oa ? 0 : (Ha.p2.z - Ha.p1.z) / lb;
var ob = Math.acos(Math.max(-1, Math.min(1, jb * mb + kb * nb))) * 180 / Math.PI, pb = Math.min(ob, 180 - ob);
if (pb < X) return la("na água o ramal liga no meio do tubo em TÊ a 90°; este chegaria a " + Math.round(pb) + "° (os ângulos aceitos são 45° e 90°, e 45° só em mudança de direção)");
Va = ["te", "te_reducao"];
}
if (Ea && !Ua) {
if (Ma > Y + 1e-9) return la("o esgoto novo teria de SUBIR " + h(Ma) + " cm para encaixar no " + Ia + " (o esgoto nunca sobe mais que " + h(Y) + " cm): ligue com Ligar A → B");
if (Ma < -(Ba.qC + Y) - 1e-9) return la("o esgoto novo teria de DESCER " + h(Ma) + " cm para chegar no " + Ia + " (a queda do próprio ramal é " + h(Ba.qC) + " cm, mais " + h(Y) + " cm de folga): é outro pavimento ou a cota do desenho está errada — ligue com Ligar A → B");
}
var qb = fa(xa), rb = [], sb = xa;
if (Math.abs(Ka) + Math.abs(La) + Math.abs(Ma) > 1e-9) {
Ba.compIds.forEach(function (Yb) {
var Zb = qb[Yb], _b = Da._int.opCompleta(Zb, { x: f(Zb.p1.x + Ka), y: g(Zb.p1.y + Ma), z: f(Zb.p1.z + La) }, { x: f(Zb.p2.x + Ka), y: g(Zb.p2.y + Ma), z: f(Zb.p2.z + La) });
rb.push(_b);
});
sb = Da._int.estadoCom(xa, rb); if (!sb) return la("o editor recusaria o tubo novo na posição nova (geometria inválida)");
}
var tb = 1, ub = [Ia], vb = null;
if (Aa.kind === 0) {
var wb = fa(sb)[String(ya.id)], xb = fa(sb)[Ia], yb = xb[Aa.lx];
var zb = { x: wb[ga(za)].x - yb.x, y: wb[ga(za)].y - yb.y, z: wb[ga(za)].z - yb.z }, Oa = { x: xb[ga(Aa.lx)].x - yb.x, y: xb[ga(Aa.lx)].y - yb.y, z: xb[ga(Aa.lx)].z - yb.z };
var Ab = Math.sqrt(zb.x * zb.x + zb.y * zb.y + zb.z * zb.z), Bb = Math.sqrt(Oa.x * Oa.x + Oa.y * Oa.y + Oa.z * Oa.z), Cb = Ab > 0 && Bb > 0 ? (zb.x * Oa.x + zb.y * Oa.y + zb.z * Oa.z) / (Ab * Bb) : 0;
var Db = Math.abs(ya.dn - Ha.dn) <= 0.5 && ya.material === Ha.material && ya.sistema === Ha.sistema;
if (Cb <= -0.9998 && Db) {
var Eb = { op: "instAlterar", id: String(ya.id) }, Fb = { op: "instAlterar", id: Ia };
Eb[za === "p1" ? "partidoIni" : "partidoFim"] = true; Fb[Aa.lx === "p1" ? "partidoIni" : "partidoFim"] = true;
rb.push(Eb, Fb); tb = 0;
}
} else {
var Gb = { instalacoes: { trechos: ea(xa).filter(function (Yb) { return !Ba.compSet[String(Yb.id)]; }), pecas: d(xa.instalacoes.pecas), acessorios: d(xa.instalacoes.acessorios) }, familias: d(xa.familias) };
var Hb = Oa ? { distancia: Math.abs(Ha.p1.y - Ja.y), daPonta: "p1" } : { ponto: { x: Ja.x, z: Ja.z } };
var Ib = Ba.semJanela ? null : qa(xa, Ba, Ja, Ha, Ka, Ma, La), Jb = Ib ? ra(Gb, Ib) : Gb;
var Kb = Da.dividir(Jb, Ia, Hb, { avaliarFam: Ba.aval, ops: Ib ? d(Ba.hist).concat(sa(Gb, Jb)) : Ba.hist });
if (!Kb.ok) return la("não deu para dividir o " + Ia + " ali: " + String(Kb.motivo).replace(/\.$/, ""));
rb = rb.concat(Kb.ops); ub = [Kb.idP1, Kb.idP2];
}
var Lb = Da._int.estadoCom(xa, rb); if (!Lb) return la("o editor recusaria a ligação (geometria inválida)");
var Mb = { instalacoes: { trechos: ea(xa).filter(function (Yb) { return !Ba.compSet[String(Yb.id)]; }), pecas: d(xa.instalacoes.pecas), acessorios: d(xa.instalacoes.acessorios) }, familias: d(xa.familias) };
var Nb = { instalacoes: { trechos: ea(xa).filter(function (Yb) { return Ba.compSet[String(Yb.id)]; }), pecas: [], acessorios: [] }, familias: [] };
var Ob = Ba.semJanela ? null : qa(xa, Ba, Ja, Ha, Ka, Ma, La);
function Pb(Yb) { return Ob ? ra(Yb, Ob) : Yb; }
var Qb = Da._int.contar(Pb(Lb), Ba.aval), Rb;
if (Ua) { var Sb = Da._int.contar(Pb(xa), Ba.aval); Rb = Qb.n - Sb.n;
var Tb = Aa.kind === 1 && d(Sb.R.conexoes).some(function (Yb) { return Yb.juntaDe == null && aa(Yb, Ja) <= (Ca.TOL || 0.02) * 2.5; });
if (Rb !== tb && !(Aa.kind === 0 && Rb === tb - 1) && !(Tb && Rb === 0)) return la("a rede deduziria " + Rb + " conexão(ões) novas no encontro com o " + Ia + " em vez de " + tb + " (nenhuma conexão a mais)"); }
else { var Ub = Da._int.contar(Pb(Mb), Ba.aval), Vb = Da._int.contar(Nb, null); Rb = Qb.n - (Ub.n + Vb.n); if (Rb !== tb) return la("a rede deduziria " + Rb + " conexão(ões) novas no encontro com o " + Ia + " em vez de " + tb + " (nenhuma conexão a mais)"); }
var Wb = tb ? null : "emenda sem luva";
if (tb) {
var Xb = d(Qb.R.conexoes).filter(function (Yb) { return Yb.juntaDe == null && aa(Yb, Ja) <= (Ca.TOL || 0.02) * 2.5; });
if (!Xb.length) return la("a rede não montou conexão nenhuma no encontro com o " + Ia);
Wb = Xb[0].tipo;
if (Va && Va.indexOf(Wb) < 0) return la("a rede deduziria " + String(Wb).replace(/_/g, " ") + " no encontro com o " + Ia + ", e não " + (Ea ? "a junção de 45°" : "o tê"));
}
return { ok: true, W2: Lb, ops: rb, ligado: { tipo: Aa.kind === 0 ? "ponta" : "meio", novo: String(ya.id), lado: za, alvo: Ia, ponto: { x: Ja.x, y: g(Ja.y), z: Ja.z }, conexao: Wb, deslocou: Na, dy: Ma }, alterados: ub };
}
function va(xa, ya, za) {
za = za || {}; var Aa = c(), Ba = _();
var Ca = { ok: true, ops: [], ligados: [], recusados: [], avisos: [], ids: [], alterados: [], estado: xa, mensagem: "" };
if (!Aa || !Ba || !Ba._int) return Ca;
var Da = e(za.tol, U), Ea = d(ya).map(String), Fa = {};
Ea.forEach(function (Ta) { Fa[Ta] = 1; });
var Ga = xa, Ha = [], Ia = [], Ja = [], Ka = [], La = [], Ma = [], Na = {}, Oa = {};
var Pa = ka(Aa, Ga, Ea);
var Qa = []; try { Qa = d(Aa.conectoresDoEstado(Ga, za.avaliarFam)); } catch (Ta) { Qa = []; }
var Ra = [];
Ea.forEach(function (Ta) { if (fa(Ga)[Ta]) { Ra.push({ id: Ta, lado: "p1" }); Ra.push({ id: Ta, lado: "p2" }); } });
Ra.forEach(function (Ta) {
var Ua = fa(Ga), Va = Ua[Ta.id]; if (!Va) return;
if (v[Va.sistema]) return;
var Wa = Ea.some(function (gb) { var hb = Ua[gb]; return hb && gb !== Ta.id && Pa[gb] === Pa[Ta.id] && (aa(hb.p1, Va[Ta.lado]) <= Aa.TOL || aa(hb.p2, Va[Ta.lado]) <= Aa.TOL || ca(Va[Ta.lado], hb.p1, hb.p2) <= Aa.TOL); });
if (Wa) return;
var Xa = Va[Ta.lado], Ya = ea(Ga).some(function (gb) {
var hb = String(gb.id); if (hb === String(Va.id) || gb.sistema !== Va.sistema || (Pa[hb] != null && Pa[hb] === Pa[Ta.id]) || (za.soExistentes && Fa[hb])) return false;
return aa(Xa, gb.p1) <= Aa.TOL + 1e-9 || aa(Xa, gb.p2) <= Aa.TOL + 1e-9;
}) || ja(Aa, Ga, Xa, (function () { var gb = {}; ea(Ga).forEach(function (hb) { gb[String(hb.id)] = 1; }); return gb; })(), Qa).length > 0;
if (Ya) return;
var Za = Ea.filter(function (gb) { return Ua[gb] && Pa[gb] === Pa[Ta.id]; }), _a = {}; Za.forEach(function (gb) { _a[gb] = 1; });
var $a = pa(Aa, Ga, Ua, Za, _a, Ta, Qa), ab = !!Na[Pa[Ta.id]];
var bb = { B: Aa, grav: !!(Aa.SISTEMAS[Va.sistema] && Aa.SISTEMAS[Va.sistema].gravidade), qC: oa(Ua, Za), fixa: ab || $a.length > 0 };
var cb = ta(Aa, Ga, Va, Ta.lado, Pa, Fa, Da, !!za.soExistentes, bb);
cb.difSis.forEach(function (gb) {
var hb = Ta.id + "|" + gb.id; if (Oa[hb]) return; Oa[hb] = 1;
var ib = (Va.sistema === "esgoto" && gb.sistema === "ventilacao") || (Va.sistema === "ventilacao" && gb.sistema === "esgoto");
var jb = "O tubo novo " + Ta.id + " termina a " + h(gb.d) + " cm do " + gb.id + ", que é de " + ha(Aa, gb.sistema) + " (o novo é de " + ha(Aa, Va.sistema) + "): " + (ib ? "ligação de ventilação no esgoto: use Ligar A→B." : "sistemas diferentes não se ligam.");
Ka.push(jb); Ja.push({ novo: Ta.id, lado: Ta.lado, alvo: gb.id, motivo: "sistema diferente (" + ha(Aa, gb.sistema) + " × " + ha(Aa, Va.sistema) + ")" });
});
if (!cb.alvo) return;
var db = { B: Aa, E: Ba, aval: za.avaliarFam, hist: za.ops, compIds: Za, compSet: _a, ancorada: ab, presa: $a.length ? $a : null, qC: bb.qC, semJanela: !!za.semJanela, novosSet: Fa, cons: Qa };
var eb = ua(Ga, Va, Ta.lado, cb.alvo, db);
if (!eb.ok) {
Ja.push({ novo: Ta.id, lado: Ta.lado, alvo: String(cb.alvo.x.id), motivo: eb.motivo });
Ka.push("Não liguei o tubo novo " + Ta.id + " ao " + cb.alvo.x.id + ": " + eb.motivo.replace(/\.$/, "") + ".");
return;
}
Ga = eb.W2; Ha = Ha.concat(eb.ops); Ia.push(eb.ligado); Na[Pa[Ta.id]] = true;
Za.forEach(function (gb) { if (La.indexOf(gb) < 0) La.push(gb); });
eb.alterados.forEach(function (gb) { if (Ma.indexOf(gb) < 0) Ma.push(gb); });
var fb = eb.ligado;
if (fb.deslocou > 0.01) Ka.push("O tubo novo andou " + h(fb.deslocou) + " cm (inteiro, sem entortar) para encaixar no " + fb.alvo + ".");
if (Math.abs(fb.dy) > 0.01 && Aa.SISTEMAS[Va.sistema] && Aa.SISTEMAS[Va.sistema].gravidade) Ka.push("A cota do " + ha(Aa, Va.sistema) + " novo acompanhou a do " + fb.alvo + ": " + h(fb.dy) + " cm " + (fb.dy > 0 ? "mais alta" : "mais baixa") + " que a pedida (o escoamento manda).");
});
var Sa = Ia.length ? "Ligou " + Ia.length + (Ia.length === 1 ? " ponta" : " pontas") + " no que já existia: " + Ia.map(function (Ta) { return Ta.novo + " → " + Ta.alvo + " (" + (Ta.tipo === "meio" ? "no meio, " : "") + String(Ta.conexao).replace(/_/g, " ") + ")"; }).join("; ") : "";
return { ok: true, ops: Ha, ligados: Ia, recusados: Ja, avisos: Ka, ids: La, alterados: Ma, estado: Ga, mensagem: Sa };
}
var wa = {
VERSAO: 2, camadas: x, criar: S, caixasDoEstado: R, polilinhaEm: T, ligarPontas: va, TOL_LIGA: U, TOL_COTA_AGUA: V,
JUNTA: l, MIN_SEG: m, TOL_ANG: n,
_int: { montar: E, endireitar: H, componentes: K, fundirColineares: N, redeDe: Q, agrupar: y, filtrar: D }
};
a.HidCadTubo = wa;
if (typeof module !== "undefined" && module.exports) module.exports = wa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
