/*RA:fe394319c6ea9010a94956eade86e5d5:6360d7ebf8d66df300b54df8d22987b3*/
export const OLHO = 1.6;
export const CORTE = 1.2;
export const ALCANCE = 12;
const a = Math.PI * 2;
const b = (w, x) => { w = +w; return isFinite(w) ? w : (x === undefined ? 0 : x); };
const c = (w) => (Array.isArray(w) ? [b(w[0]), b(w[1])] : [b(w.x), b(w.z != null ? w.z : w.y)]);
export function areaAssinada(w) {
let x = 0;
for (let y = 0, z = w.length; y < z; y++) { const A = w[y], B = w[(y + 1) % z]; x += A[0] * B[1] - B[0] * A[1]; }
return x / 2;
}
export function centroide(w) {
const x = areaAssinada(w);
if (Math.abs(x) < 1e-9) { let A = 0, B = 0; w.forEach((C) => { A += C[0]; B += C[1]; }); return [A / (w.length || 1), B / (w.length || 1)]; }
let y = 0, z = 0;
for (let A = 0, B = w.length; A < B; A++) { const C = w[A], D = w[(A + 1) % B], E = C[0] * D[1] - D[0] * C[1]; y += (C[0] + D[0]) * E; z += (C[1] + D[1]) * E; }
return [y / (6 * x), z / (6 * x)];
}
function d(w, x) {
let y = false;
for (let z = 0, A = x.length - 1; z < x.length; A = z++) {
const B = x[z], C = x[A];
if ((B[1] > w[1]) !== (C[1] > w[1]) && w[0] < (C[0] - B[0]) * (w[1] - B[1]) / (C[1] - B[1]) + B[0]) y = !y;
}
return y;
}
export function pontoDentro(w, x, y) {
if (!x || x.length < 3 || !d(w, x)) return false;
for (const z of y || []) if (z && z.length >= 3 && d(w, z)) return false;
return true;
}
function e(w, x, y) {
const z = y[0] - x[0], A = y[1] - x[1], B = z * z + A * A;
let C = B > 0 ? ((w[0] - x[0]) * z + (w[1] - x[1]) * A) / B : 0; C = Math.max(0, Math.min(1, C));
return Math.hypot(w[0] - (x[0] + C * z), w[1] - (x[1] + C * A));
}
export function distBorda(w, x, y) {
let z = Infinity;
const A = (B) => { for (let C = 0, D = B.length; C < D; C++) z = Math.min(z, e(w, B[C], B[(C + 1) % D])); };
A(x); (y || []).forEach((B) => { if (B && B.length >= 2) A(B); });
return z;
}
export function centroInterno(w, x) {
const y = centroide(w), z = (I) => pontoDentro(I, w, x);
let A = Infinity, B = Infinity, C = -Infinity, D = -Infinity;
w.forEach((I) => { A = Math.min(A, I[0]); C = Math.max(C, I[0]); B = Math.min(B, I[1]); D = Math.max(D, I[1]); });
let E = Math.max(C - A, D - B) / 24 || 0.1, F = null, G = -1;
const H = (I, J) => { const K = [I, J]; if (!z(K)) return; const L = distBorda(K, w, x); if (L > G) { G = L; F = K; } };
for (let I = A + E / 2; I < C; I += E) for (let J = B + E / 2; J < D; J += E) H(I, J);
if (!F) return { p: z(y) ? y : w[0].slice(), folga: 0 };
for (let I = 0; I < 4; I++) { E /= 2; const J = F; for (let K = -2; K <= 2; K++) for (let L = -2; L <= 2; L++) H(J[0] + K * E, J[1] + L * E); }
if (z(y)) { const I = distBorda(y, w, x); if (I >= 0.7 * G) return { p: y, folga: I }; }
return { p: F, folga:G };
}
export function ambienteEm(w, x) {
let y = null;
(x || []).forEach((z) => { if (pontoDentro(w, z.pts, z.furos) && (!y || z.area < y.area)) y = z; });
return y;
}
export function maiorAmbiente(w) { let x = null; (w || []).forEach((y) => { if (!x || y.area > x.area) x = y; }); return x; }
export const anguloDe = (w, x) => Math.atan2(x, w);
export const difAng = (w, x) => { let y = (x - w) % a; if (y > Math.PI) y -= a; if (y < -Math.PI) y += a; return y; };
export const interpAng = (w, x, y) => w + difAng(w, x) * y;
export const suave = (w) => { w = Math.max(0, Math.min(1, w)); return w * w * (3 - 2 * w); };
export function escolherLadoAberto(w, x) {
const y = x || {}, z = w.length, A = y.alcance || ALCANCE, B = y.janela != null ? y.janela : Math.max(1, Math.round(z * 35 / 360));
let C = 0; for (let H = -B; H <= B; H++) C += 1 - Math.abs(H) / (B + 1);
const D = [];
for (let H = 0; H < z; H++) { let I = 0; for (let J = -B; J <= B; J++) I += (1 - Math.abs(J) / (B + 1)) * Math.min(A, w[((H + J) % z + z) % z]); D.push(I / C); }
let E = -1; D.forEach((H) => { if (H > E) E = H; });
let F = -1, G = Infinity;
for (let H = 0; H < z; H++) {
if (D[H] < E * 0.99) continue;
const I = y.preferir != null ? Math.abs(difAng(H * a / z, y.preferir)) : H;
if (I < G) { G = I; F = H; }
}
return { angulo: F * a / z, indice: F, folga: E, pontuacao: D };
}
export function pavimentoDaAltura(w, x, y) {
const z = x - (y == null ? 1.5 : y);
let A = 0;
w.forEach((B, C) => { if (B.y <= z + 0.35) A = C; });
return A;
}
export function vizinho(w, x, y, z) {
if (!x) return maiorAmbiente(w);
let A = null, B = Infinity;
w.forEach((C) => {
if (C === x || C.id === x.id) return;
const D = C.cx - x.cx, E = C.cz - x.cz, F = Math.hypot(D, E); if (F < 1e-6) return;
const G = (D * y + E * z) / F; if (G < 0.34) return;
const H = F * (1 + 2 * (1 - G)); if (H < B) { B = H; A = C; }
});
return A || x;
}
export function rotuloCurto(w) {
let x = String(w == null ? '' : w).replace(/\s*[-–—]\s*[\d.,]+\s*m\s*[²2].*$/i, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
if (x.length > 22) x = x.slice(0, 21).trim() + '…';
return x;
}
export function criarProjecao(w, x, y) {
y = y || 64;
const z = Math.max(1, w.x1 - w.x0), A = Math.max(1, w.z1 - w.z0), B = (x || 1024) / Math.max(z, A);
const C = Math.max(y, Math.ceil(z * B / y) * y), D = Math.max(y, Math.ceil(A * B / y) * y);
const E = (w.x0 + w.x1) / 2, F = (w.z0 + w.z1) / 2, G = E - C / B / 2, H = F - D / B / 2;
return { W:C, H:D, esc:B, minX:G, minZ:H, maxX: G + C / B, maxZ: H + D / B, cx:E, cz:F,
paraPx: (I, J) => [(I - G) * B, (J - H) * B], paraMundo: (I, J) => [G + I / B, H + J / B] };
}
export function grade(w, x, y, z) {
const A = new Uint8Array(x * y), B = z || 90;
for (let C = 0, D = x * y; C < D; C++) { const E = C * 4; A[C] = w[E + 3] > 0 && w[E] < B && w[E + 1] < B && w[E + 2] < B ? 1 : 0; }
return { W:x, H:y, ocupado: A };
}
export function livreAte(w, x, y, z, A) {
const [B, C] = x.paraPx(y[0], y[1]), D = Math.cos(z), E = Math.sin(z), F = (A || ALCANCE) * x.esc;
for (let G = 0; G <= F; G += 0.7) {
const H = Math.floor(B + D * G), I = Math.floor(C + E * G);
if (H < 0 || I < 0 || H >= w.W || I >= w.H) return A || ALCANCE;
if (w.ocupado[I * w.W + H]) return G / x.esc;
}
return A || ALCANCE;
}
export function varrerRaios(w, x, y, z, A) { const B = []; for (let C = 0; C < (z || 72); C++) B.push(livreAte(w, x, y, C * a / (z || 72), A)); return B; }
export function pontoLivre(w, x, y, z) {
const [A, B] = x.paraPx(y[0], y[1]), C = Math.ceil((z || 0.5) * x.esc);
const D = (G, H) => G >= 0 && H >= 0 && G < w.W && H < w.H && !w.ocupado[H * w.W + G];
const E = Math.floor(A), F = Math.floor(B);
if (D(E, F)) return y.slice();
for (let G = 1; G <= C; G++) {
let H = null, I = Infinity;
for (let J = -G; J <= G; J++) for (const [K, L] of [[J, -G], [J, G], [-G, J], [G, J]]) { if (D(E + K, F + L)) { const M = K * K + L * L; if (M < I) { I = M; H = [E + K, F + L]; } } }
if (H) return x.paraMundo(H[0] + 0.5, H[1] + 0.5);
}
return null;
}
export function normalizarAmbiente(w) {
const x = (w.pts || []).map(c), y = (w.furos || []).map((B) => (B || []).map(c));
if (x.length < 3) return null;
let z = Math.abs(areaAssinada(x)); y.forEach((B) => { z -= Math.abs(areaAssinada(B)); });
if (!(z > 0.05)) return null;
const A = centroInterno(x, y);
return { id: String(w.id), nome: String(w.nome || ''), rotulo: rotuloCurto(w.nome || ''), pts:x, furos:y, area:z, cx: A.p[0], cz: A.p[1], folga: A.folga, base: w.base != null ? b(w.base, NaN) : NaN };
}
export function pavimentosDoEditor(w, x) {
const y = (x || []).filter((D) => D && D.id != null).map((D) => ({ id: String(D.id), nome: String(D.nome || D.id), y: b(D.elevacao != null ? D.elevacao : D.y, 0) })).sort((D, E) => D.y - E.y);
const z = (D, E) => { const F = String(E), G = String(D); return G === F || G.split('::').pop() === F.split('::').pop(); };
const A = [];
(w || []).forEach((D) => {
const E = D && D.calc; if (!E || E.estado !== 'delimitado' || !E.contorno || E.contorno.length < 3) return;
const F = normalizarAmbiente({ id: D.id, nome: D.nome || ('Ambiente ' + (D.numero != null ? D.numero : D.id)), pts: E.contorno, furos: E.furos, base: E.base });
if (!F) return;
let G = null; const H = D.nivelId != null ? D.nivelId : D.nivel;
if (H != null) G = y.filter((I) => z(H, I.id))[0] || null;
if (!G && y.length) { G = y[0]; const I = isFinite(F.base) ? F.base : 0; y.forEach((J) => { if (J.y <= I + 0.01) G = J; }); }
A.push({ reg:F, nv:G, topo: b(E.topo, NaN) });
});
const B = {}, C = [];
A.forEach((D) => {
const E = D.nv ? D.nv.id : '_unico';
if (!B[E]) { B[E] = { id: E, nome: D.nv ? D.nv.nome : 'Pavimento', y: D.nv ? D.nv.y : (isFinite(D.reg.base) ? D.reg.base : 0), ambientes: [] }; C.push(B[E]); }
B[E].ambientes.push(D.reg);
});
C.sort((D, E) => D.y - E.y);
C.forEach((D, E) => {
const F = y.filter((G) => G.y > D.y + 0.05)[0];
D.yTopo = F ? F.y : D.y + 3.2;
D.ambientes.forEach((G) => { if (!isFinite(G.base)) G.base = D.y; });
});
return { pavs: C, fonte: 'editor' };
}
export function acrescentarPisos(w, x, y) {
const z = (x || []).filter((D) => D && D.id != null).map((D) => ({ id: String(D.id), nome: String(D.nome || D.id), y: b(D.elevacao != null ? D.elevacao : D.y, 0) })).sort((D, E) => D.y - E.y);
const A = (y || []).reduce((D, E) => Math.max(D, E.area), 0);
const B = (D) => (y || []).some((E) => Math.abs(E.y - D) <= 0.6 && E.area >= A * 0.04);
const C = (D) => w.pavs.some((E) => E.id === D);
z.forEach((D) => { if (!C(D.id) && B(D.y)) w.pavs.push({ id: D.id, nome: D.nome, y: D.y, ambientes: [] }); });
w.pavs.sort((D, E) => D.y - E.y);
w.pavs.forEach((D, E) => {
const F = z.filter((G) => G.y > D.y + 0.05)[0];
D.yTopo = F ? F.y : (w.pavs[E + 1] ? w.pavs[E + 1].y : D.y + 3.2);
});
return w;
}
export function pavimentosDoIfc(w, x, y) {
const z = /funda[cç][aã]o|estrutura do piso|cobertura|telhado|forro|barrilete|caixa d|platibanda/i, A = (F) => F != null && isFinite(+F);
const B = (y || []).reduce((F, G) => Math.max(F, G.area), 0);
const C = (F) => {
let G = null;
if (A(F.elev)) {
(y || []).forEach((H) => { if (Math.abs(H.y - +F.elev) <= 0.5 && (!G || H.area > G.area)) G = H; });
return G ? G.y : +F.elev;
}
if (!A(F.y0)) return null;
(y || []).forEach((H) => { if (H.y >= +F.y0 - 0.1 && H.y <= +F.y0 + 3.5 && H.area >= B * 0.4 && (!G || H.y < G.y)) G = H; });
return G ? G.y : +F.y0;
};
let D = (w || []).map((F, G) => ({ s:F, y: C(F), i:G })).filter((F) => F.y != null)
.map((F) => ({ id: 'ifc' + F.i, nome: String(F.s.nome || ('Pavimento ' + (F.i + 1))), y: F.y, ambientes: [] })).sort((F, G) => F.y - G.y);
const E = (x || []).map((F) => normalizarAmbiente(Object.assign({}, F, { base: F.ymin }))).filter(Boolean);
E.forEach((F) => {
let G = null; D.forEach((H) => { if (H.y <= (isFinite(F.base) ? F.base : 0) + 0.6) G = H; });
if (!G) G = D[0];
if (G) G.ambientes.push(F);
});
D = D.filter((F) => F.ambientes.length || !z.test(F.nome));
D.forEach((F, G) => { F.yTopo = D[G + 1] ? D[G + 1].y : F.y + 3.2; F.ambientes.forEach((H) => { if (!isFinite(H.base)) H.base = F.y; }); });
return { pavs: D, fonte: 'ifc' };
}
export function pisosDaCena(w, x, y) {
const z = {};
w.forEach((G) => {
const H = G.pos, I = G.idx, J = I ? I.length : H.length / 3;
for (let K = 0; K < J; K += 3) {
const L = (I ? I[K] : K) * 3, M = (I ? I[K + 1] : K + 1) * 3, N = (I ? I[K + 2] : K + 2) * 3;
const O = H[M] - H[L], P = H[M + 1] - H[L + 1], Q = H[M + 2] - H[L + 2], R = H[N] - H[L], S = H[N + 1] - H[L + 1], T = H[N + 2] - H[L + 2];
const U = P * T - Q * S, V = Q * R - O * T, W = O * S - P * R, X = Math.hypot(U, V, W);
if (X < 1e-9 || V / X < 0.97) continue;
const Y = (H[L + 1] + H[M + 1] + H[N + 1]) / 3 + (x || 0), Z = Math.round(Y / 0.05);
z[Z] = (z[Z] || 0) + X / 2;
}
});
const A = Object.keys(z).map(Number).sort((G, H) => G - H), B = A.map((G) => ({ y: G * 0.05, area: z[G] }));
const C = [];
B.forEach((G) => { const H = C[C.length - 1]; if (H && G.y - H.fim < 0.3) { H.area += G.area; H.fim = G.y; if (G.area > H.pico) { H.pico = G.area; H.y = G.y; } } else C.push({ y: G.y, area: G.area, pico: G.area, fim: G.y }); });
const D = C.reduce((G, H) => Math.max(G, H.area), 0);
const E = C.filter((G) => G.area >= D * (y || 0.2)).sort((G, H) => H.area - G.area), F = [];
E.forEach((G) => { if (!F.some((H) => Math.abs(H.y - G.y) < 2)) F.push({ y: G.y, area: G.area }); });
return F.sort((G, H) => G.y - H.y);
}
export function pavimentosPorCotas(w) {
const x = w.map((y, z) => ({ id: 'cota' + z, nome: z === 0 ? 'Térreo' : (z + 'º pavimento'), y: y.y, ambientes: [] }));
x.forEach((y, z) => { y.yTopo = x[z + 1] ? x[z + 1].y : y.y + 3.2; });
return { pavs: x, fonte: 'cotas' };
}
export function contornoDeMalha(w, x, y) {
const z = x ? x.length : w.length / 3, A = y || 0.02;
let B = Infinity;
for (let K = 1; K < w.length; K += 3) if (w[K] < B) B = w[K];
const C = {}, D = {};
const E = (K, L) => Math.round(K * 1000) + ',' + Math.round(L * 1000);
for (let K = 0; K < z; K += 3) {
const L = [0, 1, 2].map((T) => (x ? x[K + T] : K + T) * 3);
const M = L.map((T) => w[T + 1]); if (Math.max(M[0], M[1], M[2]) - B > A + 0.3 || Math.min(M[0], M[1], M[2]) - B > A) continue;
const N = w[L[1]] - w[L[0]], O = w[L[1] + 2] - w[L[0] + 2], P = w[L[2]] - w[L[0]], Q = w[L[2] + 2] - w[L[0] + 2];
const R = O * P - N * Q;
if (Math.abs(M[0] - M[1]) > A || Math.abs(M[0] - M[2]) > A || R > 0) continue;
const S = L.map((T) => E(w[T], w[T + 2]));
L.forEach((T, U) => { D[S[U]] = [w[T], w[T + 2]]; });
for (let T = 0; T < 3; T++) {
const U = S[T], V = S[(T + 1) % 3], W = U < V ? U + '|' + V : V + '|' + U;
if (!C[W]) C[W] = { a:U, b:V, c: 0 }; C[W].c++;
}
}
const F = {};
Object.keys(C).forEach((K) => { const L = C[K]; if (L.c !== 1) return; (F[L.a] = F[L.a] || []).push(L.b); (F[L.b] = F[L.b] || []).push(L.a); });
const G = {}, H = [];
Object.keys(F).forEach((K) => {
if (G[K]) return;
const L = [K]; G[K] = 1; let M = K, N = null;
for (let O = 0; O < 100000; O++) {
const P = (F[M] || []).filter((Q) => Q !== N && !G[Q])[0];
if (!P) break;
L.push(P); G[P] = 1; N = M; M = P;
}
if (L.length >= 3) H.push(L.map((O) => D[O]));
});
let I = null, J = 0; H.forEach((K) => { const L = Math.abs(areaAssinada(K)); if (L > J) { J = L; I = K; } });
return I;
}
function f(w) {
let x = 16; while (x < w * 2) x <<= 1;
return { m: x - 1, x: new Int32Array(x), y: new Int32Array(x), z: new Int32Array(x), v: new Int32Array(x).fill(-1), n: 0 };
}
function g(w, x, y, z) {
let A = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & w.m;
for (;;) {
const B = w.v[A];
if (B < 0) { w.x[A] = x; w.y[A] = y; w.z[A] = z; w.v[A] = w.n; return w.n++; }
if (w.x[A] === x && w.y[A] === y && w.z[A] === z) return B;
A = (A + 1) & w.m;
}
}
function h(w) { let x; do { x = w.next(); } while (!x.done); return x.value; }
export function* passosAnalisarSolidos(w, x, y) {
const z = y || Infinity; let A = 0;
const B = Math.floor((x ? x.length : w.length / 3) / 3);
const C = f(B * 3), D = new Int32Array(B * 3);
for (let R = 0; R < B * 3; R++) {
const S = (x ? x[R] : R) * 3;
D[R] = g(C, Math.round(w[S] * 1000), Math.round(w[S + 1] * 1000), Math.round(w[S + 2] * 1000));
if (++A >= z) { A = 0; yield; }
}
const E = new Int32Array(B); for (let R = 0; R < B; R++) E[R] = R;
const F = (R) => { while (E[R] !== R) { E[R] = E[E[R]]; R = E[R]; } return R; };
const G = (R, S) => { R = F(R); S = F(S); if (R !== S) E[R] = S; };
const H = C.n + 1; let I = 16; while (I < B * 6) I <<= 1;
const J = new Float64Array(I).fill(-1), K = new Int32Array(I), L = I - 1;
for (let R = 0; R < B; R++) {
for (let S = 0; S < 3; S++) {
const T = D[R * 3 + S], U = D[R * 3 + (S + 1) % 3]; if (T === U) continue;
const V = T < U ? T : U, W = T < U ? U : T, X = V * H + W;
let Y = (Math.imul(V, 73856093) ^ Math.imul(W, 19349663)) & L;
for (;;) {
if (J[Y] < 0) { J[Y] = X; K[Y] = R; break; }
if (J[Y] === X) { G(R, K[Y]); break; }
Y = (Y + 1) & L;
}
}
if (++A >= z) { A = 0; yield; }
}
const M = new Int32Array(B), N = new Int32Array(B).fill(-1); let O = 0;
for (let R = 0; R < B; R++) { const S = F(R); if (N[S] < 0) N[S] = O++; M[R] = N[S]; if (++A >= z) { A = 0; yield; } }
const P = new Float32Array(O).fill(-Infinity), Q = new Float32Array(O).fill(Infinity);
for (let R = 0; R < B; R++) {
const S = M[R];
for (let T = 0; T < 3; T++) { const U = w[(x ? x[R * 3 + T] : R * 3 + T) * 3 + 1]; if (U > P[S]) P[S] = U; if (U < Q[S]) Q[S] = U; }
if (++A >= z) { A = 0; yield; }
}
return { nTri:B, comp:M, nComp:O, topo:P, base:Q };
}
export function analisarSolidos(w, x) { return h(passosAnalisarSolidos(w, x)); }
export function* passosCortarSolidos(w, x, y, z, A) {
const B = A || Infinity; let C = 0;
const D = z + 1e-5, E = [], F = [], G = [];
const H = (K, L) => {
let M = K * 3, N = L * 3;
if (w[M + 1] > w[N + 1] || (w[M + 1] === w[N + 1] && (w[M] > w[N] || (w[M] === w[N] && w[M + 2] > w[N + 2])))) { const P = M; M = N; N = P; }
const O = (D - w[M + 1]) / (w[N + 1] - w[M + 1]);
return [w[M] + (w[N] - w[M]) * O, w[M + 2] + (w[N + 2] - w[M + 2]) * O];
};
for (let K = 0; K < y.nTri; K++) {
if (++C >= B) { C = 0; yield; }
const L = y.comp[K]; if (!(y.base[L] < D && y.topo[L] > D)) continue;
const M = [x ? x[K * 3] : K * 3, x ? x[K * 3 + 1] : K * 3 + 1, x ? x[K * 3 + 2] : K * 3 + 2], N = [];
for (let O = 0; O < 3; O++) { const P = M[O], Q = M[(O + 1) % 3]; if ((w[P * 3 + 1] - D) * (w[Q * 3 + 1] - D) < 0) N.push(H(P, Q)); }
if (N.length !== 2) continue;
if (Math.abs(N[0][0] - N[1][0]) + Math.abs(N[0][1] - N[1][1]) < 1e-7) continue;
E.push(N); F.push(y.topo[L]); G.push(L);
}
const I = yield* passosEncadear(E, G, B), J = (K) => K.map((L) => ({ pts: L, topo: L.ids.reduce((M, N) => Math.max(M, F[N]), -Infinity) }));
return { lacos: J(I.lacos), abertas: J(I.abertas) };
}
export function cortarSolidos(w, x, y, z) { return h(passosCortarSolidos(w, x, y, z)); }
export function* passosEncadear(w, x, y) {
const z = y || Infinity; let A = 0;
const B = (H) => Math.round(H[0] * 10000) + ',' + Math.round(H[1] * 10000), C = new Map();
for (let H = 0; H < w.length; H++) { const I = w[H]; [B(I[0]), B(I[1])].forEach((J) => { let K = C.get(J); if (!K) C.set(J, (K = [])); K.push(H); }); if (++A >= z) { A = 0; yield; } }
const D = new Uint8Array(w.length), E = [], F = [];
const G = (H, I) => {
const J = C.get(B(H)) || []; let K = -1;
for (const L of J) { if (D[L]) continue; if (!x || I == null || x[L] === x[I]) return L; if (K < 0) K = L; }
return K;
};
for (let H = 0; H < w.length; H++) {
if (D[H]) continue;
D[H] = 1; const I = [w[H][0], w[H][1]], J = [H];
for (let K = 0; K < 1e6; K++) {
if (I.length > 2 && B(I[0]) === B(I[I.length - 1])) break;
const L = G(I[I.length - 1], J[J.length - 1]); if (L < 0) break;
D[L] = 1; J.push(L); const M = w[L]; I.push(B(M[0]) === B(I[I.length - 1]) ? M[1] : M[0]);
}
for (let K = 0; K < 1e6; K++) {
if (B(I[0]) === B(I[I.length - 1])) break;
const L = G(I[0], J[J.length - 1]); if (L < 0) break;
D[L] = 1; J.push(L); const M = w[L]; I.unshift(B(M[0]) === B(I[0]) ? M[1] : M[0]);
}
if (B(I[0]) === B(I[I.length - 1]) && I.length >= 4) { I.pop(); I.ids = J; E.push(I); } else { I.ids = J; F.push(I); }
A += J.length; if (A >= z) { A = 0; yield; }
}
return { lacos:E, abertas:F };
}
export function encadear(w, x) { return h(passosEncadear(w, x)); }
function i(w) { let x = 0; for (let y = 0, z = w.length; y < z; y++) { const A = w[y], B = w[(y + 1) % z]; x += Math.hypot(B[0] - A[0], B[1] - A[1]); } return x; }
export const espessuraDoLaco = (w) => (w.perim > 0 ? 2 * w.area / w.perim : 0);
export function* passosOrganizarLacos(w, x) {
const y = x || Infinity; let z = 0;
const A = w.map((C) => {
const D = areaAssinada(C.pts); let E = Infinity, F = Infinity, G = -Infinity, H = -Infinity;
C.pts.forEach((I) => { if (I[0] < E) E = I[0]; if (I[0] > G) G = I[0]; if (I[1] < F) F = I[1]; if (I[1] > H) H = I[1]; });
return { pts: D < 0 ? C.pts.slice().reverse() : C.pts, area: Math.abs(D), topo: C.topo, x0:E, z0:F, x1:G, z1:H, buraco: false };
}).filter((C) => C.area > 1e-8);
const B = (C, D) => {
if (!(D.area > C.area * 1.0001) || C.x0 < D.x0 - 1e-6 || C.x1 > D.x1 + 1e-6 || C.z0 < D.z0 - 1e-6 || C.z1 > D.z1 + 1e-6) return false;
for (const E of C.pts) if (!(distBorda(E, D.pts) < 0.003 || d(E, D.pts))) return false;
return true;
};
for (const C of A) { let D = 0, E = null; A.forEach((F) => { if (F !== C && B(C, F)) { D++; if (!E || F.area < E.area) E = F; } }); C.buraco = (D % 2) === 1; C.pai = E; if (C.buraco) C.pts = C.pts.slice().reverse(); if (++z >= y) { z = 0; yield; } }
A.forEach((C) => { C.furos = A.filter((D) => D.buraco && D.pai === C).length; C.perim = i(C.pts); });
return A;
}
export function organizarLacos(w) { return h(passosOrganizarLacos(w)); }
export function triangulosAbaixoDoCorte(w, x) {
const y = [];
for (let z = 0; z < w.nTri; z++) if (w.topo[w.comp[z]] <= x) y.push(z);
return Int32Array.from(y);
}
const j = { min: -4, max: 3, passo: 0.01 };
export function paletaDaPlanta(w, x, y) {
const z = Math.round((j.max - j.min) / j.passo) + 1, A = new Uint8Array(z), B = new Uint32Array(z), C = x || {};
const D = (G) => (Math.round(G[0] * 255) | (Math.round(G[1] * 255) << 8) | (Math.round(G[2] * 255) << 16) | (255 << 24)) >>> 0;
const E = (G, H, I) => [G[0] + (H[0] - G[0]) * I, G[1] + (H[1] - G[1]) * I, G[2] + (H[2] - G[2]) * I];
for (let G = 0; G < z; G++) {
const H = j.min + G * j.passo; let I = null;
if (w === 'geral') {
if (H > 0.06) I = E(y.objBaixo, y.objAlto, suave((H - 0.06) / (1.15 - 0.06)));
else if (H < -0.6) { if (C.contexto) I = y.fora; } else if (C.piso) I = y.piso;
} else if (H > -0.6) I = w === 'agua' ? y.agua : (w === 'vidro' ? y.vidro : y.calcada);
if (I) { A[G] = 1; B[G] = D(I); }
}
const F = new Int32Array(z + 1); for (let G = 0; G < z; G++) F[G + 1] = F[G] + A[G];
return { vis:A, cor:B, acum:F, N:z };
}
export function* passosRasterizarTopo(w, x, y, z, A, B, C, D) {
const E = D || Infinity; let F = 0;
C = C || 1; const G = w * C, H = x * C, I = y * C, J = new Float32Array(G * H).fill(-Infinity), K = new Uint32Array(G * H);
for (const N of B) {
const { pos:O, idx:P, tris:Q, pal:R, ox:S, oy:T, oz:U, pisoY:V } = N, W = Q ? Q.length : Math.floor((P ? P.length : O.length / 3) / 3), X = R.N;
for (let Y = 0; Y < W; Y++) {
const Z = Q ? Q[Y] : Y, _ = (P ? P[Z * 3] : Z * 3) * 3, $ = (P ? P[Z * 3 + 1] : Z * 3 + 1) * 3, aa = (P ? P[Z * 3 + 2] : Z * 3 + 2) * 3;
const ba = O[_ + 1] + T - V, ca = O[$ + 1] + T - V, da = O[aa + 1] + T - V;
const ea = Math.min(ba, ca, da), fa = Math.max(ba, ca, da);
const ga = Math.max(0, Math.floor((ea - j.min) / j.passo)), ha = Math.min(X - 1, Math.ceil((fa - j.min) / j.passo));
if (ha < 0 || ga > X - 1 || R.acum[ha + 1] - R.acum[ga] <= 0) continue;
const ia = (O[_] + S - z) * I, ja = (O[_ + 2] + U - A) * I, ka = (O[$] + S - z) * I, la = (O[$ + 2] + U - A) * I, ma = (O[aa] + S - z) * I, na = (O[aa + 2] + U - A) * I;
const oa = (ka - ia) * (na - ja) - (ma - ia) * (la - ja); if (Math.abs(oa) < 1e-9) continue;
const pa = Math.max(0, Math.floor(Math.min(ia, ka, ma))), qa = Math.min(G - 1, Math.ceil(Math.max(ia, ka, ma)));
const ra = Math.max(0, Math.floor(Math.min(ja, la, na))), sa = Math.min(H - 1, Math.ceil(Math.max(ja, la, na))), ta = 1 / oa;
for (let ua = ra; ua <= sa; ua++) {
if ((F += qa - pa + 1) >= E) { F = 0; yield; }
const va = ua + 0.5;
for (let wa = pa; wa <= qa; wa++) {
const xa = wa + 0.5, ya = ((ka - xa) * (na - va) - (ma - xa) * (la - va)) * ta; if (ya < -1e-6) continue;
const za = ((ma - xa) * (ja - va) - (ia - xa) * (na - va)) * ta; if (za < -1e-6) continue;
const Aa = 1 - ya - za; if (Aa < -1e-6) continue;
const Ba = ya * ba + za * ca + Aa * da, Ca = Math.floor((Ba - j.min) / j.passo + 0.5);
if (Ca < 0 || Ca >= X || !R.vis[Ca]) continue;
const Da = ua * G + wa; if (Ba <= J[Da]) continue;
J[Da] = Ba; K[Da] = R.cor[Ca];
}
}
}
}
const L = new Uint8ClampedArray(w * x * 4), M = C * C;
for (let N = 0; N < x; N++) for (let O = 0; O < w; O++) {
if (O === 0 && ((F += w * M) >= E)) { F = 0; yield; }
let P = 0, Q = 0, R = 0, S = 0;
for (let T = 0; T < C; T++) for (let U = 0; U < C; U++) { const V = K[(N * C + T) * G + O * C + U]; if (V) { P += V & 255; Q += (V >>> 8) & 255; R += (V >>> 16) & 255; S++; } }
if (S) { const T = (N * w + O) * 4; L[T] = P / S; L[T + 1] = Q / S; L[T + 2] = R / S; L[T + 3] = 255 * S / M; }
}
return L;
}
export function rasterizarTopo(w, x, y, z, A, B, C) { return h(passosRasterizarTopo(w, x, y, z, A, B, C)); }
export function alturaDoPiso(w, x, y, z, A) {
let B = null;
w.forEach((C) => {
const { pos:D, idx:E, tris:F, ox:G, oy:H, oz:I } = C, J = F ? F.length : Math.floor((E ? E.length : D.length / 3) / 3);
for (let K = 0; K < J; K++) {
const L = F ? F[K] : K, M = (E ? E[L * 3] : L * 3) * 3, N = (E ? E[L * 3 + 1] : L * 3 + 1) * 3, O = (E ? E[L * 3 + 2] : L * 3 + 2) * 3;
const P = D[M] + G, Q = D[M + 2] + I, R = D[N] + G, S = D[N + 2] + I, T = D[O] + G, U = D[O + 2] + I;
if (x < Math.min(P, R, T) || x > Math.max(P, R, T) || y < Math.min(Q, S, U) || y > Math.max(Q, S, U)) continue;
const V = (R - P) * (U - Q) - (T - P) * (S - Q); if (Math.abs(V) < 1e-9) continue;
const W = ((R - x) * (U - y) - (T - x) * (S - y)) / V, X = ((T - x) * (Q - y) - (P - x) * (U - y)) / V, Y = 1 - W - X;
if (W < 0 || X < 0 || Y < 0) continue;
const Z = D[N] - D[M], _ = D[N + 1] - D[M + 1], $ = D[N + 2] - D[M + 2], aa = D[O] - D[M], ba = D[O + 1] - D[M + 1], ca = D[O + 2] - D[M + 2];
const da = _ * ca - $ * ba, ea = $ * aa - Z * ca, fa = Z * ba - _ * aa, ga = Math.hypot(da, ea, fa); if (ga < 1e-12 || Math.abs(ea) / ga < 0.5) continue;
const ha = W * (D[M + 1] + H) + X * (D[N + 1] + H) + Y * (D[O + 1] + H);
if (ha >= z && ha <= A && (B === null || ha > B)) B = ha;
}
});
return B;
}
const k = /^(grama|terra|brita|asfalto|piso_intertravado|agua)$/;
function l(w, x, y) {
const z = [];
w.scene.traverse((A) => { if (A.isMesh && A.geometry && A.geometry.attributes.position && !malhaDoEntorno(A) && !(A.material && A.material.userData && k.test(A.material.userData.id || ''))) z.push({ pos: A.geometry.attributes.position.array, idx: A.geometry.index ? A.geometry.index.array : null }); });
return pisosDaCena(z, x[1], y);
}
export function coletarDados(w, x, y) {
const z = y || [0, 0, 0];
try {
const A = w.BIM && w.BIM.editarEstado && w.BIM.editarEstado(), B = A && A.estado;
if (B && B.ambientes && B.ambientes.length) {
let C = []; try { C = w.Niveis && w.Gestao && w.Gestao._nivLer ? w.Niveis.listar(w.Gestao._nivLer()) : (w.Gestao && w.Gestao._nivLer ? w.Gestao._nivLer() : []); } catch (E) { C = []; }
const D = pavimentosDoEditor(B.ambientes, C);
if (D.pavs.length) {
try {
if (x && x.scene) {
const E = l(x, z, 0.04);
D.diag = { pisos: E.map((F) => [+F.y.toFixed(2), Math.round(F.area)]), niveis: (C || []).map((F) => [String(F.id), F.elevacao]) };
if ((C || []).length > D.pavs.length) acrescentarPisos(D, C, E);
}
} catch (E) { }
return D;
}
}
} catch (A) { }
try {
const A = w.BIM && w.BIM.renderFonte && w.BIM.renderFonte(), B = (w.BIM && (w.BIM.icarPavimentos ? w.BIM.icarPavimentos() : w.BIM.pavimentos)) || [], C = [];
if (A) A.modelos.forEach((F) => {
if (!F.grupo || F.visivel === false) return;
const G = {}; (F.elementos || []).forEach((H) => { G[H.id] = H; });
F.grupo.children.forEach((H) => {
if (!H.isMesh || !H.userData || String(H.userData.tipo || '').toUpperCase() !== 'IFCSPACE' || !H.geometry || !H.geometry.attributes.position) return;
const I = H.geometry, J = I.attributes.position, K = H.matrixWorld.elements, L = new Float64Array(J.count * 3);
for (let Q = 0; Q < J.count; Q++) { const R = J.getX(Q), S = J.getY(Q), T = J.getZ(Q); L[Q * 3] = K[0] * R + K[4] * S + K[8] * T + K[12]; L[Q * 3 + 1] = K[1] * R + K[5] * S + K[9] * T + K[13]; L[Q * 3 + 2] = K[2] * R + K[6] * S + K[10] * T + K[14]; }
const M = I.index ? I.index.array : null, N = contornoDeMalha(L, M);
let O = Infinity; for (let Q = 1; Q < L.length; Q += 3) if (L[Q] < O) O = L[Q];
const P = G[H.userData.expressID] || {};
if (N) C.push({ id: 'sp' + F.mid + ':' + H.userData.expressID, nome: P.nome || P.name || ('Ambiente ' + (C.length + 1)), pts:N, ymin:O });
});
});
let D = []; try { if (x && x.scene) D = l(x, z); } catch (F) { D = []; }
const E = pavimentosDoIfc(B, C, D);
if (E.pavs.length) return E;
} catch (A) { }
try {
const A = l(x, z);
if (A.length) return pavimentosPorCotas(A);
} catch (A) { }
return { pavs: [{ id: 'unico', nome: 'Pavimento', y: 0, yTopo: 3.2, ambientes: [] }], fonte: 'nenhuma' };
}
export const COR = {
fundo: [0.875, 0.898, 0.925],
piso: [0.985, 0.98, 0.965],
fora: [0.84, 0.865, 0.9],
calcada: [0.925, 0.932, 0.945],
objBaixo: [0.80, 0.83, 0.865],
objAlto: [0.60, 0.64, 0.70],
parede: [0.114, 0.141, 0.188],
agua: [0.47, 0.73, 0.93],
vidro: [0.42, 0.70, 0.88], vidroLinha: [0.33, 0.62, 0.85]
};
const m = 6000, n = 8000, o = 60000, p = 2;
const q = 6;
const r = 2;
export const ESPESSURA_PECA = 0.4;
export const ALTURA_PAREDE = 2.3;
const s = (w) => 'rgb(' + Math.round(w[0] * 255) + ',' + Math.round(w[1] * 255) + ',' + Math.round(w[2] * 255) + ')';
export function classeDaMalha(w) {
w = String(w || '');
if (/^(folhagem|flor|tronco|telha_|grama|terra)/.test(w)) return null;
if (/^(brita|asfalto|piso_intertravado)$/.test(w)) return 'exterior';
if (w === 'agua') return 'agua';
if (/^(vidro_|policarbonato)/.test(w)) return 'vidro';
return 'geral';
}
export function malhaDoEntorno(w) { return !!(w && (w.isInstancedMesh || w.isPoints || w.isLine || (w.userData && (w.userData.entorno || w.userData.verso )))); }
const t = '#ff9f1c', u = '#ff3b30';
function v(w, x) { w.style.cssText = x; return w; }
export class MapaPlanta {
constructor(w) {
this.o = w; this.vivo = w.vivo; this.tela = w.tela; this.G = w.global || (typeof window !== 'undefined' ? window : {});
this.origem = w.origem || [0, 0, 0];
this.aberto = w.aberto !== false; this.pav = null; this.sel = null; this.hover = null;
this._cache = {}; this._ev = []; this._vivo = true; this._yaw = 0; this._ult = ''; this._voando = null; this._ajustes = 0;
this.larg = w.largura || 260;
}
async iniciar() {
const w = this.vivo;
this._marca('iniciar'); await this._assentar(); this._marca('assentou');
if (!this._vivo) return this;
const x = this.dados = coletarDados(this.G, w, this.origem);
this.pavs = x.pavs; this.fonte = x.fonte;
await this._cede();
this.lim = await this._rodar(this._passosLimites()); if (!this._vivo) return this;
this.proj = criarProjecao(this.lim, 1024, 64);
await this._cede(); this._montarDom();
await this._cede(); this._ligar();
const y = this._cameraBim();
const z = pavimentoDaAltura(this.pavs, y.y);
this._marca('dom'); await this._mostrar(this.pavs[z]); this._marca('planta');
if (!this._vivo) return this;
this.sel = (ambienteEm([y.x, y.z], this.pav.ambientes) || maiorAmbiente(this.pav.ambientes) || null);
this._pintar(true);
this._tick = this._tick.bind(this);
this._raf = requestAnimationFrame(this._tick);
return this;
}
async _rodar(w, x) {
const y = x || q;
for (;;) {
const z = performance.now(); let A;
do { A = w.next(); if (A.done) return A.value; } while (performance.now() - z < y);
if (!this._vivo) return null;
await this._quadro();
}
}
_quadro() { return new Promise((w) => { let x = false; const y = () => { if (!x) { x = true; w(); } }; requestAnimationFrame(y); setTimeout(y, 80); }); }
_marca(w) { (this._marcas = this._marcas || []).push([w, Date.now(), (this.vivo && this.vivo._quadros) || 0]); }
_cede() { return new Promise((w) => setTimeout(w, 30)); }
_assentar() {
const w = this.vivo, x = w._quadros || 0, y = performance.now();
return new Promise((z) => {
const A = () => { if (!this._vivo || (w._quadros || 0) - x >= 40 || performance.now() - y > 4000) return z(); setTimeout(A, 50); };
A();
});
}
*_passosLimites() {
let w = Infinity, x = Infinity, y = -Infinity, z = -Infinity;
const A = [];
this.pavs.forEach((D) => D.ambientes.forEach((E) => E.pts.forEach((F) => A.push(F))));
if (A.length) {
A.forEach((E) => { w = Math.min(w, E[0]); y = Math.max(y, E[0]); x = Math.min(x, E[1]); z = Math.max(z, E[1]); });
const D = Math.max(1.5, 0.06 * Math.max(y - w, z - x));
return { x0: w - D, z0: x - D, x1: y + D, z1: z + D };
}
const B = this.origem; yield* this._passosPreparar();
for (const D of this.pavs) {
const E = yield* this._passosCortes(D), F = (G) => { const H = G[0] + B[0], I = G[1] + B[2]; w = Math.min(w, H); y = Math.max(y, H); x = Math.min(x, I); z = Math.max(z, I); };
E.parede.concat(E.alto).forEach((G) => G.forEach((H) => H.forEach(F))); E.vidro.forEach((G) => G.forEach(F)); E.abertas.forEach((G) => G.pts.forEach(F));
}
if (!isFinite(w)) {
this.vivo.scene.traverse((D) => {
if (!D.isMesh || !D.geometry || malhaDoEntorno(D)) return;
const E = D.geometry; if (!E.boundingBox) E.computeBoundingBox();
const F = E.boundingBox; if (!F || Math.max(F.max.x - F.min.x, F.max.z - F.min.z) > 70) return;
w = Math.min(w, F.min.x + B[0]); y = Math.max(y, F.max.x + B[0]); x = Math.min(x, F.min.z + B[2]); z = Math.max(z, F.max.z + B[2]);
});
}
if (!isFinite(w)) { const D = this.vivo.caixa; w = D.min.x + B[0]; y = D.max.x + B[0]; x = D.min.z + B[2]; z = D.max.z + B[2]; }
const C = Math.max(1.5, 0.06 * Math.max(y - w, z - x));
return { x0: w - C, z0: x - C, x1: y + C, z1: z + C };
}
_limites() { return h(this._passosLimites()); }
_cameraBim() { const w = this.vivo.camera.position, x = this.origem; return { x: w.x + x[0], y: w.y + x[1], z: w.z + x[2] }; }
_yawAtual() {
const w = this.vivo, x = w.camera.position, y = w.nav.alvo, z = y.x - x.x, A = y.z - x.z;
if (Math.hypot(z, A) > 1e-3) this._yaw = anguloDe(z, A);
return this._yaw;
}
_montarDom() {
const w = Math.min((typeof devicePixelRatio === 'number' ? devicePixelRatio : 1) || 1, 2), x = Math.min(this.larg / this.proj.W, this.larg / this.proj.H);
this.dw = Math.round(this.proj.W * x); this.dh = Math.round(this.proj.H * x); this.dpr = w; this.k = x;
const y = this.raiz = v(document.createElement('div'), 'position:absolute;right:10px;bottom:10px;z-index:6;font:12px system-ui,Segoe UI,sans-serif;color:#eef0f4;user-select:none');
y.setAttribute('data-rv', 'mapa');
const z = this.btAbrir = v(document.createElement('button'), 'display:none;cursor:pointer;background:rgba(10,12,16,.78);color:#eef0f4;border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:6px 10px;font:inherit');
z.type = 'button'; z.textContent = 'Mapa (M)'; z.setAttribute('data-rv', 'mapa-abrir'); z.title = 'Abrir o mapa da planta (tecla M)';
const A = this.painel = v(document.createElement('div'), 'background:rgba(10,12,16,.82);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:6px;box-shadow:0 6px 24px rgba(0,0,0,.45);width:' + (this.dw + 12) + 'px');
const B = v(document.createElement('div'), 'display:flex;align-items:center;gap:6px;margin-bottom:5px');
const C = v(document.createElement('b'), 'font-weight:600;letter-spacing:.2px'); C.textContent = 'Mapa';
const D = this.selPav = v(document.createElement('select'), 'flex:1;min-width:0;background:rgba(10,12,16,.9);color:#eef0f4;border:1px solid rgba(255,255,255,.22);border-radius:6px;padding:2px 4px;font:inherit');
D.setAttribute('data-rv', 'mapa-pav'); D.title = 'Pavimento';
this.pavs.forEach((H) => { const I = document.createElement('option'); I.value = H.id; I.textContent = H.nome; D.appendChild(I); });
if (this.pavs.length < 2) D.style.display = 'none';
const E = this.btFechar = v(document.createElement('button'), 'cursor:pointer;background:transparent;color:#cfd4dc;border:1px solid rgba(255,255,255,.22);border-radius:6px;padding:0 7px;font:inherit;line-height:20px'); E.type = 'button'; E.textContent = '–'; E.title = 'Recolher o mapa (tecla M)'; E.setAttribute('data-rv', 'mapa-recolher');
B.appendChild(C); B.appendChild(D); B.appendChild(E);
const F = this.cv = document.createElement('canvas');
F.width = Math.round(this.dw * w); F.height = Math.round(this.dh * w); F.style.cssText = 'display:block;width:' + this.dw + 'px;height:' + this.dh + 'px;border-radius:6px;cursor:pointer;background:#dbe1e8;touch-action:none';
F.setAttribute('data-rv', 'mapa-canvas');
const G = this.rodape = v(document.createElement('div'), 'margin-top:5px;font-size:11px;color:#cfd4dc;min-height:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis');
A.appendChild(B); A.appendChild(F); A.appendChild(G);
y.appendChild(z); y.appendChild(A);
this.escuro = v(document.createElement('div'), 'position:absolute;inset:0;z-index:3;background:#000;opacity:0;pointer-events:none');
this.tela.appendChild(this.escuro); this.tela.appendChild(y);
this.ctx = F.getContext('2d');
this.fundo = document.createElement('canvas'); this.fundo.width = F.width; this.fundo.height = F.height;
this._aplicarAberto();
}
_aplicarAberto() { this.painel.style.display = this.aberto ? '' : 'none'; this.btAbrir.style.display = this.aberto ? 'none' : ''; }
alternar(w) {
this.aberto = w === undefined ? !this.aberto : !!w; this._aplicarAberto();
if (this.aberto) this._pintar(true);
if (this.o.aoPref) { try { this.o.aoPref({ mapa: this.aberto }); } catch (x) { } }
return this.aberto;
}
_ligar() {
const w = (z, A, B, C) => { z.addEventListener(A, B, C); this._ev.push([z, A, B, C]); };
w(this.btAbrir, 'click', () => this.alternar(true));
w(this.btFechar, 'click', () => this.alternar(false));
w(this.selPav, 'change', () => { const z = this.pavs.filter((A) => A.id === this.selPav.value)[0]; this.selPav.blur(); try { this.vivo.canvas.focus(); } catch (A) { } if (z) this.irPavimento(z.id); });
const x = (z) => { const A = this.cv.getBoundingClientRect(), B = (z.clientX - A.left) / A.width, C = (z.clientY - A.top) / A.height; return this.proj.paraMundo(B * this.proj.W, C * this.proj.H); };
w(this.cv, 'pointerdown', (z) => { z.preventDefault(); z.stopPropagation(); this.irPonto(x(z)); });
w(this.cv, 'pointermove', (z) => { const A = x(z), B = this.pav && ambienteEm(A, this.pav.ambientes); const C = B ? B.id : null; if (C !== this.hover) { this.hover = C; this.cv.title = B ? B.nome : ''; this._pintar(true); } });
w(this.cv, 'pointerleave', () => { if (this.hover) { this.hover = null; this._pintar(true); } });
w(this.painel, 'wheel', (z) => z.stopPropagation(), { passive: true });
const y = (z) => {
if (!this._vivo) return;
const A = (z.target && z.target.tagName) || ''; if (/input|textarea/i.test(A) || (/select/i.test(A) && z.code !== 'KeyM')) return;
if (z.ctrlKey || z.metaKey || z.altKey) return;
const B = () => { z.preventDefault(); z.stopImmediatePropagation(); };
if (z.code === 'KeyM') { B(); this.alternar(); return; }
if (!this.aberto) return;
const C = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[z.code];
if (C) { B(); if (z.type === 'keydown') this.escolher(C[0], C[1]); return; }
if (z.code === 'Enter' || z.code === 'NumpadEnter') { B(); if (z.type === 'keydown' && this.sel) this.irAmbiente(this.sel.id); return; }
if (z.code === 'PageUp' || z.code === 'PageDown') { B(); if (z.type === 'keydown') this.outroPavimento(z.code === 'PageUp' ? 1 : -1); return; }
if (z.code === 'Escape') { B(); if (z.type === 'keydown') this.alternar(false); }
};
w(window, 'keydown', y, true); w(window, 'keyup', (z) => { if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyM'].indexOf(z.code) >= 0 && (this.aberto || z.code === 'KeyM')) z.stopImmediatePropagation(); }, true);
}
escolher(w, x) {
if (!this.pav) return null;
const y = vizinho(this.pav.ambientes, this.sel, w, x);
if (y) { this.sel = y; this._pintar(true); }
return this.sel;
}
outroPavimento(w) {
const x = this.pavs.indexOf(this.pav), y = x + w; if (y < 0 || y >= this.pavs.length) return false;
this.irPavimento(this.pavs[y].id); return true;
}
*_passosPreparar() {
if (this._malhas) return this._malhas;
const w = performance.now(), x = { geral: [], exterior: [], agua: [], vidro: [] }; let y = 0;
this.vivo.scene.traverse((B) => {
if (!B.isMesh || !B.geometry || !B.geometry.attributes.position || malhaDoEntorno(B)) return;
const C = classeDaMalha(B.material && B.material.userData && B.material.userData.id); if (!C) return;
const D = B.geometry.attributes.position;
if (D.isInterleavedBufferAttribute || !D.array) { y++; return; }
B.updateWorldMatrix(true, false); const E = B.matrixWorld.elements;
if (E.some((F, G) => Math.abs(F - (G % 5 === 0 ? 1 : 0)) > 1e-9)) { y++; return; }
x[C].push({ pos: D.array, idx: B.geometry.index ? B.geometry.index.array : null });
});
const z = []; let A = 0;
for (const B of Object.keys(x)) {
const C = x[B]; if (!C.length) continue;
const D = new Float32Array(C.reduce((J, K) => J + K.pos.length, 0)), E = C.reduce((J, K) => J + (K.idx ? K.idx.length : K.pos.length / 3), 0), F = new Uint32Array(E);
let G = 0, H = 0;
C.forEach((J) => { D.set(J.pos, G); const K = J.idx ? J.idx.length : J.pos.length / 3, L = G / 3; for (let M = 0; M < K; M++) F[H + M] = L + (J.idx ? J.idx[M] : M); G += J.pos.length; H += K; });
const I = yield* passosAnalisarSolidos(D, F, m); A += I.nTri; z.push({ cls: B, pos:D, idx:F, an:I, malhas: C.length });
}
this._malhas = z; this.nMalhas = z.reduce((B, C) => B + C.malhas, 0);
this._prep = { ms: Math.round(performance.now() - w), malhas: this.nMalhas, triangulos: A, solidos: z.map((B) => B.cls + ':' + B.an.nComp).join(' '), ignoradas:y };
return z;
}
_prepararMalhas() { return h(this._passosPreparar()); }
*_passosDesenhar(w) {
yield* this._passosPreparar();
const x = this.proj, y = this.origem, z = w.y + CORTE - y[1], A = Math.min.apply(null, this.pavs.map((G) => G.y));
const B = { contexto: w.y > A + 0.5, piso: !w.ambientes.length }, C = performance.now(), D = []; let E = 0;
this._paletas = this._paletas || {};
this._malhas.forEach((G) => {
const H = triangulosAbaixoDoCorte(G.an, z); if (!H.length) return;
const I = G.cls + (B.contexto ? 'c' : '') + (B.piso ? 'p' : ''); E += H.length;
D.push({ pos: G.pos, idx: G.idx, tris:H, pal: this._paletas[I] || (this._paletas[I] = paletaDaPlanta(G.cls, B, COR)), ox: y[0], oy: y[1], oz: y[2], pisoY: w.y });
});
const F = yield* passosRasterizarTopo(x.W, x.H, x.esc, x.minX, x.minZ, D, r, o);
return { rgba:F, tempos: { raster: Math.round(performance.now() - C) }, desenhadas: E };
}
_desenhar(w) { return h(this._passosDesenhar(w)); }
*_passosCortes(w) {
yield* this._passosPreparar();
const x = this.origem, y = w.y + CORTE - x[1], z = { parede: [], alto: [], vidro: [], abertas: [], laços: 0 }, A = performance.now();
for (const B of this._malhas) {
if (B.cls === 'exterior' || B.cls === 'agua') continue;
const C = yield* passosCortarSolidos(B.pos, B.idx, B.an, y, n);
if (B.cls === 'vidro') { C.lacos.concat(C.abertas).forEach((G) => z.vidro.push(G.pts)); continue; }
const D = (G) => (G + x[1] - w.y >= ALTURA_PAREDE ? 'parede' : 'alto'), E = { parede: [], alto: [] };
const F = yield* passosOrganizarLacos(C.lacos, p);
F.forEach((G) => { const H = !G.buraco && !G.furos && espessuraDoLaco(G) >= ESPESSURA_PECA ? 'alto' : D(G.topo); E[G.buraco && G.pai ? D(G.pai.topo) : H].push(G.pts); z.laços++; });
['parede', 'alto'].forEach((G) => { if (E[G].length) z[G].push(E[G]); });
C.abertas.forEach((G) => z.abertas.push({ pts: G.pts, classe: D(G.topo) }));
}
z.ms = Math.round(performance.now() - A); return z;
}
_cortes(w) { return h(this._passosCortes(w)); }
_compor(w, x, y) {
const z = this.proj, A = z.W, B = z.H, C = this.origem, D = document.createElement('canvas'); D.width = A; D.height = B;
const E = D.getContext('2d', { willReadFrequently: true });
const F = (K, L) => z.paraPx(K, L);
const G = (K, L) => { K.forEach((M, N) => { const O = L ? F(M[0] + C[0], M[1] + C[2]) : F(M[0], M[1]); N ? E.lineTo(O[0], O[1]) : E.moveTo(O[0], O[1]); }); E.closePath(); };
E.fillStyle = s(COR.fundo); E.fillRect(0, 0, A, B);
E.fillStyle = s(COR.piso);
w.ambientes.forEach((K) => { E.beginPath(); G(K.pts, false); (K.furos || []).forEach((L) => G(L, false)); E.fill('evenodd'); });
const H = document.createElement('canvas'); H.width = A; H.height = B; H.getContext('2d', { willReadFrequently: true }).putImageData(new ImageData(x, A, B), 0, 0); E.drawImage(H, 0, 0);
const I = (K, L) => { E.fillStyle = E.strokeStyle = s(L); E.lineWidth = 1; E.lineJoin = 'miter'; K.forEach((M) => { E.beginPath(); M.forEach((N) => G(N, true)); E.fill('nonzero'); E.stroke(); }); };
I(y.alto, COR.objAlto); I(y.parede, COR.parede);
const J = (K, L, M) => { E.strokeStyle = s(L); E.lineWidth = M; E.beginPath(); K.forEach((N, O) => { const P = F(N[0] + C[0], N[1] + C[2]); O ? E.lineTo(P[0], P[1]) : E.moveTo(P[0], P[1]); }); E.stroke(); };
y.abertas.forEach((K) => J(K.pts, K.classe === 'parede' ? COR.parede : COR.objAlto, 1.2));
y.vidro.forEach((K) => J(K, COR.vidroLinha, 1.6));
return { base:D, rgba: E.getImageData(0, 0, A, B).data, cortes: { parede: y.parede.length, alto: y.alto.length, vidro: y.vidro.length, abertas: y.abertas.length, lacos: y.laços, ms: y.ms } };
}
async _mostrar(w) {
if (!w) return;
const x = this._tokMostrar = (this._tokMostrar || 0) + 1;
let y = this._cache[w.id];
if (!y) {
this._rodape('Desenhando a planta…');
const A = performance.now();
await this._rodar(this._passosPreparar());
const B = await this._rodar(this._passosDesenhar(w));
const C = await this._rodar(this._passosCortes(w));
if (!this._vivo || x !== this._tokMostrar || !B || !C) return;
await this._quadro(); const D = this.proj, E = this._compor(w, B.rgba, C);
y = this._cache[w.id] = { base: E.base, gr: grade(E.rgba, D.W, D.H), ms: Math.round(performance.now() - A), tempos: B.tempos, cortes: E.cortes, prep: this._prep, desenhadas: B.desenhadas };
}
if (!this._vivo || x !== this._tokMostrar) return;
const z = this._cameraBim();
this.pav = w; this.sel = w.ambientes.indexOf(this.sel) >= 0 ? this.sel : (ambienteEm([z.x, z.z], w.ambientes) || maiorAmbiente(w.ambientes) || null);
this.selPav.value = w.id; this._montarFundo(y);
this._rodape(''); this._pintar(true);
}
_montarFundo(w) {
const x = this.fundo.getContext('2d'), y = this.proj;
x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, this.fundo.width, this.fundo.height);
x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
x.drawImage(w.base, 0, 0, y.W, y.H, 0, 0, this.fundo.width, this.fundo.height);
x.font = '600 ' + Math.round(9.5 * this.dpr) + 'px system-ui,Segoe UI,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
const z = [];
this.pav.ambientes.slice().sort((A, B) => B.area - A.area).forEach((A) => {
const B = A.rotulo || A.nome; if (!B) return;
const [C, D] = y.paraPx(A.cx, A.cz);
const E = C * (this.fundo.width / y.W), F = D * (this.fundo.height / y.H), G = x.measureText(B).width + 4, H = 12 * this.dpr;
if (G > Math.sqrt(A.area) * y.esc * (this.fundo.width / y.W) * 1.5) return;
const I = [E - G / 2, F - H / 2, E + G / 2, F + H / 2];
if (z.some((J) => I[0] < J[2] && I[2] > J[0] && I[1] < J[3] && I[3] > J[1])) return;
z.push(I);
x.lineWidth = 3 * this.dpr; x.strokeStyle = 'rgba(255,255,255,.92)'; x.strokeText(B, E, F);
x.fillStyle = '#1b2230'; x.fillText(B, E, F);
});
}
imagemBase() { const w = this._cache_(); return w ? w.base.toDataURL('image/png') : null; }
_rodape(w) { if (this.rodape) this.rodape.textContent = w || ''; }
_pintar(w) {
if (!this.aberto || !this.pav || !this.ctx) return;
const x = this._cameraBim(), y = this._yawAtual(), z = this.proj;
const A = [x.x.toFixed(2), x.z.toFixed(2), y.toFixed(2), this.pav.id, this.sel && this.sel.id, this.hover].join('|');
if (!w && A === this._ult) return;
this._ult = A;
const B = this.ctx, C = this.cv.width / z.W, D = this.cv.height / z.H;
B.setTransform(1, 0, 0, 1, 0, 0); B.clearRect(0, 0, this.cv.width, this.cv.height); B.drawImage(this.fundo, 0, 0);
const E = (L, M) => {
B.beginPath(); L.pts.forEach((N, O) => { const [P, Q] = z.paraPx(N[0], N[1]); O ? B.lineTo(P * C, Q * D) : B.moveTo(P * C, Q * D); }); B.closePath();
(L.furos || []).forEach((N) => { N.forEach((O, P) => { const [Q, R] = z.paraPx(O[0], O[1]); P ? B.lineTo(Q * C, R * D) : B.moveTo(Q * C, R * D); }); B.closePath(); });
B.fillStyle = M.fill; B.fill('evenodd'); if (M.line) { B.lineWidth = M.w * this.dpr; B.strokeStyle = M.line; B.stroke(); }
};
const F = this.hover && this.pav.ambientes.filter((L) => L.id === this.hover)[0];
if (F && F !== this.sel) E(F, { fill: 'rgba(255,159,28,.16)' });
if (this.sel) E(this.sel, { fill: 'rgba(255,159,28,.24)', line: t, w: 1.6 });
const [G, H] = z.paraPx(x.x, x.z), I = G * C, J = H * D;
if (I > -20 && J > -20 && I < this.cv.width + 20 && J < this.cv.height + 20) {
const L = 2 * Math.atan(Math.tan(this.vivo.camera.fov * Math.PI / 360) * (this.vivo.camera.aspect || 1.6)), M = 26 * this.dpr;
const N = B.createRadialGradient(I, J, 0, I, J, M); N.addColorStop(0, 'rgba(255,59,48,.55)'); N.addColorStop(1, 'rgba(255,59,48,0)');
B.beginPath(); B.moveTo(I, J); B.arc(I, J, M, y - L / 2, y + L / 2); B.closePath(); B.fillStyle = N; B.fill();
B.beginPath(); B.arc(I, J, 4.6 * this.dpr, 0, a); B.fillStyle = u; B.fill(); B.lineWidth = 1.8 * this.dpr; B.strokeStyle = '#fff'; B.stroke();
}
const K = ambienteEm([x.x, x.z], this.pav.ambientes);
this._rodape(this._voando ? 'Indo…' : (K ? 'Você está: ' + (K.rotulo || K.nome) : (this.pav.ambientes.length ? 'Clique para ir · M recolhe' : 'Clique num ponto da planta para ir')));
}
_tick() {
if (!this._vivo) return;
this._raf = requestAnimationFrame(this._tick);
const w = performance.now();
if (!this._voando && !this._mudando && this.pavs.length > 1) {
const y = this._cameraBim(), z = pavimentoDaAltura(this.pavs, y.y), A = this.pavs[z];
if (A !== this.pav && (!this._cooldown || performance.now() > this._cooldown)) {
this._mudando = true; this._cooldown = performance.now() + 500;
this._mostrar(A).then(() => { this._mudando = false; }, () => { this._mudando = false; });
}
}
this._pintar(false);
const x = performance.now() - w; this._custoTick = (this._custoTick || 0) + x; this._nTick = (this._nTick || 0) + 1; if (x > (this._maxTick || 0)) this._maxTick = x;
}
_cache_() { return this.pav && this._cache[this.pav.id]; }
ladoAberto(w, x) {
const y = this._cache_(); if (!y) return x != null ? x : 0;
return escolherLadoAberto(varrerRaios(y.gr, this.proj, w, 72, ALCANCE), { preferir:x }).angulo;
}
_pisoEm(w, x, y) {
try {
const z = this.origem, A = (this._malhas || []).filter((C) => C.cls === 'geral' || C.cls === 'exterior').map((C) => ({ pos: C.pos, idx: C.idx, tris: null, ox: z[0], oy: z[1], oz: z[2] }));
const B = alturaDoPiso(A, w, x, y.y - 0.7, y.y + 0.5); if (B !== null) return B;
} catch (z) { }
return y.y;
}
voar(w) {
const x = this.vivo, y = x.camera, z = x.nav, A = this.origem;
if (this._voando) { this._voando.cancelado = true; }
const B = y.position.clone(), C = this._yawAtual();
const D = { x: w.x - A[0], y: w.y - A[1], z: w.z - A[2] };
const E = Math.hypot(D.x - B.x, D.y - B.y, D.z - B.z), F = E < 1.5 ? 0.3 : 0.5, G = 2.5;
const H = this._voando = { cancelado: false };
const I = performance.now(), J = Math.min(1, E / 4) * 0.9;
return new Promise((K) => {
const L = (M) => {
if (H.cancelado || !this._vivo) { this._escurecer(0); K(false); return; }
const N = Math.max(0, Math.min(1, (M - I) / 1000 / F)), O = suave(N);
const P = interpAng(C, w.yaw, O);
const Q = B.x + (D.x - B.x) * O, R = B.y + (D.y - B.y) * O, S = B.z + (D.z - B.z) * O;
z.olhar({ x: Q, y: R, z: S }, { x: Q + Math.cos(P) * G, y: R, z: S + Math.sin(P) * G });
x.mexeu(); this._escurecer(Math.sin(Math.PI * N) * J);
if (N < 1) requestAnimationFrame(L); else { this._voando = null; this._escurecer(0); this._yaw = w.yaw; this._pintar(true); K(true); }
};
requestAnimationFrame(L);
});
}
_escurecer(w) { if (this.escuro) this.escuro.style.opacity = String(Math.max(0, Math.min(1, w))); }
async irAmbiente(w) {
const x = this.pav && this.pav.ambientes.filter((B) => B.id === String(w))[0]; if (!x) return false;
this.sel = x;
const y = [x.cx, x.cz], z = this.ladoAberto(y, this._yawAtual()), A = (isFinite(x.base) ? x.base : this.pav.y) + OLHO;
this._pintar(true);
return this.voar({ x: y[0], y:A, z: y[1], yaw:z });
}
async irPonto(w) {
if (!this.pav) return false;
const x = ambienteEm(w, this.pav.ambientes);
if (x) return this.irAmbiente(x.id);
const y = this._cache_(), z = y ? pontoLivre(y.gr, this.proj, w, 0.6) : w;
if (!z) { this._rodape('Aí é parede.'); return false; }
this._pintar(true);
return this.voar({ x: z[0], y: this._pisoEm(z[0], z[1], this.pav) + OLHO, z: z[1], yaw: this._yawAtual() });
}
async irPavimento(w) {
const x = this.pavs.filter((G) => G.id === w)[0]; if (!x) return false;
this._mudando = true;
try { await this._mostrar(x); } finally { this._mudando = false; }
const y = maiorAmbiente(x.ambientes);
if (y) return this.irAmbiente(y.id);
const z = this._cache_(); if (!z) return false;
let A = 0, B = 0, C = 0; const D = z.gr;
for (let G = 0; G < D.H; G += 4) for (let H = 0; H < D.W; H += 4) if (D.ocupado[G * D.W + H]) { A += H; B += G; C++; }
const E = C ? this.proj.paraMundo(A / C, B / C) : [this.proj.cx, this.proj.cz], F = pontoLivre(D, this.proj, E, 6) || E;
return this.voar({ x: F[0], y: this._pisoEm(F[0], F[1], x) + OLHO, z: F[1], yaw: this.ladoAberto(F, this._yawAtual()) });
}
irPara(w) {
if (w && w.ambId != null) return this.irAmbiente(w.ambId);
if (w && w.pav != null && w.x == null) return this.irPavimento(w.pav);
if (w && w.x != null) return this.irPonto([w.x, w.z]);
return Promise.resolve(false);
}
estado() {
const w = this._cameraBim(), x = this.pav ? ambienteEm([w.x, w.z], this.pav.ambientes) : null, y = this._cache_();
return { aberto: this.aberto, fonte: this.fonte, pav: this.pav && { id: this.pav.id, nome: this.pav.nome, y: this.pav.y }, pavs: this.pavs.map((z) => ({ id: z.id, nome: z.nome, y: z.y, ambientes: z.ambientes.length })),
camera: { x: +w.x.toFixed(3), y: +w.y.toFixed(3), z: +w.z.toFixed(3), yaw: +this._yawAtual().toFixed(3) },
ambienteAtual: x ? { id: x.id, nome: x.nome } : null, selecionado: this.sel ? { id: this.sel.id, nome: this.sel.nome } : null,
planta: { W: this.proj.W, H: this.proj.H, escala: +this.proj.esc.toFixed(2), malhas: this.nMalhas, ms: y ? y.ms : null, tempos: y ? y.tempos : null, cortes: y ? y.cortes : null, preparo: y ? y.prep : null, desenhadas: y ? y.desenhadas : null },
voando: !!this._voando, diag: this.dados && this.dados.diag || null, marcas: this._marcas || null, custoQuadroMs: this._nTick ? +(this._custoTick / this._nTick).toFixed(3) : null, custoMaxMs: +(this._maxTick || 0).toFixed(3) };
}
ambientes() { return this.pavs.map((w) => ({ pav: w.id, ambientes: w.ambientes.map((x) => ({ id: x.id, nome: x.nome, area: +x.area.toFixed(2), cx: +x.cx.toFixed(3), cz: +x.cz.toFixed(3), base: +x.base.toFixed(3) })) })); }
dentroDoAmbiente(w) {
const x = this._cameraBim(); let y = null;
this.pavs.forEach((z) => z.ambientes.forEach((A) => { if (A.id === String(w)) y = pontoDentro([x.x, x.z], A.pts, A.furos); }));
return y;
}
descartar() {
this._vivo = false;
if (this._raf) cancelAnimationFrame(this._raf);
if (this._voando) this._voando.cancelado = true;
this._ev.forEach(([w, x, y, z]) => { try { w.removeEventListener(x, y, z); } catch (A) { } });
this._ev = [];
[this.raiz, this.escuro].forEach((w) => { try { if (w && w.parentNode) w.parentNode.removeChild(w); } catch (x) { } });
this._cache = {}; this._malhas = null; this._paletas = null;
}
}
export async function abrirMapa(w) {
const x = new MapaPlanta(w);
await x.iniciar();
return x;
}
