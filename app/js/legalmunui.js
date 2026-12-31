/*RA:a08707147fae3513033bc6095cb24f03:b798376879976cae31f4f20fe0fd8d66*/
(function (a) {
"use strict";
function b() { return a.LegalMun || (typeof require === "function" ? require("./legalmun.js") : null); }
function c() { return a.LegalMunDados || (typeof require === "function" ? require("./legalmundados.js") : null); }
function d(u) { return Array.isArray(u) ? u : []; }
function e(u) { return u == null ? "" : String(u); }
function f(u) { return e(u).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(u, v) { return u == null || !isFinite(u) ? "-" : Number(u).toFixed(v == null ? 2 : v).replace(".", ","); }
function h(u) { return u == null ? "" : String(u).replace(".", ","); }
function i(u, v, w, x, y) { return '<label style="display:block;margin:2px 0">' + f(v) + ' <input data-leg="' + u + '" value="' + f(w) + '" style="width:' + (x || "100%") + '"' + (y ? ' placeholder="' + f(y) + '"' : "") + "></label>"; }
function j(u) {
var v = b(), w = u.prefeitura ? v.documentos(u.prefeitura) : null; if (!w) return "";
var x = '<label style="display:block">Tipo de pedido <select data-leg="documento" style="max-width:100%"><option value="">(escolha para ver a lista)</option>' + w.map(function (y) { return '<option value="' + f(y.numero) + '"' + (e(u.documento) === e(y.numero) ? " selected" : "") + ">" + f(y.numero + ". " + y.nome) + "</option>"; }).join("") + "</select></label>";
return x + '<div data-leg="lista-docs">' + l(u) + "</div>";
}
function k(u) {
try { var v = a.IncAcsUI && a.IncAcsUI._ui, w = a.ExaustAuto, x = v && w ? v.estado() : null, y = a.EsqAutoUI && a.EsqAutoUI.contexto ? a.EsqAutoUI.contexto() : {}, z = b().perfil(u.prefeitura); if (!x || !z) return []; return w.documentos({ estado: x, avaliarFam: v.avaliar(), municipio: z.nome, uso: y.uso }); } catch (A) { return []; }
}
function l(u) {
var v = b(), w = null; d(u.prefeitura ? v.documentos(u.prefeitura) : []).forEach(function (y) { if (e(y.numero) === e(u.documento)) w = y; }); if (!w) return "";
w = { itens: w.itens.concat(k(u)) };
var x = w.itens.filter(function (y) { return u.entregues && u.entregues[y.id]; }).length;
return '<div class="muted" style="font-size:12px;margin:4px 0">' + x + " de " + w.itens.length + " separados. Texto do Diário Oficial; os itens \"nos casos aplicáveis\" dependem da obra.</div>" +
'<div style="max-height:240px;overflow:auto">' + w.itens.map(function (y) { return '<label style="display:block;margin:3px 0;padding-left:22px;text-indent:-22px"><input type="checkbox" data-leg-doc="' + f(y.id) + '"' + (u.entregues && u.entregues[y.id] ? " checked" : "") + "> <b>" + f(y.letra) + ")</b> " + f(y.texto) + "</label>"; }).join("") + "</div>";
}
function m(u, v) {
var w = b(), x = c(); if (!w || !x) return "";
var y = w.normalizar(u), z = w.perfil(y.prefeitura), A = x.PERFIS;
var B = '<fieldset data-leg="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (v === "legal" ? "" : ";display:none") + '"><legend><b>Prefeitura</b></legend>' +
'<label>Município <select data-leg="prefeitura"><option value="">(carimbo RA, sem selo de prefeitura)</option>' + Object.keys(A).map(function (D) { return '<option value="' + f(D) + '"' + (y.prefeitura === D ? " selected" : "") + ">" + f(A[D].nome) + "</option>"; }).join("") + "</select></label> " +
'<div data-leg="dados" style="' + (z ? "" : "display:none") + '">';
var C = z ? z.modalidades : (A[Object.keys(A)[0]] || {}).modalidades;
B += '<div class="muted" style="font-size:12px;margin:4px 0">Folha A1 com o selo oficial. As áreas, os recuos e as taxas saem do modelo. O que ficar em branco aqui sai em branco no selo.</div>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' +
'<label>Modalidade <select data-leg="modalidade">' + d(C).map(function (D) { return '<option value="' + f(D.id) + '"' + (y.modalidade === D.id ? " selected" : "") + ">" + f(D.rotulo || D.nome) + "</option>"; }).join("") + "</select></label>" +
i("titulo", "Título", y.titulo, null, "ex.: Projeto arquitetônico residencial unifamiliar") + i("local", "Local", y.local, null, "vazio = endereço da obra") +
'<div style="display:flex;gap:8px">' + i("lote", "Lote", y.lote, "70px") + i("quadra", "Quadra", y.quadra, "70px") + "</div>" + i("bairro", "Bairro", y.bairro) + "</div><div>" +
i("proprietario", "Proprietário", y.proprietario, null, "vazio = cliente da obra") + i("projeto", "Autor do projeto", y.projeto, null, "vazio = responsável técnico") + i("rt", "Responsável técnico", y.rt, null, "vazio = o do cadastro da empresa") + i("desenho", "Desenho", y.desenho) + i("data", "Data", y.data, "110px", "mês/ano") + "</div><div>" +
i("ruaLateral", "Rua lateral (situação)", y.ruaLateral) + i("distanciaEsquina", "Distância até a esquina (m)", h(y.distanciaEsquina), "70px") + i("calcada", "Largura da calçada (m)", h(y.calcada), "70px") + i("faixaServico", "Faixa de serviço (m)", h(y.faixaServico), "70px") + "</div><div>" +
'<div class="muted" style="font-size:12px">Na calçada, medidas a partir da esquerda de quem olha o lote da rua:</div>' +
'<div style="display:flex;gap:8px">' + i("rebaixoDe", "Rebaixo de (m)", h(y.rebaixoDe), "60px", "do portão") + i("rebaixoAte", "até (m)", h(y.rebaixoAte), "60px") + "</div>" + i("lixeira", "Lixeira (m)", h(y.lixeira), "70px") + i("arvores", "Árvores (m; separe com ;)", d(y.arvores).map(h).join("; "), null, "ex.: 3; 9") +
'<label style="display:block"><input type="checkbox" data-leg="assinaturaNativ"' + (y.assinaturaNativ ? " checked" : "") + "> Assinatura NativBIM no rodapé, fora do selo</label></div></div>" +
'<details style="margin-top:6px"' + (y.documento ? " open" : "") + "><summary><b>Documentos para o protocolo</b></summary>" + j(z ? y : { prefeitura: Object.keys(A)[0], entregues: {} }) + "</details>";
return B + "</div></fieldset>";
}
function n(u, v) {
var w = b(), x = {}, y = u && u.querySelector ? u.querySelector('[data-leg="prefeitura"]') : null; if (!w) return v;
if (!y) return v ? w.normalizar(v) : null;
["prefeitura", "modalidade", "titulo", "local", "lote", "quadra", "bairro", "proprietario", "projeto", "rt", "desenho", "data", "ruaLateral", "distanciaEsquina", "calcada", "faixaServico", "rebaixoDe", "rebaixoAte", "lixeira", "documento"].forEach(function (B) { var C = u.querySelector('[data-leg="' + B + '"]'); if (C) x[B] = C.value; });
var z = u.querySelector('[data-leg="arvores"]'); if (z) x.arvores = z.value;
var A = u.querySelector('[data-leg="assinaturaNativ"]'); x.assinaturaNativ = !!(A && A.checked);
x.entregues = {}; Array.prototype.forEach.call(u.querySelectorAll("[data-leg-doc]"), function (B) { if (B.checked) x.entregues[B.getAttribute("data-leg-doc")] = true; });
if (v && v.entregues) Object.keys(v.entregues).forEach(function (B) { if (!u.querySelector('[data-leg-doc="' + B + '"]')) x.entregues[B] = true; });
if (v && v.nota) x.nota = v.nota;
return w.normalizar(x);
}
function o(u) {
if (!u || !u.querySelector) return false;
var v = u.querySelector('[data-arq="jogo"]'), w = u.querySelector('[data-leg="bloco"]'), x = u.querySelector('[data-leg="prefeitura"]'), y = u.querySelector('[data-leg="dados"]'), z = u.querySelector('[data-leg="documento"]'), A = u.querySelector('[data-leg="lista-docs"]');
if (!w || !x) return false;
function B() { w.style.display = v && v.value !== "legal" ? "none" : ""; if (y) y.style.display = x.value ? "" : "none"; }
if (v) v.addEventListener("change", B); x.addEventListener("change", B);
var C = {}; function D() { Array.prototype.forEach.call(u.querySelectorAll("[data-leg-doc]"), function (E) { C[E.getAttribute("data-leg-doc")] = E.checked; }); }
if (z && A) z.addEventListener("change", function () { D(); A.innerHTML = l({ prefeitura: x.value, documento: z.value, entregues: C }); });
B(); return true;
}
function p(u, v, w, x, y) {
if (!u || !u.legal) return false;
var z = b().conferirArquivo(y || w, u.legal.perfil, v); u.tamanhos = d(u.tamanhos); u.tamanhos.push({ nome: v, tipo: x, ok: z.ok, texto: z.texto, bytes: z.bytes });
if (z.ok) return false;
u.bloqueados = d(u.bloqueados); u.bloqueados.push({ nome: v, tipo: x, dados: w }); return true;
}
function q(u) {
var v = u.legal.areas, w = function (A) { return "<li>" + f(A) + "</li>"; }, x = d(u.legal.conferencia);
function y(A, B) { var C = x.filter(function (D) { return D.nivel === A; }); return C.length ? "<h4 style=\"margin:10px 0 4px\">" + B + "</h4><ul style=\"margin:0;padding-left:18px\">" + C.map(function (D) { return w(D.texto); }).join("") + "</ul>" : ""; }
var z = '<div data-leg="resultado" style="max-height:70vh;overflow:auto;font-size:13px"><h4 style="margin:0 0 4px">Áreas do modelo</h4><table class="tabela" style="width:auto;min-width:min(520px,100%);text-align:left"><thead><tr><th style="text-align:left;padding-right:24px">Pavimento</th><th style="text-align:left;padding-right:24px">Fechada (m²)</th><th style="text-align:left;padding-right:24px">Aberta (m²)</th><th style="text-align:left;padding-right:24px">Total (m²)</th></tr></thead><tbody>' +
v.pavimentos.map(function (A) { return "<tr><td>" + f(A.nome) + (A.ambA.length ? '<div class="muted" style="font-size:12px">abertos: ' + f(A.ambA.map(function (B) { return B.nome; }).join(", ")) + "</div>" : "") + "</td><td>" + g(A.fechada) + "</td><td>" + g(A.aberta) + "</td><td>" + g(A.total) + "</td></tr>"; }).join("") +
"<tr><td><b>Total</b></td><td><b>" + g(v.fechada) + "</b></td><td><b>" + g(v.aberta) + "</b></td><td><b>" + g(v.total) + "</b></td></tr></tbody></table>" +
"<p style=\"margin:6px 0\">Terreno " + g(v.terreno) + " m² · ocupação " + g(v.ocupacaoPct) + "% · permeável " + g(v.permeavelPct) + "%</p>";
if (d(u.tamanhos).length) z += '<h4 style="margin:10px 0 4px">Arquivos</h4><ul data-leg="arquivos" style="margin:0;padding-left:18px">' + u.tamanhos.map(function (A) { return "<li" + (A.ok ? "" : ' style="color:var(--perigo,#b3261e)"') + ">" + f(A.texto) + "</li>"; }).join("") + "</ul>";
z += y("erro", "Corrigir antes de protocolar") + y("falta", "Falta para protocolar") + y("aviso", "Avisos");
if (d(u.avisos).length) z += '<h4 style="margin:10px 0 4px">Do modelo</h4><ul style="margin:0;padding-left:18px">' + u.avisos.map(w).join("") + "</ul>";
z += y("conferir", "Ainda a conferir com a prefeitura");
return z + '<div data-leg="msg" class="muted" style="margin-top:8px"></div></div>';
}
function r(u, v) {
var w = b(), x = (v && v.comprimir) || w.compressorDoNavegador(), y = Promise.resolve(), z = [];
d(u.bloqueados).forEach(function (A) {
y = y.then(function () { if (A.tipo === "pdf") return x ? w.reduzirPdf(A.dados, x) : null; return v && v.regerar ? v.regerar(A.tipo) : null; }).then(function (B) {
var C = B && B.medir ? B.medir : B, D = B && B.dados ? B.dados : B;
if (!D) { z.push({ nome: A.nome, tipo: A.tipo, dados: null, ok: false, texto: A.nome + ": não consegui reduzir." }); return; }
var E = w.conferirArquivo(C, u.legal.perfil, A.nome); z.push({ nome: A.nome, tipo: A.tipo, dados: D, ok: E.ok, texto: E.ok ? E.texto : A.nome + ": mesmo reduzido ficou com " + g(E.mb) + " MB, acima dos " + E.limiteMB + " MB. Troque o logotipo por uma imagem menor ou use um PDF por folha." });
});
});
return y.then(function () { return z; });
}
function s(u, v) {
var w = a.UI; if (!w || !w.modal || !u || !u.legal) return false;
var x = [{ texto: "Fechar", classe: d(u.bloqueados).length ? "ghost" : "primary", onClick: function () { w.fecharModal(); } }];
if (d(u.bloqueados).length) x.push({ texto: "Reduzir", classe: "primary", onClick: function () {
var y = a.document.querySelector('[data-leg="msg"]'); if (y) y.textContent = "Reduzindo…";
r(u, v).then(function (z) { var A = []; z.forEach(function (B, C) { if (B.ok) v.baixar(B.nome, B.dados, B.tipo); else A.push(u.bloqueados[C]); }); u.bloqueados = A; if (y) y.textContent = z.map(function (B) { return B.texto; }).join(" "); }, function (z) { if (y) y.textContent = "Não consegui reduzir: " + (z && z.message ? z.message : z); });
} });
w.modal("Projeto para a prefeitura: conferência", q(u), x); return true;
}
var t = { html: m, daTela: n, ligar: o, barrar: p, reduzir: r, resultado: s, _int: { htmlResultado: q, listaDocs: l } };
a.LegalMunUI = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
