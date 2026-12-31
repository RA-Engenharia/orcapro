/*RA:b35fcd495cf4f5140e1877874b97f660:44deaa88721bb86cfeb54d3e52989a0c*/
(function (a) {
"use strict";
function b(p) { return Object.prototype.toString.call(p) === "[object Array]" ? p : []; }
function c(p) { p = Number(p); return isFinite(p) ? p : 0; }
function d(p) { return Math.round(c(p) * 100) / 100; }
function e(p) { return String(p == null ? "" : p).toUpperCase(); }
var f = 0.005;
function g(p) { return String(p.baseFonte || p.origem || "").trim(); }
function h(p) { var q = e(p); return !q || q === "PROPRIO" || q === "PROPRIA"; }
function i(p) { var q = String(p == null ? "" : p).trim(); return !q || q === "—" || q === "-"; }
function j(p, q) {
if (p.modoCusto === "mo") return c(q.custoMO);
if (p.modoCusto === "matEq") return c(q.custoMAT) + c(q.custoEQ);
return c(q.custoUnitario);
}
function k(p) {
if (p.cotacao && typeof p.cotacao === "object") return "preço de cotação (" + String(p.cotacao.fornecedor || "fornecedor") + ") — não é sobrescrito";
if (p.ajustes && p.ajustes.custoUnitario) return "preço ajustado por você — não é sobrescrito";
return "";
}
function l(p, q) { return e(p) === e(q); }
function m(p, q, r, s) {
r = r || {};
var t = [], u = { nItens: 0, nMudaram: 0, nIguais: 0, nAusentes: 0, nPendentes: 0, nPreservados: 0, nSemPreco: 0, nIgnorados: 0, totalAntes: 0, totalDepois: 0, diferenca: 0, valorPendente: 0, pct: 0 };
var v = r.uf !== undefined ? String(r.uf || "") : String((q && q.uf) || ""), w = r.competencia !== undefined ? String(r.competencia || "") : String((q && q.competencia) || "");
var x = {
ufOrc: String((p && p.uf) || ""), compOrc: String((p && p.competenciaSinapi) || ""), ufBase: v, compBase: w,
troca: !!((v && p && p.uf && !l(v, p.uf)) || (w && p && p.competenciaSinapi && w !== p.competenciaSinapi))
};
if (!p || !q || typeof q.obter !== "function") return { modo: s, ok: false, motivo: "sem orçamento ou sem base carregada", linhas: [], resumo: u, contexto: x };
b(p.etapas).forEach(function (y) {
b(y && y.itens).forEach(function (z) {
if (!z) return;
u.nItens++;
var A = c(z.quantidade), B = c(z.custoUnitario), C = g(z);
var D = { etapaId: y.id, etapa: y.nome || "", itemId: z.id, codigo: String(z.codigo == null ? "" : z.codigo), fonte: C, descricao: z.descricao || "", unidade: z.unidade || "", quantidade: A, antes: B, depois: B, diferenca: 0, estado: "", motivo: "" };
var E = null, F;
if (i(z.codigo)) { D.estado = "sem-codigo"; D.motivo = "item sem código: não há o que consultar na base"; u.nIgnorados++; }
else if (h(C)) { D.estado = "proprio"; D.motivo = "item próprio: não tem base de preço"; u.nIgnorados++; }
else if ((F = k(z))) { D.estado = "preservado"; D.motivo = F; u.nPreservados++; }
else {
try { E = q.obter(C, z.codigo); } catch (H) { E = null; }
if (!E) {
if (s === "recasar") { D.estado = "pendente"; D.motivo = "o código " + D.codigo + " não existe na base " + (v || "nova") + (w ? " " + w : "") + " — fica pendente (nada é trocado por parecido)"; u.nPendentes++; u.valorPendente += B * A; }
else { D.estado = "ausente"; D.motivo = "o código " + D.codigo + " não está na base carregada"; u.nAusentes++; }
} else if (typeof z.desonerado === "boolean" && typeof r.desonerado === "boolean" && z.desonerado !== r.desonerado) {
D.estado = "regime"; D.motivo = "item gravado " + (z.desonerado ? "desonerado" : "não desonerado") + " e a base é " + (r.desonerado ? "desonerada" : "não desonerada") + " — não comparável"; u.nIgnorados++;
} else {
var G = j(z, E);
if (!(G > 0)) { D.estado = "sem-preco"; D.motivo = "a base tem o código, mas sem preço — o item não é zerado"; u.nSemPreco++; }
else {
D.depois = G; D.base = { custoUnitario: c(E.custoUnitario), custoMO: c(E.custoMO), custoMAT: c(E.custoMAT), custoEQ: c(E.custoEQ) };
if (Math.abs(G - B) < f) { D.estado = "igual"; u.nIguais++; }
else {
D.estado = "mudou"; D.diferenca = d((G - B) * A); u.nMudaram++;
u.totalAntes += B * A; u.totalDepois += G * A; u.diferenca += D.diferenca;
}
}
}
}
t.push(D);
});
});
u.totalAntes = d(u.totalAntes); u.totalDepois = d(u.totalDepois); u.diferenca = d(u.diferenca); u.valorPendente = d(u.valorPendente);
u.pct = u.totalAntes > 0 ? d((u.diferenca / u.totalAntes) * 100) : 0;
return { modo: s, ok: true, linhas: t, resumo: u, contexto: x };
}
function n(p, q, r) {
var s = null;
b(p && p.etapas).forEach(function (t) { if (t && t.id === q) b(t.itens).forEach(function (u) { if (u && u.id === r) s = u; }); });
return s;
}
var o = {
IGUAL: f,
precoDaBase: j,
comparar: function (p, q, r) { return m(p, q, r, "recotar"); },
recasar: function (p, q, r) { return m(p, q, r, "recasar"); },
aplicar: function (p, q, r) {
r = r || {};
if (r.confirmado !== true) return { ok: false, aplicados: 0, pendentes: 0, motivo: "falta o OK do usuário — nada foi alterado" };
if (r.travado) return { ok: false, aplicados: 0, pendentes: 0, motivo: "orçamento aprovado não muda o preço: crie uma revisão" };
if (!q || !q.ok) return { ok: false, aplicados: 0, pendentes: 0, motivo: "plano inválido" };
var s = null, t = r.agora || new Date().toISOString(), u = 0, v = 0;
if (r.ids) { s = {}; b(r.ids).forEach(function (x) { s[x] = 1; }); }
var w = q.contexto || {};
q.linhas.forEach(function (x) {
if (s && !s[x.itemId]) return;
var y = n(p, x.etapaId, x.itemId); if (!y) return;
if (x.estado === "mudou") {
y.custoUnitario = x.depois;
if (x.base) { y.custoMO = x.base.custoMO; y.custoMAT = x.base.custoMAT; y.custoEQ = x.base.custoEQ; if (y.custoBase != null) y.custoBase = x.base.custoUnitario; }
y.mor = y.mor || {};
y.mor.recotado = { antes: x.antes, depois: x.depois, em: t, por: r.quem || "", uf: w.ufBase || "", competencia: w.compBase || "" };
if (y.mor.pendenteBase) delete y.mor.pendenteBase;
u++;
} else if (x.estado === "pendente") {
y.mor = y.mor || {};
y.mor.pendenteBase = { motivo: x.motivo, uf: w.ufBase || "", competencia: w.compBase || "", em: t };
v++;
} else if (x.estado === "igual" && y.mor && y.mor.pendenteBase) { delete y.mor.pendenteBase; }
});
if (q.modo === "recasar" && r.atualizarOrcamento === true && p) {
if (w.ufBase) p.uf = w.ufBase;
if (w.compBase) p.competenciaSinapi = w.compBase;
}
return { ok: true, aplicados: u, pendentes: v, motivo: "" };
}
};
if (typeof module !== "undefined" && module.exports) module.exports = o;
a.MorRecotar = o;
})(typeof window !== "undefined" ? window : globalThis);
