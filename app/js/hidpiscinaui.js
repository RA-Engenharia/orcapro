/*RA:8521e3bc630e741d94c25e217daaedfb:31bb129c69008a6156b167a90fd72ad0*/
(function (a) {
"use strict";
function b(n) { return a[n] || null; }
function c() { return a.BIM || null; }
function d(n) { return Array.isArray(n) ? n : []; }
function e(n, o) { if (n === null || n === undefined || n === "") return o; var p = Number(String(n).replace(",", ".")); return isFinite(p) ? p : o; }
function f(n) { return String(n == null ? "" : n).replace(/[&<>"]/g, function (o) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[o]; }); }
function g(n) { return n == null || !isFinite(n) ? "—" : (Math.round(n * 100) / 100).toFixed(2).replace(".", ","); }
function h(n) { try { if (a.BimShell && BimShell.status) BimShell.status(n); } catch (o) {} }
var i = "orcapro:hidpiscina:params";
var j = { uso: "residencial_privativa", construcao: "alvenaria", succao: "dois_drenos", cmNivel: "afogada", descarte: "pluvial",
hidro: { ativo: false, bocais: 6 }, aquecimento: { tipo: "nenhum", clima: "medio" }, iluminacao: { ativo: true }, tratamento: "clorador" };
function k() { try { var n = JSON.parse(localStorage.getItem(i) || "null"); return n && typeof n === "object" ? n : JSON.parse(JSON.stringify(j)); } catch (o) { return JSON.parse(JSON.stringify(j)); } }
var l = {
VERSAO: 1, ultimo: null, _ocupado: false, _agendado: false, _len: null, _lote: null, _aceito: {}, params: k(),
_ctx: function (n) {
var o = c(); if (!o || !o.editarOps) return null;
var p = n || null;
if (!p) { var q = o.editarEstado ? o.editarEstado() : null; if (!q || !q.estado) return null; p = q.estado; }
return { b: o, estado: p, ops: o.editarOps(), avaliarFam: function (r, s, t) { return o.familiaAvaliar(r, s, t); } };
},
_salvarParams: function () { try { localStorage.setItem(i, JSON.stringify(l.params)); } catch (n) {} },
_redesenhar: function () { try { var n = b("HidCalcUI"); if (n && n.redesenhar) n.redesenhar(); } catch (o) {} },
_elementosIfc: function () {
var n = c(), o = [];
try { if (n && n.ifcElementos) d(n.ifcElementos(/piscin|pool/i)).forEach(function (p) { o.push(p); }); } catch (p) {}
return o;
},
reconhecer: function () { var n = l._ctx(), o = b("HidPiscina"); if (!n || !o) return { piscinas: [], candidatos: [] }; return o.reconhecer(n.estado, { elementosIfc: l._elementosIfc() }); },
_gravar: function (n, o, p, q) {
if (!o.length) return false;
l._ocupado = true; var r = false;
try { r = n.b.editarLote({ op: "lote", id: p + "-" + String(new Date().getTime()), origem: "hidpiscina", ops: JSON.parse(JSON.stringify(o)) }); } finally { l._ocupado = false; }
var s = l._ctx(); if (s) { l._len = s.ops.length; l._lote = { len: l._len, encadear: !!q }; }
return r;
},
_lancar: function (n, o, p, q, r) {
var s = b("HidPiscinaRede"), t = b("BimEdit"); if (!s || !t) return null;
var u = n.ops.concat([{ op: "lote", id: "previa", ops: o }]), v = t.aplicar(u);
var w = s.gerar({ estado: v, avaliarFam: n.avaliarFam, ops: u, piscina: p, opcoes: { elementosIfc: l._elementosIfc() } });
if (!w.ok) { l.ultimo = { ok: false, rede: w, erro: (w.pendencias[0] || {}).motivo || "não foi possível lançar a piscina" }; l._redesenhar(); return l.ultimo; }
var x = o.concat(w.ops), y = x.filter(function (A) { return A.op === "familia" && /-cm$/.test(A.id); })[0];
if (y) y.piscInfo = { id: p, cm: { x: y.x, z: y.z }, status: w.dim && w.dim.status, avisos: w.avisos.length, pendencias: w.pendencias.length };
var z = l._gravar(n, x, r || "hidpisc", q);
l.ultimo = { ok: z, rede: w, quando: new Date().getTime() };
l._aceito[p] = y ? { x: y.x, z: y.z } : null;
h(z ? "Piscina lançada: casa de máquinas, " + w.dispositivos.length + " dispositivos e " + w.linhas.length + " linhas" + (w.avisos.length ? " — " + w.avisos.length + " aviso(s)" : "") + ". Ctrl+Z desfaz." : "O editor recusou o lançamento da piscina.");
l._redesenhar();
return l.ultimo;
},
usarCandidato: function (n) {
var o = l._ctx(), p = l.reconhecer(), q = p.candidatos[Number(n) || 0]; if (!o || !q) return null;
var r = "pisc" + (d(o.estado.hidPiscinas).length + 1);
var s = { op: "hidPiscina", id: r, nome: q.nome || "Piscina", ref: q.ref, params: JSON.parse(JSON.stringify(l.params)) };
return l._lancar(o, [s], r, false, "hidpisc");
},
desenhar: function (n, o) {
o = o || {};
var p = l._ctx(); if (!p || d(n).length < 3) return null;
var q = o.id || ("pisc" + (d(p.estado.hidPiscinas).length + 1));
var r = { op: "hidPiscina", id: q, nome: o.nome || "Piscina", contorno: n.map(function (s) { return { x: Number(s.x), z: Number(s.z) }; }), yBorda: e(o.yBorda, 0),
profRasa: e(o.profRasa, null), profFunda: e(o.profFunda, null), params: JSON.parse(JSON.stringify(l.params)) };
if (o.cm) r.cm = o.cm;
return l._lancar(p, [r], q, false, "hidpisc");
},
relancar: function (n, o) {
var p = l._ctx(); if (!p) return null;
var q = d(p.estado.hidPiscinas).filter(function (s) { return !n || s.id === n; })[0]; if (!q) return null;
var r = { op: "hidPiscina", id: q.id, params: JSON.parse(JSON.stringify(l.params)) };
Object.keys(o || {}).forEach(function (s) { r[s] = o[s]; });
return l._lancar(p, [r], q.id, false, "hidpisc");
},
umClique: function () {
var n = l._ctx(); if (!n) return null;
var o = d(n.estado.hidPiscinas).length ? l.relancar(null) : (l.reconhecer().candidatos.length ? l.usarCandidato(0) : null);
if (!o) { l.ultimo = { ok: false, erro: "Nenhuma piscina no modelo: modele o volume da piscina (nome \"Piscina\") e clique de novo." }; l._redesenhar(); return l.ultimo; }
if (o.ok) l.documentos();
return o;
},
documentos: function () {
var n = b("HidPiscinaDoc"), o = l._rede(), p = l._ctx(); if (!n || !o || !p || !n.pacote) return null;
var q = n.pacote(p.estado, p.avaliarFam, o, l._info());
if (q && q.ok) { l.docHtml = q.html; l.ultimoPacote = q; l._abrir(q.html); h("Projeto da piscina: memorial, lista de material e pranchas abertos numa aba."); }
return q;
},
aposTracar: function (n) {
var o = null;
d(n).forEach(function (q) { if (!q || !q.rede) return; o = q; l._aceito[q.id] = q.cm || null; });
if (!o) return null;
var p = l._ctx(); if (p) { l._len = p.ops.length; l._lote = null; }
l.ultimo = { ok: true, rede: o.rede, quando: new Date().getTime() };
l._redesenhar();
return l.documentos();
},
corrigir: function (n, o) {
var p = l.ultimo, q = p && p.rede && p.rede.avisos[Number(n)], r = q && (d(q.acoes)[Number(o) || 0] || q.acao); if (!r) return null;
var s = p.rede.geometria && p.rede.geometria.id;
if (r.tipo === "moverCM" && isFinite(Number(r.x))) return l.relancar(s, { cm: { x: Number(r.x), z: Number(r.z) } });
if (r.tipo === "param") {
var t = String(r.campo).split("."), u = l.params;
for (var v = 0; v < t.length - 1; v++) { if (!u[t[v]] || typeof u[t[v]] !== "object") u[t[v]] = {}; u = u[t[v]]; }
u[t[t.length - 1]] = r.valor; l._salvarParams(); return l.relancar(s);
}
return null;
},
aoReconstruir: function (n) {
l._st = n || null;
if (l._agendado || l._ocupado) return;
l._agendado = true;
setTimeout(function () { l._agendado = false; var o = l._st; l._st = null; try { l.processar(o); } catch (p) { try { console.warn("HidPiscinaUI", p); } catch (q) {} } }, 0);
},
processar: function (n) {
var o = l._ctx(n); if (!o || !d(o.estado.hidPiscinas).length) { if (o) l._len = o.ops.length; return null; }
var p = o.ops.length;
if (l._len == null) { l._len = p; l._marcarAceitos(o); return null; }
if (p < l._len) {
if (l._lote && l._lote.encadear && l._len === l._lote.len && p === l._lote.len - 1 && o.b.desfazer) { l._lote = null; l._ocupado = true; try { o.b.desfazer(); } finally { l._ocupado = false; } var q = l._ctx(); if (q) { o = q; p = o.ops.length; } }
l._lote = null; l._len = p; l._marcarAceitos(o); return null;
}
if (p > l._len + 1) { l._len = p; l._marcarAceitos(o); return null; }
l._len = p;
var r = null;
d(o.estado.hidPiscinas).forEach(function (s) {
if (r) return;
var t = d(o.estado.familias).filter(function (v) { return String(v.id) === s.id + "-cm"; })[0], u = l._aceito[s.id];
if (!t || !u) return;
if (Math.abs(t.x - u.x) > 0.01 || Math.abs(t.z - u.z) > 0.01) {
h("Casa de máquinas movida: refazendo as tubulações da piscina…");
r = l._lancar(o, [{ op: "hidPiscina", id: s.id, cm: { x: t.x, z: t.z } }], s.id, true, "hidpisc-cm");
}
});
return r;
},
_marcarAceitos: function (n) { d(n.estado.hidPiscinas).forEach(function (o) { var p = d(n.estado.familias).filter(function (q) { return String(q.id) === o.id + "-cm"; })[0]; l._aceito[o.id] = p ? { x: p.x, z: p.z } : null; }); },
_info: function () {
var n = {}, o = {};
try { if (a.Empresa && Empresa.dados) n = Empresa.dados() || {}; } catch (q) {}
try { var p = a.Gestao; if (p && p._bimSel && a.Store && a.Auth) o = Store.obter(Auth.empresaId(), "obras", p._bimSel) || {}; } catch (q) {}
return { obra: { nome: o.nome || "", endereco: o.local || "", cliente: o.clienteNome || "" }, empresa: { nome: n.nome || "" }, responsavel: { nome: n.responsavel || "", crea: n.crea || "" } };
},
_abrir: function (n) {
if (a.TesteModulo && TesteModulo.marcarHtml) { n = TesteModulo.marcarHtml(n, "modela:hidraulica"); if (n == null) return null; }
try { var o = new Blob([n], { type: "text/html;charset=utf-8" }); return a.open ? a.open(URL.createObjectURL(o), "_blank") : null; } catch (p) { return null; } },
_baixar: function (n, o, p) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var q = TesteModulo.marcarArquivo(n, o, p, "modela:hidraulica"); if (!q) return false; n = q.nome; o = q.dados; } try { var r = new Blob([o], { type: p }), s = URL.createObjectURL(r), t = document.createElement("a"); t.href = s; t.download = n; document.body.appendChild(t); t.click(); t.remove(); setTimeout(function () { URL.revokeObjectURL(s); }, 5000); return true; } catch (u) { return false; } },
_rede: function () {
var n = l.ultimo; if (n && n.ok && n.rede) return n.rede;
var o = l._ctx(), p = b("HidPiscinaRede"); if (!o || !p) return null;
var q = d(o.estado.hidPiscinas)[0]; if (!q) return null;
var r = p.gerar({ estado: o.estado, avaliarFam: o.avaliarFam, ops: o.ops, piscina: q.id, opcoes: { elementosIfc: l._elementosIfc() } });
return r.ok ? r : null;
},
documento: function (n) {
var o = b("HidPiscinaDoc"), p = l._rede(); if (!o || !p) { l.ultimo = l.ultimo || {}; l.ultimo.erro = "Lance o projeto da piscina primeiro."; l._redesenhar(); return null; }
var q = n === "manual" ? o.manual(p, l._info()) : o.memorial(p, l._info());
if (q && q.ok) { l.docHtml = q.html; l._abrir(q.html); }
return q;
},
planilha: function () {
var n = b("HidPiscinaDoc"), o = l._rede(), p = l._ctx(), q = typeof ExcelOrc !== "undefined" ? ExcelOrc : b("ExcelOrc"); if (!n || !o || !p) return null;
var r = n.quantitativo(p.estado, p.avaliarFam, o);
l.quant = r;
if (!q || !q.ensureExcelJS) { h("Planilha: o gerador (ExcelJS) não está disponível."); return r; }
q.ensureExcelJS(function () { n.planilha(o, r, a.ExcelJS).then(function (s) { l._baixar("piscina-dimensionamento-e-quantitativo.xlsx", s, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); h("Planilha da piscina gerada."); }, function (s) { h("A planilha da piscina falhou: " + (s && s.message ? s.message : s)); }); });
return r;
},
pranchas: function () {
var n = b("HidPiscinaDoc"), o = l._rede(), p = l._ctx(); if (!n || !o || !p) return null;
var q = l._info(), r = n.pranchas(p.estado, o, { obra: q.obra.nome, responsavel: q.responsavel.nome, registro: q.responsavel.crea, empresa: q.empresa.nome, avaliarFam: p.avaliarFam });
l.ultimasPranchas = r;
if (r.ok) l._abrir("<!doctype html><html><head><meta charset=\"utf-8\"><title>Pranchas da piscina</title><style>body{margin:0;background:#888}svg{display:block;margin:10px auto;background:#fff;width:96vw;height:auto}</style></head><body>" + r.folhas.map(function (s) { return s.svg; }).join("") + "</body></html>");
return r;
},
html: function () {
var n = l._ctx(), o = n ? l.reconhecer() : { piscinas: [], candidatos: [] }, p = l.params, q = l.ultimo;
function r(x, y, z) { return '<select class="inp" data-hid-campo="pisc:' + x + '">' + z.map(function (A) { return '<option value="' + f(A[0]) + '"' + (String(y) === String(A[0]) ? " selected" : "") + ">" + f(A[1]) + "</option>"; }).join("") + "</select>"; }
function s(x, y) { return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:140px;flex:1"><span>' + f(x) + "</span>" + y + "</label>"; }
var t = '<div data-hid="pisc" style="margin-top:12px;border-top:1px solid rgba(127,127,127,.25);padding-top:8px"><b>Piscina</b>';
t += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">A piscina vem do projeto arquitetônico (volume "Piscina", recorte, laje ou IFC com o nome). O OrçaPRO dimensiona pela NBR 10339 e pelos catálogos (com página) e lança tudo: casa de máquinas com filtro, bomba, barrilete e registros, dispositivos (coadeira, aspiração, retornos, 2 ralos de fundo antiaprisionamento, hidro, refletores) e os tubos enterrados. Arraste a casa de máquinas: os tubos se refazem e a sucção é conferida de novo.</p>';
if (o.piscinas.length) t += '<div data-hid="pisc-lista" style="font-size:12px;margin:4px 0">' + o.piscinas.map(function (x) { return "<div>• <b>" + f(x.nome || x.id) + "</b> " + (x.ok ? g(x.area) + " m², " + g(x.volume) + " m³ (" + f(x.origem) + ")" : '<span class="hid-pend">' + f(d(x.erros).join("; ")) + "</span>") + "</div>"; }).join("") + "</div>";
else if (o.candidatos.length) t += '<div data-hid="pisc-cands" style="font-size:12px;margin:4px 0">' + o.candidatos.map(function (x, y) { return '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">Achei no modelo: <b>' + f(x.nome) + "</b> " + g(x.area) + " m², " + g(x.volume) + " m³ <span class=\"muted\">(" + f(x.motivo) + ')</span> <button class="btn sm" data-hid="pisc-usar" data-i="' + y + '">Usar como piscina e lançar</button></div>'; }).join("") + "</div>";
else t += '<p class="muted" style="font-size:12px" data-hid="pisc-nada">Nenhuma piscina no modelo: modele o volume da piscina (nome "Piscina") ou selecione o contorno desenhado.</p>';
t += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
s("Uso (NBR 10339)", r("uso", p.uso, [["residencial_privativa", "Residencial privativa"], ["residencial_coletiva", "Residencial coletiva"], ["coletiva", "Coletiva (clube, escola)"], ["publica", "Pública"], ["hospedaria", "Hospedaria (hotel)"], ["terapeutica", "Terapêutica"]])) +
s("Sucção segura", r("succao", p.succao, [["dois_drenos", "2 ralos de fundo interligados"], ["coadeiras", "Só coadeiras (mín. 2)"], ["grelha_nao_bloqueavel", "1 ralo com grelha não bloqueável"], ["tanque_intermediario", "Tanque intermediário"]])) +
s("Casa de máquinas", r("cmNivel", p.cmNivel, [["afogada", "Enterrada (bomba afogada)"], ["superficie", "Na superfície"]])) +
s("Descarte do filtro e drenagem", r("descarte", p.descarte || "pluvial", [["pluvial", "Rede pluvial (padrão)"], ["esgoto", "Rede de esgoto (se a prefeitura pedir)"]])) + "</div>";
t += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
s("Hidromassagem", '<span><input type="checkbox" data-hid-campo="pisc:hidro.ativo"' + (p.hidro && p.hidro.ativo ? " checked" : "") + '> com <input class="inp" style="width:56px" data-hid-campo="pisc:hidro.bocais" value="' + f(p.hidro ? p.hidro.bocais : "") + '"> bocais</span>') +
s("Aquecimento", r("aquecimento.tipo", p.aquecimento ? p.aquecimento.tipo : "nenhum", [["nenhum", "Sem aquecimento"], ["solar", "Solar (placas)"], ["bomba_calor", "Bomba de calor"]])) +
s("Iluminação", '<span><input type="checkbox" data-hid-campo="pisc:iluminacao.ativo"' + (p.iluminacao && p.iluminacao.ativo ? " checked" : "") + '> refletores LED</span>') +
s("Tratamento", r("tratamento", p.tratamento, [["clorador", "Clorador"], ["gerador_sal", "Gerador de cloro (sal)"], ["manual", "Manual"], ["ozonio", "Ozônio"], ["uv", "Ultravioleta"]])) + "</div>";
t += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
s("Vento predominante vem de (graus, opcional)", '<input class="inp" data-hid-campo="pisc:vento" value="' + f(p.vento == null ? "" : p.vento) + '">') +
s("Altitude do local (m)", '<input class="inp" data-hid-campo="pisc:altitude_m" value="' + f(p.altitude_m == null ? "" : p.altitude_m) + '">') +
s("Temp. média anual (°C, solar)", '<input class="inp" data-hid-campo="pisc:aquecimento.tMediaAnual" value="' + f(p.aquecimento && p.aquecimento.tMediaAnual != null ? p.aquecimento.tMediaAnual : "") + '">') + "</div>";
t += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + (o.piscinas.length || o.candidatos.length ? '<button class="btn sm primary" data-hid="pisc-um-clique" title="Reconhece a piscina, lança casa de máquinas, dispositivos, sucção, retorno, descarte, drenagem e reposição e abre memorial, lista de material e pranchas">Projeto da piscina em um clique</button>' : "") +
(o.piscinas.length ? '<button class="btn sm" data-hid="pisc-lancar">Lançar / refazer o projeto da piscina</button><button class="btn sm ghost" data-hid="pisc-documentos">Documentos (memorial + lista + pranchas)</button>' : "") +
'<button class="btn sm ghost" data-hid="pisc-memorial"' + (o.piscinas.length ? "" : " disabled") + '>Memorial</button><button class="btn sm ghost" data-hid="pisc-manual"' + (o.piscinas.length ? "" : " disabled") + '>Manual de operação</button>' +
'<button class="btn sm ghost" data-hid="pisc-planilha"' + (o.piscinas.length ? "" : " disabled") + '>Planilha (.xlsx)</button><button class="btn sm ghost" data-hid="pisc-pranchas"' + (o.piscinas.length ? "" : " disabled") + ">Pranchas</button></div>";
if (q) {
if (q.erro && !q.ok) t += '<p class="hid-pend" style="font-size:12px" data-hid="pisc-msg">' + f(q.erro) + "</p>";
var u = q.rede;
if (u && u.ok) {
var v = u.dim || {}, w = v.equipamentos || {};
t += '<div data-hid="pisc-res" style="font-size:12px;border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 8px;margin:6px 0">' +
"<div>Situação: <b data-hid=\"pisc-status\" class=\"" + (v.status === "atende" ? "" : "hid-pend") + "\">" + f(v.status === "atende" ? "atende" : (v.status === "nao_atende" ? "NÃO ATENDE" : "pendente")) + "</b> · Q = " + g(v.vazao && v.vazao.Q_m3h) + " m³/h · filtro " + f(w.filtro ? w.filtro.fabricante + " " + w.filtro.codigo : "—") + " · bomba " + f(w.bomba ? w.bomba.fabricante + " " + w.bomba.codigo : "—") + " · H = " + g(v.estimativa && v.estimativa.amt) + " mca · NPSH disp. " + g(v.npsh && v.npsh.disp) + " m</div>" +
"<div>Casa de máquinas " + g(u.casa.C) + " × " + g(u.casa.L) + " m, " + (u.casa.nivel === "afogada" ? "enterrada (bomba afogada)" : "na superfície") + "; " + u.dispositivos.length + " dispositivos; " + u.linhas.length + " linhas.</div>";
u.avisos.slice(0, 6).forEach(function (x, y) {
t += '<div class="hid-pend" data-hid="pisc-aviso">⚠ ' + f(x.texto) + d(x.acoes && x.acoes.length ? x.acoes : (x.acao ? [x.acao] : [])).map(function (z, A) { return z && z.texto ? ' <button class="btn sm" data-hid="pisc-corrigir" data-i="' + y + '" data-j="' + A + '">Corrigir: ' + f(z.texto) + "</button>" : ""; }).join("") + "</div>";
});
t += '<details><summary>' + u.verificacoes.length + " verificação(ões), " + u.pendencias.length + " pendência(s), " + u.decisoes.length + " decisão(ões)</summary><ul>" +
u.verificacoes.map(function (x) { return '<li class="' + (x.status === "atende" ? "" : "hid-pend") + '">' + f(x.nome) + ": " + f(x.valor) + " (" + f(x.limite) + " " + f(x.unidade) + ") — " + f(x.status) + "</li>"; }).join("") +
u.pendencias.map(function (x) { return '<li class="hid-pend">pendente: ' + f(x.motivo) + "</li>"; }).join("") + u.decisoes.map(function (x) { return "<li>" + f(x.texto) + "</li>"; }).join("") + "</ul></details></div>";
}
}
return t + "</div>";
},
clique: function (n, o) {
if (n === "pisc-usar") { l.usarCandidato(o && o.getAttribute("data-i")); return true; }
if (n === "pisc-lancar") { l.relancar(null); return true; }
if (n === "pisc-um-clique") { l.umClique(); return true; }
if (n === "pisc-documentos") { l.documentos(); return true; }
if (n === "pisc-corrigir") { l.corrigir(o && o.getAttribute("data-i"), o && o.getAttribute("data-j")); return true; }
if (n === "pisc-memorial") { l.documento("memorial"); return true; }
if (n === "pisc-manual") { l.documento("manual"); return true; }
if (n === "pisc-planilha") { l.planilha(); return true; }
if (n === "pisc-pranchas") { l.pranchas(); return true; }
return false;
},
campo: function (n, o) {
var p = /^pisc:(.+)$/.exec(n); if (!p) return false;
var q = p[1].split("."), r = l.params;
for (var s = 0; s < q.length - 1; s++) { if (!r[q[s]] || typeof r[q[s]] !== "object") r[q[s]] = {}; r = r[q[s]]; }
var t = q[q.length - 1];
if (typeof o === "boolean") r[t] = o;
else if (/^(bocais|vento|altitude_m|tMediaAnual)$/.test(t)) { var u = e(o, null); if (u == null) delete r[t]; else r[t] = u; }
else r[t] = o;
l._salvarParams();
return true;
}
};
function m() {
var n = a.HidDocumentos;
if (n && n.gerar && !n.gerar._piscina) {
var o = n.gerar;
n.gerar = function () {
var u = o.apply(this, arguments);
try {
var v = l._rede(), w = b("HidPiscinaDoc");
if (u && u.ok && v && w) {
var x = w.secoes(v, l._info());
if (x.memorial && u.memorial && u.memorial.html) u.memorial.html = u.memorial.html.replace(/<\/body>/i, x.memorial + "</body>");
if (x.manual && u.manual && u.manual.html) u.manual.html = u.manual.html.replace(/<\/body>/i, x.manual + "</body>");
u.piscina = { ok: x.ok };
}
} catch (y) { if (u && u.avisos) u.avisos.push("piscina: " + (y && y.message ? y.message : y)); }
return u;
};
n.gerar._piscina = true;
}
var p = a.HidPranchas;
function q(u, v, w) {
try {
var x = l._rede(), y = b("HidPiscinaDoc");
if (u && u.ok && u.folhas && x && y && v && v.estado) {
var z = w || {}, A = y.pranchas(v.estado, x, { obra: z.obra, responsavel: z.responsavel, registro: z.registro, empresa: z.empresa, logo: z.logo, avaliarFam: v.avaliarFam, revisao: u.revisao, formato: u.folhas[0] && u.folhas[0].formato });
if (A.ok) { u.folhas = u.folhas.concat(A.folhas); u.avisos = d(u.avisos).concat(A.avisos); if (d(A.confirmar).length) u.confirmar = d(u.confirmar).concat(A.confirmar); }
}
} catch (B) { if (u && u.avisos) u.avisos.push("piscina: " + (B && B.message ? B.message : B)); }
return u;
}
if (p && p.listaConfirmar && !p.listaConfirmar._piscina) {
var r = p.listaConfirmar;
p.listaConfirmar = function () { var u = r.apply(this, arguments), v = b("HidPiscinaDoc"), w = null; try { w = l._rede(); } catch (x) { w = null; } return w && v && v.confirmar ? d(u).concat(v.confirmar(w)) : u; };
p.listaConfirmar._piscina = true;
}
if (p && p.gerar && !p.gerar._piscina) {
var s = p.gerar;
p.gerar = function (u, v, w) { return q(s.apply(this, arguments), v, w); };
p.gerar._piscina = true;
}
if (p && p.gerarPassos && !p.gerarPassos._piscina) {
var t = p.gerarPassos;
p.gerarPassos = function (u, v, w) { return t.apply(this, arguments).then(function (x) { return q(x, v, w); }); };
p.gerarPassos._piscina = true;
}
}
m();
l._ganchos = m;
a.HidPiscinaUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
