/*RA:996f09afa5b89c8e05c23cbd7a2bb3e9:120791cea26e7efb92195dd0cdedf78b*/
(function (a) {
"use strict";
function b(l) { return Object.prototype.toString.call(l) === "[object Array]" ? l : []; }
function c(l) { return typeof l === "number" && isFinite(l); }
function d(l) { return Math.round(l * 10000) / 10000; }
var e = {
alongar: { rotulo: "Alongar", icone: "regua", acao: "alongar", dica: "Digite o comprimento: a ponta clicada anda ao longo da peça, a outra fica" },
vertice: { rotulo: "Mover vértice", icone: "clique", acao: "vertice", dica: "Mova o mouse e clique onde o ponto fica (com o snap); Esc cancela" },
arrastar: { rotulo: "Arrastar", icone: "avancar", cmd: "mover-preciso", dica: "Mover a seleção: ponto base e destino" },
girar: { rotulo: "Girar", icone: "girar", cmd: "girar", dica: "Girar a seleção: centro e ângulo (Ctrl+Alt no clique = várias cópias)" },
espelhar: { rotulo: "Espelhar", icone: "espelhar", cmd: "espelhar", dica: "Espelhar a seleção por um eixo de dois pontos" },
contorno: { rotulo: "Somar/subtrair do contorno", icone: "contorno", cmd: "editar-contorno", dica: "Editar o contorno: clique numa aresta para somar um vértice, Delete no vértice para tirar" },
largura: { rotulo: "Largura", icone: "cotaLinear", acao: "largura", dica: "Digite a largura do vão: esta ombreira anda, a outra fica" },
ombreira: { rotulo: "Mover ombreira", icone: "clique", acao: "ombreira", dica: "Mova o mouse e clique onde a ombreira fica (a outra não sai do lugar)" },
mao: { rotulo: "Espelhar (mão)", icone: "espelhar", acao: "mao", dica: "Troca a dobradiça de lado (Shift+espaço)" },
lado: { rotulo: "Inverter lado", icone: "seta", acao: "lado", dica: "Abre para dentro/para fora (espaço)" }
};
function f(l) {
l = l || {};
if (l.tipo === "vao") {
var m = ["largura", "ombreira"], n = b(l.acoesVao);
if (n.indexOf("mao") >= 0) m.push("mao");
if (n.indexOf("fora") >= 0) m.push("lado");
return m;
}
if (l.tipo === "parede" || l.tipo === "viga") return ["alongar", "vertice", "arrastar", "girar", "espelhar"];
if (l.tipo === "laje") return ["vertice", "arrastar", "girar", "espelhar", "contorno"];
return ["arrastar", "girar", "espelhar"];
}
function g() { var l = []; Object.keys(e).forEach(function (m) { if (e[m].cmd) l.push(e[m].cmd); }); return l; }
function h(l, m, n) {
l = b(l); if (!l.length) return null;
var o = l.indexOf(m); if (o < 0) return l[0];
return l[(o + (n < 0 ? l.length - 1 : 1)) % l.length];
}
function i(l, m, n, o) {
if (!l || !o || !o.alcas || !c(n) || !(n > 0.05)) return null;
var p = o.alcas(l); if (p.length !== 2 || (m !== "a" && m !== "b")) return null;
var q = p[m === "a" ? 0 : 1].p, r = p[m === "a" ? 1 : 0].p, s = q.x - r.x, t = q.z - r.z, u = Math.sqrt(s * s + t * t);
if (!(u > 1e-9)) return null;
return { x: d(r.x + s / u * n), z: d(r.z + t / u * n) };
}
var j = { OPCOES: e, opcoes: f, ids: g, proxima: h, pontoAlongar: i };
if (typeof document !== "undefined") {
function B() { return a.BIM || null; }
function PZ() { var l = B(); try { return l && l.precisao ? l.precisao() : null; } catch (m) { return null; } }
function status(l) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(l); } catch (m) {} }
function esc(l) { return String(l == null ? "" : l).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
function ico(l) { var m = a.Icones; if (!m || !m.solo) return ""; return m.tem && m.tem(l) ? m.solo(l, 16) : m.solo("pontos", 16); }
function fmt(l) { return (Math.round(l * 100) / 100).toFixed(2).replace(".", ","); }
function estadoEd() { var l = B(); try { var m = l && l.editarEstado ? l.editarEstado() : null; return m ? m.estado : null; } catch (n) { return null; } }
function acharCaixa(l) { var m = estadoEd(); return b(m && m.caixas).filter(function (n) { return n && String(n.id) === String(l); })[0] || null; }
var k = {
_el: null, _ctx: null, _lista: [], _ativa: null, _x: 0, _y: 0,
aberta: function () { return !!(this._el && this._el.parentNode && this._ctx); },
abrirAlca: function (l, m, n, o, p) {
var q = acharCaixa(l); if (!q) return false;
var r = q.tipo === "parede" || q.tipo === "viga" ? q.tipo : (q.tipo === "laje" ? "laje" : "outro");
if ((r === "parede" || r === "viga") && m !== "a" && m !== "b") return false;
return this._abrir({ tipo: r, id: String(l), alca: m, vista: p || "3d" }, n, o);
},
abrirVao: function (l, m, n, o) {
var p = a.BimVaoArr, q = [];
try { q = p && p.acoes ? p.acoes(l).map(function (r) { return r.id; }) : []; } catch (r) { q = []; }
return this._abrir({ tipo: "vao", id: String(l), lado: m, acoesVao: q }, n, o);
},
_raiz: function () { return document.body; },
TOKENS: ["--rv-painel-bg", "--rv-painel-tx", "--rv-linha", "--rv-linha-forte", "--rv-sombra", "--rv-hover", "--rv-ativo", "--rv-ativo-borda",
"--rv-foco", "--rv-campo", "--rv-tx-fraco", "--rv-fonte", "--bim-f-11", "--ic-acento", "--ic-tinta"],
_tokens: function (l) {
var m = document.querySelector(".bim-revit"); if (!m || !a.getComputedStyle) return;
var n = a.getComputedStyle(m);
this.TOKENS.forEach(function (o) { var p = n.getPropertyValue(o); if (p && String(p).trim()) l.style.setProperty(o, String(p).trim()); });
},
_abrir: function (l, m, n) {
this.fechar(true);
var o = f(l); if (!o.length) return false;
this._ctx = l; this._lista = o; this._ativa = o[0]; this._x = m; this._y = n;
var p = document.createElement("div"), q = this;
p.className = "bim-paleta"; p.setAttribute("data-bim-paleta", l.tipo); p.setAttribute("role", "toolbar");
p.setAttribute("aria-label", "Opções do ponto — F alterna, Enter executa, Esc fecha");
var r = '<div class="bim-paleta-bot">';
o.forEach(function (w) {
var x = e[w];
r += '<button type="button" class="bim-paleta-op" data-paleta-op="' + w + '" title="' + esc(x.rotulo + " — " + x.dica) + '" aria-label="' + esc(x.rotulo) + '">' + ico(x.icone) + "</button>";
});
r += '</div><div class="bim-paleta-rot" data-paleta-rot></div><div class="bim-paleta-campo" data-paleta-campo hidden></div>';
p.innerHTML = r;
this._tokens(p); this._raiz().appendChild(p); this._el = p;
var s = p.offsetWidth || 180, t = p.offsetHeight || 60, u = a.innerWidth || 1200, v = a.innerHeight || 800;
p.style.left = Math.max(4, Math.min(u - s - 4, m + 14)) + "px"; p.style.top = Math.max(4, Math.min(v - t - 4, n + 14)) + "px";
p.addEventListener("click", function (w) { var x = w.target.closest ? w.target.closest("[data-paleta-op]") : null; if (!x) return; w.preventDefault(); w.stopPropagation(); q.executar(x.getAttribute("data-paleta-op"), w); });
p.addEventListener("pointerdown", function (w) { w.stopPropagation(); });
p.addEventListener("keydown", function (w) { q._tecla(w); });
if (!this._fora) {
this._fora = function (w) { if (!q.aberta()) return; if (q._el.contains(w.target)) return; q.fechar(); };
this._teclaDoc = function (w) {
if (!q.aberta() || (q._el.contains(w.target) && w.target.tagName !== "BUTTON")) return;
if (w.target && /^(INPUT|TEXTAREA|SELECT)$/.test(w.target.tagName || "") && !q._el.contains(w.target)) return;
q._tecla(w);
};
}
setTimeout(function () { if (q._el === p) { document.addEventListener("pointerdown", q._fora, true); a.addEventListener("keydown", q._teclaDoc, true); } }, 0);
this._marcar(this._ativa, true);
status("Opções do ponto: " + o.map(function (w) { return e[w].rotulo; }).join(" · ") + ". F alterna, Enter executa, Esc fecha.");
return true;
},
fechar: function (l) {
if (this._fora) { document.removeEventListener("pointerdown", this._fora, true); a.removeEventListener("keydown", this._teclaDoc, true); }
var m = !!this._el;
if (this._el && this._el.parentNode) this._el.parentNode.removeChild(this._el);
this._el = null; this._ctx = null; this._lista = []; this._ativa = null;
if (m && !l) status("");
return m;
},
_marcar: function (l, m) {
if (!this._el) return;
this._ativa = l;
Array.prototype.forEach.call(this._el.querySelectorAll("[data-paleta-op]"), function (o) { var p = o.getAttribute("data-paleta-op") === l; o.setAttribute("aria-pressed", p ? "true" : "false"); if (p && m) { try { o.focus({ preventScroll: true }); } catch (q) { o.focus(); } } });
var n = this._el.querySelector("[data-paleta-rot]"); if (n && e[l]) n.textContent = e[l].rotulo;
},
_tecla: function (l) {
if (!this.aberta()) return;
var m = l.key;
if (m === "Escape") { l.preventDefault(); l.stopPropagation(); this.fechar(); status("Opções fechadas."); return; }
if (l.target && l.target.tagName === "INPUT") return;
if ((m === "f" || m === "F") && !l.ctrlKey && !l.altKey && !l.metaKey) { l.preventDefault(); l.stopPropagation(); this._marcar(j.proxima(this._lista, this._ativa, l.shiftKey ? -1 : 1), true); return; }
if (m === "Enter" || m === " ") { l.preventDefault(); l.stopPropagation(); this.executar(this._ativa, l); }
},
executar: function (l, m) {
var n = this._ctx, o = e[l]; if (!n || !o || this._lista.indexOf(l) < 0) return { ok: false, erro: "Opção fora do contexto." };
var p = a.BimVaoArr, q = this._x, r = this._y;
if (o.cmd) {
this.fechar(true);
var s = a.BimShell && a.BimShell.executar ? a.BimShell.executar(o.cmd) : null;
return { ok: !!(s && s.ok !== false), cmd: o.cmd };
}
if (l === "alongar") return this._campoAlongar();
if (l === "vertice") {
this.fechar(true);
var t = PZ(), u = a.BimSelecao, v = false;
if (n.vista === "3d") v = !!(t && t.alcaFlutuante && t.alcaFlutuante(n.id, n.alca, { clientX: q, clientY: r }));
else v = !!(u && u.alcaFlutuante && u.alcaFlutuante(n.vista, n.id, n.alca, { clientX: q, clientY: r }));
if (!v) status("Mover vértice: não deu para pegar o ponto (selecione a peça de novo).");
return { ok: v };
}
if (l === "largura") { this.fechar(true); return { ok: !!(p && p.abrirCampoLargura && p.abrirCampoLargura(n.lado)) }; }
if (l === "ombreira") { this.fechar(true); return { ok: !!(p && p.larguraIniciar && p.larguraIniciar(n.lado, { clientX: q, clientY: r }, { solto: true })) }; }
if (l === "mao" || l === "lado") { this.fechar(true); var w = p && p.inverter ? p.inverter(l === "mao" ? "mao" : "fora", n.id) : null; return { ok: !!(w && w.ok) }; }
return { ok: false };
},
_campoAlongar: function () {
var l = this, m = this._ctx, n = acharCaixa(m.id), o = this._el && this._el.querySelector("[data-paleta-campo]");
if (!n || !o) return { ok: false };
o.hidden = false;
o.innerHTML = '<label>Comprimento <input data-paleta-in type="text" inputmode="decimal" autocomplete="off" value="' + fmt(n.comprimento) + '" aria-label="Comprimento em metros (2,50 ou 250 cm)"> m</label>';
var p = o.querySelector("input"); p.focus(); p.select();
p.addEventListener("keydown", function (q) {
q.stopPropagation();
if (q.key === "Escape") { q.preventDefault(); l.fechar(); status("Alongar: nada mudou."); return; }
if (q.key !== "Enter") return;
q.preventDefault();
var r = a.BimPrecisao, s = r && r.lerNumero ? r.lerNumero(p.value) : parseFloat(String(p.value).replace(",", "."));
var t = i(acharCaixa(m.id), m.alca, s, r), u = PZ();
if (!t || !u || !u.esticar) { p.style.color = "#dc2626"; status("Alongar: comprimento inválido (use 2,50 ou 250 cm)."); return; }
l.fechar(true);
var v = u.esticar(m.id, m.alca, t, q);
status(v && v.ok ? "Comprimento agora é " + fmt(s) + " m (Ctrl+Z desfaz)." : "Alongar: não deu para esticar.");
});
status("Digite o comprimento e Enter: a ponta clicada anda, a outra fica. Esc cancela.");
return { ok: true, campo: true };
},
estado: function () { return { aberta: this.aberta(), ctx: this._ctx ? JSON.parse(JSON.stringify(this._ctx)) : null, opcoes: this._lista.slice(), ativa: this._ativa }; }
};
Object.keys(k).forEach(function (l) { j[l] = k[l]; });
a.BimPaletaUI = j;
}
a.BimPaleta = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
