/*RA:eead3d33645204791737d92a87012790:cbb49ac5e8b8019063c49a6f9ff47160*/
(function (a) {
"use strict";
function b() { return a.BIM; }
function c(f) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(f); else if (b() && b().hint) b().hint(f); } catch (g) { } }
var d = "orcapro:bim:wf-quadro";
var e = {
modo: function () {
if (a.WoodFrameModo === undefined) { try { a.WoodFrameModo = a.localStorage && a.localStorage.getItem(d) === "1" ? "quadro" : "normal"; } catch (f) { a.WoodFrameModo = "normal"; } }
return a.WoodFrameModo === "quadro" ? "quadro" : "normal";
},
definirModo: function (f) {
a.WoodFrameModo = f === "quadro" ? "quadro" : "normal";
try { if (a.localStorage) a.localStorage.setItem(d, a.WoodFrameModo === "quadro" ? "1" : "0"); } catch (g) { }
try { if (a.BimRibbon && a.BimRibbon.setAtivo) a.BimRibbon.setAtivo("wf-quadro", a.WoodFrameModo === "quadro"); } catch (g) { }
this.sincBotao();
try { if (b() && b().editarReconstruir) b().editarReconstruir(); } catch (g) { }
return a.WoodFrameModo;
},
alternar: function (f) {
var g = f === true ? "quadro" : (f === false ? "normal" : (this.modo() === "quadro" ? "normal" : "quadro"));
if (!this.temWf()) { c("Este modelo não tem parede Wood Frame: o quadro só aparece nas paredes de tipo \"Wood Frame · …\" (use Converter para Wood Frame…)."); return false; }
this.definirModo(g);
c(g === "quadro" ? "Raio-X do quadro: só a madeira (guias, montantes, ombreiras, vergas, bloqueadores); as placas somem em TODAS as paredes Wood Frame (" + (+a.WoodFrameTem || 0) + " no modelo); parede de alvenaria ou de outro tipo não muda." : "Parede inteira de novo (camadas e placas).");
return true;
},
temWf: function () { return (+a.WoodFrameTem || 0) > 0; },
paramVista: function () {
if (!this.temWf()) return null;
return { id: "wf:quadro", rotulo: "Mostrar quadro Wood Frame", tipo: "sim-nao", valor: this.modo() === "quadro" };
},
mudarVista: function (f, g) {
if (f !== "wf:quadro") return false;
var h = g === true || g === "true" || g === "sim";
if (h !== (this.modo() === "quadro")) this.alternar(h);
return true;
},
botaoBarra: function (f, g) {
var h = this, i = f("button", "rv-vb");
i.type = "button"; i.setAttribute("data-rv-vb", "wf-quadro"); i.setAttribute("aria-pressed", this.modo() === "quadro" ? "true" : "false");
i.setAttribute("aria-label", "Quadro Wood Frame"); i.title = "Quadro WF: esconde as chapas e camadas de TODAS as paredes Wood Frame e mostra só a estrutura. A parede selecionada sempre mostra o próprio quadro.";
i.innerHTML = g("camadas", 14) + "<span>Quadro WF</span>";
i.hidden = !this.temWf();
i.onclick = function () { h.alternar(); };
this._bt = i;
if (!this._ouvindo && a.addEventListener) { this._ouvindo = true; a.addEventListener("bim:wf", function () { h.sincBotao(); try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (j) { } }); }
return i;
},
sincBotao: function () {
var f = this._bt; if (!f) return;
var g = this.temWf();
if (f.hidden === g) f.hidden = !g;
f.setAttribute("aria-pressed", this.modo() === "quadro" ? "true" : "false");
},
_estado: function () {
var f = b(), g = a.BimEdit;
if (!f || !f.editarOps || !g) return null;
try { return g.aplicar(f.editarOps()); } catch (h) { return null; }
},
_opcoes: function () {
var f = { empresa: "RA Engenharia", codigo: "EST-MAD-WF", revisao: "R00", numeracao: {} };
try {
var g = a.BimFolhaUI, h = g && g.G && g.G(), i = h && a.Store && a.Store.obter(g.empresa(), "obras", h._bimSel);
if (i) { f.obra = i.nome || ""; f.proprietario = i.clienteNome || ""; f.local = i.local || i.endereco || ""; }
f._chave = "ra:wf:painel:" + String((h && h._bimSel) || "geral");
} catch (j) { }
try { f.numeracao = JSON.parse(a.localStorage.getItem(f._chave || "ra:wf:painel:geral") || "{}") || {}; } catch (j) { f.numeracao = {}; }
return f;
},
_baixar: function (f, g, h) {
if (a.TesteModulo && a.TesteModulo.marcarArquivo) { var i = a.TesteModulo.marcarArquivo(f, g, h, ""); if (!i) return false; f = i.nome; g = i.dados; }
var j = a.document; if (!j) return false;
try { var k = new Blob([g], { type: h }), l = URL.createObjectURL(k), m = j.createElement("a"); m.href = l; m.download = f; j.body.appendChild(m); m.click(); m.remove(); setTimeout(function () { URL.revokeObjectURL(l); }, 5000); return true; } catch (n) { return false; }
},
pranchas: function (f, g) {
var h = a.WoodFramePranchas, i = a.SvgPdf;
if (!h || !i) { c("O gerador de pranchas do Wood Frame não carregou."); return false; }
var j = this._estado();
if (!j) { c("Abra o editor 3D para gerar as pranchas do Wood Frame."); return false; }
var k = this._opcoes(); if (f && f.ok) k.calculo = f;
var l = h.gerar(j, k);
try { a.localStorage.setItem(k._chave || "ra:wf:painel:geral", JSON.stringify(k.numeracao || {})); } catch (n) { }
if (!l.ok) { c("Pranchas Wood Frame: " + (l.avisos[l.avisos.length - 1] || "não há parede de Wood Frame no modelo.")); return false; }
if (g === "dxf") return this._dxf(l);
var m = this._baixar("pranchas-wood-frame.pdf", i.pdf(l.folhas.map(function (n) { return n.svg; }), { titulo: "Pranchas Wood Frame" }), "application/pdf");
c(m ? (l.folhas.length + " pranchas Wood Frame em PDF (A1): " + l.paineis.length + " painéis" + (l.avisos.length ? " · " + l.avisos.length + " aviso(s): " + l.avisos[0] : "") + ".") : "Não foi possível baixar o PDF das pranchas.");
return !!m;
},
_dxf: function (f) {
var g = a.PranchasDxf, h = a.BimBcf;
if (!g || !h || !h.zipEscrever) { c("O DXF das pranchas (ou o gerador de .zip) não carregou."); return false; }
var i = null; try { i = g.arquivos(f); } catch (k) { c("DXF das pranchas Wood Frame: " + (k && k.message ? k.message : String(k))); return false; }
if (!i || !i.nomes.length) { c("DXF das pranchas Wood Frame: " + ((i && i.avisos[0]) || "nada gerado") + "."); return false; }
var j = this._baixar("pranchas-wood-frame-dxf.zip", h.zipEscrever(i.arquivos), "application/zip");
c(j ? i.nomes.length + " DXF das pranchas Wood Frame (R2000, mm de papel 1:1, layers do Padrão RA)" + (i.avisos.length ? " · " + i.avisos.length + " aviso(s): " + i.avisos[0] : "") + ". O AutoCAD abre direto e salva em DWG." : "Não foi possível baixar o DXF das pranchas.");
return !!j;
},
_opcCalc: function (f) {
var g = {};
try {
var h = a.Gestao, i = String((h && h._bimSel) || "geral"), j = a.localStorage.getItem("orcapro:madeira:eng:v1:" + i), k = j ? JSON.parse(j) : null, l = k && k.estado && k.estado.obra ? k.estado.obra : {};
if (l.lat != null && l.lon != null) g.vento = { local: { lat: Number(l.lat), lon: Number(l.lon), descricao: l.local || "" }, categoria: l.categoria || "II", grupoS3: l.grupoS3 || 2, s1tipo: l.s1tipo || "plano", s1: l.s1 != null ? l.s1 : 1 };
if (l.v0 != null && Number(l.v0) > 0) g.vento = { v0: Number(l.v0), categoria: l.categoria || "II", grupoS3: l.grupoS3 || 2, s1tipo: l.s1tipo || "plano", s1: l.s1 != null ? l.s1 : 1 };
if (l.umidade) g.umidade = Number(l.umidade);
} catch (p) { }
try {
var m = a.WoodFrameCalc, n = f && f.telhados;
if (m && m.coberturaDoEstado && n && n.length) { var o = m.coberturaDoEstado(f, null); if (o && !o.erro) g.cobertura = o; }
} catch (p) { }
return g;
},
_obraId: function () { try { var f = a.Gestao; return String((f && f._bimSel) || "geral"); } catch (g) { return "geral"; } },
calcular: function (f, g) {
var h = this._opcoes(), i = a.WoodFrameQuadro, j;
try {
var k = i && i.vaosDasParedes ? (i.vaosDasParedes(f, h) || {}) : {};
j = JSON.parse(JSON.stringify({ estado: { caixas: f.caixas, telhados: f.telhados || [] }, vaos: k, opc: this._opcCalc(f), obraId: this._obraId() }));
} catch (s) { g(null, "não consegui preparar o modelo para o cálculo: " + (s && s.message ? s.message : s)); return false; }
var l = false, m = null;
function n(s, t) { if (l) return; l = true; try { if (s && s.ok && a.WoodFrameCalc && a.WoodFrameCalc.guardar) a.WoodFrameCalc.guardar(s); } catch (u) { } try { if (m) m.terminate(); } catch (u) { } g(s, t); }
if (typeof a.Worker === "function") {
var o = ""; try { var p = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (p) o = "?v=" + p[1]; } catch (s) { }
try {
m = new a.Worker("js/madengworker.js" + o);
m.onmessage = function (s) {
var t = s.data || {};
if (t.tipo === "fim-woodframe") { try { n(JSON.parse(t.texto)); } catch (u) { n(null, "resposta ilegível do cálculo"); } }
else if (t.tipo === "erro") n(null, t.mensagem || "o cálculo falhou");
};
m.onerror = function () { n(null, "o Worker do cálculo não abriu"); };
m.postMessage({ tipo: "woodframe", id: 1, entrada: j });
return true;
} catch (s) { m = null; }
}
var q = a.WoodFrameCalc;
try { var r = q && a.MadLigCalc && a.MadWoodFrame ? q.calcular(j) : null; if (r) n(r); else n(null, "o Worker não abriu e os motores não estão na página"); } catch (s) { n(null, s && s.message ? s.message : String(s)); }
return true;
},
pranchasCalculadas: function (f) {
var g = this, h = this._estado(), i = a.WoodFrameQuadro, j = null, k = false;
if (!h) { c("Abra o editor 3D para gerar as pranchas do Wood Frame."); return false; }
if (!i || !(h.caixas || []).some(function (l) { return i.ehWf(l); })) return this.pranchas(null, f);
c("Wood Frame: calculando as paredes (NBR 7190-1:2022)…");
this.calcular(h, function (l, m) {
var n;
if (!l || !l.ok) { c("Cálculo do Wood Frame: " + (m || (l && l.motivo) || "sem resultado") + " — pranchas sem o cálculo."); n = g.pranchas(null, f); }
else n = g.pranchas(l, f);
j = n; if (k) return;
});
k = true;
return j === null ? true : j;
},
memorial: function () {
var f = this, g = this._estado(), h = a.WoodFrameMemorial;
if (!g) { c("Abra o editor 3D para gerar o memorial do Wood Frame."); return false; }
if (!h) { c("O gerador do memorial do Wood Frame não carregou."); return false; }
c("Wood Frame: calculando as paredes (NBR 7190-1:2022)…");
return this.calcular(g, function (i, j) {
if (!i || !i.ok) { c("Memorial do Wood Frame: " + (j || (i && i.motivo) || "sem resultado") + "."); return; }
var k = f._opcoes(), l = h.gerar(i, { obra: { nome: k.obra || "", cidade: k.local || "", proprietario: k.proprietario || "" }, documento: { numero: k.codigo || "EST-MAD-WF", revisao: k.revisao || "R00", data: new Date().toISOString().slice(0, 10) } });
if (!l.ok) { c("Memorial do Wood Frame: " + (l.motivo || "não gerou")); return; }
var m = f._baixar("memorial-wood-frame.html", l.html, "text/html;charset=utf-8");
c(m ? "Memorial do Wood Frame (" + l.tabelas + " tabelas)" + (l.preliminar ? " — PRELIMINAR: " + i.motivosPreliminar[0] : "") + "." : "Não foi possível baixar o memorial.");
});
},
aplicarSecaoCalculada: function () {
var f = this, g = this._estado(), h = a.WoodFrameCalc, i = b(), j = a.WoodFrameQuadro;
if (!g || !i || !i.editarLote || !h || !h.planoAplicar) { c("Abra o editor 3D para aplicar a seção calculada do Wood Frame."); return false; }
var k = h.ultimo();
if (!k) { c("Calcule antes (Memorial ou Pranchas Wood Frame): não há cálculo para aplicar."); return false; }
var l = {}; try { l = j && j.vaosDasParedes ? (j.vaosDasParedes(g, this._opcoes()) || {}) : {}; } catch (q) { l = {}; }
if (!h.vigente(g, l, k, { opc: this._opcCalc(g), obraId: this._obraId() })) { c("O cálculo do Wood Frame está DESATUALIZADO (o modelo mudou depois dele): calcule de novo antes de aplicar."); return false; }
var m = i.editarOps(), n = 0;
m.forEach(function (q) { var r = /^[eaf](\d+)$/.exec(String(q && q.id || "")); if (r) n = Math.max(n, parseInt(r[1], 10)); });
var o = h.planoAplicar(g, k, n);
if (!o.ok) { c("Aplicar a seção calculada: " + o.motivo); return false; }
if (o.vazio) { c("Nada a aplicar: o modelo já está na seção, no espaçamento e no prego calculados." + (o.pendencias.length ? " Pendência: " + o.pendencias[0] : "")); return false; }
if (!i.editarLote(o.lote)) { c("Aplicar a seção calculada: o editor recusou o lote."); return false; }
c("Seção calculada aplicada em " + o.resumo.length + " parede(s) (" + o.resumo[0].id + ": " + o.resumo[0].mudancas.join("; ") + ") — um Ctrl+Z desfaz tudo. Recalculando…");
var p = this._estado();
if (p) this.calcular(p, function (q, r) {
if (!q || !q.ok) { c("Seção aplicada; o recálculo falhou: " + (r || (q && q.motivo) || "sem resultado") + "."); return; }
c("Seção aplicada e recalculado: " + (q.preliminar ? "PRELIMINAR — " + q.motivosPreliminar[0] : "atende") + " (η máx. " + q.resumo.etaMax.toFixed(2).replace(".", ",") + ").");
});
return true;
},
registrar: function (f) {
var g = this, h = a.BimRibbon;
if (!h || !h.acrescentar) return false;
h.acrescentar("vista", "Vista", "Exibir", [
{ id: "wf-quadro", rotulo: "Quadro de\nmadeira", icone: "camadas", tipo: "alterna", dica: "Raio-X do Wood Frame: esconde a casca e as placas das paredes de quadro de madeira e mostra só as guias, os montantes, as ombreiras, as vergas, os cripples e os bloqueadores. Clique de novo para voltar." }
]);
h.acrescentar("vista", "Vista", "Composição da folha", [
{ id: "wf-pranchas", rotulo: "Pranchas\nWood Frame", icone: "prancha", grande: true, dica: "Gera o jogo de pranchas do Wood Frame num PDF A1 com o carimbo RA: planta de painéis (P01, P02… e o sentido de montagem), a elevação de cada painel (montantes com eixo e cotas acumuladas, guias, vãos com verga, ombreiras e cripples, bloqueadores, OSB com as juntas, chumbadores e hold-downs) com a lista de corte, a lista consolidada da obra (m³ e peças por seção) e os detalhes típicos desenhados do tipo de parede (canto, encontro, junta de OSB, esquadria, base, topo e verga)." },
{ id: "wf-pranchas-dxf", rotulo: "Baixar DXF\nWood Frame", icone: "prancha", dica: "Baixa as mesmas pranchas do Wood Frame em DXF (R2000, mm de papel 1:1, layers e penas do Padrão RA, textos e cotas como entidades, carimbo RA), um arquivo por folha dentro de um .zip. O AutoCAD abre direto e salva em DWG. Roda o cálculo antes, como as pranchas em PDF." },
{ id: "wf-memorial", rotulo: "Memorial\nWood Frame", icone: "prancha", dica: "Calcula as paredes de Wood Frame pela NBR 7190-1:2022 (montante, verga, contraventamento por OSB, hold-down, ligações) e baixa o MEMORIAL DE CÁLCULO em HTML. Sai PRELIMINAR enquanto o vento não estiver calculado (informe a localização da obra no módulo Madeira) ou houver premissa sem confirmação do RT." },
{ id: "wf-aplicar", rotulo: "Aplicar seção\ncalculada", icone: "camadas", dica: "Aplica o resultado do último cálculo do Wood Frame: troca o tipo das paredes que reprovam (38×89 → 38×140 …), o espaçamento dos montantes e o prego de borda do OSB, e recalcula. É uma ação sua; um Ctrl+Z desfaz tudo de uma vez. Precisa de um cálculo vigente (rode o Memorial ou as Pranchas antes)." }
]);
f["wf-quadro"] = function (i) { return g.alternar(i && i.ligado !== undefined ? !!i.ligado : undefined); };
f["wf-pranchas"] = function () { return g.pranchasCalculadas(); };
f["wf-pranchas-dxf"] = function () { return g.pranchasCalculadas("dxf"); };
f["wf-memorial"] = function () { return g.memorial(); };
f["wf-aplicar"] = function () { return g.aplicarSecaoCalculada(); };
return true;
}
};
a.WoodFrameUI = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
