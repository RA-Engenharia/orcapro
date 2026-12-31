/*RA:7fa0c56ac26d2bbafa0de751b0c73260:2c555a80f4af57114fbc3f899311d7d3*/
(function () {
"use strict";
var a = {
_sel: 0, _res: [], _aberto: false,
_pode: function (b) { return !(typeof Auth !== "undefined" && Auth.podeModulo) || Auth.podeModulo(b); },
fontes: function () {
var b = [], c = this;
var d = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario());
if (!d) return b;
var e = Auth.empresaId();
var f = (typeof Gestao !== "undefined" && Gestao.podeGestao) ? Gestao.podeGestao() : false;
var g = !!(typeof Gestao !== "undefined" && Gestao.soModela && Gestao.soModela());
var h = !!(typeof Auth !== "undefined" && Auth.orcNovoRestrito && Auth.orcNovoRestrito());
if (this._pode("orcamentos") && !h && !g) b.push({ tipo: "acao", id: "novo-orcamento", titulo: "Novo Orçamento", subtitulo: "criar um orçamento em branco", palavras: "criar novo adicionar" });
if (typeof Tour !== "undefined") b.push({ tipo: "acao", id: "tour", titulo: "Rever o tour guiado", subtitulo: "conheça o sistema em 60 segundos", palavras: "ajuda tutorial guia" });
if (d.papel !== "usuario") b.push({ tipo: "acao", id: "backup", titulo: "Backup dos dados", subtitulo: "exportar ou restaurar", palavras: "exportar salvar restaurar seguranca" });
var i = (typeof App !== "undefined") ? App : null;
if (i && i.tela === "editor" && i.orcAtual && this._pode("orcamentos")) {
var j = i.orcAtual.numero ? String(i.orcAtual.numero) : "orçamento aberto";
b.push({ tipo: "acao", id: "orc-proposta", titulo: "Gerar Proposta Comercial", subtitulo: j, palavras: "proposta comercial gerar pdf cliente orcamento" });
b.push({ tipo: "acao", id: "orc-apresentar", titulo: "Apresentar ao cliente", subtitulo: j + " · tela cheia", palavras: "apresentar apresentacao reuniao tela cheia cliente orcamento" });
}
var k = {
orcamentos: "orçamento cronograma proposta planilha sinapi bdi excel",
rdo: "diário diario de obra ocorrências clima",
medicoes: "medição boletim aprovação faturamento",
lastplanner: "last planner ppc semana restrições lookahead lean",
folhasemanal: "folha diaristas pix pagamento semanal",
previstoreal: "custo previsto real comparativo desvio",
bim: "3d ifc modelo maquete 4d 5d clash reunião quantitativos",
financeiro: "contas pagar receber caixa",
fiscal: "nota nf-e xml imposto",
galeria: "fotos imagens obra",
ponto: "cartão de ponto folha espelho faltas batida batidas marcação horário jornada",
epi: "equipamento proteção ficha ca",
insumos: "banco de insumos materiais preços"
};
if (typeof Gestao !== "undefined" && Gestao.modulos) {
Gestao.modulos.forEach(function (o) {
if (g) { if (o.id !== "bim" && o.id !== "ajuda") return; }
else if (!f && o.id !== "orcamentos" && o.id !== "ajuda") return;
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo(o.id)) return;
b.push({ tipo: "modulo", id: o.id, titulo: o.nome, subtitulo: "módulo", palavras: o.id + " " + (k[o.id] || "") });
});
}
var l = function (o) { return (o && typeof o === "object") ? (o.nome || "") : (o || ""); };
if (this._pode("orcamentos")) {
try {
var m = Store.listar(e, "orcamentos") || [];
if (typeof Auth !== "undefined" && Auth.filtrarOrcamentos) m = Auth.filtrarOrcamentos(m);
m.forEach(function (o) {
var p = l(o.cliente), q = l(o.obra);
b.push({ tipo: "orcamento", id: o.id, titulo: (o.numero ? o.numero + " · " : "") + (o.nome || "Sem nome"), subtitulo: p || q || "orçamento", palavras: p + " " + q + " " + (o.uf || "") });
});
} catch (o) {}
}
if (f && typeof Gestao !== "undefined") {
var n = function (o, p, q, r) {
if (!c._pode(o)) return;
try {
var s = (typeof Gestao !== "undefined" && Gestao.filtrarPorObra)
? Gestao.filtrarPorObra(o, Store.listar(e, o) || [])
: (Store.listar(e, o) || []);
s.forEach(function (t) {
var u = q(t); if (!u) return;
b.push({ tipo: p, id: o + ":" + t.id, titulo: u, subtitulo: r(t), palavras: "" });
});
} catch (t) {}
};
n("obras", "obra", function (o) { return o.nome; }, function (o) { return "obra" + (o.clienteNome ? " · " + o.clienteNome : ""); });
n("clientes", "cliente", function (o) { return o.nome; }, function (o) { return "cliente" + (o.cidade ? " · " + o.cidade : ""); });
n("contratos", "contrato", function (o) { return o.numero ? "Contrato " + o.numero : null; }, function (o) { return o.clienteNome || "contrato"; });
n("colaboradores", "colaborador", function (o) { return o.nome; }, function (o) { return o.funcao || "colaborador"; });
}
return b;
},
abrir: function () {
if (this._aberto) { this.fechar(); return; }
if (typeof App !== "undefined" && App._janela) {
if (typeof UI !== "undefined" && UI.toast) UI.toast("Esta janela mostra só um painel do orçamento. A busca (Ctrl+K) e os outros módulos ficam na janela principal — use o botão \"Ir para a janela principal\", no topo.", "erro", 7000);
return;
}
var b = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario());
if (!b || typeof Busca === "undefined") return;
this._indice = Busca.indexar(this.fontes());
this._sel = 0; this._res = [];
var c = document.getElementById("busca-ov");
if (!c) {
c = document.createElement("div"); c.id = "busca-ov";
c.innerHTML = '<div class="busca-caixa" role="dialog" aria-label="Busca universal">' +
'<div class="busca-topo"><span class="busca-lupa">' + (typeof Icones !== 'undefined' ? Icones.get('buscar', 15) : '') + '</span>' +
'<input id="busca-inp" type="text" placeholder="Buscar obra, orçamento, módulo ou ação…" autocomplete="off" spellcheck="false">' +
'<span class="busca-esc">Esc</span></div>' +
'<div id="busca-res" class="busca-res"></div>' +
'<div class="busca-dica">↑↓ navegar · Enter abrir · <b>Ctrl+K</b> abre de qualquer tela</div></div>';
document.body.appendChild(c);
var d = this;
c.addEventListener("mousedown", function (g) { if (g.target === c) d.fechar(); });
var e = document.getElementById("busca-inp");
e.addEventListener("input", function () { d._buscar(this.value); });
e.addEventListener("keydown", function (g) {
if (g.key === "ArrowDown") { g.preventDefault(); d._mover(1); }
else if (g.key === "ArrowUp") { g.preventDefault(); d._mover(-1); }
else if (g.key === "Enter") { g.preventDefault(); d._executar(d._res[d._sel]); }
else if (g.key === "Escape") { d.fechar(); }
});
document.getElementById("busca-res").addEventListener("click", function (g) {
var h = g.target.closest("[data-bidx]"); if (h) d._executar(d._res[parseInt(h.dataset.bidx, 10)]);
});
}
c.style.display = "flex"; this._aberto = true;
var f = document.getElementById("busca-inp");
f.value = ""; this._buscar("");
setTimeout(function () { try { f.focus(); } catch (g) {} }, 30);
},
fechar: function () {
var b = document.getElementById("busca-ov");
if (b) b.style.display = "none";
this._aberto = false;
},
_buscar: function (b) {
this._res = Busca.buscar(this._indice, b, 12);
if (!this._res.length && !String(b || "").trim()) {
var c = 0, d = [];
for (var e = 0; e < this._indice.itens.length && c < 8; e++) {
var f = this._indice.itens[e];
if (f.tipo === "acao" || f.tipo === "modulo") { d.push({ tipo: f.tipo, id: f.id, titulo: f.titulo, subtitulo: f.subtitulo, score: 0 }); c++; }
}
this._res = d;
}
this._sel = 0; this._render();
},
_mover: function (b) {
if (!this._res.length) return;
this._sel = (this._sel + b + this._res.length) % this._res.length;
this._render();
},
_render: function () {
var b = document.getElementById("busca-res"); if (!b) return;
var c = { acao: "⚡", modulo: "🧩", orcamento: "📋", obra: "🏗️", cliente: "👤", contrato: "📄", colaborador: "👷" };
var d = this, e = "";
if (!this._res.length) e = '<div class="busca-vazio">Nada encontrado — tente outro termo.</div>';
this._res.forEach(function (g, h) {
e += '<div class="busca-item' + (h === d._sel ? " on" : "") + '" data-bidx="' + h + '">' +
'<span class="busca-ico">' + (c[g.tipo] || "•") + "</span>" +
'<span class="busca-tit">' + Util.esc(g.titulo) + "</span>" +
'<span class="busca-sub">' + Util.esc(g.subtitulo || "") + "</span></div>";
});
b.innerHTML = e;
var f = b.querySelector(".busca-item.on");
if (f && f.scrollIntoView) f.scrollIntoView({ block: "nearest" });
},
_executar: function (b) {
if (!b) return;
this.fechar();
if (b.tipo === "acao") {
if (b.id === "novo-orcamento" && !this._pode("orcamentos")) { if (typeof UI !== "undefined") UI.toast("Sem permissão para o módulo Orçamentos.", "erro"); return; }
if (b.id === "novo-orcamento" && typeof App !== "undefined") { if (App.irPara("orcamentos") === false) return; App.novoOrcamento(); }
else if (b.id === "orc-proposta" || b.id === "orc-apresentar") {
if (typeof App === "undefined" || App.tela !== "editor" || !App.orcAtual) { if (typeof UI !== "undefined") UI.toast("Abra um orçamento primeiro.", "erro"); return; }
if (b.id === "orc-proposta") App.gerarProposta(); else App.apresentarOrcamento();
}
else if (b.id === "tour" && typeof Tour !== "undefined") Tour.iniciar(true);
else if (b.id === "backup") { var c = document.querySelector('[data-acao="backup"]'); if (c) c.click(); else if (typeof UI !== "undefined") UI.toast("Abra ⚙ (menu da conta) → " + (typeof Icones !== "undefined" ? Icones.get("salvar", 15) : "") + " Backup.", "ok"); }
return;
}
if (b.tipo === "modulo" && typeof App !== "undefined") { App.irPara(b.id); return; }
if (b.tipo === "orcamento" && typeof App !== "undefined") { if (App.irPara("orcamentos") === false) return; App.abrirOrcamento(b.id); return; }
var d = String(b.id).split(":");
if (d.length === 2 && typeof App !== "undefined" && typeof Gestao !== "undefined") {
if (!this._pode(d[0])) { if (typeof UI !== "undefined") UI.toast("Sem permissão para este módulo.", "erro"); return; }
if (App.irPara(d[0]) === false) return;
setTimeout(function () { try { Gestao.abrir(d[0], d[1]); } catch (e) {} }, 60);
}
}
};
if (typeof window !== "undefined") window.BuscaUI = a;
})();
