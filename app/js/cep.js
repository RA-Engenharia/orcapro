/*RA:ceeb5cd791bce7c2c87cad215ef3954e:5d3cca64a6683cd7f6e616a7cd346dac*/
(function (a) {
"use strict";
var b = 30 * 24 * 3600 * 1000;
var c = "orcapro:cep:";
var d = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
var e = {};
function f(u) { return u == null ? "" : String(u); }
function g(u) { try { return (u && u.storage) || a.localStorage || null; } catch (v) { return null; } }
function h(u, v, w) {
var x = g(v); if (!x) return null;
try { var y = JSON.parse(x.getItem(c + u) || "null"); return y && w - y.em < b ? y : null; } catch (z) { return null; }
}
function i(u, v, w, x) { var y = g(w); if (!y) return; try { y.setItem(c + u, JSON.stringify({ em: x, d: v })); } catch (z) {} }
function j(u) { var v = f(u).replace(/\D/g, ""); return v.length === 8 ? v : ""; }
function k(u) { var v = j(u); return v ? v.slice(0, 5) + "-" + v.slice(5) : f(u); }
function l(u) { return "https://viacep.com.br/ws/" + j(u) + "/json/"; }
function m(u) { return f(u).normalize ? f(u).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/^ | $/g, "") : f(u).toLowerCase(); }
function n(u) {
if (!u || typeof u !== "object") return { ok: false, erro: "Resposta inesperada do ViaCEP." };
if (u.erro === true || u.erro === "true") return { ok: false, naoEncontrado: true, erro: "CEP não encontrado no ViaCEP. Confira o número ou preencha o endereço à mão." };
if (!u.cep) return { ok: false, erro: "Resposta inesperada do ViaCEP." };
return { ok: true, cep: k(u.cep), logradouro: f(u.logradouro), complemento: f(u.complemento), bairro: f(u.bairro), cidade: f(u.localidade), uf: f(u.uf).toUpperCase(), ibge: f(u.ibge),
fonte: { nome: "ViaCEP", url: l(u.cep) } };
}
function o(u, v) {
var w = v.Promise || a.Promise;
var x = v.fetch || (a.fetch ? function (y) { return a.fetch(y); } : null);
if (!x) return w.reject(new Error("sem fetch"));
return w.resolve().then(function () { return x(u); }).then(function (y) { if (!y || !y.ok) throw new Error("HTTP " + (y && y.status)); return y.json(); });
}
function p(u, v, w, x, y) {
w = w || {};
var z = w.Promise || a.Promise, A = w.agora != null ? w.agora : new Date().getTime();
var B = h(u, w, A);
if (B) return z.resolve({ dados: B.d, deCache: true, em: B.em });
if (e[u]) return e[u];
e[u] = o(v, w).then(function (C) {
var D = x(C);
if (D && D.ok !== false) i(u, D, w, A);
delete e[u];
return { dados: D, deCache: false, em: A };
}).then(null, function (C) {
delete e[u];
var D = new Error(y + " (" + (C && C.message ? C.message : "falha") + ")"); D.semRede = true; throw D;
});
return e[u];
}
function q(u, v) {
var w = j(u), x = (v && v.Promise) || a.Promise;
if (!w) return x.resolve({ ok: false, erro: "CEP precisa ter 8 dígitos." });
return p("cep:" + w, l(w), v, n, "Sem conexão com o ViaCEP — preencha o endereço à mão").then(function (y) {
var z = y.dados; z.deCache = y.deCache; return z;
});
}
function r(u) { return "https://servicodados.ibge.gov.br/api/v1/localidades/estados/" + f(u).toUpperCase() + "/municipios"; }
function s(u, v) {
u = f(u).toUpperCase();
var w = (v && v.Promise) || a.Promise;
if (d.indexOf(u) < 0) return w.resolve({ ok: false, erro: "UF inválida." });
return p("mun:" + u, r(u), v, function (x) {
var y = (Object.prototype.toString.call(x) === "[object Array]" ? x : []).map(function (z) { return { ibge: f(z.id), nome: f(z.nome) }; }).filter(function (z) { return z.ibge && z.nome; });
if (!y.length) return { ok: false, erro: "O IBGE não devolveu municípios para " + u + "." };
y.sort(function (z, A) { return m(z.nome) < m(A.nome) ? -1 : (m(z.nome) > m(A.nome) ? 1 : 0); });
return { ok: true, uf: u, lista: y, fonte: { nome: "IBGE — Localidades", url: r(u) } };
}, "Sem conexão com o IBGE — digite a cidade à mão").then(function (x) { return x.dados; });
}
function t(u, v) {
var w = m(v), x = (u || []).filter(function (y) { return m(y.nome) === w; });
return x.length === 1 ? x[0].ibge : "";
}
a.Cep = { UFS: d, TTL_MS: b, normalizar: j, formatar: k, urlViaCep: l, urlMunicipios: r, parseViaCep: n,
consultarCep: q, municipios: s, ibgeDe: t, chaveNome: m, _reset: function () { e = {}; } };
if (typeof module !== "undefined" && module.exports) module.exports = a.Cep;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
