/*RA:11b89ca4b47e2130d38e21f3f5ea4fb8:fee14dc20e3dedb6a23da20c92ef0b8a*/
(function (a) {
"use strict";
var b = 500000;
var c = 0.8;
function d(w, x) {
var y = w.toFixed(x);
if (y.indexOf(".") > -1) {
var z = y.length;
while (z > 0 && y.charCodeAt(z - 1) === 48) z--;
if (y.charCodeAt(z - 1) === 46) z--;
y = y.slice(0, z);
}
return (y === "-0") ? "0" : y;
}
function e(w) {
w = Math.max(0, Math.min(1, +w || 0));
return w <= 0.04045 ? w / 12.92 : Math.pow((w + 0.055) / 1.055, 2.4);
}
function f(w, x, y, z, A, B) {
A[B] = w[0] * x + w[4] * y + w[8] * z + w[12];
A[B + 1] = w[1] * x + w[5] * y + w[9] * z + w[13];
A[B + 2] = w[2] * x + w[6] * y + w[10] * z + w[14];
}
function g(w) {
var x = w[0], y = w[4], z = w[8], A = w[1], B = w[5], C = w[9], D = w[2], E = w[6], F = w[10];
var G = B * F - C * E, H = -(A * F - C * D), I = A * E - B * D;
var J = x * G + y * H + z * I;
if (!J) return { n: [1, 0, 0, 0, 1, 0, 0, 0, 1], det: 0 };
var K = -(y * F - z * E), L = x * F - z * D, M = -(x * E - y * D);
var N = y * C - z * B, O = -(x * C - z * A), P = x * B - y * A;
return { n: [G / J, H / J, I / J, K / J, L / J, M / J, N / J, O / J, P / J], det: J };
}
var h = null;
function i(w) {
if (!h) {
h = new Array(256);
for (var x = 0; x < 256; x++) { var y = x; for (var z = 0; z < 8; z++) y = (y & 1) ? (0xEDB88320 ^ (y >>> 1)) : (y >>> 1); h[x] = y >>> 0; }
}
var A = 0xFFFFFFFF;
for (var B = 0; B < w.length; B++) A = h[(A ^ w[B]) & 255] ^ (A >>> 8);
return (A ^ 0xFFFFFFFF) >>> 0;
}
function j(w) {
var x = [], y = 0, z = 0;
w.forEach(function (G) {
var H = l(G.nome), I = y + 30 + H.length;
var J = (64 - (I % 64)) % 64;
if (J > 0 && J < 4) J += 64;
x.push({ nome: H, dados: G.dados, crc: i(G.dados), extra: J, de: y });
y += 30 + H.length + J + G.dados.length;
z += 46 + H.length;
});
var A = new Uint8Array(y + z + 22), B = new DataView(A.buffer), C = 0;
function D(G) { B.setUint16(C, G, true); C += 2; }
function E(G) { B.setUint32(C, G >>> 0, true); C += 4; }
x.forEach(function (G) {
E(0x04034b50); D(10); D(0); D(0); D(0); D(0x21);
E(G.crc); E(G.dados.length); E(G.dados.length); D(G.nome.length); D(G.extra);
A.set(G.nome, C); C += G.nome.length;
if (G.extra) { D(0x3039); D(G.extra - 4); C += G.extra - 4; }
A.set(G.dados, C); C += G.dados.length;
});
var F = C;
x.forEach(function (G) {
E(0x02014b50); D(20); D(10); D(0); D(0); D(0); D(0x21);
E(G.crc); E(G.dados.length); E(G.dados.length); D(G.nome.length); D(0); D(0); D(0); D(0); E(0); E(G.de);
A.set(G.nome, C); C += G.nome.length;
});
E(0x06054b50); D(0); D(0); D(x.length); D(x.length); E(z); E(F); D(0);
return A;
}
function k(w, x) { return j([{ nome: w, dados: x }]); }
function l(w) {
if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(w);
var x = new Uint8Array(w.length);
for (var y = 0; y < w.length; y++) x[y] = w.charCodeAt(y) & 255;
return x;
}
function m(w) { return !!(w.tex && w.tex.bytes && w.uv && w.uv.length >= Math.floor(w.pos.length / 3) * 2); }
function n(w) {
var x = [], y = {};
w.forEach(function (z) {
if (!z.tex) return;
if (y[z.tex.chave] == null) { y[z.tex.chave] = x.length; x.push(z.tex); }
z.iTex = y[z.tex.chave];
});
return x;
}
function o(w, x) { return "textures/t" + x + (w.mime === "image/jpeg" ? ".jpg" : ".png"); }
function p(w) {
var x = (w && w.porRotulo) || {};
function y(A) { return Math.max(1, Math.round((A || 0) / 1000)) + " mil"; }
var z = [];
if (x.ferros) z.push("os ferros da armadura (" + y(x.ferros) + ")");
if (x.blocos) z.push("as paredes em blocos, deixando as paredes ocultas (" + y(x.blocos) + ")");
z.push("disciplinas que não precisam aparecer" + (x.resto ? " (o restante tem " + y(x.resto) + ")" : ""));
return "O que está ligado tem " + y(w && w.tri) + " triângulos e a realidade aumentada aguenta " + y(w && w.limite) +
". Desligue em \"Ver como\": " + z.join("; ou ") + ". Depois toque de novo.";
}
function q(w, x) {
x = x || {};
var y = x.limiteTri || b;
w = (w || []).filter(function (_) { return _ && _.pos && _.pos.length >= 9 && _.idx && _.idx.length >= 3; });
if (!w.length) return { ok: false, erro: "vazio", tri: 0 };
var z = 0, A, B, C = {};
for (A = 0; A < w.length; A++) {
var D = Math.floor(w[A].idx.length / 3), E = w[A].rotulo || "resto";
z += D; C[E] = (C[E] || 0) + D;
}
if (z > y) return { ok: false, erro: "grande", tri: z, limite: y, porRotulo: C };
var F = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
var G = [Infinity, Infinity, Infinity], H = [-Infinity, -Infinity, -Infinity], I = [0, 0, 0];
for (A = 0; A < w.length; A++) {
var J = w[A].matriz || F, K = w[A].pos, L = Math.floor(K.length / 3);
for (B = 0; B < L; B++) {
f(J, K[B * 3], K[B * 3 + 1], K[B * 3 + 2], I, 0);
for (var M = 0; M < 3; M++) { if (I[M] < G[M]) G[M] = I[M]; if (I[M] > H[M]) H[M] = I[M]; }
}
}
var N = (G[0] + H[0]) / 2, O = (G[2] + H[2]) / 2, P = G[1];
if (x.modo !== "maquete") P = u(G[1], H[1], x.niveis);
var Q = Math.max(H[0] - G[0], H[2] - G[2]) || 1;
var R = x.modo === "maquete" ? c / Q : 1;
var S = {}, T = [];
for (A = 0; A < w.length; A++) {
var U = w[A].cor || [0.8, 0.8, 0.8, 1], V = U[3] == null ? 1 : U[3];
var W = w[A].umaFace === true;
var X = m(w[A]) ? w[A].tex : null;
var Y = d(U[0], 2) + "|" + d(U[1], 2) + "|" + d(U[2], 2) + "|" + d(V, 2) + (W ? "|1" : "") + (X ? "|t:" + X.chave : "");
if (!S[Y]) { S[Y] = { cor: [U[0], U[1], U[2], V], itens: [], nv: 0, ni: 0, uma: W, tex: X }; T.push(Y); }
S[Y].itens.push(w[A]);
S[Y].nv += Math.floor(w[A].pos.length / 3);
S[Y].ni += Math.floor(w[A].idx.length / 3) * 3;
}
var Z = T.map(function (_) {
var $ = S[_], aa = new Float32Array($.nv * 3), ba = new Float32Array($.nv * 3), ca = new Uint32Array($.ni);
var da = $.tex ? new Float32Array($.nv * 2) : null;
var ea = 0, fa = 0;
$.itens.forEach(function (ga) {
var ha = ga.matriz || F, ia = Math.floor(ga.pos.length / 3), ja = g(ha), ka = ja.n;
for (var la = 0; la < ia; la++) {
f(ha, ga.pos[la * 3], ga.pos[la * 3 + 1], ga.pos[la * 3 + 2], I, 0);
var ma = (ea + la) * 3;
aa[ma] = (I[0] - N) * R; aa[ma + 1] = (I[1] - P) * R; aa[ma + 2] = (I[2] - O) * R;
if (ga.nor && ga.nor.length >= ia * 3) {
var na = ga.nor[la * 3], oa = ga.nor[la * 3 + 1], pa = ga.nor[la * 3 + 2];
var qa = ka[0] * na + ka[1] * oa + ka[2] * pa, ra = ka[3] * na + ka[4] * oa + ka[5] * pa, sa = ka[6] * na + ka[7] * oa + ka[8] * pa;
var ta = Math.sqrt(qa * qa + ra * ra + sa * sa);
if (ta > 1e-12) { ba[ma] = qa / ta; ba[ma + 1] = ra / ta; ba[ma + 2] = sa / ta; } else ba[ma + 1] = 1;
} else ba[ma + 1] = 1;
}
if (da) for (var ua = 0; ua < ia * 2; ua++) da[ea * 2 + ua] = ga.uv[ua];
var va = ja.det < 0, wa = Math.floor(ga.idx.length / 3) * 3;
for (var xa = 0; xa < wa; xa += 3) {
ca[fa + xa] = ga.idx[xa] + ea;
ca[fa + xa + 1] = (va ? ga.idx[xa + 2] : ga.idx[xa + 1]) + ea;
ca[fa + xa + 2] = (va ? ga.idx[xa + 1] : ga.idx[xa + 2]) + ea;
}
ea += ia; fa += wa;
});
return { cor: $.cor, pos: aa, nor: ba, idx: ca, umaFace: $.uma, uv: da, tex: $.tex };
});
return {
ok: true, grupos: Z, tri: z, escala: R, casas: R < 0.2 ? 5 : 4,
tamanho: { x: (H[0] - G[0]) * R, y: (H[1] - G[1]) * R, z: (H[2] - G[2]) * R }
};
}
function r(w, x) {
var y = q(w, x);
if (!y.ok) return y;
var z = y.casas, A = [], B = [], C = n(y.grupos);
A.push('#usda 1.0\n(\n    customLayerData = {\n        string creator = "OrcaPRO"\n    }\n    defaultPrim = "Root"\n    metersPerUnit = 1\n    upAxis = "Y"\n)\n\n');
A.push('def Xform "Root"\n{\n    def Scope "Scenes" (\n        kind = "sceneLibrary"\n    )\n    {\n        def Xform "Scene" (\n            customData = {\n                bool preliminary_collidesWithEnvironment = 0\n                string sceneName = "Scene"\n            }\n            sceneName = "Scene"\n        )\n        {\n        token preliminary:anchoring:type = "plane"\n        token preliminary:planeAnchoring:alignment = "horizontal"\n\n');
y.grupos.forEach(function (F, G) {
var H = F.pos.length / 3, I = [], J = [], K = [], L = [], M;
for (M = 0; M < H; M++) {
K.push("(" + d(F.pos[M * 3], z) + ", " + d(F.pos[M * 3 + 1], z) + ", " + d(F.pos[M * 3 + 2], z) + ")");
L.push("(" + d(F.nor[M * 3], 3) + ", " + d(F.nor[M * 3 + 1], 3) + ", " + d(F.nor[M * 3 + 2], 3) + ")");
}
var N = "";
if (F.uv) {
var O = [];
for (M = 0; M < H; M++) O.push("(" + d(F.uv[M * 2], 4) + ", " + d(F.uv[M * 2 + 1], 4) + ")");
N = '            texCoord2f[] primvars:st = [' + O.join(", ") + '] (\n                interpolation = "vertex"\n            )\n';
}
for (M = 0; M + 2 < F.idx.length; M += 3) { I.push("3"); J.push(F.idx[M] + ", " + F.idx[M + 1] + ", " + F.idx[M + 2]); }
A.push('        def Mesh "Malha_' + G + '" (\n            prepend apiSchemas = ["MaterialBindingAPI"]\n        )\n        {\n' +
'            uniform bool doubleSided = ' + (F.umaFace ? '0' : '1') + '\n' +
'            int[] faceVertexCounts = [' + I.join(", ") + ']\n' +
'            int[] faceVertexIndices = [' + J.join(", ") + ']\n' +
'            normal3f[] normals = [' + L.join(", ") + '] (\n                interpolation = "vertex"\n            )\n' +
'            point3f[] points = [' + K.join(", ") + ']\n' + N +
'            uniform token subdivisionScheme = "none"\n' +
'            rel material:binding = </Materials/Mat_' + G + '>\n        }\n\n');
var P = F.cor, Q = '</Materials/Mat_' + G, R = Math.max(0.05, Math.min(1, P[3])), S = F.uv ? C[F.iTex] : null;
var T = S ? '            color3f inputs:diffuseColor.connect = ' + Q + '/Tex.outputs:rgb>\n' :
'            color3f inputs:diffuseColor = (' + d(e(P[0]), 4) + ', ' + d(e(P[1]), 4) + ', ' + d(e(P[2]), 4) + ')\n';
var U = S && S.alfa && R >= 0.99 ? '            float inputs:opacity.connect = ' + Q + '/Tex.outputs:a>\n            float inputs:opacityThreshold = 0.35\n' :
'            float inputs:opacity = ' + d(R, 2) + '\n';
var V = S ? '        def Shader "Uv"\n        {\n            uniform token info:id = "UsdPrimvarReader_float2"\n            string inputs:varname = "st"\n            float2 outputs:result\n        }\n\n' +
'        def Shader "Tex"\n        {\n            uniform token info:id = "UsdUVTexture"\n            asset inputs:file = @' + o(S, F.iTex) + '@\n            float2 inputs:st.connect = ' + Q + '/Uv.outputs:result>\n' +
'            token inputs:wrapS = "repeat"\n            token inputs:wrapT = "repeat"\n            token inputs:sourceColorSpace = "sRGB"\n            float3 outputs:rgb\n            float outputs:a\n        }\n\n' : '';
B.push('    def Material "Mat_' + G + '"\n    {\n        def Shader "PreviewSurface"\n        {\n            uniform token info:id = "UsdPreviewSurface"\n' +
T +
'            float inputs:roughness = 0.85\n            float inputs:metallic = 0.05\n' +
U +
'            int inputs:useSpecularWorkflow = 0\n            token outputs:surface\n        }\n\n' + V +
'        token outputs:surface.connect = </Materials/Mat_' + G + '/PreviewSurface.outputs:surface>\n    }\n\n');
});
A.push('        }\n    }\n}\n\ndef "Materials"\n{\n' + B.join("") + '}\n');
var D = l(A.join(""));
A = null;
var E = [{ nome: "model.usda", dados: D }];
C.forEach(function (F, G) { E.push({ nome: o(F, G), dados: F.bytes }); });
return { ok: true, bytes: j(E), tri: y.tri, malhas: y.grupos.length, texturas: C.length, escala: y.escala, tamanho: y.tamanho };
}
function s(w, x) {
var y = q(w, x);
if (!y.ok) return y;
var z = [], A = [], B = [], C = [], D = [], E = [], F = 0, G = [], H = [];
var I = n(y.grupos);
function J(U, V) {
var W = (4 - (F % 4)) % 4;
if (W) { E.push(new Uint8Array(W)); F += W; }
var X = { buffer: 0, byteOffset: F, byteLength: U.byteLength };
if (V) X.target = V;
z.push(X);
E.push(new Uint8Array(U.buffer, U.byteOffset, U.byteLength)); F += U.byteLength;
return z.length - 1;
}
I.forEach(function (U) {
G.push({ bufferView: J(U.bytes, 0), mimeType: U.mime });
H.push({ source: G.length - 1, sampler: 0 });
});
y.grupos.forEach(function (U, V) {
var W = U.pos.length / 3, X = [Infinity, Infinity, Infinity], Y = [-Infinity, -Infinity, -Infinity];
for (var Z = 0; Z < W; Z++) for (var _ = 0; _ < 3; _++) { var $ = U.pos[Z * 3 + _]; if ($ < X[_]) X[_] = $; if ($ > Y[_]) Y[_] = $; }
var aa = J(U.pos, 34962), ba = J(U.nor, 34962), ca = J(U.idx, 34963);
var da = A.length;
A.push({ bufferView: aa, componentType: 5126, count: W, type: "VEC3", min: X, max: Y });
A.push({ bufferView: ba, componentType: 5126, count: W, type: "VEC3" });
A.push({ bufferView: ca, componentType: 5125, count: U.idx.length, type: "SCALAR" });
var ea = Math.max(0.05, Math.min(1, U.cor[3] == null ? 1 : U.cor[3]));
var fa = U.uv ? I[U.iTex] : null, ga = { POSITION: da, NORMAL: da + 1 };
var ha = { name: "Mat_" + V, doubleSided: !U.umaFace, alphaMode: ea < 0.99 ? "BLEND" : "OPAQUE",
pbrMetallicRoughness: { baseColorFactor: [e(U.cor[0]), e(U.cor[1]), e(U.cor[2]), ea], metallicFactor: 0.05, roughnessFactor: 0.85 } };
if (fa) {
var ia = new Float32Array(W * 2);
for (var ja = 0; ja < W; ja++) { ia[ja * 2] = U.uv[ja * 2]; ia[ja * 2 + 1] = 1 - U.uv[ja * 2 + 1]; }
ga.TEXCOORD_0 = A.length;
A.push({ bufferView: J(ia, 34962), componentType: 5126, count: W, type: "VEC2" });
ha.pbrMetallicRoughness.baseColorTexture = { index: U.iTex };
if (fa.alfa && ea >= 0.99) { ha.alphaMode = "MASK"; ha.alphaCutoff = 0.35; }
}
D.push(ha);
B.push({ name: "Malha_" + V, primitives: [{ attributes: ga, indices: da + 2, material: V, mode: 4 }] });
C.push({ mesh: V, name: "Malha_" + V });
});
var K = (4 - (F % 4)) % 4;
if (K) { E.push(new Uint8Array(K)); F += K; }
var L = { asset: { version: "2.0", generator: "OrcaPRO" }, scene: 0, scenes: [{ nodes: C.map(function (U, V) { return V; }) }],
nodes: C, meshes: B, materials: D, accessors: A, bufferViews: z, buffers: [{ byteLength: F }] };
if (I.length) { L.images = G; L.textures = H; L.samplers = [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }]; }
var M = l(JSON.stringify(L)), N = (4 - (M.length % 4)) % 4;
var O = 12 + 8 + M.length + N + 8 + F, P = new Uint8Array(O), Q = new DataView(P.buffer), R = 0;
function S(U) { Q.setUint32(R, U, true); R += 4; }
S(0x46546C67); S(2); S(O);
S(M.length + N); S(0x4E4F534A); P.set(M, R); R += M.length;
for (var T = 0; T < N; T++) P[R++] = 0x20;
S(F); S(0x004E4942);
E.forEach(function (U) { P.set(U, R); R += U.length; });
return { ok: true, bytes: P, tri: y.tri, malhas: y.grupos.length, texturas: I.length, escala: y.escala, tamanho: y.tamanho };
}
function t(w) {
w = w || {};
var x = String(w.ua || ""), y = /iPad|iPhone|iPod/.test(x) || (w.plataforma === "MacIntel" && (w.toques || 0) > 1);
if (!y) return false;
if (!w.webview) return !!w.relAr;
return /CriOS\/|EdgiOS\/|FxiOS\/|GSA\/|DuckDuckGo\//.test(x);
}
function u(w, x, y) {
var z = null;
(y || []).forEach(function (A) {
var B = A && +A.elevacao; if (!A || A.elevacao == null || !isFinite(B)) return;
if (/funda|baldrame|sapata|estaca|terreno|\bsolo\b|cobert|telhad/i.test(String(A.nome || ""))) return;
if (B < w - 0.05 || B >= x - 0.5) return;
if (z == null || B < z) z = B;
});
return z == null ? w : z;
}
var v = { pisoReal: u, gerar: r, gerarGlb: s, preparar: q, quickLook: t, zipUsdz: k, zipArquivos: j, mensagemGrande: p, crc32: i, LIMITE_TRI: b, MAQUETE_M: c };
a.BimUsdz = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : this);
