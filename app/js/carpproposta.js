/*RA:1aa006cf3db6c3a23cf0d9e565d6dff0:8cb53fe7c678276b2a8f943c2f1f7ee4*/
(function (a) {
"use strict";
var b = {};
function c(p) { return String(p == null ? "" : p).trim(); }
function d(p) { return Array.isArray(p) ? p : []; }
function e(p) {
if (a.Util && a.Util.esc) return a.Util.esc(p == null ? "" : p);
return String(p == null ? "" : p).replace(/[&<>"']/g, function (q) {
return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[q];
});
}
function f(p) {
if (typeof p === "number") return isFinite(p) ? p : 0;
if (a.Util && a.Util.parseNum) { var q = a.Util.parseNum(p); return isFinite(q) ? q : 0; }
return parseFloat(String(p).replace(",", ".")) || 0;
}
function g(p) {
if (a.Util && a.Util.fmtMoeda) return a.Util.fmtMoeda(f(p));
return "R$ " + f(p).toFixed(2).replace(".", ",");
}
function h(p) {
if (a.Carpintaria && a.Carpintaria.rotuloGrupo) return a.Carpintaria.rotuloGrupo(p);
return c(p) || "Outras despesas";
}
function i(p) {
var q = c(p) || "m²";
return q.replace(/^m2$/i, "m²").replace(/^m3$/i, "m³");
}
function j(p) {
if (a.Util && a.Util.fmtNum) return a.Util.fmtNum(f(p), 2);
return f(p).toFixed(2).replace(".", ",");
}
function k(p) {
if (a.Util && a.Util.fmtDia) return a.Util.fmtDia(p);
var q = c(p).slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);
return q ? q[3] + "/" + q[2] + "/" + q[1] : c(p);
}
function l(p) {
if (a.Dinheiro && a.Dinheiro.paraCentavos) return a.Dinheiro.paraCentavos(p);
return Math.round(f(p) * 100);
}
function m(p) {
if (a.Dinheiro && a.Dinheiro.paraReais) return a.Dinheiro.paraReais(p);
return Math.round(Number(p) || 0) / 100;
}
function n(p, q) {
if (a.Dinheiro && a.Dinheiro.ratear) return a.Dinheiro.ratear(p, q);
var r = q.reduce(function (v, w) { return v + w; }, 0);
if (!(r > 0)) return q.map(function () { return 0; });
var s = q.map(function (v) { return Math.floor(p * v / r); });
var t = p - s.reduce(function (v, w) { return v + w; }, 0);
for (var u = 0; u < t; u++) s[u % s.length] += 1;
return s;
}
b.CAMPOS = [
{ id: "condicoesPagamento", nome: "Condições de pagamento", obrigatorio: true,
dica: "Ex.: 40% na assinatura, 30% na entrega do material, 30% na conclusão" },
{ id: "prazoExecucao", nome: "Prazo de execução",
dica: "Ex.: 15 dias úteis a partir da liberação da obra" },
{ id: "incluso", nome: "Está incluso", multi: true,
dica: "Uma linha por item" },
{ id: "excluso", nome: "NÃO está incluso", multi: true,
dica: "Uma linha por item — é o que evita discussão depois" },
{ id: "garantia", nome: "Garantia",
dica: "Ex.: 5 anos contra defeito de fabricação e montagem" },
{ id: "observacoes", nome: "Observações", multi: true }
];
b.comercial = function (p, q) {
var r = p || {}, s = q || {};
var t = {};
b.CAMPOS.forEach(function (u) {
var v = c(r[u.id]);
t[u.id] = v || c(s[u.id]);
});
return t;
};
b.validar = function (p, q) {
var r = b.comercial(p, q);
var s = [];
b.CAMPOS.forEach(function (t) {
if (t.obrigatorio && !r[t.id]) s.push("Falta preencher: " + t.nome + ".");
});
return s;
};
b.blocos = function (p) {
var q = f(p && p.vendaMadeira);
var r = f(p && p.moBase);
var s = (p && p.parametros) || {};
var t = f(p && p.acrescimoFaixa);
var u = f(p && p.acrescimoDetalhe);
var v = (s.incideAcrescimo === "total" ? t : 0)
+ (s.incideDetalhe === "total" ? u : 0);
var w = (s.incideAcrescimo === "mo" ? t : 0)
+ (s.incideDetalhe === "mo" ? u : 0);
var x = f(p && p.totalExtras);
var y = [q, r];
if (s.incideExtra === "dentro") y.push(x);
var z = n(l(v), y);
var A = l(q) + z[0];
var B = l(r) + l(w) + z[1];
var C = l(x) + (z[2] || 0);
function D(F, G) {
var H = F.map(function (J) { return f(J.subtotal); });
var I = n(G, H);
return F.map(function (J, K) {
var L = m(I[K]);
var M = f(J.qtd);
return {
descricao: J.descricao || J.servico || "",
unidade: J.unidade || "",
grupo: J.grupo || "",
qtd: M,
unitario: M > 0 ? Math.round((L / M) * 100) / 100 : L,
total: L
};
});
}
function E(F) {
return d(F).filter(function (G) { return !G.semPreco; });
}
return {
madeira: D(E(p && p.linhasMadeira), A),
mo: D(E(p && p.linhasMO), B),
extras: D(E(p && p.linhasExtra), C),
totalMadeira: m(A),
totalMO: m(B),
totalExtras: m(C),
total: m(A + B + C),
acrescimoFaixa: t,
acrescimoDetalhe: u
};
};
b.porGrupo = function (p) {
var q = [], r = {};
d(p).forEach(function (s) {
var t = c(s && s.grupo) || "outro";
if (!r[t]) { r[t] = []; q.push(t); }
r[t].push(s);
});
return q.map(function (s) {
var t = 0;
r[s].forEach(function (u) { t += f(u.total); });
return { grupo: s, linhas: r[s], total: Math.round(t * 100) / 100 };
});
};
b.gerar = function (p, q, r) {
var s = p || {}, t = q || {}, u = r || {};
var v = t.resultado || {};
var w = b.blocos(v);
var x = b.comercial(s, t.padrao);
var y = t.empresa || {};
var z = c(y.nome) || "Sua Empresa";
var A = c(t.logoHTML) || "";
var B = c(t.hojeISO) || "";
var C = t.validade || {};
function D(N, O) {
var P = c(t.marcaDagua);
var Q = c(t.rodape);
return '<section class="pg interna">' + (P ? '<div class="wm">' + e(P) + "</div>" : "")
+ '<h2 class="pg-tit">' + e(N) + "</h2>" + O
+ (Q ? '<div class="pg-rod">' + e(Q) + "</div>" : "") + "</section>";
}
function E(N, O) {
if (!N.length) return '<p class="nota">—</p>';
return '<table class="prop-tbl"><thead><tr><th>' + e(O) + "</th>"
+ '<th class="r">Qtd</th><th>Un.</th><th class="r">Valor unit.</th><th class="r">Total</th></tr></thead><tbody>'
+ N.map(function (P) {
return "<tr><td>" + e(P.descricao) + '</td><td class="r">' + j(P.qtd) + "</td><td>"
+ e(P.unidade) + '</td><td class="r">' + g(P.unitario) + '</td><td class="r">' + g(P.total) + "</td></tr>";
}).join("") + "</tbody></table>";
}
function F(N) {
var O = c(N).split(/\r?\n/).filter(function (P) { return P.trim(); });
if (!O.length) return "";
return "<ul>" + O.map(function (P) { return "<li>" + e(P.trim().replace(/;$/, "")) + "</li>"; }).join("") + "</ul>";
}
var G = [];
var H = 0;
function I(N) { H += 1; return H + ". " + N; }
function J(N, O) { return '<div class="ci-row"><span>' + e(N) + "</span><b>" + e(O) + "</b></div>"; }
G.push('<section class="pg capa">'
+ '<div class="capa-top">' + (A || '<div class="logo-ph">' + e(z) + "</div>") + "</div>"
+ '<div class="capa-mid"><div class="kicker">PROPOSTA COMERCIAL</div>'
+ "<h1>" + e(c(s.titulo) || "Proposta") + "</h1>"
+ '<div class="capa-obra">' + e(c(t.obraNome) || "Obra a definir") + "</div></div>"
+ '<div class="capa-info">'
+ J("Cliente", c(t.clienteNome) || "—")
+ J("Proposta nº", c(t.numero) || c(s.id).slice(-6).toUpperCase())
+ J("Data", k(c(s.data) || B))
+ J("Validade", (C.dias || 30) + " dias"
+ (C.aplicavel && C.restam != null ? (C.vencida ? " · VENCIDA" : " · vence em " + C.restam + " dia(s)") : ""))
+ '<div class="ci-row"><span>Valor total</span><b style="color:var(--p-verde)">' + g(w.total) + "</b></div>"
+ "</div>"
+ '<div class="capa-rod">' + e(z)
+ (c(y.cnpj) ? " · CNPJ " + e(y.cnpj) : "")
+ (c(y.endereco) ? " · " + e(y.endereco) : (c(y.cidade) ? " · " + e(y.cidade) : ""))
+ (c(t.credito) ? " · " + e(t.credito) : "") + "</div>"
+ "</section>");
var K = w.mo.map(function (N) { return N.descricao; }).filter(Boolean);
G.push(D(I("Apresentação e escopo"),
"<p>A <b>" + e(z) + "</b> apresenta a proposta para a execução dos serviços descritos abaixo, "
+ "com fornecimento de material e mão de obra.</p>"
+ (K.length
? "<p>O escopo contempla: <b>" + e(K.join(" · ")) + "</b>"
+ (f(v.metragem) > 0 ? ", totalizando <b>" + j(v.metragem) + " " + e(i((v.parametros || {}).unidadeMO)) + "</b>" : "")
+ ".</p>"
: "")
+ (x.prazoExecucao ? "<p><b>Prazo de execução:</b> " + e(x.prazoExecucao) + "</p>" : "")));
var L = "";
if (w.mo.length) L += "<h3>Mão de obra</h3>" + E(w.mo, "Serviço")
+ '<p class="nota" style="text-align:right">Subtotal de mão de obra: <b>' + g(w.totalMO) + "</b></p>";
if (w.madeira.length) L += "<h3>Material</h3>" + E(w.madeira, "Item")
+ '<p class="nota" style="text-align:right">Subtotal de material: <b>' + g(w.totalMadeira) + "</b></p>";
if (w.extras.length) {
b.porGrupo(w.extras).forEach(function (N) {
L += "<h3>" + e(h(N.grupo)) + "</h3>" + E(N.linhas, "Descrição");
});
L += '<p class="nota" style="text-align:right">Subtotal de mobilização e insumos: <b>'
+ g(w.totalExtras) + "</b></p>";
}
L += '<table class="prop-tbl"><tfoot><tr><td><b>TOTAL DA PROPOSTA</b></td>'
+ '<td class="r"><b>' + g(w.total) + "</b></td></tr></tfoot></table>";
if (u.detalharAcrescimos && (w.acrescimoFaixa > 0 || w.acrescimoDetalhe > 0)) {
L += '<p class="nota">Formação do preço: '
+ (w.acrescimoFaixa > 0 ? "acréscimo de obra de menor metragem (" + g(w.acrescimoFaixa) + ")" : "")
+ (w.acrescimoFaixa > 0 && w.acrescimoDetalhe > 0 ? " e " : "")
+ (w.acrescimoDetalhe > 0 ? "detalhes arquitetônicos (" + g(w.acrescimoDetalhe) + ")" : "")
+ " já incluídos nos valores acima.</p>";
}
G.push(D(I("O que será executado"), L));
if (x.incluso || x.excluso) {
G.push(D(I("Está incluso / Não está incluso"),
'<div class="cols"><div><h3>Incluso</h3>' + (F(x.incluso) || '<p class="nota">—</p>') + "</div>"
+ "<div><h3>Não incluso</h3>" + (F(x.excluso) || '<p class="nota">—</p>') + "</div></div>"));
}
G.push(D(I("Condições comerciais"),
'<div class="bloco"><h3>Pagamento</h3><p>' + e(x.condicoesPagamento) + "</p></div>"
+ '<div class="bloco"><h3>Validade</h3><p>Esta proposta é válida por <b>' + (C.dias || 30)
+ " dias</b> a contar da data de emissão. Vencido o prazo, os valores são refeitos com os preços "
+ "vigentes na data.</p></div>"
+ (x.garantia ? '<div class="bloco"><h3>Garantia</h3><p>' + e(x.garantia) + "</p></div>" : "")
+ (x.observacoes ? '<div class="bloco"><h3>Observações</h3>' + (F(x.observacoes) || "<p>" + e(x.observacoes) + "</p>") + "</div>" : "")
+ '<div class="assinaturas"><div class="assin"><div class="linha-assin"></div>' + e(z)
+ "<br><span>Contratada</span></div>"
+ '<div class="assin"><div class="linha-assin"></div>' + e(c(t.clienteNome) || "Contratante")
+ "<br><span>Contratante</span></div></div>"));
var M = u.previa
? '<div class="no-print" style="background:#fff7ed;border:1px solid #fdba74;color:#7c2d12;padding:10px 14px;'
+ 'border-radius:10px;margin:0 auto 12px;max-width:210mm;font-size:13px">'
+ "<b>Prévia.</b> Esta proposta ainda não foi fechada: os preços seguem o cadastro de hoje e "
+ "podem mudar. Feche a proposta para congelar os valores antes de enviar.</div>"
: "";
return { html: M + G.join(""), blocos: w, comercial: x };
};
b.PALAVRAS_PROIBIDAS = [
"custo de compra", "preço de compra", "margem de", "lucro", "custo unit"
];
function o(p) {
return String(p == null ? "" : p)
.replace(/[\u00a0\u2007\u202f]/g, " ")
.replace(/\s+/g, " ");
}
b.auditar = function (p, q) {
var r = [];
var s = o(p);
var t = s.toLowerCase();
b.PALAVRAS_PROIBIDAS.forEach(function (v) {
if (t.indexOf(v) > -1) r.push({ tipo: "palavra", achado: v });
});
var u = [];
d(q && q.linhasMadeira).forEach(function (v) {
if (v && v.custoUnit != null) {
u.push({ v: f(v.custoUnit), o: "custo unitário de " + (v.descricao || "um item") });
if (f(v.qtd) > 0) u.push({ v: f(v.custoUnit) * f(v.qtd), o: "custo total de " + (v.descricao || "um item") });
}
});
if (q && q.custoMadeira != null) u.push({ v: f(q.custoMadeira), o: "custo total da madeira" });
if (q && q.lucroMadeira != null && f(q.lucroMadeira) > 0) u.push({ v: f(q.lucroMadeira), o: "lucro da madeira" });
d(q && q.linhasExtra).forEach(function (v) {
if (!v || !v.comMargem || v.custoUnit == null) return;
u.push({ v: f(v.custoUnit), o: "custo unitário de " + (v.descricao || "um insumo") });
if (f(v.qtd) > 0) u.push({ v: f(v.custoUnit) * f(v.qtd), o: "custo total de " + (v.descricao || "um insumo") });
});
if (q && f(q.custoExtras) > 0) u.push({ v: f(q.custoExtras), o: "custo dos insumos comprados" });
if (q && f(q.lucroExtras) > 0) u.push({ v: f(q.lucroExtras), o: "lucro dos insumos" });
u.forEach(function (v) {
if (!(v.v > 0)) return;
var w = g(v.v);
if (s.indexOf(o(w)) < 0) return;
var x = false;
var y = b.blocos(q);
[y.total, y.totalMO, y.totalMadeira, y.totalExtras].concat(
y.madeira.map(function (z) { return z.total; }),
y.madeira.map(function (z) { return z.unitario; }),
y.mo.map(function (z) { return z.total; }),
y.mo.map(function (z) { return z.unitario; }),
y.extras.map(function (z) { return z.total; }),
y.extras.map(function (z) { return z.unitario; })
).forEach(function (z) { if (g(z) === w) x = true; });
if (!x) r.push({ tipo: "numero", achado: w, motivo: v.o });
});
return r;
};
a.CarpProposta = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
