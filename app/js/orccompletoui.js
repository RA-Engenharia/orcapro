/*RA:c7bf46ae8880136433368879aa05ee8e:e6f898594203a35e73522eb601553eca*/
(function (a) {
"use strict";
if (typeof App === "undefined" || typeof UI === "undefined") return;
var b = function (f, g) { return (typeof Icones !== "undefined" && Icones.get) ? Icones.get(f, g || 15) : ""; };
var c = function (f) { return Util.esc(String(f == null ? "" : f)); };
var d = 6000;
UI.renderEscopoParametros = function () {
if (typeof OrcParam === "undefined") return "";
var f = function (i, j, k) {
return '<select id="' + i + '" style="width:100%;box-sizing:border-box">' + Object.keys(j).map(function (l) {
var m = j[l]; var n = typeof m === "string" ? m : m.rotulo;
return '<option value="' + l + '"' + (l === k ? " selected" : "") + '>' + c(n) + "</option>";
}).join("") + "</select>";
};
var g = function (i, j, k) {
return '<div class="field" style="margin:0;min-width:0"><label style="font-size:11px"' + (k ? ' title="' + c(k) + '"' : "") + ">" + i + "</label>" + j + "</div>";
};
var h = function (i, j) { return '<input id="' + i + '" inputmode="decimal" placeholder="' + c(j) + '" style="width:100%;box-sizing:border-box">'; };
return '<details id="esc-param" class="card" style="padding:9px 12px;margin-bottom:8px">' +
'<summary style="cursor:pointer;font-weight:600;font-size:13px">' + b("regua") + ' Parâmetros da obra — gerar o orçamento só com a área</summary>' +
'<p class="muted" style="font-size:12px;margin:6px 0 8px">Preencha o que souber; o resto entra como premissa escrita. Cada quantidade sai com a fórmula ao lado e o código SINAPI conferido. Pode somar com o texto acima.</p>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">' +
g("Tipo", f("escp-tipo", OrcParam.TIPOS, "residencial")) +
g("Área construída (m²) *", h("escp-area", "ex.: 120")) +
g("Pavimentos", h("escp-pav", "1")) +
g("Pé-direito (m)", h("escp-pd", "2,80")) +
g("Padrão", f("escp-padrao", OrcParam.PADROES, "normal")) +
g("Quartos", h("escp-quartos", "auto")) +
g("Banheiros", h("escp-banh", "auto")) +
g("Cobertura", f("escp-cob", OrcParam.COBERTURAS, "ceramica")) +
g("Forro", '<select id="escp-forro" style="width:100%;box-sizing:border-box"><option value="">Pelo padrão</option>' + Object.keys(OrcParam.FORROS).map(function (i) { return '<option value="' + i + '">' + c(OrcParam.FORROS[i]) + "</option>"; }).join("") + "</select>") +
g("Piso", '<select id="escp-piso" style="width:100%;box-sizing:border-box"><option value="">Pelo padrão</option>' + Object.keys(OrcParam.PISOS).map(function (i) { return '<option value="' + i + '">' + c(OrcParam.PISOS[i]) + "</option>"; }).join("") + "</select>") +
g("Perímetro externo (m)", h("escp-perim", "auto"), "Se souber, informe: deixa paredes, reboco e fundação mais precisos") +
g("Esgoto", '<select id="escp-esgoto" style="width:100%;box-sizing:border-box"><option value="rede">Rede pública</option><option value="fossa">Fossa e sumidouro</option></select>') +
"</div>" +
'<div class="flex" style="gap:8px;margin-top:8px"><button type="button" class="btn sm" data-acao="escopo-param-previa">' + b("buscar") + " Ver as quantidades</button></div>" +
'<div id="esc-param-prev"></div>' +
"</details>";
};
App._escopoParamLer = function () {
var f = function (g) { var h = UI.el(g); return h ? String(h.value || "").trim() : ""; };
return { tipo: f("escp-tipo"), area: f("escp-area"), pavimentos: f("escp-pav"), peDireito: f("escp-pd"), padrao: f("escp-padrao"),
quartos: f("escp-quartos"), banheiros: f("escp-banh"), cobertura: f("escp-cob"), forro: f("escp-forro"), piso: f("escp-piso"),
perimetro: f("escp-perim"), esgoto: f("escp-esgoto") };
};
App.escopoParamPrevia = function () {
var f = UI.el("esc-param-prev"); if (!f || typeof OrcParam === "undefined") return;
var g = OrcParam.gerar(this._escopoParamLer());
if (!g.ok) { f.innerHTML = '<div style="color:var(--vermelho);font-size:12.5px;margin-top:6px">' + c(g.erros.join(" ")) + "</div>"; return; }
this._escParam = g;
f.innerHTML = '<div style="max-height:260px;overflow:auto;margin-top:8px;border:1px solid var(--linha);border-radius:8px">' +
'<table class="tbl"><thead><tr><th>Etapa</th><th>Código</th><th>Serviço</th><th class="num">Qtd</th><th>Un</th><th>Fórmula</th></tr></thead><tbody>' +
g.linhas.map(function (h) {
return "<tr><td style=\"font-size:11px\">" + c(h.etapa) + "</td><td>" + (h.codigo ? c(h.codigo) : '<span class="muted" title="A SINAPI não tem o serviço inteiro: o Orçamentista acha pela descrição ou elabora a composição própria">própria</span>') + "</td><td style=\"font-size:12px\">" + c(String(h.descricao).slice(0, 70)) +
'</td><td class="num">' + Util.fmtNum(h.quantidade, 2) + "</td><td>" + c(h.unidade) + '</td><td class="muted" style="font-size:11px">' + c(h.formula) + "</td></tr>";
}).join("") + "</tbody></table></div>" +
'<div class="muted" style="font-size:11.5px;margin-top:6px"><b>' + g.linhas.length + " serviços.</b> Premissas: " + c(g.premissas.join(" · ")) + "</div>";
};
App._escopoEstruturar = function (f, g, h, i) {
var j = this, k = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
var l = Escopo.dividirEmBlocos(f, d), m = { linhas: [], blocos: l.length, semIA: 0, avisos: [], modelo: "", parado: false };
var n = this._fontesExcluidas();
var o = null;
if (i) i.parar = function () { m.parado = true; if (o) { try { o.abort(); } catch (s) {} } };
var p = function (s) {
if (m.parado) return Promise.reject(new Error("IA parada por você"));
var t = (typeof AbortController !== "undefined") ? new AbortController() : null;
o = t;
var u = t ? setTimeout(function () { try { t.abort(); } catch (v) {} }, 330000) : null;
return fetch(k + "/ia/orcamento", { method: "POST", signal: t ? t.signal : undefined,
headers: (function () { var v = { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") }; if (h) v["x-orcm-sessao"] = h; return v; })(),
body: JSON.stringify({ descricao: s }) })
.then(function (v) { return v.json().then(function (w) { return { status: v.status, j: w }; }, function () { return { status: v.status, j: {} }; }); })
.then(function (v) { if (u) clearTimeout(u); return v; }, function (v) { if (u) clearTimeout(u); throw v; });
};
var q = function (s, t) {
return p(s).then(function (u) {
var v = u.j || {};
if (v.ok && v.resultado && (v.resultado.etapas || []).length) {
m.modelo = v.model || m.modelo;
if (v.truncado && t < 2 && s.length > 1500) {
var w = Escopo.dividirEmBlocos(s, Math.ceil(s.length / 2) + 10);
if (w.length > 1) return w.reduce(function (x, y) { return x.then(function () { return q(y, 2); }); }, Promise.resolve());
}
Escopo.analisarItensIA(v.resultado.etapas, { excluirFontes: n }).forEach(function (x) { m.linhas.push(x); });
return;
}
if (t < 1 && !m.parado && u.status !== 400 && u.status !== 401 && u.status !== 402 && u.status !== 403) return q(s, t + 1);
throw new Error(v.error || ("HTTP " + u.status));
}, function (u) {
if (t < 1 && !m.parado) return q(s, t + 1);
throw u;
}).catch(function (u) {
if (t >= 1 || m.parado || /HTTP 40[0123]/.test(String(u && u.message))) {
m.semIA++;
if (!m.parado && m.avisos.length < 3) m.avisos.push(String((u && u.message) || u).slice(0, 140));
Escopo.analisar(s, { excluirFontes: n }).forEach(function (v) { v.semIA = true; m.linhas.push(v); });
return;
}
throw u;
});
};
var r = 0;
return l.reduce(function (s, t) {
return s.then(function () {
if (g) { try { g(r, l.length); } catch (u) {} }
return q(t, 0).then(function () { r++; });
});
}, Promise.resolve()).then(function () { return m; });
};
function e(f) {
if (f.etapaSugerida) return String(f.etapaSugerida).trim().toUpperCase();
var g = (typeof Cronograma !== "undefined" && Cronograma.classificar) ? Cronograma.classificar(f.textoOriginal) : null;
return g ? String(g.nome).toUpperCase() : "SERVIÇOS GERAIS";
}
App._escopoParaEtapas = function (f, g) {
var h = [];
if (g && g.ok) g.linhas.forEach(function (i) { h.push(i); });
(f || []).forEach(function (i) {
if (!i) return;
var j = (i.escolhido > -1 && i.candidatos) ? i.candidatos[i.escolhido] : null;
var k = !!j && (i.decididoPeloUsuario || i.refinadoIA || j.motivo === "código informado");
h.push({
etapa: e(i),
codigo: k ? String(j.item.codigo) : "",
fonte: k ? (j.fonte || "SINAPI") : "",
descricao: i.descricao || Escopo.descricaoLimpa(i.textoOriginal),
unidade: i.unidade || (k ? j.item.unidade : "") || "",
quantidade: Number(i.quantidade) || 1,
formula: i.observacao ? i.observacao : (i.qtdInferida ? "quantidade não informada no escopo — conferir" : "quantidade informada no escopo"),
textoOriginal: i.textoOriginal
});
});
return OrcParam.paraEtapas(h);
};
App.escopoGerarCompleto = function (f) {
var g = this, h = this.orcAtual;
if (!h) { UI.toast("Abra um orçamento primeiro.", "erro"); return; }
if (this._trialBloqueado && this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(h)) {
UI.toast("Este orçamento está aprovado — crie uma revisão para gerar itens nele.", "erro"); return;
}
if (typeof Licitacao !== "undefined" && Licitacao.temBasesExigidas && Licitacao.temBasesExigidas(h) && this._licCtxBases && Licitacao.basesPendentes(h, this._licCtxBases()).length) {
UI.toast("O edital exige bases que ainda não estão em uso — resolva no Orçamentista antes de gerar.", "erro"); return;
}
var i = null, j = "";
if (f !== "revisao") {
var k = UI.el("escp-area") && String(UI.el("escp-area").value || "").trim();
if (k) { i = OrcParam.gerar(this._escopoParamLer()); if (!i.ok) { UI.toast(i.erros.join(" "), "erro"); return; } }
j = String((UI.el("esc-txt") || {}).value || "").trim();
if (!i && !j) { UI.toast("Descreva a obra ou preencha a área nos Parâmetros da obra.", "erro"); return; }
}
var l = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
if (!l) { UI.toast("O servidor de IA não está configurado neste aparelho — o orçamento por IA não pode ser gerado.", "erro"); return; }
var m = f === "revisao" ? (this._escopo || []) : null;
UI.fecharModal();
this._escopoComPagamento({ texto: j, param: i, linhas: m }, function (n) {
g._escopoGerarPago(f, j, i, m, n);
});
};
App._escopoComPagamento = function (f, g) {
var h = this, i = this.orcAtual, j = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
if (!i) return;
var k = f.texto ? String(f.texto).split(/\r?\n/).filter(function (q) { return String(q).trim(); })
: (f.linhas || []).map(function (q) { return String(q.textoOriginal || q.descricao || ""); });
var l = [], m = {};
k.forEach(function (q) {
var r = h._orcmHash(String(Util.normalizar(q)).toUpperCase().replace(/\s+/g, " ").trim());
if (!m[r]) { m[r] = 1; l.push(r); }
});
if (f.param && f.param.ok) l.push(h._orcmHash("PARAM:" + JSON.stringify(f.param.p)));
if (!l.length) l.push(h._orcmHash("ESCOPO:" + i.id));
var n = this._orcm = { modo: "escopo", orcId: i.id, nome: i.nome, carimboEm: i.atualizadoEm, plano: [], assinaturaEscopo: l.slice(0, 2000),
escopo: { caracteres: String(f.texto || "").length, linhas: k.length, parametros: !!(f.param && f.param.ok) } };
var o = {};
["escp-tipo", "escp-area", "escp-pav", "escp-pd", "escp-padrao", "escp-quartos", "escp-banh", "escp-cob", "escp-forro", "escp-piso", "escp-perim", "escp-esgoto"].forEach(function (q) { var r = UI.el(q); if (r) o[q] = r.value; });
n.aoDesistir = function () {
UI.toast("Nada foi gerado: o orçamento por IA só é gerado depois de confirmado o pagamento (ou dentro dos grátis do mês).", "erro");
if (f.linhas || typeof h.abrirEscopo !== "function") return;
h.abrirEscopo();
var q = UI.el("esc-txt"); if (q && f.texto) q.value = f.texto;
var r = false;
Object.keys(o).forEach(function (t) { var u = UI.el(t); if (u) { u.value = o[t]; if (t === "escp-area" && o[t]) r = true; } });
var s = UI.el("esc-param"); if (s && r) s.open = true;
};
var p = function (q) { if (h._orcm !== n) return; n.aoDesistir = null; n.sessao = q || null; g(q || null); };
n.retomarIA = function () { h._orcmJanelaIA(j, p); };
this._orcmJanelaIA(j, p);
};
App._escopoGerarPago = function (f, g, h, i, j) {
var k = this, l = this.orcAtual, m = this._orcm;
if (!l || !m || m.modo !== "escopo" || m.orcId !== l.id) { UI.toast("Você saiu do orçamento — a geração foi descartada.", "erro"); return; }
var n = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
var o = l.id;
var p = function () { return k.orcAtual && k.orcAtual.id === o && k._orcm === m; };
var q = function (u) { var v = document.getElementById("ui-loading"), w = v && v.firstElementChild, x = w && w.lastChild; if (x && x.nodeType === 3) x.nodeValue = u; };
var r = { blocos: 0, semIA: 0, avisos: [], modelo: "" };
var s;
if (f === "revisao") s = Promise.resolve(i || []);
else if (g) {
var t = {};
UI.loading("Estruturando o escopo com a IA…", { botao: { rotulo: "Parar a IA e analisar linha a linha", aoClicar: function () { if (t.parar) t.parar(); } } });
s = this._escopoEstruturar(g, function (u, v) { q("Estruturando o escopo com a IA — parte " + (u + 1) + " de " + v + "…"); }, j, t)
.then(function (u) { r = u; return u.linhas; });
} else s = Promise.resolve([]);
s.then(function (u) {
if (!p()) { UI.loadingFim(); UI.toast("Você saiu do orçamento — a geração foi descartada.", "erro"); return; }
var v = k._escopoParaEtapas(u, h);
var w = 0; v.forEach(function (B) { w += B.itens.length; });
if (!w) { UI.loadingFim(); UI.toast("Nenhum serviço reconhecido.", "erro"); return; }
var x = Auth.limite ? Auth.limite("limiteItensPorOrcamento") : Infinity;
var y = Orcamento.totais(l).qtdItens || 0;
if (y + w > x) { UI.loadingFim(); UI.toast("O plano permite " + x + " itens por orçamento; este geraria " + (y + w) + ".", "erro"); return; }
var z = function () {
var B = k._fontesExcluidas() || [];
var C = ((typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : [])
.filter(function (F) { return F.ativa !== false && B.indexOf(F.fonte) < 0; })
.sort(function (F, G) { return (F.fonte === "SINAPI" ? 0 : 1) - (G.fonte === "SINAPI" ? 0 : 1); })
.map(function (F) { return F.fonte; });
if (!C.length) C = ["SINAPI"];
var D = { fontes: C, elaborar: typeof Analitico !== "undefined" && Analitico.carregado, planilhaVence: false };
var E = k._orcmCtx(D);
E.semPendente = true;
E.fontesInsumo = k._escopoFontesInsumo(E);
k._escopoPrecoEquivalencia(E);
q("Orçamentista: casando e precificando…");
Orcamentista.planejarAsync(v, E, function (F, G) { q("Orçamentista: " + F + " de " + G + " serviços…"); })
.then(function (F) {
UI.loadingFim();
if (!p()) { UI.toast("Você saiu do orçamento — a geração foi descartada.", "erro"); return; }
var G = k.orcAtual;
var H = Object.assign(m, { etapas: v, etapasRodadas: v, nome: G.nome, total: w, orcId: G.id, carimboEm: G.atualizadoEm,
plano: F.plano, fontes: F.fontes, cfg: D, ctx: E,
escopoGerado: { em: new Date().toISOString(), parametros: h && h.ok ? h.p : null, premissas: h && h.ok ? h.premissas : [],
blocosIA: r.blocos || 0, blocosSemIA: r.semIA || 0, modelo: r.modelo || "", cobranca: m.janela ? "janela" : "sem-cobranca" } });
var I = function () {
if (k._orcm !== H) return;
if (k._orcmAplicar()) k._escopoRelatorio(H, r);
};
var J = F.plano.filter(function (K) { return K.status === "pendente"; });
if (!J.length || !n) { I(); return; }
k._escopoComporIA(n, j, J).then(I, I);
})
.catch(function (F) { UI.loadingFim(); UI.toast("A geração falhou: " + ((F && F.message) || F) + " — nada foi gravado.", "erro"); });
};
if (typeof Analitico !== "undefined" && Analitico.carregado) { z(); return; }
q("Carregando a base analítica (insumos e coeficientes)…");
var A = k._prepararAnalitico();
Analitico.carregarArquivo(A.alts).then(z, function () {
UI.toast("A base analítica não carregou — os serviços sem correspondência vão para a IA compor.", "erro");
z();
});
}).catch(function (u) { UI.loadingFim(); UI.toast("A geração falhou: " + ((u && u.message) || u) + " — nada foi gravado.", "erro"); });
};
App._escopoPrecoEquivalencia = function (f) {
if (!f || typeof f.elaborar !== "function" || typeof ComposicaoPropria === "undefined") return;
var g = f.elaborar;
f.elaborar = function (h, i) {
var j = g(h, i);
if (!j || !j.ok || !j.comp || !j.rota || j.rota.tipo !== "cotar") return j;
var k = 0, l = 0;
(j.comp.insumos || []).forEach(function (m) {
if (Number(m.custoUnitario) > 0) return;
var n = Orcamentista.precoPorEquivalencia(m, Orcamentista.candidatosInsumo(m.descricao, f), f);
if (!n) { k++; return; }
m.custoUnitario = n.custoUnitario;
m.memoria = (m.memoria ? m.memoria + " · " : "") + "Sem preço na UF: adotado o de " + n.fonte + " " + n.codigo + " (" + String(n.descricao).slice(0, 60) + "), maior valor entre " + n.equivalentes + " equivalente(s) — conferir.";
l++;
});
if (l) {
j.custo = ComposicaoPropria.custo(j.comp.insumos, j.comp.metodo || "truncar2");
j.aviso = (j.aviso ? j.aviso + " " : "") + l + " insumo(s) sem preço na UF precificado(s) por equivalência (maior valor) — conferir.";
if (!k) j.rota = { tipo: "calculada", codigo: j.rota.codigo, descricao: j.rota.descricao, unidade: j.rota.unidade, preco: 0, faltam: [] };
else j.rota.faltam = (j.rota.faltam || []).filter(function (m) { return !(j.comp.insumos || []).some(function (n) { return String(n.codigo) === String(m.codigo) && Number(n.custoUnitario) > 0; }); });
}
return j;
};
};
App._escopoComporIA = function (f, g, h) {
var i = this, j = this._orcm, k = j.ctx;
var l = { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") };
if (g) l["x-orcm-sessao"] = g;
var m = {}, n = [];
h.forEach(function (t) {
var u = Util.normalizar(t.item.descricao) + "|" + (k.unidadeChave ? k.unidadeChave(t.item.unidade || "") : String(t.item.unidade || ""));
if (!m[u]) { m[u] = []; n.push(t); }
m[u].push(t);
t._grupoIA = u;
});
var o = function (t) { return m[t._grupoIA] || [t]; };
var p = []; for (var q = 0; q < n.length; q += 12) p.push(n.slice(q, q + 12));
var r = 0, s = "";
UI.loading("A IA está compondo " + h.length + " serviço(s) que nenhuma base tem…");
return p.reduce(function (t, u, v) {
return t.then(function () {
if (s) return;
var w = document.getElementById("ui-loading"), x = w && w.firstElementChild, y = x && x.lastChild;
if (y && y.nodeType === 3) y.nodeValue = "A IA está compondo os serviços sem base — lote " + (v + 1) + " de " + p.length + "…";
var z = u.map(function (B) { return { i: B.i, descricao: B.item.descricao, unidade: B.item.unidade || "" }; });
var A = function (B) {
return fetch(f + "/ia/compor", { method: "POST", headers: l, body: JSON.stringify({ itens: z }) })
.then(function (C) { return C.json().then(function (D) { return { status: C.status, j: D }; }, function () { return { status: C.status, j: {} }; }); },
function () { return { status: 0, j: {} }; })
.then(function (C) {
if (B < 1 && (C.status === 0 || C.status >= 500) && !(C.j && C.j.devolvido)) {
return new Promise(function (D) { setTimeout(D, 4000); }).then(function () { return A(B + 1); });
}
return C;
});
};
return A(0)
.then(function (B) {
if (B.status === 402 || (B.j && B.j.devolvido)) { s = (B.j && B.j.error) || "a janela da IA foi encerrada"; j.janela = null; return; }
if (B.status === 404) { s = "o servidor de IA ainda não tem a rota de composição"; return; }
var C = B.j; if (!C || !C.ok || !Array.isArray(C.composicoes)) return;
C.composicoes.forEach(function (D) {
var E = j.plano[D.i]; if (!E || E.status !== "pendente") return;
var F = Orcamentista.validarComposicaoIA(E, D, k); E.refinadoIA = true;
if (!F) return;
var G = 0;
F.insumos.forEach(function (N) {
if (Number(N.custoUnitario) > 0) return;
var O = Orcamentista.precoPorEquivalencia(N, Orcamentista.candidatosInsumo(N.descricao, k), k);
if (!O) return;
N.custoUnitario = O.custoUnitario; N.fonte = O.fonte; N.codigo = O.codigo; G++;
N.memoria = "insumo proposto pela IA sem igual nas bases — preço de " + O.fonte + " " + O.codigo + " (" + String(O.descricao).slice(0, 60) + "), o maior entre " + O.equivalentes + " equivalente(s); conferir";
});
var H = ComposicaoPropria.custo(F.insumos, "truncar2");
var I = F.insumos.filter(function (N) { return !(Number(N.custoUnitario) > 0); }).length;
var J = E.item && E.item.cascaCodigo;
if (!J) {
var K = i._cpCodigosExistentes().concat(k.codigosGerados || []);
J = ComposicaoPropria.gerarCodigoLegivel("OUTROS", K);
}
(k.codigosGerados = k.codigosGerados || []).push(J);
E.comp = { codigo: J, codigoSec: "", descricao: E.item.descricao, grupo: "OUTROS", unidade: F.unidade, modeloRef: "SINAPI", metodo: "truncar2",
maoDeObra: F.insumos.some(function (N) { return N.categoria === "MO"; }),
observacao: "Composição criada pela IA no Escopo e validada contra as bases: " + F.insumos.length + " insumo(s)" + (G ? ", " + G + " com preço por equivalência (maior valor)" : "") + (I ? ", " + I + " SEM preço" : "") + ". Confira coeficiente por coeficiente.",
insumos: F.insumos };
var L = E.comp, M = "composição própria criada pela IA (insumos e coeficientes; preços das bases" + (G ? ", " + G + " por equivalência" : "") + (I ? "; " + I + " insumo(s) sem preço" : "") + ")";
o(E).forEach(function (N, O) {
if (N.status !== "pendente") return;
N.comp = L; N.status = "propria"; N.via = "ia"; N.fonte = "PROPRIA"; N.codigo = J; N.refinadoIA = true;
N.custoUnitario = H.total; N.custoMO = H.mo; N.custoMAT = H.mat; N.custoEQ = H.eq;
N.confianca = 30; N.motivo = M + (O ? " — a mesma da linha " + (E.i + 1) : "");
N.avisos.push(F.aviso);
});
r++;
});
}, function () {});
});
}, Promise.resolve()).then(function () {
var t = [];
h.forEach(function (x) { if (x.comp && x.via === "ia" && t.indexOf(x.comp) < 0 && x.comp.insumos.some(function (y) { return !(Number(y.custoUnitario) > 0); })) t.push(x.comp); });
if (s || !t.length) return;
var u = document.getElementById("ui-loading"), v = u && u.firstElementChild, w = v && v.lastChild;
if (w && w.nodeType === 3) w.nodeValue = "A IA está escolhendo nas bases o equivalente dos insumos sem preço…";
return i._insumosEquivalentesIA(f, g, t, k).then(function (x) {
if (!x.n) return;
h.forEach(function (y) {
if (!y.comp || x.comps.indexOf(y.comp) < 0) return;
var z = ComposicaoPropria.custo(y.comp.insumos, "truncar2"), A = y.comp.insumos.filter(function (B) { return !(Number(B.custoUnitario) > 0); }).length;
y.custoUnitario = z.total; y.custoMO = z.mo; y.custoMAT = z.mat; y.custoEQ = z.eq;
y.motivo = String(y.motivo || "").replace(/; \d+ insumo\(s\) sem preço/, "") + " · equivalente de insumo escolhido pela IA" + (A ? " (" + A + " ainda sem preço)" : "");
});
});
}).then(function () {
UI.loadingFim();
h.forEach(function (u) { delete u._grupoIA; });
var t = h.filter(function (u) { return u.status === "pendente"; }).length;
if (j.escopoGerado) j.escopoGerado.compostasIA = r;
if (s) UI.toast("A IA parou: " + s + ". " + r + " composição(ões) criada(s); " + t + " serviço(s) ficam marcados para completar.", "erro");
else if (t) UI.toast(r + " composição(ões) criada(s) pela IA; " + t + " ainda sem composição — estão no relatório.", "erro");
});
};
App._escopoFontesInsumo = function (f) {
var g = this.orcAtual, h = (f && f.fontes) ? f.fontes.slice() : [];
if (g && typeof Licitacao !== "undefined" && Licitacao.temBasesExigidas && Licitacao.temBasesExigidas(g)) return h;
((typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : []).forEach(function (i) { if (i && i.fonte && h.indexOf(i.fonte) < 0) h.push(i.fonte); });
return h;
};
App._completarInsumosProprias = function (f) {
if (typeof Orcamentista === "undefined") return 0;
var g = this._ctxInsumos(), h = this._propriasComInsumoSemPreco(f), i = {}, j = 0;
Object.keys(h).forEach(function (k) {
var l = h[k], m = 0;
l.insumos.forEach(function (n) {
if (Number(n.custoUnitario) > 0) return;
var o = Orcamentista.precoPorEquivalencia(n, Orcamentista.candidatosInsumo(n.descricao, g), g);
if (!o) return;
n.memoria = (n.memoria ? n.memoria + " · " : "") + "era \"" + String(n.descricao).slice(0, 60) + "\" (" + n.codigo + ") — preço de " + o.fonte + " " + o.codigo + ", o maior entre " + o.equivalentes + " equivalente(s); conferir";
n.codigo = o.codigo; n.fonte = o.fonte; n.descricao = o.descricao; n.custoUnitario = o.custoUnitario;
m++;
});
if (m) { i[k] = l; j += m; }
});
if (!j || !this._gravarProprias(i, "preço dos insumos das composições próprias")) return 0;
UI.toast(j + " insumo(s) sem preço completado(s) pelas bases em " + Object.keys(i).length + " composição(ões) própria(s) — sem custo de IA.", "ok");
return j;
};
App._ctxInsumos = function () {
var f = this._fontesExcluidas() || [];
var g = ((typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : []).filter(function (i) { return i.ativa !== false && f.indexOf(i.fonte) < 0; }).map(function (i) { return i.fonte; });
var h = this._orcmCtx({ fontes: g.length ? g : ["SINAPI"], elaborar: false });
h.fontesInsumo = this._escopoFontesInsumo(h);
return h;
};
App._propriasComInsumoSemPreco = function (f) {
var g = this.orcAtual, h = {};
if (!g || typeof Bases === "undefined" || !Bases.obter || typeof ComposicaoPropria === "undefined") return h;
var i = String(f || "").split("|");
Util.arr(g.etapas).forEach(function (j) {
if (f && j.id !== i[0]) return;
Util.arr(j.itens).forEach(function (k) {
if (f && k.id !== i[1]) return;
if (k.baseFonte !== "PROPRIA" || !k.codigo || h[k.codigo]) return;
var l = Bases.obter("PROPRIA", k.codigo);
if (l && (l.insumos || []).some(function (m) { return !(Number(m.custoUnitario) > 0); })) h[k.codigo] = Util.clone(l);
});
});
return h;
};
App._gravarProprias = function (f, g) {
var h = this.orcAtual, i = Object.keys(f || {});
if (!h || !i.length) return false;
i.forEach(function (l) {
var m = f[l], n = ComposicaoPropria.custo(m.insumos, m.metodo || "truncar2");
m.custoUnitario = n.total; m.custoMO = n.mo; m.custoMAT = n.mat; m.custoEQ = n.eq;
});
try { this._propriaGravarVarios(i.map(function (l) { return f[l]; })); } catch (l) { UI.toast("Não consegui gravar as composições: " + l.message, "erro"); return false; }
var j = Util.clone(h);
if (!j || j === h) return false;
Util.arr(j.etapas).forEach(function (l) { Util.arr(l.itens).forEach(function (m) {
var n = m.baseFonte === "PROPRIA" ? f[m.codigo] : null; if (!n) return;
m.custoUnitario = n.custoUnitario; m.custoMO = n.custoMO; m.custoMAT = n.custoMAT; m.custoEQ = n.custoEQ;
}); });
this.orcAtual = j;
var k = false;
try { k = this.persistir ? this.persistir({ semBackupModal: true, rotulo: g }) : !!Store.salvarOrcamento(Auth.empresaId(), j); } catch (l) { k = false; }
if (!k) { if (this.orcAtual === j) this.orcAtual = h; return false; }
this.render();
return true;
};
App._insumosEquivalentesIA = function (f, g, h, i) {
var j = [], k = {};
(h || []).forEach(function (s) { Util.arr(s && s.insumos).forEach(function (t) {
if (Number(t.custoUnitario) > 0) return;
var u = Util.normalizar(t.descricao || "") + "|" + Util.normalizar(t.unidade || "");
if (!k[u]) {
var v = { ins: [], comps: [], cands: Orcamentista.candidatosParaIA(t.descricao, t.unidade, i, 15) };
k[u] = v;
if (v.cands.length) { v.i = j.length; j.push(v); }
}
k[u].ins.push(t);
if (k[u].comps.indexOf(s) < 0) k[u].comps.push(s);
}); });
var l = { n: 0, comps: [] };
if (!j.length || !f) return Promise.resolve(l);
var m = { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") };
if (g) m["x-orcm-sessao"] = g;
var n = []; for (var o = 0; o < j.length; o += 40) n.push(j.slice(o, o + 40));
var p = 0, q = [], r = false;
return n.reduce(function (s, t) {
return s.then(function () {
if (r) return;
var u = JSON.stringify({ insumos: t.map(function (w) {
return { i: w.i, descricao: w.ins[0].descricao, unidade: w.ins[0].unidade || "", candidatos: w.cands.map(function (x, y) { return { k: y, descricao: x.item.descricao, unidade: x.item.unidade || "" }; }) };
}) });
var v = function (w) {
return fetch(f + "/ia/insumo-equivalente", { method: "POST", headers: m, body: u })
.then(function (x) { return x.json().then(function (y) { return { status: x.status, j: y }; }, function () { return { status: x.status, j: {} }; }); }, function () { return { status: 0, j: {} }; })
.then(function (x) { return (w < 1 && (x.status === 0 || x.status >= 500) && !(x.j && x.j.devolvido)) ? new Promise(function (y) { setTimeout(y, 4000); }).then(function () { return v(w + 1); }) : x; });
};
return v(0).then(function (w) {
if (w.status === 402 || w.status === 404 || (w.j && w.j.devolvido)) { r = true; return; }
if (!w.j || !w.j.ok || !Array.isArray(w.j.escolhas)) return;
w.j.escolhas.forEach(function (x) {
var y = j[x.i], z = y && y.cands[x.k];
if (!z) return;
y.ins.forEach(function (A) { if (Orcamentista.aplicarEquivalenteIA(A, z, Number(x.fator), x.memoria, i)) p++; });
y.comps.forEach(function (A) { if (q.indexOf(A) < 0) q.push(A); });
});
});
});
}, Promise.resolve()).then(function () { return { n: p, comps: q }; }, function () { return { n: p, comps: q }; });
};
App._propriasEquivalenteIA = function (f, g, h) {
var i = this, j = this._propriasComInsumoSemPreco(h), k = Object.keys(j);
if (!k.length) return Promise.resolve(0);
UI.loading("A IA está escolhendo nas bases o equivalente dos insumos sem preço…");
return this._insumosEquivalentesIA(f, g, k.map(function (l) { return j[l]; }), this._ctxInsumos()).then(function (l) {
UI.loadingFim();
if (!l.n) return 0;
var m = {}; k.forEach(function (n) { if (l.comps.indexOf(j[n]) > -1) m[n] = j[n]; });
return i._gravarProprias(m, "equivalente dos insumos escolhido pela IA") ? l.n : 0;
});
};
App.precificarPendentesIA = function (f) {
var g = this, h = this.orcAtual;
if (!h) return;
if (this._trialBloqueado && this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(h)) { UI.toast("Este orçamento está aprovado — crie uma revisão para mudar preços.", "erro"); return; }
var i = this._completarInsumosProprias(f);
h = this.orcAtual;
var j = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
if (!j) { UI.toast("O servidor de IA não está configurado neste aparelho.", "erro"); return; }
var k = String(f || "").split("|"), l = f ? k[0] : "", m = f ? k[1] : "";
var n = function (t) { return g._orcmHash(String(Util.normalizar(t.descricao || "")).toUpperCase().replace(/\s+/g, " ").trim()); };
var o = function (t) {
var u = [], v = 0, w = [], x = {}, y = [];
Util.arr(g.orcAtual.etapas).forEach(function (z) {
if (l && z.id !== l) return;
var A = { nome: z.nome, codigo: z.codigo, itens: [] };
Util.arr(z.itens).forEach(function (B) {
if (m && B.id !== m) return;
var C = n(B);
if (Util.num(B.custoUnitario) > 0) {
if (!(UI._insSemPreco && UI._insSemPreco(B))) return;
if (y.indexOf(B.codigo) < 0) y.push(B.codigo);
if (!x[C]) { x[C] = 1; w.push(C); }
if (!t) return;
A.itens.push({ _ref: B, codigo: "", fonte: "", cascaCodigo: "", recompor: true, descricao: B.descricao, unidade: B.unidade, quantidade: B.quantidade, custoUnitario: 0, custoPlanilha: 0, formula: B.memoriaCalculo || "" });
v++;
return;
}
var D = B.codigo && B.codigo !== "—" ? String(B.codigo) : "", E = B.baseFonte || (B.origem === "SINAPI" ? "SINAPI" : "");
var F = "";
if (D && E === "PROPRIA" && typeof Bases !== "undefined") {
var G = Bases.obter("PROPRIA", D);
if (!G || G.pendente || (!((G.insumos || []).length) && !(Number(G.custoUnitario) > 0))) { F = D; D = ""; E = ""; }
}
A.itens.push({ _ref: B, codigo: D, fonte: E, cascaCodigo: F, descricao: B.descricao, unidade: B.unidade, quantidade: B.quantidade, custoUnitario: 0, custoPlanilha: 0, formula: B.memoriaCalculo || "" });
if (!x[C]) { x[C] = 1; w.push(C); }
v++;
});
if (A.itens.length) u.push(A);
});
return { etapas: u, total: v, assin: w, propSem: y };
};
var p = o(false);
if (!p.total && !p.propSem.length) {
if (!i) UI.toast(f ? "Este item já tem preço." : "Nenhum item sem preço neste orçamento.", "ok");
return;
}
var q = function (t, u) {
var v = 0;
Util.arr((g.orcAtual || h).etapas).forEach(function (x) { Util.arr(x.itens).forEach(function (y) { if ((!f || y.id === m) && UI._insSemPreco && UI._insSemPreco(y)) v++; }); });
var w = (t ? t + " insumo(s) ganharam preço pelo equivalente escolhido pela IA; " : "") + (u ? u + " item(ns) com composição refeita; " : "");
if (v) UI.toast(w + v + " composição(ões) própria(s) ainda com insumo sem preço — informe o preço no Analítico do item.", "erro");
else if (w) UI.toast(w.replace(/; $/, "") + " — confira no Analítico do item.", "ok");
};
var r = this._orcm = { modo: "pendentes", etapas: p.etapas, etapasRodadas: p.etapas, nome: h.nome, total: p.total, orcId: h.id, carimboEm: h.atualizadoEm,
plano: [], assinaturaEscopo: p.assin.slice(0, 2000), uso: { revisar: 0, pendentes: p.total + p.propSem.length } };
r.aoDesistir = function () { UI.toast("Nada foi alterado: a IA só compõe depois de confirmado o pagamento (ou no grátis do mês).", "erro"); };
var s = function (t) {
if (g._orcm !== r) return;
r.aoDesistir = null;
var u = function () {
if (g._orcm !== r || !g.orcAtual || g.orcAtual.id !== r.orcId) { UI.loadingFim(); return; }
var w = g._fontesExcluidas() || [];
var x = ((typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : [])
.filter(function (A) { return A.ativa !== false && w.indexOf(A.fonte) < 0; })
.sort(function (A, B) { return (A.fonte === "SINAPI" ? 0 : 1) - (B.fonte === "SINAPI" ? 0 : 1); })
.map(function (A) { return A.fonte; });
if (!x.length) x = ["SINAPI"];
var y = { fontes: x, elaborar: typeof Analitico !== "undefined" && Analitico.carregado, planilhaVence: false };
var z = g._orcmCtx(y);
z.semPendente = true;
z.fontesInsumo = g._escopoFontesInsumo(z);
g._escopoPrecoEquivalencia(z);
UI.loadingFim();
g._propriasEquivalenteIA(j, t, f).then(function (A) { return A; }, function () { return 0; }).then(function (A) {
if (g._orcm !== r || !g.orcAtual || g.orcAtual.id !== r.orcId) return;
var B = o(true);
if (!B.total) { q(A, 0); return; }
Object.assign(r, { etapas: B.etapas, etapasRodadas: B.etapas, total: B.total });
UI.loading("Procurando o serviço nas bases…");
Orcamentista.planejarAsync(B.etapas, z, function () {}).then(function (C) {
UI.loadingFim();
if (g._orcm !== r || !g.orcAtual || g.orcAtual.id !== r.orcId) return;
Object.assign(r, { plano: C.plano, fontes: C.fontes, cfg: y, ctx: z, carimboEm: g.orcAtual.atualizadoEm });
var D = function () {
if (g._orcm !== r) return;
r.plano = r.plano.filter(function (G) { return !(G.item.recompor && (G.status === "pendente" || (G.status === "propria" && !(Number(G.custoUnitario) > 0)))); });
var F = r.plano.filter(function (G) { return G.item.recompor; }).length;
if (!r.plano.length) { q(A, 0); return; }
if (!g._orcmAplicar()) return;
g._escopoRelatorio(r, null, "Itens precificados");
q(A, F);
};
C.plano.forEach(function (F) {
if (!F.item.recompor || F.status === "pendente") return;
var G = !(Number(F.custoUnitario) > 0) || String(F.codigo || "") === String(F.item._ref.codigo || "");
if (!G && F.fonte === "PROPRIA" && typeof Bases !== "undefined" && Bases.obter) {
var H = Bases.obter("PROPRIA", F.codigo);
G = !!(H && (H.insumos || []).some(function (I) { return !(Number(I.custoUnitario) > 0); }));
}
if (G) { F.status = "pendente"; F.codigo = ""; F.fonte = ""; F.comp = null; F.custoUnitario = 0; F.custoMO = 0; F.custoMAT = 0; F.custoEQ = 0; }
});
var E = C.plano.filter(function (F) { return F.status === "pendente"; });
if (!E.length) { D(); return; }
g._escopoComporIA(j, t, E).then(D, D);
}).catch(function (C) { UI.loadingFim(); UI.toast("Não consegui precificar: " + ((C && C.message) || C) + " — nada foi gravado.", "erro"); });
});
};
UI.loading("Procurando o serviço nas bases…");
if (typeof Analitico !== "undefined" && Analitico.carregado) { u(); return; }
var v = g._prepararAnalitico();
Analitico.carregarArquivo(v.alts).then(u, u);
};
r.retomarIA = function () { g._orcmJanelaIA(j, s); };
this._orcmJanelaIA(j, s);
};
App._escopoRelatorio = function (f, g, h) {
var i = f.plano || [], j = { casado: 0, revisar: 0, propria: 0, pendente: 0 }, k = 0;
var l = {};
var m = [];
i.forEach(function (v) {
j[v.status] = (j[v.status] || 0) + 1;
if (v.status === "propria" && v.codigo) l[v.codigo] = 1;
k += (Number(v.item.quantidade) || 0) * (Number(v.custoUnitario) || 0);
if (v.status !== "casado") m.push(v);
});
var n = { revisar: "Conferir", propria: "Composição própria", pendente: "Sem preço" };
var o = m.slice(0, 200).map(function (v) {
return "<tr><td>" + c(n[v.status] || v.status) + "</td><td>" + c(v.codigo || "") + "</td><td style=\"font-size:12px\">" + c(String(v.item.descricao).slice(0, 70)) +
'</td><td class="num">' + Util.fmtMoeda(Number(v.custoUnitario) || 0) + '</td><td class="muted" style="font-size:11px">' + c(String(v.motivo || "").slice(0, 120)) + "</td></tr>";
}).join("");
var p = f.escopoGerado || {};
var q = '<p style="font-size:13.5px;margin-top:0"><b>' + i.length + " serviços gravados no orçamento</b> — custo direto estimado " + Util.fmtMoeda(Math.round(k * 100) / 100) + " (antes do BDI).</p>" +
'<div class="flex" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">' +
'<span class="pill" style="background:#15803d;color:#fff">' + j.casado + " da base oficial</span>" +
'<span class="pill" style="background:#2e6f9e;color:#fff">' + Object.keys(l).length + " composições próprias criadas" + (j.propria > Object.keys(l).length ? " (" + j.propria + " linhas)" : "") + "</span>" +
'<span class="pill" style="background:#b45309;color:#fff">' + j.revisar + " a conferir</span>" +
(j.pendente ? '<span class="pill" style="background:#dc2626;color:#fff">' + j.pendente + " sem preço</span>" : "") +
"</div>" +
(g && g.blocos ? '<p class="muted" style="font-size:12px;margin:0 0 6px">Texto estruturado pela IA em ' + g.blocos + " parte(s)" + (g.modelo ? " (" + c(g.modelo) + ")" : "") + "." +
(g.semIA ? " <b>" + g.semIA + " parte(s) sem resposta da IA foram analisadas linha a linha</b> — nada ficou de fora." : "") + "</p>" : "") +
(p.premissas && p.premissas.length ? '<details style="margin-bottom:8px"><summary style="cursor:pointer;font-size:12.5px"><b>Premissas dos parâmetros</b> (' + p.premissas.length + ")</summary><ul style=\"font-size:12px;margin:6px 0 0 16px\">" + p.premissas.map(function (v) { return "<li>" + c(v) + "</li>"; }).join("") + "</ul></details>" : "") +
(m.length ? '<div style="max-height:320px;overflow:auto;border:1px solid var(--linha);border-radius:8px"><table class="tbl"><thead><tr><th>Situação</th><th>Código</th><th>Serviço</th><th class="num">Unitário</th><th>Por quê</th></tr></thead><tbody>' + o + "</tbody></table></div>" +
(m.length > 200 ? '<p class="muted" style="font-size:11.5px">… e mais ' + (m.length - 200) + " no arquivo.</p>" : "") : "") +
'<p class="muted" style="font-size:11.5px;margin:8px 0 0">Cada item guarda a origem do preço e a memória de cálculo da quantidade (coluna Memória). O relatório de conferência é <b>interno</b> — não vai na proposta.</p>';
var r = this;
var s = i.filter(function (v) { return v.status === "pendente"; }).length;
var t = [{ texto: b("baixar") + " Baixar relatório de conferência", classe: "ghost", onClick: function () { r._escopoBaixarRelatorio(f); } }];
if (s) t.push({ texto: b("ia") + " Precificar os " + s + " sem preço com IA", classe: "success", onClick: function () { UI.fecharModal(); r.precificarPendentesIA(); } });
t.push({ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } });
UI.modal(b("check") + " " + (h || "Orçamento gerado"), q, t);
var u = document.querySelector(".modal-bg:last-child .modal"); if (u) u.style.maxWidth = "980px";
};
App._escopoBaixarRelatorio = function (f) {
var g = f.escopoGerado || {}, h = [];
h.push("RELATÓRIO INTERNO DE CONFERÊNCIA — orçamento gerado pelo Escopo Inteligente");
h.push("Orçamento: " + (f.nome || "") + " · gerado em " + new Date(g.em || Date.now()).toLocaleString("pt-BR"));
h.push("Bases varridas: " + (f.fontes || []).join(" > "));
if (g.parametros) h.push("Parâmetros: " + JSON.stringify(g.parametros));
(g.premissas || []).forEach(function (k) { h.push("Premissa: " + k); });
h.push("");
(f.plano || []).forEach(function (k, l) {
h.push((l + 1) + ". [" + k.status.toUpperCase() + "] " + (k.codigo || "-") + " " + (k.fonte || "") + " | " + k.item.descricao + " | " + k.item.quantidade + " " + (k.item.unidade || "") +
" | unit. " + (Number(k.custoUnitario) || 0).toFixed(2) + " | " + (k.motivo || "") + (k.item.formula ? " | quantidade: " + k.item.formula : "") + ((k.avisos || []).length ? " | AVISOS: " + k.avisos.join(" / ") : ""));
});
try {
var i = new Blob([h.join("\r\n")], { type: "text/plain;charset=utf-8" });
var j = document.createElement("a"); j.href = URL.createObjectURL(i);
j.download = "conferencia-" + String(f.nome || "orcamento").replace(/[^\w\-]+/g, "_").slice(0, 40) + ".txt";
document.body.appendChild(j); j.click(); setTimeout(function () { try { URL.revokeObjectURL(j.href); j.remove(); } catch (k) {} }, 500);
} catch (k) { UI.toast("Não consegui gerar o arquivo: " + k.message, "erro"); }
};
})(typeof window !== "undefined" ? window : this);
