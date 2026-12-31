/*RA:7ee8eb0a6e408cd4e3a89d4cbbdb6af0:4c9f65749b28decf622f8a92b07f21e8*/
(function (a) {
"use strict";
function b(u, v) { u = +u; return isFinite(u) ? u : v; }
function c(u) {
var v = String(u == null ? "" : u);
if (v.normalize) v = v.normalize("NFD").replace(/[̀-ͯ]/g, "");
return v.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "peca";
}
function d(u, v) {
var w = u.cor || [0.8, 0.8, 0.8], x = u.textura || null, y = [];
var z = { su: 1, sv: 1, ou: 0, ov: 0, inverte: false };
var A = [b(w[0], 0.8), b(w[1], 0.8), b(w[2], 0.8), 1];
var B = { baseColorFactor: A, metallicFactor: b(u.metalicidade, 0), roughnessFactor: b(u.rugosidade, 0.8) };
var C = { name: String(u.nome || u.id || "material"), pbrMetallicRoughness: B, doubleSided: true };
var D = v == null ? C.name : v + ":" + C.name;
var E = {};
if (x && x.tipo === "cc0" && x.arquivos) {
var F = b(x.escala, 1) || 1;
z = { su: 1 / F, sv: 1 / (F * (b(x.asp, 1) || 1)), ou: 0, ov: 0, inverte: true };
if (x.arquivos.cor) y.push({ papel: "cor", chave: x.arquivos.cor, fonte: { url: x.arquivos.cor } });
if (u.relevo > 0 && x.arquivos.normal) y.push({ papel: "normal", chave: x.arquivos.normal, fonte: { url: x.arquivos.normal }, escala: b(u.relevo, 1) });
if (x.arquivos.rugosidade && !(B.metallicFactor > 0)) y.push({ papel: "orm", chave: x.arquivos.rugosidade, fonte: { url: x.arquivos.rugosidade } });
if (x.tinta) {
var G = x.tinta[0] > 1 || x.tinta[1] > 1 || x.tinta[2] > 1;
if (G && y.length && y[0].papel === "cor") {
y[0].chave += "|tinta:" + x.tinta.join(",");
y[0].fonte.tinta = x.tinta.slice(0, 3);
A[0] = A[1] = A[2] = 1;
} else A[0] = Math.min(1, x.tinta[0]), A[1] = Math.min(1, x.tinta[1]), A[2] = Math.min(1, x.tinta[2]);
}
} else if (x && x.tipo === "imagem" && x.imagem) {
z = { su: b(x.repeat && x.repeat[0], 1), sv: b(x.repeat && x.repeat[1], 1), ou: b(x.offset && x.offset[0], 0), ov: b(x.offset && x.offset[1], 0), inverte: true };
y.push({ papel: "cor", chave: "imagem:" + D, fonte: { imagem: x.imagem } });
} else if (x && x.tipo === "rejunte" && x.mapas) {
var H = x.mapas, I = "rejunte:" + D + ":" + H.largura + "x" + H.altura + ":" + A.slice(0, 3).join(",");
z = { su: 1 / H.repeticao[0], sv: 1 / H.repeticao[1], ou: 0, ov: 0, inverte: false };
A[0] = A[1] = A[2] = 1;
B.roughnessFactor = 1;
y.push({ papel: "cor", chave: I + ":cor", fonte: { pixels: H.cor, w: H.largura, h: H.altura } });
y.push({ papel: "orm", chave: I + ":msk", fonte: { pixels: H.mascara, w: H.largura, h: H.altura, canal: "g" } });
if (u.relevo > 0) y.push({ papel: "normal", chave: I + ":nor", fonte: { pixels: H.normal, w: H.largura, h: H.altura }, escala: b(u.relevo, 1) * 2 });
}
if (u.transmissao > 0) {
E.KHR_materials_transmission = { transmissionFactor: b(u.transmissao, 1) };
E.KHR_materials_ior = { ior: b(u.ior, 1.5) };
}
if (u.clearcoat > 0) E.KHR_materials_clearcoat = { clearcoatFactor: b(u.clearcoat, 0), clearcoatRoughnessFactor: b(u.clearcoatRugosidade, 0) };
if (u.id === "espelho") { A[0] = A[1] = A[2] = 0.9; B.metallicFactor = 1; B.roughnessFactor = 0.02; }
for (var J = 0; J < 3; J++) A[J] = Math.max(0, Math.min(1, A[J]));
B.metallicFactor = Math.max(0, Math.min(1, B.metallicFactor)); B.roughnessFactor = Math.max(0, Math.min(1, B.roughnessFactor));
if (Object.keys(E).length) C.extensions = E;
return { material: C, uv: z, texturas: y };
}
function e(u) {
var v = {}, w = [], x = {};
(u.grupos || []).forEach(function (y) { x[y.mat] = 1; });
Object.keys(x).forEach(function (y) {
var z = u.materiais[+y]; if (!z) return;
d(z, +y).texturas.forEach(function (A) { if (!v[A.chave]) { v[A.chave] = 1; w.push(A); } });
});
return w;
}
function f(u) {
if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(u);
var v = unescape(encodeURIComponent(u)), w = new Uint8Array(v.length), x;
for (x = 0; x < v.length; x++) w[x] = v.charCodeAt(x);
return w;
}
function g(u) {
return (u.grupos || []).map(function (v, w) {
var x = u.materiais[v.mat] || {};
return "NB" + ("00" + w).slice(-3) + "_" + (v.chao ? "chao_automatico" : c(x.nome || x.id));
});
}
function h(u, v, w) {
v = v || {}; w = w || {};
var x = [], y = 0, z = [];
var A = { asset: { version: "2.0", generator: "NativBIM" }, scene: 0, scenes: [{ name: w.nome || "Projeto", nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [] };
var B = [], C = [], D = {};
function E(U, V) {
var W = { buffer: 0, byteOffset: y, byteLength: U.byteLength };
if (V) W.target = V;
x.push(U); y += U.byteLength;
var X = (4 - y % 4) % 4; if (X) { x.push(new Uint8Array(X)); y += X; }
A.bufferViews.push(W); return A.bufferViews.length - 1;
}
function F(U) { return new Uint8Array(U.buffer, U.byteOffset, U.byteLength); }
function G(U, V, W, X, Y) {
var Z = V === "VEC3" ? 3 : (V === "VEC2" ? 2 : 1);
var _ = { bufferView: E(F(U), X), componentType: W, count: U.length / Z, type: V };
if (Y) {
var $ = [Infinity, Infinity, Infinity], aa = [-Infinity, -Infinity, -Infinity], ba, ca;
for (ba = 0; ba < U.length; ba += 3) for (ca = 0; ca < 3; ca++) { var da = U[ba + ca]; if (da < $[ca]) $[ca] = da; if (da > aa[ca]) aa[ca] = da; }
_.min = $; _.max = aa;
}
A.accessors.push(_); return A.accessors.length - 1;
}
function H(U) {
if (U in D) return D[U];
var V = v[U];
if (!V || !V.bytes || !V.bytes.length) { z.push(U); D[U] = null; return null; }
B.push({ bufferView: E(V.bytes), mimeType: V.mime || "image/png" });
C.push({ source: B.length - 1, sampler: 0 });
return (D[U] = C.length - 1);
}
var I = {}, J = {};
function K(U) {
if (I[U]) return I[U];
var V = d(u.materiais[U] || {}, +U), W = V.material;
V.texturas.forEach(function (X) {
var Y = H(X.chave); if (Y == null) return;
if (X.papel === "cor") W.pbrMetallicRoughness.baseColorTexture = { index: Y };
else if (X.papel === "orm") W.pbrMetallicRoughness.metallicRoughnessTexture = { index: Y };
else if (X.papel === "normal") W.normalTexture = { index: Y, scale: X.escala || 1 };
});
Object.keys(W.extensions || {}).forEach(function (X) { J[X] = 1; });
A.materials.push(W);
return (I[U] = { indice: A.materials.length - 1, uv: V.uv });
}
var L = g(u);
(u.grupos || []).forEach(function (U, V) {
if (!U.pos || !U.pos.length || !U.idx || !U.idx.length) return;
var W = K(U.mat), X = W.uv, Y = L[V];
var Z = { POSITION: G(new Float32Array(U.pos), "VEC3", 5126, 34962, true), NORMAL: G(new Float32Array(U.nor), "VEC3", 5126, 34962) };
if (U.uv && U.uv.length) {
var _ = new Float32Array(U.uv.length), $;
for ($ = 0; $ < _.length; $ += 2) {
_[$] = U.uv[$] * X.su + X.ou;
var aa = U.uv[$ + 1] * X.sv + X.ov;
_[$ + 1] = X.inverte ? 1 - aa : aa;
}
Z.TEXCOORD_0 = G(_, "VEC2", 5126, 34962);
}
var ba;
if (U.cor && U.cor.length === U.pos.length) {
ba = i(U.idx, U.cor).map(function (ca, da) {
var ea = JSON.parse(JSON.stringify(A.materials[W.indice])), fa = ea.pbrMetallicRoughness.baseColorFactor || [1, 1, 1, 1];
ea.name += "_tom" + (da + 1); ea.pbrMetallicRoughness.baseColorFactor = [fa[0] * ca.cor[0], fa[1] * ca.cor[1], fa[2] * ca.cor[2], fa[3] == null ? 1 : fa[3]]; A.materials.push(ea);
return { attributes: Z, indices: G(new Uint32Array(ca.idx), "SCALAR", 5125, 34963), material: A.materials.length - 1 };
});
} else ba = [{ attributes: Z, indices: G(new Uint32Array(U.idx), "SCALAR", 5125, 34963), material: W.indice }];
A.meshes.push({ name: Y, primitives: ba });
A.nodes.push({ name: Y, mesh: A.meshes.length - 1 });
A.scenes[0].nodes.push(A.nodes.length - 1);
});
var M = (w && w.luzes) || [];
if (M.length) {
J.KHR_lights_punctual = 1;
A.extensions = { KHR_lights_punctual: { lights: M.map(function (U, V) {
var W = U.tipo === "painel", X = U.largura * U.profundidade * (U.circular ? Math.PI / 4 : 1);
var Y = m(U.dir || [0, -1, 0]), Z = "NBLUZ_" + ("00" + (V + 1)).slice(-3);
var _ = { name: Z, type: U.tipo === "ponto" || U.tipo === "pontual" ? "point" : "spot", color: U.cor,
intensity: Math.round((W ? U.intensidade * X : U.intensidade) * 10) / 10 };
if (_.type === "spot") _.spot = { innerConeAngle: 0, outerConeAngle: Math.min(Math.PI / 2, (W ? 160 : U.angulo) / 2 * Math.PI / 180) };
A.nodes.push({ name: Z, translation: U.pos, rotation: Y, extensions: { KHR_lights_punctual: { light: V } } });
A.scenes[0].nodes.push(A.nodes.length - 1);
return _;
}) } };
}
if (B.length) { A.images = B; A.textures = C; A.samplers = [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }]; }
if (Object.keys(J).length) A.extensionsUsed = Object.keys(J).sort();
A.buffers.push({ byteLength: y });
var N = f(JSON.stringify(A)), O = N.length + (4 - N.length % 4) % 4;
var P = 12 + 8 + O + 8 + y, Q = new Uint8Array(P), R = new DataView(Q.buffer), S = 0, T;
R.setUint32(0, 0x46546C67, true); R.setUint32(4, 2, true); R.setUint32(8, P, true);
R.setUint32(12, O, true); R.setUint32(16, 0x4E4F534A, true);
Q.set(N, 20); for (T = N.length; T < O; T++) Q[20 + T] = 0x20;
S = 20 + O;
R.setUint32(S, y, true); R.setUint32(S + 4, 0x004E4942, true); S += 8;
for (T = 0; T < x.length; T++) { Q.set(x[T], S); S += x[T].byteLength; }
return { bytes: Q, json: A, faltaram: z };
}
function i(u, v) {
var w = Math.floor(u.length / 3), x = {}, y = new Array(w), z, A, B = [];
function C(I) { I = Math.max(0, Math.min(1, I)); return 255 * (I <= 0.0031308 ? 12.92 * I : 1.055 * Math.pow(I, 1 / 2.4) - 0.055); }
for (z = 0; z < w; z++) {
var D = [0, 0, 0]; for (A = 0; A < 9; A++) D[A % 3] += Math.max(0, b(v[u[z * 3 + Math.floor(A / 3)] * 3 + A % 3], 1)) / 3;
var E = [Math.round(C(D[0]) / 12), Math.round(C(D[1]) / 12), Math.round(C(D[2]) / 12)], F = E.join(); y[z] = F;
var G = x[F] || (x[F] = { n: 0, s: [0, 0, 0], q: E, i: -1 }); G.n++; for (A = 0; A < 3; A++) G.s[A] += D[A];
}
Object.keys(x).map(function (I) { return x[I]; }).sort(function (I, J) { return J.n - I.n; }).forEach(function (I) {
var J = -1, K = Infinity;
B.forEach(function (N, O) { var P = Math.sqrt(Math.pow(N.q[0] - I.q[0], 2) + Math.pow(N.q[1] - I.q[1], 2) + Math.pow(N.q[2] - I.q[2], 2)); if (P < K) { K = P; J = O; } });
if (J < 0 || (B.length < 8 && K > 1.9)) { J = B.length; B.push({ q: I.q, n: 0, s: [0, 0, 0], idx: [] }); }
I.i = J; var L = B[J]; L.n += I.n; for (var M = 0; M < 3; M++) L.s[M] += I.s[M];
});
for (z = 0; z < w; z++) { var H = B[x[y[z]].i].idx; H.push(u[z * 3], u[z * 3 + 1], u[z * 3 + 2]); }
return B.map(function (I) { return { cor: [Math.min(1, I.s[0] / I.n), Math.min(1, I.s[1] / I.n), Math.min(1, I.s[2] / I.n)], idx: I.idx }; });
}
function j(u) {
var v = [Infinity, Infinity, Infinity], w = [-Infinity, -Infinity, -Infinity], x, y;
for (x = 0; x < u.length; x += 3) for (y = 0; y < 3; y++) { if (u[x + y] < v[y]) v[y] = u[x + y]; if (u[x + y] > w[y]) w[y] = u[x + y]; }
return { min: v, max: w };
}
function k(u) { return u.map(function (v) { return Math.round(v * 1000) / 1000; }); }
function l(u) {
if (u.tipo === "painel") {
var v = u.rotX == null ? -Math.PI / 2 : u.rotX, w = u.rotY || 0;
var x = Math.sin(v), y = -Math.cos(v);
return k([y * Math.sin(w), x, y * Math.cos(w)]);
}
return k(u.dir || [0, -1, 0]);
}
function m(u) {
var v = Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]) || 1, w = u[0] / v, x = u[1] / v, y = u[2] / v, z = 1 - y;
if (z < 1e-6) return [0, 1, 0, 0];
var A = [x, -w, 0, z], B = Math.sqrt(A[0] * A[0] + A[1] * A[1] + A[3] * A[3]);
return [A[0] / B, A[1] / B, 0, A[3] / B];
}
function n(u, v) {
var w = u || [1, 1, 1], x = Math.max(1, w[0], w[1], w[2]);
return { cor: k([w[0] / x, w[1] / x, w[2] / x]), intensidade: v * x };
}
function o(u, v, w) {
var x = false, y = Infinity, z, A;
for (z = 0, A = u.length - 1; z < u.length; A = z++) {
var B = u[A], C = u[z], D = C.x - B.x, E = C.z - B.z, F = D * D + E * E;
if ((B.z > w) !== (C.z > w) && v < D * (w - B.z) / E + B.x) x = !x;
var G = F ? Math.max(0, Math.min(1, ((v - B.x) * D + (w - B.z) * E) / F)) : 0;
y = Math.min(y, Math.sqrt(Math.pow(B.x + G * D - v, 2) + Math.pow(B.z + G * E - w, 2)));
}
return x ? y : -y;
}
function p(u, v) {
var w = v || [0, 0, 0], x = [];
(u || []).forEach(function (y) {
var z = y && y.calc, A = z && z.contorno;
if (!A || A.length < 3) return;
var B = 0, C = 0, D = 0, E = [Infinity, Infinity], F = [-Infinity, -Infinity], G;
for (G = 0; G < A.length; G++) {
var H = A[G], I = A[(G + 1) % A.length], J = H.x * I.z - I.x * H.z;
B += J; C += (H.x + I.x) * J; D += (H.z + I.z) * J;
E[0] = Math.min(E[0], H.x); F[0] = Math.max(F[0], H.x); E[1] = Math.min(E[1], H.z); F[1] = Math.max(F[1], H.z);
}
if (Math.abs(B) < 1.6) return;
var K = C / (3 * B), L = D / (3 * B);
if (o(A, K, L) < 0.4) {
var M = -Infinity, N = K, O = L, P, Q;
for (P = 1; P < 24; P++) for (Q = 1; Q < 24; Q++) {
var R = E[0] + (F[0] - E[0]) * P / 24, S = E[1] + (F[1] - E[1]) * Q / 24, T = o(A, R, S);
if (T > M + 1e-9) { M = T; N = R; O = S; }
}
K = N; L = O;
}
K -= w[0]; L -= w[2];
var U = (F[0] - E[0]) > (F[1] - E[1]) ? -Math.PI / 2 : 0;
x.push({ nome: String(y.nome || "Ambiente"), x: K, y: b(z.base, 0) - w[1], z: L, yaw: U, area: Math.abs(B) / 2 });
});
x.sort(function (y, z) { return (Math.round(y.y) - Math.round(z.y)) || (z.area - y.area); });
return x;
}
function q(u) {
var v = u.cena, w = g(v), x = [], y = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
v.grupos.forEach(function (K, L) {
if (K.chao || !K.pos || !K.pos.length) return;
var M = j(K.pos), N;
if (M.max[0] - M.min[0] < 120 && M.max[2] - M.min[2] < 120) for (N = 0; N < 3; N++) { y.min[N] = Math.min(y.min[N], M.min[N]); y.max[N] = Math.max(y.max[N], M.max[N]); }
x.push({ nome: w[L].slice(0, 5), min: k(M.min), max: k(M.max), n: K.pos.length });
});
x.sort(function (K, L) { return L.n - K.n; });
x = x.slice(0, 24).map(function (K) { return { nome: K.nome, min: K.min, max: K.max }; });
if (!isFinite(y.min[0])) y = { min: [-5, 0, -5], max: [5, 3, 5] };
var z = isFinite(+u.solo) && u.solo !== null ? +u.solo : y.min[1];
y.min[1] = Math.min(Math.max(y.min[1], z), y.max[1]);
var A = [(y.min[0] + y.max[0]) / 2, y.min[1], (y.min[2] + y.max[2]) / 2];
var B = y.max[0] - y.min[0], C = y.max[2] - y.min[2], D = Math.max(8, Math.sqrt(B * B + C * C) * 0.45), E = y.max[1] - y.min[1];
var F = [];
if (u.camera && u.camera.pos) {
var G = u.camera.quat, H = u.camera.alvo;
if (!H && G) H = [u.camera.pos[0] - 2 * (G[0] * G[2] + G[3] * G[1]) * 10, u.camera.pos[1] - 2 * (G[1] * G[2] - G[3] * G[0]) * 10, u.camera.pos[2] - (1 - 2 * (G[0] * G[0] + G[1] * G[1])) * 10];
if (H) F.push({ nome: "vista_atual", pos: k(u.camera.pos), alvo: k(H), fov: b(u.camera.fov, 50) });
}
[["fachada_1", 0.75, 1], ["fachada_2", -0.75, -1]].forEach(function (K) {
F.push({ nome: K[0], pos: k([A[0] + K[1] * D, y.min[1] + Math.max(1.7, E * 0.55), A[2] + K[2] * D]), alvo: k([A[0], y.min[1] + E * 0.4, A[2]]), fov: 45 });
});
F.push({ nome: "aerea", pos: k([A[0] - D, y.max[1] + D * 0.8, A[2] + D]), alvo: k(A), fov: 45 });
var I = (u.comodos || []).slice(0, 8);
I.forEach(function (K, L) {
var M = [-Math.sin(K.yaw || 0), 0, -Math.cos(K.yaw || 0)];
F.push({ nome: ("0" + (L + 1)).slice(-2) + "_" + c(K.nome), pos: k([K.x, K.y + 1.5, K.z]), alvo: k([K.x + M[0] * 3, K.y + 1.3, K.z + M[2] * 3]), fov: 65, interna: true });
});
var J = I.length ? { pos: k([I[0].x, I[0].y + 1.0, I[0].z]), yaw: I[0].yaw || 0 }
: { pos: k([A[0], y.min[1] + 1.0, y.max[2] + 3]), yaw: 0 };
return {
nome: u.nome || "Projeto", arquivo: u.arquivo || "projeto.glb",
sol: u.sol ? (function (K) { var L = n(u.sol.cor, u.sol.lux); return { direcao: k(K.direcao), lux: Math.round(L.intensidade), cor: L.cor }; })(u.sol) : null,
luzes: (u.luzes || []).filter(function (K) { return K.ligada !== false && K.posicao && K.intensidade > 0; }).map(function (K) {
var L = n(K.cor, K.intensidade);
return { tipo: K.tipo, pos: k(K.posicao), dir: l(K), cor: L.cor, intensidade: Math.round(L.intensidade * 10) / 10,
largura: b(K.largura, 0.3), profundidade: b(K.profundidade, K.largura || 0.3), angulo: b(K.angulo, 90), circular: !!K.circular };
}),
cameras: F, inicio: J, nos: x, casa: { min: k(y.min), max: k(y.max) },
imagem: { largura: b(u.largura, 3840), altura: b(u.altura, 2160) }
};
}
function r(u, v) {
var w = '"__DADOS_NATIVBIM__"';
if (String(u).indexOf(w) < 0) throw new Error("o modelo do roteiro não tem a marca dos dados");
return String(u).split(w).join(JSON.stringify(JSON.stringify(v)).replace(/[\u2028\u2029]/g, " "));
}
function s(u) {
return [
"NativBIM — " + (u || "Projeto") + " na Unreal",
"",
"1. Descompacte esta pasta (o projeto.glb e o montar_na_unreal.py ficam juntos).",
"2. Na Unreal Engine 5, crie um projeto pelo modelo \"First Person\" (é ele que já anda, com colisão).",
"3. Edit > Plugins: ligue \"Python Editor Script Plugin\" e reinicie.",
"4. Tools > Execute Python Script > escolha montar_na_unreal.py.",
"   O roteiro cria o mapa, importa o projeto, acende o sol e as luminárias e grava as imagens em Saved/Screenshots.",
"5. Play (Alt+P) para andar. W A S D e o mouse.",
"",
"Programa para o cliente (Windows):",
"  Project Settings > Maps & Modes > Game Default Map = o mapa NativBIM;",
"  Platforms > Windows > Package Project. Envie a pasta gerada compactada.",
"",
"Vídeo: Window > Cinematics > Movie Render Queue, com as câmeras NativBIM do mapa.",
"",
"No Twinmotion (mais simples, sem o roteiro):",
"  1. Import > escolha o projeto.glb. Vêm a casa, os materiais e as texturas.",
"     Na janela de importação, em luzes (Process), deixe All: as luminárias da casa vêm junto.",
"  2. Ajuste lá só o sol e a hora. Se o vidro vier estranho, aplique um vidro do Twinmotion.",
"  3. Crie as imagens e o vídeo em Media. Para o cliente passear, use Export > Local Presentation.",
"",
"Atenção: o programa gerado leva o projeto inteiro. Envie só a quem pode ver o projeto."
].join("\r\n");
}
var t = {
ascii: c, planoMaterial: d, texturasDe: e, nomesDos: g, montarGLB: h,
direcaoLuz: l, tonsDe: i, comodosDe: p, dadosRoteiro: q, roteiro: r, leiaMe: s
};
a.UnrealExport = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
