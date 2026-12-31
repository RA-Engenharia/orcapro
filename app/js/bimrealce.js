/*RA:9fb4237c9b9b3e2b3b91f1e800f2c1fd:acf236ee28ad4b7bfc02c5c15e561b43*/
(function (a) {
"use strict";
var b = "orcapro:bim:realce";
function c(m, n) {
n = n || {};
if (!n.webgl2) return false;
if (m === "0") return false;
if (m === "1") return true;
return !n.software && n.classe !== "leve";
}
var d = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
var e = "varying vec2 vUv; uniform sampler2D tD; uniform mat4 inv; uniform mat4 pj; uniform vec2 px;\n" +
"vec3 P(vec2 u){ float d = texture2D(tD, u).x; vec4 c = inv * vec4(vec3(u, d) * 2.0 - 1.0, 1.0); return c.xyz / c.w; }\n";
var f = e +
"float acaso(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }\n" +
"void main(){ if (texture2D(tD, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; } vec3 p = P(vUv);\n" +
"  vec3 r = P(vUv + vec2(px.x, 0.0)) - p, l = p - P(vUv - vec2(px.x, 0.0)), t = P(vUv + vec2(0.0, px.y)) - p, b = p - P(vUv - vec2(0.0, px.y));\n" +
"  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); float oc = 0.0, w = 0.0;\n" +
"  for (int e = 0; e < 2; e++) { float R = e == 0 ? 0.25 : 1.1; float rp = min(0.18, R * pj[1][1] * 0.5 / max(0.1, -p.z)); float a0 = acaso(gl_FragCoord.xy) * 6.2831853;\n" +
"    for (int i = 0; i < 10; i++) { float s = (float(i) + 0.5) / 10.0, a = a0 + float(i) * 2.39996; vec2 u = vUv + vec2(cos(a) * px.x / px.y, sin(a)) * rp * s; vec3 v = P(u) - p; float d = length(v);\n" +
"      oc += max(0.0, dot(n, v) / (d + 0.001) - 0.08) * smoothstep(R * 1.6, 0.0, d); w += 0.5; } }\n" +
"  float ao = clamp(1.0 - 1.5 * oc / w, 0.0, 1.0); gl_FragColor = vec4(ao, ao, ao, 1.0); }";
var g = "uniform sampler2D tA;\n" + e +
"void main(){ float z = P(vUv).z, s = 0.0, w = 0.0; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {\n" +
"  vec2 u = vUv + vec2(float(x), float(y)) * px; float k = exp(-abs(P(u).z - z) * 8.0 / max(1.0, -z * 0.1)); s += texture2D(tA, u).x * k; w += k; }\n" +
"  gl_FragColor = vec4(vec3(s / max(w, 0.0001)), 1.0); }";
var h = "varying vec2 vUv; uniform sampler2D tC, tA, tD; uniform float forca;\n" +
"void main(){ vec4 c = texture2D(tC, vUv); float a = mix(1.0, texture2D(tA, vUv).x, forca); gl_FragColor = vec4(c.rgb * a, 1.0);\n" +
"#include <encodings_fragment>\n" +
"  gl_FragColor = vec4(mix(c.rgb, gl_FragColor.rgb, clamp(c.a, 0.0, 1.0)), 1.0); gl_FragDepthEXT = texture2D(tD, vUv).x; }";
var i = 9e6;
function j(m) { return m > 4.5e6 ? 0 : m > 2.4e6 ? 2 : 4; }
function k(m) {
var n = i, o = 0, p = null, q = null, r = null, s = null, t = null, u = null, v = null, w = null, x = null;
var y = new m.Vector2(), z = false, A = false, B = 0;
function C(I, J, K) {
var L = new m.ShaderMaterial({ vertexShader: d, fragmentShader: I, uniforms: J, depthTest: false, depthWrite: false });
if (K) for (var M in K) L[M] = K[M];
return L;
}
function D() {
if (v) return;
p = new m.Mesh(new m.PlaneGeometry(2, 2)); p.frustumCulled = false;
q = new m.Scene(); q.add(p);
r = new m.OrthographicCamera(-1, 1, 1, -1, 0, 1);
v = C(f, { tD: { value: null }, inv: { value: new m.Matrix4() }, pj: { value: new m.Matrix4() }, px: { value: new m.Vector2() } });
w = C(g, { tA: { value: null }, tD: v.uniforms.tD, inv: v.uniforms.inv, pj: v.uniforms.pj, px: v.uniforms.px });
x = C(h, { tC: { value: null }, tA: { value: null }, tD: v.uniforms.tD, forca: { value: l.FORCA } },
{ depthTest: true, depthWrite: true, depthFunc: m.AlwaysDepth, extensions: { fragDepth: true } });
}
function E() {
if (s) { if (s.depthTexture) s.depthTexture.dispose(); s.dispose(); t.dispose(); u.dispose(); }
s = t = u = null;
}
function F(I, J) {
if (s && s.width === I && s.height === J) return;
E();
A = false;
s = new m.WebGLRenderTarget(I, J, { type: m.HalfFloatType, samples: j(I * J), depthTexture: new m.DepthTexture(I, J, m.UnsignedIntType) });
var K = Math.max(1, I >> 1), L = Math.max(1, J >> 1);
t = new m.WebGLRenderTarget(K, L, { depthBuffer: false });
u = new m.WebGLRenderTarget(K, L, { depthBuffer: false });
}
function G(I, J, K) { p.material = J; I.setRenderTarget(K); I.render(q, r); }
function H(I, J, K, L) {
if (z || !L || !K.isPerspectiveCamera || I.getRenderTarget() !== null) return false;
var M = I.clippingPlanes, N = I.getContext();
try {
D();
I.getDrawingBufferSize(y);
if (y.x * y.y > n) return false;
F(y.x, y.y);
if (!A) while (N.getError()) { }
L.alfa(0);
I.setRenderTarget(s); I.clear(); I.render(J, K);
L.alfa(1);
v.uniforms.tD.value = s.depthTexture;
v.uniforms.inv.value.copy(K.projectionMatrixInverse);
v.uniforms.pj.value.copy(K.projectionMatrix);
v.uniforms.px.value.set(1 / t.width, 1 / t.height);
I.clippingPlanes = [];
G(I, v, t);
w.uniforms.tA.value = t.texture; G(I, w, u);
x.uniforms.forca.value = l.FORCA;
x.uniforms.tC.value = s.texture; x.uniforms.tA.value = u.texture; G(I, x, null);
I.clippingPlanes = M;
if (!A) { A = true; if (N.getError()) throw new Error("a placa recusou o desenho"); }
B++; if (!o || y.x * y.y < o) o = y.x * y.y;
return true;
} catch (O) {
if (o && y.x * y.y > o) n = y.x * y.y - 1; else z = true;
L.alfa(1); I.clippingPlanes = M; I.setRenderTarget(null); E();
try { console.warn("[Realista] sombra nos cantos desligada: " + (O && O.message || O)); } catch (P) {}
return false;
}
}
return { desenhar: H, soltar: E, estado: function () { return { quebrado: z, quadros: B, alvos: !!s, amostras: s ? s.samples : null }; } };
}
var l = { CHAVE: b, FORCA: 0.85, TETO_PX: i, amostras: j, ligado: c, criar: k, FS_AO: f, FS_FIM: h };
a.BimRealce = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
