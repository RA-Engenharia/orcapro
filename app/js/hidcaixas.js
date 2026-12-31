/*RA:5233fcd12c16e962e0801b44a40f7b72:a3121343e1be45c146daf259aacdb8a9*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c(A) { return Array.isArray(A) ? A : []; }
function d(A, B) { if (A === null || A === undefined || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
function e(A) { return A == null ? "" : String(A); }
var f = 1e-6;
var g = 10000;
var h = 0.35;
var i = 200;
var j = /^(CI|CG|CP)-\d+$/;
function k(A) { return Math.round(A * g) / g; }
function l(A, B) { var C = A.x - B.x, D = A.z - B.z; return Math.sqrt(C * C + D * D); }
function m(A) { return (A < 10 ? "0" : "") + A; }
var n = { "hid-caixa-inspecao": "CI", "hid-caixa-gordura": "CG", "hid-caixa-areia": "CP" };
function o(A) {
if (!A) return "";
if (A.nome) return e(A.nome);
var B = A.inst || {};
return e(B.Nome || B.nome || "");
}
function p(A) {
var B = [], C = A && A.instalacoes || {};
c(C.pecas).forEach(function (D) {
var E = null;
if (D.peca === "caixa_inspecao") E = D.sistema === "pluvial" ? "CP" : "CI";
else if (D.peca === "caixa_gordura") E = "CG";
else if (D.peca === "caixa_areia") E = "CP";
if (!E) return;
var F = o(D);
B.push({ id: e(D.id), fonte: "peca", tipo: E, x: D.x, y: D.y, z: D.z, prof: d(D.prof, null), nome: F, auto: !F || j.test(F), sistema: D.sistema });
});
c(A && A.familias).forEach(function (D) {
var E = n[e(D.famId)]; if (!E) return;
var F = o(D);
B.push({ id: e(D.id), fonte: "familia", tipo: E, x: D.x, y: D.y, z: D.z, prof: null, nome: F, auto: !F || j.test(F), sistema: E === "CP" ? "pluvial" : "esgoto" });
});
return B;
}
function q(A, B) {
return c(A && A.instalacoes && A.instalacoes.trechos).filter(function (C) { return C.sistema === B; });
}
function r(A, B) {
var C = B.slice();
function D(E, F) { var G = null; A.forEach(function (H) { if (H !== F && l(H, E) <= h && (!G || l(H, E) < l(G, E))) G = H; }); return G; }
A.forEach(function (E) {
E.jusante = null;
var F = { x: E.x, z: E.z }, G = {}, H = 0, I = false; E.jusanteL = 0;
while (H++ < i && !I) {
var J = C.filter(function (L) { return !G[L.id] && l(F, L.p1) <= h; }).sort(function (L, M) { return l(F, L.p1) - l(F, M.p1); })[0];
if (!J) break;
G[J.id] = 1; E.jusanteL += l(J.p1, J.p2);
var K = D(J.p2, E);
if (K) { E.jusante = K.id; I = true; } else F = { x: J.p2.x, z: J.p2.z };
}
});
}
function s(A, B) {
if (B && B.saida) return l(A, B.saida);
if (B && B.rua) { var C = B.rua, D = C.eixo === "z" ? A.z : A.x; return Math.abs(C.borda - D); }
return 0;
}
function t(A, B, C) {
C = C || {};
["CI", "CG", "CP"].forEach(function (D) {
var E = B.filter(function (K) { return K.tipo === D; }); if (!E.length) return;
var F = D === "CP" ? "pluvial" : "esgoto";
var G = B.filter(function (K) { return (K.tipo === "CP") === (F === "pluvial"); });
r(G, q(A, F));
var H = {}; G.forEach(function (K) { H[K.id] = K; });
function I(K, L) { if (!K.jusante || !H[K.jusante] || L[K.id]) return 0; L[K.id] = 1; return K.jusanteL + I(H[K.jusante], L); }
E.forEach(function (K) { K._alt = I(K, {}); K._dr = s(K, C); });
var J = E.some(function (K) { return K.jusante; });
E.sort(function (K, L) {
if (J && Math.abs(L._alt - K._alt) > f) return L._alt - K._alt;
if (Math.abs(L._dr - K._dr) > f) return L._dr - K._dr;
return K.x - L.x || K.z - L.z || (K.id < L.id ? -1 : 1);
});
E.forEach(function (K, L) { K.ordem = L + 1; });
});
B.forEach(function (D) { delete D._alt; delete D._dr; });
return B;
}
function u(A, B) {
var C = t(A, p(A), B), D = [], E = [], F = [];
["CI", "CG", "CP"].forEach(function (I) {
var J = C.filter(function (M) { return M.tipo === I; }).sort(function (M, N) { return M.ordem - N.ordem; });
var K = {}; J.forEach(function (M) { if (!M.auto) K[M.nome.toLowerCase()] = 1; });
var L = 0;
J.forEach(function (M) {
var N = M.nome;
if (M.auto) {
do { L++; N = I + "-" + m(L); } while (K[N.toLowerCase()]);
K[N.toLowerCase()] = 1;
if (N !== M.nome) D.push(M.fonte === "peca" ? { op: "instAlterar", id: M.id, nome: N } : { op: "instancia", id: M.id, inst: { Nome: N } });
}
E.push({ id: M.id, nome: N, tipo: I, ordem: M.ordem, auto: M.auto, jusante: M.jusante || null });
});
});
var G = {}; E.forEach(function (I) { G[I.id] = I; });
var H = [];
E.forEach(function (I) { if (I.jusante && G[I.jusante]) H.push({ de: I.nome, para: G[I.jusante].nome }); });
["CI", "CP"].forEach(function (I) {
var J = E.filter(function (K) { return K.tipo === I; }).sort(function (K, L) { return K.ordem - L.ordem; });
J.forEach(function (K, L) { if (K.jusante && G[K.jusante] && L + 1 < J.length && G[K.jusante].tipo === I && J[L + 1].id !== K.jusante && G[K.jusante].ordem !== K.ordem + 1) F.push("A caixa " + K.nome + " lança em " + G[K.jusante].nome + " (não na seguinte, " + J[L + 1].nome + "): conferir a ordem da rede."); });
});
return { ops: D, lista: E, ligacoes: H, avisos: F };
}
function v(A, B, C) {
C = e(C).trim();
if (!C) return { ok: false, motivo: "nome vazio" };
var D = p(A).filter(function (F) { return F.id === e(B); })[0];
if (!D) return { ok: false, motivo: "a caixa " + B + " não existe no modelo" };
var E = p(A).filter(function (F) { return F.id !== D.id && F.nome.toLowerCase() === C.toLowerCase(); })[0];
if (E) return { ok: false, motivo: "já existe a caixa " + E.nome + " (" + E.id + ")" };
return { ok: true, op: D.fonte === "peca" ? { op: "instAlterar", id: D.id, nome: C.slice(0, 40) } : { op: "instancia", id: D.id, inst: { Nome: C.slice(0, 40) } } };
}
function w(A, B) {
B = B || {};
var C = b("BimInst", "./biminst.js"), D = b("HidImplantacao", "./hidimplantacao.js"), E = b("HidRede", "./hidrede.js");
var F = { ops: [], ligacoes: [], avisos: [], pendencias: [] }, G = B.parametros || {};
if (!C || !D) { F.pendencias.push({ chave: "caixas.motores", motivo: "os motores do biminst/implantação não carregaram" }); return F; }
var H = t(A, p(A), B).filter(function (T) { return T.tipo === "CI" || T.tipo === "CG"; });
var I = H.filter(function (T) { return T.tipo === "CI"; }).sort(function (T, U) { return T.ordem - U.ordem; });
if (!I.length) return F;
var J = d(C.MATERIAIS.pvc_esgoto.dn, 100), K = C.declMinDn("esgoto", J) / 100, L = E && E.terrenoDe ? E.terrenoDe(A, G) : null;
function M(T) { var U = d(T.y, L ? L.y : 0); try { var V = E.yMaxEntrada(G, J, U, {}); return isFinite(V) ? V : U - 0.4; } catch (W) { return U - 0.4; } }
var N = {};
I.forEach(function (T, U) {
N[T.id] = M(T);
if (U === 0) return;
var V = I[U - 1], W = T;
if (V.jusante === W.id) { F.ligacoes.push({ de: V.id, para: W.id, existente: true }); return; }
var X; try { X = D.caminhoExterno(A, { x: V.x, z: V.z }, { x: W.x, z: W.z }, { parametros: G }); } catch (ga) { X = [{ x: V.x, z: V.z }, { x: W.x, z: W.z }]; }
var Y = N[V.id], Z = X, _ = 0;
for (var $ = 1; $ < Z.length; $++) _ += l(Z[$ - 1], Z[$]);
var aa = Math.min(Y - K * _, M(W)); N[W.id] = aa;
var ba = Y, ca = 0;
for (var da = 1; da < Z.length; da++) {
var ea = l(Z[da - 1], Z[da]), fa = da === Z.length - 1 ? aa : k(ba - K * ea);
F.ops.push({ op: "trecho", id: "cadeia-" + V.id + "-" + W.id + "-" + (++ca), sistema: "esgoto", material: "pvc_esgoto", dn: J, p1: { x: k(Z[da - 1].x), y: k(ba), z: k(Z[da - 1].z) }, p2: { x: k(Z[da].x), y: k(fa), z: k(Z[da].z) } });
ba = fa;
}
F.ligacoes.push({ de: V.id, para: W.id, existente: false, comprimento: k(_) });
});
var O = I[I.length - 1], P = null;
if (B.saida) { var Q = l(O, B.saida) || 1; P = { x: (B.saida.x - O.x) / Q, z: (B.saida.z - O.z) / Q }; }
else if (B.rua) P = B.rua.eixo === "z" ? { x: 0, z: B.rua.sinal } : { x: B.rua.sinal, z: 0 };
if (P && !O.jusante) {
var R = 0.6, S = N[O.id];
F.ops.push({ op: "trecho", id: "cadeia-" + O.id + "-saida", sistema: "esgoto", material: "pvc_esgoto", dn: J, p1: { x: k(O.x), y: k(S), z: k(O.z) }, p2: { x: k(O.x + P.x * R), y: k(S - K * R), z: k(O.z + P.z * R) }, continua: "p2" });
F.pendencias.push({ chave: "caixas.ligacao_publica", motivo: "saída de " + (o(O) || O.id) + " para a rede pública/fossa: informe a posição e a cota do coletor público" });
} else if (!P) F.pendencias.push({ chave: "caixas.saida", motivo: "sem o lado da rua (o.rua ou o.saida): a última caixa " + O.id + " ficou sem a espera de saída" });
return F;
}
function x(A) { return Math.ceil(A * 10000 - 1e-9) / 10000; }
function y(A, B, C) {
C = C || {}; B = B || {};
var D = b("BimInst", "./biminst.js"), E = b("HidRede", "./hidrede.js"), F = C.parametros || {}, G = C.prefixo || "rede-pred";
var H = { ops: [], ligacoes: [], saida: null, avisos: [], pendencias: [] };
if (!D) { H.pendencias.push({ chave: "caixas.motores", motivo: "os motores do biminst não carregaram" }); return H; }
var I = d(D.MATERIAIS.pvc_esgoto.dn, 100), J = D.declMinDn("esgoto", I) / 100, K = I / 2000;
var L = {}; p(A).forEach(function (ga) { L[ga.id] = ga; });
var M = {}; c(A && A.instalacoes && A.instalacoes.pecas).forEach(function (ga) { M[e(ga.id)] = ga; });
var N = q(A, "esgoto").filter(function (ga) { return e(ga.id).indexOf(G + "-") !== 0; });
var O = c(B.ligacoes).filter(function (ga) { return ga && ga.de && ga.para; });
O.forEach(function (ga) { [ga.de, ga.para].forEach(function (ha) { if (!L[ha]) H.pendencias.push({ chave: "caixas.mapa.sem_caixa", motivo: "a caixa " + ha + " do mapa não existe no modelo" }); }); });
if (H.pendencias.length) return H;
function P(ga) { var ha = d(ga.y, 0); try { var ia = E.yMaxEntrada(F, I, ha, { tipoCaixa: M[ga.id] && M[ga.id].tipoCaixa, tampa: M[ga.id] && M[ga.id].tampa }); return isFinite(ia) ? ia : ha - 0.4; } catch (ja) { return ha - 0.4; } }
var Q = {}, R = {};
Object.keys(L).forEach(function (ga) {
var ha = L[ga], ia = [];
N.forEach(function (ja) { if (l(ja.p2, ha) <= h) ia.push(d(ja.p2.y, 0)); });
Q[ga] = ia;
});
var S = {}; Object.keys(L).forEach(function (ga) { S[ga] = Q[ga].slice(); });
var T = {}, U = {}, V = O.slice(), W = 0, X = {};
var Y = B.quedas || {};
function Z(ga) { var ha = S[ga].concat([P(L[ga])]); return k(Math.min.apply(null, ha) - d(Y[ga], 0)); }
var _ = {}; O.forEach(function (ga) { _[ga.para] = (_[ga.para] || 0) + 1; });
var $ = {};
while (V.length && W++ < O.length + 2) {
var aa = V.filter(function (ga) { return ($[ga.de] || 0) >= (_[ga.de] || 0); });
if (!aa.length) { H.pendencias.push({ chave: "caixas.mapa.ciclo", motivo: "o mapa de ligações tem laço (uma caixa lança nela mesma): corrija o sentido das ligações" }); break; }
aa.forEach(function (ga) {
var ha = L[ga.de], ia = L[ga.para], ja = [{ x: ha.x, z: ha.z }].concat(c(ga.via).map(function (ta) { return { x: d(ta.x, 0), z: d(ta.z, 0) }; })).concat([{ x: ia.x, z: ia.z }]), ka = 0;
for (var la = 1; la < ja.length; la++) ka += l(ja[la - 1], ja[la]);
var ma = Z(ga.de), na = k(ma - x(J * ka));
S[ga.para].push(na); $[ga.para] = ($[ga.para] || 0) + 1;
var oa = ma, pa = 0;
for (var qa = 1; qa < ja.length; qa++) {
var ra = l(ja[qa - 1], ja[qa]), sa = qa === ja.length - 1 ? na : k(oa - x(J * ra));
if (ra < 0.01) continue;
H.ops.push({ op: "trecho", id: G + "-" + ga.de + "-" + ga.para + "-" + (++pa), sistema: "esgoto", material: "pvc_esgoto", dn: I, p1: { x: k(ja[qa - 1].x), y: k(oa), z: k(ja[qa - 1].z) }, p2: { x: k(ja[qa].x), y: k(sa), z: k(ja[qa].z) } });
oa = sa;
}
H.ligacoes.push({ de: o(M[ga.de]) || ga.de, para: o(M[ga.para]) || ga.para, comprimento: k(ka), yEntrada: k(ma), yFim: na, declividade_pct: k(J * 100) });
V.splice(V.indexOf(ga), 1);
});
}
var ba = B.saida;
if (ba && L[ba.caixa]) {
var ca = L[ba.caixa], da = Z(ba.caixa), ea = l(ca, ba) || 0.6;
var fa = k(da - J * ea);
H.ops.push({ op: "trecho", id: G + "-" + ba.caixa + "-saida", sistema: "esgoto", material: "pvc_esgoto", dn: I, p1: { x: k(ca.x), y: k(da), z: k(ca.z) }, p2: { x: k(ba.x), y: fa, z: k(ba.z) }, continua: "p2" });
S[ba.caixa].push(da); H.saida = { caixa: o(M[ba.caixa]) || ba.caixa, p: { x: ba.x, z: ba.z }, y: fa, comprimento: k(ea) };
H.pendencias.push({ chave: "caixas.ligacao_publica", motivo: "saída de " + (o(M[ba.caixa]) || ba.caixa) + " para a rede pública/fossa: informe a posição e a cota do coletor público (cota do eixo na divisa " + fa.toFixed(2).replace(".", ",") + " m)" });
}
Object.keys(L).forEach(function (ga) {
var ha = M[ga]; if (!ha || !($[ga] || _[ga] || (ba && ba.caixa === ga) || O.some(function (la) { return la.de === ga; }))) return;
var ia = S[ga].concat(O.some(function (la) { return la.de === ga; }) || (ba && ba.caixa === ga) ? [Z(ga)] : []);
if (!ia.length) return;
var ja = Math.max(k(d(ha.y, 0) - Math.min.apply(null, ia) + K + d(B.fundoCaixa, 0.10)), d(D.PECAS.caixa_inspecao.prof, 0.6));
var ka = { op: "peca", id: e(ha.id), peca: ha.peca, sistema: ha.sistema, x: ha.x, y: ha.y, z: ha.z, prof: k(ja) };
["tipoCaixa", "tampa", "nome", "comentarios"].forEach(function (la) { if (ha[la] != null && ha[la] !== "") ka[la] = ha[la]; });
H.ops.unshift(ka);
});
return H;
}
var z = { VERSAO: 1, listar: p, ordenar: t, nomear: u, renomear: v, cadeia: w, ligarMapa: y, nomeDe: o, FAMILIAS: n };
a.HidCaixas = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
