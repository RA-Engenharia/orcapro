/*RA:2016bf12c19260a3519d119895a45b6b:779f5f058fd0fdc9cfcbf6d971055765*/
(function (a) {
"use strict";
var b = a.MorCatalogo || (typeof require === "function" ? require("./catalogo.js") : null);
function c() {
if (!a.MorDados || !a.MorDados.intencoes) {
if (typeof require === "function") { try { require("./catalogo-dados/intencoes.js"); } catch (m) { } }
}
return (a.MorDados && a.MorDados.intencoes) || [];
}
function d() {
var m = a.Escopo || (typeof require === "function" ? (function () { try { return require("../escopo.js"); } catch (n) { return null; } })() : null);
return (m && m.SINONIMOS) || null;
}
function e(m) {
var n = String(m == null ? "" : m);
try { n = n.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (o) {}
return n.toLowerCase().replace(/[\-\/_]/g, " ").replace(/²/g, "2").replace(/³/g, "3").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
function f(m) {
if (m.length > 4 && /oes$/.test(m)) return m.slice(0, -3) + "ao";
if (m.length > 3 && /s$/.test(m) && !/ss$/.test(m)) return m.slice(0, -1);
return m;
}
function g(m) { return e(m).split(" ").filter(Boolean).map(f).join(" "); }
var h = [
[/demoli|remoc|retirada|entulho|cacamba/, "demolicoes"],
[/tapume|container|placa$|locacao|gabarito|andaime/, "preliminares"],
[/escavac|vala|aterro|reaterro|terraplan|compactac|lastro|brita|areia/, "movterra"],
[/sapata|baldrame|estaca|radier/, "infra"],
[/concreto|armacao|forma|escoramento|graute|laje|viga|pilar/, "super"],
[/bloco|alvenaria|tijolo|acartonado|divisoria|vedacao/, "alvenaria"],
[/impermeabiliz|manta/, "imperm"],
[/telha|trama|cumeeira|calha|rufo|cobertura/, "cobertura"],
[/emboco|chapisco|ceramico|porcelanato|pastilha|textura|gesso/, "revestimento"],
[/piso|contrapiso|cimentado|granilite|vinilico|laminado|rodape|soleira|peitoril|intertravado/, "pisos"],
[/forro/, "forro"],
[/janela|porta|portao|vidro|basculante|veneziana|fechadura|dobradica|corrimao|grade/, "esquadrias"],
[/tinta|latex|acrilica|selador|verniz|esmalte|pintura/, "pintura"],
[/cabo|tomada|interruptor|disjuntor|eletroduto|luminaria|lampada|quadro|haste|aterramento/, "eletrica"],
[/tubo|pvc|esgoto|agua|joelho|conexoes|registro|torneira|chuveiro|ralo|sifao|bacia|mictorio|lavatorio|sanitario|tanque|reservatorio|hidrometro|cavalete/, "hidro"],
[/dreno|sarjeta|passeio|alambrado|cerca/, "areasext"],
[/limpeza/, "finais"]
];
function i(m, n) {
var o = e(m) + " " + e(n), p;
for (p = 0; p < h.length; p++) if (h[p][0].test(o)) return h[p][1];
return "";
}
var j = null;
function k() {
if (j) return j;
var m = [], n = {}, o = 1, p = 0;
function q(t) {
t.formas.forEach(function (u) {
var v = g(u); if (!v) return;
if (n[v]) return;
n[v] = t; p++;
var w = v.split(" ").length; if (w > o) o = w;
});
}
c().forEach(function (t) {
var u = { id: String(t[0]).split("|")[0], formas: String(t[0]).split("|"), etapa: t[1] || "", resp: t[2] || {}, busca: t[3] || "", tipo: t[4] || "S", origem: "dicionario" };
m.push(u); q(u);
});
var r = d(), s = 0;
if (r) {
Object.keys(r).forEach(function (t) {
if (n[g(t)]) return;
var u = { id: t, formas: [t], etapa: i(r[t], t), resp: {}, busca: String(r[t]), tipo: "S", origem: "escopo" };
m.push(u); q(u); s++;
});
}
j = { entradas: m, mapa: n, max: o, formas: p, doEscopo: s };
return j;
}
var l = {
normalizar: e, radical: f, frase: g, etapaDe: i,
_reiniciar: function () { j = null; },
entradas: function () { return k().entradas.slice(); },
totalTermos: function () { return k().formas; },
totalDoDicionario: function () { var m = 0; c().forEach(function (n) { m += String(n[0]).split("|").length; }); return m; },
reconhece: function (m) { return !!k().mapa[g(m)]; },
entradaDe: function (m) { return k().mapa[g(m)] || null; },
indiceExtra: function (m) {
var n = {}, o = 1, p = 0;
(m || []).forEach(function (q) {
var r = k().mapa[g(q.entrada)] || null;
if (!r) return;
var s = g(q.frase); if (!s) return;
var t = { id: r.id, formas: [q.frase], etapa: r.etapa, resp: r.resp, busca: r.busca, tipo: r.tipo, origem: "ensinada" };
n[s] = t; p++;
var u = s.split(" ").length; if (u > o) o = u;
});
return { mapa: n, max: o, n: p };
},
achar: function (m, n) {
var o = k(), p = m.map(function (w) { return /^[a-z]/.test(w) ? f(w) : w; }), q = [], r = 0;
while (r < p.length) {
var s = null, t;
if (n && n.n) {
for (t = Math.min(n.max, p.length - r); t >= 1; t--) {
var u = p.slice(r, r + t).join(" ");
if (n.mapa[u]) { s = { ini: r, fim: r + t, forma: u, entrada: n.mapa[u] }; break; }
}
}
for (t = Math.min(o.max, p.length - r); !s && t >= 1; t--) {
var v = p.slice(r, r + t).join(" ");
if (o.mapa[v]) { s = { ini: r, fim: r + t, forma: v, entrada: o.mapa[v] }; break; }
}
if (s) { q.push(s); r = s.fim; } else r++;
}
return q;
},
validar: function () {
var m = [];
c().forEach(function (n) {
var o = String(n[0]).split("|")[0], p = n[1], q = n[2] || {}, r;
if (p && !b.etapa(p)) m.push(o + ": etapa «" + p + "» não existe no catálogo");
if (!/^[STMANOW]$/.test(n[4] || "")) m.push(o + ": tipo inválido");
for (r in q) if (Object.prototype.hasOwnProperty.call(q, r)) {
if (r === "_tipologia") { if (!b.tipologia(q[r])) m.push(o + ": tipologia «" + q[r] + "» não existe"); continue; }
var s = b.pergunta(r);
if (!s) { m.push(o + ": pergunta «" + r + "» não existe"); continue; }
if (s.op && s.op.indexOf(q[r]) < 0) m.push(o + ": «" + q[r] + "» não é opção de " + r);
if (s.bool && typeof q[r] !== "boolean") m.push(o + ": " + r + " é sim/não");
}
if (/\d{4,}/.test(n[3] || "")) m.push(o + ": a busca parece ter código (nunca código no dicionário)");
});
return { ok: m.length === 0, erros: m };
}
};
if (typeof module !== "undefined" && module.exports) module.exports = l;
a.MorIntencoes = l;
})(typeof window !== "undefined" ? window : globalThis);
