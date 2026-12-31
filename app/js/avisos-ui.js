/*RA:5a790eda837e55e36a24612407204eb0:a8fa506320ccf0e0f1aabe21c8e9114c*/
(function () {
"use strict";
var a = {
_pode: function (b) { return !(typeof Auth !== "undefined" && Auth.podeModulo) || Auth.podeModulo(b); },
_dados: function () {
var b = { medicoes: [], tarefas: [], restricoes: [], contratos: [], obras: [], compras: [] };
if (!(typeof Gestao !== "undefined" && Gestao.podeGestao && Gestao.podeGestao())) return b;
var c = Auth.empresaId(), d = this;
var e = function (k, l) { if (!d._pode(l || k)) return []; try {
var m = Store.listar(c, k) || [];
return (typeof Gestao !== "undefined" && Gestao.filtrarPorObra) ? Gestao.filtrarPorObra(k, m) : m;
} catch (n) { return []; } };
var f = e("tarefas").map(function (k) {
return { id: k.id, titulo: k.titulo, prazo: k.prazo, obraId: k.obraId, concluida: (k.status === "feita" || k.status === "concluida" || k.status === "cancelada") };
});
var g = [];
e("lp_tarefas", "lastplanner").forEach(function (k) {
if (!k || k.status === "feito") return;
(k.restricoes || []).forEach(function (l) {
if (!l || l.removida || l.resolvida) return;
g.push({ id: (k.id || "") + ":" + (l.id || ""), desc: l.descricao || l.desc || "Restrição", status: "aberta", prazo: l.prazo, obraId: k.obraId });
});
});
var h = e("contratos").map(function (k) {
return { id: k.id, titulo: "Contrato " + (k.numero || ""), fim: k.termino, status: k.status };
});
var i = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
var j = (typeof RDO !== "undefined" && RDO.idDoUsuario)
? RDO.idDoUsuario(i) : String(i.usuarioId || i.email || "").trim().toLowerCase();
return {
medicoes: e("medicoes"), tarefas: f, restricoes: g,
contratos: h, obras: e("obras", "obras"),
rdos: e("rdo"),
compras: e("compras"),
eu: j,
souAprovador: (i.papel !== "usuario") || i.aprovador === true,
crono: d._cronoGrupos(c),
garantias: (d._pode("obras") && typeof Gestao !== "undefined" && Gestao._atvAvisos) ? Gestao._atvAvisos() : [],
etiquetas: (d._pode("obras") && typeof Gestao !== "undefined" && Gestao._atvQrAvisos) ? Gestao._atvQrAvisos() : [],
manutencoes: (d._pode("obras") && typeof Gestao !== "undefined" && Gestao._manAvisos) ? Gestao._manAvisos() : [],
catalogos: (d._pode("fornecedores") && typeof CatalogoForn !== "undefined")
? (function () { try { return CatalogoForn.lembretesDevidos(Store.listar(c, "fornecedores") || [], d._hojeISO()); } catch (k) { return []; } })()
: []
};
},
_crono: { em: null, itens: [], pronto: false, conferindo: false, conferidas: 0, total: 0, gen: 0, de: "" },
_hojeISO: function () {
var b = new Date();
return b.getFullYear() + "-" + (b.getMonth() < 9 ? "0" : "") + (b.getMonth() + 1) + "-" + (b.getDate() < 10 ? "0" : "") + b.getDate();
},
_cronoLigado: function () {
if (typeof CronoAlertas === "undefined" || typeof App === "undefined" || typeof App._cronoAlertasObra !== "function") return false;
if (!(typeof Gestao !== "undefined" && Gestao.podeGestao && Gestao.podeGestao())) return false;
if (!this._pode("obras")) return false;
try { if (typeof Cronograma !== "undefined" && Cronograma.recursos && Cronograma.recursos().sino === false) return false; } catch (b) {}
return true;
},
_cronoObras: function (b) {
var c = [];
try { c = Store.listar(b, "obras") || []; } catch (d) { c = []; }
if (typeof Gestao !== "undefined" && Gestao.filtrarPorObra) { try { c = Gestao.filtrarPorObra("obras", c); } catch (d) {} }
return c.filter(function (d) {
if (!d || !d.id || !d.orcamentoId || String(d.status || "") !== "andamento") return false;
return !(typeof Auth !== "undefined" && Auth.podeObra && !Auth.podeObra(d.id));
});
},
_cronoChaveLocal: function () {
var b = "", c = "";
try { b = Auth.empresaId() || ""; var d = Auth.usuario ? Auth.usuario() : null; c = (d && (d.email || d.usuarioId)) || ""; } catch (f) {}
var e = (typeof Paineis !== "undefined" && Paineis.hashUsuario) ? Paineis.hashUsuario(b, c) : String(b).length + "-" + String(c).length;
return "orcapro:tela:avisos-crono:v1:" + e;
},
_cronoDispensas: function () {
try { var b = window.localStorage.getItem(this._cronoChaveLocal()); var c = b ? JSON.parse(b) : {}; return (c && typeof c === "object" && !Array.isArray(c)) ? c : {}; }
catch (d) { return {}; }
},
_cronoDispensar: function (b, c) {
if (typeof CronoAlertas === "undefined") return;
var d = this._hojeISO(), e = CronoAlertas.podarDispensas(this._cronoDispensas(), d);
(b || []).forEach(function (f, g) { e[f] = CronoAlertas.marcaDispensa({ nivel: c ? c[g] : 0 }, d); });
try { window.localStorage.setItem(this._cronoChaveLocal(), JSON.stringify(e)); } catch (f) {}
},
_cronoGrupos: function (b) {
if (!this._cronoLigado()) return [];
this._cronoIniciar();
if (this._crono.de !== String(b || "")) return [];
return CronoAlertas.agrupar(this._crono.itens, this._cronoDispensas(), this._hojeISO()).grupos;
},
recalcularCrono: function (b) {
var c = this, d = this._crono;
if (!this._cronoLigado() || typeof Auth === "undefined" || !Auth.usuario || !Auth.usuario()) { if (b) b(); return; }
var e = Auth.empresaId(), f = this._cronoObras(e), g = ++d.gen, h = [], i = 0, j = this._hojeISO();
d.conferindo = true; d.conferidas = 0; d.total = f.length;
function k() {
if (g !== d.gen) return;
if (i >= f.length) {
d.itens = h; d.pronto = true; d.conferindo = false; d.em = new Date().toISOString(); d.de = String(e || "");
if (b) { try { b(); } catch (m) {} }
c._cronoAtualizarBadge();
return;
}
var l = f[i++];
try { h = h.concat(App._cronoAlertasObra(l, j) || []); }
catch (m) { h = h.concat(CronoAlertas.daObra({ obra: l, painel: null, hoje: j })); }
d.conferidas = i;
setTimeout(k, 0);
}
setTimeout(k, 0);
},
agendarCrono: function (b) {
var c = this;
if (!this._cronoLigado()) return;
clearTimeout(this._cronoEspera);
this._cronoEspera = setTimeout(function () { c.recalcularCrono(); }, Math.max(0, Number(b) || 0));
},
_cronoIniciar: function () {
if (this._cronoIniciado || typeof window === "undefined") return;
this._cronoIniciado = true;
var b = this, c = 5 * 60 * 1000;
this.agendarCrono(60000);
setInterval(function () {
if (document.visibilityState && document.visibilityState !== "visible") return;
b.recalcularCrono();
}, c);
if (document.addEventListener) document.addEventListener("visibilitychange", function () {
if (document.visibilityState !== "visible") return;
var d = b._crono.em ? new Date(b._crono.em).getTime() : 0;
if (Date.now() - d >= c) b.recalcularCrono();
});
},
_cronoAtualizarBadge: function () {
try {
var b = document.querySelector("[data-avisos-abrir]"); if (!b) return;
var c = this.contar(), d = b.querySelector(".aviso-badge");
if (!c) { if (d) d.parentNode.removeChild(d); }
else {
if (!d) { d = document.createElement("span"); d.className = "aviso-badge"; b.appendChild(d); }
d.textContent = c > 99 ? "99+" : String(c);
}
var e = document.getElementById("avisos-drop");
if (e) this._desenhar(e);
} catch (f) {}
},
_calcular: function () {
if (typeof Avisos === "undefined" || typeof Auth === "undefined" || !Auth.usuario || !Auth.usuario()) return { total: 0, grupos: [] };
try {
var b = new Date();
var c = b.getFullYear() + "-" + String(b.getMonth() + 1).padStart(2, "0")
+ "-" + String(b.getDate()).padStart(2, "0");
return Avisos.calcular(this._dados(), c);
}
catch (d) { return { total: 0, grupos: [] }; }
},
contar: function () { return this._calcular().total; },
abrir: function () {
var b = document.getElementById("avisos-drop");
if (b) { b.parentNode.removeChild(b); return; }
b = document.createElement("div"); b.id = "avisos-drop";
if (typeof UI !== "undefined" && UI.verMensagens) UI.verMensagens();
this._desenhar(b);
document.body.appendChild(b);
var c = this;
if (this._cronoLigado()) {
this.recalcularCrono(function () { var f = document.getElementById("avisos-drop"); if (f) c._desenhar(f); });
this._desenhar(b);
}
var d = document.querySelector("[data-avisos-abrir]");
if (d) {
var e = d.getBoundingClientRect();
b.style.top = (e.bottom + 8) + "px";
b.style.right = Math.max(8, window.innerWidth - e.right) + "px";
}
b.addEventListener("click", function (f) {
var g = f.target.closest("[data-crono-dispensar]");
if (g) {
f.stopPropagation();
var h = [], i = [];
try { h = JSON.parse(g.getAttribute("data-crono-dispensar")); i = JSON.parse(g.getAttribute("data-crono-niveis") || "[]"); } catch (n) { h = []; }
a._cronoDispensar(h, i);
a._cronoAtualizarBadge();
return;
}
if (f.target.closest("[data-msgs-limpar]")) {
f.stopPropagation();
if (typeof UI !== "undefined") UI.limparMensagens();
a._desenhar(b);
return;
}
if (f.target.closest("[data-msgs-tela]")) {
f.stopPropagation();
if (typeof UI !== "undefined") UI.mensagensNaTela(!!f.target.closest("[data-msgs-tela]").checked);
return;
}
var j = f.target.closest("[data-cat-pedir]");
if (j) {
f.stopPropagation();
if (typeof Gestao !== "undefined" && Gestao.catalogoPedirAtualizacao) Gestao.catalogoPedirAtualizacao(j.getAttribute("data-cat-pedir"));
return;
}
var k = f.target.closest("[data-crono-aviso]");
if (k && typeof App !== "undefined") {
var l = null;
try { l = JSON.parse(k.getAttribute("data-crono-aviso")); } catch (n) { l = null; }
a.fechar();
if (l && App.cronoAbrirDoAviso) App.cronoAbrirDoAviso(l);
return;
}
var m = f.target.closest("[data-aview]");
if (m && m.hasAttribute("data-agarantia")) { a.fechar(); Gestao.abrirAtivos("", { estado: "vencendo" }); return; }
if (m && m.hasAttribute("data-aetiqueta")) { a.fechar(); Gestao.abrirAtivos(""); return; }
if (m && m.hasAttribute("data-amanut")) { a.fechar(); Gestao.abrirManutencao("", { estado: m.getAttribute("data-amanut") }); return; }
if (m && typeof App !== "undefined") { a.fechar(); App.irPara(m.dataset.aview); }
});
setTimeout(function () {
document.addEventListener("mousedown", a._fora);
}, 0);
},
_desenhar: function (b) {
if (!b) return;
var c = this._calcular(), d = this._crono, e = this._cronoLigado();
var f = (e && typeof CronoAlertas !== "undefined") ? CronoAlertas.textos(d) : null;
var g = (typeof Icones !== "undefined") ? Icones : null;
var h = '<div class="avisos-cab"><b>' + (g ? g.get("sino", 15) : "") + ' Central de avisos</b><span>' + (c.total ? c.total + " item(ns) pedindo atenção" : (e && !d.pronto ? "conferindo…" : "tudo em dia")) + "</span></div>";
if (!c.total) h += '<div class="avisos-zen">' + (g ? g.get("check", 15) : "") + " " + Util.esc(f ? f.zen : "Nenhuma pendência: medições, tarefas e restrições em dia.") + "</div>";
c.grupos.forEach(function (i) {
h += '<div class="avisos-grp">' + Util.esc(i.rotulo) + "</div>";
var j = i.tipo === "garantia-vencendo" ? " data-agarantia" : i.tipo === "etiqueta-parando" ? " data-aetiqueta" : i.tipo.indexOf("manutencao-") === 0 ? ' data-amanut="' + i.tipo.slice(11) + '"' : "";
i.itens.slice(0, 8).forEach(function (k) {
if (k.crono) {
var l = k.chaves || [k.chave], m = k.niveis || [k.nivel];
h += '<div class="avisos-item avisos-crono" data-crono-aviso="' + Util.esc(JSON.stringify(k.acao || {})) + '" tabindex="0"><b>' + Util.esc(k.titulo) + "</b>" +
(k.detalhe ? "<small>" + Util.esc(k.detalhe) + "</small>" : "") +
'<button type="button" class="avisos-dispensar" data-crono-dispensar="' + Util.esc(JSON.stringify(l)) + '" data-crono-niveis="' + Util.esc(JSON.stringify(m)) +
'" title="Some por 7 dias neste aparelho; volta antes se piorar 2 dias úteis">Dispensar por 7 dias</button></div>';
return;
}
if (k.catalogo) {
h += '<div class="avisos-item" data-aview="' + Util.esc(k.view) + '"><b>' + Util.esc(k.titulo) + "</b>" + (k.detalhe ? "<small>" + Util.esc(k.detalhe) + "</small>" : "") +
'<button type="button" class="avisos-dispensar" data-cat-pedir="' + Util.esc(k.id) + '" title="Abre a conversa do fornecedor com a mensagem pronta — você aperta Enviar">WhatsApp</button></div>';
return;
}
h += '<div class="avisos-item"' + j + ' data-aview="' + Util.esc(k.view) + '"><b>' + Util.esc(k.titulo) + "</b>" + (k.detalhe ? "<small>" + Util.esc(k.detalhe) + "</small>" : "") + "</div>";
});
if (i.itens.length > 8) {
h += i.crono ? '<div class="avisos-mais">+ ' + (i.itens.length - 8) + " obra(s) — abra o módulo Cronograma da obra</div>"
: '<div class="avisos-mais"' + j + ' data-aview="' + Util.esc(i.itens[0].view) + '">+ ' + (i.itens.length - 8) + " — ver todos no módulo</div>";
}
});
if (f && f.rodape) h += '<div class="avisos-rodape">' + Util.esc(f.rodape) + "</div>";
h += this._htmlMensagens();
b.innerHTML = h;
},
_htmlMensagens: function () {
if (typeof UI === "undefined" || !UI.mensagens) return "";
var b = UI.mensagens.slice(0, 20), c = UI.mensagensNaTela();
var d = '<div class="avisos-msgs-cab"><b>Mensagens recentes</b>' +
(b.length ? '<button type="button" class="avisos-dispensar" data-msgs-limpar>Limpar</button>' : "") + "</div>";
if (!b.length) d += '<div class="avisos-msg"><span>Nenhuma mensagem recente.</span></div>';
b.forEach(function (e) {
d += '<div class="avisos-msg ' + Util.esc(e.tipo) + '"><i></i><time>' + Util.esc(e.hora) + "</time><span>" + Util.esc(e.texto) + "</span></div>";
});
d += '<label class="avisos-msgs-pref"><input type="checkbox" data-msgs-tela' + (c ? " checked" : "") + "> Mostrar as mensagens na tela</label>";
return d;
},
mensagensMudaram: function () {
var b = document.getElementById("avisos-drop");
if (b) { if (typeof UI !== "undefined") UI.verMensagens(); this._desenhar(b); }
},
_fora: function (b) {
var c = document.getElementById("avisos-drop");
if (c && !c.contains(b.target) && !(b.target.closest && b.target.closest("[data-avisos-abrir]"))) a.fechar();
},
fechar: function () {
var b = document.getElementById("avisos-drop");
if (b) b.parentNode.removeChild(b);
document.removeEventListener("mousedown", a._fora);
}
};
if (typeof window !== "undefined") window.AvisosUI = a;
})();
