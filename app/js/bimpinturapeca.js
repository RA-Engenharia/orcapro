/*RA:a405e5add28f9348e9fe5106e70bb288:43a4f7753bc4f6e1f5678313825bfd9a*/
(function (a) {
"use strict";
function b(ha, ia) {
if (a[ha]) return a[ha];
if (typeof require === "function") { try { return require(ia); } catch (ja) { } }
return null;
}
function c() { return b("BimTextura", "./bimtextura.js"); }
function d() { return b("BimMetalAcab", "./metalacab.js"); }
function e() { return b("BimPintarCat", "./bimpintarcat.js"); }
function f(ha) { return ha == null ? "" : String(ha); }
function g(ha) { return Array.isArray(ha) ? ha : []; }
function h(ha) { ha = f(ha).toLowerCase(); return (ha.normalize ? ha.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : ha).replace(/\s+/g, " ").trim(); }
function i(ha) { return ha <= 0.04045 ? ha / 12.92 : Math.pow((ha + 0.055) / 1.055, 2.4); }
function j(ha) { ha = ha < 0 ? 0 : (ha > 1 ? 1 : ha); return ha <= 0.0031308 ? ha * 12.92 : 1.055 * Math.pow(ha, 1 / 2.4) - 0.055; }
function k(ha) { var ia = parseInt(f(ha).slice(1), 16); return [(ia >> 16 & 255) / 255, (ia >> 8 & 255) / 255, (ia & 255) / 255]; }
function l(ha) { return "#" + ha.map(function (ia) { var ja = Math.round(Math.max(0, Math.min(1, ia)) * 255).toString(16); return ja.length < 2 ? "0" + ja : ja; }).join(""); }
function m(ha) { return /^#[0-9a-f]{6}$/i.test(f(ha)); }
var n = "Pintura_peca", o = "*";
var p = [
{ id: "fosco", nome: "Fosco", cc: 0.25, ccr: 0.62, rug: 0.78 },
{ id: "acetinado", nome: "Acetinado", cc: 0.6, ccr: 0.36, rug: 0.56 },
{ id: "semibrilho", nome: "Semibrilho", cc: 0.85, ccr: 0.2, rug: 0.42 },
{ id: "brilhante", nome: "Brilhante", cc: 1, ccr: 0.07, rug: 0.3 }
];
var q = [
{ id: "incolor", nome: "incolor", alvo: "#b98a58", forca: 0 },
{ id: "mel", nome: "mel", alvo: "#a8703a", forca: 0.72 },
{ id: "cerejeira", nome: "cerejeira", alvo: "#96563a", forca: 0.78 },
{ id: "avermelhado", nome: "avermelhado", alvo: "#7c3a28", forca: 0.85 },
{ id: "mogno", nome: "mogno", alvo: "#5f2a1f", forca: 0.88 },
{ id: "nogueira", nome: "nogueira", alvo: "#5f3d24", forca: 0.85 },
{ id: "imbuia", nome: "imbuia", alvo: "#4a2b18", forca: 0.9 },
{ id: "tabaco", nome: "tabaco", alvo: "#3a2216", forca: 0.9 },
{ id: "ebano", nome: "ébano", alvo: "#1f1713", forca: 0.94 }
];
var r = [
{ id: "verniz", nome: "Verniz", classes: ["madeira"], paleta: "tons", veio: true, pele: "pincel", forca: 0.06, brilhos: ["fosco", "acetinado", "semibrilho", "brilhante"], padrao: ["mogno", "brilhante"], dica: "A madeira continua aparecendo, com o tom e o brilho do verniz" },
{ id: "stain", nome: "Stain", classes: ["madeira"], paleta: "tons", veio: true, pele: "", forca: 0, brilhos: ["fosco", "acetinado"], padrao: ["nogueira", "fosco"], dica: "Impregna a madeira e não forma película: tom sem brilho de filme" },
{ id: "laca", nome: "Laca", classes: ["madeira"], paleta: "cartela", pele: "laranja", forca: 0.03, brilhos: ["fosco", "acetinado", "semibrilho", "brilhante"], padrao: ["C01", "acetinado"], dica: "Pintura de móvel, lisa e sem veio" },
{ id: "eletro", nome: "Pintura eletrostática", curto: "Eletrostática", classes: ["metal"], paleta: "ral", pele: "laranja", forca: 0.1, brilhos: ["fosco", "acetinado", "semibrilho", "brilhante"], padrao: ["9005", "fosco"], dica: "Tinta em pó curada em estufa: portão, esquadria, pé de mesa" },
{ id: "esmalte", nome: "Esmalte sintético", curto: "Esmalte", classes: ["madeira", "metal"], paleta: "cartela", pele: "pincel", forca: 0.16, brilhos: ["fosco", "acetinado", "semibrilho", "brilhante"], padrao: ["C20", "brilhante"], dica: "Tinta de pincel ou rolo para madeira e ferro" },
{ id: "acrilica", nome: "Tinta acrílica", classes: ["alvenaria"], paleta: "cartela", pele: "rolo", forca: 0.2, brilhos: ["fosco", "acetinado", "semibrilho"], padrao: ["C02", "fosco"], dica: "Tinta de parede" },
{ id: "textura", nome: "Textura acrílica", classes: ["alvenaria"], paleta: "cartela", pele: "textura", forca: 0.55, brilhos: ["fosco"], padrao: ["C06", "fosco"], dica: "Massa com relevo, para muro e fachada" }
];
function s(ha, ia) { for (var ja = 0; ja < ha.length; ja++) if (ha[ja].id === ia) return ha[ja]; return null; }
function t(ha) { return s(r, ha); }
function u(ha) { return s(p, ha); }
function v(ha) {
var ia = t(ha); if (!ia) return [];
if (ia.paleta === "tons") return q.map(function (ja) { return { id: ja.id, nome: ja.nome, cor: ja.alvo }; });
if (ia.paleta === "ral") return g(d() && d().RAL).map(function (ja) { return { id: ja.ral, nome: "RAL " + ja.ral + " " + ja.nome, cor: ja.hex }; });
return g(e() && e().CARTELA).map(function (ja) { return { id: ja[0], nome: ja[1], cor: ja[2] }; });
}
function w(ha, ia) {
if (m(ia)) return ha.paleta === "tons" ? null : { id: ia.toLowerCase(), nome: "cor " + ia.toLowerCase(), cor: ia.toLowerCase() };
return s(v(ha.id), ia);
}
var x = /vidro|espelho|tecido|couro|linho|louca|acrilico|tela |borracha|pneu|sombra|agua|difusor|quartzo|marmore|granito|palha|rattan|colchao|roupa|manta|folha|flor|grama|terra|lampada|etiqueta|plastico|pvc|porcelanato|azulejo|gravac/;
function y(ha) {
var ia = h(ha); if (!ia || / sobre /.test(ia) || x.test(ia)) return "";
if (/madeira|\bmdf\b|\bmdp\b|\blaca\b|ripado|compensado|nogueira|freijo|carvalho/.test(ia)) return "madeira";
if (/metal|\baco\b|aluminio|ferro|\binox\b|latao|cobre|galvaniz|serralheria/.test(ia)) return "metal";
if (/tijolo|reboco|concreto|cimento|alvenaria|bloco/.test(ia)) return "alvenaria";
return "";
}
function z(ha) { return y(ha) === "madeira" && !!A(ha); }
function A(ha) {
var ia = c(), ja, ka; if (!ia || !ia.escolher) return "";
try { ja = ia.escolher([{ n: ha }], { alfa: 1, dic: "v2" }); } catch (la) { return ""; }
ka = ja && ja.slug && ia.BIB[ja.slug]; return ka && ka.cat === "madeira" ? ja.slug : "";
}
function B(ha, ia) {
var ja = ia == null || z(ia);
return r.filter(function (ka) { return ka.classes.indexOf(ha) >= 0 && (!ka.veio || ja); });
}
function C(ha) { var ia = f(ha).split("."); return ia.length === 3 ? { acab: ia[0], cor: ia[1], brilho: ia[2] } : null; }
function D(ha) {
var ia = C(ha), ja = ia && t(ia.acab); if (!ja || ja.brilhos.indexOf(ia.brilho) < 0) return false;
return !!w(ja, ia.cor);
}
function E(ha, ia, ja) { var ka = ha + "." + ia + "." + ja; return D(ka) ? ka : ""; }
function F(ha, ia) { var ja = C(ha), ka = y(ia); return D(ha) && !!ka && B(ka, ia).some(function (la) { return la.id === ja.acab; }); }
function G(ha) {
var ia = {};
f(ha).split(";").forEach(function (ja) { var ka = ja.lastIndexOf("="); if (ka > 0 && D(ja.slice(ka + 1))) ia[h(ja.slice(0, ka))] = ja.slice(ka + 1); });
return ia;
}
function H(ha) {
return Object.keys(ha || {}).sort().filter(function (ia) { return ia && !/[;=]/.test(ia) && D(ha[ia]); }).map(function (ia) { return h(ia) + "=" + ha[ia]; }).join(";");
}
function I(ha, ia, ja, ka) {
var la = G(ha), ma = h(ia);
if (ia === o) {
if (!ja) return "";
g(ka).forEach(function (oa) { if (F(ja, oa)) la[h(oa)] = ja; });
if (!g(ka).length) la[o] = ja;
} else if (ja) la[ma] = ja;
else {
delete la[ma];
if (la[o]) { var na = la[o]; delete la[o]; g(ka).forEach(function (oa) { if (h(oa) !== ma && !la[h(oa)] && F(na, oa)) la[h(oa)] = na; }); }
}
return H(la);
}
function J(ha, ia) {
var ja = ha[h(ia)] || ha[o]; return ja && F(ja, ia) ? ja : "";
}
function K(ha) { var ia = C(ha), ja = ia && t(ia.acab), ka = ja && w(ja, ia.cor); return ka ? ja.nome + " " + ka.nome + ", " + u(ia.brilho).nome.toLowerCase() : ""; }
function L(ha, ia) { var ja = K(ia); return ja ? ja + ", sobre " + f(ha).trim() : f(ha); }
var M = null;
function N() {
if (M && M.n === g(e() && e().CARTELA).length + g(d() && d().RAL).length) return M;
M = { n: g(e() && e().CARTELA).length + g(d() && d().RAL).length, m: {} };
r.forEach(function (ha) { v(ha.id).forEach(function (ia) { M.m[h(ha.nome + " " + ia.nome)] = [ha.id, ia.id]; }); });
return M;
}
function O(ha) {
var ia = /^(.+), (fosco|acetinado|semibrilho|brilhante), sobre (.+)$/i.exec(f(ha).trim()); if (!ia) return null;
var ja = /^(.+) cor (#[0-9a-f]{6})$/i.exec(ia[1]), ka = null;
if (ja) r.forEach(function (ma) { if (h(ma.nome) === h(ja[1])) ka = [ma.id, ja[2].toLowerCase()]; }); else ka = N().m[h(ia[1])];
var la = ka ? E(ka[0], ka[1], ia[2].toLowerCase()) : ""; return la ? { cod: la, base: ia[3] } : null;
}
var P = { madeira_macica: 1, madeira_macica_avermelhada: 1, madeira_nogueira: 1, madeira_clara_freijo: 1, madeira_deck: 1, forro_madeira_lambri: 1, pvc_amadeirado_caramelo: 1 };
var Q = {};
function R(ha) {
var ia = f(ha); if (ia.indexOf(", sobre ") < 0) return null;
if (Q[ia]) return Q[ia];
var ja = O(ia); if (!ja) return null;
var ka = C(ja.cod), la = t(ka.acab), ma = u(ka.brilho), na = w(la, ka.cor);
var oa = { id: "pp:" + h(ia), rotulo: ia, grupo: "peca", cor: na.cor, slug: "pintura_lisa", m: 1, rug: ma.rug, met: 0, cc: ma.cc, ccr: ma.ccr, pele: la.pele, peleForca: la.forca, pintura: ja.cod, base: ja.base, servico: la.nome };
if (la.veio) {
var pa = A(ja.base) || "madeira_clara_freijo", qa = c() && c().BIB[pa], ra = s(q, ka.cor), sa = qa ? qa.media : k("#a78364"), ta = k(ra.alvo), ua = [];
if (oa.pele === "pincel" && P[pa]) oa.pele = "pincel_deitado";
oa.slug = pa; oa.m = qa ? qa.m : 1; oa.veio = true;
oa.tom = [0, 1, 2].map(function (ya) { return [0.9, 0.82, 0.7][ya] * (1 - ra.forca) + i(ta[ya]) / Math.max(i(sa[ya]), 0.003) * ra.forca; });
var va = Math.max(oa.tom[0], oa.tom[1], oa.tom[2]) / 1.7; if (va > 1) oa.tom = oa.tom.map(function (ya) { return ya / va; });
ua = oa.tom.map(function (ya, za) { return j(i(sa[za]) * ya); });
oa.cor = l(ua);
var wa = ua.map(function (ya, za) { return ya / Math.max(sa[za], 0.05); }), xa = Math.max(1, wa[0], wa[1], wa[2]);
oa.amostra = l(wa.map(function (ya) { return ya / xa; }));
if (la.id === "stain") { oa.cc = ka.brilho === "acetinado" ? 0.2 : 0; oa.ccr = 0.5; oa.rug = ka.brilho === "acetinado" ? 0.6 : 0.85; }
oa.relevo = la.id === "stain" || (qa && qa.corte) ? 1 : { fosco: 0.7, acetinado: 0.5, semibrilho: 0.38, brilhante: 0.28 }[ka.brilho];
}
if (la.id === "textura") { oa.cc = 0; oa.rug = 0.95; }
if (la.id === "acrilica") { oa.cc = { fosco: 0, acetinado: 0.15, semibrilho: 0.4 }[ka.brilho]; }
return (Q[ia] = oa);
}
function S(ha, ia) {
var ja = R(ha); if (!ja || !ia || !ia.parametros) return null;
var ka = ia.parametros(ja.veio ? "madeira_envernizada" : (ja.met ? "aco_pintado" : "reboco_pintado_acetinado"), { cor: null, nome: "" }); if (!ka) return null;
var la = k(ja.cor);
ka.cor = la.map(i); ka.corSrgb = la; ka.origemCor = "projeto"; ka.rugosidade = ja.rug; ka.metalicidade = 0; ka.transmissao = 0; ka.ior = 1.5;
ka.clearcoat = ja.cc; ka.clearcoatRugosidade = ja.ccr; ka.sheen = 0; ka.nome = ja.rotulo; ka.projeto = ja.id; ka.pintada = !ja.veio;
if (ja.veio) { ka.textura = { tipo: "cc0", slug: ja.slug }; ka.relevo = 0.5 * ja.relevo; } else { ka.textura = null; ka.relevo = 0; }
return ka;
}
function T(ha, ia) {
var ja = G(ia), ka = {}, la = [];
g(ha).forEach(function (ma) {
if (!ma || ma.marca) return;
var na = ma.materialOriginal || ma.material, oa = h(na), pa = y(na); if (!pa || ka[oa]) return; ka[oa] = 1;
var qa = J(ja, na); la.push({ material: na, classe: pa, veio: z(na), cod: qa, rotulo: K(qa) });
});
return la;
}
function U(ha, ia, ja) {
var ka = G(ia); if (!Object.keys(ka).length) return ha;
return g(ha).map(function (la) {
var ma = la && !la.marca && !la.materialOriginal ? J(ka, la.material) : ""; if (!ma) return la;
var na = {}, oa; for (oa in la) na[oa] = la[oa];
na.materialOriginal = la.material; na.material = L((ja && ja(la)) || la.material, ma);
delete na.cor; delete na.transparencia; return na;
});
}
function V(ha, ia) { var ja = G(ia), ka = {}; g(ha).forEach(function (la) { var ma = J(ja, la); if (ma) ka[la] = L(la, ma); }); return ka; }
var W = { madeira: ["verniz", "stain", "laca", "esmalte"], metal: ["eletro", "esmalte"] };
function X(ha) { return ha.charAt(0).toUpperCase() + ha.slice(1); }
function Y(ha, ia) { var ja = t(ha); return !ja ? "" : (ja.brilhos.indexOf(ia) >= 0 ? ia : (ia === "brilhante" || ia === "semibrilho" ? ja.brilhos[ja.brilhos.length - 1] : ja.padrao[1])); }
function Z(ha) {
var ia = C(ha), ja = D(ha) && t(ia.acab), ka = ja && w(ja, ia.cor); if (!ka) return null;
if (ja.classes[0] === "alvenaria") return { id: "pp:" + ha, cod: ha, nome: X(K(ha)), material: L("alvenaria", ha), curto: X(m(ia.cor) ? ia.cor : ka.nome), sub: ja.nome, grupoId: "tintas", cor: ka.cor, codigo: "", aOrcar: true, classes: ja.classes, bola: ja.id === "textura" ? "_rugoso" : "_liso" };
return { id: "pp:" + ha, pintura: ha, nome: X(K(ha)), material: X(K(ha)), curto: X(m(ia.cor) ? ia.cor : ka.nome), sub: ja.nome, dica: ja.dica, grupoId: "peca", cor: ka.cor, codigo: "", aOrcar: true, classes: ja.classes, cod: ha,
bola: ja.veio ? "p-" + ja.id + "-" + ka.id + "-" + ia.brilho : "_b-" + ia.brilho };
}
function _(ha, ia) { return v(ha).map(function (ja) { return Z(E(ha, ja.id, Y(ha, ia))); }); }
function $(ha) { return f(ha).indexOf("pp:") === 0 ? Z(f(ha).slice(3)) : null; }
function aa(ha, ia) {
var ja = h(ha).split(" ").filter(Boolean), ka = {}, la = []; if (!ja.length) return la;
[].concat(W.madeira, W.metal).forEach(function (ma) {
if (ka[ma]) return; ka[ma] = 1; var na = t(ma).classes.join(" ") + (t(ma).classes[0] === "madeira" ? " movel porta" : " portao grade");
_(ma, ia).forEach(function (oa) { var pa = h(oa.nome + " " + na); if (ja.every(function (qa) { return pa.indexOf(qa) >= 0; })) la.push(oa); });
});
return la;
}
function ba(ha, ia) { var ja = new Float32Array(ha * ha), ka, la = ia * 7919 + 13; for (ka = 0; ka < ja.length; ka++) { la = (la * 1103515245 + 12345) & 0x7fffffff; ja[ka] = (la >> 8 & 0xffff) / 65535; } return ja; }
function ca(ha) { return ha * ha * (3 - 2 * ha); }
function da(ha, ia, ja, ka, la, ma) {
var na = Math.max(ja, ka), oa = ba(na, ma), pa, qa, ra, sa, ta, ua, va, wa, xa, ya, za = 0;
for (qa = 0; qa < ia; qa++) {
sa = qa / ia * ka; ua = Math.floor(sa); wa = ca(sa - ua);
for (pa = 0; pa < ia; pa++) {
ra = pa / ia * ja; ta = Math.floor(ra); va = ca(ra - ta);
xa = oa[ua * na + ta] * (1 - va) + oa[ua * na + (ta + 1) % ja] * va; ya = oa[((ua + 1) % ka) * na + ta] * (1 - va) + oa[((ua + 1) % ka) * na + (ta + 1) % ja] * va;
ha[za++] += (xa * (1 - wa) + ya * wa - 0.5) * la;
}
}
}
var ea = {
laranja: { rel: [[210, 210, 1], [110, 110, 0.9]], bri: [[24, 24, 0.5], [90, 90, 0.5]], inc: 0.9 },
pincel: { rel: [[260, 9, 1], [120, 5, 0.9], [40, 40, 0.25]], bri: [[140, 6, 0.7], [12, 12, 0.5]], inc: 0.8 },
pincel_deitado: { rel: [[9, 260, 1], [5, 120, 0.9], [40, 40, 0.25]], bri: [[6, 140, 0.7], [12, 12, 0.5]], inc: 0.8 },
rolo: { rel: [[240, 240, 1], [130, 130, 1.1], [30, 30, 0.3]], bri: [[20, 20, 0.5], [120, 120, 0.5]], inc: 1.2 },
textura: { rel: [[46, 30, 2.4], [110, 80, 1.1], [300, 300, 0.3]], bri: [[60, 60, 0.6]], inc: 4 }
};
function fa(ha, ia) {
var ja = ea[ha]; if (!ja) return null; ia = ia || 1024;
var ka = new Float32Array(ia * ia), la = new Float32Array(ia * ia), ma = new Uint8Array(ia * ia * 4), na = new Uint8Array(ia * ia * 4), oa, pa, qa, ra, sa, ta, ua = 0;
ja.rel.forEach(function (va, wa) { da(ka, ia, va[0], va[1], va[2], wa + 3); }); ja.bri.forEach(function (va, wa) { da(la, ia, va[0], va[1], va[2], wa + 31); });
for (pa = 0; pa < ia; pa++) for (oa = 0; oa < ia; oa++) {
qa = ua * 4; ra = (ka[pa * ia + (oa + ia - 1) % ia] - ka[pa * ia + (oa + 1) % ia]) * ja.inc; sa = (ka[((pa + ia - 1) % ia) * ia + oa] - ka[((pa + 1) % ia) * ia + oa]) * ja.inc; ta = 1 / Math.sqrt(ra * ra + sa * sa + 1);
ma[qa] = Math.round(127.5 + 127.5 * ra * ta); ma[qa + 1] = Math.round(127.5 + 127.5 * sa * ta); ma[qa + 2] = Math.round(127.5 + 127.5 * ta); ma[qa + 3] = 255;
na[qa] = na[qa + 2] = 255; na[qa + 1] = Math.max(0, Math.min(255, Math.round(215 + 80 * la[ua]))); na[qa + 3] = 255; ua++;
}
return { N: ia, normal: ma, rug: na };
}
var ga = {
PARAM: n, TODAS: o, ACABAMENTOS: r, BRILHOS: p, TONS: q, classe: y, temVeio: z, opcoes: B, cores: v, acab: t,
codigo: E, valido: D, serve: F, partesCod: C, ler: G, escrever: H, mudar: I, rotulo: K, nome: L, deNome: O,
entrada: R, renderDe: S, partes: T, aplicar: U, materiais: V, pele: fa, norm: h,
SECOES: W, brilhoDe: Y, item: Z, itens: _, deId: $, pesquisar: aa
};
if (typeof module !== "undefined" && module.exports) module.exports = ga;
a.BimPinturaPeca = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
