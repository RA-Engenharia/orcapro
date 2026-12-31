/*RA:a5a9ab0ed48982e1c23a2602fd5e2fa9:8647d57560768f9ecddbbaf34f168ecd*/
(function (a) {
"use strict";
var b = "orcapro:bim:favoritos:";
var c = 6, d = 60;
var e = { parede: "Parede", piso: "Piso", pilar: "Pilar", viga: "Viga", porta: "Porta", janela: "Janela", componente: "Componente" };
var f = { porta: "porta", janela: "janela" };
var g = ["mobiliario", "loucas", "cozinha", "banho", "lazer", "luminaria", "paisagismo", "equipamento", "generico", "guarda_corpo"];
var h = { ferr: "id", nome: "txt", tipoParede: "id", tipoLaje: "id", famId: "id", tipoId: "id", cat: "id", material: "id",
linhaLoc: "id", lajeModo: "id", encadear: "bool", unir: "bool", virar: "bool", mao: "bool", desloc: "num", raio: "num", peitoril: "num", giro: "num" };
var i = /^[A-Za-z0-9_:.\-]{1,80}$/;
function j(P) { return P == null ? "" : String(P); }
function k(P) { return typeof P === "number" && isFinite(P); }
function l(P) { return P && typeof P === "object" && !Array.isArray(P) ? P : null; }
function m(P) { return j(P).replace(/[&<>"']/g, function (Q) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[Q]; }); }
function n(P, Q) { var R = Math.pow(10, Q == null ? 2 : Q); return (Math.round(P * R) / R).toFixed(Q == null ? 2 : Q).replace(".", ","); }
function o(P) { return String(Math.round(P * 1000) / 10).replace(".", ","); }
function p(P) {
P = l(P); if (!P || !i.test(j(P.ferr))) return null;
var Q = {};
Object.keys(h).forEach(function (U) {
var V = P[U], W = h[U];
if (V == null || V === "") return;
if (W === "id") { if (i.test(j(V))) Q[U] = j(V); }
else if (W === "txt") { var X = j(V).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "").slice(0, 120); if (X) Q[U] = X; }
else if (W === "bool") { if (typeof V === "boolean") Q[U] = V; }
else if (W === "num") { var Y = Number(V); if (isFinite(Y) && Math.abs(Y) < 1e4) Q[U] = Math.round(Y * 1e4) / 1e4; }
});
var R = l(P.perfil);
if (R) {
var S = {}, T = false;
Object.keys(R).slice(0, 20).forEach(function (U) {
if (!/^[A-Za-z0-9_]{1,30}$/.test(U)) return;
var V = R[U];
if (typeof V === "number" && isFinite(V)) { S[U] = Math.round(V * 1e5) / 1e5; T = true; }
else if (typeof V === "string" && V.length <= 60) { S[U] = V; T = true; }
else if (typeof V === "boolean") { S[U] = V; T = true; }
});
if (T) Q.perfil = S;
}
return Q;
}
function q(P) {
var Q = p(P); if (!Q) return "";
var R = Object.keys(Q).filter(function (S) { return S !== "nome" && !(S === "mao" && !Q.mao); }).sort();
return R.map(function (S) {
var T = Q[S];
if (S === "perfil") T = Object.keys(T).sort().map(function (U) { return U + "=" + T[U]; }).join(",");
return S + ":" + T;
}).join("|");
}
function r(P) { var Q = 0x811c9dc5; for (var R = 0; R < P.length; R++) { Q ^= P.charCodeAt(R); Q = (Q + ((Q << 1) + (Q << 4) + (Q << 7) + (Q << 8) + (Q << 24))) >>> 0; } return Q.toString(36); }
function s() { return { v: 1, fav: {}, rec: {} }; }
function t(P) {
P = l(P); var Q = s(); if (!P) return Q;
["fav", "rec"].forEach(function (R) {
var S = l(P[R]); if (!S) return;
Object.keys(S).slice(0, 400).forEach(function (T) {
if (!i.test(T)) return;
var U = l(S[T]); if (!U) return;
var V = p(U.r); if (!V) return;
var W = Number(U.t); if (!isFinite(W)) W = 0;
Q[R][T] = { r: V, t: W };
});
});
return Q;
}
function u(P) { return b + (j(P).replace(/[^A-Za-z0-9_@.\-]/g, "_").slice(0, 120) || "local"); }
function v(P, Q) {
var R = null;
try { var S = P && P.getItem(u(Q)); R = S ? JSON.parse(S) : null; } catch (T) { R = null; }
return t(R);
}
function w(P, Q, R) {
try { if (!P) return false; P.setItem(u(Q), JSON.stringify(t(R))); return true; } catch (S) { return false; }
}
function x(P, Q, R) {
var S = p(Q); if (!S) return null;
var T = q(S), U = null;
Object.keys(P.fav).forEach(function (X) { if (q(P.fav[X].r) === T) U = X; });
if (U) { if (S.nome) P.fav[U].r.nome = S.nome; return U; }
if (Object.keys(P.fav).length >= d) return null;
var V = k(R) ? R : 0, W = "f" + r(T) + (V ? V.toString(36).slice(-4) : "");
while (P.fav[W]) W += "x";
P.fav[W] = { r: S, t: V };
return W;
}
function y(P, Q) { if (!P.fav[Q]) return false; delete P.fav[Q]; return true; }
function z(P, Q, R) { var S = P.fav[Q]; if (!S) return false; var T = p({ ferr: S.r.ferr, nome: R }); if (T && T.nome) S.r.nome = T.nome; else delete S.r.nome; return true; }
function A(P, Q, R) {
var S = p(Q); if (!S) return null;
var T = "r" + r(q(S)), U = k(R) ? R : 0;
P.rec[T] = { r: S, t: U };
var V = Object.keys(P.rec).filter(function (W) { return P.rec[W].r.ferr === S.ferr; })
.sort(function (W, X) { return P.rec[X].t - P.rec[W].t; });
V.slice(c).forEach(function (W) { delete P.rec[W]; });
return T;
}
function B(P, Q) {
var R = Object.keys(P.fav).filter(function (U) { return P.fav[U].r.ferr === Q; }).sort(function (U, V) { return P.fav[U].t - P.fav[V].t; })
.map(function (U) { return { id: U, r: P.fav[U].r, t: P.fav[U].t, fav: true }; });
var S = {}; R.forEach(function (U) { S[q(U.r)] = 1; });
var T = Object.keys(P.rec).filter(function (U) { return P.rec[U].r.ferr === Q && !S[q(P.rec[U].r)]; }).sort(function (U, V) { return P.rec[V].t - P.rec[U].t; })
.map(function (U) { return { id: U, r: P.rec[U].r, t: P.rec[U].t, fav: false }; });
return { favoritos: R, recentes: T };
}
function C(P, Q) {
if (Array.isArray(P)) { if (Q) return true; for (var R = 0; R < P.length; R++) if (C(P[R], true)) return true; return false; }
if (P && typeof P === "object") { var S = Object.keys(P); for (var T = 0; T < S.length; T++) if (C(P[S[T]], false)) return true; }
return false;
}
function D(P) {
if (Array.isArray(P)) return true;
if (P && typeof P === "object") { var Q = Object.keys(P); for (var R = 0; R < Q.length; R++) if (D(P[Q[R]])) return true; }
return false;
}
function E(P, Q) {
P = p(P); if (!P) return "";
if (P.nome) return P.nome;
Q = Q || {};
function R(U, V, W) { try { return typeof Q[U] === "function" ? j(Q[U](V, W)) : ""; } catch (X) { return ""; } }
if (P.ferr === "parede") return R("rotuloParede", P.tipoParede) || (P.tipoParede ? P.tipoParede : "Parede");
if (P.ferr === "piso") return R("rotuloLaje", P.tipoLaje) || (P.tipoLaje ? P.tipoLaje : "Piso");
if (P.ferr === "pilar" || P.ferr === "viga") {
var S = P.perfil || {}, T = e[P.ferr];
if (S.forma === "circ" && k(S.d)) return T + " Ø" + o(S.d) + " cm";
if (k(S.b) && k(S.h)) return T + " " + o(S.b) + " × " + o(S.h) + " cm" + (P.material && P.material !== "concreto" ? " · " + P.material : "");
return T;
}
if (P.famId) return R("nomeFamilia", P.famId, P.tipoId) || P.famId;
return e[P.ferr] || P.ferr;
}
function F(P) {
P = p(P); if (!P) return "";
var Q = [];
if (k(P.peitoril)) Q.push("peitoril " + n(P.peitoril) + " m");
if (P.linhaLoc && P.linhaLoc !== "eixo") Q.push({ faceExt: "face externa", faceInt: "face interna", nucleoExt: "núcleo ext.", nucleoInt: "núcleo int." }[P.linhaLoc] || P.linhaLoc);
if (k(P.desloc) && P.desloc) Q.push("desloc. " + n(P.desloc) + " m");
if (k(P.giro) && P.giro) Q.push("giro " + String(P.giro).replace(".", ",") + "°");
if (P.virar) Q.push("abre para fora");
if (P.mao) Q.push("dobradiça do outro lado");
return Q.join(" · ");
}
var G = 64, H = 44;
function I(P, Q) {
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + G + " " + H + '" width="' + G + '" height="' + H + '" aria-hidden="true" class="bfv-svg">' +
'<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="butt" stroke-linejoin="miter">' + P + "</g>" +
(Q ? '<text x="' + (G - 2) + '" y="' + (H - 2) + '" text-anchor="end" font-size="8" font-family="Inter,system-ui,sans-serif" fill="currentColor" stroke="none">' + m(Q) + "</text>" : "") + "</svg>";
}
function J(P, Q, R, S, T) {
var U = "", V = T || 4;
for (var W = P - (S - Q); W < R; W += V) {
var X = Math.max(W, P), Y = S - (X - W), Z = Math.min(W + (S - Q), R), _ = S - (Z - W);
if (Z > X) U += "M" + X.toFixed(1) + " " + Y.toFixed(1) + "L" + Z.toFixed(1) + " " + _.toFixed(1);
}
return U ? '<path class="bfv-k" stroke-width=".6" d="' + U + '"/>' : "";
}
function K(P, Q) {
P = p(P); Q = Q || {}; if (!P) return "";
function R(na, oa, pa) { try { return typeof Q[na] === "function" ? Q[na](oa, pa) : null; } catch (qa) { return null; } }
if (P.ferr === "parede") {
var S = R("camadasParede", P.tipoParede);
S = Array.isArray(S) ? S.filter(function (na) { return na && k(+na.e) && +na.e > 0; }) : [];
if (!S.length) S = [{ e: 0.14, face: "nucleo" }];
var T = S.reduce(function (na, oa) { return na + (+oa.e); }, 0), U = 40, V = (G - U) / 2, W = 4.5, X = 33.5, Y = "";
var Z = S.map(function (na) { return Math.max(1.5, (+na.e) / T * U); }), _ = Z.reduce(function (na, oa) { return na + oa; }, 0);
Z = Z.map(function (na) { return na * U / _; });
S.forEach(function (na, oa) {
var pa = Z[oa], qa = na.face === "nucleo";
Y += '<rect x="' + V.toFixed(1) + '" y="' + W + '" width="' + pa.toFixed(1) + '" height="' + (X - W) + '"' + (qa ? ' class="bfv-kf" fill-opacity=".14"' : ' fill="currentColor" fill-opacity=".10"') + "/>";
if (qa) Y += J(V, W, V + pa, X, 4);
V += pa;
});
Y += '<path d="M' + ((G - U) / 2) + " " + W + "H" + ((G + U) / 2) + "M" + ((G - U) / 2) + " " + X + "H" + ((G + U) / 2) + '"/>';
return I(Y, o(T) + " cm");
}
if (P.ferr === "piso") {
var $ = +R("espessuraLaje", P.tipoLaje); if (!($ > 0)) $ = 0.12;
var aa = Math.max(4, Math.min(20, $ * 110)), ba = 14.5;
return I('<rect x="6.5" y="' + ba + '" width="51" height="' + aa.toFixed(1) + '" class="bfv-kf" fill-opacity=".14"/>' + J(6.5, ba, 57.5, ba + aa, 4) +
'<path stroke-dasharray="2 1.5" d="M4 ' + (ba - 4) + 'H60"/>', o($) + " cm");
}
if (P.ferr === "pilar" || P.ferr === "viga") {
var ca = P.perfil || {}, da = +ca.b, ea = +ca.h, fa = ca.forma === "circ" && +ca.d > 0;
if (fa) { var ga = 14; return I('<circle cx="32" cy="18" r="' + ga + '" class="bfv-k bfv-kf" fill-opacity=".14"/>', "Ø" + o(+ca.d)); }
if (!(da > 0)) da = 0.2; if (!(ea > 0)) ea = P.ferr === "viga" ? 0.4 : 0.2;
var ha = 28 / Math.max(da, ea), ia = Math.max(4, da * ha), ja = Math.max(4, ea * ha), ka = 32 - ia / 2, la = 18 - ja / 2;
return I('<rect x="' + ka.toFixed(1) + '" y="' + la.toFixed(1) + '" width="' + ia.toFixed(1) + '" height="' + ja.toFixed(1) + '" class="bfv-k bfv-kf" fill-opacity=".14"/>' +
J(ka, la, ka + ia, la + ja, 4), o(da) + "×" + o(ea));
}
if (P.famId) {
var ma = R("iconeFamilia", P.famId, P.tipoId);
if (ma && /^data:image\//.test(j(ma))) return '<img class="bfv-img" alt="" src="' + m(ma) + '">';
}
return "";
}
function L(P, Q) {
P = l(P); Q = Q || {}; if (!P) return null;
function R(_, $, aa, ba) { try { return typeof Q[_] === "function" ? Q[_]($, aa, ba) : null; } catch (ca) { return null; } }
if (P.famId) {
var S = j(R("categoriaFamilia", P.famId)), T = f[S] || (g.indexOf(S) >= 0 ? "componente" : "");
if (!T) return null;
var U = { ferr: T, famId: P.famId, tipoId: P.tipoId != null ? j(P.tipoId) : "", cat: T };
if (T !== "componente") { var V = R("peitoril", P.famId, P.tipoId, P.inst || {}); if (k(+V) && V !== null) U.peitoril = +V; }
return p(U);
}
if (P.tipo === "parede") {
var W = l(P.tipoParede), X = W && W.id && R("tipoParedeExiste", W.id) ? W.id : "";
return p({ ferr: "parede", tipoParede: X, linhaLoc: P.linhaLoc || "eixo" });
}
if (P.tipo === "laje") {
var Y = l(P.tipoLaje), Z = Y && Y.id && R("tipoLajeExiste", Y.id) ? Y.id : "";
return p({ ferr: "piso", tipoLaje: Z });
}
if (P.tipo === "pilar" || P.tipo === "viga") {
if (!l(P.perfil)) return p({ ferr: P.tipo });
return p({ ferr: P.tipo, perfil: P.perfil, material: P.material });
}
return null;
}
function M(P, Q) {
P = P || {}; Q = Q || {};
if (!P.altKey || P.metaKey || P.shiftKey || (P.button != null && P.button !== 0) || P.pointerType === "touch" || Q.tracando) return null;
return P.ctrlKey ? "aplicar" : "captar";
}
function N(P, Q) {
var R = (Array.isArray(P) ? P : []).filter(function (W) { return W && W.id != null && k(+W.elevacao); });
var S = R.filter(function (W) { return String(W.id) === String(Q); })[0]; if (!S) return null;
var T = null, U = null;
R.forEach(function (W) {
if (String(W.id) === String(Q)) return;
if (+W.elevacao < +S.elevacao && (!T || +W.elevacao > +T.elevacao)) T = W;
if (+W.elevacao > +S.elevacao && (!U || +W.elevacao < +U.elevacao)) U = W;
});
var V = T || U;
return V ? String(V.id) : null;
}
var O = {
PREFIXO: b, RECENTES_MAX: c, FAVORITOS_MAX: d, COM_TIPO: e, COMPONENTE: g,
sanear: p, assinatura: q, vazio: s, sanearDoc: t, chave: u, ler: v, gravar: w,
guardar: x, remover: y, renomear: z, usar: A, daFerramenta: B,
temListaEmLista: C, temLista: D,
nome: E, detalhe: F, miniatura: K,
receitaDoElemento: L, gesto: M, nivelSubjacente: N,
temGaleria: function (P) { return !!e[P]; }
};
a.BimFavoritos = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
