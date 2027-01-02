/*RA:68cfa81c41e820ff4c26ebaadc827b48:167a343d1326c50a470b064cf4c34cc9*/
(function (a) {
"use strict";
var b = {}, c = {}, d = null, e = { value: 1 };
function f(m, n, o, p) {
var q = new m.DataTexture(n, o, o, m.RGBAFormat); q.wrapS = q.wrapT = m.RepeatWrapping; q.magFilter = m.LinearFilter; q.minFilter = m.LinearMipmapLinearFilter; q.generateMipmaps = true; q.anisotropy = 8;
if (p) { if ("colorSpace" in q && m.SRGBColorSpace) q.colorSpace = m.SRGBColorSpace; else q.encoding = m.sRGBEncoding; } q.needsUpdate = true; return q;
}
function g(m, n) {
if (b[n]) return b[n]; var o = a.PanoTextura, p = o && o.mapas(n); if (!p) return null;
var q = { m: p.m, ganho: p.ganho, recorte: p.recorte, cor: f(m, new Uint8Array(p.cor.buffer), p.n, true), normal: f(m, new Uint8Array(p.normal.buffer), p.n, false) };
q.cor.repeat.set(1 / p.m, 1 / p.m); q.normal.repeat.set(1 / p.m, 1 / p.m); return (b[n] = q);
}
function h(m) { if (!d) { var n = a.PanoTextura.amassado(); d = { m: n.m, t: f(m, new Uint8Array(n.normal.buffer), n.n, false) }; } return d; }
function i(m, n, o, p) {
var q = h(m);
n.onBeforeCompile = function (r) {
r.uniforms.panoAm = { value: q.t }; r.uniforms.panoF = e; r.uniforms.panoAmP = { value: new m.Vector2(p / q.m, o) };
r.vertexShader = "attribute float hidEsc;\nvarying float vPanoE;\n" + r.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vPanoE = hidEsc;");
r.fragmentShader = "varying float vPanoE;\nuniform sampler2D panoAm;\nuniform vec2 panoAmP;\nuniform float panoF;\n" + r.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\n  { float pe = clamp( vPanoE * panoF, 0.0, 0.9 ); diffuseColor.rgb *= ( 1.0 - pe ) * mix( vec3( 1.0 ), diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 0.05 ) ), pe * 0.5 ); }").replace("#include <normal_fragment_maps>", [
"#ifdef USE_NORMALMAP",
"  vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;",
"  vec3 amN = texture2D( panoAm, vUv * panoAmP.x ).xyz * 2.0 - 1.0;",
"  mapN = normalize( vec3( mapN.xy * normalScale + amN.xy / max( 0.2, amN.z ) * panoAmP.y, max( 0.2, mapN.z ) ) );",
"  #ifdef USE_TANGENT", "    normal = normalize( vTBN * mapN );", "  #else", "    normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );", "  #endif",
"#endif"].join("\n"));
};
n.customProgramCacheKey = function () { return "pano"; };
}
function j(m, n, o, p) {
var q = a.PanoTecidos, r = q && q.obter(n); if (!r) return null; p = p || {}; var s = q.hex(o) || "#b09b7e", t = p.amassado == null ? r.amas : p.amassado, u = n + "|" + s + "|" + t + (p.fechado ? "|f" : "");
if (c[u]) return c[u]; var v = g(m, r.trama); if (!v) return null;
var w = new m.Color(s), x = 0.2126 * w.r + 0.7152 * w.g + 0.0722 * w.b, y = { color: w.clone().multiplyScalar(v.ganho * (1 - 0.2 * x)) , map: v.cor, normalMap: v.normal, roughness: r.rug, metalness: 0, side: p.fechado ? m.FrontSide : m.DoubleSide };
y.specularIntensity = r.trama === "couro" ? 0.9 : r.trama === "cetim" ? 1 : 0.35;
if (r.lus) { y.sheen = Math.min(1, r.lus); y.sheenRoughness = r.trama === "veludo" ? 0.32 : 0.6; y.sheenColor = w.clone().lerp(new m.Color(1, 1, 1), r.trama === "veludo" ? 0.35 : 0.5).multiplyScalar((0.25 + 0.5 * x) * (r.trama === "veludo" ? 1.3 : 0.6)); }
if (v.recorte) y.alphaTest = 0.45;
if (r.op < 0.85) { y.transparent = true; y.opacity = r.op; y.depthWrite = false; }
var z = new m.MeshPhysicalMaterial(y), A = { linhao: 0.8, boucle: 0.75, chenile: 0.8, couro: 0.55, percal: 0.5, voil: 0.5 }[r.trama] || 0.8; z.normalScale.set(A, A);
i(m, z, t * (r.trama === "couro" ? 0.9 : 1.1), v.m);
z.name = "pano:" + u; z.userData = { pano: { t: n, cor: s }, semTex: true, famPBR: true }; return (c[u] = z);
}
function k() { var m; for (m in b) { b[m].cor.dispose(); b[m].normal.dispose(); } for (m in c) c[m].dispose(); if (d) d.t.dispose(); b = {}; c = {}; d = null; }
var l = { fundo: function (m) { e.value = Math.max(0, +m || 0); }, material: j, limpa: k };
a.PanoMat = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : this);
