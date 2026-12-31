/*RA:cb1f47100bf217df098c1367880c5fc4:ca29f55ef1fbeb92d4d973fea5146d75*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) { } } return null; }
function c(m) { return Array.isArray(m) ? m : []; }
function d(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(m, n) { return m ? d(m) : '<span class="ph">[' + n + "]</span>"; }
function f(m, n) { if (m == null || !isFinite(m)) return "-"; return (Math.round(m * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
var g = { ok: ["ok", "OK"], atencao: ["alerta-tx", "RESSALVA"], falha: ["falha", "NÃO"], pendente: ["na", "PENDENTE"] };
function h(m) {
return '<table class="t"><thead><tr><th>Verificação</th><th class="n">Exigido</th><th class="n">Disponível</th><th>Un.</th><th class="n">Razão</th><th>Situação</th><th>Norma e fonte</th></tr></thead><tbody>' +
c(m.verificacoes).map(function (n) {
var o = g[n.sit] || g.pendente, p = Math.abs(n.solicitante) < 10 ? 3 : 1;
return "<tr" + (n.sit === "falha" ? ' class="linha-falha"' : (n.sit === "atencao" ? ' class="linha-alerta"' : "")) + "><td>" + d(n.nome) + (n.obs ? '<br><span class="nota">' + d(n.obs) + "</span>" : "") + "</td>" +
'<td class="n">' + f(n.solicitante, p) + '</td><td class="n">' + f(n.resistente, p) + "</td><td>" + d(n.unidade) + '</td><td class="n">' + f(n.razao, 2) + '</td><td><span class="' + o[0] + '">' + o[1] + "</span></td>" +
"<td>" + [d([n.norma, n.item].filter(Boolean).join(" ")), n.fonte ? '<span class="nota">' + d(n.fonte) + "</span>" : ""].filter(Boolean).join("<br>") + "</td></tr>";
}).join("") + "</tbody></table>";
}
function i(m) {
if (!m || !c(m.linhas).length) return "<p>Sem armadura detalhada.</p>";
return '<table class="t"><thead><tr><th>Pos.</th><th>Elemento</th><th>Aço</th><th class="n">Ø (mm)</th><th class="n">Qtd.</th><th class="n">Comp. (cm)</th><th class="n">Total (m)</th><th class="n">kg</th></tr></thead><tbody>' +
m.linhas.map(function (n) { return "<tr><td>" + d(n.id) + "</td><td>" + d(n.elemento + " — " + n.nome) + "</td><td>" + d(n.aco) + '</td><td class="n">' + f(n.phi, 1) + '</td><td class="n">' + n.qtd + '</td><td class="n">' + f(n.comprimentoCm, 0) + '</td><td class="n">' + f(n.totalM, 1) + '</td><td class="n">' + f(n.kg, 1) + "</td></tr>"; }).join("") +
'<tr class="tot"><td colspan="7">Total (sem perdas)</td><td class="n">' + f(m.totalKg, 1) + "</td></tr></tbody></table>";
}
function j(m, n) { m = c(m); return m.length ? "<ul>" + m.map(function (o) { return "<li>" + d(o) + "</li>"; }).join("") + "</ul>" : "<p>" + n + "</p>"; }
function k(m) {
m = m || {};
var n = m.resultado;
if (!n || n.ok === false) return { ok: false, motivo: (n && n.motivo) || "Rode o Calcular antes do memorial.", html: "" };
var o = m.obra || {}, p = m.responsavel || {}, q = m.data || "", r = "Memorial de cálculo — " + (m.titulo || "Elemento estrutural");
var s = b("MadMemorial", "./madmemorial.js"), t = s && s._i;
var u = t ? t.css({ obraNome: o.nome || "[OBRA]", rp: { empresa: "RA Engenharia", nome: p.nome, crea: p.crea }, num: "", rev: "R00" }).split(" — Estrutura de madeira").join(" — " + (m.titulo || "")) : "body{font:10pt Arial}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:2px 4px}";
var v = [{ titulo: "Situação e premissas", html:
'<div class="caixa ' + (n.status === "vermelho" ? "erro" : (n.status === "laranja" ? "alerta" : "")) + '"><b style="color:' + d(n.cor) + '">' + d(n.situacao) + "</b></div>" +
'<table class="t ficha"><tbody>' + c(n.premissas).map(function (A) { return "<tr><td>" + d(A.nome) + "</td><td>" + d(A.valor) + (A.fonte ? '<br><span class="nota">' + d(A.fonte) + "</span>" : "") + "</td></tr>"; }).join("") + "</tbody></table>" }]
.concat(c(m.secoes))
.concat([{ titulo: "Verificações", html: h(n) }])
.concat(c(m.figuras).length ? [{ titulo: "Desenhos", html: m.figuras.map(function (A) { return '<figure class="fig">' + A.svg + "<figcaption>" + d(A.titulo) + "</figcaption></figure>"; }).join("") }] : [])
.concat([{ titulo: m.tituloQuantidades || "Aço e quantitativos", html: (m.tituloQuantidades ? "" : i(m.tabela)) + (c(m.quantitativos).length ? '<table class="t ficha"><tbody>' + m.quantitativos.map(function (A) { return "<tr><td>" + d(A[0]) + "</td><td>" + d(A[1]) + "</td></tr>"; }).join("") + "</tbody></table>" : "") },
{ titulo: "Pendências, avisos e normas", html: "<h3>Pendências</h3>" + j(n.pendencias, "Nenhuma.") + "<h3>Avisos</h3>" + j(n.avisos, "Nenhum.") + "<h3>Normas</h3>" + j(n.normas, "-") + "<h3>Fontes</h3>" + j(m.fontes, "-") }]);
var w = '<section class="capa"><div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>' + d(m.titulo || "") + "</h1></div>" +
'<div class="capa-arte"></div><table class="capa-ficha"><tbody><tr><td>Obra</td><td>' + e(o.nome, "OBRA") + "</td></tr><tr><td>Endereço</td><td>" + e(o.endereco, "ENDEREÇO") + "</td></tr><tr><td>Responsável técnico</td><td>" + e(p.nome, "NOME") + " — CREA " + e(p.crea, "Nº") + "</td></tr><tr><td>Data</td><td>" + e(q, "DATA") + "</td></tr><tr><td>Situação do cálculo</td><td>" + d(n.situacao) + "</td></tr></tbody></table>" +
'<div class="nota" style="margin-top:3mm">' + d(n.rotulo) + "</div></section>";
var x = v.map(function (A, B) { return '<section class="sec"><h2><span class="num">' + (B + 1) + "</span>" + d(A.titulo) + "</h2>" + A.html + "</section>"; }).join("");
var y = '<div class="assin-grade"><div class="assin"><div class="assin-linha"></div><div>' + e(p.nome, "NOME") + "</div><div>CREA " + e(p.crea, "Nº") + '</div><div class="assin-tit">Responsável técnico</div></div></div>';
var z = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + d(r) + "</title><style>" + u + "</style></head><body>" + w + x + y + "</body></html>";
return { ok: true, html: z, titulo: r, secoes: v.length };
}
var l = { gerar: k };
a.NativMemorial = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
