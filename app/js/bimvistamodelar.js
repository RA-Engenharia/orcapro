/*RA:de1227461b506e8ba6bb56e5964d0cfc:fc11db34c7150efe0d0876bbac57049b*/
(function (a) {
"use strict";
function b(r) { return typeof r === "number" && isFinite(r); }
function c(r) { return Math.round(r * 1e6) / 1e6; }
function d(r) { return (Math.round(r * 100) / 100).toFixed(2).replace(".", ","); }
function e() { return a.BimVistaPlano || null; }
function f() { return a.BimPlantaModelar || null; }
function g() { return a.BimPrecisao || null; }
function h() { return a.BimBarraOpcoes || null; }
function i() { return a.BIM || null; }
function j() { return a.Bim2D || null; }
function k(r) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(r); } catch (s) {} }
var l = "http://www.w3.org/2000/svg";
var m = { parede: 1, viga: 1, trelica: 1 };
var n = { pilar: 1, familia: 1 };
var o = { laje: 1, furo: 1, forro: 1, escada: 1, rampa: 1, guarda: 1, cobertura: 1, eixo: 1, fundacao: 1 };
var p = { id: null, sub: null, p1: null, b1: null, prof: 0, cur: null, ciclo: {}, avisou: {}, ultEv: null, tMov: 0, geo: null, gk: null, nivelMsg: null };
var q = {
HORIZ: m, UM_CLIQUE: n, RECUSAS: o,
_q: function (r) {
var s = j(), t = e(); if (!s || !t) return null;
var u = s.def ? s.def(r) : null;
return u && u.tipo === "corte" ? t.quadro(u) : null;
},
trata: function (r) { return !!(m[r] || n[r] || o[r]); },
ocupado: function (r, s) {
var t = this._q(r); if (!t || !this.trata(s)) return false;
return e().ferramentaNaVista(s, t.vista).modo === "direto";
},
_niveis: function () {
var r = a.BimArqUI, s = [];
try { if (r && r.ativo && r.ativo() && r.niveis) s = (r.niveis() || []).map(function (u) { return { id: u.id, nome: u.nome, y: +u.elevacao }; }); } catch (u) { s = []; }
if (!s.length) { var t = j(); try { s = (t && t.niveis ? t.niveis() : []).map(function (u) { return { id: u.id, nome: u.nome, y: +u.y }; }); } catch (u) { s = []; } }
return s;
},
_usarNivel: function (r) {
var s = e(), t = a.BimArqUI, u = s.nivelNaCota(this._niveis(), r); if (!u) return null;
try {
if (t && t.ativo && t.ativo() && t.cfg && String((t.cfg() || {}).nivelId) !== String(u.nivel.id)) {
t.cfg().nivelId = u.nivel.id; t.enviar();
if (f() && h() && h().pintar) h().pintar();
}
} catch (v) {}
return u;
},
_geo: function (r, s) {
var t = i(), u = null; try { u = t && t.editarEstado ? t.editarEstado().estado : null; } catch (F) { u = null; }
var v = j(), w = v && v._cache ? v._cache[r] : null, x = w ? w.dados : null, y = this._niveis();
var z = JSON.stringify(y) + "|" + (w && w.vbTotal ? [w.vbTotal.x, w.vbTotal.w].join(",") : "");
if (p.geo && p.gk && p.gk[0] === u && p.gk[1] === x && p.gk[2] === z && p.geo.id === r) return p.geo;
var A = w && w.vbTotal ? w.vbTotal : { x: 0, y: -4, w: s.L, h: 5 };
var B = !!(h() && h().snapLigado && h().snapLigado("eixos"));
var C = e().geometria(s, u || {}, { niveis: y.map(function (F) { return { id: F.id, y: F.y }; }), xr: [A.x, A.x + A.w], yr: [-(A.y + A.h), -A.y], eixos: B });
var D = C.segs.slice(), E = C.pontos.slice();
if (f() && f()._juntarDesenho) f()._juntarDesenho(x, D, E);
p.geo = { id: r, els: C.els, segs: D, pontos: E, circs: [] }; p.gk = [u, x, z];
return p.geo;
},
_ponto: function (r, s, t, u, v) {
var w = g(), x = h(), y = x ? x.cfg(u) : null, z = f()._tol(r, 12);
var A = !!(m[u] && p.p1);
var B = { x: t[0], z: A ? p.p1.b : t[1] };
var C = p.p1 ? { x: p.p1.a, z: p.p1.b } : null, D = [], E = null, F = null;
if (u === "familia" && f()._familiaHospedada()) {
var G = this._montar(B, null, z, false, [], null, v), H = null; try { H = i().editarEstado().estado; } catch (J) { H = null; }
G.hosp = e().paredeNoRaio(v, H || {}, t[0], t[1]); G.vao = G.hosp ? f().vaoEm(G.hosp.parede, G.hosp.ponto, 1 / f()._escala(r)) : null;
return G;
}
if (w && y && y.snap) {
var I = {}; (w.TIPOS || []).forEach(function (J) { I[J] = !y.tipos || y.tipos[J] !== false; }); I.grade = !!y.grade && I.grade;
D = w.snapTodos(B, this._geo(r, v), { tol: z, tipos: I, ref: C, grade: y.grade ? y.passo : 0 });
E = w.escolherCiclo(p.ciclo, D, s && b(s.clientX) ? { x: s.clientX, y: s.clientY } : null, false);
F = E.sn;
}
return this._montar(B, F, z, A, D, E, v);
},
_montar: function (r, s, t, u, v, w, x) {
var y = s ? s.p.x : r.x, z = s ? s.p.z : r.z;
if (u) z = p.p1.b;
var A = null;
if (s && s.id != null && x) {
try { var B = i().editarEstado().estado, C = ((B && B.caixas) || []).filter(function (D) { return D.id === s.id; })[0]; if (C) A = e().profundidadeDaPeca(x, C); } catch (D) { A = null; }
}
return { a: c(y), b: c(z), y: c(-z), raw: r, sn: s, tol: t, lista: v || [], tabIdx: w ? w.idx : 0, tabN: w ? w.n : 0,
dist: p.p1 ? Math.abs(y - p.p1.a) : 0, prof: A };
},
cursorVivo: function () { var r = p.cur; return r ? { id: p.id, x: r.a, y: r.b, ima: !!(r.sn && r.sn.tipo) } : null; },
_recusar: function (r, s, t, u, v) {
var w = e(), x = w.nivelNaCota(this._niveis(), v ? -v[1] : 0), y = x ? x.nivel.nome : null;
var z = (w.NOME && w.NOME[t]) || t;
k(z + " não se desenha nesta vista. " + u.motivo + (y ? " Abra a planta do " + y + "." : " Abra a planta do nível."));
var A = t + "@" + r;
if (p.avisou[A]) return;
p.avisou[A] = true;
var B = j(), C = a.UI;
if (!C || !C.modal || !B) return;
var D = x && B.idPlanta ? B.idPlanta(x.nivel.id) : null;
try {
C.modal(z + " — desenhe na planta",
'<p style="margin:0 0 8px" data-vm="motivo">' + String(u.motivo).replace(/</g, "&lt;") + '</p>' +
'<p class="muted" style="margin:0">' + (y ? 'A planta certa para o ponto que você clicou é a do <b>' + String(y).replace(/</g, "&lt;") + '</b>. A ferramenta continua armada: é só clicar lá.' : 'Abra a planta do nível em que a peça nasce. A ferramenta continua armada.') + '</p>',
[{ texto: "Agora não", classe: "ghost", onClick: function () { C.fecharModal(); } },
{ texto: y ? "Abrir a planta do " + y : "Abrir a planta", classe: "primary", onClick: function () {
C.fecharModal();
try {
if (!D && B.niveis) { var E = B.niveis()[0]; D = E ? B.idPlanta(E.id) : null; }
if (D) B.abrir(D);
} catch (F) {}
} }]);
} catch (E) {}
},
clique: function (r, s, t, u) {
if (u === "alinhar" && a.BimCorteAlinharUI && a.BimCorteAlinharUI.clique) return a.BimCorteAlinharUI.clique(r, s, t);
var v = e(), w = g();
if (!v || !w || !t || !this.trata(u)) return false;
var x = this._q(r); if (!x || x.tipo !== "corte") return false;
var y = v.ferramentaNaVista(u, x.vista);
p.id = r;
if (y.modo === "recusa") { this._recusar(r, x, u, y, t); return true; }
var z = f().api(); if (!z) return false;
if (p.sub !== u) { p.sub = u; p.p1 = null; p.b1 = null; p.ciclo = {}; }
var A = z.traco();
if (!A.p1 && !(A.pts && A.pts.length)) { p.p1 = null; }
var B = this._ponto(r, s, t, u, x);
var C = { shift: !!(s && s.shiftKey), ctrl: !!(s && (s.ctrlKey || s.metaKey)) };
var D = false;
if (u === "familia" && f()._familiaHospedada()) {
var E = B.hosp, F = B.vao, G = F ? F.pose : E && E.ponto;
if (!E) { k("Porta e janela vão numa parede: clique numa parede criada aqui, cortada pelo plano da vista ou vista de frente (a parede do IFC importado não é alterada)."); return true; }
if (F && !F.c.ok) { p.cur = B; this._desenhar(r, x); k(F.c.erro + " Nada foi colocado."); return true; }
D = z.clique({ x: G.x, z: G.z }, { alvoId: E.id, shift: C.shift, ctrl: C.ctrl });
p.ciclo = {}; this._depois(r, x);
return !!D;
}
var H = !A.p1 && !(A.pts && A.pts.length);
var I = B.y;
if (H || n[u]) {
var J = this._usarNivel(I);
if (J && J.nivel && p.nivelMsg !== J.nivel.id + "|" + u) {
p.nivelMsg = J.nivel.id + "|" + u;
k("Nível atual: " + J.nivel.nome + " (+" + d(J.nivel.y) + " m) — pela cota clicada" + (J.abaixo ? ", que está abaixo de todos os níveis" : "") + ".");
}
}
var K = (H || n[u]) ? (B.prof != null ? B.prof : 0) : (p.prof || 0);
if (H) p.prof = K;
var L = v.paraMundo(x, B.a, B.b, { prof: K });
if (m[u] && H) p.b1 = B.b;
var M = { shift: C.shift, ctrl: C.ctrl };
if (u === "viga" && !H && p.b1 != null) M.topo = c(-p.b1);
D = z.clique({ x: L.x, z: L.z }, M);
var N = z.traco();
if (N.p1 && m[u]) { var O = v.daVista(x, { x: N.p1.x, y: 0, z: N.p1.z }); p.p1 = { a: O[0], b: p.b1 != null ? p.b1 : B.b }; }
else { p.p1 = null; if (!N.p1) p.b1 = null; }
p.ciclo = {};
this._depois(r, x);
return !!D;
},
_depois: function (r, s) {
var t = j();
try { if (t && t.atualizar) t.atualizar(r); } catch (v) {}
p.geo = null;
var u = t && t._cache ? t._cache[r] : null;
if (u && u.el) u.el.setAttribute("data-pm-ferr", p.sub || "");
this._desenhar(r, s);
},
mover: function (r, s, t, u) {
if (u === "alinhar" && a.BimCorteAlinharUI && a.BimCorteAlinharUI.mover) return a.BimCorteAlinharUI.mover(r, s, t);
var v = e(); if (!v || !this.trata(u) || !t) return false;
var w = this._q(r); if (!w || w.tipo !== "corte") return false;
var x = j(), y = x && x._cache ? x._cache[r] : null; if (!y || !y.el) return false;
y.el.setAttribute("data-pm-ferr", u);
p.ultEv = { x: s.clientX, y: s.clientY, shift: !!s.shiftKey };
var z = Date.now(); if (z - p.tMov < 25) return true; p.tMov = z;
p.id = r;
if (p.sub !== u) { p.sub = u; p.p1 = null; p.b1 = null; p.ciclo = {}; }
if (v.ferramentaNaVista(u, w.vista).modo === "recusa") { f()._limparCamada(r); return true; }
if (p.p1) { var A = f().api() ? f().api().traco() : null; if (!A || !A.p1) { p.p1 = null; p.b1 = null; } }
p.cur = this._ponto(r, s, t, u, w);
this._desenhar(r, w);
return true;
},
tab: function () {
if (!this.naFrente()) return false;
var r = p.id, s = g(), t = j(), u = r && t && t._cache ? t._cache[r] : null, v = p.ultEv, w = p.cur, x = f() ? f().ferramenta() : null;
if (!u || !u.el || !s || !w || !w.lista || w.lista.length < 2 || !v || !x) return false;
try { var y = document.elementFromPoint(v.x, v.y); if (!y || !u.el.contains(y)) return false; } catch (A) { return false; }
var z = s.escolherCiclo(p.ciclo, w.lista, { x: v.x, y: v.y }, true);
p.cur = this._montar(w.raw, z.sn, w.tol, !!(m[x] && p.p1), w.lista, z, this._q(r));
this._desenhar(r, this._q(r));
return true;
},
aposTab: function (r, s) {
var t = this._q(r), u = p.cur; if (!t || !u || !u.sn) return;
p.cur = this._montar(u.raw, u.sn, u.tol, !!(m[s] && p.p1), u.lista, { idx: u.tabIdx, n: u.tabN }, t);
this._desenhar(r, t);
},
repetir: function () { var r = p.id && p.cur && this.naFrente() ? this._q(p.id) : null; if (!r) return false; this._desenhar(p.id, r); return true; },
naFrente: function () {
var r = null; try { r = f() && f()._vistaAtiva ? f()._vistaAtiva() : null; } catch (s) { r = null; }
return !!(r && this._q(r));
},
esc: function () {
if (!this.naFrente()) return false;
var r = f() && f().api ? f().api() : null; if (!r) return false;
var s = r.traco();
if (!(s.p1 || (s.pts && s.pts.length) || p.p1)) return false;
r.cancelar(); p.p1 = null; p.b1 = null; p.ciclo = {};
if (p.id) this._desenhar(p.id, this._q(p.id));
k("Traço encerrado — clique o início do próximo, ou Esc para sair da ferramenta.");
return true;
},
_desenhar: function (r, s) {
if (a.FerramaoGeral) a.FerramaoGeral.aviso("vista");
var t = j(), u = t && t._cache ? t._cache[r] : null, v = f(); if (!u || !u.svg || !v) return;
var w = v.ferramenta(); if (!w || !s) { v._limparCamada(r); return; }
var x = l, y = u.svg.querySelector("g.pm-cam");
if (!y) { y = document.createElementNS(x, "g"); y.setAttribute("class", "pm-cam"); y.setAttribute("pointer-events", "none"); }
if (y.parentNode !== u.svg || u.svg.lastChild !== y) u.svg.appendChild(y);
while (y.firstChild) y.removeChild(y.firstChild);
var z = p.cur, A = 1 / v._escala(r);
function B(J, K) { var L = document.createElementNS(x, J); Object.keys(K).forEach(function (M) { L.setAttribute(M, K[M]); }); L.setAttribute("vector-effect", "non-scaling-stroke"); y.appendChild(L); return L; }
var C = v.api(), D = C ? C.traco() : null;
if (m[w] && p.p1 && z) {
var E = p.p1.a, F = z.a, G = p.p1.b;
if (w === "parede" && Math.abs(F - E) > 1e-6) {
var H = D && D.alt > 0 ? D.alt : 2.8, I = D && b(D.base) ? D.base : -G;
B("rect", { x: c(Math.min(E, F)), y: c(-(I + H)), width: c(Math.abs(F - E)), height: c(H), "class": "pm-faixa" });
}
B("line", { x1: c(E), y1: c(G), x2: c(F), y2: c(G), "class": "pm-elastico" });
B("circle", { cx: c(E), cy: c(G), r: c(3 * A), "class": "pm-vert" });
}
if (w === "familia" && z && v._familiaHospedada()) this._desenharVao(r, s, B, z, A, y);
if (z && z.sn && z.sn.tipo) {
(z.sn.guias || []).forEach(function (J) { B("path", { d: "M" + c(J.a.x) + " " + c(J.a.z) + "L" + c(J.b.x) + " " + c(J.b.z), "class": "pm-guia" }); });
v._marcador(B, z.sn.tipo, { x: z.a, z: z.b }, 6 * A, y);
}
if (z && !z.vao) {
B("line", { x1: c(z.a - 9 * A), y1: c(z.b), x2: c(z.a + 9 * A), y2: c(z.b), "class": "pm-mira" });
B("line", { x1: c(z.a), y1: c(z.b - 9 * A), x2: c(z.a), y2: c(z.b + 9 * A), "class": "pm-mira" });
}
this._rotulo(r, z, w);
v._rotuloSnap(r, z ? { sn: z.sn, tabIdx: z.tabIdx, tabN: z.tabN, vao: z.vao } : null, p.ultEv);
},
_desenharVao: function (r, s, t, u, v, w) {
var x = e(), y = f(), z = u.hosp, A = u.vao, B = a.VaoPrevia; if (!z) return;
if (!A || A.k !== y._chaveArmada()) A = u.vao = y.vaoEm(z.parede, z.ponto, v);
var C = z.parede, D = x.projetarCaixa(C, s), E = Math.cos(C.rotY || 0), F = Math.sin(C.rotY || 0);
if (D) t("path", { d: "M" + D.poli.map(function (Z) { return c(Z[0]) + " " + c(Z[1]); }).join("L") + "Z", "class": "pm-hospede" });
if (!A || !A.pose) return;
var G = A.av.abertura, H = A.pose.y + (b(G.peitoril) ? G.peitoril : 0), I = A.c.ok ? "" : " pm-choque";
function J(Z) { return x.daVista(s, { x: C.cx + Z * E, y: 0, z: C.cz - Z * F })[0]; }
var K = Math.min(J(A.c.x0), J(A.c.x1)), L = Math.max(J(A.c.x0), J(A.c.x1));
if (z.cortada || L - K < 0.02) {
var M = (K + L) / 2, N = Math.max(L - K, C.espessura) / 2;
t("rect", { x: c(M - N), y: c(-(H + G.altura)), width: c(2 * N), height: c(G.altura), "class": "pm-vao" + I });
return;
}
t("rect", { x: c(K), y: c(-(H + G.altura)), width: c(L - K), height: c(G.altura), "class": "pm-vao" + I });
var O = Math.abs(E * s.r[0] - F * s.r[1]), P = F * -s.n[0] + E * -s.n[1] < 0 ? -1 : 1, Q = x.daVista(s, A.pose)[0];
if (B && O > 0.02) {
var R = document.createElementNS(l, "g"); R.setAttribute("transform", "matrix(" + c(O) + " 0 0 -1 " + c(Q) + " " + c(-A.pose.y) + ")"); R.setAttribute("data-pm-frente", P > 0 ? "fora" : "dentro");
var S = ""; B.frente(A.fam, A.av, P).forEach(function (Z) {
S += '<path vector-effect="non-scaling-stroke" class="' + (Z.vidro ? "pm-esq-frente-vidro" : "pm-esq-frente") + I + '" d="' + Z.d + '"/>';
if (Z.linhas) S += '<path vector-effect="non-scaling-stroke" class="pm-esq-quina' + I + '" d="' + Z.linhas + '"/>';
});
R.innerHTML = S; w.appendChild(R);
}
if (!A.c.ok) return;
function T(Z, _, $, aa, ba) {
if (!(aa > 0.004)) return;
var ca = 4 * v, da = Math.abs(Z[1] - _[1]) < 1e-9, ea = function (ga) { return da ? "M" + c(ga[0]) + " " + c(ga[1] - ca) + "L" + c(ga[0]) + " " + c(ga[1] + ca) : "M" + c(ga[0] - ca) + " " + c(ga[1]) + "L" + c(ga[0] + ca) + " " + c(ga[1]); };
t("path", { d: "M" + c(Z[0]) + " " + c(Z[1]) + "L" + c(_[0]) + " " + c(_[1]) + ea(Z) + ea(_), "class": "pm-vcota" });
var fa = { x: c($[0]), y: c($[1]), "font-size": c(11 * v), "text-anchor": "middle", "dominant-baseline": "central", "class": "pm-vcota-tx", style: "stroke-width:" + c(3 * v) };
if (ba) fa.transform = "rotate(-90 " + c($[0]) + " " + c($[1]) + ")";
t("text", fa).textContent = d(aa);
}
var U = -A.pose.y + 14 * v;
if (A.c.esq != null) { var V = J(A.c.x0 - A.c.esq), W = J(A.c.x0); T([V, U], [W, U], [(V + W) / 2, U + 10 * v], A.c.esq); }
if (A.c.dir != null) { var X = J(A.c.x1), Y = J(A.c.x1 + A.c.dir); T([X, U], [Y, U], [(X + Y) / 2, U + 10 * v], A.c.dir); }
if (H - A.pose.y > 0.05) T([K - 14 * v, -A.pose.y], [K - 14 * v, -H], [K - 24 * v, -(A.pose.y + H) / 2], H - A.pose.y, true);
},
_rotulo: function (r, s, t) {
var u = j(), v = u && u._cache ? u._cache[r] : null; if (!v || !v.tela) return;
var w = v.tela.querySelector(".pm-rot");
if (!w) { w = document.createElement("div"); w.className = "pm-rot"; w.setAttribute("aria-live", "off"); v.tela.appendChild(w); }
if (!s || !p.p1 || !(s.dist > 1e-6)) { w.style.display = "none"; return; }
w.textContent = d(s.dist) + " m" + (t === "viga" ? " · topo a " + d(-p.p1.b) + " m" : "");
var x = v.tela.getBoundingClientRect(), y = p.ultEv;
w.style.display = "";
if (y) { w.style.left = (y.x - x.left + 16) + "px"; w.style.top = (y.y - x.top + 14) + "px"; }
},
estado: function () {
return { id: p.id, sub: p.sub, p1: p.p1 ? { a: p.p1.a, b: p.p1.b } : null, cursor: p.cur ? { a: p.cur.a, b: p.cur.b, y: p.cur.y, snap: p.cur.sn ? p.cur.sn.tipo : null, tabN: p.cur.tabN, tabIdx: p.cur.tabIdx } : null };
}
};
a.BimVistaModelar = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
