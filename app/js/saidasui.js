/*RA:7f68edc440fe6a4ec149f29cc53a753c:5387132c6a89ec818bbea55771280852*/
(function (a) {
"use strict";
function b(j) { return String(j == null ? "" : j); }
function c(j) { return b(j).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var d = { pacote: "pacote do licitante", ref: "orçamento de referência", excel: "Excel", proposta: "proposta comercial" };
function e(j) {
try { if (j && j.config && j.config.licitacao && j.config.licitacao.ativo) return "edital"; } catch (k) {}
return "residencial";
}
function f(j, k) {
k = k || a.Saidas;
var l = j.escolha, m = k.perfil(l.perfil), n = "";
n += '<label style="display:block;margin:4px 0"><span style="font-size:12px;color:#64748b">Tipo de orçamento</span>' +
'<select id="saidas-perfil" style="width:100%">' + k.perfis().map(function (r) { return '<option value="' + c(r.id) + '"' + (r.id === l.perfil ? " selected" : "") + '>' + c(r.nome) + '</option>'; }).join("") + '</select></label>';
n += '<p id="saidas-desc" style="font-size:12.5px;color:#475569;margin:6px 0">' + c(m ? m.desc : "") + '</p>';
if (j.meus && j.meus.length) {
n += '<label style="display:block;margin:4px 0"><span style="font-size:12px;color:#64748b">Meus modelos</span><select id="saidas-meu" style="width:100%"><option value="">(escolha para carregar)</option>' +
j.meus.map(function (r) { return '<option value="' + c(r.id) + '"' + (r.id === j.meuId ? " selected" : "") + '>' + c(r.nome) + '</option>'; }).join("") + '</select></label>';
}
var o = [], p = {};
k.secoes().forEach(function (r) { if (!p[r.grupo]) { p[r.grupo] = []; o.push(r.grupo); } p[r.grupo].push(r); });
o.forEach(function (r) {
n += '<fieldset style="border:1px solid #e2e8f0;margin:8px 0;padding:6px 10px"><legend style="font-size:12px;font-weight:600;color:#334155">' + c(r) + '</legend>';
p[r].forEach(function (s) {
var t = s.aplica.map(function (u) { return d[u] || u; }).join(", ");
n += '<label style="display:flex;gap:8px;align-items:flex-start;margin:3px 0;font-size:13px" title="' + c(s.desc) + '">' +
'<input type="checkbox" data-sec="' + c(s.id) + '"' + (l.secoes[s.id] ? " checked" : "") + ' style="margin-top:3px">' +
'<span>' + c(s.rotulo) + ' <span style="font-size:11px;color:#94a3b8">(' + c(t) + ')</span></span></label>';
});
n += '</fieldset>';
});
var q = a.CronoEstilo;
if (q) {
n += '<label style="display:block;margin:8px 0"><span style="font-size:12px;color:#64748b">Estilo do cronograma</span><select id="saidas-estilo" style="width:100%">' +
q.ESTILOS.map(function (r) { return '<option value="' + c(r.id) + '"' + (r.id === l.estiloCronograma ? " selected" : "") + ' title="' + c(r.desc) + '">' + c(r.nome) + '</option>'; }).join("") + '</select></label>';
}
n += '<div style="margin:8px 0;font-size:13px"><b>Formato:</b> ' +
'<label style="margin-left:8px"><input type="checkbox" id="saidas-pdf"' + (l.formato.pdf ? " checked" : "") + '> PDF</label>' +
'<label style="margin-left:12px"><input type="checkbox" id="saidas-xlsx"' + (l.formato.xlsx ? " checked" : "") + '> Excel</label></div>';
if (m && m.parametros.length) {
n += '<details style="margin:8px 0"><summary style="cursor:pointer;font-size:13px;font-weight:600">Textos-padrão deste tipo (editáveis)</summary>';
m.parametros.forEach(function (r) {
n += '<label style="display:block;margin:6px 0"><span style="font-size:12px;color:#64748b">' + c(r.rotulo) + '</span>' +
'<textarea data-txt="' + c(r.id) + '" rows="3" style="width:100%">' + c(l.textos[r.id] != null ? l.textos[r.id] : r.padrao) + '</textarea></label>';
});
n += '<p style="font-size:11.5px;color:#94a3b8;margin:2px 0">O que está entre chaves, como {prazo}, é preenchido na hora de gerar, com os dados do orçamento. Não escreva nome, CNPJ, e-mail nem telefone aqui.</p></details>';
}
n += '<div style="display:flex;gap:8px;align-items:flex-end;margin-top:10px"><label style="flex:1"><span style="font-size:12px;color:#64748b">Salvar como meu modelo</span>' +
'<input id="saidas-nome" value="' + c(j.nomeNovo || "") + '" placeholder="Nome do modelo" style="width:100%"></label>' +
'<button type="button" class="btn" id="saidas-salvar">Salvar</button></div>';
n += '<div id="saidas-msg" style="margin-top:8px;font-size:12.5px"></div>';
return n;
}
function g(j, k, l) {
var m = { secoes: {}, formato: {}, textos: {} };
[].slice.call(j.querySelectorAll("[data-sec]")).forEach(function (q) { m.secoes[q.getAttribute("data-sec")] = !!q.checked; });
var n = j.querySelector("#saidas-pdf"), o = j.querySelector("#saidas-xlsx");
m.formato.pdf = !!(n && n.checked); m.formato.xlsx = !!(o && o.checked);
var p = j.querySelector("#saidas-estilo"); if (p && p.value) m.estiloCronograma = p.value;
[].slice.call(j.querySelectorAll("[data-txt]")).forEach(function (q) { m.textos[q.getAttribute("data-txt")] = q.value; });
return k.escolha(l, m);
}
function h(j) {
var k = a.UI, l = a.Saidas, m = a.document;
var n = j && j.orcAtual;
if (!k || !l || !m || !n) return;
var o = { escolha: l.escolha(e(n)), meus: l.meus().map(function (x) { return { id: x.id, nome: x.nome }; }), meuId: "", nomeNovo: "" };
function p() { return m.getElementById("saidas-corpo"); }
function q() { var x = p(); if (x) x.innerHTML = f(o, l); }
function r(x, y) { var z = m.getElementById("saidas-msg"); if (z) { z.style.color = y ? "#c00000" : "#1a7f37"; z.textContent = x; } }
function s() { var x = p(); return x ? g(x, l, o.escolha.perfil) : o.escolha; }
function t() {
var x = s(), y = l.validar(x);
if (!y.ok) { r(y.erros.join(" "), true); return null; }
return x;
}
function u(x) {
var y = x.target;
if (y && y.id === "saidas-perfil") { o.escolha = l.escolha(y.value); o.meuId = ""; o.nomeNovo = ""; q(); }
else if (y && y.id === "saidas-meu") {
var z = y.value ? l.carregarMeu(y.value) : null;
if (z) { o.escolha = z.escolha; o.meuId = z.id; o.nomeNovo = z.nome; q(); }
}
}
function v(x) {
var y = x.target;
if (!y || y.id !== "saidas-salvar") return;
var z = t(); if (!z) return;
var A = (m.getElementById("saidas-nome") || {}).value;
var B = l.salvarMeu(A, z);
if (!B.ok) { r(B.erros.join(" "), true); return; }
o.escolha = z; o.meus = l.meus().map(function (C) { return { id: C.id, nome: C.nome }; }); o.meuId = B.id; o.nomeNovo = b(A);
l.definirAtivo(B.id);
q(); r("Modelo salvo e em uso nos próximos documentos (proposta e pacote).", false);
}
k.modal("O que sai no documento", '<div id="saidas-corpo">' + f(o, l) + '</div>', [
{ texto: "Fechar", classe: "ghost", onClick: function () { k.fecharModal(); } },
{ texto: "Parar de usar o modelo", classe: "ghost", onClick: function () { l.definirAtivo(""); k.toast("Os documentos voltam a sair como antes.", "ok"); } },
{ texto: "Gerar Excel do orçamento", classe: "ghost", onClick: function () {
var x = t(); if (!x) return;
if (!x.formato.xlsx) { r("O formato Excel está desmarcado.", true); return; }
k.fecharModal(); j.exportarExcel({ secoes: l.secoesParaGerador(x) });
} },
{ texto: "Gerar pacote de referência", classe: "primary", onClick: function () {
var x = t(); if (!x) return;
var y = []; if (x.formato.pdf) y.push("pdf"); if (x.formato.xlsx) y.push("xlsx");
k.fecharModal();
var z = l.opcoesGerador(x);
if (a.OrcRefUI) a.OrcRefUI.abrir(n, { secoes: z.secoes, formatos: y, perfil: z.perfil, estiloCronograma: z.estiloCronograma, ligadas: z.ligadas, textos: z.textos });
} }
]);
var w = p();
if (w) { w.addEventListener("change", u); w.addEventListener("click", v); }
}
var i = { abrir: h, htmlCorpo: f, perfilInicial: e, lerDoDom: g };
a.SaidasUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
