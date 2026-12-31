/*RA:56ee7563a0216c6258d8171f29938a00:b4ee8bce8cef1f8b074e047c2c4a9811*/
(function (a) {
"use strict";
var b = "http://www.w3.org/2000/svg";
var c = 9, d = 4, e = 5;
function f(p) { return a[p] || null; }
function g(p) { return Array.isArray(p) ? p : []; }
function h(p) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(p); } catch (q) {} }
function i(p, q) { try { if (a.UI && a.UI.toast) a.UI.toast(p, q || "info"); } catch (r) {} }
function j(p) { return String(Math.round(p * 100) / 100).replace(".", ","); }
function k() { var p = f("BIM"), q = p && p.editarEstado ? p.editarEstado() : null; return q ? q.estado : null; }
function l(p, q, r) { return a.BIM.familiaAvaliar(p, q, r); }
function m() { try { return a.BIM.editarOps() || []; } catch (p) { return []; } }
function n() { var p = k(); return g(p && p.instalacoes && p.instalacoes.trechos); }
var o = {
VERSAO: 1, a: null, _sobre: null, _pux: null, _arrT: 0, _el: null, _raf: null, _calc: null,
ferramenta: function () {
var p = f("BimInstUI"); if (p && p._previaHidro && !p._previaHidro()) return null;
var q = f("BIM"), r = null; try { r = q && q.precisao ? q.precisao() : null; } catch (u) { r = null; }
var s = r && r.ferramenta ? r.ferramenta() : null;
if (s !== "aparar" && s !== "aparar-varios") return null;
var t = null; try { t = r.estado ? r.estado() : null; } catch (u) {}
if (!o.a && t && (t.passo === "pecaB" || t.passo === "alvoV")) return null;
return s;
},
engajado: function () { return !!o.a; },
arrastou: function () { return Date.now() - o._arrT < 300; },
_vista: function () { return typeof document === "undefined" ? null : document.querySelector('.bim-tela[data-ativa="1"]'); },
_filtro: function () {
var p = o._vista(), q = p ? p.getAttribute("data-vista") : "3d", r = f("Bim2D"), s = q && q !== "3d" && r && r.def ? r.def(q) : null, t = f("BimInstCon");
if (!s) {
var u = {}; try { g(a.BIM.uidsNaVista3d()).forEach(function (x) { u[String(x).replace(/^edit:/, "")] = 1; }); } catch (x) { return null; }
return function (x) { return !!u[x.id]; };
}
if (s.tipo === "planta") {
if (!s.nivel) return null;
var v = +s.nivel.y - 0.8, w = Infinity; try { r.niveis().forEach(function (x) { if (+x.y > +s.nivel.y + 0.5 && +x.y < w) w = +x.y; }); } catch (x) {}
return function (x) { return Math.max(x.p1.y, x.p2.y) >= v && Math.min(x.p1.y, x.p2.y) <= w; };
}
return function (x) { if (!t || !t.profundidade) return true; return [x.p1, x.p2].some(function (y) { return t.naFaixa(s, t.profundidade(s, y), 0); }); };
},
_sob: function (p, q) {
var r = o._vista(), s = r ? r.getAttribute("data-vista") : "3d", t = f("Bim2D"), u = f("BimSelecao"), v = f("BIM");
try {
if (s && s !== "3d") return u && u.candidatosEm && t && t._ptSvg ? g(u.candidatosEm(s, t._ptSvg(s, { clientX: p, clientY: q }))).map(o._semEdit) : null;
if (!v || !v.pegarEm) return null;
var w = v.pegarEm(p, q, null); return w ? [String(w.id)] : [];
} catch (x) { return null; }
},
_semEdit: function (p) { return String(p).replace(/^edit:/, ""); },
_solido: function (p) { var q = k(), r = {}; if (!q || !p) return null; g(q.paredes).concat(g(q.caixas)).forEach(function (s) { r[String(s.id)] = 1; }); return p.filter(function (s) { return r[s]; })[0] || null; },
pegarClique: function (p, q) {
var r = o.pegar(p, q, null); if (!r) return null;
var s = f("BimInstCon"), t = s && s._projetor ? s._projetor() : null, u = t ? t(r.p) : null, v = o._vista() ? o._vista().getAttribute("data-vista") : "3d";
if (v && v !== "3d" && u) { var w = o._sob(u.x, u.y); if (w && w.indexOf(String(r.id)) < 0) return null; }
if (r.d > d && o._solido(o._sob(p, q))) return null;
return r;
},
pegar: function (p, q, r) {
var s = f("BimInstCon"), t = s && s._projetor ? s._projetor() : null; if (!t) return null;
var u = Date.now(); if (!o._fil || u - o._filT > 700) { o._fil = o._filtro(); o._filT = u; }
var v = null;
n().forEach(function (w) {
if (w.id === r || /^(eletrica|ar|frigorigeno|bandeja)$/.test(w.sistema) || (o._fil && !o._fil(w))) return;
var x = t(w.p1), y = t(w.p2); if (!x || !y) return;
var z = y.x - x.x, A = y.y - x.y, B = z * z + A * A, C = B > 1 ? Math.max(0, Math.min(1, ((p - x.x) * z + (q - x.y) * A) / B)) : 0;
var D = x.x + C * z - p, E = x.y + C * A - q, F = Math.sqrt(D * D + E * E) - (B <= 1 ? 2 : 0);
if (F <= c && (!v || F < v.d)) v = { id: w.id, d: F, p: { x: w.p1.x + (w.p2.x - w.p1.x) * C, y: w.p1.y + (w.p2.y - w.p1.y) * C, z: w.p1.z + (w.p2.z - w.p1.z) * C } };
});
return v;
},
_par: function (p, q) {
var r = m(), s = p + "|" + o.a.id + "|" + q.id + "|" + r.length + "|" + (p === "aparar" ? "" : Math.round(q.p.x * 10) + "," + Math.round(q.p.y * 10) + "," + Math.round(q.p.z * 10));
if (o._calc && o._calc.k === s) return o._calc.r;
var t = f("HidCanto"), u;
try {
u = p === "aparar" ? t.ligar(k(), o.a.id, q.id, { avaliarFam: l, ops: r }) : t.ligar(k(), q.id, o.a.id, { modo: "estender", cliqueA: q.p, avaliarFam: l, ops: r });
} catch (v) { u = { ok: false, motivo: "A conta falhou (" + (v && v.message ? v.message : v) + ").", ops: [], previa: [] }; }
o._calc = { k: s, r: u }; return u;
},
_gravar: function (p, q) { var r = f("BIM"), s = false; try { s = !!r.editarLote({ op: "lote", id: q + "-" + Date.now().toString(36), origem: "hidcanto", pedido: p.mensagem, ops: p.ops }); } catch (t) { s = false; } o._calc = null; return s; },
_clicar: function (p, q) {
if (!o.a) {
o.a = { id: q.id, p: q.p, f: p };
h(p === "aparar" ? "Aparar para canto: agora clique o 2º tubo. Os dois vão até o ponto de encontro. Esc cancela." : "Aparar/estender: este tubo é a referência e fica parado. Clique cada tubo que vai até ele. Esc termina.");
o._pintar(); return;
}
if (q.id === o.a.id) { o.soltar("Tubo solto. Clique o 1º tubo de novo."); return; }
var r = o._par(p, q);
if (!r.ok) { h(r.motivo); i(r.motivo, "aviso"); return; }
if (!o._gravar(r, "canto")) { h("O editor recusou a ligação: nada foi gravado."); i("O editor recusou a ligação: nada foi gravado.", "erro"); return; }
var s = r.mensagem + (r.avisos.length ? ". Confira: " + r.avisos.join("; ") : "") + ". Ctrl+Z desfaz.";
h(s); if (r.avisos.length || g(r.notas).length) i(s, r.avisos.length ? "aviso" : "info");
o._sobre = null;
if (p === "aparar" || !n().some(function (t) { return t.id === o.a.id; })) o.a = null;
o._pintar();
},
soltar: function (p) { o.a = null; o._sobre = null; o._calc = null; o._pintar(); if (p) h(p); },
puxar: function (p, q) {
var r = n().filter(function (z) { return String(z.id) === String(p.trecho); })[0]; if (!r) return;
var s = Math.pow(r.p1.x - p.x, 2) + Math.pow(r.p1.y - p.y, 2) + Math.pow(r.p1.z - p.z, 2), t = Math.pow(r.p2.x - p.x, 2) + Math.pow(r.p2.y - p.y, 2) + Math.pow(r.p2.z - p.z, 2);
var u = s < t ? "p1" : "p2", v = u === "p1" ? r.p2 : r.p1, w = r[u], x = { x: w.x - v.x, y: w.y - v.y, z: w.z - v.z }, y = Math.sqrt(x.x * x.x + x.y * x.y + x.z * x.z);
o._pux = { id: r.id, k: u, F: v, Q: w, u: { x: x.x / y, y: x.y / y, z: x.z / y }, L: y, comp: y, x0: q.clientX, y0: q.clientY, on: false, dn: r.dn };
},
_compEm: function (p, q, r) {
var s = f("BimInstCon")._projetor(); if (!s) return null;
var t = function (C) { return s({ x: r.F.x + r.u.x * C, y: r.F.y + r.u.y * C, z: r.F.z + r.u.z * C }); };
var u = r.L;
for (var v = 0; v < 6; v++) {
var w = t(u), x = t(u + 0.05); if (!w || !x) return null;
var y = x.x - w.x, z = x.y - w.y, A = y * y + z * z; if (A < 0.04) return null;
var B = ((p - w.x) * y + (q - w.y) * z) / A * 0.05;
u = Math.max(0.05, Math.min(100, u + Math.max(-20, Math.min(20, B)))); if (Math.abs(B) < 0.0005) break;
}
return Math.round(u * 100) / 100;
},
_alinhar: function (p, q, r) {
var s = f("HidGuias"), t = f("BimInstUI"), u = f("BimInst"); if (!s || !t || !t.tolGuia || s.suspenso(r)) return null;
if (!q.refs) { var v = []; try { v = u.conectoresDoEstado(k(), l); } catch (E) {} q.refs = s.referencias(k(), { conectores: v, fora: [q.id] }); }
var w = q.u, x = Math.sqrt(w.x * w.x + w.z * w.z), y = { x: q.F.x + w.x * p, y: q.F.y + w.y * p, z: q.F.z + w.z * p }, z = t.tolGuia(y, y.y); if (!(z > 0)) return null;
if (x < 0.2) {
var A = s.cota(y.y, q.refs, z); if (!A) return null;
var B = (A.y - q.F.y) / w.y; return B > 0.05 ? { s: B, y: A.y, guias: [{ a: A.anc, b: { x: y.x, y: A.y, z: y.z }, tipo: "cota", rotulo: A.rotulo }] } : null;
}
var C = s.encaixar({ x: y.x, z: y.z }, q.refs, { tol: z, de: { x: q.F.x, z: q.F.z }, dir: { x: w.x / x, z: w.z / x } }); if (!C) return null;
var D = ((C.p.x - q.F.x) * w.x + (C.p.z - q.F.z) * w.z) / (x * x); return D > 0.05 ? { s: D, y: q.F.y + w.y * D, guias: C.guias } : null;
},
_naVista: function (p) { var q = o._vista(); return !!(q && p.target && q.contains(p.target) && !(p.target.closest && p.target.closest("button,input,select,textarea,a,[role=dialog]"))); },
_mover: function (p) {
if (o._pux) {
var q = o._pux; if (!q.on && Math.hypot(p.clientX - q.x0, p.clientY - q.y0) < e) return;
p.preventDefault(); p.stopPropagation();
q.on = true; var r = o._compEm(p.clientX, p.clientY, q), s = f("HidGuias");
if (r == null) h("O tubo está de topo nesta vista: puxe a ponta em outra vista.");
else {
var t = o._alinhar(r, q, p); if (t) r = t.s;
if (s) { if (t) s.desenhar(t.guias, t.y, function () { return !!(o._pux && o._pux.on); }); else s.limpar(); }
q.comp = r; h("Comprimento: " + j(r) + " m (" + (r >= q.L ? "+" : "−") + j(Math.abs(r - q.L)) + " m)" + (t ? ", alinhado " + t.guias[0].rotulo : "") + ". Solte para gravar, Esc cancela, Alt solta o alinhamento.");
}
o._pintar(); return;
}
var u = o.ferramenta(); if (!u) { if (o.a || o._sobre) o.soltar(); return; }
if (o.a && o.a.f !== u) o.soltar();
o._xy = { x: p.clientX, y: p.clientY };
var v = o._sobre ? o._sobre.id : null; o._sobre = o._naVista(p) ? o.pegarClique(p.clientX, p.clientY) : null;
if (o._sobre && o.a && o._sobre.id !== o.a.id) { var w = o._par(u, o._sobre); if (v !== o._sobre.id) h(w.ok ? "Clique para ligar: " + w.rotulo + (g(w.notas).length ? " (" + w.notas.join("; ") + ")" : "") + (g(w.avisos).length ? ". ATENÇÃO: " + w.avisos.join("; ") : "") : w.motivo); }
if (o._sobre || o.a || v) o._pintar();
},
_apertar: function (p) {
if (p.button !== 0 || o._pux) return;
var q = o.ferramenta(); if (!q || !o._naVista(p)) return;
var r = o.pegarClique(p.clientX, p.clientY);
if (!r) {
if (o.a && o._solido(o._sob(p.clientX, p.clientY))) o.soltar("Tubo solto: agora é a parede."); else if (o.a) h("Clique em cima de um tubo. Esc cancela.");
return;
}
p.preventDefault(); p.stopImmediatePropagation(); o._eng = Date.now(); o._clicar(q, r);
},
_engolir: function (p) {
if (p.type === "pointerup" && o._pux) { o._largar(p); return; }
if (o._eng && Date.now() - o._eng < 1500 && p.button === 0) { p.preventDefault(); p.stopImmediatePropagation(); if (p.type === "click") o._eng = 0; }
},
_largar: function (p) {
var q = o._pux; o._pux = null; if (f("HidGuias")) f("HidGuias").limpar(); if (!q.on) { o._pintar(); return; }
p.preventDefault(); p.stopPropagation(); o._arrT = Date.now(); o._pintar();
if (Math.abs(q.comp - q.L) < 0.005) return;
var r = f("HidCanto").esticar(k(), q.id, q.k, q.comp, { avaliarFam: l });
if (!r.ok) { h(r.motivo); i(r.motivo, "aviso"); return; }
if (o._gravar(r, "puxar")) { h(r.mensagem + ". Ctrl+Z desfaz."); try { f("BimInstCon").atualizar(); } catch (s) {} } else h("O editor recusou: nada foi gravado.");
},
_tecla: function (p) {
if ((p.key === " " || p.code === "Space") && o.a && o._sobre && o._sobre.id !== o.a.id && !p.ctrlKey && !p.altKey && !p.metaKey) {
var q = f("HidSugestao"), r = o.ferramenta(); if (!r || (q && !q.enterLivre(p, document, true))) return;
p.preventDefault(); p.stopImmediatePropagation(); if (!p.repeat) o._clicar(r, o._sobre); return;
}
if (p.key !== "Escape" && p.keyCode !== 27) return;
if (o._pux) { o._pux = null; if (f("HidGuias")) f("HidGuias").limpar(); o._arrT = Date.now(); p.stopImmediatePropagation(); o._pintar(); h("Cancelado: o tubo ficou como estava."); return; }
if (o.a) { p.stopImmediatePropagation(); o.soltar("1º tubo solto. Clique outro, ou Esc de novo para sair da ferramenta."); }
},
_pintar: function () {
if (typeof document === "undefined") return;
if (!o._el) { o._el = document.createElementNS(b, "svg"); o._el.setAttribute("class", "hid-canto"); o._el.setAttribute("aria-hidden", "true"); o._el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:39;pointer-events:none;display:none"; document.body.appendChild(o._el); }
var p = !!(o.a || o._sobre || (o._pux && o._pux.on));
o._el.style.display = p ? "" : "none";
if (!(o._pux && o._pux.on) && o._bta) { o._bta = false; var q = f("BimTuboArraste"); if (q) q.limpar(); }
if (!p) { while (o._el.firstChild) o._el.removeChild(o._el.firstChild); if (o._raf) { cancelAnimationFrame(o._raf); o._raf = null; } o._sig = null; return; }
o._quadro();
if (!o._raf) o._raf = requestAnimationFrame(function r() { o._raf = null; if (!(o.a || o._sobre || (o._pux && o._pux.on))) return; if (o.a && !o.ferramenta()) { o.soltar(); return; } o._quadro(); o._raf = requestAnimationFrame(r); });
},
_quadro: function () {
var p = f("BimInstCon"), q = p ? p._projetor() : null, r = [], s = {}; if (!q) return;
n().forEach(function (O) { s[O.id] = O; });
function t(O, P, Q) { var R = q(O), S = q(P); if (R && S) r.push([Q, R.x, R.y, S.x, S.y]); }
function u(O, P) { var Q = s[O]; if (Q) t(Q.p1, Q.p2, P); }
if (o._pux) {
var v = o._pux, w = { x: v.F.x + v.u.x * v.comp, y: v.F.y + v.u.y * v.comp, z: v.F.z + v.u.z * v.comp }, x = j(v.comp) + " m";
var y = f("BimTuboArraste"), z = s[v.id];
if (y && z) {
var A = y.quadro(k(), [{ op: "trecho", id: z.id, sistema: z.sistema, dn: z.dn, material: z.material, p1: v.k === "p1" ? w : z.p1, p2: v.k === "p2" ? w : z.p2 }]);
if (A.tubos[0]) x = y.medida(A.tubos[0]);
var B = JSON.stringify([A.tubos.map(function (O) { return [q(O.p1), q(O.p2)]; })]); if (B !== o._sigT || !o._bta) { o._sigT = B; y.desenhar(A, {}); o._bta = true; }
if (v.comp < v.L) t(w, v.Q, "sai");
} else { t(v.F, v.comp < v.L ? w : v.Q, "sel"); t(v.Q, w, v.comp < v.L ? "sai" : "prev"); }
var C = q(w); if (C) r.push(["txt", C.x + 14, C.y - 10, x]);
} else {
if (o.a) u(o.a.id, "sel");
var D = o.a && !o._sobre && o._xy ? s[o.a.id] : null;
if (D) {
var E = { x: D.p2.x - D.p1.x, y: D.p2.y - D.p1.y, z: D.p2.z - D.p1.z }, F = Math.sqrt(E.x * E.x + E.y * E.y + E.z * E.z), G = { x: E.x / F, y: E.y / F, z: E.z / F }, H = { x: -G.x, y: -G.y, z: -G.z };
[[D.p1, D.p2, G], [D.p2, D.p1, H]].forEach(function (O) {
var P = o._compEm(o._xy.x, o._xy.y, { F: O[0], u: O[2], L: F });
if (P != null && P > F + 0.02 && P < 60) t(O[1], { x: O[0].x + O[2].x * P, y: O[0].y + O[2].y * P, z: O[0].z + O[2].z * P }, "prev");
});
}
if (o._sobre && (!o.a || o._sobre.id !== o.a.id)) u(o._sobre.id, "sobre");
if (o.a && o._sobre && o._sobre.id !== o.a.id) {
var I = o._par(o.a.f, o._sobre);
if (I.ok) {
I.previa.forEach(function (O) { t(O.a, O.b, "prev"); });
var J = q(I.ponto); if (J) { r.push(["no", J.x, J.y]); r.push(["txt", J.x + 14, J.y - 12, I.rotulo]); if (g(I.avisos).length) r.push(["nao", J.x + 14, J.y + 6, "Confira antes: veja o aviso embaixo"]); }
} else { var K = q(o._sobre.p); if (K) r.push(["nao", K.x + 14, K.y - 12, "Não liga: veja o motivo embaixo"]); }
}
}
var L = JSON.stringify(r, function (O, P) { return typeof P === "number" ? Math.round(P * 2) / 2 : P; }); if (L === o._sig) return; o._sig = L;
while (o._el.firstChild) o._el.removeChild(o._el.firstChild);
var M = { sel: ["#1d6fd8", 5, "", 0.55], sobre: ["#f59e0b", 5, "", 0.55], prev: ["#e11d1d", 2, "9 6", 1], sai: ["#8a8a8a", 2, "3 5", 1] };
function N(O, P, Q) { var R = document.createElementNS(b, O); Object.keys(P).forEach(function (S) { R.setAttribute(S, P[S]); }); if (Q != null) R.textContent = Q; o._el.appendChild(R); return R; }
r.forEach(function (O) {
var P = M[O[0]];
if (P) { var Q = { x1: O[1], y1: O[2], x2: O[3], y2: O[4], stroke: P[0], "stroke-width": P[1], "stroke-opacity": P[3], "stroke-linecap": "round", "data-hc": O[0] }; if (P[2]) Q["stroke-dasharray"] = P[2]; N("line", Q); }
else if (O[0] === "no") N("circle", { cx: O[1], cy: O[2], r: 5, fill: "#fff", stroke: "#e11d1d", "stroke-width": 2, "data-hc": "no" });
else N("text", { x: O[1], y: O[2], fill: O[0] === "nao" ? "#8a5a00" : "#b01414", stroke: "#fff", "stroke-width": 4, "paint-order": "stroke", "font-size": 13, "font-weight": 600, "font-family": "sans-serif", "data-hc": O[0] }, O[3]);
});
},
ligar: function () {
if (o._on || typeof window === "undefined" || !window.addEventListener) return; o._on = true;
window.addEventListener("pointermove", o._mover, true); window.addEventListener("pointerdown", o._apertar, true);
["mousedown", "pointerup", "mouseup", "click", "dblclick"].forEach(function (p) { window.addEventListener(p, o._engolir, true); });
window.addEventListener("pointercancel", function () { if (o._pux) { o._pux = null; if (f("HidGuias")) f("HidGuias").limpar(); o._pintar(); } }, true);
window.addEventListener("keydown", o._tecla, true);
}
};
a.HidCantoUI = o; o.ligar();
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
