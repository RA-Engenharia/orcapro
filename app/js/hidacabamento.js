/*RA:1f8a3f896e9103f8e2ba7c036710ff3d:e765033afbbcedb72b3e119c9798f96f*/
(function (a) {
"use strict";
var b = {
plastico: { grao: 2.4, relevo: 0.008, mancha: 0.12, nome: "PVC injetado polido" },
acetinado: { grao: 0.9, relevo: 0.14, mancha: 0.05, nome: "PVC injetado acetinado (granulado fino do molde)" },
fosco: { grao: 1.1, relevo: 0.25, mancha: 0.02, nome: "ABS texturizado fosco (tampa)" },
polietileno: { grao: 6, relevo: 0.07, mancha: 0.14, nome: "polietileno rotomoldado" },
liso: { grao: 1, relevo: 0, mancha: 0, nome: "sem granulado: só a sombra de contato" },
concreto: { grao: 3, relevo: 0.2, mancha: 0.05, nuvem: 0.16, nome: "concreto e argamassa: poro fino e mancha de cimento" },
barro: { grao: 4, relevo: 0.3, mancha: 0.05, nuvem: 0.34, nome: "tijolo maciço: barro queimado" },
brita: { grao: 5, relevo: 0.25, mancha: 0.05, nuvem: 0.12, pedra: 17, nome: "brita 1" }
};
var c = {
caixa_gordura: { az: -46, corpo: [[0.1051, 0.1192, 0.1491], [-0.0848, -0.0819, -0.0761], [0.0118, 0.0222, 0.0519], [0.0202, 0.0203, 0.013], [-0.0254, -0.0402, -0.0806], [0.0261, 0.0372, 0.068], [-0.0151, -0.0155, -0.0192], [-0.02, -0.0179, -0.0159], [0.0686, 0.0733, 0.089]], tampa: [94, 94, 94], escuro: [30, 33, 40] },
caixa_inspecao: { az: -65.9, corpo: [[0.094, 0.1262, 0.1548], [0.0456, 0.0618, 0.091], [-0.0034, 0.0122, 0.0442], [-0.0439, -0.0282, -0.0334], [-0.1261, -0.1645, -0.2206], [0.0939, 0.113, 0.1517], [-0.0079, 0.0009, 0.007], [0.0525, 0.07, 0.1032], [-0.0014, -0.0042, -0.0088]], tampa: [68, 68, 68], escuro: [36, 41, 47] }
};
function d(r) { r /= 255; return r <= 0.04045 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4); }
function e(r, s, t) { return [1, r, s, t, r * s, s * t, 3 * t * t - 1, r * t, r * r - s * s]; }
function f(r, s) { var t = typeof r === "string" ? c[r] : r, u = t && t[s]; if (!u) return null; if (typeof u[0] !== "number") return u; var v = [u.map(d)], w; for (w = 1; w < 9; w++) v.push([0, 0, 0]); return v; }
function g(r, s, t, u, v, w, x) {
var y = f(r, s); if (!y) return null; var z = x || 0, A = Math.cos(z), B = Math.sin(z), C = e(t * A + v * B, u, -t * B + v * A), D = 1 - Math.max(-1, Math.min(1, w || 0)), E = [0, 0, 0], F, G;
for (G = 0; G < 3; G++) { for (F = 0; F < 9; F++) E[G] += C[F] * y[F][G]; E[G] = Math.max(0, Math.min(1, E[G] * D)); E[G] = 255 * (E[G] <= 0.0031308 ? E[G] * 12.92 : 1.055 * Math.pow(E[G], 1 / 2.4) - 0.055); }
return E;
}
function h(r) { var s = String(r); return s.indexOf(".") < 0 ? s + ".0" : s; }
var i = { vert: ["#include <common>", "#include <project_vertex>"], frag: ["#include <common>", "#include <roughnessmap_fragment>", "#include <normal_fragment_maps>", "#include <output_fragment>"] };
function j(r) {
return (r.nuvem ? "\ndiffuseColor.rgb *= 1.0 + " + h(r.nuvem) + " * ( hidN( vHidP / 110.0 ) + 0.8 * hidN( vHidP / 31.0 ) + 0.6 * hidN( vHidP / 6.0 ) - 1.2 );" : "") +
(r.pedra ? "\n{ vec3 hq = hidV( vHidP / " + h(r.pedra) + " ); diffuseColor.rgb *= mix( 0.3, 1.0, smoothstep( 0.02, 0.2, hq.y - hq.x ) ) * ( 0.68 + 0.6 * hq.z ); }" : "");
}
var k = "vec3 hidV( vec3 x ) { vec3 i = floor( x ), f = fract( x ); float d1 = 9.0, d2 = 9.0, t = 0.0;\n" +
" for ( int a = -1; a <= 1; a ++ ) for ( int b = -1; b <= 1; b ++ ) for ( int c = -1; c <= 1; c ++ ) { vec3 g = vec3( float( a ), float( b ), float( c ) ), k = i + g;\n" +
"  vec3 r = g + vec3( hidH( k ), hidH( k + 7.13 ), hidH( k + 13.71 ) ) - f; float d = dot( r, r ); if ( d < d1 ) { d2 = d1; d1 = d; t = hidH( k + 3.37 ); } else if ( d < d2 ) d2 = d; }\n" +
" return vec3( sqrt( d1 ), sqrt( d2 ), t ); }";
function l(r, s, t) {
r.vertexShader = r.vertexShader.replace(i.vert[0], i.vert[0] + "\nattribute float hidEsc;\nvarying float vHidE;\nvarying vec3 vHidP;")
.replace(i.vert[1], i.vert[1] + "\nvHidE = hidEsc;\n{ vec4 hidW = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n hidW = instanceMatrix * hidW;\n#endif\n vHidP = ( modelMatrix * hidW ).xyz * 1000.0; }");
r.fragmentShader = r.fragmentShader.replace(i.frag[0], i.frag[0] + "\nvarying float vHidE;\nvarying vec3 vHidP;\n" +
"float hidH( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }\n" +
"float hidN( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );\n" +
" return mix( mix( mix( hidH( i ), hidH( i + vec3( 1, 0, 0 ) ), f.x ), mix( hidH( i + vec3( 0, 1, 0 ) ), hidH( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),\n" +
"  mix( mix( hidH( i + vec3( 0, 0, 1 ) ), hidH( i + vec3( 1, 0, 1 ) ), f.x ), mix( hidH( i + vec3( 0, 1, 1 ) ), hidH( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }" + (s.pedra ? "\n" + k : ""))
.replace(i.frag[1], i.frag[1] + "\nroughnessFactor = clamp( roughnessFactor * ( 1.0 + " + h(s.mancha) + " * ( 2.0 * hidN( vHidP / 14.0 ) - 1.0 ) ), 0.04, 1.0 );" + j(s))
.replace(i.frag[2], i.frag[2] + "\n{ vec3 hp = vHidP / " + h(s.grao) + "; float hk = " + h(s.relevo) + " * ( 1.0 - smoothstep( 0.3, 1.1, length( fwidth( hp ) ) ) );\n" +
" if ( hk > 0.0005 ) { float h0 = hidN( hp ); vec3 hg = vec3( hidN( hp + vec3( 0.35, 0, 0 ) ) - h0, hidN( hp + vec3( 0, 0.35, 0 ) ) - h0, hidN( hp + vec3( 0, 0, 0.35 ) ) - h0 ) / 0.35;\n" +
"  hg = ( viewMatrix * vec4( hg, 0.0 ) ).xyz; hg -= dot( hg, normal ) * normal; normal = normalize( normal - hk * hg ); } }")
.replace(i.frag[3], (t ? "{ vec3 hw = inverseTransformDirection( normal, viewMatrix ); hw = vec3( hw.x * hidG.x + hw.z * hidG.y, hw.y, -hw.x * hidG.y + hw.z * hidG.x );\n" +
" outgoingLight = max( vec3( 0.0 ), hidL[0] + hidL[1] * hw.x + hidL[2] * hw.y + hidL[3] * hw.z + hidL[4] * hw.x * hw.y + hidL[5] * hw.y * hw.z + hidL[6] * ( 3.0 * hw.z * hw.z - 1.0 ) + hidL[7] * hw.x * hw.z + hidL[8] * ( hw.x * hw.x - hw.y * hw.y ) ); }\n" : "") +
"outgoingLight *= 1.0 - clamp( vHidE, -1.0, 1.0 );\n" + i.frag[3]);
if (t) { r.uniforms.hidL = { value: t.L }; r.uniforms.hidG = { value: t.g }; r.fragmentShader = "uniform vec3 hidL[9];\nuniform vec2 hidG;\n" + r.fragmentShader; }
}
function m(r, s) {
var t = b[s]; if (!r || !t) return r;
r.onBeforeCompile = function (u) { l(u, t); };
r.customProgramCacheKey = function () { return "hidacab:" + s; };
if (r.userData) r.userData.hidAcabamento = s;
return r;
}
var n = {
"pvc cinza tigre": { cor: 0x4d5869, rug: 0.46, verniz: 0.3, env: 0.55, tipo: "acetinado" },
"tampa preta tigre": { cor: 0x47484a, rug: 0.85, verniz: 0, env: 0.45, tipo: "liso" },
"sombra da peça": { cor: 0x16191e, rug: 1, verniz: 0, env: 0.12, tipo: "liso" },
"pvc marrom polido": { cor: 0x7e6456, rug: 0.34, verniz: 0.55, env: 0.55, tipo: "plastico" },
"alavanca laranja": { cor: 0xe0482a, rug: 0.42, verniz: 0.35, env: 0.7, tipo: "plastico" }
};
function o(r, s) {
var t = n[String(s || "").toLowerCase()]; if (!t) return null;
var u = { color: new r.Color(t.cor), roughness: t.rug, metalness: 0, side: r.DoubleSide }, v = t.verniz ? new r.MeshPhysicalMaterial(u) : new r.MeshStandardMaterial(u);
if (t.verniz) { v.clearcoat = t.verniz; v.clearcoatRoughness = 0.42; } v.envMapIntensity = t.env; v.name = "peca:" + String(s).toLowerCase();
return m(v, t.tipo);
}
function p(r, s, t, u, v, w) {
var x = f(u, v), y = b[t] || b.liso; if (!x) return m(s, t);
y = { grao: y.grao, relevo: y.relevo * 0.25, mancha: y.mancha };
var z = { L: x.map(function (A) { return new r.Vector3(A[0], A[1], A[2]); }), g: new r.Vector2(Math.cos(w || 0), Math.sin(w || 0)) };
s.onBeforeCompile = function (A) { l(A, y, z); }; s.customProgramCacheKey = function () { return "hidestudio:" + (t || "liso"); }; s.toneMapped = false;
return s;
}
var q = { VERSAO: 1, LUZ: c, tom: g, coefs: f, estudio: p, TIPOS: b, GANCHOS: i, programa: l, aplicar: m, MATERIAIS: n, material: o };
a.HidAcabamento = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
