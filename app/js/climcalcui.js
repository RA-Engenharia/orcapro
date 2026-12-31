/*RA:df21611d78789e5f9c8d1ae022074a23:9a53c937ff638b907bcfe3f9c13e363c*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c() { return a.BIM; }
function d(ha) { return String(ha == null ? "" : ha).replace(/[&<>"']/g, function (ia) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ia]; }); }
function e(ha) { return Array.isArray(ha) ? ha : []; }
function f(ha, ia) { var ja = parseFloat(String(ha).replace(",", ".")); return ha !== null && ha !== "" && isFinite(ja) ? ja : ia; }
function g(ha) { return a[ha] || null; }
function h(ha, ia) {
if (ha == null || !isFinite(ha)) return "—";
var ja = a.Util; if (ja && ja.fmtNum) return ja.fmtNum(ha, ia == null ? 0 : ia);
var ka = Math.pow(10, ia == null ? 0 : ia); return String(Math.round(ha * ka) / ka).replace(".", ",");
}
var i = "orcapro:clim:entrada", j = 40, k = "clim-";
var l = "Belo Horizonte - Pampulha";
var m = { ok: "#2e9e5b", aviso: "#e0a100", falha: "#d33a2c" };
var n = { conf: { confirmacoes: [], cfItem: "", cfJust: "", cfResp: "" }, amb: {}, estacao: "", central: "auto", escolhas: {}, resultado: null, opsNoCalculo: null, aplicado: null, msg: null, memorialHtml: null, _raiz: null };
var o = false;
function p() { try { a.localStorage.setItem(i, JSON.stringify({ amb: n.amb, estacao: n.estacao, central: n.central, conf: n.conf })); } catch (ha) {} }
function q() {
try {
var ha = JSON.parse(a.localStorage.getItem(i) || "null"); if (!ha) return;
if (ha.amb) n.amb = ha.amb; if (ha.estacao) n.estacao = ha.estacao; if (ha.central) n.central = ha.central;
if (ha.conf && Array.isArray(ha.conf.confirmacoes)) n.conf = { confirmacoes: ha.conf.confirmacoes, cfItem: "", cfJust: "", cfResp: "" };
} catch (ia) {}
}
function r(ha, ia) { try { if (a.UI && UI.toast) UI.toast(ha, ia || "info"); } catch (ja) {} }
function s() {
var ha = c(); if (!ha || !ha.editarEstado) return null;
var ia = ha.editarEstado(); if (!ia || !ia.estado) return null;
return { estado: ia.estado, ops: ia.ops, avaliarFam: function (ja, ka, la) { return ha.familiaAvaliar(ja, ka, la); } };
}
function t() {
var ha = g("HidNormas"), ia = {}, ja = [];
try { e(ha && ha.linhas ? ha.linhas("cl.condicoes_externas_mg_ashrae_tmyx") : []).forEach(function (ka) { if (ka.estacao && !ia[ka.estacao]) { ia[ka.estacao] = 1; ja.push(ka.estacao); } }); } catch (ka) {}
return ja.sort();
}
function u() {
if (!o) { o = true; q(); }
var ha = t();
if (ha.length && (!n.estacao || ha.indexOf(n.estacao) < 0)) n.estacao = ha.indexOf(l) >= 0 ? l : ha[0];
}
function v(ha) {
var ia = g("ClimDimensionar");
if (!ia || !ha) return [];
try { return ia.lerModelo(ha.estado, ha.avaliarFam, {}); } catch (ja) { return []; }
}
function w() {
var ha = {};
Object.keys(n.amb).forEach(function (ia) {
var ja = n.amb[ia], ka = {};
if (ja.climatizar === false) ka.climatizar = false; else if (ja.climatizar === true) ka.climatizar = true;
if (ja.pessoas !== "" && ja.pessoas != null && f(ja.pessoas, null) != null) ka.pessoas = f(ja.pessoas, 0);
if (ja.aparelhos !== "" && ja.aparelhos != null && f(ja.aparelhos, null) != null) ka.aparelhos = f(ja.aparelhos, 0);
if (Object.keys(ka).length) ha[ia] = ka;
});
return ha;
}
function x(ha) {
return { modelo: { estado: ha.estado, avaliarFam: ha.avaliarFam }, ambientes: w(), local: { estacao: n.estacao },
preferencias: { central: n.central }, escolhas: n.escolhas, confirmacoesRT: JSON.parse(JSON.stringify(n.conf.confirmacoes)) };
}
function y(ha) { var ia = 5381, ja; for (ja = 0; ja < ha.length; ja++) ia = ((ia << 5) + ia + ha.charCodeAt(ja)) | 0; return String(ia) + ":" + ha.length; }
function z(ha) {
if (!ha || !ha.estado) return "";
var ia = ha.estado;
var ja = { i: ia.instalacoes, f: e(ia.familias).map(function (ka) { return [ka.id, ka.famId, ka.tipoId, ka.x, ka.y, ka.z, ka.rotY, ka.inst]; }),
a: e(ia.ambientes).map(function (ka) { return [ka.id, ka.calc]; }), c: ia.caixas, fo: ia.forros, t: ia.telhados, co: ia.coberturas };
try { return y(JSON.stringify(ja)); } catch (ka) { return String(ha.ops); }
}
function A() { var ha = s(); return !!(n.resultado && ha && n.opsNoCalculo != null && z(ha) !== n.opsNoCalculo); }
function B() {
if (!A()) return false;
n.msg = { k: "aviso", t: "O modelo mudou desde o cálculo — Calcular de novo. Memorial, pranchas e Corrigir ficam bloqueados até lá." };
da();
return true;
}
function C() {
var ha = s(), ia = g("ClimDimensionar");
if (!ia) { n.msg = { k: "erro", t: "Climatização: módulo não carregado (js/climdimensionar.js)." }; da(); return null; }
if (!ha) { n.msg = { k: "erro", t: "Abra o BIM para calcular a climatização." }; da(); return null; }
var ja = null;
try { ja = ia.calcular(x(ha)); } catch (ka) { n.msg = { k: "erro", t: "O cálculo falhou: " + (ka && ka.message ? ka.message : ka) }; da(); return null; }
n.resultado = ja; n.opsNoCalculo = z(ha); n.msg = null; n.memorialHtml = null;
p(); da();
return ja;
}
function D(ha) {
var ia = {};
if (!ha) return ia;
e(ha.estado.familias).forEach(function (ka) { ia[ka.id] = 1; });
var ja = ha.estado.instalacoes || {};
e(ja.trechos).forEach(function (ka) { ia[ka.id] = 1; }); e(ja.pecas).forEach(function (ka) { ia[ka.id] = 1; });
return ia;
}
function E(ha, ia) {
var ja = ia == null ? k : k + ia + "-";
return e(ha && ha.ops).filter(function (ka) { return ka && ka.id != null && String(ka.id).indexOf(ja) === 0; });
}
function F(ha, ia) {
var ja = c();
if (!ja || !ja.editarLote) { n.msg = { k: "erro", t: "O editor do BIM não está disponível para aplicar." }; da(); return false; }
if (!ha.length) { n.msg = { k: "info", t: "Nada a aplicar." }; da(); return false; }
var ka = ha.map(function (qa) { return qa.id; });
var la = D(s());
var ma = ja.editarLote({ op: "lote", id: "clim-" + String(new Date().getTime()), origem: "climatizacao", ops: JSON.parse(JSON.stringify(ha)) });
if (!ma) { n.msg = { k: "erro", t: "O editor recusou as alterações." }; da(); return false; }
var na = Object.keys(D(s())).filter(function (qa) { return !la[qa] && qa.indexOf(k) === 0 && ka.indexOf(qa) < 0; });
ka = ka.concat(na);
var oa = []; for (var pa = ka.length - 1; pa >= 0; pa--) oa.push({ op: "apagar", id: ka[pa] });
n.aplicado = { rotulo: ia, ids: ka, opsDesfazer: oa };
n.msg = { k: "ok", t: ia + ": " + ha.length + " operação(ões) no modelo. Ctrl+Z (ou \"Desfazer a aplicação\") desfaz tudo de uma vez." };
da();
return true;
}
function G(ha, ia) {
n.central = n.central === "sim" ? "auto" : n.central;
n.escolhas[ha] = ia;
var ja = C(); if (!ja) return false;
var ka = e(ja.ambientes).filter(function (ma) { return ma.id === ha; })[0];
if (!ka || !ka.escolha || ka.escolha.tipo !== ia) { n.msg = { k: "aviso", t: "Esta solução não pôde ser montada neste ambiente: veja os avisos." }; da(); return false; }
var la = E(ja, ha);
return F(la, "Climatização aplicada em " + ka.nome + " (" + ia + ")");
}
function H() {
n.central = "sim"; n.escolhas = {};
var ha = C(); if (!ha) return false;
var ia = e(ha.centrais)[0];
return F(E(ha, null), "Solução central aplicada" + (ia ? " (" + ia.tipo + ")" : ""));
}
function I() {
var ha = c(), ia = n.aplicado;
if (!ia || !ha || !ha.editarLote) { n.msg = { k: "info", t: "Nada aplicado nesta tela para desfazer (use Ctrl+Z para o último lote)." }; da(); return false; }
var ja = ha.editarLote({ op: "lote", id: "clim-des-" + String(new Date().getTime()), origem: "climatizacao", ops: JSON.parse(JSON.stringify(ia.opsDesfazer)) });
if (!ja) { n.msg = { k: "erro", t: "O editor recusou o desfazer." }; da(); return false; }
n.msg = { k: "ok", t: "Aplicação desfeita: " + ia.ids.length + " elemento(s) removidos." }; n.aplicado = null;
da();
return true;
}
function J(ha) {
var ia = [];
e(ha && ha.avisos).forEach(function (ja, ka) {
if (ja.gravidade === "info") return;
var la = ja.corrigir, ma = !!(la && e(la.ops).length);
ia.push({ tipo: ja.id || ("cl" + ka), titulo: ja.texto, gravidade: ja.gravidade === "erro" ? "erro" : "aviso", pecas: e(ja.elementos),
solucoes: la && la.texto ? [{ id: "c" + ka, texto: la.texto, pecas: [], temOps: ma, ops: la.ops }] : [] });
});
return ia;
}
function K(ha, ia, ja) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var ka = TesteModulo.marcarArquivo(ha, ia, ja, "modela:hidraulica"); if (!ka) return false; ha = ka.nome; ia = ka.dados; }
if (!b) return false;
try { var la = new Blob([ia], { type: ja }), ma = URL.createObjectURL(la), na = b.createElement("a"); na.href = ma; na.download = ha; b.body.appendChild(na); na.click(); na.remove(); setTimeout(function () { URL.revokeObjectURL(ma); }, 5000); return true; } catch (oa) { return false; }
}
function L(ha) {
var ia = "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>Climatização — resumo do cálculo</title><style>body{font:14px/1.45 sans-serif;max-width:900px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border:1px solid #999;padding:4px 8px;text-align:left;vertical-align:top}.p{color:#b00020;font-weight:600}</style></head><body>";
ia += "<h1>Climatização — resumo do cálculo</h1><p><b>Documento provisório:</b> o memorial completo da climatização falhou; este é o resumo do resultado do dimensionamento, com tudo o que ficou pendente.</p>";
ia += "<p>Situação: <b>" + (ha.ok ? "completo" : "INCOMPLETO — há pendências ou erros") + "</b>" + (ha.fixture ? " — <span class=\"p\">TABELAS DE TESTE, NÃO É NORMA</span>" : "") + "</p>";
if (e(ha.premissas).length) ia += "<h2>Premissas</h2><ul>" + ha.premissas.map(function (ja) { return "<li>" + d(ja.item) + ": " + d(ja.valor) + " <i>(" + d(ja.origem) + (ja.fonte ? "; " + d(ja.fonte) : "") + ")</i></li>"; }).join("") + "</ul>";
ia += "<h2>Ambientes</h2><table><tr><th>Ambiente</th><th>Carga</th><th>Solução escolhida</th><th>Equipamento</th></tr>";
e(ha.ambientes).forEach(function (ja) {
var ka = ja.carga, la = ja.escolha;
ia += "<tr><td>" + d(ja.nome) + "<br><small>" + h(ja.area_m2, 1) + " m²</small></td><td>" + (ka ? (ka.status === "ok" ? h(ka.requerida_BTUh) + " BTU/h" : "<span class=\"p\">PENDENTE</span> " + (ka.requerida_BTUh != null ? "(parcial/regra: " + h(ka.requerida_BTUh) + " BTU/h)" : "")) : "—") + "</td>" +
"<td>" + (la ? d(la.tipo) : (ja.climatizar ? "<span class=\"p\">sem solução</span>" : "não climatizado")) + "</td><td>" + (la && la.equipamento ? d(la.equipamento.fabricante + " " + la.equipamento.evaporadora + " / " + la.equipamento.condensadora) : "<span class=\"p\">pendente</span>") + "</td></tr>";
});
ia += "</table>";
if (e(ha.verificacoes).length) ia += "<h2>Verificações</h2><ul>" + ha.verificacoes.map(function (ja) { return "<li>" + d(ja.nome) + ": <b>" + (ja.status === "ok" ? "atende" : (ja.status === "reprovado" ? "não atende" : "não verificado")) + "</b></li>"; }).join("") + "</ul>";
if (e(ha.avisos).length) ia += "<h2>Avisos</h2><ul>" + ha.avisos.map(function (ja) { return "<li>[" + d(ja.gravidade) + "] " + d(ja.texto) + (ja.corrigir && ja.corrigir.texto ? " — <i>correção: " + d(ja.corrigir.texto) + "</i>" : "") + "</li>"; }).join("") + "</ul>";
if (e(ha.pendencias).length) ia += "<h2 class=\"p\">Não verificado: falta informação (" + ha.pendencias.length + ")</h2><ul>" + ha.pendencias.map(function (ja) { return "<li><b>" + d(ja.chave) + "</b> — " + d(ja.motivo) + "</li>"; }).join("") + "</ul>";
e(ha.normas).forEach(function (ja, ka) { if (!ka) ia += "<h2>Fontes</h2><ul>"; ia += "<li>" + d(typeof ja === "string" ? ja : (ja.norma || ja.titulo || JSON.stringify(ja))) + "</li>"; if (ka === ha.normas.length - 1) ia += "</ul>"; });
return ia + "</body></html>";
}
function M() {
if (!n.resultado) { n.msg = { k: "aviso", t: "Calcule primeiro: sem resultado não há o que apresentar." }; da(); return null; }
if (B()) return null;
var ha = g("ClimMemorial"), ia = null, ja = false, ka = "";
if (ha && ha.gerar) {
var la = O();
try {
var ma = ha.gerar(n.resultado, { obra: { nome: la.obra.nome || "", endereco: la.obra.local || "", cliente: la.obra.clienteNome || "" }, responsavel: { nome: la.d.responsavel || "", titulo: la.d.titulo || "", crea: la.d.crea || "" },
empresa: { nome: la.d.nome || "", cnpj: la.d.cnpj || "" }, documento: { revisao: "R00", data: new Date() } });
if (ma && ma.ok) { ia = ma.html; ja = true; } else ka = (ma && ma.motivo) || "sem motivo informado";
} catch (qa) { ia = null; ka = qa && qa.message ? qa.message : String(qa); }
} else ka = "módulo não carregado (js/climmemorial.js)";
if (!ia) ia = L(n.resultado);
if (a.TesteModulo && TesteModulo.marcarHtml) { var na = TesteModulo.marcarHtml(ia, "modela:hidraulica"); if (na == null) { da(); return null; } ia = na; }
n.memorialHtml = ia;
var oa = null;
try { var pa = new Blob([ia], { type: "text/html;charset=utf-8" }); oa = a.open ? a.open(URL.createObjectURL(pa), "_blank") : null; } catch (qa) { oa = null; }
if (!oa) K("climatizacao-resumo.html", ia, "text/html;charset=utf-8");
n.msg = { k: ja ? "ok" : "aviso", t: ja ? "Memorial gerado." : "O memorial completo da climatização falhou (" + ka + "): gerei um RESUMO do resultado, com as pendências. " + (oa ? "Aberto em outra janela." : "Baixado como HTML.") };
da();
return ia;
}
function N() {
var ha = [];
try { e(a.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []).forEach(function (ia) { if (ia && isFinite(ia.elevacao) && !/terreno|funda|sondag|cobertura|telhado/i.test(ia.nome || "")) ha.push({ nome: ia.nome || "Nível", cota: ia.elevacao }); }); } catch (ia) {}
return ha;
}
function O() {
var ha = {}, ia = null, ja = null;
try { if (a.Empresa && Empresa.dados) ha = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) ia = Empresa.logo(); } catch (la) {}
try { var ka = a.Gestao; if (ka && ka._bimSel && a.Store && a.Auth) ja = Store.obter(Auth.empresaId(), "obras", ka._bimSel); } catch (la) {}
return { d: ha, logo: ia, obra: ja || {} };
}
function P() {
if (!n.resultado) { n.msg = { k: "aviso", t: "Calcule primeiro: sem resultado não há o que desenhar." }; da(); return false; }
if (B()) return false;
var ha = g("ClimPranchas"), ia = s();
if (!ha || !ha.gerar) { n.msg = { k: "erro", t: "Pranchas: módulo não carregado (js/climpranchas.js)." }; da(); return false; }
var ja = O(), ka, la, ma = N();
try {
ka = ha.gerar(n.resultado, ia ? { estado: ia.estado, avaliarFam: ia.avaliarFam } : null, { pavimentos: ma, empresa: ja.d && ja.d.nome ? ja.d : "", responsavel: ja.d.responsavel || "", registro: ja.d.crea || "", tituloProfissional: ja.d.titulo || "",
obra: ja.obra.nome || "", proprietario: ja.obra.clienteNome || "", contratante: ja.obra.clienteNome || "", local: ja.obra.local || "", logo: ja.logo || null });
la = ka && ka.ok ? ha.exportar(ka, "pdf") : null;
} catch (oa) { n.msg = { k: "erro", t: "As pranchas falharam: " + (oa && oa.message ? oa.message : oa) }; da(); return false; }
if (!ka || !ka.ok) { n.msg = { k: "erro", t: "Pranchas: " + e(ka && ka.avisos).join(" ") }; da(); return false; }
if (!la) { n.msg = { k: "erro", t: "Pranchas geradas, mas o conversor para PDF (js/svgpdf.js) não está disponível." }; da(); return false; }
K("projeto-climatizacao.pdf", la, "application/pdf");
var na = ka.verificacao && ka.verificacao.sobreposicoes ? ka.verificacao.sobreposicoes : 0;
n.pranchas = { folhas: ka.folhas.length, avisos: e(ka.avisos).length, sobreposicoes: na };
n.msg = { k: e(ka.avisos).length || na ? "aviso" : "ok", t: "Pranchas geradas: " + ka.folhas.length + " folha(s) em PDF" + (e(ka.avisos).length ? " — " + ka.avisos.length + " aviso(s) da emissão: conferir (" + e(ka.avisos).slice(0, 2).join("; ") + ")" : "") + (na ? " — " + na + " texto(s) sobreposto(s)" : "") + "." };
da();
return true;
}
var Q = "orcapro:clim:pranchas-abas:";
function R() { var ha = a.Gestao; return String((ha && ha._bimSel) || ""); }
function S(ha) {
var ia = a.BimFolhaUI, ja = g("ClimPranchas"), ka = g("ClimDimensionar"), la = s();
if (!ia || !ia.salvarRegistro) return { ok: false, motivo: "as abas de folha do BIM não estão abertas" };
if (!ja || !ja.gerar || !ka || !ka.calcular) return { ok: false, motivo: "o cálculo ou as pranchas da climatização não carregaram" };
if (!la) return { ok: false, motivo: "Abra o BIM para gerar as pranchas da climatização." };
var ma = x(la);
if (Array.isArray(ha.ambientes)) { ma.ambientes = {}; e(la.estado.ambientes).forEach(function (qa) { ma.ambientes[qa.id] = { climatizar: ha.ambientes.indexOf(qa.id) >= 0 }; }); }
if (ha.estacao) ma.local = { estacao: ha.estacao };
var na = null; try { na = ka.calcular(ma); } catch (qa) { return { ok: false, motivo: "o cálculo falhou: " + (qa && qa.message ? qa.message : qa) }; }
var oa = O(), pa = null;
try {
pa = ja.gerar(na, { estado: la.estado, avaliarFam: la.avaliarFam }, { pavimentos: Array.isArray(ha.pavimentos) && ha.pavimentos.length ? ha.pavimentos : N(), codigo: "CLI", empresa: oa.d && oa.d.nome ? oa.d : "",
responsavel: oa.d.responsavel || "", registro: oa.d.crea || "", tituloProfissional: oa.d.titulo || "", obra: oa.obra.nome || "", proprietario: oa.obra.clienteNome || "", contratante: oa.obra.clienteNome || "", local: oa.obra.local || "", logo: oa.logo || null });
} catch (qa) { return { ok: false, motivo: "as pranchas falharam: " + (qa && qa.message ? qa.message : qa) }; }
if (!pa || !pa.ok) return { ok: false, motivo: e(pa && pa.avisos).join(" ") || "não gerou" };
ia._imagensExternas = ia._imagensExternas || {};
pa.folhas.forEach(function (qa) { ia._imagensExternas["climsvg:" + qa.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(qa.svg); });
return { ok: true, r: pa };
}
function T(ha) {
ha = ha || {};
var ia = (a.BimFolhaUI && a.BimFolhaUI._imagensExternas) || {}, ja = {};
Object.keys(ia).forEach(function (ua) { if (/^climsvg:/.test(ua)) ja[ua] = ia[ua]; });
var ka = S(ha); if (!ka.ok) return ka;
var la = ka.r, ma = a.BimFolhaUI, na = R(), oa = e(ma.registros()).filter(function (ua) { return ua && ua.origem === "clim" && String(ua.obraId || "") === na; })[0] || null;
var pa = { nome: "Pranchas da climatização", origem: "clim", formato: la.folhas[0] ? la.folhas[0].formato : "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, obraId: na,
folhas: la.folhas.map(function (ua, va) { return { id: "clim-" + ua.id, conteudo: ua.numero + " - " + ua.titulo, escala: ua.escala, blocos: [], imagemInteira: "climsvg:" + ua.id, n: va + 1, formato: ua.formato }; }) };
if (oa && oa.id) { pa.id = oa.id; pa.criadoEm = oa.criadoEm; }
var qa = a.Prancha || require("./prancha.js"), ra = qa.manterDesenho(pa, oa), sa = qa.textoAvisosDesenho(ra.avisos);
if (sa && typeof a.confirm === "function" && !a.confirm(sa)) {
Object.keys(ma._imagensExternas).forEach(function (ua) { if (/^climsvg:/.test(ua)) { if (ja[ua]) ma._imagensExternas[ua] = ja[ua]; else delete ma._imagensExternas[ua]; } });
return { ok: false, cancelado: true, motivo: "Geração cancelada: as folhas ficaram como estavam." };
}
var ta = ma.salvarRegistro(ra.reg); if (!ta) return { ok: false, motivo: "não consegui salvar as folhas" };
try { a.localStorage.setItem(Q + na, JSON.stringify({ ambientes: ha.ambientes || null, estacao: ha.estacao || "", pavimentos: ha.pavimentos || null })); } catch (ua) {}
return { ok: true, folhas: la.folhas.length, verificacao: la.verificacao || null, registro: ta.id };
}
function U() {
var ha = null; try { ha = JSON.parse(a.localStorage.getItem(Q + R()) || "null"); } catch (ja) { ha = null; }
var ia = S(ha || {}); return ia.ok ? { ok: true, folhas: ia.r.folhas.length } : ia;
}
function V() {
if (!b || b.getElementById("clim-calc-css")) return;
var ha = b.createElement("style"); ha.id = "clim-calc-css";
ha.textContent = "#clim-calc table.tbl td,#clim-calc table.tbl th{padding:5px 8px;vertical-align:top;font-size:12px} #clim-calc .clim-rola{overflow-x:auto;margin:4px 0 8px} #clim-calc .clim-sol{border:1px solid rgba(127,127,127,.35);border-radius:8px;padding:6px 10px;margin:4px 0}";
b.head.appendChild(ha);
}
function W(ha, ia) { return '<span style="font-weight:600;color:' + ia + '">' + d(ha) + "</span>"; }
function X(ha) {
var ia = v(ha);
if (!ia.length) return '<p class="muted" style="font-size:12px">Nenhum ambiente no modelo. Crie os ambientes (cômodos delimitados por paredes) na aba Ambientes: a climatização parte deles.</p>';
var ja = '<table class="tbl" data-clim="ambientes"><thead><tr><th>Ambiente</th><th>Área</th><th>Climatizar</th><th>Pessoas</th><th>Aparelhos</th></tr></thead><tbody>';
ia.forEach(function (ka) {
var la = n.amb[ka.id] || {}, ma = la.climatizar == null ? ka.climatizar !== false : la.climatizar;
ja += "<tr><td>" + d(ka.nome) + ' <span class="muted">(' + d(ka.uso) + ")</span></td><td>" + h(ka.area_m2, 1) + " m²</td>" +
'<td><input type="checkbox" data-clim-campo="a:' + d(ka.id) + ':climatizar"' + (ma ? " checked" : "") + "></td>" +
'<td><input class="inp" style="width:70px" inputmode="decimal" data-clim-campo="a:' + d(ka.id) + ':pessoas" value="' + d(la.pessoas != null ? la.pessoas : "") + '" placeholder="' + d(ka.pessoas != null ? ka.pessoas : "auto") + '"></td>' +
'<td><input class="inp" style="width:70px" inputmode="decimal" data-clim-campo="a:' + d(ka.id) + ':aparelhos" value="' + d(la.aparelhos != null ? la.aparelhos : "") + '" placeholder="' + d(ka.aparelhos != null ? ka.aparelhos : "auto") + '"></td></tr>';
});
return ja + "</tbody></table>";
}
function Y(ha) {
var ia = ha.carga;
if (!ia) return '<span class="muted">não calculada</span>';
var ja = (ia.status === "ok" ? W("atende o cálculo", m.ok) : W("não verificado: carga com pendência", m.aviso)) + " · requerida <b>" + h(ia.requerida_BTUh) + " BTU/h</b>";
ja += ' <span class="muted">(base: ' + d(String(ia.base || "").replace(/_/g, " ")) + (ia.sensivel_W != null ? "; componentes " + h(ia.total_BTUh) + " BTU/h" : "") + ")</span>";
var ka = ia.rapida;
if (ka && e(ka.regras).length) ja += '<div class="muted" style="font-size:11.5px">Regra de fabricante: ' + ka.regras.map(function (na) { return d(na.fabricante) + " " + h(na.BTUh) + " BTU/h"; }).join("; ") + (ka.faixaAshrae ? "; faixa ASHRAE " + h(ka.faixaAshrae.BTUh_de) + " a " + h(ka.faixaAshrae.BTUh_a) + " BTU/h" : "") + (ka.divergencia_pct != null ? "; divergência " + h(ka.divergencia_pct, 0) + " %" : "") + "</div>";
var la = e(ia.componentes).filter(function (na) { return na.status !== "ok"; });
if (la.length) ja += '<div style="font-size:11.5px;color:' + m.aviso + '">Componente sem coeficiente (não verificado): ' + la.slice(0, j).map(function (na) { return d(na.tipo + (na.alvo ? " " + na.alvo : "")); }).join(", ") + "</div>";
var ma = e(ia.componentes).filter(function (na) { return na.fonte; }).map(function (na) { return na.fonte; }).filter(function (na, oa, pa) { return pa.indexOf(na) === oa; });
if (ma.length) ja += '<div class="muted" style="font-size:11px">Fontes: ' + ma.slice(0, 4).map(function (na) { return d(typeof na === "string" ? na : (na.norma || na.texto || JSON.stringify(na))); }).join(" · ") + "</div>";
return ja;
}
function Z(ha, ia, ja) {
var ka = D(ia), la = "";
var ma = E(ja, ha.id).some(function (na) { return ka[na.id]; });
e(ha.solucoes).forEach(function (na, oa) {
var pa = na.viavel !== false, qa = ha.escolha && ha.escolha.tipo === na.tipo;
la += '<div class="clim-sol" data-clim-sol="' + d(ha.id) + ":" + d(na.tipo) + '"><b>' + (oa + 1) + ". " + d(na.nome) + "</b>" + (qa ? " " + W("1ª do cálculo", m.ok) : "") +
'<ul style="margin:2px 0;padding-left:18px;font-size:12px">' + e(na.justificativa).map(function (ra) { return "<li>" + d(ra) + "</li>"; }).join("") + "</ul>" +
(pa ? '<button class="btn sm primary" data-clim="aplicar" data-amb="' + d(ha.id) + '" data-tipo="' + d(na.tipo) + '"' + (ma ? " disabled" : "") + ' title="Coloca a evaporadora, a condensadora, a linha frigorígena, o dreno e o ponto de força num lote só (Ctrl+Z desfaz)">' + (ma ? "Já aplicado" : "Aplicar esta solução") + "</button>" : "") + "</div>";
});
return la || '<span class="muted">sem solução viável (veja os avisos)</span>';
}
function _(ha) {
if (n.resultado && ha && n.opsNoCalculo != null && z(ha) !== n.opsNoCalculo) return '<div data-clim="obsoleto" style="border:1px solid ' + m.aviso + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>O modelo mudou desde o cálculo.</b> Os números não valem mais e as saídas estão bloqueadas: calcule de novo.</div>' + $(ha);
return $(ha);
}
function $(ha) {
var ia = n.resultado;
if (!ia) return '<p class="muted" style="font-size:12px">Calcule para ver a carga por ambiente e as soluções.</p>';
var ja = '<div data-clim="resultado">';
var ka = ia.resumo || {};
ja += '<p style="font-size:12px;margin:4px 0">' + (ia.ok ? W("completo", m.ok) : W("incompleto: há pendências ou erros", m.aviso)) + " · " + h(ka.climatizados) + " de " + h(ka.ambientes) + " ambiente(s) climatizados · carga " + h(ka.carga_BTUh) + " BTU/h" +
(ia.fixture ? " · " + W("TABELAS DE TESTE — NÃO É NORMA", m.falha) : "") + "</p>";
e(ia.ambientes).forEach(function (oa) {
if (!oa.climatizar) { ja += '<div class="clim-sol"><b>' + d(oa.nome) + '</b> <span class="muted">— não climatizado</span></div>'; return; }
ja += '<div class="clim-sol" data-clim-amb="' + d(oa.id) + '"><b>' + d(oa.nome) + "</b> · " + h(oa.area_m2, 1) + " m²<div style=\"margin:3px 0\">" + Y(oa) + "</div>" + Z(oa, ha, ia) + "</div>";
});
if (e(ia.centrais).length) {
var la = D(ha), ma = E(ia, null).some(function (oa) { return la[oa.id]; }) && ia.centrais.length > 0 && n.central === "sim";
ja += '<div class="clim-sol" data-clim="centrais"><b>Soluções centrais</b> (uma condensadora para vários ambientes)<ul style="margin:2px 0;padding-left:18px;font-size:12px">' + ia.centrais.map(function (oa) {
return "<li><b>" + d(oa.tipo) + "</b> · " + h(oa.carga_BTUh) + " BTU/h" + (oa.fachadaEvitada != null ? " · " + h(oa.fachadaEvitada) + " condensadora(s) a menos na fachada" : "") + (oa.justificativa ? " — " + d(oa.justificativa) : "") +
(e(oa.pendencias).length ? ' <span style="color:' + m.aviso + '">não verificado: ' + d(e(oa.pendencias).map(function (pa) { return pa.chave || pa; }).join(", ")) + "</span>" : "") + "</li>";
}).join("") + '</ul><button class="btn sm" data-clim="central"' + (ma ? " disabled" : "") + ' title="Recalcula com uma condensadora para todos os ambientes e aplica">' + (ma ? "Já aplicado" : "Aplicar solução central") + "</button></div>";
}
var na = J(ia);
if (na.length && g("ProblemaCard")) ja += '<div data-clim="problemas">' + ProblemaCard.lista(na, { titulo: "Avisos e correções (" + na.length + ")", prefixoIndice: "", acoes: function (oa) { return oa.temOps ? oa.texto : false; }, gravidade: "aviso" }) + "</div>";
if (e(ia.pendencias).length) {
ja += '<div data-clim="pendencias" style="font-size:12px;margin:8px 0"><b>Não verificado: falta informação (' + ia.pendencias.length + ')</b><ul style="margin:4px 0;padding-left:18px">' +
ia.pendencias.slice(0, j).map(function (oa) { return "<li><b>não verificado: falta " + d(oa.chave) + "</b> — " + d(oa.motivo) + (e(oa.usadoEm).length ? ' <span class="muted">(' + d(e(oa.usadoEm).join("; ")) + ")</span>" : "") + "</li>"; }).join("") + "</ul></div>";
}
return ja + "</div>";
}
function aa(ha) {
var ia = '<details open data-clim="raiz" style="margin-top:14px;border-top:1px solid rgba(127,127,127,.35);padding-top:8px"><summary style="cursor:pointer;font-weight:600;font-size:13.5px">Climatização</summary>';
if (!ha) return ia + '<p class="muted">Abra o BIM para calcular a climatização.</p></details>';
var ja = t();
ia += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
'<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Cidade / estação climática</span><select class="inp" data-clim-campo="estacao">' +
(ja.length ? ja.map(function (la) { return '<option value="' + d(la) + '"' + (la === n.estacao ? " selected" : "") + ">" + d(la) + "</option>"; }).join("") : '<option value="">(tabela de condições externas indisponível)</option>') + "</select></label>" +
'<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:160px;flex:1"><span>Condensadora</span><select class="inp" data-clim-campo="central"><option value="auto"' + (n.central === "auto" ? " selected" : "") + '>Automática</option><option value="sim"' + (n.central === "sim" ? " selected" : "") + '>Uma para todos (central)</option><option value="nao"' + (n.central === "nao" ? " selected" : "") + ">Uma por ambiente</option></select></label></div>";
ia += X(ha);
if (n.msg) ia += '<div data-clim="msg" data-k="' + d(n.msg.k) + '" style="border:1px solid ' + (n.msg.k === "erro" ? m.falha : (n.msg.k === "aviso" ? m.aviso : m.ok)) + ';border-radius:8px;padding:6px 10px;margin:8px 0;font-size:12.5px">' + d(n.msg.t) + "</div>";
ia += ca();
var ka = !!n.resultado;
ia += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0"><button class="btn sm primary" data-clim="calcular">Calcular</button>' +
'<button class="btn sm" data-clim="desfazer"' + (n.aplicado ? "" : " disabled") + ' title="Remove o que a última aplicação colocou no modelo">Desfazer a aplicação</button>' +
'<button class="btn sm" data-clim="memorial"' + (ka ? "" : " disabled") + ">Memorial</button>" +
'<button class="btn sm" data-clim="pranchas"' + (ka ? "" : " disabled") + ' title="Planta por pavimento, esquema frigorígeno, dutos, detalhes e quadro de cargas (PDF)">Pranchas (PDF)</button>' +
(ka ? '<button class="btn sm ghost" data-clim="limpar">Limpar</button>' : "") + "</div>";
return ia + _(ha) + "</details>";
}
function ba() {
var ha = [];
e(n.resultado && n.resultado.avisos).forEach(function (ia) { if (ia.gravidade !== "info" && /diverg[êe]ncia alta/i.test(ia.texto || "") && e(ia.elementos)[0] != null) ha.push("divergencia_carga:" + ia.elementos[0]); });
return ha;
}
function ca() {
var ha = a.HidCalcUI;
if (!ha || !ha.htmlConfirmacoes) return "";
return ha.htmlConfirmacoes(n.conf, { raiz: 'data-clim="conf"', item: 'data-clim="conf-item"', add: 'data-clim="conf-add"', del: 'data-clim="conf-del"', campo: "data-clim-campo", pre: "cf:", sugestoes: ba() });
}
function da() { if (n._raiz && n._raiz.parentNode) ea(n._raiz); }
function ea(ha) {
var ia = s();
V(); u();
ha.innerHTML = aa(ia).replace(/(<table class="tbl")/g, '<div class="clim-rola">$1').replace(/<\/table>/g, "</table></div>");
if (g("ProblemaCard")) {
ProblemaCard.ligar(ha, {
corrigir: function (ja) {
var ka = Number(String(ja).replace(/^c/, "")), la = n.resultado && n.resultado.avisos[ka];
if (B()) return;
if (la && la.corrigir && e(la.corrigir.ops).length) F(la.corrigir.ops, "Correção aplicada");
}
});
}
}
function fa(ha) {
ha.onclick = function (ia) {
var ja = ia.target && ia.target.closest ? ia.target.closest("[data-clim]") : null; if (!ja || ja.disabled) return;
var ka = ja.getAttribute("data-clim");
if (ka === "calcular") C();
else if (ka === "aplicar") G(ja.getAttribute("data-amb"), ja.getAttribute("data-tipo"));
else if (ka === "central") H();
else if (ka === "desfazer") I();
else if (ka === "memorial") M();
else if (ka === "conf-add") { var la = a.HidCalcUI.confAdicionar(n.conf); if (la) n.msg = { k: "aviso", t: la }; else { n.msg = { k: "info", t: "Confirmação registrada: calcule de novo para ela valer." }; p(); } da(); }
else if (ka === "conf-del") { n.conf.confirmacoes.splice(Number(ja.getAttribute("data-i")), 1); p(); da(); }
else if (ka === "pranchas") P();
else if (ka === "limpar") { n.resultado = null; n.opsNoCalculo = null; n.msg = null; n.escolhas = {}; da(); }
};
ha.onchange = function (ia) {
var ja = ia.target, ka = ja && ja.getAttribute ? ja.getAttribute("data-clim-campo") : null; if (!ka) return;
var la = ja.type === "checkbox" ? ja.checked : ja.value;
if (ka === "estacao") n.estacao = la;
else if (ka === "central") n.central = la;
else if (ka.indexOf("cf:") === 0) n.conf[ka.split(":")[1]] = la;
else if (ka.indexOf("a:") === 0) {
var ma = ka.split(":"), na = ma.slice(1, ma.length - 1).join(":"), oa = ma[ma.length - 1];
n.amb[na] = n.amb[na] || {}; n.amb[na][oa] = la;
}
p();
};
}
var ga = {
VERSAO: 1, estado: n,
montar: function (ha) {
if (!ha || !b) return false;
var ia = b.createElement("div"); ia.id = "clim-calc"; ha.appendChild(ia);
n._raiz = ia; fa(ia); ea(ia);
return true;
},
calcular: C, aplicarSolucao: G, aplicarCentral: H, desfazerAplicacao: I, memorial: M, pranchas: P, pranchasNasAbas: T, refazerImagens: U,
entrada: function () { var ha = s(); if (ha) u(); return ha ? x(ha) : null; },
problemas: J, htmlSimples: L, opsDe: E
};
a.ClimCalcUI = ga;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
