/*RA:88115f08e8ecbdb0e4c3c988c172de08:ceeef413cbf3638b8f15808c7f258c15*/
(function (a) {
"use strict";
var b = "hid-ligar-pontas", c = "http://www.w3.org/2000/svg", d = 350, e = 8, f = 200;
function g(v) { return Array.isArray(v) ? v : []; }
function h(v) { return v == null ? "" : String(v); }
function i(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function j() { return a.BIM || null; }
function k() { return i("HidPontas", "./hidpontas.js"); }
function l() { return i("HidLigaCaixaUI", "./hidligacaixaui.js"); }
function m(v) { return h(v).replace(/[&<>"]/g, function (w) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[w]; }); }
function n(v) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(v); } catch (w) {} }
function o(v) { n(v); try { if (a.UI && a.UI.toast) a.UI.toast(v, "aviso"); } catch (w) {} }
function p(v) { v = h(v); return v.charAt(0).toUpperCase() + v.slice(1); }
function q(v) { return h(v).replace(/^edit:/, ""); }
function r(v, w, x) { return v + " " + (v === 1 ? w : x); }
function s() { return new Date().getTime(); }
function t(v) { return v + "-" + s().toString(36); }
var u = {
VERSAO: 1, ID_CMD: b, marcas: [], _el: null, _t: null, _raf: null, _ate: 0, _sig: null, _vis: null, _visT: 0, _nOps: null, _pend: null, _st: null,
_ativo: function () { var v = a.BimPrevia; if (!v || typeof v.hidro !== "function") return true; try { return !!v.hidro(); } catch (w) { return true; } },
_ctx: function () {
var v = j(), w = null; try { w = v && v.editarEstado ? v.editarEstado() : null; } catch (x) { w = null; }
return w && w.estado && k() ? { b: v, estado: w.estado, avaliarFam: v.familiaAvaliar, ops: v.editarOps ? v.editarOps() : [] } : null;
},
_sel: function () { var v = j(); try { return g(v && v.selecao ? v.selecao().uids : []).map(q); } catch (w) { return []; } },
_disciplina: function () { var v = a.BimDisciplinas, w = null; try { w = v && v.atual ? v.atual() : null; } catch (x) { w = null; } return !w || w === "hidraulica" || w === "completo"; },
aoReconstruir: function () {
if (!a.document || !a.setTimeout) return; if (u._t) a.clearTimeout(u._t);
u._t = a.setTimeout(function () { u._t = null; u.remarcar(); }, d);
},
remarcar: function () {
var v = u._ativo() ? u._ctx() : null, w = k(), x = [], y = u.marcas, z = u._nOps, A = a.BimInstUI && a.BimInstUI._ultimaRede; if (!w) return [];
if (v && g(v.estado.instalacoes && v.estado.instalacoes.trechos).length) { try { x = w.soltas(v.estado, v.avaliarFam, A || null).slice(0, f); } catch (B) { x = []; } }
u.marcas = x.map(function (B) { return { trecho: h(B.trecho), x: B.x, y: B.y, z: B.z, sistema: B.sistema }; }); u._nOps = v ? v.ops.length : null; u._vis = null; u._sig = null;
u._contarNovas(v, y, z); u._acordar(); return u.marcas;
},
_contarNovas: function (v, w, x) {
if (!v || x == null || v.ops.length !== x + 1) return; var y = v.ops[v.ops.length - 1], z = y && (y.op === "apagar" || (y.op === "lote" && /^(delete|modificar|hidautocorrige|)$/.test(h(y.origem)) && g(y.ops).some(function (C) { return C.op === "apagar"; }))); if (!z) return;
var A = {}; w.forEach(function (C) { A[C.trecho] = (A[C.trecho] || 0) + 1; }); var B = u.marcas.filter(function (C) { if (A[C.trecho] > 0) { A[C.trecho]--; return false; } return true; }).length;
if (B) n((B === 1 ? "Ficou 1 ponta solta, marcada" : "Ficaram " + B + " pontas soltas, marcadas") + " em vermelho. Use Ligar pontas soltas, ou Ctrl+Z desfaz.");
},
_acordar: function () { u._ate = s() + 700; if (!u._raf && a.requestAnimationFrame) u._raf = a.requestAnimationFrame(u._passo); },
_passo: function () {
u._raf = null; var v = false; try { v = u._quadro(); } catch (w) { v = false; } if (v) u._ate = s() + 700;
if (u.marcas.length && s() < u._ate) u._raf = a.requestAnimationFrame(u._passo);
},
_folha: function () {
var v = a.document; if (u._el && u._el.parentNode) return u._el; if (!v || !v.body) return null;
u._el = v.createElementNS(c, "svg"); u._el.setAttribute("class", "hid-pontas"); u._el.setAttribute("aria-hidden", "true"); u._el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:38;pointer-events:none"; v.body.appendChild(u._el); return u._el;
},
_visiveis: function () {
var v = a.HidCantoUI, w = v && v._vista ? v._vista() : null, x = w ? w.getAttribute("data-vista") : "3d", y = a.Bim2D, z = x && x !== "3d" && y && y._cache && y._cache[x] ? y._cache[x].dados : null, A = s();
if (u._vis && u._vis.id === x && u._vis.dados === z && (x && x !== "3d" || A - u._visT < 1500)) return u._vis.L;
var B = {}, C = u._ctx(), D = [], E = null; g(C && C.estado.instalacoes && C.estado.instalacoes.trechos).forEach(function (G) { B[h(G.id)] = G; });
try { E = v && v._filtro ? v._filtro() : null; } catch (G) { E = null; }
D = u.marcas.filter(function (G) { return B[G.trecho] && (!E || E(B[G.trecho])); });
if (z && z.linhasUd) { var F = {}; g(z.linhasUd).forEach(function (G) { if (G && G.u) F[G.u] = 1; }); D = D.filter(function (G) { return F["edit:" + G.trecho]; }); }
u._vis = { id: x, dados: z, L: D }; u._visT = A; return D;
},
_quadro: function () {
var v = a.BimInstCon, w = a.HidCantoUI, x = u._folha(); if (!x) return false;
var y = w && w._vista ? w._vista() : null, z = y && y.getClientRects().length ? y.getBoundingClientRect() : null, A = u.marcas.length && z && z.width > 1 && u._disciplina() && v && v._projetor ? v._projetor() : null;
var B = [], C = ""; if (A) u._visiveis().forEach(function (D) { var E = A(D); if (E && E.x > z.left && E.x < z.right && E.y > z.top && E.y < z.bottom) B.push(E); });
C = B.map(function (D) { return Math.round(D.x * 2) + "," + Math.round(D.y * 2); }).join(" "); if (C === u._sig) return false; u._sig = C;
while (x.firstChild) x.removeChild(x.firstChild);
B.forEach(function (D) { [["#fff", 5], ["#d1172a", 2.2]].forEach(function (E) { var F = a.document.createElementNS(c, "circle"); F.setAttribute("cx", D.x); F.setAttribute("cy", D.y); F.setAttribute("r", e); F.setAttribute("fill", "none"); F.setAttribute("stroke", E[0]); F.setAttribute("stroke-width", E[1]); if (E[1] > 3) F.setAttribute("stroke-opacity", ".8"); x.appendChild(F); }); });
return true;
},
_soUma: function (v) {
if (!v) return null; if (v.op !== "lote") return v; var w = g(v.ops); return w.length === 1 && /^(|modificar|hidcanto|hidarrastar)$/.test(h(v.origem)) ? w[0] : null;
},
aoGravar: function (v, w, x, y, z) {
var A = k(), B = u._soUma(v); if (!A || !B || !u._ativo() || !/^(familia|peca|trecho)$/.test(h(B.op))) return null;
if (z && B.op === "familia") return null;
var C = null; try { C = A.aoPor({ estado: w, avaliarFam: y, ops: x }, B, {}); } catch (D) { C = null; } if (!C) return null;
u._pend = { base: B, id: t("ima"), nOps: g(x).length, r: C, atual: C.opcoes.filter(function (D) { return D.ok && !D.sim && D.como === C.como; })[0] || null };
if (a.setTimeout) a.setTimeout(u._mostrarBarra, 90);
return C.ligou ? u._lote(u._pend, u._pend.atual) : null;
},
_lote: function (v, w) { var x = w && w.base ? w.base : v.base; return { op: "lote", id: v.id, origem: "hid-ima", pedido: w ? w.texto : "", ops: (x ? [x] : []).concat(w ? w.ops : []) }; },
_mostrarBarra: function () {
var v = u._pend, w = u._ctx(), x = l(); u._pend = null; if (!v || !w || !x || w.ops.length !== v.nOps + 1) return;
u._barra(v, v.atual); n(v.atual ? p(v.atual.texto) + ". Um Ctrl+Z desfaz tudo." : "O tubo " + v.r.ponta.trecho + " não ligou sozinho: só fecha mudando o caimento dele. Escolha na barra, ou deixe solto.");
},
_barra: function (v, w) {
var x = l(), y = v.r.opcoes.filter(function (C) { return C.ok; }), z = {}; y = y.filter(function (C) { if (z[C.como]) return false; z[C.como] = 1; return true; });
var A = { x: v.r.ponta.x, y: v.r.ponta.y, z: v.r.ponta.z }, B = { titulo: "Como ligar a ponta do tubo", modo: w ? w.como : "solto", r: { texto: w ? w.texto : v.r.ligou === false ? "só liga mudando o caimento: " + v.r.texto : "a ponta ficou solta", pose: A }, lote: x._topo(),
aplicar: function (C) { return u._lote(v, C.q); },
html: function (C) {
var D = "", E = C.r.q === undefined ? w : C.r.q; y.forEach(function (F, G) { D += '<button type="button" data-hlc="op' + G + '"' + (F === E ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ' title="' + m(p(F.texto) + (F.sim ? ". O caimento de tubo desenhado só muda com o seu sim." : "")) + '">' + m(F.nome) + "</button>"; });
return D + '<button type="button" data-hlc="solto"' + (E ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"') + ' title="A ponta fica solta e marcada em vermelho">Deixar solto</button><span class="hlc-m" data-hlc-aviso>' + m(p(C.r.texto)) + "." + (E && g(E.avisos).length ? " Atenção: " + m(E.avisos[0]) + "." : "") + "</span>";
},
escolher: function (C) {
var D = C === "solto" ? null : y[Number(C.slice(2))], E = x._topo(); if (C !== "solto" && !D) return false;
if (!D && !v.base) { x.fechar(); if (E.n !== B.lote.n || E.id !== B.lote.id || !j().desfazer()) { o("O modelo mudou depois da ligação: desfaça com Ctrl+Z."); return false; } n("A ponta do tubo " + v.r.ponta.trecho + " voltou a ficar solta."); return true; }
return x._regravar(B, { q: D, texto: D ? p(D.texto) : "A ponta ficou solta", pose: A, avisos: D ? g(D.avisos) : [] }, D ? D.como : "solto");
} };
x._mostrar(B); return B;
},
ligar: function (v) {
var w = u._ctx(), x = k(); if (!w) { o("Abra o projeto no BIM primeiro."); return null; } if (u._st) { n("Já estou ligando as pontas: Esc cancela."); return null; }
var y = g(v).length ? v.map(q) : u._sel(), z = w.estado.instalacoes || {}, A = {}; [z.trechos, z.pecas, w.estado.familias].forEach(function (C) { g(C).forEach(function (D) { A[h(D.id)] = 1; }); });
y = y.filter(function (C) { return A[C]; });
var B = x.iniciar(w, { ids: y }); if (!B || !B.total) { n(y.length ? "A seleção não tem ponta solta." : "Nenhuma ponta solta no projeto: a rede está toda ligada."); return { ok: false, total: 0 }; }
u._st = B; B.nOps = w.ops.length; u._teclaSt(true); u._fatia(); return B;
},
_fatia: function () {
var v = u._st; if (!v) return; n("Ligando pontas soltas: " + Math.min(v.n + 1, v.total) + " de " + v.total + "… Esc cancela.");
a.setTimeout(function () { if (u._st !== v) return; var w = false; try { w = k().passo(v); } catch (x) { u._fimSt(); o("Não consegui fazer a conta (" + (x && x.message) + "). Nada foi mudado."); return; } if (w) u._fatia(); else u._pronto(v); }, 0);
},
_teclaSt: function (v) { if (!a.addEventListener) return; if (!u._kSt) u._kSt = function (w) { if (w.key === "Escape" && u._st) { w.preventDefault(); w.stopPropagation(); u._fimSt(); n("Cancelado: nada mudou."); } }; a[v ? "addEventListener" : "removeEventListener"]("keydown", u._kSt, true); },
_fimSt: function () { u._st = null; u._teclaSt(false); },
_pronto: function (v) {
u._fimSt(); var w = k().fim(v), x = a.HidKitUI, y = u._ctx(); if (!y || y.ops.length !== v.nOps) { o("O modelo mudou durante a conta: peça de novo."); return null; }
if (!w.ligam) { var z = w.resta[0]; o((w.total === 1 ? "A ponta do tubo " + z.trecho + " não ligou: " : "Nenhuma das " + w.total + " pontas ligou. A primeira, do tubo " + z.trecho + ": ") + z.motivo + "."); if (w.total === 1 && z.sim) u.umaPonta(z.trecho); return w; }
if (!x || !x._planoCorrigir) { o("A prévia do hidrossanitário não carregou."); return w; }
var A = {}, B = {}; w.ops.forEach(function (D) { g(D.op === "lote" ? D.ops : [D]).forEach(function (E) { g(E.ids).concat(E.id != null ? [E.id] : []).forEach(function (F) { (E.op === "apagar" ? B : A)[h(F)] = 1; }); }); });
var C = x._planoCorrigir(x._ctx(), { ops: w.ops, texto: w.itens.filter(function (D) { return D.ok; }).map(function (D) { return D.texto + (D.avisos.length ? " (atenção: " + D.avisos[0] + ")" : ""); }).join("; "), mudados: Object.keys(A), apagados: Object.keys(B),
restam: w.resta.map(function (D) { return { titulo: "ponta que continua solta", texto: "tubo " + D.trecho + ": " + D.motivo, ids: [D.trecho] }; }) }, "Ligar pontas soltas: " + w.texto);
x._plano = C; x._planoUids = []; x._previa(C.ops); x._cardMostrar(C); n("Prévia: " + w.texto + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz."); return w;
},
umaPonta: function (v) {
var w = u._ctx(), x = k(), y = l(); v = q(v); if (!w || !y) return null; var z = x.soltas(w.estado, w.avaliarFam).filter(function (I) { return h(I.trecho) === v; })[0]; if (!z) { n("O tubo " + v + " não tem ponta solta."); return null; }
var A = x.alvos(w, z, {}), B = null, C = ""; for (var D = 0; D < A.length && D < x.GEO.tentativas && !B; D++) { var E = x.fechar(x._int.contexto(w), z, A[D], { todas: true }); if (E.ok || E.sim) B = E; else if (!C) C = E.motivo; }
if (!B) { o("A ponta do tubo " + v + " não ligou: " + (C || "não há boca nem tubo do mesmo sistema por perto") + "."); return null; }
var F = B.ok ? B.opcoes.filter(function (I) { return I.ok && !I.sim && I.como === B.como; })[0] : null, G = { base: null, id: t("ima"), nOps: w.ops.length, r: { opcoes: B.opcoes, ponta: { trecho: v, x: z.x, y: z.y, z: z.z } } }, H;
if (F && !w.b.editarLote(u._lote(G, F))) { o("Não consegui gravar a ligação."); return null; }
if (!F) { u._oferta(G); return B; }
H = u._barra(G, F); n(p(F.texto) + ". Um Ctrl+Z desfaz tudo."); return H;
},
_oferta: function (v) {
var w = l(), x = v.r.opcoes.filter(function (z) { return z.ok; }), y = { titulo: "Como ligar a ponta do tubo", modo: "solto", r: { texto: "", pose: v.r.ponta }, lote: w._topo(),
html: function () { return x.map(function (z, A) { return '<button type="button" data-hlc="op' + A + '" aria-pressed="false" title="' + m(p(z.texto)) + '">' + m(z.nome) + "</button>"; }).join("") + '<span class="hlc-m" data-hlc-aviso>' + m(p(x[0].texto)) + ". O caimento de tubo desenhado só muda com o seu sim.</span>"; },
escolher: function (z) { var A = x[Number(z.slice(2))], B = j(); if (!A || !B) return false; w.fechar(); if (!B.editarLote(u._lote(v, A))) { o("Não consegui gravar a ligação."); return false; } n(p(A.texto) + ". Um Ctrl+Z desfaz."); return true; } };
w._mostrar(y); return y;
},
fimDaRede: function (v) {
var w = u._ctx(), x; v = q(v); if (!w) return false; x = k().fimDaRede(w, v); if (!x.ok) { o("Não marquei como fim da rede: " + x.motivo + "."); return false; }
if (!w.b.editarLote({ op: "lote", id: t("fimrede"), origem: "hid-fim-rede", pedido: "a ponta do tubo " + v + " é o fim da rede", ops: x.ops })) { o("Não consegui gravar."); return false; }
n("A ponta do tubo " + v + " ficou como fim da rede: não é mais marcada. Ctrl+Z desfaz, e as Propriedades do tubo mudam em Continua fora do modelo."); return true;
},
_sobMarca: function (v) {
var w = a.BimInstCon, x = v && w && w._projetor ? w._projetor() : null, y = e + 6, z = null; if (!x) return "";
u._visiveis().forEach(function (A) { var B = x(A), C = B ? Math.sqrt((B.x - v.clientX) * (B.x - v.clientX) + (B.y - v.clientY) * (B.y - v.clientY)) : Infinity; if (C <= y) { y = C; z = A; } }); return z ? z.trecho : "";
},
itensMenu: function (v) {
if (!u._ativo() || !u.marcas.length || !u._disciplina()) return []; var w = "", x = v && v.uid ? q(v.uid) : "", y, z; try { w = u._sobMarca(v && v.ev); } catch (A) { w = ""; }
if (!w && u.marcas.some(function (A) { return A.trecho === x; })) w = x;
if (!w) {
y = u._ctx(); z = y && g(y.estado.familias).concat(g(y.estado.instalacoes && y.estado.instalacoes.pecas)).filter(function (A) { return h(A.id) === x; })[0];
if (!z || !u.marcas.some(function (A) { return Math.abs(A.x - z.x) <= 1 && Math.abs(A.z - z.z) <= 1; })) return [];
return [{ id: b, rotulo: "Ligar as pontas soltas em volta", topo: true, fn: function () { u.ligar([x]); } }];
}
return [{ id: b, rotulo: "Ligar a ponta solta", topo: true, fn: function () { u.umaPonta(w); } }, { id: "hid-fim-rede", rotulo: "A ponta é o fim da rede", topo: true, fn: function () { u.fimDaRede(w); } }];
},
registrar: function (v, w) {
w = w || a.BimRibbon; if (!w || !v) return false;
if (!(w.comando && w.comando(b))) try {
w.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-ligar-pontas", rotulo: "Ligar pontas\nsoltas", icone: "conexao",
dica: "Liga as pontas de tubo que ficaram soltas (marcadas em vermelho): as da seleção, ou as do projeto todo se nada estiver selecionado. Estica o tubo, desce a caixa, põe o prolongador ou um desvio curto, sem mudar diâmetro nem caimento. Mostra a prévia; Enter aplica, um Ctrl+Z desfaz." }]);
} catch (y) {}
v[b] = function () { u.ligar(); return true; };
try { var x = a.BimDisciplinas; if (x && x.declarar) x.declarar([b], "hidraulica"); } catch (y) {}
return true;
},
_registrarTarde: function () {
try {
var v = a.BimRibbon, w = a.BimCmd; if (!v || !w || !v.aba || !v.aba("instalacoes") || (v.comando && v.comando(b))) return false;
var x = {}; u.registrar(x, v); w.registrar(x); var y = a.BimShell; if (y && y.pintarFita && y._raiz) y.pintarFita(); return true;
} catch (z) { return false; }
}
};
(function v() {
var w = a.HidKitUI; if (!w || w._hidPontasEmbrulho) return; w._hidPontasEmbrulho = true; var x = w.registrar;
if (typeof x === "function") w.registrar = function (y, z) { var A = x.apply(this, arguments); try { u.registrar(y, z); } catch (B) {} return A; };
})();
a.HidPontasUI = u;
if (a.document && a.setTimeout) {
a.setTimeout(function () { u._registrarTarde(); }, 0);
["wheel", "pointermove", "pointerdown", "pointerup", "keydown", "resize"].forEach(function (v) { a.addEventListener(v, function (w) { if (u.marcas.length && (v !== "pointermove" || w.buttons)) u._acordar(); }, { capture: true, passive: true }); });
a.setInterval(function () { if (u.marcas.length && !a.document.hidden && !u._raf) { u._ate = 0; u._raf = a.requestAnimationFrame(u._passo); } }, 1200);
}
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
