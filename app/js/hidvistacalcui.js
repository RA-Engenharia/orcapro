/*RA:4ab4c3004955030b60436e57c459a7f2:4b8456220a0147dc4dda62439a7cd21c*/
(function (a) {
"use strict";
function b(x) { return Array.isArray(x) ? x : []; }
function c(x, y) { if (x === null || x === undefined || x === "") return y; var z = Number(x); return isFinite(z) ? z : y; }
function d() { return a.BIM || null; }
function e() { return a.HidVistaCalc || null; }
function f() { return a.HidCalcUI || null; }
function g() { return a.BimSelInst || null; }
function h() { return a.HidKitUI || null; }
function i() { return a.document || null; }
function j(x) { try { if (a.BimShell && BimShell.status) BimShell.status(x); } catch (y) {} }
function k(x, y) { try { if (a.UI && UI.toast) UI.toast(x, y || "info"); } catch (z) {} }
function l(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (y) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[y]; }); }
function m(x) { x = c(x, null); return x == null ? "—" : (Math.round(x * 10) / 10).toFixed(1).replace(".", ","); }
function n(x) { x = c(x, null); return x == null ? "—" : (Math.round(x * 100) / 100).toFixed(2).replace(".", ","); }
function o(x) { var y = a.HidHidraulica; return x == null || !y ? null : y.kpaParaM(x); }
var p = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", ventilacao: "Ventilação", pluvial: "Pluvial" };
var q = 400, r = 2;
var s = 0.5;
var t = { passa: "passam", limite: "no limite", falha: "não passam", sem: "não verificados" };
var u = ["falha", "limite", "passa", "sem"];
var v = {
ligada: false, _C: null, _calc: null, _timer: null, _chave: null, _feito: null, _quieto: 0, _temp: null, _sols: null, _el: null, _calculando: false, _subir: s, _ms: null,
_ativo: function () { var x = a.BimPrevia; if (!x || typeof x.hidro !== "function") return true; try { return !!x.hidro(); } catch (y) { return true; } },
_estado: function () { var x = d(), y = null; try { y = x && x.editarEstado ? x.editarEstado() : null; } catch (z) { y = null; } return y && y.estado ? y.estado : null; },
_tubos: function () { var x = v._estado(); return b(x && x.instalacoes && x.instalacoes.trechos).filter(function (y) { return y && y.id != null && p[y.sistema]; }); },
_chaveModelo: function () { var x = d(); try { var y = x.editarOps(), z = y[y.length - 1]; return y.length + "|" + (z ? JSON.stringify(z) : ""); } catch (A) { return null; } },
alternar: function () { return v.ligada ? v.desligar() : v.ligar(); },
ligar: function () {
if (v.ligada) return true;
if (!e() || !f() || !f().calculoDoDesenho) { k("Vista de cálculo: o módulo do cálculo ainda não carregou. Tente de novo em instantes.", "aviso"); return false; }
if (!v._tubos().length) { k("Vista de cálculo: desenhe ou trace a rede do hidrossanitário primeiro.", "aviso"); return false; }
v.ligada = true;
var x = g(); v._temp = x && x.estadoTemp ? x.estadoTemp() : null;
v._isolar(); v._quadro();
v._chave = v._chaveModelo(); v._feito = null; v._quieto = 0;
j("Vista de cálculo: calculando a rede desenhada…");
setTimeout(function () { v._recalcular(); }, 30);
if (!v._timer) v._timer = setInterval(v._tick, q);
v._marcarBotao(); return true;
},
desligar: function () {
if (!v.ligada) return false;
v.ligada = false; clearInterval(v._timer); v._timer = null; v._C = null; v._calc = null; v._sols = null;
if (v._el && v._el.parentNode) v._el.parentNode.removeChild(v._el); v._el = null;
if (h() && h().mostrarPressao) h().mostrarPressao(null);
var x = g();
if (x && x.mostrarTodos) { x.mostrarTodos(); if (v._temp && x.restaurarTemp) x.restaurarTemp(v._temp); }
v._temp = null; v._plantas(); v._marcarBotao();
j("Vista de cálculo desligada: o modelo voltou às cores de antes.");
return true;
},
_marcarBotao: function () { try { [].forEach.call(i().querySelectorAll('[data-rv-cmd="hid-vista-calculo"]'), function (x) { var y = v.ligada ? "true" : "false"; if (x.getAttribute("aria-pressed") !== y) x.setAttribute("aria-pressed", y); }); } catch (x) {} },
_isolar: function () {
var x = g(), y = v._estado(), z = y && y.instalacoes, A = a.HidSelRede; if (!x || !x.isolarComContexto || !z) return 0;
var B = {}, C = [], D = [];
["trechos", "conexoes", "pecas", "acessorios"].forEach(function (F) { b(z[F]).forEach(function (G) { if (G && G.id != null && (F !== "trechos" || p[G.sistema])) B["edit:" + G.id] = 1; }); });
try {
var E = A && A.redeGuardada ? A.redeGuardada(y, d().familiaAvaliar, d().editarOps().length) : null;
b(E && E.conexoes).forEach(function (F) { if (F && F.id != null && p[F.sistema]) B["edit:" + F.id] = 1; });
b(E && E.conectores).forEach(function (F) { if (F && F.famInst != null && p[F.sistema]) B["edit:" + F.famInst] = 1; });
} catch (F) {}
x.itens(null).forEach(function (F) {
if (!F || F.uid == null || B[F.uid]) return;
(/PIPE|DUCT|CABLE|LIGHT|OUTLET|Elet|ROOF|COVERING/i.test(String(F.cat || "")) ? D : C).push(F.uid);
});
return x.isolarComContexto(Object.keys(B), { meiotom: C, ocultar: D });
},
_tick: function () {
if (!v.ligada) return;
var x = d(), y = i() && i().querySelector(".bim-revit"); if (!x || !y) { v.desligar(); return; }
v._quadro(); v._marcarBotao();
if (h() && (h()._plano || h()._pressaoPrevia)) return;
var z = v._chaveModelo(); if (z == null) return;
if (z !== v._chave) { v._chave = z; v._quieto = 0; v._velho(true); return; }
if (z === v._feito) return;
if (++v._quieto < r) return;
v._recalcular();
},
_velho: function (x) { if (v._el) v._el.setAttribute("data-velho", x ? "1" : "0"); },
_recalcular: function () {
if (!v.ligada || v._calculando) return false;
v._calculando = true; var x = Date.now();
try {
v._feito = v._chaveModelo();
var y = f().calculoDoDesenho(); v._calc = y; v._sols = null;
v._C = e().classificar({ resultado: y && y.resultado, estado: (y && y.estado) || v._estado(), avaliarFam: y && y.avaliarFam });
v._erro = y && y.erro ? y.erro : null;
v._pintar();
} catch (z) { v._erro = "O cálculo falhou: " + (z && z.message ? z.message : z); v._C = e().classificar({ estado: v._estado() }); v._pintar(); }
v._ms = Date.now() - x; v._calculando = false; v._velho(false);
return true;
},
_pintar: function () {
var x = v._C; if (!x) return;
if (h() && h().mostrarPressao) h().mostrarPressao({ cores: x.cores, pontos: x.pontos, contagem: {}, sugestoes: [] });
v._plantas(); v._desenharQuadro();
var y = x.contagem; j("Vista de cálculo: " + y.falha + " não passa, " + y.limite + " no limite, " + y.passa + " passa, " + y.sem + " não verificado.");
},
_plantas: function () { var x = a.Bim2D; if (!x || !x._cache) return; Object.keys(x._cache).forEach(function (y) { if (/^d2t-/.test(y)) return; try { x.redesenhar(y, false); } catch (z) {} }); },
aplicar2D: function (x, y, z) {
if (!v.ligada || !v._C || !e() || !z || !z.p6 || !y || y.tipo === "desenho") return null;
var A = e().pintar2D(y, z.p6.estilos, v._C); z.p6.estilos = A.estilos; return A.dados;
},
_quadro: function () {
var x = i(), y = x && (x.querySelector(".bim-revit .bim-grade") || x.querySelector(".bim-revit")); if (!y) return null;
if (v._el && y.contains(v._el)) return v._el;
if (!x.getElementById("vcalc-css")) { var z = x.createElement("style"); z.id = "vcalc-css"; z.textContent = w; x.head.appendChild(z); }
var A = v._el || x.createElement("div"); A.className = "vcalc"; A.setAttribute("role", "region"); A.setAttribute("aria-label", "Vista de cálculo");
if (!v._el) {
A.innerHTML = "<p>Calculando a rede desenhada…</p>";
["pointerdown", "mousedown", "wheel", "dblclick", "contextmenu"].forEach(function (B) { A.addEventListener(B, function (C) { C.stopPropagation(); }); });
A.addEventListener("click", function (B) { B.stopPropagation(); var C = B.target.closest && B.target.closest("[data-vc]"); if (C) v._acao(C.getAttribute("data-vc"), C); });
A.addEventListener("change", function (B) { if (B.target.getAttribute("data-vc-subir") != null) { var C = c(String(B.target.value).replace(",", "."), null); if (C != null && C !== 0) { v._subir = C; v._desenharQuadro(); } } });
A.addEventListener("keydown", function (B) { B.stopPropagation(); });
}
if (getComputedStyle(y).position === "static") y.style.position = "relative";
y.appendChild(A); v._el = A; return A;
},
_selecionado: function () {
var x = d(), y = []; try { y = (x && x.selecao ? x.selecao().uids : []) || []; } catch (B) { y = []; }
for (var z = y.length - 1; z >= 0; z--) { var A = String(y[z]).replace(/^edit:/, ""); if (v._C && v._C.trechos[A]) return A; }
return null;
},
aoSelecionar: function () { if (v.ligada && v._C) setTimeout(function () { if (v.ligada) v._desenharQuadro(); }, 0); },
_bola: function (x) { return '<i style="background:' + e().HEX()[x] + '"></i>'; },
_pressao: function (x) { return x == null ? "—" : n(o(x)) + " mca (" + m(x) + " kPa)"; },
_desenharQuadro: function () {
var x = v._quadro(), y = v._C; if (!x || !y) return;
var z = e().ROTULO, A = '<header><b>Vista de cálculo</b><button type="button" data-vc="fechar" title="Desligar a vista de cálculo" aria-label="Desligar a vista de cálculo">×</button></header>';
if (v._erro) A += '<p class="vc-erro">' + l(v._erro) + "</p>";
b(y.geral).forEach(function (E) { A += '<p class="vc-erro"><b>' + l(p[E.sistema] || "Rede") + " não calculada.</b> " + l(E.texto) + "</p>"; });
A += '<div class="vc-conta">' + u.map(function (E) { return '<button type="button" data-vc="ver:' + E + '"' + (y.contagem[E] ? "" : " disabled") + ' title="Selecionar estes tubos">' + v._bola(E) + "<b>" + y.contagem[E] + "</b> " + (y.contagem[E] === 1 ? z[E] : t[E]).toLowerCase() + "</button>"; }).join("") + "</div>";
var B = v._selecionado(), C = B && y.trechos[B];
if (C) {
var D = v._tubos().filter(function (E) { return String(E.id) === B; })[0] || {};
A += '<section class="vc-tubo"><p>' + v._bola(C.estado) + "<b>" + l(p[C.sistema] || "Tubo") + " Ø" + l(D.dn) + "</b> " + z[C.estado].toLowerCase() + "</p>";
if (C.pm_kpa != null || C.pj_kpa != null) A += "<dl><dt>Montante</dt><dd>" + v._pressao(C.pm_kpa) + "</dd><dt>Jusante</dt><dd>" + v._pressao(C.pj_kpa) + "</dd>" + (C.v_ms != null ? "<dt>Velocidade</dt><dd>" + n(C.v_ms) + " m/s</dd>" : "") + "</dl>";
C.motivos.slice(0, 3).forEach(function (E) { A += '<p class="vc-motivo">' + l(E) + "</p>"; });
A += "</section>";
} else A += '<p class="vc-dica">Clique num tubo para ver a pressão e o motivo.</p>';
if (y.contagem.falha || y.contagem.limite) A += v._htmlSaidas();
if (x._html !== A) { x._html = A; x.innerHTML = A; }
},
_htmlSaidas: function () {
if (!v._sols) return '<section class="vc-saidas"><button type="button" class="vc-bt" data-vc="saidas">Ver como resolver</button></section>';
var x = v._sols, y = '<section class="vc-saidas"><b>Como resolver</b>', z = 0, A = {}, B = b(x.lista), C = B.filter(function (H) { return H.tipo === "dn" && !H.trecho && b(H.ops).length; })[0];
v._tubos().forEach(function (H) { A[String(H.id)] = H; });
function D(H, I, J, K, L) {
z++; y += "<div><span>" + (L ? '<button type="button" class="vc-link" data-vc="tubo:' + l(L) + '" title="Mostrar o tubo no desenho">' + l(H) + "</button>" : l(H)) + (I ? "<em>" + l(I) + "</em>" : "") + "</span>" +
(J ? '<button type="button" class="vc-bt" data-vc="' + J + '">' + l(K) + "</button>" : "") + "</div>";
}
function E(H) { return H != null && o(H) > 0.005; }
function F(H) { return E(H) ? "+" + n(o(H)) + " mca no ponto pior" : ""; }
function G(H, I) {
var J = H.trecho ? A[H.trecho] : null, K = J && H.ops[0].dn;
D(J ? "Tubo de Ø" + J.dn + " para Ø" + K : "Usar os diâmetros calculados (" + H.ops.length + (H.ops.length === 1 ? " tubo)" : " tubos)"), F(H.ganho_kpa), "sol:" + I, "Trocar", J ? H.trecho : null);
}
if (x.caixa) {
y += '<div><label>Subir a caixa <input data-vc-subir type="text" inputmode="decimal" value="' + n(v._subir) + '" aria-label="Quanto subir a caixa, em metros"> m<em>' + l(v._previsaoSubir()) + '</em></label><button type="button" class="vc-bt" data-vc="subir">' + (v._subir < 0 ? "Descer" : "Subir") + "</button></div>"; z++;
}
if (C) G(C, B.indexOf(C));
B.forEach(function (H, I) {
if (H === C || H.tipo === "subir") return;
if (H.tipo === "dn") { if (b(H.ops).length && (E(H.ganho_kpa) || !C)) G(H, I); }
else if (H.tipo === "curva") { if (b(H.ops).length) D("Trocar " + H.n + (H.n === 1 ? " joelho por curva longa" : " joelhos por curva longa"), F(H.ganho_kpa), "sol:" + I, "Trocar", H.trecho); }
else D(H.texto, "", null, "");
});
if (!z) y += "<p>Não achei uma troca pronta para este caso. Veja o motivo de cada tubo vermelho.</p>";
return y + "</section>";
},
_previsaoSubir: function () {
var x = v._calc && v._calc.resultado && v._calc.resultado.sistemas.agua_fria, y = x && x.pontoCritico, z = v._subir, A = y ? o(c(y.folga_kpa, null)) : null;
var B = "cerca de " + (z < 0 ? "−" : "+") + n(Math.abs(z)) + " mca em todos os pontos";
if (A == null) return B;
return B + (A + z >= 0 ? "" : "; o ponto pior precisa de +" + n(-A) + " mca");
},
_opSubir: function (x, y) { var z = b((v._estado() || {}).familias).filter(function (B) { return String(B.id) === String(x); })[0]; var A = z ? c(z.inst && z.inst.y != null ? z.inst.y : z.y, 0) : 0; return { op: "instancia", id: x, y: Math.round((A + y) * 10000) / 10000 }; },
_acao: function (x, y) {
var z = d(), A = v._C;
if (x === "fechar") return v.desligar();
if (x.indexOf("ver:") === 0) { var B = x.slice(4), C = Object.keys(A.trechos).filter(function (H) { return A.trechos[H].estado === B; }).map(function (H) { return "edit:" + H; }); if (C.length) z.selecionar(C, "trocar"); return v._desenharQuadro(); }
if (x.indexOf("tubo:") === 0) { z.selecionar(["edit:" + x.slice(5)], "trocar"); try { z.enquadrarUids(["edit:" + x.slice(5)]); } catch (H) {} return v._desenharQuadro(); }
if (x === "saidas") {
y.disabled = true; y.textContent = "Calculando…";
setTimeout(function () { if (!v.ligada) return; v._sols = f().solucoesDoDesenho(v._calc) || { lista: [] }; v._desenharQuadro(); }, 30);
return;
}
if (v._chaveModelo() !== v._feito) { j("O modelo mudou: espere o cálculo terminar."); return; }
if (x === "subir" && v._sols && v._sols.caixa) {
var D = v._sols.caixa.id, E = v._opSubir(D, v._subir), F = h();
return v._gravar((F && F.refazerBarAoMover && F.refazerBarAoMover(D, E)) || [E], "Caixa d'água " + (v._subir > 0 ? "subiu " : "desceu ") + n(Math.abs(v._subir)) + " m, com o barrilete. Confira a base de apoio dela.");
}
if (x.indexOf("sol:") === 0 && v._sols) { var G = b(v._sols.lista)[Number(x.slice(4))]; if (G && b(G.ops).length) return v._gravar(G.ops, G.tipo === "curva" ? "Curva longa no lugar do joelho." : "Diâmetro trocado."); }
},
_gravar: function (x, y) {
var z = false; try { z = d().editarLote({ op: "lote", id: "hid-vcalc-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(x)) }); } catch (A) { z = false; }
if (!z) { k("O editor recusou a mudança.", "erro"); return false; }
v._sols = null; v._velho(true); k(y + " Ctrl+Z desfaz.", "ok"); return true;
},
registrar: function (x) {
var y = a.BimRibbon; if (!y || !x || !y.acrescentar) return false;
y.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-vista-calculo", rotulo: "Vista de\ncálculo", icone: "alerta",
dica: "Mostra só o hidrossanitário, no 3D e na planta: verde passa, amarelo está no limite, vermelho não passa, cinza ainda não foi verificado. Mexeu na caixa, no diâmetro ou na conexão, o cálculo se refaz sozinho. Clique de novo para sair." }]);
try { var z = a.BimDisciplinas; if (z && z.declarar) z.declarar(["hid-vista-calculo"], "hidraulica"); } catch (A) {}
x["hid-vista-calculo"] = function () { v.alternar(); return true; };
return true;
},
_registrarTarde: function () {
try {
var x = a.BimRibbon, y = a.BimCmd; if (!x || !y || !x.aba || !x.aba("instalacoes") || (x.comando && x.comando("hid-vista-calculo"))) return false;
var z = {}; v.registrar(z); y.registrar(z);
var A = a.BimShell; if (A && A.pintarFita && A._raiz) A.pintarFita();
return true;
} catch (B) { return false; }
}
};
var w = ".vcalc{position:absolute;z-index:30;left:12px;bottom:44px;width:290px;max-height:min(60vh,460px);overflow:auto;background:var(--rv-painel-bg,#fff);color:var(--rv-painel-tx,#1d2733);border:1px solid var(--rv-linha,#c9d2dc);border-radius:8px;box-shadow:0 4px 16px rgba(20,35,55,.18);padding:10px 12px;font-size:12.5px;line-height:1.4}" +
".vcalc header{display:flex;align-items:center;justify-content:space-between;font-size:13.5px}.vcalc header button{border:0;background:none;color:inherit;font-size:18px;line-height:1;cursor:pointer;min-width:28px;min-height:28px}" +
".vcalc p{margin:4px 0}.vcalc i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:-1px}" +
".vc-conta{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;margin:4px 0}.vc-conta button{border:0;background:none;color:inherit;font:inherit;text-align:left;padding:4px 2px;cursor:pointer;border-radius:4px}.vc-conta button:disabled{opacity:.55;cursor:default}.vc-conta button:not(:disabled):hover{background:rgba(127,140,160,.16)}" +
".vcalc section{border-top:1px solid var(--rv-linha,#dde3ea);margin-top:6px;padding-top:6px}.vcalc dl{display:grid;grid-template-columns:auto 1fr;gap:1px 10px;margin:4px 0}.vcalc dt{opacity:.75}.vcalc dd{margin:0;font-variant-numeric:tabular-nums}" +
".vc-saidas>div{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:7px 0}.vc-saidas em{display:block;font-style:normal;font-weight:600}.vc-saidas input{width:52px;padding:3px 5px;font:inherit;border:1px solid var(--rv-linha,#c9d2dc);border-radius:4px;background:var(--rv-tela,#fff);color:inherit}" +
".vcalc .vc-link{border:0;background:none;padding:0;font:inherit;color:inherit;text-align:left;text-decoration:underline;text-underline-offset:2px;cursor:pointer}.vcalc input[data-vc-subir]{background:var(--rv-tela,#fff)!important;color:inherit!important}.vc-bt{font:inherit;padding:5px 10px;border:1px solid #1b67b3;background:#1b67b3;color:#fff;border-radius:5px;cursor:pointer;white-space:nowrap}.vc-bt:disabled{opacity:.6}.vcalc button:focus-visible,.vcalc input:focus-visible{outline:2px solid #1b67b3;outline-offset:2px}.vc-erro{color:var(--rv-erro,#b3261e)}.vc-dica,.vc-motivo{opacity:.85}.vcalc[data-velho=\"1\"]{opacity:.7}";
try { if (a.BimAnot && BimAnot.parte) BimAnot.parte({ nome: "hid-vista-calculo", ativo: function () { return false; }, fita: function (x) { return v.registrar(x); } }); } catch (x) {}
a.HidVistaCalcUI = v;
if (a.document && a.setTimeout) a.setTimeout(function () { v._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
