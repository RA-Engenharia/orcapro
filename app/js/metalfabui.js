/*RA:a594f704284ec7e3c5b4c8d8289a0ebb:6a94e018ca1561e150c826f674a5a598*/
(function (a) {
"use strict";
function b() { return a.BimMetalUI; }
function c() { return a.BimMetalFab; }
function d() { return a.BimMetalCorte; }
function e() { return a.BimMetalPlanif; }
function f() { return a.BimMetalPintura; }
function g() { return a.BimMetalFabDes; }
function h() { return a.BimMetalRelacaoFab; }
function i(x, y) { if (x == null || x === "") return y; var z = Number(String(x).replace(/\./g, function (A, B, C) { return /,/.test(C) ? "" : A; }).replace(",", ".")); return isFinite(z) ? z : y; }
function j(x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(x, y) { y = y == null ? 2 : y; var z = (Math.round(i(x, 0) * Math.pow(10, y)) / Math.pow(10, y)).toFixed(y), A = z.charAt(0) === "-"; if (A) z = z.slice(1); var B = z.split("."); return (A ? "-" : "") + B[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (B[1] ? "," + B[1] : ""); }
function l(x) { return Array.isArray(x) ? x : []; }
function m(x, y, z) { try { if (a.UI) UI.toast(x, y || "ok", z || 7000); } catch (A) {} }
function n(x) { try { if (a.BimShell && BimShell.status) BimShell.status(x); } catch (y) {} }
function o(x) { return document.querySelector(x); }
function p(x) { var y = o('[data-mf-campo="' + x + '"]'); return y ? (y.type === "checkbox" ? y.checked : y.value) : null; }
function q(x) { return a.BimMetalFabDes && BimMetalFabDes.perfilTxt ? BimMetalFabDes.perfilTxt(x) : String(x == null ? "" : x); }
var r = "orcapro:metalfab:cfg:v1";
var s = '<p class="muted" style="font-size:12px;margin:0 0 8px">Modelagem, detalhamento e fabricação — <b>não é cálculo estrutural</b>. Os valores preenchidos são de <b>partida</b> (editáveis, lembrados neste computador).</p>';
var t = "display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px 12px;margin:0 0 10px";
function u(x, y, z, A) {
A = A || {};
var B = '<label style="display:flex;flex-direction:column;font-size:12px;gap:3px"><span>' + j(y) + (A.partida ? ' <i class="muted">(partida)</i>' : "") + "</span>";
if (A.opcoes) B += '<select data-mf-campo="' + x + '">' + A.opcoes.map(function (C) { return '<option value="' + j(C[0]) + '"' + (String(C[0]) === String(z) ? " selected" : "") + ">" + j(C[1]) + "</option>"; }).join("") + "</select>";
else if (A.check) B += '<input type="checkbox" data-mf-campo="' + x + '"' + (z ? " checked" : "") + ">";
else B += '<input data-mf-campo="' + x + '" value="' + j(z) + '"' + (A.num ? ' inputmode="decimal"' : "") + ">";
return B + "</label>";
}
function v(x, y) { var z = y === "erro" ? "var(--vermelho)" : (y === "ok" ? "var(--verde)" : "var(--amarelo)"); return '<p style="font-size:12px;margin:6px 0;padding:6px 10px;border-left:3px solid ' + z + ';background:var(--surface-2);color:var(--texto)">' + x + "</p>"; }
var w = {
ultimo: null,
cfg: function () {
var x = {};
try { x = JSON.parse(a.localStorage.getItem(r) || "{}") || {}; } catch (B) { x = {}; }
var y = d() ? d().CONFIG_BARRAS : { barras: [6000, 12000], serra: 3, sobraMin: 1000, refilo: 0 }, z = d() ? d().CONFIG_CHAPAS : { chapas: [[1200, 3000], [1500, 3000], [1500, 6000]], folga: 10, borda: 10 };
var A = f() ? f().CONFIG : { demaos: [{ nome: "Fundo (primer)", rendimento: 10 }, { nome: "Acabamento", rendimento: 10 }], perda: 0 };
return { barras: x.barras || y.barras.slice(), serra: x.serra != null ? x.serra : y.serra, sobraMin: x.sobraMin != null ? x.sobraMin : y.sobraMin, refilo: x.refilo != null ? x.refilo : y.refilo,
chapas: x.chapas || z.chapas.map(function (B) { return B.slice(); }), folga: x.folga != null ? x.folga : z.folga, borda: x.borda != null ? x.borda : z.borda,
demaos: x.demaos || A.demaos.map(function (B) { return { nome: B.nome, rendimento: B.rendimento }; }), perda: x.perda != null ? x.perda : A.perda, bordas: !!x.bordas,
sistema: x.sistema || null, perdaModo: x.perdaModo || "acrescimo", sisSel: x.sisSel || null,
kModo: x.kModo || "padrao", k: x.k != null ? x.k : 0.33, relacao: x.relacao || null };
},
gravar: function (x) { var y = this.cfg(); Object.keys(x || {}).forEach(function (z) { y[z] = x[z]; }); try { a.localStorage.setItem(r, JSON.stringify(y)); } catch (z) {} if (e()) e().configurar({ kModo: y.kModo, k: y.k }); return y; },
estado: function () { return b() ? b().estado() : null; },
numeracao: function () { var x = this.estado(); if (!x) { m("Abra o modelador primeiro.", "aviso"); return null; } if (e()) { var y = this.cfg(); e().configurar({ kModo: y.kModo, k: y.k }); } return c().numerar(x); },
nomeArq: function (x) { return (b() ? b().arqBase() : "obra") + "-" + x; },
baixar: function (x, y, z) { return b() ? b().baixar(x, y, z) : false; },
excel: function (x, y, z) {
var A = this;
var B = function () {
x(a.ExcelJS).xlsx.writeBuffer().then(function (C) { A.baixar(y, C, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); if (z) z(C); },
function (C) { m("Não gerei a planilha: " + (C && C.message ? C.message : C), "erro"); });
};
if (a.ExcelJS) B(); else if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(B); else m("O gerador de Excel não carregou.", "erro");
},
opFolhas: function () {
var x = {}, y = null, z = b() && b()._G || a.Gestao, A = null;
try { if (a.Empresa && Empresa.dados) x = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) y = Empresa.logo(); } catch (B) {}
try { A = z && z._bimSel && a.Store ? Store.obter(Auth.empresaId(), "obras", z._bimSel) : null; } catch (B) {}
return { empresa: x && x.nome ? x : "", responsavel: x.responsavel || "", registro: x.crea || "", tituloProfissional: x.titulo || "", obra: (A && A.nome) || (b() ? b().nomeObra() : ""),
proprietario: (A && A.clienteNome) || "", contratante: (A && A.clienteNome) || "", local: (A && A.local) || "", codigo: "FAB-MET", revisao: "R00", formato: "A3", logo: y || null };
},
pdfBaixar: function (x, y, z) {
var A = g().pdf(x, z); if (!A) { m("O gerador de PDF (js/svgpdf.js) não carregou.", "erro"); return null; }
this.baixar(y, A, "application/pdf"); return A;
},
corte: function () {
var x = this, y = this.numeracao(); if (!y) return;
if (!y.grupos.some(function (B) { return B.rep.kind === "perfil"; })) { m("Não há perfil no modelo para a lista de corte.", "aviso"); return; }
var z = this.cfg();
var A = s + '<div style="' + t + '">' + u("barras", "Barras comerciais (mm)", z.barras.join("; "), { partida: true }) + u("serra", "Perda de corte da serra (mm)", z.serra, { num: true, partida: true }) +
u("sobraMin", "Sobra reaproveitável a partir de (mm)", z.sobraMin, { num: true, partida: true }) + u("refilo", "Refilo na ponta da barra (mm)", z.refilo, { num: true, partida: true }) + "</div>" +
'<div data-mf="res-corte"></div>';
UI.modal("Lista de corte — aproveitamento de barras", A, [
{ texto: "Recalcular", onClick: function () { x._corteCalc(true); } },
{ texto: "Baixar .xlsx", classe: "primary", onClick: function () { x._corteCalc(true); x.corteXlsx(); } },
{ texto: "Baixar PDF", onClick: function () { x._corteCalc(true); x.cortePdf(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._corteCalc(false);
},
_corteCalc: function (x) {
var y = this.cfg();
if (x) {
var z = d().lerLista(p("barras"));
y = this.gravar({ barras: z.length ? z : y.barras, serra: i(p("serra"), y.serra), sobraMin: i(p("sobraMin"), y.sobraMin), refilo: i(p("refilo"), y.refilo) });
}
var A = this.numeracao(), B = d().planoBarras(A, y), C = B.totais;
this.ultimo = { tipo: "corte", plano: B };
var D = o('[data-mf="res-corte"]'); if (!D) return B;
var E = B.grupos.map(function (G) {
return '<tr data-mf-perfil="' + j(G.perfil) + '"><td>' + j(q(G.perfil)) + "</td><td>" + j(G.aco) + '</td><td class="num">' + G.nPecas + "</td><td>" + G.compra.map(function (H) { return H.quantidade + " × " + k(H.comprimento / 1000, 0) + " m"; }).join(" + ") +
'</td><td class="num">' + k(G.compradoKg, 1) + '</td><td class="num">' + k(G.sobrasKg, 1) + '</td><td class="num">' + k(G.perdaKg, 1) + '</td><td class="num">' + k(G.perdaPct, 1) + '</td></tr>';
}).join("");
var F = B.grupos.filter(function (G) { return G.fora.length; }).map(function (G) { return G.perfil + ": " + G.fora.map(function (H) { return H.marca + " (" + k(H.L, 0) + " mm)"; }).join(", "); });
D.innerHTML = '<table class="tbl tbl-compacta" data-mf="tab-corte"><thead><tr><th>Perfil</th><th>Aço</th><th class="num">Peças</th><th>Barras a comprar</th><th class="num">Comprado (kg)</th><th class="num">Sobras (kg)</th><th class="num">Perda (kg)</th><th class="num">Perda (%)</th></tr></thead><tbody>' + E +
'<tr style="font-weight:600"><td>Total</td><td></td><td class="num">' + C.pecas + "</td><td>" + C.barras + ' barra(s)</td><td class="num">' + k(C.compradoKg, 1) + '</td><td class="num">' + k(C.sobrasKg, 1) + '</td><td class="num">' + k(C.perdaKg, 1) + '</td><td class="num">' + k(C.perdaPct, 1) + "</td></tr></tbody></table>" +
(F.length ? v("Peça maior que a barra comercial (emenda ou barra especial): " + j(F.join("; ")), "erro") : "") +
'<p class="muted" style="font-size:11px;margin:6px 0 0">First-fit decreasing + melhoria local (determinístico). Perda = comprado − peças − sobras reaproveitáveis. O .xlsx traz o plano barra a barra.</p>';
n("Lista de corte: " + C.barras + " barra(s), " + k(C.compradoKg, 0) + " kg comprados, perda " + k(C.perdaPct, 1) + " %.");
return B;
},
corteXlsx: function () {
var x = this.ultimo && this.ultimo.tipo === "corte" ? this.ultimo.plano : this._corteCalc(false), y = this, z = this.nomeArq("lista-de-corte.xlsx");
this.excel(function (A) { return d().xlsxCorte(x, A, { obra: b() ? b().nomeObra() : "" }); }, z, function () {
y.ultimo = { tipo: "corte", plano: x, xlsx: z };
m("Lista de corte: " + x.totais.barras + " barra(s) a comprar, perda " + k(x.totais.perdaPct, 1) + " % — " + z + ".", "ok", 9000);
});
},
cortePdf: function () {
var x = this.ultimo && this.ultimo.tipo === "corte" ? this.ultimo.plano : this._corteCalc(false), y = g().folhasCorte(x, this.opFolhas());
if (!y.ok) { m(y.avisos.join(" "), "erro"); return; }
var z = this.nomeArq("plano-de-corte.pdf"); this.pdfBaixar(y.folhas, z, "Plano de corte");
this.ultimo = { tipo: "corte", plano: x, pdf: z, folhas: y.folhas.length };
m("Plano de corte em PDF: " + y.folhas.length + " folha(s) A3 com o carimbo.", "ok");
},
relacao: function () {
var x = this, y = this.numeracao(); if (!y) return;
if (!h()) { m("A relação formato fábrica não carregou (js/metalrelacaofab.js).", "erro", 8000); return; }
if (!y.pecas.length) { m("Não há peça de aço no modelo para a relação.", "aviso"); return; }
var z = h().cfg(this.cfg().relacao || {}), A = h().INDICE_ROTULOS, B = Object.keys(A);
var C = s + '<p style="font-size:12px;margin:0 0 6px"><b>' + j(h().ROTULO_INDICE) + '</b> — eletrodo, thinner, zarcão e discos saem do índice por tonelada de aço (padrão derivado da lista de uma obra de referência da metalúrgica; não é norma). Sem preço: itens sem insumo no catálogo ficam "pendente — cotar".</p>' +
'<div style="' + t + '">' + B.map(function (D) { return u("ri_" + D, A[D][0] + " — " + A[D][1], k(z.indice[D], 3), { num: true, partida: true }); }).join("") + "</div>" +
'<div style="' + t + '">' + u("rf_terca", "Cachorros por terça (1 por ligação)", z.fatorCachorro.terca, { num: true, partida: true }) + u("rf_contra", "Cachorros por contravento", z.fatorCachorro.contravento, { num: true, partida: true }) +
u("rf_corrente", "Cachorros por linha de corrente", z.fatorCachorro.corrente, { num: true, partida: true }) + u("re_calha", "Calha #18 desenv. 600 (m) — o modelo não tem", z.extras.calhaM, { num: true }) + u("re_cond", "Condutores 150 (un) — o modelo não tem", z.extras.condutores, { num: true }) + "</div>" +
'<div data-mf="res-relacao"></div>';
UI.modal("Relação de materiais — formato fábrica", C, [
{ texto: "Recalcular", onClick: function () { x._relacaoCalc(true); } },
{ texto: "Baixar .xlsx", classe: "primary", onClick: function () { x._relacaoCalc(true); x.relacaoXlsx(); } },
{ texto: "Baixar HTML", onClick: function () { x._relacaoCalc(true); x.relacaoHtml(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._relacaoCalc(false);
},
_relacaoCalc: function (x) {
var y = this.cfg(), z = y.relacao || {};
if (x) {
var A = {}, B = h().INDICE_ROTULOS;
Object.keys(B).forEach(function (I) { var J = p("ri_" + I); if (J != null && J !== "") A[I] = i(J, null); });
z = { indice: A, fatorCachorro: { terca: i(p("rf_terca"), 2), contravento: i(p("rf_contra"), 2), corrente: i(p("rf_corrente"), 2) }, extras: { calhaM: i(p("re_calha"), 0), condutores: i(p("re_cond"), 0), barrasRoscadas: (z.extras && z.extras.barrasRoscadas) || [] } };
var C = h().indicePadrao() || {}; Object.keys(A).forEach(function (I) { if (Math.abs(A[I] - (C[I] || 0)) < 0.0005) delete z.indice[I]; });
this.gravar({ relacao: z });
}
var D = this.numeracao(); if (!D) return null;
var E = c().listas(this.estado(), D), F = d().planoBarras(D, y), G = h().montar(E, F, z);
this.ultimo = { tipo: "relacao", relacao: G };
var H = o('[data-mf="res-relacao"]'); if (H) H.innerHTML = h().html(G, { obra: b() ? b().nomeObra() : "" });
n("Relação formato fábrica: " + G.totais.itensParte1 + " componente(s), " + G.totais.itensParte2 + " material(is), " + k(G.totais.acoTon, 2) + " t de aço.");
return G;
},
relacaoXlsx: function () {
var x = this.ultimo && this.ultimo.tipo === "relacao" ? this.ultimo.relacao : this._relacaoCalc(false), y = this, z = this.nomeArq("relacao-de-materiais-fabrica.xlsx"); if (!x) return;
this.excel(function (A) { return h().xlsx(x, A, { obra: b() ? b().nomeObra() : "" }); }, z, function () {
y.ultimo = { tipo: "relacao", relacao: x, xlsx: z };
m("Relação formato fábrica: " + x.totais.itensParte1 + " componente(s) e " + x.totais.itensParte2 + " material(is) — " + z + ".", "ok", 9000);
});
},
relacaoHtml: function () {
var x = this.ultimo && this.ultimo.tipo === "relacao" ? this.ultimo.relacao : this._relacaoCalc(false); if (!x) return;
var y = this.nomeArq("relacao-de-materiais-fabrica.html"); this.baixar(y, h().htmlDocumento(x, { obra: b() ? b().nomeObra() : "" }), "text/html;charset=utf-8");
this.ultimo = { tipo: "relacao", relacao: x, html: y };
m("Relação formato fábrica em HTML — " + y + ".", "ok", 7000);
},
listaMontagem: function () {
var x = this, y = a.MetalMontLista, z = this.estado();
if (!y) { m("A lista de montagem não carregou (js/metalmontlista.js).", "erro", 8000); return; }
if (!z || !l(z.caixas).some(function (B) { return B && B.tipo === "metal"; })) { m("Não há peça de aço no modelo para a lista de montagem.", "aviso"); return; }
var A = s + '<div style="' + t + '">' + u("lm_reserva", "Reserva de obra de parafusos, porcas e arruelas (%)", k(i(this.cfg().reservaMont, 5), 0), { num: true, partida: true }) + '</div><div data-mf="prog-montlista"></div><div data-mf="res-montlista"></div>';
UI.modal("Lista de montagem — marcas, fases e fixação", A, [
{ texto: "Recalcular", onClick: function () { x._montListaCalc(true); } },
{ texto: "Baixar .xlsx", classe: "primary", onClick: function () { x._montListaCalc(true, function (B) { x.montListaXlsx(B); }); } },
{ texto: "Imprimir / PDF", onClick: function () { x._montListaCalc(true, function (B) { x.montListaPdf(B); }); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._montListaCalc(false);
},
_montListaCalc: function (x, y) {
var z = this, A = a.MetalMontLista, B = this.estado(); if (!A || !B) return;
if (x) { var C = i(p("lm_reserva"), 5); this.gravar({ reservaMont: C }); }
var D = i(this.cfg().reservaMont, 5) / 100, E = o('[data-mf="prog-montlista"]'), F = o('[data-mf="res-montlista"]');
var G = E && a.UI && UI.progresso ? UI.progresso(E, { titulo: "Lista de montagem", etapas: [{ id: "marcas", peso: 2, rotulo: "Marcas e fases" }, { id: "fix", peso: 1, rotulo: "Fixação e conferência" }], texto: "Agrupando as marcas" }) : null;
setTimeout(function () {
var H; try { H = A.montar(B, { reserva: D }); } catch (I) { if (G) G.erro(String(I && I.message || I)); return; }
if (G) G.etapa("marcas", 1, "Conferindo a fixação com a Relação fábrica");
setTimeout(function () {
var I = null;
try { var J = z.numeracao(); if (J && h()) { var K = c().listas(B, J), L = h().montar(K, d().planoBarras(J, z.cfg()), z.cfg().relacao || {}); I = A.conferirRelacao(H, L); } } catch (M) { I = null; }
if (G) { G.etapa("fix", 1, "Pronto"); G.fim(); }
z.ultimo = { tipo: "montlista", lista: H };
if (F) F.innerHTML = (I ? v(I.ok ? "Fixação igual à Relação fábrica (" + I.linhas + " linhas)." : "Fixação DIFERENTE da Relação fábrica: " + j(I.dif.slice(0, 4).join("; ")), I.ok ? "ok" : "erro") : "") + A.html(H, { obra: b() ? b().nomeObra() : "" });
n("Lista de montagem: " + H.totais.marcas + " marcas, " + H.totais.elementos + " elementos, " + H.totais.parafusos + " parafusos.");
if (y) y(H);
}, 0);
}, 30);
},
montListaXlsx: function (x) {
var y = a.MetalMontLista, z = this; x = x || (this.ultimo && this.ultimo.lista); if (!x || !y) return;
var A = this.nomeArq("lista-de-montagem.xlsx");
this.excel(function (B) { return y.xlsx(x, B, { obra: b() ? b().nomeObra() : "" }); }, A, function () { z.ultimo = { tipo: "montlista", lista: x, xlsx: A }; m("Lista de montagem: " + x.totais.marcas + " marcas — " + A + ".", "ok", 9000); });
},
montListaPdf: function (x) {
var y = a.MetalMontLista; x = x || (this.ultimo && this.ultimo.lista); if (!x || !y) return;
var z = a.open ? a.open("", "_blank") : null;
if (!z) { this.baixar(this.nomeArq("lista-de-montagem.html"), y.htmlDocumento(x, { obra: b() ? b().nomeObra() : "" }), "text/html;charset=utf-8"); m("O navegador bloqueou a janela de impressão: baixei a lista em HTML (abra e imprima em PDF).", "aviso", 9000); return; }
z.document.open(); z.document.write(y.htmlDocumento(x, { obra: b() ? b().nomeObra() : "" })); z.document.close(); setTimeout(function () { try { z.focus(); z.print(); } catch (A) {} }, 300);
},
executivo: function () {
var x = a.MetalExecutivo, y = a.MetalPorticos, z = a.MetalFolhasBim, A = this.estado();
if (!x || !y || !z) { m("O gerador das pranchas executivas não carregou (js/metalexecutivo.js).", "erro", 8000); return false; }
if (!A || !A.caixas) { m("Abra o modelador (3D) com a estrutura primeiro.", "aviso"); return false; }
var B = b() && b().selecao ? b().selecao() : [], C = A.caixas, D = null, E = null;
if (B.length === 1) { var F = C.filter(function (L) { return L.id === B[0]; })[0]; E = F && F.portico; }
C.forEach(function (L) { if (!D && L.porticoInfo && (!E || L.portico === E)) D = L.porticoInfo; });
if (!D || !D.tipo) { m("As pranchas executivas saem de um pórtico da biblioteca de pórticos (Metálica › Pórticos). Este modelo não tem nenhum.", "aviso", 9000); return false; }
var G = y.modelo(D.tipo, D.par || {}); if (!G.ok) { m("Pórtico: " + (G.motivo || "não montou"), "aviso", 9000); return false; }
var H = this.opFolhas(); H.codigo = "EST-MET"; H.formato = "A1";
var I = x.gerar(G, H); if (!I.ok) { m("Pranchas executivas: " + (I.avisos[0] || "nada gerado"), "erro", 9000); return false; }
var J = null; try { J = z.enviar(I, { abrir: true, origem: "metalica-executivo", nome: "Pranchas executivas da estrutura metálica" }); } catch (L) { J = null; }
var K = I.conferencia.filter(function (L) { return L.textoTexto.length || L.textoTraco.length || L.foraDaArea || L.vistasSobrepostas || L.semLugar.length; });
m(I.folhas.length + " pranchas executivas" + (J && J.cancelado ? " (as Folhas do BIM ficaram como estavam)" : J ? " em Navegador › Folhas" + (J.atualizou ? " (atualizadas)" : "") : " (sem as Folhas do BIM abertas)") + ". Ligações saem como A DIMENSIONAR - NÃO VERIFICADAS." + (K.length ? " Conferir sobreposição: " + K.map(function (L) { return L.folha; }).join(", ") : ""), K.length ? "aviso" : "ok", 10000);
this.ultimo = { tipo: "executivo", folhas: I.folhas.length, conferencia: I.conferencia, avisos: I.avisos };
return I;
},
vistaPortico: function () {
var x = this, y = a.MetalVistaPortico, z = a.BIM, A = this.estado();
if (!y || !z || !z.isolarChaves || !z.chaveDe || !A) { m("Abra o modelador (3D) com a estrutura primeiro.", "aviso"); return false; }
var B = b() && b().selecao ? b().selecao() : [];
if (B.length !== 1) { m("Selecione UMA peça do pórtico (dois cliques no 3D) e clique em Vista do pórtico.", "aviso"); return false; }
var C = y.grupoDoPortico(A.caixas, B[0]); if (!C.ok) { m(C.motivo, "aviso", 9000); return false; }
var D = C.ids.map(function (H) { return z.chaveDe("edit:" + H); }).filter(function (H) { return !!H; });
if (!D.length) { m("As peças do pórtico ainda não têm identidade no 3D: recarregue a vista e tente de novo.", "aviso"); return false; }
var E = z.isolarChaves(D), F = "3D - Pórtico " + (C.rotulo || C.referencia || "") + " (" + C.ids.length + " peças)";
var G = "<p style=\"font-size:13px\"><b>" + C.ids.length + " peça(s)</b> do pórtico isoladas no 3D (" + (C.criterio === "portico" ? "pela referência do pórtico" : "pelo plano " + j(C.rotulo) + ", tolerância " + k(y.TOL * 100, 0) + " cm") + ").</p>" +
"<p class=\"muted\" style=\"font-size:12px\">Salvar como vista 3D guarda a câmera e o isolamento em Navegador › Vistas 3D — de lá é só arrastar para a folha. Restaurar tudo volta o modelo.</p>";
UI.modal("Vista deste pórtico", G, [
{ texto: "Salvar como vista 3D", classe: "primary", onClick: function () { var H = (b() && b()._G) || a.Gestao; UI.fecharModal(); if (H && H._bimVistaSalvar3d) H._bimVistaSalvar3d(F); else m("Salve pela fita Vista › Salvar como vista 3D.", "aviso"); } },
{ texto: "Restaurar tudo", onClick: function () { UI.fecharModal(); if (z.restaurarVisibilidade) z.restaurarVisibilidade(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this.ultimo = { tipo: "vistaPortico", criterio: C.criterio, pecas: C.ids.length, isoladas: E, nome: F };
return { ok: true, grupo: C, isoladas: E, nome: F };
},
dobrada: function () {
var x = this, y = this.estado(); if (!y) { m("Abra o modelador primeiro.", "aviso"); return; }
var z = b().pontoPadrao ? b().pontoPadrao() : [0, 0, 0], A = e().FORMAS;
var B = s + '<div style="' + t + '">' + u("tipo", "Forma", "U", { opcoes: Object.keys(A).map(function (C) { return [C, A[C].nome]; }) }) +
u("d1", "Dimensão 1 (mm) — L: aba a; U/Ue/Z: alma h; cartola: altura", 100, { num: true }) + u("d2", "Dimensão 2 (mm) — L: aba b; mesa b; cartola: topo", 50, { num: true }) +
u("d3", "Dimensão 3 (mm) — Ue: enrijecedor; cartola: aba", 20, { num: true }) + u("pts", "Polilinha livre (linha média, mm): x,y; x,y …", "0,0; 80,0; 80,40", {}) +
u("t", "Espessura t (mm)", 3, { num: true }) + u("ri", "Raio interno (mm)", 3, { num: true, partida: true }) + u("L", "Comprimento da peça (mm)", 2000, { num: true }) +
u("aco", "Aço", "ASTM A36", {}) + u("x", "Origem x (m)", k(z[0], 2), { num: true }) + u("y", "Origem y (m)", k(z[1], 2), { num: true }) + u("z", "Origem z (m)", k(z[2], 2), { num: true }) + "</div>" +
'<p class="muted" style="font-size:11px;margin:0">Medidas EXTERNAS da forma; a peça corre ao longo de x. A polilinha livre é pela linha média da espessura (cada vértice do meio vira uma dobra com o raio interno).</p>';
UI.modal("Chapa dobrada", B, [{ texto: "Criar", classe: "primary", onClick: function () { x.criarDobrada(); } }, { texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
},
criarDobrada: function (x) {
x = x || { tipo: p("tipo"), d1: p("d1"), d2: p("d2"), d3: p("d3"), pts: p("pts"), t: p("t"), ri: p("ri"), L: p("L"), aco: p("aco"), x: p("x"), y: p("y"), z: p("z") };
var y = x.tipo || "U", z = {}, A = i(x.d1, 0), B = i(x.d2, 0), C = i(x.d3, 0);
if (y === "L") z = { a: A, b: B }; else if (y === "U" || y === "Z") z = { h: A, b: B }; else if (y === "Ue") z = { h: A, b: B, d: C }; else if (y === "cartola") z = { h: A, bc: B, bf: C }; else z = { pts: e().lerPolilinha(x.pts) };
var D = e().dobrada({ origem: [i(x.x, 0), i(x.y, 0), i(x.z, 0)], ex: [1, 0, 0], ey: [0, 1, 0], L: i(x.L, 0) / 1000, tipo: y, dims: z, t: i(x.t, 0) / 1000, ri: i(x.ri, 0) / 1000, aco: x.aco || "ASTM A36" });
if (D.erro) { m("Chapa dobrada: " + D.erro, "erro", 9000); return null; }
UI.fecharModal();
b().criarPecas([D], "Chapa dobrada criada (" + (D.metal.perfilRotulo || "") + ")");
var E = e().planificar(D.metal.perfil, D.metal.L, this.cfg());
this.ultimo = { tipo: "dobrada", caixa: D, planif: E };
m("Chapa dobrada criada: planificada " + k(E.Ld, 1) + " × " + k(E.Lpeca, 0) + " mm, " + E.dobras.length + " dobra(s). Fabricação › Planificação mostra as linhas de dobra.", "ok", 9000);
return D;
},
planificacao: function () {
var x = this, y = this.estado(); if (!y) { m("Abra o modelador primeiro.", "aviso"); return; }
var z = (y.caixas || []).filter(function (C) { return e().ehDobrada(C); });
if (!z.length) { m("Não há chapa dobrada no modelo — crie em Fabricação › Chapa dobrada.", "aviso", 8000); return; }
var A = this.cfg();
var B = s + '<div style="' + t + '">' + u("kModo", "Fator K", A.kModo, { opcoes: [["padrao", "0,33 de partida (conferir com a dobradeira)"], ["tabela", "Tabela por ri/t (DIN 6935)"], ["manual", "Informado pela dobradeira"]] }) +
u("k", "K informado (0 a 0,5)", k(A.k, 2), { num: true }) + "</div>" + '<div data-mf="res-planif"></div>';
UI.modal("Planificação das chapas dobradas", B, [
{ texto: "Recalcular", onClick: function () { x._planifCalc(true); } },
{ texto: "Baixar DXF", classe: "primary", onClick: function () { x._planifCalc(true); x.planifDxf(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._planifCalc(false);
},
_planifCalc: function (x) {
var y = this.cfg();
if (x) y = this.gravar({ kModo: p("kModo") || y.kModo, k: Math.max(0, Math.min(0.5, i(p("k"), y.k))) });
var z = this.numeracao(), A = z.grupos.filter(function (C) { return C.rep.kind === "chapa" && C.rep.dobras; });
this.ultimo = { tipo: "planif", grupos: A };
var B = o('[data-mf="res-planif"]'); if (!B) return A;
B.innerHTML = A.map(function (C) {
var D = C.rep, E = D.dobrada;
return '<h4 style="margin:10px 0 4px;font-size:13px">' + j(C.marca) + " — " + j(E.rot) + " · # " + k(E.t, 2) + " mm · " + C.ids.length + ' peça(s)</h4><p style="font-size:12px;margin:0 0 4px">Comprimento desenvolvido <b data-mf="ld">' + k(E.Ld, 1) + "</b> mm × " + k(D.B, 0) + " mm · K = " + k(E.K, 2) + " (" + j(E.fonteK) + ")</p>" +
'<table class="tbl tbl-compacta"><thead><tr><th>Dobra</th><th class="num">Posição (mm)</th><th class="num">Ângulo</th><th>Sentido</th><th class="num">Ri (mm)</th><th class="num">Desenv. da dobra (mm)</th></tr></thead><tbody>' +
D.dobras.map(function (F) { return "<tr><td>D" + F.n + '</td><td class="num">' + k(F.x, 1) + '</td><td class="num">' + k(F.ang, 1) + "°</td><td>" + (F.sentido === "cima" ? "para cima" : "para baixo") + '</td><td class="num">' + k(F.ri, 1) + '</td><td class="num">' + k(F.BA, 2) + "</td></tr>"; }).join("") + "</tbody></table>" +
(E.avisos || []).map(function (F) { return v(j(F), /trinca/.test(F) ? "erro" : "aviso"); }).join("");
}).join("");
return A;
},
planifDxf: function () {
var x = this._planifCalc(false), y = {};
x.forEach(function (B) { y["PLANIFICACAO/" + B.marca + ".dxf"] = c().dxfChapa(B.rep, B.marca); });
var z = b().zip(y); if (!z) { m("O gerador de .zip não carregou.", "erro"); return; }
var A = this.nomeArq("planificacao-dxf.zip"); this.baixar(A, z, "application/zip");
this.ultimo = { tipo: "planif", grupos: x, arquivos: y, zip: A };
m(x.length + " DXF de planificação (CUT_OUTSIDE, BEND, BEND_TEXT, ETCH) no .zip. Confira o K com a dobradeira antes de cortar.", "ok", 9000);
},
pintura: function () {
var x = this, y = this.numeracao(); if (!y) return;
if (!y.grupos.length) { m("Não há peça de aço no modelo.", "aviso"); return; }
var z = this.catalogo(), A = this.cfg(), B = z ? A.sisSel : null;
this._sis = z && B && B.amb ? z.sistemaPintura(B.amb, B.dur || "H") : null;
var C = !!this._sis, D = A.demaos, E = "";
for (var F = 0; F < 4; F++) {
var G = D[F] || {}, H = F === 0 ? "1ª demão" : (F === 1 ? "2ª demão (vazio = só uma)" : (F + 1) + "ª demão (vazio = não usar)");
E += u("d" + F + "n", H, G.nome || (F === 0 ? "Fundo (primer)" : ""), {}) + u("d" + F + "r", "Rendimento " + (F + 1) + "ª demão (m²/L)", G.rendimento ? k(G.rendimento, 1) : (F === 0 ? k(10, 1) : ""), { num: true, partida: true });
}
var I = '<div style="' + t + '">' + E + u("perda", "Perda de aplicação (%)", k(A.perda, 0), { num: true, partida: true }) + u("bordas", "Somar as bordas das chapas", A.bordas, { check: true }) + "</div>";
var J = "";
if (z) {
var K = [["", "— nenhum (rendimentos digitados) —"]].concat(z.AMBIENTES.map(function (N) { return [N[0], N[0] + " — " + N[1]]; }));
J = '<div data-mf="sis-caixa" style="border:1px solid var(--linha);border-radius:8px;padding:10px 12px;margin:0 0 10px"><b style="font-size:13px">Sistema de pintura por ambiente</b> <span class="muted" style="font-size:11px">(catálogo industrial, ISO 12944 — referência de fabricante; conferir a ficha da tinta)</span>' +
'<div style="' + t + ';margin-top:8px">' + u("sisAmb", "Ambiente (ISO 12944-2)", B ? B.amb : "", { opcoes: K }) +
u("sisDur", "Durabilidade (ISO 12944-1)", B && B.dur ? B.dur : "H", { opcoes: [["L", "Baixa (L)"], ["M", "Média (M)"], ["H", "Alta (H)"], ["VH", "Muito alta (VH)"]] }) +
u("sisMet", "Aplicação (perda de partida)", B && B.met ? B.met : "", { opcoes: [["", "— digitar a perda —"], ["convencional", "Pistola convencional / HVLP (Hempel: ~1/3 se perde no ar)"], ["airless", "Airless (sem percentual publicado)"], ["rolo", "Rolo (sem percentual publicado)"], ["trincha", "Trincha (sem percentual publicado)"]] }) + "</div>" +
'<div data-mf="sis-demaos" style="' + t + ';display:' + (C ? "grid" : "none") + '">' + [0, 1, 2, 3].map(function (N) { var O = D[N] || {}; return u("d" + N + "e", "Demão " + (N + 1) + " — EPS seca (µm)", O.eps_um != null ? k(O.eps_um, 0) : "", { num: true }) + u("d" + N + "s", "Demão " + (N + 1) + " — SV (%)", O.sv_pct != null ? k(O.sv_pct, 1) : "", { num: true }); }).join("") + "</div>" +
'<div data-mf="sis-info"></div></div>';
}
var L = s + J + I;
L += '<div data-mf="res-pintura"></div>';
var M = UI.modal("Área de pintura e peso", L, [
{ texto: "Recalcular", onClick: function () { x._pinturaCalc(true); } },
{ texto: "Baixar .xlsx", classe: "primary", onClick: function () { x._pinturaCalc(true); x.pinturaXlsx(); } },
{ texto: a.MetalOrc ? "Orçamento da estrutura (por peso)" : "Lançar no orçamento", onClick: function () { x._pinturaCalc(true); x.pinturaOrcamento(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
if (z && M && M.addEventListener) M.addEventListener("change", function (N) {
var O = N.target && N.target.getAttribute ? N.target.getAttribute("data-mf-campo") : null;
if (O === "sisAmb" || O === "sisDur") x._pinturaSistema();
else if (O === "sisMet") x._pinturaMetodo();
else if (/^d[0-3][es]$/.test(O || "")) x._pinturaCalc(true);
});
this._pinturaMarcar();
this._pinturaCalc(false);
},
catalogo: function () { var x = a.AcoCatalogoInd; return x && x.sistemaPintura && x.consumoTinta && x.AMBIENTES ? x : null; },
_pinturaMarcar: function () {
var x = !!this._sis;
[0, 1, 2, 3].forEach(function (z) { var A = o('[data-mf-campo="d' + z + 'r"]'); if (A) A.readOnly = x && !!String(p("d" + z + "e") || "").trim(); });
var y = o('[data-mf="sis-demaos"]'); if (y) y.style.display = x ? "grid" : "none";
},
_pinturaSet: function (x, y) { var z = o('[data-mf-campo="' + x + '"]'); if (!z) return; if (z.type === "checkbox") z.checked = !!y; else z.value = y == null ? "" : String(y); },
_pinturaSistema: function () {
var x = this.catalogo(), y = this, z = p("sisAmb"), A = p("sisDur") || "H", B = o('[data-mf="sis-info"]');
this._sis = null; if (!x) return;
if (!z) { if (B) B.innerHTML = ""; this._pinturaMarcar(); this._pinturaCalc(true); return; }
var C = x.sistemaPintura(z, A);
if (!C) {
if (B) B.innerHTML = v("Não há sistema de pintura com fonte para " + z + " / " + A + " neste catálogo — consulte o fabricante da tinta (ISO 12944-5) e digite os rendimentos.", "aviso");
this._pinturaMarcar(); this._pinturaCalc(true); return;
}
this._sis = C;
for (var D = 0; D < 4; D++) {
var E = l(C.demaos)[D];
if (!E) { ["n", "r", "e", "s"].forEach(function (I) { y._pinturaSet("d" + D + I, ""); }); continue; }
var F = E.sv_pct != null ? { sv: E.sv_pct } : x.svDeLigante(E.ligante), G = F ? F.sv : null, H = E.eps_um;
this._pinturaSet("d" + D + "n", (E.funcao ? E.funcao + " — " : "") + (E.ligante || "demão " + (D + 1)) + (H != null ? " (" + k(H, 0) + " µm)" : ""));
this._pinturaSet("d" + D + "e", H != null ? k(H, 0) : ""); this._pinturaSet("d" + D + "s", G != null ? k(G, 1) : "");
this._pinturaSet("d" + D + "r", G != null && H > 0 ? k(G * 10 / H, 2) : "");
}
this._pinturaMarcar();
this._pinturaMetodo();
},
_pinturaMetodo: function () {
var x = this.catalogo(), y = this._sis, z = p("sisMet");
if (x && y && z) { var A = x.consumoTinta(1, y, { metodo: z }); if (A && A.ok && A.perdaPct > 0) this._pinturaSet("perda", k(A.perdaPct, 1)); }
this._pinturaCalc(true);
},
_pinturaCalc: function (x) {
var y = this.catalogo(), z = this.cfg(), A = null, B = this;
if (x) {
var C = y ? p("sisAmb") : "", D = y ? (p("sisDur") || "H") : "", E = y ? p("sisMet") : "";
var F = y && this._sis && C ? this._sis : null, G = [];
for (var H = 0; H < 4; H++) {
var I = String(p("d" + H + "n") || "").trim(), J = i(p("d" + H + "r"), 0), K = i(p("d" + H + "e"), null), L = i(p("d" + H + "s"), null);
if (F && K > 0 && L > 0 && L <= 100) J = L * 10 / K;
var M = F ? l(F.demaos)[H] : null, N = { nome: I || "Demão " + (H + 1), rendimento: J };
if (F) { if (K != null) N.eps_um = K; if (L != null) N.sv_pct = L; if (M && M.ligante) N.ligante = M.ligante; if (M && M.funcao) N.funcao = M.funcao; if (M && M.produto) N.produto = M.produto;
var O = M && M.sv_pct == null && M.ligante ? y.svDeLigante(M.ligante) : null; if (O && L != null && Math.abs(L - O.sv) < 0.06) N.svFaixa = [O.min, O.max]; }
if (H === 0 || (I && (J > 0 || F))) G.push(N);
}
if (F) {
A = { id: F.id, ambiente: C, durabilidade: D, preparo: F.preparo || "", epsTotal_um: F.epsTotal_um == null ? null : F.epsTotal_um, referencia: F.referencia || "", conferir: !!F.conferir, pendencia: F.pendencia || "", viaEquivalencia: F.viaEquivalencia || null };
G = G.filter(function (U) { return U.nome && (U.rendimento > 0 || U.eps_um != null || U.sv_pct != null); });
} else G = G.filter(function (U) { return U.rendimento > 0; });
z = this.gravar({ demaos: G, perda: i(p("perda"), 0), bordas: !!p("bordas"), sistema: A, perdaModo: A ? "transferencia" : "acrescimo", sisSel: y && C ? { amb: C, dur: D, met: E } : null });
this._pinturaMarcar();
}
var P = z; if (!y || !this._sis) P = { demaos: z.demaos, perda: z.perda, bordas: z.bordas, perdaModo: "acrescimo" };
else if (!x && z.sistema) { P = z; }
var Q = f().calcular(this.numeracao(), P);
this.ultimo = { tipo: "pintura", r: Q };
var R = o('[data-mf="res-pintura"]'); if (!R) return Q;
var S = Q.sistema, T = Q.tinta.map(function (U) { return j(U.demao) + " " + k(U.litros, 1) + " L" + (U.litrosFaixa && Math.abs(U.litrosFaixa[1] - U.litrosFaixa[0]) > 0.05 ? " (" + k(U.litrosFaixa[0], 1) + "–" + k(U.litrosFaixa[1], 1) + ")" : ""); }).join(" · ");
R.innerHTML = '<table class="tbl tbl-compacta" data-mf="tab-pintura"><thead><tr><th>Marca</th><th>Tipo</th><th>Perfil / chapa</th><th class="num">Qtd</th><th class="num">Peso total (kg)</th><th class="num">Pintura total (m²)</th><th>Acabamento / cor</th><th>Como foi medido</th></tr></thead><tbody>' +
Q.porMarca.map(function (U) { return "<tr><td>" + j(U.marca) + "</td><td>" + j(U.tipo) + "</td><td>" + j(q(U.perfil)) + '</td><td class="num">' + U.qtd + '</td><td class="num">' + k(U.kgTotal, 1) + '</td><td class="num">' + k(U.m2Total, 2) + '</td><td data-mf="acab">' + (U.acabamento ? j(U.acabamento) + (U.cor && U.cor !== U.acabamento ? " — " + j(U.cor) : "") : '<span class="muted">do projeto</span>') + '</td><td class="muted" style="font-size:11px">' + j(U.fonte) + "</td></tr>"; }).join("") +
'<tr style="font-weight:600"><td>Total</td><td></td><td></td><td class="num">' + Q.total.pecas + '</td><td class="num" data-mf="kg">' + k(Q.total.kg, 1) + '</td><td class="num" data-mf="m2">' + k(Q.total.m2, 2) + "</td><td></td><td>" + k(Q.total.m2t, 1) + " m²/t</td></tr></tbody></table>" +
(S ? '<div data-mf="sis-res" style="font-size:12px;margin:8px 0 0"><b>Sistema ' + j(S.id) + "</b> (" + j(S.ambiente) + ", durabilidade " + j(S.durabilidade) + ") — <b>preparo de superfície:</b> " + j(S.preparoGrau ? S.preparoGrau + " (ISO 8501-1)" : (S.preparo || "conforme a ficha do primer")) + " em " + k(Q.total.m2, 2) + " m²" +
(S.epsTotal_um != null ? " — EPS total " + k(S.epsTotal_um, 0) + " µm" : "") + (S.conferir ? ' <span class="muted">(conferir: ' + j(S.pendencia || "ver a fonte") + ")</span>" : "") + (S.viaEquivalencia ? " — sistema de " + j(S.viaEquivalencia) + " por equivalência da ISO 12944-5" : "") + "</div>" : "") +
'<p style="font-size:12px;margin:8px 0 0" data-mf="tinta"><b>Tinta:</b> ' + T + " — total " + k(Q.litros, 1) + " L" + (Q.litrosFaixa && Q.completo !== false && Math.abs(Q.litrosFaixa[1] - Q.litrosFaixa[0]) > 0.05 ? " (faixa pelo SV das fichas: " + k(Q.litrosFaixa[0], 1) + "–" + k(Q.litrosFaixa[1], 1) + " L)" : "") + "</p>" +
(S ? '<p class="muted" style="font-size:11px;margin:2px 0 0">Litros = área ÷ rendimento teórico (SV × 10 ÷ EPS) ÷ (1 − perda de ' + k(Q.config.perda, 0) + " %)." + (Q.config.perda ? "" : " Nenhuma perda aplicada: informe a do seu método.") + " Estimativa de ficha técnica.</p>" : "") +
(Q.pendentes && Q.pendentes.length ? v("Demão sem SV (fora da soma): " + Q.pendentes.join("; "), "aviso") : "");
n("Pintura: " + k(Q.total.m2, 1) + " m², " + k(Q.total.kg, 0) + " kg de aço, " + k(Q.litros, 1) + " L de tinta.");
return Q;
},
pinturaXlsx: function () {
var x = this.ultimo && this.ultimo.tipo === "pintura" ? this.ultimo.r : this._pinturaCalc(false), y = this, z = this.nomeArq("pintura-e-peso.xlsx");
this.excel(function (A) { return f().xlsxPintura(x, A, { obra: b() ? b().nomeObra() : "" }); }, z, function () { y.ultimo = { tipo: "pintura", r: x, xlsx: z }; m("Pintura e peso: " + k(x.total.m2, 1) + " m², " + k(x.total.kg, 0) + " kg — " + z + ".", "ok"); });
},
pinturaOrcamento: function () {
if (a.MetalOrc && MetalOrc.abrir) { UI.fecharModal(); this.ultimo = { tipo: "pintura", r: this.ultimo && this.ultimo.r, orcamentoPorPeso: true }; return MetalOrc.abrir(); }
var x = this.ultimo && this.ultimo.tipo === "pintura" ? this.ultimo.r : this._pinturaCalc(false), y = f().linhasOrcamento(x);
this.ultimo = { tipo: "pintura", r: x, orcamento: y };
if (!a.App || !App.criarOrcamentoDoBIM) { m("O orçamento não está disponível nesta tela.", "aviso"); return; }
UI.fecharModal();
App.criarOrcamentoDoBIM(y, b() ? b().nomeObra() : "");
},
nesting: function () {
var x = this, y = this.numeracao(); if (!y) return;
if (!y.grupos.some(function (B) { return B.rep.kind === "chapa"; })) { m("Não há chapa no modelo para o nesting.", "aviso"); return; }
var z = this.cfg();
var A = s + '<div style="' + t + '">' + u("chapas", "Chapas comerciais (mm)", z.chapas.map(function (B) { return B[0] + "x" + B[1]; }).join("; "), { partida: true }) +
u("folga", "Folga entre peças (mm)", z.folga, { num: true, partida: true }) + u("borda", "Borda da chapa (mm)", z.borda, { num: true, partida: true }) + "</div>" + '<div data-mf="res-nesting"></div>';
UI.modal("Nesting de chapas", A, [
{ texto: "Recalcular", onClick: function () { x._nestingCalc(true); } },
{ texto: "Baixar PDF", classe: "primary", onClick: function () { x._nestingCalc(true); x.nestingPdf(); } },
{ texto: "Baixar .xlsx", onClick: function () { x._nestingCalc(true); x.nestingXlsx(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
this._nestingCalc(false);
},
_nestingCalc: function (x) {
var y = this.cfg();
if (x) { var z = d().lerChapas(p("chapas")); y = this.gravar({ chapas: z.length ? z : y.chapas, folga: i(p("folga"), y.folga), borda: i(p("borda"), y.borda) }); }
var A = d().nestingChapas(d().itensChapas(this.numeracao()), y);
this.ultimo = { tipo: "nesting", r: A };
var B = o('[data-mf="res-nesting"]'); if (!B) return A;
B.innerHTML = '<table class="tbl tbl-compacta" data-mf="tab-nesting"><thead><tr><th>Espessura</th><th>Aço</th><th>Chapas a comprar</th><th class="num">Aproveitamento</th><th class="num">Comprado (kg)</th><th class="num">Perda (kg)</th></tr></thead><tbody>' +
A.grupos.map(function (C) { return "<tr><td># " + k(C.t, 1) + " mm</td><td>" + j(C.aco) + "</td><td>" + C.compra.map(function (D) { return D.quantidade + " × " + j(D.formato); }).join(" + ") + '</td><td class="num">' + k(C.aproveitamento, 1) + ' %</td><td class="num">' + k(C.kgChapas, 1) + '</td><td class="num">' + k(C.perdaKg, 1) + "</td></tr>"; }).join("") +
'<tr style="font-weight:600"><td>Total</td><td></td><td>' + A.totais.chapas + ' chapa(s)</td><td class="num" data-mf="aprov">' + k(A.totais.aproveitamento, 1) + ' %</td><td class="num">' + k(A.totais.kgChapas, 1) + '</td><td class="num">' + k(A.totais.perdaKg, 1) + "</td></tr></tbody></table>" +
(A.totais.fora ? v(A.totais.fora + " peça(s) maiores que a maior chapa comercial: comprar chapa especial.", "erro") : "") +
'<p class="muted" style="font-size:11px;margin:6px 0 0">Pelo retângulo envolvente de cada peça (inclusive as chapas dobradas planificadas). O DXF de chapas (Fabricação › DXF) sai com este arranjo.</p>';
n("Nesting: " + A.totais.chapas + " chapa(s), aproveitamento " + k(A.totais.aproveitamento, 1) + " %.");
return A;
},
nestingPdf: function () {
var x = this.ultimo && this.ultimo.tipo === "nesting" ? this.ultimo.r : this._nestingCalc(false), y = g().folhasNesting(x, this.opFolhas());
if (!y.ok) { m(y.avisos.join(" "), "erro"); return; }
var z = this.nomeArq("nesting-chapas.pdf"); this.pdfBaixar(y.folhas, z, "Nesting de chapas");
this.ultimo = { tipo: "nesting", r: x, pdf: z, folhas: y.folhas.length };
m("Nesting em PDF: " + y.folhas.length + " folha(s), aproveitamento " + k(x.totais.aproveitamento, 1) + " %.", "ok");
},
nestingXlsx: function () {
var x = this.ultimo && this.ultimo.tipo === "nesting" ? this.ultimo.r : this._nestingCalc(false), y = this, z = this.nomeArq("nesting-chapas.xlsx");
this.excel(function (A) { return d().xlsxNesting(x, A, { obra: b() ? b().nomeObra() : "" }); }, z, function () { y.ultimo = { tipo: "nesting", r: x, xlsx: z }; m("Nesting: " + x.totais.chapas + " chapa(s) — " + z + ".", "ok"); });
},
desenhos: function () {
var x = this, y = this.numeracao(); if (!y) return;
if (!y.grupos.length) { m("Não há peça de aço no modelo.", "aviso"); return; }
var z = s + '<p style="font-size:13px;margin:0 0 8px">Uma folha A3 por <b>marca</b> (' + y.grupos.length + ") e por <b>conjunto soldado</b> (" + y.conjuntos.filter(function (A) { return A.partes.length; }).length + ") no Padrão RA, com o carimbo: vista com a furação cotada a partir da ponta, cortes, chanfros, dobras, solda (AWS A2.4) e a lista de material da marca.</p>" +
'<div style="' + t + '">' + u("marca", "Só a marca (vazio = todas)", "", { opcoes: [["", "Todas as marcas"]].concat(y.grupos.map(function (A) { return [A.marca, A.marca + " — " + (A.rep.nomePerfil || A.rep.papel)]; })) }) + "</div>";
UI.modal("Desenho de fabricação", z, [
{ texto: "Caderno em PDF", classe: "primary", onClick: function () { x.caderno(p("marca")); } },
{ texto: "PDF por marca (.zip)", onClick: function () { x.pdfPorMarca(p("marca")); } },
{ texto: "Enviar às Pranchas", onClick: function () { UI.fecharModal(); if (b() && b().desenhosPrancha) b().desenhosPrancha(); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
},
folhas: function (x) {
var y = this.estado(); if (!y) return null;
var z = this.opFolhas(); if (x) z.marcas = [x];
z.numeracao = this.numeracao();
return g().folhasFabricacao(y, z);
},
caderno: function (x) {
var y = this.folhas(x); if (!y || !y.ok || !y.folhas.length) { m("Não gerei as folhas: " + ((y && y.avisos || []).join(" ") || "sem peça"), "erro"); return; }
var z = this.nomeArq(x ? "fabricacao-" + x + ".pdf" : "caderno-fabricacao.pdf"), A = this.pdfBaixar(y.folhas, z, "Desenhos de fabricação");
this.ultimo = { tipo: "desenho", folhas: y.folhas.length, marcas: y.folhas.map(function (B) { return B.marca; }), pdf: z, bytes: A ? A.length : 0, avisos: y.avisos };
m("Caderno de fabricação: " + y.folhas.length + " folha(s) A3 em PDF (Padrão RA, carimbo RA)." + (y.avisos.length ? " " + y.avisos.length + " aviso(s)." : ""), "ok", 9000);
},
pdfPorMarca: function (x) {
var y = this.folhas(x); if (!y || !y.ok || !y.folhas.length) { m("Não gerei as folhas.", "erro"); return; }
var z = {};
y.folhas.forEach(function (C) { z["FABRICACAO/" + C.id + ".pdf"] = g().pdf([C], C.titulo); });
var A = b().zip(z); if (!A) { m("O gerador de .zip não carregou.", "erro"); return; }
var B = this.nomeArq("fabricacao-pdf-por-marca.zip"); this.baixar(B, A, "application/zip");
this.ultimo = { tipo: "desenho", folhas: y.folhas.length, arquivos: Object.keys(z), zip: B };
m(y.folhas.length + " PDF (um por marca e por conjunto) no .zip.", "ok", 9000);
},
DICAS: {
"met-corte": ["Lista de corte", "Junta as peças de cada perfil e aço e encaixa os comprimentos nas barras comerciais (6 m e 12 m), descontando a serra a cada corte.", "Na compra do aço e no corte em serra: quantas barras pedir, o plano barra a barra, as sobras para estoque e a perda em kg e %.", "Barra de 12 m nem sempre existe em toda bitola: ajuste os comprimentos com o fornecedor antes de comprar.",
'<rect x="20" y="60" width="280" height="22" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><rect x="20" y="60" width="120" height="22" fill="#e9a23b" stroke="#a86a10" stroke-width="1.2"/><rect x="144" y="60" width="100" height="22" fill="#e9a23b" stroke="#a86a10" stroke-width="1.2"/><line x1="142" y1="52" x2="142" y2="90" stroke="#1d2733" stroke-width="1.6"/><line x1="246" y1="52" x2="246" y2="90" stroke="#1d2733" stroke-width="1.6"/><text x="80" y="110" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">P1</text><text x="194" y="110" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">P2</text><text x="272" y="110" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">sobra</text><text x="160" y="150" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">barra de 12 m</text>'],
"met-relacao": ["Relação formato fábrica", "A lista que a metalúrgica lê: componentes da estrutura (tesoura, colunas, terças, linha de corrente, contravento, chumbador) com quantidade e tamanho, e a relação de materiais — barras de 6 e 12 m, chapas, cachorros, parafusos com porca, calha e os consumíveis.", "Na compra e na produção: o pedido de material da fábrica sai do modelo, em .xlsx e HTML.", "Eletrodo, thinner, zarcão e discos vêm do índice por tonelada de aço (referência do cliente, editável). Sem preço: o que não tem insumo no catálogo fica \"pendente — cotar\".",
'<rect x="50" y="30" width="220" height="140" fill="#fff" stroke="#4f6275" stroke-width="1.4"/><line x1="50" y1="56" x2="270" y2="56" stroke="#4f6275"/><line x1="50" y1="82" x2="270" y2="82" stroke="#c5d0dc"/><line x1="50" y1="108" x2="270" y2="108" stroke="#c5d0dc"/><line x1="50" y1="134" x2="270" y2="134" stroke="#c5d0dc"/><line x1="96" y1="30" x2="96" y2="170" stroke="#c5d0dc"/><rect x="104" y="40" width="110" height="8" fill="#e9a23b"/><rect x="104" y="66" width="80" height="8" fill="#e9a23b"/><rect x="104" y="92" width="130" height="8" fill="#e9a23b"/><rect x="104" y="118" width="60" height="8" fill="#e9a23b"/>'],
"met-vista-portico": ["Vista do pórtico", "Com UMA peça do pórtico selecionada, isola no 3D todas as peças do mesmo pórtico (a tesoura inteira: banzos, diagonais, montantes e pilares) e oferece Salvar como vista 3D.", "Para pôr a tesoura ou o pórtico numa prancha: a vista salva fica em Navegador › Vistas 3D e é arrastada para a folha.", "Acha o pórtico pela referência da biblioteca de pórticos; sem ela, pelo plano (mesmo Z, 15 cm). Terça e corrente não pertencem a pórtico.",
'<polyline points="40,150 160,50 280,150" fill="none" stroke="#e9a23b" stroke-width="5"/><line x1="40" y1="150" x2="280" y2="150" stroke="#e9a23b" stroke-width="5"/><polyline points="70,150 100,100 130,150 160,80 190,150 220,100 250,150" fill="none" stroke="#a86a10" stroke-width="2.4"/>'],
"met-dobrada": ["Chapa dobrada", "Peça de chapa fina dobrada (L, U, Ue, Z, cartola ou polilinha livre) com espessura e raio interno; o 3D, o peso e o IFC saem dela.", "Rufos, calhas, perfis de acabamento, cantoneiras e Us dobrados em dobradeira.", "Raio interno menor que a espessura pode trincar: confira com a dobradeira e o aço.",
'<polyline points="80,60 60,60 60,150 200,150 200,60 220,60" fill="none" stroke="#a86a10" stroke-width="8.4" stroke-linejoin="round"/><polyline points="80,60 60,60 60,150 200,150 200,60 220,60" fill="none" stroke="#e9a23b" stroke-width="6" stroke-linejoin="round"/><text x="130" y="175" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">t e raio interno</text>'],
"met-planif": ["Planificação", "O comprimento desenvolvido da chapa dobrada pelo fator K e a chapa plana com as linhas de dobra, o ângulo e o sentido de cada dobra — e o DXF para o corte.", "Antes de cortar a chapa que vai para a dobradeira.", "K = 0,33 é de partida: a dobradeira informa o K da ferramenta e do aço dela.",
'<rect x="40" y="70" width="240" height="60" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><line x1="110" y1="62" x2="110" y2="138" stroke="#1d2733" stroke-width="1.2" stroke-dasharray="8 3 2 3"/><line x1="210" y1="62" x2="210" y2="138" stroke="#1d2733" stroke-width="1.2" stroke-dasharray="8 3 2 3"/><text x="110" y="55" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">D1 90°</text><text x="210" y="55" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">D2 90°</text><text x="160" y="155" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">Ld = abas + dobras (K)</text>'],
"met-nesting": ["Nesting de chapas", "Arruma as chapas de cada espessura e aço nas chapas comerciais (1200 × 3000, 1500 × 3000, 1500 × 6000…) pelo retângulo envolvente e diz o aproveitamento.", "Na compra de chapa e no corte a laser, plasma ou oxicorte.", "A folga entre peças depende do processo: laser pede menos que oxicorte.",
'<rect x="30" y="40" width="260" height="120" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><rect x="38" y="48" width="90" height="60" fill="#e9a23b" stroke="#a86a10" stroke-width="1.2"/><rect x="134" y="48" width="70" height="40" fill="#e9a23b" stroke="#a86a10" stroke-width="1.2"/><rect x="134" y="94" width="40" height="40" fill="#e9a23b" stroke="#a86a10" stroke-width="1.2"/><rect x="38" y="114" width="60" height="38" fill="#e9a23b" stroke="#a86a10" stroke-width="1.2"/><text x="160" y="180" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">aproveitamento %</text>'],
"met-pintura": ["Pintura e peso", "Área de pintura (perímetro do perfil × comprimento; chapas dos dois lados) e peso por peça, por marca e total, com a tinta de 1 a 4 demãos pelo rendimento — ou pelo SISTEMA DE PINTURA do ambiente (ISO 12944: demãos, EPS, preparo de superfície e litros).", "No orçamento da pintura e do aço — \"Orçamento da estrutura (por peso)\" fecha o orçamento inteiro com preço: aço por kg, ligações, pintura por demão (SINAPI), içamento e frete.", "O rendimento real está na ficha técnica da tinta (sólidos por volume e espessura seca): rendimento = SV × 10 ÷ EPS.",
'<rect x="60" y="80" width="200" height="16" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><rect x="152" y="96" width="16" height="50" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><rect x="60" y="146" width="200" height="16" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><polyline points="40,76 60,72 80,76 100,72 120,76 140,72 160,76 180,72 200,76 220,72 240,76 260,72 280,76" fill="none" stroke="#e9a23b" stroke-width="3"/><text x="160" y="185" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">m² = perímetro × comprimento</text>'],
"met-desenho": ["Desenho de fabricação", "Uma folha A3 por marca e por conjunto soldado, no Padrão RA e com o carimbo: vista com a furação cotada da ponta, cortes, chanfros, dobras, solda AWS A2.4 e a lista de material.", "Na oficina: o que cada peça leva antes de ir para a montagem.", "Caderno em PDF com todas, PDF por marca (.zip) ou nas Pranchas do projeto.",
'<rect x="30" y="30" width="260" height="150" fill="none" stroke="#1d2733" stroke-width="1.6"/><rect x="200" y="130" width="90" height="50" fill="none" stroke="#1d2733" stroke-width="1"/><rect x="50" y="70" width="130" height="30" fill="#c5d0dc" stroke="#4f6275" stroke-width="1.2"/><circle cx="160" cy="85" r="5" fill="#fff" stroke="#3a4652"/><circle cx="145" cy="85" r="5" fill="#fff" stroke="#3a4652"/><line x1="50" y1="115" x2="160" y2="115" stroke="#8a94a3" stroke-width="0.8" stroke-dasharray="3 3"/><text x="245" y="160" font-size="11" font-family="sans-serif" fill="#1d2733" text-anchor="middle">carimbo RA</text>']
},
registrarDicas: function () {
try { var x = this.cfg(); if (e()) e().configurar({ kModo: x.kModo, k: x.k }); } catch (A) {}
var y = a.DicaRica, z = this; if (!y || !y.item) return;
Object.keys(this.DICAS).forEach(function (A) {
var B = z.DICAS[A], C = "mf-" + A;
y.item(C, { titulo: B[0], oQueE: B[1], ondeUsa: B[2], dica: B[3], svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">' + B[4] + "</svg>" });
y.registrar(A, C);
});
}
};
a.MetalFabUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
