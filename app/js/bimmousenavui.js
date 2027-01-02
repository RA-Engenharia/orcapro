/*RA:5d6d4198debca306836ecd3dd993696c:437302732bb94b76a1ed09473d793d11*/
(function (a) {
"use strict";
var b = a.BimMouseNav || (typeof require === "function" ? require("./bimmousenav.js") : null);
var c = a.BimMostrar || (typeof require === "function" ? require("./bimmostrar.js") : null), d = 220;
var e = "orcapro:bim:mousenav", f = false, g = [], h = [];
var i = { parado: "Mova a mão", frente: "Frente", tras: "Trás", viraEsq: "Vira à esquerda", viraDir: "Vira à direita", sobe: "Sobe", desce: "Desce", ladoEsq: "Desliza à esquerda", ladoDir: "Desliza à direita",
predio: "Rodeando o prédio", peca: "Rodeando a peça", girar: "Girando em volta do ponto", olhar: "Olhando em volta" };
function j() { try { return JSON.parse(a.localStorage.getItem(e)) || {}; } catch (x) { return {}; } }
function k(x) { try { var y = j(), z; for (z in x) y[z] = x[z]; a.localStorage.setItem(e, JSON.stringify(y)); } catch (A) {} }
function l(x) { return String(x).replace(".", ",") + "×"; }
function m(x) {
var y = /^(subir|lado|peca|girar)$/.test(x), z = /^(andar|virar|predio|girar|olhar|marcha|lento)$/.test(x), A = /^(marcha|lento|zoom)$/.test(x);
if (x === "ir") y = true;
var B = "var(--nm-cor,#2d6a9c)", C = '<svg viewBox="0 0 64 64" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
C += '<path d="M32 15v13H21v-2a11 11 0 0 1 11-11z" fill="' + (y ? B : "none") + '"/><path d="M32 15v13h11v-2a11 11 0 0 0-11-11z" fill="' + (z ? B : "none") + '"/><path d="M21 28v10a11 11 0 0 0 22 0V28"/>';
C += '<rect x="30" y="18.5" width="4" height="7" rx="2" fill="' + (A ? B : "var(--nm-fundo,#fff)") + '"/>';
C += '<g stroke="' + B + '" stroke-width="2.4">';
if (x === "andar" || x === "subir") C += '<path d="M32 10V3m-3 3 3-3 3 3M32 54v7m-3-3 3 3 3-3"/>';
else if (x === "virar" || x === "lado") C += '<path d="M15 32H6m3-3-3 3 3 3M49 32h9m-3-3 3 3-3 3"/>';
else if (x === "predio" || x === "peca") C += '<path d="M32 4.5A27.5 27.5 0 1 1 9 17"/><path d="m8.6 23 .4-6 5.6 1.6"/>';
else if (x === "girar" || x === "olhar") C += '<path d="M32 10V4m-2.5 2.5L32 4l2.5 2.5M32 54v6m-2.5-2.5L32 60l2.5-2.5M15 32H8m2.5-2.5L8 32l2.5 2.5M49 32h7m-2.5-2.5L56 32l-2.5 2.5"/>';
else if (x === "marcha" || x === "zoom") C += '<path d="M50 20v-9m-3 3 3-3 3 3M50 27v9m-3-3 3 3 3-3"/>';
else if (x === "lento") C += '<path d="M32 3v8m-3-3 3 3 3-3"/>';
else if (x === "ir") C += '<path d="M14 12a9 9 0 0 1 9-5M8 12A15 15 0 0 1 22 1.5"/>';
return C + "</g></svg>";
}
function n(x) { return String(x).replace(/[&<>"]/g, function (y) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[y]; }); }
function o(x) { return '<kbd class="nm-tecla">' + n(x.tecla) + "</kbd>"; }
function p(x, y) {
return b.GESTOS.map(function (z) {
return '<div class="nm-g" data-nm-g="' + z.id + '">' + m(z.id) + "<div><b>" + n(z.faz) + "</b><span>Botão: " + n(z.botao) + " · Mão: " + n(z.mao) + "</span><small>" + n(z.det) + "</small></div></div>";
}).join("") + (x && c ? (y || c.COMANDOS).map(function (z) {
return '<div class="nm-g" data-nm-c="' + z.id + '">' + o(z) + "<div><b>" + n(z.faz) + "</b><span>Segure a tecla " + n(z.tecla) + (z.roda ? " e gire a roda" : (z.segue ? " e aponte a peça" : "")) + " · um toque rápido deixa ligado</span><small>" + n(z.det) + "</small></div></div>";
}).join("") : "");
}
var q = ".nm-barra,.nm-ajuda,.nm-rot{font-family:var(--fonte,system-ui),sans-serif;box-sizing:border-box}" +
".nm-barra{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:22;display:flex;align-items:center;gap:4px;padding:5px 6px 5px 14px;border-radius:22px;background:rgba(20,27,36,.9);color:#fff;font-size:13px;white-space:nowrap;max-width:96%;box-shadow:0 3px 14px rgba(0,0,0,.28)}" +
".nm-barra b{font-weight:600;min-width:5.2em;text-align:center;font-variant-numeric:tabular-nums}.nm-barra button{border:0;border-radius:16px;min-height:32px;min-width:32px;padding:0 12px;background:rgba(255,255,255,.14);color:#fff;font:600 13px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".nm-barra button:hover{background:rgba(255,255,255,.26)}.nm-barra button:focus-visible,.nm-ajuda button:focus-visible{outline:2px solid #7cc0f5;outline-offset:2px}.nm-barra button[aria-pressed=true]{background:#fff;color:#16202b}" +
".nm-ajuda{--nm-cor:var(--aco,#2d6a9c);--nm-fundo:var(--surface,#fff);position:absolute;right:12px;bottom:66px;z-index:23;width:min(720px,calc(100% - 24px));max-height:calc(100% - 90px);overflow:auto;padding:14px 16px;border-radius:12px;background:var(--surface,#fff);color:var(--texto,#1d2733);box-shadow:0 8px 30px rgba(0,0,0,.3)}" +
".nm-ajuda header{display:flex;justify-content:space-between;align-items:center;margin:0 0 8px;font-size:15px;font-weight:600}.nm-ajuda button{border:1px solid var(--linha,#c8ced6);background:none;color:inherit;border-radius:8px;min-height:32px;padding:0 12px;font:600 13px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".nm-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px 18px}.nm-g{display:flex;gap:10px;align-items:flex-start;color:var(--texto,#1d2733)}.nm-g svg{flex:none}.nm-g b{display:block;font-size:14px;font-weight:600}.nm-g span{display:block;font-size:12.5px}.nm-g small{display:block;font-size:12px;line-height:1.35;color:var(--texto-fraco,#5b6573)}" +
".nm-marca{position:absolute;left:0;top:0;width:100%;height:100%;z-index:20;pointer-events:none;overflow:hidden}.nm-marca svg{position:absolute;inset:0;width:100%;height:100%}" +
".nm-rot{position:absolute;padding:4px 10px;border-radius:12px;background:rgba(20,27,36,.88);color:#fff;font-size:13px;font-weight:600;white-space:nowrap}" +
".nm-tecla{flex:none;display:inline-grid;place-items:center;width:56px;height:44px;margin-top:4px;border:1.6px solid currentColor;border-bottom-width:4px;border-radius:8px;font:600 20px var(--fonte,system-ui),sans-serif}" +
".nm-cmd{position:absolute;left:12px;top:50%;transform:translateY(-50%);z-index:22;display:flex;flex-direction:column;flex-wrap:wrap;gap:5px;max-height:calc(100% - 24px)}.nm-cmd button{display:flex;align-items:center;gap:8px;border:0;border-radius:16px;min-height:32px;padding:0 12px 0 4px;background:rgba(20,27,36,.9);color:#fff;font:600 13px var(--fonte,system-ui),sans-serif;cursor:pointer;white-space:nowrap;box-shadow:0 3px 14px rgba(0,0,0,.28)}" +
".nm-cmd kbd{display:grid;place-items:center;width:26px;height:26px;border-radius:13px;background:rgba(255,255,255,.18);font:700 13px var(--fonte,system-ui),sans-serif}.nm-cmd button:hover{background:rgba(44,58,74,.95)}.nm-cmd button:focus-visible{outline:2px solid #7cc0f5;outline-offset:2px}.nm-cmd button[aria-pressed=true]{background:#fff;color:#16202b}.nm-cmd button[aria-pressed=true] kbd{background:#2d6a9c;color:#fff}" +
".nm-faixa{position:absolute;left:50%;bottom:68px;transform:translateX(-50%);z-index:22;max-width:92%;padding:7px 14px;border-radius:16px;background:rgba(20,27,36,.9);color:#fff;font:600 14px/1.35 var(--fonte,system-ui),sans-serif;text-align:center;pointer-events:none}.nm-faixa:empty{display:none}" +
".nm-amostras{display:flex;justify-content:center;align-items:center;gap:5px;height:34px;margin-top:4px}.nm-amostras i{width:24px;height:24px;border-radius:6px;border:1px solid rgba(255,255,255,.45)}.nm-amostras i[data-atual]{width:32px;height:32px;border:3px solid #fff}.nm-amostras i[data-volta]{background:repeating-linear-gradient(135deg,#8f9aa6 0 3px,#4a5663 3px 6px)}" +
".nm-ficha{position:absolute;left:0;top:0;z-index:23;width:290px;padding:12px 14px;border-radius:12px;background:var(--surface,#fff);color:var(--texto,#1d2733);box-shadow:0 8px 30px rgba(0,0,0,.3);font-family:var(--fonte,system-ui),sans-serif;pointer-events:none}.nm-ficha b{display:block;font-size:15px;font-weight:600;line-height:1.25;overflow-wrap:anywhere}.nm-ficha small{display:block;font-size:12.5px;color:var(--texto-fraco,#5b6573)}" +
".nm-ficha dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:8px 0 0;font-size:13px}.nm-ficha dt{color:var(--texto-fraco,#5b6573)}.nm-ficha dd{margin:0;text-align:right;font-weight:600;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.nm-ficha dd[data-pend]{color:#a14a00;font-weight:500}";
function r(x) { if (x.getElementById("nm-css")) return; var y = x.createElement("style"); y.id = "nm-css"; y.textContent = q; x.head.appendChild(y); }
function s(x) {
x = x == null ? !f : !!x; if (x === f) return f;
f = x;
g.slice().forEach(function (y) { y._mudou(); });
h.forEach(function (y) { try { y(f); } catch (z) {} });
return f;
}
function t(x) {
var y = (x.tela && x.tela.ownerDocument) || document, z = y.defaultView || a, A = j();
var B = b.criar({ marcha: A.marcha, auto: A.auto !== false }), C = {}, D = null, E = null, F = 0, G = 0, H = false, I = 0;
var J = null, K = null, L = null, M = null, N = null, O = null, P = null;
var Q = c && x.mostrar ? c.criar() : null, R = {}, S = 0, T = {}, U = { x: 0, y: 0, sobre: false }, V = { r: 0 }, W = 0, X = 0, Y = 0;
var Z = Q ? c.COMANDOS.filter(function (ya) { return ya.disc ? x.mostrar.raio : x.mostrar[ya.id]; }) : [];
r(y);
function _() { return z.performance.now() / 1000; }
function $(ya) { return { x: ya.clientX, y: ya.clientY, botoes: ya.buttons, shift: ya.shiftKey, t: _(), altura: x.cv().clientHeight }; }
function aa(ya, za) {
var Aa = z.performance.now();
if (M && Aa < M.ate && M.d.x * ya.x + M.d.y * ya.y + M.d.z * ya.z > 0.97) {
if (M.m == null) return null;
var Ba = M.m - ((za.p.x - M.p.x) * ya.x + (za.p.y - M.p.y) * ya.y + (za.p.z - M.p.z) * ya.z);
if (Ba > 0) return Ba;
}
var Ca = null; try { Ca = x.dist(ya, za); } catch (Ea) {}
var Da = z.performance.now() - Aa;
M = { ate: z.performance.now() + Math.max(120, Da * 12), d: ya, p: za.p, m: Ca };
return Ca;
}
function ba(ya) {
if (H || !B.ativo()) return false;
var za = B.passo(ya, x.pose(), { t: _(), tam: x.tam(), dist: aa });
if (za) { x.aplicar(za); if (x.sujar) x.sujar(); }
ea(); return true;
}
function ca() {
if (x.quadroDeFora) { if (x.sujar) x.sujar(); return; }
if (F || H) return; G = _();
(function ya() { F = z.requestAnimationFrame(function () { F = 0; var za = _(), Aa = za - G; G = za; if (ba(Aa)) ya(); else ea(); }); })();
}
var da = "";
function ea() {
if (!L) return;
var ya = B.estado(), za = "", Aa;
if (f && ya.mexeu && ya.acao) {
Aa = x.tela.getBoundingClientRect();
var Ba = Math.round(ya.zero[0] - Aa.left), Ca = Math.round(ya.zero[1] - Aa.top), Da = Math.round(ya.mao[0] - Aa.left), Ea = Math.round(ya.mao[1] - Aa.top), Fa = ya.modo === "andar" || ya.modo === "subir";
var Ga = ya.rodando && ya.pivo && x.projetar ? x.projetar(ya.pivo) : null;
za = (Ga ? '<svg><circle cx="' + Math.round(Ga[0] - Aa.left) + '" cy="' + Math.round(Ga[1] - Aa.top) + '" r="11" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/><circle cx="' + Math.round(Ga[0] - Aa.left) + '" cy="' + Math.round(Ga[1] - Aa.top) + '" r="11" fill="none" stroke="#2d6a9c" stroke-width="2.5"/><circle cx="' + Math.round(Ga[0] - Aa.left) + '" cy="' + Math.round(Ga[1] - Aa.top) + '" r="3.5" fill="#2d6a9c" stroke="#fff" stroke-width="1.5"/></svg>' : "") + (Fa ? '<svg><g stroke-linecap="round" fill="none"><path d="M' + Ba + " " + Ca + "L" + Da + " " + Ea + '" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M' + Ba + " " + Ca + "L" + Da + " " + Ea + '" stroke="#2d6a9c" stroke-width="2.5"/></g><circle cx="' + Ba + '" cy="' + Ca + '" r="7" fill="#fff" stroke="#2d6a9c" stroke-width="2.5"/></svg>' : "") +
'<div class="nm-rot" style="left:' + Math.max(4, Math.min(Da + 18, Aa.width - 220)) + "px;top:" + Math.max(4, Math.min(Ea + 16, Aa.height - 40)) + 'px">' + i[ya.acao] + (ya.lento ? " · câmera lenta" : (ya.acao === "girar" || ya.acao === "olhar" ? "" : " · " + l(ya.marcha))) + "</div>";
}
if (za !== da) { L.innerHTML = za; da = za; }
if (J) { var Ha = J.querySelector("b"), Ia = ya.lento ? "Lenta" : l(ya.marcha); if (Ha.textContent !== Ia) Ha.textContent = Ia; }
}
function fa(ya, za) { try { return za() || ""; } catch (Aa) { if (z.console) z.console.warn("BimMouseNavUI " + ya, Aa); return ""; } }
function ga() {
if (!Q) return;
var ya = Q.raio(), za = z.performance.now(), Aa = !!ya;
Z.forEach(function (Ca) { if (!Ca.disc && R[Ca.id] && !Q.ligado(Ca.id)) { R[Ca.id] = false; fa(Ca.id, function () { return x.mostrar[Ca.id](false, U); }); T[Ca.id] = ""; } });
if (ya !== (R.raio || null) || ya) { R.raio = ya; T.raio = fa("raio-X", function () { return x.mostrar.raio(ya ? c.porId(ya) : null); }); if (!ya) T.raio = ""; }
Z.forEach(function (Ca) {
if (Ca.disc || !Q.ligado(Ca.id)) return; if (Ca.segue) Aa = true;
if (R[Ca.id] && !Ca.segue) return;
R[Ca.id] = true; T[Ca.id] = fa(Ca.id, function () { return x.mostrar[Ca.id](true, U); });
});
if (Aa && !S && !H) { var Ba = z.performance.now() - za; S = z.setTimeout(function () { S = 0; if (Q.raio() || Z.some(function (Ca) { return Ca.segue && Q.ligado(Ca.id); })) ga(); }, Math.max(d, Ba * 6)); }
if (!Aa && S) { z.clearTimeout(S); S = 0; }
ja();
if (N) Z.forEach(function (Ca) { var Da = N.querySelector('[data-nm-t="' + Ca.id + '"]'), Ea = Q.ligado(Ca.id) ? "true" : "false"; if (Da.getAttribute("aria-pressed") !== Ea) Da.setAttribute("aria-pressed", Ea); });
}
var ha = "", ia = "";
function ja() {
var ya = [], za = "", Aa = null, Ba = Q.daRoda();
["telhado", "raio", "obra", "isolar", "corte", "sol", "acab", "ficha"].forEach(function (Ca) { var Da = T[Ca]; if (!Da) return; if (Da.linhas) { Aa = Da; return; } ya.push(Da.texto || Da); if (Da.amostras) za = '<div class="nm-amostras">' + Da.amostras.map(function (Ea) { return "<i" + (Ea.atual ? " data-atual" : "") + (Ea.cor ? ' style="background:' + n(Ea.cor) + '"' : " data-volta") + "></i>"; }).join("") + "</div>"; });
if (Ba && ya.length && !Ba._girou) ya.push("gire a roda para " + Ba.roda);
za = n(ya.join(" · ")) + za;
if (O) { if (za !== ha) { O.innerHTML = za; ha = za; } }
if (!Aa || !O) { if (P) { P.parentNode && P.parentNode.removeChild(P); P = null; ia = ""; } return; }
if (!P) { P = y.createElement("div"); P.className = "nm-ficha"; P.setAttribute("data-nm", "ficha"); x.tela.appendChild(P); }
za = "<b>" + n(Aa.titulo) + "</b><small>" + n(Aa.sub) + "</small><dl>" + Aa.linhas.map(function (Ca) { return "<dt>" + n(Ca[0]) + "</dt><dd" + (Ca[2] ? " data-pend" : "") + ">" + n(Ca[1]) + "</dd>"; }).join("") + "</dl>";
if (za !== ia) { P.innerHTML = za; ia = za; } ka();
}
function ka() {
if (!P) return; var ya = x.tela.getBoundingClientRect(), za = P.offsetWidth, Aa = P.offsetHeight, Ba = U.x - ya.left + 22, Ca = U.y - ya.top + 18;
if (Ba + za > ya.width - 8) Ba = U.x - ya.left - za - 22; if (Ca + Aa > ya.height - 8) Ca = Math.max(8, ya.height - Aa - 8);
P.style.transform = "translate(" + Math.round(Math.max(8, Ba)) + "px," + Math.round(Ca) + "px)";
}
function la(ya) {
W += ya; if (X || H) return;
X = z.setTimeout(function () {
X = 0; var za = Q.daRoda(), Aa = W; W = 0; if (!za || !Aa || H) return;
var Ba = z.performance.now(); za._girou = true; T[za.id] = fa(za.id, function () { return x.mostrar.roda(za.id, Aa, U); }); Y = z.performance.now() - Ba; ja();
}, Math.min(250, Y));
}
C.comando = function (ya, za, Aa) { if (!Q || x.barra === false) return; var Ba = Aa > 0 ? Aa / 1000 : _(); if (za) Q.desce(ya.id, Ba); else Q.sobe(ya.id, Ba); ga(); };
function ma(ya) {
if (K) { K.parentNode && K.parentNode.removeChild(K); K = null; }
if (ya) {
K = y.createElement("div"); K.className = "nm-ajuda"; K.setAttribute("data-nm", "ajuda");
K.innerHTML = '<header><span>Comandos do mouse</span><button type="button">Entendi</button></header><div class="nm-grade">' + p(!!Q, Z) + "</div>";
K.querySelector("button").onclick = function () { k({ viu: true }); ma(false); };
x.tela.appendChild(K);
}
if (J) J.querySelector('[data-nm="ajudar"]').setAttribute("aria-pressed", ya ? "true" : "false");
}
C._mudou = function () {
B.parar(); D = null; ea();
if (Q && !f) { Q.limpar(); ga(); }
[N, O, P].forEach(function (ya) { if (ya && ya.parentNode) ya.parentNode.removeChild(ya); }); N = O = P = null; ha = ia = "";
if (Q && f !== C._foi) { C._foi = f; if (x.mostrar.modo) fa("modo", function () { x.mostrar.modo(f); }); }
if (!f) { ma(false); if (J) { J.parentNode && J.parentNode.removeChild(J); J = null; } if (L) { L.parentNode && L.parentNode.removeChild(L); L = null; da = ""; } return; }
L = y.createElement("div"); L.className = "nm-marca"; x.tela.appendChild(L);
if (x.barra === false) return;
J = y.createElement("div"); J.className = "nm-barra"; J.setAttribute("data-nm", "barra");
J.innerHTML = '<span>Só com o mouse</span><button type="button" data-nm="menos" aria-label="Diminuir a velocidade">−</button><b title="Velocidade: gire a roda com um botão segurado"></b><button type="button" data-nm="mais" aria-label="Aumentar a velocidade">+</button>' +
'<button type="button" data-nm="auto" title="Freia sozinho ao chegar perto de uma parede ou peça">Freio ao chegar</button><button type="button" data-nm="ajudar">Comandos</button><button type="button" data-nm="sair">Sair (N)</button>';
J.onclick = function (ya) {
var za = ya.target.getAttribute && ya.target.getAttribute("data-nm"); if (!za) return;
if (za === "mais" || za === "menos") { B.roda(za === "mais" ? 1 : -1); k({ marcha: B.cfg.marcha }); ea(); }
else if (za === "auto") { B.cfg.auto = !B.cfg.auto; k({ auto: B.cfg.auto }); ya.target.setAttribute("aria-pressed", B.cfg.auto ? "true" : "false"); }
else if (za === "ajudar") ma(!K);
else if (za === "sair") s(false);
if (ya.target.blur) ya.target.blur();
};
J.querySelector('[data-nm="auto"]').setAttribute("aria-pressed", B.cfg.auto ? "true" : "false");
x.tela.appendChild(J); ea();
if (Q) {
O = y.createElement("div"); O.className = "nm-faixa"; O.setAttribute("data-nm", "faixa"); O.setAttribute("role", "status"); x.tela.appendChild(O);
N = y.createElement("div"); N.className = "nm-cmd"; N.setAttribute("data-nm", "comandos");
N.innerHTML = Z.map(function (ya) { return '<button type="button" aria-pressed="false" data-nm-t="' + ya.id + '" title="' + n(ya.faz + ". Segure " + ya.tecla + (ya.roda ? " e gire a roda" : "") + ", ou clique aqui para deixar ligado") + '"><kbd>' + ya.tecla + "</kbd>" + n(ya.rotulo) + "</button>"; }).join("");
N.onclick = function (ya) { var za = ya.target.closest && ya.target.closest("[data-nm-t]"); if (!za) return; Q.alternar(za.getAttribute("data-nm-t"), _()); ga(); if (za.blur) za.blur(); };
x.tela.appendChild(N);
}
if (!j().viu && x.ajuda !== false) ma(true); else ma(false);
};
function na(ya) { ya.preventDefault(); ya.stopImmediatePropagation(); }
function oa(ya) { var za = x.cv(); return ya.target === za; }
function pa(ya) {
if (Q && f && D == null && ya.button === 1 && ya.pointerType === "mouse" && oa(ya) && Q.daRoda() && Q.daRoda().id === "acab" && x.mostrar.familia) { na(ya); qa(ya); Q.daRoda()._girou = true; T.acab = fa("familia", function () { return x.mostrar.familia("acab", U); }); ja(); return; }
if (ya._nmDevolvido || H || !f || D != null || ya.pointerType !== "mouse" || (ya.button !== 0 && ya.button !== 2) || ya.ctrlKey || ya.altKey || ya.metaKey || !oa(ya) || (x.vale && !x.vale(ya))) return;
na(ya); D = ya.pointerId; E = ya; M = null;
try { var za = y.activeElement; if (za && za !== y.body && za.blur) za.blur(); } catch (Ca) {}
try { x.cv().setPointerCapture(ya.pointerId); } catch (Ca) {}
if (x.antes) x.antes();
var Aa = null, Ba = null; try { Aa = x.ponto(ya.clientX, ya.clientY, true); } catch (Ca) {} try { Ba = x.predio(); } catch (Ca) {}
B.apertar($(ya), { peca: Aa, predio: Ba }); ca();
}
function qa(ya) { U.x = ya.clientX; U.y = ya.clientY; U.sobre = oa(ya); }
function ra(ya) {
if (Q && f && ya.pointerType === "mouse") { qa(ya); ka(); }
if (D == null || ya.pointerId !== D) return;
if (!ya.buttons) { sa(ya); return; }
na(ya);
var za = ya.getCoalescedEvents ? ya.getCoalescedEvents() : [], Aa, Ba = _(), Ca = $(ya);
for (Aa = 0; Aa < za.length - 1; Aa++) B.mover({ x: za[Aa].clientX, y: za[Aa].clientY, botoes: ya.buttons, shift: ya.shiftKey, t: Ba, altura: Ca.altura });
B.mover(Ca); ca();
}
function sa(ya) {
if (D == null || ya.pointerId !== D) return;
na(ya); var za = B.soltar(), Aa = E; D = null; E = null;
try { x.cv().releasePointerCapture(ya.pointerId); } catch (Ba) {}
if (!za.clique) I = z.performance.now() + 400;
ea(); ca();
if (za.clique && ya.type === "pointerup" && Aa.button === 0) ta(Aa, ya);
}
function ta(ya, za) {
[["pointerdown", ya, 1], ["pointerup", za, 0]].forEach(function (Aa) {
var Ba = Aa[1], Ca = new z.PointerEvent(Aa[0], { bubbles: true, cancelable: true, composed: true, view: z, pointerId: Ba.pointerId, pointerType: "mouse", isPrimary: true, button: 0, buttons: Aa[2],
clientX: ya.clientX, clientY: ya.clientY, screenX: ya.screenX, screenY: ya.screenY, ctrlKey: ya.ctrlKey, shiftKey: ya.shiftKey, altKey: ya.altKey, metaKey: ya.metaKey, detail: Ba.detail });
Ca._nmDevolvido = true; x.cv().dispatchEvent(Ca);
});
}
function ua(ya) {
if (D == null) {
if (!Q || !f || !oa(ya) || ya.ctrlKey || !Q.daRoda() || !x.mostrar.roda) return;
na(ya); qa(ya); var za = c.dente(V, ya.deltaY, ya.deltaMode); if (za) la(za); return;
}
na(ya); if (!ya.deltaY) return;
B.roda(ya.deltaY < 0 ? 1 : -1); k({ marcha: B.cfg.marcha }); ea();
}
function va(ya) { if (f && (D != null || z.performance.now() < I) && x.tela.contains(ya.target)) na(ya); }
function wa(ya) {
if (!f || !oa(ya) || (x.vale && !x.vale(ya))) return;
var za = null; try { za = x.ponto(ya.clientX, ya.clientY); } catch (Aa) {}
if (!za) return;
na(ya); if (x.antes) x.antes(); B.irAte(x.pose(), za); ca();
}
function xa() { if (Q) { Q.largar(); ga(); } if (D != null) { B.parar(); D = null; E = null; ea(); } }
x.tela.addEventListener("pointerdown", pa, true);
z.addEventListener("pointermove", ra, true); z.addEventListener("pointerup", sa, true); z.addEventListener("pointercancel", sa, true);
x.tela.addEventListener("wheel", ua, { capture: true, passive: false });
z.addEventListener("contextmenu", va, true); x.tela.addEventListener("dblclick", wa, true); z.addEventListener("blur", xa);
C.nav = B; C.tick = ba; C.acordar = ca; C.ocupado = function () { return B.ativo(); };
C.dispor = function () {
H = true; if (Q) { Q.limpar(); try { ga(); } catch (za) {} } xa(); if (F) z.cancelAnimationFrame(F);
x.tela.removeEventListener("pointerdown", pa, true);
z.removeEventListener("pointermove", ra, true); z.removeEventListener("pointerup", sa, true); z.removeEventListener("pointercancel", sa, true);
x.tela.removeEventListener("wheel", ua, { capture: true }); z.removeEventListener("contextmenu", va, true); x.tela.removeEventListener("dblclick", wa, true); z.removeEventListener("blur", xa);
if (X) z.clearTimeout(X); [J, K, L, N, O, P].forEach(function (za) { if (za && za.parentNode) za.parentNode.removeChild(za); }); J = K = L = N = O = P = null;
if (Q && x.mostrar.modo) fa("modo", function () { x.mostrar.modo(false); });
var ya = g.indexOf(C); if (ya >= 0) g.splice(ya, 1);
};
C.mudarTela = function (ya) {
if (!ya || ya === x.tela) return;
xa(); var za = x.tela;
za.removeEventListener("pointerdown", pa, true); za.removeEventListener("wheel", ua, { capture: true }); za.removeEventListener("dblclick", wa, true);
x.tela = ya;
ya.addEventListener("pointerdown", pa, true); ya.addEventListener("wheel", ua, { capture: true, passive: false }); ya.addEventListener("dblclick", wa, true);
[L, J, N, O, P, K].forEach(function (Aa) { if (Aa) ya.appendChild(Aa); });
};
g.push(C); if (f) C._mudou();
return C;
}
function u(x, y, z) {
var A = x.document.activeElement;
return !([A, y.target].some(function (B) { return B && (/^(INPUT|TEXTAREA|SELECT)$/.test(B.tagName || "") || B.isContentEditable); }) || x.document.getElementById("modal-bg") || !z());
}
function v(x, y) {
var z = 0;
function A(C) {
if (C.ctrlKey || C.altKey || C.metaKey) return;
var D = f && c && !C.shiftKey ? c.daTecla(C.key) : null;
if (D && u(x, C, y)) { C.preventDefault(); C.stopImmediatePropagation(); z = 0; if (!C.repeat) g.slice().forEach(function (H) { H.comando(D, true, C.timeStamp); }); return; }
if (C.shiftKey || C.repeat) return;
var E = String(C.key || "").toLowerCase(), F = Date.now(), G = F - z < 1200; if (/^[a-z]$/.test(E)) z = F;
if (E !== "n" || G || !u(x, C, y)) return;
C.preventDefault(); z = 0; s();
}
function B(C) { var D = f && c ? c.daTecla(C.key) : null; if (D) g.slice().forEach(function (E) { E.comando(D, false, C.timeStamp); }); }
x.addEventListener("keydown", A, true); x.addEventListener("keyup", B, true);
return function () { x.removeEventListener("keydown", A, true); x.removeEventListener("keyup", B, true); };
}
var w = { instalar: t, ligar: s, ligado: function () { return f; }, aoMudar: function (x) { h.push(x); return function () { var y = h.indexOf(x); if (y >= 0) h.splice(y, 1); }; }, tecla: v,
tomou: function (x) { return !!(f && c && !x.shiftKey && !x.ctrlKey && !x.altKey && !x.metaKey && c.daTecla(x.key)); }, icone: m, ajudaHtml: p, ROTULO: i };
a.BimMouseNavUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
