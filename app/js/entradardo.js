/*RA:40460013871899a6bf7a623433db5b56:6aedaf922c4f24c307a619ebfc8345f4*/
(function (a) {
"use strict";
function b(k) { return String(k == null ? "" : k).trim(); }
function c(k) {
return b(k).normalize("NFD").replace(/[̀-ͯ]/g, "")
.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}
function d(k, l) {
var m = c(k);
if (!m) return null;
var n = l || [];
var o = n.filter(function (q) { return c(q.nome) === m; });
if (o.length === 1) return o[0];
if (o.length > 1) return null;
var p = n.filter(function (q) {
var r = c(q.nome);
return r && (r.indexOf(m) !== -1 || m.indexOf(r) !== -1);
});
return p.length === 1 ? p[0] : null;
}
function e(k, l) {
var m = l || {}, n = k || {}, o = n.rdo || {};
var p = o.obraId
? (m.obras || []).filter(function (t) { return t.id === o.obraId; })[0] || null
: d(o.obraNome, m.obras);
var q = {
id: typeof m.idNovo === "function" ? m.idNovo() : undefined,
obraId: p ? p.id : "",
data: /^\d{4}-\d{2}-\d{2}$/.test(b(o.data)) ? b(o.data) : (m.hoje || ""),
estado: "rascunho",
status: "rascunho",
origem: "whatsapp",
origemId: n.id || "",
origemDe: b(n.de),
origemEm: n.criadoEm || 0,
autorId: m.autorId || "",
efetivoDireto: Number(o.efetivoDireto) > 0 ? Number(o.efetivoDireto) : 0,
efetivoIndireto: Number(o.efetivoIndireto) > 0 ? Number(o.efetivoIndireto) : 0,
atividades: b(o.atividades),
impedimentos: b(o.impedimentos),
condicao: b(o.condicao),
obs: b(o.obs)
};
var r = "— Diário recebido por WhatsApp" + (q.origemDe ? " de " + q.origemDe : "") + " —";
var s = b(n.transcricao);
q.obs = [q.obs, r, s ? "Transcrição do áudio: " + s : ""].filter(Boolean).join("\n");
q.pendencias = [];
if (!q.obraId) q.pendencias.push(b(o.obraNome)
? 'não achei a obra "' + b(o.obraNome) + '" no cadastro — escolha a obra'
: "o áudio não disse a obra — escolha a obra");
if (!q.efetivoDireto && !q.efetivoIndireto) q.pendencias.push("sem efetivo informado");
if (!q.atividades) q.pendencias.push("sem descrição do serviço do dia");
return q;
}
function f(k, l) {
var m = (k && k.rdo && k.rdo.fotos) || [];
if (!m.length || typeof l.guardarFoto !== "function" || typeof l.buscar !== "function") {
return Promise.resolve({ fotos: [], ids: [], falhas: m.length ? m.length : 0 });
}
var n = String(l.url || "").replace(/\/$/, "");
var o = String(l.licenca || "");
var p = [], q = [], r = 0;
return m.reduce(function (s, t) {
return s.then(function () {
var u = b(t && t.id);
if (!/^[0-9a-f]{24}$/.test(u)) { r++; return; }
return l.buscar(n + "/api/entrada/foto/" + u, { headers: { "x-licenca": o } })
.then(function (v) {
if (!v || !v.ok) throw new Error("http " + (v && v.status));
return v.blob ? v.blob() : v.arrayBuffer();
})
.then(function (v) { return g(v); })
.then(function (v) { return l.guardarFoto(v, b(t.leg)); })
.then(function (v) { if (v) { p.push(v); q.push(u); } })
.catch(function () { r++; });
});
}, Promise.resolve()).then(function () {
return { fotos: p, ids: q, falhas: r };
});
}
function g(k) {
if (typeof k === "string") return Promise.resolve(k);
if (typeof FileReader !== "undefined" && k && k.size !== undefined) {
return new Promise(function (q, r) {
var s = new FileReader();
s.onload = function () { q(String(s.result)); };
s.onerror = function () { r(new Error("falha ao ler a foto")); };
s.readAsDataURL(k);
});
}
var l = k && k.byteLength !== undefined ? k : null;
if (!l) return Promise.reject(new Error("formato de foto desconhecido"));
var m = new Uint8Array(l), n = "";
for (var o = 0; o < m.length; o++) n += String.fromCharCode(m[o]);
var p = (typeof btoa === "function") ? btoa(n) : Buffer.from(m).toString("base64");
return Promise.resolve("data:image/jpeg;base64," + p);
}
function h(k, l) {
var m = (k || []).map(function (n) { return e(n, l); });
return {
diarios: m,
ids: (k || []).map(function (n) { return n && n.id; }).filter(Boolean),
comPendencia: m.filter(function (n) { return n.pendencias.length; }).length
};
}
function i(k) {
k = k || {};
var l = String(k.url || "").replace(/\/$/, "");
var m = String(k.licenca || "");
var n = k.buscar;
if (!l || !m || typeof n !== "function") {
return Promise.resolve({ criados: 0, comPendencia: 0, erro: "sem servidor ou sem licença" });
}
return n(l + "/api/entrada/rdo?licenca=" + encodeURIComponent(m))
.then(function (o) { return o.json(); })
.then(function (o) {
var p = (o && o.itens) || [];
if (!p.length) return { criados: 0, comPendencia: 0, vazio: true };
var q = [], r = 0, s = [], t = 0, u = 0;
return p.reduce(function (v, w) {
return v.then(function () {
return f(w, k).then(function (x) {
var y = e(w, k);
if (x.fotos.length) { y.fotos = x.fotos; t += x.fotos.length; }
if (x.falhas) {
u += x.falhas;
y.pendencias.push(x.falhas + " foto(s) não baixaram — confira com quem mandou");
}
var z = false;
try { z = k.gravar(y) !== false; } catch (A) { z = false; }
if (z) {
q.push(w.id);
s = s.concat(x.ids);
if (y.pendencias.length) r++;
}
});
});
}, Promise.resolve()).then(function () {
if (!q.length) return { criados: 0, comPendencia: 0 };
var v = s.length
? n(l + "/api/entrada/foto/baixa", {
method: "POST", headers: { "Content-Type": "application/json", "x-licenca": m },
body: JSON.stringify({ ids: s })
}).catch(function () {})
: Promise.resolve();
return v.then(function () {
return n(l + "/api/entrada/baixa", {
method: "POST", headers: { "Content-Type": "application/json" },
body: JSON.stringify({ licenca: m, ids: q })
}).then(function () {
return { criados: q.length, comPendencia: r, fotos: t, fotosFalhas: u };
}).catch(function () {
return { criados: q.length, comPendencia: r, fotos: t,
fotosFalhas: u, baixaPendente: true };
});
});
});
})
.catch(function (o) {
return { criados: 0, comPendencia: 0, erro: (o && o.message) || "falha de rede" };
});
}
var j = { normal: c, acharObra: d, paraDiario: e,
preparar: h, sincronizar: i };
a.EntradaRDO = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
