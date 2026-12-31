/*RA:e19d6584363056bbfef8cb7b50323808:6f6a3e45d61ab816ae2fab8f9c921afb*/
(function (a) {
"use strict";
function b(L) { return Array.isArray(L) ? L : []; }
function c(L, M) { return !!L && typeof L === "object" && Object.prototype.hasOwnProperty.call(L, M); }
function d(L) { var M = Number(L); return isFinite(M) ? M : 0; }
function e(L) { return L === undefined ? undefined : JSON.parse(JSON.stringify(L)); }
function f(L) { return (L && typeof L === "object") ? Object.keys(L) : []; }
function g() { return a.Cronograma; }
function h(L, M) { if (!L[M] || typeof L[M] !== "object" || Array.isArray(L[M])) L[M] = {}; return L[M]; }
function i(L, M) {
L = String(L == null ? "" : L).replace(/\s+/g, " ").trim();
return L.length > M ? L.slice(0, M - 1) + "…" : L;
}
function j(L, M) {
if (L && c(n, L)) return n[L];
if (M) return i(M, 40);
return "Outros";
}
function k(L) { return !!(L && L !== "outros" && c(n, L)); }
var l = { lag: 120, preds: 20, motivo: 200 };
var m = ["preliminares", "demolicao", "terraplenagem", "fundacao", "estrutura", "alvenaria",
"cobertura", "impermeabilizacao", "instalacoes", "revestimento", "esquadrias", "loucas", "pintura", "limpeza"];
var n = {
preliminares: "Preliminares/Canteiro", demolicao: "Demolição/Remoção",
terraplenagem: "Movimento de terra", fundacao: "Fundação", estrutura: "Estrutura/Concreto",
alvenaria: "Alvenaria", cobertura: "Cobertura", impermeabilizacao: "Impermeabilização",
instalacoes: "Instalações", revestimento: "Revestimentos", esquadrias: "Esquadrias",
loucas: "Louças/Metais", pintura: "Pintura", limpeza: "Limpeza final"
};
var o = "a espera técnica (cura/secagem) não sai do orçamento: informe os dias no \"Depende de\" (ex.: 5+14), pelo projeto";
var p = [
{ de: "preliminares", para: "demolicao", tipo: "II", lagPct: 0.30, conf: 0.85,
porque: "demolir exige a área isolada e o tapume de pé — proteção de passeio e de vizinho é condição de licença; o resto do canteiro se monta com a demolição andando" },
{ de: "preliminares", para: "terraplenagem", tipo: "II", lagPct: 0.30, conf: 0.85,
porque: "a máquina de terra só entra com acesso, tapume e ligação provisória de água e energia prontos; barracão e almoxarifado continuam sendo montados ao lado" },
{ de: "preliminares", para: "fundacao", tipo: "II", lagPct: 0.50, conf: 0.90,
porque: "locação e gabarito são serviço preliminar e têm de estar prontos para a primeira escavação; barracão e almoxarifado seguem sendo montados — as duas frentes andam JUNTAS, não em fila" },
{ de: "demolicao", para: "terraplenagem", tipo: "TI", lag: 0, conf: 0.90,
porque: "não se corta nem se aterra com estrutura velha em pé: o entulho sai antes, senão vira aterro com material impróprio" },
{ de: "demolicao", para: "fundacao", tipo: "TI", lag: 0, conf: 0.85,
porque: "fundação nova no lugar da antiga: sapata velha, piso e entulho saem antes da escavação" },
{ de: "terraplenagem", para: "fundacao", tipo: "TI", lag: 0, conf: 0.95,
porque: "a cota de projeto tem de estar atingida e o solo compactado antes de escavar sapata ou cravar estaca — fundação assentada em aterro solto recalca" },
{ de: "fundacao", para: "estrutura", tipo: "TI", lag: 0, conf: 0.95, espera: o,
porque: "o pilar arranca da fundação: bloco, sapata e baldrame concretados e curados antes de subir a estrutura" },
{ de: "fundacao", para: "impermeabilizacao", tipo: "TI", lag: 0, conf: 0.70, ambigua: true,
porque: "a impermeabilização começa no baldrame, contra a umidade que sobe do solo, e a alvenaria assenta em cima dela" },
{ de: "estrutura", para: "alvenaria", tipo: "TI", lag: 0, conf: 0.90, espera: o,
porque: "a alvenaria de vedação sobe sobre a laje desformada e com o escoramento liberado — parede apoiada em laje ainda cimbrada trinca quando o escoramento sai" },
{ de: "estrutura", para: "cobertura", tipo: "TI", lag: 0, conf: 0.90,
porque: "o madeiramento se apoia na estrutura: a última laje e os últimos pilares concretados antes de armar o telhado" },
{ de: "estrutura", para: "impermeabilizacao", tipo: "TI", lag: 0, conf: 0.70, ambigua: true,
porque: "manta e membrana de laje vão sobre concreto curado e regularizado — impermeabilizar concreto verde descola" },
{ de: "alvenaria", para: "cobertura", tipo: "TI", lag: 0, conf: 0.75,
porque: "em obra térrea o telhado se apoia na cinta de amarração e nos oitões — a alvenaria fecha antes do madeiramento" },
{ de: "alvenaria", para: "instalacoes", tipo: "II", lagPct: 0.30, conf: 0.90,
porque: "a instalação embutida entra DENTRO da alvenaria: eletroduto, caixa e tubulação sobem junto com a parede — rasgar parede pronta depois é retrabalho" },
{ de: "alvenaria", para: "revestimento", tipo: "TI", lag: 0, conf: 0.95, espera: o,
porque: "chapisco e emboço só sobre alvenaria assentada e curada; revestir parede recém-levantada fissura na retração da argamassa de assentamento" },
{ de: "cobertura", para: "revestimento", tipo: "TI", lag: 0, conf: 0.85,
porque: "revestimento interno só com a obra coberta: reboco e gesso molhados pela chuva descolam — é por isso que se cobre antes de revestir" },
{ de: "instalacoes", para: "revestimento", tipo: "TI", lag: 0, conf: 0.95,
porque: "revestimento só depois das instalações embutidas e testadas — quebrar parede revestida para achar vazamento é o retrabalho mais caro da obra" },
{ de: "impermeabilizacao", para: "revestimento", tipo: "TI", lag: 0, conf: 0.90, espera: o,
porque: "contrapiso e piso de área molhada vão por cima da impermeabilização, depois do teste de lâmina d'água — furar a manta depois obriga a refazer tudo" },
{ de: "revestimento", para: "esquadrias", tipo: "TI", lag: 0, conf: 0.85,
porque: "a esquadria se assenta com o vão requadrado e o piso na cota final — porta colocada antes do contrapiso fica raspando ou sobrando" },
{ de: "revestimento", para: "pintura", tipo: "TI", lag: 0, conf: 0.95, espera: o,
porque: "pintura sobre reboco e massa curados e secos: tinta sobre reboco úmido descasca, mancha e sai em placas" },
{ de: "revestimento", para: "loucas", tipo: "TI", lag: 0, conf: 0.90,
porque: "bacia, cuba e metais se fixam em piso e parede já revestidos — assentar antes obriga a remover a louça para azulejar" },
{ de: "instalacoes", para: "loucas", tipo: "TI", lag: 0, conf: 0.90,
porque: "louça e metal se ligam a pontos de água e esgoto já prontos e testados" }
];
var q = "nada começa antes da mobilização do canteiro; mas o canteiro se completa com a obra andando — preliminares é frente paralela, não fila";
var r = "limpeza final é a última frente da obra — serviço feito depois dela suja de novo o que já foi entregue limpo";
function s() {
var L = [], M = {};
p.forEach(function (N) {
var O = e(N);
O.lag = c(N, "lag") ? N.lag : null;
O.lagPct = c(N, "lagPct") ? N.lagPct : null;
O.espera = N.espera || null;
O.ambigua = !!N.ambigua;
O.heuristica = true;
M[N.de + ">" + N.para] = 1;
L.push(O);
});
m.forEach(function (N) {
if (N === "preliminares" || N === "limpeza") return;
if (!M["preliminares>" + N]) L.push({ de: "preliminares", para: N, tipo: "II", lag: null, lagPct: 0.50,
conf: 0.80, espera: null, ambigua: false, heuristica: true, porque: q });
});
m.forEach(function (N) {
if (N === "limpeza") return;
if (!M[N + ">limpeza"]) L.push({ de: N, para: "limpeza", tipo: "TI", lag: 0, lagPct: null,
conf: 0.90, espera: null, ambigua: false, heuristica: true, porque: r });
});
return L;
}
var t = null;
function u() {
if (t) return t;
var L = s(), M = {}, N = {}, O;
m.forEach(function (T) { N[T] = []; });
L.forEach(function (T) { M[T.de + ">" + T.para] = T; N[T.de].push(T.para); });
var P = [], Q = {};
m.forEach(function (T) {
var U = {}, V = {}, W = [T];
U[T] = 0;
while (W.length) {
var X = W.shift();
N[X].forEach(function (Y) {
if (c(U, Y)) return;
U[Y] = U[X] + 1; V[Y] = X; W.push(Y);
});
}
m.forEach(function (Y) {
var Z = { de: T, para: Y, depende: false, direto: false, via: [], tipo: null, lag: null, lagPct: null,
conf: null, porque: "", espera: null, ambigua: false, heuristica: true };
if (Y !== T && c(U, Y)) {
Z.depende = true;
var _ = M[T + ">" + Y];
if (_) {
Z.direto = true; Z.tipo = _.tipo; Z.lag = _.lag; Z.lagPct = _.lagPct;
Z.conf = _.conf; Z.porque = _.porque; Z.espera = _.espera; Z.ambigua = _.ambigua;
} else {
var $ = [], aa = Y, ba = [], ca = true;
while (aa !== T) { $.unshift(aa); var da = V[aa]; var ea = M[da + ">" + aa];
ba.push(ea.conf); if (ea.lag !== 0) ca = false; aa = da; }
Z.via = $.slice(0, $.length - 1);
Z.tipo = "TI"; Z.lag = ca ? 0 : null; Z.lagPct = null;
var fa = ba.reduce(function (ha, ia) { return Math.min(ha, ia); }, 1);
Z.conf = Math.round(fa * 0.85 * 100) / 100;
Z.ambigua = Z.via.some(function (ha) { return ha === "impermeabilizacao"; });
var ga = M[V[Y] + ">" + Y];
Z.porque = i("na ordem da obra " + n[T] + " vem antes de " + n[Y] +
(Z.via.length ? " (por " + Z.via.map(function (ha) { return n[ha]; }).join(", ") + ")" : "") +
": " + ga.porque, 190);
}
}
P.push(Z); Q[T + ">" + Y] = Z;
});
});
var R = [];
for (O = 0; O < m.length; O++) {
for (var S = O + 1; S < m.length; S++) {
if (!Q[m[O] + ">" + m[S]].depende && !Q[m[S] + ">" + m[O]].depende)
R.push([m[O], m[S]]);
}
}
t = { versao: 1, heuristica: true, cats: m.slice(), nomes: e(n), ordem: m.slice(),
elos: L, pares: P, porPar: Q, paralelas: R,
fonte: "conhecimento de sequência de obra, escrito à mão. Não é norma, não é medição e não é estatística: cada linha traz o motivo construtivo, e o campo conf é peso editorial." };
return t;
}
function v(L, M) { var N = u().porPar[L + ">" + M]; return !!(N && N.depende); }
function w(L, M) { return u().porPar[L + ">" + M] || null; }
function x(L, M, N) {
var O = g();
if (!O || !O.estimarItem || !N || N === "outros") return null;
var P = 0, Q = 0, R = {}, S = {};
b(L).forEach(function (W) {
if (!W || W.qtdPendente) return;
var X = d(W.quantidade);
if (!(X > 0)) return;
var Y;
try { Y = O.estimarItem(W, M || {}); } catch ($) { return; }
var Z = isFinite(Y.equipeDias) ? Y.equipeDias : 0, _ = X * d(W.custoUnitario);
P += Z; Q += _;
R[Y.categoria] = (R[Y.categoria] || 0) + Z;
S[Y.categoria] = (S[Y.categoria] || 0) + _;
});
if (!(P > 0) && !(Q > 0)) return null;
var T = P > 0 ? (R[N] || 0) / P : null;
var U = Q > 0 ? (S[N] || 0) / Q : null;
var V = (T == null) ? U : ((U == null) ? T : Math.min(T, U));
if (V == null) return null;
return { valor: Math.round(Math.max(0, Math.min(1, V)) * 1000) / 1000,
tempo: T == null ? null : Math.round(T * 1000) / 1000,
custo: U == null ? null : Math.round(U * 1000) / 1000 };
}
function y(L, M, N, O) {
if (!L || !L.length) return "0";
return L.map(function (P) {
var Q = M && M[P] != null ? String(M[P]) : "?";
var R = N && c(N, P) ? d(N[P]) : null;
var S = O && c(O, P) && String(O[P]).toUpperCase() === "II";
return Q + (S ? "II" : "") + (R == null ? "" : (R < 0 ? "-" + (-R) : "+" + R));
}).join(",");
}
function z(L, M, N) {
var O = b(L).slice().sort();
return JSON.stringify({ p: O, l: A(M), t: A(N) });
}
function A(L) { var M = {}; f(L).sort().forEach(function (N) { M[N] = L[N]; }); return M; }
function B(L, M) {
var N = e(L) || {};
if (!N.cronograma || typeof N.cronograma !== "object" || Array.isArray(N.cronograma)) N.cronograma = {};
b(M).forEach(function (O) {
var P = O.nivel === "folha" ? h(N.cronograma, "sub") : N.cronograma;
var Q = h(P, "predecessoras"), R = h(P, "lags"), S = h(P, "tipos");
Q[O.alvoId] = b(O.preds).slice();
if (f(O.lags).length) R[O.alvoId] = e(O.lags); else delete R[O.alvoId];
if (O.nivel === "folha") { if (f(O.tipos).length) S[O.alvoId] = e(O.tipos); else delete S[O.alvoId]; }
});
return N;
}
function C(L) {
var M = g();
if (!M || !M.estimar) return null;
try {
var N = M.estimar(L, null, { eap: true });
var O = !!N.temCiclo, P = [];
b(N.exec && N.exec.avisos).forEach(function (Q) {
if (Q && Q.tipo === "ciclo") { O = true; P = P.concat(b(Q.folhas)); }
});
return { dias: d(N.totalDias), fim: N.dataFim ? new Date(N.dataFim.getTime()) : null,
ciclo: O, cicloFolhas: P };
} catch (Q) { return null; }
}
function D(L) {
var M = {}, N = {}, O = {}, P = [], Q = [], R = {}, S = [];
L.forEach(function (U, V) { M[U.alvoId] = V; N[U.alvoId] = 0; O[U.alvoId] = []; });
L.forEach(function (U) {
b(U.preds).forEach(function (V) {
if (c(M, V) && V !== U.alvoId) { N[U.alvoId]++; O[V].push(U.alvoId); }
});
});
L.forEach(function (U) { if (N[U.alvoId] === 0) P.push(U.alvoId); });
while (P.length) {
P.sort(function (U, V) { return M[U] - M[V]; });
var T = P.shift();
if (R[T]) continue;
R[T] = 1; Q.push(L[M[T]]);
O[T].forEach(function (U) { if (--N[U] === 0) P.push(U); });
}
L.forEach(function (U) { if (!R[U.alvoId]) { S.push(U); Q.push(U); } });
return { lista: Q, faltaram: S };
}
function E(L, M) {
return b(L && L.atividades).filter(function (N) {
return (N.tipo === "subetapa" || N.tipo === "soltos") && N.etapaId === M;
});
}
function F(L, M, N, O) {
var P = {}, Q = [];
M.forEach(function (V) {
if (V.trava) { O.push({ nivel: L, id: V.id, num: V.num, nome: V.nome, porque: V.trava }); if (V.cat && V.cat !== "outros" && !V.marco) P[V.cat] = true; return; }
if (V.marco) { O.push({ nivel: L, id: V.id, num: V.num, nome: V.nome,
porque: "é marco (duração zero) — a posição dele é decisão de contrato, não sequência construtiva" }); return; }
if (!V.cat || V.cat === "outros") { O.push({ nivel: L, id: V.id, num: V.num, nome: V.nome,
porque: "sem categoria reconhecida (\"outros\") — a matriz não fala deste serviço e nada foi proposto; o \"Depende de\" dele continua o de hoje" }); return; }
P[V.cat] = true;
});
var R = M.filter(function (V) { return !V.marco && V.cat && V.cat !== "outros"; });
var S = {};
R.forEach(function (V) { if (!V.trava) S[V.id] = true; });
var T = {}, U = {};
R.forEach(function (V) { if (!c(T, V.cat)) T[V.cat] = V; U[V.cat] = V; });
R.forEach(function (V, W) {
if (!S[V.id]) return;
var X = V.cat, Y = [];
f(P).forEach(function (na) { if (na !== X && v(na, X)) Y.push(na); });
var Z = Y.filter(function (na) {
var oa = w(na, X);
return !Y.some(function (pa) {
if (pa === na) return false;
var qa = w(na, pa), ra = w(pa, X);
if (!qa || !qa.depende || !ra || !ra.depende) return false;
if (!(ra.tipo === "II" || ra.lag === 0)) return false;
if (qa.tipo === "TI" && qa.lag === 0) return true;
return qa.tipo === "II" && oa && oa.tipo === "II" &&
d(qa.lagPct) >= d(oa.lagPct);
});
});
var _ = [], $ = {}, aa = {}, ba = [], ca = [], da = [], ea = [];
Z.forEach(function (na) {
var oa = w(na, X), pa = oa.tipo === "II" && oa.lagPct != null;
var qa = pa ? T[na] : U[na];
if (!qa) return;
var ra = { de: na, para: X, tipo: oa.tipo, conf: oa.conf, porque: oa.porque, espera: oa.espera,
direto: oa.direto, via: oa.via.slice(), ambigua: oa.ambigua, predId: qa.id, predNum: qa.num, predNome: qa.nome };
if (qa.ordem >= V.ordem) {
ra.foraDeOrdem = true;
ea.push({ predNum: qa.num, alvoNum: V.num,
porque: V.num + " (" + j(X, V.nome) + ") vem depois de " + qa.num + " (" + j(na, qa.nome) + ") na obra, mas está ANTES dele na planilha — o elo vale, e o Gantt vai desenhar fora da ordem da lista. Reordenar a planilha é com você." });
}
if (_.indexOf(qa.id) < 0) _.push(qa.id);
if (pa) {
var sa = Math.round(d(oa.lagPct) * d(qa.dur));
if (sa < 0) sa = 0;
if (sa > d(qa.dur)) sa = Math.max(0, Math.round(d(qa.dur)));
if (L === "folha") {
aa[qa.id] = "II"; $[qa.id] = Math.min(l.lag, sa);
ra.aplicado = { tipo: "II", lag: $[qa.id] };
} else {
var ta = -Math.round((1 - d(oa.lagPct)) * d(qa.dur));
if (ta < -l.lag) { ta = -l.lag; da.push(qa.id); }
$[qa.id] = ta;
ra.aplicado = { tipo: "TI", lag: ta };
ra.conf = Math.round(ra.conf * 0.9 * 100) / 100;
ca.push({ predId: qa.id, predNum: qa.num, lag: ta,
porque: "o cronograma por ETAPA só tem elo término-início: a sobreposição virou avanço de " + (-ta) + " dia(s) útil(eis). Mesma data hoje; se a duração de " + qa.num + " mudar, reveja." });
}
} else if (oa.lag === 0) {
$[qa.id] = 0;
ra.aplicado = { tipo: "TI", lag: 0 };
} else {
ra.aplicado = { tipo: "TI", lag: null };
}
ba.push(ra);
});
var fa = null;
for (var ga = W - 1; ga >= 0; ga--) if (R[ga].cat === X) { fa = R[ga]; break; }
var ha = null;
if (fa && _.indexOf(fa.id) < 0) {
_.push(fa.id);
ha = { predId: fa.id, predNum: fa.num, predNome: fa.nome,
porque: "mesma categoria (" + j(X, V.nome) + "): a matriz não separa dois pavimentos de duas frentes — ficou na ordem da planilha, com a sobreposição de hoje. Se forem frentes diferentes, solte." };
}
if (_.length > l.preds) { _ = _.slice(0, l.preds); }
var ia = z(_, $, L === "folha" ? aa : {});
var ja = z(V.predsHoje, V.lagsHoje, V.tiposHoje);
if (ia === ja) return;
var ka = V.pureza;
var la = ba.length ? ba.reduce(function (na, oa) { return Math.min(na, oa.conf); }, 1) : 0.80;
if (!ba.length && !ha) la = 0.80;
var ma = {
nivel: L, alvoId: V.id, alvoNum: V.num, alvoNome: V.nome, cat: X, catNome: j(X, V.nome),
etapaId: V.etapaId || null,
preds: _, predsNum: _.map(function (na) { return N[na] != null ? N[na] : "?"; }),
lags: A($), tipos: L === "folha" ? A(aa) : {},
token: y(_, N, $, L === "folha" ? aa : null),
tokenHoje: y(V.predsHoje, N, V.lagsHoje, V.tiposHoje),
elos: ba, mesmaCategoria: ha, convertidos: ca, foraDeOrdem: ea,
semSobreposicao: f($).some(function (na) { return d($[na]) === 0; }),
espera: ba.filter(function (na) { return !!na.espera; }).map(function (na) { return { de: na.de, predNum: na.predNum, porque: na.espera }; }),
heuristica: true,
conf: Math.round(la * 100) / 100,
pureza: ka ? ka.valor : null, purezaMedida: !!ka, purezaDetalhe: ka || null,
confianca: ka ? Math.round(la * ka.valor * 100) / 100 : Math.round(la * 100) / 100,
sobrescreve: V.predsExplicito ? { explicito: true, atual: b(V.predsHoje).slice(),
porque: "o \"Depende de\" desta linha foi escrito por gente — a sugestão não passa por cima sem alguém marcar" } : null,
liberadoNoDia0: !_.length
};
if (da.length) ma.aviso = "avanço limitado a " + l.lag + " dias (teto do \"Depende de\") — a sobreposição proposta ficou menor que a da matriz";
ma.motivo = G(ma);
ma.op = { op: "definir_dependencia", alvoId: ma.alvoId, preds: ma.preds.slice(),
lags: e(ma.lags), tipos: e(ma.tipos), motivo: ma.motivo };
Q.push(ma);
});
return Q;
}
function G(L) {
var M;
if (L.elos.length) {
M = L.elos[0].porque;
if (L.elos.length > 1) M += " (+" + (L.elos.length - 1) + " razão construtiva)";
} else if (L.mesmaCategoria) {
M = L.mesmaCategoria.porque;
} else {
M = "nenhuma categoria do orçamento precisa vir antes de " + j(L.cat, L.alvoNome) + " — esta frente pode começar junto com as outras, em vez de esperar a fila";
}
return i("Sequência de obra (heurística, confira): " + M, l.motivo);
}
function H(L, M, N) {
var O = g();
return (O && typeof O.travaGravador === "function") ? O.travaGravador(L && L.cronograma, M, N, L) : null;
}
function I(L, M) {
var N = !!(M && M.exec && M.exec.rede === true && b(M.atividades).length);
var O = {}, P = [], Q = {};
var R = (M && M.params) || (g() && g()._params ? g()._params(L) : {});
b(M && M.etapas).forEach(function (S, T) {
var U = b(b(L.etapas)[T] && b(L.etapas)[T].itens);
O[S.id] = String(T + 1);
P.push({ id: S.id, num: String(T + 1), nome: String(S.nome || ""), cat: S.categoria,
dur: d(S.duracao), marco: !!S.marco, ordem: T, inicio: d(S.inicio), fim: d(S.fim),
predsHoje: b(S.preds).slice(), lagsHoje: e(S.predLag) || {}, tiposHoje: {},
predsExplicito: !!S.predsExplicito, pureza: x(U, R, S.categoria), etapaId: S.id,
trava: H(L, S.id, "etapa") });
});
if (N) {
b(M.atividades).forEach(function (S) { if (S.numero != null) O[S.id] = String(S.numero); });
b(M.etapas).forEach(function (S, T) {
var U = E(M, S.id);
if (!U.length) return;
Q[S.id] = U.map(function (V, W) {
var X = b(M.atividades).filter(function (Y) { return Y.tipo === "servico" && Y.paiId === V.id; })
.map(function (Y) { return b(b(L.etapas)[Y.etapaIdx] && b(L.etapas)[Y.etapaIdx].itens)[Y.itemIdx]; })
.filter(function (Y) { return !!Y; });
return { id: V.id, num: String(V.numero), nome: String(V.nome || ""), cat: V.categoria,
dur: d(V.duracaoRede != null ? V.duracaoRede : V.duracao), marco: !!V.marco, ordem: W,
inicio: d(V.inicio), fim: d(V.fim), etapaId: S.id,
predsHoje: b(V.preds).slice(), lagsHoje: e(V.predLag) || {}, tiposHoje: e(V.predTipo) || {},
predsExplicito: !!V.predsExplicito, pureza: x(X, R, V.categoria), trava: H(L, V.id, "folha") };
});
});
}
return { nivelFolha: N, numPorId: O, etapas: P, porEtapa: Q };
}
function J(L, M) {
if (M && b(M.etapas).length) return M;
var N = g();
if (!N || !N.estimar) return null;
try { return N.estimar(e(L), null, { eap: true }); } catch (O) { return null; }
}
var K = {
VERSAO: 1,
CATS: m.slice(),
NOME: n,
TETOS: l,
ELOS_ESCRITOS: p,
matriz: function () { return e(u()); },
elo: function (L, M) { var N = w(L, M); return N ? e(N) : null; },
depende: function (L, M) { return v(L, M); },
sugerir: function (L, M, N) {
N = N || {};
var O = { ok: false, heuristica: true, nivelFolha: false, ligacoes: [], ops: [],
paralelismos: [], pendentes: [], avisos: [],
economia: { medido: false, porque: "não medido" } };
if (!L || !b(L.etapas).length) { O.erro = "orçamento sem etapas"; return O; }
var P = J(L, M);
if (!P) { O.erro = "o motor do cronograma (Cronograma.estimar) não está disponível — sem ele não dá para saber a duração de nada, e este módulo não inventa duração"; return O; }
var Q = I(L, P);
O.nivelFolha = Q.nivelFolha;
var R = F("etapa", Q.etapas, Q.numPorId, O.pendentes);
if (Q.nivelFolha) f(Q.porEtapa).forEach(function (ba) {
R = R.concat(F("folha", Q.porEtapa[ba], Q.numPorId, O.pendentes));
});
var S = D(R);
R = S.lista;
if (S.faltaram.length) {
O.avisos.push("⚠ " + S.faltaram.length + " ligação(ões) não couberam na ordem topológica (a rede proposta teria laço) — foram para o fim da lista, na ordem da planilha. Isto é defeito deste módulo: avise.");
}
var T = {};
R.forEach(function (ba, ca) { T[ba.alvoId] = ca; });
R.forEach(function (ba) {
var ca = [], da = {}, ea = b(ba.preds).slice();
while (ea.length) {
var fa = ea.shift();
if (da[fa] || !c(T, fa)) continue;
da[fa] = 1; ca.push(T[fa]);
ea = ea.concat(b(R[T[fa]].preds));
}
ba.dependeDe = ca.sort(function (ga, ha) { return ga - ha; });
ba.ordemAplicacao = T[ba.alvoId];
});
O.ligacoes = R;
O.ops = R.map(function (ba) { return e(ba.op); });
O.ok = true;
if (!R.length) {
O.avisos.push("nada a mudar: a rede de hoje já é a que a matriz propõe (ou o orçamento só tem serviço sem categoria reconhecida)");
}
var U = 0;
R.forEach(function (ba) { U += b(ba.foraDeOrdem).length; });
if (U) O.avisos.push(U + " elo(s) ligam uma linha a outra que vem DEPOIS dela na planilha (a ordem da lista não é a ordem da obra) — o elo vale, mas o Gantt desenha fora da ordem da lista; reordenar a planilha é com você");
if (N.medir === false) { O.economia.porque = "medição desligada no pedido (opts.medir === false)"; return O; }
var V = C(L);
if (!V) { O.economia.porque = "o motor não devolveu prazo para o orçamento como está"; return O; }
var W = R.length ? C(B(L, R)) : V;
if (!W) { O.economia.porque = "o motor não devolveu prazo com as ligações aplicadas"; return O; }
O.economia = { medido: true, diasAntes: V.dias, diasDepois: W.dias,
dias: V.dias - W.dias, fimAntes: V.fim, fimDepois: W.fim,
soValeComTodas: true,
escopo: "as " + R.length + " ligação(ões) aplicadas JUNTAS, na ordem em que saem em `ops`",
ciclo: !!W.ciclo,
sentido: V.dias === W.dias ? "igual" : (V.dias > W.dias ? "encurta" : "alonga"),
porque: V.dias > W.dias ? "as frentes que a matriz libera passam a andar juntas"
: (V.dias < W.dias ? "a fila de hoje sobrepõe 15% de tudo; a matriz proíbe a sobreposição onde a obra não permite, e o prazo honesto é maior" : "a rede mudou, o caminho crítico não") };
if (W.ciclo) {
O.economia = { medido: false, ciclo: true,
porque: "com todas as ligações aplicadas o motor acusou laço de dependência e desenhou ignorando um elo — o prazo daí não é de ninguém, e não vai sair como economia. Isto é defeito deste módulo: avise." };
O.avisos.push("⚠ a rede proposta fechou laço no motor — nenhuma economia foi publicada.");
}
var X = {};
Q.etapas.forEach(function (ba) { X[ba.id] = ba; });
f(Q.porEtapa).forEach(function (ba) { Q.porEtapa[ba].forEach(function (ca) { X[ca.id] = ca; }); });
var Y = d(N.maxMedicoes) > 0 ? d(N.maxMedicoes) : 60, Z = 0, _ = 0, $ = 0, aa = 0;
R.forEach(function (ba) {
var ca = null, da = "";
if (Z < Y) { Z++; ca = C(B(L, [ba])); }
else { _++; da = "acima do teto de " + Y + " medições individuais nesta chamada"; }
if (ca && ca.ciclo) {
$++;
ba.sozinha = { medido: false, fechaLaco: true, dias: null,
porqueNaoMedido: "sozinha esta ligação fecha um laço de dependência — o número só existe com as " +
ba.dependeDe.length + " companheira(s) que vêm antes dela em `ops`. O produto RECUSA a op sozinha (\"cria dependência circular\"), e um prazo medido numa rede com elo ignorado não é de ninguém." };
} else if (ca) {
ba.sozinha = { medido: true, fechaLaco: false, dias: V.dias - ca.dias, diasDepois: ca.dias };
} else {
ba.sozinha = { medido: false, fechaLaco: null, dias: null,
porqueNaoMedido: da || "o motor não devolveu prazo com esta ligação aplicada sozinha" };
}
});
if ($) {
O.avisos.push($ + " de " + R.length + " ligação(ões) fecham laço quando aplicadas SOZINHAS — elas não trazem número de dias e a tela tem de exigir as companheiras de `dependeDe` junto. Aplicadas TODAS, na ordem de `ops`, nenhuma fecha laço.");
}
O.resumoLaco = { sozinhasComLaco: $, de: R.length, comTodasNaOrdem: !!(O.economia && O.economia.ciclo) };
R.forEach(function (ba) {
var ca = X[ba.alvoId];
if (!ca) return;
var da = b(ca.predsHoje).filter(function (ga) { return ba.preds.indexOf(ga) < 0; });
var ea = ba.elos.filter(function (ga) { return ga.aplicado && ga.aplicado.lag != null && ga.aplicado.lag < 0; });
if (!da.length && !ea.length) return;
var fa = ba.sozinha || { medido: false, dias: null, porqueNaoMedido: "não medida" };
da.forEach(function (ga) {
var ha = X[ga];
var ia = ha ? ha.cat : null;
var ja = (k(ia) && k(ca.cat)) ? w(ia, ca.cat) : null;
var ka = !k(ia) || !k(ca.cat);
if (ka) aa++;
O.paralelismos.push({ tipo: ka ? "fora-da-matriz" : "independente", nivel: ba.nivel,
aId: ga, aNum: Q.numPorId[ga] || "?", aNome: ha ? ha.nome : "", catA: ia,
bId: ba.alvoId, bNum: ba.alvoNum, bNome: ba.alvoNome, catB: ca.cat,
heuristica: !ka, foraDaMatriz: ka,
porque: ka
? "a matriz não fala de " + j(ia, ha && ha.nome) + " — ela NÃO diz que " +
j(ia, ha && ha.nome) + " e " + j(ca.cat, ca.nome) +
" podem andar juntas, só que não sabe. Decidir a sequência de um serviço que a tabela não conhece é o que este módulo promete não fazer: confira você."
: ((ia !== ca.cat && !(ja && ja.depende))
? j(ia, ha && ha.nome) + " e " + j(ca.cat, ca.nome) + " não têm precedência entre si na matriz — hoje estão em fila só por causa da ordem da planilha"
: "hoje " + ba.alvoNum + " espera " + (Q.numPorId[ga] || "?") + " só pela ordem da planilha; a matriz não exige essa espera"),
dias: ka ? null : fa.dias, medido: ka ? false : !!fa.medido,
fechaLacoSozinha: fa.fechaLaco === true,
porqueNaoMedido: ka
? "a matriz não conhece esta categoria — nenhum dia é prometido aqui"
: (fa.medido ? null : fa.porqueNaoMedido) });
});
ea.forEach(function (ga) {
O.paralelismos.push({ tipo: "sobreposicao", nivel: ba.nivel,
aId: ga.predId, aNum: ga.predNum, aNome: ga.predNome, catA: ga.de,
bId: ba.alvoId, bNum: ba.alvoNum, bNome: ba.alvoNome, catB: ca.cat,
heuristica: true, foraDaMatriz: false,
porque: ga.porque, lag: ga.aplicado.lag,
dias: fa.dias, medido: !!fa.medido, fechaLacoSozinha: fa.fechaLaco === true,
porqueNaoMedido: fa.medido ? null : fa.porqueNaoMedido });
});
});
if (_) O.avisos.push(_ + " ligação(ões) ficaram sem medição individual (teto de " + Y + " por chamada) — a economia TOTAL continua medida");
if (aa) O.avisos.push(aa + " espera(s) foram soltas contra um nó que a matriz NÃO conhece (\"outros\") — elas saem sem número de dias e precisam de conferência humana; a matriz não decidiu a sequência desse nó.");
O.paralelismos.sort(function (ba, ca) { return (ca.dias == null ? -1 : ca.dias) - (ba.dias == null ? -1 : ba.dias); });
return O;
},
conferir: function (L, M, N) {
N = N || {};
var O = { ok: false, heuristica: true, achados: [],
resumo: { grave: 0, alta: 0, media: 0, total: 0 }, naoAvaliados: [], nos: 0, pares: 0 };
if (!L || !b(L.etapas).length) { O.erro = "orçamento sem etapas"; return O; }
var P = J(L, M);
if (!P) { O.erro = "o motor do cronograma (Cronograma.estimar) não está disponível — sem as datas dele não há o que conferir"; return O; }
var Q = I(L, P), R = [];
R.push({ nivel: "etapa", nos: Q.etapas });
f(Q.porEtapa).forEach(function (X) { R.push({ nivel: "folha", nos: Q.porEtapa[X] }); });
function S(X) {
return "Sequência de obra (heurística, confira" +
(X && X.direto === false
? "; precedência HERDADA" + (b(X.via).length ? " por " + X.via.map(function (Y) { return n[Y]; }).join(", ") : "") + ", confiança " + X.conf
: "") + "): ";
}
function T(X, Y) {
if (Y !== "grave") return Y;
return (X && X.direto === true && d(X.conf) >= 0.9) ? "grave" : "alta";
}
function U(X) {
O.achados.push(X);
O.resumo[X.gravidade] = (O.resumo[X.gravidade] || 0) + 1;
O.resumo.total++;
}
R.forEach(function (X) {
var Y = {};
X.nos.forEach(function (Z) { Y[Z.id] = Z; });
X.nos.forEach(function (Z) {
O.nos++;
if (!Z.cat || Z.cat === "outros") {
O.naoAvaliados.push({ nivel: X.nivel, id: Z.id, num: Z.num, nome: Z.nome,
porque: "sem categoria reconhecida (\"outros\") — a matriz não fala deste serviço" });
}
});
X.nos.forEach(function (Z) {
if (!Z.cat || Z.cat === "outros" || Z.marco) return;
b(Z.predsHoje).forEach(function (_) {
var $ = Y[_];
if (!$ || !$.cat || $.cat === "outros" || $.marco) return;
if ($.cat === Z.cat) return;
var aa = w(Z.cat, $.cat);
if (!aa || !aa.depende) return;
U({ tipo: "elo-invertido", gravidade: T(aa, "grave"), nivel: X.nivel,
de: { id: Z.id, num: Z.num, nome: Z.nome, cat: Z.cat, catNome: j(Z.cat, Z.nome) },
para: { id: $.id, num: $.num, nome: $.nome, cat: $.cat, catNome: j($.cat, $.nome) },
dias: null, heuristica: true, conf: aa.conf, direto: aa.direto, via: b(aa.via).slice(),
porque: aa.porque,
msg: S(aa) + Z.num + " (" + j(Z.cat, Z.nome) + ") está escrito como dependente de " + $.num + " (" + j($.cat, $.nome) + "), e na obra é o contrário: " + aa.porque });
});
});
X.nos.forEach(function (Z) {
if (!Z.cat || Z.cat === "outros" || Z.marco) return;
X.nos.forEach(function (_) {
if (Z === _ || !_.cat || _.cat === "outros" || _.marco) return;
var $ = w(Z.cat, _.cat);
if (!$ || !$.depende) return;
O.pares++;
var aa = null;
var ba = j(Z.cat, Z.nome), ca = j(_.cat, _.nome);
if (_.fim <= Z.inicio) {
aa = { tipo: "inversao", gravidade: T($, "grave"), dias: Z.inicio - _.fim,
msg: S($) + _.num + " (" + ca + ") termina " + (Z.inicio - _.fim) + " dia(s) útil(eis) ANTES de " + Z.num + " (" + ba + ") começar — e " + ba + " vem antes: " + $.porque };
} else if (_.inicio < Z.inicio) {
aa = { tipo: "comeca-antes", gravidade: "alta", dias: Z.inicio - _.inicio,
msg: S($) + _.num + " (" + ca + ") começa " + (Z.inicio - _.inicio) + " dia(s) útil(eis) antes de " + Z.num + " (" + ba + ") — e " + ba + " vem antes: " + $.porque };
} else if ($.lag === 0 && _.inicio < Z.fim) {
aa = { tipo: "sobreposicao-proibida", gravidade: "media", dias: Z.fim - _.inicio,
msg: S($) + _.num + " (" + ca + ") começa " + (Z.fim - _.inicio) + " dia(s) antes de " + Z.num + " (" + ba + ") terminar, e neste elo a obra não permite sobreposição: " + $.porque };
}
if (!aa) return;
aa.nivel = X.nivel; aa.heuristica = true; aa.conf = $.conf;
aa.direto = $.direto; aa.via = b($.via).slice();
aa.ambigua = $.ambigua; aa.porque = $.porque;
aa.de = { id: Z.id, num: Z.num, nome: Z.nome, cat: Z.cat, catNome: j(Z.cat, Z.nome) };
aa.para = { id: _.id, num: _.num, nome: _.nome, cat: _.cat, catNome: j(_.cat, _.nome) };
U(aa);
});
});
});
var V = { grave: 3, alta: 2, media: 1 };
O.achados.sort(function (X, Y) {
var Z = V[Y.gravidade] - V[X.gravidade];
if (Z) return Z;
return (d(Y.dias) - d(X.dias)) || 0;
});
var W = d(N.max) > 0 ? d(N.max) : 200;
if (O.achados.length > W) { O.cortados = O.achados.length - W; O.achados = O.achados.slice(0, W); }
O.ok = true;
return O;
},
aplicarEmCopia: B,
token: y,
_ordenarTopologicamente: D,
_nomeCat: j
};
a.CronoSeq = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
