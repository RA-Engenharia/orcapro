/*RA:fed00130f4135e6090a04044a4590553:9c828f38707079a18819a5055688937e*/
(function (a) {
"use strict";
var b = [20, 25, 50, 75, 100, 125, 200, 500];
var c = 26, d = 26;
function e() { return typeof document !== "undefined" ? document : null; }
function f(r, s) { if (a.IconesBim && a.IconesBim.get) return a.IconesBim.get(r, s || 14); return a.Icones && a.Icones.solo ? a.Icones.solo(r, s || 14) : ""; }
function g(r) { return String(r == null ? "" : r).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function h() { return a.Gestao || null; }
function i() { return a.BimModeloVista || null; }
function j() { return a.Bim2D || null; }
function k() { return a.BIM || null; }
function l(r) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(r); } catch (s) {} }
function m(r) {
r = Math.max(1, Math.floor(+r || 1));
var s = Math.ceil(Math.sqrt(r)), t = [], u, v = [];
for (u = 0; u < s; u++) t.push(0);
for (u = 0; u < r; u++) t[u % s]++;
for (u = 0; u < r; u++) {
var w = u % s, x = Math.floor(u / s), y = t[w];
v.push({ x: w / s, y: x / y, w: 1 / s, h: 1 / y });
}
return v;
}
function n(r) {
var s = String(r == null ? "" : r).replace(/\s+/g, "").replace(",", "."), t = /^(?:1[:\/])?(\d+(?:\.\d+)?)$/.exec(s);
if (!t) return null;
var u = Math.round(+t[1]);
return u >= 1 && u <= 10000 ? u : null;
}
function o(r) {
var s = b.slice(), t = Math.round(+r || 0);
if (t >= 1 && s.indexOf(t) < 0) { s.push(t); s.sort(function (u, v) { return u - v; }); }
return s;
}
function p(r) {
return { "3d": "cubo", planta: "planta", forro: "forro", estrutural: "projetoEstrutural", corte: "corte", elevacao: "elevacoes", desenho: "editar",
chamada: "alvo", folha: "prancha", render: "camera", tabela: "tabela", delim: "revestimento" }[r] || "planta";
}
var q = {
ESCALAS: b, CAB: c, PE: d,
distribuir: m, lerEscala: n, listaEscalas: o, iconeDe: p,
tipoDe: function (r) {
if (r === "3d") return "3d";
var s = h(), t = s && s._bimVxAchar ? s._bimVxAchar(r) : null;
if (t && (t.tipo === "folha" || t.tipo === "render" || t.tipo === "delim")) return t.tipo;
if (t && t.tipo === "2d") {
var u = this._obj(r); if (u && u.tipo) return u.tipo;
var v = null; try { v = j().def(r); } catch (w) {}
return v ? (v.tipo === "corte" ? "corte" : v.tipo === "planta" ? "planta" : "tabela") : "tabela";
}
return "3d";
},
_obj: function (r) { try { var s = j().def(r); return s ? i().vistaObj(r, s) : null; } catch (t) { return null; } },
ler: function (r) {
var s = this.tipoDe(r), t = { id: r, tipo: s, escala: null, rotulo: "", trav: "", ef: null, orto: false };
if (s === "3d") {
var u = k(); try { t.orto = r === "3d" ? !!u.ortogonalAtivo() : !!u.vistaOrtoAtivo(r); } catch (w) {}
if (t.orto) { try { t.escala = u.escalaOrto(r) || null; } catch (w) {} }
t.rotulo = t.escala ? "1:" + Math.round(t.escala) : (t.orto ? "Ortogonal" : "Perspectiva");
return t;
}
if (s === "folha") { t.rotulo = "Folha"; return t; }
if (s === "render") { t.rotulo = "Imagem"; return t; }
if (s === "delim") { t.rotulo = "Delimitar"; return t; }
var v = this._obj(r); if (!v) return t;
try { t.ef = i().efetivo(v, i().estado()); } catch (w) { t.ef = null; }
if (!t.ef) return t;
t.escala = +t.ef.escala || null; t.trav = (t.ef.travados || {}).escala || "";
t.rotulo = t.escala ? "1:" + t.escala : "";
return t;
},
mudarEscala: function (r, s) {
var t = n(s); if (!t) return false;
if (this.tipoDe(r) === "3d") {
var u = k(); if (!u || !u.escalaOrto) return false;
if (r === "3d" ? !u.ortogonalAtivo() : !u.vistaOrtoAtivo(r)) this._orto(r, true);
var v = !!u.escalaOrto(r, t);
if (v) l("Escala da vista: 1:" + t + " (ortogonal). Rodar o mouse aproxima e muda a escala.");
this.atualizar(); return v;
}
if (!this._obj(r)) return false;
var w = i().mudar(r, "escala", t);
this._depois(r);
return w !== false;
},
_orto: function (r, s) {
var t = k(); if (!t) return;
try { if (r === "3d") t.ortogonal(s); else t.vistaOrtogonal(r, s); } catch (v) {}
try { var u = h(); if (u && u._bimVxEst().ativa === r && a.BimRibbon) { a.BimRibbon.setAtivo("ortogonal", s); a.BimShell.pintarFita(); } } catch (v) {}
this._depois(r);
},
_depois: function (r) {
try { if (a.BimVistasUI) a.BimVistasUI.atualizar(); } catch (s) {}
try { if (a.BimShell && a.BimShell.repintarVista) a.BimShell.repintarVista(); } catch (s) {}
this.atualizar();
},
_naVista: function (r, s) {
var t = h(); try { if (t && t._bimVxEst().ativa !== r) t._bimVxAtivar(r); } catch (v) {}
var u = null; try { u = s(); } catch (v) {}
this.atualizar(); return u;
},
_menu: function (r, s, t) {
var u = a.BimFita; if (!u || !u._abrirMenu) return null;
var v = u._abrirMenu(r, s, t); if (!v) return null;
var w = r.getBoundingClientRect(), x = v.offsetHeight, y = a.innerHeight || 800;
if (w.bottom + 2 + x > y - 4) v.style.top = Math.max(4, w.top - x - 2) + "px";
return v;
},
menuEscala: function (r, s) {
var t = this, u = this.ler(r), v, w = u.tipo === "3d";
if (u.trav) { l("A escala desta vista é controlada pelo modelo de vista “" + u.trav + "”. Tire o modelo em Propriedades para mudar só aqui."); return null; }
if (!w && !u.escala) return null;
v = [{ tit: w ? "Projeção e escala desta vista" : "Escala desta vista" }];
if (w) {
v.push({ id: "persp", rot: "Perspectiva", check: !u.orto, fn: function () { t._orto(r, false); } });
v.push({ id: "orto", rot: "Ortogonal", check: u.orto, fn: function () { t._orto(r, true); } });
v.push({ sep: true });
}
var x = u.escala ? Math.round(u.escala) : 0;
(w ? b : o(x)).forEach(function (E) {
v.push({ id: "esc:" + E, rot: "1:" + E, check: E === x, fn: function () { t.mudarEscala(r, E); } });
});
var y = e(), z = y.createElement("div"); z.className = "bvq-outra";
var A = y.createElement("label"), B = y.createElement("input"), C = y.createElement("button");
A.textContent = "Outra 1:"; B.type = "text"; B.inputMode = "numeric"; B.setAttribute("data-bvq-outra", "1"); B.setAttribute("aria-label", "Outra escala (o número depois de 1:)");
C.type = "button"; C.textContent = "Usar"; C.setAttribute("data-fx-op", "esc:outra");
function D(E) {
if (E) E.stopPropagation();
var F = n(B.value); if (!F) { B.setAttribute("aria-invalid", "true"); try { B.focus(); } catch (G) {} l("Escreva só o número da escala, por exemplo 30 para 1:30."); return; }
a.BimFita._fecharMenu(); t.mudarEscala(r, F);
}
C.onclick = D;
B.addEventListener("keydown", function (E) { E.stopPropagation(); if (E.key === "Enter") D(E); if (E.key === "Escape") a.BimFita._fecharMenu(); });
A.appendChild(B); z.appendChild(A); z.appendChild(C);
v.push({ sep: true }, { no: z });
return this._menu(s, v, "escala-vista");
},
menuEstilo: function (r, s) {
var t = this, u = this.ler(r);
if (u.tipo === "3d") return this._naVista(r, function () { return a.BimEstilo ? a.BimEstilo.menu(s) : null; });
var v = u.ef ? u.ef.estiloVisual : "";
return this._menu(s, [{ tit: "Estilo visual desta vista" }].concat([["linhasOcultas", "Linhas ocultas"], ["aramado", "Aramado"]].map(function (w) {
return { id: "ev:" + w[0], rot: w[1], check: v === w[0], fn: function () { i().mudar(r, "p6:ev", w[0]); t._depois(r); } };
})), "estilo-vista");
},
menuOcultos: function (r, s) {
var t = this, u = a.BimVistasUI, v = a.BimSelInst; if (!u || !v) return null;
this._naVista(r, function () {});
var w = function (x, y, z) { return { id: "oc:" + x, rot: y, fn: function () { t._naVista(r, z); } }; };
return this._menu(s, [{ tit: "Ocultar e isolar (temporário)" },
w("ocultar", "Ocultar elemento", function () { u._temp("ocultar", false); }), w("ocultar-cat", "Ocultar categoria", function () { u._temp("ocultar", true); }),
w("isolar", "Isolar elemento", function () { u._temp("isolar", false); }), w("isolar-cat", "Isolar categoria", function () { u._temp("isolar", true); }), { sep: true },
w("revelar", v.revelando && v.revelando() ? "Parar de revelar ocultos" : "Revelar ocultos", function () { v.revelar(); u.atualizar(); }),
w("redefinir", "Redefinir temporário", function () { u._redefinirTemp(); })], "ocultos-vista");
},
_bt: function (r, s, t, u, v) {
var w = e().createElement("button"); w.type = "button"; w.className = "bvq-bt" + (v ? " " + v : ""); w.setAttribute("data-bvq", r);
w.title = t; w.setAttribute("aria-label", t); w.innerHTML = s;
w.onclick = function (x) { x.stopPropagation(); u(w); };
return w;
},
_criar: function (r) {
var s = this, t = e(), u = t.createElement("div"); u.className = "bvq"; u.setAttribute("data-bvq-vista", r);
var v = t.createElement("div"); v.className = "bvq-cab";
var w = t.createElement("span"); w.className = "bvq-ico"; v.appendChild(w);
var x = t.createElement("span"); x.className = "bvq-nome"; v.appendChild(x);
v.appendChild(this._bt("max", f("expandir", 13), "Maximizar esta vista", function () { s.maximizar(r); }));
if (r !== "3d") v.appendChild(this._bt("fechar", f("fechar", 13), "Fechar esta vista", function () { var z = h(); if (z) z._bimVxFechar(r); }));
v.addEventListener("click", function () { var z = h(); if (z && z._bimVxEst().ativa !== r) z._bimVxAtivar(r); });
v.addEventListener("dblclick", function (z) { if (z.target.closest && z.target.closest(".bvq-bt")) return; s.maximizar(r); });
v.addEventListener("contextmenu", function (z) {
var A = a.BimShell; if (!A || !A._menuDoc) return; z.preventDefault();
var B = (A._estado.docs || []).filter(function (C) { return C.id === r; })[0]; if (!B) return;
A._menuDoc(z.clientX, z.clientY, B, function (C, D) { var E = h(); if (E) E._bimVxAcao(C, D); });
});
var y = t.createElement("div"); y.className = "bvq-pe"; y.setAttribute("role", "toolbar"); y.setAttribute("aria-label", "Controles desta vista");
u.appendChild(v); u.appendChild(y);
this._pe(y, r);
return u;
},
_pe: function (r, s) {
var t = this, u = this.tipoDe(s), v = u !== "3d" && u !== "folha" && u !== "render" && u !== "tabela";
r.setAttribute("data-tipo", u);
var w = a.BimFolhaUI;
if (u === "folha") {
var x = e().createElement("span"); x.className = "bvq-fixo"; x.textContent = "Folha"; r.appendChild(x);
if (w && w.pdfVetorial) r.appendChild(this._bt("pdf", f("pdf", 14), "Exportar PDF desta folha", function () { w.pdfVetorial([s]); }));
if (w && w.pdf) r.appendChild(this._bt("plotar", f("imprimir", 14), "Plotar esta folha (janela de impressão)", function () { w.pdf([s]); }));
return;
}
if (u === "render" || u === "tabela" || u === "delim") { var y = e().createElement("span"); y.className = "bvq-fixo"; y.textContent = u === "render" ? "Imagem" : u === "delim" ? "Delimitar revestimento" : "Tabela"; r.appendChild(y); return; }
r.appendChild(this._bt("escala", '<span class="bvq-esc"></span><span class="bvq-seta" aria-hidden="true">▾</span>', "Escala desta vista", function (A) { t.menuEscala(s, A); }, "bvq-escala"));
var z = a.BimInstUI;
if (z && z.menuNivel && z.iconeNivel && z._barraHidro && z._barraHidro()) r.appendChild(this._bt("detalhe", z.iconeNivel("alto", 13), "Nível de detalhe", function (A) { t._naVista(s, function () { z.menuNivel(A); }); }));
r.appendChild(this._bt("estilo", f(v ? "pincel" : "cubo", 14), "Estilo visual", function (A) { t.menuEstilo(s, A); }));
if (v) {
r.appendChild(this._bt("recorte", f("recorte", 14), "Recortar a vista", function () { var A = t.ler(s).ef; if (A) { i().mudar(s, "p6:rec:ativo", !(A.recorte && A.recorte.ativo)); t._depois(s); } }));
r.appendChild(this._bt("recorte-ver", f("caixaSel", 14), "Mostrar a região de recorte", function () { var A = t.ler(s).ef; if (A) { i().mudar(s, "p6:rec:visivel", !(A.recorte && A.recorte.visivel)); t._depois(s); } }));
} else {
r.appendChild(this._bt("sombras", f("sol", 14), "Sombras e sol", function () { t._naVista(s, function () { a.BimShell.executar("sombras"); }); }));
r.appendChild(this._bt("ceu", f("nuvem", 14), "Céu com nuvens atrás do modelo (vale para as vistas 3D)", function () { t._naVista(s, function () { a.BimShell.executar("ceu"); }); }));
r.appendChild(this._bt("caixa", f("caixaCorte", 14), "Caixa de corte desta vista", function () {
t._naVista(s, function () { var A = h(), B = k(), C = s === "3d" ? B.caixaCorteAtiva() : B.vistaCaixaAtiva(s); if (s === "3d") B.caixaCorte(!C); else B.vistaCaixaCorte(s, !C);
try { a.BimRibbon.setAtivo("caixa-corte", s === "3d" ? B.caixaCorteAtiva() : B.vistaCaixaAtiva(s)); a.BimShell.pintarFita(); a.BimShell.repintarVista(); } catch (D) {} return A; });
}));
}
if (a.BimSelInst && a.BimVistasUI) r.appendChild(this._bt("ocultos", f("olhoFechado", 14), "Ocultar, isolar e revelar ocultos", function (A) { t.menuOcultos(s, A); }));
},
maximizar: function (r) {
var s = h(); if (!s) return;
var t = s._bimVxEst(); t.max = t.max ? null : r;
if (t.ativa !== r) s._bimVxAtivar(r); else s._bimVxLayout();
},
montar: function (r, s) {
var t = this, u = [].slice.call(r.querySelectorAll(".bim-tela")), v = u.length, w = !!s.lado && v > 1;
var x = u.map(function (B) { return B.getAttribute("data-vista"); });
if (s.max && (!w || x.indexOf(s.max) < 0)) s.max = null;
if (s.max) s.max = x.indexOf(s.ativa) >= 0 ? s.ativa : s.max;
if (w) r.setAttribute("data-quadros", s.max ? "max" : "1"); else r.removeAttribute("data-quadros");
var y = a.BimShell && a.BimShell._raiz; if (y) { if (w) y.setAttribute("data-rv-quadros", "1"); else y.removeAttribute("data-rv-quadros"); }
[].slice.call(r.querySelectorAll(".bvq")).forEach(function (B) { if (!w || x.indexOf(B.getAttribute("data-bvq-vista")) < 0) r.removeChild(B); });
if (!w) { u.forEach(function (B) { B.removeAttribute("data-fora-max"); }); return null; }
var z = m(s.max ? 1 : v), A = 0;
u.forEach(function (B) {
var C = B.getAttribute("data-vista"), D = !!s.max && C !== s.max, E = D ? null : z[A++];
var F = r.querySelector('.bvq[data-bvq-vista="' + C + '"]');
if (!F) { F = t._criar(C); r.appendChild(F); }
F.setAttribute("data-ativa", C === s.ativa ? "1" : "0");
[B, F].forEach(function (G) {
if (D) { G.setAttribute("data-fora-max", "1"); return; }
G.removeAttribute("data-fora-max");
G.style.setProperty("--vx-x", E.x); G.style.setProperty("--vx-y", E.y); G.style.setProperty("--vx-w", E.w); G.style.setProperty("--vx-h", E.h);
});
});
this.atualizar();
if (!this._tick) this._tick = setInterval(function () { t.atualizar(); }, 600);
return s.max ? [s.max] : x;
},
_firmar: function () {
var r = h(), s = k(), t = r && r._bimVxEst ? r._bimVxEst() : null, u = this; if (!t || !s || !s.escalaOrto) return;
this._e3 = this._e3 || {};
["3d"].concat(t.lista.map(function (v) { return v.tipo ? null : v.id; })).forEach(function (v) {
if (!v) return;
var w = r._bimVxTela(v), x = w ? w.clientHeight : 0, y = x ? s.escalaOrto(v) : null, z = u._e3[v];
if (!x) return;
if (!y) { delete u._e3[v]; return; }
if (z && z.h !== x && Math.abs(z.e * z.h - y * x) < 0.01 * y * x) y = s.escalaOrto(v, z.e) || y;
u._e3[v] = { h: x, e: y };
});
},
atualizar: function () {
this._firmar();
this._barraUnica();
var r = e() ? e().getElementById("bim-grade") : null; if (!r || !r.getAttribute("data-quadros")) return false;
var s = this, t = a.BimShell, u = {}, v = h() ? h()._bimVxEst() : null; if (!v) return false;
(t && t._estado && t._estado.docs || []).forEach(function (y) { u[y.id] = y.nome + (y.fora ? " ↗" : ""); });
function w(y, z, A) { if (y && y.getAttribute(z) !== A) y.setAttribute(z, A); }
function x(y, z, A, B) { var C = y.querySelector('[data-bvq="' + z + '"]'); if (!C) return null; w(C, "aria-pressed", A ? "true" : "false"); if (B) { w(C, "title", B); w(C, "aria-label", B); } return C; }
[].forEach.call(r.querySelectorAll(".bvq"), function (y) {
if (y.getAttribute("data-fora-max")) return;
var z = y.getAttribute("data-bvq-vista"), A = s.ler(z), B = u[z] || z;
var C = y.querySelector(".bvq-pe"); if (C.getAttribute("data-tipo") !== A.tipo) { C.innerHTML = ""; s._pe(C, z); }
var D = y.querySelector(".bvq-nome"); if (D.textContent !== B) D.textContent = B;
w(D, "title", B + (v.max ? " — duplo clique restaura" : " — duplo clique maximiza"));
var E = y.querySelector(".bvq-ico"), F = p(A.tipo); if (E.getAttribute("data-de") !== F) { E.setAttribute("data-de", F); E.innerHTML = f(F, 14); }
var G = y.querySelector('[data-bvq="max"]'), H = v.max ? "Restaurar: voltar às vistas lado a lado" : "Maximizar esta vista";
if (G.title !== H) { G.title = H; G.setAttribute("aria-label", H); G.innerHTML = f(v.max ? "restaurar" : "expandir", 13); }
var I = y.querySelector('[data-bvq="escala"]');
if (I) {
var J = I.querySelector(".bvq-esc"); if (J.textContent !== A.rotulo) J.textContent = A.rotulo;
var K = A.trav ? "Escala 1:" + A.escala + ", controlada pelo modelo de vista “" + A.trav + "”" : A.tipo === "3d" ? (A.orto ? "Vista ortogonal, escala na tela " + A.rotulo + " — clique para mudar" : "Perspectiva (sem escala) — clique para passar a ortogonal com escala") : "Escala desta vista: " + A.rotulo + " — clique para mudar";
w(I, "title", K); w(I, "aria-label", K); w(I, "data-trav", A.trav ? "1" : "0");
}
if (A.ef) {
var L = A.ef.recorte || {}, M = !!(A.ef.travados || {}).recorte;
x(y, "recorte", L.ativo, L.ativo ? "Recorte ligado: clique para mostrar a vista inteira" : "Recortar a vista");
var N = x(y, "recorte-ver", L.visivel, L.ativo ? (L.visivel ? "Esconder a região de recorte" : "Mostrar a região de recorte") : "Mostrar a região de recorte (ligue o recorte primeiro)");
if (N) N.disabled = M || !L.ativo;
var O = y.querySelector('[data-bvq="recorte"]'); if (O) O.disabled = M;
}
if (A.tipo === "3d") {
var P = k(), Q = false, R = false;
try { Q = z === "3d" ? P.caixaCorteAtiva() : P.vistaCaixaAtiva(z); } catch (_) {}
try { R = !!(a.BimRibbon && a.BimRibbon.ativo("sombras")); } catch (_) {}
x(y, "caixa", Q); x(y, "sombras", R);
var S = null; try { S = k() && k().fundoEstado ? k().fundoEstado() : null; } catch (_) {} x(y, "ceu", !!(S && S.ceu));
}
var T = a.BimInstUI, U = y.querySelector('[data-bvq="detalhe"]');
if (U && T) {
var V = "alto"; try { V = (A.tipo === "3d" ? T.nivelDaVista3d(z) : T.nivelDaVista2d(z)) || "alto"; } catch (_) {}
if (U.getAttribute("data-nivel") !== V) { U.setAttribute("data-nivel", V); U.innerHTML = T.iconeNivel(V, 13); var W = { baixo: "Baixo", medio: "Médio", alto: "Alto" }; U.title = "Nível de detalhe: " + (W[V] || V); U.setAttribute("aria-label", U.title); }
}
var X = y.querySelector('[data-bvq="ocultos"]');
if (X) { var Y = a.BimSelInst, Z = null; try { Z = Y.estado(); } catch (_) {} x(y, "ocultos", z === v.ativa && !!(Z && Z.ocultos)); }
});
return true;
},
_barraUnica: function () {
var r = e(), s = r ? r.querySelector(".rv-vistabar") : null, t = this; if (!s) return;
var u = s.querySelector('[data-rv-vb="escala-3d"]'), v = h(), w = v && v._bimVxEst ? v._bimVxEst() : null; if (!w) return;
if (!u) {
var x = s.querySelector(".rv-vb-rot"); if (!x) return;
u = r.createElement("button"); u.type = "button"; u.className = "rv-vb"; u.setAttribute("data-rv-vb", "escala-3d"); u.setAttribute("aria-haspopup", "menu"); u.innerHTML = "<span></span>";
u.onclick = function () { t.menuEscala(h()._bimVxEst().ativa, u); };
x.parentNode.insertBefore(u, x.nextSibling);
}
var y = this.tipoDe(w.ativa) === "3d" ? this.ler(w.ativa) : null, z = !y;
if (u.hidden !== z) u.hidden = z; if (z) return;
var A = u.firstChild, B = y.orto ? "Vista ortogonal, escala na tela " + y.rotulo + " — clique para mudar" : "Perspectiva (sem escala) — clique para passar a ortogonal com escala";
if (A.textContent !== y.rotulo) A.textContent = y.rotulo;
if (u.title !== B) { u.title = B; u.setAttribute("aria-label", B); }
}
};
a.BimVistaCab = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
