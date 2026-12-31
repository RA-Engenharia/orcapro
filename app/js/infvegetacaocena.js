/*RA:6593cb1785b6de56932757650ebe8b35:f6ea0c786dc6a62e28190530e6e150b8*/
(function (a) {
"use strict";
var b = "orcapro:inf:vegetacao";
var c = "#5a7a38";
var d = { completa: 360, leve: 1500, impostor: 22000 };
var e = 0.25;
var f = 8, g = 3, h = 128, i = [8, 38, 72];
var j = 1.0;
var k = (function () { var A = [-0.45, 0.45, 0.77], B = Math.sqrt(A[0] * A[0] + A[1] * A[1] + A[2] * A[2]); return [A[0] / B, A[1] / B, A[2] / B]; })();
var l = ["pequi", "ipe", "jatoba", "galeria", "eucalipto", "cerrado", "ipeflor"];
var m = [0, 1, 2, 3, 4, 5, 1];
var n = [
[[1.00, 1.00, 0.96], [1.10, 0.93, 0.72]], [[1.00, 1.00, 0.96], [1.24, 0.92, 0.52]], [[1.00, 1.00, 1.00], [1.18, 0.92, 0.58]], [[1.00, 1.00, 1.00], [1.03, 0.98, 0.84]],
[[1.00, 1.00, 1.00], [1.04, 0.97, 0.90]], [[0.84, 0.88, 0.82], [0.98, 0.84, 0.58]], [[1, 1, 1], [1, 1, 1]]
];
var o = [[0.00, 0.20], [0.00, 0.58], [0.00, 0.52], [0.00, 0.06], [0.00, 0.08], [0.00, 0.24], [0.0, 0.0]];
function p() { return a.InfVegetacao || null; }
function q(A, B, C) { return A < B ? B : (A > C ? C : A); }
function r() { try { var A = JSON.parse(a.localStorage.getItem(b) || "null"); return A && typeof A === "object" ? A : {}; } catch (B) { return {}; } }
function s(A) { try { var B = r(); Object.keys(A).forEach(function (C) { B[C] = A[C]; }); a.localStorage.setItem(b, JSON.stringify(B)); } catch (C) {} }
function t() {
var A = r(); if (A.perfil === "baixa" || A.perfil === "media" || A.perfil === "alta") return A.perfil;
try { var B = a.BimDesempenho && a.BimDesempenho.perfilDaMaquina ? a.BimDesempenho.perfilDaMaquina().classe : ""; return B === "forte" ? "alta" : (B === "leve" ? "baixa" : "media"); } catch (C) { return "media"; }
}
function u(A, B) { if (A === "chuva" || A === "seca") return A; var C = B == null ? new Date().getMonth() : B; return (C >= 9 || C <= 3) ? "chuva" : "seca"; }
function v() { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); }
function w(A, B) {
var C = A.createElement("canvas"); C.width = C.height = 64; var D = C.getContext("2d"), E = D.createRadialGradient(32, 32, 2, 32, 32, 31);
E.addColorStop(0, "rgba(8,14,6,0.62)"); E.addColorStop(0.55, "rgba(8,14,6,0.36)"); E.addColorStop(1, "rgba(8,14,6,0)"); D.fillStyle = E; D.fillRect(0, 0, 64, 64);
var F = new B.CanvasTexture(C); F.generateMipmaps = true; F.minFilter = B.LinearMipmapLinearFilter; F.needsUpdate = true; return F;
}
var x = [
"uniform float uB0; uniform float uB1; uniform float uW0; uniform float uW1;",
"varying float vDist;",
"float vegIgn(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }",
"bool vegVisivel(){",
"#if ROL == 3", "  return true;", "#else",
"  float n = vegIgn(gl_FragCoord.xy); float s0 = smoothstep(uB0 - uW0, uB0 + uW0, vDist); float s1 = smoothstep(uB1 - uW1, uB1 + uW1, vDist);",
"#if ROL == 0", "  return n >= s0;", "#elif ROL == 1", "  return n < s0 && n >= s1;", "#else", "  return n < s1;", "#endif", "#endif", "}"
].join("\n");
function y(A) {
var B = A && A.THREE, C = A && A.grupo, D = A && A.camera, E = p();
if (!B || !C || !D || !E) return { ok: false, motivo: "faltam o THREE, o grupo ou o motor da vegetação" };
var F = A.documento || a.document, G = A.scene || null;
function H() { return A.rendererDe ? A.rendererDe() : (A.renderer || null); }
var I = r();
var J = { T: B, grupo: C, camera: D, motor: null, perfil: E.perfil(t()), ligado: I.ligado !== false, cache: {}, nCache: 0, pend: false, tAtual: 0, camAnt: null, fwdAnt: null, forcar: true,
estPref: I.estacao === "chuva" || I.estacao === "seca" ? I.estacao : "auto", flor: I.floracao === true, modelo: false, modeloErro: null, bakeOk: false, nBake: 0,
stats: { completa: 0, leve: 0, impostor: 0, candidatos: 0, ms: 0, atualizacoes: 0, plantadas: 0, celulas: 0, geradas: 0, triangulos: 0 }, corHex: c, botao: null };
J.estacao = u(J.estPref);
var K = new B.Group(); K.name = "entorno-livre-vegetacao"; K.matrixAutoUpdate = true; C.add(K); J.raiz = K;
var L = w(F, B), M = [], N = [], O = [L], P = {};
var Q = new B.Color(), R = new B.Frustum(), S = new B.Matrix4(), T = { cel: new Int32Array(140000), idx: new Int32Array(140000), d: new Float32Array(140000), k: new Float32Array(140000) };
var U = { uB0: { value: 40 }, uB1: { value: 120 }, uW0: { value: 7 }, uW1: { value: 18 } };
var V = l.map(function (va, wa) { return { id: va, tint: { value: new B.Vector3(1, 1, 1) }, perda: { value: 0 }, crown: { value: new B.Vector4(0, 0.5, 0, 0.4) }, crownH: { value: 0.25 }, ao: { value: 0.42 }, br: { value: 1 }, trans: { value: 0.22 }, hs: { value: 0.6 }, atlas: { value: null }, mod: null, R: 0.4, tinta: [1, 1, 1] }; });
J.fam = V;
var W = { map: null, normal: null, rough: null, n: 0 };
function X() {
var va = Q.set(J.corHex), wa = Q.set(c), xa = [wa.r, wa.g, wa.b]; va = new B.Color(J.corHex);
var ya = [q(va.r / Math.max(0.001, xa[0]), 0.5, 1.7), q(va.g / Math.max(0.001, xa[1]), 0.5, 1.7), q(va.b / Math.max(0.001, xa[2]), 0.5, 1.7)], za = J.estacao === "seca" ? 1 : 0;
V.forEach(function (Aa, Ba) { var Ca = n[Ba][za]; Aa.tint.value.set(Ca[0] * ya[0], Ca[1] * ya[1], Ca[2] * ya[2]); Aa.perda.value = o[Ba][za]; });
}
function Y(va, wa, xa, ya, za) {
va.defines = va.defines || {}; va.defines.ROL = za ? 3 : ya; if (za) va.defines.BAKE = 1;
va.customProgramCacheKey = function () { return "infveg-" + wa + "-" + (za ? "b" : ya); };
var Aa = V[xa];
va.onBeforeCompile = function (Ba) {
Ba.uniforms.uB0 = U.uB0; Ba.uniforms.uB1 = U.uB1; Ba.uniforms.uW0 = U.uW0; Ba.uniforms.uW1 = U.uW1;
Ba.uniforms.uCrown = Aa.crown; Ba.uniforms.uCrownH = Aa.crownH; Ba.uniforms.uTint = Aa.tint; Ba.uniforms.uPerda = Aa.perda; Ba.uniforms.uAo = Aa.ao; Ba.uniforms.uBr = Aa.br; Ba.uniforms.uTrans = Aa.trans;
var Ca = wa === "folha";
Ba.vertexShader = Ba.vertexShader
.replace("#include <common>", "#include <common>\nuniform vec4 uCrown; uniform float uCrownH;\nvarying vec3 vRnd; varying vec3 vLoc; varying float vDist;\n#ifndef BAKE\nattribute vec3 aRnd;\n#endif")
.replace("#include <begin_vertex>", "#include <begin_vertex>\nvLoc = position;\n#ifdef BAKE\nvRnd = vec3(0.5);\n#else\nvRnd = aRnd;\n#endif\n#ifdef USE_INSTANCING\nvec3 vegWc = (modelMatrix * (instanceMatrix * vec4(0.0, 0.5, 0.0, 1.0))).xyz;\n#else\nvec3 vegWc = (modelMatrix * vec4(0.0, 0.5, 0.0, 1.0)).xyz;\n#endif\nvDist = distance(vegWc, cameraPosition);");
if (Ca) Ba.vertexShader = Ba.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3( normal );\n{ vec3 vegCe = (position - uCrown.xyz) / vec3(uCrown.w, uCrownH, uCrown.w); objectNormal = normalize(mix(objectNormal, normalize(vegCe), 0.72)); }");
var Da = "#include <common>\nuniform vec3 uTint; uniform float uPerda; uniform vec4 uCrown; uniform float uCrownH; uniform float uAo; uniform float uBr; uniform float uTrans;\nvarying vec3 vRnd; varying vec3 vLoc;\n" + x +
"\nfloat vegH3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }";
Ba.fragmentShader = Ba.fragmentShader.replace("#include <common>", Da).replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nif (!vegVisivel()) discard;");
if (Ca) {
Ba.fragmentShader = Ba.fragmentShader
.replace("#include <map_fragment>", "#include <map_fragment>\nfloat vegRn = length((vLoc - uCrown.xyz) / vec3(uCrown.w, uCrownH, uCrown.w));\nfloat vegAo = mix(uAo, 1.0, smoothstep(0.10, 1.05, vegRn));\nif (vegH3(floor(vLoc * 9.0) + 3.7) < uPerda) discard;\nfloat vegBr = 0.50 + 0.26 * vRnd.x; float vegHs = (vRnd.y - 0.5) * 0.24;\ndiffuseColor.rgb *= vec3(1.0 + vegHs, 1.0, 1.0 - vegHs * 1.4) * vegBr * uBr * uTint * vegAo;")
.replace("#include <alphatest_fragment>", "{ float vegAw = max(fwidth(diffuseColor.a), 0.22); diffuseColor.a = clamp((diffuseColor.a - 0.5) / vegAw + 0.5, 0.0, 1.0); if (diffuseColor.a < 0.02) discard; }")
.replace("#include <normal_fragment_begin>", B.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0", "1.0"))
.replace("#include <output_fragment>", "gl_FragColor = vec4( outgoingLight, diffuseColor.a );")
.replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS > 0\n{ vec3 vegLd = directionalLights[0].direction; float vegTr = pow(clamp(dot(-vegLd, geometry.viewDir), 0.0, 1.0), 2.0) * uTrans * (0.35 + 0.65 * smoothstep(0.1, 0.9, vegAo)); reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * vec3(1.0, 0.98, 0.7) * vegTr; }\n#endif");
} else {
Ba.fragmentShader = Ba.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb *= 0.86 + 0.28 * vRnd.x;");
if (za) Ba.fragmentShader = Ba.fragmentShader.replace("#include <output_fragment>", "gl_FragColor = vec4( outgoingLight, 1.0 );");
}
};
return va;
}
var Z = [0x2a3a1b, 0x2a3c1c, 0x22331a, 0x1d2c16, 0x34402a, 0x2f3d1d, 0x2a3c1c];
var _ = 0.40, $ = 0.36;
var aa = { pequi: 0x8a7258, ipe: 0x9c8e7a, jatoba: 0x907a60, galeria: 0x756652, eucalipto: 0xdad2c0, cerrado: 0x65503c, ipeflor: 0x9c8e7a };
function ba(va, wa, xa) {
var ya = new B.MeshStandardMaterial({ color: aa[l[va]], map: W.map, normalMap: W.normal, roughnessMap: W.rough, roughness: 1.0, metalness: 0, envMapIntensity: 0.5 });
return Y(ya, "casca", va, wa, xa);
}
function ca(va, wa, xa) {
var ya = new B.MeshStandardMaterial({ color: 0xffffff, map: V[va].texF.map, normalMap: V[va].texF.normal, normalScale: new B.Vector2(0.25, 0.25), roughness: 0.95, metalness: 0, envMapIntensity: 0.45, side: B.DoubleSide });
try { if (!xa) ya.alphaToCoverage = true; } catch (za) {}
return Y(ya, "folha", va, wa, xa);
}
function da(va, wa) {
var xa = V[va], ya = new B.IcosahedronGeometry(1, 1), za = ya.attributes.position.array, Aa = new Float32Array(za.length), Ba = new Float32Array(za.length), Ca;
var Da = xa.R * _, Ea = xa.mod.ch * $;
for (Ca = 0; Ca < za.length; Ca += 3) { var Fa = za[Ca], Ga = za[Ca + 1], Ha = za[Ca + 2], Ia = Math.sqrt(Fa * Fa + Ga * Ga + Ha * Ha) || 1; Aa[Ca] = xa.mod.cx + Fa * Da; Aa[Ca + 1] = xa.mod.cy - 0.12 * xa.mod.ch + Ga * Ea; Aa[Ca + 2] = xa.mod.cz + Ha * Da; Ba[Ca] = Fa / Ia; Ba[Ca + 1] = Ga / Ia; Ba[Ca + 2] = Ha / Ia; }
var Ja = new B.BufferGeometry(); Ja.setAttribute("position", new B.BufferAttribute(Aa, 3)); Ja.setAttribute("normal", new B.BufferAttribute(Ba, 3)); Ja.setAttribute("uv", new B.BufferAttribute(new Float32Array((za.length / 3) * 2), 2));
if (ya.index) Ja.setIndex(ya.index); if (wa) Ja.setAttribute("aRnd", wa); Ja.computeBoundingSphere(); M.push(Ja); ya.dispose(); return Ja;
}
function ea(va, wa, xa) {
var ya = new B.MeshStandardMaterial({ color: Z[va], roughness: 1.0, metalness: 0, envMapIntensity: 0.3 });
return Y(ya, "casca", va, wa, xa);
}
function fa(va, wa) {
var xa = new B.BufferGeometry(); xa.setAttribute("position", new B.BufferAttribute(va.pos, 3)); xa.setAttribute("normal", new B.BufferAttribute(va.nor, 3)); xa.setAttribute("uv", new B.BufferAttribute(va.uv, 2));
xa.setIndex(new B.BufferAttribute(va.idx, 1)); if (wa) xa.setAttribute("aRnd", wa); xa.computeBoundingSphere(); M.push(xa); return xa;
}
function ga(va) {
var wa = new B.TextureLoader(), xa = "img/texturas/entorno/casca/", ya = 0;
function za(Aa, Ba, Ca) { wa.load(xa + Aa, function (Da) { Da.wrapS = Da.wrapT = B.RepeatWrapping; Da.repeat.set(2, 6); try { Da.anisotropy = 4; } catch (Ea) {} if (Ca && B.sRGBEncoding !== undefined) Da.encoding = B.sRGBEncoding; W[Ba] = Da; O.push(Da); if (++ya === 3) va(); }, undefined, function () { if (++ya === 3) va(); }); }
za("cor.jpg", "map", true); za("normal.jpg", "normal", false); za("rugosidade.jpg", "rough", false);
}
var ha = [];
function ia(va, wa, xa, ya, za) {
var Aa = new B.InstancedMesh(va, wa, xa); Aa.count = 0; Aa.frustumCulled = false; Aa.name = ya; Aa.castShadow = false; Aa.receiveShadow = false; Aa.renderOrder = 6; Aa.raycast = function () {};
Aa.userData.semPick = true; Aa.userData.vegetacao = true; Aa.visible = false;
if (za) { Aa.instanceMatrix = za; }
K.add(Aa); N.push(wa); return Aa;
}
function ja() {
var va = a.InfArvoresModelo, wa = a.InfArvoresTex; if (!va || !wa || !va.gerar) return false;
try {
l.forEach(function (xa, ya) {
var za = va.gerar(l[m[ya]]), Aa = V[ya]; Aa.mod = za; Aa.R = za.R;
Aa.crown.value.set(za.cx, za.cy, za.cz, Math.max(0.12, za.R * 1.05)); Aa.crownH.value = Math.max(0.12, za.ch * 1.1); Aa.hs.value = Math.max(0.6, (za.R + 0.07) * 1.12);
Aa.texF = wa.folha(F, B, xa); O.push(Aa.texF.map, Aa.texF.normal);
Aa.ao.value = xa === "eucalipto" ? 0.50 : (xa === "cerrado" ? 0.42 : 0.38);
Aa.br.value = xa === "cerrado" ? 0.74 : (xa === "pequi" ? 0.88 : 1);
});
V.forEach(function (xa, ya) {
var za = xa.mod, Aa = [new B.InstancedBufferAttribute(new Float32Array(d.completa * 3), 3), new B.InstancedBufferAttribute(new Float32Array(d.leve * 3), 3), new B.InstancedBufferAttribute(new Float32Array(d.impostor * 3), 3)];
var Ba = { f: ya, rnd: Aa, casca: [], folha: [], nucleo: [], assar: null };
[0, 1].forEach(function (Da) {
var Ea = Da === 0 ? d.completa : d.leve, Fa = Da === 0 ? za.b : za.b1, Ga = Da === 0 ? za.l : za.l1;
var Ha = ia(fa(Fa, Aa[Da]), ba(ya, Da, false), Ea, "entorno-livre-vegetacao-casca-" + l[ya] + "-" + Da);
var Ia = ia(fa(Ga, Aa[Da]), ca(ya, Da, false), Ea, "entorno-livre-vegetacao-folha-" + l[ya] + "-" + Da, Ha.instanceMatrix);
Ba.casca.push(Ha); Ba.folha.push(Ia);
var Ja = ia(da(ya, Aa[Da]), ea(ya, Da, false), Ea, "entorno-livre-vegetacao-nucleo-" + l[ya] + "-" + Da, Ha.instanceMatrix); Ba.nucleo.push(Ja);
});
var Ca = new B.PlaneGeometry(1, 1); Ca.setAttribute("aRnd", Aa[2]); M.push(Ca);
Ba.imp = ia(Ca, ka(ya), d.impostor, "entorno-livre-vegetacao-impostor-" + l[ya], null);
ha.push(Ba);
});
J.modelo = true; return true;
} catch (xa) { J.modeloErro = String(xa && xa.message || xa); return false; }
}
function ka(va) {
var wa = V[va];
var xa = B.UniformsUtils.merge([B.UniformsLib.fog, { uAtlas: { value: null }, uHs: wa.hs, uBrilho: { value: j }, uTint: wa.tint }]);
xa.uB0 = U.uB0; xa.uB1 = U.uB1; xa.uW0 = U.uW0; xa.uW1 = U.uW1;
var ya = [
"uniform float uHs; attribute vec3 aRnd; varying vec2 vUv; varying vec4 vTile; varying vec2 vPeso; varying vec3 vRnd; varying float vDist;",
"#include <fog_pars_vertex>",
"void main(){",
"  mat4 Mi = modelMatrix * instanceMatrix; vec3 ctr = (Mi * vec4(0.0, 0.5, 0.0, 1.0)).xyz; float sx = length(Mi[0].xyz), sy = length(Mi[1].xyz);",
"  vec3 dir = cameraPosition - ctr; float dd = length(dir); dir /= max(dd, 0.001); vDist = dd;",
"  float ph = atan(dir.x, dir.z); float el = asin(clamp(dir.y, -1.0, 1.0));",
"  vec3 rt = vec3(cos(ph), 0.0, -sin(ph)); vec3 up = normalize(cross(dir, rt));",
"  vec3 p = ctr + rt * (position.x * 2.0 * uHs * sx) + up * (position.y * 2.0 * uHs * sy);",
"  vec4 mvPosition = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;",
"  vUv = position.xy + 0.5; vRnd = aRnd;",
"  float fa = ph / 0.78539816; if (fa < 0.0) fa += 8.0; float a0 = floor(fa); float wa = fa - a0; float a1 = mod(a0 + 1.0, 8.0);",
"  float e = degrees(el); float i0 = 0.0; float i1 = 1.0; float we = 0.0;",
"  if (e < " + i[1] + ".0) { we = clamp((e - " + i[0] + ".0) / " + (i[1] - i[0]) + ".0, 0.0, 1.0); } else { i0 = 1.0; i1 = 2.0; we = clamp((e - " + i[1] + ".0) / " + (i[2] - i[1]) + ".0, 0.0, 1.0); }",
"  vTile = vec4(a0, a1, i0, i1); vPeso = vec2(wa, we);",
"#include <fog_vertex>",
"}"
].join("\n");
var za = [
"uniform sampler2D uAtlas; uniform vec3 uTint; uniform float uBrilho;", x,
"varying vec2 vUv; varying vec4 vTile; varying vec2 vPeso; varying vec3 vRnd;",
"#include <fog_pars_fragment>",
"vec4 vegTap(float a, float i){ vec2 uv = (vec2(a, i) + clamp(vUv, 0.01, 0.99)) / vec2(8.0, 3.0); vec4 c = texture2D(uAtlas, uv); c.rgb *= c.a; return c; }",
"void main(){",
"  if (!vegVisivel()) discard;",
"  vec4 c = mix(mix(vegTap(vTile.x, vTile.z), vegTap(vTile.y, vTile.z), vPeso.x), mix(vegTap(vTile.x, vTile.w), vegTap(vTile.y, vTile.w), vPeso.x), vPeso.y);",
"  float a = clamp((c.a - 0.20) / 0.30, 0.0, 1.0); if (a < 0.02) discard;",
"  vec3 col = c.rgb / max(c.a, 0.001);",
"  float br = 0.80 + 0.40 * vRnd.x; float hs = (vRnd.y - 0.5) * 0.24;",
"  col *= vec3(1.0 + hs, 1.0, 1.0 - hs * 1.4) * br * uBrilho;",
"  gl_FragColor = vec4(col, a);",
"#include <tonemapping_fragment>", "#include <encodings_fragment>", "#include <fog_fragment>",
"}"
].join("\n");
var Aa = new B.ShaderMaterial({ uniforms: xa, vertexShader: ya, fragmentShader: za, fog: true, side: B.DoubleSide });
Aa.defines = { ROL: 2 }; Aa.customProgramCacheKey = function () { return "infveg-imp"; };
try { Aa.alphaToCoverage = true; } catch (Ba) {}
V[va].impMat = Aa; return Aa;
}
function la() {
var va = H(); if (!J.modelo || !va || !W.map) return false;
var wa = v();
var xa = { rt: va.getRenderTarget(), tm: va.toneMapping, ca: new B.Color(), cal: va.getClearAlpha(), ac: va.autoClear };
va.getClearColor(xa.ca);
var ya = new B.Scene(); if (G) { ya.environment = G.environment || null; G.children.forEach(function (Fa) { if (Fa.isLight) { try { var Ga = Fa.clone(); ya.add(Ga); if (Fa.isDirectionalLight) { Ga.position.copy(Fa.position); } } catch (Ha) {} } }); }
if (!ya.children.some(function (Fa) { return Fa.isLight; })) { ya.add(new B.HemisphereLight(0xffffff, 0x223344, 0.8)); var za = new B.DirectionalLight(0xffffff, 1.0); za.position.set(30, 50, 20); ya.add(za); }
var Aa = va.capabilities && va.capabilities.isWebGL2 && (va.extensions.has("EXT_color_buffer_float") || va.extensions.has("EXT_color_buffer_half_float"));
var Ba = h * f, Ca = h * g, Da = new B.OrthographicCamera(-1, 1, 1, -1, 0.05, 12);
var Ea = true;
V.forEach(function (Fa, Ga) {
var Ha = Fa.rt; if (!Ha) { Ha = Fa.rt = new B.WebGLRenderTarget(Ba, Ca, { type: Aa ? B.HalfFloatType : B.UnsignedByteType, format: B.RGBAFormat, minFilter: B.LinearMipmapLinearFilter, magFilter: B.LinearFilter, generateMipmaps: true, depthBuffer: true }); Ha.texture.generateMipmaps = true; Ha.scissorTest = true; }
var Ia = new B.Mesh(Fa.mod && ma(Ga, 0), ba(Ga, 0, true)), Ja = new B.Mesh(ma(Ga, 1), ca(Ga, 0, true));
var Ka = new B.Mesh(ha[Ga].nucleo[0].geometry, ea(Ga, 0, true)); ya.add(Ia); ya.add(Ja); ya.add(Ka);
var La = Fa.hs.value;
Da.left = -La; Da.right = La; Da.top = La; Da.bottom = -La; Da.updateProjectionMatrix();
va.toneMapping = B.NoToneMapping; va.autoClear = true; va.setClearColor(0x4a5a32, 0); va.setRenderTarget(Ha);
for (var Ma = 0; Ma < f; Ma++) for (var Na = 0; Na < g; Na++) {
var Oa = Ma * Math.PI * 2 / f, Pa = i[Na] * Math.PI / 180, Qa = new B.Vector3(Math.sin(Oa) * Math.cos(Pa), Math.sin(Pa), Math.cos(Oa) * Math.cos(Pa));
Da.position.set(Qa.x * 4, 0.5 + Qa.y * 4, Qa.z * 4); Da.up.set(0, 1, 0); Da.lookAt(0, 0.5, 0); Da.updateMatrixWorld();
Ha.viewport.set(Ma * h, Na * h, h, h); Ha.scissor.set(Ma * h, Na * h, h, h); va.setRenderTarget(Ha);
try { va.render(ya, Da); } catch (Ra) { Ea = false; }
}
ya.remove(Ia); ya.remove(Ja); ya.remove(Ka); Ia.material.dispose(); Ja.material.dispose(); Ka.material.dispose();
Fa.atlas.value = Ha.texture; if (Fa.impMat) Fa.impMat.uniforms.uAtlas.value = Ha.texture;
});
va.setRenderTarget(xa.rt); va.toneMapping = xa.tm; va.setClearColor(xa.ca, xa.cal); va.autoClear = xa.ac;
J.bakeOk = Ea; J.nBake++; J.msBake = v() - wa; J.forcar = true; return Ea;
}
function ma(va, wa) { var xa = ha[va], ya = V[va]; return wa ? xa.folha[0].geometry : xa.casca[0].geometry; }
function na(va, wa) {
var xa = va + "," + wa, ya = J.cache[xa];
if (!ya) { ya = J.motor.celula(va, wa); ya.uso = 0; J.cache[xa] = ya; J.nCache++; J.stats.geradas++; J.stats.plantadas += ya.n; }
ya.uso = J.stats.atualizacoes; return ya;
}
function oa(va, wa) {
if (J.nCache < 2500) return;
var xa = Object.keys(J.cache), ya = xa.map(function (Aa) { var Ba = J.cache[Aa]; return { k: Aa, d: Math.pow((Ba.ci + 0.5) * 64 - va, 2) + Math.pow((Ba.cj + 0.5) * 64 - wa, 2) }; });
ya.sort(function (Aa, Ba) { return Ba.d - Aa.d; });
for (var za = 0; za < ya.length - 1500; za++) { J.stats.plantadas -= J.cache[ya[za].k].n; delete J.cache[ya[za].k]; J.nCache--; }
}
function pa() { ha.forEach(function (va) { va.casca.forEach(function (wa) { wa.count = 0; wa.visible = false; }); va.folha.forEach(function (wa) { wa.count = 0; wa.visible = false; }); va.nucleo.forEach(function (wa) { wa.count = 0; wa.visible = false; }); va.imp.count = 0; va.imp.visible = false; }); if (P.sombra) P.sombra.count = 0; J.stats.completa = J.stats.leve = J.stats.impostor = 0; }
function qa(va, wa) { return (va === 1 && J.flor && ((wa * 3.1) % 1) < 0.55) ? 6 : va; }
function ra(va, wa, xa, ya, za, Aa, Ba, Ca, Da) {
va[wa] = Aa * Ca; va[wa + 1] = 0; va[wa + 2] = -Aa * Da; va[wa + 3] = 0; va[wa + 4] = 0; va[wa + 5] = Ba; va[wa + 6] = 0; va[wa + 7] = 0; va[wa + 8] = Aa * Da; va[wa + 9] = 0; va[wa + 10] = Aa * Ca; va[wa + 11] = 0; va[wa + 12] = xa; va[wa + 13] = ya - e; va[wa + 14] = -za; va[wa + 15] = 1;
}
function sa(va) {
if (!J.motor || !J.ligado) { if (K.visible) { K.visible = false; } return; }
if (!J.modelo) { if (a.InfArvoresModelo && !J.modeloErro) { if (ja()) { X(); ga(function () { la(); }); } } if (!J.modelo) return; }
K.visible = true;
var wa = v();
D.updateMatrixWorld();
var xa = D.matrixWorld.elements, ya = xa[12], za = xa[13], Aa = xa[14];
C.updateMatrixWorld(true);
var Ba = new B.Matrix4().copy(C.matrixWorld).invert(), Ca = new B.Vector3(ya, za, Aa).applyMatrix4(Ba);
var Da = new B.Vector3(0, 0, -1).transformDirection(D.matrixWorld).transformDirection(Ba);
if (!va && !J.forcar && !J.pend) {
if (wa - J.tAtual < 140) return;
if (J.camAnt && Ca.distanceTo(J.camAnt) < 3.5 && J.fwdAnt && 1 - Da.dot(J.fwdAnt) < 0.0006) return;
}
var Ea = wa; J.tAtual = wa; J.camAnt = Ca.clone(); J.fwdAnt = Da.clone(); J.forcar = false; J.stats.atualizacoes++;
var Fa = J.perfil, Ga = Ca.x, Ha = -Ca.z, Ia = Ca.y;
var Ja = J.motor.celulasEm(Ga, Ha, Fa.dMedio), Ka = J.motor.CEL || 64;
Ja.sort(function (rc, sc) { return (Math.pow((rc[0] + 0.5) * Ka - Ga, 2) + Math.pow((rc[1] + 0.5) * Ka - Ha, 2)) - (Math.pow((sc[0] + 0.5) * Ka - Ga, 2) + Math.pow((sc[1] + 0.5) * Ka - Ha, 2)); });
var La = 8, Ma = 0, Na = [], Oa = v();
Ja.forEach(function (rc) {
var sc = rc[0] + "," + rc[1], tc = J.cache[sc];
if (!tc) { if (La > 0 || v() - Oa < 5) { La--; tc = na(rc[0], rc[1]); } else { Ma++; return; } } else tc.uso = J.stats.atualizacoes;
Na.push(tc);
});
J.pend = Ma > 0; J.stats.celulas = Na.length;
S.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse).multiply(C.matrixWorld); R.setFromProjectionMatrix(S);
var Pa = R.planes, Qa = 0, Ra = Fa.dLeve * 1.6, Sa = Math.max(1, Fa.dMedio - Ra), Ta, Ua;
for (Ta = 0; Ta < Na.length; Ta++) {
var Va = Na[Ta], Wa = Va.x, Xa = Va.y, Ya = Va.z, Za = Va.h, _a = Va.r, $a;
for (Ua = 0; Ua < Va.n; Ua++) {
var ab = Wa[Ua], bb = Xa[Ua], cb = Ya[Ua], db = ab - Ga, eb = bb - Ha, fb = cb + Za[Ua] * 0.5 - Ia, gb = Math.sqrt(db * db + eb * eb + fb * fb);
if (gb >= Fa.dMedio) continue;
var hb = Math.max(_a[Ua], Za[Ua] * 0.55), ib = true, jb = ab, kb = cb + Za[Ua] * 0.5, lb = -bb;
for ($a = 0; $a < 6; $a++) { var mb = Pa[$a]; if (mb.normal.x * jb + mb.normal.y * kb + mb.normal.z * lb + mb.constant < -hb) { ib = false; break; } }
if (!ib) continue;
var nb = (Va.yaw[Ua] * 5.9) % 1, ob = 1; if (nb > Fa.densidadeEsc) continue; nb /= Fa.densidadeEsc;
if (gb > Ra) { var pb = q((gb - Ra) / Sa, 0, 1), qb = 1 - 0.75 * pb * pb * (3 - 2 * pb); if (nb > qb) continue; ob = Math.min(1.5, 1 / Math.sqrt(qb * Fa.densidadeEsc)); }
if (Qa >= 140000) break;
T.cel[Qa] = Ta; T.idx[Qa] = Ua; T.d[Qa] = gb; T.k[Qa] = ob; Qa++;
}
}
J.stats.candidatos = Qa;
var rb = Fa.dFull, sb = Fa.dLeve, tb = [], ub = [];
for (Ta = 0; Ta < Qa; Ta++) { if (T.d[Ta] < rb * 1.18) tb.push(T.d[Ta]); }
if (tb.length > Fa.maxFull) { tb.sort(function (rc, sc) { return rc - sc; }); rb = Math.max(2, tb[Fa.maxFull - 1] / 1.18); }
sb = Math.max(sb, rb * 1.5);
for (Ta = 0; Ta < Qa; Ta++) { if (T.d[Ta] > rb * 0.82 && T.d[Ta] < sb * 1.15) ub.push(T.d[Ta]); }
if (ub.length > Fa.maxLeve) { ub.sort(function (rc, sc) { return rc - sc; }); sb = Math.max(rb * 1.5, ub[Fa.maxLeve - 1] / 1.15); }
var vb = 0.18 * rb, wb = 0.15 * sb; U.uB0.value = rb; U.uB1.value = sb; U.uW0.value = vb; U.uW1.value = wb;
var xb = 0, yb = new Int32Array(65), zb = Fa.dMedio, Ab = sb - wb;
for (Ta = 0; Ta < Qa; Ta++) if (T.d[Ta] >= Ab) { xb++; yb[Math.min(64, Math.floor((T.d[Ta] - Ab) / Math.max(1, Fa.dMedio - Ab) * 64))]++; }
if (xb > Fa.maxMedio) { var Bb = 0, Cb; for (Cb = 0; Cb < 65; Cb++) { Bb += yb[Cb]; if (Bb > Fa.maxMedio) { zb = Ab + (Cb / 64) * (Fa.dMedio - Ab); break; } } }
var Db = [[], [], []], Eb; for (Eb = 0; Eb < 7; Eb++) { Db[0][Eb] = 0; Db[1][Eb] = 0; Db[2][Eb] = 0; }
var Fb = 0, Gb = Math.atan2(k[1], k[0]) + Math.PI, Hb = Math.cos(Gb), Ib = Math.sin(Gb), Jb = Math.sqrt(k[0] * k[0] + k[1] * k[1]) / k[2], Kb = 0;
for (Ta = 0; Ta < Qa; Ta++) {
var Lb = Na[T.cel[Ta]], Mb = T.idx[Ta], Nb = T.d[Ta], Ob = Lb.x[Mb], Pb = Lb.y[Mb], Qb = Lb.z[Mb], Rb = Lb.h[Mb], Sb = Lb.r[Mb] * T.k[Ta], Tb = Lb.esp[Mb], Ub = Lb.yaw[Mb], Vb = Lb.tom[Mb];
var Wb = qa(Tb, Ub), Xb = ha[Wb], Yb = V[Wb], Zb = Sb / (Yb.R + 0.05), _b = Math.cos(Ub), $b = Math.sin(Ub), ac = (Ub * 1.618) % 1, bc, cc, dc, ec;
var fc = Nb < rb + vb, gc = Nb > rb - vb && Nb < sb + wb, hc = Nb > sb - wb && Nb < zb;
if (fc && Db[0][Wb] < d.completa) {
bc = Xb.casca[0]; cc = bc.instanceMatrix.array; dc = Db[0][Wb] * 16; ra(cc, dc, Ob, Qb, Pb, Zb, Rb, _b, $b);
ec = Xb.rnd[0].array; ec[Db[0][Wb] * 3] = Vb; ec[Db[0][Wb] * 3 + 1] = ac; ec[Db[0][Wb] * 3 + 2] = nb; Db[0][Wb]++; Kb += Yb.mod.nTri0;
}
if (gc && Db[1][Wb] < d.leve) {
bc = Xb.casca[1]; cc = bc.instanceMatrix.array; dc = Db[1][Wb] * 16; ra(cc, dc, Ob, Qb, Pb, Zb, Rb, _b, $b);
ec = Xb.rnd[1].array; ec[Db[1][Wb] * 3] = Vb; ec[Db[1][Wb] * 3 + 1] = ac; ec[Db[1][Wb] * 3 + 2] = nb; Db[1][Wb]++; Kb += Yb.mod.nTri1;
}
if (hc && Db[2][Wb] < d.impostor) {
bc = Xb.imp; cc = bc.instanceMatrix.array; dc = Db[2][Wb] * 16; ra(cc, dc, Ob, Qb, Pb, Zb, Rb, 1, 0);
ec = Xb.rnd[2].array; ec[Db[2][Wb] * 3] = Vb; ec[Db[2][Wb] * 3 + 1] = ac; ec[Db[2][Wb] * 3 + 2] = nb; Db[2][Wb]++; Kb += 2;
}
if (Fa.sombra && Fb < P.sombra.instanceMatrix.count) {
var ic = P.sombra, jc = ic.instanceMatrix.array, kc = Fb * 16, lc = 2 * Sb * 1.15 + Rb * Jb * 0.62, mc = 2 * Sb * 1.05, nc = Rb * Jb * 0.34 + Sb * 0.15;
jc[kc] = lc * Hb; jc[kc + 1] = 0; jc[kc + 2] = -lc * Ib; jc[kc + 3] = 0; jc[kc + 4] = 0; jc[kc + 5] = 1; jc[kc + 6] = 0; jc[kc + 7] = 0; jc[kc + 8] = mc * Ib; jc[kc + 9] = 0; jc[kc + 10] = mc * Hb; jc[kc + 11] = 0;
jc[kc + 12] = Ob + Hb * nc; jc[kc + 13] = Qb + 0.28; jc[kc + 14] = -(Pb + Ib * nc); jc[kc + 15] = 1; Fb++;
}
}
var oc = 0, pc = 0, qc = 0;
ha.forEach(function (rc, sc) {
[0, 1].forEach(function (uc) {
var vc = Db[uc][sc], wc = rc.casca[uc], xc = rc.folha[uc]; wc.count = vc; xc.count = vc; wc.visible = xc.visible = vc > 0; var yc = rc.nucleo[uc]; yc.count = vc; yc.visible = vc > 0;
if (vc) { wc.instanceMatrix.needsUpdate = true; rc.rnd[uc].needsUpdate = true; }
});
var tc = Db[2][sc]; rc.imp.count = tc; rc.imp.visible = tc > 0 && J.bakeOk; if (tc) { rc.imp.instanceMatrix.needsUpdate = true; rc.rnd[2].needsUpdate = true; }
oc += Db[0][sc]; pc += Db[1][sc]; qc += tc;
});
P.sombra.count = Fb; P.sombra.visible = Fb > 0; P.sombra.instanceMatrix.needsUpdate = true;
J.stats.completa = oc; J.stats.leve = pc; J.stats.impostor = qc; J.stats.sombras = Fb; J.stats.triangulos = Kb; J.stats.fronteiras = [Math.round(rb), Math.round(sb), Math.round(Math.min(zb, Fa.dMedio))];
J.stats.ms = v() - Ea;
oa(Ga, Ha);
if (J.onMudou) { try { J.onMudou(); } catch (rc) {} }
}
J.atualizar = sa;
(function () {
var va = new B.PlaneGeometry(1, 1); va.rotateX(-Math.PI / 2); M.push(va);
var wa = new B.MeshBasicMaterial({ map: L, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
var xa = new B.InstancedMesh(va, wa, 32000); xa.count = 0; xa.frustumCulled = false; xa.name = "entorno-livre-vegetacao-sombra"; xa.renderOrder = 5; xa.raycast = function () {}; xa.userData.semPick = true; xa.userData.vegetacao = true; xa.visible = false;
K.add(xa); N.push(wa); P.sombra = xa;
})();
J.meshes = P; J.geos = M; J.mats = N; J.sombraTx = L;
X();
var ta = Q.set(c);
J.definir = function (va) {
va = va || {}; var wa = false;
if (va.motor) { J.motor = va.motor; J.cache = {}; J.nCache = 0; J.stats.plantadas = 0; J.stats.geradas = 0; }
if (va.cor != null && String(va.cor) !== J.corHex) { J.corHex = String(va.cor); wa = true; }
if (va.estacao != null) { var xa = va.estacao === "chuva" || va.estacao === "seca" ? va.estacao : "auto"; if (xa !== J.estPref) { J.estPref = xa; s({ estacao: xa }); } var ya = u(xa, va.mes); if (ya !== J.estacao) { J.estacao = ya; wa = true; } }
if (typeof va.floracao === "boolean" && va.floracao !== J.flor) { J.flor = va.floracao; s({ floracao: va.floracao }); }
if (va.perfil) { J.perfil = E.perfil(va.perfil); s({ perfil: J.perfil.id }); }
if (typeof va.ligado === "boolean") { J.ligado = va.ligado; s({ ligado: va.ligado }); if (!J.ligado) { pa(); K.visible = false; } }
if (wa) { X(); if (J.modelo && W.map) la(); }
J.forcar = true; J.pend = false;
if (A.aoMudar) { try { A.aoMudar(J.ligado, J.perfil.id); } catch (za) {} }
if (J.botao) ua();
return J.estado();
};
J.estado = function () {
var va = J.stats, wa = null;
try { wa = a.BIM && a.BIM.desempenho ? a.BIM.desempenho() : null; } catch (ya) {}
var xa = 0; ha.forEach(function (ya) { ya.casca.forEach(function (za) { if (za.visible) xa += 3; }); if (ya.imp.visible) xa++; }); if (P.sombra.visible) xa++;
return { ligado: J.ligado, perfil: J.perfil.id, perto: va.completa + va.leve, completas: va.completa, leves: va.leve, medio: va.impostor, impostores: va.impostor, sombras: va.sombras || 0, candidatos: va.candidatos, celulasNoAlcance: va.celulas, celulasGeradas: va.geradas, arvoresGeradas: va.plantadas,
msAtualizacao: Math.round(va.ms * 100) / 100, atualizacoes: va.atualizacoes, dFull: J.perfil.dFull, dLeve: J.perfil.dLeve, dMedio: J.perfil.dMedio, maxFull: J.perfil.maxFull, maxLeve: J.perfil.maxLeve, maxMedio: J.perfil.maxMedio, sombra: J.perfil.sombra,
dPerto: J.perfil.dLeve, maxPerto: J.perfil.maxFull + J.perfil.maxLeve, fronteiras: va.fronteiras || null, triangulos: va.triangulos, desenhos: xa,
visivel: K.visible && C.visible, quadros: wa ? wa.quadros : null, motor: J.motor ? J.motor.config : null, cor: J.corHex || null, pendente: J.pend, modelo: J.modelo, modeloErro: J.modeloErro, bakeOk: J.bakeOk, assados: J.nBake, msAssar: J.msBake || 0,
estacao: J.estacao, estacaoPref: J.estPref, floracao: J.flor, especies: J.modelo ? V.slice(0, 6).map(function (ya) { return ya.id; }) : [] };
};
J.instancias = function (va, wa) {
var xa = [], ya = wa || 100000;
ha.forEach(function (za, Aa) {
var Ba = va === 0 ? [za.casca[0], za.casca[1]] : [za.imp];
Ba.forEach(function (Ca) { var Da = Ca.instanceMatrix.array, Ea = Ca.count, Fa; for (Fa = 0; Fa < Ea && xa.length < ya; Fa++) { var Ga = Fa * 16; xa.push({ x: Da[Ga + 12], y: -Da[Ga + 14], z: Da[Ga + 13] + e, h: Da[Ga + 5], fam: Aa }); } });
});
return xa;
};
J.atlasPng = function (va) {
var wa = V[va], xa = H(); if (!wa || !wa.rt || !xa) return null;
var ya = h * f, za = h * g, Aa = new B.WebGLRenderTarget(ya, za, { type: B.UnsignedByteType, format: B.RGBAFormat }), Ba = new B.Scene(), Ca = new B.OrthographicCamera(-1, 1, 1, -1, 0, 1);
var Da = new B.ShaderMaterial({ uniforms: { t: { value: wa.rt.texture } }, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
fragmentShader: "uniform sampler2D t; varying vec2 vUv; void main(){ vec4 c = texture2D(t, vUv); vec3 rgb = pow(max(c.rgb, vec3(0.0)), vec3(1.0 / 2.2)); gl_FragColor = vec4(mix(vec3(0.6, 0.0, 0.6), rgb, step(0.5, c.a)), 1.0); }" });
var Ea = new B.Mesh(new B.PlaneGeometry(2, 2), Da); Ba.add(Ea);
var Fa = xa.getRenderTarget(); xa.setRenderTarget(Aa); xa.render(Ba, Ca); var Ga = new Uint8Array(ya * za * 4); xa.readRenderTargetPixels(Aa, 0, 0, ya, za, Ga); xa.setRenderTarget(Fa);
var Ha = F.createElement("canvas"); Ha.width = ya; Ha.height = za; var Ia = Ha.getContext("2d"), Ja = Ia.createImageData(ya, za), Ka, La;
for (Ka = 0; Ka < za; Ka++) for (La = 0; La < ya * 4; La++) Ja.data[(za - 1 - Ka) * ya * 4 + La] = Ga[Ka * ya * 4 + La];
Ia.putImageData(Ja, 0, 0); Aa.dispose(); Ea.geometry.dispose(); Da.dispose(); return Ha.toDataURL("image/png");
};
J.folhaPng = function (va) {
var wa = V[va]; if (!wa || !wa.texF) return null; var xa = wa.texF.map.image, ya = wa.texF.normal.image; if (!xa || !xa.data) return null;
var za = xa.width, Aa = xa.height, Ba = F.createElement("canvas"); Ba.width = za * 2; Ba.height = Aa; var Ca = Ba.getContext("2d"), Da = Ca.createImageData(za * 2, Aa), Ea, Fa;
for (Fa = 0; Fa < Aa; Fa++) for (Ea = 0; Ea < za; Ea++) {
var Ga = (Fa * za + Ea) * 4, Ha = ((Aa - 1 - Fa) * za * 2 + Ea) * 4, Ia = ((Aa - 1 - Fa) * za * 2 + za + Ea) * 4, Ja = xa.data[Ga + 3] / 255;
Da.data[Ha] = xa.data[Ga] * Ja + 150 * (1 - Ja); Da.data[Ha + 1] = xa.data[Ga + 1] * Ja; Da.data[Ha + 2] = xa.data[Ga + 2] * Ja + 150 * (1 - Ja); Da.data[Ha + 3] = 255;
Da.data[Ia] = ya.data[Ga]; Da.data[Ia + 1] = ya.data[Ga + 1]; Da.data[Ia + 2] = ya.data[Ga + 2]; Da.data[Ia + 3] = 255;
}
Ca.putImageData(Da, 0, 0); return Ba.toDataURL("image/png");
};
J.tick = function () { sa(false); };
J.liga = function (va) { return J.definir({ ligado: !!va }).ligado; };
function ua() {
var va = J.botao; if (!va) return;
va.btn.setAttribute("aria-pressed", J.ligado ? "true" : "false"); va.btn.textContent = "Vegetação 3D: " + (J.ligado ? "ligada" : "desligada");
va.sel.value = J.perfil.id; va.sel.disabled = !J.ligado; va.sel.style.opacity = J.ligado ? "1" : "0.55";
}
J.criarBotao = function (va) {
if (J.botao || !va || !F) return;
var wa = F.createElement("div"); wa.setAttribute("data-veg-controle", "1");
wa.style.cssText = "position:absolute;right:10px;bottom:34px;z-index:7;display:flex;gap:6px;align-items:center;padding:5px 7px;border-radius:8px;background:rgba(255,255,255,.92);color:#1f2a24;font:12px/1.2 system-ui,sans-serif;box-shadow:0 1px 6px rgba(0,0,0,.25)";
var xa = F.createElement("button"); xa.type = "button"; xa.setAttribute("data-veg", "alternar"); xa.title = "Liga ou desliga as árvores 3D da cena aérea (a foto de satélite continua)";
xa.style.cssText = "min-height:38px;padding:4px 10px;border:1px solid #6f8f5c;border-radius:6px;background:#fff;color:#1f3a12;font:600 12px system-ui,sans-serif;cursor:pointer";
var ya = F.createElement("label"); ya.style.cssText = "display:flex;gap:4px;align-items:center;font:12px system-ui,sans-serif"; ya.appendChild(F.createTextNode("Qualidade"));
var za = F.createElement("select"); za.setAttribute("data-veg", "qualidade"); za.title = "Baixa: menos árvores e sem sombra (máquina fraca). Alta: mais árvores, mais detalhe e mais longe.";
za.style.cssText = "min-height:38px;border:1px solid #6f8f5c;border-radius:6px;background:#fff;color:#1f3a12;font:12px system-ui,sans-serif;padding:2px 4px";
[["baixa", "Baixa"], ["media", "Média"], ["alta", "Alta"]].forEach(function (Aa) { var Ba = F.createElement("option"); Ba.value = Aa[0]; Ba.textContent = Aa[1]; za.appendChild(Ba); });
ya.appendChild(za); wa.appendChild(xa); wa.appendChild(ya); va.appendChild(wa);
xa.addEventListener("click", function () { J.liga(!J.ligado); }); za.addEventListener("change", function () { J.definir({ perfil: za.value }); });
J.botao = { box: wa, btn: xa, sel: za }; ua();
};
J.mostrarBotao = function (va) { if (J.botao) J.botao.box.style.display = va ? "flex" : "none"; };
J.destruir = function () {
try { C.remove(K); } catch (va) {}
M.forEach(function (va) { try { va.dispose(); } catch (wa) {} }); N.forEach(function (va) { try { va.dispose(); } catch (wa) {} });
O.forEach(function (va) { try { va.dispose(); } catch (wa) {} }); V.forEach(function (va) { try { va.rt && va.rt.dispose(); } catch (wa) {} });
if (J.botao && J.botao.box.parentNode) J.botao.box.parentNode.removeChild(J.botao.box); J.botao = null;
ha.forEach(function (va) { va.casca.concat(va.folha).concat([va.imp]).forEach(function (wa) { try { wa.dispose(); } catch (xa) {} }); });
try { P.sombra.dispose(); } catch (va) {}
};
J.tentarModelo = function () { if (!J.modelo && a.InfArvoresModelo && !J.modeloErro) { if (ja()) { X(); ga(function () { la(); }); J.forcar = true; } } return J.modelo; };
return { ok: true, sis: J };
}
var z = { montar: y, lerPref: r, gravarPref: s, perfilPadrao: t, estacaoDe: u, CHAVE: b, CAP: d, SOL: k, COR_PADRAO: c, IDS: l, NAZ: f, NEL: g, ELEV: i };
a.InfVegetacaoCena = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : this);
