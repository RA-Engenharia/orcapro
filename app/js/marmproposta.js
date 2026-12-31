/*RA:f819d480001c5ff0ac51d1c7e1d1a2fa:a14950cfbfc9b01a170a8cc52e371b11*/
(function (a) {
"use strict";
function b(F, G) {
if (a[F]) return a[F];
if (typeof require === "function") { try { return require("./" + G); } catch (H) { return null; } }
return null;
}
function c() { return b("SvgPdf", "svgpdf.js"); }
function d(F) { return Array.isArray(F) ? F : []; }
function e(F) { return F == null ? "" : String(F); }
function f(F) { return e(F).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(F) { return "R$ " + (Math.round(F * 100) / 100).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function h(F, G) { var H = Math.pow(10, G == null ? 2 : G); return (Math.round(F * H) / H).toFixed(G == null ? 2 : G).replace(".", ","); }
function i(F) { return F === "m2" ? "m²" : F; }
function j(F) { var G = /^(\d{4})-(\d{2})-(\d{2})/.exec(e(F)); return G ? G[3] + "/" + G[2] + "/" + G[1] : e(F); }
var k = 210, l = 297, m = 18, n = 18, o = 16, p = 18, q = k - m - n;
var r = { texto: "#1d232b", fraco: "#5b6470", linha: "#c9cfd6", faixa: "#eef1f4", falta: "#c00000", titulo: "#1d232b" };
var s = 3.3, t = 2.8, u = 4.6;
function v(F, G, H) { var I = c(); return I && I.largura ? I.largura(F, G, H) : e(F).length * G * 0.5; }
function w(F, G, H, I) {
var J = e(F).split(/\s+/), K = [], L = "";
J.forEach(function (M) { var N = L ? L + " " + M : M; if (v(N, G, I) > H && L) { K.push(L); L = M; } else L = N; });
if (L) K.push(L);
return K.length ? K : [""];
}
function x(F) {
var G = [], H = null, I = 0, J = this;
this.placeholders = [];
function K() { H = []; G.push(H); I = o; }
K();
this.y = function () { return I; };
this.cabe = function (L) { if (I + L > l - p - 6) K(); };
this.el = function (L) { H.push(L); };
this.texto = function (L, M, N, O) {
O = O || {};
H.push('<text x="' + L.toFixed(2) + '" y="' + M.toFixed(2) + '" font-size="' + (O.corpo || s) + '"' + (O.negrito ? ' font-weight="bold"' : "") + (O.al ? ' text-anchor="' + O.al + '"' : "") + ' fill="' + (O.cor || r.texto) + '">' + f(N) + "</text>");
};
this.par = function (L, M) {
M = M || {}; var N = M.corpo || s, O = M.x || m, P = M.max || q;
if (typeof L === "string") L = [{ t: L }];
var Q = [], R = [], S = 0, T = v(" ", N);
L.forEach(function (U) {
if (U.falta) J.placeholders.push(U.t);
e(U.t).split(/\s+/).filter(Boolean).forEach(function (V) {
var W = v(V, N, M.negrito);
if (S + (R.length ? T : 0) + W > P && R.length) { Q.push(R); R = []; S = 0; }
S += (R.length ? T : 0) + W; R.push({ p: V, falta: !!U.falta });
});
});
if (R.length) Q.push(R);
Q.forEach(function (U) {
J.cabe(u); var V = O, W = 0;
while (W < U.length) {
var X = U[W].falta, Y = [];
while (W < U.length && U[W].falta === X) { Y.push(U[W].p); W++; }
var Z = Y.join(" ");
J.texto(V, I, Z, { corpo: N, negrito: M.negrito, cor: X ? r.falta : (M.cor || r.texto) });
V += v(Z, N, M.negrito) + T;
}
I += M.lh || u;
});
};
this.espaco = function (L) { I += L; };
this.secao = function (L, M) { J.cabe(14); I += 3; J.texto(m, I, L + ". " + M.toUpperCase(), { corpo: 3.6, negrito: true, cor: r.titulo }); I += 1.6; H.push('<line x1="' + m + '" y1="' + I.toFixed(2) + '" x2="' + (k - n) + '" y2="' + I.toFixed(2) + '" stroke="' + r.linha + '" stroke-width="0.3"/>'); I += 4.6; };
this.tabela = function (L, M, N) {
N = N || {}; var O = t, P = 4.4;
function Q(R, S) {
var T = R.map(function (X, Y) { return w(X.t, O, L[Y].w - 2, S || X.negrito).length; }), U = Math.max.apply(null, T), V = U * P + 1.6;
J.cabe(V);
if (S) H.push('<rect x="' + m + '" y="' + (I - 3.4).toFixed(2) + '" width="' + q + '" height="' + V.toFixed(2) + '" fill="' + r.faixa + '"/>');
var W = m;
R.forEach(function (X, Y) {
var Z = w(X.t, O, L[Y].w - 2, S || X.negrito), _ = L[Y].al || "start", $ = _ === "end" ? W + L[Y].w - 1 : W + 1;
if (X.falta) J.placeholders.push(X.t);
Z.forEach(function (aa, ba) { J.texto($, I + ba * P, aa, { corpo: O, negrito: S || X.negrito, al: _ === "end" ? "end" : null, cor: X.falta ? r.falta : (S ? r.titulo : r.texto) }); });
W += L[Y].w;
});
I += V - 1.6 + 1.2;
H.push('<line x1="' + m + '" y1="' + (I - 2.6).toFixed(2) + '" x2="' + (k - n) + '" y2="' + (I - 2.6).toFixed(2) + '" stroke="' + r.linha + '" stroke-width="0.2"/>');
I += 1.4;
}
Q(L.map(function (R) { return { t: R.t }; }), true);
M.forEach(function (R) { Q(R, false); });
};
this.paginas = function () {
var L = G.length;
return G.map(function (M, N) {
var O = '<line x1="' + m + '" y1="' + (l - p + 4) + '" x2="' + (k - n) + '" y2="' + (l - p + 4) + '" stroke="' + r.linha + '" stroke-width="0.3"/>' +
'<text x="' + m + '" y="' + (l - p + 8.5) + '" font-size="2.5" fill="' + r.fraco + '">' + f(F) + "</text>" +
'<text x="' + (k - n) + '" y="' + (l - p + 8.5) + '" font-size="2.5" text-anchor="end" fill="' + r.fraco + '">Página ' + (N + 1) + " de " + L + "</text>";
return '<svg xmlns="http://www.w3.org/2000/svg" width="' + k + 'mm" height="' + l + 'mm" viewBox="0 0 ' + k + " " + l + '" font-family="Helvetica, Arial, sans-serif"><rect x="0" y="0" width="' + k + '" height="' + l + '" fill="#ffffff"/>' + M.join("") + O + "</svg>";
});
};
}
function y(F) { return { t: "[" + F + "]", falta: true }; }
function z(F, G) { return e(F).trim() ? { t: e(F).trim() } : y(G); }
function A(F, G) {
G = G || {}; F = F || { bancadas: [], pendencias: [] };
var H = G.empresa || {}, I = G.param || F.param || {}, J = e(H.nome).trim();
var K = new x((J || "[NOME DA EMPRESA]") + (e(G.numero) ? " · Proposta " + G.numero : ""));
if (!J) K.placeholders.push("[NOME DA EMPRESA]");
var L = !!(G.logo && G.logo.jpeg && G.logo.pxW > 0 && G.logo.pxH > 0), M = 0, N = 0;
if (L) { var O = G.logo.pxW / G.logo.pxH; N = 18; M = Math.min(48, N * O); N = M / O; K.logoCaixa = { x: m, y: o - 2, w: M, h: N }; if (G.logo.dataURI) K.el('<image x="' + m + '" y="' + (o - 2) + '" width="' + M.toFixed(2) + '" height="' + N.toFixed(2) + '" href="' + f(G.logo.dataURI) + '"/>'); }
else { K.el('<rect x="' + m + '" y="' + (o - 2) + '" width="40" height="16" fill="none" stroke="' + r.falta + '" stroke-width="0.3" stroke-dasharray="1.2 0.8"/>'); K.texto(m + 20, o + 7, "[LOGO]", { corpo: 3, al: "middle", cor: r.falta }); K.placeholders.push("[LOGO]"); }
var P = k - n, Q = o + 1;
K.texto(P, Q, J || "[NOME DA EMPRESA]", { corpo: 4.2, negrito: true, al: "end", cor: J ? r.titulo : r.falta }); Q += 5;
var R = e(H.cnpj).trim(); K.texto(P, Q, R ? "CNPJ " + R : "[CNPJ]", { corpo: 2.9, al: "end", cor: R ? r.fraco : r.falta }); if (!R) K.placeholders.push("[CNPJ]"); Q += 4;
var S = [e(H.endereco).trim(), e(H.cidade).trim()].filter(Boolean).join(" – ");
K.texto(P, Q, S || "[ENDEREÇO]", { corpo: 2.9, al: "end", cor: S ? r.fraco : r.falta }); if (!S) K.placeholders.push("[ENDEREÇO]"); Q += 4;
var T = [e(H.telefone || H.whatsapp).trim(), e(H.email).trim(), e(H.site).trim()].filter(Boolean).join(" · ") || e(H.contato).trim();
K.texto(P, Q, T || "[TELEFONE · E-MAIL]", { corpo: 2.9, al: "end", cor: T ? r.fraco : r.falta }); if (!T) K.placeholders.push("[TELEFONE · E-MAIL]");
K.espaco(Math.max(N, 20) + 4);
K.el('<rect x="' + m + '" y="' + (K.y() - 5.5).toFixed(2) + '" width="' + q + '" height="11" fill="' + r.faixa + '"/>');
K.texto(m + 3, K.y() + 1.3, "PROPOSTA COMERCIAL" + (G.numero ? " Nº " + G.numero : ""), { corpo: 4.4, negrito: true });
K.texto(k - n - 3, K.y() + 1.3, j(G.data || ""), { corpo: 3.2, al: "end", cor: r.fraco });
K.espaco(11);
K.par([{ t: "Cliente:" }, z(G.cliente, "CLIENTE")]);
K.par([{ t: "Obra:" }, z(G.obra, "OBRA")].concat(e(G.local).trim() ? [{ t: "— " + G.local }] : []));
K.secao(1, "Objeto");
var U = F.bancadas.length;
K.par("Fornecimento" + (I.instalacaoModo === "nao" ? "" : " e instalação") + " de " + (U === 1 ? "1 bancada" : U + " bancadas") + " em pedra, conforme as medidas e o projeto executivo de marmoraria anexo a esta proposta (" + h(F.m2 || 0) + " m² de pedra).");
K.secao(2, "Bancadas e valores");
F.bancadas.forEach(function (_) {
K.cabe(20);
K.par([{ t: _.rotulo + " — " + (_.nome || "Bancada") + ": " + _.pedra + ", " + h(_.L) + " × " + h(_.P) + " m, e = " + Math.round(_.e * 1000) + " mm, borda " + e(_.borda).toLowerCase() + (_.cubas.length ? "; " + _.cubas.length + " cuba(s)" : "") + "." }], { negrito: true, corpo: 3.1 });
K.tabela([{ t: "Item", w: 82 }, { t: "Un", w: 12 }, { t: "Quant.", w: 20, al: "end" }, { t: "Unitário", w: 30, al: "end" }, { t: "Total", w: 30, al: "end" }],
_.itens.map(function ($) {
var aa = $.quantidadeCobrada != null ? $.quantidadeCobrada : $.quantidade;
return [{ t: $.descricao + ($.obs ? " (" + $.obs + ")" : "") }, { t: i($.unidade) }, { t: h(aa, $.unidade === "un" ? 0 : 2) },
$.pendente ? { t: "[PREÇO]", falta: true } : { t: g($.unitario) }, $.pendente ? { t: "[PREÇO]", falta: true } : { t: g($.total) }];
}).concat([[{ t: "Total da bancada " + _.rotulo, negrito: true }, { t: "" }, { t: "" }, { t: "" }, _.itens.some(function ($) { return $.pendente; }) ? { t: "[TOTAL]", falta: true } : { t: g(_.total), negrito: true }]]));
K.espaco(2);
});
K.secao(3, "Resumo do investimento");
var V = [[{ t: "Bancadas" }, { t: g(F.subtotal) }]];
if (F.frete && F.frete.modo !== "nao") V.push([{ t: F.frete.texto || "Frete" }, F.frete.texto ? { t: g(F.frete.valor) } : y("FRETE")]);
if (F.bdiValor) V.push([{ t: "Margem / BDI (" + h(F.bdiPct, 1) + " %)" }, { t: g(F.bdiValor) }]);
if (F.descontoValor) V.push([{ t: "Desconto (" + h(F.descontoPct, 1) + " %)" }, { t: "− " + g(F.descontoValor) }]);
V.push([{ t: "VALOR TOTAL DA PROPOSTA", negrito: true }, F.completo ? { t: g(F.total), negrito: true } : y("TOTAL — faltam preços")]);
K.tabela([{ t: "Descrição", w: 130 }, { t: "Valor", w: 44, al: "end" }], V);
K.secao(4, "Condições comerciais");
K.par([{ t: "Pagamento:" }, z(I.pagamento, "CONDIÇÕES DE PAGAMENTO")]);
var W = Number(I.validadeDias), X = Number(I.prazoDias);
K.par([{ t: "Validade desta proposta:" }, W > 0 ? { t: W + " dias a partir da data de emissão." } : y("VALIDADE (dias)")]);
K.par([{ t: "Prazo de entrega:" }, X > 0 ? { t: X + " dias após a aprovação da proposta e a conferência das medidas no local." } : y("PRAZO (dias)")]);
K.secao(5, "Incluso e não incluso");
K.par("Incluso: corte, acabamentos, furos e recortes descritos acima" + (I.instalacaoModo === "nao" ? "" : ", transporte e instalação") + ".");
var Y = d(F.naoIncluso).slice();
Y.push("pontos de água e esgoto, gabinete/marcenaria e acabamentos de parede e piso");
K.par("Não incluso: " + Y.join("; ").toLowerCase() + ".");
K.secao(6, "Observações");
K.par("As medidas finais são conferidas no local antes do corte; diferença de medida em relação ao projeto anexo é informada ao cliente antes da produção. Pedra natural tem variação de cor e veio entre chapas.");
if (e(I.observacoes).trim()) K.par(e(I.observacoes).trim());
K.secao(7, "Aceite");
K.par("De acordo com esta proposta e com o projeto executivo anexo.");
K.cabe(26); K.espaco(16);
var Z = K.y();
K.el('<line x1="' + m + '" y1="' + Z + '" x2="' + (m + 76) + '" y2="' + Z + '" stroke="' + r.texto + '" stroke-width="0.3"/>');
K.el('<line x1="' + (k - n - 76) + '" y1="' + Z + '" x2="' + (k - n) + '" y2="' + Z + '" stroke="' + r.texto + '" stroke-width="0.3"/>');
K.texto(m + 38, Z + 4.5, J || "[NOME DA EMPRESA]", { corpo: 2.9, al: "middle", cor: J ? r.texto : r.falta });
K.texto(k - n - 38, Z + 4.5, e(G.cliente).trim() || "[CLIENTE]", { corpo: 2.9, al: "middle", cor: e(G.cliente).trim() ? r.texto : r.falta });
K.espaco(10);
if (G.credito) K.par(G.credito, { corpo: 2.4, cor: r.fraco });
return K;
}
function B(F, G) { return A(F, G).paginas(); }
function C(F) {
var G = e(F).replace(/^data:[^,]*,/, "");
if (typeof a.atob === "function") return a.atob(G);
if (typeof Buffer !== "undefined") return Buffer.from(G, "base64").toString("binary");
return "";
}
function D(F, G, H) {
G = G || {};
var I = A(F, G), J = I.paginas(), K = c();
if (!K) return { ok: false, motivo: "o gerador de PDF (js/svgpdf.js) não carregou" };
var L = [];
if (I.logoCaixa && G.logo) {
var M = G.logo.jpeg; if (M && !/^\xff\xd8/.test(M)) M = C(M);
if (M && /^\xff\xd8/.test(M)) L.push({ pagina: 0, x: I.logoCaixa.x, y: I.logoCaixa.y, w: I.logoCaixa.w, h: I.logoCaixa.h, jpeg: M, pxW: G.logo.pxW, pxH: G.logo.pxH });
}
var N = J.concat(d(H));
var O = K.pdf(N, { titulo: "Proposta " + e(G.numero) + " — " + e(G.empresa && G.empresa.nome), imagens: L });
return { ok: true, bytes: O, paginasProposta: J.length, paginas: N.length, placeholders: I.placeholders.filter(function (P, Q, R) { return R.indexOf(P) === Q; }), svgs: J, logo: L.length > 0 };
}
var E = { paginas: B, pdf: D, montar: A, b64bin: C, COR: r };
a.MarmProposta = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
