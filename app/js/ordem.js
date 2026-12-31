/*RA:f434ddaa6c893cf2c6e4334ec63745c3:eab4679318144525eb6c29160181e646*/
(function (a) {
"use strict";
var b = [
"Engenheiro", "Arquiteto", "Técnico de segurança", "Estagiário",
"Mestre de obras", "Encarregado", "Apontador", "Almoxarife",
"Pedreiro", "Ajudante", "Servente",
"Limpeza", "Eletricista", "Encanador", "Pintor", "Carpinteiro",
"Ferreiro", "Armador", "Serralheiro", "Soldador", "Gesseiro", "Azulejista",
"Operador", "Motorista", "Vigia", "Administrativo"
];
function c(n) {
return String(n == null ? "" : n)
.normalize("NFD").replace(/[̀-ͯ]/g, "")
.toUpperCase().replace(/\s+/g, " ").trim();
}
var d = {
"ENGENHEIR": "Engenheiro", "ENG.": "Engenheiro", "ENG CIVIL": "Engenheiro",
"ARQUITET": "Arquiteto",
"TECNICO DE SEGURANCA": "Técnico de segurança", "TEC SEGURANCA": "Técnico de segurança", "TST": "Técnico de segurança",
"ESTAGIARI": "Estagiário",
"APONTADOR": "Apontador", "SOLDADOR": "Soldador",
"MESTRE": "Mestre de obras", "MESTRE DE OBRA": "Mestre de obras", "MESTRE DE OBRAS": "Mestre de obras",
"ENCARREGADO": "Encarregado", "ENCARREGADA": "Encarregado",
"PEDREIRO": "Pedreiro", "PEDREIRA": "Pedreiro",
"AJUDANTE": "Ajudante", "AUXILIAR": "Ajudante", "AJUDANTE GERAL": "Ajudante",
"SERVENTE": "Servente",
"LIMPEZA": "Limpeza", "FAXINA": "Limpeza", "SERVICOS GERAIS": "Limpeza",
"ELETRICISTA": "Eletricista", "ELETRICA": "Eletricista",
"ENCANADOR": "Encanador", "BOMBEIRO HIDRAULICO": "Encanador", "HIDRAULICA": "Encanador",
"PINTOR": "Pintor", "PINTURA": "Pintor",
"CARPINTEIRO": "Carpinteiro", "CARPINTARIA": "Carpinteiro",
"FERREIRO": "Ferreiro", "ARMADOR": "Armador",
"SERRALHEIRO": "Serralheiro", "GESSEIRO": "Gesseiro",
"AZULEJISTA": "Azulejista", "OPERADOR": "Operador",
"MOTORISTA": "Motorista", "ALMOXARIFE": "Almoxarife",
"VIGIA": "Vigia", "PORTEIRO": "Vigia",
"ADMINISTRATIVO": "Administrativo", "ADM": "Administrativo"
};
var e = Object.create(null);
var f = null;
function g() {
if (f) return f;
try { f = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true }); }
catch (n) {
f = { compare: function (o, p) { return String(o).localeCompare(String(p), "pt-BR", { sensitivity: "base", numeric: true }); } };
}
return f;
}
function h(n) {
var o = c(n);
if (!o) return "";
if (d[o]) return d[o];
if (e[o] !== undefined) return e[o];
var p = Object.keys(d), q = "", r = 0;
for (var s = 0; s < p.length; s++) {
if (o.indexOf(p[s]) !== -1 && p[s].length > r) { q = d[p[s]]; r = p[s].length; }
}
e[o] = q;
return q;
}
function i(n, o) {
var p = (o && o.length) ? o : b;
var q = h(n);
if (!q) return p.length + 1;
for (var r = 0; r < p.length; r++) if (c(p[r]) === c(q)) return r;
return p.length + 1;
}
function j(n, o) {
return g().compare(String(n == null ? "" : n), String(o == null ? "" : o));
}
function k(n, o) {
var p = o || {};
var q = p.modo || "hierarquia";
var r = p.campoNome || "nome", s = p.campoFuncao || "funcao";
var t = p.ordem;
var u = (n || []).map(function (w, x) {
return {
p: w, i: x,
r: (q === "hierarquia") ? i(w && w[s], t) : 0,
nome: String((w && w[r]) == null ? "" : w[r]),
id: String((w && w.id) == null ? "" : w.id)
};
});
var v = g().compare;
u.sort(function (w, x) {
if (w.r !== x.r) return w.r - x.r;
var y = v(w.nome, x.nome);
if (y !== 0) return y;
var z = v(w.id, x.id);
if (z !== 0) return z;
return w.i - x.i;
});
return u.map(function (w) { return w.p; });
}
function l(n, o) {
var p = o || {}, q = p.campoFuncao || "funcao";
var r = k(n, p), s = [], t = {};
r.forEach(function (u) {
var v = h(u && u[q]) || "Sem função definida";
if (!t[v]) { t[v] = { funcao: v, itens: [] }; s.push(t[v]); }
t[v].itens.push(u);
});
return s;
}
var m = {
PADRAO: b, norm: c, canonica: h, rank: i,
cmpNome: j, pessoas: k, porFuncao: l
};
a.Ordem = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
