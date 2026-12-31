/*RA:c6ebddf31eb3acd029ba6ac4f0e660cc:de6575830b39bada62bf3baaeaf1eb29*/
(function (a) {
"use strict";
var b = function () { return a.BimApresentacao || null; };
var c = function () { return a.BimP10UI || null; };
function d(E) { return Array.isArray(E) ? E : []; }
function e(E) { return String(E == null ? "" : E).replace(/[&<>"]/g, function (F) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[F]; }); }
function f(E, F) { try { if (a.UI && a.UI.toast) a.UI.toast(E, F || "info", 7000); } catch (G) {} }
function g(E) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(E); } catch (F) {} }
function h(E, F, G) { return E < F ? F : (E > G ? G : E); }
function i(E, F, G) { return E + (F - E) * G; }
function j(E) { E = h(E, 0, 1); return E * E * (3 - 2 * E); }
function k(E) { E = h(E, 0, 1); var F = 1 - E; return 1 - F * F * F; }
function l(E) { E = h(E, 0, 1); return E * E * E; }
function m(E) { E = h(E, 0, 1); var F = 1.70158, G = F + 1, H = E - 1; return 1 + G * H * H * H + F * H * H; }
function n() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (E) { return false; } }
function o(E) { var F = Number(E); return isFinite(F) ? F.toFixed(1).replace(".", ",") : "—"; }
function p(E) { return String(Math.round(Number(E) || 0)); }
function q() { try { return a.BIM && a.BIM.cenaApresentacao ? a.BIM.cenaApresentacao() : null; } catch (E) { return null; } }
function r() { var E = q(); return E ? E.THREE : null; }
function s(E) { if (!E) return null; for (var F = 0; F < E.modelos.length; F++) if (E.modelos[F].editor) return E.modelos[F]; return null; }
var t = {
_mo: null, _n: 0, _lista: [],
pegar: function (E) {
var F = [];
if (!E || !E.grupo) return F;
E.grupo.children.forEach(function (G) {
if (!G.isMesh || G.userData.expressID == null) return;
if (!G.userData._apSolta) { G.userData._apSolta = G.userData._solta ? 2 : 1; G.userData._solta = true; }
G.layers.enable(0);
F.push(G);
});
this._lista = F;
return F;
},
soltar: function (E) {
if (!E || !E.grupo) return;
E.grupo.children.forEach(function (F) {
if (!F.isMesh || !F.userData._apSolta) return;
if (F.userData._apSolta === 1) delete F.userData._solta;
delete F.userData._apSolta;
});
this._lista = [];
}
};
var u =
".rv-ad{display:inline-flex;align-items:center;gap:2px;margin-left:10px;padding:0 4px 0 8px;border-left:1px solid rgba(127,127,127,.35)}" +
".rv-ad[hidden]{display:none!important}" +
".rv-ad .rv-ad-rot{font-size:11px;opacity:.7;margin-right:4px;white-space:nowrap}" +
".rv-ad button{border:1px solid transparent;background:transparent;color:inherit;font:inherit;font-size:12px;padding:1px 8px;border-radius:11px;cursor:pointer;white-space:nowrap}" +
".rv-ad button:hover{background:rgba(127,127,127,.18)}" +
".rv-ad button[aria-pressed=true]{background:#1a6cb5;color:#fff;border-color:#1a6cb5}" +
".rv-ad button[data-ad=obra][aria-pressed=true]{background:#d4342a;border-color:#d4342a}" +
".rv-ad button[data-ad=depois][aria-pressed=true]{background:#2e9e5b;border-color:#2e9e5b}" +
".rv-ad button[data-ad=apresentar]{font-weight:600}";
function v() {
if (document.getElementById("bim-ad-estilo")) return;
var E = document.createElement("style"); E.id = "bim-ad-estilo"; E.textContent = u; document.head.appendChild(E);
}
var w = {
_ctl: null, _G: null,
Assumir: t,
ativo: n,
estado: function () { var E = c(); return E ? E.estado() : null; },
temFases: function () { var E = b(), F = this.estado(); return !!(E && F && E.temFases(F)); },
modo: function () { var E = c(); return E ? E.modo() : null; },
botaoBarra: function (E, F) {
var G = this, H = b(); if (!H) return null;
v();
var I = E("span", "rv-ad"); I.setAttribute("data-rv-ad", "1"); I.hidden = true;
var J = E("span", "rv-ad-rot", "Reforma"); I.appendChild(J);
H.MODOS.forEach(function (L) {
var M = E("button", null, L.id === "comparar" ? "⇔ " + L.rotulo : L.rotulo);
M.type = "button"; M.setAttribute("data-ad", L.id); M.title = L.dica; M.setAttribute("aria-label", L.rotulo + " — " + L.dica); M.setAttribute("aria-pressed", "false");
M.onclick = function () { G.definirModo(L.id); };
I.appendChild(M);
});
var K = E("button", null, "▶ Apresentar");
K.type = "button"; K.setAttribute("data-ad", "apresentar"); K.title = "Apresentação da reforma: a planta, a demolição e a construção em animação, para o cliente, dentro da própria vista (exporta vídeo)";
K.onclick = function () { G.iniciar(); };
I.appendChild(K);
this._ctl = I;
this.atualizar();
return I;
},
atualizar: function () {
var E = this._ctl; if (!E) return;
var F = false; try { F = this.temFases(); } catch (M) {}
E.hidden = !F;
var G = F ? this.modo() : null, H = b(), I = this.estado(), J = null;
Array.prototype.forEach.call(E.querySelectorAll("[data-ad]"), function (M) { var N = M.getAttribute("data-ad"); if (N !== "apresentar") M.setAttribute("aria-pressed", N === G ? "true" : "false"); });
if (F && H) {
try { var K = null; try { K = c().vista().escolha || null; } catch (M) {} J = H.resumo(I, c().deps(), K); } catch (M) { J = null; }
var L = E.querySelector('[data-ad="obra"]');
if (L && J) L.title = "Obra: " + J.demolir.n + " peça(s) a demolir (" + o(J.demolir.area) + " m²) em vermelho · " + J.novas.n + " nova(s) (" + o(J.novas.area) + " m²) destacadas · " + J.existentes.n + " que ficam em meio-tom. (Alt+2)";
}
},
aoRebuild: function () {
this.atualizar();
this._sincronizarComparar();
},
aoVista: function () {
this.atualizar();
this._sincronizarComparar();
},
_sincronizarComparar: function () {
if (C.ativa || this.modo() !== "comparar" || !this.temFases()) return;
var E = c(); if (!E) return;
E.definirModo("depois");
this.comparar();
},
comparar: function () {
if (C.ativa) return null;
if (!this.temFases()) { f(b() ? b().MENSAGEM_SEM_FASES : "Sem fases.", "aviso"); return null; }
try { var E = this._G || a.Gestao, F = E && E._bimVxEst ? E._bimVxEst().ativa : "3d"; if (F && F !== "3d" && E._bimVxAtivar) E._bimVxAtivar("3d"); } catch (H) {}
var G = C.iniciar({ comparar: true });
if (G && G.ok) g("Antes × Depois: arraste a alça ⇔ para comparar (à esquerda o ANTES, à direita o DEPOIS) e gire a vista com o mouse. Esc sai.");
return G;
},
definirModo: function (E) {
var F = c();
if (!F) return null;
if (C.ativa) return null;
if (!this.temFases()) { f(b() ? b().MENSAGEM_SEM_FASES : "Sem fases.", "aviso"); return null; }
if (E === "comparar") return this.comparar();
var G = F.definirModo(E);
this.aoVista();
return G;
},
instalar: function () {
if (this._tecla) return;
var E = this, F = { "1": "antes", "2": "obra", "3": "depois", "4": "comparar" };
this._tecla = function (G) {
if (!G.altKey || G.ctrlKey || G.metaKey) return;
var H = G.key, I = F[H];
if (!I) return;
var J = G.target, K = J && J.tagName ? String(J.tagName).toLowerCase() : "";
if (K === "input" || K === "textarea" || K === "select" || (J && J.isContentEditable)) return;
if (!E.temFases() || !document.querySelector(".bim-revit")) return;
G.preventDefault();
E.definirModo(I);
};
a.addEventListener("keydown", this._tecla, true);
},
registrar: function (E, F) {
this._G = F || this._G;
var G = a.BimRibbon, H = this;
if (!G || !E || !n() || !b()) return false;
G.acrescentar("vista", "Vista", "Apresentação", [
{ id: "apresentar-reforma", rotulo: "Apresentação\nda reforma", icone: "apresentar", grande: true, dica: "Apresentação da reforma para o cliente: a planta baixa do existente no chão, as paredes subindo, o que sai (demolição) e o que entra (construção) em animação, os acabamentos, a cortina antes × depois e o comparar arrastando a linha — dentro da própria vista, com legendas e contadores de m². Exporta vídeo 1920×1080. Precisa de um modelo com fases (Existente / Construção nova)." }
]);
E["apresentar-reforma"] = function () { H.iniciar(); return true; };
this.instalar();
return true;
},
menuNo: function () {
var E = this;
if (!n() || !b()) return undefined;
return [
{ id: "ap-iniciar", rotulo: "Apresentação da reforma…", fn: function () { E.iniciar(); } },
{ id: "ap-antes", rotulo: "Ver o Antes (Alt+1)", fn: function () { E.definirModo("antes"); } },
{ id: "ap-obra", rotulo: "Ver a Obra: o que sai e o que entra (Alt+2)", fn: function () { E.definirModo("obra"); } },
{ id: "ap-depois", rotulo: "Ver o Depois (Alt+3)", fn: function () { E.definirModo("depois"); } },
{ id: "ap-comparar", rotulo: "Comparar antes × depois (Alt+4)", fn: function () { E.definirModo("comparar"); } }
];
},
iniciar: function (E) { return C.iniciar(E); },
parar: function () { return C.parar(); },
apresentacao: function () { return C; }
};
var x = { planta: "#2d7ff9", existente: "#8aa0b8", demolicao: "#ff3b30", construcao: "#2fbf71", acabamentos: "#ffb020", final: "#ffffff", transicao: "#8fd3ff", comparar: "#8fd3ff" };
var y = "RA · OrçaPRO";
var z =
".bim-revit[data-ap-ui]>:not(.rv-corpo),.bim-revit[data-ap-ui] .rv-corpo>:not(.rv-area):not(.rv-centro),.bim-revit[data-ap-ui] .rv-centro>:not(.rv-area),.bim-revit[data-ap-ui] .rv-area>:not(.rv-palco),.bim-revit[data-ap-ui] .rv-disc-selo{transition:opacity .35s ease}" +
".bim-revit[data-ap-ui=saindo]>:not(.rv-corpo),.bim-revit[data-ap-ui=saindo] .rv-corpo>:not(.rv-area):not(.rv-centro),.bim-revit[data-ap-ui=saindo] .rv-centro>:not(.rv-area),.bim-revit[data-ap-ui=saindo] .rv-area>:not(.rv-palco),.bim-revit[data-ap-ui=saindo] .rv-disc-selo{opacity:0}" +
".bim-revit[data-ap-ui='1']>:not(.rv-corpo),.bim-revit[data-ap-ui='1'] .rv-corpo>:not(.rv-area):not(.rv-centro),.bim-revit[data-ap-ui='1'] .rv-centro>:not(.rv-area),.bim-revit[data-ap-ui='1'] .rv-area>:not(.rv-palco),.bim-revit[data-ap-ui='1'] .rv-disc-selo{display:none!important}" +
".bim-revit[data-ap-ui='1'] .rv-corpo{padding:0}" +
".bim-revit[data-ap-ui=voltando]>:not(.rv-corpo),.bim-revit[data-ap-ui=voltando] .rv-corpo>:not(.rv-area):not(.rv-centro),.bim-revit[data-ap-ui=voltando] .rv-centro>:not(.rv-area),.bim-revit[data-ap-ui=voltando] .rv-area>:not(.rv-palco),.bim-revit[data-ap-ui=voltando] .rv-disc-selo{animation:apVolta .45s ease both}" +
"@keyframes apVolta{from{opacity:0}to{opacity:1}}" +
"[data-ap-oculto]{opacity:0!important;pointer-events:none!important;transition:opacity .3s ease}" +
".ap-vista{position:absolute;left:0;top:0;right:0;bottom:0;z-index:40;overflow:hidden;color:#fff;font-family:inherit;user-select:none;pointer-events:none;--ap-cor:#8fd3ff}" +
".ap-vista>*{transition:opacity .6s ease,transform .6s ease}" +
".ap-vista[data-entrando='1']>*:not(.ap-capa){opacity:0}" +
".ap-capa{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:auto;cursor:default;touch-action:none}" +
".ap-vista[data-livre='1'] .ap-capa{cursor:grab}.ap-vista[data-livre='1'] .ap-capa:active{cursor:grabbing}" +
".ap-vinheta{position:absolute;left:0;top:0;right:0;bottom:0;background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 58%,rgba(6,12,24,.30) 100%)}" +
".ap-sombra{position:absolute;left:0;right:0;bottom:0;height:190px;background:linear-gradient(0deg,rgba(6,12,24,.42),rgba(6,12,24,0))}" +
".ap-obra{position:absolute;left:26px;top:18px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;opacity:.88;text-shadow:0 1px 4px rgba(0,0,0,.55);max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".ap-marca{position:absolute;right:22px;top:18px;font-size:11px;font-weight:600;letter-spacing:.14em;opacity:.72;text-shadow:0 1px 4px rgba(0,0,0,.55)}" +
".ap-terco{position:absolute;left:26px;bottom:78px;max-width:min(520px,58%);padding:12px 18px 13px 18px;background:rgba(12,20,34,.7);border-radius:10px;border-left:3px solid var(--ap-cor);box-shadow:0 6px 24px rgba(0,0,0,.18)}" +
".ap-terco.ap-troca{opacity:0;transform:translateY(10px)}" +
".ap-terco .ap-cap{font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;opacity:.7}" +
".ap-terco .ap-tit{font-size:21px;font-weight:600;line-height:1.2;margin-top:3px}" +
".ap-terco .ap-leg{font-size:13px;line-height:1.45;opacity:.86;margin-top:4px}" +
".ap-cont{position:absolute;right:24px;bottom:78px;display:flex;gap:8px;align-items:flex-end}" +
".ap-pill{background:rgba(12,20,34,.7);border-radius:10px;padding:8px 13px 9px;text-align:right;min-width:104px;border-top:2px solid var(--ap-pc,#fff)}" +
".ap-pill[hidden]{display:none}" +
".ap-pill b{display:block;font-size:19px;font-weight:600;font-variant-numeric:tabular-nums;line-height:1.15}" +
".ap-pill span{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;opacity:.74;margin-top:2px;white-space:nowrap}" +
".ap-barra{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;padding:5px 8px;background:rgba(12,20,34,.78);border-radius:999px;pointer-events:auto;font-size:12.5px;box-shadow:0 6px 22px rgba(0,0,0,.22);max-width:calc(100% - 32px)}" +
".ap-vista[data-oculta-barra='1'] .ap-barra{opacity:0;transform:translate(-50%,10px)}" +
".ap-barra button{min-width:32px;height:32px;border-radius:16px;border:0;background:transparent;color:#fff;cursor:pointer;font:inherit;font-size:14px;padding:0 8px;white-space:nowrap}" +
".ap-barra button:hover{background:rgba(255,255,255,.14)}.ap-barra button:focus-visible{outline:2px solid #8fd3ff;outline-offset:1px}" +
".ap-barra button[data-ap=play]{background:rgba(255,255,255,.16)}" +
".ap-barra .ap-capnome{min-width:170px;padding:0 8px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".ap-barra input[type=range]{width:160px;accent-color:#8fd3ff;cursor:pointer;margin:0 4px}" +
".ap-barra .ap-tempo{min-width:78px;text-align:center;opacity:.8;font-variant-numeric:tabular-nums}" +
".ap-barra .ap-sep{width:1px;height:18px;background:rgba(255,255,255,.22);margin:0 4px}" +
".ap-alca{position:absolute;left:0;top:0;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:#fff;color:#1d2b44;box-shadow:0 2px 14px rgba(0,0,0,.35),0 0 0 5px rgba(143,211,255,.38);pointer-events:auto;cursor:ew-resize;font-weight:700;font-size:15px;line-height:40px;text-align:center;touch-action:none;display:none}" +
".ap-alca .ap-rot{position:absolute;top:50%;margin-top:-11px;height:22px;line-height:22px;font-size:10.5px;letter-spacing:.16em;padding:0 9px;border-radius:5px;background:rgba(12,20,34,.72);color:#fff;font-weight:600;white-space:nowrap}" +
".ap-alca .ap-rot-a{right:52px}.ap-alca .ap-rot-d{left:52px;background:rgba(36,128,78,.86)}" +
".ap-aviso{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);padding:12px 20px;background:rgba(12,20,34,.72);border-radius:10px;font-size:15px;display:none}" +
".ap-grav{position:absolute;left:0;top:0;right:0;bottom:0;background:#0b1220;pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}" +
".ap-grav canvas{max-width:86%;max-height:72%;border-radius:8px;box-shadow:0 8px 30px rgba(0,0,0,.4)}" +
".ap-grav .ap-grav-txt{font-size:13px;opacity:.9}.ap-grav .ap-grav-trilho{width:min(520px,80%);height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden}.ap-grav .ap-grav-trilho i{display:block;height:100%;width:0;background:#8fd3ff}" +
"@media (max-width:760px){.ap-cont{display:none}.ap-terco{left:12px;right:12px;max-width:none;bottom:70px}.ap-barra input[type=range]{width:90px}.ap-barra .ap-capnome{min-width:0;max-width:110px}.ap-obra{left:12px}.ap-marca{right:12px}}";
function A() {
if (document.getElementById("bim-ap-vista-estilo")) return;
var E = document.createElement("style"); E.id = "bim-ap-vista-estilo"; E.textContent = z; document.head.appendChild(E);
}
var B = {
raiz: null, ocultos: [], _t: null,
ligar: function (E) {
var F = a.BimShell, G = this, H = (F && F._raiz && F._raiz.isConnected) ? F._raiz : (E.host && E.host.closest ? E.host.closest(".bim-revit") : null);
var I = E.host, J = E.renderer.domElement;
this.ocultos = [];
if (I) Array.prototype.forEach.call(I.children, function (K) {
if (K === J || K.hasAttribute("data-ap-vista") || K.hasAttribute("data-ap-oculto")) return;
K.setAttribute("data-ap-oculto", "1"); G.ocultos.push(K);
});
this.raiz = H;
if (!H) return;
a.clearTimeout(this._t);
H.setAttribute("data-ap-ui", "saindo");
this._t = a.setTimeout(function () { if (G.raiz === H && H.getAttribute("data-ap-ui") === "saindo") { H.setAttribute("data-ap-ui", "1"); G._layout(E); } }, 380);
},
desligar: function (E) {
a.clearTimeout(this._t);
this.ocultos.forEach(function (G) { G.removeAttribute("data-ap-oculto"); });
this.ocultos = [];
var F = this.raiz; this.raiz = null;
if (!F) return;
F.setAttribute("data-ap-ui", "voltando");
this._layout(E);
this._t = a.setTimeout(function () { if (F.getAttribute("data-ap-ui") === "voltando") F.removeAttribute("data-ap-ui"); }, 520);
},
_layout: function (E) {
try { var F = a.BimShell; if (F && F._opts && typeof F._opts.onLayout === "function") F._opts.onLayout(); } catch (G) {}
try { if (E && E.redimensionar) E.redimensionar(); } catch (G) {}
}
};
var C = {
ativa: false, c: null, S: null,
linha: null, t: 0, tocando: false, vel: 1, ctx: null, ui: null, gravando: false,
iniciar: function (E) {
E = E || {};
var F = b(), G = c(), H = r();
if (this.ativa) return { ok: false, motivo: "A apresentação já está aberta." };
if (!F || !G || !H) { f("A apresentação da reforma precisa do modelador carregado.", "aviso"); return { ok: false, motivo: "módulos não carregados" }; }
var I = q(), J = s(I), K = G.estado();
if (!I || !J || !K) { f("Abra a obra no BIM (com o modelo) para apresentar.", "aviso"); return { ok: false, motivo: "sem modelo" }; }
var L = E.titulo || this._tituloObra();
var M = this._medirPecas(I, J);
var N = {}; Object.keys(M.porId).forEach(function (T) { var U = M.porId[T].box; N[T] = [(U.min.x + U.max.x) / 2, (U.min.z + U.max.z) / 2]; });
var O = null; try { O = (G.vista && G.vista().escolha) || null; } catch (T) {}
var P = F.linhaDoTempo(K, { deps: G.deps(), titulo: L, posicoes: N, duracao: E.duracao, escolha: O, extras: this._extras(M, K, G, O) });
if (!P.ok) { f(P.motivo, "aviso"); g(P.motivo); return { ok: false, motivo: P.motivo }; }
this.ativa = true; this.c = I; this.mo = J; this.linha = P; this.t = 0; this.tocando = false; this.vel = 1; this.info = M; this.opcoes = E;
this.escolha = O; this.livre = null; this._posUsuario = null; this._blend = null;
this._salvar(I, J);
this._preparar(I, J, M, P);
this._quadros = this._medirQuadros(M, P);
this._montarUi();
B.ligar(I);
this._iniciarBlend(2.2);
var Q = this;
this._pronto = false;
var R = null;
try { if (E.estilo !== false && a.BIM && a.BIM.estiloVisual) R = a.BIM.estiloVisual("realista", { naoGravar: true }); } catch (T) { R = null; }
this._mostrarAviso("Preparando a apresentação…");
var S = function () {
if (!Q.ativa) return;
Q._pronto = true; Q._mostrarAviso(null);
Q._iniciarBlend(2.2);
Q._registrarTick();
var T = Q._pontoInicial(E, P);
Q.t = T.t; Q.tocando = T.tocando;
Q._ultimo = 0;
Q._pintarUi();
};
if (R && R.then) R.then(function () { a.setTimeout(S, 200); }, function () { S(); }); else S();
return { ok: true, linha: P };
},
_pontoInicial: function (E, F) {
E = E || {};
if (E.comparar) return { t: F.total, tocando: false };
return { t: E.inicio != null ? h(+E.inicio, 0, F.total) : 0, tocando: E.tocar !== false };
},
_tituloObra: function () {
var E = a.Gestao, F = "";
try { var G = E && E._bimSel; var H = G && a.Store && a.Auth ? a.Store.obter(a.Auth.empresaId(), "obras", G) : null; F = H && H.nome ? H.nome : ""; } catch (I) {}
return F || "Reforma";
},
_extras: function (E, F, G, H) {
var I = a.BimFases, J = a.BimOpcoes, K = {}, L = [];
try { I.pecas(F, G.deps()).forEach(function (M) { K[M.id] = 1; }); } catch (M) {}
try {
if (J && F && F.opcoes) ["caixas", "coberturas", "familias", "volumes", "forros"].forEach(function (M) {
d(F[M]).forEach(function (N) { if (N && N.id != null && !J.visivel(N, F, H || null)) K[String(N.id)] = 1; });
});
} catch (M) {}
Object.keys(E.porId).forEach(function (M) {
if (K[M] || /divisa/i.test(M)) return;
var N = String(E.porId[M].meshes[0].userData.tipo || ""), O = "movel";
if (/^IFCPIPE|^IFCDUCT|^IFCFLOW/.test(N)) O = "cobertura";
else if (/^IFCWALL|^IFCCOLUMN/.test(N)) O = "vertical";
else if (/^IFCSLAB|^IFCBEAM|^IFCMEMBER/.test(N)) O = "horizontal";
else if (/^IFCROOF/.test(N)) O = "cobertura";
L.push({ id: M, grupo: O });
});
return L;
},
_medirPecas: function (E, F) {
var G = r(), H = {}, I = new G.Box3();
E.modelRoot.updateMatrixWorld(true);
F.grupo.children.forEach(function (J) {
if (!J.isMesh || J.userData.expressID == null) return;
var K = String(J.userData.expressID), L = new G.Box3().setFromObject(J);
if (L.isEmpty()) return;
var M = H[K] || (H[K] = { box: new G.Box3(), meshes: [] });
M.box.union(L); M.meshes.push(J);
});
Object.keys(H).forEach(function (J) { I.union(H[J].box); });
return { porId: H, tudo: I };
},
_salvar: function (E, F) {
var G = r(), H = c(), I = { meshes: [], films: [], escondidos: [], cam: null, vista: null, estilo: null, orbit: null, renderer: null, principal: null };
var J = H.vista(); I.vista = { fase: J.fase, filtro: J.filtro, modo: J.modo, realce: J.realce };
H.definirVista({ modo: "livre", fase: J.fase, filtro: J.filtro, realce: false });
F.grupo.children.forEach(function (M) {
if (!M.isMesh) return;
I.meshes.push({ m: M, visible: M.visible, matrix: M.matrix.clone(), auto: M.matrixAutoUpdate, material: M.material, layers: M.layers.mask, solta: M.userData._solta, apSolta: M.userData._apSolta, oculta: M.userData._p10oculta });
});
["p4-pinturas", "acab-pisos"].forEach(function (M) {
var N = E.scene.getObjectByName(M); if (!N) return;
N.children.forEach(function (O) { if (O.isMesh) I.films.push({ m: O, visible: O.visible, matrix: O.matrix.clone(), auto: O.matrixAutoUpdate, material: O.material }); });
});
E.scene.children.forEach(function (M) {
if (M.isSprite || /^(precisao|cotas3d|p2d|p11|p3|metal|pag-|graute|marcador|agente|pinos|icamento)/.test(M.name || "") || (M.type === "Group" && !M.name && M.userData && M.userData.marcador)) I.escondidos.push({ o: M, visible: M.visible });
});
E.scene.traverse(function (M) { if (M.isSprite && M.visible && !I.escondidos.some(function (N) { return N.o === M; })) I.escondidos.push({ o: M, visible: M.visible }); });
I.cam = { pos: E.camera.position.clone(), up: E.camera.up.clone(), quat: E.camera.quaternion.clone(), fov: E.camera.fov, near: E.camera.near, far: E.camera.far, aspect: E.camera.aspect, alvo: E.orbit ? E.orbit.target.clone() : null };
I.orbit = E.orbit ? { enabled: E.orbit.enabled } : null;
try { var K = a.BimEstilo && a.BimEstilo.estado ? a.BimEstilo.estado() : null; I.estilo = K ? K.modo : null; } catch (M) { I.estilo = null; }
I.principal = E.principalOculta();
var L = (E.canvas && E.canvas()) || E.renderer.domElement;
I.tam = { w: L.width, h: L.height, pr: E.renderer.getPixelRatio() };
I.clearColor = E.renderer.getClearColor(new G.Color()).getHex(); I.clearAlpha = E.renderer.getClearAlpha();
I.fundo = E.scene.background;
I.clipLocal = E.renderer.localClippingEnabled;
this.sv = I;
},
_preparar: function (E, F, G, H) {
var I = r(), J = c(), K = this;
var L = t.pegar(F);
E.modelRoot.updateMatrixWorld(true);
var M = { meshes: L, porId: G.porId, films: [], mat: {}, estado: {}, particulas: null, plano: null, cloneDe: {}, matLado: {} };
M.I = new I.Matrix4();
L.forEach(function (S) {
S.matrixAutoUpdate = false; S.userData._apM0 = S.matrix.clone(); S.userData._apP = S.parent ? S.parent.matrixWorld.clone() : new I.Matrix4(); S.userData._apPi = S.userData._apP.clone().invert();
});
var N = E.scene.getObjectByName("p4-pinturas"), O = E.scene.getObjectByName("acab-pisos");
E.scene.updateMatrixWorld(true);
function P(S, T, U) {
S.matrixAutoUpdate = false; S.userData._apM0 = S.matrix.clone(); S.userData._apP = S.parent ? S.parent.matrixWorld.clone() : new I.Matrix4(); S.userData._apPi = S.userData._apP.clone().invert();
M.films.push({ m: S, base: T, tipo: U, orig: S.material, ordem: 0 });
}
if (N) N.children.forEach(function (S) { if (S.isMesh) P(S, String(S.userData.p4Pintura), "pintura"); });
if (O) O.children.forEach(function (S) { if (S.isMesh) P(S, null, "piso"); });
var Q = I;
M.films.forEach(function (S) {
var T = S.base && G.porId[S.base] ? G.porId[S.base].box : new Q.Box3().setFromObject(S.m), U = T.getCenter(new Q.Vector3());
S.pos = [U.x, U.z]; S.chave = -U.z * 1000 + U.x;
});
M.films.sort(function (S, T) { return S.chave - T.chave; }).forEach(function (S, T, U) { S.ordem = U.length > 1 ? T / (U.length - 1) : 0; });
M.nova = {}; H.eventos.forEach(function (S) { if (S.tipo === "entrada" && S.etapa !== "existente") M.nova[S.id] = true; });
M.agua = {};
H.eventos.forEach(function (S) {
if (S.acao !== "piscina") return;
var T = G.porId[S.id]; if (!T) return;
T.meshes.forEach(function (U) { var V = U.userData.matOrig || U.material; if (V && V.transparent && V.opacity < 0.9) M.agua[U.uuid] = true; });
});
this._centro(G);
M.grupo = new I.Group(); M.grupo.name = "ra-apresentacao"; E.scene.add(M.grupo);
this._chao(E, M, G);
this._planta(E, M, G, H);
this._particulas(E, M, G, H);
this._prepararCortina(E, M, G);
this.sv.escondidos.forEach(function (S) { S.o.visible = false; });
var R = E.scene.children.filter(function (S) { return S.type === "GridHelper"; }); R.forEach(function (S) { K.sv.escondidos.push({ o: S, visible: S.visible }); S.visible = false; });
if (E.orbit) E.orbit.enabled = false;
E.principalOculta(true);
this.ctx = M;
},
_centro: function (E) {
var F = r(), G = E.tudo, H = G.getCenter(new F.Vector3()), I = G.getSize(new F.Vector3());
var J = Math.max(4, Math.sqrt(I.x * I.x + I.z * I.z) / 2 * 0.95 + I.y * 0.1);
this.centro = new F.Vector3(H.x, Math.max(0.6, G.min.y + I.y * 0.28), H.z);
this.raio = J;
},
_chao: function (E, F, G) {
var H = r(), I = G.tudo, J = I.getCenter(new H.Vector3()), K = I.getSize(new H.Vector3()), L = 1.5, M = 0.18;
var N = new H.MeshStandardMaterial({ color: 0xe3e6e2, roughness: 1, metalness: 0 });
var O = new H.Mesh(new H.BoxGeometry(K.x + L * 2, M, K.z + L * 2), N);
O.position.set(J.x, I.min.y - M / 2 - 0.03, J.z); O.receiveShadow = true; O.castShadow = false; O.frustumCulled = false;
F.grupo.add(O); F.chao = O;
},
_planta: function (E, F, G, H) {
var I = r();
function J(T) {
T.sort(function (Y, Z) { return Y[0] - Z[0] || Y[1] - Z[1]; });
function U(Y, Z, _) { return (Z[0] - Y[0]) * (_[1] - Y[1]) - (Z[1] - Y[1]) * (_[0] - Y[0]); }
var V = [], W, X = [];
for (W = 0; W < T.length; W++) { while (V.length >= 2 && U(V[V.length - 2], V[V.length - 1], T[W]) <= 1e-9) V.pop(); V.push(T[W]); }
for (W = T.length - 1; W >= 0; W--) { while (X.length >= 2 && U(X[X.length - 2], X[X.length - 1], T[W]) <= 1e-9) X.pop(); X.push(T[W]); }
V.pop(); X.pop(); return V.concat(X);
}
var K = new I.Vector3(), L = [];
E.modelRoot.updateMatrixWorld(true);
H.plantaIds.forEach(function (T) {
var U = G.porId[T]; if (!U) return;
var V = [], W = {};
U.meshes.forEach(function (Y) {
var Z = Y.geometry && Y.geometry.attributes && Y.geometry.attributes.position; if (!Z) return;
for (var _ = 0; _ < Z.count; _ += 1) {
K.fromBufferAttribute(Z, _).applyMatrix4(Y.userData._apM0 ? new I.Matrix4().multiplyMatrices(Y.userData._apP, Y.userData._apM0) : Y.matrixWorld);
var $ = Math.round(K.x * 200) + "|" + Math.round(K.z * 200); if (W[$]) continue; W[$] = 1;
V.push([K.x, K.z]);
}
});
if (V.length < 3) return;
var X = J(V); if (X.length < 3) return;
L.push({ id: T, hull: X });
});
var M = G.tudo, N = M.getCenter(new I.Vector3()), O = M.getSize(new I.Vector3()), P = 3;
var Q = new I.Mesh(new I.PlaneGeometry(O.x + P * 2, O.z + P * 2), new I.MeshBasicMaterial({ color: 0xf7f9fc, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
Q.rotation.x = -Math.PI / 2; Q.position.set(N.x, Math.max(0.01, M.min.y + 0.02), N.z); Q.renderOrder = 1; F.grupo.add(Q);
F.papel = Q;
var R = Q.position.y + 0.015, S = 0.07;
F.plantas = {};
L.forEach(function (T) {
var U = T.hull, V = U.length, W = [], X = [], Y;
for (Y = 0; Y < V; Y++) {
var Z = U[Y], _ = U[(Y + 1) % V], $ = _[0] - Z[0], aa = _[1] - Z[1], ba = Math.sqrt($ * $ + aa * aa) || 1, ca = -aa / ba * S / 2, da = $ / ba * S / 2;
var ea = W.length / 3;
W.push(Z[0] + ca, R, Z[1] + da, Z[0] - ca, R, Z[1] - da, _[0] + ca, R, _[1] + da, _[0] - ca, R, _[1] - da);
X.push(ea, ea + 1, ea + 2, ea + 1, ea + 3, ea + 2);
}
var fa = new I.BufferGeometry(); fa.setAttribute("position", new I.Float32BufferAttribute(W, 3)); fa.setIndex(X);
var ga = new I.MeshBasicMaterial({ color: 0x1b4f9c, transparent: true, opacity: 1, depthWrite: false, side: I.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
var ha = new I.Mesh(fa, ga); ha.renderOrder = 3; ha.frustumCulled = false;
var ia = 0, ja = 0; U.forEach(function (pa) { ia += pa[0]; ja += pa[1]; }); ia /= V; ja /= V;
var ka = [ia, R - 0.004, ja], la = [];
U.forEach(function (pa) { ka.push(pa[0], R - 0.004, pa[1]); });
for (Y = 0; Y < V; Y++) la.push(0, 1 + Y, 1 + ((Y + 1) % V));
var ma = new I.BufferGeometry(); ma.setAttribute("position", new I.Float32BufferAttribute(ka, 3)); ma.setIndex(la);
var na = new I.MeshBasicMaterial({ color: 0x24324a, transparent: true, opacity: 0, depthWrite: false, side: I.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
var oa = new I.Mesh(ma, na); oa.renderOrder = 2; oa.frustumCulled = false;
ha.visible = false; oa.visible = false;
F.grupo.add(oa); F.grupo.add(ha);
F.plantas[T.id] = { linha: ha, fill: oa, total: X.length, n: V };
});
},
_particulas: function (E, F, G, H) {
var I = r(), J = [], K = 0;
function L(S, T, U) { var V = 2166136261, W = S + "|" + T + "|" + U; for (var X = 0; X < W.length; X++) { V ^= W.charCodeAt(X); V = Math.imul(V, 16777619); } V ^= V >>> 13; V = Math.imul(V, 1274126177); V ^= V >>> 16; return (V >>> 0) / 4294967296; }
H.eventos.forEach(function (S) {
if (S.tipo !== "saida") return;
var T = G.porId[S.id]; if (!T) return;
var U = T.box, V = U.getSize(new I.Vector3()), W = h(Math.round(6 + Math.sqrt(Math.max(0, V.x * V.z + V.x * V.y + V.y * V.z)) * 3), 8, 34);
for (var X = 0; X < W; X++) {
J.push({ ev: S, x0: i(U.min.x, U.max.x, L(S.id, X, 1)), y0: i(U.min.y, U.max.y, L(S.id, X, 2) * 0.6), z0: i(U.min.z, U.max.z, L(S.id, X, 3)),
vx: (L(S.id, X, 4) - 0.5) * 1.6, vy: 0.5 + L(S.id, X, 5) * 1.6, vz: (L(S.id, X, 6) - 0.5) * 1.6, ts: S.t0 + S.dur * (0.3 + 0.6 * L(S.id, X, 7)), vida: 1.1 + L(S.id, X, 8) * 1.1, tam: 0.35 + L(S.id, X, 9) * 0.5 });
}
});
K = J.length;
if (!K) { F.particulas = null; return; }
var M = new Float32Array(K * 3), N = new Float32Array(K), O = new Float32Array(K);
var P = new I.BufferGeometry(); P.setAttribute("position", new I.BufferAttribute(M, 3)); P.setAttribute("aAlfa", new I.BufferAttribute(N, 1)); P.setAttribute("aTam", new I.BufferAttribute(O, 1));
var Q = new I.ShaderMaterial({
transparent: true, depthWrite: false,
uniforms: { uEscala: { value: 600 }, uCor: { value: new I.Color(0xb9a78d) } },
vertexShader: "attribute float aAlfa; attribute float aTam; varying float vA; uniform float uEscala; void main(){ vA = aAlfa; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aTam * uEscala / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }",
fragmentShader: "varying float vA; uniform vec3 uCor; void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; float a = smoothstep(1.0, 0.2, r) * vA; if (a < 0.01) discard; gl_FragColor = vec4(uCor, a); }"
});
var R = new I.Points(P, Q); R.frustumCulled = false; R.renderOrder = 6; F.grupo.add(R);
F.particulas = { dados: J, pos: M, alfa: N, tam: O, geo: P, mat: Q, pontos: R };
},
_atualizarParticulas: function (E) {
var F = this.ctx && this.ctx.particulas; if (!F) return;
var G = F.dados, H, I = 4.2, J = 0;
for (H = 0; H < G.length; H++) {
var K = G[H], L = E - K.ts;
if (L < 0 || L > K.vida) { F.alfa[H] = 0; F.pos[H * 3] = 0; F.pos[H * 3 + 1] = -100; F.pos[H * 3 + 2] = 0; continue; }
var M = L / K.vida;
F.pos[H * 3] = K.x0 + K.vx * L; F.pos[H * 3 + 1] = Math.max(0.02, K.y0 + K.vy * L - 0.5 * I * L * L * 0.4); F.pos[H * 3 + 2] = K.z0 + K.vz * L;
F.alfa[H] = 0.55 * (1 - M) * Math.min(1, L * 5); F.tam[H] = K.tam * (0.6 + 1.4 * M); J++;
}
F.geo.attributes.position.needsUpdate = true; F.geo.attributes.aAlfa.needsUpdate = true; F.geo.attributes.aTam.needsUpdate = true;
F.pontos.visible = J > 0;
},
_clone: function (E) {
var F = this.ctx, G = F.mat[E.uuid];
if (G) return G;
var H = E.userData._apMat || this._base(E), I = H.clone();
G = F.mat[E.uuid] = { orig: H, cl: I, cor: H.color ? H.color.clone() : null, emi: H.emissive ? H.emissive.clone() : null, emiI: H.emissiveIntensity, op: H.opacity, tr: H.transparent, dw: H.depthWrite };
F.cloneDe[I.uuid] = H;
E.userData._apMat = H;
return G;
},
_base: function (E) { var F = E.material, G = this.ctx; return G && F && G.cloneDe[F.uuid] ? G.cloneDe[F.uuid] : F; },
_pintar: function (E, F, G, H, I, J) {
var K = r(), L = this._clone(E), M = L.cl;
if (M !== E.material) E.material = M;
if (M.color && L.cor) { M.color.copy(L.cor); if (F && G > 0) M.color.lerp(F, G); }
if (M.emissive && L.emi) { if (H && I > 0) { M.emissive.copy(H); M.emissiveIntensity = I; } else { M.emissive.copy(L.emi); M.emissiveIntensity = L.emiI; } }
var N = L.op * J;
M.opacity = N; M.transparent = J < 0.999 || L.tr; M.depthWrite = J < 0.999 ? false : L.dw;
},
_devolver: function (E) {
var F = this.ctx.mat[E.uuid], G = F ? F.orig : this._base(E);
if (G && E.material !== G) E.material = G;
},
_matriz: function (E, F) {
var G = E.matrix; G.copy(E.userData._apPi).multiply(F).multiply(E.userData._apP).multiply(E.userData._apM0);
E.matrixWorldNeedsUpdate = true;
},
_restaurarMatriz: function (E) { E.matrix.copy(E.userData._apM0); E.matrixWorldNeedsUpdate = true; },
_anim: function (E, F, G, H) {
var I = r(), J = this._D || (this._D = new I.Matrix4()), K = this._T || (this._T = new I.Matrix4()), L = this._Sx || (this._Sx = new I.Matrix4());
var M = E.p, N = E.acao, O = Math.max(0.05, F.max.y - F.min.y), P = { D: null, tom: null, mist: 0, emiCor: null, emiI: 0, op: 1 };
var Q = this.ctx, R = this._verde || (this._verde = new I.Color(0x35d08a)), S = this._verm || (this._verm = new I.Color(0xff3b30)), T = this._azul || (this._azul = new I.Color(0x4aa3ff));
var U = (F.min.x + F.max.x) / 2, V = (F.min.z + F.max.z) / 2, W = F.min.y, X = F.max.y;
function Y(ja, ka) { K.makeTranslation(0, ja, 0); L.makeScale(1, Math.max(0.0015, ka), 1); J.multiplyMatrices(K, L); K.makeTranslation(0, -ja, 0); J.multiply(K); }
function Z(ja) { K.makeTranslation(U, W, V); L.makeScale(Math.max(0.0015, ja), Math.max(0.0015, ja), Math.max(0.0015, ja)); J.multiplyMatrices(K, L); K.makeTranslation(-U, -W, -V); J.multiply(K); }
function _(ja, ka, la) { J.makeTranslation(ja, ka, la); }
var $;
if (!E.saindo) {
var aa = this._ehNova(E);
if (N === "subir") { $ = j(M); Y(W, $); P.D = J; P.op = aa ? 0.42 + 0.58 * j((M - 0.5) / 0.5) : i(0.7, 1, M); if (aa) { P.tom = R; P.mist = 0.78 * (1 - j((M - 0.45) / 0.55)); P.emiCor = R; P.emiI = 0.35 * (1 - M); } }
else if (N === "descer") { $ = k(M); _(0, h(2 + 0.5 * Math.max(F.max.x - F.min.x, F.max.z - F.min.z), 2.5, 6.5) * (1 - $), 0); P.D = J; P.op = aa ? 0.5 + 0.5 * j((M - 0.4) / 0.6) : 1; if (aa) { P.tom = T; P.mist = 0.65 * (1 - j((M - 0.5) / 0.5)); P.emiCor = T; P.emiI = 0.3 * (1 - M); } }
else if (N === "aparecer") { $ = k(M); _(0, -0.5 * (1 - $), 0); P.D = J; P.op = 0.25 + 0.75 * j(M); P.tom = T; P.mist = 0.5 * (1 - M); }
else if (N === "encaixar") { $ = m(M); _(0, 1.6 * (1 - $), 0); P.D = J; P.op = 0.4 + 0.6 * j(M / 0.6); P.tom = R; P.mist = 0.6 * (1 - j(M)); P.emiCor = R; P.emiI = 0.3 * (1 - M); }
else if (N === "crescer") { $ = E.grupo === "paisagismo" ? k(M) : m(M); Z($); P.D = J; P.op = 0.5 + 0.5 * j(M / 0.5); }
else if (N === "piscina") {
var ba = Q.agua[G.uuid];
if (ba) { var ca = j((M - 0.45) / 0.55); Y(W, ca); P.D = J; P.op = ca > 0.001 ? 1 : 0; }
else { var da = j(M / 0.45); Y(X, da); P.D = J; P.tom = T; P.mist = 0.45 * (1 - da); }
}
} else {
var ea = h(M / 0.35, 0, 1), fa = h((M - 0.35) / 0.65, 0, 1), ga = Math.min(1, M * 3.2);
P.tom = S; P.mist = 0.82 * ga; P.emiCor = S; P.emiI = 0.25 + 0.55 * Math.abs(Math.sin(M * 22));
var ha = (1 - fa) * 0.05 * Math.sin(M * 90) * ea, ia = (1 - fa) * 0.05 * Math.cos(M * 77) * ea;
if (fa <= 0) { _(ha, 0, ia); P.D = J; }
else if (E.grupo === "cobertura" || E.grupo === "horizontal" || E.grupo === "forro") { $ = l(fa); Y(W, 1 - 0.95 * $); K.makeTranslation(ha, -Math.min(W, 3) * 0.7 * $, ia); J.premultiply(K); P.D = J; P.op = 1 - 0.85 * j((fa - 0.3) / 0.7); }
else if (E.grupo === "vertical" || E.grupo === "fundacao" || E.grupo === "volume") { $ = l(fa); Y(W, 1 - 0.985 * $); P.D = J; P.op = 1 - 0.7 * j((fa - 0.55) / 0.45); }
else { $ = l(fa); Z(1 - 0.98 * $); P.D = J; P.op = 1 - 0.7 * j((fa - 0.4) / 0.6); }
}
return P;
},
_ehNova: function (E) { return !!(this.linha && this.ctx && E.nova); },
aplicar: function (E) {
var F = b(), G = r(), H = this.ctx, I = this.linha, J = this, K = this.c;
if (!H || !I) return;
var L = I.porPeca, M = {};
var N = H.porId;
Object.keys(N).forEach(function (P) {
var Q = N[P], R = F.estadoPeca(I, P, E), S = I.porPeca[P], T = R.p != null;
var U = R.vis ? (T ? "a" : "f") : "h";
var V = S && S.entrada && S.entrada.etapa !== "existente";
M[P] = { vis: R.vis, anim: T, nova: V };
Q.meshes.forEach(function (W) {
if (U === "h") { if (W.visible) W.visible = false; if (H.estado[W.uuid] !== "h") { J._restaurarMatriz(W); J._devolver(W); H.estado[W.uuid] = "h"; } return; }
if (!W.visible) W.visible = true;
if (U === "f") {
if (H.estado[W.uuid] !== "f") { J._restaurarMatriz(W); J._devolver(W); H.estado[W.uuid] = "f"; }
return;
}
var X = J._anim({ p: R.p, acao: R.acao, saindo: !!R.saindo, grupo: R.grupo, nova: V }, Q.box, W, E);
if (X.D) J._matriz(W, X.D); else J._restaurarMatriz(W);
J._pintar(W, X.tom, X.mist, X.emiCor, X.emiI, X.op);
H.estado[W.uuid] = "a";
});
});
var O = I.pintura;
H.films.forEach(function (P) {
var Q = P.m, R = P.base ? M[P.base] : null, S, T = 1;
if (P.tipo === "piso") { S = O ? E >= O.t0 + P.ordem * Math.max(0.1, O.dur - 1.2) : E >= I.total; T = O ? j((E - (O.t0 + P.ordem * Math.max(0.1, O.dur - 1.2))) / 1.1) : 1; }
else if (R) {
S = R.vis;
if (R.nova) { var U = O ? O.t0 + P.ordem * Math.max(0.1, O.dur - 1.2) : 0; S = R.vis && !R.anim && E >= U; T = j((E - U) / 1.1); }
} else S = true;
if (!S || T <= 0.001) { if (Q.visible) Q.visible = false; return; }
if (!Q.visible) Q.visible = true;
var V = P.base ? N[P.base] : null, W = P.base ? F.estadoPeca(I, P.base, E) : null, X = 1;
if (V && W && W.p != null) {
var Y = V.meshes[0], Z = J._anim({ p: W.p, acao: W.acao, saindo: !!W.saindo, grupo: W.grupo, nova: R && R.nova }, V.box, Y, E);
if (Z.D) J._matriz(Q, Z.D); else J._restaurarMatriz(Q);
X = Z.op;
} else J._restaurarMatriz(Q);
var _ = H.mat[Q.uuid] || (H.mat[Q.uuid] = { orig: P.orig, cl: P.orig.clone(), op: P.orig.opacity, tr: P.orig.transparent, dw: P.orig.depthWrite });
if (T < 0.999 || X < 0.999) { Q.material = _.cl; _.cl.transparent = true; _.cl.opacity = _.op * T * X; _.cl.depthWrite = false; }
else if (Q.material !== P.orig) Q.material = P.orig;
});
this._aplicarPlanta(E);
this._atualizarParticulas(E);
this._aplicarFecho(E);
},
_aplicarPlanta: function (E) {
var F = this.ctx, G = this.linha, H = G.porEtapa.planta, I = G.porEtapa.existente, J = this;
if (!F.papel) return;
var K = I ? I.t0 : (H ? H.t1 : 0), L = K + 3.0;
var M = !!H && E >= H.t0 && E < L;
var N = !H ? 0 : (E < H.t0 ? 0 : (E < H.t0 + 1.2 ? j((E - H.t0) / 1.2) : (E < K ? 1 : 1 - j((E - K) / 3.0))));
F.papel.visible = N > 0.002; F.papel.material.opacity = 0.94 * N;
G.eventos.forEach(function (O) {
if (O.tipo !== "planta") return;
var P = F.plantas[O.id]; if (!P) return;
var Q = h((E - O.t0) / O.dur, 0, 1), R = I ? 1 - j((E - K) / 3.0) : 1;
var S = M && E >= O.t0 && R > 0.002;
P.linha.visible = S; P.fill.visible = S && Q > 0.55;
if (!S) return;
P.linha.geometry.setDrawRange(0, Math.ceil(P.total * Math.min(1, Q / 0.8) / 6) * 6);
P.linha.material.opacity = R;
P.fill.material.opacity = 0.9 * j((Q - 0.6) / 0.4) * R;
});
},
_prepararCortina: function (E, F, G) {
var H = r(), I = b(), J = c(), K = this;
var L = J.estado();
try { L = I.soEscolhida(L, this.escolha); } catch (_) {}
F.lados = I.lados(L, J.deps());
F.plA = new H.Plane(new H.Vector3(-1, 0, 0), 1e6); F.plD = new H.Plane(new H.Vector3(1, 0, 0), 1e6);
var M = G.tudo, N = M.min, O = M.max;
F.caixaC = { min: [N.x, N.y, N.z], max: [O.x, O.y, O.z] };
var P = new H.Group(); P.name = "ap-cortina-fio"; P.visible = false; P.renderOrder = 8;
var Q = Math.max(0.035, this.raio * 0.0035);
var R = new H.BoxGeometry(1, 1, 1);
var S = new H.MeshBasicMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false });
var T = new H.MeshBasicMaterial({ color: 0x8fd3ff, transparent: true, opacity: 0.14, depthWrite: false, depthTest: false, blending: H.AdditiveBlending, toneMapped: false });
var U = [], V = [];
for (var W = 0; W < 4; W++) { var X = new H.Mesh(R, S), Y = new H.Mesh(R, T); X.renderOrder = 9; Y.renderOrder = 10; X.frustumCulled = Y.frustumCulled = false; P.add(X); P.add(Y); U.push(X); V.push(Y); }
var Z = new H.Mesh(new H.PlaneGeometry(1, 1), new H.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.045, depthWrite: false, side: H.DoubleSide, blending: H.AdditiveBlending, toneMapped: false }));
Z.rotation.y = Math.PI / 2;
Z.renderOrder = 8; Z.frustumCulled = false; P.add(Z);
F.grupo.add(P);
F.fio = { g: P, barras: U, halos: V, matB: S, matH: T, veu: Z, esp: Q };
F.pl = null;
},
_matLado: function (E, F) {
var G = this.ctx, H = E.uuid + "|" + F, I = G.matLado[H];
if (I) return I;
var J = r(), K = E.clone();
K.clippingPlanes = [F === "antes" ? G.plA : G.plD];
K.clipShadows = true;
if (!E.transparent) K.side = J.DoubleSide;
I = G.matLado[H] = { cl: K, op: E.opacity, tr: E.transparent, dw: E.depthWrite };
G.cloneDe[K.uuid] = E;
return I;
},
_vestirLado: function (E, F, G, H) {
var I = this._matLado(F, G), J = I.cl;
if (E.material !== J) E.material = J;
var K = I.op * H;
if (J.opacity !== K) J.opacity = K;
J.transparent = H < 0.999 || I.tr; J.depthWrite = H < 0.999 ? false : I.dw;
},
_eixoCortina: function () {
var E = this.c.camera, F = E.matrixWorld.elements, G = F[0], H = F[2], I = Math.sqrt(G * G + H * H);
if (I < 1e-6) { var J = new (r()).Vector3(); E.getWorldDirection(J); G = -J.z; H = J.x; I = Math.sqrt(G * G + H * H) || 1; }
return [G / I, H / I];
},
_aplicarFecho: function (E) {
var F = b(), G = this.linha, H = this.ctx, I = this, J = F.cortinaEm(G, E), K = H.fio;
if (!this.gravando && (this.livre || E >= G.total - 1e-6) && this._posUsuario != null) J = { fase: "comparar", mistura: 0, pos: this._posUsuario };
H.fecho = J;
if (!J.fase) { if (K) K.g.visible = false; H.pl = null; if (this.sv && this.c.renderer.localClippingEnabled !== !!this.sv.clipLocal) this.c.renderer.localClippingEnabled = !!this.sv.clipLocal; return; }
var L = this.c, M = L.renderer;
if (!M.localClippingEnabled) M.localClippingEnabled = true;
var N = J.fase === "dissolve";
this.c.camera.updateMatrixWorld();
var O = this._eixoCortina(), P = F.planoCortina(H.caixaC, O, J.pos, -0.05);
H.pl = P; H.secao = F.secaoCortina(H.caixaC, P);
if (N) { H.plA.normal.set(P.antes.n[0], 0, P.antes.n[2]); H.plA.constant = 1e6; H.plD.normal.set(P.depois.n[0], 0, P.depois.n[2]); H.plD.constant = 1e6; }
else { H.plA.normal.set(P.antes.n[0], 0, P.antes.n[2]); H.plA.constant = P.antes.c; H.plD.normal.set(P.depois.n[0], 0, P.depois.n[2]); H.plD.constant = P.depois.c; }
var Q = H.lados;
Object.keys(H.porId).forEach(function ($) {
var aa = F.ladoDe(Q, $);
if (aa == null) return;
var ba = N ? F.opacidadeLado(aa, J.mistura) : (aa === "nenhum" ? 0 : 1);
H.porId[$].meshes.forEach(function (ca) {
if (ba <= 0.002) { if (ca.visible) ca.visible = false; H.estado[ca.uuid] = "L"; return; }
if (!ca.visible) ca.visible = true;
if (H.estado[ca.uuid] === "a") I._restaurarMatriz(ca);
var da = I._base(ca);
if (aa === "ambos") { if (ca.material !== da) ca.material = da; }
else I._vestirLado(ca, da, aa, ba);
H.estado[ca.uuid] = "L";
});
});
H.films.forEach(function ($) {
var aa = $.tipo === "piso" ? "depois" : ($.base ? F.ladoDe(Q, $.base) : null);
if (aa == null) return;
var ba = N ? F.opacidadeLado(aa, J.mistura) : (aa === "nenhum" ? 0 : 1), ca = $.m;
if (ba <= 0.002) { ca.visible = false; return; }
ca.visible = true; I._restaurarMatriz(ca);
if (aa === "ambos") { if (ca.material !== $.orig) ca.material = $.orig; }
else I._vestirLado(ca, $.orig, aa, ba);
});
if (K) {
var R = H.secao, S = !N && !!R && R.comp > 0.05;
K.g.visible = S;
if (S) {
var T = H.caixaC, U = R.comp + 0.2, V = (T.max[1] - T.min[1]) + 0.3, W = (T.min[1] + T.max[1]) / 2 + 0.1;
K.g.position.set(R.meio[0], W, R.meio[1]);
K.g.rotation.set(0, Math.atan2(-O[1], O[0]), 0);
var X = K.esp, Y = V / 2, Z = U / 2;
[[0, Y, 0, X, X, U], [0, -Y, 0, X, X, U], [0, 0, -Z, X, V, X], [0, 0, Z, X, V, X]].forEach(function ($, aa) {
K.barras[aa].position.set($[0], $[1], $[2]); K.barras[aa].scale.set($[3], $[4], $[5]);
K.halos[aa].position.set($[0], $[1], $[2]); K.halos[aa].scale.set($[3] * 4, $[4] + (aa > 1 ? 0 : X * 3), $[5] + (aa > 1 ? X * 3 : 0));
});
K.veu.scale.set(U, V, 1);
var _ = J.fase === "cortina" ? j((E - G.final.cortina.t0) / 0.5) : 1;
K.matB.opacity = 0.95 * _; K.matH.opacity = 0.14 * _; K.veu.material.opacity = 0.045 * _;
}
}
},
_linhaNaTela: function (E, F) {
var G = this.ctx, H = G && G.pl; if (!H) return null;
var I = r(), J = G.caixaC, K = this.c.camera, L = H.eixo;
var M = G.secao, N = this.centro ? this.centro.y : (J.min[1] + J.max[1]) / 2;
var O = M ? M.meio[0] : (J.min[0] + J.max[0]) / 2, P = M ? M.meio[1] : (J.min[2] + J.max[2]) / 2;
var Q = H.s - (L[0] * O + L[2] * P);
function R(S) { var T = new I.Vector3(O + L[0] * (S - H.s + Q), N, P + L[2] * (S - H.s + Q)).project(K); return { x: (T.x + 1) / 2 * E, y: (1 - T.y) / 2 * F, z: T.z }; }
return { p: R(H.s), lo: R(H.lo), hi: R(H.hi) };
},
_posDoMouse: function (E, F, G, H) {
var I = this.ctx && this.ctx.pl, J = r(), K = this.c.camera;
if (I && this.centro) {
var L = K.position, M = new J.Vector3((E / G) * 2 - 1, -(F / H) * 2 + 1, 0.5).unproject(K).sub(L).normalize();
if (Math.abs(M.y) > 1e-4) {
var N = (this.centro.y - L.y) / M.y;
if (N > 0) { var O = L.x + M.x * N, P = L.z + M.z * N; return h((I.eixo[0] * O + I.eixo[2] * P - I.lo) / (I.hi - I.lo), 0, 1); }
}
}
var Q = this._linhaNaTela(G, H); if (!Q) return null;
var R = Q.hi.x - Q.lo.x, S = Q.hi.y - Q.lo.y, T = R * R + S * S;
if (T < 1) return null;
return h(((E - Q.lo.x) * R + (F - Q.lo.y) * S) / T, 0, 1);
},
_medirQuadros: function (E, F) {
var G = r(), H = b(), I = {}, J = {}, K = this;
I._tudo = { c: [this.centro.x, this.centro.y, this.centro.z], r: this.raio };
F.eventos.forEach(function (L) { var M = E.porId[L.id]; if (!M) return; (J[L.etapa] = J[L.etapa] || new G.Box3()).union(M.box); });
F.etapas.forEach(function (L) {
var M = J[L.id];
if (!M || M.isEmpty() || (H.FECHO && H.FECHO[L.id])) { I[L.id] = I._tudo; return; }
var N = M.getCenter(new G.Vector3()), O = M.getSize(new G.Vector3());
var P = Math.max(3, Math.sqrt(O.x * O.x + O.z * O.z) / 2 * 0.95 + O.y * 0.1), Q = 0.55;
var R = Math.max(0.6, M.min.y + O.y * 0.28);
I[L.id] = { c: [i(I._tudo.c[0], N.x, Q), i(I._tudo.c[1], R, Q), i(I._tudo.c[2], N.z, Q)], r: h(P * 1.2, K.raio * 0.62, K.raio) };
});
return I;
},
_iniciarBlend: function (E) {
var F = this.c; if (!F) return;
var G = this._alvoAtual ? this._alvoAtual.clone() : (F.orbit ? F.orbit.target.clone() : F.camera.position.clone().add(F.camera.getWorldDirection(new (r()).Vector3()).multiplyScalar(10)));
this._blend = { pos: F.camera.position.clone(), alvo: G, fov: F.camera.fov, t0: (a.performance ? a.performance.now() : Date.now()), dur: (E || 1) * 1000 };
},
_livreSync: function () {
var E = !this.gravando && !this.tocando && this.linha && this.t >= this.linha.total - 1e-6;
if (E && !this.livre) {
var F = this.c.camera, G = F.position.clone().sub(this.centro), H = G.length() || 1;
this.livre = { az: Math.atan2(G.x, G.z), el: Math.asin(h(G.y / H, -1, 1)), d: H };
} else if (!E && this.livre) { this.livre = null; this._iniciarBlend(1.0); }
if (this.ui && this.ui.vista) this.ui.vista.setAttribute("data-livre", this.livre ? "1" : "0");
},
_camera: function (E) {
var F = b(), G = r(), H = this.c, I = H.camera;
var J = 38, K = I.aspect || 1.6, L = J * Math.PI / 180, M = 2 * Math.atan(Math.tan(L / 2) * K);
I.fov = J; I.near = 0.2; I.far = 800; I.up.set(0, 1, 0);
var N = this._camP || (this._camP = new G.Vector3()), O = this._camC || (this._camC = new G.Vector3());
if (this.livre && !this.gravando) {
var P = this.livre; O.copy(this.centro);
N.set(O.x + P.d * Math.sin(P.az) * Math.cos(P.el), O.y + P.d * Math.sin(P.el), O.z + P.d * Math.cos(P.az) * Math.cos(P.el));
} else {
var Q = F.camera(this.linha, E), R = this._quadros ? F.enquadramentoEm(this.linha, this._quadros, E) : null;
if (R) O.set(R.c[0], R.c[1], R.c[2]); else O.copy(this.centro);
var S = R ? R.r : this.raio, T = S / Math.sin(Math.min(L, M) / 2) * 0.92 * Q.d, U = Q.el * Math.PI / 180;
N.set(O.x + T * Math.sin(Q.az) * Math.cos(U), O.y + T * Math.sin(U), O.z + T * Math.cos(Q.az) * Math.cos(U));
var V = this._blend;
if (V && !this.gravando) {
var W = ((a.performance ? a.performance.now() : Date.now()) - V.t0) / V.dur;
if (W >= 1) this._blend = null;
else { var X = W * W * W * (W * (W * 6 - 15) + 10); N.lerpVectors(V.pos, N, X); O.lerpVectors(V.alvo, O, X); I.fov = i(V.fov, J, X); }
}
}
I.position.copy(N);
I.lookAt(O);
this._alvoAtual = (this._alvoAtual || new G.Vector3()).copy(O);
if (H.orbit) H.orbit.target.copy(O);
I.updateProjectionMatrix();
},
quadro: function (E, F, G, H) {
var I = this.c, J = I.renderer, K = I.camera;
if (!this.ctx) return false;
var L = J.getSize(this._v2q || (this._v2q = new (r()).Vector2()));
if (Math.round(L.x) !== F || Math.round(L.y) !== G) { J.setPixelRatio(1); J.setSize(F, G, false); }
if (Math.abs(K.aspect - F / G) > 1e-4) { K.aspect = F / G; K.updateProjectionMatrix(); }
this._camera(E);
this.aplicar(E);
if (this.ctx.particulas) this.ctx.particulas.mat.uniforms.uEscala.value = G * 0.62;
I.scene.updateMatrixWorld(true);
J.render(I.scene, K);
if (H) {
var M = H.getContext("2d");
var N = M.createLinearGradient(0, 0, 0, G); N.addColorStop(0, "#6f9bc9"); N.addColorStop(0.55, "#cfdeec"); N.addColorStop(1, "#eef2f6");
M.fillStyle = N; M.fillRect(0, 0, F, G);
M.drawImage((I.canvas && I.canvas()) || J.domElement, 0, 0, F, G);
D.desenhar(M, F, G, this);
try { if (a.BimPegarEntorno && a.BimPegarEntorno.carimbar) a.BimPegarEntorno.carimbar(M, F, G); } catch (O) {}
}
return true;
},
_registrarTick: function () {
var E = this.c, F = this;
if (E._apTick) return;
var G = function (H) { try { F._tick(H); } catch (I) { F._erro(I); } };
E._apTick = G; E.tickExtra.push(G);
this._tickFn = G;
},
_erro: function (E) { if (a.console && console.error) console.error("[apresentacao]", E); this._mostrarAviso("Erro na apresentação: " + (E && E.message ? E.message : E)); this.tocando = false; },
_tick: function (E) {
if (!this.ativa || !this._pronto || this.gravando) return;
var F = q();
if (!F || F.scene !== this.c.scene) { this.parar(); return; }
var G = this.linha, H = (a.performance ? a.performance.now() : Date.now());
var I = this._ultimo ? Math.min(0.5, (H - this._ultimo) / 1000) : 0;
this._ultimo = H;
if (this.tocando) {
this.t += I * this.vel;
if (this.t >= G.total) { this.t = G.total; this.tocando = false; this._pintarUi(); }
}
this._livreSync();
var J = this.c.renderer, K = J.getSize(this._v2t || (this._v2t = new (r()).Vector2()));
var L = Math.max(1, Math.round(K.x)), M = Math.max(1, Math.round(K.y));
this.quadro(this.t, L, M, null);
this._pintarHud(L, M);
this._atualizarBarra();
},
_montarUi: function () {
var E = this, F = this.c, G = this.linha, H = F.renderer.domElement.parentNode || F.host;
A();
var I = document.createElement("div");
I.className = "ap-vista"; I.setAttribute("data-ap-vista", "1"); I.setAttribute("data-entrando", "1");
I.innerHTML =
'<div class="ap-capa" data-ap="capa"></div><div class="ap-vinheta"></div><div class="ap-sombra"></div>' +
'<div class="ap-obra"></div><div class="ap-marca">' + e(y) + '</div>' +
'<div class="ap-terco"><div class="ap-cap"></div><div class="ap-tit"></div><div class="ap-leg"></div></div>' +
'<div class="ap-cont"><div class="ap-pill" data-ap-pill="exi" style="--ap-pc:#cfe0f5"><b></b><span></span></div><div class="ap-pill" data-ap-pill="dem" style="--ap-pc:#ff6b60"><b></b><span>Demolido</span></div><div class="ap-pill" data-ap-pill="nov" style="--ap-pc:#56e09a"><b></b><span>Construído</span></div></div>' +
'<div class="ap-alca" data-ap="alca" title="Arraste para comparar o antes e o depois">⇔<span class="ap-rot ap-rot-a">ANTES</span><span class="ap-rot ap-rot-d">DEPOIS</span></div>' +
'<div class="ap-aviso"></div>' +
'<div class="ap-barra" data-ap-barra="1"></div>';
var J = I.querySelector(".ap-barra");
function K($, aa, ba) { var ca = document.createElement("button"); ca.type = "button"; ca.setAttribute("data-ap", $); ca.textContent = aa; ca.title = ba || ""; ca.setAttribute("aria-label", ba || aa); J.appendChild(ca); return ca; }
function L() { var $ = document.createElement("span"); $.className = "ap-sep"; J.appendChild($); }
var M = K("anterior", "⏮", "Capítulo anterior (←)"), N = K("play", "▶", "Reproduzir / pausar (Espaço)"), O = K("proxima", "⏭", "Próximo capítulo (→)");
var P = document.createElement("span"); P.className = "ap-capnome"; P.setAttribute("data-ap", "capitulo"); J.appendChild(P);
var Q = document.createElement("input"); Q.type = "range"; Q.min = "0"; Q.max = String(Math.round(G.total * 100)); Q.value = "0"; Q.setAttribute("data-ap", "tempo"); Q.title = "Arraste para ir a qualquer ponto"; Q.setAttribute("aria-label", "Posição na apresentação"); J.appendChild(Q);
var R = document.createElement("span"); R.className = "ap-tempo"; R.setAttribute("data-ap", "rotulo"); J.appendChild(R);
L();
var S = K("vel", "1×", "Velocidade: 0,5× · 1× · 2× (V)");
var T = K("video", "⬇ Vídeo", "Grava a apresentação em 1920×1080 (WebM ou MP4) e baixa o arquivo");
var U = K("sair", "✕ Sair", "Sair da apresentação (Esc) — a vista volta como estava");
H.appendChild(I);
I.querySelector(".ap-obra").textContent = String(G.titulo || "");
this.ui = { vista: I, barra: J, aviso: I.querySelector(".ap-aviso"), bPlay: N, tempo: Q, rotT: R, cap: P, bVel: S, terco: I.querySelector(".ap-terco"), alca: I.querySelector(".ap-alca"), capa: I.querySelector(".ap-capa"), pills: {}, ultimoMov: Date.now(), etapa: null, txt: {} };
Array.prototype.forEach.call(I.querySelectorAll("[data-ap-pill]"), function ($) { E.ui.pills[$.getAttribute("data-ap-pill")] = { el: $, b: $.querySelector("b"), s: $.querySelector("span") }; });
a.setTimeout(function () { if (E.ui && E.ui.vista === I) I.removeAttribute("data-entrando"); }, 420);
N.onclick = function () { E.alternar(); };
M.onclick = function () { E.irEtapa(-1); };
O.onclick = function () { E.irEtapa(1); };
S.onclick = function () { E.velocidade(E.vel === 1 ? 2 : (E.vel === 2 ? 0.5 : 1)); };
U.onclick = function () { E.parar(); };
T.onclick = function () { E.exportarVideo(); };
Q.oninput = function () { E.irPara(+Q.value / 100, true); };
this._moveu = function () { if (!E.ui) return; E.ui.ultimoMov = Date.now(); I.removeAttribute("data-oculta-barra"); };
I.addEventListener("pointermove", this._moveu, true);
J.addEventListener("pointerenter", this._moveu);
this._esconder = a.setInterval(function () { if (!E.ui) return; if (Date.now() - E.ui.ultimoMov > 3200 && E.tocando && !E.gravando) I.setAttribute("data-oculta-barra", "1"); }, 600);
var V = this.ui.alca, W = null;
V.addEventListener("pointerdown", function ($) {
W = $.pointerId; try { V.setPointerCapture($.pointerId); } catch (aa) {}
if (E.tocando || E.t < E.linha.total) { E.tocando = false; E.t = E.linha.total; E._pintarUi(); }
$.preventDefault(); $.stopPropagation();
});
V.addEventListener("pointermove", function ($) {
if (W == null) return;
var aa = E.c.renderer.domElement.getBoundingClientRect(), ba = E._posDoMouse($.clientX - aa.left, $.clientY - aa.top, aa.width, aa.height);
if (ba != null) E._posUsuario = ba;
$.preventDefault(); $.stopPropagation();
});
function X($) { W = null; try { V.releasePointerCapture($.pointerId); } catch (aa) {} }
V.addEventListener("pointerup", X); V.addEventListener("pointercancel", X);
var Y = this.ui.capa, Z = null;
Y.addEventListener("pointerdown", function ($) { if (!E.livre) return; Z = { id: $.pointerId, x: $.clientX, y: $.clientY }; try { Y.setPointerCapture($.pointerId); } catch (aa) {} $.preventDefault(); });
Y.addEventListener("pointermove", function ($) {
if (!Z || !E.livre) return;
var aa = $.clientX - Z.x, ba = $.clientY - Z.y; Z.x = $.clientX; Z.y = $.clientY;
E.livre.az -= aa * 0.006; E.livre.el = h(E.livre.el + ba * 0.004, 0.06, 1.45);
$.preventDefault();
});
function _($) { Z = null; try { Y.releasePointerCapture($.pointerId); } catch (aa) {} }
Y.addEventListener("pointerup", _); Y.addEventListener("pointercancel", _);
Y.addEventListener("wheel", function ($) { if (!E.livre) return; E.livre.d = h(E.livre.d * ($.deltaY > 0 ? 1.1 : 1 / 1.1), E.raio * 0.6, E.raio * 8); $.preventDefault(); }, { passive: false });
Y.addEventListener("contextmenu", function ($) { $.preventDefault(); });
this._teclas = function ($) {
if (!E.ativa) return;
var aa = $.key, ba = $.target, ca = ba && ba.tagName ? String(ba.tagName).toLowerCase() : "";
if (ca === "input" && ba.type !== "range" || ca === "textarea" || (ba && ba.isContentEditable)) return;
if (aa === "Escape") { if (E.gravando) { E._cancelarVideo = true; } else E.parar(); $.preventDefault(); $.stopPropagation(); }
else if (E.gravando) { return; }
else if (aa === " ") { E.alternar(); $.preventDefault(); $.stopPropagation(); }
else if (aa === "ArrowRight") { E.irEtapa(1); $.preventDefault(); $.stopPropagation(); }
else if (aa === "ArrowLeft") { E.irEtapa(-1); $.preventDefault(); $.stopPropagation(); }
else if (aa === "v" || aa === "V") { S.onclick(); $.preventDefault(); $.stopPropagation(); }
else if (aa === "Home") { E.irPara(0); $.preventDefault(); $.stopPropagation(); }
};
a.addEventListener("keydown", this._teclas, true);
},
_mostrarAviso: function (E) { var F = this.ui; if (!F) return; F.aviso.style.display = E ? "block" : "none"; if (E) F.aviso.textContent = E; },
_pintarUi: function () { var E = this.ui; if (!E) return; E.bPlay.textContent = this.tocando ? "⏸" : "▶"; E.bVel.textContent = (this.vel === 0.5 ? "0,5" : this.vel) + "×"; this._atualizarBarra(); },
_atualizarBarra: function () {
var E = this.ui; if (!E) return;
if (!E.tempo.matches || !E.tempo.matches(":active")) E.tempo.value = String(Math.round(this.t * 100));
function F(H) { H = Math.max(0, Math.round(H)); return Math.floor(H / 60) + ":" + (H % 60 < 10 ? "0" : "") + (H % 60); }
var G = F(this.t) + " / " + F(this.linha.total);
if (E.txt.t !== G) { E.rotT.textContent = G; E.txt.t = G; }
},
_pintarHud: function (E, F) {
var G = this.ui; if (!G) return;
var H = b(), I = this.linha, J = H.legendaEm(I, this.t), K = this;
if (G.etapa !== J.etapa) {
var L = G.etapa == null; G.etapa = J.etapa;
var M = function () {
if (!K.ui) return;
G.terco.querySelector(".ap-cap").textContent = "Capítulo " + J.n + " de " + J.de;
G.terco.querySelector(".ap-tit").textContent = J.titulo;
G.terco.querySelector(".ap-leg").textContent = J.legenda;
G.vista.style.setProperty("--ap-cor", x[J.etapa] || "#8fd3ff");
G.terco.classList.remove("ap-troca");
};
var N = J.n + "/" + J.de + " · " + J.titulo;
G.cap.textContent = N; G.cap.title = N;
if (L) M(); else { G.terco.classList.add("ap-troca"); a.setTimeout(M, 320); }
}
var O = J.contadores, P = J.totais, Q = J.etapa, R = !!(H.FECHO && H.FECHO[Q]);
var S = Q === "existente" || R, T = (["demolicao", "construcao", "acabamentos"].indexOf(Q) >= 0 || R) && P.demolidoPecas > 0, U = (["construcao", "acabamentos"].indexOf(Q) >= 0 || R) && P.construidoPecas > 0;
function V(Z, _, $, aa) { var ba = G.pills[Z]; if (ba.el.hidden === _) ba.el.hidden = !_; if (!_) return; if (G.txt[Z] !== $) { ba.b.textContent = $; G.txt[Z] = $; } if (aa != null && G.txt[Z + "s"] !== aa) { ba.s.textContent = aa; G.txt[Z + "s"] = aa; } }
V("exi", S, R && P.existenteM2 ? o(P.existenteM2) + " m²" : p(P.existentePecas) + " peças", R ? "Existente mantido" : "Existentes no lote");
V("dem", T, o(R ? P.demolidoM2 : O.demolidoM2) + " m²", null);
V("nov", U, o(R ? P.construidoM2 : O.construidoM2) + " m²", null);
var W = J.cortina && J.cortina.fase === "comparar" || this.livre ? this._linhaNaTela(E, F) : null;
if (W && W.p.z < 1) {
G.alca.style.display = "block";
var X = this.c.renderer.domElement.getBoundingClientRect(), Y = G.vista.getBoundingClientRect();
G.alca.style.left = (X.left - Y.left + W.p.x * X.width / E) + "px"; G.alca.style.top = (X.top - Y.top + W.p.y * X.height / F) + "px";
} else if (G.alca.style.display !== "none") G.alca.style.display = "none";
},
alternar: function () {
if (this.t >= this.linha.total - 0.01) { this.t = 0; this._posUsuario = null; }
this.tocando = !this.tocando; this._ultimo = 0; this._pintarUi(); return this.tocando;
},
velocidade: function (E) { this.vel = E; this._pintarUi(); return E; },
irPara: function (E, F) {
var G = h(+E || 0, 0, this.linha.total);
if (!F && !this.gravando && Math.abs(G - this.t) > 0.5) this._iniciarBlend(0.9);
this.t = G; this._ultimo = 0;
if (G < this.linha.final.comparar.t0) this._posUsuario = null;
if (!this.tocando) this._pintarUi();
return this.t;
},
irEtapa: function (E) {
var F = this.linha, G = b(), H = G.etapaEm(F, this.t), I = F.etapas.indexOf(H);
if (E < 0) I = (this.t - H.t0 > 1.5) ? I : I - 1; else I = I + 1;
I = h(I, 0, F.etapas.length - 1);
return this.irPara(I === F.etapas.length - 1 && E > 0 && H === F.etapas[F.etapas.length - 1] ? F.total : F.etapas[I].t0 + 0.01);
},
posCortina: function (E) {
if (E != null) { this.tocando = false; this.t = this.linha.total; this._posUsuario = h(+E, 0, 1); this._pintarUi(); }
var F = this.ctx && this.ctx.fecho; return F ? F.pos : null;
},
parar: function () {
if (!this.ativa) return false;
var E = this.c, F = this.sv, G = this.ctx, H = this;
this.ativa = false; this.tocando = false; this._pronto = false;
try { var I = E.tickExtra.indexOf(this._tickFn); if (I >= 0) E.tickExtra.splice(I, 1); E._apTick = null; } catch (M) {}
try { a.clearInterval(this._esconder); } catch (M) {}
try { a.removeEventListener("keydown", this._teclas, true); } catch (M) {}
if (this.ui && this.ui.vista && this.ui.vista.parentNode) this.ui.vista.parentNode.removeChild(this.ui.vista);
this.ui = null; this.livre = null; this._blend = null; this._posUsuario = null; this._alvoAtual = null;
if (F) {
F.meshes.forEach(function (M) {
var N = M.m; N.matrix.copy(M.matrix); N.matrixAutoUpdate = M.auto; N.matrixWorldNeedsUpdate = true; N.visible = M.visible; N.material = M.material; N.layers.mask = M.layers;
if (M.solta === undefined) delete N.userData._solta; else N.userData._solta = M.solta;
if (M.apSolta === undefined) delete N.userData._apSolta; else N.userData._apSolta = M.apSolta;
if (M.oculta === undefined) delete N.userData._p10oculta; else N.userData._p10oculta = M.oculta;
delete N.userData._apM0; delete N.userData._apP; delete N.userData._apPi; delete N.userData._apMat;
});
F.films.forEach(function (M) { var N = M.m; N.matrix.copy(M.matrix); N.matrixAutoUpdate = M.auto; N.matrixWorldNeedsUpdate = true; N.visible = M.visible; N.material = M.material; delete N.userData._apM0; delete N.userData._apP; delete N.userData._apPi; });
F.escondidos.forEach(function (M) { M.o.visible = M.visible; });
}
t.soltar(this.mo);
if (G) {
Object.keys(G.mat).forEach(function (M) { try { G.mat[M].cl.dispose(); } catch (N) {} });
Object.keys(G.matLado || {}).forEach(function (M) { try { G.matLado[M].cl.dispose(); } catch (N) {} });
G.matLado = {}; G.cloneDe = {}; G.mat = {};
if (G.grupo) { G.grupo.traverse(function (M) { if (M.geometry) M.geometry.dispose(); if (M.material) M.material.dispose(); }); E.scene.remove(G.grupo); }
}
if (F && F.cam) {
var J = E.camera; J.position.copy(F.cam.pos); J.up.copy(F.cam.up); J.fov = F.cam.fov; J.near = F.cam.near; J.far = F.cam.far; J.aspect = F.cam.aspect;
if (E.orbit && F.cam.alvo) E.orbit.target.copy(F.cam.alvo);
J.quaternion.copy(F.cam.quat); J.updateProjectionMatrix();
if (E.orbit && F.orbit) { E.orbit.enabled = F.orbit.enabled; try { E.orbit.update(); } catch (M) {} }
}
try { E.principalOculta(!!F.principal); } catch (M) {}
try { if (F) E.renderer.localClippingEnabled = !!F.clipLocal; } catch (M) {}
try { E.renderer.setPixelRatio(F.tam.pr); } catch (M) {}
try { B.desligar(E); } catch (M) {}
try { if (E.redimensionar) E.redimensionar(); } catch (M) {}
try { var K = c(); K.definirVista({ fase: F.vista.fase, filtro: F.vista.filtro, modo: F.vista.modo || undefined, realce: F.vista.realce }); } catch (M) {}
try { if (F.estilo && a.BIM && a.BIM.estiloVisual) { var L = a.BimEstilo && a.BimEstilo.estado ? a.BimEstilo.estado() : null; if (!L || L.modo !== F.estilo) a.BIM.estiloVisual(F.estilo, { naoGravar: true }); } } catch (M) {}
this.ctx = null; this.sv = null; this.c = null; this.mo = null;
try { w.aoVista(); } catch (M) {}
g("Apresentação encerrada: a cena voltou como estava.");
return true;
},
exportarVideo: function (E) {
E = E || {};
var F = this, G = a.BimVideo;
if (!this.ativa || !this.ctx) return Promise.resolve({ ok: false, motivo: "A apresentação não está aberta." });
if (this.gravando) return Promise.resolve({ ok: false, motivo: "Já está gravando." });
var H = G && G.suportado ? G.suportado() : (typeof a.MediaRecorder !== "undefined" ? { ok: true, mime: "video/webm", ext: "webm", nome: "WebM" } : { ok: false, motivo: "Este navegador não sabe gravar vídeo (falta o MediaRecorder)." });
if (!H.ok) { f(H.motivo, "erro"); return Promise.resolve({ ok: false, motivo: H.motivo }); }
var I = E.largura || 1920, J = E.altura || 1080, K = E.fps || 30, L = this.linha;
var M = h(E.de != null ? +E.de : 0, 0, L.total), N = h(E.ate != null ? +E.ate : L.total, M + 0.1, L.total);
var O = Math.max(2, Math.round((N - M) * K));
var P = document.createElement("canvas"); P.width = I; P.height = J;
var Q; try { Q = P.captureStream(0); } catch (ea) { return Promise.resolve({ ok: false, motivo: "Este navegador não deixa gravar o conteúdo da tela." }); }
var R = Q.getVideoTracks()[0];
if (!R || typeof R.requestFrame !== "function") { try { Q.getTracks().forEach(function (ea) { ea.stop(); }); } catch (ea) {} return Promise.resolve({ ok: false, motivo: "Este navegador não deixa controlar os quadros da gravação — o vídeo sairia em branco." }); }
var S = { videoBitsPerSecond: Math.round(E.bitrate || 12000000) }; if (H.mime) S.mimeType = H.mime;
var T; try { T = new a.MediaRecorder(Q, S); } catch (ea) { try { Q.getTracks().forEach(function (fa) { fa.stop(); }); } catch (fa) {} return Promise.resolve({ ok: false, motivo: "Não consegui iniciar o gravador: " + ea.message }); }
var U = [];
T.ondataavailable = function (ea) { if (ea.data && ea.data.size) U.push(ea.data); };
this.gravando = true; this._cancelarVideo = false;
var V = this.tocando; this.tocando = false;
var W = this.ui, X = this.t, Y = this.c, Z = Y.renderer, _ = Z.getSize(new (r()).Vector2()), $ = Z.getPixelRatio(), aa = Y.camera.aspect;
var ba = null, ca = null;
if (W && W.vista) { ba = document.createElement("div"); ba.className = "ap-grav"; ba.innerHTML = '<canvas></canvas><div class="ap-grav-trilho"><i></i></div><div class="ap-grav-txt"></div>'; W.vista.appendChild(ba); var da = ba.querySelector("canvas"); da.width = 960; da.height = 540; ca = da.getContext("2d"); }
return new Promise(function (ea) {
var fa = false, ga = 0, ha = Date.now(), ia = 1000 / K;
T.onstop = function () {
fa = true;
try { Q.getTracks().forEach(function (ma) { ma.stop(); }); } catch (ma) {}
try { Z.setPixelRatio($); Z.setSize(_.x, _.y, false); Y.camera.aspect = aa; Y.camera.updateProjectionMatrix(); } catch (ma) {}
try { if (ba && ba.parentNode) ba.parentNode.removeChild(ba); } catch (ma) {}
F.gravando = false; F.t = X; F.tocando = V; F._ultimo = 0; F._mostrarAviso(null); F._pintarUi();
var ka = new a.Blob(U, { type: H.mime || "video/webm" });
var la = { ok: !!ka.size && !F._cancelarVideo, cancelado: !!F._cancelarVideo, blob: ka, bytes: ka.size, ext: H.ext || "webm", nome: H.nome, mime: H.mime, quadros: ga, de: M, ate: N, fps: K, largura: I, altura: J, ms: Date.now() - ha };
if (la.ok && E.baixar !== false) F._baixar(ka, la.ext);
if (la.cancelado) f("Gravação cancelada.", "info"); else if (la.ok) f("Vídeo pronto (" + (ka.size / 1048576).toFixed(1).replace(".", ",") + " MB): " + la.ext.toUpperCase() + " " + I + "×" + J + ".", "ok");
ea(la);
};
T.start();
var ja = function () {
if (F._cancelarVideo || ga >= O || !F.ativa) { try { T.stop(); } catch (ma) {} return; }
var ka = Date.now();
try {
var la = M + ga / K;
F.t = la; F.quadro(la, I, J, P);
R.requestFrame();
if (ca) {
ca.drawImage(P, 0, 0, 960, 540);
ba.querySelector("i").style.width = Math.round(ga / O * 100) + "%";
ba.querySelector(".ap-grav-txt").textContent = "Gravando o vídeo " + Math.round(ga / O * 100) + "% — " + (M + ga / K).toFixed(1).replace(".", ",") + " s de " + N.toFixed(0) + " s · Esc cancela";
}
} catch (ma) { if (a.console) console.error("[apresentacao/video]", ma); }
ga++;
if (typeof E.aoAndar === "function") { try { E.aoAndar(ga, O); } catch (ma) {} }
a.setTimeout(ja, Math.max(0, ia - (Date.now() - ka)));
};
a.setTimeout(ja, 30);
});
},
_baixar: function (E, F) {
try {
var G = a.URL.createObjectURL(E), H = document.createElement("a");
var I = String(this.linha.titulo || "reforma").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").slice(0, 60) || "reforma";
H.href = G; H.download = "Apresentacao-" + I + "." + F; H.style.display = "none"; document.body.appendChild(H); H.click();
a.setTimeout(function () { try { document.body.removeChild(H); a.URL.revokeObjectURL(G); } catch (J) {} }, 4000);
} catch (J) {}
}
};
var D = {
desenhar: function (E, F, G, H) {
var I = b(), J = H.linha, K = H.t, L = G / 1080, M = I.legendaEm(J, K), N = x[M.etapa] || "#8fd3ff", O = J.porEtapa[M.etapa], P = K - O.t0;
var Q = "Segoe UI, Arial, sans-serif";
function R(ra, sa, ta, ua, va, wa) { E.beginPath(); E.moveTo(ra + va, sa); E.arcTo(ra + ta, sa, ra + ta, sa + ua, va); E.arcTo(ra + ta, sa + ua, ra, sa + ua, va); E.arcTo(ra, sa + ua, ra, sa, va); E.arcTo(ra, sa, ra + ta, sa, va); E.closePath(); E.fillStyle = wa; E.fill(); }
E.save();
E.textBaseline = "alphabetic";
var S = E.createRadialGradient(F / 2, G * 0.46, G * 0.35, F / 2, G * 0.46, G * 0.95); S.addColorStop(0, "rgba(6,12,24,0)"); S.addColorStop(1, "rgba(6,12,24,.30)"); E.fillStyle = S; E.fillRect(0, 0, F, G);
var T = E.createLinearGradient(0, G - 300 * L, 0, G); T.addColorStop(0, "rgba(6,12,24,0)"); T.addColorStop(1, "rgba(6,12,24,.42)"); E.fillStyle = T; E.fillRect(0, G - 300 * L, F, 300 * L);
E.shadowColor = "rgba(0,0,0,.55)"; E.shadowBlur = 6 * L;
E.fillStyle = "rgba(255,255,255,.9)"; E.font = "600 " + Math.round(19 * L) + "px " + Q; E.textAlign = "left";
var U = String(J.titulo || "").toUpperCase(); E.fillText(U.length > 60 ? U.slice(0, 59) + "…" : U, 44 * L, 52 * L);
E.textAlign = "right"; E.fillStyle = "rgba(255,255,255,.75)"; E.font = "700 " + Math.round(18 * L) + "px " + Q; E.fillText(y, F - 40 * L, 52 * L);
E.shadowBlur = 0;
var V = j(P / 0.6), W = 44 * L, X = G - 64 * L, Y = Math.min(900 * L, F * 0.56), Z = 150 * L, _ = X - Z;
E.globalAlpha = V;
R(W, _ + (1 - V) * 14 * L, Y, Z, 16 * L, "rgba(12,20,34,.62)");
E.fillStyle = N; E.fillRect(W, _ + (1 - V) * 14 * L + 14 * L, 5 * L, Z - 28 * L);
E.textAlign = "left"; E.fillStyle = "rgba(255,255,255,.72)"; E.font = "600 " + Math.round(17 * L) + "px " + Q;
E.fillText(("Capítulo " + M.n + " de " + M.de).toUpperCase(), W + 30 * L, _ + 40 * L + (1 - V) * 14 * L);
E.fillStyle = "#fff"; E.font = "600 " + Math.round(38 * L) + "px " + Q; E.fillText(M.titulo, W + 30 * L, _ + 84 * L + (1 - V) * 14 * L);
E.fillStyle = "rgba(255,255,255,.86)"; E.font = "400 " + Math.round(22 * L) + "px " + Q;
var $ = M.legenda; while ($.length > 8 && E.measureText($).width > Y - 60 * L) $ = $.slice(0, -2);
if ($ !== M.legenda) $ = $.replace(/\s+\S*$/, "") + "…";
E.fillText($, W + 30 * L, _ + 122 * L + (1 - V) * 14 * L);
E.globalAlpha = 1;
var aa = M.contadores, ba = M.totais, ca = M.etapa, da = !!(I.FECHO && I.FECHO[ca]), ea = [];
if (ca === "existente" || da) ea.push([da && ba.existenteM2 ? o(ba.existenteM2) + " m²" : p(ba.existentePecas) + " peças", da ? "EXISTENTE MANTIDO" : "EXISTENTES NO LOTE", "#cfe0f5"]);
if ((["demolicao", "construcao", "acabamentos"].indexOf(ca) >= 0 || da) && ba.demolidoPecas > 0) ea.push([o(da ? ba.demolidoM2 : aa.demolidoM2) + " m²", "DEMOLIDO", "#ff6b60"]);
if ((["construcao", "acabamentos"].indexOf(ca) >= 0 || da) && ba.construidoPecas > 0) ea.push([o(da ? ba.construidoM2 : aa.construidoM2) + " m²", "CONSTRUÍDO", "#56e09a"]);
var fa = F - 40 * L, ga = 190 * L, ha = 86 * L;
for (var ia = ea.length - 1; ia >= 0; ia--) {
var ja = fa - ga;
R(ja, X - ha, ga, ha, 14 * L, "rgba(12,20,34,.62)");
E.fillStyle = ea[ia][2]; E.fillRect(ja + 14 * L, X - ha, ga - 28 * L, 3 * L);
E.textAlign = "right"; E.fillStyle = "#fff"; E.font = "600 " + Math.round(32 * L) + "px " + Q; E.fillText(ea[ia][0], ja + ga - 18 * L, X - ha + 46 * L);
E.fillStyle = "rgba(255,255,255,.74)"; E.font = "600 " + Math.round(14 * L) + "px " + Q; E.fillText(ea[ia][1], ja + ga - 18 * L, X - ha + 70 * L);
fa = ja - 12 * L;
}
var ka = M.cortina;
if (ka && ka.fase === "comparar") {
var la = H._linhaNaTela(F, G);
if (la && la.p.z < 1) {
var ma = la.p.x, na = la.p.y, oa = 22 * L;
E.beginPath(); E.arc(ma, na, oa + 6 * L, 0, Math.PI * 2); E.fillStyle = "rgba(143,211,255,.38)"; E.fill();
E.beginPath(); E.arc(ma, na, oa, 0, Math.PI * 2); E.fillStyle = "#fff"; E.fill();
E.fillStyle = "#1d2b44"; E.font = "700 " + Math.round(20 * L) + "px " + Q; E.textAlign = "center"; E.fillText("⇔", ma, na + 7 * L);
E.font = "600 " + Math.round(15 * L) + "px " + Q;
var pa = E.measureText("ANTES").width + 22 * L, qa = E.measureText("DEPOIS").width + 22 * L;
R(ma - oa - 14 * L - pa, na - 15 * L, pa, 30 * L, 6 * L, "rgba(12,20,34,.72)"); R(ma + oa + 14 * L, na - 15 * L, qa, 30 * L, 6 * L, "rgba(36,128,78,.86)");
E.fillStyle = "#fff"; E.textAlign = "left"; E.fillText("ANTES", ma - oa - 14 * L - pa + 11 * L, na + 6 * L); E.fillText("DEPOIS", ma + oa + 14 * L + 11 * L, na + 6 * L);
}
}
E.fillStyle = "rgba(255,255,255,.16)"; E.fillRect(0, G - 4 * L, F, 4 * L);
E.fillStyle = N; E.fillRect(0, G - 4 * L, F * h(K / J.total, 0, 1), 4 * L);
E.restore();
}
};
w.Hud = D;
w.Apres = C;
a.BimApresentacaoUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
