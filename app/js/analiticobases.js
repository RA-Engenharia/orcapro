/*RA:6f102209bdbcdc1418505accd3526170:80d34358c60e3d2c4b335f19ab4fe7d9*/
(function (a) {
"use strict";
var b = { SINAPI: 1, SINAPI_DES: 1, PROPRIA: 1, PROPRIO: 1, OUTRA: 1 };
var c = {
SETOP: "A SETOP-MG só disponibiliza o detalhamento das composições de 2024 em diante dentro do SICOR, com login do órgão; a tabela pública de 2023 tem o analítico apenas em PDF. Por isso o OrçaPRO ainda não traz o desdobramento da SETOP para esta competência."
};
var d = [
{ id: "CENTRAL", cat: "Central", rotulo: "Central" },
{ id: "JEQUITINHONHA_MUCURI", cat: "Jequitinhonha", rotulo: "Jequitinhonha/Mucuri" },
{ id: "LESTE", cat: "Leste", rotulo: "Leste" },
{ id: "NORTE", cat: "Norte", rotulo: "Norte" },
{ id: "SUL", cat: "Sul", rotulo: "Sul" },
{ id: "TRIANGULO_ALTO_PARNAIBA", cat: "Triangulo", rotulo: "Triângulo/Alto Paranaíba" }
];
var e = ["2026-01", "2026-04", "2026-07"];
var f = "2024-01";
function g(y) { return String(y == null ? "" : y).toUpperCase().trim(); }
function h(y) {
var z = String(y || "").trim(), A;
if ((A = /^(\d{4})-(\d{1,2})/.exec(z))) return A[1] + "-" + ("0" + A[2]).slice(-2);
if ((A = /^(\d{1,2})\/(\d{4})$/.exec(z))) return A[2] + "-" + ("0" + A[1]).slice(-2);
return "";
}
function i(y) { return Math.max(0.02, Math.abs(Number(y) || 0) * 0.005); }
function j(y, z, A, B) {
z = String(z);
if (A[z]) return A[z];
var C = y[z];
if (!C) return null;
if (B[z]) return null;
B[z] = 1;
var D = 0, E = 0, F = 0;
var G = Array.isArray(C.insumos) ? C.insumos : [];
for (var H = 0; H < G.length; H++) {
var I = G[H], J = Number(I.custoTotal) || 0;
if (J <= 0) continue;
var K = (String(I.tipo).toUpperCase() === "COMPOSICAO" && !k(I)) ? j(y, I.codigo, A, B) : l(I);
if (K) { D += J * K.mo; E += J * K.mat; F += J * K.eq; }
else if (I.categoria === "MO") D += J;
else if (I.categoria === "EQ") F += J;
else E += J;
}
delete B[z];
var L = D + E + F;
var M = L > 0 ? { mo: D / L, mat: E / L, eq: F / L } : null;
if (M) A[z] = M;
return M;
}
function k(y) { return g(y && y.fonte) === "SINAPI"; }
function l(y) {
var z = y && g(y.categoria) === "EQ";
var A = y && typeof y.pctMO === "number" && isFinite(y.pctMO) ? y.pctMO : null;
if (A === null || A < 0 || A > 1) return null;
var B = z;
return { mo: A, mat: B ? 0 : 1 - A, eq: B ? 1 - A : 0 };
}
function m(y) { var z = String(y == null ? "" : y); return z.normalize ? z.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : z; }
function n(y) { return m(y).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
function o(y) {
var z = n(y);
if (!z) return "";
for (var A = 0; A < d.length; A++) {
var B = d[A];
if (z === n(B.id) || z === n(B.cat) || z === n(B.rotulo)) return B.id;
}
return "";
}
function p(y) {
for (var z = 0; z < d.length; z++) if (d[z].id === y) return d[z].rotulo;
return String(y || "");
}
function q(y) { var z = h(y); return !!z && z >= f; }
function r(y, z, A) {
var B = o(y), C = h(z);
if (!B || !C || (A !== true && A !== false)) return "";
return "setop-MG-" + B + "-" + C + "-" + (A ? "desonerada" : "onerada") + "-analitico.json";
}
function s(y, z, A) {
return (y ? "região " + p(o(y) || y) : "região não definida") + ", " + (h(z) || "mês não definido") + ", " +
(A === true ? "desonerada" : (A === false ? "onerada" : "regime não definido"));
}
function t(y, z) {
var A = 0, B = 0, C = [];
(z || []).forEach(function (D) {
var E = D && D.codigo != null ? String(D.codigo).trim() : "", F = Number(D && D.custo);
if (!E || !(F > 0) || !y || !y[E]) return;
var G = Number(y[E].custoUnitario) || 0;
if (!(G > 0)) return;
A++;
if (Math.abs(G - F) <= i(F)) B++; else if (C.length < 5) C.push(E);
});
return { avaliados: A, fecham: B, ruins: C };
}
function u(y) {
var z = Object.keys(y || {}), A = [], B = false;
z.forEach(function (C) {
var D = y[C] || {};
if (D.avaliados > 0) B = true;
if (D.avaliados > 0 && D.fecham / D.avaliados >= 0.9) A.push(C);
});
if (A.length === 1) return { regiao: A[0], empate: [], motivo: "" };
if (A.length > 1) return { regiao: "", empate: A, motivo: "os preços do orçamento fecham em mais de uma região (" + A.map(p).join(", ") + ")" };
return { regiao: "", empate: [], motivo: B ? "os preços do orçamento não fecham com nenhuma região" : "nenhum item do orçamento tem código na tabela do SICOR-MG" };
}
function v(y, z) {
var A = n(z), B = [];
if (!A) return { regiao: "", candidatas: [] };
Object.keys(y || {}).forEach(function (C) {
var D = y[C] || [];
for (var E = 0; E < D.length; E++) if (n(D[E]) === A) { B.push(C); return; }
});
return { regiao: B.length === 1 ? B[0] : "", candidatas: B };
}
function w(y) {
return String(y == null ? "" : y).replace(/\s*[-\/,]\s*[A-Za-z]{2}\s*$/, "").trim();
}
var x = {
_cache: {},
_setop: null,
_setopMotivo: "",
SETOP_REGIOES: d, SETOP_MESES: e,
regiaoSetop: o, nomeSetop: r, descSetop: s, setopEra: q,
avaliarPrecos: t, decidirRegiaoPorPreco: u, regiaoDoMunicipio: v, municipioDe: w,
normComp: h,
razoesRec: function (y, z) { return j(y, z, {}, {}); },
suporta: function (y) {
var z = g(y);
if (!z || b[z]) return false;
if (typeof BasesCat !== "undefined" && BasesCat.get) {
var A = BasesCat.get(z);
return !!(A && A.entrega);
}
return true;
},
semPublicacao: function (y, z) {
var A = g(y), B = c[A] || null;
if (!B) return null;
if (A === "SETOP") {
var C = this.contextoSetop(), D = h(z) || (C && C.comp) || "";
if (D && e.indexOf(D) >= 0) return null;
return B + " Há detalhamento do SICOR-MG (por região e regime) para " + e.join(", ") + (D ? "; a competência pedida é " + D + "." : ".");
}
return B;
},
contextoSetop: function () {
var y = this._setop || null, z = this.baseInstalada("SETOP");
var A = (y && h(y.comp)) || (z ? h(z.competencia) : "");
if (!A) return null;
var B = (y && (y.desonerado === true || y.desonerado === false)) ? y.desonerado
: (!y && z && (z.desonerado === true || z.desonerado === false) ? z.desonerado : null);
var C = (y && o(y.regiao)) || ((!y && z && z.sel && q(A)) ? o(z.sel.regiao) : "");
return { comp: A, desonerado: B, regiao: C, origem: (y && y.origem) || "base" };
},
definirSetop: function (y) { this._setop = y ? { comp: h(y.comp), desonerado: y.desonerado, regiao: o(y.regiao), origem: y.origem || "pedido" } : null; this._setopMotivo = ""; },
motivoSetop: function () { return this._setopMotivo || ""; },
pedidoSetop: function (y, z, A) {
var B = h(y && (y.competencia || y.mes)) || h(z && z.competencia);
if (!q(B)) return null;
var C = String((y && y.regime) || "").toLowerCase(), D = null;
if (C === "desonerado" || C === "desonerada") D = true; else if (C === "onerado" || C === "onerada") D = false;
else if (y && (y.desonerado === true || y.desonerado === false)) D = y.desonerado;
else if (!y && z && (z.desonerado === true || z.desonerado === false)) D = z.desonerado;
var E = [];
((A && A.etapas) || []).forEach(function (F) { ((F && F.itens) || []).forEach(function (G) {
if (!G || g(G.baseFonte || G.origem) !== "SETOP" || G.codigo == null) return;
var H = (G.orgao && typeof G.orgao === "object" && Number(G.orgao.custo) > 0) ? Number(G.orgao.custo) : (Number(G.precoReferenciaSemBdi) > 0 ? Number(G.precoReferenciaSemBdi) : Number(G.custoUnitario));
E.push({ codigo: String(G.codigo).trim(), custo: H });
}); });
return { comp: B, desonerado: D, regiao: o(y && y.regiao), municipio: w(A && A.obra && A.obra.local), itens: E };
},
resolverSetop: function (y) {
var z = this; y = y || {};
var A = h(y.comp), B = y.desonerado;
function C(J, K) {
z._setopMotivo = J;
var L = new Error(J); L.semArquivo = true; L.setopFalta = K || { comp: A };
return Promise.reject(L);
}
if (!q(A)) return C("SETOP-MG: competência " + (A || "não identificada") + " não é do SICOR-MG (2024 em diante).");
if (B !== true && B !== false) return C("SETOP-MG " + A + ": o regime (desonerado ou não) do orçamento não foi identificado.");
if (e.indexOf(A) < 0) return C("SETOP-MG " + A + " " + (B ? "desonerada" : "onerada") + ": o OrçaPRO ainda não tem o detalhamento deste mês (tem " + e.join(", ") + ").", { comp: A, desonerado: B });
function D(J, K, L) {
z._setop = { comp: A, desonerado: B, regiao: J, origem: K }; z._setopMotivo = "";
return { regiao: J, origem: K, aviso: L || "" };
}
var E = o(y.regiao);
if (E) return Promise.resolve(D(E, "escolhida"));
var F = {}, G = {}, H = 0;
function I() {
if (H >= d.length) return Promise.resolve();
var J = d[H++];
return z.carregar("SETOP", { setop: { comp: A, desonerado: B, regiao: J.id }, pegar: y.pegar }).then(function (K) {
F[J.id] = t(K.porCodigo, y.itens);
G[J.id] = K.pacote && K.pacote.municipios || [];
delete z._cache[K.nome];
return I();
});
}
return I().then(function () {
var J = y.municipio ? v(G, y.municipio) : { regiao: "", candidatas: [] };
var K = u(F);
if (J.regiao) {
var L = F[J.regiao] || { avaliados: 0, fecham: 0 };
var M = (L.avaliados > 0 && L.fecham / L.avaliados < 0.9)
? "Região " + p(J.regiao) + " pelo município " + y.municipio + ", mas só " + L.fecham + " de " + L.avaliados + " preços do orçamento fecham com ela." : "";
return D(J.regiao, "municipio", M);
}
if (K.regiao) return D(K.regiao, "preco", F[K.regiao].fecham + " de " + F[K.regiao].avaliados + " preços do orçamento fecham com a região " + p(K.regiao) + ".");
return C("SETOP-MG " + A + " " + (B ? "desonerada" : "onerada") + ": não consegui saber a região — " + K.motivo + ". Escolha a região (Tabelas → SETOP → Local) e abra de novo.", { comp: A, desonerado: B, empate: K.empate });
}, function (J) {
z._setopMotivo = J && J.message || String(J); throw J;
});
},
nomeAnalitico: function (y) {
var z = String(y || "").replace(/\\/g, "/");
var A = z.split("/").pop();
if (!A || !/\.json$/i.test(A)) return "";
if (/-analitico\.json$/i.test(A)) return A;
if (/-current\.json$/i.test(A)) return A.replace(/-current\.json$/i, "-analitico.json");
return A.replace(/\.json$/i, "-analitico.json");
},
baseInstalada: function (y) {
var z = g(y);
if (typeof Bases === "undefined" || !Bases.extras) return null;
return Bases.extras().filter(function (A) { return A.fonte === z; })[0] || null;
},
urlsDe: function (y, z) {
z = z || {};
var A = g(y), B = z.base || this.baseInstalada(A);
if (A === "SETOP") {
var C = z.setop ? { comp: h(z.setop.comp), desonerado: z.setop.desonerado, regiao: o(z.setop.regiao) } : this.contextoSetop();
if (C && q(C.comp)) {
var D = r(C.regiao, C.comp, C.desonerado);
var E = z.servidor !== undefined ? z.servidor
: ((typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "");
var F = [];
if (D) { F.push("data/" + D); if (E) F.push(E + "/analitico/" + D); }
return { nomes: D ? [D] : [], alts: F, remap: null, setop: C };
}
}
var G = null;
try {
if (typeof BasesCat !== "undefined" && BasesCat.resolver) {
var H = null;
try { if (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) H = { servidor: Atualizacao._ultimoStatus }; } catch (M) {}
G = BasesCat.resolver((B && B.catId) || A, (B && B.sel) || null, H);
}
} catch (M) { G = null; }
var I = [];
function J(M) { if (M && I.indexOf(M) < 0) I.push(M); }
if (G) { J(this.nomeAnalitico(G.arquivo)); J(this.nomeAnalitico(G.vps)); }
if (z.arquivo) J(this.nomeAnalitico(z.arquivo));
var K = z.servidor !== undefined ? z.servidor
: ((typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "");
var L = [];
I.forEach(function (M) { L.push("data/" + M); });
if (K) I.forEach(function (M) { L.push(K + "/analitico/" + M); });
return { nomes: I, alts: L, remap: (G && G.remap) || null };
},
indexar: function (y) {
var z = (y && Array.isArray(y.dados)) ? y.dados : [];
var A = {};
for (var B = 0; B < z.length; B++) {
var C = z[B];
if (C && C.codigo != null) A[String(C.codigo)] = C;
}
return A;
},
_pegarUma: function (y) {
var z = (typeof DecompressionStream !== "undefined") && (typeof Response !== "undefined");
var A = function () { return fetch(y).then(function (B) { if (!B.ok) throw new Error("HTTP " + B.status); return B.json(); }); };
if (!z || /\.gz$/.test(y)) return A();
return fetch(y + ".gz").then(function (B) {
if (!B.ok || !B.body) throw new Error("sem .gz");
return new Response(B.body.pipeThrough(new DecompressionStream("gzip"))).json();
}).catch(A);
},
carregar: function (y, z) {
var A = this;
var B = this.urlsDe(y, z);
var C = B.setop || null;
if (!B.alts.length) {
var D = new Error(C ? "SETOP-MG (SICOR) " + s(C.regiao, C.comp, C.desonerado) + ": falta definir " +
[!C.regiao ? "a região" : "", (C.desonerado !== true && C.desonerado !== false) ? "o regime" : ""].filter(Boolean).join(" e ") + " para abrir o detalhamento."
: "sem arquivo de analítico para " + g(y));
D.semArquivo = true;
if (C) this._setopMotivo = D.message;
return Promise.reject(D);
}
var E = B.nomes[0];
var F = this._cache[E];
if (F && F.pacote) return Promise.resolve(F);
if (F && F.promise) return F.promise;
var G = (z && z.pegar) || function (P) { return A._pegarUma(P); };
var H = (z && z.base) || this.baseInstalada(y);
var I = C ? C.comp : (H ? String(H.competencia || "") : "");
function J(P) {
if (!I) return true;
var Q = h(P.mes), R = h(I);
return (Q && R) ? Q === R : String(P.mes || "") === I;
}
function K(P) {
if (!P || !Array.isArray(P.dados)) return "arquivo de analítico inválido";
if (C) {
if (g(P.tabela) !== "SETOP") return "analítico de outra base: pedi SETOP e veio " + g(P.tabela);
if (o(P.regiao) !== C.regiao) return "o arquivo é da região " + (P.regiao || "não declarada") + ", não da pedida";
if (h(P.mes) !== C.comp) return "o arquivo é de " + (P.mes || "mês não declarado") + ", não do mês pedido";
if (P.desonerado !== C.desonerado) return "o arquivo é de outro regime (" + (P.desonerado === true ? "desonerada" : (P.desonerado === false ? "onerada" : "não declarado")) + ")";
return "";
}
if (P.tabela && g(P.tabela).split("/")[0] !== g(y) && !(g(y) === "AGETOP" && /GOINFRA|AGETOP/.test(g(P.tabela)))) {
return "analítico de outra base: pedi " + g(y) + " e veio " + g(P.tabela);
}
return "";
}
var L = null, M = null;
function N(P) {
if (P >= B.alts.length) {
if (L) return Promise.resolve(L);
return Promise.reject(M || new Error("sem analítico"));
}
return Promise.resolve().then(function () { return G(B.alts[P]); }).then(function (Q) {
var R = K(Q);
if (R) { M = new Error(R); return N(P + 1); }
if (J(Q)) return Q;
if (!L) L = Q;
return N(P + 1);
}, function (Q) { M = Q; return N(P + 1); });
}
var O = { nome: E, remap: B.remap, pacote: null, porCodigo: {}, promise: null };
O.promise = N(0).then(function (P) {
O.pacote = P; O.porCodigo = A.indexar(P); O.promise = null;
return O;
}).catch(function (P) {
delete A._cache[E];
if (C) {
var Q = new Error("SETOP-MG (SICOR) " + s(C.regiao, C.comp, C.desonerado) + ": o arquivo " + E + " não está disponível (" + (P && P.message || P) + ").");
Q.semArquivo = true; Q.causa = P; Q.setopFalta = { regiao: C.regiao, comp: C.comp, desonerado: C.desonerado, arquivo: E };
A._setopMotivo = Q.message;
throw Q;
}
if (!P.semArquivo) { var R = new Error(P.message || String(P)); R.semArquivo = true; R.causa = P; throw R; }
throw P;
});
this._cache[E] = O;
return O.promise;
},
VERSOES: { "SEINFRA|028": "data/analitico-seinfra-CE-028.json.gz" },
_versoesCache: {},
carregarVersao: function (y, z, A) {
var B = this, C = g(y) + "|" + String(z == null ? "" : z).trim(), D = this.VERSOES[C];
if (!D) return Promise.reject(new Error("sem a tabela " + C));
if (!this._versoesCache[C]) {
this._versoesCache[C] = this._pegarUma(D.replace(/\.gz$/, "")).then(function (E) {
if (!E || !Array.isArray(E.dados) || g(E.tabela) !== g(y) || String(E.mes) !== C.split("|")[1]) throw new Error("tabela " + C + " inválida");
return E;
}).catch(function (E) { delete B._versoesCache[C]; throw E; });
}
return this._versoesCache[C].then(function (E) {
if (typeof A === "boolean" && E.desonerado !== A) throw new Error("tabela " + C + " é de outro regime");
return E;
});
},
montar: function (y, z, A) {
if (!y || !y.porCodigo) return null;
var B = y.porCodigo[String(z)];
if (!B) return null;
var C = y.remap;
var D = (Array.isArray(B.insumos) ? B.insumos : []).map(function (N) {
var O = {}; for (var P in N) if (Object.prototype.hasOwnProperty.call(N, P)) O[P] = N[P];
if (C && N.precos && N.precos[C] != null) {
O.custoUnitario = Number(N.precos[C]) || 0;
O.custoTotal = Math.round((Number(O.coeficiente) || 0) * O.custoUnitario * 10000) / 10000;
}
return O;
});
var E = 0, F = 0, G = 0, H = 0;
if (!y.memo) y.memo = {};
D.forEach(function (N) {
var O = Number(N.custoTotal) || 0;
E += O;
var P = String(N.tipo).toUpperCase() === "COMPOSICAO" && !k(N);
var Q = P ? j(y.porCodigo, N.codigo, y.memo, {}) : l(N);
if (Q) {
N.razoes = { mo: Q.mo, mat: Q.mat, eq: Q.eq };
if (P) N.categoria = (Q.mo >= Q.mat && Q.mo >= Q.eq) ? "MO" : (Q.eq > Q.mat ? "EQ" : "MAT");
F += O * Q.mo; G += O * Q.mat; H += O * Q.eq;
}
else if (N.categoria === "MO") F += O; else if (N.categoria === "EQ") H += O; else G += O;
});
var I = A && Number(A.custoDireto) > 0 ? Number(A.custoDireto) : 0;
var J = I || (A && Number(A.custoUnitario) > 0 ? Number(A.custoUnitario) : (Number(B.custoUnitario) || 0));
var K = I ? "Custo direto da composição. No orçamento este item usa o preço com BDI oficial do órgão: R$ " +
(Number(A.custoUnitario) || 0).toFixed(2).replace(".", ",") + "." : "";
var L = F + G + H;
var M = Math.round((E - J) * 100) / 100;
return {
codigo: B.codigo, descricao: B.descricao || (A && A.descricao) || "",
unidade: B.unidade || (A && A.unidade) || "", grupo: B.grupo || "",
custoUnitario: J,
custoMO: L > 0 ? Math.round(J * F / L * 100) / 100 : (Number(B.custoMO) || 0),
custoMAT: L > 0 ? Math.round(J * G / L * 100) / 100 : (Number(B.custoMAT) || 0),
custoEQ: L > 0 ? Math.round(J * H / L * 100) / 100 : (Number(B.custoEQ) || 0),
insumos: D,
somaInsumos: Math.round(E * 100) / 100,
diferenca: M,
confere: Math.abs(M) <= i(J),
obs: [K, B.obs || ""].filter(Boolean).join(" "),
producaoEquipe: B.producaoEquipe, unidadeProducao: B.unidadeProducao
};
},
obter: function (y, z) {
var A = this.urlsDe(y);
var B = A.nomes.length ? this._cache[A.nomes[0]] : null;
if (!B || !B.pacote) return null;
if (B.remap !== A.remap) { B.remap = A.remap; B.idxInsumos = null; }
var C = this.codigoNaBase(B.porCodigo, z);
var D = (typeof Bases !== "undefined" && Bases.obter) ? (Bases.obter(g(y), String(z)) || (C !== String(z) ? Bases.obter(g(y), C) : null)) : null;
if (A.setop && D) { var E = this.baseInstalada("SETOP"); if (!E || h(E.competencia) !== A.setop.comp) D = null; }
return this.montar(B, C, D);
},
codigoNaBase: function (y, z) {
var A = String(z == null ? "" : z).trim();
if (!y || y[A] || !/^\d{1,7}$/.test(A)) return A;
for (var B = A.length + 1; B <= 8; B++) {
var C = ("00000000" + A).slice(-B);
if (y[C]) return C;
}
return A;
},
meta: function (y) {
var z = this.urlsDe(y);
var A = z.nomes.length ? this._cache[z.nomes[0]] : null;
if (!A || !A.pacote) return null;
var B = A.pacote;
var C = h(B.competenciaComposicoes) || "";
return { tabela: String(B.tabela || g(y)).split("/")[0], mes: h(B.mes) || String(B.mes || ""), uf: B.uf || "", desonerado: (B.desonerado === true || B.desonerado === false) ? B.desonerado : null,
rotuloComp: C || h(B.mes) || String(B.mes || ""),
compDiverge: !!(C && C !== h(B.mes)),
fonte: B.fonte || "", fonteUrl: B.fonteUrl || "", conferencia: B.conferencia || null, arquivo: A.nome, regiao: B.regiao || "" };
},
conferirCompetencia: function (y, z) {
var A = h(y && y.mes), B = h(z && z.competencia);
return { mesmo: !A || !B || A === B, mesAnalitico: A, mesBase: B };
},
regimeDiverge: function (y, z) {
var A = y ? y.desonerado : null, B = z ? z.desonerado : null;
return (A === true || A === false) && (B === true || B === false) && A !== B;
},
razoes: function (y, z) {
var A = this.obter(y, z);
if (!A) return null;
var B = (A.custoMO || 0) + (A.custoMAT || 0) + (A.custoEQ || 0);
if (B <= 0) return null;
return { mo: A.custoMO / B, mat: A.custoMAT / B, eq: A.custoEQ / B };
},
insumo: function (y, z) {
var A = this.urlsDe(y);
var B = A.nomes.length ? this._cache[A.nomes[0]] : null;
if (!B || !B.pacote) return null;
if (!B.idxInsumos) {
var C = {};
Object.keys(B.porCodigo).forEach(function (F) {
var G = B.porCodigo[F].insumos;
if (!Array.isArray(G)) return;
for (var H = 0; H < G.length; H++) {
var I = G[H];
if (!I || I.codigo == null || (String(I.tipo).toUpperCase() === "COMPOSICAO" && !k(I))) continue;
var J = String(I.codigo), K = C[J];
if (!K || (!(Number(K.custoUnitario) > 0) && Number(I.custoUnitario) > 0)) C[J] = I;
}
});
B.idxInsumos = C;
}
var D = B.idxInsumos[String(z)];
if (!D) return null;
var E = (B.remap && D.precos && D.precos[B.remap] != null) ? Number(D.precos[B.remap]) : Number(D.custoUnitario);
return { codigo: String(D.codigo), descricao: D.descricao || "", unidade: D.unidade || "",
custoUnitario: E || 0, categoria: D.categoria || "", tipoItem: "insumo", fonte: g(y) };
},
temSubSinapi: function (y, z) {
var A = this.suporta(y) ? this.obter(y, z) : null;
return !!(A && A.insumos.some(function (B) { return String(B.tipo).toUpperCase() === "COMPOSICAO" && k(B); }));
},
_limparCache: function () { this._cache = {}; }
};
if (a) a.AnaliticoBases = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
