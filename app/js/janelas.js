/*RA:7d5200a2b24d05050d2d19c179448839:9534fc6ae6118409ffa0d9fadf10040e*/
(function (a) {
"use strict";
var b = { planilha: 1, sintetico: 1, insumos: 1, cronograma: 1, execucao: 1, graficos: 1, relatorios: 1 };
var c = { cronograma: 1, fisico: 1, real: 1, parametros: 1 };
var d = { planilha: "Planilha", sintetico: "Sintético", insumos: "Insumos", cronograma: "Cronograma", execucao: "Execução", graficos: "Gráficos", relatorios: "Relatórios" };
var e = { cronograma: "Gantt", fisico: "Físico-financeiro", real: "Previsto × Realizado", parametros: "Parâmetros" };
function f(k, l) { return Object.prototype.hasOwnProperty.call(k, l); }
function g(k) {
var l = (typeof k === "string" || typeof k === "number") ? String(k) : "";
return /^[A-Za-z0-9_:-][A-Za-z0-9_.:-]{0,79}$/.test(l) && l.indexOf("..") < 0;
}
function h(k) { return (f(c, k) && k !== "cronograma") ? k : "gantt"; }
function i(k) { return (k < 10 ? "0" : "") + k; }
var j = {
VERSAO: "v1",
montarRota: function (k, l, m) {
if (!g(k) || !f(b, l)) return null;
var n = "#janela=" + this.VERSAO + "/" + k + "/" + l;
if (l === "cronograma" && f(c, m)) n += "/" + m;
return n;
},
lerRota: function (k) {
var l = /^#janela=v1\/([^\/]{1,200})\/([a-z]{1,20})(?:\/([a-z]{1,20}))?$/.exec(typeof k === "string" ? k : "");
if (!l || !g(l[1]) || !f(b, l[2])) return null;
if (l[3] && !(l[2] === "cronograma" && f(c, l[3]))) return null;
var m = l[2] === "cronograma" ? (l[3] || "cronograma") : "";
return {
orcId: l[1], aba: l[2], sub: m,
painel: l[2] === "cronograma" ? (m === "cronograma" ? "gantt" : m) : "aba"
};
},
nome: function (k, l, m) {
var n = l === "cronograma" ? "_" + h(m) : "";
return ("orcapro_" + k + "_" + l + n).replace(/[^A-Za-z0-9_]/g, "_");
},
url: function (k, l) {
return k.protocol + "//" + k.host + k.pathname + l;
},
titulo: function (k, l) {
var m = k.aba === "cronograma" ? (e[k.sub] || "Cronograma") : (d[k.aba] || k.aba);
return m + " — " + ((l && (l.numero || l.nome)) || "OrçaPRO");
},
suportado: function (k) {
k = k || a;
return !!(k && typeof k.open === "function");
},
podeEditar: function (k) {
return !!(k && k.CAS_ATIVO === true);
},
horaAtualizado: function (k, l) {
if (typeof k !== "string" || !k) return "";
var m = new Date(k), n = m.getTime();
if (!isFinite(n)) return "";
var o = i(m.getHours()) + ":" + i(m.getMinutes()) + ":" + i(m.getSeconds());
var p = l == null ? new Date() : new Date(typeof l === "number" ? l : l.getTime());
if (!isFinite(p.getTime()) || (p.getFullYear() === m.getFullYear() && p.getMonth() === m.getMonth() && p.getDate() === m.getDate())) {
return "atualizado às " + o;
}
var q = i(m.getDate()) + "/" + i(m.getMonth() + 1) + (p.getFullYear() === m.getFullYear() ? "" : "/" + m.getFullYear());
return "atualizado em " + q + " às " + o;
},
abrir: function (k, l, m) {
var n = this.montarRota(k, l, m);
if (!n) { this._toast("Não consegui montar o endereço desta aba.", "erro"); return null; }
var o = a.screen || {};
var p = Math.max(900, Math.min(1400, (o.availWidth || 1366) - 80));
var q = Math.max(600, Math.min(950, (o.availHeight || 768) - 80));
var r = "popup=yes,width=" + p + ",height=" + q + ",left=" + Math.round(((o.availLeft || 0) + ((o.availWidth || p) - p) / 2)) + ",top=" + Math.round((o.availTop || 0) + 40);
var s = null;
try { s = a.open(this.url(a.location, n), this.nome(k, l, m), r); } catch (t) { s = null; }
if (!s) {
this._toast("O navegador bloqueou a janela nova. Libere as janelas pop-up para " + (a.location ? a.location.host : "este endereço") + " (ícone na barra de endereço) e clique de novo.", "erro");
return null;
}
try { s.focus(); } catch (t) {}
this._levarParaOutraTela(s);
return s;
},
montarRotaBim: function (k) {
if (!g(k)) return null;
return "#bim3d=" + this.VERSAO + "/" + k;
},
lerRotaBim: function (k) {
var l = /^#bim3d=v1\/([^\/]{1,200})$/.exec(typeof k === "string" ? k : "");
if (!l || !g(l[1])) return null;
return { tipo: "bim3d", obraId: l[1] };
},
nomeBim: function (k) { return ("orcapro_bim3d_" + k).replace(/[^A-Za-z0-9_]/g, "_"); },
abrirBim3d: function (k) {
var l = this.montarRotaBim(k);
if (!l) { this._toast("Não consegui montar o endereço da janela do 3D.", "erro"); return null; }
var m = a.screen || {};
var n = Math.max(900, Math.min(1600, (m.availWidth || 1366) - 60));
var o = Math.max(600, Math.min(1000, (m.availHeight || 768) - 60));
var p = "popup=yes,width=" + n + ",height=" + o + ",left=" + Math.round((m.availLeft || 0) + ((m.availWidth || n) - n) / 2) + ",top=" + Math.round((m.availTop || 0) + 30);
var q = null;
try { q = a.open(this.url(a.location, l), this.nomeBim(k), p); } catch (r) { q = null; }
if (!q) {
this._toast("O navegador bloqueou a janela nova. Libere as janelas pop-up para " + (a.location ? a.location.host : "este endereço") + " (ícone na barra de endereço) e clique de novo.", "erro");
return null;
}
try { q.focus(); } catch (r) {}
this._levarParaOutraTela(q, "O 3D abriu em outra janela. Arraste-a para o projetor ou o outro monitor — ela segue a simulação deste painel.");
return q;
},
_levarParaOutraTela: function (k, l) {
var m = this;
if (k && k.demo3dBarrada) return;
var n = function () { m._toast(l || "Janela aberta. Arraste-a para o outro monitor — o que você gravar numa aparece na outra.", "ok"); };
if (typeof a.getScreenDetails !== "function") { n(); return; }
var o = false;
try { o = a.localStorage.getItem("orcapro:tela:janelas:pediu") === "1"; } catch (p) {}
if (!o) {
m._toast("Para abrir direto no seu outro monitor, o navegador vai pedir para ver as suas telas.", "ok");
try { a.localStorage.setItem("orcapro:tela:janelas:pediu", "1"); } catch (p) {}
}
try {
a.getScreenDetails().then(function (p) {
var q = p.currentScreen, r = null, s;
for (s = 0; s < p.screens.length; s++) {
if (p.screens[s] !== q && (!r || p.screens[s].availWidth * p.screens[s].availHeight > r.availWidth * r.availHeight)) r = p.screens[s];
}
if (!r) { n(); return; }
try { k.moveTo(r.availLeft, r.availTop); k.resizeTo(r.availWidth, r.availHeight); } catch (t) { n(); }
}, function () { n(); });
} catch (p) { n(); }
},
_toast: function (k, l) {
try { if (typeof UI !== "undefined") UI.toast(k, l); } catch (m) {}
}
};
a.Janelas = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : this);
