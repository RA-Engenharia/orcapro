/*RA:f648439382b17e042734ab952cc6d529:c8fbf1e8826efbf8eea041a5a393d087*/
(function (a) {
"use strict";
var b = "orcapro:tela:bim-fundo:v1";
var c = [{ id: "padrao", rotulo: "Padrão" }, { id: "nuvens", rotulo: "Céu com nuvens" }, { id: "tarde", rotulo: "Fim de tarde" }, { id: "branco", rotulo: "Branco" }, { id: "preto", rotulo: "Preto" }];
var d = { branco: 0xffffff, preto: 0x000000 };
var e = { branco: "#ffffff", preto: "#000000" };
var f = {
nuvens: { url: "img/ceus/fundo/nuvens.jpg", nevoa: [0.80, 0.84, 0.90], chao: [0.890, 0.910, 0.935], giro: 0.10 },
tarde: { url: "img/ceus/fundo/tarde.jpg", nevoa: [0.90, 0.86, 0.80], chao: [0.920, 0.898, 0.870], giro: 0.10 }
};
var g = Math.PI / 180, h = 35 * g, i = 45;
function j(w) { w = String(w || ""); return d.hasOwnProperty(w) || f.hasOwnProperty(w) ? w : "padrao"; }
function k(w) { w = j(w); return f.hasOwnProperty(w) ? f[w] : null; }
function l(w) { w = j(w); return d.hasOwnProperty(w) ? d[w] : null; }
function m(w) {
w = j(w); if (e.hasOwnProperty(w)) return e[w]; if (!f.hasOwnProperty(w)) return null;
return "#" + f[w].chao.map(function (x) { return ("0" + Math.round(x * 255).toString(16)).slice(-2); }).join("");
}
function n(w) { w = +w || 0; return w >= 0 ? 0 : Math.min(h, -w * 0.75); }
function o(w) { w = +w || i; return w < 20 ? i : w; }
function p(w, x) {
var y = { uFoto: { value: null }, uTem: { value: 0 }, uRot: { value: new w.Matrix3() }, uTan: { value: new w.Vector2(1, 1) },
uAlfa: { value: 1 }, uGiro: { value: 0 }, uNevoa: { value: new w.Vector3(1, 1, 1) }, uChao: { value: new w.Vector3(1, 1, 1) } };
var z = new w.ShaderMaterial({ uniforms: y, depthTest: false, depthWrite: false, toneMapped: false, fog: false,
vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",
fragmentShader: "precision highp float; varying vec2 vP; uniform sampler2D uFoto; uniform float uTem, uGiro, uAlfa; uniform mat3 uRot; uniform vec2 uTan; uniform vec3 uNevoa, uChao;\n" +
"void main(){ vec3 d = normalize(uRot * vec3(vP * uTan, -1.0)); float e = asin(clamp(d.y, -1.0, 1.0));\n" +
" vec3 baixo = mix(uNevoa, uChao, smoothstep(0.0, 0.10, -e));\n" +
" vec3 foto = texture2D(uFoto, vec2(fract(atan(d.z, d.x) / 6.2831853 + uGiro), clamp(e / 1.5707963, 0.001, 0.999))).rgb;\n" +
" gl_FragColor = vec4(mix(baixo, foto, uTem * smoothstep(0.0, 0.09, e)), uAlfa); }" });
var A = new w.Mesh(new w.PlaneGeometry(2, 2), z);
A.name = "fundo-ceu"; A.frustumCulled = false; A.renderOrder = -1000; A.visible = false; A.userData.foraDaFoto = true;
A.matrixAutoUpdate = false; A.raycast = function () {};
var B = {}, C = null, D = new w.Matrix4(), E = new w.Vector3();
A.onBeforeRender = function (F, G, H) {
var I = H.matrixWorld.elements, J = Math.sqrt(I[8] * I[8] + I[9] * I[9] + I[10] * I[10]) || 1;
E.set(I[0], I[1], I[2]).normalize();
D.makeRotationAxis(E, n(Math.asin(Math.max(-1, Math.min(1, -I[9] / J))))).multiply(H.matrixWorld);
y.uRot.value.setFromMatrix4(D);
var K = Math.tan(o(H.fov) * g / 2) / (H.zoom || 1), L = H.aspect || 1;
y.uTan.value.set(K * L, K);
z.uniformsNeedUpdate = true;
};
A.userData.definir = function (F) {
var G = k(F); C = G ? j(F) : null; if (!G) return false;
y.uNevoa.value.fromArray(G.nevoa); y.uChao.value.fromArray(G.chao); y.uGiro.value = G.giro;
var H = B[C]; y.uTem.value = H && H.pronta ? 1 : 0; if (H) { y.uFoto.value = H.tex; return true; }
H = B[C] = { pronta: false, tex: null }; var I = C;
H.tex = new w.TextureLoader().load(G.url, function () { H.pronta = true; if (C === I) { y.uFoto.value = H.tex; y.uTem.value = 1; } if (x) x(I); },
undefined, function () { delete B[I]; });
H.tex.generateMipmaps = false; H.tex.minFilter = w.LinearFilter; H.tex.magFilter = w.LinearFilter; H.tex.wrapS = w.RepeatWrapping;
y.uFoto.value = H.tex; return true;
};
A.userData.alfa = function (F) { y.uAlfa.value = F; z.uniformsNeedUpdate = true; };
A.userData.pronta = function () { return !!(C && B[C] && B[C].pronta); };
return A;
}
function q(w, x) { return j(w) === "preto" ? 0xe6e6e6 : x; }
function r(w, x) { w = j(w); return x && w === "padrao" ? "nuvens" : w; }
function s(w, x) { return k(x) ? false : (w === null || w === undefined ? false : !!w); }
function t(w) {
var x = { fundo: "padrao", grade: null };
try {
w = w || (typeof localStorage !== "undefined" ? localStorage : null);
var y = w ? w.getItem(b) : null, z = y ? JSON.parse(y) : null;
if (z && typeof z === "object") { x.fundo = j(z.fundo); x.grade = typeof z.grade === "boolean" ? z.grade : null; }
} catch (A) { }
return x;
}
function u(w, x) {
try {
x = x || (typeof localStorage !== "undefined" ? localStorage : null);
if (!x) return false;
x.setItem(b, JSON.stringify({ fundo: j(w && w.fundo), grade: w && typeof w.grade === "boolean" ? w.grade : null }));
return true;
} catch (y) { return false; }
}
var v = { CHAVE: b, MODOS: c, modo: j, cor: l, css: m, ceu: k, desvioCeu: n, fovCeu: o, criarCeu: p, contorno: q, gradeEfetiva: s, efetivo: r, ler: t, gravar: u };
a.BimFundo = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
