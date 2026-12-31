/*RA:5304e24bcb9003b0e46d6052ed2df147:6651e5912c20860123e9d3b7d281e92a*/
(function (a) {
"use strict";
function b(C, D) {
if (a[C]) return a[C];
if (typeof require === "function") { try { return require(D); } catch (E) {} }
return null;
}
function c(C) { return Array.isArray(C) ? C : []; }
function d(C) { return C == null ? "" : String(C); }
function e(C) { return typeof C === "number" && isFinite(C); }
function f(C) { return C == null ? C : JSON.parse(JSON.stringify(C)); }
function g(C) { return Math.round(C * 1e6) / 1e6; }
var h = "Nenhum";
var i = ["Existente", "Construção nova"];
var j = { novo: "Novo", existente: "Existente", demolido: "Demolido", temporario: "Temporário", futuro: "Futuro", passado: "Passado" };
var k = { novo: "New", existente: "Existing", demolido: "Demolished", temporario: "Temporary", futuro: "Future", passado: "Past" };
var l = [
{ id: "tudo", nome: "Mostrar tudo", novo: "c", existente: "s", demolido: "s", temporario: "s" },
{ id: "completo", nome: "Mostrar completo", novo: "c", existente: "c", demolido: "o", temporario: "o" },
{ id: "novo", nome: "Mostrar somente fase atual", novo: "c", existente: "o", demolido: "o", temporario: "o" },
{ id: "anteriorDemolicao", nome: "Mostrar demolição", novo: "o", existente: "s", demolido: "s", temporario: "o" },
{ id: "anteriorNovo", nome: "Mostrar novo + existente", novo: "c", existente: "s", demolido: "o", temporario: "o" },
{ id: "demolicaoNovo", nome: "Mostrar demolição + novo", novo: "c", existente: "o", demolido: "s", temporario: "s", ra: true },
{ id: "anterior", nome: "Mostrar fase anterior", novo: "o", existente: "s", demolido: "o", temporario: "o", ra: true }
];
var m = "tudo";
var n = {
novo: { meioTom: false, linha: "continua", opacidade: 1 },
existente: { meioTom: true, linha: "continua", opacidade: 1 },
demolido: { meioTom: false, linha: "tracejada", opacidade: 0.35 },
temporario: { meioTom: false, linha: "traco-ponto", opacidade: 0.6 }
};
var o = "SINAPI 06/2026 (data/sinapi-MG-2026-06.json) — conferido em tools/test-bimfases.js";
var p = {
parede: { codigo: "97622", unidade: "M3", medida: "volume", descricao: "DEMOLIÇÃO DE ALVENARIA DE BLOCO FURADO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023", quando: "alvenaria" },
platibanda: { codigo: "97622", unidade: "M3", medida: "volume", descricao: "DEMOLIÇÃO DE ALVENARIA DE BLOCO FURADO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023", quando: "alvenaria" },
laje: { codigo: "97628", unidade: "M3", medida: "volume", descricao: "DEMOLIÇÃO DE LAJES, EM CONCRETO ARMADO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023", quando: "concreto" },
pilar: { codigo: "97626", unidade: "M3", medida: "volume", descricao: "DEMOLIÇÃO DE PILARES E VIGAS EM CONCRETO ARMADO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023", quando: "concreto" },
viga: { codigo: "97626", unidade: "M3", medida: "volume", descricao: "DEMOLIÇÃO DE PILARES E VIGAS EM CONCRETO ARMADO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023", quando: "concreto" },
cobertura: { codigo: "97647", unidade: "M2", medida: "area", descricao: "REMOÇÃO DE TELHAS DE FIBROCIMENTO METÁLICA E CERÂMICA, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" },
porta: { codigo: "97644", unidade: "M2", medida: "area", descricao: "REMOÇÃO DE PORTAS, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" },
janela: { codigo: "97645", unidade: "M2", medida: "area", descricao: "REMOÇÃO DE JANELAS, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" },
"forro:gesso": { codigo: "97641", unidade: "M2", medida: "area", descricao: "REMOÇÃO DE FORRO DE GESSO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" },
"forro:leve": { codigo: "97640", unidade: "M2", medida: "area", descricao: "REMOÇÃO DE FORROS DE DRYWALL, PVC E FIBROMINERAL, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" }
};
var q = { platibanda: "volume", parede: "volume", laje: "volume", pilar: "volume", viga: "volume", escada: "volume", guarda: "comprimento", cobertura: "area", forro: "area", porta: "area", janela: "area", volume: "volume", generico: "un" };
var r = { platibanda: "Platibanda", parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo", cobertura: "Cobertura", forro: "Forro", porta: "Porta", janela: "Janela", volume: "Volume", generico: "Família" };
function s(C) {
var D = C && C.fases, E = D && Array.isArray(D.lista) && D.lista.length ? D.lista : i;
E = E.slice();
if (D && D.reforma === true) E.reforma = true;
return E;
}
function t(C) { return !!(C && C.fases && C.fases.reforma === true); }
function u(C) { return C.indexOf("Construção nova") >= 0 ? "Construção nova" : C[C.length - 1]; }
function v(C, D) {
var E = d(C && C.faseCriada).trim();
return E && D.indexOf(E) >= 0 ? E : (D.reforma && D.length > 1 ? D[0] : u(D));
}
function w(C, D) {
var E = d(C && C.faseDemolida).trim();
return !E || E === h || D.indexOf(E) < 0 ? h : E;
}
function x(C, D, E) {
E = E || i;
var F = E.indexOf(D); if (F < 0) F = E.length - 1;
var G = E.indexOf(v(C, E)), H = w(C, E), I = H === h ? Infinity : E.indexOf(H);
if (I < G) I = Infinity;
if (G > F) return "futuro";
if (I < F) return "passado";
if (G === F) return I === F ? "temporario" : "novo";
return I === F ? "demolido" : "existente";
}
function y(C, D) {
var E = [], F = D && typeof D.categoriaFam === "function" ? D.categoriaFam : null;
c(C && C.caixas).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "caixa", categoria: G.tipo || "generico", el: G }); });
c(C && C.coberturas).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "cobertura", categoria: "cobertura", el: G }); });
c(C && C.forros).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "forro", categoria: "forro", el: G }); });
c(C && C.volumes).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "volume", categoria: "volume", el: G }); });
c(C && C.telhados).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "telhado", categoria: "cobertura", el: G }); });
c(C && C.bordas).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "borda", categoria: "cobertura", el: G }); });
c(C && C.fundacoes).forEach(function (G) { if (G && G.id != null) E.push({ id: String(G.id), origem: "fundacao", categoria: "fundacao", el: G }); });
c(C && C.platibandas).forEach(function (G) { if (G && G.id != null && G.ok) E.push({ id: String(G.id), origem: "platibanda", categoria: "platibanda", el: G }); });
c(C && C.familias).forEach(function (G) {
if (!G || G.id == null) return;
var H = F ? F(G.famId) : null;
E.push({ id: String(G.id), origem: "familia", categoria: H === "porta" || H === "janela" ? H : "generico", el: G });
});
return E;
}
function z(C) {
if (C && C.fases) return true;
return y(C).some(function (D) { return !!(D.el.faseCriada || D.el.faseDemolida); });
}
var A = {
NENHUM: h, FASES_PADRAO: i, STATUS_NOME: j, STATUS_REVIT: k,
FILTROS: l, FILTRO_PADRAO: m, GRAFICOS: n, MAPA_DEMOLICAO: p, FONTE_MAPA: o,
MEDIDA_CAT: q,
lista: s, ehReforma: t, faseNova: u, criadaDe: v, demolidaDe: w, statusDe: x, pecas: y, faseado: z,
normalizarLista: function (C) {
var D = [], E = {};
if (!Array.isArray(C) || !C.length) return { ok: false, motivo: "O projeto precisa de pelo menos uma fase." };
for (var F = 0; F < C.length; F++) {
var G = d(C[F]).trim().slice(0, 40);
if (!G) return { ok: false, motivo: "Fase " + (F + 1) + " sem nome." };
if (G === h) return { ok: false, motivo: "\"Nenhum\" é a fase demolida de quem não é demolido: escolha outro nome." };
if (E[G.toLowerCase()]) return { ok: false, motivo: "Fase \"" + G + "\" repetida." };
E[G.toLowerCase()] = 1; D.push(G);
}
if (D.length > 20) return { ok: false, motivo: "No máximo 20 fases." };
return { ok: true, lista: D };
},
opFases: function (C, D) {
var E = A.normalizarLista(C); if (!E.ok) return E;
var F = { op: "fases", lista: E.lista };
if (D && D.renomear && Object.keys(D.renomear).length) {
F.renomear = {};
Object.keys(D.renomear).forEach(function (H) { var I = d(D.renomear[H]).trim(); if (H && I && H !== I) F.renomear[H] = I; });
if (!Object.keys(F.renomear).length) delete F.renomear;
}
if (D && D.demolicao && Object.keys(D.demolicao).length) {
F.demolicao = {};
Object.keys(D.demolicao).forEach(function (H) { var I = D.demolicao[H]; F.demolicao[H] = I == null || d(I).trim() === "" ? null : d(I).trim().slice(0, 24); });
}
if (D && (D.reforma === true || D.reforma === false)) F.reforma = D.reforma;
if (D && Array.isArray(D.pisoManter)) F.pisoManter = D.pisoManter.map(String).filter(function (H) { return H; }).slice(0, 2000);
var G = b("BimEdit", "./bimedit.js");
if (G && G.opP10Valida && !G.opP10Valida(F)) return { ok: false, motivo: "Lista de fases inválida." };
return { ok: true, op: F };
},
classificar: function (C, D, E) {
var F = s(C), G = F.indexOf(D) >= 0 ? D : F[F.length - 1], H = {}, I = {}, J = [], K = [];
Object.keys(j).forEach(function (L) { I[L] = 0; });
y(C, E).forEach(function (L) {
var M = L.el, N = x(M, G, F);
H[L.id] = N; I[N]++;
K.push({ id: L.id, categoria: L.categoria, origem: L.origem, status: N, criada: v(M, F), demolida: w(M, F) });
var O = d(M.faseCriada).trim(), P = d(M.faseDemolida).trim();
if (O && F.indexOf(O) < 0) J.push((r[L.categoria] || "Peça") + " " + L.id + ": a fase criada \"" + O + "\" não existe no projeto — vale \"" + u(F) + "\".");
if (P && P !== h && F.indexOf(P) < 0) J.push((r[L.categoria] || "Peça") + " " + L.id + ": a fase demolida \"" + P + "\" não existe no projeto — vale como não demolida.");
else if (P && P !== h && F.indexOf(P) < F.indexOf(v(M, F))) J.push((r[L.categoria] || "Peça") + " " + L.id + ": demolida em \"" + P + "\", antes de ser criada (\"" + v(M, F) + "\") — vale como não demolida.");
});
return { fase: G, lista: F, porId: H, n: I, itens: K, avisos: J };
},
filtro: function (C) { for (var D = 0; D < l.length; D++) if (l[D].id === C) return l[D]; return l[0]; },
visual: function (C, D) {
if (C === "futuro" || C === "passado") return "o";
var E = A.filtro(D || m);
return E[C] || "c";
},
graficos: function (C, D) {
var E = A.visual(C, D), F = n[C] || n.novo;
if (E === "o") return { visivel: false, status: C };
if (E === "c") return { visivel: true, status: C, meioTom: false, linha: "continua", opacidade: 1 };
return { visivel: true, status: C, meioTom: F.meioTom, linha: F.linha, opacidade: F.opacidade };
},
graficosModelo: function (C, D, E, F) {
var G = A.classificar(C, D, F), H = {};
Object.keys(G.porId).forEach(function (I) { H[I] = A.graficos(G.porId[I], E); });
return { fase: G.fase, filtro: A.filtro(E).id, porId: H, n: G.n };
},
opcoesProps: function (C, D) {
var E = s(C);
return (D === "PHASE_DEMOLISHED" ? [h].concat(E) : E).map(function (F) { return { id: F, rotulo: F }; });
},
opDemolir: function (C, D, E, F) {
var G = s(C), H = G.indexOf(E) >= 0 ? E : G[G.length - 1], I = {}, J = [], K = [];
y(C, F).forEach(function (O) { I[O.id] = O; });
var L = c(D).map(String);
c(C && C.familias).forEach(function (O) {
if (O && O.host && L.indexOf(String(O.host.id)) >= 0 && L.indexOf(String(O.id)) < 0) L.push(String(O.id));
});
L.forEach(function (O) {
var P = I[O];
if (!P) { K.push({ id: O, motivo: "não é peça criada no OrçaPRO" }); return; }
var Q = x(P.el, H, G);
if (Q === "futuro") { K.push({ id: O, motivo: "criada numa fase depois de \"" + H + "\"" }); return; }
if (Q === "demolido" || Q === "temporario" || Q === "passado") { K.push({ id: O, motivo: "já demolida" }); return; }
J.push(O);
});
if (!J.length) return { ok: false, motivo: K.length ? "Nada a demolir: " + K.map(function (O) { return O.id + " (" + O.motivo + ")"; }).join(", ") + "." : "Selecione as peças a demolir.", pulos: K };
var M = J.map(function (O) { return { op: "marcar", id: O, faseDemolida: H }; });
var N = M.length === 1 ? M[0] : { op: "lote", id: (F && typeof F.novoId === "function" ? String(F.novoId()) : "demolir-" + J.join("-").slice(0, 40)), origem: "demolir", ops: M };
return { ok: true, op: N, fase: H, ids: J, pulos: K };
},
paraOrcamento: function (C, D) {
if (!z(C)) return null;
D = D || {};
var E = { categoriaFam: D.categoriaFamFases || D.categoriaFam };
var F = A.classificar(C, D.fase, E), G = F.porId;
var H = function (M) { var N = G[String(M.id)]; return !N || N === "novo" || N === "temporario"; };
var I = {};
Object.keys(C).forEach(function (M) { I[M] = C[M]; });
["caixas", "coberturas", "forros", "volumes", "familias", "platibandas"].forEach(function (M) { if (Array.isArray(C[M])) I[M] = C[M].filter(function (N) { return !N || N.id == null || H(N); }); });
var J = [], K = [], L = [];
y(C, E).forEach(function (M) {
var N = G[M.id], O = { id: M.id, categoria: M.categoria, origem: M.origem, status: N, el: M.el, rotulo: (r[M.categoria] || "Peça") + " " + M.id };
if (N === "demolido" || N === "temporario") J.push(O);
else if (N === "existente") K.push(O);
else if (N === "futuro" || N === "passado") L.push(O);
});
return { fase: F.fase, lista: F.lista, estado: I, demolir: J, existentes: K, fora: L, n: F.n,
mapa: (C.fases && C.fases.demolicao) || {}, avisos: F.avisos };
},
servicoDemolicao: function (C, D) {
var E = C && C.categoria, F = (C && C.el) || {}, G = r[E] || "Peça";
var H = D && Object.prototype.hasOwnProperty.call(D, E) ? D[E] : undefined;
if (H) return { codigo: d(H), medida: q[E] || "un", unidade: null, rotulo: "Demolição — " + G, fonte: "projeto" };
var I = E;
if (E === "forro") {
var J = JSON.stringify(F.tipoForro || F.tipoId || "");
I = /gesso/i.test(J) ? "forro:gesso" : (/pvc|drywall|fibromineral|mineral/i.test(J) ? "forro:leve" : null);
if (!I) return { codigo: null, medida: "area", motivo: "forro de material que o mapa de demolição não cobre (gesso; drywall, PVC, fibromineral): escolha a composição em Gerenciar › Fases" };
}
var K = p[I];
if (!K) return { codigo: null, medida: q[E] || "un", motivo: G + ": sem composição de demolição no mapa (" + o.split(" (")[0] + ") — escolha em Gerenciar › Fases › Demolição — pendente" };
if (K.quando === "concreto" && (E === "pilar" || E === "viga") && F.material && F.material !== "concreto")
return { codigo: null, medida: K.medida, motivo: G + " de " + F.material + ": a composição do mapa é de concreto armado — escolha a de " + F.material + " em Gerenciar › Fases — pendente" };
if (K.quando === "concreto" && E === "laje" && /madeira|aco|aço|metal/i.test(JSON.stringify(F.tipoLaje || "")))
return { codigo: null, medida: K.medida, motivo: "laje que não é de concreto armado: escolha a composição em Gerenciar › Fases — pendente" };
if (K.quando === "alvenaria" && /concreto/i.test(JSON.stringify(F.tipoParede || "")))
return { codigo: null, medida: K.medida, motivo: "parede de concreto: a composição do mapa é de alvenaria — escolha em Gerenciar › Fases — pendente" };
return { codigo: K.codigo, medida: K.medida, unidade: K.unidade, rotulo: "Demolição — " + G, descricao: K.descricao, fonte: "mapa" };
},
quantidadesPorFase: function (C, D, E) {
var F = b("BimParam", "./bimparam.js"), G = A.classificar(C, D, E), H = {};
Object.keys(j).forEach(function (J) { H[J] = { n: 0, ids: [], area: 0, volume: 0, porId: {} }; });
var I = F ? F.resolver(C, E || {}) : null;
G.itens.forEach(function (J) {
var K = H[J.status]; K.n++; K.ids.push(J.id);
var L = I && I.porId[J.id], M = L ? F.valor(L, "HOST_AREA_COMPUTED") : null, N = L ? F.valor(L, "HOST_VOLUME_COMPUTED") : null;
K.porId[J.id] = { categoria: J.categoria, area: e(M) ? g(M) : null, volume: e(N) ? g(N) : null };
if (e(M)) K.area = g(K.area + M);
if (e(N)) K.volume = g(K.volume + N);
});
return { fase: G.fase, porStatus: H, avisos: G.avisos };
},
_aplicar: function (C, D) {
if (!C || C.op !== "fases") return false;
var E = b("BimEdit", "./bimedit.js");
if (E && E.opP10Valida && !E.opP10Valida(C)) return false;
var F = A.normalizarLista(C.lista); if (!F.ok) return false;
var G = D.ext.fases || { lista: i.slice(), demolicao: {} };
if (C.renomear) {
var H = C.renomear;
["caixas", "fams", "cobs", "vols", "forros"].forEach(function (M) {
var N = D[M] || {};
Object.keys(N).forEach(function (O) {
var P = N[O]; if (!P) return;
if (P.faseCriada && Object.prototype.hasOwnProperty.call(H, P.faseCriada)) P.faseCriada = d(H[P.faseCriada]).trim();
if (P.faseDemolida && Object.prototype.hasOwnProperty.call(H, P.faseDemolida)) P.faseDemolida = d(H[P.faseDemolida]).trim();
});
});
}
var I = f(G.demolicao || {});
if (C.demolicao) Object.keys(C.demolicao).forEach(function (M) { if (C.demolicao[M] == null) delete I[M]; else I[M] = d(C.demolicao[M]); });
var J = { lista: F.lista, demolicao: I };
var K = C.reforma === true || C.reforma === false ? C.reforma : G.reforma, L = Array.isArray(C.pisoManter) ? C.pisoManter.slice() : G.pisoManter;
if (K === true) J.reforma = true;
if (Array.isArray(L) && L.length) J.pisoManter = L;
D.ext.fases = J;
return true;
}
};
var B = b("BimEdit", "./bimedit.js");
if (B && B.estender) B.estender({
nome: "P10-fases",
aplicar: function (C, D) { return A._aplicar(C, D); },
fim: function (C, D) { if (C && C.ext && C.ext.fases) D.fases = f(C.ext.fases); },
valida: function (C) { if (!C || C.op !== "fases") return undefined; var D = b("BimEdit", "./bimedit.js"); return D && D.opP10Valida ? D.opP10Valida(C) : true; }
});
a.BimFases = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
