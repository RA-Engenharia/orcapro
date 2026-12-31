/*RA:56f0ca7a6be6ebab11dbe8e00af3c06a:4a78c5cc6a6aed6d3c658f3a6e8aff72*/
(function (a) {
"use strict";
var b = { composicao: "Composição", insumo: "Insumo" };
var c = 30;
function d(h) { return Util.esc(h); }
function e(h) { return String(h || "").toUpperCase(); }
function f(h) {
h = String(h || "").trim();
var i = /^(\d{2})[\/\-](\d{4})$/.exec(h); if (i) return i[2] + "-" + i[1];
i = /^(\d{4})-(\d{2})/.exec(h); return i ? (i[1] + "-" + i[2]) : "";
}
var g = {
TIPOS: b,
MAX: c,
iso: f,
fmtMes: function (h) { var i = f(h); return i ? i.slice(5) + "/" + i.slice(0, 4) : String(h || ""); },
mesesDasBases: function (h, i) {
i = i || {};
var j = {}, k = [], l = {};
(i.excluidas || []).forEach(function (m) { j[e(m)] = 1; });
(h || []).forEach(function (m) {
var n = e(m && m.fonte);
if (!n || !m.ativa || j[n] || l[n]) return;
l[n] = 1;
var o = e(m.catId || n), p = e(m.uf), q = f(m.competencia);
var r = m.desonerado === true ? "desonerado" : (m.desonerado === false ? "onerado" : "");
var s = "fixo", t = [];
if (n === "SINAPI") { s = "sinapi"; t = (i.compsPorUf && i.compsPorUf[p]) || []; }
else if (i.temHistorico && i.temHistorico(o)) { s = "historico"; t = (i.conhecidas && i.conhecidas(o, p, r)) || []; }
var u = [];
t.concat(q ? [q] : []).forEach(function (v) { var w = f(v); if (w && u.indexOf(w) < 0) u.push(w); });
u.sort(function (v, w) { return v < w ? 1 : (v > w ? -1 : 0); });
if (u.length < 2) s = "fixo";
k.push({ fonte: n, catId: o, rotulo: String(m.label || n), uf: p, regime: r, atual: q, opcoes: u, acao: s });
});
return k;
},
mesesHtml: function (h, i) {
if (!h || !h.length) return "";
return h.map(function (j) {
var k = d(j.rotulo) + (j.uf ? " " + d(j.uf) : "");
if (j.acao === "fixo") return '<span class="mes-base" title="Só este mês está disponível para esta base">' + k + ' <b>' + d(j.atual ? g.fmtMes(j.atual) : "—") + '</b></span>';
return '<label class="mes-base">' + k + ' <select ' + i + '="' + d(j.fonte) + '" aria-label="Mês de referência da ' + k + '">' +
j.opcoes.map(function (l) { return '<option value="' + d(l) + '"' + (l === j.atual ? " selected" : "") + '>' + d(g.fmtMes(l)) + '</option>'; }).join("") +
'</select></label>';
}).join("");
},
novo: function (h, i, j, k, l) {
if (!h) return null;
return { etapa: String(h), sub: String(i || ""), apos: String(j || ""),
tipo: b[k] ? k : "composicao", fonte: e(l), termo: "", qtd: "" };
},
mostraApos: function (h, i, j, k) {
if (!h || !j) return false;
if (i === "item") return h.apos === j && (!k || h.etapa === k);
if (i === "fim") return !h.apos && !h.sub && h.etapa === j;
if (i === "sub") return !h.apos && h.sub === j && (!k || h.etapa === k);
return false;
},
chips: function (h, i) {
var j = {};
(i || []).forEach(function (m) { j[e(m)] = 1; });
var k = [{ fonte: "", rotulo: "Todas" }], l = {};
(h || []).forEach(function (m) {
var n = e(m && m.fonte);
if (!n || !m.ativa || j[n] || l[n]) return;
l[n] = 1;
k.push({ fonte: n, rotulo: String(m.label || n), mes: f(m.competencia) });
});
return k;
},
filtro: function (h, i, j) {
var k = h && h.fonte || "";
if (k && !(i || []).some(function (l) { return l.fonte === k; })) k = "";
return { max: c, fonte: k, excluirFontes: (j && j.length) ? j : null,
tipo: h && b[h.tipo] ? h.tipo : "composicao", desonerado: null };
},
normalizar: function (h, i) {
var j = [], k = i || c;
(h || []).forEach(function (l) {
if (j.length >= k || !l || !l.item || !l.item.codigo) return;
var m = l.item, n = Util.num(m.custoUnitario);
j.push({ pick: String(m.codigo) + "|" + String(l.fonte || "SINAPI"), codigo: String(m.codigo),
descricao: String(m.descricao || ""), unidade: String(m.unidade || ""), preco: n,
semPreco: !!l.semPrecoUF || !(n > 0), rotulo: String(l.label || l.fonte || ""), cor: String(l.cor || "sinapi") });
});
return j;
},
mover: function (h, i, j) {
if (!(j > 0)) return -1;
var k = (h < 0 ? (i > 0 ? -1 : j) : h) + i;
return Math.max(0, Math.min(j - 1, k));
},
placeholder: function (h, i) {
var j = "todas as bases";
(i || []).forEach(function (k) { if (k.fonte && k.fonte === (h && h.fonte)) j = k.rotulo; });
return "Buscar " + (h && h.tipo === "insumo" ? "insumo" : "composição") + " em " + j + " (código ou descrição)…";
},
linhaHtml: function (h, i, j, k, l) {
var m = "";
for (var n in b) {
m += '<button type="button" class="lr-tipo' + (h.tipo === n ? " on" : "") + '" data-acao="lr-tipo" data-tipo="' + n + '" aria-pressed="' + (h.tipo === n ? "true" : "false") + '">' + b[n] + '</button>';
}
var o = (i || []).map(function (p) {
var q = (p.fonte || "") === (h.fonte || "");
return '<button type="button" class="lr-chip' + (q ? " on" : "") + '" data-acao="lr-fonte" data-fonte="' + d(p.fonte) + '" aria-pressed="' + (q ? "true" : "false") + '"' +
(p.mes ? ' title="Mês de referência: ' + d(g.fmtMes(p.mes)) + '"' : "") + '>' + d(p.rotulo) + (p.mes ? ' <small>' + d(g.fmtMes(p.mes)) + '</small>' : "") + '</button>';
}).join("") + '<button type="button" class="lr-chip lr-outras" data-acao="lr-avancada" title="Abre a busca completa: outro banco, outro estado, oneração e instalar bases">+ Outras</button>';
return '<tr class="nt-lanc' + (l ? " oculta" : "") + '"' + (k ? ' data-etapa-linhas="' + d(k) + '"' : "") + '><td colspan="' + j + '">' +
'<div class="lr-caixa" role="search">' +
'<div class="lr-topo">' +
'<div class="lr-tipos" role="group" aria-label="Tipo de item">' + m + '</div>' +
'<div class="lr-chips" role="group" aria-label="Banco de preços">' + o + '</div>' +
'<span class="lr-acoes">' +
'<button type="button" class="lr-link" data-acao="lr-avancada" title="Busca completa (filtros de banco, estado e oneração)">Avançada</button>' +
'<button type="button" class="lr-link lr-x" data-acao="lr-fechar" title="Fechar (Esc)" aria-label="Fechar a busca">✕</button>' +
'</span>' +
'</div>' +
(function () {
var p = null;
(i || []).forEach(function (q) { if (q.fonte && q.fonte === h.fonte && q.meses) p = q.meses; });
return p ? '<div class="lr-meses"><span>Mês de referência:</span>' + g.mesesHtml([p], "data-lr-mes") + '</div>' : "";
})() +
'<div class="lr-campos">' +
'<input id="lr-q" class="lr-q" autocomplete="off" spellcheck="false" value="' + d(h.termo) + '" placeholder="' + d(g.placeholder(h, i)) + '" aria-label="Buscar item" aria-controls="lr-res">' +
'<input id="lr-qtd" class="lr-qtd" autocomplete="off" inputmode="decimal" value="' + d(h.qtd) + '" placeholder="Quant." title="Quantidade do item (pode deixar em branco e preencher depois na planilha)" aria-label="Quantidade">' +
'</div>' +
'<div id="lr-res" class="lr-res" role="listbox">' + g.dicaHtml(h.termo) + '</div>' +
'</div></td></tr>';
},
dicaHtml: function (h) {
return '<div class="lr-dica">' + (String(h || "").trim().length < 2
? "Digite ao menos 2 letras. <b>↑ ↓</b> escolhem, <b>Enter</b> lança logo abaixo, <b>Esc</b> fecha."
: "Procurando…") + '</div>';
},
resultadosHtml: function (h, i, j) {
if (String(j || "").trim().length < 2) return g.dicaHtml(j);
if (!h || !h.length) {
return '<div class="lr-dica">Nada encontrado para "' + d(j) + '" nesta base. Tente outra base, o outro tipo ou a busca <button type="button" class="lr-link" data-acao="lr-avancada">Avançada</button>.</div>';
}
return h.map(function (k, l) {
return '<div class="lr-item' + (l === i ? " on" : "") + '" role="option" aria-selected="' + (l === i ? "true" : "false") + '" data-acao="lr-pick" data-pick="' + d(k.pick) + '" data-i="' + l + '">' +
'<span class="lr-cod">' + d(k.codigo) + '</span>' +
'<span class="lr-desc">' + d(k.descricao) + '</span>' +
'<span class="lr-und">' + d(Util.unidadeExibir ? Util.unidadeExibir(k.unidade) : k.unidade) + '</span>' +
'<span class="lr-preco' + (k.semPreco ? " sem" : "") + '"' + (k.semPreco ? ' title="Sem preço nesta base: ao escolher, informe o custo unitário"' : "") + '>' + (k.semPreco ? "sem preço" : Util.fmtMoeda(k.preco)) + '</span>' +
'<span class="pill lr-base ' + d(k.cor) + '">' + d(k.rotulo) + '</span></div>';
}).join("");
}
};
a.LancRapido = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : this);
