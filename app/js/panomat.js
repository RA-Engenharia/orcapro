/*RA:d69bc25c3cbb3ce9ea0a9703723d0311:aaacb502924d672d9eefdaccb590d2dc*/
(function (a) {
"use strict";
var b = {}, c = {}, d = null, e = { value: 1 };
function f(E, F, G, H) {
var I = new E.DataTexture(F, G, G, E.RGBAFormat); I.wrapS = I.wrapT = E.RepeatWrapping; I.magFilter = E.LinearFilter; I.minFilter = E.LinearMipmapLinearFilter; I.generateMipmaps = true; I.anisotropy = 8;
if (H) { if ("colorSpace" in I && E.SRGBColorSpace) I.colorSpace = E.SRGBColorSpace; else I.encoding = E.sRGBEncoding; } I.needsUpdate = true; return I;
}
var g = {}, h = [], i = [], j = [], k = null, l = "js/", m = false;
function n(E) { var F = Math.round(255 * (E <= 0.0031308 ? 12.92 * E : 1.055 * Math.pow(E, 1 / 2.4) - 0.055)); return new Uint8Array([F, F, F, 255]); }
function o(E, F, G) { E.dispose(); E.image = { data: new Uint8Array(F.buffer), width: G, height: G }; E.needsUpdate = true; }
function p(E, F) { var G = g[E]; if (!G || !F) return; delete g[E]; G(F); }
function q(E) { if (!g[E]) return; var F = a.PanoTextura, G = E === "amassado" ? F.amassado() : F.mapas(E); F.solta(E); p(E, G); }
function r(E) { var F = 0; Object.keys(g).forEach(function (G) { if (E && !(E.userData && E.userData.pano === G)) return; var H; for (H = 0; H < j.length; H++) if (j[H].t === G) p(G, j[H].mapas); q(G); F++; }); return F; }
function s() { k = null; var E = j.shift(); if (E) p(E.t, E.mapas); if (!E && m && i.length) q(i.shift()); if (j.length || (m && i.length)) t(m ? 120 : 40); }
function t(E) { if (k == null) k = setTimeout(s, E); }
function u() { m = true; h.forEach(function (E) { if (E.faz && g[E.faz]) i.push(E.faz); E.terminate(); }); h = []; t(0); }
function v(E) {
while (i.length && !g[i[0]]) i.shift();
E.faz = i.shift() || null; if (E.faz) { E.postMessage({ t: E.faz }); return; }
E.terminate(); h = h.filter(function (F) { return F !== E; });
}
function w(E, F) {
g[E] = F; if (typeof Worker === "undefined") { q(E); return; }
i.push(E); if (m) { t(0); return; } if (h.length >= Math.max(1, Math.min(2, ((a.navigator && a.navigator.hardwareConcurrency) || 2) - 1))) return;
var G; try { G = new Worker(l + "panotexturaworker.js"); } catch (H) { u(); return; }
G.onmessage = function (H) { var I = H.data || {}; if (!I.mapas) { u(); return; } j.push(I); t(0); v(G); }; G.onerror = function (H) { if (H && H.preventDefault) H.preventDefault(); u(); };
h.push(G); v(G);
}
function x(E, F, G, H) { var I = f(E, G == null ? new Uint8Array([128, 128, 255, 255]) : n(G), 1, H); I.userData.pano = F; return I; }
function y(E, F) {
if (b[F]) return b[F]; var G = a.PanoTextura, H = G && G.ficha(F); if (!H) return null;
var I = { m: H.m, ganho: H.ganho, recorte: H.recorte, cor: x(E, F, 1 / H.ganho, true), normal: x(E, F, null, false) };
I.cor.repeat.set(1 / H.m, 1 / H.m); I.normal.repeat.set(1 / H.m, 1 / H.m); b[F] = I;
w(F, function (J) { o(I.cor, J.cor, J.n); o(I.normal, J.normal, J.n); }); return I;
}
function z(E) { if (!d) { var F = d = { m: a.PanoTextura.AMASSADO_M, t: x(E, "amassado", null, false) }; w("amassado", function (G) { o(F.t, G.normal, G.n); }); } return d; }
function A(E, F, G, H) {
var I = z(E);
F.onBeforeCompile = function (J) {
J.uniforms.panoAm = { value: I.t }; J.uniforms.panoF = e; J.uniforms.panoAmP = { value: new E.Vector2(H / I.m, G) };
J.vertexShader = "attribute float hidEsc;\nvarying float vPanoE;\n" + J.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vPanoE = hidEsc;");
J.fragmentShader = "varying float vPanoE;\nuniform sampler2D panoAm;\nuniform vec2 panoAmP;\nuniform float panoF;\n" + J.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n  { float pe = clamp( vPanoE * panoF, 0.0, 0.9 ); diffuseColor.rgb *= ( 1.0 - pe ) * mix( vec3( 1.0 ), diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 0.05 ) ), pe * 0.5 ); }").replace("#include <normal_fragment_maps>", [
"#ifdef USE_NORMALMAP",
"  vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;",
"  vec3 amN = texture2D( panoAm, vUv * panoAmP.x ).xyz * 2.0 - 1.0;",
"  mapN = normalize( vec3( mapN.xy * normalScale + amN.xy / max( 0.2, amN.z ) * panoAmP.y, max( 0.2, mapN.z ) ) );",
"  #ifdef USE_TANGENT", "    normal = normalize( vTBN * mapN );", "  #else", "    normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );", "  #endif",
"#endif"].join("\n"));
};
F.customProgramCacheKey = function () { return "pano"; };
}
function B(E, F, G, H) {
var I = a.PanoTecidos, J = I && I.obter(F); if (!J) return null; H = H || {}; var K = I.hex(G) || "#b09b7e", L = H.amassado == null ? J.amas : H.amassado, M = F + "|" + K + "|" + L + (H.fechado ? "|f" : "");
if (c[M]) return c[M]; var N = y(E, J.trama); if (!N) return null;
var O = new E.Color(K), P = 0.2126 * O.r + 0.7152 * O.g + 0.0722 * O.b, Q = { color: O.clone().multiplyScalar(N.ganho * (1 - 0.2 * P)) , map: N.cor, normalMap: N.normal, roughness: J.rug, metalness: 0, side: H.fechado ? E.FrontSide : E.DoubleSide };
Q.specularIntensity = J.trama === "couro" ? 0.9 : J.trama === "cetim" ? 1 : 0.35;
if (J.lus) { Q.sheen = Math.min(1, J.lus); Q.sheenRoughness = J.trama === "veludo" ? 0.32 : 0.6; Q.sheenColor = O.clone().lerp(new E.Color(1, 1, 1), J.trama === "veludo" ? 0.35 : 0.5).multiplyScalar((0.25 + 0.5 * P) * (J.trama === "veludo" ? 1.3 : 0.6)); }
if (N.recorte) Q.alphaTest = 0.45;
if (J.op < 0.85) { Q.transparent = true; Q.opacity = J.op; Q.depthWrite = false; }
var R = new E.MeshPhysicalMaterial(Q), S = { linhao: 0.8, boucle: 0.75, chenile: 0.8, couro: 0.55, percal: 0.5, voil: 0.5 }[J.trama] || 0.8; R.normalScale.set(S, S);
A(E, R, L * (J.trama === "couro" ? 0.9 : 1.1), N.m);
R.name = "pano:" + M; R.userData = { pano: { t: F, cor: K }, semTex: true, famPBR: true }; return (c[M] = R);
}
function C() { var E; for (E in b) { b[E].cor.dispose(); b[E].normal.dispose(); } for (E in c) c[E].dispose(); if (d) d.t.dispose(); b = {}; c = {}; d = null; g = {}; i = []; j = []; }
var D = { fundo: function (E) { e.value = Math.max(0, +E || 0); }, material: B, limpa: C, garantir: r, faltam: function () { return Object.keys(g); }, base: function (E) { l = E; } };
a.PanoMat = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : this);
