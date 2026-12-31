/*RA:f82b3eec4ff02595d8407eda1066ffc7:93a0a043a316f4a66e5b1eb30863c03c*/
(function (a) {
"use strict";
function b(g) { return String(g === null || g === undefined ? "" : g); }
function c(g) { return Object.prototype.toString.call(g) === "[object Array]" ? g : []; }
function d(g) { return (a.Util && Util.esc) ? Util.esc(g) : b(g).replace(/[&<>"']/g, function (h) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[h]; }); }
function e(g, h) { try { if (a.UI && UI.toast) UI.toast(g, h || "ok"); } catch (i) {} }
var f = {
ativa: function () { return !!(a.OrcGuia && OrcGuia.previa()); },
ctx: function (g, h) {
var i = h || {}, j = { bases: [], sinapi: {}, totais: {}, semPreco: [], semQtd: [], provisorio: 0, validar: { ok: false, faltando: [] } };
try { j.bases = (a.Bases && Bases.lista) ? Bases.lista() : []; } catch (k) {}
try { j.sinapi = { carregado: !!(a.Sinapi && Sinapi.carregado), uf: a.Sinapi ? Sinapi.uf : "", competencia: a.Sinapi ? Sinapi.competencia : "" }; } catch (k) {}
try { j.totais = i.totais || Orcamento.totais(g); } catch (k) {}
try { j.semPreco = i.semPreco || (Orcamento.itensSemPreco ? Orcamento.itensSemPreco(g) : []); } catch (k) {}
try { j.semQtd = i.semQtd || (Orcamento.itensSemQuantidade ? Orcamento.itensSemQuantidade(g) : []); } catch (k) {}
try { j.provisorio = i.provisorio != null ? i.provisorio : (Orcamento.itensPrecoProvisorio ? Orcamento.itensPrecoProvisorio(g).length : 0); } catch (k) {}
try { j.validar = Proposta.validar(g); } catch (k) {}
return j;
},
passos: function (g, h) {
if (typeof MorUI !== "undefined" && MorUI.ativo() && typeof MorRoteiro !== "undefined") { try { return MorRoteiro.passos(g, this.ctx(g, h)); } catch (i) { } }
return OrcGuia.passos(g, this.ctx(g, h));
},
roteiroHtml: function (g, h) {
try {
return Modulo.roteiro(this.passos(g, h), { id: "orcguia-roteiro", rotulo: "Roteiro do orçamento até a proposta" });
} catch (i) { return ""; }
},
acao: function (g, h, i) {
var j = (i && i.dataset) || {};
switch (h) {
case "orcguia-passo": this.passo(g, j.passo); break;
case "orcguia-ir": this.ir(g, j.alvo, { fechar: true }); break;
case "orcguia-cond-salvar": this.salvarCondicoes(g); break;
case "orcguia-dados": g.editarDadosOrc(); break;
case "orcguia-params": this.abrirParametros(g); break;
case "orcguia-interesse": this.escolherInteresse(g, j.id); break;
case "orcguia-liberar": try { var k = document.querySelector(".app"); if (k) k.classList.remove("menu-aberto"); } catch (l) {} this.abrirInteresse(g, { liberar: true }); break;
case "orcguia-bases": this.abrirBases(g, g.tela === "editor" ? g.orcAtual : null); break;
case "orcguia-base-instalar": this.instalarBase(g, j.cat, false); break;
case "orcguia-base-importar": try { UI.fecharModal(); } catch (l) {} g.abrirTabelas(); break;
case "orcguia-base-atualizar": this.instalarBase(g, j.cat, true); break;
default: break;
}
},
passo: function (g, h) {
var i = g.orcAtual; if (!i) return;
var j = this.passos(i).filter(function (m) { return m.id === h; })[0];
if (!j) return;
if (h === "tipo" || h === "parametros" || h === "etapas" || h === "conferencia") { MorUI.irPasso(g, h); return; }
if (h === "base") {
var k = j.pendencias.filter(function (m) { return m.instalar && m.item; })[0];
if (k && j.estado === "falta") this.abrirBases(g, i, { foco: k.item.catId, instalarAuto: k.item.catId });
else this.abrirBases(g, i);
return;
}
if (h === "itens") {
var l = (j.pendencias[0] && j.pendencias[0].alvo) || "itens";
this.ir(g, l === "itens" && j.estado === "ok" ? "planilha" : l); return;
}
if (h === "bdi") { this.ir(g, (j.pendencias[0] && j.pendencias[0].alvo) || "bdi"); return; }
if (h === "proposta") { g.gerarProposta(); return; }
},
ir: function (g, h, i) {
var j = this, k = g.orcAtual; if (!k) return;
if (i && i.fechar) { try { UI.fecharModal(); } catch (m) {} }
var l = function (m) { if (g.aba !== m) { g.aba = m; } g.render(); };
switch (h) {
case "base": this.abrirBases(g, k); break;
case "itens":
if (!(a.Orcamento && Orcamento.totais(k).qtdItens > 0)) { l("planilha"); try { g.abrirEscopo(); } catch (m) {} }
else l("planilha");
break;
case "planilha": case "escopo": l("planilha"); break;
case "tipo": case "parametros": case "etapas": case "conferencia": if (typeof MorUI !== "undefined") MorUI.irPasso(g, h); break;
case "preco": case "quantidade": this.irItemPendente(g, k, h); break;
case "cliente": case "condicoes": case "bdi":
l("bdi");
this.focar(h === "cliente" ? "og-cliente" : (h === "condicoes" ? "og-pagamento" : "og-cond"));
break;
default: break;
}
},
irItemPendente: function (g, h, i) {
var j = i === "quantidade" ? "quantidade" : "custoUnitario", k = null;
c(h.etapas).forEach(function (l) {
if (k) return;
c(l.itens).forEach(function (m) {
if (k) return;
var n = i === "quantidade" ? (m.qtdPendente || !(Number(m.quantidade) > 0)) : !(Number(m.custoUnitario) > 0);
if (n) k = { e: l, it: m };
});
});
if (g.aba !== "planilha") g.aba = "planilha";
if (k) { try { g.expandirEtapa(k.e.id, k.it.subEtapaId); } catch (l) {} }
g.render();
if (!k) return;
setTimeout(function () {
var l = document.querySelector('input[data-edit="' + j + '"][data-eta="' + k.e.id + '"][data-itm="' + k.it.id + '"]');
if (l) { try { l.scrollIntoView({ block: "center" }); l.focus(); } catch (m) {} }
else e("O item " + (k.it.codigo || "") + " está numa etapa recolhida ou fora do filtro. Abra a etapa para editar.", "erro");
}, 30);
},
DESCRICAO: {
SINAPI: "Preços e composições de obras da Caixa, por estado. A mão de obra leva a contribuição previdenciária sobre a folha.",
SINAPI_DES: "A mesma tabela, com a mão de obra sem essa contribuição. Use quando o edital ou o contrato pedir preço desonerado."
},
linhasBases: function (g, h) {
var i = [], j = a.BaseExigida, k = g ? OrcGuia.usoDeBases(g) : {}, l = [];
try { i = Bases.lista(); } catch (p) {}
var m = String((g && g.uf) || h || (a.Sinapi && Sinapi.uf) || "").toUpperCase();
["SINAPI", "SINAPI_DES"].forEach(function (p) {
var q = { catId: p, base: "SINAPI", uf: m, competencia: "", regime: p === "SINAPI" ? "onerado" : "desonerado" };
var r = j.situacao([q], i)[0] || { estado: "ausente", instalada: null };
l.push({ cat: p, item: q, titulo: "SINAPI", sub: p === "SINAPI" ? "não desonerada" : "desonerada", desc: f.DESCRICAO[p],
estado: r.estado, instalada: r.instalada, exigida: k[p] > 0, uf: m });
});
var n = { SINAPI: 1, SINAPI_DES: 1, PROPRIA: 1 };
i.forEach(function (p) {
var q = String(p.fonte || "").toUpperCase();
if (n[q]) return; n[q] = 1;
var r = { catId: q, base: p.label || q, uf: p.uf || "", competencia: "", regime: "" };
l.push({ cat: q, item: r, titulo: p.label || q, sub: "", desc: "Tabela de preço instalada nesta conta. Atualiza sozinha uma vez por dia.", estado: "instalada", instalada: p, exigida: k[q] > 0, uf: p.uf || "" });
});
Object.keys(k).forEach(function (p) {
if (n[p]) return; n[p] = 1;
var q = { catId: p, base: p, uf: "", competencia: "", regime: "" };
var r = j.situacao([q], i)[0] || { estado: "ausente" };
l.push({ cat: p, item: q, titulo: p, sub: "", desc: r.estado === "assinatura" ? "Base de assinatura do órgão: a RA não a distribui. Importe o arquivo da sua empresa em Todas as tabelas de preço." : "Base usada por itens deste orçamento e ainda não instalada.",
estado: r.estado, instalada: null, exigida: true, uf: "" });
var s = l[l.length - 1];
if (r.estado === "ausente" && !OrcGuia.temFonte(p)) {
s.estado = "semfonte";
s.desc = "A RA não tem esta tabela. Se você tem a planilha do órgão, importe em Todas as tabelas de preço; sem ela, confira o preço dos itens.";
}
});
var o = g ? OrcGuia.cobertasPeloEdital(g) : {};
Object.keys(o).forEach(function (p) {
if (n[p]) return; n[p] = 1;
l.push({ cat: p, item: { catId: p, base: p, uf: "", competencia: "", regime: "" }, titulo: p, sub: "", estado: "edital", instalada: null, exigida: false, uf: "",
desc: (o[p] === 1 ? "1 item deste orçamento já traz" : o[p] + " itens deste orçamento já trazem") + " a composição publicada no edital. Não é preciso instalar a tabela." });
});
return l;
},
_compTxt: function (g) {
if (!g) return "";
var h = g.competencia;
try { if (a.BasesCat && BasesCat.fmtVersao) return BasesCat.fmtVersao(h) || b(h); } catch (i) {}
return b(h);
},
_htmlBases: function (g) {
var h = this._bs, i = this, j = h.ocupado || {};
var k = h.linhas = this.linhasBases(g, h.ufSel);
var l = 0; try { (Bases.lista() || []).forEach(function (s) { if (String(s.fonte).toUpperCase() === "PROPRIA") l = s.total || 0; }); } catch (s) {}
var m = k[0] ? k[0].uf : "";
var n;
if (g) {
var o = g.competenciaSinapi ? (a.BaseExigida ? (BaseExigida.fmtComp(BaseExigida.comp(g.competenciaSinapi)) || g.competenciaSinapi) : g.competenciaSinapi) : "";
n = '<p class="obs-uf">Estado do orçamento: <b>' + d(m || "não informado") + "</b>" + (o ? ", competência declarada <b>" + d(o) + "</b>" : "") + ".</p>";
} else {
var p = []; try { (a.App._estados || []).forEach(function (s) { var t = String(s.uf).toUpperCase(); if (t && p.indexOf(t) < 0) p.push(t); }); } catch (s) {}
p.sort();
n = '<div class="field obs-uf-campo"><label for="obs-uf">Estado</label><select id="obs-uf">' + p.map(function (s) { return '<option value="' + s + '"' + (s === m ? " selected" : "") + ">" + s + "</option>"; }).join("") + "</select></div>";
}
var q = h.recado ? '<div class="mod-aviso mod-aviso-' + (h.recado.tom || "info") + '" role="status"><div class="mod-aviso-txt"><span>' + d(h.recado.texto) + "</span></div></div>" : "";
var r = '<p class="obs-intro">Os preços do orçamento vêm destas tabelas. Instale a que você vai usar; o programa a mantém atualizada.</p>' + n + q;
r += '<ul class="obs-lista">' + k.map(function (s) {
var t = s.instalada, u = i._compTxt(t), v, w = "", x;
var y = !!j[s.cat];
if (s.estado === "instalada") { v = Modulo.pilula("Instalada", "ok"); x = (t && t.uf ? d(t.uf) + ", " : "") + "competência " + d(u || "—"); }
else if (s.estado === "edital") { v = Modulo.pilula("Do edital", "ok"); x = ""; }
else if (s.estado === "semfonte") { v = Modulo.pilula("Importar", "alerta"); x = ""; }
else if (s.estado === "assinatura") { v = Modulo.pilula("Assinatura", "info"); x = "Importe o arquivo do órgão"; }
else {
v = Modulo.pilula(s.exigida ? "Falta" : "Não instalada", s.exigida ? "alerta" : "neutro");
x = t && t.uf && s.uf && String(t.uf).toUpperCase() !== s.uf ? "Carregada agora: " + d(t.uf) + ", " + d(u || "—") + ". Falta " + d(s.uf) + "." : (s.uf ? "Estado " + d(s.uf) : "");
}
if (y) w = '<span class="obs-pontos" aria-hidden="true"><i></i><i></i><i></i></span><span class="obs-andamento" role="status">Baixando e conferindo</span>';
else if (s.estado === "ausente") w = '<button type="button" class="btn ' + (s.exigida ? "primary" : "") + '" data-acao="orcguia-base-instalar" data-cat="' + d(s.cat) + '">Instalar</button>';
else if (s.estado === "semfonte" || (s.estado === "assinatura" && s.exigida)) w = '<button type="button" class="btn" data-acao="orcguia-base-importar">Importar arquivo</button>';
else if (s.estado === "instalada") w = '<button type="button" class="btn ghost" data-acao="orcguia-base-atualizar" data-cat="' + d(s.cat) + '" title="Baixa a competência mais recente desta base">Atualizar</button>';
return '<li class="obs-linha' + (h.foco === s.cat ? " obs-foco" : "") + '" data-base="' + d(s.cat) + '">' +
'<div class="obs-nome"><b>' + d(s.titulo) + "</b>" + (s.sub ? '<span class="obs-sub">' + d(s.sub) + "</span>" : "") + v + "</div>" +
'<p class="obs-desc">' + d(s.desc) + "</p>" + '<p class="obs-meta">' + x + "</p>" +
'<div class="obs-acao">' + w + "</div></li>";
}).join("") +
'<li class="obs-linha" data-base="PROPRIA"><div class="obs-nome"><b>Composições próprias</b>' + Modulo.pilula(l ? l + (l === 1 ? " item" : " itens") : "Nenhuma", l ? "ok" : "neutro") + "</div>" +
'<p class="obs-desc">Composições que você mesmo criou, a partir dos insumos das bases. Valem só nesta conta.</p><p class="obs-meta"></p>' +
'<div class="obs-acao"><button type="button" class="btn ghost" data-acao="criar-composicao">Criar composição</button></div></li></ul>';
return r;
},
_pintarBases: function () {
var g = this._bs, h = document.getElementById("obs-corpo");
if (!g || !h) return;
h.innerHTML = this._htmlBases(g.orc);
this._ligarBases();
},
_ligarBases: function () {
var g = this, h = document.getElementById("obs-uf");
if (h) h.onchange = function () { g._bs.ufSel = h.value; g._pintarBases(); };
var i = this._bs && this._bs.foco;
if (i && !this._bs.focoFeito) {
this._bs.focoFeito = true;
var j = document.querySelector('.obs-linha[data-base="' + i + '"]');
if (j) { try { j.scrollIntoView({ block: "center" }); var k = j.querySelector("button"); if (k) k.focus(); } catch (l) {} }
}
},
abrirBases: function (g, h, i) {
i = i || {};
this._bs = { orc: h || null, ocupado: {}, foco: i.foco || "", focoFeito: false, ufSel: "", recado: null, linhas: [] };
var j = UI.modal("Bases e composições",
'<div id="obs-corpo" class="obs">' + this._htmlBases(h || null) + "</div>",
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); if (g.render && g.tela === "editor") g.render(); } },
{ texto: "Todas as tabelas de preço", classe: "", onClick: function () { UI.fecharModal(); g.abrirTabelas(); } }]);
var k = j && j.querySelector(".modal"); if (k) k.style.maxWidth = "780px";
this._ligarBases();
if (i.instalarAuto) this.instalarBase(g, i.instalarAuto, false);
},
alvoAtualizarSinapi: function (g, h, i, j) {
var k = function (q) { var r = a.BaseExigida; return (r && r.comp) ? (r.comp(q) || "") : String(q || ""); };
var l = null, m = "";
if (g && k(g.competencia)) { l = k(g.competencia); m = "a do edital"; }
else if (h && k(h.competenciaSinapi)) { l = k(h.competenciaSinapi); m = "a declarada no orçamento"; }
else if (k(i)) { l = k(i); m = "a mais recente do servidor"; }
if (!l) return { erro: "o servidor não informou a competência mais recente da SINAPI" };
var n = String((j && j.uf) || "").toUpperCase(), o = String((g && g.uf) || n).toUpperCase();
var p = !!(n && n === o && k(j && j.competencia) === l);
return { competencia: l, motivo: m, jaEsta: p };
},
instalarBase: function (g, h, i) {
var j = this, k = this._bs; if (!k) return;
h = String(h || "").toUpperCase();
var l = (k.linhas || []).filter(function (t) { return t.cat === h; })[0];
if (!l) return;
if (g._podeBases && !g._podeBases()) { g._recusaBases("Instalar uma tabela de preço"); return; }
if (k.ocupado[h]) return;
var m = a.BaseExigida, n = {}, o; for (o in l.item) n[o] = l.item[o];
var p = function () { try { return Bases.lista(); } catch (t) { return []; } };
k.ocupado[h] = true; k.recado = null; k.foco = h; this._pintarBases();
var q = function (t, u) {
k.ocupado[h] = false; k.recado = { tom: t, texto: u };
if (document.getElementById("obs-corpo")) j._pintarBases();
e(u, t === "erro" ? "erro" : "ok");
if (t !== "erro" && g.render && g.tela === "editor") { try { (g.renderFundo || g.render).call(g); } catch (v) {} }
};
var r = (n.catId === "SINAPI_DES" ? "SINAPI desonerada" : (l.titulo || n.catId)) + (n.uf ? " " + n.uf : "");
if (i && n.catId === "SINAPI" && a.Atualizacao && Atualizacao.statusServidor) {
var s = a.Sinapi || {};
return Atualizacao.statusServidor().then(function (t) {
var u = f.alvoAtualizarSinapi(n, k.orc, t && t.sinapi && t.sinapi.competencia, { uf: s.uf, competencia: s.competencia });
if (u.erro) throw new Error(u.erro);
if (u.jaEsta) return u;
var v = {}, w; for (w in n) v[w] = n[w];
v.competencia = u.competencia;
return m.instaladorPadrao({ exata: true })(v).then(function () { return u; });
}).then(function (t) {
var u = BaseExigida.fmtComp(t.competencia);
q("ok", t.jaEsta ? r + " já está em " + u + " (" + t.motivo + ")." : r + " atualizada para " + u + " (" + t.motivo + ").");
}, function (t) { q("erro", "Não consegui atualizar " + r + ": " + b(t && t.message ? t.message : t) + ". A base atual foi mantida."); });
}
if (i) {
return m.instaladorPadrao()(n).then(function () { q("ok", r + " atualizada."); }, function (t) { q("erro", "Não consegui atualizar " + r + ": " + b(t && t.message ? t.message : t) + ". A base atual foi mantida."); });
}
return m.garantir([n], { instalar: m.instaladorPadrao(), instaladas: p }).then(function (t) {
if (t.ok) { var u = (t.avisos && t.avisos[0]) || ""; q(u ? "info" : "ok", r + " instalada." + (u ? " " + u : "")); return; }
var v = (t.falhou[0] || t.precisaImportar[0] || {}).motivo || ("Não consegui instalar " + r + ".");
q("erro", v);
}, function (t) { q("erro", "Não consegui instalar " + r + ": " + b(t && t.message ? t.message : t)); });
},
ROTULO_ALVO: { cliente: "Informar o cliente", condicoes: "Definir o pagamento", preco: "Informar o preço", quantidade: "Calcular a quantidade", itens: "Montar os itens", escopo: "Ver as etapas", base: "Abrir as bases" },
htmlQuadroFalta: function (g) {
var h = c(g);
return '<p class="ogf-intro">A proposta só sai depois de resolver ' + (h.length === 1 ? "este ponto" : "estes " + h.length + " pontos") + ". Cada botão leva ao lugar onde se resolve.</p>" +
'<ul class="ogf-lista">' + h.map(function (i) {
var j = i.alvo || "condicoes";
return '<li class="ogf-item"><span class="ogf-txt">' + d(i.texto) + '</span><button type="button" class="btn" data-acao="orcguia-ir" data-alvo="' + d(j) + '">' + d(f.ROTULO_ALVO[j] || "Resolver") + "</button></li>";
}).join("") + "</ul>";
},
quadroFalta: function (g, h, i) {
var j = i || Proposta.validar(h), k = OrcGuia.pendenciasProposta(j);
if (!k.length) { g.gerarProposta(); return; }
var l = UI.modal("Falta para gerar a proposta", this.htmlQuadroFalta(k),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var m = l && l.querySelector(".modal"); if (m) m.style.maxWidth = "620px";
try { var n = document.querySelector("#modal-bg .ogf-item .btn"); if (n) n.focus(); } catch (o) {}
},
tipoSugerido: function (g) {
try { if (a.Orcamento && Orcamento.ehCertame && Orcamento.ehCertame(g)) return "publico"; } catch (i) {}
var h = b(g && g.cliente && g.cliente.doc).replace(/\D/g, "");
if (h.length === 14) return "empresa";
if (h.length === 11) return "particular";
return "";
},
htmlEscolhaModelo: function (g, h, i, j) {
var k = a.PropTpl, l = k.TIPOS_CLIENTE, m = c(i);
var n = m.map(function (y) { var z = k.modelo(y); z.id = y.id; return z; });
var o = function (y) { return n.filter(function (z) { return z.tipoCliente === y; })[0]; };
var p = this.tipoSugerido(h);
var q = ""; try { q = Proposta.clienteIdDoOrcamento(h); } catch (y) {}
var r = n.filter(function (y) { return q && m.filter(function (z) { return z.id === y.id; })[0].paraCliente === q; })[0] || n.filter(function (y) { return y.padrao; })[0] || null;
var s = n.filter(function (y) { return !y.base && !y.tipoCliente; })[0] || null;
var t = r ? r.id : (p && o(p) ? o(p).id : (s ? s.id : ""));
var u = function (y, z, A, B, C, D) {
return '<label class="ogm-card' + (D ? " " + D : "") + '"><input type="radio" name="opl" value="' + d(y) + '"' + (y === t ? " checked" : "") + ">" +
'<span class="ogm-txt"><span class="ogm-tit"><b>' + d(z) + "</b>" + (y && y === t ? Modulo.pilula("Sugerido", "info") : "") + '</span><span class="ogm-desc">' + d(A) + "</span>" + (B || "") + "</span></label>";
};
var v = '<p class="ogm-intro">Para quem é esta proposta? O conteúdo e os preços são os mesmos; muda o layout do papel. <b>Gerar</b> abre para imprimir ou salvar em PDF; <b>Gerar em Word</b> baixa o .docx com o texto editável.</p>';
v += '<div class="ogm-grade">';
l.forEach(function (y) {
var z = o(y.id);
if (!z) return;
var A = y.id === "publico"
? '<button type="button" class="btn sm ogm-pacote" data-acao="orc-ref" title="Orçamento de referência no padrão do órgão: sintética, analítica, BDI, encargos, curva ABC, cronograma e declarações (PDF + Excel)">Pacote da prefeitura</button>' : "";
v += u(z.id, y.nome, y.desc, A, y.id === p, y.id === "publico" ? "ogm-card-publico" : "");
});
v += u("", "Documento padrão do sistema", "O documento completo de sempre", "", false);
v += "</div>";
if (o("publico")) v += this.htmlDeclaracoes(h);
var w = n.filter(function (y) { return !y.tipoCliente; });
if (w.length) {
var x = w.some(function (y) { return y.id === t; });
v += '<details class="ogm-outros"' + (x ? " open" : "") + "><summary>Outros desenhos (" + w.length + ")</summary><div class=\"ogm-grade\">" +
w.map(function (y) { return u(y.id, y.nome, y.descricao || (y.paginas.length + " páginas"), "", false); }).join("") + "</div></details>";
}
return v;
},
DECLARACOES_OPCIONAIS: [
{ id: "mepp", rotulo: "Sou microempresa ou empresa de pequeno porte",
dica: "LC nº 123/2006, art. 3º",
texto: "Declaramos, sob as penas da lei, que esta empresa se enquadra como microempresa ou empresa de pequeno porte, nos termos do art. 3º da Lei Complementar nº 123/2006, e não se enquadra nas vedações do § 4º do mesmo artigo" },
{ id: "indep", rotulo: "Elaboração independente da proposta",
dica: "o edital costuma pedir",
texto: "Declaramos que esta proposta foi elaborada de maneira independente, e que seu conteúdo não foi, no todo ou em parte, informado, discutido ou recebido de qualquer outro participante ou potencial participante desta licitação" },
{ id: "art14", rotulo: "Sem vínculo nem impedimento do art. 14",
dica: "Lei nº 14.133/2021, art. 14",
texto: "Declaramos que não incorremos nas hipóteses de impedimento do art. 14 da Lei nº 14.133/2021 e que não mantemos vínculo com dirigente do órgão contratante nem com agente público que atue nesta licitação ou na fiscalização ou na gestão do contrato, inclusive por parentesco até o terceiro grau (art. 14, IV)" }
],
FRASE_CONCORDO: "Temos pleno conhecimento do edital e de seus anexos e concordamos com todas as suas condições",
FRASE_IMPUGNA: "Temos pleno conhecimento do edital e de seus anexos",
declaracoesDoOrc: function (g) {
var h = (g && g.comercial && g.comercial.declaracoesOpcionais) || {};
return { mepp: h.mepp === true, indep: h.indep === true, art14: h.art14 === true, impugna: h.impugna === true };
},
modeloComDeclaracoes: function (g, h) {
if (!g || g.tipoCliente !== "publico") return g;
var i = this.declaracoesDoOrc(h), j = this;
var k = JSON.parse(JSON.stringify(g));
(k.paginas || []).forEach(function (l) {
if (l.tipo !== "condicoes" || !/^Declaramos que:/.test(b(l.paragrafos))) return;
var m = b(l.paragrafos).split(/\r?\n/), n = m.shift();
var o = m.filter(function (p) { return b(p).replace(/^\s+|\s+$/g, ""); }).map(function (p) { return b(p).replace(/^\s+|\s+$/g, "").replace(/[;.]$/, ""); });
if (i.impugna) o = o.map(function (p) { return p === j.FRASE_CONCORDO ? j.FRASE_IMPUGNA : p; });
j.DECLARACOES_OPCIONAIS.forEach(function (p) { if (i[p.id]) o.push(p.texto); });
l.paragrafos = [n].concat(o.map(function (p, q) { return p + (q === o.length - 1 ? "." : ";"); })).join("\n");
});
return k;
},
htmlDeclaracoes: function (g) {
var h = this.declaracoesDoOrc(g);
var i = function (j, k, l) {
return '<label class="od-linha"><input type="checkbox" id="od-' + j + '"' + (h[j] ? " checked" : "") + '><span class="od-txt">' + d(k) + (l ? '<small>' + d(l) + "</small>" : "") + "</span></label>";
};
return '<fieldset class="ogm-decl"><legend>Declarações da carta</legend>' +
'<p class="od-sub">As declarações obrigatórias saem sempre. Marque as que o edital pede; a escolha fica gravada neste orçamento.</p>' +
this.DECLARACOES_OPCIONAIS.map(function (j) { return i(j.id, j.rotulo, j.dica); }).join("") +
'<div class="od-sep"></div>' +
i("impugna", "Vou impugnar (ou já impugnei) o edital", "troca “concordamos com todas as suas condições” por “Temos pleno conhecimento do edital e de seus anexos”") +
"</fieldset>";
},
guardarDeclaracoes: function (g) {
var h = g && g.orcAtual; if (!h || !document.getElementById("od-mepp")) return;
if (!document.querySelector(".ogm-card-publico input:checked")) return;
var i = function (m) { var n = document.getElementById("od-" + m); return !!(n && n.checked); };
var j = { mepp: i("mepp"), indep: i("indep"), art14: i("art14"), impugna: i("impugna") };
var k = this.declaracoesDoOrc(h), l = !!(h.comercial && h.comercial.declaracoesOpcionais);
if (!l && !j.mepp && !j.indep && !j.art14 && !j.impugna) return;
if (l && j.mepp === k.mepp && j.indep === k.indep && j.art14 === k.art14 && j.impugna === k.impugna) return;
h.comercial = h.comercial || {};
h.comercial.declaracoesOpcionais = j;
try { g.persistir(); } catch (m) {}
},
semearModelos: function () {
try { if (a.Saidas && Saidas.previaLigada && Saidas.previaLigada()) Saidas.semearPerfis(); } catch (g) {}
try { return (a.Gestao && Gestao.propModelosSemearTipos) ? Gestao.propModelosSemearTipos() : 0; } catch (g) { return 0; }
},
htmlCondicoes: function (g) {
var h = g || {}, i = (a.Orcamento && Orcamento.garantirComercial) ? Orcamento.garantirComercial(h) : (h.comercial || {});
var j = false; try { j = !!(a.Orcamento && Orcamento.ehCertame && Orcamento.ehCertame(h)); } catch (n) {}
var k = [];
try { (Store.listar(Auth.empresaId(), "clientes") || []).forEach(function (n) { var o = b((n && (n.nome || n.razaoSocial)) || "").trim(); if (o && k.indexOf(o) < 0) k.push(o); }); } catch (n) {}
var l = i.validadeDias == null ? (j ? "" : 15) : i.validadeDias;
var m = '<div class="og-campos">' +
'<div class="field og-largo"><label for="og-cliente">Cliente</label><input id="og-cliente" type="text" autocomplete="off" list="og-clientes" value="' + d(h.cliente && h.cliente.nome) + '" placeholder="Nome de quem recebe a proposta">' +
'<datalist id="og-clientes">' + k.slice(0, 200).map(function (n) { return '<option value="' + d(n) + '"></option>'; }).join("") + "</datalist></div>" +
'<div class="field"><label for="og-validade">Validade da proposta (dias)</label><input id="og-validade" type="number" min="0" step="1" value="' + d(l) + '"' + (j ? ' placeholder="Conforme o edital"' : "") + "></div>" +
'<div class="field"><label for="og-prazo">Prazo de execução</label><input id="og-prazo" type="text" value="' + d(i.prazoExecucao) + '"></div>' +
'<div class="field og-largo"><label for="og-pagamento">Condições de pagamento</label><textarea id="og-pagamento" rows="3">' + d(i.condicoesPagamento) + "</textarea></div></div>" +
'<div class="og-rodape"><button type="button" class="btn acao-forte" data-acao="orcguia-cond-salvar">Salvar condições</button>' +
'<button type="button" class="btn ghost" data-acao="orcguia-dados" title="Garantia, incluso e não incluso, premissas, responsabilidades, ART e data da vistoria">Mais dados da proposta</button></div>';
return m;
},
secaoCondicoes: function (g) {
return Modulo.secao({ id: "og-cond", titulo: "Cliente e condições", sub: "O que a proposta imprime. Sem o cliente e o pagamento ela não é gerada.", corpoHtml: this.htmlCondicoes(g) });
},
secaoParametros: function (g) {
var h = {}; try { h = Orcamento.garantirConfig(g) || {}; } catch (n) {}
var i = ""; try { i = Arred.rotulo(h.arredondamento); } catch (n) {}
var j = (h.encargos && h.encargos.tipo) === "desonerado" ? "desonerado" : "não desonerado";
var k = h.bdiIncidencia === "final" ? "só no preço final" : "dentro de cada preço unitário";
var l = function (n, o) { return "<div><dt>" + d(n) + "</dt><dd>" + d(o) + "</dd></div>"; };
var m = '<dl class="og-resumo">' + l("Arredondamento", i || "padrão do sistema") + l("Encargos declarados", j) + l("BDI entra", k) + "</dl>";
return Modulo.secao({ id: "og-params", titulo: "Parâmetros do orçamento", sub: "Como o preço é arredondado, o regime dos encargos e onde o BDI incide.",
acoesHtml: '<button type="button" class="btn" data-acao="orcguia-params">Editar parâmetros</button>', corpoHtml: m });
},
salvarCondicoes: function (g) {
var h = g.orcAtual; if (!h) return;
var i = function (s) { var t = document.getElementById(s); return t ? String(t.value == null ? "" : t.value) : null; };
var j = i("og-cliente"), k = i("og-pagamento"), l = i("og-prazo"), m = i("og-validade");
var n = Orcamento.garantirComercial(h), o = false;
try { o = !!Orcamento.ehCertame(h); } catch (s) {}
h.cliente = h.cliente || { nome: "", doc: "", contato: "" };
if (j !== null) {
var p = j.trim();
if (p && p !== b(h.cliente.nome)) {
try {
var q = (Store.listar(Auth.empresaId(), "clientes") || []).filter(function (s) { return b(s && (s.nome || s.razaoSocial)).trim().toLowerCase() === p.toLowerCase(); });
if (q.length === 1 && !b(h.cliente.doc)) h.cliente.doc = b(q[0].doc || q[0].cnpj || q[0].cpfCnpj || q[0].documento || "");
} catch (s) {}
}
h.cliente.nome = p;
}
if (k !== null) n.condicoesPagamento = k.trim();
if (l !== null) n.prazoExecucao = l.trim();
if (m !== null) n.validadeDias = (o && m.trim() === "") ? null : Util.num(m);
var r = g.persistir(); g.render();
if (g._gravou(r)) e("Condições salvas.", "ok");
},
interceptaAtalho: function (g, h) {
if (!this.ativa() || this._passando || !h || !h.dataset) return false;
var i = h.dataset.acao;
if (i !== "config-orc" && i !== "parametros-orc") return false;
if (g.tela !== "editor" || !g.orcAtual || !(h.closest && h.closest(".mod-mais-menu"))) return false;
if (g.aba !== "bdi") g.aba = "bdi";
g.render();
this.focar(i === "config-orc" ? "og-cliente" : "og-params");
return true;
},
abrirParametros: function (g) {
var h = document.querySelector('#orc-ed-cab [data-acao="parametros-orc"]');
if (!h) { e("Os parâmetros não estão disponíveis nesta tela.", "erro"); return; }
this._passando = true;
try { h.click(); } finally { this._passando = false; }
},
_chaveInteresse: function () { return "orcapro:interesse:v1:" + String((a.Auth && Auth.empresaId && Auth.empresaId()) || ""); },
_interesseFeito: function () { try { return !!localStorage.getItem(this._chaveInteresse()); } catch (g) { return false; } },
_marcarInteresse: function () { try { localStorage.setItem(this._chaveInteresse(), "1"); } catch (g) {} },
_interesseForcado: function () { try { return /[?&]interesse=1\b/.test(String(a.location && location.search || "")); } catch (g) { return false; } },
interessePendente: function (g) {
if (!this.ativa() || !a.Perfis) return false;
if (this._interesseForcado()) return Perfis.idAtual() === "completo" || Perfis.idAtual() === "teste";
if (g && (g._demo || g._appBim)) return false;
var h = null; try { h = a.Licenca && Licenca.status ? Licenca.status() : null; } catch (i) {}
if (!h || !h.trial || !h.ativo || h.pendente || h.expirado) return false;
if (Perfis.idAtual() !== "completo") return false;
try { if (localStorage.getItem("orcapro:tour:v1")) return false; } catch (i) {}
return !this._interesseFeito();
},
htmlInteresse: function (g) {
var h = g || {}, i = h.liberados || [];
var j = Perfis.ORDEM_INTERESSES.map(function (k) {
var l = Perfis.INTERESSES_TESTE[k], m = i.indexOf(k) > -1;
var n = ""; try { n = (a.Gestao && Gestao.iconeModulo) ? Gestao.iconeModulo(l.icone, 28) : ""; } catch (o) {}
return '<button type="button" class="oi-card" data-acao="orcguia-interesse" data-id="' + d(k) + '"' + (m ? ' disabled aria-disabled="true"' : "") + ">" +
'<span class="oi-ic" aria-hidden="true">' + n + "</span>" +
'<span class="oi-txt"><b>' + d(l.nome) + "</b><span>" + d(l.desc) + "</span>" + (m ? Modulo.pilula("Liberado", "ok") : "") + "</span></button>";
}).join("");
return '<p class="oi-intro">' + d(h.intro || "Escolha por onde começar. Durante o teste o menu mostra só esse assunto; os outros módulos você libera quando quiser.") + "</p>" +
'<div class="oi-grade">' + j + "</div>" + this.htmlCertame();
},
CERTAME_LINHAS: [
"Lê o edital e monta o resumo, com a página de cada dado.",
"Confere a planilha do órgão e a proposta contra o edital.",
"Monta o pacote da habilitação: carta, declarações e documentos, com os prazos.",
"Confere a validade e o CNPJ dos documentos e deixa o aviso para você conferir."
],
urlVendaCertame: function (g) {
var h = {}; try { h = (a.Licenca && Licenca.status) ? (Licenca.status() || {}) : {}; } catch (k) { h = {}; }
if (g === "comprar") return "https://app.certamepro.com.br/comprar";
var i = b(h.whatsappRA).replace(/\D/g, "") || "5534992869383";
var j = "Olá, Rogério! Estou usando o OrçaPRO e quero agendar uma apresentação do CertamePRO.";
return "https://wa.me/" + i + "?text=" + encodeURIComponent(j);
},
htmlCertame: function () {
try { if (document.documentElement.getAttribute("data-origem") === "play") return ""; } catch (g) {}
return '<section class="oi-certame" aria-labelledby="oi-certame-t"><h3 id="oi-certame-t">CertamePRO — conheça</h3>' +
'<p class="oi-certame-sub">Sistema à parte, do edital ao contrato. Não faz parte do teste.</p>' +
"<ul>" + this.CERTAME_LINHAS.map(function (g) { return "<li>" + d(g) + "</li>"; }).join("") + "</ul>" +
'<div class="oi-certame-acoes"><a class="btn" href="' + d(this.urlVendaCertame("agendar")) + '" target="_blank" rel="noopener" data-certame="agendar">Agendar apresentação</a>' +
'<a class="btn" href="' + d(this.urlVendaCertame("comprar")) + '" target="_blank" rel="noopener" data-certame="comprar">Quero comprar</a></div></section>';
},
abrirInteresse: function (g, h) {
var i = this, j = h || {}, k = Perfis.interessesTeste();
var l = j.liberar
? [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Liberar tudo", classe: "", onClick: function () { i.liberarTudo(g); } }]
: [{ texto: "Quero ver tudo", classe: "ghost", onClick: function () { i._marcarInteresse(); UI.fecharModal(); i._depois(g, false, "", true); } }];
var m = UI.modal(j.liberar ? "Liberar outro módulo" : "O que você quer conhecer?",
this.htmlInteresse({ liberados: k, intro: j.liberar ? "Marque o assunto que você quer somar ao menu. O que já está liberado continua." : "" }), l);
var n = m && m.querySelector(".modal"); if (n) n.style.maxWidth = "640px";
this._liberando = !!j.liberar;
try { var o = document.querySelector("#modal-bg .oi-card:not([disabled])"); if (o) o.focus(); } catch (p) {}
},
escolherInteresse: function (g, h) {
var i = Perfis.interessesTeste(), j = i.indexOf(h) > -1 ? i : i.concat([h]);
var k = Perfis.aplicarTeste(j);
if (!k.ok) { e(k.erro || "Não consegui guardar a escolha.", "erro"); return; }
this._marcarInteresse();
try { if (a.Licenca && Licenca.enviarInteresseTeste) Licenca.enviarInteresseTeste(k.interesses || j); } catch (n) {}
try { UI.fecharModal(); } catch (n) {}
var l = { orcamento: "orcamentos", bim: "bim", gestao: "obras", licitacao: "orcamentos" }[h] || "orcamentos";
var m = this._liberando;
this._liberando = false;
e(m ? Perfis.INTERESSES_TESTE[h].nome + " liberado no menu." : "Pronto. O menu mostra só " + Perfis.INTERESSES_TESTE[h].nome + ". Use Liberar outro módulo quando quiser mais.", "ok");
this._depois(g, true, l, !m);
},
_depois: function (g, h, i, j) {
try {
if (h && i && g.irPara) g.irPara(i); else g.render();
if (j && a.Tour && Tour.iniciar) setTimeout(function () { try { Tour.iniciar(); } catch (k) {} }, 400);
} catch (k) { try { g.render(); } catch (l) {} }
},
liberarTudo: function (g) {
var h = Perfis.aplicar("completo");
try { UI.fecharModal(); } catch (i) {}
if (!h.ok) { e(h.erro || "Não consegui liberar tudo.", "erro"); return; }
e("Todos os módulos liberados.", "ok");
try { g.render(); } catch (i) {}
},
menuLiberar: function () {
try {
if (!this.ativa() || !a.Perfis || Perfis.idAtual() !== "teste") return "";
return '<button type="button" class="sb-org sb-liberar" data-acao="orcguia-liberar" title="Somar outro assunto ao menu durante o teste">Liberar outro módulo</button>';
} catch (g) { return ""; }
},
interesseVerificar: function (g) {
var h = this;
try { if (a.Perfis && Perfis.liberarTesteSePago && a.Licenca) { if (Perfis.liberarTesteSePago(Licenca.status())) { try { g.render(); } catch (i) {} } } } catch (i) {}
if (this.interessePendente(g)) setTimeout(function () { try { if (a.Auth && Auth.usuario() && h.interessePendente(g)) h.abrirInteresse(g); } catch (i) {} }, 500);
},
focar: function (g) {
setTimeout(function () {
var h = document.getElementById(g);
if (!h) return;
try { h.scrollIntoView({ block: "center" }); if (h.focus && /^(input|select|textarea|button)$/i.test(h.tagName)) h.focus(); } catch (i) {}
}, 30);
}
};
a.OrcGuiaUI = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
