/*RA:1ac42ba56d5eba8b976508199e361516:c70f6414dbd52f8073353fd8ca392d71*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) { return null; } } return null; }
function c(m) { return String(m == null ? "" : m).replace(/[&<>"']/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[n]; }); }
function d(m) { return String(Math.round((Number(m) || 0) * 100) / 100).replace(".", ","); }
function e(m) { return Object.prototype.toString.call(m) === "[object Array]" ? m : []; }
var f = { medido: "#2e7d32", estimado: "#b26a00", implicito: "#b26a00", sugerido: "#b26a00", pendente: "#c62828" };
var g = { medido: "medido", estimado: "estimado", implicito: "implícito", sugerido: "sugerido", pendente: "pendente" };
var h = {
medido: "Verde: a quantidade está no IFC (Qto do arquivo).",
estimado: "Amarelo: o IFC não trouxe o Qto — estimado pela geometria simples do arquivo. Estimado não vale como medido: confira.",
implicito: "Amarelo: o modelo não desenha, mas a obra consome — só entra com o seu OK.",
sugerido: "Amarelo: padrão do orçamento ou taxa do catálogo — só entra com o seu OK.",
pendente: "Vermelho: falta medida, composição ou parâmetro — o motivo está na linha."
};
function i(m) { return '<span title="' + c(h[m] || "") + '" style="display:inline-block;padding:1px 8px;border-radius:10px;font-size:11.5px;font-weight:600;color:#fff;background:' + (f[m] || "#666") + '">' + c(g[m] || m) + "</span>"; }
function j(m) { return m.origem === "medido" && m.estado === "ok" && m.codigo && m.quantidade > 0; }
function k(m) { return m.estado === "ok" && !!m.codigo && m.quantidade > 0; }
var l = {
_st: null,
COR: f,
ativo: function () { var m = b("MorUI", "./ui.js"); return !!(m && m.ativo && m.ativo()); },
botaoHtml: function () {
if (!l.ativo()) return "";
return '<button class="btn sm" id="mor-ifc-orcar" title="Lê o modelo inteiro (todas as disciplinas) e monta o orçamento completo: medido, implícito, sugerido e pendente — você confere e dá OK antes de entrar (prévia)">' + (typeof Icones !== "undefined" ? Icones.get("calc", 15) : "") + " Orçar pelo modelo</button>";
},
htmlConfiguracao: function (m, n) {
return '<div id="mor-ifc-cfg">' +
(e(n).length ? '<p data-mor-ifc-pre="1" style="margin:0 0 8px;font-size:12.5px"><b>Arquivo já escolhido:</b> ' + e(n).map(function (o) { return c(o.name); }).join(", ") + ' <span class="muted">(vindo do leitor de documento — para trocar, escolha outro abaixo)</span></p>' : "") +
'<p class="muted" style="margin:0 0 8px;font-size:12.5px">Lê o IFC inteiro e orça o que o modelo mostra <b>e o que a obra consome sem estar desenhado</b> (chapisco, fôrma, impermeabilização…). Cada linha diz de onde veio; <b>nada implícito entra sem o seu OK</b>.</p>' +
'<div class="field"><label for="mor-ifc-padrao">Padrão do orçamento</label><select id="mor-ifc-padrao"><option value="baixo">Baixo (popular)</option><option value="medio" selected>Médio (normal)</option><option value="alto">Alto</option></select>' +
'<span class="muted" style="font-size:12px">O padrão só escolhe o material onde o IFC não diz; o material informado no IFC vence.</span></div>' +
(l.projeto()
? '<div class="field"><label for="mor-ifc-arq">Arquivos do projeto</label><input type="file" id="mor-ifc-arq" accept=".ifc,.dxf,.pdf,.dwg" multiple aria-label="Arquivos do projeto (IFC, DXF, PDF)">' +
'<span class="muted" style="font-size:12px">Solte de uma vez o IFC, os DXF e os PDF (arquitetura, elétrico). O sistema decide a disciplina, a escala e o pavimento sozinho; o que não reconhecer fica fora do orçamento, contado. DWG: exporte em DXF.</span>'
: '<div class="field"><label for="mor-ifc-arq">Arquivo IFC</label><input type="file" id="mor-ifc-arq" accept=".ifc" aria-label="Arquivo IFC">') +
(m ? ' <span class="muted" style="font-size:12px">ou deixe em branco para usar as peças já abertas no BIM (leitura parcial: sem Psets, camadas nem ambientes).</span>' : "") + "</div>" +
'<details><summary><b>Parâmetros que o IFC não traz</b> <span class="muted" style="font-weight:400">(em branco = o item fica pendente)</span></summary>' +
'<div class="row" style="gap:8px;flex-wrap:wrap">' +
l._campo("mor-ifc-p-profEsc", "Profundidade escavada das fundações (m)") + l._campo("mor-ifc-p-folga", "Folga de trabalho da cava (m)") + l._campo("mor-ifc-p-dmt", "Distância ao bota-fora (km)") +
l._campo("mor-ifc-p-espSuporte", "Espaçamento entre suportes de tubo (m)") + l._campo("mor-ifc-p-empolamento", "Empolamento do solo (0,25 = 25 %; padrão 0,25)") + "</div></details>" +
'<div id="mor-ifc-res" aria-live="polite" style="margin-top:10px"></div></div>';
},
projeto: function () { return !!b("ProjOrcar", "../projorc.js"); },
htmlLido: function (m) {
var n = b("ProjOrcar", "../projorc.js");
return '<details open id="mor-proj-lido" style="margin-bottom:8px"><summary style="font-size:13px"><b>O que foi lido</b> (' + e(m).length + ' arquivo(s))</summary>' + e(m).map(function (o) {
var p = o.resumo || {}, q = p.eletrica || {}, r = '<div class="card" data-proj-arquivo="' + c(o.arquivo) + '" style="margin:6px 0;padding:8px;font-size:12.5px"><b>' + c(o.arquivo) + '</b> <span class="muted">(' + c(String(o.tipo).toUpperCase()) + ")</span>";
if (o.erro) r += '<div data-proj-erro="1" style="color:#c62828;margin-top:4px">' + c(o.erro) + "</div>";
if (e(o.disciplinas).length) r += '<div style="margin-top:4px"><b>Disciplina:</b> ' + c(o.disciplinas.join(", ")) + ' <span class="muted">— ' + c(String(o.porqueDisciplina).slice(0, 300)) + "</span></div>";
if (o.escala) r += "<div><b>Escala/fator:</b> " + c(o.escala) + (o.escalaComo ? ' <span class="muted">— ' + c(o.escalaComo) + "</span>" : "") + "</div>";
if (e(o.pavimentos).length) r += "<div><b>Pavimentos:</b> " + c(o.pavimentos.join(" · ")) + "</div>";
if (o.tipo !== "ifc" && o.resumo) {
var s = Object.keys(p.paredePorEsp || {}).map(function (u) { return d(p.paredePorEsp[u]) + " m de " + u; });
var t = Object.keys(p.loucas || {}).map(function (u) { return p.loucas[u] + " " + u; });
r += '<div data-proj-contagens="1"><b>Contagens:</b> parede ' + (s.length ? s.join(", ") : "0 m") + " · " + p.portas + " porta(s) · " + p.janelas + " janela(s) · " + p.ambientes + " ambiente(s)" + (p.ambientesSemNome ? " (" + p.ambientesSemNome + " sem nome)" : "") + (p.ambientesPendentes ? ' <span style="color:#c62828">(' + p.ambientesPendentes + " pendente(s))</span>" : "") +
" · louças: " + (t.length ? t.join(", ") : "0") + " · elétrica: " + q.luz + " luz, " + q.tomadas + " tomada(s), " + q.quadros + " quadro(s), " + q.disjuntores + " disjuntor(es)</div>";
}
if (e(o.avisos).length) r += '<ul style="margin:4px 0 0 18px;color:#8a5a00">' + o.avisos.slice(0, 12).map(function (u) { return "<li>" + c(u) + "</li>"; }).join("") + (o.avisos.length > 12 ? "<li>… e mais " + (o.avisos.length - 12) + "</li>" : "") + "</ul>";
if (n && e(o.plantas).length) r += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">' + o.plantas.slice(0, 8).map(function (u) { return '<figure style="margin:0;flex:1 1 300px"><figcaption class="muted" style="font-size:11.5px">' + c(u.nome) + ' — <span style="color:#d32f2f">parede</span> · <span style="color:#2e7d32">porta</span> · <span style="color:#1565c0">janela</span></figcaption>' + n.svgPlanta(u, { largura: 520 }) + "</figure>"; }).join("") + "</div>";
return r + "</div>";
}).join("") + "</details>";
},
_campo: function (m, n) { return '<div class="field" style="min-width:210px"><label for="' + m + '">' + c(n) + '</label><input type="text" inputmode="decimal" id="' + m + '" style="width:100%"></div>'; },
htmlCobertura: function (m) {
var n = m.cobertura; if (!n) return "";
var o = '<div class="muted" style="font-size:12.5px;margin-bottom:6px"><b>Leitura do modelo:</b> ' + n.lidos + " elemento(s) lido(s) → <b>" + n.classificados + "</b> classificado(s), <b>" + n.semRegra.length + "</b> sem regra" +
(n.completa ? " <span style=\"color:#2e7d32\">(nada foi descartado em silêncio)</span>" : ' <span style="color:#c62828">(a contagem não fecha — avise o suporte)</span>') + ". Ambientes (IfcSpace): " + n.ambientes + ".</div>";
if (n.semRegra.length) o += '<details style="margin-bottom:6px"><summary style="font-size:12.5px"><b>' + n.semRegra.length + ' elemento(s) sem regra</b> (não entram no orçamento; decida caso a caso)</summary><ul style="margin:4px 0 0 18px;font-size:12px">' +
n.semRegra.slice(0, 80).map(function (p) { return "<li>" + c(p.classe) + (p.predef ? " " + c(p.predef) : "") + " «" + c(p.nome) + "»" + (p.material ? " [" + c(p.material) + "]" : "") + " — " + c(p.motivo) + "</li>"; }).join("") + (n.semRegra.length > 80 ? "<li>… e mais " + (n.semRegra.length - 80) + "</li>" : "") + "</ul></details>";
return o;
},
htmlConferencia: function (m) {
var n = m.res, o = m.lidos ? l.htmlLido(m.lidos) : "";
var p = n.cobertura && n.cobertura.naoReconhecidos;
if (m.lidos) o += '<div data-proj-naorec="' + (p || 0) + '" style="margin:6px 0;font-size:12.5px;color:' + (p ? "#c62828" : "#2e7d32") + '"><b>Não reconhecido: ' + (p || 0) + " item(ns)</b> — fora do orçamento" + (p ? " (lista em «sem regra», abaixo)" : "") + "</div>";
if (m.lidos && m.modeloProj && b("ProjModelar", "../projmodelar.js")) o += '<div style="margin:6px 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn" data-proj-modelar="1" title="Cria no BIM as paredes (cortadas nos vãos pelas portas e janelas), as louças e os pavimentos — tudo numa operação só: Ctrl+Z desfaz">Modelar no 3D</button><span id="mor-proj-modelado" class="muted" style="font-size:12.5px">' + (m.modelado ? c(m.modelado.texto) : "") + "</span></div>";
o += l.htmlCobertura(n);
var q = n.contagem || {};
o += '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:6px 0">' + ["medido", "estimado", "implicito", "sugerido", "pendente"].map(function (u) { return i(u) + " <b>" + (q[u] || 0) + "</b>"; }).join(" &nbsp; ") + "</div>";
e(n.premissas).length && (o += '<details style="margin-bottom:6px"><summary style="font-size:12.5px"><b>Premissas</b> (' + n.premissas.length + ')</summary><ul style="margin:4px 0 0 18px;font-size:12px">' + n.premissas.map(function (u) { return "<li>" + c(u) + "</li>"; }).join("") + "</ul></details>");
n.etapas.forEach(function (u) {
var v = a.MorIfcOrc ? a.MorIfcOrc.resumoEtapa(u) : {};
o += '<div class="card" style="margin:8px 0;padding:8px"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1">' + c(u.nome) + '</b>' +
["medido", "estimado", "implicito", "sugerido", "pendente"].filter(function (w) { return v[w]; }).map(function (w) { return i(w) + " " + v[w]; }).join(" ") +
' <button type="button" class="btn sm" data-mor-ifc-okEtapa="' + c(u.id) + '" title="Dá OK em todas as linhas desta etapa que têm código e quantidade">OK todos da etapa</button></div>' +
'<div style="overflow:auto"><table class="tbl" style="width:100%"><thead><tr><th style="width:28px"></th><th>Origem</th><th>Serviço</th><th>Un</th><th class="num">Qtd</th><th></th></tr></thead><tbody>' +
u.linhas.map(function (w) {
var x = !!m.marcadas[w.id], y = k(w), z = !!m.aceitos[w.id];
var A = w.qtdFonte ? ' <span class="muted" style="font-size:11px" title="Fonte da quantidade: ifc = Qto do arquivo; estimado = geometria simples; misto = os dois">(' + c(w.qtdFonte) + ")</span>" : "";
return '<tr data-mor-ifc-linha="' + c(w.id) + '"' + (w.estado === "pendente" ? ' style="background:rgba(198,40,40,.06)"' : "") + '><td><input type="checkbox" data-mor-ifc-marca="' + c(w.id) + '"' + (x ? " checked" : "") + (y ? "" : " disabled") + ' aria-label="Lançar esta linha"></td>' +
"<td>" + i(w.origem) + (z ? ' <span title="OK dado" style="color:#2e7d32">✓</span>' : "") + "</td>" +
"<td>" + c(w.descricao) + (w.codigo ? ' <span class="muted" style="font-size:11px">' + c(w.codigo) + "</span>" : "") + (w.erro ? '<br><span style="font-size:11.5px;color:#c62828">' + c(w.erro) + "</span>" : "") + "</td>" +
"<td>" + c(w.unidade) + '</td><td class="num">' + d(w.quantidade) + A + '</td><td style="white-space:nowrap"><button type="button" class="btn sm" data-mor-ifc-porque="' + c(w.id) + '">Por quê?</button>' +
(y && !z && w.origem !== "medido" ? ' <button type="button" class="btn sm" data-mor-ifc-ok="' + c(w.id) + '">OK</button>' : "") + "</td></tr>";
}).join("") + "</tbody></table></div></div>";
});
var r = e(n.incluidos);
if (r.length) o += '<details style="margin:8px 0"><summary style="font-size:12.5px"><b>Já incluso na composição — NÃO lançado (' + r.length + ")</b> (evita dupla contagem)</summary><ul style=\"margin:4px 0 0 18px;font-size:12px\">" +
r.map(function (u) { return "<li><b>" + c(u.rotulo || u.regra) + "</b>" + (u.tipo === "modelado" ? " (já modelado no IFC)" : "") + " — " + c(u.motivo) + "</li>"; }).join("") + "</ul></details>";
var s = e(n.faltas);
o += '<div class="card" style="margin:8px 0;padding:8px"><b>Checklist de completude por disciplina</b> <span class="muted" style="font-size:12px">(par obrigatório: o que costuma faltar)</span>' +
(s.length ? '<ul style="margin:4px 0 0 18px;font-size:12.5px">' + s.map(function (u) { return '<li style="color:#c62828"><b>' + c(u.disciplina) + ":</b> " + c(u.aviso) + "</li>"; }).join("") + "</ul>" : '<p style="margin:4px 0 0;color:#2e7d32;font-size:12.5px">Todos os pares obrigatórios fecham.</p>') + "</div>";
var t = e(n.semMedida);
if (t.length) o += '<details style="margin:8px 0"><summary style="font-size:12.5px"><b>Regras que não puderam ser avaliadas por falta de medida no IFC (' + t.length + ")</b></summary><ul style=\"margin:4px 0 0 18px;font-size:12px\">" + t.map(function (u) { return "<li>" + c(u.regra) + " — " + c(u.erro) + " (" + u.elementos.length + " elemento(s))</li>"; }).join("") + "</ul></details>";
return o;
},
htmlPorque: function (m) {
var n = a.MorPorque || b("MorPorque", "./porque.js"), o = n ? n.explicar(m) : { tem: false };
var p = '<div style="font-size:13px">' + i(m.origem) + ' <b>' + c(m.descricao) + "</b>" + (m.codigo ? ' <span class="muted">(' + c(m.codigo) + ")</span>" : "") + "<br>";
if (m.mor && m.mor.porque) p += '<p style="margin:8px 0 4px"><b>Por quê:</b> ' + c(m.mor.porque) + "</p>";
p += "<p style=\"margin:4px 0\"><b>Conta:</b> " + c((o && o.formulaNumeros) || m.formula || "") + (m.quantidade ? " → <b>" + d(m.quantidade) + " " + c(m.unidade) + "</b>" : "") + "</p>";
p += '<p style="margin:4px 0"><b>Regra:</b> ' + c((m.mor && m.mor.regra) || "") + (m.mor && m.mor.ifc && m.mor.ifc.origemRegra ? " — origem: " + c(m.mor.ifc.origemRegra.tipo) + " (" + c(m.mor.ifc.origemRegra.ref) + ")" : "") + "</p>";
if (m.formula) p += '<p style="margin:4px 0" class="muted">' + c(m.formula) + "</p>";
if (m.qtdFonte) p += '<p style="margin:4px 0"><b>Fonte da quantidade:</b> ' + c(m.qtdFonte) + (m.qtdFonte === "estimado" || m.qtdFonte === "misto" ? " — estimado pela geometria simples do arquivo; <b>não é medida do modelo</b>" : " — Qto do arquivo IFC") + "</p>";
if (m.mor && e(m.mor.premissas).length) p += '<p style="margin:4px 0"><b>Premissas:</b></p><ul style="margin:0 0 0 18px">' + m.mor.premissas.map(function (q) { return "<li>" + c(q) + "</li>"; }).join("") + "</ul>";
if (m.erro) p += '<p style="margin:4px 0;color:#c62828"><b>Pendência:</b> ' + c(m.erro) + "</p>";
p += '<p style="margin:8px 0 2px"><b>Elemento(s) de origem</b> (' + e(m.elementos).length + "):</p><ul style=\"margin:0 0 0 18px;max-height:180px;overflow:auto\">" +
e(m.elementos).slice(0, 40).map(function (q) { var r = l._st && l._st.origemPorId && l._st.origemPorId[q.id]; return "<li>" + c(q.classe) + " «" + c(q.nome) + "»" + (r ? ' <span class="muted" data-proj-origem="1">— ' + c(r.arquivo) + ", " + c(r.folha) + (r.vista ? ", " + c(r.vista) : "") + " (" + c(r.disciplina) + ")</span>" : "") + "</li>"; }).join("") + (e(m.elementos).length > 40 ? "<li>…</li>" : "") + "</ul>";
return p + "</div>";
},
_num: function (m) {
var n = typeof document !== "undefined" ? document.getElementById(m) : null; if (!n) return undefined;
var o = String(n.value || "").trim().replace(",", "."); if (!o) return undefined;
var p = Number(o); return isFinite(p) && p >= 0 ? p : undefined;
},
_params: function () {
var m = {}, n, o = { profEsc: "mor-ifc-p-profEsc", folga: "mor-ifc-p-folga", dmt: "mor-ifc-p-dmt", espSuporte: "mor-ifc-p-espSuporte", empolamento: "mor-ifc-p-empolamento" };
for (n in o) { var p = l._num(o[n]); if (p !== undefined && (n !== "espSuporte" || p > 0)) m[n] = p; }
return m;
},
_obterBase: function (m, n) { var o = a.MorUI; return o && o._obterBase ? o._obterBase(m, n) : null; },
_arquivos: function (m) {
var n = typeof document !== "undefined" ? document.getElementById("mor-ifc-arq") : null;
var o = n && n.files && n.files.length ? Array.prototype.slice.call(n.files) : [];
return o.length ? o : e(m && m.arquivosPre);
},
_etapas: function (m, n) {
var o = n.length && l.projeto() && !(n.length === 1 && /\.ifc$/i.test(n[0].name));
if (!n.length) return [{ id: "ler", nome: "Lendo as peças abertas no BIM", medida: false }, { id: "orcar", nome: "Orçando", medida: false }];
if (!o) return [{ id: "abrir", nome: "Abrindo o arquivo", peso: 2 }, { id: "entidades", nome: "Lendo as entidades do modelo", peso: 6 }, { id: "medir", nome: "Medindo o modelo", peso: 2, medida: false }, { id: "orcar", nome: "Orçando", peso: 1, medida: false }];
var p = n.map(function (r, s) { return { id: "f" + s, nome: "Lendo " + r.name + " (" + (s + 1) + " de " + n.length + ")", peso: Math.max(1, Math.round((r.size || 0) / 1024)) }; });
var q = p.reduce(function (r, s) { return r + s.peso; }, 0);
p.push({ id: "juntar", nome: "Juntando os arquivos e orçando", peso: Math.max(1, Math.round(q / 10)), medida: false });
return p;
},
_rodar: function (m, n, o) {
var p = a.MorIfcLer, q = a.MorIfcOrc, r = (document.getElementById("mor-ifc-padrao") || {}).value || "medio", s = l._params();
o = o || (a.MorProgresso ? a.MorProgresso.criar([]) : { avancar: function () {}, iniciar: function () {}, concluir: function () {}, aoCancelar: function () {}, cancelado: false });
var t = function () { return !!o.cancelado; };
var u = function (y) {
o.iniciar("orcar");
setTimeout(function () {
try {
if (t()) { n(null, "cancelado"); return; }
var z = q.orcar(y, { padrao: r, params: s, obter: function (A, B) { return l._obterBase(A, B); } });
if (!z.ok) { n(null, z.erro); return; }
n(z, null);
} catch (A) { n(null, "Falha ao orçar: " + A.message); }
}, 20);
};
var v = l._arquivos(m), w = v[0];
m.lidos = null; m.origemPorId = null; m.modeloProj = null; m.modelado = null;
if (v.length && l.projeto() && !(v.length === 1 && /\.ifc$/i.test(w.name))) { l._rodarProjeto(m, v, r, s, n, o); return; }
if (w) {
if (w.size > 150 * 1024 * 1024) { n(null, "Arquivo com mais de 150 MB: a leitura completa trava a aba. Abra o modelo no BIM e use «as peças já abertas» (leitura parcial)."); return; }
var x = a.MorProgresso;
if (!x) { n(null, "O módulo de progresso não carregou: atualize a página (Ctrl+F5)."); return; }
x.lerArquivo(w, "texto", o, "abrir", function (y, z) {
if (y === null || y === undefined) { n(null, z || "Falha ao ler o arquivo."); return; }
p.lerAsync(y, {}, function (A, B) {
if (A === "entidades") o.avancar("entidades", Math.round(B * 1000), 1000, { detalhe: "varrendo " + x.fmtBytes(w.size) + " de texto do IFC" });
else o.avancar("medir", null, null, { detalhe: "calculando as quantidades de cada peça (roda de uma vez)" });
}, function (A, B) {
if (!A) { n(null, B === "cancelado" ? "cancelado" : (B || "Não consegui ler o IFC.")); return; }
m.arquivo = w.name; u(A);
}, t);
});
return;
}
if (m.elementosViewer && m.elementosViewer.length) { m.arquivo = "(peças abertas no BIM)"; o.iniciar("ler"); u(p.deElementosViewer(m.elementosViewer)); return; }
n(null, "Escolha o arquivo .ifc (ou abra um modelo no BIM).");
},
_rodarProjeto: function (m, n, o, p, q, r) {
var s = a.ProjOrcar, t = a.MorIfcLer, u = a.MorProgresso, v = [], w = 0, x = n.length;
var y = function () { return !!(r && r.cancelado); };
function z(B, C, D) { var E = s.outro(B.name); E.tipo = C; E.erro = D; return E; }
function A() {
if (y()) { q(null, "cancelado"); return; }
if (w >= n.length) {
if (r) r.iniciar("juntar", "juntando as plantas, os pavimentos e as quantidades (roda de uma vez)");
setTimeout(function () {
var I;
if (y()) { q(null, "cancelado"); return; }
m.lidos = v; m.arquivo = n.map(function (J) { return J.name; }).join(", ");
try { I = s.orcar(v, { padrao: o, params: p, obter: function (J, K) { return l._obterBase(J, K); } }); } catch (J) { q(null, "Falha ao orçar: " + J.message); return; }
if (!I.ok) { q(null, I.erro); return; }
m.origemPorId = I.origemPorId; m.modeloProj = I.modelo; m.modelado = null; q(I.res, null);
}, 20);
return;
}
var B = w, C = n[w++], D = s.tipo(C.name), E = "f" + B, F = "arquivo " + (B + 1) + " de " + x + " · " + C.name + " · ";
function G(I, J) { if (!r) return; if (I === null) r.avancar(E, null, null, { detalhe: F + J }); else r.avancar(E, Math.round(I * 1000), 1000, { detalhe: F + J }); }
function H(I) { v.push(I); if (r) r.concluir(E); setTimeout(A, 0); }
if (r) r.iniciar(E, F + "abrindo");
if (C.size > 150 * 1024 * 1024) { H(z(C, D, "arquivo com mais de 150 MB: não lido (trava a aba)")); return; }
if (D === "dwg") { H(s.dwg(C.name)); return; }
if (D === "outro") { H(s.outro(C.name)); return; }
l._bytes(C, function (I) {
if (y()) { q(null, "cancelado"); return; }
if (!I) { H(z(C, D, "falha ao ler o arquivo")); return; }
if (D === "ifc") {
t.lerAsync(l._texto(I, false), {}, function (J, K) {
if (J === "entidades") G(0.1 + 0.8 * K, "lendo as entidades do IFC");
else G(null, "medindo o modelo (roda de uma vez)");
}, function (J, K) {
if (K === "cancelado") { q(null, "cancelado"); return; }
try { H(J ? s.deIfc(J, C.name) : z(C, D, "não consegui ler: " + K)); } catch (L) { H(z(C, D, "não consegui ler: " + L.message)); }
}, y);
return;
}
if (D !== "pdf") {
s.lerDxfAsync(l._texto(I, true), C.name, { mem: l._mem() }, function (J, K) {
if (J === null || K === "medir") G(null, "classificando camadas e medindo (roda de uma vez)");
else G(0.1 + 0.8 * J, K === "linhas" ? "lendo as linhas do DXF" : "montando a geometria");
}, function (J, K) { if (K === "cancelado") { q(null, "cancelado"); return; } H(J); }, y);
return;
}
l._pdfPaginas(I, function (J, K, L) {
if (L === "cancelado" || y()) { q(null, "cancelado"); return; }
G(null, "interpretando as páginas (roda de uma vez)");
setTimeout(function () {
try { var M = s.lerPdf(J || [], C.name, { totalPaginas: K }); if (L && !M.ok) M.erro = L; H(M); }
catch (N) { H(z(C, "pdf", "não consegui ler o PDF: " + N.message)); }
}, 20);
}, function (J, K) { G(0.1 + 0.9 * (J / K), "página " + J + " de " + K); }, y);
}, function (I, J) { if (u && J) G(0.1 * I / J, u.fmtBytes(I) + " de " + u.fmtBytes(J)); });
}
A();
},
_bytes: function (m, n, o) {
if (!o && m.arrayBuffer) { m.arrayBuffer().then(function (q) { n(q); }, function () { n(null); }); return; }
var p = new FileReader(); p.onload = function () { n(p.result); }; p.onerror = function () { n(null); };
if (o) p.onprogress = function (q) { if (q && q.lengthComputable) o(q.loaded, q.total); };
p.readAsArrayBuffer(m);
},
_texto: function (m, n) {
var o = new Uint8Array(m), p = new TextDecoder("utf-8").decode(o);
if (n && p.indexOf("\uFFFD") >= 0) { try { p = new TextDecoder("windows-1252").decode(o); } catch (q) { } }
return p;
},
_mem: function () { try { var m = a.MorMemoria; return m && m.carregar && typeof localStorage !== "undefined" ? (m.carregar(localStorage, Auth.empresaId()) || {}).mem || null : null; } catch (n) { return null; } },
_pdfPaginas: function (m, n, o, p) {
var q = a.Gestao, r = a.PdfVetor, s = a.ProjOrcar;
if (!q || !q._estPdfLib) { n([], 0, "o leitor de PDF não está disponível nesta tela"); return; }
q._estPdfLib(function (t) {
if (!t) { n([], 0, "não carregou o leitor de PDF local"); return; }
t.getDocument({ data: new Uint8Array(m) }).promise.then(function (u) {
var v = Math.min(u.numPages, s.MAX_PAGINAS), w = [], x = Promise.resolve();
for (var y = 1; y <= v; y++) (function (z) {
x = x.then(function () { if (p && p()) throw new Error("cancelado"); return u.getPage(z).then(function (A) {
var B = A.getViewport({ scale: 1 });
return Promise.all([A.getOperatorList(), A.getTextContent()]).then(function (C) {
var D = r ? r.segmentos(C[0], t.OPS, { base: B.transform }) : { ok: false }, E = D && D.ok ? D.segmentos : [];
if (E.length && r.tirarMoldura) { var F = r.tirarMoldura(E); if (F && F.segmentos) E = F.segmentos; }
var G = [], H = {}, I = [];
(C[1].items || []).forEach(function (K) {
if (!K.str || !String(K.str).trim()) return;
var L = t.Util.transform(B.transform, K.transform); G.push({ s: K.str, x: L[4], y: L[5] });
var M = Math.round(L[5] / 3); if (!H[M]) { H[M] = []; I.push(M); } H[M].push({ x: L[4], s: K.str });
});
I.sort(function (K, L) { return K - L; });
var J = I.map(function (K) { return H[K].sort(function (L, M) { return L.x - M.x; }).map(function (L) { return L.s; }).join(" "); });
w.push({ segmentos: E, textos: G, linhas: J });
if (o) o(z, v);
});
}); });
})(y);
x.then(function () { n(w, u.numPages, ""); }, function (z) { n(w, u.numPages, z && z.message === "cancelado" ? "cancelado" : "falha ao ler a página: " + (z && z.message)); });
}, function () { n([], 0, "o PDF não abriu (protegido ou corrompido?)"); });
});
},
_repintar: function () {
var m = l._st, n = document.getElementById("mor-ifc-res"); if (!m || !n || !m.res) return;
n.innerHTML = l.htmlConferencia(m);
l._ligar(n);
},
_achar: function (m) { var n = l._st, o = null; if (n && n.res) n.res.linhas.forEach(function (p) { if (p.id === m) o = p; }); return o; },
_ok: function (m) { var n = l._st, o = l._achar(m); if (!n || !o || !k(o)) return; n.aceitos[m] = true; n.marcadas[m] = true; },
_okEtapa: function (m) { var n = l._st; if (!n) return; n.res.linhas.forEach(function (o) { if (o.etapaId === m && k(o)) { n.aceitos[o.id] = true; n.marcadas[o.id] = true; } }); },
_destacar: function (m) {
var n = l._st; if (!a.BIM || !a.BIM.pintarChaves) { UI.toast("O visualizador 3D não está aberto.", "info"); return; }
var o = {}; e(n.elementosViewer).forEach(function (r) { if (r.globalId && r.chave) o[r.globalId] = r.chave; });
var p = {}, q = 0;
e(m.elementos).forEach(function (r) { var s = String(r.chave || "").replace(/^ifc::/, ""), t = o[s] || (n.chavesDireto ? r.chave : ""); if (t) { p[t] = "#ffd400"; q++; } });
if (!q) { UI.toast("Não achei estas peças no modelo aberto no BIM (abra o mesmo arquivo no visualizador).", "info"); return; }
a.BIM.pintarChaves(p, "mor-orc"); UI.toast(q + " peça(s) destacada(s) no 3D.", "ok");
},
_familiaCat: function (m) {
var n = a.HidFamilias, o = a.FamiliasRA, p = null;
try { p = (n && n.porId ? n.porId(m) : null) || (o && o.obter ? o.obter(m, true) : null); } catch (q) { p = null; }
return p;
},
modelar3D: function (m) {
var n = l._st, o = a.ProjModelar, p = l;
function q(y, z) { if (n) n.modelado = { texto: y, ok: z }; var A = document.getElementById("mor-proj-modelado"); if (A) A.textContent = y; UI.toast(y, z ? "ok" : "info", 9000); if (m) m(z); }
if (!n || !n.modeloProj || !o) { q("Leia um projeto (DXF/PDF) antes de modelar.", false); return; }
function r() {
return o.gerar(n.modeloProj, {
novoId: function (y) { return (y || "pm") + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); },
temFamilia: function (y) { return !!p._familiaCat(y); },
tipoDe: function (y) { var z = p._familiaCat(y); return z && z.tipos && z.tipos[0] ? String(z.tipos[0].id) : ""; }
});
}
var s = 0;
function t() { var y = a.BIM; try { return !!(y && y.editarLote && y.editarEstado && y.editarEstado()); } catch (z) { return false; } }
function u() {
var y = a.BIM, z = a.BimProjetosUI;
try {
if (z && z.inicioVisivel && z.inicioVisivel()) {
if (z.descarregarCena) z.descarregarCena();
if (a.Gestao && a.Gestao.bimTrocaObra) a.Gestao.bimTrocaObra("", {});
if (z.esconderInicio) z.esconderInicio(); if (z.pintarTitulo) z.pintarTitulo();
setTimeout(u, 600); return;
}
} catch (E) {}
var A = r(); if (!A.ok) { q("Nada a modelar: " + (A.erro || "sem paredes"), false); return; }
var B = false; try { B = !!y.editarLote(A.lote); } catch (E) { B = false; }
if (!B) { q("O editor recusou a modelagem (nada mudou).", false); return; }
var C = A.criadas, D = "Modelado no 3D: " + C.parede + " parede(s), " + C.porta + " porta(s), " + C.janela + " janela(s), " + C.louca + " louça(s)" + (C.generico ? ", " + C.generico + " genérico(s) marcado(s)" : "") + " em " + A.pavimentos.length + " pavimento(s). Ctrl+Z desfaz tudo.";
n.modeladoLote = { id: A.lote.id, criadas: C, avisos: A.avisos, nOps: A.ops.length };
q(D, true);
}
var v = 0;
function w() { try { return !!(a.HidFamilias && a.HidFamilias.todas().length && a.FamiliasRA); } catch (y) { return false; } }
function x() { if (t() && (w() || ++v > 40)) { u(); return; } if (++s > 120) { q("O BIM não abriu a tempo: abra o BIM e clique de novo.", false); return; } setTimeout(x, 250); }
if (!t()) {
try { if (UI.fecharModal) UI.fecharModal(); } catch (y) {}
try { if (n.app && n.app.irPara) n.app.irPara("bim"); else if (a.App && a.App.irPara) a.App.irPara("bim"); } catch (y) {}
}
x();
},
_ligar: function (m) {
Array.prototype.forEach.call(m.querySelectorAll("[data-proj-modelar]"), function (n) { n.addEventListener("click", function () { l.modelar3D(); }); });
Array.prototype.forEach.call(m.querySelectorAll("[data-mor-ifc-marca]"), function (n) { n.addEventListener("change", function () { var o = n.getAttribute("data-mor-ifc-marca"), p = l._achar(o); if (!p) return; if (n.checked && p.origem !== "medido" && !l._st.aceitos[o]) { l._ok(o); } else if (n.checked) l._st.marcadas[o] = true; else { delete l._st.marcadas[o]; delete l._st.aceitos[o]; } l._repintar(); }); });
Array.prototype.forEach.call(m.querySelectorAll("[data-mor-ifc-ok]"), function (n) { n.addEventListener("click", function () { l._ok(n.getAttribute("data-mor-ifc-ok")); l._repintar(); }); });
Array.prototype.forEach.call(m.querySelectorAll("[data-mor-ifc-okEtapa]"), function (n) { n.addEventListener("click", function () { l._okEtapa(n.getAttribute("data-mor-ifc-okEtapa")); l._repintar(); }); });
Array.prototype.forEach.call(m.querySelectorAll("[data-mor-ifc-porque]"), function (n) {
n.addEventListener("click", function () {
var o = l._achar(n.getAttribute("data-mor-ifc-porque")); if (!o) return;
UI.modal("Por quê? — " + String(o.descricao).slice(0, 70), l.htmlPorque(o), [
{ texto: "Ver no 3D", classe: "", onClick: function () { l._destacar(o); } },
{ texto: "Fechar", classe: "primary", onClick: function () { l.abrirConferenciaDe(l._st); } }
]);
});
});
},
abrirConferenciaDe: function (m) {
l._st = m;
UI.modal("Orçar pelo modelo — conferência", '<div id="mor-ifc-res">' + l.htmlConferencia(m) + "</div>", [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Lançar os marcados", classe: "primary", onClick: function () { l.lancar(); } }
]);
var n = document.getElementById("mor-ifc-res"); if (n) l._ligar(n);
},
_executar: function (m) {
var n = document.getElementById("mor-ifc-res"), o = a.MorProgresso;
if (m.tr && !m.tr.finalizado) return;
var p = l._arquivos(m), q = p.reduce(function (t, u) { return t + (u.size || 0); }, 0);
var r = o ? o.criar(l._etapas(m, p), { tamanho: q, cancelavel: true }) : null, s = null;
m.tr = r;
if (n) { if (r) s = o.montar(n, r); else n.innerHTML = '<p class="muted">Lendo o modelo…</p>'; }
l._rodar(m, function (t, u) {
if (s) s.parar();
if (m !== l._st) return;
n = document.getElementById("mor-ifc-res") || n;
if (r && r.cancelado) { if (n) n.innerHTML = '<p class="muted">Leitura cancelada. Nada foi lançado — clique em «Ler o modelo e orçar» para tentar de novo.</p>'; return; }
if (!t) {
if (r) r.falhar(u);
if (n) n.innerHTML = (r ? o.html(r.snap(), { acao: "confira o arquivo (ele abre no programa que o gerou?). Se for muito grande, exporte só as disciplinas que você quer orçar, ou use «as peças já abertas» no BIM." }) : '<p style="color:#c62828">' + c(u) + "</p>") + (m.lidos ? l.htmlLido(m.lidos) : "");
return;
}
if (r) r.finalizar();
m.res = t; m.marcadas = {}; m.aceitos = {};
t.linhas.forEach(function (v) { if (j(v)) m.marcadas[v.id] = true; });
l.abrirConferenciaDe(m);
}, r);
},
abrir: function (m, n) {
n = n || {};
if (!l.ativo()) { UI.toast("«Orçar pelo modelo» é uma prévia: abra o app com ?previa=motor.", "info"); return; }
var o = { app: m, res: null, marcadas: {}, aceitos: {}, elementosViewer: e(n.elementos), obraNome: n.obraNome || "", arquivo: "", arquivosPre: e(n.arquivos), tr: null };
l._st = o;
UI.modal("Orçar pelo modelo (prévia)", l.htmlConfiguracao(o.elementosViewer.length > 0, o.arquivosPre), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { if (o.tr) o.tr.cancelar(); l._st = null; UI.fecharModal(); } },
{ texto: "Ler o modelo e orçar", classe: "primary", onClick: function () { l._executar(o); } }
]);
if (n.auto && o.arquivosPre.length) l._executar(o);
},
lancar: function () {
var m = l._st; if (!m || !m.res) return;
var n = m.app, o = a.MorManual, p = a.MorCatalogo, q = a.MorPorque;
var r = Object.keys(m.marcadas).filter(function (z) { return m.marcadas[z]; });
if (!r.length) { UI.toast("Marque ao menos uma linha (ou dê OK nas amarelas).", "info"); return; }
var s = n && n.orcAtual, t = false;
if (!s) {
if (n && n._orcNovoRecusado && n._orcNovoRecusado()) return;
s = Orcamento.novo({ nome: "Orçamento pelo modelo IFC" + (m.obraNome ? " — " + m.obraNome : "") }); t = true;
}
if (Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(s)) { UI.toast("Este orçamento está aprovado — crie uma revisão para acrescentar itens.", "erro"); return; }
var u = Orcamento.garantirConfig(s), v = { inseridos: 0, ja: 0, semPreco: [], pendentes: 0 }, w = "";
try { w = (typeof Auth !== "undefined" && Auth.usuario && (Auth.usuario() || {}).nome) || ""; } catch (z) { }
m.res.etapas.forEach(function (z) {
var A = z.linhas.filter(function (D) { return m.marcadas[D.id]; }).map(function (D) { return D.id; }); if (!A.length) return;
var B = null; (s.etapas || []).forEach(function (D) { if (p.semAcento(D.nome) === p.semAcento(z.nome)) B = D; });
if (!B) { Orcamento.addEtapa(s, z.nome); B = s.etapas[s.etapas.length - 1]; }
var C = o.inserir(s, B.id, { itens: z.linhas }, A, { Orcamento: Orcamento, permitirZerado: !!u.permitirZerado, obter: function (D, E) { return l._obterBase(D, E); }, totalItens: Orcamento.totais(s).qtdItens, limiteItens: Auth.limite("limiteItensPorOrcamento") });
v.inseridos += C.inseridos; v.ja += C.jaExistiam; v.pendentes += C.pendentes; C.semPreco.forEach(function (D) { v.semPreco.push(D); });
(B.itens || []).forEach(function (D) { if (D.mor && m.aceitos[D.mor.regra] && q && q.precisaConferir(D)) { D.mor.conferido = true; D.mor.conferidoEm = new Date().toISOString(); D.mor.conferidoPor = w; } });
});
s.mor = s.mor || { v: 1, tipologia: "", params: {}, respostas: {} };
s.mor.ifc = { v: 1, arquivo: m.arquivo, padrao: m.res.padrao, params: m.res.params, lidos: m.res.cobertura && m.res.cobertura.lidos, classificados: m.res.cobertura && m.res.cobertura.classificados, semRegra: m.res.cobertura && m.res.cobertura.semRegra.length, geradoEm: new Date().toISOString() };
if (t) { try { Store.salvarOrcamento(Auth.empresaId(), s); } catch (z) { UI.toast("Não consegui salvar o orçamento novo.", "erro"); return; } n.orcAtual = s; n.tela = "editor"; n.aba = "planilha"; }
var x = n.persistir ? n.persistir() : null; UI.fecharModal(); if (n.render) n.render(); l._st = null;
if (x && n._gravou && !n._gravou(x)) return;
var y = v.inseridos + " linha(s) lançada(s)";
if (v.ja) y += "; " + v.ja + " já estava(m) na etapa";
if (v.semPreco.length) y += ". " + v.semPreco.length + " ficou(aram) de fora por falta de preço na base (libere «Permitir insumos com preço zerado» ou resolva no Orçamentista)";
UI.toast(y + ".", v.semPreco.length ? "info" : "ok", v.semPreco.length ? 9000 : 4000);
}
};
l._interno = { marcadaDeSaida: j, podeMarcar: k, pilula: i };
if (typeof module !== "undefined" && module.exports) module.exports = l;
a.MorIfcUI = l;
})(typeof window !== "undefined" ? window : globalThis);
