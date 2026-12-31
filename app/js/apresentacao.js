/*RA:eeb4b87aab82093058d7587e975075b5:57245c47a0fa13db7c0c3b181d6cb77a*/
(function (a) {
"use strict";
var b = 14;
var c = ["janeiro", "fevereiro", "março", "abril", "maio", "junho",
"julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function d(n) {
if (typeof n === "number") return isFinite(n) ? n : 0;
if (n == null) return 0;
var o = String(n).trim();
if (!o) return 0;
o = o.replace(/[^0-9.,\-]/g, "");
if (!o) return 0;
var p = o.indexOf(",") > -1, q = o.indexOf(".") > -1;
if (p && q) {
if (o.lastIndexOf(",") > o.lastIndexOf(".")) o = o.replace(/\./g, "").replace(",", ".");
else o = o.replace(/,/g, "");
} else if (p) {
o = (o.match(/,/g) || []).length > 1 ? o.replace(/,/g, "") : o.replace(",", ".");
} else if (q && (o.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(o)) o = o.replace(/\./g, "");
else { var r = o.lastIndexOf("."); o = o.slice(0, r).replace(/\./g, "") + "." + o.slice(r + 1); }
} else if (q && /^-?\d{1,3}(\.\d{3})+$/.test(o) && !/^-?0\./.test(o)) {
o = o.replace(/\./g, "");
}
var s = parseFloat(o);
return isFinite(s) ? s : 0;
}
function e(n) {
return String(n == null ? "" : n)
.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function f(n, o) {
o = (o == null) ? 2 : o;
n = d(n);
var p = n < 0 ? "-" : "";
var q = Math.abs(n).toFixed(o);
var r = q.split(".");
var s = r[0], t = r.length > 1 ? r[1] : "";
var u = "";
while (s.length > 3) { u = "." + s.slice(-3) + u; s = s.slice(0, -3); }
return p + s + u + (t ? "," + t : "");
}
function g(n) { return "R$ " + f(n, 2); }
function h(n) { return Math.round(d(n) * 100) / 100; }
function i(n, o) { return d(n) * (1 + d(o) / 100); }
function j(n) {
n = n || new Date();
return n.getDate() + " de " + c[n.getMonth()] + " de " + n.getFullYear();
}
function k(n) {
if (n == null) return "";
if (typeof n === "object") return String(n.nome || "");
return String(n);
}
function l(n, o) {
if (!n || typeof n !== "object") return "";
for (var p = 0; p < o.length; p++) {
var q = n[o[p]];
if (q != null && String(q).trim() !== "") return String(q);
}
return "";
}
var m = {
slides: function (n, o, p, q) {
n = n || {};
o = o || {};
var r = d(n.bdi && n.bdi.percentual);
var s = Array.isArray(n.etapas) ? n.etapas : [];
var t = [], u = 0, v = 0, w = 0;
if (q && q.etapas) {
for (var x = 0; x < q.etapas.length; x++) {
var y = q.etapas[x] || {};
t.push({ codigo: y.codigo, nome: y.nome, custo: d(y.custoDireto), preco: d(y.precoVenda), opcional: !!y.opcional });
}
u = d(q.custoDireto);
v = d(q.precoVenda);
w = d(q.bdiValor);
if (q.pct != null) r = d(q.pct);
} else {
s.forEach(function (Y) {
if (!Y) return;
var Z = 0;
(Array.isArray(Y.itens) ? Y.itens : []).forEach(function (_) {
if (_) Z += d(_.quantidade) * d(_.custoUnitario);
});
t.push({ codigo: Y.codigo, nome: Y.nome, custo: Z, preco: i(Z, r), opcional: !!Y.opcional });
u += Z;
});
v = i(u, r);
w = v - u;
}
var z = false, A = 0, B = 0, C = 0;
for (var D = 0; D < t.length; D++) {
if (t[D].opcional) { z = true; A += t[D].custo; B += t[D].preco; }
}
if (z) {
var E, F;
if (q && q.precoObrigatorio != null) {
F = d(q.precoObrigatorio);
C = d(q.precoOpcional);
E = q.custoOpcional != null ? d(q.custoOpcional) : A;
} else {
C = B;
F = v - B;
E = A;
}
u = h(u - E);
v = h(F);
w = h(v - u);
}
var G = z ? t.filter(function (Y) { return !Y.opcional; }) : t;
var H = z ? t.filter(function (Y) { return Y.opcional; }) : [];
var I = [];
var J = k(n.cliente), K = k(n.obra);
var L = '<div class="ap-capa">' +
(o.logoHTML ? '<div class="ap-logo">' + o.logoHTML + "</div>" : "") +
(o.nome ? '<div class="ap-emp">' + e(o.nome) + "</div>" : "") +
'<h1 class="ap-titulo">' + e(n.nome || "Orçamento de Obra") + "</h1>" +
((J || K)
? '<div class="ap-sub">' + e(J) + (J && K ? " · " : "") + e(K) + "</div>"
: "") +
'<div class="ap-meta">' + (n.numero ? "Proposta " + e(n.numero) + " · " : "") +
j() + "</div>" +
"</div>";
I.push({ id: "capa", titulo: "Capa", html: L });
var M = '<h2 class="ap-h2">Investimento</h2>' +
'<div class="ap-nums">' +
'<div class="ap-num"><div class="ap-num-rotulo">Custo direto</div>' +
'<div class="ap-num-valor">' + g(u) + "</div></div>" +
'<div class="ap-num"><div class="ap-num-rotulo">BDI ' + f(r, 2) + "%</div>" +
'<div class="ap-num-valor">' + g(w) + "</div></div>" +
'<div class="ap-num ap-venda"><div class="ap-num-rotulo">Preço de venda</div>' +
'<div class="ap-num-valor">' + g(v) + "</div></div>" +
"</div>" +
(C > 0 ? '<div class="ap-opc">+ Adicionais opcionais: ' + g(C) + " — não incluídos no preço de venda</div>" : "") +
(p ? '<div class="ap-bases">Bases de preço: ' + e(p) + "</div>" : "");
I.push({ id: "numeros", titulo: "Investimento", html: M });
if (G.length) {
var N = [];
for (var O = 0; O < G.length; O += b) N.push(G.slice(O, O + b));
N.forEach(function (Y, Z) {
var _ = N.length > 1 ? "Etapas (" + (Z + 1) + "/" + N.length + ")" : "Etapas";
var $ = "";
Y.forEach(function (ba) {
var ca = (ba.preco != null) ? ba.preco : i(ba.custo, r);
var da = v > 0 ? (ca / v) * 100 : 0;
$ += '<tr data-pct="' + da.toFixed(4) + '">' +
'<td class="ap-cod">' + e(ba.codigo) + "</td>" +
"<td>" + e(ba.nome) + "</td>" +
'<td class="ap-dir">' + g(ba.custo) + "</td>" +
'<td class="ap-dir">' + g(ca) + "</td>" +
'<td class="ap-dir">' + f(da, 1) + "%</td></tr>";
});
var aa = '<h2 class="ap-h2">' + e(_) + "</h2>" +
'<table class="ap-tbl"><thead><tr>' +
"<th>Código</th><th>Etapa</th>" +
'<th class="ap-dir">Custo direto</th><th class="ap-dir">Preço c/ BDI</th>' +
'<th class="ap-dir">% do total</th>' +
"</tr></thead><tbody>" + $ + "</tbody></table>";
I.push({ id: N.length > 1 ? "etapas-" + (Z + 1) : "etapas", titulo: _, html: aa });
});
}
if (H.length) {
var P = [];
for (var Q = 0; Q < H.length; Q += b) P.push(H.slice(Q, Q + b));
P.forEach(function (Y, Z) {
var _ = P.length > 1 ? "Adicionais opcionais (" + (Z + 1) + "/" + P.length + ")" : "Adicionais opcionais";
var $ = "";
Y.forEach(function (ca) {
$ += '<tr data-opcional="1">' +
'<td class="ap-cod">' + e(ca.codigo) + "</td>" +
"<td>" + e(ca.nome) + "</td>" +
'<td class="ap-dir">' + g(ca.custo) + "</td>" +
'<td class="ap-dir">' + g(ca.preco) + "</td></tr>";
});
var aa = Z === P.length - 1
? '<tfoot><tr><td colspan="3">Total dos adicionais</td><td class="ap-dir">' + g(C) + "</td></tr></tfoot>"
: "";
var ba = '<h2 class="ap-h2">' + e(_) + "</h2>" +
'<div class="ap-opc-nota">Orçados à parte — não incluídos no preço de venda.</div>' +
'<table class="ap-tbl"><thead><tr>' +
"<th>Código</th><th>Etapa</th>" +
'<th class="ap-dir">Custo direto</th><th class="ap-dir">Preço c/ BDI</th>' +
"</tr></thead><tbody>" + $ + "</tbody>" + aa + "</table>";
I.push({ id: P.length > 1 ? "adicionais-" + (Z + 1) : "adicionais", titulo: _, html: ba });
});
}
var R = l(n.comercial, ["prazoExecucao", "prazo"]);
var S = l(n.comercial, ["condicoesPagamento", "pagamento"]);
var T = l(n.comercial, ["validadeProposta", "validade"]);
if (R || S || T) {
var U = "";
if (R) U += '<div class="ap-cond"><div class="ap-cond-rotulo">Prazo de execução</div>' +
'<div class="ap-cond-txt">' + e(R) + "</div></div>";
if (S) U += '<div class="ap-cond"><div class="ap-cond-rotulo">Condições de pagamento</div>' +
'<div class="ap-cond-txt">' + e(S) + "</div></div>";
if (T) U += '<div class="ap-cond"><div class="ap-cond-rotulo">Validade da proposta</div>' +
'<div class="ap-cond-txt">' + e(T) + "</div></div>";
I.push({
id: "condicoes", titulo: "Condições Comerciais",
html: '<h2 class="ap-h2">Condições Comerciais</h2><div class="ap-conds">' + U + "</div>"
});
}
var V = T ? String(T).match(/(\d+)\s*dias?/i) : null;
var W = "";
if (V) W = "Proposta válida por " + V[1] + " dias.";
else if (T) W = "Validade: " + e(T);
var X = '<div class="ap-fech">' +
'<div class="ap-fech-obrigado">Obrigado.</div>' +
(W ? '<div class="ap-fech-validade">' + W + "</div>" : "") +
((o.nome || o.contato)
? '<div class="ap-fech-emp">' + e(o.nome || "") +
(o.nome && o.contato ? " · " : "") + e(o.contato || "") + "</div>"
: "") +
'<div class="ap-fech-msg">À disposição para ajustarmos o que for preciso.</div>' +
"</div>";
I.push({ id: "fechamento", titulo: "Fechamento", html: X });
return I;
},
abrir: function (n) {
if (typeof document === "undefined") return null;
this._injetarCss();
if (this._atual && this._atual.fechar) { try { this._atual.fechar(); } catch (N) {} }
var o = {};
try {
if (typeof a.Empresa !== "undefined" && a.Empresa.dados) {
var p = a.Empresa.dados() || {};
o.nome = p.nome || "";
o.contato = p.contato || "";
if (a.Empresa.logo && a.Empresa.logo()) o.logoHTML = a.Empresa.logoHTML(110);
}
} catch (N) {}
try {
if (!o.nome && typeof a.Auth !== "undefined" && a.Auth.usuario && a.Auth.usuario()) {
o.nome = (a.Empresa && a.Empresa.nomeDoc && a.Empresa.nomeDoc()) ||
a.Auth.usuario().empresa || "";
}
} catch (N) {}
var q = "";
try {
if (typeof a.Orcamento !== "undefined" && a.Orcamento.basesUsadasTexto) {
q = a.Orcamento.basesUsadasTexto(n);
var r = a.Orcamento.ressalvaBasesTexto ? a.Orcamento.ressalvaBasesTexto(n) : "";
if (r) q += " — " + r;
}
} catch (N) {}
var s = null;
try {
if (typeof a.Orcamento !== "undefined" && a.Orcamento.calcular) {
var t = a.Orcamento.totais(n), u = a.Orcamento.sintetico(n);
s = {
custoDireto: t.custoDireto, bdiValor: t.bdiValor, precoVenda: t.precoVenda,
precoObrigatorio: t.precoObrigatorio, precoOpcional: t.precoOpcional,
custoOpcional: a.Orcamento.calcular(n).custoOpcional,
pct: t.bdiPercentual, etapas: u
};
}
} catch (N) { s = null; }
var v = this.slides(n, o, q, s);
var w = v.length, x = 0;
var y = document.createElement("div");
y.className = "apres-overlay";
var z = "";
for (var A = 0; A < w; A++) {
z += '<section class="apres-slide' + (A === 0 ? " on" : "") +
'" data-id="' + e(v[A].id) + '">' + v[A].html + "</section>";
}
y.innerHTML =
'<div class="apres-palco">' + z + "</div>" +
'<button type="button" class="apres-nav apres-ant" aria-label="Slide anterior">&lsaquo;</button>' +
'<button type="button" class="apres-nav apres-prox" aria-label="Próximo slide">&rsaquo;</button>' +
'<div class="apres-contador">1 / ' + w + "</div>" +
'<button type="button" class="apres-fechar" aria-label="Fechar apresentação (Esc)">&#10005;</button>';
document.body.appendChild(y);
try { y.setAttribute("tabindex", "-1"); y.focus({ preventScroll: true }); } catch (N) {}
var B = y.querySelectorAll(".apres-slide");
var C = y.querySelector(".apres-contador");
var D = this;
function E(N) {
if (N < 0) N = 0;
if (N > w - 1) N = w - 1;
x = N;
for (var O = 0; O < B.length; O++) {
B[O].className = "apres-slide" + (O === x ? " on" : (O < x ? " antes" : ""));
}
if (C) C.textContent = (x + 1) + " / " + w;
}
function F(N) {
var O = N.key || N.keyCode;
if (O === "ArrowRight" || O === 39 || O === "PageDown" || O === 34) {
if (N.preventDefault) N.preventDefault(); E(x + 1);
} else if (O === "ArrowLeft" || O === 37 || O === "PageUp" || O === 33) {
if (N.preventDefault) N.preventDefault(); E(x - 1);
} else if (O === " " || O === "Spacebar" || O === 32 || O === "Enter" || O === 13) {
if (N.preventDefault) N.preventDefault();
E(N.shiftKey ? x - 1 : x + 1);
} else if (O === "Escape" || O === "Esc" || O === 27) {
if (N.preventDefault) N.preventDefault(); K();
}
}
function G(N) {
var O = N.target;
while (O && O !== y) {
if (O.tagName === "BUTTON" || O.tagName === "A") return;
O = O.parentNode;
}
var P = y.getBoundingClientRect();
if (N.clientX - P.left < P.width / 2) E(x - 1); else E(x + 1);
}
var H = null;
function I(N) {
var O = N.touches && N.touches[0];
H = O ? O.clientX : null;
}
function J(N) {
if (H == null) return;
var O = N.changedTouches && N.changedTouches[0];
var P = H; H = null;
if (!O) return;
var Q = O.clientX - P;
if (Q < -40) E(x + 1);
else if (Q > 40) E(x - 1);
}
function K() {
document.removeEventListener("keydown", F, true);
y.removeEventListener("click", G);
y.removeEventListener("touchstart", I);
y.removeEventListener("touchend", J);
try {
var N = document.fullscreenElement || document.webkitFullscreenElement;
if (N) {
if (document.exitFullscreen) {
var O = document.exitFullscreen();
if (O && O.catch) O.catch(function () {});
} else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
}
} catch (P) {}
if (y.parentNode) y.parentNode.removeChild(y);
if (D._atual && D._atual.el === y) D._atual = null;
}
document.addEventListener("keydown", F, true);
y.addEventListener("click", G);
y.addEventListener("touchstart", I);
y.addEventListener("touchend", J);
y.querySelector(".apres-ant").addEventListener("click", function () { E(x - 1); });
y.querySelector(".apres-prox").addEventListener("click", function () { E(x + 1); });
y.querySelector(".apres-fechar").addEventListener("click", function () { K(); });
try {
var L = y.requestFullscreen || y.webkitRequestFullscreen || y.msRequestFullscreen;
if (L) {
var M = L.call(y);
if (M && M.catch) M.catch(function () {});
}
} catch (N) {}
this._atual = { el: y, ir: E, fechar: K };
return this._atual;
},
_injetarCss: function () {
if (typeof document === "undefined" || document.getElementById("apres-css")) return;
var n = "" +
'.apres-overlay{position:fixed;inset:0;z-index:99999;color:#f2f7fc;overflow:hidden;cursor:pointer;' +
"user-select:none;-webkit-user-select:none;" +
'font-family:var(--fonte,"Inter","Segoe UI",system-ui,-apple-system,sans-serif);' +
"background:radial-gradient(1200px 800px at 72% -12%,rgba(90,155,201,.20) 0%,rgba(90,155,201,0) 55%)," +
"radial-gradient(900px 620px at -8% 112%,rgba(34,197,94,.10) 0%,rgba(34,197,94,0) 58%)," +
"var(--navy,#0f2740)}" +
".apres-palco{position:absolute;inset:0}" +
".apres-slide{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow-y:auto;" +
"padding:clamp(24px,5vw,72px);opacity:0;transform:translateX(48px);" +
"transition:opacity .38s ease,transform .38s ease;pointer-events:none}" +
".apres-slide.antes{transform:translateX(-48px)}" +
".apres-slide.on{opacity:1;transform:none;pointer-events:auto}" +
".apres-overlay .ap-h2{font-size:clamp(26px,3.4vw,44px);margin:0 0 30px;font-weight:800;letter-spacing:-.5px;color:#dce9f5}" +
".ap-capa{text-align:center;max-width:1200px}" +
".ap-logo{margin-bottom:20px}" +
".ap-emp{font-size:clamp(14px,1.6vw,20px);letter-spacing:.24em;text-transform:uppercase;color:var(--aco-claro,#5a9bc9);font-weight:700;margin-bottom:3vh}" +
".ap-titulo{font-size:clamp(34px,7vw,92px);line-height:1.04;margin:0 0 3vh;font-weight:900;letter-spacing:-1.5px}" +
".ap-sub{font-size:clamp(18px,2.6vw,34px);color:#cfe0ef;margin-bottom:2vh}" +
".ap-meta{font-size:clamp(13px,1.5vw,19px);color:#8fa9c2}" +
".ap-nums{display:flex;gap:clamp(20px,4vw,64px);align-items:flex-end;justify-content:center;flex-wrap:wrap}" +
".ap-num{text-align:center}" +
".ap-num-rotulo{font-size:clamp(13px,1.5vw,20px);text-transform:uppercase;letter-spacing:.14em;color:#8fa9c2;font-weight:700;margin-bottom:12px}" +
".ap-num-valor{font-size:clamp(30px,4.6vw,64px);font-weight:800;letter-spacing:-1px;white-space:nowrap}" +
".ap-venda .ap-num-valor{font-size:clamp(44px,8vw,110px);color:var(--verde-claro,#22c55e)}" +
".ap-bases{margin-top:6vh;font-size:clamp(12px,1.3vw,17px);color:#7f99b3}" +
".ap-opc{margin-top:4vh;font-size:clamp(15px,1.9vw,26px);color:#fbbf24;font-weight:700;text-align:center}" +
".ap-opc-nota{margin:-16px 0 22px;font-size:clamp(13px,1.5vw,19px);color:#fbbf24}" +
".ap-tbl tfoot td{padding:12px 16px;border-top:2px solid rgba(255,255,255,.18);font-weight:800}" +
".ap-tbl{border-collapse:collapse;font-size:clamp(16px,1.7vw,22px);width:min(92vw,1280px)}" +
".ap-tbl th{font-size:clamp(12px,1.2vw,15px);text-transform:uppercase;letter-spacing:.1em;color:#8fa9c2;" +
"text-align:left;padding:10px 16px;border-bottom:2px solid rgba(255,255,255,.18)}" +
".ap-tbl td{padding:11px 16px;border-bottom:1px solid rgba(255,255,255,.07)}" +
".ap-tbl tbody tr:nth-child(even){background:rgba(255,255,255,.045)}" +
".ap-tbl .ap-dir{text-align:right;white-space:nowrap}" +
".ap-cod{color:var(--aco-claro,#5a9bc9);font-weight:700;white-space:nowrap}" +
".ap-conds{display:flex;flex-direction:column;gap:28px;max-width:1100px;width:100%}" +
".ap-cond-rotulo{font-size:clamp(13px,1.4vw,18px);text-transform:uppercase;letter-spacing:.14em;color:var(--aco-claro,#5a9bc9);font-weight:700;margin-bottom:6px}" +
".ap-cond-txt{font-size:clamp(17px,2vw,26px);color:#e8f0f8;line-height:1.5;white-space:pre-line}" +
".ap-fech{text-align:center;max-width:1100px}" +
".ap-fech-obrigado{font-size:clamp(40px,7vw,96px);font-weight:900;letter-spacing:-1.5px;margin-bottom:4vh}" +
".ap-fech-validade{font-size:clamp(18px,2.4vw,30px);color:var(--verde-claro,#22c55e);font-weight:700;margin-bottom:2.5vh}" +
".ap-fech-emp{font-size:clamp(15px,1.8vw,22px);color:#cfe0ef;margin-bottom:1.4vh}" +
".ap-fech-msg{font-size:clamp(13px,1.5vw,18px);color:#8fa9c2}" +
".apres-nav{position:absolute;top:50%;transform:translateY(-50%);width:52px;height:52px;border-radius:50%;" +
"border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#e6eef7;" +
"font-size:28px;line-height:1;cursor:pointer;opacity:.45;transition:opacity .2s,background .2s;z-index:2}" +
".apres-nav:hover{opacity:1;background:rgba(255,255,255,.12)}" +
".apres-ant{left:18px}.apres-prox{right:18px}" +
".apres-contador{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);" +
"font-size:14px;color:#8fa9c2;letter-spacing:.12em;z-index:2}" +
".apres-fechar{position:absolute;top:16px;right:18px;width:44px;height:44px;border-radius:50%;" +
"border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#e6eef7;" +
"font-size:17px;line-height:1;cursor:pointer;opacity:.55;transition:opacity .2s,background .2s;z-index:2}" +
".apres-fechar:hover{opacity:1;background:rgba(220,38,38,.4)}";
var o = document.createElement("style");
o.id = "apres-css";
o.textContent = n;
document.head.appendChild(o);
}
};
a.Apresentacao = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
