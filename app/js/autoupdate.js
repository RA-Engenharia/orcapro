/*RA:1b0e2e2ae63fb5b6d23445fc7ea7670f:87c1d1473f164a1ed98e17e53b15e5ee*/
(function (a) {
"use strict";
var b = false;
var c = false;
var d = false;
var e = 0;
try { localStorage.removeItem("orcapro:update:adiada"); } catch (ea) {}
try {
document.addEventListener("keydown", function () { e = Date.now(); }, true);
document.addEventListener("pointerdown", function () { e = Date.now(); }, true);
} catch (ea) {}
function f() {
if (b) return; b = true;
var ea =
".opr-sp{width:14px;height:14px;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;border-radius:50%;animation:oprSpin .8s linear infinite;flex:none}" +
"@keyframes oprSpin{to{transform:rotate(360deg)}}" +
"@media (prefers-reduced-motion:reduce){.opr-sp{animation-duration:2.4s}}";
var fa = document.createElement("style"); fa.id = "opr-upd-style"; fa.textContent = ea;
document.head.appendChild(fa);
}
function g(ea, fa, ga) {
try { if (typeof UI !== "undefined" && UI.toast) UI.toast(ea, fa || "", ga || 5000); } catch (ha) {}
}
function h() {
try {
if (document.querySelector(".modal-bg")) return false;
if (document.getElementById("proposta-print")) return false;
if (document.querySelector(".apres-overlay")) return false;
if (document.fullscreenElement) return false;
if (document.getElementById("opr-upd-forcar")) return false;
if (a.BIM && BIM.reuniao && BIM.reuniao.ativa) return false;
if (a.BIM && BIM.visiveis && BIM.visiveis() > 0) return false;
if (document.getElementById("ui-loading")) return false;
var ea = document.activeElement;
if (ea && /INPUT|SELECT|TEXTAREA/.test(ea.tagName) && Date.now() - e < 60000) return false;
} catch (fa) {}
return true;
}
var i = /(?:src|href)="((?:js|css)\/[^"]+)"/g;
function j(ea, fa) {
var ga = [], ha;
i.lastIndex = 0;
while ((ha = i.exec(String(ea || "")))) { if (!fa || ha[1].indexOf("css/") === 0) ga.push(ha[1]); }
if (fa) fa.forEach(function (ia) { ga.push(ia); });
return ga;
}
function k() {
if (typeof fetch !== "function") return Promise.resolve([]);
var ea = fetch("js/pacotes/lista.json", { cache: "reload" })
.then(function (fa) { return fa.ok ? fa.json() : null; }).catch(function () { return null; });
return Promise.all([fetch("index.html", { cache: "reload" }).then(function (fa) { return fa.ok ? fa.text() : ""; }), ea])
.then(function (fa) {
var ga = fa[0], ha = fa[1] && fa[1].precache && fa[1].precache.length ? fa[1].precache : null;
var ia = j(ga, ha);
return Promise.all(ia.map(function (ja) { return fetch(ja, { cache: "reload" }).catch(function () {}); }))
.then(function () { return ia; });
})
.catch(function () { return []; });
}
function l() {
var ea = false;
function fa() {
if (ea) return; ea = true;
var ha = location.search.replace(/[?&]_upd=\d+/g, "").replace(/^&/, "?");
var ia = ha ? "&" : "?";
try { if (a.Retomar) a.Retomar.marcarSaida("versao"); } catch (ja) {}
location.replace(location.pathname + ha + ia + "_upd=" + Date.now() + location.hash);
}
try {
var ga = [];
if (a.caches && caches.keys) ga.push(caches.keys().then(function (ha) { return Promise.all(ha.map(function (ia) { return caches.delete(ia); })); }));
if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) ga.push(navigator.serviceWorker.getRegistrations().then(function (ha) { return Promise.all(ha.map(function (ia) { return ia.unregister(); })); }));
ga.push(k());
Promise.all(ga).then(fa, fa);
} catch (ha) { fa(); }
setTimeout(fa, 15000);
}
var m = "orcapro:update:recargas";
var n = "";
var o = false;
var p = false;
var q = null;
try { q = (a.navigator && navigator.serviceWorker && navigator.serviceWorker.controller) || null; } catch (ea) { q = null; }
function r() {
try { var ea = navigator.serviceWorker && navigator.serviceWorker.controller; return !!ea && ea !== q; } catch (fa) { return false; }
}
var s = [];
var t = "disco";
function u() {
var ea = Date.now(), fa = [];
try { fa = JSON.parse(sessionStorage.getItem(m) || "[]") || []; } catch (ga) { fa = []; }
fa = fa.filter(function (ga) { return typeof ga === "number" && ea - ga < 10 * 60 * 1000; });
if (fa.length >= 2) return false;
fa.push(ea);
try { sessionStorage.setItem(m, JSON.stringify(fa)); } catch (ga) {}
return true;
}
function v() {
try {
if (!navigator.serviceWorker || !navigator.serviceWorker.getRegistration) return Promise.resolve({ estado: "sem-sw", reg: null });
return navigator.serviceWorker.getRegistration().then(function (ea) {
if (!ea) return { estado: "sem-sw", reg: null };
var fa = ea.update ? ea.update().then(function () { return true; }, function () { return false; }) : Promise.resolve(true);
return fa.then(function (ga) {
if (!ga) return { estado: "update-falhou", reg: ea };
var ha = ea.installing;
if (!ha) return { estado: ea.waiting ? "pronto" : "nada-novo", reg: ea };
return new Promise(function (ia) {
var ja = setTimeout(function () { ia({ estado: "tempo", reg: ea }); }, 120000);
ha.addEventListener("statechange", function () {
if (ha.state === "installed" || ha.state === "activated") { clearTimeout(ja); ia({ estado: "pronto", reg: ea }); }
else if (ha.state === "redundant") { clearTimeout(ja); ia({ estado: "recusado", reg: ea }); }
});
});
});
}).catch(function () { return { estado: "update-falhou", reg: null }; });
} catch (ea) { return Promise.resolve({ estado: "sem-sw", reg: null }); }
}
function w() {
try {
if (n) {
E[n] = 1;
try { sessionStorage.setItem(D, n); } catch (ga) {}
}
} catch (ga) {}
try { if (a.Retomar) a.Retomar.marcarSaida("versao"); } catch (ga) {}
var ea = location.search.replace(/[?&]_upd=\d+/g, "").replace(/^&/, "?");
var fa = ea ? "&" : "?";
location.replace(location.pathname + ea + fa + "_upd=" + Date.now() + location.hash);
}
var x = false, y = 0;
var z = "Não deu para gravar antes de atualizar — salve e tente de novo.";
function A() {
if (x) return false;
x = true;
var ea = false, fa = false, ga = false, ha = 0, ia = null;
var ja = ++y;
function ka() { return !ea && ja === y; }
function la() { try { if (ia && navigator.serviceWorker) navigator.serviceWorker.removeEventListener("controllerchange", ia); } catch (ra) {} ia = null; }
function ma() { la(); if (ja === y) { x = false; Y(false); } }
function na(ra, sa) {
if (ea) return; ea = true; ma(); g(ra, "erro", sa || 12000);
var ta = s; s = []; ta.forEach(function (ua) { try { ua(ra); } catch (va) {} });
}
var oa = true;
try { if (a.Gestao && Gestao._bimEdFlush) oa = Gestao._bimEdFlush() !== false; } catch (ra) { oa = false; }
if (!oa) { na(z); return true; }
g("Aplicando a versão " + n + "…", "", 3500);
Y(true);
var pa = false;
function qa() {
if (!ka() || pa) return;
if (t === "pwa" && !ga && !r()) { na("A versão nova ainda não terminou de chegar a este aparelho. Tente de novo em instantes.", 8000); return; }
pa = true; la();
var ra = true, sa = null;
try {
if (a.Gestao && Gestao._bimEdFlush) ra = Gestao._bimEdFlush() !== false;
if (a.Store && Store.aguardarGravacoes) sa = Store.aguardarGravacoes(4000);
} catch (wa) { na(z); return; }
var ta = function () { na("Não troquei de versão agora: há dados ainda não gravados no disco. Faça o Backup e feche/abra o OrçaPRO — a versão nova entra na abertura."); };
var ua = 0;
var va = function () {
if (ea) return;
var wa = true;
try {
if (a.Gestao && Gestao._bimEdFlush && Gestao._bimEdFlush() === false) wa = false;
if (wa && a.Store && Store.temGravacaoPendente && Store.temGravacaoPendente()) wa = false;
} catch (xa) { ta(); return; }
if (!wa) {
if (++ua > 3 || !(a.Store && Store.aguardarGravacoes)) { ta(); return; }
Store.aguardarGravacoes(4000).then(function () { va(); }, function () { ta(); });
return;
}
ea = true;
try { w(); } catch (xa) { ea = false; na(z); return; }
ha = setTimeout(ma, 20000);
};
if (!ra || sa === false) { ta(); return; }
if (sa && sa.then) sa.then(function (wa) { if (wa === false) ta(); else va(); }, function () { na(z); });
else va();
}
setTimeout(qa, 8000);
v().then(function (ra) {
if (!ka() || pa) return;
var sa = ra && ra.reg;
fa = !!ra && (ra.estado === "pronto" || ra.estado === "sem-sw" || ra.estado === "nada-novo");
if (ra && (ra.estado === "sem-sw" || (ra.estado === "nada-novo" && r()))) { ga = true; k().then(qa, qa); return; }
if (ra && ra.estado === "pronto" && sa && sa.waiting) {
ia = function () { ga = true; qa(); };
navigator.serviceWorker.addEventListener("controllerchange", ia);
sa.waiting.postMessage({ tipo: "orcapro:aplicar" });
} else if (t === "pwa") {
if (!(ra && ra.estado === "pronto")) { o = false; d = false; n = ""; }
na("A versão nova ainda não está pronta neste aparelho. Tente de novo em instantes.", 8000);
} else { k().then(qa, qa); }
});
return true;
}
function B(ea, fa, ga) {
if (d) return;
d = true;
var ha = String(ea || "");
t = fa === "pwa" ? "pwa" : "disco";
if (t === "disco") n = ha;
function ia(ja) {
d = false; n = ""; o = false; Y(false);
try { if (ga) ga(ja); } catch (ka) {}
}
v().then(function (ja) {
var ka = ja && ja.estado;
var la = ka === "pronto" || ka === "sem-sw" || (ka === "nada-novo" && (t === "disco" || r()));
if (!la) { ia(ka); return; }
n = ha; o = true; Y(false);
}, function () { ia("erro"); });
}
function C() {
if (!n) return false;
var ea = String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim();
if (ea === n) return false;
if (x) return true;
if (!h() || !u()) return false;
return A();
}
var D = "orcapro:recarga-alvo";
var E = {};
function F(ea, fa) {
var ga = String(ea || "").trim();
if (!ga || E[ga] || d) return false;
try { if (sessionStorage.getItem(D) === ga) { E[ga] = 1; return false; } } catch (ha) {}
B(ga, fa);
return true;
}
function G(ea) {
var fa = String((ea && ea.instalada) || "").trim();
var ga = String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim();
if (!fa || !ga || fa === ga) return false;
return F(fa);
}
function H() {
try { return new URL("sw.js", document.baseURI || location.href).href; }
catch (ea) { return "sw.js"; }
}
function I() {
return fetch(H() + "?_v=" + Date.now(), { cache: "no-store" })
.then(function (ea) { return ea.ok ? ea.text() : ""; })
.then(function (ea) { var fa = /orcapro-app-v([0-9][0-9.]*)/.exec(ea || ""); return fa ? fa[1] : ""; })
.catch(function () { return ""; });
}
function J() {
if (c || d) return;
var ea = String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim();
if (!ea) return;
I().then(function (fa) {
if (!fa || fa === ea) return;
try {
if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
navigator.serviceWorker.getRegistration()
.then(function (ga) { if (ga && ga.update) ga.update().catch(function () {}); })
.catch(function () {});
}
} catch (ga) {}
F(fa, "pwa");
});
}
function K() {
return fetch("/__update/check", { method: "GET" })
.then(function (ea) { return ea.ok ? ea.json() : null; })
.then(function (ea) { return ea ? String(ea.instalada || "").trim() : ""; })
.catch(function () { return ""; });
}
function L(ea, fa) {
var ga = String(ea).split("."), ha = String(fa).split(".");
for (var ia = 0; ia < 3; ia++) { var ja = parseInt(ga[ia] || 0, 10), ka = parseInt(ha[ia] || 0, 10); if (ja > ka) return true; if (ja < ka) return false; }
return true;
}
function M(ea, fa) {
return K().then(function (ga) {
if (ga && ea && L(ga, ea)) return ga;
if (fa <= 1) return "";
return new Promise(function (ha) { setTimeout(function () { ha(M(ea, fa - 1)); }, 3000); });
});
}
function N(ea) {
if (c || d) return;
c = true;
var fa = String((ea && ea.disponivel) || "").trim();
var ga = "Não consegui atualizar agora. Verifique a internet — o app tenta de novo sozinho.";
function ha(ia, ja) {
setTimeout(function () {
M(ia, ja).then(function (ka) {
c = false;
if (ka && ka === V()) { d = false; return; }
if (ka) {
B(ka, "disco", function () { if (ea && ea.pediuUsuario) g("A versão " + ka + " foi instalada, mas ainda não ficou pronta para trocar. O app tenta de novo sozinho.", "erro", 9000); });
} else if (ea && ea.pediuUsuario) g(ga, "erro", 9000);
});
}, 4000);
}
fetch("/__update/apply", { method: "POST" })
.then(function (ia) {
if (ia.status === 409) { ha(fa, 3); return null; }
return ia.json().catch(function () { return { ok: false }; });
})
.then(function (ia) {
if (ia === null) return;
if (ia && ia.ok) { ha(String(ia.versao || fa).trim(), 4); return; }
c = false;
if (ea && ea.pediuUsuario) g(ga, "erro", 9000);
})
.catch(function () { c = false; if (ea && ea.pediuUsuario) g(ga, "erro", 9000); });
}
function O(ea) {
return String(ea == null ? "" : ea).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function P() {
f();
if (c) {
g("A atualização já está sendo instalada… quando terminar, o selo da versão mostra o ↻.", "", 6000);
return;
}
if (!document.getElementById("opr-upd-forcar")) {
var ea = document.createElement("div");
ea.id = "opr-upd-forcar";
ea.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;gap:14px;" +
"align-items:center;justify-content:center;background:rgba(11,26,43,.94);color:#fff;text-align:center;padding:24px;" +
"font-family:'Segoe UI',system-ui,Arial,sans-serif;font-size:16px;font-weight:600";
ea.innerHTML = '<div class="opr-sp" style="width:30px;height:30px"></div><div>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Buscando a versão mais nova…</div>';
document.body.appendChild(ea);
}
l();
}
function Q() {
if (c || d) return;
fetch("/__update/check", { method: "GET" })
.then(function (ea) { return ea.ok ? ea.json() : null; })
.then(function (ea) {
if (!ea) return;
if (G(ea)) return;
if (!ea.temAtualizacao || !ea.disponivel) return;
N(ea);
})
.catch(function () { });
J();
}
var R = 15 * 60 * 1000;
var S = 0;
function T() {
var ea = Date.now();
if (ea - S < 60000) return;
S = ea;
Q();
}
var U = "Versão {v} pronta — clique para atualizar agora. Se preferir, ela entra sozinha quando você abrir o programa de novo.";
function V() { return String((typeof CONFIG !== "undefined" && CONFIG.versao) || "").trim(); }
function W() {
var ea = V();
var fa = (o && n && n !== ea) ? n : "";
return {
versao: ea, pronta: fa,
title: fa ? U.replace("{v}", fa) : "Versão " + ea + " — clique para buscar atualização. Quando sai versão nova ela entra sozinha; você não precisa fazer nada."
};
}
function X(ea) {
var fa = W();
return '<button type="button" class="selo-versao' + (ea ? " " + O(ea) : "") + '" data-acao="versao-selo"' +
(fa.pronta ? ' data-pronta="' + O(fa.pronta) + '"' : "") + ' title="' + O(fa.title) + '" aria-label="' + O(fa.title) + '">' +
'<span class="sv-v">v' + O(fa.versao) + '</span><span class="sv-ic" aria-hidden="true">\u21bb</span></button>';
}
function Y(ea) {
try {
var fa = W(), ga = document.querySelectorAll ? document.querySelectorAll(".selo-versao") : [];
for (var ha = 0; ha < ga.length; ha++) {
var ia = ga[ha];
if (fa.pronta) ia.setAttribute("data-pronta", fa.pronta); else ia.removeAttribute("data-pronta");
if (typeof ea === "boolean") { if (ea) ia.setAttribute("data-ocupado", "1"); else ia.removeAttribute("data-ocupado"); }
ia.setAttribute("title", fa.title); ia.setAttribute("aria-label", fa.title);
var ja = ia.querySelector ? ia.querySelector(".sv-v") : null; if (ja) ja.textContent = "v" + fa.versao;
}
} catch (ka) {}
ca();
}
function Z() {
if (p) return;
if (c) { g("A atualização já está sendo instalada… quando terminar, o selo mostra o ↻.", "", 6000); return; }
p = true; Y(true);
var ea = V();
var fa = false;
var ga = fetch("/__update/check", { method: "GET" }).then(function (ha) { if (ha.ok) return ha.json(); if (ha.status !== 404) fa = true; return null; }).catch(function () { fa = true; return null; });
Promise.all([ga, I()]).then(function (ha) {
p = false; Y(false);
var ia = ha[0], ja = ha[1];
if (ia && ia.temAtualizacao && ia.disponivel) {
ia.pediuUsuario = true;
g("Baixando a versão " + ia.disponivel + "… o selo mostra o ↻ quando ela estiver pronta.", "", 6000);
N(ia); return;
}
var ka = (ia && ia.instalada && String(ia.instalada).trim() !== ea) ? String(ia.instalada).trim() : "";
var la = (ja && ja !== ea) ? ja : "";
var ma = ka || la;
if (ma) {
try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (pa) { if (pa && pa.update) pa.update().catch(function () {}); }).catch(function () {}); } catch (pa) {}
B(ma, ka ? "disco" : "pwa", function () { g("A versão " + ma + " ainda não ficou pronta para trocar. O app tenta de novo sozinho.", "erro", 8000); });
g("A versão " + ma + " está sendo preparada — o selo mostra o ↻ quando estiver pronta.", "", 6000);
return;
}
var na = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(String(location.hostname || ""));
var oa = ia ? !!(ia.disponivel && !ia.offline && !ia.erro) : (!na && !fa && !!ja);
if (!oa) { g("Não consegui verificar agora. Tente de novo em instantes.", "erro", 5000); return; }
g("Você está na versão mais nova.", "ok", 3500);
}).catch(function () { p = false; Y(false); g("Não consegui verificar agora. Tente de novo em instantes.", "erro", 5000); });
}
function _() {
var ea = W();
if (ea.pronta) { A(); return; }
Z();
}
function $() {
try {
var ea = document.querySelectorAll ? document.querySelectorAll(".selo-versao") : [];
for (var fa = 0; fa < ea.length; fa++) {
var ga = ea[fa];
if (ga.className && String(ga.className).indexOf("selo-flutuante") > -1) continue;
var ha = (ga.getClientRects ? ga.getClientRects().length > 0 : true) && (ga.offsetParent !== null || (ga.getClientRects && ga.getClientRects().length > 0));
if (ha) return true;
}
} catch (ia) {}
return false;
}
function aa() {
try {
var ea = document.body && document.body.classList;
if (!ea) return false;
var fa = ea.contains("modo-janela") || ea.contains("modo-bim3d");
var ga = !!(document.querySelector && document.querySelector('.bim-revit[data-rv-foco="1"]'));
if (!fa && !ga) return false;
return !$();
} catch (ha) { return false; }
}
var ba = false;
function ca() {
if (ba) return; ba = true;
try {
var ea = document.querySelector(".selo-versao.selo-flutuante");
var fa = aa();
if (!fa) { if (ea && ea.parentNode && ea.parentNode.removeChild) ea.parentNode.removeChild(ea); return; }
if (ea) return;
var ga = document.createElement("div"); ga.innerHTML = X("selo-flutuante");
var ha = ga.firstChild; ha.onclick = function (ia) { if (ia && ia.stopPropagation) ia.stopPropagation(); _(); }; document.body.appendChild(ha);
} catch (ia) {} finally { ba = false; }
}
var da = {
seloHtml: X,
clicarSelo: _,
sincronizarSelos: Y,
estadoSelo: W,
garantirSeloFlutuante: ca,
forcar: P,
aplicarAgora: A,
antesDoGrupo: C,
aoCancelarAplicacao: function (ea) { if (typeof ea === "function") s.push(ea); return ea; },
cancelarAviso: function (ea) { s = s.filter(function (fa) { return fa !== ea; }); },
pronta: function () { return n; },
_podeRecarregarSozinho: u,
_esperarSwNovo: v,
_urlsDoShell: j,
_renovarShell: k,
verificar: function () {
ca();
S = Date.now();
Q();
if (da._timer) return;
da._timer = setInterval(Q, R);
try {
document.addEventListener("visibilitychange", function () {
if (!document.hidden) T();
});
a.addEventListener("pageshow", function () { T(); });
a.addEventListener("online", function () { T(); });
} catch (ea) {}
}
};
a.AutoUpdate = da;
})(window);
