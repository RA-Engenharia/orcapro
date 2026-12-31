/*RA:0113fa150e0add7565a602eca1ad74bf:6fbfe8db290759bca2522e439f6ce846*/
(function (a) {
"use strict";
var b = "orcapro:orcref:";
function c(m) { return String(m == null ? "" : m).trim(); }
function d(m) { return c(m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(m) { try { return JSON.parse(a.localStorage.getItem(b + m) || "{}") || {}; } catch (n) { return {}; } }
function f(m, n) { try { a.localStorage.setItem(b + m, JSON.stringify(n)); } catch (o) {} }
function g(m) { return a.document ? a.document.getElementById(m) : null; }
function h(m) { var n = g(m); return n ? c(n.value) : ""; }
function i(m, n) {
var o = (a.Empresa && a.Empresa.dados) ? a.Empresa.dados() : {};
try { if (a.Empresa && a.Empresa.logo && a.Empresa.logo() && !o.timbradoTopo) o.timbradoTopo = a.Empresa.logo(); } catch (q) {}
var p = [];
try { p = (a.Bases && a.Bases.lista) ? a.Bases.lista() : []; } catch (q) { p = []; }
return {
empresa: o, bases: p, tipoObra: n.tipoObra || "", recursoFederal: !!n.recursoFederal, processo: n.processo || "",
responsavel: { nome: n.rtNome || c(o.rtNome) || c(o.responsavel), titulo: c(o.titulo), registro: n.rtReg || c(o.rtCrea) || c(o.crea) },
art: { tipo: n.artTipo || "ART", numero: n.artNum || "" }
};
}
function j(m, n, o) {
return n.length ? '<h4 style="margin:10px 0 4px;font-size:13px;color:' + o + '">' + m + ' (' + n.length + ')</h4><ul style="margin:0 0 0 18px;font-size:12.5px">' +
n.slice(0, 12).map(function (p) { return '<li>' + d(p) + '</li>'; }).join("") + (n.length > 12 ? '<li>e mais ' + (n.length - 12) + '…</li>' : '') + '</ul>' : "";
}
function k() {
var m = g("orcref-fed");
return { tipoObra: h("orcref-tipo"), recursoFederal: !!(m && m.checked), processo: h("orcref-proc"), rtNome: h("orcref-rt"), rtReg: h("orcref-reg"), artTipo: h("orcref-arttipo"), artNum: h("orcref-art") };
}
function l(m, n) {
var o = a.UI, p = a.OrcamentoReferencia;
if (!m || !p || !o) return;
var q = e(m.id), r = (a.Empresa && a.Empresa.dados) ? a.Empresa.dados() : {};
var s = a.Bdi.FAIXAS_TCU;
var t = '<option value="">(escolha o tipo de obra)</option>' + Object.keys(s).map(function (x) { return '<option value="' + x + '"' + (q.tipoObra === x ? " selected" : "") + '>' + d(s[x].label) + '</option>'; }).join("");
function u(x, y, z) { return '<label style="display:block;margin:6px 0"><span style="font-size:12px;color:var(--texto-fraco,#64748b)">' + x + '</span><input id="' + y + '" value="' + d(z) + '" style="width:100%"></label>'; }
var v = '<p style="font-size:13px;margin-top:0">Gera o <b>orçamento de referência</b> no padrão que o órgão público precisa: sintética, analítica, BDI, encargos, curva ABC de serviços e de insumos, cronograma físico-financeiro, memória de cálculo, mapa de cotação, declarações e (com recurso da União) a aba para a CAIXA. PDF em A4 e Excel com fórmulas vivas.</p>' +
'<label style="display:block;margin:6px 0"><span style="font-size:12px;color:var(--texto-fraco,#64748b)">Tipo de obra (define a faixa do BDI do Acórdão TCU 2.622/2013)</span><select id="orcref-tipo" style="width:100%">' + t + '</select></label>' +
'<label style="display:block;margin:8px 0"><input type="checkbox" id="orcref-fed"' + (q.recursoFederal ? " checked" : "") + '> Obra com recurso da União (repasse): exige SINAPI e monta a aba CAIXA</label>' +
u("Processo / edital", "orcref-proc", q.processo || "") +
u("Responsável técnico pelo orçamento", "orcref-rt", q.rtNome || c(r.rtNome) || c(r.responsavel)) +
u("Registro profissional (CREA/CAU)", "orcref-reg", q.rtReg || c(r.rtCrea) || c(r.crea)) +
'<div style="display:flex;gap:8px"><label style="flex:0 0 90px"><span style="font-size:12px;color:var(--texto-fraco,#64748b)">Tipo</span><select id="orcref-arttipo" style="width:100%"><option>ART</option><option' + (q.artTipo === "RRT" ? " selected" : "") + '>RRT</option></select></label>' +
'<div style="flex:1">' + u("Número da ART/RRT do orçamento", "orcref-art", q.artNum || "") + '</div></div>' +
'<div id="orcref-pend" style="margin-top:8px"></div>';
function w() {
var x = k(), y = p.montar(m, i(m, x)), z = g("orcref-pend");
if (!z) return y;
if (!y.ok) z.innerHTML = '<div style="border:1px solid #c00000;color:var(--vermelho,#c00000);padding:8px;font-size:12.5px"><b>O pacote não pode sair assim:</b> ' + d(y.erro) + '</div>';
else z.innerHTML = (y.dados.pronto ? '<div style="color:var(--verde,#1a7f37);font-size:12.5px"><b>Sem pendências que impeçam publicar.</b></div>' : '<div style="color:var(--vermelho,#c00000);font-size:12.5px"><b>Com pendências: o arquivo sai marcado "NÃO PUBLICAR".</b></div>') +
j("Em aberto", y.pendencias.bloqueios, "#c00000") + j("Conferir", y.pendencias.conferir, "#b45309");
return y;
}
o.modal("Orçamento de referência — pacote da prefeitura", v, [
{ texto: "Fechar", classe: "ghost", onClick: function () { o.fecharModal(); } },
{ texto: "Conferir pendências", classe: "ghost", onClick: function () { w(); } },
{ texto: "Baixar PDF e Excel", classe: "primary", onClick: function () {
var x = k(); f(m.id, x);
var y = w();
if (!y.ok) { o.toast(y.erro, "erro"); return; }
o.toast("Montando o pacote…", "ok");
var z = i(m, x);
if (n && n.secoes) z.secoes = n.secoes;
if (n && n.formatos && n.formatos.length) z.formatos = n.formatos;
if (n && n.perfil) { z.perfil = n.perfil; z.ligadas = n.ligadas; z.textos = n.textos; }
if (n && n.estiloCronograma) z.estiloCronograma = n.estiloCronograma;
p.baixar(m, z).then(function (A) {
o.toast("Pacote gerado: " + A.saidas.map(function (B) { return B.formato.toUpperCase() + (B.paginas ? " (" + B.paginas + " pág.)" : ""); }).join(" e ") + (A.dados.pronto ? "." : ". Atenção: há pendências, o arquivo sai marcado NÃO PUBLICAR."), A.dados.pronto ? "ok" : "aviso");
}, function (A) { o.toast("Não consegui gerar o pacote: " + (A && A.message ? A.message : A), "erro"); });
} }
]);
w();
}
a.OrcRefUI = { abrir: l, opcoesDe: i };
if (typeof module !== "undefined" && module.exports) module.exports = a.OrcRefUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
