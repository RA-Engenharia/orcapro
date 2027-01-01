/*RA:6cb9f3bc658ae34e2dfb70df9cf96fe8:21a5da2a3eef59a5b4a1acc3728da8fb*/
(function (a) {
"use strict";
function b() { return a.Gestao || null; }
function c() { return a.BIM || null; }
function d() { return a.BimProjetos; }
function e() { try { return a.Auth ? a.Auth.empresaId() : ""; } catch (s) { return ""; } }
function f(s) { return (a.Util && a.Util.esc) ? a.Util.esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, function (t) { return "&#" + t.charCodeAt(0) + ";"; }); }
function g(s, t, u) { try { a.UI.toast(s, t, u); } catch (v) {} }
function h(s) { try { return s ? a.Util.fmtData(s) : "—"; } catch (t) { return String(s || "—"); } }
function i(s, t) { try { return a.Icones ? a.Icones.get(s, t || 16) : ""; } catch (u) { return ""; } }
function j() { return new Date().toISOString(); }
function k() { try { return a.Util.uid("bpj"); } catch (s) { return "bpj_" + Date.now().toString(36); } }
function l(s) { return !!(a.BimProjetos && a.BimProjetos.ehSemObra && a.BimProjetos.ehSemObra(s)); }
function m(s) { if (l(s)) return "Sem obra"; try { var t = a.Store.obter(e(), "obras", s); return (t && (t.nome || t.titulo)) || ""; } catch (u) { return ""; } }
function n() {
try { var s = b(); return ((s && s.ui && s.ui.lista) ? s.ui.lista("obras") : a.Store.listar(e(), "obras")) || []; } catch (t) { return []; }
}
function o(s) {
return { id: s.id, obraId: s.obraId == null ? null : s.obraId, nome: s.nome, elevacao: s.elevacao,
corte: s.corte == null ? null : s.corte, peDireitoDeclarado: s.peDireitoDeclarado == null ? null : s.peDireitoDeclarado };
}
function p(s, t) { var u = String(s.id), v = String(t.id); return u < v ? -1 : (u > v ? 1 : 0); }
function q(s) {
var t = null, u = String(s || "geral");
try { var v = a.Bim2D; if (v && v._cfg && v._cfg.obraKey === u && v._est) t = v._est; } catch (x) {}
if (!t) { try { t = JSON.parse(a.localStorage.getItem("orcapro:bim:desenho2d:" + u) || "null"); } catch (x) { t = null; } }
if (!t || typeof t !== "object") t = {};
var w = JSON.parse(JSON.stringify(t));
if (!Array.isArray(w.cortes)) w.cortes = [];
if (!w.estilos || typeof w.estilos !== "object") w.estilos = {};
if (!w.plantas || typeof w.plantas !== "object") w.plantas = {};
return w;
}
var r = {
_proj: null,
_inicio: null,
_ix: null,
_filaIx: null,
_srvP: null,
_obraModelos: "",
aberto: function () { return !!this._proj; },
atual: function () {
var s = this._proj;
return s ? { id: s.id, nome: s.nome, obraId: s.obraId, obraNome: s.obraNome, salvoEm: s.salvoEm || "", sujo: this.sujo() } : null;
},
assinaturaAtual: function () {
var s = b(), t = c(), u = this._proj, v = [], w = [], x = [];
try { v = (t && t.editarOps) ? t.editarOps() : []; } catch (z) {}
try { w = s._nivLer().map(o).sort(p); } catch (z) {}
var y = (s && s._bimTrazidos && String(s._bimTrazidos.obra) === String((u ? u.obraId : (s && s._bimSel)) || "")) ? s._bimTrazidos.nomes : null;
try { x = ((t && t.modelos) || []).filter(function (z) { return z && !z.sintetico && !(y && y[String(z.nome)]); }).map(function (z) { return String(z.nome); }).sort(); } catch (z) {}
return d().assinatura({ ops: v, niveis: w, d2: d().podarVazios(q(u ? u.obraId : (s && s._bimSel) || "geral")), modelos: x });
},
sujo: function () {
var s = this._proj;
if (!s) return false;
if (!s.salvoEm || !s.base) return true;
try { return this.assinaturaAtual() !== s.base; } catch (t) { return true; }
},
fotoObra: function (s) {
var t = e(), u = String(s || "geral"), v = null, w = [];
var x = b();
if (x && x._bimEdOpsDe) { try { v = { ops: x._bimEdOpsDe(u) }; } catch (y) { v = null; } }
else { try { v = a.Store.obter(t, "bim_edicoes", u); } catch (y) {} }
try { w = (a.Store.listar(t, "bim_niveis") || []).filter(function (y) { return y && (y.obraId || "geral") === u; }); } catch (y) {}
return JSON.parse(JSON.stringify({ ops: (v && v.ops) || [], niveis: w.map(o).sort(p), d2: q(u) }));
},
assinaturaObra: function (s) { var t = this.fotoObra(s); return d().assinatura({ ops: t.ops, niveis: t.niveis }); },
assinaturaCopia: function (s) { var t = this.fotoObra(s); return d().assinatura({ ops: t.ops, niveis: t.niveis }) + "|2d:" + JSON.stringify(t.d2 || {}); },
restaurarObra: function (s, t) {
if (!t) return false;
var u = e(), v = String(s || "geral");
var w = false;
try { w = !!a.Store.salvar(u, "bim_edicoes", { id: v, ops: t.ops || [] }); } catch (D) { w = false; }
if (!w) return false;
var x = true;
try {
var y = (a.Store.listar(u, "bim_niveis") || []).filter(function (D) { return D && (D.obraId || "geral") === v; }).map(function (D) { return D.id; });
var z = (t.niveis || []);
if (z.length && a.Store.salvarVarios) {
var A = {}; z.forEach(function (D) { A[String(D.id)] = 1; });
var B = y.filter(function (D) { return !A[String(D)]; });
if (a.Store.salvarVarios(u, "bim_niveis", z) !== z.length) x = false;
else if (B.length && a.Store.excluirVarios && a.Store.excluirVarios(u, "bim_niveis", B) === 0) x = false;
} else {
if (y.length && a.Store.excluirVarios && a.Store.excluirVarios(u, "bim_niveis", y) === 0) x = false;
z.forEach(function (D) { if (!a.Store.salvar(u, "bim_niveis", D)) x = false; });
}
} catch (D) { x = false; }
if (!x) return false;
try { a.localStorage.setItem("orcapro:bim:desenho2d:" + v, JSON.stringify(t.d2 || {})); } catch (D) {}
try { var C = a.Bim2D; if (C && C._cfg && C._cfg.obraKey === v) { C._est = null; C._cache = {}; } } catch (D) {}
return true;
},
conferirObra: function (s) {
var t = this.fotoObra(s), u = this._ix || d().indiceNormal(null);
var v = (t.ops || []).length > 0 || (t.niveis || []).length > 0;
return { tem: v, salva: !v || u.obras[String(s)] === d().assinatura({ ops: t.ops, niveis: t.niveis }), nOps: (t.ops || []).length, nNiveis: (t.niveis || []).length };
},
_textoSubstituir: function (s, t, u, v) {
var w = "A obra “" + (m(s) || s) + "” já tem modelagem no BIM que não está salva em nenhum projeto: " +
t.nOps + " operação(ões) de modelagem e " + t.nNiveis + " nível(is).\n\n" + u + " SUBSTITUI essa modelagem na obra.";
if (!v) return w + " Continuar?";
return w + " Antes, ela será guardada como o projeto “" + v + "”, " + this._ondeFica(s) +
" — e aparece em Projetos recentes, na tela inicial do BIM.\n\nContinuar?";
},
_ondeFica: function (s) {
var t = this._srvRes, u = d().nomeArquivo(m(s));
if (t && t.pasta) return "no sistema e no computador, na pasta " + t.pasta + (u ? (String(t.pasta).indexOf("\\") >= 0 ? "\\" : "/") + u : "");
if (t === null) return "no sistema (e baixado como arquivo .opbim, na pasta Downloads)";
return "no sistema e no computador";
},
nomeAnterior: function (s) {
var t = String(s || "geral");
return d().nomeLivre(this._ix, d().nomeAnterior(m(t) || (t === "geral" ? "" : t), new Date()), t);
},
nomeCopia: function (s, t) {
var u = String(s || "geral");
var v = d().nomeAnterior(m(u) || (u === "geral" ? "" : u), new Date()).replace(/^Modelagem anterior/, String(t || "Cópia"));
return d().nomeLivre(this._ix, v, u);
},
guardarAnterior: function (s, t, u, v) {
var w = this, x = b(), y = String(s || "geral"), z = m(y) || "";
var A = function (E) {
g("Não guardei a modelagem que está na obra “" + (z || y) + "”: " + E + ". Por isso NADA foi substituído — ela continua na obra como estava.", "erro", 12000);
return { ok: false, motivo: E };
};
if (!x || !x._opbimMontar || !a.OpFormato || !a.BimBcf) return Promise.resolve(A("o formato .opbim não carregou"));
try { x._bimEdFlush(); } catch (E) {}
var B = u || this.fotoObra(y), C;
var D = { id: k(), nome: String(t || this.nomeAnterior(y)), obraId: String(v || y), obraNome: v ? "Sem obra" : z, criadoEm: j() };
try { C = x._opbimMontar({ obraId: y, ops: B.ops, niveis: B.niveis, d2: B.d2 }); }
catch (E) { return Promise.resolve(A("não consegui montar o arquivo (" + (E && E.message || E) + ")")); }
return this._gravarProjeto(D, C, { automatico: true, assinaturaObra: v ? null : d().assinatura({ ops: B.ops, niveis: B.niveis }) }).then(function (E) {
var F = E.sistema || {}, G = E.computador || {};
if (!E.ok) return A(E.montar ? E.motivo : "no sistema, " + (F.motivo || "falhou") + "; no computador, " + (G.motivo || (G.baixado ? "só baixei o arquivo, e o download não dá para conferir" : "falhou")));
var H = [];
if (F.ok) H.push("no sistema");
if (G.ok && G.arquivo) H.push("no computador (" + (G.caminho || G.arquivo) + ")");
if (G.baixado) H.push("baixado como .opbim (pasta Downloads)");
g("A modelagem que estava na obra “" + (z || y) + "” foi guardada como o projeto “" + D.nome + "”, " + H.join(" e ") + ". Ela está em Projetos recentes.", "ok", 9000);
try { if (w.inicioVisivel()) w._pintarInicio(); } catch (I) {}
return { ok: true, id: D.id, nome: D.nome };
}, function (E) { return A(String(E && E.message || E)); });
},
obraSalva: function (s, t) {
var u = this.conferirObra(s);
if (!u || !u.salva) return false;
try { return JSON.stringify(this.fotoObra(s).ops) === JSON.stringify(t || []); } catch (v) { return false; }
},
aoApagarModelagem: function (s, t) {
this._lerApagadas();
if (t && s && s.motivo === "apagou") this._faixaApagada(s);
},
_lerApagadas: function () {
var s = this, t = a.BimGuarda;
if (!t) return Promise.resolve([]);
return t.listar(e()).then(function (u) {
s._apagadas = u;
if (s.inicioVisivel()) s._pintarInicio();
return u;
});
},
_tirarFaixa: function () { var s = typeof document !== "undefined" ? document.getElementById("bp-apagada") : null; if (s) s.remove(); },
_faixaApagada: function (s) {
if (typeof document === "undefined" || !document.body) return;
var t = this, u = document.getElementById("bp-apagada");
if (u) u.remove();
u = document.createElement("div"); u.id = "bp-apagada"; u.setAttribute("role", "alert");
u.innerHTML = "<span><b>A modelagem desta obra foi apagada.</b> Guardei uma cópia com " + s.n + " operações neste aparelho.</span>" +
'<button type="button" class="bp-mini bp-mini-pri" data-ap="voltar">Trazer de volta</button><button type="button" class="bp-mini" data-ap="ok">Deixar apagada</button>';
u.addEventListener("click", function (v) {
var w = v.target && v.target.closest ? v.target.closest("[data-ap]") : null;
if (!w) return;
u.remove();
if (w.getAttribute("data-ap") === "voltar") t.trazerDeVolta(s.id);
});
this._css();
document.body.appendChild(u);
clearTimeout(this._faixaT); this._faixaT = setTimeout(function () { try { u.remove(); } catch (v) {} }, 120000);
},
trazerDeVolta: function (s) {
this._tirarFaixa();
var t = this, u = b(), v = c(), w = a.BimGuarda, x = e();
if (!w || !u) return Promise.resolve(false);
var y = null;
return w.listar(x).then(function (z) { y = z.filter(function (A) { return A.id === s; })[0] || null; return y ? w.obter(x, s) : null; }).then(function (z) {
if (!z || !(z.ops || []).length) { g("Não achei esta cópia no banco deste aparelho.", "erro", 9000); t._lerApagadas(); return false; }
var A = String(y.obraId || "geral"), B = false;
try { B = String(u._bimCenaObra) === A && !!v && !!v.editarAplicar && !(v.editarOps() || []).length && !(u._bimEdOpsDe(A) || []).length; } catch (E) { B = false; }
if (B) {
v.editarAplicar(z.ops);
u._bimAoEditar(z.ops);
if (!u._bimEdFlush()) return false;
g("A modelagem voltou: " + z.ops.length + " operações.", "ok", 8000);
return w.tirar(x, s).then(function () { t.esconderInicio(); t._lerApagadas(); return true; });
}
var C = A === "geral" || l(A) || !n().some(function (E) { return String(E.id) === A; });
var D = d().nomeLivre(t._ix, d().nomeAnterior(y.obraNome || m(A) || "", new Date(y.em)).replace(/^Modelagem anterior/, "Modelagem recuperada"), A);
return t.guardarAnterior(A, D, z, C ? d().SEM_OBRA + k() : null).then(function (E) {
if (!E || !E.ok) return false;
return w.tirar(x, s).then(function () { t._lerApagadas(); return t.abrirRecente(E.id); });
});
});
},
descartarApagada: function (s) {
var t = this, u = a.BimGuarda;
if (!u || !a.confirm("Descartar esta cópia da modelagem? Depois disto ela não volta mais.")) return Promise.resolve(false);
return u.tirar(e(), s).then(function () { t._lerApagadas(); return true; });
},
_htmlApagadas: function () {
var s = this._apagadas || [];
if (!s.length) return "";
return '<section class="bp-sec bp-apagadas" data-bp-apagadas><h3>Modelagem apagada</h3><p class="bp-sub">Cópias guardadas neste aparelho antes de a modelagem sair da obra. Trazer de volta não mexe no que está na obra hoje.</p><ul class="bp-lista">' +
s.map(function (t) {
return "<li><b>" + f(t.obraId === "geral" ? "Área de teste" : t.obraNome || m(t.obraId) || "Projeto sem obra") + '</b> <span class="bp-sub">' + f(h(t.em)) + ", " + t.n + " operações" + (t.motivo === "encolheu" ? " (antes de uma redução grande)" : "") + "</span>" +
'<span class="bp-apagada-bt"><button type="button" class="bp-mini bp-mini-pri" data-bp="trazer" data-id="' + f(t.id) + '">Trazer de volta</button><button type="button" class="bp-mini" data-bp="descartar-apagada" data-id="' + f(t.id) + '">Descartar</button></span></li>';
}).join("") + "</ul></section>";
},
_lerIndice: function () {
var s = this;
this._filaIx = (this._filaIx || Promise.resolve()).then(function () { return s._lerIndiceJa(); }, function () { return s._lerIndiceJa(); });
return this._filaIx;
},
_lerIndiceJa: function () {
var s = this, t = e();
if (!a.Idb) { s._ix = d().indiceNormal(s._ix); return Promise.resolve(s._ix); }
return a.Idb.get(d().chaveIndice(t)).then(function (u) { s._ix = d().indiceNormal(u || s._ix); return s._ix; },
function () { s._ix = d().indiceNormal(s._ix); return s._ix; });
},
_mexerIndice: function (s) {
var t = this, u = e();
this._filaIx = (this._filaIx || Promise.resolve()).then(function () {
return t._lerIndiceJa().then(function (v) {
t._ix = d().indiceNormal(s(v) || v);
if (!a.Idb) return t._ix;
return a.Idb.set(d().chaveIndice(u), t._ix).then(function () { return t._ix; }, function () { return t._ix; });
});
})["catch"](function () { return t._ix; });
return this._filaIx;
},
_guardarNoSistema: function (s, t, u) {
if (!a.Idb) return Promise.resolve({ ok: false, motivo: "este navegador não tem o banco do aparelho" });
return a.Idb.pronto().then(function (v) {
if (!v) return { ok: false, motivo: "o navegador não deixou guardar neste perfil (janela anônima?)" };
return a.Idb.set(d().chaveIdb(e(), s), { bytes: t, nome: u.nome, obraId: u.obraId, salvoEm: u.salvoEm || j() })
.then(function () { return { ok: true }; }, function () { return { ok: false, motivo: "o banco do aparelho recusou (armazenamento cheio?)" }; });
}, function () { return { ok: false, motivo: "o banco do aparelho não abriu" }; });
},
_servidor: function () {
var s = this;
if (this._srvP) return this._srvP;
var t = "";
try { t = String(a.location && a.location.hostname || "").toLowerCase(); } catch (u) {}
if (t !== "localhost" && t !== "127.0.0.1" && t !== "[::1]" && t !== "::1") { this._srvRes = null; this._srvP = Promise.resolve(null); return this._srvP; }
this._srvP = (typeof fetch === "function" ? fetch("/__projetos/status", { cache: "no-store" }) : Promise.reject(new Error("sem fetch")))
.then(function (u) { return u.ok ? u.json() : null; })
.then(function (u) { return (u && u.ok && u.pasta) ? u : null; })["catch"](function () { return null; })
.then(function (u) { s._srvRes = u; return u; });
return this._srvP;
},
fecharProjeto: function () {
var s = b(), t = c();
if (!s) return;
this._cenaSeq = (this._cenaSeq || 0) + 1;
try { if (a.BimDelimitaUI) a.BimDelimitaUI.encerrar(); } catch (v) {}
try { s._bimEdFlush(); } catch (v) {}
s._bimCenaMuda = true;
try {
if (t) {
try { if (t.descartarSessao) t.descartarSessao(); } catch (v) {}
try { if (t.editar) t.editar(false); } catch (v) {}
}
try { if (s._bimVxFecharTodas) s._bimVxFecharTodas(); } catch (v) {}
if (t) {
((t.modelos || []).slice()).forEach(function (v) { if (v && v.mid !== "edit") { try { t.removerModelo(v.mid); } catch (w) {} } });
try { if (t.editarAplicar) t.editarAplicar([]); } catch (v) {}
try { if (t.descartarSessao) t.descartarSessao(); } catch (v) {}
}
try { if (a.Bim2D && a.Bim2D.descartar) a.Bim2D.descartar(); } catch (v) {}
} finally { s._bimCenaMuda = false; }
try { clearTimeout(s._bimEdSaveT); } catch (v) {}
s._bimEdPend = null;
s._bimCenaObra = null;
s._bimElementos = []; s._bimSelecao = null;
try {
var u = a.BimShell;
if (u && u._raiz) { if (u._avisoT) clearTimeout(u._avisoT); u._erroAte = 0; u.status("Pronto"); u.pintarProps(null); }
} catch (v) {}
try { s._bimCascaContexto(); } catch (v) {}
},
descarregarCena: function () { return this.fecharProjeto(); },
_abrirPlantaDoProjeto: function () {
var s = b();
try { if (s && s._tplIniAbrirPlanta) return s._tplIniAbrirPlanta(null); } catch (t) {}
return null;
},
entrarSemProjeto: function () {
var s = b(), t = c();
if (!s || s._bimCenaObra != null) return;
var u = s._bimSel || "geral", v = [];
try { v = s._bimEdOpsDe ? s._bimEdOpsDe(u) : (((a.Store.obter(e(), "bim_edicoes", u)) || {}).ops || []); } catch (y) {}
try {
var w = (t && t.editarOps) ? t.editarOps() : [];
if (t && t.editarAplicar && v.length && JSON.stringify(w) !== JSON.stringify(v)) {
var x = {}; v.forEach(function (y) { if (y) x[y.id != null ? "#" + y.id : JSON.stringify(y)] = 1; });
s._bimCenaObra = u;
t.editarAplicar(v.concat(w.filter(function (y) { return !y || !x[y.id != null ? "#" + y.id : JSON.stringify(y)]; })));
}
} catch (y) {}
s._bimCenaObra = u;
},
antesDoReplay: function (s) {
var t = s._bimSel || "geral";
if (this._proj) {
if (String(this._proj.obraId) === String(s._bimSel || "")) return false;
this._proj = null;
}
var u = s._bimCenaObra;
if (u != null && u !== t) { this.descarregarCena(); u = null; }
if (u === t) return true;
if (s._bimSel) return true;
return false;
},
aoMontar: function (s) {
this._G = s;
var t = this, u = c(), v = true;
try { v = !((u && u.modelos) || []).length && !((u && u.editarOps) ? u.editarOps() : []).length; } catch (w) {}
if (!this._proj && v) { this.mostrarInicio(); this._talvezCasaReferencia(); } else this.esconderInicio();
this.pintarTitulo();
if (!this._unloadLigado && a.addEventListener) {
this._unloadLigado = true;
a.addEventListener("beforeunload", function (w) {
try { if (a.Retomar && a.Retomar._motivo) return; } catch (x) {}
try { if (t._proj && a.App && a.App.view === "bim" && !a.App._demoCasa && t.sujo()) { w.preventDefault(); w.returnValue = ""; return ""; } } catch (x) {}
});
}
},
aoMudarCena: function () {
var s = b();
if (this._abrindo || (s && s._bimCenaMuda)) return;
var t = c(), u = 0;
try { u = ((t && t.modelos) || []).length; } catch (v) {}
if (u && !this._proj && this.inicioVisivel()) { this.entrarSemProjeto(); this.esconderInicio(); }
this._agendarTitulo();
},
aoEditar: function () { this._agendarTitulo(); },
aoTrocarObra: function () { if (this.inicioVisivel()) this._pintarInicio(); this.pintarTitulo(); },
registrar: function (s, t) {
var u = this;
this._G = t;
var v = s["salvar-modelo"], w = s["salvar-opbim"];
s["novo-projeto"] = function () { u.novo(); return true; };
s["abrir-opbim"] = function () { u.abrirProjeto(); return true; };
s["salvar-modelo"] = function (y) { if (u._proj) { u.salvar(); return true; } return v ? v(y) : false; };
s["salvar-opbim"] = function (y) { if (u._proj) { u.salvar(); return true; } return w ? w(y) : false; };
var x = { "novo-projeto": 1, "abrir-opbim": 1, "salvar-opbim": 1, "salvar-modelo": 1, "abrir-ifc": 1, "arquivo-obra": 1,
"importar-outros": 1, "templates": 1, "gerar-volumetria": 1, "exportar-ifc": 1, "exportar-revit": 1, "enviar-sketchup": 1 };
Object.keys(s).forEach(function (y) {
var z = s[y];
if (typeof z !== "function" || x[y]) return;
s[y] = function () { try { u.antesDoComando(y); } catch (A) {} return z.apply(this, arguments); };
});
},
antesDoComando: function () {
if (!this.inicioVisivel()) return;
if (!this._proj) this.entrarSemProjeto();
this.esconderInicio();
},
antesDeSair: function (s) {
var t = this;
if (!this._proj) return true;
if (!this.sujo()) { this.fechar({ semInicio: true }); return true; }
this._perguntarSalvar(this._proj, function (u) {
if (u === "cancelar") return;
var v = function () { try { if (a.App && a.App._navegar) a.App._navegar(s); } catch (w) {} };
if (u === "nao") { if (t.descartar() === false) return; t.fechar({ semInicio: true }); v(); return; }
t.salvar().then(function (w) { if (w && w.ok) { t.fechar({ semInicio: true }); v(); } });
});
return false;
},
_perguntarSalvar: function (s, t) {
var u = '<p data-bp-pergunta style="margin:0 0 8px;font-size:14.5px">Salvar as alterações em <b>' + f(s.nome) + "</b>?</p>" +
'<p class="muted" style="margin:0;font-size:12.5px">' + (s.salvoEm && s.salvo
? "Se não salvar, o projeto e a obra “" + f(s.obraNome) + "” voltam ao que estava na última gravação (" + f(h(s.salvoEm)) + ")."
: !s.salvo
? (s.salvoEm ? "" : "Este projeto ainda não foi salvo nenhuma vez. ") + "Se não salvar, o arquivo do projeto fica como está; a modelagem fica guardada na obra “" + f(s.obraNome) + "”."
: "Este projeto ainda não foi salvo nenhuma vez. Se não salvar, ele não vai para os recentes e a obra “" + f(s.obraNome) + "” volta ao que era antes dele.") + "</p>";
a.UI.modal("Projeto BIM", u, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); t("cancelar"); } },
{ texto: "Não salvar", classe: "", onClick: function () { a.UI.fecharModal(); t("nao"); } },
{ texto: "Salvar", classe: "primary", onClick: function () { a.UI.fecharModal(); t("salvar"); } }
]);
},
_fecharComPergunta: function (s, t) {
var u = this, v = this._proj;
if (!v) { s(); return; }
try { if (a.BimDelimitaUI) a.BimDelimitaUI.encerrar(); } catch (w) {}
if (!this.sujo()) { this.fechar({ semInicio: true }); s(); return; }
this._perguntarSalvar(v, function (w) {
if (w === "cancelar") { if (t) t(); return; }
if (w === "nao") { if (u.descartar() === false) { if (t) t(); return; } u.fechar({ semInicio: true }); s(); return; }
u.salvar().then(function (x) {
if (x && x.ok) { u.fechar({ semInicio: true }); s(); } else if (t) t();
});
});
},
descartar: function () {
var s = this._proj;
if (!s || !s.salvo) return true;
var t = b();
if (!this.restaurarObra(s.obraId, s.salvo)) {
g("Não consegui voltar a obra ao que estava salvo em “" + s.nome + "”: o armazenamento recusou a gravação. NADA foi descartado: a modelagem da tela continua aberta e o OrçaPRO segue tentando gravá-la. Faça o Backup ou salve o projeto antes de sair.", "erro", 15000);
return false;
}
try { if (t && t._bimEdDescartar) t._bimEdDescartar([String(s.obraId || "geral")], e()); } catch (v) {}
if (s.salvoEm) {
var u = this.assinaturaObra(s.obraId);
this._mexerIndice(function (v) { return d().marcarObra(v, s.obraId, u); });
}
},
fechar: function (s) {
var t = b();
this.descarregarCena();
this._proj = null;
if (t) {
try { t.bimTrocaObra("", { semCena: true }); } catch (u) {}
t._bimCenaObra = null;
}
this.pintarTitulo();
if (!(s && s.semInicio) && a.App && a.App.view === "bim") this.mostrarInicio();
},
prepararNovo: function (s, t) {
this.descarregarCena();
if (String(s._bimSel || "") !== String(t)) s.bimTrocaObra(t, { semCena: true });
s._bimCenaObra = t;
},
criado: function (s, t) {
var u = this;
this._proj = { id: t.id || k(), nome: t.nome, obraId: t.obraId, obraNome: t.obraNome || m(t.obraId), criadoEm: j(), salvoEm: "", base: null, salvo: t.foto || null, cotasAutoNovo: true };
if (l(t.obraId)) this._proj.pasta = String(t.pasta || "");
s._bimCenaObra = t.obraId;
this.esconderInicio();
this.pintarTitulo();
this._lerIndice().then(function () { u.pintarTitulo(); });
return this._proj;
},
novo: function (s) {
var t = b();
if (!t) return false;
this._fecharComPergunta(function () { t._novoProjeto(s); });
return true;
},
abrirExemplo: function (s) {
var t = this, u = b();
s = s || {};
if (!u || !a.OpFormato || !a.BimBcf || !u._opbimMontar) { g("O formato .opbim não carregou: não consigo abrir o exemplo.", "erro"); return Promise.resolve(false); }
if (this._exemploAbrindo) return this._exemploAbrindo;
g(s.referencia ? "Abrindo o projeto de referência: uma casa de dois pavimentos com todas as disciplinas…" : "Abrindo o projeto exemplo…", "ok", 4000);
var v = String(s.arquivo || "bim/exemplos/projeto-exemplo-completo.json");
this._exemploAbrindo = a.fetch(v, { cache: "no-cache" }).then(function (w) {
if (!w.ok) throw new Error("o arquivo do exemplo não veio (HTTP " + w.status + ")");
return w.json();
}).then(function (w) {
if (!w || w.formato !== "orcapro-projeto-exemplo" || !Array.isArray(w.ops)) throw new Error("arquivo do exemplo inválido");
var x = t._obraExemplo(w.obra || {});
if (!x) throw new Error("não consegui criar a obra de exemplo");
var y = t._niveisExemplo(x.id, w.niveis), z = u._opbimMontar({ obraId: x.id, ops: w.ops, niveis: y, d2: null });
z.proj.nome = String(w.nome || "Projeto exemplo");
z.proj.extras = z.proj.extras || {};
z.proj.extras["projeto-bim.json"] = { formato: 1, id: String(w.id || "projeto-exemplo-completo"), nome: z.proj.nome, obraId: x.id, obraNome: x.nome, criadoEm: "", salvoEm: "" };
var A = a.OpFormato.projetoParaZip(z.proj, u._opMeta(), a.BimBcf.zipEscrever);
var B = w.abrir && w.abrir.pranchasProntas ? t._lerPranchasProntas(String(w.abrir.pranchasProntas)) : Promise.resolve(null);
return t.abrirBytes(A, { obraId: x.id, obraNome: x.nome, nome: z.proj.nome }).then(function (C) {
return B.then(function (D) { return { ok: C, pk: D }; });
}).then(function (C) {
if (!C.ok) return false;
var D = Date.now(), E = t._depoisDoExemplo(x.id, w, C.pk);
E.ms = Date.now() - D;
try { a.BimProjetosUI._exemploRel = E; } catch (K) {}
t._exemploLimpo(x.id);
if (!s.silencioso) g((s.referencia ? "Projeto de referência" : "Projeto exemplo") + " aberto na obra “" + x.nome + "”: " + (E.folhas ? E.folhas + " pranchas de arquitetura, " : "") + (E.hidro ? E.hidro + " pranchas do hidrossanitário, " : "") + (E.ele ? E.ele + " pranchas da elétrica, " : "") +
(E.clim ? E.clim + " pranchas da climatização, " : "") + (E.ligadas ? E.ligadas + " folhas ligadas ao 3D, " : "") + (E.cena ? "a cena de apresentação, " : "") +
"o orçamento pelo modelo e os auditores de cada disciplina prontos. Nada disso entra nas suas obras.", "ok", 9000);
try { if (a.BimShell && a.BimShell.abrirDoc) a.BimShell.abrirDoc("3d"); } catch (K) {}
try { if (a.BIM && a.BIM.aplicarVista) a.BIM.aplicarVista({ camera: t._cameraEntrada(w.abrir && w.abrir.camera) }, {}); } catch (K) {}
if (w.abrir && w.abrir.vista) { try { if (a.BIM && a.BIM.fundoSessao && a.BIM.fundoSessao(w.abrir.vista)) t._fundoRef = String(x.id); } catch (K) {} }
if (s.referencia) t._faixaReferencia(true);
if (s.cliente && a.BimShell) {
var F = a.PranchaVivaModulo, G = F && F.guarda ? F.guarda("abrir") : { ok: false, motivo: "O módulo Prancha Viva não carregou." };
if (!G.ok) { t._avisoSemPranchaViva(G); return true; }
try { a.BimShell.executar("prancha-viva"); } catch (K) {}
var H = a.PranchaVivaUI, I = 0, J = function () {
var K = H && H._st;
if (K && K.folhas && K.folhas.length) {
var L = -1; K.folhas.some(function (M, N) { if (M && M.nLig > 0) { L = N; return true; } return false; });
if (L > 0 && K.atual !== L && H.abrirFolha) { try { H.abrirFolha(L); } catch (M) {} }
return;
}
if (++I < 60) a.setTimeout(J, 150);
};
a.setTimeout(J, 150);
}
return true;
});
}).then(function (w) { t._exemploAbrindo = null; return w; }, function (w) {
t._exemploAbrindo = null;
g("Não abri o projeto exemplo: " + (w && w.message || w) + ".", "erro", 9000);
return false;
});
return this._exemploAbrindo;
},
CASA_REF: "bim/exemplos/projeto-vitrine.json",
CASA_REF_OBRA: "exemplo-vitrine",
CHAVE_CASA_REF: "orcapro:bim:casa-ref:aberta:",
CHAVE_CASA_REF_FORCAR: "orcapro:bim:casa-ref:forcar",
abrirReferencia: function (s) {
s = s || {};
return this.abrirExemplo({ arquivo: this.CASA_REF, referencia: true, cliente: !!s.cliente });
},
regraCasaReferencia: function (s) {
s = s || {};
if (s.demoCasa) return { abrir: false, motivo: "a demonstração 3D abre a casa ela mesma (js/demo3d.js)" };
if (s.automatizado && !s.forcado) return { abrir: false, motivo: "navegador sem tela (automação)" };
if (s.jaAbriu) return { abrir: false, motivo: "já abriu uma vez para este usuário" };
if (s.projetoAberto) return { abrir: false, motivo: "há um projeto aberto" };
if (s.carregando) return { abrir: false, motivo: "há um projeto sendo aberto" };
if (s.cenaCheia) return { abrir: false, motivo: "há modelo na tela" };
if (s.obraNoAlto) return { abrir: false, motivo: "há uma obra escolhida no alto" };
if ((+s.projetos || 0) > 0) return { abrir: false, motivo: "há projeto BIM neste aparelho" };
if ((+s.edicoes || 0) > 0) return { abrir: false, motivo: "há modelagem guardada numa obra" };
if ((+s.modelos || 0) > 0) return { abrir: false, motivo: "há modelo IFC guardado numa obra" };
return { abrir: true, motivo: "primeira vez, sem projeto nenhum" };
},
_usuarioCasaRef: function () {
var s = null; try { s = a.Auth && a.Auth.usuario ? a.Auth.usuario() : null; } catch (t) { s = null; }
return String((s && (s.email || s.id || s.login)) || e() || "anonimo").toLowerCase();
},
_estadoCasaRef: function (s) {
var t = b(), u = c(), v = e(), w = { projetoAberto: !!this._proj, carregando: !!(this._abrindo || this._exemploAbrindo || (t && t._bimCenaMuda)), cenaCheia: false, obraNoAlto: !!(t && t._bimSel), projetos: 0, edicoes: 0, modelos: 0, jaAbriu: false, automatizado: false, forcado: false };
try { w.cenaCheia = !!(((u && u.modelos) || []).length || ((u && u.editarOps) ? u.editarOps() : []).length); } catch (y) {}
try { w.projetos = (d().indiceNormal(s || this._ix || null).projetos || []).length; } catch (y) {}
try { w.edicoes = (a.Store.listar(v, "bim_edicoes") || []).filter(function (y) { return y && Array.isArray(y.ops) && y.ops.length; }).length; } catch (y) {}
try { w.modelos = (a.Store.listar(v, "bim_modelos") || []).length; } catch (y) {}
try { w.jaAbriu = !!a.localStorage.getItem(this.CHAVE_CASA_REF + this._usuarioCasaRef()); } catch (y) {}
try { var x = a.navigator || {}; w.automatizado = !!x.webdriver || /HeadlessChrome/.test(String(x.userAgent || "")); } catch (y) {}
try { w.forcado = a.localStorage.getItem(this.CHAVE_CASA_REF_FORCAR) === "1"; } catch (y) {}
try { w.demoCasa = !!(a.Demo3d && a.Demo3d.ativa()); } catch (y) {}
return w;
},
_talvezCasaReferencia: function () {
var s = this;
if (this._casaRefVisto) return Promise.resolve(false);
this._casaRefVisto = true;
return this._lerIndice().then(function (t) {
var u = s._estadoCasaRef(t), v = s.regraCasaReferencia(u);
s._casaRefDecisao = { estado: u, regra: v };
if (!v.abrir || !s.inicioVisivel()) return false;
var w = s._estadoCasaRef(s._ix || t), x = s.regraCasaReferencia(w);
if (!x.abrir) { s._casaRefDecisao = { estado: w, regra: x, mudouNaLeitura: true }; return false; }
try { a.localStorage.setItem(s.CHAVE_CASA_REF + s._usuarioCasaRef(), new Date().toISOString()); } catch (y) {}
try { if (a.Auditoria && a.Auditoria.registrar) a.Auditoria.registrar("bim", "casa-referencia-auto", { motivo: v.motivo }); } catch (y) {}
return s.abrirReferencia({});
}, function () { return false; });
},
_cameraEntrada: function (s) {
if (!s || !Array.isArray(s.pos) || !Array.isArray(s.alvo)) return { pos: [24, 13, 36], alvo: [6, 1, 14], up: [0, 1, 0], fov: 45 };
var t = { pos: s.pos.slice(), alvo: s.alvo.slice(), up: [0, 1, 0], fov: +s.fov || 45 }, u = 16 / 9;
try { var v = document.getElementById("bim-canvas"), w = v && v.clientWidth || a.innerWidth, x = v && v.clientHeight || a.innerHeight; if (w > 0 && x > 0) u = w / x; } catch (C) {}
if (u < 1.3) {
var y = Math.min(60, t.fov * 1.6), z = Math.tan(t.fov * Math.PI / 360) * (16 / 9), A = Math.tan(y * Math.PI / 360) * u, B = Math.max(1, z / A);
t.fov = Math.round(y * 10) / 10;
t.pos = [0, 1, 2].map(function (C) { return Math.round((t.alvo[C] + (s.pos[C] - t.alvo[C]) * (C === 1 ? 1 : B)) * 100) / 100; });
}
return t;
},
_faixaReferencia: function (s) {
var t = this._host(), u = this, v = this._faixaRef;
if (!s || !t) { if (v && v.parentNode) v.parentNode.removeChild(v); this._faixaRef = null; return false; }
this._css();
if (!v || !t.contains(v)) {
v = document.createElement("div");
v.className = "bp-ref-faixa";
v.setAttribute("data-bp-ref-faixa", "1");
v.setAttribute("role", "region");
v.setAttribute("aria-label", "Projeto de referência");
t.appendChild(v);
this._faixaRef = v;
v.addEventListener("click", function (w) {
var x = w.target && w.target.closest ? w.target.closest("[data-bp-ref]") : null;
if (!x) return;
var y = x.getAttribute("data-bp-ref");
if (y === "comecar") u.novo();
else if (y === "fechar") u._faixaReferencia(false);
});
}
v.innerHTML = '<span class="bp-ref-tag">' + i("obra", 15) + "Projeto de referência</span>" +
'<span class="bp-ref-tx">Casa de dois pavimentos feita no NativBIM, com as pranchas de todas as disciplinas na barra de folhas. Navegue à vontade: nada daqui entra nas suas obras.</span>' +
'<button type="button" class="bp-mini bp-mini-pri bp-ref-bt" data-bp-ref="comecar">Começar o meu projeto</button>' +
'<button type="button" class="bp-ref-x" data-bp-ref="fechar" aria-label="Fechar o aviso" title="Fechar o aviso">×</button>';
return true;
},
_exemploLimpo: function (s) {
try { if (this._proj && String(this._proj.obraId) === String(s)) { this._proj.base = this.assinaturaAtual(); this._proj.salvo = this.fotoObra(s); if (this.pintarTitulo) this.pintarTitulo(); } } catch (t) {}
},
CASA_REF_PRANCHAS: "bim/exemplos/projeto-vitrine-pranchas.json.gz",
_lerPranchasProntas: function (s) {
if (!a.fetch) return Promise.resolve(null);
return a.fetch(s, { cache: "no-cache" }).then(function (t) {
if (!t.ok) throw new Error("HTTP " + t.status);
return t.arrayBuffer();
}).then(function (t) {
var u = new Uint8Array(t);
if (u.length > 2 && u[0] === 0x1f && u[1] === 0x8b) {
if (typeof DecompressionStream === "undefined") throw new Error("este navegador não descomprime .gz");
return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
}
return JSON.parse(new TextDecoder("utf-8").decode(u));
}).then(function (t) { return t && t.formato === "orcapro-pranchas-prontas" && Array.isArray(t.registros) ? t : null; }, function () { return null; });
},
_imagensProntas: function (s) {
var t = a.BimFolhaUI; if (!t || !a.URL || !a.URL.createObjectURL) return 0;
var u = t._imagensExternas = t._imagensExternas || {}, v = 0;
s.registros.forEach(function (w) {
(w.folhas || []).forEach(function (x) {
if (!x.svg) return;
var y = "refsvg:" + x.numero;
try { if (/^blob:/.test(String(u[y] || ""))) a.URL.revokeObjectURL(u[y]); } catch (z) {}
u[y] = a.URL.createObjectURL(new Blob([x.svg], { type: "image/svg+xml" }));
x.svg = null; v++;
});
});
return v;
},
_instalarPranchasProntas: function (s, t, u) {
var v = a.BimFolhaUI;
if (!v || !v.salvarRegistro || !v.registros || !t || t.obra !== String(s).replace(/^.*::/, "")) return false;
if (!this._imagensProntas(t)) return false;
var w = v.registros(), x = {}, y = [];
t.registros.forEach(function (A) {
var B = A.folhas || []; if (!B.length) return;
var C = w.filter(function (F) { return F && F.origem === A.origem && String(F.obraId || s) === String(s); })[0] || null;
var D = { nome: A.nome, origem: A.origem, formato: B[0].formato, orientacao: "paisagem", carimbo: { modelo: "RA" }, obraId: s, pronta: true,
folhas: B.map(function (F, G) { return { id: A.origem + "-" + F.id, conteudo: F.numero + " - " + F.titulo, escala: F.escala, blocos: [], imagemInteira: "refsvg:" + F.numero, n: G + 1, formato: F.formato }; }) };
if (C && C.id) { D.id = C.id; D.criadoEm = C.criadoEm; }
var E = (a.Prancha || require("./prancha.js")).manterDesenho(D, C);
if (v.salvarRegistro(E.reg)) { x[A.origem] = B.length; y = y.concat(E.avisos); }
});
if (y.length) g((a.Prancha || require("./prancha.js")).textoAvisosDesenho(y, true), "aviso", 12000);
var z = t.verificacao || {};
u.folhas = x.arq || 0; u.hidro = x.hidro || 0; u.ele = x.ele || 0; u.clim = x.clim || 0; u.prontas = true;
u.sobreposicao = { arq: z.arq, hidro: z.hidro, ele: z.ele, clim: z.clim };
try { if (v._repintarTodas) v._repintarTodas(); if (v._renomearAbas) v._renomearAbas(); } catch (A) {}
return !!(u.folhas || u.hidro || u.ele || u.clim);
},
_refazerProntas: function () {
var s = this;
if (!this._prontasVindo) {
this._prontasVindo = this._lerPranchasProntas(this.CASA_REF_PRANCHAS).then(function (t) {
s._prontasVindo = null;
if (!t || !s._imagensProntas(t)) return false;
var u = a.BimFolhaUI;
try { Object.keys(u._telas || {}).forEach(function (v) { var w = u._telas[v]; if (w) { w.refazerFalhou = null; w.refazendo = false; u.pintar(v); } }); } catch (v) {}
return true;
});
}
return { ok: false, motivo: "Carregando as pranchas prontas da casa de referência… a folha aparece em instantes." };
},
_avisoSemPranchaViva: function (s) {
var t = "Para mostrar o projeto ao cliente com a Prancha Viva (a folha que abre o 3D no ponto tocado), o módulo Prancha Viva precisa estar liberado nesta licença — e ele não está. " +
"Sem ele, as folhas do exemplo não ficam ligadas ao modelo, por isso não abri nenhuma folha: o exemplo ficou no visor 3D comum, de frente para a casa. " +
"Quem tem a licença vitalícia ou o plano NativBIM em dia recebe a Prancha Viva; o teste do módulo também libera.";
var u = a.UI, v = a.PranchaVivaUI;
try { var w = a.document && a.document.getElementById("toasts"); if (w) while (w.firstChild) w.removeChild(w.firstChild); } catch (x) {}
try {
if (u && u.modal) {
u.modal("Mostrar ao cliente — falta liberar a Prancha Viva",
'<div style="font-size:13px;line-height:1.5;max-width:560px"><p style="margin:0 0 8px">' + f(t) + '</p><p class="muted" style="margin:0">O que está aberto agora: o projeto exemplo no 3D comum (gire, aproxime, corte e meça normalmente).</p></div>',
[{ texto: "Entendi", classe: "ghost", onClick: function () { u.fecharModal(); } },
{ texto: "Como liberar a Prancha Viva", classe: "primary", onClick: function () { u.fecharModal(); if (v && v.oferta) { try { v.oferta(s); } catch (x) {} } } }]);
return true;
}
} catch (x) {}
g(t, "aviso", 14000);
return true;
},
_obraExemplo: function (s) {
var t = String(s.id || "exemplo-projeto-completo"), u = e(), v = null;
if (!/^exemplo-/.test(t)) return null;
try { v = a.Store.obter(u, "obras", t); } catch (z) { v = null; }
if (!v) {
var w = { id: t, nome: String(s.nome || "EXEMPLO — Projeto completo (OrçaPRO)"), tipo: String(s.tipo || "residencial"), fase: "projeto", status: "planejamento",
local: String(s.local || ""), areaTerreno: Number(s.areaTerreno) || 0, areaConstruida: Number(s.areaConstruida) || 0, exemplo: true,
obs: "Projeto EXEMPLO do OrçaPRO (todas as disciplinas, feito pelos comandos do sistema). Não é obra de cliente: apague quando quiser." };
var x = null; try { x = a.Store.salvar(u, "obras", w); } catch (z) { x = null; }
if (!x) return null;
v = w;
}
try {
var y = "raerp:bim:incendio-dados:" + t;
if (a.localStorage && !a.localStorage.getItem(y) && s.incendio) a.localStorage.setItem(y, JSON.stringify(s.incendio));
} catch (z) {}
return { id: t, nome: String(v.nome || s.nome || t) };
},
_niveisExemplo: function (s, t) {
var u = Array.isArray(t) ? t.filter(function (y) { return y && y.id != null && isFinite(+y.elevacao); }) : [];
if (u.length) return u.map(function (y) { return { id: s + "::" + y.id, nome: String(y.nome || y.id), elevacao: +y.elevacao, corte: y.corte != null ? +y.corte : null, peDireitoDeclarado: y.peDireitoDeclarado != null ? +y.peDireitoDeclarado : null }; });
var v = a.BimTplInicio, w = null;
try { w = v ? v.plano(v.primeiraDo("universal"), { pavimentos: 1, peDireito: 2.8, largura: 12, comprimento: 25 }) : null; } catch (y) { w = null; }
var x = w && w.ok ? w.niveis : [{ id: "nivel-1", nome: "Térreo", elevacao: 0, corte: 1.2 }, { id: "nivel-cob", nome: "Cobertura", elevacao: 2.8, corte: 1.2, peDireitoDeclarado: 2.8 }];
return x.map(function (y) { return { id: s + "::" + y.id, nome: y.nome, elevacao: y.elevacao, corte: y.corte != null ? y.corte : null, peDireitoDeclarado: y.peDireitoDeclarado != null ? y.peDireitoDeclarado : null }; });
},
_pavimentosExemplo: function (s) {
var t = s && Array.isArray(s.niveis) ? s.niveis.filter(function (u) { return u && isFinite(+u.elevacao); }) : [];
return t.length ? t.map(function (u) { return { nome: String(u.nome || u.id), cota: +u.elevacao }; }) : [{ nome: "Térreo", cota: 0 }];
},
_cortesExemplo: function (s) {
var t = a.Bim2D, u = c(), v = null;
if (!t || !t.criarCorte || !t.cortes || (t.cortes() || []).length) return 0;
try { v = u && u.pavimentos2d ? u.pavimentos2d() : null; } catch (y) { v = null; }
var w = v ? (v.caixaEdif || v.caixa) : null, x = 1;
if (!w || !w.min || !w.max) return 0;
t.criarCorte(w.min[0] - x, s.A, w.max[0] + x, s.A, { silencioso: true, letra: "A" });
t.criarCorte(s.B, w.max[2] + x, s.B, w.min[2] - x, { silencioso: true, letra: "B" });
return 2;
},
_depoisDoExemplo: function (s, t, u) {
var v = { folhas: 0, cena: false }, w = t && t.abrir && typeof t.abrir === "object" ? t.abrir : null, x = this._pavimentosExemplo(t);
var y = Date.now(); v.tempos = {}; function z(aa) { var ba = Date.now(); v.tempos[aa] = ba - y; y = ba; }
var A = w && w.cortes && isFinite(+w.cortes.A) && isFinite(+w.cortes.B) ? { A: +w.cortes.A, B: +w.cortes.B } : { A: 7.0, B: 7.55 };
v.sobreposicao = { arq: null, hidro: null, ele: null, clim: null };
try { if (w && w.hidro && a.HidCalcUI && a.HidCalcUI.definirEntradas) a.HidCalcUI.definirEntradas(s, w.hidro); } catch (aa) {}
var B = false;
try { B = !!(u && this._instalarPranchasProntas(s, u, v)); } catch (aa) { v.prontasMotivo = String(aa && aa.message || aa); }
z("prontas");
var C = w && w.arq && typeof w.arq === "object" ? w.arq : null;
try { var D = a.ArqPranchasUI; if (C && D && D._int && D._int.gravarMemoria) D._int.gravarMemoria(s, Object.assign({}, C, { cortes: A })); } catch (aa) {}
try {
var E = a.ArqPranchasUI;
if (!B && E && E.gerar && E._int && E._int.ctxAtual) {
var F = E._int.ctxAtual(); F.pavimentos = x;
F.cortes = A;
var G = { situacao: true, existente: false, demolir: false, layout: true, cobertura: true, forro: true, cortes: true, fachadas: true, piso: true, quadros: true, humanizada: true };
var H = E.gerar(F, C || { formato: "AUTO", escala: "auto", prefixo: "ARQ", revisao: "R00", conjuntos: G, municipio: "", cotasInternas: true }, { pdf: false, dxf: false, abas: true });
if (H && H.ok) {
v.folhas = (H.folhas || []).length;
var I = H.verificacao; if (I) v.sobreposicao.arq = (I.total || 0) + (I.blocosSobrepostos || 0) + (I.blocosCortados || 0);
if (I && v.sobreposicao.arq) v.arqVerif = (I.porFolha || []).filter(function (aa) { return (aa.textoTexto || []).length || (aa.textoLinha || []).length || (aa.foraJanela || []).length || (aa.blocos && aa.blocos.total); }).map(function (aa) { return { numero: aa.numero, tt: (aa.textoTexto || []).slice(0, 3), tl: (aa.textoLinha || []).slice(0, 3), fj: (aa.foraJanela || []).slice(0, 3), blocos: aa.blocos || null }; });
}
}
} catch (aa) { v.arqMotivo = String(aa && aa.message || aa); }
z("arq");
try {
var J = a.HidCalcUI, K = a.HidPranchasUI;
if (!B && J && J.dimensionar && K && K.gerar && K._int && K._int.ctxAtual) {
var L = J.estado;
if (J.entrada) J.entrada();
var M = J.dimensionar();
if (M) {
var N = K._int.ctxAtual(); N.pavimentos = x;
var O = K.gerar(N, K._int.lerMemoria(N.obraKey), { pdf: false, dxf: false, abas: true });
if (O && O.ok) { v.hidro = (O.folhas || []).length; v.sobreposicao.hidro = O.verificacao ? (O.verificacao.sobreposicoes || 0) + (O.verificacao.rotuloTubo || 0) + (O.verificacao.rotuloCota || 0) : null; }
else v.hidroMotivo = (O && O.avisos ? O.avisos.join(" ") : "não gerou");
}
try { if (a.BimInstUI) { a.BimInstUI._corVerif = null; } if (a.BIM && a.BIM.editarReconstruir) a.BIM.editarReconstruir(); } catch (aa) {}
L.resultado = null; L.opsNoCalculo = null;
}
} catch (aa) { v.hidroMotivo = String(aa && aa.message || aa); }
z("hidro");
try {
var P = a.EleCircuitosUI;
if (!B && P && P.pranchasNasAbas) {
var Q = P.pranchasNasAbas();
if (Q && Q.ok) { v.ele = Q.folhas; v.sobreposicao.ele = Q.verificacao ? Q.verificacao.sobreposicoes : null; }
else v.eleMotivo = Q && Q.motivo || "não gerou";
}
} catch (aa) { v.eleMotivo = String(aa && aa.message || aa); }
z("ele");
try {
var R = a.ClimCalcUI;
if (!B && w && w.clima && R && R.pranchasNasAbas) {
var S = R.pranchasNasAbas({ ambientes: Array.isArray(w.clima.ambientes) ? w.clima.ambientes : null, estacao: String(w.clima.estacao || ""), pavimentos: x });
if (S && S.ok) { v.clim = S.folhas; v.sobreposicao.clim = S.verificacao ? S.verificacao.sobreposicoes : null; }
else v.climMotivo = S && S.motivo || "não gerou";
}
} catch (aa) { v.climMotivo = String(aa && aa.message || aa); }
z("clim");
if (w && w.cortes) { try { v.cortesModelo = this._cortesExemplo(A); } catch (aa) {} }
try { a.BimProjetosUI._exemploRel = v; } catch (aa) {}
try {
var T = a.BimCena, U = a.BimCenaArm;
if (T && U && U.salvar) {
var V = (U.listar ? U.listar(s) : []).filter(function (aa) { return aa && aa.nome === "Apresentação ao cliente"; })[0];
if (!V) {
var W = T.padrao(), X, Y = w && w.cena && Array.isArray(w.cena.cameras) && w.cena.cameras.length ? w.cena.cameras :
[{ nome: "Fachada", camera: { pos: [16, 3.2, 34], alvo: [6, 1.8, 18], fov: 50 } }, { nome: "Sala e cozinha", camera: { pos: [2.3, 1.6, 18.4], alvo: [8.6, 1.1, 14.6], fov: 60 } }];
W.nome = "Apresentação ao cliente"; W.ambiente.hora = String(w && w.cena && w.cena.hora || "16:30");
Y.forEach(function (aa) { if (!aa || !aa.camera) return; X = T.adicionarCamera(W, { nome: String(aa.nome || "Câmera"), camera: aa.camera }); if (X && X.estado) W = X.estado; });
W.camAtiva = W.cameras.length ? W.cameras[0].id : "";
v.cameras = W.cameras.length;
var Z = U.salvar(s, { nome: "Apresentação ao cliente", estado: W, padrao: false });
v.cena = !!(Z && Z.ok);
} else v.cena = true;
}
} catch (aa) {}
z("cena");
var _ = this;
if (w) {
v.ligadasAdiadas = true;
a.setTimeout(function () {
if (!(_._proj && String(_._proj.obraId) === String(s))) return;
var aa = Date.now(), ba = _._folhasLigadasExemplo(s, t, w);
var ca = _._exemploRel || v; ca.ligadas = ba.ligadas || 0; ca.ligadasFora = ba.fora; ca.tempos = ca.tempos || {}; ca.tempos.ligadas = Date.now() - aa; ca.ligadasProntas = true;
_._exemploLimpo(s);
if (ba.ligadas) g("Folhas ligadas ao 3D prontas na barra de folhas: " + ba.ligadas + " (plantas, cortes, elevações e as plantas de estrutura, hidro, elétrica e climatização de cada pavimento).", "ok", 7000);
}, 1200);
} else { var $ = this._folhasLigadasExemplo(s, t, w); if ($.ligadas) { v.ligadas = $.ligadas; v.ligadasFora = $.fora; } }
z("ligadas");
return v;
},
_folhasLigadasExemplo: function (s, t, u) {
var v = { ligadas: 0, fora: [] };
try {
var w = a.PranchaVivaUI, x = a.PranchaVivaModulo, y = x && x.guarda ? x.guarda("gerar") : null;
var z = a.BimVistasDisc, A = [];
if (u && Array.isArray(u.disciplinas) && z && z.idAuto) {
var B = this._niveisExemplo(s, t.niveis);
u.disciplinas.forEach(function (E) { if (z.kit && z.kit(E)) B.forEach(function (F) { A.push(z.idAuto(E, F.id)); }); });
}
var C = a.BimFolhaUI, D = null;
if (w && w.gerarDoModelo && C && y && y.ok) D = w.gerarDoModelo({ incluirAuto: A });
else if (u && C && C.gerar && C.ativo && C.ativo()) D = C.gerar({ abrir: false, formato: "auto", incluirAuto: A });
if (D && D.ok) { v.ligadas = (D.criadas || 0) + (D.atualizadas || 0); v.fora = (D.puladas || []).map(function (E) { return E.nome + " (" + E.motivo + ")"; }); }
} catch (E) { v.motivo = String(E && E.message || E); }
return v;
},
areaTeste: function () {
var s = this, t = b();
if (!t) return false;
this._fecharComPergunta(function () {
s.descarregarCena();
try { t.bimTrocaObra("", {}); } catch (u) {}
s.esconderInicio();
s.pintarTitulo();
g("Área de teste: o BIM sem obra. O que você modelar aqui fica só nesta área — não entra em obra nenhuma. Para guardar de verdade, use Novo projeto (Início).", "ok", 9000);
s._inicioDaAreaTeste();
});
return true;
},
_inicioDaAreaTeste: function () {
var s = b(), t = a.BimTplInicio, u = this;
if (!s || !this.emAreaTeste()) return false;
var v = s._tplIniCenaVazia ? s._tplIniCenaVazia() : false, w = true;
try { w = !s._nivLer().length; } catch (B) {}
if (!v) return false;
if (!w || !t || !s._tplIniGradeHtml) { try { s._tplIniAbrirPlanta(null); } catch (B) {} return true; }
var x = t.padrao();
if (x) { this._areaTesteComTemplate(x); return true; }
var y = t.inicial(), z = false;
a.UI.modal("Área de teste — começar com qual template?",
'<p class="muted" style="margin:0 0 10px;font-size:12.5px">A área está vazia. O template cria os níveis, as vistas (planta de cada nível, cortes A e B, elevações e 3D), as penas do padrão RA e a fita da disciplina — e abre na planta baixa, pronta para desenhar.</p>' +
'<div data-tpl-box="teste">' + s._tplIniGradeHtml(y, false) + "</div>", [
{ texto: "Sem template (só a planta)", classe: "ghost", onClick: function () { a.UI.fecharModal(); try { s._tplIniAbrirPlanta(null); } catch (B) {} } },
{ texto: "Começar", classe: "primary", onClick: function () {
a.UI.fecharModal();
if (t) t.lembrar(z ? y : null);
u._areaTesteComTemplate(y);
} }
]);
var A = document.querySelector('#modal-bg [data-tpl-box="teste"]');
if (A) s._tplIniLigar(A, function (B, C) { y = B; z = C; });
return true;
},
_areaTesteComTemplate: function (s) {
var t = b(), u = null;
try { u = t._tplIniAreaTeste(s); } catch (w) { u = { ok: false, avisos: [String(w && w.message || w)] }; }
var v = a.BimTplInicio ? a.BimTplInicio.obter(s) : null;
if (u && u.ok) g("Área de teste com o template " + (v ? v.nomeCompleto : s) + ": níveis, vistas e penas prontos. A planta baixa do Térreo está na frente." + (u.avisos && u.avisos.length ? " (" + u.avisos.join("; ") + ")" : ""), "ok", 8000);
else g("Não consegui aplicar o template na área de teste" + (u && u.avisos ? ": " + u.avisos.join("; ") : "") + ".", "erro", 8000);
this.pintarTitulo();
return u;
},
emAreaTeste: function () {
var s = b();
return !this._proj && !!s && String(s._bimSel || "") === "" && s._bimCenaObra === "geral";
},
salvarComo: function () {
var s = this, t = b();
if (!t) return;
if (!t._bimSel) { g("Para salvar como projeto, escolha a obra no alto da tela — ou comece um Novo projeto.", "aviso", 7000); return; }
var u = t._bimSel, v = m(u), w = d().nomePadrao("", v);
a.UI.modal("Salvar como projeto",
'<p class="muted" style="margin:0 0 10px;font-size:12.5px">O que está aberto na obra “' + f(v) + '” vira um projeto: vai para os recentes, para o sistema e para o computador.</p>' +
'<label style="display:block">Nome do arquivo<input type="text" id="bp-como-nome" value="' + f(w) + '" style="width:100%"></label>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var x = document.getElementById("bp-como-nome"), y = String((x && x.value) || "").replace(/\s+/g, " ").trim();
if (!d().nomeArquivo(y)) { g("Dê um nome ao arquivo do projeto.", "aviso"); return; }
var z = d().conflitoDeNome(s._ix, y, u, "");
if (z) { g("Já existe o projeto “" + z.nome + "” nesta obra — escolha outro nome.", "erro"); return; }
a.UI.fecharModal();
try { t._bimEdFlush(); } catch (A) {}
s.entrarSemProjeto();
s._proj = { id: k(), nome: y, obraId: u, obraNome: v, criadoEm: j(), salvoEm: "", base: null, salvo: s.fotoObra(u) };
s.esconderInicio();
s.salvar();
} }
]);
},
salvar: function (s) {
var t = this, u = b(), v = this._proj;
s = s || {};
if (!v || !u) return Promise.resolve({ ok: false });
if (u._bloqueado && u._bloqueado()) return Promise.resolve({ ok: false });
if (!a.OpFormato || !a.BimBcf) { g("O formato .opbim não carregou: nada foi salvo.", "erro"); return Promise.resolve({ ok: false }); }
if (!s._cadPronto && a.Bim2D && a.Bim2D.cadCarregar && u._d2Config && u._d2Config()) {
return a.Bim2D.cadCarregar().then(function () { var A = {}; Object.keys(s).forEach(function (B) { A[B] = s[B]; }); A._cadPronto = true; return t.salvar(A); });
}
try { if (a.BimDelimitaUI) a.BimDelimitaUI.guardar(); } catch (A) {}
try { u._bimEdFlush(); } catch (A) {}
v.obraNome = m(v.obraId) || v.obraNome;
var w;
try { w = u._opbimMontar(); }
catch (A) { g("Não consegui montar o arquivo do projeto: " + (A && A.message || A) + ". Nada foi salvo.", "erro", 9000); return Promise.resolve({ ok: false }); }
var x = this.assinaturaAtual(), y = this.fotoObra(v.obraId), z = this.assinaturaObra(v.obraId);
return this._gravarProjeto(v, w, { substituir: !!s.substituir, assinaturaObra: z }).then(function (A) {
var B = A.sistema || {}, C = A.computador || {};
if (!A.ok) {
g(A.montar ? A.motivo + ". Nada foi salvo." : "NADA foi salvo do projeto “" + v.nome + "”: no sistema, " + (B.motivo || "falhou") + "; no computador, " + (C.motivo || "falhou") + ".", "erro", 12000);
return { ok: false, sistema: B, computador: C };
}
v.salvoEm = A.salvoEm; v.base = x; v.salvo = y;
t.pintarTitulo();
var D = [];
if (B.ok) D.push("no sistema");
if (C.ok && C.arquivo) D.push("no computador (" + (C.caminho || C.arquivo) + ")");
var E = C.baixado ? "; baixei o arquivo .opbim (versão online: ele está na pasta Downloads)" : "";
var F = [];
if (!B.ok) F.push("no sistema não: " + (B.motivo || "falhou"));
if (!C.ok && !C.online) F.push("no computador não: " + (C.motivo || "falhou"));
if (!C.ok && C.online) F.push("o download do .opbim não saiu");
g("Projeto “" + v.nome + "” salvo " + (D.join(" e ") || "") + E + "." + (F.length ? " Atenção — " + F.join("; ") + "." : ""), F.length ? "aviso" : "ok", F.length ? 12000 : 6000);
return { ok: true, sistema: B, computador: C };
})["catch"](function (A) { g("Não consegui salvar o projeto: " + (A && A.message || A), "erro", 9000); return { ok: false }; });
},
_gravarProjeto: function (s, t, u) {
var v = this, w = b(), x = j(), y;
u = u || {};
try {
t.proj.nome = s.nome;
t.proj.extras = t.proj.extras || {};
t.proj.extras["projeto-bim.json"] = { formato: 1, id: s.id, nome: s.nome, obraId: s.obraId, obraNome: s.obraNome, criadoEm: s.criadoEm, salvoEm: x };
if (s.pasta != null) t.proj.extras["projeto-bim.json"].pasta = s.pasta;
y = a.OpFormato.projetoParaZip(t.proj, w._opMeta(), a.BimBcf.zipEscrever);
} catch (B) { return Promise.resolve({ ok: false, montar: true, motivo: "não consegui montar o arquivo do projeto: " + (B && B.message || B) }); }
var z = this._guardarNoSistema(s.id, y, { nome: s.nome, obraId: s.obraId, salvoEm: x });
var A = this._servidor().then(function (B) {
if (a.Demo3d && a.Demo3d.ativa()) return { ok: false, motivo: "a demonstração não grava arquivos no computador" };
if (!B) {
var C = false; try { C = !!w._opBaixar(d().nomeArquivo(s.nome) + d().EXT, y, "application/zip"); } catch (D) {}
return { ok: C, baixado: C, online: true };
}
return v._gravarNoPc(s, y, !!u.substituir);
});
return Promise.all([z, A]).then(function (B) {
var C = B[0] || {}, D = B[1] || {};
if (D.conflito) {
if (!u.automatico && a.confirm("Já existe outro arquivo com este nome na pasta da obra:\n" + (D.caminho || "") + "\n\nSubstituir pelo projeto “" + s.nome + "”?")) {
return v._gravarNoPc(s, y, true).then(function (E) { return [C, E]; });
}
D = { ok: false, motivo: u.automatico ? "já havia outro arquivo com este nome na pasta (" + (D.caminho || D.arquivo || "") + ") — não gravei por cima" : "você não quis substituir o arquivo que já estava na pasta" };
}
return [C, D];
}).then(function (B) {
var C = B[0] || {}, D = B[1] || {};
var E = u.automatico ? (!!C.ok || (!!D.ok && !!D.arquivo)) : (!!C.ok || !!D.ok);
if (!E) return { ok: false, sistema: C, computador: D };
var F = { id: s.id, nome: s.nome, obraId: s.obraId, obraNome: s.obraNome, criadoEm: s.criadoEm, salvoEm: x, abertoEm: x, bytes: y.length, oculto: false, sistema: !!C.ok };
if (D.ok && D.arquivo) { F.computador = D.arquivo; F.caminho = D.caminho || ""; F.computadorEm = x; }
if (s.pasta != null) F.pasta = s.pasta;
if (D.baixado) F.baixado = true;
return v._mexerIndice(function (G) {
var H = d().registrar(G, F);
return u.assinaturaObra ? d().marcarObra(H, s.obraId, u.assinaturaObra) : H;
}).then(function () { if (!u.automatico) v._fotografar(s.id); return { ok: true, sistema: C, computador: D, salvoEm: x }; });
});
},
_gravarNoPc: function (s, t, u) {
var v = "obra=" + encodeURIComponent(s.obraNome || "") + "&nome=" + encodeURIComponent(s.nome) + "&id=" + encodeURIComponent(s.id) + (u ? "&substituir=1" : "");
if (s.pasta != null) v = "fora=1&nome=" + encodeURIComponent(s.nome) + "&id=" + encodeURIComponent(s.id) + (s.pasta ? "&pasta=" + encodeURIComponent(s.pasta) : "") + (u ? "&substituir=1" : "");
return fetch("/__projetos/salvar?" + v, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: t })
.then(function (w) { return w.json().then(function (x) { return { status: w.status, j: x }; }, function () { return { status: w.status, j: null }; }); })
.then(function (w) {
if (w.status === 409 && w.j && w.j.codigo === "existe") return { ok: false, conflito: true, caminho: w.j.caminho, arquivo: w.j.arquivo };
if (w.j && w.j.ok) {
if (s.pasta != null && w.j.pasta) s.pasta = w.j.pasta;
return { ok: true, arquivo: w.j.arquivo, caminho: w.j.caminho };
}
return { ok: false, motivo: (w.j && w.j.erro) || ("o servidor local respondeu " + w.status) };
})["catch"](function () { return { ok: false, motivo: "o servidor local do OrçaPRO não respondeu" }; });
},
vincularObra: function () {
var s = this, t = b(), u = this._proj;
if (!u || !t || !l(u.obraId)) return Promise.resolve(false);
if (!n().length) { g("Não há obra nesta conta para vincular. Crie a obra primeiro (Obras).", "aviso", 7000); return Promise.resolve(false); }
return this.salvar().then(function (v) {
if (!v || !v.ok) { g("Salve o projeto antes de vincular: nada foi mudado.", "erro"); return false; }
var w, x, y = u.pasta;
try {
w = t._opbimMontar();
w.proj.nome = u.nome; w.proj.extras = w.proj.extras || {};
w.proj.extras["projeto-bim.json"] = { formato: 1, id: u.id, nome: u.nome, obraId: u.obraId, obraNome: "Sem obra", criadoEm: u.criadoEm, salvoEm: u.salvoEm, pasta: y || "" };
x = a.OpFormato.projetoParaZip(w.proj, t._opMeta(), a.BimBcf.zipEscrever);
} catch (z) { g("Não consegui preparar o vínculo: " + (z && z.message || z), "erro"); return false; }
return s.abrirBytes(x, { vincular: true, id: u.id }).then(function (z) {
if (!z || !s._proj || l(s._proj.obraId)) return false;
if (y != null) s._proj.pasta = y;
return s.salvar().then(function (A) {
if (A && A.ok) g("Projeto “" + s._proj.nome + "” vinculado à obra “" + s._proj.obraNome + "”.", "ok", 6000);
return !!(A && A.ok);
});
});
});
},
abrirProjeto: function () {
var s = this;
a.UI.modal("Abrir projeto",
'<p class="muted" style="margin:0 0 12px;font-size:12.5px">De onde vem o projeto?</p>' +
'<div style="display:grid;gap:8px"><button type="button" class="btn" data-bp-de="sistema">' + i("abrir", 15) + " Do sistema — os projetos guardados neste aparelho</button>" +
'<button type="button" class="btn" data-bp-de="computador">' + i("pasta", 15) + " Do computador — um arquivo .opbim</button></div>",
[{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }]);
var t = document.getElementById("modal-bg");
if (t) t.addEventListener("click", function (u) {
var v = u.target && u.target.closest ? u.target.closest("[data-bp-de]") : null;
if (!v) return;
a.UI.fecharModal();
if (v.getAttribute("data-bp-de") === "sistema") s.abrirDoSistema(); else s.abrirDoComputador();
});
},
abrirDoSistema: function () {
var s = this;
return this._lerIndice().then(function (t) {
var u = d().doSistema(t);
var v = !u.length ? '<p class="muted">Nenhum projeto guardado neste aparelho ainda. Crie um em “Novo projeto” — ao salvar, ele fica aqui.</p>'
: '<table class="bp-tab" style="width:100%"><tbody>' + u.map(function (x) {
return '<tr><td><b>' + f(x.nome) + '</b><div class="muted" style="font-size:11.5px">obra ' + f(x.obraNome || m(x.obraId) || "—") + " · salvo em " + f(h(x.salvoEm)) + (x.oculto ? " · fora da lista de recentes" : "") + "</div></td>" +
'<td style="text-align:right;white-space:nowrap"><button type="button" class="btn sm primary" data-bp-sis="' + f(x.id) + '">Abrir</button></td></tr>';
}).join("") + "</tbody></table>";
a.UI.modal("Projetos do sistema", v, [{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }]);
var w = document.getElementById("modal-bg");
if (w) w.addEventListener("click", function (x) {
var y = x.target && x.target.closest ? x.target.closest("[data-bp-sis]") : null;
if (!y) return;
a.UI.fecharModal();
s.abrirRecente(y.getAttribute("data-bp-sis"));
});
return u.length;
});
},
abrirDoComputador: function () {
var s = this;
return this._servidor().then(function (t) {
if (!t) { s._escolherArquivo(); return 0; }
return fetch("/__projetos/listar", { cache: "no-store" }).then(function (u) { return u.json(); }).then(function (u) {
var v = (u && u.arquivos) || [];
var w = '<p class="muted" style="margin:0 0 10px;font-size:12.5px">Pasta: <b>' + f((u && u.pasta) || t.pasta) + "</b></p>" +
(!v.length ? '<p class="muted">Nenhum .opbim nesta pasta ainda.</p>'
: '<table class="bp-tab" style="width:100%"><tbody>' + v.map(function (y, z) {
return '<tr><td><b>' + f(y.nome) + '</b><div class="muted" style="font-size:11.5px">' + f(y.obra ? "pasta da obra " + y.obra : "na raiz da pasta") + " · " + f(h(y.em)) + "</div></td>" +
'<td style="text-align:right;white-space:nowrap"><button type="button" class="btn sm primary" data-bp-pc="' + z + '">Abrir</button></td></tr>';
}).join("") + "</tbody></table>");
a.UI.modal("Projetos do computador", w, [
{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Procurar outro arquivo…", classe: "", onClick: function () { a.UI.fecharModal(); s._escolherArquivo(); } }
]);
var x = document.getElementById("modal-bg");
if (x) x.addEventListener("click", function (y) {
var z = y.target && y.target.closest ? y.target.closest("[data-bp-pc]") : null;
if (!z) return;
var A = v[+z.getAttribute("data-bp-pc")];
a.UI.fecharModal();
if (A) s._abrirDoDisco(A);
});
return v.length;
})["catch"](function () { s._escolherArquivo(); return 0; });
});
},
_abrirDoDisco: function (s) {
var t = this;
return fetch("/__projetos/ler?arquivo=" + encodeURIComponent(s.arquivo), { cache: "no-store" }).then(function (u) {
if (!u.ok) return u.json().then(function (v) { throw new Error((v && v.erro) || ("erro " + u.status)); }, function () { throw new Error("erro " + u.status); });
return u.arrayBuffer();
}).then(function (u) {
return t.abrirBytes(new Uint8Array(u), { computador: s.arquivo, caminho: s.caminho || "", id: s.id || "", arquivoNome: s.nome });
})["catch"](function (u) { g("Não abri " + s.nome + ": " + (u && u.message || u), "erro", 9000); return false; });
},
_escolherArquivo: function () {
var s = this, t = b();
if (!t || !t._opEscolherArquivo) return;
t._opEscolherArquivo(".opbim,application/zip", function (u) {
u.arrayBuffer().then(function (v) { return s.abrirBytes(new Uint8Array(v), { arquivoNome: String(u.name || "").replace(/\.opbim$/i, "") }); })
["catch"](function (v) { g("Não consegui ler " + u.name + ": " + (v && v.message || v), "erro"); });
});
},
abrirRecente: function (s) {
var t = this;
return this._lerIndice().then(function (u) {
var v = d().obter(u, s);
if (!v) { g("Este projeto não está mais na lista deste aparelho.", "erro"); return false; }
return t._bytesDe(v).then(function (w) {
if (!w) {
g("O arquivo de “" + v.nome + "” não está neste aparelho" + (v.caminho ? " nem em " + v.caminho : "") + ". Abra o .opbim pelo “Abrir projeto do computador”.", "erro", 10000);
return false;
}
return t.abrirBytes(w, { id: v.id, nome: v.nome, obraId: v.obraId, obraNome: v.obraNome, sistema: v.sistema, computador: v.computador, caminho: v.caminho });
});
});
},
_bytesDe: function (s) {
var t = this;
var u = (s.sistema && a.Idb) ? a.Idb.get(d().chaveIdb(e(), s.id)).then(function (v) { return (v && v.bytes) ? new Uint8Array(v.bytes) : null; }, function () { return null; }) : Promise.resolve(null);
return u.then(function (v) {
if (v || !s.computador) return v;
return t._servidor().then(function (w) {
if (!w) return null;
return fetch("/__projetos/ler?arquivo=" + encodeURIComponent(s.computador), { cache: "no-store" })
.then(function (x) { return x.ok ? x.arrayBuffer() : null; }).then(function (x) { return x ? new Uint8Array(x) : null; })["catch"](function () { return null; });
});
});
},
abrirBytes: function (s, t) {
var u = this, v = b();
t = t || {};
if (!v || !a.OpFormato || !a.BimBcf) { g("O formato .opbim não carregou.", "erro"); return Promise.resolve(false); }
return a.OpFormato.lerProjeto(s, a.BimBcf.zipLer, { validarFamilia: a.Familia ? a.Familia.validar : null, inflar: v._opInflar() }).then(function (w) {
if (!w.ok) { g("Não abri o projeto: " + w.erros.join("; "), "erro", 9000); return false; }
var x = (w.extras && w.extras["projeto-bim.json"]) || {};
var y = {
id: String(x.id || t.id || "") || k(),
nome: String(x.nome || t.nome || w.nome || t.arquivoNome || "Projeto"),
obraId: String(x.obraId || t.obraId || ""), obraNome: String(x.obraNome || t.obraNome || ""),
criadoEm: String(x.criadoEm || ""), salvoEm: String(x.salvoEm || "")
};
if (x.pasta != null) y.pasta = String(x.pasta || "");
if (t.vincular) y.vincular = true;
return u._garantirObra(y).then(function (z) {
if (!z) return false;
return new Promise(function (A) {
u._fecharComPergunta(function () { u._aplicar(w, y, t, s).then(A, function () { A(false); }); }, function () { A(false); });
});
});
});
},
_garantirObra: function (s) {
var t = n();
if (l(s.obraId) && !s.vincular) { s.obraNome = "Sem obra"; return Promise.resolve(true); }
if (s.obraId && t.some(function (u) { return String(u.id) === s.obraId; })) { s.obraNome = m(s.obraId) || s.obraNome; return Promise.resolve(true); }
return new Promise(function (u) {
var v = s.vincular ? "Vincular o projeto “" + f(s.nome) + "” a qual obra? A modelagem vai para a obra escolhida; o arquivo continua na mesma pasta." :
s.obraId ? "O projeto “" + f(s.nome) + "” é da obra “" + f(s.obraNome || s.obraId) + "”, que não existe nesta conta." : "Em que obra o projeto “" + f(s.nome) + "” entra?";
var w = t.map(function (x) { return '<option value="' + f(x.id) + '">' + f(x.nome || "Obra") + "</option>"; }).join("");
a.UI.modal("Obra do projeto", '<p style="margin:0 0 10px">' + v + "</p>" +
'<label style="display:block">Obra<select id="bp-obra-esc" style="width:100%"><option value="">— escolha a obra —</option>' + w + "</select></label>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); u(false); } },
{ texto: s.vincular ? "Vincular" : "Abrir nesta obra", classe: "primary", onClick: function () {
var x = document.getElementById("bp-obra-esc"), y = x ? x.value : "";
if (!y) { g("Escolha a obra.", "aviso"); return; }
a.UI.fecharModal();
s.obraOrigem = s.obraId; s.obraId = y; s.obraNome = m(y);
u(true);
} }
]);
});
},
_obraDosNiveis: function (s) {
var t = {}, u = "", v = 0;
((s && s.niveis) || []).forEach(function (w) { var x = String((w && w.id) || ""), y = x.indexOf("::"); if (y > 0) { var z = x.slice(0, y); t[z] = (t[z] || 0) + 1; if (t[z] > v) { v = t[z]; u = z; } } });
return u;
},
_aplicar: function (s, t, u, v) {
var w = this;
return this._lerIndice().then(function () { return w._aplicarJa(s, t, u, v); });
},
_aplicarJa: function (s, t, u, v, w) {
var x = this, y = b();
try { if (y && y._bimEdFlush) y._bimEdFlush(); } catch (E) {}
var z = this.conferirObra(t.obraId);
if (w && w.obra === t.obraId && w.ass !== this.assinaturaCopia(t.obraId)) w = null;
if (z.tem && !z.salva && !(w && w.obra === t.obraId)) {
var A = this.nomeAnterior(t.obraId);
if (!a.confirm(this._textoSubstituir(t.obraId, z, "Abrir o projeto “" + t.nome + "”", A))) { this._semNadaAberto(); return Promise.resolve(false); }
var B = this.assinaturaCopia(t.obraId);
return this.guardarAnterior(t.obraId, A).then(function (E) {
if (!E || !E.ok) { x._semNadaAberto(); return false; }
return x._aplicarJa(s, t, u, v, { obra: t.obraId, ass: B });
});
}
var C = t.obraOrigem || this._obraDosNiveis(s.modelo);
if (C && C !== t.obraId) s.modelo = d().rechavear(s.modelo, C, t.obraId);
this._abrindo = true;
this.esconderInicio();
this.descarregarCena();
try { y.bimTrocaObra(t.obraId, { semCena: true }); } catch (E) {}
var D = null;
try { D = y._opbimAplicar(s); } catch (E) { D = null; }
return Promise.resolve(D).then(function () {
x._abrindo = false;
y._bimCenaObra = t.obraId;
x._abrirPlantaDoProjeto();
var E = j();
x._proj = { id: t.id, nome: t.nome, obraId: t.obraId, obraNome: m(t.obraId) || t.obraNome, criadoEm: t.criadoEm || E, pasta: t.pasta != null ? t.pasta : undefined,
salvoEm: t.salvoEm || E, base: null, salvo: null };
x._proj.base = x.assinaturaAtual();
x._proj.salvo = x.fotoObra(t.obraId);
var F = x._proj, G = x.assinaturaObra(t.obraId);
var H = { id: F.id, nome: F.nome, obraId: F.obraId, obraNome: F.obraNome, criadoEm: F.criadoEm, salvoEm: F.salvoEm, abertoEm: E, bytes: v ? v.length : 0, oculto: false };
if (u.computador) { H.computador = u.computador; H.caminho = u.caminho || ""; H.computadorEm = F.salvoEm; }
var I = (u.sistema || !v) ? Promise.resolve({ ok: !!u.sistema }) : x._guardarNoSistema(F.id, v, { nome: F.nome, obraId: F.obraId, salvoEm: F.salvoEm });
return I.then(function (J) {
H.sistema = !!(J && J.ok);
return x._mexerIndice(function (K) { return d().marcarObra(d().registrar(K, H), F.obraId, G); });
}).then(function () { x.pintarTitulo(); setTimeout(function () { if (!x.inicioVisivel()) x._fotografar(F.id); }, 5000); return true; });
}, function (E) {
x._abrindo = false;
g("Não consegui abrir o projeto: " + (E && E.message || E), "erro", 9000);
return false;
});
},
retomar: function (s) {
var t = this, u = b(), v = (s && s.proj) || null;
if (!u || !s || this._proj || !this.inicioVisivel()) return Promise.resolve(false);
var w = v ? v.obraId : (s.cena === "geral" ? "" : String(s.cena || ""));
if (w && !l(w) && !n().some(function (y) { return String(y.id) === w; })) return Promise.resolve(false);
if (v && (!v.id || !w)) return Promise.resolve(false);
if (!v) {
this.esconderInicio();
u.bimTrocaObra(w, {});
var x = null; try { x = w ? u._bimRestaurar() : null; } catch (y) {}
return Promise.resolve(x).then(function () { t._retomarVista(s.vista); t.pintarTitulo(); return true; }, function () { return true; });
}
return this._lerIndice().then(function (y) {
var z = d().obter(y, v.id);
if (!v.salvoEm) return { e: z, r: null };
if (!z || !a.OpFormato || !a.BimBcf) return null;
return t._bytesDe(z).then(function (A) {
if (!A) return null;
return a.OpFormato.lerProjeto(A, a.BimBcf.zipLer, { validarFamilia: a.Familia ? a.Familia.validar : null, inflar: u._opInflar() })
.then(function (B) { return B && B.ok ? { e: z, r: B } : null; });
});
}).then(function (y) {
if (!y || t._proj || !t.inicioVisivel()) return false;
var z = y.r, A = y.e || {}, B = (z && z.modelo) || {}, C = c();
var D = !!v.salvoEm && (!A.salvoEm || A.salvoEm === v.salvoEm);
t._abrindo = true;
t.esconderInicio();
t.descarregarCena();
var E = t._cenaSeq, F = function () { return t._cenaSeq === E && !t._proj; };
u.bimTrocaObra(w, { semCena: true });
u._bimTrazidos = null;
var G = Promise.resolve();
if (z) {
try { t._retomarExtras(u, w, z.extras || {}); } catch (I) {}
var H = function (I) { return I.buffer.slice(I.byteOffset, I.byteOffset + I.byteLength); };
(z.ifcs || []).forEach(function (I) {
var J = ((B.disciplinas || []).filter(function (K) { return K.nome === I.nome || K.nome + ".ifc" === I.nome; })[0] || {}).disciplina;
G = G.then(function () { return F() && C && C.abrirBytes ? C.abrirBytes(H(I.bytes), I.nome, J) : null; });
});
(z.malhas || []).forEach(function (I) {
var J = ((B.malhas || []).filter(function (K) { return K.nome === I.nome; })[0] || {}).opcoes || {};
G = G.then(function () { return F() && C && C.importarMalha ? C.importarMalha(I.nome, H(I.bytes), J) : null; });
});
}
return G.then(function () { return true; }, function (I) { return I || new Error("arquivo"); }).then(function (I) {
if (!F()) return false;
if (I !== true) {
t._abrindo = false; t.fechar({});
return false;
}
if (z && C && C.parametrosExtras && z.extras) { try { C.parametrosExtras(z.extras); } catch (N) {} }
var J = null; try { J = u._bimEdOpsDe ? { ops: u._bimEdOpsDe(w) } : a.Store.obter(e(), "bim_edicoes", w); } catch (N) {}
u._bimCenaObra = w;
if (C && C.editarAplicar) C.editarAplicar((J && J.ops) || []);
t._abrindo = false;
var K = null;
if (z) {
var L = t._obraDosNiveis(B); if (L && L !== w) B = d().rechavear(B, L, w);
if (Array.isArray(B.edicao) && Array.isArray(B.niveis)) {
K = { ops: B.edicao, niveis: B.niveis.map(function (N) { var O = o(N); O.obraId = w; return O; }), d2: B.desenho2d || t.fotoObra(w).d2 };
}
}
t._proj = { id: v.id, nome: v.nome, obraId: w, obraNome: m(w) || v.obraNome, criadoEm: v.criadoEm, pasta: v.pasta, salvoEm: v.salvoEm || "", base: D ? (v.base || "") : "", salvo: K };
try { u._nivArvore(); } catch (N) {}
try { u._bimCascaContexto(); } catch (N) {}
t._abrirPlantaDoProjeto();
t._retomarVista(s.vista);
t.pintarTitulo();
var M = null;
try { M = z ? u._bimTrazerAusentes({ auto: true }) : u._bimRestaurar(); } catch (N) {}
Promise.resolve(M).then(function () { t.pintarTitulo(); }, function () {});
return true;
});
})["catch"](function () { t._abrindo = false; if (!t._proj) t._semNadaAberto(); return false; });
},
_retomarExtras: function (s, t, u) {
s._opExtras = { obra: t, dados: u };
if (!s._d2Config || !s._d2Config()) return;
Object.keys(u).forEach(function (v) {
var w = /^cad-(.+)\.json$/.exec(v); if (!w || !u[v] || !Array.isArray(u[v].s)) return;
if (!a.Bim2D._cadMem[w[1]]) a.Bim2D._cadMem[w[1]] = u[v];
});
},
_retomarVista: function (s) {
var t = b(); if (!t || !s || !s.id) return;
try {
if (s.tipo === "2d") { if (t._d2Config() && a.Bim2D.def(s.id)) t._d2Abrir(s.id, s.nome || a.Bim2D.def(s.id).nome || "Planta baixa"); }
else if (s.tipo === "folha") { if (a.BimFolhaUI) a.BimFolhaUI.abrir(s.id); }
else if (s.id === "3d" && t._bimVxEst().ativa !== "3d") t._bimVxAtivar("3d");
} catch (u) {}
},
abrirModelosDaObra: function (s) {
var t = this, u = b();
if (!u || !s) return Promise.resolve(false);
return new Promise(function (v) {
t._fecharComPergunta(function () {
t.esconderInicio();
t.descarregarCena();
u.bimTrocaObra(s);
var w = null;
try { w = u._bimRestaurar(); } catch (x) { w = null; }
Promise.resolve(w).then(function () { v(true); }, function () { v(true); });
}, function () { v(false); });
});
},
_semNadaAberto: function () {
if (this._proj || !(a.App && a.App.view === "bim")) return;
var s = c(), t = true;
try { t = !((s && s.modelos) || []).some(function (u) { return u && !u.sintetico; }) && !((s && s.editarOps) ? s.editarOps() : []).length; } catch (u) {}
if (t) this.mostrarInicio();
},
tirarDaLista: function (s) {
var t = this;
return this._mexerIndice(function (u) { return d().ocultar(u, s); }).then(function () {
t._pintarInicio();
g("Saiu da lista de recentes. O projeto continua no sistema (Abrir projeto do sistema).", "ok");
return true;
});
},
abrirPasta: function (s) {
var t = this;
return this._lerIndice().then(function (u) {
var v = d().obter(u, s);
if (!v || !v.computador) { g("Este projeto não tem arquivo na pasta do computador.", "aviso"); return false; }
return fetch("/__projetos/abrir-pasta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ arquivo: v.computador }) })
.then(function (w) { return w.json(); }).then(function (w) {
if (w && w.ok) { g("Abri a pasta do projeto: " + (w.caminho || v.caminho || v.computador), "ok", 6000); return true; }
g("Não abri a pasta: " + ((w && w.erro) || "o servidor local recusou") + ".", "erro", 8000); return false;
})["catch"](function () { g("A pasta só abre no OrçaPRO instalado no computador.", "aviso"); return false; });
});
},
_host: function () {
var s = null;
try { s = (a.BimShell && a.BimShell.palco) ? a.BimShell.palco() : null; } catch (u) {}
if (s && document.body.contains(s)) return s;
var t = document.getElementById("bim-canvas");
return t ? t.parentNode : null;
},
inicioVisivel: function () {
var s = this._inicio;
return !!(s && s.style.display !== "none" && document.body.contains(s));
},
mostrarInicio: function () {
var s = this, t = this._host();
if (!t || (b() && b()._b4Janela3d)) return false;
this._css();
var u = this._inicio;
if (!u || !t.contains(u)) {
u = document.createElement("div");
u.className = "bp-inicio";
u.setAttribute("data-bp-inicio", "1");
u.setAttribute("role", "region");
u.setAttribute("aria-label", "Início do BIM: novo projeto, abrir projeto e projetos recentes");
t.appendChild(u);
this._inicio = u;
this._ligarInicio(u);
}
u.style.display = "";
this._marcarInicio(true);
this._tirarFaixa();
this._pintarInicio();
this._lerIndice().then(function () { s._pintarInicio(); });
this._servidor().then(function () { s._pintarInicio(); });
this._lerApagadas();
return true;
},
esconderInicio: function () { if (this._inicio) { this._inicio.style.display = "none"; if (this._inicio._bi && this._inicio._bi.palco) this._inicio._bi.palco.parar(); } this._marcarInicio(false); },
_marcarInicio: function (s) {
try {
var t = a.BimShell && a.BimShell.raiz ? a.BimShell.raiz() : null;
if (!t) return;
if (s) t.setAttribute("data-rv-inicio", "1"); else t.removeAttribute("data-rv-inicio");
} catch (u) { }
},
_pintarInicio: function () {
var s = this._inicio;
if (!s || s.style.display === "none") return;
var t = this._ix || d().indiceNormal(null), u = d().recentes(t), v = c(), w = b(), x = false;
try { x = !!(((v && v.modelos) || []).length || ((v && v.editarOps) ? v.editarOps() : []).length); } catch (G) {}
var y = this._srvRes;
var z = x && !this._proj && w && w._bimSel;
if (!s._bi || !s.contains(s._bi.cartao)) {
s.innerHTML = '<div class="bp-cartao bi-cartao"><div class="bi-topo"><div class="bp-cab" data-bi-vao="cab"></div><nav class="bi-nav" data-bi-vao="nav" aria-label="Partes desta tela"></nav></div>' +
'<div class="bi-hero"><div class="bi-mural" aria-hidden="true"></div><div class="bi-palco" data-bi-palco></div><aside class="bi-prazo" data-bi-vao="prazo"></aside></div>' +
'<div class="bi-miolo"><div data-bi-vao="acoes" data-bi-parte="projetos"></div><div data-bi-vao="nativ"></div><div class="bi-esq" data-bi-vao="esq"></div><div data-bi-vao="tpls"></div><div data-bi-vao="destaque"></div>' +
'<section class="bi-mundo-s" data-bi-parte="mundo"><header><h3>O BIM no mundo e no Brasil</h3><p>Gire o globo e escolha um país, um estado ou uma cidade para ver o que ele exige e desde quando.</p></header><div class="bm" data-bi-vao="mundo"></div></section>' +
'<div data-bi-vao="brasil" data-bi-parte="brasil"></div><div data-bi-vao="leituras" data-bi-parte="leituras"></div>' +
'<div class="bi-par"><div data-bi-vao="eventos" data-bi-parte="eventos"></div><div data-bi-vao="novo"></div></div><div data-bi-vao="casa" data-bi-parte="casa"></div><div data-bi-vao="pe"></div></div></div>';
var A = {}; [].forEach.call(s.querySelectorAll("[data-bi-vao]"), function (G) { A[G.getAttribute("data-bi-vao")] = G; });
s._bi = { cartao: s.firstChild, vaos: A, html: {}, palco: null };
var B = s.querySelector("[data-bi-palco]");
if (a.BimInicio && a.BimCuboLogo) s._bi.palco = a.BimInicio.palco(B); else B.style.display = "none";
if (a.BimInicio) a.BimInicio.ligar(s, A);
}
var C = s._bi;
function D(G, H) { if (C.html[G] === H) return; C.html[G] = H; C.vaos[G].innerHTML = H; }
D("cab", '<div class="bp-marca">' + (a.IconesBim ? a.IconesBim.marca(30) : i("obra", 28)) + '</div><div style="flex:1;min-width:0"><h2 aria-label="NativBIM 2027">' + (a.IconesBim && a.IconesBim.marcaN ? a.IconesBim.marcaN() + "ativBIM" : "NativBIM") + ' <b class="bi-ano">2027</b></h2>' +
"<p>Abra um projeto ou comece um novo. O modelo só entra na tela quando você escolher.</p></div>" +
(z ? '<button type="button" class="bp-mini" data-bp="salvar-como" title="O que está aberto na obra “' + f(m(w._bimSel)) + '” vira um projeto (recentes, sistema e computador)">Salvar o que está aberto como projeto</button>' : "") +
(x ? '<button type="button" class="bp-mini" data-bp="voltar">Voltar ao modelo</button>' : "") +
(a.PranchaVivaUI && x ? '<button type="button" class="bp-mini bp-mini-pri" data-bp="pviva" title="As pranchas do projeto aberto: toque num ponto e o 3D abre ali">' + i("prancha", 14) + "Prancha Viva</button>" : ""));
var E = '<section class="bp-sec" data-bp-recentes><h3>Projetos recentes</h3>' + this._htmlRecentes(u, y) + "</section>";
var F = '<section class="bp-sec bp-ref" data-bp-referencia><h3>Projeto de referência</h3>' +
'<button type="button" class="bp-bt bp-ex bp-ref-card" data-bp="referencia" title="Abre a casa de referência numa obra de exemplo, separada das suas obras">' +
'<img class="bi-foto" src="img/inicio/casa-referencia.webp" alt="Fachada da casa de referência" width="760" height="380" loading="lazy">' +
"<b>Residência contemporânea, dois pavimentos</b>" +
"<span>Arquitetura, estrutura, hidráulica, elétrica, climatização, orçamento e as pranchas prontas, ligadas ao 3D.</span></button>" +
"</section>" +
'<section class="bp-sec bp-exemplo" data-bp-exemplo><h3>Projeto exemplo completo</h3><div class="bp-exemplo-linha">' +
'<button type="button" class="bp-bt bp-ex" data-bp="exemplo" title="Abre o exemplo numa obra de exemplo, separada das suas obras">' +
"<b>" + i("obra", 16) + "Casa térrea, 3 quartos</b>" +
"<span>Todas as disciplinas, terreno e orçamento 100 %, feitos pelos comandos do programa.</span></button>" +
'<button type="button" class="bp-mini bp-mini-pri" data-bp="exemplo-cliente" title="Abre o exemplo e as pranchas dele na Prancha Viva: toque num ponto da folha e o 3D abre ali">' + i("prancha", 14) + "Mostrar ao cliente</button>" +
"</div></section>";
D("esq", u.length ? E + F : F + E);
D("acoes", '<div class="bp-acoes">' +
'<button type="button" class="bp-bt bp-pri" data-bp="novo"><b>' + i("obra", 16) + "Novo projeto</b><span>Nome, obra, níveis e paredes</span></button>" +
'<button type="button" class="bp-bt" data-bp="abrir-sistema"><b>' + i("abrir", 16) + "Abrir projeto do sistema</b><span>Guardados neste aparelho</span></button>" +
'<button type="button" class="bp-bt" data-bp="abrir-computador"' + (y && y.pasta ? ' title="' + f(y.pasta) + '"' : "") + "><b>" + i("pasta", 16) + "Abrir projeto do computador</b><span>Um arquivo .opbim</span></button>" +
'<button type="button" class="bp-bt" data-bp="teste"><b>' + i("editar", 16) + "Área de teste</b><span>O BIM vazio, sem obra, para experimentar</span></button>" +
"</div>" + this._htmlApagadas());
D("tpls", a.BimTplInicio ? '<section class="bp-sec bp-tpls" data-bp-tpls><h3>Começar do zero com um template</h3><div class="bp-tpl-grade">' +
a.BimTplInicio.grupos().map(function (G) {
return '<button type="button" class="bp-tpl" data-bp="tpl" data-id="' + f(G.id) + '" title="' + f(G.descricao) + '"><img src="img/inicio/tpl-' + f(G.id) + '.webp" alt="" width="640" height="384" loading="lazy">' +
"<b>" + f(G.nome) + "</b><span>" + f(G.sub) + "</span></button>";
}).join("") + '</div><p class="bp-sub" style="margin:8px 0 0">Níveis, vistas, penas e prancha do padrão RA já prontos.</p></section>' : "");
D("pe", '<section class="bp-sec" data-bp-modelos><h3>Modelos IFC salvos na obra</h3>' + this._htmlModelos() + "</section>" +
'<p class="bp-rodape">Arraste para cá um projeto .opbim (abre o projeto) ou um modelo .ifc (abre sem projeto).</p>');
if (a.NativMenuUI) a.NativMenuUI.faixa(C.vaos.nativ);
if (C.palco) C.palco.tocar();
this._porFotos(u);
},
_chaveFoto: function (s) { return "foto:" + d().chaveIdb(e(), s); },
_fotografar: function (s) {
var t = c(), u = null, v = null;
try {
if (!s || !this._proj || this._proj.id !== s || !a.Idb || !t || !t.fotoIso || !t.edificacao) return false;
u = t.edificacao(); v = u && u.caixa; if (!v) return false;
var w = 35 * Math.PI / 180, x = 30 * Math.PI / 180, y = Math.cos(w), z = Math.sin(w), A = Math.cos(x), B = Math.sin(x), C = [], D = [], E = 0.4;
var F = [y, 0, -z], G = [-B * z, A, -B * y], H = [A * z, B, A * y], I = [v.min[0] - E, v.min[1] - E, v.min[2] - E], J = [v.max[0] + E, v.max[1] + E, v.max[2] + E];
[I[0], J[0]].forEach(function (R) { [I[1], J[1]].forEach(function (S) { [I[2], J[2]].forEach(function (T) { C.push(F[0] * R + F[2] * T); D.push(-(G[0] * R + G[1] * S + G[2] * T)); }); }); });
var K = Math.min.apply(null, C), L = Math.max.apply(null, C), M = Math.min.apply(null, D), N = Math.max.apply(null, D), O = ((L - K) - 2 * (N - M)) / 2;
if (O > 0) { M -= O / 2; N += O / 2; } else { K += O; L -= O; }
var P = [(I[0] + J[0]) / 2, (I[1] + J[1]) / 2, (I[2] + J[2]) / 2];
var Q = t.fotoIso({ R: F, U: G, V: H, T: P, uT: F[0] * P[0] + F[2] * P[2], vT: -(G[0] * P[0] + G[1] * P[1] + G[2] * P[2]), u0: K, u1: L, v0: M, v1: N, min: I, max: J, largura: 640, instalacoes: false });
if (!Q || !Q.ok || !Q.url) return false;
this._fotos = this._fotos || {}; this._fotos[s] = Q.url;
a.Idb.set(this._chaveFoto(s), Q.url)["catch"](function () {});
return true;
} catch (R) { return false; }
},
_porFotos: function (s) {
var t = this, u = this._inicio; if (!u || !a.Idb) return;
this._fotos = this._fotos || {};
function v(w, x) { [].forEach.call(u.querySelectorAll("[data-bi-foto]"), function (y) { if (y.getAttribute("data-bi-foto") === String(w) && !y.querySelector("img")) { var z = document.createElement("img"); z.alt = ""; z.src = x; y.innerHTML = ""; y.appendChild(z); y.classList.add("bi-com-foto"); } }); }
s.slice(0, 12).forEach(function (w) {
if (t._fotos[w.id]) { v(w.id, t._fotos[w.id]); return; }
a.Idb.get(t._chaveFoto(w.id)).then(function (x) { if (x && /^data:image\//.test(x)) { t._fotos[w.id] = x; v(w.id, x); } }, function () {});
});
},
_htmlRecentes: function (s, t) {
if (!s.length) return '<p class="bp-vazio">Nenhum projeto ainda. O que você salvar aparece aqui, com a obra e a data.</p>';
return '<table class="bp-tab"><tbody>' + s.map(function (u) {
var v = [];
if (u.sistema) v.push('<span class="bp-chip" title="Guardado no banco deste aparelho: abre rápido, sem rede">Sistema</span>');
if (u.computador) {
var w = u.computadorEm && u.salvoEm && u.computadorEm !== u.salvoEm;
v.push('<span class="bp-chip' + (w ? " bp-velho" : "") + '" title="' + f(u.caminho || u.computador) + '">' + (w ? "Computador (cópia de " + f(h(u.computadorEm)) + ")" : "Computador") + "</span>");
}
if (u.baixado) v.push('<span class="bp-chip" title="Versão online: o .opbim foi baixado para a pasta Downloads">Baixado (.opbim)</span>');
return '<tr data-bp-proj="' + f(u.id) + '"><td class="bi-td-foto"><button type="button" class="bi-foto-bt" data-bp="abrir-recente" data-id="' + f(u.id) + '" data-bi-foto="' + f(u.id) + '" tabindex="-1" aria-hidden="true">' + i("obra", 26) + '</button></td><td class="bi-td-nome"><b class="bp-nome">' + f(u.nome) + '</b><div class="bp-sub">obra ' + f(u.obraNome || m(u.obraId) || "—") + "</div></td>" +
'<td class="bp-quando">' + f(h(u.salvoEm)) + "</td>" +
'<td class="bp-onde">' + (v.join("") || '<span class="bp-sub">—</span>') + "</td>" +
'<td class="bp-acoes-linha"><button type="button" class="bp-mini bp-mini-pri" data-bp="abrir-recente" data-id="' + f(u.id) + '">Abrir</button>' +
'<button type="button" class="bp-mini" data-bp="tirar" data-id="' + f(u.id) + '" title="Tira dos recentes; o projeto continua no sistema">Tirar da lista</button>' +
(t && u.computador ? '<button type="button" class="bp-mini" data-bp="pasta" data-id="' + f(u.id) + '" title="' + f(u.caminho || "") + '">Abrir pasta</button>' : "") + "</td></tr>";
}).join("") + "</tbody></table>";
},
_htmlModelos: function () {
var s = b(), t = [], u = {};
try { t = a.Store.listar(e(), "bim_modelos") || []; } catch (x) {}
t.forEach(function (x) { if (x && x.obraId) (u[x.obraId] = u[x.obraId] || []).push(x); });
var v = n().filter(function (x) { return u[x.id]; });
if (!v.length) return '<p class="bp-vazio">Nenhuma obra tem modelo IFC guardado. Um IFC aberto dentro de uma obra fica guardado nela e aparece aqui.</p>';
var w = this._obraModelos;
if (!w || !u[w]) w = (s && s._bimSel && u[s._bimSel]) ? s._bimSel : v[0].id;
this._obraModelos = w;
return '<label class="bp-lbl">Obra<select data-bp-obra-modelos>' + v.map(function (x) {
return '<option value="' + f(x.id) + '"' + (x.id === w ? " selected" : "") + ">" + f(x.nome || "Obra") + " (" + u[x.id].length + ")</option>";
}).join("") + "</select></label>" +
'<ul class="bp-lista">' + u[w].map(function (x) { return "<li>" + f(x.nome || "modelo") + (x.disciplina ? ' <span class="bp-sub">· ' + f(x.disciplina) + "</span>" : "") + "</li>"; }).join("") + "</ul>" +
'<button type="button" class="bp-mini bp-mini-pri" data-bp="abrir-modelos">Abrir os modelos desta obra</button>' +
(a.PranchaVivaUI ? '<button type="button" class="bp-mini" data-bp="abrir-pviva" title="Abre os modelos desta obra e as pranchas dela na Prancha Viva: toque num ponto da folha e o 3D abre ali">' + i("prancha", 14) + "Abrir na Prancha Viva</button>" : "") +
'<p class="bp-sub" style="margin:6px 0 0">Abre a obra no alto, a modelagem guardada nela e os IFC que este aparelho tem guardados (sem pedir o arquivo).</p>';
},
_ligarInicio: function (s) {
var t = this;
s.addEventListener("click", function (u) {
var v = u.target && u.target.closest ? u.target.closest("[data-bp]") : null;
if (!v || !s.contains(v)) return;
var w = v.getAttribute("data-bp"), x = v.getAttribute("data-id");
if (w === "novo") t.novo();
else if (w === "tpl") t.novo({ tpl: a.BimTplInicio ? a.BimTplInicio.primeiraDo(x) : null });
else if (w === "abrir-sistema") t.abrirDoSistema();
else if (w === "abrir-computador") t.abrirDoComputador();
else if (w === "teste") t.areaTeste();
else if (w === "referencia") t.abrirReferencia();
else if (w === "exemplo") t.abrirExemplo();
else if (w === "exemplo-cliente") t.abrirExemplo({ cliente: true });
else if (w === "abrir-recente") t.abrirRecente(x);
else if (w === "tirar") t.tirarDaLista(x);
else if (w === "trazer") t.trazerDeVolta(x);
else if (w === "descartar-apagada") t.descartarApagada(x);
else if (w === "pasta") t.abrirPasta(x);
else if (w === "abrir-modelos") t.abrirModelosDaObra(t._obraModelos);
else if (w === "abrir-pviva") t.abrirModelosDaObra(t._obraModelos).then(function (y) { if (y && a.BimShell) { try { a.BimShell.executar("prancha-viva"); } catch (z) {} } });
else if (w === "pviva") { t.esconderInicio(); if (a.BimShell) { try { a.BimShell.executar("prancha-viva"); } catch (y) {} } }
else if (w === "voltar") t.esconderInicio();
else if (w === "salvar-como") t.salvarComo();
});
s.addEventListener("change", function (u) {
var v = u.target;
if (v && v.hasAttribute && v.hasAttribute("data-bp-obra-modelos")) { t._obraModelos = v.value; t._pintarInicio(); }
});
s.addEventListener("dragover", function (u) { u.preventDefault(); s.classList.add("bp-arrastando"); });
s.addEventListener("dragleave", function () { s.classList.remove("bp-arrastando"); });
s.addEventListener("drop", function (u) {
u.preventDefault(); s.classList.remove("bp-arrastando");
var v = u.dataTransfer && u.dataTransfer.files && u.dataTransfer.files[0];
if (!v) return;
if (/\.opbim$/i.test(v.name)) { v.arrayBuffer().then(function (x) { t.abrirBytes(new Uint8Array(x), { arquivoNome: v.name.replace(/\.opbim$/i, "") }); }); return; }
var w = c();
if (w && w.abrirArquivo) { t.entrarSemProjeto(); t.esconderInicio(); w.abrirArquivo(v); }
});
},
_agendarTitulo: function () {
var s = this;
clearTimeout(this._tTit);
this._tTit = setTimeout(function () { s.pintarTitulo(); }, 250);
},
pintarTitulo: function () {
var s = null;
try { s = (a.BimShell && a.BimShell.raiz) ? a.BimShell.raiz() : null; } catch (z) {}
if (!s) return;
var t = s.querySelector(".rv-titulo-nome");
if (!t) return;
this._css();
var u = this, v = t.querySelector(".bp-titulo"), w = t.querySelector("select.rv-obra"), x = this._proj;
if (this._faixaRef && !(x && String(x.obraId) === this.CASA_REF_OBRA)) this._faixaReferencia(false);
if (this._fundoRef && !(x && String(x.obraId) === this._fundoRef)) { this._fundoRef = null; try { if (a.BIM && a.BIM.fundoSessao) a.BIM.fundoSessao(null); } catch (z) {} }
if (!v) {
v = document.createElement("span");
v.className = "bp-titulo";
t.insertBefore(v, t.firstChild);
v.addEventListener("click", function (z) {
var A = z.target && z.target.closest ? z.target.closest("[data-bp-tit]") : null;
if (!A) return;
var B = A.getAttribute("data-bp-tit");
if (B === "fechar") u._fecharComPergunta(function () { u.mostrarInicio(); });
else if (B === "inicio") u.mostrarInicio();
else if (B === "vincular") u.vincularObra();
});
}
if (w && !w._bpOuve) { w._bpOuve = 1; w.addEventListener("change", function () { setTimeout(function () { u.pintarTitulo(); }, 0); }); }
if (!x) {
if (w) w.style.display = "";
v.innerHTML = '<button type="button" class="bp-tbt" data-bp-tit="inicio" title="A tela inicial do BIM: novo projeto, abrir projeto, recentes">' + i("obra", 13) + "<span>Início</span></button>" +
(this.emAreaTeste() ? '<span class="bp-titulo-obra" data-bp-teste title="O BIM sem obra: o que se modela aqui não entra em obra nenhuma. Para guardar, use Novo projeto.">Área de teste (sem obra)</span>' : "");
return;
}
if (w) w.style.display = "none";
var y = this.sujo();
v.innerHTML = '<span class="bp-titulo-nome" data-bp-titulo-nome title="' + f(x.nome) + '">' + f(x.nome) + "</span>" +
(l(x.obraId)
? '<button type="button" class="bp-tbt bp-titulo-obra" data-bp-tit="vincular" data-bp-titulo-obra title="Projeto sem obra — clique para vincular a uma obra">sem obra · vincular…</button>'
: '<span class="bp-titulo-obra" data-bp-titulo-obra>obra ' + f(x.obraNome || m(x.obraId)) + "</span>") +
(y ? '<span class="bp-sujo" data-bp-sujo title="Alterações não salvas">●</span>' : "") +
'<button type="button" class="bp-tbt" data-bp-tit="fechar" title="Fechar o projeto (pergunta antes, se houver alteração não salva)">×</button>';
},
_css: function () {
if (document.getElementById("bp-css")) return;
var s = document.createElement("style");
s.id = "bp-css";
s.textContent =
".bp-inicio{position:absolute;inset:0;z-index:30;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:28px 18px;" +
"background:var(--rv-tela-2,#f7f9fb);color:var(--rv-painel-tx,#1a1a1a);font-size:13px;box-sizing:border-box}" +
".bp-inicio.bp-arrastando{outline:3px dashed var(--rv-foco,#1a6cb5);outline-offset:-12px}" +
".bp-cartao{width:min(1000px,100%);background:var(--rv-painel-bg,#f0f0f0);border:1px solid var(--rv-linha,#d4d4d4);border-radius:14px;" +
"box-shadow:0 10px 30px var(--rv-sombra,rgba(0,0,0,.18));padding:20px 22px;box-sizing:border-box}" +
".bp-cab{display:flex;gap:14px;align-items:center;margin-bottom:16px}.bp-cab h2{margin:0;font-size:20px}" +
".bp-cab p{margin:3px 0 0;color:var(--rv-tx-fraco,#6a6a6a)}.bp-marca{display:flex;color:var(--rv-foco,#1a6cb5)}" +
".bp-acoes{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:16px}" +
".bp-bt{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px 14px;border-radius:12px;border:1px solid var(--rv-linha-forte,#b4b4b4);" +
"background:var(--rv-tela,#fff);color:inherit;cursor:pointer;text-align:left;font:inherit;min-height:44px}" +
".bp-bt:hover{background:var(--rv-hover,#d8e6f2)}.bp-bt:focus-visible,.bp-mini:focus-visible,.bp-tbt:focus-visible{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:2px}" +
".bp-bt b{font-size:14px;display:flex;align-items:center;gap:8px}.bp-bt span{font-size:12px;color:var(--rv-tx-fraco,#6a6a6a);overflow-wrap:anywhere}" +
".bp-pri{border-color:var(--rv-foco,#1a6cb5);box-shadow:inset 0 0 0 1px var(--rv-foco,#1a6cb5)}" +
".bp-colunas{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:14px}@media (max-width:820px){.bp-colunas{grid-template-columns:1fr}.bp-cab{flex-wrap:wrap}.bp-cab>div:nth-child(2){flex-basis:calc(100% - 50px)}}" +
".bp-sec{border:1px solid var(--rv-linha,#d4d4d4);border-radius:12px;padding:12px 14px;background:var(--rv-tela,#fff);min-width:0}" +
".bp-sec h3{margin:0 0 8px;font-size:14px}.bp-tab{width:100%;border-collapse:collapse}" +
".bp-tab td{padding:7px 4px;border-top:1px solid var(--rv-linha,#d4d4d4);vertical-align:top}.bp-tab tr:first-child td{border-top:0}" +
".bp-nome{word-break:break-word}.bp-sub{font-size:11.5px;color:var(--rv-tx-fraco,#6a6a6a)}.bp-quando{white-space:nowrap;font-size:12px}" +
".bp-chip{display:inline-block;padding:1px 8px;border-radius:99px;font-size:11px;font-weight:600;background:var(--rv-ativo,#cce4f7);margin:0 4px 3px 0;white-space:nowrap}" +
".bp-chip.bp-velho{background:transparent;border:1px dashed var(--rv-linha-forte,#b4b4b4)}" +
".bp-acoes-linha{text-align:right}.bp-acoes-linha .bp-mini{margin:0 0 4px 4px}" +
".bp-mini{font:inherit;font-size:12px;padding:4px 10px;min-height:28px;border-radius:8px;border:1px solid var(--rv-linha-forte,#b4b4b4);" +
"background:var(--rv-painel-bg,#f0f0f0);color:inherit;cursor:pointer;white-space:nowrap}" +
".bp-mini:hover{background:var(--rv-hover,#d8e6f2)}.bp-mini-pri{border-color:var(--rv-foco,#1a6cb5);font-weight:700}" +
".bp-apagadas{margin-top:18px!important}.bp-apagadas .bp-lista{list-style:none;padding:0;margin:8px 0 0}.bp-apagadas li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:7px 0;border-top:1px solid var(--rv-linha,#d4d4d4)}" +
".bp-apagadas .bp-sub{margin:0}.bp-apagada-bt{margin-left:auto;display:flex;gap:6px}" +
"#bp-apagada{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:99990;display:flex;flex-wrap:wrap;align-items:center;gap:10px;max-width:min(760px,calc(100vw - 32px));box-sizing:border-box;" +
"padding:12px 16px;border-radius:8px;background:var(--rv-tela,#fff);color:var(--rv-painel-tx,#1a1a1a);border:1px solid var(--rv-linha-forte,#b4b4b4);border-left:4px solid #d97706;box-shadow:0 10px 30px rgba(0,0,0,.28);font-size:13px;line-height:1.4}" +
"#bp-apagada span{flex:1 1 300px}" +
".bp-vazio{color:var(--rv-tx-fraco,#6a6a6a);margin:4px 0}.bp-lbl{display:block;font-size:12px;margin-bottom:6px}" +
".bp-lbl select{display:block;width:100%;margin-top:3px}.bp-lista{margin:4px 0 10px;padding-left:18px;max-height:150px;overflow:auto}" +
".bp-exemplo{margin-bottom:16px}.bp-exemplo-linha{display:flex;gap:8px;align-items:stretch;flex-wrap:wrap}.bp-ex{flex:1;min-width:240px;text-align:left}" +
".bp-exemplo-linha .bp-mini{align-self:center}" +
".bp-tpls{margin-bottom:16px}.bp-tpl-grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}" +
".bp-tpl{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:10px 12px;min-height:44px;border-radius:10px;border:1px solid var(--rv-linha-forte,#b4b4b4);" +
"background:var(--rv-painel-bg,#f0f0f0);color:inherit;font:inherit;text-align:left;cursor:pointer}" +
".bp-tpl:hover{background:var(--rv-hover,#d8e6f2)}.bp-tpl:focus-visible{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:2px}" +
".bp-tpl svg{color:var(--rv-foco,#1a6cb5)}.bp-tpl b{font-size:13px}.bp-tpl span{font-size:11.5px;color:var(--rv-tx-fraco,#6a6a6a)}" +
".bp-rodape{margin:12px 0 0;font-size:11.5px;color:var(--rv-tx-fraco,#6a6a6a);text-align:center}" +
".bp-titulo{display:inline-flex;align-items:center;gap:7px;min-width:0;max-width:62%;flex-shrink:0}" +
".bp-titulo-nome{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}" +
".bp-titulo-obra{opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}" +
".bp-sujo{color:#f59e0b;font-size:11px}" +
".bp-tbt{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:4px;border:1px solid rgba(255,255,255,.22);" +
"background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:12px;cursor:pointer}.bp-tbt:hover{background:rgba(255,255,255,.18)}" +
".bp-tbt svg{width:13px;height:13px}" +
".bp-ref{margin-bottom:16px;border-color:var(--rv-foco,#1a6cb5)}.bp-ref-card{width:100%;box-sizing:border-box}" +
".bp-ref-faixa{position:absolute;bottom:44px;left:50%;transform:translateX(-50%);z-index:25;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;" +
"padding:6px 6px 6px 12px;border-radius:12px;background:var(--rv-painel-bg,#f0f0f0);color:var(--rv-painel-tx,#1a1a1a);border:1px solid var(--rv-foco,#1a6cb5);" +
"box-shadow:0 6px 20px var(--rv-sombra,rgba(0,0,0,.18));font-size:12.5px;line-height:1.35}" +
".bp-ref-tag{display:inline-flex;align-items:center;gap:6px;font-weight:700;white-space:nowrap;color:var(--rv-foco,#1a6cb5)}" +
".bp-ref-tx{min-width:0;max-width:520px;color:var(--rv-tx-fraco,#6a6a6a)}.bp-ref-bt{min-height:32px}" +
".bp-ref-x{border:0;background:transparent;color:inherit;font:inherit;font-size:18px;line-height:1;cursor:pointer;min-width:32px;min-height:32px;border-radius:8px}" +
".bp-ref-x:hover{background:var(--rv-hover,#d8e6f2)}.bp-ref-x:focus-visible{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:2px}" +
"@media (max-width:760px){.bp-ref-tx{display:none}.bp-ref-faixa{bottom:52px;padding:4px 4px 4px 10px;gap:6px}.bp-ref-tag{white-space:normal;font-size:12px;line-height:1.15;min-width:0}.bp-ref-bt{white-space:nowrap;flex-shrink:0}.bp-ref-x{flex-shrink:0}}";
document.head.appendChild(s);
}
};
r.codigoExterno = function (s) {
var t = /[?&]arquivo=([a-f0-9]{16,64})(?:&|$)/.exec(String(s == null ? (a.location && a.location.search) || "" : s));
return t ? t[1] : "";
};
r.abrirExterno = function (s) {
var t = this;
if (!s || typeof fetch !== "function") return Promise.resolve(false);
return fetch("/__projetos/externo?t=" + encodeURIComponent(s), { cache: "no-store" }).then(function (u) {
if (!u.ok) return u.json().then(function (w) { throw new Error((w && w.erro) || ("erro " + u.status)); }, function () { throw new Error("erro " + u.status); });
var v = "";
try { v = decodeURIComponent(u.headers.get("X-Nome") || ""); } catch (w) {}
return u.arrayBuffer().then(function (w) { return { bytes: new Uint8Array(w), nome: v }; });
}).then(function (u) {
var v = (/\.([a-z]+)$/i.exec(u.nome) || [])[1];
v = v ? v.toLowerCase() : "";
var w = u.nome.replace(/\.[a-z]+$/i, "");
if (v === "opbim") return t.abrirBytes(u.bytes, { arquivoNome: w });
if (v === "optpl") {
var x = b(), y = "";
try { y = new TextDecoder("utf-8").decode(u.bytes); } catch (A) {}
if (!x || !x._optplAplicar || !a.OpFormato) throw new Error("o leitor de template não carregou");
var z = a.OpFormato.lerTemplate(y, a.Familia ? a.Familia.validar : null);
if (!z.ok) throw new Error(z.erros.join("; "));
x._optplAplicar(z.template, z.avisos);
return true;
}
if (v === "opfam") {
if (!a.FamiliaImportUI) throw new Error("o leitor de famílias não carregou");
return a.FamiliaImportUI.receber([{ name: u.nome, _bytes: u.bytes }]).then(function (A) { return !!(A && A.importadas && A.importadas.length); });
}
throw new Error("formato não reconhecido (" + (u.nome || "sem nome") + ")");
})["catch"](function (u) { g("Não abri o arquivo: " + (u && u.message || u), "erro", 10000); return false; });
};
r._ligarExterno = function () {
var s = this, t = this.codigoExterno();
if (!t) return;
try {
var u = new URL(a.location.href); u.searchParams["delete"]("arquivo");
if (a.history && a.history.replaceState) a.history.replaceState(null, "", u.pathname + u.search + u.hash);
} catch (w) {}
var v = Date.now();
(function w() {
var x = b(), y = a.Carregar, z = a.App;
var A = x && a.OpFormato && a.BimBcf && (!y || y.pronto("bim")) && (!z || z.view === "bim" || z._appBim) && !document.getElementById("ui-loading");
if (A) { s.abrirExterno(t); return; }
if (Date.now() - v > 180000) { g("O BIM demorou a abrir; o arquivo não foi aberto. Abra pelo “Abrir projeto do computador”.", "erro", 10000); return; }
setTimeout(w, 700);
})();
};
if (typeof document !== "undefined" && document.addEventListener && a.location) {
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { r._ligarExterno(); });
else setTimeout(function () { r._ligarExterno(); }, 0);
}
a.BimProjetosUI = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
