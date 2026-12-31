/*RA:bd5846469703423e621232ba1a9ac52c:1c90ab24b5b8afc4a348bc7d37aa93b9*/
(function (a) {
"use strict";
function b(n, o) { return !!n && typeof n === "object" && Object.prototype.hasOwnProperty.call(n, o); }
function c(n) { return (typeof n === "number" && isFinite(n)) ? n : 0; }
function d(n) { return Array.isArray(n) ? n : []; }
function e(n) { return String(n == null ? "" : n); }
function f(n, o) {
if (n && n.predTipoRede && b(n.predTipoRede, o)) return e(n.predTipoRede[o]);
if (n && n.predTipo && b(n.predTipo, o)) return e(n.predTipo[o]);
return "TI";
}
function g(n, o) {
if (n && n.predLagTipo && b(n.predLagTipo, o)) return c(n.predLagTipo[o]);
if (n && n.predTipoRede && b(n.predTipoRede, o)) return null;
if (n && n.predLag && b(n.predLag, o)) return c(n.predLag[o]);
return null;
}
function h(n, o) {
var p = n.map(function (q, r) { return { x: q, i: r, k: o(q, r) }; });
p.sort(function (q, r) { return q.k !== r.k ? q.k - r.k : q.i - r.i; });
return p.map(function (q) { return q.x; });
}
var i = { nos: 150, camada: 30, largura: 6000, altura: 4000 };
var j = { w: 180, h: 64, gapX: 70, gapY: 24, margem: 24 };
var k = 1e12;
var l = [
{ campo: "folga", onde: "nos[].folga", perm: "folga", rotulo: "folga (dias úteis)",
motivo: "folga é planejamento interno: no papel do contratante ela vira argumento de que a obra podia ser mais rápida" },
{ campo: "critico", onde: "nos[].critico", perm: "caminhoCritico", rotulo: "nó crítico",
motivo: "caminho crítico é leitura de gestão interna (decisão da frente 11/09/2026, js/cronodocs.js)" },
{ campo: "critico", onde: "arestas[].critico", perm: "caminhoCritico", rotulo: "elo crítico",
motivo: "a aresta grossa é o caminho crítico desenhado — mesma regra do campo do nó" },
{ campo: "caminhoCritico", onde: "caminhoCritico", perm: "caminhoCritico", rotulo: "caminho crítico",
motivo: "caminho crítico é leitura de gestão interna (decisão da frente 11/09/2026, js/cronodocs.js)" },
{ campo: "gargalos", onde: "gargalos", perm: "caminhoCritico", rotulo: "gargalos da rede",
motivo: "gargalo é diagnóstico interno de sequenciamento; no documento de fora vira mapa de onde pressionar" }
];
var m = {
LIM: i, GEO: j, RESTRITOS: l,
NIVEIS: ["etapa", "folha"],
camposInternos: function () {
return l.map(function (n) {
return { campo: n.campo, onde: n.onde, perm: n.perm, rotulo: n.rotulo, motivo: n.motivo };
});
},
montar: function (n, o) {
o = o || {};
var p = e(o.nivel) === "folha" ? "folha" : "etapa";
var q = [];
if (!n || typeof n !== "object") {
return this._nao("Não recebi o cronograma. O fluxograma se monta sobre o resultado de Cronograma.estimar(orc, null, {eap: true}).");
}
if (!Array.isArray(n.etapas) || !n.etapas.length) {
return this._nao("Este orçamento não tem etapa nenhuma — sem etapa não há rede para desenhar. Cadastre as etapas na aba Orçamento.");
}
if (p === "folha" && !Array.isArray(n.atividades)) {
return this._nao("O nível “por subetapa” precisa da árvore EAP, e ela não veio no cronograma — chame Cronograma.estimar(orc, override, {eap: true}). O nível “por etapa” funciona sem ela.");
}
var r = {
w: c(o.w) > 0 ? c(o.w) : j.w,
h: c(o.h) > 0 ? c(o.h) : j.h,
gapX: c(o.gapX) > 0 ? c(o.gapX) : j.gapX,
gapY: c(o.gapY) > 0 ? c(o.gapY) : j.gapY,
margem: (o.margem != null && c(o.margem) >= 0) ? c(o.margem) : j.margem
};
var s = p === "folha" ? this._nosFolha(n, q) : this._nosEtapa(n, q);
var t = s.nos, u = s.elos;
if (!t.length) {
return this._nao(p === "folha"
? "Nenhuma subetapa com serviço neste orçamento — não há nó para desenhar no nível “por subetapa”. Use o nível “por etapa”."
: "Nenhuma etapa aproveitável neste orçamento.");
}
var v = {}, w = [];
t = t.filter(function (Z) {
if (b(v, Z.id)) { w.push(Z.id); return false; }
v[Z.id] = Z; return true;
});
if (w.length) q.push({ tipo: "id-repetido", ids: w.slice(0, 12), quantidade: w.length,
msg: w.length + " nó(s) deste orçamento têm o MESMO código de outro e ficaram de fora do desenho (o primeiro de cada par ficou). Isso costuma vir de etapa ou subetapa copiada — confira a EAP antes de usar este fluxograma para decidir sequência." });
u = u.filter(function (Z) { return b(v, Z.de) && b(v, Z.para) && Z.de !== Z.para; });
var x = this._camadas(t, u, v, q);
t.forEach(function (Z) { Z.camada = x.camada[Z.id]; });
this._contarRede(t, u, v, x.ordem, q);
var y = 0;
t.forEach(function (Z) { if (Z.camada > y) y = Z.camada; });
var z = [], A;
for (A = 0; A <= y; A++) z.push([]);
t.forEach(function (Z) { z[Z.camada].push(Z.id); });
var B = o.reduzir !== false;
var C = c(o.passadas) > 0 ? Math.min(20, Math.round(c(o.passadas))) : 4;
var D = this._cruzamentos(z, u, v, r);
var E = { regua: "segmentos reta centro-a-centro das arestas, pares que se cruzam de verdade (ponta comum não conta)",
medido: D.n !== null, antes: D.n, depois: D.n,
passadas: 0, revertido: false, motivo: D.motivo };
if (B) {
var F = z.map(function (Z) { return Z.slice(); });
for (var G = 0; G < C; G++) {
this._medianas(z, u, v, true);
this._medianas(z, u, v, false);
}
E.passadas = C;
if (E.medido) {
var H = this._cruzamentos(z, u, v, r);
if (H.n !== null && H.n > D.n) {
for (A = 0; A <= y; A++) z[A] = F[A];
E.depois = D.n; E.revertido = true;
} else E.depois = H.n === null ? D.n : H.n;
}
}
var I = 0;
z.forEach(function (Z) { if (Z.length > I) I = Z.length; });
var J = I * r.h + Math.max(0, I - 1) * r.gapY;
z.forEach(function (Z, _) {
var $ = Z.length * r.h + Math.max(0, Z.length - 1) * r.gapY;
var aa = r.margem + (J - $) / 2;
Z.forEach(function (ba, ca) {
var da = v[ba];
da.linha = ca;
da.x = r.margem + _ * (r.w + r.gapX);
da.y = aa + ca * (r.h + r.gapY);
da.w = r.w; da.h = r.h;
});
});
var K = this._rotear(t, u, v, r);
var L = K.arestas;
var M = r.margem, N = r.margem;
t.forEach(function (Z) {
if (Z.x + Z.w + r.margem > M) M = Z.x + Z.w + r.margem;
if (Z.y + Z.h + r.margem > N) N = Z.y + Z.h + r.margem;
});
if (K.maxY + r.margem > N) N = K.maxY + r.margem;
if (K.minY - r.margem < 0) {
var O = r.margem - K.minY;
t.forEach(function (Z) { Z.y += O; });
L.forEach(function (Z) { Z.pontos.forEach(function (_) { _.y += O; }); });
N += O;
}
M = Math.round(M); N = Math.round(N);
var P = z.map(function (Z, _) {
return { indice: _, nos: Z.length, ids: Z.slice() };
});
var Q = c(o.maxGargalos) > 0 ? Math.round(c(o.maxGargalos)) : 10;
var R = c(o.limiarConvergencia) >= 2 ? Math.round(c(o.limiarConvergencia)) : 3;
var S = h(t.filter(function (Z) { return Z.caminhos > 1; }), function (Z) {
return -Z.caminhos;
}).slice(0, Q).map(function (Z) {
return { id: Z.id, numero: Z.numero, nome: Z.nome, caminhos: Z.caminhos,
aproximado: !!Z.caminhosAproximado, entradas: Z.entradas, saidas: Z.saidas,
antecessores: Z.antecessores, sucessores: Z.sucessores, camada: Z.camada };
});
if (!S.length) {
var T = t.filter(function (Z) { return Z.predsExplicito === false; }).length;
q.push({ tipo: "sem-gargalo", nos: t.length, semRede: T,
msg: "Nenhum nó concentra mais de um caminho: esta rede é uma corrente (" + t.length + " nó(s), um atrás do outro)" +
(T ? " — " + T + " deles seguem a sequência automática, sem “Depende de” declarado" : "") +
". Gargalo só existe onde caminhos se separam e voltam a se juntar; declare as dependências reais para o macrofluxo ter o que mostrar." });
}
var U = t.filter(function (Z) { return Z.entradas >= R; }).map(function (Z) {
return { id: Z.id, numero: Z.numero, nome: Z.nome, entradas: Z.entradas, camada: Z.camada };
});
var V = t.filter(function (Z) { return Z.saidas >= R; }).map(function (Z) {
return { id: Z.id, numero: Z.numero, nome: Z.nome, saidas: Z.saidas, camada: Z.camada };
});
var W = { nos: i.nos, camada: i.camada, largura: i.largura, altura: i.altura };
if (o.limites) {
if (c(o.limites.nos) > 0) W.nos = c(o.limites.nos);
if (c(o.limites.camada) > 0) W.camada = c(o.limites.camada);
if (c(o.limites.largura) > 0) W.largura = c(o.limites.largura);
if (c(o.limites.altura) > 0) W.altura = c(o.limites.altura);
}
var X = this._denso(t.length, I, M, N, W, p);
var Y = {
ok: true, nivel: p,
nos: t.slice().sort(function (Z, _) { return Z.camada !== _.camada ? Z.camada - _.camada : Z.linha - _.linha; }),
arestas: L, camadas: P,
caminhoCritico: t.filter(function (Z) { return Z.critico; })
.sort(function (Z, _) { return Z.camada !== _.camada ? Z.camada - _.camada : Z.linha - _.linha; })
.map(function (Z) { return Z.id; }),
gargalos: S, convergencias: U, divergencias: V,
largura: M, altura: N, cruzamentos: E,
denso: X.denso, motivoDenso: X.motivo,
contagem: { nos: t.length, arestas: L.length, camadas: P.length,
maiorCamada: I, desvios: K.desvios, derivadas: K.derivadas },
avisos: q
};
return Y;
},
_nao: function (n) { return { ok: false, motivo: n, nos: [], arestas: [], camadas: [], avisos: [] }; },
_nosEtapa: function (n, o) {
var p = this, q = [], r = [], s = {};
if (Array.isArray(n.atividades)) {
n.atividades.forEach(function (t) { if (t && t.tipo === "etapa") s[t.id] = t; });
} else {
o.push({ tipo: "sem-eap",
msg: "O cronograma veio sem a árvore EAP: o fluxograma numerou as etapas pela posição na lista e não sabe quais são opcionais. Para o desenho completo, chame Cronograma.estimar(orc, override, {eap: true})." });
}
n.etapas.forEach(function (t, u) {
var v = b(s, t.id) ? s[t.id] : null;
q.push(p._no(t, v, String(u + 1), "etapa", t.id));
});
n.etapas.forEach(function (t) {
d(t.preds).forEach(function (u) {
r.push({ de: u, para: t.id,
tipo: f(t, u), lag: g(t, u),
desloc: (t.predDesloc && b(t.predDesloc, u)) ? c(t.predDesloc[u]) : null,
derivada: false });
});
});
return { nos: q, elos: r };
},
_nosFolha: function (n, o) {
var p = this, q = [], r = [], s = {}, t = {}, u = {}, v = {};
n.etapas.forEach(function (x) { t[x.id] = x; });
n.atividades.forEach(function (x) {
if (!x) return;
v[x.id] = x;
if (x.tipo === "subetapa" || x.tipo === "soltos") {
if (!b(s, x.paiId)) s[x.paiId] = [];
s[x.paiId].push(x);
}
});
n.etapas.forEach(function (x, y) {
var z = b(s, x.id) ? s[x.id] : [];
if (!z.length) {
var A = b(v, x.id) ? v[x.id] : null;
var B = p._no(x, A, String(y + 1), "etapa", x.id);
q.push(B); u[x.id] = { entradas: [B], saidas: [B] };
return;
}
var C = z.map(function (H) { return p._no(null, H, H.numero, H.tipo, x.id); });
C.forEach(function (H) { q.push(H); });
z.forEach(function (H) {
d(H.preds).forEach(function (I) {
r.push({ de: I, para: H.id,
tipo: f(H, I), lag: g(H, I),
desloc: (H.predDesloc && b(H.predDesloc, I)) ? c(H.predDesloc[I]) : null,
derivada: false });
});
});
var D = {}, E = {};
z.forEach(function (H) { d(H.preds).forEach(function (I) { D[H.id] = 1; E[I] = 1; }); });
var F = z.filter(function (H) { return !b(D, H.id); });
var G = z.filter(function (H) { return !b(E, H.id); });
if (!F.length) F = z.slice();
if (!G.length) G = z.slice();
u[x.id] = {
entradas: h(F, function (H) { return c(H.inicio); }),
saidas: h(G, function (H) { return -c(H.fim); })
};
});
var w = 0;
n.etapas.forEach(function (x) {
d(x.preds).forEach(function (y) {
if (!b(u, y) || !b(u, x.id)) return;
var z = u[y].saidas[0], A = u[x.id].entradas[0];
if (!z || !A || z.id === A.id) return;
w++;
r.push({ de: z.id, para: A.id,
tipo: f(x, y), lag: g(x, y),
desloc: (x.predDesloc && b(x.predDesloc, y)) ? c(x.predDesloc[y]) : null,
derivada: true, viaEtapa: { de: y, para: x.id } });
});
});
if (w) o.push({ tipo: "elo-derivado", quantidade: w,
msg: w + " seta(s) deste desenho não foram declaradas por ninguém: elas traduzem o elo ENTRE ETAPAS para o nível de subetapa, ligando a que termina por último à que começa primeiro. Elas vêm marcadas (derivada) — o elo real está no nível “por etapa”." });
return { nos: q, elos: r };
},
_no: function (n, o, p, q, r) {
var s = o || n || {};
var t = {
id: e(s.id), numero: e((o && o.numero) || p), nome: e(s.nome),
tipo: q, etapaId: e(r),
camada: 0, linha: 0, x: 0, y: 0, w: 0, h: 0,
duracao: c(s.duracao), inicio: c(s.inicio), fim: c(s.fim),
dataInicio: s.dataInicio instanceof Date ? new Date(s.dataInicio.getTime()) : null,
dataFim: s.dataFim instanceof Date ? new Date(s.dataFim.getTime()) : null,
folga: c(s.folga),
critico: !!s.critico,
marco: !!s.marco,
opcional: o ? !!o.opcional : null,
foraDoPrazo: !!s.foraDoPrazo,
cat: { id: e(s.categoria || ""), nome: e(s.categoriaNome || ""), cor: e(s.cor || "") },
predsExplicito: s.predsExplicito === true,
entradas: 0, saidas: 0, caminhos: 0, caminhosAproximado: false,
antecessores: 0, sucessores: 0
};
if (s.cicloDep) t.cicloDep = true;
if (s.restricao) t.restricao = { tipo: e(s.restricao.tipo), data: e(s.restricao.data),
ativa: !!s.restricao.ativa, estourada: !!s.restricao.estourada };
return t;
},
_camadas: function (n, o, p, q) {
var r = {}, s = {}, t = {}, u = [], v = [];
n.forEach(function (A) { r[A.id] = 0; s[A.id] = []; t[A.id] = []; });
o.forEach(function (A) { r[A.para]++; s[A.de].push(A.para); t[A.para].push(A.de); });
n.forEach(function (A) { if (!r[A.id]) v.push(A.id); });
var w = {};
while (v.length) {
var x = v.shift(); u.push(x); w[x] = 1;
s[x].forEach(function (A) { if (--r[A] === 0) v.push(A); });
}
var y = [];
if (u.length < n.length) {
n.forEach(function (A) { if (!b(w, A.id)) { u.push(A.id); y.push(A.id); } });
q.push({ tipo: "ciclo", nos: y.slice(0, 12), quantidade: y.length,
msg: "Dependência circular: " + y.length + " nó(s) formam um laço no “Depende de” e foram desenhados ignorando o elo de volta. Corrija a dependência — enquanto o laço existir, a camada deles no fluxograma é uma aproximação." });
}
var z = {};
u.forEach(function (A) {
var B = 0;
t[A].forEach(function (C) { if (z[C] != null && z[C] + 1 > B) B = z[C] + 1; });
z[A] = B;
});
return { camada: z, ordem: u, suc: s, pred: t, presos: y };
},
_contarRede: function (n, o, p, q, r) {
var s = {}, t = {};
n.forEach(function (N) { s[N.id] = []; t[N.id] = []; });
o.forEach(function (N) { s[N.de].push(N.para); t[N.para].push(N.de); });
n.forEach(function (N) { N.entradas = t[N.id].length; N.saidas = s[N.id].length; });
var u = {}, v = {}, w = false;
function x(N) { if (N > k) { w = true; return k; } return N; }
q.forEach(function (N) {
var O = 0;
t[N].forEach(function (P) { O += (u[P] == null ? 0 : u[P]); });
u[N] = x(t[N].length ? O : 1);
});
for (var y = q.length - 1; y >= 0; y--) {
var z = q[y], A = 0;
s[z].forEach(function (N) { A += (v[N] == null ? 0 : v[N]); });
v[z] = x(s[z].length ? A : 1);
}
n.forEach(function (N) {
N.caminhos = x(u[N.id] * v[N.id]);
N.caminhosAproximado = N.caminhos >= k;
});
if (w) r.push({ tipo: "caminhos-estourados", teto: k,
msg: "Esta rede tem mais de " + k + " caminhos distintos — a contagem por nó foi limitada a esse teto e os nós marcados “aproximado” estão EMPATADOS no limite, não necessariamente iguais. A ordem dos gargalos, nesse caso, não é confiável: leia por antecessores/sucessores." });
var B = n.length, C = 3000;
if (B > C) {
r.push({ tipo: "alcance-nao-medido", nos: B, teto: C,
msg: "Rede com " + B + " nós: os campos “antecessores” e “sucessores” não foram medidos (acima de " + C + " nós a conta custaria memória demais no aparelho do cliente) e ficaram em 0 — isso é “não medido”, não “nenhum”." });
return;
}
var D = Math.ceil(B / 32) || 1, E = {}, F;
n.forEach(function (N, O) { E[N.id] = O; });
var G = (typeof Uint32Array !== "undefined") ? new Uint32Array(B * D) : null;
var H = (typeof Uint32Array !== "undefined") ? new Uint32Array(B * D) : null;
if (!G) {
G = []; H = [];
for (F = 0; F < B * D; F++) { G[F] = 0; H[F] = 0; }
}
q.forEach(function (N) {
var O = E[N], P = O * D;
t[N].forEach(function (Q) {
var R = E[Q], S = R * D, T;
for (T = 0; T < D; T++) G[P + T] |= G[S + T];
G[P + (R >> 5)] |= (1 << (R & 31));
});
});
for (var I = q.length - 1; I >= 0; I--) {
var J = q[I], K = E[J], L = K * D;
s[J].forEach(function (N) {
var O = E[N], P = O * D, Q;
for (Q = 0; Q < D; Q++) H[L + Q] |= H[P + Q];
H[L + (O >> 5)] |= (1 << (O & 31));
});
}
function M(N, O) {
var P = O * D, Q = 0, R, S;
for (R = 0; R < D; R++) {
S = N[P + R];
while (S) { S &= S - 1; Q++; }
}
return Q;
}
n.forEach(function (N, O) { N.antecessores = M(G, O); N.sucessores = M(H, O); });
},
_medianas: function (n, o, p, q) {
var r = {}, s = {};
n.forEach(function (w) {
w.forEach(function (x, y) { r[x] = w.length > 1 ? (y + 0.5) / w.length : 0.5; });
});
o.forEach(function (w) {
var x = q ? w.para : w.de, y = q ? w.de : w.para;
if (!b(s, x)) s[x] = [];
s[x].push(y);
});
var t = q ? 1 : n.length - 2;
var u = q ? 1 : -1;
for (var v = t; v >= 0 && v < n.length; v += u) {
n[v] = h(n[v], function (w) {
var x = b(s, w) ? s[w] : [];
if (!x.length) return r[w];
var y = x.map(function (A) { return r[A] == null ? 0.5 : r[A]; })
.sort(function (A, B) { return A - B; });
var z = y.length >> 1;
return y.length % 2 ? y[z] : (y[z - 1] + y[z]) / 2;
});
n[v].forEach(function (w, x) { r[w] = n[v].length > 1 ? (x + 0.5) / n[v].length : 0.5; });
}
},
_cruzamentos: function (n, o, p, q) {
var r = {}, s, t;
n.forEach(function (A, B) {
var C = A.length * q.h + Math.max(0, A.length - 1) * q.gapY;
A.forEach(function (D, E) {
r[D] = { x: B * (q.w + q.gapX) + q.w / 2, y: -C / 2 + E * (q.h + q.gapY) + q.h / 2 };
});
});
var u = [];
o.forEach(function (A) {
var B = r[A.de], C = r[A.para];
if (B && C) u.push({ ax: B.x, ay: B.y, bx: C.x, by: C.y, de: A.de, para: A.para });
});
var v = 8e6;
var w = u.length * (u.length - 1) / 2;
if (w > v) {
return { n: null,
motivo: "rede com " + u.length + " arestas (" + Math.round(w / 1e6) + " milhões de pares): a contagem de cruzamentos não foi feita para não travar a tela — a passada de redução rodou, mas não há “antes → depois” medido. “null” aqui é “não medido”, nunca “zero”." };
}
var x = 0;
for (s = 0; s < u.length; s++) for (t = s + 1; t < u.length; t++) {
var y = u[s], z = u[t];
if (y.de === z.de || y.de === z.para || y.para === z.de || y.para === z.para) continue;
if (this._cruza(y, z)) x++;
}
return { n: x, motivo: null };
},
_cruza: function (n, o) {
function p(u, v, w, x, y, z) {
var A = (x - v) * (y - w) - (w - u) * (z - x);
return A > 1e-9 ? 1 : (A < -1e-9 ? -1 : 0);
}
var q = p(n.ax, n.ay, n.bx, n.by, o.ax, o.ay);
var r = p(n.ax, n.ay, n.bx, n.by, o.bx, o.by);
var s = p(o.ax, o.ay, o.bx, o.by, n.ax, n.ay);
var t = p(o.ax, o.ay, o.bx, o.by, n.bx, n.by);
return q !== r && s !== t && q !== 0 && r !== 0 && s !== 0 && t !== 0;
},
_rotear: function (n, o, p, q) {
var r = [], s = 0, t = 0;
var u = Infinity, v = -Infinity;
var w = this;
n.forEach(function (z) {
if (z.y < u) u = z.y;
if (z.y + z.h > v) v = z.y + z.h;
});
function x(z, A, B, C, D) {
var E = Math.min(A, B), F = Math.max(A, B), G, H;
for (G = 0; G < n.length; G++) {
H = n[G];
if (H.id === C || H.id === D) continue;
if (H.x + H.w <= E + 0.001 || H.x >= F - 0.001) continue;
if (z > H.y - 1 && z < H.y + H.h + 1) return true;
}
return false;
}
function y(z, A, B, C) {
var D = Math.min(z, A), E = Math.max(z, A), F = Infinity, G = -Infinity, H, I;
for (H = 0; H < n.length; H++) {
I = n[H];
if (I.id === B || I.id === C) continue;
if (I.x + I.w <= D + 0.001 || I.x >= E - 0.001) continue;
if (I.y < F) F = I.y;
if (I.y + I.h > G) G = I.y + I.h;
}
return { topo: F, base: G };
}
o.forEach(function (z) {
var A = p[z.de], B = p[z.para];
var C = A.y + A.h / 2, D = B.y + B.h / 2;
var E = A.x + A.w, F = B.x;
var G = { de: z.de, para: z.para, tipo: z.tipo || "TI",
lag: z.lag == null ? null : z.lag, desloc: z.desloc == null ? null : z.desloc,
critico: !!(A.critico && B.critico),
derivada: !!z.derivada, desvio: false,
camadaDe: A.camada, camadaPara: B.camada, pontos: [] };
if (z.viaEtapa) G.viaEtapa = z.viaEtapa;
if (z.derivada) t++;
if (B.camada <= A.camada) {
G.cicloDep = true; G.desvio = true; s++;
var H = v + q.gapY;
v = H;
G.pontos = [ { x: E, y: C }, { x: E + q.gapX / 2, y: C }, { x: E + q.gapX / 2, y: H },
{ x: B.x - q.gapX / 2, y: H }, { x: B.x - q.gapX / 2, y: D }, { x: F, y: D } ];
r.push(G);
return;
}
if (B.camada === A.camada + 1) {
if (Math.abs(C - D) < 0.001) G.pontos = [ { x: E, y: C }, { x: F, y: D } ];
else {
var I = (E + F) / 2;
G.pontos = [ { x: E, y: C }, { x: I, y: C }, { x: I, y: D }, { x: F, y: D } ];
}
r.push(G);
return;
}
var J = E + q.gapX / 2, K = F - q.gapX / 2;
if (!x(D, E, K, A.id, B.id)) {
G.pontos = Math.abs(C - D) < 0.001
? [ { x: E, y: C }, { x: F, y: D } ]
: [ { x: E, y: C }, { x: J, y: C }, { x: J, y: D }, { x: F, y: D } ];
r.push(G); return;
}
if (!x(C, J, F, A.id, B.id)) {
G.pontos = [ { x: E, y: C }, { x: K, y: C }, { x: K, y: D }, { x: F, y: D } ];
r.push(G); return;
}
var L = y(E, F, A.id, B.id);
var M = L.base + q.gapY / 2, N = L.topo - q.gapY / 2;
var O = (C + D) / 2;
var P = (Math.abs(M - O) <= Math.abs(O - N)) ? M : N;
if (P > v) v = P;
if (P < u) u = P;
G.desvio = true; s++;
G.pontos = [ { x: E, y: C }, { x: J, y: C }, { x: J, y: P },
{ x: K, y: P }, { x: K, y: D }, { x: F, y: D } ];
r.push(G);
});
return { arestas: r, desvios: s, derivadas: t,
minY: u === Infinity ? 0 : u, maxY: v === -Infinity ? 0 : v };
},
_denso: function (n, o, p, q, r, s) {
var t = [];
if (n > r.nos) t.push(n + " caixas (o limite de leitura é " + r.nos + ")");
if (o > r.camada) t.push(o + " caixas empilhadas na mesma coluna (o limite é " + r.camada + ")");
if (p > r.largura) t.push(p + " px de largura (o limite é " + r.largura + ")");
if (q > r.altura) t.push(q + " px de altura (o limite é " + r.altura + ")");
if (!t.length) return { denso: false, motivo: null };
var u = s === "folha"
? " Desenhe no nível “por etapa”: a rede continua a mesma, com uma caixa por etapa."
: " Imprima em folha maior, ou filtre o orçamento — no nível “por etapa” já não há como resumir mais.";
return { denso: true,
motivo: "Este macrofluxo sai ilegível: " + t.join("; ") + "." + u };
}
};
a.Fluxograma = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
