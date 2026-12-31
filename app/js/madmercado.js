/*RA:d063ea4995ffe02f0a77949901bb2e8f:01fb2d110f5dfc16a99730333152b0d2*/
(function (a) {
"use strict";
var b = {};
var c = 4;
var d = 10;
function e(g, h) { var i = Math.min(g, h), j = Math.max(g, h); return i + "x" + j; }
b.chaveSecao = e;
b.catalogoDeJson = function (g, h) {
var i = [];
(g.produtos || []).forEach(function (j) {
if (j.categoria !== "madeira_serrada") return;
(j.variantes || []).forEach(function (k) {
var l = k.espessura_mm || k.b_mm, m = k.largura_mm || k.h_mm;
var n = k.comprimentos_m || (k.comprimento_m != null ? [k.comprimento_m] : (k.comprimento_mm != null ? [k.comprimento_mm / 1000] : null));
if (!l || !m || !n) return;
i.push({ fornecedor: h || (g.fonte && g.fonte.fabricante) || "", produtoId: j.id, nome: j.nome_pt,
especie: j.especie || "pinus_cca", b_mm: l, h_mm: m, comprimentos_m: n.slice().sort(function (o, p) { return o - p; }),
bruta: !!(k.bruta || j.medidas_brutas || /brut/i.test(String((j.dados_tecnicos || {}).obs || ""))), pagina: k.pagina || j.pagina, fonte: (g.fonte && g.fonte.arquivo) || "" });
});
});
return i;
};
b.acharSecao = function (g, h, i, j) {
var k = e(i, j);
for (var l = 0; l < g.length; l++) {
var m = g[l];
if (m.especie === h && e(m.b_mm, m.h_mm) === k) return m;
}
return null;
};
b.planoDeCorte = function (g, h, i) {
i = i || {};
var j = i.serra_mm == null ? c : i.serra_mm, k = i.topo_mm == null ? d : i.topo_mm;
var l = h.map(function (z) { return Math.round(z * 1000); }).sort(function (z, A) { return z - A; });
var m = l[l.length - 1] - 2 * k;
var n = g.slice().sort(function (z, A) { return A - z; });
var o = n.filter(function (z) { return z > m; });
n = n.filter(function (z) { return z <= m; });
var p = [];
while (n.length) {
var q = n[0], r = null;
for (var s = 0; s < l.length; s++) if (l[s] - 2 * k >= q) { r = l[s]; break; }
var t = r - 2 * k, u = [], v = [];
n.forEach(function (z) {
var A = u.length ? z + j : z;
if (A <= t) { u.push(z); t -= A; } else v.push(z);
});
p.push({ L_mm: r, L_m: r / 1000, pecas_mm: u, sobra_mm: t });
n = v;
}
p.forEach(function (z) {
var A = z.pecas_mm.reduce(function (C, D) { return C + D; }, 0) + j * (z.pecas_mm.length - 1);
for (var B = 0; B < l.length; B++) if (l[B] - 2 * k >= A) { if (l[B] < z.L_mm) { z.sobra_mm = l[B] - 2 * k - A; z.L_mm = l[B]; z.L_m = l[B] / 1000; } break; }
});
var w = {}, x = 0, y = 0;
p.forEach(function (z) { w[z.L_m] = (w[z.L_m] || 0) + 1; x += z.L_mm; y += z.pecas_mm.reduce(function (A, B) { return A + B; }, 0); });
return { barras: p, porComprimento: w, aproveitamento: x ? y / x : 0, comprado_m: x / 1000, util_m: y / 1000, semBarra: o };
};
function f(g, h, i) {
var j = g.filter(function (q) { return q.especie === h.especie; });
var k = null;
j.forEach(function (q) {
var r = Math.min(q.b_mm, q.h_mm), s = Math.max(q.b_mm, q.h_mm);
if (r === h.b_mm && s > h.h_mm && (!k || s < Math.max(k.b_mm, k.h_mm))) k = q;
});
if (k) return { tipo: "refilar", de: k, fator: 1, texto: "refilar da " + (Math.min(k.b_mm, k.h_mm) / 10) + "×" + (Math.max(k.b_mm, k.h_mm) / 10) + " cm (" + k.fornecedor + ")" };
var l = i && i.comporGrupo;
if (l && h.grupos.length && h.grupos.every(function (q) { return l.test(q || ""); })) {
for (var m = 0; m < j.length; m++) {
var n = j[m], o = Math.min(n.b_mm, n.h_mm), p = Math.max(n.b_mm, n.h_mm);
if (p === h.h_mm && o * 2 === h.b_mm) return { tipo: "compor", de: n, fator: 2, texto: "2 peças " + (o / 10) + "×" + (p / 10) + " cm pregadas lado a lado (" + n.fornecedor + ")" };
}
}
return null;
}
b.listaDeCompra = function (g, h, i) {
i = i || {};
var j = {};
g.forEach(function (p) {
var q = Math.round(p.b_cm * 10), r = Math.round(p.h_cm * 10);
var s = p.especie + "|" + e(q, r);
if (!j[s]) j[s] = { especie: p.especie, b_mm: Math.min(q, r), h_mm: Math.max(q, r), cortes: [], ids: [], grupos: [] };
j[s].cortes.push(Math.round(p.comprimento_m * 1000));
j[s].ids.push(p.id);
if (j[s].grupos.indexOf(p.grupo) < 0) j[s].grupos.push(p.grupo);
});
var k = {}; (i.sobMedida || []).forEach(function (p) { k[p.especie] = p; });
var l = [], m = [], n = {};
Object.keys(j).sort().forEach(function (p) {
var q = j[p], r = b.acharSecao(h, q.especie, q.b_mm, q.h_mm);
var s = q.cortes.reduce(function (y, z) { return y + z; }, 0) / 1000;
var t = { especie: q.especie, secao: (q.b_mm / 10) + "×" + (q.h_mm / 10) + " cm", b_mm: q.b_mm, h_mm: q.h_mm, n: q.cortes.length, util_m: s,
volume_m3: s * q.b_mm * q.h_mm / 1e6, catalogo: r, plano: null, pendencia: null, origem: null, sobMedida: null };
var u = !r && i.refilar !== false ? f(h, q, i) : null;
if (u) {
r = u.de; t.origem = { tipo: u.tipo, texto: u.texto, de: (Math.min(r.b_mm, r.h_mm) / 10) + "×" + (Math.max(r.b_mm, r.h_mm) / 10) + " cm" };
var v = u.fator === 2 ? q.cortes.concat(q.cortes) : q.cortes;
t.catalogo = r; t.plano = b.planoDeCorte(v, r.comprimentos_m, i);
if (t.plano.semBarra.length) { t.pendencia = t.plano.semBarra.length + " peça(s) de " + t.secao + " maiores que a barra de " + r.comprimentos_m[r.comprimentos_m.length - 1] + " m — emenda ou fornecedor de barra longa"; m.push(t.pendencia); }
} else if (!r && k[q.especie]) {
var w = k[q.especie];
t.sobMedida = { fornecedor: w.fornecedor, unidade: "m³", obs: w.obs || null, maiorPeca_m: Math.max.apply(null, q.cortes) / 1000, cortes_m: q.cortes.map(function (y) { return y / 1000; }) };
if (!n[q.especie]) n[q.especie] = { especie: q.especie, fornecedor: w.fornecedor, nomeEspecie: w.nome || q.especie, volume_m3: 0, secoes: [], maiorPeca_m: 0, obs: w.obs || null };
n[q.especie].volume_m3 += t.volume_m3; n[q.especie].secoes.push(t.secao);
n[q.especie].maiorPeca_m = Math.max(n[q.especie].maiorPeca_m, t.sobMedida.maiorPeca_m);
} else if (!r) {
t.pendencia = "seção " + t.secao + " de " + q.especie + " sem fornecedor no catálogo — cadastrar serraria/fornecedor ou trocar a seção (decisão do RT)";
m.push(t.pendencia);
} else {
t.plano = b.planoDeCorte(q.cortes, r.comprimentos_m, i);
if (t.plano.semBarra.length) {
var x = t.plano.semBarra.length + " peça(s) de " + t.secao + " maiores que a barra de " + r.comprimentos_m[r.comprimentos_m.length - 1] + " m (" + t.plano.semBarra.map(function (y) { return (y / 1000).toFixed(2); }).join(", ") + " m) — emenda ou fornecedor de barra longa";
t.pendencia = x; m.push(x);
}
}
l.push(t);
});
var o = Object.keys(n).sort().map(function (p) { return n[p]; });
return { grupos: l, pendencias: m, cotacao: o };
};
if (typeof module !== "undefined" && module.exports) module.exports = b;
else a.MadMercado = b;
})(typeof window !== "undefined" ? window : this);
