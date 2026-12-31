/*RA:a3b1fa8ceddb7f9140171b11ee4e5fb2:bd9a5af35eb5aad64c6307f91137fd0b*/
(function (a) {
"use strict";
var b = {};
var c = 15, d = 7, e = 90;
b.LEMBRETE_DIAS_PADRAO = c;
function f(p) { return p == null ? "" : String(p); }
function g(p) { return Object.prototype.toString.call(p) === "[object Array]" ? p : []; }
function h(p) {
p = f(p);
try { return p.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (q) { return p; }
}
function i(p) { return h(p).toLowerCase().replace(/[^a-z0-9,.%/]+/g, " ").replace(/\s+/g, " ").trim(); }
function j(p) { return Math.round(p * 100) / 100; }
function k(p, q) { return Number(p).toFixed(q == null ? 2 : q).replace(".", ","); }
b.norm = i;
b.lerPreco = function (p) {
if (typeof p === "number") return isFinite(p) && p >= 0 ? j(p) : null;
var q = f(p).replace(/R\$/gi, "").replace(/\s+/g, "");
if (!q) return null;
if (!/^\d[\d.,]*$/.test(q)) return null;
if (q.indexOf(",") >= 0) q = q.replace(/\./g, "").replace(",", ".");
else if (/^\d{1,3}(\.\d{3})+$/.test(q)) q = q.replace(/\./g, "");
var r = parseFloat(q);
return isFinite(r) && r >= 0 ? j(r) : null;
};
var l = { "UN": "UN", "UND": "UN", "UNID": "UN", "UNIDADE": "UN", "PC": "UN", "PÇ": "UN", "PCA": "UN", "PECA": "UN", "PÇA": "UN",
"M": "M", "ML": "M", "MT": "M", "METRO": "M", "M2": "M2", "M²": "M2", "M3": "M3", "M³": "M3", "KG": "KG", "L": "L", "LT": "L",
"CX": "CX", "CAIXA": "CX", "PCT": "PCT", "PACOTE": "PCT", "SC": "SC", "SACO": "SC", "DZ": "DZ", "CJ": "CJ", "JG": "CJ", "TON": "T", "T": "T" };
b.unidade = function (p) {
var q = h(f(p)).toUpperCase().replace(/[^A-Z0-9²³Ç]/g, "");
q = q.replace("²", "2").replace("³", "3");
return l[q] || (q && q.length <= 5 ? q : "UN");
};
b.medidas = function (p) {
var q = h(f(p)).toUpperCase().replace(/×/g, "X");
var r = /(\d+(?:[.,]\d+)?)\s*(?:CM)?\s*X\s*(\d+(?:[.,]\d+)?)\s*(?:CM)?\s*X\s*(\d+(?:[.,]\d+)?)\s*(?:M\b)?/.exec(q);
if (!r) return null;
var s = parseFloat(r[1].replace(",", ".")), t = parseFloat(r[2].replace(",", ".")), u = parseFloat(r[3].replace(",", "."));
if (!(s > 0 && t > 0 && u > 0) || u > 12) return null;
return { larg: s, esp: t, comp: u };
};
var m = /(R\$\s*)?(\d{1,3}(?:\.\d{3})+,\d{2}|\d+,\d{2})(?:\s*(?:\/\s*)?(UN|UND|UNID|PC|PÇ|M²|M2|M³|M3|ML|M|KG|L|CX|PCT|SC|CJ)(?![A-Za-z0-9²³]))?/gi;
b.extrairDeTexto = function (p) {
var q = f(p).split(/\r?\n/), r = [], s = "", t = 0;
q.forEach(function (u) {
var v = u.replace(/\s+/g, " ").trim();
if (!v) return;
m.lastIndex = 0;
var w = [], x;
while ((x = m.exec(v)) !== null) w.push({ txt: x[0], valor: x[2], un: x[3] || "", temRS: !!x[1], ini: x.index });
var y = w.filter(function (F) { return F.temRS || F.un; });
if (!y.length && w.length) {
var z = w[w.length - 1];
var A = v.slice(z.ini + z.txt.length);
if (!/^\s*[xX×]/.test(A) && !/[xX×]\s*$/.test(v.slice(0, z.ini))) y = [z];
}
if (!y.length) { s = v; t++; return; }
var B = y[0], C = null;
y.slice(1).forEach(function (F) { if (/M[²2]/i.test(F.un) && C === null) C = b.lerPreco(F.valor); });
if (/M[²2]/i.test(B.un) && y.length > 1) { C = b.lerPreco(B.valor); B = y[1]; }
var D = v;
y.forEach(function (F) { D = D.replace(F.txt, " "); });
D = D.replace(/R\$/gi, " ").replace(/\s+/g, " ").replace(/^[\s\-–—:|]+|[\s\-–—:|]+$/g, "").trim();
if (D.length < 3 && s) D = s;
if (D.length < 3) { t++; return; }
var E = { descricao: D, unidade: b.unidade(B.un || "UN"), preco: b.lerPreco(B.valor), linha: v };
if (C !== null) E.precoM2 = C;
r.push(E);
s = "";
});
return { itens: r, ignoradas: t };
};
b.deIA = function (p) {
var q = g(p && p.itens);
return q.map(function (r) {
r = r || {};
var s = f(r.descricao || r.produto || r.nome).replace(/\s+/g, " ").trim();
if (r.medidas && s.indexOf(f(r.medidas)) < 0) s = (s + " " + f(r.medidas)).trim();
var t = b.lerPreco(r.preco != null && r.preco !== "" ? r.preco : (r.valorUnitario != null && r.valorUnitario !== "" ? r.valorUnitario : r.valor));
if (t === 0) t = null;
var u = { descricao: s, unidade: b.unidade(r.unidade || "UN"), preco: t };
var v = b.lerPreco(r.precoM2);
if (v) u.precoM2 = v;
if (r.observacao) u.observacao = f(r.observacao).slice(0, 200);
return u;
}).filter(function (r) { return r.descricao.length >= 3; });
};
b.conferir = function (p) {
var q = g(p).map(function (t) {
var u = {}; for (var v in t) if (Object.prototype.hasOwnProperty.call(t, v)) u[v] = t[v];
u.alertas = [];
u.pendente = !(u.preco > 0);
if (u.pendente) u.alertas.push("sem preço — não vai ao banco até ser preenchido");
return u;
});
q.forEach(function (t) {
if (!(t.preco > 0) || !(t.precoM2 > 0)) return;
var u = b.medidas(t.descricao);
if (!u) return;
var v = j(u.larg / 100 * u.comp * t.precoM2);
if (Math.abs(v - t.preco) > 0.02) t.alertas.push("não bate com o R$/m² do catálogo (" + String(u.larg).replace(".", ",") + " cm × " + k(u.comp) + " m × R$ " + k(t.precoM2) + " = R$ " + k(v) + ")");
});
var r = {};
q.forEach(function (t, u) {
if (!(t.preco > 0)) return;
var v = b.medidas(t.descricao);
if (!v) return;
var w = i(t.descricao).split(/\d/)[0].trim();
var x = w + "|" + v.larg + "x" + v.esp;
(r[x] = r[x] || []).push({ i: u, pm: t.preco / v.comp });
});
Object.keys(r).forEach(function (t) {
var u = r[t];
if (u.length < 3) return;
var v = u.map(function (x) { return x.pm; }).sort(function (x, y) { return x - y; });
var w = v[Math.floor(v.length / 2)];
u.forEach(function (x) {
if (Math.abs(x.pm - w) / w > 0.25) q[x.i].alertas.push("preço por metro destoa dos outros comprimentos da mesma peça (R$ " + k(x.pm) + "/m × mediana R$ " + k(w) + "/m) — confira o dígito");
});
});
var s = {};
q.forEach(function (t) {
var u = i(t.descricao) + "|" + t.unidade;
if (s[u]) t.alertas.push("item repetido na lista");
s[u] = 1;
});
return q;
};
var n = { LTDA: 1, ME: 1, EPP: 1, EIRELI: 1, SA: 1, S: 1, A: 1, DE: 1, DA: 1, DO: 1, DAS: 1, DOS: 1, E: 1, COMERCIO: 1, COM: 1, IND: 1, INDUSTRIA: 1 };
b.sigla = function (p, q) {
q = q || {};
var r = h(f(p)).toUpperCase().replace(/[^A-Z0-9 ]/g, " ").split(/\s+/).filter(function (z) { return z && !n[z]; });
var s = r[0] || "FORNECEDOR";
if (s.length < 3) s = (s + (r[1] || "XX")).replace(/\s/g, "");
var t = s.slice(1).replace(/[^BCDFGHJKLMNPQRSTVWXYZ]/g, "").split("");
var u = [];
if (t.length >= 2) u.push(s[0] + t[t.length - 2] + t[t.length - 1]);
if (t.length >= 2) u.push(s[0] + t[0] + t[1]);
u.push(s.slice(0, 3));
for (var v = 0; v < t.length; v++) for (var w = v + 1; w < t.length; w++) u.push(s[0] + t[v] + t[w]);
for (var x = 2; x <= 9; x++) u.push(s.slice(0, 2) + x);
for (var y = 0; y < u.length; y++) if (/^[A-Z][A-Z0-9]{2}$/.test(u[y]) && !q[u[y]]) return u[y];
return s[0] + "X" + String(Math.floor(Math.random() * 9) + 1);
};
b.siglasDoBanco = function (p, q) {
var r = {}, s = "";
g(p).forEach(function (t) {
var u = /^PROP-([A-Z][A-Z0-9]{2})-\d{3}$/.exec(f(t && t.codigo));
if (!u) return;
var v = t.fornecedorRef && t.fornecedorRef.id ? String(t.fornecedorRef.id) : "";
if (v && v === String(q)) { if (!s) s = u[1]; }
else r[u[1]] = 1;
});
return { deOutros: r, minha: s };
};
b.planoAplicar = function (p) {
p = p || {};
var q = p.fornecedor || {}, r = f(q.id), s = f(q.nome).trim();
if (!r) throw new Error("planoAplicar: fornecedor sem id");
var t = g(p.base), u = f(p.sigla).toUpperCase();
if (!/^[A-Z][A-Z0-9]{2}$/.test(u)) throw new Error("planoAplicar: sigla inválida (" + u + ")");
var v = f(p.agora), w = f(p.data), x = f(p.grupo) || "MATERIAL";
var y = s ? " (" + h(s).toUpperCase() + ")" : "";
var z = {}, A = [], B = {};
t.forEach(function (J) {
if (!J || !J.codigo) return;
z[f(J.codigo).toLowerCase()] = J;
var K = J.fornecedorRef && J.fornecedorRef.id ? String(J.fornecedorRef.id) : "";
if (K === r && f(J.tipoItem || "insumo") === "insumo") A.push(J);
else if (f(J.tipoItem) === "insumo" || !J.tipoItem) B[i(J.descricao) + "|" + b.unidade(J.unidade)] = J;
});
var C = {};
A.forEach(function (J) { C[i(J.descricao) + "|" + b.unidade(J.unidade)] = J; });
var D = 0, E = "PROP-" + u + "-";
t.forEach(function (J) {
var K = f(J && J.codigo);
if (K.indexOf(E) === 0) { var L = parseInt(K.slice(E.length), 10); if (L > D) D = L; }
});
function F() {
for (var J = 0; J < 1000; J++) {
D++;
var K = E + ("00" + D).slice(-3);
if (!z[K.toLowerCase()]) { z[K.toLowerCase()] = { codigo: K, _reservado: true }; return K; }
}
throw new Error("planoAplicar: sem código livre para " + E);
}
function G(J) {
var K = h(f(J)).toUpperCase().replace(/\s+/g, " ").trim();
if (y && K.indexOf(y.trim()) < 0) K += y;
return K.slice(0, 200);
}
var H = { criar: [], atualizar: [], sumidos: [], colisoes: [], pendentes: [] }, I = {};
g(p.itens).forEach(function (J) {
if (!J || J.incluir === false) return;
var K = G(J.descricao), L = b.unidade(J.unidade);
if (!(J.preco > 0)) { H.pendentes.push({ descricao: K, unidade: L }); return; }
var M = i(K) + "|" + L;
if (I[M]) return;
I[M] = 1;
var N = "Fornecedor: " + s + " | preço do catálogo em " + w.split("-").reverse().join("/") + (p.origem ? " (" + f(p.origem) + ")" : "") + (J.precoM2 ? " | R$ " + k(J.precoM2) + "/m²" : "");
var O = C[M];
if (O) {
var P = {}; for (var Q in O) if (Object.prototype.hasOwnProperty.call(O, Q)) P[Q] = O[Q];
P.custoUnitario = J.preco; P.custoMAT = J.preco; P.custoMO = 0; P.custoEQ = 0;
P.precoData = w; P.catalogoVersao = p.versao || 1; P.atualizadoEm = v; P.observacao = N;
P.fornecedorRef = { id: r, nome: s };
delete P.foraDoCatalogoDesde;
H.atualizar.push(P);
return;
}
var R = B[M];
if (R) { H.colisoes.push({ descricao: K, unidade: L, codigoExistente: R.codigo }); return; }
H.criar.push({ codigo: F(), descricao: K, unidade: L, custoUnitario: J.preco, custoMO: 0, custoMAT: J.preco, custoEQ: 0,
tipoItem: "insumo", origem: "PROPRIA", categoria: "MAT", grupo: x, grupoCompra: x,
fornecedorRef: { id: r, nome: s }, precoData: w, catalogoVersao: p.versao || 1, observacao: N,
criadoEm: v, atualizadoEm: v, criadoPor: f(p.autor) });
});
if (p.marcarSumidos !== false) {
A.forEach(function (J) {
var K = i(J.descricao) + "|" + b.unidade(J.unidade);
if (I[K] || J.foraDoCatalogoDesde) return;
var L = {}; for (var M in J) if (Object.prototype.hasOwnProperty.call(J, M)) L[M] = J[M];
L.foraDoCatalogoDesde = w; L.atualizadoEm = v;
H.sumidos.push(L);
});
}
H.gravar = H.criar.concat(H.atualizar, H.sumidos);
return H;
};
b.lembretePadrao = function (p) {
return { ativo: true, dias: c, email: true, whatsapp: true, desde: f(p).slice(0, 10) };
};
b.diasLembrete = function (p) {
var q = parseInt(p, 10);
if (!isFinite(q)) return c;
return Math.max(d, Math.min(e, q));
};
function o(p) { var q = Date.parse(f(p).slice(0, 10) + "T12:00:00Z"); return isFinite(q) ? q : NaN; }
b.lembretesDevidos = function (p, q) {
var r = o(q), s = [];
if (!isFinite(r)) return s;
g(p).forEach(function (t) {
var u = t && t.catalogo, v = u && u.lembrete;
if (!v || !v.ativo || u.parado) return;
var w = !!(v.email && /@/.test(f(t.email)));
var x = !!(v.whatsapp && f(t.whatsapp || t.telefone).replace(/\D/g, "").length >= 10);
if (!w && !x) return;
var y = [u.ultimaVersaoEm, u.ultimoPedidoEm, v.desde].map(o).filter(isFinite);
if (!y.length) return;
var z = Math.max.apply(null, y);
var A = b.diasLembrete(v.dias);
var B = Math.floor((r - z) / 86400000);
if (B >= A) s.push({ id: t.id, nome: f(t.nome), passados: B, dias: A, email: w, whatsapp: x });
});
return s;
};
b.mensagemLembrete = function (p, q, r) {
var s = f(p && (p.contato || p.nome)).split("(")[0].trim();
return "Olá" + (s ? ", " + s : "") + "! Aqui é a " + (f(q) || "nossa empresa") + ". " +
"Seus preços ou produtos mudaram nos últimos dias? Se sim, mande o catálogo atualizado (PDF, foto ou link)" +
(r ? " neste link: " + r : " respondendo esta mensagem") + ". Se não mudou nada, é só ignorar. Obrigado!";
};
a.CatalogoForn = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
