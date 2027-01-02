/*RA:4311d76b5fc4b955a90f4cda631c13d3:a7210dda3aeec42f5ac43169c27dd8e5*/
(function (a) {
"use strict";
var b = 256, c = 512;
function d(L, M, N) { return L < M ? M : L > N ? N : L; }
function e(L, M, N) { var O = d((N - L) / (M - L), 0, 1); return O * O * (3 - 2 * O); }
function f(L, M, N) { var O = Math.sin(L * 127.1 + M * 311.7 + N * 74.7) * 43758.5453; return O - Math.floor(O); }
function g(L, M) { return ((L % M) + M) % M; }
function h(L, M, N, O, P) { var Q = L * N, R = M * O, S = Math.floor(Q), T = Math.floor(R), U = Q - S, V = R - T; U = U * U * (3 - 2 * U); V = V * V * (3 - 2 * V);
function W(X, Y) { return f(g(S + X, N), g(T + Y, O), P); } return (W(0, 0) * (1 - U) + W(1, 0) * U) * (1 - V) + (W(0, 1) * (1 - U) + W(1, 1) * U) * V; }
function i(L, M, N, O, P, Q) { var R = 0, S = 0.5, T = 0, U; for (U = 0; U < Q; U++) { R += S * h(L, M, N << U, O << U, P + U * 13); T += S; S *= 0.5; } return R / T; }
function j(L, M, N, O, P) { var Q = L * N, R = M * O, S = Math.floor(Q), T = Math.floor(R), U, V, W = 9, X = 9, Y = 0;
for (U = -1; U <= 1; U++) for (V = -1; V <= 1; V++) { var Z = g(S + U, N), _ = g(T + V, O), $ = S + U + 0.5 + (f(Z, _, P) - 0.5) * 0.75 - Q, aa = T + V + 0.5 + (f(Z, _, P + 5) - 0.5) * 0.75 - R, ba = Math.max(Math.abs($), Math.abs(aa)) * 0.65 + Math.sqrt($ * $ + aa * aa) * 0.35;
if (ba < W) { X = W; W = ba; Y = f(Z, _, P + 9); } else if (ba < X) X = ba; } return [X - W, Y]; }
var k = {
placas: { passo: [0.16, 0.32], claro: [139, 127, 110], fundo: [66, 56, 47], mancha: [172, 168, 152], relevo: 2.6, alt: function (L, M) { var N = (i(L, M, 5, 5, 3, 4) - 0.5) * 0.24, O = (i(L, M, 7, 9, 17, 3) - 0.5) * 0.12, P = j(L + N, M + O, 9, 11, 1), Q = j(L - O * 1.5, M + N * 0.6, 19, 30, 2), R = e(0.3, 0.6, i(L, M, 6, 7, 23, 3)), S = 1 - e(0.0, 0.05, Math.abs(i(L + N * 0.3, M, 9, 3, 21, 4) - 0.5)), T = 1 - (1 - e(0.0, 0.17, P[0])) * (0.35 + 0.65 * R); return [d(T * (0.58 + 0.24 * P[1]) * (0.78 + 0.22 * e(0, 0.2, Q[0])) * (1 - 0.6 * S) + 0.24 * (i(L, M, 26, 36, 7, 3) - 0.3), 0, 1), 0.5 + 0.5 * (P[1] - 0.5)]; } },
lisa: { passo: [0.32, 0.64], claro: [156, 138, 117], fundo: [112, 91, 74], mancha: [184, 173, 154], relevo: 0.7, alt: function (L, M) { var N = i(L, M, 4, 5, 11, 4), O = e(0.5, 0.54, N); return [0.45 + 0.3 * O + 0.1 * i(L, M, 20, 60, 5, 3), O * 0.9 + 0.1 * h(L, M, 8, 8, 2)]; } },
fendida: { passo: [0.16, 0.48], claro: [150, 141, 126], fundo: [58, 50, 43], mancha: [172, 168, 152], relevo: 3, alt: function (L, M) { var N = (i(L, M, 3, 5, 3, 3) - 0.5) * 0.2, O = Math.abs(i(L + N, M, 8, 4, 21, 3) - 0.5) * 2, P = e(0.02, 0.3, O); return [0.85 * P * (0.75 + 0.25 * i(L, M, 16, 20, 9, 3)) + 0.12 * i(L, M, 30, 40, 7, 2), i(L, M, 3, 4, 8, 2)]; } },
estipe: { passo: [0.32, 0.64], claro: [134, 127, 115], fundo: [80, 72, 63], mancha: [158, 154, 143], relevo: 1.1, alt: function (L, M) { var N = Math.abs(i(L, M, 22, 3, 21, 3) - 0.5) * 2; return [0.5 + 0.4 * e(0, 0.25, N) + 0.1 * i(L, M, 30, 30, 4, 3), i(L, M, 4, 5, 8, 3)]; } },
fibra: { passo: [0.16, 0.32], claro: [122, 106, 84], fundo: [56, 45, 35], mancha: [150, 138, 116], relevo: 2.4, alt: function (L, M) { var N = (i(L, M, 4, 4, 3, 3) - 0.5) * 0.15, O = i(L + N, M, 30, 3, 21, 3); return [e(0.25, 0.75, O), i(L, M, 4, 6, 8, 3)]; } },
colmo: { passo: [0.32, 0.64], claro: [150, 156, 84], fundo: [112, 118, 58], mancha: [188, 176, 104], relevo: 0.25, alt: function (L, M) { return [0.5 + 0.3 * i(L, M, 30, 3, 21, 2), i(L, M, 3, 5, 8, 3)]; } }
};
var l = {};
function m(L) {
var M = k[L] || k.placas, N = k[L] ? L : "placas"; if (l[N]) return l[N];
var O = b, P = c, Q = new Float32Array(O * P), R = new Float32Array(O * P), S = new Uint8Array(O * P * 4), T = new Uint8Array(O * P * 4), U, V, W, X, Y;
for (V = 0; V < P; V++) for (U = 0; U < O; U++) { Y = M.alt(U / O, V / P); Q[V * O + U] = Y[0]; R[V * O + U] = Y[1]; }
for (V = 0; V < P; V++) for (U = 0; U < O; U++) { W = V * O + U; var Z = d(Q[W], 0, 1), _ = e(0.55, 0.72, i(U / O, V / P, 5, 8, 31, 4)) * 0.55 * Z, $ = 0.9 + 0.2 * h(U / O, V / P, 64, 128, 41);
for (X = 0; X < 3; X++) { var aa = M.fundo[X] + (M.claro[X] - M.fundo[X]) * Z; aa *= 0.86 + 0.28 * R[W]; aa += (M.mancha[X] - aa) * _; S[W * 4 + X] = d(Math.round(aa * $), 0, 255); } S[W * 4 + 3] = 255;
var ba = (Q[V * O + (U + 1) % O] - Q[V * O + (U + O - 1) % O]) * M.relevo, ca = (Q[((V + 1) % P) * O + U] - Q[((V + P - 1) % P) * O + U]) * M.relevo, da = 1 / Math.sqrt(ba * ba + ca * ca + 1);
T[W * 4] = Math.round((-ba * da * 0.5 + 0.5) * 255); T[W * 4 + 1] = Math.round((-ca * da * 0.5 + 0.5) * 255); T[W * 4 + 2] = Math.round((da * 0.5 + 0.5) * 255); T[W * 4 + 3] = 255; }
return l[N] = { cor: S, normal: T, larg: O, alto: P, passo: M.passo };
}
var n = { value: null };
function o(L) { if (!n.value) n.value = new L.Vector4(0.86, 0.5, 0, 0); return n; }
var p = "attribute float hidEsc;\nattribute vec3 hidVento;\nuniform vec4 uVento;\nvarying float vEsc;\nvarying float vFase;\nvarying float vFino;\nvarying vec3 vMundo;\nfloat plPonta = 1.0;\n" +
"vec3 plVento( vec3 p ) { vec4 o = vec4( 0.0, 0.0, 0.0, 1.0 );\n#if defined( USE_INSTANCING ) && ! defined( PL_FOTO )\n o = instanceMatrix * o;\n#endif\n o = modelMatrix * o;\n float t = uVento.w, f = dot( o.xz, vec2( 0.31, 0.47 ) ), F = uVento.z;\n" +
" float raj = 0.55 + 0.45 * sin( t * 0.63 + f ) * sin( t * 0.29 + f * 1.7 + 1.0 ); float vai = raj + 0.32 * sin( t * 1.75 + f * 2.0 + p.x * 0.5 + p.z * 0.4 );\n" +
" p.xz += uVento.xy * ( PL_BALANCO * F * hidVento.x * vai ); p.y -= PL_BALANCO * 0.18 * F * hidVento.x * abs( vai );\n" +
" float q = hidVento.y * 6.2832, k = plPonta * hidVento.z * F * ( 0.35 + 0.65 * raj );\n" +
" p += k * vec3( 0.3 * sin( t * 5.3 + q ), 0.42 * sin( t * 6.9 + q * 1.7 ), 0.3 * cos( t * 4.7 + q * 1.3 ) ); return p; }\n" +
"#ifdef PL_FOTO\nattribute float hidFolha;\nvec3 plVentoFolha( vec3 p ) { mat3 m = mat3( instanceMatrix ); vec3 q = instanceMatrix[ 3 ].xyz; plPonta = p.z; vec3 w = plVento( q ) - q; return p + vec3( dot( m[ 0 ], w ) / dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], w ) / dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], w ) / dot( m[ 2 ], m[ 2 ] ) ); }\n#endif\n";
var q = "uniform sampler2D uMasc;\nuniform vec4 uCaixa;\nuniform float uRaio;\nvarying float vMasc;\nvarying float vLonge;\nvec3 plTerreno( vec3 p ) { vec4 l = instanceMatrix * vec4( p, 1.0 ); vec4 q = texture2D( uMasc, ( l.xz - uCaixa.xy ) / uCaixa.zw ); vMasc = q.r;\n vLonge = smoothstep( uRaio * 0.55, uRaio, distance( ( modelMatrix * l ).xyz, cameraPosition ) ); p.y *= 1.0 - vLonge; p.y += q.g; return p; }\n";
function r(L) { var M = String(L); return M.indexOf(".") < 0 && M.indexOf("e") < 0 ? M + ".0" : M; }
function s(L, M, N) { M.uniforms.uVento = o(L); M.uniforms.uBal = { value: N }; M.vertexShader = M.vertexShader.replace("#include <common>", "#include <common>\nuniform float uBal;\n#define PL_BALANCO uBal\n" + p + "#ifdef PL_MASCARA\n" + q + "#endif\n").replace("#include <begin_vertex>", "#include <begin_vertex>\n\n#ifdef PL_MASCARA\n transformed = plTerreno( transformed );\n#endif\n#ifdef PL_FOTO\n transformed = plVentoFolha( transformed );\n#else\n transformed = plVento( transformed );\n#endif\nvEsc = hidEsc;\n#ifdef PL_MASCARA\n vEsc *= 1.0 - vLonge;\n#endif\n vFase = hidVento.y; vFino = hidVento.x; { vec4 pw = vec4( position, 1.0 );\n#ifdef USE_INSTANCING\n pw = instanceMatrix * pw;\n#endif\n vMundo = ( modelMatrix * pw ).xyz; }"); }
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
function B(L, M, N, O) { if (!y.value) y.value = new L.Vector3(1, 1, 1); if (M != null) y.value.set(M, N, O || 1); return y; }
var C = "( mix( vec3( 0.55, 0.68, 0.6 ), vec3( 1.34, 1.2, 0.98 ), smoothstep( 0.28, 0.72, plN( vMundo * 1.1 ) * 0.5 + plN( vMundo * 4.7 + 3.0 ) * 0.28 + plN( vMundo * 0.31 + 11.0 ) * 0.22 ) ) * mix( vec3( 1.0 ), vec3( 1.5, 1.1, 0.72 ), smoothstep( 0.48, 0.78, plN( vMundo * 0.57 + 4.0 ) * 0.6 + plN( vMundo * 2.3 + 9.0 ) * 0.4 ) ) )";
function D(L) { return "{ float pb = plN( vMundo * 210.0 ) * 0.5 + plN( vMundo * 90.0 ) * 0.5, pl = smoothstep( 1.5, 9.0, length( vViewPosition ) ); diffuseColor.rgb = mix( mix( " + L + " * 0.7, diffuseColor.rgb, 0.35 + 0.65 * smoothstep( 0.3, 0.62, pb ) ) * ( 0.3 + 0.5 * pb ), diffuseColor.rgb * ( 0.29 + 0.63 * mix( pb, plN( vMundo * 34.0 ) * 0.5 + plN( vMundo * 13.0 ) * 0.5, smoothstep( 6.0, 20.0, length( vViewPosition ) ) ) * ( 0.7 + 0.6 * plN( vMundo * 0.45 ) ) ) * mix( vec3( 1.0 ), vec3( 1.3, 1.06, 0.95 ), plN( vMundo * 0.8 + 7.0 ) ), pl ) * " + C + "; }\n"; }
function E(L, M, N) {
var O = { uSeca: { value: new L.Color(N == null ? 0x4a3b26 : N) }, uTom: B(L) };
M.onBeforeCompile = function (P) { var Q; for (Q in O) P.uniforms[Q] = O[Q];
P.vertexShader = P.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMundo = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
P.fragmentShader = P.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;\nuniform vec3 uSeca;\nuniform vec3 uTom;\n" + t).replace("#include <color_fragment>", "#include <color_fragment>\n" + D("uSeca") + z); };
M.customProgramCacheKey = function () { return "plantachao"; }; return M;
}
function F(L, M) { var N = k[M.casca] || k.placas, O = new L.Color(M.cor == null ? 0xffffff : M.cor), P = N.claro.map(function (R, S) { return (R * 0.6 + N.fundo[S] * 0.4) / 255; }), Q = new L.Color(); return Q.setRGB(P[0], P[1], P[2]).convertSRGBToLinear().multiply(O); }
function G(L, M) {
var N, O = M.papel || "folha", P = M.balanco == null ? 0.25 : M.balanco;
if (M.semFoto) { N = new L.MeshStandardMaterial({ color: O === "casca" ? F(L, M) : new L.Color(M.cor == null ? 0x4a7f35 : M.cor), roughness: O === "casca" ? 0.93 : 0.7, metalness: 0, side: L.DoubleSide }); N.name = "planta:" + O; N.shadowSide = L.DoubleSide; return N; }
if (O === "casca") {
var Q = m(M.casca), R = new L.DataTexture(Q.cor, Q.larg, Q.alto), S = new L.DataTexture(Q.normal, Q.larg, Q.alto);
[R, S].forEach(function (U) { U.wrapS = U.wrapT = L.RepeatWrapping; U.magFilter = L.LinearFilter; U.minFilter = L.LinearMipmapLinearFilter; U.generateMipmaps = true; U.anisotropy = 8; U.repeat.set(1 / Q.passo[0], 1 / Q.passo[1]); U.needsUpdate = true; });
if ("colorSpace" in R) R.colorSpace = "srgb"; else R.encoding = L.sRGBEncoding;
N = new L.MeshStandardMaterial({ map: R, normalMap: S, roughness: 0.93, metalness: 0, color: new L.Color(M.cor == null ? 0xffffff : M.cor) }); N.normalScale.set(1, 1);
} else N = new L.MeshStandardMaterial({ color: new L.Color(M.cor == null ? 0x4a7f35 : M.cor), roughness: M.rug == null ? 0.55 : M.rug, metalness: 0 });
N.envMapIntensity = M.env == null ? 1 : M.env; N.name = "planta:" + O; N.shadowSide = L.DoubleSide;
var T = { uTras: { value: new L.Vector3().fromArray(M.tras || [1.1, 1.15, 0.35]) }, uSeca: { value: new L.Color(M.seca == null ? 0xb59a4a : M.seca) }, uQtSeca: { value: M.qtSeca || 0 }, uBorda: { value: new L.Color(M.borda || 0) }, uNova: { value: new L.Vector3().fromArray(M.nova || [1, 1, 1]) }, uDentro: { value: new L.Vector3().fromArray(M.dentro || [1, 1, 1]) }, uRelevo: { value: M.relevo || 0 }, uVerde: { value: new L.Color(M.verde || 0) }, uTom: B(L), uNum: { value: new L.Vector4(M.nervSec == null ? 0.5 : M.nervSec, M.novas || 0, M.nervuras || 7, M.nervForca == null ? 0.5 : M.nervForca) }, uLuz: { value: new L.Vector4(M.brilho == null ? 0.45 : M.brilho, M.rasante == null ? 0.12 : M.rasante, M.corteVerde || 0, M.rasgo || 0) } };
if (M.mascara) { T.uMasc = { value: M.mascara.tex }; T.uCaixa = { value: new L.Vector4().fromArray(M.mascara.caixa) }; T.uRaio = { value: M.mascara.raio || 9 }; N.defines = { PL_MASCARA: 1 }; }
N.userData.planta = T;
N.onBeforeCompile = function (U) {
s(L, U, P); var V; for (V in T) U.uniforms[V] = T[V];
var W = O === "folha", X = !!M.gramado; if (O !== "casca") U.vertexShader = U.vertexShader.replace("#include <common>", "varying vec2 vPl;\n#include <common>").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPl = plUv;").replace("attribute float hidEsc;", "attribute float hidEsc;\nattribute vec2 plUv;");
U.fragmentShader = U.fragmentShader.replace("#include <common>", "#include <common>\n#ifdef PL_MASCARA\nvarying float vMasc;\nvarying float vLonge;\n#endif\nuniform vec3 uTom;\nvarying float vEsc;\nvarying float vFase;\nvarying float vFino;\nvarying vec3 vMundo;\n" + (O !== "casca" ? "varying vec2 vPl;\nuniform vec3 uSeca;\nuniform float uQtSeca;\nuniform vec3 uBorda;\nuniform vec3 uNova;\nuniform vec3 uDentro;\nuniform float uRelevo;\nuniform vec3 uVerde;\n#define PL_NSEC uNum.x\n#define PL_NOVAS uNum.y\n" : "") + (M.comprida ? "#define PL_COMPRIDA 1\n" : "") + (W && M.rasgo ? "#define PL_RASGO uLuz.w\n" : "") + (M.borda ? "#define PL_BORDA 1\n" : "") + (M.redonda ? "#define PL_REDONDA 1\n" : "") + (M.velha ? "#define PL_VELHA 1\n" : "") + "uniform vec4 uNum;\nuniform vec4 uLuz;\n#define PL_NERV uNum.z\n#define PL_NFORCA uNum.w\n" + t + (W ? v : ""))
.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n#ifdef PL_MASCARA\n normal = normalize( mix( normal, normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ), vLonge ) ); geometryNormal = normal;\n#endif\n" + (W && M.relevo ? w : ""))
.replace("#include <color_fragment>", "#include <color_fragment>\n#ifdef PL_MASCARA\n if ( vMasc < 0.5 ) discard;\n#endif\n#ifdef PL_RASGO\n { float m = abs( vPl.x - 0.5 ) * 2.0, q = vPl.y * PL_RASGO - m * 0.55 + vFase * 1.7, k = floor( q ), a = fract( sin( k * 12.9898 + step( 0.5, vPl.x ) * 78.233 + vFase * 37.7 ) * 43758.5453 ); if ( a > 0.35 && m > 1.35 - a && abs( fract( q ) - 0.5 ) < 0.16 * ( m - 1.35 + a ) * a ) discard; }\n#endif\n" + (W ? u + (M.verde != null ? "diffuseColor.rgb = mix( uVerde, diffuseColor.rgb, smoothstep( -0.06, 0.06, plN( vMundo * 2.7 + 17.0 ) * 0.7 + plN( vMundo * 9.0 ) * 0.3 - uLuz.z ) );\n" : "") + (X ? "diffuseColor.rgb *= " + C + ";\n" : "") : O === "base" ? D( "uSeca" ) : O === "flor" ? "diffuseColor.rgb *= mix( vec3( 1.0, 0.72, 0.35 ), vec3( 1.0 ), smoothstep( 0.05, 0.75, vPl.y ) ) * ( 0.9 + 0.2 * fract( vFase * 5.3 ) );\n" : "diffuseColor.rgb *= 0.78 + 0.44 * plN( vMundo * 3.1 );\n") + (W || O === "base" ? z : O === "casca" ? ( M.ramo ? "diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.5, 0.46, 0.34 ), smoothstep( 0.16, 0.42, vFino ) );\n" : "" ) : A))
.replace("#include <output_fragment>", "outgoingLight *= 1.0 - clamp( vEsc, 0.0, 0.95 );\n#include <output_fragment>");
if (O !== "casca") U.fragmentShader = U.fragmentShader.replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularColor *= uLuz.x; material.specularF90 = uLuz.y;")
.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * uTras * 0.13 * ( 1.0 - 0.5 * vEsc );");
if (O !== "casca") U.fragmentShader = U.fragmentShader.replace("#include <lights_physical_pars_fragment>", "#include <lights_physical_pars_fragment>\n" + x);
};
N.customProgramCacheKey = function () { return ["planta", O, !!M.gramado, M.verde != null, !!M.borda, !!M.redonda, !!M.velha, !!M.mascara, !!M.ramo, !!M.comprida, !!M.relevo, !!M.rasgo].join(":"); };
return N;
}
function H(L, M) { var N = M && M.balanco != null ? M.balanco : 0.25, O = new L.MeshDepthMaterial({ depthPacking: L.RGBADepthPacking, side: L.DoubleSide }); O.onBeforeCompile = function (P) { s(L, P, N); }; O.customProgramCacheKey = function () { return "plantasombra"; }; return O; }
function I(L, M) { var N = new L.BufferGeometry(); N.setAttribute("position", new L.Float32BufferAttribute(M.v, 3)); N.setAttribute("normal", new L.Float32BufferAttribute(M.n, 3)); N.setAttribute("uv", new L.Float32BufferAttribute(M.uv, 2)); N.setAttribute("plUv", N.attributes.uv); N.setAttribute("hidEsc", new L.Float32BufferAttribute(M.esc, 1)); N.setAttribute("hidVento", new L.Float32BufferAttribute(M.ve, 3)); N.setIndex(M.f); return N; }
function J(L, M, N, O) { var P = o(L).value; if (O != null) { P.x = Math.cos(O); P.y = Math.sin(O); } P.z = M; P.w = N; return P; }
var K = { VERSAO: 1, corLisa: F, CASCAS: k, casca: m, material: G, sombra: H, geometria: I, poeVento: s, RUIDO: t, GRAMADO: C, FIMTOM: z, vento: o, sopra: J, tom: B, chao: E };
a.PlantaMat = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : this);
