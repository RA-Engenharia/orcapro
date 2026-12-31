/*RA:05716a78ef18551eee492f51b35aeed7:6637e23ed98922ed15db352188e113f5*/
(function (a) {
"use strict";
function b(r, s) { if (r == null || r === "") return s; var t = Number(r); return isFinite(t) ? t : s; }
function c(r) { return Array.isArray(r) ? r : []; }
function d(r) { return typeof r === "number" && isFinite(r); }
function e(r) { return Math.round(r * 1000) / 1000; }
function f() { return a.InfValaDados || (typeof require === "function" ? (function () { try { return require("./infvaladados.js"); } catch (r) { return null; } })() : null); }
function g() { return a.BimTerreno || (typeof require === "function" ? (function () { try { return require("./bimterreno.js"); } catch (r) { return null; } })() : null); }
function h(r, s, t) { var u = false, v, w; for (v = 0, w = r.length - 1; v < r.length; w = v++) if (((r[v][1] > t) !== (r[w][1] > t)) && (s < (r[w][0] - r[v][0]) * (t - r[v][1]) / (r[w][1] - r[v][1]) + r[v][0])) u = !u; return u; }
function i(r) { return String(r).replace(".", ","); }
function j(r, s) { var t; for (t = 0; t < r.length; t++) if (s <= r[t]) return t; return r.length; }
function k(r, s) { if (s === 0) return "ate" + i(r[0]); if (s >= r.length) return "acima" + i(r[r.length - 1]); return i(r[s - 1]) + "a" + i(r[s]); }
function l(r) { return r.replace(/^ate/, "ate ").replace(/^acima/, "acima de ").replace(/^([\d,]+)a([\d,]+)$/, "$1 a $2") + " m"; }
function m(r, s, t) {
t = t || {};
var u = {}, v = [], w = {};
c(s).forEach(function (O) { w[String(O.id)] = O; });
function x(O, P, Q, R, S) { var T = u[O]; if (!T) { T = u[O] = { chave: O, descricao: P, un: Q, qtd: 0 }; if (S) Object.keys(S).forEach(function (U) { T[U] = S[U]; }); } T.qtd += R; return T; }
if (!r || !r.ok) return { itens: [], pendencias: ["Sem calculo da rede: calcule antes de levantar quantitativos."], vala: null };
var y = c(t.faixasVala).length ? t.faixasVala.map(Number).sort(function (O, P) { return O - P; }) : [1.5, 3], z = c(t.faixasPV).length ? t.faixasPV.map(Number).sort(function (O, P) { return O - P; }) : [1.5, 3];
c(r.listaTrechos).forEach(function (O) {
var P = O.material || "sem-material", Q = Math.round(O.diam);
x("tubo:" + P + ":DN" + Q, "Tubo de esgoto " + P + " DN " + Q + " (assentamento e fornecimento)", "M", O.comp, { dn: Q, material: P });
if (!O.material) v.push("Trecho " + O.id + " sem material informado: tubo agrupado como 'sem-material'.");
});
c(r.listaNos).forEach(function (O) {
var P = O.tipo;
if (P === "til" || P === "tl") x(P, (P === "til" ? "Terminal de inspecao e limpeza (TIL)" : "Tubo de limpeza (TL)"), "UN", 1);
else if (P === "exutorio") { }
else { var Q = k(z, j(z, O.profundidade)); x("pv:" + Q, "Poco de visita (PV), profundidade " + l(Q), "UN", 1, { faixa: Q }); }
c(O.degraus).forEach(function (R) {
if (R.tuboQueda) { x("tubo-queda", "Tubo de queda no PV (degrau acima da altura informada)", "UN", 1); x("tubo-queda:altura", "Tubo de queda: altura total", "M", R.altura); }
else if (R.altura > 1e-6) x("degrau", "Degrau no PV (abaixo da altura de tubo de queda)", "UN", 1);
});
});
var A = b(t.folga, NaN), B = b(t.berco, null), C = t.terreno, D = b(t.passo, 1), E = Math.max(0, b(t.espParede, 0)), F = b(t.escoramentoAPartir, null), G = null, H = f(), I = t.tipoEscoramento && H ? String(t.tipoEscoramento) : null, J = [], K = {};
if (F == null && H) { F = H.ESCORAR_A_PARTIR; J.push("Escoramento: valor padrao de " + String(F).replace(".", ",") + " m (" + H.FONTE_ESCORAMENTO + "); editavel, e a decisao final de escorar e do projetista."); }
var L = d(A) && A >= 0;
if (!L && !I) v.push("Informar a folga lateral total da vala (m, soma dos dois lados) ou o tipo de escoramento (largura pela NBR 17015:2023, Tabela B.1) para quantificar a vala.");
if (B == null) v.push("Informar a altura do berco (m): a vala foi quantificada SEM berco.");
if (F == null) v.push("Informar a profundidade a partir da qual a vala e escorada (decisao do projetista): o escoramento sai para TODAS as faixas, marcado a decidir.");
if (H) J.push("Reaterro: " + H.REATERRO.texto + ".");
if (L || I) {
G = { escavado: 0, tubos: 0, berco: 0, area: 0, porFaixa: {}, paredes: {} };
var M = B == null ? 0 : B;
c(r.listaTrechos).forEach(function (O) {
var P = w[O.de], Q = w[O.para], R = Q.x - P.x, S = Q.z - P.z, T = Math.sqrt(R * R + S * S), U = O.comp; if (!(T > 0)) return;
var V = L ? O.diam / 1000 + 2 * E + A : NaN, W = V, X = Math.max(2, Math.ceil(T / D) + 1), Y, Z = null, _ = 0, $ = false, aa = 0, ba = false;
function ca(oa) {
if (I) { var pa = H.largura("esgoto", Math.round(O.diam), oa, I); if (pa.ok) return pa.largura; var qa = "Trecho " + O.id + ": " + pa.motivo + (d(V) ? "; usada a largura DN + folga (" + String(Math.round(V * 100) / 100).replace(".", ",") + " m)" : "; sem folga informada") + "."; if (!K[qa]) { K[qa] = 1; J.push(qa); } }
return V;
}
for (Y = 0; Y < X; Y++) {
var da = Y / (X - 1), ea = P.x + R * da, fa = P.z + S * da, ga = typeof C === "function" ? C(ea, fa) : (P.cota + (Q.cota - P.cota) * da);
if (ga == null) { $ = true; break; }
var ha = O.cotaFundoMont + (O.cotaFundoJus - O.cotaFundoMont) * da - E - M, ia = Math.max(0, ga - ha);
if (Z != null) {
var ja = U / (X - 1), ka = (Z + ia) / 2, la = ca(ka); if (!d(la)) { ba = true; break; } aa += la * ja; var ma = ka * ja * la, na = k(y, j(y, ka));
_ += ma; G.porFaixa[na] = (G.porFaixa[na] || 0) + ma; G.paredes[na] = (G.paredes[na] || 0) + 2 * ka * ja;
}
Z = ia;
}
if (ba) { v.push("Trecho " + O.id + ": sem largura de vala (DN fora da tabela e folga nao informada): vala nao quantificada neste trecho."); return; }
if (U > 0 && aa > 0) W = aa / U;
if ($) { v.push("Trecho " + O.id + " fora da superficie do terreno: vala nao quantificada neste trecho."); return; }
G.escavado += _; G.tubos += Math.PI * Math.pow(O.diam / 1000 + 2 * E, 2) / 4 * U; G.berco += M * W * U;
c(t.vias).forEach(function (oa) {
var pa = c(oa.poligono); if (pa.length < 3) return; var qa = Math.max(2, Math.ceil(T / 0.25)), ra, sa = 0;
for (ra = 0; ra < qa; ra++) { var ta = (ra + 0.5) / qa; if (h(pa, P.x + R * ta, P.z + S * ta)) sa++; }
var ua = T * sa / qa; if (ua > 0) { G.area += ua * W; G.vias = G.vias || {}; G.vias[oa.id] = (G.vias[oa.id] || 0) + ua * W; }
});
});
Object.keys(G.porFaixa).forEach(function (O) { x("vala:" + O, "Escavacao de vala, profundidade " + l(O), "M3", G.porFaixa[O], { faixa: O }); });
Object.keys(G.paredes).forEach(function (O) {
var P = y.map(function (S, T) { return k(y, T); }).concat([k(y, y.length)]), Q = P.indexOf(O), R = Q < y.length ? y[Q] : Infinity;
if (F != null && R <= F) return;
x("escoramento:" + O, "Escoramento de vala, profundidade " + l(O) + " (area das duas paredes) — A DECIDIR pelo projetista", "M2", G.paredes[O], { faixa: O, decisao: true });
});
if (G.escavado > 0) {
if (G.berco > 0) x("berco:m3", "Berco de assentamento (volume)", "M3", G.berco);
x("reaterro:vala", "Reaterro de vala (vala menos tubo e berco)", "M3", Math.max(0, G.escavado - G.tubos - G.berco));
if (G.area > 0) x("pavimento:recompor", "Pavimento a recompor sobre a vala (area)", "M2", G.area, { vias: G.vias });
if (G.area > 0 && !(b(t.espBase, 0) > 0)) v.push("Ha pavimento a recompor (" + e(G.area) + " m2): informar a espessura da base para o volume.");
else if (G.area > 0) x("pavimento:base-m3", "Recomposicao de base sobre a vala (volume)", "M3", G.area * b(t.espBase, 0));
}
}
var N = Object.keys(u).map(function (O) { var P = u[O]; P.qtd = e(P.qtd); P.status = "PENDENTE"; P.candidatos = []; P.codigo = null; return P; });
N.sort(function (O, P) { return O.chave < P.chave ? -1 : 1; });
return { itens: N, pendencias: v, avisos: J, vala: G ? { escavado: e(G.escavado), volumeTubos: e(G.tubos), volumeBerco: e(G.berco), reaterro: e(Math.max(0, G.escavado - G.tubos - G.berco)), areaPavimento: e(G.area), faixas: y, porFaixa: G.porFaixa } : null };
}
function n(r) { return new RegExp("\\bDN " + r + "\\b"); }
function o(r) {
var s = r.chave, t = r.dn;
if (/^tubo:/.test(s)) return { un: "M", f: function (u) { return /^ASSENTAMENTO DE TUBO/.test(u) && /(ESGOTO|COLETOR)/.test(u) && n(t).test(u); } };
if (/^pv:/.test(s)) return { un: "UN", f: function (u) { return /(PO[ÇC]O DE VISITA|\bPV\b)/.test(u) && /ESGOTO/.test(u); } };
if (s === "til" || s === "tl") return { un: "UN", f: function (u) { return /(TERMINAL DE INSPE|TUBO DE LIMPEZA)/.test(u) && /ESGOTO/.test(u); } };
if (s === "tubo-queda") return { un: "UN", f: function (u) { return /(TUBO DE QUEDA|DEGRAU)/.test(u) && /ESGOTO/.test(u); } };
if (/^vala:/.test(s)) return { un: "M3", mov: "corte", f: function (u) { return /VALA/.test(u); } };
if (s === "reaterro:vala") return { un: "M3", mov: "aterro", f: function (u) { return /VALA/.test(u); } };
if (/^escoramento:/.test(s)) return { un: "M2", f: function (u) { return /ESCORAMENTO/.test(u) && /VALA/.test(u); } };
if (s === "berco:m3") return { un: "M3", f: function (u) { return /(BER[ÇC]O|LASTRO)/.test(u) && /(AREIA|TUBO|VALA)/.test(u); } };
if (s === "pavimento:recompor") return { un: "M2", f: function (u) { return /(PAVIMENTA|CBUQ|CONCRETO BETUMINOSO|REVESTIMENTO ASF|RECOMPOSI[ÇC][ÃA]O DE PAVIMENT)/.test(u); } };
if (s === "pavimento:base-m3") return { un: "M3", f: function (u) { return /^RECOMPOSI[ÇC][ÃA]O DE BASE/.test(u); } };
return null;
}
function p(r, s) {
var t = g();
c(r).forEach(function (u) {
var v = o(u); u.candidatos = []; u.codigo = null; u.status = "PENDENTE";
if (!v) { u.motivo = "Sem regra de mapa para esta chave: escolher na composicao."; return; }
var w = c(s);
if (v.mov && t && t.candidatos) w = t.candidatos(w, v.mov);
u.candidatos = w.filter(function (x) { return String(x.unidade || "").toUpperCase().replace("³", "3") === v.un && v.f(String(x.descricao || "").toUpperCase()); }).map(function (x) { return { codigo: String(x.codigo), descricao: String(x.descricao || ""), unidade: x.unidade }; });
if (u.candidatos.length === 1) { u.codigo = u.candidatos[0].codigo; u.status = "SUGERIDO"; u.motivo = "Unico candidato da base carregada: confirmar."; }
else u.motivo = u.candidatos.length ? u.candidatos.length + " candidatos: escolher (a regra nao decide sozinha)." : "Nenhum candidato na base carregada: PENDENTE (quantidade mantida).";
});
return r;
}
var q = { VERSAO: 1, quantitativos: m, candidatar: p, filtroDe: o };
a.InfEsgotoQto = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
