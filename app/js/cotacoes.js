/*RA:647584e00148ac4529fd949cb54123c0:b2e60afb4c1bb5a3394e1394604c2d67*/
(function (a) {
"use strict";
function b(r) {
if (typeof r === "number") return isFinite(r) ? r : 0;
if (r == null) return 0;
var s = String(r).trim();
if (!s) return 0;
s = s.replace(/[^0-9.,\-]/g, "");
if (!s) return 0;
var t = s.indexOf(",") > -1, u = s.indexOf(".") > -1;
if (t && u) {
if (s.lastIndexOf(",") > s.lastIndexOf(".")) s = s.replace(/\./g, "").replace(",", ".");
else s = s.replace(/,/g, "");
} else if (t) {
s = (s.match(/,/g) || []).length > 1 ? s.replace(/,/g, "") : s.replace(",", ".");
} else if (u && (s.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
else { var v = s.lastIndexOf("."); s = s.slice(0, v).replace(/\./g, "") + "." + s.slice(v + 1); }
} else if (u && /^-?\d{1,3}(\.\d{3})+$/.test(s) && !/^-?0\./.test(s)) {
s = s.replace(/\./g, "");
}
var w = parseFloat(s);
return isFinite(w) ? w : 0;
}
function c(r) { return Math.round(r * 100) / 100; }
function d(r) { return Array.isArray(r) ? r : []; }
function e(r) { return r == null ? "" : String(r); }
function f(r) {
if (!r) return "";
var s = e(r.descricao), t = e(r.unidade), u = e(r.codigo);
var v = (typeof Util !== "undefined" && Util && Util.itemChave) ? Util.itemChave(s)
: s.toLowerCase()
.replace(/[àáâãä]/g, "a").replace(/[éêë]/g, "e").replace(/[íï]/g, "i")
.replace(/[óôõö]/g, "o").replace(/[úü]/g, "u").replace(/ç/g, "c")
.replace(/[^a-z0-9]/g, "");
if (!v) return "";
return u.trim().toLowerCase() + "|" + v + "|" + t.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}
var g = {
novo: function () {
return { itens: [], fornecedores: [], status: "rascunho" };
},
preco: function (r, s, t) {
var u = (r.fornecedores || [])[t]; if (!u || !u.precos) return null;
if (this.alternativa(r, s, t) && !(u.alternativasAceitas && u.alternativasAceitas[s] === true)) return null;
var v = u.precos[s];
if (v == null || v === "") return null;
v = b(v);
return v > 0 ? v : null;
},
alternativa: function (r, s, t) {
var u = (r.fornecedores || [])[t];
var v = u && u.alternativas && u.alternativas[s];
return (typeof v === "string" && v.trim()) ? v.trim() : null;
},
totais: function (r) {
var s = r.itens || [], t = this;
return (r.fornecedores || []).map(function (u, v) {
var w = 0, x = 0;
s.forEach(function (y, z) {
var A = t.preco(r, z, v);
if (A != null) { w += c(b(y.quantidade) * A); x++; }
});
return { nome: u.nome || ("Fornecedor " + (v + 1)), subtotal: c(w), frete: c(b(u.frete)), total: c(w + b(u.frete)), cotados: x, completo: s.length > 0 && x === s.length };
});
},
melhorPorItem: function (r) {
var s = this.totais(r), t = this;
return (r.itens || []).map(function (u, v) {
var w = null;
(r.fornecedores || []).forEach(function (x, y) {
var z = t.preco(r, v, y);
if (z == null) return;
if (!w || z < w.preco || (z === w.preco && s[y].total < s[w.fornecedorIdx].total)) w = { fornecedorIdx: y, preco: z };
});
return w;
});
},
decisao: function (r) {
var s = this.totais(r);
var t = this.melhorPorItem(r);
var u = r.itens || [];
var v = null;
s.forEach(function (B, C) { if (B.completo && (v === null || B.total < s[v].total)) v = C; });
var w = u.length > 0 && t.every(function (B) { return !!B; });
var x = null;
if (w) {
var y = 0, z = {};
u.forEach(function (B, C) {
var D = t[C];
y += c(b(B.quantidade) * D.preco);
z[D.fornecedorIdx] = 1;
});
Object.keys(z).forEach(function (B) { y += b((r.fornecedores[B] || {}).frete); });
x = c(y);
}
var A = (v != null && x != null) ? c(s[v].total - x) : null;
return {
totais: s,
porItem: t,
vencedorUnico: v,
totalUnico: v != null ? s[v].total : null,
mistoCompleto: w,
totalMisto: x,
economiaMisto: A
};
},
pedidos: function (r, s) {
if (s !== "unico" && s !== "misto" && s !== "parcial") return [];
var t = this.decisao(r), u = r.itens || [], v = this, w = {};
if (s === "unico") {
if (t.vencedorUnico == null) return [];
var x = t.vencedorUnico;
w[x] = u.map(function (y, z) { return { item: y, itemIdx: z, preco: v.preco(r, z, x) }; });
} else if (s === "parcial") {
u.forEach(function (y, z) {
var A = t.porItem[z];
if (!A) return;
(w[A.fornecedorIdx] = w[A.fornecedorIdx] || []).push({ item: y, itemIdx: z, preco: A.preco });
});
} else {
if (!t.mistoCompleto) return [];
u.forEach(function (y, z) {
var A = t.porItem[z];
(w[A.fornecedorIdx] = w[A.fornecedorIdx] || []).push({ item: y, itemIdx: z, preco: A.preco });
});
}
return Object.keys(w).map(function (y) {
var z = r.fornecedores[y] || {};
var A = w[y].map(function (C) {
var D = c(b(C.item.quantidade) * C.preco);
var E = v.alternativa(r, C.itemIdx, +y);
var F = { codigo: C.item.codigo || "", descricao: E ? (C.item.descricao + " — ALTERNATIVA DO FORNECEDOR: " + E) : C.item.descricao, unidade: C.item.unidade, quantidade: b(C.item.quantidade), valorUnit: C.preco, precoRef: C.preco, itemIdx: C.itemIdx, subtotal: D };
if (E) F.alternativa = E;
return F;
});
var B = c(A.reduce(function (C, D) { return C + D.subtotal; }, 0));
return { fornecedorIdx: +y, fornecedorId: z.fornecedorId || null, fornecedorNome: z.nome || "", condPgto: z.condPgto || "", prazoDias: z.prazoDias != null ? b(z.prazoDias) : null, itens: A, frete: c(b(z.frete)), total: c(B + b(z.frete)) };
});
},
economiaVsReferencia: function (r, s) {
var t = r.itens || [];
var u = t.filter(function (z) { return b(z.precoRef) > 0; });
if (!u.length) return null;
var v = this.pedidos(r, s);
if (!v.length) return null;
var w = 0, x = 0, y = 0;
v.forEach(function (z) {
z.itens.forEach(function (A) {
var B = t[A.itemIdx];
if (B && b(B.precoRef) > 0) { w += A.subtotal; x += b(B.precoRef) * A.quantidade; y++; }
});
});
if (!y) return null;
return { itensComparados: y, totalPago: c(w), totalReferencia: c(x), economia: c(x - w) };
},
removerItens: function (r, s) {
var t = d(r && r.itens), u = {};
d(s).forEach(function (z) { if (t[z]) u[z] = 1; });
var v = {}, w = [];
t.forEach(function (z, A) {
if (u[A]) return;
v[A] = w.length;
w.push(z);
});
var x = d(r && r.fornecedores).map(function (z) {
var A = {}, B = (z && z.precos) || {};
Object.keys(B).forEach(function (D) {
var E = v[+D];
if (E == null) return;
A[E] = B[D];
});
var C = {};
Object.keys(z || {}).forEach(function (D) { C[D] = z[D]; });
C.precos = A;
return C;
});
var y = {};
Object.keys(r || {}).forEach(function (z) { y[z] = r[z]; });
y.itens = w;
y.fornecedores = x;
return y;
},
casarItens: function (r, s) {
var t = d(r), u = { achados: [], naoAchados: [], ambiguos: [] };
d(s).forEach(function (v) {
if (!v) return;
var w = [];
if (e(v.id)) {
t.forEach(function (z, A) { if (z && e(z.reqItemId) && e(z.reqItemId) === e(v.id)) w.push(A); });
}
if (w.length === 1) { u.achados.push({ idx: w[0], item: t[w[0]], via: "id" }); return; }
if (w.length > 1) { u.ambiguos.push({ alvo: v, quantos: w.length }); return; }
var x = f(v), y = [];
if (!x) { u.naoAchados.push({ alvo: v }); return; }
t.forEach(function (z, A) { if (z && f(z) === x) y.push(A); });
if (!y.length) { u.naoAchados.push({ alvo: v }); return; }
if (y.length > 1) { u.ambiguos.push({ alvo: v, quantos: y.length }); return; }
u.achados.push({ idx: y[0], item: t[y[0]], via: "conteudo" });
});
return u;
},
pendentes: function (r) {
var s = this.melhorPorItem(r), t = d(r && r.itens);
var u = [];
t.forEach(function (v, w) { if (!s[w]) u.push({ idx: w, item: v }); });
return u;
},
precosDoItem: function (r, s) {
var t = 0, u = this;
d(r && r.fornecedores).forEach(function (v, w) { if (u.preco(r, s, w) != null) t++; });
return t;
},
validar: function (r) {
var s = [];
if (!r || !Array.isArray(r.itens) || !r.itens.length) s.push("Inclua ao menos 1 item.");
else r.itens.forEach(function (t, u) {
if (!t.descricao) s.push("Item " + (u + 1) + " sem descrição.");
if (!(b(t.quantidade) > 0)) s.push("Item " + (u + 1) + " com quantidade inválida.");
});
if (!r || !Array.isArray(r.fornecedores) || r.fornecedores.length < 1) s.push("Inclua ao menos 1 fornecedor.");
else r.fornecedores.forEach(function (t, u) {
if (!t.nome) s.push("Fornecedor " + (u + 1) + " sem nome.");
if (b(t.frete) < 0) s.push("Fornecedor " + (u + 1) + " com frete negativo.");
Object.keys(t.precos || {}).forEach(function (v) {
if (!(Number(v) >= 0) || Number(v) >= (r.itens || []).length) return;
var w = t.precos[v];
if (w != null && w !== "" && !(b(w) > 0)) s.push("Preço inválido no fornecedor " + (u + 1) + ", item " + (Number(v) + 1) + ".");
});
});
return s;
}
};
g.num = b;
var h = { numero: 40, data: 10, descricao: 200, obra: 120, empresa: 120,
itemCodigo: 40, itemDescricao: 200, itemUnidade: 10,
nome: 80, condPgto: 120, cru: 40, alternativa: 300 };
var i = 200, j = 10;
function k(r, s) {
if (typeof r !== "string" && typeof r !== "number") return "";
var t = String(r).trim();
return s ? t.slice(0, s) : t;
}
function l(r) { return !!r && typeof r === "object" && !Array.isArray(r); }
function m(r) { return r === "__proto__" || r === "constructor" || r === "prototype"; }
function n(r, s) { return Object.prototype.hasOwnProperty.call(r, s); }
function o(r) { return JSON.parse(JSON.stringify(r)); }
function p(r) {
var s = String(r).replace(/\s|R\$/g, "");
return /^-?\d{1,3}(\.\d{3})*(,\d+)?$/.test(s)
|| /^-?\d{1,3}(,\d{3})*(\.\d+)?$/.test(s)
|| /^-?\d+([.,]\d+)?$/.test(s);
}
function q(r) {
if (typeof r === "number") return { ok: isFinite(r), valor: isFinite(r) ? r : 0, cru: String(r) };
if (typeof r !== "string") return { ok: false, valor: 0, cru: "" };
var s = r.trim();
if (!p(s)) return { ok: false, valor: 0, cru: s };
return { ok: true, valor: b(s), cru: s };
}
g.onlineAtiva = function (r, s) {
if (!r || !l(r.online)) return false;
var t = r.online;
if (t.encerradaEm) return false;
var u = Date.parse(t.expiraEm);
if (!isFinite(u)) return false;
var v = (s == null) ? Date.now() : s;
if (typeof v !== "number" || !isFinite(v)) return false;
return v < u;
};
g.onlineVencida = function (r, s) {
if (!r || !l(r.online)) return false;
if (!k(r.online.id)) return false;
if (r.online.encerradaEm) return false;
var t = Date.parse(r.online.expiraEm);
if (!isFinite(t)) return true;
var u = (s == null) ? Date.now() : s;
if (typeof u !== "number" || !isFinite(u)) return false;
return u >= t;
};
g.validarPublicacao = function (r) {
var s = [];
if (!r || typeof r !== "object") return ["Cotação inválida."];
var t = Array.isArray(r.itens) ? r.itens : [];
var u = Array.isArray(r.fornecedores) ? r.fornecedores : [];
if (r.status === "concluida") s.push("Cotação concluída não pode ser publicada.");
if (g.onlineAtiva(r)) s.push("Esta cotação já está publicada. Encerre antes de publicar de novo.");
if (!t.length) s.push("Inclua ao menos 1 item.");
if (t.length > i) s.push("No máximo " + i + " itens por cotação online (há " + t.length + ").");
var v = {};
t.forEach(function (x, y) {
var z = x && k(x.id);
if (!z) s.push("Item " + (y + 1) + " sem identificador — salve a cotação e tente de novo.");
else if (n(v, z)) s.push("Item " + (y + 1) + " com identificador repetido.");
else v[z] = 1;
if (!x || !k(x.descricao)) s.push("Item " + (y + 1) + " sem descrição.");
if (!x || !(b(x.quantidade) > 0)) s.push("Item " + (y + 1) + " com quantidade inválida.");
});
if (!u.length) s.push("Inclua ao menos 1 fornecedor.");
if (u.length > j) s.push("No máximo " + j + " fornecedores por cotação online (há " + u.length + ").");
var w = {};
u.forEach(function (x, y) {
var z = x && k(x.cid);
if (!z) s.push("Fornecedor " + (y + 1) + " sem identificador — salve a cotação e tente de novo.");
else if (n(w, z)) s.push("Fornecedor " + (y + 1) + " com identificador repetido.");
else w[z] = 1;
if (!x || !k(x.nome)) s.push("Fornecedor " + (y + 1) + " sem nome.");
});
return s;
};
g.snapshotPublicacao = function (r, s) {
r = r || {}; s = s || {};
var t = Array.isArray(r.itens) ? r.itens : [];
var u = Array.isArray(r.fornecedores) ? r.fornecedores : [];
return {
numero: k(r.numero, h.numero),
data: k(r.data, h.data),
descricao: k(r.descricao, h.descricao),
obra: k(s.obraNome, h.obra),
empresa: k(s.empresa, h.empresa),
itens: t.map(function (v) {
v = v || {};
return { id: k(v.id), codigo: k(v.codigo, h.itemCodigo), descricao: k(v.descricao, h.itemDescricao),
unidade: k(v.unidade, h.itemUnidade), quantidade: b(v.quantidade) };
}),
fornecedores: u.map(function (v) {
v = v || {};
return { cid: k(v.cid), nome: k(v.nome, h.nome) };
})
};
};
g.validarResposta = function (r, s) {
var t = [], u = {}, v = {};
try {
var w = Array.isArray(r) ? r : [];
var x = {};
w.forEach(function (J) {
var K = J && k(J.id);
if (K && !m(K)) x[K] = J;
});
if (!l(s)) s = {};
var y = s.precos;
var z = !l(y);
if (z) { t.push("Proposta sem preços."); y = {}; }
var A = 0, B = 0;
Object.keys(y).forEach(function (J) {
if (m(J) || !n(x, J)) { t.push("Item desconhecido: \"" + k(J, h.cru) + "\"."); B++; return; }
var K = y[J];
if (K == null) return;
if (typeof K !== "string" && typeof K !== "number") { t.push("Preço inválido no item \"" + k(x[J].descricao, h.cru) + "\"."); B++; return; }
if (typeof K === "string" && !K.trim()) return;
var L = q(K);
if (!L.ok || !(L.valor > 0)) { t.push("Preço inválido no item \"" + k(x[J].descricao, h.cru) + "\": \"" + k(L.cru, h.cru) + "\""); B++; return; }
u[J] = L.valor;
v[J] = k(L.cru, h.cru);
A++;
});
var C = {}, D = 0;
if (l(s.alternativas)) {
Object.keys(s.alternativas).forEach(function (J) {
var K = s.alternativas[J];
if (typeof K !== "string" || !K.trim()) return;
if (m(J) || !n(x, J)) { t.push("Item desconhecido: \"" + k(J, h.cru) + "\"."); B++; return; }
C[J] = k(K, h.alternativa);
D++;
});
}
if (!A && !D && !z && !B) t.push("Informe ao menos um preço.");
var E = 0;
if (s.frete != null && !(typeof s.frete === "string" && !s.frete.trim())) {
var F = q(s.frete);
if (!F.ok || F.valor < 0) t.push("Frete inválido: \"" + k(F.cru, h.cru) + "\".");
else E = F.valor;
}
var G = null;
if (s.prazoDias != null && !(typeof s.prazoDias === "string" && !s.prazoDias.trim())) {
var H = q(s.prazoDias);
if (!H.ok || H.valor < 0) t.push("Prazo de entrega inválido: \"" + k(H.cru, h.cru) + "\".");
else G = Math.round(H.valor);
}
var I = {
nome: k(s.nome, h.nome),
frete: c(E),
prazoDias: G,
condPgto: k(s.condPgto, h.condPgto),
precos: u,
precosCru: v
};
if (D) I.alternativas = C;
return { ok: t.length === 0, erros: t, resposta: t.length ? null : I };
} catch (J) {
return { ok: false, erros: ["Não foi possível ler a proposta enviada."], resposta: null };
}
};
g._alternativasQueFaltam = function (r, s, t) {
var u = [];
if (!l(r) || l(r.alternativas)) return u;
if (!l(s) || !l(s.alternativas)) return u;
var v = s.alternativas;
var w = l(s.precos) ? s.precos : {};
var x = l(r.precos) ? r.precos : {};
(Array.isArray(t) ? t : []).forEach(function (y, z) {
var A = y && k(y.id);
if (!A || m(A) || !n(v, A)) return;
var B = k(v[A], h.alternativa);
if (!B) return;
if (n(x, z) && b(x[z]) > 0) return;
u.push({ i: z, t: B, p: n(w, A) ? b(w[A]) : 0 });
});
return u;
};
g.aplicarResposta = function (r, s) {
function t(V) { return { aplicado: false, motivo: V, cot: r, ignorados: 0, substituidos: 0 }; }
if (!r || typeof r !== "object") return t("cotação inválida");
if (r.status === "concluida") return t("cotação concluída");
if (!l(s)) return t("resposta inválida");
if (!l(s.precos)) return t("proposta sem preços");
var u = k(s.cid);
var v = Array.isArray(r.fornecedores) ? r.fornecedores : [];
var w = -1;
v.forEach(function (V, W) { if (w < 0 && V && k(V.cid) === u && u) w = W; });
if (w < 0) return t("fornecedor não está na cotação");
var x = Date.parse(s.respondidoEm);
if (!isFinite(x)) return t("já aplicada");
var y = Date.parse(v[w].respondidoEm);
if (isFinite(y) && x < y) return t("já aplicada");
if (isFinite(y) && x === y) {
var z = g._alternativasQueFaltam(v[w], s, r.itens);
if (!z.length) return t("já aplicada");
var A = o(r);
var B = A.fornecedores[w];
if (!l(B.precos)) B.precos = {};
B.alternativas = {}; B.alternativasAceitas = {};
var C = 0;
z.forEach(function (V) { B.alternativas[V.i] = V.t; if (V.p > 0) { B.precos[V.i] = V.p; C++; } });
return { aplicado: true, motivo: "", cot: A, ignorados: 0, aplicados: C, substituidos: 0, completadas: z.length };
}
var D = o(r);
var E = D.fornecedores[w];
var F = Array.isArray(D.itens) ? D.itens : [];
var G = l(s.precos) ? s.precos : {};
var H = {}, I = {}, J = 0;
F.forEach(function (V, W) {
var X = V && k(V.id);
if (!X || m(X) || !n(G, X)) return;
I[X] = 1;
var Y = b(G[X]);
if (Y > 0) { H[W] = Y; J++; }
});
var K = 0;
Object.keys(G).forEach(function (V) { if (!n(I, V)) K++; });
var L = 0;
var M = l(v[w].precos) ? v[w].precos : {};
F.forEach(function (V, W) {
if (!n(M, W)) return;
var X = M[W];
if (X == null || X === "" || !(b(X) > 0)) return;
if (!n(H, W)) L++;
});
E.precos = H;
var N = l(s.alternativas) ? s.alternativas : {};
var O = l(v[w].alternativas) ? v[w].alternativas : {};
var P = l(v[w].alternativasAceitas) ? v[w].alternativasAceitas : {};
var Q = {}, R = {}, S = 0;
F.forEach(function (V, W) {
var X = V && k(V.id);
if (!X || m(X) || !n(N, X)) return;
var Y = k(N[X], h.alternativa);
if (!Y) return;
Q[W] = Y; S++;
if (P[W] === true && O[W] === Y) R[W] = true;
});
if (S) { E.alternativas = Q; E.alternativasAceitas = R; }
else { delete E.alternativas; delete E.alternativasAceitas; }
var T = b(s.frete);
E.frete = T >= 0 ? c(T) : 0;
E.prazoDias = (s.prazoDias == null || s.prazoDias === "") ? null : Math.max(0, Math.round(b(s.prazoDias)));
var U = k(s.condPgto, h.condPgto);
if (U) E.condPgto = U;
E.respondidoEm = String(s.respondidoEm);
if (l(D.online) && Array.isArray(D.online.convites)) {
D.online.convites.forEach(function (V) { if (V && k(V.cid) === u) V.respondidoEm = E.respondidoEm; });
}
return { aplicado: true, motivo: "", cot: D, ignorados: K, aplicados: J, substituidos: L };
};
g.aplicarRespostas = function (r, s) {
var t = r, u = 0, v = [], w = 0;
(Array.isArray(s) ? s : []).forEach(function (x) {
var y = g.aplicarResposta(t, x);
if (y.aplicado) { t = y.cot; u++; w += (y.substituidos || 0); }
else v.push({ cid: l(x) ? k(x.cid) : "", motivo: y.motivo });
});
return { cot: t, aplicadas: u, ignoradas: v, substituidos: w };
};
g.respostasNovas = function (r, s) {
if (!r || typeof r !== "object" || !l(s)) return 0;
var t = l(s.online) ? s.online : s;
var u = Array.isArray(t.convites) ? t.convites : [];
var v = {}, w = {};
(Array.isArray(r.fornecedores) ? r.fornecedores : []).forEach(function (y) {
var z = y && k(y.cid);
if (z && !m(z)) { v[z] = Date.parse(y.respondidoEm); w[z] = y; }
});
var x = 0;
u.forEach(function (y) {
if (!l(y) || !l(y.resposta)) return;
if (!l(y.resposta.precos)) return;
var z = k(y.cid);
if (!z || !n(v, z)) return;
var A = Date.parse(y.resposta.respondidoEm);
if (!isFinite(A)) return;
var B = v[z];
if (!isFinite(B) || A > B) x++;
else if (A === B && g._alternativasQueFaltam(w[z], y.resposta, r.itens).length) x++;
});
return x;
};
a.Cotacoes = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : globalThis);
