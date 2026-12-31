/*RA:2d17d9a1657cf81e39a8f6ccd3af1a78:78464f2961aed28ebea76314dd1090af*/
(function (a) {
"use strict";
function b(t, u) { t = +t; return isFinite(t) ? t : u; }
function c(t) {
var u = String(t == null ? "" : t);
if (u.normalize) u = u.normalize("NFD").replace(/[̀-ͯ]/g, "");
return u.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "peca";
}
function d(t, u) {
var v = t.cor || [0.8, 0.8, 0.8], w = t.textura || null, x = [];
var y = { su: 1, sv: 1, ou: 0, ov: 0, inverte: false };
var z = [b(v[0], 0.8), b(v[1], 0.8), b(v[2], 0.8), 1];
var A = { baseColorFactor: z, metallicFactor: b(t.metalicidade, 0), roughnessFactor: b(t.rugosidade, 0.8) };
var B = { name: String(t.nome || t.id || "material"), pbrMetallicRoughness: A, doubleSided: true };
var C = u == null ? B.name : u + ":" + B.name;
var D = {};
if (w && w.tipo === "cc0" && w.arquivos) {
var E = b(w.escala, 1) || 1;
y = { su: 1 / E, sv: 1 / (E * (b(w.asp, 1) || 1)), ou: 0, ov: 0, inverte: true };
if (w.arquivos.cor) x.push({ papel: "cor", chave: w.arquivos.cor, fonte: { url: w.arquivos.cor } });
if (t.relevo > 0 && w.arquivos.normal) x.push({ papel: "normal", chave: w.arquivos.normal, fonte: { url: w.arquivos.normal }, escala: b(t.relevo, 1) });
if (w.arquivos.rugosidade && !(A.metallicFactor > 0)) x.push({ papel: "orm", chave: w.arquivos.rugosidade, fonte: { url: w.arquivos.rugosidade } });
if (w.tinta) {
var F = w.tinta[0] > 1 || w.tinta[1] > 1 || w.tinta[2] > 1;
if (F && x.length && x[0].papel === "cor") {
x[0].chave += "|tinta:" + w.tinta.join(",");
x[0].fonte.tinta = w.tinta.slice(0, 3);
z[0] = z[1] = z[2] = 1;
} else z[0] = Math.min(1, w.tinta[0]), z[1] = Math.min(1, w.tinta[1]), z[2] = Math.min(1, w.tinta[2]);
}
} else if (w && w.tipo === "imagem" && w.imagem) {
y = { su: b(w.repeat && w.repeat[0], 1), sv: b(w.repeat && w.repeat[1], 1), ou: b(w.offset && w.offset[0], 0), ov: b(w.offset && w.offset[1], 0), inverte: true };
x.push({ papel: "cor", chave: "imagem:" + C, fonte: { imagem: w.imagem } });
} else if (w && w.tipo === "rejunte" && w.mapas) {
var G = w.mapas, H = "rejunte:" + C + ":" + G.largura + "x" + G.altura + ":" + z.slice(0, 3).join(",");
y = { su: 1 / G.repeticao[0], sv: 1 / G.repeticao[1], ou: 0, ov: 0, inverte: false };
z[0] = z[1] = z[2] = 1;
A.roughnessFactor = 1;
x.push({ papel: "cor", chave: H + ":cor", fonte: { pixels: G.cor, w: G.largura, h: G.altura } });
x.push({ papel: "orm", chave: H + ":msk", fonte: { pixels: G.mascara, w: G.largura, h: G.altura, canal: "g" } });
if (t.relevo > 0) x.push({ papel: "normal", chave: H + ":nor", fonte: { pixels: G.normal, w: G.largura, h: G.altura }, escala: b(t.relevo, 1) * 2 });
}
if (t.transmissao > 0) {
D.KHR_materials_transmission = { transmissionFactor: b(t.transmissao, 1) };
D.KHR_materials_ior = { ior: b(t.ior, 1.5) };
}
if (t.clearcoat > 0) D.KHR_materials_clearcoat = { clearcoatFactor: b(t.clearcoat, 0), clearcoatRoughnessFactor: b(t.clearcoatRugosidade, 0) };
if (t.id === "espelho") { z[0] = z[1] = z[2] = 0.9; A.metallicFactor = 1; A.roughnessFactor = 0.02; }
for (var I = 0; I < 3; I++) z[I] = Math.max(0, Math.min(1, z[I]));
A.metallicFactor = Math.max(0, Math.min(1, A.metallicFactor)); A.roughnessFactor = Math.max(0, Math.min(1, A.roughnessFactor));
if (Object.keys(D).length) B.extensions = D;
return { material: B, uv: y, texturas: x };
}
function e(t) {
var u = {}, v = [], w = {};
(t.grupos || []).forEach(function (x) { w[x.mat] = 1; });
Object.keys(w).forEach(function (x) {
var y = t.materiais[+x]; if (!y) return;
d(y, +x).texturas.forEach(function (z) { if (!u[z.chave]) { u[z.chave] = 1; v.push(z); } });
});
return v;
}
function f(t) {
if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(t);
var u = unescape(encodeURIComponent(t)), v = new Uint8Array(u.length), w;
for (w = 0; w < u.length; w++) v[w] = u.charCodeAt(w);
return v;
}
function g(t) {
return (t.grupos || []).map(function (u, v) {
var w = t.materiais[u.mat] || {};
return "NB" + ("00" + v).slice(-3) + "_" + (u.chao ? "chao_automatico" : c(w.nome || w.id));
});
}
function h(t, u, v) {
u = u || {}; v = v || {};
var w = [], x = 0, y = [];
var z = { asset: { version: "2.0", generator: "NativBIM" }, scene: 0, scenes: [{ name: v.nome || "Projeto", nodes: [] }], nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [], buffers: [] };
var A = [], B = [], C = {};
function D(T, U) {
var V = { buffer: 0, byteOffset: x, byteLength: T.byteLength };
if (U) V.target = U;
w.push(T); x += T.byteLength;
var W = (4 - x % 4) % 4; if (W) { w.push(new Uint8Array(W)); x += W; }
z.bufferViews.push(V); return z.bufferViews.length - 1;
}
function E(T) { return new Uint8Array(T.buffer, T.byteOffset, T.byteLength); }
function F(T, U, V, W, X) {
var Y = U === "VEC3" ? 3 : (U === "VEC2" ? 2 : 1);
var Z = { bufferView: D(E(T), W), componentType: V, count: T.length / Y, type: U };
if (X) {
var _ = [Infinity, Infinity, Infinity], $ = [-Infinity, -Infinity, -Infinity], aa, ba;
for (aa = 0; aa < T.length; aa += 3) for (ba = 0; ba < 3; ba++) { var ca = T[aa + ba]; if (ca < _[ba]) _[ba] = ca; if (ca > $[ba]) $[ba] = ca; }
Z.min = _; Z.max = $;
}
z.accessors.push(Z); return z.accessors.length - 1;
}
function G(T) {
if (T in C) return C[T];
var U = u[T];
if (!U || !U.bytes || !U.bytes.length) { y.push(T); C[T] = null; return null; }
A.push({ bufferView: D(U.bytes), mimeType: U.mime || "image/png" });
B.push({ source: A.length - 1, sampler: 0 });
return (C[T] = B.length - 1);
}
var H = {}, I = {};
function J(T) {
if (H[T]) return H[T];
var U = d(t.materiais[T] || {}, +T), V = U.material;
U.texturas.forEach(function (W) {
var X = G(W.chave); if (X == null) return;
if (W.papel === "cor") V.pbrMetallicRoughness.baseColorTexture = { index: X };
else if (W.papel === "orm") V.pbrMetallicRoughness.metallicRoughnessTexture = { index: X };
else if (W.papel === "normal") V.normalTexture = { index: X, scale: W.escala || 1 };
});
Object.keys(V.extensions || {}).forEach(function (W) { I[W] = 1; });
z.materials.push(V);
return (H[T] = { indice: z.materials.length - 1, uv: U.uv });
}
var K = g(t);
(t.grupos || []).forEach(function (T, U) {
if (!T.pos || !T.pos.length || !T.idx || !T.idx.length) return;
var V = J(T.mat), W = V.uv, X = K[U];
var Y = { POSITION: F(new Float32Array(T.pos), "VEC3", 5126, 34962, true), NORMAL: F(new Float32Array(T.nor), "VEC3", 5126, 34962) };
if (T.uv && T.uv.length) {
var Z = new Float32Array(T.uv.length), _;
for (_ = 0; _ < Z.length; _ += 2) {
Z[_] = T.uv[_] * W.su + W.ou;
var $ = T.uv[_ + 1] * W.sv + W.ov;
Z[_ + 1] = W.inverte ? 1 - $ : $;
}
Y.TEXCOORD_0 = F(Z, "VEC2", 5126, 34962);
}
if (T.cor && T.cor.length === T.pos.length) Y.COLOR_0 = F(new Float32Array(T.cor), "VEC3", 5126, 34962);
z.meshes.push({ name: X, primitives: [{ attributes: Y, indices: F(new Uint32Array(T.idx), "SCALAR", 5125, 34963), material: V.indice }] });
z.nodes.push({ name: X, mesh: z.meshes.length - 1 });
z.scenes[0].nodes.push(z.nodes.length - 1);
});
var L = (v && v.luzes) || [];
if (L.length) {
I.KHR_lights_punctual = 1;
z.extensions = { KHR_lights_punctual: { lights: L.map(function (T, U) {
var V = T.tipo === "painel", W = T.largura * T.profundidade * (T.circular ? Math.PI / 4 : 1);
var X = l(T.dir || [0, -1, 0]), Y = "NBLUZ_" + ("00" + (U + 1)).slice(-3);
var Z = { name: Y, type: T.tipo === "ponto" || T.tipo === "pontual" ? "point" : "spot", color: T.cor,
intensity: Math.round((V ? T.intensidade * W : T.intensidade) * 10) / 10 };
if (Z.type === "spot") Z.spot = { innerConeAngle: 0, outerConeAngle: Math.min(Math.PI / 2, (V ? 160 : T.angulo) / 2 * Math.PI / 180) };
z.nodes.push({ name: Y, translation: T.pos, rotation: X, extensions: { KHR_lights_punctual: { light: U } } });
z.scenes[0].nodes.push(z.nodes.length - 1);
return Z;
}) } };
}
if (A.length) { z.images = A; z.textures = B; z.samplers = [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }]; }
if (Object.keys(I).length) z.extensionsUsed = Object.keys(I).sort();
z.buffers.push({ byteLength: x });
var M = f(JSON.stringify(z)), N = M.length + (4 - M.length % 4) % 4;
var O = 12 + 8 + N + 8 + x, P = new Uint8Array(O), Q = new DataView(P.buffer), R = 0, S;
Q.setUint32(0, 0x46546C67, true); Q.setUint32(4, 2, true); Q.setUint32(8, O, true);
Q.setUint32(12, N, true); Q.setUint32(16, 0x4E4F534A, true);
P.set(M, 20); for (S = M.length; S < N; S++) P[20 + S] = 0x20;
R = 20 + N;
Q.setUint32(R, x, true); Q.setUint32(R + 4, 0x004E4942, true); R += 8;
for (S = 0; S < w.length; S++) { P.set(w[S], R); R += w[S].byteLength; }
return { bytes: P, json: z, faltaram: y };
}
function i(t) {
var u = [Infinity, Infinity, Infinity], v = [-Infinity, -Infinity, -Infinity], w, x;
for (w = 0; w < t.length; w += 3) for (x = 0; x < 3; x++) { if (t[w + x] < u[x]) u[x] = t[w + x]; if (t[w + x] > v[x]) v[x] = t[w + x]; }
return { min: u, max: v };
}
function j(t) { return t.map(function (u) { return Math.round(u * 1000) / 1000; }); }
function k(t) {
if (t.tipo === "painel") {
var u = t.rotX == null ? -Math.PI / 2 : t.rotX, v = t.rotY || 0;
var w = Math.sin(u), x = -Math.cos(u);
return j([x * Math.sin(v), w, x * Math.cos(v)]);
}
return j(t.dir || [0, -1, 0]);
}
function l(t) {
var u = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]) || 1, v = t[0] / u, w = t[1] / u, x = t[2] / u, y = 1 - x;
if (y < 1e-6) return [0, 1, 0, 0];
var z = [w, -v, 0, y], A = Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[3] * z[3]);
return [z[0] / A, z[1] / A, 0, z[3] / A];
}
function m(t, u) {
var v = t || [1, 1, 1], w = Math.max(1, v[0], v[1], v[2]);
return { cor: j([v[0] / w, v[1] / w, v[2] / w]), intensidade: u * w };
}
function n(t, u, v) {
var w = false, x = Infinity, y, z;
for (y = 0, z = t.length - 1; y < t.length; z = y++) {
var A = t[z], B = t[y], C = B.x - A.x, D = B.z - A.z, E = C * C + D * D;
if ((A.z > v) !== (B.z > v) && u < C * (v - A.z) / D + A.x) w = !w;
var F = E ? Math.max(0, Math.min(1, ((u - A.x) * C + (v - A.z) * D) / E)) : 0;
x = Math.min(x, Math.sqrt(Math.pow(A.x + F * C - u, 2) + Math.pow(A.z + F * D - v, 2)));
}
return w ? x : -x;
}
function o(t, u) {
var v = u || [0, 0, 0], w = [];
(t || []).forEach(function (x) {
var y = x && x.calc, z = y && y.contorno;
if (!z || z.length < 3) return;
var A = 0, B = 0, C = 0, D = [Infinity, Infinity], E = [-Infinity, -Infinity], F;
for (F = 0; F < z.length; F++) {
var G = z[F], H = z[(F + 1) % z.length], I = G.x * H.z - H.x * G.z;
A += I; B += (G.x + H.x) * I; C += (G.z + H.z) * I;
D[0] = Math.min(D[0], G.x); E[0] = Math.max(E[0], G.x); D[1] = Math.min(D[1], G.z); E[1] = Math.max(E[1], G.z);
}
if (Math.abs(A) < 1.6) return;
var J = B / (3 * A), K = C / (3 * A);
if (n(z, J, K) < 0.4) {
var L = -Infinity, M = J, N = K, O, P;
for (O = 1; O < 24; O++) for (P = 1; P < 24; P++) {
var Q = D[0] + (E[0] - D[0]) * O / 24, R = D[1] + (E[1] - D[1]) * P / 24, S = n(z, Q, R);
if (S > L + 1e-9) { L = S; M = Q; N = R; }
}
J = M; K = N;
}
J -= v[0]; K -= v[2];
var T = (E[0] - D[0]) > (E[1] - D[1]) ? -Math.PI / 2 : 0;
w.push({ nome: String(x.nome || "Ambiente"), x: J, y: b(y.base, 0) - v[1], z: K, yaw: T, area: Math.abs(A) / 2 });
});
w.sort(function (x, y) { return (Math.round(x.y) - Math.round(y.y)) || (y.area - x.area); });
return w;
}
function p(t) {
var u = t.cena, v = g(u), w = [], x = { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] };
u.grupos.forEach(function (J, K) {
if (J.chao || !J.pos || !J.pos.length) return;
var L = i(J.pos), M;
if (L.max[0] - L.min[0] < 120 && L.max[2] - L.min[2] < 120) for (M = 0; M < 3; M++) { x.min[M] = Math.min(x.min[M], L.min[M]); x.max[M] = Math.max(x.max[M], L.max[M]); }
w.push({ nome: v[K].slice(0, 5), min: j(L.min), max: j(L.max), n: J.pos.length });
});
w.sort(function (J, K) { return K.n - J.n; });
w = w.slice(0, 24).map(function (J) { return { nome: J.nome, min: J.min, max: J.max }; });
if (!isFinite(x.min[0])) x = { min: [-5, 0, -5], max: [5, 3, 5] };
var y = isFinite(+t.solo) && t.solo !== null ? +t.solo : x.min[1];
x.min[1] = Math.min(Math.max(x.min[1], y), x.max[1]);
var z = [(x.min[0] + x.max[0]) / 2, x.min[1], (x.min[2] + x.max[2]) / 2];
var A = x.max[0] - x.min[0], B = x.max[2] - x.min[2], C = Math.max(8, Math.sqrt(A * A + B * B) * 0.45), D = x.max[1] - x.min[1];
var E = [];
if (t.camera && t.camera.pos) {
var F = t.camera.quat, G = t.camera.alvo;
if (!G && F) G = [t.camera.pos[0] - 2 * (F[0] * F[2] + F[3] * F[1]) * 10, t.camera.pos[1] - 2 * (F[1] * F[2] - F[3] * F[0]) * 10, t.camera.pos[2] - (1 - 2 * (F[0] * F[0] + F[1] * F[1])) * 10];
if (G) E.push({ nome: "vista_atual", pos: j(t.camera.pos), alvo: j(G), fov: b(t.camera.fov, 50) });
}
[["fachada_1", 0.75, 1], ["fachada_2", -0.75, -1]].forEach(function (J) {
E.push({ nome: J[0], pos: j([z[0] + J[1] * C, x.min[1] + Math.max(1.7, D * 0.55), z[2] + J[2] * C]), alvo: j([z[0], x.min[1] + D * 0.4, z[2]]), fov: 45 });
});
E.push({ nome: "aerea", pos: j([z[0] - C, x.max[1] + C * 0.8, z[2] + C]), alvo: j(z), fov: 45 });
var H = (t.comodos || []).slice(0, 8);
H.forEach(function (J, K) {
var L = [-Math.sin(J.yaw || 0), 0, -Math.cos(J.yaw || 0)];
E.push({ nome: ("0" + (K + 1)).slice(-2) + "_" + c(J.nome), pos: j([J.x, J.y + 1.5, J.z]), alvo: j([J.x + L[0] * 3, J.y + 1.3, J.z + L[2] * 3]), fov: 65, interna: true });
});
var I = H.length ? { pos: j([H[0].x, H[0].y + 1.0, H[0].z]), yaw: H[0].yaw || 0 }
: { pos: j([z[0], x.min[1] + 1.0, x.max[2] + 3]), yaw: 0 };
return {
nome: t.nome || "Projeto", arquivo: t.arquivo || "projeto.glb",
sol: t.sol ? (function (J) { var K = m(t.sol.cor, t.sol.lux); return { direcao: j(J.direcao), lux: Math.round(K.intensidade), cor: K.cor }; })(t.sol) : null,
luzes: (t.luzes || []).filter(function (J) { return J.ligada !== false && J.posicao && J.intensidade > 0; }).map(function (J) {
var K = m(J.cor, J.intensidade);
return { tipo: J.tipo, pos: j(J.posicao), dir: k(J), cor: K.cor, intensidade: Math.round(K.intensidade * 10) / 10,
largura: b(J.largura, 0.3), profundidade: b(J.profundidade, J.largura || 0.3), angulo: b(J.angulo, 90), circular: !!J.circular };
}),
cameras: E, inicio: I, nos: w, casa: { min: j(x.min), max: j(x.max) },
imagem: { largura: b(t.largura, 3840), altura: b(t.altura, 2160) }
};
}
function q(t, u) {
var v = '"__DADOS_NATIVBIM__"';
if (String(t).indexOf(v) < 0) throw new Error("o modelo do roteiro não tem a marca dos dados");
return String(t).split(v).join(JSON.stringify(JSON.stringify(u)).replace(/[\u2028\u2029]/g, " "));
}
function r(t) {
return [
"NativBIM — " + (t || "Projeto") + " na Unreal",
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
var s = {
ascii: c, planoMaterial: d, texturasDe: e, nomesDos: g, montarGLB: h,
direcaoLuz: k, comodosDe: o, dadosRoteiro: p, roteiro: q, leiaMe: r
};
a.UnrealExport = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
