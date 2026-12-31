/*RA:ebbd0eb40abf9eb54c5294540d7a5157:aa5f5b26dfc98121c557feca3b4f3379*/
(function (a) {
"use strict";
function b() { return a.BimNavegador; }
function c(J, K, L) { var M = document.createElement(J); if (K) M.className = K; if (L != null) M.textContent = L; return M; }
function d(J) { return Array.isArray(J) ? J : []; }
var e = {
fechar: '<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>',
olho: '<path d="M1.5 8c1.7-2.9 3.9-4.3 6.5-4.3s4.8 1.4 6.5 4.3c-1.7 2.9-3.9 4.3-6.5 4.3S3.2 10.9 1.5 8z"/><circle cx="8" cy="8" r="2"/>',
olhoNao: '<path d="M1.5 8c1.7-2.9 3.9-4.3 6.5-4.3s4.8 1.4 6.5 4.3c-1.7 2.9-3.9 4.3-6.5 4.3S3.2 10.9 1.5 8z"/><path d="M3 13L13 3"/>',
abrirTudo: '<path d="M5.5 2.5h8v8"/><path d="M2.5 5.5h8v8h-8z"/><path d="M6.5 7.5v4M4.5 9.5h4"/>',
recolherTudo: '<path d="M5.5 2.5h8v8"/><path d="M2.5 5.5h8v8h-8z"/><path d="M4.5 9.5h4"/>'
};
function f(J, K) {
return '<svg viewBox="0 0 16 16" width="' + (K || 13) + '" height="' + (K || 13) + '" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + e[J] + "</svg>";
}
var g = [["aberta", "Abertas", "Aberta no sistema"], ["folha", "Em prancha", "Colocada em uma folha"], ["fora", "Fora", "Ainda fora de prancha"]];
function h(J) { return J === 1 ? "1 item oculto" : J + " itens ocultos"; }
var i = { corpo: null, arvore: null, api: null, texto: "", sit: "", ver: false, sel: "", ctx: null, linhas: [], itens: [], ul: null, ass: "", pe: "" };
function j() { try { return String((i.api && i.api.obra && i.api.obra()) || "geral"); } catch (J) { return "geral"; } }
function k() { try { return b().filtro(); } catch (J) { return "tudo"; } }
function l(J) { try { if (i.api && i.api.status) i.api.status(J); } catch (K) { } }
function m(J) {
var K = { abertas: {}, ativa: "", donos: {}, fixas: {}, folhas: b().folhasDe(J) };
d(i.api && i.api.docs ? i.api.docs() : []).forEach(function (L) {
[L.id, L.pvId ? "pv:" + L.pvId : ""].forEach(function (M) {
if (!M) return;
K.abertas[M] = 1; K.donos[M] = L.id; if (L.fechavel === false || L.id === "3d") K.fixas[M] = 1; if (L.ativo) K.ativa = M;
});
if (L.ativo && L.pvId) { K.ativa = L.id; K.ativaPv = "pv:" + L.pvId; }
});
return K;
}
function n(J) {
var K = b().situacao(J, i.ctx);
if (K && !K.ativa && i.ctx.ativaPv && K.aba === i.ctx.ativaPv) K.ativa = true;
return K;
}
function o(J) {
var K = {};
b().andar(J.filhos, function (L) { var M = b().situacao(L, i.ctx); if (M && M.est === "aberta" && M.tipo !== "quadro" && !i.ctx.fixas[M.aba]) K[i.ctx.donos[M.aba]] = 1; });
return Object.keys(K);
}
function p(J) { J.forEach(function (K) { try { i.api.onDoc("fechar", K); } catch (L) { } }); }
function q(J, K, L, M) {
var N = c("button", J); N.type = "button"; N.innerHTML = f(K); N.title = L; N.setAttribute("aria-label", L);
N.onclick = function (O) { O.stopPropagation(); O.preventDefault(); M(O); };
N.ondblclick = function (O) { O.stopPropagation(); };
return N;
}
var r = {};
function s(J) { var K = r[J]; if (!K) { K = r[J] = c("span", "rv-no-ico"); K.innerHTML = i.api.ico(J, 16); } return K.cloneNode(true); }
function t(J) {
for (var K = J.firstChild; K; K = K.nextSibling) {
var L = K.firstChild && K.firstChild._nv; if (!L) continue;
if (!L.ico) { L.ico = s(L.item.no.icone || (L.item.tem ? "pasta" : "planta")); L.d.insertBefore(L.ico, L.tx); }
if (L.sub && L.aberto) t(L.sub);
}
}
function u(J) { if (!J.dir) { J.dir = c("span", "rv-no-dir"); J.d.appendChild(J.dir); } return J.dir; }
function v(J) {
if (!J.olho) {
J.olho = J.item.oculto ? q("rv-no-bt rv-no-olho", "olhoNao", "Mostrar de novo no Navegador", function () { x(J.item.no, false); })
: q("rv-no-bt rv-no-olho", "olho", "Ocultar do Navegador (não apaga nada)", function () { x(J.item.no, true); });
J.d.appendChild(J.olho);
}
if (J.item.tem && !J.x && J.d.hasAttribute("data-nv-dentro")) {
var K = o(J.item.no).length;
if (K) { J.x = q("rv-no-bt rv-no-x", "fechar", K === 1 ? "Fechar a vista aberta deste grupo" : "Fechar as " + K + " vistas abertas deste grupo", function () { p(o(J.item.no)); }); u(J).appendChild(J.x); }
}
}
function w(J) {
var K = J.item.no, L = J.d, M = n(K), N = String(K.rotulo == null ? "" : K.rotulo), O = N;
var P = !!M && M.est === "aberta", Q = J.item.tem && !P ? o(K).length : 0;
var R = [M ? M.est + (M.ativa ? "*" : "") + M.aba + "@" + (i.ctx.donos[M.aba] || "") + "#" + M.folhas.map(function (U) { return U.id + U.nome; }).join() : "", Q].join("|");
if (J.ass === R) return; J.ass = R;
if (M && M.est) L.setAttribute("data-nv-sit", M.est); else L.removeAttribute("data-nv-sit");
if (M && M.ativa && M.tipo !== "quadro") L.setAttribute("data-nv-ativa", "1"); else L.removeAttribute("data-nv-ativa");
var S = M && M.tipo !== "quadro" ? M.folhas : [];
if (S.length) {
if (!J.fl) { J.fl = c("span", "rv-no-fl"); J.fl.setAttribute("aria-hidden", "true"); u(J).insertBefore(J.fl, J.dir.firstChild); }
J.fl.setAttribute("data-fl", String(S[0].numero || "folha") + (S.length > 1 ? " +" + (S.length - 1) : ""));
} else if (J.fl) { J.fl.parentNode.removeChild(J.fl); J.fl = null; }
if (M && M.est) {
O += "\n" + (M.est === "aberta" ? (M.ativa ? "Aberta, na frente" : "Aberta") : "");
if (S.length) O += (M.est === "aberta" ? " · " : "") + "Em prancha: " + S.map(function (U) { return U.nome || U.numero; }).join("; ");
else if (M.tipo === "vista") O += (M.est === "aberta" ? " · " : "") + "Fora de prancha";
}
J.tx.title = O.replace(/\n$/, "");
if (J.x) { J.x.parentNode.removeChild(J.x); J.x = null; }
if (Q) L.setAttribute("data-nv-dentro", String(Q)); else L.removeAttribute("data-nv-dentro");
if (P && M.tipo !== "quadro" && !i.ctx.fixas[M.aba]) {
var T = i.ctx.donos[M.aba];
J.x = q("rv-no-bt rv-no-x", "fechar", "Fechar " + (M.tipo === "folha" ? "a folha" : M.tipo === "tabela" ? "a tabela" : "a vista"), function () { p([T]); });
u(J).appendChild(J.x);
}
}
function x(J, K) {
b().ocultar(j(), J.id, K);
H();
l(K ? "“" + J.rotulo + "” ficou oculto só no Navegador (continua no projeto). A linha “itens ocultos” traz de volta." : "“" + J.rotulo + "” voltou ao Navegador.");
}
function y(J, K) {
var L = K == null ? !J.aberto : !!K;
J.aberto = L; if (L) t(J.sub); J.sub.style.display = L ? "" : "none"; if (L) J.d.setAttribute("data-nv-aberto", "1"); else J.d.removeAttribute("data-nv-aberto");
J.exp.setAttribute("aria-expanded", L ? "true" : "false");
var M = (L ? "Recolher " : "Expandir ") + J.item.no.rotulo; J.exp.title = M; J.exp.setAttribute("aria-label", M);
b().definirAberto(j(), J.item.chave, L);
J.item.aberto = L; i.ass = F(i.itens);
}
function z(J) {
var K = J.item.no, L = d(K.menu).slice(), M = n(K);
if (J.item.tem) {
L.push({ id: "nv-expandir", rotulo: "Expandir este ramo", fn: function () { b().definirTodos(j(), [K], true, ""); b().definirAberto(j(), J.item.chave, true); H(); } });
L.push({ id: "nv-recolher", rotulo: "Recolher este ramo", fn: function () { b().definirTodos(j(), [K], false, ""); b().definirAberto(j(), J.item.chave, false); H(); } });
}
var N = M && M.est === "aberta" && M.tipo !== "quadro" && !i.ctx.fixas[M.aba] ? [i.ctx.donos[M.aba]] : J.item.tem ? o(K) : [];
if (N.length) L.push({ id: "nv-fechar", rotulo: N.length === 1 ? "Fechar a vista" : "Fechar as " + N.length + " vistas abertas", fn: function () { p(N); } });
L.push(J.item.oculto ? { id: "nv-mostrar", rotulo: "Mostrar no Navegador", fn: function () { x(K, false); } } : { id: "nv-ocultar", rotulo: "Ocultar do Navegador", fn: function () { x(K, true); } });
return L;
}
function A(J, K) {
i.linhas.forEach(function (L) { L.d.removeAttribute("aria-selected"); });
J.setAttribute("aria-selected", "true"); i.sel = K;
}
function B(J, K) {
var L = J.no, M = c("li"), N = c("div", "rv-no"), O = { item: J, d: N, aberto: J.aberto, sub: null, ico: null, dir: null, olho: null, fl: null, x: null };
N._nv = O;
N.setAttribute("data-rv-no", L.id);
if (J.tem) N.setAttribute("data-nv-grupo", String(K));
if (L.disc) N.setAttribute("data-nb-disc", L.disc);
if (J.oculto) N.setAttribute("data-nv-oculto", "1");
if (i.sel ? i.sel === String(L.id) : L.selecionado) N.setAttribute("aria-selected", "true");
var P = O.exp = c(J.tem ? "button" : "span", "rv-no-exp");
if (J.tem) {
P.type = "button"; P.setAttribute("aria-expanded", J.aberto ? "true" : "false");
P.title = (J.aberto ? "Recolher " : "Expandir ") + L.rotulo; P.setAttribute("aria-label", P.title);
P.onclick = function (Q) { Q.stopPropagation(); y(O); };
P.ondblclick = function (Q) { Q.stopPropagation(); };
if (J.aberto) N.setAttribute("data-nv-aberto", "1");
}
N.appendChild(P);
O.tx = c("span", "rv-no-tx", L.rotulo); N.appendChild(O.tx);
if (L.n != null) N.appendChild(c("span", "rv-no-n", "(" + L.n + ")"));
if (J.oculto) v(O);
if (L.arrastar && i.api.arrastar) { N.draggable = true; N.setAttribute("data-rv-arrasta", L.arrastar); N.ondragstart = function (Q) { i.api.arrastar(Q, O.item.no.arrastar, O.item.no.rotulo); }; }
M.appendChild(N);
if (J.tem) {
O.sub = C(J.filhos, J.ocultas, K + 1);
if (!J.aberto) O.sub.style.display = "none";
M.appendChild(O.sub);
}
N.onclick = function () { A(N, String(O.item.no.id)); i.api.onNo(O.item.no); };
N.ondblclick = function () { var Q = O.item.no; if (O.item.tem && !Q.fn && !Q.acao) y(O); };
if (L.menu && L.menu.length) N.setAttribute("data-rv-menu", "1");
N.oncontextmenu = function (Q) { Q.preventDefault(); Q.stopPropagation(); A(N, String(O.item.no.id)); i.api.menu(Q.clientX, Q.clientY, z(O)); };
i.linhas.push(O);
return M;
}
function C(J, K, L) {
var M = c("ul", L === 0 ? "rv-arv" : null);
J.forEach(function (P) { M.appendChild(B(P, L)); });
if (K) {
var N = c("li", "rv-no-ocl"), O = c("button", "rv-no-oclb"); O.type = "button";
O.innerHTML = f(i.ver ? "olho" : "olhoNao"); O.appendChild(c("span", null, i.ver ? "Esconder os ocultos" : h(K)));
O.title = i.ver ? "Voltar a esconder os itens ocultos" : "Mostrar os itens ocultos (apagados, com o olho para trazer cada um de volta)";
O.onclick = function () { i.ver = !i.ver; H(); };
N.appendChild(O); M.appendChild(N);
}
return M;
}
function D(J) { return c("div", "rv-arv-vazio", J); }
function E(J, K) { J.forEach(function (L) { E(L.filhos, K); K.push(L); }); return K; }
function F(J) {
return E(J, []).map(function (K) { var L = K.no; return [L.id, L.rotulo, L.n, L.icone, L.disc || "", K.tem ? (K.aberto ? "-" : "+") : "", K.oculto ? "o" : "", K.ocultas, L.selecionado ? "s" : "", L.arrastar || "", L.menu ? L.menu.length : 0, K.filhos.length].join("\u0001"); }).join("\u0002");
}
function G() {
var J = i.corpo && i.corpo.parentNode, K = J && J.querySelector(".rv-nav-leg"); if (!K) return;
var L = b().contar(i.arvore, i.ctx);
K.querySelectorAll("[data-nv-leg]").forEach(function (M) {
var N = M.getAttribute("data-nv-leg"), O = i.sit === N ? "true" : "false", P = M.querySelector("b"), Q = String(L[N]);
if (M.getAttribute("aria-pressed") !== O) M.setAttribute("aria-pressed", O);
if (P.textContent !== Q) P.textContent = Q;
});
}
function H() { if (i.corpo && i.api) I.pintar(i.corpo, i.arvore, i.api); }
var I = {
pintar: function (J, K, L) {
var M = b(), N = i.corpo === J;
i.corpo = J; i.arvore = K; i.api = L; i.ctx = m(K || []);
var O = k(), P = K && K.length ? M.filtrar(K, O) : [];
var Q = M.plano(P, { estado: M.estadoArvore(j()), ctx: i.ctx, texto: i.texto, sit: i.sit, verOcultas: i.ver, filtro: O });
var R = F(Q.itens), S = Q.ocultas + (i.ver ? "v" : "") + O;
i.itens = Q.itens;
if (N && i.ul && J.firstChild === i.ul && R === i.ass && S === i.pe) {
var T = E(Q.itens, []); i.linhas.forEach(function (W, X) { W.item = T[X]; });
i.linhas.forEach(w); G(); return;
}
i.ass = R; i.pe = S;
var U = J.scrollTop; i.linhas = []; i.ul = null;
J.innerHTML = "";
if (!P.length) J.appendChild(D(K && K.length ? "Nada em “" + (M.FILTROS[O] || O) + "” ainda. Clique em Tudo para ver o projeto inteiro."
: "Nenhuma vista ainda. Abra um modelo ou gere a volumetria de um desenho."));
else if (!Q.itens.length && !Q.ocultas) J.appendChild(D(i.texto ? "Nada com “" + i.texto + "” no Navegador." : "Nenhuma vista nesta situação. Clique de novo na legenda para ver todas."));
else {
var V = C(Q.itens, Q.ocultas, 0);
t(V); i.linhas.forEach(w);
J.appendChild(V); i.ul = V;
}
J.onpointerover = J.onfocusin = function (W) { var X = W.target && W.target.closest ? W.target.closest(".rv-no") : null; if (X && X._nv) v(X._nv); };
if (N) J.scrollTop = U;
G();
},
marcar: function () {
if (!i.corpo || !i.arvore || !i.api) return;
if (i.sit) { H(); return; }
i.ctx = m(i.arvore); i.linhas.forEach(w); G();
},
pesquisar: function (J) { i.texto = String(J || "").trim(); H(); },
ferramentas: function (J) {
var K = q("rv-nav-bt", "abrirTudo", "Expandir tudo", function () { b().definirTodos(j(), i.arvore, true, k()); H(); });
var L = q("rv-nav-bt", "recolherTudo", "Recolher tudo", function () { b().definirTodos(j(), i.arvore, false, k()); H(); });
K.setAttribute("data-nv-tudo", "abrir"); L.setAttribute("data-nv-tudo", "recolher");
J.appendChild(K); J.appendChild(L);
},
legenda: function () {
var J = c("div", "rv-nav-leg"); J.setAttribute("role", "group"); J.setAttribute("aria-label", "Cores das vistas");
g.forEach(function (K) {
var L = c("button", "rv-nav-legb"); L.type = "button"; L.setAttribute("data-nv-leg", K[0]); L.setAttribute("aria-pressed", "false");
L.appendChild(c("i")); L.appendChild(c("span", null, K[1])); L.appendChild(c("b", null, "0"));
L.title = K[2] + ". Clique para ver só estas; clique de novo para ver todas.";
L.onclick = function () { i.sit = i.sit === K[0] ? "" : K[0]; H(); };
J.appendChild(L);
});
return J;
},
medir: function (J) {
if (!J || typeof a.ResizeObserver !== "function") return;
var K = new a.ResizeObserver(function () { J.setAttribute("data-nv-baixo", J.clientHeight > 0 && J.clientHeight < 250 ? "1" : "0"); });
K.observe(J);
},
_estado: i
};
a.BimNavegadorUI = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
