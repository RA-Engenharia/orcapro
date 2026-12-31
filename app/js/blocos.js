/*RA:2666cffa7b8c9728c14291bec2bb6eb5:5fd63e41e3cabce42ed092bec1ed240c*/
(function (a) {
"use strict";
function b(r) {
if (r == null) return 0;
if (typeof r === "number") return isFinite(r) ? r : 0;
var s = String(r).trim();
if (s.indexOf(",") >= 0) s = s.replace(/\./g, "").replace(",", ".");
return parseFloat(s) || 0;
}
function c(r) { return Math.round(b(r) * 1000) / 1000; }
function d(r) { return Math.round(b(r) * 10000) / 10000; }
var e = 0.010;
var f = 0.20;
var g = {
"29": {
id: "29", rotulo: "Família 29 (módulo 15 cm)",
modulo: 0.15, larguras: [0.14],
nota: "Módulo do comprimento igual ao da largura (15 cm): os encontros em L fecham sozinhos, alternando as fiadas.",
pecas: [
{ id: "29-inteiro", nome: "Bloco inteiro", papel: "inteiro", l: 0.14, a: 0.19, c: 0.29, peso: 11.79 },
{ id: "29-meio", nome: "Meio bloco", papel: "meio", l: 0.14, a: 0.19, c: 0.14, peso: 5.28 },
{ id: "29-amarr-t", nome: "Bloco e meio (T)", papel: "amarracao-t", l: 0.14, a: 0.19, c: 0.44, peso: 14.90 },
{ id: "29-can-u", nome: "Canaleta U inteira", papel: "canaleta-u", l: 0.14, a: 0.19, c: 0.29, peso: 8.90 },
{ id: "29-can-u-meia",nome: "Meia canaleta U", papel: "canaleta-u", l: 0.14, a: 0.19, c: 0.14, peso: 4.61 },
{ id: "29-can-j", nome: "Canaleta J inteira", papel: "canaleta-j", l: 0.14, a: 0.19, c: 0.29, peso: 8.51 },
{ id: "29-can-j-meia",nome: "Canaleta J curta", papel: "canaleta-j", l: 0.14, a: 0.19, c: 0.14, peso: 5.18 },
{ id: "29-comp-9", nome: "Compensador 1/4", papel: "compensador", l: 0.14, a: 0.19, c: 0.09, peso: 3.40 },
{ id: "29-comp-4", nome: "Compensador 1/8", papel: "compensador", l: 0.14, a: 0.19, c: 0.04, peso: null },
{ id: "29-meia-alt", nome: "Bloco de meia altura", papel: "meia-altura", l: 0.14, a: 0.09, c: 0.29, peso: null }
]
},
"39-14": {
id: "39-14", rotulo: "Família 39 · largura 14 (módulo 20 cm)",
modulo: 0.20, larguras: [0.14],
nota: "Módulo do comprimento (20 cm) diferente do da largura (15 cm) — por isso precisa dos blocos de amarração 34 (canto) e 54 (T).",
pecas: [
{ id: "39-inteiro", nome: "Bloco inteiro", papel: "inteiro", l: 0.14, a: 0.19, c: 0.39, peso: 13.27 },
{ id: "39-meio", nome: "Meio bloco", papel: "meio", l: 0.14, a: 0.19, c: 0.19, peso: 7.33 },
{ id: "39-amarr-l", nome: "Amarração L (canto)", papel: "amarracao-l", l: 0.14, a: 0.19, c: 0.34, peso: 12.23 },
{ id: "39-amarr-t", nome: "Amarração T", papel: "amarracao-t", l: 0.14, a: 0.19, c: 0.54, peso: 16.27 },
{ id: "39-can-u", nome: "Canaleta U inteira", papel: "canaleta-u", l: 0.14, a: 0.19, c: 0.39, peso: 13.27 },
{ id: "39-can-u-meia", nome: "Meia canaleta U", papel: "canaleta-u", l: 0.14, a: 0.19, c: 0.19, peso: 6.82 },
{ id: "39-can-j", nome: "Canaleta J", papel: "canaleta-j", l: 0.14, a: 0.19, c: 0.39, peso: 10.69 },
{ id: "39-can-comp", nome: "Canaleta compensadora", papel: "meia-altura", l: 0.14, a: 0.11, c: 0.19, peso: 4.23 },
{ id: "39-comp-9", nome: "Compensador 1/4", papel: "compensador", l: 0.14, a: 0.19, c: 0.09, peso: 3.40 },
{ id: "39-comp-4", nome: "Compensador 1/8", papel: "compensador", l: 0.14, a: 0.19, c: 0.04, peso: null },
{ id: "39-meia-alt", nome: "Bloco de meia altura", papel: "meia-altura", l: 0.14, a: 0.09, c: 0.39, peso: null }
]
},
"39-19": {
id: "39-19", rotulo: "Família 39 · largura 19 (módulo 20 cm)",
modulo: 0.20, larguras: [0.19],
nota: "Aqui o módulo da largura (20 cm) coincide com o do comprimento — não precisa de bloco especial de amarração.",
pecas: [
{ id: "39x19-inteiro", nome: "Bloco inteiro", papel: "inteiro", l: 0.19, a: 0.19, c: 0.39, peso: 16.0 },
{ id: "39x19-meio", nome: "Meio bloco", papel: "meio", l: 0.19, a: 0.19, c: 0.19, peso: 7.0 },
{ id: "39x19-can-u", nome: "Canaleta U inteira", papel: "canaleta-u", l: 0.19, a: 0.19, c: 0.39, peso: 16.0 },
{ id: "39x19-can-u-meia",nome: "Meia canaleta U", papel: "canaleta-u", l: 0.19, a: 0.19, c: 0.19, peso: 7.5 },
{ id: "39x19-comp-9", nome: "Compensador 1/4", papel: "compensador", l: 0.19, a: 0.19, c: 0.09, peso: 4.44 },
{ id: "39x19-comp-4", nome: "Compensador 1/8", papel: "compensador", l: 0.19, a: 0.19, c: 0.04, peso: 3.48 }
]
}
};
var h = "2026-07";
var i = 2200;
function j(r, s, t) { return Math.round(r * s * t * i * 100) / 100; }
var k = {
"29-inteiro": { kg: 10.00, fabricante: "JB", metodo: "publicado", confianca: "media",
pesoMin: 9.00, pesoMax: 11.00, n: 3,
nota: "Original 11,79 descartado: o meio-bloco dela sai a 1418 kg/m3 contra 1528 do inteiro dela — meio menos denso que o inteiro e impossivel, porque a metade tem mais septo por volume. Sobraram Pavibloco 9,00 / JB 10,00 / ArtBlocos 11,00.",
confere: "o modelo geométrico calibrado na família 39 devolve 10,01 kg" },
"29-meio": { kg: 5.28, fabricante: "Original", metodo: "publicado", confianca: "alta",
pesoMin: 5.00, pesoMax: 5.30, n: 3 },
"29-amarr-t": { kg: 14.90, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 13.50, pesoMax: 14.90, n: 2 },
"29-can-u": { kg: 8.90, fabricante: "Original", metodo: "publicado", confianca: "alta",
pesoMin: 8.00, pesoMax: 8.90, n: 2, confere: "modelo geométrico devolve 8,86 kg" },
"29-can-u-meia": { kg: 4.61, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 4.61, pesoMax: 4.61, n: 1, nota: "fonte única" },
"29-can-j": { kg: 8.51, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 7.40, pesoMax: 8.51, n: 2 },
"29-can-j-meia": { kg: null, fabricante: "", metodo: "sem-fonte", confianca: "nenhuma", n: 0,
nota: "os 5,18 kg que estavam aqui são da canaleta J de 19 cm; esta peça tem 14 cm. Dimensão diferente não é aproximação." },
"29-comp-9": { kg: 3.40, fabricante: "JB|Original", metodo: "publicado", confianca: "alta",
pesoMin: 3.40, pesoMax: 3.40, n: 2,
nota: "Pavibloco 1,90 descartado: implicaria parede de 10,9 mm, menos da metade do mínimo de 25 mm da NBR 6136-1:2026 (Tabela 4, 140 × 290)." },
"29-comp-4": { kg: j(0.14, 0.19, 0.04), fabricante: "", metodo: "geometrico-macico", confianca: "media",
formula: "0,14 x 0,19 x 0,04 x 2200 kg/m3 — peça maciça: 4 cm não comportam vazio com parede de 25 mm" },
"29-meia-alt": { kg: null, fabricante: "", metodo: "sem-fonte", confianca: "nenhuma", n: 0,
nota: "nenhum fabricante do levantamento publica o bloco de meia altura" },
"39-inteiro": { kg: 12.476, fabricante: "Tatu", metodo: "publicado", confianca: "alta",
pesoMin: 11.90, pesoMax: 14.00, n: 6, catalogoRef: "linha estrutural 4,5 MPa" },
"39-meio": { kg: 7.00, fabricante: "JB", metodo: "publicado", confianca: "media",
pesoMin: 7.00, pesoMax: 7.33, n: 2,
nota: "Pavibloco 5,40 descartado: implicaria parede de 22,7 mm, abaixo do mínimo de 25 mm." },
"39-amarr-l": { kg: 12.23, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 10.30, pesoMax: 12.23, n: 2,
nota: "é a peça que mais se afasta do modelo geométrico — primeira a conferir numa balança" },
"39-amarr-t": { kg: 17.00, fabricante: "JB", metodo: "publicado", confianca: "alta",
pesoMin: 16.27, pesoMax: 17.00, n: 2, confere: "modelo geométrico devolve 17,07 kg" },
"39-can-u": { kg: 10.90, fabricante: "Pavibloco", metodo: "publicado", confianca: "media",
pesoMin: 10.90, pesoMax: 10.90, n: 1,
nota: "os descartados pesavam o mesmo que o bloco cheio; canaleta é bloco com o septo rebaixado, tem que ser mais leve." },
"39-can-u-meia": { kg: 6.82, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 6.82, pesoMax: 7.50, n: 2 },
"39-can-j": { kg: 10.69, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 10.69, pesoMax: 10.69, n: 1, nota: "fonte única" },
"39-can-comp": { kg: 4.23, fabricante: "", metodo: "herdado-v1", confianca: "baixa", n: 0,
nota: "veio da primeira versão e não achei fonte para reconferir. A geometria não recusa. Fica com pendência em vez de virar nulo — nulo sumiria da soma em silêncio." },
"39-comp-9": { kg: 3.40, fabricante: "JB|Original", metodo: "publicado", confianca: "alta",
pesoMin: 3.40, pesoMax: 3.40, n: 2 },
"39-comp-4": { kg: j(0.14, 0.19, 0.04), fabricante: "", metodo: "geometrico-macico", confianca: "media",
formula: "0,14 x 0,19 x 0,04 x 2200 kg/m3 — peça maciça" },
"39-meia-alt": { kg: null, fabricante: "", metodo: "sem-fonte", confianca: "nenhuma", n: 0,
nota: "nenhum fabricante do levantamento publica o bloco de meia altura" },
"39x19-inteiro": { kg: 16.00, fabricante: "Pavibloco|JB", metodo: "publicado", confianca: "alta",
pesoMin: 15.90, pesoMax: 17.97, n: 4 },
"39x19-meio": { kg: 7.80, fabricante: "Pavibloco", metodo: "publicado", confianca: "media",
pesoMin: 7.72, pesoMax: 7.80, n: 2,
nota: "JB 7,00 e ArtBlocos 7,50 descartados: seriam menos densos que o inteiro dos próprios fabricantes, e a metade tem mais septo por volume — é impossível." },
"39x19-can-u": { kg: 15.63, fabricante: "Original", metodo: "publicado", confianca: "media",
pesoMin: 13.00, pesoMax: 15.63, n: 2,
nota: "razão 0,98 contra o bloco inteiro é alta para uma canaleta — segunda peça a conferir numa balança" },
"39x19-can-u-meia": { kg: 7.50, fabricante: "JB", metodo: "publicado", confianca: "media",
pesoMin: 7.50, pesoMax: 7.50, n: 1,
nota: "8,56 descartado: ficaria mais pesado que o meio-bloco, e meia canaleta perde o septo." },
"39x19-comp-9": { kg: 4.44, fabricante: "JB", metodo: "publicado", confianca: "media",
pesoMin: 4.44, pesoMax: 4.44, n: 1, nota: "fonte única" },
"39x19-comp-4": { kg: j(0.19, 0.19, 0.04), fabricante: "", metodo: "geometrico-macico", confianca: "media",
formula: "0,19 x 0,19 x 0,04 x 2200 kg/m3 — peça maciça",
nota: "os 3,48 kg herdados são fisicamente impossíveis: exigiriam concreto de 2410 kg/m3, acima do vibro-prensado." }
};
var l = (function () {
var r = {};
for (var s in k) if (Object.prototype.hasOwnProperty.call(k, s)) r[s] = k[s].kg;
return r;
})();
var m = (function () {
var r = {};
for (var s in k) {
if (!Object.prototype.hasOwnProperty.call(k, s)) continue;
var t = k[s];
r[s] = { metodo: t.metodo, fabricante: t.fabricante, confianca: t.confianca };
}
return r;
})();
var n = (function () {
var r = [], s = {};
for (var t in g) {
if (!Object.prototype.hasOwnProperty.call(g, t)) continue;
g[t].pecas.forEach(function (v) {
s[v.id] = 1;
if (!Object.prototype.hasOwnProperty.call(k, v.id)) { r.push("peça " + v.id + " não tem entrada em PESOS_REF"); return; }
v.peso = k[v.id].kg;
});
}
for (var u in k) if (Object.prototype.hasOwnProperty.call(k, u) && !s[u]) r.push("PESOS_REF tem " + u + ", que não é peça de nenhuma família");
return r;
})();
var o = {
A: { id: "A", fbkMin: 8.0, uso: "Estrutural, acima ou abaixo do nível do solo", limitePav: null },
B: { id: "B", fbkMin: 4.0, uso: "Estrutural, apenas acima do nível do solo", limitePav: null },
C: { id: "C", fbkMin: 3.0, uso: "Com ou sem função estrutural", limitePav: { 0.065: 0, 0.09: 1, 0.115: 2, 0.14: 5, 0.19: 5 } }
};
var p = [
{ codigo: "89470", familia: "39-14", tecnica: "colher", fbk: 4.5, traco: "1:2:9", m3porM2: 0.0168, pedreiroH: 0.62, serventeH: 0.62 },
{ codigo: "89453", familia: "39-14", tecnica: "palheta", fbk: 4.5, traco: "1:2:9", m3porM2: 0.0113, pedreiroH: 0.45, serventeH: 0.45 },
{ codigo: "89478", familia: "29", tecnica: "colher", fbk: 4.5, traco: "1:2:9", m3porM2: 0.0187, pedreiroH: 1.05, serventeH: 1.05 },
{ codigo: "89464", familia: "29", tecnica: "palheta", fbk: 14.0, traco: "1:0,5:4,5", m3porM2: 0.0125, pedreiroH: 0.80, serventeH: 0.80 }
];
var q = {
JUNTA_PADRAO: e,
ALT_FIADA: f,
FAMILIAS: g,
CLASSES: o,
ARGAMASSA_SINAPI: p,
JUNTA_MIN: 0.007,
JUNTA_MAX: 0.013,
familias: function () {
var r = [];
for (var s in g) r.push({ id: s, rotulo: g[s].rotulo, modulo: g[s].modulo, nota: g[s].nota });
return r;
},
familia: function (r) { return g[String(r)] || null; },
pecas: function (r) {
var s = this.familia(r);
return s ? s.pecas.slice() : [];
},
peca: function (r, s) {
var t = this.familia(r);
if (!t) return null;
for (var u = 0; u < t.pecas.length; u++) if (t.pecas[u].papel === s) return t.pecas[u];
return null;
},
pecaPorId: function (r) {
for (var s in g) {
var t = g[s].pecas;
for (var u = 0; u < t.length; u++) if (t[u].id === r) return t[u];
}
return null;
},
lerDimensao: function (r) {
var s = String(r == null ? "" : r).replace(/,/g, ".").match(/(\d+(?:\.\d+)?)\s*[xX×]\s*(\d+(?:\.\d+)?)\s*[xX×]\s*(\d+(?:\.\d+)?)/);
if (!s) return { ok: false, erro: "Escreva no formato largura x altura x comprimento, por exemplo 14x19x39." };
var t = b(s[1]) / 100, u = b(s[2]) / 100, v = b(s[3]) / 100;
if (t < 0.08) {
return {
ok: false, l: t, a: u, c: v,
erro: "Não existe bloco com " + Math.round(t * 100) + " cm de largura. A ordem é largura x altura x comprimento — o compensador encurta o COMPRIMENTO.",
sugestao: "14x19x" + (s[1].length < 2 ? "0" + s[1] : s[1])
};
}
return { ok: true, l: c(t), a: c(u), c: c(v) };
},
blocosPorM2: function (r, s) {
var t = this.familia(r); if (!t) return 0;
var u = this.peca(r, "inteiro"); if (!u) return 0;
var v = s != null ? b(s) : e;
var w = u.c + v, x = u.a + v;
if (!(w > 0) || !(x > 0)) return 0;
return d(1 / (w * x));
},
fiadas: function (r, s) {
var t = s != null ? b(s) : e;
var u = b(r);
if (!(u > 0)) return 0;
return Math.ceil(d(u / (0.19 + t)) - 1e-6);
},
pecaDeEncontro: function (r, s) {
var t = this.familia(r);
if (!t) return { ok: false, motivo: "Família desconhecida." };
var u = String(s || "").toUpperCase();
if (r === "39-19") {
return { ok: true, peca: null, nota: "Nesta família o módulo da largura é igual ao do comprimento — o encontro fecha com o próprio bloco inteiro, alternando as fiadas." };
}
if (r === "29") {
if (u === "T") { var v = this.peca("29", "amarracao-t"); return { ok: true, peca: v, nota: "Bloco e meio (14x19x44) na fiada que atravessa." }; }
if (u === "L") return { ok: true, peca: null, nota: "Na família 29 o canto fecha com o próprio inteiro, alternando as fiadas." };
}
if (r === "39-14") {
if (u === "T") { var w = this.peca("39-14", "amarracao-t"); return { ok: true, peca: w, nota: "Bloco de amarração 14x19x54 na fiada que atravessa." }; }
if (u === "L") { var x = this.peca("39-14", "amarracao-l"); return { ok: true, peca: x, nota: "Bloco de amarração 14x19x34 no canto." }; }
}
if (u === "X") return { ok: true, peca: null, nota: "Encontro em cruz: alterne a direção que atravessa a cada fiada." };
return { ok: false, motivo: "Tipo de encontro deve ser L, T ou X." };
},
modularFiada: function (r, s, t) {
t = t || {};
var u = this.familia(s);
var v = this.peca(s, "inteiro");
if (!u || !v) return { ok: false, motivo: "Família desconhecida." };
var w = b(r);
if (!(w > 0)) return { ok: false, motivo: "Comprimento precisa ser maior que zero." };
var x = t.junta != null ? b(t.junta) : e;
var y = t.juntaMin != null ? b(t.juntaMin) : this.JUNTA_MIN;
var z = t.juntaMax != null ? b(t.juntaMax) : this.JUNTA_MAX;
var A = t.tolerancia != null ? b(t.tolerancia) : 0.002;
var B = t.ajustarJunta !== false;
var C = t.bordas != null ? Math.max(0, Math.min(2, Math.round(b(t.bordas)))) : 1;
var D = v.c;
function E(P) { return Math.max(0, P - 1) + C; }
var F = Math.floor((w + x * (1 - C)) / (D + x) + 1e-9);
if (F < 1) {
return this._fiadaSoComplemento(w, s, x, A, C);
}
var G = F * D + E(F) * x;
var H = d(w - G);
if (Math.abs(H) <= A) {
return this._fiada(s, [{ peca: v, qtd: F }], x, w, 0, "Fecha exato com bloco inteiro.", C);
}
if (B) {
var I = E(F);
if (I > 0) {
var J = (w - F * D) / I;
if (J >= y && J <= z) {
return this._fiada(s, [{ peca: v, qtd: F }], J, w, 0,
"Junta ajustada para " + (Math.round(J * 1000)) + " mm — fecha sem peça de compensação.", C);
}
}
var K = F + 1, L = E(K);
if (L > 0) {
var M = (w - K * D) / L;
if (M >= y && M <= z) {
return this._fiada(s, [{ peca: v, qtd: K }], M, w, 0,
"Cabe mais um bloco fechando a junta para " + (Math.round(M * 1000)) + " mm — sem peça de compensação.", C);
}
}
}
var N = this._melhorComplemento(H, s, x, A);
if (N.pecas.length) {
var O = [{ peca: v, qtd: F }].concat(N.pecas);
return this._fiada(s, O, x, w, N.sobra,
N.sobra > A
? "Completado com peça, mas ainda sobram " + Math.round(N.sobra * 1000) + " mm — vai precisar de corte."
: "Completado com peça de compensação.", C);
}
return this._fiada(s, [{ peca: v, qtd: F }], x, w, H,
"Sobram " + Math.round(H * 1000) + " mm. Ajuste o comprimento da parede para um múltiplo de " +
Math.round(u.modulo * 100) + " cm, ou aceite o corte.", C);
},
_fiadaSoComplemento: function (r, s, t, u, v) {
var w = this._melhorComplemento(r, s, t, u);
if (!w.pecas.length) return { ok: false, motivo: "Parede curta demais para qualquer peça desta família." };
return this._fiada(s, w.pecas, t, r, w.sobra, "Parede curta: resolvida só com peça de compensação.", v);
},
_melhorComplemento: function (r, s, t, u) {
var v = this.familia(s);
var w = [];
v.pecas.forEach(function (D) {
if (D.papel === "meio" || D.papel === "compensador") w.push(D);
});
w.sort(function (D, E) { return E.c - D.c; });
var x = { pecas: [], sobra: r };
for (var y = 0; y < w.length; y++) {
var z = d(r - (t + w[y].c));
if (Math.abs(z) <= u) return { pecas: [{ peca: w[y], qtd: 1 }], sobra: 0 };
if (z > 0 && z < x.sobra) x = { pecas: [{ peca: w[y], qtd: 1 }], sobra: z };
}
for (var A = 0; A < w.length; A++) {
for (var B = A; B < w.length; B++) {
var C = d(r - (t + w[A].c) - (t + w[B].c));
if (Math.abs(C) <= u) {
return A === B
? { pecas: [{ peca: w[A], qtd: 2 }], sobra: 0 }
: { pecas: [{ peca: w[A], qtd: 1 }, { peca: w[B], qtd: 1 }], sobra: 0 };
}
if (C > 0 && C < x.sobra) {
x = A === B
? { pecas: [{ peca: w[A], qtd: 2 }], sobra: C }
: { pecas: [{ peca: w[A], qtd: 1 }, { peca: w[B], qtd: 1 }], sobra: C };
}
}
}
return x;
},
_fiada: function (r, s, t, u, v, w, x) {
var y = x != null ? x : 1;
var z = this;
var A = 0, B = 0, C = 0, D = 0, E = [];
s.forEach(function (G) {
A += G.qtd;
B += G.qtd * G.peca.c;
var H = z.pesoDe(G.peca.id);
if (H == null) { D += G.qtd; if (E.indexOf(G.peca.id) < 0) E.push(G.peca.id); }
else C += G.qtd * H;
});
var F = Math.max(0, A - 1) + y;
return {
ok: true, familia: r, comprimento: d(u),
junta: d(t), juntaAjustada: Math.abs(t - e) > 1e-9,
bordas: y, nJuntas: F,
pecas: s.map(function (G) {
var H = z.origemDoPeso(G.peca.id);
return { id: G.peca.id, nome: G.peca.nome, papel: G.peca.papel,
comprimento: G.peca.c, qtd: G.qtd, peso: z.pesoDe(G.peca.id),
origem: H.fonte, selo: H.rotulo, fabricante: H.fabricante,
confianca: H.confianca, faixa: H.faixa, formula: H.formula };
}),
nPecas: A, sobra: d(Math.max(0, v)), fecha: d(v) <= 0.002,
peso: c(C), pecasSemPeso: D, pecasSemPesoIds: E,
ocupado: d(B + F * t),
nota: w
};
},
modularParede: function (r, s, t, u) {
u = u || {};
var v = this.familia(t);
if (!v) return { ok: false, motivo: "Família desconhecida." };
var w = u.junta != null ? b(u.junta) : e;
var x = this.fiadas(s, w);
if (!(x > 0)) return { ok: false, motivo: "Altura precisa ser maior que zero." };
var y = this.modularFiada(r, t, u);
if (!y.ok) return y;
var z = this.peca(t, "meio");
var A = y;
if (z) {
var B = d(b(r) - z.c - w);
if (B > 0) {
var C = this.modularFiada(B, t, u);
if (C.ok) {
var D = [];
var E = [{ peca: z, qtd: 1 }].concat(C.pecas.map(function (Q) {
var R = q.pecaPorId(Q.id);
if (!R) { D.push(Q.id); R = z; }
return { peca: R, qtd: Q.qtd };
}));
A = this._fiada(t, E, C.junta, b(r), C.sobra, "Fiada par: começa com meio bloco para amarrar.");
if (D.length) A.pecasPerdidas = D;
}
}
}
var F = Math.ceil(x / 2), G = x - F;
var H = {}, I = 0, J = 0, K = [], L = 0;
var M = [], N = [];
function O(Q, R) {
Q.pecas.forEach(function (S) {
if (!H[S.id]) H[S.id] = { id: S.id, nome: S.nome, papel: S.papel, qtd: 0, peso: S.peso,
origem: S.origem, selo: S.selo, fabricante: S.fabricante, confianca: S.confianca,
faixa: S.faixa, formula: S.formula };
H[S.id].qtd += S.qtd * R;
if (S.peso == null) {
J += S.qtd * R;
if (K.indexOf(S.id) < 0) K.push(S.id);
} else {
var T = S.qtd * R * S.peso;
I += T;
if (S.origem === "informado") L += T;
if (S.origem === "geometrico-macico" && N.indexOf(S.id) < 0) N.push(S.id);
if (S.fabricante) String(S.fabricante).split("|").forEach(function (U) {
U = U.trim();
if (U && M.indexOf(U) < 0) M.push(U);
});
}
});
}
O(y, F); O(A, G);
var E = [];
for (var P in H) E.push(H[P]);
E.sort(function (Q, R) { return R.qtd - Q.qtd; });
return {
ok: true, familia: t, familiaRotulo: v.rotulo,
comprimento: d(b(r)), altura: d(b(s)),
area: d(b(r) * b(s)),
junta: d(w), nFiadas: x, alturaReal: d(x * (0.19 + w)),
fiadaImpar: y, fiadaPar: A,
pecas: E, nPecas: E.reduce(function (Q, R) { return Q + R.qtd; }, 0),
peso: c(I), pecasSemPeso: J, pecasSemPesoIds: K,
pesosVersao: h,
pesoDoUsuarioPct: I > 0 ? Math.round(L / I * 100) : 0,
pecasCalculadas: N,
fabricantes: M,
parcial: J > 0,
escopoDoPeso: "só os blocos das fiadas — não inclui canaleta, verga, cinta, amarração nem a argamassa de assentamento",
fecha: y.fecha && A.fecha,
avisos: this._avisosParede(y, A, v, b(r))
};
},
_avisosParede: function (r, s, t, u) {
var v = [];
if (!r.fecha) v.push("A fiada ímpar não fecha: sobram " + Math.round(r.sobra * 1000) + " mm.");
if (!s.fecha) v.push("A fiada par não fecha: sobram " + Math.round(s.sobra * 1000) + " mm.");
if (r.juntaAjustada) v.push("Junta ajustada para " + Math.round(r.junta * 1000) + " mm — confira se a execução aceita.");
var w = u / t.modulo;
if (Math.abs(w - Math.round(w)) > 0.02) {
v.push("O comprimento não é múltiplo de " + Math.round(t.modulo * 100) + " cm. O múltiplo mais próximo é " +
(Math.round(w) * t.modulo).toFixed(2) + " m.");
}
if (r.pecasSemPeso || s.pecasSemPeso) v.push("Há peças sem peso de catálogo — informe o peso do seu fornecedor para o cálculo de carga.");
return v;
},
argamassaAssentamento: function (r, s, t) {
t = t || {};
var u = t.modo || "orcamento";
var v = b(r);
if (!(v > 0)) return { ok: false, motivo: "Área precisa ser maior que zero." };
if (u === "orcamento") {
var w = t.tecnica || "colher";
var x = null;
for (var y = 0; y < p.length; y++) {
var z = p[y];
if (z.familia === s && z.tecnica === w) { x = z; break; }
}
if (!x) {
return { ok: false, motivo: "Não há coeficiente SINAPI para " + s + " com " + w + ". Use o modo geométrico ou informe o consumo." };
}
return {
ok: true, modo: "orcamento", fonte: "SINAPI " + x.codigo, tecnica: w, traco: x.traco,
m3porM2: x.m3porM2, volume: d(v * x.m3porM2),
pedreiroH: c(v * x.pedreiroH), serventeH: c(v * x.serventeH),
nota: "Coeficiente da base SINAPI — já inclui perdas. Não aplique perda por cima."
};
}
var A = this.familia(s), B = this.peca(s, "inteiro");
if (!A || !B) return { ok: false, motivo: "Família desconhecida." };
var C = t.junta != null ? b(t.junta) : e;
var D = B.c + C, E = B.a + C;
var F = t.cordaoDuplo
? (t.larguraSepto != null ? b(t.larguraSepto) * 2 : (B.l >= 0.19 ? 0.064 : 0.050))
: B.l;
var G = (1 / E + 1 / D) * C * F;
return {
ok: true, modo: "geometrico", fonte: "geometria da junta",
m3porM2: d(G), volume: d(v * G), junta: C, larguraEfetiva: c(F),
nota: t.cordaoDuplo ? "Cordão duplo, sobre os septos." : "Junta cheia, em toda a largura.",
aviso: "Cálculo geométrico, SEM perda. Para a planilha, use o modo orçamento."
};
},
validarClasse: function (r, s, t, u, v) {
var w = o[String(r || "").toUpperCase()];
if (!w) return { ok: false, motivo: "Classe deve ser A, B ou C." };
if (v && w.id !== "A") {
return { ok: false, motivo: "Abaixo do nível do solo a NBR 6136-1:2026 (Tabela 1) só permite a Classe A." };
}
if (w.id === "B" && v) return { ok: false, motivo: "Classe B só é permitida acima do nível do solo." };
if (w.id === "C" && u) {
var x = w.limitePav[b(s)];
if (x == null) return { ok: true, aviso: "Largura fora da tabela de limite da Classe C — confira a norma." };
var y = (Math.round(b(s) * 1000) / 10).toString().replace(".", ",");
if (x === 0) return { ok: false, motivo: "Classe C com " + y + " cm só serve SEM função estrutural (NBR 6136-1:2026, Tabela 6)." };
if (b(t) > x) {
return { ok: false, motivo: "Classe C com " + y + " cm suporta no máximo " + x + " pavimento(s) com função estrutural (NBR 6136-1:2026, Tabela 6)." };
}
}
return { ok: true, motivo: "" };
},
PESOS_REF: k,
PESOS_REF_VERSAO: h,
PESO_PADRAO: l,
Y_CONCRETO: i,
dessincronizados: function () { return n.slice(); },
pesoDe: function (r) {
var s = String(r);
var t = k[s];
return t ? t.kg : null;
},
origemDoPeso: function (r) {
var s = String(r), t = k[s];
if (!t) return { fonte: "desconhecida", rotulo: "peça fora do catálogo" };
var u = { "publicado": "REFERÊNCIA", "geometrico-macico": "CALCULADO",
"herdado-v1": "SEM FONTE", "sem-fonte": "SEM FONTE",
"informado": "MEU FORNECEDOR" }[t.metodo] || "REFERÊNCIA";
return {
fonte: t.metodo, rotulo: u, kg: t.kg,
fabricante: t.fabricante || "", confianca: t.confianca || "",
faixa: (t.pesoMin != null && t.pesoMax != null && t.pesoMin !== t.pesoMax)
? { min: t.pesoMin, max: t.pesoMax, n: t.n || 0 } : null,
formula: t.formula || "", nota: t.nota || "", confere: t.confere || "",
versao: h
};
},
plausibilidade: function (r, s) {
var t = this.pecaPorId(r);
if (!t) return { ok: false, motivo: "Peça desconhecida." };
var u = b(s);
if (!(u > 0)) return { ok: false, motivo: "O peso tem que ser maior que zero." };
var v = t.l * t.a * t.c;
var w = u / v;
if (w > 2400) return { ok: false, motivo: "Com " + u.toFixed(2) + " kg esta peça teria " + Math.round(w) +
" kg/m³ — acima do concreto maciço. Confira a vírgula." };
if (w < 700) return { ok: false, motivo: "Com " + u.toFixed(2) + " kg esta peça teria " + Math.round(w) +
" kg/m³ — leve demais para bloco de concreto. Confira a unidade (é kg por peça, não por m²)." };
if (w < 1000 || w > 1750) return { ok: true, suspeito: true, densidade: Math.round(w),
motivo: "Possível, mas fora do usual: " + Math.round(w) + " kg/m³. O comum fica entre 1000 e 1550." };
return { ok: true, suspeito: false, densidade: Math.round(w) };
},
definirPeso: function (r, s, t) {
var u = this.pecaPorId(r);
if (!u) return { ok: false, motivo: "Peça desconhecida: " + r + "." };
var v = this.plausibilidade(r, s);
if (!v.ok) return { ok: false, motivo: v.motivo };
var w = b(s);
var x = k[String(r)];
var y = l[String(r)];
var z = y != null && Math.abs(w - y) < 0.005;
x.kg = w;
x.metodo = z ? "publicado" : "informado";
x.confirmado = !!z;
x.fabricante = (t && t.fabricante) || (z ? x.fabricante : "");
x.catalogoRef = (t && t.catalogoRef) || "";
x.coletadoEm = (t && t.coletadoEm) || "";
x.confianca = z ? x.confianca : "informada";
u.peso = w;
return { ok: true, confirmado: z, suspeito: !!v.suspeito, motivo: v.motivo || "" };
},
_ovrEmpresa: null,
usarOverrides: function (r) {
var s = this;
for (var t in k) if (Object.prototype.hasOwnProperty.call(k, t)) this.reverterPeso(t);
this._ovrEmpresa = r || null;
if (!r || typeof Store === "undefined" || !Store.listar) return { ok: true, aplicados: 0, semStore: true };
var u = [];
try { u = Store.listar(r, "pesos_bloco") || []; } catch (x) { return { ok: false, motivo: "Não consegui ler os pesos salvos." }; }
var v = 0, w = [];
u.forEach(function (x) {
if (!x || !x.pecaId) return;
var y = s.definirPeso(x.pecaId, x.kg, { fabricante: x.fabricante, catalogoRef: x.catalogoRef, coletadoEm: x.coletadoEm });
if (y.ok) v++; else w.push({ pecaId: x.pecaId, motivo: y.motivo });
});
return { ok: true, aplicados: v, recusados: w, empresaId: r };
},
overridesConferem: function (r) {
return this._ovrEmpresa === (r || null);
},
reverterPeso: function (r) {
var s = String(r), t = k[s], u = this.pecaPorId(s);
if (!t) return { ok: false, motivo: "Peça desconhecida: " + r + "." };
var v = m[s] || {};
t.kg = l[s];
t.metodo = v.metodo;
t.fabricante = v.fabricante;
t.confianca = v.confianca;
t.confirmado = false;
t.catalogoRef = "";
t.coletadoEm = "";
if (u) u.peso = t.kg;
return { ok: true, kg: t.kg };
},
pesoParedePorM2: function (r) {
var s = g[String(r)];
if (!s) return { ok: false, motivo: "Família desconhecida." };
var t = null;
s.pecas.forEach(function (v) { if (v.papel === "inteiro") t = v; });
if (!t || t.peso == null) return { ok: false, motivo: "Sem peso de bloco inteiro nesta família." };
var u = 1 / ((t.c + e) * f);
return {
ok: true,
porPecas: {
kgM2: Math.round(u * t.peso * 10) / 10,
pecasM2: Math.round(u * 100) / 100,
rotulo: "só os blocos — para compra, frete e carga no piso da obra",
nota: "peças por m² é aritmética do módulo (1 ÷ (comprimento+junta) ÷ altura de fiada), não dado de fabricante"
},
porNorma: {
rotulo: "valor de projeto — já inclui argamassa; é este que se lança na estrutura",
nota: "a diferença para o peso dos blocos é a argamassa de assentamento (~21 kg/m²) mais o graute dos furos cheios",
conferido: false,
aviso: "os valores da NBR 6120 embarcados aqui vêm de espelho, não do PDF oficial da ABNT — confira antes de usar em memorial de cálculo"
}
};
},
NORMA_CONFERIDA: false
};
a.Blocos = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
