/*RA:e14b256206740615a672ef13abdadcbb:858de9627d0d499476258944acf27c94*/
(function (a) {
"use strict";
function b(l) {
if (typeof Util !== "undefined" && Util.esc) return Util.esc(String(l == null ? "" : l));
return String(l == null ? "" : l).replace(/[&<>"']/g, function (m) {
return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
});
}
function c(l) {
l = Number(l) || 0;
try { return l.toLocaleString("pt-BR"); } catch (m) { return String(l); }
}
var d = {
login: "exige login gov.br", paga: "tabela paga", "sem-tabela": "não publica tabela",
"so-pdf": "só PDF", "versao-sem-mes": "versão sem mês", parcial: "um mês só em PDF de outro leiaute"
};
var e = { SETOP: "SETOP", SEINFRA: "SEINFRA-CE", FDE: "FDE", EMOP: "EMOP", CAEMA: "CAEMA", AGESUL: "AGESUL" };
function f(l) { return !!(l && typeof l === "object" && l.bases && typeof l.bases === "object" && !Array.isArray(l.bases)); }
function g(l) { var m = /^(\d{4})-(\d{2})$/.exec(String(l || "")); return m ? m[2] + "/" + m[1] : String(l || ""); }
function h(l, m, n) {
var o = f(l) ? l.bases[m] : null, p = {};
if (!o || typeof o !== "object") return [];
var q = Object.keys(o);
if (n) { if (!o[n]) return null; q = [n]; }
q.forEach(function (r) { (Array.isArray(o[r]) ? o[r] : []).forEach(function (s) { if (s && /^\d{4}-\d{2}$/.test(s.competencia)) p[s.competencia] = 1; }); });
return Object.keys(p).sort();
}
function i(l, m) {
var n = f(l) && Array.isArray(l.lacunas) ? l.lacunas : [];
for (var o = 0; o < n.length; o++) if (n[o] && String(n[o].base).toUpperCase() === String(m).toUpperCase()) return n[o];
return null;
}
function j(l) { return d[l && l.tipo] || "sem tabela oficial acessível"; }
var k = {
historico: function (l, m, n) {
var o = m && m.historico;
if (!f(o)) return { estado: "indisponivel", html: '<small class="p3-hist p3-hist-nd">histórico indisponível agora</small>' };
var p = h(o, l, n);
if (p === null) return { estado: "sem-uf", html: '<small class="p3-hist p3-hist-0">sem histórico para ' + b(n) + ' no servidor</small>' };
if (!p.length) return { estado: "sem", html: '<small class="p3-hist p3-hist-0">sem histórico no servidor</small>' };
var q = p.length;
return { estado: "ok", n: q, de: p[0], ate: p[q - 1], html: '<small class="p3-hist p3-hist-ok" title="competências que o servidor da RA tem para baixar">' + q + (q === 1 ? " mês: " : " meses: ") + g(p[0]) + (q > 1 ? " → " + g(p[q - 1]) : "") + "</small>" };
},
lacunaLinha: function (l, m) {
var n = e[l], o = n ? i(m && m.historico, n) : null;
if (!o) return "";
return '<small class="p3-hist p3-lac" title="' + b(o.motivo) + '">lacuna: ' + b(j(o)) + "</small>";
},
blocoLacunas: function (l) {
var m = l && l.historico;
if (!f(m)) return '<p class="p3-rodape p3-hist-nd">Histórico de meses indisponível agora (sem resposta do servidor). As bases continuam funcionando com a versão instalada.</p>';
var n = Array.isArray(m.lacunas) ? m.lacunas : [];
if (!n.length) return "";
var o = '<div class="p3-lacunas"><b>Bases sem histórico oficial acessível</b><ul>';
n.forEach(function (p) { if (p && p.base) o += "<li><b>" + b(p.base) + (p.uf && p.uf !== "BR" ? " (" + b(p.uf) + ")" : "") + "</b> — " + b(j(p)) + "</li>"; });
return o + "</ul></div>";
},
estadoInicial: function (l, m) {
l = l || {};
var n = l.instaladas || {};
var o = {};
(m || []).forEach(function (r) { o[String(r).toUpperCase()] = 1; });
var p = [], q = {};
BasesCat.CATALOGO.forEach(function (r) {
var s = BasesCat.avaliar(r, l);
q[r.id] = 1;
p.push({
catId: r.id,
fora: false,
marcada: r.principal ? true : (s.instalada && !o[r.id]),
sel: (n[r.id] && n[r.id].sel) || BasesCat.selPadrao(r.id, l)
});
});
Object.keys(n).forEach(function (r) {
if (q[r]) return;
p.push({ catId: r, fora: true, marcada: !o[r], sel: null });
});
return { linhas: p, mostrarAusentes: false };
},
linhaDe: function (l, m) {
for (var n = 0; n < l.linhas.length; n++) { if (l.linhas[n].catId === m) return l.linhas[n]; }
return null;
},
_select: function (l, m, n, o, p) {
var q = BasesCat.opcoesDoEixo(l, m, o);
if (!q.length) return "";
var r = (l.principal && m.id === "uf") ? ' id="ow-uf"' : "";
var s = '<select class="p3-sel"' + r + ' data-eixo="' + b(m.id) + '" data-eixo-base="' + b(l.id) + '"' +
(p ? "" : " disabled") +
' aria-label="' + b(m.rotulo + " de " + l.nome) + '">';
q.forEach(function (t) {
s += '<option value="' + b(t.v) + '"' + (String(t.v) === String(n) ? " selected" : "") + ">" + b(t.r || t.v) + "</option>";
});
return s + "</select>";
},
_linha: function (l, m, n) {
var o = this;
var p = BasesCat.avaliar(l, n);
var q = this.linhaDe(m, l.id) || { marcada: false, sel: null };
var r = p.podeUsar;
var s = r && q.marcada;
var t = !!l.principal;
var u = '<td class="p3-c-base">';
if (r) {
u += '<label class="p3-marca"><input type="checkbox" data-base="' + b(l.id) + '"' +
(s ? " checked" : "") + (t ? " disabled" : "") +
' aria-label="usar ' + b(l.nome) + ' neste orçamento"> ' +
'<b>' + b(l.nome) + "</b></label>";
} else {
u += '<span class="p3-marca p3-off"><b>' + b(l.nome) + "</b></span>";
}
u += '<small title="' + b(l.orgao) + '">' + b(l.orgao) + "</small>";
if (p.instalada) u += '<small class="p3-itens">' + c(p.itensInstalados) + " itens instalados</small>";
else if (r && l.itens) u += '<small class="p3-itens">' + c(l.itens) + " itens</small>";
u += "</td>";
var v = '<td class="p3-c-local">';
var w = (l.eixos || []).filter(function (z) {
if (l.principal && z.id === "uf") return true;
return BasesCat.opcoesDoEixo(l, z, n).length > 1;
});
if (r && w.length) {
w.forEach(function (z) {
v += o._select(l, z, (q.sel || {})[z.id], n, s && !m.somenteMarcar);
});
} else {
v += '<span class="p3-fixo">' + b(l.localRotulo || l.uf || "—") + "</span>";
}
v += "</td>";
var x = '<td class="p3-c-versao">';
if (t) {
x += '<select id="ow-comp" class="p3-sel" aria-label="competência do SINAPI"><option value="' + b(p.versao) + '">' + b(BasesCat.fmtVersao(p.versao)) + "</option></select>" +
'<small class="ow-hint" id="ow-comp-hint"></small>';
} else if (r) {
x += '<span class="p3-versao">' + b(BasesCat.fmtVersao(p.versao) || "—") + "</span>";
if (p.versaoOrigem === "pacote") x += '<small>vem no app</small>';
if (p.temNova) x += '<small class="p3-nova">há ' + b(BasesCat.fmtVersao(p.versaoServidor)) + ' no servidor — atualize em Tabelas</small>';
} else {
x += '<span class="p3-fixo">—</span>';
}
if (r || p.instalada) x += o.historico(l.id, n, (q.sel || {}).uf).html;
x += o.lacunaLinha(l.id, n);
x += "</td>";
var y = '<td class="p3-c-sit"><span class="p3-selo p3-g' + p.grau + '">' + b(p.rotulo) + "</span>";
if (p.coletaServidor) y += "<small>" + b(p.coletaServidor) + "</small>";
if (p.atualizacaoCliente) y += "<small>" + b(p.atualizacaoCliente) + "</small>";
if (p.nota) y += '<small class="p3-nota" title="' + b(p.nota) + '">' + b(p.nota) + "</small>";
y += "</td>";
return '<tr class="p3-lin' + (s ? " p3-on" : "") + (r ? "" : " p3-ausente") + '" data-lin="' + b(l.id) + '">' + u + v + x + y + "</tr>";
},
_linhaAusente: function (l, m) {
return '<tr class="p3-lin p3-ausente" data-lin="' + b(l.id) + '">' +
'<td class="p3-c-base"><span class="p3-marca p3-off"><b>' + b(l.nome) + "</b></span>" +
'<small title="' + b(l.orgao) + '">' + b(l.orgao) + "</small></td>" +
'<td class="p3-c-local"><span class="p3-fixo">' + b(l.uf) + "</span></td>" +
'<td class="p3-c-versao"><span class="p3-fixo">—</span>' + this.lacunaLinha(l.id, m) + '</td>' +
'<td class="p3-c-sit"><span class="p3-selo p3-g1">Ainda não distribuímos</span>' +
"<small>Dá para usar hoje: importe a planilha oficial do órgão em Tabelas, depois de criar o orçamento.</small></td></tr>";
},
_linhaFora: function (l, m) {
var n = this.linhaDe(m, l.fonte) || { marcada: true };
return '<tr class="p3-lin' + (n.marcada ? " p3-on" : "") + '" data-lin="' + b(l.fonte) + '">' +
'<td class="p3-c-base"><label class="p3-marca"><input type="checkbox" data-base="' + b(l.fonte) + '"' + (n.marcada ? " checked" : "") +
' aria-label="usar ' + b(l.label || l.fonte) + ' neste orçamento"> <b>' + b(l.label || l.fonte) + "</b></label>" +
'<small>Importada por você</small><small class="p3-itens">' + c(l.total) + " itens</small></td>" +
'<td class="p3-c-local"><span class="p3-fixo">' + b(l.uf || "—") + "</span></td>" +
'<td class="p3-c-versao"><span class="p3-versao">' + b(BasesCat.fmtVersao(l.competencia) || "—") + "</span></td>" +
'<td class="p3-c-sit"><span class="p3-selo p3-g2">Instalada</span><small>Você mantém esta base atualizada.</small></td></tr>';
},
tabela: function (l, m, n) {
m = m || {};
var o = this;
var p = '<div class="p3-wrap"><table class="p3-tab"><thead><tr>' +
"<th>Base</th><th>Local</th><th>Versão</th><th>Situação</th></tr></thead>";
BasesCat.REGIOES.forEach(function (s) {
var t = BasesCat.CATALOGO.filter(function (w) { return w.regiao === s.id; });
var u = l.mostrarAusentes ? BasesCat.AUSENTES.filter(function (w) { return w.regiao === s.id; }) : [];
if (!t.length && !u.length) return;
var v = t.length + u.length;
p += '<tbody class="p3-grupo"><tr class="p3-cab"><td colspan="4">' + b(s.titulo) +
' <small>' + v + (v === 1 ? " banco" : " bancos") + "</small></td></tr>";
t.forEach(function (w) { p += o._linha(w, l, m); });
u.forEach(function (w) { p += o._linhaAusente(w, m); });
p += "</tbody>";
});
var q = (n || []).filter(function (s) {
return s.fonte !== "SINAPI" && !BasesCat.get(s.fonte);
});
if (q.length) {
p += '<tbody class="p3-grupo"><tr class="p3-cab"><td colspan="4">Instaladas por você <small>' + q.length +
(q.length === 1 ? " banco" : " bancos") + "</small></td></tr>";
q.forEach(function (s) { p += o._linhaFora(s, l); });
p += "</tbody>";
}
p += "</table>";
p += o.blocoLacunas(m);
var r = BasesCat.AUSENTES.length;
p += '<button type="button" class="p3-toggle" data-p3-toggle="1">' +
(l.mostrarAusentes ? "Ocultar" : "Ver") + " os " + r + " bancos que ainda não distribuímos</button>";
p += '<p class="p3-rodape">Desmarcar tira o banco das buscas que <b>lançam item neste orçamento</b> — busca de itens, Escopo Inteligente e Parede-Cebola. Não desinstala nada, não afeta os outros orçamentos, o banco de insumos nem as suas composições próprias. Banco instalado depois entra sozinho.</p>';
return p + "</div>";
},
plano: function (l, m) {
var n = 0, o = [];
(l.linhas || []).forEach(function (p) {
if (!p.marcada || p.fora) return;
var q = BasesCat.get(p.catId); if (!q) return;
var r = BasesCat.avaliar(q, m);
if (!r.podeUsar || r.instalada) return;
o.push(p.catId);
n += Number(q.pesoMb) || 0;
});
return { baixar: o, mb: Math.round(n * 10) / 10 };
},
coletar: function (l, m) {
var n = [], o = [];
var p = (m && m.instaladas) || {};
(l.linhas || []).forEach(function (q) {
var r = BasesCat.get(q.catId);
var s = q.fora || (r && BasesCat.avaliar(r, m).podeUsar);
if (!s) return;
if (q.catId === "SINAPI") return;
if (q.marcada) { n.push({ catId: q.catId, sel: q.sel || null }); return; }
if (p[q.catId] || q.fora) o.push(q.catId);
});
return { usar: n, excluir: o };
}
};
a.BasesUI = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
