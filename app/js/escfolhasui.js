/*RA:241f02ddd40127cb32d10269fe24e593:fd0d78ce81d2584147c5086e8d6098fd*/
(function (a) {
"use strict";
function b() { return a.EscFolhas || (typeof require === "function" ? require("./escfolhas.js") : null); }
function c(n) { return Array.isArray(n) ? n : []; }
function d(n) { return n == null ? "" : String(n); }
function e(n) { return d(n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var f = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "art", "data", "nota"];
function g(n, o, p, q, r) { return '<label style="display:block;margin:2px 0">' + e(o) + ' <input data-esf="' + n + '" value="' + e(p) + '" style="width:' + (q || "100%") + '"' + (r ? ' placeholder="' + e(r) + '"' : "") + "></label>"; }
function h(n, o, p) {
var q = b(); if (!q) return ""; var r = q.normalizar(n); if (!n && p) ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro"].forEach(function (t) { r[t] = d(p[t]); });
function s(t, u, v, w) { return '<select data-esf="' + t + '">' + (w ? '<option value="">Automática</option>' : "") + u.map(function (x) { return '<option value="' + x + '"' + (v === x ? " selected" : "") + ">1/" + x + "</option>"; }).join("") + "</select>"; }
return '<fieldset data-esf="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (o === "escadas" ? "" : ";display:none") + '"><legend><b>Escadas e rampas</b></legend>' +
"<label>Escala da planta e do corte " + s("escala", q.ESCALAS, r.escala, true) + "</label>" +
'<div class="muted" style="font-size:12px;margin:4px 0">Uma folha com as plantas, os cortes, o guarda-corpo, o corrimão, o degrau, a perspectiva, o quadro de medidas e o quantitativo de cada escada e rampa. Escadas iguais entram uma vez, com todos os nomes. Tudo sai do modelo. O que ficar em branco aqui sai em branco no carimbo.</div>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' + g("local", "Endereço", r.local, null, "vazio = endereço da obra") + g("bairro", "Bairro", r.bairro) + g("municipio", "Município", r.municipio) + g("uf", "Estado", r.uf, "60px", "MG") + "</div><div>" +
g("proprietario", "Proprietário", r.proprietario, null, "vazio = cliente da obra") + g("rt", "Responsável técnico", r.rt, null, "vazio = o do cadastro da empresa") + g("registro", "CREA ou CAU", r.registro, null, "vazio = o do cadastro da empresa") + "</div><div>" +
g("art", "ART ou RRT", r.art) + g("data", "Data", r.data, "110px", "hoje") + g("nota", "Nota no rodapé", r.nota) + "</div></div></fieldset>";
}
function i(n, o) {
var p = b(), q = {}; if (!p) return o; if (!n || !n.querySelector || !n.querySelector('[data-esf="bloco"]')) return o ? p.normalizar(o) : null; if (o) Object.keys(o).forEach(function (r) { if (r !== "dados") q[r] = o[r]; });
["escala"].concat(f).forEach(function (r) { var s = n.querySelector('[data-esf="' + r + '"]'); if (s) q[r] = s.value; }); return p.normalizar(q);
}
function j(n) {
if (!n || !n.querySelector) return false; var o = n.querySelector('[data-arq="jogo"]'), p = n.querySelector('[data-esf="bloco"]'); if (!p) return false; function q() { p.style.display = o && o.value !== "escadas" ? "none" : ""; } if (o) o.addEventListener("change", q); q(); return true;
}
function k(n) {
var o = n.escadas, p = c(o.conferencia); function q(u) { return "<li>" + e(u.texto) + (u.fonte ? ' <span class="muted" style="font-size:12px">(' + e(u.fonte) + ")</span>" : "") + (c(u.ids).length ? ' <button type="button" class="btn ghost sm" data-esf-ver="' + e(u.ids.join(",")) + '">Mostrar no 3D</button>' : "") + "</li>"; }
function r(u, v) { var w = p.filter(function (x) { return x.nivel === u; }); return w.length ? '<h4 style="margin:10px 0 4px">' + v + '</h4><ul style="margin:0;padding-left:18px">' + w.map(q).join("") + "</ul>" : ""; }
var s = p.filter(function (u) { return u.nivel === "erro"; }).length, t = '<div data-esf="fim" style="max-height:70vh;overflow:auto;font-size:13px"><p style="margin:0 0 6px">' + (s ? "<b>" + s + (s > 1 ? " pontos" : " ponto") + " para corrigir</b> antes de entregar." : "Nenhum ponto reprovado no que o programa mede. Veja abaixo o que depende de você.") + "</p>";
t += r("erro", "Corrigir") + r("aviso", "Melhorar") + r("falta", "Falta preencher") + r("conferir", "Conferir");
if (c(n.avisos).length) t += '<h4 style="margin:10px 0 4px">Do desenho</h4><ul style="margin:0;padding-left:18px">' + n.avisos.map(function (u) { return q({ texto: u }); }).join("") + "</ul>";
if (c(o.quadro).length) t += '<h4 style="margin:10px 0 4px">Exigido e projeto</h4><table class="tabela" style="width:auto;text-align:left"><thead><tr><th style="text-align:left">Item</th><th style="text-align:left">Exigido</th><th style="text-align:left">Projeto</th><th style="text-align:left">Norma</th></tr></thead><tbody>' + o.quadro.map(function (u) { return "<tr>" + u.map(function (v) { return "<td>" + e(v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
return t + "</div>";
}
function l(n, o) {
var p = a.UI; if (!p || !p.modal || !n || !n.escadas) return false; o = o || {}; p.modal("Escadas e rampas: conferência", k(n), [{ texto: "Fechar", classe: "primary", onClick: function () { p.fecharModal(); } }]);
var q = a.document && a.document.querySelector('[data-esf="fim"]'); if (q) q.addEventListener("click", function (r) { var s = r.target; if (s && s.getAttribute && s.getAttribute("data-esf-ver") && o.mostrar) { p.fecharModal(); o.mostrar(s.getAttribute("data-esf-ver").split(",")); } }); return true;
}
var m = { html: h, daTela: i, ligar: j, resultado: l, _int: { htmlResultado: k } };
a.EscFolhasUI = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
