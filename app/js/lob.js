/*RA:9a16f3d769ac7ace2f02eb0bbd4c945f:f7252337a6b4c14bdbf0985a1c50aca1*/
(function (a) {
"use strict";
function b(E) { return Array.isArray(E) ? E : []; }
function c(E, F) { return !!E && typeof E === "object" && Object.prototype.hasOwnProperty.call(E, F); }
function d(E) { return String(E == null ? "" : E); }
function e(E) { return d(E).replace(/[\\|]/g, function (F) { return "\\" + F; }); }
var f = "áàâãäéèêëíìîïóòôõöúùûüçñÁÀÂÃÄÉÈÊËÍÌÎÏÓÒÔÕÖÚÙÛÜÇÑ";
var g = "aaaaaeeeeiiiiooooouuuucnAAAAAEEEEIIIIOOOOOUUUUCN";
function h(E) {
E = d(E);
var F = "", G, H;
for (G = 0; G < E.length; G++) {
H = f.indexOf(E.charAt(G));
F += H > -1 ? g.charAt(H) : E.charAt(G);
}
return F.toLowerCase();
}
var i = /^[\s:;,.\-–—\/|()\[\]]+|[\s:;,.\-–—\/|()\[\]]+$/g;
function j(E) {
return d(E).replace(i, "")
.replace(/\s*[-–—]\s*[-–—]\s*/g, " - ")
.replace(/\(\s*\)/g, "")
.replace(/\s{2,}/g, " ")
.replace(i, "");
}
function k(E, F) {
if (E == null || !isFinite(E)) return null;
var G = Math.pow(10, F || 0);
return Math.round(E * G) / G;
}
function l(E) {
if (!E || typeof E.getTime !== "function" || isNaN(E.getTime())) return "";
var F = E.getDate(), G = E.getMonth() + 1;
return (F < 10 ? "0" : "") + F + "/" + (G < 10 ? "0" : "") + G + "/" + E.getFullYear();
}
function m(E, F, G) { return E + " " + (E === 1 ? F : G); }
var n = { i: 1, v: 5, x: 10, l: 50, c: 100, d: 500, m: 1000 };
var o = [[1000, "m"], [900, "cm"], [500, "d"], [400, "cd"], [100, "c"], [90, "xc"],
[50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]];
function p(E) {
var F = "", G;
if (!(E > 0) || E > 3999) return "";
for (G = 0; G < o.length; G++) while (E >= o[G][0]) { F += o[G][1]; E -= o[G][0]; }
return F;
}
function q(E) {
if (!/^[ivxlcdm]{1,7}$/.test(E)) return 0;
var F = 0, G = 0, H, I;
for (H = E.length - 1; H >= 0; H--) {
I = n[E.charAt(H)];
if (I < G) F -= I; else { F += I; G = I; }
}
return (F > 0 && p(F) === E) ? F : 0;
}
function r(E) {
var F = [], G;
if (/^[0-9]{1,3}$/.test(E)) F.push("numero");
G = q(E);
if (G > 0 && G <= 100) F.push("romano");
if (/^[a-z]$/.test(E)) F.push("letra");
return F;
}
function s(E, F) {
if (F === "numero") return parseInt(E, 10);
if (F === "romano") return q(E);
if (F === "letra") return E.charCodeAt(0) - 96;
return 0;
}
var t = { numero: "número", romano: "algarismo romano", letra: "letra" };
var u = ["pavimento", "pav", "subsolo", "andar", "nivel", "casa", "torre", "bloco",
"lote", "quadra", "trecho", "apartamento", "apto", "unidade", "modulo", "galpao",
"ala", "setor", "estaca", "eixo", "vao", "km", "loja", "sala", "quarto", "suite",
"banheiro", "predio", "edificio"];
var v = /^\s*(m|m2|m3|mm|cm|km|kg|mpa|kpa|un|und|pol|kw|kva|cv|min|hh|h)(?![a-z0-9])/;
var w = /^\s*(a|ate)\s*[0-9]+([.,][0-9]+)?\s*(m|m2|m3|mm|cm|km|kg|mpa|kpa|pol)(?![a-z0-9])/;
var x = /^\s*(faces?|furos?)(?![a-z0-9])/;
var y = /^\/\s*[a-z0-9]/;
var z = u.join("|");
var A = new RegExp("(^|[^a-z0-9])(" + z + ")(?![a-z])[\\s:.\\-\\u2013\\u2014]*([0-9]{1,3}|[ivxlcdm]{1,7}|[a-z])(?![a-z0-9])", "g");
var B = new RegExp("(^|[^a-z0-9])([0-9]{1,3})\\s*[\\u00ba\\u00b0\\u00aa]\\s*(" + z + ")(?![a-z])", "g");
var C = /^\s*([\-–—\/:;,()\[\]]|$)/;
var D = {
VERSAO: 1,
PALAVRAS: u,
MIN_LOCAIS: 3,
ROTULO_HEURISTICA: "locais deduzidos dos NOMES — o OrçaPRO não tem cadastro de locais",
_tokens: function (E) {
var F = d(E), G = h(F), H = [], I = [], J, K, L, M, N;
var O = G.length === F.length;
function P(Q, R) { return O ? F.slice(Q, R) : G.slice(Q, R); }
A.lastIndex = 0;
while ((J = A.exec(G)) !== null) {
K = J.index + J[1].length;
L = K + (J[0].length - J[1].length);
M = J[3];
N = G.slice(L);
if (/^[0-9]+$/.test(M)) {
if (/^\s*[\/,.]\s*[0-9]/.test(N)) { I.push({ trecho: P(K, L), motivo: "parece medida ou fração, não um local" }); continue; }
if (v.test(N)) { I.push({ trecho: P(K, L), motivo: "seguido de unidade — é medida, não local" }); continue; }
if (w.test(N)) { I.push({ trecho: P(K, L), motivo: "faixa de medida, não local" }); continue; }
if (x.test(N)) { I.push({ trecho: P(K, L), motivo: "número de faces ou furos da peça, não local" }); continue; }
} else if (!C.test(N)) {
I.push({ trecho: P(K, L), motivo: "letra seguida de mais palavras — é texto, não um local" });
continue;
} else if (/^[pcs]$/.test(M) && y.test(N) && !(O && /^\/[A-ZÀ-Ý][a-zà-ÿ]/.test(F.slice(L)))) {
I.push({ trecho: P(K, L), motivo: "\"" + M + "/\" é abreviação (para, com, sem), não um local" });
continue;
}
if (!r(M).length) { I.push({ trecho: P(K, L), motivo: "\"" + M + "\" não é número, romano nem letra" }); continue; }
H.push({ palavra: J[2], ordinal: M, ini: K, fim: L, rotulo: j(P(K, L)) });
}
B.lastIndex = 0;
while ((J = B.exec(G)) !== null) {
K = J.index + J[1].length;
L = K + (J[0].length - J[1].length);
H.push({ palavra: J[3], ordinal: J[2], ini: K, fim: L, rotulo: j(P(K, L)) });
}
H.sort(function (Q, R) { return Q.ini - R.ini; });
return { achados: H, vetados: I };
},
_nos: function (E) {
var F = [], G = "";
function H(L) { return "E" + L; }
function I(L, M) { return "E" + L + "|S" + e(M); }
function J(L, M) { return "E" + L + "|I" + M; }
var K = null;
if (Array.isArray(E)) K = E;
else if (E && Array.isArray(E.atividades)) K = E.atividades;
if (K) {
G = "atividades";
K.forEach(function (L) {
if (!L || L.tipo === "soltos") return;
var M = L.etapaIdx;
if (!(M >= 0)) return;
if (L.tipo === "etapa") F.push({ chave: H(M), tipo: "etapa", nome: d(L.nome), paiChave: null, no: L });
else if (L.tipo === "subetapa") F.push({ chave: I(M, L.subEtapaId), tipo: "subetapa", nome: d(L.nome), paiChave: H(M), no: L });
else if (L.tipo === "servico") F.push({ chave: J(M, L.itemIdx), tipo: "servico", nome: d(L.nome),
paiChave: L.subEtapaId ? I(M, L.subEtapaId) : H(M), no: L });
});
return { lista: F, fonte: G };
}
G = "orcamento";
b(E && E.etapas).forEach(function (L, M) {
if (!L) return;
F.push({ chave: H(M), tipo: "etapa", nome: d(L.nome), paiChave: null, no: null });
var N = {};
b(L.subetapas).forEach(function (O) {
if (!O || O.id == null) return;
N[O.id] = true;
F.push({ chave: I(M, O.id), tipo: "subetapa", nome: d(O.nome), paiChave: H(M), no: null });
});
b(L.itens).forEach(function (O, P) {
if (!O) return;
var Q = (O.subEtapaId && c(N, O.subEtapaId)) ? O.subEtapaId : "";
F.push({ chave: J(M, P), tipo: "servico", nome: d(O.descricao),
paiChave: Q ? I(M, Q) : H(M), no: null });
});
});
return { lista: F, fonte: G };
},
locaisDe: function (E, F) {
var G = this;
F = F || {};
var H = (F.minLocais > 0) ? Math.floor(F.minLocais) : this.MIN_LOCAIS;
var I = this._nos(E), J = I.lista;
if (!J.length) {
return { temLocais: false, minLocais: H, locais: [], servicos: [], foraDoPadrao: [], alternativas: [],
motivo: "Não há etapas neste orçamento — sem EAP não há nome onde procurar local." };
}
var K = {}, L = {}, M = {};
J.forEach(function (R) {
K[R.chave] = R;
if (R.paiChave) { if (!c(L, R.paiChave)) L[R.paiChave] = []; L[R.paiChave].push(R); }
M[R.chave] = G._tokens(R.nome);
});
var N = ["subetapa", "etapa", "servico"];
var O = [], P = [];
N.forEach(function (R) {
if (F.eixo && F.eixo !== R) return;
var S = J.filter(function (U) { return U.tipo === R; });
if (!S.length) return;
var T = {};
S.forEach(function (U) { M[U.chave].achados.forEach(function (V) { T[V.palavra] = true; }); });
Object.keys(T).forEach(function (U) {
if (F.palavra && h(F.palavra) !== U) return;
var V = G._avaliar(R, S, U, H, M, L, K, F);
if (V && V.ok) O.push(V);
else if (V) P.push(V);
});
});
if (!O.length) return this._semLocais(J, M, P, H, F);
O.sort(function (R, S) {
if (S.confianca !== R.confianca) return S.confianca - R.confianca;
if (S.locais.length !== R.locais.length) return S.locais.length - R.locais.length;
return N.indexOf(R.eixo) - N.indexOf(S.eixo);
});
var Q = O[0];
Q.alternativas = O.slice(1).map(function (R) {
return { eixo: R.eixo, palavra: R.palavra, modo: R.modo, granularidade: R.granularidade,
locais: R.locais.length, servicos: R.servicos.length, confianca: R.confianca, nivel: R.nivel };
});
delete Q.ok;
return Q;
},
_avaliar: function (E, F, G, H, I, J, K, L) {
var M = [], N = [], O;
F.forEach(function (va) {
var wa = I[va.chave].achados.filter(function (xa) { return xa.palavra === G; });
if (wa.length === 1) M.push({ no: va, a: wa[0] });
else if (wa.length > 1) N.push({ chave: va.chave, nome: va.nome, motivo: "mais de um \"" + G + "\" no nome — não dá para saber qual é o local" });
});
if (M.length < H) {
return { ok: false, eixo: E, palavra: G, achou: M.length,
motivo: "\"" + G + "\" aparece em " + m(M.length, "nome", "nomes") + " deste nível — abaixo do mínimo de " + H + " locais." };
}
var P = { numero: 0, romano: 0, letra: 0 };
M.forEach(function (va) { r(va.a.ordinal).forEach(function (wa) { P[wa]++; }); });
var Q = ["numero", "romano", "letra"].reduce(function (va, wa) { return P[wa] > P[va] ? wa : va; }, "numero");
if (!P[Q]) return { ok: false, eixo: E, palavra: G, motivo: "nenhum ordinal reconhecível depois de \"" + G + "\"." };
var R = [];
M.forEach(function (va) {
if (r(va.a.ordinal).indexOf(Q) > -1) { va.valor = s(va.a.ordinal, Q); R.push(va); }
else N.push({ chave: va.no.chave, nome: va.no.nome, motivo: "\"" + va.a.rotulo + "\" não é " + t[Q] + " — a série deste orçamento é em " + t[Q] });
});
var S = {}, T = [];
R.forEach(function (va) {
var wa = j(va.no.nome.slice(0, va.a.ini) + va.no.nome.slice(va.a.fim));
var xa = h(wa).replace(/\s{2,}/g, " ");
if (!c(S, xa)) { S[xa] = { chave: xa, nome: wa, itens: [], valores: {} }; T.push(xa); }
S[xa].itens.push(va);
S[xa].valores[va.valor] = true;
});
function U(va) { return Object.keys(va.valores).length; }
var V = c(S, "") ? S[""] : null;
var W = (V && U(V) >= H) ? "no" : "sufixo";
var X = [], Y = 0;
T.forEach(function (va) {
var wa = S[va], xa = U(wa);
if (xa > Y) Y = xa;
if (W === "no") { if (va === "") X.push(wa); return; }
if (xa >= 2 && va !== "") X.push(wa);
else if (va !== "") N.push({ chave: wa.itens[0].no.chave, nome: wa.itens[0].no.nome, motivo: "\"" + wa.nome + "\" aparece em um único local — sem repetição não entra na linha de balanço" });
});
if (W === "sufixo" && Y < H) {
return { ok: false, eixo: E, palavra: G,
motivo: "\"" + G + "\" aparece em " + m(R.length, "nome", "nomes") + ", mas nenhum serviço se repete em " + H + " locais (o maior repete em " + Y + ")." };
}
if (!X.length) return { ok: false, eixo: E, palavra: G, motivo: "\"" + G + "\" não formou série repetida." };
var Z = {}, _ = [];
X.forEach(function (va) {
va.itens.forEach(function (wa) {
if (!c(Z, wa.valor)) { Z[wa.valor] = { valor: wa.valor, rotulo: wa.a.rotulo, variantes: {} }; _.push(wa.valor); }
Z[wa.valor].variantes[wa.a.rotulo] = true;
});
});
_.sort(function (va, wa) { return va - wa; });
if (_.length < H) {
return { ok: false, eixo: E, palavra: G,
motivo: "\"" + G + "\" formou " + m(_.length, "local", "locais") + " — abaixo do mínimo de " + H + "." };
}
var $ = _.map(function (va, wa) {
var xa = Z[va], ya = Object.keys(xa.variantes);
return { idx: wa, valor: va, rotulo: xa.rotulo, ordinal: String(va), variantes: ya.length > 1 ? ya : null };
});
var aa = {};
_.forEach(function (va, wa) { aa[va] = wa; });
var ba = [], ca = 0, da = E;
if (W === "sufixo") {
X.forEach(function (va, wa) {
var xa = {}, ya = 0;
va.itens.forEach(function (za) {
var Aa = aa[za.valor];
if (c(xa, Aa)) { ya++; N.push({ chave: za.no.chave, nome: za.no.nome, motivo: "segundo \"" + za.a.rotulo + "\" para o mesmo serviço — só o primeiro entra" }); return; }
xa[Aa] = za.no.chave;
});
if (Object.keys(xa).length < 2) { ca++; return; }
ba.push({ chave: "s" + wa, nome: va.nome || "(sem nome)", pontosChave: xa });
});
} else {
var ea = {}, fa = 0;
V.itens.forEach(function (va) { if (va.no.paiChave && !c(ea, va.no.paiChave)) { ea[va.no.paiChave] = true; fa++; } });
var ga = false;
V.itens.forEach(function (va) { if (c(J, va.no.chave) && J[va.no.chave].length) ga = true; });
var ha = L.granularidade === "pai" ? "pai" : (L.granularidade === "filho" ? "filho" : (fa >= 2 ? "pai" : "filho"));
if (ha === "filho" && !ga) ha = "pai";
if (ha === "pai" && !fa) ha = "filho";
if (ha === "pai") {
da = "pai";
var ia = {}, ja = [];
V.itens.forEach(function (va) {
var wa = va.no.paiChave || "";
if (!c(ia, wa)) { ia[wa] = { chave: wa, nome: (K[wa] && K[wa].nome) || "(sem etapa)", pontos: {} }; ja.push(wa); }
var xa = aa[va.valor];
if (c(ia[wa].pontos, xa)) { N.push({ chave: va.no.chave, nome: va.no.nome, motivo: "segundo \"" + va.a.rotulo + "\" na mesma etapa — só o primeiro entra" }); return; }
ia[wa].pontos[xa] = va.no.chave;
});
ja.forEach(function (va) {
var wa = ia[va];
if (Object.keys(wa.pontos).length < 2) { ca++; return; }
ba.push({ chave: "p" + va, nome: wa.nome, pontosChave: wa.pontos });
});
} else {
da = "filho";
var ka = {}, la = [];
V.itens.forEach(function (va) {
var wa = aa[va.valor];
(J[va.no.chave] || []).forEach(function (xa) {
var ya = h(j(xa.nome));
if (!ya) return;
if (!c(ka, ya)) { ka[ya] = { chave: ya, nome: j(xa.nome), pontos: {} }; la.push(ya); }
if (c(ka[ya].pontos, wa)) return;
ka[ya].pontos[wa] = xa.chave;
});
});
la.forEach(function (va) {
var wa = ka[va];
if (Object.keys(wa.pontos).length < 2) { ca++; return; }
ba.push({ chave: "f" + va, nome: wa.nome, pontosChave: wa.pontos });
});
}
}
if (!ba.length) {
return { ok: false, eixo: E, palavra: G,
motivo: "\"" + G + "\" formou " + m($.length, "local", "locais") + ", mas nenhum serviço aparece em dois locais — uma linha precisa de dois pontos." };
}
var ma = {}, na = 0, oa = 0;
M.forEach(function (va) { ma[va.no.paiChave || ""] = true; });
F.forEach(function (va) { if (c(ma, va.paiChave || "")) na++; });
R.forEach(function (va) { if (c(ma, va.no.paiChave || "")) oa++; });
var pa = na > 0 ? Math.min(1, oa / na) : 0;
var qa = $.length / (_[_.length - 1] - _[0] + 1);
var ra = 0;
ba.forEach(function (va) { ra += Object.keys(va.pontosChave).length / $.length; });
var sa = ba.length ? ra / ba.length : 0;
var ta = Math.min(1, $.length / 6);
var ua = k(0.30 * pa + 0.30 * qa + 0.25 * sa + 0.15 * ta, 3);
return {
ok: true, temLocais: true,
eixo: E, modo: W, granularidade: da, palavra: G, familia: Q,
minLocais: H, locais: $, servicos: ba,
confianca: ua, nivel: ua >= 0.75 ? "alta" : (ua >= 0.5 ? "media" : "baixa"),
heuristica: true, rotulo: D.ROTULO_HEURISTICA,
parcelas: { cobertura: k(pa, 3), serie: k(qa, 3), repeticao: k(sa, 3), quantidade: k(ta, 3) },
cobertura: { comLocal: R.length, noEixo: F.length, noGrupo: na, comLocalNoGrupo: oa },
semRepeticao: ca,
foraDoPadrao: N,
alternativas: [],
motivo: ""
};
},
_semLocais: function (E, F, G, H, I) {
var J = [], K = 0, L = { etapa: 0, subetapa: 0, servico: 0 };
E.forEach(function (N) {
if (c(L, N.tipo)) L[N.tipo]++;
F[N.chave].vetados.forEach(function (O) { K++; if (J.length < 12) J.push({ chave: N.chave, nome: N.nome, trecho: O.trecho, motivo: O.motivo }); });
});
G.sort(function (N, O) { return (O.achou || 0) - (N.achou || 0); });
var M;
if (G.length && G[0].motivo) {
M = "Não há repetição por local suficiente: " + G[0].motivo +
" A linha de balanço precisa de pelo menos " + H + " locais com o mesmo serviço (ex.: \"Pavimento 1\", \"Pavimento 2\", \"Pavimento 3\").";
} else {
M = "Nenhum local nos nomes: entre " + m(L.subetapa, "subetapa", "subetapas") + " e " +
m(L.servico, "serviço", "serviços") + " deste orçamento, nenhum nome traz um local numerado." +
" A linha de balanço só existe em obra repetitiva — para usá-la, nomeie o que repete com o local" +
" (ex.: \"Pavimento 1\", \"Casa 03\", \"Torre A\").";
}
return { temLocais: false, minLocais: H, eixo: null, modo: null, palavra: null,
locais: [], servicos: [], foraDoPadrao: [], alternativas: [],
quase: G.map(function (N) { return { eixo: N.eixo, palavra: N.palavra, motivo: N.motivo }; }),
vetados: J, vetadosTotal: K,
confianca: 0, nivel: "nenhuma", heuristica: true, rotulo: D.ROTULO_HEURISTICA,
motivo: M };
},
montar: function (E, F, G) {
var H = this;
G = G || {};
if (!E || !Array.isArray(E.atividades)) {
return { temLob: false, servicos: [], locais: [], cruzamentos: [], sobreposicoes: [], folgas: [], avisos: [],
motivo: "O cronograma foi calculado sem a árvore de subetapas — chame Cronograma.estimar(orc, null, {eap:true}). Sem ela não há data por subetapa nem por serviço, e a linha de balanço não tem pontos." };
}
if (!F || !F.temLocais) {
return { temLob: false, servicos: [], locais: [], cruzamentos: [], sobreposicoes: [], folgas: [], avisos: [],
motivo: (F && F.motivo) || "Sem locais detectados — chame LOB.locaisDe primeiro." };
}
var I = this._nos(E), J = {};
I.lista.forEach(function (da) { J[da.chave] = da.no; });
var K = {};
I.lista.forEach(function (da) {
var ea = da.no;
if (!ea) return;
if (ea.inicio != null && ea.dataInicio && !c(K, ea.inicio)) K[ea.inicio] = ea.dataInicio;
if (ea.fim != null && ea.dataFim && !c(K, ea.fim)) K[ea.fim] = ea.dataFim;
});
function L(da) {
if (da == null || !isFinite(da)) return null;
if (typeof G.dia === "function") { try { return G.dia(da) || null; } catch (ea) { return null; } }
return c(K, da) ? K[da] : null;
}
var M = F.locais, N = [], O = [], P = 0;
F.servicos.forEach(function (da) {
var ea = [], fa = [];
M.forEach(function (ka) {
if (!c(da.pontosChave, ka.idx)) { fa.push({ idx: ka.idx, rotulo: ka.rotulo, motivo: "o serviço não existe neste local" }); return; }
var la = J[da.pontosChave[ka.idx]];
if (!la) { fa.push({ idx: ka.idx, rotulo: ka.rotulo, motivo: "o nó não está no cronograma calculado" }); return; }
if (la.inicio == null || la.fim == null) {
P++;
fa.push({ idx: ka.idx, rotulo: ka.rotulo, motivo: "sem data no cronograma (serviço sem quantidade ou sem base)" });
return;
}
ea.push({ idx: ka.idx, local: ka.rotulo, inicio: la.inicio, fim: la.fim, dias: la.fim - la.inicio,
dataInicio: la.dataInicio || null, dataFim: la.dataFim || null,
de: l(la.dataInicio), ate: l(la.dataFim),
noId: la.id, numero: la.numero, nome: la.nome, cor: la.cor || null, critico: !!la.critico });
});
ea.sort(function (ka, la) { return ka.idx - la.idx; });
var ga = H._reta(ea), ha = H._ritmoSimples(ea);
var ia = null, ja = null;
ea.forEach(function (ka) {
if (ia == null || ka.inicio < ia) ia = ka.inicio;
if (ja == null || ka.fim > ja) ja = ka.fim;
});
O.push({
chave: da.chave, nome: da.nome, cor: (ea[0] && ea[0].cor) || null,
pontos: ea, lacunas: fa,
inicio: ia, fim: ja, dias: (ia != null && ja != null) ? ja - ia : null,
dataInicio: L(ia), dataFim: L(ja),
reta: ga, ritmo: ga ? k(ga.a, 4) : null,
ritmoSimples: ha != null ? k(ha, 4) : null,
diasPorLocal: (ga && ga.a > 0) ? k(1 / ga.a, 2) : null,
r2: ga && ga.r2 != null ? k(ga.r2, 3) : null,
r2Motivo: (ga && ga.r2 == null) ? (ga.r2Motivo || "") : "",
semRitmo: !ga,
locaisDoPlano: M.length, pontosComData: ea.length,
cobertura: M.length ? k(ea.length / M.length, 3) : 0,
parcial: ea.length < M.length,
ritmoTexto: H._ritmoTexto(ga, ea, M.length)
});
});
if (!O.length) {
return { temLob: false, servicos: [], locais: M, cruzamentos: [], sobreposicoes: [], folgas: [], avisos: N,
motivo: "Os locais existem, mas nenhum serviço deles tem data no cronograma — nada a desenhar." };
}
if (P) N.push({ tipo: "sem-data", n: P,
msg: m(P, "ponto ficou", "pontos ficaram") + " de fora: o serviço não tem data no cronograma (sem quantidade ou sem base). A linha é traçada só pelos pontos que existem — nada é interpolado." });
if (O.length === 1) N.push({ tipo: "uma-linha",
msg: "Só um serviço repete por local: a linha de balanço mostra uma linha só, e sem duas linhas não há cruzamento de equipe a mostrar." });
var Q = O.slice().sort(function (da, ea) {
if (da.inicio !== ea.inicio) return (da.inicio == null ? 1e9 : da.inicio) - (ea.inicio == null ? 1e9 : ea.inicio);
return da.nome < ea.nome ? -1 : (da.nome > ea.nome ? 1 : 0);
});
var R = G.maxLinhas > 0 ? G.maxLinhas : 500;
var S = this._cruzamentos(O, M, L, R);
var T = this._sobreposicoes(O, M, L, R);
var U = this._folgas(Q, M, L);
var V = { dias: E.totalDias != null ? E.totalDias : null,
de: E.dataInicio || null, ate: E.dataFim || null,
deTexto: l(E.dataInicio), ateTexto: l(E.dataFim) };
var W = U.filter(function (da) { return da.folgaMinima != null && da.folgaMinima < 0; }).length;
function X(da, ea, fa, ga) {
return ea ? ("as primeiras " + da.length + " " + ga + " (há mais)") : m(da.length, fa, ga);
}
var Y = m(M.length, "local", "locais") + " (" + F.palavra + "), " +
m(O.length, "serviço", "serviços") + " repetido" + (O.length === 1 ? "" : "s") + ", " +
X(S.lista, S.truncado, "cruzamento", "cruzamentos") + " e " +
X(T.lista, T.truncado, "sobreposição de local", "sobreposições de local") + ".";
if (S.truncado) N.push({ tipo: "truncado", o: "cruzamentos", n: S.lista.length, max: R,
msg: "Parei de listar em " + S.lista.length + " cruzamentos — há mais. Os números desta tela contam só os listados; aumente opc.maxLinhas para ver todos." });
if (T.truncado) N.push({ tipo: "truncado", o: "sobreposicoes", n: T.lista.length, max: R,
msg: "Parei de listar em " + T.lista.length + " sobreposições de local — há mais. Os números desta tela contam só as listadas; aumente opc.maxLinhas para ver todas." });
var Z = 0, _ = 0;
O.forEach(function (da) { Z += M.length; _ += da.pontos.length; });
var $ = Z > 0 ? k(_ / Z, 3) : 0;
var aa = F.confianca, ba = k(aa * $, 3);
var ca = ba >= 0.75 ? "alta" : (ba >= 0.5 ? "media" : "baixa");
if ($ < 1) N.push({ tipo: "confianca", msg: "Confiança rebaixada de " + aa + " para " + ba
+ ": " + _ + " de " + Z + " pontos do gráfico têm data no cronograma. O resto é lacuna declarada — nada foi interpolado." });
return {
temLob: true, motivo: "",
eixo: F.eixo, modo: F.modo, granularidade: F.granularidade, palavra: F.palavra,
confianca: ba, confiancaDoPlano: aa, coberturaPontos: $,
pontosDoPlano: Z, pontosComData: _,
nivel: ca, heuristica: true, rotulo: F.rotulo,
locais: M, servicos: O, ordem: Q.map(function (da) { return da.chave; }),
cruzamentos: S.lista, cruzamentosTruncado: S.truncado,
sobreposicoes: T.lista, sobreposicoesTruncado: T.truncado,
folgas: U, equipesApertadas: W,
janela: V, avisos: N, resumo: Y,
foraDoPadrao: F.foraDoPadrao || []
};
},
de: function (E, F, G) {
var H = this.locaisDe(E, G);
var I = this.montar(F, H, G);
I.plano = H;
return I;
},
R2_MIN_PONTOS: 3,
R2_MOTIVO_2: "dois pontos: a reta passa exata por eles, o R² não mede nada",
_reta: function (E) {
var F = E.length;
if (F < 2) return null;
var G = 0, H = 0, I = 0, J = 0, K = 0, L, M, N;
for (L = 0; L < F; L++) {
M = E[L].inicio; N = E[L].idx;
G += M; H += N; I += M * M; J += M * N; K += N * N;
}
var O = F * I - G * G;
if (!(Math.abs(O) > 1e-9)) return null;
var P = (F * J - G * H) / O, Q = (H - P * G) / F;
var R = O * (F * K - H * H);
var S = { a: P, b: Q, r2: R > 1e-9 ? (F * J - G * H) * (F * J - G * H) / R : null, n: F };
if (F < this.R2_MIN_PONTOS) { S.r2 = null; S.r2Motivo = this.R2_MOTIVO_2; }
return S;
},
_ritmoSimples: function (E) {
if (E.length < 2) return null;
var F = E[0], G = E[E.length - 1], H = G.inicio - F.inicio;
if (!(Math.abs(H) > 1e-9)) return null;
return (G.idx - F.idx) / H;
},
_ritmoTexto: function (E, F, G) {
if (!E) return F.length < 2 ? "um ponto só — sem ritmo" : "todos os locais começam no mesmo dia — sem ritmo";
if (!(E.a > 0)) return "a ordem dos locais não avança no tempo — confira a sequência";
var H = k(1 / E.a, 1);
var I = "um local a cada " + H + (H === 1 ? " dia útil" : " dias úteis");
if (G > 0 && F.length < G) {
var J = F[0], K = F[F.length - 1];
I += ", medido entre " + d(J.local) + " e " + d(K.local) + " — " + (G - F.length)
+ " dos " + G + " locais não têm data (nada foi interpolado)";
}
return I;
},
_cruzamentos: function (E, F, G, H) {
var I = [], J = false, K, L;
for (K = 0; K < E.length && !J; K++) {
for (L = K + 1; L < E.length && !J; L++) {
var M = E[K], N = E[L], O = this._comuns(M, N), P;
var Q = null, R = -1;
for (P = 0; P < O.length; P++) {
var S = O[P], T = S.b.inicio - S.a.inicio;
if (T === 0) continue;
var U = T > 0 ? 1 : -1;
if (Q === null || U === Q) { Q = U; R = P; continue; }
var V = O[R], W = S;
var X = V.b.inicio - V.a.inicio, Y = T;
Q = U; R = P;
var Z = X / (X - Y);
var _ = Math.round(V.a.inicio + Z * (W.a.inicio - V.a.inicio));
I.push({
a: M.chave, b: N.chave, aNome: M.nome, bNome: N.nome,
entre: [V.idx, W.idx], locais: [V.rotulo, W.rotulo],
diaAprox: _, dataAprox: G(_), dataAproxTexto: l(G(_)),
ancoras: [{ local: V.rotulo, a: V.a.de, b: V.b.de }, { local: W.rotulo, a: W.a.de, b: W.b.de }],
msg: "\"" + M.nome + "\" e \"" + N.nome + "\" trocam de ordem entre " + V.rotulo + " e " + W.rotulo + " — as equipes se atropelam nesse trecho."
});
if (I.length >= H) { J = true; break; }
}
}
}
return { lista: I, truncado: J };
},
_sobreposicoes: function (E, F, G, H) {
var I = [], J = false, K, L;
for (K = 0; K < E.length && !J; K++) {
for (L = K + 1; L < E.length && !J; L++) {
var M = E[K], N = E[L], O = this._comuns(M, N), P;
for (P = 0; P < O.length; P++) {
var Q = O[P];
var R = Math.max(Q.a.inicio, Q.b.inicio), S = Math.min(Q.a.fim, Q.b.fim);
if (!(S > R)) continue;
I.push({
a: M.chave, b: N.chave, aNome: M.nome, bNome: N.nome,
idx: Q.idx, local: Q.rotulo, dias: S - R,
de: G(R), ate: G(S), deTexto: l(G(R)), ateTexto: l(G(S)),
msg: "\"" + M.nome + "\" e \"" + N.nome + "\" dividem " + Q.rotulo + " por " + m(S - R, "dia útil", "dias úteis") + "."
});
if (I.length >= H) { J = true; break; }
}
}
}
return { lista: I, truncado: J };
},
_folgas: function (E, F, G) {
var H = [], I;
for (I = 0; I + 1 < E.length; I++) {
var J = E[I], K = E[I + 1], L = this._comuns(J, K);
if (!L.length) {
H.push({ a: J.chave, b: K.chave, aNome: J.nome, bNome: K.nome, folgaMinima: null, porLocal: [],
msg: "\"" + J.nome + "\" e \"" + K.nome + "\" não dividem nenhum local — não há folga entre eles a medir." });
continue;
}
var M = L.map(function (O) { return { idx: O.idx, local: O.rotulo, folga: O.b.inicio - O.a.fim }; });
var N = M[0];
M.forEach(function (O) { if (O.folga < N.folga) N = O; });
H.push({
a: J.chave, b: K.chave, aNome: J.nome, bNome: K.nome,
folgaMinima: N.folga, idx: N.idx, local: N.local, negativa: N.folga < 0,
porLocal: M,
msg: N.folga < 0
? "\"" + K.nome + "\" entra em " + N.local + " " + m(-N.folga, "dia útil", "dias úteis") + " antes de \"" + J.nome + "\" sair."
: "menor espera entre \"" + J.nome + "\" e \"" + K.nome + "\": " + m(N.folga, "dia útil", "dias úteis") + " em " + N.local + "."
});
}
return H;
},
_comuns: function (E, F) {
var G = {}, H = [];
F.pontos.forEach(function (I) { G[I.idx] = I; });
E.pontos.forEach(function (I) { if (c(G, I.idx)) H.push({ idx: I.idx, rotulo: I.local, a: I, b: G[I.idx] }); });
H.sort(function (I, J) { return I.idx - J.idx; });
return H;
}
};
a.LOB = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
