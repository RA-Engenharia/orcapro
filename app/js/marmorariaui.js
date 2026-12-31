/*RA:a09c8a21b7a65da2a8144d8b597858ca:5263a10bf55c0b76a40e9e21109fd6b8*/
(function (a) {
"use strict";
function b() { return a.Marmoraria; }
function c() { return a.MarmorariaPranchas; }
function d() { return a.MarmPrecos; }
function e() { return a.MarmProposta; }
function f() { return a.MarmModulo; }
function g() { return a.BIM || null; }
function h(B) { return Array.isArray(B) ? B : []; }
function i(B) { return B == null ? "" : String(B); }
function j(B) { return i(B).replace(/[&<>"]/g, function (C) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[C]; }); }
function k(B) { return "R$ " + (Math.round(B * 100) / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function l(B, C) { var D = Math.pow(10, C == null ? 2 : C); return (Math.round(B * D) / D).toFixed(C == null ? 2 : C).replace(".", ","); }
function m(B) { return B == null ? "" : String(B).replace(".", ","); }
function n(B, C) { try { if (a.UI && UI.toast) UI.toast(B, C || "ok"); } catch (D) {} }
function o(B) { try { if (a.BimShell && BimShell.status) BimShell.status(B); } catch (C) {} }
function p(B, C, D) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var E = TesteModulo.marcarArquivo(B, C, D, "marmoraria"); if (!E) return false; B = E.nome; C = E.dados; }
var F = a.document, G = C instanceof Blob ? C : new Blob([C], { type: D || "application/octet-stream" });
var H = F.createElement("a"); H.href = URL.createObjectURL(G); H.download = B; F.body.appendChild(H); H.click();
setTimeout(function () { URL.revokeObjectURL(H.href); H.remove(); }, 1500);
}
function q() { var B = {}, C = null; try { if (a.Empresa && Empresa.dados) B = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) C = Empresa.logo(); } catch (D) {} return { d: B, logo: C }; }
function r() { var B = a.Gestao, C = null; try { if (B && B._bimSel && a.Store && a.Auth) C = Store.obter(Auth.empresaId(), "obras", B._bimSel); } catch (D) {} return C || {}; }
function s(B) { return a.document ? a.document.querySelector(B) : null; }
function t(B) { return a.document ? h(Array.prototype.slice.call(a.document.querySelectorAll(B))) : []; }
function u(B) { return i(B).replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").trim(); }
var v = ["marm-ambiente", "marm-banho", "marm-cozinha", "marm-executivo", "marm-precos", "marm-orcamento"];
var w = {
_G: null,
CMDS: v,
registrar: function (B, C) {
var D = a.BimRibbon, E = this;
if (!D || !B || !b()) return false;
this._G = C || null;
D.acrescentar("arquitetura", "Arquitetura", "Marmoraria", [
{ id: "marm-ambiente", rotulo: "Ambiente\npelas medidas", icone: "parede", grande: true, dica: "As quatro paredes de um cômodo retangular pela largura × profundidade de dentro. Depois clique na parede para colocar a bancada." },
{ id: "marm-banho", rotulo: "Bancada de\nbanheiro", icone: "familia", grande: true, dica: "Bancada de pedra com cuba e torneira (o conjunto): o tampo já sai recortado pelo gabarito da cuba, com saia, rodabanca e os pontos de água e esgoto na parede. Clique na parede. Troque a pedra, a cuba e a torneira em Propriedades." },
{ id: "marm-cozinha", rotulo: "Bancada de\ncozinha", icone: "familia", grande: true, dica: "Bancada de cozinha em pedra com cuba de inox (embutir, por baixo ou de sobrepor) e torneira de mesa ou de parede." },
{ id: "marm-executivo", rotulo: "Executivo de\nmarmoraria", icone: "lista", grande: true, dica: "Uma folha por bancada do modelo: planta da peça cotada a partir das bordas, furos e cortes, vista frontal, detalhe da borda, plano de chapa e lista de peças, com o carimbo. PDF e DXF." },
{ id: "marm-precos", rotulo: "Tabela de\npreços", icone: "calculadora", grande: true, dica: "Os SEUS preços: R$/m² por pedra, R$/m de cada acabamento de borda, furo, recorte de cuba, cuba fornecida, mão-francesa, instalação, frete, perda de chapa, margem e desconto. Importa e exporta planilha." },
{ id: "marm-orcamento", rotulo: "Orçamento e\nproposta", icone: "calculadora", grande: true, dica: "O orçamento de cada bancada do modelo com a sua tabela de preços e a proposta em PDF com a sua marca e o executivo anexo." }
]);
v.forEach(function (F) { if (D._EXCLUSIVOS && D._EXCLUSIVOS.indexOf(F) < 0 && (F === "marm-banho" || F === "marm-cozinha")) D._EXCLUSIVOS.push(F); });
B["marm-ambiente"] = function () { return E.porta("ambiente", function () { return E.ambiente(); }); };
B["marm-banho"] = function () { return E.porta("bancada", function () { return E.colocar("ra-marm-bancada-banho", "b120"); }); };
B["marm-cozinha"] = function () { return E.porta("bancada", function () { return E.colocar("ra-marm-bancada-cozinha", "c160"); }); };
B["marm-executivo"] = function () { return E.porta("executivo", function () { return E.executivo(); }); };
B["marm-precos"] = function () { return E.porta("precos", function () { return E.precos(); }); };
B["marm-orcamento"] = function () { return E.porta("orcamento", function () { return E.orcamento(); }); };
return true;
},
porta: function (B, C) {
var D = f(), E = D ? D.guarda(B) : { ok: false, motivo: "módulo não carregado" };
if (E.ok) { try { if (a.TesteModulo && E.motivo === "teste-1h") TesteModulo.tocar("marmoraria"); } catch (F) {} return C(); }
this.oferta(E);
return false;
},
oferta: function (B) {
if (B && B.teste1h && a.TesteModuloUI) { try { return TesteModuloUI.oferta("marmoraria"); } catch (J) {} }
var C = f(), D = (B && B.oferta) || (C && C.OFERTA) || {}, E = this;
var F = false; try { F = !!(a.Modela && Modela.status && Modela.status().play); } catch (J) { F = false; }
var G = '<div style="font-size:13px;line-height:1.5;max-width:560px">' + (B && B.demo ? '<p data-marm-demo style="margin:0 0 10px;padding:8px 10px;border:1px solid #f3c77a;background:#fff8e6;border-radius:6px;color:#7a4b00"><b>Demonstração: exportar está bloqueado.</b> ' + j(B.motivo) + "</p>" : "") + '<p style="margin:0 0 8px"><b>' + j(D.subtitulo) + "</b></p><ul style=\"margin:0 0 10px 18px;padding:0\">" +
h(D.itens).map(function (J) { return "<li>" + j(J) + "</li>"; }).join("") + "</ul><p class=\"muted\" style=\"margin:0 0 8px\">" + j(D.semOrcapro) + "</p>" +
'<div id="marm-oferta-venda" class="muted">' + (B && B.testeEncerrado ? "O seu teste de 7 dias terminou. " : "") + j(F ? "Este aplicativo não faz contratações. Quando o módulo for liberado para a sua conta, ele aparece aqui sozinho." : D.vendaFechada) + "</div></div>";
var H = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (B && B.podeTestar) H.unshift({ texto: "Começar o teste de 7 dias", classe: "primary", onClick: function () { C.iniciarTeste(function () {}); UI.fecharModal(); n("Teste de 7 dias do módulo Marmoraria começado.", "ok"); } });
if (a.UI && UI.modal) UI.modal(D.titulo || "Módulo Marmoraria", G, H);
try {
var I = !F && a.Modela && Modela._servidor ? Modela._servidor() : "";
if (I && a.fetch && C) a.fetch(I + "/api/modela/oferta", { cache: "no-store" }).then(function (J) { return J.json(); }).then(function (J) {
var K = C.planosAVenda(J), L = s("#marm-oferta-venda"); if (!K.length || !L) return;
L.innerHTML = K.map(function (M) { return '<p style="margin:0 0 6px">' + j(a.Modela && Modela.textoPlano ? Modela.textoPlano(M) : M.nome + " — " + k(M.valor) + " " + (M.periodo || "")) + '</p><a class="btn primary" target="_blank" rel="noopener" href="' + j(I + "/modelagem?plano=" + encodeURIComponent(M.id)) + '">Comprar a Marmoraria</a>'; }).join(" ");
}, function () {});
} catch (J) {}
return false;
},
colocar: function (B, C) {
var D = g(), E = this._G; if (!D || !D.editarArmar) return false;
this._catalogo();
try { if (E && E._famSync) E._famSync(); else if (a.FamiliaUI && FamiliaUI._sincronizarVisor) FamiliaUI._sincronizarVisor(); } catch (F) {}
D.editarArmar("familia", { famId: B, tipoId: C, inst: {} });
o("Clique na parede onde fica a bancada (o fundo encosta nela; Espaço gira 90°). Depois troque a pedra, a cuba e a torneira em Propriedades.");
return true;
},
_catalogo: function () { try { if (d()) d().tabela(); } catch (B) {} },
paredesDoAmbiente: function (B, C, D) {
D = D || {}; var E = D.espessura > 0 ? D.espessura : 0.15, F = D.altura > 0 ? D.altura : 2.8, G = D.base || 0, H = D.x || 0, I = D.z || 0, J = E / 2;
var K = a.BimEdit; if (!K || !K.parede || !(B > 0.3) || !(C > 0.3)) return [];
var L = [[-J, -J, B + J, -J], [B + J, -J, B + J, C + J], [B + J, C + J, -J, C + J], [-J, C + J, -J, -J]], M = "MA" + Date.now().toString(36);
return L.map(function (N, O) { return { op: "criar", id: M + O, caixa: K.parede({ x: H + N[0], z: I + N[1] }, { x: H + N[2], z: I + N[3] }, E, F, G) }; }).filter(function (N) { return N.caixa; });
},
ambiente: function () {
var B = this;
var C = '<div style="display:grid;grid-template-columns:auto 120px;gap:8px 12px;align-items:center;font-size:13px">' +
'<label for="marm-amb-l">Largura de dentro (m)</label><input id="marm-amb-l" class="input" inputmode="decimal" value="2,40">' +
'<label for="marm-amb-p">Profundidade de dentro (m)</label><input id="marm-amb-p" class="input" inputmode="decimal" value="2,00">' +
'<label for="marm-amb-a">Altura das paredes (m)</label><input id="marm-amb-a" class="input" inputmode="decimal" value="2,80">' +
'<label for="marm-amb-e">Espessura das paredes (m)</label><input id="marm-amb-e" class="input" inputmode="decimal" value="0,15"></div>' +
'<p class="muted" style="font-size:12px;margin:10px 0 0">Meça de face a face, por dentro. Depois use Bancada de banheiro ou de cozinha e clique na parede.</p>';
UI.modal("Ambiente pelas medidas", C, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar as paredes", classe: "primary", onClick: function () {
var D = d().numU, E = D(s("#marm-amb-l").value), F = D(s("#marm-amb-p").value), G = D(s("#marm-amb-a").value), H = D(s("#marm-amb-e").value);
if (!(E > 0.3) || !(F > 0.3)) { n("Informe a largura e a profundidade em metros (mais de 0,30 m).", "aviso"); return; }
UI.fecharModal(); B.criarAmbiente(E, F, { altura: G, espessura: H });
} }]);
return true;
},
criarAmbiente: function (B, C, D) {
var E = g(); if (!E || !E.editarAplicar) return { ok: false };
D = D || {}; D.base = E.editarBase ? E.editarBase() : 0;
try { var F = E.pavimentos2d && E.pavimentos2d().caixa; if (F && F.max && isFinite(F.max[0])) { D.x = Math.round((F.max[0] + 2) * 100) / 100; D.z = Math.round(F.min[2] * 100) / 100; } } catch (H) {}
var G = this.paredesDoAmbiente(B, C, D);
if (!G.length) return { ok: false };
E.editarAplicar(E.editarOps().concat(G));
try { if (E.enquadrarUids) E.enquadrarUids(G.map(function (H) { return "edit:" + H.id; })); } catch (H) {}
o("Ambiente de " + l(B) + " × " + l(C) + " m criado. Agora: Bancada de banheiro ou de cozinha e clique na parede.");
return { ok: true, ids: G.map(function (H) { return H.id; }) };
},
estado: function () { var B = g(), C = B && B.editarEstado ? B.editarEstado() : null; return C ? C.estado : null; },
avaliar: function (B, C, D) {
var E = g(); if (E && E.familiaAvaliar) { var F = E.familiaAvaliar(B, C, D); if (F) return F; }
var G = a.FamiliasRA && FamiliasRA.obter(B, true); return G && a.Familia ? Familia.avaliar(G, C, D) : null;
},
bancadas: function () {
var B = this.estado(), C = this, D = [];
h(B && B.familias).filter(function (E) { return b().ehMarmoraria(E.famId); }).forEach(function (E, F) {
var G = C.avaliar(E.famId, E.tipoId, E.inst); if (!G || !G.valores) return;
var H = /cozinha/.test(E.famId) ? "cozinha" : "banheiro";
D.push({ rotulo: "B" + (F + 1), nome: (H === "cozinha" ? "Bancada de cozinha" : "Bancada de banheiro") + " (" + E.id + ")", id: E.id, def: b().montar(G.valores, { ambiente: H }) });
});
return D;
},
mostrar3d: function (B) {
var C = g(), D = this.bancadas(), E = D.filter(function (F) { return F.id === B || F.rotulo === B; })[0];
if (!C || !E) return false;
try { UI.fecharModal(); } catch (F) {}
try { if (a.Gestao && Gestao._bimVxAtivar) Gestao._bimVxAtivar("3d"); } catch (F) {}
try { if (C.selecionar) C.selecionar(["edit:" + E.id]); } catch (F) {}
try { if (C.enquadrarUids) C.enquadrarUids(["edit:" + E.id]); } catch (F) {}
o(E.rotulo + " — " + E.nome + ": selecionada. Troque a pedra, a cuba e a torneira em Propriedades.");
return true;
},
opcoes: function () {
var B = q(), C = r(), D = C.clienteNome || C.cliente || "";
return { obra: C.nome || "", local: C.endereco || C.local || "", contratante: D, proprietario: D, empresa: B.d && B.d.nome ? B.d : "", responsavel: B.d.responsavel || "", registro: B.d.crea || "", logo: B.logo || null, codigo: "MAR", revisao: "R00", data: new Date().toISOString().slice(0, 10) };
},
executivo: function () {
var B = this.bancadas();
if (!B.length) { n("Nenhuma bancada de pedra no modelo. Use Bancada de banheiro ou Bancada de cozinha.", "aviso"); return false; }
var C = this.opcoes(), D = c().gerar(B, C), E = this, F = !!(f() && f().soMarmoraria());
this._ultimo = { r: D, bs: B, op: C };
var G = '<div data-modal-largo style="font-size:12.5px;max-height:72vh;overflow:auto">';
G += '<div style="display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap"><button class="btn" data-marm="pdf">PDF das folhas</button><button class="btn" data-marm="dxf">DXF das folhas</button><button class="btn primary" data-marm="orcamentoDoExecutivo">Orçamento e proposta</button></div>';
D.folhas.forEach(function (J) { G += '<div style="border:1px solid #ccc;margin:6px 0;background:#fff">' + J.svg.replace(/width="\d+mm" height="\d+mm"/, 'width="100%" height="auto"') + "</div>"; });
if (!F) {
var H = B.map(function (J) { return { b: J, o: b().orcamento(J.def) }; }), I = 0;
H.forEach(function (J) {
G += "<h4 style=\"margin:12px 0 4px\">Orçamento de referência — " + j(J.b.rotulo) + " " + j(J.b.nome) + "</h4><table class=\"tabela\" style=\"width:100%\"><tr><th>Código</th><th>Descrição</th><th>Un</th><th>Quant.</th><th>Unitário</th><th>Total</th></tr>";
J.o.itens.forEach(function (K) { G += "<tr><td>" + j(K.codigo) + "</td><td>" + j(K.descricao) + '<div class="muted" style="font-size:11px">' + j(K.fonte) + "</div>" + (K.provisorio ? '<div style="font-size:11px;color:#b45309;font-weight:600">' + j(K.obs || "PREÇO PROVISÓRIO") + "</div>" : "") + "</td><td>" + j(K.unidade) + "</td><td>" + j(String(K.quantidade).replace(".", ",")) + "</td><td>" + k(K.unitario) + "</td><td>" + k(K.total) + "</td></tr>"; });
G += "<tr><td></td><td><b>Total</b></td><td></td><td></td><td></td><td><b>" + k(J.o.total) + "</b></td></tr></table>";
I += J.o.total;
});
G += "<p><b>Total de referência da marmoraria e metais: " + k(I) + "</b> (" + j(H[0].o.fonteSinapi) + ")</p>";
}
if (D.avisos.length) G += '<details><summary>Avisos (' + D.avisos.length + ")</summary><ul>" + D.avisos.map(function (J) { return "<li>" + j(J) + "</li>"; }).join("") + "</ul></details>";
G += "</div>";
if (a.UI && UI.modal) {
UI.modal("Executivo de marmoraria", G, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
setTimeout(function () { t("[data-marm]").forEach(function (J) { J.onclick = function () { E[J.getAttribute("data-marm")](); }; }); }, 0);
}
return D;
},
orcamentoDoExecutivo: function () { return this.porta("orcamento", this.orcamento.bind(this)); },
pdf: function () {
var B = this._ultimo; if (!B) return;
var C = c().htmlImpressao(B.r.folhas, "Executivo de marmoraria", { imprimir: true });
if (a.TesteModulo && TesteModulo.marcarHtml) { C = TesteModulo.marcarHtml(C, "marmoraria"); if (C == null) return; }
var D = a.open("", "_blank");
if (D && !D.closed) { D.document.open(); D.document.write(C); D.document.close(); } else p("Executivo de marmoraria.html", C, "text/html");
},
dxf: function () {
var B = this._ultimo; if (!B) return;
var C = c().dxf(B.r, B.op), D = C.arquivos || [];
if (a.BimBcf && BimBcf.zipEscrever && D.length > 1) { var E = {}; D.forEach(function (F) { E[F.nome] = F.texto; }); p("Executivo de marmoraria - DXF.zip", BimBcf.zipEscrever(E), "application/zip"); }
else D.forEach(function (F) { p(F.nome, F.texto, "application/dxf"); });
n("DXF gerado. Para DWG: abra no AutoCAD e salve como DWG.", "ok");
},
precos: function (B) {
var C = d(), D = C.tabela(), E = C.linhas(D), F = this, G = {}, H = [];
E.forEach(function (N) { if (!G[N.grupo]) { G[N.grupo] = []; H.push(N.grupo); } G[N.grupo].push(N); });
var I = D.param, J = C.MODOS;
function K(N, O, P) { return '<select class="input" data-marm-par="' + N + '"><option value="">— escolha —</option>' + Object.keys(O).map(function (Q) { return '<option value="' + Q + '"' + (P === Q ? " selected" : "") + ">" + j(O[Q]) + "</option>"; }).join("") + "</select>"; }
function L(N, O, P) { return '<input class="input" style="width:110px" inputmode="decimal" data-marm-par="' + N + '" value="' + j(m(O)) + '" placeholder="' + j(P || "") + '">'; }
var M = '<div data-modal-largo style="font-size:12.5px;max-height:70vh;overflow:auto">';
M += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><button class="btn" data-marm-acao="exportar">Exportar planilha (.xlsx)</button><label class="btn" style="cursor:pointer">Importar planilha<input type="file" accept=".xlsx,.xls" data-marm-acao="importar" style="display:none"></label><button class="btn" data-marm-acao="novaPedra">Cadastrar pedra</button>' +
'<span class="muted" style="align-self:center">Tudo começa vazio: o que não tiver preço aparece no orçamento como "preencha". Salva sozinho.</span></div>';
M += '<h4 style="margin:8px 0 4px">Parâmetros do orçamento</h4><div style="display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center">' +
"<label>Instalação</label><div>" + K("instalacaoModo", J.instalacao, I.instalacaoModo) + " " + L("instalacaoValor", I.instalacaoValor, "R$") + "</div>" +
"<label>Frete</label><div>" + K("freteModo", J.frete, I.freteModo) + " " + L("freteValor", I.freteValor, "R$ ou R$/km") + " " + L("freteKm", I.freteKm, "km padrão") + "</div>" +
"<label>Perda da chapa</label><div>" + K("perdaModo", J.perda, I.perdaModo) + " " + L("perdaPct", I.perdaPct, "%") + "</div>" +
"<label>Margem / BDI (%)</label><div>" + L("bdiPct", I.bdiPct, "%") + ' <span class="muted">0 se a margem já está nos preços</span></div>' +
"<label>Desconto (%)</label><div>" + L("descontoPct", I.descontoPct, "%") + "</div>" +
"<label>Validade (dias)</label><div>" + L("validadeDias", I.validadeDias, "dias") + "</div>" +
"<label>Prazo de entrega (dias)</label><div>" + L("prazoDias", I.prazoDias, "dias") + "</div>" +
'<label>Condições de pagamento</label><div><input class="input" style="width:100%" data-marm-par="pagamento" value="' + j(I.pagamento) + '" placeholder="ex.: 50% na aprovação e 50% na instalação"></div>' +
'<label>Observações da proposta</label><div><input class="input" style="width:100%" data-marm-par="observacoes" value="' + j(I.observacoes) + '"></div></div>';
H.forEach(function (N) {
var O = /^Pedras/.test(N);
M += '<h4 style="margin:12px 0 4px">' + j(N) + '</h4><table class="tabela" style="width:100%"><tr><th>Item</th><th>Un</th><th>' + (O ? "R$/m² (20 mm)" : "Preço (R$)") + "</th>" + (O ? "<th>R$/m² (30 mm)</th>" : "<th>Não fornecemos</th>") + "</tr>";
G[N].forEach(function (P) {
M += '<tr data-marm-linha="' + j(P.id) + '"><td>' + j(P.rotulo) + (P.sub ? ' <span class="muted" style="font-size:11px">' + j(P.sub) + "</span>" : "") + "</td><td>" + j(P.unidade) + "</td>" +
'<td><input class="input" style="width:100px" inputmode="decimal" data-marm-campo="valor" value="' + j(m(P.valor)) + '"' + (P.fora ? " disabled" : "") + "></td>" +
(O ? '<td><input class="input" style="width:100px" inputmode="decimal" data-marm-campo="valor30" value="' + j(m(P.valor30)) + '"></td>'
: "<td>" + (P.podeFora ? '<input type="checkbox" data-marm-campo="fora"' + (P.fora ? " checked" : "") + ">" : "") + "</td>") + "</tr>";
});
M += "</table>";
});
M += "</div>";
UI.modal("Tabela de preços da marmoraria", M, [{ texto: "Ver o orçamento", classe: "primary", onClick: function () { UI.fecharModal(); F.porta("orcamento", function () { return F.orcamento(); }); } },
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
setTimeout(function () { F._ligarPrecos(B); }, 0);
return true;
},
_ligarPrecos: function (B) {
var C = d(), D = this;
t("[data-marm-linha] [data-marm-campo]").forEach(function (I) {
I.addEventListener("change", function () {
var J = I.closest("[data-marm-linha]"), K = J.getAttribute("data-marm-linha"), L = C.tabela(), M = JSON.parse(JSON.stringify(L.linhas[K] || { id: K, tipo: /^pedra/.test(K) ? "pedra" : "servico" }));
var N = I.getAttribute("data-marm-campo");
if (N === "fora") { M.fora = !!I.checked; var O = J.querySelector('[data-marm-campo="valor"]'); if (O) O.disabled = M.fora; }
else { var P = C.numU(I.value); if (I.value.trim() && (P == null || P < 0)) { n("Preço inválido: use número (ex.: 450,00).", "aviso"); I.value = m(M[N]); return; } M[N] = P; }
var Q = C.gravar(M); if (!Q.ok) n("Não salvou: " + Q.motivo, "erro"); else D._salvo();
});
});
t("[data-marm-par]").forEach(function (I) {
I.addEventListener("change", function () {
var J = C.tabela(), K = JSON.parse(JSON.stringify(J.param)), L = I.getAttribute("data-marm-par");
if (I.tagName === "SELECT" || L === "pagamento" || L === "observacoes") K[L] = I.value;
else { var M = C.numU(I.value); if (I.value.trim() && (M == null || M < 0)) { n("Valor inválido: use número.", "aviso"); I.value = m(K[L]); return; } K[L] = M; }
K.id = C.PARAM_ID; K.tipo = "param";
var N = C.gravar(K); if (!N.ok) n("Não salvou: " + N.motivo, "erro"); else D._salvo();
});
});
var E = s('[data-marm-acao="exportar"]'); if (E) E.onclick = function () { D.exportarXlsx(); };
var F = s('[data-marm-acao="importar"]'); if (F) F.onchange = function () { if (F.files && F.files[0]) D.importarXlsx(F.files[0]); };
var G = s('[data-marm-acao="novaPedra"]'); if (G) G.onclick = function () { D.novaPedra(); };
if (B) {
var H = B.campo && B.chave === "_param" ? s('[data-marm-par="' + B.campo + '"]') : s('[data-marm-linha="' + (a.CSS && CSS.escape ? CSS.escape(B.chave) : B.chave) + '"] [data-marm-campo="' + (B.campo || "valor") + '"]');
if (H) { try { H.scrollIntoView({ block: "center" }); } catch (I) {} H.focus(); H.style.outline = "2px solid #c00000"; }
}
},
_salvo: function () { o("Tabela de preços salva."); },
novaPedra: function () {
var B = d(), C = this;
var D = '<div style="display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:center;font-size:13px">' +
'<label>Nome comercial</label><input id="marm-np-nome" class="input" placeholder="ex.: Branco Itaúnas">' +
'<label>Tipo</label><select id="marm-np-tipo" class="input"><option value="granito">Granito</option><option value="marmore">Mármore</option><option value="quartzo">Quartzo</option><option value="sinterizado">Sinterizado / porcelanato</option></select>' +
'<label>Cor (para o 3D)</label><input id="marm-np-cor" type="color" value="#8a8580">' +
'<label>Chapa (mm)</label><div><input id="marm-np-cl" class="input" style="width:90px" placeholder="comprimento"> × <input id="marm-np-cp" class="input" style="width:90px" placeholder="largura"></div>' +
'<label>R$/m² (20 mm)</label><input id="marm-np-v" class="input" inputmode="decimal"><label>R$/m² (30 mm)</label><input id="marm-np-v30" class="input" inputmode="decimal"></div>';
UI.modal("Cadastrar pedra", D, [{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); C.precos(); } },
{ texto: "Cadastrar", classe: "primary", onClick: function () {
var E = i(s("#marm-np-nome").value).trim(); if (!E) { n("Dê o nome comercial da pedra.", "aviso"); return; }
var F = B.novaPedra(E, { tipoPedra: s("#marm-np-tipo").value, cor: s("#marm-np-cor").value, chapaL: s("#marm-np-cl").value, chapaP: s("#marm-np-cp").value, valor: s("#marm-np-v").value, valor30: s("#marm-np-v30").value });
var G = B.gravar(F); if (!G.ok) { n("Não salvou: " + G.motivo, "erro"); return; }
B.tabela(); UI.fecharModal(); n("Pedra " + E + " cadastrada — já aparece na lista de Pedra das Propriedades.", "ok"); C.precos();
} }]);
},
exportarXlsx: function () {
var B = d(), C = B.planilha(B.tabela()), D = q().d;
if (!a.Excel || !Excel.ensureExcelJS) { n("O gerador de planilha não carregou.", "erro"); return; }
Excel.ensureExcelJS(function () {
var E = new a.ExcelJS.Workbook();
C.abas.forEach(function (F) {
var G = E.addWorksheet(F.nome);
F.linhas.forEach(function (I) { G.addRow(I); });
var H = G.getRow(1); H.font = { bold: true, color: { argb: "FFFFFFFF" } }; H.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF5E5348" } };
G.views = [{ state: "frozen", ySplit: 1 }];
G.columns.forEach(function (I, J) { I.width = J === 0 ? 34 : (J === 2 || (F.nome === "Parâmetros" && J === 0) ? 46 : 18); });
if (F.nome === "Preços") { G.getColumn(5).numFmt = "#,##0.00"; G.getColumn(6).numFmt = "#,##0.00"; G.getColumn(1).hidden = false; }
});
E.xlsx.writeBuffer().then(function (F) { p(u("Tabela de preços - " + (D.nome || "marmoraria")) + ".xlsx", new Blob([F], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" })); n("Planilha exportada. Preencha a coluna Preço e importe de volta.", "ok"); });
});
},
importarXlsx: function (B) {
var C = d(), D = this;
Excel.ensureSheetJS(function () {
var E = new FileReader();
E.onload = function () {
var F = { registros: [], avisos: [] };
try {
var G = a.XLSX.read(new Uint8Array(E.result), { type: "array" });
var H = G.SheetNames.map(function (J) { return { nome: J, linhas: a.XLSX.utils.sheet_to_json(G.Sheets[J], { header: 1, defval: "", raw: true }) }; });
F = C.daPlanilha(H, C.tabela());
} catch (J) { n("Não consegui ler a planilha: " + J.message, "erro"); return; }
var I = 0; F.registros.forEach(function (J) { var K = C.gravar(J); if (K.ok && !K.igual) I++; });
C.tabela();
UI.fecharModal(); D.precos();
n(I + " linha(s) atualizada(s)" + (F.avisos.length ? " · " + F.avisos.length + " aviso(s): " + F.avisos.slice(0, 2).join("; ") : ""), F.avisos.length ? "aviso" : "ok");
};
E.readAsArrayBuffer(B);
});
},
_km: null,
calcular: function () {
var B = this.bancadas(), C = d().tabela();
return { bs: B, t: C, o: d().orcar(B, C, { km: this._km }) };
},
orcamento: function () {
var B = this.calcular(), C = B.o, D = this;
if (!B.bs.length) { n("Nenhuma bancada de pedra no modelo. Use Ambiente pelas medidas e depois Bancada de banheiro ou de cozinha.", "aviso"); return false; }
this._ultOrc = B;
var E = '<div data-modal-largo style="font-size:12.5px;max-height:70vh;overflow:auto">';
if (C.pendencias.length) {
E += '<div style="border:1px solid #f0b4b4;background:#fff5f5;border-radius:6px;padding:8px 10px;margin-bottom:10px"><b style="color:#a40000">Falta preencher ' + C.pendencias.length + " item(ns) da sua tabela de preços</b> — sem eles o total não fecha (nenhum preço é inventado).<ul style=\"margin:6px 0 0 16px;padding:0\">" +
C.pendencias.map(function (G, H) { return "<li style=\"margin:3px 0\">" + j(G.texto) + (G.bancadas.length ? ' <span class="muted">(' + j(G.bancadas.join(", ")) + ")</span>" : "") +
' <button class="btn sm" data-marm-pend="corrigir" data-n="' + H + '">Corrigir</button>' + (G.bancadas.length ? ' <button class="btn sm ghost" data-marm-pend="ver" data-n="' + H + '">Mostrar no 3D</button>' : "") + "</li>"; }).join("") + "</ul></div>";
}
if (C.avisos && C.avisos.length) E += '<div data-marm-aviso style="border:1px solid #f3c77a;background:#fff8e6;border-radius:6px;padding:8px 10px;margin-bottom:10px;color:#7a4b00">' + C.avisos.map(j).join("<br>") + "</div>";
C.bancadas.forEach(function (G) {
E += '<h4 style="margin:10px 0 4px">' + j(G.rotulo) + " — " + j(G.nome) + ' <button class="btn sm ghost" data-marm-ver="' + j(G.rotulo) + '">Mostrar no 3D</button></h4><div class="muted">' + j(G.pedra) + ", " + l(G.L) + " × " + l(G.P) + " m, e = " + Math.round(G.e * 1000) + " mm, " + l(G.m2, 3) + " m²</div>" +
'<table class="tabela" style="width:100%"><tr><th>Item</th><th>Un</th><th>Quant.</th><th>Unitário</th><th>Total</th></tr>' +
G.itens.map(function (H) { var I = H.quantidadeCobrada != null ? H.quantidadeCobrada : H.quantidade; return "<tr><td>" + j(H.descricao) + (H.obs ? ' <span class="muted">(' + j(H.obs) + ")</span>" : "") + "</td><td>" + j(H.unidade === "m2" ? "m²" : H.unidade) + "</td><td>" + l(I, H.unidade === "un" ? 0 : 3) + "</td><td>" + (H.pendente ? '<b style="color:#c00000">preencha</b>' : k(H.unitario)) + "</td><td>" + (H.pendente ? "—" : k(H.total)) + "</td></tr>"; }).join("") +
"<tr><td><b>Total " + j(G.rotulo) + "</b></td><td></td><td></td><td></td><td><b>" + k(G.total) + "</b></td></tr></table>";
});
var F = C.frete && C.frete.modo === "km" ? ' <label>distância desta obra (km) <input class="input" style="width:80px" data-marm-km value="' + j(m(this._km != null ? this._km : C.param.freteKm)) + '"></label>' : "";
E += '<h4 style="margin:12px 0 4px">Resumo</h4><table class="tabela" style="width:100%"><tr><td>Bancadas</td><td style="text-align:right">' + k(C.subtotal) + "</td></tr>" +
"<tr><td>" + j(C.frete.texto || "Frete") + F + '</td><td style="text-align:right">' + k(C.frete.valor) + "</td></tr>" +
"<tr><td>Margem / BDI (" + l(C.bdiPct, 1) + ' %)</td><td style="text-align:right">' + k(C.bdiValor) + "</td></tr>" +
(C.descontoValor ? "<tr><td>Desconto (" + l(C.descontoPct, 1) + ' %)</td><td style="text-align:right">− ' + k(C.descontoValor) + "</td></tr>" : "") +
"<tr><td><b>Total" + (C.completo ? "" : " (parcial — faltam preços)") + '</b></td><td style="text-align:right"><b>' + k(C.total) + "</b></td></tr></table>";
if (C.plano && C.plano.length) E += '<p class="muted">Plano de chapa: ' + C.plano.map(function (G) { return j(G.pedra) + " " + (G.ok ? G.nChapas + " chapa(s), aproveitamento " + l(G.aproveitamento, 1) + " %" : "não fechou"); }).join(" · ") + "</p>";
if (C.naoIncluso.length) E += '<p class="muted">Não incluso (marcado na tabela): ' + j(C.naoIncluso.join(", ")) + "</p>";
E += "</div>";
UI.modal("Orçamento da marmoraria", E, [
{ texto: "Gerar proposta (PDF)", classe: "primary", onClick: function () { D.porta("proposta", function () { return D.proposta(); }); } },
{ texto: "Tabela de preços", classe: "", onClick: function () { UI.fecharModal(); D.precos(); } },
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
setTimeout(function () {
t("[data-marm-pend]").forEach(function (H) { H.onclick = function () { var I = C.pendencias[Number(H.getAttribute("data-n"))]; if (!I) return; if (H.getAttribute("data-marm-pend") === "ver") D.mostrar3d(I.bancadas[0]); else { UI.fecharModal(); D.precos({ chave: I.chave, campo: I.campo }); } }; });
t("[data-marm-ver]").forEach(function (H) { H.onclick = function () { D.mostrar3d(H.getAttribute("data-marm-ver")); }; });
var G = s("[data-marm-km]"); if (G) G.onchange = function () { D._km = d().numU(G.value); D.orcamento(); };
}, 0);
return C;
},
_logoJpeg: function (B) {
var C = q().logo, D = a.document;
if (!C || !D) { B(null); return; }
var E = new Image();
E.onload = function () {
try {
var F = E.naturalWidth || E.width, G = E.naturalHeight || E.height, H = Math.min(1, 600 / Math.max(F, G)), I = D.createElement("canvas");
I.width = Math.max(1, Math.round(F * H)); I.height = Math.max(1, Math.round(G * H));
var J = I.getContext("2d"); J.fillStyle = "#ffffff"; J.fillRect(0, 0, I.width, I.height); J.drawImage(E, 0, 0, I.width, I.height);
var K = I.toDataURL("image/jpeg", 0.9);
B({ jpeg: K.split(",")[1], pxW: I.width, pxH: I.height, dataURI: K });
} catch (L) { B(null); }
};
E.onerror = function () { B(null); };
E.src = C;
},
dadosProposta: function (B) {
var C = q(), D = r(), E = d(), F = E._eid(), G = [];
try { G = h(Store.listar(F, E.ENT_PROPOSTAS)); } catch (I) {}
var H = E.numeroProposta(G, D.id || "", Date.now());
return { empresa: C.d, cliente: D.clienteNome || D.cliente || "", obra: D.nome || "", local: D.endereco || D.local || "", numero: H.numero, idProposta: H.id, obraId: D.id || "", data: new Date().toISOString().slice(0, 10), param: B.param,
credito: (a.Empresa && Empresa.docsCfg && Empresa.docsCfg().creditos && Empresa.creditoTexto) ? Empresa.creditoTexto() : "" };
},
gerarPdf: function (B) {
var C = this.calcular(), D = this;
if (!C.bs.length) { n("Nenhuma bancada de pedra no modelo.", "aviso"); B(null); return; }
var E = this.dadosProposta(C.o), F = [];
try { F = c().gerar(C.bs, this.opcoes()).folhas.map(function (G) { return G.svg; }); } catch (G) {}
this._logoJpeg(function (G) {
E.logo = G;
var H = e().pdf(C.o, E, F);
H.numero = E.numero; H.dados = E; H.orc = C.o;
try {
var I = d(); Store.salvar(I._eid(), I.ENT_PROPOSTAS, { id: E.idProposta, obraId: E.obraId, numero: E.numero, cliente: E.cliente, total: C.o.total, completo: C.o.completo, bancadas: C.bs.length, geradaEm: new Date().toISOString() });
} catch (J) {}
D._ultPdf = H;
B(H);
});
},
proposta: function () {
var B = this;
this.gerarPdf(function (C) {
if (!C || !C.ok) { if (C) n("A proposta não foi gerada: " + C.motivo, "erro"); return; }
p(u("Proposta " + C.numero + (C.dados.cliente ? " - " + C.dados.cliente : "")) + ".pdf", C.bytes, "application/pdf");
if (C.placeholders.length) n("Proposta " + C.numero + " gerada com " + C.placeholders.length + " campo(s) em vermelho para completar: " + C.placeholders.slice(0, 4).join(", ") + (C.placeholders.length > 4 ? "…" : "") + ". Complete em ⚙ Empresa e na Tabela de preços.", "aviso");
else n("Proposta " + C.numero + " gerada (" + C.paginas + " páginas, executivo anexo).", "ok");
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("marmoraria", "proposta", { numero: C.numero, total: C.orc.total }); } catch (D) {}
});
return true;
}
};
var x = ["colocar", "ambiente", "criarAmbiente", "executivo", "pdf", "dxf", "precos", "novaPedra", "exportarXlsx", "importarXlsx", "orcamento", "gerarPdf", "proposta"];
var y = { pdf: 1, dxf: 1, exportarXlsx: 1, gerarPdf: 1, proposta: 1 };
function z() { try { return !!(a.App && App._trialBloqueado && App._trialBloqueado()); } catch (B) { return false; } }
function A(B) {
var C = null; try { C = B.estado(); } catch (E) {}
var D = (C && C.teste) || {};
return { ok: false, demo: true, oferta: B.OFERTA, motivo: "Na demonstração você modela e vê o orçamento na tela; a proposta em PDF, a planilha e o executivo (PDF/DXF) saem com o teste de 7 dias ou com o módulo.",
podeTestar: !!D.disponivel && !(C && C.play), testeEncerrado: !!D.encerrado };
}
w.PUBLICAS = x;
w.SAIDAS = Object.keys(y);
x.forEach(function (B) {
var C = w[B];
if (typeof C !== "function") return;
w[B] = function () {
var D = this, E = arguments, F = typeof E[E.length - 1] === "function" ? E[E.length - 1] : null;
var G = f(), H = G ? G.guarda(B) : { ok: false, motivo: "módulo não carregado" };
if (!H.ok) { D.oferta(H); if (F && B === "gerarPdf") F(null); return false; }
if (H.motivo === "teste-1h") { try { if (a.TesteModulo) TesteModulo.tocar("marmoraria"); } catch (I) {} }
if (y[B] && H.motivo === "demo") { D.oferta(A(G)); if (F && B === "gerarPdf") F(null); return false; }
if (y[B] && z()) { try { if (App._avisoTrial) App._avisoTrial(); } catch (I) {} if (F && B === "gerarPdf") F(null); return false; }
return C.apply(D, E);
};
});
a.MarmorariaUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
