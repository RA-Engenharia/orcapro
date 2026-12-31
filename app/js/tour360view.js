/*RA:2d217a52577a85a91e6266e20f7ec7fe:97233781fcd15ae5e9e68b41523d3bdc*/
(function (a) {
"use strict";
var b = {};
var c = null;
var d = null;
var e = 25, f = 100, g = 75;
var h = -Math.PI / 2;
var i = 500;
var j = -25;
var k = 300;
function l(aa, ba) { var ca = +aa; return isFinite(ca) ? ca : (ba === undefined ? 0 : ba); }
function m(aa) { return (aa === null || aa === undefined) ? "" : String(aa); }
function n() { return a.Tour360; }
function o() {
try {
if (a.performance && a.performance.now) return a.performance.now();
} catch (aa) {}
return +new Date();
}
function p(aa) {
var ba = (c && c.ponto) || {};
var ca = l(aa && aa.yaw, 0) + l(ba.nortear, 0);
var da = l(aa && aa.pitch, 0) + l(ba.horizonte, 0);
return {
yaw: n() ? n().normalizarYaw(ca) : ca,
pitch: Math.max(-90, Math.min(90, da))
};
}
var q = null;
try { q = new Function("u", "return import(u);"); } catch (aa) { q = null; }
function r() {
var aa = (a.document && a.document.baseURI) || "";
try { return new a.URL("bim/vendor/three.module.js", aa).href; }
catch (ba) { return "bim/vendor/three.module.js"; }
}
b.disponivel = function () {
if (!a.document) return { ok: false, motivo: "Sem navegador." };
if (!q) return { ok: false, motivo: "Este navegador é antigo demais para abrir o tour 360. Abra o OrçaPRO num navegador atualizado." };
try {
var aa = a.document.createElement("canvas");
var ba = aa.getContext("webgl") || aa.getContext("experimental-webgl");
if (!ba) return { ok: false, motivo: "Este aparelho não tem aceleração 3D disponível — o tour 360 não abre aqui, mas as fotos continuam na galeria." };
try { var ca = ba.getExtension("WEBGL_lose_context"); if (ca) ca.loseContext(); } catch (da) {}
} catch (da) {
return { ok: false, motivo: "Não consegui abrir o 3D neste aparelho." };
}
return { ok: true };
};
function s() {
if (d) return Promise.resolve(d);
if (!q) return Promise.reject(new Error("Navegador sem suporte a módulos."));
return q(r()).then(function (aa) { d = aa; return aa; });
}
b.montar = function (aa, ba) {
var ca = ba || {};
var da = b.disponivel();
if (!da.ok) return Promise.resolve(da);
if (!aa) return Promise.resolve({ ok: false, motivo: "Sem lugar para desenhar." });
if (c && c.alive) {
if (c.host !== aa) {
if (c.tcFalsa) S();
Q();
aa.appendChild(c.renderer.domElement);
if (c.camadaSetas) aa.appendChild(c.camadaSetas);
if (c.camadaMarc) aa.appendChild(c.camadaMarc);
if (c.camadaSobre) aa.appendChild(c.camadaSobre);
c.host = aa;
Y();
}
return Promise.resolve({ ok: true });
}
return s().then(function (ea) {
var fa = new ea.Scene();
var ga = new ea.PerspectiveCamera(g, 1, 0.1, 1100);
ga.position.set(0, 0, 0);
var ha = new ea.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
ha.setPixelRatio(Math.min(a.devicePixelRatio || 1, 2));
ha.domElement.style.cssText = "display:block;width:100%;height:100%;outline:none;touch-action:none;cursor:grab";
aa.appendChild(ha.domElement);
var ia = a.document.createElement("div");
ia.className = "t360-setas";
ia.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden";
aa.appendChild(ia);
var ja = a.document.createElement("div");
ja.className = "t360-marcadores";
ja.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden";
aa.appendChild(ja);
var ka = a.document.createElement("div");
ka.className = "t360-forafoto";
ka.style.cssText = "position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);"
+ "text-align:center;pointer-events:none;display:none;padding:0 18px";
aa.appendChild(ka);
var la = a.document.createElement("canvas");
la.className = "t360-sobre";
la.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none";
aa.appendChild(la);
c = {
alive: true, host: aa, T: ea, scene: fa, camera: ga, renderer: ha,
camadaMarc: ja, camadaSobre: la, camadaSetas: ia,
camadaVazio: ka,
esferaA: null, esferaB: null, texA: null, texB: null,
yaw: 0, pitch: 0, fov: g, cortina: 1, modo: "simples",
ponto: null, marcadores: [], elMarc: {},
setas: [], elSeta: {}, onSeta: null,
anim: null,
tcFalsa: false, hostCssGuardado: false, hostCssAntes: null, onTelaCheia: null,
tecladoLigado: false,
raf: 0, arrastando: false, lx: 0, ly: 0, moveu: 0,
onClicar: null, onMover: null, onTocar: null,
pinch: 0, ticks: []
};
B();
Y();
$();
return { ok: true };
})["catch"](function (ea) {
return {
ok: false,
motivo: "Não consegui carregar o visualizador 3D. Na primeira vez ele precisa de internet para baixar; depois funciona offline. (" + (ea && ea.message ? ea.message : "falha ao carregar") + ")"
};
});
};
b.montado = function () { return !!(c && c.alive); };
b.desmontar = function () {
if (!c) return;
T();
c.alive = false;
c.anim = null;
if (c.raf) { try { a.cancelAnimationFrame(c.raf); } catch (aa) {} c.raf = 0; }
C();
t();
try { c.renderer.dispose(); } catch (aa) {}
try { c.renderer.forceContextLoss(); } catch (aa) {}
[c.renderer.domElement, c.camadaSetas, c.camadaMarc, c.camadaSobre].forEach(function (aa) {
try { if (aa && aa.parentNode) aa.parentNode.removeChild(aa); } catch (ba) {}
});
c = null;
};
function t() {
["esferaA", "esferaB"].forEach(function (aa) {
var ba = c[aa];
if (!ba) return;
try { c.scene.remove(ba); } catch (ca) {}
try { ba.geometry.dispose(); } catch (ca) {}
try { if (ba.material.map) ba.material.map.dispose(); } catch (ca) {}
try { ba.material.dispose(); } catch (ca) {}
c[aa] = null;
});
c.texA = c.texB = null;
}
function u(aa) {
return new Promise(function (ba, ca) {
if (!aa) { ca(new Error("Sem imagem.")); return; }
var da = new a.Image();
da.onload = function () { ba(da); };
da.onerror = function () { ca(new Error("Não consegui abrir a imagem desta estação.")); };
da.src = aa;
});
}
function v(aa) {
var ba = c.T;
var ca = new ba.Texture(aa);
ca.needsUpdate = true;
ca.minFilter = ba.LinearFilter;
ca.generateMipmaps = false;
ca.wrapS = ba.RepeatWrapping;
var da = new ba.SphereGeometry(i, 60, 40);
da.scale(-1, 1, 1);
var ea = new ba.MeshBasicMaterial({ map: ca });
ea.toneMapped = false;
var fa = new ba.Mesh(da, ea);
fa.rotation.y = h;
return { mesh: fa, tex: ca };
}
b.abrir = function (aa, ba) {
if (!c || !c.alive) return Promise.resolve({ ok: false, motivo: "O visualizador não está aberto." });
return u(aa).then(function (ca) {
t();
var da = v(ca);
c.esferaA = da.mesh; c.texA = da.tex;
c.scene.add(da.mesh);
c.modo = "simples";
c.ponto = ba || null;
w();
return {
ok: true, w: ca.naturalWidth, h: ca.naturalHeight,
equirect: n() ? n().ehEquiretangular(ca.naturalWidth, ca.naturalHeight) : false
};
})["catch"](function (ca) { return { ok: false, motivo: ca.message }; });
};
b.abrirComparativo = function (aa, ba, ca) {
if (!c || !c.alive) return Promise.resolve({ ok: false, motivo: "O visualizador não está aberto." });
return Promise.all([u(aa), u(ba)]).then(function (da) {
t();
var ea = v(da[0]), fa = v(da[1]);
c.esferaA = ea.mesh; c.texA = ea.tex;
c.esferaB = fa.mesh; c.texB = fa.tex;
c.scene.add(ea.mesh); c.scene.add(fa.mesh);
c.modo = "comparativo";
c.cortina = 0.5;
c.ponto = ca || null;
w();
return { ok: true };
})["catch"](function (da) { return { ok: false, motivo: da.message }; });
};
b.cortina = function (aa) {
if (!c) return 0;
if (aa !== undefined) c.cortina = Math.max(0, Math.min(1, l(aa, 0.5)));
return c.cortina;
};
function w() {
var aa = c.ponto || {};
c.yaw = n() ? n().normalizarYaw(l(aa.nortear, 0)) : l(aa.nortear, 0);
c.pitch = l(aa.horizonte, 0);
}
b.olharPara = function (aa, ba, ca) {
if (!c) return;
c.yaw = n() ? n().normalizarYaw(aa) : l(aa, 0);
c.pitch = Math.max(-89, Math.min(89, l(ba, 0)));
if (ca !== undefined) c.fov = Math.max(e, Math.min(f, l(ca, g)));
};
b.pose = function () {
if (!c) return { yaw: 0, pitch: 0, fov: g };
return { yaw: c.yaw, pitch: c.pitch, fov: c.fov };
};
b.zoom = function (aa) {
if (!c) return;
c.fov = Math.max(e, Math.min(f, c.fov + l(aa, 0)));
};
b.girarPara = function (aa, ba, ca) {
if (!c || !c.alive) return { ok: false, motivo: "O visualizador não está aberto." };
var da = (ca === undefined || ca === null) ? k : Math.max(0, l(ca, k));
var ea = n() ? n().normalizarYaw(aa) : l(aa, 0);
var fa = Math.max(-89, Math.min(89, l(ba, c.pitch)));
if (da <= 0) {
c.anim = null;
b.olharPara(ea, fa);
x();
return { ok: true, ms: 0 };
}
c.anim = {
y0: c.yaw, p0: c.pitch,
dy: n() ? n().difYaw(c.yaw, ea) : (ea - c.yaw),
dp: fa - c.pitch,
t0: o(), ms: da
};
return { ok: true, ms: da };
};
b.girarParaCorrigido = function (aa, ba, ca) {
if (!c || !c.alive) return { ok: false, motivo: "O visualizador não está aberto." };
var da = (ba === undefined || ba === null);
var ea = p({ yaw: aa, pitch: da ? 0 : l(ba, 0) });
return b.girarPara(ea.yaw, da ? c.pitch : ea.pitch, ca);
};
function x() {
if (c && typeof c.onMover === "function") {
try { c.onMover(b.poseCorrigida()); } catch (aa) {}
}
}
function y() {
var aa = c.anim;
if (!aa) return;
var ba = aa.ms > 0 ? ((o() - aa.t0) / aa.ms) : 1;
if (!(ba > 0)) ba = 0;
if (ba > 1) ba = 1;
var ca = 1 - Math.pow(1 - ba, 3);
var da = aa.y0 + aa.dy * ca;
c.yaw = n() ? n().normalizarYaw(da) : da;
c.pitch = Math.max(-89, Math.min(89, aa.p0 + aa.dp * ca));
if (ba >= 1) {
c.anim = null;
x();
}
}
function z() {
var aa = c.T;
var ba = new aa.Euler(c.pitch * Math.PI / 180, -c.yaw * Math.PI / 180, 0, "YXZ");
c.camera.quaternion.setFromEuler(ba);
if (Math.abs(c.camera.fov - c.fov) > 0.01) {
c.camera.fov = c.fov;
c.camera.updateProjectionMatrix();
}
}
var A = {};
function B() {
var aa = c.renderer.domElement;
A.down = function (ca) {
c.anim = null;
c.arrastando = true; c.moveu = 0;
var da = D(ca);
c.lx = da.x; c.ly = da.y;
aa.style.cursor = "grabbing";
if (ca.touches && ca.touches.length === 2) c.pinch = E(ca);
};
A.move = function (ca) {
if (ca.touches && ca.touches.length === 2) {
var da = E(ca);
if (c.pinch) b.zoom((c.pinch - da) * 0.15);
c.pinch = da;
ca.preventDefault();
return;
}
if (!c.arrastando) return;
var ea = D(ca);
var fa = ea.x - c.lx, ga = ea.y - c.ly;
c.lx = ea.x; c.ly = ea.y;
c.moveu += Math.abs(fa) + Math.abs(ga);
var ha = (c.fov / 75) * 0.16;
c.yaw = n() ? n().normalizarYaw(c.yaw - fa * ha) : (c.yaw - fa * ha);
c.pitch = Math.max(-89, Math.min(89, c.pitch - ga * ha));
if (typeof c.onMover === "function") { try { c.onMover(b.poseCorrigida()); } catch (ia) {} }
if (ca.preventDefault) ca.preventDefault();
};
A.up = function (ca) {
var da = c.moveu > 6;
c.arrastando = false; c.pinch = 0;
aa.style.cursor = "grab";
if (!da && typeof c.onClicar === "function") {
var ea = F(ca);
if (ea) { try { c.onClicar(ea); } catch (fa) {} }
}
};
A.roda = function (ca) {
b.zoom(l(ca.deltaY, 0) * 0.05);
if (ca.preventDefault) ca.preventDefault();
};
A.resize = function () { Y(); };
A.tecla = function (ca) { X(ca); };
A.escFalsa = function (ca) {
if (!c || !c.alive || !c.tcFalsa) return;
var da = ca.key || "", ea = ca.keyCode || ca.which || 0;
if (da !== "Escape" && da !== "Esc" && ea !== 27) return;
if (V(ca)) return;
b.telaCheia(false);
if (ca.preventDefault) ca.preventDefault();
};
A.tcMudou = function () {
if (!c || !c.alive) return;
if (c.tcFalsa) return;
if (L() === c.host) P();
else Q();
N();
M();
};
aa.addEventListener("mousedown", A.down);
aa.addEventListener("touchstart", A.down, { passive: true });
a.addEventListener("mousemove", A.move);
aa.addEventListener("touchmove", A.move, { passive: false });
a.addEventListener("mouseup", A.up);
aa.addEventListener("touchend", A.up);
aa.addEventListener("wheel", A.roda, { passive: false });
a.addEventListener("resize", A.resize);
var ba = a.document;
ba.addEventListener("fullscreenchange", A.tcMudou, false);
ba.addEventListener("webkitfullscreenchange", A.tcMudou, false);
ba.addEventListener("MSFullscreenChange", A.tcMudou, false);
}
function C() {
if (!c) return;
var aa = c.renderer.domElement;
try {
aa.removeEventListener("mousedown", A.down);
aa.removeEventListener("touchstart", A.down);
a.removeEventListener("mousemove", A.move);
aa.removeEventListener("touchmove", A.move);
a.removeEventListener("mouseup", A.up);
aa.removeEventListener("touchend", A.up);
aa.removeEventListener("wheel", A.roda);
a.removeEventListener("resize", A.resize);
var ba = a.document;
ba.removeEventListener("keydown", A.tecla, false);
ba.removeEventListener("keydown", A.escFalsa, false);
ba.removeEventListener("fullscreenchange", A.tcMudou, false);
ba.removeEventListener("webkitfullscreenchange", A.tcMudou, false);
ba.removeEventListener("MSFullscreenChange", A.tcMudou, false);
} catch (ca) {}
}
function D(aa) {
var ba = (aa.touches && aa.touches[0]) ? aa.touches[0] : aa;
return { x: l(ba.clientX, 0), y: l(ba.clientY, 0) };
}
function E(aa) {
var ba = aa.touches[0], ca = aa.touches[1];
return Math.sqrt(Math.pow(ba.clientX - ca.clientX, 2) + Math.pow(ba.clientY - ca.clientY, 2));
}
function F(aa) {
if (!c) return null;
var ba = c.renderer.domElement;
var ca = ba.getBoundingClientRect();
var da = (aa.changedTouches && aa.changedTouches[0]) ? aa.changedTouches[0] : aa;
var ea = ((l(da.clientX, 0) - ca.left) / (ca.width || 1)) * 2 - 1;
var fa = -((l(da.clientY, 0) - ca.top) / (ca.height || 1)) * 2 + 1;
var ga = c.T;
var ha = new ga.Vector3(ea, fa, 0.5).unproject(c.camera).sub(c.camera.position).normalize();
var ia = Math.asin(Math.max(-1, Math.min(1, ha.y))) * 180 / Math.PI;
var ja = Math.atan2(ha.x, -ha.z) * 180 / Math.PI;
var ka = { yaw: n() ? n().normalizarYaw(ja) : ja, pitch: ia };
var la = n() ? n().corrigir(ka, c.ponto) : ka;
return { yaw: ka.yaw, pitch: ka.pitch, corrigido: la, tela: { x: l(da.clientX, 0) - ca.left, y: l(da.clientY, 0) - ca.top } };
}
b.poseCorrigida = function () {
var aa = b.pose();
var ba = n() ? n().corrigir(aa, c && c.ponto) : aa;
return { yaw: aa.yaw, pitch: aa.pitch, fov: aa.fov, corrigido: ba };
};
b.aoClicar = function (aa) { if (c) c.onClicar = aa; };
b.aoMarcador = function (aa) {
if (!c) return;
c.onMarcador = aa;
if (c._marcLigado) return;
c._marcLigado = true;
c.camadaMarc.addEventListener("click", function (ba) {
var ca = ba.target;
while (ca && ca !== c.camadaMarc && !ca.getAttribute("data-mk")) ca = ca.parentNode;
var da = ca && ca.getAttribute && ca.getAttribute("data-mk");
if (da && typeof c.onMarcador === "function") { try { c.onMarcador(da); } catch (ea) {} }
});
};
b.aoMover = function (aa) { if (c) c.onMover = aa; };
b.marcadores = function (aa) {
if (!c) return;
c.marcadores = aa || [];
var ba = a.document;
c.camadaMarc.innerHTML = "";
c.elMarc = {};
for (var ca = 0; ca < c.marcadores.length; ca++) {
var da = c.marcadores[ca];
var ea = ba.createElement("button");
ea.type = "button";
ea.className = "t360-mk t360-mk-" + (da.tipo || "comentario");
ea.setAttribute("data-mk", da.id);
ea.style.cssText = "position:absolute;transform:translate(-50%,-50%);pointer-events:auto";
ea.title = da.rotulo || "";
ea.textContent = da.texto || "";
c.camadaMarc.appendChild(ea);
c.elMarc[da.id] = ea;
}
};
function G() {
if (!c || !c.marcadores.length) return;
var aa = c.T;
var ba = c.renderer.domElement;
var ca = ba.clientWidth, da = ba.clientHeight;
for (var ea = 0; ea < c.marcadores.length; ea++) {
var fa = c.marcadores[ea];
var ga = c.elMarc[fa.id];
if (!ga) continue;
var ha = n().direcao(l(fa.yaw, 0), l(fa.pitch, 0));
var ia = new aa.Vector3(ha.x, ha.y, ha.z).multiplyScalar(i * 0.5);
ia.project(c.camera);
if (ia.z > 1) { ga.style.display = "none"; continue; }
var ja = (ia.x * 0.5 + 0.5) * ca, ka = (-ia.y * 0.5 + 0.5) * da;
if (ja < -40 || ka < -40 || ja > ca + 40 || ka > da + 40) { ga.style.display = "none"; continue; }
ga.style.display = "";
ga.style.left = Math.round(ja) + "px";
ga.style.top = Math.round(ka) + "px";
}
}
var H = "t360-css-seta";
function I() {
var aa = a.document;
if (!aa || !aa.head || aa.getElementById(H)) return;
var ba = aa.createElement("style");
ba.id = H;
ba.textContent = [
".t360-setas{z-index:1}",
".t360-seta{display:inline-flex;align-items:center;justify-content:center;gap:6px;",
"max-width:190px;height:30px;padding:0 12px;border:0;border-radius:999px;",
"font-family:inherit;font-size:12px;font-weight:700;line-height:1;white-space:nowrap;",
"cursor:pointer;",
"overflow:clip;overflow-clip-margin:12px;",
"color:var(--t360-sobre-foto-claro,rgba(255,255,255,.94));",
"background:var(--t360-sobre-foto-escuro,rgba(0,0,0,.62));",
"text-shadow:0 1px 2px rgba(0,0,0,.85);",
"box-shadow:0 0 0 2px var(--t360-sobre-foto-claro,rgba(255,255,255,.94)),",
"0 0 0 4px var(--t360-sobre-foto-escuro,rgba(0,0,0,.62)),0 4px 10px rgba(0,0,0,.5);",
"transition:box-shadow .14s,background .14s}",
".t360-seta::after{content:\"\";position:absolute;left:50%;top:50%;width:44px;height:44px;",
"transform:translate(-50%,-50%);border-radius:999px}",
".t360-seta:hover{background:rgba(0,0,0,.82);",
"box-shadow:0 0 0 3px var(--t360-sobre-foto-claro,rgba(255,255,255,.94)),",
"0 0 0 5px var(--t360-sobre-foto-escuro,rgba(0,0,0,.62)),0 5px 14px rgba(0,0,0,.55)}",
".t360-seta:focus-visible{outline:2px solid var(--t360-sobre-foto-claro,rgba(255,255,255,.94));outline-offset:5px}",
".t360-seta-i{font-size:13px;line-height:1}",
".t360-seta[disabled]{opacity:.5;cursor:not-allowed;box-shadow:0 0 0 2px rgba(255,255,255,.6),0 0 0 4px rgba(0,0,0,.5)}"
].join("");
aa.head.insertBefore(ba, aa.head.firstChild);
}
b.setas = function (aa) {
if (!c || !c.alive) return;
I();
var ba = a.document;
var ca = aa || [], da = [], ea, fa;
for (ea = 0; ea < ca.length; ea++) {
fa = ca[ea];
if (!fa || !fa.pid) continue;
if (fa.yaw === null || fa.yaw === undefined) continue;
da.push(fa);
}
da.sort(function (ka, la) {
var ma = (ka.distancia === null || ka.distancia === undefined) ? 1e9 : l(ka.distancia, 1e9);
var na = (la.distancia === null || la.distancia === undefined) ? 1e9 : l(la.distancia, 1e9);
return na - ma;
});
c.setas = da;
c.camadaSetas.innerHTML = "";
c.elSeta = {};
for (ea = 0; ea < da.length; ea++) {
fa = da[ea];
var ga = m(fa.nome) || "Estação";
var ha = ba.createElement("button");
ha.type = "button";
ha.className = "t360-seta" + (fa.semFoto ? " t360-seta-sem-foto" : "");
ha.setAttribute("data-seta", m(fa.pid));
ha.style.cssText = "position:absolute;transform:translate(-50%,-50%);pointer-events:auto";
var ia = ba.createElement("span");
ia.className = "t360-seta-i";
ia.setAttribute("aria-hidden", "true");
ia.textContent = "▲";
ha.appendChild(ia);
var ja = ba.createElement("span");
ja.className = "t360-seta-nome";
ja.textContent = fa.semFoto ? (ga + " (sem foto)") : ga;
ha.appendChild(ja);
if (fa.semFoto) {
ha.disabled = true;
ha.setAttribute("aria-disabled", "true");
ha.tabIndex = -1;
ha.title = "\"" + ga + "\" ainda não tem foto — não há para onde ir. "
+ "Tire a foto dessa estação e a passagem abre sozinha.";
} else {
ha.title = "Ir para \"" + ga + "\"" + (m(fa.nivel) ? " · " + m(fa.nivel) : "");
}
c.camadaSetas.appendChild(ha);
c.elSeta[m(fa.pid)] = ha;
}
};
b.aoSeta = function (aa) {
if (!c) return;
c.onSeta = aa;
if (c._setaLigado) return;
c._setaLigado = true;
c.camadaSetas.addEventListener("click", function (ba) {
var ca = ba.target;
while (ca && ca !== c.camadaSetas && !(ca.getAttribute && ca.getAttribute("data-seta"))) ca = ca.parentNode;
if (!ca || !ca.getAttribute) return;
var da = ca.getAttribute("data-seta");
if (!da) return;
if (ca.disabled) return;
if (typeof c.onSeta === "function") { try { c.onSeta(da); } catch (ea) {} }
});
};
function J() {
var aa = (c && c.ponto) || {};
var ba = l(aa.panoCobV, 0);
if (!(ba > 0) || ba >= 180) return null;
var ca = Math.max(0, ba / 2 - 3);
var da = l(aa.panoCentroPitch, 0);
return { min: da - ca, max: da + ca };
}
function K() {
if (!c || !c.setas.length || !n()) return;
var aa = c.T;
var ba = c.renderer.domElement;
var ca = ba.clientWidth, da = ba.clientHeight;
var ea = J();
for (var fa = 0; fa < c.setas.length; fa++) {
var ga = c.setas[fa];
var ha = c.elSeta[m(ga.pid)];
if (!ha) continue;
var ia = (ga.pitch === null || ga.pitch === undefined) ? j : l(ga.pitch, j);
var ja = p({ yaw: l(ga.yaw, 0), pitch: ia });
if (ea) ja.pitch = Math.max(ea.min, Math.min(ea.max, ja.pitch));
var ka = n().direcao(ja.yaw, ja.pitch);
var la = new aa.Vector3(ka.x, ka.y, ka.z).multiplyScalar(i * 0.5);
la.project(c.camera);
if (la.z > 1) { ha.style.display = "none"; continue; }
var ma = (la.x * 0.5 + 0.5) * ca, na = (-la.y * 0.5 + 0.5) * da;
if (ma < -110 || na < -40 || ma > ca + 110 || na > da + 40) { ha.style.display = "none"; continue; }
ha.style.display = "";
ha.style.left = Math.round(ma) + "px";
ha.style.top = Math.round(na) + "px";
}
}
function L() {
var aa = a.document;
return aa.fullscreenElement || aa.webkitFullscreenElement || aa.msFullscreenElement || null;
}
b.emTelaCheia = function () {
if (!c || !c.alive) return false;
if (c.tcFalsa) return true;
return !!(c.host && L() === c.host);
};
b.aoTelaCheia = function (aa) { if (c) c.onTelaCheia = aa; };
function M() {
if (c && typeof c.onTelaCheia === "function") {
try { c.onTelaCheia(b.emTelaCheia(), c.tcFalsa ? "falsa" : "real"); } catch (aa) {}
}
}
function N() {
Y();
try { a.requestAnimationFrame(function () { Y(); }); } catch (aa) {}
a.setTimeout(Y, 60);
a.setTimeout(Y, 260);
}
function O() {
if (!c || c.hostCssGuardado) return;
c.hostCssGuardado = true;
c.hostCssAntes = c.host.getAttribute("style");
}
function P() {
if (!c) return;
var aa = c.host.style;
aa.width = "100%"; aa.height = "100%";
aa.maxWidth = "none"; aa.maxHeight = "none";
aa.borderRadius = "0";
}
function Q() {
if (!c || !c.hostCssGuardado) return;
if (c.hostCssAntes === null || c.hostCssAntes === undefined) c.host.removeAttribute("style");
else c.host.setAttribute("style", c.hostCssAntes);
c.hostCssGuardado = false;
c.hostCssAntes = null;
}
function R() {
O();
var aa = c.host.style;
aa.position = "fixed";
aa.left = "0"; aa.top = "0"; aa.right = "0"; aa.bottom = "0";
aa.width = "100%"; aa.height = "100%";
aa.maxWidth = "none"; aa.maxHeight = "none";
aa.margin = "0"; aa.borderRadius = "0";
aa.zIndex = "9999";
try { c.host.classList.add("t360-tela-cheia"); } catch (ba) {}
c.tcFalsa = true;
try { a.document.addEventListener("keydown", A.escFalsa, false); } catch (ba) {}
N();
}
function S() {
if (!c) return;
c.tcFalsa = false;
try { a.document.removeEventListener("keydown", A.escFalsa, false); } catch (aa) {}
try { c.host.classList.remove("t360-tela-cheia"); } catch (aa) {}
Q();
N();
}
function T() {
if (!c) return;
if (c.tcFalsa) { S(); return; }
if (L() === c.host) {
var aa = a.document.exitFullscreen || a.document.webkitExitFullscreen || a.document.msExitFullscreen;
try { if (aa) aa.call(a.document); } catch (ba) {}
}
Q();
}
function U(aa) {
return new Promise(function (ba) {
var ca = aa.requestFullscreen || aa.webkitRequestFullscreen || aa.msRequestFullscreen;
if (!ca) { ba(false); return; }
var da = false;
function ea(ha) { if (da) return; da = true; ba(!!ha); }
var fa = a.setTimeout(function () { ea(L() === aa); }, 500);
try {
var ga = ca.call(aa);
if (ga && typeof ga.then === "function") {
ga.then(function () { a.clearTimeout(fa); ea(true); },
function () { a.clearTimeout(fa); ea(false); });
}
} catch (ha) {
a.clearTimeout(fa);
ea(false);
}
});
}
b.telaCheia = function (aa) {
if (!c || !c.alive) return Promise.resolve({ ok: false, motivo: "O visualizador não está aberto." });
var ba = b.emTelaCheia();
var ca = (aa === undefined || aa === null) ? !ba : !!aa;
if (ca === ba) {
return Promise.resolve({ ok: true, modo: ba ? (c.tcFalsa ? "falsa" : "real") : "nenhuma" });
}
if (!ca) {
if (c.tcFalsa) {
S();
M();
return Promise.resolve({ ok: true, modo: "nenhuma" });
}
var da = a.document.exitFullscreen || a.document.webkitExitFullscreen || a.document.msExitFullscreen;
try { if (da) da.call(a.document); } catch (ea) {}
return Promise.resolve({ ok: true, modo: "nenhuma" });
}
O();
return U(c.host).then(function (ea) {
if (ea) {
P();
N();
M();
return { ok: true, modo: "real" };
}
R();
M();
return { ok: true, modo: "falsa" };
});
};
function V(aa) {
var ba = (aa && aa.target) || null;
try { if (!ba) ba = a.document.activeElement; } catch (da) {}
if (!ba) return false;
if (ba.isContentEditable) return true;
if (ba.getAttribute && ba.getAttribute("contenteditable") === "true") return true;
var ca = m(ba.tagName).toUpperCase();
return ca === "INPUT" || ca === "TEXTAREA" || ca === "SELECT" || ca === "OPTION";
}
function W(aa, ba) {
c.anim = null;
var ca = c.yaw + l(aa, 0);
c.yaw = n() ? n().normalizarYaw(ca) : ca;
c.pitch = Math.max(-89, Math.min(89, c.pitch + l(ba, 0)));
x();
}
function X(aa) {
if (!c || !c.alive) return;
if (aa.ctrlKey || aa.metaKey || aa.altKey) return;
if (V(aa)) return;
var ba = a.document;
if (!c.host || !ba.body || !ba.body.contains(c.host)) return;
var ca = aa.key || "", da = aa.keyCode || aa.which || 0;
var ea = (c.fov / 75) * (aa.shiftKey ? 12 : 4);
var fa = true;
if (ca === "ArrowLeft" || ca === "Left" || da === 37) W(-ea, 0);
else if (ca === "ArrowRight" || ca === "Right" || da === 39) W(ea, 0);
else if (ca === "ArrowUp" || ca === "Up" || da === 38) W(0, ea);
else if (ca === "ArrowDown" || ca === "Down" || da === 40) W(0, -ea);
else if (ca === "+" || ca === "=" || ca === "Add" || da === 107 || da === 187 || da === 61) { c.anim = null; b.zoom(-4); }
else if (ca === "-" || ca === "_" || ca === "Subtract" || da === 109 || da === 189 || da === 173) { c.anim = null; b.zoom(4); }
else if (ca === "Escape" || ca === "Esc" || da === 27) {
if (b.emTelaCheia()) b.telaCheia(false);
else fa = false;
} else fa = false;
if (fa && aa.preventDefault) aa.preventDefault();
}
b.teclado = function (aa) {
if (!c || !c.alive) return false;
var ba = (aa === undefined || aa === null) ? true : !!aa;
if (ba === !!c.tecladoLigado) return ba;
try {
if (ba) a.document.addEventListener("keydown", A.tecla, false);
else a.document.removeEventListener("keydown", A.tecla, false);
} catch (ca) { return !!c.tecladoLigado; }
c.tecladoLigado = ba;
return ba;
};
b.sobrepor = function (aa, ba) {
if (!c) return;
var ca = c.camadaSobre;
if (!aa) { ca.style.display = "none"; return; }
var da = c.renderer.domElement;
var ea = da.clientWidth, fa = da.clientHeight;
ca.width = ea; ca.height = fa;
var ga = ca.getContext("2d");
if (!ga) return;
ga.clearRect(0, 0, ea, fa);
ga.globalAlpha = Math.max(0, Math.min(1, l(ba, 0.5)));
try { ga.drawImage(aa, 0, 0, ea, fa); } catch (ha) {}
ga.globalAlpha = 1;
ca.style.display = "";
};
function Y() {
if (!c || !c.alive) return;
var aa = c.host;
var ba = aa.clientWidth, ca = aa.clientHeight;
if (!ba || !ca) return;
c.renderer.setSize(ba, ca, false);
c.camera.aspect = ba / ca;
c.camera.updateProjectionMatrix();
}
b.redimensionar = Y;
function Z() {
if (!c || !c.alive) return;
y();
z();
var aa = c.renderer, ba = c.T;
var ca = aa.domElement.width, da = aa.domElement.height;
if (c.modo === "comparativo" && c.esferaB) {
var ea = Math.round(ca * c.cortina);
aa.setScissorTest(true);
c.esferaA.visible = true; c.esferaB.visible = false;
aa.setScissor(0, 0, ea, da); aa.setViewport(0, 0, ca, da);
aa.render(c.scene, c.camera);
c.esferaA.visible = false; c.esferaB.visible = true;
aa.setScissor(ea, 0, ca - ea, da);
aa.render(c.scene, c.camera);
aa.setScissorTest(false);
c.esferaA.visible = true;
} else {
aa.render(c.scene, c.camera);
}
K();
G();
_();
for (var fa = 0; fa < c.ticks.length; fa++) { try { c.ticks[fa](); } catch (ga) {} }
}
function _() {
var aa = c && c.camadaVazio;
if (!aa) return;
var ba = (c && c.ponto) || {};
var ca = l(ba.panoCobH, 0), da = l(ba.panoCobV, 0);
if ((!(ca > 0) || ca >= 360) && (!(da > 0) || da >= 180)) {
if (aa.style.display !== "none") { aa.style.display = "none"; aa.innerHTML = ""; }
return;
}
var ea = l(ba.panoCentroPitch, 0);
var fa = c.yaw, ga = c.pitch;
var ha = ((fa % 360) + 540) % 360 - 180;
var ia = (ca > 0 && ca < 360) && Math.abs(ha) > ca / 2;
var ja = (da > 0 && da < 180) && (ga > ea + da / 2 || ga < ea - da / 2);
if (!ia && !ja) {
if (aa.style.display !== "none") { aa.style.display = "none"; aa.innerHTML = ""; }
return;
}
if (aa.style.display === "none") {
aa.innerHTML = '<span style="display:inline-block;max-width:430px;text-align:left;'
+ 'background:rgba(9,15,26,.90);border:1px solid rgba(148,163,184,.38);border-radius:12px;'
+ 'padding:11px 15px;box-shadow:0 6px 22px rgba(0,0,0,.5);'
+ 'font:500 13px/1.5 system-ui,-apple-system,\'Segoe UI\',Roboto,sans-serif;color:#e2e8f0">'
+ '<b style="display:block;font-size:14.5px;margin-bottom:3px;color:#fff">Aqui a foto acabou</b>'
+ "Esta estação foi fotografada em "
+ (ca > 0 && ca < 360 ? Math.round(ca) + "° de giro" : "toda a volta")
+ (da > 0 && da < 180 ? " por " + Math.round(da) + "° de altura" : "")
+ ". Volte para a parte colorida — fora dela não há o que ver nem o que medir.</span>";
aa.style.display = "block";
}
}
function $() {
if (!c || !c.alive) return;
Z();
c.raf = a.requestAnimationFrame($);
}
b.quadro = function () {
if (!c || !c.alive) return null;
Z();
return c.renderer.domElement;
};
b.aoQuadro = function (aa) { if (c && typeof aa === "function") c.ticks.push(aa); };
a.Tour360View = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
