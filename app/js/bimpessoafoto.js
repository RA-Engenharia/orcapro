/*RA:b27c4c4c7c61352f538de68c10f8a0e3:46c5abfa053fdd063cfb72acae8aa6a4*/
(function (a) {
"use strict";
var b = Math.PI / 180, c = 56, d = 1280, e = 960, f = 1.42;
function g(x, y) { return Math.sqrt(x * x + y * y); }
function h(x) { while (x > 180) x -= 360; while (x < -180) x += 360; return x; }
function i(x, y, z) { var A = false; for (var B = 0, C = x.length - 1; B < x.length; C = B++) if ((x[B].z > z) !== (x[C].z > z) && y < (x[C].x - x[B].x) * (z - x[B].z) / (x[C].z - x[B].z) + x[B].x) A = !A; return A; }
function j(x) {
var y = 1e9, z = 1e9, A = -1e9, B = -1e9, C = [], D, E, F, G, H = Math.atan(Math.tan(c / 2 * b) * d / e) / b, I = 72; (x.pts || []).forEach(function (ea) { y = Math.min(y, ea.x); A = Math.max(A, ea.x); z = Math.min(z, ea.z); B = Math.max(B, ea.z); }); if (A < y) return [];
var J = Math.max(0.25, Math.sqrt((A - y) * (B - z)) / 14);
function K(ea, fa, ga) { for (var ha = 0.3; ha < 1; ha += 0.1) { var ia = x.g.i(ea + Math.sin(ga * b) * ha, fa + Math.cos(ga * b) * ha); if (ia < 0 || x.g.obs[ia]) return 1 - ha; } return 0; }
function L(ea, fa, ga, ha) { var ia = Math.sin(ga * b), ja = Math.cos(ga * b), ka, la; for (ka = 0.15; ka < ha; ka += 0.07) { la = x.gc.i(ea + ia * ka, fa + ja * ka); if (la < 0) return ka; if (x.gc.obs[la]) return ka; } return ha; }
for (D = y + 0.15; D < A; D += J) for (E = z + 0.15; E < B; E += J) {
if (x.g.folga(D, E) < 0.24 || !i(x.pts, D, E) || (x.al && !x.al.em(D, E))) continue; var M = [], N = [], O = []; for (F = 0; F < I; F++) { M.push(L(D, E, F * 5, 9)); O.push(K(D, E, F * 5)); var P = 0.3, Q = M[F]; while (P < Q && i(x.pts, D + Math.sin(F * 5 * b) * P, E + Math.cos(F * 5 * b) * P)) P += 0.15; N.push(Math.min(P, Q)); }
for (F = 0; F < I; F += 2) {
var R = 0, S = 0, T = 0, U = 0, V = Math.floor(H / 5), W; for (G = -V; G <= V; G++) { W = (F + G + I) % I; R += Math.min(N[W], 6) / 6 + 0.12 * Math.min(Math.max(0, M[W] - N[W]), 5) / 5; if (M[W] < 0.9) S += 0.9 - M[W]; T += O[W]; U++; } var X = R / U - S / U * 1.6 - T / U * 0.55, Y = 0, Z = x.temas || [];
for (G = 0; G < Z.length; G++) { var _ = Z[G].x - D, $ = Z[G].z - E, aa = g(_, $), ba = Math.abs(h(Math.atan2(_, $) / b - F * 5)); if (aa < 1.1 || aa > 8 || ba > H * 0.85) continue; if (L(D, E, Math.atan2(_, $) / b, aa) < aa - 0.45) continue; Y += (Z[G].p || 1) * (1 - 0.35 * ba / H) * Math.min(1, 3.5 / aa + 0.3); }
X += 0.3 * (1 - Math.exp(-Y / 2)); C.push({ x: D, z: E, g: F * 5, nota: X });
}
}
C.sort(function (ea, fa) { return fa.nota - ea.nota; }); var ca = []; for (G = 0; G < C.length && ca.length < (x.max || 3); G++) { var da = true; for (F = 0; F < ca.length; F++) if (g(C[G].x - ca[F].x, C[G].z - ca[F].z) < 0.9 && Math.abs(h(C[G].g - ca[F].g)) < 50 || Math.abs(h(C[G].g - ca[F].g)) < 25) da = false; if (da && C[G].nota > C[0].nota * 0.55) ca.push(C[G]); }
return ca;
}
function k(x, y, z, A) { return { x: x + Math.sin(z * b) * 0.3, y: (A || 0) + f, z: y + Math.cos(z * b) * 0.3, g: z, p: -3, fov: c }; }
function l(x, y, z) {
var A = 24, B = [], C, D, E, F, G = Math.ceil(A * z / y); for (D = 0; D < G; D++) for (C = 0; C < A; C++) { var H = 0, I = 0, J = Math.floor((C + 1) * y / A), K = Math.floor((D + 1) * z / G), L = Math.floor(D * z / G), M = Math.floor(C * y / A), N = Math.max(1, Math.floor((J - M) / 12)); for (F = L; F < K; F += N) for (E = M; E < J; E += N) { var O = (F * y + E) * 4, P = 0.2126 * x[O] + 0.7152 * x[O + 1] + 0.0722 * x[O + 2]; if (P >= 0 && isFinite(P)) { H += P; I++; } } if (I) B.push(H / I); }
if (!B.length) return null; B.sort(function (T, U) { return T - U; }); var Q = Math.max(B[B.length >> 1], 1e-3), R = 0, S = 0; B.forEach(function (T) { var U = T > Q * 3 ? 0.12 : 1; R += U * Math.log(Math.max(T, Q * 0.02)); S += U; }); return Math.log(Math.exp(R / S) * 100 / 12.5) / Math.LN2;
}
function m(x, y, z) {
var A = y * z, B = new Float32Array(A), C, D, E, F, G, H, I, J, K = [-y - 1, -y, -y + 1, -1, 1, y - 1, y, y + 1], L = 0, M = new Float32Array(8), N = new Int32Array(8); for (F = 0; F < 2; F++) {
for (C = 0; C < A; C++) { B[C] = 0.2126 * x[C * 4] + 0.7152 * x[C * 4 + 1] + 0.0722 * x[C * 4 + 2]; if (!(B[C] >= 0) || !isFinite(B[C])) B[C] = 1e9; }
for (E = 1; E < z - 1; E++) for (D = 1; D < y - 1; D++) { C = E * y + D; G = 0; var O = 0; for (H = 0; H < 8; H++) { if (B[C + K[H]] * 2.2 > B[C]) G++; if (B[C + K[H]] < B[C] * 3 + 0.01) O++; } if (G > 2 && O > 1) continue; for (H = 0; H < 8; H++) { J = C + K[H]; I = H - 1; while (I >= 0 && M[I] > B[J]) { M[I + 1] = M[I]; N[I + 1] = N[I]; I--; } M[I + 1] = B[J]; N[I + 1] = J; } J = N[4]; if (M[4] >= 1e9 || (G > 2 ? B[C] > M[3] * 0.2 : B[C] < M[4] * 2.5)) continue; x[C * 4] = x[J * 4]; x[C * 4 + 1] = x[J * 4 + 1]; x[C * 4 + 2] = x[J * 4 + 2]; L++; }
} return L;
}
function n(x, y, z) {
var A = y * z, B = new Float32Array(A), C = new Float32Array(x), D = [-y - 1, -y, -y + 1, -1, 0, 1, y - 1, y, y + 1], E, F, G, H, I, J = 0, K = [], L = []; for (E = 0; E < A; E++) B[E] = 0.2126 * x[E * 4] + 0.7152 * x[E * 4 + 1] + 0.0722 * x[E * 4 + 2];
for (H = 1; H < z - 1; H++) for (G = 1; G < y - 1; G++) { E = H * y + G; var M = 1e9, N = -1; for (F = 0; F < 9; F++) if (F !== 4) { var O = B[E + D[F]]; if (O < M) M = O; if (O > N) N = O; } if (B[E] >= M * 0.88 && B[E] <= N * 1.12) continue;
for (F = 0; F < 9; F++) { I = F - 1; while (I >= 0 && K[I] > B[E + D[F]]) { K[I + 1] = K[I]; L[I + 1] = L[I]; I--; } K[I + 1] = B[E + D[F]]; L[I + 1] = E + D[F]; } for (F = 0; F < 3; F++) x[E * 4 + F] = C[L[4] * 4 + F]; J++; } return J;
}
function o(x, y, z, A) {
var B = y * z, C = new Float32Array(B), D, E = new Float32Array(B), F = Math.max(2, Math.round(y / 18)), G = 0.16, H = new Float32Array(B), I = new Float32Array(B), J = [], K, L; for (D = 0; D < B; D++) { L = 0.2126 * x[D * 4] + 0.7152 * x[D * 4 + 1] + 0.0722 * x[D * 4 + 2]; C[D] = Math.log(L > 0.5 && isFinite(L) ? L : 0.5); E[D] = C[D] * C[D]; }
function M(P) { var Q = new Float32Array(B), R = new Float32Array(B), S, T, U, V; for (T = 0; T < z; T++) { U = 0; V = 0; for (S = 0; S < Math.min(F, y); S++) { U += P[T * y + S]; V++; } for (S = 0; S < y; S++) { if (S + F < y) { U += P[T * y + S + F]; V++; } if (S - F - 1 >= 0) { U -= P[T * y + S - F - 1]; V--; } Q[T * y + S] = U / V; } } for (S = 0; S < y; S++) { U = 0; V = 0; for (T = 0; T < Math.min(F, z); T++) { U += Q[T * y + S]; V++; } for (T = 0; T < z; T++) { if (T + F < z) { U += Q[(T + F) * y + S]; V++; } if (T - F - 1 >= 0) { U -= Q[(T - F - 1) * y + S]; V--; } R[T * y + S] = U / V; } } return R; }
var N = M(C), O = M(E); for (D = 0; D < B; D++) { L = Math.max(0, O[D] - N[D] * N[D]); H[D] = L / (L + G); I[D] = N[D] * (1 - H[D]); } H = M(H); I = M(I); for (D = 0; D < B; D += 37) J.push(H[D] * C[D] + I[D]); J.sort(function (P, Q) { return P - Q; }); K = J[J.length >> 1];
for (D = 0; D < B; D++) { L = Math.exp((H[D] * C[D] + I[D] - K) * (A - 1)); x[D * 4] *= L; x[D * 4 + 1] *= L; x[D * 4 + 2] *= L; } return x;
}
function p(x, y, z) {
var A = [0, 0, 0], B = 0, C, D = y * z * 4, E = Math.max(1, Math.floor(y * z / 60000)) * 4; for (C = 0; C < D; C += E) { var F = x[C], G = x[C + 1], H = x[C + 2], I = F + G + H, J = Math.max(F, G, H), K = Math.min(F, G, H); if (!(I > 0) || J > K * 1.7) continue; A[0] += F / I; A[1] += G / I; A[2] += H / I; B++; }
if (B < 200) return x; var L = (A[0] + A[1] + A[2]) / 3, M = A.map(function (O) { return Math.pow(L / O, 0.65); }), N = 0.2126 * M[0] + 0.7152 * M[1] + 0.0722 * M[2]; for (C = 0; C < D; C += 4) { x[C] *= M[0] / N; x[C + 1] *= M[1] / N; x[C + 2] *= M[2] / N; } return x;
}
var q = ".bpes-cel{position:absolute;right:16px;bottom:16px;width:min(330px,calc(100% - 32px));z-index:32;padding:10px;border-radius:22px;background:#15181c;color:#f2f4f6;font:13px/1.35 var(--bpes-fonte,system-ui,sans-serif);box-shadow:0 12px 40px #0006;box-sizing:border-box}.bpes-cel *{box-sizing:border-box}.bpes-cel[hidden]{display:none}.bpes-tl{position:relative;aspect-ratio:4/3;border-radius:12px;overflow:hidden;background:#000}.bpes-tl canvas,.bpes-tl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bpes-tl .x{opacity:0}.bpes-st{min-height:18px;margin:8px 4px 6px;font-variant-numeric:tabular-nums}.bpes-fl{display:flex;gap:6px;overflow-x:auto;padding:3px}.bpes-fl button{flex:0 0 56px;height:42px;padding:0;border:0;border-radius:7px;overflow:hidden;background:#333;cursor:pointer}.bpes-fl img{width:100%;height:100%;object-fit:cover;display:block}.bpes-fl button[aria-pressed=true]{outline:2px solid #fff;outline-offset:1px}.bpes-bt{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.bpes-bt button,.bpes-gr button{font:inherit;font-weight:600;min-height:36px;flex:1;border:1px solid #ffffff40;border-radius:10px;background:transparent;color:inherit;cursor:pointer}.bpes-bt button:hover,.bpes-gr button:hover{background:#ffffff1c}.bpes-bt button:disabled{opacity:.45;cursor:default}.bpes-cel button:focus-visible,.bpes-gr button:focus-visible{outline:3px solid #8fd3c4;outline-offset:2px}.bpes-gr{position:absolute;inset:0;z-index:40;background:#0b0d0ff5;display:flex;flex-direction:column;color:#f2f4f6;font:14px/1.4 var(--bpes-fonte,system-ui,sans-serif)}.bpes-gr[hidden]{display:none}.bpes-gr img{flex:1;min-height:0;width:100%;object-fit:contain}.bpes-gr div{display:flex;gap:8px;align-items:center;padding:12px 16px}.bpes-gr span{flex:1}.bpes-gr button{flex:0 0 auto;padding:0 16px}@media (max-width:720px){.bpes-cel{right:8px;bottom:auto;top:8px;width:min(230px,60%)}}";
function r(x, y, z) { var A = document.createElement(x); if (y) A.className = y; if (z !== undefined) A.textContent = z; return A; }
function s(x, y) { var z = r("button", "", x); z.type = "button"; z.addEventListener("click", y); return z; }
function t(x) {
var y = this; this.amb = x; this.fotos = []; this.fila = []; this.atual = null; this.rend = null; this.morto = false; if (!document.getElementById("bpes-cel-css")) { var z = r("style"); z.id = "bpes-cel-css"; z.textContent = q; document.head.appendChild(z); }
var A = this.cx = r("section", "bpes-cel"); A.hidden = true; A.setAttribute("aria-label", "Fotos do celular"); this.tl = r("div", "bpes-tl"); this.im = r("img"); this.im.alt = ""; this.tl.appendChild(this.im); A.appendChild(this.tl); this.st = r("div", "bpes-st"); this.st.setAttribute("role", "status"); A.appendChild(this.st); this.fl = r("div", "bpes-fl"); A.appendChild(this.fl);
var B = r("div", "bpes-bt"); this.bR = s("Renderizar", function () { y.pede(y.atual); }); this.bR.hidden = true; B.appendChild(this.bR); this.bA = s("Ampliar", function () { y.amplia(); }); this.bS = s("Salvar", function () { y.salva(y.atual); }); B.appendChild(this.bA); B.appendChild(this.bS); B.appendChild(s("Guardar celular", function () { y.fecha(); })); A.appendChild(B);
var C = this.gr = r("div", "bpes-gr"); C.hidden = true; C.setAttribute("role", "dialog"); C.setAttribute("aria-label", "Foto ampliada"); this.gi = r("img"); C.appendChild(this.gi); var D = r("div"); this.gt = r("span"); D.appendChild(this.gt); D.appendChild(s("Anterior", function () { y.passa(-1); })); D.appendChild(s("Próxima", function () { y.passa(1); })); D.appendChild(s("Salvar", function () { y.salva(y.atual); })); this.bF = s("Fechar", function () { y.gr.hidden = true; y.bA.focus(); }); D.appendChild(this.bF); C.appendChild(D);
C.addEventListener("keydown", function (E) { if (E.key === "Escape") y.bF.click(); else if (E.key === "ArrowLeft") y.passa(-1); else if (E.key === "ArrowRight") y.passa(1); else return; E.stopPropagation(); }); x.caixa.appendChild(A); x.caixa.appendChild(C);
}
t.prototype.tira = function (x, y) {
var z = this.amb.foto.rapida(x, d, e), A = { nome: y, cam: x, url: z.toDataURL("image/jpeg", 0.9), pronta: false, n: this.fotos.length + 1, pct: 0, quadro: z }, B = this; this.fotos.push(A); if (!this.rend && !this.fila.length) this.fila.push(A); this.cx.hidden = false; var C = s("", function () { B.ve(A); }); C.setAttribute("aria-label", "Foto " + A.n + ", " + y); A.mi = r("img"); A.mi.alt = ""; A.mi.src = A.url; C.appendChild(A.mi); A.b = C; this.fl.appendChild(C); this.ve(A); this._proxima(); return A;
};
t.prototype.pede = function (x) { if (!x || !this._falta(x)) return; x.erro = null; this.fila.push(x); this._texto(); this._proxima(); };
t.prototype._falta = function (x) { return !!this.amb.foto.render && !x.pronta && this.rend !== x && this.fila.indexOf(x) < 0; };
t.prototype.ve = function (x) { this.atual = x; this.fotos.forEach(function (z) { z.b.setAttribute("aria-pressed", z === x ? "true" : "false"); }); this.im.src = x.url; this.im.alt = "Foto: " + x.nome; if (x.cv) x.cv.className = ""; var y = this; this.fotos.forEach(function (z) { if (z !== x && z.cv) z.cv.className = "x"; }); if (!this.gr.hidden) { this.gi.src = x.url; this.gi.alt = this.im.alt; } this._texto(); void y; };
t.prototype._texto = function () {
var x = this.atual; if (!x) return; var y = x.nome + ": ", z = this._falta(x); this.bR.hidden = !z; if (x.pronta) y += "foto renderizada"; else if (x.erro) y += x.erro; else if (z) y += "imagem do 3D; toque em Renderizar para a foto realista"; else if (x.cv) y += x.pct > 0 ? "renderizando, " + x.pct + "%" : this.amb.foto.aviso || "preparando o render…"; else y += "na fila do render"; if (this.st.textContent !== y) this.st.textContent = y; if (!this.gr.hidden) this.gt.textContent = y;
};
t.prototype._proxima = function () {
var x = this, y; if (this.rend || this.morto || !(y = this.fila.shift())) return; if (!this.amb.foto.render) { y.erro = this.amb.foto.semRender || "imagem do 3D"; this._texto(); return this._proxima(); } var z = y.cv = r("canvas"); z.className = "x"; this.tl.appendChild(z); this.rend = y; this._texto();
function A(B) { if (x.rend !== y) return; x.rend = null; if (!B) { y.pronta = true; y.mi.src = y.url; } else y.erro = B; if (y.cv && y.cv.parentNode) y.cv.parentNode.removeChild(y.cv); y.cv = null; if (x.atual === y) x.ve(y); else x._texto(); x._proxima(); }
this.amb.foto.render(y.cam, z, d, e, function (B) {
if (x.morto || x.rend !== y) return; if (B.canvas && B.canvas !== y.cv) { x.tl.replaceChild(B.canvas, y.cv); y.cv = B.canvas; } y.pct = Math.min(99, Math.round(100 * B.amostras / B.alvo)); if (B.amostras >= 3) y.cv.className = x.atual === y ? "" : "x"; if (B.parou) { A("o render parou antes do fim; esta é a imagem do 3D"); return; } if (B.pronto) { y.url = B.imagem(); A(null); } else x._texto();
}).then(function (B) { x.h = B; }, function (B) { A(B && B.message ? B.message : "não consegui renderizar; esta é a imagem do 3D"); });
};
t.prototype.amplia = function () { if (!this.atual) return; this.gr.hidden = false; this.ve(this.atual); this.bF.focus(); };
t.prototype.passa = function (x) { var y = this.fotos.indexOf(this.atual) + x; if (this.fotos[y]) this.ve(this.fotos[y]); };
t.prototype.salva = function (x) { if (!x) return; if (this.amb.foto.salva) return this.amb.foto.salva(x); var y = r("a"); y.href = x.url; y.download = u(x); document.body.appendChild(y); y.click(); document.body.removeChild(y); };
function u(x) { return "foto-" + String(x.nome).toLowerCase().replace(/[áàâã]/g, "a").replace(/[éê]/g, "e").replace(/í/g, "i").replace(/[óôõ]/g, "o").replace(/ú/g, "u").replace(/ç/g, "c").replace(/[^a-z0-9]+/g, "-") + "-" + x.n + (/^data:image\/png/.test(x.url) ? ".png" : ".jpg"); }
t.prototype.fecha = function () { this.cx.hidden = true; };
t.prototype.solta = function () { this.morto = true; if (this.h && this.h.para) this.h.para(); [this.cx, this.gr].forEach(function (x) { if (x.parentNode) x.parentNode.removeChild(x); }); };
function v(x) {
var y = new x.Group(), z = new x.Mesh(new x.BoxGeometry(0.152, 0.074, 0.008), new x.MeshStandardMaterial({ color: "#1b1d20", roughness: 0.35, metalness: 0.5 })), A = new x.MeshBasicMaterial({ color: "#0c0e10" }), B = new x.Mesh(new x.PlaneGeometry(0.144, 0.066), A), C = new x.Mesh(new x.CylinderGeometry(0.006, 0.006, 0.002, 16), new x.MeshStandardMaterial({ color: "#050607", roughness: 0.1 }));
B.position.z = -0.0043; B.rotation.y = Math.PI; C.rotation.x = Math.PI / 2; C.position.set(0.06, 0.022, 0.0048); y.add(z); y.add(B); y.add(C); y.visible = false; y.name = "pessoa-celular"; y.traverse(function (D) { D.raycast = function () {}; D.castShadow = true; });
return { grupo: y, tela: function (D) { if (A.map) A.map.dispose(); if (!D) { A.map = null; A.color.set("#0c0e10"); } else { A.map = new x.CanvasTexture(D); A.map.encoding = x.sRGBEncoding; A.color.set("#ffffff"); } A.needsUpdate = true; }, solta: function () { y.traverse(function (D) { if (D.geometry) { D.geometry.dispose(); D.material.dispose(); } }); if (A.map) A.map.dispose(); if (y.parent) y.parent.remove(y); } };
}
var w = { exposicao: l, limpa: m, arremata: n, neutraliza: p, equilibra: o, angulos: j, camera: k, Celular: t, aparelho: v, nomeArq: u, FOV: c, LARG: d, ALT: e }; a.BimPessoaFoto = w; if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
