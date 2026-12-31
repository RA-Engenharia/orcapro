/*RA:cd7eb935bddac5e1a2d78a53f53337c0:8ded9fe3da7c3945bd01b1920145892e*/
(function (a) {
"use strict";
var b = [
{ k: "medir", rot: "Trena", ico: "medir" },
{ k: "rabisco", rot: "Rabiscar", ico: "pincel", acao: "rabisco", requer: "desenharMarcasEm" },
{ k: "area", rot: "Área", ico: "area" },
{ k: "angulo", rot: "Ângulo", ico: "angulo" },
{ k: "corte", rot: "Corte", ico: "corte", acao: "corte", requer: "corteHorizontal" },
{ k: "planta", rot: "Planta", ico: "planta" },
{ k: "pav", rot: "Pavimentos", ico: "niveis" },
{ k: "vis", rot: "Visibilidade", ico: "olho" },
{ k: "sistema", rot: "Cores", ico: "paleta" },
{ k: "girar", rot: "Girar 90°", ico: "ciclo", acao: "girar", requer: "girarVista" },
{ k: "virar", rot: "Virar 180°", ico: "voltar", acao: "virar", requer: "girarVista" },
{ k: "fit", rot: "Enquadrar", ico: "expandir" },
{ k: "limpar-medidas", rot: "Limpar medidas", ico: "lixeira" }
];
var c = "orcapro:bim:mesa";
var d = { on: false, lado: "dir", trava: true };
function e(I, J) {
var K = [];
for (var L = 0; L < b.length; L++) {
var M = b[L];
if (M.requer) { if (J && J(M.requer)) K.push(M); }
else if (I(M.k)) K.push(M);
}
return K;
}
function f(I, J, K) {
var L = (I || []).slice().sort(function (N, O) { return N.y - O.y; }), M;
if (K > 0) { for (M = 0; M < L.length; M++) if (L[M].y > J + 0.01) return L[M]; }
else { for (M = L.length - 1; M >= 0; M--) if (L[M].y < J - 0.01) return L[M]; }
return null;
}
function g(I) {
var J = { on: d.on, lado: d.lado, trava: d.trava };
try {
var K = I && I.getItem(c);
if (!K) return J;
var L = JSON.parse(K);
if (L && typeof L === "object") {
if (typeof L.on === "boolean") J.on = L.on;
if (L.lado === "esq" || L.lado === "dir") J.lado = L.lado;
if (typeof L.trava === "boolean") J.trava = L.trava;
}
} catch (M) {}
return J;
}
function h(I, J) {
try { if (I) I.setItem(c, JSON.stringify({ on: !!J.on, lado: J.lado === "esq" ? "esq" : "dir", trava: !!J.trava })); return true; } catch (K) { return false; }
}
function i(I) { return I === "esq" ? "dir" : "esq"; }
var j = { el: null, host: null, timer: 0, estado: null };
function k() { try { return a.localStorage; } catch (I) { return null; } }
function l() { return a.BIM; }
function m(I, J) { return (a.Icones && a.Icones.get) ? a.Icones.get(I, J || 22) : ""; }
function n(I) { return String(I == null ? "" : I).replace(/[&<>"']/g, function (J) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[J]; }); }
function o() {
if (a.document.getElementById("bim-mesa-css")) return;
var I = a.document.createElement("style");
I.id = "bim-mesa-css";
I.textContent =
"#bim-mesa{position:absolute;top:172px;z-index:20;display:flex;flex-direction:column;gap:4px;padding:6px 5px;" +
"max-height:calc(100% - 216px);overflow:hidden;background:rgba(11,26,43,.86);border:1px solid rgba(148,163,184,.25);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.35);-webkit-user-select:none;user-select:none}" +
"#bim-mesa[data-lado=dir]{right:10px}#bim-mesa[data-lado=esq]{left:10px}" +
"#bim-mesa button{width:64px;min-height:46px;border:0;border-radius:10px;background:transparent;color:#dbe8f5;font:600 10px/1.15 Inter,system-ui,sans-serif;" +
"display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;padding:4px 2px;touch-action:manipulation;flex:none}" +
"#bim-mesa .ferr{display:flex;flex-direction:column;gap:3px;overflow-y:auto;min-height:0;flex:1 1 auto}" +
"#bim-mesa .rodape{display:flex;gap:4px;flex:none}#bim-mesa .rodape button{width:30px;min-height:34px}" +
"[data-mesa='1'] > [data-bim-barra],[data-mesa='1'] > [data-bim-barra-toggle],[data-mesa='1'] > [data-bim='trava']{display:none!important}" +
"#bim-mesa button:hover{background:rgba(148,163,184,.14)}#bim-mesa button:focus-visible{outline:2px solid #38bdf8;outline-offset:1px}" +
"#bim-mesa button.on{background:#2563eb;color:#fff}" +
"#bim-mesa button[data-mesa=trava]{background:#15803d;color:#fff}#bim-mesa button[data-mesa=trava].livre{background:#b45309}" +
"#bim-mesa hr{border:0;border-top:1px solid rgba(148,163,184,.25);margin:2px 4px;width:auto}" +
"#bim-mesa svg{width:20px;height:20px}" +
"#bim-mesa-corte{position:absolute;top:172px;z-index:20;width:96px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 6px;" +
"background:rgba(11,26,43,.86);border:1px solid rgba(148,163,184,.25);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.35);color:#dbe8f5;font:600 11px/1.2 Inter,system-ui,sans-serif;-webkit-user-select:none;user-select:none}" +
"#bim-mesa-corte[data-lado=dir]{right:96px}#bim-mesa-corte[data-lado=esq]{left:96px}" +
"#bim-mesa-corte b{font-size:15px;color:#fff}#bim-mesa-corte .pav{font-size:10px;color:#9fb2c8;text-align:center;min-height:12px}" +
"#bim-mesa-corte button{width:84px;min-height:38px;border:0;border-radius:10px;background:rgba(148,163,184,.16);color:#dbe8f5;font:600 11px Inter,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}" +
"#bim-mesa-corte button:disabled{opacity:.35;cursor:default}" +
"#bim-mesa-corte .trilho{position:relative;width:46px;height:220px;border-radius:23px;background:linear-gradient(#1e3a5f,#0f2238);touch-action:none;cursor:ns-resize}" +
"#bim-mesa-corte .preenche{position:absolute;left:0;right:0;bottom:0;border-radius:0 0 23px 23px;background:rgba(37,99,235,.45)}" +
"#bim-mesa-corte .polegar{position:absolute;left:3px;width:40px;height:40px;margin-top:-20px;border-radius:50%;background:#2563eb;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.4)}" +
"[data-mesa='1'] > [data-bim='corteL']{display:none!important}" +
"#bim-mesa-rabisco-bar{position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:21;display:flex;align-items:center;gap:6px;padding:6px 8px;" +
"background:rgba(11,26,43,.9);border-radius:14px;box-shadow:0 6px 24px rgba(0,0,0,.35);color:#dbe8f5;font:600 12px Inter,system-ui,sans-serif;-webkit-user-select:none;user-select:none}" +
"#bim-mesa-rabisco-bar button{border:0;border-radius:10px;min-height:38px;padding:0 12px;background:rgba(148,163,184,.16);color:#dbe8f5;font:600 12px Inter,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}" +
"#bim-mesa-rabisco-bar button.cor{width:36px;padding:0;border:3px solid transparent}#bim-mesa-rabisco-bar button.cor.on{border-color:#fff}" +
"#bim-mesa-rabisco-bar button.pri{background:#2563eb;color:#fff}#bim-mesa-rabisco-bar button:disabled{opacity:.4;cursor:default}" +
"#bim-mesa-rabisco-bar .n{color:#9fb2c8;padding:0 4px;white-space:nowrap}";
a.document.head.appendChild(I);
}
function p() {
var I = l(), J = j.el; if (!I || !J) return;
var K = e(function (M) { return I.temBotao ? I.temBotao(M) : false; }, function (M) { return typeof I[M] === "function"; });
var L = I.travado ? I.travado() : false;
J.setAttribute("data-lado", j.estado.lado);
J.innerHTML =
'<button data-mesa="trava" class="' + (L ? "" : "livre") + '" title="' + (L ? "Câmera travada: encostar a mão não gira nem dá zoom. Toque para destravar." : "Câmera livre: toque para travar.") + '">' +
m(L ? "cadeado" : "destravado") + (L ? "Travado" : "Livre") + "</button><hr>" +
'<div class="ferr">' + K.map(function (M) { return '<button data-mesa="' + (M.acao ? "acao" : "f") + '" data-k="' + n(M.k) + '"' + (M.acao ? ' data-acao="' + M.acao + '"' : "") + ' title="' + n(M.rot) + '">' + m(M.ico) + n(M.rot) + "</button>"; }).join("") + "</div>" +
'<hr><div class="rodape"><button data-mesa="lado" title="Passar a barra para o outro lado" aria-label="Trocar lado">' + m("avancar", 16) + "</button>" +
'<button data-mesa="sair" title="Sair do modo mesa" aria-label="Sair da mesa">' + m("fechar", 16) + "</button></div>";
q();
}
function q() {
var I = l(), J = j.el; if (!I || !J) return;
var K = J.querySelectorAll('[data-mesa="f"]');
for (var L = 0; L < K.length; L++) {
var M = I.botaoAtivo ? !!I.botaoAtivo(K[L].getAttribute("data-k")) : false;
if (K[L].classList.contains("on") !== M) K[L].classList.toggle("on", M);
}
var N = J.querySelector('[data-acao="rabisco"]');
if (N && N.classList.contains("on") !== !!j.rab) N.classList.toggle("on", !!j.rab);
var O = J.querySelector('[data-acao="corte"]');
if (O) { var P = I.corteEstado ? I.corteEstado() : null, Q = !!(P && P.on); if (O.classList.contains("on") !== Q) O.classList.toggle("on", Q); }
if (j.corteEl) s();
var R = J.querySelector('[data-mesa="trava"]'), S = I.travado ? I.travado() : false;
if (R && R.classList.contains("livre") === S) p();
}
function r(I) { return (Math.round(I * 100) / 100).toFixed(2).replace(".", ",") + " m"; }
function s() {
var I = l(), J = j.corteEl; if (!I || !J) return;
var K = I.corteEstado ? I.corteEstado() : null;
if (!K || K.yMax == null) return;
var L = K.on ? K.frac : 1, M = J.querySelector(".trilho"), N = M.clientHeight || 220;
J.querySelector(".polegar").style.top = Math.round((1 - L) * N) + "px";
J.querySelector(".preenche").style.height = Math.round(L * N) + "px";
J.querySelector("b").textContent = K.on ? r(K.y - K.yMin) : "sem corte";
var O = I.pavimentosCorte ? I.pavimentosCorte() : [], P = K.on ? K.y : K.yMax;
var Q = f(O, P, 1), R = f(O, K.on ? P : K.yMax + 1, -1);
J.querySelector('[data-c="sobe"]').disabled = !Q;
J.querySelector('[data-c="desce"]').disabled = !R;
var S = null; O.forEach(function (T) { if (K.on && Math.abs(T.y - K.y) < 0.05) S = T; });
J.querySelector(".pav").textContent = S ? S.nome : "";
}
function t(I) {
var J = l(), K = J && J.corteEstado ? J.corteEstado() : null; if (!K || K.yMax == null) return;
I = Math.max(0, Math.min(1, I));
J.corteHorizontal(K.yMin + (K.yMax - K.yMin) * I);
s();
}
function u() {
var I = l(); if (!j.host || !I || !I.corteHorizontal) return;
v();
var J = a.document.createElement("div");
J.id = "bim-mesa-corte"; J.setAttribute("data-lado", j.estado.lado);
J.innerHTML = "<span>Corte</span><b>sem corte</b><div class=\"pav\"></div>" +
'<button data-c="sobe">▲ pavimento</button>' +
'<div class="trilho" role="slider" aria-label="Altura do corte"><div class="preenche"></div><div class="polegar"></div></div>' +
'<button data-c="desce">▼ pavimento</button><button data-c="sem">Sem corte</button>';
["pointerdown", "pointermove", "wheel", "touchstart"].forEach(function (P) { J.addEventListener(P, function (Q) { Q.stopPropagation(); }, { passive: true }); });
var K = J.querySelector(".trilho"), L = false;
function M(P) { var Q = K.getBoundingClientRect(); t(1 - (P.clientY - Q.top) / Q.height); }
K.addEventListener("pointerdown", function (P) { L = true; try { K.setPointerCapture(P.pointerId); } catch (Q) {} M(P); });
K.addEventListener("pointermove", function (P) { if (L) M(P); });
K.addEventListener("pointerup", function (P) { L = false; try { K.releasePointerCapture(P.pointerId); } catch (Q) {} });
K.addEventListener("pointercancel", function () { L = false; });
J.addEventListener("click", function (P) {
var Q = P.target.closest ? P.target.closest("[data-c]") : null; if (!Q) return;
var R = l(), S = R.corteEstado(), T = R.pavimentosCorte ? R.pavimentosCorte() : [], U = Q.getAttribute("data-c");
if (U === "sem") { R.corteHorizontal(null); v(); q(); return; }
var V = U === "sobe" ? f(T, S.on ? S.y : S.yMax, 1) : f(T, S.on ? S.y : S.yMax + 1, -1);
if (V) { R.corteHorizontal(V.y); s(); }
});
j.host.appendChild(J); j.corteEl = J;
var N = I.corteEstado();
if (N && !N.on) { var O = I.pavimentosCorte ? I.pavimentosCorte() : []; if (O.length) I.corteHorizontal(f(O, -Infinity, 1).y); else t(0.5); }
s();
}
function v() { if (j.corteEl && j.corteEl.parentNode) j.corteEl.parentNode.removeChild(j.corteEl); j.corteEl = null; }
var w = ["#e11d48", "#facc15", "#2563eb"];
function x() {
var I = l(); if (!j.host || !I || !I.canvasRect || !I.desenharMarcasEm) return;
v(); A();
if (I.travar && !(I.travado && I.travado())) I.travar(true);
var J = I.canvasRect(), K = j.host.getBoundingClientRect();
var L = a.document.createElement("div");
L.id = "bim-mesa-rabisco";
L.style.cssText = "position:absolute;left:" + (J.left - K.left) + "px;top:" + (J.top - K.top) + "px;width:" + J.width + "px;height:" + J.height + "px;z-index:19;touch-action:none;cursor:crosshair";
var M = a.document.createElementNS("http://www.w3.org/2000/svg", "svg");
M.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none";
L.appendChild(M);
var N = a.document.createElement("div");
N.id = "bim-mesa-rabisco-bar"; N.setAttribute("role", "toolbar"); N.setAttribute("aria-label", "Rabisco");
["pointerdown", "pointermove", "wheel", "touchstart"].forEach(function (Q) { N.addEventListener(Q, function (R) { R.stopPropagation(); }, { passive: true }); });
j.host.appendChild(L); j.host.appendChild(N);
j.rab = { cap: L, svg: M, bar: N, tracos: [], cor: w[0], atual: null, w: J.width, h: J.height };
function O(Q) { var R = L.getBoundingClientRect(); return [Math.max(0, Math.min(1, (Q.clientX - R.left) / R.width)), Math.max(0, Math.min(1, (Q.clientY - R.top) / R.height))]; }
L.addEventListener("pointerdown", function (Q) {
Q.stopPropagation(); if (!j.rab) return;
try { L.setPointerCapture(Q.pointerId); } catch (R) {}
j.rab.atual = { tipo: "livre", cor: j.rab.cor, pts: [O(Q)] }; j.rab.tracos.push(j.rab.atual); y();
});
L.addEventListener("pointermove", function (Q) {
if (!j.rab || !j.rab.atual) return;
var R = O(Q), S = j.rab.atual.pts[j.rab.atual.pts.length - 1];
if (Math.abs(R[0] - S[0]) * j.rab.w + Math.abs(R[1] - S[1]) * j.rab.h < 2) return;
j.rab.atual.pts.push(R); y();
});
function P() { if (!j.rab || !j.rab.atual) return; if (j.rab.atual.pts.length < 2) j.rab.tracos.pop(); j.rab.atual = null; y(); }
L.addEventListener("pointerup", P); L.addEventListener("pointercancel", P);
N.addEventListener("click", function (Q) {
var R = Q.target.closest ? Q.target.closest("[data-r]") : null; if (!R || !j.rab) return;
var S = R.getAttribute("data-r");
if (S === "cor") { j.rab.cor = R.getAttribute("data-cor"); z(); return; }
if (S === "desfazer") { j.rab.tracos.pop(); y(); return; }
if (S === "limpar") { j.rab.tracos = []; y(); return; }
if (S === "cancelar") { A(); q(); return; }
if (S === "salvar") {
if (!j.rab.tracos.length) return;
if (typeof H.aoSalvarRabisco !== "function") return;
var T = j.rab.tracos.map(function (W) { return { tipo: "livre", cor: W.cor, pts: W.pts.slice() }; });
var U = H.aoSalvarRabisco(T);
if (U && U.ok) {
A(); q();
var V = l(); if (V && V.marcacoesMostrar) V.marcacoesMostrar(T, V.cameraAtual ? V.cameraAtual() : null);
}
}
});
y();
}
function y() { var I = l(); if (!j.rab || !I) return; I.desenharMarcasEm(j.rab.svg, j.rab.tracos, j.rab.w, j.rab.h); z(); }
function z() {
if (!j.rab) return;
var I = j.rab.tracos.length, J = I > 0 && typeof H.aoSalvarRabisco === "function";
j.rab.bar.innerHTML = w.map(function (K) { return '<button class="cor' + (j.rab.cor === K ? " on" : "") + '" data-r="cor" data-cor="' + K + '" style="background:' + K + '" aria-label="Cor"></button>'; }).join("") +
'<span class="n">' + I + (I === 1 ? " traço" : " traços") + "</span>" +
'<button data-r="desfazer"' + (I ? "" : " disabled") + ">↶ Desfazer</button>" +
'<button data-r="limpar"' + (I ? "" : " disabled") + ">Limpar</button>" +
'<button class="pri" data-r="salvar"' + (J ? "" : " disabled") + ' title="' + (typeof H.aoSalvarRabisco === "function" ? "Grava a câmera, a cena e o rabisco como ponto de vista da obra" : "Salvar o rabisco precisa de uma obra aberta no OrçaPRO") + '">Salvar como ponto de vista</button>' +
'<button data-r="cancelar">Cancelar</button>';
}
function A() {
if (!j.rab) return;
[j.rab.cap, j.rab.bar].forEach(function (I) { if (I && I.parentNode) I.parentNode.removeChild(I); });
j.rab = null;
}
function B(I) {
var J = I.target.closest ? I.target.closest("[data-mesa]") : null; if (!J) return;
var K = l(), L = J.getAttribute("data-mesa");
if (L === "f") { if (K && K.botao) K.botao(J.getAttribute("data-k")); q(); setTimeout(q, 60); return; }
if (L === "acao") {
var M = J.getAttribute("data-acao");
if (M === "girar" && K.girarVista) K.girarVista(90);
else if (M === "virar" && K.girarVista) K.girarVista(180);
else if (M === "corte") { if (j.corteEl) v(); else u(); }
else if (M === "rabisco") { if (j.rab) A(); else x(); }
q(); setTimeout(q, 60); return;
}
if (L === "trava") { var N = !(K && K.travado && K.travado()); if (K && K.travar) K.travar(N); j.estado.trava = N; h(k(), j.estado); p(); return; }
if (L === "lado") { j.estado.lado = i(j.estado.lado); h(k(), j.estado); p(); if (j.corteEl) j.corteEl.setAttribute("data-lado", j.estado.lado); return; }
if (L === "sair") { E(false); }
}
function C(I) {
D();
if (!I) return false;
o();
var J = a.document.createElement("div");
J.id = "bim-mesa"; J.setAttribute("role", "toolbar"); J.setAttribute("aria-label", "Ferramentas do modo mesa");
J.addEventListener("click", B);
["pointerdown", "pointermove", "wheel", "touchstart"].forEach(function (K) { J.addEventListener(K, function (L) { L.stopPropagation(); }, { passive: true }); });
I.appendChild(J); I.setAttribute("data-mesa", "1");
j.el = J; j.host = I;
p();
j.timer = a.setInterval(function () {
if (!j.el || !j.el.isConnected) { D(); return; }
q();
}, 400);
return true;
}
function D() {
v(); A();
if (j.timer) { a.clearInterval(j.timer); j.timer = 0; }
if (j.el && j.el.parentNode) j.el.parentNode.removeChild(j.el);
if (j.host) j.host.removeAttribute("data-mesa");
j.el = null; j.host = null;
}
function E(I) {
j.estado = j.estado || g(k());
var J = l();
j.estado.on = !!I;
if (I) {
var K = J && J.host ? J.host() : null;
if (!K) return false;
C(K);
if (J && J.travar) J.travar(j.estado.trava);
p();
} else {
D();
if (J && J.travar) J.travar(false);
}
h(k(), j.estado);
if (typeof H.aoMudar === "function") { try { H.aoMudar(!!I); } catch (L) {} }
return true;
}
function F() { return !!(j.estado && j.estado.on && j.el); }
function G() {
j.estado = g(k());
var I = l();
if (!j.estado.on || (I && I.ehVisitante && I.ehVisitante())) return;
E(true);
}
var H = {
FERRAMENTAS: b, CHAVE: c,
disponiveis: e, lerEstado: g, gravarEstado: h, trocarLado: i, pavVizinho: f,
ligar: E, ligado: F, aoMontar: G, alternar: function () { return E(!F()); },
_estado: function () { return j; }
};
a.BimMesa = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : this);
