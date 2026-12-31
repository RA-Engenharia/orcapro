/*RA:dcea21c1e76d64a2207e66bb04a10d00:babc6670309126e1b335579995d21b22*/
(function (a) {
"use strict";
function b(r, s) { if (r == null || r === "") return s; var t = Number(r); return isFinite(t) ? t : s; }
function c(r) { return Array.isArray(r) ? r : []; }
function d(r) { return typeof r === "number" && isFinite(r); }
function e(r) { return Math.round(r * 1000) / 1000; }
function f() { return a.BimTerreno || (typeof require === "function" ? (function () { try { return require("./bimterreno.js"); } catch (r) { return null; } })() : null); }
function g() { return a.InfValaDados || (typeof require === "function" ? (function () { try { return require("./infvaladados.js"); } catch (r) { return null; } })() : null); }
var h = [11.25, 22.5, 45, 90];
function i(r, s, t) { var u = false, v, w; for (v = 0, w = r.length - 1; v < r.length; w = v++) if (((r[v][1] > t) !== (r[w][1] > t)) && (s < (r[w][0] - r[v][0]) * (t - r[v][1]) / (r[w][1] - r[v][1]) + r[v][0])) u = !u; return u; }
function j(r, s) { var t; for (t = 0; t < r.length; t++) if (s <= r[t]) return t; return r.length; }
function k(r, s) { function t(u) { return String(u).replace(".", ","); } if (s === 0) return "ate" + t(r[0]); if (s >= r.length) return "acima" + t(r[r.length - 1]); return t(r[s - 1]) + "a" + t(r[s]); }
function l(r, s) {
s = s || {};
var t = c(r.nos), u = c(r.trechos), v = {}, w, x, y = [], z = {};
t.forEach(function (Q, R) { v[Q.id] = R; });
function A(Q, R, S, T, U) { var V = z[Q]; if (!V) { V = z[Q] = { chave: Q, descricao: R, un: S, qtd: 0 }; if (U) Object.keys(U).forEach(function (W) { V[W] = U[W]; }); } V.qtd += T; return V; }
u.forEach(function (Q) {
if (Q.tipo !== "tubo") return;
var R = Math.round(b(Q.diam, 0)), S = Q.material || "sem-material";
A("tubo:" + S + ":DN" + R, "Tubo " + S + " DN " + R + " (assentamento e fornecimento)", "M", b(Q.comp, 0), { dn: R, material: S });
if (!Q.material) y.push("Trecho " + Q.id + " sem material informado: tubo agrupado como 'sem-material'.");
if (Q.registro) A("registro:DN" + R, "Registro DN " + R, "UN", 1, { dn: R });
});
var B = {}; t.forEach(function (Q) { B[Q.id] = []; });
u.forEach(function (Q) { if (Q.tipo !== "tubo" && Q.tipo !== "valvula") return; if (B[Q.de]) B[Q.de].push({ t: Q, outro: Q.para }); if (B[Q.para]) B[Q.para].push({ t: Q, outro: Q.de }); });
t.forEach(function (Q) {
var R = B[Q.id], S = R.length;
if (Q.tipo !== "juncao" && Q.tipo) { if (S) A("conexao:adaptador-fonte:DN" + Math.round(b(R[0].t.diam, 0)), "Conexao ao " + Q.tipo + " " + Q.id + " (adaptador/flange)", "UN", S, { dn: Math.round(b(R[0].t.diam, 0)) }); return; }
var T = R.map(function (X) { return Math.round(b(X.t.diam, 0)); }).sort(function (X, Y) { return Y - X; });
if (S === 1) A("conexao:tampao:DN" + T[0], "Tampao DN " + T[0] + " (ponta seca no no " + Q.id + ")", "UN", 1, { dn: T[0] });
else if (S === 2) {
var U = m(t, v, Q, R[0].outro, R[1].outro), V = 180 - U;
if (T[0] !== T[1]) A("conexao:reducao:DN" + T[0] + "x" + T[1], "Reducao DN " + T[0] + "x" + T[1], "UN", 1, { dn: T[0], dn2: T[1] });
if (V > (s.tolReta != null ? s.tolReta : 5)) {
var W = h.reduce(function (X, Y) { return Math.abs(Y - V) < Math.abs(X - V) ? Y : X; }, h[0]);
A("conexao:curva" + String(W).replace(".", ",") + ":DN" + T[1], "Curva " + String(W).replace(".", ",") + " graus DN " + T[1] + " (deflexao medida " + e(V) + " graus)", "UN", 1, { dn: T[1], angulo: W, deflexaoReal: V });
}
} else if (S === 3) A("conexao:te:DN" + T[0] + "x" + T[2], "Te DN " + T[0] + "x" + T[2], "UN", 1, { dn: T[0], dn2: T[2] });
else if (S >= 4) A("conexao:cruzeta:DN" + T[0] + "x" + T[S - 1], "Cruzeta DN " + T[0] + "x" + T[S - 1] + (S > 4 ? " (" + S + " ramais: conferir)" : ""), "UN", 1, { dn: T[0], dn2: T[S - 1] });
});
var C = c(s.faixasProf).length ? s.faixasProf.map(Number).sort(function (Q, R) { return Q - R; }) : [1.5, 3];
var D = b(s.prof, NaN), E = b(s.folga, NaN), F = s.terreno, G = b(s.passo, 1), H = s.modo === "linear" ? "linear" : "paralela";
var I = null, J = g(), K = s.tipoEscoramento && J ? String(s.tipoEscoramento) : null, L = b(s.escoramentoAPartir, null), M = [], N = {};
if (L == null && J) { L = J.ESCORAR_A_PARTIR; M.push("Escoramento: valor padrao de " + String(L).replace(".", ",") + " m (" + J.FONTE_ESCORAMENTO + "); editavel, e a decisao final de escorar e do projetista."); }
if (J) M.push("Reaterro: " + J.REATERRO.texto + ".");
var O = d(E) && E >= 0;
if (!d(D) || !(D > 0)) y.push("Informar a profundidade de assentamento (m) para quantificar a vala.");
if (!O && !K) y.push("Informar a folga lateral total da vala (m, soma dos dois lados) ou o tipo de escoramento (largura pela NBR 17015:2023, Tabela B.2) para quantificar a vala.");
if (typeof F !== "function") y.push("Sem superficie de terreno: vala nao quantificada (nada foi estimado).");
if (d(D) && D > 0 && (O || K) && typeof F === "function") {
I = { escavado: 0, tubos: 0, area: 0, porFaixa: {}, paredes: {}, semTerreno: 0 };
u.forEach(function (Q) {
if (Q.tipo !== "tubo") return;
var R = t[v[Q.de]], S = t[v[Q.para]], T = S.x - R.x, U = S.z - R.z, V = Math.sqrt(T * T + U * U); if (!(V > 0)) return;
var W = O ? b(Q.diam, 0) / 1000 + E : NaN, X = Math.max(2, Math.ceil(V / G) + 1), Y, Z = 0, _ = F(R.x, R.z), $ = F(S.x, S.z), aa = true;
var ba = null, ca = null;
if (K) { var da = J.largura("agua", Math.round(b(Q.diam, 0)), D, K); if (da.ok) W = da.largura; else { var ea = "Trecho " + Q.id + ": " + da.motivo + (d(W) ? "; usada a largura DN + folga (" + String(Math.round(W * 100) / 100).replace(".", ",") + " m)" : "; sem folga informada") + "."; if (!N[ea]) { N[ea] = 1; M.push(ea); } } }
if (!d(W)) { y.push("Trecho " + Q.id + ": sem largura de vala (DN fora da tabela e folga nao informada): vala nao quantificada neste trecho."); return; }
for (Y = 0; Y < X; Y++) {
var fa = Y / (X - 1), ga = R.x + T * fa, ha = R.z + U * fa, ia = F(ga, ha); if (ia == null) { aa = false; break; }
var ja = H === "paralela" ? ia - D : (_ - D) + (($ - D) - (_ - D)) * fa, ka = ia - ja;
if (ka < 0) ka = 0;
if (ca != null) { var la = V / (X - 1), ma = (ca + ka) / 2 * la * W; Z += ma; var na = j(C, (ca + ka) / 2), oa = k(C, na); I.porFaixa[oa] = (I.porFaixa[oa] || 0) + ma; I.paredes[oa] = (I.paredes[oa] || 0) + 2 * (ca + ka) / 2 * la; }
ca = ka;
}
if (!aa || _ == null || $ == null) { I.semTerreno++; y.push("Trecho " + Q.id + " fora da superficie do terreno: vala nao quantificada neste trecho."); return; }
I.escavado += Z; I.tubos += Math.PI * Math.pow(b(Q.diam, 0) / 1000, 2) / 4 * V;
c(s.vias).forEach(function (pa) {
var qa = c(pa.poligono); if (qa.length < 3) return; var ra = Math.max(2, Math.ceil(V / 0.25)), sa, ta = 0;
for (sa = 0; sa < ra; sa++) { var ua = (sa + 0.5) / ra; if (i(qa, R.x + T * ua, R.z + U * ua)) ta++; }
var va = V * ta / ra; if (va > 0) { I.area += va * W; I.viasCruzadas = I.viasCruzadas || {}; I.viasCruzadas[pa.id] = (I.viasCruzadas[pa.id] || 0) + va * W; }
});
});
Object.keys(I.porFaixa).forEach(function (Q) { A("vala:" + Q, "Escavacao de vala, profundidade " + Q.replace("ate", "ate ").replace("acima", "acima de ").replace("a", " a ").replace(/  +/g, " ").trim() + " m", "M3", I.porFaixa[Q], { faixa: Q }); });
Object.keys(I.paredes).forEach(function (Q) {
var R = C.map(function (U, V) { return k(C, V); }).concat([k(C, C.length)]), S = R.indexOf(Q), T = S < C.length ? C[S] : Infinity;
if (L != null && T <= L) return;
A("escoramento:" + Q, "Escoramento de vala, profundidade " + Q.replace("ate", "ate ").replace("acima", "acima de ").replace(/(\d)a(\d)/, "$1 a $2") + " m (area das duas paredes) — A DECIDIR pelo projetista", "M2", I.paredes[Q], { faixa: Q, decisao: true });
});
if (I.escavado > 0) {
A("reaterro:vala", "Reaterro de vala (vala menos volume do tubo)", "M3", Math.max(0, I.escavado - I.tubos));
if (I.area > 0) A("pavimento:recompor", "Pavimento a recompor sobre a vala (area)", "M2", I.area, { vias: I.viasCruzadas });
if (I.area > 0 && !(b(s.espBase, 0) > 0)) y.push("Ha pavimento a recompor (" + e(I.area) + " m2): informar a espessura da base para o volume.");
else if (I.area > 0) A("pavimento:base-m3", "Recomposicao de base sobre a vala (volume)", "M3", I.area * b(s.espBase, 0));
}
}
var P = Object.keys(z).map(function (Q) { var R = z[Q]; R.qtd = e(R.qtd); R.status = "PENDENTE"; R.candidatos = []; R.codigo = null; return R; });
P.sort(function (Q, R) { return Q.chave < R.chave ? -1 : 1; });
return { itens: P, pendencias: y, avisos: M, vala: I ? { escavado: e(I.escavado), volumeTubos: e(I.tubos), reaterro: e(Math.max(0, I.escavado - I.tubos)), areaPavimento: e(I.area), modo: H, faixas: C } : null };
}
function m(r, s, t, u, v) {
var w = r[s[u]], x = r[s[v]], y = w.x - t.x, z = w.z - t.z, A = x.x - t.x, B = x.z - t.z, C = Math.sqrt(y * y + z * z), D = Math.sqrt(A * A + B * B);
if (!(C > 0 && D > 0)) return 180;
var E = (y * A + z * B) / (C * D); E = Math.max(-1, Math.min(1, E)); return Math.acos(E) * 180 / Math.PI;
}
function n(r) { return new RegExp("\\bDN " + r + "\\b"); }
function o(r) {
var s = r.chave, t = r.dn;
if (/^tubo:/.test(s)) return { un: "M", f: function (v) { return /^ASSENTAMENTO DE TUBO/.test(v) && /REDE DE [ÁA]GUA/.test(v) && n(t).test(v); } };
if (/^conexao:/.test(s) && !/adaptador|tampao/.test(s)) { var u = /:te:/.test(s) ? /3 ACESSOS/ : (/:cruzeta:/.test(s) ? /4 ACESSOS/ : (/:reducao:/.test(s) ? /REDU[ÇC][ÃA]O/ : /CURVA|DESALINHADO/)); return { un: "UN", f: function (v) { return /^ASSENTAMENTO DE CONEX[ÃA]O/.test(v) && /REDE DE [ÁA]GUA/.test(v) && n(t).test(v) && u.test(v); } }; }
if (/^registro:/.test(s)) return { un: "UN", f: function (v) { return /^(ASSENTAMENTO DE )?(REGISTRO|V[ÁA]LVULA)/.test(v) && /REDE DE [ÁA]GUA/.test(v) && n(t).test(v); } };
if (/^escoramento:/.test(s)) return { un: "M2", f: function (v) { return /ESCORAMENTO/.test(v) && /VALA/.test(v); } };
if (/^vala:/.test(s)) return { un: "M3", mov: "corte", f: function (v) { return /VALA/.test(v); } };
if (s === "reaterro:vala") return { un: "M3", mov: "aterro", f: function (v) { return /VALA/.test(v); } };
if (s === "pavimento:recompor") return { un: "M2", f: function (v) { return /(PAVIMENTA|CBUQ|CONCRETO BETUMINOSO|REVESTIMENTO ASF|RECOMPOSI[ÇC][ÃA]O DE PAVIMENT)/.test(v); } };
if (s === "pavimento:base-m3") return { un: "M3", f: function (v) { return /^RECOMPOSI[ÇC][ÃA]O DE BASE/.test(v); } };
return null;
}
function p(r, s) {
var t = f();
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
var q = { VERSAO: 1, quantitativos: l, candidatar: p, filtroDe: o };
a.InfRedeQto = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
