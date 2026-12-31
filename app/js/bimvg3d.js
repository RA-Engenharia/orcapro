/*RA:c3a8c8b5385b8d625162517ad2a290b3:9e43a7ba496daddd387bcc28937b050f*/
(function (a) {
"use strict";
function b(A) { return A && typeof A === "object" && !Array.isArray(A) ? A : {}; }
function c(A) { return A == null ? "" : String(A); }
function d(A) { return A == null ? A : JSON.parse(JSON.stringify(A)); }
var e = /^#[0-9a-fA-F]{6}$/;
var f = /^OST_[A-Za-z0-9_]{1,60}$/;
var g = {
pilares: "OST_StructuralColumns", vigas: "OST_StructuralFraming", contravent: "OST_StructuralFraming", tercas: "OST_StructuralFraming",
lajes: "OST_Floors", pisoind: "OST_Floors", guardacorpos: "OST_StairsRailing", escadas: "OST_Stairs", tanques: "OST_PlumbingEquipment",
fundacoes: "OST_StructuralFoundation", paredes: "OST_Walls", esquadrias: null, ligacoes: "OST_StructConnections",
instalacoes: "OST_PipeCurves", coberturas: "OST_Roofs", parametricos: "OST_GenericModel", outros: "OST_GenericModel"
};
var h = "OST_GenericModel";
function i(A, B, C) {
var D = null;
try { D = C ? C(A) : null; } catch (F) { D = null; }
if (D && D !== h) return D;
var E = B && g[B] ? g[B] : null;
return E || D || h;
}
function j(A, B) {
A = b(A); var C = {}, D = 0;
if (A.visivel === false || A.visivel === true) { C.visivel = A.visivel; D++; }
if (A.meioTom === true || A.meioTom === false) { C.meioTom = A.meioTom; D++; }
var E = c(B ? A.psCor : A.cor);
if (e.test(E)) { C.cor = E.toLowerCase(); D++; }
if (A.transp != null && A.transp !== "") { var F = Math.round(parseFloat(A.transp)); if (F >= 1 && F <= 100) { C.transp = F; D++; } }
return D ? C : null;
}
function k(A, B) {
var C = {}; A = b(A);
Object.keys(A).forEach(function (D) { if (!f.test(D)) return; var E = j(A[D], B); if (E) C[D] = E; });
return C;
}
function l(A) {
A = b(A); var B = k(A.vg), C = A.modeloId ? c(A.modeloId).slice(0, 80) : "";
if (!Object.keys(B).length && !C) return null;
var D = { vg: B }; if (C) D.modeloId = C;
return D;
}
function m(A, B, C) {
var D = b(b(b(A).vg3d)[B]), E = null;
try { E = D.modeloId && C && C.modelo ? C.modelo(A, D.modeloId) : null; } catch (F) { E = null; }
if (E && b(E.campos).vg && E.valores && E.valores.vg !== undefined) return { vg: k(E.valores.vg, true), trav: c(E.nome) || "modelo de vista" };
return { vg: k(D.vg), trav: "" };
}
function n(A) {
var B = {};
Object.keys(b(A)).forEach(function (C) {
var D = b(A[C]), E = {}, F = 0;
if (D.visivel === false) { E.visivel = false; F++; }
if (D.meioTom === true) { E.meioTom = true; F++; }
if (e.test(c(D.cor))) { E.cor = D.cor.toLowerCase(); F++; }
if (D.transp >= 1 && D.transp <= 100) { E.transp = Math.round(D.transp); F++; }
if (F) B[C] = E;
});
return B;
}
function o(A) {
return Object.keys(b(A)).sort().map(function (B) {
var C = A[B]; return B + "=" + (C.visivel === false ? "o" : "") + (C.meioTom ? "m" : "") + (C.cor ? "c" + C.cor : "") + (C.transp ? "t" + C.transp : "");
}).join(";");
}
function p(A) { return o(A); }
function q(A, B) {
A = b(A); B = b(B);
var C = {}; Object.keys(A).forEach(function (D) { C[D] = 1; }); Object.keys(B).forEach(function (D) { C[D] = 1; });
return Object.keys(C).filter(function (D) { return JSON.stringify(A[D] || null) !== JSON.stringify(B[D] || null); }).sort();
}
function r(A) { var B = {}; Object.keys(b(A)).forEach(function (C) { if (A[C].visivel === false) B[C] = 1; }); return B; }
function s(A) { A = c(A).replace("#", ""); return [parseInt(A.substr(0, 2), 16) || 0, parseInt(A.substr(2, 2), 16) || 0, parseInt(A.substr(4, 2), 16) || 0]; }
function t(A) { return "#" + A.map(function (B) { B = Math.max(0, Math.min(255, Math.round(B))); return (B < 16 ? "0" : "") + B.toString(16); }).join(""); }
var u = "#d6d9de";
function v(A) {
var B = s(e.test(c(A)) ? A : "#808080"), C = s(u);
return t(B.map(function (D, E) { var F = D * 0.45 + C[E] * 0.55; return F + (190 - F) * 0.12; }));
}
function w(A, B) {
B = b(B);
var C = e.test(c(B.cor)) ? B.cor : (e.test(c(A)) ? A : "#808080");
return B.meioTom ? v(C) : C.toLowerCase();
}
function x(A, B) {
var C = A == null || !isFinite(+A) ? 1 : +A, D = b(B).transp ? +B.transp : 0;
return Math.max(0, Math.min(1, Math.round(C * (1 - D / 100) * 1000) / 1000));
}
function y(A) { A = b(A); return !!(A.cor || A.meioTom || A.transp); }
var z = {
GRUPO_OST: g, GENERICA: h, CINZA_CLARO: u,
chave: i, normOv: j, normVg: k, normEntrada: l, efetivo: m,
especificacoes: n, assinatura: p, diferencas: q, ocultas: r,
corMeioTom: v, corFinal: w, opacidadeFinal: x, mudaAparencia: y,
clone: d
};
a.BimVG3D = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
