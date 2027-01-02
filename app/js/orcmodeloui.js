/*RA:cb6be435dcba102bba4474616fcd421d:f385e84ccf0b05b327ae961c8daa301a*/
(function (a) {
"use strict";
var b = "orcapro:bim:orcmodelo:v1";
function c(m) { return String(m == null ? "" : m).replace(/[&<>"]/g, function (n) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[n]; }); }
function d() { return a.Util; }
function e(m, n) { var o = d(); return o && o.fmtNum ? o.fmtNum(m, n == null ? 2 : n) : String(Math.round(Number(m || 0) * 100) / 100).replace(".", ","); }
function f(m) { var n = d(); return n && n.fmtMoeda ? n.fmtMoeda(m) : "R$ " + e(m, 2); }
function g(m, n, o) { try { if (a.UI && UI.toast) UI.toast(m, n || "info", o); } catch (p) {} }
function h(m, n) { m = String(m || ""); return m.length > n ? m.slice(0, n - 1) + "…" : m; }
function i(m) { var n = String(m || "").toLowerCase(); return n === "m2" ? "m²" : n === "m3" ? "m³" : n; }
function j(m, n, o, p) { return { id: m, rotulo: n, leitura: true, valor: o == null || o === "" ? "—" : o, motivo: p }; }
function k(m) { return (m || []).map(function (n) { return n.funcao + " " + e(n.h, n.h < 10 ? 2 : 1) + " h"; }).join(" · ") || "—"; }
var l = {
_prefs: null, _carregando: false, _t: null,
ativo: function () { try { return document.documentElement.getAttribute("data-visual") === "nova"; } catch (m) { return false; } },
prefs: function () {
if (!this._prefs) {
var m = {}; try { m = JSON.parse(localStorage.getItem(b) || "{}") || {}; } catch (n) { m = {}; }
this._prefs = { equipe: (m.equipe && typeof m.equipe === "object") ? m.equipe : {}, horasDia: m.horasDia > 0 && m.horasDia <= 24 ? +m.horasDia : 8, marmTabela: m.marmTabela === true, mobiliario: m.mobiliario === true };
}
return this._prefs;
},
gravarPrefs: function () { try { localStorage.setItem(b, JSON.stringify(this.prefs())); } catch (m) {} },
opcoes: function () {
var m = this.prefs(), n = { equipe: m.equipe, horasDia: m.horasDia, classeDe: a.SinapiMapa ? SinapiMapa.classeDe : null, mobiliario: m.mobiliario === true };
if (a.BIM && BIM.familiaCategoria) n.categoriaFamFases = function (o) { return BIM.familiaCategoria(o); };
try { if (a.BimP10UI && BimP10UI.ativo() && BimP10UI.fase) n.fase = BimP10UI.fase(); } catch (o) {}
try { if (m.marmTabela && a.MarmPrecos && a.MarmModulo && MarmModulo.liberado()) n.marmoraria = { tabela: MarmPrecos.tabela() }; } catch (o) {}
return n;
},
baseCarregada: function () { return !!(a.Analitico && Analitico.carregado); },
propria: function (m) {
var n = null; try { n = a.Bases && Bases.obter ? Bases.obter("PROPRIA", m) : null; } catch (o) { n = null; }
return n || (a.PropriasRA ? PropriasRA.obter(m) : null) || (a.MetalOrc && MetalOrc.Propria && MetalOrc.Propria.obter ? MetalOrc.Propria.obter(m) : null);
},
base: function () {
if (!this.baseCarregada() || !a.OrcModelo) return null;
return OrcModelo.baseComPreco(Analitico, a.Sinapi && Sinapi.obter ? Sinapi : null, { obter: this.propria });
},
rotuloBase: function () {
if (!this.baseCarregada()) return "base SINAPI analítica não carregada";
return "SINAPI analítico " + (Analitico.uf || "") + " " + (Analitico.competencia || "") + (Analitico.desonerado ? " (desonerado)" : "");
},
carregarBase: function (m) {
var n = this;
if (this.baseCarregada()) { if (m) m(); return; }
if (this._carregando) return;
if (!a.App || !App._prepararAnalitico || !a.Analitico || !Analitico.carregarArquivo) { g("O detalhamento SINAPI não está disponível nesta instalação.", "erro"); return; }
var o = App._prepararAnalitico();
if (!o || !o.alts || !o.alts.length) { g("Sem estado para a base SINAPI: escolha a UF em Tabelas de Preço e volte aqui.", "erro"); return; }
this._carregando = true; this.renderPainel(); this._repintarProps();
try { if (a.BimShell) BimShell.status("Carregando a base SINAPI analítica…"); } catch (p) {}
Analitico.carregarArquivo(o.alts).then(function () {
n._carregando = false; n.renderPainel(); n._repintarProps();
try { if (a.BimShell) BimShell.status("Base carregada: " + n.rotuloBase() + "."); } catch (p) {}
if (m) m();
})["catch"](function (p) {
n._carregando = false; n.renderPainel(); n._repintarProps();
if (p && p.message === "cancelado") return;
g("Não consegui carregar a base SINAPI analítica. Confira a internet ou baixe a base do estado em Tabelas de Preço.", "erro");
});
},
descricao: function (m) {
var n = a.Analitico && Analitico.obter ? Analitico.obter(m) : null; if (n) return n.descricao || "";
var o = a.Sinapi && Sinapi.obter ? Sinapi.obter(m) : null; return o ? o.descricao || "" : "";
},
rotuloCod: function (m) { var n = this.descricao(m); return m + (n ? " — " + h(n, 96) : ""); },
candidatos: function (m, n) {
var o = a.SinapiMapa, p = o && o.porClasse && o.porClasse[m] ? o.porClasse[m] : [];
if (!this.baseCarregada()) return p.slice();
var q = a.OrcModelo;
return p.filter(function (r) { var s = Analitico.obter(r); return !!s && (!n || !q || q.mesmaUnidade(s.unidade, n)); });
},
_opcoesCod: function (m, n, o) {
var p = this, q = m ? this.candidatos(m, n) : [];
if (o && q.indexOf(String(o)) < 0) q = [String(o)].concat(q);
return [{ id: "", rotulo: "— sem composição —" }].concat(q.map(function (r) { return { id: r, rotulo: p.rotuloCod(r) }; }));
},
_repintarProps: function () {
try {
var m = a.Gestao;
if (m && m._bimSelecao && /^edit:/.test(String(m._bimSelecao.uid || "")) && a.BimShell) BimShell.pintarProps(m._bimPropsPeca(m._bimSelecao));
} catch (n) {}
},
_linhaResultado: function (m, n) {
if (!n) return [];
var o = [];
if (n.status !== "ok") { o.push(j(m + ":st", "Situação", n.status === "pendente" ? "Pendente — código fora da base" : n.status === "unidade" ? "Unidade não bate" : n.status === "sem-base" ? "Base não carregada" : n.opcional ? "Fora do total: " + f(n.opcional.total) : n.status === "fora-escopo" ? "Fora do escopo da obra" : "Sem código", (n.avisos || []).join(" · "))); return o; }
o.push(j(m + ":q", "Quantidade", e(n.quantidade, 3) + " " + i(n.unidadeQto) + " × " + f(n.unitario.total)));
o.push(j(m + ":c", "Custo (MO / MAT / EQ)", f(n.custo.total) + " (" + f(n.custo.mo) + " / " + f(n.custo.mat) + " / " + f(n.custo.eq) + ")"));
o.push(j(m + ":h", "Horas", k(n.horas)));
return o;
},
_linhasResumo: function (m) {
if (!m || !m.resumo) return [];
var n = m.resumo, o = [j("orc:tot", "Total da peça", f(n.custo.total)), j("orc:tot-h", "Horas da peça", e(n.horasTotal, 1) + " h — " + k(n.horas))];
o.push(j("orc:dur", "Duração (equipe)", n.funcaoCritica ? e(n.prazoSequencialDias, 2) + " dia(s) — crítica: " + n.funcaoCritica + ", " + e(n.horasDia, 1) + " h/dia" : "—", "Pessoas por função e horas por dia: no painel Orçamento do modelo"));
o.push(j("orc:peso", "Peso", m.peso && m.peso.ok ? e(m.peso.kg, 1) + " kg" : "sem peso", m.peso && !m.peso.ok ? m.peso.motivo : (m.peso && m.peso.porMaterial ? m.peso.porMaterial.map(function (q) { return q.material + " " + e(q.kNm3, 1) + " kN/m³ (" + q.ref + ")"; }).join("; ") : "")));
var p = []; (m.linhas || []).forEach(function (q) { (q.avisos || []).forEach(function (r) { if (p.indexOf(r) < 0) p.push(r); }); });
p.slice(0, 4).forEach(function (q, r) { o.push(j("orc:av" + r, "Aviso", h(q, 90), q)); });
return o;
},
_botaoBase: function () {
var m = this;
return { id: "orc:carregar", rotulo: "Base SINAPI", tipo: "botao", rotuloBotao: this._carregando ? "Carregando…" : "Carregar a base", fn: function () { m.carregarBase(); } };
},
secoesFamilia: function (m) {
if (!this.ativo() || !a.BIM || !BIM.instanciaInfo || !a.OrcModelo) return [];
var n = BIM.instanciaInfo(m); if (!n || !n.avaliado || !n.avaliado.quantitativo) return [];
var o = this, p = n.avaliado, q = n.instancia, r = p.quantitativo, s = this.base();
var t = a.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(q.famId) : null;
var u = s ? OrcModelo.daFamilia(p, s, this.opcoes(), q.servicos) : null;
var v = [];
if (!s) v.push(this._botaoBase());
v.push(j("orc:cod", "Código", r.codigo ? r.codigo + (r.codigoOrigem === "tipo" ? " (do tipo)" : " (da família)") : "— sem código: troque o tipo ou edite a família"));
if (u && u.pecaDaInstancia) v.push(j("orc:inst", "Vale a composição desta peça", "a camada abaixo já traz a louça inteira; o código do tipo e os itens dele não somam"));
if (r.codigo) v.push(j("orc:desc", "Descrição", h(this.descricao(r.codigo) || r.descricao, 90), this.descricao(r.codigo)));
if (u) v = v.concat(this._linhaResultado("orc:p", u.linhas[0]));
else v.push(j("orc:q0", "Quantidade", e(r.quantidade, 3) + " " + i(r.unidade)));
var w = {}; (q.servicos || []).forEach(function (C) { var D = /^servico:(.+)$/.exec(C.medida); if (D) w[D[1]] = C; });
var x = {}; ((t && t.servicos) || []).forEach(function (C) { x[C.id] = C; });
(p.servicos || []).forEach(function (C) {
var D = x[C.id] || {}, E = w[C.id] ? w[C.id].codigo : C.codigo;
v.push({ id: "orc:fs:" + C.id, rotulo: C.descricao + " (" + e(C.quantidade, 2) + " " + i(C.unidade) + ")", tipo: "lista", valor: E || "", opcoes: o._opcoesCod(D.classe, C.unidade, E) });
if (u && E) { var F = u.linhas.filter(function (G) { return G.servico === C.id; })[0]; if (F) v = v.concat(o._linhaResultado("orc:fs:" + C.id, F)); }
});
var y = (q.servicos || []).map(function (C, D) { return { s: C, i: D }; }).filter(function (C) { return C.s.medida === "quantidade"; });
var z = a.SinapiMapa, A = "familia:" + ((t && t.categoria) || "generico");
y.forEach(function (C, D) {
var E = z ? z.classeDe(C.s.codigo) : null;
v.push({ id: "orc:cx:" + C.i, rotulo: "Camada " + (D + 1) + (E && z.classes[E] ? " — " + z.classes[E].nome : ""), tipo: "lista", valor: C.s.codigo, opcoes: o._opcoesCod(E, r.unidade, C.s.codigo) });
v.push({ id: "orc:cf:" + C.i, rotulo: "Camada " + (D + 1) + " — fator (faces)", tipo: "numero", passo: 1, valor: C.s.fator || 1 });
if (u) { var F = u.linhas.filter(function (G) { return G.servico === "inst" + D; })[0]; if (F) v = v.concat(o._linhaResultado("orc:cx:" + C.i, F)); }
v.push({ id: "orc:cr:" + C.i, rotulo: "Camada " + (D + 1), tipo: "botao", rotuloBotao: "Tirar", fn: function () { o.mudarFamilia(m, "orc:cr:" + C.i); o._repintarProps(); } });
});
var B = this._classesPorUnidade(z ? z.classesPara(r.unidade === "m2" && /parede/.test(A) ? "parede" : A) : [], r.unidade);
if (B.length) v.push({ id: "orc:cadd", rotulo: "Adicionar camada", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "— escolher —" }].concat(B.map(function (C) { return { id: C, rotulo: z.classes[C].nome }; })) });
v.push({ id: "orc:cdig", rotulo: "Camada por código", tipo: "texto", valor: "" });
if (u) v = v.concat(this._linhasResumo(u));
return [{ nome: "Orçamento", params: v }];
},
_classesPorUnidade: function (m, n) {
var o = a.SinapiMapa, p = a.OrcModelo;
return (m || []).filter(function (q) { var r = o && o.classes[q]; return r && r.medida !== null && (!n || !p || p.mesmaUnidade(r.un, n)); });
},
mudarFamilia: function (m, n, o) {
if (!a.BIM || !BIM.instanciaInfo || !BIM.elementoOrcar) return false;
var p = BIM.instanciaInfo(m); if (!p) return false;
var q = JSON.parse(JSON.stringify(p.instancia.servicos || [])), r = a.SinapiMapa, s;
if ((s = /^orc:fs:(.+)$/.exec(n))) {
q = q.filter(function (y) { return y.medida !== "servico:" + s[1]; });
if (String(o || "").trim()) q.push({ codigo: String(o).trim(), medida: "servico:" + s[1], fator: 1 });
} else if ((s = /^orc:cx:(\d+)$/.exec(n))) { if (q[+s[1]]) q[+s[1]].codigo = String(o || "").trim(); if (!q[+s[1]].codigo) q.splice(+s[1], 1); }
else if ((s = /^orc:cf:(\d+)$/.exec(n))) { var t = parseFloat(String(o).replace(",", ".")); if (q[+s[1]] && t > 0) q[+s[1]].fator = t; }
else if ((s = /^orc:cr:(\d+)$/.exec(n))) { q.splice(+s[1], 1); }
else if (n === "orc:cadd") {
var u = r && r.classes[o]; if (!u) return false;
var v = p.avaliado && p.avaliado.quantitativo ? p.avaliado.quantitativo.unidade : "", w = this.candidatos(o, v)[0];
if (!w) { g("Não há composição de \"" + u.nome + "\" em " + i(v) + " na base carregada.", "aviso"); return false; }
q.push({ codigo: w, medida: "quantidade", fator: u.fator || 1 });
} else if (n === "orc:cdig") {
var x = String(o || "").trim(); if (!x) return false;
q.push({ codigo: x, medida: "quantidade", fator: 1 });
} else return false;
return BIM.elementoOrcar(m, q);
},
_elemento: function (m) {
var n = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null; if (!n) return null;
var o = n.estado, p = (o.caixas || []).filter(function (s) { return s.id === m; })[0] || (o.coberturas || []).filter(function (s) { return s.id === m; })[0];
var q = !p && (o.volumes || []).filter(function (s) { return s.id === m; })[0];
if (q) return { el: q, tipo: q.categoria && q.categoria !== "generico" ? q.categoria : "volume", areaVaos: 0, volume: true };
if (!p) p = ["telhados", "bordas", "fundacoes"].map(function (s) { return (o[s] || []).filter(function (t) { return t && t.id === m; })[0]; }).filter(Boolean)[0] || null;
if (!p) return null;
var r = a.BimEdit && BimEdit.vaosDasParedes ? BimEdit.vaosDasParedes(o, BIM.familiaAvaliar) : {};
return { el: p, tipo: p.tipo || "cobertura", areaVaos: r[m] ? r[m].areaVaos : 0 };
},
MEDIDAS_VOLUME: ["volume", "area", "areaProjecao", "comprimento", "un", "kgPorM3"],
medidasPorTipo: function (m, n, o) {
if (n) return this.MEDIDAS_VOLUME;
return (a.OrcModelo && OrcModelo.medidasDaCategoria ? OrcModelo.medidasDaCategoria(m, o) : null) || ["area", "volume", "comprimento", "un"];
},
secoesElemento: function (m) {
if (!this.ativo() || !a.OrcModelo || !a.BimEdit) return [];
var n = this._elemento(m); if (!n) return [];
var o = this, p = n.el, q = this.base(), r = a.SinapiMapa, s = BimEdit.MEDIDAS_ORC, t = BimEdit.MEDIDAS_ROTULO;
var u = OrcModelo.daElemento(p, n.areaVaos, q, this.opcoes()), v = u.medidas || {};
var w = [];
if (!q) w.push(this._botaoBase());
w.push(j("orc:med", "Medidas", ["area", "volume", "comprimento", "areaForma"].filter(function (z) { return v[z] != null; }).map(function (z) { return t[z] + " " + e(v[z], 2) + " " + i(s[z]); }).join(" · ")));
var x = this.medidasPorTipo(n.tipo, n.volume, p).filter(function (z) { return z === "kgPorM3" ? v.volume != null : v[z] != null; });
(p.servicos || []).forEach(function (z, A) {
var B = r ? r.classeDe(z.codigo) : null, C = A === 0 ? "Principal" : "Serviço " + (A + 1);
var D = z.medida === "kgPorM3" ? "kg" : s[z.medida];
w.push({ id: "orc:ex:" + A, rotulo: C + (B && r.classes[B] ? " — " + r.classes[B].nome : ""), tipo: "lista", valor: z.codigo, opcoes: o._opcoesCod(B, D, z.codigo) });
w.push({ id: "orc:em:" + A, rotulo: C + " — medida", tipo: "lista", valor: z.medida, opcoes: x.map(function (E) { return { id: E, rotulo: t[E] + " (" + i(s[E]) + ")" }; }) });
w.push({ id: "orc:ef:" + A, rotulo: C + (z.medida === "kgPorM3" ? " — taxa (kg/m³)" : " — fator"), tipo: "numero", passo: z.medida === "kgPorM3" ? 5 : 1, valor: z.fator || 1 });
w = w.concat(o._linhaResultado("orc:ex:" + A, u.linhas[A]));
w.push({ id: "orc:ed:" + A, rotulo: C, tipo: "botao", rotuloBotao: "Tirar", fn: function () { o.mudarElemento(m, "orc:ed:" + A); o._repintarProps(); } });
});
var y = r ? r.classesPara(n.tipo).filter(function (z) { return r.classes[z].medida; }) : [];
if (y.length) w.push({ id: "orc:eadd", rotulo: (p.servicos || []).length ? "Adicionar serviço" : "Composição (tipo)", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "— escolher a classe —" }].concat(y.map(function (z) { return { id: z, rotulo: r.classes[z].nome }; })) });
w.push({ id: "orc:edig", rotulo: "Serviço por código", tipo: "texto", valor: "" });
w = w.concat(this._linhasResumo(u));
return [{ nome: "Orçamento", params: w }];
},
mudarElemento: function (m, n, o) {
if (!a.BIM || !BIM.elementoOrcar) return false;
var p = this._elemento(m); if (!p) return false;
var q = JSON.parse(JSON.stringify(p.el.servicos || [])), r = a.SinapiMapa, s = BimEdit.MEDIDAS_ORC, t;
if ((t = /^orc:ex:(\d+)$/.exec(n))) { if (!q[+t[1]]) return false; q[+t[1]].codigo = String(o || "").trim(); if (!q[+t[1]].codigo) q.splice(+t[1], 1); }
else if ((t = /^orc:em:(\d+)$/.exec(n))) { if (!q[+t[1]] || !BimEdit.medidaValida(o)) return false; q[+t[1]].medida = o; }
else if ((t = /^orc:ef:(\d+)$/.exec(n))) { var u = parseFloat(String(o).replace(",", ".")); if (!q[+t[1]] || !(u > 0)) return false; q[+t[1]].fator = u; }
else if ((t = /^orc:ed:(\d+)$/.exec(n))) { q.splice(+t[1], 1); }
else if (n === "orc:eadd") {
var v = r && r.classes[o]; if (!v || !v.medida) return false;
var w = v.medida === "kgPorM3" ? "kg" : s[v.medida], x = this.candidatos(o, w)[0];
if (!x) { g("Não há composição de \"" + v.nome + "\" na base carregada.", "aviso"); return false; }
q.push({ codigo: x, medida: v.medida, fator: v.medida === "kgPorM3" ? 1 : (v.fator || 1) });
if (v.medida === "kgPorM3") g("Armação: informe a TAXA de aço (kg/m³) do projeto estrutural no campo ao lado — o modelo não sabe a armadura.", "aviso", 8000);
} else if (n === "orc:edig") {
var y = String(o || "").trim(); if (!y) return false;
var z = { parede: "area", laje: "area", cobertura: "area", pilar: "volume", viga: "volume", telhado: "area", fundacao: "volume", borda: "comprimento" };
q.push({ codigo: y, medida: p.volume ? "volume" : (z[p.tipo] || "area"), fator: 1 });
} else return false;
return BIM.elementoOrcar(m, q);
},
mudar: function (m, n, o) {
var p = String(m || "").replace(/^edit:/, "");
if (/^orc:carregar$/.test(n)) { this.carregarBase(); return true; }
if (/^acab:/.test(n)) return this.mudarAmbiente(p, n, o);
var q = /^f\d+$/.test(p);
var r = q ? this.mudarFamilia(p, n, o) : this.mudarElemento(p, n, o);
if (r) this.aoMudarModelo();
return r;
},
_acab: {},
_ambiente: function (m) {
var n = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null; if (!n) return null;
var o = (n.estado.ambientes || []).filter(function (p) { return p && String(p.id) === String(m); })[0];
return o ? { a: o, estado: n.estado } : null;
},
ehAmbiente: function (m) { return !!this._ambiente(String(m || "").replace(/^edit:/, "")); },
_rascunho: function (m, n) {
var o = this._acab[m], p = a.BimAcabamento;
if (!o || !o.sujo) {
var q = {}; ((p && p.ACABS) || []).forEach(function (r) { q[r.campo] = n[r.campo] || ""; });
o = this._acab[m] = { servicos: JSON.parse(JSON.stringify(n.servicos || [])), textos: q, sujo: false, codMedida: (o && o.codMedida) || "areaPiso" };
}
return o;
},
_quant: function (m) {
var n = a.BimAcabamento; if (!n) return null;
var o = a.BimEdit && BimEdit.vaosDasParedes ? BimEdit.vaosDasParedes(m.estado, BIM.familiaAvaliar) : {};
return n.quantidades(m.estado, { avaliarFam: BIM.familiaAvaliar, vaos: o }).porId[String(m.a.id)] || null;
},
_opcoesItem: function (m, n) {
var o = this, p = a.SinapiMapa, q = a.BimEdit && BimEdit.MEDIDAS_AMBIENTE ? BimEdit.MEDIDAS_AMBIENTE[m.medida] : "", r = {}, s = [{ id: "", rotulo: "— sem composição —" }];
if (n) { r[n] = 1; s.push({ id: String(n), rotulo: o.rotuloCod(n) }); }
m.classes.forEach(function (t) {
var u = p && p.classes[t] ? p.classes[t].nome : t;
o.candidatos(t, q).forEach(function (v) { if (r[v]) return; r[v] = 1; s.push({ id: v, rotulo: o.rotuloCod(v), grupo: u }); });
});
return s;
},
secoesAmbiente: function (m) {
if (!this.ativo() || !a.OrcModelo || !a.BimAcabamento || !a.BimEdit) return [];
var n = this._ambiente(m); if (!n) return [];
var o = this, p = BimAcabamento, q = n.a, r = this._rascunho(String(m), q), s = this.base(), t = this._quant(n), u = [];
if (!s) u.push(this._botaoBase());
u.push(j("acab:q", "Quantidades", p.resumoTexto(t, function (A) { return e(A, 2); }), t && t.portas && t.portas.length ? "Rodapé sem " + t.portas.length + " porta(s): " + t.portas.map(function (A) { return e(A.largura, 2) + " m"; }).join(", ") : ""));
p.ACABS.forEach(function (A) { u.push({ id: "acab:tx:" + A.campo, rotulo: A.nome, tipo: "texto", valor: r.textos[A.campo] || "" }); });
var v = OrcModelo.daAmbiente({ nome: q.nome, servicos: r.servicos }, t, s, this.opcoes()).linhas;
p.ITENS.forEach(function (A) {
var B = [];
r.servicos.forEach(function (C, D) { if (p.itemDoServico(C) === A) B.push(D); });
B.forEach(function (C, D) {
var E = r.servicos[C], F = A.rotulo + (B.length > 1 ? " " + (D + 1) : "") + (E.rotulo && E.rotulo !== A.rotulo ? " (" + String(E.rotulo).replace(/^[^—]*—\s*/, "") + ")" : "");
u.push({ id: "acab:sv:" + C, rotulo: F + " — composição", tipo: "lista", valor: E.codigo, opcoes: o._opcoesItem(A, E.codigo) });
var G = v.filter(function (H) { return H.servico === "a" + C; })[0];
if (G) u = u.concat(o._linhaResultado("acab:sv:" + C, G));
u.push({ id: "acab:rm:" + C, rotulo: F, tipo: "botao", rotuloBotao: "Tirar", fn: function () { o.mudarAmbiente(m, "acab:rm:" + C); o._repintarProps(); } });
});
if (!B.length || A.id === "parede") u.push({ id: "acab:add:" + A.id, rotulo: A.rotulo + (B.length ? " — mais uma camada" : " — composição"), tipo: "lista", valor: "", opcoes: o._opcoesItem(A, null) });
});
var w = a.BimRevestCena, x = w && w.partesDe ? w.partesDe(q) : [];
x.forEach(function (A, B) {
var C = t && t.partesPiso ? t.partesPiso.filter(function (F) { return F.id === A.id; })[0] : null, D = "Parte do piso " + (B + 1);
u.push(j("acab:pt:m:" + A.id, D, A.material + (C ? " — " + e(C.area, 2) + " m²" : "")));
u.push({ id: "acab:parte:cod:" + A.id, rotulo: D + " — composição", tipo: "lista", valor: A.codigo || "", opcoes: o._opcoesItem(p.itemPorId("piso"), A.codigo || null) });
var E = v.filter(function (F) { return F.servico === "parte:" + A.id; })[0];
if (E && A.codigo) u = u.concat(o._linhaResultado("acab:pt:" + A.id, E));
u.push({ id: "acab:pt:ed:" + A.id, rotulo: D, tipo: "botao", rotuloBotao: "Editar área", fn: function () { if (a.BimDelimitaUI) a.BimDelimitaUI.abrir({ id: q.id, face: "topo", camada: A.id, regiao: 0, comodo: true }); } });
u.push({ id: "acab:pt:rm:" + A.id, rotulo: D, tipo: "botao", rotuloBotao: "Remover parte", fn: function () { o.removerParte(m, A.id); } });
});
if (a.ParedeCebola && ParedeCebola.receitas) u.push({ id: "acab:receita", rotulo: "Camadas da parede (Parede-Cebola)", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "— escolher a receita —" }].concat(ParedeCebola.receitas().map(function (A) { return { id: A.id, rotulo: A.rotulo }; })) });
u.push({ id: "acab:cmed", rotulo: "Serviço por código — medida", tipo: "lista", valor: r.codMedida, opcoes: Object.keys(p.MEDIDAS).map(function (A) { return { id: A, rotulo: p.MEDIDAS[A].rotulo }; }) });
u.push({ id: "acab:cod", rotulo: "Serviço por código", tipo: "texto", valor: "" });
var y = 0, z = 0; v.forEach(function (A) { if (A.status === "ok") { y += A.custo.total; z++; } });
u.push(j("acab:tot", "Total do ambiente", z ? f(y) : "—"));
u.push(j("acab:st", "Situação", r.sujo ? "Rascunho — clique Aplicar por ambiente" : (r.servicos.length ? "Aplicado (" + r.servicos.length + " serviço(s))" : "Sem acabamento aplicado")));
u.push({ id: "acab:aplicar", rotulo: "Acabamentos", tipo: "botao", rotuloBotao: "Aplicar por ambiente", fn: function () { o.aplicarAmbiente(m); } });
return [{ nome: "Acabamentos", params: u }];
},
_gravarPartes: function (m, n) {
var o = this._ambiente(m), p = a.BimRevestCena; if (!o || !p || !a.BIM || !BIM.b2Op) return false;
var q = n(p.partesDe(o.a).map(function (r) { var s = {}, t; for (t in r) s[t] = r[t]; return s; }));
if (!BIM.b2Op({ op: "ajustarAmbiente", id: o.a.id, campos: { partesPiso: q.length ? q : null } })) { g("O editor recusou a mudança do ambiente.", "erro"); return false; }
this.aoMudarModelo(); this._repintarProps();
return true;
},
removerParte: function (m, n) { return this._gravarPartes(m, function (o) { return o.filter(function (p) { return p.id !== n; }); }); },
mudarAmbiente: function (m, n, o) {
var p = this._ambiente(m), q = a.BimAcabamento; if (!p || !q) return false;
var r = /^acab:parte:cod:(.+)$/.exec(n);
if (r) return this._gravarPartes(m, function (A) { A.forEach(function (B) { if (B.id !== r[1]) return; var C = String(o == null ? "" : o).trim(); if (C) B.codigo = C.slice(0, 24); else delete B.codigo; }); return A; });
var s = this._rascunho(String(m), p.a), t = s.servicos, u, v = String(o == null ? "" : o).trim();
function w(A) { for (var B = 0; B < q.ITENS.length; B++) if (q.ITENS[B].medida === A) return q.ITENS[B]; return null; }
if ((u = /^acab:sv:(\d+)$/.exec(n))) { if (!t[+u[1]]) return false; if (v) t[+u[1]].codigo = v; else t.splice(+u[1], 1); }
else if ((u = /^acab:rm:(\d+)$/.exec(n))) { if (!t[+u[1]]) return false; t.splice(+u[1], 1); }
else if ((u = /^acab:add:(\w+)$/.exec(n))) { var x = q.itemPorId(u[1]); if (!x || !v) return false; t.push({ codigo: v, medida: x.medida, fator: 1, acab: x.acab, rotulo: x.rotulo }); }
else if ((u = /^acab:tx:(\w+)$/.exec(n))) { s.textos[u[1]] = v; }
else if (n === "acab:cmed") { if (!q.MEDIDAS[v]) return false; s.codMedida = v; return true; }
else if (n === "acab:cod") { if (!v) return false; var y = w(s.codMedida) || q.ITENS[0]; t.push({ codigo: v, medida: y.medida, fator: 1, acab: y.acab, rotulo: y.rotulo }); }
else if (n === "acab:receita") {
if (!v || !a.ParedeCebola) return false;
var z = ParedeCebola.camadasAmbiente(v, a.App && App._fontesExcluidas ? { excluirFontes: App._fontesExcluidas() } : undefined);
s.servicos = t = t.filter(function (A) { return A.medida !== "areaParede"; }).concat(z.servicos);
if (z.pendentes.length) g("Parede-Cebola: " + z.pendentes.length + " camada(s) sem composição — " + z.pendentes.map(function (A) { return A.camada + " (" + A.motivo + ")"; }).join("; ") + ". Escolha à mão ou deixe de fora.", "aviso", 9000);
} else return false;
if (t.length > 16) { t.splice(16); g("No máximo 16 serviços por ambiente.", "aviso"); }
s.sujo = true;
return true;
},
aplicarAmbiente: function (m) {
var n = this._ambiente(m), o = a.BimAcabamento; if (!n || !o || !a.BIM || !BIM.b2Op) return false;
var p = this, q = this._rascunho(String(m), n.a), r = {};
o.ACABS.forEach(function (t) {
var u = String(q.textos[t.campo] || "").trim();
if (!u) { var v = q.servicos.filter(function (w) { return w.acab === t.id || (!w.acab && w.medida === t.medida); })[0]; if (v) u = h(p.descricao(v.codigo) || "", 120); }
r[t.campo] = u;
});
var s = o.opAplicar(n.a.id, q.servicos, r);
if (!s.ok) { g(s.motivo, "erro"); return false; }
if (!BIM.b2Op(s.op)) { g("O editor recusou a mudança do ambiente.", "erro"); return false; }
q.sujo = false; delete this._acab[String(m)];
try { if (a.BimShell) BimShell.status("Acabamentos aplicados ao ambiente " + ((n.a.nome || "Ambiente") + " " + (a.BimAmbiente && BimAmbiente.numero ? BimAmbiente.numero(n.a) || "" : "")).trim() + ": " + s.op.campos.servicos.length + " serviço(s) — as linhas estão no Orçamento do modelo (Ctrl+Z desfaz)."); } catch (t) {}
this.aoMudarModelo(); this._repintarProps();
return true;
},
calcular: function () {
var m = this.base(), n = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null;
if (!m || !n || !a.OrcModelo) return null;
var o = OrcModelo.doModelo(n.estado, BIM.familiaAvaliar, m, this.opcoes());
this._pedirMercado(o);
return o;
},
calcularPassos: function () {
var m = this.base(), n = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null;
return m && n && a.OrcModelo ? OrcModelo.doModeloPassos(n.estado, BIM.familiaAvaliar, m, this.opcoes()) : null;
},
_pedirMercado: function (m) {
var n = this;
var o = a.Carregar, p = m && (m.elementos || []).some(function (q) { return (q.linhas || []).some(function (r) { return r && r.faltaMercado; }); });
if (p && !a.HidPrecoMercado && !this._hidroPedido && o && o.grupo && o.temGrupo && o.temGrupo("hidro")) {
this._hidroPedido = true;
o.grupo("hidro").then(function () { n.aoMudarModelo(); }, function () { n._hidroPedido = false; });
}
},
aoMudarModelo: function () {
var m = this; clearTimeout(this._t);
if (a.OrcVivoUI) OrcVivoUI.aoMudarModelo();
this._t = setTimeout(function () { var n = document.getElementById("bim-orcmod"); if (n && n.style.display !== "none") m.renderPainel(); }, 150);
},
_css: function () {
if (document.getElementById("om-css")) return;
var m = document.createElement("style"); m.id = "om-css";
m.textContent = "#bim-orcmod-corpo{font-size:12.5px}.om-cab{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-bottom:8px}" +
".om-base{opacity:.8}.om-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:6px 0}" +
".om-card{border:1px solid rgba(127,127,127,.35);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}.om-card b{font-size:16px}.om-card span{opacity:.75;font-size:11.5px}" +
".om-mmq{opacity:.85;margin:2px 0 8px}.om-tab-env{overflow-x:auto}#bim-orcmod .om-tab{width:100%}#bim-orcmod .om-tab td,#bim-orcmod .om-tab th{padding:4px 8px}#bim-orcmod .om-tab .om-n{text-align:right;font-variant-numeric:tabular-nums}.om-tab td.om-d small{display:block;opacity:.7;font-size:10.5px;margin-top:1px}.om-tab td,.om-tab th{padding:3px 5px;font-size:12px;vertical-align:top;white-space:nowrap}" +
".om-tab td.om-d{white-space:normal;min-width:150px}.om-tab td.om-d span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:11px;line-height:1.3;text-transform:none}" +
"#bim-orcmod .om-eq{width:100%}#bim-orcmod .om-eq td{padding:3px 6px;font-size:12px;white-space:nowrap}#bim-orcmod .om-eq td:first-child{white-space:normal}" +
".om-sec{margin-top:10px}.om-eq input{width:52px}.om-hd input{width:52px}.om-nota{font-size:11.5px;margin:4px 0}.om-pend ul{margin:4px 0;padding-left:18px}" +
".om-acoes{display:flex;gap:6px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap}" +
".om-disc{border:1px solid rgba(127,127,127,.35);border-radius:10px;margin:6px 0;overflow:hidden}.om-disc>summary{display:flex;gap:8px;align-items:center;padding:8px 10px;cursor:pointer;list-style:none}.om-disc>summary::-webkit-details-marker{display:none}" +
".om-disc>summary b{flex:1;min-width:0}.om-disc>summary span{white-space:nowrap}.om-disc .om-pct{opacity:.75;font-size:11.5px;width:44px;text-align:right}.om-disc>summary:before{content:'';border:4px solid transparent;border-left-color:currentColor;opacity:.6}.om-disc[open]>summary:before{transform:rotate(90deg)}" +
".om-barra{height:3px;background:rgba(127,127,127,.18)}.om-barra i{display:block;height:100%;background:var(--verde,#2e9e5b)}.om-et{display:flex;justify-content:space-between;gap:8px;padding:7px 10px 3px;font-weight:600}.om-disc .om-tab{margin:0 0 4px}";
document.head.appendChild(m);
},
_disciplinasHtml: function (m) {
var n = OrcModelo.porDisciplina(m, this.opcoes()), o = {}, p = [], q = m.resumo.custo.total, r = this._abertas || (this._abertas = {}), s = "";
n.forEach(function (t) {
var u = t.porComposicao.filter(function (v) { return v.status === "ok"; }); if (!u.length) return;
if (!o[t.disciplina]) { o[t.disciplina] = { total: 0, etapas: [] }; p.push(t.disciplina); }
o[t.disciplina].total += t.custo.total; o[t.disciplina].etapas.push({ nome: t.nome, total: t.custo.total, linhas: u });
});
p.forEach(function (t) {
var u = o[t], v = q > 0 ? 100 * u.total / q : 0;
s += '<details class="om-disc" data-om-disc="' + c(t) + '"' + (r[t] ? " open" : "") + '><summary><b>' + c(t) + '</b><span data-om="disc-total">' + f(u.total) + '</span><span class="om-pct">' + e(v, 1) + '%</span></summary><div class="om-barra"><i style="width:' + Math.min(100, Math.max(0, v)).toFixed(1) + '%"></i></div>';
u.etapas.forEach(function (w) {
s += '<div class="om-et"><span>' + c(w.nome.replace(/^(Hidrossanitário|Elétrica): (.)/, function (x, y, z) { return z.toUpperCase(); })) + '</span><span>' + f(w.total) + '</span></div><div class="om-tab-env"><table class="tbl om-tab"><thead><tr><th>Código</th><th>Descrição</th><th class="om-n">Qtd</th><th class="om-n">Unit.</th><th class="om-n">Total</th></tr></thead><tbody>';
w.linhas.forEach(function (x) {
s += '<tr data-om-linha="' + c(x.codigo) + '"' + (x.bloco ? ' data-om-bloco="' + c(x.bloco) + '"' : "") + '><td>' + c(x.codigo) + '</td><td class="om-d" title="' + c(x.descricao) + '"><span>' + (x.bloco === "demolicao" ? "<b>Demolição</b> · " : "") + c(x.descricao) + '</span><small title="' + c(k(x.horas)) + '">' + e(x.horasTotal, 1) + " h · " + e(x.duracaoDias, 2) + " dia(s) · " + x.elementos.length + ' peça(s)</small></td><td class="om-n">' + e(x.quantidade, 2) + " " + c(i(x.unidade)) + '</td><td class="om-n">' + (x.quantidade > 0 ? f(x.custo.total / x.quantidade) : "—") + '</td><td class="om-n">' + f(x.custo.total) + "</td></tr>";
});
s += "</tbody></table></div>";
});
s += "</details>";
});
return s;
},
renderPainel: function () {
var m = document.getElementById("bim-orcmod-corpo"); if (!m) return;
this._css();
var n = this, o = "";
o += '<div class="om-cab"><span class="om-base" data-om="base">' + c(this.rotuloBase()) + "</span>" +
(this.baseCarregada() ? "" : '<button class="btn sm primary" data-om="carregar"' + (this._carregando ? ' disabled title="A base está carregando, aguarde."' : "") + ">" + (this._carregando ? "Carregando…" : "Carregar a base SINAPI") + "</button>") + "</div>";
var p = this.calcular();
if (!p) {
o += '<p class="muted" style="font-size:12.5px">' + (this.baseCarregada() ? "Abra o BIM e modele: paredes, lajes, pilares, vigas, coberturas e famílias criadas aqui entram no orçamento." : "O orçamento do modelo usa a base SINAPI ANALÍTICA do estado (insumos, horas de cada função). Carregue-a para ver custo, horas e prazo.") + "</p>";
m.innerHTML = o; this._ligar(m); return;
}
var q = p.resumo, r = this.prefs();
o += '<div class="om-cards">' +
'<div class="om-card"><b data-om="total">' + f(q.custo.total) + '</b><span>custo direto (sem BDI)</span></div>' +
'<div class="om-card"><b data-om="horas">' + e(q.horasTotal, 1) + ' h</b><span>de mão de obra</span></div>' +
'<div class="om-card"><b data-om="prazo">' + e(q.prazoParaleloDias, 1) + "–" + e(q.prazoSequencialDias, 1) + ' dias</b><span>em paralelo – em sequência</span></div>' +
'<div class="om-card"><b data-om="peso">' + e(p.peso.kg / 1000, 2) + ' t</b><span>' + p.peso.comPeso + " peça(s) com peso" + (p.peso.semPeso ? ", " + p.peso.semPeso + " sem" : "") + "</span></div></div>";
o += '<div class="om-mmq">MO ' + f(q.custo.mo) + " · MAT " + f(q.custo.mat) + " · EQ " + f(q.custo.eq) + "</div>";
var s = p.porComposicao.filter(function (w) { return w.status === "ok"; });
o += this._disciplinasHtml(p);
if (!s.length) o += '<p class="muted">Nenhuma peça com composição ainda. Escolha a composição em Propriedades › Orçamento.</p>';
if (q.horas.length) {
o += '<div class="om-sec"><b>Equipe</b> <label class="om-hd">horas/dia <input type="number" min="1" max="24" step="0.5" data-om="hd" value="' + r.horasDia + '"></label><table class="tbl om-eq"><tbody>';
q.horas.forEach(function (w) {
o += '<tr><td>' + c(w.funcao) + "</td><td>" + e(w.h, 1) + ' h</td><td><input type="number" min="1" step="1" data-om-eq="' + c(w.chave) + '" value="' + w.pessoas + '" aria-label="pessoas — ' + c(w.funcao) + '"> pessoa(s)</td><td>' + e(w.dias, 2) + " dia(s)" + (w.funcao === q.funcaoCritica ? " · crítica" : "") + "</td></tr>";
});
o += '</tbody></table><p class="muted om-nota">Em paralelo: cada função sem esperar a outra (o piso). Em sequência: um serviço depois do outro (o teto). A sequência real é a do cronograma.</p></div>';
}
if (p.fases) {
var t = p.fases;
o += '<div class="om-sec" data-om="fases"><b>Reforma — fase "' + c(t.fase) + '"</b><div class="om-nota">Construção: <b data-om="fase-construcao">' + f(t.construcao) + '</b> · Demolição: <b data-om="fase-demolicao">' + f(t.demolicao) + "</b> (" + t.demolidos.length + " peça(s))</div>" +
(t.existentes.length ? '<div class="om-nota" data-om="fase-existentes">Existente, fora do orçamento (' + t.existentes.length + "): " + c(t.existentes.map(function (w) { return w.rotulo; }).join(", ")) + "</div>" : "") + "</div>";
}
if (p.pendenciasPreco && p.pendenciasPreco.length) {
o += '<div class="om-sec om-pend" data-om="pendencias-preco"><b>Preço provisório — cotar com o fornecedor (' + p.pendenciasPreco.length + ")</b><ul>" +
p.pendenciasPreco.map(function (w) { return "<li><b>" + c(w.codigo) + "</b> " + c(h(w.descricao.split(" — PREÇO PROVISÓRIO")[0], 90)) + " — " + f(w.custo.total) + " — " + c(w.provisorio.motivo) + "</li>"; }).join("") + "</ul></div>";
}
var u = p.pendencias.filter(function (w) { return w.semPrecoBase && w.status === "pendente" && w.quantidade > 0; });
var v = p.pendencias.filter(function (w) { return u.indexOf(w) < 0; });
if (u.length) {
o += '<div class="om-sec om-pend" data-om="sem-preco"><b>Entram no orçamento SEM PREÇO (' + u.length + ") — o total acima não as contém</b><ul>" +
u.map(function (w) { return "<li><b>" + c(h(w.descricao, 70)) + "</b> — " + e(w.quantidade, 2) + " " + c(i(w.unidade)) + " — " + c((w.avisos || [])[0] || w.status) + "</li>"; }).join("") + "</ul></div>";
}
if (v.length) {
o += '<div class="om-sec om-pend" data-om="pendencias"><b>Fora do orçamento (' + v.length + ")</b><ul>";
v.forEach(function (w) { o += "<li" + (w.quantidade > 0 ? ' data-om-pend-qtd="' + c(String(w.quantidade)) + '"' : "") + "><b>" + c(w.codigo || "sem código") + "</b> " + c(h(w.descricao, 70)) + (w.quantidade > 0 ? " — " + e(w.quantidade, 2) + " " + c(i(w.unidade)) : "") + " — " + w.elementos.length + " peça(s): " + c((w.avisos || [])[0] || w.status) + "</li>"; });
o += "</ul></div>";
}
if (p.foraEscopo && p.foraEscopo.length) {
o += '<div class="om-sec" data-om="fora-escopo"><b>Fora do escopo da obra (' + p.foraEscopo.length + ")</b><ul>";
p.foraEscopo.forEach(function (w) { o += "<li>" + c(h(String(w.descricao || "").replace(/^Fora do escopo da obra — /, ""), 90)) + " — " + w.elementos.length + " peça(s)</li>"; });
o += "</ul></div>";
}
o += this._secMobiliario(p, r);
try {
if (a.MarmModulo && MarmModulo.liberado() && a.MarmorariaUI && MarmorariaUI.bancadas().length)
o += '<div class="om-sec" data-om="marm-sec"><label><input type="checkbox" data-om="marm"' + (r.marmTabela ? " checked" : "") + '> Bancadas de pedra: usar a <b>tabela de preços da marmoraria</b> (no lugar da composição de cada bancada — não soma as duas)</label></div>';
} catch (w) {}
o += '<div class="om-acoes"><button class="btn sm" data-om="atualizar">Atualizar</button><button class="btn sm" data-om="planilha"' + (s.length || u.length ? "" : ' disabled title="Nenhum serviço está pronto para a planilha."') + '>Baixar planilha (.xlsx)</button><button class="btn sm primary" data-om="enviar"' + (s.length || u.length ? "" : ' disabled title="Nenhum serviço está pronto para enviar ao orçamento."') + ">Enviar ao orçamento da obra</button></div>";
m.innerHTML = o;
this._ultimo = p;
this._ligar(m);
},
_secMobiliario: function (m, n) {
var o = m.opcionais || [], p = n.mobiliario ? m.porComposicao.filter(function (t) { return t.status === "ok" && !!t.grupoLigado; }) : [], q = o.length ? o : p, r = 0, s = 0;
if (!q.length) return "";
q.forEach(function (t) { r += t.elementos.length; s += t.opcional ? t.opcional.total : t.custo.total; });
return '<div class="om-sec" data-om="mob-sec"><label><input type="checkbox" data-om="mobiliario"' + (n.mobiliario ? " checked" : "") + "> <b>Mobiliário e eletrodomésticos</b>: " + r + (r === 1 ? " peça, " : " peças, ") + '<b data-om="mob-valor">' + f(s) + "</b>. " +
(n.mobiliario ? "Já somado no total da obra." : "Fora do total da obra. Marque para somar.") + "</label><details><summary>Ver as peças</summary><ul>" +
q.map(function (t) { return "<li>" + c(h(String(t.descricao || "").replace(/ - FORNECIMENTO E INSTALAÇÃO.*$/, ""), 80)) + ": " + e(t.quantidade, 2) + " " + c(i(t.unidade)) + ", " + f(t.opcional ? t.opcional.total : t.custo.total) + "</li>"; }).join("") + "</ul></details></div>";
},
_ligar: function (m) {
var n = this;
m.onclick = function (o) {
var p = o.target.closest ? o.target.closest("[data-om]") : null; if (!p || p.tagName === "INPUT") return;
var q = p.getAttribute("data-om");
if (q === "carregar") n.carregarBase();
else if (q === "atualizar") n.renderPainel();
else if (q === "enviar") n.enviar();
else if (q === "planilha") n.baixarPlanilha();
};
if (!m._omToggle) { m._omToggle = true; m.addEventListener("toggle", function (o) { var p = o.target && o.target.getAttribute && o.target.getAttribute("data-om-disc"); if (p) (n._abertas = n._abertas || {})[p] = !!o.target.open; }, true); }
m.onchange = function (o) {
var p = o.target, q = n.prefs(), r = parseFloat(String(p.value).replace(",", "."));
if (p.getAttribute("data-om") === "marm") q.marmTabela = !!p.checked;
else if (p.getAttribute("data-om") === "mobiliario") q.mobiliario = !!p.checked;
else if (p.getAttribute("data-om") === "hd") { if (r > 0 && r <= 24) q.horasDia = r; }
else if (p.getAttribute("data-om-eq")) { if (r >= 1) q.equipe[p.getAttribute("data-om-eq")] = Math.round(r); }
else return;
n.gravarPrefs(); n.renderPainel(); n._repintarProps();
};
},
enviar: function () {
var m = a.BimInstUI, n = this, o = null;
try { o = a.BIM && BIM.editarEstado ? BIM.editarEstado() : null; } catch (D) { o = null; }
if (m && m.esperaConferencia && m.esperaConferencia(o && o.estado, function () { n.enviar(); })) return;
var p = a.HidCalcUI, q = p && p.travaDn ? p.travaDn() : null;
if (q && q.bloqueia) {
var r = this;
if (!p.porta || !p.porta(function () { r.enviar(); }, "enviar ao orçamento")) g(q.texto, "aviso");
return;
}
var s = this, t = this.calcular();
if (!t) { g("Carregue a base SINAPI primeiro.", "aviso"); return; }
var u = OrcModelo.paraOrcamento(t, { nomeEtapa: "Modelo BIM — orçamento pelo modelo", porDisciplina: true, opcoes: this.opcoes() });
var v = a.Auth && Auth.limite ? Auth.limite("limiteItensPorOrcamento") : Infinity;
if (u.itens.length > v) { var w = OrcModelo.paraOrcamento(t, { nomeEtapa: "Modelo BIM — orçamento pelo modelo" }); if (w.itens.length <= v) u = w; }
if (!u.itens.length) { g("Nada para lançar: nenhuma peça tem composição orçada.", "aviso"); return; }
var x = a.Gestao, y = null;
try { y = x && x._bimSel ? Store.obter(Auth.empresaId(), "obras", x._bimSel) : null; } catch (D) {}
var z = []; try { z = (Store.listarOrcamentos(Auth.empresaId()) || []).filter(function (D) { return D && D.origemBim && D.origemBim.obraId === (x && x._bimSel || null); }); } catch (D) {}
var A = 0; t.porComposicao.forEach(function (D) { if (D.status === "ok" && D.quantidade > 0 && D.custo) A += D.custo.total; });
var B = u.itens.filter(function (D) { return D.semPreco; }).length;
var C = '<p style="font-size:13px">Vai ser criado um <b>orçamento novo</b>' + (y ? " para a obra <b>" + c(y.nome) + "</b>" : "") + " com <b>" + u.itens.length + " composição(ões)</b> do modelo — " + f(A) + (B ? " (parcial)" : "") + " de custo direto na base " + c(this.rotuloBase()) + ". O BDI e as condições entram no orçamento, como sempre.</p>" +
'<div style="max-height:260px;overflow:auto"><table class="tbl" data-om="previa"><thead><tr><th>Código</th><th>Descrição</th><th>Qtd</th></tr></thead><tbody>' +
u.itens.map(function (D, E) { return (D.etapa && (!E || u.itens[E - 1].etapa !== D.etapa) ? '<tr data-om="previa-etapa"><td colspan="3"><b>' + c(D.etapa) + "</b></td></tr>" : "") + "<tr><td>" + (D.semPreco ? "<b>SEM PREÇO</b>" : c(D.codigo)) + "</td><td>" + c(h(D.descricao, 70)) + "</td><td>" + e(D.quantidade, 2) + " " + c(i(D.unidade)) + "</td></tr>"; }).join("") + "</tbody></table></div>" +
(B ? '<p data-om="previa-sem-preco" style="font-size:12.5px;color:var(--amarelo,#b45309)"><b>' + B + " item(ns) entram SEM PREÇO</b> (a SINAPI não tem composição): o total fica <b>parcial</b> até você informar o custo na planilha, e a proposta fica bloqueada.</p>" : "") +
(u.fora.length ? '<p style="font-size:12.5px;color:var(--amarelo,#b45309)"><b>Não entram (' + u.fora.length + "):</b> " + u.fora.map(function (D) { return c((D.codigo || "sem código") + " — " + D.motivo); }).join("; ") + "</p>" : "") +
(u.foraEscopo && u.foraEscopo.length ? '<p class="muted" style="font-size:12.5px" data-om="previa-fora-escopo"><b>Fora do escopo da obra (' + u.foraEscopo.length + "):</b> " + u.foraEscopo.map(function (D) { return c(String(D.descricao || "").replace(/^Fora do escopo da obra — /, "") + " (" + D.elementos.length + " peça(s))"); }).join("; ") + "</p>" : "") +
(u.opcionais && u.opcionais.length ? '<p class="muted" style="font-size:12.5px" data-om="previa-mobiliario"><b>Mobiliário e eletrodomésticos ficam fora:</b> ' + f(u.opcionais.reduce(function (D, E) { return D + E.total; }, 0)) + ". Para somar, marque o grupo no painel do orçamento.</p>" : "") +
(z.length ? '<p class="muted" style="font-size:12.5px">Já existe ' + z.length + " orçamento(s) feito(s) do modelo desta obra. Ele(s) fica(m) como está(ão): este é OUTRO.</p>" : "") +
'<p class="muted" style="font-size:12px">O orçamento atual da obra não é tocado. Para trocá-lo por este, vincule em Obras › Vincular a um orçamento.</p>';
if (!a.UI || !UI.modal) return;
UI.modal("Enviar ao orçamento da obra", C, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar o orçamento", classe: "primary", onClick: function () { UI.fecharModal(); s.criarOrcamento(u, y); } }
]);
},
montarOrc: function (m, n) {
var o = a.Gestao, p = Orcamento.novo({ nome: "Orçamento do modelo — " + (n ? n.nome : "BIM"), obra: n ? n.nome : "" });
var q = {}, r = null, s = 0, t = [];
m.itens.forEach(function (u) {
var v = u.etapa || (u.bloco === "demolicao" ? "Demolição (reforma)" : m.nome);
r = q[v]; if (!r) { Orcamento.addEtapa(p, v); r = q[v] = p.etapas[p.etapas.length - 1]; }
if (u.semPreco) {
Orcamento.addItem(p, r.id, { codigo: "", descricao: u.descricao, unidade: u.unidade, custoUnitario: 0, custoMO: 0, custoMAT: 0, custoEQ: 0 }, u.quantidade);
var w = r.itens[r.itens.length - 1]; if (w) { w.bimElementos = (u.elementos || []).slice(0, 200); w.semPrecoBase = { motivo: u.semPreco.motivo }; }
s++;
return;
}
if (u.mercado) {
Orcamento.addItem(p, r.id, { codigo: u.codigo, descricao: u.descricao, unidade: u.unidade, custoUnitario: u.mercado.custoUnitario, custoMO: u.mercado.custoMO || 0, custoMAT: u.mercado.custoMO ? 0 : u.mercado.custoUnitario, custoEQ: 0, baseFonte: u.mercado.baseFonte || "MERCADO" }, u.quantidade);
var x = r.itens[r.itens.length - 1]; if (x) x.bimElementos = (u.elementos || []).slice(0, 200);
if (x && u.mercado.provisorio) x.precoProvisorio = { motivo: u.mercado.provisorio.motivo, desde: "modelo" };
return;
}
var y = null;
if (/^PROP-/i.test(String(u.codigo))) {
var z = l.propria(u.codigo);
if (z) { var A = JSON.parse(JSON.stringify(z)); A.baseFonte = "PROPRIA"; if (!(Number(A.custoUnitario) > 0)) s++; Orcamento.addItem(p, r.id, A, u.quantidade); var B = r.itens[r.itens.length - 1]; if (B) B.bimElementos = (u.elementos || []).slice(0, 200); if (B && u.provisorio) B.precoProvisorio = { motivo: u.provisorio.motivo, desde: "modelo" }; return; }
}
try { y = a.Bases && Bases.obter ? Bases.obter("SINAPI", u.codigo) : null; } catch (H) { y = null; }
if (!y && a.Sinapi && Sinapi.obter) y = Sinapi.obter(u.codigo);
var C;
if (y) {
C = JSON.parse(JSON.stringify(y)); C.baseFonte = "SINAPI";
var D = Analitico.quebra(u.codigo, y.custoUnitario); C.custoMO = D.custoMO; C.custoMAT = D.custoMAT; C.custoEQ = D.custoEQ;
} else {
var E = Analitico.obter(u.codigo), F = E ? null : l.base(); if (!E && F) E = F.obter(u.codigo);
if (!E) { s++; t.push(u); return; }
C = { codigo: E.codigo, descricao: E.descricao, unidade: E.unidade, custoUnitario: E.custoUnitario, custoMO: E.custoMO, custoMAT: E.custoMAT, custoEQ: E.custoEQ, baseFonte: "SINAPI" };
}
if (!(Number(C.custoUnitario) > 0)) s++;
if (u.estimativa && u.estimativa.motivo) C.descricao = String(C.descricao || "") + " — " + u.estimativa.motivo;
Orcamento.addItem(p, r.id, C, u.quantidade);
var G = r.itens[r.itens.length - 1];
if (G && u.estimativa) G.estimativa = { motivo: u.estimativa.motivo, desde: "modelo" };
if (G) G.bimElementos = (u.elementos || []).slice(0, 200);
});
p.origemBim = { obraId: (o && o._bimSel) || null, em: (d() && d().agoraISO) ? d().agoraISO() : new Date().toISOString(),
base: this.rotuloBase(), composicoes: m.itens.length, fora: m.fora.length };
return { orc: p, semPreco: s, semLinha: t };
},
planilhaXlsx: function (m) {
var n = this;
return this._garantirBase().then(function () {
if (a.App && App._trialBloqueado && App._trialBloqueado()) throw new Error("o período de teste terminou");
if (a.Auth && Auth.podeUsar && !Auth.podeUsar("exportar")) throw new Error("exportar o orçamento é recurso do plano PRO");
if (!a.ExcelOrc || !ExcelOrc.gerar || !a.Orcamento) throw new Error("o gerador de planilha não carregou");
var o = n.calcular(); if (!o) throw new Error("abra o modelo no BIM");
var p = OrcModelo.paraOrcamento(o, { porDisciplina: true, opcoes: n.opcoes(), disciplinas: m });
if (!p.itens.length) throw new Error("nenhuma peça tem composição orçada");
var q = null; try { q = a.Gestao && Gestao._bimSel ? Store.obter(Auth.empresaId(), "obras", Gestao._bimSel) : null; } catch (s) { q = null; }
var r = n.montarOrc(p, q);
return new Promise(function (s, t) {
ExcelOrc.gerar(r.orc, { aoErro: t, aoBlob: function (u) {
var v = new FileReader(); v.onerror = function () { t(new Error("não li a planilha gerada")); };
v.onload = function () { s({ nome: "orcamento-por-disciplina.xlsx", blob: u, bytes: new Uint8Array(v.result), itens: p.itens.length, semPreco: r.semPreco, fora: p.fora.length, orc: r.orc }); };
v.readAsArrayBuffer(u);
} });
});
});
},
_garantirBase: function () {
if (this.baseCarregada()) return Promise.resolve();
if (!a.App || !App._prepararAnalitico || !a.Analitico || !Analitico.carregarArquivo) return Promise.reject(new Error("a base SINAPI analítica não está nesta instalação"));
var m = App._prepararAnalitico(); if (!m || !m.alts || !m.alts.length) return Promise.reject(new Error("escolha o estado da base SINAPI em Tabelas de Preço"));
return Analitico.carregarArquivo(m.alts).then(function () {}, function () { throw new Error("não carregou a base SINAPI analítica (confira a internet)"); });
},
precosSinapi: function () {
return this._garantirBase().then(function () {
return function (m) {
var n = null, o = ""; try { n = a.Bases && Bases.obter ? Bases.obter("SINAPI", m) : null; } catch (p) { n = null; }
if (!n && a.Sinapi && Sinapi.obter) n = Sinapi.obter(m);
if (n) o = a.Sinapi ? Sinapi.competencia : ""; else { n = Analitico.obter(m); o = Analitico.competencia; }
return n && Number(n.custoUnitario) > 0 ? { valor: Number(n.custoUnitario), unidade: n.unidade, data: o || "" } : null;
};
});
},
baixarPlanilha: function () {
var m = a.App, n = this; if (this._baixando) return null;
if (m && m._trialBloqueado && m._trialBloqueado()) { if (m._avisoTrial) m._avisoTrial(); return null; }
this._baixando = true; g("Gerando a planilha do orçamento…", "info");
return this.planilhaXlsx().then(function (o) {
n._baixando = false;
var p = URL.createObjectURL(o.blob), q = document.createElement("a"); q.href = p; q.download = o.nome; document.body.appendChild(q); q.click(); q.remove(); setTimeout(function () { URL.revokeObjectURL(p); }, 5000);
g("Planilha gerada: " + o.itens + " serviço(s) por disciplina" + (o.semPreco ? ", " + o.semPreco + " sem preço (o total está parcial)" : "") + ".", o.semPreco ? "aviso" : "ok", 7000);
return o;
}, function (o) { n._baixando = false; g("A planilha não saiu: " + (o && o.message || o) + ".", "erro", 8000); return null; });
},
criarOrcamento: function (m, n) {
var o = a.App, p = a.Gestao;
if (o && o._trialBloqueado && o._trialBloqueado()) { if (o._avisoTrial) o._avisoTrial(); return null; }
if (o && o._orcNovoRecusado && o._orcNovoRecusado()) return null;
if (!a.Orcamento || !a.Store || !a.Auth) { g("O módulo de orçamento não carregou.", "erro"); return null; }
var q = Auth.limite ? Auth.limite("limiteItensPorOrcamento") : Infinity;
if (m.itens.length > q) { g("O modelo tem " + m.itens.length + " composições e o seu plano aceita " + q + " itens por orçamento.", "erro", 9000); return null; }
var r = this.montarOrc(m, n), s = r.orc, t = r.semPreco;
var u = Store.salvarOrcamento(Auth.empresaId(), s);
if (!u) { g("Não gravei o orçamento (armazenamento cheio ou lista ilegível). Nada foi criado.", "erro", 9000); return null; }
try { console.info("[orcmodelo] orçamento criado " + s.id + " (" + m.itens.length + " itens, obra " + s.origemBim.obraId + ")"); } catch (v) {}
g("Orçamento \"" + s.nome + "\" criado: " + m.itens.length + " composição(ões)" + (t ? ", " + t + " sem preço — o total está PARCIAL, revise" : "") + ". Abra em Orçamentos.", "ok", 9000);
return s;
}
};
a.OrcModeloUI = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
