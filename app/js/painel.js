/*RA:fbbbbba73fd9a4e2f27eda76aee51c4d:f80194ac00ae0b052d569f9f55a156bb*/
(function (a) {
"use strict";
var b = 86400000;
var c = "orcapro:tela:painel:v1";
var d = 1825;
var e = 20;
var f = 7;
var g = 7;
var h = { andamento: 1, todas: 1, concluidas: 1 };
var i = 12;
var j = { mes: 1, "6m": 1, ano: 1, tudo: 1 };
var k = { andamento: 1, planejamento: 1, pausada: 1, concluida: 1 };
var l = [
{ id: "resumo", nome: "Resumo do dia", cols: 4 },
{ id: "kpis", nome: "Indicadores principais (caixa, a receber, a pagar, margem)", cols: 12 },
{ id: "faturamento", nome: "Recebido e pago por mês (área)", cols: 8 },
{ id: "metas", nome: "Metas (medidores)", cols: 4 },
{ id: "topobras", nome: "Top 10 obras (faturamento ou custo)", cols: 4 },
{ id: "topdespesas", nome: "Top 10 fornecedores e maiores contas", cols: 4 },
{ id: "composicao", nome: "Despesas por categoria (rosca)", cols: 4 },
{ id: "fluxo", nome: "Fluxo de caixa e saldo", cols: 4 },
{ id: "previsao", nome: "Previsão de caixa, 13 semanas", cols: 6 },
{ id: "lucro", nome: "Lucratividade por mês", cols: 6 },
{ id: "agenda", nome: "Próximos 7 dias", cols: 4 },
{ id: "comercial", nome: "Comercial (orçamentos e propostas)", cols: 4 },
{ id: "operacao", nome: "Operação (contadores)", cols: 4 },
{ id: "obras", nome: "Carteira de obras", cols: 12 }
];
l.forEach(function (R) { R.larg = R.cols < 12 ? "meia" : "cheia"; });
var m = [
{ id: "rankings", nome: "Rankings", cols: 4, membros: ["topobras", "topdespesas", "composicao"], rotulos: { topobras: "Top obras", topdespesas: "Top fornecedores", composicao: "Categorias" } },
{ id: "caixa", nome: "Caixa", cols: 4, membros: ["fluxo", "previsao", "lucro"], rotulos: { fluxo: "Fluxo", previsao: "13 semanas", lucro: "Lucratividade" } },
{ id: "gestao", nome: "Gestão", cols: 4, membros: ["agenda", "comercial", "operacao"], rotulos: { agenda: "Próximos 7 dias", comercial: "Comercial", operacao: "Operação" } }
];
var n = 3;
var o = { tiles: "kpis", posicao: null, orcado: null };
var p = { anterior: 1, ano: 1 };
var q = { tabela: 1, galeria: 1 };
var r = { a: 1, b: 1, c: 1 };
var s = "c";
var t = { critico: { ordem: 0, rotulo: "Crítico" }, atencao: { ordem: 1, rotulo: "Atenção" }, prazo: { ordem: 2, rotulo: "Prazo" } };
var u = { critico: 0, atencao: 1, prazo: 2 };
var v = { vencido: 1, defasagem: 1, concluir: 1, "medicoes-aprovar": 1, "aprovado-nao-pago": 1, "sem-contrato": 1 };
var w = { normal: { rotulo: "Normal", gravidade: 1 }, atencao: { rotulo: "Atenção", gravidade: 2 }, atrasada: { rotulo: "Atrasada", gravidade: 3 }, concluida: { rotulo: "Concluída", gravidade: 0 } };
var x = { 0: 1, 1: 1, 5: 1, 10: 1, 30: 1 };
var y = 0.15;
var z = 13;
var A = [
{ id: "dinheiro", nome: "Dinheiro parado", aberto: true },
{ id: "prazo", nome: "Prazo", aberto: true },
{ id: "cadastro", nome: "Arrumar cadastro", aberto: false },
{ id: "canteiro", nome: "Canteiro e equipe", aberto: false },
{ id: "compras", nome: "Compras", aberto: false },
{ id: "outros", nome: "Outros", aberto: false }
];
function B(R) {
var S = R.indexOf(",") > -1, T = (R.match(/\./g) || []).length, U;
if (S && T) return R.lastIndexOf(",") > R.lastIndexOf(".") ? R.replace(/\./g, "").replace(",", ".") : R.replace(/,/g, "");
if (S) return (R.match(/,/g) || []).length > 1 ? R.replace(/,/g, "") : R.replace(",", ".");
if (T > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(R)) return R.replace(/\./g, "");
U = R.lastIndexOf("."); return R.slice(0, U).replace(/\./g, "") + "." + R.slice(U + 1);
}
if (T === 1 && /^-?\d{1,3}\.\d{3}$/.test(R) && !/^-?0\./.test(R)) return R.replace(/\./g, "");
return R;
}
function C(R) {
if (typeof R === "number") return isFinite(R) ? R : 0;
if (R === null || R === undefined || R === "") return 0;
var S = B(String(R).replace(/\s/g, ""));
var T = parseFloat(S);
if (!isFinite(T)) { T = parseFloat(String(R)); }
return isFinite(T) ? T : 0;
}
function D(R, S) { return !!R && Object.prototype.hasOwnProperty.call(R, S); }
function E(R) { return !!R && typeof R === "object" && Object.prototype.toString.call(R) !== "[object Array]"; }
function F(R) { return Object.prototype.toString.call(R) === "[object Array]"; }
function G(R) { return typeof R === "string" && /^\d{4}-\d{2}-\d{2}/.test(R); }
function H(R) {
if (!G(R)) return null;
var S = new Date(String(R).slice(0, 10) + "T00:00:00");
return isNaN(S.getTime()) ? null : S;
}
function I(R) { return R.getFullYear() + "-" + ("0" + (R.getMonth() + 1)).slice(-2); }
function J(R) { return R.getFullYear() + "-" + ("0" + (R.getMonth() + 1)).slice(-2) + "-" + ("0" + R.getDate()).slice(-2); }
function K(R, S) { var T = H(R); T.setDate(T.getDate() + S); return J(T); }
function L(R, S) { var T = H(R), U = H(S); return (T && U) ? Math.round((U - T) / b) : null; }
function M(R, S) {
var T = new Date(R.getFullYear(), R.getMonth() + S, 1);
var U = new Date(T.getFullYear(), T.getMonth() + 1, 0).getDate();
T.setDate(Math.min(R.getDate(), U));
return T;
}
function N(R, S) {
var T = R < 0, U = Math.abs(R).toFixed(S), V = U.split("."), W = V[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (T ? "-" : "") + W + (S ? "," + V[1] : "");
}
function O(R) { return R.replace(/,0$/, ""); }
var P = "\u00a0";
var Q = {
CHAVE: c,
BLOCOS_V: n,
LIMITE_CUSTO_INCOMPLETO: y,
SEMANAS_PREVISAO: z,
moeda: function (R) {
R = C(R);
var S = Math.abs(R), T = R < 0 && Math.round(S) > 0 ? "\u2212" : "", U;
if (S >= 999500) U = O(N(S / 1e6, 1)) + P + "mi";
else if (S >= 99950) U = N(Math.round(S / 1e3), 0) + P + "mil";
else if (S >= 9995) U = O(N(S / 1e3, 1)) + P + "mil";
else if (S >= 100) U = N(Math.round(S), 0);
else U = (Math.abs(S - Math.round(S)) < 0.005) ? N(Math.round(S), 0) : N(S, 2);
return T + "R$" + P + U;
},
pctTxt: function (R, S) {
if (R === null || R === undefined || !isFinite(R)) return "";
var T = Math.round(R);
return (T > 0 ? "+" : (T < 0 ? "\u2212" : "")) + Math.abs(T) + (S ? " pp" : "%");
},
DIAS_SUSPEITO: d,
DEFASAGEM_PONTOS: e,
DIAS_ADIAR: f,
DIAS_SEM_DIARIO: g,
POR_PAGINA: i,
BLOCOS: l,
GRUPOS: A,
ABAS_BLOCOS: m,
hashUsuario: function (R, S) {
var T = String(R == null ? "" : R) + "|" + String(S == null ? "" : S).replace(/^\s+|\s+$/g, "").toLowerCase();
var U = 5381, V;
for (V = 0; V < T.length; V++) U = ((U << 5) + U + T.charCodeAt(V)) | 0;
return "u" + (U >>> 0).toString(16);
},
_hashOk: function (R) { return typeof R === "string" && /^u[0-9a-f]{1,8}$/.test(R); },
_lerTudo: function (R) {
var S = null, T = null;
try { S = R && typeof R.getItem === "function" ? R.getItem(c) : null; } catch (U) { return null; }
if (S == null || S === "") return null;
try { T = JSON.parse(S); } catch (U) { return null; }
if (!E(T) || T.v !== 1 || !E(T.u)) return null;
return T;
},
_regDe: function (R, S) {
if (!R || !D(R.u, S)) return null;
var T = R.u[S];
if (T === "novo") return { novo: true };
return E(T) ? T : null;
},
_gravarTudo: function (R, S) {
try { R.setItem(c, JSON.stringify(S)); return true; } catch (T) { return false; }
},
_blocosLimpos: function (R) {
if (!F(R)) return null;
var S = {}, T = [];
R.forEach(function (U) {
if (!E(U) || typeof U.id !== "string" || S[U.id]) return;
if (!l.some(function (V) { return V.id === U.id; })) return;
S[U.id] = 1; T.push({ id: U.id, on: U.on !== false });
});
return T.length ? T : null;
},
migrarBlocos: function (R, S) {
if (!F(R)) return null;
var T = R;
if (S !== n) {
T = [];
R.forEach(function (W) {
if (!E(W) || typeof W.id !== "string") return;
var X = D(o, W.id) ? o[W.id] : W.id;
if (X) T.push({ id: X, on: W.on });
});
}
var U = this._blocosLimpos(T);
if (!U) return null;
var V = {};
U.forEach(function (W) { V[W.id] = 1; });
l.forEach(function (W, X) {
if (V[W.id]) return;
var Y = -1, Z, _;
for (Z = X - 1; Z >= 0 && Y < 0; Z--) {
for (_ = 0; _ < U.length; _++) if (U[_].id === l[Z].id) { Y = _; break; }
}
U.splice(Y + 1, 0, { id: W.id, on: true });
V[W.id] = 1;
});
return U;
},
_adiadosLimpos: function (R, S) {
if (!E(R)) return {};
var T = {};
for (var U in R) {
if (!D(R, U) || typeof U !== "string" || U.length > 160) continue;
var V = R[U];
if (!G(V)) continue;
if (S && String(V).slice(0, 10) < S) continue;
T[U] = String(V).slice(0, 10);
}
return T;
},
_prefsLimpas: function (R, S) {
var T = { obra: null, per: null, multi: false, status: "", comparar: false, cmp: "anterior", vista: "tabela", modelo: s, auto: 0, compacto: false, blocos: null, adiados: {} };
if (!E(R)) return T;
if (typeof R.obra === "string" && R.obra) T.obra = R.obra;
else if (F(R.obra)) {
var U = R.obra.filter(function (V) { return typeof V === "string" && V; }).slice(0, 50);
if (U.length) T.obra = U.length === 1 ? U[0] : U;
}
if (typeof R.per === "string" && D(j, R.per)) T.per = R.per;
T.multi = R.multi === true;
if (typeof R.status === "string" && D(k, R.status)) T.status = R.status;
T.comparar = R.comparar === true;
if (typeof R.cmp === "string" && D(p, R.cmp)) T.cmp = R.cmp;
if (typeof R.vista === "string" && D(q, R.vista)) T.vista = R.vista;
if (typeof R.modelo === "string" && D(r, R.modelo)) T.modelo = R.modelo;
if (typeof R.auto === "number" && D(x, R.auto)) T.auto = R.auto;
T.compacto = R.compacto === true;
T.blocos = this.migrarBlocos(R.blocos, R.bv);
T.adiados = this._adiadosLimpos(R.adiados, S);
return T;
},
lerPrefs: function (R, S, T) {
if (!this._hashOk(S)) return this._prefsLimpas(null, T);
return this._prefsLimpas(this._regDe(this._lerTudo(R), S), T);
},
gravarPrefs: function (R, S, T) {
if (!this._hashOk(S)) return false;
var U = this._lerTudo(R) || { v: 1, u: {} };
var V = this._regDe(U, S) || {};
var W = T || {};
if (D(W, "obra")) { var X = this._prefsLimpas({ obra: W.obra }); if (X.obra !== null) V.obra = X.obra; else delete V.obra; }
if (D(W, "per")) { if (typeof W.per === "string" && D(j, W.per)) V.per = W.per; else delete V.per; }
if (D(W, "multi")) { if (W.multi === true) V.multi = true; else delete V.multi; }
if (D(W, "status")) { if (typeof W.status === "string" && D(k, W.status)) V.status = W.status; else delete V.status; }
if (D(W, "comparar")) { if (W.comparar === true) V.comparar = true; else delete V.comparar; }
if (D(W, "cmp")) { if (typeof W.cmp === "string" && D(p, W.cmp) && W.cmp !== "anterior") V.cmp = W.cmp; else delete V.cmp; }
if (D(W, "vista")) { if (typeof W.vista === "string" && D(q, W.vista) && W.vista !== "tabela") V.vista = W.vista; else delete V.vista; }
if (D(W, "modelo")) { if (typeof W.modelo === "string" && D(r, W.modelo) && W.modelo !== s) V.modelo = W.modelo; else delete V.modelo; }
if (D(W, "auto")) { if (typeof W.auto === "number" && D(x, W.auto) && W.auto > 0) V.auto = W.auto; else delete V.auto; }
if (D(W, "compacto")) { if (W.compacto === true) V.compacto = true; else delete V.compacto; }
if (D(W, "blocos")) { var Y = this._blocosLimpos(W.blocos); if (Y) { V.blocos = Y; V.bv = n; } else { delete V.blocos; delete V.bv; } }
if (D(W, "adiados")) { var Z = this._adiadosLimpos(W.adiados, null); if (Object.keys(Z).length) V.adiados = Z; else delete V.adiados; }
U.u[S] = V;
return this._gravarTudo(R, U);
},
lerFiltros: function (R, S) { return this.lerPrefs(R, S, null); },
gravarFiltros: function (R, S, T) {
T = T || {};
return this.gravarPrefs(R, S, { obra: T.obra, per: T.per, multi: T.multi, status: T.status, comparar: T.comparar });
},
blocosOrdenados: function (R) {
var S = (R && R.blocos) || [], T = [], U = {};
S.forEach(function (V) { var W = l.filter(function (X) { return X.id === V.id; })[0]; if (W) { U[V.id] = 1; T.push({ id: W.id, nome: W.nome, larg: W.larg, cols: W.cols, on: V.on !== false }); } });
l.forEach(function (V) { if (!U[V.id]) T.push({ id: V.id, nome: V.nome, larg: V.larg, cols: V.cols, on: true }); });
return T;
},
moverBloco: function (R, S, T) {
var U = -1;
R.forEach(function (Y, Z) { if (Y.id === S) U = Z; });
if (U < 0) return R;
var V = T < 0 ? U - 1 : U + 1;
if (V < 0 || V >= R.length) return R;
var W = R.slice(); var X = W[U]; W[U] = W[V]; W[V] = X;
return W;
},
chaveDecisao: function (R) {
var S = [R.codigo || "", R.obraId || "", R.docId || "", (R.titulo || "").slice(0, 60)].join("|");
var T = 5381, U;
for (U = 0; U < S.length; U++) T = ((T << 5) + T + S.charCodeAt(U)) | 0;
return (R.codigo || "x") + "-" + (T >>> 0).toString(16);
},
prazo: function (R, S) {
var T = { temDatas: false, entregue: false, prazoPct: null, prazoTexto: "—", dias: null, vencido: false, terminoSuspeito: false };
if (!R) return T;
if (R.status === "concluida") { T.entregue = true; return T; }
var U = H(R.inicio), V = H(R.termino || R.previsaoFim), W = H(S);
if (!U || !V || !W) return T;
var X = (V - U) / b;
if (!(X > 0)) return T;
var Y = Math.max(0, Math.round(((W - U) / b) / X * 100));
T.temDatas = true;
T.prazoPct = Y;
T.prazoTexto = Y > 100 ? "100%+" : Y + "%";
T.dias = Math.ceil((V - W) / b);
T.vencido = T.dias < 0;
T.terminoSuspeito = T.dias > d;
return T;
},
saudacao: function (R) {
var S = Number(R);
if (!(S >= 0 && S < 24)) return "Olá";
return S >= 5 && S < 12 ? "Bom dia" : (S >= 12 && S < 18 ? "Boa tarde" : "Boa noite");
},
primeiroNome: function (R) {
var S = String(R == null ? "" : R).replace(/^\s+|\s+$/g, "");
if (!S || S.indexOf("@") > -1) return "";
return S.split(/\s+/)[0];
},
contaVazia: function (R) {
R = R || {};
return !(Number(R.obras) > 0 || Number(R.financeiro) > 0 || Number(R.orcamentos) > 0 || Number(R.rdo) > 0);
},
proximoMarco: function (R) {
var S = (R && R.prazo) || {}, T, U = "";
if (R && R.entregue) return { tom: "ok", texto: "Obra entregue" };
if (!S.temDatas) return { tom: "neutro", texto: "Informe início e término da obra" };
if (S.vencido) { T = -S.dias; return { tom: "alerta", texto: "Prazo venceu há " + T + (T === 1 ? " dia" : " dias") }; }
if (S.terminoSuspeito) return { tom: "aviso", texto: "Confira o término: fica a mais de 5 anos" };
if (R && /^\d{4}-\d{2}-\d{2}/.test(String(R.fim || ""))) U = ", " + String(R.fim).slice(8, 10) + "/" + String(R.fim).slice(5, 7);
if (S.dias === 0) return { tom: "aviso", texto: "Entrega hoje" };
if (S.dias === 1) return { tom: "aviso", texto: "Entrega amanhã" + U };
return { tom: S.dias <= 15 ? "aviso" : "neutro", texto: "Entrega em " + S.dias + " dias" + U };
},
cartoesObras: function (R, S) {
var T = { andamento: 0, pausada: 1, planejamento: 2, concluida: 3 };
var U = ((R && R.comMovimento) || []).concat((R && R.semMovimento) || []);
var V = U.map(function (Y, Z) { return { l: Y, i: Z }; });
V.sort(function (Y, Z) {
var _ = D(T, Y.l.status) ? T[Y.l.status] : 9, $ = D(T, Z.l.status) ? T[Z.l.status] : 9;
if (_ !== $) return _ - $;
var aa = (Y.l.prazo && Y.l.prazo.dias != null) ? Y.l.prazo.dias : 1e9, ba = (Z.l.prazo && Z.l.prazo.dias != null) ? Z.l.prazo.dias : 1e9;
if (aa !== ba) return aa - ba;
return Y.i - Z.i;
});
var W = S > 0 ? S : 6, X = V.map(function (Y) { return Y.l; });
return { itens: X.slice(0, W), restantes: Math.max(0, X.length - W), total: X.length };
},
variacao: function (R, S) {
var T = C(R), U = C(S);
if (T === 0 && U === 0) return { pct: null, dir: "sem", texto: "sem valor nos dois períodos" };
if (U === 0) return { pct: null, dir: T > 0 ? "novo" : "baixa", texto: T > 0 ? "novo, sem valor no período anterior" : "zerou" };
var V = Math.round((T - U) / Math.abs(U) * 100);
if (V === 0) return { pct: 0, dir: "igual", texto: "igual ao período anterior" };
return { pct: V, dir: V > 0 ? "alta" : "baixa", texto: (V > 0 ? "+" : "−") + Math.abs(V) + "% sobre o período anterior" };
},
sparkline: function (R, S) {
var T = H(R);
if (!T) return null;
var U = [], V = {}, W;
for (W = 29; W >= 0; W--) { var X = K(R, -W); V[X] = U.length; U.push(0); }
var Y = {};
(F(S) ? S : []).forEach(function (ea) {
if (!ea || !G(ea.data)) return;
var fa = String(ea.data).slice(0, 10);
if (!D(V, fa)) return;
var ga = C(ea.valor);
U[V[fa]] += ga;
if (ga !== 0) Y[fa] = 1;
});
var Z = Object.keys(Y).length;
if (Z < 2) return null;
var _ = 0, $ = 0, aa = 0, ba = 0;
U.forEach(function (ea, fa) { aa += ea; if (ea > ba) ba = ea; if (fa < 15) _ += ea; else $ += ea; });
var ca, da = null;
if (_ === 0 && $ > 0) ca = "alta";
else if (_ === 0) ca = "estavel";
else {
da = Math.round(($ - _) / Math.abs(_) * 100);
ca = da > 5 ? "alta" : (da < -5 ? "baixa" : "estavel");
}
return { dias: U, total: aa, max: ba, ultimos15: $, anteriores15: _, pct: da, dir: ca, diasComMovimento: Z };
},
_semAcento: function (R) {
var S = String(R == null ? "" : R).toLowerCase();
try { if (S.normalize) S = S.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (T) {}
return S;
},
abaPadrao: function (R, S) {
if (typeof S === "string" && D(h, S)) return S;
return (R && R.andamento > 0) ? "andamento" : "todas";
},
obrasPainel: function (R, S) {
S = S || {};
var T = this, U = F(R) ? R : [];
var V = { andamento: 0, concluidas: 0, todas: U.length };
U.forEach(function (ba) { if (!ba) return; if (ba.status === "andamento") V.andamento++; else if (ba.status === "concluida") V.concluidas++; });
var W = this.abaPadrao(V, S.aba);
var X = this._semAcento(S.busca).replace(/^\s+|\s+$/g, "");
var Y = { andamento: 0, pausada: 1, planejamento: 2, concluida: 3 };
var Z = U.map(function (ba, ca) { return { l: ba, i: ca }; }).filter(function (ba) {
var ca = ba.l; if (!ca) return false;
if (W === "andamento" && ca.status !== "andamento") return false;
if (W === "concluidas" && ca.status !== "concluida") return false;
if (X && T._semAcento(ca.nome).indexOf(X) < 0) return false;
return true;
});
Z.sort(function (ba, ca) {
var da = ba.l, ea = ca.l;
var fa = D(Y, da.status) ? Y[da.status] : 9, ga = D(Y, ea.status) ? Y[ea.status] : 9;
if (fa !== ga) return fa - ga;
var ha = (da.atencao && da.atencao.pontos) || 0, ia = (ea.atencao && ea.atencao.pontos) || 0;
if (ha !== ia) return ia - ha;
var ja = (da.prazo && da.prazo.dias != null) ? da.prazo.dias : 1e9, ka = (ea.prazo && ea.prazo.dias != null) ? ea.prazo.dias : 1e9;
if (ja !== ka) return ja - ka;
return ba.i - ca.i;
});
var _ = Z.map(function (ba) { return ba.l; });
var $ = W !== "andamento";
var aa = $ ? Math.max(i, Math.floor(C(S.ate)) || i) : _.length;
return { aba: W, abas: V, busca: X, total: _.length, itens: _.slice(0, aa), restantes: Math.max(0, _.length - aa), pagina: i };
},
ORDENS_CARTEIRA: { atencao: 1, nome: 1, desvio: 1, contratado: 1, recebido: 1, custo: 1, margem: 1, orcado: 1, marco: 1, fisico: 1, financeiro: 1, status: 1 },
carteiraObras: function (R, S) {
S = S || {};
var T = this, U = (F(R) ? R : []).filter(function (ea) { return !!ea; });
var V = { andamento: 0, planejamento: 0, pausada: 0, concluida: 0, todas: U.length };
U.forEach(function (ea) { if (D(V, ea.status) && ea.status !== "todas") V[ea.status]++; });
var W = (typeof S.aba === "string" && D(V, S.aba)) ? S.aba : (V.andamento > 0 ? "andamento" : "todas");
var X = this._semAcento(S.busca).replace(/^\s+|\s+$/g, "");
var Y = (typeof S.ordem === "string" && D(this.ORDENS_CARTEIRA, S.ordem)) ? S.ordem : "atencao";
var Z = S.dir === "asc" ? 1 : -1;
var _ = function (ea) {
return ea.status === "andamento" || C(ea.recebido) !== 0 || C(ea.custoPago) !== 0 || C(ea.base) > 0 || !!(ea.prazo && ea.prazo.temDatas) || !!ea.ultimoDiario;
};
var $ = U.map(function (ea, fa) { return { l: ea, i: fa }; }).filter(function (ea) {
if (W !== "todas" && ea.l.status !== W) return false;
if (X && T._semAcento(ea.l.nome).indexOf(X) < 0) return false;
return true;
});
var aa = function (ea, fa) {
if (fa === "nome") return T._semAcento(ea.nome);
if (fa === "desvio") return (ea.desvio && ea.desvio.pontos !== null && ea.desvio.pontos !== undefined) ? ea.desvio.pontos : null;
if (fa === "contratado") return C(ea.base) > 0 ? C(ea.base) : null;
if (fa === "recebido") return C(ea.recebido) > 0 ? C(ea.recebido) : null;
if (fa === "custo") return C(ea.custoPago) > 0 ? C(ea.custoPago) : null;
if (fa === "margem") return ea.margem === null || ea.margem === undefined ? null : ea.margem;
if (fa === "orcado") return ea.orcadoPct === null || ea.orcadoPct === undefined ? null : ea.orcadoPct;
if (fa === "fisico") return (ea.avanco === null || ea.avanco === undefined) ? null : ea.avanco;
if (fa === "financeiro") return T.progressoFinanceiro(ea).pct;
if (fa === "status") return w[T.statusCarteira(ea)].gravidade;
if (fa === "marco") return (ea.prazo && ea.prazo.dias !== null && ea.prazo.dias !== undefined && !ea.entregue) ? ea.prazo.dias : null;
return (ea.atencao && ea.atencao.pontos) || 0;
};
var ba = { andamento: 0, pausada: 1, planejamento: 2, concluida: 3 };
$.sort(function (ea, fa) {
if (Y === "atencao") {
var ga = D(ba, ea.l.status) ? ba[ea.l.status] : 9, ha = D(ba, fa.l.status) ? ba[fa.l.status] : 9;
if (ga !== ha) return ga - ha;
var ia = aa(ea.l, "atencao"), ja = aa(fa.l, "atencao");
if (ia !== ja) return ja - ia;
var ka = (ea.l.prazo && ea.l.prazo.dias != null) ? ea.l.prazo.dias : 1e9, la = (fa.l.prazo && fa.l.prazo.dias != null) ? fa.l.prazo.dias : 1e9;
if (ka !== la) return ka - la;
return ea.i - fa.i;
}
var ma = aa(ea.l, Y), na = aa(fa.l, Y);
if (ma === null && na === null) return ea.i - fa.i;
if (ma === null) return 1;
if (na === null) return -1;
if (ma === na) return ea.i - fa.i;
return (ma < na ? -1 : 1) * (Z === 1 ? 1 : -1);
});
var ca = [], da = [];
$.forEach(function (ea) { if (_(ea.l)) ca.push(ea.l); else da.push(ea.l); });
da.sort(function (ea, fa) { return String(ea.nome).localeCompare(String(fa.nome)); });
return { aba: W, cont: V, busca: X, ordem: Y, dir: Z === 1 ? "asc" : "desc", total: $.length, itens: ca, semMovimento: da };
},
caixa30Total: function (R) {
if (!R) return 0;
return R.saldoHoje + R.entradas - R.saidas - R.atrasadasSaidas;
},
comparacao: function (R, S, T) {
var U = H(T);
if (!U || !D(j, R) || R === "tudo") return null;
var V = D(p, S) ? S : "anterior";
var W = this.janela(R, T);
var X = V === "ano" ? 12 : (R === "mes" ? 1 : (R === "6m" ? 6 : 12));
var Y = V === "ano" ? "mesmo período do ano passado"
: (R === "mes" ? "mês anterior" : (R === "6m" ? "6 meses anteriores" : "ano passado"));
var Z = V === "ano" ? "ao mesmo período do ano passado" : (R === "mes" ? "ao mês anterior" : (R === "6m" ? "aos 6 meses anteriores" : "ao ano passado"));
return { modo: V, periodo: R, nMeses: X, rotuloPrep: Z, ini: J(M(H(W.ini), -X)), fim: J(M(U, -X)), rotulo: Y,
rotuloCurto: V === "ano" ? "ano passado" : (R === "mes" ? "mês anterior" : (R === "6m" ? "6m anteriores" : "ano passado")) };
},
custoIncompleto: function (R, S) {
var T = C(R), U = C(S);
if (!(T > 0)) return { sim: false, motivo: null, razao: null };
if (!(U > 0)) return { sim: true, motivo: "sem-custo", razao: 0 };
var V = U / T;
return V < y ? { sim: true, motivo: "baixo", razao: V } : { sim: false, motivo: null, razao: V };
},
desvio: function (R) {
if (!R) return { tipo: "nada", pontos: null, tom: "neutro", texto: "" };
var S = R.prazo || {}, T = (R.avanco === undefined || R.avanco === null) ? null : R.avanco;
if (R.status === "concluida" || S.entregue || R.entregue) return { tipo: "entregue", pontos: null, tom: "ok", texto: "Entregue" };
if (T !== null && T >= 100) return { tipo: "concluir", pontos: null, tom: "aviso", texto: "Concluir obra" };
if (T === null) return { tipo: "sem-medicao", pontos: null, tom: "neutro", texto: "Sem medição" };
if (!S.temDatas) return { tipo: "sem-datas", pontos: null, tom: "neutro", texto: "Sem datas" };
if (R.status === "planejamento" && T <= 0 && (S.prazoPct || 0) <= 0) return { tipo: "planejada", pontos: null, tom: "neutro", texto: "Ainda não começou" };
var U = Math.min(100, S.prazoPct || 0) - T;
if (S.vencido && U < e) return { tipo: "atras", pontos: U, tom: "alerta", texto: "Prazo vencido, " + T + "% medido" };
if (U >= e) return { tipo: "atras", pontos: U, tom: (S.vencido || S.dias <= 15) ? "alerta" : "aviso", texto: U + " pontos atrás" };
if (U <= -10) return { tipo: "adiantada", pontos: U, tom: "ok", texto: (-U) + " pontos à frente" };
return { tipo: "ritmo", pontos: U, tom: "ok", texto: "No ritmo" };
},
marcoDaObra: function (R) {
var S = (R && R.prazo) || {};
if (R && R.status === "concluida") return { tom: "ok", texto: "Entregue" };
if (R && R.avisos && R.avisos.indexOf("entregue-fechar") > -1) return { tom: "aviso", texto: "100% medido: concluir" };
var T = this.proximoMarco(R);
if (R && R.status === "planejamento" && S.temDatas && S.dias !== null && !S.vencido) T = { tom: "neutro", texto: "Entrega em " + S.dias + " dias" };
return T;
},
NIVEIS_ALERTA: t,
STATUS_CARTEIRA: w,
MODELO_PADRAO: s,
tituloExecutivo: function (R) { return this.saudacao(R) + ", equipe!"; },
nivelAlerta: function (R) {
if (!R) return "prazo";
if (R.codigo === "contas") return (R.vencidas > 0) ? "critico" : "prazo";
if (R.codigo === "estouro" || R.codigo === "reconciliacao" || R.codigo === "pago-sem-receita") return "critico";
if (R.codigo === "aviso") return /erro|falha|inconsist/i.test(String(R.avisoTipo || "")) ? "critico" : "prazo";
if (R.codigo === "atencao") return R.gravidade >= 3 ? "critico" : (R.gravidade === 2 ? "atencao" : "prazo");
if (D(v, R.codigo)) return "atencao";
return "prazo";
},
alertasAtencao: function (R) {
var S = this, T = (R && F(R.decisoes)) ? R.decisoes : [];
return T.map(function (U, V) { return { x: U, nivel: S.nivelAlerta(U), i: V }; }).sort(function (U, V) {
return (u[U.nivel] - u[V.nivel]) || (U.i - V.i);
});
},
resumoAlertas: function (R) {
var S = { total: 0, critico: 0, atencao: 0, prazo: 0 };
this.alertasAtencao(R).forEach(function (T) { S.total++; S[T.nivel]++; });
return S;
},
statusCarteira: function (R) {
if (!R) return "normal";
var S = R.prazo || {}, T = R.desvio || {}, U = (R.avanco === undefined || R.avanco === null) ? null : R.avanco;
if (R.status === "concluida" || R.entregue || S.entregue) return "concluida";
var V = U !== null && U >= 100;
if (S.temDatas && S.vencido && !V) return "atrasada";
if (T.tipo === "atras" && T.tom === "alerta") return "atrasada";
if (T.tipo === "atras") return "atencao";
if (V && S.vencido) return "atencao";
if (S.temDatas && !S.vencido && S.dias >= 0 && S.dias <= 15 && !V && (U === null || U === undefined || U < 90)) return "atencao";
if (R.orcado && R.orcado.estourou) return "atencao";
return "normal";
},
progressoFinanceiro: function (R) {
var S = C(R && R.contratado), T = C(R && R.recebido);
if (!(S > 0)) return { pct: null, semContrato: true };
var U = Math.max(0, Math.round(T / S * 100));
return { pct: U, semContrato: false, acima: U > 100 };
},
cartoesExecutivo: function (R) {
var S = this, T = {};
(R.kpis || []).forEach(function (Y) { T[Y.id] = Y; });
var U = function (Y, Z) {
var _ = T[Y] || { id: Y, rotulo: Y, valor: null };
return { id: _.id, rotulo: _.rotulo, tipo: Z, valor: _.valor, tom: _.tom || "", delta: _.delta || null, semComparacao: !_.delta, sub: _.sub || "", vencido: _.vencido || null,
custoIncompleto: _.custoIncompleto || null, meta: _.meta === undefined ? null : _.meta, ir: _.ir || "financeiro", ajuda: _.ajuda || "", financeiro: true };
};
var V = this.resumoAlertas(R), W = (R.obras && R.obras.todas) || [];
var X = W.filter(function (Y) { return Y && Y.status === "andamento" && S.statusCarteira(Y) === "atrasada"; }).length;
return [
U("caixaHoje", "moeda"), U("aReceber", "moeda"), U("aPagar", "moeda"), U("margem", "pct"),
{ id: "obrasAtivas", rotulo: "Obras ativas", tipo: "n", valor: R.obras.emAndamento, de: R.obras.total, atrasadas: X, delta: null, semComparacao: null, ir: "obras", financeiro: false,
ajuda: "Obras com status em andamento. 'Atrasadas' são as que o calendário já consumiu mais do que o físico medido (ou cujo prazo venceu sem estar 100% medidas)." },
{ id: "alertas", rotulo: "Alertas pendentes", tipo: "n", valor: V.total, critico: V.critico, atencao: V.atencao, prazo: V.prazo, delta: null, semComparacao: null, ir: "fila", financeiro: false,
ajuda: "Pontos da fila \"Atenção necessária\" que esperam decisão. Crítico é dinheiro em risco; atenção é o que alguém precisa resolver; prazo é o que ainda dá tempo." }
];
},
janela: function (R, S) {
var T = H(S);
var U = T.getFullYear(), V = T.getMonth();
var W = null, X = null, Y = null, Z = null;
if (R === "mes") { W = new Date(U, V, 1); X = new Date(U, V - 1, 1); Y = new Date(U, V, 0); Z = 1; }
else if (R === "6m") { W = new Date(U, V - 5, 1); X = new Date(U, V - 11, 1); Y = new Date(U, V - 5, 0); Z = 6; }
else if (R === "ano") { W = new Date(U, 0, 1); X = new Date(U - 1, 0, 1); Y = new Date(U - 1, 11, 31); Z = V + 1; }
return { periodo: R || "tudo", meses: Z, ini: W ? J(W) : null, fim: J(T),
iniAnterior: X ? J(X) : null, fimAnterior: Y ? J(Y) : null };
},
_noIntervalo: function (R, S, T) {
var U = G(R && R.data) ? String(R.data).slice(0, 10) : null;
if (!U) return false;
if (S && U < S) return false;
if (T && U > T) return false;
return true;
},
meses: function (R, S, T) {
var U = H(S), V = I(U), W = null;
if (R === "mes") W = V;
else if (R === "6m") W = I(new Date(U.getFullYear(), U.getMonth() - 5, 1));
else if (R === "ano") W = U.getFullYear() + "-01";
if (T && (!W || T < W)) W = T;
if (!W) return [];
if (W > V) W = V;
var X = parseInt(V.slice(0, 4), 10), Y = parseInt(V.slice(5, 7), 10), Z = [];
for (var _ = 11; _ >= 0; _--) {
var $ = Y - _, aa = X;
while ($ <= 0) { $ += 12; aa--; }
var ba = aa + "-" + ("0" + $).slice(-2);
if (ba >= W) Z.push(ba);
}
return Z;
},
_mesesAnteriores: function (R, S) {
var T = S === "ano" ? 12 : R.length;
return R.map(function (U) {
var V = parseInt(U.slice(0, 4), 10), W = parseInt(U.slice(5, 7), 10) - T;
while (W <= 0) { W += 12; V--; }
return V + "-" + ("0" + W).slice(-2);
});
},
_delta: function (R, S) {
if (!(S > 0)) return null;
return Math.round((R - S) / S * 100);
},
_tag: function (R, S) {
var T = String(R || "").replace(/\s+/g, " ").trim();
if (T) return T.length > 16 ? T.slice(0, 15) + "…" : T;
return ({ epi: "EPI", estoque: "Estoque", rdo: "Diário", tour360: "Tour 360", licenca: "Licença", compras: "Compras",
obras: "Obra", contratos: "Contrato", financeiro: "Financeiro", medicoes: "Medição", tarefas: "Tarefa", lastplanner: "Last Planner" })[String(S || "")] || "";
},
_grupoDe: function (R) {
var S = R.codigo || "";
if (S === "reconciliacao" || S === "contas" || S === "medicoes-aprovar" || S === "aprovado-nao-pago" || S === "estouro") return "dinheiro";
if (R.tema === "prazo") return "prazo";
if (S === "status-desatualizado" || S === "termino-suspeito" || S === "sem-datas" || S === "sem-contrato") return "cadastro";
if (S === "aviso") {
var T = String(R.avisoTipo || "");
if (/^compra/.test(T)) return "compras";
if (/^contrato/.test(T)) return "cadastro";
return "canteiro";
}
if (S === "atencao") {
var U = String(R.modulo || "");
if (U === "epi" || U === "estoque" || U === "rdo" || U === "tour360") return "canteiro";
if (U === "compras") return "compras";
if (U === "obras" || U === "contratos") return "cadastro";
return "outros";
}
return "outros";
},
previsao13: function (R, S, T) {
var U = z, V;
var W = function () { return { entradas: 0, saidas: 0, nE: 0, nS: 0 }; };
var X = W(), Y = W(), Z = W(), _ = [];
for (V = 0; V < U; V++) { var $ = W(); $.i = V; $.ini = K(T, V * 7); $.fim = K(T, V * 7 + 6); _.push($); }
var aa = K(T, U * 7 - 1);
(F(R) ? R : []).forEach(function (ga) {
var ha;
if (!ga.data) ha = Y;
else if (ga.data < T) ha = X;
else if (ga.data > aa) ha = Z;
else ha = _[Math.min(U - 1, Math.floor(L(T, ga.data) / 7))];
if (ga.tipo === "receita") { ha.entradas += ga.valor; ha.nE++; } else { ha.saidas += ga.valor; ha.nS++; }
});
var ba = C(S) - X.saidas, ca = null, da = null, ea = { entradas: 0, saidas: 0 };
_.forEach(function (ga) {
ga.liquido = ga.entradas - ga.saidas; ba += ga.liquido; ga.posicao = ba;
ea.entradas += ga.entradas; ea.saidas += ga.saidas;
if (ca === null || ba < ca.valor) ca = { valor: ba, semana: ga.i };
if (ba < 0 && da === null) da = ga.i;
});
var fa = ea.entradas > 0 || ea.saidas > 0;
return { semanas: _, vencido: X, semData: Y, depois: Z, saldoInicial: C(S) - X.saidas, saldoHoje: C(S),
entradas: ea.entradas, saidas: ea.saidas, posicaoFinal: ba, minimo: ca, primeiroNegativo: da,
temMovimento: fa, temVencido: X.nE + X.nS > 0,
vazia: !fa, vazioTotal: !fa && X.nE + X.nS === 0 };
},
_topo: function (R, S) {
var T = [], U;
for (U in R) if (D(R, U)) T.push(R[U]);
T.sort(function (V, W) { return W.valor - V.valor; });
return T.slice(0, S);
},
_ultMeses: function (R, S) {
var T = H(R), U = [], V;
for (V = S - 1; V >= 0; V--) U.push(I(new Date(T.getFullYear(), T.getMonth() - V, 1)));
return U;
},
_serieOk: function (R) {
var S = (R || []).filter(function (T) { return T !== null && T !== undefined && isFinite(T); }).length;
return S >= 2 ? R : null;
},
comercial: function (R, S, T) {
var U = C(T) > 0 ? C(T) : 15;
var V = (F(R) ? R : []).filter(function (da) { return !!da && typeof da === "object"; });
var W = [
{ id: "elab", rotulo: "Em elaboração", aberto: true },
{ id: "aprov", rotulo: "Em aprovação interna", aberto: true },
{ id: "pronto", rotulo: "Aprovados, a enviar", aberto: true },
{ id: "envi", rotulo: "Enviados, aguardando resposta", aberto: true },
{ id: "aceit", rotulo: "Aceitos pelo cliente", aberto: false },
{ id: "recus", rotulo: "Recusados pelo cliente", aberto: false }
];
var X = {}, Y = 0, Z = 0, _ = 0, $ = 0, aa = [];
W.forEach(function (da) { X[da.id] = { id: da.id, rotulo: da.rotulo, aberto: da.aberto, n: 0, valor: 0 }; });
var ba = V.map(function (da) {
var ea = C(da.valor), fa = G(da.enviadaEm) ? String(da.enviadaEm).slice(0, 10) : "", ga;
if (fa) {
Z++;
if (da.resposta === "aceita") { ga = "aceit"; _++; }
else if (da.resposta === "recusada") { ga = "recus"; $++; }
else { ga = "envi"; var ha = L(fa, S); if (ha !== null && ha >= U) aa.push({ id: da.id, nome: da.nome, valor: ea, dias: ha }); }
} else if (da.estado === "aprovado") ga = "pronto";
else if (da.estado === "em_aprovacao") ga = "aprov";
else ga = "elab";
X[ga].n++; X[ga].valor += ea; Y += ea;
return { id: da.id, nome: da.nome || "", cliente: da.cliente || "", valor: ea, faixa: ga, rotuloFaixa: X[ga].rotulo, aberto: X[ga].aberto };
});
aa.sort(function (da, ea) { return ea.dias - da.dias; });
var ca = ba.filter(function (da) { return da.aberto; }).sort(function (da, ea) { return ea.valor - da.valor; });
return {
temDado: V.length > 0, total: V.length, carteira: Y, medio: V.length ? Y / V.length : 0,
faixas: W.map(function (da) { return X[da.id]; }),
emAberto: { n: ca.length, valor: ca.reduce(function (da, ea) { return da + ea.valor; }, 0) },
enviadas: Z, aceitas: _, recusadas: $, conversao: Z ? _ / Z * 100 : null,
valorAceito: X.aceit.valor, semResposta: aa, limiteSemResposta: U,
top: ca.slice(0, 5)
};
},
resumo: function (R) {
var S = this, T = [], U = function (ga) { return S.moeda(ga); }, V = R.mostrarDinheiro !== false && R.temFinanceiro !== false;
var W = function (ga, ha, ia) { return ga + " " + (ga === 1 ? ha : ia); };
var X = function (ga, ha, ia, ja) { T.push({ pri: ga, tom: ha, texto: ia, destino: ja || "" }); };
var Y = R.caixa || {}, Z = R.caixa30 || {}, _ = R.vencido || { n: 0, valor: 0 }, $ = C(Z.saldoHoje);
if (V) {
if (_.valor > 0) {
if ($ >= _.valor) {
var aa = $ / _.valor;
X(10, "ok", "Caixa de " + U($) + " cobre " + (aa >= 10 ? String(Math.round(aa)) : N(aa, 1)) + "× o vencido.", "financeiro");
} else if ($ > 0) X(10, "alerta", "Caixa de " + U($) + " cobre só " + Math.round($ / _.valor * 100) + "% do vencido.", "financeiro");
else X(10, "alerta", "Caixa " + ($ < 0 ? "negativo (" + U($) + ")" : "zerado") + " e " + U(_.valor) + " vencidos.", "financeiro");
X(11, "aviso", W(_.n, "conta vencida soma", "contas vencidas somam") + " " + U(_.valor) + ".", "financeiro");
} else if (Z.temDado && C(Z.projetado) < 0) X(9, "alerta", "O caixa projetado fica negativo em 30 dias (" + U(Z.projetado) + ").", "financeiro");
else if (Z.temDado && $ > 0) X(30, "ok", "Caixa de " + U($) + " e nenhuma conta vencida.", "financeiro");
if (Y.custoIncompleto && Y.custoIncompleto.sim) {
X(20, "aviso", Y.custoIncompleto.motivo === "sem-custo" ? "Não há custo pago lançado: a margem real ainda não existe."
: "O custo lançado cobre só " + Math.round(Y.custoIncompleto.razao * 100) + "% do recebido: a margem real ainda não é confiável.", "financeiro");
}
if (R.previsao13 && R.previsao13.primeiroNegativo !== null && R.previsao13.primeiroNegativo !== undefined && !(Z.temDado && C(Z.projetado) < 0))
X(12, "alerta", "O caixa fica negativo na semana " + (R.previsao13.primeiroNegativo + 1) + " da previsão.", "financeiro");
}
var ba = (R.obras && R.obras.todas) || [];
var ca = ba.filter(function (ga) { return ga.status === "andamento" && ga.desvio && ga.desvio.tipo === "atras"; }).sort(function (ga, ha) { return ha.desvio.pontos - ga.desvio.pontos; });
if (ca.length) X(13, ca[0].desvio.tom === "alerta" ? "alerta" : "aviso", ca[0].nome + " está " + ca[0].desvio.pontos + " pontos atrás do calendário" + (ca.length > 1 ? " e mais " + W(ca.length - 1, "obra segue atrasada", "obras seguem atrasadas") : "") + ".", "obras");
var da = ba.filter(function (ga) { return ga.status !== "concluida" && ga.desvio && ga.desvio.tipo === "concluir"; });
if (da.length) X(25, "info", (da.length === 1 ? da[0].nome + " está 100% medida" : W(da.length, "obra está", "obras estão") + " 100% medidas") + ": falta concluir no cadastro.", "obras");
var ea = R.comercial;
if (ea && ea.semResposta && ea.semResposta.length) X(22, "info", W(ea.semResposta.length, "proposta enviada espera", "propostas enviadas esperam") + " resposta há mais de " + ea.limiteSemResposta + " dias.", "comercial");
T.sort(function (ga, ha) { return ga.pri - ha.pri; });
var fa = T.slice(0, 3);
if (!fa.length) fa = [{ pri: 99, tom: "ok", texto: V ? "Nada vencido e nenhuma obra atrás do calendário." : "Nenhuma obra atrás do calendário.", destino: "" }];
return fa;
},
resumoParaIA: function (R) {
var S = function (Y) { return Math.round(C(Y)); };
var T = R.caixa || {}, U = R.caixa30 || {}, V = R.vencido || { n: 0, valor: 0 }, W = R.comercial || {}, X = (R.obras && R.obras.todas) || [];
return {
periodo: R.periodo,
caixa: { hoje: S(U.saldoHoje), projetado30: S(U.projetado), aReceber: S(T.aReceber), aPagar: S(T.aPagar), vencidoValor: S(V.valor), vencidoQtd: V.n,
margemPct: T.margem === null || T.margem === undefined ? null : Math.round(T.margem), custoIncompleto: !!(T.custoIncompleto && T.custoIncompleto.sim) },
obras: { total: X.length, emAndamento: X.filter(function (Y) { return Y.status === "andamento"; }).length,
atrasadas: X.filter(function (Y) { return Y.desvio && Y.desvio.tipo === "atras"; }).length, aConcluir: X.filter(function (Y) { return Y.desvio && Y.desvio.tipo === "concluir" && Y.status !== "concluida"; }).length },
comercial: { carteira: S(W.carteira), ticketMedio: S(W.medio), conversaoPct: W.conversao === null || W.conversao === undefined ? null : Math.round(W.conversao), enviadasSemResposta: (W.semResposta || []).length },
decisoesAbertas: (R.decisoes || []).length
};
},
obraAtiva: function (R) { return !!R && R.status !== "concluida" && R.status !== "cancelada"; },
contarSemOrcamento: function (R) {
var S = this, T = { noRecorte: 0, semOrcamento: 0 };
(R || []).forEach(function (U) {
if (!S.obraAtiva(U)) return;
T.noRecorte++;
if (!U.orcamentoId) T.semOrcamento++;
});
return T;
},
calcular: function (R) {
var S = this;
R = R || {};
var T = G(R.hoje) ? String(R.hoje).slice(0, 10) : null;
if (!T) throw new Error("PainelDados.calcular: falta `hoje` (AAAA-MM-DD)");
var U = D(j, R.periodo) ? R.periodo : "6m";
var V = R.regras || {};
var W = V.realizado || function (uc) { return !uc.status || uc.status === "pago"; };
var X = V.emAberto || function (uc) { return uc.status === "previsto" || uc.status === "pendente" || uc.status === "agendado" || uc.status === "falhou"; };
var Y = V.contratoVivo || function (uc) { return uc.status !== "cancelado" && uc.status !== "rescindido"; };
var Z = V.compraTerminal || function (uc) { return uc === "recebido" || uc === "cancelado" || uc === "concluido"; };
var _ = V.avancoMedido || function () { return null; };
var $ = R.obras || [], aa = R.contratos || [], ba = R.medicoes || [];
var ca = R.financeiro || [], da = R.compras || [], ea = R.rdos || [];
var fa = R.metas || {};
fa = { margem: C(fa.margem) || 15, ppc: C(fa.ppc) || 85, contasDias: C(fa.contasDias) || 7,
prazoReceber: C(fa.prazoReceber) || 7, recebMes: C(fa.recebMes) };
var ga = this.janela(U, T);
var ha = D(k, R.statusObras) ? R.statusObras : "";
var ia = {};
$.forEach(function (uc) { if (uc && uc.id) ia[uc.id] = uc.nome || ""; });
var ja = this._adiadosLimpos(R.adiados, T);
var ka = this.comparacao(U, R.comparar, T);
var la = { rec: 0, pag: 0 }, ma = 0, na = 0;
var oa = { recebido: 0, pago: 0, aReceber: 0, aPagar: 0 };
var pa = { recebido: 0, pago: 0 };
var qa = {}, ra = {}, sa = {}, ta = null, ua = {}, va = {};
var wa = function (uc) { var vc = String(uc.fornecedor || uc.desc || "").replace(/\s+/g, " ").trim(); return vc ? vc : "Sem descrição"; };
var xa = function (uc, vc, wc) { var xc = wa(vc), yc = xc.toLowerCase(); if (!uc[yc]) uc[yc] = { rotulo: xc.length > 38 ? xc.slice(0, 37) + "…" : xc, valor: 0, n: 0 }; uc[yc].valor += wc; uc[yc].n++; };
var ya = {};
var za = { liquido: 0, porMes: {} };
var Aa = [], Ba = [];
var Ca = K(T, fa.contasDias);
var Da = K(T, 7);
var Ea = K(T, 6);
var Fa = {}, Ga = [], Ha = [], Ia = [];
ca.forEach(function (uc) {
if (!uc) return;
var vc = C(uc.valor), wc = uc.tipo;
if (wc !== "receita" && wc !== "despesa") return;
var xc = uc.obraId || "";
if (!ya[xc]) ya[xc] = { rec: 0, custo: 0 };
if (W(uc)) {
if (wc === "receita") ya[xc].rec += vc; else ya[xc].custo += vc;
if (G(uc.data)) {
var yc = String(uc.data).slice(0, 10);
if (ka) {
if (yc >= ka.ini && yc <= ka.fim) { if (wc === "receita") la.rec += vc; else la.pag += vc; }
if (yc <= ka.fim) ma += (wc === "receita" ? vc : -vc);
}
} else na++;
var zc = G(uc.data) ? String(uc.data).slice(0, 7) : null;
if (zc) {
if (!qa[zc]) qa[zc] = { recebido: 0, pago: 0 };
if (wc === "receita") qa[zc].recebido += vc; else qa[zc].pago += vc;
}
if (G(uc.data)) (wc === "receita" ? Ha : Ia).push({ data: uc.data, valor: vc });
if (G(uc.data) && String(uc.data).slice(0, 10) > T) {
var Ac = wc === "receita" ? vc : -vc, Bc = String(uc.data).slice(0, 7);
za.liquido += Ac; za.porMes[Bc] = (za.porMes[Bc] || 0) + Ac;
}
if (S._noIntervalo(uc, ga.ini, ga.fim)) {
if (zc && (!ta || zc < ta)) ta = zc;
if (wc === "receita") oa.recebido += vc;
else {
oa.pago += vc;
if (vc > 0) xa(ua, uc, vc);
var Cc = uc.categoria || "outros";
ra[Cc] = (ra[Cc] || 0) + vc;
sa[xc] = (sa[xc] || 0) + vc;
}
} else if (ga.iniAnterior && S._noIntervalo(uc, ga.iniAnterior, ga.fimAnterior)) {
if (wc === "receita") pa.recebido += vc; else pa.pago += vc;
}
} else if (X(uc)) {
var Dc = String(uc.vencimento || uc.data || "").slice(0, 10);
var Ec = /^\d{4}-\d{2}-\d{2}$/.test(Dc);
if (wc === "receita") oa.aReceber += vc;
else {
oa.aPagar += vc;
if (vc > 0) xa(va, uc, vc);
if (Ec && Dc <= Ca) Aa.push({ valor: vc, vencimento: Dc, vencida: Dc < T, id: uc.id || "", desc: uc.desc || uc.fornecedor || "", obraId: xc });
if (Ec && Dc < T && xc) { if (!Fa[xc]) Fa[xc] = { n: 0, valor: 0 }; Fa[xc].n++; Fa[xc].valor += vc; }
}
if (Ec && Dc >= T && Dc <= Ea) Ga.push({ tipo: wc === "receita" ? "recebimento" : "vencimento", data: Dc, valor: vc, titulo: uc.desc || uc.fornecedor || (wc === "receita" ? "Receita prevista" : "Conta a pagar"), id: uc.id || "", obraId: xc, view: "financeiro" });
Ba.push({ tipo: wc, valor: vc, data: Ec ? Dc : null, origem: "financeiro" });
}
});
oa.resultado = oa.recebido - oa.pago;
oa.margem = (oa.recebido > 0 && oa.pago > 0) ? (oa.resultado / oa.recebido) * 100 : null;
oa.anterior = { recebido: pa.recebido, pago: pa.pago, resultado: pa.recebido - pa.pago, existe: !!ga.iniAnterior && (pa.recebido > 0 || pa.pago > 0) };
oa.delta = {
recebido: this._delta(oa.recebido, pa.recebido),
pago: this._delta(oa.pago, pa.pago),
resultado: (pa.recebido > 0 || pa.pago > 0) && Math.abs(pa.recebido - pa.pago) > 0 ? Math.round((oa.resultado - (pa.recebido - pa.pago)) / Math.abs(pa.recebido - pa.pago) * 100) : null
};
oa.custoIncompleto = this.custoIncompleto(oa.recebido, oa.pago);
var Ja = la.rec - la.pag, Ka = (la.rec > 0 && la.pag > 0) ? Ja / la.rec * 100 : null;
oa.cmp = ka ? { modo: ka.modo, rotulo: ka.rotulo, rotuloPrep: ka.rotuloPrep, rotuloCurto: ka.rotuloCurto, ini: ka.ini, fim: ka.fim, recebido: la.rec, pago: la.pag, resultado: Ja, margem: Ka,
existe: la.rec > 0 || la.pag > 0,
custoIncompleto: this.custoIncompleto(la.rec, la.pag),
delta: { recebido: this.variacao(oa.recebido, la.rec), pago: this.variacao(oa.pago, la.pag), resultado: this.variacao(oa.resultado, Ja),
margemPP: (oa.margem !== null && Ka !== null) ? oa.margem - Ka : null } } : null;
var La = Aa.reduce(function (uc, vc) { return uc + vc.valor; }, 0);
oa.contasVencendo = { n: Aa.length, valor: La, ate: Ca, dias: fa.contasDias,
vencidas: Aa.filter(function (uc) { return uc.vencida; }).length };
var Ma = ba.filter(function (uc) { return uc && uc.status === "aprovada"; });
oa.aprovadoNaoPago = { n: Ma.length, valor: Ma.reduce(function (uc, vc) { return uc + C(vc.valor); }, 0) };
oa.pagoSemReceita = R.pagoSemReceita || null;
var Na = this.meses(U, T, ta);
var Oa = 0;
oa.porMes = Na.map(function (uc) {
var vc = qa[uc] || { recebido: 0, pago: 0 };
var wc = S._mesesAnteriores([uc], "mes")[0], xc = qa[wc] || { recebido: 0, pago: 0 };
var yc = D(qa, wc);
Oa += vc.recebido - vc.pago;
return { mes: uc, recebido: vc.recebido, pago: vc.pago, saldo: Oa,
lucratividade: (vc.recebido > 0 && vc.pago > 0) ? Math.round((vc.recebido - vc.pago) / vc.recebido * 100) : null,
vs: yc ? { mes: wc, recebido: S.variacao(vc.recebido, xc.recebido), pago: S.variacao(vc.pago, xc.pago), resultado: S.variacao(vc.recebido - vc.pago, xc.recebido - xc.pago) } : null };
});
oa.porMesAnterior = null;
if (ga.iniAnterior && Na.length) {
var Pa = 0;
oa.porMesAnterior = this._mesesAnteriores(Na, U).map(function (uc) {
var vc = qa[uc] || { recebido: 0, pago: 0 };
Pa += vc.recebido - vc.pago;
return { mes: uc, recebido: vc.recebido, pago: vc.pago, saldo: Pa };
});
if (!oa.porMesAnterior.some(function (uc) { return uc.recebido > 0 || uc.pago > 0; })) oa.porMesAnterior = null;
}
oa.porMesComp = null;
if (ka && Na.length) {
var Qa = 0;
oa.porMesComp = Na.map(function (uc) {
var vc = parseInt(uc.slice(0, 4), 10), wc = parseInt(uc.slice(5, 7), 10) - ka.nMeses;
while (wc <= 0) { wc += 12; vc--; }
var xc = vc + "-" + ("0" + wc).slice(-2), yc = qa[xc] || { recebido: 0, pago: 0 };
Qa += yc.recebido - yc.pago;
return { mes: xc, recebido: yc.recebido, pago: yc.pago, saldo: Qa };
});
if (!oa.porMesComp.some(function (uc) { return uc.recebido > 0 || uc.pago > 0; })) oa.porMesComp = null;
}
oa.porMes.forEach(function (uc) { uc.incompleto = S.custoIncompleto(uc.recebido, uc.pago).sim; uc.comDado = uc.recebido > 0 || uc.pago > 0; });
var Ra = { recebido: null, pago: null, resultado: null };
oa.porMes.forEach(function (uc) {
if (uc.recebido > 0 && (!Ra.recebido || uc.recebido > Ra.recebido.valor)) Ra.recebido = { mes: uc.mes, valor: uc.recebido };
if (uc.pago > 0 && (!Ra.pago || uc.pago > Ra.pago.valor)) Ra.pago = { mes: uc.mes, valor: uc.pago };
var vc = uc.recebido - uc.pago;
if ((uc.recebido > 0 || uc.pago > 0) && (!Ra.resultado || vc > Ra.resultado.valor)) Ra.resultado = { mes: uc.mes, valor: vc };
});
oa.melhorMes = Ra;
var Sa = [];
for (var Ta in ra) if (D(ra, Ta) && ra[Ta] > 0) Sa.push({ cat: Ta, valor: ra[Ta] });
Sa.sort(function (uc, vc) { return vc.valor - uc.valor; });
Sa.forEach(function (uc) { uc.pct = oa.pago > 0 ? Math.round(uc.valor / oa.pago * 100) : 0; });
var Ua = {};
aa.forEach(function (uc) { if (!uc || !Y(uc)) return; Ua[uc.obraId] = (Ua[uc.obraId] || 0) + C(uc.valor); });
var Va = ba.filter(function (uc) { return uc && (uc.status === "aprovada" || uc.status === "paga"); }).reduce(function (uc, vc) { return uc + C(vc.valor); }, 0);
var Wa = 0, Xa = { n: 0, valor: 0 };
$.forEach(function (uc) { if (Ua[uc.id] > 0) Wa += Ua[uc.id]; else if (C(uc.valor) > 0) { Xa.n++; Xa.valor += C(uc.valor); } });
var Ya = { contratosVivos: Wa, semContrato: Xa, valorContratado: Wa + Xa.valor, faturado: Va, saldoFaturar: Math.max(0, Wa + Xa.valor - Va) };
var Za = R.prevReal || null, _a = {}, $a = null;
if (Za && Za.linhas && Za.linhas.length) {
if (Za.porEtapa) { if ($.length === 1) $a = { previsto: C(Za.prevTot), gasto: C(Za.realTot) }; }
else Za.linhas.forEach(function (uc) { if (uc && uc.rotulo) _a[uc.rotulo] = { previsto: C(uc.previsto), gasto: C(uc.real) }; });
}
var ab = {}, bb = {}, cb = {}, db = {};
ea.forEach(function (uc) { if (uc && uc.obraId && G(uc.data)) { var vc = String(uc.data).slice(0, 10); if (vc <= T && (!ab[uc.obraId] || vc > ab[uc.obraId])) ab[uc.obraId] = vc; } });
ba.forEach(function (uc) {
if (!uc || !uc.obraId) return;
var vc = uc.obraId;
if (uc.status === "pendente") { if (!bb[vc]) bb[vc] = { n: 0, numero: "" }; bb[vc].n++; if (!bb[vc].numero) bb[vc].numero = String(uc.numero || ""); }
if (uc.status === "aprovada" && !uc.dataPgto) { if (!cb[vc]) cb[vc] = { n: 0, valor: 0, numero: "" }; cb[vc].n++; cb[vc].valor += C(uc.valor); if (!cb[vc].numero) cb[vc].numero = String(uc.numero || ""); }
if (uc.status === "aprovada" || uc.status === "paga") db[vc] = (db[vc] || 0) + C(uc.valor);
});
var eb = [], fb = [], gb = 0, hb = 0, ib = 0, jb = [], kb = [];
$.forEach(function (uc) {
if (!uc) return;
var vc = ya[uc.id] || { rec: 0, custo: 0 };
var wc = S.prazo(uc, T);
var xc = _(uc.id);
var yc = xc === null || xc === undefined;
var zc = (wc.temDatas && !yc) ? wc.prazoPct - xc : null;
var Ac = Ua[uc.id] > 0 ? Ua[uc.id] : C(uc.valor);
var Bc = C(uc.areaConstruida);
var Cc = null, Dc = [];
if (uc.status === "andamento") gb++;
if (wc.temDatas) {
if (wc.vencido && !yc && xc >= 100) { Cc = "ok"; Dc.push("entregue-fechar"); }
else if (wc.vencido) Cc = "alerta";
else if (zc !== null && zc >= e) Cc = (wc.dias <= 15 ? "alerta" : "aviso");
else if (wc.dias <= 15 && !yc && xc < 90) Cc = "aviso";
else if (!yc) Cc = "ok";
if (wc.terminoSuspeito) Dc.push("termino-suspeito");
if (yc && (uc.status === "andamento")) Dc.push("sem-percentual");
if (uc.status === "andamento" && wc.dias >= 0 && wc.dias <= 7) kb.push({ id: uc.id, nome: uc.nome || "", dias: wc.dias, avanco: yc ? null : xc });
} else if (!wc.entregue) {
if (uc.status === "andamento") { hb++; Dc.push("sem-datas"); }
else if (uc.status === "planejamento") ib++;
}
if (uc.status === "planejamento" && (vc.rec > 0 || vc.custo > 0)) Dc.push("status-desatualizado");
if (vc.rec > 0 && !(Ua[uc.id] > 0)) Dc.push("recebeu-sem-contrato");
var Ec = $a || _a[uc.nome] || null, Fc = null;
if (Ec && (Ec.previsto > 0 || Ec.gasto > 0)) {
Fc = { previsto: Ec.previsto, gasto: Ec.gasto, consumidoPct: Ec.previsto > 0 ? Math.round(Ec.gasto / Ec.previsto * 100) : null, estourou: Ec.previsto > 0 && Ec.gasto > Ec.previsto };
if (Fc.estourou) Dc.push("estouro");
}
var Gc = { id: uc.id, nome: uc.nome || "", status: uc.status || "", entregue: wc.entregue, prazo: wc, fim: G(uc.termino || uc.previsaoFim) ? String(uc.termino || uc.previsaoFim).slice(0, 10) : "", avanco: yc ? null : xc, defasagem: zc, sinal: Cc,
contratado: Ua[uc.id] > 0 ? Ua[uc.id] : 0, valorObra: C(uc.valor), base: Ac, semContrato: !(Ua[uc.id] > 0),
recebido: vc.rec, custoPago: vc.custo, margem: (vc.rec > 0 && vc.custo > 0) ? (vc.rec - vc.custo) / vc.rec * 100 : null,
custoM2: (vc.custo > 0 && Bc > 0) ? vc.custo / Bc : null, area: Bc, orcado: Fc, avisos: Dc };
Gc.faturado = db[uc.id] || 0;
Gc.avancoFin = Ac > 0 ? Math.max(0, Math.round(vc.rec / Ac * 100)) : null;
Gc.saldoReceber = Ac > 0 ? Math.max(0, Ac - vc.rec) : null;
Gc.ultimoDiario = ab[uc.id] || null;
Gc.diasSemDiario = Gc.ultimoDiario ? L(Gc.ultimoDiario, T) : null;
Gc.vencidas = Fa[uc.id] || { n: 0, valor: 0 };
Gc.medPendente = bb[uc.id] || null;
Gc.medAprovada = cb[uc.id] || null;
Gc.atraso = null;
if (uc.status === "andamento" && wc.temDatas) {
if (wc.vencido && !(Gc.avanco !== null && Gc.avanco >= 100)) Gc.atraso = { tom: "alerta", texto: "Atrasada " + (-wc.dias) + (wc.dias === -1 ? " dia" : " dias") };
else if (zc !== null && zc >= e && !(Gc.avanco !== null && Gc.avanco >= 100)) Gc.atraso = { tom: Cc === "alerta" ? "alerta" : "aviso", texto: zc + " pontos atrás do calendário" };
}
Gc.desvio = S.desvio(Gc);
Gc.custoIncompleto = S.custoIncompleto(vc.rec, vc.custo);
Gc.marco = S.marcoDaObra(Gc);
Gc.orcadoPct = Fc ? Fc.consumidoPct : null;
var Hc = 0, Ic = [];
if (uc.status === "andamento") {
if (Gc.atraso && Gc.atraso.tom === "alerta" && wc.vencido) { Hc += 60 + Math.min(40, Math.floor(-wc.dias / 3)); Ic.push({ cod: "vencida", texto: Gc.atraso.texto }); }
else if (Gc.atraso) { Hc += 30 + (Gc.atraso.tom === "alerta" ? 10 : 0); Ic.push({ cod: "defasagem", texto: Gc.atraso.texto }); }
if (Fc && Fc.estourou) { Hc += 25; Ic.push({ cod: "estouro", texto: "Custo acima do orçado" }); }
if (Gc.vencidas.n > 0) { Hc += 25 + Math.min(15, Gc.vencidas.n); Ic.push({ cod: "vencidas", texto: Gc.vencidas.n + (Gc.vencidas.n === 1 ? " conta vencida" : " contas vencidas") }); }
if (Gc.ultimoDiario === null) { Hc += 12; Ic.push({ cod: "sem-diario", texto: "Sem diário lançado" }); }
else if (Gc.diasSemDiario > g) { Hc += 12 + Math.min(10, Math.floor(Gc.diasSemDiario / 7)); Ic.push({ cod: "sem-diario", texto: "Sem diário há " + Gc.diasSemDiario + " dias" }); }
if (Gc.medPendente) { Hc += 8; Ic.push({ cod: "medicao", texto: "Medição aguarda aprovação" }); }
if (yc && wc.temDatas) Hc += 4;
} else if (Gc.vencidas.n > 0 && uc.status !== "concluida") { Hc += 10; Ic.push({ cod: "vencidas", texto: Gc.vencidas.n + (Gc.vencidas.n === 1 ? " conta vencida" : " contas vencidas") }); }
Gc.atencao = { pontos: Hc, motivos: Ic };
var Jc = vc.rec > 0 || vc.custo > 0 || (wc.temDatas && uc.status === "andamento");
if (Jc && !wc.entregue) eb.push(Gc); else fb.push(Gc);
if (sa[uc.id] > 0) jb.push({ id: uc.id, nome: uc.nome || "", valor: sa[uc.id] });
});
var lb = { andamento: 0, pausada: 1, planejamento: 2, concluida: 3 };
eb.sort(function (uc, vc) {
var wc = D(lb, uc.status) ? lb[uc.status] : 9, xc = D(lb, vc.status) ? lb[vc.status] : 9;
if (wc !== xc) return wc - xc;
var yc = uc.prazo.dias === null ? 1e9 : uc.prazo.dias, zc = vc.prazo.dias === null ? 1e9 : vc.prazo.dias;
if (yc !== zc) return yc - zc;
return vc.base - uc.base;
});
fb.sort(function (uc, vc) { return uc.nome.localeCompare(vc.nome); });
jb.sort(function (uc, vc) { return vc.valor - uc.valor; });
var mb = sa[""] || 0;
var nb = function (uc) { return !ha || uc.status === ha; };
var ob = eb.filter(nb), pb = fb.filter(nb);
Ma.forEach(function (uc) {
var vc = G(uc.data) ? String(uc.data).slice(0, 10) : (G(uc.periodoFim) ? String(uc.periodoFim).slice(0, 10) : null);
Ba.push({ tipo: "receita", valor: C(uc.valor), data: vc ? K(vc, fa.prazoReceber) : null, origem: "boletim" });
});
var qb = [0, 1, 2, 3].map(function (uc) { return { ini: K(T, uc * 7 + (uc ? 1 : 0)), fim: K(T, uc === 3 ? 30 : (uc + 1) * 7), entradas: 0, saidas: 0, nEntradas: 0, nSaidas: 0 }; });
var rb = { entradas: 0, saidas: 0, n: 0 }, sb = { entradas: 0, saidas: 0, n: 0 }, tb = { entradas: 0, saidas: 0, n: 0 };
Ba.forEach(function (uc) {
var vc;
if (!uc.data) vc = sb;
else if (uc.data < T) vc = rb;
else if (uc.data > K(T, 30)) vc = tb;
else vc = qb.filter(function (wc) { return uc.data >= wc.ini && uc.data <= wc.fim; })[0] || tb;
if (uc.tipo === "receita") { vc.entradas += uc.valor; if (vc.nEntradas !== undefined) vc.nEntradas++; }
else { vc.saidas += uc.valor; if (vc.nSaidas !== undefined) vc.nSaidas++; }
if (vc === sb || vc === rb || vc === tb) vc.n++;
});
var ub = 0;
qb.forEach(function (uc, vc) {
ub += uc.entradas - uc.saidas; uc.liquido = ub;
uc.vs = vc === 0 ? null : { entradas: S.variacao(uc.entradas, qb[vc - 1].entradas), saidas: S.variacao(uc.saidas, qb[vc - 1].saidas) };
});
var vb = { semanas: qb, atrasadas: rb, semData: sb, depois: tb,
entradas: qb.reduce(function (uc, vc) { return uc + vc.entradas; }, 0), saidas: qb.reduce(function (uc, vc) { return uc + vc.saidas; }, 0),
temDado: Ba.length > 0 };
var wb = 0, xb;
for (xb in ya) if (D(ya, xb)) wb += ya[xb].rec - ya[xb].custo;
wb -= za.liquido;
var yb = { saldoHoje: wb, entradas: vb.entradas, saidas: vb.saidas, atrasadasSaidas: rb.saidas, atrasadasEntradas: rb.entradas,
semData: sb, depois: tb, temDado: vb.temDado || wb !== 0 };
yb.projetado = wb + vb.entradas - vb.saidas - rb.saidas;
var zb = Aa.filter(function (uc) { return uc.vencimento <= Da; });
var Ab = Ba.filter(function (uc) { return uc.tipo === "receita" && uc.data && uc.data >= T && uc.data <= Da; });
var Bb = ba.filter(function (uc) { return uc && uc.status === "pendente"; });
var Cb = {
ate: Da,
contas: { n: zb.length, valor: zb.reduce(function (uc, vc) { return uc + vc.valor; }, 0), vencidas: zb.filter(function (uc) { return uc.vencida; }).length },
receber: { n: Ab.length, valor: Ab.reduce(function (uc, vc) { return uc + vc.valor; }, 0) },
entregas: kb.sort(function (uc, vc) { return uc.dias - vc.dias; }),
medicoesAAprovar: Bb.length,
tarefasAtrasadas: (R.tarefas && R.tarefas.atrasadas) || 0,
vazia: !zb.length && !Ab.length && !kb.length && !Bb.length && !((R.tarefas && R.tarefas.atrasadas) || 0)
};
var Db = [];
var Eb = {};
Ga.forEach(function (uc) { Db.push(uc); });
kb.forEach(function (uc) { Db.push({ tipo: "entrega", data: K(T, uc.dias), titulo: uc.nome, detalhe: uc.avanco === null ? "" : uc.avanco + "% medido", obraId: uc.id, view: "cronobra" }); });
Ma.forEach(function (uc) {
var vc = G(uc.data) ? String(uc.data).slice(0, 10) : (G(uc.periodoFim) ? String(uc.periodoFim).slice(0, 10) : null);
var wc = vc ? K(vc, fa.prazoReceber) : null;
if (wc && wc >= T && wc <= Ea) Db.push({ tipo: "recebimento", data: wc, valor: C(uc.valor), titulo: "Boletim " + (uc.numero || "") + " aprovado", detalhe: "pagamento previsto", obraId: uc.obraId || "", view: "medicoes", id: uc.id || "" });
});
Bb.forEach(function (uc) {
var vc = G(uc.periodoFim) ? String(uc.periodoFim).slice(0, 10) : null;
if (vc && vc >= T && vc <= Ea) Db.push({ tipo: "medicao", data: vc, valor: C(uc.valor), titulo: "Fecha a medição " + (uc.numero || ""), detalhe: "aguarda aprovação", obraId: uc.obraId || "", view: "medicoes", id: uc.id || "" });
});
da.forEach(function (uc) {
if (!uc || Z(uc.status)) return;
var vc = (uc.confirmacao && G(uc.confirmacao.dataEntrega)) ? String(uc.confirmacao.dataEntrega).slice(0, 10) : (G(uc.previsaoEntrega) ? String(uc.previsaoEntrega).slice(0, 10) : null);
if (vc && vc >= T && vc <= Ea) Db.push({ tipo: "compra", data: vc, titulo: "Entrega" + (uc.fornecedorNome ? " de " + uc.fornecedorNome : " de material"), detalhe: uc.numero ? "pedido " + uc.numero : "", obraId: uc.obraId || "", view: "compras", id: uc.id || "" });
});
var Fb = 0;
(F(R.tarefasLista) ? R.tarefasLista : []).forEach(function (uc) {
if (!uc || !G(uc.prazo) || uc.status === "feita" || uc.status === "cancelada") return;
var vc = String(uc.prazo).slice(0, 10);
if (vc < T) Fb++;
else if (vc <= Ea) Db.push({ tipo: "tarefa", data: vc, titulo: uc.titulo || uc.descricao || "Tarefa", obraId: uc.obraId || "", view: "tarefas", id: uc.id || "" });
});
var Gb = { vencimento: 0, entrega: 1, medicao: 2, recebimento: 3, compra: 4, tarefa: 5 };
var Hb = [];
for (var Ib = 0; Ib < 7; Ib++) {
var Jb = K(T, Ib);
var Kb = Db.filter(function (uc) { return uc.data === Jb; }).map(function (uc) {
return { tipo: uc.tipo, titulo: String(uc.titulo || ""), detalhe: String(uc.detalhe || ""), valor: uc.valor === undefined ? null : uc.valor, obraId: uc.obraId || "", obraNome: uc.obraId && D(ia, uc.obraId) ? ia[uc.obraId] : "", view: uc.view || "", id: uc.id || "" };
});
Kb.sort(function (uc, vc) { var wc = D(Gb, uc.tipo) ? Gb[uc.tipo] : 9, xc = D(Gb, vc.tipo) ? Gb[vc.tipo] : 9; if (wc !== xc) return wc - xc; return C(vc.valor) - C(uc.valor); });
Hb.push({ data: Jb, hoje: Ib === 0, eventos: Kb });
}
var Lb = { n: Aa.filter(function (uc) { return uc.vencida; }).length, valor: Aa.filter(function (uc) { return uc.vencida; }).reduce(function (uc, vc) { return uc + vc.valor; }, 0) };
var Mb = Hb.reduce(function (uc, vc) { return uc + vc.eventos.length; }, 0);
Cb.dias = Hb; Cb.atrasados = { contas: Lb, tarefas: Fb || ((R.tarefas && R.tarefas.atrasadas) || 0), medicoes: 0 }; Cb.totalEventos = Mb;
var Nb = [];
function Ob(uc) { Nb.push(uc); }
eb.forEach(function (uc) {
if (uc.status !== "andamento" || !uc.prazo.temDatas) return;
if (uc.avanco === null) { Ob({ codigo: "sem-percentual", tema: "prazo", gravidade: 1, unidade: "dias", valor: uc.prazo.dias, obraId: uc.id, obraNome: uc.nome, prazoPct: uc.prazo.prazoPct, acao: { tipo: "view", valor: "medicoes" } }); return; }
if (uc.prazo.vencido && uc.avanco >= 100) Ob({ codigo: "concluir", tema: "prazo", gravidade: 1, unidade: "dias", valor: -uc.prazo.dias, obraId: uc.id, obraNome: uc.nome, acao: { tipo: "view", valor: "obras" } });
else if (uc.prazo.vencido) Ob({ codigo: "vencido", tema: "prazo", gravidade: 3, unidade: "dias", valor: -uc.prazo.dias, obraId: uc.id, obraNome: uc.nome, avanco: uc.avanco, acao: { tipo: "view", valor: "cronobra" } });
else if (uc.defasagem !== null && uc.defasagem >= e) Ob({ codigo: "defasagem", tema: "prazo", gravidade: uc.prazo.dias <= 15 ? 3 : 2, unidade: "dias", valor: uc.prazo.dias, obraId: uc.id, obraNome: uc.nome, prazoPct: uc.prazo.prazoPct, avanco: uc.avanco, defasagem: uc.defasagem, acao: { tipo: "view", valor: "cronobra" } });
else if (uc.prazo.dias <= 15 && uc.avanco < 90) Ob({ codigo: "entrega-proxima", tema: "prazo", gravidade: 2, unidade: "dias", valor: uc.prazo.dias, obraId: uc.id, obraNome: uc.nome, avanco: uc.avanco, acao: { tipo: "view", valor: "cronobra" } });
});
if (Za && Za.linhas) Za.linhas.filter(function (uc) { return uc.estourou; }).forEach(function (uc) {
Ob({ codigo: "estouro", tema: "orcamento", gravidade: 3, unidade: "R$", valor: C(uc.real) - C(uc.previsto), obraNome: uc.rotulo, previsto: C(uc.previsto), real: C(uc.real), acao: { tipo: "view", valor: "previstoreal" } });
});
var Pb = Aa.slice().sort(function (uc, vc) { return uc.vencimento < vc.vencimento ? -1 : (uc.vencimento > vc.vencimento ? 1 : 0); }).slice(0, 4)
.map(function (uc) { return { id: uc.id, rotulo: uc.desc || "Conta a pagar", sub: (uc.vencida ? "vencida em " : "vence em ") + uc.vencimento.slice(8, 10) + "/" + uc.vencimento.slice(5, 7), valor: uc.valor, obraNome: uc.obraId && D(ia, uc.obraId) ? ia[uc.obraId] : "" }; })
.filter(function (uc) { return !!uc.id; });
if (Aa.length) Ob({ codigo: "contas", gravidade: oa.contasVencendo.vencidas ? 3 : 2, unidade: "R$", valor: La, n: Aa.length, vencidas: oa.contasVencendo.vencidas, ate: Ca, dias: oa.contasVencendo.dias, itens: Pb, itensAcao: "abrir-lancamento", acao: { tipo: "view", valor: "financeiro" } });
var Qb = R.mostrarDinheiro !== false;
var Rb = function (uc) { return { id: uc.id || "", rotulo: "Medição " + (uc.numero || "") + (uc.obraId && D(ia, uc.obraId) ? " · " + ia[uc.obraId] : ""), sub: "", valor: Qb ? C(uc.valor) : null, obraNome: "" }; };
if (Bb.length) Ob({ codigo: "medicoes-aprovar", gravidade: 2, unidade: Qb ? "R$" : "un", valor: Qb ? Bb.reduce(function (uc, vc) { return uc + C(vc.valor); }, 0) : Bb.length, n: Bb.length, itens: Bb.slice(0, 4).map(Rb).filter(function (uc) { return !!uc.id; }), itensAcao: "aprovar-medicao", acao: { tipo: "view", valor: "medicoes" } });
var Sb = R.reconciliacao || null;
if (Sb && Sb.itens) Sb.itens.forEach(function (uc) {
var vc = { codigo: "reconciliacao", gravidade: uc.gravidade >= 3 ? 3 : 2, unidade: "R$", valor: C(uc.valor), titulo: uc.titulo, detalhe: uc.detalhe, porque: uc.porque, acaoTexto: uc.acao, docId: uc.docId || uc.id || "", acao: { tipo: "view", valor: uc.view } };
if (uc.tipo === "medicao-sem-recebimento" && uc.docId && Qb) {
var wc = ba.filter(function (xc) { return xc && xc.id === uc.docId && xc.status === "aprovada" && !xc.dataPgto; })[0];
if (wc) { vc.itens = [Rb(wc)]; vc.itensAcao = "pagar-medicao"; vc.n = 1; }
}
Ob(vc);
});
if (Qb && !Sb && Ma.length) Ob({ codigo: "aprovado-nao-pago", gravidade: 2, unidade: "R$", valor: oa.aprovadoNaoPago.valor, n: Ma.length, itens: Ma.filter(function (uc) { return !uc.dataPgto; }).slice(0, 4).map(Rb).filter(function (uc) { return !!uc.id; }), itensAcao: "pagar-medicao", acao: { tipo: "view", valor: "medicoes" } });
(R.atencao || []).forEach(function (uc) {
var vc = C(uc.valor);
var wc = uc.obraId && D(ia, uc.obraId) ? ia[uc.obraId] : "";
Ob({ codigo: "atencao", tema: /t[eé]rmino|prazo/i.test(String(uc.titulo || "")) ? "prazo" : "", gravidade: uc.gravidade >= 3 ? 3 : (uc.gravidade === 2 ? 2 : 1),
unidade: vc >= 100 ? "R$" : "", valor: vc >= 100 ? vc : 0, valorMiudo: (vc > 0 && vc < 100) ? vc : 0, tag: S._tag(wc, uc.modulo), obraId: uc.obraId || null, obraNome: wc,
titulo: uc.titulo, detalhe: uc.detalhe, porque: uc.porque, acaoTexto: uc.acao, modulo: uc.modulo,
acao: uc.gacao ? { tipo: "gacao", valor: uc.gacao } : uc.acaoGestao ? { tipo: "acaoGestao", valor: uc.acaoGestao, id: uc.acaoId || "" } : uc.acaoBotao ? { tipo: "acaoBotao", valor: uc.acaoBotao } : { tipo: "view", valor: uc.view || "dashboard" } });
});
var Tb = 0;
((R.avisos && R.avisos.grupos) || []).forEach(function (uc) {
if (!uc || !uc.itens || !uc.itens.length) return;
Tb += uc.itens.length;
if (uc.tipo === "medicao-aprovar") return;
var vc = (uc.itens[0] && uc.itens[0].view) || "dashboard";
Ob({ codigo: "aviso", avisoTipo: uc.tipo, gravidade: uc.prioridade === 1 ? 2 : 1, unidade: "un", valor: uc.itens.length, titulo: uc.rotulo,
detalhe: uc.itens.slice(0, 3).map(function (wc) { return wc.titulo; }).join("; ") + (uc.itens.length > 3 ? "; …" : ""),
acao: uc.acao ? { tipo: "acaoGestao", valor: uc.acao.valor, id: uc.acao.id } : { tipo: "view", valor: vc } });
});
eb.concat(fb).forEach(function (uc) {
if (uc.avisos.indexOf("status-desatualizado") > -1) Ob({ codigo: "status-desatualizado", gravidade: 1, unidade: "R$", valor: Math.max(uc.recebido, uc.custoPago), obraId: uc.id, obraNome: uc.nome, acao: { tipo: "view", valor: "obras" } });
if (uc.avisos.indexOf("termino-suspeito") > -1) Ob({ codigo: "termino-suspeito", gravidade: 1, unidade: "dias", valor: uc.prazo.dias, obraId: uc.id, obraNome: uc.nome, acao: { tipo: "view", valor: "obras" } });
if (uc.avisos.indexOf("recebeu-sem-contrato") > -1) Ob({ codigo: "sem-contrato", gravidade: 1, unidade: "R$", valor: uc.recebido, obraId: uc.id, obraNome: uc.nome, acao: { tipo: "view", valor: "contratos" } });
});
if (hb) Ob({ codigo: "sem-datas", gravidade: 1, unidade: "un", valor: hb, acao: { tipo: "view", valor: "obras" } });
var Ub = {};
Nb.forEach(function (uc) { if (uc.obraId && uc.tema && uc.codigo !== "atencao") Ub[uc.obraId + "|" + uc.tema] = uc; });
Nb = Nb.filter(function (uc) {
if (uc.codigo !== "atencao" || !uc.obraId || !uc.tema) return true;
var vc = Ub[uc.obraId + "|" + uc.tema];
if (!vc) return true;
if (uc.gravidade > vc.gravidade) vc.gravidade = uc.gravidade;
if (uc.porque) vc.porque = uc.porque;
if (uc.acaoTexto) vc.acaoTexto = uc.acaoTexto;
vc.fundido = (vc.fundido || 0) + 1;
return false;
});
Nb.forEach(function (uc) {
if (!uc.tag) uc.tag = S._tag(uc.obraNome, uc.modulo);
uc.grupo = S._grupoDe(uc);
uc.chave = S.chaveDecisao(uc);
uc.adiadoAte = D(ja, uc.chave) ? ja[uc.chave] : null;
});
Nb.sort(function (uc, vc) {
if (vc.gravidade !== uc.gravidade) return vc.gravidade - uc.gravidade;
var wc = uc.unidade === "R$" ? uc.valor : 0, xc = vc.unidade === "R$" ? vc.valor : 0;
if (xc !== wc) return xc - wc;
var yc = uc.unidade === "dias" ? uc.valor : 1e9, zc = vc.unidade === "dias" ? vc.valor : 1e9;
return yc - zc;
});
var Vb = Nb.filter(function (uc) { return !uc.adiadoAte; }), Wb = Nb.filter(function (uc) { return !!uc.adiadoAte; });
var Xb = A.map(function (uc) {
var vc = Vb.filter(function (wc) { return wc.grupo === uc.id; });
return { id: uc.id, nome: uc.nome, aberto: uc.aberto, itens: vc, emJogo: vc.reduce(function (wc, xc) { return wc + (xc.unidade === "R$" ? xc.valor : 0); }, 0) };
}).filter(function (uc) { return uc.itens.length; });
var Yb = Vb.reduce(function (uc, vc) { return uc + (vc.unidade === "R$" ? vc.valor : 0); }, 0);
var Zb = da.filter(function (uc) { return uc && !Z(uc.status); }).length;
var _b = { medicoesAAprovar: Bb.length, aprovadasSemPgto: oa.aprovadoNaoPago, comprasAbertas: Zb, rdos: ea.length,
m2: R.m2 || null, retencao: C(R.retencao), lp: R.lp || null, tarefas: R.tarefas || null, pendentes: R.pendentes || null };
var $b = {
margem: { valor: oa.margem, meta: fa.margem, atingido: oa.margem === null ? null : Math.max(0, Math.min(1.5, oa.margem / fa.margem)) },
ppc: { valor: (R.lp && R.lp.ppc != null) ? Math.round(R.lp.ppc * 100) : null, meta: fa.ppc, atingido: (R.lp && R.lp.ppc != null) ? Math.max(0, Math.min(1.5, (R.lp.ppc * 100) / fa.ppc)) : null },
recebimento: (fa.recebMes > 0 && ga.meses) ? { valor: oa.recebido, meta: fa.recebMes * ga.meses, metaMes: fa.recebMes, meses: ga.meses, atingido: Math.max(0, Math.min(1.5, oa.recebido / (fa.recebMes * ga.meses))) } : null
};
var ac = this.previsao13(Ba, wb, T);
var bc = Lb;
var cc = R.mostrarDinheiro !== false;
var dc = cc && ca.length > 0;
var ec = this._ultMeses(T, 12);
var fc = 0;
for (var gc in qa) if (D(qa, gc) && gc < ec[0]) fc += qa[gc].recebido - qa[gc].pago;
var hc = fc;
var ic = ec.map(function (uc) { var vc = qa[uc] || { recebido: 0, pago: 0 }; hc += vc.recebido - vc.pago - (za.porMes[uc] || 0); return hc; });
var jc = ec.map(function (uc) { var vc = qa[uc]; return (vc && vc.recebido > 0 && vc.pago > 0) ? (vc.recebido - vc.pago) / vc.recebido * 100 : null; });
var kc = ec.some(function (uc) { return D(qa, uc); }) || fc !== 0;
var lc = ac.semanas.slice(0, 12);
var mc = function (uc, vc, wc) { return uc ? { pct: uc.pct, dir: uc.dir, texto: uc.texto, bom: vc, rotulo: wc } : null; };
var nc = (ka && na === 0 && ma !== 0) ? mc(this.variacao(wb, ma), "alta", "vs. " + ka.rotuloCurto) : null;
var oc = pc(yb.projetado, wb);
if (oc && oc.dir === "igual") oc = null;
function pc(uc, vc) { return vc !== 0 ? mc(S.variacao(uc, vc), "alta", "vs. caixa de hoje") : null; }
var qc = (oa.cmp && oa.cmp.delta.margemPP !== null) ? { pct: oa.cmp.delta.margemPP, pp: true, dir: oa.cmp.delta.margemPP > 0.5 ? "alta" : (oa.cmp.delta.margemPP < -0.5 ? "baixa" : "igual"), bom: "alta", rotulo: "vs. " + ka.rotuloCurto } : null;
var rc = [
{ id: "caixaHoje", rotulo: "Caixa hoje", valor: wb, tom: wb < 0 ? "neg" : "", delta: nc, spark: kc ? this._serieOk(ic) : null, sparkRotulo: "saldo no fim de cada mês, 12 meses", ir: "financeiro",
ajuda: "Recebido menos pago desde o início, no recorte, até hoje. Lançamento já pago com data futura só entra quando a data chegar." },
{ id: "projetado", rotulo: "Caixa em 30 dias", valor: yb.projetado, tom: yb.projetado < 0 ? "neg" : "", delta: oc, sub: bc.valor > 0 ? "já desconta " + this.moeda(bc.valor) + " vencidos" : "", spark: ac.temMovimento ? this._serieOk(lc.map(function (uc) { return uc.posicao; })) : null, sparkRotulo: "posição semanal prevista, 12 semanas", ir: "financeiro",
ajuda: "Caixa de hoje + o que entra em 30 dias − o que vence em 30 dias − o que já venceu a pagar. Receita atrasada não entra." },
{ id: "aReceber", rotulo: "A receber", valor: oa.aReceber, tom: "", delta: null, sub: (Ma.length && oa.aprovadoNaoPago.valor > 0) ? "+ " + this.moeda(oa.aprovadoNaoPago.valor) + " em boletins aprovados sem pagamento" : "lançado no Financeiro",
spark: ac.temMovimento ? this._serieOk(lc.map(function (uc) { return uc.entradas; })) : null, sparkRotulo: "entradas previstas por semana, 12 semanas", ir: "financeiro",
ajuda: "Receitas em aberto no Financeiro. Boletim aprovado e ainda não pago aparece à parte, no complemento: não é somado." },
{ id: "aPagar", rotulo: "A pagar", valor: oa.aPagar, tom: "", delta: null, vencido: bc.valor > 0 ? { valor: bc.valor, n: bc.n } : null, sub: bc.valor > 0 ? "" : "nada vencido",
spark: ac.temMovimento ? this._serieOk(lc.map(function (uc) { return uc.saidas; })) : null, sparkRotulo: "vencimentos por semana, 12 semanas", ir: "financeiro",
ajuda: "Todas as despesas em aberto. O vencido é a parte que já passou da data." },
{ id: "margem", rotulo: "Margem real", valor: oa.margem, tom: "", delta: qc, custoIncompleto: oa.custoIncompleto, meta: fa.margem,
sub: oa.margem === null ? (oa.recebido > 0 ? "sem custo pago no período" : "sem receita no período") : "meta " + N(fa.margem, 0) + "%",
spark: this._serieOk(jc), sparkRotulo: "margem de caixa por mês, só meses com receita e custo", ir: "financeiro",
ajuda: "Resultado de caixa ÷ recebido, no período. Com o custo lançado abaixo de 15% do recebido o número não é margem de verdade: aparece esmaecido, com o selo." },
{ id: "saldoFaturar", rotulo: "Saldo a faturar", valor: Ya.saldoFaturar, tom: "", delta: null, sub: "contratado " + this.moeda(Ya.valorContratado) + " − medido " + this.moeda(Ya.faturado), spark: null, ir: "medicoes",
ajuda: "Contratado menos o que já foi medido. Acumulado, não do período." }
];
var sc = this.comercial(R.comercial && R.comercial.orcamentos, T, 15);
var tc = {
hoje: T, periodo: U, janela: ga, filtrado: !!(R.obraIds && R.obraIds.length),
mostrarDinheiro: cc, temFinanceiro: dc,
caixa: oa, comparacao: oa.cmp,
decisoes: Vb, decisoesAdiadas: Wb, grupos: Xb, emJogo: Yb, avisosDoSino: Tb,
obras: { comMovimento: ob, semMovimento: pb, todas: eb.concat(fb), total: $.length, emAndamento: gb, filtroStatus: ha,
ocultasPeloStatus: (eb.length - ob.length) + (fb.length - pb.length), semDatasAndamento: hb, semDatasPlanejamento: ib },
categorias: Sa, porObra: jb.slice(0, 10), semObraPeriodo: mb,
topFornecedores: { pagas: this._topo(ua, 10), abertas: this._topo(va, 10) },
topFaturamento: eb.concat(fb).filter(function (uc) { return uc.recebido > 0; }).map(function (uc) { return { id: uc.id, nome: uc.nome, valor: uc.recebido, status: uc.status }; }).sort(function (uc, vc) { return vc.valor - uc.valor; }).slice(0, 10),
contratos: Ya, operacao: _b, metas: $b, previsao30: vb, caixa30: yb, agenda: Cb,
previsao13: ac, vencido: bc, kpis: rc, comercial: sc,
spark: { recebido: this.sparkline(T, Ha), pago: this.sparkline(T, Ia), obrasComDiario: this.sparkline(T, (function () { var uc = {}, vc = []; ea.forEach(function (wc) { if (!wc || !wc.obraId || !G(wc.data)) return; var xc = String(wc.data).slice(0, 10) + "|" + wc.obraId; if (uc[xc]) return; uc[xc] = 1; vc.push({ data: wc.data, valor: 1 }); }); return vc; })()) },
prevReal: Za
};
tc.resumo = this.resumo(tc);
return tc;
}
};
a.PainelDados = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : this);
