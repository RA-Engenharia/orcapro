/*RA:bc7ca4fce6c7165b6931f90d63791d3f:819ccd25cbdf1926f69a5e098243f75f*/
(function (a) {
"use strict";
var b = typeof document !== "undefined" ? document : null;
function c() { return a.EletIlum || null; }
function d() { return a.BIM || null; }
function e(l) { return Array.isArray(l) ? l : []; }
function f(l) { return String(l == null ? "" : l).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
function g(l) { return (Math.round(l * 100) / 100).toFixed(2).replace(".", ","); }
var h = "orcapro:eletilum:cfg";
var i = [
{ id: "entrada", rot: "Só na entrada", regra: { pontos: [{ tipo: "entrada" }] } },
{ id: "portas", rot: "Um em cada porta", regra: { pontos: [{ tipo: "todas_portas" }] } },
{ id: "janela", rot: "Entrada + janela", regra: { pontos: [{ tipo: "entrada" }, { tipo: "janela" }] } },
{ id: "cabeceira", rot: "Entrada + cabeceira", regra: { pontos: [{ tipo: "entrada" }, { tipo: "cabeceira", lados: 1 }] } },
{ id: "cabeceira2", rot: "Entrada + os dois lados da cama", regra: { pontos: [{ tipo: "entrada" }, { tipo: "cabeceira", lados: 2 }] } }
];
var j = [["auto", "Automático (forro se houver, senão laje)"], ["forro", "Pelo forro"], ["laje", "Pela laje"], ["parede", "Pela parede"], ["piso", "Pelo piso (alimentação)"]];
var k = {
cfg: { auto: true, caminho: "auto" },
amb: null, ultimo: null, cliques: null, msg: null,
carregar: function () { try { var l = JSON.parse(a.localStorage.getItem(h) || "null"); if (l && typeof l === "object") { if (typeof l.auto === "boolean") k.cfg.auto = l.auto; if (l.caminho) k.cfg.caminho = l.caminho; } } catch (m) {} },
salvar: function () { try { a.localStorage.setItem(h, JSON.stringify(k.cfg)); } catch (l) {} },
aoColocar: function (l, m, n) {
var o = c(); if (!o || !k.cfg.auto || !l) return null;
var p = null;
try { p = o.ligar({ ops: e(m).concat([l]), avaliarFam: n, luminaria: l.id, config: k.cfg.caminho !== "auto" ? { caminho: k.cfg.caminho } : null }); } catch (q) { p = null; }
k.ultimo = p;
if (!p || !p.ok) { k.msg = p && p.pendencias.length ? "Luminária sem ligação: " + p.pendencias[0].motivo : null; return null; }
k.amb = p.ambiente.id;
k.msg = "Ligação do " + p.ambiente.nome + ": " + p.pontos.length + " interruptor(es), " + p.comandos.length + " comando(s).";
if (k.aberto()) setTimeout(function () { k.render(); }, 50);
return { op: "lote", id: "lum-lig-" + Date.now().toString(36), origem: "eletilum", pedido: "Luminária com a ligação elétrica (" + p.ambiente.nome + ")", ops: [l].concat(p.ops) };
},
rotuloColocar: function () { var l = k.ultimo; return l && l.ok ? " com a ligação elétrica: ponto de luz, " + l.pontos.length + " interruptor(es) e eletroduto — Ctrl+Z desfaz tudo; ajustes em Instalações › Ligação da iluminação" : (k.msg ? " — " + k.msg : ""); },
aberto: function () { return !!(b && b.getElementById("eletilum-painel") && b.getElementById("eletilum-painel").style.display !== "none"); },
abrir: function (l) {
if (!b) return false;
var m = b.getElementById("eletilum-painel");
if (!m) {
m = b.createElement("div"); m.id = "eletilum-painel"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", "Ligação elétrica da iluminação");
m.style.cssText = "position:fixed;right:16px;top:84px;width:min(440px,calc(100vw - 32px));max-height:calc(100vh - 110px);overflow:auto;z-index:60;background:var(--surface,#fff);color:var(--texto,#111);border:1px solid rgba(127,127,127,.35);border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.25);padding:12px 14px;font-size:13px";
b.body.appendChild(m);
m.addEventListener("click", k.clique); m.addEventListener("change", k.mudou);
if (a.ProblemaCard) a.ProblemaCard.ligar(m, { corrigir: k.corrigir, mostrar: function (n) { a.ProblemaCard.mostrarNo3D(n); } });
}
if (l) k.amb = l;
m.style.display = "block"; k.render(); return true;
},
fechar: function () { var l = b && b.getElementById("eletilum-painel"); if (l) l.style.display = "none"; k.pararCliques(); },
contexto: function () {
var l = d(), m = l && l.editarEstado ? l.editarEstado() : null;
return { estado: m && m.estado, ops: l && l.editarOps ? l.editarOps() : [], famAval: l && l.familiaAvaliar ? l.familiaAvaliar : null };
},
ambientes: function (l) { return e(l && l.ambientes).filter(function (m) { return m && m.calc && e(m.calc.contorno).length >= 3; }); },
registro: function (l, m) { return e(l && l.instalacoes && l.instalacoes.ligacoes).filter(function (n) { return n.amb === m; })[0] || null; },
render: function () {
var l = b && b.getElementById("eletilum-painel"); if (!l) return;
var m = k.contexto(), n = m.estado, o = c();
if (!o || !n) { l.innerHTML = '<p>Abra o modelo no editor do BIM para ligar a iluminação.</p><button class="btn sm" data-el="fechar">Fechar</button>'; return; }
var p = k.ambientes(n);
if (!k.amb || !p.some(function (y) { return y.id === k.amb; })) { var q = e(n.instalacoes && n.instalacoes.ligacoes)[0]; k.amb = q ? q.amb : (p[0] ? p[0].id : null); }
var r = k.registro(n, k.amb), s = "";
s += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="flex:1;font-size:14px">Ligação elétrica da iluminação</b><button class="btn sm" data-el="fechar" aria-label="Fechar">✕</button></div>';
s += '<label style="display:flex;gap:6px;align-items:center;margin:0 0 8px"><input type="checkbox" data-el="auto"' + (k.cfg.auto ? " checked" : "") + '> Ligar sozinho ao colocar a luminária</label>';
s += '<label style="display:block;margin:0 0 6px">Ambiente <select data-el="amb" style="width:100%">' + p.map(function (y) { return '<option value="' + f(y.id) + '"' + (y.id === k.amb ? " selected" : "") + ">" + f(y.nome || y.id) + (k.registro(n, y.id) ? " — ligado" : "") + "</option>"; }).join("") + "</select></label>";
var t = r ? r.caminho : k.cfg.caminho;
s += '<label style="display:block;margin:0 0 8px">Caminho do eletroduto <select data-el="caminho" style="width:100%">' + j.map(function (y) { return '<option value="' + y[0] + '"' + (y[0] === t ? " selected" : "") + ">" + y[1] + "</option>"; }).join("") + "</select></label>";
s += '<div style="margin:0 0 4px"><b>Interruptores</b></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px">' + i.map(function (y) { return '<button class="btn sm" data-el="regra" data-r="' + y.id + '">' + f(y.rot) + "</button>"; }).join("") + "</div>";
s += '<div style="display:flex;gap:6px;margin:0 0 6px"><input data-el="texto" placeholder="Ex.: dois pontos, um próximo de cada porta" style="flex:1;min-width:0" value="' + f(r && r.regra && r.regra.texto || "") + '"><button class="btn sm primary" data-el="texto-ok">Aplicar</button></div>';
s += k.cliques ? '<div style="margin:0 0 8px">Clique nas paredes onde quer os interruptores: <b>' + k.cliques.length + "</b> ponto(s). <button class=\"btn sm primary\" data-el=\"cliques-ok\">Concluir</button> <button class=\"btn sm\" data-el=\"cliques-sair\">Cancelar</button></div>"
: '<div style="margin:0 0 8px"><button class="btn sm" data-el="cliques">Clicar os pontos no 3D</button> <button class="btn sm" data-el="religar">Refazer a ligação</button></div>';
if (k.msg) s += '<p style="margin:0 0 8px;color:var(--texto-fraco,#555)">' + f(k.msg) + "</p>";
var u = null; if (r) { try { u = o.ligar({ ops: m.ops, estado: n, avaliarFam: m.famAval, ambiente: k.amb }); } catch (y) { u = null; } }
if (!r) s += "<p>Este ambiente ainda não tem a ligação. Coloque uma luminária nele, ou escolha a regra acima.</p>";
else if (u && u.ok) {
s += '<div style="margin:6px 0"><b>Comandos e esquema de ligação</b><ul style="margin:4px 0 0 18px;padding:0">' + u.esquema.map(function (y) { return "<li>" + f(y) + "</li>"; }).join("") + "</ul></div>";
s += '<div style="margin:6px 0"><b>Interruptores</b><ul style="margin:4px 0 0 18px;padding:0">' + u.pontos.map(function (y) { return "<li>" + f(y.rotulo) + ": " + y.modulos.map(function (z) { return f(z.nome) + " (" + f(z.esquema) + ")"; }).join(" · ") + (y.ladoMacaneta ? "" : " — <b>lado da dobradiça</b>") + ' <button class="btn sm" data-el="ver" data-id="' + f(y.id) + '">Mostrar no 3D</button></li>'; }).join("") + "</ul></div>";
s += '<p style="margin:6px 0">Circuito <b>' + f(r.circuito) + "</b> · carga " + f(r.cargaVA) + " VA · cabo " + String(u.fiacao.secao).replace(".", ",") + " mm²: " + g(u.fiacao.metrosCabo) + " m (fase " + g(u.fiacao.totais.fase) + ", neutro " + g(u.fiacao.totais.neutro) + ", retorno " + g(u.fiacao.totais.retorno) + ", terra " + g(u.fiacao.totais.terra) + ")</p>";
if (u.decisoes.length) s += '<details style="margin:6px 0"><summary>Decisões (' + u.decisoes.length + ")</summary><ul style=\"margin:4px 0 0 18px;padding:0\">" + u.decisoes.map(function (y) { return "<li>" + f(y) + "</li>"; }).join("") + "</ul></details>";
var v = u.pendencias.filter(function (y) { return y.conferir; }), w = u.pendencias.filter(function (y) { return !y.conferir; });
if (u.avisos.length || w.length) s += '<div style="margin:6px 0"><b>Atenção</b><ul style="margin:4px 0 0 18px;padding:0">' + u.avisos.concat(w.map(function (y) { return y.motivo; })).map(function (y) { return "<li>" + f(y) + "</li>"; }).join("") + "</ul></div>";
if (v.length) s += '<details style="margin:6px 0"><summary>Valores a conferir na NBR 5410 (' + v.length + ")</summary><ul style=\"margin:4px 0 0 18px;padding:0\">" + v.map(function (y) { return "<li>" + f(y.motivo) + "</li>"; }).join("") + "</ul></details>";
}
var x = null; try { x = o.auditar(n, m.famAval, m.ops); } catch (y) { x = null; }
k._probs = x ? x.itens : [];
if (k._probs.length && a.ProblemaCard) {
s += a.ProblemaCard.lista(k._probs.map(function (y, z) { return { tipo: y.tipo, titulo: y.texto, gravidade: y.gravidade, pecas: y.ids, solucoes: y.solucoes.map(function (A, B) { return { id: z + ":" + B, texto: A.texto, temOps: !!(A.ops && A.ops.length) }; }) }; }),
{ titulo: "Problemas da ligação (" + k._probs.length + ")", prefixoIndice: "", acoes: function (y) { return y.temOps ? y.texto : false; } });
} else if (x) s += '<p style="margin:6px 0;color:var(--texto-fraco,#555)">Sem problemas na ligação elétrica.</p>';
l.innerHTML = s;
},
aplicar: function (l, m) {
var n = d(); if (!n || !n.editarLote || !e(l).length) return false;
var o = n.editarLote({ op: "lote", id: "eletilum-" + Date.now().toString(36), origem: "eletilum", pedido: m, ops: JSON.parse(JSON.stringify(l)) });
k.msg = o ? m + " (Ctrl+Z desfaz)." : "O editor recusou a alteração.";
setTimeout(k.render, 60); return o;
},
religar: function (l, m) {
var n = c(), o = k.contexto(); if (!n || !o.estado || !k.amb) return false;
var p = n.ligar({ ops: o.ops, estado: o.estado, avaliarFam: o.famAval, ambiente: k.amb, config: l || null });
if (!p.ok) { k.msg = p.pendencias.length ? p.pendencias[0].motivo : "Não foi possível ligar este ambiente."; k.render(); return false; }
return k.aplicar(p.ops, m || "Ligação refeita");
},
corrigir: function (l) {
var m = String(l).split(":"), n = k._probs && k._probs[+m[0]], o = n && n.solucoes[+m[1]];
if (o && o.ops && o.ops.length) k.aplicar(o.ops, "Correção aplicada: " + o.texto);
},
clique: function (l) {
var m = l.target && l.target.closest ? l.target.closest("[data-el]") : null; if (!m) return;
var n = m.getAttribute("data-el");
if (n === "fechar") k.fechar();
else if (n === "regra") { var o = i.filter(function (t) { return t.id === m.getAttribute("data-r"); })[0]; if (o) k.religar({ regra: o.regra }, "Interruptores: " + o.rot.toLowerCase()); }
else if (n === "texto-ok") { var p = b.querySelector('#eletilum-painel [data-el="texto"]'), q = p ? p.value : ""; if (q.trim()) { var r = c().interpretar(q); k.religar({ regra: { pontos: r.pontos, texto: q, quantos: r.quantos } }, "Interruptores: " + r.entendido.join(", ")); } }
else if (n === "religar") k.religar(null, "Ligação refeita");
else if (n === "cliques") k.coletar();
else if (n === "cliques-sair") { k.pararCliques(); k.render(); }
else if (n === "cliques-ok") { var s = (k.cliques || []).map(function (t) { return { tipo: "ponto", x: t.x, z: t.z }; }); k.pararCliques(); if (s.length) k.religar({ regra: { pontos: s } }, s.length + " interruptor(es) nos pontos clicados"); else k.render(); }
else if (n === "ver") { if (a.ProblemaCard) a.ProblemaCard.mostrarNo3D([m.getAttribute("data-id")]); }
},
mudou: function (l) {
var m = l.target, n = m && m.getAttribute && m.getAttribute("data-el"); if (!n) return;
if (n === "auto") { k.cfg.auto = !!m.checked; k.salvar(); }
else if (n === "amb") { k.amb = m.value; k.msg = null; k.render(); }
else if (n === "caminho") { k.cfg.caminho = m.value; k.salvar(); var o = k.contexto(); if (k.registro(o.estado, k.amb)) k.religar({ caminho: m.value }, "Caminho do eletroduto: " + m.options[m.selectedIndex].text.toLowerCase()); }
},
coletar: function () {
var l = d(); if (!l || !l.coletarCliques) { k.msg = "O 3D não está aberto para clicar."; k.render(); return; }
k.cliques = [];
l.coletarCliques(function (m) { if (!m || !m.p) return; k.cliques.push({ x: m.p[0], z: m.p[2] }); k.render(); });
k.render();
},
pararCliques: function () { var l = d(); if (k.cliques && l && l.coletarCliques) l.coletarCliques(null); k.cliques = null; }
};
k.carregar();
a.EletIlumUI = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
