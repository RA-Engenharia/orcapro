/*RA:43edb585ff7a75cc39fe4c602050955e:a9dbada146984e5d425662be54835b16*/
(function (a) {
"use strict";
var b = 0.01;
function c(g, h, i) { return g < h ? h : (g > i ? i : g); }
var d =
"if(vS.x<uThr)discard;\n" +
"float sp=length(vS.yz);vec2 dir=sp>0.02?vS.yz/sp:vec2(0.0);\n" +
"float vis=uFluxo*(0.12+min(sp,3.0)*0.30);\n" +
"vec2 uvA=vWp.xz*uEsc;float p0=fract(uTime*0.30),p1=fract(uTime*0.30+0.5);float w0=1.0-abs(1.0-2.0*p0);\n" +
"vec2 dd=dir*vis;vec3 n0=texture2D(uNm,uvA-dd*p0).xyz*2.0-1.0;vec3 n1=texture2D(uNm,uvA*1.37+vec2(0.31,0.17)-dd*p1*1.37).xyz*2.0-1.0;\n" +
"vec3 dn=n0*w0+n1*(1.0-w0);\n" +
"float rip=0.20+0.55*min(sp,2.0)/2.0;\n" +
"float prof=1.0-exp(-vS.x*6.0);\n" +
"vec3 raso=pow(vec3(0.10,0.42,0.68),vec3(2.2)),fundo=pow(vec3(0.02,0.12,0.36),vec3(2.2));\n" +
"diffuseColor.rgb=mix(raso,fundo,prof);\n" +
"float esp=smoothstep(1.4,2.8,sp);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.85),esp*0.35*(0.5+0.5*dn.x));\n" +
"float edgeA=smoothstep(uThr,uThr*2.5,vS.x);diffuseColor.a=mix(0.80,0.97,prof)*edgeA;\n";
function e(g, h, i, j) {
j = j || {};
var k = g && g.THREE, l = g && g.scene;
if (!k || !l) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
if (!h || !h.nx || !h.zb) return { ok: false, motivo: "Sem grade da simulação." };
if (!i || !i.length) return { ok: false, motivo: "Sem quadros: rode a simulação antes." };
var m = a.InfAguaViz; if (!m || !m.mapaNormais) return { ok: false, motivo: "Visualizador da água não carregou." };
var n = h.nx, o = h.nz, p = n * o, q = h.dx, r, s, t, u;
var v = new Float32Array(p * 3), w = new Float32Array(p * 3), x = new Float32Array(p * 3), y = [];
for (s = 0; s < o; s++) for (r = 0; r < n; r++) {
t = s * n + r; v[3 * t] = h.x0 + (r + 0.5) * q; v[3 * t + 1] = h.zb[t] - 0.2; v[3 * t + 2] = h.z0 + (s + 0.5) * q; w[3 * t + 1] = 1;
}
for (s = 0; s < o - 1; s++) for (r = 0; r < n - 1; r++) {
var z = s * n + r, A = z + 1, B = z + n, C = B + 1;
if (h.ativo[z] && h.ativo[A] && h.ativo[B] && h.ativo[C]) y.push(z, B, A, A, B, C);
}
if (!y.length) return { ok: false, motivo: "A grade não tem células ativas vizinhas." };
var D = Math.max(n, o) * q;
var E = new k.BufferGeometry();
var F = new k.BufferAttribute(v, 3), G = new k.BufferAttribute(x, 3);
F.setUsage(k.DynamicDrawUsage); G.setUsage(k.DynamicDrawUsage);
E.setAttribute("position", F); E.setAttribute("normal", new k.BufferAttribute(w, 3)); E.setAttribute("aS", G); E.setIndex(new k.BufferAttribute(new Uint32Array(y), 1));
var H = m.mapaNormais(512), I = new k.DataTexture(H, 512, 512, k.RGBAFormat, k.UnsignedByteType);
I.wrapS = I.wrapT = k.RepeatWrapping; I.magFilter = k.LinearFilter; I.minFilter = k.LinearMipmapLinearFilter; I.generateMipmaps = true; I.needsUpdate = true;
try { var J = g.renderer; if (J && J.capabilities) I.anisotropy = Math.min(8, J.capabilities.getMaxAnisotropy()); } catch (na) {}
var K = { uNm: { value: I }, uTime: { value: 0 }, uThr: { value: b }, uFluxo: { value: 0.9 }, uEsc: { value: 1 / Math.max(2.5, q * 2.2) } };
var L = new k.MeshStandardMaterial({ color: 0x2f8fc0, roughness: 0.06, metalness: 0.0, transparent: true, depthWrite: false, envMapIntensity: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
L.name = "infagua-lamina";
L.onBeforeCompile = function (na) {
Object.keys(K).forEach(function (oa) { na.uniforms[oa] = K[oa]; });
na.vertexShader = na.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aS;\nvarying vec3 vS;\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS=aS;vWp=position;");
na.fragmentShader = na.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vS;\nvarying vec3 vWp;\nuniform sampler2D uNm;uniform float uTime;uniform float uThr;uniform float uFluxo;uniform float uEsc;")
.replace("#include <color_fragment>", d)
.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(dn.x*rip,0.0,dn.y*rip,0.0)).xyz);");
};
L.customProgramCacheKey = function () { return "infagua-lamina-1"; };
var M = new k.Mesh(E, L); M.name = "infagua-lamina"; M.frustumCulled = false; M.renderOrder = 20; M.raycast = function () {};
M.userData.infAgua = true;
var N = Math.min(5000, Math.max(300, Math.round(y.length / 3 * 0.3))), O = new Float32Array(N), P = new Float32Array(N), Q = new Float32Array(N), R = new Float32Array(N);
var S = new Float32Array(N * 12), T = new Float32Array(N * 4), U = new Uint32Array(N * 6), V = null;
for (u = 0; u < N; u++) { var W = u * 4; U.set([W, W + 1, W + 2, W + 1, W + 3, W + 2], u * 6); R[u] = 1e9; }
var X = new k.BufferGeometry(), Y = new k.BufferAttribute(S, 3), Z = new k.BufferAttribute(T, 1);
Y.setUsage(k.DynamicDrawUsage); Z.setUsage(k.DynamicDrawUsage);
X.setAttribute("position", Y); X.setAttribute("aA", Z); X.setIndex(new k.BufferAttribute(U, 1));
var _ = new k.ShaderMaterial({ transparent: true, depthWrite: false, blending: k.AdditiveBlending, toneMapped: false,
vertexShader: "attribute float aA;varying float vA;void main(){vA=aA;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
fragmentShader: "varying float vA;void main(){gl_FragColor=vec4(0.80,0.92,1.0,vA*0.30);}" });
var $ = new k.Mesh(X, _); $.name = "infagua-tracos"; $.frustumCulled = false; $.renderOrder = 21; $.raycast = function () {};
$.visible = j.particulas !== false;
var aa = new k.Group(); aa.name = "infagua-cena"; aa.add(M); aa.add($); l.add(aa);
var ba = { ok: true, grupo: aa, malha: M, info: { tris: y.length / 3, celulas: p, particulas: N }, tempo: 0, aoQuadro: null };
var ca = -1, da = -1, ea = 0, fa = 0, ga = true;
ba.setTempo = function (na) {
if (!ga) return; ba.tempo = na;
var oa = 0; while (oa < i.length - 2 && i[oa + 1].t <= na) oa++;
var pa = Math.min(oa + 1, i.length - 1); if (oa !== ca) { V = null; } ca = oa; da = pa;
ea = (pa === oa) ? 0 : c((na - i[oa].t) / (i[pa].t - i[oa].t), 0, 1);
var qa = i[oa], ra = i[pa], sa = ea, ta = 1 - sa;
for (t = 0; t < p; t++) {
var ua = (qa.h[t] * ta + ra.h[t] * sa) / 2000, va = 3 * t;
x[va] = ua; x[va + 1] = (qa.u[t] * ta + ra.u[t] * sa) / 200; x[va + 2] = (qa.w[t] * ta + ra.w[t] * sa) / 200;
v[va + 1] = ua >= b ? h.zb[t] + ua + 0.03 : h.zb[t] - 0.2;
}
F.needsUpdate = true; G.needsUpdate = true;
};
function ha(na, oa) {
var pa = (na - h.x0) / q - 0.5, qa = (oa - h.z0) / q - 0.5, ra = Math.floor(pa), sa = Math.floor(qa);
if (ra < 0 || sa < 0 || ra >= n - 1 || sa >= o - 1) return null;
var ta = pa - ra, ua = qa - sa, va = (sa * n + ra) * 3, wa = va + n * 3, xa = [0, 0, 0], ya = [(1 - ta) * (1 - ua), ta * (1 - ua), (1 - ta) * ua, ta * ua], za = [va, va + 3, wa, wa + 3], Aa, Ba;
for (Aa = 0; Aa < 4; Aa++) for (Ba = 0; Ba < 3; Ba++) xa[Ba] += ya[Aa] * x[za[Aa] + Ba];
return xa;
}
function ia(na) {
if (!V) { V = []; for (var oa = 0; oa < p; oa++) if (x[3 * oa] > 0.03 && x[3 * oa + 1] * x[3 * oa + 1] + x[3 * oa + 2] * x[3 * oa + 2] > 0.0064) V.push(oa); }
var pa = V.length; if (!pa) { R[na] = 1e9; return false; }
var qa = V[Math.floor(Math.random() * pa)], ra = qa % n, sa = Math.floor(qa / n);
O[na] = h.x0 + (ra + Math.random()) * q; P[na] = h.z0 + (sa + Math.random()) * q; R[na] = 0; Q[na] = 1.2 + Math.random() * 2.2; return true;
}
function ja(na) { var oa = na * 12, pa; for (pa = 0; pa < 12; pa++) S[oa + pa] = 0; for (pa = 0; pa < 4; pa++) T[na * 4 + pa] = 0; }
function ka(na) {
if (!$.visible) return;
var oa = 6, pa = D * 0.0004, qa;
for (qa = 0; qa < N; qa++) {
if (V && qa >= Math.max(40, Math.ceil(V.length * 1.0))) { ja(qa); continue; }
if (R[qa] >= Q[qa]) { if (!ia(qa)) { ja(qa); continue; } }
var ra = ha(O[qa], P[qa]);
if (!ra || ra[0] < 0.02) { R[qa] = 1e9; ja(qa); continue; }
var sa = ra[1], ta = ra[2], ua = Math.sqrt(sa * sa + ta * ta);
if (ua < 0.05) { R[qa] = 1e9; ja(qa); continue; }
O[qa] += sa * oa * na; P[qa] += ta * oa * na; R[qa] += na;
var va = Math.min(1, R[qa] * 2.5, (Q[qa] - R[qa]) * 2.5), wa = sa / ua, xa = ta / ua, ya = c(ua * oa * 0.25, pa * 2.0, D * 0.03);
var za = c(Math.floor((O[qa] - h.x0) / q), 0, n - 1), Aa = c(Math.floor((P[qa] - h.z0) / q), 0, o - 1), Ba = Aa * n + za;
var Ca = h.zb[Ba] + x[3 * Ba] + 0.05, Da = -xa * pa, Ea = wa * pa, Fa = O[qa] - wa * ya, Ga = P[qa] - xa * ya, Ha = qa * 12, Ia = 0.8 * va * c((ua - 0.08) / 0.9, 0, 1);
S[Ha] = O[qa] - Da; S[Ha + 1] = Ca; S[Ha + 2] = P[qa] - Ea; S[Ha + 3] = O[qa] + Da; S[Ha + 4] = Ca; S[Ha + 5] = P[qa] + Ea;
S[Ha + 6] = Fa - Da; S[Ha + 7] = Ca; S[Ha + 8] = Ga - Ea; S[Ha + 9] = Fa + Da; S[Ha + 10] = Ca; S[Ha + 11] = Ga + Ea;
T[qa * 4] = Ia; T[qa * 4 + 1] = Ia; T[qa * 4 + 2] = 0; T[qa * 4 + 3] = 0;
}
Y.needsUpdate = true; Z.needsUpdate = true;
}
var la = function (na) {
if (!ga) return; na = Math.min(0.1, na || 0.016); fa += na; K.uTime.value = fa;
if (ba.aoQuadro) { try { ba.aoQuadro(na); } catch (oa) {} }
ka(na);
};
var ma = g.tickExtra; if (ma && ma.push) ma.push(la);
ba.setParticulas = function (na) { $.visible = !!na; };
ba.destruir = function () {
if (!ga) return; ga = false;
try { var na = ma ? ma.indexOf(la) : -1; if (na >= 0) ma.splice(na, 1); } catch (oa) {}
try { l.remove(aa); E.dispose(); L.dispose(); I.dispose(); X.dispose(); _.dispose(); } catch (oa) {}
};
ba.setTempo(j.tempo || 0);
return ba;
}
var f = { ligar: e, LIM: b };
a.InfAguaCena = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
