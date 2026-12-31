/*RA:4336bb50c2d2fd67a50077ce346feee6:288a6ffce6345e0310c0c7b144d6f677*/
(function (a) {
"use strict";
function b(i, j) {
var k = a[i];
if (!k && typeof require !== "undefined") { try { k = require(j); } catch (l) { k = null; } }
return k || null;
}
function c(i) {
if (i && typeof i === "object" && typeof i.toJSON === "function") i = i.toJSON();
if (Object.prototype.toString.call(i) === "[object Array]") {
var j = [], k;
for (k = 0; k < i.length; k++) j.push(c(i[k]));
return j;
}
if (i && typeof i === "object") {
var l = Object.keys(i).sort(), m = {}, n;
for (n = 0; n < l.length; n++) m[l[n]] = c(i[l[n]]);
return m;
}
return i;
}
function d(i) { return Object.prototype.toString.call(i) === "[object Array]"; }
var e = 50;
var f = 16 * 1024 * 1024;
function g(i) { return (i < 10 ? "0" : "") + i; }
var h = {
pronto: true,
NIVEIS: e,
TETO_TEXTO: f,
canon: function (i) {
var j = JSON.stringify(c(i));
return j === undefined ? "null" : j;
},
nova: function () { return { estados: [], rotulos: [], cursor: 0, invalidada: null }; },
normalizar: function (i) {
if (!i || typeof i !== "object" || d(i)) return this.nova();
if (!d(i.estados)) i.estados = [];
if (!d(i.rotulos)) i.rotulos = [];
var j = Number(i.cursor);
if (!isFinite(j) || j < 0) j = 0;
if (i.estados.length && j > i.estados.length - 1) j = i.estados.length - 1;
if (!i.estados.length) j = 0;
i.cursor = Math.floor(j);
while (i.rotulos.length < Math.max(0, i.estados.length - 1)) i.rotulos.push("Alteração do cronograma");
if (i.invalidada && typeof i.invalidada !== "object") i.invalidada = { motivo: String(i.invalidada), em: null };
if (i.invalidada === undefined) i.invalidada = null;
return i;
},
bytes: function (i) {
var j = 0, k;
if (!i) return 0;
for (k = 0; k < i.estados.length; k++) j += String(i.estados[k] == null ? "" : i.estados[k]).length;
for (k = 0; k < i.rotulos.length; k++) j += String(i.rotulos[k] == null ? "" : i.rotulos[k]).length;
return j;
},
empilhar: function (i, j, k, l, m) {
i = this.normalizar(i);
m = m || {};
if (j == null || k == null || j === k) return i;
if (!i.estados.length || i.estados[i.cursor] !== j) { i.estados = [j]; i.rotulos = []; i.cursor = 0; }
i.estados.length = i.cursor + 1;
i.rotulos.length = i.cursor;
i.estados.push(k);
i.rotulos.push(String(l || "Alteração do cronograma"));
i.cursor++;
var n = Number(m.niveis) >= 1 ? Math.floor(Number(m.niveis)) : e;
var o = Number(m.tetoTexto) > 0 ? Number(m.tetoTexto) : f;
while (i.estados.length > n + 1 || (i.estados.length > 2 && this.bytes(i) > o)) {
i.estados.shift(); i.rotulos.shift(); i.cursor--;
}
i.invalidada = null;
return i;
},
podeDesfazer: function (i, j) {
return !!i && !i.invalidada && i.cursor > 0 && i.estados[i.cursor] === j;
},
podeRefazer: function (i, j) {
return !!i && !i.invalidada && i.cursor < i.estados.length - 1 && i.estados[i.cursor] === j;
},
impedimento: function (i, j, k) {
if (!i) return "vazia";
if (i.invalidada) return "invalidada";
var l = k === "refazer" ? i.cursor < i.estados.length - 1 : i.cursor > 0;
if (!l) return "vazia";
if (i.estados[i.cursor] !== j) return "mudou";
return null;
},
alvo: function (i, j) {
if (!i) return null;
var k = j === "refazer" ? i.cursor + 1 : i.cursor - 1;
return (k >= 0 && k < i.estados.length) ? i.estados[k] : null;
},
rotulo: function (i, j) {
if (!i) return "";
var k = j === "refazer" ? i.cursor : i.cursor - 1;
return (k >= 0 && k < i.rotulos.length) ? String(i.rotulos[k] || "") : "";
},
confirmar: function (i, j, k) {
if (!i) return i;
if (j === "refazer") { if (i.cursor < i.estados.length - 1) i.cursor++; }
else if (i.cursor > 0) i.cursor--;
if (k != null) i.estados[i.cursor] = k;
return i;
},
invalidar: function (i, j, k) {
if (!i) return i;
i.invalidada = { motivo: String(j || "fora"), em: k == null ? null : String(k) };
return i;
},
zerar: function (i) {
if (!i || typeof i !== "object") return this.nova();
i.estados = []; i.rotulos = []; i.cursor = 0; i.invalidada = null;
return i;
},
contagem: function (i) {
if (!i) return { desfazer: 0, refazer: 0 };
return { desfazer: i.cursor, refazer: Math.max(0, i.estados.length - 1 - i.cursor) };
},
hora: function (i) {
if (!i) return "";
var j = new Date(String(i));
if (isNaN(j.getTime())) return "";
return g(j.getHours()) + ":" + g(j.getMinutes());
},
recadoRecusa: function (i, j, k) {
var l = this.impedimento(i, j, k), m = k === "refazer" ? "refazer" : "desfazer";
if (!l) return "";
if (l === "vazia") {
return k === "refazer"
? "Nada para refazer nesta janela."
: "Nada para desfazer nesta janela. O desfazer vale até fechar ou recarregar; o que foi feito antes está no Histórico.";
}
var n = i.invalidada || {}, o = this.hora(n.em);
if (l === "invalidada" && n.motivo === "avanco-sem-tela") {
return "Não dá para " + m + ": o avanço desta obra foi gravado por outro caminho" + (o ? " às " + o : "") +
" (aprovação de medição) — " + m + " agora apagaria aquela gravação. O que mudou está no Histórico; ajuste pela grade.";
}
if (l === "invalidada" && n.motivo === "aprovado") {
return "O orçamento foi aprovado" + (o ? " às " + o : "") + ": o desfazer das alterações da proposta acabou nesta janela. Para mudar o prazo, crie uma revisão (ou, com a obra ligada, replaneje pelo plano de execução).";
}
if (l === "invalidada") {
return "Não dá para " + m + ": o cronograma foi gravado em outra janela (ou em outro aparelho)" + (o ? " às " + o : "") +
" — " + m + " agora apagaria aquela gravação. O que mudou está no Histórico; ajuste pela grade.";
}
return "Não dá para " + m + ": o cronograma mudou depois da última alteração desta janela (em outra janela, em outro aparelho ou por outro caminho) — " +
m + " agora apagaria essa mudança. O que mudou está no Histórico; ajuste pela grade.";
},
tituloBotao: function (i, j, k) {
var l = this.contagem(i), m = this.impedimento(i, j, k);
if (k === "refazer") {
if (m) return m === "vazia" ? "Nada para refazer nesta janela." : this.recadoRecusa(i, j, "refazer");
return "Refazer: " + this.rotulo(i, "refazer") + " (Ctrl+Y ou Ctrl+Shift+Z). " + l.refazer + " alteraç" + (l.refazer === 1 ? "ão" : "ões") + " para refazer nesta janela.";
}
if (m) return m === "vazia" ? this.recadoRecusa(i, j, "desfazer") : this.recadoRecusa(i, j, "desfazer");
return "Desfazer: " + this.rotulo(i, "desfazer") + " (Ctrl+Z). " + l.desfazer + " alteraç" + (l.desfazer === 1 ? "ão" : "ões") +
" para desfazer nesta janela (até " + e + ").";
},
_dep: b
};
a.CronoPilha = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
