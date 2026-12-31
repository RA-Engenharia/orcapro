/*RA:62bf4221e6040105bf75b1901d4cba96:292e895a7b0b3534770c908416dc3e42*/
(function (a) {
"use strict";
function b() { return a.Pscip || (typeof require === "function" ? require("./pscip.js") : null); }
function c() { return a.PscipDados || (typeof require === "function" ? require("./pscipdados.js") : null); }
function d(t) { return Array.isArray(t) ? t : []; }
function e(t) { return t == null ? "" : String(t); }
function f(t) { return e(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(t, u) { return t == null || !isFinite(t) ? "-" : Number(t).toFixed(u == null ? 2 : u).replace(".", ","); }
var h = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
var i = ["obra", "local", "bairro", "municipio", "proprietario", "rt", "registro", "art", "data", "nota"];
function j() { try { return a.IncAcsUI && a.IncAcsUI.lerDados ? a.IncAcsUI.lerDados() || {} : {}; } catch (t) { return {}; } }
function k() {
var t = j(), u = a.IncRegras, v = null; if (!t.divisao) return "Ocupação ainda não escolhida.";
try { v = u.divisoes().filter(function (w) { return w.divisao === t.divisao; })[0]; } catch (w) { v = null; }
return "Ocupação " + t.divisao + (v && v.descricao ? ": " + v.descricao : "") + ".";
}
function l(t, u, v, w, x) { return '<label style="display:block;margin:2px 0">' + f(u) + ' <input data-bom="' + t + '" value="' + f(v) + '" style="width:' + (w || "100%") + '"' + (x ? ' placeholder="' + f(x) + '"' : "") + "></label>"; }
function m() { return a.IncEstados || (typeof require === "function" ? require("./incestados.js") : null); }
function n(t, u, v) {
var w = b(), x = c(); if (!w || !x) return ""; var y = w.normalizar(t), z = m() ? m().ufDe(v) : "";
if (z && !(t && t.uf)) y.uf = z;
var A = w.perfil(y.uf);
return '<fieldset data-bom="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (u === "bombeiro" ? "" : ";display:none") + '"><legend><b>Corpo de Bombeiros</b></legend>' +
'<label>Estado <select data-bom="uf">' + h.map(function (B) { return '<option value="' + B + '"' + (y.uf === B ? " selected" : "") + ">" + B + (x.PERFIS[B] ? "" : " (em preparação)") + "</option>"; }).join("") + "</select></label> " +
'<label>Situação <select data-bom="situacao">' + d((A || x.PERFIS.MG).situacoes).map(function (B) { return '<option value="' + f(B.id) + '"' + (y.situacao === B.id ? " selected" : "") + ">" + f(B.nome) + "</option>"; }).join("") + "</select></label>" +
'<div data-bom="estado-cx">' + (m() ? m().html(y.uf) : "") + "</div>" +
'<div style="margin:6px 0"><span data-bom="resumo">' + f(k()) + '</span> <button type="button" class="btn ghost sm" data-bom="dados">Dados da edificação</button></div>' +
'<div class="muted" style="font-size:12px;margin:4px 0">Plantas em 1/100, quadros, legenda, rotas e detalhes saem do modelo. O que ficar em branco aqui sai em branco no carimbo.</div>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' + l("obra", "Nome da edificação", y.obra, null, "vazio = nome da obra") + l("local", "Endereço", y.local, null, "vazio = endereço da obra") + l("bairro", "Bairro", y.bairro) + l("municipio", "Município", y.municipio) + "</div><div>" +
l("proprietario", "Proprietário ou responsável pelo uso", y.proprietario, null, "vazio = cliente da obra") + l("rt", "Responsável técnico", y.rt, null, "vazio = o do cadastro da empresa") + l("registro", "CREA ou CAU", y.registro, null, "vazio = o do cadastro da empresa") + "</div><div>" +
l("art", "ART ou RRT", y.art) + l("data", "Data", y.data, "110px", "hoje") + l("nota", "Nota no rodapé", y.nota) + '<label style="display:block"><input type="checkbox" data-bom="detalhes"' + (y.semDetalhes ? "" : " checked") + "> Detalhes de instalação das peças do modelo</label></div></div></fieldset>";
}
function o(t, u) {
var v = b(), w = {}, x = t && t.querySelector ? t.querySelector('[data-bom="uf"]') : null; if (!v) return u; if (!x) return u ? v.normalizar(u) : null;
if (u) Object.keys(u).forEach(function (z) { if (z !== "dados") w[z] = u[z]; });
["uf", "situacao"].concat(i).forEach(function (z) { var A = t.querySelector('[data-bom="' + z + '"]'); if (A) w[z] = A.value; });
var y = t.querySelector('[data-bom="detalhes"]'); if (y) w.semDetalhes = !y.checked; return v.normalizar(w);
}
function p(t, u) {
if (!t || !t.querySelector) return false; var v = t.querySelector('[data-arq="jogo"]'), w = t.querySelector('[data-bom="bloco"]'), x = t.querySelector('[data-bom="dados"]'), y = t.querySelector('[data-bom="resumo"]'); if (!w) return false;
function z() { w.style.display = v && v.value !== "bombeiro" ? "none" : ""; if (y) y.textContent = k(); }
var A = t.querySelector('[data-bom="uf"]'), B = t.querySelector('[data-bom="estado-cx"]'); if (A && B) A.addEventListener("change", function () { B.innerHTML = m() ? m().html(A.value) : ""; });
if (v) v.addEventListener("change", z); if (x) x.addEventListener("click", function () { if (u && u.dados) u.dados(); }); w.addEventListener("mouseenter", function () { if (y) y.textContent = k(); });
z(); return true;
}
function q(t) {
var u = t.bombeiro, v = u.classe, w = d(u.conferencia); function x(A) { return "<li>" + f(A.texto) + (A.fonte ? ' <span class="muted" style="font-size:12px">(' + f(A.fonte) + ")</span>" : "") + (d(A.ids).length ? ' <button type="button" class="btn ghost sm" data-bom-ver="' + f(A.ids.join(",")) + '">Mostrar no 3D</button>' : "") + "</li>"; }
function y(A, B) { var C = w.filter(function (D) { return D.nivel === A; }); return C.length ? '<h4 style="margin:10px 0 4px">' + B + '</h4><ul style="margin:0;padding-left:18px">' + C.map(x).join("") + "</ul>" : ""; }
var z = '<div data-bom="fim" style="max-height:70vh;overflow:auto;font-size:13px"><p style="margin:0 0 6px"><b>' + f(v.divisao) + "</b> " + f(v.descricao) + " · " + g(v.area) + " m² · altura " + g(v.altura) + " m · população " + (v.populacao == null ? "a informar" : Math.ceil(v.populacao - 1e-9)) + "</p>" +
'<table class="tabela" style="width:auto;min-width:min(560px,100%);text-align:left"><thead><tr><th style="text-align:left">Medida de segurança</th><th style="text-align:left">Exigida</th><th style="text-align:left">No modelo</th></tr></thead><tbody>' +
u.medidas.filter(function (A) { return A.exige || A.projetada; }).map(function (A) { return "<tr><td>" + f(A.nome) + "</td><td>" + (A.exige ? "sim" : "não") + "</td><td>" + (A.qtd ? A.qtd + (A.qtd > 1 ? " peças" : " peça") : (A.sem ? "à parte" : (A.id === "saidas" ? "sim" : "não"))) + "</td></tr>"; }).join("") + "</tbody></table>";
z += y("erro", "Corrigir antes de protocolar") + y("falta", "Falta para protocolar") + y("conferir", "Conferir");
if (d(t.avisos).length) z += '<h4 style="margin:10px 0 4px">Do desenho</h4><ul style="margin:0;padding-left:18px">' + t.avisos.map(function (A) { return x({ texto: A }); }).join("") + "</ul>";
if (d(u.quadros).length) z += '<h4 style="margin:10px 0 4px">Quadros-resumo (IT 03, Anexo E.3)</h4><ul style="margin:0;padding-left:18px">' + u.quadros.map(function (A) { return "<li>" + f(A.titulo) + (A.pendente ? '. <span class="muted">' + f(A.pendente) + "</span>" : "") + "</li>"; }).join("") + "</ul>";
return z + "</div>";
}
function r(t, u) {
var v = a.UI; if (!v || !v.modal || !t || !t.bombeiro) return false; u = u || {};
var w = [{ texto: "Fechar", classe: "primary", onClick: function () { v.fecharModal(); } }];
if (d(t.bombeiro.quadros).length && u.quadros) w.unshift({ texto: "Baixar quadros-resumo (A4)", classe: "ghost", onClick: function () { u.quadros(t); } });
v.modal("Projeto para o Bombeiro: conferência", q(t), w);
var x = a.document && a.document.querySelector('[data-bom="fim"]'); if (x) x.addEventListener("click", function (y) { var z = y.target; if (z && z.getAttribute && z.getAttribute("data-bom-ver") && u.mostrar) { v.fecharModal(); u.mostrar(z.getAttribute("data-bom-ver").split(",")); } });
return true;
}
var s = { html: n, daTela: o, ligar: p, resultado: r, dadosDaObra: j, resumo: k, _int: { htmlResultado: q } };
a.PscipUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
