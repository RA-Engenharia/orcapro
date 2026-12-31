/*RA:b37ca161f729d0b3e7d8e3022a3fa593:66d81a48744556032eb9fb2455387865*/
(function (a) {
"use strict";
var b = "orcapro:tela:orcamento-guiado:off";
function c(y) { return String(y === null || y === undefined ? "" : y).replace(/^\s+|\s+$/g, ""); }
function d(y) { return c(y).toUpperCase(); }
function e(y) { return Object.prototype.toString.call(y) === "[object Array]" ? y : []; }
function f(y) { y = Number(y); return isFinite(y) ? y : 0; }
function g() {
if (a.BaseExigida) return a.BaseExigida;
if (typeof require === "function") { try { return require("./baseexigida.js"); } catch (y) { return null; } }
return null;
}
var h = [
{ id: "base", rotulo: "Base de preço" },
{ id: "itens", rotulo: "Itens" },
{ id: "bdi", rotulo: "BDI e condições" },
{ id: "proposta", rotulo: "Proposta" }
];
function i() {
try { return !(typeof localStorage !== "undefined" && localStorage.getItem(b) === "1"); } catch (y) { return true; }
}
function j(y, z) {
var A = /[?&]previa=([^&]*)/i.exec(String(y || "")), B = z || (typeof localStorage !== "undefined" ? localStorage : null);
if (!A || !B) return "";
var C = []; try { C = decodeURIComponent(A[1]).toLowerCase().split(","); } catch (D) { C = String(A[1]).toLowerCase().split(","); }
try {
if (C.indexOf("orcamento-desligar") > -1) { B.setItem(b, "1"); return "desligado"; }
if (C.indexOf("orcamento") > -1) { B.removeItem(b); return "ligado"; }
} catch (D) {}
return "";
}
try { if (typeof location !== "undefined") j(location.search); } catch (y) {}
function k(y) {
var z = d(y && (y.origem || y.baseFonte));
return z !== "SINAPI" && z !== "SINAPI_DES" && e(y && y.insumos).length > 0;
}
function l(y) {
var z = {};
e(y && y.etapas).forEach(function (A) {
e(A && A.itens).forEach(function (B) {
var C = d(B && (B.origem || B.baseFonte));
if (!C || C === "PROPRIO" || C === "PROPRIA" || C === "OUTRA" || !k(B)) return;
z[C] = (z[C] || 0) + 1;
});
});
return z;
}
function m(y) {
var z = a.BasesCat;
if (!z || !z.get) return true;
return !!z.get(y) || y === "SINAPI" || y === "SINAPI_DES";
}
function n(y) {
var z = {};
e(y && y.etapas).forEach(function (A) {
e(A && A.itens).forEach(function (B) {
var C = d(B && (B.origem || B.baseFonte));
if (!C || C === "PROPRIO" || C === "PROPRIA" || C === "OUTRA" || k(B)) return;
if (C === "SINAPI") {
var D = (B.desonerado === true || B.desonerado === false) ? B.desonerado : !!(y && y.desonerado === true);
if (D) C = "SINAPI_DES";
}
z[C] = (z[C] || 0) + 1;
});
});
return z;
}
function o(y) {
var z = g(), A = z && z.comp ? z.comp(y) : "";
return A && z.fmtComp ? z.fmtComp(A) : c(y);
}
function p(y) {
var z = y.catId === "SINAPI_DES" ? "SINAPI desonerada" : (y.base || y.catId);
return z + (y.uf ? " " + y.uf : "");
}
function q(y, z) {
var A = z || {}, B = n(y), C = [];
var D = d(y && y.uf) || d(A.sinapi && A.sinapi.uf);
var E = !(A.totais && f(A.totais.qtdItens) > 0);
var F = B.SINAPI > 0 || (E && !B.SINAPI_DES);
if (F) C.push({ catId: "SINAPI", base: "SINAPI", uf: D, competencia: "", regime: "onerado", origem: B.SINAPI > 0 ? "itens" : "padrao" });
if (B.SINAPI_DES > 0) C.push({ catId: "SINAPI_DES", base: "SINAPI", uf: D, competencia: "", regime: "desonerado", origem: "itens" });
else if (E && y && y.desonerado === true) C.push({ catId: "SINAPI_DES", base: "SINAPI", uf: D, competencia: "", regime: "desonerado", origem: "declarada" });
Object.keys(B).forEach(function (G) {
if (G === "SINAPI" || G === "SINAPI_DES") return;
C.push({ catId: G, base: G, uf: "", competencia: "", regime: "", origem: "itens" });
});
return C;
}
function r(y, z) {
var A = z || {}, B = g();
var C = q(y, A), D = [], E = [], F = [];
var G = B && B.situacao ? B.situacao(C, e(A.bases)) : [];
C.forEach(function (J, K) {
var L = G[K] || { estado: "ausente", instalada: null };
if (L.estado === "instalada") {
var M = L.instalada || {}, N = B && B.comp ? B.comp(M.competencia) : "";
var O = B && B.comp ? B.comp(y && y.competenciaSinapi) : "";
if ((J.catId === "SINAPI" || J.catId === "SINAPI_DES") && O && N && O !== N) {
E.push({ texto: "O orçamento declara " + o(O) + " e a " + p(J) + " instalada é de " + o(N) + ". Confira se é essa que você quer.", alvo: "base", item: J });
} else if (J.origem === "declarada") {
E.push({ texto: "Você declarou o regime desonerado e a " + p(J) + " já está instalada. Ao lançar itens, filtre por desonerada na busca.", alvo: "base", item: J });
}
F.push(p(J) + (N ? " " + o(N) : ""));
} else if (L.estado !== "assinatura" && !m(J.catId)) {
E.push({ texto: "A RA não tem a tabela " + p(J) + ". Importe a planilha do órgão ou confira o preço dos itens dela.", alvo: "base", item: J, importar: true });
} else if (L.estado === "assinatura") {
D.push({ texto: "A base " + J.base + " é de assinatura: importe o arquivo da sua empresa.", alvo: "base", item: J, importar: true });
} else if (J.origem === "declarada") {
E.push({ texto: "Você declarou o regime desonerado, mas a " + p(J) + " ainda não está instalada.", alvo: "base", item: J, instalar: true });
} else {
D.push({ texto: "Falta a base " + p(J) + ".", alvo: "base", item: J, instalar: true });
}
});
var H = D.length ? "falta" : (E.length ? "aviso" : "ok"), I;
if (D.length) I = D[0].texto + (D.length > 1 ? " (+" + (D.length - 1) + ")" : "") + (D[0].instalar ? " Clique para instalar." : "");
else if (E.length) I = E[0].texto;
else if (!C.length) I = "Os itens têm preço próprio; nenhuma base é exigida.";
else I = F.join(" e ") + ".";
return { id: "base", estado: H, resumo: I, pendencias: D.concat(E) };
}
function s(y, z) {
var A = z || {}, B = A.totais || {}, C = f(B.qtdItens);
var D = e(A.semPreco), E = e(A.semQtd), F = f(A.provisorio);
var G = [], H, I = "ok";
if (C < 1) {
G.push({ texto: "O orçamento não tem itens.", alvo: "itens" });
H = "Nenhum item ainda. Descreva a obra no Escopo Inteligente ou lance os serviços na planilha.";
} else {
if (D.length) G.push({ texto: D.length + (D.length === 1 ? " item sem preço." : " itens sem preço."), alvo: "preco" });
if (E.length) G.push({ texto: E.length + (E.length === 1 ? " item sem quantidade." : " itens sem quantidade."), alvo: "quantidade" });
H = C + (C === 1 ? " item" : " itens") + " em " + f(B.qtdEtapas) + (f(B.qtdEtapas) === 1 ? " etapa." : " etapas.");
if (G.length) H = G.map(function (J) { return J.texto.replace(/\.$/, ""); }).join("; ") + ".";
else if (F) { I = "aviso"; G.push({ texto: F + (F === 1 ? " item com preço provisório." : " itens com preço provisório.") + " Cote com o fornecedor.", alvo: "itens" }); H = G[0].texto; }
}
if (C < 1 || D.length || E.length) I = "falta";
return { id: "itens", estado: I, resumo: H, pendencias: G };
}
function t(y, z) {
var A = y || {}, B = A.comercial || {}, C = [];
var D = c(A.cliente && A.cliente.nome), E = c(B.condicoesPagamento);
if (!D) C.push({ texto: "Falta o cliente.", alvo: "cliente" });
if (!E) C.push({ texto: "Faltam as condições de pagamento.", alvo: "condicoes" });
var F = A.bdi && A.bdi.percentual != null && isFinite(Number(A.bdi.percentual)) ? Number(A.bdi.percentual) : null;
var G = B.validadeDias != null && f(B.validadeDias) > 0 ? f(B.validadeDias) + " dias de validade" : (c(B.validadeProposta) ? "validade definida" : "validade conforme o edital");
var H = [];
if (F !== null) H.push("BDI " + String(F.toFixed(2)).replace(".", ",") + "%");
H.push(G);
var I = C.length ? C.map(function (J) { return J.texto.replace(/\.$/, ""); }).join("; ") + "." : (D + ": " + H.join(", ") + ".");
return { id: "bdi", estado: C.length ? "falta" : "ok", resumo: I, pendencias: C };
}
function u(y) {
var z = y || {};
if (e(z.itens).length) return e(z.itens).map(function (A) { return { texto: c(A.texto), alvo: c(A.alvo) || "condicoes" }; });
return e(z.faltando).map(function (A) { return { texto: c(A), alvo: "condicoes" }; });
}
function v(y, z) {
var A = (z && z.validar) || { ok: false, faltando: [] };
var B = u(A);
if (A.ok && !B.length) return { id: "proposta", estado: "ok", resumo: "Pronta para gerar. Escolha o modelo e imprima ou baixe em Word.", pendencias: [] };
var C = B.length;
var D = (C === 1 ? "1 pendência: " : C + " pendências: ") + B.slice(0, 2).map(function (E) { return E.texto.replace(/[.:—].*$/, "").replace(/\s+$/, ""); }).join("; ") + (C > 2 ? " e mais " + (C - 2) : "") + ".";
return { id: "proposta", estado: "falta", resumo: D, pendencias: B };
}
function w(y, z) {
var A = [r(y, z), s(y, z), t(y, z), v(y, z)];
var B = -1;
A.forEach(function (C, D) { if (B < 0 && C.estado === "falta") B = D; });
if (B < 0) B = A.length - 1;
return A.map(function (C, D) {
var E = h[D];
C.rotulo = E.rotulo; C.num = D + 1; C.atual = (D === B);
return C;
});
}
var x = {
CHAVE: b, PASSOS: h, previa: i, aplicarUrl: j, usoDeBases: n, cobertasPeloEdital: l, temFonte: m, basesNecessarias: q,
passos: w, pendenciasProposta: u, nomeBase: p
};
a.OrcGuia = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
