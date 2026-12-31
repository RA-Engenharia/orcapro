/*RA:4eda4d070adb5b8ba958337cdf501ad6:b8fb653157bd469f77b656aa246122ca*/
(function (a) {
"use strict";
var b = 4;
var c = "bimcache:";
var d = "_indice";
function e(P) { return String(P == null ? "" : P).trim(); }
function f(P) { var Q = +P; return isFinite(Q) ? Q : 0; }
function g(P) {
var Q = e(P) || "default";
return c + Q + ":";
}
function h(P, Q) {
var R = e(Q);
return R ? (g(P) + R) : "";
}
function i(P) { return g(P) + d; }
function j(P, Q) {
var R = e(P), S = g(Q);
return R.indexOf(S) === 0 && R !== (S + d);
}
function k(P, Q) {
return j(P, Q) ? e(P).slice(g(Q).length) : "";
}
function l(P) {
var Q = e(P);
if (Q.indexOf(c) !== 0) return false;
var R = Q.slice(c.length);
return R.indexOf(":") < 0;
}
function m(P) {
if (P instanceof Float32Array) return P;
if (P && P.length != null) return new Float32Array(P);
return new Float32Array(0);
}
function n(P) {
if (P instanceof Uint32Array) return P;
if (P instanceof Uint16Array) return new Uint32Array(P);
if (P && P.length != null) return new Uint32Array(P);
return new Uint32Array(0);
}
function o(P) {
if (P instanceof Float64Array) return P;
if (P && P.length != null) return new Float64Array(P);
return new Float64Array(0);
}
function p(P) {
var Q = {};
if (!P || typeof P !== "object") return Q;
for (var R in P) { if (Object.prototype.hasOwnProperty.call(P, R)) Q[R] = q(P[R]); }
return Q;
}
function q(P, Q) {
Q = Q || 0;
if (P == null) return null;
var R = typeof P;
if (R === "number") return isFinite(P) ? P : null;
if (R === "string" || R === "boolean") return P;
if (R === "function") return null;
if (Q > 8) return null;
if (P instanceof Float32Array || P instanceof Uint32Array || P instanceof Float64Array) return P;
if (Array.isArray(P)) { var S = []; for (var T = 0; T < P.length; T++) S.push(q(P[T], Q + 1)); return S; }
if (R === "object") {
var U = Object.getPrototypeOf(P);
if (U !== Object.prototype && U !== null) return null;
var V = {};
for (var W in P) { if (Object.prototype.hasOwnProperty.call(P, W)) V[W] = q(P[W], Q + 1); }
return V;
}
return null;
}
var r = ["id", "globalId", "tipo", "nome", "nomeIfc", "familia", "sistemaIfc",
"descricao", "descricaoFonte",
"etapa", "codOrc", "fase", "tag",
"tarefa",
"disciplinaPeca", "detalhe",
"montagem",
"folhas",
"materiais"];
var s = ["etapa", "codOrc", "fase", "tarefa", "disciplinaPeca", "detalhe", "montagem", "folhas", "vol"];
function t(P) {
var Q = {};
for (var R = 0; R < r.length; R++) {
var S = r[R];
var T = P ? P[S] : null;
Q[S] = (S === "id") ? f(T) : q(T == null ? "" : T);
}
return Q;
}
function u(P) {
var Q = e(P), R = Q.lastIndexOf(":");
return R < 0 ? Q : Q.slice(R + 1);
}
function v(P) {
if (!P || typeof P !== "object") return null;
var Q = { portaDe: {}, ligacao: q(P.ligacao) || {}, portasDe: {},
dirPorta: q(P.dirPorta) || {}, nPortas: f(P.nPortas), nLigacoes: f(P.nLigacoes) };
var R;
for (R in (P.portaDe || {})) {
if (Object.prototype.hasOwnProperty.call(P.portaDe, R)) Q.portaDe[R] = u(P.portaDe[R]);
}
for (R in (P.portasDe || {})) {
if (!Object.prototype.hasOwnProperty.call(P.portasDe, R)) continue;
var S = P.portasDe[R];
Q.portasDe[u(R)] = Array.isArray(S) ? S.slice() : [];
}
return Q;
}
function w(P, Q) {
if (!P || typeof P !== "object") return null;
var R = e(Q);
var S = { portaDe: {}, ligacao: P.ligacao || {}, portasDe: {},
dirPorta: P.dirPorta || {}, nPortas: f(P.nPortas), nLigacoes: f(P.nLigacoes) };
var T;
for (T in (P.portaDe || {})) {
if (Object.prototype.hasOwnProperty.call(P.portaDe, T)) S.portaDe[T] = R + ":" + u(P.portaDe[T]);
}
for (T in (P.portasDe || {})) {
if (Object.prototype.hasOwnProperty.call(P.portasDe, T)) S.portasDe[R + ":" + u(T)] = P.portasDe[T];
}
return S;
}
function x(P) {
P = P || {};
var Q = e(P.arquivoId);
if (!Q) return { ok: false, erro: "sem arquivoId — o cache seria impossível de achar" };
var R = [], S = {};
var T = P.geometrias || [];
for (var U = 0; U < T.length; U++) {
var V = T[U]; if (!V) continue;
var W = e(V.gid !== undefined ? V.gid : V.g);
if (!W || S[W]) continue;
S[W] = 1;
R.push({ g: W, pos: m(V.pos), nor: m(V.nor), idx: n(V.idx) });
}
if (!R.length) return { ok: false, erro: "nenhuma geometria — não há o que guardar" };
var X = [], Y = P.instancias || [];
for (var Z = 0; Z < Y.length; Z++) {
var _ = Y[Z]; if (!_) continue;
var $ = e(_.gid !== undefined ? _.gid : _.g);
if (!S[$]) continue;
X.push({ e: f(_.e), g: $, m: o(_.m), cor: m(_.cor) });
}
if (!X.length) return { ok: false, erro: "nenhuma instância — a cena sairia vazia" };
var aa = [], ba = P.elementos || [];
for (var ca = 0; ca < ba.length; ca++) aa.push(t(ba[ca]));
var da = {
v: b,
arquivoId: Q,
nome: e(P.nome),
bytesArquivo: f(P.bytesArquivo),
criadoEm: e(P.criadoEm),
webIfc: e(P.webIfc),
three: e(P.three),
origem: o(P.origem && P.origem.length === 3 ? P.origem : [0, 0, 0]),
geometrias: R,
instancias: X,
elementos: aa,
tipos: q(P.tipos) || {},
carimbos: p(P.carimbos),
qto: p(P.qto),
familias: p(P.familias),
sistemas: p(P.sistemas),
pavimentos: q(P.pavimentos) || [],
topologia: v(P.topologia),
bitolas: p(P.bitolas),
fatorLen: f(P.fatorLen) || 1,
avisoGeometria: e(P.avisoGeometria),
nEl: f(P.nEl) || aa.length,
nTri: f(P.nTri)
};
return { ok: true, reg: da };
}
function y(P, Q) {
if (!P || typeof P !== "object") return { ok: false, motivo: "não há nada guardado para este arquivo" };
if (f(P.v) !== b) return { ok: false, motivo: "o formato do cache mudou (v" + f(P.v) + " → v" + b + ") — vou converter de novo" };
var R = e(Q);
if (R && e(P.arquivoId) !== R) return { ok: false, motivo: "o arquivo mudou desde que foi convertido" };
if (!P.geometrias || !P.geometrias.length) return { ok: false, motivo: "o cache está sem geometria" };
if (!P.instancias || !P.instancias.length) return { ok: false, motivo: "o cache está sem as peças" };
var S = {};
for (var T = 0; T < P.geometrias.length; T++) S[e(P.geometrias[T].g)] = 1;
for (var U = 0; U < P.instancias.length; U++) {
if (!S[e(P.instancias[U].g)]) return { ok: false, motivo: "o cache está incompleto (peça sem geometria)" };
}
return { ok: true, motivo: "" };
}
function z(P, Q) {
var R = y(P, "");
if (!R.ok) return { ok: false, erro: R.motivo };
var S = e(Q);
if (!S) return { ok: false, erro: "sem identificador de modelo para montar" };
var T = {};
for (var U = 0; U < P.geometrias.length; U++) T[e(P.geometrias[U].g)] = P.geometrias[U];
var V = P.qto || {}, W = P.carimbos || {};
var X = [];
for (var Y = 0; Y < (P.elementos || []).length; Y++) {
var Z = P.elementos[Y], _ = {};
for (var $ = 0; $ < r.length; $++) _[r[$]] = Z[r[$]];
var aa = W[Z.id];
if (aa) {
for (var ba = 0; ba < s.length; ba++) {
var ca = s[ba];
if (!(ca in Z) && aa[ca] != null && e(aa[ca])) _[ca] = aa[ca];
}
}
_.mid = S;
_.uid = S + ":" + _.id;
_.arquivo = P.nome;
_.qto = V[_.id] || null;
X.push(_);
}
return {
ok: true,
modelo: {
arquivoId: P.arquivoId, nome: P.nome, mid: S,
geometrias: T,
instancias: P.instancias,
elementos: X,
tipos: P.tipos || {}, carimbos: P.carimbos || {}, qto: V,
familias: P.familias || {}, sistemas: P.sistemas || {},
pavimentos: P.pavimentos || [], topologia: w(P.topologia, S),
bitolas: P.bitolas || {}, fatorLen: f(P.fatorLen) || 1,
origem: P.origem, nEl: f(P.nEl), nTri: f(P.nTri),
bytesArquivo: f(P.bytesArquivo), criadoEm: P.criadoEm, avisoGeometria: e(P.avisoGeometria)
}
};
}
function A(P) {
if (!P) return 0;
var Q = 0, R;
for (R = 0; R < (P.geometrias || []).length; R++) {
var S = P.geometrias[R];
Q += (S.pos ? S.pos.byteLength : 0) + (S.nor ? S.nor.byteLength : 0) + (S.idx ? S.idx.byteLength : 0);
}
for (R = 0; R < (P.instancias || []).length; R++) Q += 16 * 8 + 4 * 4 + 24;
Q += (P.elementos || []).length * 280;
Q += Object.keys(P.qto || {}).length * 120;
Q += Object.keys(P.carimbos || {}).length * 80;
Q += Object.keys(P.familias || {}).length * 80;
Q += Object.keys(P.sistemas || {}).length * 60;
return Q;
}
function B() { return { v: b, entradas: {} }; }
function C(P) {
if (!P || typeof P !== "object" || !P.entradas) return B();
if (f(P.v) !== b) return B();
var Q = B();
for (var R in P.entradas) {
if (!Object.prototype.hasOwnProperty.call(P.entradas, R)) continue;
var S = P.entradas[R] || {};
Q.entradas[R] = {
arquivoId: R, nome: e(S.nome), bytes: f(S.bytes),
usadoEm: f(S.usadoEm), obras: (Array.isArray(S.obras) ? S.obras.map(e).filter(Boolean) : [])
};
}
return Q;
}
function D(P, Q) {
var R = C(P);
var S = e(Q && Q.arquivoId);
if (!S) return R;
var T = R.entradas[S] || { obras: [] };
var U = T.obras.slice();
var V = e(Q.obraId);
if (V && U.indexOf(V) < 0) U.push(V);
R.entradas[S] = {
arquivoId: S,
nome: e(Q.nome) || T.nome || "",
bytes: f(Q.bytes) || f(T.bytes),
usadoEm: f(Q.em) || f(T.usadoEm),
obras: U
};
return R;
}
function E(P, Q, R, S) {
var T = C(P);
var U = e(Q);
if (!U || !T.entradas[U]) return T;
T.entradas[U].usadoEm = f(R) || T.entradas[U].usadoEm;
var V = e(S);
if (V && T.entradas[U].obras.indexOf(V) < 0) T.entradas[U].obras.push(V);
return T;
}
function F(P, Q) {
var R = C(P);
var S = Array.isArray(Q) ? Q : [Q];
for (var T = 0; T < S.length; T++) delete R.entradas[e(S[T])];
return R;
}
function G(P, Q, R) {
var S = C(P);
var T = {};
var U = Q || [];
for (var V = 0; V < U.length; V++) {
var W = k(U[V], R);
if (W) T[W] = 1;
}
var X = [], Y = [];
for (var Z in S.entradas) {
if (!Object.prototype.hasOwnProperty.call(S.entradas, Z)) continue;
if (!T[Z]) { X.push(Z); delete S.entradas[Z]; }
}
for (var _ in T) {
if (!Object.prototype.hasOwnProperty.call(T, _)) continue;
if (!S.entradas[_]) { Y.push(_); S.entradas[_] = { arquivoId: _, nome: "um modelo guardado que o índice já não reconhecia", bytes: 0, usadoEm: 0, obras: [] }; }
}
return { indice: S, sumiram: X, orfaos: Y };
}
function H(P, Q) {
Q = Q || {};
var R = f(Q.precisa);
var S = {};
var T = Q.protegidos || [];
for (var U = 0; U < T.length; U++) S[e(T[U])] = 1;
var V = e(Q.obraId);
var W = C(P);
var X = [];
for (var Y in W.entradas) {
if (!Object.prototype.hasOwnProperty.call(W.entradas, Y)) continue;
if (S[Y]) continue;
var Z = W.entradas[Y];
var _ = V && Z.obras.indexOf(V) >= 0;
if (_) continue;
X.push(Z);
}
X.sort(function (ca, da) { return (ca.usadoEm || 0) - (da.usadoEm || 0); });
var $ = [], aa = 0;
for (var ba = 0; ba < X.length && aa < R; ba++) {
$.push(X[ba].arquivoId);
aa += f(X[ba].bytes);
}
return {
descartar: $,
liberado: aa,
suficiente: aa >= R,
nomes: $.map(function (ca) { return (W.entradas[ca] && W.entradas[ca].nome) || ca; })
};
}
function I(P) {
var Q = C(P), R = 0;
for (var S in Q.entradas) { if (Object.prototype.hasOwnProperty.call(Q.entradas, S)) R += f(Q.entradas[S].bytes); }
return R;
}
var J = 300 * 1024 * 1024;
var K = 0.8;
function L(P, Q, R) {
try { if (P && P.log) P.log(Q, R); else if (typeof console !== "undefined" && console.warn) console.warn("[bimcache] " + Q, R && R.message ? R.message : R || ""); } catch (S) {}
}
function M(P, Q) {
Q = Q || {};
var R = f(Q.teto) > 0 ? f(Q.teto) : J;
var S = R * (f(Q.alvoFracao) > 0 ? f(Q.alvoFracao) : K);
var T = C(P), U = B(), V;
for (V in T.entradas) {
if (Object.prototype.hasOwnProperty.call(T.entradas, V) && T.entradas[V].bytes > 0) U.entradas[V] = T.entradas[V];
}
var W = I(U);
if (W <= R) return { excede: false, total: W, descartar: [], liberado: 0, nomes: [] };
var X = H(U, { precisa: W - S, obraId: Q.obraId, protegidos: Q.protegidos });
return { excede: true, total: W, descartar: X.descartar, liberado: X.liberado, nomes: X.nomes };
}
function N(P, Q, R) {
R = R || {};
var S = e(Q) || "default";
var T = R.emUso || {};
var U = {}, V = R.protegidos || [], W;
for (W = 0; W < V.length; W++) U[e(V[W])] = 1;
var X = { ok: false, apagados: [], orfasMantidas: 0, total: 0 };
var Y = null;
function Z(_) {
return Promise.resolve().then(function () { return P.del(h(S, _)); }).then(function () {
Y = F(Y, [_]); X.apagados.push(_); return true;
}, function ($) { L(R, "não consegui apagar " + _, $); return false; });
}
return Promise.resolve().then(function () {
return Promise.all([P.get(i(S)), P.chaves(c)]);
}).then(function (_) {
Y = G(C(_[0]), _[1] || [], S).indice;
var $ = Promise.resolve();
Object.keys(Y.entradas).forEach(function (aa) {
if (Y.entradas[aa].bytes > 0) return;
var ba = (T[aa] || []).filter(Boolean);
if (ba.length || U[aa]) {
Y.entradas[aa].obras = ba; X.orfasMantidas++;
return;
}
$ = $.then(function () { return Z(aa); });
});
return $;
}).then(function () {
var _ = M(Y, { teto: R.teto, alvoFracao: R.alvoFracao, obraId: R.obraId, protegidos: R.protegidos });
var $ = Promise.resolve();
_.descartar.forEach(function (aa) { $ = $.then(function () { return Z(aa); }); });
return $;
}).then(function () {
X.total = I(Y);
return Promise.resolve().then(function () { return P.set(i(S), Y); }).then(function () { X.ok = true; }, function (_) { L(R, "não consegui gravar o índice", _); });
}).then(function () { return X; }, function (_) {
L(R, "manutenção do cache falhou", _);
return X;
});
}
var O = {
V: b,
PREFIXO: c,
MARCA_INDICE: d,
prefixoDe: g,
chaveIndice: i,
ehChaveLegado: l,
CAMPOS_ELEMENTO: r,
chave: h,
ehChaveDeModelo: j,
arquivoIdDaChave: k,
montar: x,
conferir: y,
paraCena: z,
tamanho: A,
indiceVazio: B,
indiceNormal: C,
registrar: D,
marcarUso: E,
remover: F,
reparar: G,
lru: H,
total: I,
TETO_BYTES: J,
ALVO_FRACAO: K,
planoTeto: M,
aparar: N
};
a.BimCache = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
