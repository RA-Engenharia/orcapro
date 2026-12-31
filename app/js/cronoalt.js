/*RA:b24578c9704248b2d2d81c82b1903d9b:369c5c35180f03f9b557ba423bd4e107*/
(function (a) {
"use strict";
function b(H, I) {
var J = a[H];
if (!J && typeof require !== "undefined") { try { J = require(I); } catch (K) { J = null; } }
return J || null;
}
var c = "crono_alt";
var d = 1;
var e = 700, f = 60, g = 800, h = 10 * 60 * 1000;
function i(H, I) { return !!H && Object.prototype.hasOwnProperty.call(H, I); }
function j(H) { return Object.prototype.toString.call(H) === "[object Array]"; }
function k(H) { return j(H) ? H : []; }
function l(H) { return !!H && typeof H === "object" && !j(H); }
function m(H) { return l(H) ? H : {}; }
function n(H) { return H == null ? "" : String(H); }
function o(H) { return (H < 10 ? "0" : "") + H; }
function p(H) { return H < 10 ? "00" + H : (H < 100 ? "0" + H : String(H)); }
function q(H, I) { H = n(H); return H.length > I ? H.slice(0, Math.max(0, I - 1)) + "…" : H; }
function r(H) {
H = n(H);
var I = 0, J, K;
for (J = 0; J < H.length; J++) {
K = H.charCodeAt(J);
if (K < 0x80) I += 1;
else if (K < 0x800) I += 2;
else if (K >= 0xd800 && K <= 0xdbff && J + 1 < H.length) { I += 4; J++; }
else I += 3;
}
return I;
}
function s(H) {
H = n(H);
var I = 0x811c9dc5, J, K, L = [];
for (J = 0; J < H.length; J++) {
K = H.charCodeAt(J);
if (K < 0x80) L.push(K);
else if (K < 0x800) L.push(0xc0 | (K >> 6), 0x80 | (K & 63));
else if (K >= 0xd800 && K <= 0xdbff && J + 1 < H.length) {
var M = 0x10000 + ((K - 0xd800) << 10) + (H.charCodeAt(++J) - 0xdc00);
L.push(0xf0 | (M >> 18), 0x80 | ((M >> 12) & 63), 0x80 | ((M >> 6) & 63), 0x80 | (M & 63));
} else L.push(0xe0 | (K >> 12), 0x80 | ((K >> 6) & 63), 0x80 | (K & 63));
}
for (J = 0; J < L.length; J++) { I ^= L[J]; I = (I + ((I << 1) + (I << 4) + (I << 7) + (I << 8) + (I << 24))) >>> 0; }
var N = I.toString(16);
while (N.length < 8) N = "0" + N;
return N;
}
function t(H) {
var I = b("CronoPilha", "./cronopilha.js");
if (I && typeof I.canon === "function") return I.canon(H);
return JSON.stringify(H);
}
var u = /custo|valor|preco|preço|bdi/i;
var v = {
grade: "Grade do Gantt", tecla: "Grade do Gantt", duplo: "Cartão do Gantt", cartao: "Cartão do Gantt", tabela: "Tabela",
arrasto: "Arrasto no Gantt", soltar: "Soltar a data", recalcular: "Recalcular", limpar: "Limpar edições",
exec: "Modo executivo", parametros: "Parâmetros", execucao: "Aba Execução", equipes: "Equipes da subetapa",
sequencia: "Sequência construtiva", ia: "Editar com IA", "ia-desfazer": "Desfazer da IA", desfazer: "Desfazer",
refazer: "Refazer", medicao: "Medição aprovada", avanco: "Avanço lançado", tela: "Aba Cronograma"
};
var w = { grade: "g", tecla: "g", duplo: "c", cartao: "c", tabela: "t", arrasto: "a", soltar: "s", recalcular: "r", limpar: "l",
exec: "x", parametros: "p", execucao: "e", equipes: "q", sequencia: "q", ia: "i", "ia-desfazer": "i", desfazer: "d", refazer: "d",
medicao: "m", avanco: "v", tela: "o" };
var x = {
dur: "duração", marco: "marco", pred: "depende de", data: "data fixada", eq: "equipes", "modo executivo": "modo executivo",
extra: "tarefa sem preço", "extra:nome": "nome", "extra:dur": "duração", "extra:resp": "responsável", "extra:preds": "depende de",
"extra:sucs": "sucessoras", "extra:ordem": "posição", "extra:proposta": "mostrar na proposta", "extra:nia": "não iniciar antes de",
"extra:nota": "nota", cal: "calendário", "cal:lista": "calendários", "cal:dur": "duração da frente", rede: "ligação",
avanco: "avanço", "avanco:corte": "data de corte", "param:custo": "custo da equipe alterado", "param:equipes": "equipes da obra",
"param:diasUteisSemana": "dias úteis por semana", "param:paralelismo": "paralelismo", "param:dataInicio": "início",
"param:descontarFeriados": "descontar feriados", "param:feriadosExtras": "feriados locais", "param:opcionaisNoPrazo": "opcionais no prazo"
};
function y(H) { var I = /^(\d{4})-(\d{2})-(\d{2})/.exec(n(H)); return I ? I[3] + "/" + I[2] + "/" + I[1] : n(H); }
var z = { nia: "não iniciar antes de", tae: "terminar até", dia: "deve iniciar em", dta: "deve terminar em", nta: "não terminar antes de",
nid: "não iniciar depois de", mtp: "o mais tarde possível" };
function A(H) {
if (!l(H)) return "";
var I = n(H.tipo || H.t), J = H.data || H.d;
return (z[I] || I) + (J ? " " + y(J) : "");
}
var B = " (só o detalhe mudou)";
function C(H) {
if (H == null) return "";
if (typeof H === "boolean") return H ? "sim" : "não";
if (j(H)) return H.map(function (I) { return l(I) ? n(I.data || I.id || "") : n(I); }).join(", ");
if (l(H)) return q(t(H), 40);
return n(H);
}
function D(H) {
H = H || {};
var I = {}, J = {};
k(H.etapas).forEach(function (L, M) { if (L && L.id != null) { I[n(L.id)] = String(M + 1); J[n(L.id)] = n(L.nome); } });
var K = H.r;
if (K) {
k(K.etapas).forEach(function (L, M) { if (L && L.id != null) { I[n(L.id)] = String(M + 1); J[n(L.id)] = n(L.nome); } });
k(K.atividades).forEach(function (L) {
if (!L || L.id == null || L.tipo === "etapa") return;
if (L.numero != null) I[n(L.id)] = n(L.numero);
J[n(L.id)] = n(L.nome);
});
k(K.extras).forEach(function (L, M) { if (L && L.id != null) { I[n(L.id)] = L.numero != null ? n(L.numero) : "T" + (M + 1); J[n(L.id)] = n(L.nome); } });
}
return { num: I, nome: J };
}
function E(H, I, J, K) {
return k(H).map(function (L) {
var M = n(L), N = I && i(I, M) ? Number(I[M]) : null, O = J && i(J, M) ? n(J[M]) : "";
return (K.num[M] || M) + (O && O !== "TI" ? O : "") + (N != null && isFinite(N) && N !== 0 ? (N > 0 ? "+" : "") + N : "");
}).join(",");
}
function F(H, I) {
return k(H).map(function (J) {
if (!l(J)) return "";
var K = J.l != null ? Number(J.l) : null;
return (I.num[n(J.i)] || n(J.i)) + (J.t && J.t !== "TI" ? n(J.t) : "") + (K != null && isFinite(K) && K !== 0 ? (K > 0 ? "+" : "") + K : "");
}).join(",");
}
var G = {
pronto: true,
ENTIDADE: c,
FMT: d,
TETO_EVENTO: e,
POR_ALVO: f,
TOTAL: g,
SESSAO_MS: h,
ORIGENS: v,
hash: s,
bytes: function (H) { return r(JSON.stringify(H)); },
novoId: function (H, I) {
var J = new Date(n(H) || 0);
if (isNaN(J.getTime())) J = new Date(0);
var K = String(J.getUTCFullYear()).slice(2) + o(J.getUTCMonth() + 1) + o(J.getUTCDate()) +
o(J.getUTCHours()) + o(J.getUTCMinutes()) + o(J.getUTCSeconds()) + p(J.getUTCMilliseconds());
var L = n(I);
if (!/^[a-z0-9]{4}$/.test(L)) {
var M = "abcdefghijklmnopqrstuvwxyz0123456789", N;
L = "";
for (N = 0; N < 4; N++) L += M.charAt(Math.floor(Math.random() * M.length));
}
return "h" + K + L;
},
criadoDe: function (H) {
var I = /^h(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})(\d{3})/.exec(n(H));
if (!I) return null;
return "20" + I[1] + "-" + I[2] + "-" + I[3] + "T" + I[4] + ":" + I[5] + ":" + I[6] + "." + I[7] + "Z";
},
alvoDe: function (H) {
if (!l(H)) return "";
return H.t === "p" ? "p:" + n(H.obraId) : "o:" + n(H.orcId);
},
valido: function (H) {
return l(H) && H.fmt === d && typeof H.id === "string" && /^h\d{15}/.test(H.id) &&
(H.t === "p" ? !!n(H.obraId) : (H.t === "o" && !!n(H.orcId))) &&
typeof H.atualizadoEm === "string" && (H.m == null || j(H.m));
},
diff: function (H, I, J) {
function K(bb) {
if (typeof bb === "string") { try { bb = JSON.parse(bb); } catch (cb) { bb = null; } }
return l(bb) ? bb : {};
}
var L = K(H), M = K(I), N = m(L.c), O = m(M.c), P = D(J), Q = [], R = 0;
function S(bb, cb, db, eb) {
var fb = n(bb);
Q.push({ id: fb, n: P.num[fb] || "", c: cb, de: n(db), pa: n(eb) });
}
function T(bb, cb) {
var db = {}, eb;
for (eb in m(bb)) if (i(bb, eb)) db[eb] = 1;
for (eb in m(cb)) if (i(cb, eb)) db[eb] = 1;
return Object.keys(db).sort();
}
var U = m(N.mat), V = m(O.mat);
function W(bb, cb, db, eb) {
var fb = m(m(cb)[db])[eb];
if (!l(fb)) return false;
var gb = db === "folhas", hb = gb ? m(m(bb.sub).duracoes) : m(bb.duracoes), ib = gb ? m(m(bb.sub).marcos) : m(bb.marcos);
var jb = gb ? m(m(bb.sub).agente) : m(bb.duracoesAgente);
if (i(jb, eb)) return false;
return fb.s === "m" ? ib[eb] === true : hb[eb] === fb.s;
}
var X = m(N.duracoes), Y = m(O.duracoes), Z = m(N.duracoesAgente), _ = m(O.duracoesAgente);
T(X, Y).forEach(function (bb) {
if (X[bb] === Y[bb]) return;
if (_[bb] === "subetapas" || Z[bb] === "subetapas") { R++; return; }
if (W(N, U, "etapas", bb) || W(O, V, "etapas", bb)) { R++; return; }
S(bb, "dur", i(X, bb) ? X[bb] : "estimativa", i(Y, bb) ? Y[bb] : "estimativa");
});
var $ = m(N.marcos), aa = m(O.marcos);
T($, aa).forEach(function (bb) {
if (!!$[bb] === !!aa[bb]) return;
if (W(N, U, "etapas", bb) || W(O, V, "etapas", bb)) { R++; return; }
S(bb, "marco", $[bb] ? "sim" : "não", aa[bb] ? "sim" : "não");
});
var ba = m(N.predecessoras), ca = m(O.predecessoras), da = m(N.lags), ea = m(O.lags);
var fa = {}, ga = {};
[m(m(N.rede).etapas), m(m(O.rede).etapas)].forEach(function (bb) { for (var cb in bb) if (i(bb, cb)) fa[cb] = 1; });
[m(m(N.rede).folhas), m(m(O.rede).folhas)].forEach(function (bb) { for (var cb in bb) if (i(bb, cb)) ga[cb] = 1; });
T(ba, ca).concat(T(da, ea)).forEach(function (bb, cb, db) {
if (db.indexOf(bb) !== cb) return;
if (i(fa, bb)) { if (t([ba[bb], da[bb]]) !== t([ca[bb], ea[bb]])) R++; return; }
var eb = i(ba, bb) ? E(ba[bb], da[bb], null, P) : "", fb = i(ca, bb) ? E(ca[bb], ea[bb], null, P) : "";
if (eb === fb) return;
S(bb, "pred", i(ba, bb) ? (eb || "início da obra") : "a anterior", i(ca, bb) ? (fb || "início da obra") : "a anterior");
});
var ha = m(N.restricoes), ia = m(O.restricoes);
T(ha, ia).forEach(function (bb) {
var cb = l(ha[bb]) ? ha[bb] : null, db = l(ia[bb]) ? ia[bb] : null;
var eb = cb && cb.origem !== "mat" ? cb : null, fb = db && db.origem !== "mat" ? db : null;
if ((cb && !eb) || (db && !fb)) { if (t(cb) !== t(db)) R++; if (!eb && !fb) return; }
var gb = eb ? A(eb) : "", hb = fb ? A(fb) : "";
if (gb === hb) return;
S(bb, "data", gb || "nenhuma", hb || "nenhuma");
});
var ja = m(N.sub), ka = m(O.sub);
var la = m(ja.duracoes), ma = m(ka.duracoes), na = m(ja.agente), oa = m(ka.agente);
T(la, ma).forEach(function (bb) {
if (la[bb] === ma[bb]) return;
if (W(N, U, "folhas", bb) || W(O, V, "folhas", bb)) { R++; return; }
void na; void oa;
S(bb, "dur", i(la, bb) ? la[bb] : "estimativa", i(ma, bb) ? ma[bb] : "estimativa");
});
var pa = m(ja.marcos), qa = m(ka.marcos);
T(pa, qa).forEach(function (bb) {
if (!!pa[bb] === !!qa[bb]) return;
if (W(N, U, "folhas", bb) || W(O, V, "folhas", bb)) { R++; return; }
S(bb, "marco", pa[bb] ? "sim" : "não", qa[bb] ? "sim" : "não");
});
var ra = m(ja.predecessoras), sa = m(ka.predecessoras), ta = m(ja.lags), ua = m(ka.lags), va = m(ja.tipos), wa = m(ka.tipos);
T(ra, sa).concat(T(ta, ua), T(va, wa)).forEach(function (bb, cb, db) {
if (db.indexOf(bb) !== cb) return;
if (i(ga, bb)) { if (t([ra[bb], ta[bb], va[bb]]) !== t([sa[bb], ua[bb], wa[bb]])) R++; return; }
var eb = i(ra, bb) ? E(ra[bb], ta[bb], va[bb], P) : "", fb = i(sa, bb) ? E(sa[bb], ua[bb], wa[bb], P) : "";
if (eb === fb) return;
S(bb, "pred", i(ra, bb) ? (eb || "início da etapa") : "a anterior", i(sa, bb) ? (fb || "início da etapa") : "a anterior");
});
var xa = m(ja.equipes), ya = m(ka.equipes);
T(xa, ya).forEach(function (bb) {
if (xa[bb] === ya[bb]) return;
S(bb, "eq", i(xa, bb) ? xa[bb] : "as da obra", i(ya, bb) ? ya[bb] : "as da obra");
});
var za = m(N.params), Aa = m(O.params);
T(za, Aa).forEach(function (bb) {
if (t(za[bb]) === t(Aa[bb])) return;
if (u.test(bb)) { S("", "param:custo", "", ""); return; }
var cb = C(za[bb]), db = C(Aa[bb]);
if (cb === db) db += B;
S("", "param:" + bb, cb, db);
});
var Ba = m(N.exec), Ca = m(O.exec);
if (!!Ba.rede !== !!Ca.rede) S("", "modo executivo", Ba.rede ? "ligado" : "desligado", Ca.rede ? "ligado" : "desligado");
T(Ba, Ca).forEach(function (bb) {
if (bb === "rede" || bb === "anterior" || t(Ba[bb]) === t(Ca[bb])) { if (bb === "anterior" && t(Ba[bb]) !== t(Ca[bb])) R++; return; }
S("", "exec:" + bb, C(Ba[bb]), C(Ca[bb]));
});
var Da = {}, Ea = {}, Fa = [], Ga = [];
k(N.extras).forEach(function (bb, cb) { if (l(bb) && bb.id != null) { Da[n(bb.id)] = { x: bb, n: "T" + (cb + 1) }; Fa.push(n(bb.id)); } });
k(O.extras).forEach(function (bb, cb) { if (l(bb) && bb.id != null) { Ea[n(bb.id)] = { x: bb, n: "T" + (cb + 1) }; Ga.push(n(bb.id)); } });
function Ha(bb, cb, db, eb, fb) { Q.push({ id: bb, n: cb, c: db, de: n(eb), pa: n(fb) }); if (!P.nome[bb]) P.nome[bb] = n((Ea[bb] || Da[bb]).x.nome); }
T(Da, Ea).forEach(function (bb) {
var cb = Da[bb], db = Ea[bb];
if (!cb) { Ha(bb, db.n, "extra", "", "criada"); return; }
if (!db) { Ha(bb, cb.n, "extra", "", "excluída"); return; }
var eb = cb.x, fb = db.x;
if (n(eb.nome) !== n(fb.nome)) Ha(bb, db.n, "extra:nome", q(eb.nome, 40), q(fb.nome, 40));
if (t(eb.dur) !== t(fb.dur)) Ha(bb, db.n, "extra:dur", C(eb.dur), C(fb.dur));
if (n(eb.resp) !== n(fb.resp)) Ha(bb, db.n, "extra:resp", eb.resp, fb.resp);
if (t(eb.preds || []) !== t(fb.preds || [])) Ha(bb, db.n, "extra:preds", F(eb.preds, P) || "início da obra", F(fb.preds, P) || "início da obra");
if (t(eb.sucs || []) !== t(fb.sucs || [])) Ha(bb, db.n, "extra:sucs", F(eb.sucs, P) || "nenhuma", F(fb.sucs, P) || "nenhuma");
if (!!eb.proposta !== !!fb.proposta) Ha(bb, db.n, "extra:proposta", eb.proposta ? "sim" : "não", fb.proposta ? "sim" : "não");
if (t(eb.nia || null) !== t(fb.nia || null)) Ha(bb, db.n, "extra:nia", eb.nia ? y(eb.nia) : "sem", fb.nia ? y(fb.nia) : "sem");
if (n(eb.nota) !== n(fb.nota)) Ha(bb, db.n, "extra:nota", "", "alterada");
});
var Ia = Fa.filter(function (bb) { return i(Ea, bb); }), Ja = Ga.filter(function (bb) { return i(Da, bb); });
if (Ia.join("|") !== Ja.join("|")) {
Ja.forEach(function (bb, cb) { if (Ia[cb] !== bb) Ha(bb, Ea[bb].n, "extra:ordem", Da[bb].n, Ea[bb].n); });
}
var Ka = m(N.cal), La = m(O.cal);
var Ma = m(Ka.de), Na = m(La.de);
T(Ma, Na).forEach(function (bb) {
if (Ma[bb] === Na[bb]) return;
S(bb, "cal", i(Ma, bb) ? n(Ma[bb]) : "da obra", i(Na, bb) ? n(Na[bb]) : "da obra");
});
var Oa = m(Ka.dur), Pa = m(La.dur);
T(Oa, Pa).forEach(function (bb) { if (Oa[bb] !== Pa[bb]) S(bb, "cal:dur", i(Oa, bb) ? Oa[bb] : "estimativa", i(Pa, bb) ? Pa[bb] : "estimativa"); });
var Qa = {}, Ra = {};
k(Ka.lista).forEach(function (bb) { if (l(bb) && bb.id != null) Qa[n(bb.id)] = bb; });
k(La.lista).forEach(function (bb) { if (l(bb) && bb.id != null) Ra[n(bb.id)] = bb; });
T(Qa, Ra).forEach(function (bb) {
if (t(Qa[bb]) === t(Ra[bb])) return;
S(bb, "cal:lista", Qa[bb] ? q(Qa[bb].nome, 30) : "", Ra[bb] ? q(Ra[bb].nome, 30) : "excluído");
});
var Sa = m(N.rede), Ta = m(O.rede);
["etapas", "folhas"].forEach(function (bb) {
var cb = m(Sa[bb]), db = m(Ta[bb]);
T(cb, db).forEach(function (eb) {
var fb = l(cb[eb]) ? (cb[eb].c ? "cascata" : F(cb[eb].e, P)) : "", gb = l(db[eb]) ? (db[eb].c ? "cascata" : F(db[eb].e, P)) : "";
if (fb === gb) { if (t(cb[eb]) !== t(db[eb])) R++; return; }
S(eb, "rede", fb || "padrão", gb || "padrão");
});
});
var Ua = m(Sa.datas), Va = m(Ta.datas);
T(Ua, Va).forEach(function (bb) {
var cb = l(Ua[bb]) ? A(Ua[bb]) : "", db = l(Va[bb]) ? A(Va[bb]) : "";
if (cb === db) { if (t(Ua[bb]) !== t(Va[bb])) R++; return; }
S(bb, "data", cb || "nenhuma", db || "nenhuma");
});
if (t(N.mat || null) !== t(O.mat || null)) R++;
var Wa = l(L.a) ? L.a : null, Xa = l(M.a) ? M.a : null, Ya = t(Wa) !== t(Xa);
if (Ya) {
var Za = {}, _a = {};
k(Wa && Wa.nos).forEach(function (bb) { if (l(bb) && bb.id != null) Za[n(bb.id)] = bb; });
k(Xa && Xa.nos).forEach(function (bb) { if (l(bb) && bb.id != null) _a[n(bb.id)] = bb; });
var $a = function (bb) {
if (!bb) return "sem avanço";
var cb = bb.f ? 100 : Number(bb.p);
return (isFinite(cb) ? String(Math.round(cb * 10) / 10).replace(".", ",") + "%" : "") + (bb.f ? " (fim " + y(bb.f) + ")" : (bb.i ? " (início " + y(bb.i) + ")" : ""));
};
T(Za, _a).forEach(function (bb) {
var cb = $a(Za[bb]), db = $a(_a[bb]);
if (cb === db) { if (t(Za[bb]) !== t(_a[bb])) R++; return; }
S(bb, "avanco", cb, db);
});
if (n(Wa && Wa.corte) !== n(Xa && Xa.corte)) S("", "avanco:corte", Wa && Wa.corte ? y(Wa.corte) : "", Xa && Xa.corte ? y(Xa.corte) : "");
}
var ab = {};
["iaMotivos", "iaProv", "iaEdicao"].forEach(function (bb) { ab[bb] = 1; });
Object.keys(ab).forEach(function (bb) { if (t(N[bb] || null) !== t(O[bb] || null)) R++; });
if (t(m(ja).iaMotivos || null) !== t(m(ka).iaMotivos || null)) R++;
return { m: Q, auto: R, avanco: Ya, nomes: P.nome };
},
visivel: function (H) {
var I = H;
if (typeof I === "string") { try { I = JSON.parse(I); } catch (V) { I = null; } }
if (!l(I)) return null;
var J = l(I.c) ? JSON.parse(JSON.stringify(I.c)) : null, K = J ? m(J.mat) : {};
if (J) {
var L = m(J.duracoesAgente), M = m(J.duracoes), N = m(J.sub), O = m(J.rede);
var P = m(N.agente), Q = m(N.duracoes), R;
for (R in L) if (i(L, R) && L[R] === "subetapas") { delete L[R]; delete M[R]; }
[["etapas", M, m(J.marcos), L], ["folhas", Q, m(N.marcos), P]].forEach(function (V) {
var W = m(K[V[0]]), X;
for (X in W) if (i(W, X) && l(W[X]) && !i(V[3], X)) {
if (W[X].s === "m" ? V[2][X] === true : V[1][X] === W[X].s) { delete V[1][X]; delete V[2][X]; }
}
});
var S = m(J.restricoes);
for (R in S) if (i(S, R) && l(S[R]) && S[R].origem === "mat") delete S[R];
var T = m(O.etapas), U = m(O.folhas);
for (R in T) if (i(T, R)) { delete m(J.predecessoras)[R]; delete m(J.lags)[R]; }
for (R in U) if (i(U, R)) { delete m(N.predecessoras)[R]; delete m(N.lags)[R]; delete m(N.tipos)[R]; }
if (l(O.etapas) || l(O.folhas) || l(O.datas)) {
["etapas", "folhas", "datas"].forEach(function (V) { var W = m(O[V]), X; for (X in W) if (i(W, X) && l(W[X])) delete W[X].s; });
}
delete J.mat; delete J.iaMotivos; delete J.iaProv; delete J.iaEdicao;
if (l(J.exec)) delete J.exec.anterior;
if (l(J.sub)) { delete J.sub.iaMotivos; delete J.sub.iaProv; delete J.sub.agente; }
delete J.duracoesAgente;
}
return { c: J, a: l(I.a) ? I.a : null };
},
hashVisivel: function (H) { return s(t(this.visivel(H))); },
textoMudanca: function (H, I, J) {
if (!l(H)) return "";
var K = n(H.c), L = x[K] || (K.indexOf("param:") === 0 ? "parâmetro " + K.slice(6) : (K.indexOf("exec:") === 0 ? "modo executivo (" + K.slice(5) + ")" : K));
var M = I && H.id && I[H.id] ? q(I[H.id], 40) : "";
var N = (H.n ? H.n + (J ? ", " + J : "") + " " : "") + M;
if (K === "param:custo") return "custo da equipe alterado";
if (K === "extra") return (N ? N.trim() + " — " : "") + "tarefa sem preço " + n(H.pa);
var O = (N.trim() ? N.trim() + " — " : "") + L;
if (H.de !== "" || H.pa !== "") O += ": " + (H.de === "" ? "—" : H.de) + " → " + (H.pa === "" ? "—" : H.pa);
if (K === "dur" || K === "extra:dur" || K === "cal:dur") O += " dias úteis";
return O;
},
resumir: function (H, I, J) {
var K = k(H);
if (!K.length) return J ? J + " alteração(ões) do cronograma" : "Alteração do cronograma";
var L = K.length - 1 + (Number(J) || 0);
var M = function (O) {
if (n(O.id)) return 0;
if (O.c === "param:custo") return 3;
if (n(O.pa).slice(-B.length) === B) return 2;
return 1;
};
var N = K[0];
K.forEach(function (O) { if (M(O) < M(N)) N = O; });
return this.textoMudanca(N, I) + (L > 0 ? " (+" + L + ")" : "");
},
evento: function (H) {
H = H || {};
var I = { id: n(H.id) || this.novoId(H.agora), fmt: d, t: H.t === "p" ? "p" : "o" };
if (I.t === "p") I.obraId = n(H.obraId);
if (H.orcId != null && n(H.orcId)) I.orcId = n(H.orcId);
I.atualizadoEm = n(H.agora);
I.por = q(H.por, 60);
I.pid = q(H.pid || "admin", 40);
I.o = n(H.o || "tela");
I.r = q(H.r || "", 160);
var J = w[I.o] || "o";
I.m = k(H.m).map(function (M) {
var N = { id: q(M.id, 40), n: q(M.n, 12), c: q(M.c, 30), de: q(M.de, 60), pa: q(M.pa, 60) };
N.o = n(M.o || J);
return N;
});
I.x = Math.max(0, Number(H.x) || 0);
if (j(H.pz) && H.pz.length === 3) I.pz = [H.pz[0] == null ? null : Number(H.pz[0]), H.pz[1] == null ? null : Number(H.pz[1]), H.pz[2] == null ? null : n(H.pz[2])];
else I.pz = [null, null, null];
I.ha = n(H.ha);
I.h = n(H.h);
I.ver = n(H.ver);
var K = 0;
while (this.bytes(I) > e && I.m.length && K++ < 50) { I.m.pop(); I.x++; }
var L = I.r.length;
while (this.bytes(I) > e && L > 20 && K++ < 400) { L -= 10; I.r = q(I.r, L); }
if (this.bytes(I) > e) I.por = q(I.por, 24);
if (this.bytes(I) > e) I.r = q(I.r, 12);
return I;
},
juntar: function (H, I, J) {
if (!this.valido(H) || !this.valido(I)) return null;
if (this.alvoDe(H) !== this.alvoDe(I)) return null;
if (n(H.pid) !== n(I.pid) || n(H.por) !== n(I.por)) return null;
if (n(H.h) !== n(I.ha)) return null;
var K = new Date(H.atualizadoEm).getTime(), L = new Date(I.atualizadoEm).getTime();
if (!(L >= K) || L - K >= h) return null;
var M = [], N = {};
k(H.m).concat(k(I.m)).forEach(function (S) {
var T = n(S.id) + "|" + n(S.c);
if (i(N, T)) { M[N[T]].pa = S.pa; M[N[T]].n = S.n || M[N[T]].n; return; }
N[T] = M.length; M.push({ id: S.id, n: S.n, c: S.c, de: S.de, pa: S.pa, o: S.o });
});
M = M.filter(function (S) { return S.c === "extra" || S.c === "param:custo" || S.de !== S.pa; });
var O = (Number(H.x) || 0) + (Number(I.x) || 0);
var P = (J && J.nomes) || null;
var Q = j(H.pz) ? H.pz[0] : null, R = j(I.pz) ? I.pz : [null, null, null];
return this.evento({ id: H.id, t: H.t, obraId: H.obraId, orcId: H.orcId || I.orcId, agora: I.atualizadoEm,
por: H.por, pid: H.pid, o: H.o === I.o ? H.o : H.o, r: (J && J.r) || this.resumir(M, P, O),
m: M, x: O, pz: [Q, R[1], R[2]], ha: H.ha, h: I.h, ver: I.ver });
},
podar: function (H, I) {
I = I || {};
var J = Number(I.porAlvo) > 0 ? Number(I.porAlvo) : f, K = Number(I.total) > 0 ? Number(I.total) : g;
var L = this, M = {};
k(H).forEach(function (U) {
if (!L.valido(U)) return;
var V = M[U.id];
M[U.id] = V ? L.vencedor(V, U) : U;
});
var N = Object.keys(M).sort(function (U, V) { return U < V ? 1 : (U > V ? -1 : 0); });
var O = {}, P = 0, Q = [];
for (var R = 0; R < N.length; R++) {
var S = M[N[R]], T = L.alvoDe(S);
if (P >= K) break;
if ((O[T] || 0) >= J) continue;
O[T] = (O[T] || 0) + 1; P++;
Q.push(L.limpo(S));
}
return Q;
},
limpo: function (H) {
var I = {}, J = ["id", "fmt", "t", "obraId", "orcId", "atualizadoEm", "por", "pid", "o", "r", "m", "x", "pz", "ha", "h", "ver"];
J.forEach(function (K) { if (i(H, K)) I[K] = H[K]; });
return I;
},
vencedor: function (H, I) {
var J = n(H && H.atualizadoEm), K = n(I && I.atualizadoEm);
if (J !== K) return J > K ? H : I;
return t(H) >= t(I) ? H : I;
},
lacunas: function (H, I) {
var J = this, K = k(H).filter(function (N) { return J.valido(N); })
.sort(function (N, O) { return N.id < O.id ? -1 : (N.id > O.id ? 1 : 0); });
var L = [];
for (var M = 1; M < K.length; M++) {
if (n(K[M].ha) && n(K[M - 1].h) && n(K[M].ha) !== n(K[M - 1].h)) {
L.push({ depoisDe: K[M - 1].id, antesDe: K[M].id, de: K[M - 1].atualizadoEm, ate: this.criadoDe(K[M].id) || K[M].atualizadoEm });
}
}
if (K.length && I != null && n(I) && n(K[K.length - 1].h) !== n(I)) {
L.push({ depoisDe: K[K.length - 1].id, antesDe: null, de: K[K.length - 1].atualizadoEm, ate: null });
}
return L;
},
mergeNuvem: {
vencedor: function (H, I) { return G.vencedor(H, I); },
depois: function (H, I) {
var J = {}, K = (typeof a !== "undefined" && a) ? a.Store : null;
try { if (K && typeof K.lapidesDe === "function" && I) J = K.lapidesDe(I, "orcamentos") || {}; } catch (M) { J = {}; }
var L = k(H).filter(function (M) { return !(l(M) && M.t === "o" && i(J, n(M.orcId))); });
return G.podar(L);
}
},
doAlvo: function (H, I) {
var J = this;
return k(H).filter(function (K) { return J.valido(K) && J.alvoDe(K) === I; })
.sort(function (K, L) { return K.id < L.id ? 1 : (K.id > L.id ? -1 : 0); });
},
numeroHoje: function (H, I) {
var J = k(H && H.extras);
if (!/^x_/.test(n(I))) return null;
for (var K = 0; K < J.length; K++) if (J[K] && n(J[K].id) === n(I)) return { n: J[K].numero != null ? n(J[K].numero) : "T" + (K + 1) };
return H && j(H.extras) ? { excluida: true } : null;
},
_dep: b,
_bytesUtf8: r
};
a.CronoAlt = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
