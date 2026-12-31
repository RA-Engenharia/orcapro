/*RA:c78048df8661b7328739d8be5920f6f2:36184dbf4f41abc1afcb687801bdffb0*/
(function (a) {
"use strict";
var b = "img/fam-fotos/";
function c(z) { return Array.isArray(z) ? z : []; }
function d(z) { return z == null ? "" : String(z); }
function e(z, A) {
if (a[z]) return a[z];
if (typeof require === "function") { try { return require(A); } catch (B) { } }
return null;
}
function f() { return e("FamFotosDados", "./famfotosdados.js") || { itens: [] }; }
var g = null;
function h() {
if (g) return g;
g = { fam: {}, peca: {}, id: {} };
c(f().itens).forEach(function (z) {
g.id[z.id] = z;
if (z.fam) (g.fam[z.fam] = g.fam[z.fam] || []).push(z); else if (z.peca) g.peca[z.peca] = z;
});
return g;
}
function i() { g = null; }
function j(z) { z = d(z); return (z.normalize ? z.normalize("NFD").replace(/[̀-ͯ]/g, "") : z).toLowerCase(); }
function k(z, A) {
var B = j(z), C = j(A);
if (!B || /^\((sem|generico)/.test(B)) return true;
return B.indexOf(C.split(" ")[0]) >= 0 || C.indexOf(B) >= 0;
}
function l(z, A) {
if (!A) return true;
var B = A.valores || {}, C = d(A.nome);
if (!k(B.Fabricante, z.fabricante)) return false;
if (!C) return true;
if (z.so && !new RegExp(z.so, "i").test(C)) return false;
return !(z.fora && new RegExp(z.fora, "i").test(C));
}
function m(z, A) { return c(z.cod).some(function (B) { return d(B) === A; }); }
function n(z, A) {
if (!A) return z[0] || null;
var B = d(A.valores && A.valores.Codigo), C, D;
for (C = 0; B && C < z.length; C++) { D = z[C]; if (D.cod && m(D, B) && k(A.valores.Fabricante, D.fabricante)) return D; }
for (C = 0; C < z.length; C++) { D = z[C]; if (!D.cod && l(D, A)) return D; }
return null;
}
function o(z) {
return { id: z.id, foto: b + z.id + ".webp", fabricante: z.fabricante, produto: z.produto, doc: z.doc, url: z.url,
pag: z.pag == null ? null : z.pag, ambiente: !!z.ambiente };
}
function p(z, A) {
var B = h(), C = d(z);
var D = Object.prototype.hasOwnProperty.call(B.fam, C) ? n(B.fam[C], A) : null;
return D ? o(D) : null;
}
function q(z, A, B) {
var C = (A && A.valores) || {}; if (C[B] != null && C[B] !== "") return C[B];
var D = c(z && z.parametros).filter(function (E) { return E && E.nome === B; })[0];
return D ? D.valor : undefined;
}
function r(z, A) {
if (!z || !z.id) return null;
var B = p(z.id, A); if (B) return B;
var C = e("HidGaleria", "./hidgaleria.js"); if (!C || !C.foto) return null;
var D = null;
try { D = C.foto({ famId: z.id, fabricante: q(z, A, "Fabricante"), codigo: q(z, A, "Codigo") }); } catch (E) { D = null; }
if (!D || !D.foto || D.famFoto) return null;
return { id: "", foto: D.foto, fabricante: D.fabricante, produto: D.titulo || d(z.nome), doc: "", url: "", pag: null, ambiente: false, texto: D.origem };
}
function s(z) {
if (z.aco) return "aco:" + z.aco;
if (z.variante) return "acessorio:" + z.tipo + ":" + z.variante;
if (!z.material) return "";
return z.tipo === "tubo" ? "tubo:" + z.material : "conexao:" + z.tipo + ":" + z.material;
}
function t(z) {
if (!z) return null;
var A = h(), B = s(z);
var C = B && Object.prototype.hasOwnProperty.call(A.peca, B) ? A.peca[B] : null;
if (!C || (z.fabricante && !k(z.fabricante, C.fabricante))) return null;
return o(C);
}
function u(z, A) {
if (!p(z) && !/^hid-/.test(d(z))) return null;
var B = null, C = null, D = a.FamiliaUI;
try { B = D && D.obter ? D.obter(z) : null; } catch (F) { B = null; }
if (!B) { var E = a.FamiliasRA; try { B = E && E.obter ? E.obter(z, true) : null; } catch (F) { B = null; } }
c(B && B.tipos).forEach(function (F) { if (F && d(F.id) === d(A)) C = F; });
return B ? r(B, C) : p(z, C);
}
function v(z) {
if (!z) return ""; if (z.texto) return z.texto;
var A = d(z.doc), B = d(z.fabricante);
return (A.indexOf(B + ",") === 0 ? A : B + ", " + A) + (z.pag ? ", p. " + z.pag : "") + (z.ambiente ? " (foto em ambiente)" : "");
}
function w(z) { return z ? "Foto: " + v(z) : ""; }
function x(z) {
var A = d(z), B = A.indexOf(b); if (B < 0) return null;
var C = A.slice(B + b.length).replace(/\.webp.*$/, ""), D = h();
return Object.prototype.hasOwnProperty.call(D.id, C) ? o(D.id[C]) : null;
}
var y = { PASTA: b, de: p, doTipo: r, daPeca: t, naTela: u, origem: v, dica: w, porSrc: x, reiniciar: i,
itens: function () { return c(f().itens); } };
a.FamFotos = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
