/*RA:4969df63970d595bf3547d2d81b4db18:adc7c57f235da44e0212fd3f0b919e8a*/
(function (a) {
"use strict";
var b = "bim_materiais";
function c() { return a.BimMateriais || null; }
function d() { return a.RenderMat || null; }
function e() { return a.BIM || null; }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (s) { return false; } }
function g(s) { return Object.prototype.toString.call(s) === "[object Array]" ? s : []; }
function h(s) { return s == null ? "" : String(s); }
function i(s) { return h(s).replace(/[&<>"']/g, function (t) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[t]; }); }
function j(s, t) { try { return a.Icones && a.Icones.get ? a.Icones.get(s, t || 15) : ""; } catch (u) { return ""; } }
function k(s, t) { try { if (a.UI && a.UI.toast) a.UI.toast(s, t || "info"); } catch (u) {} }
function l(s) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(s); } catch (t) {} }
function m(s, t) { var u = Number(s); if (!isFinite(u)) return ""; return u.toFixed(t == null ? 2 : t).replace(".", ","); }
function n(s) { var t = h(s).trim().replace(/\s/g, ""); if (!t) return null; if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", "."); var u = Number(t); return isFinite(u) ? u : NaN; }
var o = [{ id: "identidade", rotulo: "Identidade" }, { id: "graficos", rotulo: "Gráficos" }, { id: "aparencia", rotulo: "Aparência" }, { id: "fisico", rotulo: "Físico" }];
var p = { "": "<Por categoria>", vazio: "Sem preenchimento", solido: "Sólido", cinza: "Cinza claro (poché)", concreto: "Concreto", alvenaria: "Alvenaria",
bloco: "Alvenaria de bloco de concreto", terra: "Terra / solo", areia: "Areia", brita: "Brita / lastro", madeira: "Madeira", aco: "Aço",
isolamento: "Isolamento", gesso: "Gesso / argamassa", telha: "Telha", vidro: "Vidro" };
var q = [
["apRugosidade", "Rugosidade", "0 espelho · 1 fosco", 0.01], ["apMetalicidade", "Metalicidade", "0 não metal · 1 metal", 1], ["apTransmissao", "Transmissão", "luz que atravessa (vidro, água)", 0.01],
["apIor", "Índice de refração (IOR)", "vidro 1,52 · água 1,33", 0.01], ["apClearcoat", "Verniz (clearcoat)", "camada de verniz por cima", 0.01], ["apClearcoatRug", "Rugosidade do verniz", "", 0.01],
["apRelevo", "Relevo", "intensidade do relevo da textura", 0.01], ["apEscala", "Escala da textura", "1 = a peça da biblioteca", 0.05]
];
var r = {
_G: null, _mem: {}, _cache: null, _sel: null, _aba: "identidade", _busca: "", _filtro: "todos", _forma: "esfera", _THREE: null, _prev: null, _3d: null,
ativo: function () { return f() && !!c(); },
registrar: function (s, t) {
this._G = t || this._G;
var u = this;
if (!this.ativo() || !s) return false;
s["materiais-proj"] = function () { u.abrir(); return true; };
try { if (a.BimModeloVista) a.BimModeloVista.materialDe = function (v) { return u.materialDeUid(v); }; } catch (v) {}
return true;
},
obraKey: function () { try { return String((a.Gestao && a.Gestao._bimSel) || (e() && e().obraAtual && e().obraAtual()) || "geral"); } catch (s) { return "geral"; } },
_eid: function () { try { return a.Auth && a.Auth.empresaId ? a.Auth.empresaId() : null; } catch (s) { return null; } },
_store: function () { return a.Store && this._eid() ? a.Store : null; },
_doLink: null,
lista: function () {
if (this._doLink) return this._doLink.map(function (w) { var x = c().normalizar(w); x.id = w.id; return x; });
var s = this.obraKey();
if (this._cache && this._cache.k === s) return this._cache.l;
var t = this._store(), u = null, v = c();
if (t) { try { u = (t.listar(this._eid(), b) || []).filter(function (w) { return w && String(w.obraId || "") === s; }); } catch (w) { u = null; } }
if (!u) u = (this._mem[s] || []).slice();
u = u.map(function (w) { var x = v.normalizar(w); x.id = w.id; return x; }).filter(function (w) { return w.id && w.nome; });
u.sort(function (w, x) { return v.chaveNome(w.nome) < v.chaveNome(x.nome) ? -1 : 1; });
this._cache = { k: s, l: u };
return u;
},
_gravar: function (s) {
var t = this.obraKey(), u = this._store(), v = false;
s.obraId = t;
if (!c().plano(s)) { k("Material com campo inválido — não gravado.", "erro"); return false; }
if (u) { try { v = !!u.salvar(this._eid(), b, s); } catch (y) { v = false; } if (!v) { k("Não consegui gravar o material (armazenamento cheio?).", "erro"); return false; } }
else { var w = this._mem[t] || (this._mem[t] = []), x = -1; w.forEach(function (y, z) { if (y.id === s.id) x = z; }); if (x >= 0) w[x] = s; else w.push(s); }
this._mudou();
return true;
},
_excluir: function (s) {
var t = this.obraKey(), u = this._store();
if (u) { try { u.excluir(this._eid(), b, s); } catch (v) {} }
else this._mem[t] = (this._mem[t] || []).filter(function (v) { return v.id !== s; });
this._mudou();
},
_mudou: function () {
this._cache = null;
try { if (a.Gestao) a.Gestao._pesoDensCache = null; } catch (s) {}
try { if (this._3d) this._3d.refazer(); } catch (s) {}
try { if (a.BimPropsUI && a.BimPropsUI.aoMudarModelo) a.BimPropsUI.aoMudarModelo(); } catch (s) {}
try { if (a.BimRender) a.BimRender._ext = null; } catch (s) {}
},
porId: function (s) { return s ? c().porId(this.lista(), s) : null; },
porNome: function (s) { return c().porNome(this.lista(), s); },
estado: function () { try { var s = e() && e().editarEstado ? e().editarEstado() : null; return s ? s.estado : null; } catch (t) { return null; } },
opcoesProps: function () { return c().opcoesProps(this.lista()); },
renderDe: function (s) { var t = s ? this.porNome(s) : null; return t && d() && !c().intocado(t, d()) ? c().parametrosRender(t, d(), { nome: t.nome }) : null; },
ifcOpts: function () { var s = this.lista().filter(function (t) { return !c().intocado(t, d()); }); return s.length ? c().ifcOpts(s) : null; },
materialDeUid: function (s) {
var t = h(s); if (t.indexOf("edit:") !== 0) return null;
var u = this.estado(); if (!u) return null;
var v = this._lote, w;
if (v && v.st === u && v.mapa) w = v.mapa;
else { w = c().materialDasPecas(u); if (v) { v.st = u; v.mapa = w; } }
var x = w[t.slice(5)];
return x ? c().estiloCorte(this.porId(x)) : null;
},
emLote: function (s) {
var t = !this._lote;
if (t) this._lote = { st: null, mapa: null };
try { return s(); } finally { if (t) this._lote = null; }
},
densidades: function () {
var s = {}, t = a.BimPeso; if (!t || !t.chaveMaterial) return s;
this.lista().forEach(function (u) { var v = c().densidade(u); if (v) s[t.chaveMaterial(u.nome)] = v; });
return s;
},
nomesDasPecas: function (s) {
var t = {}, u = this, v = c().materialDasPecas(s || this.estado() || {});
Object.keys(v).forEach(function (w) { var x = u.porId(v[w]); if (x) t[w] = x.nome; });
return t;
},
montar3d: function (s) {
if (!s || !s.THREE) return null;
var t = this, u = s.THREE, v = {}, w = { st: null, mo: null };
this._THREE = u;
function x(z, A) {
w.st = z; w.mo = A;
if (!f() || !A || !A.grupo || !c()) return { n: 0 };
var B = c().materialDasPecas(z || {}), C = 0, D = {};
t.lista().forEach(function (E) { if (c().daFamiliaOrigem(E) && !c().intocado(E, d())) D[c().chaveNome(E.nome)] = E; });
A.grupo.children.forEach(function (E) {
if (!E.isMesh || !E.material || E.userData.revest) return;
if (E.userData._matProjOrig) { E.material = E.userData._matProjOrig; delete E.userData._matProjOrig; delete E.userData.matProj; }
var F = B[String(E.userData.expressID)], G = F ? t.porId(F) : null;
if (!G) { var H = E.material.userData && E.material.userData.nomeMaterial; G = H ? D[c().chaveNome(H)] : null; }
if (!G) return;
var I = c().sombreamento(G), J = E.material, K = J.uuid + "|" + I.cor + "|" + I.opacidade;
var L = v[K];
if (!L) {
L = J.clone();
if (L.color) L.color.set(I.cor);
if (L.map) L.map = null;
if (I.opacidade < 1) { L.transparent = true; L.opacity = I.opacidade; L.depthWrite = false; } else { L.transparent = false; L.opacity = 1; L.depthWrite = true; }
L.needsUpdate = true; v[K] = L;
}
E.userData._matProjOrig = J; E.userData.matProj = G.id; E.material = L; C++;
});
t._ult3d = { n: C };
t._aoMudarModelo();
return { n: C };
}
var y = {
aposRebuild: function (z, A) { try { return x(z, A); } catch (B) { return null; } },
refazer: function () { return w.mo ? y.aposRebuild(w.st, w.mo) : null; }
};
this._3d = y;
return y;
},
_resultado: function (s, t) {
if (!s || !s.ok) { k((s && s.erro) || "Não deu.", "aviso"); return null; }
if (!this._gravar(s.mat)) return null;
this._sel = s.mat.id;
if (t) l(t);
this.pintar();
return s.mat;
},
criar: function () { return this._resultado(c().novo(this.lista(), {}, { obraId: this.obraKey() }), "Material novo no projeto."); },
duplicar: function (s) { var t = this.porId(s); return this._resultado(c().duplicar(this.lista(), t, { obraId: this.obraKey() }), t ? "\"" + t.nome + "\" duplicado." : ""); },
duplicarRA: function (s) { return this._resultado(c().doRA(this.lista(), s, d(), { obraId: this.obraKey(), copia: true }), "Cópia da biblioteca RA no projeto."); },
importarRA: function (s) {
var t = d() && d().material(s), u = t ? this.porNome(t.nome) : null;
if (u) { this._sel = u.id; this.pintar(); l("\"" + u.nome + "\" já está no projeto."); return u; }
return this._resultado(c().doRA(this.lista(), s, d(), { obraId: this.obraKey() }), "Importado da biblioteca RA.");
},
_selecao: function () {
var s = [];
try { var t = e() && e().precisao ? e().precisao() : null; s = t && t.selecao ? t.selecao().map(String) : []; } catch (v) { s = []; }
if (!s.length) { try { var u = a.Gestao && a.Gestao._bimSelecao && a.Gestao._bimSelecao.uid; if (u && /^edit:/.test(u)) s = [String(u).slice(5)]; } catch (v) {} }
return s;
},
daFamilia: function (s) {
var t = this, u = a.FamiliaFicha, v = this.estado() || {}, w = {}, x = 0, y = 0, z = 0, A = 0, B = false, C = null, D = {}; s.forEach(function (G) { D[G] = 1; });
var E = g(v.familias).filter(function (G) { return G && D[String(G.id)]; });
if (!u || !E.length) { k("Selecione no modelo uma peça de família (registro, móvel, louça).", "aviso"); return null; }
E.forEach(function (G) {
var H = u.achar(G.famId), I = null, J; try { I = e().familiaAvaliar(G.famId, G.tipoId, G.inst || {}); } catch (K) { I = null; }
J = u.materiais(H, G.tipoId, I); if (!J) { A++; return; }
J.forEach(function (K) {
var L = c().chaveNome(K.nome); if (w[L] || B) return; w[L] = 1;
var M = c().daFamilia(t.lista(), K, H, d(), { obraId: t.obraKey() }); if (!M.ok) return;
if (M.ja && !M.mudou) { z++; C = C || M.mat.id; return; }
if (!t._gravar(M.mat)) { B = true; return; }
if (M.ja) y++; else x++; C = M.mat.id;
});
});
if (C) this._sel = C; this.pintar();
var F = { novos: x, massas: y, ja: z, semFicha: A };
if (!B) k(x || y || z ? [x ? x + (x > 1 ? " materiais trazidos" : " material trazido") : "", y ? y + " com a massa completada" : "", z ? z + " já estava(m) no projeto" : ""].filter(Boolean).join(", ") + "." : "Esta família ainda não traz a ficha de materiais.", x || y ? "ok" : "info");
return F;
},
alterar: function (s, t) {
var u = c().alterar(this.lista(), s, t, {});
if (!u.ok) { k(u.erro, "aviso"); this.pintar(); return u; }
this._gravar(u.mat); this.pintar();
return u;
},
renomear: function (s, t) { return this.alterar(s, { nome: t }); },
usarBase: function (s, t) {
var u = c().usarBase(this.porId(s), t, d());
if (!u.ok) { k(u.erro, "aviso"); return u; }
this._gravar(u.mat); this.pintar(); l("Aparência a partir de \"" + (d().material(t) || {}).nome + "\".");
return u;
},
apagar: function (s) {
var t = this.porId(s); if (!t) return { ok: false, erro: "Material não encontrado." };
var u = this.estado(), v = c().podeApagar(u || {}, s);
if (!v.ok) { k(v.erro, "aviso"); return v; }
this._excluir(s); if (this._sel === s) this._sel = null;
l("\"" + t.nome + "\" apagado do projeto."); this.pintar();
return { ok: true };
},
_enviar: function (s, t) {
var u = e(); if (!u || !s.length) return false;
if (s.length === 1) return u.b2Op ? u.b2Op(s[0]) : false;
return u.editarLote ? u.editarLote({ op: "lote", id: "mat-" + Date.now().toString(36), origem: "materiais", pedido: h(t).slice(0, 300), ops: s }) : false;
},
aplicar: function (s, t) { return this._enviar(c().opsAplicar(s, t), "Material do projeto"); },
substituir: function (s, t) {
var u = this.estado(), v = c().opsSubstituir(u || {}, s, t, this.lista());
if (!v.ok) { k(v.erro, "aviso"); return v; }
var w = this.porId(s), x = this.porId(t);
if (!this._enviar(v.ops, "Substituir " + (w ? w.nome : s) + " por " + (x ? x.nome : "<Por categoria>"))) { k("O editor recusou a troca.", "erro"); return { ok: false, erro: "O editor recusou a troca." }; }
l(v.n + " peça(s): \"" + (w ? w.nome : s) + "\" virou \"" + (x ? x.nome : "<Por categoria>") + "\" (um Ctrl+Z desfaz tudo).");
this.pintar();
return { ok: true, n: v.n };
},
exportarTexto: function () { return c().exportar(this.lista(), { obra: this.obraKey() }); },
exportar: function () {
var s = this.exportarTexto();
try {
var t = document.createElement("a"); t.href = URL.createObjectURL(new Blob([s], { type: "application/json" }));
t.download = "materiais-do-projeto.json"; document.body.appendChild(t); t.click();
setTimeout(function () { try { URL.revokeObjectURL(t.href); t.remove(); } catch (u) {} }, 1500);
} catch (u) { k("Não consegui gerar o arquivo.", "erro"); }
l(this.lista().length + " material(is) exportado(s) em .json.");
return s;
},
importarTexto: function (s) {
var t = this, u = c().importar(s, this.lista(), { obraId: this.obraKey() });
if (!u.ok) { k(u.erro, "aviso"); return u; }
u.criar.concat(u.atualizar).forEach(function (v) { t._gravar(v); });
l(u.criar.length + " novo(s), " + u.atualizar.length + " atualizado(s)" + (u.erros.length ? " · " + u.erros.length + " aviso(s): " + u.erros.slice(0, 2).join("; ") : "") + ".");
this.pintar();
return u;
},
_corpo: function () { return typeof document !== "undefined" ? document.getElementById("bim-materiais-corpo") : null; },
abrir: function () {
var s = this, t = this._G || a.Gestao;
if (t && t._bimAbrirPainel) t._bimAbrirPainel("materiais");
this._cache = null;
this.pintar();
var u = d();
if (u && u.carregar) u.carregar().then(function () { s.pintar(); }, function () { s.pintar(); });
return true;
},
pintar: function () {
var s = this._corpo(); if (!s || !c()) return false;
var t = this, u = c(), v = this.lista(), w = this.estado() || {}, x = u.contagem(w), y = a.Modulo;
if (this._sel && !u.porId(v, this._sel)) this._sel = null;
if (!this._sel && v.length) this._sel = v[0].id;
var z = this._sel ? u.porId(v, this._sel) : null;
var A = v.filter(function (I) { return x[I.id] > 0; }).length, B = v.filter(function (I) { return !I.codigo; }).length, C = v.filter(function (I) { return !(I.massa > 0); }).length;
var D = '<div data-mat="tela" class="mat-tela">';
var E = function (I, J, K, L) { return '<button type="button" class="btn sm" data-mat-acao="' + I + '"' + (L || "") + ">" + (K ? j(K, 14) + " " : "") + i(J) + "</button>"; };
var F = { icone: "paleta", titulo: "Materiais do projeto", sub: v.length + " material(is) nesta obra · " + A + " em uso no modelo",
acoes: [E("importar-ra-sel", "Da biblioteca RA", "importar"), E("da-familia", "Da peça selecionada", "importar", ' title="Traz os materiais da família selecionada no modelo, com a massa e a fonte da ficha"'), E("exportar", "Exportar .json", "exportar"), E("importar-json", "Importar .json", "importar"), E("substituir", "Substituir em todo o modelo", "ciclo")],
primariaHtml: '<button type="button" class="btn sm primary" data-mat-acao="novo">+ Novo material</button>' };
D += y ? y.cab(F) : "<h3>Materiais do projeto</h3>";
var G = ['<input type="search" data-mat-busca placeholder="Buscar material" aria-label="Buscar material" value="' + i(this._busca) + '" style="min-width:150px">',
'<select data-mat-filtro aria-label="Mostrar">' + [["todos", "Todos"], ["usados", "Usados no modelo"], ["sem-uso", "Sem uso"], ["pendentes", "Código pendente"]].map(function (I) { return '<option value="' + I[0] + '"' + (t._filtro === I[0] ? " selected" : "") + ">" + I[1] + "</option>"; }).join("") + "</select>"];
D += y ? y.filtros(G) : G.join(" ");
D += y ? y.kpis([{ rotulo: "Materiais", valor: String(v.length) }, { rotulo: "Em uso", valor: String(A), sub: "no modelo" }, { rotulo: "Código pendente", valor: String(B), tom: B ? "alerta" : "" }, { rotulo: "Sem massa", valor: String(C), tom: C ? "alerta" : "" }]) : "";
D += '<div class="mat-grade" style="display:grid;grid-template-columns:minmax(190px,230px) minmax(0,1fr);gap:16px;align-items:start">';
D += '<div class="mat-col-lista" style="min-width:0">' + this._listaHtml(v, x) + "</div>";
D += '<div class="mat-col-editor" style="min-width:0">' + (z ? this._editorHtml(z, x[z.id] || 0) : (y ? y.vazio({ icone: "paleta", titulo: "Nenhum material no projeto", texto: "Crie um material ou traga um da biblioteca RA.", acaoHtml: '<button type="button" class="btn sm primary" data-mat-acao="novo">+ Novo material</button>' }) : "")) + "</div>";
D += '</div><input type="file" data-mat-arquivo accept=".json,application/json" hidden></div>';
s.innerHTML = D;
var H = s.querySelector("[data-mat-prev]");
if (H && this._prev && this._prev.canvas !== H) { H.parentNode.replaceChild(this._prev.canvas, H); }
this._ligar(s);
if (z && this._aba === "aparencia") this._prevPintar(z);
return true;
},
_listaHtml: function (s, t) {
var u = this, v = c(), w = v.chaveNome(this._busca), x = a.Modulo;
var y = s.filter(function (E) {
if (w && v.chaveNome(E.nome + " " + E.descricao + " " + E.fabricante).indexOf(w) < 0) return false;
if (u._filtro === "usados") return t[E.id] > 0;
if (u._filtro === "sem-uso") return !(t[E.id] > 0);
if (u._filtro === "pendentes") return !E.codigo;
return true;
});
var z = '<table class="tbl" data-mat="lista" style="width:100%"><thead><tr><th>Material</th><th class="num">Peças</th></tr></thead><tbody>';
y.forEach(function (E) {
var F = E.id === u._sel;
z += '<tr class="lin' + (F ? " ativa" : "") + '" data-mat-sel="' + i(E.id) + '" tabindex="0" style="cursor:pointer' + (F ? ";background:var(--surface-2)" : "") + '">' +
'<td><span aria-hidden="true" style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--linha);vertical-align:-1px;margin-right:6px;background:' + i(E.cor) + '"></span>' + i(E.nome) +
(E.codigo ? "" : " " + (x ? x.pilula("pendente", "alerta") : "")) + '</td><td class="num">' + (t[E.id] || (v.daFamiliaOrigem(E) ? "pelo nome" : 0)) + "</td></tr>";
});
if (!y.length) z += '<tr><td colspan="2" class="muted">' + (s.length ? "Nada com esse filtro." : "Nenhum material ainda.") + "</td></tr>";
z += "</tbody></table>";
var A = d(), B = A && A.lista ? A.lista() : [];
var C = '<table class="tbl" data-mat="biblioteca-ra" style="width:100%"><tbody>';
B.filter(function (E) { return !w || v.chaveNome(E.nome).indexOf(w) >= 0; }).forEach(function (E) {
C += '<tr data-mat-ra="' + i(E.id) + '"><td><div>' + i(E.nome) + '</div><div style="display:flex;gap:4px;margin-top:4px">' +
'<button type="button" class="btn sm ghost" data-mat-acao="importar-ra" data-ra="' + i(E.id) + '" title="Trazer para o projeto">Usar</button>' +
'<button type="button" class="btn sm ghost" data-mat-acao="duplicar-ra" data-ra="' + i(E.id) + '" title="Criar uma cópia editável no projeto">Duplicar</button></div></td></tr>';
});
C += "</tbody></table>";
var D = B.length ? '<div style="max-height:320px;overflow:auto">' + C + "</div>" : '<p class="muted" style="margin:0">' + (A ? "Carregando a biblioteca RA…" : "A biblioteca RA não carregou.") + "</p>";
return (x ? x.secao({ titulo: "Do projeto", corpoHtml: z }) + x.secao({ titulo: "Biblioteca RA", sub: "Só leitura: use ou duplique", corpoHtml: D, id: "mat-sec-ra" }) : z + D);
},
_campo: function (s, t, u) {
return '<label class="mat-campo" style="display:flex;flex-direction:column;gap:2px;font-size:var(--t-peq,12.5px)"><span>' + i(s) + "</span>" + t + (u ? '<small class="muted">' + i(u) + "</small>" : "") + "</label>";
},
_inp: function (s, t, u) { return '<input type="text" data-mat-campo="' + s + '" value="' + i(t) + '"' + (u || "") + ">"; },
_sel2: function (s, t, u) { return '<select data-mat-campo="' + s + '">' + u.map(function (v) { return '<option value="' + i(v[0]) + '"' + (String(t) === String(v[0]) ? " selected" : "") + ">" + i(v[1]) + "</option>"; }).join("") + "</select>"; },
_editorHtml: function (s, t) {
var u = this, v = c(), w = a.Modulo, x = "";
var y = '<button type="button" class="btn sm" data-mat-acao="duplicar">Duplicar</button>' +
'<button type="button" class="btn sm" data-mat-acao="renomear">Renomear</button>' +
'<button type="button" class="btn sm" data-mat-acao="aplicar-sel" title="Põe este material nas peças selecionadas no modelo">Aplicar à seleção</button>' +
'<button type="button" class="btn sm" data-mat-acao="apagar"' + (t ? ' disabled title="Em uso em ' + t + ' peça(s): substitua antes de apagar"' : "") + ">Apagar</button>";
var z = w ? w.abas(o.map(function (H) { return { rotulo: H.rotulo, ativa: H.id === u._aba, attrs: 'data-mat-aba="' + H.id + '"' }; })) : "";
var A = "";
if (this._aba === "identidade") {
var B = v.validarCodigo(s.codigo);
A += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
this._campo("Nome", this._inp("nome", s.nome, ' maxlength="80" data-mat-nome')) +
this._campo("Classe", this._sel2("classe", s.classe, v.CLASSES.map(function (H) { return [H.id, H.nome]; }))) +
this._campo("Descrição", this._inp("descricao", s.descricao)) + this._campo("Marca", this._inp("marca", s.marca, ' maxlength="24"')) +
this._campo("Fabricante", this._inp("fabricante", s.fabricante)) + this._campo("Modelo", this._inp("modelo", s.modelo)) +
this._campo("Código de orçamento (SINAPI)", this._inp("codigo", s.codigo, ' inputmode="numeric" placeholder="vazio = pendente"'), s.codigo ? (B.ok && B.classe && a.SinapiMapa && a.SinapiMapa.classes[B.classe] ? "Classe: " + a.SinapiMapa.classes[B.classe].nome : "") : "Pendente: sem código, o orçamento não casa este material.") +
this._campo("Comentários", this._inp("comentarios", s.comentarios)) + "</div>";
} else if (this._aba === "graficos") {
var C = [""].concat(v.PADROES).map(function (H) { return [H, p[H] || H]; });
A += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
this._campo("Cor de sombreamento", '<input type="color" data-mat-campo="cor" value="' + i(s.cor) + '">', s.cor === s.apCor ? "a cor da peça no 3D (segue a cor da Aparência)" : "a cor da peça no 3D") +
this._campo("Transparência (%)", '<input type="number" min="0" max="100" step="5" data-mat-campo="transparencia" value="' + s.transparencia + '">', "0 opaco · 100 invisível") +
this._campo("Padrão de superfície", this._sel2("padraoSup", s.padraoSup, C)) + this._campo("Cor do padrão de superfície", '<input type="color" data-mat-campo="corSup" value="' + i(s.corSup) + '">') +
this._campo("Padrão de corte", this._sel2("padraoCorte", s.padraoCorte, C), "o preenchimento da peça cortada na planta e no corte") +
this._campo("Cor do padrão de corte", '<input type="color" data-mat-campo="corCorte" value="' + i(s.corCorte) + '">') + "</div>";
} else if (this._aba === "aparencia") {
var D = d(), E = D && D.lista ? D.lista() : [], F = s.apBase && D && D.material(s.apBase);
A += '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start;margin-bottom:12px">' +
'<canvas data-mat-prev width="240" height="180" role="img" aria-label="Prévia do material" style="width:240px;height:180px;border-radius:var(--raio,8px);border:1px solid var(--linha);display:block;background:var(--surface-2);flex:none"></canvas>' +
'<div style="flex:1;min-width:180px;display:flex;flex-direction:column;gap:8px">' +
'<div style="display:flex;gap:6px">' + [["esfera", "Esfera"], ["cubo", "Cubo"]].map(function (H) { return '<button type="button" class="btn sm' + (u._forma === H[0] ? " primary" : "") + '" data-mat-acao="forma" data-forma="' + H[0] + '">' + H[1] + "</button>"; }).join("") + "</div>" +
this._campo("Usar como base (biblioteca RA)", '<select data-mat-acao-base>' + '<option value="">' + i(F ? F.nome : "— escolha —") + "</option>" + E.map(function (H) { return '<option value="' + i(H.id) + '">' + i(H.nome) + "</option>"; }).join("") + "</select>", F ? "Base atual: " + F.nome + " (textura e óptica)" : "Sem base: os números são só os daqui") +
this._campo("Cor base", '<input type="color" data-mat-campo="apCor" value="' + i(s.apCor) + '">') +
'<p class="muted" style="font-size:var(--t-micro,11px);margin:0" data-mat-prev-txt>' + (this._THREE ? "Prévia rápida (sem simulação da luz); o render final usa estes números." : "Abra o 3D para ver a prévia.") + "</p>" +
'</div></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px">';
q.forEach(function (H) {
var I = v.FAIXA[H[0]];
A += u._campo(H[1], '<span style="display:flex;gap:6px;align-items:center"><input type="range" data-mat-campo="' + H[0] + '" min="' + I[0] + '" max="' + I[1] + '" step="' + H[3] + '" value="' + s[H[0]] + '" style="flex:1;min-width:0"><output data-mat-out="' + H[0] + '" style="min-width:36px;text-align:right;font-variant-numeric:tabular-nums">' + m(s[H[0]], 2) + "</output></span>", H[2]);
});
A += "</div>";
} else {
A += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
this._campo("Massa específica (kg/m³)", '<input type="text" inputmode="decimal" data-mat-campo="massa" value="' + (s.massa > 0 ? m(s.massa, 1) : "") + '" placeholder="vazio = sem massa">', s.massa > 0 ? "Fonte: " + (s.massaRef || "informado pelo usuário") : "Sem massa a peça não entra no peso (içamento) por este material.") +
this._campo("Peso específico", '<input type="text" readonly value="' + (s.massa > 0 ? m(s.massa * 9.80665 / 1000, 2) + " kN/m³" : "—") + '">', "massa × g (9,80665 m/s²)") +
'<div style="grid-column:1/-1"><button type="button" class="btn sm" data-mat-acao="massa-tabela">Buscar na tabela da NBR 6120</button></div></div>';
}
var G = z + '<div data-mat-aba-corpo="' + this._aba + '" style="padding-top:12px">' + A + "</div>";
x += w ? w.secao({ titulo: s.nome, sub: (t ? t + " peça(s) com este material" : v.daFamiliaOrigem(s) ? "Vale pelo nome, em toda família que usa este material" : "Sem uso no modelo") + (s.origem && /^ra:/.test(s.origem) ? " · da biblioteca RA" : ""), acoesHtml: y, corpoHtml: G, id: "mat-editor" }) : G;
return '<div data-mat="editor" data-mat-id="' + i(s.id) + '">' + x + "</div>";
},
_ligar: function (s) {
var t = this;
if (s._matLigado) return;
s._matLigado = true;
s.addEventListener("click", function (u) {
var v = u.target, w = v.closest ? v.closest("[data-mat-sel]") : null;
if (w) { t._sel = w.getAttribute("data-mat-sel"); t.pintar(); return; }
var x = v.closest ? v.closest("[data-mat-aba]") : null;
if (x) { t._aba = x.getAttribute("data-mat-aba"); t.pintar(); return; }
var y = v.closest ? v.closest("[data-mat-acao]") : null; if (!y || y.disabled) return;
t._acao(y.getAttribute("data-mat-acao"), y);
});
s.addEventListener("keydown", function (u) {
var v = u.target && u.target.getAttribute ? u.target.getAttribute("data-mat-sel") : null;
if (v && (u.key === "Enter" || u.key === " ")) { u.preventDefault(); t._sel = v; t.pintar(); }
});
s.addEventListener("input", function (u) {
var v = u.target, w = v.getAttribute && v.getAttribute("data-mat-campo");
if (v.hasAttribute && v.hasAttribute("data-mat-busca")) { t._busca = v.value; t._repintarLista(); return; }
if (!w || !(v.type === "range" || v.type === "color")) return;
var x = t.porId(t._sel); if (!x) return;
var y = JSON.parse(JSON.stringify(x)); y[w] = v.type === "range" ? Number(v.value) : v.value;
var z = s.querySelector('[data-mat-out="' + w + '"]'); if (z) z.textContent = m(v.value, 2);
if (t._aba === "aparencia") t._prevPintar(y);
});
s.addEventListener("change", function (u) {
var v = u.target;
if (v.hasAttribute && v.hasAttribute("data-mat-filtro")) { t._filtro = v.value; t.pintar(); return; }
if (v.hasAttribute && v.hasAttribute("data-mat-arquivo")) { t._lerArquivo(v); return; }
if (v.hasAttribute && v.hasAttribute("data-mat-acao-base")) { if (v.value) t.usarBase(t._sel, v.value); return; }
var w = v.getAttribute && v.getAttribute("data-mat-campo"); if (!w || !t._sel) return;
var x = v.value;
if (v.type === "range" || w === "transparencia") x = Number(v.value);
if (w === "massa") { var y = n(v.value); if (y !== null && (isNaN(y) || y <= 0 || y > c().MASSA_MAX)) { k("Massa específica inválida (kg/m³, até " + c().MASSA_MAX + ").", "aviso"); t.pintar(); return; } x = y; }
var z = {}; z[w] = x;
if (w === "massa") z.massaRef = x ? "informado pelo usuário" : "";
t.alterar(t._sel, z);
});
},
_aoMudarModelo: function () {
var s = this;
if (this._agendado || typeof setTimeout !== "function") return;
this._agendado = true;
setTimeout(function () {
s._agendado = false;
var t = typeof document !== "undefined" ? document.getElementById("bim-materiais") : null;
if (t && t.style.display !== "none" && s._corpo() && s._corpo().querySelector('[data-mat="tela"]')) s.pintar();
}, 0);
},
_repintarLista: function () {
var s = this._corpo(); if (!s) return;
var t = s.querySelector(".mat-col-lista"); if (!t) return;
t.innerHTML = this._listaHtml(this.lista(), c().contagem(this.estado() || {}));
},
_acao: function (s, t) {
var u = this, v = this.porId(this._sel);
if (s === "novo") return this.criar();
if (s === "duplicar" && v) return this.duplicar(v.id);
if (s === "duplicar-ra") return this.duplicarRA(t.getAttribute("data-ra"));
if (s === "importar-ra") return this.importarRA(t.getAttribute("data-ra"));
if (s === "importar-ra-sel") { var w = document.getElementById("mat-sec-ra"); if (w && w.scrollIntoView) w.scrollIntoView({ block: "start" }); l("Escolha na Biblioteca RA: Usar traz o material; Duplicar cria uma cópia editável."); return null; }
if (s === "da-familia") return this.daFamilia(this._selecao());
if (s === "renomear" && v) { this._aba = "identidade"; this.pintar(); var x = this._corpo().querySelector("[data-mat-nome]"); if (x) { x.focus(); x.select(); } return null; }
if (s === "apagar" && v) return this.apagar(v.id);
if (s === "exportar") return this.exportar();
if (s === "importar-json") { var y = this._corpo().querySelector("[data-mat-arquivo]"); if (y) y.click(); return null; }
if (s === "forma") { this._forma = t.getAttribute("data-forma") === "cubo" ? "cubo" : "esfera"; this.pintar(); return null; }
if (s === "aplicar-sel" && v) {
var z = this._selecao();
if (!z.length) { k("Selecione peças criadas no OrçaPRO (o IFC importado tem o material dele).", "aviso"); return null; }
if (this.aplicar(z, v.id)) l("\"" + v.nome + "\" em " + z.length + " peça(s) (Ctrl+Z desfaz)."); else k("O editor recusou.", "erro");
this.pintar(); return null;
}
if (s === "massa-tabela" && v) {
var A = c().massaPelaTabela(v.nome);
if (!A) { k("O nome \"" + v.nome + "\" não casa com a tabela da NBR 6120: informe a massa do fabricante.", "aviso"); return null; }
return this.alterar(v.id, { massa: A.massa, massaRef: A.ref });
}
if (s === "substituir") return this.dialogoSubstituir();
return null;
},
_lerArquivo: function (s) {
var t = this, u = s.files && s.files[0]; if (!u) return;
var v = new FileReader();
v.onload = function () { t.importarTexto(String(v.result || "")); s.value = ""; };
v.readAsText(u);
},
dialogoSubstituir: function () {
var s = this, t = this.lista(), u = c().contagem(this.estado() || {}), v = t.filter(function (z) { return u[z.id] > 0; });
if (!v.length) { k("Nenhuma peça do modelo usa material do projeto ainda.", "aviso"); return null; }
var w = this._sel && u[this._sel] > 0 ? this._sel : v[0].id;
var x = function (z, A) { return z.map(function (B) { return '<option value="' + i(B.id) + '"' + (B.id === A ? " selected" : "") + ">" + i(B.nome) + (u[B.id] ? " (" + u[B.id] + ")" : "") + "</option>"; }).join(""); };
var y = '<div data-mat="substituir" style="display:grid;gap:10px;font-size:var(--t-base,13px)">' +
'<label>Trocar <select data-mat-sub="de">' + x(v, w) + "</select></label>" +
'<label>por <select data-mat-sub="para"><option value="">&lt;Por categoria&gt;</option>' + x(t.filter(function (z) { return z.id !== w; }), (t.filter(function (z) { return z.id !== w; })[0] || {}).id) + "</select></label>" +
'<p class="muted" style="margin:0">Todas as peças com o primeiro passam a ter o segundo. Um Ctrl+Z desfaz tudo.</p></div>';
if (!a.UI || !a.UI.modal) return null;
a.UI.modal("Substituir em todo o modelo", y, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Substituir", classe: "primary", onClick: function () {
var z = document.querySelector('[data-mat-sub="de"]'), A = document.querySelector('[data-mat-sub="para"]');
var B = z ? z.value : "", C = A ? A.value : "";
a.UI.fecharModal(); s.substituir(B, C);
} }
]);
return true;
},
_prevMontar: function (s) {
var t = this._THREE; if (!t || !s) return null;
if (this._prev && this._prev.canvas === s) return this._prev;
var u;
if (this._prev) { u = this._prev.r; try { u.dispose(); } catch (Q) {} try { u.forceContextLoss(); } catch (Q) {} this._prev = null; }
try { u = new t.WebGLRenderer({ canvas: s, antialias: true, preserveDrawingBuffer: true, alpha: false }); } catch (Q) { return null; }
u.setPixelRatio(1); u.setSize(240, 180, false);
if (t.sRGBEncoding !== undefined && "outputEncoding" in u) u.outputEncoding = t.sRGBEncoding;
u.toneMapping = t.ACESFilmicToneMapping; u.toneMappingExposure = 1.05;
var v = new t.Scene(), w = new t.Scene();
var x = new t.SphereGeometry(20, 32, 16), y = [], z = x.attributes.position;
for (var A = 0; A < z.count; A++) { var B = z.getY(A) / 20, C = B > 0 ? 0.55 + 0.45 * B : 0.18 + 0.2 * (1 + B); y.push(C, C, C * (B > 0 ? 1.05 : 0.95)); }
x.setAttribute("color", new t.Float32BufferAttribute(y, 3));
w.add(new t.Mesh(x, new t.MeshBasicMaterial({ vertexColors: true, side: t.BackSide })));
[[6, 8, 6, 5, 3], [-8, 4, 2, 3, 6]].forEach(function (Q) { var R = new t.Mesh(new t.PlaneGeometry(Q[3], Q[4]), new t.MeshBasicMaterial({ color: 0xffffff, side: t.DoubleSide })); R.material.color.multiplyScalar(6); R.position.set(Q[0], Q[1], Q[2]); R.lookAt(0, 0, 0); w.add(R); });
var D = new t.PMREMGenerator(u), E = D.fromScene(w, 0.02);
v.environment = E.texture;
var F = document.createElement("canvas"); F.width = F.height = 64;
var G = F.getContext("2d"); for (var H = 0; H < 8; H++) for (var I = 0; I < 8; I++) { G.fillStyle = (H + I) % 2 ? "#c9ced6" : "#eef0f3"; G.fillRect(H * 8, I * 8, 8, 8); }
var J = new t.CanvasTexture(F); if (t.sRGBEncoding !== undefined) J.encoding = t.sRGBEncoding;
var K = new t.Mesh(new t.PlaneGeometry(9, 7), new t.MeshBasicMaterial({ map: J })); K.position.set(0, 0, -2.4); v.add(K);
var L = new t.DirectionalLight(0xffffff, 1.4); L.position.set(3, 4, 3); v.add(L);
var M = new t.MeshPhysicalMaterial({ color: 0xbfbfbf });
var N = new t.Mesh(new t.SphereGeometry(1, 64, 32), M), O = new t.Mesh(new t.BoxGeometry(1.35, 1.35, 1.35), M);
O.rotation.set(0.45, 0.7, 0); v.add(N); v.add(O);
var P = new t.PerspectiveCamera(35, 240 / 180, 0.1, 60); P.position.set(0, 0.5, 4.3); P.lookAt(0, 0, 0);
this._prev = { canvas: s, r: u, cena: v, cam: P, mat: M, esf: N, cubo: O, n: 0 };
return this._prev;
},
_prevPintar: function (s) {
var t = this._corpo(), u = t ? t.querySelector("[data-mat-prev]") : null;
var v = this._prevMontar(u); if (!v) return false;
var w = this._THREE, x = c().paraThree(s), y = v.mat;
y.color.set(x.color);
if (w.ColorManagement && w.ColorManagement.legacyMode !== false && y.color.convertSRGBToLinear) y.color.convertSRGBToLinear();
y.roughness = x.roughness; y.metalness = x.metalness; y.transmission = x.transmission; y.ior = x.ior;
y.clearcoat = x.clearcoat; y.clearcoatRoughness = x.clearcoatRoughness; y.thickness = x.thickness;
y.needsUpdate = true;
v.esf.visible = this._forma !== "cubo"; v.cubo.visible = this._forma === "cubo";
try { v.r.render(v.cena, v.cam); v.n++; } catch (z) { return false; }
u.setAttribute("data-mat-prev-n", String(v.n));
u.setAttribute("data-mat-prev-sig", [x.color, x.roughness, x.metalness, x.transmission, x.clearcoat, this._forma].join("|"));
return true;
}
};
a.BimMateriaisUI = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
