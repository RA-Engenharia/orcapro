/*RA:2cf434d36beb1b3e2e9d5b8543e7be3d:28f06725d54f5948a7b788e126c6ad51*/
(function (a) {
"use strict";
var b = "orcapro-rv-v1";
var c = 60, d = 74, e = 46;
var f = null;
function g(zb, Ab) { return (a.Icones && a.Icones.get) ? a.Icones.get(zb, Ab || 18) : ""; }
function h(zb) { return String(zb == null ? "" : zb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(zb) { return document.getElementById(zb); }
function j() { return a.RvNuvem; }
function k() { return a.BIM; }
function l() { return !!(k() && k().naRA && k().naRA()); }
var m = ["rvv-card", "rvv-folha", "rvv-recado"];
function n() {
var zb = l() && k().camadaRA ? k().camadaRA() : null; if (!zb) return;
m.forEach(function (Ab) { var Bb = i(Ab); if (Bb && Bb.parentNode !== zb) { zb.appendChild(Bb); Bb.style.pointerEvents = Ab === "rvv-recado" ? "none" : "auto"; } });
}
function o() {
var zb = i("rvfull"); if (!zb) return;
m.forEach(function (Ab) { var Bb = i(Ab); if (Bb && Bb.parentNode !== zb) { zb.appendChild(Bb); Bb.style.pointerEvents = ""; } });
}
var p = 0;
function q(zb, Ab) {
var Bb = i("rvv-recado"); if (!Bb) return;
Bb.textContent = zb || ""; Bb.style.display = zb ? "block" : "none";
Bb.style.background = Ab ? "rgba(153,27,27,.95)" : "rgba(15,39,64,.95)";
clearTimeout(p); if (zb) p = setTimeout(function () { Bb.style.display = "none"; }, Ab ? 7000 : 4200);
}
function r() { return (a.caches && a.caches.open) ? a.caches.open(b) : Promise.reject(new Error("sem cache")); }
function s(zb) { return f && f.sessao ? zb + (zb.indexOf("?") > -1 ? "&" : "?") + "s=" + encodeURIComponent(f.sessao) : zb; }
function t(zb, Ab) {
return fetch(zb, { cache: "no-store" }).then(function (Bb) {
if (Bb.status === 401) { var Cb = new Error("sessao"); Cb.sessao = true; Cb.expirado = true; throw Cb; }
if (Bb.status === 404 || Bb.status === 410) { var Db = new Error("expirado"); Db.expirado = true; throw Db; }
if (!Bb.ok) throw new Error("HTTP " + Bb.status);
if (Ab) { var Eb = Bb.clone(); r().then(function (Fb) { return Fb.put(Ab, Eb); }).catch(function () {}); }
return Bb.json();
}).catch(function (Bb) {
if (Bb && Bb.expirado) throw Bb;
return r().then(function (Cb) { return Cb.match(Ab || zb); }).then(function (Cb) {
if (!Cb) throw new Error("offline");
return Cb.json().then(function (Db) { Db._offline = true; return Db; });
});
});
}
function u(zb, Ab) {
Ab = Ab || zb;
return r().then(function (Bb) {
return Bb.match(Ab).then(function (Cb) {
if (Cb) return Cb.arrayBuffer();
return fetch(zb).then(function (Db) {
if (!Db.ok) throw new Error(Db.status === 410 ? "link expirado" : Db.status === 401 ? "link expirado (entre de novo com a senha)" : "modelo indisponível (HTTP " + Db.status + ")");
return Bb.put(Ab, Db.clone()).catch(function () {}).then(function () { return Db.arrayBuffer(); });
});
});
}).catch(function (Bb) {
if (Bb && /expirado|indisponível/.test(Bb.message)) throw Bb;
return fetch(zb).then(function (Cb) { if (!Cb.ok) throw new Error("modelo indisponível"); return Cb.arrayBuffer(); });
});
}
var v = Promise.resolve();
function w(zb) { v = v.then(function () { return x(zb); }); return v; }
function x(zb) {
return r().then(function (Ab) {
return Ab.match("/rv/__indice").then(function (Bb) { return Bb ? Bb.json() : {}; }).then(function (Bb) {
var Cb = zb(Bb || {}, Ab);
return Ab.put("/rv/__indice", new Response(JSON.stringify(Cb), { headers: { "Content-Type": "application/json" } }));
});
}).catch(function () {});
}
function y(zb, Ab) { ((Ab && Ab.fichas) || []).forEach(function (Bb) { zb.delete(Bb); }); }
function z() {
return w(function (zb, Ab) {
var Bb = Date.now(), Cb = {};
Object.keys(zb).forEach(function (Db) { if (zb[Db].expira > Bb) (zb[Db].ids || []).forEach(function (Eb) { Cb[Eb] = 1; }); });
Object.keys(zb).forEach(function (Db) {
if (zb[Db].expira > Bb) return;
Ab.delete("/rv/t/" + Db); Ab.delete("/rv/d/" + Db); Ab.delete("/rv/notas/" + Db);
(zb[Db].ids || []).forEach(function (Eb) { if (!Cb[Eb]) Ab.delete("/rv/f/" + Eb); });
y(Ab, zb[Db]);
delete zb[Db];
});
return zb;
});
}
function A(zb) {
return w(function (Ab, Bb) {
Bb.delete("/rv/t/" + zb); Bb.delete("/rv/d/" + zb); Bb.delete("/rv/notas/" + zb);
(Ab[zb] && Ab[zb].ids || []).forEach(function (Cb) { Bb.delete("/rv/f/" + Cb); });
y(Bb, Ab[zb]);
delete Ab[zb]; return Ab;
});
}
var B = "orcapro-rv-fila-v1";
function C() {
var zb = [], Ab;
try { var Bb = new Uint8Array(12); a.crypto.getRandomValues(Bb); for (Ab = 0; Ab < Bb.length; Ab++) zb.push(Bb[Ab]); }
catch (Cb) { zb = []; for (Ab = 0; Ab < 12; Ab++) zb.push(Math.floor(Math.random() * 256)); }
return zb.map(function (Cb) { return ("0" + Cb.toString(16)).slice(-2); }).join("");
}
function D(zb, Ab) { return "/rv/fila/" + zb + "/" + Ab; }
function E() { return (a.caches && a.caches.open) ? a.caches.open(B) : Promise.reject(new Error("sem cache")); }
function F(zb) { var Ab = "/rv/fila/" + zb + "/"; return function (Bb) { try { return new URL(Bb.url).pathname.indexOf(Ab) === 0; } catch (Cb) { return false; } }; }
function G(zb, Ab) {
return E().then(function (Bb) { return Bb.put(D(zb, Ab.nota.cid), new Response(JSON.stringify(Ab), { headers: { "Content-Type": "application/json" } })); });
}
function H(zb, Ab) { return E().then(function (Bb) { return Bb.delete(D(zb, Ab)); }).catch(function () {}); }
function I(zb) {
return E().then(function (Ab) {
return Ab.keys().then(function (Bb) {
return Promise.all(Bb.filter(F(zb)).map(function (Cb) { return Ab.match(Cb).then(function (Db) { return Db ? Db.json() : null; }).catch(function () { return null; }); }));
});
}).then(function (Ab) {
return (Ab || []).filter(function (Bb) { return Bb && Bb.nota && Bb.nota.cid; }).sort(function (Bb, Cb) { return (Bb.guardado || 0) - (Cb.guardado || 0); });
}, function () { return []; });
}
function J(zb) {
return E().then(function (Ab) { return Ab.keys().then(function (Bb) { return Promise.all(Bb.filter(F(zb)).map(function (Cb) { return Ab.delete(Cb); })); }); }).catch(function () {});
}
function K(zb, Ab) {
return fetch(s("/rv/nota/" + zb), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Ab) }).then(function (Bb) {
return Bb.json().catch(function () { return {}; }).then(function (Cb) {
if (Bb.ok && Cb && Cb.ok) return { ok: true, id: Cb.id, repetido: !!Cb.repetido };
if (Bb.ok) return { temporario: true, erro: "a resposta não veio do servidor — o wi-fi está pedindo login?" };
if (Bb.status === 429 || Bb.status >= 500) return { temporario: true, erro: (Cb && Cb.erro) || ("o servidor respondeu " + Bb.status) };
return { erro: (Cb && Cb.erro) || ("o servidor recusou (" + Bb.status + ")") };
});
}, function (Bb) { return { temporario: true, rede: true, erro: (Bb && Bb.message) || "sem rede" }; });
}
var L = false, M = 0, N = 15000;
function O(zb) { clearTimeout(M); M = setTimeout(function () { P(); }, zb); }
function P() {
if (L) return Promise.resolve(-1);
if (!f || !f.token || !f.man || !f.man.aceitaNotas) return Promise.resolve(0);
L = true;
clearTimeout(M); M = 0;
var zb = f.token, Ab = 0, Bb = 0, Cb = false;
return I(zb).then(function (Db) {
var Eb = Promise.resolve();
Db.filter(function (Fb) { return !Fb.erro; }).forEach(function (Fb) {
Eb = Eb.then(function () {
if (Cb) return;
return K(zb, Fb.nota).then(function (Gb) {
if (Gb.ok) { Ab++; return H(zb, Fb.nota.cid); }
if (Gb.temporario) { Cb = true; return; }
Bb++; Fb.erro = Gb.erro; Fb.erroEm = Date.now();
return G(zb, Fb).catch(function () {});
});
});
});
return Eb;
}).then(function () { return I(zb); }).then(function (Db) {
L = false;
if (!f || f.token !== zb) return Ab;
f.fila = Db; Q();
var Eb = Db.filter(function (Fb) { return !Fb.erro; }).length;
if (Eb) { N = Cb ? Math.min(N * 2, 300000) : 15000; O(N); }
else N = 15000;
if (Bb) q(Bb === 1 ? "Um apontamento guardado sem sinal foi RECUSADO pelo servidor — veja o motivo em Apontar." : Bb + " apontamentos guardados foram RECUSADOS pelo servidor — veja o motivo em Apontar.", true);
else if (Ab) q(Ab === 1 ? "O apontamento guardado sem sinal foi enviado." : Ab + " apontamentos guardados sem sinal foram enviados.", false);
if (Ab) Da(f.folha !== "notas");
return Ab;
}, function () { L = false; return 0; });
}
function Q() {
if (!f) return;
var zb = (f.fila || []).length, Ab = document.querySelector('#rvv-barra [data-f="notas"]');
if (Ab) { if (zb) Ab.setAttribute("data-n", String(zb)); else Ab.removeAttribute("data-n"); }
if (k() && k().pinos) Ea();
if (f.folha === "notas" && !f.apontando) Fa(f._notasOffline);
}
function R() {
if (i("rvv-estilo")) return;
var zb = document.createElement("style"); zb.id = "rvv-estilo";
zb.textContent =
"#rvfull{position:fixed;inset:0;background:#0b1a2b;font-family:Inter,system-ui,sans-serif;color:#dbe8f5;overflow:hidden;-webkit-text-size-adjust:100%}" +
"#rvv-topo{position:absolute;left:0;right:0;top:0;height:" + c + "px;padding:calc(env(safe-area-inset-top,0px) + 6px) 8px 6px;box-sizing:border-box;display:flex;align-items:center;gap:8px;background:linear-gradient(rgba(8,20,34,.94),rgba(8,20,34,.78));z-index:2147483000}" +
"#rvv-topo img{height:34px;max-width:68px;object-fit:contain;border-radius:6px;background:#fff;padding:2px}" +
"#rvv-tit{flex:1;min-width:0;line-height:1.2}#rvv-tit b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rvv-tit span{display:block;font-size:11.5px;color:#9fb2c8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".rvv-bt{border:1px solid #2e4a66;background:rgba(15,39,64,.92);color:#dbe8f5;border-radius:10px;padding:7px 10px;font-size:12.5px;font-weight:600;cursor:pointer;-webkit-tap-highlight-color:transparent;font-family:inherit;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}" +
".rvv-bt.pri{background:#16a34a;border-color:#16a34a;color:#fff}.rvv-bt.azul{background:#2563eb;border-color:#2563eb;color:#fff}.rvv-bt.on{background:#0e7490;border-color:#0e7490;color:#fff}.rvv-bt:disabled{opacity:.5}" +
"#rvv-barra{position:absolute;left:0;right:0;bottom:0;height:" + d + "px;padding:4px 4px calc(env(safe-area-inset-bottom,0px) + 4px);box-sizing:border-box;display:flex;justify-content:space-around;align-items:stretch;background:rgba(8,20,34,.96);border-top:1px solid #1d3550;z-index:2147483000}" +
"#rvv-barra button{flex:1;min-width:0;border:0;background:transparent;color:#9fb2c8;font-size:10.5px;font-family:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;border-radius:10px;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:2px 0}" +
"#rvv-barra button.on{color:#fff;background:rgba(37,99,235,.35)}#rvv-barra button[hidden]{display:none}" +
"@media (max-width:340px){#rvv-barra button{font-size:9px}}" +
"#rvv-barra button{position:relative}#rvv-barra button[data-n]::after{content:attr(data-n);position:absolute;top:3px;left:calc(50% + 6px);min-width:16px;height:16px;padding:0 4px;box-sizing:border-box;border-radius:8px;background:#f59e0b;color:#111;font-size:10px;font-weight:700;line-height:16px;text-align:center}" +
".rvv-fila{font-size:12px;color:#fcd34d;margin:8px 0;line-height:1.45}" +
"#rvfull .ar-leg,#rvfull .sis-leg{bottom:" + (d + 8) + "px!important;max-height:34%!important;overflow:auto}" +
"#rvfull .sis-leg{width:200px!important;padding:8px 10px!important}#rvfull .sis-leg [data-sx],#rvfull .sis-leg [data-pnl-fechar],#rvfull .sis-leg .sis-nota{display:none!important}" +
"#rvv-folha{position:absolute;left:0;right:0;bottom:" + d + "px;max-height:62%;overflow:auto;background:#0f2740;border-top:1px solid #24435f;border-radius:16px 16px 0 0;padding:14px 14px 16px;box-sizing:border-box;z-index:2147482990;display:none;box-shadow:0 -10px 30px rgba(0,0,0,.45)}" +
"#rvv-folha h3{margin:0 0 10px;font-size:15px;display:flex;justify-content:space-between;align-items:center}" +
".rvv-lin{display:flex;align-items:center;gap:8px;padding:10px 8px;border-bottom:1px solid #1d3550;cursor:pointer}.rvv-lin:last-child{border-bottom:0}.rvv-lin small{color:#8fa3b8;display:block}" +
".rvv-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.rvv-chip{border:1px solid #2e4a66;background:#0b1e33;color:#cbd8e6;border-radius:999px;padding:7px 12px;font-size:12.5px;cursor:pointer;font-family:inherit}.rvv-chip.on{background:#2563eb;border-color:#2563eb;color:#fff}" +
".rvv-rot{font-size:11.5px;color:#8fa3b8;margin:10px 0 4px}" +
"#rvv-card{position:absolute;left:10px;right:10px;bottom:" + (d + 10) + "px;background:#0f2740;border:1px solid #24435f;border-radius:14px;padding:12px;z-index:2147482995;display:none;box-shadow:0 10px 30px rgba(0,0,0,.5)}" +
"#rvv-card table{width:100%;font-size:12.5px;border-collapse:collapse}#rvv-card td{padding:3px 0;vertical-align:top}#rvv-card td:first-child{color:#8fa3b8;width:38%}" +
"#rvv-recado{position:absolute;left:10px;right:10px;top:" + (c + 8) + "px;display:none;padding:10px 12px;border-radius:10px;font-size:13px;line-height:1.35;z-index:2147483001;color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.4)}" +
"#rv-load{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;background:#0b1a2b;z-index:2147483002}" +
".rvv-inp{width:100%;box-sizing:border-box;padding:10px;border-radius:9px;border:1.5px solid #24435f;background:#0b1e33;color:#eaf2fb;font-size:15px;font-family:inherit}" +
".rvv-nota-foto{width:54px;height:54px;object-fit:cover;border-radius:8px;flex:none}" +
"#rvv-trena{position:absolute;left:10px;right:10px;bottom:" + (d + 8) + "px;height:" + e + "px;box-sizing:border-box;display:none;align-items:center;gap:6px;padding:5px 6px 5px 10px;background:rgba(15,39,64,.95);border:1px solid #24435f;border-radius:12px;z-index:2147482994;box-shadow:0 6px 18px rgba(0,0,0,.4)}" +
"#rvv-trena .tx{flex:1;min-width:0;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rvv-trena .tx svg{vertical-align:-3px}" +
"#rvv-trena .v{color:#86efac;margin-left:6px;font-weight:700}#rvv-trena .rvv-bt{padding:7px 9px}" +
"#rvv-ficha{position:absolute;inset:0;z-index:2147483200;display:flex;flex-direction:column;background:rgba(5,10,16,.94)}" +
"#rvv-ficha .topo{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2740;border-bottom:1px solid #24435f;flex-wrap:wrap}#rvv-ficha .topo b{flex:1;min-width:120px;font-size:13px}" +
"#rvv-ficha .palco{position:relative;flex:1;overflow:hidden;touch-action:none}#rvv-ficha img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;background:#fff;user-select:none;-webkit-user-drag:none}" +
"#rvv-ativo{position:absolute;left:10px;right:10px;bottom:" + (d + 10) + "px;max-height:52%;overflow:auto;box-sizing:border-box;padding:14px 16px;border:1px solid rgba(255,255,255,.16);border-radius:16px;background:rgba(12,30,50,.82);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);box-shadow:0 14px 36px rgba(0,0,0,.45);z-index:2147483003}" +
"#rvv-ativo .cab{display:flex;align-items:flex-start;gap:10px}#rvv-ativo h2{flex:1;min-width:0;margin:0;font-size:18px;line-height:1.25;color:#fff;overflow-wrap:anywhere}#rvv-ativo .loc{margin:3px 0 0;font-size:13.5px;color:#b9cadb}" +
"#rvv-ativo dl{margin:12px 0 0;display:grid;grid-template-columns:auto 1fr;gap:7px 16px;font-size:14px}#rvv-ativo dt{color:#a9bccf}#rvv-ativo dd{margin:0;color:#fff;font-weight:600;overflow-wrap:anywhere}" +
"#rvv-ativo .av{margin:12px 0 0;font-size:14.5px;line-height:1.45;color:#fff}#rvv-ativo .pe{margin:12px 0 0;font-size:12px;line-height:1.45;color:#a9bccf}#rvv-ativo .rvv-bt{min-height:44px;min-width:44px;justify-content:center}#rvv-ativo .rvv-bt:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}" +
"@media (orientation:landscape) and (max-height:520px){#rvv-ativo{left:auto;width:46%;max-height:calc(100% - " + (c + d + 24) + "px)}}" +
"#rvv-ficha .erro{position:absolute;left:12px;right:12px;top:70px;background:#3a2a0a;border:1px solid #f3c77a;color:#fde9b8;border-radius:10px;padding:12px;font-size:13px}";
document.head.appendChild(zb);
}
function S() {
var zb = document.querySelectorAll ? document.querySelectorAll("body template[data-grupo]") : [];
for (var Ab = 0; Ab < zb.length; Ab++) document.head.appendChild(zb[Ab]);
}
function T() {
S();
R();
document.body.innerHTML =
'<div id="rvfull">' +
'<div id="bim-canvas" style="position:absolute;left:0;top:0;width:100%;height:100%"></div>' +
'<div id="rvv-topo"><span id="rvv-logo"></span><div id="rvv-tit"><b>Projeto 3D</b><span></span></div>' +
'<button id="rv-reun" class="rvv-bt" style="display:none">' + g("pessoas", 15) + ' Reunião</button>' +
'<button id="rv-audio" class="rvv-bt" style="display:none">' + g("microfone", 15) + '</button>' +
'<button class="rvv-bt" data-a="trava" title="Travar a câmera">' + g("destravado", 15) + '</button>' +
'<button id="rv-upd" class="rvv-bt" title="Buscar atualização">' + g("ciclo", 15) + '</button></div>' +
'<div id="rvv-recado"></div>' +
'<div id="rvv-card"></div>' +
'<div id="rvv-trena" role="toolbar" aria-label="Trena"></div>' +
'<div id="rvv-folha"></div>' +
'<nav id="rvv-barra">' +
'<button data-f="vistas">' + g("camera", 20) + 'Vistas</button>' +
'<button data-f="camadas">' + g("camadas", 20) + 'Ver como</button>' +
'<button data-f="explodir" hidden>' + g("camadas", 20) + 'Explodir</button>' +
'<button data-f="pranchas" hidden>' + g("prancha", 20) + 'Prancha Viva</button>' +
'<button data-f="4d" hidden>' + g("calendario", 20) + 'Obra no tempo</button>' +
'<button data-f="notas" hidden>' + g("nota", 20) + 'Apontar</button>' +
'<button data-f="medir">' + g("medir", 20) + 'Medir</button>' +
'<button data-f="ra">' + g("vr", 20) + 'RA/RV</button>' +
'<button data-f="mais">' + g("mais", 20) + 'Mais</button>' +
'</nav>' +
'<div id="rv-load"><div id="rvv-load-logo"></div><div style="font-size:34px">' + g("nuvem", 34) + '</div><div id="rv-load-txt" style="font-size:15px">Baixando o projeto…</div>' +
'<div style="font-size:12px;color:#8fa3b8;max-width:320px">Depois: toque numa peça para ver o que ela é, ou em RA/RV para ver o projeto no seu ambiente.</div></div>' +
'</div>';
i("rv-upd").onclick = function () { if (a.AutoUpdate && a.AutoUpdate.forcar) a.AutoUpdate.forcar(); else location.reload(); };
i("rvv-barra").addEventListener("click", function (zb) {
var Ab = zb.target.closest("[data-f]"); if (!Ab) return;
var Bb = Ab.getAttribute("data-f");
if (Bb === "medir") { X(!f.medindo); return; }
if (Bb === "pranchas") { q(""); ba(); Wa(); if (f.medindo) X(false); db(); return; }
if (Bb === "ra") { q(""); ba(); Wa(); if (f.medindo) X(false); if (k().abrirXR) k().abrirXR(); return; }
if (f.folha === Bb) ba(); else aa(Bb);
});
}
function U() {
var zb = document.querySelector('#rvv-topo [data-a="trava"]'); if (!zb) return;
var Ab = !!(k().travado && k().travado());
if (zb.getAttribute("data-on") === (Ab ? "1" : "0")) return;
zb.setAttribute("data-on", Ab ? "1" : "0");
zb.innerHTML = g(Ab ? "cadeado" : "destravado", 15);
zb.style.background = Ab ? "#15803d" : "";
zb.title = Ab ? "Câmera travada — toque para destravar" : "Travar a câmera";
}
function V() {
var zb = document.querySelectorAll("#rvv-barra [data-f]");
for (var Ab = 0; Ab < zb.length; Ab++) zb[Ab].classList.toggle("on", zb[Ab].getAttribute("data-f") === f.folha || (zb[Ab].getAttribute("data-f") === "medir" && !!f.medindo));
}
function W(zb) { return zb >= 1 ? zb.toFixed(2).replace(".", ",") + " m" : Math.round(zb * 100) + " cm"; }
function X(zb) {
f.medindo = !!zb;
if (zb) {
q(""); ba(); Wa();
if (k().painelXRAberto && k().painelXRAberto()) k().abrirXR();
}
if (k().medir) k().medir(f.medindo);
V(); Y();
}
function Y() {
var zb = i("rvv-trena"); if (!zb || !f) return;
var Ab = (k() && k().trenaEstado) ? k().trenaEstado() : null;
if (f.medindo && Ab && !Ab.on) { f.medindo = false; V(); }
if (!f.medindo || !Ab) { if (zb.style.display !== "none") { zb.style.display = "none"; zb.removeAttribute("data-k"); } return; }
zb.style.display = "flex";
var Bb = [Ab.n, Ab.pendente, Ab.ultima ? Ab.ultima.valor.toFixed(4) + Ab.ultima.eixo : ""].join("|");
if (zb.getAttribute("data-k") === Bb) return;
zb.setAttribute("data-k", Bb);
var Cb = Ab.n > 0 || Ab.pendente > 0;
var Db = Ab.pendente ? "1º ponto marcado" : Ab.n ? Ab.n + (Ab.n === 1 ? " medida" : " medidas") : "Toque em 2 pontos";
var Eb = (!Ab.pendente && Ab.ultima) ? '<span class="v" data-a="trena-valor">' + W(Ab.ultima.valor) + (Ab.ultima.eixo ? " (" + h(Ab.ultima.eixo) + ")" : Ab.ultima.horizontal ? " (horizontal)" : "") + "</span>" : "";
zb.innerHTML = '<div class="tx">' + g("medir", 16) + " <b>" + Db + "</b>" + Eb + "</div>" +
'<button class="rvv-bt" data-a="trena-desfazer"' + (Cb ? "" : " disabled") + ">↶ Desfazer</button>" +
'<button class="rvv-bt" data-a="trena-limpar"' + (Cb ? "" : " disabled") + ">Limpar</button>" +
'<button class="rvv-bt" data-a="trena-parar" title="Parar de medir" aria-label="Parar de medir">' + g("fechar", 15) + "</button>";
}
function Z(zb) { var Ab = i("rv-load-txt"); if (Ab) Ab.textContent = zb; if (f) f.txtCarga = zb; try { if (a.PranchaVivaUI && a.PranchaVivaUI.aberto()) a.PranchaVivaUI.progresso3d(zb); } catch (Bb) {} }
function _(zb) {
var Ab = i("rv-load"); if (!Ab) { q(zb, true); return; }
Z(zb);
var Bb = Ab.children[1]; if (Bb) Bb.innerHTML = g("alerta", 34);
}
function $(zb) {
if (!zb) return;
var Ab = i("rvv-tit");
if (Ab) { Ab.querySelector("b").textContent = zb.obra || f.man.nome || "Projeto 3D"; Ab.querySelector("span").textContent = zb.empresa || ""; }
if (zb.logo) {
var Bb = '<img alt="" src="' + h(zb.logo) + '">';
if (i("rvv-logo")) i("rvv-logo").innerHTML = Bb;
if (i("rvv-load-logo")) i("rvv-load-logo").innerHTML = '<img alt="" src="' + h(zb.logo) + '" style="max-height:64px;max-width:180px;background:#fff;border-radius:8px;padding:4px">';
}
document.title = (zb.obra || f.man.nome || "Projeto 3D") + (zb.empresa ? " — " + zb.empresa : "");
}
function aa(zb) {
f.folha = zb; V(); Wa(); hb(); q("");
Ra();
if (k().painelXRAberto && k().painelXRAberto()) k().abrirXR();
var Ab = i("rvv-folha"); Ab.style.display = "block";
var Bb = "";
if (zb === "vistas") Bb = da();
else if (zb === "camadas") Bb = sa();
else if (zb === "explodir") Bb = ta();
else if (zb === "4d") Bb = wa();
else if (zb === "notas") Bb = Ca();
else if (zb === "mais") Bb = Va();
Ab.innerHTML = Bb;
if (zb === "4d") ya();
if (zb === "notas") { Fa(f._notasOffline); Da(false); }
}
function ba() {
f.folha = ""; V(); Ra();
var zb = i("rvv-folha"); if (zb) { zb.style.display = "none"; zb.innerHTML = ""; }
if (f.apontando) Ha();
}
function ca(zb) { return '<h3>' + zb + '<button class="rvv-bt" data-a="fechar-folha">' + g("fechar", 15) + '</button></h3>'; }
function da() {
var zb = (f.dados && f.dados.vistas) || [];
var Ab = ca(g("camera", 17) + " Pontos de vista");
Ab += '<div class="rvv-lin" data-a="vista-inicio"><span>' + g("alvo", 18) + '</span><div><b>Visão geral</b><small>Enquadra o projeto inteiro</small></div></div>';
if (!zb.length) Ab += '<p style="font-size:12.5px;color:#9fb2c8">Quem enviou o link não incluiu pontos de vista.</p>';
zb.forEach(function (Bb, Cb) {
Ab += '<div class="rvv-lin" data-a="vista" data-i="' + Cb + '"><span>' + g("camera", 18) + '</span><div><b>' + h(Bb.nome) + '</b>' +
(Bb.completa ? '' : '<small>só a posição da câmera</small>') + '</div></div>';
});
return Ab;
}
function ea(zb) {
var Ab = f.dados && f.dados.vistas && f.dados.vistas[zb]; if (!Ab) return;
if (k().imersivoAtivo && k().imersivoAtivo()) k().sairImersivo();
if (f.em4d) Aa();
k().tetoVisitante(null);
var Bb = k().aplicarVista(Ab) || {};
ba();
var Cb = (Bb.naoLocalizadas || []).length;
q(h(Ab.nome) + (Cb ? " — " + Cb + " peça(s) desta vista não estão neste modelo." : ""), false);
}
var fa = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", pluvial: "Águas pluviais", gas: "Gás", incendio: "Incêndio", ventilacao: "Ventilação", outros: "Outros" };
function ga() { return !!(a.RvVer && k().aparencia3d); }
function ha(zb) { return zb && typeof zb.familia === "string" ? zb.familia : ""; }
function ia(zb, Ab) { return ha(zb) || (zb && zb.nome) || (Ab && Ab.nome) || "Peça"; }
function ja(zb) {
var Ab = k().categoriaDaPeca ? (k().categoriaDaPeca(zb.uid, zb.tipo) || "outros") : "outros", Bb = String(zb.tipo || "").toUpperCase();
var Cb = Ab === "instalacoes" || /^IFC(PIPE|FLOW|SANITARY|VALVE|DUCT|CABLE|WASTE|DISTRIBUTION|TANK)/.test(Bb);
var Db = Cb ? (zb.sistema || (k().sistemaClassificar ? k().sistemaClassificar((zb.nome || "") + " " + ha(zb)) : "") || "outros") : "";
return { cat: Ab, sis: Db, inst: Cb, parede: Ab === "paredes" || /^IFCWALL/.test(Bb) };
}
function ka() {
if (!a.BimArmadura3D || !k().editarEstado) return false;
var zb = null; try { zb = k().editarEstado().estado; } catch (Ab) { return false; }
if (!zb) return false;
return [].concat(zb.fundacoes || [], zb.caixas || []).some(function (Ab) { return !!(Ab && Ab.armadura); }) ||
(zb.caixas || []).some(function (Ab) { return !!(Ab && Ab.tipoParede); });
}
function la() {
if (!ga()) return;
var zb = f.ver, Ab = zb.apar === "sistema" || zb.tags;
k().aparencia3d({});
if (k().sistema && !!(k().sistemaOn && k().sistemaOn()) !== Ab) k().sistema(Ab);
if (a.BimArmadura3D && !!a.BimArmadura3D.ligado() !== !!zb.ferro) a.BimArmadura3D.ligar(!!zb.ferro);
k().aparencia3d(a.RvVer.mapa(zb, k().elementos || [], ja));
if (k().isoMarcas) k().isoMarcas(zb.tags ? ma() : null);
}
function ma() {
if (!a.RvIsometrico || !k().editarEstado) return null;
var zb = null; try { zb = k().editarEstado().estado; } catch (Bb) { return null; }
if (!zb) return null;
var Ab = (f.niveis || []).map(function (Bb) { return { nome: Bb.nome, cota: Bb.elevacao }; });
return a.RvIsometrico.montar(zb, { niveis: Ab, sisFora: f.ver.sisFora, avaliarFam: k().avaliarFam });
}
function na() {
var zb = null; try { zb = k().editarEstado().estado; } catch (Ab) { return false; }
return !!(zb && zb.instalacoes && zb.instalacoes.trechos && zb.instalacoes.trechos.length);
}
function oa() {
var zb = null; try { zb = k().editarEstado().estado; } catch (Jb) { return; }
var Ab = [1e9, 1e9, 1e9], Bb = [-1e9, -1e9, -1e9], Cb = 0;
((zb.instalacoes && zb.instalacoes.trechos) || []).forEach(function (Jb) {
[Jb.p1, Jb.p2].forEach(function (Kb) { if (!Kb) return; Cb++; [Kb.x, Kb.y, Kb.z].forEach(function (Lb, Mb) { if (Lb < Ab[Mb]) Ab[Mb] = Lb; if (Lb > Bb[Mb]) Bb[Mb] = Lb; }); });
});
if (!Cb || !k().aplicarVista) return;
var Db = [(Ab[0] + Bb[0]) / 2, (Ab[1] + Bb[1]) / 2, (Ab[2] + Bb[2]) / 2];
var Eb = Math.max(0.8, Math.sqrt(Math.pow(Bb[0] - Ab[0], 2) + Math.pow(Bb[1] - Ab[1], 2) + Math.pow(Bb[2] - Ab[2], 2)) / 2);
var Fb = 18, Gb = Math.min(1, (a.innerWidth || 1) / (a.innerHeight || 1)), Hb = Eb / Math.sin(Fb * Math.PI / 360) / Math.max(0.4, Gb) * 0.92, Ib = Hb / Math.sqrt(3);
if (Gb < 1) Db = [Db[0], Db[1] - Eb * 0.3, Db[2]];
k().aplicarVista({ camera: { pos: [Db[0] + Ib, Db[1] + Ib, Db[2] + Ib], alvo: Db, up: [0, 1, 0], fov: Fb } });
}
function pa(zb, Ab, Bb, Cb) { return '<button class="rvv-chip' + (Cb ? ' on' : '') + '" data-a="' + zb + '" data-k="' + h(Ab) + '">' + h(Bb) + '</button>'; }
function qa(zb, Ab) { return Ab ? '<div class="rvv-rot">' + zb + '</div><div class="rvv-chips">' + Ab + '</div>' : ''; }
function ra() {
if (!ga()) return "";
var zb = f.ver, Ab = {}, Bb = {}, Cb = false;
(k().elementos || []).forEach(function (Ib) { var Jb = ja(Ib); Bb[Jb.cat] = 1; if (Jb.inst && Jb.sis) Ab[Jb.sis] = 1; if (Jb.parede) Cb = true; });
var Db = qa("Aparência", pa("ver-apar", "real", "Material real", zb.apar === "real") +
(Object.keys(Ab).length ? pa("ver-apar", "sistema", "Cor por sistema", zb.apar === "sistema") : "") + pa("ver-apar", "raiox", "Raio-X", zb.apar === "raiox"));
if (na() && k().isoMarcas && a.RvIsometrico) Db += qa("Detalhamento", pa("ver-tags", "1", "Isométrico com etiquetas e cotas", zb.tags));
if (Cb) Db += qa("Paredes", pa("ver-parede", "normal", "Como são", zb.paredes === "normal") + pa("ver-parede", "transparente", "Transparentes", zb.paredes === "transparente") + pa("ver-parede", "oculta", "Ocultas", zb.paredes === "oculta"));
var Eb = ka() ? pa("ver-ferro", "1", "Ferros por bitola", zb.ferro) : "";
if (Bb.fundacoes) Eb += pa("ver-fund", "so", "Só a fundação", zb.fund === "so") + pa("ver-fund", "oculta", "Sem a fundação", zb.fund === "oculta");
Db += qa("Ferro e fundação", Eb);
var Fb = Object.keys(Ab);
if (Fb.length > 1) Db += qa("Sistemas (toque para ligar/desligar)", Fb.map(function (Ib) { return pa("ver-sis", Ib, fa[Ib] || Ib, !zb.sisFora[Ib]); }).join(""));
var Gb = (a.BimCoresCat && a.BimCoresCat.CATEGORIAS) || [];
var Hb = Gb.filter(function (Ib) { return Bb[Ib.id]; });
if (Hb.length > 1) Db += qa("Categorias (toque para ligar/desligar)", Hb.map(function (Ib) { return pa("ver-cat", Ib.id, Ib.nome, !zb.catFora[Ib.id]); }).join(""));
return Db;
}
function sa() {
var zb = ca(g("camadas", 17) + " Ver como") +
(ga() && a.RvVer.ligado(f.ver) ? '<div style="margin-bottom:6px"><button class="rvv-bt pri" data-a="tudo">' + g("olho", 15) + ' Voltar tudo</button></div>' : '') + ra();
var Ab = k().disciplinas ? k().disciplinas() : [];
if (Ab.length > 1) {
zb += '<div class="rvv-rot">Disciplinas (toque para ligar/desligar)</div><div class="rvv-chips">';
Ab.forEach(function (Eb) { zb += '<button class="rvv-chip' + (Eb.oculta ? '' : ' on') + '" data-a="disc" data-k="' + h(Eb.chave) + '">' + h(Eb.nome) + '</button>'; });
zb += '</div>';
}
var Bb = k().pavimentos || [];
if (Bb.length > 1) {
var Cb = k().pavimentoIsolado;
zb += '<div class="rvv-rot">Pavimento</div><div class="rvv-chips"><button class="rvv-chip' + (Cb ? '' : ' on') + '" data-a="pav" data-k="">Todos</button>';
Bb.forEach(function (Eb) { zb += '<button class="rvv-chip' + (Cb === Eb.nome ? ' on' : '') + '" data-a="pav" data-k="' + h(Eb.nome) + '">' + h(Eb.nome) + '</button>'; });
zb += '</div>';
}
var Db = f.corte == null ? 100 : f.corte;
zb += '<div class="rvv-rot">Cortar a altura (ver por dentro): <b data-a="corte-v">' + (Db >= 100 ? "inteiro" : Db + "%") + '</b></div>' +
'<input type="range" min="0" max="100" value="' + Db + '" data-a="corte" style="width:100%;accent-color:#22c55e">';
zb += '<div style="margin-top:12px"><button class="rvv-bt" data-a="tudo">' + g("olho", 15) + ' Voltar tudo</button></div>';
return zb;
}
function ta() {
var zb = k().explodirInfo ? k().explodirInfo() : { modos: [], motivo: "" }, Ab = k().explodirEstado ? k().explodirEstado() : null;
var Bb = ca(g("camadas", 17) + " Explodir");
if (!zb.modos.length) return Bb + '<p style="font-size:12.5px;color:#9fb2c8">' + h(zb.motivo || "Este modelo não traz o que explodir.") + '</p>';
Bb += '<div class="rvv-rot">Modo (toque para explodir)</div><div class="rvv-chips">';
zb.modos.forEach(function (Cb) { Bb += '<button class="rvv-chip' + (Ab && Ab.ativo && Ab.modo === Cb.id ? ' on' : '') + '" data-a="exp-modo" data-k="' + h(Cb.id) + '">' + h(Cb.nome) + '</button>'; });
Bb += '</div><div style="display:flex;gap:6px;margin:10px 0;flex-wrap:wrap"><button class="rvv-bt" data-a="exp-montar">' + g("voltar", 15) + ' Montar</button>' +
'<button class="rvv-bt' + (Ab && Ab.cotas ? ' on' : '') + '" data-a="exp-cotas">' + g("medir", 15) + ' Cotas</button></div>' +
'<p style="font-size:11px;color:#8fa3b8">' + (zb.auto ? 'O arquivo não traz afastamentos: os pavimentos se afastam uns dos outros. ' : '') + 'Toque numa peça para ver a marca, a seção, os furos e a ficha.</p>';
return Bb;
}
function ua() {
var zb = document.querySelector('#rvv-barra [data-f="explodir"]'); if (!zb) return false;
var Ab = k().explodirInfo ? k().explodirInfo() : null, Bb = !!(Ab && Ab.modos && Ab.modos.length);
zb.hidden = !Bb; return Bb;
}
function va(zb) {
var Ab = i("rvv-ficha"); if (Ab) Ab.remove();
var Bb = document.createElement("div"); Bb.id = "rvv-ficha";
Bb.innerHTML = '<div class="topo"><b>' + h(zb.rotulo) + '</b><button class="rvv-bt" data-fi="menos" aria-label="Afastar">−</button><button class="rvv-bt" data-fi="mais" aria-label="Aproximar">+</button>' +
'<button class="rvv-bt" data-fi="ajustar">Ajustar</button><button class="rvv-bt pri" data-fi="fechar">Fechar</button></div><div class="palco"><img alt=""></div><div class="erro" hidden></div>';
i("rvfull").appendChild(Bb);
var Cb = Bb.querySelector(".palco"), Db = Bb.querySelector("img"), Eb = Bb.querySelector(".erro"), Fb = { s: 1, tx: 0, ty: 0 };
function Gb() { Db.style.transform = "translate(" + Fb.tx + "px," + Fb.ty + "px) scale(" + Fb.s + ")"; }
function Hb() {
if (!Db.naturalWidth) return;
var Kb = Math.min(Cb.clientWidth / Db.naturalWidth, Cb.clientHeight / Db.naturalHeight, 1) || 1;
Fb.s = Kb; Fb.tx = (Cb.clientWidth - Db.naturalWidth * Kb) / 2; Fb.ty = (Cb.clientHeight - Db.naturalHeight * Kb) / 2; Gb();
}
function Ib(Kb, Lb, Mb) { var Nb = Math.max(0.05, Math.min(12, Fb.s * Kb)), Ob = Nb / Fb.s; Fb.tx = Lb - (Lb - Fb.tx) * Ob; Fb.ty = Mb - (Mb - Fb.ty) * Ob; Fb.s = Nb; Gb(); }
Db.onload = Hb;
Db.onerror = function () {
Eb.innerHTML = "<b>Não consegui abrir a ficha pela rede.</b><br>" + h(zb.titulo) + (zb.pagina ? ", página " + h(zb.pagina) : "") + ". Confira a conexão e tente de novo.";
Eb.hidden = false;
};
Db.src = zb.url;
Bb.addEventListener("click", function (Kb) {
var Lb = Kb.target.closest("[data-fi]"); if (!Lb) return; var Mb = Lb.getAttribute("data-fi");
if (Mb === "fechar") Bb.remove(); else if (Mb === "ajustar") Hb();
else Ib(Mb === "mais" ? 1.4 : 1 / 1.4, Cb.clientWidth / 2, Cb.clientHeight / 2);
});
Cb.addEventListener("wheel", function (Kb) { Kb.preventDefault(); var Lb = Cb.getBoundingClientRect(); Ib(Kb.deltaY < 0 ? 1.2 : 1 / 1.2, Kb.clientX - Lb.left, Kb.clientY - Lb.top); }, { passive: false });
var Jb = null;
Cb.addEventListener("pointerdown", function (Kb) { Jb = { x: Kb.clientX, y: Kb.clientY, tx: Fb.tx, ty: Fb.ty }; try { Cb.setPointerCapture(Kb.pointerId); } catch (Lb) {} });
Cb.addEventListener("pointermove", function (Kb) { if (!Jb) return; Fb.tx = Jb.tx + Kb.clientX - Jb.x; Fb.ty = Jb.ty + Kb.clientY - Jb.y; Gb(); });
Cb.addEventListener("pointerup", function () { Jb = null; });
}
function wa() {
var zb = f.simCel; if (!zb) return ca("Obra no tempo") + '<p>Este link não trouxe cronograma.</p>';
var Ab = ca(g("calendario", 17) + " Obra no tempo");
Ab += '<div style="font-size:13px;margin-bottom:6px"><b data-a="4d-data"></b> <span data-a="4d-dia" style="color:#9fb2c8"></span></div>';
Ab += '<input type="range" min="0" max="' + (zb.eixo.dias.length - 1) + '" value="' + f.dia4d + '" data-a="4d-slider" style="width:100%;accent-color:#f59e0b">';
Ab += '<div style="display:flex;gap:6px;margin:8px 0;flex-wrap:wrap"><button class="rvv-bt" data-a="4d-play">' + g("avancar", 15) + ' Animar</button>' +
'<button class="rvv-bt" data-a="4d-hoje">Hoje</button>' +
'<button class="rvv-bt' + (f.op4d.futuro === "fantasma" ? " on" : "") + '" data-a="4d-fantasma">Mostrar o que falta (fantasma)</button>' +
'<button class="rvv-bt" data-a="4d-sair">Sair do 4D</button></div>';
Ab += '<div data-a="4d-leg" style="font-size:12px;line-height:1.6"></div>';
if (zb.naoLocalizadas) Ab += '<p style="font-size:11px;color:#f0b94a">' + zb.naoLocalizadas + ' peça(s) do cronograma não estão neste modelo.</p>';
Ab += '<p style="font-size:11px;color:#8fa3b8">As cores seguem o cronograma de quem enviou: âmbar = em execução, roxo = no caminho crítico, vermelho = atrasado; sem cor = pronto.</p>';
Ab += '<div class="rvv-rot">Cronograma — etapas no dia escolhido</div><div data-a="4d-etapas"></div>';
return Ab;
}
function xa(zb, Ab) {
var Bb = a.BIM4DSim, Cb = (zb.atividades || []).filter(function (Eb) { return Eb && !Eb.sub && !Eb.estimado && Eb.inicio; })
.slice().sort(function (Eb, Fb) { return Eb.inicio < Fb.inicio ? -1 : Eb.inicio > Fb.inicio ? 1 : 0; }).slice(0, 80);
if (!Cb.length) return '<p style="font-size:12px;color:#9fb2c8">O cronograma deste link não tem etapas com data.</p>';
var Db = { execucao: "#f59e0b", atrasado: "#ef4444", concluido: "#22c55e", futuro: "#64748b" };
return Cb.map(function (Eb) {
var Fb = (Ab && Ab.porAtv && Ab.porAtv[Eb.id]) || {}, Gb = Fb.pctReal != null ? Fb.pctReal : Fb.pctPlan;
return '<div style="display:flex;gap:8px;align-items:flex-start;padding:6px 2px;border-bottom:1px solid #1d3550;font-size:12px">' +
'<span style="flex:none;width:9px;height:9px;border-radius:50%;margin-top:4px;background:' + (Db[Fb.estado] || "#64748b") + '"></span>' +
'<div style="min-width:0;flex:1"><b>' + h(Eb.nome) + '</b>' + (Eb.marco ? ' <span style="color:#a78bfa">(marco)</span>' : '') +
'<small style="display:block;color:#8fa3b8">' + h(Bb.br(Eb.inicio)) + (Eb.termino && Eb.termino !== Eb.inicio ? ' a ' + h(Bb.br(Eb.termino)) : '') +
' · ' + h(Bb.ROTULO[Fb.estado] || Fb.estado || "") + (Gb != null && isFinite(Gb) ? ' · ' + Math.round(Gb * 100) + '%' + (Fb.pctReal != null ? ' feito' : ' previsto') : '') + '</small></div></div>';
}).join("");
}
function ya() { f.em4d = true; za(); }
function za() {
var zb = f.simCel; if (!zb || !a.BIM4DSim) return;
var Ab = a.BIM4DSim, Bb = zb.eixo.dias[Math.max(0, Math.min(zb.eixo.dias.length - 1, f.dia4d))].data;
var Cb = Ab.estadoEm(zb, Bb), Db = Ab.cena(zb, Cb, f.op4d);
f.est4d = Cb;
k().aplicar4DSim({ ocultos: Db.ocultos, pinturas: Db.pinturas });
var Eb = i("rvv-folha"); if (!Eb) return;
var Fb = function (Gb) { return Eb.querySelector('[data-a="' + Gb + '"]'); };
if (Fb("4d-data")) Fb("4d-data").textContent = Cb.br || Bb;
if (Fb("4d-dia")) Fb("4d-dia").textContent = (Cb.diaSemana || "") + (Cb.motivoNaoUtil ? " · " + Cb.motivoNaoUtil : "");
if (Fb("4d-leg")) Fb("4d-leg").innerHTML = (Db.legenda || []).map(function (Gb) {
return '<span style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;background:' + (Gb.cor || "#e5e7eb") + '"></span>' + h(Gb.rotulo) + ': <b>' + Gb.n + '</b>';
}).join("<br>") + (Cb.marcos && Cb.marcos.length ? '<br>' + Cb.marcos.map(function (Gb) { return (Gb.atingido ? "✓ " : "◇ ") + h(Gb.nome); }).join(" · ") : "");
if (Fb("4d-etapas")) Fb("4d-etapas").innerHTML = xa(zb, Cb);
}
function Aa() {
f.em4d = false; if (f.play) { clearInterval(f.play); f.play = 0; }
if (k().mostrarTudo) k().mostrarTudo();
}
function Ba() {
var zb = f.simCel; if (!zb) return 0;
var Ab = new Date(), Bb = Ab.getFullYear() + "-" + ("0" + (Ab.getMonth() + 1)).slice(-2) + "-" + ("0" + Ab.getDate()).slice(-2);
var Cb = zb.eixo.idx && zb.eixo.idx[Bb]; if (Cb != null) return Cb;
return Bb < zb.eixo.dias[0].data ? 0 : zb.eixo.dias.length - 1;
}
function Ca() {
var zb = ca(g("nota", 17) + " Apontamentos de campo");
zb += '<button class="rvv-bt pri" data-a="nota-nova" style="width:100%;justify-content:center;padding:11px">' + g("mais", 16) + ' Novo apontamento (toque no modelo)</button>';
zb += '<p style="font-size:11.5px;color:#8fa3b8;margin:8px 0">Quem tem este link vê os apontamentos. Eles vão para a obra de quem enviou.</p>';
zb += '<div data-a="notas-lista"><p style="font-size:12.5px;color:#9fb2c8">Carregando…</p></div>';
return zb;
}
function Da(zb) {
var Ab = f.token;
return Promise.all([t(s("/rv/notas/" + Ab), "/rv/notas/" + Ab).catch(function () { return null; }), I(Ab)]).then(function (Bb) {
if (!f || f.token !== Ab) return;
var Cb = Bb[0];
if (Cb) f.notas = Cb.notas || [];
f._notasOffline = !Cb || !!Cb._offline;
var Db = {}; (f.notas || []).forEach(function (Eb) { if (Eb.cid) Db[Eb.cid] = 1; });
f.fila = (Bb[1] || []).filter(function (Eb) { if (Db[Eb.nota.cid]) { H(Ab, Eb.nota.cid); return false; } return true; });
Q();
if (!zb) Fa(f._notasOffline);
});
}
function Ea() {
var zb = { problema: 0xdc2626, duvida: 0x2563eb, obs: 0xf59e0b, revisao: 0x7c3aed };
k().pinos((f.notas || []).map(function (Ab, Bb) {
return { id: Ab.id, p: Ab.ponto, rotulo: String(Bb + 1), cor: zb[Ab.tipo] || 0xf59e0b };
}).concat((f.fila || []).map(function (Ab) {
return { id: "fila-" + Ab.nota.cid, p: Ab.nota.ponto, rotulo: "…", cor: Ab.erro ? 0xdc2626 : 0x64748b };
})));
}
function Fa(zb) {
var Ab = document.querySelector('#rvv-folha [data-a="notas-lista"]'); if (!Ab) return;
var Bb = f.notas || [], Cb = f.fila || [];
var Db = zb ? '<p style="font-size:11.5px;color:#f0b94a">Sem internet: mostrando o que este aparelho guardou.</p>' : "";
var Eb = Cb.filter(function (Fb) { return !Fb.erro; }).length;
if (Eb) Db += '<div class="rvv-fila" data-a="fila-aviso"><b>' + Eb + (Eb === 1 ? ' apontamento guardado' : ' apontamentos guardados') + ' neste aparelho</b> — ' + (Eb === 1 ? 'vai' : 'vão') + ' sozinho' + (Eb === 1 ? '' : 's') + ' quando o sinal voltar, com este link aberto. ' +
'<button class="rvv-bt" data-a="fila-enviar" style="margin-top:6px">' + g("ciclo", 14) + ' Tentar agora</button></div>';
Cb.forEach(function (Fb) {
var Gb = Fb.nota;
Db += '<div class="rvv-lin" data-a="fila-ir" data-cid="' + h(Gb.cid) + '"><b style="width:28px;text-align:center">' + g(Fb.erro ? "alerta" : "relogio", 18) + '</b>' +
'<div style="min-width:0"><b>' + h(j().rotuloTipo(Gb.tipo)) + '</b> — ' + h(Gb.texto) +
'<small' + (Fb.erro ? ' style="color:#fca5a5"' : '') + '>' + (Fb.erro ? 'Não enviado: ' + h(Fb.erro) : 'Esperando sinal · guardado ' + h(j().tempoRelativo(Fb.guardado))) + (Gb.foto ? ' · com foto' : '') + '</small>' +
(Fb.erro ? '<button class="rvv-bt" data-a="fila-descartar" data-cid="' + h(Gb.cid) + '" style="margin-top:6px">' + g("lixeira", 14) + ' Descartar</button>' : '') + '</div></div>';
});
if (!Bb.length && !Cb.length) Db += '<p style="font-size:12.5px;color:#9fb2c8">Nenhum apontamento ainda.</p>';
Bb.forEach(function (Fb, Gb) {
Db += '<div class="rvv-lin" data-a="nota-ir" data-i="' + Gb + '">' +
(Fb.foto ? '<img class="rvv-nota-foto" alt="" src="' + h(s("/rv/nf/" + f.token + "/" + Fb.id)) + '">' : '<b style="width:28px;text-align:center">' + (Gb + 1) + '</b>') +
'<div style="min-width:0"><b>' + (Gb + 1) + '. ' + h(j().rotuloTipo(Fb.tipo)) + '</b> — ' + h(Fb.texto) +
'<small>' + h(Fb.autor) + ' · ' + h(j().tempoRelativo(Fb.criado)) + (Fb.elemento ? ' · ' + h(Fb.elemento) : '') + '</small>' +
(Fb.tipo === "revisao" ? '<small style="color:' + (Fb.situacao === "recusada" ? '#fca5a5' : Fb.situacao === "pendente" || !Fb.situacao ? '#fcd34d' : '#86efac') + '">Situação: <b>' + h(j().rotuloSituacao(Fb.situacao)) + '</b>' + (Fb.resposta ? ' — ' + h(Fb.resposta) : '') + '</small>' : '') + '</div></div>';
});
Ab.innerHTML = Db;
}
function Ga() {
if (f.medindo) X(false);
f.apontando = true;
var zb = i("rvv-folha"); if (zb) zb.style.display = "none";
q("Toque no ponto do modelo onde fica o apontamento.", false);
k().aoTocar(function (Ab) {
if (!f.apontando) return;
if (!Ab) { q("Toque em cima de uma peça do modelo.", true); Ga(); return; }
Ia(Ab);
});
}
function Ha() { f.apontando = false; if (k().aoTocar) k().aoTocar(null); }
function Ia(zb) {
f.apontando = false; q("");
var Ab = Ua();
var Bb = i("rvv-folha"); Bb.style.display = "block"; f.folha = "notas"; V();
var Cb = j().TIPOS_NOTA.map(function (Db, Eb) { return '<button class="rvv-chip' + (Eb === 0 ? ' on' : '') + '" data-a="nota-tipo" data-k="' + Db.id + '">' + h(Db.rotulo) + '</button>'; }).join("");
Bb.innerHTML = ca(g("nota", 17) + " Novo apontamento") +
(zb.nome ? '<div style="font-size:12.5px;color:#9fb2c8;margin-bottom:6px">Em: <b>' + h(zb.nome) + '</b></div>' : '') +
'<div class="rvv-chips">' + Cb + '</div>' +
'<textarea class="rvv-inp" data-a="nota-texto" rows="3" maxlength="1000" placeholder="O que você viu? (ex.: fissura na viga, cano passando aqui)"></textarea>' +
'<div class="rvv-rot">Foto (opcional)</div>' +
'<label class="rvv-bt" style="justify-content:center;padding:10px 14px">' + g("camera", 16) + ' <span data-a="nota-foto-rot">Tirar ou escolher foto</span>' +
'<input type="file" accept="image/*" capture="environment" data-a="nota-foto" style="display:none"></label>' +
'<img data-a="nota-foto-prev" alt="" style="display:none;max-height:90px;border-radius:8px;margin-top:8px">' +
'<div class="rvv-rot">Seu nome</div><input class="rvv-inp" data-a="nota-autor" maxlength="60" value="' + h(Ab.nome || "") + '" placeholder="Como quem enviou vai te identificar">' +
'<div style="font-size:11px;color:#8fa3b8;margin-top:8px;line-height:1.4">O texto, a foto e o seu nome ficam com quem enviou o link e com quem tem o link, e são apagados quando o link vence. <a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a></div>' +
'<div style="display:flex;gap:8px;margin-top:12px"><button class="rvv-bt pri" data-a="nota-enviar" style="flex:1;justify-content:center;padding:11px">' + g("enviar", 16) + ' Enviar</button><button class="rvv-bt" data-a="fechar-folha">Cancelar</button></div>';
f.notaPt = zb; f.notaTipo = "obs"; f.notaCid = "";
k().pinos((f.notas || []).map(function (Db, Eb) { return { id: Db.id, p: Db.ponto, rotulo: String(Eb + 1) }; }).concat([{ id: "novo", p: zb.p, rotulo: "novo", cor: 0x22c55e }]));
}
var Ja = 0.05;
function Ka() {
var zb = f.pecaTocada; if (!zb || !zb.p || !zb.p.uid) return;
var Ab = k().apoiarCaixa([zb.p.uid]); if (!Ab) return q("Não achei a peça na tela. Toque nela de novo.", true);
Wa(); ba(); n();
var Bb = ia(zb.el, zb.p);
f.rev = { pt: { p: [(Ab.min[0] + Ab.max[0]) / 2, (Ab.min[1] + Ab.max[1]) / 2, (Ab.min[2] + Ab.max[2]) / 2], chave: (zb.el && zb.el.chave) || "", nome: Bb },
uid: zb.p.uid, nome: Bb, acao: "mudar", desloc: null, texto: "", autor: "" };
f.notaCid = "";
Na();
}
function La() {
var zb = f.rev; if (!k().revisaoFantasma) return null;
if (!zb) return k().revisaoFantasma(null);
if (zb.acao === "outra") return k().revisaoFantasma(null);
return k().revisaoFantasma({ uids: [zb.uid], acao: zb.acao, desloc: zb.desloc, rotulo: zb.acao === "mudar" ? (zb.desloc ? j().textoDeslocamento(zb.desloc) || "mesmo lugar" : "") : j().rotuloAcao(zb.acao) });
}
function Ma() {
var zb = i("rvv-folha"), Ab = zb && zb.querySelector('[data-a="nota-texto"]'), Bb = zb && zb.querySelector('[data-a="nota-autor"]');
if (f.rev && Ab) f.rev.texto = Ab.value; if (f.rev && Bb) f.rev.autor = Bb.value;
}
function Na() {
var zb = f.rev; if (!zb) return;
var Ab = Ua(), Bb = i("rvv-folha"); Bb.style.display = "block"; f.folha = "notas"; V();
var Cb = ca(g("ciclo", 17) + " Pedir revisão") +
'<div style="font-size:12.5px;color:#9fb2c8;margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Em: <b>' + h(zb.nome) + '</b></div>';
function Db(Gb, Hb) { return '<button class="rvv-bt" data-a="rev-seta" data-k="' + Gb + '" style="justify-content:center">' + Hb + '</button>'; }
if (!zb.passo2) {
var Eb = j().ACOES_REVISAO.map(function (Gb) { return '<button class="rvv-chip' + (Gb.id === zb.acao ? ' on' : '') + '" data-a="rev-acao" data-k="' + Gb.id + '">' + h(Gb.rotulo) + '</button>'; }).join("");
var Fb = zb.acao !== "mudar" ? "" : '<div style="margin:8px 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button class="rvv-bt' + (zb.desloc ? '' : ' pri') + '" data-a="rev-tocar">' + g("alvo", 14) + (zb.desloc ? ' Outro lugar' : ' Tocar no lugar novo') + '</button>' +
(zb.desloc ? '<span style="font-size:12.5px;color:#cbd8e6">Lugar novo: <b>' + h(j().textoDeslocamento(zb.desloc) || "mesmo lugar") + '</b></span>' : '') + '</div>' +
(zb.desloc ? '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">' + Db("esq", "◀ esquerda") + Db("longe", "▲ longe") + Db("dir", "direita ▶") + Db("desce", "descer") + Db("perto", "▼ perto") + Db("sobe", "subir") + '</div>' : '');
Bb.innerHTML = Cb + '<div class="rvv-chips">' + Eb + '</div>' + Fb +
'<div style="display:flex;gap:8px;margin-top:10px"><button class="rvv-bt pri" data-a="rev-continuar" style="flex:1;justify-content:center;padding:11px">Continuar ' + g("avancar", 15) + '</button><button class="rvv-bt" data-a="rev-cancelar">Cancelar</button></div>';
} else {
Bb.innerHTML = Cb +
'<div style="font-size:13px;margin-bottom:6px"><b>' + h(j().textoRevisao({ acao: zb.acao, desloc: zb.desloc })) + '</b></div>' +
'<textarea class="rvv-inp" data-a="nota-texto" rows="2" maxlength="1000" placeholder="Explique o que você quer (opcional)">' + h(zb.texto) + '</textarea>' +
(l() ? '<div style="font-size:11.5px;color:#8fa3b8;margin-top:8px">Para anexar foto, saia da realidade aumentada e toque na peça.</div>' :
'<div class="rvv-rot">Foto (opcional)</div>' +
'<label class="rvv-bt" style="justify-content:center;padding:10px 14px">' + g("camera", 16) + ' <span data-a="nota-foto-rot">Tirar ou escolher foto</span>' +
'<input type="file" accept="image/*" capture="environment" data-a="nota-foto" style="display:none"></label>' +
'<img data-a="nota-foto-prev" alt="" style="display:none;max-height:90px;border-radius:8px;margin-top:8px">') +
'<div class="rvv-rot">Seu nome</div><input class="rvv-inp" data-a="nota-autor" maxlength="60" value="' + h(zb.autor || Ab.nome || "") + '" placeholder="Como quem enviou vai te identificar">' +
'<div style="font-size:11px;color:#8fa3b8;margin-top:8px;line-height:1.4">O pedido, a foto e o seu nome vão para quem enviou o link. Nada muda no projeto sem a aprovação de quem projeta. <a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a></div>' +
'<div style="display:flex;gap:8px;margin-top:12px"><button class="rvv-bt pri" data-a="rev-enviar" style="flex:1;justify-content:center;padding:11px">' + g("enviar", 16) + ' Enviar pedido</button><button class="rvv-bt" data-a="rev-voltar">Voltar</button></div>';
}
La();
}
function Oa() {
Ma();
var zb = i("rvv-folha"); if (zb) zb.style.display = "none";
f.apontando = true;
q("Toque no lugar onde a peça deve ficar.", false);
k().aoTocar(function (Ab) {
if (!f.apontando || !f.rev) return;
f.apontando = false;
if (!Ab) { q("Toque em cima do chão, de uma parede ou de uma peça.", true); return Oa(); }
var Bb = k().apoiarCaixa([f.rev.uid]); if (!Bb) return;
var Cb = [Ab.p[0] - (Bb.min[0] + Bb.max[0]) / 2, 0, Ab.p[2] - (Bb.min[2] + Bb.max[2]) / 2];
f.rev.desloc = Cb.map(function (Db) { return Math.round(Db * 100) / 100; });
q(""); Na(); Pa(Bb, f.rev.desloc);
});
}
function Pa(zb, Ab) {
if (l()) return;
var Bb = [(zb.min[0] + zb.max[0]) / 2 + Ab[0] / 2, (zb.min[1] + zb.max[1]) / 2, (zb.min[2] + zb.max[2]) / 2 + Ab[2] / 2];
var Cb = Math.max(1.4, Math.abs(Ab[0]), Math.abs(Ab[2]));
k().aplicarVista({ camera: { pos: [Bb[0], Bb[1] + Cb * 3.4, Bb[2] + Cb * 2.6], alvo: [Bb[0], Bb[1], Bb[2] + Cb * 0.75], up: [0, 1, 0], fov: 50, orto: false } });
}
function Qa(zb) {
var Ab = f.rev; if (!Ab || !Ab.desloc) return;
Ma();
var Bb = null; try { Bb = k().estadoVista && k().estadoVista().camera; } catch (Hb) {}
var Cb = Bb ? Bb.alvo[0] - Bb.pos[0] : 0, Db = Bb ? Bb.alvo[2] - Bb.pos[2] : -1;
var Eb = Math.abs(Cb) > Math.abs(Db) ? [Cb > 0 ? 1 : -1, 0, 0] : [0, 0, Db > 0 ? 1 : -1], Fb = [-Eb[2], 0, Eb[0]];
var Gb = zb === "longe" ? Eb : zb === "perto" ? [-Eb[0], 0, -Eb[2]] : zb === "dir" ? Fb : zb === "esq" ? [-Fb[0], 0, -Fb[2]] : zb === "sobe" ? [0, 1, 0] : [0, -1, 0];
Ab.desloc = Ab.desloc.map(function (Hb, Ib) { return Math.round((Hb + Gb[Ib] * Ja) * 100) / 100; });
Na();
}
function Ra() {
if (f.rev && f.apontando) { f.apontando = false; if (k().aoTocar) k().aoTocar(null); }
f.rev = null;
if (k().revisaoFantasma) k().revisaoFantasma(null);
}
function Sa(zb) {
return new Promise(function (Ab, Bb) {
if (!zb) return Ab("");
var Cb = new FileReader();
Cb.onerror = function () { Bb(new Error("não consegui ler a foto")); };
Cb.onload = function () {
var Db = new Image();
Db.onerror = function () { Bb(new Error("a foto não abriu")); };
Db.onload = function () {
var Eb = 1280, Fb = Math.min(1, Eb / Math.max(Db.width, Db.height)), Gb = document.createElement("canvas");
Gb.width = Math.round(Db.width * Fb); Gb.height = Math.round(Db.height * Fb);
Gb.getContext("2d").drawImage(Db, 0, 0, Gb.width, Gb.height);
var Hb = 0.72, Ib = Gb.toDataURL("image/jpeg", Hb);
while (Ib.length * 0.75 > j().MAX_FOTO && Hb > 0.3) { Hb -= 0.12; Ib = Gb.toDataURL("image/jpeg", Hb); }
if (Ib.length * 0.75 > j().MAX_FOTO) { Gb.width = Math.round(Gb.width / 2); Gb.height = Math.round(Gb.height / 2); Gb.getContext("2d").drawImage(Db, 0, 0, Gb.width, Gb.height); Ib = Gb.toDataURL("image/jpeg", 0.6); }
Ab(Ib);
};
Db.src = Cb.result;
};
Cb.readAsDataURL(zb);
});
}
function Ta() {
var zb = i("rvv-folha"), Ab = function (Jb) { return zb.querySelector('[data-a="' + Jb + '"]'); };
var Bb = f.rev;
var Cb = Ab("nota-foto");
var Db = Ab("nota-texto").value, Eb = Ab("nota-autor").value, Fb = Cb && Cb.files && Cb.files[0];
var Gb = Ab(Bb ? "rev-enviar" : "nota-enviar"); Gb.disabled = true; Gb.textContent = "Enviando…";
var Hb = f.token, Ib = null;
Sa(Fb).then(function (Jb) {
var Kb = Bb ? Bb.pt : f.notaPt;
if (!f.notaCid) f.notaCid = C();
Ib = { texto: Db, autor: Eb, tipo: f.notaTipo, ponto: Kb.p, elemento: Kb.nome || "",
chave: Kb.chave ? j().traduzir(Kb.chave, f.inverso) : "", foto: Jb, cid: f.notaCid };
if (Bb) {
Ib.tipo = "revisao"; Ib.revisao = { acao: Bb.acao, desloc: Bb.acao === "mudar" ? Bb.desloc : null };
if (String(Ib.texto).trim().length < 2) Ib.texto = j().textoRevisao(Ib.revisao);
}
var Lb = j().validarNota(Ib);
if (Lb) throw new Error(Lb);
Ua({ nome: String(Eb).trim() });
return K(Hb, Ib);
}).then(function (Jb) {
if (Jb.ok) {
f.notaCid = "";
if (Bb) Ra();
aa("notas");
q(Bb ? "Pedido de revisão enviado. A resposta aparece aqui, em Apontar." : "Apontamento enviado. Quem compartilhou o projeto vai ver na obra.", false);
return;
}
if (!Jb.temporario) throw new Error(Jb.erro);
var Kb = { nota: Ib, guardado: Date.now() };
return G(Hb, Kb).then(function () {
f.notaCid = "";
if (Bb) Ra();
f.fila = (f.fila || []).filter(function (Lb) { return Lb.nota.cid !== Ib.cid; }).concat([Kb]);
Q();
aa("notas");
q(Jb.rede ? "Sem sinal: o apontamento ficou guardado neste aparelho e vai sozinho quando a internet voltar, com este link aberto."
: "Não deu para confirmar o envio (" + Jb.erro + "): o apontamento ficou guardado neste aparelho e vai sozinho na próxima tentativa.", false);
N = 15000; O(N);
}, function () {
throw new Error("Sem sinal agora, e este navegador não deixou guardar o apontamento no aparelho. Tente de novo quando tiver sinal (o texto continua aqui).");
});
}).catch(function (Jb) {
Gb.disabled = false; Gb.innerHTML = g("enviar", 16) + " Enviar";
q(Jb.message, true);
});
}
function Ua(zb) {
var Ab = {}; try { Ab = JSON.parse(localStorage.getItem("orcapro:rv:guest") || "{}"); } catch (Cb) {}
if (zb) { for (var Bb in zb) if (zb[Bb]) Ab[Bb] = zb[Bb]; try { localStorage.setItem("orcapro:rv:guest", JSON.stringify(Ab)); } catch (Cb) {} }
return Ab;
}
function Va() {
var zb = ca(g("mais", 17) + " Mais");
if (f.ativo) zb += '<div class="rvv-lin" data-a="ativo-abrir"><span>' + g("etiqueta", 18) + '</span><div><b>Ficha do equipamento</b><small>O da etiqueta que você leu</small></div></div>';
zb += '<div class="rvv-lin" data-a="enquadrar"><span>' + g("alvo", 18) + '</span><div><b>Enquadrar o projeto</b></div></div>';
zb += '<div class="rvv-lin" data-a="reuniao"><span>' + g("pessoas", 18) + '</span><div><b>Reunião no modelo</b><small>Todos com este link se veem dentro do projeto</small></div></div>';
var Ab = f.man || {};
if (f.placa) {
var Bb = sb();
zb += '<div class="rvv-rot">Placa da obra</div><div style="font-size:12.5px;line-height:1.5;color:#cbd8e6">Você entrou como <b>' + h(Bb.nome || "visitante") + '</b>.' +
'<br><button class="rvv-bt" data-a="placa-sair" style="margin-top:8px">' + g("voltar", 15) + ' Sair deste aparelho</button>' +
'<div style="font-size:11px;color:#8fa3b8;margin-top:4px">Para celular emprestado: apaga a senha, o cadastro e o modelo guardados aqui.</div></div>';
}
zb += '<div class="rvv-rot">Sobre este link</div><div style="font-size:12.5px;line-height:1.5;color:#cbd8e6">' +
(f.dados && f.dados.marca && f.dados.marca.empresa ? 'Enviado por <b>' + h(f.dados.marca.empresa) + '</b><br>' : '') +
(Ab.expira ? 'Vale até ' + new Date(Ab.expira).toLocaleDateString("pt-BR") + ' às ' + new Date(Ab.expira).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + '<br>' : '') +
(f.guardado ? g("check", 13) + ' Guardado neste aparelho: abre sem internet até vencer.' : 'Ainda não guardado neste aparelho para uso sem internet.') +
'<br><a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a></div>';
return zb;
}
function Wa() { var zb = i("rvv-card"); if (zb) { zb.style.display = "none"; zb.innerHTML = ""; } }
function Xa(zb) {
if (f.apontando) return;
try { if (a.PranchaVivaUI && a.PranchaVivaUI.aberto()) return; } catch (Ob) {}
q("");
if (!zb) { Wa(); return; }
ba(); hb();
n();
var Ab = null, Bb = k().elementos || [];
for (var Cb = 0; Cb < Bb.length; Cb++) if (Bb[Cb].uid === zb.uid) { Ab = Bb[Cb]; break; }
var Db = (Ab && Ab.qto) || zb.qto || {};
var Eb = [];
function Fb(Ob, Pb) { if (Pb != null && Pb !== "") Eb.push('<tr><td>' + Ob + '</td><td>' + h(Pb) + '</td></tr>'); }
Fb("Tipo", (Ab && Ab.nome) || zb.tipo);
var Gb = ha(Ab) || (Ab && Ab.nome) || zb.nome || "";
var Hb = ha(Ab) || (typeof zb.familia === "string" ? zb.familia : "");
if (Hb && Hb !== Gb) Fb("Família", Hb);
Fb("Disciplina", Ab && Ab.disciplina ? Ab.disciplina.charAt(0).toUpperCase() + Ab.disciplina.slice(1) : "");
Fb("Pavimento", Ab && Ab.pavimento);
Fb("Etapa", (Ab && Ab.etapa) || zb.etapa);
Fb("Fase", (Ab && Ab.fase) || zb.fase);
if (Db.comprimento > 0) Fb("Comprimento", Db.comprimento.toFixed(2).replace(".", ",") + " m");
if (Db.area > 0) Fb("Área", Db.area.toFixed(2).replace(".", ",") + " m²");
if (Db.volume > 0) Fb("Volume", Db.volume.toFixed(3).replace(".", ",") + " m³");
if (f.em4d && f.est4d && f.simCel) {
var Ib = null; (f.simCel.elementos || []).forEach(function (Ob) { if (Ob.id === zb.uid) Ib = Ob; });
var Jb = Ib && Ib.atv != null && f.simCel.porId[Ib.atv] != null ? f.simCel.atividades[f.simCel.porId[Ib.atv]] : null;
if (Jb) { var Kb = f.est4d.porAtv[Jb.id]; Fb("Cronograma", Jb.nome + " · " + (a.BIM4DSim.ROTULO[Kb && Kb.estado] || (Kb && Kb.estado) || "") + " (" + a.BIM4DSim.br(Jb.inicio) + " a " + a.BIM4DSim.br(Jb.termino) + ")"); }
}
var Lb = null;
try { var Mb = Ab && k().dadosPeca ? k().dadosPeca(Ab.uid) : null; Lb = Mb && a.PranchaViva && a.PranchaViva.volInfo ? a.PranchaViva.volInfo(Mb) : null; } catch (Ob) { Lb = null; }
if (Lb) {
Fb("Marca", Lb.marca); Fb("Seção", Lb.secao); Fb("Comprimento da peça", Lb.comprimentoTxt);
Fb("Furos", String(Lb.nFuros)); Fb("Ligações", Lb.ligacoes.map(function (Ob) { return Ob.codigo + (Ob.tipo ? " (" + Ob.tipo + ")" : ""); }).join("; "));
}
f.pecaTocada = { p: zb, el: Ab, vol: Lb };
var Nb = i("rvv-card");
Nb.innerHTML = '<div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;margin-bottom:6px"><b style="font-size:14px">' + h(ia(Ab, zb)) + '</b>' +
'<button class="rvv-bt" data-a="card-fechar">' + g("fechar", 14) + '</button></div>' +
'<table>' + Eb.join("") + '</table>' +
(Lb && Lb.ficha && !l() ? '<div style="margin-top:8px"><button class="rvv-bt pri" data-a="ficha-abrir" title="' + h(Lb.ficha.rotulo) + '">' + g("prancha", 14) + ' Abrir a ficha</button></div>' : '') +
(ga() ? '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="rvv-bt' + (f.ver.iso === zb.uid ? ' on' : '') + '" data-a="ver-iso">' + g("olho", 14) + ' Só esta</button>' +
'<button class="rvv-bt" data-a="ver-oculta">Ocultar</button><button class="rvv-bt' + (f.ver.pecas[zb.uid] === "transparente" ? ' on' : '') + '" data-a="ver-transp">Transparente</button></div>' : '') +
(f.man && f.man.aceitaNotas ? '<div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="rvv-bt pri" data-a="card-revisar">' + g("ciclo", 14) + ' Pedir revisão</button>' +
'<button class="rvv-bt" data-a="card-apontar">' + g("nota", 14) + ' Apontar nesta peça</button></div>' : '');
Nb.style.display = "block";
}
function Ya(zb, Ab) {
if (Ab && Ab.getAttribute("data-url")) { location.href = Ab.getAttribute("data-url"); return; }
var Bb = Ab ? Ab.innerHTML : "";
if (Ab) { Ab.disabled = true; Ab.textContent = "Preparando o modelo para o app do Google…"; }
setTimeout(function () {
var Cb = k().arquivoRA("glb", zb);
if (!Cb || !Cb.ok) {
if (Ab) { Ab.disabled = false; Ab.innerHTML = Bb; }
q(Cb && Cb.erro === "grande" ? a.BimUsdz.mensagemGrande(Cb) : "Não consegui montar o modelo para a RA: " + (Cb && Cb.erro), true);
return;
}
var Db = Cb.bytes, Eb = [Db.length, zb];
for (var Fb = 0; Fb < Db.length; Fb += 997) Eb.push(Db[Fb]);
var Gb = j().hashCurto(Eb.join(","));
fetch(s("/rv/glb/" + f.token + "?h=" + Gb), { method: "POST", headers: { "Content-Type": "model/gltf-binary" }, body: Db })
.then(function (Hb) { return Hb.json().then(function (Ib) { if (!Hb.ok) throw new Error(Ib.erro || "falha no envio"); return Ib; }); })
.then(function (Hb) {
var Ib = location.origin + Hb.url, Jb = (f.dados && f.dados.marca && f.dados.marca.obra) || f.man.nome || "Projeto";
var Kb = "intent://arvr.google.com/scene-viewer/1.0?file=" + encodeURIComponent(Ib) + "&mode=ar_preferred&title=" + encodeURIComponent(Jb) +
(zb === "real" || (k().raTravada && k().raTravada()) ? "&resizable=false" : "") +
"#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=" + encodeURIComponent(location.href) + ";end;";
f.ultimoIntent = Kb;
if (Ab) { Ab.disabled = false; Ab.setAttribute("data-url", Kb); Ab.innerHTML = g("avancar", 15) + " Abrir na RA do Google"; Ab.classList.add("azul"); }
})
.catch(function (Hb) { if (Ab) { Ab.disabled = false; Ab.innerHTML = Bb; } q(/fetch|Network|Load failed/i.test(Hb.message) ? "Sem internet: a RA do Android precisa enviar o modelo ao app do Google." : Hb.message, true); });
}, 40);
}
function Za() {
document.getElementById("rvfull").addEventListener("click", function (zb) {
var Ab = zb.target.closest("[data-a]"); if (!Ab) return;
var Bb = Ab.getAttribute("data-a");
if (Bb === "fechar-folha") return ba();
if (Bb === "trava") { if (k().travar) k().travar(); U(); q(k().travado && k().travado() ? "Câmera travada: encostar a mão não gira nem dá zoom. Toque no cadeado para destravar." : "Câmera livre.", false); return; }
if (Bb === "vista-inicio") { if (k().home) k().home(); return ba(); }
if (Bb === "vista") return ea(+Ab.getAttribute("data-i"));
if (Bb === "disc") { var Cb = Ab.getAttribute("data-k"), Db = !Ab.classList.contains("on"); if (ga()) k().aparencia3d({}); k().disciplinaVisivel(Cb, Db); Ab.classList.toggle("on", Db); la(); return; }
if (Bb === "pav") { var Eb = Ab.getAttribute("data-k"); if (ga()) k().aparencia3d({}); if (Eb) k().isolarPavimento(Eb); else k().restaurarVisibilidade(); la(); return aa("camadas"); }
if (Bb.indexOf("ver-") === 0) {
var Fb = Ab.getAttribute("data-k"), Gb = f.ver;
if (Bb === "ver-apar") Gb.apar = Fb;
else if (Bb === "ver-parede") Gb.paredes = Fb;
else if (Bb === "ver-ferro") Gb.ferro = !Gb.ferro;
else if (Bb === "ver-tags") { Gb.tags = !Gb.tags; if (Gb.tags) oa(); }
else if (Bb === "ver-fund") Gb.fund = Gb.fund === Fb ? "normal" : Fb;
else if (Bb === "ver-sis") Gb.sisFora[Fb] = !Gb.sisFora[Fb];
else if (Bb === "ver-cat") Gb.catFora[Fb] = !Gb.catFora[Fb];
else {
var Hb = f.pecaTocada, Ib = Hb && Hb.p && Hb.p.uid; Wa(); if (!Ib) return;
if (Bb === "ver-iso") Gb.iso = Gb.iso === Ib ? "" : Ib; else a.RvVer.alternarPeca(Gb, Ib, Bb === "ver-oculta" ? "oculta" : "transparente");
la();
return q(Bb === "ver-oculta" ? "Peça oculta. Toque em Ver como › Voltar tudo para ela reaparecer." : (Gb.iso ? "Só a peça tocada. Ver como › Voltar tudo mostra o resto." : ""), false);
}
la(); return aa("camadas");
}
if (Bb === "tudo") {
if (ga()) { f.ver = a.RvVer.novo(); k().aparencia3d({}); }
(k().disciplinas() || []).forEach(function (Xb) { k().disciplinaVisivel(Xb.chave, true); });
k().restaurarVisibilidade(); k().tetoVisitante(null); f.corte = 100; if (f.em4d) Aa();
try { if (k().caixaCorteAtiva && k().caixaCorteAtiva() && k().caixaCorte) k().caixaCorte(false); } catch (Xb) { }
la();
return aa("camadas");
}
if (Bb === "4d-play") {
if (f.play) { clearInterval(f.play); f.play = 0; Ab.innerHTML = g("avancar", 15) + " Animar"; return; }
Ab.textContent = "Pausar";
f.play = setInterval(function () {
var Xb = f.simCel; if (!Xb) return;
do { f.dia4d++; } while (f.dia4d < Xb.eixo.dias.length - 1 && !Xb.eixo.dias[f.dia4d].util);
if (f.dia4d >= Xb.eixo.dias.length - 1) { f.dia4d = Xb.eixo.dias.length - 1; clearInterval(f.play); f.play = 0; }
var Yb = document.querySelector('#rvv-folha [data-a="4d-slider"]'); if (Yb) Yb.value = f.dia4d;
za();
}, 260);
return;
}
if (Bb === "4d-hoje") { f.dia4d = Ba(); var Jb = document.querySelector('#rvv-folha [data-a="4d-slider"]'); if (Jb) Jb.value = f.dia4d; return za(); }
if (Bb === "4d-fantasma") { f.op4d.futuro = f.op4d.futuro === "fantasma" ? "oculto" : "fantasma"; Ab.classList.toggle("on", f.op4d.futuro === "fantasma"); return za(); }
if (Bb === "4d-sair") { Aa(); return ba(); }
if (Bb === "nota-nova") return Ga();
if (Bb === "card-revisar") return Ka();
if (Bb === "rev-acao") { Ma(); f.rev.acao = Ab.getAttribute("data-k"); return Na(); }
if (Bb === "rev-tocar") return Oa();
if (Bb === "rev-seta") return Qa(Ab.getAttribute("data-k"));
if (Bb === "rev-enviar") return Ta();
if (Bb === "rev-continuar") { if (f.rev.acao === "mudar" && !f.rev.desloc) return q("Toque no lugar novo da peça antes de continuar.", true); f.rev.passo2 = true; return Na(); }
if (Bb === "rev-voltar") { Ma(); f.rev.passo2 = false; return Na(); }
if (Bb === "rev-cancelar") { Ra(); return ba(); }
if (Bb === "nota-ir") { var Kb = f.notas[+Ab.getAttribute("data-i")]; if (Kb) { ba(); k().olharPara(Kb.ponto, 5); q((+Ab.getAttribute("data-i") + 1) + ". " + Kb.texto, false);
if (Kb.tipo === "revisao" && Kb.revisao && Kb.chave && k().revisaoFantasma) k().revisaoFantasma({ uids: k().uidsDeChaves([j().traduzir(Kb.chave, f.mapa || {})]), acao: Kb.revisao.acao, desloc: Kb.revisao.desloc, rotulo: Kb.revisao.acao === "mudar" ? j().textoDeslocamento(Kb.revisao.desloc) : j().rotuloAcao(Kb.revisao.acao) });
} return; }
if (Bb === "nota-tipo") { f.notaTipo = Ab.getAttribute("data-k"); var Lb = Ab.parentNode.querySelectorAll(".rvv-chip"); for (var Mb = 0; Mb < Lb.length; Mb++) Lb[Mb].classList.toggle("on", Lb[Mb] === Ab); return; }
if (Bb === "nota-enviar") return Ta();
if (Bb === "fila-enviar") {
N = 15000; Ab.disabled = true;
P().then(function (Xb) { if (Xb === 0 && (f.fila || []).some(function (Yb) { return !Yb.erro; })) q("Ainda sem sinal — continua guardado e vai sozinho depois.", false); });
return;
}
if (Bb === "fila-descartar") {
var Nb = Ab.getAttribute("data-cid");
if (!a.confirm("Descartar este apontamento? Ele NÃO foi enviado e some deste aparelho.")) return;
return H(f.token, Nb).then(function () { return Da(false); });
}
if (Bb === "fila-ir") { var Ob = (f.fila || []).filter(function (Xb) { return Xb.nota.cid === Ab.getAttribute("data-cid"); })[0]; if (Ob) { ba(); k().olharPara(Ob.nota.ponto, 5); q("Esperando sinal: " + Ob.nota.texto, false); } return; }
if (Bb === "trena-desfazer") { if (k().desfazerMedida) k().desfazerMedida(); return Y(); }
if (Bb === "trena-limpar") { if (k().limparMedidas) k().limparMedidas(); return Y(); }
if (Bb === "trena-parar") return X(false);
if (Bb === "enquadrar") { if (k().home) k().home(); return ba(); }
if (Bb === "reuniao") { ba(); var Pb = i("rv-reun"); if (Pb) Pb.click(); return; }
if (Bb === "placa-sair") {
if (!confirm("Sair deste aparelho?\n\nA senha, o seu cadastro e o modelo guardados aqui são apagados. Para entrar de novo, leia o QR da placa e digite a senha.")) return;
tb(f.placa, true); A(f.token).then(function () { location.reload(); }); return;
}
if (Bb === "card-fechar") return Wa();
if (Bb === "ativo-fechar") return hb();
if (Bb === "ativo-abrir") { ba(); jb(); if (f.carregou) kb(); return; }
if (Bb === "ficha-abrir") { var Qb = f.pecaTocada; if (Qb && Qb.vol && Qb.vol.ficha) va(Qb.vol.ficha); return; }
if (Bb === "exp-modo") {
var Rb = k().explodir ? k().explodir(Ab.getAttribute("data-k")) : null;
if (!Rb || !Rb.ok) { q((Rb && Rb.motivo) || "Não há o que explodir neste modelo.", true); return; }
if (!f.expCotasOff && k().cotasVivas) k().cotasVivas(true);
return aa("explodir");
}
if (Bb === "exp-montar") { if (k().explodirMontar) k().explodirMontar(); return aa("explodir"); }
if (Bb === "exp-cotas") { var Sb = k().explodirEstado ? k().explodirEstado() : null, Tb = !(Sb && Sb.cotas); if (k().cotasVivas) k().cotasVivas(Tb); f.expCotasOff = !Tb; try { if (k().grupoOpcoes) k().grupoOpcoes({ cotasAuto: Tb }); } catch (Xb) {} return aa("explodir"); }
if (Bb === "card-apontar") {
var Ub = f.pecaTocada; Wa(); if (!Ub || !Ub.el || !Ub.el.aabb) return Ga();
var Vb = Ub.el.aabb.min, Wb = Ub.el.aabb.max;
return Ia({ p: [(Vb[0] + Wb[0]) / 2, (Vb[1] + Wb[1]) / 2, (Vb[2] + Wb[2]) / 2], chave: Ub.el.chave || "", nome: ia(Ub.el, Ub.p) });
}
});
document.getElementById("rvfull").addEventListener("change", function (zb) {
if (!zb.target.getAttribute || zb.target.getAttribute("data-a") !== "nota-foto") return;
var Ab = zb.target.files && zb.target.files[0], Bb = i("rvv-folha");
var Cb = Bb && Bb.querySelector('[data-a="nota-foto-prev"]'), Db = Bb && Bb.querySelector('[data-a="nota-foto-rot"]');
if (!Ab || !Cb) return;
try { Cb.src = URL.createObjectURL(Ab); Cb.style.display = "block"; } catch (Eb) {}
if (Db) Db.textContent = "Trocar a foto";
});
document.getElementById("rvfull").addEventListener("input", function (zb) {
var Ab = zb.target.getAttribute && zb.target.getAttribute("data-a");
if (Ab === "corte") {
f.corte = +zb.target.value; k().tetoVisitante(f.corte >= 100 ? null : f.corte / 100);
var Bb = document.querySelector('#rvv-folha [data-a="corte-v"]'); if (Bb) Bb.textContent = f.corte >= 100 ? "inteiro" : f.corte + "%";
}
if (Ab === "4d-slider") { f.dia4d = +zb.target.value; za(); }
});
}
function _a() {
setInterval(function () {
var zb = !!(k() && k().imersivoAtivo && k().imersivoAtivo());
var Ab = i("rvv-barra"), Bb = i("rvv-topo");
if (zb !== f._imersivo) { f._imersivo = zb; if (zb) { if (f.folha) ba(); } else o(); }
if (Ab) Ab.style.display = zb ? "none" : "flex";
if (Bb) Bb.style.display = zb ? "none" : "flex";
if (zb && f.medindo) X(false);
}, 500);
}
function $a(zb) {
var Ab = zb && zb.estilo; if (!Ab || typeof Ab !== "object") return;
try { if (Ab.trocas && typeof Ab.trocas === "object" && a.BimEstilo && BimEstilo.fixarTrocas) BimEstilo.fixarTrocas(Ab.trocas); } catch (Bb) {}
f.estiloModo = /^(linha|sombreado|textura|realista)$/.test(String(Ab.modo || "")) ? String(Ab.modo) : "";
}
function ab() {
try { if (f && f.estiloModo && a.BIM && BIM.estiloVisual) BIM.estiloVisual(f.estiloModo, { naoGravar: true }); } catch (zb) {}
}
function bb() { var zb = (f.dados && f.dados.pranchas) || (f.dadosBrutos && f.dadosBrutos.pranchas); return zb && zb.folhas && zb.folhas.length ? zb : null; }
function cb(zb) {
var Ab = zb; try { Ab = j().traduzir(zb, f.mapa || {}); } catch (Cb) { Ab = zb; }
var Bb = ""; try { (k().elementos || []).some(function (Cb) { if (Cb.chave === Ab) { Bb = Cb.uid; return true; } return false; }); } catch (Cb) {}
return Bb;
}
function db() {
var zb = a.PranchaVivaUI, Ab = bb();
if (!zb || (!Ab && !eb())) { q("Este link não trouxe pranchas.", true); return; }
zb.abrir({ fonte: "link", folhas: Ab ? Ab.folhas : [], visor: true, uidDaChave: cb, esperando3d: !f.carregou, textoCarga: f.txtCarga || "" });
}
function eb() { try { return ((k() && k().elementos) || []).some(function (zb) { return !!zb.vol; }); } catch (zb) { return false; } }
function fb() {
if (!a.PranchaVivaUI || (!bb() && !eb())) return false;
var zb = document.querySelector('#rvv-barra [data-f="pranchas"]'); if (zb) zb.hidden = false;
return true;
}
function gb() { var zb = new Date(); return zb.getFullYear() + "-" + ("0" + (zb.getMonth() + 1)).slice(-2) + "-" + ("0" + zb.getDate()).slice(-2); }
function hb() { var zb = i("rvv-ativo"); if (zb) zb.remove(); }
function ib() {
var zb = f.token, Ab = "/rv/pa/" + f.placa + "?ativo=" + encodeURIComponent(f.ativo);
jb();
t(s(Ab), Ab).then(function (Bb) {
if (!f || f.token !== zb) return;
f.fichaAtivo = { ficha: Bb.ficha || null }; jb();
if (!Bb._offline) w(function (Cb) {
var Db = Cb[zb] || (Cb[zb] = { expira: Date.now() + 86400000, ids: [] }); Db.fichas = Db.fichas || []; if (Db.fichas.indexOf(Ab) < 0) Db.fichas.push(Ab); return Cb; });
if (f.carregou) kb();
}, function (Bb) {
if (!f || f.token !== zb) return;
if (Bb && Bb.expirado) return hb();
f.fichaAtivo = { erro: /offline/.test((Bb && Bb.message) || "") ? "Sem internet, e a ficha deste equipamento ainda não foi aberta neste aparelho." : "Não consegui buscar a ficha deste equipamento. Recarregue a página." };
jb();
});
}
function jb() {
var zb = i("rvfull"), Ab = i("rvv-ativo"), Bb = f.fichaAtivo; if (!zb) return;
if (!Ab) { Ab = document.createElement("section"); Ab.id = "rvv-ativo"; Ab.setAttribute("role", "region"); Ab.setAttribute("aria-label", "Ficha do equipamento"); Ab.setAttribute("aria-live", "polite"); zb.appendChild(Ab); }
var Cb = '<button type="button" class="rvv-bt" data-a="ativo-fechar" aria-label="Fechar a ficha">' + g("fechar", 16) + "</button>";
if (!Bb) { Ab.innerHTML = '<div class="cab"><h2>Buscando a ficha do equipamento…</h2></div>'; return; }
if (Bb.erro) { Ab.innerHTML = '<div class="cab"><h2>Equipamento</h2>' + Cb + '</div><p class="av">' + h(Bb.erro) + "</p>"; return; }
var Db = j().fichaParaTela(Bb.ficha, gb());
Ab.innerHTML = '<div class="cab"><div style="flex:1;min-width:0"><h2>' + h(Db.titulo) + "</h2>" + (Db.local ? '<p class="loc">' + h(Db.local) + "</p>" : "") + "</div>" + Cb + "</div>" +
(Db.aviso ? '<p class="av">' + h(Db.aviso) + "</p>" : "") +
(Db.linhas.length ? "<dl>" + Db.linhas.map(function (Eb) { return "<dt>" + h(Eb[0]) + "</dt><dd>" + h(Eb[1]) + "</dd>"; }).join("") + '</dl><p class="pe">Informações registradas pela construtora. Não substitui o manual do fabricante.</p>' : "");
}
function kb() {
var zb = f.fichaAtivo && f.fichaAtivo.ficha; if (!f.ativo) return false;
if (!zb || zb.situacao !== "ativo") return true;
var Ab = j().lugarDaFicha(zb, f.mapa, k().elementos), Bb = false;
if (!Ab) { q("Não achei o lugar deste equipamento no modelo publicado. A ficha dele continua aqui embaixo.", true); return true; }
try {
var Cb = a.innerWidth || 1, Db = a.innerHeight || 1, Eb = Cb > Db && Db <= 520, Fb = j().cameraFicha(Ab.min, Ab.max, Eb ? Cb * 0.5 / Db : Cb / Db, Eb ? 1 : 0.42);
Bb = k().aplicarVista({ nome: "Equipamento", camera: Fb, completa: false }).ok !== false;
if (!(Ab.chaves.length && k().raioXChaves(Ab.chaves, false, true)) && k().caixaCorteEm) k().caixaCorteEm(Ab.min.map(function (Gb) { return Gb - 1; }), Ab.max.map(function (Gb) { return Gb + 1; }), null);
} catch (Gb) { Bb = false; }
if (!Bb) q("Não consegui mostrar o lugar do equipamento neste aparelho. A ficha dele continua aqui embaixo.", true);
return true;
}
function lb() {
var zb = []; try { zb = j().ambienteDoLink(location.hash, location.search); } catch (Fb) { zb = []; }
if (!zb.length) return false;
var Ab = j().resolverAmbientes(zb, f.dados);
if (!Ab.min) { q("Não achei " + (zb.length > 1 ? "os ambientes " : "o ambiente ") + zb.join(", ") + " neste modelo: o link do projeto não traz a caixa dele. Mostrando o projeto inteiro.", true); return true; }
var Bb = false;
try { if (k().tetoVisitante) k().tetoVisitante(null); Bb = !!(k().caixaCorteEm && k().caixaCorteEm(Ab.min, Ab.max, j().ISO_AMB)); } catch (Fb) { Bb = false; }
if (!Bb) { try { var Cb = j().cameraAmbiente(Ab.min, Ab.max); Bb = !!(Cb && k().aplicarVista({ nome: Ab.nomes.join(", "), camera: Cb, completa: false })); } catch (Fb) { Bb = false; } }
var Db = Ab.nomes.join(", "), Eb = Ab.faltam.length ? " Não achei: " + Ab.faltam.join(", ") + "." : "";
if (!Bb) { q("Não consegui enquadrar " + Db + " neste aparelho. Mostrando o projeto inteiro." + Eb, true); return true; }
q(Db + " em foco (3D recortado no ambiente). Em Camadas, “Mostrar tudo” volta ao projeto inteiro." + Eb, !!Eb);
return true;
}
function mb(zb) {
return new Promise(function (Ab) {
if (!zb || !zb.nativo) return Ab(null);
var Bb = a.RvNativo;
if (!Bb || !a.BIM.editarAplicar || !a.BimEdit) { f.erroNativo = "o motor do modelo completo não carregou"; return Ab(null); }
Bb.abrir(zb.nativo, function (Cb, Db) { if (!Cb) f.erroNativo = Db; Ab(Cb); });
});
}
function nb(zb) {
var Ab = a.Carregar && a.Carregar.temGrupo && a.Carregar.temGrupo("hidro") ? a.Carregar.grupo("hidro") : Promise.resolve();
return Ab.then(function () {
var Bb = function (Db) { return JSON.parse(JSON.stringify(Db)); };
a.BimEdit.fonteNiveis(function () { return Bb(zb.niv); });
f.niveis = zb.niv;
if (a.BimMateriaisUI && zb.mat && zb.mat.length) { a.BimMateriaisUI._doLink = zb.mat; a.BimMateriaisUI._cache = null; }
if (a.BIM._sisCores) a.BIM._sisCores(zb.cores);
if (a.FamiliaUI) {
a.FamiliaUI.configurar({ listar: function () { return Bb(zb.fam || []); } });
a.BIM.familiasDefinir(a.FamiliaUI.biblioteca({ registro: true }));
}
var Cb = (a.BIM.elementos || []).length;
a.BIM.editarAplicar(Bb(zb.ops));
return (a.BIM.elementos || []).length > Cb;
});
}
function ob() {
var zb = i("rv-load"); if (zb) zb.remove();
ab();
var Ab = i("rv-reun"); if (Ab) Ab.style.display = "inline-flex";
var Bb = (k().modelos || []).map(function (Fb) { return { arquivoId: Fb.arquivoId, modeloId: Fb.modeloId }; });
if (f.dadosBrutos) {
var Cb = j().traduzirDados(f.dadosBrutos, Bb);
f.dados = Cb.dados; f.mapa = Cb.mapa; f.inverso = j().inverter(Cb.mapa);
if (f.dados.crono) {
var Db = {};
(k().elementos || []).forEach(function (Fb) { if (Fb.chave) Db[Fb.chave] = Fb.uid; });
f.simCel = j().cronoNoCelular(f.dados.crono, function (Fb) { return Db[Fb] || ""; });
if (f.simCel && f.simCel.eixo && f.simCel.eixo.dias.length) {
f.dia4d = Ba();
var Eb = document.querySelector('#rvv-barra [data-f="4d"]'); if (Eb) Eb.hidden = false;
}
}
} else { f.dados = {}; f.inverso = {}; }
f.carregou = true;
fb();
ua();
try { if (a.PranchaVivaUI && a.PranchaVivaUI.aberto()) a.PranchaVivaUI.pronto3d(); } catch (Fb) {}
if (!kb() && !lb()) q("Toque numa peça para ver o que ela é. RA/RV mostra o projeto no seu ambiente.", false);
Da(true).then(function () { if ((f.fila || []).some(function (Fb) { return !Fb.erro; })) P(); });
}
function pb(zb) { return "orcapro:rv:placa:" + zb; }
function qb(zb) { try { var Ab = JSON.parse(localStorage.getItem(pb(zb)) || "null"); return Ab && Ab.s && Number(Ab.exp) > Date.now() ? Ab : null; } catch (Bb) { return null; } }
function rb(zb, Ab) { try { localStorage.setItem(pb(zb), JSON.stringify(Ab)); } catch (Bb) {} }
function sb() { try { return JSON.parse(localStorage.getItem("orcapro:rv:visitante") || "{}") || {}; } catch (zb) { return {}; } }
function tb(zb, Ab) {
try { localStorage.removeItem(pb(zb)); if (Ab) { localStorage.removeItem("orcapro:rv:visitante"); localStorage.removeItem("orcapro:rv:guest"); } } catch (Bb) {}
}
function ub(zb) {
R();
S();
document.body.innerHTML = '<div id="rvfull" style="overflow:auto"><div id="rvv-portao" style="max-width:440px;margin:0 auto;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px 28px;box-sizing:border-box">' + zb + '</div></div>';
return i("rvv-portao");
}
function vb(zb) {
var Ab = (zb && zb.marca) || {};
return '<div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">' +
(Ab.logo ? '<img alt="" src="' + h(Ab.logo) + '" style="height:52px;max-width:110px;object-fit:contain;background:#fff;border-radius:8px;padding:3px">' : '<span style="font-size:30px">' + g("obra", 30) + '</span>') +
'<div style="min-width:0"><b style="font-size:17px;display:block;color:#fff">' + h(Ab.obra || (zb && zb.nome) || "Projeto da obra") + '</b>' +
'<span style="font-size:12.5px;color:#9fb2c8">' + h(Ab.empresa || "") + '</span></div></div>';
}
function wb(zb, Ab, Bb) {
ub(vb(zb) + '<div style="border:1px solid #24435f;border-radius:14px;padding:16px;background:#0f2740"><b style="font-size:15px;color:#fff">' + h(Ab) + '</b>' +
'<p style="font-size:13px;line-height:1.5;color:#cbd8e6;margin:8px 0 0">' + h(Bb) + '</p></div>');
}
function xb(zb, Ab, Bb, Cb) {
var Db = sb(), Eb = j(), Fb = Db.tipo || "";
var Gb = Eb.TIPOS_VISITANTE.map(function (Nb) { return '<button type="button" class="rvv-chip' + (Nb.id === Fb ? ' on' : '') + '" data-tipo="' + Nb.id + '" title="' + h(Nb.dica) + '">' + h(Nb.rotulo) + '</button>'; }).join("");
var Hb = '<option value="">Escolha…</option>' + Eb.DEPARTAMENTOS.map(function (Nb) { return '<option' + (Db.departamento === Nb ? ' selected' : '') + '>' + h(Nb) + '</option>'; }).join("");
var Ib = function (Nb, Ob, Pb, Qb) {
return '<div data-campo="' + Nb + '"><div class="rvv-rot">' + Ob + '</div><input class="rvv-inp" data-c="' + Nb + '" ' + Pb + ' value="' + h(Qb || "") + '"><div data-erro="' + Nb + '" style="display:none;color:#fca5a5;font-size:12px;margin-top:4px"></div></div>';
};
var Jb = ub(vb(Ab) +
'<div style="border:1px solid #24435f;border-radius:14px;padding:14px 14px 16px;background:#0f2740">' +
'<b style="font-size:15px;color:#fff;display:flex;align-items:center;gap:6px">' + g("cadeado", 16) + ' Acesso ao projeto da obra</b>' +
'<p style="font-size:12.5px;color:#9fb2c8;line-height:1.45;margin:6px 0 4px">Digite a senha que a equipe da obra passou e faça o cadastro (só na primeira vez neste aparelho).</p>' +
'<div data-erro="geral" style="' + (Cb ? '' : 'display:none;') + 'background:rgba(153,27,27,.9);color:#fff;border-radius:9px;padding:9px 11px;font-size:13px;margin:8px 0">' + h(Cb || "") + '</div>' +
Ib("senha", "Senha de acesso", 'type="password" autocomplete="off" maxlength="64"', "") +
Ib("nome", "Nome completo", 'autocomplete="name" maxlength="80" placeholder="Nome e sobrenome"', Db.nome) +
Ib("telefone", "Celular (WhatsApp)", 'type="tel" inputmode="tel" autocomplete="tel" maxlength="22" placeholder="(34) 99999-9999"', Db.telefone) +
'<div data-campo="tipo"><div class="rvv-rot">Você é</div><div class="rvv-chips">' + Gb + '</div><div data-erro="tipo" style="display:none;color:#fca5a5;font-size:12px"></div></div>' +
'<div data-campo="departamento" style="display:none"><div class="rvv-rot">Departamento</div><select class="rvv-inp" data-c="departamento">' + Hb + '</select><div data-erro="departamento" style="display:none;color:#fca5a5;font-size:12px;margin-top:4px"></div></div>' +
Ib("cnpj", "CNPJ da empresa", 'inputmode="text" autocapitalize="characters" maxlength="18" placeholder="00.000.000/0000-00"', Db.cnpj) +
Ib("empresa", "Empresa", 'autocomplete="organization" maxlength="80"', Db.empresa) +
'<label style="display:flex;gap:9px;align-items:flex-start;font-size:12.5px;color:#cbd8e6;margin-top:12px;line-height:1.4;cursor:pointer">' +
'<input type="checkbox" data-c="aceitaContato"' + (Db.aceitaContato ? ' checked' : '') + ' style="margin-top:2px;width:18px;height:18px;flex:none">' +
'<span>Aceito receber contato da RA Engenharia Especial sobre o OrçaPRO, a plataforma deste projeto (WhatsApp ou ligação). Posso cancelar quando quiser.</span></label>' +
'<button class="rvv-bt pri" data-a="placa-entrar" style="width:100%;justify-content:center;padding:13px;margin-top:14px;font-size:14.5px">' + g("avancar", 16) + ' Entrar no projeto</button>' +
'<p style="font-size:11px;color:#8fa3b8;line-height:1.45;margin:12px 0 0">Para liberar o acesso, a RA Engenharia Especial (responsável pela plataforma) registra o seu nome, celular, empresa e quando você entrou, e mostra isso a quem publicou a obra. ' +
'Contato comercial, só se você marcar acima. Para pedir a exclusão, use o contato da <a href="documentos/POLITICA-DE-PRIVACIDADE.txt" target="_blank" rel="noopener" style="color:#7dd3fc">Política de privacidade</a> (item 7).</p>' +
'</div>');
function Kb(Nb) { return Jb.querySelector('[data-c="' + Nb + '"]'); }
function Lb() {
var Nb = { departamento: Fb === "equipe", cnpj: Fb === "fornecedor", empresa: !!Fb };
Object.keys(Nb).forEach(function (Pb) { var Qb = Jb.querySelector('[data-campo="' + Pb + '"]'); if (Qb) Qb.style.display = Nb[Pb] ? "block" : "none"; });
var Ob = Jb.querySelector('[data-campo="empresa"] .rvv-rot');
if (Ob) Ob.textContent = Fb === "cliente" ? "Empresa (ou o seu nome, se for pessoa física)" : Fb === "fornecedor" ? "Razão social (opcional)" : "Empresa em que trabalha (opcional)";
}
function Mb(Nb, Ob) {
var Pb = Jb.querySelectorAll("[data-erro]"); for (var Qb = 0; Qb < Pb.length; Qb++) { Pb[Qb].style.display = "none"; Pb[Qb].textContent = ""; }
var Rb = Jb.querySelector('[data-erro="' + (Nb || "geral") + '"]') || Jb.querySelector('[data-erro="geral"]');
Rb.textContent = Ob; Rb.style.display = "block";
var Sb = Kb(Nb) || Rb; try { Sb.scrollIntoView({ block: "center" }); if (Sb.focus) Sb.focus(); } catch (Tb) {}
}
Lb();
Jb.addEventListener("click", function (Nb) {
var Ob = Nb.target.closest("[data-tipo]");
if (Ob) { Fb = Ob.getAttribute("data-tipo"); var Pb = Jb.querySelectorAll("[data-tipo]"); for (var Qb = 0; Qb < Pb.length; Qb++) Pb[Qb].classList.toggle("on", Pb[Qb] === Ob); Lb(); return; }
var Rb = Nb.target.closest('[data-a="placa-entrar"]'); if (!Rb) return;
var Sb = { senha: Kb("senha").value, nome: Kb("nome").value, telefone: Kb("telefone").value, tipo: Fb, departamento: Kb("departamento").value,
empresa: Kb("empresa").value, cnpj: Kb("cnpj").value, aceitaContato: !!Kb("aceitaContato").checked };
if (!Sb.senha) return Mb("senha", "Digite a senha que a equipe da obra passou.");
var Tb = j().validarVisitante(Sb);
if (Tb.erro) return Mb(Tb.campo, Tb.erro);
Rb.disabled = true; Rb.textContent = "Entrando…";
fetch("/rv/pe/" + zb, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Sb) })
.then(function (Ub) { return Ub.json().then(function (Vb) { return { s: Ub.status, j: Vb }; }); })
.then(function (Ub) {
if (Ub.s === 200 && Ub.j.sessao) {
var Vb = Tb.visitante;
try { localStorage.setItem("orcapro:rv:visitante", JSON.stringify({ nome: Vb.nome, telefone: Sb.telefone, tipo: Vb.tipo, departamento: Vb.departamento, empresa: Vb.empresa, cnpj: Sb.cnpj, aceitaContato: Vb.aceitaContato })); } catch (Wb) {}
Ua({ nome: Vb.nome });
rb(zb, { s: Ub.j.sessao, exp: Ub.j.expira, token: Ub.j.token });
return yb.abrir(Ub.j.token, Bb, { sessao: Ub.j.sessao, placa: zb });
}
Rb.disabled = false; Rb.innerHTML = g("avancar", 16) + " Entrar no projeto";
if (Ub.s === 410) return wb(Ab, "Projeto fora do ar", Ub.j.erro || "Esta obra não está publicada no momento.");
Mb(Ub.j.campo || "geral", Ub.j.erro || "Não deu para entrar (HTTP " + Ub.s + ").");
})
.catch(function () { Rb.disabled = false; Rb.innerHTML = g("avancar", 16) + " Entrar no projeto"; Mb("geral", "Sem internet agora. A primeira entrada precisa de sinal; depois o projeto abre mesmo sem internet."); });
});
}
var yb = {
abrirPlaca: function (zb, Ab) {
Ab = Ab || a.App || {};
document.title = "Projeto da obra";
var Bb = qb(zb);
function Cb(Db) {
wb(null, "Carregando…", "Buscando a obra.");
fetch("/rv/pi/" + zb, { cache: "no-store" }).then(function (Eb) { return Eb.json().then(function (Fb) { return { s: Eb.status, j: Fb }; }); }).then(function (Eb) {
if (Eb.s === 404) return wb(null, "Placa não encontrada", "Confira o QR da placa ou fale com a equipe da obra.");
var Fb = Eb.j || {};
if (!Fb.publicado) return wb(Fb, Fb.vencida ? "A publicação desta obra terminou" : "Projeto fora do ar", Fb.vencida ? "O prazo de publicação acabou. Fale com a equipe da obra." : "Esta obra não está publicada no momento. Fale com a equipe da obra.");
document.title = (Fb.marca && Fb.marca.obra) || Fb.nome || "Projeto da obra";
xb(zb, Fb, Ab, Db);
}).catch(function () { wb(null, "Sem internet", "A primeira entrada no projeto precisa de internet. Tente de novo quando tiver sinal."); });
}
if (!Bb) return Cb("");
fetch("/rv/ps/" + zb + "?s=" + encodeURIComponent(Bb.s), { cache: "no-store" }).then(function (Db) { return Db.json().then(function (Eb) { return { s: Db.status, j: Eb }; }); }).then(function (Db) {
if (Db.s === 200 && Db.j.token) {
var Eb = Db.j.sessao || Bb.s;
rb(zb, { s: Eb, exp: Db.j.sessao ? Db.j.expira : Bb.exp, token: Db.j.token }); return yb.abrir(Db.j.token, Ab, { sessao: Eb, placa: zb });
}
if (Db.s === 410) { return wb(null, "Projeto fora do ar", Db.j.erro || "Esta obra não está publicada no momento."); }
tb(zb);
Cb(Db.s === 401 ? "A senha desta obra mudou ou o seu acesso venceu. Digite a senha de novo." : "");
}).catch(function () {
if (Bb.token) yb.abrir(Bb.token, Ab, { sessao: Bb.s, placa: zb });
else Cb("");
});
},
abrir: function (zb, Ab, Bb) {
Bb = Bb || {};
f = { token: zb, man: null, dados: null, dadosBrutos: null, mapa: {}, inverso: {}, simCel: null, notas: [], fila: [], notaCid: "", folha: "", est4d: null,
op4d: { futuro: "oculto" }, dia4d: 0, em4d: false, play: 0, corte: 100, apontando: false, medindo: false, guardado: false,
sessao: Bb.sessao || "", placa: Bb.placa || "", ativo: "", fichaAtivo: null, nativo: false, erroNativo: "", ver: a.RvVer ? a.RvVer.novo() : null };
Ab = Ab || a.App || {};
document.title = "Projeto 3D";
T();
Za();
var Cb = "nuvem-" + String(zb).slice(0, 18);
if (Ab._rvReuniao) Ab._rvReuniao(Cb);
z();
if (f.placa && j() && j().ativoDoLink) { f.ativo = j().ativoDoLink(location.hash); if (f.ativo) ib(); }
if (!a.__rvFilaOnline) {
a.__rvFilaOnline = 1;
a.addEventListener("online", function () { N = 15000; if (f && f.fila && f.fila.length) P(); });
}
var Db = 0, Eb = setInterval(function () {
Db++;
if (!(a.BIM && a.BIM.montar && a.RvNuvem)) { if (Db > 100) { clearInterval(Eb); _("O visualizador não carregou. Recarregue a página."); } return; }
clearInterval(Eb);
try {
a.BIM.montar(document.getElementById("bim-canvas"), {
visitante: true, topoReservado: c, baseReservada: d, eixoBase: d + 8 + e + 8,
onPick: Xa,
onSceneViewer: Ya,
onReuniao: function (Fb) { if (Ab._rvReunBadge) Ab._rvReunBadge(Fb); },
onReuniaoFalha: function () { if (Ab._rvReunBadge) Ab._rvReunBadge(0); q("A reunião caiu (sem internet?). O modelo segue normal — toque em Reunião para reconectar.", true); },
onReuniaoCheia: function () { if (Ab._rvReunBadge) Ab._rvReunBadge(0); q("Sala cheia — o limite é de 20 pessoas nesta reunião.", true); },
onVoz: function (Fb) { if (Ab._rvAudioBadge) Ab._rvAudioBadge(Fb); },
onFala: function (Fb) { var Gb = i("rv-audio"); if (Gb && a.BIM.reuniao.audioAtiva) Gb.style.boxShadow = Fb ? "0 0 0 3px rgba(22,163,74,.9)" : "none"; },
onVozErro: function (Fb) { if (Ab._rvAudioBadge) Ab._rvAudioBadge(false); q(Fb === "NotAllowedError" ? "Você negou o microfone. Toque em Áudio de novo e permita." : "Não consegui abrir o microfone: " + Fb, true); }
});
} catch (Fb) { _("Falha ao iniciar o visualizador."); return; }
try { a.BIM.grupoOpcoes({ topo: c + 8 }); } catch (Fb) {}
_a();
setInterval(U, 700);
setInterval(Y, 300);
t(s("/rv/t/" + zb), "/rv/t/" + zb).then(function (Fb) {
if (!Fb.ok) throw new Error(Fb.erro || "link inválido");
f.man = Fb;
var Gb = document.querySelector('#rvv-barra [data-f="notas"]'); if (Gb) Gb.hidden = !Fb.aceitaNotas;
if (Fb._offline) q("Sem internet: abrindo o que este aparelho guardou.", false);
var Hb = Fb.temDados ? t(s("/rv/d/" + zb), "/rv/d/" + zb).catch(function () { return null; }) : Promise.resolve(null);
return Hb.then(function (Ib) {
f.dadosBrutos = Ib;
$a(Ib);
$((Ib && Ib.marca) || { obra: Fb.nome });
if (fb() && /[#&?]pv=1\b/.test(location.hash || "")) { try { db(); } catch (Ob) {} }
var Jb = Fb.arquivos || [], Kb = 0, Lb = null, Mb = null;
function Nb() { return new Promise(function (Ob, Pb) {
(function Qb() {
if (Kb >= Jb.length) return Ob();
var Rb = Jb[Kb], Sb = (a.BIM.modelos || []).length;
Z("Baixando " + (Rb.nome || "modelo") + " (" + (Kb + 1) + "/" + Jb.length + ")…");
u(s("/rv/f/" + Rb.id), "/rv/f/" + Rb.id).then(function (Tb) {
Z("Montando " + (Rb.nome || "modelo") + " (" + (Kb + 1) + "/" + Jb.length + ")…");
a.BIM.abrirBytes(Tb, Rb.nome, Rb.disc);
var Ub = 0, Vb = setInterval(function () {
Ub++;
if ((a.BIM.modelos || []).length > Sb || Ub > 240) { clearInterval(Vb); Kb++; Qb(); }
}, 250);
}).catch(Pb);
})();
}); }
return mb(Ib).then(function (Ob) {
Lb = Ob;
if (Ob && Ib.nativo.arqId) Jb = Jb.filter(function (Pb) { if (Pb.id === Ib.nativo.arqId) { Mb = Pb; return false; } return true; });
return Nb();
}).then(function () {
if (!Lb) return null;
Z("Montando o modelo completo…");
return nb(Lb).then(function (Ob) { if (!Ob) throw new Error("não montou nenhuma peça"); f.nativo = true; });
}).catch(function (Ob) {
if (!Lb || (Ob && (Ob.expirado || Ob.sessao || /offline/.test(Ob.message || "")))) throw Ob;
f.erroNativo = String((Ob && Ob.message) || Ob); f.nativo = false;
try { if (a.console) a.console.warn("[rvvisor] modelo nativo:", f.erroNativo); } catch (Pb) {}
if (!Mb) return null;
Jb = [Mb]; Kb = 0; return Nb();
});
}).then(function () {
ob();
w(function (Ib) { Ib[zb] = { expira: Fb.expira, fichas: (Ib[zb] && Ib[zb].fichas) || [], ids: (Fb.arquivos || []).map(function (Jb) { return Jb.id; }) }; return Ib; }).then(function () { f.guardado = true; });
});
}).catch(function (Fb) {
if (Fb && (Fb.sessao || Fb.expirado) && f.placa) {
if (Fb.sessao) tb(f.placa); else A(zb);
var Gb = []; try { Gb = JSON.parse(sessionStorage.getItem("orcapro:rv:recarga") || "[]").filter(function (Hb) { return Date.now() - Hb < 30000; }); } catch (Hb) { Gb = []; }
if (Gb.length < 2) { Gb.push(Date.now()); try { sessionStorage.setItem("orcapro:rv:recarga", JSON.stringify(Gb)); } catch (Hb) {} location.reload(); return; }
return _("Não consegui abrir o projeto desta placa. Feche a página e leia o QR de novo.");
}
if (Fb && Fb.expirado) {
I(zb).then(function (Hb) {
A(zb); J(zb);
_("Este link venceu ou foi revogado. Peça um novo a quem enviou." +
(Hb.length ? " " + (Hb.length === 1 ? "1 apontamento feito sem sinal neste aparelho não chegou" : Hb.length + " apontamentos feitos sem sinal neste aparelho não chegaram") + " a ser enviado" + (Hb.length === 1 ? "" : "s") + " — avise quem enviou o link." : ""));
});
}
else if (Fb && /offline/.test(Fb.message)) _("Sem internet, e este link ainda não foi aberto neste aparelho. Abra uma vez com internet para ele ficar guardado.");
else _("Não deu pra abrir o projeto: " + ((Fb && Fb.message) || Fb));
});
}, 100);
},
_estado: function () { return f; },
_filaAgendada: function () { return !!M; }
};
a.RvVisor = yb;
if (typeof module !== "undefined" && module.exports) module.exports = yb;
})(typeof window !== "undefined" ? window : this);
