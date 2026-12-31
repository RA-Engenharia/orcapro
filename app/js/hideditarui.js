/*RA:ef43eeb8ee9cf69866ce9db7c6964c53:d6b29000016a52288f5e5ecff73d6e52*/
(function (a) {
"use strict";
function b(j) { return a[j] || null; }
function c(j) { return Array.isArray(j) ? j : []; }
function d(j) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(j); } catch (k) {} }
function e(j, k) { try { if (a.UI && a.UI.toast) a.UI.toast(j, k || "info"); } catch (l) {} }
function f(j) { return String(j == null ? "" : j).replace(/^edit:/, ""); }
var g = { porCima: true, destaque: true, cor: 0xff6d00, emissivo: 0xb34700 };
function h(j) { return String(Math.round(j * 1000) / 10).replace(".", ","); }
var i = {
VERSAO: 1, afastCm: null, compCm: 30,
ultimo: null, perguntar: null,
escolher: null,
_ativo: function () { var j = a.BimPrevia; if (!j || typeof j.hidro !== "function") return true; try { return !!j.hidro(); } catch (k) { return true; } },
_ctx: function () { var j = b("HidKitUI"); return j && j._ctx ? j._ctx() : null; },
_hist: function () { try { return a.BIM && a.BIM.editarOps ? a.BIM.editarOps() : []; } catch (j) { return []; } },
_trechoDe: function (j, k) { return j ? c(j.estado.instalacoes && j.estado.instalacoes.trechos).filter(function (l) { return String(l.id) === String(k); })[0] || null : null; },
_sel: function (j) {
var k = b("BIM"), l = []; try { l = (k && k.selecao ? k.selecao().uids : []) || []; } catch (m) { l = []; }
return l.map(f).filter(function (m, n, o) { return o.indexOf(m) === n && !!i._trechoDe(j, m); });
},
_pedir: function (j, k) {
if (typeof i.perguntar === "function") return i.perguntar(j, k);
try { return a.prompt ? a.prompt(j, String(k == null ? "" : k)) : null; } catch (l) { return null; }
},
_num: function (j) { if (j == null) return NaN; var k = Number(String(j).replace(",", ".").trim()); return isFinite(k) ? k : NaN; },
_aviso: function (j) { d(j); e(j, "aviso"); },
_abrir: function (j, k, l, m, n) {
var o = b("HidKitUI"); if (!o || !o._planoCorrigir) { i._aviso(k + ": a prévia do hidro não carregou."); return null; }
m = m || 1; var p = n || 0, q = l(p);
var r = q, s = 0;
while ((!q || !q.ok) && ++s < m) { p = (p + 1) % m; q = l(p); }
if (!q || !q.ok) { var t = (r && r.motivo) || "não foi possível."; i.ultimo = r; i._aviso(k + ": " + t); return null; }
i.ultimo = q;
var u = o._planoCorrigir(j, { ops: q.ops, textos: [q.mensagem], mudados: q.ids, apagados: q.apagados, restam: [] }, k);
u.prefixo = "hideditar";
c(q.avisos).forEach(function (v) { u.avisos.push({ texto: v, elementos: q.ids }); });
if (m > 1) {
u.opcoes = m; u.indice = p;
u.alternar = function () {
var v = p, w = null, x = 0;
do { v = (v + 1) % m; w = l(v); x++; } while ((!w || !w.ok) && x < m);
if (!w || !w.ok || v === p) { d(k + ": não há outra opção que sirva."); return false; }
var y = i._ctx() || j; i._abrir(y, k, l, m, v); return true;
};
}
if (o._plano) o.cancelarTracado();
o._plano = u; o._planoUids = [];
o._previa(u.ops); o._cardMostrar(u);
d("Prévia: " + q.mensagem + "." + (m > 1 ? " Tab troca a opção (" + (p + 1) + " de " + m + ")." : "") + " Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
return u;
},
dividir: function (j, k, l) {
var m = i._ctx(), n = b("HidEditar"); if (!m || !n) { i._aviso("Dividir tubo: abra o BIM."); return null; }
var o = f(j), p = i._trechoDe(m, o); if (!p) { i._aviso("Dividir tubo: selecione um tubo."); return null; }
var q;
if (l != null) { var r = Number(l); q = r < 0 ? { distancia: -r / 100, daPonta: "p2" } : { distancia: r / 100, daPonta: "p1" }; }
else if (k) q = { ponto: k };
else {
var s = i._pedir("Dividir o tubo " + o + " (tem " + h(p.comprimento) + " cm) a quantos cm da ponta inicial? (valor negativo conta da ponta final)", h(p.comprimento / 2));
if (s == null || s === "") return null;
var t = i._num(s); if (!isFinite(t) || t === 0) { i._aviso("Dividir tubo: informe os cm (maior que zero)."); return null; }
q = t < 0 ? { distancia: -t / 100, daPonta: "p2" } : { distancia: t / 100, daPonta: "p1" };
}
return i._abrir(m, "Dividir tubo " + o, function () { return n.dividir(m.estado, o, q, { avaliarFam: m.avaliarFam, ops: i._hist() }); }, 1);
},
unir: function (j, k) {
var l = i._ctx(), m = b("HidEditar"); if (!l || !m) { i._aviso("Unir tubos: abra o BIM."); return null; }
var n = i._sel(l), o = f(j), p = k != null ? f(k) : null;
if (!o && n.length) o = n[0];
if (p == null && n.length >= 2) p = n.filter(function (q) { return q !== o; })[0] || null;
if (!o) { i._aviso("Unir tubos: selecione os dois tubos (o 2º com Ctrl+clique) ou um tubo que encosta noutro."); return null; }
return i._abrir(l, "Unir tubos", function () { return m.unir(l.estado, o, p, { avaliarFam: l.avaliarFam }); }, 1);
},
estender: function () {
var j = i._ctx(), k = b("HidEditar"); if (!j || !k) { i._aviso("Estender até: abra o BIM."); return null; }
var l = i._sel(j); if (l.length < 2) { i._aviso("Estender até: selecione o tubo que cresce e, com Ctrl+clique, o tubo até onde ele vai; depois use Estender até."); return null; }
return i._abrir(j, "Estender " + l[0] + " até " + l[1], function () { return k.estender(j.estado, l[0], l[1], { avaliarFam: j.avaliarFam, ops: i._hist() }); }, 1);
},
desvio: function (j, k) {
var l = i._ctx(), m = b("HidEditar"); if (!l || !m) { i._aviso("Desvio 45°: abra o BIM."); return null; }
var n = f(j) || i._sel(l)[0], o = i._trechoDe(l, n); if (!o) { i._aviso("Desvio 45°: selecione um tubo deitado."); return null; }
if (typeof i.perguntar !== "function" && a.document && a.document.body) return i._desvioJanela(l, n, o, k);
var p = m._int.afastamentoPadrao(o), q = i.afastCm == null ? Math.round(p * 1000) / 10 : i.afastCm;
var r = i._pedir("Desvio de 45° no tubo " + n + ": afastamento do eixo, em cm (padrão: 2 raios + folga)", String(q).replace(".", ","));
if (r == null) return null;
var s = r === "" ? q : i._num(r); if (!isFinite(s) || !(s > 0)) { i._aviso("Desvio 45°: informe o afastamento em cm (maior que zero)."); return null; }
var t = i._pedir("Comprimento da parte deslocada (reta paralela), em cm", String(i.compCm).replace(".", ","));
if (t == null) return null;
var u = t === "" ? i.compCm : i._num(t); if (!isFinite(u) || !(u > 0)) { i._aviso("Desvio 45°: informe o comprimento em cm (maior que zero)."); return null; }
i.afastCm = s; i.compCm = u;
var v = o.sistema === "agua_fria" || o.sistema === "agua_quente";
var w = [["lateral", 1, "pelo lado A"], ["lateral", -1, "pelo lado B"]].concat(v ? [["cima", 1, "por cima"], ["baixo", 1, "por baixo"]] : []);
var x = k ? { ponto: k } : {};
return i._abrir(l, "Desvio de 45° — " + n, function (y) {
var z = w[y]; return m.desvio(l.estado, n, x, { modo: z[0], lado: z[1], afastamento: s / 100, comprimento: u / 100, avaliarFam: l.avaliarFam, ops: i._hist() });
}, w.length);
},
MODOS_DESVIO: [["lateral", 1, "Pelo lado A"], ["lateral", -1, "Pelo lado B"], ["cima", 1, "Por cima"], ["baixo", 1, "Por baixo"]],
_desvioSimular: function (j, k, l, m, n) {
var o = b("HidEditar"), p = i._trechoDe(j, k);
return i.MODOS_DESVIO.map(function (q) {
var r = o.desvio(j.estado, k, l ? { ponto: l } : {}, { modo: q[0], lado: q[1], afastamento: isFinite(m) ? m / 100 : undefined, comprimento: n / 100, avaliarFam: j.avaliarFam, ops: i._hist() });
var s = r.ok ? "" : r.motivo;
if (!r.ok && q[0] !== "lateral" && p && (p.sistema === "esgoto" || p.sistema === "pluvial")) s += " Por cima ou por baixo, um dos dois trechos a 45° teria de subir e o caimento deixaria de valer.";
return { modo: q[0], lado: q[1], rotulo: q[2], r: r, motivo: s };
});
},
_desvioFechar: function () {
var j = i._dv; i._dv = null; if (!j) return;
i._garras(true);
var k = b("HidKitUI"); if (k && k._previa) k._previa(null);
try { a.removeEventListener("keydown", j.tecla, true); } catch (l) {}
if (j.el && j.el.parentNode) j.el.parentNode.removeChild(j.el);
},
_garras: function (j) { var k = a.document; if (!k || !k.querySelectorAll) return; [].slice.call(k.querySelectorAll(".bim-inst-con")).forEach(function (l) { l.style.visibility = j ? "" : "hidden"; }); },
_nomeTubo: function (j) { var k = b("BimInst"), l = k && k.SISTEMAS ? k.SISTEMAS[j.sistema] : null; return (l && l.nome ? l.nome : String(j.sistema)) + " DN " + j.dn; },
_ladoNaTela: function (j, k) {
var l = Math.sqrt(Math.pow(j.p2.x - j.p1.x, 2) + Math.pow(j.p2.z - j.p1.z, 2)), m = k > 0 ? "Por um lado" : "Pelo outro lado";
if (!(l > 0)) return m;
var n = { x: (j.p1.x + j.p2.x) / 2, y: (j.p1.y + j.p2.y) / 2, z: (j.p1.z + j.p2.z) / 2 };
var o = { x: n.x - (j.p2.z - j.p1.z) / l * 0.3 * k, y: n.y, z: n.z + (j.p2.x - j.p1.x) / l * 0.3 * k };
var p = null, q = null, r = a.document;
try {
var s = r && r.querySelector ? r.querySelector('.bim-tela[data-ativa="1"]') : null, t = s ? s.getAttribute("data-vista") : null;
if (t && t !== "3d" && a.Bim2D && a.BimInstCon && BimInstCon.noDesenho) { var u = Bim2D.def(t); p = BimInstCon.noDesenho(u, n); q = BimInstCon.noDesenho(u, o); }
else if (a.BIM && BIM.telaDe) { p = BIM.telaDe(n.x, n.y, n.z); q = BIM.telaDe(o.x, o.y, o.z); }
} catch (x) {}
if (!p || !q) return m;
var v = q.x - p.x, w = q.y - p.y;
if (!(Math.abs(v) + Math.abs(w) > 0)) return m;
if (Math.abs(v) >= Math.abs(w)) return v < 0 ? "Pela esquerda" : "Pela direita";
if (t && t !== "3d") return w < 0 ? "Para o alto da folha" : "Para o pé da folha";
return w < 0 ? "Por trás" : "Pela frente";
},
_desvioJanela: function (j, k, l, m) {
var n = b("HidEditar"), o = b("HidKitUI"), p = a.document; if (!n || !o) { i._aviso("Desvio 45°: a prévia do hidro não carregou."); return null; }
if (o._plano) o.cancelarTracado();
i._desvioFechar();
var q = i.afastCm != null, r = q ? i.afastCm : Math.round(n._int.afastamentoPadrao(l) * 1000) / 10;
var s = p.createElement("div"); s.id = "hid-desvio"; s.setAttribute("role", "dialog"); s.setAttribute("aria-label", "Desvio de 45°");
s.style.cssText = "position:fixed;right:16px;top:170px;z-index:100000;width:min(320px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:var(--rv-painel-bg,var(--card,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));border:1px solid var(--rv-linha-forte,#b4b4b4);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.22);padding:10px 12px;font-size:12.5px";
var t = function (C, D, E) { return '<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:6px">' + D + '<input type="text" inputmode="decimal" data-dv-campo="' + C + '" value="' + String(E).replace(".", ",") + '" style="width:72px;text-align:right;padding:3px 6px;font:inherit"></label>'; };
s.innerHTML = '<div style="font-weight:700;margin-bottom:6px">Desvio de 45° — ' + String(i._nomeTubo(l)).replace(/[<>&"]/g, "") + '</div><div data-dv="modos" style="display:grid;grid-template-columns:1fr 1fr;gap:6px"></div>' +
t("af", "Afastamento do eixo (cm)", r) + t("cp", "Parte deslocada (cm)", i.compCm) +
'<div data-dv="texto" aria-live="polite" style="margin-top:8px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px"><button type="button" class="btn btn-sm" data-dv="cancelar">Cancelar</button><button type="button" class="btn btn-sm btn-primary" data-dv="aplicar">Aplicar</button></div>';
p.body.appendChild(s);
var u = { el: s, c: j, id: k, ponto: m, idx: 0, lista: [], t: null };
var v = i._nomeTubo(l), w = v.charAt(0).toLowerCase() + v.slice(1), x = { A: i._ladoNaTela(l, 1), B: i._ladoNaTela(l, -1) };
var y = function (C) {
return String(C).replace("; Tab troca de lado", "").replace(/pelo lado ([AB])/g, function (D, E) { return x[E].toLowerCase(); })
.split("tubo " + k + " ").join("tubo de " + w + " ").split("tubo " + k + ":").join("tubo de " + w + ":");
};
var z = function (C) { return s.querySelector(C); };
var A = function () {
var C = i._num(z('[data-dv-campo="af"]').value), D = i._num(z('[data-dv-campo="cp"]').value), E = z('[data-dv="modos"]'), F = z('[data-dv="texto"]');
E.innerHTML = ""; F.textContent = ""; u.lista = [];
if (!q) C = NaN;
if ((q && !(C > 0)) || !(D > 0)) { o._previa(null); F.textContent = "Informe o afastamento e a parte deslocada em cm (maior que zero)."; z('[data-dv="aplicar"]').disabled = true; return; }
if (q) i.afastCm = C;
i.compCm = D;
u.lista = i._desvioSimular(u.c, k, m, C, D);
if (!u.lista[u.idx].r.ok) { for (var G = 0; G < u.lista.length; G++) if (u.lista[G].r.ok) { u.idx = G; break; } }
var H = {};
x = { A: i._ladoNaTela(l, 1), B: i._ladoNaTela(l, -1) };
u.lista.forEach(function (K, L) { if (K.modo === "lateral") K.rotulo = x[K.lado > 0 ? "A" : "B"]; });
u.lista.forEach(function (K, L) {
var M = p.createElement("button"); M.type = "button"; M.className = "btn btn-sm" + (L === u.idx && K.r.ok ? " btn-primary" : ""); M.setAttribute("data-dv-modo", K.modo + (K.modo === "lateral" ? (K.lado > 0 ? "A" : "B") : ""));
M.textContent = K.rotulo; M.setAttribute("aria-pressed", L === u.idx && K.r.ok ? "true" : "false");
if (!K.r.ok) { var N = y(K.motivo); M.disabled = true; M.title = N; M.style.opacity = ".45"; (H[N] = H[N] || []).push(K.rotulo); }
M.addEventListener("click", function () { u.idx = L; A(); });
var O = function (Q) { return function () { if (Q.r.ok) o._previa(Q.r.ops, g); }; };
var P = function () { var Q = u.lista[u.idx]; if (Q && Q.r.ok) o._previa(Q.r.ops, g); };
M.addEventListener("mouseenter", O(K)); M.addEventListener("focus", O(K)); M.addEventListener("mouseleave", P); M.addEventListener("blur", P);
E.appendChild(M);
});
var I = u.lista[u.idx];
if (!q && I.r.ok) z('[data-dv-campo="af"]').value = String(Math.round(I.r.afastamento * 1000) / 10).replace(".", ",");
var J = function (K, L) { var M = p.createElement("div"); M.style.marginTop = "4px"; if (L) M.style.color = L; M.textContent = K; F.appendChild(M); };
if (I.r.ok) { J(y(I.r.mensagem) + "."); c(I.r.avisos).forEach(function (K) { J(y(K), "var(--erro,#b42318)"); }); o._previa(I.r.ops, g); }
else o._previa(null);
Object.keys(H).forEach(function (K) { J(H[K].join(" e ") + ": " + K, "var(--texto-fraco,#5b6b7c)"); });
z('[data-dv="aplicar"]').disabled = !I.r.ok;
};
var B = function () {
var C = u.lista[u.idx]; if (!C || !C.r.ok) return false;
var D = C.r, E = i._ctx() || u.c, F = o._planoCorrigir(u.c, { ops: D.ops, textos: [y(D.mensagem)], mudados: D.ids, apagados: D.apagados, restam: [] }, "Desvio de 45° — " + v);
F.prefixo = "hideditar"; i.ultimo = D; i._desvioFechar(); o._plano = F; o._planoUids = [];
o.aplicarTracado(); return !!E;
};
u.tecla = function (C) {
if (C.key === "Escape") { C.preventDefault(); C.stopImmediatePropagation(); i._desvioFechar(); d("Desvio cancelado: nada mudou."); }
else if (C.key === "Enter" && !(C.target && C.target.tagName === "BUTTON")) { C.preventDefault(); C.stopImmediatePropagation(); B(); }
};
a.addEventListener("keydown", u.tecla, true);
s.addEventListener("input", function (C) { if (C.target && C.target.getAttribute("data-dv-campo") === "af") q = true; if (u.t) clearTimeout(u.t); u.t = setTimeout(A, 250); });
z('[data-dv="cancelar"]').addEventListener("click", function () { i._desvioFechar(); d("Desvio cancelado: nada mudou."); });
z('[data-dv="aplicar"]').addEventListener("click", B);
i._dv = u; i._garras(false); A();
return u;
},
alinhar: function () {
var j = i._ctx(), k = b("HidEditar"); if (!j || !k) { i._aviso("Alinhar cota: abra o BIM."); return null; }
var l = i._sel(j); if (l.length < 2) { i._aviso("Alinhar cota: selecione os tubos de água e, por último (Ctrl+clique), o tubo de referência; depois use Alinhar cota."); return null; }
var m = l[l.length - 1], n = l.slice(0, l.length - 1), o = ["centro", "topo", "fundo"], p = ["pelo eixo", "pelo topo", "pelo fundo"];
return i._abrir(j, "Alinhar cota ao " + m, function (q) { return k.alinharCota(j.estado, n, m, { modo: o[q], avaliarFam: j.avaliarFam }); }, 3);
},
inspecao: function (j, k) {
var l = i._ctx(), m = b("HidEditar"); if (!l || !m) { i._aviso("Ponto de inspeção: abra o BIM."); return null; }
var n = f(j) || i._sel(l)[0], o = i._trechoDe(l, n); if (!o) { i._aviso("Ponto de inspeção: selecione um tubo de esgoto deitado."); return null; }
var p = k ? { ponto: k } : {};
return i._abrir(l, "Ponto de inspeção — " + n, function () { return m.inspecao(l.estado, n, p, { avaliarFam: l.avaliarFam }); }, 1);
},
_selPecas: function (j) {
var k = b("BIM"), l = []; try { l = (k && k.selecao ? k.selecao().uids : []) || []; } catch (q) { l = []; }
var m = (j && j.estado.instalacoes) || {}, n = c(m.pecas).map(function (q) { return String(q.id); }), o = c(j && j.estado.familias).map(function (q) { return String(q.id); });
var p = l.map(f).filter(function (q, r, s) { return s.indexOf(q) === r && !i._trechoDe(j, q); });
return p.filter(function (q) {
if (n.indexOf(q) >= 0) return true;
if (o.indexOf(q) >= 0) return i._conectoresDe(j, q).length > 0;
return /^cx/.test(q) && !!i._conexaoDe(j, q);
});
},
_conectoresDe: function (j, k) {
var l = b("BimInst"); if (!l || !l.conectoresDoEstado) return [];
var m = []; try { m = l.conectoresDoEstado(j.estado, j.avaliarFam) || []; } catch (n) { m = []; }
return m.filter(function (n) { return String(n.famInst) === String(k) && n.sistema && ((l.SISTEMAS || {})[n.sistema] || {}).grupo !== "eletrica"; });
},
_conexaoDe: function (j, k) {
var l = b("BimInstUI"), m = b("BimInst"), n = l ? l._ultimaRede : null;
if (!n && m && m.rede) { try { n = m.rede(j.estado, j.avaliarFam); } catch (o) { n = null; } }
return n ? c(n.conexoes).filter(function (o) { return String(o.id) === String(k); })[0] || null : null;
},
_semBoca: function (j, k) {
var l = b("HidBocas"), m = (j && j.estado.instalacoes) || {}, n = c(m.pecas).filter(function (p) { return String(p.id) === String(k); })[0];
if (!n) return false;
if (!l || !l.bocas) return false;
var o = []; try { o = l.bocas(j.estado, n) || []; } catch (p) { o = []; }
if (o.length) return false;
i._aviso("Unir à conexão: a peça " + k + " não tem bocas de catálogo (a caixa de inspeção 600/300 não tem). Para a cota dela use Ajustar caixa ao tubo (AJ).");
return true;
},
_arm: null,
_desarmar: function (j) {
var k = i._arm; i._arm = null; if (!k) return;
try { clearInterval(k.timer); } catch (l) {}
try { if (k.doc) k.doc.removeEventListener("keydown", k.tecla, true); } catch (l) {}
if (j) d(j);
},
_armar: function (j) {
i._desarmar();
var k = { conexao: j || null, doc: a.document || null };
k.t0 = Date.now();
k.tecla = function (l) { if (l && (l.key === "Escape" || l.keyCode === 27)) i._desarmar("Unir à conexão cancelado."); };
try { if (k.doc) k.doc.addEventListener("keydown", k.tecla, true); } catch (l) {}
k.passo = function () {
var l = i._ctx(); if (!l) { i._desarmar("Unir à conexão: abra o BIM."); return; }
if (Date.now() - k.t0 > 180000) { i._desarmar("Unir à conexão: tempo esgotado (3 min) — comece de novo."); return; }
var m = i._selPecas(l), n = i._sel(l);
if (!k.conexao) {
if (m.length === 1 && !n.length) { if (i._semBoca(l, m[0])) { i._desarmar(); return; } k.conexao = m[0]; d("Elemento " + k.conexao + " fixo (estático). Agora clique no TUBO que vem até ele. Esc cancela."); }
return;
}
if (n.length >= 1) { var o = k.conexao, p = n[0]; i._desarmar(); i.unirConexao(o, p); }
};
k.timer = setInterval(k.passo, 150);
i._arm = k;
d(j ? "Elemento " + j + " fixo (estático). Agora clique no TUBO que vem até ele. Esc cancela." : "Unir à conexão: clique na caixa, ralo, conexão ou aparelho (fica estático); depois no TUBO. Esc cancela.");
return k;
},
_escolher: function (j, k) {
var l = c(j.opcoes);
if (typeof i.escolher === "function") { var m = null; try { m = i.escolher(j); } catch (A) { m = null; } k(m == null ? null : String(m)); return; }
var n = a.document, o = a.JanelasFlut;
if (!n || !o || typeof o.abrir !== "function") {
var p = l.map(function (A) { return String(A.texto || "").split(" ")[0].toUpperCase(); });
var q = i._pedir(j.mensagem + "\n\n" + l.map(function (A) { return A.texto; }).join("\n") + "\n\nDigite " + p.join(", ") + ". Cancelar não faz nada.", "");
if (q == null) { k(null); return; }
var r = p.indexOf(String(q).trim().toUpperCase());
if (r < 0 || !l[r] || !l[r].ok) { i._aviso("Unir à conexão: responda " + p.join(", ") + " (a opção que dá)."); k(null); return; }
k(l[r].modo); return;
}
i._fecharDialogo();
var s = false, t = null;
var u = function (A) { if (A && (A.key === "Escape" || A.keyCode === 27)) { try { A.stopPropagation(); } catch (B) {} v(null); } };
function v(A) { if (s) return; s = true; try { a.removeEventListener("keydown", u, true); } catch (C) {} var B = t; t = null; i._dlg = null; try { if (B && o.fechar) o.fechar("hid-unirconexao-escolha"); } catch (C) {} k(A); }
function w(A) { return String(A == null ? "" : A).replace(/[&<>"]/g, function (B) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[B]; }); }
if (!n.getElementById("hu-ab-css")) {
var x = n.createElement("style"); x.id = "hu-ab-css";
x.textContent = ".hu-ab{outline:none;padding:4px 2px}.hu-ab p{margin:0 0 10px}.hu-ab .hu-op{display:block;width:100%;text-align:left;white-space:normal;margin:0 0 8px;line-height:1.35}" +
".hu-ab .hu-op[disabled]{opacity:.55;cursor:not-allowed}.hu-ab .hu-bt{display:flex;justify-content:flex-end;margin-top:4px}";
n.head.appendChild(x);
}
var y = '<div class="hu-ab" tabindex="-1" data-hu-ab><p>' + w(j.mensagem) + "</p>" +
l.map(function (A) { return '<button type="button" class="btn hu-op" data-hu-modo="' + w(A.modo) + '"' + (A.ok ? "" : ' disabled aria-disabled="true"') + ">" + w(A.texto) + "</button>"; }).join("") +
'<div class="hu-bt"><button type="button" class="btn ghost" data-hu-cancelar>Cancelar</button></div></div>';
t = o.abrir({ tipo: "hid-unirconexao-escolha", id: "hid-unirconexao-escolha", titulo: "Unir à conexão — escolha", html: y, largura: 540, destacavel: false, aoFechar: function () { v(null); } });
if (!t) { k(null); return; }
a.addEventListener("keydown", u, true);
if (s) { try { a.removeEventListener("keydown", u, true); } catch (A) {} return; }
i._dlg = t;
t.addEventListener("click", function (A) {
var B = A.target && A.target.closest ? A.target.closest("button") : null; if (!B || B.disabled) return;
if (B.hasAttribute("data-hu-cancelar")) { v(null); return; }
var C = B.getAttribute("data-hu-modo"); if (C) v(C);
});
t.addEventListener("keydown", function (A) {
if (A.key !== "Enter" && A.keyCode !== 13) return;
var B = A.target && A.target.tagName ? String(A.target.tagName).toLowerCase() : "";
if (B !== "button") A.preventDefault();
A.stopPropagation();
}, true);
var z = t.querySelector("[data-hu-ab]"); try { if (z && z.focus) z.focus(); } catch (A) {}
d("Unir à conexão: escolha A ou B na janela. Esc cancela.");
},
_dlg: null,
_fecharDialogo: function () {
var j = i._dlg; if (!j) return;
try { if (a.JanelasFlut && a.JanelasFlut.fechar) a.JanelasFlut.fechar("hid-unirconexao-escolha"); } catch (k) {}
i._dlg = null;
},
unirConexao: function (j, k) {
var l = i._ctx(), m = b("HidEditar"); if (!l || !m) { i._aviso("Unir à conexão: abra o BIM."); return null; }
j = f(j); k = f(k);
var n = function (s, t, u) { return { modo: t || "auto", boca: u || null, avaliarFam: s.avaliarFam, ops: i._hist() }; };
function o(s, t, u) {
return i._abrir(s, "Unir à conexão " + j, function () { return m.unirConexao(s.estado, j, k, n(s, t, u)); }, 1);
}
var p = m.unirConexao(l.estado, j, k, n(l, "auto"));
if (!(p && p.pergunta)) return o(l, "auto", null);
var q = null, r = p.boca;
i._escolher(p, function (s) {
if (s == null) { d("Unir à conexão: cancelado."); return; }
var t = i._ctx(); if (!t) { i._aviso("Unir à conexão: abra o BIM."); return; }
q = o(t, s, r);
});
return q;
},
unirConexaoFita: function () {
var j = i._ctx(); if (!j) { i._aviso("Unir à conexão: abra o BIM."); return true; }
var k = i._selPecas(j), l = i._sel(j);
if (k.length === 1 && i._semBoca(j, k[0])) return true;
if (k.length === 1 && l.length === 1) { i.unirConexao(k[0], l[0]); return true; }
i._armar(k.length === 1 ? k[0] : null); return true;
},
fita: function (j) {
var k = i._ctx(); if (!k) return false;
var l = i._sel(k);
if (j === "estender") { i.estender(); return true; }
if (j === "alinhar") { i.alinhar(); return true; }
if (j === "unir") { i.unir(null, null); return true; }
if (j === "unirconexao") return i.unirConexaoFita();
if (!l.length) { i._aviso("Selecione um tubo antes (aba Tubo › Editar)."); return true; }
if (j === "dividir") i.dividir(l[0]);
else if (j === "desvio") i.desvio(l[0]);
else if (j === "inspecao") i.inspecao(l[0]);
else return false;
return true;
},
temTuboDeitado: function () {
var j = b("BIM"), k = []; try { k = (j && j.selecao ? j.selecao().uids : []) || []; } catch (m) { k = []; }
if (!k.length) return false;
var l = i._ctx(); if (!l) return false;
return k.some(function (m) { var n = i._trechoDe(l, f(m)); return !!n && !n.vertical && !/^(eletrica|ar|frigorigeno|bandeja)$/.test(n.sistema); });
},
registrar: function (j, k) {
k = k || a.BimRibbon; if (!k || !j) return false;
var l = "hid-desvio45";
if (!(k.comando && k.comando(l))) try {
k.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: l, rotulo: "Desvio 45°", icone: "angulo",
dica: "Com um tubo deitado selecionado: desvia de um obstáculo com 45° + reta paralela + 45°. Abre a janela com lado A, lado B, por cima e por baixo, as medidas para digitar e a prévia; Enter aplica, um Ctrl+Z desfaz." }]);
} catch (n) {}
j[l] = function () { i.fita("desvio"); return true; };
try { var m = a.BimDisciplinas; if (m && m.declarar) m.declarar([l], "hidraulica"); } catch (n) {}
return true;
},
_registrarTarde: function () {
try {
var j = a.BimRibbon, k = a.BimCmd; if (!j || !k || !j.aba || !j.aba("instalacoes") || (j.comando && j.comando("hid-desvio45"))) return false;
var l = {}; i.registrar(l, j); k.registrar(l);
var m = a.BimShell; if (m && m.pintarFita && m._raiz) m.pintarFita();
return true;
} catch (n) { return false; }
},
itensMenu: function (j) {
j = j || {}; if (!j.uid || !i._ativo()) return [];
var k = i._ctx(); if (!k) return [];
var l = f(j.uid), m = i._trechoDe(k, l), n = b("HidEditar"); if (!m || !n) return [];
if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(m.sistema)) return [];
var o = i._sel(k), p = o.indexOf(l) >= 0 ? o.length : 1, q = [];
q.push({ id: "hid-ed-dividir", rotulo: j.ponto ? "Dividir tubo aqui" : "Dividir tubo…", fn: function () { i.dividir(l, j.ponto || null); } });
q.push({ id: "hid-ed-unir", rotulo: p >= 2 ? "Unir os tubos selecionados" : "Unir com o tubo vizinho", fn: function () { i.unir(l, null); } });
if (p >= 2 && o.indexOf(l) === 0) q.push({ id: "hid-ed-estender", rotulo: "Estender até o outro tubo selecionado", fn: function () { i.estender(); } });
if (!m.vertical) q.push({ id: "hid-ed-desvio", rotulo: "Desvio de 45°…", fn: function () { i.desvio(l, j.ponto || null); } });
if (p >= 2) q.push({ id: "hid-ed-alinhar", rotulo: "Alinhar cota (referência: o último selecionado)", fn: function () { i.alinhar(); } });
var r = i._selPecas(k); if (r.length === 1 && !m.vertical) q.push({ id: "hid-ed-unirconexao", rotulo: "Unir à conexão " + r[0], fn: function () { i.unirConexao(r[0], l); } });
if (m.sistema === "esgoto" && !m.vertical) q.push({ id: "hid-ed-inspecao", rotulo: "Ponto de inspeção (tê)", fn: function () { i.inspecao(l, j.ponto || null); } });
return q;
}
};
(function j() {
var k = a.HidKitUI; if (!k || k._hidDesvioEmbrulho) return;
k._hidDesvioEmbrulho = true;
var l = k.registrar;
if (typeof l === "function") k.registrar = function (m, n) { var o = l.apply(this, arguments); try { i.registrar(m, n); } catch (p) {} return o; };
})();
a.HidEditarUI = i;
if (a.document && a.setTimeout) a.setTimeout(function () { i._registrarTarde(); }, 0);
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
