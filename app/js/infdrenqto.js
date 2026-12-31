/*RA:f03273a8e31dce67cc392c9ab92b568b:8ea2d6717fe9b9af67cddb38ac1150de*/
(function (a) {
"use strict";
function b(n, o) { if (n == null || n === "") return o; var p = Number(n); return isFinite(p) ? p : o; }
function c(n) { return Array.isArray(n) ? n : []; }
function d(n) { return Math.round(n * 1000) / 1000; }
function e() { return a.InfEsgotoQto || (typeof require === "function" ? require("./infesgotoqto.js") : null); }
function f() { return a.BimTerreno || (typeof require === "function" ? (function () { try { return require("./bimterreno.js"); } catch (n) { return null; } })() : null); }
var g = [[/Tubo de esgoto/, "Tubo de drenagem pluvial"], [/Poco de visita \(PV\)/, "Poco de visita (PV) de drenagem"], [/Escavacao de vala/, "Escavacao de vala de galeria pluvial"], [/Reaterro de vala/, "Reaterro de vala de galeria pluvial"]];
function h(n) { g.forEach(function (o) { n.descricao = n.descricao.replace(o[0], o[1]); }); return n; }
function i(n, o, p) {
p = p || {}; var q = [], r = [], s = Math.max(0, b(p.espParede, 0)), t = c(p.bocas);
if (!n || !n.ok) return { itens: [], pendencias: ["Sem calculo da galeria: calcule antes de levantar quantitativos."], vala: null };
var u = n.listaTrechos.filter(function (F) { return F.forma === "retangular"; }), v = 0;
var w = n.listaNos.filter(function (F) { return F.tipo !== "bl" && F.tipo !== "cl"; });
var x = n.listaTrechos.map(function (F) { if (F.forma !== "retangular") return F; var G = Object.assign({}, F); G.diam = F.B * 1000; G.material = "celula"; return G; });
var y = e().quantitativos(Object.assign({}, n, { listaNos: w, listaTrechos: x }), o, p);
var z = {};
y.itens.forEach(function (F) {
if (/^tubo:celula:/.test(F.chave)) return;
h(F); if (/^tubo:/.test(F.chave)) F.chave = F.chave.replace(/^tubo:/, "galeria:"); r.push(F); z[F.chave] = F;
});
q = q.concat(y.pendencias);
var A = {};
u.forEach(function (F) {
var G = "celula:" + F.B + "x" + (F.diam / 1000); A[G] = A[G] || { chave: G, descricao: "Galeria celular de concreto " + F.B + " m x " + F.diam / 1000 + " m (interna)", un: "M", qtd: 0, B: F.B, H: F.diam / 1000 };
A[G].qtd += F.comp; v += F.comp * (Math.PI * F.B * F.B / 4 - (F.B + 2 * s) * (F.diam / 1000 + 2 * s));
if (s > 0) { var H = "celula:concreto"; z[H] = z[H] || { chave: H, descricao: "Concreto das paredes e laje da galeria celular (volume)", un: "M3", qtd: 0 }; z[H].qtd += ((F.B + 2 * s) * (F.diam / 1000 + 2 * s) - F.B * F.diam / 1000) * F.comp; }
});
Object.keys(A).forEach(function (F) { r.push(A[F]); });
if (u.length && !(s > 0)) q.push("Ha galeria celular: informar a espessura das paredes (m) para o concreto e o reaterro corretos.");
if (z["celula:concreto"]) r.push(z["celula:concreto"]);
if (u.length && z["reaterro:vala"]) z["reaterro:vala"].qtd = Math.max(0, z["reaterro:vala"].qtd + v);
var B = n.listaNos.filter(function (F) { return F.tipo === "cl"; }).length; if (B) r.push({ chave: "caixa-ligacao", descricao: "Caixa de ligacao de galeria pluvial", un: "UN", qtd: B });
var C = {}; t.forEach(function (F) { var G = "boca-lobo:" + (F.tipo || "guia") + (F.L ? ":L" + String(F.L).replace(".", ",") : ""); C[G] = C[G] || { chave: G, descricao: "Boca de lobo " + (F.tipo === "grelha" ? "com grelha" : F.tipo === "combinada" ? "combinada (guia e grelha)" : "com abertura na guia") + (F.L ? ", comprimento " + String(F.L).replace(".", ",") + " m" : ""), un: "UN", qtd: 0, tipo: F.tipo || "guia" }; C[G].qtd += 1; });
Object.keys(C).forEach(function (F) { r.push(C[F]); });
var D = n.listaNos.filter(function (F) { return F.tipo === "bl"; }).length; if (D && !t.length) { r.push({ chave: "boca-lobo", descricao: "Boca de lobo (no da galeria; tipo e comprimento nao informados)", un: "UN", qtd: D }); q.push("Ha nos de boca de lobo sem a lista de bocas: informar tipo e comprimento."); }
if (t.length && !n.listaTrechos.some(function (F) { return F.ramal; })) q.push("Os ramais das bocas de lobo ate o PV nao estao na galeria: modelar como trechos (ramal: true) ou informar o comprimento medio para quantificar.");
var E = p.detencao; if (E) {
if (b(E.volumeUtil, null) != null) r.push({ chave: "detencao:volume", descricao: "Reservatorio de detencao: volume util (informativo)", un: "M3", qtd: b(E.volumeUtil, 0), informativo: true });
if (b(E.escavacao, null) != null) r.push({ chave: "detencao:escavacao", descricao: "Escavacao do reservatorio de detencao (superficie existente x projeto)", un: "M3", qtd: b(E.escavacao, 0) }); else q.push("Detencao sem escavacao: informar a superficie de projeto do reservatorio.");
if (b(E.area, null) != null) r.push({ chave: "detencao:area", descricao: "Reservatorio de detencao: area do fundo e taludes a revestir (informativo)", un: "M2", qtd: b(E.area, 0), informativo: true });
}
r.forEach(function (F) { F.qtd = d(F.qtd); F.status = F.status || "PENDENTE"; F.candidatos = F.candidatos || []; F.codigo = F.codigo || null; });
r.sort(function (F, G) { return F.chave < G.chave ? -1 : 1; });
return { itens: r, pendencias: q, avisos: y.avisos || [], vala: y.vala };
}
function j(n) { return new RegExp("\\bDN " + n + "\\b"); }
function k(n) {
var o = n.chave, p = n.dn;
if (/^galeria:/.test(o)) return { un: "M", f: function (q) { return /(TUBO|ASSENTAMENTO)/.test(q) && /(CONCRETO|DRENAGEM|PLUVIAL|GALERIA)/.test(q) && j(p).test(q); } };
if (/^celula:[\d.]+x/.test(o)) return { un: "M", f: function (q) { return /(GALERIA CELULAR|BUEIRO CELULAR|CELULA)/.test(q); } };
if (o === "celula:concreto") return { un: "M3", f: function (q) { return /CONCRETO/.test(q) && /(GALERIA|BUEIRO)/.test(q); } };
if (/^pv:/.test(o)) return { un: "UN", f: function (q) { return /(PO[ÇC]O DE VISITA|\bPV\b)/.test(q) && /(DRENAGEM|PLUVIA|GALERIA)/.test(q); } };
if (o === "caixa-ligacao") return { un: "UN", f: function (q) { return /CAIXA/.test(q) && /(LIGA[ÇC][ÃA]O|DRENAGEM|PLUVIA)/.test(q); } };
if (/^boca-lobo/.test(o)) return { un: "UN", f: function (q) { return /BOCA DE LOBO/.test(q) && (n.tipo === "grelha" ? /GRELHA/.test(q) : n.tipo === "combinada" ? /COMBINADA/.test(q) : true); } };
if (/^vala:/.test(o)) return { un: "M3", mov: "corte", f: function (q) { return /VALA/.test(q); } };
if (o === "reaterro:vala") return { un: "M3", mov: "aterro", f: function (q) { return /VALA/.test(q); } };
if (/^escoramento:/.test(o)) return { un: "M2", f: function (q) { return /ESCORAMENTO/.test(q) && /VALA/.test(q); } };
if (o === "berco:m3") return { un: "M3", f: function (q) { return /(BER[ÇC]O|LASTRO)/.test(q) && /(AREIA|TUBO|VALA)/.test(q); } };
if (o === "pavimento:recompor") return { un: "M2", f: function (q) { return /(PAVIMENTA|CBUQ|CONCRETO BETUMINOSO|REVESTIMENTO ASF|RECOMPOSI[ÇC][ÃA]O DE PAVIMENT)/.test(q); } };
if (o === "pavimento:base-m3") return { un: "M3", f: function (q) { return /^RECOMPOSI[ÇC][ÃA]O DE BASE/.test(q); } };
if (o === "detencao:escavacao") return { un: "M3", mov: "corte", f: function (q) { return /ESCAVA/.test(q); } };
return null;
}
function l(n, o) {
var p = f();
c(n).forEach(function (q) {
var r = k(q); q.candidatos = []; q.codigo = null; q.status = "PENDENTE";
if (q.informativo) { q.status = "INFORMATIVO"; q.motivo = "Dado do projeto, nao entra no orcamento por si."; return; }
if (!r) { q.motivo = "Sem regra de mapa para esta chave: escolher na composicao."; return; }
var s = c(o);
if (r.mov && p && p.candidatos) s = p.candidatos(s, r.mov);
q.candidatos = s.filter(function (t) { return String(t.unidade || "").toUpperCase().replace("³", "3") === r.un && r.f(String(t.descricao || "").toUpperCase()); }).map(function (t) { return { codigo: String(t.codigo), descricao: String(t.descricao || ""), unidade: t.unidade }; });
if (q.candidatos.length === 1) { q.codigo = q.candidatos[0].codigo; q.status = "SUGERIDO"; q.motivo = "Unico candidato da base carregada: confirmar."; }
else q.motivo = q.candidatos.length ? q.candidatos.length + " candidatos: escolher (a regra nao decide sozinha)." : "Nenhum candidato na base carregada: PENDENTE (quantidade mantida).";
});
return n;
}
var m = { VERSAO: 1, quantitativos: i, candidatar: l, filtroDe: k };
a.InfDrenQto = m; if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
