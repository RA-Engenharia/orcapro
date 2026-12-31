/*RA:81f028702e9777cf447b81ffa0a354f8:1348b8e7cc12514eafb4df275e64aae7*/
(function (a) {
"use strict";
function b(l) { return String(l == null ? "" : l).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
function c(l) { return typeof l === "number" && isFinite(l); }
var d = 60000;
function e(l) {
l = Number(l) || 0;
if (l < 1024) return Math.round(l) + " B";
if (l < 1024 * 1024) return (Math.round(l / 102.4) / 10).toString().replace(".", ",") + " KB";
return (Math.round(l / (1024 * 102.4)) / 10).toString().replace(".", ",") + " MB";
}
function f(l) {
var m = Math.max(0, Math.floor((Number(l) || 0) / 1000));
if (m < 60) return m + " s";
var n = Math.floor(m / 60), o = m % 60;
return n + " min " + (o < 10 ? "0" : "") + o + " s";
}
function g(l, m) {
m = m || {};
var n = m.agora || function () { return Date.now(); };
var o = [], p = {}, q;
for (q = 0; q < (l || []).length; q++) {
var r = l[q], s = { id: String(r.id), nome: String(r.nome || r.id), peso: c(r.peso) && r.peso > 0 ? r.peso : 1, medida: r.medida !== false, feito: 0, total: 0, indet: r.medida === false, estado: "espera", detalhe: "", unidade: "" };
o.push(s); p[s.id] = s;
}
var t = n(), u = t;
var v = {
cancelavel: !!m.cancelavel, tamanho: c(m.tamanho) ? m.tamanho : 0, limiteParadoMs: c(m.limiteParadoMs) ? m.limiteParadoMs : d,
cancelado: false, finalizado: false, erro: "", _ouv: [], _canc: []
};
function w() { for (var y = 0; y < v._ouv.length; y++) { try { v._ouv[y](v); } catch (z) { } } }
function x(y) {
var z, A = false;
for (z = 0; z < o.length; z++) {
if (o[z] === y) { A = true; break; }
if (o[z].estado !== "ok") { o[z].estado = "ok"; if (o[z].medida && o[z].total) o[z].feito = o[z].total; o[z].indet = false; }
}
if (A && y.estado !== "ativa") y.estado = "ativa";
}
v.etapas = function () { return o; };
v.iniciar = function (y, z) {
var A = p[y]; if (!A || v.finalizado) return v;
x(A); u = n(); if (z !== undefined) A.detalhe = z; w(); return v;
};
v.avancar = function (y, z, A, B) {
var C = p[y]; if (!C || v.finalizado) return v;
x(C); B = B || {};
var D = B.detalhe !== undefined ? B.detalhe : C.detalhe;
if (B.unidade) C.unidade = B.unidade;
if (B.nome) C.nome = B.nome;
if (c(z) && c(A) && A > 0) {
var E = Math.max(0, Math.min(z, A));
if (E !== C.feito || A !== C.total || C.indet) u = n();
C.feito = E; C.total = A; C.indet = false;
} else {
if (C.indet !== true || D !== C.detalhe) u = n();
C.indet = true;
}
C.detalhe = D; w(); return v;
};
v.concluir = function (y) {
var z = p[y]; if (!z || v.finalizado) return v;
x(z); z.estado = "ok"; z.indet = false; if (z.medida && z.total) z.feito = z.total; u = n(); w(); return v;
};
v.bater = function () { u = n(); return v; };
v.finalizar = function () {
if (v.finalizado) return v;
for (var y = 0; y < o.length; y++) { o[y].estado = "ok"; o[y].indet = false; if (o[y].medida && o[y].total) o[y].feito = o[y].total; }
v.finalizado = true; u = n(); v._fim = u; w(); return v;
};
v.falhar = function (y) { if (v.finalizado) return v; v.erro = String(y || "erro sem mensagem"); v.finalizado = true; v._fim = n(); w(); return v; };
v.cancelar = function () {
if (v.cancelado || v.finalizado) return v;
v.cancelado = true; v.finalizado = true; v._fim = n();
for (var y = 0; y < v._canc.length; y++) { try { v._canc[y](); } catch (z) { } }
w(); return v;
};
v.aoCancelar = function (y) { v._canc.push(y); return v; };
v.ouvir = function (y) { v._ouv.push(y); return v; };
v.ativa = function () { for (var y = 0; y < o.length; y++) if (o[y].estado === "ativa") return o[y]; return null; };
v.pct = function () {
if (v.erro || v.cancelado) { }
var y = 0, z = 0, A, B, C = null;
for (A = 0; A < o.length; A++) y += o[A].peso;
if (!y) return null;
if (v.finalizado && !v.erro && !v.cancelado) return 100;
for (A = 0; A < o.length; A++) {
B = o[A];
if (B.estado === "ok") z += B.peso;
else if (B.estado === "ativa") { C = B; if (!B.medida || B.indet || !B.total) return null; z += B.peso * (B.feito / B.total); }
}
if (!C && !z) return 0;
return Math.min(99, Math.floor(z / y * 100));
};
v.decorrido = function () { return Math.max(0, (v._fim || n()) - t); };
v.semAvancoHa = function () { return Math.max(0, n() - u); };
v.parado = function () { return !v.finalizado && v.semAvancoHa() >= v.limiteParadoMs; };
v.texto = function () {
var y = v.ativa(), z = v.pct(), A = [];
if (v.erro) return "Não foi possível terminar a leitura";
if (v.cancelado) return "Leitura cancelada";
if (v.finalizado) return "Leitura concluída";
if (!y) return "Preparando…";
A.push(y.nome + (z === null ? "" : " " + z + "%"));
if (y.detalhe) A.push(y.detalhe);
else if (!y.indet && y.total) {
if (y.unidade === "bytes") A.push(e(y.feito) + " de " + e(y.total));
else if (y.unidade === "paginas") A.push("página " + Math.max(1, Math.min(y.total, Math.ceil(y.feito))) + " de " + y.total);
else if (y.unidade === "itens") A.push(y.feito + " de " + y.total);
}
return A.join(" · ");
};
v.snap = function () {
return { pct: v.pct(), texto: v.texto(), decorrido: v.decorrido(), parado: v.parado(), cancelado: v.cancelado, erro: v.erro, fim: v.finalizado, cancelavel: v.cancelavel && !v.finalizado, tamanho: v.tamanho, ativa: (v.ativa() || {}).id || "" };
};
return v;
}
function h(l, m) {
m = m || {};
var n = l.pct, o = n === null || n === undefined, p = !l.fim, q;
q = '<div class="mor-prog" data-mor-prog="1" style="margin:6px 0">';
q += '<div data-mor-prog-texto="1" style="font-size:13px"' + (l.erro ? ' role="alert"' : "") + ">" + b(l.texto) + "</div>";
if (!l.erro && !l.cancelado) {
q += '<div role="progressbar" aria-label="' + b(m.rotulo || "Progresso da leitura") + '" aria-valuemin="0" aria-valuemax="100"' + (o ? "" : ' aria-valuenow="' + n + '"') + ' aria-valuetext="' + b(l.texto) + '"' +
' style="height:10px;border-radius:5px;background:rgba(128,128,128,.25);overflow:hidden;margin:4px 0;position:relative">' +
(o ? '<div data-mor-prog-indet="1" style="height:100%;width:100%;background:repeating-linear-gradient(45deg,rgba(21,101,192,.55) 0 10px,rgba(21,101,192,.25) 10px 20px)"></div>'
: '<div data-mor-prog-fill="1" style="height:100%;width:' + n + '%;background:#1565c0"></div>') + "</div>";
}
q += '<div style="font-size:12px" class="muted">' + b(f(l.decorrido)) + " decorridos" +
(l.cancelavel ? ' <button type="button" class="btn sm ghost" data-mor-prog-cancelar="1">Cancelar</button>' : "") + "</div>";
if (p && l.parado) q += '<div role="status" data-mor-prog-parado="1" style="font-size:12.5px;color:#8a5a00;margin-top:4px">Ainda trabalhando — arquivos grandes podem levar alguns minutos' + (l.tamanho ? " (" + b(e(l.tamanho)) + ")" : "") + ". Não feche a tela.</div>";
if (l.erro) q += '<div data-mor-prog-erro="1" style="font-size:12.5px;color:#c62828;margin-top:4px">' + b(l.erro) + '<br><b>O que fazer:</b> ' + b(m.acao || "tente de novo; se repetir, salve o arquivo em formato mais leve (ou dividido em partes) e escolha-o outra vez.") + "</div>";
return q + "</div>";
}
function i(l, m, n) {
n = n || {};
if (!l) return { parar: function () {} };
var o = null, p = false;
function q() { try { l.innerHTML = h(m.snap(), n); } catch (t) { } }
function r(t) {
var u = t && t.target;
if (u && u.getAttribute && u.getAttribute("data-mor-prog-cancelar")) { m.cancelar(); }
}
if (l.addEventListener) l.addEventListener("click", r);
var s = 0;
m.ouvir(function () { var t = Date.now(); if (p) return; if (t - s >= 100 || m.finalizado) { s = t; q(); } });
q();
if (typeof setInterval === "function") o = setInterval(function () { if (!p) q(); }, 400);
return {
parar: function () { p = true; if (o) clearInterval(o); if (l.removeEventListener) l.removeEventListener("click", r); },
repintar: q
};
}
function j(l, m, n, o, p) {
var q = new FileReader(), r = false;
function s(t, u) { if (r) return; r = true; p(t, u); }
q.onprogress = function (t) { if (n && t && t.lengthComputable) n.avancar(o, t.loaded, t.total, { unidade: "bytes" }); };
q.onload = function () { if (n) n.concluir(o); s(q.result, null); };
q.onerror = function () { s(null, "Não consegui ler o arquivo (ele pode estar aberto em outro programa ou sem permissão)."); };
q.onabort = function () { s(null, "cancelado"); };
if (n) n.aoCancelar(function () { try { q.abort(); } catch (t) { } });
if (n) n.avancar(o, 0, l.size || 1, { unidade: "bytes" });
if (m === "buffer") q.readAsArrayBuffer(l); else q.readAsText(l);
}
var k = { criar: g, html: h, montar: i, lerArquivo: j, fmtBytes: e, fmtTempo: f, LIMITE_PARADO_MS: d };
if (typeof module !== "undefined" && module.exports) module.exports = k;
a.MorProgresso = k;
})(typeof window !== "undefined" ? window : globalThis);
