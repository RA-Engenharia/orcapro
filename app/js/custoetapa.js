/*RA:2f55b282ccc892f9907c680bdd77d328:f71c72055d1ae40750ae67aee842be75*/
(function (a) {
"use strict";
function b(p) {
if (typeof p === "number") return isFinite(p) ? p : 0;
if (p == null) return 0;
var q = String(p).trim();
if (!q) return 0;
q = q.replace(/[^0-9.,\-]/g, "");
if (!q) return 0;
var r = q.indexOf(",") > -1, s = q.indexOf(".") > -1;
if (r && s) {
if (q.lastIndexOf(",") > q.lastIndexOf(".")) q = q.replace(/\./g, "").replace(",", ".");
else q = q.replace(/,/g, "");
} else if (r) {
q = (q.match(/,/g) || []).length > 1 ? q.replace(/,/g, "") : q.replace(",", ".");
} else if (s && (q.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(q)) q = q.replace(/\./g, "");
else { var t = q.lastIndexOf("."); q = q.slice(0, t).replace(/\./g, "") + "." + q.slice(t + 1); }
} else if (s && /^-?\d{1,3}(\.\d{3})+$/.test(q) && !/^-?0\./.test(q)) {
q = q.replace(/\./g, "");
}
var u = parseFloat(q);
return isFinite(u) ? u : 0;
}
function c(p) { return Array.isArray(p) ? p : []; }
function d(p) {
var q = Math.abs(b(p)), r = q.toFixed(2).split(".");
return "R$ " + (b(p) < 0 ? "-" : "") + r[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + r[1];
}
function e(p) { return String(p == null ? "" : p).trim(); }
function f(p) { return e(p.status).toLowerCase() === "cancelado"; }
function g(p) {
var q = e(p.status).toLowerCase();
return q === "" || q === "pago";
}
var h = { compra: "compra recebida", nota: "nota fiscal", folha: "folha",
medicao: "medição", frota: "frota", semCarimbo: "sem origem identificada",
ponto: "ponto", folhaSemanal: "folha semanal", rapido: "gasto rápido",
foraDoOrcamento: "etapa fora do orçamento atual",
estornoOrfao: "estorno cujo lançamento original não está mais na base",
estornoOutraObra: "estorno de um lançamento que hoje está em outra obra" };
function i(p) { return h[p] || e(p); }
function j(p) {
if (e(p.retencaoDe)) return "medicao";
var q = e(p.docTipo).toUpperCase();
if (q === "PC") return "compra";
if (q === "NF") return "nota";
if (q === "MED") return "medicao";
if (q === "FOL") return "folha";
if (q === "PON") return "ponto";
if (q === "FSM") return "folhaSemanal";
if (q === "FRT") return "frota";
if (e(p.origem).toLowerCase() === "rapido") return "rapido";
var r = e(p.desc).toLowerCase();
if (/^folha /.test(r)) return "folha";
if (/^compra /.test(r)) return "compra";
if (/medi[cç][aã]o/.test(r)) return "medicao";
if (/^frota|ve[ií]culo/.test(r)) return "frota";
return "semCarimbo";
}
function k(p, q) {
q = q || {};
var r = e(q.obraId), s = e(q.tipo), t = e(q.de), u = e(q.ate);
var v = 0, w = 0;
c(p).forEach(function (x) {
if (!x) return;
if (s && e(x.tipo) !== s) return;
if (r && e(x.obraId) !== r) return;
if (f(x)) return;
if (t || u) {
var y = e(x.data).slice(0, 10);
if (!y) return;
if (t && y < t) return;
if (u && y > u) return;
}
v += b(x.valor); w++;
});
return { valor: v, n: w };
}
function l(p) {
var q = [], r = {};
c(p && p.etapas).forEach(function (s) {
var t = {
etapaId: s.id, subEtapaId: "", nivel: 1,
nome: (s.codigo ? s.codigo + " " : "") + (s.nome || "Etapa"),
previsto: 0, comprometido: 0, realizadoCompetencia: 0, realizadoCaixa: 0
};
q.push(t); r[s.id] = t;
c(s.subetapas).forEach(function (u) {
var v = {
etapaId: s.id, subEtapaId: u.id, nivel: 2,
nome: (u.codigo ? u.codigo + " " : "") + (u.nome || "Subetapa"),
previsto: 0, comprometido: 0, realizadoCompetencia: 0, realizadoCaixa: 0
};
q.push(v); r[u.id] = v;
});
c(s.itens).forEach(function (u) {
var v = b(u.quantidade) * b(u.custoUnitario);
t.previsto += v;
var w = e(u.subEtapaId);
if (w && r[w] && r[w].nivel === 2) r[w].previsto += v;
});
});
return { linhas: q, porId: r };
}
function m(p, q, r, s) {
var t = p[e(q)];
if (!t) return false;
t[r] += s;
if (t.nivel === 2) {
var u = p[t.etapaId];
if (u && u !== t) u[r] += s;
}
return true;
}
function n(p) {
p = p || {};
var q = e(p.obraId);
var r = l(p.orcamento);
var s = r.linhas, t = r.porId;
var u = { valor: 0, n: 0, porOrigem: {} };
var v = { valor: 0, n: 0 };
var w = p.apropriar || null;
var x = (w && typeof w.lanc === "function") ? w.lanc : null;
var y = (w && typeof w.pedido === "function") ? w.pedido : null;
var z = (x || y) ? { realizado: { valor: 0, caixa: 0, n: 0, porCentro: {} },
comprometido: { valor: 0, n: 0, porCentro: {} } } : null;
var A = 0, B = 0;
function C(W) { return Math.round(b(W)) / 100; }
function D(W, X, Y) {
if (!W) return null;
var Z = null;
try { Z = W(X); } catch ($) { Z = null; }
if (!Array.isArray(Z) || !Z.length) return null;
var _ = 0;
Z.forEach(function ($) { _ += C($ && $.c); });
if (Math.abs(_ - Y) > 0.005) {
A++; B += (_ - Y);
}
return Z;
}
var E = p.jaEDespesa
|| ((typeof CompraNota !== "undefined" && CompraNota.jaEDespesaPorPedido)
? CompraNota.jaEDespesaPorPedido(p.financeiro, p.compras) : null);
var F = { valor: 0, n: 0 };
var G = 0;
var H = {};
c(p.compras).forEach(function (W) {
if (W && e(W.id) && e(W.etapaId)) H[e(W.id)] = e(W.etapaId);
});
var I = {};
c(p.financeiro).forEach(function (W) { if (W && e(W.id)) I[e(W.id)] = W; });
function J(W) {
if (e(W.etapaId)) return W.etapaId;
if (e(W.docTipo) === "PC" && H[e(W.docId)]) return H[e(W.docId)];
if (e(W.compraId) && H[e(W.compraId)]) return H[e(W.compraId)];
return "";
}
function K(W) {
var X = J(W);
if (X) return { no: X, motivo: "" };
if (!e(W.estornoDe)) return { no: "", motivo: "" };
var Y = I[e(W.estornoDe)];
if (!Y) return { no: "", motivo: "estornoOrfao" };
if (e(Y.obraId) !== e(W.obraId)) return { no: "", motivo: "estornoOutraObra" };
return { no: J(Y), motivo: "" };
}
function L(W) { return K(W).no || W.etapaId; }
function M(W, X, Y, Z) {
u.valor += X;
if (!Z) u.n++;
var _ = Y || j(W);
u.porOrigem[_] = (u.porOrigem[_] || 0) + X;
}
c(p.financeiro).forEach(function (W) {
if (!W || e(W.tipo) !== "despesa") return;
if (q && e(W.obraId) !== q) return;
if (f(W)) return;
var X = b(W.valor);
var Y = g(W);
var Z = D(x, W, X);
if (Z) {
var _ = false;
Z.forEach(function (ba) {
var ca = C(ba && ba.c);
var da = e(ba && ba.no);
if (!da) {
z.realizado.valor += ca; z.realizado.n++;
if (Y) z.realizado.caixa += ca;
var ea = e(ba && ba.cc);
if (ea) z.realizado.porCentro[ea] = (z.realizado.porCentro[ea] || 0) + ca;
return;
}
if (m(t, da, "realizadoCompetencia", ca)) {
if (Y) m(t, da, "realizadoCaixa", ca);
return;
}
M(W, ca, "foraDoOrcamento", _); _ = true;
});
return;
}
var $ = K(W);
var aa = m(t, $.no, "realizadoCompetencia", X);
if (aa) { if (Y) m(t, $.no, "realizadoCaixa", X); return; }
M(W, X, $.motivo, false);
});
var N = (typeof ComprasLinha !== "undefined" && ComprasLinha.ehCompromisso)
? function (W) { return ComprasLinha.ehCompromisso(W); }
: function (W) { return W === "aprovado" || W === "enviado" || W === "confirmado"; };
c(p.compras).forEach(function (W) {
if (!W) return;
if (q && e(W.obraId) !== q) return;
if (!N(e(W.status).toLowerCase())) return;
var X = E ? b(E[e(W.id)]) : 0;
var Y = (typeof ComprasLinha !== "undefined" && ComprasLinha.registradoNasEntregas)
? b(ComprasLinha.registradoNasEntregas(W)) : 0;
if (!E && Y > 0.005) G++;
if (Y - X > 0.005) { F.valor += (Y - X); F.n++; }
var Z = (typeof ComprasLinha !== "undefined" && ComprasLinha.valorComprometido)
? b(ComprasLinha.valorComprometido(W, X, b(W.valor)))
: Math.max(0, Math.round((b(W.valor) - X) * 100) / 100);
if (!(Z > 0.005)) return;
var _ = D(y, W, Z);
if (_) {
var $ = false;
_.forEach(function (aa) {
var ba = C(aa && aa.c);
var ca = e(aa && aa.no);
if (!ca) {
z.comprometido.valor += ba; z.comprometido.n++;
var da = e(aa && aa.cc);
if (da) z.comprometido.porCentro[da] = (z.comprometido.porCentro[da] || 0) + ba;
return;
}
if (m(t, ca, "comprometido", ba)) return;
v.valor += ba;
if (!$) { v.n++; $ = true; }
});
return;
}
if (m(t, W.etapaId, "comprometido", Z)) return;
v.valor += Z; v.n++;
});
var O = { previsto: 0, comprometido: 0, realizadoCompetencia: 0, realizadoCaixa: 0 };
s.forEach(function (W) {
W.saldo = W.previsto - W.comprometido - W.realizadoCompetencia;
W.pct = W.previsto > 0 ? (W.realizadoCompetencia / W.previsto * 100)
: (W.realizadoCompetencia > 0 ? 999 : 0);
W.estouro = (W.comprometido + W.realizadoCompetencia) > W.previsto + 0.005;
W.semPrevisto = !(W.previsto > 0);
if (W.nivel === 1) {
O.previsto += W.previsto; O.comprometido += W.comprometido;
O.realizadoCompetencia += W.realizadoCompetencia; O.realizadoCaixa += W.realizadoCaixa;
}
});
O.saldo = O.previsto - O.comprometido - O.realizadoCompetencia;
var P = z ? z.realizado.valor : 0;
var Q = O.realizadoCompetencia + P + u.valor;
var R = Q > 0 ? ((O.realizadoCompetencia + P) / Q * 100) : 100;
var S = [];
if (u.valor > 0.005) {
S.push(Math.round(100 - R) + "% do gasto desta obra não está apropriado em etapa — " +
"as etapas abaixo parecem ter mais saldo do que têm.");
var T = Object.keys(u.porOrigem)
.sort(function (W, X) { return u.porOrigem[X] - u.porOrigem[W]; });
if (T.length) S.push("Entrou principalmente por: " + T.slice(0, 3).map(i).join(", ") + ".");
} else if (u.valor < -0.005) {
S.push(d(Math.abs(u.valor)) + " de CRÉDITO sem etapa (estorno cujo lançamento original " +
"não está mais na base) reduzem o total desta obra e não aparecem em nenhuma linha por etapa — " +
"some as linhas abaixo e a diferença para o total é exatamente esta.");
var U = Object.keys(u.porOrigem)
.sort(function (W, X) { return u.porOrigem[W] - u.porOrigem[X]; });
if (U.length) S.push("Veio principalmente de: " + U.slice(0, 3).map(i).join(", ") + ".");
}
if (G > 0) {
S.push("O motor da nota fiscal (compranota.js) não carregou, então o Comprometido está SEM o desconto do que já virou despesa em " +
G + " pedido(s) com entrega registrada — o número está para cima. Recarregue o app.");
}
if (F.valor > 0.005) {
S.push(F.n + " pedido(s) registraram entrega somando " + d(F.valor) +
" que não tem despesa viva no Financeiro (cancelada, estornada ou apagada). Esse valor voltou para o Comprometido — se foi cancelamento por engano, relance a despesa por lá.");
}
if (v.valor > 0) {
S.push(v.n + " pedido(s) de compra aprovado(s) somando " + d(v.valor) +
" sem etapa — o dinheiro já está empenhado, mas não baixa o saldo de etapa nenhuma.");
}
if (z && z.realizado.valor > 0.005) {
S.push(d(z.realizado.valor) + " estão em centros de custo sem etapa — " +
"não aparecem nas linhas por etapa abaixo, mas estão nos totais.");
}
if (A > 0) {
S.push("A apropriação de " + A + " lançamento(s)/pedido(s) não fecha com o valor deles: " +
d(Math.abs(B)) + (B > 0 ? " a mais" : " a menos") +
". Os números por etapa abaixo podem estar " + (B > 0 ? "para cima" : "para baixo") +
" — confira a Fila do centro de custo.");
}
var V = {
linhas: s,
naoApropriado: u,
comprometidoSemEtapa: v,
entregaSemDespesa: F,
totais: O,
cobertura: { pctApropriado: R, avisos: S }
};
if (z) V.apropriadoSemEtapa = z;
return V;
}
var o = {
consolidar: n,
totalVivo: k,
origemDe: j,
ehMorto: f,
ehQuitado: g,
rotuloOrigem: i,
ROT_ORIGEM: h,
_montarLinhas: l
};
a.CustoEtapa = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
