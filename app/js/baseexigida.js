/*RA:69543f7f902e0b385974fb82ba4a8b86:41b6e3d94117173b99560b8885efe5ca*/
(function (a) {
"use strict";
function b(z) { return String(z === null || z === undefined ? "" : z).replace(/^\s+|\s+$/g, ""); }
function c(z) { return b(z).toUpperCase(); }
function d(z) {
return b(z).toLowerCase().replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c").replace(/\s+/g, " ");
}
function e(z) { return Object.prototype.toString.call(z) === "[object Array]" ? z : []; }
function f(z) {
var A = b(z), B = /^(\d{4})-(\d{2})/.exec(A) || null;
if (B) return B[1] + "-" + B[2];
B = /^(\d{1,2})\s*[\/\-]\s*(\d{4})$/.exec(A);
if (B) return B[2] + "-" + (B[1].length < 2 ? "0" : "") + B[1];
return "";
}
function g(z) {
var A = d(z);
if (!A) return "";
if (/nao\s*desoner|^oner/.test(A)) return "onerado";
if (/desoner/.test(A)) return "desonerado";
return "";
}
function h(z) { var A = /^(\d{4})-(\d{2})$/.exec(z || ""); return A ? A[2] + "/" + A[1] : ""; }
var i = { pavimentacao: 1, drenagem: 1 };
function j(z, A) {
if (A && A.baseDoTipo) return c(A.baseDoTipo);
var B = a.CplproRegras;
if (!B && typeof require === "function") { try { B = require("./cplproregras.js"); } catch (C) { B = null; } }
return B && B.TIPOS_OBJETO && B.TIPOS_OBJETO[z] ? c(B.TIPOS_OBJETO[z].base) : "SINAPI";
}
function k(z, A, B, C, D, E, F) {
var G = { base: A, catId: z, uf: c(B), competencia: f(C), regime: D || "", motivo: E };
if (F) for (var H in F) if (Object.prototype.hasOwnProperty.call(F, H)) G[H] = F[H];
return G;
}
function l(z, A, B, C, D) {
return k(B === "desonerado" ? "SINAPI_DES" : "SINAPI", "SINAPI", z, A, B || "onerado", C, D);
}
function m(z) {
var A = z || {}, B = c(A.uf), C = d(A.municipio), D = f(A.competencia), E = g(A.regime) || "onerado";
var F = A.recursoFederal === true;
var G = b(A.regulamentoId);
if (!G && C === "sao paulo" && B === "SP") G = "sp-capital-62100";
if (F) G = "federal-14133";
var H = b(A.tipoObjeto), I = j(H, A);
var J = [];
if (G === "sp-capital-62100") {
var K = !!i[H];
J.push(k(K ? "SIURB_INFRA" : "SIURB", K ? "SIURB Infraestrutura Urbana" : "SIURB Edificações", "SP", D, E,
"Decreto Municipal 62.100/2022, art. 28: a Tabela de Custos Unitários da SIURB vem primeiro na capital paulista.", { regulamento: G }));
J.push(l("SP", D, E, "Complemento do que a SIURB não tem (mesma ordem do regulamento: outros sistemas oficiais depois da SIURB).", { complemento: true, regulamento: G }));
} else if (I === "SICRO") {
J.push(k("SICRO", "SICRO", B, D, "", "Objeto de infraestrutura de transportes: SICRO (DNIT) primeiro (Lei 14.133, art. 23, §2º, I).", { regulamento: G || "federal-14133" }));
J.push(l(B, D, E, "Complemento do que o SICRO não tem (SINAPI, mesmo artigo).", { complemento: true, regulamento: G || "federal-14133" }));
} else {
J.push(l(B, D, E, F ? "Recurso federal: SINAPI (Lei 14.133, art. 23, §2º, I; IN SEGES/ME 91/2022)." : "Edificação sem decreto próprio no sistema: SINAPI do estado da obra (Lei 14.133, art. 23, §2º, I).", { regulamento: G || "federal-14133" }));
}
e(A.extras).forEach(function (L) {
var M = c(L && (L.catId || L.base || L.fonte));
if (!M) return;
if (J.some(function (N) { return N.catId === M && (N.uf === c(L.uf) || !L.uf) && (!f(L.competencia) || N.competencia === f(L.competencia)); })) return;
J.push(k(M, L.nome || M, L.uf, L.competencia, g(L.regime), L.motivo || "Exigida pelo edital."));
});
J.forEach(function (L, M) { L.ordem = M + 1; });
return J;
}
function n(z, A) {
var B = A || a.BasesCat;
return !!(B && B.assinatura && B.assinatura(z));
}
function o(z, A, B) {
var C = e(A).filter(function (H) { return H && c(H.fonte) === z.catId && H.ativa !== false; })[0] || null;
if (C) {
var D = !z.uf || !C.uf || c(C.uf) === z.uf || c(C.uf) === "BR";
var E = !z.competencia || f(C.competencia) === z.competencia;
var F = C.desonerado === true ? "desonerado" : (C.desonerado === false ? "onerado" : "");
var G = !z.regime || z.catId === "SICRO" || !F || F === z.regime;
if (D && E && G) return { estado: "instalada", instalada: C };
}
if (n(z.catId, B)) return { estado: "assinatura", instalada: C };
return { estado: "ausente", instalada: C };
}
function p(z, A, B) {
return e(z).map(function (C) { var D = o(C, A, B); return { item: C, estado: D.estado, instalada: D.instalada }; });
}
function q(z) {
return z.base + (z.catId === "SINAPI_DES" ? " desonerada" : "") + " (" + (z.uf || "—") + (z.competencia ? ", " + h(z.competencia) : "") + ")";
}
function r(z) {
var A = b(z && z.message ? z.message : z);
if (z && z.semRede === true) return true;
try { if (typeof navigator !== "undefined" && navigator.onLine === false) return true; } catch (B) {}
return /failed to fetch|networkerror|network error|load failed|tempo esgotado|sem conex|precisa de internet|offline|sem rede|HTTP 5\d\d|HTTP 404|n[aã]o foi encontrada|n[aã]o tem essa base/i.test(A);
}
var s = {};
function t(z) { return [z.catId, z.uf, z.competencia, z.regime].join("|"); }
function u(z, A) {
var B = A || {}, C = e(z), D = { ok: true, itens: [], falhou: [], precisaImportar: [], semRede: false, tentarDeNovo: false, avisos: [] };
var E = function () { return typeof B.instaladas === "function" ? B.instaladas() : e(B.instaladas); };
var F = function (J) {
if (typeof B.confere === "function") return { estado: B.confere(J) ? "instalada" : (n(J.catId, B.catalogo) ? "assinatura" : "ausente") };
return o(J, E(), B.catalogo);
};
var G = C.filter(function (J) { return F(J).estado !== "instalada"; }).length;
var H = 0, I = Promise.resolve();
C.forEach(function (J) {
I = I.then(function () {
var K = F(J);
if (K.estado === "instalada") { D.itens.push({ item: J, estado: "ja" }); return; }
if (K.estado === "assinatura") {
var L = { item: J, estado: "precisa-importar", acao: "Importar meu arquivo", motivo: J.base + " é fonte por assinatura: a RA não a distribui. Contrate no site do órgão e importe o arquivo da sua empresa em Tabelas." };
D.itens.push(L); D.precisaImportar.push(L); D.ok = false; return;
}
if (typeof B.instalar !== "function") {
var M = { item: J, estado: "falhou", motivo: "Não há como instalar " + q(J) + " neste ambiente." };
D.itens.push(M); D.falhou.push(M); D.ok = false; return;
}
H++;
var N = "Carregando a base " + J.base + " (" + (J.uf || "—") + (J.competencia ? ", " + h(J.competencia) : "") + ")…";
if (typeof B.onProgresso === "function") { try { B.onProgresso(N, H, G); } catch (Q) {} }
var O = t(J);
var P = s[O] || (s[O] = Promise.resolve().then(function () { return B.instalar(J); }));
return P.then(function (Q) {
delete s[O];
var R = F(J), S = typeof B.confere === "function" ? null : o(J, E(), B.catalogo).instalada;
if (R.estado === "instalada" || (Q && Q.fallback === true && S)) {
var T = { item: J, estado: "instalada", aviso: (Q && Q.aviso) || "" };
if (T.aviso) D.avisos.push(T.aviso);
D.itens.push(T); return;
}
var U = { item: J, estado: "falhou", motivo: q(J) + " foi instalada, mas não confere com o pedido (UF, mês ou regime). Nada foi marcado no orçamento." };
D.itens.push(U); D.falhou.push(U); D.ok = false;
}, function (Q) {
delete s[O];
var R = r(Q), S = b(Q && Q.message ? Q.message : Q);
var T = { item: J, estado: "falhou", semRede: R, tentarDeNovo: true,
motivo: R ? "Não consegui carregar " + q(J) + " agora: sem conexão com o servidor da RA. Confira a internet e tente de novo — nenhuma base foi inventada." + (S ? " (" + S + ")" : "")
: "Não consegui carregar " + q(J) + ": " + S + "." };
D.itens.push(T); D.falhou.push(T); D.ok = false;
if (R) D.semRede = true;
D.tentarDeNovo = true;
});
});
});
return I.then(function () { return D; });
}
function v(z, A) {
if (!z) return 0;
var B = 0;
e(A).forEach(function (C) {
var D = C.catId;
if (C.catId === "SINAPI" || C.catId === "SINAPI_DES") {
if (C.uf) z.uf = C.uf;
if (C.competencia) z.competenciaSinapi = C.competencia;
if (C.catId === "SINAPI") { B++; return; }
}
z.config = (z.config && typeof z.config === "object") ? z.config : {};
var E = e(z.config.bases).length ? z.config.bases : (z.config.bases = []);
var F = E.filter(function (G) { return G && c(G.fonte) === D; })[0];
if (!F) { F = { fonte: D }; E.push(F); }
F.uf = C.uf || F.uf || ""; F.competencia = C.competencia || F.competencia || "";
B++;
});
z.baseExigida = e(A).map(function (C) { return { catId: C.catId, uf: C.uf, competencia: C.competencia, regime: C.regime, motivo: C.motivo }; });
return B;
}
function w(z, A) {
var B = [];
e(z).forEach(function (C) {
var D = e(A).filter(function (H) { return H && c(H.fonte) === C.catId && H.ativa !== false; })[0] || null;
if (!D) return;
if (C.uf && D.uf && c(D.uf) !== "BR" && c(D.uf) !== C.uf) return;
var E = D.desonerado === true ? "desonerado" : (D.desonerado === false ? "onerado" : "");
if (C.regime && C.catId !== "SICRO" && E && E !== C.regime) return;
var F = {}; for (var G in C) if (Object.prototype.hasOwnProperty.call(C, G)) F[G] = C[G];
F.competencia = f(D.competencia) || C.competencia;
if (D.uf && c(D.uf) !== "BR") F.uf = c(D.uf);
F.divergeDoPedido = !!(C.competencia && f(D.competencia) && f(D.competencia) !== C.competencia);
B.push(F);
});
return B;
}
function x(z) {
var A = !!(z && z.exata);
return function (B) {
var C = a.App, D = a.Bases, E = a.BasesCat;
if (B.catId === "SINAPI") {
if (!C || !C.trocarBaseSinapi) return Promise.reject(new Error("a troca de base SINAPI não está disponível"));
var F = function (J) {
return new Promise(function (K, L) {
C.trocarBaseSinapi(B.uf, J, function (M) { M ? K() : L(new Error("não foi encontrada" + (J ? " (" + h(J) + ")" : ""))); });
});
};
return F(B.competencia).then(function () { return { ok: true }; }, function (J) {
if (A || !B.competencia || !(J && /n[aã]o foi encontrada/.test(J.message))) throw J;
return F("").then(function () {
var K = a.Sinapi || {};
return { ok: true, fallback: true, aviso: "Usando SINAPI " + c(B.uf) + " de " + (h(f(K.competencia)) || "competência não declarada") + " — a planilha pede " + h(B.competencia) + "." };
});
});
}
if (!D || !E) return Promise.reject(new Error("o gerenciador de bases não está disponível"));
if (C && C._podeBases && !C._podeBases()) return Promise.reject(new Error("seu perfil não instala tabela de preço — peça ao administrador da conta"));
if (E.temHistorico && E.temHistorico(B.catId) && B.competencia) {
return D.garantirCompetencia(B.catId, { uf: B.uf, competencia: B.competencia, regime: B.regime }, { permitirAtual: !A, pesoMb: 3 });
}
var G = { uf: B.uf || undefined };
var H = E.get ? E.get(B.catId) : null;
var I = H && e(H.eixos).filter(function (J) { return J && J.id === "regime"; })[0];
if (I && B.regime) G.regime = B.regime === "onerado" ? "onerada" : "desonerada";
return D.instalar(B.catId, G, { pesoMb: H && H.pesoMb });
};
}
var y = {
resolver: m, situacao: p, garantir: u, marcar: v, usadas: w, instaladorPadrao: x,
rotulo: q, fmtComp: h, comp: f, regimeDe: g, pareceSemRede: r
};
a.BaseExigida = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
