/*RA:38834a4bfb1a7de4567e0be4c6fa1cef:a6762ae7af664f519dfacd94a7b66d71*/
(function (a) {
"use strict";
var b = "2.1";
function c(H) { return String(H == null ? "" : H); }
function d(H) { var I = +H; return isFinite(I) ? I : 0; }
function e(H) {
H = c(H);
var I = [], J, K;
for (J = 0; J < H.length; J++) {
K = H.charCodeAt(J);
if (K < 0x80) I.push(K);
else if (K < 0x800) { I.push(0xc0 | (K >> 6), 0x80 | (K & 63)); }
else if (K >= 0xd800 && K <= 0xdbff && J + 1 < H.length) {
var L = H.charCodeAt(J + 1);
var M = 0x10000 + ((K - 0xd800) << 10) + (L - 0xdc00); J++;
I.push(0xf0 | (M >> 18), 0x80 | ((M >> 12) & 63), 0x80 | ((M >> 6) & 63), 0x80 | (M & 63));
} else { I.push(0xe0 | (K >> 12), 0x80 | ((K >> 6) & 63), 0x80 | (K & 63)); }
}
return new Uint8Array(I);
}
function f(H) {
var I = "", J = 0, K;
while (J < H.length) {
K = H[J++];
if (K < 0x80) I += String.fromCharCode(K);
else if (K < 0xe0) I += String.fromCharCode(((K & 31) << 6) | (H[J++] & 63));
else if (K < 0xf0) I += String.fromCharCode(((K & 15) << 12) | ((H[J++] & 63) << 6) | (H[J++] & 63));
else {
var L = ((K & 7) << 18) | ((H[J++] & 63) << 12) | ((H[J++] & 63) << 6) | (H[J++] & 63);
L -= 0x10000;
I += String.fromCharCode(0xd800 + (L >> 10), 0xdc00 + (L & 1023));
}
}
return I;
}
var g = null;
function h() {
if (g) return g;
g = new Uint32Array(256);
for (var H = 0; H < 256; H++) {
var I = H;
for (var J = 0; J < 8; J++) I = (I & 1) ? (0xedb88320 ^ (I >>> 1)) : (I >>> 1);
g[H] = I >>> 0;
}
return g;
}
function i(H) {
var I = h(), J = 0xffffffff;
for (var K = 0; K < H.length; K++) J = I[(J ^ H[K]) & 0xff] ^ (J >>> 8);
return (J ^ 0xffffffff) >>> 0;
}
function j(H, I, J) { H[I] = J & 255; H[I + 1] = (J >> 8) & 255; }
function k(H, I, J) { H[I] = J & 255; H[I + 1] = (J >>> 8) & 255; H[I + 2] = (J >>> 16) & 255; H[I + 3] = (J >>> 24) & 255; }
function l(H, I) { return H[I] | (H[I + 1] << 8); }
function m(H, I) { return (H[I] | (H[I + 1] << 8) | (H[I + 2] << 16) | (H[I + 3] << 24)) >>> 0; }
function n(H) {
var I = [], J = 0, K = 0;
Object.keys(H || {}).sort().forEach(function (O) {
var P = H[O];
var Q = (P instanceof Uint8Array) ? P : e(P);
var R = e(O);
I.push({ nome: R, dados: Q, crc: i(Q), off: 0 });
J += 30 + R.length + Q.length;
K += 46 + R.length;
});
var L = new Uint8Array(J + K + 22), M = 0;
I.forEach(function (O) {
O.off = M;
k(L, M, 0x04034b50); j(L, M + 4, 20);
j(L, M + 6, 0x0800); j(L, M + 8, 0);
j(L, M + 10, 0); j(L, M + 12, 0);
k(L, M + 14, O.crc); k(L, M + 18, O.dados.length); k(L, M + 22, O.dados.length);
j(L, M + 26, O.nome.length); j(L, M + 28, 0);
M += 30;
L.set(O.nome, M); M += O.nome.length;
L.set(O.dados, M); M += O.dados.length;
});
var N = M;
I.forEach(function (O) {
k(L, M, 0x02014b50); j(L, M + 4, 20); j(L, M + 6, 20);
j(L, M + 8, 0x0800); j(L, M + 10, 0);
j(L, M + 12, 0); j(L, M + 14, 0);
k(L, M + 16, O.crc); k(L, M + 20, O.dados.length); k(L, M + 24, O.dados.length);
j(L, M + 28, O.nome.length); j(L, M + 30, 0); j(L, M + 32, 0);
j(L, M + 34, 0); j(L, M + 36, 0); k(L, M + 38, 0);
k(L, M + 42, O.off);
M += 46;
L.set(O.nome, M); M += O.nome.length;
});
k(L, M, 0x06054b50); j(L, M + 4, 0); j(L, M + 6, 0);
j(L, M + 8, I.length); j(L, M + 10, I.length);
k(L, M + 12, M - N); k(L, M + 16, N); j(L, M + 20, 0);
return L;
}
function o(H, I) {
I = I || {};
var J = (H instanceof Uint8Array) ? H : new Uint8Array(H || []);
var K = -1;
for (var L = J.length - 22; L >= 0 && L > J.length - 66000; L--) {
if (m(J, L) === 0x06054b50) { K = L; break; }
}
if (K < 0) return Promise.reject(new Error("não é um arquivo .bcfzip válido (falta o índice do ZIP)"));
var M = l(J, K + 10), N = m(J, K + 16);
var O = [], P = N;
for (var Q = 0; Q < M; Q++) {
if (m(J, P) !== 0x02014b50) return Promise.reject(new Error("índice do ZIP corrompido"));
var R = l(J, P + 10), S = m(J, P + 20), T = m(J, P + 24);
var U = l(J, P + 28), V = l(J, P + 30), W = l(J, P + 32), X = m(J, P + 42);
var Y = f(J.subarray(P + 46, P + 46 + U));
O.push({ nome: Y, metodo: R, csize: S, usize: T, off: X });
P += 46 + U + V + W;
}
var Z = {}, _ = Promise.resolve();
O.forEach(function ($) {
_ = _.then(function () {
if (m(J, $.off) !== 0x04034b50) throw new Error("entrada corrompida: " + $.nome);
var aa = l(J, $.off + 26), ba = l(J, $.off + 28);
var ca = $.off + 30 + aa + ba;
var da = J.subarray(ca, ca + $.csize);
if ($.metodo === 0) { Z[$.nome] = da.slice(0); return; }
if ($.metodo !== 8) throw new Error("compressão não suportada no arquivo (" + $.nome + ")");
if (typeof I.inflar !== "function") throw new Error("o arquivo está comprimido e não recebi como descomprimir");
return Promise.resolve(I.inflar(da.slice(0))).then(function (ea) {
Z[$.nome] = (ea instanceof Uint8Array) ? ea : new Uint8Array(ea);
});
});
});
return _.then(function () { return Z; });
}
function p(H) {
return c(H).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
.replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
var q = { lt: "<", gt: ">", quot: '"', apos: "'", amp: "&" };
function r(H) {
return c(H).replace(/&(#x[0-9a-fA-F]+|#\d+|lt|gt|quot|apos|amp);/g, function (I, J) {
if (q[J]) return q[J];
var K = J.charAt(1) === "x" ? parseInt(J.slice(2), 16) : +J.slice(1);
if (!(K > 0 && K <= 0x10FFFF)) return I;
return K < 0x10000 ? String.fromCharCode(K) : String.fromCharCode(0xD800 + ((K - 0x10000) >> 10), 0xDC00 + ((K - 0x10000) & 1023));
});
}
function s(H, I, J) {
var K = "";
Object.keys(I || {}).forEach(function (L) {
if (I[L] == null || I[L] === "") return;
K += " " + L + '="' + p(I[L]) + '"';
});
if (J == null || J === "") return "<" + H + K + "/>";
return "<" + H + K + ">" + J + "</" + H + ">";
}
function t(H) {
H = c(H);
var I = 0, J = null, K = [];
function L(X) { return { nome: X, attrs: {}, filhos: [], texto: "" }; }
while (I < H.length) {
var M = H.indexOf("<", I);
if (M < 0) break;
if (M > I && K.length) K[K.length - 1].texto += r(H.slice(I, M));
if (H.substr(M, 4) === "<!--") { I = H.indexOf("-->", M); if (I < 0) break; I += 3; continue; }
if (H.substr(M, 9) === "<![CDATA[") {
var N = H.indexOf("]]>", M); if (N < 0) break;
if (K.length) K[K.length - 1].texto += H.slice(M + 9, N);
I = N + 3; continue;
}
if (H.charAt(M + 1) === "?" || H.charAt(M + 1) === "!") { I = H.indexOf(">", M); if (I < 0) break; I++; continue; }
var O = M + 1, P = "";
for (; O < H.length; O++) {
var Q = H.charAt(O);
if (P) { if (Q === P) P = ""; } else if (Q === '"' || Q === "'") P = Q; else if (Q === ">") break;
}
if (O >= H.length) break;
var R = H.slice(M + 1, O).trim();
if (R.charAt(0) === "/") {
K.pop(); I = O + 1; continue;
}
var S = R.charAt(R.length - 1) === "/";
if (S) R = R.slice(0, -1).trim();
var T = /^([\w:.\-]+)/.exec(R);
if (!T) return null;
var U = L(T[1]);
var V = /([\w:.\-]+)\s*=\s*"([^"]*)"|([\w:.\-]+)\s*=\s*'([^']*)'/g, W;
while ((W = V.exec(R))) U.attrs[W[1] || W[3]] = r(W[2] != null ? W[2] : W[4]);
if (K.length) K[K.length - 1].filhos.push(U); else if (!J) J = U;
if (!S) K.push(U);
I = O + 1;
}
return J;
}
function u(H, I) {
if (!H) return null;
for (var J = 0; J < H.filhos.length; J++) {
var K = H.filhos[J], L = K.nome.replace(/^.*:/, "");
if (L === I) return K;
var M = u(K, I);
if (M) return M;
}
return null;
}
function v(H, I) {
var J = [];
(function K(L) {
(L.filhos || []).forEach(function (M) {
if (M.nome.replace(/^.*:/, "") === I) J.push(M);
K(M);
});
})(H || { filhos: [] });
return J;
}
function w(H, I) { var J = u(H, I); return J ? c(J.texto).trim() : ""; }
function x(H) {
if (!H) return [0, 0, 0];
return [d(w(H, "X")), d(w(H, "Y")), d(w(H, "Z"))];
}
function y(H) {
var I = c(H), J = 0x811c9dc5, K = 0x01000193, L = 0x9e3779b9, M = 0x85ebca6b;
for (var N = 0; N < I.length; N++) {
var O = I.charCodeAt(N);
J = ((J ^ O) * 16777619) >>> 0;
K = ((K + O) * 2654435761) >>> 0;
L = ((L ^ (O + N)) * 2246822519) >>> 0;
M = ((M + (O * (N + 1))) * 3266489917) >>> 0;
}
function P(Q, R) { var S = (Q >>> 0).toString(16); while (S.length < 8) S = "0" + S; return S.slice(0, R); }
return P(J, 8) + "-" + P(K, 4) + "-4" + P(K, 3).slice(0, 3) + "-a" + P(L, 3) + "-" + P(L, 4) + P(M, 8);
}
function z(H) {
var I = c(H), J = I.indexOf("::");
return J < 0 ? I : I.slice(J + 2);
}
function A(H) {
var I = z(H);
if (/^[0-9A-Za-z_$]{22}$/.test(I)) return s("Component", { IfcGuid: I }, null);
return s("Component", null, s("OriginatingSystem", null, "OrçaPRO") + s("AuthoringToolId", null, p(I)));
}
function B(H) {
var I = H.camera;
var J = I && (a.BimVista ? a.BimVista.cenaParaIfc(I.pos) : I.pos);
var K = I && (a.BimVista ? a.BimVista.cenaParaIfc(a.BimVista.direcaoDe(I)) : [0, 0, -1]);
var L = I && (a.BimVista ? a.BimVista.cenaParaIfc(I.up) : [0, 0, 1]);
function M($, aa) { return s($, null, s("X", null, aa[0]) + s("Y", null, aa[1]) + s("Z", null, aa[2])); }
var N = H.visibilidade || {}, O = N.isolados || [], P = N.ocultos || [];
var Q = !!(I && O.length);
var R = O.map(function ($) { return A($); }).join("");
var S = (Q ? O : P).map(function ($) { return A($); }).join("");
var T = s("Components", null,
(R ? s("Selection", null, R) : "") +
s("Visibility", { DefaultVisibility: Q ? "false" : "true" }, S ? s("Exceptions", null, S) : "") +
((H.aparencias || []).length ? s("Coloring", null, (H.aparencias || []).map(function ($) {
function aa(ba) { var ca = Math.round(Math.max(0, Math.min(1, ba)) * 255).toString(16); return (ca.length < 2 ? "0" + ca : ca).toUpperCase(); }
return s("Color", { Color: aa($.cor[0]) + aa($.cor[1]) + aa($.cor[2]) }, A($.chave));
}).join("")) : ""));
var U = "";
if (I) {
var V = d(I.fov) || 60, W = Math.PI / 360;
var X = I.alvo && a.BimVista ? a.BimVista.distanciaDe(I) : 10;
var Y = 2 * X * Math.tan(V * W);
if (I.orto || V < 5) {
U = s("OrthogonalCamera", null, M("CameraViewPoint", J) + M("CameraDirection", K) + M("CameraUpVector", L) + s("ViewToWorldScale", null, +Y.toPrecision(12)));
} else {
var Z = Math.max(45, Math.min(60, V)), _ = Z === V ? 0 : X - Y / 2 / Math.tan(Z * W);
if (_) J = [0, 1, 2].map(function ($) { return J[$] + K[$] * _; });
U = s("PerspectiveCamera", null, M("CameraViewPoint", J) + M("CameraDirection", K) + M("CameraUpVector", L) + s("FieldOfView", null, Z));
}
}
return '<?xml version="1.0" encoding="UTF-8"?>\n' +
s("VisualizationInfo", { Guid: y("vp:" + H.id + ":" + H.nome) }, T + U);
}
function C(H) {
var I = y("topico:" + H.id + ":" + H.nome);
var J = H.criadoEm || new Date().toISOString();
var K = (H.comentarios || []).map(function (N, O) {
return s("Comment", { Guid: y("com:" + I + ":" + O) },
s("Date", null, p(N.em || J)) + s("Author", null, p(N.autor || H.autor)) +
s("Comment", null, p(N.texto)) +
s("Viewpoint", { Guid: y("vp:" + H.id + ":" + H.nome) }, null));
}).join("");
var L = s("Topic", { Guid: I, TopicType: "Issue", TopicStatus: (H.comentarios && H.comentarios[0] && H.comentarios[0].status === "resolvido") ? "Closed" : "Open" },
s("Title", null, p(H.nome)) +
s("CreationDate", null, p(J)) +
s("CreationAuthor", null, p(H.autor)));
var M = s("Viewpoints", { Guid: y("vp:" + H.id + ":" + H.nome) },
s("Viewpoint", null, "viewpoint.bcfv") + (H.miniatura ? s("Snapshot", null, "snapshot.png") : ""));
return '<?xml version="1.0" encoding="UTF-8"?>\n' + s("Markup", null, L + K + M);
}
function D(H, I) {
var J = {};
J["bcf.version"] = '<?xml version="1.0" encoding="UTF-8"?>\n' +
s("Version", { VersionId: b }, s("DetailedVersion", null, b));
var K = 0;
(H || []).forEach(function (L) {
if (!L || !L.nome) return;
var M = y("topico:" + L.id + ":" + L.nome);
J[M + "/markup.bcf"] = C(L);
J[M + "/viewpoint.bcfv"] = B(L);
var N = I && I[L.id];
if (N) J[M + "/snapshot.png"] = N;
K++;
});
if (!K) return { ok: false, erro: "não há ponto de vista para exportar" };
return { ok: true, arquivos: J, bytes: n(J), topicos: K };
}
var E = "FF8C00";
function F(H, I) {
I = I || {};
var J = {};
(I.elementos || []).forEach(function (S) { if (S && S.chave) J[z(S.chave)] = S.chave; });
var K = Object.keys(H || {});
var L = K.some(function (S) { return /(^|\/)bcf\.version$/i.test(S); });
var M = [], N = [];
var O = {};
K.forEach(function (S) {
var T = /^([^/]+)\/(.+)$/.exec(S);
if (!T) return;
(O[T[1]] = O[T[1]] || {})[T[2].toLowerCase()] = H[S];
});
Object.keys(O).sort().forEach(function (S) {
var T = O[S];
var U = T["markup.bcf"];
if (!U) return;
var V = t(typeof U === "string" ? U : f(U));
if (!V) { N.push("não consegui ler o markup do tópico " + S); return; }
var W = u(V, "Topic");
var X = w(W, "Title") || S;
var Y = v(V, "Comment").filter(function (_) { return _.filhos.length; })
.map(function (_) {
var $ = u(_, "Comment"), aa = u(_, "Viewpoint");
return {
autor: w(_, "Author"), em: w(_, "Date"),
texto: $ ? c($.texto).trim() : "",
status: /closed|resolv/i.test(c(W && W.attrs && W.attrs.TopicStatus)) ? "resolvido" : "aberto",
vista: aa ? c(aa.attrs.Guid) : ""
};
}).filter(function (_) { return !!_.texto; });
var Z = P(V, T);
Z.forEach(function (_, $) {
var aa = R(_.arq, X);
M.push({
pasta: S, nome: X + (Z.length > 1 ? " (vista " + ($ + 1) + " de " + Z.length + ")" : ""),
autor: w(W, "CreationAuthor"), criadoEm: w(W, "CreationDate"),
camera: aa.camera, semVista: !_.arq,
isolados: aa.isolados, ocultos: aa.ocultos, aparencias: aa.aparencias, naoLocalizados: aa.naoLocalizados,
comentarios: Y.filter(function (ba) {
var ca = 0;
Z.forEach(function (da, ea) { if (ba.vista && da.guid === ba.vista) ca = ea; });
return ca === $;
}).map(function (ba) { return { autor: ba.autor, em: ba.em, texto: ba.texto, status: ba.status }; }),
snapshot: _.foto || null
});
});
});
function P(S, T) {
var U = [];
(function V(W) {
W.filhos.forEach(function (X) {
var Y = Q(X, "Viewpoint"), Z = Q(X, "Snapshot");
if (Y || Z) U.push({ guid: c(X.attrs.Guid), arq: T[Y.toLowerCase()], foto: T[Z.toLowerCase()], ordem: Q(X, "Index") });
else V(X);
});
})(S);
U = U.filter(function (V) { return V.arq || V.foto; });
if (U.some(function (V) { return V.ordem !== ""; })) U = U.map(function (V, W) { return { x: V, o: V.ordem === "" ? 1e9 : +V.ordem, i: W }; }).sort(function (V, W) { return V.o - W.o || V.i - W.i; }).map(function (V) { return V.x; });
return U.length ? U : [{ guid: "", arq: T["viewpoint.bcfv"], foto: T["snapshot.png"] }];
}
function Q(S, T) {
var U = S.filhos.filter(function (V) { return V.nome.replace(/^.*:/, "") === T; })[0];
return U ? c(U.texto).trim() : "";
}
function R(S, T) {
var U = { camera: null, isolados: [], ocultos: [], aparencias: [], naoLocalizados: [] }, V = {};
if (!S) return U;
var W = t(typeof S === "string" ? S : f(S));
if (!W) { N.push("não consegui ler o ponto de vista do tópico " + T); return U; }
var X = u(W, "PerspectiveCamera"), Y = u(W, "OrthogonalCamera"), Z = X || Y, _ = a.BimVista;
if (Z && _) {
var $ = {
pos: _.ifcParaCena(x(u(Z, "CameraViewPoint"))), dir: _.ifcParaCena(x(u(Z, "CameraDirection"))),
up: _.ifcParaCena(x(u(Z, "CameraUpVector"))), fov: X ? d(w(X, "FieldOfView")) : 60, orto: !X
};
if (!X) $.dist = d(w(Y, "ViewToWorldScale")) / 2 / Math.tan(Math.PI / 6);
U.camera = _.camera($);
}
function aa(na) {
var oa = c(na.attrs.IfcGuid || na.attrs.ifcGuid) || w(na, "AuthoringToolId");
if (!oa) return "";
if (!J[oa] && !V[oa]) { V[oa] = 1; U.naoLocalizados.push(oa); }
return J[oa] || "";
}
function ba(na) { return na.map(aa).filter(function (oa, pa, qa) { return oa && qa.indexOf(oa) === pa; }); }
function ca(na) { return /^(true|1)$/i.test(c(na)); }
function da(na, oa) {
var pa = /^([0-9a-f]{2})?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c(oa)); if (!pa) return;
ba(na).forEach(function (qa) {
if (U.aparencias.some(function (ra) { return ra.chave === qa; })) return;
U.aparencias.push({ chave: qa, cor: [parseInt(pa[2], 16) / 255, parseInt(pa[3], 16) / 255, parseInt(pa[4], 16) / 255], alpha: pa[1] ? parseInt(pa[1], 16) / 255 : 1 });
});
}
var ea = u(W, "Components"); if (!ea) return U;
var fa = u(ea, "Selection"), ga = u(ea, "Visibility"), ha = u(ea, "Coloring");
var ia = fa ? v(fa, "Component") : [];
if (ha) ha.filhos.forEach(function (na) { da(v(na, "Component"), na.attrs.Color); });
var ja = ea.filhos.filter(function (na) { return na.nome.replace(/^.*:/, "") === "Component"; });
if (ja.length) {
var ka = ja.filter(function (na) { return na.attrs.Visible !== undefined && !ca(na.attrs.Visible) && !ca(na.attrs.Selected); });
var la = ja.filter(function (na) { return ca(na.attrs.Visible); });
ja.forEach(function (na) { if (na.attrs.Color) da([na], na.attrs.Color); });
ia = ia.concat(ja.filter(function (na) { return ca(na.attrs.Selected); }));
if (ka.length) U.ocultos = ba(ka);
else if (la.length) U.isolados = ba(la.concat(ia));
} else if (ga) {
var ma = v(u(ga, "Exceptions"), "Component");
if (ca(ga.attrs.DefaultVisibility)) U.ocultos = ba(ma); else U.isolados = ba(ma);
}
if (!U.isolados.length) da(ia, E);
return U;
}
return { ok: M.length > 0, temVersao: L, topicos: M, erros: N };
}
var G = {
VERSAO: b,
VALIDADO_EM_OUTRA_FERRAMENTA: false,
paraBytes: e, deBytes: f, crc32: i,
zipEscrever: n, zipLer: o,
xmlLer: t, esc: p, tag: s,
guidDe: y, guidDaChave: z,
exportar: D, importar: F
};
a.BimBcf = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
