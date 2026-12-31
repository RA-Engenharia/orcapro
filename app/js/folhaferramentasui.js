/*RA:f4741463d7aa3454a54e87bce541b5b3:74a3ed247ac998a5bf63edfbffd3cb3c*/
(function (a) {
"use strict";
var b = 96 / 25.4;
function c(m) { return m && m.length ? m : []; }
function d(m) { return JSON.parse(JSON.stringify(m)); }
function e() { return a.FolhaGeom; }
function f() { return a.FolhaDesenho; }
function g(m) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(m); else if (a.UI && a.UI.status) a.UI.status(m); } catch (n) {} if (l.aoStatus) l.aoStatus(m); }
function h(m) { try { if (a.UI && a.UI.toast) a.UI.toast(m, "aviso"); } catch (n) {} g(m); }
var i = {};
function j(m, n) { i[m] = n; }
j("polilinha", { rotulo: "Polilinha", min: 2, livre: true, fecha: true,
dica: "clique os pontos; C ou clique no 1º ponto fecha; Enter, 2 cliques ou botão direito termina",
bloco: function (m, n) { return ["polilinha", { pts: m, fechada: !!n.fechada }]; } });
j("arco", { rotulo: "Arco", min: 3, max: 3, dica: "clique o começo, um ponto por onde passa e o fim",
bloco: function (m) { return m.length < 3 ? ["polilinha", { pts: m }] : ["arco", { pts: m }]; } });
j("elipse", { rotulo: "Elipse", min: 2, max: 2, dica: "clique o centro e depois o canto (ou digite os raios: 40;25 e Enter)",
bloco: function (m) { var n = Math.abs(m[1][0] - m[0][0]), o = Math.abs(m[1][1] - m[0][1]); if (n < 0.5) n = o; if (o < 0.5) o = n; return ["elipse", { cx: m[0][0], cy: m[0][1], rx: n, ry: o, ang: 0 }]; },
digitado: function (m, n) { return [n[0] + m.v, n[1] + (m.v2 != null ? m.v2 : m.v)]; } });
j("poligono", { rotulo: "Polígono regular", min: 2, max: 2, dica: "clique o centro e depois um vértice (ou digite o raio e Enter)",
bloco: function (m, n) { return ["poligono", { cx: m[0][0], cy: m[0][1], r: e().dist(m[0], m[1]), ang: e().angulo(m[0], m[1]), lados: n.lados }]; } });
j("seta", { rotulo: "Seta", min: 2, livre: true, dica: "clique do começo até a ponta; Enter, 2 cliques ou botão direito termina",
bloco: function (m) { return ["seta", { pts: m }]; } });
j("hachura", { rotulo: "Hachura", min: 3, livre: true, fecha: true, dica: "clique os cantos da área; clique no 1º, Enter ou 2 cliques termina",
bloco: function (m, n) { return m.length < 3 ? ["polilinha", { pts: m }] : ["hachura", { pts: m, padrao: n.padrao }]; } });
function k(m, n, o, p) {
var q = a.FolhaCota, r = n.slice(), s = o || n[n.length - 1];
if (!q) return ["polilinha", { pts: r }];
return ["cota", { modo: m, pts: r, pos: s, dir: q.direcao(m === "alinhada" ? "alinhada" : m, r, s), escala: p.escala || 0 }];
}
j("cota-linear", { rotulo: "Cota linear", min: 3, max: 3, cota: true, dica: "clique os dois pontos e depois onde passa a linha de cota (acima/abaixo = horizontal; ao lado = vertical)",
bloco: function (m, n) { return m.length < 3 ? ["polilinha", { pts: m }] : k("linear", m.slice(0, 2), m[2], n); } });
j("cota-alinhada", { rotulo: "Cota alinhada", min: 3, max: 3, cota: true, dica: "clique os dois pontos e depois onde passa a linha de cota (paralela a eles)",
bloco: function (m, n) { return m.length < 3 ? ["polilinha", { pts: m }] : k("alinhada", m.slice(0, 2), m[2], n); } });
j("cota-cadeia", { rotulo: "Cota em cadeia", min: 2, livre: true, cota: true, duasFases: true, dica: "clique todos os pontos; Enter ou botão direito; depois clique onde passa a linha",
bloco: function (m, n, o) { return o ? k("cadeia", m, o, n) : ["polilinha", { pts: m }]; } });
j("chamada", { rotulo: "Chamada", min: 3, max: 3, dica: "clique a ponta da seta, a dobra e onde fica o texto",
bloco: function (m) { return m.length < 3 ? ["polilinha", { pts: m.slice().reverse() }] : ["chamada", { pts: [m[2], m[1], m[0]], linhas: ["Texto"] }]; },
depois: function (m, n, o) { l.editarTextoChamada(m, n, o); } });
j("seta-extra", { rotulo: "Nova seta na chamada", min: 1, max: 1, fora: true, dica: "clique onde a nova seta aponta",
bloco: function (m) { return ["polilinha", { pts: m }]; } });
var l = {
FERR: i, ferramenta: j,
ortoLigado: false, encaixeLigado: true,
opt: { lados: 6, padrao: "Diagonal ascendente" },
ultima: "",
eClique: function (m) { return !!i[m]; },
armar: function (m, n, o) {
var p = i[o]; if (!p) return false;
if (m._ferr && m._ferr.id === n && m._ferr.qual === o) { this.cancelar(m, n); return true; }
this.limpar(m, n);
m._ferr = { id: n, qual: o, pts: [], txt: "", hover: null, snap: null }; this.ultima = o;
m.selecionar(n, -1); m._pintarBarra(n);
var q = m._telas[n]; if (q && q.el) { try { q.el.focus({ preventScroll: true }); } catch (r) {} }
g(p.rotulo + ": " + p.dica + " · digite a medida e Enter · F8 orto, F3 encaixe, Esc cancela.");
return true;
},
cancelar: function (m, n) { this.limpar(m, n); m._ferr = null; m._pintarBarra(n); g("Ferramenta encerrada."); },
limpar: function (m, n) {
var o = m._telas[n]; if (!o || !o.el) return;
m._tirarPrevia(n);
[].forEach.call(o.el.querySelectorAll("[data-pv-medida]"), function (p) { p.parentNode.removeChild(p); });
},
escalaNoPonto: function (m, n, o) {
var p = m.achar(n); if (!p) return null;
var q = c(p.folha.blocos);
for (var r = q.length - 1; r >= 0; r--) {
var s = q[r]; if (s.tipo !== "viewport" || o[0] < s.x || o[0] > s.x + s.w || o[1] < s.y || o[1] > s.y + s.h) continue;
if (s.escalaPropria) return +s.escala || null;
var t = m.desenho(s.vistaId); return t && t.escala ? +t.escala : (+s.escala || null);
}
var u = p.folha.imagemInteira ? /^\s*1\s*:\s*(\d+)\s*$/.exec(String(p.folha.escala || "")) : null;
return u ? +u[1] : null;
},
alvos: function (m, n, o) {
var p = m.achar(n), q = { pts: [], segs: [] }, r = e(), s = f(); if (!p || !r || !s) return q;
c(p.folha.blocos).forEach(function (t, u) {
if (u === o) return;
if (t.tipo === "desenho" && t.forma !== "imagem" && t.forma !== "norte" && t.forma !== "escala" && t.forma !== "nuvem") s.primitivas(t).forEach(function (v) { if (!v.motivo && !v.ponta && v.t !== "texto") r.alvosPrim(q, v); });
else r.alvosRet(q, t.x, t.y, t.w, t.h);
});
if (p.geo && p.geo.area) r.alvosRet(q, p.geo.area.x, p.geo.area.y, p.geo.area.w, p.geo.area.h);
return q;
},
ponto: function (m, n, o, p, q) {
var r = m._mm(n, o); if (!r) return null;
var s = [r.x, r.y], t = m._telas[n], u = 9 / ((t && t.escalaTela || 1) * b), v = null;
var w = p && (this.ortoLigado !== !!o.shiftKey);
if (w) s = e().orto(p, s);
if (this.encaixeLigado && q) {
var x = e().encaixar(s, q, u);
if (x && (!w || Math.abs(x.p[0] - p[0]) < 0.01 || Math.abs(x.p[1] - p[1]) < 0.01)) { s = x.p; v = x.t; }
}
return { p: [e().r3(s[0]), e().r3(s[1])], snap: v, tol: u };
},
clique: function (m, n, o) {
var p = m._ferr, q = i[p.qual]; if (!q) return;
if (p.fase === "pos") { var r = m._mm(n, o); if (r) this.concluirCadeia(m, n, [e().r3(r.x), e().r3(r.y)]); return; }
var s = this.alvos(m, n), t = p.pts.length ? p.pts[p.pts.length - 1] : null;
p.pts.forEach(function (v) { s.pts.push({ p: v, t: "ponta" }); });
var u = this.ponto(m, n, o, t, s); if (!u) return;
p.txt = "";
if (t && e().dist(t, u.p) <= u.tol / 2) { if (q.livre) this.terminar(m, n); return; }
if (q.fecha && p.pts.length >= 3 && e().dist(p.pts[0], u.p) <= u.tol) { this.terminar(m, n, true); return; }
p.pts.push(u.p);
if (q.max && p.pts.length >= q.max) { this.terminar(m, n); return; }
this.previa(m, n, u);
},
terminar: function (m, n, o) {
var p = m._ferr, q = p && i[p.qual]; if (!q) return null;
if (p.pts.length < q.min) { h(q.rotulo + " precisa de pelo menos " + q.min + " pontos."); return null; }
if (q.duasFases) { if (p.fase !== "pos") { p.fase = "pos"; p.txt = ""; g(q.rotulo + ": agora clique onde passa a linha de cota."); this.previa(m, n, null); } return null; }
if (p.qual === "seta-extra") return this.porSeta(m, n, p.alvo, p.pts[0]);
var r = this.opcoes(m, n, p), s = q.bloco(p.pts, r); r.fechada = !!o; s = q.bloco(p.pts, r);
return this.gravarNovo(m, n, q, s);
},
opcoes: function (m, n, o) { return { lados: this.opt.lados, padrao: this.opt.padrao, escala: o && o.pts.length ? this.escalaNoPonto(m, n, o.pts[0]) : null }; },
gravarNovo: function (m, n, o, p) {
this.limpar(m, n);
var q = m.criarDesenho(n, p[0], p[1]);
if (!q) { m._ferr = null; m._pintarBarra(n); h("Não deu para desenhar " + o.rotulo.toLowerCase() + " com esses pontos (pequeno demais ou alinhados)."); }
else { m._pintarBarra(n); if (o.depois) o.depois(m, n, m._sel.ix); }
return q;
},
concluirCadeia: function (m, n, o) {
var p = m._ferr, q = i[p.qual];
return this.gravarNovo(m, n, q, q.bloco(p.pts, this.opcoes(m, n, p), o));
},
editarTextoChamada: function (m, n, o) {
var p = m.achar(n), q = p && p.folha.blocos[o], r = a.FolhaEditarUI; if (!q || q.forma !== "chamada" || !r) return false;
var s = this, t = (q.linhas || []).join("\n");
return r.dialogo("Texto da chamada", '<textarea data-pv-campo="texto" rows="4" style="width:100%;font-size:13px">' + t.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</textarea>", function (u) {
s.mudarBloco(m, n, o, function (v) { v.linhas = String(u.texto || "").split(/\r?\n/).filter(function (w, x, y) { return w || x < y.length - 1; }); if (!v.linhas.length) v.linhas = ["Texto"]; });
});
},
mudarBloco: function (m, n, o, p) {
var q = m.achar(n), r = q && q.folha.blocos[o]; if (!r) return false;
var s = d(r); p(s); var t = f().normalizar(s); if (!t) return false;
var u = d(q.folha); u.blocos[o] = t; m.gravarFolha(q, u); m.pintar(n); m._pintarProps(); return true;
},
armarSetaExtra: function (m, n, o) {
if (!this.armar(m, n, "seta-extra")) return false;
m._ferr.alvo = o; return true;
},
porSeta: function (m, n, o, p) {
this.limpar(m, n); m._ferr = null;
var q = this.mudarBloco(m, n, o, function (r) { r.pts = r.pts.concat([[p[0] - r.x, p[1] - r.y]]); });
m._pintarBarra(n); if (q) { m.selecionar(n, o); g("Seta acrescentada à chamada."); }
return q;
},
digitar: function (m, n) {
var o = m._ferr, p = i[o.qual], q = e().lerMedida(o.txt);
if (!q) { h("Não entendi a medida \"" + o.txt + "\". Exemplos: 25 · 25,5 · 25<45 · 2,5m"); return false; }
if (!o.pts.length) { h("Clique o primeiro ponto; a medida vale a partir dele."); return false; }
var r = o.pts[o.pts.length - 1], s = q.v, t = q.v2;
if (q.real) {
var u = this.escalaNoPonto(m, n, r);
if (!u) { h("Não há vista com escala embaixo do ponto: digite a medida em mm do papel."); return false; }
s = e().emPapel(q.v, true, u); if (t != null) t = e().emPapel(t, true, u);
}
var v;
if (p.digitado) v = p.digitado({ v: s, v2: t, ang: q.ang }, r);
else {
var w = q.ang;
if (w == null) { var x = o.hover || [r[0] + 1, r[1]]; if (this.ortoLigado) x = e().orto(r, x); w = e().dist(r, x) < 0.01 ? 0 : e().angulo(r, x); }
v = e().polar(r, s, w);
}
o.txt = ""; o.pts.push(v); o.hover = v;
if (p.max && o.pts.length >= p.max) { this.terminar(m, n); return true; }
this.previa(m, n, { p: v });
return true;
},
previa: function (m, n, o) {
var p = m._ferr, q = m._telas[n]; if (!p || !q || !q.papel || !q.P) return;
var r = i[p.qual], s = o && o.p || p.hover; if (!s) return;
var t = q.papel.querySelector(".pv-previa");
if (!t) { t = document.createElementNS("http://www.w3.org/2000/svg", "svg"); t.setAttribute("class", "pv-previa"); t.setAttribute("viewBox", "0 0 " + q.P.w + " " + q.P.h); t.style.cssText = "position:absolute;left:0;top:0;width:" + q.P.w + "mm;height:" + q.P.h + "mm;pointer-events:none;overflow:visible"; q.papel.appendChild(t); }
var u = "", v = 1 / ((q.escalaTela || 1) * b), w = p.pts.concat([s]);
if (p.pts.length) {
var x = this.opcoes(m, n, p), y = p.fase === "pos";
var z = y ? r.bloco(p.pts, x, s) : r.bloco(w.length >= 2 ? w : p.pts, x);
var A = y || w.length >= r.min || z[0] === "polilinha" ? f().criar(z[0], z[1]) : f().criar("polilinha", { pts: w });
if (A) u += f().svg(A, {});
var B = p.pts[p.pts.length - 1];
u += '<line x1="' + B[0] + '" y1="' + B[1] + '" x2="' + s[0] + '" y2="' + s[1] + '" stroke="#1a6cb5" stroke-width="' + v + '" stroke-dasharray="' + 4 * v + " " + 3 * v + '" fill="none"/>';
p.pts.forEach(function (C) { u += '<circle cx="' + C[0] + '" cy="' + C[1] + '" r="' + 2.5 * v + '" fill="#1a6cb5"/>'; });
}
if (o && o.snap) u += '<rect data-pv-snap="' + o.snap + '" x="' + (s[0] - 5 * v) + '" y="' + (s[1] - 5 * v) + '" width="' + 10 * v + '" height="' + 10 * v + '" fill="none" stroke="#0a8a3a" stroke-width="' + 1.6 * v + '"/>';
t.innerHTML = u;
this.medida(m, n, s, o && o.snap);
},
medida: function (m, n, o, p) {
var q = m._ferr, r = m._telas[n]; if (!r || !r.papel) return;
var s = r.papel.querySelector("[data-pv-medida]");
if (!s) { s = document.createElement("div"); s.setAttribute("data-pv-medida", "1"); s.className = "pv-medida"; r.papel.appendChild(s); }
var t = [], u = e(), v = q.pts[q.pts.length - 1];
if (v) {
var w = u.dist(v, o), x = this.escalaNoPonto(m, n, v);
t.push(u.fmt(w, 1) + " mm · " + u.fmt(u.angulo(v, o), 0) + "°");
if (x) t.push(u.fmt(w * x / 1000, 2) + " m (1:" + x + ")");
}
if (p) t.push(u.TIPO_ENCAIXE[p]);
if (q.txt) t.push("digitado: " + q.txt);
s.textContent = t.join(" · "); s.style.display = t.length ? "block" : "none";
var y = 1 / (r.escalaTela || 1);
s.style.left = "calc(" + o[0] + "mm + " + 14 * y + "px)"; s.style.top = "calc(" + o[1] + "mm + " + 14 * y + "px)";
s.style.fontSize = 12 * y + "px"; s.style.padding = 2 * y + "px " + 6 * y + "px"; s.style.borderWidth = y + "px";
},
tecla: function (m, n, o) {
var p = o.key, q = m._ferr && m._ferr.id === n && i[m._ferr.qual] ? m._ferr : null;
if (p === "F8") { this.alternar(m, n, "orto"); return true; }
if (p === "F3") { this.alternar(m, n, "encaixe"); return true; }
if (!q) return false;
if (o.ctrlKey || o.metaKey || o.altKey) return false;
var r = i[q.qual];
if (p === "Escape") { if (q.txt) { q.txt = ""; this.previa(m, n, null); } else this.cancelar(m, n); return true; }
if (p === "Enter") { if (q.txt) this.digitar(m, n); else this.terminar(m, n); return true; }
if (p === "Backspace") {
if (q.txt) q.txt = q.txt.slice(0, -1); else if (q.pts.length) q.pts.pop();
if (!q.pts.length) this.limpar(m, n); else this.previa(m, n, null);
return true;
}
if ((p === "c" || p === "C") && !q.txt && r.fecha) { if (q.pts.length >= 3) this.terminar(m, n, true); else h("Para fechar são precisos 3 pontos."); return true; }
if (p.length === 1 && /[0-9.,;<mc\- ]/i.test(p)) { q.txt += p; this.previa(m, n, null); if (!q.pts.length) g("Medida digitada: " + q.txt + " (clique o 1º ponto antes do Enter)."); return true; }
return p.length === 1;
},
alternar: function (m, n, o) {
if (o === "orto") { this.ortoLigado = !this.ortoLigado; g(this.ortoLigado ? "Orto LIGADO: só na horizontal e na vertical (Shift inverte)." : "Orto desligado."); }
else { this.encaixeLigado = !this.encaixeLigado; g(this.encaixeLigado ? "Encaixe LIGADO: pontas, meios, centros, interseções e bordas." : "Encaixe desligado: o ponto fica onde clicar."); }
m._pintarBarra(n);
},
botoesBarra: function (m) {
var n = !!i[m];
return '<button type="button" data-pv-acao="formas"' + (n ? ' class="on"' : "") + ' title="Polilinha, arco, elipse, polígono, seta e hachura">&#10022;&#8202;<small>' + (n ? i[m].rotulo : "Formas") + ' &#9662;</small></button>' +
'<button type="button" data-pv-acao="orto"' + (this.ortoLigado ? ' class="on"' : "") + ' title="Orto (F8): trava na horizontal e na vertical; Shift inverte">&#8735;&#8202;<small>Orto</small></button>' +
'<button type="button" data-pv-acao="encaixe"' + (this.encaixeLigado ? ' class="on"' : "") + ' title="Encaixe (F3): ponta, meio, centro, interseção e borda">&#9678;&#8202;<small>Encaixe</small></button>';
},
acaoBarra: function (m, n, o, p) {
if (o === "formas") { this.menuFormas(m, n, p); return true; }
if (o === "orto" || o === "encaixe") { this.alternar(m, n, o); return true; }
return false;
},
menuFormas: function (m, n, o) {
var p = m._telas[n], q = this; if (!p) return null;
m._fecharMenu();
var r = document.createElement("div"); r.className = "pv-menu"; r.setAttribute("data-pv-menu", "formas");
r.innerHTML = Object.keys(i).filter(function (u) { return !i[u].fora; }).map(function (u) { return '<button type="button" data-pv-forma-ferr="' + u + '">' + i[u].rotulo + "</button>"; }).join("") +
(a.FolhaQuadroUI ? [["nova", "Tabela nova ou do Excel…"], ["tubo", "Quantitativo de tubos"], ["conexao_tubo", "Quantitativo de conexões"], ["acessorio_tubo", "Quantitativo de acessórios"], ["modelo", "Outra tabela do modelo…"]].map(function (u) { return '<button type="button" data-pv-tabela-cmd="' + u[0] + '">' + u[1] + "</button>"; }).join("") : "") +
(a.FolhaBiblioteca ? '<button type="button" data-pv-tabela-cmd="biblioteca">Biblioteca de detalhes e símbolos…</button><button type="button" data-pv-tabela-cmd="salvar-bloco">Salvar seleção como bloco…</button>' : "") +
(a.FolhaExtras ? '<button type="button" data-pv-tabela-cmd="legenda">Legenda na folha…</button><button type="button" data-pv-tabela-cmd="notas">Notas gerais…</button><button type="button" data-pv-tabela-cmd="png">Exportar a folha em PNG…</button>' : "");
var s = p.el.getBoundingClientRect(), t = o ? o.getBoundingClientRect() : s;
r.style.left = (t.left - s.left + p.el.scrollLeft) + "px"; r.style.top = (t.bottom - s.top + p.el.scrollTop + 2) + "px";
p.el.appendChild(r); m._menu = r;
r.addEventListener("click", function (u) {
var v = u.target.closest("[data-pv-tabela-cmd]"); if (v) { m._fecharMenu(); q.tabela(m, n, v.getAttribute("data-pv-tabela-cmd")); return; }
var w = u.target.closest("[data-pv-forma-ferr]"); if (!w) return; var x = w.getAttribute("data-pv-forma-ferr"); m._fecharMenu(); q.armar(m, n, x); });
return r;
},
tabela: function (m, n, o) {
var p = a.FolhaQuadroUI, q = a.FolhaBiblioteca; if (!p) return false;
this.cancelar(m);
if (a.FolhaExtras && (o === "legenda" || o === "notas" || o === "png")) return a.FolhaExtras.UI.comando(m, n, o);
if (o === "biblioteca") return !!q && q.UI.abrir(m, n);
if (o === "salvar-bloco") return !!q && q.UI.salvarSelecao(m, n);
if (o === "nova") return p.nova(m, n);
if (o === "modelo") return p.escolher(m, n);
return p.doModelo(m, n, { tipo: "cat", cat: o });
},
vertices: function (m) {
if (!m || m.tipo !== "desenho" || m.fixa) return [];
if (m.pts) { var n = m.pts.map(function (q) { return [m.x + q[0], m.y + q[1]]; }); if (m.pos) n.push([m.x + m.pos[0], m.y + m.pos[1]]); return n; }
var o = m.x + m.w / 2, p = m.y + m.h / 2;
if (m.forma === "elipse") return [e().polar([o, p], m.rx, m.ang || 0), e().polar([o, p], m.ry, (m.ang || 0) + 90)];
if (m.forma === "poligono") return [e().polar([o, p], m.r, m.ang || 0)];
return [];
},
moverVertice: function (m, n, o) {
var p = d(m);
if (p.pts) { var q = this.vertices(p); q[n] = o; p.x = 0; p.y = 0; if (m.pos) { p.pos = q.pop(); if (p.modo === "alinhada") p.dir = e().angulo(q[0], q[q.length - 1]); } p.pts = q; }
else {
var r = [p.x + p.w / 2, p.y + p.h / 2], s = e().dist(r, o); if (s < 0.5) return null;
p.cx = r[0]; p.cy = r[1];
if (p.forma === "elipse") { if (n === 0) { p.rx = s; p.ang = e().angulo(r, o); } else p.ry = s; }
else if (p.forma === "poligono") { p.r = s; p.ang = e().angulo(r, o); }
else return null;
}
return f().normalizar(p);
},
alcas: function (m, n, o) {
var p = m._telas[n], q = m.achar(n), r = q && q.folha.blocos[o]; if (!p || !p.papel || !r || p.ativa) return;
var s = this.vertices(r); if (!s.length || s.length > 200) return;
var t = 1 / (p.escalaTela || 1), u = 9 * t;
s.forEach(function (v, w) {
var x = document.createElement("div"); x.setAttribute("data-pv-alca", "vert"); x.setAttribute("data-pv-v", String(w)); x.className = "pv-vert";
x.style.left = "calc(" + v[0] + "mm - " + u / 2 + "px)"; x.style.top = "calc(" + v[1] + "mm - " + u / 2 + "px)"; x.style.width = x.style.height = u + "px"; x.style.borderWidth = 1.5 * t + "px";
x.title = "Arraste para mover este ponto"; p.papel.appendChild(x);
});
},
aplicarVertice: function (m, n, o, p, q) {
var r = m.achar(n), s = r && r.folha.blocos[o]; if (!s) return false;
var t = this.moverVertice(s, p, q); if (!t) { h("Esse ponto deixaria a forma sem tamanho."); return false; }
var u = d(r.folha); u.blocos[o] = t;
m.gravarFolha(r, u); m.pintar(n); m._pintarProps(); return true;
},
propsForma: function (m) {
var n = [], o = e(), p = function (q) { return q.map(function (r) { return { id: String(r), rotulo: String(r).replace(".", ",") }; }); };
if (m.forma === "quadro" && a.FolhaQuadroUI) return a.FolhaQuadroUI.params(l.u, l.uid, l.uix, m);
if (m.forma === "detalhe") return [{ id: "d:nome", rotulo: "Item", leitura: true, valor: m.nome || "Bloco" }, { id: "d:k", rotulo: "Tamanho (1 = o das pranchas)", tipo: "texto", valor: String(m.k).replace(".", ",") }];
if (m.forma === "cota") {
n.push({ id: "d:escala", rotulo: "Escala 1: (0 = mm de papel)", tipo: "texto", valor: String(m.escala || 0) });
n.push({ id: "d:un", rotulo: "Unidade", tipo: "lista", valor: m.un, opcoes: [{ id: "m", rotulo: "metros" }, { id: "cm", rotulo: "centímetros" }, { id: "mm", rotulo: "milímetros" }] });
n.push({ id: "d:casas", rotulo: "Casas decimais", tipo: "lista", valor: String(m.casas != null ? m.casas : m.escala > 0 ? (m.un === "m" ? 2 : 0) : 1), opcoes: p([0, 1, 2, 3]) });
n.push({ id: "d:alt", rotulo: "Altura do número (mm)", tipo: "texto", valor: o.fmt(m.alt, 1) });
n.push({ id: "d:ponta", rotulo: "Ponta", tipo: "lista", valor: m.ponta, opcoes: [{ id: "traco", rotulo: "Traço a 45°" }, { id: "seta", rotulo: "Seta" }] });
n.push({ id: "d:prefixo", rotulo: "Antes do número", tipo: "texto", valor: m.prefixo || "" });
n.push({ id: "d:sufixo", rotulo: "Depois do número", tipo: "texto", valor: m.sufixo || "" });
n.push({ id: "d:texto", rotulo: "Texto no lugar (<> = número)", tipo: "texto", valor: m.texto || "" });
}
if (m.forma === "chamada") {
n.push({ id: "d:editar", rotulo: "Texto", tipo: "botao", rotuloBotao: (m.linhas || []).join(" / ").slice(0, 26) + " — editar…", fn: function () { l.editarTextoChamada(l.u, l.uid, l.uix); } });
n.push({ id: "d:alt", rotulo: "Altura da letra (mm)", tipo: "texto", valor: o.fmt(m.alt, 1) });
n.push({ id: "d:negrito", rotulo: "Negrito", tipo: "sim-nao", valor: !!m.negrito });
n.push({ id: "d:italico", rotulo: "Itálico", tipo: "sim-nao", valor: !!m.italico });
n.push({ id: "d:ponta", rotulo: "Ponta", tipo: "lista", valor: m.ponta, opcoes: [{ id: "seta", rotulo: "Seta" }, { id: "ponto", rotulo: "Ponto" }, { id: "nada", rotulo: "Sem ponta" }] });
n.push({ id: "d:cab", rotulo: "Tamanho da ponta (mm)", tipo: "texto", valor: o.fmt(m.cab, 1) });
n.push({ id: "d:maisseta", rotulo: "Setas: " + ((m.pts || []).length - 2), tipo: "botao", rotuloBotao: "Acrescentar seta", fn: function () { l.armarSetaExtra(l.u, l.uid, l.uix); } });
if ((m.pts || []).length > 3) n.push({ id: "d:menosseta", rotulo: "", tipo: "botao", rotuloBotao: "Tirar a última seta", fn: function () { l.mudarBloco(l.u, l.uid, l.uix, function (q) { q.pts = q.pts.slice(0, -1); }); } });
}
if (m.forma === "polilinha") n.push({ id: "d:fechada", rotulo: "Fechada", tipo: "sim-nao", valor: !!m.fechada });
if (m.forma === "seta") { n.push({ id: "d:cab", rotulo: "Tamanho da ponta (mm)", tipo: "texto", valor: o.fmt(m.cab, 1) }); n.push({ id: "d:ambas", rotulo: "Ponta nos dois lados", tipo: "sim-nao", valor: !!m.ambas }); }
if (m.forma === "elipse") { n.push({ id: "d:rx", rotulo: "Raio horizontal (mm)", tipo: "texto", valor: o.fmt(m.rx, 2) }); n.push({ id: "d:ry", rotulo: "Raio vertical (mm)", tipo: "texto", valor: o.fmt(m.ry, 2) }); n.push({ id: "d:ang", rotulo: "Giro (graus)", tipo: "texto", valor: o.fmt(m.ang || 0, 1) }); }
if (m.forma === "poligono") { n.push({ id: "d:lados", rotulo: "Lados", tipo: "texto", valor: String(m.lados) }); n.push({ id: "d:r", rotulo: "Raio (mm)", tipo: "texto", valor: o.fmt(m.r, 2) }); n.push({ id: "d:ang", rotulo: "Giro (graus)", tipo: "texto", valor: o.fmt(m.ang || 0, 1) }); }
if (m.forma === "hachura") {
n.push({ id: "d:padrao", rotulo: "Padrão", tipo: "lista", valor: m.padrao, opcoes: Object.keys(o.PADROES).map(function (q) { return { id: q, rotulo: q }; }) });
n.push({ id: "d:fator", rotulo: "Espaçamento (×)", tipo: "lista", valor: String(m.fator), opcoes: p([0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8]) });
n.push({ id: "d:angulo", rotulo: "Giro do padrão (graus)", tipo: "texto", valor: o.fmt(m.angulo, 1) });
n.push({ id: "d:borda", rotulo: "Contorno", tipo: "sim-nao", valor: !!m.borda });
}
return n;
},
mudarForma: function (m, n, o) {
var p = String(n).slice(2), q = function (v) { return parseFloat(String(v).replace(",", ".")); };
if (m.forma === "quadro" && a.FolhaQuadroUI) return a.FolhaQuadroUI.mudar(l.u, l.uid, l.uix, m, n, o);
if (m.forma === "detalhe") { var r = q(o); if (p !== "k") return false; if (!(r >= 0.3 && r <= 5)) { h("Tamanho de 0,3 a 5."); return null; } m.k = r; return true; }
if (m.forma === "cota" || m.forma === "chamada") {
if (p === "negrito" || p === "italico") { m[p] = !!o && o !== "false"; return true; }
if (p === "un" || p === "ponta") { m[p] = String(o); if (p === "un") delete m.casas; return true; }
if (p === "prefixo" || p === "sufixo" || p === "texto") { m[p] = String(o || ""); return true; }
if (p === "escala" || p === "casas" || p === "alt" || p === "cab") {
var s = q(o); if (!isFinite(s) || s < 0 || ((p === "alt" || p === "cab") && s < 0.8)) { h("Valor inválido: digite um número."); return null; }
m[p] = s; return true;
}
}
if (p === "fechada" || p === "ambas" || p === "borda") { m[p] = !!o && o !== "false"; return true; }
if (p === "padrao") { m.padrao = String(o); this.opt.padrao = m.padrao; return true; }
if (/^(cab|rx|ry|ang|r|lados|fator|angulo)$/.test(p) && n.indexOf("d:") === 0) {
if (p === "ang" && m.forma !== "elipse" && m.forma !== "poligono") return false;
var t = q(o), u = p === "ang" || p === "angulo" ? -360 : p === "lados" ? 3 : 0.25;
if (!isFinite(t) || t < u) { h("Valor inválido: digite um número" + (u > 0 ? " a partir de " + String(u).replace(".", ",") : "") + "."); return null; }
if ((m.forma === "elipse" || m.forma === "poligono") && (p === "rx" || p === "ry" || p === "r" || p === "ang")) { m.cx = m.x + m.w / 2; m.cy = m.y + m.h / 2; }
m[p] = t; if (p === "lados") this.opt.lados = Math.round(t);
return true;
}
return false;
},
teclasFn: function (m) {
var n = this; if (this._fn || !a.addEventListener) return; this._fn = true;
a.addEventListener("keydown", function (o) {
if ((o.key !== "F3" && o.key !== "F8") || o.ctrlKey || o.altKey || o.metaKey) return;
var p = m.G && m.G(), q = p && p._bimVxEst && p._bimVxEst(), r = q && q.ativa, s = r && m._telas[r];
if (!s || !s.el || !s.el.offsetWidth || !m.ehFolha(r)) return;
o.preventDefault(); o.stopImmediatePropagation();
n.alternar(m, r, o.key === "F8" ? "orto" : "encaixe");
}, true);
},
ligar: function (m, n, o) {
var p = this, q = null;
this.teclasFn(m);
function r() { return m._ferr && m._ferr.id === o && i[m._ferr.qual]; }
function s(u) { return u.target && u.target.closest && (u.target.closest(".pv-barra") || u.target.closest(".pv-menu") || u.target.closest(".pv-edit")); }
function t(u) { u.preventDefault(); u.stopImmediatePropagation(); }
n.addEventListener("pointerdown", function (u) {
if (u.button !== 0 || m._editor || s(u)) return;
if (r()) { t(u); m._fecharMenu(); try { n.focus({ preventScroll: true }); } catch (w) {} p.clique(m, o, u); return; }
var v = u.target && u.target.closest ? u.target.closest('[data-pv-alca="vert"]') : null;
if (v && m._sel && m._sel.id === o) {
t(u);
q = { ix: m._sel.ix, k: +v.getAttribute("data-pv-v"), el: v, al: p.alvos(m, o, m._sel.ix), p: null };
try { n.setPointerCapture(u.pointerId); } catch (w) {}
}
}, true);
n.addEventListener("pointermove", function (u) {
if (q) {
var v = m.achar(o), w = v && v.folha.blocos[q.ix]; if (!w) return;
var x = p.vertices(w), y = x.length > 1 ? x[q.k ? q.k - 1 : 1] : null;
var z = p.ponto(m, o, u, w.pts ? y : null, q.al); if (!z) return;
q.p = z.p;
var A = p.moverVertice(w, q.k, z.p), B = m._telas[o];
if (A && B && B.papel) {
var C = B.papel.querySelector(".pv-previa");
if (!C) { C = document.createElementNS("http://www.w3.org/2000/svg", "svg"); C.setAttribute("class", "pv-previa"); C.setAttribute("viewBox", "0 0 " + B.P.w + " " + B.P.h); C.style.cssText = "position:absolute;left:0;top:0;width:" + B.P.w + "mm;height:" + B.P.h + "mm;pointer-events:none;overflow:visible"; B.papel.appendChild(C); }
C.innerHTML = f().svg(A, {});
}
u.stopImmediatePropagation(); return;
}
if (!r()) return;
var D = m._ferr, E = D.pts.length ? D.pts[D.pts.length - 1] : null, F = p.alvos(m, o);
D.pts.forEach(function (H) { F.pts.push({ p: H, t: "ponta" }); });
var G = p.ponto(m, o, u, E, F); if (!G) return;
D.hover = G.p; p.previa(m, o, G);
}, true);
n.addEventListener("pointerup", function (u) {
if (!q) return;
var v = q; q = null; u.stopImmediatePropagation();
m._tirarPrevia(o);
if (v.p) p.aplicarVertice(m, o, v.ix, v.k, v.p);
}, true);
n.addEventListener("contextmenu", function (u) {
if (!r() || s(u)) return;
t(u);
var v = i[m._ferr.qual];
if (m._ferr.pts.length >= v.min) p.terminar(m, o); else p.cancelar(m, o);
}, true);
n.addEventListener("dblclick", function (u) { if (r()) u.stopImmediatePropagation(); }, true);
n.addEventListener("keydown", function (u) {
var v = u.target; if (v && (v.tagName === "INPUT" || v.tagName === "TEXTAREA" || v.isContentEditable)) return;
if (p.tecla(m, o, u)) t(u);
}, true);
}
};
a.FolhaFerramentas = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
