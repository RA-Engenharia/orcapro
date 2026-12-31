/*RA:9d24a6211ff3f8d5f660ab715fd8feb9:fbd34b9b85a37d860800e2fc4736d63e*/
(function (a) {
"use strict";
function b(D, E) {
if (a[D]) return a[D];
if (typeof require === "function") { try { return require(E); } catch (F) {} }
return null;
}
function c(D) { return Array.isArray(D) ? D : []; }
function d(D) { return D == null ? "" : String(D); }
var e = "img/hid-fotos/", f = "--ft";
var g = {
"pvc_soldavel|reducao": ["bucha", "bucha_longa", "luva_reducao"], "pvc_soldavel|bucha": ["bucha", "bucha_longa"], "pvc_soldavel|te": ["te", "te_reducao"],
"pvc_soldavel|joelho90": ["joelho90", "joelho90_reducao"], "pvc_soldavel|luva": ["luva", "luva_reducao"],
"pvc_esgoto|reducao": ["reducao", "bucha"], "pvc_esgoto|te": ["te", "te_reducao"], "pvc_esgoto|juncao": ["juncao", "juncao_reducao"],
"pvc_esgoto|joelho90": ["joelho90", "joelho90_bolsa_curta"], "pvc_esgoto|curva90": ["curva90", "curva90_curta"], "pvc_esgoto|curva45": ["curva45", "curva45_curta"],
"pvc_serie_r|reducao": ["reducao", "bucha"], "pvc_serie_r|te": ["te", "te_reducao"], "pvc_serie_r|juncao": ["juncao", "juncao_reducao"], "pvc_serie_r|curva90": ["curva90_curta", "curva_pe_coluna"],
"ppr|reducao": ["bucha", "luva_reducao"], "ppr|te": ["te", "te_reducao"],
"cpvc|reducao": ["bucha", "bucha_maior"], "cpvc|bucha": ["bucha", "bucha_maior"], "cpvc|te": ["te", "te_reducao"]
};
var h = {
"registro_esfera|soldavel": "registro_esfera:soldavel", "registro_esfera|roscavel": "registro_esfera:roscavel", "registro_esfera|borboleta": "registro_esfera:monobloco_roscavel",
"registro_esfera|desmontavel": "registro_esfera:desmontavel",
"registro_gaveta|bruto": "registro_gaveta:bruto", "registro_gaveta|acabamento": "registro_gaveta:acabamento", "registro_gaveta|europa": "registro_gaveta:europa", "registro_gaveta|soldavel": "registro_gaveta:pvc",
"registro_pressao|bruto": "registro_pressao:bruto", "registro_pressao|acabamento": "registro_pressao:acabamento", "registro_pressao|soldavel": "registro_pressao:soldavel",
"valvula_retencao|bronze": "valvula_retencao:bronze", "valvula_retencao|vertical": "valvula_retencao:vertical", "valvula_retencao|pe_crivo": "valvula_retencao:pe_crivo"
};
var i = { "hid-caixa-sifonada": "caixa_sifonada", "hid-torneira-boia": "torneira_boia", "hid-caixa-gordura": "caixa_gordura", "hid-caixa-inspecao": "caixa_inspecao", "hid-registro-gaveta": "registro_gaveta:acabamento",
"hid-registro-pressao": "registro_pressao:acabamento", "hid-registro-esfera": "registro_esfera:soldavel" };
var j = { "hid-bacia-caixa-acoplada": 1, "hid-bacia-convencional": 1, "hid-lavatorio-coluna": 1, "hid-lavatorio-suspenso": 1, "hid-cuba-apoio": 1, "hid-tanque-lavar": 1,
"hid-mictorio": 1, "hid-torneira": 1, "hid-misturador": 1, "hid-ducha-higienica": 1, "hid-chuveiro": 1 };
var k = null;
function l() { return b("HidFotosDados", "./hidfotosdados.js") || { docs: {}, itens: [] }; }
function m() {
if (k) return k;
k = {}; c(l().itens).forEach(function (D) { k[d(D.mat) + "|" + D.tipo] = D; });
return k;
}
var n = null;
function o(D, E) { return d(D) + "|" + d(E).replace(/\s+/g, " ").trim().toLowerCase(); }
function p(D, E) {
if (!E) return null;
if (!n) {
n = {}; var F = b("HidFotosProd", "./hidfotosprod.js") || {};
c(F.itens).forEach(function (G) { c(G.cods).forEach(function (H) { n[o(G.fam, H)] = G; }); });
}
return n[o(D, E)] || null;
}
function q(D) { var E = D.fam ? b("HidFotosProd", "./hidfotosprod.js") || {} : l(); return (E.docs || {})[D.doc] || {}; }
function r() { k = null; n = null; }
function s(D, E) { return m()[d(D) + "|" + E] || null; }
function t(D) { return d(D).replace(/\s*¼/, " 1/4").replace(/\s*½/, " 1/2").replace(/\s*¾/, " 3/4").replace(/["”]/g, "").replace(/\s+/g, " ").trim(); }
function u(D, E) {
var F = t(D), G = !E || E === "0" ? "" : t(E), H = [];
if (!G && F.indexOf("x") > 0) return [F];
if (G && G !== F) { H.push(F + "x" + G, G + "x" + F, F + "x" + F + "x" + G, F + "x" + G + "x" + F); return H; }
H.push(F, F + "x" + F); return H;
}
function v(D, E, F) { var G = D.cotas || {}, H = D.cod || {}; for (var I = 0; I < E.length; I++) if (G[E[I]] || (!F && H[E[I]])) return E[I]; return null; }
function w(D, E) {
var F = E ? v(D, E) : null, G = q(D);
return { id: D.id, tipo: D.tipo, titulo: D.titulo, figura: D.ic || null, foto: e + D.id + ".jpg", fotoPx: D.foto || null,
desenho: D.des ? e + D.id + "-d.jpg" : null, desenhoPx: D.des || null, corte: D.corte ? e + D.id + "-c.jpg" : null,
chave: F, cab: c(D.cab), cotas: F && D.cotas ? D.cotas[F] || null : null, codigo: F && D.cod ? D.cod[F] || null : null,
todas: D.cotas || {}, codigos: D.cod || {}, dados: c(D.dados), nota: D.nota || "",
fabricante: G.fabricante || "", documento: G.doc || "", url: G.url || "", pagina: D.pag == null ? null : D.pag };
}
function x(D) {
if (!D) return null;
var E = D.dn == null ? null : u(D.dn, D.dn2);
if (D.familia) {
var F = D.codigo ? s("", "produto:" + d(D.codigo).replace(/\D/g, "")) : null;
if (F) return w(F, F.cotas && F.cotas.produto ? ["produto"] : null);
var G = p(D.familia, D.codigo);
if (G) { var H = w(G, null); H.codigo = d(D.codigo); H.exato = true; return H; }
var I = j[D.familia] === 1 ? null : i[D.familia], J = I ? s("", I) : null;
var K = J && (l().docs[J.doc] || {}).fabricante;
if (!J || (D.fabricante && K && d(D.fabricante).toLowerCase().split(" ")[0] !== d(K).toLowerCase().split(" ")[0])) return null;
return w(J, E);
}
var L = h[d(D.tipo) + "|" + d(D.variante)];
if (L) return s("", L) ? w(s("", L), E) : null;
if (D.tipo === "caixa_sifonada") return s("", "caixa_sifonada") ? w(s("", "caixa_sifonada"), [d(D.dn)]) : null;
if (D.tipo === "caixa_inspecao") return d(D.dn) === "tigre" && s("", "caixa_inspecao") ? w(s("", "caixa_inspecao"), null) : null;
var M = d(D.material), N = g[M + "|" + D.tipo] || [D.tipo], O = null, P, Q;
for (var R = 0; R < 2; R++) for (P = 0; P < N.length; P++) {
Q = s(M, N[P]); if (!Q) continue;
if (!O) O = Q;
if (E && v(Q, E, R === 0)) return w(Q, E);
}
return O ? w(O, null) : null;
}
function y(D, E) {
if (!D) return null;
if (D.familia) return x({ familia: D.familia, codigo: D.codigo });
return x({ material: D.material, tipo: D.tipo, variante: D.variante, dn: D.chave != null ? D.chave : D.dn, dn2: E });
}
function z(D) { var E = y(D); return E ? E.figura : null; }
function A(D) { return d(D).slice(-f.length) === f; }
function B(D) { return D ? D.fabricante + ", " + D.documento + (D.pagina ? ", p. " + D.pagina : "") : ""; }
var C = { daPeca: x, daFicha: y, figura: z, ehFoto: A, origem: B, reiniciar: r, PASTA: e, itens: function () { return c(l().itens); }, docs: function () { return l().docs; } };
a.HidFotos = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
