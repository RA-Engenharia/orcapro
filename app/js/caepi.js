/*RA:59ea2e13758a434a549126f50ebe792f:0d3ab8abb1a26f685f83902a976d5e3a*/
(function (a) {
"use strict";
var b = 60;
var c = "data/caepi-indice.json";
var d = null, e = null;
function f(q) { return (q < 10 ? "0" : "") + q; }
function g(q) { return Math.floor((Date.UTC(q.getFullYear(), q.getMonth(), q.getDate()) - Date.UTC(2000, 0, 1)) / 86400000); }
function h(q) { var r = new Date(Date.UTC(2000, 0, 1) + q * 86400000); return r.getUTCFullYear() + "-" + f(r.getUTCMonth() + 1) + "-" + f(r.getUTCDate()); }
function i(q) { var r = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(q || "")); return r ? r[3] + "/" + r[2] + "/" + r[1] : ""; }
function j(q) { return String(q == null ? "" : q).replace(/\D/g, ""); }
function k(q) {
if (!q || !q.c || !q.v || !q.fonte) throw new Error("índice do CAEPI inválido");
var r = {}, s = 0, t;
for (t = 0; t < q.c.length; t++) { s += q.c[t]; r[s] = [q.v[t], q.s.charAt(t), q.e[t], q.fb[t]]; }
return { porCA: r, fonte: q.fonte, eq: q.eq || [], fab: q.fab || [] };
}
function l(q) {
q = q || {};
var r = q.Promise || a.Promise;
if (d) return r.resolve(d);
if (e) return e;
var s = q.fetch || (a.fetch ? function (t) { return a.fetch(t); } : null);
if (!s) return r.reject(new Error("Este navegador não consegue ler a base de CAs."));
e = r.resolve().then(function () { return s(q.arquivo || c); }).then(function (t) {
if (!t || !t.ok) throw new Error("A base de CAs não está instalada nesta versão (HTTP " + (t && t.status) + ").");
return t.json();
}).then(function (t) { d = k(t); return d; }).then(null, function (t) {
e = null;
throw t;
});
return e;
}
function m(q, r, s) {
s = s || new Date();
var t = parseInt(j(q), 10);
var u = r && r.fonte ? i(r.fonte.baseData) : "";
var v = "CAEPI/MTE, base de " + (u || "data não informada");
if (!isFinite(t) || t <= 0) return { estado: "formato", ok: false, aviso: false, texto: "Número de CA inválido: use só dígitos (ex.: 33547).", fonte: v };
var w = r.porCA[t];
if (!w) return { estado: "naoconsta", ok: false, aviso: true, ca: t, fonte: v,
texto: "CA " + t + " não consta na base de " + (u || "—") + ". Pode ser um CA emitido depois dessa data ou um número digitado errado — confira online antes de entregar." };
var x = w[1], y = w[0], z = g(s);
var A = r.eq[w[2]] || "", B = r.fab[w[3]] || "";
var C = y > 0 ? h(y) : "", D = i(C);
var E = { ca: t, validade: C, validadeBR: D, equipamento: A, fabricante: B, situacaoBase: x, fonte: v };
if (x === "C") { E.estado = "cancelado"; E.ok = false; E.aviso = true; E.texto = "CA " + t + " CANCELADO pelo MTE (" + v + "). Não entregue este equipamento."; return E; }
if (x === "S") { E.estado = "suspenso"; E.ok = false; E.aviso = true; E.texto = "CA " + t + " SUSPENSO pelo MTE (" + v + "). Não entregue até regularizar."; return E; }
if (y > 0 && y < z) { E.estado = "vencido"; E.ok = false; E.aviso = true; E.texto = "CA " + t + " VENCIDO em " + D + " (" + v + ")." + (A ? " " + A + "." : ""); return E; }
if (x === "E") { E.estado = "vencido"; E.ok = false; E.aviso = true; E.texto = "CA " + t + " consta como VENCIDO (" + v + ")."; return E; }
if (x !== "V") { E.estado = "indefinido"; E.ok = false; E.aviso = true; E.texto = "CA " + t + " com situação não reconhecida na base — confira online."; return E; }
if (!(y > 0)) { E.estado = "semvalidade"; E.ok = true; E.aviso = true; E.texto = "CA " + t + " válido, sem data de validade na base (" + v + ")."; return E; }
var F = y - z; E.diasParaVencer = F;
if (F <= b) { E.estado = "vencendo"; E.ok = true; E.aviso = true; E.texto = "CA " + t + " válido, mas VENCE em " + D + " (" + F + " dia" + (F === 1 ? "" : "s") + "). " + v + "."; return E; }
E.estado = "valido"; E.ok = true; E.aviso = false;
E.texto = "CA " + t + " válido até " + D + (A ? " — " + A : "") + (B ? " (" + B + ")" : "") + ". " + v + ".";
return E;
}
function n(q, r, s) {
var t = [];
(q || []).forEach(function (u, v) {
var w = j(u && u.ca);
if (!w) return;
var x = m(w, r, s); x.indice = v; x.nome = u.nome || ""; t.push(x);
});
return t;
}
var o = { valido: "#166534", vencendo: "#b45309", semvalidade: "#b45309", naoconsta: "#b45309", vencido: "#b91c1c", cancelado: "#b91c1c", suspenso: "#b91c1c", indefinido: "#b45309", formato: "#b45309" };
function p(q, r, s) {
if (!q || !q.querySelector) return;
l(s).then(function (t) {
n(r, t, s && s.hoje).forEach(function (u) {
var v = q.querySelector('[data-eecav="' + u.indice + '"]');
if (!v) return;
v.textContent = (u.ok && !u.aviso ? "✔ " : "⚠ ") + u.texto;
v.style.color = o[u.estado] || "#475569";
v.setAttribute("data-eecav-estado", u.estado);
});
}, function (t) {
var u = q.querySelectorAll("[data-eecav]"), v;
for (v = 0; v < u.length; v++) { u[v].textContent = "Validação do CA indisponível: " + (t && t.message ? t.message : "base não carregou") + " Use 🔎 consultar."; u[v].style.color = "#64748b"; }
});
}
a.Caepi = { pintar: p, AVISO_DIAS: b, ARQUIVO: c, montar: k, carregar: l, validar: m, validarItens: n, brDeIso: i,
_zerar: function () { d = null; e = null; } };
if (typeof module !== "undefined" && module.exports) module.exports = a.Caepi;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
