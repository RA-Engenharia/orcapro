/*RA:0024ecd38cf76f762661655a3a118ec6:e1f33c471b57ab1faafac7465af2db07*/
(function (a) {
"use strict";
function b(t, u) { var v = Number(t); return t != null && t !== "" && isFinite(v) ? v : u; }
function c(t, u, v) { return t < u ? u : t > v ? v : t; }
function d(t) { var u = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(t || "")); return u ? [parseInt(u[1], 16) / 255, parseInt(u[2], 16) / 255, parseInt(u[3], 16) / 255] : null; }
function e(t) { return t <= 0.0031308 ? t * 12.92 : 1.055 * Math.pow(t, 1 / 2.4) - 0.055; }
function f(t) {
t = t || {};
var u = t.lado === "dir" ? 1 : -1, v = b(t.alto, 1), w = b(t.frente, 1), x = b(t.abre, 1) * u, y = Math.sqrt(x * x + v * v + w * w) || 1;
return [x / y, v / y, w / y];
}
function g(t, u, v, w) {
var x = Math.max(0.01, t.x1 - t.x0), y = Math.max(0.01, t.y1 - t.y0), z = (1000 / Math.max(1, b(u, 50))) / 25.4 * b(v, 170);
var A = b(w, 4096), B = Math.min(1, A / (Math.max(x, y) * z)); z *= B;
var C = x * y * z * z; if (C > 12e6) z *= Math.sqrt(12e6 / C);
return { ppm: z, W: Math.max(8, Math.round(x * z)), H: Math.max(8, Math.round(y * z)) };
}
var h = {
vidro: /vidro|glass|espelho|box de banho/i, agua: /^[aá]gua|[aá]gua da piscina|espelho d.[aá]gua/i,
planta: /folha|folhagem|flor|grama|gramado|tronco|caule|palmeira|arbusto|cerca viva|planta|vegeta|casca de|galho|jardim|hera|leaf|grass/i,
madeira: /madeira|mdf|ripad|deck|compensado|carvalho|freij|cumaru|wood/i, telha: /telha|metalic|zinco|tile roof/i,
terra: /^(terra|solo|argila|barro|aterro)(?![a-zç])/i,
metal: /a[cç]o|alum[ií]nio|metal|inox|ferro|cromad|latão|preto fosco/i
};
function i(t, u, v) {
var w = String(t || "").toUpperCase(), x = String(u || "");
if (h.agua.test(x)) return "agua";
if (/pastilha|mosaico|azulejo|tijolo|bloco/i.test(x)) return "acabamento";
if (v === "vidro" || h.vidro.test(x)) return "vidro";
if (/^IFC(SITE|GEOGRAPHICELEMENT|EARTHWORKS|GEOTECHNICAL)/.test(w)) return "terreno";
if (h.terra.test(x)) return "terreno";
if (h.planta.test(x)) return "planta";
if (/^IFCROOF/.test(w) || h.telha.test(x)) return "telhado";
if (/^IFC(WALL|CURTAINWALL)/.test(w)) return "parede";
if (/^IFC(SLAB|COVERING|RAMP|PAVEMENT)/.test(w)) return /^IFCCOVERING/.test(w) ? "acabamento" : "piso";
if (/^IFC(DOOR|WINDOW|PLATE)/.test(w)) return h.madeira.test(x) ? "madeira" : "esquadria";
if (/^IFC(COLUMN|BEAM|FOOTING|PILE|STAIR|MEMBER)/.test(w)) return h.madeira.test(x) ? "madeira" : "estrutura";
if (/^IFC(FURNI|SYSTEMFURNI)/.test(w)) return "movel";
if (/^IFC(SANITARY|FLOWTERMINAL)/.test(w)) return "louca";
if (h.madeira.test(x)) return "madeira";
return "outros";
}
function j(t, u) {
if (!/^(movel|outros|esquadria|louca)$/.test(t)) return t;
if (h.madeira.test(u)) return "madeira"; if (h.metal.test(u) && !/branc/i.test(u)) return "metal";
return t === "outros" && /concreto|ciment/i.test(u) ? "estrutura" : t;
}
function k(t) {
var u = {}, v = {}, w = {};
(t || []).forEach(function (x) {
var y = x && x.userData || {}, z = y.matOrig || (x && x.material), A, B, C, D, E; if (Array.isArray(z)) z = z[0]; if (!z || z.id == null) return;
A = z.userData || {}; B = A.tex || null; C = A.nomeMaterial || (B && (B.material || B.termo)) || z.name || ""; D = (y.tipo || "") + "|" + C + "|" + (B && B.classe || "");
E = w[D] || (w[D] = n.test(String(y.tipo || "").toUpperCase()) ? "tubo" : j(i(y.tipo, C, B && B.classe), C));
if (E === "outros" && z.transparent && z.opacity < 0.95) E = "vidro";
var F = u[z.id] || (u[z.id] = {}); F[E] = (F[E] || 0) + 1;
if (!v[z.id] || F[E] > F[v[z.id]]) v[z.id] = E;
});
return v;
}
function l(t) {
if (!t || t.estilo !== "linha") return null;
var u = t.cores && t.cores.face, v = d(t.linha || "#151515"), w = d(/^#/.test(u || "") ? u : "#f7f7f7"); if (!v || !w) return null;
function x(z) { return (0.299 * z[0] + 0.587 * z[1] + 0.114 * z[2]) * 255; }
function y(z) { return "#" + [0, 1, 2].map(function (A) { return ("0" + Math.round((v[A] + (w[A] - v[A]) * z) * 255).toString(16)).slice(-2); }).join(""); }
return Math.abs(x(v) - x(w)) > 160 ? { forte: y(0), media: y(0.3), fina: y(0.5) } : null;
}
function m(t, u) { if (!t) return null; return u === "tubo" ? "material" : t[u] || t.face || null; }
var n = /^IFC(PIPE|DUCT|CABLE|VALVE|FLOW(?!TERMINAL)|JUNCTIONBOX|OUTLET|SWITCHINGDEVICE|INTERCEPTOR|ELECTRICDISTRIBUTION|DISTRIBUTIONCHAMBER|REINFORC|TENDON|GRID|SPACE|OPENING)/;
function o(t, u) { var v = ((t && t.tom) || {})[u] || {}; return { satura: b(v.satura, b(t && t.satura, 1)), clareia: b(v.clareia, b(t && t.clareia, 0)) }; }
function p(t, u, v) {
var w = (t && t.paleta) || {}, x = w[u], y;
if (x && d(x)) return d(x);
if (t && !((t.manter || {})[u]) && t.cor && t.cor !== "material") { y = d(t.cor); if (y) return y; }
y = v || [0.85, 0.85, 0.85];
var z = o(t, u), A = z.satura, B = z.clareia, C = 0.299 * y[0] + 0.587 * y[1] + 0.114 * y[2];
return y.map(function (D) { D = C + (D - C) * A; return c(D + (1 - D) * B, 0, 1); });
}
function q(t, u) {
if (u.satura === 1 && !u.clareia) return;
t.onBeforeCompile = function (v) {
v.fragmentShader = v.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\nfloat tomL = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)); diffuseColor.rgb = mix(vec3(tomL), diffuseColor.rgb, " + u.satura.toFixed(3) + "); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), " + u.clareia.toFixed(3) + ");");
};
t.customProgramCacheKey = function () { return "tom:" + u.satura.toFixed(3) + ":" + u.clareia.toFixed(3); };
}
function r(t, u, v, w, x) {
x = x || {};
var y = t.THREE, z = t.renderer, A = Date.now();
function B(ya) { return new y.Vector3(ya[0], ya[1], ya[2]); }
var C = B(u.dir), D = B(u.up), E = B(u.r), F = B(u.O), G = g(v, x.escala, x.dpi, Math.min(4096, (z.capabilities && z.capabilities.maxTextureSize) || 4096));
var H = new y.Plane(B(u.n), u.c), I = new y.Scene(), J = [], K = {}, L = {}, M = new y.Box3(), N = 0;
var O = f(w.luz), P = E.clone().multiplyScalar(O[0]).addScaledVector(D, O[1]).addScaledVector(C, -O[2]).normalize();
var Q = x.chaoY != null && isFinite(x.chaoY) ? new y.Plane(new y.Vector3(0, 1, 0), -x.chaoY + 0.02) : null;
var R = u.dir[1] < -0.9 ? 1.2 : 0, S = R ? new y.Plane(C.clone().negate(), F.dot(C) + b(u.d0, 0) + b(u.prof, 100)) : null;
var T = b(w.sombra, 0) > 0, U = 1 - b(w.sombra, 0), V = b(w.sombra, 0) / Math.max(0.2, O[2]);
function W(ya) {
var za = ya && x.mapas && x.mapas[ya.slug]; if (!za || !za.image) return null;
if (!L[ya.slug]) { var Aa = za.clone(); Aa.encoding = y.LinearEncoding; Aa.needsUpdate = true; L[ya.slug] = Aa; J.push(Aa); }
return L[ya.slug];
}
function X(ya) {
var za = ya.userData.matOrig || ya.material; if (Array.isArray(za)) za = za[0]; if (!za) return null;
var Aa = za.userData || {}, Ba = Aa.tex || null, Ca = Aa.nomeMaterial || (Ba && (Ba.material || Ba.termo)) || za.name || "", Da = i(ya.userData.tipo, Ca, Ba && Ba.classe);
if (Da !== "vidro" && Da !== "agua" && za.transparent && za.opacity < 0.6 && !Ba) Da = "vidro";
if (w.esconde && w.esconde[Da]) return null;
var Ea = Aa.corLin || (Aa._linha && Aa._linha.c) || za.color, Fa = Ea ? [e(Ea.r), e(Ea.g), e(Ea.b)] : [0.85, 0.85, 0.85];
var Ga = w.textura && (w.textura === true || w.textura[Da]) && !((w.paleta || {})[Da]) ? Ba : null, Ha = Ga && Ga.slug && t.temUv(ya, Ga) ? W(Ga) : null;
var Ia = p(w, Da, Fa), Ja = 1, Ka = Ha && t.media ? t.media(Ga.slug) : null;
if (Ha && Ka) Ia = Fa.map(function (Pa, Qa) { return c(Pa / Math.max(0.08, Ka[Qa]), 0, 1.7); });
if (Da === "vidro") { var La = w.vidro || {}; Ia = d(La.cor) || [0.82, 0.9, 0.92]; Ja = b(La.op, 0.45); Ha = null; }
if (Da === "agua" && w.agua) { Ia = d(w.agua.cor) || Ia; Ja = b(w.agua.op, 0.8); }
var Ma = Q && (Da !== "agua" || !x.aguaCortada);
var Na = [Ma ? 1 : 0, Da === "vidro", Ha ? Ga.slug + ":" + Da : "", Ja, Ia.map(function (Pa) { return Math.round(Pa * 255); }).join("-")].join("|");
if (!K[Na]) {
var Oa = new y.MeshLambertMaterial({ side: y.DoubleSide, transparent: Ja < 1, opacity: Ja, depthWrite: Ja >= 1 });
Oa.color.setRGB(Ia[0], Ia[1], Ia[2], y.LinearSRGBColorSpace); if (Ha) { Oa.map = Ha; q(Oa, o(w, Da)); }
Oa.clippingPlanes = Ma ? [H, Q] : S && Da !== "agua" ? [H, S] : [H]; Oa.clipShadows = true; Oa.toneMapped = false; Oa.userData.semSombra = Ja < 1; Oa.userData.grupo = Da;
K[Na] = Oa; J.push(Oa);
}
return K[Na];
}
function Y(ya) {
if (!ya.isMesh || !ya.geometry || !ya.geometry.attributes || !ya.geometry.attributes.position || n.test(String(ya.userData.tipo || "").toUpperCase())) return;
var za = X(ya); if (!za) return;
var Aa = new y.Mesh(ya.geometry, za); Aa.matrixAutoUpdate = false; Aa.matrix.copy(ya.matrixWorld); Aa.matrixWorld.copy(ya.matrixWorld); Aa.frustumCulled = false;
Aa.castShadow = T && !za.userData.semSombra; Aa.receiveShadow = T;
if (ya.geometry.boundingBox == null) ya.geometry.computeBoundingBox();
M.union(ya.geometry.boundingBox.clone().applyMatrix4(ya.matrixWorld)); I.add(Aa); N++;
}
t.malhas(Y, x.oculta || null);
if (!N) return { ok: false, erro: "sem peças para pintar" };
I.matrixWorldAutoUpdate = true;
I.add(new y.AmbientLight(new y.Color().setRGB(1, 1, 1, y.LinearSRGBColorSpace), U));
var Z = new y.DirectionalLight(new y.Color().setRGB(1, 1, 1, y.LinearSRGBColorSpace), V), _ = M.getCenter(new y.Vector3()), $ = M.getSize(new y.Vector3()).length() / 2 + 1;
Z.position.copy(_).addScaledVector(P, $ * 2); Z.target.position.copy(_); I.add(Z); I.add(Z.target);
if (T) {
var aa = Z.shadow.camera; Z.castShadow = true; aa.left = -$; aa.right = $; aa.top = $; aa.bottom = -$; aa.near = 0.1; aa.far = $ * 4; aa.updateProjectionMatrix();
var ba = Math.min(4096, (z.capabilities && z.capabilities.maxTextureSize) || 4096); Z.shadow.mapSize.set(ba, ba); Z.shadow.radius = 1.2;
Z.shadow.normalBias = $ / ba * 6; Z.shadow.bias = -0.0006;
}
var ca = w.neblina; if (ca && ca.ate > 0) { var da = d(ca.cor || x.papel || "#ffffff"); I.fog = new y.Fog(0, b(ca.de, 0) + 1, b(ca.ate, 30) + 1); I.fog.color.setRGB(da[0], da[1], da[2], y.LinearSRGBColorSpace); }
var ea = (v.x0 + v.x1) / 2, fa = -(v.y0 + v.y1) / 2, ga = (v.x1 - v.x0) / 2, ha = (v.y1 - v.y0) / 2;
var ia = new y.OrthographicCamera(-ga, ga, ha, -ha, 0.01, 1 + b(u.prof, 100) + R);
ia.position.copy(F).addScaledVector(E, ea).addScaledVector(D, fa).addScaledVector(C, b(u.d0, 0) - 1); ia.up.copy(D); ia.lookAt(ia.position.clone().add(C)); ia.updateProjectionMatrix(); ia.updateMatrixWorld(true);
var ja = { clip: z.clippingPlanes, loc: z.localClippingEnabled, tm: z.toneMapping, ac: z.autoClear, cor: z.getClearColor(new y.Color()).clone(), al: z.getClearAlpha(), rt: z.getRenderTarget(), se: z.shadowMap.enabled, tp: z.shadowMap.type, au: z.shadowMap.autoUpdate };
var ka = null, la = null;
try {
ka = new y.WebGLRenderTarget(G.W, G.H, { depthBuffer: true, stencilBuffer: true, samples: 4 });
z.clippingPlanes = []; z.localClippingEnabled = true; z.toneMapping = y.NoToneMapping; z.autoClear = true;
z.shadowMap.enabled = T; z.shadowMap.type = y.PCFSoftShadowMap; z.shadowMap.autoUpdate = true;
z.setRenderTarget(ka); z.setClearColor(0x000000, 0); z.clear(); z.render(I, ia);
la = new Uint8Array(G.W * G.H * 4); z.readRenderTargetPixels(ka, 0, 0, G.W, G.H, la);
} finally {
z.setRenderTarget(ja.rt); z.clippingPlanes = ja.clip; z.localClippingEnabled = ja.loc; z.toneMapping = ja.tm; z.autoClear = ja.ac; z.setClearColor(ja.cor, ja.al);
z.shadowMap.enabled = ja.se; z.shadowMap.type = ja.tp; z.shadowMap.autoUpdate = ja.au;
if (ka) ka.dispose(); if (Z.shadow && Z.shadow.map) Z.shadow.map.dispose(); if (Z.dispose) Z.dispose();
J.forEach(function (ya) { try { ya.dispose(); } catch (za) { } });
}
var ma = a.document.createElement("canvas"); ma.width = G.W; ma.height = G.H;
var na = ma.getContext("2d"), oa = na.createImageData(G.W, G.H), pa = oa.data, qa, ra, sa, ta, ua, va = d(x.papel || "#ffffff") || [1, 1, 1], wa = !!x.jpeg;
for (qa = 0; qa < G.H; qa++) {
sa = (G.H - 1 - qa) * G.W * 4; ta = qa * G.W * 4;
for (ra = 0; ra < G.W; ra++, sa += 4, ta += 4) {
ua = la[sa + 3] / 255;
if (wa) { pa[ta] = la[sa] + va[0] * 255 * (1 - ua); pa[ta + 1] = la[sa + 1] + va[1] * 255 * (1 - ua); pa[ta + 2] = la[sa + 2] + va[2] * 255 * (1 - ua); pa[ta + 3] = 255; }
else if (ua > 0) { pa[ta] = la[sa] / ua; pa[ta + 1] = la[sa + 1] / ua; pa[ta + 2] = la[sa + 2] / ua; pa[ta + 3] = la[sa + 3]; }
}
}
na.putImageData(oa, 0, 0);
if (x.tela) return { ok: true, tela: ma, x: v.x0, y: v.y0, w: v.x1 - v.x0, h: v.y1 - v.y0, px: [G.W, G.H], malhas: N, materiais: Object.keys(K).length, ms: Date.now() - A };
var xa = wa ? ma.toDataURL("image/jpeg", 0.9) : ma.toDataURL("image/png");
return { ok: true, url: xa, x: v.x0, y: v.y0, w: v.x1 - v.x0, h: v.y1 - v.y0, px: [G.W, G.H], malhas: N, materiais: Object.keys(K).length, ms: Date.now() - A };
}
var s = { rumoDaLuz: f, resolucao: g, grupoDe: i, gruposDosMateriais: k, cor3d: m, linhas3d: l, tomDe: o, tintaDe: p, foto: r };
a.BimVisualFundo = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
