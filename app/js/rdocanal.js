/*RA:0c4e4b765477a597092f5427aac3feef:e47993cef299c0c3c1eeabbc93f856ab*/
(function (a) {
"use strict";
function b(k) { return String(k == null ? "" : k).trim(); }
function c(k) {
var l = b(k).toLowerCase();
if (l.normalize) l = l.normalize("NFD").replace(/[̀-ͯ]/g, "");
return l.replace(/\s+/g, " ");
}
function d(k) {
var l = b(k).replace(/\D/g, "");
if (!l) return "";
if (l.indexOf("00") === 0) l = l.slice(2);
if (l.length > 11 && l.indexOf("55") === 0) l = l.slice(2);
if (l.length === 11) {
if (l.charAt(2) !== "9") return "";
} else if (l.length === 10) {
var m = l.charAt(2);
if (m >= "2" && m <= "5") return "";
l = l.slice(0, 2) + "9" + l.slice(2);
} else {
return "";
}
var n = parseInt(l.slice(0, 2), 10);
if (!(n >= 11 && n <= 99)) return "";
return "55" + l;
}
function e(k) {
var l = d(k);
if (!l) return b(k);
var m = l.slice(2);
return "+55 (" + m.slice(0, 2) + ") " + m.slice(2, 7) + "-" + m.slice(7);
}
function f(k) {
k = k || {};
var l = [], m = [], n = [], o = {};
(k.responsaveis || []).forEach(function (p, q) {
var r = b(p && p.nome);
var s = b(p && p.fone);
if (!r && !s) return;
var t = d(s);
if (!t) {
l.push("O telefone da linha " + (q + 1) + (r ? " (" + r + ")" : "") +
" não parece um celular brasileiro. Use DDD + número, como (34) 98888-7777.");
return;
}
if (!r) {
l.push("Falta o nome de quem usa o telefone " + e(t) + ".");
return;
}
if (o[t]) {
m.push("O telefone " + e(t) + " está repetido — mantive uma vez só.");
return;
}
o[t] = 1;
n.push({ nome: r, fone: t });
});
if (k.ativo && !n.length) {
l.push("Para ligar o diário por WhatsApp, cadastre ao menos uma pessoa com telefone.");
}
return { ok: !l.length, erros: l, avisos: m, responsaveis: n, ativo: !!k.ativo };
}
function g(k, l, m) {
var n = d(l);
if (!n) return { ok: false, motivo: "fone-invalido" };
var o = (k || []).filter(function (t) {
return t && t.ativo !== false && d(t.fone) === n;
});
if (!o.length) return { ok: false, motivo: "nao-cadastrado" };
var p = {};
o.forEach(function (t) { p[b(t.conta)] = 1; });
if (Object.keys(p).length > 1) {
return { ok: false, motivo: "conta-ambigua", contas: Object.keys(p).length };
}
var q = o[0].conta;
if (o.length === 1) {
return { ok: true, conta: q, obraId: o[0].obraId, obraNome: o[0].obraNome };
}
var r = c(m);
var s = o.filter(function (t) {
var u = c(t.obraNome);
return u && r.indexOf(u) >= 0;
});
if (s.length === 1) {
return { ok: true, conta: q, obraId: s[0].obraId, obraNome: s[0].obraNome, por: "nome-no-texto" };
}
return { ok: true, conta: q, obraId: "", obraNome: "",
motivo: "obra-ambigua", candidatas: o.map(function (t) { return t.obraNome; }) };
}
function h(k) {
var l = f(k);
if (!l.ok) return { ok: false, erros: l.erros };
return {
ok: true,
linhas: l.responsaveis.map(function (m) {
return { obraId: b(k.obraId), obraNome: b(k.obraNome),
fone: m.fone, nome: m.nome, ativo: l.ativo };
})
};
}
function i(k, l, m) {
var n = {}, o = [];
(k || []).forEach(function (p) {
if (!p) return;
if (b(p.conta) === b(m)) { n[d(p.fone)] = 1; return; }
n["outra:" + d(p.fone)] = b(p.conta);
});
(l || []).forEach(function (p) {
var q = n["outra:" + d(p.fone)];
if (q) o.push({ fone: p.fone, nome: p.nome });
});
return o;
}
var j = {
normalizarFone: d, exibirFone: e,
validar: f, resolver: g, paraRegistro: h, conflito: i
};
a.RDOCanal = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
