/*RA:b4564e8a576d0d3812293ef56e7f524d:ed50f4e07e671c216db1841ccd172834*/
(function (a) {
"use strict";
var b =
".gx-canto-ctl{flex:0 0 auto;display:flex;gap:4px;align-items:center;min-width:0;overflow:hidden}" +
".gx-cab-cols{flex:0 0 auto;display:flex;align-self:stretch;box-sizing:border-box;margin:-4px -7px -4px 0;border-left:1px solid #e2e8f0}" +
".gx-cab-t{display:flex;align-items:center;justify-content:flex-end;box-sizing:border-box;padding-right:7px;font-size:12px;font-weight:600;color:#334155;white-space:nowrap;overflow:hidden}" +
".gx-col-bt svg{pointer-events:none}" +
".gx-col-bt[aria-pressed=true]{border-color:#0d6ebd;color:#0d6ebd}" +
".gx-ed{position:absolute;z-index:4;box-sizing:border-box;margin:0;padding:0 6px;height:22px;font:inherit;font-size:12px;line-height:18px;text-align:right;color:#0f172a;background:#fff;border:1.5px solid #0d6ebd;border-radius:4px;outline:none;box-shadow:0 0 0 3px rgba(13,110,189,.18)}" +
".gx-ed.gx-ed-erro{border-color:#b91c1c;box-shadow:0 0 0 3px rgba(185,28,28,.20);color:#7f1d1d}" +
".gx-ed.gx-ed-fora{opacity:0;pointer-events:none}" +
".gx-card{position:absolute;z-index:6;box-sizing:border-box;width:268px;max-width:calc(100% - 8px);background:#fff;color:#0f172a;border:1px solid #cbd5e1;border-radius:8px;box-shadow:0 6px 20px rgba(15,23,42,.18);padding:10px 12px;font-size:13.5px;line-height:18px}" +
".gx-card-tit{font-size:12px;font-weight:600;color:#0f172a;margin:0 0 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".gx-card-lin{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 0;font-size:12px;font-weight:500;color:#334155}" +
".gx-card-in{box-sizing:border-box;width:120px;height:32px;padding:6px 8px;font:inherit;font-size:13.5px;line-height:18px;text-align:right;color:#0f172a;background:#fff;border:1px solid #7e95aa;border-radius:8px;outline:none}" +
".gx-card-in:focus{border-color:#0d6ebd;box-shadow:0 0 0 3px rgba(13,110,189,.18)}" +
".gx-card-in[readonly]{background:#eef2f7;border-color:transparent;color:#64748b}" +
".gx-card-in::placeholder{color:#94a3b8;opacity:1}" +
".gx-card-in.gx-ed-erro{border-color:#b91c1c;box-shadow:0 0 0 3px rgba(185,28,28,.20)}" +
".gx-card-mot{font-size:12px;line-height:16px;color:#64748b;margin:3px 0 0}" +
".gx-card-acoes{display:flex;gap:6px;justify-content:flex-end;margin-top:10px}" +
".gx-card-bt{box-sizing:border-box;height:32px;padding:0 12px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#0f172a;font:inherit;font-size:13.5px;font-weight:500;cursor:pointer}" +
".gx-card-bt.gx-pri{background:#0d6ebd;border-color:#0d6ebd;color:#fff;font-weight:600}";
var c = 500, d = 4500;
function e() { return (typeof CronoExecUI !== "undefined") ? CronoExecUI : a.CronoExecUI; }
function f() { return (typeof GanttUI !== "undefined") ? GanttUI : a.GanttUI; }
function g() { return Date.now(); }
function h(l) { return String(l == null ? "" : l).replace(/^\s+|\s+$/g, ""); }
function i(l, m, n) {
for (var o = l; o && o !== n && o.nodeType === 1; o = o.parentNode) {
if (o.getAttribute && o.getAttribute(m) != null) return o;
}
return null;
}
function j(l) {
try {
if (!l || l.getElementById("css-ganttgrade")) return;
var m = l.createElement("style");
m.id = "css-ganttgrade";
m.textContent = b;
(l.head || l.documentElement).appendChild(m);
} catch (n) {}
}
var k = {
CSS: b,
DUPLO_MS: c,
ligar: function (l, m) {
if (!l || !m || !m.wrap) return;
var n = m.wrap.ownerDocument || document, o = this;
j(n);
var p = n.createElement("input");
p.type = "text";
p.className = "gx-ed";
p.setAttribute("autocomplete", "off");
p.setAttribute("spellcheck", "false");
p.setAttribute("data-gx-ed", "1");
p.hidden = true;
m.wrap.appendChild(p);
m.gradeEd = p;
p.addEventListener("keydown", function (s) { o._tecla(l, s, p); });
p.addEventListener("input", function () {
var s = l._gx && l._gx.z;
if (s && s.ed && l._gx.gradeEd === p) { s.ed.texto = p.value; s.ed.rtok = l._rtok; }
p.classList.remove("gx-ed-erro");
});
p.addEventListener("blur", function () { o._saiu(l, p); });
if (m.nomes) m.nomes.addEventListener("mousedown", function (s) {
if (s.button !== 0) return;
var t = i(s.target, "data-gx-menu", m.nomes);
if (t) {
s.preventDefault();
var u = l._gx; if (!u || u.nomes !== m.nomes) return;
if (typeof l._cronoMenuLinha === "function") l._cronoMenuLinha(t.getAttribute("data-gx-menu"), t, s);
return;
}
var v = i(s.target, "data-gx-cel", m.nomes);
if (!v) return;
s.preventDefault();
var w = l._gx; if (!w || w.nomes !== m.nomes) return;
var x = parseInt(v.getAttribute("data-gx-linha"), 10);
var y = w.pro && w.pro.L ? w.pro.L[x] : null, z = y ? (y.no || y.et) : null;
if (!z || String(z.id) !== String(v.getAttribute("data-gx-id"))) return;
o.abrir(l, w, z.id, v.getAttribute("data-gx-cel"), { origem: "clique" });
});
if (m.plot) m.plot.addEventListener("dblclick", function (s) {
var t = l._gx; if (!t || t.plot !== m.plot || !t.pro || !t.pro.e) return;
if (g() - (t.gradeDuploEm || 0) < c) return;
var u = f(); if (!u) return;
var v = t.plot.getBoundingClientRect();
var w = u.linhaEmY(t.pro.e, u.yConteudo(t.pro.e, s.clientY - v.top));
var x = w >= 0 ? t.pro.L[w] : null, y = x ? (x.no || x.et) : null;
if (!y) return;
s.preventDefault();
o.abrir(l, t, y.id, "dur", { origem: "duplo" });
});
this._conferirCanto(l, m);
var q = m.z, r = q && q.ed;
if (r) {
if (r.rtok != null && (l._rtok || 0) - r.rtok > 1) { q.ed = null; return; }
if (!(Number(m.pro && m.pro.gradeW) > 0)) {
q.ed = null;
if (r.texto != null && r.orig != null && h(r.texto) !== h(r.orig)) this._avisoSemColunas(r.texto);
return;
}
this._abrirEm(l, m, r.id, r.campo, { texto: r.texto, orig: r.orig, erro: r.erro, reabrir: true });
}
},
reposicionar: function (l, m) {
if (!l || !m) return;
this._conferirCanto(l, m);
var n = m.gradeEd, o = m.z && m.z.ed;
if (!n || n.hidden || !o) { if (m.gradeCard && o) this._posCard(l, m, o.id); return; }
if (!(Number(m.pro && m.pro.gradeW) > 0)) {
var p = h(n.value) !== h(o.orig), q = n.value;
this.fechar(l, m, true);
if (p) this._avisoSemColunas(q);
return;
}
this._pos(l, m, n, o.id, o.campo);
},
_avisoSemColunas: function (l) {
if (typeof UI !== "undefined" && UI.toast)
UI.toast("As colunas Dur./Depende de saíram da tela (a janela ficou estreita) e o campo fechou: “" + l + "” NÃO foi gravado. Alargue a janela, ou dê duplo clique na barra para digitar.", "");
},
_conferirCanto: function (l, m) {
var n = e(); if (!n || !m.pro || !m.pro.e || !m.wrap || !m.wrap.querySelector) return;
var o = m.pro, p = [o.gradeW, o.labelW, o.desfazer, (Number(o.e.largura) + n.ganttProColW(o)) >= n.GX_GRADE_LARGURA ? 1 : 0, o.labelW < 200 ? 1 : 0].join("|");
var q = m.wrap.parentNode, r = q && q.querySelector ? q.querySelector("[data-gx-leg-grade]") : null;
if (r && n.ganttProLegGrade) { var s = n.ganttProLegGrade(o.gradeW); if (r.textContent !== s) r.textContent = s; }
if (m.gradeCantoSig === p) return;
m.gradeCantoSig = p;
var t = m.wrap.querySelector(".gx-canto"); if (!t) return;
var u = n.ganttProTopo(o);
var v = (t.querySelector(".gx-cab-cols") ? "c" : "") + (t.querySelector(".gx-col-bt") ? "b" : "");
var w = (u.indexOf("gx-cab-cols") > -1 ? "c" : "") + (u.indexOf("gx-col-bt") > -1 ? "b" : "");
var x = t.querySelector(".gx-canto-ctl");
var y = !x || Math.abs(parseFloat(x.style.width) - Math.max(0, o.labelW - 10)) < 0.5;
if (v !== w || !y) t.innerHTML = u;
},
abrir: function (l, m, n, o, p) {
p = p || {};
m = (l && l._gx) || m;
if (!l || !m || !m.pro || !m.pro.L) return false;
if (p.origem === "duplo") m.gradeDuploEm = g();
var q = m.z && m.z.ed, r = m.gradeEd;
if (q && r && !r.hidden && (String(q.id) !== String(n) || q.campo !== o) && h(r.value) !== h(q.orig)) {
return this.commit(l, { para: { id: n, campo: o } });
}
if (!(Number(m.pro.gradeW) > 0)) return this._abrirCard(l, m, n, o, p);
return this._abrirEm(l, m, n, o, p);
},
_linha: function (l, m) {
var n = (l && l.pro && l.pro.L) || [], o;
for (o = 0; o < n.length; o++) { var p = n[o] && (n[o].no || n[o].et); if (p && p.id === m) return o; }
for (o = 0; o < n.length; o++) { var q = n[o] && (n[o].no || n[o].et); if (q && String(q.id) === String(m)) return o; }
return -1;
},
_celula: function (l, m, n) {
var o = e(); if (!o || !l.pro || !l.pro.L[m]) return null;
return o.ganttProCelula(l.ctx.r, l.pro.L[m], n, l.pro);
},
_abrirEm: function (l, m, n, o, p) {
p = p || {};
var q = m.gradeEd, r = m.z, s = this._linha(m, n);
if (!q || !r) return false;
if (s < 0) { r.ed = null; q.hidden = true; return false; }
var t = this._celula(m, s, o);
if (!t) return false;
if (t.ro) {
r.ed = null; q.hidden = true;
if (!p.reabrir) this._recusaAbrir(l, m, s, t, p);
return false;
}
if (o === "cal") {
r.ed = null; q.hidden = true;
if (typeof l._cronoCalLinhaAbrir === "function") l._cronoCalLinhaAbrir(t.id);
else if (typeof UI !== "undefined" && UI.toast) UI.toast("O seletor de calendário não carregou nesta tela.", "erro");
return true;
}
if (r.sel !== s) { r.sel = s; if (l._gxPintar) l._gxPintar(true); }
this._trazerParaVista(l, m, s);
var u = (p.orig != null && p.reabrir && String(p.orig) === String(t.valor)) ? p.orig : t.valor;
var v = (p.texto != null && (!p.reabrir || String(p.orig) === String(t.valor))) ? String(p.texto) : t.valor;
r.ed = { id: t.id, campo: o, orig: u, texto: v, rtok: l._rtok };
q.value = v;
var w = { dur: "Duração (dias úteis) de ", pred: "Depende de de ", nome: "Nome de ",
pct: "% concluído de ", ir: "Início real de ", fr: "Fim real de ", rest: "Dias que faltam em " };
q.setAttribute("aria-label", (w[o] || "") + this._nomeLinha(m, s));
q.title = t.dica || "";
if (p.erro) q.classList.add("gx-ed-erro"); else q.classList.remove("gx-ed-erro");
q.hidden = false;
if (m.gradeCard) this.fecharCard(l, m);
this._pos(l, m, q, t.id, o);
try { q.focus(); } catch (x) {}
try {
if (p.texto != null && !p.reabrir) q.setSelectionRange(q.value.length, q.value.length);
else if (p.reabrir && p.texto != null && p.texto !== t.valor) q.setSelectionRange(q.value.length, q.value.length);
else q.select();
} catch (x) {}
return true;
},
_nomeLinha: function (l, m) {
var n = l.pro.L[m], o = n ? (n.no || n.et) : null;
if (!o) return "";
return String(n.no ? ((n.no.numero ? n.no.numero + " " : "") + (o.nome || "")) : ((o.codigo ? o.codigo + " " : "") + (o.nome || "")));
},
_trazerParaVista: function (l, m, n) {
var o = (m.pro && m.pro.e && m.pro.e.rowH) || 24, p = m.plot;
if (!p) return;
var q = p.clientHeight || m.caixa || 0, r = n * o, s = p.scrollTop;
if (!(q > 0)) return;
var t = s;
if (r < s) t = r;
else if (r + o > s + q) t = r + o - q;
if (t !== s) {
p.scrollTop = t;
if (m.nomes) m.nomes.scrollTop = p.scrollTop;
if (m.z) m.z.scrollTop = p.scrollTop;
if (l._gxPintar) l._gxPintar(false);
}
},
_pos: function (l, m, n, o, p) {
var q = e(), r = this._linha(m, o);
if (r < 0 || !q || !m.corpo) { n.classList.add("gx-ed-fora"); return; }
var s = m.pro.e.rowH || 24, t = m.plot;
var u = m.corpo.offsetTop + r * s - (t ? t.scrollTop : 0);
var v = (m.pro && m.pro.cols && m.pro.cols.length) ? m.pro.cols : q.colunasGrade(m.ctx && m.ctx.r, null);
var w = Number(m.pro.labelW), x = q.GX_GRADE_DUR, y;
for (y = 0; y < v.length; y++) {
if (v[y].campo === p) { x = Number(v[y].larg) || x; break; }
w += Number(v[y].larg) || 0;
}
if (y >= v.length) { n.classList.add("gx-ed-fora"); return; }
n.style.left = (w + 1) + "px";
n.style.top = (u + 1) + "px";
n.style.width = (x - 2) + "px";
var z = r * s - (t ? t.scrollTop : 0), A = t ? (t.clientHeight || m.caixa || 0) : (m.caixa || 0);
if (z < -1 || z + s > A + 1) n.classList.add("gx-ed-fora"); else n.classList.remove("gx-ed-fora");
},
_recusaAbrir: function (l, m, n, o, p) {
if (o.porta === "revisao" && p.origem !== "clique" && l._cronoTravado && l._cronoAlvo) {
var q = null;
try { q = l._cronoAlvo(); } catch (r) { q = null; }
if (q && q.travado) { l._cronoTravado(q); return; }
}
this._dica(l, m, n, o.motivo || "Esta célula não se edita.");
if (p.origem !== "clique" && typeof UI !== "undefined" && UI.toast) UI.toast(o.motivo || "Esta célula não se edita.", "");
},
_dica: function (l, m, n, o) {
var p = m.dica; if (!p || !m.corpo) return;
var q = (m.pro && m.pro.e && m.pro.e.rowH) || 24, r = m.plot;
p.hidden = false;
p.textContent = String(o);
p.style.background = "#0f172a";
p.style.left = Math.max(2, Number(m.pro.labelW) - 120) + "px";
p.style.top = (m.corpo.offsetTop + (n + 1) * q - (r ? r.scrollTop : 0) + 4) + "px";
var s = m.gradeDicaT = g();
setTimeout(function () { if (m.gradeDicaT === s && p.textContent === String(o) && !m.arrasto) p.hidden = true; }, d);
},
_tecla: function (l, m, n) {
m.stopPropagation();
var o = l._gx; if (!o || o.gradeEd !== n) return;
var p = o.z && o.z.ed; if (!p) return;
if (m.isComposing) return;
var q = m.key, r = m.ctrlKey || m.metaKey || m.altKey;
if (q === "Enter" && !r) { m.preventDefault(); this.commit(l, { mover: m.shiftKey ? "cima" : "baixo" }); return; }
if (q === "Tab" && !r) { m.preventDefault(); this.commit(l, { mover: m.shiftKey ? "voltar" : "tab" }); return; }
if ((q === "ArrowDown" || q === "ArrowUp") && !r && !m.shiftKey) { m.preventDefault(); this.commit(l, { mover: q === "ArrowDown" ? "baixo" : "cima" }); return; }
if (q === "Escape" || q === "Esc") { m.preventDefault(); this.cancelar(l); return; }
if ((m.ctrlKey || m.metaKey) && !m.altKey && !m.shiftKey && String(q).toLowerCase() === "z" && h(n.value) === h(p.orig)) {
m.preventDefault();
p.rtok = l._rtok;
if (l.cronoArrastoDesfazer) l.cronoArrastoDesfazer();
return;
}
var s = String(q).toLowerCase(), t = (m.ctrlKey || m.metaKey) && !m.altKey;
if (t && ((!m.shiftKey && s === "y") || (m.shiftKey && s === "z")) && h(n.value) === h(p.orig)) {
m.preventDefault();
p.rtok = l._rtok;
if (l.cronoRefazer) l.cronoRefazer();
return;
}
if (t && !m.shiftKey && s === "f" && l._cronoBuscaAbrirCampo && l._cronoBuscaAbrirCampo()) m.preventDefault();
},
commit: function (l, m) {
m = m || {};
var n = l._gx; if (!n) return false;
var o = n.gradeEd, p = n.z && n.z.ed;
if (!o || !p) return false;
var q = o.value, r = m.mover === "fora";
var s = m.para || (m.mover && !r ? this._proxima(n, p, m.mover) : null);
if (h(q) === h(p.orig)) {
if (s) return this._abrirEm(l, n, s.id, s.campo, {});
this.fechar(l, n, !r);
return true;
}
var t = n.z;
t.ed = s ? { id: s.id, campo: s.campo, rtok: l._rtok } : null;
n.gradeGravando = true;
var u = null, v = (typeof UI !== "undefined" && UI.toastMarca) ? UI.toastMarca() : null;
try { u = l._cronoGravarDigitado({ id: p.id, campo: p.campo, texto: q, origem: "grade" }); }
finally { n.gradeGravando = false; if (v && UI.toastJuntar) UI.toastJuntar(v, "crono", 420); }
var w = l._gx;
if (u && u.ok) {
if (u.mudou === false) {
if (s && w) return this._abrirEm(l, w, s.id, s.campo, {});
this.fechar(l, w || n, !r);
return true;
}
if (!s && w && !r && w.plot && w.plot.focus) { try { w.plot.focus(); } catch (x) {} }
return true;
}
if (!w || !w.z) return false;
if (r || (u && u.travadoAprovacao)) { w.z.ed = null; if (w.gradeEd) w.gradeEd.hidden = true; return false; }
w.z.ed = null;
this._abrirEm(l, w, p.id, p.campo, { texto: q, orig: p.orig, erro: true, reabrir: true });
if (w.z.ed) { w.z.ed.orig = p.orig; w.z.ed.erro = true; }
return false;
},
cancelar: function (l) {
var m = l._gx; if (!m) return;
var n = m.gradeEd, o = m.z && m.z.ed;
if (n && o) n.value = o.orig;
this.fechar(l, m, true);
},
fechar: function (l, m, n) {
if (!m) return;
if (m.z) m.z.ed = null;
var o = m.gradeEd;
if (o) {
m.gradeFechando = true;
o.classList.remove("gx-ed-erro");
if (n && m.plot && m.plot.focus) { try { m.plot.focus(); } catch (p) {} }
o.hidden = true;
m.gradeFechando = false;
}
},
_saiu: function (l, m) {
var n = this;
var o = l._gx;
if (!o || o.gradeEd !== m || o.gradeGravando || o.gradeFechando) return;
setTimeout(function () {
var p = l._gx;
if (!p || p.gradeEd !== m || m.hidden || !p.z || !p.z.ed) return;
var q = m.ownerDocument || document;
if (q.activeElement === m) return;
if (q.hasFocus && !q.hasFocus()) return;
if (p.gradeCard && p.gradeCard.contains && p.gradeCard.contains(q.activeElement)) return;
if (p.arrasto || p.pan) { p.gradePendente = m; return; }
n.commit(l, { mover: "fora" });
}, 0);
},
pendenteNoUp: function (l, m) {
if (!l || !m || !m.gradePendente) return false;
var n = m.gradePendente;
m.gradePendente = null;
if (m.gradeEd !== n || n.hidden || !m.z || !m.z.ed) return false;
this.commit(l, { mover: "fora" });
var o = l._gx;
if (o && o.plot && o.plot.focus) { try { o.plot.focus(); } catch (p) {} }
return true;
},
teclaLinha: function (l, m, n) {
if (!l || !m || !n || !n.pro || !n.pro.L) return false;
var o = n.gradeEd;
if (o && !o.hidden) return false;
var p = String(m.key || ""), q = !!m.altKey, r = m.ctrlKey || m.metaKey;
if (r) return false;
var s = (p === "Insert" || p === "Ins"), t = (p === "Delete" || p === "Del");
var u = q && (p === "ArrowUp" || p === "ArrowDown");
if (!s && !t && !u) return false;
if (q && !u) return false;
var v = n.z ? n.z.sel : -1, w = n.pro.L;
var x = (v >= 0 && v < w.length) ? w[v] : null, y = x ? (x.no || x.et) : null;
if (s) {
m.preventDefault();
var z = "";
if (y) z = String(x.tipo === "etapa" ? y.id : (y.etapaId || (x.tipo === "extra" ? (y.apos || "") : "")));
if (typeof l._cronoExtraNova === "function") l._cronoExtraNova(z || null);
return true;
}
if (!y) return false;
if (x.tipo !== "extra") {
if (t) {
m.preventDefault();
if (typeof UI !== "undefined" && UI.toast) UI.toast("Del apaga tarefa sem preço (as linhas T). Etapa e subetapa vêm da planilha do orçamento — apague por lá.", "");
return true;
}
return false;
}
m.preventDefault();
if (t) { if (typeof l._cronoExtraExcluir === "function") l._cronoExtraExcluir(y.id); return true; }
if (typeof l._cronoExtraMover === "function") l._cronoExtraMover(y.id, p === "ArrowUp" ? "-1" : "1");
return true;
},
_proxima: function (l, m, n) {
var o = l.pro && l.pro.L; if (!o) return null;
var p = this._linha(l, m.id); if (p < 0) return null;
var q = e(), r = (l.pro && l.pro.cols && l.pro.cols.length) ? l.pro.cols : (q ? q.colunasGrade(l.ctx && l.ctx.r, null) : []);
var s = r.map(function (z) { return z.campo; });
if (!s.length) s = ["dur", "pred"];
var t = s.indexOf(m.campo), u, v, w, x = s.length;
if (n === "baixo" || n === "cima") {
var y = n === "baixo" ? 1 : -1;
for (u = p + y; u >= 0 && u < o.length; u += y) {
if (!o[u] || o[u].tipo === "servico") continue;
w = this._celula(l, u, m.campo);
if (w && !w.ro) return { id: w.id, campo: m.campo };
}
return null;
}
if (n === "tab") {
for (u = p; u < o.length; u++) {
if (!o[u] || o[u].tipo === "servico") continue;
for (v = (u === p ? t + 1 : 0); v < x; v++) { w = this._celula(l, u, s[v]); if (w && !w.ro) return { id: w.id, campo: s[v] }; }
}
return null;
}
if (n === "voltar") {
for (u = p; u >= 0; u--) {
if (!o[u] || o[u].tipo === "servico") continue;
for (v = (u === p ? t - 1 : x - 1); v >= 0; v--) { w = this._celula(l, u, s[v]); if (w && !w.ro) return { id: w.id, campo: s[v] }; }
}
return null;
}
return null;
},
_abrirCard: function (l, m, n, o, p) {
p = p || {};
var q = e(), r = this._linha(m, n);
if (!q || r < 0 || !m.wrap) return false;
var s = this._celula(m, r, "dur"), t = this._celula(m, r, "pred");
if (!s || !t) return false;
if (s.ro && t.ro) { this._recusaAbrir(l, m, r, s, p); return false; }
if (m.gradeCard) this.fecharCard(l, m);
var u = m.wrap.ownerDocument || document, v = this;
j(u);
var w = u.createElement("div");
w.className = "gx-card";
w.setAttribute("role", "dialog");
w.setAttribute("data-gx-card", "1");
var x = u.createElement("div");
x.className = "gx-card-tit";
x.textContent = this._nomeLinha(m, r);
x.title = x.textContent;
w.setAttribute("aria-label", "Duração e Depende de — " + x.textContent);
w.appendChild(x);
var y = {};
function z(G, H, I) {
var J = u.createElement("label"); J.className = "gx-card-lin";
var K = u.createElement("span"); K.textContent = G; J.appendChild(K);
var L = u.createElement("input"); L.type = "text"; L.className = "gx-card-in";
L.setAttribute("data-gx-card-campo", I);
if (I === "dur") L.setAttribute("inputmode", "numeric");
L.setAttribute("autocomplete", "off"); L.setAttribute("spellcheck", "false");
L.value = H.valor; L.placeholder = H.vazio || "";
L.title = H.ro ? H.motivo : H.dica;
if (H.ro) { L.readOnly = true; L.setAttribute("aria-readonly", "true"); }
J.appendChild(L); w.appendChild(J);
if (H.ro) { var M = u.createElement("div"); M.className = "gx-card-mot"; M.textContent = H.motivo; w.appendChild(M); }
L.addEventListener("keydown", function (N) {
N.stopPropagation();
if (N.isComposing) return;
if (N.key === "Enter") { N.preventDefault(); v._gravarCard(l); }
else if (N.key === "Escape" || N.key === "Esc") { N.preventDefault(); v.fecharCard(l, l._gx, true); }
else if ((N.ctrlKey || N.metaKey) && !N.shiftKey && !N.altKey && String(N.key).toLowerCase() === "z" &&
h(y.dur.value) === h(y.dur._orig) && h(y.pred.value) === h(y.pred._orig)) {
N.preventDefault(); v.fecharCard(l, l._gx, false); if (l.cronoArrastoDesfazer) l.cronoArrastoDesfazer();
}
else if ((N.ctrlKey || N.metaKey) && !N.altKey && ((!N.shiftKey && String(N.key).toLowerCase() === "y") || (N.shiftKey && String(N.key).toLowerCase() === "z")) &&
h(y.dur.value) === h(y.dur._orig) && h(y.pred.value) === h(y.pred._orig)) {
N.preventDefault(); v.fecharCard(l, l._gx, false); if (l.cronoRefazer) l.cronoRefazer();
}
});
L.addEventListener("input", function () { L.classList.remove("gx-ed-erro"); });
L._orig = H.valor; L._ro = !!H.ro;
y[I] = L;
}
z("Dur. (dias úteis)", s, "dur");
z("Depende de", t, "pred");
if (typeof l._cronoMenuLinha === "function") {
var A = u.createElement("div"); A.className = "gx-card-lin";
var B = u.createElement("button"); B.type = "button"; B.className = "gx-card-bt";
B.setAttribute("data-gx-card-menu", "1");
B.textContent = "Mais opções ⋯";
B.title = "Restrição de data, calendário da frente e tarefa sem preço abaixo.";
B.addEventListener("click", function (G) {
G.stopPropagation();
var H = l._gx;
v.fecharCard(l, H, false);
l._cronoMenuLinha(n, B, G);
});
A.appendChild(B);
w.appendChild(A);
}
var C = u.createElement("div"); C.className = "gx-card-acoes";
var D = u.createElement("button"); D.type = "button"; D.className = "gx-card-bt"; D.textContent = "Cancelar";
var E = u.createElement("button"); E.type = "button"; E.className = "gx-card-bt gx-pri"; E.textContent = "Gravar";
D.addEventListener("click", function (G) { G.stopPropagation(); v.fecharCard(l, l._gx, true); });
E.addEventListener("click", function (G) { G.stopPropagation(); v._gravarCard(l); });
C.appendChild(D); C.appendChild(E); w.appendChild(C);
w.addEventListener("mousedown", function (G) { G.stopPropagation(); });
m.wrap.appendChild(w);
m.gradeCard = w;
m.gradeCardCampos = y;
m.gradeCardId = s.id;
if (m.z && m.z.sel !== r) { m.z.sel = r; if (l._gxPintar) l._gxPintar(true); }
this._posCard(l, m, s.id);
var F = (o === "pred" && !t.ro) || s.ro ? y.pred : y.dur;
if (p.texto != null && !F._ro) F.value = String(p.texto);
try { F.focus(); if (p.texto != null) F.setSelectionRange(F.value.length, F.value.length); else F.select(); } catch (G) {}
return true;
},
_posCard: function (l, m, n) {
var o = m.gradeCard, p = f(); if (!o || !m.pro || !m.pro.e || !p) return;
var q = this._linha(m, n), r = m.pro, s = r.e, t = m.plot;
if (q < 0) { this.fecharCard(l, m); return; }
var u = r.L[q], v = u.no || u.et, w = s.rowH || 24;
var x = e().ganttProColW(r), y = t ? t.scrollLeft : 0, z = m.wrap.clientWidth || 0;
var A = o.offsetWidth || 268, B = o.offsetHeight || 160;
var C = v && v.inicio != null ? x + p.xDoDia(s, v.inicio) - y : x;
var D = v && v.fim != null ? x + p.xDoDia(s, v.fim) - y : x;
var E = z - D - 12, F = C - x - 12, G;
if (E >= A) G = D + 12;
else if (F >= A) G = C - 12 - A;
else G = 4;
G = Math.max(4, Math.min(G, Math.max(4, z - A - 4)));
var H = m.corpo.offsetTop + q * w - (t ? t.scrollTop : 0) - 4;
var I = m.corpo.offsetTop + (m.caixa || 0) - B;
H = Math.max(2, Math.min(H, Math.max(2, I)));
o.style.left = Math.round(G) + "px";
o.style.top = Math.round(H) + "px";
},
_gravarCard: function (l) {
var m = l._gx; if (!m || !m.gradeCard || !m.gradeCardCampos) return false;
var n = m.gradeCardCampos, o = [];
if (!n.dur._ro && h(n.dur.value) !== h(n.dur._orig)) o.push({ campo: "dur", texto: n.dur.value });
if (!n.pred._ro && h(n.pred.value) !== h(n.pred._orig)) o.push({ campo: "pred", texto: n.pred.value });
if (!o.length) { this.fecharCard(l, m, true); return true; }
var p = m.gradeCardId, q = m.gradeCard;
var r = l._cronoGravarDigitado({ id: p, campos: o, origem: "cartao" });
if (r && r.ok) {
if (l._gx === m) this.fecharCard(l, m, true);
else if (l._gx && l._gx.plot && l._gx.plot.focus) { try { l._gx.plot.focus(); } catch (t) {} }
return true;
}
if (l._gx === m && m.gradeCard === q) {
var s = (r && r.campo === "pred") ? n.pred : n.dur;
s.classList.add("gx-ed-erro");
try { s.focus(); } catch (t) {}
}
return false;
},
fecharCard: function (l, m, n) {
if (!m || !m.gradeCard) return;
var o = m.gradeCard;
m.gradeCard = null; m.gradeCardCampos = null; m.gradeCardId = null;
try { if (o.parentNode) o.parentNode.removeChild(o); } catch (p) {}
if (n && m.plot && m.plot.focus) { try { m.plot.focus(); } catch (p) {} }
},
colunas: function (l, m) {
if (!l) return;
var n = (typeof Paineis !== "undefined") ? Paineis : null;
var o = (l._gxPaineis) ? l._gxPaineis() : null;
var p = false;
if (n && l._paineisHash) {
var q = null;
try { q = a.localStorage; } catch (s) { q = null; }
p = n.gravar(q, l._paineisHash, "gxColunas", m ? null : false);
}
if (o && typeof o === "object") { if (m) delete o.gxColunas; else o.gxColunas = false; }
if (l.render) l.render();
try {
var r = document.querySelector('#aba-conteudo [data-acao="gx-colunas"]');
if (r && r.focus) r.focus();
} catch (s) {}
if (!p && typeof UI !== "undefined" && UI.toast)
UI.toast("Colunas " + (m ? "mostradas" : "escondidas") + " nesta tela — não consegui guardar a escolha neste navegador: ao reabrir, elas voltam ao padrão.", "");
}
};
a.GanttGradeUI = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
