/*RA:5473d0e03c8bbb6cffd584b46489169e:b2abaff1670fd63a5a0617cca3c60f0e*/
(function (a) {
"use strict";
var b = 12 * 3600 * 1000;
var c = 3000;
var d = "orcapro:bcb:sgs:";
var e = {
ipca: { id: "ipca", codigo: 433, nome: "IPCA", orgao: "IBGE", descricao: "Índice Nacional de Preços ao Consumidor Amplo (variação mensal %)" },
incc: { id: "incc", codigo: 192, nome: "INCC-M", orgao: "FGV", descricao: "Índice Nacional de Custo da Construção — Mercado (variação mensal %)" },
igpm: { id: "igpm", codigo: 189, nome: "IGP-M", orgao: "FGV", descricao: "Índice Geral de Preços — Mercado (variação mensal %)" }
};
function f(y) { return y == null ? "" : String(y); }
function g(y) { return (y < 10 ? "0" : "") + y; }
function h(y) { return Object.prototype.toString.call(y) === "[object Array]" ? y : []; }
function i(y) { return /^\d{4}-(0[1-9]|1[0-2])$/.test(f(y)); }
function j(y, z) {
var A = parseInt(y.slice(0, 4), 10), B = parseInt(y.slice(5, 7), 10) - 1 + z;
A += Math.floor(B / 12); B = ((B % 12) + 12) % 12;
return A + "-" + g(B + 1);
}
function k(y, z) {
var A = [], B = j(y, 1), C = 0;
while (B <= z && C++ < 600) { A.push(B); B = j(B, 1); }
return A;
}
function l(y, z, A) {
var B = "01/" + z.slice(5, 7) + "/" + z.slice(0, 4);
var C = "28/" + A.slice(5, 7) + "/" + A.slice(0, 4);
return "https://api.bcb.gov.br/dados/serie/bcdata.sgs." + y + "/dados?formato=json&dataInicial=" + B + "&dataFinal=" + C;
}
function m(y) {
var z = [], A = {}, B = 0, C = null;
if (typeof y === "string") {
var D = y.replace(/^\s+|\s+$/g, "");
if (D.charAt(0) === "[") { try { C = JSON.parse(D); } catch (E) { C = null; } }
else {
C = [];
D.split(/\r?\n/).forEach(function (E) {
var F = E.split(/[;\t]/); if (F.length < 2) return;
var G = F[0].replace(/^\s+|\s+$/g, "");
var H = /^(\d{4})-(\d{2})/.exec(G), I = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(G), J = /^(\d{2})\/(\d{4})$/.exec(G);
var K = H ? H[1] + "-" + H[2] : (I ? I[3] + "-" + I[2] : (J ? J[2] + "-" + J[1] : ""));
C.push({ mes: K, valor: F[1] });
});
}
} else C = y;
h(C).forEach(function (E) {
if (!E) { B++; return; }
var F = E.mes || "";
if (!F && E.data) { var G = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(f(E.data)); if (G) F = G[3] + "-" + G[2]; }
var H = f(E.valor).replace(/\s/g, "");
var I = H.indexOf(",") >= 0 ? parseFloat(H.replace(/\./g, "").replace(",", ".")) : parseFloat(H);
if (!i(F) || !isFinite(I)) { B++; return; }
if (A[F]) return;
A[F] = 1; z.push({ mes: F, valor: I });
});
z.sort(function (E, F) { return E.mes < F.mes ? -1 : (E.mes > F.mes ? 1 : 0); });
return { pontos: z, descartados: B };
}
function n(y, z, A) {
if (!i(z) || !i(A)) return { ok: false, erro: "Informe o mês-base e o mês-alvo (AAAA-MM)." };
if (A <= z) return { ok: false, erro: "O mês-alvo precisa ser DEPOIS do mês-base (o mês-base já está no preço)." };
var B = {}; h(y).forEach(function (H) { B[H.mes] = H.valor; });
var C = k(z, A), D = [], E = 1, F = [];
C.forEach(function (H) {
if (B[H] === undefined) { D.push(H); return; }
E *= 1 + B[H] / 100;
F.push({ mes: H, valor: B[H], acumulado: E });
});
if (D.length) {
var G = ""; h(y).forEach(function (H) { if (H.mes > G) G = H.mes; });
return { ok: false, faltam: D, erro: "A série não tem " + (D.length === 1 ? "o mês " : "os meses ") + D.slice(0, 6).join(", ") + (D.length > 6 ? "…" : "") +
(G ? " (último mês divulgado na série: " + G + ")" : "") + ". Escolha um mês-alvo já divulgado — o sistema não estima índice." };
}
return { ok: true, fator: E, pct: (E - 1) * 100, meses: F, mesBase: z, mesAlvo: A,
regra: "Fator = produto de (1 + variação mensal) dos meses de " + C[0] + " a " + C[C.length - 1] + " (o mês-base " + z + " fica de fora: já está no preço)." };
}
function o() { try { return a.localStorage || null; } catch (y) { return null; } }
function p(y, z) {
var A = (z && z.storage) || o(); if (!A) return null;
try { var B = JSON.parse(A.getItem(d + y) || "null"); return B && h(B.pontos).length ? B : null; } catch (C) { return null; }
}
function q(y, z, A) {
var B = (A && A.storage) || o(); if (!B) return;
try { B.setItem(d + y, JSON.stringify(z)); } catch (C) {}
}
var r = 0, s = {};
function t(y, z, A, B) {
B = B || {};
var C = e[y];
var D = B.Promise || a.Promise;
if (!C) return D.reject(new Error("Índice desconhecido."));
var E = B.agora != null ? B.agora : new Date().getTime();
var F = l(C.codigo, z, A);
var G = p(C.codigo, B);
var H = function (K) {
if (!K) return false;
var L = K.pontos, M = K.mesIni || "", N = K.mesFim || "";
return M && N && M <= z && N >= A && L.length > 0;
};
if (G && H(G) && E - G.baixadoEm < b) {
return D.resolve({ pontos: G.pontos, fonte: { url: G.url, baixadoEm: G.baixadoEm, deCache: true } });
}
var I = B.fetch || (a.fetch ? function (K, L) { return a.fetch(K, L); } : null);
function J(K) {
if (G && H(G)) return { pontos: G.pontos, fonte: { url: G.url, baixadoEm: G.baixadoEm, deCache: true, velho: true, motivo: K } };
var L = new Error("Não consegui baixar a série do Banco Central (" + K + "). Verifique a internet ou cole a série na caixa abaixo.");
L.semRede = true; throw L;
}
if (!I) return D.resolve().then(function () { return J("navegador sem fetch"); });
if (s[C.codigo]) return s[C.codigo];
if (!B.semFreio && E - r < c && r) {
return D.resolve().then(function () { return J("aguarde alguns segundos entre consultas"); });
}
r = E;
s[C.codigo] = D.resolve().then(function () { return I(F); }).then(function (K) {
if (!K || !K.ok) throw new Error("HTTP " + (K && K.status));
return K.json();
}).then(function (K) {
var L = m(K);
if (!L.pontos.length) throw new Error("resposta sem dados");
q(C.codigo, { baixadoEm: E, url: F, mesIni: z, mesFim: A, pontos: L.pontos }, B);
delete s[C.codigo];
return { pontos: L.pontos, fonte: { url: F, baixadoEm: E, deCache: false } };
}).then(null, function (K) {
delete s[C.codigo];
return J(K && K.message ? K.message : "falha de rede");
});
return s[C.codigo];
}
function u(y, z, A) {
var B = [], C = 0, D = 0;
h(y && y.etapas).forEach(function (E) {
h(E.itens).forEach(function (F) {
var G = Number(F.custoUnitario) || 0;
if (!(G > 0) || F.qtdPendente || F.opcional) return;
var H = Math.round(G * z * 100) / 100;
B.push({ etapaId: E.id, itemId: F.id, antes: G, depois: H });
});
});
B.forEach(function (E) { C += E.antes; D += E.depois; });
return { itens: B, somaUnitariosAntes: C, somaUnitariosDepois: D };
}
function v(y, z, A, B, C) {
C = C || a.Orcamento;
if (!y || !z || !z.ok) return { ok: false, erro: "Calcule o fator antes de aplicar." };
if (y.reajusteIndice) return { ok: false, erro: "Este orçamento já foi reajustado por índice. Desfaça o reajuste anterior antes de aplicar outro." };
var D = y.licitacao || null;
if (D && (D.descontoLinear || D.descontoItens)) return { ok: false, erro: "Há desconto de licitação aplicado. Desfaça-o antes de reajustar por índice." };
if (y.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de reajustar." };
var E = u(y, z.fator, C);
if (!E.itens.length) return { ok: false, erro: "Nenhum item com custo unitário para reajustar." };
var F = C.totais(y).precoVenda;
var G = E.itens.map(function (I) { return { e: I.etapaId, i: I.itemId, a: I.antes }; });
E.itens.forEach(function (I) { C.atualizarItem(y, I.etapaId, I.itemId, { custoUnitario: I.depois }); });
var H = C.totais(y).precoVenda;
y.reajusteIndice = {
aplicadoEm: new Date().toISOString(), indice: A, codigoSgs: e[A].codigo, mesBase: z.mesBase, mesAlvo: z.mesAlvo,
fator: z.fator, fonte: B && B.url ? B.url : "", itens: G, totalAntes: F, totalDepois: H
};
return { ok: true, itens: E.itens.length, totalAntes: F, totalDepois: H };
}
function w(y, z) {
z = z || a.Orcamento;
var A = y && y.reajusteIndice;
if (!A) return { ok: false, erro: "Não há reajuste por índice para desfazer." };
h(A.itens).forEach(function (C) { z.atualizarItem(y, C.e, C.i, { custoUnitario: C.a }); });
var B = h(A.itens).length;
delete y.reajusteIndice;
return { ok: true, itens: B };
}
function x(y, z, A, B) {
if (!z || !z.ok) return { ok: false, erro: "Calcule o fator antes." };
var C = Number(y) || 0;
if (!(C > 0)) return { ok: false, erro: "O contrato não tem valor vigente para reajustar." };
var D = Math.round(C * (z.fator - 1) * 100) / 100;
var E = e[A];
var F = "Reajuste por " + E.nome + " (" + E.orgao + "), série " + E.codigo + " do SGS/Banco Central: " + z.pct.toFixed(4).replace(".", ",") + "% acumulado de " +
z.meses[0].mes + " a " + z.mesAlvo + " (data-base " + z.mesBase + "), sobre o valor vigente de R$ " + C.toFixed(2).replace(".", ",") + ". " + z.regra +
(B && B.url ? " Fonte: " + B.url : "");
return { ok: true, valor: D, motivo: F, fundamento: "Lei 14.133/2021, art. 135 (reajuste em sentido estrito) — conferir cláusula de reajuste do contrato" };
}
a.ReajusteIndice = {
SERIES: e, TTL_MS: b, INTERVALO_MIN_MS: c,
mesOk: i, mesAdd: j, urlSerie: l, lerSerie: m, fatorAcumulado: n,
obterSerie: t, planoOrcamento: u, aplicarOrcamento: v, desfazerOrcamento: w,
aditivoDeContrato: x,
_reset: function () { r = 0; s = {}; }
};
if (typeof module !== "undefined" && module.exports) module.exports = a.ReajusteIndice;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
