/*RA:4de8169ae0f0c15dab86868612caadca:1bc905e093b394206a7802a29c644d5c*/
(function (a) {
"use strict";
var b = "pacote-orcamento";
var c = ["clientes", "obras"];
var d = "importar";
var e = "orcapro:pacote-pendente";
var f = "pacotes_importados";
function g(j) { return (typeof Util !== "undefined" && Util.esc) ? Util.esc(j) : String(j == null ? "" : j); }
function h(j) { return (typeof Util !== "undefined" && Util.arr) ? Util.arr(j) : (Array.isArray(j) ? j : []); }
var i = {
TIPO: b,
PARAM: d,
ENT_PERMITIDAS: c,
ehPacote: function (j) { return !!(j && typeof j === "object" && j.tipo === b); },
ehModelo: function (j) {
return !!(j && typeof j === "object" && typeof PropTpl !== "undefined" && j.marca === PropTpl.MARCA_ARQUIVO);
},
importarModelo: function (j) {
if (typeof PropTpl === "undefined" || typeof Gestao === "undefined" || !Gestao._propModConfirmarImport) {
UI.toast("Modelos de proposta não estão disponíveis nesta conta.", "erro"); return false;
}
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("modelos")) {
UI.toast("Você não tem acesso a Modelos de proposta.", "erro"); return false;
}
var k = PropTpl.doArquivo(j);
if (!k.ok) { UI.toast(k.erro, "erro"); return false; }
Gestao._propModConfirmarImport(k);
return true;
},
validar: function (j) {
var k = [];
if (!j || typeof j !== "object") return { ok: false, erros: ["O arquivo não é um JSON de objeto."] };
if (j.tipo !== b) k.push('O campo "tipo" tem de ser "' + b + '".');
var l = h(j.orcamentos);
if (!l.length) k.push("O pacote não traz nenhum orçamento.");
var m = {};
l.forEach(function (o, p) {
var q = "Orçamento " + (p + 1) + ": ";
if (!o || typeof o !== "object") { k.push(q + "inválido."); return; }
if (!o.id) k.push(q + "sem id.");
else if (m[o.id]) k.push(q + "id repetido (" + o.id + ").");
m[o.id] = 1;
if (!Util.naoVazio(o.nome)) k.push(q + "sem nome.");
if (!h(o.etapas).length) k.push(q + "sem etapas.");
h(o.etapas).forEach(function (r, s) {
if (!r || !r.id) { k.push(q + "etapa " + (s + 1) + " sem id."); return; }
h(r.itens).forEach(function (t, u) {
var v = q + "item " + (s + 1) + "." + (u + 1) + " ";
if (!t || !t.id) { k.push(v + "sem id."); return; }
if (!Util.naoVazio(t.descricao)) k.push(v + "sem descrição.");
if (!(Util.num(t.quantidade) > 0) && !t.qtdPendente) k.push(v + "sem quantidade.");
if (!(Util.num(t.custoUnitario) > 0)) k.push(v + "sem preço (zero não é preço).");
});
});
});
var n = (j.gestao && typeof j.gestao === "object") ? j.gestao : {};
Object.keys(n).forEach(function (o) {
if (c.indexOf(o) < 0) {
k.push('A entidade "' + o + '" não entra por pacote (só ' + c.join(" e ") + ").");
return;
}
h(n[o]).forEach(function (p, q) {
if (!p || typeof p !== "object" || !p.id) k.push(o + " " + (q + 1) + ": sem id.");
else if (!Util.naoVazio(p.nome)) k.push(o + " " + (q + 1) + ": sem nome.");
});
});
return { ok: !k.length, erros: k };
},
resumo: function (j) {
var k = { orcamentos: [], clientes: [], obras: [] };
h(j && j.orcamentos).forEach(function (l) {
var m = null;
try { m = Orcamento.totais(l).precoVenda; } catch (n) {}
k.orcamentos.push({ id: l.id, nome: l.nome || "", numero: l.numero || "", cliente: (l.cliente && l.cliente.nome) || "", total: m });
});
c.forEach(function (l) {
h(j && j.gestao && j.gestao[l]).forEach(function (m) { k[l].push({ id: m.id, nome: m.nome || "" }); });
});
return k;
},
_dataHoraBr: function (j) {
var k = new Date(j || Date.now());
if (isNaN(k.getTime())) k = new Date();
var l = function (m) { return (m < 10 ? "0" : "") + m; };
return l(k.getDate()) + "/" + l(k.getMonth() + 1) + " " + l(k.getHours()) + ":" + l(k.getMinutes());
},
editadoLocal: function (j, k) {
var l = [];
var m = function (q, r) {
return !!((typeof Licitacao !== "undefined" && Licitacao.ehEtapaIdentificados && Licitacao.ehEtapaIdentificados(q)) || (r && r.identificadoEdital));
};
if (j.importadoEm && String(j.atualizadoEm || "") > String(j.importadoEm)) {
l.push("alterado depois da importação de " + this._dataHoraBr(j.importadoEm));
}
var n = Object.create(null);
h(k && k.etapas).forEach(function (q) { h(q && q.itens).forEach(function (r) { if (r && r.id != null) n[String(r.id)] = r; }); });
var o = 0, p = 0;
h(j && j.etapas).forEach(function (q) {
h(q && q.itens).forEach(function (r) {
if (!r || r.id == null || m(q, r)) return;
var s = n[String(r.id)];
if (!s) { p++; return; }
if (Math.abs(Util.num(r.custoUnitario) - Util.num(s.custoUnitario)) > 0.005 || Math.abs(Util.num(r.quantidade) - Util.num(s.quantidade)) > 1e-9) o++;
});
});
if (o) l.push(o + " item(ns) com preço ou quantidade diferente do pacote");
if (p) l.push(p + " item(ns) que o pacote não tem");
return { editado: l.length > 0, motivos: l };
},
conflitos: function (j) {
var k = this, l = [], m;
try { m = Auth.empresaId(); } catch (o) { return l; }
var n = Object.create(null);
try { Store.listarOrcamentos(m).forEach(function (o) { if (o && o.id) n[o.id] = o; }); } catch (o) {}
h(j && j.orcamentos).forEach(function (o) {
var p = o && n[o.id];
if (!p) return;
var q = k.editadoLocal(p, o);
if (q.editado) l.push({ id: o.id, nome: p.nome || o.nome || "", numero: p.numero || "", motivos: q.motivos, atualizadoEm: p.atualizadoEm || "", importadoEm: p.importadoEm || "" });
});
return l;
},
copiaAntesDaReimportacao: function (j, k) {
var l = Util.clone(j), m = this._dataHoraBr(k);
l.id = Util.uid("orc");
l.nome = String(j.nome || "Orçamento") + " (antes da reimportação " + m + ")";
if (j.numero) l.numero = String(j.numero) + "-ANTES-" + m.replace(/[^0-9]/g, "");
l.copiaDe = j.id; l.copiaMotivo = "reimportacao-pacote";
l.criadoEm = k; l.atualizadoEm = k;
delete l.importadoEm;
return l;
},
aplicar: function (j, k, l) {
var m = this.validar(j);
if (!m.ok) return { ok: false, erros: m.erros };
var n = this, o = Auth.empresaId();
l = l || {};
var p = l.agora || Util.agoraISO();
var q = { ok: true, nOrc: 0, orcMantidos: 0, orcIds: [], gestao: {}, copias: [], mantidosPorEscolha: 0 };
var r = Object.create(null), s = Object.create(null);
try { Store.listarOrcamentos(o).forEach(function (x) { if (x && x.id) { r[x.id] = String(x.atualizadoEm || ""); s[x.id] = x; } }); } catch (x) {}
var t = [], u = [];
h(j.orcamentos).forEach(function (x) {
var y = Util.clone(x);
if (y.schemaVersao == null) y.schemaVersao = CONFIG.schemaVersao;
if (!y.criadoEm) y.criadoEm = Util.agoraISO();
if (!y.atualizadoEm) y.atualizadoEm = y.criadoEm;
q.orcIds.push(y.id);
var z = s[y.id];
if (z) {
var A = n.editadoLocal(z, x);
if (A.editado) {
var B = (l.escolhas && l.escolhas[y.id]) || "substituir";
if (B === "manter") { q.orcMantidos++; q.mantidosPorEscolha++; return; }
u.push({ origem: z, copia: n.copiaAntesDaReimportacao(z, p), novoId: y.id });
y.atualizadoEm = (String(p) > String(z.atualizadoEm || "")) ? p : Util.agoraISO();
} else if (r[y.id] >= String(y.atualizadoEm)) { q.orcMantidos++; return; }
}
y.importadoEm = p;
var C = !!(j.certamepro && typeof Licitacao !== "undefined" && Licitacao.aplicarPacote
&& (h(j.orcamentos).length === 1 || String(y.numero || "") === String(j.certamepro.certame || "")));
try { Orcamento.garantirConfig(y); Orcamento.garantirComercial(y, { certame: C }); } catch (F) {}
try {
if (j.certamepro && typeof Licitacao !== "undefined" && Licitacao.aplicarPacote) {
var D = h(j.orcamentos).length;
if (D === 1 || String(y.numero || "") === String(j.certamepro.certame || "")) {
var E = Licitacao.aplicarPacote(y, j.certamepro);
if (E) {
q.licitacao = (q.licitacao || 0) + 1;
if (E.basesExigidas && E.basesExigidas.length) q.basesExigidas = (q.basesExigidas || 0) + E.basesExigidas.length;
if (E.itensIdentificados && E.itensIdentificados.novos) q.identificados = (q.identificados || 0) + E.itensIdentificados.novos;
}
}
}
} catch (F) {}
t.push(y);
});
try { Store.desenterrar(o, "orcamentos", t.map(function (x) { return x.id; })); } catch (x) {}
var v = Object.create(null);
u.forEach(function (x) {
var y = null;
try { y = Store.salvarOrcamento(o, x.copia, true); } catch (z) { y = null; }
if (y) q.copias.push({ id: x.copia.id, nome: x.copia.nome, deId: x.origem.id });
else { v[x.novoId] = 1; q.copiaFalhou = (q.copiaFalhou || 0) + 1; }
});
t = t.filter(function (x) { if (v[x.id]) { q.orcMantidos++; return false; } return true; });
q.salvos = [];
t.forEach(function (x) {
if (Store.salvarOrcamento(o, x, true)) { q.nOrc++; q.salvos.push(x.id); return; }
if (Store.ultimaRecusa && Store.ultimaRecusa.tipo === "corrompido") q.orcIlegivel = (q.orcIlegivel || 0) + 1;
});
c.forEach(function (x) {
var y = h(j.gestao && j.gestao[x]);
if (!y.length) return;
var z = Object.create(null);
try { Store.listar(o, x).forEach(function (D) { if (D && D.id != null) z[String(D.id)] = String(D.atualizadoEm || ""); }); } catch (D) {}
var A = [], B = 0;
y.forEach(function (D) {
var E = Util.clone(D);
if (!E.atualizadoEm) E.atualizadoEm = Util.agoraISO();
if (!E.criadoEm) E.criadoEm = E.atualizadoEm;
if (z[String(E.id)] != null && z[String(E.id)] >= String(E.atualizadoEm)) { B++; return; }
z[String(E.id)] = String(E.atualizadoEm);
A.push(E);
});
try { Store.desenterrar(o, x, A.map(function (D) { return D.id; })); } catch (D) {}
var C = A.length ? Store.salvarVarios(o, x, A, true) : 0;
q.gestao[x] = { novos: C, mantidos: B };
});
try {
var w = Auth.usuario() || {};
Store.salvar(o, f, {
id: Util.uid("pkg"), quando: Util.agoraISO(), origem: String(k || "arquivo"),
usuario: w.email || w.login || "", geradoPor: j.geradoPor || "", exportadoEm: j.exportadoEm || "",
orcIds: q.orcIds.slice(), nOrc: q.nOrc, orcMantidos: q.orcMantidos, gestao: q.gestao
});
} catch (x) {}
return q;
},
mensagem: function (j) {
if (!j || !j.ok) return "Pacote não importado.";
var k = [j.nOrc + " orçamento(s) importado(s)"];
if (j.licitacao) k.push("modo licitação ligado (itens do órgão travados; avisos de preço e teto ativos)");
if (j.identificados) k.push(j.identificados + " item(ns) identificado(s) no edital fora da planilha do órgão, na etapa opcional “Itens identificados no edital” (sem preço: a compor; fora do total da proposta)");
if (j.basesExigidas) k.push(j.basesExigidas + " base(s) de preço exigida(s) pelo edital — confira o painel \"Bases exigidas pelo edital\" antes de rodar o Orçamentista");
if (j.copias && j.copias.length) k.push("o orçamento anterior ficou guardado como cópia: " + j.copias.map(function (m) { return "“" + m.nome + "”"; }).join(", "));
if (j.copiaFalhou) k.push(j.copiaFalhou + " NÃO foi substituído(s): não consegui gravar a cópia do atual, e nada se apaga sem cópia");
if (j.mantidosPorEscolha) k.push(j.mantidosPorEscolha + " mantido(s) como estava(m) aqui, por escolha sua (o pacote ficou de fora)");
var l = j.orcMantidos - (j.mantidosPorEscolha || 0) - (j.copiaFalhou || 0);
if (l > 0) k.push(l + " já estava(m) mais novo(s) aqui e foi(ram) mantido(s)");
if (j.orcIlegivel) k.push(j.orcIlegivel + " NÃO entrou(aram): a lista de orçamentos deste aparelho está ilegível (arquivo corrompido) — veja o aviso na lista de orçamentos");
c.forEach(function (m) {
var n = j.gestao[m]; if (!n) return;
k.push(m + ": " + n.novos + " novo(s)/atualizado(s)" + (n.mantidos ? ", " + n.mantidos + " mantido(s)" : ""));
});
return k.join(" · ") + ".";
},
confirmarEAplicar: function (j, k, l) {
var m = this;
var n = this.validar(j);
if (!n.ok) {
UI.modal("Pacote de orçamento inválido",
'<p>O arquivo não pôde ser importado:</p><ul style="font-size:13px">' + n.erros.slice(0, 12).map(function (u) { return "<li>" + g(u) + "</li>"; }).join("") +
(n.erros.length > 12 ? "<li>… e mais " + (n.erros.length - 12) + "</li>" : "") + "</ul>",
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
if (l) l({ ok: false, erros: n.erros });
return;
}
var o = this.resumo(j);
var p = function (u) { return (u == null) ? "—" : Util.fmtMoeda(u); };
var q = '<p>Este pacote traz:</p><ul style="font-size:13px">' +
o.orcamentos.map(function (u) {
return "<li><b>" + g(u.nome) + "</b>" + (u.numero ? " · " + g(u.numero) : "") + (u.cliente ? " · cliente " + g(u.cliente) : "") + " · <b>" + p(u.total) + "</b></li>";
}).join("") +
(o.clientes.length ? "<li>Cliente(s): " + o.clientes.map(function (u) { return g(u.nome); }).join(", ") + "</li>" : "") +
(o.obras.length ? "<li>Obra(s): " + o.obras.map(function (u) { return g(u.nome); }).join(", ") + "</li>" : "") +
"</ul>" +
'<p class="muted" style="font-size:12.5px">Importar <b>mescla</b> com o que já existe nesta conta — nada é apagado. ' +
"Se um registro já estiver mais novo aqui, ele é mantido e o do arquivo fica de fora." +
(k ? "<br>Origem: <span class=\"mono\" style=\"font-size:11px\">" + g(k) + "</span>" : "") + "</p>";
var r = [];
try { r = this.conflitos(j); } catch (u) { r = []; }
var s = this._dataHoraBr(Util.agoraISO());
r.forEach(function (u, v) {
q += '<div class="pkg-reimp" data-pkg-reimp="' + g(u.id) + '" style="margin-top:10px;padding:8px 10px;border:1px solid var(--linha);border-radius:8px">' +
'<p style="margin:0 0 6px;font-size:13px"><b>Este certame já está nesta conta</b> (' + g(u.nome) + (u.numero ? " · " + g(u.numero) : "") + ') e o orçamento foi <b>editado depois da importação anterior</b>: ' + g(u.motivos.join("; ")) + '.</p>' +
'<label style="display:block;font-size:13px;margin:3px 0"><input type="radio" name="pkg-reimp-' + v + '" value="substituir" checked> ' +
'<b>Substituir</b> pelo pacote — o atual vai para uma cópia “' + g(u.nome) + ' (antes da reimportação ' + g(s) + ')”</label>' +
'<label style="display:block;font-size:13px;margin:3px 0"><input type="radio" name="pkg-reimp-' + v + '" value="manter"> ' +
'<b>Manter o atual</b> — o pacote deste certame fica de fora</label></div>';
});
var t = function () {
var u = {};
r.forEach(function (v, w) {
try {
var x = document.querySelector('input[name="pkg-reimp-' + w + '"]:checked');
u[v.id] = (x && x.value === "manter") ? "manter" : "substituir";
} catch (y) { u[v.id] = "substituir"; }
});
return u;
};
UI.modal("Importar orçamento pronto", q, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); if (l) l({ ok: false, cancelado: true }); } },
{ texto: "Importar", classe: "primary", onClick: function () {
var u = m.aplicar(j, k, { escolhas: t() });
UI.fecharModal();
UI.toast(m.mensagem(u), u.ok && !u.orcIlegivel ? "ok" : "erro", u.orcIlegivel ? 12000 : undefined);
if (u.ok && typeof App !== "undefined") {
try {
if (App.irPara && App.irPara("orcamentos") === false) return;
if (u.orcIds.length === 1 && App.abrirOrcamento) App.abrirOrcamento(u.orcIds[0]);
else { App.tela = "lista"; App.render(); }
} catch (v) {}
try {
if (u.orcIds.length === 1 && (u.salvos || []).indexOf(u.orcIds[0]) >= 0 && App.licitacaoAutomaticaSePedido) App.licitacaoAutomaticaSePedido(u.orcIds[0]);
} catch (v) { try { UI.toast("O orçamento automático não rodou: " + (v && v.message ? v.message : v) + ". O orçamento foi importado; use o botão “Orçar sozinho”.", "erro", 12000); } catch (w) {} }
}
if (l) l(u);
} }
]);
},
importarDeUrl: function (j, k) {
if (!/^(https?:)?\/\/|^[./]|^[\w-]/.test(String(j || ""))) { k(new Error("URL inválida.")); return; }
try {
if (/\/pacote-orcapro\.json(\?|$)/.test(String(j))) j = String(j) + (String(j).indexOf("?") >= 0 ? "&" : "?") + "duas_versoes=1";
fetch(j, { cache: "no-store" })
.then(function (l) { if (!l.ok) throw new Error("HTTP " + l.status); return l.json(); })
.then(function (l) { k(null, l); })
.catch(function (l) { k(l); });
} catch (l) { k(l); }
},
_abaId: "a" + Math.random().toString(36).slice(2) + Date.now().toString(36),
_canal: null,
_iniciarCanal: function () {
var j = this;
try { if (!window.name) window.name = "orcapro"; } catch (k) {}
if (this._canal || typeof BroadcastChannel === "undefined") return this._canal;
try { this._canal = new BroadcastChannel("orcapro-abas"); } catch (k) { return null; }
this._canal.onmessage = function (k) {
var l = (k && k.data) || {};
if (!l || l.de === j._abaId) return;
if (l.tipo === "quem") { try { j._canal.postMessage({ tipo: "estou", de: j._abaId, para: l.de, desde: j._desde }); } catch (m) {} return; }
if (l.tipo === "importar" && l.para === j._abaId && l.url) {
try { sessionStorage.setItem(e, String(l.url)); } catch (m) {}
try { j._canal.postMessage({ tipo: "recebi", de: j._abaId, para: l.de }); } catch (m) {}
j._piscarTitulo();
try { UI.toast("Pacote do CertamePRO recebido nesta janela do OrçaPRO (a aba nova foi fechada para não ficar duas abertas).", "ok", 9000); } catch (m) {}
j.processarParam(true);
}
};
return this._canal;
},
_desde: Date.now(),
_piscarTitulo: function () {
try {
var j = document.title, k = 0;
var l = setInterval(function () { k++; document.title = (k % 2 ? "● Pacote recebido — " : "") + j; if (k > 15) { clearInterval(l); document.title = j; } }, 700);
} catch (m) {}
},
_outraAba: function (j) {
var k = this._iniciarCanal(), l = this, m = null;
if (!k) { j(null); return; }
var n = function (o) { var p = (o && o.data) || {}; if (p.tipo === "estou" && p.para === l._abaId && !m) m = p.de; };
k.addEventListener("message", n);
try { k.postMessage({ tipo: "quem", de: this._abaId }); } catch (o) {}
setTimeout(function () { k.removeEventListener("message", n); j(m); }, 600);
},
processarParam: function (j) {
var k = this, l = "";
this._iniciarCanal();
if (!j) {
var m = "";
try { m = String(new URLSearchParams(location.search || "").get(d) || "").trim(); } catch (q) {}
if (m) {
this._outraAba(function (q) {
if (!q) { k.processarParam(true); return; }
var r = k._canal, s = false;
var t = function (u) { var v = (u && u.data) || {}; if (v.tipo === "recebi" && v.para === k._abaId) s = true; };
r.addEventListener("message", t);
try { r.postMessage({ tipo: "importar", de: k._abaId, para: q, url: m }); } catch (u) {}
setTimeout(function () {
r.removeEventListener("message", t);
if (!s) { k.processarParam(true); return; }
try {
document.body.innerHTML = '<div style="font:16px system-ui,sans-serif;max-width:560px;margin:80px auto;padding:24px;border:1px solid #ccc;border-radius:12px;text-align:center">' +
'<h2 style="margin-top:0">O OrçaPRO já estava aberto</h2><p>O pacote do CertamePRO foi enviado para a janela do OrçaPRO que já estava aberta ' +
'(o título dela está piscando). Esta aba vai fechar para não ficarem dois OrçaPRO abertos.</p>' +
'<button onclick="window.close()" style="font-size:15px;padding:8px 18px">Fechar esta aba</button></div>';
} catch (u) {}
setTimeout(function () { try { window.close(); } catch (u) {} }, 2500);
}, 1500);
});
return true;
}
this._outraAba(function (q) { if (q) { try { UI.toast("O OrçaPRO já está aberto em outra aba ou janela. Use só uma: duas abertas podem gravar uma por cima da outra.", "erro", 12000); } catch (r) {} } });
}
try {
var n = new URLSearchParams(location.search || "");
l = String(n.get(d) || "").trim();
if (l) {
try { sessionStorage.setItem(e, l); } catch (q) {}
n["delete"](d);
var o = n.toString();
try { history.replaceState(null, "", location.pathname + (o ? "?" + o : "") + (location.hash || "")); } catch (q) {}
}
} catch (q) {}
var p = null;
try { p = sessionStorage.getItem(e); } catch (q) {}
if (!p) return false;
this._aguardarSessao(function () {
UI.toast("Baixando o orçamento para importar…", "ok");
k.importarDeUrl(p, function (q, r) {
if (q) { UI.toast("Não consegui baixar o pacote (" + q.message + "). O link continua válido: abra-o de novo com internet.", "erro"); return; }
try { sessionStorage.removeItem(e); } catch (s) {}
if (k.ehModelo(r)) { k.importarModelo(r); return; }
k.confirmarEAplicar(r, p);
});
});
return true;
},
_aguardarSessao: function (j) {
var k = 0;
(function l() {
var m = false;
try { m = !!(typeof Auth !== "undefined" && Auth.usuario() && Auth.podeModulo("orcamentos")); } catch (n) {}
if (m) { j(); return; }
if (++k > 1200) return;
setTimeout(l, 500);
})();
}
};
a.Pacote = i;
})(typeof window !== "undefined" ? window : this);
