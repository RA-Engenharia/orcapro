/*RA:f510e6d294e31347b0a55d66c73217dd:6917716248d5efb63eb2d3695d3ed1ba*/
(function (a) {
"use strict";
var b = "https://orcaprogestao.com.br/testar";
var c = "Na demonstração você modela e navega à vontade. Salvar em arquivo, imprimir e exportar ficam no teste grátis de 7 dias.";
var d = [
{ id: "realista", rotulo: "Realista", icone: "sol" },
{ id: "explodir", rotulo: "Explodir", icone: "camadas" },
{ id: "hidro", rotulo: "Hidrossanitário", icone: "tubo" },
{ id: "eletrica", rotulo: "Elétrica", icone: "raio" },
{ id: "planta", rotulo: "Planta baixa", icone: "planta" },
{ id: "corte", rotulo: "Corte", icone: "corte" },
{ id: "pranchas", rotulo: "Pranchas", icone: "prancha" },
{ id: "orcamento", rotulo: "Orçamento", icone: "calculadora" }
];
function e(I) {
I = String(I || "");
return /[?&]demo=1(&|$)/.test(I) && /[?&]exemplo=casa(&|$)/.test(I);
}
function f(I) {
for (var J = 0; J < d.length; J++) if (d[J].id === I) return true;
return false;
}
function g(I, J) {
if (!f(J)) return { ativo: I || "", passos: [] };
if (I === J) return { ativo: "", passos: ["voltar"] };
return { ativo: J, passos: ["voltar", J] };
}
function h(I) {
I = I || {};
if (I.pronta) return { pct: 100, texto: "Pronto" };
if (I.temModelo) return { pct: 85, texto: "Preparando as pranchas…" };
if (I.abrindo) return { pct: 68, texto: "Montando a casa em 3D…" };
if (I.telaBim) return { pct: 60, texto: "Abrindo a casa de referência…" };
var J = +I.total || 0, K = Math.min(+I.feitos || 0, J);
if (J > 0) return { pct: Math.round(10 + 45 * K / J), texto: "Carregando o modelador (" + K + " de " + J + ")…" };
return { pct: 5, texto: "Preparando a demonstração…" };
}
function i(I, J) {
return (I !== null && I !== undefined) || /^\s*(blob:|data:)/i.test(String(J || ""));
}
function j(I, J) {
var K = String(I == null ? "" : I).replace(/^\s+/, "");
return K === "" || /^(about:blank|blob:|data:)/i.test(K) || k(K, J);
}
function k(I, J) {
var K = I.indexOf("#");
if (K < 0 || !J) return false;
return I.slice(0, K).split("?")[0] === J.protocol + "//" + J.host + J.pathname;
}
var l = { ligada: false, ativo: "", camera: null, pronta: false, pct: 0, timer: null, promessa: null, t0: 0, fazendo: false };
function m() { var I = a.App; return !!(I && I._demo && I._demoCasa); }
function n(I) {
a.setTimeout(function () {
try { var J = I && I.getElementById("toasts"); if (J) while (J.firstChild) J.removeChild(J.firstChild); } catch (K) {}
try { a.UI.toast(c, "aviso", 8000); } catch (K) {}
}, 30);
}
function o(I) {
I = I || a;
if (I.__demo3dTrava) return false;
var J = I.document, K = I.HTMLAnchorElement && I.HTMLAnchorElement.prototype;
if (!J || !K) return false;
I.__demo3dTrava = true;
function L() { n(J); }
function M(Q) { return !!Q && !!Q.getAttribute && i(Q.getAttribute("download"), Q.getAttribute("href")); }
var N = K.click, O = K.dispatchEvent;
K.click = function () { if (M(this)) { L(); return; } return N.apply(this, arguments); };
K.dispatchEvent = function (Q) { if (Q && Q.type === "click" && M(this)) { L(); return false; } return O.apply(this, arguments); };
J.addEventListener("click", function (Q) {
var R = Q.target && Q.target.closest ? Q.target.closest("a") : null;
if (M(R)) { Q.preventDefault(); Q.stopPropagation(); L(); }
}, true);
I.print = function () { L(); };
var P = I.open;
I.open = function (Q) {
if (!j(Q, I.location)) return P.apply(I, arguments);
L();
var R = k(String(Q == null ? "" : Q), I.location);
var S = null;
try { S = J.implementation.createHTMLDocument(""); } catch (U) {}
var T = function () {};
return { closed: R, demo3dBarrada: true, document: S, location: { href: "" }, focus: T, print: T, close: T, addEventListener: T, removeEventListener: T, postMessage: T };
};
J.addEventListener("load", function (Q) {
var R = Q.target;
if (R && R.tagName === "IFRAME") { try { R.contentWindow.print = function () { L(); }; } catch (S) {} }
}, true);
return true;
}
function p() { try { return a.top !== a.self; } catch (I) { return true; } }
function q() { return p() || (a.innerWidth || 0) < 900 || (a.innerHeight || 0) < 700; }
function r(I) { try { return a.Icones ? a.Icones.get(I, 16) : ""; } catch (J) { return ""; } }
function s(I) {
if (I.getElementById("demo3d-css")) return;
var J = I.createElement("style");
J.id = "demo3d-css";
J.textContent =
"#demo3d-carregando{position:fixed;inset:0;z-index:2147482000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;background:#0b1a2b;color:#dbe8f5;font-family:Inter,system-ui,sans-serif}" +
"#demo3d-carregando b{font-size:20px}#demo3d-carregando .d3-trilho{width:min(360px,80vw);height:8px;border-radius:99px;background:#24435f;overflow:hidden}" +
"#demo3d-carregando .d3-barra{height:100%;width:5%;background:#16a34a;border-radius:99px;transition:width .3s}#demo3d-carregando .d3-tx{font-size:13px;color:#b7c9dd}" +
"#demo3d-carregando button{min-height:40px;padding:8px 16px;border-radius:10px;border:1px solid #2e6f9e;background:transparent;color:#dbe8f5;font-weight:600;cursor:pointer}" +
"#demo3d-faixa{position:fixed;left:50%;transform:translateX(-50%);bottom:58px;z-index:900;display:flex;align-items:center;flex-wrap:wrap;justify-content:center;gap:6px;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;padding:8px 10px;border-radius:14px;background:rgba(11,26,43,.95);border:1px solid #2e6f9e;box-shadow:0 10px 30px rgba(0,0,0,.35);font-family:Inter,system-ui,sans-serif}" +
"#demo3d-faixa .d3-tit{color:#9fc7ee;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;padding:0 4px}" +
"#demo3d-faixa button,#demo3d-faixa a{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 11px;border-radius:10px;border:1px solid #2e6f9e;background:transparent;color:#e8f1fa;font-size:12.5px;font-weight:700;cursor:pointer;text-decoration:none;white-space:nowrap}" +
"#demo3d-faixa button:hover{background:#163552}#demo3d-faixa button[aria-pressed=true]{background:#1F6FD1;border-color:#5AA2F0;color:#fff}" +
"#demo3d-faixa a{background:#15803d;border-color:#22c55e;color:#fff}#demo3d-faixa a.d3-abrir{background:transparent;border-color:#2e6f9e}#demo3d-faixa :focus-visible{outline:2px solid #fff;outline-offset:2px}" +
"@media (max-width:1320px){#demo3d-faixa{gap:4px;padding:5px 6px}#demo3d-faixa .d3-tit{display:none}#demo3d-faixa button,#demo3d-faixa a{gap:4px;padding:5px 8px;min-height:34px;font-size:12px}}" +
"@media (max-width:1180px){#demo3d-faixa button svg{display:none}}" +
"@media (max-width:760px){#demo3d-faixa{left:6px;right:6px;transform:none;width:auto;max-width:none;bottom:6px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}#demo3d-faixa button,#demo3d-faixa a{justify-content:center;min-height:40px;padding:4px;font-size:11px;white-space:normal;line-height:1.15;text-align:center}#demo3d-faixa a{grid-column:1/-1}}";
J.textContent += "@media (max-width:760px){body.demo3d #main .tela-head{display:none}}";
I.head.appendChild(J);
if (I.body.classList) I.body.classList.add("demo3d");
}
function t(I) {
var J = I.getElementById("demo3d-carregando");
if (J) return J;
J = I.createElement("div");
J.id = "demo3d-carregando";
J.setAttribute("role", "status");
J.setAttribute("aria-live", "polite");
J.innerHTML = '<b>NativBIM — demonstração</b><div class="d3-trilho" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="5"><div class="d3-barra"></div></div><div class="d3-tx">Preparando a demonstração…</div>';
I.body.appendChild(J);
return J;
}
function u(I) {
var J = a.document, K = J && J.getElementById("demo3d-carregando");
if (!K) return;
l.pct = Math.max(l.pct, I.pct);
K.querySelector(".d3-barra").style.width = l.pct + "%";
K.querySelector(".d3-trilho").setAttribute("aria-valuenow", String(l.pct));
K.querySelector(".d3-tx").textContent = I.texto;
}
function v() {
var I = a.document && a.document.getElementById("demo3d-carregando");
if (I && I.parentNode) I.parentNode.removeChild(I);
}
function w(I) {
var J = a.document, K = J && J.getElementById("demo3d-carregando");
D();
if (!K) return;
K.setAttribute("role", "alert");
K.innerHTML = '<b>Não consegui abrir a demonstração.</b><div class="d3-tx"></div><button type="button" data-d3="repetir">Tentar de novo</button>';
K.querySelector(".d3-tx").textContent = I;
K.querySelector("button").onclick = function () { a.location.reload(); };
}
function x(I) {
var J = I.getElementById("demo3d-faixa");
if (J) return J;
J = I.createElement("div");
J.id = "demo3d-faixa";
J.setAttribute("role", "toolbar");
J.setAttribute("aria-label", "Experimente as ferramentas");
var K = '<span class="d3-tit">Experimente</span>';
d.forEach(function (L) { K += '<button type="button" data-d3="' + L.id + '" aria-pressed="false">' + r(L.icone) + L.rotulo + "</button>"; });
K += '<a href="' + b + '" target="_blank" rel="noopener">Testar 7 dias grátis</a>';
if (p()) K += '<a class="d3-abrir" href="' + String(a.location.href).replace(/"/g, "%22") + '" target="_blank" rel="noopener">Tela cheia</a>';
J.innerHTML = K;
J.addEventListener("click", function (L) {
var M = L.target && L.target.closest ? L.target.closest("button[data-d3]") : null;
if (M) C(M.getAttribute("data-d3"));
});
I.body.appendChild(J);
return J;
}
function y() {
var I = a.document, J = I && I.getElementById("demo3d-faixa");
if (!J) return;
var K = J.querySelectorAll("button[data-d3]");
for (var L = 0; L < K.length; L++) K[L].setAttribute("aria-pressed", K[L].getAttribute("data-d3") === l.ativo ? "true" : "false");
}
function z(I) {
var J = a.BIM, K = J.elementos || [], L = [], M;
for (M = 0; M < K.length; M++) if (K[M].disciplina === I) L.push(J.chaveDe(K[M]));
return L;
}
function A(I) {
var J = a.BimFolhaUI, K = (J && J.registros) ? J.registros() : [], L;
for (L = 0; L < K.length; L++) if (K[L] && K[L].origem === I && (K[L].folhas || []).length) return K[L];
return null;
}
var B = {
voltar: function () {
var I = a.BIM, J = a.BimShell, K = a.document;
if (J && J.abrirDoc) J.abrirDoc("3d");
var L = K && K.querySelector('#bim-drawer [data-gacao="bim-drawer-fechar"]');
var M = K && K.getElementById("bim-drawer");
if (L && M && M.offsetParent !== null) L.click();
try { if (I.corteEstado && I.corteEstado() && I.corteEstado().on) I.corte(false); } catch (N) {}
try { I.explodirMontar({ agora: true }); } catch (N) {}
I.restaurarVisibilidade();
try { I.sistema(false); } catch (N) {}
if (l.estiloMudado) { l.estiloMudado = false; I.estiloVisual("sombreado", { naoGravar: true }); }
if (l.camera) I.aplicarVista({ camera: l.camera }, {});
},
realista: function () { l.estiloMudado = true; a.BIM.estiloVisual("realista", { naoGravar: true }); },
explodir: function () {
var I = a.BIM.explodir();
if (I && I.ok === false) throw new Error(I.motivo || "vista explodida indisponível");
},
hidro: function () {
var I = z("hidraulica");
if (!I.length) throw new Error("a casa ainda não trouxe as peças do hidrossanitário");
a.BIM.isolarChaves(I);
a.BIM.sistema(true);
if (q()) {
var J = a.document.querySelector('[data-sx="fechar"]');
if (J && J.parentNode && J.parentNode.parentNode) J.parentNode.parentNode.style.display = "none";
}
},
eletrica: function () {
var I = z("eletrica");
if (!I.length) throw new Error("a casa ainda não trouxe as peças da elétrica");
a.BIM.isolarChaves(I);
},
planta: function () {
var I = a.BimShell, J = (I && I._estado && I._estado.docs) || [], K, L = null;
for (K = 0; K < J.length; K++) if (/^d2p-/.test(J[K].id)) { L = J[K].id; break; }
if (L) I.abrirDoc(L); else I.executar("planta");
},
corte: function () { a.BIM.corte(true); },
pranchas: function () {
var I = A("arq") || A("hidro") || A("folhas");
if (!I) throw new Error("as pranchas ainda estão sendo preparadas");
var J = I.folhas[I.folhas.length > 1 ? 1 : 0];
if (!a.BimFolhaUI.abrir("fl-" + I.id + "--" + J.id)) throw new Error("não consegui abrir a folha");
},
orcamento: function () {
a.BimShell.executar("orc-modelo");
var I = a.OrcModeloUI;
if (I && I.carregarBase) I.carregarBase(function () { if (l.ativo === "orcamento") I.renderPainel(); });
}
};
function C(I) {
if (l.fazendo || !l.pronta) return false;
var J = g(l.ativo, I);
if (!J.passos.length) return false;
l.fazendo = true;
l.ativo = J.ativo;
y();
var K = true;
for (var L = 0; L < J.passos.length; L++) {
try { B[J.passos[L]](); }
catch (M) {
K = false; l.ativo = ""; y();
try { a.UI.toast("Não consegui abrir essa ferramenta agora: " + (M && M.message || M) + ".", "erro", 6000); } catch (N) {}
break;
}
}
l.fazendo = false;
return K;
}
function D() { if (l.timer) { a.clearInterval(l.timer); l.timer = null; } }
function E() {
var I = a.BimProjetosUI, J = a.BIM;
D();
try { if (I._faixaReferencia) I._faixaReferencia(false); } catch (K) {}
try { l.camera = J.cameraAtual(); } catch (K) {}
l.pronta = true;
u(h({ pronta: true }));
x(a.document);
y();
a.setTimeout(v, 250);
}
function F() {
var I = a.BimProjetosUI, J = a.BIM, K = a.Carregar;
var L = (K && K.info) ? K.info("bim") : {};
if (L.erro) { w("Faltou baixar: " + L.erro.join(", ") + ". Confira a conexão."); return; }
var M = !!(I && I._G && J && J.abrirBytes);
var N = { total: L.total, feitos: L.feitos, telaBim: M, abrindo: !!l.promessa };
try { N.temModelo = !!(l.promessa && J && J.modelos && J.modelos.length); } catch (O) {}
u(h(N));
if (M && !l.promessa) {
l.promessa = I.abrirReferencia({ silencioso: true }).then(function (O) {
if (O) E(); else w("A casa de exemplo não abriu.");
}, function (O) { w(String(O && O.message || O)); });
}
if (!l.pronta && Date.now() - l.t0 > 180000) w("Demorou demais para carregar.");
}
function G() {
var I = a.document;
if (!I || !I.body || l.ligada) return false;
l.ligada = true;
l.t0 = Date.now();
s(I);
t(I);
l.timer = a.setInterval(F, 200);
return true;
}
var H = {
URL_TESTE: b, RECADO: c, BOTOES: d,
ehDemo3d: e, planoClique: g, progresso: h, ehSaida: i, janelaProibida: j,
instalarTrava: o, ativa: m, iniciar: G, clicar: C,
estado: function () { return { ativo: l.ativo, pronta: l.pronta, pct: l.pct }; }
};
a.Demo3d = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : this);
