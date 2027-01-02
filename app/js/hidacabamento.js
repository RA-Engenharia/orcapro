/*RA:fcaedbd36af6abec1dcb7639edc50589:7d2c10c8fd67a497a8b9211f3a3670d3*/
(function (a) {
"use strict";
var b = {
plastico: { grao: 2.4, relevo: 0.008, mancha: 0.12, nome: "PVC injetado polido" },
injetado: { grao: 2.4, relevo: 0.008, mancha: 0.12, casca: 1, nome: "PVC injetado, peça oca e fechada" },
"injetado claro": { grao: 2.4, relevo: 0.008, mancha: 0.12, casca: 1, passa: 1.5, nome: "PVC branco de parede fina" },
"injetado raso": { grao: 2.4, relevo: 0.008, mancha: 0.12, casca: 1, passa: 0.8, sombra: 0.3, nome: "plástico branco com rasgo raso" },
acetinado: { grao: 0.9, relevo: 0.14, mancha: 0.05, nome: "PVC injetado acetinado (granulado fino do molde)" },
fosco: { grao: 1.1, relevo: 0.25, mancha: 0.02, nome: "ABS texturizado fosco (tampa)" },
polietileno: { grao: 6, relevo: 0.07, mancha: 0.14, nome: "polietileno rotomoldado" },
liso: { grao: 1, relevo: 0, mancha: 0, nome: "sem granulado: só a sombra de contato" },
concreto: { grao: 3, relevo: 0.2, mancha: 0.05, nuvem: 0.16, nome: "concreto e argamassa: poro fino e mancha de cimento" },
barro: { grao: 4, relevo: 0.3, mancha: 0.05, nuvem: 0.34, nome: "tijolo maciço: barro queimado" },
fundido: { grao: 0.55, relevo: 0.09, mancha: 0.3, tomMetal: 0.26, fundo: 0.75, sombra: 0.7, areia: 0.13, sal: 0.55, nome: "latão fundido em areia" },
usinado: { grao: 0.3, relevo: 0.006, mancha: 0.25, tomMetal: 0.05, fundo: 0.5, sombra: 0.55, nome: "latão usinado no torno" },
rosca: { grao: 0.3, relevo: 0.02, mancha: 0.2, tomMetal: 0.05, fundo: 0, sombra: 0.25, sulco: 1, nome: "rosca cortada no latão" },
niquelado: { grao: 0.3, relevo: 0.045, mancha: 0.22, tomMetal: 0.05, fundo: 0.7, sombra: 0.7, areia: 0.05, sal: 0.14, frio: 1, nome: "latão forjado e niquelado" },
"rosca niquelada": { grao: 0.3, relevo: 0.02, mancha: 0.2, tomMetal: 0.05, fundo: 0, sombra: 0.25, sulco: 1, frio: 1, nome: "rosca niquelada" },
escovado: { grao: 0.5, relevo: 0, mancha: 0.1, risco: 0.1, sombra: 0.75, nome: "metal escovado" },
cromado: { grao: 0.6, relevo: 0, mancha: 0.08, espelho: 0.9, sombra: 0.7, nome: "metal cromado polido" },
malha: { grao: 0.5, relevo: 0, mancha: 0.1, fios: 3, sombra: 1, nome: "malha trançada de aço inox" },
"escovado vertical": { grao: 0.3, relevo: 0.004, mancha: 0.15, riscoAlto: 0.26, nome: "metal escovado na vertical" },
epoxi: { grao: 1.7, relevo: 0.035, mancha: 0.08, nome: "pintura epóxi a pó" },
brita: { grao: 5, relevo: 0.25, mancha: 0.05, nuvem: 0.12, pedra: 17, nome: "brita 1" }
};
var c = {
caixa_gordura: { az: -46, corpo: [[0.1051, 0.1192, 0.1491], [-0.0848, -0.0819, -0.0761], [0.0118, 0.0222, 0.0519], [0.0202, 0.0203, 0.013], [-0.0254, -0.0402, -0.0806], [0.0261, 0.0372, 0.068], [-0.0151, -0.0155, -0.0192], [-0.02, -0.0179, -0.0159], [0.0686, 0.0733, 0.089]], tampa: [94, 94, 94], escuro: [30, 33, 40] },
caixa_inspecao: { az: -65.9, corpo: [[0.094, 0.1262, 0.1548], [0.0456, 0.0618, 0.091], [-0.0034, 0.0122, 0.0442], [-0.0439, -0.0282, -0.0334], [-0.1261, -0.1645, -0.2206], [0.0939, 0.113, 0.1517], [-0.0079, 0.0009, 0.007], [0.0525, 0.07, 0.1032], [-0.0014, -0.0042, -0.0088]], tampa: [68, 68, 68], escuro: [36, 41, 47] }
};
function d(s) { s /= 255; return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); }
function e(s, t, u) { return [1, s, t, u, s * t, t * u, 3 * u * u - 1, s * u, s * s - t * t]; }
function f(s, t) { var u = typeof s === "string" ? c[s] : s, v = u && u[t]; if (!v) return null; if (typeof v[0] !== "number") return v; var w = [v.map(d)], x; for (x = 1; x < 9; x++) w.push([0, 0, 0]); return w; }
function g(s, t, u, v, w, x, y) {
var z = f(s, t); if (!z) return null; var A = y || 0, B = Math.cos(A), C = Math.sin(A), D = e(u * B + w * C, v, -u * C + w * B), E = 1 - Math.max(-1, Math.min(1, x || 0)), F = [0, 0, 0], G, H;
for (H = 0; H < 3; H++) { for (G = 0; G < 9; G++) F[H] += D[G] * z[G][H]; F[H] = Math.max(0, Math.min(1, F[H] * E)); F[H] = 255 * (F[H] <= 0.0031308 ? F[H] * 12.92 : 1.055 * Math.pow(F[H], 1 / 2.4) - 0.055); }
return F;
}
function h(s) { var t = String(s); return t.indexOf(".") < 0 ? t + ".0" : t; }
var i = { vert: ["#include <common>", "#include <project_vertex>"], frag: ["#include <common>", "#include <roughnessmap_fragment>", "#include <normal_fragment_maps>", "#include <output_fragment>"] };
var j = "mat3( 0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6 )";
function k(s) {
return (s.riscoAlto ? "\n{ vec3 hr = vHidP * vec3( 2.6, 0.02, 2.6 ); float hz = ( 0.6 * hidN( hr ) + 0.4 * hidN( hr * vec3( 2.3, 1.7, 2.3 ) + 9.1 ) - 0.5 ) * 2.0 * ( 1.0 - 0.8 * smoothstep( 0.5, 1.6, length( fwidth( hr ) ) ) ); diffuseColor.rgb *= 1.0 + " + h(s.riscoAlto) + " * hz; roughnessFactor = clamp( roughnessFactor * ( 1.0 - " + h(s.riscoAlto) + " * hz ), 0.05, 1.0 ); }" : "") + (s.nuvem ? "\ndiffuseColor.rgb *= 1.0 + " + h(s.nuvem) + " * ( hidN( vHidP / 110.0 ) + 0.8 * hidN( vHidP / 31.0 ) + 0.6 * hidN( vHidP / 6.0 ) - 1.2 );" : "") +
(s.tomMetal ? "\ndiffuseColor.rgb *= ( 1.0 + " + h(s.tomMetal) + " * ( hidN( vHidP / 9.0 ) + 0.7 * hidN( vHidP / 2.6 ) - 0.85 ) ) * mix( vec3( 1.0 ), vec3( " + (s.frio ? "0.48, 0.5, 0.52" : "0.62, 0.5, 0.42") + " ), " + h(s.fundo) + " * clamp( vHidE, 0.0, 1.0 ) );" : "") +
(s.sal ? "\n{ vec3 hs = " + j + " * vHidP / 0.4; float hz = ( 0.62 * hidN( hs ) + 0.38 * hidN( hs * 1.9 + 4.7 ) - 0.5 ) * " + h(s.sal) + " * ( 1.0 - smoothstep( 0.5, 1.5, length( fwidth( hs ) ) ) ); diffuseColor.rgb *= 1.0 + hz * vec3( 1.9, 2.0, 2.15 ); }" : "") +
(s.risco ? "\n{ vec3 hr = vec3( vHidP.x / 7.0, vHidP.y / 0.3, vHidP.z / 0.16 ); float hf = 1.0 - smoothstep( 0.5, 1.6, fwidth( hr.z ) ); vec3 hl = vec3( vHidP.x / 12.0, vHidP.y / 1.2, vHidP.z / 0.32 ); float hz = ( hidN( hr ) - 0.5 ) * hf + ( hidN( hl + 3.1 ) - 0.5 ) * 0.55 * ( 1.0 - smoothstep( 0.5, 1.6, fwidth( hl.z ) ) ); diffuseColor.rgb *= 1.0 + " + h(s.risco) + " * hz; roughnessFactor = clamp( roughnessFactor * ( 1.0 + 0.5 * hz ), 0.05, 1.0 ); }" : "") +
(s.fios ? "\n{ float hv = clamp( 0.3 - vHidE, 0.0, 1.0 ) * " + h(s.fios) + "; diffuseColor.rgb *= 1.0 - 0.45 * ( 0.5 + 0.5 * cos( hv * 6.2831853 ) ) * ( 1.0 - smoothstep( 0.25, 0.6, fwidth( hv ) ) ); }" : "") +
(s.sulco ? "\ndiffuseColor.rgb *= mix( vec3( 1.0 ), vec3( " + (s.frio ? "0.1, 0.105, 0.11" : "0.2, 0.1, 0.06") + " ), " + h(s.sulco) + " * smoothstep( 0.22, 0.66, vHidE ) );" : "") +
(s.pedra ? "\n{ vec3 hq = hidV( vHidP / " + h(s.pedra) + " ); diffuseColor.rgb *= mix( 0.3, 1.0, smoothstep( 0.02, 0.2, hq.y - hq.x ) ) * ( 0.68 + 0.6 * hq.z ); }" : "");
}
var l = "vec3 hidV( vec3 x ) { vec3 i = floor( x ), f = fract( x ); float d1 = 9.0, d2 = 9.0, t = 0.0;\n" +
" for ( int a = -1; a <= 1; a ++ ) for ( int b = -1; b <= 1; b ++ ) for ( int c = -1; c <= 1; c ++ ) { vec3 g = vec3( float( a ), float( b ), float( c ) ), k = i + g;\n" +
"  vec3 r = g + vec3( hidH( k ), hidH( k + 7.13 ), hidH( k + 13.71 ) ) - f; float d = dot( r, r ); if ( d < d1 ) { d2 = d1; d1 = d; t = hidH( k + 3.37 ); } else if ( d < d2 ) d2 = d; }\n" +
" return vec3( sqrt( d1 ), sqrt( d2 ), t ); }";
function m(s, t, u) {
s.vertexShader = s.vertexShader.replace(i.vert[0], i.vert[0] + "\nattribute float hidEsc;\nvarying float vHidE;\nvarying vec3 vHidP;")
.replace(i.vert[1], i.vert[1] + "\nvHidE = hidEsc;\n{ vec4 hidW = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n hidW = instanceMatrix * hidW;\n#endif\n vHidP = ( modelMatrix * hidW ).xyz * 1000.0; }");
s.fragmentShader = s.fragmentShader.replace(i.frag[0], i.frag[0] + "\nvarying float vHidE;\nvarying vec3 vHidP;\n" +
"float hidH( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }\n" +
"float hidN( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );\n" +
" return mix( mix( mix( hidH( i ), hidH( i + vec3( 1, 0, 0 ) ), f.x ), mix( hidH( i + vec3( 0, 1, 0 ) ), hidH( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),\n" +
"  mix( mix( hidH( i + vec3( 0, 0, 1 ) ), hidH( i + vec3( 1, 0, 1 ) ), f.x ), mix( hidH( i + vec3( 0, 1, 1 ) ), hidH( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }" + (t.pedra ? "\n" + l : ""))
.replace(i.frag[1], (t.casca ? "#if NUM_CLIPPING_PLANES == 0 && ! defined( FLAT_SHADED )\n if ( ! gl_FrontFacing && dot( vNormal, vViewPosition ) < 0.0 ) discard;\n#endif\n" : "") + i.frag[1])
.replace(i.frag[1], i.frag[1] + "\nroughnessFactor = clamp( roughnessFactor * ( 1.0 + " + h(t.mancha) + " * ( 2.0 * hidN( vHidP / 14.0 ) - 1.0 ) ), 0.04, 1.0 );" + k(t))
.replace(i.frag[2], i.frag[2] + "\n{ vec3 hp = " + (t.tomMetal ? j + " * " : "") + "vHidP / " + h(t.grao) + "; float hk = " + h(t.relevo) + " * ( 1.0 - smoothstep( 0.3, 1.1, length( fwidth( hp ) ) ) );\n" +
" if ( hk > 0.0005 ) { float h0 = hidN( hp ); vec3 hg = vec3( hidN( hp + vec3( 0.35, 0, 0 ) ) - h0, hidN( hp + vec3( 0, 0.35, 0 ) ) - h0, hidN( hp + vec3( 0, 0, 0.35 ) ) - h0 ) / 0.35;\n" +
(t.areia ? "  { vec3 hq = hp * 2.7; float h1 = hidN( hq ); hg += " + h(t.areia / t.relevo) + " * ( 1.0 - smoothstep( 0.3, 1.1, length( fwidth( hq ) ) ) ) * vec3( hidN( hq + vec3( 0.35, 0, 0 ) ) - h1, hidN( hq + vec3( 0, 0.35, 0 ) ) - h1, hidN( hq + vec3( 0, 0, 0.35 ) ) - h1 ) / 0.35; }\n" : "") + "  hg = ( viewMatrix * vec4( hg, 0.0 ) ).xyz; hg -= dot( hg, normal ) * normal; normal = normalize( normal - hk * hg ); } }")
.replace(i.frag[3], (u ? "{ vec3 hw = inverseTransformDirection( normal, viewMatrix ); hw = vec3( hw.x * hidG.x + hw.z * hidG.y, hw.y, -hw.x * hidG.y + hw.z * hidG.x );\n" +
" outgoingLight = max( vec3( 0.0 ), hidL[0] + hidL[1] * hw.x + hidL[2] * hw.y + hidL[3] * hw.z + hidL[4] * hw.x * hw.y + hidL[5] * hw.y * hw.z + hidL[6] * ( 3.0 * hw.z * hw.z - 1.0 ) + hidL[7] * hw.x * hw.z + hidL[8] * ( hw.x * hw.x - hw.y * hw.y ) ); }\n" : "") +
(t.espelho ? "{ vec3 hr = reflect( - normalize( vViewPosition ), normal ); float hy = inverseTransformDirection( hr, viewMatrix ).y, hx = hr.x;\n" +
" float hk = smoothstep( -0.8, -0.7, hy ) * ( 1.0 - smoothstep( -0.58, -0.46, hy ) ); hk = max( hk, smoothstep( 0.56, 0.66, hx ) * ( 1.0 - smoothstep( 0.84, 0.92, hx ) ) * ( 1.0 - smoothstep( 0.5, 0.75, hy ) ) );\n" +
" hk = max( hk, 0.6 * smoothstep( -0.6, -0.52, hx ) * ( 1.0 - smoothstep( -0.42, -0.34, hx ) ) * ( 1.0 - smoothstep( 0.45, 0.7, hy ) ) ); hk = max( hk, 0.2 * ( 1.0 - smoothstep( -0.7, -0.35, hy ) ) );\n" +
" outgoingLight *= 1.0 - " + h(t.espelho) + " * hk; }\n" : "") +
"outgoingLight *= 1.0 - " + (t.sombra ? h(t.sombra) + " * " : "") + "clamp( vHidE, -1.0, 1.0 );\n" +
(t.passa ? "{ float hl = dot( outgoingLight, vec3( 0.3333 ) ) / max( 0.01, dot( diffuseColor.rgb, vec3( 0.3333 ) ) ); outgoingLight *= 1.0 + " + h(t.passa) + " * ( 1.0 - smoothstep( 0.1, 1.25, hl ) ) * vec3( 1.0, 0.92, 0.72 ); }\n" : "") + i.frag[3]);
if (u) { s.uniforms.hidL = { value: u.L }; s.uniforms.hidG = { value: u.g }; s.fragmentShader = "uniform vec3 hidL[9];\nuniform vec2 hidG;\n" + s.fragmentShader; }
}
function n(s, t) {
var u = b[t]; if (!s || !u) return s;
s.onBeforeCompile = function (v) { m(v, u); };
s.customProgramCacheKey = function () { return "hidacab:" + t; };
if (s.userData) s.userData.hidAcabamento = t;
return s;
}
var o = {
"pvc cinza tigre": { cor: 0x4d5869, rug: 0.46, verniz: 0.3, env: 0.55, tipo: "acetinado" },
"tampa preta tigre": { cor: 0x47484a, rug: 0.85, verniz: 0, env: 0.45, tipo: "liso" },
"sombra da peça": { cor: 0x16191e, rug: 1, verniz: 0, env: 0.12, tipo: "liso" },
"pvc marrom polido": { cor: 0x7e6456, rug: 0.34, verniz: 0.55, env: 0.55, tipo: "plastico" },
"alavanca laranja": { cor: 0xe0482a, rug: 0.42, verniz: 0.35, env: 0.7, tipo: "plastico" }
};
function p(s, t) {
var u = o[String(t || "").toLowerCase()]; if (!u) return null;
var v = { color: new s.Color(u.cor), roughness: u.rug, metalness: 0, side: s.DoubleSide }, w = u.verniz ? new s.MeshPhysicalMaterial(v) : new s.MeshStandardMaterial(v);
if (u.verniz) { w.clearcoat = u.verniz; w.clearcoatRoughness = 0.42; } w.envMapIntensity = u.env; w.name = "peca:" + String(t).toLowerCase();
return n(w, u.tipo);
}
function q(s, t, u, v, w, x) {
var y = f(v, w), z = b[u] || b.liso; if (!y) return n(t, u);
z = { grao: z.grao, relevo: z.relevo * 0.25, mancha: z.mancha };
var A = { L: y.map(function (B) { return new s.Vector3(B[0], B[1], B[2]); }), g: new s.Vector2(Math.cos(x || 0), Math.sin(x || 0)) };
t.onBeforeCompile = function (B) { m(B, z, A); }; t.customProgramCacheKey = function () { return "hidestudio:" + (u || "liso"); }; t.toneMapped = false;
return t;
}
var r = { VERSAO: 1, LUZ: c, tom: g, coefs: f, estudio: q, TIPOS: b, GANCHOS: i, programa: m, aplicar: n, MATERIAIS: o, material: p };
a.HidAcabamento = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
