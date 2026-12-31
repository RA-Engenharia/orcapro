/*RA:90af2977554d5b13ac1973eba00fc369:a54cbf8dab5a146ab5502aff767d770a*/
(function (a) {
"use strict";
function b(J) { return String(J == null ? "" : J); }
function c(J) { var K = +J; return isFinite(K) ? K : 0; }
function d(J, K) {
if (Array.isArray(J) && J.length === 3) return [c(J[0]), c(J[1]), c(J[2])];
return K ? K.slice() : [0, 0, 0];
}
function e(J) { var K = +J; if (!isFinite(K)) return 0; return K < 0 ? 0 : (K > 1 ? 1 : K); }
function f(J) {
var K = d(J);
return [K[0], -K[2], K[1]];
}
function g(J) {
var K = d(J);
return [K[0], K[2], -K[1]];
}
function h(J) {
var K = d(J), L = Math.sqrt(K[0] * K[0] + K[1] * K[1] + K[2] * K[2]);
if (L < 1e-12) return [0, 0, -1];
return [K[0] / L, K[1] / L, K[2] / L];
}
var i = ["linha", "seta", "nuvem", "texto", "retangulo", "livre"];
var j = 2000;
var k = ["aberto", "resolvido", "fechado"];
var l = 10;
function m(J) {
J = J || {};
var K = d(J.pos);
var L = Array.isArray(J.alvo) && J.alvo.length === 3 ? d(J.alvo) : null;
var M = Array.isArray(J.dir) && J.dir.length === 3 ? h(J.dir) : null;
if (!L && M) {
var N = c(J.dist) || l;
L = [K[0] + M[0] * N, K[1] + M[1] * N, K[2] + M[2] * N];
}
if (!L) L = [K[0], K[1], K[2] - l];
return {
pos: K,
alvo: L,
up: Array.isArray(J.up) && J.up.length === 3 ? h(J.up) : [0, 1, 0],
fov: c(J.fov) || 60,
orto: !!J.orto
};
}
function n(J) {
return h([J.alvo[0] - J.pos[0], J.alvo[1] - J.pos[1], J.alvo[2] - J.pos[2]]);
}
function o(J) {
var K = [J.alvo[0] - J.pos[0], J.alvo[1] - J.pos[1], J.alvo[2] - J.pos[2]];
return Math.sqrt(K[0] * K[0] + K[1] * K[1] + K[2] * K[2]);
}
function p(J) {
J = J || {};
var K = i.indexOf(b(J.tipo)) >= 0 ? b(J.tipo) : "";
if (!K) return null;
var L = [];
var M = Array.isArray(J.pts) ? J.pts : [];
for (var N = 0; N < M.length; N++) {
var O = M[N];
if (!Array.isArray(O) || O.length < 2) continue;
var P = [e(O[0]), e(O[1])];
if (K === "livre") { P = [Math.round(P[0] * 1e4) / 1e4, Math.round(P[1] * 1e4) / 1e4]; if (L.length >= j) break; }
L.push(P);
}
if (K === "texto") { if (!L.length || !b(J.texto).trim()) return null; }
else if (L.length < 2) return null;
return {
tipo: K, pts: L,
cor: /^#[0-9a-fA-F]{6}$/.test(b(J.cor)) ? b(J.cor).toLowerCase() : "#e11d48",
texto: b(J.texto)
};
}
function q(J) {
J = J || {};
var K = b(J.texto).trim();
if (!K) return null;
return {
autor: b(J.autor),
em: b(J.em),
texto: K,
status: k.indexOf(b(J.status)) >= 0 ? b(J.status) : "aberto"
};
}
var r = ["clicado", "iguais", "todas"];
var s = { linha: "Linha oculta", sombreado: "Sombreado", textura: "Textura", realista: "Realista" };
function t(J) {
var K = { desenho: !!(J && J.desenho) };
if (J && s[b(J.visual)]) K.visual = b(J.visual);
return K;
}
var u = { dist: 2, area: 3, ang: 3 };
function v(J) {
var K = [], L = {};
(Array.isArray(J) ? J : []).forEach(function (M) {
var N = b(M).trim();
if (N && !L[N]) { L[N] = 1; K.push(N); }
});
return K;
}
function w(J) {
if (!Array.isArray(J) || J.length !== 3) return null;
for (var K = 0; K < 3; K++) if (J[K] === null || J[K] === "" || !isFinite(+J[K])) return null;
return [+J[0], +J[1], +J[2]];
}
var x = { google: 1, entorno: 1, terreno: 1, satelite: 1, planta: 1, chao: 1 };
function y(J) {
J = J || {};
var K = b(J.tipo);
if (!u[K]) return null;
var L = [];
(Array.isArray(J.pts) ? J.pts : []).forEach(function (O) { var P = w(O); if (P) L.push(P); });
if (K === "area" ? L.length < 3 : L.length !== u[K]) return null;
var M = { tipo: K, pts: L, horizontal: !!J.horizontal };
var N = (Array.isArray(J.mapa) ? J.mapa : []).map(b).filter(function (O) { return x[O]; });
if (N.length) M.mapa = N;
return M;
}
function z(J, K) {
var L = v(J), M = v(K);
if (!M.length) return { isolados: [], ocultos: [] };
if (L.length && L.length < M.length) return { isolados: L, ocultos: [] };
return { isolados: [], ocultos: M };
}
function A(J) {
J = J || {};
var K = b(J.nome).trim();
if (!K) return null;
var L = [];
(Array.isArray(J.marcacoes) ? J.marcacoes : []).forEach(function (S) {
var T = p(S); if (T) L.push(T);
});
var M = [];
(Array.isArray(J.comentarios) ? J.comentarios : []).forEach(function (S) {
var T = q(S); if (T) M.push(T);
});
var N = (J.cortes && J.cortes.planta) || {}, O = (J.cortes && J.cortes.livre) || {};
var P = J.visibilidade || {};
var Q = [];
(Array.isArray(J.medidas) ? J.medidas : []).forEach(function (S) { var T = y(S); if (T) Q.push(T); });
var R = J.cotaRede || {};
return {
id: b(J.id),
obraId: b(J.obraId),
nome: K,
criadoEm: b(J.criadoEm),
atualizadoEm: b(J.atualizadoEm),
autor: b(J.autor),
completa: J.completa === true,
origem: b(J.origem),
camera: J.camera === null ? null : m(J.camera),
cortes: {
planta: { on: !!N.on, y: c(N.y), frac: (N.frac == null || N.frac === "" || !isFinite(+N.frac)) ? null : e(N.frac) },
livre: { on: !!O.on,
plano: (Array.isArray(O.plano) && O.plano.length === 4) ? O.plano.map(c) : [0, 0, 0, 0],
az: ((Math.round(c(O.az)) % 360) + 360) % 360,
inc: Math.max(0, Math.min(90, Math.round(c(O.inc)))),
inv: !!O.inv,
pos: (O.pos == null || O.pos === "" || !isFinite(+O.pos)) ? 0.5 : e(O.pos) }
},
visibilidade: {
ocultos: v(P.ocultos),
isolados: v(P.isolados),
raioX: !!P.raioX,
raioXAlvo: P.raioX ? v(P.raioXAlvo) : []
},
aparencias: (Array.isArray(J.aparencias) ? J.aparencias : []).map(function (S) {
return { chave: b(S && S.chave), cor: d(S && S.cor, [1, 1, 1]), alpha: (S && S.alpha != null) ? c(S.alpha) : 1 };
}).filter(function (S) { return !!S.chave; }),
modelos: (Array.isArray(J.modelos) ? J.modelos : []).map(function (S) {
return { arquivoId: b(S && S.arquivoId), modeloId: b(S && S.modeloId), visivel: !(S && S.visivel === false), alpha: (S && S.alpha != null) ? c(S.alpha) : 1 };
}).filter(function (S) { return !!(S.arquivoId || S.modeloId); }),
estilo: t(J.estilo),
medidas: Q,
cotaRede: {
on: !!R.on,
modo: r.indexOf(b(R.modo)) >= 0 ? b(R.modo) : "clicado",
fixados: R.on ? v(R.fixados) : [],
chave: R.on ? b(R.chave) : ""
},
marcacoes: L,
comentarios: M,
miniatura: b(J.miniatura),
pasta: B(J.pasta),
descricao: b(J.descricao),
referencia: C(J.referencia),
origemId: b(J.origemId),
vista3d: J.vista3d === true,
travada: J.travada === true
};
}
function B(J) {
return b(J).split("/").map(function (K) { return K.replace(/^\s+|\s+$/g, ""); }).filter(function (K) { return !!K; }).join("/");
}
function C(J) {
if (!J || typeof J !== "object") return null;
var K = b(J.chave).trim();
if (!K) return null;
return { tipo: J.tipo === "pdf" ? "pdf" : "imagem", chave: K, rotulo: b(J.rotulo), fonte: b(J.fonte) };
}
function D(J) {
var K = {}, L = [];
(Array.isArray(J) ? J : []).forEach(function (M) {
if (!M) return;
var N = B(M.pasta) || "Sem pasta";
if (!K[N]) { K[N] = { pasta: N, vistas: [] }; L.push(K[N]); }
K[N].vistas.push(M);
});
L.sort(function (M, N) {
if (M.pasta === "Sem pasta") return 1; if (N.pasta === "Sem pasta") return -1;
return M.pasta < N.pasta ? -1 : M.pasta > N.pasta ? 1 : 0;
});
return L;
}
function E(J, K, L) {
if (!J) return null;
var M = K || {};
return A({
id: J.id, obraId: J.obraId, nome: J.nome, autor: J.autor,
criadoEm: J.criadoEm, atualizadoEm: b(L),
comentarios: J.comentarios, marcacoes: J.marcacoes, miniatura: J.miniatura,
pasta: J.pasta, descricao: J.descricao, referencia: J.referencia, origemId: J.origemId, origem: J.origem,
vista3d: J.vista3d, travada: J.travada,
completa: true,
camera: M.camera, cortes: M.cortes, visibilidade: M.visibilidade,
aparencias: M.aparencias, modelos: M.modelos, estilo: M.estilo,
medidas: M.medidas, cotaRede: M.cotaRede
});
}
function F(J) {
if (!J) return [];
var K = [];
if (J.completa !== true && J.origem !== "bcf") return ["só a câmera (gravada antes da correção) — ajuste e clique em Regravar"];
if (J.completa !== true) K.push("importada do BCF");
var L = J.cortes || {};
if (L.planta && L.planta.on) K.push("planta (corte a " + Math.round((L.planta.frac == null ? 0.62 : L.planta.frac) * 100) + "% da altura)");
else if (L.livre && L.livre.on) K.push("corte livre");
var M = J.visibilidade || {};
var N = (M.isolados || []).length, O = (M.ocultos || []).length;
if (N) K.push(N + (N === 1 ? " peça isolada" : " peças isoladas"));
else if (O) K.push(O + (O === 1 ? " peça oculta" : " peças ocultas"));
if (M.raioX) K.push("raio-X");
var P = (J.medidas || []).length;
if (P) K.push(P + (P === 1 ? " cota" : " cotas"));
if (J.cotaRede && J.cotaRede.on) K.push("cotas da rede");
if ((J.aparencias || []).length) K.push("cores");
if (J.estilo && J.estilo.desenho) K.push("estilo desenho");
if (J.estilo && J.estilo.visual && J.estilo.visual !== "sombreado") K.push("estilo " + (s[J.estilo.visual] || J.estilo.visual).toLowerCase());
var Q = (J.modelos || []).filter(function (R) { return R.visivel === false; }).length;
if (Q) K.push(Q + (Q === 1 ? " modelo desligado" : " modelos desligados"));
if (!K.length || (K.length === 1 && J.completa !== true)) K.push("modelo inteiro, sem corte");
return K;
}
function G(J, K) {
var L = {};
(K || []).forEach(function (S) { if (S && S.chave) L[S.chave] = 1; });
function M(S) {
var T = [], U = [];
(S || []).forEach(function (V) { (L[V] ? T : U).push(V); });
return { vivas: T, perdidas: U };
}
var N = M(J && J.visibilidade && J.visibilidade.ocultos);
var O = M(J && J.visibilidade && J.visibilidade.isolados);
var P = M((J && J.aparencias || []).map(function (S) { return S.chave; }));
var Q = M(J && J.visibilidade && J.visibilidade.raioX ? J.visibilidade.raioXAlvo : []);
var R = M(J && J.cotaRede && J.cotaRede.on ? J.cotaRede.fixados : []);
return {
ocultos: N.vivas, isolados: O.vivas,
raioXAlvo: Q.vivas, cotaFixados: R.vivas,
aparencias: (J && J.aparencias || []).filter(function (S) { return L[S.chave]; }),
naoLocalizadas: N.perdidas.concat(O.perdidas, P.perdidas, Q.perdidas, R.perdidas).filter(function (S, T, U) { return U.indexOf(S) === T; })
};
}
function H(J, K, L, M) {
var N = [], O = 0, P = 0, Q = 0;
var R = typeof K === "function" ? K : function (T) { return K && K[T] || null; };
function S(T) {
var U = [];
(Array.isArray(T) ? T : []).forEach(function (V) {
P++; var W = R(b(V));
if (W) U.push(W); else O++;
});
return U;
}
(J && Array.isArray(J.vistas) ? J.vistas : []).forEach(function (T) {
if (!T || !b(T.nome).trim()) { Q++; return; }
var U = T.visibilidade || {};
var V = A({
id: b(T.id), obraId: b(L), nome: T.nome, criadoEm: b(M), atualizadoEm: b(M), autor: b(T.autor || (J && J.autor)),
completa: true, origem: "pacote", origemId: b(T.origemId || T.id),
pasta: T.pasta, descricao: T.descricao, referencia: T.referencia,
camera: T.camera, cortes: T.cortes,
visibilidade: { isolados: S(U.isolados), ocultos: S(U.ocultos), raioX: !!U.raioX, raioXAlvo: S(U.raioXAlvo) },
aparencias: (Array.isArray(T.aparencias) ? T.aparencias : []).map(function (W) {
var X = R(b(W && (W.gid || W.chave))); P++; if (!X) O++;
return X ? { chave: X, cor: W.cor, alpha: W.alpha } : null;
}).filter(function (W) { return !!W; }),
estilo: T.estilo, medidas: T.medidas, modelos: [],
cotaRede: T.cotaRede ? { on: !!T.cotaRede.on, modo: T.cotaRede.modo, fixados: S(T.cotaRede.fixados) } : null
});
if (V) N.push(V);
});
return { vistas: N, pecasFaltando: O, pecasTotal: P, semNome: Q };
}
var I = {
TIPOS_MARCA: i,
pasta: B, referencia: C, porPasta: D, doPacote: H,
STATUS: k,
DIST_ALVO_PADRAO: l,
cenaParaIfc: f,
ifcParaCena: g,
normalizado: h,
camera: m,
direcaoDe: n,
distanciaDe: o,
marcacao: p,
comentario: q,
medida: y,
escolherVisibilidade: z,
vista: A,
regravar: E,
resumo: F,
resolver: G
};
a.BimVista = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
