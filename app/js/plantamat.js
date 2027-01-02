/*RA:53bd3b474da22a03b585930083520505:c8d990e8c275d17435fa1a5f8894b0bf*/
(function (a) {
"use strict";
var b = 256, c = 512;
function d(K, L, M) { return K < L ? L : K > M ? M : K; }
function e(K, L, M) { var N = d((M - K) / (L - K), 0, 1); return N * N * (3 - 2 * N); }
function f(K, L, M) { var N = Math.sin(K * 127.1 + L * 311.7 + M * 74.7) * 43758.5453; return N - Math.floor(N); }
function g(K, L) { return ((K % L) + L) % L; }
function h(K, L, M, N, O) { var P = K * M, Q = L * N, R = Math.floor(P), S = Math.floor(Q), T = P - R, U = Q - S; T = T * T * (3 - 2 * T); U = U * U * (3 - 2 * U);
function V(W, X) { return f(g(R + W, M), g(S + X, N), O); } return (V(0, 0) * (1 - T) + V(1, 0) * T) * (1 - U) + (V(0, 1) * (1 - T) + V(1, 1) * T) * U; }
function i(K, L, M, N, O, P) { var Q = 0, R = 0.5, S = 0, T; for (T = 0; T < P; T++) { Q += R * h(K, L, M << T, N << T, O + T * 13); S += R; R *= 0.5; } return Q / S; }
function j(K, L, M, N, O) { var P = K * M, Q = L * N, R = Math.floor(P), S = Math.floor(Q), T, U, V = 9, W = 9, X = 0;
for (T = -1; T <= 1; T++) for (U = -1; U <= 1; U++) { var Y = g(R + T, M), Z = g(S + U, N), _ = R + T + 0.5 + (f(Y, Z, O) - 0.5) * 0.75 - P, $ = S + U + 0.5 + (f(Y, Z, O + 5) - 0.5) * 0.75 - Q, aa = Math.max(Math.abs(_), Math.abs($)) * 0.65 + Math.sqrt(_ * _ + $ * $) * 0.35;
if (aa < V) { W = V; V = aa; X = f(Y, Z, O + 9); } else if (aa < W) W = aa; } return [W - V, X]; }
var k = {
placas: { passo: [0.16, 0.32], claro: [139, 127, 110], fundo: [66, 56, 47], mancha: [172, 168, 152], relevo: 2.6, alt: function (K, L) { var M = (i(K, L, 5, 5, 3, 4) - 0.5) * 0.24, N = (i(K, L, 7, 9, 17, 3) - 0.5) * 0.12, O = j(K + M, L + N, 9, 11, 1), P = j(K - N * 1.5, L + M * 0.6, 19, 30, 2), Q = e(0.3, 0.6, i(K, L, 6, 7, 23, 3)), R = 1 - e(0.0, 0.05, Math.abs(i(K + M * 0.3, L, 9, 3, 21, 4) - 0.5)), S = 1 - (1 - e(0.0, 0.17, O[0])) * (0.35 + 0.65 * Q); return [d(S * (0.58 + 0.24 * O[1]) * (0.78 + 0.22 * e(0, 0.2, P[0])) * (1 - 0.6 * R) + 0.24 * (i(K, L, 26, 36, 7, 3) - 0.3), 0, 1), 0.5 + 0.5 * (O[1] - 0.5)]; } },
lisa: { passo: [0.32, 0.64], claro: [156, 138, 117], fundo: [112, 91, 74], mancha: [184, 173, 154], relevo: 0.7, alt: function (K, L) { var M = i(K, L, 4, 5, 11, 4), N = e(0.5, 0.54, M); return [0.45 + 0.3 * N + 0.1 * i(K, L, 20, 60, 5, 3), N * 0.9 + 0.1 * h(K, L, 8, 8, 2)]; } },
fendida: { passo: [0.16, 0.48], claro: [150, 141, 126], fundo: [58, 50, 43], mancha: [172, 168, 152], relevo: 3, alt: function (K, L) { var M = (i(K, L, 3, 5, 3, 3) - 0.5) * 0.2, N = Math.abs(i(K + M, L, 8, 4, 21, 3) - 0.5) * 2, O = e(0.02, 0.3, N); return [0.85 * O * (0.75 + 0.25 * i(K, L, 16, 20, 9, 3)) + 0.12 * i(K, L, 30, 40, 7, 2), i(K, L, 3, 4, 8, 2)]; } },
estipe: { passo: [0.32, 0.64], claro: [134, 127, 115], fundo: [80, 72, 63], mancha: [158, 154, 143], relevo: 1.1, alt: function (K, L) { var M = Math.abs(i(K, L, 22, 3, 21, 3) - 0.5) * 2; return [0.5 + 0.4 * e(0, 0.25, M) + 0.1 * i(K, L, 30, 30, 4, 3), i(K, L, 4, 5, 8, 3)]; } },
fibra: { passo: [0.16, 0.32], claro: [122, 106, 84], fundo: [56, 45, 35], mancha: [150, 138, 116], relevo: 2.4, alt: function (K, L) { var M = (i(K, L, 4, 4, 3, 3) - 0.5) * 0.15, N = i(K + M, L, 30, 3, 21, 3); return [e(0.25, 0.75, N), i(K, L, 4, 6, 8, 3)]; } },
colmo: { passo: [0.32, 0.64], claro: [150, 156, 84], fundo: [112, 118, 58], mancha: [188, 176, 104], relevo: 0.25, alt: function (K, L) { return [0.5 + 0.3 * i(K, L, 30, 3, 21, 2), i(K, L, 3, 5, 8, 3)]; } }
};
var l = {};
function m(K) {
var L = k[K] || k.placas, M = k[K] ? K : "placas"; if (l[M]) return l[M];
var N = b, O = c, P = new Float32Array(N * O), Q = new Float32Array(N * O), R = new Uint8Array(N * O * 4), S = new Uint8Array(N * O * 4), T, U, V, W, X;
for (U = 0; U < O; U++) for (T = 0; T < N; T++) { X = L.alt(T / N, U / O); P[U * N + T] = X[0]; Q[U * N + T] = X[1]; }
for (U = 0; U < O; U++) for (T = 0; T < N; T++) { V = U * N + T; var Y = d(P[V], 0, 1), Z = e(0.55, 0.72, i(T / N, U / O, 5, 8, 31, 4)) * 0.55 * Y, _ = 0.9 + 0.2 * h(T / N, U / O, 64, 128, 41);
for (W = 0; W < 3; W++) { var $ = L.fundo[W] + (L.claro[W] - L.fundo[W]) * Y; $ *= 0.86 + 0.28 * Q[V]; $ += (L.mancha[W] - $) * Z; R[V * 4 + W] = d(Math.round($ * _), 0, 255); } R[V * 4 + 3] = 255;
var aa = (P[U * N + (T + 1) % N] - P[U * N + (T + N - 1) % N]) * L.relevo, ba = (P[((U + 1) % O) * N + T] - P[((U + O - 1) % O) * N + T]) * L.relevo, ca = 1 / Math.sqrt(aa * aa + ba * ba + 1);
S[V * 4] = Math.round((-aa * ca * 0.5 + 0.5) * 255); S[V * 4 + 1] = Math.round((-ba * ca * 0.5 + 0.5) * 255); S[V * 4 + 2] = Math.round((ca * 0.5 + 0.5) * 255); S[V * 4 + 3] = 255; }
return l[M] = { cor: R, normal: S, larg: N, alto: O, passo: L.passo };
}
var n = { value: null };
function o(K) { if (!n.value) n.value = new K.Vector4(0.86, 0.5, 0, 0); return n; }
var p = "attribute float hidEsc;\nattribute vec3 hidVento;\nuniform vec4 uVento;\nvarying float vEsc;\nvarying float vFase;\nvarying float vFino;\nvarying vec3 vMundo;\nfloat plPonta = 1.0;\n" +
"vec3 plVento( vec3 p ) { vec4 o = vec4( 0.0, 0.0, 0.0, 1.0 );\n#if defined( USE_INSTANCING ) && ! defined( PL_FOTO )\n o = instanceMatrix * o;\n#endif\n o = modelMatrix * o;\n float t = uVento.w, f = dot( o.xz, vec2( 0.31, 0.47 ) ), F = uVento.z;\n" +
" float raj = 0.55 + 0.45 * sin( t * 0.63 + f ) * sin( t * 0.29 + f * 1.7 + 1.0 ); float vai = raj + 0.32 * sin( t * 1.75 + f * 2.0 + p.x * 0.5 + p.z * 0.4 );\n" +
" p.xz += uVento.xy * ( PL_BALANCO * F * hidVento.x * vai ); p.y -= PL_BALANCO * 0.18 * F * hidVento.x * abs( vai );\n" +
" float q = hidVento.y * 6.2832, k = plPonta * hidVento.z * F * ( 0.35 + 0.65 * raj );\n" +
" p += k * vec3( 0.3 * sin( t * 5.3 + q ), 0.42 * sin( t * 6.9 + q * 1.7 ), 0.3 * cos( t * 4.7 + q * 1.3 ) ); return p; }\n" +
"#ifdef PL_FOTO\nattribute float hidFolha;\nvec3 plVentoFolha( vec3 p ) { mat3 m = mat3( instanceMatrix ); vec3 q = instanceMatrix[ 3 ].xyz; plPonta = p.z; vec3 w = plVento( q ) - q; return p + vec3( dot( m[ 0 ], w ) / dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], w ) / dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], w ) / dot( m[ 2 ], m[ 2 ] ) ); }\n#endif\n";
var q = "uniform sampler2D uMasc;\nuniform vec4 uCaixa;\nuniform float uRaio;\nvarying float vMasc;\nvarying float vLonge;\nvec3 plTerreno( vec3 p ) { vec4 l = instanceMatrix * vec4( p, 1.0 ); vec4 q = texture2D( uMasc, ( l.xz - uCaixa.xy ) / uCaixa.zw ); vMasc = q.r;\n vLonge = smoothstep( uRaio * 0.55, uRaio, distance( ( modelMatrix * l ).xyz, cameraPosition ) ); p.y *= 1.0 - vLonge; p.y += q.g; return p; }\n";
function r(K) { var L = String(K); return L.indexOf(".") < 0 && L.indexOf("e") < 0 ? L + ".0" : L; }
function s(K, L, M) { L.uniforms.uVento = o(K); L.vertexShader = L.vertexShader.replace("#include <common>", "#include <common>\n#define PL_BALANCO " + r(M) + "\n" + p + "#ifdef PL_MASCARA\n" + q + "#endif\n").replace("#include <begin_vertex>", "#include <begin_vertex>\n\n#ifdef PL_MASCARA\n transformed = plTerreno( transformed );\n#endif\n#ifdef PL_FOTO\n transformed = plVentoFolha( transformed );\n#else\n transformed = plVento( transformed );\n#endif\nvEsc = hidEsc;\n#ifdef PL_MASCARA\n vEsc *= 1.0 - vLonge;\n#endif\n vFase = hidVento.y; vFino = hidVento.x; { vec4 pw = vec4( position, 1.0 );\n#ifdef USE_INSTANCING\n pw = instanceMatrix * pw;\n#endif\n vMundo = ( modelMatrix * pw ).xyz; }"); }
var t = "float plH( vec3 p ) { p = fract( p * 0.1031 ); p += dot( p, p.zyx + 31.32 ); return fract( ( p.x + p.y ) * p.z ); }\nfloat plN( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mix( plH( i ), plH( i + vec3( 1, 0, 0 ) ), f.x ), mix( plH( i + vec3( 0, 1, 0 ) ), plH( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( plH( i + vec3( 0, 0, 1 ) ), plH( i + vec3( 1, 0, 1 ) ), f.x ), mix( plH( i + vec3( 0, 1, 1 ) ), plH( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }\n";
var u = "{ float m = abs( vPl.x - 0.5 ) * 2.0;\n#ifdef PL_REDONDA\n if ( vPl.y > 0.5 && pow( m, 2.2 ) + pow( vPl.y * 2.0 - 1.0, 3.0 ) > 0.9 ) discard;\n#endif\n float larg = PL_LARG; \n" +
" float ner = plNerv( vPl ) * ( 1.0 - smoothstep( 0.35, 1.1, larg ) );\n" +
" float s = fract( vFase * 7.31 ); diffuseColor.rgb *= mix( vec3( 0.78, 0.8, 0.8 ), vec3( 1.28, 1.17, 1.0 ), s ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.5 + vec3( 0.035, 0.045, 0.014 ), ner * PL_NFORCA ); diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * uNova, step( 1.0 - PL_NOVAS, fract( vFase * 2.91 + 0.37 ) ) * ( 1.0 - smoothstep( 0.12, 0.34, vEsc ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb, uDentro * diffuseColor.rgb, smoothstep( 0.1, 0.6, vEsc ) );\n#ifdef PL_BORDA\n diffuseColor.rgb = mix( diffuseColor.rgb, uBorda, smoothstep( 0.52, 0.62, m ) );\n#endif\n" +
" diffuseColor.rgb *= 0.84 + 0.2 * plN( vMundo * 70.0 ) + 0.14 * plN( vMundo * 11.0 );\n#ifdef PL_VELHA\n diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.36, 0.3, 0.045 ), step( 0.97, fract( vFase * 5.17 + 0.3 ) ) * 0.7 );\n diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.2, 0.12, 0.04 ), step( 0.8, fract( vFase * 9.73 + 0.1 ) ) * smoothstep( 0.94, 1.02, vPl.y + 0.05 * plN( vMundo * 160.0 ) ) * 0.65 );\n#endif\n" +
" diffuseColor.rgb = mix( diffuseColor.rgb, uSeca, step( 1.0 - uQtSeca, fract( vFase * 3.77 + 0.13 ) ) * 0.85 ); }\n";
var v = "float plNerv( vec2 p ) { float m = abs( p.x - 0.5 ) * 2.0, c = 1.0 - smoothstep( 0.02, 0.12, m );\n#ifdef PL_COMPRIDA\n float q = fract( p.x * PL_NERV ); return max( c, PL_NSEC * 0.9 * ( 1.0 - smoothstep( 0.0, 0.5, min( q, 1.0 - q ) ) ) );\n#else\n float q = fract( p.y * PL_NERV - m * 1.3 ); return max( c, PL_NSEC * ( 1.0 - smoothstep( 0.0, 0.3, min( q, 1.0 - q ) ) ) * ( 1.0 - 0.4 * m ) );\n#endif\n}\n#ifdef PL_COMPRIDA\n#define PL_LARG fwidth( vPl.x * PL_NERV )\n#else\n#define PL_LARG ( fwidth( vPl.y * PL_NERV ) + fwidth( vPl.x ) * 2.6 )\n#endif\n";
var w = "{ float h = plNerv( vPl ) * uRelevo + plN( vMundo * ( 0.35 / max( uRelevo * 30.0, 0.002 ) ) ) * uRelevo * 0.9; vec3 sx = dFdx( -vViewPosition ), sy = dFdy( -vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx ); float dt = dot( sx, r1 ); vec3 gr = sign( dt ) * ( dFdx( h ) * r1 + dFdy( h ) * r2 );\n" +
" normal = normalize( mix( normal, normalize( abs( dt ) * normal - ( 1.0 - smoothstep( 0.06, 0.3, PL_LARG ) ) * gr + normal * 1e-12 ), 0.85 ) ); geometryNormal = normal; }\n";
var x = "uniform vec3 uTras;\nvoid RE_Direct_Planta( const in IncidentLight dl, const in GeometricContext g, const in PhysicalMaterial mt, inout ReflectedLight r ) { RE_Direct_Physical( dl, g, mt, r );\n" +
" float nl = dot( g.normal, dl.direction ), at = saturate( -nl * 0.75 + 0.25 ), fr = pow( saturate( dot( g.viewDir, -dl.direction ) ), 3.0 ); r.directDiffuse += dl.color * RECIPROCAL_PI * mt.diffuseColor * uTras * ( at + 1.3 * fr ); }\n#undef RE_Direct\n#define RE_Direct RE_Direct_Planta\n";
var y = { value: null }, z = "{ float lu = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ); diffuseColor.rgb = mix( vec3( lu ), diffuseColor.rgb, uTom.y ) * uTom.x / ( 1.0 + ( uTom.x - 1.0 ) * 4.5 * lu ) * vec3( uTom.z, 1.0, 1.0 / uTom.z ); }\n", A = "diffuseColor.rgb *= pow( uTom.x, 0.35 );\n";
function B(K, L, M, N) { if (!y.value) y.value = new K.Vector3(1, 1, 1); if (L != null) y.value.set(L, M, N || 1); return y; }
var C = "( mix( vec3( 0.55, 0.68, 0.6 ), vec3( 1.34, 1.2, 0.98 ), smoothstep( 0.28, 0.72, plN( vMundo * 1.1 ) * 0.5 + plN( vMundo * 4.7 + 3.0 ) * 0.28 + plN( vMundo * 0.31 + 11.0 ) * 0.22 ) ) * mix( vec3( 1.0 ), vec3( 1.5, 1.1, 0.72 ), smoothstep( 0.48, 0.78, plN( vMundo * 0.57 + 4.0 ) * 0.6 + plN( vMundo * 2.3 + 9.0 ) * 0.4 ) ) )";
function D(K) { return "{ float pb = plN( vMundo * 210.0 ) * 0.5 + plN( vMundo * 90.0 ) * 0.5, pl = smoothstep( 1.5, 9.0, length( vViewPosition ) ); diffuseColor.rgb = mix( mix( " + K + " * 0.7, diffuseColor.rgb, 0.35 + 0.65 * smoothstep( 0.3, 0.62, pb ) ) * ( 0.3 + 0.5 * pb ), diffuseColor.rgb * ( 0.29 + 0.63 * mix( pb, plN( vMundo * 34.0 ) * 0.5 + plN( vMundo * 13.0 ) * 0.5, smoothstep( 6.0, 20.0, length( vViewPosition ) ) ) * ( 0.7 + 0.6 * plN( vMundo * 0.45 ) ) ) * mix( vec3( 1.0 ), vec3( 1.3, 1.06, 0.95 ), plN( vMundo * 0.8 + 7.0 ) ), pl ) * " + C + "; }\n"; }
function E(K, L, M) {
var N = { uSeca: { value: new K.Color(M == null ? 0x4a3b26 : M) }, uTom: B(K) };
L.onBeforeCompile = function (O) { var P; for (P in N) O.uniforms[P] = N[P];
O.vertexShader = O.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMundo = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
O.fragmentShader = O.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;\nuniform vec3 uSeca;\nuniform vec3 uTom;\n" + t).replace("#include <color_fragment>", "#include <color_fragment>\n" + D("uSeca") + z); };
L.customProgramCacheKey = function () { return "plantachao"; }; return L;
}
function F(K, L) {
var M, N = L.papel || "folha", O = L.balanco == null ? 0.25 : L.balanco;
if (N === "casca") {
var P = m(L.casca), Q = new K.DataTexture(P.cor, P.larg, P.alto), R = new K.DataTexture(P.normal, P.larg, P.alto);
[Q, R].forEach(function (T) { T.wrapS = T.wrapT = K.RepeatWrapping; T.magFilter = K.LinearFilter; T.minFilter = K.LinearMipmapLinearFilter; T.generateMipmaps = true; T.anisotropy = 8; T.repeat.set(1 / P.passo[0], 1 / P.passo[1]); T.needsUpdate = true; });
if ("colorSpace" in Q) Q.colorSpace = "srgb"; else Q.encoding = K.sRGBEncoding;
M = new K.MeshStandardMaterial({ map: Q, normalMap: R, roughness: 0.93, metalness: 0, color: new K.Color(L.cor == null ? 0xffffff : L.cor) }); M.normalScale.set(1, 1);
} else M = new K.MeshStandardMaterial({ color: new K.Color(L.cor == null ? 0x4a7f35 : L.cor), roughness: L.rug == null ? 0.55 : L.rug, metalness: 0 });
M.envMapIntensity = L.env == null ? 1 : L.env; M.name = "planta:" + N; M.shadowSide = K.DoubleSide;
var S = { uTras: { value: new K.Vector3().fromArray(L.tras || [1.1, 1.15, 0.35]) }, uSeca: { value: new K.Color(L.seca == null ? 0xb59a4a : L.seca) }, uQtSeca: { value: L.qtSeca || 0 }, uBorda: { value: new K.Color(L.borda || 0) }, uNova: { value: new K.Vector3().fromArray(L.nova || [1, 1, 1]) }, uDentro: { value: new K.Vector3().fromArray(L.dentro || [1, 1, 1]) }, uRelevo: { value: L.relevo || 0 }, uVerde: { value: new K.Color(L.verde || 0) }, uTom: B(K) };
if (L.mascara) { S.uMasc = { value: L.mascara.tex }; S.uCaixa = { value: new K.Vector4().fromArray(L.mascara.caixa) }; S.uRaio = { value: L.mascara.raio || 9 }; M.defines = { PL_MASCARA: 1 }; }
M.userData.planta = S;
M.onBeforeCompile = function (T) {
s(K, T, O); var U; for (U in S) T.uniforms[U] = S[U];
var V = N === "folha", W = !!L.gramado; if (N !== "casca") T.vertexShader = T.vertexShader.replace("#include <common>", "varying vec2 vPl;\n#include <common>").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPl = plUv;").replace("attribute float hidEsc;", "attribute float hidEsc;\nattribute vec2 plUv;");
T.fragmentShader = T.fragmentShader.replace("#include <common>", "#include <common>\n#ifdef PL_MASCARA\nvarying float vMasc;\nvarying float vLonge;\n#endif\nuniform vec3 uTom;\nvarying float vEsc;\nvarying float vFase;\nvarying float vFino;\nvarying vec3 vMundo;\n" + (N !== "casca" ? "varying vec2 vPl;\nuniform vec3 uSeca;\nuniform float uQtSeca;\nuniform vec3 uBorda;\nuniform vec3 uNova;\nuniform vec3 uDentro;\nuniform float uRelevo;\nuniform vec3 uVerde;\n#define PL_NSEC " + r(L.nervSec == null ? 0.5 : L.nervSec) + "\n#define PL_NOVAS " + r(L.novas || 0) + "\n" : "") + (L.comprida ? "#define PL_COMPRIDA 1\n" : "") + (V && L.rasgo ? "#define PL_RASGO " + r(L.rasgo) + "\n" : "") + (L.borda ? "#define PL_BORDA 1\n" : "") + (L.redonda ? "#define PL_REDONDA 1\n" : "") + (L.velha ? "#define PL_VELHA 1\n" : "") + "#define PL_NERV " + r(L.nervuras || 7) + "\n#define PL_NFORCA " + r(L.nervForca == null ? 0.5 : L.nervForca) + "\n" + t + (V ? v : ""))
.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n#ifdef PL_MASCARA\n normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ), vLonge ) ); geometryNormal = normal;\n#endif\n" + (V && L.relevo ? w : ""))
.replace("#include <color_fragment>", "#include <color_fragment>\n#ifdef PL_MASCARA\n if ( vMasc < 0.5 ) discard;\n#endif\n#ifdef PL_RASGO\n { float m = abs( vPl.x - 0.5 ) * 2.0, q = vPl.y * PL_RASGO - m * 0.55 + vFase * 1.7, k = floor( q ), a = fract( sin( k * 12.9898 + step( 0.5, vPl.x ) * 78.233 + vFase * 37.7 ) * 43758.5453 ); if ( a > 0.35 && m > 1.35 - a && abs( fract( q ) - 0.5 ) < 0.16 * ( m - 1.35 + a ) * a ) discard; }\n#endif\n" + (V ? u + (L.verde != null ? "diffuseColor.rgb = mix( uVerde, diffuseColor.rgb, smoothstep( -0.06, 0.06, plN( vMundo * 2.7 + 17.0 ) * 0.7 + plN( vMundo * 9.0 ) * 0.3 - " + r(L.corteVerde) + " ) );\n" : "") + (W ? "diffuseColor.rgb *= " + C + ";\n" : "") : N === "base" ? D( "uSeca" ) : N === "flor" ? "diffuseColor.rgb *= mix( vec3( 1.0, 0.72, 0.35 ), vec3( 1.0 ), smoothstep( 0.05, 0.75, vPl.y ) ) * ( 0.9 + 0.2 * fract( vFase * 5.3 ) );\n" : "diffuseColor.rgb *= 0.78 + 0.44 * plN( vMundo * 3.1 );\n") + (V || N === "base" ? z : N === "casca" ? ( L.ramo ? "diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.5, 0.46, 0.34 ), smoothstep( 0.16, 0.42, vFino ) );\n" : "" ) : A))
.replace("#include <output_fragment>", "outgoingLight *= 1.0 - clamp( vEsc, 0.0, 0.95 );\n#include <output_fragment>");
if (N !== "casca") T.fragmentShader = T.fragmentShader.replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor *= " + r(L.brilho == null ? 0.45 : L.brilho) + "; material.specularF90 = " + r(L.rasante == null ? 0.12 : L.rasante) + ";")
.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * uTras * 0.13 * ( 1.0 - 0.5 * vEsc );");
if (N !== "casca") T.fragmentShader = T.fragmentShader.replace("#include <lights_physical_pars_fragment>", "#include <lights_physical_pars_fragment>\n" + x);
};
M.customProgramCacheKey = function () { return ["planta", N, O, L.nervuras, L.nervForca, !!L.gramado, L.verde != null ? L.corteVerde : "", !!L.borda, !!L.redonda, !!L.velha, !!L.mascara, L.brilho, L.rasante, !!L.ramo, !!L.comprida, !!L.relevo, L.novas, L.nervSec, L.rasgo].join(":"); };
return M;
}
function G(K, L) { var M = L && L.balanco != null ? L.balanco : 0.25, N = new K.MeshDepthMaterial({ depthPacking: K.RGBADepthPacking, side: K.DoubleSide }); N.onBeforeCompile = function (O) { s(K, O, M); }; N.customProgramCacheKey = function () { return "plantasombra:" + M; }; return N; }
function H(K, L) { var M = new K.BufferGeometry(); M.setAttribute("position", new K.Float32BufferAttribute(L.v, 3)); M.setAttribute("normal", new K.Float32BufferAttribute(L.n, 3)); M.setAttribute("uv", new K.Float32BufferAttribute(L.uv, 2)); M.setAttribute("plUv", M.attributes.uv); M.setAttribute("hidEsc", new K.Float32BufferAttribute(L.esc, 1)); M.setAttribute("hidVento", new K.Float32BufferAttribute(L.ve, 3)); M.setIndex(L.f); return M; }
function I(K, L, M, N) { var O = o(K).value; if (N != null) { O.x = Math.cos(N); O.y = Math.sin(N); } O.z = L; O.w = M; return O; }
var J = { VERSAO: 1, CASCAS: k, casca: m, material: F, sombra: G, geometria: H, poeVento: s, RUIDO: t, GRAMADO: C, FIMTOM: z, vento: o, sopra: I, tom: B, chao: E };
a.PlantaMat = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : this);
