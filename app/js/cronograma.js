/*RA:48caefb570527afaa9d1be5e4878f760:50b4b49ae0981433461e58679a1b60b0*/
(function (a) {
"use strict";
function b(s) {
if (typeof s === "number") return isFinite(s) ? s : 0;
if (s == null) return 0;
var t = String(s).trim();
if (!t) return 0;
t = t.replace(/[^0-9.,\-]/g, "");
if (!t) return 0;
var u = t.indexOf(",") > -1, v = t.indexOf(".") > -1;
if (u && v) {
if (t.lastIndexOf(",") > t.lastIndexOf(".")) t = t.replace(/\./g, "").replace(",", ".");
else t = t.replace(/,/g, "");
} else if (u) {
t = (t.match(/,/g) || []).length > 1 ? t.replace(/,/g, "") : t.replace(",", ".");
} else if (v && (t.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
else { var w = t.lastIndexOf("."); t = t.slice(0, w).replace(/\./g, "") + "." + t.slice(w + 1); }
} else if (v && /^-?\d{1,3}(\.\d{3})+$/.test(t) && !/^-?0\./.test(t)) {
t = t.replace(/\./g, "");
}
var x = parseFloat(t);
return isFinite(x) ? x : 0;
}
function c(s) { return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function d(s) { return Array.isArray(s) ? s : []; }
function e(s, t) { return !!s && typeof s === "object" && Object.prototype.hasOwnProperty.call(s, t); }
function f(s) { return new Date(s.getFullYear(), s.getMonth(), s.getDate()).getTime(); }
function g(s) { return !!s && typeof s === "object" && !Array.isArray(s); }
function h(s, t) { var u = g(s) ? s[t] : null; return g(u) ? u : null; }
function i(s) { if (!g(s)) return false; for (var t in s) if (e(s, t)) return true; return false; }
function j(s) { var t = {}; for (var u in s) if (e(s, u)) t[u] = s[u]; return t; }
function k(s) {
var t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? "" : s).slice(0, 10));
if (!t) return null;
var u = new Date(+t[1], +t[2] - 1, +t[3]);
return (u.getFullYear() === +t[1] && u.getMonth() === +t[2] - 1 && u.getDate() === +t[3]) ? u.getTime() : null;
}
function l(s, t) { var u = new Date(s); return new Date(u.getFullYear(), u.getMonth(), u.getDate() + t).getTime(); }
function m(s) { var t = new Date(s); return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
function n(s) { var t = new Date(s); return ("0" + t.getDate()).slice(-2) + "/" + ("0" + (t.getMonth() + 1)).slice(-2) + "/" + t.getFullYear(); }
function o(s, t) { return s == null ? t : (t == null ? s : Math.max(s, t)); }
function p(s, t) { return s == null ? t : (t == null ? s : Math.min(s, t)); }
var q = [
{ id: "preliminares", nome: "Preliminares/Canteiro", cor: "#64748b", prod: 20, kw: ["barracao", "tapume", "placa de obra", "ligacao provis", "mobiliz", "administ", "canteiro", "limpeza do terreno", "locacao de obra", "gabarito"] },
{ id: "demolicao", nome: "Demolição/Remoção", cor: "#9ca3af", prod: 22, kw: ["demolic", "remoc", "remoç", "retirada", "demol"] },
{ id: "terraplenagem", nome: "Movimento de terra", cor: "#a16207", prod: 28, kw: ["escava", "aterro", "reaterro", "terraplen", "bota-fora", "bota fora", "compactac", "apiloamento"] },
{ id: "fundacao", nome: "Fundação", cor: "#7c3aed", prod: 6, kw: ["fundac", "sapata", "estaca", "baldrame", "broca", "tubulao", "tubulão", "coroamento", "radier", "viga baldrame"] },
{ id: "estrutura", nome: "Estrutura/Concreto", cor: "#2563eb", prod: 9, kw: ["concreto", "pilar", "viga", "laje", "forma", "fôrma", "armadura", "aco ca", "aço ca", "armacao", "ferragem", "escoramento"] },
{ id: "alvenaria", nome: "Alvenaria", cor: "#dc2626", prod: 14, kw: ["alvenaria", "parede", "bloco ceram", "bloco de concreto", "tijolo", "vedacao", "vedação", "mureta", "muro"] },
{ id: "cobertura", nome: "Cobertura", cor: "#0891b2", prod: 24, kw: ["cobertura", "telha", "telhado", "madeiramento", "trama", "cumeeira", "rufo", "calha"] },
{ id: "impermeabilizacao", nome: "Impermeabilização", cor: "#0d9488", prod: 20, kw: ["impermeabiliz", "manta asf", "membrana", "asfaltic", "asfáltic"] },
{ id: "instalacoes", nome: "Instalações", cor: "#ca8a04", prod: 16, kw: ["instalac", "eletric", "elétric", "hidraul", "hidrául", "tubo", "eletrod", "fio", "cabo", "tomada", "ponto de", "esgoto", "agua fria", "água fria", "dreno", "quadro de", "disjuntor", "luminaria", "luminária"] },
{ id: "revestimento", nome: "Revestimentos", cor: "#16a34a", prod: 16, kw: ["revestiment", "reboco", "emboco", "emboço", "chapisco", "massa unica", "massa única", "ceramic", "cerâmic", "porcelanato", "azulejo", "piso", "contrapiso", "regulariz", "rodape", "rodapé", "soleira"] },
{ id: "esquadrias", nome: "Esquadrias", cor: "#db2777", prod: 6, kw: ["porta", "janela", "esquadria", "caixilho", "vidro", "batente", "fechadura", "portao", "portão", "guarda-corpo", "corrimao", "corrimão"] },
{ id: "loucas", nome: "Louças/Metais", cor: "#8b5cf6", prod: 8, kw: ["louca", "louça", "bacia", "lavator", "lavató", "metais", "torneira", "registro", "sifao", "sifão", "valvula", "válvula", "cuba", "pia", "tanque", "ducha", "chuveiro"] },
{ id: "pintura", nome: "Pintura", cor: "#f59e0b", prod: 34, kw: ["pintura", "tinta", "textura", "massa corrida", "selador", "verniz", "esmalte", "latex", "látex", "fundo prepar"] },
{ id: "limpeza", nome: "Limpeza final", cor: "#22c55e", prod: 60, kw: ["limpeza final", "limpeza geral", "limpeza permanente", "entrega da obra"] }
];
var r = {
CATS: q,
DEFAULTS: {
equipes: 1, diasUteisSemana: 5, custoDiaEquipe: 700, paralelismo: 0.15, dataInicio: null,
descontarFeriados: true, feriadosFacultativos: true, feriadosExtras: null,
opcionaisNoPrazo: true
},
classificar: function (s) {
var t = c(s), u = null, v = Infinity, w = 0;
for (var x = 0; x < q.length; x++) {
var y = q[x];
for (var z = 0; z < y.kw.length; z++) {
var A = y.kw[z], B = t.indexOf(A);
if (B === -1) continue;
if (B < v || (B === v && A.length > w)) {
u = y; v = B; w = A.length;
}
}
}
return u;
},
cat: function (s) { for (var t = 0; t < q.length; t++) if (q[t].id === s) return q[t]; return { id: "outros", nome: "Outros", cor: "#94a3b8", prod: 12 }; },
estimarItem: function (s, t) {
var u = this.classificar(s.descricao);
var v = b(s.quantidade), w;
if (u && u.prod && v > 0 && !/^(vb|verba|%)$/i.test(String(s.unidade || "").trim())) {
w = v / u.prod;
} else {
var x = b(s.custoMO) * v;
if (!x) x = b(s.custoUnitario) * v * 0.35;
w = x / (t.custoDiaEquipe || 700);
}
return { equipeDias: w, categoria: u ? u.id : "outros" };
},
parsePreds: function (s, t, u, v) {
if (v) return this._parseRede(s, "etapa", { ordem: t, selfId: u, opts: v });
var w = String(s == null ? "" : s).trim();
if (!w) return { preds: null, lags: {}, invalidos: [] };
if (w === "0" || w === "-") return { preds: [], lags: {}, invalidos: [] };
var x = [], y = {}, z = [];
w.split(/[,;\s]+/).forEach(function (A) {
if (!A) return;
var B = /^(\d+)(?:([+\-])(\d+))?$/.exec(A);
var C = B ? parseInt(B[1], 10) : 0;
var D = (C >= 1 && C <= t.length) ? t[C - 1] : null;
if (!D || D === u) { z.push(A); return; }
if (x.indexOf(D) < 0) x.push(D);
if (B[2]) y[D] = (B[2] === "-" ? -1 : 1) * parseInt(B[3], 10);
});
return { preds: x.length ? x : null, lags: y, invalidos: z };
},
predsTexto: function (s, t, u) {
if (u && Array.isArray(u.extras) && u.extras.length) {
var v = Array.isArray(u.elos) ? this._textoRede(u.elos, t, { vazioExplicito: false })
: this.predsTexto(s, t);
if (v === "" && s && s.predsExplicito) v = "0";
var w = u.extras.map(function (A) { return { i: A.i != null ? A.i : A.id, t: A.t || A.tipo || "TI", l: A.l != null ? A.l : (A.lag || 0), x: true }; });
var x = this._textoRede(w, t);
return v ? v + "," + x : x;
}
if (u && Array.isArray(u.elos)) return this._textoRede(u.elos, t, u);
if (!s || !s.preds || !s.preds.length) {
var y = this._elosLegiveis(this.elosDoNo(s), t);
if (y) return this._textoRede(y, t, { vazioExplicito: false });
return s && s.predsExplicito ? "0" : "";
}
var z = this._elosLegiveis(this.elosDoNo(s), t);
if (z) return this._textoRede(z, t, { vazioExplicito: false });
return s.preds.map(function (A) {
var B = s.predLag && s.predLag[A];
return t[A] + (B != null ? (B < 0 ? "-" + (-B) : "+" + B) : "");
}).join(",");
},
textoDependeDe: function (s, t) {
if (!s) return "";
var u = d(s.porExtras).filter(function (x) { return x && x.id != null; });
if (!u.length) return s.predsExplicito ? this.predsTexto(s, t) : "";
var v = {}, w;
for (w in (t || {})) if (e(t, w)) v[w] = t[w];
u.forEach(function (x) { if (x.numero != null) v[x.id] = x.numero; });
return this.predsTexto(s.predsExplicito ? s : { preds: [], predsExplicito: false }, v, { extras: u });
},
_elosLegiveis: function (s, t, u) {
if (!s || !s.length) return null;
var v = (u && u.etapasNum) || {};
for (var w = 0; w < s.length; w++) {
var x = s[w].i;
if (e(v, x)) continue;
if (!t || t[x] == null) return null;
}
return s;
},
elosDoNo: function (s) {
if (!s) return [];
var t = s.predTipoRede || null, u = s.predLagTipo || null;
if (!t && !u) return [];
function v(y) { return (u && u[y] != null) ? u[y] : null; }
var w = {}, x = [];
d(s.preds).forEach(function (y) {
w[y] = 1;
x.push({ i: y, t: (t && t[y]) || (s.predTipo && s.predTipo[y] === "II" ? "II" : "TI"), l: v(y) });
});
[t, u].forEach(function (y) {
if (!y) return;
for (var z in y) {
if (!e(y, z) || e(w, z)) continue;
w[z] = 1;
x.push({ i: z, t: (t && t[z]) || "TI", l: v(z) });
}
});
return x;
},
_params: function (s, t) {
var u = {}, v;
for (v in this.DEFAULTS) u[v] = this.DEFAULTS[v];
if (s && s.cronograma && s.cronograma.params) for (v in s.cronograma.params) if (s.cronograma.params[v] != null) u[v] = s.cronograma.params[v];
if (t) for (v in t) if (t[v] != null) u[v] = t[v];
u.diasUteisSemana = this.diasSemanaEfetivo(u.diasUteisSemana);
return u;
},
addDiasUteis: function (s, t, u, v) {
u = u || 5;
var w = new Date(s.getTime()), x = 0, y = 0, z = 3660 + t * 3;
while (x < t && y++ < z) {
w.setDate(w.getDate() + 1);
if (this.diaUtil(w, u, v)) x++;
}
return w;
},
_ch: function (s) {
return s.getFullYear() + "-" + ("0" + (s.getMonth() + 1)).slice(-2) + "-" + ("0" + s.getDate()).slice(-2);
},
diasSemanaEfetivo: function (s) {
if (typeof s !== "number" || !isFinite(s)) return s;
return s >= 7 ? 7 : (s === 6 ? 6 : 5);
},
validarDiasSemana: function (s) {
var t = String(s == null ? "" : s).trim();
if (t === "") return { ok: true, valor: null, erro: "" };
var u = Number(t.replace(",", "."));
var v = "o calendário do OrçaPRO conta 5 (folga sábado e domingo), 6 (folga só domingo) ou 7 (sem folga). " +
"Com outro número as datas sairiam como 5 dias e as semanas pelo número digitado, e a proposta mostraria um prazo que não fecha. " +
"Se a obra para mais dias, use 5 e lance os dias parados em Feriados locais.";
if (!isFinite(u)) return { ok: false, valor: null, erro: "Dias úteis por semana: “" + t + "” não é número. Use 5, 6 ou 7 — " + v };
if (u > 7) return { ok: true, valor: 7, erro: "" };
if (u !== 5 && u !== 6 && u !== 7) return { ok: false, valor: null, erro: "Dias úteis por semana aceita só 5, 6 ou 7 (você digitou " + t + "): " + v };
return { ok: true, valor: u, erro: "" };
},
diaUtil: function (s, t, u) {
var v = s.getDay();
if (t >= 7) { }
else if (t === 6) { if (v === 0) return false; }
else if (v === 0 || v === 6) return false;
return !(u && u[this._ch(s)]);
},
_feriadosDe: function (s, t, u) {
var v = { mapa: {}, lista: [], invalidos: [] };
if (!s.descontarFeriados) return v;
var w = (typeof Feriados !== "undefined") ? Feriados : (typeof a !== "undefined" ? a.Feriados : null);
if (!w || !w.entre) return v;
var x = s.diasUteisSemana || 5;
var y = Math.ceil((u || 0) * (7 / x)) + 30;
var z = new Date(t.getTime()); z.setDate(z.getDate() + y);
var A = w.entre(t.getFullYear(), z.getFullYear() + 1, s.feriadosExtras, s.feriadosFacultativos !== false);
return { mapa: w.mapa(A.lista), lista: A.lista, invalidos: A.invalidos };
},
periodos: function (s, t) {
t = t || {};
if (t.camada && t.camada !== "etapa") return this._periodosCamada(s, t);
if (!s || !s.etapas || !s.etapas.length || !s.dataInicio) return { lista: [], total: 0 };
var u = this, v = (s.params && s.params.diasUteisSemana) || 5;
var w = (s.feriados && s.feriados.mapa) || {};
var x = t.valores || null;
var y = s.dataInicio.getFullYear(), z = s.dataInicio.getMonth();
function A(N) { return (N.getFullYear() - y) * 12 + (N.getMonth() - z); }
var B = s.dataFim;
if (s.opcionais) s.etapas.forEach(function (N) { if (N.dataFim && N.dataFim > B) B = N.dataFim; });
var C = Math.max(1, A(B) + 1), D = [], E;
var F = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
for (E = 0; E < C; E++) {
var G = new Date(y, z + E, 1);
D.push({ i: E, ano: G.getFullYear(), mes: G.getMonth(),
rotulo: F[G.getMonth()] + "/" + String(G.getFullYear()).slice(2),
valor: 0, equipeDias: 0, diasUteis: 0, frentes: 0, etapas: [] });
}
var H = new Date(s.dataInicio.getTime());
while (H < s.dataFim) {
if (u.diaUtil(H, v, w)) { var I = A(H); if (D[I]) D[I].diasUteis++; }
H.setDate(H.getDate() + 1);
}
var J = 0, K = {};
s.etapas.forEach(function (N) {
var O = []; for (var P = 0; P < C; P++) O.push(0);
K[N.id] = O;
var Q = x ? (x[N.id] || 0) : (N.custo || 0);
J += Q;
var R = Math.max(0, N.duracao || 0);
if (!R) {
var S = A(N.dataInicio);
if (D[S]) { D[S].valor += Q; O[S] += Q; if (D[S].etapas.indexOf(N.id) < 0) D[S].etapas.push(N.id); }
return;
}
var T = Q / R, U = (N.equipeDias || 0) / R;
var V = new Date(N.dataInicio.getTime()), W = 0, X = 0;
while (W < R && X++ < R * 8 + 400) {
if (u.diaUtil(V, v, w)) {
var Y = A(V);
if (D[Y]) {
D[Y].valor += T; D[Y].equipeDias += U; O[Y] += T;
if (D[Y].etapas.indexOf(N.id) < 0) D[Y].etapas.push(N.id);
}
W++;
}
V.setDate(V.getDate() + 1);
}
});
var L = 0;
D.forEach(function (N) {
N.frentes = N.diasUteis ? Math.round((N.equipeDias / N.diasUteis) * 10) / 10 : 0;
L += N.valor;
N.acum = L;
N.pct = J ? (N.valor / J) * 100 : 0;
N.acumPct = J ? (L / J) * 100 : 0;
});
var M = D.reduce(function (N, O) { return O.frentes > (N ? N.frentes : -1) ? O : N; }, null);
return { lista: D, total: J, meses: D.length, porEtapa: K,
picoFrentes: M ? M.frentes : 0, mesPico: M };
},
confronto: function (s, t) {
if (!s || !s.lista || !s.lista.length) return null;
var u = {}, v = "";
((t && t.periodos) || t || []).forEach(function (B) {
if (!B || B.pctAcumulado == null) return;
var C = String(B.chave || "").slice(0, 7);
if (!/^\d{4}-\d{2}$/.test(C)) return;
u[C] = B.pctAcumulado;
if (C > v) v = C;
});
var w = !!v, x = null, y = [];
s.lista.forEach(function (B) {
var C = B.ano + "-" + ("0" + (B.mes + 1)).slice(-2);
var D = null;
if (w && C <= v) {
if (u[C] != null) x = u[C];
D = x;
}
y.push({ rotulo: B.rotulo, chave: C, previsto: B.acumPct,
realizado: D, desvio: D == null ? null : Math.round((D - B.acumPct) * 10) / 10 });
});
var z = null;
for (var A = y.length - 1; A >= 0; A--) { if (y[A].realizado != null) { z = y[A]; break; } }
return {
linhas: y, temReal: w, mesAtual: z,
desvio: z ? z.desvio : null,
situacao: !z ? "sem medição" : (z.desvio >= 1 ? "adiantada" : (z.desvio <= -1 ? "atrasada" : "no prazo"))
};
},
ROTULO_SOLTOS: "Serviços gerais da etapa",
ROTULO_CAMADA: "distribuição pelo cronograma executivo — pode diferir mês a mês do desembolso da proposta",
DETALHES: ["etapa", "subetapa", "servico"],
eap: function (s, t) {
var u = this, v = [], w = {}, x = {}, y = !!(t && Array.isArray(t.linhas));
if (y) {
t.linhas.forEach(function (z) { if (z) w[z.etapaIdx + "|" + z.itemIdx] = z.numero; });
d(t.grupos).forEach(function (z) { if (z) x[z.etapaIdx + "|" + z.subEtapaId] = z.numero; });
}
d(s && s.etapas).forEach(function (z, A) {
var B = String(A + 1), C = d(z.subetapas), D = d(z.itens);
var E = {}, F = {}, G = 0, H = {}, I = {}, J = 0, K;
C.forEach(function (S) { E[S.id] = true; F[S.id] = 0; });
D.forEach(function (S) { if (S.subEtapaId && E[S.subEtapaId]) F[S.subEtapaId]++; else G++; });
K = G;
C.forEach(function (S) {
if (F[S.id]) { K++; H[S.id] = B + "." + K; } else H[S.id] = "";
I[S.id] = 0;
});
var L = [], M = {};
D.forEach(function (S, T) {
var U = (S.subEtapaId && E[S.subEtapaId]) ? S.subEtapaId : "";
var V = U ? H[U] + "." + (++I[U]) : B + "." + (++J);
if (y && w[A + "|" + T] != null) V = w[A + "|" + T];
var W = b(S.quantidade);
var X = { id: S.id != null ? S.id : z.id + "~i" + T, tipo: "servico", papel: "servico", paiId: null,
etapaId: z.id, etapaIdx: A, subEtapaId: U, subEtapaGravada: S.subEtapaId ? String(S.subEtapaId) : "",
itemId: S.id != null ? S.id : null, itemIdx: T,
numero: V, nome: S.descricao || "", codigo: S.codigo || "", unidade: S.unidade || "",
quantidade: W, semBase: !(W > 0) || !!S.qtdPendente, prof: 2 };
if (U) { if (!e(M, U)) M[U] = []; M[U].push(X); } else L.push(X);
});
var N = [], O = {};
C.forEach(function (S, T) {
if (!F[S.id] || e(O, S.id)) return;
O[S.id] = true;
var U = y ? x[A + "|" + S.id] : null;
N.push({ id: S.id, tipo: "subetapa", papel: "folha", paiId: z.id, etapaId: z.id, etapaIdx: A,
subEtapaId: S.id, subIdx: T, itemId: null, numero: U ? U : H[S.id], nome: S.nome || "Sub etapa",
unidade: "", quantidade: null, prof: 1, filhos: [], _serv: M[S.id] || [] });
});
var P = { id: z.id, tipo: "etapa", papel: N.length ? "resumo" : "folha", paiId: null, etapaId: z.id,
etapaIdx: A, subEtapaId: "", itemId: null, numero: B, nome: z.nome || "", codigo: z.codigo || "",
unidade: "", quantidade: null, opcional: !!z.opcional, prof: 0, filhos: [] };
v.push(P);
function Q(S, T, U) {
T.forEach(function (V) { V.paiId = S.id; V.prof = U; S.filhos.push(V.id); v.push(V); });
}
if (!N.length) { Q(P, L, 1); return; }
if (L.length) {
var R = { id: z.id + "~g", tipo: "soltos", papel: "folha", paiId: z.id, etapaId: z.id, etapaIdx: A,
subEtapaId: "", itemId: null, numero: B + ".g", nome: u.ROTULO_SOLTOS, unidade: "", quantidade: null, prof: 1, filhos: [] };
P.filhos.push(R.id); v.push(R); Q(R, L, 2);
}
N.forEach(function (S) {
var T = S._serv; delete S._serv;
P.filhos.push(S.id); v.push(S); Q(S, T, 2);
});
});
return v;
},
_itemEd: function (s, t) {
var u = this.estimarItem(s, t), v = b(s.quantidade), w = v > 0 && !s.qtdPendente;
var x = isFinite(u.equipeDias) ? u.equipeDias : 0;
var y = u.categoria !== "outros" && v > 0 && !/^(vb|verba|%)$/i.test(String(s.unidade || "").trim());
return { ed: w ? x : 0, categoria: u.categoria, custo: w ? v * b(s.custoUnitario) : 0, base: w,
fonte: !w ? "semBase" : (y ? "categoria" : (b(s.custoMO) * v ? "custoMO" : "custoEstimado")) };
},
_parSub: function (s, t) {
var u = (s && s.cronograma && s.cronograma.exec) || {}, v = u.paralelismoSub;
var w = (v != null && v !== "") ? b(v) : b(t && t.paralelismo);
return Math.max(0, Math.min(0.9, w || 0));
},
_contexto: function (s, t, u, v, w) {
var x = this._chaveParams(u), y, z, A = null;
w = !!w;
v = v || null;
if (s) for (y = 0; y < s.length; y++) {
z = s[y];
if (z.orc !== t || z.calc !== v) continue;
A = z.nos;
if (z.semPiso === w && z.ch === x) return z;
}
if (!A) A = this.eap(t, v);
z = { orc: t, calc: v, semPiso: w, ch: x, nos: A, P: this._preparar(t, u, A, w) };
if (s) s.push(z);
return z;
},
PARAMS_CALENDARIO: ["dataInicio", "diasUteisSemana", "descontarFeriados", "feriadosFacultativos", "feriadosExtras", "opcionaisNoPrazo"],
_chaveParams: function (s) {
var t = [], u = [], v, w, x, y = this.PARAMS_CALENDARIO;
for (v in s) if (e(s, v) && y.indexOf(v) < 0) t.push(v);
t.sort();
for (w = 0; w < t.length; w++) {
x = s[t[w]];
u.push(t[w] + "=" + (x && typeof x === "object" ? "o:" + JSON.stringify(x) : typeof x + ":" + String(x)));
}
return u.join("");
},
_preparar: function (s, t, u, v) {
var w = this, x = (s && s.cronograma) || {}, y = (x.sub && typeof x.sub === "object") ? x.sub : {};
var z = y.duracoes || {}, A = y.marcos || {}, B = y.equipes || {}, C = y.agente || {};
var D = this._parSub(s, t), E = b(t && t.equipes) > 0 ? b(t.equipes) : 1;
var F = [], G = null, H = null, I = [];
var J = {};
u.forEach(function (M) {
if (M.tipo === "subetapa" || M.tipo === "soltos") J[M.id] = { numero: M.numero, nome: M.nome, etapaIdx: M.etapaIdx, etapaId: M.etapaId };
});
var K = null;
function L() {
if (!K) { K = {}; u.forEach(function (M) { if (!e(K, M.id)) K[M.id] = M; }); }
return K;
}
u.forEach(function (M, N) {
if (M.tipo === "etapa") { G = { i: N, no: M, folhas: [], servicos: [] }; H = null; F.push(G); return; }
if (M.tipo === "subetapa" || M.tipo === "soltos") { H = { i: N, no: M, servicos: [] }; G.folhas.push(H); return; }
I[N] = w._itemEd(d(s.etapas[M.etapaIdx].itens)[M.itemIdx], t);
(H ? H.servicos : G.servicos).push(N);
});
F.forEach(function (M) {
if (!M.folhas.length) return;
M.folhasRede = M.folhas.map(function (N) {
var O = N.no.id, P = 0, Q = false, R = {};
N.servicos.forEach(function (X) {
var Y = I[X]; if (!Y.base) return;
Q = true; P += Y.ed; R[Y.categoria] = (R[Y.categoria] || 0) + Y.custo;
});
var S = e(A, O) && A[O] === true;
var T = e(z, O) ? b(z[O]) : 0;
var U = e(B, O) && b(B[O]) >= 1 ? b(B[O]) : E, V, W;
if (S) { V = 0; W = "marco"; }
else if (T > 0) { V = Math.max(1, Math.round(T)); W = (e(C, O) && (C[O] === "ia" || C[O] === "exec")) ? C[O] : "usuario"; }
else if (Q) { V = v ? P / U : Math.max(1, Math.ceil(P / U)); W = "estimado"; }
else { V = v ? 0 : 1; W = "semBase"; }
return { id: O, dur: V, marco: S, override: !S && T > 0, ov: T, eq: U, ed: P, temBase: Q,
fonte: W, catC: R, g: N };
});
M.rede = w._redeInterna(M.folhasRede, y, D, v, J, L);
});
return { grupos: F, infos: I, parSub: D, folhaDe: J, noDe: L };
},
_redeInterna: function (s, t, u, v, w, x, y) {
void y;
var z = {}, A = t.predecessoras || {}, B = t.lags || {}, C = t.tipos || {}, D = [];
s.forEach(function (U) { z[U.id] = U; });
function E(U, V) {
if (V === U.id) return "propria";
if (w && e(w, V)) return "outraEtapa";
var W = typeof x === "function" ? x() : x;
var X = W && e(W, V) ? W[V] : null;
if (X && X.tipo === "etapa") return "etapa";
if (X && X.tipo === "servico") return "servico";
return "inexistente";
}
s.forEach(function (U, V) {
var W = e(A, U.id) ? A[U.id] : null, X = [], Y, Z;
U.predsExplicito = Object.prototype.toString.call(W) === "[object Array]";
if (U.predsExplicito) {
for (Y = 0; Y < W.length; Y++) {
Z = W[Y];
if (Z !== U.id && e(z, Z)) { if (X.indexOf(Z) < 0) X.push(Z); continue; }
D.push({ folhaId: U.id, predId: Z, motivo: E(U, Z) });
}
} else if (V > 0) X.push(s[V - 1].id);
U.preds = X; U.predLag = {}; U.predTipo = {};
var _ = e(B, U.id) && B[U.id] ? B[U.id] : {}, $ = e(C, U.id) && C[U.id] ? C[U.id] : {};
X.forEach(function (aa) {
var ba = e(_, aa) ? _[aa] : null;
if (typeof ba === "number" ? isFinite(ba) : /^\s*[+\-]?\d+([.,]\d+)?\s*$/.test(String(ba == null ? "" : ba))) U.predLag[aa] = Math.round(b(ba));
U.predTipo[aa] = String(e($, aa) ? $[aa] : "").toUpperCase() === "II" ? "II" : "TI";
});
});
function F(U) { return v ? u * U.dur : Math.floor(u * U.dur); }
function G(U, V) {
var W = V.predLag[U.id];
if (V.predTipo[U.id] === "II") return W != null ? W : 0;
return W != null ? W : -F(U);
}
var H = {}, I = {}, J = [], K = [];
s.forEach(function (U) { H[U.id] = U.preds.length; I[U.id] = []; });
s.forEach(function (U) { U.preds.forEach(function (V) { I[V].push(U.id); }); });
s.forEach(function (U) { if (!H[U.id]) K.push(U.id); });
while (K.length) {
var L = K.shift(); J.push(L);
I[L].forEach(function (U) { if (--H[U] === 0) K.push(U); });
}
var M = [];
if (J.length < s.length) s.forEach(function (U) { if (J.indexOf(U.id) < 0) { U.cicloDep = true; M.push(U.id); J.push(U.id); } });
var N = {}, O = this;
J.forEach(function (U) { O._passoInterno(z[U], z, G, null, N); });
var P = s.reduce(function (U, V) { return Math.max(U, V.fim); }, 0);
for (var Q = J.length - 1; Q >= 0; Q--) {
var R = z[J[Q]], S = P;
I[R.id].forEach(function (U) {
var V = z[U];
if (V.folga == null || V.predsResolvidos.indexOf(R.id) < 0) return;
var W = G(R, V), X = V.ini + V.folga;
S = Math.min(S, V.predTipo[R.id] === "II" ? X - W + R.dur : X - W);
});
R.folga = Math.max(0, S - R.fim);
}
var T = { S: P, temCiclo: M.length > 0, ciclo: M };
if (D.length) T.invalidos = D;
return T;
},
_escalar: function (s, t, u) {
var v = u - t, w = 0, x = {};
s.forEach(function (A) { w = Math.max(w, A.fimInt); x[A.id] = A; });
var y = !(v > 0) || !(w > 0), z = v === w;
s.forEach(function (A) {
if (y) { A.ini = t; A.fim = A.marco ? t : u; A.escala = "sem-vao"; A.folgaEsc = 0; return; }
var B = t + Math.floor((A.iniInt * v) / w + 1e-9), C;
if (A.marco) { B = Math.min(B, u); C = B; }
else {
C = t + Math.ceil((A.fimInt * v) / w - 1e-9);
C = Math.max(C, B + 1);
if (v >= 1) B = Math.min(B, u - 1);
C = Math.min(C, u);
}
A.ini = B; A.fim = C; A.escala = z ? "exata" : "escalada";
if (A.folgaInt != null) {
var D = A.marco ? Math.min(u, t + Math.floor(((A.fimInt + A.folgaInt) * v) / w + 1e-9))
: Math.min(u, t + Math.ceil(((A.fimInt + A.folgaInt) * v) / w - 1e-9));
A.folgaEsc = Math.max(0, D - C);
} else A.folgaEsc = 0;
});
if (!y) s.forEach(function (A) {
(A.preds || []).forEach(function (B) {
var C = x[B]; if (!C || C === A) return;
if ((A.fimInt > C.fimInt && A.fim <= C.fim) || (A.iniInt > C.iniInt && A.ini <= C.ini)) A.comprimida = true;
});
});
return { S: w, semVao: y };
},
_distribuir: function (s, t, u, v, w, x) {
var y = this, z = 0, A = 0, B = [], C = 0, D = 0;
t.forEach(function (E) { if (v[E].base) { z += v[E].ed; A += v[E].custo; } });
t.forEach(function (E) {
var F = v[E], G = u[E], H = y.cat(F.categoria);
G.equipeDias = Math.round(F.ed * 10) / 10; G.categoria = F.categoria; G.categoriaNome = H.nome; G.cor = H.cor;
G.fonte = F.fonte; G.folga = s.folga; G.critico = !!s.critico; G.marco = false; G.editado = false;
G.preds = []; G.predsExplicito = false; G.predLag = {}; G.predTipo = {}; G.predDesloc = {};
G.inicio = null; G.fim = null; G.duracao = 0; G.escala = null; G.dataInicio = null; G.dataFim = null;
if (!F.base) return;
var I = z > 0 ? F.ed : (A > 0 ? F.custo : 1);
var J = B.length ? Math.max(0, C - w * D) : 0;
B.push({ id: "#" + E, i: E, iniInt: J, fimInt: J + I, marco: false });
C = J + I; D = I;
});
this._escalar(B, s.inicio, s.fim);
B.forEach(function (E) {
var F = u[E.i];
F.inicio = E.ini; F.fim = E.fim; F.duracao = E.fim - E.ini; F.escala = E.escala;
F.dataInicio = x(E.ini); F.dataFim = x(E.fim);
});
return B;
},
_arvore: function (s, t, u, v, w, x, y) {
var z = this, A = t.params, B = (s && s.cronograma) || {}, C = B.exec || {};
var D = B.duracoesAgente || {}, E = B.duracoes || {}, F = C.rede === true;
var G = b(C.toleranciaEscala) > 1 ? b(C.toleranciaEscala) : 1.25;
var H = this.congeladoPorAprovacao(s);
var I = this._contexto(y, s, A, (u && u.calc) ? u.calc : null, false);
var J = I.nos, K = I.P;
var L = (y && y.integ) ? y.integ : null;
if (!x) x = this.calendario(t);
var M = [];
var N = u.valores ? (u.valores.porId || u.valores) : null;
if (u.valores && u.valores.ok === false) {
N = null;
M.push({ tipo: "valores", msg: "Valor de venda por subetapa indisponível" + (u.valores.motivo ? " (" + u.valores.motivo + ")" : "") + " — a coluna de valor fica em branco; custo direto não é mostrado no lugar." });
}
function O(T) { return (T == null || !x) ? null : x.dia(T); }
function P(T) { var U = {}; for (var V in T) if (e(T, V)) U[V] = T[V]; return U; }
function Q(T) {
return (T || []).map(function (U) {
return { id: U.id, i: U.i, iniInt: U.iniInt, fimInt: U.fimInt, folgaInt: U.folgaInt, marco: U.marco, preds: U.preds };
});
}
function R(T) {
var U = Object.keys(T).sort(function (V, W) { return T[W] - T[V]; })[0] || "outros";
return z.cat(U);
}
K.grupos.forEach(function (T, U) {
var V = T.no, W = t.etapas[V.etapaIdx], X = [];
V.codigo = W.codigo != null ? W.codigo : V.codigo;
V.categoria = W.categoria; V.categoriaNome = W.categoriaNome; V.cor = W.cor; V.equipeDias = W.equipeDias;
V.duracao = W.duracao; V.inicio = W.inicio; V.fim = W.fim; V.folga = W.folga; V.critico = !!W.critico; V.marco = !!W.marco;
if (W.cicloDep) V.cicloDep = true;
if (W.restricao) V.restricao = W.restricao;
V.editado = !!W.editado;
var Y = T.servicos.concat.apply(T.servicos, T.folhas.map(function (ua) { return ua.servicos; }))
.some(function (ua) { return K.infos[ua].base; });
V.fonte = W.marco ? "marco" : (v && e(v.porId, W.id) ? "subetapas"
: (W.editado ? ((e(D, W.id) && D[W.id]) || "usuario") : (Y ? "estimado" : "semBase")));
V.preds = W.preds.slice(); V.predsExplicito = !!W.predsExplicito; V.predLag = P(W.predLag); V.predDesloc = P(W.predDesloc);
V.predTipo = {}; V.preds.forEach(function (ua) { V.predTipo[ua] = "TI"; });
V.dataInicio = new Date(W.dataInicio.getTime()); V.dataFim = new Date(W.dataFim.getTime());
V.dataLimite = new Date(W.dataLimite.getTime());
V.escala = null; V.comprimida = false;
if (L && e(L.NP, W.id)) {
var Z = L.NP[W.id];
V.folgaLivre = Math.max(0, Math.min(L.folgaLivreEt(Z), W.folga));
if (W.folgaReal != null) V.folgaReal = W.folgaReal;
if (W.predTipoRede) V.predTipoRede = P(W.predTipoRede);
if (W.predLagTipo) V.predLagTipo = P(W.predLagTipo);
if (W.porExtras) { V.porExtras = W.porExtras.map(function (ua) { return { id: ua.id, numero: ua.numero, tipo: ua.tipo, lag: ua.lag }; }); V.redeEtapas = W.redeEtapas; }
}
if (!T.folhas.length) { X.push({ no: V, servicos: T.servicos }); }
else {
var _ = T.folhasRede, $ = {};
var aa = _.map(function (ua) {
var va = { id: ua.id, iniInt: ua.ini, fimInt: ua.fim, folgaInt: ua.folga, marco: ua.marco, preds: ua.predsResolvidos };
$[ua.id] = va; return va;
});
var ba = (y && y.abs && e(y.abs, W.id)) ? y.abs[W.id] : null;
if (!(ba && z._absNaEscala(aa, ba, W))) z._escalar(aa, W.inicio, W.fim);
var ca = [];
_.forEach(function (ua, va) {
var wa = aa[va], xa = ua.g.no, ya = R(ua.catC);
xa.categoria = ya.id; xa.categoriaNome = ya.nome; xa.cor = ya.cor;
xa.equipeDias = Math.round(ua.ed * 10) / 10; xa.equipes = ua.eq;
xa.duracaoRede = ua.dur; xa.inicioRede = ua.ini; xa.fimRede = ua.fim; xa.folgaRede = ua.folga;
if (ua.override) xa.duracaoDigitada = ua.ov;
xa.inicio = wa.ini; xa.fim = wa.fim; xa.duracao = wa.fim - wa.ini;
xa.folgaInterna = wa.folgaEsc; xa.folga = wa.folgaEsc + (W.folga || 0);
xa.critico = !!W.critico && wa.folgaEsc === 0;
xa.marco = ua.marco; xa.escala = wa.escala; xa.comprimida = !!wa.comprimida;
if (ua.cicloDep) xa.cicloDep = true;
xa.fonte = ua.fonte; xa.editado = ua.override;
xa.preds = ua.preds.slice(); xa.predsExplicito = ua.predsExplicito; xa.predLag = P(ua.predLag);
xa.predTipo = P(ua.predTipo); xa.predDeslocRede = P(ua.predDeslocRede);
xa.predDesloc = {};
xa.preds.forEach(function (Fa) { var Ga = $[Fa]; xa.predDesloc[Fa] = wa.ini - (xa.predTipo[Fa] === "II" ? Ga.ini : Ga.fim); });
xa.dataInicio = O(xa.inicio); xa.dataFim = O(xa.fim);
xa.dataLimite = xa.folga ? O(xa.fim + xa.folga) : O(xa.fim);
var za = L && L.G[W.id] ? L.G[W.id] : null, Aa = za ? za.porId[ua.id] : null;
if (Aa) { if (Aa.cicloDep) xa.cicloDep = true; else delete xa.cicloDep; }
if (Aa && Aa.rede) {
var Ba = {}, Ca = {};
Aa.elos.forEach(function (Fa) { if (Fa.tipo !== "TI") Ba[Fa.p] = Fa.tipo; if (Fa.L != null) Ca[Fa.p] = Fa.L; });
d(Aa.ef && Aa.ef.elos).forEach(function (Fa) {
if (Aa.elos.some(function (Ga) { return Ga.p === Fa.i; })) return;
if (Fa.t !== "TI") Ba[Fa.i] = Fa.t;
if (Fa.l != null) Ca[Fa.i] = Fa.l;
});
if (i(Ba)) xa.predTipoRede = Ba;
if (i(Ca)) xa.predLagTipo = Ca;
}
if (L) {
var Da = ba && e(ba, ua.id) ? ba[ua.id] : null;
if (Da) {
var Ea = null;
za.succ[ua.id].forEach(function (Fa) {
if (!e(ba[Fa].L, ua.id)) return;
var Ga = ba[Fa].iniO - (Da.fimO + L.dEqF(za, ba, Fa, ua.id));
Ea = Ea == null ? Ga : Math.min(Ea, Ga);
});
if (Ea == null) Ea = W.fim - Da.fimO;
xa.folgaLivre = Math.max(0, Math.min(Ea, wa.folgaEsc));
} else xa.folgaLivre = null;
}
if (xa.comprimida) ca.push(ua.id);
X.push({ no: xa, servicos: ua.g.servicos });
});
V.vao = T.rede.S; V.comprimida = ca.length > 0;
if (ca.length) M.push({ tipo: "comprimida", etapaId: V.id, folhas: ca,
msg: "Etapa " + V.numero + " curta demais para as subetapas — " + ca.length + " de " + _.length + " se sobrepõem no desenho (a rede pede " + T.rede.S + " dias; a etapa tem " + W.duracao + ")." });
var da = L && L.G[W.id] ? L.G[W.id] : null;
var ea = da ? da.lista.filter(function (ua) { return ua.cicloDep; }).map(function (ua) { return ua.id; }) : (T.rede.temCiclo ? T.rede.ciclo : []);
if (ea.length) M.push({ tipo: "ciclo", etapaId: V.id, folhas: ea,
msg: "Etapa " + V.numero + ": dependência circular entre subetapas — " + ea.length + " subetapa(s) desenhada(s) ignorando o elo de volta. Corrija o \"Depende de\"." });
var fa = b(W.duracao);
var ga = !!(v && e(v.porId, W.id));
if (!w && !ga && !W.marco && T.rede.S > 0 && fa > 0 && T.rede.S / fa > G) {
var ha = Math.round((T.rede.S / fa) * 10) / 10;
var ia = H
? "O orçamento está APROVADO: a duração não muda por aqui — nem ligando \"Detalhar o prazo pelas subetapas\", nem editando o campo. " +
"Para mudar o desenho, faça uma revisão do orçamento; com obra aberta, replaneje pelo plano de execução dela."
: "Ligue \"Detalhar o prazo pelas subetapas\" (a etapa passa a durar " + T.rede.S + " dias) ou aumente a duração da etapa.";
M.push({ tipo: "escala", etapaId: V.id, vao: T.rede.S, duracao: fa, fator: ha, tolerancia: G,
aprovado: !!H,
msg: "Etapa " + V.numero + " dura " + fa + " dia(s) útil(eis) e as subetapas dela pedem " + T.rede.S +
" — o desenho está " + String(ha).replace(".", ",") + "× fora de escala, e as barras abaixo não são o tempo real de cada uma. " +
ia });
}
if (T.rede.invalidos) {
var ja = {}, ka = [];
T.rede.invalidos.forEach(function (ua) {
if (!e(ja, ua.folhaId)) { ja[ua.folhaId] = []; ka.push(ua.folhaId); }
ja[ua.folhaId].push(ua);
});
var la = K.noDe ? (typeof K.noDe === "function" ? K.noDe() : K.noDe) : {};
ka.forEach(function (ua) {
var va = ja[ua], wa = K.folhaDe[ua] || {}, xa = [], ya = [], za = [], Aa = [];
va.forEach(function (Ca) {
var Da = K.folhaDe[Ca.predId], Ea = e(la, Ca.predId) ? la[Ca.predId] : null;
if (Ca.motivo === "outraEtapa" && Da) { xa.push(Da.numero); ya.push(Da.etapaIdx + 1); }
else if (Ca.motivo === "propria") xa.push("ela mesma");
else if (Ca.motivo === "etapa" && Ea) { za.push(Ea.numero); xa.push("a ETAPA " + Ea.numero); }
else if (Ca.motivo === "servico" && Ea) { Aa.push(Ea.numero); xa.push("o SERVIÇO " + Ea.numero); }
else xa.push("uma subetapa que não existe mais");
});
var Ba;
if (ya.length) {
Ba = "A subetapa " + wa.numero + " não pode depender de " + xa.slice(0, 2).join(" nem de ") +
(xa.length > 2 ? " (e mais " + (xa.length - 2) + ")" : "") + ", que " + (ya.length > 1 ? "são de outras etapas" : "é de outra etapa") +
" — o elo foi IGNORADO no cálculo das datas. Ligue as ETAPAS " + (wa.etapaIdx + 1) + " e " + ya[0] +
" no \"Depende de\" da etapa, ou fixe a data de início de " + wa.numero + ".";
} else if (za.length || Aa.length) {
Ba = "O \"Depende de\" da subetapa " + wa.numero + " aponta para " + xa.slice(0, 2).join(" e ") +
(xa.length > 2 ? " (e mais " + (xa.length - 2) + ")" : "") +
" — o elo foi IGNORADO no cálculo das datas. " +
(za.length
? "Etapa se liga a etapa: ponha " + za[0] + " no \"Depende de\" da ETAPA " + (wa.etapaIdx + 1) +
", ou ligue " + wa.numero + " a uma subetapa da própria etapa."
: "No \"Depende de\" da subetapa só entra subetapa da MESMA etapa — o serviço não tem elo próprio. Ligue " +
wa.numero + " à subetapa que contém " + Aa[0] + ", ou fixe a data de início de " + wa.numero + ".");
} else {
Ba = "O \"Depende de\" da subetapa " + wa.numero + " aponta para " + xa.slice(0, 2).join(" e ") +
" — o elo foi IGNORADO no cálculo das datas. Corrija o \"Depende de\" de " + wa.numero + ".";
}
M.push({ tipo: "elo-invalido", etapaId: V.id, folhaId: ua,
preds: va.map(function (Ca) { return Ca.predId; }), motivos: va.map(function (Ca) { return Ca.motivo; }), msg: Ba });
});
}
if (F && !W.marco) {
var ma = v || (w && w.vaos), na = ma && ma.grupos[U], oa = na ? na.bruto : T.rede.S;
var pa = e(E, V.id) && b(E[V.id]) > 0 ? b(E[V.id]) : null;
if (w) { V.congelado = true; V.vaoHoje = oa; }
if (!(oa > 0)) M.push({ tipo: "sem-vao", etapaId: V.id,
msg: "Etapa " + V.numero + ": todas as subetapas são marco — a duração da etapa não vem delas." });
else if (w) {
if (b(W.duracao) !== oa) M.push({ tipo: "aprovado-gravado", etapaId: V.id, duracao: pa, duracaoUsada: W.duracao, vao: oa,
fator: b(W.duracao) > 0 ? Math.round((oa / b(W.duracao)) * 10) / 10 : null,
msg: "Etapa " + V.numero + ": esta é a data aprovada (" + (pa != null ? "gravada, " + pa + " dias" : "sem duração gravada — a etapa vale a estimativa por categoria, " + W.duracao + " dias") +
"); as subetapas hoje dariam " + oa + " dias. O orçamento aprovado não muda — nem aqui, nem na proposta, nem para os outros aparelhos." });
}
else if (!(e(D, V.id) && D[V.id] === "subetapas" && b(E[V.id]) === oa)) {
if (W.foraDoPrazo) M.push({ tipo: "nao-materializado", etapaId: V.id, duracao: pa, vao: oa, foraDoPrazo: true,
msg: "Etapa " + V.numero + " é opcional e está fora do prazo contratado — esta tela a desenha com 0 dia (a barra tracejada usa " +
(W.duracaoPlena != null ? W.duracaoPlena : oa) + "). As subetapas dela pedem " + oa +
" dia(s) útil(eis); aparelhos com a versão anterior do app não conhecem \"opcional fora do prazo\" e vão contar esses " + oa +
" dias DENTRO do prazo. Para os dois verem o mesmo, tire o \"opcional\" da etapa — ou deixe como está e trate-a como adicional." });
else M.push({ tipo: "nao-materializado", etapaId: V.id, duracao: pa, vao: oa,
msg: "Etapa " + V.numero + ": a duração gravada no orçamento (" + (pa != null ? pa + " dias" : "nenhuma") +
") não é a das subetapas (" + oa + " dias). Esta tela já usa " + oa +
"; salve o orçamento para que aparelhos com versão anterior do app vejam o mesmo prazo." });
}
}
}
X.forEach(function (ua) { ua.esc = z._distribuir(ua.no, ua.servicos, J, K.infos, K.parSub, O); });
if (W.foraDoPrazo) {
V.foraDoPrazo = true;
if (W.duracaoPlena != null) V.duracaoPlena = W.duracaoPlena;
var qa = V.inicio, ra = V.inicio + b(W.duracaoPlena), sa = {};
V.inicioPlena = qa; V.fimPlena = ra;
if (T.folhas.length) {
var ta = Q(aa);
z._escalar(ta, qa, ra);
_.forEach(function (ua, va) {
var wa = ta[va], xa = ua.g.no;
xa.inicioPlena = wa.ini; xa.fimPlena = wa.fim; xa.duracaoPlena = wa.fim - wa.ini;
sa[xa.id] = wa;
});
}
X.forEach(function (ua) {
ua.no.foraDoPrazo = true;
var va = e(sa, ua.no.id) ? sa[ua.no.id] : { ini: qa, fim: ra };
ua.servicos.forEach(function (xa) {
if (!J[xa]) return;
J[xa].foraDoPrazo = true;
J[xa].inicioPlena = null; J[xa].fimPlena = null; J[xa].duracaoPlena = 0;
});
var wa = Q(ua.esc || []);
z._escalar(wa, va.ini, va.fim);
wa.forEach(function (xa) {
var ya = J[xa.i];
if (!ya) return;
ya.inicioPlena = xa.ini; ya.fimPlena = xa.fim; ya.duracaoPlena = xa.fim - xa.ini;
});
});
}
});
var S = 0;
if (N) J.forEach(function (T) { if (T.tipo === "etapa" && e(N, T.id) && N[T.id] != null) S += b(N[T.id]); });
J.forEach(function (T) {
T.valor = (N && e(N, T.id) && N[T.id] != null) ? b(N[T.id]) : null;
T.peso = (T.valor != null && S > 0) ? (T.valor / S) * 100 : null;
});
t.atividades = J;
t.exec = { rede: F, paralelismoSub: K.parSub, toleranciaPP: b(C.toleranciaPP) > 0 ? b(C.toleranciaPP) : 1,
toleranciaEscala: G,
detalhe: this.DETALHES.indexOf(C.detalhe) > -1 ? C.detalhe : "subetapa", avisos: M };
return t;
},
calendario: function (s) {
var t = this, u = s && s.dataInicio;
if (!u || typeof u.getTime !== "function" || isNaN(u.getTime())) return null;
var v = (s.params && s.params.diasUteisSemana) || 5, w = (s.feriados && s.feriados.mapa) || {};
var x = [u.getTime()], y = [0], z = new Date(u.getTime()), A = 0;
function B() {
A++; z.setDate(z.getDate() + 1);
if (t.diaUtil(z, v, w)) { x.push(z.getTime()); y.push(A); }
}
function C(D) { var E = 3660 + D * 3; while (x.length <= D && A < E) B(); }
return {
dia: function (D) {
if (typeof D === "number" && D >= 0 && D % 1 === 0) {
C(D);
if (D < x.length && y[D] <= 3660 + 3 * D) return new Date(x[D]);
}
return t.addDiasUteis(u, D, v, w);
},
indice: function (D, E) {
var F = 3660 + (E + 1) * 3;
while (x.length <= E + 1 && f(new Date(x[x.length - 1])) <= D && A < F) B();
var G = 0, H = x.length - 1;
if (f(new Date(x[0])) > D) return -1;
while (G < H) { var I = (G + H + 1) >> 1; if (f(new Date(x[I])) <= D) G = I; else H = I - 1; }
return G;
}
};
},
diaUtilDoCorte: function (s, t) {
if (!s || !s.dataInicio || typeof s.dataInicio.getTime !== "function") return null;
var u = t == null ? new Date() : (typeof t === "string" ? new Date(t.slice(0, 10) + "T00:00:00") : new Date(t.getTime ? t.getTime() : t));
if (isNaN(u.getTime())) return null;
var v = f(u);
if (v < f(s.dataInicio)) return null;
var w = this.calendario(s), x = Math.max(0, Math.ceil(s.totalDias || 0));
if (!w) return null;
var y = w.indice(v, x);
return (y < 0 || y > x) ? null : y;
},
mesclarParams: function (s, t) {
var u = {}, v;
if (s && typeof s === "object") for (v in s) if (e(s, v)) u[v] = Array.isArray(s[v]) ? s[v].slice() : s[v];
if (t && typeof t === "object") for (v in t) if (e(t, v) && t[v] !== undefined) u[v] = Array.isArray(t[v]) ? t[v].slice() : t[v];
return u;
},
materializarCrono: function (s, t) {
t = t || {};
if (t.seNecessario) {
var u = s && s.cronograma, v;
if (!u || typeof u !== "object") return null;
if (!(u.exec && u.exec.rede === true) && !this._temNovo(u)) {
var w = u.duracoesAgente, x = false;
if (w && typeof w === "object") for (v in w) if (e(w, v) && w[v] === "subetapas") { x = true; break; }
if (!x) return null;
}
}
var y;
var z = this._recursos, A = !(z && z.motor === false) && this.suporta(s).ok;
var B = A ? this._ext(s, t.inicioEfetivo ? { dataInicio: t.inicioEfetivo } : null) : null;
if (!A || (!(t.simulacao) && this.congeladoPorAprovacao(s)) || (!B && !this._temSombra(s))) y = this._materializarHoje(s, t);
else y = this._projetar(s, t, B);
if (t.teto && y && !y.aprovado) this._tetoNaProjecao(s, y, t);
return y;
},
_tetoNaProjecao: function (s, t, u) {
var v = this, w = u.teto || {}, x = s.cronograma;
if (!x || typeof x !== "object") return;
var y = e(s, "_planoDaObra");
var z = (x.mat && typeof x.mat === "object" && !Array.isArray(x.mat)) ? x.mat : null;
if (y) {
if (z && e(z, "semIniciar1281")) { delete z.semIniciar1281; t.mudou = true; }
} else {
if (u.semIniciar1281) {
if (!z) { z = x.mat = { v: 1 }; }
if (z.semIniciar1281 !== 1) { z.semIniciar1281 = 1; t.mudou = true; }
}
if (z && e(z, "semIniciar1281") && !u.semIniciar1281) {
var A = this._mod("CronoBase"), B = A ? A.medirIniciar(s, w.obra || null, { regua: "1281" }) : null;
if (B && !B.erro && B.cabe) { delete z.semIniciar1281; t.mudou = true; t.avisos.push({ tipo: "D-INICIAR-1281-retirado", bytes: B.bytes }); }
}
}
var C = this.medirTeto(s, { plano: w.plano, cronOrc: w.cronOrc, obra: w.obra,
comSemSombra: function (D) {
var E = {}, F;
for (F in s) if (e(s, F)) E[F] = s[F];
E.cronograma = D;
if (!D.mat || typeof D.mat !== "object") D.mat = { v: 1 };
D.mat.semSombra = true;
v.materializarCrono(E, { simulacao: true, inicioEfetivo: u.inicioEfetivo });
return D;
} });
t.bytes = C.bytes;
t.regua = C.regua;
if (C.preExistente) t.avisos.push({ tipo: "D-INICIAR-1281", preExistente: true, bytes: C.bytes, base81: C.base81 });
if (C.excede) {
C.cresceu = (w.bytesAntes == null) ? null : C.bytes > w.bytesAntes;
t.teto = C;
}
},
materializar: function (s, t) { return this.materializarCrono(s, t); },
_temNovo: function (s) {
for (var t = 0; t < this.CHAVES_NOVAS_CRON.length; t++) if (e(s, this.CHAVES_NOVAS_CRON[t])) return true;
return this._temSombra({ cronograma: s });
},
_materializarHoje: function (s, t) {
var u = { mudou: false, gravadas: [], apagadas: [], avisos: [], mudancas: [], semVao: [], restauradas: [] };
var v = s && s.cronograma;
if (!v || typeof v !== "object") return u;
if (!(t && t.simulacao) && this.congeladoPorAprovacao(s)) { u.aprovado = true; return u; }
var w = !!(v.exec && v.exec.rede === true), x;
function y(K) { return K && typeof K === "object" && !Array.isArray(K) ? K : null; }
var z = y(v.duracoes), A = y(v.duracoesAgente);
var B = y(v.exec), C = B ? y(B.anterior) : null;
function D(K) {
if (A) delete A[K];
if (z) delete z[K];
u.apagadas.push(K); u.mudou = true;
}
if (!w) {
var E = [];
if (A) for (x in A) if (e(A, x) && A[x] === "subetapas") E.push(x);
E.forEach(D);
if (B && e(B, "anterior")) {
var F = {};
d(s.etapas).forEach(function (K) { if (K && K.id) F[K.id] = true; });
if (C) E.forEach(function (K) {
var L = y(C[K]);
if (!L || !e(F, K)) return;
var M = b(L.dur);
if (M > 0) { if (!z) z = v.duracoes = {}; z[K] = M; }
if (L.agente) { if (!A) A = v.duracoesAgente = {}; A[K] = String(L.agente); }
if (L.ia) { if (!y(v.iaMotivos)) v.iaMotivos = {}; v.iaMotivos[K] = String(L.ia); }
u.restauradas.push({ etapaId: K, dur: M > 0 ? M : null, agente: L.agente ? String(L.agente) : null });
});
delete B.anterior; u.mudou = true;
}
return u;
}
var G = false;
function H(K) {
if (!B) return;
var L = {}, M = y(v.iaMotivos);
if (z && e(z, K) && b(z[K]) > 0) L.dur = b(z[K]);
if (A && e(A, K) && A[K] && A[K] !== "subetapas") L.agente = String(A[K]);
if (M && e(M, K) && M[K]) L.ia = String(M[K]).slice(0, 120);
if (L.dur != null || L.agente || L.ia) { if (!C) { C = B.anterior = {}; } C[K] = L; G = true; }
else if (C && e(C, K)) { delete C[K]; G = true; }
}
var I = this._vaosExec(s, !!(t && t.semPiso)), J = {};
I.grupos.forEach(function (K) {
var L = K.id, M = K.S; J[L] = true;
if (!K.vale) {
if (A && e(A, L) && A[L] === "subetapas") D(L);
if (C && e(C, L)) { delete C[L]; G = true; }
if (K.temFolhas && !K.marco) u.semVao.push(L);
return;
}
if (!z) { z = v.duracoes = {}; }
if (!A) { A = v.duracoesAgente = {}; }
if (e(A, L) && A[L] === "subetapas") {
if (b(z[L]) !== M || typeof z[L] !== "number") {
if (b(z[L]) !== M) u.mudancas.push({ etapaId: L, antes: b(z[L]), depois: M });
z[L] = M; u.gravadas.push(L); u.mudou = true;
}
return;
}
if (e(z, L) && b(z[L]) > 0 && b(z[L]) !== M)
u.avisos.push({ etapaId: L, digitado: b(z[L]), vao: M, agente: e(A, L) ? A[L] : null });
H(L);
z[L] = M; A[L] = "subetapas";
if (v.iaMotivos && e(v.iaMotivos, L)) delete v.iaMotivos[L];
u.gravadas.push(L); u.mudou = true;
});
if (A) for (x in A) if (e(A, x) && A[x] === "subetapas" && !e(J, x)) D(x);
if (C) for (x in C) if (e(C, x) && !e(J, x)) { delete C[x]; G = true; }
if (C && !Object.keys(C).length) { delete B.anterior; G = true; }
if (G) u.mudou = true;
return u;
},
_vaosExec: function (s, t, u, v) {
var w = s && s.cronograma;
if (!w || typeof w !== "object" || !w.exec || w.exec.rede !== true) return null;
var x = this._contexto(u, s, this._params(s), v, !!t).P;
var y = w.marcos || {}, z = {}, A = [];
x.grupos.forEach(function (B) {
var C = B.no.id, D = e(y, C) && y[C] === true, E = B.rede ? B.rede.S : 0;
var F = !!B.rede && !D && E > 0;
var G = F ? (t ? Math.max(1, Math.ceil(E - 1e-9)) : E) : 0;
A.push({ id: C, temFolhas: !!B.rede, marco: D, vale: F, S: G, bruto: E });
if (F) z[C] = G; else if (e(z, C)) delete z[C];
});
return { porId: z, grupos: A };
},
congeladoPorAprovacao: function (s) {
if (!s || typeof s !== "object") return false;
if (e(s, "_planoDaObra")) return false;
return String((s && s.estadoAprovacao) || "").trim() === "aprovado";
},
materializarSeExec: function (s) { return this.materializarCrono(s, { seNecessario: true }); },
estimarVersaoAnterior: function (s, t) {
return this.estimar(this._semCamposNovos(s, true), this._ovSemCamposNovos(t));
},
estimarFrota: function (s, t) {
return this.estimar(this._semCamposNovos(s, false), this._ovSemCamposNovos(t));
},
_semCamposNovos: function (s, t) {
var u = s && s.cronograma, v;
if (!u || typeof u !== "object") return s;
var w = u.params && typeof u.params === "object" ? u.params : null;
var x = !!t && !!(u.exec && u.exec.rede === true);
var y = e(u, "restricoes") && u.restricoes != null;
var z = !!(w && w.opcionaisNoPrazo != null && w.opcionaisNoPrazo !== true);
var A = this.CHAVES_NOVAS_CRON, B = false, C;
for (C = 0; C < A.length; C++) if (e(u, A[C])) { B = true; break; }
var D = e(s, "_avancoDaObra") || e(s, "_iaOrc") || e(s, "_iaResumo");
if (!x && !y && !z && !B && !D) return s;
var E = {}, F = {};
for (v in s) if (e(s, v) && v !== "_avancoDaObra") E[v] = s[v];
for (v in u) if (e(u, v) && A.indexOf(v) < 0) F[v] = u[v];
if (x) {
var G = {};
for (v in u.exec) if (e(u.exec, v)) G[v] = u.exec[v];
G.rede = false; F.exec = G;
}
if (y) delete F.restricoes;
if (z) {
var H = {};
for (v in w) if (e(w, v)) H[v] = w[v];
H.opcionaisNoPrazo = true; F.params = H;
}
E.cronograma = F;
return E;
},
_ovSemCamposNovos: function (s) {
if (!s || s.opcionaisNoPrazo == null || s.opcionaisNoPrazo === true) return s;
var t = {}, u;
for (u in s) if (e(s, u)) t[u] = s[u];
delete t.opcionaisNoPrazo;
return t;
},
simularExec: function (s, t) {
var u = this, v = !!(s && s.cronograma && s.cronograma.exec && s.cronograma.exec.rede === true);
t = t == null ? !v : !!t;
function w(I) { return JSON.parse(JSON.stringify(I || {})); }
function x(I, J) {
var K = w(s); K.cronograma = K.cronograma || {};
var L = {}, M; for (M in (K.cronograma.exec || {})) L[M] = K.cronograma.exec[M];
L.rede = I; K.cronograma.exec = L;
var N = u.materializar(K, { semPiso: J, simulacao: true });
if (J) L.rede = false;
return { orc: K, mat: N };
}
var y = this._params(s), z = y.dataInicio ? null : { dataInicio: this._ch(new Date()) };
var A = this.estimar(w(s), z), B = x(t, false), C = this.estimar(B.orc, z), D = null, E = 0;
if (t) {
var F = x(true, true), G = this.estimar(F.orc, z);
D = { totalDias: G.totalDias, dataFim: G.dataFim };
E = Math.max(0, C.totalDias - G.totalDias);
}
var H = [];
A.etapas.forEach(function (I, J) {
var K = C.etapas[J];
if (K && K.duracao !== I.duracao) H.push({ etapaId: I.id, antes: I.duracao, depois: K.duracao });
});
return { ligar: t, antes: { totalDias: A.totalDias, dataFim: A.dataFim }, depois: { totalDias: C.totalDias, dataFim: C.dataFim },
arredondamento: E, semPiso: D, etapas: H, avisos: B.mat.avisos, semVao: B.mat.semVao, restauradas: B.mat.restauradas || [],
prazoTexto: this._prazoTexto(s && s.comercial && s.comercial.prazoExecucao, C) };
},
_prazoTexto: function (s, t) {
var u = /(\d+)\s*(dias?(?:\s+(?:úteis|uteis|corridos))?|meses|m[eê]s|semanas?)/i.exec(String(s == null ? "" : s));
if (!u || !t || !t.dataInicio || !t.dataFim) return null;
var v = parseInt(u[1], 10), w = u[2].toLowerCase(), x = b((t.params && t.params.diasUteisSemana) || 5) || 5;
var y = Math.round((f(t.dataFim) - f(t.dataInicio)) / 86400000);
var z = Math.max(1, Math.ceil(t.totalDias / (x * 4.345)));
var A = /^d/.test(w) ? "dias" : (/^s/.test(w) ? "semanas" : "meses");
var B = A !== "dias" ? null : (/corridos/.test(w) ? "corridos" : (/[uú]teis/.test(w) ? "uteis" : null));
var C, D = false;
if (A === "dias") {
if (B === "corridos") C = v !== y;
else if (B === "uteis") C = v !== t.totalDias;
else { C = v !== t.totalDias && v !== y; D = !C && t.totalDias !== y; }
} else C = A === "semanas" ? (v !== t.totalSemanas && v !== Math.ceil(y / 7)) : v !== z;
var E = t.dataFim, F = ("0" + E.getDate()).slice(-2) + "/" + ("0" + (E.getMonth() + 1)).slice(-2) + "/" + E.getFullYear();
var G = t.totalDias + " dias úteis (" + y + " corridos, " + z + " " + (z === 1 ? "mês" : "meses") + ", término " + F + ")";
var H = t.totalDias === 0 && !!t.opcionais;
return { texto: u[0], numero: v, unidade: A, qualificador: B, cronograma: { diasUteis: t.totalDias, corridos: y, semanas: t.totalSemanas, meses: z },
difere: C, ambiguo: D, semEscopo: H,
msg: H ? "O texto da proposta diz \"" + u[0] + "\", mas este orçamento não tem prazo CONTRATADO: todas as etapas estão marcadas como opcionais" +
(t.totalDiasComOpcionais != null ? " (com elas dentro, a obra pede " + t.totalDiasComOpcionais + " dias úteis)" : "") +
". Desmarque \"opcional\" no que o \"Valor total\" cobra antes de comparar o prazo."
: (C ? "O texto da proposta diz \"" + u[0] + "\"; o cronograma passa a dar " + G + "."
: (D ? "O texto da proposta diz \"" + u[0] + "\" sem dizer se são úteis ou corridos; o cronograma dá " + G +
". Escreva \"dias úteis\" ou \"dias corridos\" no prazo da proposta." : null)) };
},
limparEdicoes: function (s) {
if (!s) return null;
if (this.congeladoPorAprovacao(s)) return { aprovado: true, materializacao: null };
var t = s.cronograma;
if (t && typeof t === "object") {
t.duracoes = {}; t.iaMotivos = {}; t.duracoesAgente = {}; t.predecessoras = {}; t.lags = {}; t.marcos = {};
t.sub = {};
t.restricoes = {};
delete t.iaProv;
if (t.exec && typeof t.exec === "object" && !Array.isArray(t.exec)) delete t.exec.anterior;
delete t.rede; delete t.mat;
if (g(t.cal)) { delete t.cal.dur; delete t.cal.agente; }
}
return { materializacao: this.materializar(s) };
},
parsePredsSub: function (s, t, u, v) {
if (v) return this._parseRede(s, "folha", { folhas: t, selfId: u, opts: v });
var w = String(s == null ? "" : s).trim();
if (!w) return { preds: null, lags: {}, tipos: {}, invalidos: [] };
if (w === "0" || w === "-") return { preds: [], lags: {}, tipos: {}, invalidos: [] };
var x = {}, y = [], z = {}, A = {}, B = [];
d(t).forEach(function (C) { if (C && C.numero) x[String(C.numero).toLowerCase()] = C.id; });
w.split(/[,;\s]+/).forEach(function (C) {
if (!C) return;
var D = /^(\d+\.(?:\d+|g))(ii)?(?:([+\-])(\d+))?$/i.exec(C);
var E = D ? D[1].toLowerCase() : "", F = D && e(x, E) ? x[E] : null;
if (!F || F === u) { B.push(C); return; }
if (y.indexOf(F) < 0) y.push(F);
if (D[3]) z[F] = (D[3] === "-" ? -1 : 1) * parseInt(D[4], 10);
if (D[2]) A[F] = "II";
});
return { preds: y.length ? y : null, lags: z, tipos: A, invalidos: B };
},
predsTextoSub: function (s, t, u) {
if (u && Array.isArray(u.elos)) return this._textoRede(u.elos, t, u);
var v = this._elosLegiveis(this.elosDoNo(s), t, u);
if (v) return this._textoRede(v, t, { etapasNum: (u && u.etapasNum) || null, vazioExplicito: false });
if (!s || !s.preds || !s.preds.length) return s && s.predsExplicito ? "0" : "";
return s.preds.map(function (w) {
var x = s.predLag && s.predLag[w], y = !!(s.predTipo && s.predTipo[w] === "II");
return (t && t[w] != null ? t[w] : "?") + (y ? "II" : "") + (x != null ? (x < 0 ? "-" + (-x) : "+" + x) : "");
}).join(",");
},
_parseRede: function (s, t, u) {
var v = String(s == null ? "" : s).trim(), w = u.opts || {};
var x = { preds: null, lags: {}, tipos: {}, elos: [], extras: [], invalidos: [], motivos: [] };
if (!v) return x;
if (v === "0" || v === "-") { x.preds = []; return x; }
var y = d(w.extras), z = v.split(/[,;\s]+/).filter(function (I) { return !!I; });
var A = t === "etapa" && z.indexOf("0") >= 0 && z.length > 1 &&
z.every(function (I) { return I === "0" || /^t\d+/i.test(I); });
var B = {}, C = {}, D = d(t === "etapa" ? u.ordem : w.etapas), E = t === "folha" ? w.etapaId : (t === "extra" ? null : u.selfId);
d(w.folhas).forEach(function (I) { if (I && I.numero != null) { B[String(I.numero).toLowerCase()] = I; C[I.id] = I; } });
if (t === "folha") d(u.folhas).forEach(function (I) { if (I && I.numero != null && !e(B, String(I.numero).toLowerCase())) { var J = { id: I.id, numero: I.numero, etapaId: E }; B[String(I.numero).toLowerCase()] = J; C[I.id] = J; } });
var F = {}, G = [];
function H(I, J, K) { x.invalidos.push(I); var L = { token: I, motivo: J }; if (K) L.dica = K; x.motivos.push(L); }
v.split(/[,;\s]+/).forEach(function (I) {
if (!I) return;
if (/^#\d+/.test(I)) { H(I, "linha", "é o nº da linha da planilha; aqui use o nº da etapa"); return; }
if (I === "0" && A) return;
var J = /^t(\d+)(ti|ii|tt|it)?(?:([+\-])(\d{1,3}))?$/i.exec(I);
if (J) {
if (t === "folha") { H(I, "extra-folha", "tarefa sem preço se liga a etapa, não a subetapa"); return; }
var K = parseInt(J[1], 10), L = (K >= 1 && K <= y.length) ? y[K - 1] : null;
if (!L) { H(I, "numero"); return; }
if (L === u.selfId) { H(I, "propria"); return; }
if (e(F, L)) { H(I, "repetido"); return; }
F[L] = true;
x.extras.push({ i: L, t: (J[2] || "TI").toUpperCase(), l: J[3] ? (J[3] === "-" ? -1 : 1) * parseInt(J[4], 10) : 0 });
return;
}
var M = /^(e\d+|\d+(?:\.(?:\d+|g))?)(ti|ii|tt|it)?(?:([+\-])(\d{1,3}))?$/i.exec(I);
if (!M) { H(I, /^\d+(?:\.(?:\d+|g))?[a-z]+/i.test(I) ? "tipo" : "forma"); return; }
var N = M[1].toLowerCase(), O = (M[2] || "TI").toUpperCase(), P = M[3] ? (M[3] === "-" ? -1 : 1) * parseInt(M[4], 10) : null;
var Q = null, R = false;
if (N === "0") { H(I, "zero"); return; }
if (/^e\d+$/.test(N)) {
if (t !== "folha") { H(I, "forma"); return; }
var S = parseInt(N.slice(1), 10);
Q = (S >= 1 && S <= D.length) ? D[S - 1] : null;
if (!Q) { H(I, "numero"); return; }
if (Q === E) { H(I, "propria-etapa"); return; }
} else if (N.indexOf(".") < 0) {
var T = parseInt(N, 10);
if (t === "extra") {
Q = (T >= 1 && T <= D.length) ? D[T - 1] : null;
if (!Q) { H(I, "numero"); return; }
if (e(F, Q)) { H(I, "repetido"); return; }
F[Q] = true;
x.extras.push({ i: Q, t: (M[2] || "TI").toUpperCase(), l: M[3] ? (M[3] === "-" ? -1 : 1) * parseInt(M[4], 10) : 0 });
return;
}
if (t === "folha") {
H(I, "etapa-sem-e", "para depender da etapa " + T + " inteira, escreva E" + T);
return;
}
Q = (T >= 1 && T <= D.length) ? D[T - 1] : null;
if (!Q) { H(I, "numero"); return; }
if (Q === u.selfId) { H(I, "propria"); return; }
R = true;
} else {
if (t === "extra") { H(I, "extra-folha", "tarefa sem preço se liga a etapa, não a subetapa"); return; }
var U = e(B, N) ? B[N] : null;
if (!U) { H(I, "numero"); return; }
Q = U.id;
if (t === "etapa") {
if (U.etapaId === u.selfId) { H(I, "folha-da-propria"); return; }
} else {
if (Q === u.selfId) { H(I, "propria"); return; }
R = U.etapaId === E;
}
}
if (e(F, Q)) { H(I, "repetido"); return; }
F[Q] = true;
var V = { i: Q, t: O, l: P };
x.elos.push(V);
if (R) G.push(V);
});
if (x.invalidos.length) { x.extras = []; return x; }
if (t === "extra") { x.preds = null; return x; }
if (t === "etapa" && !x.elos.length && x.extras.length && !A) return x;
x.preds = [];
G.forEach(function (I) {
x.preds.push(I.i);
if (I.l != null) x.lags[I.i] = I.l;
if (I.t !== "TI") x.tipos[I.i] = I.t;
});
return x;
},
parsePredsExtra: function (s, t, u) {
var v = String(s == null ? "" : s).trim();
if (!v || v === "0" || v === "-") return { preds: null, lags: {}, tipos: {}, elos: [], extras: [], invalidos: [], motivos: [] };
return this._parseRede(v, "extra", { selfId: t, opts: u || {} });
},
_textoRede: function (s, t, u) {
if (!s.length) return (u && u.vazioExplicito === false) ? "" : "0";
var v = (u && u.etapasNum) || {};
return s.map(function (w) {
var x = e(v, w.i) ? "E" + v[w.i] : (t && t[w.i] != null ? String(t[w.i]) : "?");
var y = w.x ? (w.l ? w.l : null) : w.l;
return x + (w.t && w.t !== "TI" ? w.t : "") + (y != null ? (y < 0 ? "-" + (-y) : "+" + y) : "");
}).join(",");
},
_periodosCamada: function (s, t) {
var u = this, v = t.camada;
function w(T) {
var U = { lista: [], total: 0, meses: 0, porNo: {}, camada: v, rotulo: u.ROTULO_CAMADA, picoFrentes: 0, mesPico: null, nos: 0 };
if (T) U.erro = T; return U;
}
if (v !== "folha" && v !== "servico") return w("camada desconhecida: " + v + " (use \"folha\" ou \"servico\")");
if (!s || !Array.isArray(s.atividades)) return w("o cronograma não tem a árvore EAP — chame Cronograma.estimar(orc, override, {eap: true})");
var x = t.valores;
if (!x) return w("valores de venda ausentes — a camada detalhada só distribui preço de venda (Orcamento.valoresEAP), nunca custo");
if (x.ok === false) return w(x.motivo || "valores de venda indisponíveis");
var y = x.porId || x;
if (!s.etapas || !s.etapas.length || !s.dataInicio) return w(null);
var z = this.calendario(s), A = {};
if (!z) return w("a data de início do cronograma é inválida — corrija o campo Início da aba Cronograma.");
var B = s.dataInicio.getFullYear(), C = s.dataInicio.getMonth();
s.atividades.forEach(function (T) { if (!e(A, T.id)) A[T.id] = T; });
function D(T) { return (T.getFullYear() - B) * 12 + (T.getMonth() - C); }
var E = s.dataFim;
if (s.opcionais) s.atividades.forEach(function (T) { if (T.dataFim && T.dataFim > E) E = T.dataFim; });
var F = Math.max(1, D(E) + 1), G = [], H;
function I(T) { return Math.max(0, Math.min(F - 1, D(T))); }
var J = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
for (H = 0; H < F; H++) {
var K = new Date(B, C + H, 1);
G.push({ i: H, ano: K.getFullYear(), mes: K.getMonth(), rotulo: J[K.getMonth()] + "/" + String(K.getFullYear()).slice(2),
valor: 0, equipeDias: 0, diasUteis: 0, frentes: 0, etapas: [], nos: [] });
}
var L = Math.ceil((s.totalDias || 0) - 1e-9);
for (H = 0; H < L; H++) G[I(z.dia(H))].diasUteis++;
var M = s.atividades.filter(function (T) {
if (v === "folha") return T.tipo === "subetapa" || T.tipo === "soltos" || (T.tipo === "etapa" && T.papel === "folha");
return T.tipo === "servico" || (T.tipo === "etapa" && !(T.filhos && T.filhos.length));
});
var N = 0, O = {};
M.forEach(function (T) {
var U = [], V; for (V = 0; V < F; V++) U.push(0);
O[T.id] = U;
var W = (e(y, T.id) && y[T.id] != null) ? b(y[T.id]) : 0; N += W;
var X = T.inicio == null ? (A[T.paiId] || T) : T;
var Y = T.equipeDias || 0;
function Z(aa, ba, ca) {
G[aa].valor += ba; G[aa].equipeDias += ca; U[aa] += ba;
if (G[aa].nos.indexOf(T.id) < 0) G[aa].nos.push(T.id);
if (G[aa].etapas.indexOf(T.etapaId) < 0) G[aa].etapas.push(T.etapaId);
}
if (X.inicio == null) { Z(0, W, Y); return; }
var _ = Math.ceil(Math.max(0, (X.fim || 0) - X.inicio) - 1e-9);
if (!_) { Z(I(z.dia(X.inicio)), W, Y); return; }
for (var $ = 0; $ < _; $++) Z(I(z.dia(X.inicio + $)), W / _, Y / _);
});
var P = 0, Q = false;
G.forEach(function (T) {
T.frentes = T.diasUteis ? Math.round((T.equipeDias / T.diasUteis) * 10) / 10 : 0;
P += T.valor; T.acum = P;
T.pct = N ? (T.valor / N) * 100 : 0;
T.acumPct = N ? (P / N) * 100 : 0;
if (T.acumPct > 100.005 || T.acumPct < -0.005) Q = true;
});
if (Q) {
var R = M.filter(function (T) { return e(y, T.id) && b(y[T.id]) < 0; });
return w((R.length ? (v === "folha" ? "a subetapa " : "o serviço ") + R[0].numero + " (" + String(R[0].nome || "").slice(0, 40) + ") tem valor negativo (desconto)" +
(R.length > 1 ? " — e mais " + (R.length - 1) : "") : "a distribuição tem valor negativo") +
" e a curva por " + (v === "folha" ? "subetapa" : "serviço") + " passaria de 100% — lance o desconto como item dentro das subetapas que ele abate, ou use a distribuição por etapa.");
}
var S = G.reduce(function (T, U) { return U.frentes > (T ? T.frentes : -1) ? U : T; }, null);
return { lista: G, total: N, meses: G.length, porNo: O, picoFrentes: S ? S.frentes : 0, mesPico: S,
camada: v, rotulo: this.ROTULO_CAMADA, nos: M.length };
},
_restricoes: function (s, t) {
var u = s && s.cronograma, v = u && u.restricoes, w = [], x = [], y;
if (!v || typeof v !== "object" || Array.isArray(v)) return null;
var z = {};
d(t).forEach(function (D) { if (D && D.id != null) z[D.id] = true; });
for (y in v) {
if (!e(v, y)) continue;
var A = v[y];
if (!A || typeof A !== "object" || Array.isArray(A)) { x.push({ id: y, motivo: "forma" }); continue; }
var B = String(A.tipo == null ? "" : A.tipo).toLowerCase().trim();
var C = String(A.data == null ? "" : A.data).slice(0, 10);
if (B !== "nia" && B !== "tae") { x.push({ id: y, motivo: "tipo" }); continue; }
if (!/^\d{4}-\d{2}-\d{2}$/.test(C)) { x.push({ id: y, motivo: "data" }); continue; }
if (!e(z, y)) { x.push({ id: y, motivo: "etapa" }); continue; }
w.push({ id: y, tipo: B, data: C });
}
if (!w.length && !x.length) return null;
return { lista: w, invalidos: x };
},
_aplicarRestricoes: function (s, t, u, v, w, x, y, z, A, B) {
var C = this, D = {}, E = false, F = [], G = null;
if (!B) B = this.calendario({ dataInicio: v, params: w, feriados: { mapa: x.mapa } });
var H = Math.ceil(y + z) + 10;
function I(L) { var M = String(L).split("-"); return M[2] + "/" + M[1] + "/" + M[0]; }
function J(L) { for (var M = 0; M < t.length; M++) if (t[M].id === L) return M + 1; return "?"; }
s.lista.forEach(function (L) {
var M = new Date(L.data + "T00:00:00");
if (isNaN(M.getTime()) || !B) { s.invalidos.push({ id: L.id, motivo: "data" }); return; }
var N = f(M), O = B.indice(N, H);
if (O < 0) O = 0;
else if (f(B.dia(O)) < N) O = O + 1;
L.indice = O;
if (L.tipo === "nia") { D[L.id] = O; E = true; }
});
if (E) { G = {}; A(D, G); }
var K = t.reduce(function (L, M) { return M.foraDoPrazo ? L : Math.max(L, M.fim); }, 0);
s.lista.forEach(function (L) {
var M = u[L.id];
if (!M || L.indice == null) return;
var N = G && e(G, L.id) ? G[L.id] : M.inicio;
var O = L.tipo === "tae" && M.fim > L.indice;
M.restricao = { tipo: L.tipo, data: L.data, indice: L.indice, inicioRede: N,
ativa: L.tipo === "nia" && M.inicio === L.indice && L.indice > N, estourada: O };
if (O) F.push({ tipo: "tae", etapaId: L.id, data: L.data, fim: M.fim, indice: L.indice,
msg: "Etapa " + J(L.id) + ": a restrição “terminar até " + I(L.data) + "” não é cumprida — o plano de hoje termina " +
(M.fim - L.indice) + " dia(s) útil(eis) depois. A restrição avisa; ela não encurta a etapa nem empurra as outras." });
});
s.invalidos.forEach(function (L) {
F.push({ tipo: "invalida", etapaId: L.id, motivo: L.motivo,
msg: L.motivo === "etapa" ? "Uma data fixada aponta para uma etapa que não existe mais neste orçamento — ela foi ignorada."
: "Data fixada em formato inválido (" + L.motivo + ") — ela foi ignorada; o cronograma seguiu pela rede." });
});
return { totalDias: K, saida: { lista: s.lista, invalidos: s.invalidos, avisos: F } };
},
VERSAO_RECURSO: { rede: "1.2.82", extras: "1.2.82", cal: "1.2.82", avanco: "1.2.82" },
RECURSOS_PADRAO: { motor: true, rede: true, extras: true, cal: true, avanco: true, bases: true, seloTardio: true, historico: true, filtro: true, pilha: true, sino: true },
_recursos: null,
recursos: function () {
var s = {}, t, u = this.RECURSOS_PADRAO, v = this._recursos;
for (t in u) if (e(u, t)) s[t] = !(v && e(v, t) && v[t] === false);
return s;
},
definirRecursos: function (s) {
var t = {}, u, v = this.RECURSOS_PADRAO;
if (s && typeof s === "object") for (u in v) if (e(v, u) && e(s, u) && s[u] === false) t[u] = false;
this._recursos = t;
return this.recursos();
},
_cmpVersao: function (s, t) {
var u = String(s).split("."), v = String(t).split("."), w, x, y;
for (w = 0; w < 3; w++) {
x = parseInt(u[w] || 0, 10); y = parseInt(v[w] || 0, 10);
if (x > y) return 1;
if (x < y) return -1;
}
return 0;
},
_versaoMotor: function () {
var s = this.VERSAO_RECURSO, t, u = "0.0.0";
for (t in s) if (e(s, t) && this._cmpVersao(s[t], u) > 0) u = s[t];
return u;
},
suporta: function (s) {
var t = s && s.cronograma, u = t && typeof t === "object" ? t.mat : null;
if (!u || typeof u !== "object" || Array.isArray(u)) return { ok: true, requer: null, desconhecidos: [] };
var v = [], w = this.VERSAO_RECURSO, x = u.requer == null ? null : String(u.requer);
d(u.recursos).forEach(function (z) { if (!e(w, String(z)) && v.indexOf(String(z)) < 0) v.push(String(z)); });
var y = !v.length && !(x && this._cmpVersao(x, this._versaoMotor()) > 0);
return { ok: y, requer: x, desconhecidos: v };
},
_folhasDe: function (s) {
var t = {};
d(s && s.etapas).forEach(function (u) {
if (!u) return;
var v = d(u.subetapas), w = {}, x = {}, y = 0, z = false;
v.forEach(function (A) { if (A && A.id != null) { w[A.id] = true; x[A.id] = 0; } });
d(u.itens).forEach(function (A) { if (A.subEtapaId && w[A.subEtapaId]) x[A.subEtapaId]++; else y++; });
v.forEach(function (A) { if (A && A.id != null && x[A.id] && !e(t, A.id)) { t[A.id] = u.id; z = true; } });
if (z && y) t[u.id + "~g"] = u.id;
});
return t;
},
_ganchosAvanco: function (s, t, u, v) {
var w = {}, x = {}, y = {};
d(s && s.etapas).forEach(function (B) { if (B && B.id != null) w[B.id] = true; });
Object.keys(u || {}).forEach(function (B) { x[u[B]] = true; });
if (v) d(v.lista).forEach(function (B) { if (B && B.id != null) y[B.id] = true; });
var z = h(t, "exec"), A = !!(z && z.rede === true);
return {
noExiste: function (B) { return e(w, B) || e(u, B) || e(y, B); },
mandaNaData: function (B, C) {
if (e(y, B)) return true;
if (e(u, B)) return A;
if (!e(x, B)) return true;
return A ? !!(C && C.rs === 1) : true;
}
};
},
_efetivas: function (s, t, u, v) {
var w = this._mod("CronoRede"), x = { etapas: {}, folhas: {}, datas: {}, substituidas: [], avisos: [] };
if (!t || !w) return x;
["etapas", "folhas"].forEach(function (y) {
Object.keys(t[y]).forEach(function (z) {
var A = w.efetiva(s, t, y, z);
x[y][z] = A;
if (A.substituida) x.substituidas.push({ nivel: y, id: z, de: A.substituida });
});
});
Object.keys(t.datas).forEach(function (y) {
var z = t.datas[y], A = e(u, y), B = A ? u[y] : y;
var C = A ? w.TIPOS_DATA.folha : w.TIPOS_DATA.etapa;
if (!A && !e(v, y)) { x.avisos.push({ tipo: "rede-data-inexistente", id: y }); return; }
if (C.indexOf(z.t) < 0) { x.avisos.push({ tipo: "rede-tipo", nivel: "datas", id: y, t: z.t }); return; }
if (!z.d && z.t !== "mtp" && !(z.t === "tae" && !A)) { x.avisos.push({ tipo: "rede-forma", nivel: "datas", id: y }); return; }
if (z.d && k(z.d) == null) { x.avisos.push({ tipo: "rede-forma", nivel: "datas", id: y }); return; }
var D = z.s === w.assinatura(s, "datas", B);
var E = { t: z.t, d: z.d, dono: B, folha: A, fonte: D ? "rede" : "legado" };
if (D && z.t === "tae" && !A) {
E.marca = w.marcaTae(s, t, y);
if (!E.marca) { x.avisos.push({ tipo: "rede-marca-tae-invalida", id: y }); E.fonte = "legado"; }
}
x.datas[y] = E;
if (!D) x.substituidas.push({ nivel: "datas", id: y, de: { t: z.t, d: z.d || null } });
});
return x;
},
ORDEM_RECURSOS: ["rede", "extras", "cal", "avanco"],
_ext: function (s, t) {
var u = s && s.cronograma;
if (!g(u)) return null;
var v = this._mod("CronoRede");
var w = { rede: null, extras: null, cal: null, avanco: null, mtp: false, precisaInicio: false, pendente: false,
soMat: false, efetivas: null, folhaDe: null, recursos: [], ini: null };
var x = null;
if (e(u, "rede") && v) {
x = v.normalizar(u.rede);
if (x && (i(x.etapas) || i(x.folhas) || i(x.datas) || x.avisos.length)) { w.rede = x; w.recursos.push("rede"); }
else x = null;
}
var y = e(u, "extras") ? this._mod("CronoExtras") : null, z = null;
if (y && y.pronto) {
z = this._folhasDe(s);
var A = {};
Object.keys(z).forEach(function (K) { A[K] = true; });
d(s.etapas).forEach(function (K) { d(K && K.itens).forEach(function (L) { if (L && typeof L.id === "string" && L.id.indexOf("x_") === 0) A[L.id] = true; }); });
var B = y.normalizar(u.extras, d(s.etapas), A);
if (B.lista.length) { w.extras = B; w.recursos.push("extras"); }
}
var C = e(u, "cal") ? this._mod("CronoCal") : null, D = null;
if (C && C.pronto) {
D = C.contexto(u.cal, this._feriadoFn(this._params(s, t)), this._nosDoCal(s, z || this._folhasDe(s)));
if (D && D.usados.length) { w.cal = D; w.recursos.push("cal"); }
else if (D) w.calAvisos = D.avisos;
}
var E = (s && s._planoDaObra && s._avancoDaObra != null) ? this._mod("CronoAvanco") : null;
if (E && E.pronto) {
z = z || this._folhasDe(s);
var F = E.ler(s._avancoDaObra, this._ganchosAvanco(s, u, z, w.extras));
if (F.corteMs != null && F.lista.length) { w.avanco = F; w.recursos.push("avanco"); }
else if (F.avisos.length || F.descartadas.length) { w.avancoAvisos = F.avisos; w.avancoDescartadas = F.descartadas; }
}
var G = h(u, "mat");
var H = !!G && (i(h(G, "etapas")) || i(h(G, "folhas")) || i(h(G, "restricoes")) || i(h(G, "pend")));
if (!w.recursos.length && !H && !(w.calAvisos && w.calAvisos.length) && !(w.avancoAvisos && w.avancoAvisos.length)
&& !(w.avancoDescartadas && w.avancoDescartadas.length)) return null;
if (!w.recursos.length) w.soMat = true;
var I = {};
d(s.etapas).forEach(function (K) { if (K && K.id != null) I[K.id] = true; });
w.folhaDe = z || this._folhasDe(s);
w.efetivas = this._efetivas(u, x, w.folhaDe, I);
Object.keys(w.efetivas.datas).forEach(function (K) {
var L = w.efetivas.datas[K];
if (L.fonte === "rede" && L.t === "mtp") w.mtp = true;
});
w.extrasLigadas = !!(w.extras && w.extras.lista.some(function (K) { return K.sucs.length > 0; }));
w.precisaInicio = w.mtp || w.extrasLigadas || !!w.cal || !!w.avanco;
var J = this._params(s, t).dataInicio;
w.ini = J ? String(J).slice(0, 10) : null;
w.pendente = w.precisaInicio && k(w.ini) == null;
return w;
},
_extSemDatas: function (s) {
var t = j(s), u = s.efetivas, v = j(u), w = {};
Object.keys(u.datas).forEach(function (y) { if (u.datas[y].t !== "mtp") w[y] = u.datas[y]; });
v.datas = w;
t.efetivas = v; t.cal = null; t.avanco = null; t.mtp = false; t.precisaInicio = false; t.pendente = false;
if (s.extras) {
var x = j(s.extras);
x.lista = s.extras.lista.map(function (y) { var z = j(y); z.sucs = []; return z; });
x.semInicio = true;
t.extras = x;
}
t.extrasLigadas = false;
return t;
},
_matTem: function (s, t) {
var u = h(s && s.cronograma, "mat");
return !!u && Array.isArray(u.recursos) && u.recursos.indexOf(t) > -1;
},
_requerDe: function (s) {
var t = this, u = null;
d(s).forEach(function (v) { var w = t.VERSAO_RECURSO[v]; if (w && (u == null || t._cmpVersao(w, u) > 0)) u = w; });
return u;
},
_marcaDesligado: function (s, t) {
var u = s && s.cronograma, v = false, w = this.CHAVES_NOVAS_CRON;
if (g(u)) for (var x = 0; x < w.length; x++) if (e(u, w[x])) { v = true; break; }
if (v || (s && s._avancoDaObra != null)) t.compat = { requer: null, suporta: true, recursos: [], desligado: true, avisos: [] };
return t;
},
CHAVES_NOVAS_CRON: ["rede", "cal", "extras", "mat"],
_comoFrota: function (s) {
if (!s || typeof s !== "object") return s;
var t = s.cronograma, u = this.CHAVES_NOVAS_CRON, v = !!t && typeof t === "object" && !Array.isArray(t), w = false, x, y;
if (v) for (x = 0; x < u.length; x++) if (e(t, u[x])) { w = true; break; }
if (!w && !e(s, "_avancoDaObra") && !e(s, "_iaOrc") && !e(s, "_iaResumo")) return s;
var z = {};
for (y in s) if (e(s, y) && y !== "_avancoDaObra") z[y] = s[y];
if (v) {
var A = {};
for (y in t) if (e(t, y) && u.indexOf(y) < 0) A[y] = t[y];
z.cronograma = A;
}
z._lerComoLegado = true;
return z;
},
_planejado: function (s) {
var t = s && s.cronograma;
if (!g(t)) return { orc: s, avisos: [], limpeza: false };
var u = j(s), v = j(t);
["duracoes", "duracoesAgente", "marcos", "restricoes"].forEach(function (x) { if (g(t[x])) v[x] = j(t[x]); });
if (g(t.sub)) {
v.sub = j(t.sub);
["duracoes", "agente", "marcos"].forEach(function (x) { if (g(t.sub[x])) v.sub[x] = j(t.sub[x]); });
}
u.cronograma = v;
var w = this.desprojetar(v, "leitura");
return { orc: u, avisos: w.avisos, limpeza: w.limpeza };
},
_planejadoSemDatas: function (s) {
var t = s && s.cronograma;
if (!g(t)) return s;
var u = j(s), v = j(t);
delete v.extras;
if (g(t.cal)) { v.cal = j(t.cal); delete v.cal.de; }
u.cronograma = v;
if (e(s, "_avancoDaObra")) u._avancoDaObra = null;
return u;
},
_estimarAncorado: function (s, t, u, v) {
var w = this._estimarBase(this._comoFrota(s), t, u);
var x = v.efetivas || { etapas: {}, substituidas: [] };
if (v.rede) {
w.etapas.forEach(function (E) {
var F = x.etapas[E.id];
if (!F || F.fonte !== "rede" || F.c) return;
var G = {}, H = {};
d(F.elos).forEach(function (I) { if (I.t !== "TI") G[I.i] = I.t; if (I.l != null) H[I.i] = I.l; });
if (i(G)) E.predTipoRede = G;
if (i(H)) E.predLagTipo = H;
});
w.rede = { avisos: this._avisosSubstituidas(s, x).concat(x.avisos || []), substituidas: x.substituidas };
}
var y = h(s.cronograma, "mat"), z = y ? y.div : null;
var A = g(z) && Array.isArray(z.cods) ? z.cods : [], B = this.CATALOGO_DIV, C = [];
A.forEach(function (E) { if (E === "D-PENDENTE" || B.indexOf(E) < 0) C.push(E); });
var D = [];
if (C.length) D.push({ tipo: "nao-garantido", cods: C,
msg: "Este orçamento foi aprovado com datas que não consegui garantir para aparelhos com versão anterior do app (" + C.join(", ") +
"). A data aprovada é a gravada; confira o prazo impresso na proposta antes de enviar." });
w.compat = { requer: this._requerDe(v.recursos), suporta: true, recursos: v.recursos.slice(), avisos: D };
return w;
},
CATALOGO_DIV: ["D-FOLHA-INI", "D-INICIO-FRENTE", "D-TETO", "D-CRIT", "D-VAO0", "D-VELHA", "D-AVANCO-PENDENTE", "D-INICIO-VELHO",
"D-PENDENTE", "D-SEM-SOMBRA", "D-175", "D-INICIAR-1281", "D-IA-TEXTO", "D-ESPERA-AVANCO"],
DIV_NAO_DATA: ["D-ESPERA-AVANCO"],
divEhData: function (s) {
var t = this, u = false;
d(s).forEach(function (v) { if (t.DIV_NAO_DATA.indexOf(String(v)) < 0) u = true; });
return u;
},
_avisosSubstituidas: function (s, t) {
var u = [], v = {};
d(s && s.etapas).forEach(function (w, x) { if (w) v[w.id] = x + 1; });
d(t && t.substituidas).forEach(function (w) {
var x = w.nivel === "datas" ? "A restrição de data" : "O “Depende de”";
var y = e(v, w.id) ? "da etapa " + v[w.id] : "da subetapa";
u.push({ tipo: "rede-substituida", nivel: w.nivel, id: w.id,
msg: x + " " + y + " foi alterado num aparelho com versão anterior do app (ou por um recurso que ainda não conhece TT/IT): " +
"vale o que ficou gravado lá. Confira e digite de novo se quiser a ligação ou a restrição desta versão." });
});
return u;
},
LIM_REGUA: 3700,
_regua: function (s) {
var t = this.LIM_REGUA;
function u(w) { return f(s.dia(w < 0 ? 0 : w)); }
function v(w) {
var x = s.indice(w, t);
if (x < 0) return 0;
return u(x) < w ? x + 1 : x;
}
return { dia: u, phi: v };
},
_deslocTI: function (s, t, u, v) {
if (s === "II") return t - u;
if (s === "TT") return t - v;
if (s === "IT") return t - u - v;
return t;
},
_grupoInteg: function (s, t, u, v, w, x, y) {
var z = s.folhasRede, A = {}, B = { etapaId: s.no.id, ordem: [], porId: {}, lista: [], succ: {} };
z.forEach(function (F) { A[F.id] = true; });
z.forEach(function (F, G) {
var H = { id: F.id, D: F.dur, marco: !!F.marco, fr: F, elos: [], ef: t.folhas[F.id] || null, explicito: false };
var I = u ? H.ef : null, J = {};
function K(L, M, N, O) {
if (e(J, L)) { y({ tipo: "rede-elo-repetido", nivel: "folhas", id: F.id, elo: L }); return; }
J[L] = true;
H.elos.push({ p: L, tipo: M, L: N, fonte: O });
}
if (I && I.fonte === "rede" && !I.c) {
H.explicito = true; H.rede = true;
d(I.elos).forEach(function (L) {
if (L.i === F.id) { y({ tipo: "rede-elo-proprio", nivel: "folhas", id: F.id }); return; }
if (e(A, L.i)) { K(L.i, L.t, L.l, "rede"); return; }
if (e(v, L.i)) { x.push({ Ep: v[L.i], Ef: s.no.id, pf: L.i, f: F.id, tipo: L.t, lag: L.l }); return; }
if (e(w, L.i)) {
if (L.i === s.no.id) { y({ tipo: "rede-elo-proprio", nivel: "folhas", id: F.id, elo: L.i }); return; }
x.push({ Ep: L.i, Ef: s.no.id, pf: null, f: F.id, tipo: L.t, lag: L.l });
return;
}
y({ tipo: "rede-elo-inexistente", nivel: "folhas", id: F.id, elo: L.i });
});
} else if (I && I.fonte === "rede" && I.c) {
H.cascata = true;
if (G > 0) K(z[G - 1].id, "TI", null, "cascata");
} else {
H.explicito = !!F.predsExplicito;
d(F.preds).forEach(function (L) {
var M = e(F.predLag, L) ? F.predLag[L] : null;
if (F.predTipo[L] === "II") K(L, "II", M != null ? M : 0, "legado");
else K(L, "TI", M, "legado");
});
}
B.porId[F.id] = H; B.lista.push(H);
});
var C = {}, D = [], E;
B.lista.forEach(function (F) { C[F.id] = F.elos.length; B.succ[F.id] = []; });
B.lista.forEach(function (F) { F.elos.forEach(function (G) { B.succ[G.p].push(F.id); }); });
B.lista.forEach(function (F) { if (!C[F.id]) D.push(F.id); });
while (D.length) { E = D.shift(); B.ordem.push(E); B.succ[E].forEach(function (F) { if (--C[F] === 0) D.push(F); }); }
if (B.ordem.length < B.lista.length) B.lista.forEach(function (F) { if (B.ordem.indexOf(F.id) < 0) { F.cicloDep = true; B.ordem.push(F.id); } });
return B;
},
_redeAbsInteg: function (s, t, u, v) {
var w = {}, x = t.pisoFolha || {}, y = v && v.O, z = v && v.CCm, A = v && v.CC;
var B = !!(v && v.temCal), C = !!(v && v.temAv), D = (v && v.AV) || {}, E = v && v.CAvm;
var F = v && v.C, G = v && v.CD;
var H = B || C;
function I(L) { return L ? E.estadoDe(L) : null; }
function J(L, M, N) {
if (L) { var O = z.consumir(L, M, N); return O != null ? O : M; }
if (!(N > 0)) return y.dia(y.phi(M));
return y.dia(y.phi(M) + Math.ceil(N) - 1);
}
function K(L, M, N) {
if (!(N > 0)) return M;
if (L) { var O = z.avancar(L, M, N); return O != null ? O : M; }
return y.dia(y.phi(M) + Math.ceil(N));
}
s.ordem.forEach(function (L) {
var M = s.porId[L], N = t.esO, O = null, P = {}, Q = [];
var R = H ? (t.esD != null ? t.esD : y.dia(t.esO)) : null;
M.elos.forEach(function (ga) {
var ha = w[ga.p];
if (!ha) return;
var ia = ga.L != null ? ga.L : (ga.tipo === "TI" ? -Math.floor(u * (ha.fimO - ha.iniO)) : 0), ja = ga.tipo;
P[ga.p] = ia;
if (B && (ja === "TT" || ja === "IT") && M.calProprio) ja = "TI";
if (ja === "TI") {
N = Math.max(N, ha.fimO + ia);
if (H) R = Math.max(R, (ia === 0 && ha.BD != null) ? ha.BD : y.dia(ha.fimO + ia));
if (C) Q.push({ id: ga.p, cD: (ia === 0 && ha.BD != null) ? ha.BD : y.dia(ha.fimO + ia) });
} else if (ja === "II") {
N = Math.max(N, ha.iniO + ia);
if (H) R = Math.max(R, ia !== 0 ? y.dia(ha.iniO + ia) : (ha.calId === M.calId && ha.iniD != null ? ha.iniD : (ha.iniPermD != null ? ha.iniPermD : y.dia(ha.iniO))));
} else O = o(O, (ja === "TT" ? ha.fimO : ha.iniO) + ia);
});
if (e(x, L) && x[L] > N) N = x[L];
if (H) {
if (M.pisoD != null && M.pisoD > R) R = M.pisoD;
if (y.phi(R) < N) R = y.dia(N);
}
var S = C ? D[L] : null, T = S ? I(S) : null;
if (C && !S && s.resumida) { S = s.resumida; T = "concluida"; }
if (C && (T === "concluida" || T === "iniciada")) {
var U = (B && M.calProprio) ? A.ctxDe[M.calId] : null;
var V = (B && M.calProprio) ? M.durF : M.D;
var W = k(S.i), X = { id: L, L: P, calId: M.calId || null, iniPermD: R };
X.iniD = W; X.iniO = y.phi(W);
if (T === "concluida") {
X.BD = l(k(S.f), 1); X.ultDia = k(S.f);
X.fimO = Math.max(X.iniO, y.phi(X.BD));
X.avEstado = "concluida";
} else {
var Y = (S.r != null) ? Math.max(0, V - S.r) : Math.round(V * ((S.p == null ? 0 : S.p) / 100));
var Z = (S.r != null) ? S.r : Math.max(1, V - Y);
var _ = Math.max(G, K(U, W, Y));
Q.forEach(function (ga) {
var ha = D[ga.id];
if (ha && I(ha) === "concluida") return;
if (ga.cD > _) _ = ga.cD;
});
var $ = J(U, _, Z);
X.BD = l($, 1); X.ultDia = $;
X.fimO = y.phi(X.BD);
if (O != null && X.fimO < O && !(B && M.calProprio)) { X.fimO = O; X.BD = y.dia(O); }
if (X.fimO <= X.iniO) X.fimO = X.iniO + 1;
X.avEstado = "andamento"; X.avFeito = Y; X.avRest = Z;
}
X.foraSeq = X.iniO < N;
w[L] = X;
return;
}
var aa = N, ba = R, ca = N;
if (C) { aa = Math.max(aa, F); if (ba != null && G != null && ba < G) ba = G; }
if (O != null && !(B && M.calProprio)) { aa = Math.max(aa, O - M.D); ca = Math.max(N, O - M.D); if (H) ba = Math.max(ba, y.dia(aa)); }
if (B && M.calProprio) {
var da = A.ctxDe[M.calId], ea = da ? z.primeiroDia(da, ba) : null, fa = ea != null ? z.consumir(da, ea, M.durF) : null;
if (fa != null) {
if (C) { aa = Math.max(aa, F); if (ba < G) ba = G; ea = z.primeiroDia(da, ba); fa = ea != null ? z.consumir(da, ea, M.durF) : null; }
}
if (fa != null) {
w[L] = { id: L, iniO: aa, fimO: Math.max(aa, y.phi(l(fa, 1))), L: P,
iniD: ea, BD: l(fa, 1), ultDia: fa, calId: M.calId, iniPermD: ba };
return;
}
}
w[L] = { id: L, iniO: aa, fimO: aa + M.D, L: P };
if (H) { w[L].iniD = y.dia(aa); w[L].BD = y.dia(aa + M.D); w[L].calId = M.calId || null; w[L].iniPermD = ba; }
if (C) { w[L].avEstado = aa > ca ? "empurrada" : "nao-iniciada"; w[L].avEmpurrado = Math.max(0, aa - ca); }
});
return w;
},
_extremos: function (s) {
var t = null, u = null;
for (var v in s) if (e(s, v)) { t = p(t, s[v].iniO); u = o(u, s[v].fimO); }
return { ini: t, fim: u };
},
_idaVoltaIntegrada: function (s, t, u, v, w, x, y, z) {
var A = this, B = t.cronograma || {};
var C = v.efetivas || { etapas: {}, folhas: {}, datas: {} };
var D = v.folhaDe || {};
var E = v.cal || null;
var F = h(B, "exec"), G = !!(F && F.rede === true);
var H = u.paralelismo || 0;
var I = {};
s.forEach(function (Ha) { I[Ha.id] = Ha; });
var J = (C.avisos || []).slice(), K = [], L = {};
function M(Ha) {
var Ia = Ha.tipo + "|" + (Ha.id || "") + "|" + (Ha.elo || "");
if (e(L, Ia)) return;
L[Ia] = true; J.push(Ha);
}
var N = (t.cronograma && t.cronograma.predecessoras) || {};
var O = (t.cronograma && t.cronograma.lags) || {};
var P = [], Q = {}, R = [];
s.forEach(function (Ha, Ia) {
var Ja = { id: Ha.id, i: Ia, et: Ha, D: Ha.duracao, marco: !!Ha.marco, fora: !!Ha.foraDoPrazo, elos: [], cruzIn: [], ef: C.etapas[Ha.id] || null };
P.push(Ja); Q[Ha.id] = Ja;
});
P.forEach(function (Ha, Ia) {
Ha.porExtras = [];
var Ja = Ha.et, Ka = Ha.ef, La = {};
function Ma(Ta, Ua, Va, Wa) {
if (e(La, Ta)) { M({ tipo: "rede-elo-repetido", nivel: "etapas", id: Ha.id, elo: Ta }); return; }
La[Ta] = true;
Ha.elos.push({ p: Ta, tipo: Ua, L: Va, fonte: Wa });
if (x && Wa !== "cascata" && I[Ta].foraDoPrazo && K.indexOf(Ha.id + "|" + Ta) < 0) K.push(Ha.id + "|" + Ta);
}
if (Ka && Ka.fonte === "rede" && !Ka.c) {
Ha.rede = true;
Ja.predsExplicito = true;
d(Ka.elos).forEach(function (Ta) {
if (Ta.i === Ha.id) { M({ tipo: "rede-elo-proprio", nivel: "etapas", id: Ha.id }); return; }
if (e(I, Ta.i)) { Ma(Ta.i, Ta.t, Ta.l, "rede"); return; }
if (e(D, Ta.i)) {
if (D[Ta.i] === Ha.id) { M({ tipo: "rede-elo-proprio", nivel: "etapas", id: Ha.id, elo: Ta.i }); return; }
R.push({ Ep: D[Ta.i], Ef: Ha.id, pf: Ta.i, f: null, tipo: Ta.t, lag: Ta.l });
return;
}
M({ tipo: "rede-elo-inexistente", nivel: "etapas", id: Ha.id, elo: Ta.i });
});
return;
}
var Na = !!(Ka && Ka.fonte === "rede" && Ka.c);
Ha.cascataRede = Na;
var Oa = Na ? undefined : N[Ha.id], Pa = Na ? {} : (O[Ha.id] || {}), Qa = [], Ra;
Ja.predsExplicito = Object.prototype.toString.call(Oa) === "[object Array]";
if (Ja.predsExplicito) {
for (Ra = 0; Ra < Oa.length; Ra++) if (Oa[Ra] !== Ja.id && I[Oa[Ra]] && Qa.indexOf(Oa[Ra]) < 0) Qa.push(Oa[Ra]);
} else if (Ia > 0) {
var Sa = Ia - 1;
while (x && Sa >= 0 && s[Sa].foraDoPrazo) Sa--;
if (Sa >= 0) Qa.push(s[Sa].id);
}
Qa.forEach(function (Ta) {
var Ua = Pa[Ta];
Ma(Ta, "TI", (Ua != null && isFinite(b(Ua))) ? Math.round(b(Ua)) : null, Ja.predsExplicito ? "legado" : "cascata");
});
});
var S = v.extras || null, T = [];
if (S) {
S.lista.forEach(function (Ha, Ia) {
var Ja = { id: Ha.id, i: s.length + Ia, extra: true, x: Ha, et: null, D: Ha.dur, marco: Ha.dur === 0, fora: false, elos: [], cruzIn: [], ef: null, porExtras: [] };
P.push(Ja); Q[Ha.id] = Ja; T.push(Ja);
});
T.forEach(function (Ha) {
Ha.x.preds.forEach(function (Ia) {
if (!e(Q, Ia.i)) return;
Ha.elos.push({ p: Ia.i, tipo: Ia.t, L: Ia.l, fonte: "extra" });
});
Ha.x.sucs.forEach(function (Ia) {
var Ja = Q[Ia.i];
if (!Ja || Ja.extra) return;
Ja.elos.push({ p: Ha.id, tipo: Ia.t, L: Ia.l, fonte: "extra" });
Ja.porExtras.push({ id: Ha.id, numero: S.numero[Ha.id], tipo: Ia.t, lag: Ia.l });
});
});
}
var U = false, V = false, W;
for (W in C.folhas) if (e(C.folhas, W) && C.folhas[W].fonte === "rede") U = true;
for (W in C.datas) if (e(C.datas, W) && C.datas[W].folha && C.datas[W].fonte === "rede") V = true;
if (!G && (U || V)) M({ tipo: "rede-folha-modo-padrao",
msg: "Há ligações ou restrições digitadas em subetapas, mas o prazo não está detalhado pelas subetapas — elas não mudam as datas. Ligue \"Detalhar o prazo pelas subetapas\" para valerem." });
var X = false;
if (G && v.avanco) {
v.avanco.lista.forEach(function (Ha) { if (e(D, Ha.id)) X = true; });
}
var Y = R.length > 0 || (G && (U || V || X));
var Z = {}, _ = 0;
if (Y) {
var $ = A._contexto(w, t, A._params(t), z || null, false).P;
_ = $.parSub;
$.grupos.forEach(function (Ha) {
if (Ha.folhasRede && Ha.folhasRede.length) Z[Ha.no.id] = A._grupoInteg(Ha, C, G, D, I, R, M);
});
}
var aa = {}, ba = {};
for (W in C.datas) {
if (!e(C.datas, W)) continue;
var ca = C.datas[W];
if (ca.fonte !== "rede") continue;
if (ca.folha) { if (G && Z[ca.dono] && Z[ca.dono].porId[W]) ba[W] = ca; continue; }
if (e(Q, W)) aa[W] = ca;
}
var da = {};
R.forEach(function (Ha) {
if (!e(I, Ha.Ep) || !e(I, Ha.Ef) || Ha.Ep === Ha.Ef) return;
(da[Ha.Ef] = da[Ha.Ef] || []).push(Ha);
});
P.forEach(function (Ha) {
var Ia = [], Ja = [];
Ha.elos.forEach(function (Ka) {
if (Ia.indexOf(Ka.p) < 0) Ia.push(Ka.p);
if (!Q[Ka.p].extra && Ja.indexOf(Ka.p) < 0) Ja.push(Ka.p);
});
Ha.cruzIn = da[Ha.id] || [];
Ha.cruzIn.forEach(function (Ka) { if (Ia.indexOf(Ka.Ep) < 0) Ia.push(Ka.Ep); if (Ja.indexOf(Ka.Ep) < 0) Ja.push(Ka.Ep); });
Ha.preds = Ia;
Ha.predsEt = Ja;
if (Ha.cruzIn.length) Ha.et.predsExplicito = true;
});
var ea = P.filter(function (Ha) { return !Ha.extra; });
var fa = {}, ga = {}, ha = [], ia = [], ja;
ea.forEach(function (Ha) { fa[Ha.id] = Ha.predsEt.length; ga[Ha.id] = []; });
ea.forEach(function (Ha) { Ha.predsEt.forEach(function (Ia) { ga[Ia].push(Ha.id); }); });
ea.forEach(function (Ha) { if (!fa[Ha.id]) ia.push(Ha.id); });
while (ia.length) { ja = ia.shift(); ha.push(ja); ga[ja].forEach(function (Ha) { if (--fa[Ha] === 0) ia.push(Ha); }); }
var ka = ha.length < ea.length;
if (ka) ea.forEach(function (Ha) { if (ha.indexOf(Ha.id) < 0) { Ha.et.cicloDep = true; ha.push(Ha.id); } });
var la = {};
ha.forEach(function (Ha, Ia) { la[Ha] = Ia; });
var ma = {}, na = [];
if (T.length) {
var oa = {}, pa = {}, qa = {}, ra = {}, sa = [], ta = [];
P.forEach(function (Ha) { qa[Ha.id] = []; });
P.forEach(function (Ha) {
var Ia = [];
Ha.preds.forEach(function (Ja) {
if (!Ha.extra && !Q[Ja].extra && la[Ja] > la[Ha.id]) { ma[Ha.id + "|" + Ja] = true; return; }
Ia.push(Ja);
});
oa[Ha.id] = Ia; pa[Ha.id] = Ia.length;
Ia.forEach(function (Ja) { qa[Ja].push(Ha.id); });
});
P.forEach(function (Ha) { if (!pa[Ha.id]) ta.push(Ha.id); });
var ua = 0;
while (sa.length < P.length && ua++ < 4 * P.length + 10) {
if (!ta.length) {
var va = null;
for (var wa = 0; wa < P.length && !va; wa++) {
var xa = P[wa];
if (ra[xa.id]) continue;
var ya = oa[xa.id].filter(function (Ha) { return !ra[Ha] && !ma[xa.id + "|" + Ha] && (Q[Ha].extra || xa.extra); });
if (ya.length) va = { n: xa, toca: ya };
}
if (!va) break;
va.toca.forEach(function (Ha) { ma[va.n.id + "|" + Ha] = true; pa[va.n.id]--; });
if (va.n.extra) va.n.cicloDep = true; else va.n.et.cicloDep = true;
na.push({ tipo: "extras-ciclo", id: va.n.id, elos: va.toca.slice() });
if (!pa[va.n.id]) ta.push(va.n.id);
continue;
}
ja = ta.shift(); sa.push(ja); ra[ja] = true;
qa[ja].forEach(function (Ha) { if (!ma[Ha + "|" + ja] && --pa[Ha] === 0) ta.push(Ha); });
}
P.forEach(function (Ha) { if (!ra[Ha.id]) sa.push(Ha.id); });
ha = sa;
}
var za = u.diasUteisSemana || 5;
var Aa = u.dataInicio ? new Date(u.dataInicio + (String(u.dataInicio).length <= 10 ? "T00:00:00" : "")) : new Date();
var Ba = 0, Ca = 0;
s.forEach(function (Ha) { Ba += Math.max(0, b(Ha.duracaoPlena != null ? Ha.duracaoPlena : Ha.duracao)); });
T.forEach(function (Ha) { Ba += Math.max(0, Ha.D); });
P.forEach(function (Ha) { Ha.elos.forEach(function (Ia) { if (Ia.L > 0) Ba += Ia.L; }); });
R.forEach(function (Ha) { if (Ha.lag > 0) Ba += Ha.lag; });
function Da(Ha) {
var Ia = k(Ha);
if (Ia == null || isNaN(Aa.getTime())) return;
var Ja = Math.round((Ia - f(Aa)) / 86400000);
if (Ja > Ca) Ca = Ja;
}
var Ea = h(B, "restricoes");
if (Ea) Object.keys(Ea).forEach(function (Ha) { if (Ea[Ha] && typeof Ea[Ha] === "object") Da(Ea[Ha].data); });
Object.keys(C.datas).forEach(function (Ha) { if (C.datas[Ha].d) Da(C.datas[Ha].d); });
Ba = Ba + Math.ceil(Ca * (za / 7)) + 1;
function Fa(Ha) {
var Ia = new Date(Aa.getTime());
var Ja = A._feriadosDe(u, Ia, Ha);
var Ka = new Date(Ia.getTime()), La = null, Ma = 0;
while (!A.diaUtil(Ia, u.diasUteisSemana, Ja.mapa) && Ma++ < 40) Ia.setDate(Ia.getDate() + 1);
if (Ia.getTime() !== Ka.getTime()) {
La = { de: A._ch(Ka), para: A._ch(Ia), motivo: Ja.mapa[A._ch(Ka)] || "fim de semana" };
}
var Na = A.calendario({ dataInicio: Ia, params: u, feriados: { mapa: Ja.mapa } });
if (!Na) throw new Error("a data de início do cronograma é inválida");
var Oa = A._regua(Na);
P.forEach(function (Kb) {
Kb.pisoU = null; Kb.taeU = null; Kb.pisoR = null; Kb.fimMinR = null; Kb.tetoIniO = null; Kb.tetoFimO = null; Kb.mtp = false;
Kb.taeMarca = false; Kb.dataRede = null; Kb.pisoBloco = null; Kb.folgaReal = null; Kb.mtpAndou = 0; Kb.aperta = null;
Kb.tetoIniD = null; Kb.tetoFimD = null; Kb.pisoD = null;
});
var Pa = E ? A._mod("CronoCal") : null;
function Qa(Kb, Lb) { return E ? Pa.calDe(E, Kb, Lb) : null; }
function Ra(Kb) { return Kb ? E.ctxDe[Kb] : null; }
var Sa = !!E;
var Ta = {}, Ua = false, Va = null, Wa = null;
if (v.avanco && v.avanco.corteMs != null) {
Wa = l(v.avanco.corteMs, 1);
Va = Oa.phi(Wa);
Ua = true;
v.avanco.lista.forEach(function (Kb) { Ta[Kb.id] = Kb; });
Object.keys(Z).forEach(function (Kb) {
var Lb = Ta[Kb];
if (!Lb || Lb.rs !== 1) return;
Z[Kb].resumida = Lb;
});
}
var Xa = Ua ? A._mod("CronoAvanco") : null;
function Ya(Kb) { return Kb ? Xa.estadoDe(Kb) : "nao-iniciada"; }
function Za(Kb, Lb, Mb) {
if (Kb) { var Nb = Pa.consumir(Kb, Lb, Mb); return Nb != null ? Nb : Lb; }
if (!(Mb > 0)) return Oa.dia(Oa.phi(Lb));
return Oa.dia(Oa.phi(Lb) + Math.ceil(Mb) - 1);
}
function _a(Kb, Lb, Mb) {
if (!(Mb > 0)) return Lb;
if (Kb) { var Nb = Pa.avancar(Kb, Lb, Mb); return Nb != null ? Nb : Lb; }
return Oa.dia(Oa.phi(Lb) + Math.ceil(Mb));
}
function $a(Kb) {
if (!Ua) return false;
var Lb = Ta[Kb.id], Mb = Lb ? Ya(Lb) : null;
if (Mb === "concluida" || Mb === "iniciada") return true;
if (!Z[Kb.id]) return false;
var Nb = false;
Z[Kb.id].lista.forEach(function (Ob) {
var Pb = Ta[Ob.id], Qb = Pb ? Ya(Pb) : null;
if (Qb === "concluida" || Qb === "iniciada") Nb = true;
});
if (Z[Kb.id].resumida) Nb = true;
return Nb;
}
var ab = (Sa || Ua) ? { temCal: Sa, O: Oa, CC: E, CCm: Pa,
temAv: Ua, AV: Ta, C: Va, CD: Wa, CAvm: Xa, ctxDe: Ra } : null;
if (Sa) {
P.forEach(function (Kb) {
Kb.calId = Qa(Kb.id, null);
Kb.calProprio = !!Kb.calId;
if (!Kb.calProprio) { Kb.durF = null; return; }
var Lb = E.porId[Kb.calId];
Kb.durF = e(E.dur, Kb.id) ? E.dur[Kb.id] : (Kb.D > 0 ? Math.ceil(Kb.D / Math.max(1, Lb.turnos)) : 0);
});
Object.keys(Z).forEach(function (Kb) {
Z[Kb].lista.forEach(function (Lb) {
Lb.calId = Qa(Lb.id, Kb);
Lb.calProprio = !!Lb.calId;
if (!Lb.calProprio) { Lb.durF = null; return; }
var Mb = E.porId[Lb.calId];
Lb.durF = e(E.dur, Lb.id) ? E.dur[Lb.id] : (Lb.D > 0 ? Math.ceil(Lb.D / Math.max(1, Mb.turnos)) : 0);
});
});
P.forEach(function (Kb) {
Kb.folhaCal = false;
if (!Kb.et || !Z[Kb.id]) return;
Z[Kb.id].lista.forEach(function (Lb) { if (Lb.calProprio) Kb.folhaCal = true; });
});
}
var bb = A._restricoes(t, s);
if (bb) bb.lista.forEach(function (Kb) {
var Lb = new Date(Kb.data + "T00:00:00");
if (isNaN(Lb.getTime())) { bb.invalidos.push({ id: Kb.id, motivo: "data" }); return; }
Kb.indice = Oa.phi(f(Lb));
if (Kb.tipo === "nia") {
Q[Kb.id].pisoU = Kb.indice;
cb(Q[Kb.id], "nia", f(Lb));
} else Q[Kb.id].taeU = Kb;
});
T.forEach(function (Kb) { var Lb = Kb.x.nia ? k(Kb.x.nia) : null; if (Lb != null) Kb.pisoU = Oa.phi(Lb); });
Object.keys(aa).forEach(function (Kb) {
var Lb = aa[Kb], Mb = Q[Kb], Nb = Lb.d ? k(Lb.d) : null;
Mb.dataRede = Lb;
if (Lb.t === "mtp") { Mb.mtp = true; return; }
if (Lb.t === "tae") { Mb.taeMarca = !!Lb.marca; return; }
if (Nb == null) return;
if (Lb.t === "dia") { Mb.pisoR = Oa.phi(Nb); Mb.tetoIniO = Mb.pisoR; }
else if (Lb.t === "nid") Mb.tetoIniO = Oa.phi(l(Nb, 1)) - 1;
else if (Lb.t === "nta") Mb.fimMinR = Oa.phi(l(Nb, 1));
else if (Lb.t === "dta") { Mb.fimMinR = Oa.phi(l(Nb, 1)); Mb.tetoFimO = Mb.fimMinR; }
cb(Mb, Lb.t, Nb);
});
function cb(Kb, Lb, Mb) {
if (!Sa) return;
if (Lb === "dia" || Lb === "nia") { if (Kb.calProprio) { var Nb = Pa.primeiroDia(Ra(Kb.calId), Mb); if (Nb != null) { Kb.pisoD = o(Kb.pisoD, Nb); Kb.pisoR = o(Kb.pisoR, Oa.phi(Nb)); if (Lb === "dia") { Kb.tetoIniD = Nb; Kb.tetoIniO = Oa.phi(Nb); } } } return; }
if (Lb === "nid") { if (Kb.calProprio) Kb.tetoIniD = k(m(Mb)); return; }
if (Lb !== "nta" && Lb !== "dta") return;
if (Kb.folhaCal) {
M({ tipo: "restricao-calendario", id: Kb.id, restricao: Lb,
msg: "A etapa " + (Q[Kb.id].i + 1) + " tem subetapa em calendário próprio: “" + (Lb === "dta" ? "deve terminar em" : "não terminar antes de") +
"” foi lida como um piso de início na régua da obra. Nessa combinação o vão em dias úteis da obra muda com o dia da semana em que a frente começa." });
if (Kb.fimMinR != null) { Kb.pisoR = o(Kb.pisoR, Kb.fimMinR - Kb.D); Kb.fimMinR = null; Kb.tetoFimO = null; }
return;
}
if (!Kb.calProprio) return;
var Ob = Pa.recuar(Ra(Kb.calId), Mb, Kb.durF);
if (Ob != null) { Kb.pisoD = o(Kb.pisoD, Ob); Kb.pisoR = o(Kb.pisoR, Oa.phi(Ob)); }
Kb.fimMinR = null;
if (Lb === "dta") Kb.tetoFimD = k(m(Mb));
}
P.forEach(function (Kb) {
if (Kb.taeU && Kb.taeMarca) {
var Lb = k(Kb.taeU.data);
if (Lb != null) {
Kb.tetoFimO = p(Kb.tetoFimO, Oa.phi(l(Lb, 1)));
if (Sa && (Kb.calProprio || Kb.folhaCal)) Kb.tetoFimD = p(Kb.tetoFimD, Lb);
}
}
});
Object.keys(Z).forEach(function (Kb) {
Z[Kb].lista.forEach(function (Lb) {
Lb.pisoO = null; Lb.fimMinR = null; Lb.tetoIniO = null; Lb.tetoFimO = null; Lb.mtp = false; Lb.dataRede = null;
Lb.tetoIniD = null; Lb.tetoFimD = null;
var Mb = ba[Lb.id], Nb;
if (!Mb) return;
Lb.dataRede = Mb;
if (Mb.t === "mtp") { Lb.mtp = true; return; }
Nb = k(Mb.d);
if (Nb == null) return;
if (Mb.t === "dia" || Mb.t === "nia") Lb.pisoO = Oa.phi(Nb);
if (Mb.t === "dia") Lb.tetoIniO = Lb.pisoO;
else if (Mb.t === "nid") Lb.tetoIniO = Oa.phi(l(Nb, 1)) - 1;
else if (Mb.t === "nta") Lb.fimMinR = Oa.phi(l(Nb, 1));
else if (Mb.t === "dta") { Lb.fimMinR = Oa.phi(l(Nb, 1)); Lb.tetoFimO = Lb.fimMinR; }
else if (Mb.t === "tae") Lb.tetoFimO = Oa.phi(l(Nb, 1));
if (Sa && Lb.calProprio) {
if (Mb.t === "dia" || Mb.t === "nia") { var Ob = Pa.primeiroDia(Ra(Lb.calId), Nb); if (Ob != null) { Lb.pisoO = o(Lb.pisoO, Oa.phi(Ob)); Lb.pisoD = Ob; if (Mb.t === "dia") { Lb.tetoIniD = Ob; Lb.tetoIniO = Oa.phi(Ob); } } }
else if (Mb.t === "nid") Lb.tetoIniD = Nb;
else if (Mb.t === "nta" || Mb.t === "dta") {
var Pb = Pa.recuar(Ra(Lb.calId), Nb, Lb.durF);
if (Pb != null) { Lb.pisoO = o(Lb.pisoO, Oa.phi(Pb)); Lb.pisoD = o(Lb.pisoD, Pb); }
Lb.fimMinR = null;
if (Mb.t === "dta") Lb.tetoFimD = Nb;
} else if (Mb.t === "tae") Lb.tetoFimD = Nb;
}
});
});
var db = {};
function eb(Kb) { if (!db[Kb]) db[Kb] = A._redeAbsInteg(Z[Kb], { esO: 0 }, _, ab); return db[Kb]; }
var fb = {};
function gb(Kb, Lb) {
var Mb = Z[Kb];
if (!Mb || !Mb.porId[Lb]) return null;
if (G) return fb[Kb] ? fb[Kb][Lb] : null;
var Nb = Q[Kb];
if (!Mb.esc || Mb.escIni !== Nb.iniO || Mb.escFim !== Nb.fimO) {
var Ob = Mb.lista.map(function (Pb) { return { id: Pb.id, iniInt: Pb.fr.ini, fimInt: Pb.fr.fim, folgaInt: Pb.fr.folga, marco: Pb.marco, preds: Pb.fr.predsResolvidos }; });
A._escalar(Ob, Nb.iniO, Nb.fimO);
Mb.esc = {};
Ob.forEach(function (Pb) { Mb.esc[Pb.id] = { iniO: Pb.ini, fimO: Pb.fim }; });
Mb.escIni = Nb.iniO; Mb.escFim = Nb.fimO;
}
return Mb.esc[Lb];
}
function hb(Kb) {
var Lb = Q[Kb.Ep], Mb = Kb.pf ? gb(Kb.Ep, Kb.pf) : { iniO: Lb.iniO, fimO: Lb.fimO };
if (!Mb) return null;
var Nb = Kb.lag != null ? Kb.lag : (Kb.tipo === "TI" ? -Math.floor(_ * (Mb.fimO - Mb.iniO)) : 0);
var Ob = ((Kb.tipo === "II" || Kb.tipo === "IT") ? Mb.iniO : Mb.fimO) + Nb;
var Pb = Q[Kb.Ef], Qb = Kb.f ? Z[Kb.Ef].porId[Kb.f].D : (kb(Kb.Ef) ? jb(eb(Kb.Ef)) : Pb.D);
var Rb = Ob - ((Kb.tipo === "TT" || Kb.tipo === "IT") ? Qb : 0);
return { vIni: Rb, cO: Rb - (Kb.f ? eb(Kb.Ef)[Kb.f].iniO : 0) };
}
function ib(Kb) { return $a(Kb); }
function jb(Kb) { return A._extremos(Kb).fim; }
function kb(Kb) { var Lb = Q[Kb]; return !!(Z[Kb] && G && !Lb.marco && jb(eb(Kb)) > 0); }
var lb = {};
ha.forEach(function (Kb) {
var Lb = Q[Kb], Mb = Lb.et, Nb = 0, Ob = null, Pb = {}, Qb = ib(Lb);
var Rb = null, Sb = null, Tb = [];
var Ub = 0, Vb = Sa ? Oa.dia(0) : null;
Lb.elos.forEach(function (vc) {
vc.ign = !lb[vc.p] || e(ma, Lb.id + "|" + vc.p);
if (vc.ign) return;
var wc = Q[vc.p], xc = wc.fimO - wc.iniO;
var yc = vc.L != null ? vc.L : (vc.tipo === "TI" ? -Math.floor(H * xc) : 0), zc, Ac = null, Bc = vc.tipo;
vc.Lef = yc;
if (Sa && (Bc === "TT" || Bc === "IT") && (Lb.calProprio || Lb.folhaCal)) {
M({ tipo: "tipo-calendario", id: Lb.id, elo: vc.p, de: Bc,
msg: "A ligação " + Bc + " com a etapa " + (Q[vc.p] && Q[vc.p].et ? Q[vc.p].i + 1 : vc.p) + " não vale em linha de calendário próprio — ela foi lida como “depois de”, com a mesma espera." });
Bc = "TI"; vc.tipoEf = "TI";
}
if (Bc === "TI") {
zc = wc.fimO + yc; Ac = (yc === 0 && Sa) ? wc.BD : (Sa ? Oa.dia(zc) : null);
if (Ua) Tb.push({ p: wc, cO: zc, cD: Ac != null ? Ac : Oa.dia(zc) });
}
else if (Bc === "II") {
zc = wc.iniO + yc;
if (Sa) {
if (yc !== 0) Ac = Oa.dia(zc);
else if (Qa(wc.id, null) === Lb.calId) Ac = wc.iniD;
else { Ac = wc.iniPermD != null ? wc.iniPermD : Oa.dia(zc); M({ tipo: "ii-calendarios", id: Lb.id, elo: vc.p }); }
}
} else { var Cc = (Bc === "TT" ? wc.fimO : wc.iniO) + yc; Ob = o(Ob, Cc); zc = Cc - Lb.D; }
if (Bc === "TI" || Bc === "II") {
Nb = Math.max(Nb, zc);
if (Sa && Ac != null) Vb = Math.max(Vb, Ac);
if (!wc.extra) Ub = Math.max(Ub, zc);
}
if (zc != null && (Sb == null || zc > Sb)) { Sb = zc; Rb = vc.p; }
});
Lb.cruzIn.forEach(function (vc) {
vc.ign = !lb[vc.Ep]; vc.cO = null;
if (vc.ign) return;
var wc = hb(vc);
if (!wc) { M({ tipo: "rede-cruzado-sem-posicao", id: Lb.id, elo: vc.pf || vc.Ep }); return; }
if (vc.f && Qb) { Pb[vc.f] = Math.max(Pb[vc.f] || 0, wc.vIni); return; }
vc.cO = wc.cO;
if (wc.cO > Nb) Nb = wc.cO;
if (wc.cO > Ub) Ub = wc.cO;
if (Sb == null || wc.cO > Sb) { Sb = wc.cO; Rb = vc.Ep; }
});
if (kb(Kb)) Z[Kb].lista.forEach(function (vc) {
if (vc.pisoO == null && vc.fimMinR == null) return;
var wc = o(vc.pisoO, vc.fimMinR != null ? vc.fimMinR - vc.D : null);
if (Qb) { Pb[vc.id] = Math.max(Pb[vc.id] || 0, wc); return; }
Lb.pisoBloco = o(Lb.pisoBloco, wc - eb(Kb)[vc.id].iniO);
});
Lb.redeO = Math.max(0, Nb);
Lb.redeEtO = Math.max(0, Ub);
Lb.aperta = Rb;
var Wb = o(o(Lb.pisoU, Lb.pisoR), Lb.pisoBloco);
if (Wb != null && Wb > Nb) Nb = Wb;
Nb = Math.max(0, Nb);
Lb.iniPermO = Nb;
if (Sa) {
if (Lb.pisoD != null && Lb.pisoD > Vb) Vb = Lb.pisoD;
if (Oa.phi(Vb) < Nb) Vb = Oa.dia(Nb);
}
Lb.iniPermD = Sa ? Vb : null;
var Xb = o(Ob, Lb.fimMinR);
Lb.fimMin = Ob; Lb.fimMinP = Xb;
var Yb = Ua ? Ta[Lb.id] : null, Zb = Yb ? Ya(Yb) : null;
if (Lb.fora || Lb.marco) {
if (Zb === "concluida") {
Lb.iniO = Lb.fimO = Oa.phi(k(Yb.f)); Lb.iniD = Lb.BD = k(Yb.f); Lb.ultDia = k(Yb.f);
Lb.avEstado = "concluida";
Lb.foraSeq = Lb.iniO < Nb;
} else {
Lb.iniO = Lb.fimO = Math.max(Nb, Xb != null ? Xb : 0, Ua ? Va : 0);
if (Ua) {
var _b = Math.max(Nb, Xb != null ? Xb : 0);
Lb.avEstado = Lb.iniO > _b ? "empurrada" : "nao-iniciada";
Lb.avEmpurrado = Math.max(0, Lb.iniO - _b);
}
}
} else if (Ua && (Zb === "concluida" || Zb === "iniciada")) {
var $b = (Sa && Lb.calProprio) ? Ra(Lb.calId) : null;
var ac = (Sa && Lb.calProprio) ? Lb.durF : Lb.D;
var bc = k(Yb.i);
Lb.iniD = bc; Lb.iniO = Oa.phi(bc);
if (Zb === "concluida") {
Lb.BD = l(k(Yb.f), 1); Lb.ultDia = k(Yb.f);
Lb.fimO = Oa.phi(Lb.BD);
if (Lb.fimO < Lb.iniO) Lb.fimO = Lb.iniO;
Lb.avEstado = "concluida";
} else {
var cc = (Yb.r != null) ? Math.max(0, ac - Yb.r) : Math.round(ac * ((Yb.p == null ? 0 : Yb.p) / 100));
var dc = (Yb.r != null) ? Yb.r : Math.max(1, ac - cc);
var ec = Math.max(Wa, _a($b, bc, cc));
Tb.forEach(function (vc) {
var wc = Ua ? Ta[vc.p.id] : null;
if (wc && Ya(wc) === "concluida") return;
if (vc.cD > ec) ec = vc.cD;
});
var fc = Za($b, ec, dc);
Lb.BD = l(fc, 1); Lb.ultDia = fc;
Lb.fimO = Oa.phi(Lb.BD);
if (Ob != null && Lb.fimO < Ob && !(Sa && Lb.calProprio)) { Lb.fimO = Ob; Lb.BD = Oa.dia(Ob); Lb.ultDia = Oa.dia(Math.max(0, Ob - 1)); }
if (Lb.fimO <= Lb.iniO) Lb.fimO = Lb.iniO + 1;
Lb.avEstado = "andamento";
Lb.avFeito = cc; Lb.avRest = dc;
}
Lb.foraSeq = Lb.iniO < Nb;
} else if (Sa && Lb.calProprio) {
var gc = Vb, hc = Nb, ic = Nb;
if (Ua && Va > hc) { hc = Va; gc = Math.max(gc, Wa); }
if (Xb != null && Xb - Lb.D > hc) { hc = Xb - Lb.D; gc = Math.max(gc, Oa.dia(hc)); }
if (Xb != null) ic = Math.max(Nb, Xb - Lb.D);
if (Ua) { Lb.avEstado = hc > ic ? "empurrada" : "nao-iniciada"; Lb.avEmpurrado = Math.max(0, hc - ic); }
var jc = Ra(Lb.calId);
var kc = Pa.primeiroDia(jc, gc);
if (kc == null) {
M({ tipo: "calendario-sem-dia", id: Lb.id, cal: Lb.calId,
msg: "O calendário “" + (E.porId[Lb.calId] || {}).nome + "” não tem dia de trabalho nos próximos dez anos a partir de " + n(gc) + " — esta linha ficou na régua da obra." });
Lb.calProprio = false; Lb.calId = null;
Lb.iniO = hc; Lb.fimO = hc + Lb.D;
} else {
var lc = Pa.consumir(jc, kc, Lb.durF);
if (lc == null) {
M({ tipo: "calendario-consumo-longo", id: Lb.id, cal: Lb.calId,
msg: "A linha " + (Mb ? Lb.i + 1 : Lb.id) + " precisaria de mais de dez anos no calendário “" + (E.porId[Lb.calId] || {}).nome + "” — ela ficou na régua da obra." });
Lb.calProprio = false; Lb.calId = null;
Lb.iniO = hc; Lb.fimO = hc + Lb.D;
} else {
Lb.iniD = kc; Lb.BD = l(lc, 1); Lb.ultDia = lc;
Lb.iniO = hc; Lb.fimO = Oa.phi(Lb.BD);
if (Lb.fimO < Lb.iniO) Lb.fimO = Lb.iniO;
}
}
} else if (kb(Kb)) {
var mc = { esO: Nb, esD: Sa ? Vb : null, pisoFolha: Pb };
var nc = A._redeAbsInteg(Z[Kb], mc, _, ab);
if (Xb != null && jb(nc) < Xb && !Qb) {
var oc = A._redeAbsInteg(Z[Kb], { esO: Xb, esD: Oa.dia(Xb), pisoFolha: Pb }, _, ab);
mc = { esO: Xb - (jb(oc) - Xb), esD: null, pisoFolha: Pb };
nc = A._redeAbsInteg(Z[Kb], mc, _, ab);
var pc = 0;
while (jb(nc) !== Xb && pc++ < 50) {
mc = { esO: mc.esO + (Xb - jb(nc)), esD: null, pisoFolha: Pb };
nc = A._redeAbsInteg(Z[Kb], mc, _, ab);
}
if (jb(nc) !== Xb) { M({ tipo: "tt-etapa-nao-cumprido", id: Kb, alvo: Xb, fim: jb(nc) }); Lb.defeito = true; }
}
var qc = A._extremos(nc);
Lb.iniO = qc.ini; Lb.fimO = qc.fim;
fb[Kb] = nc;
} else {
var rc = Nb;
if (Ua) rc = Math.max(rc, Va);
var sc = Nb;
if (Xb != null) { rc = Math.max(rc, Xb - Lb.D); sc = Math.max(Nb, Xb - Lb.D); }
Lb.iniO = rc; Lb.fimO = rc + Lb.D;
if (Ua) { Lb.avEstado = rc > sc ? "empurrada" : "nao-iniciada"; Lb.avEmpurrado = Math.max(0, rc - sc); }
}
if (Sa && !Lb.calProprio) {
if (fb[Kb] && Z[Kb]) {
var tc = null, uc = null;
Object.keys(fb[Kb]).forEach(function (vc) {
var wc = fb[Kb][vc];
tc = tc == null ? wc.iniD : Math.min(tc, wc.iniD);
uc = uc == null ? wc.BD : Math.max(uc, wc.BD);
});
Lb.iniD = tc != null ? tc : Oa.dia(Lb.iniO);
Lb.BD = uc != null ? uc : Oa.dia(Lb.fimO);
} else { Lb.iniD = Oa.dia(Lb.iniO); Lb.BD = Oa.dia(Lb.fimO); }
}
if (Mb) {
Mb.inicio = Lb.iniO; Mb.fim = Lb.fimO;
if (fb[Kb] && !Lb.fora && !Lb.marco) Mb.duracao = Lb.fimO - Lb.iniO;
if (Sa && Lb.calProprio && !Lb.fora && !Lb.marco) Mb.duracao = Lb.fimO - Lb.iniO;
if (Ua && Lb.avEstado && !Lb.fora && !Lb.marco) Mb.duracao = Lb.fimO - Lb.iniO;
}
lb[Kb] = true;
});
var mb = s.reduce(function (Kb, Lb) { return Lb.foraDoPrazo ? Kb : Math.max(Kb, Lb.fim); }, 0);
var nb = mb;
P.forEach(function (Kb) { if (Kb.fimO > nb) nb = Kb.fimO; });
var ob = A._alcanceFeriados(u, new Date(Aa.getTime()), Ha);
if (ob != null && Oa.dia(nb) > ob) return { refazer: nb + 20 };
var pb = {};
P.forEach(function (Kb) { pb[Kb.id] = []; });
P.forEach(function (Kb) {
Kb.elos.forEach(function (Lb) { if (!Lb.ign) pb[Lb.p].push({ s: Kb, l: Lb }); });
Kb.cruzIn.forEach(function (Lb) { if (!Lb.ign && Lb.cO != null) pb[Lb.Ep].push({ s: Kb, cruz: Lb }); });
});
function qb(Kb, Lb) {
if (Kb.cruz) return Kb.cruz.cO - Lb.fimO;
return A._deslocTI(Kb.l.tipo, Kb.l.Lef, Lb.fimO - Lb.iniO, Kb.s.fimO - Kb.s.iniO);
}
function rb(Kb) {
if (!Sa) return null;
if (Kb.calProprio) return (Kb.marco || Kb.fora) ? Kb.iniD : l(Kb.BD, -1);
var Lb = fb[Kb.id], Mb = null;
if (Lb && Z[Kb.id]) Object.keys(Lb).forEach(function (Nb) {
var Ob = Z[Kb.id].porId[Nb], Pb = Lb[Nb];
var Qb = (Ob && Ob.calProprio) ? ((Ob.marco) ? Pb.iniD : l(Pb.BD, -1)) : Oa.dia(Pb.fimO - 1);
Mb = Mb == null ? Qb : Math.max(Mb, Qb);
});
return Mb != null ? Mb : Oa.dia(Math.max(0, Kb.fimO - 1));
}
function sb(Kb, Lb, Mb) {
if (!Sa || !(Kb.calProprio || Kb.folhaCal)) return Mb;
var Nb = Lb === "fim" ? Kb.tetoFimD : Kb.tetoIniD;
if (Nb == null) return Mb;
var Ob = Lb === "fim" ? (rb(Kb) > Nb) : (Kb.iniD > Nb);
var Pb = Lb === "fim" ? Mb - Kb.fimO : Mb - Kb.iniO;
var Qb = Ob ? Math.min(Pb, -1) - Pb : Math.max(Pb, 0) - Pb;
return Mb + Qb;
}
function tb(Kb) {
var Lb = Kb.tetoFimO != null ? sb(Kb, "fim", Kb.tetoFimO) : null;
var Mb = Kb.tetoIniO != null ? sb(Kb, "ini", Kb.tetoIniO) + (Kb.fimO - Kb.iniO) : null, Nb = fb[Kb.id];
if (Nb && Z[Kb.id]) Z[Kb.id].lista.forEach(function (Ob) {
var Pb = Nb[Ob.id];
if (!Pb) return;
if (Ob.tetoFimO != null) Lb = p(Lb, ub(Ob, Pb, "fim", Ob.tetoFimO) + (Kb.fimO - Pb.fimO));
if (Ob.tetoIniO != null) Mb = p(Mb, ub(Ob, Pb, "ini", Ob.tetoIniO) + (Kb.fimO - Pb.iniO));
});
return p(Lb, Mb);
}
function ub(Kb, Lb, Mb, Nb) {
if (!Sa || !Kb.calProprio) return Nb;
var Ob = Mb === "fim" ? Kb.tetoFimD : Kb.tetoIniD;
if (Ob == null) return Nb;
var Pb = Kb.marco ? Lb.iniD : l(Lb.BD, -1);
var Qb = Mb === "fim" ? (Pb > Ob) : (Lb.iniD > Ob);
var Rb = Mb === "fim" ? Nb - Lb.fimO : Nb - Lb.iniO;
var Sb = Qb ? Math.min(Rb, -1) - Rb : Math.max(Rb, 0) - Rb;
return Nb + Sb;
}
var vb = false;
for (var wb = ha.length - 1; wb >= 0; wb--) {
var xb = Q[ha[wb]], yb = (xb.extra && xb.fimO > mb) ? xb.fimO : mb;
pb[xb.id].forEach(function (Kb) {
if (Kb.s.folgaReal == null) return;
yb = Math.min(yb, Kb.s.iniO + Kb.s.folgaReal - qb(Kb, xb));
});
var zb = tb(xb);
if (zb != null) { vb = true; yb = Math.min(yb, zb); }
xb.folgaReal = yb - xb.fimO;
if (Ua && xb.avEstado === "concluida") xb.folgaReal = 0;
}
function Ab(Kb) {
var Lb = null;
pb[Kb.id].forEach(function (Mb) { var Nb = Mb.s.iniO - (Kb.fimO + qb(Mb, Kb)); Lb = Lb == null ? Nb : Math.min(Lb, Nb); });
if (Lb == null) Lb = ((Kb.fora || (Kb.extra && Kb.fimO > mb)) ? Kb.fimO : mb) - Kb.fimO;
return Lb;
}
for (wb = ha.length - 1; wb >= 0; wb--) {
var Bb = Q[ha[wb]];
if (!Bb.mtp || Bb.fora || Bb.extra || ib(Bb)) continue;
var Cb = Math.max(0, Math.min(Ab(Bb), Bb.folgaReal));
if (!(Cb > 0)) continue;
Bb.iniO += Cb; Bb.fimO += Cb; Bb.folgaReal -= Cb; Bb.mtpAndou = Cb;
pb[Bb.id].forEach(function (Kb) { if (Kb.cruz && Kb.cruz.cO != null) Kb.cruz.cO += Cb; });
Bb.et.inicio = Bb.iniO; Bb.et.fim = Bb.fimO;
if (fb[Bb.id]) Object.keys(fb[Bb.id]).forEach(function (Kb) { fb[Bb.id][Kb].iniO += Cb; fb[Bb.id][Kb].fimO += Cb; });
if (Sa) Db(Bb);
}
function Db(Kb) {
if (Kb.calProprio) {
var Lb = Ra(Kb.calId), Mb = Lb ? Pa.primeiroDia(Lb, Oa.dia(Kb.iniO)) : null;
var Nb = Mb != null ? Pa.consumir(Lb, Mb, Kb.durF) : null;
if (Nb != null) { Kb.iniD = Mb; Kb.BD = l(Nb, 1); Kb.ultDia = Nb; return; }
}
if (fb[Kb.id] && Z[Kb.id]) {
var Ob = null, Pb = null;
Object.keys(fb[Kb.id]).forEach(function (Qb) {
var Rb = fb[Kb.id][Qb], Sb = Z[Kb.id].porId[Qb];
if (Sb && Sb.calProprio) {
var Tb = Ra(Sb.calId), Ub = Tb ? Pa.primeiroDia(Tb, Oa.dia(Rb.iniO)) : null, Vb = Ub != null ? Pa.consumir(Tb, Ub, Sb.durF) : null;
if (Vb != null) { Rb.iniD = Ub; Rb.BD = l(Vb, 1); Rb.ultDia = Vb; }
} else { Rb.iniD = Oa.dia(Rb.iniO); Rb.BD = Oa.dia(Rb.fimO); }
Ob = Ob == null ? Rb.iniD : Math.min(Ob, Rb.iniD);
Pb = Pb == null ? Rb.BD : Math.max(Pb, Rb.BD);
});
Kb.iniD = Ob != null ? Ob : Oa.dia(Kb.iniO);
Kb.BD = Pb != null ? Pb : Oa.dia(Kb.fimO);
return;
}
Kb.iniD = Oa.dia(Kb.iniO); Kb.BD = Oa.dia(Kb.fimO);
}
function Eb(Kb, Lb, Mb, Nb) {
var Ob = Kb.porId[Mb], Pb = null;
Ob.elos.forEach(function (Sb) { if (Sb.p === Nb) Pb = Sb; });
var Qb = Lb[Nb], Rb = Lb[Mb];
return A._deslocTI(Pb.tipo, Rb.L[Nb], Qb.fimO - Qb.iniO, Rb.fimO - Rb.iniO);
}
Object.keys(fb).forEach(function (Kb) {
var Lb = Z[Kb], Mb = fb[Kb], Nb = Q[Kb], Ob;
function Pb() {
Object.keys(Mb).forEach(function (Yb) { Mb[Yb].folgaInt = null; });
for (Ob = Lb.ordem.length - 1; Ob >= 0; Ob--) {
var Vb = Lb.porId[Lb.ordem[Ob]], Wb = Mb[Vb.id], Xb = Nb.fimO;
Lb.succ[Vb.id].forEach(function (Yb) {
var Zb = Mb[Yb];
if (Zb.folgaInt == null || !e(Zb.L, Vb.id)) return;
Xb = Math.min(Xb, Zb.iniO + Zb.folgaInt - Eb(Lb, Mb, Yb, Vb.id));
});
Wb.folgaInt = Math.max(0, Xb - Wb.fimO);
}
}
Pb();
var Qb = false;
for (Ob = Lb.ordem.length - 1; Ob >= 0; Ob--) {
var Rb = Lb.porId[Lb.ordem[Ob]], Sb = Mb[Rb.id];
if (!Rb.mtp) continue;
var Tb = null;
Lb.succ[Rb.id].forEach(function (Vb) {
if (!e(Mb[Vb].L, Rb.id)) return;
var Wb = Mb[Vb].iniO - (Sb.fimO + Eb(Lb, Mb, Vb, Rb.id));
Tb = Tb == null ? Wb : Math.min(Tb, Wb);
});
if (Tb == null) Tb = Nb.fimO - Sb.fimO;
var Ub = Math.max(0, Math.min(Tb, Sb.folgaInt));
if (Ub > 0) { Sb.iniO += Ub; Sb.fimO += Ub; Sb.mtpAndou = Ub; Qb = true; }
}
if (Qb) Pb();
});
P.forEach(function (Kb) {
if (Kb.extra) return;
var Lb = Kb.et;
Lb.folga = Math.max(0, Kb.folgaReal);
Lb.critico = Kb.folgaReal <= 0;
if (Ua && Kb.avEstado === "concluida") { Lb.folga = 0; Lb.critico = false; }
if (y && Lb.foraDoPrazo) Lb.critico = false;
Lb.preds = Kb.predsEt.slice();
Lb.predLag = {}; Lb.predDesloc = {};
if (Kb.porExtras.length) { Lb.porExtras = Kb.porExtras.slice(); Lb.redeEtapas = Kb.redeEtO; }
var Mb = {}, Nb = {};
Kb.elos.forEach(function (Ob) {
if (Ob.fonte === "extra") return;
var Pb = Q[Ob.p], Qb = Pb.fimO - Pb.iniO, Rb = Kb.fimO - Kb.iniO;
var Sb = Ob.L != null ? Ob.L : (Ob.tipo === "TI" ? -Math.floor(H * Qb) : 0);
var Tb = A._deslocTI(Ob.tipo, Sb, Qb, Rb);
if (Ua && Kb.avEstado && (Kb.avEstado === "concluida" || Kb.avEstado === "andamento") && Pb.fimO + Tb > Kb.iniO) Tb = Kb.iniO - Pb.fimO;
Lb.predDesloc[Ob.p] = Tb;
if (Ob.fonte !== "rede") { if (Ob.L != null) Lb.predLag[Ob.p] = Ob.L; return; }
if (!(Ob.tipo === "TI" && Ob.L == null)) Lb.predLag[Ob.p] = Tb;
if (Ob.tipo !== "TI") Mb[Ob.p] = Ob.tipo;
if (Ob.L != null) Nb[Ob.p] = Ob.L;
});
Kb.cruzIn.forEach(function (Ob) {
var Pb = Ob.cO != null ? Ob.cO : (function () { var Sb = hb(Ob); return Sb ? Sb.cO : null; })();
if (Pb == null) return;
var Qb = Pb - Q[Ob.Ep].fimO;
Lb.predDesloc[Ob.Ep] = e(Lb.predDesloc, Ob.Ep) ? Math.max(Lb.predDesloc[Ob.Ep], Qb) : Qb;
Lb.predLag[Ob.Ep] = Lb.predDesloc[Ob.Ep];
var Rb = Ob.pf || Ob.Ep;
if (Ob.tipo !== "TI") Mb[Rb] = Ob.tipo;
if (Ob.lag != null) Nb[Rb] = Ob.lag;
});
if (i(Mb)) Lb.predTipoRede = Mb;
if (i(Nb)) Lb.predLagTipo = Nb;
});
var Fb = null, Gb = [];
function Hb(Kb) { return Q[Kb] ? Q[Kb].i + 1 : "?"; }
function Ib(Kb) {
var Lb = I[Kb];
if (!Lb && Q[Kb] && Q[Kb].extra) return (S.numero[Kb] || "T") + " " + String(Q[Kb].x.nome || "").slice(0, 60);
return Lb ? Hb(Kb) + " " + String(Lb.nome || "").slice(0, 60) : String(Kb);
}
function Jb(Kb) { var Lb = String(Kb).split("-"); return Lb[2] + "/" + Lb[1] + "/" + Lb[0]; }
if (bb) {
bb.lista.forEach(function (Kb) {
var Lb = I[Kb.id], Mb = Q[Kb.id];
if (!Lb || Kb.indice == null) return;
var Nb = Kb.tipo === "tae" && Lb.fim > Kb.indice;
Lb.restricao = { tipo: Kb.tipo, data: Kb.data, indice: Kb.indice, inicioRede: Mb.redeO,
ativa: Kb.tipo === "nia" && Lb.inicio === Kb.indice && Kb.indice > Mb.redeO, estourada: Nb };
if (Nb && !Mb.taeMarca) Gb.push({ tipo: "tae", etapaId: Kb.id, data: Kb.data, fim: Lb.fim, indice: Kb.indice,
msg: "Etapa " + Hb(Kb.id) + ": a restrição “terminar até " + Jb(Kb.data) + "” não é cumprida — o plano de hoje termina " +
(Lb.fim - Kb.indice) + " dia(s) útil(eis) depois. A restrição avisa; ela não encurta a etapa nem empurra as outras." });
});
bb.invalidos.forEach(function (Kb) {
Gb.push({ tipo: "invalida", etapaId: Kb.id, motivo: Kb.motivo,
msg: Kb.motivo === "etapa" ? "Uma data fixada aponta para uma etapa que não existe mais neste orçamento — ela foi ignorada."
: "Data fixada em formato inválido (" + Kb.motivo + ") — ela foi ignorada; o cronograma seguiu pela rede." });
});
Fb = { totalDias: mb, saida: { lista: bb.lista, invalidos: bb.invalidos, avisos: Gb } };
}
P.forEach(function (Kb) {
var Lb = Kb.dataRede, Mb = Kb.et, Nb = null;
if (Kb.taeU && Kb.taeMarca) Lb = { t: "tae", d: Kb.taeU.data };
if (!Lb) return;
var Ob = 0, Pb = false, Qb = null;
var Rb = Kb.aperta ? "por causa de " + Ib(Kb.aperta) : "pela rede";
if (Lb.t === "mtp") {
if (Kb.mtpAndou > 0) Qb = "Etapa " + Ib(Kb.id) + ": o mais tarde possível — começa em " + n(Oa.dia(Kb.iniO)) +
" (usou " + Kb.mtpAndou + " dia(s) de folga livre; nenhuma outra tarefa mudou).";
Nb = { tipo: "mtp", andou: Kb.mtpAndou };
} else if (Lb.t === "dia") {
Pb = Kb.iniO > Kb.tetoIniO; Ob = Kb.iniO - Kb.tetoIniO;
if (Pb) Qb = "Etapa " + Ib(Kb.id) + ": “deve iniciar em " + Jb(Lb.d) + "” não é cumprida — a rede só deixa começar em " + n(Oa.dia(Kb.iniO)) +
" (" + Ob + " dia(s) útil(eis) depois), " + Rb + ". A dependência manda; a data fica como aviso. Para cumprir: encurte a predecessora, mude o “Depende de” da etapa " + Hb(Kb.id) + " ou mude a data.";
} else if (Lb.t === "nid") {
Pb = Kb.iniO > Kb.tetoIniO; Ob = Kb.iniO - Kb.tetoIniO;
if (Pb) Qb = "Etapa " + Ib(Kb.id) + ": “não iniciar depois de " + Jb(Lb.d) + "” não é cumprida — começa em " + n(Oa.dia(Kb.iniO)) +
" (" + Ob + " dia(s) útil(eis) depois), " + Rb + ". A restrição avisa; ela não empurra as outras.";
} else if (Lb.t === "dta" || Lb.t === "tae") {
Pb = Kb.fimO > Kb.tetoFimO; Ob = Kb.fimO - Kb.tetoFimO;
if (Pb) Qb = "Etapa " + Ib(Kb.id) + ": “" + (Lb.t === "dta" ? "deve terminar em " : "não terminar depois de ") + Jb(Lb.d) +
"” não é cumprida — o plano termina " + Ob + " dia(s) útil(eis) depois. A restrição avisa; ela não encurta a etapa nem empurra as outras." +
(Kb.folgaReal < 0 ? " A folga fica negativa (" + Kb.folgaReal + ")." : "");
}
if (Lb.t !== "mtp") Nb = { tipo: Lb.t, data: Lb.d, inicioRede: Kb.redeO, cumprida: !Pb, dias: Pb ? Ob : 0, folgaReal: Kb.folgaReal };
if (Lb.t !== "tae" && Lb.t !== "mtp" && !(Mb.restricao && Mb.restricao.tipo === "nia")) {
Mb.restricao = { tipo: Lb.t, data: Lb.d, indice: Lb.t === "nid" ? Kb.tetoIniO : (Lb.t === "dia" ? Kb.pisoR : Kb.fimMinR),
inicioRede: Kb.redeO, ativa: (Lb.t === "dia" || Lb.t === "dta" || Lb.t === "nta") && Kb.iniO > Kb.redeO && !Pb, estourada: Pb, folgaReal: Kb.folgaReal };
} else if (Lb.t === "mtp" && !Mb.restricao) Mb.restricao = { tipo: "mtp", data: null, indice: null, inicioRede: Kb.redeO, ativa: Kb.mtpAndou > 0, estourada: false };
if (Qb) J.push({ tipo: Pb ? "restricao-nao-cumprida" : "mtp", etapaId: Kb.id, restricao: Lb.t, dias: Ob, msg: Qb });
Kb.saidaData = Nb;
});
return { totalDias: mb, ini: Ia, iniPedido: Ka, ajusteInicio: La, fer: Ja, cal: Na, infoRestr: Fb,
temCiclo: ka, opcDependida: K,
integ: { N: P, NP: Q, G: Z, abs: fb, ordem: ha, posOrd: la, O: Oa, T: mb, temTeto: vb, succI: pb,
avisos: J, rels: db, relDe: eb, alvoCruz: hb, parSub: _, par: H, execRede: G, EF: C, X: v,
folgaLivreEt: Ab, dEq: qb, dEqF: Eb, NX: T, XE: S, avisosExtras: na, ignElo: ma,
CC: E, CCm: Pa, temCal: Sa, ultD: rb, calIdDe: Qa, ctxDe: Ra,
temAv: Ua, AV: Ta, C: Va, CD: Wa, estadoAv: Ya, temAvancoEm: $a } };
}
var Ga = Fa(Ba);
if (Ga.refazer != null) {
J.length = (C.avisos || []).length; L = {};
(C.avisos || []).forEach(function (Ha) { L[Ha.tipo + "|" + (Ha.id || "") + "|" + (Ha.elo || "")] = true; });
K.length = 0;
Ga = Fa(Ga.refazer);
if (Ga.refazer != null) throw new Error("o prazo passou do alcance dos feriados duas vezes");
}
if (w) { w.integ = Ga.integ; w.abs = Ga.integ.abs; }
return Ga;
},
_alcanceFeriados: function (s, t, u) {
if (!s.descontarFeriados) return null;
var v = (typeof Feriados !== "undefined") ? Feriados : (typeof a !== "undefined" ? a.Feriados : null);
if (!v || !v.entre || isNaN(t.getTime())) return null;
var w = s.diasUteisSemana || 5;
var x = Math.ceil((u || 0) * (7 / w)) + 30;
var y = new Date(t.getTime()); y.setDate(y.getDate() + x);
return new Date(y.getFullYear() + 1, 11, 31).getTime();
},
_saidaIntegrada: function (s, t, u, v) {
var w = t.integ, x = w.EF;
var y = [];
d(v && v.avisos).forEach(function (z) { y.push(z); });
if (v && v.limpeza) y.push({ tipo: "limpeza-1281", msg: "As edições do cronograma foram limpas num aparelho de versão anterior. As tarefas sem preço, os calendários e o avanço lançado ficaram." });
if (u.rede) {
s.rede = { avisos: this._avisosSubstituidas(s, x).concat(w.avisos), substituidas: x.substituidas.slice() };
} else if (w.avisos.length) {
s.rede = { avisos: w.avisos.slice(), substituidas: [] };
}
if (w.temTeto) s.etapas.forEach(function (z) { z.folgaReal = w.NP[z.id].folgaReal; });
if (w.NX && w.NX.length) this._saidaExtras(s, t, w);
if (u.cal) this._saidaCal(s, t, w, u);
else if (u.calAvisos) d(u.calAvisos).forEach(function (z) { y.push(z); });
if (u.avanco) this._saidaAvanco(s, t, w, u, y);
else if (u.avancoAvisos) d(u.avancoAvisos).forEach(function (z) { y.push(z); });
s.compat = { requer: this._requerDe(u.recursos), suporta: true, recursos: u.recursos.slice(), avisos: y };
},
_saidaCal: function (s, t, u, v) {
var w = v.cal, x = this._mod("CronoCal"), y = u.O, z = u.NP, A = u.G, B = u.abs, C = true;
void C;
function D(L, M, N) {
var O = N ? N.calId : M.calId;
if (!O) return;
L.calendarioId = O;
var P = N ? (A[M.id] && A[M.id].porId[N.id]) : M;
L.duracaoFrente = P ? P.durF : null;
var Q = N ? N.iniD : M.iniD, R = N ? N.ultDia : M.ultDia;
if (Q != null) L.dataInicioFrente = new Date(Q);
if (R != null) L.dataUltimoDia = new Date(R);
}
s.etapas.forEach(function (L) {
var M = z[L.id];
if (M) D(L, M, null);
});
d(s.extras).forEach(function (L) { var M = z[L.id]; if (M) D(L, M, null); });
d(s.atividades).forEach(function (L) {
var M = L.etapaId || L.paiId, N = M ? B[M] : null, O = N ? N[L.id] : null;
if (O && O.calId) D(L, z[M], O);
else if (z[L.id]) D(L, z[L.id], null);
});
var E = null, F = null;
Object.keys(z).forEach(function (L) {
var M = z[L];
if (M.ultDia != null) E = E == null ? M.ultDia : Math.max(E, M.ultDia);
if (M.iniD != null) F = F == null ? M.iniD : Math.min(F, M.iniD);
});
Object.keys(B).forEach(function (L) {
Object.keys(B[L]).forEach(function (M) {
var N = B[L][M];
if (N.ultDia != null) E = E == null ? N.ultDia : Math.max(E, N.ultDia);
if (N.iniD != null) F = F == null ? N.iniD : Math.min(F, N.iniD);
});
});
var G = y.dia(Math.max(0, u.T - 1));
if (E == null || G > E) E = G;
if (F == null) F = y.dia(0);
s.calendarios = { v: 1, lista: w.lista.map(function (L) { return x.itemDisco(L); }), usados: w.usados.slice(),
padrao: w.padrao, de: j(w.de), avisos: w.avisos.slice() };
s.dataUltimoDia = new Date(E);
var H = s.params || {};
var I = H.diasUteisSemana || 5;
var J = (s.feriados && s.feriados.mapa) || {};
s.eixo = x.eixo(w, function (L) { return r.diaUtil(new Date(L), I, J); }, F, E);
if (s.eixo) {
s.etapas.forEach(function (L) { K(L, L.dataInicioFrente, L.dataUltimoDia); });
d(s.extras).forEach(function (L) { K(L, L.dataInicioFrente, L.dataUltimoDia); });
d(s.atividades).forEach(function (L) { K(L, L.dataInicioFrente, L.dataUltimoDia); });
}
function K(L, M, N) {
if (!M || !N) return;
var O = s.eixo.indiceDe[m(M.getTime())], P = s.eixo.indiceDe[m(N.getTime())];
if (O != null) L.inicioEixo = O;
if (P != null) L.fimEixo = P + 1;
}
},
_avancoDoNo: function (s, t, u, v) {
function w(B) { return B && B.o ? B.o : "digitado"; }
var x = u ? (u.avEstado || null) : (t ? t.avEstado : null);
var y = { estado: x || "nao-iniciada", pct: 0, fonte: s ? w(s) : "digitado",
ini: null, fim: null, feito: 0, rest: 0, iniReal: null, fimReal: null,
empurradoDias: 0, foraSeq: false, naoAtualizado: false, em: (s && s.em) || null };
var z = u || t;
if (z) {
y.ini = z.iniO; y.fim = z.fimO;
if (z.iniD != null) y.iniReal = m(z.iniD);
if (z.ultDia != null) y.fimReal = m(z.ultDia);
var A = z.fimO - z.iniO;
if (z.avFeito != null) y.feito = z.avFeito;
else if (x === "concluida") y.feito = A;
if (z.avRest != null) y.rest = z.avRest;
else if (x !== "concluida") y.rest = A;
if (z.avEmpurrado) y.empurradoDias = z.avEmpurrado;
if (z.foraSeq) y.foraSeq = true;
}
if (s) {
if (s.p != null) y.pct = s.p;
if (y.estado === "concluida") y.pct = 100;
if (s.em && v.corte && s.em < v.corte && y.estado === "andamento") y.naoAtualizado = true;
}
if (y.estado === "concluida" && y.pct == null) y.pct = 100;
return y;
},
_avancoPoeFora: function (s, t, u, v, w) {
var x = null;
s.etapas.forEach(function (z, A) { if (z.id === u) x = String(A + 1); });
if (x == null) d(s.extras).forEach(function (z) { if (z.id === u) x = z.numero; });
var y = w || v;
s.avanco.foraDeSequencia.push({ id: u, numero: x || u,
inicioReal: (y && y.iniD != null) ? m(y.iniD) : null,
inicioRede: (v && v.redeO != null) ? m(t.dia(v.redeO)) : null });
},
_saidaAvanco: function (s, t, u, v, w) {
var x = this, y = v.avanco, z = u.NP, A = u.O, B = u.abs;
d(y.avisos).forEach(function (E) { w.push(E); });
s.avanco = { corte: y.corte, indiceCorte: u.C, C: u.C,
contagem: { concluidas: 0, andamento: 0, empurradas: 0, foraSeq: 0, naoAtualizadas: 0 },
foraDeSequencia: [], avisos: d(y.avisos).slice() };
var C = s.avanco.contagem;
s.etapas.forEach(function (E) {
var F = z[E.id];
if (!F) return;
var G = y.porId[E.id] || null;
if (!G && !F.avEstado) return;
E.avanco = x._avancoDoNo(G, F, null, y);
if (E.avanco.estado === "concluida") C.concluidas++;
else if (E.avanco.estado === "andamento") C.andamento++;
else if (E.avanco.estado === "empurrada") C.empurradas++;
if (E.avanco.naoAtualizado) C.naoAtualizadas++;
if (E.avanco.foraSeq) { C.foraSeq++; x._avancoPoeFora(s, A, E.id, F, null); }
});
d(s.extras).forEach(function (E) {
var F = z[E.id];
if (!F) return;
var G = y.porId[E.id] || null;
if (!G && !F.avEstado) return;
E.avanco = x._avancoDoNo(G, F, null, y);
if (E.avanco.naoAtualizado) C.naoAtualizadas++;
if (E.avanco.foraSeq) { C.foraSeq++; x._avancoPoeFora(s, A, E.id, F, null); }
});
var D = {};
s.etapas.forEach(function (E) { if (E.avanco) D[E.id] = true; });
Object.keys(B || {}).forEach(function (E) {
if (e(D, E)) return;
var F = B[E];
Object.keys(F).forEach(function (G) {
var H = F[G], I = y.porId[G] || null;
if (!I && !H.avEstado) return;
var J = x._avancoDoNo(I, null, H, y);
if (J.estado === "concluida") C.concluidas++;
else if (J.estado === "andamento") C.andamento++;
else if (J.estado === "empurrada") C.empurradas++;
if (J.naoAtualizado) C.naoAtualizadas++;
if (J.foraSeq) { C.foraSeq++; x._avancoPoeFora(s, A, G, z[E], H); }
});
});
},
_saidaAvancoFolhas: function (s, t, u) {
var v = this, w = u.avanco, x = t.NP, y = t.abs;
if (!w || !s.avanco || !s.atividades) return;
d(s.atividades).forEach(function (z) {
var A = z.etapaId || z.paiId, B = A ? y[A] : null, C = B ? B[z.id] : null;
var D = w.porId[z.id] || null;
if (C) {
if (!D && !C.avEstado) return;
z.avanco = v._avancoDoNo(D, null, C, w);
return;
}
var E = x[z.id];
if (E && (D || E.avEstado)) z.avanco = v._avancoDoNo(D, E, null, w);
});
},
_saidaExtras: function (s, t, u) {
var v = u.T, w = t.cal, x = u.O, y = v;
function z(B) { return w ? w.dia(B) : x.dia(B); }
s.extras = u.NX.map(function (B) {
var C = B.x, D = B.fimO > v, E = [], F = {}, G = {};
B.elos.forEach(function (I) {
if (I.ign) return;
E.push(I.p); G[I.p] = I.tipo;
if (I.L) F[I.p] = I.L;
});
if (B.fimO > y) y = B.fimO;
var H = { id: C.id, numero: u.XE.numero[C.id], nome: C.nome, marco: B.marco, duracao: B.fimO - B.iniO, inicio: B.iniO, fim: B.fimO,
dataInicio: z(B.iniO), dataFim: z(B.fimO), folga: Math.max(0, B.folgaReal), critico: B.folgaReal <= 0,
preds: E, predLag: F, predTipo: G,
sucs: C.sucs.map(function (I) { return { i: I.i, t: I.t, l: I.l }; }), resp: C.resp, proposta: C.proposta, apos: C.apos,
depoisDaEntrega: D };
if (C.nia) H.restricao = { tipo: "nia", data: C.nia, ativa: B.pisoU != null && B.iniO === B.pisoU && B.pisoU > B.redeO };
if (B.cicloDep) H.cicloDep = true;
if (u.temTeto) H.folgaReal = B.folgaReal;
return H;
});
var A = [];
d(u.XE.avisos).forEach(function (B) { A.push(B); });
d(u.XE.invalidos).forEach(function (B) { A.push({ tipo: "extra-invalida", indice: B.indice, id: B.id, motivo: B.motivo }); });
d(u.avisosExtras).forEach(function (B) { A.push(B); });
if (u.XE.semInicio && u.XE.lista.length) A.push({ tipo: "extras-sem-inicio",
msg: "As tarefas sem preço não seguram as etapas enquanto o cronograma não tiver data de início fixa." });
s.extrasAvisos = A;
if (y > v) { s.totalDiasComExtras = y; s.dataFimComExtras = z(y); }
},
semAvanco: function (s, t, u) {
if (!s || typeof s !== "object") return this.estimar(s, t, u);
var v = {}, w;
for (w in s) if (e(s, w)) v[w] = s[w];
v._avancoDaObra = null;
return this.estimar(v, t, u);
},
estimarLegado: function (s, t) {
return this._estimarBase(this._comoFrota(s), t);
},
conferirFrota: function (s, t, u) {
u = u || {};
var v = this.estimarLegado(s, t);
var w = u.rn ? u.rn : this.estimar(s, t);
var x = this._difC1(v, w);
if (x.length) this._codificar(s, t, x, u, w);
return { exato: x.length === 0, divergencias: x };
},
CAMPOS_C1: ["inicio", "fim", "duracao", "dataInicio", "dataFim", "predDesloc"],
_difC1: function (s, t) {
var u = this, v = [];
function w(E) {
if (E && typeof E.getTime === "function") return isNaN(E.getTime()) ? "data-invalida" : u._ch(E);
if (E && typeof E === "object") {
var F = Object.keys(E).sort(), G = {};
F.forEach(function (H) { G[H] = E[H]; });
return JSON.stringify(G);
}
return E === undefined ? null : E;
}
function x(E, F, G, H, I, J) {
var K = w(I), L = w(J);
if (K !== L) v.push({ cod: E, id: F, numero: G, campo: H, legado: K, novo: L });
}
var y = d(s && s.etapas), z = d(t && t.etapas), A = Math.max(y.length, z.length), B;
for (B = 0; B < A; B++) {
var C = y[B], D = z[B];
if (!C || !D || C.id !== D.id) {
v.push({ cod: "sem-codigo", id: (C || D || {}).id == null ? null : (C || D).id, numero: B + 1, campo: "etapa",
legado: C ? C.id : null, novo: D ? D.id : null });
continue;
}
u.CAMPOS_C1.forEach(function (E) { x("sem-codigo", C.id, B + 1, E, C[E], D[E]); });
}
x("sem-codigo", null, null, "totalDias", s && s.totalDias, t && t.totalDias);
x("sem-codigo", null, null, "dataFim", s && s.dataFim, t && t.dataFim);
return v;
},
estimar: function (s, t, u) {
var v = this._recursos;
if (v && v.motor === false) return this._marcaDesligado(s, this._estimarBase(this._comoFrota(s), t, u));
if (this._matTem(s, "avanco") && !e(s, "_avancoDaObra")) {
var w = this._estimarBase(this._comoFrota(s), t, u), x = s.cronograma.mat;
w.compat = { requer: x.requer || null, suporta: true, recursos: d(x.recursos).slice(),
avisos: [{ tipo: "avanco-nao-carregado", msg: "O avanço lançado desta obra não foi lido aqui: as datas são as do último salvar do plano." }] };
return w;
}
var y = this._ext(s, t);
if (!y) return this._estimarBase(s, t, u);
var z = this.suporta(s);
if (!z.ok) {
var A = this._estimarBase(this._comoFrota(s), t, u);
A.compat = { requer: z.requer, suporta: false, recursos: y.recursos.slice(),
avisos: [{ tipo: "versao", desconhecidos: (z.desconhecidos || []).slice(), msg: "Este cronograma usa recursos da versão " + (z.requer || "mais nova") + " — atualize o app (menu → Atualizar) para editar." }] };
return A;
}
if (this.congeladoPorAprovacao(s)) return this._estimarAncorado(s, t, u, y);
try {
var B = y.pendente ? this._extSemDatas(y) : y;
var C = this._planejado(y.pendente ? this._planejadoSemDatas(s) : s);
var D = this._estimarBase(C.orc, t, u, { integrada: B, leitura: C, orig: s });
if (y.pendente) D.compat.pendente = "sem-inicio";
return D;
} catch (G) {
var E = this._estimarBase(this._comoFrota(s), t, u), F = String((G && G.message) || G);
E.compat = { requer: this._requerDe(y.recursos), suporta: true, recursos: y.recursos.slice(), erro: F,
avisos: [{ tipo: "motor-erro", msg: "Não consegui calcular as ligações, restrições e tarefas novas deste cronograma (" + F.slice(0, 120) + "). As datas mostradas são as que aparelhos com a versão anterior veem." }] };
return E;
}
},
_estimarBase: function (s, t, u, v) {
var w = this._params(s, t), x = this;
var y = (s.cronograma && s.cronograma.duracoes) || {};
var z = [], A = (u && u.eap === true && u.calc) ? u.calc : null;
var B = null, C = null, D = null;
if (s.cronograma && s.cronograma.exec && s.cronograma.exec.rede === true) {
try { B = x._vaosExec(s, false, z, A); } catch (ea) { B = null; }
C = (s.cronograma.duracoesAgente && typeof s.cronograma.duracoesAgente === "object") ? s.cronograma.duracoesAgente : {};
if (x.congeladoPorAprovacao(s)) { D = { vaos: B }; B = null; C = null; }
}
var E = (s.cronograma && s.cronograma.marcos) || {};
var F = w.opcionaisNoPrazo === false, G = false;
var H = (s.etapas || []).map(function (ea) {
var fa = 0, ga = {}, ha = 0;
(ea.itens || []).forEach(function (pa) {
var qa = x.estimarItem(pa, w); fa += qa.equipeDias;
var ra = b(pa.quantidade) * b(pa.custoUnitario); ha += ra;
ga[qa.categoria] = (ga[qa.categoria] || 0) + ra;
});
var ia = Object.keys(ga).sort(function (pa, qa) { return ga[qa] - ga[pa]; })[0] || "outros";
var ja = x.cat(ia);
var ka = y[ea.id];
if (B) ka = e(B.porId, ea.id) ? B.porId[ea.id] : ((e(C, ea.id) && C[ea.id] === "subetapas") ? null : ka);
var la = ka != null && b(ka) > 0;
var ma = E[ea.id] === true;
var na = ma ? 0 : (la ? b(ka) : Math.max(1, Math.ceil(fa / (w.equipes || 1))));
var oa = { id: ea.id, codigo: ea.codigo, nome: ea.nome, categoria: ia, categoriaNome: ja.nome, cor: ja.cor, custo: ha, equipeDias: Math.round(fa * 10) / 10, duracao: na, editado: la, marco: ma };
if (F && ea.opcional === true) { oa.duracaoPlena = na; oa.duracao = 0; oa.foraDoPrazo = true; G = true; }
return oa;
});
var I;
if (v && v.integrada) {
if (typeof x._idaVoltaIntegrada !== "function") throw new Error("passada integrada do cronograma ausente (planejador 1A) — nada foi calculado com as extensões");
I = x._idaVoltaIntegrada(H, s, w, v.integrada, z, F, G, A);
} else I = x._idaVolta(H, s, w, F, G);
var J = I.totalDias, K = I.ini, L = I.iniPedido, M = I.ajusteInicio, N = I.fer, O = I.cal;
var P = I.infoRestr, Q = I.temCiclo, R = I.opcDependida;
function S(ea) { return O ? O.dia(ea) : x.addDiasUteis(K, ea, w.diasUteisSemana, N.mapa); }
H.forEach(function (ea) {
ea.dataInicio = S(ea.inicio);
ea.dataFim = S(ea.fim);
ea.dataLimite = ea.folga ? S(ea.fim + ea.folga) : ea.dataFim;
});
var T = S(J);
var U = N.lista.filter(function (ea) {
var fa = new Date(ea.data + "T12:00:00");
if (fa < K || fa > T) return false;
var ga = fa.getDay(), ha = w.diasUteisSemana || 5;
return ha >= 7 || (ha === 6 ? ga !== 0 : (ga !== 0 && ga !== 6));
});
var V = {
etapas: H, totalDias: J,
totalSemanas: Math.max(1, Math.ceil(J / (w.diasUteisSemana || 5))),
dataInicio: K, dataFim: T, params: w,
caminhoCritico: H.filter(function (ea) { return ea.critico; }).map(function (ea) { return ea.id; }),
temCiclo: Q,
feriados: { mapa: N.mapa, lista: N.lista, noPeriodo: U, invalidos: N.invalidos, ajusteInicio: M }
};
if (P) V.restricoes = P.saida;
if (G) {
var W = {}, X;
if (t) for (X in t) if (e(t, X)) W[X] = t[X];
W.opcionaisNoPrazo = true;
W.dataInicio = x._ch(L);
var Y = null;
try { Y = x.estimar((v && v.orig) || s, W, null); } catch (ea) { Y = null; }
var Z = [];
H.forEach(function (ea, fa) {
if (!ea.foraDoPrazo) return;
Z.push({ tipo: "fora-do-prazo", etapaId: ea.id, numero: fa + 1, duracaoPlena: ea.duracaoPlena,
msg: "Etapa " + (fa + 1) + " é opcional: ela está FORA do prazo de " + J + " dia(s) útil(eis) e fora do caminho crítico, " +
"porque o \"Valor total\" não a cobra. Se o cliente comprá-la, ela pede " + ea.duracaoPlena + " dia(s) útil(eis)" +
(Y ? " e a obra inteira passa a " + Y.totalDias : "") + "." });
});
R.forEach(function (ea) {
var fa = ea.split("|"), ga = "?", ha = "?";
H.forEach(function (ia, ja) { if (ia.id === fa[0]) ga = ja + 1; if (ia.id === fa[1]) ha = ja + 1; });
Z.push({ tipo: "depende-de-opcional", etapaId: fa[0], predId: fa[1],
msg: "Etapa " + ga + " depende da etapa " + ha + ", que é opcional e está fora do prazo contratado — o elo continua, mas com duração 0. " +
"Ligue a etapa " + ga + " a uma etapa contratada no \"Depende de\", ou traga a " + ha + " para o escopo." });
});
if (Z.length) {
var _ = [];
H.forEach(function (ea, fa) { if (ea.foraDoPrazo) _.push(fa + 1); });
var $ = function (ea) { return (ea.getFullYear() - K.getFullYear()) * 12 + (ea.getMonth() - K.getMonth()) + 1; };
var aa = T;
H.forEach(function (ea) { if (ea.dataFim && ea.dataFim > aa) aa = ea.dataFim; });
var ba = $(T), ca = $(aa);
Z.push({ tipo: "curva-com-opcional", etapas: _, mesesContratado: ba, mesesCurva: ca,
msg: "A distribuição mensal (desembolso, curva S e físico-financeiro) ainda conta o valor " +
(_.length > 1 ? "das etapas opcionais " + _.slice(0, 3).join(", ") + (_.length > 3 ? " (e mais " + (_.length - 3) + ")" : "")
: "da etapa opcional " + _[0]) +
" — só o PRAZO foi separado: a obra CONTRATADA cabe em " + ba + " mês(es) e a curva mensal continua espalhada por " + ca + ". " +
"O \"Valor total\" da proposta já separa (os opcionais saem como adicionais); a curva mensal, não. " +
"Confira o desembolso antes de mandá-lo ao cliente." });
}
var da = H.filter(function (ea) { return ea.foraDoPrazo; }).length;
if (J === 0 && da === H.length) Z.push({ tipo: "sem-escopo-contratado", opcionais: da,
totalDiasComOpcionais: Y ? Y.totalDias : null,
msg: "Todas as " + H.length + " etapa(s) deste orçamento estão marcadas como opcionais — não há prazo contratado (0 dia útil), " +
"porque o \"Valor total\" não cobra nenhuma delas" + (Y ? ". Com os opcionais dentro, a obra pede " + Y.totalDias + " dia(s) útil(eis)" : "") +
". Desmarque \"opcional\" no que o \"Valor total\" cobra, ou trate este orçamento como proposta de adicionais (e leia o prazo pelo número COM opcionais)." });
V.opcionais = { fora: H.filter(function (ea) { return ea.foraDoPrazo; }).map(function (ea) { return ea.id; }), avisos: Z };
if (Y) {
V.totalDiasComOpcionais = Y.totalDias;
V.dataFimComOpcionais = Y.dataFim;
}
}
if (I.integ) {
x._saidaIntegrada(V, I, v.integrada, v.leitura);
if (v.projecao) Object.defineProperty(V, "_integ", { value: I.integ, enumerable: false, configurable: true });
}
if (u && u.eap === true) {
try {
x._arvore(s, V, u, B, D, O, z);
if (I.integ && v.integrada && v.integrada.avanco) x._saidaAvancoFolhas(V, I.integ, v.integrada);
}
catch (ea) {
V.atividades = null;
V.exec = { rede: false, paralelismoSub: 0, toleranciaPP: 1, detalhe: "etapa", avisos: [],
erro: "Não consegui montar o cronograma por subetapas (" + String((ea && ea.message) || ea) + "). O Gantt por etapa continua valendo." };
}
}
return V;
},
_idaVolta: function (s, t, u, v, w) {
var x = this;
var y = (t.cronograma && t.cronograma.predecessoras) || {};
var z = (t.cronograma && t.cronograma.lags) || {};
var A = {};
s.forEach(function (Z) { A[Z.id] = Z; });
var B = [];
s.forEach(function (Z, _) {
var $ = y[Z.id], aa = [], ba, ca = z[Z.id] || {};
Z.predsExplicito = Object.prototype.toString.call($) === "[object Array]";
if (Z.predsExplicito) {
for (ba = 0; ba < $.length; ba++) if ($[ba] !== Z.id && A[$[ba]] && aa.indexOf($[ba]) < 0) aa.push($[ba]);
if (v) for (ba = 0; ba < aa.length; ba++) if (A[aa[ba]].foraDoPrazo && B.indexOf(Z.id + "|" + aa[ba]) < 0) B.push(Z.id + "|" + aa[ba]);
} else if (_ > 0) {
var da = _ - 1;
while (v && da >= 0 && s[da].foraDoPrazo) da--;
if (da >= 0) aa.push(s[da].id);
}
Z.preds = aa;
Z.predLag = {};
aa.forEach(function (ea) { var fa = ca[ea]; if (fa != null && isFinite(b(fa))) Z.predLag[ea] = Math.round(b(fa)); });
});
function C(Z) { return Math.floor((u.paralelismo || 0) * Z.duracao); }
function D(Z, _) { var $ = _.predLag[Z.id]; return $ != null ? $ : -C(Z); }
s.forEach(function (Z) { Z.predDesloc = {}; Z.preds.forEach(function (_) { Z.predDesloc[_] = D(A[_], Z); }); });
var E = {}, F = {}, G = [], H = [];
s.forEach(function (Z) { E[Z.id] = Z.preds.length; F[Z.id] = []; });
s.forEach(function (Z) { Z.preds.forEach(function (_) { F[_].push(Z.id); }); });
s.forEach(function (Z) { if (!E[Z.id]) H.push(Z.id); });
while (H.length) {
var I = H.shift(); G.push(I);
F[I].forEach(function (Z) { if (--E[Z] === 0) H.push(Z); });
}
var J = G.length < s.length;
if (J) s.forEach(function (Z) { if (G.indexOf(Z.id) < 0) { Z.cicloDep = true; G.push(Z.id); } });
function K(Z, _) {
var $ = {};
G.forEach(function (aa) {
var ba = x._passoIda(A[aa], A, D, Z, $);
if (_) _[aa] = ba;
});
}
K(null, null);
function L(Z, _) { return _.foraDoPrazo ? Z : Math.max(Z, _.fim); }
var M = s.reduce(L, 0);
var N = u.dataInicio ? new Date(u.dataInicio + (String(u.dataInicio).length <= 10 ? "T00:00:00" : "")) : new Date();
var O = x._restricoes(t, s), P = 0;
if (O) O.lista.forEach(function (Z) {
var _ = new Date(Z.data + "T00:00:00");
if (isNaN(_.getTime())) return;
var $ = Math.round((f(_) - f(N)) / 86400000);
if ($ > P) P = $;
});
var Q = x._feriadosDe(u, N, M + Math.ceil(P * ((u.diasUteisSemana || 5) / 7)));
var R = new Date(N.getTime()), S = null, T = 0;
while (!x.diaUtil(N, u.diasUteisSemana, Q.mapa) && T++ < 40) N.setDate(N.getDate() + 1);
if (N.getTime() !== R.getTime()) {
S = { de: x._ch(R), para: x._ch(N), motivo: Q.mapa[x._ch(R)] || "fim de semana" };
}
var U = x.calendario({ dataInicio: N, params: u, feriados: { mapa: Q.mapa } });
var V = null;
if (O) {
V = x._aplicarRestricoes(O, s, A, N, u, Q, M, P, K, U);
M = V.totalDias;
}
for (var W = G.length - 1; W >= 0; W--) {
var X = A[G[W]], Y = M;
F[X.id].forEach(function (Z) {
var _ = A[Z];
if (_.folga == null) return;
Y = Math.min(Y, _.inicio + _.folga - D(X, _));
});
X.folga = Math.max(0, Y - X.fim);
X.critico = X.folga === 0;
}
if (w) s.forEach(function (Z) { if (Z.foraDoPrazo) Z.critico = false; });
return { totalDias: M, ini: N, iniPedido: R, ajusteInicio: S, fer: Q, cal: U,
infoRestr: V, temCiclo: J, opcDependida: B };
},
_passoIda: function (s, t, u, v, w) {
var x = 0, y = s.id;
s.preds.forEach(function (A) {
if (!w[A]) return;
var B = t[A]; x = Math.max(x, B.fim + u(B, s));
});
var z = Math.max(0, x);
if (v && e(v, y) && v[y] > x) x = v[y];
s.inicio = Math.max(0, x); s.fim = s.inicio + s.duracao; w[y] = true;
return z;
},
_passoInterno: function (s, t, u, v, w) {
var x = 0, y = s.id;
s.predsResolvidos = []; s.predDeslocRede = {};
s.preds.forEach(function (A) {
var B = t[A], C = u(B, s);
s.predDeslocRede[A] = C;
if (!w[A]) return;
s.predsResolvidos.push(A);
x = Math.max(x, (s.predTipo[A] === "II" ? B.ini : B.fim) + C);
});
var z = Math.max(0, x);
if (v && e(v, y) && v[y] > x) x = v[y];
s.ini = Math.max(0, x); s.fim = s.ini + s.dur; w[y] = true;
return z;
},
_formaEnxuta: function (s) {
if (!s || typeof s !== "object" || Array.isArray(s)) return s;
function t(w) {
if (!w || typeof w !== "object" || Array.isArray(w)) return w;
if (w.t === "TI") delete w.t;
if (e(w, "l") && (w.l === 0 || w.l === null)) delete w.l;
return w;
}
if (Array.isArray(s.extras)) s.extras.forEach(function (w) {
if (!w || typeof w !== "object" || Array.isArray(w)) return;
if (Array.isArray(w.preds)) w.preds.forEach(t);
if (Array.isArray(w.sucs)) w.sucs.forEach(t);
if (e(w, "nia") && (w.nia === null || w.nia === "")) delete w.nia;
if (e(w, "nota") && (w.nota === "" || w.nota === null)) delete w.nota;
if (e(w, "proposta") && w.proposta !== true) delete w.proposta;
});
var u = s.restricoes;
if (u && typeof u === "object" && !Array.isArray(u)) Object.keys(u).forEach(function (w) {
if (u[w] && typeof u[w] === "object" && e(u[w], "por")) delete u[w].por;
});
var v = s.mat;
if (v && typeof v === "object" && !Array.isArray(v)) {
["etapas", "folhas", "restricoes", "pend"].forEach(function (w) {
if (e(v, w) && (!v[w] || typeof v[w] !== "object" || Array.isArray(v[w]) || !Object.keys(v[w]).length)) delete v[w];
});
if (e(v, "div") && !(v.div && typeof v.div === "object" && b(v.div.n) > 0)) delete v.div;
if (e(v, "semIniciar1281") && v.semIniciar1281 !== 1) delete v.semIniciar1281;
if (e(v, "semSombra") && v.semSombra !== true) delete v.semSombra;
}
return s;
},
_projetar: function (s, t, u) {
var v = this, w = s.cronograma, x = this._mod("CronoRede");
var y = { mudou: false, gravadas: [], apagadas: [], avisos: [], mudancas: [], semVao: [], restauradas: [],
divergencias: [], pendente: null, aprovado: false, leitura: [] };
var z = this._canonSemEm(w), A = h(w, "mat") ? w.mat.em : undefined;
function B(ra, sa) { if (!h(ra, sa)) ra[sa] = {}; return ra[sa]; }
function C(ra, sa) { if (e(ra, sa) && g(ra[sa]) && !i(ra[sa])) delete ra[sa]; }
var D = this.desprojetar(w, "gravacao");
y.leitura = D.avisos;
if (!u) {
var E = h(w, "mat");
if (E) {
if (!i(h(E, "pend"))) delete w.mat;
else ["v", "requer", "recursos", "em", "ini", "avEm", "div", "semSombra"].forEach(function (ra) { delete E[ra]; });
}
var F = this._materializarHoje(s, t);
["gravadas", "apagadas", "avisos", "mudancas", "semVao", "restauradas"].forEach(function (ra) { y[ra] = F[ra]; });
y.mudou = this._canonSemEm(w) !== z;
return y;
}
var G = !!(h(w, "exec") && w.exec.rede === true);
var F = G ? null : this._materializarHoje(s, t);
var H = t.inicioEfetivo || this._params(s).dataInicio || null;
var I = t.inicioEfetivo ? { dataInicio: t.inicioEfetivo } : null;
var J = u.pendente ? this._extSemDatas(u) : u;
if (u.pendente) y.pendente = "sem-inicio";
var K = this._planejado(u.pendente ? this._planejadoSemDatas(s) : s);
var L = this._estimarBase(K.orc, I, null, { integrada: J, leitura: K, orig: s, projecao: true });
var M = L._integ, N = M.NP, O = M.G, P = M.abs, Q = M.EF;
var R = !!(h(w, "mat") && w.mat.semSombra === true) || !!t.semSombra;
var S = h(w, "rede");
var T = h(w, "predecessoras"), U = h(w, "lags");
var V = h(w, "sub");
var W = [];
function X(ra, sa, ta, ua, va) { W.push({ cod: ra, id: sa, numero: N[sa] ? N[sa].i + 1 : null, campo: ta, legado: ua, novo: va }); }
function Y(ra) { return !!(M.temAv && M.temAvancoEm && M.temAvancoEm(ra)); }
if (S || M.N.some(function (ra) { return ra.cruzIn.length; })) {
M.N.forEach(function (ra) {
if (ra.extra) return;
var sa = !!ra.rede, ta = ra.id;
if (!sa && !ra.cruzIn.length && !ra.cascataRede) return;
if (ra.cascataRede && !ra.cruzIn.length) {
if (S && h(S, "etapas")) delete S.etapas[ta];
if (U) delete U[ta];
return;
}
if (!sa) {
var ua = ra.et.predsExplicito && !ra.cascataRede && Object.prototype.toString.call(T && T[ta]) === "[object Array]"
? { e: ra.elos.map(function (za) { return x.eloDisco({ i: za.p, t: "TI", l: za.L }); }) } : { c: 1 };
if (!S) S = w.rede = { v: 1 };
B(S, "etapas")[ta] = ua;
}
var va = [], wa = {}, xa = false;
ra.elos.forEach(function (za) {
if (za.fonte === "extra") return;
va.push(za.p);
var Aa = N[za.p], Ba = Aa.fimO - Aa.iniO, Ca = ra.fimO - ra.iniO;
if (za.tipo === "TI" && za.L == null) return;
wa[za.p] = v._deslocTI(za.tipo, za.L != null ? za.L : 0, Ba, Ca); xa = true;
});
ra.cruzIn.forEach(function (za) {
var Aa = M.alvoCruz(za);
if (!Aa) return;
if (va.indexOf(za.Ep) < 0) va.push(za.Ep);
var Ba = N[za.Ep], Ca = Aa.cO - Ba.fimO;
var Da = null;
ra.elos.forEach(function (Ea) { if (Ea.p === za.Ep && Ea.tipo === "TI" && Ea.L == null) Da = -Math.floor(M.par * (Ba.fimO - Ba.iniO)); });
if (e(wa, za.Ep)) Ca = Math.max(wa[za.Ep], Ca);
if (Da != null) Ca = Math.max(Da, Ca);
wa[za.Ep] = Ca; xa = true;
});
var ya = !ra.et.predsExplicito;
if (!T && !ya) T = w.predecessoras = {};
if (ya) { if (T) delete T[ta]; }
else T[ta] = va;
if (xa) { if (!U) U = w.lags = {}; U[ta] = wa; }
else if (U) delete U[ta];
if (sa && !ra.cruzIn.length && ra.elos.every(function (za) { return za.tipo === "TI"; })) delete S.etapas[ta];
});
if (M.execRede) Object.keys(O).forEach(function (ra) {
var sa = O[ra], ta = P[ra];
sa.lista.forEach(function (ua) {
if (!ua.rede && !ua.cascata) return;
if (!V) V = w.sub = {};
var va = ua.id, wa = B(V, "predecessoras"), xa = B(V, "lags"), ya = B(V, "tipos");
if (ua.cascata) {
delete wa[va]; delete xa[va]; delete ya[va];
if (S && h(S, "folhas")) delete S.folhas[va];
return;
}
var za = [], Aa = {}, Ba = {}, Ca = true;
ua.elos.forEach(function (Da) {
za.push(Da.p);
var Ea = ta ? ta[va].fimO - ta[va].iniO : ua.D;
if (Da.tipo === "II" || Da.tipo === "IT") Ba[Da.p] = "II";
if (Da.tipo === "TI") { if (Da.L != null) Aa[Da.p] = Da.L; }
else if (Da.tipo === "II") { if (Da.L != null) Aa[Da.p] = Da.L; }
else { Aa[Da.p] = (Da.L != null ? Da.L : 0) - Ea; Ca = false; }
});
M.N.forEach(function (Da) { Da.cruzIn.forEach(function (Ea) { if (Ea.f === va) Ca = false; }); });
wa[va] = za;
if (i(Aa)) xa[va] = Aa; else delete xa[va];
if (i(Ba)) ya[va] = Ba; else delete ya[va];
if (Ca) delete S.folhas[va];
});
});
}
function Z(ra, sa) {
var ta = { i: sa }, ua = null;
d(ra).forEach(function (va) { if (!ua && va && va.p === sa) ua = va; });
if (!ua) return ta;
if (ua.tipo && ua.tipo !== "TI") ta.t = ua.tipo;
if (ua.L != null && isFinite(b(ua.L))) ta.l = Math.round(b(ua.L));
return ta;
}
var _ = B(w, "restricoes");
var $ = B(w, "mat"), aa = B($, "etapas"), ba = B($, "folhas"), ca = B($, "restricoes");
var da = M.O, ea = {}, fa = {}, ga = M.posOrd;
if (!u.pendente) M.ordem.forEach(function (ra) {
var sa = N[ra], ta = sa.et;
if (sa.extra) return;
var ua = 0;
var va = (T && Object.prototype.toString.call(T[ra]) === "[object Array]") ? T[ra].filter(function (Za) { return e(N, Za) && Za !== ra && !N[Za].extra; }) : sa.predsEt;
var wa = [];
va.forEach(function (Za) {
if (ga[Za] > ga[ra]) return;
var _a = U ? U[ra] : null, $a = _a && typeof _a === "object" && e(_a, Za) ? _a[Za] : null;
var ab = ($a != null && isFinite(b($a))) ? Math.round(b($a)) : -Math.floor(M.par * fa[Za]);
wa.push({ p: Za, v: ea[Za] + ab, fim: ea[Za] });
ua = Math.max(ua, ea[Za] + ab);
});
ua = Math.max(0, ua);
if (sa.pisoU != null && sa.pisoU > ua) ua = sa.pisoU;
var xa = sa.iniO;
if (xa < ua) {
if (Y(sa)) {
var ya = B(w, "lags"), za = null;
wa.forEach(function (Za) {
if (Za.v <= xa) return;
if (!za) za = B(ya, ra);
za[Za.p] = xa - Za.fim;
});
if (za) {
var Aa = B(w, "rede"); Aa.v = 1;
var Ba = B(Aa, "etapas");
if (!e(Ba, ra)) Ba[ra] = (T && e(T, ra)) ? { e: va.map(function (Za) { return Z(sa.elos, Za); }) } : { c: 1 };
}
var Ca = _[ra] && !_[ra].origem ? k(_[ra].data) : null;
if (Ca != null && da.phi(Ca) > xa) {
var Da = { tipo: _[ra].tipo, data: _[ra].data };
_[ra] = { tipo: "nia", data: m(da.dia(xa)), origem: "mat" };
ca[ra] = { u: Da, s: x.assinar({ tipo: "nia", data: _[ra].data }) };
}
ua = xa;
} else X("DEFEITO", ra, "inicio", ua, xa);
}
if (xa > ua) {
var Ea = _[ra] && !_[ra].origem ? { tipo: _[ra].tipo, data: _[ra].data } : null;
_[ra] = { tipo: "nia", data: m(da.dia(xa)), origem: "mat" };
ca[ra] = Ea ? { u: Ea, s: x.assinar({ tipo: "nia", data: _[ra].data }) } : { s: x.assinar({ tipo: "nia", data: _[ra].data }) };
ua = xa;
sa.pisoMat = true;
}
var Fa = h(w, "duracoes"), Ga = h(w, "duracoesAgente"), Ha = h(w, "marcos");
function Ia() {
var Za = {};
if (Fa && e(Fa, ra) && b(Fa[ra]) > 0) Za.d = Fa[ra];
if (Ga && e(Ga, ra) && Ga[ra] != null) Za.a = Ga[ra];
if (Ha && Ha[ra] === true) Za.m = 1;
return Za;
}
if (!P[ra]) {
var Ja = sa.fimO - sa.iniO;
if (sa.fora) fa[ra] = 0;
else if (sa.marco) fa[ra] = 0;
else if (Ja === 0) {
var Ka = Ia(); Ka.s = "m";
B(w, "marcos")[ra] = true; if (Ga) delete Ga[ra];
aa[ra] = Ka; fa[ra] = 0;
} else if (Ja < 0) { X("DEFEITO", ra, "duracao", sa.D, Ja); fa[ra] = sa.D; }
else if (Ja !== sa.D) {
var La = Ia(); La.s = Ja;
B(w, "duracoes")[ra] = Ja; if (Ga) delete Ga[ra];
aa[ra] = La; fa[ra] = Ja;
} else fa[ra] = sa.D;
} else {
var Ma = O[ra], Na = P[ra], Oa = xa, Pa = {}, Qa = 0;
var Ra = V || {}, Sa = h(Ra, "duracoes"), Ta = h(Ra, "agente"), Ua = h(Ra, "marcos");
var Va = h(Ra, "lags"), Wa = h(Ra, "tipos");
Ma.ordem.forEach(function (Za) {
var _a = Ma.porId[Za], $a = Na[Za], ab = 0;
_a.elos.forEach(function (mb) {
var nb = Pa[mb.p];
if (!nb) return;
var ob = Wa && Wa[Za] && typeof Wa[Za] === "object" && String(Wa[Za][mb.p] || "").toUpperCase() === "II" ? "II" : "TI";
var pb = Va && Va[Za] && typeof Va[Za] === "object" && e(Va[Za], mb.p) ? Va[Za][mb.p] : null;
var qb = (typeof pb === "number" ? isFinite(pb) : /^\s*[+\-]?\d+([.,]\d+)?\s*$/.test(String(pb == null ? "" : pb))) ? Math.round(b(pb)) : null;
var rb = ob === "II" ? (qb != null ? qb : 0) : (qb != null ? qb : -Math.floor(M.parSub * nb.dur));
ab = Math.max(ab, (ob === "II" ? nb.ini : nb.fim) + rb);
});
ab = Math.max(0, ab);
var bb = $a.iniO - Oa, cb = $a.fimO - Oa, db;
if (bb < ab) {
if (Y(sa) && $a.avEstado) {
if (!V) V = w.sub = {};
var eb = B(V, "lags");
_a.elos.forEach(function (mb) {
var nb = Pa[mb.p];
if (!nb) return;
var ob = Wa && Wa[Za] && typeof Wa[Za] === "object" && String(Wa[Za][mb.p] || "").toUpperCase() === "II" ? "II" : "TI";
var pb = ob === "II" ? nb.ini : nb.fim;
if (pb <= bb) return;
B(eb, Za)[mb.p] = bb - pb;
});
var fb = B(w, "rede"); fb.v = 1;
var gb = B(fb, "folhas");
if (!e(gb, Za)) {
gb[Za] = { e: _a.elos.map(function (mb) { return Z(_a.elos, mb.p); }) };
B(V, "predecessoras")[Za] = _a.elos.map(function (mb) { return mb.p; });
var hb = {};
_a.elos.forEach(function (mb) { if (mb.tipo === "II" || mb.tipo === "IT") hb[mb.p] = "II"; });
if (i(hb)) B(V, "tipos")[Za] = hb;
}
ab = bb;
} else X("DEFEITO", Za, "inicio", ab, bb);
} else if (bb > ab) X("D-FOLHA-INI", Za, "inicio", ab, bb);
function ib() {
var mb = {};
if (Sa && e(Sa, Za) && b(Sa[Za]) > 0) mb.d = Sa[Za];
if (Ta && e(Ta, Za) && Ta[Za] != null) mb.a = Ta[Za];
if (Ua && Ua[Za] === true) mb.m = 1;
return mb;
}
if (_a.marco) db = 0;
else if ($a.fimO === $a.iniO) {
var jb = ib(); jb.s = "m";
if (!V) V = w.sub = {};
B(V, "marcos")[Za] = true; if (Ta) delete Ta[Za];
ba[Za] = jb; db = 0;
} else {
var kb = cb - ab;
if (kb < 1) { X("DEFEITO", Za, "duracao", _a.D, kb); kb = 1; }
if (kb !== _a.D) {
var lb = ib(); lb.s = kb;
if (!V) V = w.sub = {};
B(V, "duracoes")[Za] = kb; if (Ta) delete Ta[Za];
ba[Za] = lb;
}
db = kb;
}
Pa[Za] = { ini: ab, fim: ab + db, dur: db };
Qa = Math.max(Qa, ab + db);
});
fa[ra] = Qa;
}
var Xa = sa.dataRede;
if (!sa.pisoMat && Xa && (Xa.t === "nid" || Xa.t === "dta") && !_[ra]) {
var Ya = Xa.t === "nid" ? sa.tetoIniO + (sa.fimO - sa.iniO) : sa.tetoFimO;
_[ra] = { tipo: "tae", data: m(da.dia(Ya)), origem: "mat" };
ca[ra] = { s: x.assinar({ tipo: "tae", data: _[ra].data }) };
}
ea[ra] = ua + fa[ra];
});
if (R) {
Object.keys(ba).forEach(function (ra) {
var sa = ba[ra];
if (!V) V = w.sub = {};
var ta = B(V, "duracoes"), ua = B(V, "agente"), va = B(V, "marcos");
if (e(sa, "d")) ta[ra] = sa.d; else delete ta[ra];
if (e(sa, "a")) ua[ra] = sa.a; else delete ua[ra];
if (sa.m) va[ra] = true; else delete va[ra];
delete ba[ra];
});
if (S && h(S, "folhas") && V) Object.keys(S.folhas).forEach(function (ra) {
["predecessoras", "lags", "tipos"].forEach(function (sa) { if (h(V, sa)) delete V[sa][ra]; });
});
$.semSombra = true;
}
var ha = this._materializarHoje(s, t);
["gravadas", "apagadas", "avisos", "mudancas", "semVao", "restauradas"].forEach(function (ra) { y[ra] = (F ? F[ra] : []).concat(ha[ra]); });
var ia = u.efetivas || Q;
S = h(w, "rede");
if (S) {
["etapas", "folhas"].forEach(function (ra) {
var sa = h(S, ra);
if (!sa) return;
Object.keys(sa).forEach(function (ta) {
var ua = ia[ra][ta];
var va = ra === "etapas" ? e(N, ta) : e(u.folhaDe, ta);
if (!va || (ua && ua.fonte !== "rede")) { delete sa[ta]; return; }
sa[ta].s = x.assinatura(w, ra, ta);
});
if (!i(sa)) delete S[ra];
});
var ja = h(S, "datas");
if (ja) {
Object.keys(ja).forEach(function (ra) {
var sa = ia.datas[ra];
if (!sa || sa.fonte !== "rede") { delete ja[ra]; return; }
});
Object.keys(ja).forEach(function (ra) { ja[ra].s = x.assinatura(w, "datas", ia.datas[ra].dono); });
if (!i(ja)) delete S.datas;
}
if (!i(h(S, "etapas")) && !i(h(S, "folhas")) && !i(h(S, "datas"))) { delete w.rede; S = null; }
else S.v = 1;
}
["restricoes", "predecessoras", "lags"].forEach(function (ra) { C(w, ra); });
if (V) ["predecessoras", "lags", "tipos", "duracoes", "agente", "marcos"].forEach(function (ra) { C(V, ra); });
var ka = [];
if (S) ka.push("rede");
if (u.extras) ka.push("extras");
if (u.cal) ka.push("cal");
if (u.avanco) ka.push("avanco");
var la = i(aa) || i(ba) || i(ca) || i(h($, "pend"));
if (!ka.length && !la && !$.semSombra && $.semIniciar1281 !== 1) {
delete w.mat;
} else {
$.v = 1;
if (ka.length) { $.requer = this._requerDe(ka); $.recursos = ka; }
else { delete $.requer; delete $.recursos; }
if (H) $.ini = String(H).slice(0, 10); else delete $.ini;
if (u.avanco && s._avancoDaObra && s._avancoDaObra.atualizadoEm) $.avEm = String(s._avancoDaObra.atualizadoEm);
else delete $.avEm;
}
var ma = this.conferirFrota(s, I, { rn: L, projecao: true, X: u });
y.divergencias = ma.divergencias.concat(W);
var na = [];
y.divergencias.forEach(function (ra) { if (na.indexOf(ra.cod) < 0) na.push(ra.cod); });
if (u.pendente && na.indexOf("D-PENDENTE") < 0) na.push("D-PENDENTE");
if (na.length) {
if (!h(w, "mat")) w.mat = { v: 1 };
w.mat.div = { n: y.divergencias.length || 1, cods: na.sort() };
} else if (h(w, "mat")) delete w.mat.div;
var oa = na.filter(function (ra) { return v.CATALOGO_DIV.indexOf(ra) < 0; });
if (oa.length) y.avisos.push({ tipo: "nao-garantido", cods: oa,
msg: "Não consegui garantir que aparelhos com versão anterior do app vejam as mesmas datas (" + oa.join(", ") + ")." });
this._formaEnxuta(w);
var pa = this._mod("Util");
if (pa && typeof pa.semListaAninhada === "function" && !pa.semListaAninhada(w)) throw new Error("erro de programação: o cronograma ficaria com lista dentro de lista (O18) — nada foi gravado");
var qa = this._canonSemEm(w);
if (qa !== z) {
if (h(w, "mat")) w.mat.em = t.agora || new Date().toISOString();
y.mudou = true;
} else if (h(w, "mat")) {
if (A !== undefined) w.mat.em = A; else delete w.mat.em;
}
y.T = L;
return y;
},
_redeValidas: function (s, t) {
var u = this._mod("CronoRede"), v = u && g(s) ? u.normalizar(s.rede) : null;
var w = { etapas: {}, folhas: {}, datas: {} };
if (!v) return w;
["etapas", "folhas"].forEach(function (z) {
Object.keys(v[z]).forEach(function (A) { if (v[z][A].s === u.assinatura(s, z, A)) w[z][A] = true; });
});
var x = h(s, "restricoes") || {}, y = h(h(s, "mat"), "restricoes") || {};
Object.keys(v.datas).forEach(function (z) {
var A = v.datas[z].s, B = null;
if (t && e(t, z)) B = t[z];
else if (t) B = z;
else {
var C = {}, D = [];
C[z] = true;
Object.keys(x).forEach(function (E) { C[E] = true; });
Object.keys(y).forEach(function (E) { C[E] = true; });
Object.keys(C).forEach(function (E) { if (u.assinatura(s, "datas", E) === A) D.push(E); });
B = D.length === 1 ? D[0] : (D.indexOf(z) > -1 && e(x, z) ? z : null);
}
if (B != null && u.assinatura(s, "datas", B) === A) w.datas[z] = B;
});
return w;
},
_reassinar: function (s, t) {
var u = this._mod("CronoRede"), v = h(s, "rede");
if (!v || !u || !t) return;
["etapas", "folhas"].forEach(function (x) {
var y = h(v, x);
if (y) Object.keys(t[x]).forEach(function (z) { if (g(y[z])) y[z].s = u.assinatura(s, x, z); });
});
var w = h(v, "datas");
if (w) Object.keys(t.datas).forEach(function (x) { if (g(w[x])) w[x].s = u.assinatura(s, "datas", t.datas[x]); });
},
prepararEdicao: function (s, t) {
t = t || {};
if (!g(s)) return { avisos: [], validas: null };
var u = t.folhaDe || (t.orc ? this._folhasDe(t.orc) : null);
var v = this._redeValidas(s, u);
var w = (e(s, "mat") || this._temSombra({ cronograma: s })) ? this.desprojetar(s, "gravacao") : { avisos: [] };
this._reassinar(s, v);
return { avisos: w.avisos, validas: v, folhaDe: u };
},
travaGravador: function (s, t, u, v) {
if (!g(s) || t == null) return null;
var w = v && v._avancoDaObra;
if (w && typeof w === "object" && Array.isArray(w.nos)) {
var x = this._mod("CronoAvanco"), y, z, A;
if (x && x.pronto) for (y = 0; y < w.nos.length; y++) {
z = w.nos[y];
if (!z || z.id !== t) continue;
A = x.estadoDe(z);
if (A === "concluida") return "esta tarefa já está concluída (real lançado): a IA, a sequência construtiva e o “Enviar ao cronograma” não mexem no que a obra já fez — para corrigir, edite o avanço lançado";
if (A === "iniciada") return "esta tarefa já começou (real lançado): mudar a duração planejada dela não muda a data desenhada, que sai do realizado — para corrigir, edite o avanço lançado";
}
}
var B = h(s, "rede");
if (B) {
if (e(h(B, u === "folha" ? "folhas" : "etapas"), t))
return "este nó tem ligação de outro tipo (TT, IT, II entre etapas) ou com outra etapa, que a IA e a sequência construtiva ainda não editam — ajuste o “Depende de” dele na tabela";
var C = h(B, "datas");
if (C && e(C, t) && g(C[t]) && C[t].t !== "tae")
return "este nó tem restrição de data (" + String(C[t].t) + "), que a IA e a sequência construtiva ainda não editam — ajuste a restrição dele no cartão da barra";
}
var D = h(h(s, "mat"), "pend");
if (D && e(D, t)) return "este nó foi alterado num aparelho com versão anterior do app e espera a sua escolha (veja o recado de compatibilidade na aba Cronograma)";
return null;
},
escolherPendencia: function (s, t, u, v) {
if (!g(s)) return { ok: false, erro: "cronograma ausente." };
var w = h(s, "mat"), x = h(w, "pend");
if (!x || !e(x, t)) return { ok: false, erro: "esta escolha já foi feita (ou não existe mais)." };
this.prepararEdicao(s, v);
w = h(s, "mat"); x = h(w, "pend");
if (!x || !e(x, t)) return { ok: false, erro: "esta escolha já foi feita (ou não existe mais)." };
var y = x[t], z = h(w, "restricoes"), A;
function B(I, J) { if (!h(I, J)) I[J] = {}; return I[J]; }
if (y.c === "restricao-1281") {
var C = z && g(z[t]) ? z[t] : null;
if (u === "restaurar") {
if (!C || !g(C.u)) return { ok: false, erro: "não há restrição guardada para restaurar." };
B(s, "restricoes")[t] = { tipo: C.u.tipo, data: C.u.data };
A = "a restrição guardada voltou a valer.";
} else if (u === "descartar") {
if (g(y.e)) B(s, "restricoes")[t] = { tipo: y.e.tipo, data: y.e.data };
else if (h(s, "restricoes")) delete s.restricoes[t];
A = g(y.e) ? "a restrição guardada foi descartada; vale a do outro aparelho." : "a restrição guardada foi descartada; a tarefa ficou sem restrição, como o outro aparelho deixou.";
} else return { ok: false, erro: "escolha desconhecida (" + u + ")." };
if (z) delete z[t];
} else {
var D = h(w, "etapas"), E = h(w, "folhas");
var F = D && e(D, t) ? "etapa" : (E && e(E, t) ? "folha" : null);
if (!F) return { ok: false, erro: "não há duração guardada para esta tarefa." };
var G = F === "folha" ? B(s, "sub") : s, H = F === "folha" ? "agente" : "duracoesAgente";
if (u === "usar") {
if (y.v === 0) { B(G, "marcos")[t] = true; if (h(G, "duracoes")) delete G.duracoes[t]; }
else if (y.v != null && b(y.v) > 0) { B(G, "duracoes")[t] = b(y.v); if (h(G, "marcos")) delete G.marcos[t]; }
else return { ok: false, erro: "o valor do outro aparelho não está guardado." };
if (y.a) B(G, H)[t] = y.a; else if (h(G, H)) delete G[H][t];
A = "o valor do outro aparelho (" + y.v + ") passou a ser o planejado.";
} else if (u === "estimativa") {
if (h(G, "duracoes")) delete G.duracoes[t];
if (h(G, H)) delete G[H][t];
if (h(G, "marcos")) delete G.marcos[t];
A = "a tarefa voltou à estimativa.";
} else if (u === "manter") A = "ficou o planejado desta versão.";
else return { ok: false, erro: "escolha desconhecida (" + u + ")." };
delete (F === "etapa" ? D : E)[t];
}
delete x[t];
this._formaEnxuta(s);
return { ok: true, recado: A };
},
_canonSemEm: function (s) {
var t = this._mod("CronoRede");
if (!g(s)) return String(s);
var u = j(s);
if (g(s.mat)) { u.mat = j(s.mat); delete u.mat.em; }
return t ? t.canon(u) : JSON.stringify(u);
},
_temSombra: function (s) {
var t = s && s.cronograma, u;
if (!g(t)) return false;
if (e(t, "mat")) return true;
var v = h(t, "restricoes");
if (v) for (u in v) if (e(v, u) && v[u] && v[u].origem != null) return true;
return false;
},
_codificar: function (s, t, u, v, w) {
var x = s && s.cronograma, y = h(x, "mat");
var z = v.X || this._ext(s, t);
var A = {}, B = this;
if (z && z.avanco && w && w.avanco && d(w.avanco.foraDeSequencia).length) {
var C = this._folhasDe(s) || {}, D = {}, E = {};
d(w.avanco.foraDeSequencia).forEach(function (N) {
if (!N || N.id == null) return;
D[e(C, N.id) ? C[N.id] : N.id] = true;
});
u.forEach(function (N) { if (N.id != null && N.campo !== "predDesloc") E[N.id] = true; });
u.forEach(function (N, O) {
if (N.campo === "predDesloc" && N.id != null && e(D, N.id) && !e(E, N.id)) { N.cod = "D-ESPERA-AVANCO"; A[O] = true; }
});
}
function F(N) { u.forEach(function (O, P) { if (!e(A, P)) O.cod = N; }); }
if (!z) { F("sem-codigo"); return; }
if (y && y.semSombra === true) { F("D-SEM-SOMBRA"); return; }
if (z.pendente) { F("D-PENDENTE"); return; }
if (t && t.dataInicio) { var G = this._ext(s); if (G && G.pendente) { F("D-PENDENTE"); return; } }
if (v.projecao) { F("sem-codigo"); return; }
var H = j(s);
H.cronograma = JSON.parse(JSON.stringify(x));
var I = this._params(s, t).dataInicio;
var J = I ? String(I).slice(0, 10) : null;
var K = {};
try {
this._projetar(H, { simulacao: true, inicioEfetivo: J }, this._ext(H, t));
this._difC1(this.estimarLegado(H, t), this.estimar(H, t)).forEach(function (N) { K[N.id + "|" + N.campo] = true; });
var L = this._projetar(H, { simulacao: true, inicioEfetivo: J }, this._ext(H, t));
if (L && L.mudou) { F("sem-codigo"); return; }
} catch (N) { F("sem-codigo"); return; }
var M = !!(y && y.ini && I && String(I).slice(0, 10) !== y.ini);
u.forEach(function (N, O) {
if (e(A, O)) return;
if (e(K, N.id + "|" + N.campo)) N.cod = "sem-codigo";
else N.cod = M ? "D-INICIO-VELHO" : "D-VELHA";
});
},
desprojetar: function (s, t) {
var u = t === "gravacao", v = this._mod("CronoRede"), w = { avisos: [], limpeza: false };
if (!s || typeof s !== "object" || Array.isArray(s)) return w;
function x(O, P) { var Q = O && typeof O === "object" ? O[P] : null; return (Q && typeof Q === "object" && !Array.isArray(Q)) ? Q : null; }
function y(O, P) { if (!x(O, P)) O[P] = {}; return O[P]; }
function z(O) { return !O || typeof O !== "object" || Array.isArray(O) || !Object.keys(O).length; }
var A = x(s, "mat");
var B = x(s, "restricoes");
var C = A ? x(A, "restricoes") : null;
function D() {
if (!B) return;
Object.keys(B).forEach(function (O) {
var P = B[O];
if (!P || typeof P !== "object" || Array.isArray(P)) return;
if (P.origem === "mat") { if (!(C && e(C, O))) delete B[O]; return; }
if (e(P, "origem") || e(P, "por")) B[O] = { tipo: P.tipo, data: P.data };
});
}
if (!A) { D(); return w; }
var E = x(A, "etapas"), F = x(A, "folhas"), G = x(A, "pend");
var H = x(s, "sub");
var I = !z(E) || !z(F) || !z(C);
function J(O) {
if (z(O)) return true;
var P = x(s, "duracoesAgente") || {};
return Object.keys(O).every(function (Q) { return P[Q] === "subetapas"; });
}
if (I && J(s.duracoes) && z(s.marcos) && z(H && H.duracoes) && z(H && H.marcos) &&
z(B) && z(s.predecessoras) && z(s.lags)) {
w.limpeza = true;
w.avisos.push({ tipo: "limpeza-1281",
msg: "As edições do cronograma foram limpas num aparelho de versão anterior. As tarefas sem preço, os calendários e o avanço lançado ficaram." });
if (u) { delete s.mat; delete s.rede; }
return w;
}
function K(O) { w.avisos.push(O); }
function L(O) { return G && e(G, O) ? G[O] : null; }
function M(O, P) { if (!u) return; if (!G) G = y(A, "pend"); G[O] = P; }
function N(O, P) {
if (!O) return;
var Q = P === "folha" ? (H || (H = y(s, "sub"))) : s;
var R = P === "folha" ? "agente" : "duracoesAgente";
Object.keys(O).forEach(function (S) {
var T = O[S];
if (!T || typeof T !== "object" || Array.isArray(T) || !e(T, "s")) {
K({ tipo: "mat-sem-assinatura", nivel: P, id: S });
if (u) delete O[S];
return;
}
var U = x(Q, "duracoes"), V = x(Q, R), W = x(Q, "marcos");
var X = U && e(U, S) ? U[S] : undefined, Y = V && e(V, S) ? V[S] : undefined, Z = W && e(W, S) ? W[S] : undefined;
if (P === "etapa" && Y === "subetapas") {
var _ = x(s, "exec"), $ = _ ? x(_, "anterior") : null;
if ($ && $[S] && $[S].dur === T.s) return;
}
var aa = T.s === "m" ? (Z === true && Y === undefined && X === undefined) : (X === T.s && Y === undefined);
function ba() {
if (e(T, "d")) y(Q, "duracoes")[S] = T.d; else if (U) delete U[S];
if (e(T, "a")) y(Q, R)[S] = T.a; else if (x(Q, R)) delete Q[R][S];
if (T.m) y(Q, "marcos")[S] = true; else if (x(Q, "marcos")) delete Q.marcos[S];
}
var ca = L(S);
ba();
if (aa && !ca) { if (u) delete O[S]; return; }
var da = aa ? (ca && ca.v !== undefined ? ca.v : null) : (X !== undefined ? X : (Z === true ? 0 : null));
var ea = aa ? (ca ? ca.a || null : null) : (Y !== undefined ? Y : null);
K({ tipo: "editado-versao-anterior", nivel: P, id: S, gravado: da, marca: ea,
planejado: e(T, "d") ? T.d : null, planejadoMarca: e(T, "a") ? T.a : null, estimativa: !aa && X === undefined && Z === undefined });
if (!ca) { var fa = { c: "editado-versao-anterior" }; if (da != null) fa.v = da; if (ea) fa.a = ea; M(S, fa); }
});
}
N(E, "etapa");
if (F) N(F, "folha");
if (C) {
if (!B && u) B = y(s, "restricoes");
Object.keys(C).forEach(function (O) {
var P = C[O];
if (!P || typeof P !== "object" || Array.isArray(P) || typeof P.s !== "string") {
K({ tipo: "mat-sem-assinatura", nivel: "restricao", id: O });
if (u) delete C[O];
return;
}
var Q = B && e(B, O) ? B[O] : undefined, R = L(O);
var S = (P.u && typeof P.u === "object" && !Array.isArray(P.u)) ? { tipo: P.u.tipo, data: P.u.data } : null;
var T = !!Q && typeof Q === "object" && Q.origem === "mat" && !!v && v.assinar({ tipo: Q.tipo, data: Q.data }) === P.s;
if (T) {
if (S) { if (!B) B = y(s, "restricoes"); B[O] = S; } else if (B) delete B[O];
if (R) K({ tipo: "restricao-1281", id: O, u: S, entrada: R.e || null, acao: R.acao || "substituida" });
else if (u) delete C[O];
return;
}
if (Q && typeof Q === "object" && !Array.isArray(Q)) {
var U = { tipo: Q.tipo, data: Q.data };
B[O] = U;
if (S && !(S.tipo === U.tipo && S.data === U.data)) {
K({ tipo: "restricao-1281", id: O, u: S, entrada: U, acao: "substituida" });
if (!R) M(O, { c: "restricao-1281", acao: "substituida", e: U });
} else if (u && !R) delete C[O];
return;
}
if (S) {
K({ tipo: "restricao-1281", id: O, u: S, entrada: null, acao: "solta" });
if (!R) M(O, { c: "restricao-1281", acao: "solta" });
} else if (u && !R) delete C[O];
});
}
D();
if (u && G) Object.keys(G).forEach(function (O) {
if (!((E && e(E, O)) || (F && e(F, O)) || (C && e(C, O)))) delete G[O];
});
return w;
},
_feriadoFn: function (s) {
if (!s || !s.descontarFeriados) return function () { return false; };
var t = (typeof Feriados !== "undefined") ? Feriados : (typeof a !== "undefined" ? a.Feriados : null);
if (!t || !t.entre || !t.mapa) return function () { return false; };
var u = {}, v = s.feriadosExtras, w = s.feriadosFacultativos !== false;
return function (x) {
var y = new Date(x), z = y.getFullYear();
if (!e(u, z)) u[z] = t.mapa(t.entre(z, z, v, w).lista);
return !!u[z][m(x)];
};
},
_nosDoCal: function (s, t) {
var u = {};
d(s && s.etapas).forEach(function (w) {
if (!w || w.id == null) return;
u[w.id] = true;
u[w.id + "~g"] = true;
});
Object.keys(t || {}).forEach(function (w) { u[w] = true; });
var v = s && s.cronograma;
d(v && v.extras).forEach(function (w) { if (g(w) && typeof w.id === "string") u[w.id] = true; });
return u;
},
_mod: function (s) {
var t = { CronoRede: "./cronorede.js", CronoCal: "./cronocal.js", CronoExtras: "./cronoextras.js", CronoAvanco: "./cronoavanco.js",
CronoBase: "./cronobase.js", CronoPlan: "./cronoplan.js", Util: "./util.js" }[s];
var u = (typeof a !== "undefined" && a) ? a : null;
var v = u ? u[s] : null;
if (!v && typeof require !== "undefined" && t) { try { v = require(t); } catch (w) { v = null; } }
return v || null;
},
TETO_PLANO: 60 * 1024,
medirTeto: function (s, t) {
t = t || {};
var u = this, v = this._mod("CronoBase"), w = this._mod("CronoPlan"), x = this.TETO_PLANO;
function y(U) { return JSON.parse(JSON.stringify(U)); }
var z = (s && s.cronograma && typeof s.cronograma === "object") ? s.cronograma : {};
var A = t.alvo || (e(s || {}, "_planoDaObra") ? "plano" : "orcamento");
var B = { alvo: A, regua: A === "plano" ? "plano" : "1281", bytes: null, teto: x, excede: false, portas: [], porFuncao: this._porFuncao(z) };
if (!v || !w || typeof v.bytesPlano !== "function") { B.erro = "motor do planejamento não carregado"; return B; }
if (A === "plano") {
var C = t.plano || {};
var D = v.normalizarIaResumo(C.iaResumo) || {};
var E = String(C.obraId || s._planoDaObra || "obr_sonda000000000000");
function medirPlano(U, V) {
var W = {}, X;
for (X in C) if (e(C, X) && X !== "_conflitoDe") W[X] = C[X];
if (!e(W, "id")) { W.id = "plano_" + E; W.tipo = "plano"; W.obraId = E; }
if (!e(W, "orcamentoId")) W.orcamentoId = String((s && s.id) || "");
if (!e(W, "atualizadoEm")) { W.iniciadoEm = W.criadoEm = W.atualizadoEm = "2026-01-01T00:00:00.000Z"; }
if (!e(W, "por")) W.por = "Responsavel pela obra - planejamento - medicao - supervisao.";
W.cronograma = y(U);
var Y = v.normalizarIaResumo(V);
if (Y) W.iaResumo = Y; else delete W.iaResumo;
F = w.cortarMotivos(W.cronograma, v.opcoesCorte(Y, t.cronOrc));
W.atualizadoEm = "2026-01-01T00:00:00.000Z";
return v.bytesPlano(W);
}
var F = null;
function nProv(U) {
var V = 0;
[U && U.iaProv, U && U.sub && U.sub.iaProv].forEach(function (W) { if (W && typeof W === "object" && !Array.isArray(W)) V += Object.keys(W).length; });
return V;
}
B.bytes = medirPlano(z, D);
B.excede = B.bytes > x;
if (!B.excede) return B;
var G = y(D); G.texto = 1;
var H = medirPlano(z, G), I = F || {};
if (!D.texto && H <= x) {
B.portas.push({ id: "marca-ia", bytes: H, libera: B.bytes - H, aplica: ["marca-ia"], marcados: I.marcados || 0, soNoPlano: I.soNoPlano || 0 });
return B;
}
var J = y(G); J.origem = 1;
var K = medirPlano(z, J);
if (!D.origem && K <= x && K < H) {
B.portas.push({ id: "sem-origem-ia", bytes: K, libera: B.bytes - K, aplica: (D.texto ? [] : ["marca-ia"]).concat(["sem-origem-ia"]),
marcados: I.marcados || 0, soNoPlano: I.soNoPlano || 0, ligacoes: nProv(z) });
return B;
}
var L = !!(z.mat && z.mat.semSombra === true);
if (!L && typeof t.comSemSombra === "function") {
var M = null;
try { M = t.comSemSombra(y(z)); } catch (U) { M = null; }
if (M) {
var N = medirPlano(M, J);
if (N <= x) B.portas.push({ id: "sem-sombra", bytes: N, libera: B.bytes - N,
aplica: (D.texto ? [] : ["marca-ia"]).concat(D.origem ? [] : ["sem-origem-ia"]).concat(["sem-sombra"]),
marcados: I.marcados || 0, soNoPlano: I.soNoPlano || 0, ligacoes: nProv(z) });
}
}
return B;
}
var O = !!(z.mat && z.mat.semIniciar1281 === 1);
var P = t.obra || null;
var Q = O ? v.medirIniciar(s, P, { regua: "nova", iaResumo: { texto: 1 } }) : v.medirIniciar(s, P, { regua: "1281" });
B.regua = O ? "nova" : "1281";
if (Q.erro) { B.erro = Q.erro; return B; }
B.bytes = Q.bytes;
B.excede = Q.bytes > x;
if (!B.excede) return B;
var R = null;
try { R = typeof t.semDadosNovos === "function" ? t.semDadosNovos(s) : u._orcSemDadosNovos(s); } catch (U) { R = null; }
var S = R ? v.medirIniciar(R, P, { regua: "1281" }) : null;
B.base81 = S && !S.erro ? S.bytes : null;
if (B.base81 != null && B.base81 > x) { B.preExistente = true; B.excede = false; B.excedeRegua = true; return B; }
if (!O) {
var T = v.medirIniciar(s, P, { regua: "nova", iaResumo: { texto: 1 } });
if (!T.erro && T.cabe) B.portas.push({ id: "sem-iniciar1281", bytes: T.bytes, libera: B.bytes - T.bytes, aplica: ["sem-iniciar1281"] });
}
return B;
},
_orcSemDadosNovos: function (s) {
var t = {}, u;
for (u in s) if (e(s, u)) t[u] = s[u];
var v = JSON.parse(JSON.stringify(s.cronograma || {}));
this.desprojetar(v, "gravacao");
var w = v.rede, x = v.sub && typeof v.sub === "object" ? v.sub : null;
if (w && typeof w === "object") {
Object.keys(w.etapas || {}).forEach(function (y) { if (v.predecessoras) delete v.predecessoras[y]; if (v.lags) delete v.lags[y]; });
Object.keys(w.folhas || {}).forEach(function (y) { if (x) { if (x.predecessoras) delete x.predecessoras[y]; if (x.lags) delete x.lags[y]; if (x.tipos) delete x.tipos[y]; } });
}
this.CHAVES_NOVAS_CRON.forEach(function (y) { delete v[y]; });
t.cronograma = v;
return t;
},
_porFuncao: function (s) {
var t = this._mod("CronoPlan");
function u(A) { return (A === undefined || !t) ? 0 : t.bytes(A); }
var v = (s && s.sub && typeof s.sub === "object") ? s.sub : {};
var w = {};
var x = s && s.restricoes;
if (x && typeof x === "object" && !Array.isArray(x)) Object.keys(x).forEach(function (A) { if (x[A] && x[A].origem === "mat") w[A] = x[A]; });
var y = {
rede: u(s.rede), cal: u(s.cal), extras: u(s.extras),
sombra: u(s.mat) + (Object.keys(w).length ? u(w) : 0),
textosIA: u(s.iaMotivos) + u(v.iaMotivos),
origemIA: u(s.iaProv) + u(v.iaProv)
};
var z = s ? u(s) : 0;
y.mapas1281 = Math.max(0, z - y.rede - y.cal - y.extras - y.sombra - y.textosIA - y.origemIA);
return y;
},
_absNaEscala: function (s, t, u) {
void u;
if (!t || !s || !s.length) return false;
for (var v = 0; v < s.length; v++) if (!e(t, s[v].id)) return false;
s.forEach(function (w) {
var x = t[w.id];
w.ini = x.iniO; w.fim = x.fimO; w.escala = "exata"; w.comprimida = false;
w.folgaEsc = x.folgaInt != null ? x.folgaInt : 0;
});
return true;
}
};
a.Cronograma = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
