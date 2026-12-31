/*RA:dc1f54ea644e1c49346224ff20245623:801a1302b5dc693def5193d601056208*/
(function (a) {
"use strict";
var b = {
rigido: {
rotulo: "Rígido",
dica: "Interpenetração real entre as peças, com folga de tolerância. É o modo do dia a dia."
},
rigido_conservador: {
rotulo: "Rígido conservador",
dica: "Sem tolerância nenhuma: encostar já conta como conflito. Use quando o encaixe é justo e 5 mm importam."
},
folga: {
rotulo: "Folga (clearance)",
dica: "Peças que não se tocam mas passam perto demais. O tubo a 4 cm da viga não intersecta nada — e ainda assim não cabe a mão do montador nem o isolamento."
},
duplicados: {
rotulo: "Duplicados",
dica: "A mesma peça modelada duas vezes. Acontece toda vez que dois projetistas modelam a mesma coisa, e infla o quantitativo sem ninguém perceber."
}
};
var c = {
novo: { rotulo: "Novo", cor: "#2563eb", aberto: true, soMotor: false },
ativo: { rotulo: "Em análise", cor: "#f59e0b", aberto: true, soMotor: false },
revisado: { rotulo: "Revisado", cor: "#8b5cf6", aberto: true, soMotor: false },
aprovado: { rotulo: "Aprovado", cor: "#0ea5e9", aberto: true, soMotor: false },
resolvido: { rotulo: "Resolvido", cor: "#16a34a", aberto: false, soMotor: false },
resolvido_auto: { rotulo: "Sumiu do modelo", cor: "#16a34a", aberto: false, soMotor: true },
ignorado: { rotulo: "Ignorado", cor: "#94a3b8", aberto: false, soMotor: false }
};
var d = { ignorado: 1 };
var e = { conjunto: 1, disciplina: 1, arquivo: 1, todos: 1 };
var f = { elemento: 1, pavimento: 1, nenhum: 1 };
function g(E) { return E == null ? "" : String(E); }
function h(E, F) { var G = +E; return isFinite(G) ? G : (F || 0); }
function i(E) {
E = g(E);
var F = 0x811c9dc5, G = 0x01000193, H, I;
for (H = 0; H < E.length; H++) {
I = E.charCodeAt(H);
F = (F ^ I) >>> 0; F = Math.imul(F, 0x01000193) >>> 0;
G = (G ^ I) >>> 0; G = Math.imul(G, 0x85ebca6b) >>> 0;
G = (G ^ (G >>> 13)) >>> 0;
}
var J = ("0000000" + F.toString(16)).slice(-8);
var K = ("0000000" + G.toString(16)).slice(-8);
return J + K;
}
function j(E, F, G) {
var H = g(E && E.chaveA != null ? E.chaveA : E);
var I = g(E && E.chaveA != null ? E.chaveB : F);
var J = g(E && E.chaveA != null ? (F || E.modo) : G) || "rigido";
if (!H || !I) return "";
return i([H, I].sort().join("|") + "@" + J);
}
function k(E, F) { return g(E) + ":" + g(F); }
function l(E) {
E = E || {};
var F = g(E.tipo).toLowerCase();
if (!e[F]) F = "todos";
return { tipo: F, ref: g(E.ref) };
}
function m(E) {
E = E || {};
var F = g(E.modo).toLowerCase();
if (!b[F]) F = "rigido";
var G = g(E.agrupar).toLowerCase();
if (!f[G]) G = "elemento";
var H = E.regras || {};
return {
id: g(E.id) || "",
obraId: g(E.obraId),
nome: g(E.nome) || "Teste sem nome",
a: l(E.a), b: l(E.b),
modo: F,
tolerancia: F === "rigido_conservador" ? 0 : Math.max(0, h(E.tolerancia, 0.005)),
folga: Math.max(0, h(E.folga, 0.30)),
regras: {
mesmoArquivo: !!H.mesmoArquivo,
mesmoGrupo: !!H.mesmoGrupo,
ignorarAprovados: H.ignorarAprovados !== false,
ignorarFase: (H.ignorarFase || ["existente"]).map(function (I) { return g(I).toLowerCase(); })
},
agrupar: G,
ultimaExecucao: E.ultimaExecucao || null,
ativo: E.ativo !== false
};
}
function n(E) {
var F = [];
E = E || {};
if (!g(E.nome).trim()) F.push("Dê um nome ao teste — é como ele aparece no relatório que o projetista recebe.");
if (!g(E.obraId)) F.push("O teste precisa estar ligado a uma obra.");
var G = g(E.modo).toLowerCase();
if (G && !b[G]) F.push('Modo desconhecido: "' + g(E.modo) + '". Use ' + Object.keys(b).join(", ") + ".");
["a", "b"].forEach(function (I) {
var J = E[I] || {};
var K = g(J.tipo).toLowerCase();
if (K && !e[K]) F.push('Lado ' + I.toUpperCase() + ': tipo "' + g(J.tipo) + '" não existe.');
if (K && K !== "todos" && !g(J.ref)) F.push("Lado " + I.toUpperCase() + ': escolha qual ' + K + ".");
});
if (G === "folga" && h(E.folga, 0.30) <= 0) F.push("No modo folga, a folga tem de ser maior que zero — senão ele vira o modo rígido com outro nome.");
var H = g(E.agrupar).toLowerCase();
if (H && !f[H]) F.push('Agrupamento "' + g(E.agrupar) + '" não existe.');
return { ok: F.length === 0, erros: F };
}
function o(E) {
if (!E) return "";
if (E.chave) return g(E.chave);
if (a.BimId && a.BimId.doElemento) { try { return g(a.BimId.doElemento(E)); } catch (F) {} }
return "";
}
function p(E) {
if (!E) return "Outros";
if (a.BIMClash && a.BIMClash.disciplinaDe) {
try { return a.BIMClash.disciplinaDe(E.cat || E.tipo); } catch (F) {}
}
return g(E.disciplina) || "Outros";
}
function q(E) {
if (!E) return "";
if (E.arquivoId != null) return g(E.arquivoId);
var F = o(E);
var G = F.indexOf("::");
if (G > -1) return F.slice(0, G);
return E.mid != null ? g(E.mid) : "";
}
function r(E, F, G) {
G = G || {};
var H = l(E), I = {}, J = 0, K = [];
(F || []).forEach(function (O) {
var P = o(O); if (!P) return;
var Q = false;
if (H.tipo === "todos") Q = true;
else if (H.tipo === "disciplina") Q = p(O) === H.ref || g(O.disciplina) === H.ref;
else if (H.tipo === "arquivo") Q = q(O) === H.ref;
if (Q) { I[P] = 1; J++; }
});
if (H.tipo === "conjunto") {
I = {}; J = 0;
var L = null;
if (typeof G.resolverConjunto === "function") L = G.resolverConjunto(H.ref);
else if (a.BimSet && a.BimSet.resolver && G.conjuntos) {
var M = null;
(G.conjuntos || []).forEach(function (O) { if (g(O.id) === H.ref) M = O; });
if (M) { try { var N = a.BimSet.resolver(M, F || []); L = N && N.chaves; } catch (O) {} }
}
if (!L) K.push('O conjunto "' + H.ref + '" não foi encontrado — o lado ficou vazio, e um lado vazio não gera conflito nenhum.');
else if (!L.length) K.push('O conjunto "' + H.ref + '" existe, mas não casou nenhuma peça do modelo aberto — a regra dele pode ter deixado de valer depois da última republicação do IFC.');
(L || []).forEach(function (O) { if (!I[O]) { I[O] = 1; J++; } });
}
return { chaves: I, total: J, avisos: K, spec: H };
}
function s(E, F, G, H) {
F = m(F);
var I = r(F.a, G, H), J = r(F.b, G, H);
var K = {};
(G || []).forEach(function (Q) { var R = o(Q); if (R) K[R] = Q; });
var L = {}, M = 0;
(G || []).forEach(function (Q) { var R = q(Q); if (R && !L[R]) { L[R] = 1; M++; } });
var N = M < 2;
var O = [], P = { fora: 0, mesmoArquivo: 0, fase: 0, mesmoGrupo: 0 };
(E || []).forEach(function (Q) {
var R = g(Q.chaveA), S = g(Q.chaveB);
if (!R || !S || R === S) { P.fora++; return; }
var T = (I.chaves[R] && J.chaves[S]) || (I.chaves[S] && J.chaves[R]);
if (!T) { P.fora++; return; }
var U = K[R], V = K[S];
if (F.modo !== "duplicados" && !F.regras.mesmoArquivo && !N && U && V && q(U) && q(U) === q(V)) { P.mesmoArquivo++; return; }
if (F.regras.ignorarFase.length) {
var W = g(U && U.fase).toLowerCase(), X = g(V && V.fase).toLowerCase();
if (F.regras.ignorarFase.indexOf(W) > -1 || F.regras.ignorarFase.indexOf(X) > -1) { P.fase++; return; }
}
if (!F.regras.mesmoGrupo && U && V && U.grupo != null && U.grupo === V.grupo) { P.mesmoGrupo++; return; }
O.push(Q);
});
return { brutos: O, descartados: P, ladoA: I, ladoB: J, umArquivoSo: N, avisos: I.avisos.concat(J.avisos) };
}
function t(E, F, G, H) {
H = H || {};
E = m(E);
var I = H.quando || null;
var J = g(H.autor);
if (H.naoMedido) {
var K = {};
(G || []).forEach(function (Y) { if (Y && Y.id) K[Y.id] = 1; });
return {
registros: (G || []).slice(), naoMedido: true,
novos: 0, mantidos: 0, migrados: 0, resolvidosAuto: 0,
sumiramSemConfirmar: 0, reincidentes: 0, intocados: K,
resumo: x(G || [])
};
}
var L = {}, M = {}, N = 0, O = {};
(G || []).forEach(function (Y) {
if (!Y || !Y.chave) return;
if (!g(Y.modo) || g(Y.modo) === E.modo) { L[Y.chave] = Y; return; }
var Z = [g(Y.chaveA), g(Y.chaveB)].sort().join("|");
if (!M[Z]) M[Z] = Y;
});
var P = {}, Q = [], R = 0, S = 0, T = 0;
(F || []).forEach(function (Y) {
var Z = j(g(Y.chaveA), g(Y.chaveB), E.modo);
if (!Z || P[Z]) return;
P[Z] = 1;
var _ = L[Z], $ = false;
if (!_) {
var aa = [g(Y.chaveA), g(Y.chaveB)].sort().join("|");
if (M[aa] && !O[M[aa].id]) {
_ = M[aa];
O[_.id] = 1;
$ = true;
N++;
}
}
var ba = {
id: k(E.id, Z),
obraId: E.obraId, testeId: E.id, chave: Z,
chaveA: g(Y.chaveA), chaveB: g(Y.chaveB),
discA: g(Y.discA), discB: g(Y.discB), par: g(Y.par),
modo: E.modo,
penetracao: h(Y.penetracao, 0),
distancia: Y.distancia == null ? null : h(Y.distancia, 0),
severidade: g(Y.severidade) || "leve",
centro: (Y.centro || []).slice(0, 3).map(function (da) { return h(da, 0); }),
geo: g(Y.geo) || ""
};
if (!_) {
R++;
Q.push(Object.assign({}, ba, {
status: "novo", responsavel: "", prazo: "", motivo: "",
comentarios: [], vistaId: "", reincidente: false,
criadoEm: I, vistoEm: I,
historico: [{ em: I, quem: J, de: "", para: "novo", nota: "detectado" }]
}));
return;
}
if (!$) S++;
var ca = Object.assign({}, _, ba, { vistoEm: I });
ca.comentarios = (_.comentarios || []).slice();
ca.historico = (_.historico || []).slice();
if ($) {
ca.historico.push({ em: I, quem: "", de: g(_.status), para: g(_.status),
nota: "o teste passou do modo " + ((b[g(_.modo)] || {}).rotulo || g(_.modo)) +
" para " + ((b[E.modo] || {}).rotulo || E.modo) +
" — é o mesmo par de peças, e o histórico veio junto" });
}
if (_.status === "resolvido_auto") {
ca.status = "ativo";
ca.reincidente = true;
T++;
ca.historico.push({ em: I, quem: "", de: "resolvido_auto", para: "ativo", nota: "voltou a aparecer no modelo" });
}
Q.push(ca);
});
var U = 0, V = 0, W = {}, X = 0;
(G || []).forEach(function (Y) {
if (!Y || !Y.chave || P[Y.chave]) return;
if (O[Y.id]) return;
var Z = Object.assign({}, Y);
if (Y.status !== "resolvido_auto" && Y.status !== "ignorado") {
Z.status = "resolvido_auto";
Z.resolvidoAutoEm = I;
Z.historico = (Y.historico || []).slice();
var _ = !!g(Y.modo) && g(Y.modo) !== E.modo;
var $ = !_ && g(Y.geo) === "nao-verificavel";
Z.sumiuSemConfirmar = $;
Z.fechadoPorTroca = _;
Z.historico.push({ em: I, quem: "", de: g(Y.status), para: "resolvido_auto",
nota: _
? ("saiu da lista porque o teste passou para o modo " + ((b[E.modo] || {}).rotulo || E.modo) +
" — ele era conflito de " + ((b[g(Y.modo)] || {}).rotulo || g(Y.modo)) +
" e a peça continua onde estava; nada foi corrigido")
: $
? "não apareceu nesta rodada — mas ele nunca tinha sido confirmado pela geometria, então pode ser só a verificação que alcançou desta vez"
: "não apareceu nesta rodada — corrigido, ou a peça foi apagada" });
if (_) X++; else U++;
if ($) V++;
} else {
W[Z.id] = 1;
}
Q.push(Z);
});
return {
registros: Q,
novos: R, mantidos: S, migrados: N,
resolvidosAuto: U, sumiramSemConfirmar: V,
fechadosPorTroca: X,
reincidentes: T, intocados: W,
resumo: x(Q)
};
}
function u(E, F, G) {
G = G || {};
var H = g(F);
if (!c[H]) return { ok: false, erro: 'Status "' + H + '" não existe.' };
if (c[H].soMotor) return { ok: false, erro: '"' + c[H].rotulo + '" é do sistema, não se marca à mão — ele diz que o conflito não apareceu na última rodada. Marcar isso à mão registraria como resolvido um conflito que continua no modelo.' };
var I = g(G.motivo).trim();
if (d[H] && !I) {
return { ok: false, erro: "Para ignorar um conflito é obrigatório escrever o motivo. Sem ele, daqui a três meses ninguém sabe se isso foi analisado ou só tirado da tela." };
}
var J = g(E && E.status);
var K = Object.assign({}, E || {});
K.status = H;
if (I) K.motivo = I;
if (G.responsavel != null) K.responsavel = g(G.responsavel);
if (G.prazo != null) K.prazo = g(G.prazo);
K.historico = ((E && E.historico) || []).slice();
K.historico.push({ em: G.quando || null, quem: g(G.autor), de: J, para: H, nota: I });
return { ok: true, registro: K };
}
function v(E, F, G) {
G = G || {};
var H = g(F).trim();
if (!H) return { ok: false, erro: "Comentário vazio." };
var I = Object.assign({}, E || {});
I.comentarios = ((E && E.comentarios) || []).slice();
I.comentarios.push({ em: G.quando || null, quem: g(G.autor), texto: H });
return { ok: true, registro: I };
}
function w(E, F, G, H) {
F = g(F).toLowerCase();
if (!f[F]) F = "elemento";
var I = {};
(G || []).forEach(function (O) { var P = o(O); if (P) I[P] = O; });
var J = (H && H.chaves) || null;
function K(O) {
if (J) {
if (J[O.chaveA]) return O.chaveA;
if (J[O.chaveB]) return O.chaveB;
}
return O.chaveA < O.chaveB ? O.chaveA : O.chaveB;
}
if (F === "nenhum") {
return [{ id: "todos", rotulo: "Todos os conflitos", itens: (E || []).slice() }];
}
var L = {}, M = [];
(E || []).forEach(function (O) {
var P = K(O), Q = I[P], R, S;
if (F === "pavimento") {
S = g(Q && (Q.pavimento || Q.nivel)) || "Sem pavimento";
R = "pav:" + S;
} else {
R = "el:" + P;
S = g(Q && (Q.nome || Q.tipo)) || P;
}
if (!L[R]) { L[R] = { id: R, rotulo: S, chave: F === "elemento" ? P : "", itens: [] }; M.push(R); }
L[R].itens.push(O);
});
var N = M.map(function (O) { return L[O]; });
N.sort(function (O, P) { return P.itens.length - O.itens.length || (O.rotulo < P.rotulo ? -1 : 1); });
return N;
}
function x(E) {
var F = {}, G = { grave: 0, media: 0, leve: 0 }, H = {};
var I = 0, J = 0, K = 0;
Object.keys(c).forEach(function (L) { F[L] = 0; });
(E || []).forEach(function (L) {
var M = g(L.status) || "novo";
F[M] = (F[M] || 0) + 1;
if (c[M] && c[M].aberto) I++; else J++;
if (L.reincidente) K++;
var N = g(L.severidade) || "leve";
G[N] = (G[N] || 0) + 1;
if (L.par) H[L.par] = (H[L.par] || 0) + 1;
});
return { total: (E || []).length, abertos: I, fechados: J, reincidentes: K, porStatus: F, porSeveridade: G, porPar: H };
}
function y(E) {
if (!E) return "";
var F = [];
if (E.naoMedido) return "nada foi medido nesta rodada — um dos lados do teste ficou vazio";
if (E.novos) F.push(E.novos + " novo" + (E.novos > 1 ? "s" : ""));
if (E.migrados) F.push(E.migrados + (E.migrados > 1 ? " migrados" : " migrado") + " do modo anterior");
if (E.fechadosPorTroca) F.push(E.fechadosPorTroca + (E.fechadosPorTroca > 1 ? " saíram" : " saiu") + " por troca de modo (nada foi corrigido)");
if (E.resolvidosAuto) {
var G = E.resolvidosAuto - (E.sumiramSemConfirmar || 0);
if (G > 0) F.push(G + (G > 1 ? " sumiram" : " sumiu") + " do modelo");
if (E.sumiramSemConfirmar) F.push(E.sumiramSemConfirmar + (E.sumiramSemConfirmar > 1 ? " saíram" : " saiu") + " sem nunca ter sido confirmado");
}
if (E.reincidentes) F.push(E.reincidentes + (E.reincidentes > 1 ? " voltaram" : " voltou"));
var H = E.resumo ? E.resumo.abertos : 0;
F.push(H + " em aberto");
return F.join(" · ");
}
function z(E, F) {
F = F || {};
var G = h(F.tolerancia, 0.01);
var H = {}, I = {}, J = [];
function K(P) {
var Q = o(P), R = Q.indexOf("::");
return R > -1 ? Q.slice(R + 2) : "";
}
function L(P) { return Math.round(h(P, 0) / G); }
(E || []).forEach(function (P) {
var Q = o(P); if (!Q) return;
var R = K(P);
if (R) {
if (!H[R]) H[R] = [];
H[R].push(P);
}
var S = P.aabb;
if (S && S.min && S.max) {
var T = [g(P.tipo), L(S.min[0]), L(S.min[1]), L(S.min[2]), L(S.max[0]), L(S.max[1]), L(S.max[2])].join("|");
if (!I[T]) I[T] = [];
I[T].push(P);
}
});
function M(P, Q) {
for (var R = 0; R < P.length; R++) for (var S = R + 1; S < P.length; S++) {
var T = P[R], U = P[S];
var V = o(T), W = o(U);
if (!V || !W || V === W) continue;
if (Q === "globalid" && q(T) === q(U)) continue;
J.push({
chaveA: V, chaveB: W,
discA: p(T), discB: p(U),
par: [p(T), p(U)].sort().join(" × "),
penetracao: 0, distancia: 0, severidade: "media",
centro: T.aabb ? [(h(T.aabb.min[0]) + h(T.aabb.max[0])) / 2, (h(T.aabb.min[1]) + h(T.aabb.max[1])) / 2, (h(T.aabb.min[2]) + h(T.aabb.max[2])) / 2] : [0, 0, 0],
motivo: Q, geo: "duplicado"
});
}
}
Object.keys(H).forEach(function (P) { if (H[P].length > 1) M(H[P], "globalid"); });
Object.keys(I).forEach(function (P) { if (I[P].length > 1) M(I[P], "geometria"); });
var N = {}, O = [];
J.forEach(function (P) {
var Q = [P.chaveA, P.chaveB].sort().join("|");
if (N[Q]) return;
N[Q] = 1; O.push(P);
});
return O;
}
var A = {
MODOS: b,
STATUS: c,
TIPOS_LADO: e,
AGRUPAR: f,
hash64: i,
chave: j,
idRegistro: k,
lado: l,
teste: m,
validarTeste: n,
resolverLado: r,
filtrar: s,
reconciliar: t,
mudarStatus: u,
comentar: v,
agrupar: w,
resumo: x,
frase: y,
acharDuplicados: z
};
function B(E) { return Array.isArray(E) ? E : []; }
function C(E) {
if (!E) return false;
if (g(E.responsavel) || g(E.prazo) || g(E.motivo) || g(E.vistaId)) return true;
if (B(E.comentarios).length) return true;
return B(E.historico).some(function (F) { return F && g(F.quem); });
}
function D(E, F) {
var G = Date.parse(String(E || "")), H = Date.parse(String(F || ""));
if (!isFinite(G) || !isFinite(H)) return -1;
return Math.floor((H - G) / 86400000);
}
A.podaveis = function (E, F) {
var G = F || {};
var H = G.diasMin == null ? 60 : Math.max(0, h(G.diasMin, 60));
var I = g(G.quando) || new Date().toISOString();
var J = [], K = [], L = [], M = 0;
B(E).forEach(function (N) {
if (!N) return;
if (g(N.status) !== "resolvido_auto") { M++; return; }
if (C(N)) { K.push(N); return; }
var O = D(N.resolvidoAutoEm, I);
if (O >= 0 && O < H) { L.push(N); return; }
J.push(N);
});
return {
podar: J,
comHistorico: K,
recentes: L,
outros: M,
diasMin: H,
resumo: J.length
? ("Dá para limpar " + J.length + " conflito(s) que sumiram do modelo há mais de " + H + " dias e ninguém chegou a tratar.")
: "Nada a limpar: todo conflito que sumiu ou é recente, ou tem trabalho registrado."
};
};
A.frasePoda = function (E) {
var F = [];
if (E.comHistorico.length) F.push(E.comHistorico.length + " ficam por terem responsável, prazo, comentário ou ponto de vista");
if (E.recentes.length) F.push(E.recentes.length + " ficam por terem sumido há menos de " + E.diasMin + " dias");
if (E.outros) F.push(E.outros + " não sumiram do modelo e não entram nesta conta");
return F.join(" · ");
};
a.BimClashX = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
