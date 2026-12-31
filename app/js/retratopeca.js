/*RA:e2bb7e0139227ba88a858a827e9b0c02:f2928ebeb040093e16bbfafdf14224ad*/
(function (a) {
"use strict";
function b(I, J) { var K = +I; return I != null && I !== "" && isFinite(K) ? K : J; }
function c(I) { return Math.round(b(I, 0) * 1e4) / 1e4; }
function d(I, J) { return I[0] * J[0] + I[1] * J[1] + I[2] * J[2]; }
function e(I, J) { return [I[1] * J[2] - I[2] * J[1], I[2] * J[0] - I[0] * J[2], I[0] * J[1] - I[1] * J[0]]; }
function f(I) { var J = Math.sqrt(d(I, I)) || 1; return [I[0] / J, I[1] / J, I[2] / J]; }
function g(I, J, K) { return [I[0] + J[0] * K, I[1] + J[1] * K, I[2] + J[2] * K]; }
function h(I) {
if (!I) return "";
var J = 2166136261, K = 5381;
function L(M) { M = String(M) + ";"; for (var N = 0; N < M.length; N++) { var O = M.charCodeAt(N); J = Math.imul(J ^ O, 16777619); K = (Math.imul(K, 33) + O) | 0; } }
L(I.esquadria || ""); L(JSON.stringify(I.abertura || null)); if (I.esquadria) L(JSON.stringify(I.valores || {}));
(I.solidos || []).forEach(function (M) {
L([M.forma, M.material, M.cor || "", M.transparencia || 0, c(M.x), c(M.y), c(M.z), c(M.rot), c(M.dx), c(M.dy), c(M.dz), c(M.raio), c(M.altura), M.eixo || "", M.plano || ""].join(","));
if (M.contorno) L(JSON.stringify(M.contorno));
if (M.v) { var N = M.v.length, O = Math.max(1, Math.floor(N / 96)), P = []; if (O % 3 === 0) O++; for (var Q = 0; Q < N; Q += O) P.push(c(M.v[Q])); L(N + "/" + (M.f ? M.f.length : 0) + "/" + P.join(",")); }
if (M.marca) L(JSON.stringify(M.marca));
});
return (I.solidos || []).length + ":" + (J >>> 0).toString(36) + (K >>> 0).toString(36);
}
function i(I, J) { return I && I.valores && (!J || J === "luminaria") ? String(I.valores.Instalacao || "") : ""; }
var j = /evap-hiwall|suspens/, k = /cooktop|forno|microondas|disjuntor|barramento|trilho-din|^ele-d(ps|r)$/;
function l(I, J) {
var K = String(J && J.id || "").toLowerCase(), L = String(J && J.instalacao || "").toLowerCase();
if (j.test(K)) return { onde: "parede", z: I.z0 };
if (k.test(K)) return { onde: "piso", z: 0 };
if (L === "parede") return { onde: "parede", z: 0 };
if (/^(embutir|sobrepor|pendente|trilho|teto|sanca)$/.test(L) && I.y0 > 1.2) return { onde: "teto", z: 0 };
if (Math.abs(I.y0) < 0.05) return { onde: "piso", z: 0 };
var M = I.z1 - I.z0 < 0.02 && Math.abs(I.z0) < 0.006, N = I.z0 > -0.06 && I.z1 > 0.004 && Math.abs(I.z0 + I.z1) > 0.005;
return M || N ? { onde: "parede", z: 0 } : { onde: "piso", z: 0 };
}
var m = 24, n = Math.PI / 180;
var o = { vao: { giro: 22, desce: 0, sobra: 1 }, piso: { giro: 36, desce: 17, sobra: 1.12 }, parede: { giro: 27, desce: 9, sobra: 1.26 }, teto: { giro: 30, desce: -14, sobra: 1.22 } };
function p(I, J, K, L) {
if (!J) {
var M = Math.max(I.x1 - I.x0, I.z1 - I.z0), N = K === "teto" ? Math.min(I.y1, I.y0 + Math.max(0.3, M * 1.7)) : I.y1;
return { x0: I.x0, x1: I.x1, y0: L === "hid-chuveiro" ? Math.max(I.y0, I.y1 - 0.34) : I.y0, y1: N, z0: I.z0, z1: I.z1 };
}
var O = b(J.peitoril, 0) < 0.02, P = O ? 0.14 : 0.17;
return { x0: I.x0 - P, x1: I.x1 + P, y0: O ? -0.1 : I.y0 - P, y1: I.y1 + P, z0: I.z0, z1: I.z1 };
}
function q(I) {
var J = b(I && I.valores && I.valores.Espessura_parede, 0.15) / 2;
return (I && I.abertura && I.solidos || []).some(function (K) { return K.forma === "caixa" && /^folha/i.test(String(K.nome || "")) && K.z < -J; }) ? -1 : 1;
}
function r(I, J, K, L, M, N, O) {
var P = p(I, J, M, N), Q = o[J ? "vao" : M] || o.piso, R = L < 0 ? -1 : 1, S = Q.giro * n, T = Q.desce * n;
if (!J && M === "teto" && P.y1 - P.y0 < 0.35 * Math.max(P.x1 - P.x0, P.z1 - P.z0)) T = -46 * n;
var U = [(O < 0 ? 1 : -1) * Math.sin(S) * Math.cos(T), -Math.sin(T), -R * Math.cos(S) * Math.cos(T)];
var V = f(e(U, [0, 1, 0])), W = e(V, U), X = Math.tan(m * n / 2), Y = X * (K > 0 ? K : 1);
var Z = [(P.x0 + P.x1) / 2, (P.y0 + P.y1) / 2, (P.z0 + P.z1) / 2], _ = [], $ = 1, aa;
[P.x0, P.x1].forEach(function (ga) { [P.y0, P.y1].forEach(function (ha) { [P.z0, P.z1].forEach(function (ia) { _.push([ga, ha, ia]); }); }); });
function ba(ga) { return -d(g(ga, Z, -1), U); }
for (aa = 0; aa < 12; aa++) {
$ = 0;
_.forEach(function (ga) { var ha = g(ga, Z, -1), ia = ba(ga); $ = Math.max($, ia + Math.abs(d(ha, V)) / Y, ia + Math.abs(d(ha, W)) / X); });
var ca = Infinity, da = -Infinity, ea = Infinity, fa = -Infinity;
_.forEach(function (ga) { var ha = g(ga, Z, -1), ia = $ - ba(ga), ja = d(ha, V) / ia, ka = d(ha, W) / ia; ca = Math.min(ca, ja); da = Math.max(da, ja); ea = Math.min(ea, ka); fa = Math.max(fa, ka); });
Z = g(g(Z, V, (ca + da) / 2 * $), W, (ea + fa) / 2 * $);
}
$ *= Q.sobra;
return { pos: g(Z, U, -$), alvo: Z, fov: m, dist: $ };
}
function s(I, J, K, L) {
var M = b(I.deslocX, 0), N = M - I.largura / 2, O = M + I.largura / 2, P = Math.max(0, b(I.peitoril, 0)), Q = P + I.altura;
if (P < 0.02) return { fora: [[-J, 0], [N, 0], [N, Q], [O, Q], [O, 0], [J, 0], [J, L], [-J, L]], furo: null };
return { fora: [[-J, K], [J, K], [J, L], [-J, L]], furo: [[N, P], [N, Q], [O, Q], [O, P]] };
}
function t(I) {
var J = {}, K = [], L = {}, M = [], N = null, O = 0, P = 0, Q = 0;
var R = I.agendar || function (W) { if (typeof requestIdleCallback === "function") requestIdleCallback(W, { timeout: 250 }); else setTimeout(W, 16); };
var S = I.limite || 300;
function T(W, X) { J[W] = X; K.push(W); while (K.length > S) delete J[K.shift()]; }
function U(W, X, Y) {
if (Y !== Q) return;
N = null; if (X) { O++; T(W, X); } else P++;
var Z = L[W] || []; delete L[W];
Z.forEach(function (_) { try { _(X || ""); } catch ($) { } });
if (M.length) R(V);
}
function V() {
if (N != null || !M.length) return;
var W = M.shift(), X = Q, Y; N = W.k;
try { Y = I.fazer(W.p); } catch (Z) { Y = ""; }
if (Y && typeof Y.then === "function") Y.then(function (Z) { U(W.k, Z, X); }, function () { U(W.k, "", X); }); else U(W.k, Y, X);
}
return {
pedir: function (W, X, Y) {
if (!W) return "";
if (J[W]) { var Z = K.indexOf(W); if (Z >= 0) { K.splice(Z, 1); K.push(W); } return J[W]; }
if (Y) (L[W] = L[W] || []).push(Y);
if (N !== W && !M.some(function (_) { return _.k === W; })) { M.push({ k: W, p: X }); if (N == null) R(V); }
return "";
},
limpar: function () { Q++; J = {}; K = []; L = {}; M = []; N = null; },
estado: function () { return { prontas: K.length, naVez: M.length, fazendo: N, feitas: O, falhas: P }; }
};
}
function u(I, J) {
var K = 128, L = new Uint8Array(4 * K * 4), M, N, O;
for (M = 0; M < K; M++) {
var P = 1 - M / (K - 1), Q = 0; while (Q < J.length - 2 && P > J[Q + 1][0]) Q++;
var R = J[Q], S = J[Q + 1], T = Math.max(0, Math.min(1, (P - R[0]) / ((S[0] - R[0]) || 1)));
for (N = 0; N < 4; N++) { O = (M * 4 + N) * 4; [16, 8, 0].forEach(function (V, W) { var X = (R[1] >> V) & 255, Y = (S[1] >> V) & 255; L[O + W] = Math.round(X + (Y - X) * T); }); L[O + 3] = 255; }
}
var U = new I.DataTexture(L, 4, K, I.RGBAFormat); U.encoding = I.sRGBEncoding; U.minFilter = U.magFilter = I.LinearFilter; U.needsUpdate = true;
return U;
}
function v(I) {
var J = 256, K = 256, L = new Uint8Array(J * K * 4), M, N, O, P, Q = 7, R = [];
function S() { Q = (Q * 16807) % 2147483647; return Q / 2147483647; }
function T($, aa, ba) { return [$[0] + (aa[0] - $[0]) * ba, $[1] + (aa[1] - $[1]) * ba, $[2] + (aa[2] - $[2]) * ba]; }
function U($, aa, ba) { var ca = Math.max(0, Math.min(1, (ba - $) / (aa - $))); return ca * ca * (3 - 2 * ca); }
for (O = 0; O < 46; O++) R.push({ x: S() * J, y: 131 + S() * 13, r: 5 + S() * 10, c: [96 + S() * 44, 128 + S() * 38, 88 + S() * 26] });
for (M = 0; M < K; M++) for (N = 0; N < J; N++) {
var V = K - 1 - M, W = V < 96 ? T([126, 176, 222], [205, 226, 241], V / 96) : T([205, 226, 241], [236, 243, 246], Math.min(1, (V - 96) / 34));
for (P = 0; P < R.length; P++) { var X = R[P], Y = Math.abs(N - X.x), Z; Y = Math.min(Y, J - Y); Z = Math.sqrt(Y * Y + (V - X.y) * (V - X.y) * 1.3) / X.r; if (Z < 1.25) W = T(W, X.c, 0.86 * (1 - U(0.62, 1.25, Z))); }
W = T(W, [150, 172, 118], U(136, 146, V)); W = T(W, [196, 194, 182], U(152, 172, V));
O = (M * J + N) * 4; L[O] = Math.round(W[0]); L[O + 1] = Math.round(W[1]); L[O + 2] = Math.round(W[2]); L[O + 3] = 255;
}
var _ = new I.DataTexture(L, J, K, I.RGBAFormat); _.encoding = I.sRGBEncoding; _.minFilter = _.magFilter = I.LinearFilter; _.wrapS = I.RepeatWrapping; _.repeat.set(6, 1); _.needsUpdate = true;
return _;
}
function w(I) {
var J = 64, K = new Uint8Array(J * J * 4), L, M;
for (L = 0; L < J; L++) for (M = 0; M < J; M++) {
var N = Math.abs((M + 0.5) / J * 2 - 1), O = Math.abs((L + 0.5) / J * 2 - 1), P = Math.pow(Math.pow(N, 4) + Math.pow(O, 4), 0.25), Q = Math.max(0, 1 - P), R = (L * J + M) * 4;
K[R] = 22; K[R + 1] = 28; K[R + 2] = 36; K[R + 3] = Math.round(255 * Math.min(1, Q * Q * (3 - 2 * Q) * 1.5));
}
var S = new I.DataTexture(K, J, J, I.RGBAFormat); S.encoding = I.sRGBEncoding; S.minFilter = S.magFilter = I.LinearFilter; S.needsUpdate = true;
return S;
}
var x = { parede: 0xcfd1d2, rodape: 0xf2f2f0, piso: 0xa9a49b, teto: 0xb9bdc0, estudio: [[0, 0xf6f8f9], [0.55, 0xe9edf0], [1, 0xd2d9df]] };
function y(I) {
var J = I.THREE, K = null, L = null, M = null, N = null;
function O(aa, ba) { return new J.MeshStandardMaterial({ color: new J.Color(aa), roughness: ba, metalness: 0 }); }
function P() {
if (K) return K;
var aa = I.LUZ, ba = new J.DirectionalLight(I.luz(aa.sol.cor), aa.sol.forca), ca = new J.DirectionalLight(I.luz(aa.contra.cor), aa.contra.forca);
K = { cena: new J.Scene(), hemi: new J.HemisphereLight(I.luz(aa.ceu.cor), I.luz(aa.ceu.chao), aa.ceu.forca), sol: ba, contra: ca, peca: new J.Group(), fundo: new J.Group(),
camera: new J.PerspectiveCamera(m, 1, 0.05, 80), mParede: O(x.parede, 0.92), mRodape: O(x.rodape, 0.55), mPiso: O(x.piso, 0.5), mTeto: O(x.teto, 0.95), txCeu: v(J), txEstudio: u(J, x.estudio), txMancha: w(J) };
K.mParede.side = J.DoubleSide; K.mCeu = new J.MeshBasicMaterial({ map: K.txCeu, toneMapped: false });
K.mSombra = new J.ShadowMaterial({ opacity: 0.26 }); K.mMancha = new J.MeshBasicMaterial({ map: K.txMancha, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
ba.shadow.mapSize.set(1024, 1024); ba.shadow.bias = -0.0004; ba.shadow.radius = 4;
[K.hemi, ba, ba.target, ca, K.peca, K.fundo].forEach(function (da) { K.cena.add(da); });
return K;
}
function Q(aa, ba, ca, da) { var ea = new J.Mesh(aa, ba); ea.receiveShadow = !!ca; ea.castShadow = !!da; K.fundo.add(ea); return ea; }
function R(aa, ba, ca) { return Q(new J.PlaneGeometry(aa, ba), ca, true, false); }
function S(aa) { var ba = new J.Shape(); aa.forEach(function (ca, da) { if (da) ba.lineTo(ca[0], ca[1]); else ba.moveTo(ca[0], ca[1]); }); return ba; }
function T(aa, ba, ca) {
var da = aa.abertura, ea = Math.max(0.05, b(aa.valores && aa.valores.Espessura_parede, 0.15)), fa = b(da.peitoril, 0) < 0.02, ga = 9, ha = s(da, ga, -4, 7), ia = S(ha.fora);
if (ha.furo) { var ja = new J.Path(); ha.furo.forEach(function (na, oa) { if (oa) ja.lineTo(na[0], na[1]); else ja.moveTo(na[0], na[1]); }); ja.closePath(); ia.holes.push(ja); }
Q(new J.ExtrudeGeometry(ia, { depth: ea, bevelEnabled: false }), K.mParede, true, true).position.z = -ea / 2;
var ka = R(60, 24, K.mCeu); ka.receiveShadow = false; ka.position.set(0, 2.1, -ca * 11); if (ca < 0) ka.rotation.y = Math.PI;
if (!fa) return;
var la = R(2 * ga, 24, K.mPiso), ma = [Infinity, -Infinity]; la.rotation.x = -Math.PI / 2; la.position.y = -0.0005;
K.peca.children.forEach(function (na) { var oa; if (na.userData && na.userData.parte) return; oa = new J.Box3().setFromObject(na); if (oa.min.y < 0.06) { ma[0] = Math.min(ma[0], oa.min.x); ma[1] = Math.max(ma[1], oa.max.x); } });
if (!(ma[1] > ma[0])) ma = [b(da.deslocX, 0) - da.largura / 2, b(da.deslocX, 0) + da.largura / 2];
[[-ga, ma[0]], [ma[1], ga]].forEach(function (na) { var oa = new J.BoxGeometry(na[1] - na[0], 0.08, 0.013); Q(oa, K.mRodape, true, true).position.set((na[0] + na[1]) / 2, 0.04, ca * (ea / 2 + 0.0065)); });
}
function U() {
var aa = 0, ba = 0, ca;
K.peca.children.forEach(function (da) { if (da.userData && /^(ma|pu)/.test(String(da.userData.famSolido || ""))) { ca = new J.Box3().setFromObject(da); aa += (ca.min.x + ca.max.x) / 2; ba++; } });
return ba && Math.abs(aa / ba) > 0.12 ? (aa > 0 ? 1 : -1) : 0;
}
function V(aa) {
var ba = aa.max.x - aa.min.x, ca = aa.max.z - aa.min.z, da = (aa.min.x + aa.max.x) / 2, ea = (aa.min.z + aa.max.z) / 2, fa = aa.min.y, ga = Math.max(0.06, Math.min(ba, ca) * 0.32);
var ha = R(40, 40, K.mSombra); ha.rotation.x = -Math.PI / 2; ha.position.set(da, fa - 0.001, ea);
var ia = R(ba + ga, ca + ga, K.mMancha); ia.receiveShadow = false; ia.rotation.x = -Math.PI / 2; ia.position.set(da, fa, ea); ia.renderOrder = -1;
}
function W(aa) { R(24, 24, K.mParede).position.set(0, 0, aa - 0.0005); }
function X(aa) {
var ba = o.teto.giro * n, ca = R(24, 24, K.mTeto), da = R(40, 24, K.mParede);
ca.rotation.x = Math.PI / 2; ca.position.set((aa.x0 + aa.x1) / 2, aa.y1 + 0.0005, (aa.z0 + aa.z1) / 2); da.rotation.y = ba; da.position.set(ca.position.x - Math.sin(ba) * 3.4, aa.y1 - 11.9, ca.position.z - Math.cos(ba) * 3.4);
ca.receiveShadow = da.receiveShadow = false;
}
function Y() {
if (!K) return;
[K.peca, K.fundo].forEach(function (aa) { aa.children.slice().forEach(function (ba) {
aa.remove(ba); if (ba.geometry) ba.geometry.dispose();
if (ba.userData && ba.userData.famLod) { ba.userData.famLod.forEach(function (ca) { if (ca !== ba.geometry) ca.dispose(); }); ba.userData.famLod = null; }
}); });
}
function Z(aa, ba) {
var ca = I.renderer(), da = Math.max(32, Math.round(ba.w)), ea = Math.max(32, Math.round(ba.h)), fa = da * 2, ga = ea * 2, ha = aa.abertura && aa.abertura.largura > 0 && aa.abertura.altura > 0, ia = ba.lado < 0 ? -1 : 1;
if (!ca || (ca.getContext && ca.getContext().isContextLost && ca.getContext().isContextLost())) return "";
P(); Y();
var ja = i(aa, ba.categoria), ka = !!ja;
(ba.malhas || I.malhas(aa, { x: 0, y: 0, z: 0, rotY: 0, inst: ba.inst || {} })).forEach(function (wa) { var xa; wa.material = I.material(wa, ka); xa = !!(wa.material && wa.material.transparent); wa.receiveShadow = !xa; wa.castShadow = !xa; K.peca.add(wa); });
if (!K.peca.children.length) return "";
K.peca.updateMatrixWorld(true);
var la = new J.Box3().setFromObject(K.peca); if (la.isEmpty()) { Y(); return ""; }
var ma = { x0: la.min.x, x1: la.max.x, y0: la.min.y, y1: la.max.y, z0: la.min.z, z1: la.max.z }, na = ha ? { onde: "vao", z: 0 } : l(ma, { id: ba.id, instalacao: ja });
if (ha) T(aa, la, ia); else if (na.onde === "parede") W(na.z); else if (na.onde === "teto") X(ma); else V(la);
K.cena.background = na.onde === "piso" ? K.txEstudio : null; K.cena.environment = I.ambiente() || null;
var oa = ha ? U() : 0, pa = r(ma, ha ? aa.abertura : null, da / ea, ia, na.onde, ba.id, oa ? -oa : 1), qa = K.camera;
qa.aspect = da / ea; qa.near = Math.max(0.02, pa.dist * 0.05); qa.far = pa.dist + 40; qa.position.set(pa.pos[0], pa.pos[1], pa.pos[2]); qa.up.set(0, 1, 0); qa.lookAt(pa.alvo[0], pa.alvo[1], pa.alvo[2]); qa.updateProjectionMatrix(); qa.updateMatrixWorld();
var ra = la.getCenter(new J.Vector3()), sa = oa || 1, ta = Math.max(0.05, la.getSize(new J.Vector3()).length() / 2), ua = K.sol.shadow.camera;
K.sol.shadow.normalBias = Math.min(0.006, ta * 0.005);
K.sol.target.position.copy(ra); K.sol.position.set(ra.x - sa * ta * 1.5, ra.y + (na.onde === "teto" ? -1.6 : 2.2) * ta, ra.z + ia * ta * 2.1); K.contra.position.set(ra.x + sa * ta * 3, ra.y + ta, ra.z + ia * ta * 2);
ua.left = ua.bottom = -ta * 1.7; ua.right = ua.top = ta * 1.7; ua.near = ta * 0.2; ua.far = ta * 8; ua.updateProjectionMatrix();
K.sol.castShadow = !!ca.shadowMap.enabled;
var va = { rt: ca.getRenderTarget(), ac: ca.autoClear, pl: ca.clippingPlanes, lc: ca.localClippingEnabled, tm: ca.toneMapping, ex: ca.toneMappingExposure, sa: ca.shadowMap.autoUpdate, sn: ca.shadowMap.needsUpdate };
try {
if (!L || L.width !== fa || L.height !== ga) {
if (L) L.dispose();
L = new J.WebGLRenderTarget(fa, ga, { samples: ca.capabilities && ca.capabilities.isWebGL2 ? 4 : 0, encoding: J.sRGBEncoding, depthBuffer: true, stencilBuffer: false });
L.isXRRenderTarget = true; L.texture.internalFormat = "RGBA8";
M = new Uint8Array(fa * ga * 4);
}
ca.autoClear = true; ca.clippingPlanes = []; ca.localClippingEnabled = false; ca.toneMapping = I.tom; ca.toneMappingExposure = I.expo; ca.shadowMap.autoUpdate = true;
ca.setRenderTarget(L); ca.render(K.cena, qa);
ca.readRenderTargetPixels(L, 0, 0, fa, ga, M);
} finally {
ca.setRenderTarget(va.rt); ca.autoClear = va.ac; ca.clippingPlanes = va.pl; ca.localClippingEnabled = va.lc; ca.toneMapping = va.tm; ca.toneMappingExposure = va.ex; ca.shadowMap.autoUpdate = va.sa; ca.shadowMap.needsUpdate = va.sn;
Y();
}
return _(fa, ga, da, ea);
}
function _(aa, ba, ca, da) {
var ea = a.document, fa = aa * 4, ga, ha; if (!ea) return "";
if (!N) N = ea.createElement("canvas"); N.width = aa; N.height = ba;
var ia = N.getContext("2d"), ja = ia.createImageData(aa, ba);
for (ga = 0; ga < ba; ga++) ja.data.set(M.subarray((ba - 1 - ga) * fa, (ba - ga) * fa), ga * fa);
for (ha = 3; ha < ja.data.length; ha += 4) ja.data[ha] = 255;
ia.putImageData(ja, 0, 0);
var ka = ea.createElement("canvas"), la = ka.getContext("2d"); ka.width = ca; ka.height = da; la.imageSmoothingEnabled = true; la.imageSmoothingQuality = "high"; la.drawImage(N, 0, 0, ca, da);
return ka.toDataURL("image/jpeg", 0.92);
}
function $() {
Y(); if (L) L.dispose(); L = null; M = null; N = null;
if (K) { ["mParede", "mRodape", "mPiso", "mTeto", "mCeu", "mSombra", "mMancha", "txCeu", "txEstudio", "txMancha"].forEach(function (aa) { K[aa].dispose(); }); if (K.sol.shadow.map) K.sol.shadow.map.dispose(); K = null; }
}
return { foto: Z, soltar: $ };
}
var z = { topo: { w: 520, h: 346 }, topoPorta: { w: 520, h: 420 }, topoBaixo: { w: 520, h: 300 }, topoBaixoPorta: { w: 520, h: 346 }, cartao: { w: 320, h: 240 }, cartaoPorta: { w: 240, h: 320 } };
function A(I, J) {
var K = +a.innerHeight || 0, L = I === "topo" && K > 0 && K < 950 ? "topoBaixo" : I, M = z[L + (J === "porta" ? "Porta" : "")] || z[L];
return { w: M.w, h: M.h };
}
function B() { var I = a.BIM; return !!(I && typeof I.retrato === "function"); }
function C(I, J, K, L) {
var M = D(I, J); if (M) return M.foto;
if (B()) return a.BIM.retrato(I, J, K, L) || "";
if (L) setTimeout(function () { L(""); }, 0);
return "";
}
function D(I, J) { var K = a.FamFotos; try { return K && K.naTela ? K.naTela(I, J) : null; } catch (L) { return null; } }
var E = {};
function F(I, J) {
var K = A("topo", J.categoria), L = I.createElement("div"), M = I.createElement("img"), N;
var O = D(J.famId, J.tipoId), P;
function Q(R) {
if (R) { M.src = R; if (!O) E[J.famId] = R; } else if (!M.src && J.reserva) { M.src = J.reserva; L.className += " rv-foto-icone"; } else if (!M.src && J.semFoto) J.semFoto(L);
L.className = L.className.replace(" rv-foto-espera", "");
}
L.className = "rv-foto rv-foto-espera"; L.style.aspectRatio = K.w + " / " + K.h; M.alt = J.alt || ""; M.draggable = false; L.appendChild(M);
if (O) {
L.className += " rv-foto-cat"; L.title = a.FamFotos.dica(O); M.setAttribute("loading", "lazy");
P = I.createElement("span"); P.className = "rv-foto-origem"; P.textContent = "Foto: " + O.fabricante; L.appendChild(P);
}
N = C(J.famId, J.tipoId, { w: K.w, h: K.h, inst: J.inst || {} }, Q);
if (N) Q(N); else if (E[J.famId]) M.src = E[J.famId];
return L;
}
function G(I, J) {
var K = Array.prototype.slice.call(J.itens), L = [], M = null, N = false, O = null;
function P(S, T) {
if (O) O.unobserve(S); var U = K.indexOf(S); if (U >= 0) K.splice(U, 1); J.por(S, T || "");
var V = a.FamFotos, W = V && T ? V.porSrc(T) : null; if (W && S) S.title = V.dica(W);
}
function Q() {
while (!N && !M && L.length) {
var S = M = L.shift(), T = J.foto(S, (function (U) { return function (V) { if (N || M !== U) return; M = null; P(U, V); Q(); }; })(S));
if (T) { M = null; P(S, T); }
}
}
function R(S) {
S.forEach(function (T) { var U = L.indexOf(T.target); if (!T.isIntersecting) { if (U >= 0) L.splice(U, 1); } else if (U < 0 && T.target !== M && K.indexOf(T.target) >= 0) L.push(T.target); });
Q();
}
if (typeof a.IntersectionObserver === "function") { O = new a.IntersectionObserver(R, { root: I, rootMargin: "90px" }); K.slice().forEach(function (S) { O.observe(S); }); }
else { L = K.slice(0, 60); Q(); }
return { parar: function () { N = true; L = []; if (O) O.disconnect(); } };
}
var H = { medida: A, disponivel: B, pedir: C, quadro: F, vitrine: G, assinatura: h, preso: l, luminaria: i, moldura: p, ladoDe: q, enquadrar: r, contorno: s, fila: t, criar: y, FOV: m, CORES: x };
a.RetratoPeca = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
