/*RA:873c78cbc82c78adce265d13452c1ac2:5ee0dd4cb53b8557f6826cbd954be603*/
(function (a) {
"use strict";
var b = 0.75;
var c = 595.276, d = 841.89;
var e = { 8364: 128, 8218: 130, 402: 131, 8222: 132, 8230: 133, 8224: 134, 8225: 135, 710: 136, 8240: 137, 352: 138, 8249: 139,
338: 140, 381: 142, 8216: 145, 8217: 146, 8220: 147, 8221: 148, 8226: 149, 8211: 150, 8212: 151, 732: 152, 8482: 153, 353: 154,
8250: 155, 339: 156, 382: 158, 376: 159 };
var f = { 8722: "-", 8208: "-", 8209: "-", 8210: "-", 8213: "-", 8805: ">=", 8804: "<=", 8594: "->", 8592: "<-", 9888: "!",
10003: "v", 10004: "v", 10005: "x", 10006: "x", 10007: "x", 8470: "No", 13217: "m2", 8201: " ", 8194: " ", 8195: " ", 8239: " ",
8202: " ", 8203: "", 65279: "", 8206: "", 8207: "", 8729: "*", 9679: "*", 9642: "-", 8321: "1", 8322: "2", 8323: "3",
8709: "Ø", 966: "Ø", 981: "Ø", 8539: "1/8", 8540: "3/8", 8541: "5/8", 8542: "7/8", 8532: "1/3", 8533: "1/5", 8776: "~", 956: "µ", 916: "Delta", 937: "Ohm", 8486: "Ohm", 8800: "<>", 177: "±", 8734: "inf" };
function g(D) {
D = String(D == null ? "" : D);
if (D.normalize) { try { D = D.normalize("NFC"); } catch (H) {} }
var E = "", F, G;
for (F = 0; F < D.length; F++) {
G = D.charCodeAt(F);
if (G >= 0xD800 && G <= 0xDBFF) { F++; E += "?"; continue; }
if (G === 173) continue;
if (G < 32 || G === 127) E += " ";
else if (G < 127 || (G >= 160 && G <= 255)) E += String.fromCharCode(G);
else if (e[G]) E += String.fromCharCode(e[G]);
else if (f[G] !== undefined) E += f[G];
else E += "?";
}
return E;
}
function h(D) {
var E = "(", F, G;
for (F = 0; F < D.length; F++) {
G = D.charCodeAt(F);
if (G === 92 || G === 40 || G === 41) E += "\\" + D.charAt(F);
else if (G < 32 || G > 126) E += "\\" + ("00" + G.toString(8)).slice(-3);
else E += D.charAt(F);
}
return E + ")";
}
function i(D) {
D = String(D == null ? "" : D);
if (/^[\x20-\x7e]*$/.test(D)) return h(D);
var E = "FEFF", F;
for (F = 0; F < D.length; F++) E += ("0000" + D.charCodeAt(F).toString(16)).slice(-4).toUpperCase();
return "<" + E + ">";
}
function j(D) { var E = Math.round(D * 100) / 100; return String(E === 0 ? 0 : E); }
function k(D) {
var E = new Uint8Array(D.length), F;
for (F = 0; F < D.length; F++) E[F] = D.charCodeAt(F) & 255;
return E;
}
async function l(D) {
if (typeof CompressionStream === "undefined" || typeof Response === "undefined") return null;
try {
var E = new CompressionStream("deflate"), F = E.writable.getWriter();
F.write(D); F.close();
return new Uint8Array(await new Response(E.readable).arrayBuffer());
} catch (G) { return null; }
}
function m(D) {
var E = /^data:([^;,]+)(;base64)?,(.*)$/.exec(String(D));
if (!E) return null;
var F;
try { F = E[2] ? atob(E[3]) : decodeURIComponent(E[3]); } catch (G) { return null; }
return { tipo: E[1].toLowerCase(), bytes: k(F) };
}
function n(D) {
if (D.length < 4 || D[0] !== 0xFF || D[1] !== 0xD8) return null;
var E = 2;
while (E + 9 < D.length) {
if (D[E] !== 0xFF) { E++; continue; }
var F = D[E + 1];
if (F === 0xFF) { E++; continue; }
if (F === 0xD8 || (F >= 0xD0 && F <= 0xD7) || F === 0x01) { E += 2; continue; }
var G = (D[E + 2] << 8) | D[E + 3];
if ((F >= 0xC0 && F <= 0xCF) && F !== 0xC4 && F !== 0xC8 && F !== 0xCC)
return { h: (D[E + 5] << 8) | D[E + 6], w: (D[E + 7] << 8) | D[E + 8], comps: D[E + 9], prog: F === 0xC2 };
E += 2 + G;
}
return null;
}
var o = [["F1", "Helvetica"], ["F2", "Helvetica-Bold"], ["F3", "Helvetica-Oblique"], ["F4", "Helvetica-BoldOblique"]];
function p(D, E) { return D ? (E ? "F4" : "F2") : (E ? "F3" : "F1"); }
function q(D) {
this.opc = D || {};
this.objs = [];
this.paginas = [];
this.imgs = {};
this.nImg = 0;
this.gss = {};
this.nGs = 0;
this.comprimiu = false;
}
q.prototype._obj = function (D, E) { this.objs.push({ dict: D, dados: E || null }); return this.objs.length; };
q.prototype.gs = function (D) {
var E = j(D * 1000) + "";
if (!this.gss[E]) { this.nGs++; this.gss[E] = { nome: "GS" + this.nGs, a: Math.max(0, Math.min(1, D)) }; }
return this.gss[E].nome;
};
q.prototype.imagem = async function (D, E) {
if (this.imgs[D]) return this.imgs[D];
var F = m(D), G = null, H = null, I, J, K = "/DeviceRGB";
if (F && (F.tipo === "image/jpeg" || F.tipo === "image/jpg")) {
H = n(F.bytes);
if (H && (H.comps === 3 || H.comps === 1)) { G = F.bytes; I = H.w; J = H.h; K = H.comps === 1 ? "/DeviceGray" : "/DeviceRGB"; }
}
if (!G) {
var L = await r(D, this.opc.maxLargura || 2000, E);
if (!L) return null;
G = L.bytes; I = L.w; J = L.h; K = "/DeviceRGB";
}
this.nImg++;
var M = this._obj("/Type/XObject/Subtype/Image/Width " + I + "/Height " + J + "/ColorSpace" + K + "/BitsPerComponent 8/Filter/DCTDecode", G);
this.imgs[D] = { nome: "Im" + this.nImg, num: M, w: I, h: J };
return this.imgs[D];
};
q.prototype.pagina = async function (D) {
var E = k(D), F = "", G = E;
if (E.length > 300) {
var H = await l(E);
if (H && H.length < E.length) { G = H; F = "/Filter/FlateDecode"; this.comprimiu = true; }
}
var I = this._obj(F, G);
var J = this._obj("/Type/Page/Parent 2 0 R/MediaBox[0 0 " + j(c) + " " + j(d) + "]/Rotate 0/Contents " + I + " 0 R/Resources 3 0 R");
this.paginas.push(J);
return this.paginas.length;
};
q.prototype.fechar = function () {
var D = this, E = this.objs, F;
var G = [];
var H = this.paginas.map(function (X) { return (X + 8) + " 0 R"; }).join(" ");
G.push({ dict: "/Type/Catalog/Pages 2 0 R" });
G.push({ dict: "/Type/Pages/Kids[" + H + "]/Count " + this.paginas.length });
var I = "", J = "";
Object.keys(this.imgs).forEach(function (X) { var Y = D.imgs[X]; I += "/" + Y.nome + " " + (Y.num + 8) + " 0 R"; });
Object.keys(this.gss).forEach(function (X) { var Y = D.gss[X]; J += "/" + Y.nome + "<</Type/ExtGState/ca " + j(Y.a * 1000) / 1000 + "/CA " + j(Y.a * 1000) / 1000 + ">>"; });
var K = o.map(function (X, Y) { return "/" + X[0] + " " + (5 + Y) + " 0 R"; }).join("");
G.push({ dict: "/ProcSet[/PDF/Text/ImageC/ImageB]/Font<<" + K + ">>" + (I ? "/XObject<<" + I + ">>" : "") + (J ? "/ExtGState<<" + J + ">>" : "") });
var L = new Date(), M = function (X) { return ("0" + X).slice(-2); };
var N = "D:" + L.getFullYear() + M(L.getMonth() + 1) + M(L.getDate()) + M(L.getHours()) + M(L.getMinutes()) + M(L.getSeconds());
G.push({ dict: "/Title " + i(this.opc.titulo || "Proposta") + "/Producer " + i(this.opc.produtor || "OrçaPRO") +
"/Creator " + i(this.opc.produtor || "OrçaPRO") + "/CreationDate " + h(N) });
o.forEach(function (X) { G.push({ dict: "/Type/Font/Subtype/Type1/BaseFont/" + X[1] + "/Encoding/WinAnsiEncoding" }); });
for (F = 0; F < E.length; F++) {
var O = E[F], P = O.dict;
if (/\/Contents (\d+) 0 R/.test(P)) P = P.replace(/\/Contents (\d+) 0 R/, function (X, Y) { return "/Contents " + (Number(Y) + 8) + " 0 R"; });
G.push({ dict: P, dados: O.dados });
}
var Q = [], R = 0, S = [];
function T(X) { var Y = typeof X === "string" ? k(X) : X; Q.push(Y); R += Y.length; }
T("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
for (F = 0; F < G.length; F++) {
S.push(R);
var U = G[F];
if (U.dados) {
T((F + 1) + " 0 obj\n<<" + U.dict + "/Length " + U.dados.length + ">>\nstream\n"); T(U.dados); T("\nendstream\nendobj\n");
} else T((F + 1) + " 0 obj\n<<" + U.dict + ">>\nendobj\n");
}
var V = R;
var W = "xref\n0 " + (G.length + 1) + "\n0000000000 65535 f \n";
S.forEach(function (X) { W += ("0000000000" + X).slice(-10) + " 00000 n \n"; });
T(W + "trailer\n<</Size " + (G.length + 1) + "/Root 1 0 R/Info 4 0 R>>\nstartxref\n" + V + "\n%%EOF\n");
return { partes: Q, tamanho: R };
};
q.prototype.blob = function () {
var D = this.fechar();
return new Blob(D.partes, { type: "application/pdf" });
};
q.prototype.bytes = function () {
var D = this.fechar(), E = new Uint8Array(D.tamanho), F = 0;
D.partes.forEach(function (G) { E.set(G, F); F += G.length; });
return E;
};
async function r(D, E, F) {
if (typeof document === "undefined" || typeof Image === "undefined") return null;
try {
var G = new Image();
G.src = D;
if (G.decode) await G.decode(); else await new Promise(function (P, Q) { G.onload = P; G.onerror = Q; });
var H = G.naturalWidth, I = G.naturalHeight;
if (!H || !I) return null;
var J = H > E ? E / H : 1, K = Math.max(1, Math.round(H * J)), L = Math.max(1, Math.round(I * J));
var M = document.createElement("canvas"); M.width = K; M.height = L;
var N = M.getContext("2d");
N.fillStyle = "#fff"; N.fillRect(0, 0, K, L);
N.drawImage(G, 0, 0, K, L);
var O = await new Promise(function (P) { M.toBlob(P, "image/jpeg", 0.92); });
if (!O) return null;
return { bytes: new Uint8Array(await O.arrayBuffer()), w: K, h: L };
} catch (P) { return null; }
}
function s(D, E) {
D = String(D || "50%");
if (/%$/.test(D)) return E * parseFloat(D) / 100;
var F = parseFloat(D); return isFinite(F) ? F : E / 2;
}
function t(D, E, F) {
var G = D.w, H = D.h, I = E, J = F, K = String(D.tam || "auto").trim();
if (D.fit) {
if (D.fit === "contain" || D.fit === "scale-down") { var L = Math.min(G / E, H / F); I = E * L; J = F * L; }
else if (D.fit === "cover") { var M = Math.max(G / E, H / F); I = E * M; J = F * M; }
else { I = G; J = H; }
return { w: I, h: J, x: (G - I) / 2, y: (H - J) / 2 };
}
if (K === "contain") { var N = Math.min(G / E, H / F); I = E * N; J = F * N; }
else if (K === "cover") { var O = Math.max(G / E, H / F); I = E * O; J = F * O; }
else if (K !== "auto" && K !== "auto auto") {
var P = K.split(/\s+/), Q = P[0], R = P[1] || "auto";
var S = Q === "auto" ? null : (/%$/.test(Q) ? G * parseFloat(Q) / 100 : parseFloat(Q));
var T = R === "auto" ? null : (/%$/.test(R) ? H * parseFloat(R) / 100 : parseFloat(R));
if (S === null && T === null) { I = E; J = F; }
else if (S === null) { J = T; I = E * T / F; }
else if (T === null) { I = S; J = F * S / E; }
else { I = S; J = T; }
}
var U = String(D.pos || "50% 50%").trim().split(/\s+/);
return { w: I, h: J, x: s(U[0], G - I), y: s(U[1] || "50%", H - J) };
}
function u(D, E, F) {
var G = [], H = false, I = "", J = "", K = null, L;
function M() { if (H) { G.push("ET"); H = false; } }
function N(U) { var V = j(U[0] * 1000) / 1000 + " " + j(U[1] * 1000) / 1000 + " " + j(U[2] * 1000) / 1000; if (V !== J) { G.push(V + " rg"); J = V; } }
function O(U) { U = U === undefined ? 1 : U; if (U !== K) { G.push("/" + E.gs(U) + " gs"); K = U; } }
function P(U, V) { return d - (U + (V || 0)) * b; }
for (L = 0; L < D.length; L++) {
var Q = D[L];
if (Q.t === "q") { M(); G.push("q " + j(Q.x * b) + " " + j(P(Q.y, Q.h)) + " " + j(Q.w * b) + " " + j(Q.h * b) + " re W n"); I = ""; J = ""; K = null; }
else if (Q.t === "Q") { M(); G.push("Q"); I = ""; J = ""; K = null; }
else if (Q.t === "rect") {
if (Q.w <= 0 || Q.h <= 0) continue;
M(); O(Q.a); N(Q.c);
G.push(j(Q.x * b) + " " + j(P(Q.y, Q.h)) + " " + j(Q.w * b) + " " + j(Q.h * b) + " re f");
} else if (Q.t === "img") {
var R = F[Q.url]; if (!R) continue;
var S = t(Q, R.w, R.h);
if (S.w <= 0 || S.h <= 0) continue;
M(); O(Q.a);
G.push("q " + j(Q.x * b) + " " + j(P(Q.y, Q.h)) + " " + j(Q.w * b) + " " + j(Q.h * b) + " re W n " +
j(S.w * b) + " 0 0 " + j(S.h * b) + " " + j((Q.x + S.x) * b) + " " + j(P(Q.y + S.y, S.h)) + " cm /" + R.nome + " Do Q");
} else if (Q.t === "txt") {
if (!H) { G.push("BT"); H = true; }
O(Q.a); N(Q.c);
var T = Q.f + " " + j(Q.fs * b);
if (T !== I) { G.push("/" + Q.f + " " + j(Q.fs * b) + " Tf"); I = T; }
G.push("1 0 0 1 " + j(Q.x * b) + " " + j(d - Q.y * b) + " Tm " + h(g(Q.s)) + " Tj");
}
}
M();
return G.join("\n");
}
function v(D) {
var E = /rgba?\(([^)]+)\)/.exec(String(D || ""));
if (!E) return null;
var F = E[1].split(/[\s,\/]+/).filter(Boolean), G = 1;
if (F.length > 3) G = /%$/.test(F[3]) ? parseFloat(F[3]) / 100 : parseFloat(F[3]);
var H = parseFloat(F[0]), I = parseFloat(F[1]), J = parseFloat(F[2]);
if (!isFinite(H) || !isFinite(I) || !isFinite(J)) return null;
return { c: [H / 255, I / 255, J / 255], a: isFinite(G) ? G : 1 };
}
var w = { TEMPLATE: 1, SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, HEAD: 1, META: 1, LINK: 1, TITLE: 1 };
function x(D) {
var E = /url\(\s*["']?(data:image\/[a-z+.-]+;base64,[A-Za-z0-9+\/=]+)["']?\s*\)/i.exec(String(D || ""));
return E ? E[1] : "";
}
function y(D, E) {
E = E || {};
var F = D.getBoundingClientRect(), G = F.left, H = F.top, I = F.width, J = F.height;
var K = D.ownerDocument.defaultView, L = D.ownerDocument;
var M = [], N = L.createRange();
var O = function (S) { return K.getComputedStyle(S); };
function P(S, T, U) {
var V = S.nodeValue;
if (!V || !/\S/.test(V)) return;
var W = v(T.color) || { c: [0, 0, 0], a: 1 };
var X = parseFloat(T.fontSize) || 12;
var Y = (parseInt(T.fontWeight, 10) || (T.fontWeight === "bold" ? 700 : 400)) >= 600;
var Z = T.fontStyle === "italic" || T.fontStyle === "oblique";
var _ = p(Y, Z), $ = T.textTransform === "uppercase", aa = /underline/.test(T.textDecorationLine || T.textDecoration || "");
var ba = /\S+/g, ca;
while ((ca = ba.exec(V))) {
N.setStart(S, ca.index); N.setEnd(S, ca.index + ca[0].length);
var da = N.getClientRects();
if (!da.length) continue;
var ea = $ ? ca[0].toUpperCase() : ca[0];
if (da.length === 1) {
Q(ea + " ", da[0], _, X, W, U, aa);
} else {
var fa = null, ga = "", ha = null, ia;
for (ia = 0; ia < ca[0].length; ia++) {
N.setStart(S, ca.index + ia); N.setEnd(S, ca.index + ia + 1);
var ja = N.getClientRects()[0];
if (!ja) continue;
if (fa !== null && Math.abs(ja.top - fa) > 2) { Q(ga, ha, _, X, W, U, aa); ga = ""; ha = null; }
if (ha === null) { ha = ja; fa = ja.top; }
ga += $ ? ca[0].charAt(ia).toUpperCase() : ca[0].charAt(ia);
}
if (ga) Q(ga, ha, _, X, W, U, aa);
}
}
}
function Q(S, T, U, V, W, X, Y) {
if (T.bottom < H || T.top > H + J || T.right < G || T.left > G + I) return;
var Z = T.top - H + 0.905 * V;
M.push({ t: "txt", s: S, x: T.left - G, y: Z, fs: V, f: U, c: W.c, a: W.a * X });
if (Y) M.push({ t: "rect", x: T.left - G, y: Z + V * 0.1, w: T.width, h: Math.max(0.6, V * 0.06), c: W.c, a: W.a * X });
}
function R(S, T) {
if (w[S.tagName]) return;
var U = S.classList;
if (U && (U.contains("no-print") || U.contains("ld-fonte"))) return;
var V = O(S);
if (V.display === "none" || V.visibility === "hidden") return;
var W = parseFloat(V.opacity); if (isFinite(W)) { if (W <= 0) return; T *= W; }
var X = S.getBoundingClientRect(), Y = X.left - G, Z = X.top - H, _ = X.width, $ = X.height;
var aa = (V.overflowX !== "visible" || V.overflowY !== "visible") && _ > 0 && $ > 0;
if (V.display === "list-item" && V.listStyleType !== "none") {
var ba = S.ownerDocument.createRange(); ba.selectNodeContents(S);
var ca = ba.getClientRects()[0], da = parseFloat(V.fontSize) || 12, ea = v(V.color) || { c: [0, 0, 0], a: 1 };
if (ca) Q("•", { left: X.left - da * 0.85, right: X.left, top: ca.top, bottom: ca.bottom, width: da * 0.4 }, "F1", da, ea, T, false);
}
if (aa) M.push({ t: "q", x: Y, y: Z, w: _, h: $ });
if (_ > 0 && $ > 0) {
var fa = v(V.backgroundColor);
if (fa && fa.a > 0) { M.push({ t: "rect", x: Y, y: Z, w: _, h: $, c: fa.c, a: fa.a * T }); }
var ga = x(V.backgroundImage);
if (ga) M.push({ t: "img", url: ga, x: Y, y: Z, w: _, h: $, tam: V.backgroundSize, pos: V.backgroundPosition, a: T });
if (S.tagName === "IMG" && /^data:image\//i.test(S.currentSrc || S.src || "")) M.push({ t: "img", url: S.currentSrc || S.src, x: Y, y: Z, w: _, h: $, fit: V.objectFit || "fill", a: T });
var ha = [["Top", 0], ["Right", 1], ["Bottom", 2], ["Left", 3]];
ha.forEach(function (ja) {
var ka = parseFloat(V["border" + ja[0] + "Width"]), la = V["border" + ja[0] + "Style"];
if (!(ka > 0) || la === "none" || la === "hidden") return;
var ma = v(V["border" + ja[0] + "Color"]); if (!ma || ma.a <= 0) return;
var na = ja[1] === 0 ? { x: Y, y: Z, w: _, h: ka } : ja[1] === 2 ? { x: Y, y: Z + $ - ka, w: _, h: ka } : ja[1] === 3 ? { x: Y, y: Z, w: ka, h: $ } : { x: Y + _ - ka, y: Z, w: ka, h: $ };
M.push({ t: "rect", x: na.x, y: na.y, w: na.w, h: na.h, c: ma.c, a: ma.a * T });
});
}
var ia = S.firstChild;
while (ia) {
if (ia.nodeType === 1) R(ia, T);
else if (ia.nodeType === 3) P(ia, V, T);
ia = ia.nextSibling;
}
if (aa) M.push({ t: "Q" });
}
R(D, 1);
return M;
}
function z() { return new Promise(function (D) { setTimeout(D, 0); }); }
async function A(D, E) {
E = E || {};
var F = Date.now(), G = new q({ titulo: E.titulo, produtor: E.produtor }), H;
D = [].slice.call(D || []);
if (!D.length) throw new Error("nenhuma folha para gravar");
for (H = 0; H < D.length; H++) {
var I = D[H].querySelectorAll ? D[H].querySelectorAll(".ld-corpo") : [];
for (var J = 0; J < I.length; J++) {
if (I[J].scrollHeight > I[J].clientHeight + 1) throw new Error("a folha " + (H + 1) + " tem conteúdo que não cabe; o PDF sairia cortado");
}
}
for (H = 0; H < D.length; H++) {
var K = y(D[H], E);
var L = {}, M = {}, N;
for (N = 0; N < K.length; N++) {
var O = K[N];
if (O.t === "img" && !M[O.url]) { M[O.url] = 1; var P = await G.imagem(O.url); if (P) L[O.url] = P; }
}
await G.pagina(u(K, G, L));
if (E.aoProgresso) { try { E.aoProgresso(H + 1, D.length); } catch (R) {} }
if (H % 3 === 2) await z();
}
var Q = typeof Blob !== "undefined" ? G.blob() : null;
return { blob: Q, paginas: D.length, ms: Date.now() - F, comprimido: G.comprimiu, escritor: G };
}
function B(D, E) {
var F = document.createElement("a"), G = URL.createObjectURL(D);
F.href = G; F.download = E || "documento.pdf";
document.body.appendChild(F); F.click();
setTimeout(function () { try { document.body.removeChild(F); URL.revokeObjectURL(G); } catch (H) {} }, 4000);
}
var C = {
gerar: A, baixar: B, coletarOps: y, renderizar: u, Escritor: q,
PAG_W: c, PAG_H: d,
_interno: { codificar: g, lit: h, textoPdf: i, infoJpeg: n, tamImagem: t, parseCor: v, N: j }
};
a.PdfDireto = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
