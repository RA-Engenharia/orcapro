/*RA:a2885422078dd02dbf6ad01e15e12fc2:071be4368a9963d57a8b01ca43e6b806*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = b.ui;
var d = "obra_docs";
var e = "doc_assinantes";
function f() { return a.DocObra; }
function g() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function h(da) { return Util.esc(da == null ? "" : String(da)); }
function i() { return Util.agoraISO(); }
function j() { var da = new Date(); return da.getFullYear() + "-" + ("0" + (da.getMonth() + 1)).slice(-2) + "-" + ("0" + da.getDate()).slice(-2); }
function k() {
try { var da = (typeof Auth !== "undefined" && Auth._usuario) || {}; return da.nome || da.email || "usuário"; } catch (ea) { return "usuário"; }
}
function l(da) { da = +da || 0; return da >= 1048576 ? Util.fmtNum(da / 1048576, 1) + " MB" : Math.max(1, Math.round(da / 1024)) + " KB"; }
function m(da) { if (!da) return "—"; try { var ea = new Date(da); return isNaN(ea) ? String(da) : ea.toLocaleString("pt-BR"); } catch (fa) { return String(da); } }
function n() {
if (typeof Auth === "undefined") return true;
return (Auth.ehAdmin && Auth.ehAdmin()) || (Auth.podeAprovar && Auth.podeAprovar());
}
function o() {
var da = (a.location && a.location.hostname) || "";
return da === "localhost" || da === "127.0.0.1" || da === "::1" || da === "[::1]";
}
function p(da) {
var ea = da && da.arquivo; if (!ea) return false;
return /pdf/i.test(ea.tipo || "") || /\.pdf$/i.test(ea.nome || "");
}
function q() { return c.lista(d); }
function r() { try { return Store.listar(g(), d) || []; } catch (da) { return []; } }
function s() { try { return (Store.listar(g(), e) || []).filter(function (da) { return da.ativo !== false; }); } catch (da) { return []; } }
function t(da) {
if (!da) return "Sem obra";
var ea = null; try { ea = Store.obter(g(), "obras", da); } catch (fa) {}
return ea ? (ea.nome || "Obra") : "";
}
b._dobObra = b._dobObra || "todas";
b._dobTipo = b._dobTipo || "";
b._dobSit = b._dobSit || "vigentes";
b._dobBusca = b._dobBusca || "";
b._dobAssinador = b._dobAssinador || { carregado: false };
b._dobPresentes = b._dobPresentes || null;
function u() { if (typeof App !== "undefined" && App.render) App.render(); }
function v(da) {
var ea = b._dobAssinador;
if (!o()) { if (!ea.carregado) b._dobAssinador = { carregado: true, instalado: false, motivo: "a assinatura digital só funciona no computador onde o certificado está instalado." }; return; }
if (!da && ea.pedindo) return;
if (!da && ea.carregado && (Date.now() - (ea.em || 0) < 60000)) return;
ea.pedindo = true;
y("GET", "/__assinador/status").then(function (fa) {
var ga = JSON.stringify([ea.instalado, ea.versao, ea.motivo]);
b._dobAssinador = { carregado: true, em: Date.now(), instalado: !!(fa && fa.instalado), versao: fa && fa.versao, motivo: (fa && fa.motivo) || "" };
if (ga !== JSON.stringify([b._dobAssinador.instalado, b._dobAssinador.versao, b._dobAssinador.motivo]) && b._telaDocumentos()) u();
}, function (fa) {
b._dobAssinador = { carregado: true, em: Date.now(), instalado: false, motivo: "o servidor local não respondeu (" + (fa && fa.message || fa) + ")." };
if (b._telaDocumentos()) u();
});
}
b._telaDocumentos = function () { return !!document.getElementById("dob-tela"); };
function w() {
if (typeof Idb === "undefined" || !Idb.chaves) return;
if (b._dobPresentesPedindo) return;
b._dobPresentesPedindo = true;
Idb.chaves("docobra:" + g() + ":").then(function (da) {
b._dobPresentesPedindo = false;
var ea = {}; (da || []).forEach(function (ga) { ea[ga] = 1; });
var fa = JSON.stringify(ea) !== JSON.stringify(b._dobPresentes || {});
b._dobPresentes = ea;
if (fa && b._telaDocumentos()) u();
}, function () { b._dobPresentesPedindo = false; b._dobPresentes = b._dobPresentes || {}; });
}
function x(da) {
if (!da || !da.arquivo) return false;
if (!b._dobPresentes) return true;
return !!b._dobPresentes[da.arquivo.chave];
}
function y(da, ea, fa) {
return fetch(ea, {
method: da, cache: "no-store",
headers: fa ? { "Content-Type": "application/json" } : {},
body: fa ? JSON.stringify(fa) : undefined
}).then(function (ga) {
return ga.text().then(function (ha) {
var ia = null; try { ia = JSON.parse(ha); } catch (la) {}
if (!ga.ok) {
var ja = (ia && ia.erro) || (ga.status === 404 ? "esta instalação do OrçaPRO ainda não tem a ponte do assinador (atualize o app)." : "o servidor respondeu " + ga.status + ".");
var ka = new Error(ja); ka.codigo = ia && ia.codigo; ka.status = ga.status; throw ka;
}
return ia;
});
});
}
function z(da) {
return new Promise(function (ea, fa) {
var ga = new FileReader();
ga.onload = function () { ea(new Uint8Array(ga.result)); };
ga.onerror = function () { fa(ga.error || new Error("não consegui ler o arquivo")); };
ga.readAsArrayBuffer(da);
});
}
function A(da) {
if (typeof Idb === "undefined") return Promise.reject(new Error("este navegador não guarda arquivos (sem IndexedDB)."));
return Idb.get(da).then(function (ea) {
if (ea && ea.dados) return new Uint8Array(ea.dados);
if (typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo()) {
try { UI.toast("Baixando o arquivo da nuvem…", "ok"); } catch (ga) {}
return ArquivosNuvem.baixar(da).then(function (ga) {
var ha = ga.buffer.slice(ga.byteOffset, ga.byteOffset + ga.byteLength);
return Idb.set(da, { nome: "", tipo: "", dados: ha }).then(function () {
if (b._dobPresentes) b._dobPresentes[da] = 1;
return ga;
}, function () { return ga; });
}, function (ga) {
var ha = new Error("o arquivo não está neste computador e " + (ga && ga.message ? ga.message : "não veio da nuvem") + "."); ha.codigo = "ausente"; throw ha;
});
}
var fa = new Error("o arquivo não está neste computador — ele foi adicionado em outro aparelho."); fa.codigo = "ausente"; throw fa;
});
}
function B(da, ea, fa, ga, ha) {
if (typeof Idb === "undefined") return Promise.reject(new Error("este navegador não guarda arquivos (sem IndexedDB)."));
var ia = ga.buffer.slice(ga.byteOffset, ga.byteOffset + ga.byteLength);
return Idb.set(da, { nome: ea, tipo: fa, dados: ia }).then(function () {
if (b._dobPresentes) b._dobPresentes[da] = 1;
try { if (ha && typeof ArquivosNuvem !== "undefined") ArquivosNuvem.subir(da, { obraId: ha, pasta: "documentos", nome: ea, tipo: fa }, ga); } catch (ja) {}
});
}
function C(da) {
(da || []).forEach(function (ea) { try { Idb.del(ea); if (b._dobPresentes) delete b._dobPresentes[ea]; } catch (fa) {} });
try { if (typeof ArquivosNuvem !== "undefined") return ArquivosNuvem.apagarVarios(da); } catch (ea) {}
return Promise.resolve({ ok: true });
}
function D(da, ea, fa) {
var ga = URL.createObjectURL(new Blob([da], { type: ea || "application/pdf" }));
var ha = fa ? null : a.open(ga, "_blank");
if (!ha) {
var ia = document.createElement("a"); ia.href = ga; ia.download = fa || "documento.pdf";
document.body.appendChild(ia); ia.click(); ia.remove();
}
setTimeout(function () { URL.revokeObjectURL(ga); }, 120000);
}
b.renderDocumentos = function () {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("documentos")) return b._semPermissao("documentos");
var da = f();
if (!da) return b._moduloNaoCarregado("Documentos da obra", "js/docobra.js");
v(false);
w();
var ea = c.lista("obras");
if (b._dobObra !== "todas" && !ea.some(function (ra) { return String(ra.id) === String(b._dobObra); }) && b._dobObra !== "_sem") b._dobObra = "todas";
var fa = q();
var ga = da.ordenar(da.filtrar(fa, { obraId: b._dobObra === "_sem" ? "" : b._dobObra, tipo: b._dobTipo, situacao: b._dobSit, busca: b._dobBusca }));
if (b._dobObra === "_sem") ga = ga.filter(function (ra) { return !ra.obraId; });
var ha = '<select data-gacao="dob-obra" title="Documentos de qual obra" aria-label="Obra"><option value="todas">Todas as obras (' + fa.length + ")</option>" +
ea.map(function (ra) {
var sa = fa.filter(function (ta) { return String(ta.obraId) === String(ra.id); }).length;
return '<option value="' + h(ra.id) + '"' + (String(ra.id) === String(b._dobObra) ? " selected" : "") + ">" + h(ra.nome || "Obra") + " (" + sa + ")</option>";
}).join("") +
(fa.some(function (ra) { return !ra.obraId; }) ? '<option value="_sem"' + (b._dobObra === "_sem" ? " selected" : "") + ">Sem obra (obra excluída)</option>" : "") + "</select>";
var ia = '<select data-gacao="dob-tipo" title="Tipo de documento"><option value="">Todos os tipos</option>' +
da.TIPOS.map(function (ra) { return '<option value="' + ra[0] + '"' + (ra[0] === b._dobTipo ? " selected" : "") + ">" + h(ra[1]) + "</option>"; }).join("") + "</select>";
var ja = '<select data-gacao="dob-sit" title="Situação">' +
[["vigentes", "Vigentes"], ["", "Todos (com revisões antigas)"], ["assinado", "Assinados"], ["pendencia", "Assinatura com pendência"], ["emitido", "Sem assinatura"], ["enviado", "Enviados"], ["rascunho", "Rascunhos"], ["substituido", "Substituídos"], ["cancelado", "Cancelados"]]
.map(function (ra) { return '<option value="' + ra[0] + '"' + (ra[0] === b._dobSit ? " selected" : "") + ">" + ra[1] + "</option>"; }).join("") + "</select>";
var ka = (typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo() && !ArquivosNuvem.envioLigado());
var la = ka
? "O envio de arquivos está desligado neste aparelho: o que você anexar aqui fica só nele. Para ligar: menu da conta, Nuvem."
: (typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo())
? "A ficha e o arquivo ficam na nuvem da empresa: qualquer aparelho abre (o primeiro acesso baixa e guarda)."
: "A ficha sincroniza entre os aparelhos; o arquivo fica no computador onde foi adicionado.";
var ma = '<div id="dob-tela">' + a.Modulo.cab({
icone: "assinar", titulo: "Documentos da obra",
subHtml: '<span title="O arquivo técnico de cada obra: PDF, revisão, quem assinou e o histórico. ' + h(la) + '">' + fa.length + " documento(s)</span> · " + (ka ? '<span title="' + h(la) + '"><b>envio de arquivos desligado neste aparelho</b></span> · ' : "") + E(),
obraHtml: ha,
acoes: ['<button class="btn" data-gacao="dob-assinantes" title="Quem assina: certificado digital ou assinatura manuscrita autorizada">Assinantes</button>'],
primariaHtml: '<button class="btn primary" data-gacao="dob-novo">+ Adicionar documento</button>'
});
var na = (typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo());
if (fa.length) ma += a.Modulo.filtros([
'<div class="field"><label for="dob-busca">Buscar</label><input id="dob-busca" type="search" placeholder="Título, código, quem assinou…" value="' + h(b._dobBusca) + '"></div>',
'<div class="field"><label>Tipo</label>' + ia + "</div>",
'<div class="field"><label>Situação</label>' + ja + "</div>"
], { direitaHtml: na ? '<div id="dob-espaco" class="muted" style="font-size:var(--t-micro)"></div>' : "" });
if (na) {
setTimeout(function () {
ArquivosNuvem.uso().then(function (ra) {
var sa = document.getElementById("dob-espaco"); if (!sa || !ra || !ra.limite) return;
var ta = function (wa) { return Util.fmtNum(wa / 1073741824, wa < 1073741824 ? 2 : 1) + " GB"; };
var ua = Math.min(100, ra.uso / ra.limite * 100), va = ua >= 95 ? "var(--vermelho)" : ua >= 80 ? "var(--amarelo)" : "var(--aco)";
sa.innerHTML = 'Espaço de arquivos da empresa: <b>' + ta(ra.uso) + '</b> de ' + ta(ra.limite) +
'<span style="display:inline-block;vertical-align:middle;width:120px;height:6px;border-radius:6px;background:var(--surface-3);margin-left:8px;overflow:hidden"><i style="display:block;height:100%;width:' + ua.toFixed(1) + '%;background:' + va + '"></i></span>' +
(ua >= 80 ? ' <b style="color:' + va + '">' + (ua >= 100 ? "cheio" : "quase cheio") + '</b>' : '');
});
}, 0);
}
if (!ga.length) {
return ma + c.vazioKit({ icone: "assinar", titulo: fa.length ? "Nenhum documento com estes filtros." : "Nenhum documento guardado ainda.",
texto: fa.length ? "Troque a obra, o tipo ou a situação para ver os outros."
: "O arquivo técnico de cada obra: ART/RRT, alvará, apólice, contrato — com revisão, quem assinou e o histórico. O que o cliente vê no Portal continua na ficha da obra, aba Documentos." }) + "</div>";
}
var oa = {}, pa = [];
ga.forEach(function (ra) {
var sa = ra.obraId || "_sem";
if (!oa[sa]) { oa[sa] = []; pa.push(sa); }
oa[sa].push(ra);
});
var qa = ma;
ma = '<table class="tbl" id="dob-tabela"><thead><tr><th>Documento</th><th>Data</th><th>Situação</th><th>Assinaturas</th><th>Arquivo</th><th style="text-align:right">Ações</th></tr></thead><tbody>';
pa.forEach(function (ra) {
if (b._dobObra === "todas") {
var sa = ra === "_sem" ? "Sem obra (obra excluída)" : (t(ra) || (oa[ra][0].obraNome + " (obra não encontrada)"));
ma += '<tr class="dob-grupo"><td colspan="6" style="background:var(--surface-2);font-weight:var(--p-forte);padding:6px 8px">' + h(sa) + ' <span class="muted" style="font-weight:400">· ' + oa[ra].length + " documento(s)</span></td></tr>";
}
oa[ra].forEach(function (ta) { ma += G(da, ta); });
});
return qa + a.Modulo.secao({ titulo: "Documentos", sub: "O que o cliente vê no Portal (ART, alvará, validade) fica na ficha da obra, aba Documentos.",
corpoHtml: ma + "</tbody></table>" }) + "</div>";
};
function E() {
var da = b._dobAssinador || {};
var ea, fa, ga = "";
if (!da.carregado) { ea = "var(--texto-fraco)"; fa = "Conferindo o assinador digital deste computador…"; }
else if (da.instalado) { ea = "var(--verde)"; fa = "Assinador digital pronto neste computador (versão " + h(da.versao || "?") + ")"; ga = "Os botões Assinar e Verificar usam o certificado instalado no Windows."; }
else { ea = "var(--amarelo)"; fa = "Assinar e verificar indisponíveis aqui"; ga = (da.motivo || "assinador não encontrado.") + " Os documentos continuam abrindo e baixando normalmente."; }
return '<span class="dob-faixa" style="color:' + ea + '"' + (ga ? ' title="' + h(ga) + '"' : "") + ">" + fa + "</span>";
}
function F(da) {
var ea = { assinado: "var(--verde)", pendencia: "var(--amarelo)", emitido: "var(--texto-fraco)", rascunho: "var(--texto-fraco)", enviado: "var(--aco)", substituido: "var(--texto-fraco)", cancelado: "var(--vermelho)" };
var fa = ea[da.codigo] || "var(--texto-fraco)";
return '<span class="g-pill" style="color:' + fa + ';font-weight:var(--p-forte)">' + h(da.rotulo) + "</span>";
}
function G(da, ea) {
var fa = da.estado(ea);
var ga = da.signatarios(ea);
var ha = ga.length ? ga.map(function (pa) {
var qa = pa.manuscrita ? "#6d28d9" : (pa.ok ? "#15803d" : "#b45309");
return '<div style="font-size:11px;color:' + qa + '">' + (pa.manuscrita ? "manuscrita: " : "") + h(pa.titular || "?") + (pa.n > 1 ? " ×" + pa.n : "") + (pa.manuscrita || pa.ok ? "" : " (pendência)") + "</div>";
}).join("") : '<span class="muted" style="font-size:11px">—</span>';
var ia = ea.arquivo || {};
var ja = ia.nome ? '<div style="font-size:11px;word-break:break-all">' + h(ia.nome) + "</div><div class=\"muted\" style=\"font-size:10.5px\">" + l(ia.tam) +
((ea.versoes || []).length > 1 ? " · " + ea.versoes.length + " versões" : "") + "</div>" +
(x(ea) ? "" : ((typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo()) ? '<div style="font-size:10.5px;color:var(--texto-fraco)">na nuvem: baixa ao abrir</div>' : '<div style="font-size:10.5px;color:#b45309">não está neste computador</div>')) : '<span class="muted">—</span>';
var ka = p(ea), la = fa.codigo !== "cancelado" && fa.codigo !== "substituido";
var ma = '<button class="btn sm" data-gacao="dob-abrir" data-id="' + h(ea.id) + '">Abrir</button> ' +
(ka && la ? '<button class="btn sm primary" data-gacao="dob-assinar" data-id="' + h(ea.id) + '">Assinar</button> ' : "") +
(ka ? '<button class="btn sm ghost" data-gacao="dob-verificar" data-id="' + h(ea.id) + '">Verificar</button> ' : "") +
'<button class="btn sm ghost" data-gacao="dob-mais" data-id="' + h(ea.id) + '" title="Ficha, revisão, histórico, baixar, excluir">Mais…</button>';
var na = [ea.codigo, ea.revisao].filter(Boolean).join(" · ");
var oa = da.rotuloTipo(ea.tipo) + (ea.disciplina ? " · " + da.rotuloDisciplina(ea.disciplina) : "");
return '<tr class="dob-linha" data-doc="' + h(ea.id) + '">' +
"<td><b>" + h(ea.titulo || "—") + "</b>" + (na ? '<div style="font-size:11px;color:var(--texto-fraco)">' + h(na) + "</div>" : "") +
'<div class="muted" style="font-size:10.5px">' + h(oa) + "</div></td>" +
"<td>" + (ea.data ? h(Util.fmtDia(ea.data)) : "—") + "</td>" +
"<td>" + F(fa) + (ea.verificadoEm ? '<div class="muted" style="font-size:10px">verificado ' + h(m(ea.verificadoEm)) + "</div>" : "") + "</td>" +
"<td>" + ha + "</td><td>" + ja + "</td>" +
'<td style="text-align:right;white-space:nowrap">' + ma + "</td></tr>";
}
function H(da) { try { return Store.obter(g(), d, da); } catch (ea) { return null; } }
function I(da) {
var ea = Store.salvar(g(), d, da);
if (!ea) UI.toast("Não consegui gravar a ficha do documento (armazenamento do navegador cheio ou bloqueado). O arquivo continua guardado.", "erro");
return ea;
}
function J(da, ea, fa) {
var ga = f();
return '<div class="row">' +
c.campo("Obra *", '<select id="' + da + '-obra">' + c.optsRec(fa, "nome", ea.obraId || "", "— escolha a obra —") + "</select>") +
c.campo("Tipo", c.sel(da + "-tipo", c.opts(ga.TIPOS, ea.tipo || "outro"))) +
c.campo("Disciplina", c.sel(da + "-disc", c.opts(ga.DISCIPLINAS, ea.disciplina || ""))) + "</div>" +
'<div class="row">' + c.campo("Título *", c.inp(da + "-tit", ea.titulo || "", "Ex.: Memorial de cálculo da fundação")) + "</div>" +
'<div class="row">' + c.campo("Código", c.inp(da + "-cod", ea.codigo || "", "Ex.: OBRA-FUND")) +
c.campo("Revisão", c.inp(da + "-rev", ea.revisao || "", "Ex.: R00")) +
c.campo("Data", c.inp(da + "-data", ea.data || j(), "", "date")) + "</div>" +
'<div class="row">' + c.campo("Observação", c.inp(da + "-obs", ea.observacao || "", "Ex.: versão enviada para aprovação da prefeitura")) + "</div>";
}
function K(da) {
return { obraId: c.v(da + "-obra"), tipo: c.v(da + "-tipo"), disciplina: c.v(da + "-disc"),
titulo: c.v(da + "-tit"), codigo: c.v(da + "-cod"), revisao: c.v(da + "-rev"),
data: c.v(da + "-data"), observacao: c.v(da + "-obs") };
}
function L() {
var da = f();
var ea = c.lista("obras");
if (!ea.length) { UI.toast("Cadastre a obra primeiro: todo documento pertence a uma obra.", "erro"); return; }
var fa = (b._dobObra !== "todas" && b._dobObra !== "_sem") ? b._dobObra : (ea.length === 1 ? ea[0].id : "");
var ga = '<div class="field"><label>Arquivo(s) *</label><input type="file" id="dob-arq" multiple accept=".pdf,application/pdf,image/*,.dwg,.dxf,.ifc,.xlsx,.xls,.docx,.doc,.zip"></div>' +
'<p class="muted" style="font-size:12px;margin:2px 0 10px">Pode escolher vários. A ficha de cada um vem preenchida pelo nome do arquivo (código, revisão, tipo) — confira antes de salvar. ' +
'O mesmo arquivo duas vezes na mesma obra não entra de novo.</p>' +
'<div class="row">' + c.campo("Obra de todos *", '<select id="dob-nv-obra">' + c.optsRec(ea, "nome", fa, "— escolha a obra —") + "</select>") + "</div>" +
'<div id="dob-nv-lista"></div>';
var ha = [];
UI.modal("Adicionar documento", ga, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Guardar", classe: "primary", onClick: function () {
var ja = c.v("dob-nv-obra");
if (!ja) { UI.toast("Escolha a obra.", "erro"); return; }
if (!ha.length) { UI.toast("Escolha o arquivo.", "erro"); return; }
var ka = ha.map(function (la, ma) {
return { arquivo: la, obraId: ja, tipo: c.v("dob-nv-tipo-" + ma), disciplina: c.v("dob-nv-disc-" + ma),
titulo: c.v("dob-nv-tit-" + ma) || da.tituloDoNome(la.name), codigo: c.v("dob-nv-cod-" + ma),
revisao: c.v("dob-nv-rev-" + ma), data: c.v("dob-nv-data-" + ma) };
});
UI.fecharModal();
M(ka);
} }
]);
var ia = document.getElementById("dob-arq");
if (ia) ia.onchange = function () {
ha = Array.prototype.slice.call(ia.files || []);
var ja = document.getElementById("dob-nv-lista"); if (!ja) return;
ja.innerHTML = ha.map(function (ka, la) {
return '<div style="border:1px solid var(--linha,#e2e8f0);border-radius:8px;padding:8px;margin-bottom:8px">' +
'<div style="font-size:12px;font-weight:700;margin-bottom:4px;word-break:break-all">' + h(ka.name) + ' <span class="muted" style="font-weight:400">· ' + l(ka.size) + "</span></div>" +
'<div class="row">' + c.campo("Tipo", c.sel("dob-nv-tipo-" + la, c.opts(da.TIPOS, da.tipoDoNome(ka.name)))) +
c.campo("Disciplina", c.sel("dob-nv-disc-" + la, c.opts(da.DISCIPLINAS, ""))) +
c.campo("Data", c.inp("dob-nv-data-" + la, j(), "", "date")) + "</div>" +
'<div class="row">' + c.campo("Título", c.inp("dob-nv-tit-" + la, da.tituloDoNome(ka.name), "")) +
c.campo("Código", c.inp("dob-nv-cod-" + la, da.codigoDoNome(ka.name), "")) +
c.campo("Revisão", c.inp("dob-nv-rev-" + la, da.revisaoDoNome(ka.name), "R00")) + "</div></div>";
}).join("");
};
}
function M(da) {
var ea = f();
var fa = 0, ga = [], ha = [], ia = [];
var ja = 0;
UI.toast("Guardando " + da.length + " documento(s)…", "ok");
(function ka() {
if (ja >= da.length) {
var la = fa + " documento(s) guardado(s)." + (ga.length ? " Já existiam (mesmo arquivo): " + ga.join(", ") + "." : "") + (ha.length ? " Falharam: " + ha.join("; ") : "");
UI.toast(la, ha.length ? "erro" : "ok");
u();
if (ia.length && (b._dobAssinador || {}).instalado) N(ia);
return;
}
var ma = da[ja++];
z(ma.arquivo).then(function (na) {
var oa = ea.sha256Bytes(na);
var pa = ea.duplicado(r(), ma.obraId, oa);
if (pa) { ga.push((pa.titulo || ma.arquivo.name)); return ka(); }
var qa = ea.normalizar({ obraId: ma.obraId, obraNome: t(ma.obraId), tipo: ma.tipo, disciplina: ma.disciplina,
titulo: ma.titulo, codigo: ma.codigo, revisao: ma.revisao, data: ma.data, situacao: "emitido" });
qa.id = Util.uid("dob");
qa.criadoPor = k();
var ra = ma.arquivo.type || (/\.pdf$/i.test(ma.arquivo.name) ? "application/pdf" : "application/octet-stream");
var sa = ea.chaveArquivo(g(), ma.obraId, qa.id, oa);
return B(sa, ma.arquivo.name, ra, na, ma.obraId).then(function () {
ea.trocarArquivo(qa, { chave: sa, nome: ma.arquivo.name, tipo: ra, tam: na.length, sha256: oa }, k(), "original", i());
ea.evento(qa, "adicionou", k(), ma.arquivo.name + " · " + l(na.length) + " · SHA-256 " + oa.slice(0, 16) + "…", i());
var ta = ea.validar(qa);
if (ta.length) { ha.push(ma.arquivo.name + ": " + ta[0]); C([sa]); return ka(); }
if (!I(qa)) { ha.push(ma.arquivo.name); C([sa]); return ka(); }
fa++;
if (ea.ehPdf(na)) ia.push(qa.id);
ka();
});
}).then(null, function (na) { ha.push(ma.arquivo.name + ": " + (na && na.message || na)); ka(); });
})();
}
function N(da) {
var ea = 0;
(function fa() {
if (ea >= da.length) { u(); return; }
var ga = H(da[ea++]);
if (!ga) return fa();
P(ga, true).then(fa, fa);
})();
}
function O(da, ea, fa) {
var ga = f();
var ha = fa || (da.arquivo && da.arquivo.chave);
if (!ha) { UI.toast("Este documento não tem arquivo.", "erro"); return; }
A(ha).then(function (ia) {
D(ia, (da.arquivo && da.arquivo.tipo) || "application/pdf", ea ? ga.nomeParaBaixar(da) : null);
}, function (ia) { UI.toast("Não abriu: " + (ia && ia.message || ia), "erro"); });
}
function P(da, ea) {
var fa = f();
if (!o()) { if (!ea) UI.toast("A verificação roda no computador onde o OrçaPRO está instalado.", "erro"); return Promise.reject(); }
return A(da.arquivo.chave).then(function (ga) {
if (!fa.ehPdf(ga)) throw new Error("o arquivo não é um PDF.");
return y("POST", "/__assinador/verificar", { pdf: fa.bytesParaBase64(ga) });
}).then(function (ga) {
var ha = H(da.id) || da;
fa.aplicarVerificacao(ha, ga.assinaturas || [], k(), i());
var ia = fa.estado(ha);
fa.evento(ha, "verificou", k(), (ga.assinaturas || []).length ? ia.rotulo : "nenhuma assinatura digital no arquivo", i());
I(ha);
if (!ea) Q(ha);
return ha;
}).then(null, function (ga) {
if (!ea && ga) UI.toast("Não verificou: " + (ga.message || ga), "erro");
throw ga;
});
}
function Q(da) {
var ea = f();
var fa = da.assinaturas || [];
var ga = fa.length ? '<table class="tbl" style="font-size:12px"><thead><tr><th>Quem assinou</th><th>Data/hora</th><th>Íntegro</th><th>Cadeia</th><th>Resultado</th></tr></thead><tbody>' +
fa.map(function (ha) {
return "<tr><td><b>" + h(ha.titular) + "</b>" + (ha.documento ? '<div class="muted">' + h(ha.documento) + "</div>" : "") +
(ha.responsavel ? '<div class="muted">Responsável: ' + h(ha.responsavel) + "</div>" : "") +
'<div class="muted">' + h(ha.emissor) + (ha.icp ? " (ICP-Brasil)" : "") + "</div></td>" +
"<td>" + h(m(ha.data)) + "</td>" +
"<td>" + (ha.integra ? "Sim" : '<b style="color:#b91c1c">Não</b>') + "</td>" +
"<td>" + (ha.confiavel ? "Reconhecida" : '<span style="color:#b45309">Não reconhecida aqui' + (ha.problema ? " (" + h(ha.problema) + ")" : "") + "</span>") + "</td>" +
"<td>" + (ha.ok ? '<b style="color:#15803d">Válida</b>' : '<b style="color:#b45309">Com pendência</b>') + "</td></tr>";
}).join("") + "</tbody></table>" : '<p>Nenhuma assinatura digital neste arquivo.</p>';
ga += '<p class="muted" style="font-size:11.5px;margin-top:10px">Verificação feita neste computador, com as raízes em que o Windows confia; a revogação do certificado não é consultada aqui. ' +
'Para valor de prova, confira também em <b>validar.iti.gov.br</b>. Situação: <b>' + h(ea.estado(da).rotulo) + "</b>.</p>";
UI.modal("Assinaturas — " + h(da.titulo || ""), ga, [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); u(); } }]);
}
function R(da) { try { return localStorage.getItem("orcapro:dob:ancora:" + da) || ""; } catch (ea) { return ""; } }
function S(da, ea) { try { localStorage.setItem("orcapro:dob:ancora:" + da, ea); } catch (fa) {} }
function T(da) {
var ea = f();
var fa = b._dobAssinador || {};
if (!n()) { UI.toast("Assinar com o certificado da empresa é do administrador ou de quem aprova documentos (cadastro de Usuários).", "erro"); return; }
if (!o()) { UI.toast("Assine no computador onde o certificado está instalado (o app aberto em localhost). Daqui dá para abrir e verificar a ficha.", "erro"); return; }
if (!fa.instalado) { UI.toast("O assinador digital não está pronto neste computador: " + (fa.motivo || "não encontrado") + ".", "erro"); v(true); return; }
if (!x(da)) { UI.toast("O arquivo deste documento não está neste computador — adicione-o aqui para assinar.", "erro"); return; }
UI.toast("Lendo os certificados deste computador…", "ok");
y("GET", "/__assinador/certificados").then(function (ga) {
var ha = (ga && ga.certificados) || [];
if (!ha.length) { UI.toast("Nenhum certificado válido instalado no Windows deste computador. Instale o .pfx com dois cliques.", "erro"); return; }
U(da, ha);
}, function (ga) { UI.toast("Não consegui listar os certificados: " + (ga.message || ga), "erro"); });
}
function U(da, ea) {
var fa = f();
var ga = s();
var ha = ga.filter(function (oa) { return oa.modo === "manuscrita"; });
var ia = {}; ga.forEach(function (oa) { if (oa.modo === "certificado" && oa.cert) ia[oa.cert] = oa; });
var ja = (da.assinaturas || []).length > 0;
var ka = (ia[ea[0].documento] && ia[ea[0].documento].ancora) || R(ea[0].documento);
var la =
c.campo("Certificado *", '<select id="dob-as-cert">' + ea.map(function (oa, pa) {
return '<option value="' + pa + '">' + h(oa.rotulo) + "</option>";
}).join("") + "</select>") +
'<div class="field"><label>Onde vai a assinatura</label>' +
'<label style="display:flex;gap:6px;align-items:flex-start;font-weight:400"><input type="radio" name="dob-as-onde" value="linha" checked> ' +
'<span>Sobre a linha de assinatura acima deste texto (o nome como está no documento):</span></label>' +
c.inp("dob-as-ancora", ka, "Ex.: Eng. Civil Fulano de Tal") +
'<label style="display:flex;gap:6px;align-items:center;font-weight:400;margin-top:4px"><input type="checkbox" id="dob-as-todas"' + (da.tipo === "projeto" ? " checked" : "") + "> Em todas as páginas onde o texto aparece (prancha: uma assinatura por folha)</label>" +
'<label style="display:flex;gap:6px;align-items:center;font-weight:400;margin-top:6px"><input type="radio" name="dob-as-onde" value="canto"> Última página, canto inferior direito</label></div>' +
c.campo("Razão (opcional — aparece no carimbo)", c.inp("dob-as-razao", "", "Ex.: Contratada")) +
'<div class="field"><label>Assinatura manuscrita autorizada (opcional)</label>' +
(ja
? '<p class="muted" style="font-size:12px;margin:0">Indisponível: este arquivo <b>já tem assinatura digital</b>, e pôr a imagem agora invalidaria a que está lá. ' +
'A manuscrita entra antes — use a primeira versão (Mais… → Histórico) ou peça a quem falta que assine digitalmente (gov.br ou certificado).</p>'
: (ha.length
? '<select id="dob-as-manus"><option value="">— nenhuma —</option>' + ha.map(function (oa) {
return '<option value="' + h(oa.id) + '">' + h(oa.nome) + (oa.papel ? " · " + h(oa.papel) : "") + "</option>";
}).join("") + '</select><div id="dob-as-aut" class="muted" style="font-size:11.5px;margin-top:4px"></div>'
: '<p class="muted" style="font-size:12px;margin:0">Nenhuma cadastrada. Em <b>Assinantes</b> você cadastra a assinatura (PNG sem fundo) de quem não tem certificado e registra a autorização dele.</p>')) +
"</div>" +
'<div style="border:1px solid #f59e0b55;background:#f59e0b12;border-radius:8px;padding:8px;font-size:12px">' +
"Assinatura com certificado ICP-Brasil tem validade jurídica (MP 2.200-2/2001). O arquivo de agora continua guardado como versão anterior, e a assinatura fica no histórico do documento.</div>";
UI.modal("Assinar — " + h(da.titulo || ""), la, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Assinar agora", classe: "primary", onClick: function () {
var oa = ea[+c.v("dob-as-cert") || 0];
var pa = document.querySelector('input[name="dob-as-onde"]:checked');
var qa = pa ? pa.value : "linha";
var ra = c.v("dob-as-ancora");
if (qa === "linha" && !ra) { UI.toast("Informe o texto debaixo da linha de assinatura, ou escolha o canto da última página.", "erro"); return; }
var sa = document.getElementById("dob-as-todas");
var ta = ja ? "" : c.v("dob-as-manus");
var ua = { cert: oa.documento, razao: c.v("dob-as-razao") };
if (qa === "linha") { ua.ancora = ra; if (sa && sa.checked) ua.paginas = "todas"; S(oa.documento, ra); }
UI.fecharModal();
V(da, oa, ua, ta ? ga.filter(function (va) { return va.id === ta; })[0] : null);
} }
]);
var ma = document.getElementById("dob-as-cert");
if (ma) ma.onchange = function () {
var oa = ea[+ma.value || 0];
var pa = (ia[oa.documento] && ia[oa.documento].ancora) || R(oa.documento);
var qa = document.getElementById("dob-as-ancora"); if (qa && pa) qa.value = pa;
};
var na = document.getElementById("dob-as-manus");
if (na) na.onchange = function () {
var oa = ha.filter(function (qa) { return qa.id === na.value; })[0];
var pa = document.getElementById("dob-as-aut");
if (pa) pa.innerHTML = oa ? "Autorização registrada: " + h(fa.textoAutorizacao(oa)) + ". A imagem vai sobre a linha acima de “" + h(oa.ancora) + "”." : "";
};
}
function V(da, ea, fa, ga) {
var ha = f();
UI.toast("Assinando com " + ea.titular + "… (alguns segundos)", "ok");
var ia = ga ? A(ga.imagem.chave).then(null, function () {
throw new Error("a imagem da assinatura de " + ga.nome + " não está neste computador (cadastre de novo em Assinantes).");
}) : Promise.resolve(null);
var ja = null;
ia.then(function (ka) {
if (ga) {
fa.manuscrita = ha.bytesParaBase64(ka);
fa.manuscritaAncora = ga.ancora;
fa.autorizacao = ha.textoAutorizacao(ga);
}
return A(da.arquivo.chave);
}).then(function (ka) {
ja = ka;
if (!ha.ehPdf(ka)) throw new Error("o arquivo não é um PDF.");
fa.pdf = ha.bytesParaBase64(ka);
return y("POST", "/__assinador/assinar", fa);
}).then(function (ka) {
var la = ha.base64ParaBytes(ka.pdf);
var ma = ha.sha256Bytes(la);
if (ka.sha256 && ka.sha256 !== ma) throw new Error("o PDF assinado chegou incompleto (o código de conferência não bate). Nada foi trocado — tente de novo.");
var na = H(da.id) || da;
var oa = ha.chaveArquivo(g(), na.obraId || "sem", na.id, ma);
var pa = String((na.arquivo && na.arquivo.nome) || "documento.pdf").replace(/(\s*-\s*assinado)?(\.pdf)?$/i, "") + " - assinado.pdf";
return B(oa, pa, "application/pdf", la, na.obraId).then(function () {
var qa = "assinado por " + ea.titular + " (" + ea.documentoFormatado + ")" + (ga ? " + manuscrita autorizada de " + ga.nome : "");
ha.trocarArquivo(na, { chave: oa, nome: pa, tipo: "application/pdf", tam: la.length, sha256: ma }, k(), qa, i());
if (ga) {
na.manuscritas = (na.manuscritas || []).concat([{ nome: ga.nome, papel: ga.papel || "", autorizacao: ha.textoAutorizacao(ga),
por: k(), em: i(), paginas: (ka.manuscrita || []).map(function (ra) { return ra.pagina; }) }]);
ha.evento(na, "aplicou manuscrita", k(), ga.nome + " — " + ha.textoAutorizacao(ga), i());
}
ha.evento(na, "assinou", k(), qa + " · " + (ka.assinaturas || []).length + " carimbo(s), pág. " +
(ka.assinaturas || []).map(function (ra) { return ra.pagina; }).join(", ") + " · SHA-256 " + ma.slice(0, 16) + "…", i());
I(na);
return P(na, true).then(function (ra) { return ra; }, function () { return na; });
});
}).then(function (ka) {
var la = ha.estado(ka);
UI.toast("Assinado. Situação: " + la.rotulo + ". A versão anterior continua guardada no histórico.", la.codigo === "assinado" ? "ok" : "aviso");
u();
}, function (ka) {
UI.toast("Não assinou: " + (ka && ka.message || ka), "erro");
});
}
function W(da) {
var ea = f();
var fa = ea.estado(da);
var ga = fa.codigo !== "cancelado" && fa.codigo !== "substituido";
var ha = '<p style="margin:0 0 8px"><b>' + h(da.titulo) + "</b> " + h([da.codigo, da.revisao].filter(Boolean).join(" · ")) + " — " + F(fa) + "</p>" +
'<p class="muted" style="font-size:12px;margin:0 0 12px">' + h(ea.rotuloTipo(da.tipo)) + " · " + h(t(da.obraId) || da.obraNome || "") +
(da.arquivo ? " · SHA-256 do arquivo atual: <code>" + h(String(da.arquivo.sha256 || "").slice(0, 24)) + "…</code>" : "") + "</p>" +
'<div class="flex" style="gap:8px;flex-wrap:wrap">' +
'<button class="btn" id="dob-m-hist">Histórico e versões</button>' +
'<button class="btn" id="dob-m-baixar">Baixar com nome padrão</button>' +
'<button class="btn" id="dob-m-ficha">Editar ficha</button>' +
(ga ? '<button class="btn" id="dob-m-rev">Nova revisão</button>' : "") +
(ga && da.situacao !== "enviado" ? '<button class="btn" id="dob-m-env">Marcar como enviado</button>' : "") +
(ga ? '<button class="btn" id="dob-m-canc">Cancelar documento</button>' : "") +
(da.situacao === "cancelado" ? '<button class="btn" id="dob-m-reat">Reativar</button>' : "") +
'<button class="btn" id="dob-m-excl" style="color:#b91c1c">Excluir</button></div>';
UI.modal("Documento", ha, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
function ia(ja, ka) { var la = document.getElementById(ja); if (la) la.onclick = function () { UI.fecharModal(); ka(); }; }
ia("dob-m-hist", function () { Z(da); });
ia("dob-m-baixar", function () { O(da, true); });
ia("dob-m-ficha", function () { X(da); });
ia("dob-m-rev", function () { Y(da); });
ia("dob-m-env", function () { _(da, "enviado", "marcou como enviado"); });
ia("dob-m-canc", function () { $(da); });
ia("dob-m-reat", function () { _(da, "emitido", "reativou"); });
ia("dob-m-excl", function () { aa(da); });
}
function X(da) {
var ea = f();
UI.modal("Editar ficha — " + h(da.titulo || ""), J("dob-ed", da, c.lista("obras")), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var fa = K("dob-ed");
var ga = H(da.id) || da;
var ha = [];
["obraId", "tipo", "disciplina", "titulo", "codigo", "revisao", "data", "observacao"].forEach(function (ka) {
if (String(ga[ka] || "") !== String(fa[ka] || "")) { ha.push(ka + ": “" + (ga[ka] || "") + "” → “" + (fa[ka] || "") + "”"); ga[ka] = fa[ka]; }
});
if (!ha.length) { UI.fecharModal(); return; }
ga.obraNome = t(ga.obraId) || ga.obraNome;
var ia = ea.normalizar(ga);
var ja = ea.validar(ia);
if (ja.length) { UI.toast(ja[0], "erro"); return; }
ea.evento(ia, "editou a ficha", k(), ha.join("; "), i());
I(ia);
UI.fecharModal();
u();
} }
]);
}
function Y(da) {
var ea = f();
var fa = ea.proximaRevisao(da.revisao);
var ga = '<div class="field"><label>Arquivo da nova revisão *</label><input type="file" id="dob-rv-arq" accept=".pdf,application/pdf,image/*,.dwg,.dxf,.ifc,.xlsx,.docx,.zip"></div>' +
'<div class="row">' + c.campo("Revisão", c.inp("dob-rv-rev", fa, "")) + c.campo("Data", c.inp("dob-rv-data", j(), "", "date")) + "</div>" +
'<div class="row">' + c.campo("O que mudou", c.inp("dob-rv-obs", "", "Ex.: cota da sapata conforme o calculista")) + "</div>" +
'<p class="muted" style="font-size:12px">A revisão atual (' + h(da.revisao || "sem número") + ") fica guardada e marcada como substituída; as duas ficam ligadas no histórico.</p>";
UI.modal("Nova revisão — " + h(da.titulo || ""), ga, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Guardar revisão", classe: "primary", onClick: function () {
var ha = document.getElementById("dob-rv-arq");
var ia = ha && ha.files && ha.files[0];
if (!ia) { UI.toast("Escolha o arquivo da revisão.", "erro"); return; }
var ja = c.v("dob-rv-rev") || fa, ka = c.v("dob-rv-data"), la = c.v("dob-rv-obs");
UI.fecharModal();
z(ia).then(function (ma) {
var na = ea.sha256Bytes(ma);
var oa = ea.duplicado(r(), da.obraId, na);
if (oa) { UI.toast("Este arquivo já está guardado nesta obra (" + (oa.titulo || "") + " " + (oa.revisao || "") + ").", "erro"); return; }
var pa = ea.novaRevisao(H(da.id) || da, ja);
pa.id = Util.uid("dob"); pa.data = ka; pa.observacao = la; pa.criadoPor = k();
var qa = ia.type || (/\.pdf$/i.test(ia.name) ? "application/pdf" : "application/octet-stream");
var ra = ea.chaveArquivo(g(), pa.obraId, pa.id, na);
return B(ra, ia.name, qa, ma, pa.obraId).then(function () {
ea.trocarArquivo(pa, { chave: ra, nome: ia.name, tipo: qa, tam: ma.length, sha256: na }, k(), "original", i());
ea.evento(pa, "adicionou revisão", k(), ja + " substitui " + (da.revisao || "a anterior") + (la ? " — " + la : "") + " · SHA-256 " + na.slice(0, 16) + "…", i());
if (!I(pa)) return;
var sa = H(da.id) || da;
sa.substituidoPor = pa.id;
ea.evento(sa, "substituído", k(), "pela revisão " + ja, i());
I(sa);
UI.toast("Revisão " + ja + " guardada; a " + (da.revisao || "anterior") + " ficou como substituída.", "ok");
u();
if (ea.ehPdf(ma) && (b._dobAssinador || {}).instalado) N([pa.id]);
});
}).then(null, function (ma) { UI.toast("Não guardou: " + (ma && ma.message || ma), "erro"); });
} }
]);
}
function Z(da) {
var ea = f();
var fa = (da.versoes || []).slice().reverse();
var ga = "<h4 style=\"margin:0 0 6px\">Versões do arquivo</h4>" +
'<table class="tbl" style="font-size:11.5px"><thead><tr><th>Quando</th><th>Por</th><th>O quê</th><th>SHA-256</th><th>Tamanho</th><th></th></tr></thead><tbody>' +
fa.map(function (ja, ka) {
var la = !b._dobPresentes || b._dobPresentes[ja.chave];
return "<tr><td>" + h(m(ja.em)) + "</td><td>" + h(ja.por) + "</td><td>" + h(ja.motivo) + (ka === 0 ? " <b>(atual)</b>" : "") + "</td>" +
"<td><code>" + h(String(ja.sha256 || "").slice(0, 16)) + "…</code></td><td>" + l(ja.tam) + "</td>" +
"<td>" + (la ? '<button class="btn sm ghost" data-dob-ver="' + h(ja.chave) + '">Abrir</button>' : '<span class="muted">não está aqui</span>') + "</td></tr>";
}).join("") + "</tbody></table>";
if ((da.manuscritas || []).length) {
ga += '<h4 style="margin:12px 0 6px">Assinaturas manuscritas autorizadas</h4><ul style="font-size:12px;margin:0;padding-left:18px">' +
da.manuscritas.map(function (ja) { return "<li>" + h(ja.nome) + " — " + h(ja.autorizacao) + " · aplicada por " + h(ja.por) + " em " + h(m(ja.em)) + "</li>"; }).join("") + "</ul>";
}
ga += '<h4 style="margin:12px 0 6px">Histórico</h4><table class="tbl" style="font-size:11.5px"><thead><tr><th>Quando</th><th>Quem</th><th>Ação</th><th>Detalhe</th></tr></thead><tbody>' +
(da.historico || []).slice().reverse().map(function (ja) {
return "<tr><td>" + h(m(ja.em)) + "</td><td>" + h(ja.por) + "</td><td>" + h(ja.acao) + "</td><td>" + h(ja.detalhe) + "</td></tr>";
}).join("") + "</tbody></table>";
if (da.substitui) { var ha = H(da.substitui); ga += '<p class="muted" style="font-size:12px">Substitui: ' + h(ha ? (ha.titulo + " " + (ha.revisao || "")) : "revisão anterior (não encontrada)") + "</p>"; }
if (da.substituidoPor) { var ia = H(da.substituidoPor); ga += '<p class="muted" style="font-size:12px">Substituído por: ' + h(ia ? (ia.titulo + " " + (ia.revisao || "")) : "revisão nova (não encontrada)") + "</p>"; }
UI.modal("Histórico — " + h(da.titulo || ""), ga, [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
Array.prototype.forEach.call(document.querySelectorAll("[data-dob-ver]"), function (ja) {
ja.onclick = function () { O(da, false, ja.getAttribute("data-dob-ver")); };
});
}
function _(da, ea, fa) {
var ga = f();
var ha = H(da.id) || da;
ha.situacao = ea;
ga.evento(ha, fa, k(), "", i());
I(ha);
u();
}
function $(da) {
var ea = f();
UI.modal("Cancelar documento", '<p>O documento continua guardado (com o arquivo e o histórico), marcado como cancelado.</p>' +
c.campo("Motivo *", c.inp("dob-canc-mot", "", "Ex.: emitido com o endereço errado")), [
{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Cancelar documento", classe: "primary", onClick: function () {
var fa = c.v("dob-canc-mot");
if (!fa) { UI.toast("Diga o motivo: é o que explica, daqui a um ano, por que este documento não vale.", "erro"); return; }
var ga = H(da.id) || da;
ga.situacao = "cancelado";
ea.evento(ga, "cancelou", k(), fa, i());
I(ga);
UI.fecharModal(); u();
} }
]);
}
function aa(da) {
var ea = f();
var fa = (da.assinaturas || []).length > 0;
if (fa && !(typeof Auth === "undefined" || (Auth.ehAdmin && Auth.ehAdmin()))) {
UI.toast("Documento assinado só o administrador exclui. Prefira Cancelar: ele fica guardado como prova.", "erro"); return;
}
var ga = (typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo());
UI.modal("Excluir documento", "<p>Excluir <b>" + h(da.titulo) + "</b>" + (da.revisao ? " (" + h(da.revisao) + ")" : "") + "? A ficha some de todos os aparelhos e " +
(da.versoes || []).length + " versão(ões) do arquivo somem deste computador" + (ga ? " <b>e da nuvem da empresa</b>" : "") + ". Não dá para desfazer.</p>" +
(ga && ArquivosNuvem.syncDesligada() ? '<p class="muted" style="font-size:12.5px">A sincronização está desligada: a cópia da nuvem só sai quando você religar, porque os outros aparelhos ainda usam este documento.</p>' : "") +
(fa ? '<p style="color:#b91c1c"><b>Este documento está assinado.</b> Documento assinado é prova: o normal é <b>Cancelar</b>, que mantém tudo guardado.</p>' : ""), [
{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Excluir", classe: "primary", onClick: function () {
var ha = (da.versoes || []).map(function (ia) { return ia.chave; }).concat(da.arquivo ? [da.arquivo.chave] : []);
if (Store.excluir(g(), d, da.id) === false) {
UI.fecharModal(); UI.toast("Não consegui excluir a ficha agora. O arquivo continua guardado.", "erro"); return;
}
UI.fecharModal();
UI.toast("Documento excluído.", "ok");
u();
C(ha).then(function (ia) {
if (ia && ia.espera === "rede") UI.toast("A cópia da nuvem ainda não saiu: sem resposta do servidor. O pedido fica guardado e segue sozinho.", "aviso");
else if (ia && ia.espera === "uso") UI.toast("A cópia da nuvem ainda não saiu: não consegui conferir se outro documento usa o mesmo arquivo. Vou tentar de novo sozinho.", "aviso");
else if (ia && ia.ok && ia.total && b._telaDocumentos()) u();
});
} }
]);
}
function ba() {
var da = f();
var ea = (function () { try { return Store.listar(g(), e) || []; } catch (ja) { return []; } })();
var fa = ea.length ? '<table class="tbl" style="font-size:12px"><thead><tr><th>Quem</th><th>Como assina</th><th>Texto debaixo da linha</th><th></th></tr></thead><tbody>' +
ea.map(function (ja) {
var ka = ja.modo === "manuscrita"
? "Manuscrita autorizada<div class=\"muted\" style=\"font-size:10.5px\">" + h(da.textoAutorizacao(ja)) + "</div>"
: "Certificado digital · " + h(ja.cert.length === 14 ? "CNPJ" : "CPF") + " " + h(ja.cert);
return "<tr" + (ja.ativo === false ? ' style="opacity:.5"' : "") + "><td><b>" + h(ja.nome) + "</b>" + (ja.papel ? '<div class="muted">' + h(ja.papel) + "</div>" : "") + "</td><td>" + ka + "</td><td>" + h(ja.ancora) + "</td>" +
'<td style="white-space:nowrap"><button class="btn sm ghost" data-dob-ass-onoff="' + h(ja.id) + '">' + (ja.ativo === false ? "Reativar" : "Desativar") + "</button></td></tr>";
}).join("") + "</tbody></table>" : '<p class="muted">Ninguém cadastrado ainda.</p>';
var ga = fa +
'<div style="border:1px solid var(--linha,#e2e8f0);border-radius:10px;padding:10px;margin-top:10px">' +
'<b style="font-size:12px;display:block;margin-bottom:6px">Cadastrar</b>' +
'<div class="row">' + c.campo("Como assina", c.sel("dob-ass-modo", c.opts([["certificado", "Certificado digital (ICP-Brasil) deste computador"], ["manuscrita", "Assinatura manuscrita autorizada (imagem)"]], "certificado"))) + "</div>" +
'<div class="row">' + c.campo("Nome *", c.inp("dob-ass-nome", "", "Ex.: Fulano de Tal")) + c.campo("Papel", c.inp("dob-ass-papel", "", "Ex.: Responsável técnico")) + "</div>" +
'<div class="row">' + c.campo("Texto debaixo da linha de assinatura *", c.inp("dob-ass-ancora", "", "Como está no documento. Ex.: Arq. e Urb. Fulano de Tal")) + "</div>" +
'<div id="dob-ass-cert-box"><div class="row">' + c.campo("CPF ou CNPJ do certificado *", c.inp("dob-ass-cert", "", "Só números")) + "</div></div>" +
'<div id="dob-ass-man-box" style="display:none">' +
'<div class="field"><label>Imagem da assinatura (PNG sem fundo) *</label><input type="file" id="dob-ass-img" accept="image/png"></div>' +
'<div class="row">' + c.campo("Autorização: o que a pessoa autorizou *", c.inp("dob-ass-aut", "", "Ex.: uso nos documentos técnicos da obra X em que é responsável técnico")) + "</div>" +
'<div class="row">' + c.campo("Quem confirmou a autorização *", c.inp("dob-ass-aut-por", k(), "")) + c.campo("Data da autorização *", c.inp("dob-ass-aut-em", j(), "", "date")) + "</div>" +
'<p class="muted" style="font-size:11.5px">A imagem só vai em documento <b>antes</b> da assinatura digital, e cada uso fica no histórico do documento com esta autorização. ' +
"Imagem de assinatura sem autorização da pessoa é falsificação.</p></div>" +
'<button class="btn sm primary" id="dob-ass-add">Cadastrar</button></div>';
UI.modal("Assinantes", ga, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var ha = document.getElementById("dob-ass-modo");
if (ha) ha.onchange = function () {
var ja = ha.value === "manuscrita";
document.getElementById("dob-ass-cert-box").style.display = ja ? "none" : "";
document.getElementById("dob-ass-man-box").style.display = ja ? "" : "none";
};
if ((b._dobAssinador || {}).instalado && o()) {
y("GET", "/__assinador/certificados").then(function (ja) {
var ka = document.getElementById("dob-ass-cert-box"); if (!ka || !ja || !ja.certificados || !ja.certificados.length) return;
ka.innerHTML = '<div class="row">' + c.campo("Certificado *", '<select id="dob-ass-cert">' + ja.certificados.map(function (la) {
return '<option value="' + h(la.documento) + '">' + h(la.rotulo) + "</option>";
}).join("") + "</select>") + "</div>";
}, function () {});
}
Array.prototype.forEach.call(document.querySelectorAll("[data-dob-ass-onoff]"), function (ja) {
ja.onclick = function () {
var ka = Store.obter(g(), e, ja.getAttribute("data-dob-ass-onoff")); if (!ka) return;
ka.ativo = ka.ativo === false; Store.salvar(g(), e, ka); UI.fecharModal(); ba();
};
});
var ia = document.getElementById("dob-ass-add");
if (ia) ia.onclick = function () {
var ja = c.v("dob-ass-modo");
var ka = da.normalizarAssinante({ modo: ja, nome: c.v("dob-ass-nome"), papel: c.v("dob-ass-papel"), ancora: c.v("dob-ass-ancora"),
cert: c.v("dob-ass-cert"), autorizacao: { texto: c.v("dob-ass-aut"), por: c.v("dob-ass-aut-por"), em: c.v("dob-ass-aut-em") } });
ka.id = Util.uid("das");
var la = function () {
var na = da.validarAssinante(ka);
if (na.length) { UI.toast(na[0], "erro"); return; }
if (!Store.salvar(g(), e, ka)) { UI.toast("Não consegui gravar o cadastro.", "erro"); return; }
UI.toast(ka.nome + " cadastrado.", "ok");
UI.fecharModal(); ba();
};
if (ja !== "manuscrita") return la();
var ma = document.getElementById("dob-ass-img"); ma = ma && ma.files && ma.files[0];
if (!ma) { UI.toast("Escolha a imagem da assinatura (PNG sem fundo).", "erro"); return; }
if (!/png/i.test(ma.type || "") && !/\.png$/i.test(ma.name)) { UI.toast("Use PNG sem fundo: JPG traz o fundo branco junto e tampa a linha do documento.", "erro"); return; }
z(ma).then(function (na) {
var oa = "docass:" + g() + ":" + ka.id;
return B(oa, ma.name, "image/png", na).then(function () { ka.imagem = { chave: oa, nome: ma.name }; la(); });
}).then(null, function (na) { UI.toast("Não guardou a imagem: " + (na && na.message || na), "erro"); });
};
}
function ca(da) {
return function (ea) {
var fa = H(ea && ea.id);
if (!fa) { UI.toast("Documento não encontrado (pode ter sido excluído em outro aparelho).", "erro"); u(); return; }
return da(fa, ea);
};
}
b.registrarAcoes("documentos", {
"dob-novo": function () { L(); },
"dob-obra": function (da) { b._dobObra = (da && da.value) || "todas"; u(); },
"dob-tipo": function (da) { b._dobTipo = (da && da.value) || ""; u(); },
"dob-sit": function (da) { b._dobSit = (da && da.value != null) ? da.value : "vigentes"; u(); },
"dob-abrir": ca(function (da) { O(da, false); }),
"dob-assinar": ca(function (da) { T(da); }),
"dob-verificar": ca(function (da) { P(da, false).then(null, function () {}); }),
"dob-mais": ca(function (da) { W(da); }),
"dob-assinantes": function () { ba(); }
});
b.registrarWire("documentos", function () {
var da = document.getElementById("dob-busca");
if (da) {
var ea = function () { if (b._dobBusca !== da.value) { b._dobBusca = da.value; u(); var fa = document.getElementById("dob-busca"); if (fa) { fa.focus(); fa.setSelectionRange(fa.value.length, fa.value.length); } } };
da.onchange = ea;
da.onkeydown = function (fa) { if (fa.key === "Enter") ea(); };
}
});
b._dob = { carregarAssinador: v, verificarDoc: P, presente: x, guardarVarios: M };
})(typeof window !== "undefined" ? window : this);
