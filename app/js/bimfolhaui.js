/*RA:93e41b20625be3e41f68005d50244ba0:3fb99ecbf91fafb09459fa16170db8cc*/
(function (a) {
"use strict";
function b() { return a.Prancha; }
function c() { return a.PranchaUI; }
function d() { return a.Desenho2D; }
function e() { return a.Bim2D; }
function f(o, p) { try { if (a.UI && a.UI.toast) a.UI.toast(o, p || "info"); } catch (q) {} }
function g(o) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(o); } catch (p) {} }
function h(o) { return String(o == null ? "" : o).replace(/[&<>"]/g, function (p) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[p]; }); }
function i(o) { return JSON.parse(JSON.stringify(o)); }
function j(o) { return Array.isArray(o) ? o : []; }
function k(o, p) { try { return b().formatoDaFolha(o, p).formato; } catch (q) { return o.formato || "A1"; } }
var l = 96 / 25.4;
var m = "text/x-orcapro-vista";
var n = {
_G: null, _desenhos: {}, _sel: null, _telas: {}, _ultimoArquivo: null, _pilha: [], _refazerP: [], _ferr: null, _menu: null, _editor: null,
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && b() && c() && b().colocarViewport); } catch (o) { return false; } },
G: function () { return this._G || a.Gestao || null; },
obraKey: function () { var o = this.G(); return String((o && o._bimSel) || "geral"); },
empresa: function () { try { return a.Auth && a.Auth.empresaId ? a.Auth.empresaId() : null; } catch (o) { return null; } },
registros: function () {
var o = this.G(), p; try { p = (o && o._prRegs) ? o._prRegs() : []; } catch (r) { return []; }
var q = b(); if (!q || !q.idsUnicos) return p;
return j(p).map(function (r) {
var s = r && q.idsUnicos(r.folhas); if (!r || s === r.folhas) return r;
var t = {}; Object.keys(r).forEach(function (u) { t[u] = r[u]; }); t.folhas = s; return t;
});
},
salvarRegistro: function (o, p) {
if (!a.Store) return null;
this._conferirObra();
if (!p && o && o.id) {
var q = this.registros().filter(function (t) { return String(t.id) === String(o.id); })[0];
var r = q ? this._passo(q, o) : null;
if (r) { this._nDesenhos = (this._nDesenhos || 0) + 1; this._pilha.push(r); if (this._pilha.length > 60) this._pilha.shift(); this._refazerP = []; }
}
var s = a.Store.salvar(this.empresa(), "bim_pranchas", o);
if (!s) f("Não consegui salvar a folha (armazenamento cheio?).", "erro");
else { this._marcar(s); try { if (e() && e().atualizarBolhasFolha) e().atualizarBolhasFolha(); } catch (t) {} }
return s;
},
_conferirObra: function () { var o = this.obraKey(); if (this._pilhaObra !== o) { this._pilha = []; this._refazerP = []; this._marcas = {}; this._pilhaObra = o; } return o; },
_jsonF: function (o) { return JSON.stringify(o == null ? null : o); },
_marcar: function (o) {
var p = this; this._marcas = this._marcas || {};
j(o.folhas).forEach(function (q) { p._marcas[o.id + "|" + q.id] = p._jsonF(q); });
this._marcas[o.id + "|carimbo"] = this._jsonF(o.carimbo || null);
},
_passo: function (o, p) {
var q = this, r = {}, s = 0, t = {};
j(o.folhas).forEach(function (B) { t[B.id] = B; });
j(p.folhas).forEach(function (B) { var C = t[B.id]; if (C && q._jsonF(C) !== q._jsonF(B)) { r[B.id] = i(C); s++; } });
var u = this._jsonF(o.carimbo || null) !== this._jsonF(p.carimbo || null);
var v = this._jsonF(o.margens || null) !== this._jsonF(p.margens || null);
var w = this._jsonF(o.norma || null) !== this._jsonF(p.norma || null);
var x = j(o.folhas).map(function (B) { return B.id; }), y = j(p.folhas).map(function (B) { return B.id; }), z = x.join("|") !== y.join("|") && x.length === y.length;
if (!s && !u && !z && !v && !w) return null;
var A = { obra: this.obraKey(), regId: String(o.id), folhas: r };
if (z) A.ordem = x;
if (v) A.margens = o.margens ? i(o.margens) : null;
if (w) A.norma = o.norma ? i(o.norma) : null;
if (u) A.carimbo = i(o.carimbo || null);
return A;
},
_chaveProjeto: function () { return "orcapro:bim:projeto:" + this.obraKey(); },
projeto: function () {
var o = null; try { o = JSON.parse(a.localStorage.getItem(this._chaveProjeto()) || "null"); } catch (p) { o = null; }
if (!o || typeof o !== "object") o = {};
o.revisoes = b() ? b().revisoesProjeto(o) : j(o.revisoes);
return o;
},
gravarProjeto: function (o) { try { a.localStorage.setItem(this._chaveProjeto(), JSON.stringify(o)); return true; } catch (p) { f("Não consegui guardar as revisões neste aparelho.", "erro"); return false; } },
idFolha: function (o, p) { return "fl-" + o + "--" + p; },
ehFolha: function (o) { return /^fl-.+--.+/.test(String(o || "")); },
achar: function (o) {
var p = /^fl-(.+)--(.+)$/.exec(String(o || "")); if (!p) return null;
var q = this.registros().filter(function (u) { return String(u.id) === p[1]; })[0]; if (!q) return null;
var r = b().normalizar(q), s = -1;
r.folhas.forEach(function (u, v) { if (u.id === p[2]) s = v; });
if (s < 0) return null;
var t = a.FolhaQuadroUI ? a.FolhaQuadroUI.atualizar(this, r.folhas[s]) : false;
return { reg: q, pr: r, folha: r.folhas[s], ix: s, geo: b().geometriaDe(r, r.folhas[s]), quadroMudou: t };
},
gravarFolha: function (o, p, q) {
var r = o.reg, s = b().normalizar(r);
s.folhas[o.ix] = p;
s.id = r.id; s.obraId = r.obraId; s.criadoEm = r.criadoEm;
return this.salvarRegistro(s, q);
},
nomeFolha: function (o, p) { return b().numeroFolha(o, p) + " - " + (p.conteudo || "Sem nome"); },
empresaDados: function () { try { return a.Empresa && a.Empresa.dados ? a.Empresa.dados() : {}; } catch (o) { return {}; } },
templatePrancha: function () { try { var o = e(); return (o && o.estado && (o.estado().templateAtivo || {}).prancha) || null; } catch (p) { return null; } },
conjunto: function (o) {
var p = this.registros(), q = p.filter(function (x) { return x.origem === "folhas"; })[0];
if (q) {
if (!q.carimbo || !q.carimbo.modelo) { q = i(q); q.carimbo = q.carimbo || {}; q.carimbo.modelo = "RA"; }
return q;
}
var r = this.templatePrancha() || {}, s = null;
try { s = a.Store.obter(this.empresa(), "obras", this.G()._bimSel); } catch (x) { s = null; }
s = s || {};
var t = r.carimbo || {};
var u = o || r.formato || "A1", v = a.FolhaNorma, w = v ? v.paraConjuntoNovo(p) : null;
q = b().normalizar({ nome: "Folhas do projeto", formato: u, orientacao: r.orientacao || (w && u === "A4" ? "retrato" : undefined), origem: "folhas", norma: w, folhas: [], coluna: r.coluna || [],
carimbo: { modelo: t.modelo === "simples" ? "simples" : "RA", obra: s.nome || "", proprietario: s.clienteNome || "",
local: s.local || s.endereco || "", data: new Date().toLocaleDateString("pt-BR") } });
q.obraId = String(this.G()._bimSel || ""); q.criadoEm = new Date().toISOString(); delete q.id;
return q;
},
normaDaObra: function () {
var o = a.FolhaNorma; if (!o) return null;
var p = this.registros().filter(function (q) { return q && q.origem === "folhas"; })[0]; return p ? o.ativa(p) : null;
},
normaMudou: function () {
this._desenhos = {};
try { var o = a.BimModeloVista; if (o && o._redesenharAbertas) o._redesenharAbertas(true); } catch (p) {}
this._repintarTodas();
},
novaFolha: function (o) {
var p = this.conjunto(o);
var q = b().normalizar(p), r = q.folhas.length + 1;
q.folhas.push(b().normalizar({ folhas: [{ id: "f" + Date.now().toString(36) + r, n: r, conteudo: "Folha " + ("0" + r).slice(-2), escala: "indicada" }] }).folhas[0]);
q.id = p.id; q.obraId = p.obraId; q.criadoEm = p.criadoEm;
if (!q.id) delete q.id;
var s = this.salvarRegistro(q); if (!s) return null;
var t = this.idFolha(s.id, q.folhas[q.folhas.length - 1].id);
this.abrir(t);
return t;
},
_apagadas: [],
_proximoNumero: function (o, p) {
var q = {}; j(o.folhas).forEach(function (w) { q[b().numeroFolha(o, w)] = 1; });
var r = /^(.*?)(\d+)$/.exec(String(p.numero || "")); if (!r) return "";
var s = r[2].length, t = parseInt(r[2], 10);
for (var u = 1; u < 500; u++) { var v = r[1] + ("000000" + (t + u)).slice(-Math.max(s, String(t + u).length)); if (!q[v]) return v; }
return "";
},
duplicarFolha: function (o, p) {
var q = this.achar(o); if (!q) { f("Folha não encontrada.", "aviso"); return null; }
var r = i(q.reg), s = b().normalizar(r), t = i(q.folha), u = 1;
s.folhas.forEach(function (A) { u = Math.max(u, A.n + 1); });
var v = {}; s.folhas.forEach(function (A) { v[A.id] = 1; });
var w = "f" + Date.now().toString(36) + u; while (v[w]) w += "x";
t.id = w; t.n = u; t.auto = ""; t.numero = this._proximoNumero(s, q.folha);
t.conteudo = (t.conteudo || "Folha") + " (cópia)";
if (p === "carimbo") t.blocos = [];
else if (p === "vistas") t.blocos = j(t.blocos).filter(function (A) { return A.tipo === "viewport" || A.tipo === "vista"; });
s.folhas.push(t);
s.id = r.id; s.obraId = r.obraId; s.criadoEm = r.criadoEm;
var x = this.salvarRegistro(s, true); if (!x) return null;
var y = this.idFolha(x.id, w);
try { var z = this.G(); if (z && z._nivArvore) z._nivArvore(); } catch (A) {}
this.abrir(y);
g("Folha duplicada" + (p === "carimbo" ? " (só o carimbo)" : p === "vistas" ? " (com as vistas)" : p === "vistas-desenhos" ? " (com as vistas e os desenhos)" : "") + ": " + this.nomeFolha(b().normalizar(x), t) + ".");
return y;
},
duplicarConstruirDemolir: function (o, p) {
p = p || {};
var q = this, r = this.achar(o), s = a.BimVistasDisc, t = a.BimFases, u = this._estadoBim(), v = d();
if (!r || !s) { f("Folha não encontrada.", "aviso"); return null; }
if (!u) { f("Abra o modelo da obra primeiro.", "aviso"); return null; }
var w = this._opcCD(), x = { novo: 0, demolido: 0, existente: 0 };
var y = t ? t.classificar(u, t.faseNova(t.lista(u)), w.deps) : null;
if (y) { x.novo = y.n.novo; x.demolido = y.n.demolido + y.n.temporario; x.existente = y.n.existente; }
if (!x.demolido && !x.existente) { if (!p.calado) f("Nada está marcado como existente nem a demolir: marque as fases (Propriedades da peça, ou Modificar › Demolir) e gere a prancha de novo.", "aviso"); if (p.calado) return null; }
var z = i(r.reg), A = b().normalizar(z), B = s.folhaConstruirDemolir(r.folha, { nome: p.nome }), C = B.folha, D = 1, E = {}, F = [];
A.folhas.forEach(function (P) { D = Math.max(D, P.n + 1); E[P.id] = 1; F.push(b().numeroFolha(A, P)); });
var G = "f" + Date.now().toString(36) + D; while (E[G]) G += "x";
C.id = G; C.n = D; C.numero = s.numeroCopia(b().numeroFolha(A, r.folha), F, function () { return q._proximoNumero(A, r.folha); });
var H = r.geo.area, I = r.geo.coluna, J = !!(I && !r.geo.semColuna && I.w >= 50 && !j(A.coluna).length), K = Math.max(40, Math.min(70, J ? I.w - 12 : H.w * 0.16));
var L = s.blocoLegenda(v.CONV_REFORMA, x, J ? I.x + 6 : H.x + H.w - K - 2, J ? I.y + 12 : H.y + 4, K);
if (L) C.blocos.push(L);
A.folhas.splice(r.ix + 1, 0, C);
A.id = z.id; A.obraId = z.obraId; A.criadoEm = z.criadoEm;
var M = this.salvarRegistro(A, true); if (!M) return null;
var N = this.idFolha(M.id, G);
try { var O = this.G(); if (O && O._nivArvore) O._nivArvore(); } catch (P) {}
if (!p.calado) this.abrir(N);
g("Prancha Construir e Demolir: " + this.nomeFolha(b().normalizar(M), C) + " — " + B.vistas + " vista(s) na convenção; " + x.novo + " peça(s) a construir, " + x.demolido + " a demolir, " + x.existente + " existente(s).");
return N;
},
folhasPedidas: function () {
var o = a.BimModeloVista, p = this; if (!this.ativo() || !o || !o.ativo() || this._pedindo) return 0;
try { var q = this.G(); if (q && q._d2Config) q._d2Config(); } catch (x) {}
if (!e() || !e()._cfg || String(e()._cfg.obraKey) !== this.obraKey()) return 0;
var r = o.estado(), s = r.auto && r.auto.folhasCD ? Object.keys(r.auto.folhasCD) : []; if (!s.length) return 0;
var t = "orcapro:bim:cdfeita:" + this.obraKey(), u = {}; try { u = JSON.parse(a.localStorage.getItem(t) || "{}") || {}; } catch (x) { u = {}; }
var v = this._estadoBim(); if (!v || !j(v.caixas).length) return 0;
var w = 0; this._pedindo = true;
try {
s.forEach(function (x) {
if (u[x]) { delete r.auto.folhasCD[x]; o.gravar(); return; }
var y = [], z = false, A = null;
p.registros().forEach(function (D) { var E = b().normalizar(D); E.folhas.forEach(function (F) { if (String(b().numeroFolha(E, F)).trim() === x) y.push({ id: p.idFolha(D.id, F.id), fid: F.id, folhas: D.origem === "folhas" }); }); });
if (y.length > 1) { var B = y.filter(function (D) { return D.folhas; }); if (B.length) y = B; }
if (y.length !== 1) return;
A = y[0].id;
p.registros().forEach(function (D) { b().normalizar(D).folhas.forEach(function (E) { if (E.cdDe && E.cdDe === y[0].fid) z = true; }); });
if (!z) { var C = p.duplicarConstruirDemolir(A, { calado: true }); if (!C) return; w++; }
u[x] = 1; try { a.localStorage.setItem(t, JSON.stringify(u)); } catch (D) {}
delete r.auto.folhasCD[x]; o.gravar();
});
} finally { this._pedindo = false; }
if (w) f("Prancha Construir e Demolir criada: está em Navegador › Folhas, logo depois da folha de origem.", "ok");
return w;
},
renomearFolha: function (o) {
var p = this, q = this.achar(o); if (!q || !a.UI || !a.UI.modal) return false;
var r = '<div style="display:grid;gap:8px;font-size:13px"><label>Número <input data-pv-ren="numero" value="' + h(b().numeroFolha(q.pr, q.folha)) + '" size="14"></label><label>Nome <input data-pv-ren="nome" value="' + h(q.folha.conteudo || "") + '" style="width:100%"></label></div>';
a.UI.modal("Renomear a folha", r, [{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }, { texto: "Renomear", classe: "primary", onClick: function () {
var s = document.querySelector('[data-pv-ren="numero"]'), t = document.querySelector('[data-pv-ren="nome"]');
var u = String(s && s.value || "").trim(), v = String(t && t.value || "").trim();
if (!u) { f("A folha precisa de um número.", "aviso"); return; }
a.UI.fecharModal(); p.definirNomeNumero(o, u, v);
} }]);
setTimeout(function () { var s = document.querySelector('[data-pv-ren="nome"]'); if (s) { s.focus(); s.select(); } }, 0);
return true;
},
definirNomeNumero: function (o, p, q) {
var r = this.achar(o); if (!r) return false;
var s = i(r.folha); s.numero = String(p == null ? "" : p); s.conteudo = String(q == null ? "" : q);
this.gravarFolha(r, s); this._renomearAbas(); this._repintarTodas(); this._pintarProps();
g("Folha renomeada: " + this.nomeFolha(b().normalizar(this.achar(o).reg), s) + ".");
return true;
},
moverFolha: function (o, p) {
var q = this.achar(o); if (!q) return false;
var r = b().moverFolhaNoConjunto(q.reg, q.ix, p);
if (!r) { g(p < 0 ? "Esta já é a primeira folha do conjunto." : "Esta já é a última folha do conjunto."); return false; }
var s = r.pr;
s.id = q.reg.id; s.obraId = q.reg.obraId; s.criadoEm = q.reg.criadoEm;
if (!this.salvarRegistro(s)) return false;
this._renomearAbas(); this._repintarTodas();
g("Folha movida para " + (p < 0 ? "cima" : "baixo") + ": " + this.nomeFolha(b().normalizar(this.achar(o).reg), this.achar(o).folha) + ".");
return true;
},
excluirFolha: function (o, p) {
var q = this.achar(o); if (!q) { f("Folha não encontrada.", "aviso"); return false; }
var r = this, s = this.nomeFolha(q.pr, q.folha);
if (p !== true) {
a.UI.modal("Excluir a folha?", '<p style="font-size:13px;line-height:1.5">A folha <b>' + h(s) + '</b> sai do conjunto' + (q.folha.auto ? " (é uma folha GERADA: \"Gerar pranchas\" de novo a recria)" : "") +
'. As vistas (plantas, cortes, elevações, 3D) <b>continuam no projeto</b>; só o quadro delas nesta folha some. Dá para desfazer em Navegador › Folhas.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }, { texto: "Excluir folha", classe: "danger", onClick: function () { a.UI.fecharModal(); r.excluirFolha(o, true); } }]);
return true;
}
var t = i(q.reg), u = b().normalizar(t);
this._apagadas.push({ obra: this.obraKey(), regId: String(t.id), folha: i(q.folha), ix: q.ix, nome: s, em: Date.now() });
if (this._apagadas.length > 20) this._apagadas.shift();
u.folhas.splice(q.ix, 1);
u.id = t.id; u.obraId = t.obraId; u.criadoEm = t.criadoEm;
var v = this.salvarRegistro(u, true); if (!v) { this._apagadas.pop(); return false; }
try { var w = this.G(); if (w && w._bimVxFechar && w._bimVxAchar && w._bimVxAchar(o)) w._bimVxFechar(o); } catch (y) {}
this.desmontar(o); this._sel = null;
try { var x = this.G(); if (x && x._nivArvore) x._nivArvore(); } catch (y) {}
g("Folha excluída: " + s + " (Navegador › Folhas › Desfazer exclusão).");
f("Folha excluída: " + s + ". Desfazer em Navegador › Folhas.", "info");
return true;
},
ultimaApagada: function () { var o = this.obraKey(), p = this._apagadas.filter(function (q) { return q.obra === o; }); return p[p.length - 1] || null; },
desfazerExclusao: function () {
var o = this.obraKey(), p = this.ultimaApagada(); if (!p) { f("Nenhuma exclusão de folha para desfazer.", "aviso"); return null; }
var q = this.registros().filter(function (x) { return String(x.id) === p.regId; })[0];
if (!q) { this._apagadas = this._apagadas.filter(function (x) { return x !== p; }); f("O conjunto dessa folha não existe mais.", "aviso"); return null; }
var r = b().normalizar(i(q)), s = {}; r.folhas.forEach(function (x) { s[x.id] = 1; });
var t = i(p.folha); if (s[t.id]) t.id += "r";
r.folhas.splice(Math.min(p.ix, r.folhas.length), 0, t);
r.id = q.id; r.obraId = q.obraId; r.criadoEm = q.criadoEm;
var u = this.salvarRegistro(r, true); if (!u) return null;
this._apagadas = this._apagadas.filter(function (x) { return x !== p; });
try { var v = this.G(); if (v && v._nivArvore) v._nivArvore(); } catch (x) {}
var w = this.idFolha(u.id, t.id); this.abrir(w);
g("Exclusão desfeita: " + p.nome + ".");
return w;
},
abrir: function (o) {
var p = this.G(), q = this.achar(o); if (!p || !q) return null;
var r = p._bimVxEst(), s = p._bimVxAchar(o), t = "Folha: " + this.nomeFolha(q.pr, q.folha);
if (!s) {
var u = p._bimVxCriarTela(o, t); if (!u) return null;
u.classList.add("bim-tela-folha");
this.montar(u, o);
r.lista.push({ id: o, nome: t, janela: null, tipo: "folha" });
}
p._bimVxAtivar(o);
try { p._nivArvore(); } catch (v) {}
return o;
},
montar: function (o, p) {
if (!o) return false;
var q = this, r = o.querySelector(".pv-tela");
if (!r) { r = document.createElement("div"); r.className = "pv-tela"; o.appendChild(r); }
r.setAttribute("data-pv-folha", p);
this._telas[p] = { tela: o, el: r };
if (!r._pvLigado) { r._pvLigado = true; this._ligar(r, p); }
if (a.ResizeObserver && !r._pvRO) { r._pvRO = new a.ResizeObserver(function () { q._ajustar(p); }); r._pvRO.observe(r); }
return this.pintar(p);
},
desmontar: function (o) { var p = this._telas[o]; if (p && p.el && p.el._pvRO) { try { p.el._pvRO.disconnect(); } catch (q) {} } delete this._telas[o]; if (this._sel && this._sel.id === o) this._sel = null; },
desenho: function (o, p, q, r, s) {
var t = a.BimModeloVista, u = this, v = arguments;
if (t && t.semRealce && !t._semRealce) return t.semRealce(function () { return u.desenho.apply(u, v); });
if (/^d3:/.test(String(o))) return this._desenho3d(o);
var w = this.obraKey();
var x = this._conferirTela();
if (this._desenhosObra !== w) { this._desenhos = {}; this._desenhosObra = w; }
var y = r === "arquitetura" || r === "estrutural" ? r : "";
var z = s === "construirDemolir" ? "~cd" : (s === "reforma" ? "~rf" : "");
var A = (q ? o + "@" + q : o) + (y ? "#" + y : "") + z;
var B = p ? null : this._desenhos[A] || null, C;
if (B) { C = this._sinalDaVista(o); if (C === null || B.sinal === C) return B; }
var D = e(), E = d(); if (!D || !E) return B;
try { var F = this.G(); if (F && F._d2Config) F._d2Config(); } catch (ka) {}
var G = D.def(o); if (!G) return B;
var H = this._sinalDaVista(o);
var I = D._p6 ? D._p6() : null, J = !!(I && I.temporarioAtivo && I.temporarioAtivo());
var K = function () { if (!I) return D._extrair(G); I._convForcada = true; try { return I.semTemporario ? I.semTemporario(function () { return D._extrair(G); }) : D._extrair(G); } finally { I._convForcada = false; } };
var L = D._cache[o], M = z ? K() : (L && L.dados && !p && !J && !(I && I.realceNaTela && I.realceNaTela(o, true)) && !L.dados._temp && !L.sujo && !L._pend && !(D._desenhandoDe && D._desenhandoDe(L.dados))) ? L.dados : (J && I.semTemporario ? I.semTemporario(function () { return D._extrair(G); }) : D._extrair(G));
if (!M || !M.ok) return B;
var N = D._anotar(G, M, true); N.linhasIfc = M.linhasIfc || [];
try {
var O = D._p6 ? D._p6() : null, P = O && O.fundoDeSistema ? O.fundoDeSistema(o, true) : null;
if (!P && N.inst) { var Q = function (ka) { if (!ka || !ka.fundo) return ka; var la = {}; Object.keys(ka).forEach(function (ma) { if (ma !== "fundo") la[ma] = ka[ma]; }); return la; }; N.inst = Object.assign({}, N.inst, { linhas: (N.inst.linhas || []).map(Q), simbolos: (N.inst.simbolos || []).map(Q) }); }
} catch (ka) { }
var R = i(D.estilo(o)); R.titulo = false; if (R.revit) R.revit = 2;
if (z) {
R.convencao = s; if (s === "reforma") delete R.corCotas;
if (s === "construirDemolir") try { var S = a.BimConstruirDemolir, T = this._estadoBim(); if (S && T && N.ambientes && N.ambientes.itens) N.ambientes.itens.forEach(function (ka) { if (S.pisoRemove(T, ka.id) && ka.pts && ka.pts.length >= 3) ka.hachura = "piso"; }); } catch (ka) { }
}
var U = a.FolhaLetra, V = !!(U && this.normaDaObra()); if (V) R.letraMin = U.CORPO;
var W = E.PAREDES_FOLHA && this.normaDaObra(); if (W) R.parede = W.parede || "cinza";
x = x && !R.visual; if (x) this.paredeDaTela(R);
if (x && R.revit) R.revit = 1;
if (x && M.subj && G.tipo === "planta") N.subj = M.subj;
if (q) R.escala = Math.max(1, Math.round(+q));
var X = { titulo: "" };
var Y = false; try { Y = !!(a.BimPrevia && BimPrevia.hidro && BimPrevia.hidro()); } catch (ka) {}
var Z = false; try { var _ = D._p6 ? D._p6() : null; Z = !!(_ && _.disciplinaDaFolha && _.disciplinaDaFolha(o)); } catch (ka) {}
try { var $ = D._p6 ? D._p6() : null; if ((Y || Z || R.visual) && $ && $.extraSvg && M.p6Estilos) X = $.extraSvg(o, M, X) || X; } catch (ka) {}
try { var aa = a.BimCoresCatUI ? a.BimCoresCatUI.paraImpressao(o, M, X) : null; if (aa) { N = D._anotar(G, aa, true); N.linhasIfc = M.linhasIfc || []; } } catch (ka) { X = { titulo: "" }; }
var ba = y === "arquitetura" && !!(a.BimGrafico && a.BimGrafico.ativo());
if (X.p6) X.p6 = this._semFita(X.p6, o, ba);
if (x && X.p6) X.p6 = this.linhasDaTela(X.p6);
if (y) N = this.semTuboDados(N, ba);
if (y === "arquitetura") X.porCategoria = true;
var ca = R.visual && a.BimVisual ? a.BimVisual.ler(R.visual, R.visualTipo) : null;
if (ca && !z) try { var da = D.fotoVisual(o, M, R, { jpeg: true }); if (da) N.fundoImg = da; this._texturaFalta(o, ca); } catch (ka) { try { console.warn("[modelo de vista] a folha saiu sem o fundo", ka); } catch (la) {} }
if (z === "~rf") X.semLegenda = true;
if (X.p6) N.p6Estilos = X.p6.estilos;
if (G.tipo === "planta") this.semSeparador(N, R);
var ea = E.svg(N, R, X);
var fa = y ? this.semInstalacao(ea.svg, ba) : ea.svg; if (y === "arquitetura" && !ca) fa = this.penasArq(fa); if (x) fa = this.projecaoDaTela(fa);
try { var ga = a.InfMapaPlantaUI, ha = a.InfMapaPlanta; if (ga && ha && G.tipo === "planta") { var ia = ga.fundoFolha(o, ea.vb, R.escala); if (ia) fa = ha.injetarNoSvg(fa, ea.vb, ia.uri, ia.texto, R.escala); else ga.pedirFolha(o, ea.vb, R.escala); } } catch (ka) { }
var ja = { vistaId: o, nome: G.nome, tipo: G.tipo, dados: N, estilo: R, svg: fa, vb: ea.vb, pena: R.pena, penasPx: E.PENAS[R.pena], escala: R.escala, def: (function () { try { return i(G); } catch (ka) { return null; } })() };
if (ca) ja.papel = { cor: ca.papel, tinta: ca.titulo.cor || ca.tinta, visual: ca.id, tipo: R.visualTipo };
if (V) ja.letra = { arrumados: {}, ordem: [] };
ja.sinal = H;
this._desenhos[A] = ja;
return ja;
},
_sinalDaVista: function (o) {
var p = e(); if (!p || !p.def || !p.estilo || !p.estado) return null;
try {
var q = p.def(o); if (!q) return null;
var r = p.estado(), s = {}, t = r.p6, u = p._p6 ? p._p6() : null, v = [q, p.estilo(o)];
["estilos", "rotulos", "acima"].forEach(function (A) { s[A] = (r[A] || {})[o]; });
Object.keys(r).forEach(function (A) { if (!(A in s) && A !== "p6") s[A] = r[A]; });
v.push(s);
if (t && typeof t === "object") {
var w = {}, x = t.vistas || {}, y = x[o] || null;
Object.keys(t).forEach(function (A) { if (A !== "vistas") w[A] = t[A]; });
var z = Object.keys(x).filter(function (A) { var B = x[A]; return A !== o && B && (B.linha || (B.tipo === "chamada" && B.paiId === o)); }).map(function (A) {
var B = x[A]; return [A, B.tipo, B.linha, B.ponto, B.numero, B.marca, B.interior, B.nivelId, !!B.iso, !!B.detalhe, B.ret, B.forma, B.circ];
});
v.push(w, y, y && u && u.efetivo ? u.efetivo(y, t) : null, z);
}
return this._modeloN() + "|" + JSON.stringify(v);
} catch (A) { return null; }
},
_modeloN: function () {
var o = a.BIM, p = o && o.editarEstado ? o.editarEstado() : null, q = p ? p.estado : null, r = p ? p.ops + "/" + p.refazer : "-", s = this._modeloVisto;
if (!s || s.k !== r || (s.st !== q && p && p.ops > 0 && o.editarEstado().estado === q)) s = this._modeloVisto = { st: q, k: r, n: (s ? s.n : 0) + 1 };
return s.n;
},
_texturaFalta: function (o, p) {
var q = this, r = a.BIM, s = this._desenhosObra; if (!p.fundo || !p.fundo.textura || !r || !r.fundoPreparar || this._texturaOk === s || this._texturaPed) return;
this._texturaPed = r.fundoPreparar(p.fundo).then(function (t) { q._texturaPed = null; q._texturaOk = s; if (t) { q._desenhos = {}; q._repintarTodas(); } }, function () { q._texturaPed = null; q._texturaOk = s; });
},
visualMudou: function () {
this._desenhos = {}; this._texturaOk = null;
var o = this._imagensExternas; if (o) Object.keys(o).forEach(function (p) { if (/^arqsvg:/.test(p)) delete o[p]; });
this._repintarTodas(); },
_prepararVisualFolhas: function (o) {
var p = this, q = e(), r = a.BIM, s = null; if (!q || !a.BimVisual || !r || !r.fundoPreparar) return Promise.resolve();
j(o).forEach(function (t) { var u = p.achar(t); j(u && u.folha && u.folha.blocos).forEach(function (v) { if (s || !v || v.tipo !== "viewport" || !v.vistaId || /^d3:/.test(v.vistaId)) return; try { var w = q.estilo(v.vistaId), x = w && w.visual ? a.BimVisual.ler(w.visual, w.visualTipo) : null; if (x && x.fundo && x.fundo.textura) s = x; } catch (y) { } }); });
if (!s) return Promise.resolve(); if (this._texturaPed) return this._texturaPed; this._texturaFalta("", s); return this._texturaPed || Promise.resolve();
},
chaveVp: function (o) { return o && o.escalaPropria ? o.vistaId + "@" + o.escala : o.vistaId; },
desenhoVp: function (o, p) { return this._comLugar(this.desenho(o.vistaId, p, o.escalaPropria ? o.escala : undefined, o.semInst, o.convencao), o.recorte); },
_comLugar: function (o, p) {
if (!o || !o.letra || !a.FolhaLetra) return o;
var q = p || { x0: o.vb.x, y0: o.vb.y, x1: o.vb.x + o.vb.w, y1: o.vb.y + o.vb.h }, r = [q.x0, q.y0, q.x1, q.y1].map(function (v) { return Math.round(v * 1000); }).join(","), s = o.letra, t, u;
if (s.arrumados[r]) return s.arrumados[r];
try { u = a.FolhaLetra.naFolha(o.svg, { k: o.escala / 1000, dados: o.dados, pena: o.penasPx && o.penasPx.cota, limite: q }); } catch (v) { return o; }
t = {}; Object.keys(o).forEach(function (v) { t[v] = o[v]; }); t.svg = u.svg; t.letraRestou = u.restou;
s.arrumados[r] = t; s.ordem.push(r); if (s.ordem.length > 4) delete s.arrumados[s.ordem.shift()];
return t;
},
DPI_3D: 300, LADO_MAX_3D: 8192, ESCALA_NOMINAL_3D: 100,
_chave3d: function (o) { return this.obraKey() + "|" + o; },
_idb3d: function (o) { return "folha3d:" + this.obraKey() + ":" + String(o).replace(/^d3:/, ""); },
_desenho3d: function (o) {
var p = (this._d3 || {})[this._chave3d(o)];
if (!p) { this._carregar3d(o); return null; }
var q = this.ESCALA_NOMINAL_3D, r = p.wMm * q / 1000, s = p.hMm * q / 1000;
var t = '<svg xmlns="http://www.w3.org/2000/svg" class="d2-svg" data-d2-tipo="3d" viewBox="0 0 ' + r + " " + s + '" preserveAspectRatio="xMidYMid meet"><image href="' + p.uri + '" x="0" y="0" width="' + r + '" height="' + s + '" preserveAspectRatio="none"/></svg>';
return { vistaId: o, nome: p.nome, tipo: "3d", svg: t, vb: { x: 0, y: 0, w: r, h: s }, escala: q, pena: "", penasPx: {}, dados: null, estilo: {}, def: null, pxW: p.pxW, pxH: p.pxH, wMm: p.wMm, hMm: p.hMm };
},
_carregar3d: function (o) {
var p = this, q = this._chave3d(o); this._d3 = this._d3 || {}; this._d3Lendo = this._d3Lendo || {};
if (this._d3Lendo[q] || !a.Idb) return;
this._d3Lendo[q] = 1;
Promise.resolve(a.Idb.get(this._idb3d(o))).then(function (r) {
if (r && r.uri) { p._d3[q] = r; Object.keys(p._telas).forEach(function (s) { try { p.pintar(s); } catch (t) {} }); }
})["catch"](function () {}).then(function () { delete p._d3Lendo[q]; });
},
_guardar3d: function (o, p) {
this._d3 = this._d3 || {}; this._d3[this._chave3d(o)] = p;
try { if (a.Idb) Promise.resolve(a.Idb.set(this._idb3d(o), p))["catch"](function () {}); } catch (q) {}
},
capturar3d: function (o, p, q) {
var r = this, s = a.BIM, t = String(o).replace(/^d3:/, "");
if (!s || !s.desenharQuadroEm) return Promise.reject(new Error("O visualizador 3D ainda não abriu: abra o modelo da obra."));
var u = Math.max(64, Math.round(p / 25.4 * this.DPI_3D)), v = Math.round(u * q / p), w = this.LADO_MAX_3D;
if (Math.max(u, v) > w) { var x = w / Math.max(u, v); u = Math.round(u * x); v = Math.round(v * x); }
var y = this.G(), z = null, A = null, B = "Vista 3D", C = a.BimSelInst, D = null;
var E = null; try { E = s.selOcSuspender ? s.selOcSuspender() : null; } catch (I) { E = null; }
try { A = s.estadoVista ? s.estadoVista() : null; } catch (I) {}
if (E) { try { E(); } catch (I) {} }
try { D = C && C.estadoTemp ? C.estadoTemp() : null; } catch (I) { D = null; }
var F = function () { try { if (D && C.restaurarTemp) C.restaurarTemp(D); } catch (I) {} };
if (t !== "atual") { z = y && y._bimVistaDe ? y._bimVistaDe(t) : null; if (!z) return Promise.reject(new Error("A vista 3D salva não existe mais.")); B = z.nome; }
var G = function (I) { return new Promise(function (J) { setTimeout(J, I); }); };
var H = Promise.resolve();
if (z) H = H.then(function () { try { s.aplicarVista(z); } catch (I) { throw new Error("Não consegui aplicar a vista 3D."); } return G(450); });
return H.then(function () {
var I = s.semTemporario3d ? s.semTemporario3d(function () { return s.desenharQuadroEm("#ffffff", u, v, { semGrade: true, ajustar: true }); }) : s.desenharQuadroEm("#ffffff", u, v, { semGrade: true, ajustar: true });
if (!I || !I.width) throw new Error("O 3D não devolveu a imagem (modelo aberto?).");
var J = I.toDataURL("image/png");
return { uri: J, pxW: I.width, pxH: I.height, wMm: p, hMm: q, nome: B, dpi: Math.round(I.width / (p / 25.4)) };
}).then(function (I) { r._restaurar3d(A); F(); return I; }, function (I) { r._restaurar3d(A); F(); throw I; });
},
_restaurar3d: function (o) {
if (!o || !a.BimVista || !a.BIM) return;
try { BIM.aplicarVista(BimVista.vista({ nome: "_antes", completa: true, camera: o.camera, cortes: o.cortes, visibilidade: o.visibilidade, aparencias: o.aparencias, modelos: o.modelos, estilo: o.estilo, medidas: o.medidas, cotaRede: o.cotaRede })); } catch (p) {}
},
vistasDetalhe: function () {
var o = e(), p = a.BimModeloVista, q = [];
try { var r = p && o && p.ativo() ? p.estado().vistas : {}; Object.keys(r).forEach(function (s) { if (r[s].detalhe && o.def(s)) q.push({ id: s, nome: r[s].nome, tipo: "Detalhe", escala: r[s].escala }); }); } catch (s) {}
return q;
},
vistasExtras: function () {
var o = [], p = e(), q = this.G();
if (p && p.DIRS_ELEV) p.DIRS_ELEV.forEach(function (s) { var t = p.idElevacao(s), u = p.def(t); if (u) o.push({ id: t, nome: u.nome, tipo: "Elevação", escala: p.estilo(t).escala }); });
o.push({ id: "d3:atual", nome: "Vista 3D atual", tipo: "Vista 3D", escala: 0 });
var r = []; try { r = q && q._bimVistaDaObra ? q._bimVistaDaObra() : []; } catch (s) {}
j(r).forEach(function (s) { if (s && s.camera && !s.hid3d && !s.hidIso) o.push({ id: "d3:" + s.id, nome: s.nome, tipo: "Vista 3D", escala: 0 }); });
return o;
},
lugarLivre: function (o, p, q) {
var r = o.geo.area, s = 12, t = 3, u = j(o.folha.blocos).map(function (y) { return { x: y.x, y: y.y, w: y.w, h: y.h + (y.tipo === "viewport" ? s : 0) }; });
for (var v = r.y + 2; v + q + s <= r.y + r.h + 0.01; v += 5) for (var w = r.x + 2; w + p <= r.x + r.w + 0.01; w += 5) {
var x = u.some(function (y) { return w < y.x + y.w + t && w + p + t > y.x && v < y.y + y.h + t && v + q + s + t > y.y; });
if (!x) return { x: w, y: v };
}
return null;
},
_caber: function (o, p) {
var q = this.achar(o), r = q && q.folha.blocos[p]; if (!r) return;
var s = q.geo.area, t = i(q.folha), u = t.blocos[p];
u.x = Math.round(Math.max(s.x, Math.min(u.x, s.x + s.w - u.w)) * 10) / 10; u.y = Math.round(Math.max(s.y, Math.min(u.y, s.y + s.h - u.h - 12)) * 10) / 10;
if (u.x !== r.x || u.y !== r.y) this.gravarFolha(q, t);
},
posicionar3d: function (o, p, q, r) {
var s = this, t = this.achar(o); if (!t) return Promise.resolve({ ok: false, erro: "Folha não encontrada." });
var u = t.geo.area, v = Math.round(Math.min(u.w * 0.6, (u.h - 14) * 1.5, 260)), w = Math.round(v / 1.5);
if (q == null || r == null) {
var x = null; while (!(x = this.lugarLivre(t, v, w)) && v > 80) { v = Math.round(v * 0.85); w = Math.round(v / 1.5); }
if (x) { q = x.x + v / 2; r = x.y + w / 2; }
}
g("Fotografando a vista 3D em " + this.DPI_3D + " dpi…");
return this.capturar3d(p, v, w).then(function (y) {
s._guardar3d(p, y);
var z = s.achar(o), A = s._desenho3d(p);
var B = s.registros().map(function (D) { return b().normalizar(D); });
var C = b().colocarViewport(z.pr, z.folha, { vistaId: p, nome: y.nome, escala: s.ESCALA_NOMINAL_3D, caixa: { w: A.vb.w, h: A.vb.h }, cx: q, cy: r, repetir: true }, B);
if (!C.ok) { f(C.erro, "aviso"); return C; }
s.gravarFolha(z, C.folha); s._caber(o, C.folha.blocos.length - 1); s._sel = { id: o, ix: C.folha.blocos.length - 1 };
s.pintar(o); s._pintarProps();
g(y.nome + " na folha: " + v + " × " + w + " mm, imagem " + y.pxW + " × " + y.pxH + " px (" + y.dpi + " dpi).");
return C;
}, function (y) { f("Vista 3D: " + (y && y.message || y), "erro"); return { ok: false, erro: String(y && y.message || y) }; });
},
garantir3d: function (o) {
var p = this, q = [], r = {};
j(o).forEach(function (t) { j(t.folha.blocos).forEach(function (u) {
if (u.tipo !== "viewport" || !/^d3:/.test(u.vistaId)) return;
var v = u.vistaId, w = r[v]; if (w) { w.w = Math.max(w.w, u.w); w.h = Math.max(w.h, u.h); return; }
r[v] = { id: v, w: u.w, h: u.h }; q.push(r[v]);
}); });
var s = Promise.resolve();
q.forEach(function (t) {
s = s.then(function () {
var u = (p._d3 || {})[p._chave3d(t.id)], v = u ? u.pxW / (t.w / 25.4) : 0;
if (u && v >= p.DPI_3D - 1) return null;
return p.capturar3d(t.id, t.w, t.h).then(function (w) { p._guardar3d(t.id, w); }, function () { return null; });
});
});
return s;
},
atualizar3d: function (o) {
var p = this, q = this.achar(o); if (!q) return Promise.resolve(false);
var r = {}; j(q.folha.blocos).forEach(function (u) { if (u.tipo === "viewport" && /^d3:/.test(u.vistaId)) r[u.vistaId] = u; });
var s = Object.keys(r); if (!s.length) { f("Esta folha não tem vista 3D.", "aviso"); return Promise.resolve(false); }
var t = Promise.resolve();
s.forEach(function (u) { t = t.then(function () { return p.capturar3d(u, r[u].w, r[u].h).then(function (v) { p._guardar3d(u, v); }); }); });
return t.then(function () { p.pintar(o); f("Vista 3D atualizada (" + p.DPI_3D + " dpi).", "ok"); return true; }, function (u) { f("Vista 3D: " + (u && u.message || u), "erro"); return false; });
},
_sincronizar: function (o) {
var p = this, q = false, r = i(o.folha);
r.blocos.forEach(function (s) {
if (s.tipo !== "viewport") return;
var t = p.desenhoVp(s); if (!t) return;
var u = s.escalaPropria ? s.escala : t.escala;
var v = b().tamanhoViewportGirado({ w: t.vb.w, h: t.vb.h }, u, s.recorte, s.rot);
if (s.escala !== u || Math.abs(s.w - v.w) > 0.05 || Math.abs(s.h - v.h) > 0.05) { s.escala = u; s.w = v.w; s.h = v.h; q = true; }
});
if (q) { this.gravarFolha(o, r, true); return this.achar(this.idFolha(o.reg.id, o.folha.id)); }
return o;
},
_refazedores: {
arqsvg: { nome: "arquitetura", refazer: function () { var o = a.ArqPranchasUI; return o && o.refazerImagens ? o.refazerImagens() : { ok: false, motivo: "O gerador de arquitetura não carregou." }; },
gerarDeNovo: function () { var o = a.ArqPranchasUI; return o && o.abrir ? o.abrir() : false; } },
estsvg: { nome: "estrutura", refazer: function () { var o = a.ConcUI; return o && o.refazerImagens ? o.refazerImagens() : { ok: false, motivo: "O gerador de estrutura não carregou." }; },
gerarDeNovo: function () { var o = a.ConcUI; return o && o.vistaEstrutura ? o.vistaEstrutura({ forcar: true, abrir: true }) : false; } },
elesvg: { nome: "elétrica", refazer: function () { var o = a.EleCircuitosUI; return o && o.refazerImagens ? o.refazerImagens() : { ok: false, motivo: "O gerador da elétrica não carregou." }; },
gerarDeNovo: function () { var o = a.EleCircuitosUI; return o && o.pranchasNasAbas ? o.pranchasNasAbas() : false; } },
climsvg: { nome: "climatização", refazer: function () { var o = a.ClimCalcUI; return o && o.refazerImagens ? o.refazerImagens() : { ok: false, motivo: "O cálculo da climatização não carregou." }; },
gerarDeNovo: function () { var o = a.ClimCalcUI; return o && o.pranchasNasAbas ? o.pranchasNasAbas() : false; } },
refsvg: { nome: "projeto de referência", refazer: function () { var o = a.BimProjetosUI; return o && o._refazerProntas ? o._refazerProntas() : { ok: false, motivo: "O projeto de referência não carregou." }; },
gerarDeNovo: function () { var o = a.BimProjetosUI; if (o && o._refazerProntas) o._refazerProntas(); return true; } },
metsvg: { nome: "estrutura metálica", refazer: function () { return { ok: false, motivo: "As pranchas da metálica saem do cálculo: use Calcular › Pranchas." }; }, gerarDeNovo: function () { f("Abra Calcular › Pranchas na Metálica para gerar as folhas de novo.", "aviso"); return false; } }
},
_refazedorDe: function (o) { var p = /^([a-z]+svg):/.exec(String(o || "")); return p ? (this._refazedores[p[1]] || null) : null; },
_semImagem: function (o) { var p = o && o.folha && o.folha.imagemInteira; return !!(p && !(this._imagensExternas || {})[p] && this._refazedorDe(p)); },
_refazerAgora: function (o) {
var p = this._refazedorDe(o.folha.imagemInteira), q;
try { q = p.refazer(); } catch (s) { q = { ok: false, motivo: s && s.message ? s.message : String(s) }; }
var r = j(q && q.avisos).join(" ");
if (r && r !== this._avisoRefeito) { this._avisoRefeito = r; f(r, "aviso"); }
if (q && q.ok && (this._imagensExternas || {})[o.folha.imagemInteira]) return true;
this._motivoRefazer = (q && q.motivo) || "A folha não existe mais no modelo atual.";
return false;
},
recursos: function (o, p) {
var q = this, r = { imagens: {}, vistas: {}, viewports: {}, projeto: this.projeto(), editor: !!p };
this._conferirTela(); if (!p && this._semImagem(o)) this._refazerAgora(o);
o.folha.blocos.forEach(function (t) { if (t.tipo === "viewport") { var u = q.desenhoVp(t); if (u) r.viewports[q.chaveVp(t)] = u; } });
try { r.logo = a.Empresa && a.Empresa.logo ? a.Empresa.logo() : null; } catch (t) {}
r.empresa = this.empresaDados();
var s = this._imagensExternas || {}; Object.keys(s).forEach(function (t) { r.imagens[t] = s[t]; });
j(o.folha.blocos).forEach(function (t) { if (t.tipo === "desenho" && t.forma === "imagem" && q._imgFolha[t.chave]) r.imagens[t.chave] = q._imgFolha[t.chave]; });
return r;
},
_botoesDesenho: function (o) {
var p = this._FD(); if (!p) return "";
var q = { linha: "&#9585;", retangulo: "&#9645;", circulo: "&#9711;", imagem: "&#9638;", norte: "&#8657;", escala: "&#8596;", nuvem: "&#9729;" };
var r = { linha: "Linha: arraste no papel", retangulo: "Retângulo: arraste no papel", circulo: "Círculo: arraste do centro até a borda", imagem: "Imagem ou logo do computador (PNG, JPG, SVG; até 400 KB)", norte: "Norte: clique onde fica o símbolo", escala: "Escala gráfica da escala de uma vista (ou digitada)", nuvem: "Nuvem de revisão ligada a uma revisão do projeto" };
return '<span class="pv-barra-sep"></span>' + p.FORMAS.map(function (s) { return '<button type="button" data-pv-acao="' + s + '"' + (o === s ? ' class="on"' : "") + ' title="' + r[s] + '">' + q[s] + "&#8202;<small>" + p.ROTULO[s].replace(" / logo", "").replace(" de revisão", "") + "</small></button>"; }).join("") + (a.FolhaFerramentas ? a.FolhaFerramentas.botoesBarra(o) : "") + (a.FolhaEditarUI ? a.FolhaEditarUI.botaoBarra() : "");
},
_barra: function (o) {
var p = this._telas[o], q = p && p.ativa, r = p && p.escalaTela ? Math.round(p.escalaTela * 100) : 100;
var s = this._ferr && this._ferr.id === o ? this._ferr.qual : "";
return '<div class="pv-barra" data-pv-barra="1">' +
(q ? '<span class="pv-barra-ativa">Vista ativada — arraste para enquadrar · roda amplia · <b>Esc</b> ou 2 cliques fora para sair</span><button type="button" data-pv-acao="sair">Sair da vista</button>'
: '<button type="button" data-pv-acao="texto"' + (s === "texto" ? ' class="on"' : "") + ' title="Texto na folha: clique no papel onde ele começa">A&#8202;<small>Texto</small></button>' + this._botoesDesenho(s)) +
'<span class="pv-barra-sep"></span><button type="button" data-pv-acao="menos" title="Afastar (roda do mouse)">−</button><button type="button" data-pv-acao="ajustar" title="Folha inteira na tela" data-pv-zoom="1">' + r + '%</button><button type="button" data-pv-acao="mais" title="Aproximar (roda do mouse)">+</button></div>';
},
pintar: function (o) {
var p = this._telas[o], q = this._editor;
if (p && p.el && q && p.el.contains && p.el.contains(q.el)) this._fecharEditor();
var r = this._telas[o], s = this.achar(o); if (!r || !r.el) return false;
if (!s) { r.el.innerHTML = '<div class="d2-vazio">Esta folha não existe mais nesta obra.</div>'; return false; }
if (s.quadroMudou) this.gravarFolha(s, s.folha, true);
s = this._sincronizar(s);
var t = s.geo.papel, u = c().folha(s.pr, s.folha, this.recursos(s, true), s.geo);
var v = s.folha.blocos.length || s.folha.imagemInteira ? "" : '<div class="pv-dica">Arraste uma planta ou um corte do Navegador para a folha (ou Folhas › Posicionar vista).</div>';
if (this._semImagem(s)) {
var w = this._refazedorDe(s.folha.imagemInteira), x = this;
if (!r.refazerFalhou) {
if (!r.refazendo) {
r.refazendo = true; g("Refazendo a folha…");
setTimeout(function () {
var D = false; if (x._telas[o]) { D = x._refazerAgora(x.achar(o) || s); x._telas[o].refazendo = false; if (!D) { x._telas[o].refazerFalhou = x._motivoRefazer || "A folha não existe mais no modelo atual."; g("Não consegui refazer a folha: use Gerar de novo."); } else g("Folha refeita."); x.pintar(o); }
}, 40);
}
v = '<div class="pv-dica" data-pv-refazendo="1">Refazendo a folha a partir do modelo…</div>';
} else {
v = '<div class="pv-dica pv-semimg" data-pv-semimg="1" style="max-width:640px"><b>Esta folha foi gerada do modelo e a imagem não está guardada neste aparelho.</b><br>' + h(r.refazerFalhou) + '<br><button type="button" data-pv-regerar="1">Gerar de novo (' + h(w.nome) + ')</button></div>';
}
}
var y = r.el.scrollLeft, z = r.el.scrollTop;
r.el.innerHTML = this._barra(o) + v + '<div class="pv-papel-wrap"><div class="pv-papel' + (r.ativa ? " pv-ativa" : "") + '" style="width:' + t.w + 'mm;height:' + t.h + 'mm">' + u + "</div></div>";
r.papel = r.el.querySelector(".pv-papel"); r.P = t;
if (r.ativa) { var A = r.el.querySelector('[data-pv-bloco="' + r.ativa.ix + '"]'); if (A) A.setAttribute("data-pv-on", "1"); else r.ativa = null; }
var B = this._sel && this._sel.id === o ? this._sel.ix : -1;
if (B >= 0) this._marcarSel(o, B);
this._ajustar(o);
r.el.scrollLeft = y; r.el.scrollTop = z;
this._carregarImagensDaTela(o, s);
var C = a.HidPranchasEditUI; if (C) { try { C.aoPintar(this, o, s, r); } catch (D) { } }
return true;
},
_marcarSel: function (o, p) {
var q = this._telas[o]; if (!q || !q.el) return;
[].forEach.call(q.el.querySelectorAll("[data-pv-alca]"), function (B) { B.parentNode.removeChild(B); });
var r = this._sel && this._sel.id === o && this._sel.ixs && p >= 0 ? this._sel.ixs : [p];
[].forEach.call(q.el.querySelectorAll("[data-pv-bloco]"), function (B) { if (r.indexOf(+B.getAttribute("data-pv-bloco")) >= 0) B.setAttribute("data-pv-sel", "1"); else B.removeAttribute("data-pv-sel"); });
if (r.length > 1) return;
var s = q.el.querySelector('[data-pv-bloco="' + p + '"][data-pv-vp]');
if (a.FolhaFerramentas && !q.ativa) a.FolhaFerramentas.alcas(this, o, p);
if (s && !q.ativa) { var t = document.createElement("div"), u = 12 / (q.escalaTela || 1); t.setAttribute("data-pv-alca", "1");
t.style.width = t.style.height = u + "px"; t.style.right = t.style.bottom = (-u / 2) + "px"; t.style.borderWidth = (2 / (q.escalaTela || 1)) + "px"; t.title = "Puxe para recortar a vista (o quadro muda, a escala fica)"; s.appendChild(t); }
var v = q.ativa ? null : q.el.querySelector('[data-pv-bloco="' + p + '"][data-pv-tipo="tabela"]'), w = v ? this.achar(o) : null, x = w && w.folha.blocos[p];
var y = x && a.PranchaUI && a.PranchaUI.colunasDe ? a.PranchaUI.colunasDe(x, !!this.normaDaObra()) : null;
if (y && y.cws) {
var z = y.wa, A = 8 / (q.escalaTela || 1);
y.cws.forEach(function (B, C) {
z += B; var D = document.createElement("div"); D.setAttribute("data-pv-alca", "col"); D.setAttribute("data-pv-colh", String(C));
D.style.left = (z - A / 2 / l) + "mm"; D.style.width = A + "px";
D.title = C === y.cws.length - 1 ? "Puxe para alargar ou estreitar a tabela · 2 cliques: larguras automáticas" : "Puxe para mudar a largura das colunas · 2 cliques: larguras automáticas";
v.appendChild(D);
});
}
},
ajustarColuna: function (o, p, q, r) {
var s = this.achar(o), t = s && s.folha.blocos[p]; if (!t || t.tipo !== "tabela") return false;
var u = a.PranchaUI && a.PranchaUI.colunasDe ? a.PranchaUI.colunasDe(t, !!(this.normaDaObra && this.normaDaObra())) : null; if (!u || !u.cws || !u.cws[q]) return false;
var v = u.cws.slice(), w = 4, x = i(s.folha), y = x.blocos[p];
if (q < v.length - 1) {
r = Math.max(w - v[q], Math.min(v[q + 1] - w, r)); v[q] += r; v[q + 1] -= r;
} else {
r = Math.max(w - v[q], r); v[q] += r; y.w = Math.round((y.w + r) * 10) / 10;
}
var z = v.reduce(function (A, B) { return A + B; }, 0); if (!(z > 0)) return false;
y.colunas = v.map(function (A) { return Math.round(A / z * 10000) / 10000; });
this.gravarFolha(s, x); this.pintar(o); this._marcarSel(o, p);
return true;
},
colunasAutomaticas: function (o, p) {
var q = this.achar(o), r = q && q.folha.blocos[p]; if (!r || !r.colunas) return false;
var s = i(q.folha); delete s.blocos[p].colunas;
this.gravarFolha(q, s); this.pintar(o); this._marcarSel(o, p); g("Colunas da tabela voltaram às larguras automáticas (pelo texto).");
return true;
},
_ajustar: function (o) {
var p = this._telas[o]; if (!p || !p.papel || !p.P) return;
var q = p.el.clientWidth || 800, r = p.el.clientHeight || 560, s = p.P.w * l, t = p.P.h * l;
var u = p.zoom || Math.max(0.05, Math.min((q - 32) / s, (r - 70) / t));
p.escalaTela = u;
p.papel.style.transform = "scale(" + u + ")";
var v = p.el.querySelector(".pv-papel-wrap"); if (v) { v.style.width = Math.ceil(s * u) + "px"; v.style.height = Math.ceil(t * u) + "px"; v.style.margin = p.zoom ? Math.round(r * 0.5) + "px " + Math.round(q * 0.5) + "px" : "0 auto"; }
var w = p.el.querySelector("[data-pv-zoom]"); if (w) w.textContent = Math.round(u * 100) + "%";
if (a.FolhaFerramentas && this._sel && this._sel.id === o && !p.ativa && p.el.querySelector('[data-pv-alca="vert"]')) { [].forEach.call(p.el.querySelectorAll('[data-pv-alca="vert"]'), function (z) { z.parentNode.removeChild(z); }); a.FolhaFerramentas.alcas(this, o, this._sel.ix); }
[].forEach.call(p.el.querySelectorAll('[data-pv-alca="col"]'), function (z) { var A = parseFloat(z.style.left) + parseFloat(z.style.width) / 2 / l, B = 8 / u; z.style.width = B + "px"; z.style.left = (A - B / 2 / l) + "mm"; });
var x = p.el.querySelector('[data-pv-alca="1"]'); if (x) { var y = 12 / u; x.style.width = x.style.height = y + "px"; x.style.right = x.style.bottom = (-y / 2) + "px"; x.style.borderWidth = (2 / u) + "px"; }
},
zoomTela: function (o, p, q, r) {
var s = this._telas[o]; if (!s || !s.papel || !s.P) return null;
var t = s.el, u = t.getBoundingClientRect();
if (!isFinite(q)) { q = u.left + u.width / 2; r = u.top + u.height / 2; }
var v = s.papel.getBoundingClientRect(), w = (q - v.left) / (v.width || 1), x = (r - v.top) / (v.height || 1);
var y = s.escalaTela || 1, z = Math.max(0.05, Math.min(12, y * p));
s.zoom = z; this._ajustar(o);
var A = s.papel.getBoundingClientRect();
t.scrollLeft += (A.left + w * A.width) - q; t.scrollTop += (A.top + x * A.height) - r;
return z;
},
zoomAjustar: function (o) { var p = this._telas[o]; if (!p) return; p.zoom = null; this._ajustar(o); p.el.scrollLeft = 0; p.el.scrollTop = 0; },
_mm: function (o, p) {
var q = this._telas[o]; if (!q || !q.papel || !q.P) return null;
var r = q.papel.getBoundingClientRect(); if (!r.width) return null;
return { x: (p.clientX - r.left) / r.width * q.P.w, y: (p.clientY - r.top) / r.height * q.P.h };
},
_ligar: function (o, p) {
var q = this, r = null, s = null;
if (a.FolhaFerramentas) a.FolhaFerramentas.ligar(this, o, p);
if (a.FolhaEditarUI) a.FolhaEditarUI.ligar(this, o, p);
o.addEventListener("dragover", function (t) {
var u = t.dataTransfer ? [].slice.call(t.dataTransfer.types || []) : [];
if (u.indexOf(m) >= 0 || u.indexOf("text/plain") >= 0) { t.preventDefault(); try { t.dataTransfer.dropEffect = "copy"; } catch (v) {} }
});
o.addEventListener("drop", function (t) {
t.preventDefault();
var u = ""; try { u = t.dataTransfer.getData(m) || t.dataTransfer.getData("text/plain"); } catch (w) { u = ""; }
var v = q._mm(p, t);
if (u && v) q.posicionar(p, u, v.x, v.y);
});
o.addEventListener("wheel", function (t) {
if (q._editor) return;
t.preventDefault();
var u = a.BimZoomSuave, v = q._telas[p];
if (!u || !v) { q.zoomTela(p, t.deltaY < 0 ? 1.2 : 1 / 1.2, t.clientX, t.clientY); return; }
if (!v._zs) v._zs = u.animador({
agora: function () { return a.performance && performance.now ? performance.now() : Date.now(); },
quadro: function (w) { return (a.requestAnimationFrame || function (x) { return setTimeout(x, 16); })(w); },
aplicar: function (w, x) { if (!q._telas[p]) { x.resto = 0; return; } q.zoomTela(p, Math.exp(w), x.x, x.y); }
});
v._zs.somar({ resto: -u.logFator(t, 1.2, o.clientHeight), x: t.clientX, y: t.clientY });
}, { passive: false });
o.addEventListener("click", function (t) {
var u = t.target && t.target.closest ? t.target.closest("[data-pv-regerar]") : null;
if (u) {
var v = q._telas[p], w = q.achar(p), x = w && q._refazedorDe(w.folha.imagemInteira);
if (v) v.refazerFalhou = null;
if (x) { var y = false; try { y = x.gerarDeNovo(); } catch (C) { y = false; } if (!y && v) { v.refazerFalhou = q._motivoRefazer || "Abra o modelo da obra no BIM e gere as folhas de novo."; } }
q.pintar(p); return;
}
var z = t.target && t.target.closest ? t.target.closest("[data-pv-acao]") : null; if (!z) return;
var A = z.getAttribute("data-pv-acao");
if (A === "texto") { q._ferr = q._ferr && q._ferr.qual === "texto" ? null : { id: p, qual: "texto" }; q._pintarBarra(p); if (q._ferr) g("Texto: clique no papel onde o texto começa (Esc cancela)."); }
else if (q._FD() && q._FD().FORMAS.indexOf(A) >= 0) q.ferramentaDesenho(p, A);
else if (a.FolhaFerramentas && a.FolhaFerramentas.acaoBarra(q, p, A, z)) return;
else if (A === "editar" && a.FolhaEditarUI) { var B = z.getBoundingClientRect(); a.FolhaEditarUI.menu(q, p, B.left, B.bottom); }
else if (A === "mais") q.zoomTela(p, 1.25);
else if (A === "menos") q.zoomTela(p, 1 / 1.25);
else if (A === "ajustar") q.zoomAjustar(p);
else if (A === "sair") q.desativarNaFolha(p);
});
o.addEventListener("pointerdown", function (t) {
var u = q._telas[p]; if (u && u._zs) u._zs.concluir();
if (q._editor && !(t.target && t.target.closest && t.target.closest(".pv-edit"))) { t.preventDefault(); q._fecharEditor(); return; }
if (t.target && t.target.closest && (t.target.closest(".pv-barra") || t.target.closest(".pv-menu") || t.target.closest(".pv-edit"))) return;
q._fecharMenu();
try { o.focus({ preventScroll: true }); } catch (F) {}
var v = q._telas[p], w = q._mm(p, t);
function x() { s = { x: t.clientX, y: t.clientY, sl: o.scrollLeft, st: o.scrollTop }; try { o.setPointerCapture(t.pointerId); } catch (F) {} }
if (t.button === 1) { t.preventDefault(); x(); return; }
if (t.button !== 0) return;
if (q._ferr && q._ferr.id === p && q._ferr.qual === "texto" && w) { t.preventDefault(); q._ferr = null; q.novoTexto(p, w.x, w.y); return; }
var y = q._ferr && q._ferr.id === p ? q._ferr.qual : "";
if (y && y !== "texto" && w) {
t.preventDefault();
if (y === "norte") { q._ferr = null; q.criarDesenho(p, "norte", { x: w.x, y: w.y }); return; }
r = { modo: "desenhar", qual: y, x0: w.x, y0: w.y, dx: 0, dy: 0, rev: q._ferr };
try { o.setPointerCapture(t.pointerId); } catch (F) {} return;
}
var z = t.target && t.target.closest ? t.target.closest("[data-pv-bloco]") : null;
var A = z ? +z.getAttribute("data-pv-bloco") : -1, B = q.achar(p), C = B && A >= 0 ? B.folha.blocos[A] : null;
if (v && v.ativa) {
if (C && A === v.ativa.ix && w) { r = { modo: "recorte", ix: A, x0: w.x, y0: w.y, dx: 0, dy: 0, bl: C, svg: z.querySelector("svg.pv-vp") }; try { o.setPointerCapture(t.pointerId); } catch (F) {} }
else x();
return;
}
var D = t.target.closest ? t.target.closest("[data-pv-colh]") : null;
if (D && C && w) {
r = { modo: "coluna", ix: A, k: +D.getAttribute("data-pv-colh"), x0: w.x, y0: w.y, dx: 0, dy: 0, el: D, l0: parseFloat(D.style.left) }; try { o.setPointerCapture(t.pointerId); } catch (F) {} t.preventDefault(); return;
}
if (t.target.closest && t.target.closest('[data-pv-alca="1"]') && C && w) {
r = { modo: "tam", ix: A, x0: w.x, y0: w.y, dx: 0, dy: 0, bl: C, el: z }; try { o.setPointerCapture(t.pointerId); } catch (F) {} t.preventDefault(); return;
}
var E = t.target.closest ? t.target.closest("[data-pv-cr]") : null;
if (E) { t.preventDefault(); q.editarCampoCarimbo(p, E.getAttribute("data-pv-cr")); return; }
if (!z) { q.selecionar(p, -1); x(); return; }
q.selecionar(p, A);
if (t.target.closest("[data-pv-escala]") && C && C.tipo === "viewport") { t.preventDefault(); q.menuEscala(p, A, t.clientX, t.clientY); return; }
if (C && w) { r = { modo: "mover", ix: A, x0: w.x, y0: w.y, bx: C.x, by: C.y, el: z, dx: 0, dy: 0 }; try { o.setPointerCapture(t.pointerId); } catch (F) {} }
});
o.addEventListener("pointermove", function (t) {
if (s) { o.scrollLeft = s.sl - (t.clientX - s.x); o.scrollTop = s.st - (t.clientY - s.y); return; }
if (!r) return; var u = q._mm(p, t); if (!u) return;
r.dx = u.x - r.x0; r.dy = u.y - r.y0;
if (r.modo === "desenhar") { q._previaDesenho(p, r); return; }
if (r.modo === "coluna") { r.el.style.left = (r.l0 + r.dx) + "mm"; return; }
if (r.modo === "mover") { r.el.style.left = (r.bx + r.dx) + "mm"; r.el.style.top = (r.by + r.dy) + "mm"; }
else if (r.modo === "tam") { r.el.style.width = Math.max(10, r.bl.w + r.dx) + "mm"; r.el.style.height = Math.max(10, r.bl.h + r.dy) + "mm"; }
else if (r.modo === "recorte" && r.svg) {
var v = q.desenhoVp(r.bl), w = v ? b().deslocarRecorte(r.bl, v.vb, r.dx, r.dy) : null;
if (w) { var x = w.recorte; r.svg.setAttribute("viewBox", x.x0 + " " + x.y0 + " " + (x.x1 - x.x0) + " " + (x.y1 - x.y0)); }
}
});
o.addEventListener("pointerup", function () {
if (s) { s = null; return; }
if (!r) return; var t = r; r = null;
if (t.modo === "desenhar") {
q._tirarPrevia(p);
if (Math.abs(t.dx) < 1 && Math.abs(t.dy) < 1) { g("Desenho cancelado: arraste no papel (Esc cancela a ferramenta)."); return; }
var u = t.rev || {}; q.criarDesenho(p, t.qual, { x1: t.x0, y1: t.y0, x2: t.x0 + t.dx, y2: t.y0 + t.dy, revId: u.revId, revNum: u.revNum }); return;
}
if (Math.abs(t.dx) < 0.5 && Math.abs(t.dy) < 0.5) return;
if (t.modo === "coluna") { q.ajustarColuna(p, t.ix, t.k, t.dx); return; }
if (t.modo === "mover") q.moverViewport(p, t.ix, t.bx + t.dx, t.by + t.dy);
else if (t.modo === "tam") q.recortar(p, t.ix, t.bl.w + t.dx, t.bl.h + t.dy);
else if (t.modo === "recorte") q.enquadrar(p, t.ix, t.dx, t.dy);
});
o.addEventListener("dblclick", function (t) {
var u = q._telas[p];
var v = null; try { v = document.elementFromPoint(t.clientX, t.clientY); } catch (B) { v = null; }
v = v || t.target;
var w = v && v.closest ? v.closest("[data-pv-bloco]") : null, x = w ? +w.getAttribute("data-pv-bloco") : -1;
if (w && v.closest("[data-pv-colh]")) { q.colunasAutomaticas(p, x); return; }
if (u && u.ativa) { if (x !== u.ativa.ix) q.desativarNaFolha(p); return; }
if (!w) return;
if (w.hasAttribute("data-pv-vp")) q.ativarNaFolha(p, x);
else if (w.getAttribute("data-pv-tipo") === "texto") q.editarTexto(p, x);
else if (w.getAttribute("data-pv-forma") === "chamada" && a.FolhaFerramentas) a.FolhaFerramentas.editarTextoChamada(q, p, x);
else if (w.getAttribute("data-pv-forma") === "quadro" && a.FolhaQuadroUI) {
var y = u.el.querySelector(".pv-papel"), z = y.getBoundingClientRect(), A = z.width / y.offsetWidth * (96 / 25.4);
a.FolhaQuadroUI.editarCelula(q, p, x, (t.clientX - z.left) / A, (t.clientY - z.top) / A);
}
});
o.addEventListener("contextmenu", function (t) {
if (t.target && t.target.closest && (t.target.closest(".pv-barra") || t.target.closest(".pv-menu") || t.target.closest(".pv-edit"))) return;
var u = q._telas[p]; if (u && u.ativa) return;
t.preventDefault(); q._ferr = null;
var v = t.target && t.target.closest ? t.target.closest("[data-pv-bloco]") : null, w = v ? +v.getAttribute("data-pv-bloco") : -1;
if (!(w >= 0 && q._sel && q._sel.id === p && q._sel.ixs && q._sel.ixs.indexOf(w) >= 0)) q.selecionar(p, w);
q.menuBloco(p, w, t.clientX, t.clientY);
});
o.addEventListener("keydown", function (t) {
var u = t.target, v = u && (u.tagName === "INPUT" || u.tagName === "TEXTAREA" || u.isContentEditable);
if (v) return;
var w = q._telas[p];
if (!(w && w.ativa) && !t.ctrlKey && !t.metaKey && !t.altKey && /^Arrow(Left|Right|Up|Down)$/.test(t.key) && q._sel && q._sel.id === p) {
var x = t.shiftKey ? 10 : 1; t.preventDefault();
q.moverSelecao(t.key === "ArrowLeft" ? -x : t.key === "ArrowRight" ? x : 0, t.key === "ArrowUp" ? -x : t.key === "ArrowDown" ? x : 0); return;
}
if (!(w && w.ativa) && (t.ctrlKey || t.metaKey) && !t.altKey && (t.key === "c" || t.key === "C")) { if (q._sel && q._sel.id === p) { t.preventDefault(); q.copiarSelecao(); } return; }
if (!(w && w.ativa) && (t.ctrlKey || t.metaKey) && !t.altKey && (t.key === "v" || t.key === "V")) { t.preventDefault(); q.colarNaFolha(p); return; }
if (t.key === "Escape") {
if (q._fecharMenu()) { t.preventDefault(); t.stopPropagation(); return; }
if (q._ferr) { q._ferr = null; q._pintarBarra(p); t.preventDefault(); t.stopPropagation(); return; }
if (w && w.ativa) { q.desativarNaFolha(p); t.preventDefault(); t.stopPropagation(); return; }
}
if ((t.key === "Delete" || t.key === "Backspace") && q._sel && q._sel.id === p && !(w && w.ativa)) { t.preventDefault(); q.removerSelecionado(); }
});
o.tabIndex = 0;
},
_pintarBarra: function (o) { var p = this._telas[o], q = p && p.el && p.el.querySelector(".pv-barra"); if (!q) return; var r = document.createElement("div"); r.innerHTML = this._barra(o); q.parentNode.replaceChild(r.firstChild, q); this._ajustar(o); if (a.FerramaoGeral) a.FerramaoGeral.revisar(); },
_FD: function () { return a.FolhaDesenho || null; },
_imgFolha: {}, _imgCarregando: {},
ferramentaDesenho: function (o, p) {
var q = a.FolhaFerramentas; if (q && q.eClique(p)) return q.armar(this, o, p);
var r = this._FD(); if (!r || r.FORMAS.indexOf(p) < 0) return false;
if (p === "imagem") return this.escolherImagem(o);
if (p === "escala") return this.dialogoEscalaGrafica(o);
if (p === "nuvem") return this.dialogoNuvem(o);
if (q) q.limpar(this, o);
this._ferr = this._ferr && this._ferr.id === o && this._ferr.qual === p ? null : { id: o, qual: p };
this._pintarBarra(o);
if (this._ferr) g(p === "norte" ? "Norte: clique no papel onde fica o centro do símbolo (Esc cancela)." : r.ROTULO[p] + ": arraste no papel" + (p === "circulo" ? " do centro até a borda" : "") + " (Esc cancela).");
return true;
},
_previaDesenho: function (o, p) {
var q = this._telas[o], r = this._FD(); if (!q || !q.papel || !r || !q.P) return;
var s = r.criar(p.qual, { x1: p.x0, y1: p.y0, x2: p.x0 + p.dx, y2: p.y0 + p.dy, revId: p.rev && p.rev.revId, revNum: p.rev && p.rev.revNum });
var t = q.papel.querySelector(".pv-previa");
if (!t) { t = document.createElementNS("http://www.w3.org/2000/svg", "svg"); t.setAttribute("class", "pv-previa"); t.setAttribute("viewBox", "0 0 " + q.P.w + " " + q.P.h); t.style.cssText = "position:absolute;left:0;top:0;width:" + q.P.w + "mm;height:" + q.P.h + "mm;pointer-events:none;overflow:visible;opacity:.8"; q.papel.appendChild(t); }
t.innerHTML = s ? r.svg(s, {}) : "";
},
_tirarPrevia: function (o) { var p = this._telas[o], q = p && p.papel && p.papel.querySelector(".pv-previa"); if (q && q.parentNode) q.parentNode.removeChild(q); },
criarDesenho: function (o, p, q) {
var r = this.achar(o), s = this._FD(); if (!r || !s) return null;
var t = s.criar(p, q); if (!t) { g("Desenho pequeno demais: arraste um pouco mais."); return null; }
var u = i(r.folha); u.blocos.push(t);
this.gravarFolha(r, u); this._sel = { id: o, ix: u.blocos.length - 1 }; this._ferr = null; this.pintar(o); this._pintarProps();
g(s.ROTULO[p] + " na folha (arraste move; Propriedades muda espessura, cor e tracejado; Delete apaga; Ctrl+Z desfaz).");
return t;
},
escolherImagem: function (o) {
var p = this, q = document.createElement("input"); q.type = "file"; q.accept = "image/png,image/jpeg,image/svg+xml,.png,.jpg,.jpeg,.svg"; q.setAttribute("data-pv-arquivo", "1"); q.style.cssText = "position:fixed;left:-9999px;top:0";
q.onchange = function () { var r = q.files && q.files[0]; if (q.parentNode) q.parentNode.removeChild(q); if (r) p.inserirImagemArquivo(o, r); };
document.body.appendChild(q); q.click(); return true;
},
_reduzirImagem: function (o) {
var p = this._FD(), q = p.TETO_IMAGEM;
return new Promise(function (r) {
var s = new FileReader();
s.onerror = function () { r({ ok: false, motivo: "Não consegui ler o arquivo." }); };
s.onload = function () {
var t = String(s.result || ""), u = (/^data:([^;,]+)/.exec(t) || [])[1] || "";
if (!/^image\/(png|jpeg|svg\+xml)$/.test(u)) { r({ ok: false, motivo: "Formato não aceito (" + (u || "desconhecido") + "): use PNG, JPG ou SVG." }); return; }
var v = new Image();
v.onerror = function () { r({ ok: false, motivo: "Não consegui abrir a imagem." }); };
v.onload = function () {
var w = v.naturalWidth || v.width || 100, x = v.naturalHeight || v.height || 100;
if (u === "image/svg+xml") { var y = p.tetoImagem(t); r(y.ok ? { ok: true, dataUrl: t, w: w, h: x } : { ok: false, motivo: "O SVG tem " + Math.round(y.bytes / 1024) + " KB: o teto é 400 KB." }); return; }
var z = Math.min(1, 1400 / Math.max(w, x)), A = 0.9, B = u, C = null;
for (var D = 0; D < 8; D++) {
var E = Math.max(1, Math.round(w * z)), F = Math.max(1, Math.round(x * z)), G = document.createElement("canvas"); G.width = E; G.height = F;
var H = G.getContext("2d"); if (B === "image/jpeg") { H.fillStyle = "#fff"; H.fillRect(0, 0, E, F); } H.drawImage(v, 0, 0, E, F);
var I = G.toDataURL(B, A); C = { dataUrl: I, w: E, h: F };
if (p.tetoImagem(I).ok) { r({ ok: true, dataUrl: I, w: E, h: F }); return; }
if (B === "image/png" && D >= 2) B = "image/jpeg";
if (B === "image/jpeg" && A > 0.55) A -= 0.15; else z *= 0.75;
}
r({ ok: false, motivo: "A imagem continua maior que 400 KB mesmo reduzida (" + Math.round(p.tetoImagem(C.dataUrl).bytes / 1024) + " KB): use um arquivo menor." });
};
v.src = t;
};
s.readAsDataURL(o);
});
},
inserirImagemArquivo: function (o, p) {
var q = this; g("Lendo a imagem…");
return this._reduzirImagem(p).then(function (r) {
if (!r.ok) { f(r.motivo, "aviso"); g(r.motivo); return null; }
return q.inserirImagemDados(o, r.dataUrl, r.w, r.h);
});
},
inserirImagemDados: function (o, p, q, r) {
var s = this._FD(), t = this.achar(o); if (!t || !s) return null;
var u = s.tetoImagem(p); if (!u.ok) { f("A imagem tem " + Math.round(u.bytes / 1024) + " KB: o teto é 400 KB.", "aviso"); return null; }
var v = "folhaimg:" + String(this.obraKey()) + ":" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
this._imgFolha[v] = p;
try { if (a.Idb) Promise.resolve(a.Idb.set(v, p))["catch"](function () {}); } catch (D) { }
var w = q > 0 && r > 0 ? q / r : 1, x = t.geo.area, y = Math.min(60, x.w * 0.3), z = y / w; if (z > x.h * 0.3) { z = x.h * 0.3; y = z * w; }
var A = x.x + x.w / 2, B = x.y + x.h / 2;
var C = this.criarDesenho(o, "imagem", { x: A - y / 2, y: B - z / 2, w: y, h: z, chave: v, ar: w });
if (C) g("Imagem na folha: arraste para o lugar.");
return C;
},
_imagensFaltam: function (o) { var p = this; return j(o.folha.blocos).filter(function (q) { return q.tipo === "desenho" && q.forma === "imagem" && !p._imgFolha[q.chave]; }).map(function (q) { return q.chave; }); },
_garantirImagens: function (o) {
var p = this, q = [];
j(o).forEach(function (r) { p._imagensFaltam(r).forEach(function (s) { if (q.indexOf(s) < 0) q.push(s); }); });
if (!q.length || !a.Idb) return Promise.resolve(true);
return Promise.all(q.map(function (r) { return Promise.resolve(a.Idb.get(r)).then(function (s) { if (s && typeof s === "string") p._imgFolha[r] = s; })["catch"](function () {}); })).then(function () { return true; });
},
_carregarImagensDaTela: function (o, p) {
var q = this, r = this._telas[o], s = this._imagensFaltam(p).filter(function (t) { return !q._imgCarregando[t]; });
if (!s.length || !a.Idb || !r) return;
s.forEach(function (t) { q._imgCarregando[t] = true; });
Promise.all(s.map(function (t) { return Promise.resolve(a.Idb.get(t)).then(function (u) { if (u && typeof u === "string") q._imgFolha[t] = u; })["catch"](function () {}); })).then(function () {
s.forEach(function (t) { delete q._imgCarregando[t]; });
if (q._telas[o] && s.some(function (t) { return q._imgFolha[t]; })) q.pintar(o);
});
},
dialogoEscalaGrafica: function (o) {
var p = this, q = this.achar(o), r = this._FD(); if (!q || !r || !a.UI || !a.UI.modal) return false;
var s = j(q.folha.blocos).filter(function (u) { return u.tipo === "viewport"; });
var t = '<div style="font-size:13px;display:grid;gap:8px"><label>Escala vinda de uma vista desta folha <select data-pv-eg="vista"><option value="">(digitar a escala)</option>' +
s.map(function (u, v) { return '<option value="' + v + '">' + h((u.tituloVista || u.vistaId) + " — 1:" + u.escala) + "</option>"; }).join("") + '</select></label>' +
'<label>Ou digite 1: <input data-pv-eg="valor" value="' + h(s[0] ? s[0].escala : 100) + '" size="6" inputmode="numeric"></label></div>';
a.UI.modal("Escala gráfica", t, [{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }, { texto: "Inserir", classe: "primary", onClick: function () {
var u = document.querySelector('[data-pv-eg="vista"]'), v = document.querySelector('[data-pv-eg="valor"]'), w = 0, x = "";
if (u && u.value !== "" && s[+u.value]) { w = +s[+u.value].escala; x = s[+u.value].vistaId; } else w = Math.round(+String(v && v.value || "").replace(",", "."));
if (!(w >= 1 && w <= 5000)) { f("Escala inválida: digite um número de 1 a 5000 (1:100 = 100).", "aviso"); return; }
a.UI.fecharModal(); var y = q.geo.area;
p.criarDesenho(o, "escala", { x: y.x + 8, y: y.y + y.h - 14, escala: w, ref: x });
} }]);
return true;
},
dialogoNuvem: function (o) {
var p = this, q = this.projeto();
if (!q.revisoes.length) { f("O projeto ainda não tem revisões: crie uma em Detalhar › Revisões e volte à nuvem.", "aviso"); this.editarRevisoes(); return false; }
var r = q.revisoes[q.revisoes.length - 1];
var s = '<div style="font-size:13px"><label>Revisão da nuvem <select data-pv-nv="rev">' + q.revisoes.map(function (t) { return '<option value="' + h(t.id) + '"' + (t.id === r.id ? " selected" : "") + ">" + h(t.numero + (t.descricao ? " — " + t.descricao : "")) + "</option>"; }).join("") + "</select></label></div>";
a.UI.modal("Nuvem de revisão", s, [{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }, { texto: "Desenhar", classe: "primary", onClick: function () {
var t = document.querySelector('[data-pv-nv="rev"]'), u = q.revisoes.filter(function (v) { return v.id === (t && t.value); })[0] || r;
a.UI.fecharModal(); p._ferr = { id: o, qual: "nuvem", revId: u.id, revNum: u.numero }; p._pintarBarra(o); g("Nuvem da revisão " + u.numero + ": arraste o retângulo no papel (Esc cancela).");
} }]);
return true;
},
propsDesenho: function (o, p) {
var q = this, r = this.achar(o), s = r && r.folha.blocos[p], t = this._FD(); if (!s || !t) return null;
var u = [["#000000", "Preto"], ["#ff0000", "Vermelho"], ["#0000ff", "Azul"], ["#008000", "Verde"], ["#ff8c00", "Laranja"], ["#808080", "Cinza"], ["#ffffff", "Branco"]];
var v = u.map(function (I) { return { id: I[0], rotulo: I[1] }; }), w = [{ id: "", rotulo: "Nenhum" }].concat(v);
var x = ["0.13", "0.18", "0.25", "0.35", "0.5", "0.7", "1", "1.4", "2"];
var y = String(s.esp || 0.35); if (x.indexOf(y) < 0) x.push(y);
var z = x.map(function (I) { return { id: I, rotulo: I.replace(".", ",") + " mm" }; });
var A = [], B = [];
if (s.esp != null) { A.push({ id: "d:esp", rotulo: "Espessura da linha", tipo: "lista", valor: y, opcoes: z }); A.push({ id: "d:cor", rotulo: "Cor", tipo: "lista", valor: s.cor || "#000000", opcoes: v }); A.push({ id: "d:trac", rotulo: "Tracejado", tipo: "sim-nao", valor: !!s.trac }); }
if (s.forma === "retangulo" || s.forma === "circulo") A.push({ id: "d:preench", rotulo: "Preenchimento", tipo: "lista", valor: s.preench || "", opcoes: w });
if (s.forma === "norte") { A.push({ id: "d:cor", rotulo: "Cor", tipo: "lista", valor: s.cor || "#000000", opcoes: v }); var C = []; for (var D = 0; D < 360; D += 15) C.push({ id: String(D), rotulo: D + "°" }); B.push({ id: "d:rot", rotulo: "Rotação (horária)", tipo: "lista", valor: String(s.rot || 0), opcoes: C }); }
if (s.forma === "escala") { A.push({ id: "d:cor", rotulo: "Cor", tipo: "lista", valor: s.cor || "#000000", opcoes: v }); B.push({ id: "d:escala", rotulo: "Escala (1:)", tipo: "texto", valor: String(s.escala) }); var E = j(r.folha.blocos).filter(function (I) { return I.tipo === "viewport"; }); if (E.length) B.push({ id: "d:ref", rotulo: "Ler da vista", tipo: "lista", valor: s.ref || "", opcoes: [{ id: "", rotulo: "(digitada)" }].concat(E.map(function (I) { return { id: I.vistaId, rotulo: (I.tituloVista || I.vistaId) + " — 1:" + I.escala }; })) }); }
if (s.forma === "nuvem") { var F = this.projeto().revisoes; B.push({ id: "d:rev", rotulo: "Revisão", tipo: "lista", valor: s.revId || "", opcoes: F.map(function (I) { return { id: I.id, rotulo: I.numero + (I.descricao ? " — " + I.descricao : "") }; }) }); }
var G = a.FolhaFerramentas;
if (s.preench != null && s.forma !== "retangulo" && s.forma !== "circulo" && (s.forma !== "polilinha" || s.fechada)) A.push({ id: "d:preench", rotulo: "Preenchimento", tipo: "lista", valor: s.preench || "", opcoes: w });
if (G) { G.u = this; G.uid = o; G.uix = p; B = B.concat(G.propsForma(s)); }
if (s.forma === "imagem") B.push({ id: "d:tam", rotulo: "Tamanho no papel", leitura: true, valor: Math.round(s.w * 10) / 10 + " × " + Math.round(s.h * 10) / 10 + " mm" });
var H = [];
if (A.length) H.push({ nome: "Gráficos", params: A });
if (B.length) H.push({ nome: t.ROTULO[s.forma], params: B });
H.push({ nome: "Folha", params: [{ id: "tirar", rotulo: "Desenho", tipo: "botao", rotuloBotao: "Apagar o desenho", fn: function () { q.removerSelecionado(); } }] });
return { daVista: true, semEditarTipo: true, titulo: t.ROTULO[s.forma] + " na folha", icone: "prancha", secoes: H,
onMudar: function (I, J) { q._mudarDesenho(o, p, I, J); return q.propsViewport(o, p); } };
},
_mudarDesenho: function (o, p, q, r) {
var s = this.achar(o), t = s && s.folha.blocos[p], u = this._FD(); if (!t || t.tipo !== "desenho" || !u) return false;
var v = i(s.folha), w = v.blocos[p];
var x = a.FolhaFerramentas ? a.FolhaFerramentas.mudarForma(w, q, r) : false;
if (x === null) return false;
if (x) { }
else if (q === "d:esp") w.esp = +r; else if (q === "d:cor") w.cor = String(r); else if (q === "d:trac") w.trac = !!r;
else if (q === "d:preench") w.preench = String(r || ""); else if (q === "d:rot") w.rot = +r;
else if (q === "d:escala" && t.forma === "escala") { var y = Math.round(+String(r).replace(",", ".")); if (!(y >= 1 && y <= 5000)) { f("Escala inválida: digite um número de 1 a 5000.", "aviso"); return false; } w.escala = y; w.ref = ""; }
else if (q === "d:ref") { var z = j(v.blocos).filter(function (B) { return B.tipo === "viewport" && B.vistaId === r; })[0]; w.ref = String(r || ""); if (z) w.escala = +z.escala; }
else if (q === "d:rev") { var A = this.projeto().revisoes.filter(function (B) { return B.id === r; })[0]; if (A) { w.revId = A.id; w.revNum = A.numero; } }
else return false;
v.blocos[p] = u.normalizar(w) || w;
this.gravarFolha(s, v); this.pintar(o); return true;
},
posicionar: function (o, p, q, r) {
if (/^d3:/.test(String(p))) return this.posicionar3d(o, p, q, r);
var s = this.achar(o); if (!s) return { ok: false, erro: "Folha não encontrada." };
var t = e(); if (!t || !t.ehVista2d(p)) { f("Arraste uma planta, um corte, uma elevação ou uma vista 3D do Navegador.", "aviso"); return { ok: false, erro: "não é vista 2D" }; }
var u = this.desenho(p, true);
if (!u) { f("Não consegui desenhar a vista: abra o modelo da obra primeiro.", "erro"); return { ok: false, erro: "sem desenho" }; }
var v = this.registros().map(function (H) { return b().normalizar(H); });
var w = u.escala;
if (/^d2e-/.test(String(p))) {
var x = s.geo.area, y = [10, 20, 25, 50, 75, 100, 125, 200, 250, 500, 1000], z = false;
for (var A = 0; A < y.length && !z; A++) {
var B = u.vb.w * 1000 / y[A], C = u.vb.h * 1000 / y[A];
if (B > x.w - 4 || C + 12 > x.h - 4) continue;
var D = (q == null || r == null) ? this.lugarLivre(s, B, C) : { x: q - B / 2, y: r - C / 2 };
if (D) { w = y[A]; if (q == null || r == null) { q = D.x + B / 2; r = D.y + C / 2; } z = true; }
}
}
var E = b().colocarViewport(s.pr, s.folha, { vistaId: p, nome: u.nome, escala: w, caixa: { w: u.vb.w, h: u.vb.h }, cx: q, cy: r, repetir: true }, v);
if (!E.ok) { f(E.erro, "aviso"); return E; }
this.gravarFolha(s, E.folha);
var F = E.folha.blocos.length - 1;
if (w !== u.escala) this.trocarEscala(o, F, w, true);
this._caber(o, F); var G = this.achar(o); if (G) { E.folha = G.folha; E.bloco = G.folha.blocos[F]; }
if (G && this._foraDaArea(G, G.folha, F)) f("Nesta escala parte da vista sai da área de desenho: arraste ou recorte (alça do canto).", "aviso");
this._sel = { id: o, ix: E.folha.blocos.length - 1 };
this.pintar(o); this._pintarProps();
g("Vista posicionada: " + u.nome + " · 1:" + u.escala + " · detalhe " + E.bloco.numeroDetalhe + ". Clique no 1:" + u.escala + " do título para trocar a escala desta cópia.");
if (E.aviso) f(E.aviso, "aviso");
return E;
},
moverViewport: function (o, p, q, r) {
var s = this.achar(o); if (!s || !s.folha.blocos[p]) return false;
if (s.folha.blocos[p].fixa) { g("Vista fixada (alfinete): não arrasta. Solte em Propriedades ou no botão direito."); this.pintar(o); return false; }
var t = i(s.folha), u = t.blocos[p], v = t.eixoGuia, w = s.geo.area;
if (v) { q = b().ajustarEixo(q, v.espaco, w.x); r = b().ajustarEixo(r, v.espaco, w.y); }
u.x = Math.round(q * 10) / 10; u.y = Math.round(r * 10) / 10;
this.gravarFolha(s, t); this.pintar(o);
if (this._foraDaArea(s, t, p)) f("Parte do bloco ficou fora da área de desenho (sai cortado na impressão).", "aviso");
return true;
},
_foraDaArea: function (o, p, q) {
if (p.imagemInteira) { var r = p.blocos[q], s = o.geo.papel; return !!r && (r.x < -0.5 || r.y < -0.5 || r.x + r.w > s.w + 0.5 || r.y + r.h > s.h + 0.5); }
var t = i(o.pr); t.folhas = [p];
return b().conferir(t).fora.some(function (u) { return u.bloco === q; });
},
trocarEscala: function (o, p, q, r) {
var s = this.achar(o), t = s && s.folha.blocos[p]; if (!t || t.tipo !== "viewport") return false;
var u = i(s.folha), v;
if (q === "vista") {
var w = this.desenho(t.vistaId); if (!w) return false;
v = b().escalaViewport(t, w.vb, w.escala); if (!v) return false; delete v.escalaPropria;
} else {
var x = Math.round(+q); if (!(x >= 1)) return false;
var y = this.desenho(t.vistaId, false, x); if (!y) return false;
v = b().escalaViewport(t, y.vb, x); if (!v) return false;
}
u.blocos[p] = b().bloco(v);
this.gravarFolha(s, u); this.pintar(o); this._pintarProps();
g("Escala da cópia " + (t.numeroDetalhe || "") + ": 1:" + u.blocos[p].escala + (q === "vista" ? " (a da vista)" : "") + ".");
if (!r && this._foraDaArea(s, u, p)) f("Nesta escala parte da vista sai da área de desenho: arraste ou recorte (alça do canto).", "aviso");
return true;
},
vistasParaTroca: function () { return this.vistas2d().concat(this.vistasDetalhe(), this.vistasExtras().filter(function (o) { return !/^d3:/.test(o.id); })); },
trocarVista: function (o, p, q) {
var r = this.achar(o), s = r && r.folha.blocos[p]; q = String(q || "");
if (!s || s.tipo !== "viewport" || !q || q === s.vistaId) return false;
var t = e(); if (!t || !t.ehVista2d(q)) return false;
var u = this.desenho(q, true); if (!u) { f("Não consegui desenhar essa vista: abra o modelo da obra primeiro.", "erro"); return false; }
var v = u.escala, w = r.geo.area;
if (/^d2e-/.test(q)) {
var x = [10, 20, 25, 50, 75, 100, 125, 200, 250, 500, 1000];
for (var y = 0; y < x.length; y++) if (x[y] >= u.escala && u.vb.w * 1000 / x[y] <= w.w - 4 && u.vb.h * 1000 / x[y] + 12 <= w.h - 4) { v = x[y]; break; }
if (v !== u.escala) u = this.desenho(q, false, v) || u;
}
var z = b().trocarVistaViewport(r.folha, p, { vistaId: q, nome: u.nome, escala: v, propria: v !== this.desenho(q).escala, caixa: { w: u.vb.w, h: u.vb.h }, area: w });
if (!z) return false;
this.gravarFolha(r, z.folha); this._sel = { id: o, ix: p }; this.pintar(o); this._pintarProps();
g("Detalhe " + (z.bloco.numeroDetalhe || "") + " agora é " + u.nome + " · 1:" + v + ", no mesmo lugar. Ctrl+Z volta a vista de antes.");
var A = this.achar(o); if (A && this._foraDaArea(A, A.folha, p)) f("Nesta escala parte da vista sai da área de desenho: arraste, recorte (alça do canto) ou mude a escala.", "aviso");
return true;
},
girarVista: function (o, p, q) {
var r = this.achar(o), s = r && r.folha.blocos[p]; if (!s || s.tipo !== "viewport") return false;
if (s.fixa) { g("Vista fixada (alfinete): solte antes de girar."); return false; }
var t = i(r.folha); t.blocos[p] = b().bloco(b().girarViewport(s, q));
this.gravarFolha(r, t); this.pintar(o); this._pintarProps();
var u = t.blocos[p].rot || 0; g("Vista girada: " + u + "° (horário)" + (this._foraDaArea(this.achar(o), this.achar(o).folha, p) ? " — parte dela saiu da área de desenho: arraste ou mude a escala." : "."));
return true;
},
fixarVista: function (o, p, q) {
var r = this.achar(o), s = r && r.folha.blocos[p]; if (!s || s.tipo !== "viewport") return false;
var t = i(r.folha); if (q) t.blocos[p].fixa = true; else delete t.blocos[p].fixa;
this.gravarFolha(r, t); this.pintar(o); this._pintarProps();
g(q ? "Vista fixada (alfinete): não arrasta nem gira. Solte em Propriedades ou no botão direito." : "Vista solta: volta a arrastar.");
return true;
},
centralizarNaFolha: function (o, p) {
var q = this.achar(o), r = q && q.folha.blocos[p]; if (!r) return false;
if (r.fixa) { g("Vista fixada (alfinete): solte antes de mover."); return false; }
var s = i(q.folha); s.blocos[p] = b().bloco(b().centralizarBloco(r, q.geo));
this.gravarFolha(q, s); this.pintar(o); this._pintarProps(); g("Centralizado na área de desenho da folha."); return true;
},
moverSelecao: function (o, p) {
var q = this._sel; if (!q) return false;
var r = this.achar(q.id), s = r && r.folha.blocos[q.ix]; if (!s) return false;
if (q.ixs && q.ixs.length > 1 && a.FolhaEditarUI) {
var t = a.FolhaEditarUI, u = r.folha.blocos.map(function (x, y) { return q.ixs.indexOf(y) >= 0 && !x.fixa ? a.FolhaEditar.mover(x, o, p) : x; });
return t.gravar(this, q.id, u, q.ixs);
}
if (s.fixa) { g("Vista fixada (alfinete): não move. Solte em Propriedades."); return false; }
var v = i(r.folha), w = v.blocos[q.ix]; w.x = Math.round((w.x + o) * 10) / 10; w.y = Math.round((w.y + p) * 10) / 10;
this.gravarFolha(r, v); this.pintar(q.id); return true;
},
_clip: null,
copiarSelecao: function () {
var o = this._sel; if (!o) { g("Nada selecionado para copiar."); return false; }
var p = this.achar(o.id), q = p && p.folha.blocos[o.ix]; if (!q) return false;
if (o.ixs && o.ixs.length > 1) {
var r = o.ixs.map(function (s) { return p.folha.blocos[s]; }).filter(function (s) { return s && s.tipo !== "viewport" && s.tipo !== "vista"; });
if (!r.length) { g("A vista não se copia daqui: arraste-a do Navegador."); return false; }
this._clip = { obra: this.obraKey(), de: o.id, blocos: i(r) };
g(r.length + " itens copiados. Ctrl+V cola (em outra folha, na mesma posição)."); return true;
}
if (q.tipo === "viewport" || q.tipo === "vista") { g("A vista não se copia daqui: arraste-a do Navegador (cada cópia tem escala e recorte próprios) ou duplique a folha."); return false; }
this._clip = { obra: this.obraKey(), de: o.id, blocos: [i(q)] };
g("Copiado: " + (q.tipo === "desenho" && this._FD() ? this._FD().ROTULO[q.forma] : q.tipo === "texto" ? "texto" : "tabela") + ". Abra outra folha e use Ctrl+V (cola na mesma posição).");
return true;
},
colarNaFolha: function (o) {
var p = this._clip; if (!p || p.obra !== this.obraKey() || !p.blocos.length) { g("Nada copiado: selecione um texto, uma tabela ou um desenho e use Ctrl+C."); return false; }
var q = this.achar(o); if (!q) return false;
var r = i(q.folha), s = p.de === o, t = q.geo.area, u = -1;
p.blocos.forEach(function (y) {
var z = i(y); if (s) { z.x = Math.round((z.x + 5) * 10) / 10; z.y = Math.round((z.y + 5) * 10) / 10; }
b().bloco(z) && r.blocos.push(b().bloco(z)); u = r.blocos.length - 1;
});
if (u < 0) return false;
var v = []; for (var w = q.folha.blocos.length; w <= u; w++) v.push(w);
this.gravarFolha(q, r); this._sel = { id: o, ix: u, ixs: v }; this.pintar(o); this._pintarProps();
var x = this._foraDaArea(this.achar(o), this.achar(o).folha, u);
g("Colado" + (s ? " (5 mm ao lado do original)" : " na mesma posição") + "." + (x ? " Atenção: parte do bloco fica fora da área de desenho desta folha." : ""));
return true;
},
menuBloco: function (o, p, q, r) {
var s = this._telas[o], t = this.achar(o), u = t && p >= 0 ? t.folha.blocos[p] : null; if (!s) return null;
this._fecharMenu();
var v = this, w = document.createElement("div"), x = [];
if (u && u.tipo !== "viewport" && a.FolhaEditarUI) return a.FolhaEditarUI.menu(this, o, q, r);
w.className = "pv-menu"; w.setAttribute("data-pv-menu", "bloco");
if (u && u.tipo === "viewport") {
x = [["ativar", "Ativar vista"], ["girar-h", "Girar 90° ↻ (horário)"], ["girar-a", "Girar 90° ↺ (anti-horário)"], ["fixar", u.fixa ? "Soltar (tirar o alfinete)" : "Fixar (alfinete)"], ["centralizar", "Centralizar na folha"], ["escala", "Escala ▸"], ["retirar", "Retirar da folha"]];
} else if (u) x = [["copiar", "Copiar (Ctrl+C)"], ["apagar", "Apagar (Delete)"]];
else x = [["colar", "Colar (Ctrl+V)" + (this._clip ? "" : " — nada copiado")]];
w.innerHTML = x.map(function (A) { return '<button type="button" data-pv-mn="' + A[0] + '">' + h(A[1]) + "</button>"; }).join("");
var y = s.el.getBoundingClientRect();
w.style.left = (q - y.left + s.el.scrollLeft) + "px"; w.style.top = (r - y.top + s.el.scrollTop + 4) + "px";
s.el.appendChild(w); this._menu = w;
var z = w.getBoundingClientRect();
if (z.bottom > y.bottom - 4) w.style.top = Math.max(s.el.scrollTop + 4, r - y.top + s.el.scrollTop - z.height - 4) + "px";
if (z.right > y.right - 4) w.style.left = Math.max(s.el.scrollLeft + 4, q - y.left + s.el.scrollLeft - z.width) + "px";
w.addEventListener("click", function (A) {
var B = A.target.closest("[data-pv-mn]"); if (!B) return; var C = B.getAttribute("data-pv-mn"); v._fecharMenu();
if (C === "ativar") v.ativarNaFolha(o, p);
else if (C === "girar-h") v.girarVista(o, p, 90); else if (C === "girar-a") v.girarVista(o, p, -90);
else if (C === "fixar") v.fixarVista(o, p, !u.fixa); else if (C === "centralizar") v.centralizarNaFolha(o, p);
else if (C === "escala") v.menuEscala(o, p, q, r);
else if (C === "retirar" || C === "apagar") { v.selecionar(o, p); v.removerSelecionado(); }
else if (C === "copiar") { v.selecionar(o, p); v.copiarSelecao(); }
else if (C === "colar") v.colarNaFolha(o);
});
return w;
},
menuEscala: function (o, p, q, r) {
var s = this._telas[o], t = this.achar(o), u = t && t.folha.blocos[p]; if (!s || !u) return null;
this._fecharMenu();
var v = this, w = this.desenho(u.vistaId), x = w ? w.escala : u.escala, y = document.createElement("div");
y.className = "pv-menu"; y.setAttribute("data-pv-menu", "1");
y.innerHTML = '<div class="pv-menu-tit">Escala desta cópia</div>' + b().ESCALAS_VISTA.filter(function (B) { return B >= 10 && B <= 500; }).map(function (B) {
return '<button type="button" data-pv-esc="' + B + '"' + (B === u.escala ? ' class="on"' : "") + ">1:" + B + "</button>";
}).join("") + '<button type="button" data-pv-esc="vista" class="pv-menu-vista">A da vista (1:' + x + ")</button>";
var z = s.el.getBoundingClientRect();
y.style.left = (q - z.left + s.el.scrollLeft) + "px"; y.style.top = (r - z.top + s.el.scrollTop + 6) + "px";
s.el.appendChild(y); this._menu = y;
var A = y.getBoundingClientRect();
if (A.bottom > z.bottom - 4) y.style.top = Math.max(s.el.scrollTop + 4, r - z.top + s.el.scrollTop - A.height - 6) + "px";
if (A.right > z.right - 4) y.style.left = Math.max(s.el.scrollLeft + 4, q - z.left + s.el.scrollLeft - A.width) + "px";
y.addEventListener("click", function (B) { var C = B.target.closest("[data-pv-esc]"); if (!C) return; var D = C.getAttribute("data-pv-esc"); v._fecharMenu(); v.trocarEscala(o, p, D === "vista" ? "vista" : +D); });
return y;
},
_fecharMenu: function () { var o = this._menu; this._menu = null; if (o && o.parentNode) { o.parentNode.removeChild(o); return true; } return false; },
recortar: function (o, p, q, r) {
var s = this.achar(o), t = s && s.folha.blocos[p]; if (!t || t.tipo !== "viewport") return false;
var u = this.desenhoVp(t); if (!u) return false;
var v = i(s.folha); v.blocos[p] = b().bloco(b().redimensionarViewport(t, u.vb, q, r));
this.gravarFolha(s, v); this.pintar(o); this._pintarProps();
g("Recorte da cópia " + (t.numeroDetalhe || "") + ": " + Math.round(v.blocos[p].w) + " × " + Math.round(v.blocos[p].h) + " mm.");
return true;
},
enquadrar: function (o, p, q, r) {
var s = this.achar(o), t = s && s.folha.blocos[p]; if (!t || t.tipo !== "viewport") return false;
var u = this.desenhoVp(t); if (!u) return false;
var v = i(s.folha); v.blocos[p] = b().bloco(b().deslocarRecorte(t, u.vb, q, r));
this.gravarFolha(s, v); this.pintar(o);
return true;
},
tirarRecorte: function (o, p) {
var q = this.achar(o), r = q && q.folha.blocos[p]; if (!r || r.tipo !== "viewport") return false;
var s = i(q.folha); s.blocos[p].recorte = null;
this.gravarFolha(q, s); this.pintar(o); this._pintarProps();
return true;
},
ativarNaFolha: function (o, p) {
var q = this._telas[o], r = this.achar(o), s = r && r.folha.blocos[p]; if (!q || !s || s.tipo !== "viewport") return false;
q.ativa = { ix: p, zoom: q.zoom || null, sl: q.el.scrollLeft, st: q.el.scrollTop };
this._sel = { id: o, ix: p };
this.pintar(o);
var t = q.el.clientWidth || 800, u = q.el.clientHeight || 560, v = Math.max(0.05, Math.min(12, Math.min((t - 60) / (s.w * l), (u - 110) / ((s.h + 14) * l))));
q.zoom = v; this._ajustar(o);
var w = q.el.querySelector('[data-pv-bloco="' + p + '"]');
if (w) { var x = w.getBoundingClientRect(), y = q.el.getBoundingClientRect(); q.el.scrollLeft += (x.left + x.width / 2) - (y.left + y.width / 2); q.el.scrollTop += (x.top + x.height / 2) - (y.top + y.height / 2); }
g("Vista ativada: " + (s.tituloVista || "") + ". Arraste para enquadrar; Esc sai.");
return true;
},
desativarNaFolha: function (o) {
var p = this._telas[o]; if (!p || !p.ativa) return false;
var q = p.ativa; p.ativa = null; p.zoom = q.zoom;
this.pintar(o);
p.el.scrollLeft = q.sl; p.el.scrollTop = q.st;
g("Vista desativada.");
return true;
},
_editorEm: function (o, p, q, r, s, t, u, v, w) {
var x = this._telas[o]; if (!x || !x.papel) return null;
this._fecharEditor();
var y = this, z = document.createElement(u ? "textarea" : "input");
z.className = "pv-edit"; z.value = t || ""; z.spellcheck = false;
z.style.left = p + "mm"; z.style.top = q + "mm"; z.style.width = Math.max(20, r) + "mm"; z.style.height = Math.max(v * 1.6, s) + "mm"; z.style.fontSize = v + "mm";
var A = false;
function B(C) { if (A) return; A = true; var D = z.value; y._editor = null; if (z.parentNode) z.parentNode.removeChild(z); try { x.el.focus({ preventScroll: true }); } catch (E) {} w(C ? D : null); }
z.addEventListener("keydown", function (C) {
C.stopPropagation();
if (C.key === "Escape") { C.preventDefault(); B(false); }
else if (C.key === "Enter" && (!u || !C.shiftKey)) { C.preventDefault(); B(true); }
});
z.addEventListener("blur", function () { B(true); });
x.papel.appendChild(z); this._editor = { el: z, acabar: B };
try { z.focus(); z.select(); } catch (C) {}
return z;
},
_fecharEditor: function () { var o = this._editor; if (o) o.acabar(true); },
novoTexto: function (o, p, q) {
var r = this; this._pintarBarra(o);
return this._editorEm(o, p, q, 60, 6, "", true, 2.5 / 0.716, function (s) {
if (s == null || !String(s).trim()) { g("Texto cancelado."); return; }
r.criarTexto(o, p, q, String(s).split(/\r?\n/));
});
},
criarTexto: function (o, p, q, r, s) {
var t = this.achar(o); if (!t) return null;
var u = i(t.folha), v = b().blocoTexto(r, p, q, s || 2.5); if (!v) return null;
u.blocos.push(v);
this.gravarFolha(t, u); this._sel = { id: o, ix: u.blocos.length - 1 }; this.pintar(o); this._pintarProps();
g("Texto na folha (2 cliques edita; arraste move; Delete apaga).");
return v;
},
editarTexto: function (o, p) {
var q = this, r = this.achar(o), s = r && r.folha.blocos[p]; if (!s || s.tipo !== "texto") return null;
var t = (s.alt > 0 ? s.alt : 2.82 * 0.716) / 0.716;
return this._editorEm(o, s.x, s.y, s.w + 10, s.h + 4, (s.linhas || []).join("\n"), true, t, function (u) {
if (u == null) return;
q.mudarTexto(o, p, String(u).split(/\r?\n/));
});
},
mudarTexto: function (o, p, q) {
var r = this.achar(o), s = r && r.folha.blocos[p]; if (!s || s.tipo !== "texto") return false;
var t = i(r.folha);
if (!q.join("").trim()) { t.blocos.splice(p, 1); this._sel = null; }
else t.blocos[p] = this._refazerTexto(s, q, s.alt > 0 ? s.alt : 2.5);
this.gravarFolha(r, t); this.pintar(o); this._pintarProps();
return true;
},
_refazerTexto: function (o, p, q) {
var r = b().blocoTexto(p, o.x, o.y, q);
["negrito", "italico", "cor", "alinh", "fonte", "fixa", "grp"].forEach(function (t) { if (o[t]) r[t] = o[t]; });
if (o.fonte === "mono") { var s = (q > 0 ? q / 0.716 : 2.822) * 0.6; r.w = Math.max(r.w, p.reduce(function (t, u) { return Math.max(t, String(u).length); }, 0) * s); }
if (o.alinh) r.w = Math.max(r.w, o.w);
return r;
},
camposDeBlocos: function (o) {
var p = b(); if (!p || !p.camposDoTexto) return null;
var q = JSON.stringify(o), r = this.registros();
for (var s = 0; s < r.length; s++) {
var t = p.normalizar(r[s]);
for (var u = 0; u < t.folhas.length; u++) if (JSON.stringify(t.folhas[u].blocos) === q || JSON.stringify(j(r[s].folhas[u] && r[s].folhas[u].blocos)) === q) return p.camposDoTexto(t, t.folhas[u], this.projeto(), this.empresaDados());
}
return null;
},
_mudarBlocoTexto: function (o, p, q, r) {
var s = this.achar(o), t = s && s.folha.blocos[p]; if (!t || t.tipo !== "texto") return false;
var u = i(s.folha), v = i(t), w = t.alt > 0 ? t.alt : 2.5, x = (t.linhas || []).slice();
if (q === "alt") w = Math.max(1, Math.min(20, +r || 2.5));
else if (q === "negrito" || q === "italico") v[q] = !!r && r !== "false";
else if (q === "cor" || q === "alinh" || q === "fonte") v[q] = String(r || "");
else if (q === "campo") { if (!r) return false; var y = x.length - 1; x[y] = (x[y] ? x[y] + " " : "") + "#" + r; }
u.blocos[p] = this._refazerTexto(v, x, w); this.gravarFolha(s, u); this.pintar(o);
return true;
},
valorCampoCarimbo: function (o, p) {
var q = b().CAMPOS_CARIMBO_FOLHA[p];
if (q) { var r = b().mapaParametros(o.pr, o.folha, this.projeto()); return p === "data" ? (r.SHEET_ISSUE_DATE || "") : (p === "codigo" ? (r.SHEET_NUMBER || "") : (o.folha.conteudo || "")); }
var s = o.pr.carimbo || {};
if (p === "contratante") return s.contratante || "";
return s[p] || "";
},
editarCampoCarimbo: function (o, p) {
var q = this, r = this.achar(o), s = this._telas[o]; if (!r || !s) return null;
if (!b().CAMPOS_CARIMBO_FOLHA[p] && !b().CAMPOS_CARIMBO_CONJ[p]) return null;
var t = b().carimboRA(r.pr, r.folha, this.projeto(), this.empresaDados(), r.geo, {}), u = (t.zonas || []).filter(function (v) { return v.campo === p; })[0]; if (!u) return null;
g(b().CAMPOS_CARIMBO_CONJ[p] ? "Carimbo: este campo vale para TODAS as folhas do conjunto. Enter grava, Esc cancela." : "Carimbo: este campo é só desta folha. Enter grava, Esc cancela.");
return this._editorEm(o, t.x + u.x, t.y + u.y, u.w, u.h, this.valorCampoCarimbo(r, p), false, Math.max(2, u.h * 0.55), function (v) {
if (v == null) return;
q.mudarCampoCarimbo(o, p, v);
});
},
mudarCampoCarimbo: function (o, p, q) {
var r = this.achar(o); if (!r) return false;
var s = b().CAMPOS_CARIMBO_FOLHA[p], t = String(q == null ? "" : q).trim();
if (s) {
if (t === String(this.valorCampoCarimbo(r, p))) return false;
var u = i(r.folha); u[s] = t; this.gravarFolha(r, u); this.pintar(o); this._renomearAbas(); this._pintarProps();
return true;
}
if (b().CAMPOS_CARIMBO_CONJ[p]) { if (t === String(this.valorCampoCarimbo(r, p))) return false; return this.mudarCarimbo(o, p, t); }
return false;
},
abaAtiva: function () { try { var o = this.G(), p = o && o._bimVxEst && o._bimVxEst(); return !!(p && this.ehFolha(p.ativa) && this._telas[p.ativa]); } catch (q) { return false; } },
_volta: function (o, p, q) {
var r = this._conferirObra();
o = o === "pilha" ? this._pilha : this._refazerP; p = p === "pilha" ? this._pilha : this._refazerP;
var s = o.pop(), t = this; if (!s || !a.Store) return false;
if (s.obra !== r) { this._pilha = []; this._refazerP = []; return false; }
var u = this.registros().filter(function (F) { return String(F.id) === String(s.regId); })[0];
if (!u) { g("Esse passo era de um conjunto de folhas que não existe mais."); return false; }
var v = {}; j(u.folhas).forEach(function (F) { v[F.id] = F; });
var w = Object.keys(s.folhas), x = this._marcas || {};
var y = w.some(function (F) { return !v[F]; });
var z = w.some(function (F) { return v[F] && x[s.regId + "|" + F] !== undefined && t._jsonF(v[F]) !== x[s.regId + "|" + F]; }) ||
(s.carimbo !== undefined && x[s.regId + "|carimbo"] !== undefined && this._jsonF(u.carimbo || null) !== x[s.regId + "|carimbo"]);
if (y || z) {
var A = function (F) { return F.regId !== s.regId; };
this._pilha = this._pilha.filter(A); this._refazerP = this._refazerP.filter(A);
f(y ? "A folha desse passo foi apagada: o desfazer dela foi zerado." : "A folha foi mudada fora deste editor: o desfazer dela foi zerado para não apagar a mudança.", "aviso");
return false;
}
var B = { obra: r, regId: s.regId, folhas: {} };
if (s.ordem) B.ordem = j(u.folhas).map(function (F) { return F.id; });
w.forEach(function (F) { B.folhas[F] = i(v[F]); });
if (s.carimbo !== undefined) B.carimbo = i(u.carimbo || null);
if (s.margens !== undefined) B.margens = u.margens ? i(u.margens) : null;
if (s.norma !== undefined) B.norma = u.norma ? i(u.norma) : null;
var C = i(u);
C.folhas = j(C.folhas).map(function (F) { return s.folhas[F.id] ? i(s.folhas[F.id]) : F; });
if (s.carimbo !== undefined) C.carimbo = i(s.carimbo);
if (s.margens !== undefined) { if (s.margens) C.margens = i(s.margens); else delete C.margens; }
if (s.norma !== undefined) { if (s.norma) C.norma = i(s.norma); else delete C.norma; this._desenhos = {}; }
if (s.ordem) { var D = {}; s.ordem.forEach(function (F, G) { D[F] = G; }); C.folhas = j(C.folhas).slice().sort(function (F, G) { return (D[F.id] == null ? 1e6 : D[F.id]) - (D[G.id] == null ? 1e6 : D[G.id]); }); }
var E = a.Store.salvar(this.empresa(), "bim_pranchas", C);
if (!E) return false;
this._marcar(E); p.push(B); Object.keys(this._telas).forEach(function (F) { var G = t._telas[F]; if (G && G.ativa) G.ativa = null; });
this._sel = null; this._repintarTodas(); this._renomearAbas();
g(q);
return true;
},
desfazer: function () { return this._volta("pilha", "refazer", "Folha: desfeito (Ctrl+Y refaz)."); },
refazer: function () { return this._volta("refazer", "pilha", "Folha: refeito."); },
removerSelecionado: function (o) {
var p = this._sel; if (!p) return false;
var q = this.achar(p.id); if (!q || !q.folha.blocos[p.ix]) return false;
if (p.ixs && p.ixs.length > 1 && a.FolhaEditarUI) return a.FolhaEditarUI.executar(this, p.id, "apagar");
if (q.folha.blocos[p.ix].fixa && o !== true && a.UI && a.UI.modal) {
var r = this, s = q.folha.blocos[p.ix].tituloVista || "a vista";
a.UI.modal("Retirar a vista fixada?", '<p style="font-size:13px;line-height:1.5">A vista <b>' + h(s) + '</b> está <b>fixada</b> (alfinete). Retirar do quadro desta folha? A vista continua no projeto.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }, { texto: "Retirar mesmo assim", classe: "danger", onClick: function () { a.UI.fecharModal(); r.removerSelecionado(true); } }]);
return true;
}
var t = i(q.folha), u = t.blocos.splice(p.ix, 1)[0];
this.gravarFolha(q, t); this._sel = null; this.pintar(p.id); this._pintarProps();
g(u.tipo === "desenho" ? (this._FD() ? this._FD().ROTULO[u.forma] : "Desenho") + " apagado da folha." : (u.tituloVista || "Bloco") + " retirado da folha (a vista continua no projeto).");
return true;
},
selecionar: function (o, p) {
var q = a.FolhaEditarUI;
this._sel = q ? q.selecao(this, o, p) : p >= 0 ? { id: o, ix: p } : null;
this._marcarSel(o, p);
this._pintarProps();
},
_pintarProps: function () { try { if (a.BimShell) a.BimShell.pintarProps(this._sel ? this.propsViewport(this._sel.id, this._sel.ix) : null); } catch (o) {} },
ativarVista: function (o) {
var p = this.G(), q = e() && e().def(o); if (!p || !q) return false;
p._d2Abrir(o, q.nome);
g("Vista ativada: " + q.nome + ". Edite e volte à aba da folha (Desativar vista).");
this._ativada = o;
return true;
},
desativarVista: function () {
var o = this.G(), p = o && o._bimVxEst(), q = null;
if (!p) return false;
p.lista.forEach(function (s) { if (s.tipo === "folha") q = q || s.id; });
var r = this; r._esquecerDesenhos(r._ativada);
this._ativada = null;
if (q) { o._bimVxAtivar(q); this.pintar(q); }
return !!q;
},
props: function (o) {
var p = this, q = this.achar(o); if (!q) return null;
var r = b().parametrosFolha(q.pr, q.folha, this.projeto()), s = [], t = [], u = [];
r.forEach(function (x) {
var y = { id: "p:" + x.bip, rotulo: x.nome, valor: x.valor, leitura: !!x.leitura };
if (x.bip === "SHEET_SCHEDULED") { y.tipo = "sim-nao"; }
else if (x.bip === "SHEET_REVISIONS_ON_SHEET") { y = { id: "p:rev", rotulo: x.nome, tipo: "botao", rotuloBotao: (x.valor || "Nenhuma") + " — editar…", fn: function () { p.escolherRevisoes(o); } }; }
else if (x.bip === "SHEET_GUIDE_GRID") { y.tipo = "lista"; y.valor = q.folha.eixoGuia ? String(q.folha.eixoGuia.espaco) : "0"; y.opcoes = [{ id: "0", rotulo: "<Nenhum>" }, { id: "10", rotulo: "10 mm" }, { id: "25", rotulo: "25 mm" }, { id: "50", rotulo: "50 mm" }]; }
else if (!x.leitura) y.tipo = "texto";
if (x.bip === "SHEET_SCALE" || x.bip === "SHEET_WIDTH" || x.bip === "SHEET_HEIGHT") t.push(y);
else if (x.bip === "SHEET_GUIDE_GRID") u.push(y);
else s.push(y);
});
t.forEach(function (x) { if (x.id === "p:SHEET_WIDTH" || x.id === "p:SHEET_HEIGHT") x.unidade = "mm"; });
if (!q.folha.imagemInteira) {
var v = b().formatoDaFolha(q.pr, q.folha);
t.unshift({ id: "p:orientacao", rotulo: "Orientação", tipo: "lista", valor: v.orientacao, opcoes: [{ id: "paisagem", rotulo: "Paisagem" }, { id: "retrato", rotulo: "Retrato" }] });
var w = ["A0", "A1", "A2", "A3", "A4"].map(function (x) { return { id: x, rotulo: x }; }).concat(j(b().FORMATOS_LIVRES).map(function (x) { return { id: x[0], rotulo: x[1] }; }));
if (!w.some(function (x) { return x.id === v.formato; })) w.push({ id: v.formato, rotulo: b().rotuloFormato(v.formato) });
if (a.FolhaExtras) w.push({ id: "custom", rotulo: "Personalizado…" });
t.unshift({ id: "p:formato", rotulo: "Formato", tipo: "lista", valor: v.formato, opcoes: w });
}
u.push({ id: "pdf", rotulo: "PDF desta folha", tipo: "botao", rotuloBotao: "Gerar PDF", fn: function () { p.pdfVetorial([o]); } });
if (a.FolhaExtras) u.push({ id: "png", rotulo: "PNG desta folha", tipo: "botao", rotuloBotao: "Exportar PNG…", fn: function () { a.FolhaExtras.UI.exportarPng(p, o); } });
u.push({ id: "pdf-camadas", rotulo: "PDF interativo (camadas)", tipo: "sim-nao", valor: this.pdfCamadasCfg(o).ativo !== false });
u.push({ id: "pdf-camadas-escolher", rotulo: "Camadas do PDF", tipo: "botao", rotuloBotao: "Escolher camadas…", fn: function () { p.dialogoPdfCamadas(o); } });
u.push({ id: "duplicar", rotulo: "Duplicar esta folha", tipo: "botao", rotuloBotao: "Duplicar folha", fn: function () { p.duplicarFolha(o); } });
u.push({ id: "duplicar-cd", rotulo: "Construir e demolir", tipo: "botao", rotuloBotao: "Duplicar como Construir e Demolir", fn: function () { p.duplicarConstruirDemolir(o); } });
u.push({ id: "excluir", rotulo: "Excluir esta folha", tipo: "botao", rotuloBotao: "Excluir folha…", fn: function () { p.excluirFolha(o); } });
u.push({ id: "dxf", rotulo: "DXF desta folha", tipo: "botao", rotuloBotao: "Exportar DXF", fn: function () { p.exportarDxfComImagens(o); } });
u.push({ id: "cad", rotulo: "CAD único do conjunto", tipo: "botao", rotuloBotao: "Arquivo CAD único", fn: function () { p.exportarCadComImagens(o); } });
if (j(q.folha.blocos).some(function (x) { return x.tipo === "viewport" && /^d3:/.test(x.vistaId); })) u.push({ id: "atualizar3d", rotulo: "Vista 3D", tipo: "botao", rotuloBotao: "Atualizar vista 3D", fn: function () { p.atualizar3d(o); } });
u.push({ id: "atualizar", rotulo: "Modelo mudou?", tipo: "botao", rotuloBotao: "Atualizar vistas", fn: function () { p._desenhos = {}; p.pintar(o); } });
return {
daVista: true, semEditarTipo: true, titulo: "Folha: " + this.nomeFolha(q.pr, q.folha), icone: "prancha",
secoes: [{ nome: "Gráficos", params: t }, { nome: "Dados de identidade", params: s }, { nome: "Carimbo (todas as folhas do conjunto)", params: this.paramsCarimbo(q) }].concat(a.FolhaExtras ? [{ nome: "Margens (todas as folhas do conjunto)", params: a.FolhaExtras.UI.margensParams(q) }] : [], a.FolhaNorma && a.FolhaExtras ? [{ nome: "Norma da folha, dobras e assinatura", params: a.FolhaExtras.UI.normaParams(p, q, o) }] : [], [{ nome: "Outros", params: u }]),
onMudar: function (x, y) { p._mudarFolha(o, x, y); return p.props(o); }
};
},
paramsCarimbo: function (o) {
var p = o.pr.carimbo || {};
return [
{ id: "c:modelo", rotulo: "Modelo de carimbo", tipo: "lista", valor: p.modelo, opcoes: b().MODELOS_CARIMBO.map(function (q) { return { id: q.id, rotulo: q.nome }; }) },
{ id: "c:codigo", rotulo: "Código-base (código-nn)", tipo: "texto", valor: p.codigo },
{ id: "c:obra", rotulo: "Obra", tipo: "texto", valor: p.obra },
{ id: "c:proprietario", rotulo: "Proprietário", tipo: "texto", valor: p.proprietario },
{ id: "c:contratante", rotulo: "Contratante", tipo: "texto", valor: p.contratante },
{ id: "c:local", rotulo: "Local", tipo: "texto", valor: p.local },
{ id: "c:data", rotulo: "Data do carimbo", tipo: "texto", valor: p.data },
{ id: "c:campos", rotulo: "Campos livres (#nome)", tipo: "texto", valor: b().camposTexto ? b().camposTexto(p) : "" }
];
},
mudarCarimbo: function (o, p, q) {
var r = this.achar(o); if (!r) return false;
var s = { modelo: 1, codigo: 1, obra: 1, proprietario: 1, contratante: 1, local: 1, data: 1, campos: 1 };
if (!s[p]) return false;
var t = b().normalizar(r.reg);
if (p === "campos") { var u = b().lerCamposTexto(q); if (u.length) t.carimbo.campos = u; else delete t.carimbo.campos; }
else t.carimbo[p] = p === "modelo" ? (q === "simples" ? "simples" : "RA") : String(q == null ? "" : q);
t.id = r.reg.id; t.obraId = r.reg.obraId; t.criadoEm = r.reg.criadoEm;
if (!this.salvarRegistro(t)) return false;
this._repintarTodas(); this._renomearAbas();
var v = b().conferir(t);
if (p === "modelo" && !v.ok) f(v.fora.length + " vista(s) ficaram fora da área de desenho com o carimbo novo: arraste para dentro ou use Gerar pranchas.", "aviso");
return true;
},
_renomearAbas: function () {
var o = this, p = this.G(), q = p && p._bimVxEst && p._bimVxEst(); if (!q) return;
q.lista.forEach(function (r) { if (r.tipo !== "folha") return; var s = o.achar(r.id); if (s) r.nome = "Folha: " + o.nomeFolha(s.pr, s.folha); });
try { p._bimVxDocs(); } catch (r) {}
try { p._nivArvore(); } catch (r) {}
},
trocarPapel: function (o, p) {
var q = this.achar(o); if (!q) return null;
if (q.folha.imagemInteira) { f("Esta folha é uma imagem gerada do modelo: o papel é o dela. Gere as pranchas de novo com outro formato.", "aviso"); return null; }
var r = b().trocarPapelFolha(q.pr, q.folha, p); if (!r.ok || !r.mudou) return r;
if (!this.gravarFolha(q, r.folha)) return null;
this._repintarTodas(); this._renomearAbas();
var s = r.para, t = s.formato + (s.orientacao === "retrato" ? " retrato" : " paisagem");
if (r.fora.length) {
var u = r.fora.map(function (v) { return v.titulo; }).join(", ");
f("Folha em " + t + ": não cabem na área útil e ficaram presas no canto — " + u + ". Reduza a escala ou use um formato maior.", "aviso");
g("Folha em " + t + ": " + r.fora.length + " bloco(s) fora da área útil (" + u + ").");
} else g("Folha em " + t + ".");
return r;
},
_mudarFolha: function (o, p, q) {
if (/^c:/.test(String(p))) { this.mudarCarimbo(o, String(p).slice(2), q); return; }
if (/^m:/.test(String(p))) { if (a.FolhaExtras) a.FolhaExtras.UI.mudarMargens(this, o, String(p).slice(2), q); return; }
if (/^n:/.test(String(p))) { if (a.FolhaExtras) a.FolhaExtras.UI.mudarNorma(this, o, String(p).slice(2), q); return; }
if (p === "p:formato" && q === "custom") { if (a.FolhaExtras) a.FolhaExtras.UI.formatoPersonalizado(this, o); return; }
var r = this.achar(o); if (!r) return;
if (p === "p:formato" || p === "p:orientacao") { this.trocarPapel(o, p === "p:formato" ? { formato: String(q) } : { orientacao: String(q) }); return; }
if (p === "pdf-camadas") { var s = i(this.pdfCamadasCfg(o)); s.ativo = q === true || q === "true"; this.mudarPdfCamadas(o, s); return; }
var t = i(r.folha), u = { "p:SHEET_NAME": "conteudo", "p:SHEET_NUMBER": "numero", "p:SHEET_ISSUE_DATE": "dataEmissao", "p:SHEET_DESIGNED_BY": "projetadoPor",
"p:SHEET_DRAWN_BY": "desenhadoPor", "p:SHEET_CHECKED_BY": "verificadoPor", "p:SHEET_APPROVED_BY": "aprovadoPor", "p:SHEET_SCHEDULED": "apareceNaLista" };
if (u[p]) t[u[p]] = p === "p:SHEET_SCHEDULED" ? !!q : String(q == null ? "" : q);
else if (p === "p:SHEET_GUIDE_GRID") t.eixoGuia = +q >= 5 ? { espaco: +q } : null;
else return;
this.gravarFolha(r, t); this.pintar(o);
var v = this.G(), w = v && v._bimVxAchar(o), x = this.achar(o);
if (w && x) { w.nome = "Folha: " + this.nomeFolha(x.pr, x.folha); try { v._bimVxDocs(); v._nivArvore(); } catch (y) {} }
},
propsViewport: function (o, p) {
var q = a.FolhaEditarUI && this._sel && this._sel.id === o && this._sel.ixs && this._sel.ixs.length > 1 ? a.FolhaEditarUI.propsVarios(this, o) : null; if (q) return q;
var r = this, s = this.achar(o), t = s && s.folha.blocos[p]; if (!t) return null;
if (t.tipo === "texto") return { daVista: true, semEditarTipo: true, titulo: "Texto na folha", icone: "prancha",
secoes: [{ nome: "Texto", params: [
{ id: "t:txt", rotulo: "Texto", tipo: "botao", rotuloBotao: "Editar texto…", fn: function () { r.editarTexto(o, p); } },
{ id: "t:alt", rotulo: "Altura da letra", tipo: "lista", valor: String(t.alt > 0 ? t.alt : 2.5), opcoes: ["1.8", "2", "2.5", "3", "3.5", "5", "7"].map(function (y) { return { id: y, rotulo: y.replace(".", ",") + " mm" }; }) },
{ id: "t:negrito", rotulo: "Negrito", tipo: "sim-nao", valor: !!t.negrito },
{ id: "t:italico", rotulo: "Itálico", tipo: "sim-nao", valor: !!t.italico },
{ id: "t:cor", rotulo: "Cor", tipo: "lista", valor: t.cor || "", opcoes: [["", "Preto"], ["#ff0000", "Vermelho"], ["#0000ff", "Azul"], ["#008000", "Verde"], ["#ff8c00", "Laranja"], ["#808080", "Cinza"]].map(function (y) { return { id: y[0], rotulo: y[1] }; }) },
{ id: "t:alinh", rotulo: "Alinhamento", tipo: "lista", valor: t.alinh || "", opcoes: [{ id: "", rotulo: "À esquerda" }, { id: "centro", rotulo: "Centralizado" }, { id: "direita", rotulo: "À direita" }] },
{ id: "t:fonte", rotulo: "Fonte", tipo: "lista", valor: t.fonte || "", opcoes: [{ id: "", rotulo: "Padrão (Helvetica)" }, { id: "mono", rotulo: "Máquina (Courier)" }] },
{ id: "t:campo", rotulo: "Inserir campo automático", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "(escolha)" }].concat(j(b().CAMPOS_TEXTO).map(function (y) { return { id: y[0], rotulo: y[1] + " (#" + y[0] + ")" }; })) },
{ id: "tirar", rotulo: "Folha", tipo: "botao", rotuloBotao: "Apagar o texto", fn: function () { r.removerSelecionado(); } } ] }],
onMudar: function (y, z) { if (String(y).indexOf("t:") === 0 && y !== "t:txt") r._mudarBlocoTexto(o, p, y.slice(2), z); return r.propsViewport(o, p); } };
if (t.tipo === "desenho") return this.propsDesenho(o, p);
if (t.tipo !== "viewport") return { daVista: true, semEditarTipo: true, titulo: t.titulo || t.tipo, icone: "prancha", secoes: [{ nome: "Bloco", params: [{ id: "tirar", rotulo: "Bloco", tipo: "botao", rotuloBotao: "Retirar da folha", fn: function () { r.removerSelecionado(); } }] }] };
var u = this.desenho(t.vistaId), v = u ? u.escala : t.escala, w = b().ESCALAS_VISTA.filter(function (y) { return y >= 10 && y <= 500; }).map(function (y) { return { id: String(y), rotulo: "1:" + y }; });
if (t.escalaPropria && !w.some(function (y) { return y.id === String(t.escala); })) w.push({ id: String(t.escala), rotulo: "1:" + t.escala });
w.push({ id: "vista", rotulo: "A da vista (1:" + v + ")" });
var x = this.vistasParaTroca().map(function (y) { return { id: y.id, rotulo: y.nome + (y.escala ? " · 1:" + y.escala : " · " + y.tipo) }; });
if (!x.some(function (y) { return y.id === t.vistaId; })) x.unshift({ id: t.vistaId, rotulo: t.tituloVista || t.vistaId });
return {
daVista: true, semEditarTipo: true, titulo: "Viewport: " + t.tituloVista, icone: "planta",
secoes: [
{ nome: "Gráficos", params: [
{ id: "trocarVista", rotulo: "Vista (trocar)", tipo: "lista", valor: t.vistaId, opcoes: x },
{ id: "escala", rotulo: "Escala desta cópia", tipo: "lista", valor: t.escalaPropria ? String(t.escala) : "vista", opcoes: w },
{ id: "escalaLivre", rotulo: "Escala digitada (1:)", tipo: "texto", valor: String(t.escala) },
{ id: "numeroDetalhe", rotulo: "Número de detalhe", tipo: "texto", valor: t.numeroDetalhe },
{ id: "tituloVista", rotulo: "Título na folha", tipo: "texto", valor: t.tituloVista },
{ id: "mostrarTitulo", rotulo: "Mostrar título", tipo: "sim-nao", valor: t.mostrarTitulo !== false } ] },
{ nome: "Extensões", params: [
t.recorte ? { id: "recorte", rotulo: "Região de recorte", tipo: "botao", rotuloBotao: "Tirar o recorte (vista inteira)", fn: function () { r.tirarRecorte(o, p); } }
: { id: "recorte", rotulo: "Região de recorte", leitura: true, valor: "a vista inteira (puxe a alça do canto)" },
{ id: "tam", rotulo: "Quadro no papel", leitura: true, valor: Math.round(t.w) + " × " + Math.round(t.h) + " mm" } ] },
{ nome: "Vista na folha", params: [
{ id: "rot", rotulo: "Giro (horário)", tipo: "lista", valor: String(t.rot || 0), opcoes: [{ id: "0", rotulo: "0° (normal)" }, { id: "90", rotulo: "90°" }, { id: "180", rotulo: "180°" }, { id: "270", rotulo: "270°" }] },
{ id: "girar-h", rotulo: "Girar", tipo: "botao", rotuloBotao: "↻ 90° horário", fn: function () { r.girarVista(o, p, 90); } },
{ id: "girar-a", rotulo: "Girar", tipo: "botao", rotuloBotao: "↺ 90° anti-horário", fn: function () { r.girarVista(o, p, -90); } },
{ id: "fixa", rotulo: "Fixada (alfinete)", tipo: "sim-nao", valor: !!t.fixa },
{ id: "centralizar", rotulo: "Posição", tipo: "botao", rotuloBotao: "Centralizar na folha", fn: function () { r.centralizarNaFolha(o, p); } } ] },
{ nome: "Vista", params: [
{ id: "ativarF", rotulo: "Enquadrar", tipo: "botao", rotuloBotao: "Ativar vista na folha", fn: function () { r.ativarNaFolha(o, p); } },
{ id: "ativar", rotulo: "Editar o modelo", tipo: "botao", rotuloBotao: "Abrir a vista", fn: function () { r.ativarVista(t.vistaId); } },
{ id: "tirar", rotulo: "Folha", tipo: "botao", rotuloBotao: "Retirar da folha", fn: function () { r.removerSelecionado(); } } ] }
],
onMudar: function (y, z) {
var A = r.achar(o); if (!A || !A.folha.blocos[p]) return null;
var B = i(A.folha), C = B.blocos[p];
if (y === "trocarVista") { r.trocarVista(o, p, z); return r.propsViewport(o, p); }
if (y === "escala") { r.trocarEscala(o, p, z === "vista" ? "vista" : +z); return r.propsViewport(o, p); }
if (y === "escalaLivre") {
var D = a.FolhaExtras ? a.FolhaExtras.lerEscala(z) : Math.round(+z) || null;
if (!D) f("Digite a escala como 1:33 ou 33 (de 1 a 5000).", "aviso"); else if (D !== C.escala) r.trocarEscala(o, p, D);
return r.propsViewport(o, p);
}
if (y === "rot") { var E = C.rot || 0, F = +z || 0; if (F !== E) r.girarVista(o, p, F - E); return r.propsViewport(o, p); }
if (y === "fixa") { r.fixarVista(o, p, !!z); return r.propsViewport(o, p); }
if (y === "numeroDetalhe") {
var G = String(z || "").trim(), H = B.blocos.some(function (I, J) { return J !== p && I.tipo === "viewport" && I.numeroDetalhe === G; });
if (H) { f("O número de detalhe " + G + " já existe nesta folha.", "aviso"); return r.propsViewport(o, p); }
C.numeroDetalhe = G;
} else if (y === "tituloVista") C.tituloVista = String(z || "");
else if (y === "mostrarTitulo") C.mostrarTitulo = !!z;
r.gravarFolha(A, B); r.pintar(o);
return r.propsViewport(o, p);
}
};
},
editarRevisoes: function () {
var o = this, p = this.projeto();
function q(u, v) {
return '<tr data-rv-i="' + v + '"><td><input data-f="numero" value="' + h(u.numero) + '" style="width:54px"></td><td><input data-f="data" value="' + h(u.data) + '" style="width:90px"></td>' +
'<td><input data-f="descricao" value="' + h(u.descricao) + '" style="width:220px"></td><td><input data-f="emitidoPor" value="' + h(u.emitidoPor) + '" style="width:110px"></td>' +
'<td><input data-f="emitidoPara" value="' + h(u.emitidoPara) + '" style="width:110px"></td><td style="text-align:center"><input type="checkbox" data-f="emitida"' + (u.emitida ? " checked" : "") + "></td></tr>";
}
function r() {
return '<p class="muted" style="font-size:12px;margin:0 0 8px">As revisões são do PROJETO (valem para todas as folhas da obra). Em cada folha, Propriedades › Revisões na folha diz quais aparecem no carimbo; a última é a Revisão atual.</p>' +
'<table class="tbl" style="font-size:12px"><thead><tr><th>Número</th><th>Data</th><th>Descrição</th><th>Emitido por</th><th>Emitido para</th><th>Emitida</th></tr></thead><tbody id="pv-revs">' +
p.revisoes.map(q).join("") + '</tbody></table><button class="btn sm" id="pv-rev-nova" style="margin-top:8px">+ Revisão</button>';
}
function s() {
[].forEach.call(document.querySelectorAll("#pv-revs tr[data-rv-i]"), function (u) {
var v = p.revisoes[+u.getAttribute("data-rv-i")]; if (!v) return;
[].forEach.call(u.querySelectorAll("[data-f]"), function (w) { var x = w.getAttribute("data-f"); v[x] = x === "emitida" ? w.checked : w.value; });
});
}
a.UI.modal("Revisões e emissões do projeto", r(), [
{ texto: "Salvar", classe: "primary", onClick: function () { s(); o.gravarProjeto(p); a.UI.fecharModal(); o._repintarTodas(); f(p.revisoes.length + " revisão(ões) no projeto.", "ok"); } },
{ texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]);
var t = document.getElementById("pv-rev-nova");
if (t) t.onclick = function () {
s();
var u = p.revisoes.length;
p.revisoes.push(b().revisao({ id: "rev" + Date.now().toString(36), numero: "R" + ("0" + u).slice(-2), data: new Date().toLocaleDateString("pt-BR") }, u));
var v = document.getElementById("pv-revs"); if (v) v.innerHTML = p.revisoes.map(q).join("");
};
},
escolherRevisoes: function (o) {
var p = this, q = this.achar(o), r = this.projeto(); if (!q) return;
if (!r.revisoes.length) { f("O projeto ainda não tem revisões: Detalhar › Revisões.", "aviso"); this.editarRevisoes(); return; }
var s = r.revisoes.map(function (t) { return '<label style="display:block;font-size:12.5px;padding:3px 0"><input type="checkbox" data-pv-rev="' + h(t.id) + '"' + (q.folha.revisoes.indexOf(t.id) >= 0 ? " checked" : "") + "> <b>" + h(t.numero) + "</b> · " + h(t.data) + " · " + h(t.descricao) + "</label>"; }).join("");
a.UI.modal("Revisões na folha " + b().numeroFolha(q.pr, q.folha), s, [
{ texto: "Aplicar", classe: "primary", onClick: function () {
var t = [].slice.call(document.querySelectorAll("[data-pv-rev]")).filter(function (u) { return u.checked; }).map(function (u) { return u.getAttribute("data-pv-rev"); });
p.definirRevisoes(o, t); a.UI.fecharModal();
} }, { texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]);
},
definirRevisoes: function (o, p) {
var q = this.achar(o); if (!q) return false;
var r = i(q.folha); r.revisoes = j(p).map(String);
this.gravarFolha(q, r); this.pintar(o); this._pintarProps();
return true;
},
_repintarTodas: function () { var o = this; Object.keys(this._telas).forEach(function (p) { o.pintar(p); }); this._pintarProps(); },
vistas2d: function () {
var o = e(); if (!o) return [];
try { var p = this.G(); if (p && p._d2Config) p._d2Config(); } catch (r) {}
var q = [];
o.niveis().forEach(function (r) { var s = o.idPlanta(r.id); q.push({ id: s, nome: "Planta baixa — " + r.nome, tipo: "Planta de piso", escala: o.estilo(s).escala }); });
o.cortes().forEach(function (r) { var s = o.idCorte(r.id); q.push({ id: s, nome: "Corte " + r.letra, tipo: "Corte", escala: o.estilo(s).escala }); });
return q;
},
tabela: function (o) {
var p = this.registros();
if (o === "folhas") return b().listaFolhas(p, this.projeto());
if (o === "vistas") return b().listaVistas(this.vistas2d(), p);
if (o === "cobertura") {
var q = a.BimTelhado, r = this._estadoBim();
if (!q || !q.quadroCobertura || !r) { f("Abra o modelo da obra primeiro.", "aviso"); return { titulo: "SEM MODELO", cabecalho: ["Tabela"], linhas: [["Abra o modelo da obra."]] }; }
return q.quadroCobertura(r, {});
}
if (o === "demolicao" || o === "construcao" || o === "esquadrias") {
var s = a.BimConstruirDemolir, t = this._estadoBim();
if (!s || !t) { f("Abra o modelo da obra primeiro.", "aviso"); return { titulo: "SEM MODELO", cabecalho: ["Tabela"], linhas: [["Abra o modelo da obra."]] }; }
var u = s.TABELAS[o](t, this._opcCD());
if (u.avisos && u.avisos.length) f(u.avisos[0], "aviso");
return u;
}
return b().tabelaRevisoes(this.projeto(), p);
},
mostrarLista: function (o) {
var p = this, q = this.tabela(o), r = this.G(), s = r && r._bimVxEst(), t = s && this.ehFolha(s.ativa) ? s.ativa : null;
var u = '<table class="tbl" style="font-size:12px"><thead><tr>' + q.cabecalho.map(function (w) { return "<th>" + h(w) + "</th>"; }).join("") + "</tr></thead><tbody>" +
(q.linhas.length ? q.linhas.map(function (w) { return "<tr>" + w.map(function (x) { return "<td>" + h(x) + "</td>"; }).join("") + "</tr>"; }).join("") : '<tr><td colspan="' + q.cabecalho.length + '" class="muted">Nada ainda.</td></tr>') + "</tbody></table>";
var v = [];
if (t) v.push({ texto: "Pôr na folha aberta", classe: "primary", onClick: function () { p.inserirTabela(t, q); a.UI.fecharModal(); } });
v.push({ texto: "Fechar", onClick: function () { a.UI.fecharModal(); } });
a.UI.modal(q.titulo.charAt(0) + q.titulo.slice(1).toLowerCase(), u, v);
return q;
},
_estadoBim: function () { try { var o = a.BIM, p = o && o.editarEstado ? o.editarEstado() : null; return p ? p.estado : null; } catch (q) { return null; } },
_opcCD: function () {
var o = a.BIM || {};
var p = o.familiaAvaliar ? function (s, t, u) { return o.familiaAvaliar(s, t, u); } : null, q = o.familiaCategoria ? function (s) { return o.familiaCategoria(s); } : null;
var r = []; try { r = a.BimArqUI && a.BimArqUI.niveis ? a.BimArqUI.niveis() : []; } catch (s) { r = []; }
return { avaliarFam: p, niveis: r, deps: { avaliarFam: p, categoriaFam: q } };
},
gerarConstruirDemolir: function (o) {
if (!this.ativo()) return false;
var p = this, q = a.BimConstruirDemolir, r = e(), s = this._estadoBim();
if (!q || !r) { f("O motor da prancha Construir e Demolir não carregou.", "erro"); return false; }
if (!s) { f("Abra o modelo da obra primeiro.", "aviso"); return false; }
var t = []; try { t = r.niveis(); } catch (N) { t = []; }
if (!t.length) { f("O modelo não tem nível com planta ainda.", "aviso"); return false; }
if (o == null && t.length > 1) {
var u = '<label style="font-size:12.5px">Nível <select id="pv-cd-nivel">' + t.map(function (N) { return '<option value="' + G(N.id) + '">' + G(N.nome) + "</option>"; }).join("") + "</select></label>" +
'<p class="muted" style="font-size:12px;margin:8px 0 0">A prancha usa a planta do nível, na convenção de reforma (demolir verde tracejado, alvenaria nova vermelha, existente cinza). A planta comum do nível não muda.</p>';
a.UI.modal("Gerar prancha Construir e Demolir", u, [
{ texto: "Gerar", classe: "primary", onClick: function () { var N = (document.getElementById("pv-cd-nivel") || {}).value; a.UI.fecharModal(); p.gerarConstruirDemolir(N); } },
{ texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]);
return true;
}
var v = t.filter(function (N) { return String(N.id) === String(o); })[0] || t[0];
var w = r.idPlanta(v.id);
try { var x = a.BimP10UI; if (x && x.vista && x.vista().filtro !== "tudo") { x.definirVista({ filtro: "tudo" }); f("Filtro de fase da vista passou para \"Mostrar tudo\": a prancha leva as três fases.", "info"); } } catch (N) { }
var y = this.desenho(w, true, undefined, undefined, "construirDemolir");
if (!y) { f("Não consegui desenhar a planta: abra o modelo da obra primeiro.", "erro"); return false; }
var z = this.novaFolha("A1"); if (!z) return false;
var A = this.achar(z); if (!A) return false;
var B = A.geo.area, C = Math.max(40, Math.min(75, B.w * 0.22)), D = B.w - C - 8, E = B.h - 16, F = [20, 25, 50, 75, 100, 125, 200, 500], G = 500;
for (var H = 0; H < F.length; H++) if (y.vb.w * 1000 / F[H] <= D && y.vb.h * 1000 / F[H] <= E) { G = F[H]; break; }
var I = i(A.folha); I.conteudo = "Construir e Demolir - " + v.nome;
var J = b().colocarViewport(A.pr, I, { vistaId: w, nome: "Construir e Demolir - " + v.nome, escala: G, caixa: { w: y.vb.w, h: y.vb.h }, cx: B.x + D / 2, cy: B.y + E / 2, repetir: true }, this.registros().map(function (N) { return b().normalizar(N); }));
if (!J.ok) { f(J.erro, "aviso"); return false; }
I = J.folha;
var K = I.blocos[I.blocos.length - 1]; K.escalaPropria = true; K.escala = G; K.convencao = "construirDemolir";
var L = this._opcCD(), M = q.blocosDaFolha(s, B, { avaliarFam: L.avaliarFam, deps: L.deps, niveis: L.niveis, incluirDrywall: false });
I.blocos = I.blocos.concat(M.blocos);
this.gravarFolha(A, I); this.pintar(z);
g("Prancha Construir e Demolir: " + v.nome + " · 1:" + G + " · legenda com " + M.legenda.itens.length + " convenção(ões)." + (q.reforma(s) ? "" : " O projeto não está marcado como Reforma (Gerenciar › Fases): o piso não entra como a remover."));
if (M.demolicao.avisos && M.demolicao.avisos.length) f(M.demolicao.avisos[0], "aviso");
return z;
},
inserirTabela: function (o, p) {
var q = this.achar(o); if (!q) return false;
var r = q.geo.area, s = i(q.folha), t = Math.min(r.w, 40 * p.cabecalho.length);
s.blocos.push(b().blocoDeLista(p, r.x + r.w - t, r.y + 6, t));
this.gravarFolha(q, s); this.pintar(o);
g(p.titulo + " posta na folha (canto superior direito da área de desenho).");
return true;
},
_baixar: function (o, p, q) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var r = TesteModulo.marcarArquivo(o, p, q, ""); if (!r) return false; o = r.nome; p = r.dados; }
this._ultimoArquivo = { nome: o, texto: p, tamanho: p.length };
try {
var s = URL.createObjectURL(new Blob([p], { type: q || "application/dxf" })), t = document.createElement("a");
t.href = s; t.download = o; document.body.appendChild(t); t.click(); t.remove();
setTimeout(function () { URL.revokeObjectURL(s); }, 60000);
} catch (u) {}
},
_rasterImg: {}, _rasterLogos: {}, _rasterPorUrl: {},
_rasterDe: function (o) {
var p = a.DxfRaster; if (!p || !o || typeof o !== "string") return Promise.resolve(null);
var q = o.length + ":" + o.slice(0, 40) + ":" + o.slice(-40), r = this._rasterPorUrl;
if (!r[q]) r[q] = Promise.resolve(p.deDataUrl(o))["catch"](function () { return null; });
return r[q];
},
_prepararRasters: function (o, p) {
var q = this, r = j(p).map(function (v) { return { folha: v }; }), s = [], t = (o && o.carimbo) || {}, u = this._imagensExternas || {};
j(p).forEach(function (v) { j(v.blocos).forEach(function (w) { if (w.tipo === "desenho" && w.forma === "imagem" && w.chave && s.indexOf(w.chave) < 0) s.push(w.chave); }); });
return Promise.resolve(this._garantirImagens(r)).then(function () {
var v = j(t.logos), w = v.map(function (x) {
var y = u[x] || q._imgFolha[x]; if (y) return Promise.resolve(y);
try { return a.Idb ? Promise.resolve(a.Idb.get(x)).then(function (z) { return typeof z === "string" ? z : null; }, function () { return null; }) : Promise.resolve(null); } catch (z) { return Promise.resolve(null); }
});
return Promise.all(w).then(function (x) {
x = x.filter(function (z) { return !!z; });
if (!x.length) { try { var y = a.Empresa && a.Empresa.logo ? a.Empresa.logo() : null; if (y) x = [y]; } catch (z) {} }
return Promise.all(x.map(function (z) { return q._rasterDe(z); }));
});
}).then(function (v) {
if (o && o.id != null) q._rasterLogos[o.id] = v;
return Promise.all(s.map(function (w) { return q._rasterDe(q._imgFolha[w]).then(function (x) { if (x && x.ok) q._rasterImg[w] = x; else delete q._rasterImg[w]; }); }));
}).then(function () { return true; }, function () { return true; });
},
_optsRaster: function (o) {
var p = (o && o.id != null && this._rasterLogos[o.id]) || [];
return { rasters: this._rasterImg, logoRasters: p.map(function (q) { return q && q.ok ? q : null; }) };
},
_comRasters: function (o, p) {
var q = this, r = this.G(), s = r && r._bimVxEst && r._bimVxEst(), t = null;
o = o || (s && s.ativa);
try { t = this.achar(o); } catch (v) { t = null; }
var u = function () { return p.call(q, o); };
if (!t || !t.pr) return Promise.resolve(u());
return this._prepararRasters(t.pr, t.pr.folhas).then(u, u);
},
vpCad: function (o) {
var p = this.desenhoVp(o); if (!p || p.tipo === "3d") return null;
return { dados: this._emLinhas(o.vistaId, p.dados), estilo: p.estilo, vb: p.vb, svgSemTitulo: p.svg };
},
_emLinhas: function (o, p) {
var q = e(), r = null; try { r = q && q.detalheEmLinhas ? q.detalheEmLinhas(o) : null; } catch (s) { r = null; }
return r ? Object.assign({}, p, { linhas: r.linhas, linhasIfc: r.linhasIfc, linhasCor: r.linhasCor, linhasK: null }) : p;
},
exportarDxfComImagens: function (o) { var p = this; return this._comRasters(o, function (q) { return p.exportarDxf(q); }); },
exportarCadComImagens: function (o) { var p = this; return this._comRasters(o, function (q) { return p.exportarCad(q); }); },
exportarDwgComImagens: function (o) { var p = this; return this._comRasters(o, function (q) { return p.exportarDwg(q); }); },
exportarDxf: function (o) {
var p = a.BimDxf; if (!p) { f("O módulo de DXF não carregou.", "erro"); return null; }
var q = this.G(), r = q && q._bimVxEst(); o = o || (r && r.ativa);
try {
if (this.ehFolha(o)) {
var s = this.achar(o); if (!s) return null;
if (/^(hid|met)svg:/.test(s.folha.imagemInteira || "")) return this.exportarCad(o);
var t = {}, u = this;
s.folha.blocos.forEach(function (C) { if (C.tipo === "viewport") { var D = u.vpCad(C); if (D) t[u.chaveVp(C)] = D; } });
var v = null; try { v = a.Empresa && a.Empresa.logo ? a.Empresa.logo() : null; } catch (C) {}
var w = this._optsRaster ? this._optsRaster(s.pr) : {}, x = p.daFolha(s.pr, s.folha, s.geo, t, { projeto: this.projeto(), empresa: this.empresaDados(), logo: !!v, rasters: w.rasters, logoRasters: w.logoRasters });
var y = b().nomeArquivo(s.pr, s.folha, this.projeto(), "dxf");
this._baixar(y, p.escrever(x));
f("DXF da folha: " + y + " (" + x.ordem.length + " camadas, papel " + s.geo.papel.w + " × " + s.geo.papel.h + " mm)." + (x.avisos.length ? " " + x.avisos.join("; ") + "." : ""), x.avisos.length ? "aviso" : "ok");
return { nome: y, camadas: x.ordem.slice() };
}
if (e() && e().ehVista2d(o)) {
var z = this.desenho(o, true); if (!z) { f("Não consegui desenhar a vista.", "erro"); return null; }
var A = p.daVista(this._emLinhas(o, z.dados), z.estilo, { titulo: z.nome });
var B = String(z.nome).replace(/[\\\/:*?"<>|]+/g, "-") + " - 1-" + z.escala + ".dxf";
this._baixar(B, p.escrever(A));
f("DXF da vista: " + B + " (1:1 em metros, " + A.ordem.length + " camadas por categoria, cotas medem de novo no AutoCAD).", "ok");
return { nome: B, camadas: A.ordem.slice() };
}
} catch (C) { f("Não consegui gerar o DXF: " + (C && C.message || C), "erro"); return null; }
f("Abra uma folha, uma planta ou um corte para exportar em DXF.", "aviso");
return null;
},
_svgDaFolhaHidro: function (o) {
var p = (this._imagensExternas || {})[o.imagemInteira]; if (!p) return "";
var q = ""; try { q = decodeURIComponent(String(p).replace(/^data:image\/svg\+xml;charset=utf-8,/, "")); } catch (s) { return ""; }
var r = a.FolhaPdf; return q && r && r.comBlocos ? r.comBlocos(q, o.blocos, { projeto: this.projeto() }) : q;
},
cadDoRegistro: function (o, p) {
p = p || {}; var q = a.BimCad; if (!q) { f("O módulo de CAD único não carregou.", "erro"); return null; }
var r = this.achar(o || (this.G() && this.G()._bimVxEst && this.G()._bimVxEst().ativa)); if (!r) { f("Abra uma folha para exportar o arquivo CAD.", "aviso"); return null; }
var s = r.pr, t = this, u = String(s.nome || "Folhas").replace(/[\\\/:*?"<>|]+/g, "-").replace(/\s+/g, " ").trim() || "Folhas";
var v = function (M) { return /^hidsvg:/.test(M.imagemInteira || ""); };
var w = function (M) { return /^metsvg:/.test(M.imagemInteira || ""); };
var x = j(s.folhas).filter(v), y = j(s.folhas).filter(w), z = j(s.folhas).filter(function (M) { return !v(M) && !w(M); }), A = [];
var B = function (M) { return { dxf: u + M + ".dxf", dwg: u + M + ".dwg", base: u + M }; };
var C = (x.length > 0 ? 1 : 0) + (y.length > 0 ? 1 : 0) + (z.length > 0 ? 1 : 0) > 1;
try {
if (x.length) {
var D = x.map(function (M) {
var N = /^(\S+) - ([\s\S]*)$/.exec(M.conteudo || ""), O = t._svgDaFolhaHidro(M);
return O ? { numero: N ? N[1] : (M.numero || "F" + M.n), titulo: N ? N[2] : (M.conteudo || ""), escala: M.escala || "", formato: k(s, M), svg: O } : null;
}).filter(function (M) { return !!M; });
if (!D.length) f("As folhas do hidro desta sessão não estão em memória: use Gerar pranchas de novo e exporte em seguida.", "aviso");
else { var E = B(C ? " - hidro" : ""); A.push({ o: q.paraCad({ ok: true, folhas: D }, { disciplina: "hidrossanitario", dxfNome: E.dxf, dwgNome: E.dwg }), base: E.base, rotulo: "hidrossanitário",
partes: a.BimCadUI ? a.BimCadUI.partesHidro({ folhas: D }) : null }); }
}
if (y.length) {
var F = y.map(function (M) {
var N = /^(\S+) - ([\s\S]*)$/.exec(M.conteudo || ""), O = t._svgDaFolhaHidro(M);
return O ? { numero: N ? N[1] : (M.numero || "F" + M.n), titulo: N ? N[2] : (M.conteudo || ""), escala: M.escala || "", formato: k(s, M), svg: O } : null;
}).filter(function (M) { return !!M; });
if (!F.length) f("As pranchas da Metálica desta sessão não estão em memória: use Calcular › Pranchas de novo e exporte em seguida.", "aviso");
else { var G = B(C ? " - metalica" : ""); A.push({ o: q.paraCad({ ok: true, folhas: F }, { disciplina: "estrutural", dxfNome: G.dxf, dwgNome: G.dwg }), base: G.base, rotulo: "estrutura metálica", partes: null }); }
}
if (z.length) {
var H = null; try { H = a.Empresa && a.Empresa.logo ? a.Empresa.logo() : null; } catch (M) {}
var I = z.map(function (M) {
var N = {}; j(M.blocos).forEach(function (O) { if (O.tipo === "viewport") { var P = t.vpCad(O); if (P) N[t.chaveVp(O)] = P; } });
return { folha: M, vps: N, nome: b().numeroFolha(s, M), geo: b().geometriaDe(s, M) };
});
var J = t._optsRaster ? t._optsRaster(s) : {}, K = B(C ? " - folhas" : ""), L = function (M, N, O) { return q.paraCadFolhas({ pr: s, geo: r.geo, projeto: t.projeto(), empresa: t.empresaDados(), logo: !!H, rasters: J.rasters, logoRasters: J.logoRasters, folhas: M }, { disciplina: p.disciplina || "geral", dxfNome: N, dwgNome: O }); };
A.push({ o: L(I, K.dxf, K.dwg), base: K.base, rotulo: "folhas do BIM", partes: function (M, N, O) { return L(I.slice(M, N), O + ".dxf", O + ".dwg"); } });
}
} catch (M) { f("Não consegui montar o arquivo CAD: " + (M && M.message || M), "erro"); return null; }
if (!A.length) return null;
return { saidas: A, o: A[0].o, base: A[0].base, partes: A[0].partes };
},
exportarCad: function (o) {
var p = this.cadDoRegistro(o); if (!p || !p.saidas) return null;
var q = a.BimCadUI; if (!q) { f("O módulo de saída CAD não carregou.", "erro"); return null; }
var r = [], s = 0;
p.saidas.forEach(function (t) { var u = q.baixarCad(t.o, { base: t.base }); if (u) { r.push(u.nome); s += t.o.resumo.layouts.length; } });
return r.length ? { nome: r[0], nomes: r, layouts: s } : null;
},
exportarDwg: function (o) {
var p = a.BimCadUI, q = this;
if (!p) { f("O módulo de saída CAD não carregou.", "erro"); return false; }
var r = this.cadDoRegistro(o); if (!r || !r.saidas) return false;
var s = a.ArqPranchasUI, t = s && s.sondarDwg ? s.sondarDwg() : Promise.resolve({ disponivel: false, motivo: p.DWG_SO_NO_APP });
t.then(function (u) {
if (u.disponivel) { r.saidas.forEach(function (v) { p.baixarDwg(v.o, { base: v.base, partes: v.partes }); }); return; }
a.UI.modal("DWG", '<p style="font-size:13px;line-height:1.5">' + h(u.motivo || p.DWG_SO_NO_APP) + '</p><p class="muted" style="font-size:12px">No AutoCAD: abra o DXF e use Salvar como → DWG. Os layouts, as penas (CTB) e as escalas das viewports vão junto no arquivo CAD único.</p>',
[{ texto: "Arquivo CAD único (DXF)", classe: "primary", onClick: function () { a.UI.fecharModal(); r.saidas.forEach(function (v) { p.baixarCad(v.o, { base: v.base }); }); } }, { texto: "Fechar", onClick: function () { a.UI.fecharModal(); } }]);
});
return true;
},
exportarDwgAntigo: function () {
var o = a.BimDxf, p = o && o.DWG ? o.DWG.motivo : "Use o DXF.";
a.UI.modal("DWG", '<p style="font-size:13px;line-height:1.5">' + h(p) + '</p><p class="muted" style="font-size:12px">No AutoCAD: abra o DXF e use Salvar como → DWG. As camadas, as espessuras e as cotas vão junto.</p>',
[{ texto: "Exportar DXF", classe: "primary", onClick: function () { a.UI.fecharModal(); n.exportarDxfComImagens(); } }, { texto: "Fechar", onClick: function () { a.UI.fecharModal(); } }]);
return false;
},
pdf: function (o) {
var p = this, q = [], r = this.projeto();
j(o).forEach(function (y) { var z = p.achar(y); if (z) q.push(z); });
if (!q.length) { f("Nenhuma folha para imprimir.", "aviso"); return null; }
var s = {}, t = "", u = "";
q.forEach(function (y) {
var z = y.geo.papel, A = "p" + z.w + "x" + z.h;
if (!s[A]) { s[A] = 1; t += "@page " + A + "{size:" + z.w + "mm " + z.h + "mm;margin:0}"; }
var B = p.recursos(y, false); B.projeto = r;
u += '<div style="page:' + A + '">' + c().folha(y.pr, y.folha, B, y.geo) + "</div>";
});
var v = q.length === 1 ? b().nomeArquivo(q[0].pr, q[0].folha, r, "pdf") : b().nomeArquivoLote(q[0].pr, q.map(function (y) { return y.folha; }), "pdf");
v = v.replace(/\.pdf$/, "");
var w = '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + h(v) + "</title><style>" + t +
"html,body{margin:0;padding:0;background:#fff}.folha{page-break-after:always;break-after:page}div:last-child>.folha{page-break-after:auto;break-after:auto}" +
"@media screen{body{background:#666}.folha{margin:10px auto;box-shadow:0 2px 12px rgba(0,0,0,.4)}}</style></head><body>" + u + "</body></html>";
this._ultimoArquivo = { nome: v + ".pdf", texto: w, tamanho: w.length };
if (a.TesteModulo && TesteModulo.marcarHtml) { w = TesteModulo.marcarHtml(w, ""); if (w == null) return null; }
var x = a.open("", "_blank");
if (!x) { f("O navegador bloqueou a janela do PDF. Permita pop-ups para o OrçaPRO.", "erro"); return null; }
x.document.open(); x.document.write(w); x.document.close();
setTimeout(function () { try { x.focus(); x.print(); } catch (y) {} }, 700);
return { titulo: v, folhas: q.length };
},
pdfVetorial: function (o) {
var p = this;
return this._prepararVisualFolhas(o).then(function () { return p._prepararMapaFolhas(o); }).then(function () { return p._pdfVetorialPronto(o); }, function () { return p._pdfVetorialPronto(o); });
},
_prepararMapaFolhas: function (o) {
var p = this, q = a.InfMapaPlantaUI, r = [];
if (!q || !q.prepararFolha) return Promise.resolve([]);
j(o).forEach(function (s) {
var t = p.achar(s); if (!t || !t.folha) return;
j(t.folha.blocos).forEach(function (u) {
if (!u || (u.tipo !== "viewport" && u.tipo !== "vista") || !u.vistaId) return;
try {
if (!q.usarNaFolha(u.vistaId)) return;
var v = p.desenhoVp(u); if (!v || !v.vb) return;
r.push(q.prepararFolha(u.vistaId, v.vb, v.escala).then(function (w) { if (w && w.ok && !w.cache) p._esquecerDesenhos(u.vistaId); else if (w && w.cache && !/data-inf-mapa-fundo/.test(v.svg || "")) p._esquecerDesenhos(u.vistaId); return w; }, function () { return null; }));
} catch (w) { }
});
});
return Promise.all(r);
},
_pdfVetorialPronto: function (o) {
var p = this, q = [], r = this.projeto(), s = a.FolhaPdf;
if (!s) { f("O módulo de PDF não carregou.", "erro"); return Promise.resolve(null); }
j(o).forEach(function (B) { var C = p.achar(B); if (C) q.push(C); });
if (!q.length) { f("Nenhuma folha para gerar o PDF.", "aviso"); return Promise.resolve(null); }
var t = q.length === 1 ? b().nomeArquivo(q[0].pr, q[0].folha, r, "pdf") : b().nomeArquivoLote(q[0].pr, q.map(function (B) { return B.folha; }), "pdf");
var u = a.HidPranchasEditUI;
if (u && u.pdfVetorial && q.every(function (B) { return /^hidsvg:/.test(B.folha.imagemInteira || ""); })) {
var v = null; try { v = u.pdfVetorial(p, q, t); } catch (B) { v = null; }
if (v && v.bytes) {
var w = v.bytes;
if (a.TesteModulo && TesteModulo.marcarArquivo) { var x = TesteModulo.marcarArquivo(t, w, "application/pdf", ""); if (!x) return Promise.resolve(null); t = x.nome; w = x.dados; }
p._ultimoArquivo = { nome: t, bytes: w, tamanho: w.length, vetorial: true, paginas: v.paginas, imagens: 0 };
try { var y = URL.createObjectURL(new Blob([w], { type: "application/pdf" })), z = document.createElement("a"); z.href = y; z.download = t; document.body.appendChild(z); z.click(); z.remove(); setTimeout(function () { URL.revokeObjectURL(y); }, 60000); } catch (B) {}
f("PDF vetorial: " + t + " (" + v.paginas + " folha" + (v.paginas > 1 ? "s" : "") + ", " + Math.round(w.length / 1024) + " KB) — igual à tela, com o seu ajuste.", "ok");
return Promise.resolve({ nome: t, tamanho: w.length, paginas: v.paginas, avisos: [] });
}
}
var A = q.map(function (B) { var C = p.recursos(B, false); C.projeto = r; return { pr: B.pr, folha: B.folha, rec: C, geo: B.geo }; });
g("Gerando o PDF vetorial…");
return Promise.all([Promise.resolve(p._garantir3d(q)), p._garantirImagens(q)]).then(function () {
A.forEach(function (D, E) { var F = p.recursos(q[E], false); F.projeto = r; D.rec = F; });
var B = b().pdfCamadasDe(q[0].pr);
var C = null;
return Promise.resolve(B.ativo === false ? null : p._interativoCompleto(q, r)).then(function (D) { C = D; return s.gerar(A, { P: c(), titulo: t.replace(/\.pdf$/, ""), camadas: B.ativo === false ? null : B, interativo: B.ativo === false ? null : C }); });
}).then(function (B) {
var C = B.bytes;
if (a.TesteModulo && TesteModulo.marcarArquivo) { var D = TesteModulo.marcarArquivo(t, C, "application/pdf", ""); if (!D) return null; t = D.nome; C = D.dados; }
p._ultimoArquivo = { nome: t, bytes: C, tamanho: C.length, vetorial: true, paginas: B.paginas, imagens: B.imagens };
try {
var E = URL.createObjectURL(new Blob([C], { type: "application/pdf" })), F = document.createElement("a");
F.href = E; F.download = t; document.body.appendChild(F); F.click(); F.remove();
setTimeout(function () { URL.revokeObjectURL(E); }, 60000);
} catch (H) {}
var G = C.length / 1048576;
f("PDF vetorial: " + t + " (" + B.paginas + " folha" + (B.paginas > 1 ? "s" : "") + ", " + (G >= 1 ? G.toFixed(1) + " MB" : Math.round(C.length / 1024) + " KB") + ")." + (G > 30 ? " Arquivo grande: reduza as vistas 3D da folha." : ""), G > 30 ? "aviso" : "ok");
j(B.avisos).slice(0, 4).forEach(function (H) { f("PDF interativo: " + H, "aviso"); });
try { p._guardarSnapsRev(B.snapshots, q, r); } catch (H) {}
return { nome: t, tamanho: C.length, paginas: B.paginas, avisos: j(B.avisos) };
})["catch"](function (B) { f("Não consegui gerar o PDF: " + (B && B.message || B), "erro"); return null; });
},
_garantir3d: function (o) { return this.garantir3d(o); },
_interativoOpc: function (o, p) {
var q = this, r = a.PdfInterativo, s = r && r.adaptadorApp ? r.adaptadorApp(a) : {};
var t = r.criarRevisao(b(), p, q._revSnaps);
return { ativo: true, indice: true, ambiente: s.ambiente, peca: s.peca, etapaDe: s.etapaDe, revisao: t, detalheArmacao: function (u) { try { return a.ConcUI && a.ConcUI.detalheArmacaoSvg ? a.ConcUI.detalheArmacaoSvg(u) : null; } catch (v) { return null; } }, qr: function (u) { return q._qrModulos(u); } };
},
_revSnaps: {},
_carregarSnapsRev: function (o) {
var p = this, q = this.obraKey(), r = [], s = this._revSnaps; Object.keys(s).forEach(function (t) { delete s[t]; });
if (!a.Idb) return Promise.resolve();
o.forEach(function (t) { j(t.folha.blocos).forEach(function (u, v) {
if (u.tipo !== "viewport") return;
var w = t.pr.id + "|" + t.folha.id + "|" + u.vistaId + "#" + v;
r.push(Promise.resolve(a.Idb.get("folharev:" + q + ":" + w)).then(function (x) { if (x && x.mapa) s[w] = x; })["catch"](function () {}));
}); });
return Promise.all(r);
},
_guardarSnapsRev: function (o, p, q) {
var r = this, s = this.obraKey(), t = a.PdfInterativo; if (!a.Idb || !t) return;
t.guardaveis(o, p, q, b(), this._revSnaps).forEach(function (u) { try { Promise.resolve(a.Idb.set("folharev:" + s + ":" + u.chave, u.snap))["catch"](function () {}); } catch (v) {} });
},
_qrModulos: function (o) {
var p = a.qrcode; if (!p) return null;
try { var q = p(0, "M"); q.addData(String(o)); q.make(); return { n: q.getModuleCount(), escuro: function (r, s) { return q.isDark(r, s); } }; } catch (r) { return null; }
},
_interativoCompleto: function (o, p) {
var q = this, r = this._interativoOpc(o, p);
return Promise.all([this._portalPublicado(), this._anexosPdf(), this._carregarSnapsRev(o)]).then(function (s) {
r.portal = s[0]; r.anexos = s[1];
return s[0] ? q._imagemCapa3d() : null;
}).then(function (s) { if (s) r.imagem3d = s; return r; })["catch"](function () { return r; });
},
_imagemCapa3d: function () {
var o = this, p = a.BIM; if (!p || !p.desenharQuadroEm || !this.capturar3d) return Promise.resolve(null);
var q = new Promise(function (s) { setTimeout(function () { s(null); }, 10000); });
var r = Promise.resolve(this.capturar3d("atual", 85, 55)).then(function (s) { return s && /^data:image\//.test(String(s.uri || "")) ? { uri: s.uri } : null; })["catch"](function () { return null; });
return Promise.race([r, q]);
},
anexosPdfExtras: [],
_portalPublicado: function () { var o = a.PdfInterativo; return o ? o.adaptadorApp(a).portal(this.G(), 6000) : Promise.resolve(null); },
_anexosPdf: function () { var o = a.PdfInterativo; return o ? o.adaptadorApp(a).anexos(this.anexosPdfExtras) : Promise.resolve([]); },
pdfCamadasCfg: function (o) { var p = this.achar(o); return b().pdfCamadasDe(p ? p.pr : null); },
mudarPdfCamadas: function (o, p) {
var q = this.achar(o); if (!q) return false;
var r = b().normalizar(q.reg); delete r.pdfCamadas;
var s = b().pdfCamadasNorm(p); if (s) r.pdfCamadas = s;
r.id = q.reg.id; r.obraId = q.reg.obraId; r.criadoEm = q.reg.criadoEm;
if (!this.salvarRegistro(r)) return false;
this._pintarProps();
g(s && s.ativo === false ? "PDF comum (sem camadas)." : "PDF interativo: camadas " + (s ? "configuradas" : "no padrão (todas, ligadas)") + ".");
return true;
},
dialogoPdfCamadas: function (o) {
var p = this, q = this.pdfCamadasCfg(o), r = (a.FolhaPdf && a.FolhaPdf.CAMADAS) || [];
var s = r.map(function (u) {
return '<tr><td>' + h(u.nome) + '</td><td style="text-align:center"><input type="checkbox" data-pc-inc="' + u.id + '"' + (q.incluir[u.id] === false ? "" : " checked") + '></td>' +
'<td style="text-align:center"><input type="checkbox" data-pc-on="' + u.id + '"' + (q.desligadas.indexOf(u.id) >= 0 ? "" : " checked") + "></td></tr>";
}).join("");
var t = q.variantes || {};
a.UI.modal("PDF interativo (camadas)",
'<label style="display:block;margin:0 0 8px"><input type="checkbox" id="pc-ativo"' + (q.ativo === false ? "" : " checked") + '> <b>PDF interativo</b> (cada parte do desenho vira uma camada liga/desliga no leitor de PDF)</label>' +
'<table class="tbl" style="width:100%"><thead><tr><th>Camada</th><th>Incluir</th><th>Começa ligada</th></tr></thead><tbody>' + s + "</tbody></table>" +
'<p class="muted" style="font-size:12px;margin:8px 0 4px">Ao abrir (as duas variantes vão desenhadas; no leitor liga-se uma ou outra):</p>' +
'<label style="display:block;font-size:12.5px">Cotas: <select id="pc-cotas"><option value="">coloridas (como na tela)</option><option value="preta"' + (t.cotas === "preta" ? " selected" : "") + '>pretas</option></select></label>' +
'<label style="display:block;font-size:12.5px;margin-top:4px">Parede: <select id="pc-parede"><option value="">o preenchimento da vista</option>' +
[["parede-hachura", "hachura 45°"], ["parede-cinza", "cinza"], ["parede-branco", "branco"]].map(function (u) { return '<option value="' + u[0] + '"' + (t.parede === u[0] ? " selected" : "") + ">" + u[1] + "</option>"; }).join("") + "</select></label>",
[{ texto: "Salvar", classe: "primary", onClick: function () {
var u = function (y) { return [].slice.call(document.querySelectorAll(y)); }, v = { ativo: !!(document.getElementById("pc-ativo") || {}).checked, incluir: {}, desligadas: [], variantes: {} };
u("[data-pc-inc]").forEach(function (y) { if (!y.checked) v.incluir[y.getAttribute("data-pc-inc")] = false; });
u("[data-pc-on]").forEach(function (y) { if (!y.checked) v.desligadas.push(y.getAttribute("data-pc-on")); });
var w = (document.getElementById("pc-cotas") || {}).value, x = (document.getElementById("pc-parede") || {}).value; if (w) v.variantes.cotas = w; if (x) v.variantes.parede = x;
a.UI.fecharModal(); p.mudarPdfCamadas(o, v);
} }, { texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]);
},
_folhaAtiva: function () { var o = this.G(), p = o && o._bimVxEst && o._bimVxEst(); return p && this.ehFolha(p.ativa) ? p.ativa : null; },
plotarAtiva: function () { var o = this._folhaAtiva(); return o ? this.pdf([o]) : this.pdfLote("plotar"); },
pdfAtiva: function () { var o = this._folhaAtiva(); return o ? this.pdfVetorial([o]) : this.pdfLote(); },
pdfLote: function (o) {
var p = o === "plotar";
var q = this, r = this.registros().filter(function (u) { return u.origem === "folhas" || j(u.folhas).some(function (v) { return j(v.blocos).some(function (w) { return w.tipo === "viewport"; }); }); });
var s = [];
r.forEach(function (u) { var v = b().normalizar(u); v.folhas.forEach(function (w) { s.push({ id: q.idFolha(u.id, w.id), rot: q.nomeFolha(v, w), arq: b().nomeArquivo(v, w, q.projeto(), "pdf") }); }); });
if (!s.length) { f("Nenhuma folha ainda: Folhas › Folha.", "aviso"); return null; }
var t = this.pdfCamadasCfg(s[0].id);
a.UI.modal(p ? "Plotar folhas" : "PDF em lote", '<p class="muted" style="font-size:12px;margin:0 0 6px">' + (p ? "As folhas marcadas vão para a janela de impressão, cada uma no tamanho do papel dela: escolha a impressora ou o plotter ali." : "As folhas marcadas saem num documento só, cada uma no tamanho do papel dela. Nome automático: número - nome - revisão.") + '</p>' +
(p ? "" : '<label style="display:block;font-size:12.5px;padding:2px 0 6px"><input type="checkbox" data-pv-camadas="1"' + (t.ativo === false ? "" : " checked") + '> <b>PDF interativo (camadas)</b> — cotas, parede, níveis… liga/desliga no leitor <button type="button" data-pv-camadas-esc="1" style="margin-left:6px">Escolher camadas…</button></label>') +
s.map(function (u) { return '<label style="display:block;font-size:12.5px;padding:2px 0"><input type="checkbox" checked data-pv-lote="' + h(u.id) + '"> ' + h(u.rot) + ' <span class="muted">(' + h(u.arq) + ")</span></label>"; }).join(""),
[{ texto: p ? "Plotar" : "Gerar PDF", classe: "primary", onClick: function () {
var u = [].slice.call(document.querySelectorAll("[data-pv-lote]")).filter(function (x) { return x.checked; }).map(function (x) { return x.getAttribute("data-pv-lote"); });
if (p) { a.UI.fecharModal(); q.pdf(u); return; }
var v = document.querySelector("[data-pv-camadas]"), w = i(q.pdfCamadasCfg(s[0].id));
if (v && (v.checked !== (w.ativo !== false))) { w.ativo = !!v.checked; q.mudarPdfCamadas(s[0].id, w); }
a.UI.fecharModal(); q.pdfVetorial(u);
} }, { texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]);
setTimeout(function () { var u = document.querySelector("[data-pv-camadas-esc]"); if (u) u.addEventListener("click", function () { a.UI.fecharModal(); q.dialogoPdfCamadas(s[0].id); }); }, 0);
return s;
},
escolherVista: function () {
var o = this, p = this.G(), q = p && p._bimVxEst(), r = q && q.ativa;
if (!this.ehFolha(r)) { f("Abra uma folha primeiro (Navegador › Folhas ou Folhas › Folha).", "aviso"); return; }
var s = this.vistas2d().concat(this.vistasDetalhe(), this.vistasExtras()); if (!s.length) { f("Nenhuma planta ou corte ainda.", "aviso"); return; }
a.UI.modal("Posicionar vista", s.map(function (t) { return '<label style="display:block;font-size:12.5px;padding:3px 0"><input type="radio" name="pv-vs" value="' + h(t.id) + '"> ' + h(t.nome) + (t.escala ? " · 1:" + h(t.escala) : " · " + h(t.tipo)) + "</label>"; }).join(""),
[{ texto: "Posicionar", classe: "primary", onClick: function () { var t = document.querySelector('input[name="pv-vs"]:checked'); a.UI.fecharModal(); if (t) o.posicionar(r, t.value); } },
{ texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]);
},
DISCIPLINAS_INST: ["hidraulica", "eletrica", "mecanica"],
filtrarDisciplina: function (o, p) {
var q = String(p || "").toLowerCase();
if (!q || q === "todas") return j(o);
return j(o).filter(function (r) { return String((r && r.disciplina) || "arquitetura").toLowerCase() === q; });
},
semInstalacao: function (o) {
return String(o == null ? "" : o)
.replace(/<path[^>]*data-cat="[^"]*\|(?:inst|fundo):[^"]*"[^>]*\/>/g, "")
.replace(/<image[^>]*data-d2-inst-img="[^"]*"[^>]*\/>/g, "");
},
_esquecerDesenhos: function (o) {
var p = this; o = String(o);
Object.keys(this._desenhos).forEach(function (q) { if (q === o || q.indexOf(o + "@") === 0 || q.indexOf(o + "#") === 0) delete p._desenhos[q]; });
},
LOUCA_ARQ: /^OST_Plumbing(Fixtures|Equipment)\|(?:fundo:|inst:contorno)/,
_ehInstLinha: function (o, p) {
var q = o.linhasUd || [], r = o.linhasIfc || [], s = o.linhasK || [];
return !!((q[p] && q[p].inst) || /^IFC(PIPE|FLOW|DUCT|CABLE|VALVE)/.test(String(r[p] || "")) || /\|(?:inst|fundo):/.test(String(s[p] || "")));
},
_ehInstCorte: function (o) { return !!(o && (o.inst || /\|(?:inst|fundo):/.test(String(o.k || "")))); },
semSeparador: function (o, p) {
var q = (a.Desenho2D && Desenho2D.ESTILOS_VISTA || {})[p && p.estiloVista], r = o && o.ambientes; if (!q || !q.etq || !r || !j(r.separadores).length) return o;
var s = {}; Object.keys(r).forEach(function (t) { s[t] = r[t]; }); s.separadores = []; o.ambientes = s; return o;
},
semTuboDados: function (o, p) {
var q = this, r = function (v) { return !!p && q.LOUCA_ARQ.test(String(v || "")); }, s = {}; Object.keys(o || {}).forEach(function (v) { s[v] = o[v]; });
var t = j(o && o.linhas), u = [];
t.forEach(function (v, w) { if (!q._ehInstLinha(o, w) || r((o.linhasK || [])[w])) u.push(w); });
["linhas", "linhasK", "linhasUd", "linhasIfc"].forEach(function (v) { if (Array.isArray(o[v]) && o[v].length === t.length) s[v] = u.map(function (w) { return o[v][w]; }); });
if (Array.isArray(o.cortes)) s.cortes = o.cortes.filter(function (v) { return !q._ehInstCorte(v) || r(v.k); });
if (s.inst) s.inst = null;
return s;
},
semInstalacao: function (o, p) {
var q = p ? this.LOUCA_ARQ : null;
return String(o == null ? "" : o)
.replace(/<path[^>]*data-cat="([^"]*\|(?:inst|fundo):[^"]*)"[^>]*\/>/g, function (r, s) { return q && q.test(s) ? r : ""; })
.replace(/<image[^>]*data-d2-inst-img="[^"]*"[^>]*\/>/g, "");
},
penasArq: function (o, p) {
var q = a.ArqEstilo; p = p || (q && q.PENAS_ARQ); if (!p || !q || !q.hex) return String(o == null ? "" : o);
return String(o == null ? "" : o).replace(/<path\b[^>]*data-cat="([^"]*)"[^>]*>/g, function (r, s) {
var t = s.split("|")[0], u = (/class="([^"]*)"/.exec(r) || ["", ""])[1], v = null, w = null;
if (t === "OST_Ceilings") { v = p.forro.mm; w = q.hex(p.forro.cor); }
else if (t === "OST_Walls" && /d2-corte/.test(u)) v = p.parede_cortada.mm;
else if (/d2-vista/.test(u)) v = p.vista.mm;
if (v == null) return r;
r = /data-mm="[^"]*"/.test(r) ? r.replace(/data-mm="[^"]*"/, 'data-mm="' + v + '"') : r.replace(/<path\b/, '<path data-mm="' + v + '"');
if (w) r = /style="stroke:[^";]*/.test(r) ? r.replace(/style="stroke:[^";]*/, 'style="stroke:' + w) : r;
return r;
});
},
CINZAS_TELA: /^#(?:7d838a|8d918e|858b90|9aa0a6|7f8c80|2f3338|3d4248|4a4f55|5f656c|6b7178)$/i,
PAREDE_TELA: { rotulo: "Como na tela", alv: "#ffffff", risco: null, conc: "#9a9a9a", alvMt: "#ffffff", concMt: "#d9d9d9" },
comoNaTela: function () { try { return !!(a.BimAparencia && a.BimAparencia.ligada && a.BimAparencia.ligada()); } catch (o) { return false; } },
_conferirTela: function () {
var o = this.comoNaTela(), p = this._imagensExternas; if (this._desenhosTela === o) return o;
if (this._desenhosTela !== undefined) { this._desenhos = {}; if (p) Object.keys(p).forEach(function (q) { if (/^arqsvg:/.test(q)) delete p[q]; }); }
this._desenhosTela = o; return o;
},
paredeDaTela: function (o) { var p = d(); if (o && o.parede === "cinza" && p && p.PAREDES_FOLHA) { p.PAREDES_FOLHA["tela:branca"] = this.PAREDE_TELA; o.parede = "tela:branca"; } return o; },
linhasDaTela: function (o) {
var p = this.CINZAS_TELA, q = o && o.estilos, r = {}, s = {}; if (!q) return o;
Object.keys(q).forEach(function (t) {
var u = q[t]; r[t] = u; if (!u || u.meioTom || !p.test(String(u.cor || ""))) return;
var v = {}; Object.keys(u).forEach(function (w) { v[w] = u[w]; }); v.cor = "#000000"; r[t] = v;
});
Object.keys(o).forEach(function (t) { s[t] = o[t]; }); s.estilos = r; return s;
},
projecaoDaTela: function (o) { return String(o == null ? "" : o).replace(/var\(--d2-t-piso,#6b7178\)/g, "var(--d2-tinta,#111111)").replace(/class="d2-acima d2-acima-cz"/g, 'class="d2-acima"'); },
_semFita: function (o, p, q) {
var r = a.BimModeloVista, s = true, t = this, u = o && o.estilos, v = {}, w = false; if (!u) return o;
try { s = !r || !r.disciplinaDaFolha || !!r.disciplinaDaFolha(p); } catch (y) { s = true; }
Object.keys(u).forEach(function (y) {
var z = u[y], A = null, B = q && t.LOUCA_ARQ.test(y); v[y] = z;
if (z && ((!s && z.meioTom && /\|dfundo/.test(y)) || (B && z.meioTom))) { A = {}; Object.keys(z).forEach(function (C) { A[C] = z[C]; }); A.meioTom = false; }
if (z && !s && z.visivel === false && /\|doculto/.test(y)) { A = A || Object.keys(z).reduce(function (C, D) { C[D] = z[D]; return C; }, {}); A.visivel = true; }
if (A) { v[y] = A; w = true; }
});
if (!w) return o;
var x = {}; Object.keys(o).forEach(function (y) { x[y] = o[y]; }); x.estilos = v; return x;
},
discSemTubo: function (o) { var p = String(o || "").toLowerCase(); return p === "arquitetura" || p === "estrutural"; },
disciplinaDe: function (o) {
var p = a.BimModeloVista, q = "arquitetura";
try { var r = p && p.ativo && p.ativo() && /^d2v-/.test(String(o)) ? p.estado().vistas[o] : null; if (r) return String(p.efetivo(r, p.estado()).disciplina || q); } catch (s) {}
try { if (p && p.ativo && p.ativo() && p.itensVistas) p.itensVistas().forEach(function (s) { if (String(s.id) === String(o) && s.disciplina) q = String(s.disciplina); }); } catch (s) {}
return q;
},
vistasParaGerar: function (o, p) {
var q = this._vistasParaGerar0(p);
return this.filtrarDisciplina(q, o);
},
_vistasParaGerar0: function (o) {
var p = e(), q = a.BimModeloVista, r = []; if (!p) return [];
try { var s = this.G(); if (s && s._d2Config) s._d2Config(); } catch (v) {}
try { if (q && q.ativo && q.ativo() && q.itensVistas) r = q.itensVistas(); } catch (v) { r = []; }
if (!r.length) r = this.vistas2d().map(function (v) { return { id: v.id, tipo: v.tipo === "Corte" ? "corte" : "planta", nome: v.nome, disciplina: "arquitetura" }; });
var t = {}; try { p.niveis().forEach(function (v, w) { t[v.nome] = w; }); } catch (v) {}
var u = { planta: "planta", forro: "planta", estrutural: "planta", corte: "corte", elevacao: "elevacao" };
return r.filter(function (v) { return u[v.tipo] && (!v.auto || !!(o && o[v.id])); }).map(function (v) {
return { id: v.id, nome: v.nome, tipo: u[v.tipo], tipoVista: v.tipo, disciplina: v.disciplina || "arquitetura", nivel: v.nivel || "", ordem: t[v.nivel] != null ? t[v.nivel] : 0 };
});
},
escalaPadrao: function (o) {
var p = a.PadraoDet, q = null;
try { q = p ? p.ler(this.empresa()).escalas : null; } catch (s) { q = null; }
var r = parseInt(String((q && (o === "planta" ? q.planta_forma : q.corte_forma)) || "1:50").split(":")[1], 10);
return r > 0 ? r : 50;
},
escalaTravada: function (o) {
var p = a.BimModeloVista; if (!p || !p.ativo || !p.ativo()) return false;
try { var q = p.estado().vistas[o]; if (!q) return false; var r = p.efetivo(q, p.estado()); return !!(r.travados && r.travados.escala); } catch (s) { return false; }
},
travaSolta: function (o) {
var p = a.BimModeloVista; if (!p || !p.ativo || !p.ativo()) return false;
try { var q = p.estado(), r = q.vistas[o], s = r && r.modeloId ? p.modelo(q, r.modeloId) : null; return !!(s && s.ra); } catch (t) { return false; }
},
soltarEscala: function (o) {
var p = a.BimModeloVista; if (!p || !this.travaSolta(o)) return false;
try { var q = p.estado(), r = q.vistas[o], s = p.modelo(q, r.modeloId); p.aplicarModelo(r, s); p.vincularModelo(r, null); p.gravar(); return true; } catch (t) { return false; }
},
definirEscala: function (o, p) {
var q = e(), r = a.BimModeloVista; if (!q || this.escalaTravada(o)) return false;
try {
if (q._estiloGravar) q._estiloGravar(o); else q.estilo(o);
q.estado().estilos[o].escala = p;
if (r && r.ativo && r.ativo()) { var s = r.vistaObj(o, q.def(o)); if (s) s.escala = p; }
q._gravar();
} catch (t) { return false; }
this._esquecerDesenhos(o);
try { if (q._cache[o]) q.redesenhar(o, false); } catch (t) {}
return true;
},
gerar: function (o) {
o = o || {};
var p = !!(o.pranchaViva && b() && c() && b().colocarViewport && b().gerarJogo && a.PranchaVivaModulo && a.PranchaVivaModulo.liberado());
if (!this.ativo() && !p) return null;
var q = this, r = b(), s = e(), t = this.G();
var u = o.vistas ? o.vistas.map(String) : null, v = null;
if (Array.isArray(o.incluirAuto) && o.incluirAuto.length) { v = {}; o.incluirAuto.forEach(function (X) { v[String(X)] = 1; }); }
var w = this.vistasParaGerar(o.disciplina, v);
var x = u ? u.filter(function (X) { return /^d3:/.test(X); }) : [];
if (u) {
u = u.filter(function (X) { return !/^d3:/.test(X); });
if (!u.length && x.length) { var y = this.gerar3d(x, o.formato); return { ok: true, so3d: true, criadas: 0, atualizadas: 0, puladas: [], v3d: y }; }
}
var z = w.filter(function (X) { return !u || u.indexOf(X.id) >= 0; });
var A = this.discSemTubo(o.disciplina) ? String(o.disciplina).toLowerCase() : "";
var B = !A && !!(a.BimGrafico && a.BimGrafico.ativo()) && z.some(function (X) { return q.DISCIPLINAS_INST.indexOf(q.disciplinaDe(X.id)) >= 0; });
function C(X) {
if (A) return A; if (!B) return "";
var Y = a.BimModeloVista; try { if (Y && Y.disciplinaDaFolha && Y.disciplinaDaFolha(X.id)) return ""; } catch (Z) { return ""; }
return "arquitetura";
}
if (!z.length) { f("Nenhuma vista para pôr em folha: crie as plantas, os cortes ou as elevações (Navegador › Vistas).", "aviso"); return null; }
var D = o.formato === "auto";
var E = this.conjunto(D ? null : o.formato), F = r.FORMATOS[o.formato] ? o.formato : (E.formato || "A1");
if (D && r.normalizar(E).folhas.some(function (X) { return !X.auto; })) D = false;
var G = this.registros().filter(function (X) { return !E.id || String(X.id) !== String(E.id); }), H = [], I = "";
function J(X) {
return z.filter(function (Y) { return !X || X[Y.id]; }).map(function (Y) {
var Z = q.escalaTravada(Y.id), _ = q.desenho(Y.id, true, undefined, C(Y)), $ = X ? X[Y.id] : q.escalaPadrao(Y.tipo);
if (Z) { try { $ = s.estilo(Y.id).escala; } catch (aa) {} }
return { id: Y.id, nome: _ ? _.nome : Y.nome, tipo: Y.tipo, disciplina: Y.disciplina, ordem: Y.ordem, escala: $, fixa: !!X || (Z && !(D && q.travaSolta(Y.id))),
caixa: _ ? { w: _.vb.w, h: _.vb.h } : null };
});
}
var K;
if (D) {
var L = r.gerarJogoAuto({ base: E, vistas: J(null), outras: G, folga: 0.9 });
K = L.resultado; F = L.formato; I = L.aviso;
} else K = r.gerarJogo({ formato: F, base: E, vistas: J(null), outras: G, folga: 0.9 });
Object.keys(K.escalas).forEach(function (X) {
var Y = null; try { Y = s.estilo(X).escala; } catch (Z) {}
if (Y === K.escalas[X]) return;
if (D && q.escalaTravada(X) && q.travaSolta(X) && q.soltarEscala(X)) H.push(X);
q.definirEscala(X, K.escalas[X]);
});
var M = r.gerarJogo({ formato: F, base: E, vistas: J(K.escalas), outras: G, folga: 1 });
M.puladas = K.puladas.concat(M.puladas);
var N = M.prancha; N.id = E.id; N.obraId = E.obraId; N.criadoEm = E.criadoEm;
var O = {}, P = {}; z.forEach(function (X) { O[String(X.id)] = 1; P[String(X.id)] = C(X); });
N.folhas.forEach(function (X) { if (!X.auto) return; (X.blocos || []).forEach(function (Y) { if (Y.tipo !== "viewport" || !O[String(Y.vistaId)]) return; var Z = P[String(Y.vistaId)]; if (Z) Y.semInst = Z; else delete Y.semInst; }); });
if (!N.id) delete N.id;
var Q = this.salvarRegistro(N); if (!Q) return null;
this._repintarTodas(); this._renomearAbas();
var R = N.folhas.filter(function (X) { return !!X.auto; })[0];
if (R && o.abrir !== false) this.abrir(this.idFolha(Q.id, R.id));
var S = {}; z.forEach(function (X) { S[X.id] = X.nome; });
var T = ""; if (D) { var U = {}; Object.keys(K.escalas).forEach(function (X) { U[K.escalas[X]] = 1; }); T = " Escalas: " + Object.keys(U).map(Number).sort(function (X, Y) { return X - Y; }).map(function (X) { return "1:" + X; }).join(", ") + "."; }
var V = "Pranchas geradas em " + F + (D ? " (formato automático)" : "") + ": " + M.criadas + " folha(s) nova(s), " + M.atualizadas + " atualizada(s)" + (M.puladas.length ? "; fora: " + M.puladas.map(function (X) { return X.nome + " (" + X.motivo + ")"; }).join("; ") : "") + "." +
(D ? " " + I + T : "") +
(H.length ? " Escala solta do modelo de vista RA (para caber): " + H.map(function (X) { return (S[X] || X) + " em 1:" + K.escalas[X]; }).join(", ") + "." : "");
f(V, M.puladas.length ? "aviso" : "ok"); g(V);
var W = x.length ? this.gerar3d(x, F) : null;
return { ok: true, id: Q.id, v3d: W, criadas: M.criadas, atualizadas: M.atualizadas, puladas: M.puladas, escalas: K.escalas, folhas: N.folhas.length, conferir: r.conferir(N),
formato: F, automatico: D, aviso: D ? I : "", soltas: H, mensagem: V };
},
vistas3dParaGerar: function () {
return this.vistasExtras().filter(function (o) { return /^d3:/.test(o.id) && o.id !== "d3:atual"; }).map(function (o) { return { id: o.id, nome: o.nome }; });
},
gerar3d: function (o, p) {
var q = this, r = b(), s = this.vistas3dParaGerar().filter(function (B) { return j(o).indexOf(B.id) >= 0; });
if (!s.length) return Promise.resolve({ ok: false, criadas: 0, atualizadas: 0, folhas: [] });
var t = this.conjunto(r.FORMATOS[p] ? p : null), u = r.normalizar(t), v = 0, w = 0, x = {};
s.forEach(function (B) {
var C = "3d:" + B.id, D = u.folhas.filter(function (F) { return F.auto === C; })[0];
if (D) { w++; D.conteudo = "Vista 3D - " + B.nome; }
else {
var E = u.folhas.length + 1;
D = r.normalizar({ folhas: [{ id: "f3d" + Date.now().toString(36) + E, n: E, conteudo: "Vista 3D - " + B.nome, escala: "indicada", auto: C }] }).folhas[0];
u.folhas.push(D); v++;
}
x[B.id] = C;
});
u.id = t.id; u.obraId = t.obraId; u.criadoEm = t.criadoEm; if (!u.id) delete u.id;
var y = this.salvarRegistro(u); if (!y) return Promise.resolve({ ok: false, criadas: 0, atualizadas: 0, folhas: [] });
var z = [], A = Promise.resolve();
s.forEach(function (B) {
var C = r.normalizar(y).folhas.filter(function (F) { return F.auto === x[B.id]; })[0]; if (!C) return;
var D = q.idFolha(y.id, C.id); z.push(D);
var E = j(C.blocos).some(function (F) { return F.tipo === "viewport" && F.vistaId === B.id; });
A = A.then(function () { return E ? q.atualizar3d(D) : q.posicionar3d(D, B.id); });
});
return A.then(function () {
f("Vistas 3D: " + v + " folha(s) nova(s), " + w + " atualizada(s) (a foto da câmera salva).", "ok");
return { ok: true, criadas: v, atualizadas: w, folhas: z };
});
},
temHidro: function () {
var o = a.HidCalcUI; if (!o || !o.pranchas) return false;
try { var p = o.modeloAtual && o.modeloAtual(); var q = p && p.estado && p.estado.instalacoes; return !!(q && j(q.trechos).length); } catch (r) { return false; }
},
pranchasHidro: function () {
var o = a.HidCalcUI; if (!o || !o.pranchas) { f("O módulo hidrossanitário não está carregado.", "erro"); return false; }
if (!(o.estado && o.estado.resultado)) {
var p = o.dimensionar ? o.dimensionar("leitura") : null;
if (!p) { f((o.estado && o.estado.msg && o.estado.msg.t) || "Não consegui dimensionar o hidrossanitário: abra Instalações › Hidro e confira.", "erro"); return false; }
}
var q = o.pranchas();
var r = !q && !!(o.estado && o.estado.portaTrava);
if (!q && !r && o.estado && o.estado.msg) f(o.estado.msg.t, o.estado.msg.k === "erro" ? "erro" : "aviso");
return q;
},
cadDoGerarComImagens: function (o, p, q) {
var r = this, s = function () { return r.cadDoGerar(o, p, q); }, t = null;
try {
var u = this.registros().filter(function (w) { return String(w.id) === String(o); })[0];
if (u && u.folhas && u.folhas.length) { var v = b().normalizar(u).folhas[0]; t = this.achar(this.idFolha(u.id, v.id)); }
} catch (w) { t = null; }
if (!t || !t.pr || !this._prepararRasters) return Promise.resolve(s());
return Promise.resolve(this._prepararRasters(t.pr, t.pr.folhas)).then(s, s);
},
cadDoGerar: function (o, p, q) {
var r = this.registros().filter(function (u) { return String(u.id) === String(o); })[0]; if (!r || !r.folhas || !r.folhas.length) return null;
var s = b().normalizar(r).folhas[0], t = this.cadDoRegistro(this.idFolha(r.id, s.id), { disciplina: q === "todas" ? "geral" : q }); if (!t || !t.o || !a.BimCadUI) return null;
t.saidas.forEach(function (u) {
if (p.cad) a.BimCadUI.baixarCad(u.o, { base: u.base });
if (p.dwg) a.BimCadUI.baixarDwg(u.o, { base: u.base, partes: u.partes });
});
return t;
},
abrirGerar: function () {
if (!this.ativo()) return false;
var o = this, p = this.vistasParaGerar(), q = this.registros().filter(function (y) { return y.origem === "folhas"; })[0], r = (q && q.formato) || "A1";
var s = this.vistas3dParaGerar();
if (!p.length && !s.length) { f("Nenhuma planta, corte ou elevação ainda: abra o modelo da obra e crie as vistas (Navegador › Vistas).", "aviso"); return false; }
var t = { arquitetura: "Arquitetura", estrutural: "Estrutural", hidraulica: "Hidráulica", eletrica: "Elétrica", mecanica: "Mecânica", coordenacao: "Coordenação" };
var u = {}; p.forEach(function (y) { u[y.disciplina] = 1; });
var v = u.arquitetura ? "arquitetura" : (Object.keys(u)[0] || "arquitetura");
var w = { planta: "planta", corte: "corte", elevacao: "elevação" };
var x = '<p class="muted" style="font-size:12px;margin:0 0 8px">Escolha a <b>disciplina</b>: a folha de arquitetura não leva a tubulação do hidro. Uma folha por planta; os cortes e as elevações juntos. Escala do Padrão de detalhamento (1:50) ou a maior que couber; carimbo do escritório; numeração código-nn. Gerar de novo <b>atualiza</b> as mesmas folhas (não duplica) e não mexe nas folhas feitas à mão.</p>' +
'<label style="font-size:12.5px">Formato <select id="pv-ger-formato">' + ["A0", "A1", "A2", "A3", "A4", "auto"].map(function (y) { return '<option value="' + y + '"' + (y === r ? " selected" : "") + ">" + (y === "auto" ? "Automático (o menor onde tudo cabe)" : y) + "</option>"; }).join("") + "</select></label>" +
' <label style="font-size:12.5px;margin-left:12px">Disciplina <select id="pv-ger-disc">' + Object.keys(u).map(function (y) { return '<option value="' + h(y) + '"' + (y === v ? " selected" : "") + ">" + h(t[y] || y) + "</option>"; }).join("") + '<option value="todas">Todas</option></select></label>' +
'<div style="margin-top:8px;max-height:46vh;overflow:auto">' + p.map(function (y) {
return '<label data-pv-disc="' + h(y.disciplina) + '" style="display:' + (y.disciplina === v ? "block" : "none") + ';font-size:12.5px;padding:2px 0"><input type="checkbox"' + (y.disciplina === v ? " checked" : "") + ' data-pv-ger="' + h(y.id) + '"> ' + h(y.nome) + ' <span class="muted">(' + h(t[y.disciplina] || y.disciplina) + " · " + h(w[y.tipo] || y.tipo) + ")</span></label>";
}).join("") + "</div>" +
(s.length ? '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px;margin-top:8px"><legend><b>Vistas 3D salvas</b> <span class="muted">(uma folha para cada; a foto da câmera salva)</span></legend>' + s.map(function (y) { return '<label style="display:block;font-size:12.5px;padding:2px 0"><input type="checkbox" data-pv-ger3d="' + h(y.id) + '"> ' + h(y.nome) + "</label>"; }).join("") + "</fieldset>" : "") +
(a.BimCadUI ? '<fieldset style="border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px;margin-top:8px"><legend><b>Saída CAD</b></legend>' + a.BimCadUI.opcoesHtml("pvg") + "</fieldset>" : "");
if (this.temHidro()) x = '<p style="font-size:12.5px;margin:0 0 8px;padding:6px 8px;border-left:3px solid var(--primary,#0b5)"><b>Projeto hidrossanitário:</b> use <b>Hidrossanitário completo</b> — planta por sistema com diâmetro e declividade, isométrico, cortes das paredes com a altura de cada ponto, detalhes e quadro de materiais. Esta lista abaixo só enquadra as vistas.</p>' + x;
a.UI.modal("Gerar pranchas", x, (this.temHidro() ? [{ texto: "Hidrossanitário completo", classe: "primary", onClick: function () { a.UI.fecharModal(); o.pranchasHidro(); } }] : []).concat([
{ texto: "Gerar", classe: this.temHidro() ? "" : "primary", onClick: function () {
var y = { cad: !!document.querySelector('[data-pvg-out="cad"]:checked'), dwg: !!document.querySelector('[data-pvg-out="dwg"]:checked:not(:disabled)') };
var z = (document.getElementById("pv-ger-formato") || {}).value || r;
var A = (document.getElementById("pv-ger-disc") || {}).value || v;
var B = [].slice.call(document.querySelectorAll("[data-pv-ger]")).filter(function (E) { var F = E.parentNode; return E.checked && (A === "todas" || (F && F.getAttribute("data-pv-disc") === A)); }).map(function (E) { return E.getAttribute("data-pv-ger"); });
var C = [].slice.call(document.querySelectorAll("[data-pv-ger3d]")).filter(function (E) { return E.checked; }).map(function (E) { return E.getAttribute("data-pv-ger3d"); });
a.UI.fecharModal();
if (!B.length && !C.length) { f("Marque ao menos uma vista.", "aviso"); return; }
var D = o.gerar({ formato: z, vistas: B.concat(C), disciplina: A === "todas" ? "" : A });
if (D && D.so3d) return;
if (D && D.ok && (y.cad || y.dwg)) o.cadDoGerarComImagens(D.id, y, A);
} },
{ texto: "Cancelar", onClick: function () { a.UI.fecharModal(); } }]));
try { if (a.BimCadUI) a.BimCadUI.ligar(document, "pvg"); } catch (y) { }
setTimeout(function () {
var y = document.getElementById("pv-ger-disc"); if (!y) return;
function z() { [].slice.call(document.querySelectorAll("[data-pv-disc]")).forEach(function (A) { var B = y.value === "todas" || A.getAttribute("data-pv-disc") === y.value; A.style.display = B ? "block" : "none"; var C = A.querySelector("input"); if (C) C.checked = B; }); }
y.addEventListener("change", z);
}, 0);
return true;
},
painel: function () {
if (!this.ativo()) return false;
var o = this, p = [];
this.registros().forEach(function (r) { var s = b().normalizar(r); s.folhas.forEach(function (t) { p.push({ id: o.idFolha(r.id, t.id), rot: o.nomeFolha(s, t), formato: b().formatoDaFolha(s, t).formato + (b().formatoDaFolha(s, t).orientacao === "retrato" ? " retrato" : ""), modelo: s.carimbo.modelo }); }); });
var q = '<p class="muted" style="font-size:12px;margin:0 0 8px">As pranchas do projeto também ficam no <b>Navegador de projeto › Folhas (todas)</b> e na aba <b>Folhas</b> da fita.</p>' +
(p.length ? p.map(function (r) {
return '<div style="display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12.5px"><span style="flex:1">' + h(r.rot) + ' <span class="muted">' + h(r.formato) + (r.modelo === "RA" ? " · carimbo RA" : "") + '</span></span><button class="btn sm" data-pv-abrir="' + h(r.id) + '">Abrir</button></div>';
}).join("") : '<p style="font-size:13px">Nenhuma folha ainda. <b>Gerar pranchas</b> monta o jogo do modelo aberto — plantas, cortes e elevações — com o carimbo do escritório.</p>');
a.UI.modal("Pranchas do projeto", q, [
{ texto: "Gerar pranchas", classe: "primary", onClick: function () { a.UI.fecharModal(); o.abrirGerar(); } }].concat(
a.PranchaVivaUI ? [{ texto: "Prancha Viva", onClick: function () { a.UI.fecharModal(); a.PranchaVivaUI.abrir(); } }] : []).concat(
o.temHidro() ? [{ texto: "Hidrossanitário completo", onClick: function () { a.UI.fecharModal(); o.pranchasHidro(); } }] : []).concat([
{ texto: "Pranchas de arquitetura", onClick: function () { a.UI.fecharModal(); if (a.ArqPranchasUI) a.ArqPranchasUI.abrir(); } },
{ texto: "Nova folha", onClick: function () { a.UI.fecharModal(); o.novaFolha(); } },
{ texto: "PDF em lote", onClick: function () { a.UI.fecharModal(); o.pdfLote(); } },
{ texto: "Fechar", onClick: function () { a.UI.fecharModal(); } }]));
[].forEach.call(document.querySelectorAll("[data-pv-abrir]"), function (r) { r.onclick = function () { a.UI.fecharModal(); o.abrir(r.getAttribute("data-pv-abrir")); }; });
return true;
},
ramoNavegador: function () {
if (!this.ativo()) return null;
var o = this, p = this.registros(), q = [], r = 0, s = ""; try { var t = this.G(); s = (t && t._bimVxEst && t._bimVxEst().ativa) || ""; } catch (y) { s = ""; }
p.forEach(function (y) {
var z = b().normalizar(y);
z.folhas.forEach(function (A) {
r++;
var B = o.idFolha(y.id, A.id);
var C = []; j(A.blocos).forEach(function (D, E) { if (D.tipo === "viewport") C.push({ id: "flvp:" + B + ":" + E, vistaRef: D.vistaId, folha: { id: B, numero: b().numeroFolha(z, A), nome: o.nomeFolha(z, A) }, rotulo: (D.tituloVista || D.vistaId) + " — 1:" + D.escala, icone: "planta", fn: function () { o.abrir(B); o.selecionar(B, E); } }); });
q.push({ id: "fl:" + B, rotulo: o.nomeFolha(z, A) + (p.length > 1 ? " (" + z.nome + ")" : ""), icone: "prancha", fn: function () { o.abrir(B); }, filhos: C, aberto: false, selecionado: s === B,
menu: [{ id: "fl-abrir", rotulo: "Abrir", fn: function () { o.abrir(B); } }, { id: "fl-renomear", rotulo: "Renomear (F2)", fn: function () { o.renomearFolha(B); } },
{ id: "fl-subir", rotulo: "Mover para cima", fn: function () { o.moverFolha(B, -1); } }, { id: "fl-descer", rotulo: "Mover para baixo", fn: function () { o.moverFolha(B, 1); } },
{ id: "fl-duplicar", rotulo: "Duplicar ▸", filhos: [
{ id: "fl-dup-carimbo", rotulo: "Só a folha com carimbo", fn: function () { o.duplicarFolha(B, "carimbo"); } },
{ id: "fl-dup-vistas", rotulo: "Com as vistas", fn: function () { o.duplicarFolha(B, "vistas"); } },
{ id: "fl-dup-tudo", rotulo: "Com vistas e desenhos da folha", fn: function () { o.duplicarFolha(B, "vistas-desenhos"); } },
{ id: "fl-dup-cd", rotulo: "Como Construir e Demolir", fn: function () { o.duplicarConstruirDemolir(B); } }] },
{ id: "fl-pdf", rotulo: "Exportar PDF", fn: function () { o.pdfVetorial([B]); } }, { id: "fl-excluir", rotulo: "Excluir folha…", fn: function () { o.excluirFolha(B); } }] });
});
});
try { var u = a.BimModeloVista, v = u && u.ativo() ? u.estado().auto : null; if (v && Object.keys(v.folhasCD || {}).length && typeof a.setTimeout === "function") { var w = this.obraKey(); clearTimeout(this._pedT); this._pedT = setTimeout(function () { try { if (o.obraKey() === w) o.folhasPedidas(); } catch (y) {} }, 1500); } } catch (y) { }
q.unshift({ id: "fl:gerar", rotulo: "Gerar pranchas…", icone: "prancha", fn: function () { o.abrirGerar(); } });
if (a.PranchaVivaUI) q.unshift({ id: "fl:viva", rotulo: "Prancha Viva (folha → 3D)", icone: "prancha", acao: "prancha-viva" });
if (a.ArqPranchasUI) q.splice(1, 0, { id: "fl:gerar-arq", rotulo: "Gerar pranchas de arquitetura…", icone: "prancha", fn: function () { a.ArqPranchasUI.abrir(); } });
if (a.ArqPranchasUI && a.ArqPranchasUI.abrirArranjo) q.splice(2, 0, { id: "fl:arranjo-arq", rotulo: "Arranjo das folhas de arquitetura…", icone: "prancha", fn: function () { a.ArqPranchasUI.abrirArranjo(); } });
q.push({ id: "fl:nova", rotulo: "+ Nova folha", icone: "prancha", fn: function () { o.novaFolha(); } });
var x = this.ultimaApagada(); if (x) q.push({ id: "fl:desfazer-excl", rotulo: "↩ Desfazer exclusão: " + x.nome, icone: "prancha", fn: function () { o.desfazerExclusao(); } });
return { id: "folhas", rotulo: "Folhas (todas)", icone: "prancha", n: r, aberto: true, filhos: q };
},
registrar: function (o, p) {
this._G = p || this._G;
if (!this.ativo() || !a.BimRibbon) return false;
var q = this, r = a.BimRibbon;
if (!this._f2 && typeof document !== "undefined") {
this._f2 = function (s) {
if (s.key !== "F2") return; var t = s.target; if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
var u = document.querySelector('.rv-nav [data-rv-no][aria-selected="true"]'), v = u && /^fl:(fl-.+--.+)$/.exec(u.getAttribute("data-rv-no") || ""); if (!v) return;
s.preventDefault(); q.renomearFolha(v[1]);
};
document.addEventListener("keydown", this._f2);
}
r.acrescentar("vista", "Vista", "Composição da folha", [
{ id: "gerar-pranchas", rotulo: "Gerar\npranchas", icone: "prancha", grande: true, dica: "Monta o jogo de folhas do modelo aberto num clique: uma folha por planta, os cortes e as elevações juntos, na escala do Padrão de detalhamento (1:50 ou a que couber), centralizados, com o carimbo do escritório e numeração código-nn. Gerar de novo atualiza as mesmas folhas." },
{ id: "nova-folha", rotulo: "Folha", icone: "prancha", grande: true, dica: "Folha nova (A1, carimbo RA) no conjunto \"Folhas do projeto\" da obra. Arraste uma planta ou um corte do Navegador para dentro dela: a vista entra em ESCALA, em vetor, com o título de vista." },
{ id: "posicionar-vista", rotulo: "Posicionar\nvista", icone: "planta", grande: true, dica: "Escolhe uma planta ou um corte e põe na folha aberta (o mesmo que arrastar do Navegador)." },
{ id: "revisoes-folha", rotulo: "Revisões", icone: "lista", dica: "Revisões e emissões do PROJETO (número, data, descrição, emitido por/para). Cada folha escolhe as dela; a última vira a Revisão atual do carimbo." },
{ id: "lista-folhas", rotulo: "Lista de\nfolhas", icone: "tabela", dica: "A tabela da categoria Folhas: número, nome, revisão atual, data de emissão, desenhado por. Pode ir para a folha aberta." },
{ id: "lista-vistas", rotulo: "Lista de\nvistas", icone: "tabela", dica: "Todas as plantas e cortes, com a escala e a folha/número de detalhe onde estão." },
{ id: "construir-demolir", rotulo: "Construir e\nDemolir", icone: "prancha", grande: true, dica: "Gera a prancha de reforma do nível: a planta com o demolir em verde tracejado, a alvenaria nova em vermelho e o existente em cinza, a legenda só com o que existe no modelo, as notas padrão (editáveis) e o quadro de demolição. A fase de cada peça é a do BIM (Fase criada / Fase demolida, nas Propriedades); o projeto de reforma liga em Gerenciar › Fases." },
{ id: "tabela-demolicao", rotulo: "Tabela de\ndemolição", icone: "tabela", dica: "m² de parede a demolir e de piso a remover por ambiente, lidos da geometria do modelo. Pode ir para a folha aberta." },
{ id: "tabela-cobertura", rotulo: "Quadro da\ncobertura", icone: "tabela", dica: "INFORMAÇÕES SOBRE A COBERTURA: por tipo de telha, a inclinação, a área inclinada, as telhas (só se calculadas) e os metros de cumeeira, espigão, rincão, calha e rufo, lidos da geometria do telhado. O que não dá para calcular sai —. Pode ir para a folha aberta." },
{ id: "tabela-construcao", rotulo: "Tabela de\nconstrução", icone: "tabela", dica: "m² de parede nova (alvenaria e drywall) por ambiente, lidos da geometria. Pode ir para a folha aberta." },
{ id: "tabela-esquadrias", rotulo: "Portas e\njanelas", icone: "tabela", dica: "Cada porta e janela com a marca, o tipo e a fase (Existente, Nova, A demolir). Pode ir para a folha aberta." }
]);
r.acrescentar("vista", "Vista", "Desenho na folha", [
{ id: "folha-linha", rotulo: "Linha", icone: "editar", dica: "Linha na folha aberta: arraste no papel. Depois: arraste move, Propriedades muda espessura em mm, cor e tracejado, Delete apaga, Ctrl+Z desfaz." },
{ id: "folha-retangulo", rotulo: "Retângulo", icone: "laje", dica: "Retângulo na folha aberta (espessura, cor, tracejado e preenchimento nas Propriedades)." },
{ id: "folha-circulo", rotulo: "Círculo", icone: "alvo", dica: "Círculo na folha aberta: arraste do centro até a borda." },
{ id: "folha-imagem", rotulo: "Imagem\nou logo", icone: "camera", grande: true, dica: "Põe na folha uma imagem do computador (PNG, JPG ou SVG). Fica reduzida e guardada (teto de 400 KB; maior que isso é recusada com aviso). Entra no PDF; no DXF não." },
{ id: "folha-norte", rotulo: "Norte", icone: "estrela", dica: "Símbolo de norte: clique no papel; gire nas Propriedades." },
{ id: "folha-escala", rotulo: "Escala\ngráfica", icone: "regua", grande: true, dica: "Escala gráfica na escala de uma vista da folha (ou digitada)." },
{ id: "folha-nuvem", rotulo: "Nuvem de\nrevisão", icone: "nuvem", grande: true, dica: "Nuvem de revisão ligada a uma revisão do projeto: a revisão passa a aparecer na tabela de revisões do carimbo desta folha." }
]);
r.acrescentar("vista", "Vista", "Desenho na folha", [
{ id: "folha-polilinha", rotulo: "Polilinha", icone: "editar", dica: "Polilinha na folha: clique os pontos (orto, encaixe e medida digitada); C fecha; Enter ou 2 cliques termina." },
{ id: "folha-arco", rotulo: "Arco", icone: "editar", dica: "Arco por três pontos: começo, um ponto por onde passa e fim." },
{ id: "folha-elipse", rotulo: "Elipse", icone: "alvo", dica: "Elipse: clique o centro e o canto, ou digite os raios (40;25 e Enter)." },
{ id: "folha-poligono", rotulo: "Polígono", icone: "laje", dica: "Polígono regular: clique o centro e um vértice. Lados, raio e giro em Propriedades." },
{ id: "folha-seta", rotulo: "Seta", icone: "editar", dica: "Seta: clique do começo até a ponta (pode ter várias dobras)." },
{ id: "folha-hachura", rotulo: "Hachura", icone: "laje", dica: "Hachura: clique os cantos da área. Padrão, espaçamento, giro e contorno em Propriedades." },
{ id: "folha-cota-linear", rotulo: "Cota linear", icone: "regua", dica: "Cota horizontal ou vertical na folha, na escala da vista embaixo (sem vista, mm de papel). Dois pontos e onde passa a linha." },
{ id: "folha-cota-alinhada", rotulo: "Cota alinhada", icone: "regua", dica: "Cota paralela aos dois pontos, na escala da vista embaixo." },
{ id: "folha-cota-cadeia", rotulo: "Cota em cadeia", icone: "regua", dica: "Vários pontos seguidos; Enter; depois clique onde passa a linha." },
{ id: "folha-chamada", rotulo: "Chamada", icone: "editar", grande: true, dica: "Texto com dobra e uma ou várias setas: clique a ponta, a dobra e o texto." },
{ id: "folha-tabela", rotulo: "Tabela nova\nou do Excel", icone: "tabela", grande: true, dica: "Tabela desenhada na folha: digite o tamanho ou cole do Excel. Dois cliques editam a célula; juntar, dividir, fonte e bordas em Propriedades." },
{ id: "folha-tab-tubos", rotulo: "Tubos", icone: "tabela", dica: "Quantitativo de tubos do modelo na folha (por sistema e diâmetro, com comprimento). Muda junto com o modelo." },
{ id: "folha-tab-conexoes", rotulo: "Conexões", icone: "tabela", dica: "Quantitativo de conexões do modelo na folha, ligado ao modelo." },
{ id: "folha-tab-acessorios", rotulo: "Acessórios", icone: "tabela", dica: "Quantitativo de registros e acessórios do modelo na folha, ligado ao modelo." },
{ id: "folha-tab-modelo", rotulo: "Outra tabela", icone: "tabela", dica: "As tabelas salvas do modelo, lista de folhas, portas e janelas e outras, ligadas ao modelo." },
{ id: "folha-biblioteca", rotulo: "Biblioteca", icone: "estrela", grande: true, dica: "Detalhes típicos (caixa de inspeção, de gordura, sifonada, barrilete, bacia, hidrômetro), símbolos hidráulicos e os seus blocos salvos." },
{ id: "folha-salvar-bloco", rotulo: "Salvar\ncomo bloco", icone: "salvar", dica: "Guarda o que está selecionado na folha para usar em outra folha (neste computador)." },
{ id: "folha-legenda", rotulo: "Legenda", icone: "nota", dica: "Legenda direto na folha: marque os símbolos e linhas, o bloco sai pronto." },
{ id: "folha-notas", rotulo: "Notas\ngerais", icone: "nota", dica: "Notas gerais guardadas neste computador: escreva uma vez e ponha em qualquer folha." },
{ id: "folha-formato", rotulo: "Formato\ndo papel", icone: "prancha", dica: "Folha no formato que você digitar (largura × altura em mm)." },
{ id: "folha-png", rotulo: "Exportar\nPNG", icone: "salvar", dica: "A folha inteira em imagem PNG, na resolução escolhida (96 a 300 dpi)." },
{ id: "folha-renumerar", rotulo: "Renumerar\nfolhas", icone: "prancha", dica: "Prefixo e número em sequência para todas as folhas montadas à mão do conjunto." }
]);
[["folha-legenda", "legenda"], ["folha-notas", "notas"], ["folha-png", "png"], ["folha-formato", "formato"], ["folha-renumerar", "renumerar"]].forEach(function (s) {
o[s[0]] = function () { var t = q.G(), u = t && t._bimVxEst && t._bimVxEst(); if (!u || !q.ehFolha(u.ativa)) { f("Abra uma folha primeiro.", "aviso"); return false; } return !!(a.FolhaExtras && a.FolhaExtras.UI.comando(q, u.ativa, s[1])); };
});
[["folha-tabela", "nova"], ["folha-tab-tubos", "tubo"], ["folha-tab-conexoes", "conexao_tubo"], ["folha-tab-acessorios", "acessorio_tubo"], ["folha-tab-modelo", "modelo"], ["folha-biblioteca", "biblioteca"], ["folha-salvar-bloco", "salvar-bloco"]].forEach(function (s) {
o[s[0]] = function () { var t = q.G(), u = t && t._bimVxEst && t._bimVxEst(); if (!u || !q.ehFolha(u.ativa)) { f("Abra uma folha para pôr a tabela.", "aviso"); return false; } return !!a.FolhaFerramentas.tabela(q, u.ativa, s[1]); };
});
r.acrescentar("vista", "Vista", "Desenho na folha", [
{ id: "folha-ed-girar", rotulo: "Girar", icone: "editar", dica: "Gira 90° no anti-horário (mais opções em Editar)." },
{ id: "folha-ed-espelhar", rotulo: "Espelhar", icone: "editar", dica: "Espelha esquerda ↔ direita." },
{ id: "folha-ed-repetir", rotulo: "Repetir", icone: "editar", dica: "Cópias em linha ou grade, com o passo em mm." },
{ id: "folha-ed-alinhar", rotulo: "Alinhar", icone: "editar", dica: "Alinha os selecionados à esquerda (as outras bordas e o meio estão em Editar)." },
{ id: "folha-ed-distribuir", rotulo: "Distribuir", icone: "editar", dica: "Mesmo espaço entre os selecionados, na horizontal." },
{ id: "folha-ed-agrupar", rotulo: "Agrupar", icone: "editar", dica: "Agrupa os selecionados (Ctrl+G; desagrupar: Ctrl+Shift+G)." },
{ id: "folha-ed-desagrupar", rotulo: "Desagrupar", icone: "editar", dica: "Desfaz o grupo." },
{ id: "folha-ed-travar", rotulo: "Travar", icone: "cadeado", dica: "Cadeado: não move, não gira e não apaga." },
{ id: "folha-ed-soltar", rotulo: "Soltar", icone: "cadeado", dica: "Tira o cadeado." },
{ id: "folha-ed-frente", rotulo: "Para a frente", icone: "editar", dica: "Desenha por cima dos outros." },
{ id: "folha-ed-tras", rotulo: "Para trás", icone: "editar", dica: "Desenha por baixo dos outros." },
{ id: "folha-ed-vistas-x", rotulo: "Alinhar vistas\nna vertical", icone: "planta", dica: "Duas ou mais vistas selecionadas: o mesmo ponto do modelo fica na mesma vertical (plantas uma sobre a outra). A primeira selecionada não sai do lugar." },
{ id: "folha-ed-vistas-y", rotulo: "Alinhar vistas\nna horizontal", icone: "planta", dica: "Duas ou mais vistas selecionadas: o mesmo ponto do modelo fica na mesma horizontal (lado a lado). A primeira selecionada não sai do lugar." }
]);
[["folha-ed-girar", "girar-a"], ["folha-ed-espelhar", "espelhar-h"], ["folha-ed-repetir", "repetir"], ["folha-ed-alinhar", "al-esquerda"], ["folha-ed-distribuir", "dist-h"], ["folha-ed-agrupar", "agrupar"], ["folha-ed-desagrupar", "desagrupar"], ["folha-ed-travar", "travar"], ["folha-ed-soltar", "soltar"], ["folha-ed-frente", "frente"], ["folha-ed-tras", "tras"], ["folha-ed-vistas-x", "vistas-x"], ["folha-ed-vistas-y", "vistas-y"]].forEach(function (s) {
o[s[0]] = function () { var t = q.G(), u = t && t._bimVxEst && t._bimVxEst(); if (!u || !q.ehFolha(u.ativa) || !a.FolhaEditarUI) { f("Abra uma folha para editar.", "aviso"); return false; } return !!a.FolhaEditarUI.executar(q, u.ativa, s[1]); };
});
["linha", "retangulo", "circulo", "imagem", "norte", "escala", "nuvem", "polilinha", "arco", "elipse", "poligono", "seta", "hachura", "cota-linear", "cota-alinhada", "cota-cadeia", "chamada"].forEach(function (s) {
o["folha-" + s] = function () { var t = q.G(), u = t && t._bimVxEst && t._bimVxEst(); if (!u || !q.ehFolha(u.ativa)) { f("Abra uma folha para desenhar nela.", "aviso"); return false; } return !!q.ferramentaDesenho(u.ativa, s); };
});
r.acrescentar("vista", "Vista", "Exportar", [
{ id: "exportar-dxf", rotulo: "DXF", icone: "exportar", grande: true, dica: "DXF da folha aberta (em mm de papel, carimbo completo) ou da planta/corte aberto (1:1 em metros). Camada por categoria (ARQ-PAREDE-CORTE, EST-PILAR-CORTE…), espessura pela pena, cota que o AutoCAD mede de novo." },
{ id: "exportar-cad", rotulo: "CAD\núnico", icone: "exportar", grande: true, dica: "Arquivo CAD único do conjunto de folhas aberto: DXF com o MODEL em escala real e um layout por folha (viewport travada na escala de cada vista), mais o CTB das penas da disciplina (RA_Hidrossanitario.ctb nas pranchas do hidro, RA_Geral.ctb nas demais)." },
{ id: "exportar-dwg", rotulo: "DWG", icone: "exportar", dica: "DWG do conjunto de folhas aberto (app instalado: o conversor roda neste computador). Sem o app, explica e entrega o arquivo CAD único em DXF (o AutoCAD salva em DWG)." },
{ id: "pdf-lote", rotulo: "PDF em\nlote", icone: "pdf", grande: true, dica: "Várias folhas num PDF só, cada uma no tamanho do papel, com o nome automático (número - nome - revisão)." },
{ id: "plotar", rotulo: "Plotar", icone: "imprimir", grande: true, dica: "Manda a folha aberta para a janela de impressão (impressora ou plotter), no tamanho do papel dela. Sem folha aberta, escolha as folhas." },
{ id: "pdf-folha", rotulo: "PDF da\nfolha", icone: "pdf", grande: true, dica: "Gera o PDF da folha aberta: linhas em vetor, texto selecionável e nome automático. Sem folha aberta, escolha as folhas." }
]);
r.acrescentar("vista", "Vista", "Vista 3D e folha", [
{ id: "travar-vista", rotulo: "Travar\nvista", icone: "cadeado", grande: true, dica: "Trava a câmera do 3D (cadeado): ela não gira nem dá zoom por engano. Clique de novo para destravar." },
{ id: "salvar-vista-3d", rotulo: "Salvar como\nvista 3D", icone: "camera", grande: true, dica: "Guarda a câmera, o ângulo, os cortes e o estilo do 3D como uma vista com nome (3D - Isométrica 1…) em Navegador › Vistas 3D. Arraste-a para uma folha." },
{ id: "duplicar-folha", rotulo: "Duplicar\nfolha", icone: "prancha", grande: true, dica: "Cópia da folha aberta com as mesmas vistas e o mesmo carimbo, número seguinte e nome \"… (cópia)\"." },
{ id: "excluir-folha", rotulo: "Excluir\nfolha", icone: "lixeira", grande: true, dica: "Exclui a folha aberta (com confirmação; as vistas continuam no projeto). Dá para desfazer em Navegador › Folhas." }
]);
o["travar-vista"] = function () { var s = q.G(); return !!(s && s._bimVistaTravar && s._bimVistaTravar() !== null); };
o["salvar-vista-3d"] = function () { var s = q.G(); return !!(s && s._bimVistaSalvar3d && s._bimVistaSalvar3d()); };
o["duplicar-folha"] = function () { var s = q.G(), t = s && s._bimVxEst && s._bimVxEst(); if (!t || !q.ehFolha(t.ativa)) { f("Abra uma folha para duplicar.", "aviso"); return false; } return !!q.duplicarFolha(t.ativa); };
o["excluir-folha"] = function () { var s = q.G(), t = s && s._bimVxEst && s._bimVxEst(); if (!t || !q.ehFolha(t.ativa)) { f("Abra uma folha para excluir.", "aviso"); return false; } return !!q.excluirFolha(t.ativa); };
o["gerar-pranchas"] = function () { return q.abrirGerar(); };
o["nova-folha"] = function () { return !!q.novaFolha(); };
o["posicionar-vista"] = function () { q.escolherVista(); return true; };
o["revisoes-folha"] = function () { q.editarRevisoes(); return true; };
o["lista-folhas"] = function () { q.mostrarLista("folhas"); return true; };
o["lista-vistas"] = function () { q.mostrarLista("vistas"); return true; };
o["construir-demolir"] = function () { return !!q.gerarConstruirDemolir(); };
o["tabela-demolicao"] = function () { q.mostrarLista("demolicao"); return true; };
o["tabela-cobertura"] = function () { q.mostrarLista("cobertura"); return true; };
o["tabela-construcao"] = function () { q.mostrarLista("construcao"); return true; };
o["tabela-esquadrias"] = function () { q.mostrarLista("esquadrias"); return true; };
o["exportar-dxf"] = function () { q.exportarDxfComImagens(); return true; };
o["exportar-cad"] = function () { q.exportarCadComImagens(); return true; };
o["exportar-dwg"] = function () { q.exportarDwgComImagens(); return true; };
o["pdf-lote"] = function () { return !!q.pdfLote(); };
o["plotar"] = function () { return !!q.plotarAtiva(); };
o["pdf-folha"] = function () { return !!q.pdfAtiva(); };
return true;
},
arrastarInicio: function (o, p) {
try { o.dataTransfer.setData(m, p); o.dataTransfer.setData("text/plain", p); o.dataTransfer.effectAllowed = "copy"; } catch (q) {}
},
TIPO_ARRASTE: m
};
a.BimFolhaUI = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
