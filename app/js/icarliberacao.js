/*RA:e4677c172d769e2b2aa71c14db5bfdab:5fa1bc8af7d0d23206b701f5283c2e77*/
(function (a) {
"use strict";
var b = 20;
var c = "LIBERO";
var d = "0000000000000000000000000000000000000000000000000000000000000000";
function e(m) { return String(m == null ? "" : m).trim(); }
function f(m) {
if (m === null || typeof m !== "object") return JSON.stringify(m === undefined ? null : m);
if (Array.isArray(m)) return "[" + m.map(f).join(",") + "]";
return "{" + Object.keys(m).filter(function (n) { return m[n] !== undefined; }).sort().map(function (n) { return JSON.stringify(n) + ":" + f(m[n]); }).join(",") + "}";
}
function g(m) { var n = {}; for (var o in m) if (o !== "hash") n[o] = m[o]; return n; }
function h(m, n) {
var o = [];
m = m || {}; n = n || {};
var p = m.quem || {};
if (!e(p.nome)) o.push("nome de quem libera");
if (m.tipo === "dentro") {
if (n.status !== "LIBERADO") o.push("o plano não está liberado (" + (n.status || "sem status") + ") — use a liberação fora das condições");
} else if (m.tipo === "fora") {
if (!e(p.funcao)) o.push("função de quem libera");
if (e(m.motivo).length < b) o.push("motivo com pelo menos " + b + " caracteres");
if (e(m.confirmacao).toUpperCase() !== c) o.push("a confirmação digitada \"" + c + "\"");
} else if (m.tipo === "anula") {
if (!e(m.anula)) o.push("qual registro está sendo anulado");
if (e(m.motivo).length < b) o.push("motivo da anulação com pelo menos " + b + " caracteres");
} else o.push("tipo de registro (dentro, fora ou anula)");
return o;
}
function i(m, n, o, p) {
p = p || {}; o = o || {};
if (typeof p.sha256 !== "function") return { ok: false, faltas: ["sem a função de hash — a liberação não seria verificável"] };
var q = h(n, o);
if (n && n.tipo === "anula" && !q.length && !(m || []).some(function (u) { return u.id === n.anula; })) q.push("o registro a anular não existe na lista");
if (q.length) return { ok: false, faltas: q };
var r = (m || [])[(m || []).length - 1];
var s = n.quem || {};
var t = {
id: p.id || ("lib_" + (p.agora || "").replace(/[^0-9]/g, "") + "_" + ((m || []).length + 1)),
tipo: n.tipo, icamentoId: n.icamentoId || null, planoId: n.planoId || null, obraId: n.obraId || null,
quem: { nome: e(s.nome), funcao: e(s.funcao), usuario: e(s.usuario), aparelho: e(s.aparelho) },
em: p.agora || null, motivo: e(n.motivo), status: o.status || null, motivosSistema: (o.motivosSistema || []).slice(),
anula: n.tipo === "anula" ? e(n.anula) : null, clima: n.clima || null, anemometro_ms: n.anemometro_ms == null ? null : +n.anemometro_ms,
versaoPlano: o.versaoPlano == null ? null : o.versaoPlano, foto: n.foto || null, assinatura: n.assinatura || null,
hashAnterior: r ? r.hash : d
};
t.hash = p.sha256(f(t));
return { ok: true, registro: t, faltas: [] };
}
function j(m, n) {
var o = { ok: true, n: (m || []).length, quebradoEm: null, motivo: "" };
if (typeof n !== "function") return { ok: false, n: o.n, quebradoEm: null, motivo: "sem a função de hash" };
var p = d;
for (var q = 0; q < (m || []).length; q++) {
var r = m[q];
if (r.hashAnterior !== p) { o.ok = false; o.quebradoEm = q; o.motivo = "elo com o registro anterior quebrado"; return o; }
if (n(f(g(r))) !== r.hash) { o.ok = false; o.quebradoEm = q; o.motivo = "conteúdo alterado depois de gravado"; return o; }
p = r.hash;
}
return o;
}
function k(m, n) {
var o = {};
(m || []).forEach(function (q) { if (q.tipo === "anula" && q.anula) o[q.anula] = q; });
var p = null;
(m || []).forEach(function (q) { if ((q.tipo === "dentro" || q.tipo === "fora") && q.icamentoId === n && !o[q.id]) p = q; });
return p;
}
var l = { MIN_MOTIVO: b, CONFIRMA: c, ZERO: d, canonico: f, validar: h, registrar: i, verificar: j, vigente: k };
a.IcarLiberacao = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
