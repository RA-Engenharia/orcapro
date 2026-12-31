/*RA:c4885e1206c5ff62dfca2aaa02431bec:bce2b83d22a743f5ac57fb80012a97bc*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function c() { return b("InfViaSecao", "./infviasecao.js"); }
function d() { return b("InfViaOps", "./infviaops.js"); }
function e(r) { return Array.isArray(r) ? r : []; }
function f(r) { return r == null ? "" : String(r); }
function g(r) { return typeof r === "number" && isFinite(r); }
function h(r, s) { if (r == null || r === "") return s; var t = Number(String(r).replace(",", ".")); return isFinite(t) ? t : s; }
function i(r) { return r == null ? r : JSON.parse(JSON.stringify(r)); }
function j(r) { return Math.round(r * 1e4) / 1e4; }
var k = { flexivel: "Flexível (método do DNER)", intertravado: "Intertravado (premissa)", permeavel: "Permeável (premissa)" };
var l = /CBUQ|BETUMIN|CONCRETO ASF|PR[ÉE]-?MISTURADO|PENETRA[ÇC][ÃA]O/i;
function m(r) {
r = r || {}; if (r.id == null || !k[r.metodo]) return null;
var s = e(r.camadas).slice(0, 20).map(function (w, x) { return { id: f(w && w.id) || ("c" + (x + 1)), nome: f(w && w.nome).slice(0, 80), material: f(w && w.material).slice(0, 120), espessura: Math.max(0, j(h(w && w.espessura, 0))), excesso: Math.max(0, h(w && w.excesso, 0)) }; });
var t = r.alvo || {}, u = { op: "infPavimento", id: String(r.id), nome: f(r.nome).slice(0, 80), metodo: r.metodo, entrada: i(r.entrada || {}), camadas: s, fonteCamadas: f(r.fonteCamadas).slice(0, 500),
revestimentoTipo: r.revestimentoTipo === "tsd" ? "tsd" : "", premissa: r.metodo !== "flexivel", pendencias: e(r.pendencias).slice(0, 40).map(function (w) { return f(w).slice(0, 300); }),
alvo: { tipo: t.tipo === "loteamento" ? "loteamento" : "via", corredores: e(t.corredores).slice(0, 200).map(String) } };
var v = h(r.densidadeCBUQ, null); if (v != null && v > 0) u.densidadeCBUQ = j(v);
if (e(r.sobrelarguraPendente).length) u.sobrelarguraPendente = e(r.sobrelarguraPendente).slice(0, 10).map(function (w) { return f(w).slice(0, 20); });
if (r.confirmaPremissa === true) u.confirmaPremissa = true;
if (r.resumo) u.resumo = i(r.resumo);
return u;
}
function n(r) {
var s = c(), t = { ok: false, ops: [], avisos: [], secoes: [], corredores: [] };
if (!s) { t.motivo = "O motor das seções (js/infviasecao.js) não carregou."; return t; }
var u = r && r.pav; if (!u || u.op !== "infPavimento" || !e(u.camadas).length) { t.motivo = "Sem camadas de pavimento para aplicar."; return t; }
if (u.premissa && u.confirmaPremissa !== true) { t.motivo = "Pavimento " + (k[u.metodo] || u.metodo) + " é PREMISSA do projetista (sem dimensionamento por norma): confirme a premissa antes de aplicar."; return t; }
var v = e(r.alvos).map(String), w = {}, x = {}, y = e(r.corredores);
y.forEach(function (D) { w[String(D.id)] = D; });
if (!v.length) { t.motivo = "Escolha a via (ou o loteamento com ruas que já viraram corredor)."; return t; }
v.forEach(function (D) {
var E = w[D]; if (!E) { t.avisos.push("Corredor " + D + " não existe: ignorado."); return; }
var F = f(E.tipoPadrao), G = r.tipos && r.tipos[F];
if (!G) { t.avisos.push("Corredor " + D + ": a seção-tipo '" + F + "' não foi encontrada: ignorado."); return; }
var H = F.replace(/@[^@]*$/, ""), I = H + "@" + u.id;
if (!x[I]) {
var J = s.clone(s.normalizar(G)); J.id = I; J.nome = (f(G.nome) || F).replace(/ — pavimento .*$/, "") + " — pavimento " + (u.nome || u.id);
J.camadas = i(u.camadas); J.fonteCamadas = u.fonteCamadas || ""; x[I] = J;
var K = s.opSecaoTipo(J); if (!K) { t.avisos.push("Não consegui montar a seção derivada de " + F + "."); return; }
t.ops.push(K); t.secoes.push(I);
}
var L = i(E); L.tipoPadrao = I;
e(L.regioes).forEach(function (M) { if (f(M.tipo) === F) M.tipo = I; else if (f(M.tipo)) t.avisos.push("Corredor " + D + ": a região s " + M.s0 + "–" + M.s1 + " usa a seção '" + M.tipo + "', que NÃO recebeu o pavimento (é outro tipo de seção)."); });
t.ops.push(L); t.corredores.push(D);
});
if (!t.corredores.length) { t.motivo = "Nenhum corredor recebeu o pavimento."; return t; }
if (r.lote && r.lote.op === "infLoteamento") {
var z = i(r.lote), A = {}; t.corredores.forEach(function (D) { A[String(w[D].eixoId)] = D; });
var B = 0; e(z.ruas).forEach(function (D) { var E = A[String(D.eixoId)]; if (E) { var F = f(w[E].tipoPadrao).replace(/@[^@]*$/, ""), G = F + "@" + u.id; if (D.secaoId !== G) { D.secaoId = G; B++; } } });
if (B) t.ops.push(z);
}
var C = i(u); C.alvo = { tipo: u.alvo && u.alvo.tipo === "loteamento" ? "loteamento" : "via", corredores: t.corredores.slice() };
t.ops.push(C); t.ok = true;
return t;
}
function o(r, s) {
s = s || {}; var t = h(s.densidadeCBUQ, null), u = { linhas: [], totalVolumeM3: 0, pendencias: [] }, v = false;
Object.keys(r || {}).forEach(function (w) {
var x = r[w]; if (!x) return;
var y = h(x.espessura, 0), z = h(x.volume, 0), A = y > 1e-9 ? z / y : 0, B = l.test(f(x.material)) && w.split("~")[0] === "rev", C = null;
if (B) { if (t != null && t > 0) C = z * t; else v = true; }
u.linhas.push({ id: w, nome: f(x.nome), material: f(x.material), espessura: y, areaM2: j(A), volumeM3: j(z), massaT: C == null ? null : j(C), betuminosa: B });
u.totalVolumeM3 += z;
});
u.totalVolumeM3 = j(u.totalVolumeM3);
if (v) u.pendencias.push("Densidade do CBUQ não informada: a quantidade em toneladas fica PENDENTE (informar a densidade da mistura, do projeto da mistura ou do ensaio).");
return u;
}
function p(r) { var s = d(); return s && s.dasOps ? s.dasOps(r).pavimentos : e(r).filter(function (t) { return t && t.op === "infPavimento"; }); }
var q = { VERSAO: 1, METODOS: k, opPavimento: m, aplicar: n, quadro: o, pavimentosDasOps: p, BETUMINOSO: l };
a.InfPavAplic = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
