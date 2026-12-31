/*RA:980e38ee06a7cf5acd52adfeebf08e0f:92305e8b00bbbacf093b805ce71cb0c7*/
(function (a) {
"use strict";
function b(o, p) {
if (a[o]) return a[o];
if (typeof require === "function") { try { return require(p); } catch (q) {} }
return null;
}
function c() { return b("HidNormas", "./hidnormas.js"); }
function d() { return b("HidTrat", "./hidtrat.js"); }
function e(o, p) { var q = Number(o); return o !== null && o !== undefined && o !== "" && isFinite(q) ? q : p; }
function f(o) { return o == null ? "" : String(o); }
function g(o) { return Array.isArray(o) ? o : []; }
var h = "tr.nbr12209_uasb";
var i = 3;
function j(o, p, q, r, s, t) {
var u = e(o[p], null);
if (u != null) { s.premissa(p, u, "entrada"); return u; }
var v = r.linhas("programa.consumo_residencial_concessionaria", null, "vazão máxima (" + p + ")");
if (v) for (var w = 0; w < v.length; w++) if (q.test(t.semAcento(v[w].parametro))) {
u = e(v[w].valor, null);
s.param(p + " — " + v[w].parametro, u, "-", "programa.consumo_residencial_concessionaria", "manual de concessionária (" + f(c().fonte("programa.consumo_residencial_concessionaria").doc) + ") — conferir com a concessionária do local");
return u;
}
r.pendencia("ete." + p, p + " sem fonte na base", "vazões da ETE");
return null;
}
function k(o, p, q, r) {
var s = { status: "pendente", passos: [] }, t = e(o.populacao, null);
if (t == null) { q.pend("entrada.populacao", "população atendida não informada", "vazões da ETE", "informar entrada.populacao (habitantes)"); return s; }
s.P = t;
q.premissa("população atendida", t + " hab", "entrada");
var u = e(o.contribuicao_L_hab_dia, null);
if (u != null) q.premissa("contribuição de esgoto por habitante", u + " L/hab.dia", "entrada");
else {
var v = d().calcular({ ocupacao: o.ocupacao, uso: o.uso || "residencial", padrao: o.padrao, populacao: t, ctx: c().contexto() }).contribuicao;
if (v.status !== "ok") { q.pend("entrada.contribuicao_L_hab_dia", "contribuição de esgoto por habitante não informada nem achada pela ocupação", "vazões da ETE", "informar entrada.contribuicao_L_hab_dia (da concessionária ou medição)"); return s; }
u = v.q;
if (!o.ocupacao && !o.padrao) q.premissa("padrão da ocupação", v.ocupacao + " (não informado — maior contribuição, lado seguro)", "padrao_motor");
p.consulta("tr.contribuicao_17076", { ocupacao: v.ocupacao }, "q_l_unidade_dia", "vazões da ETE");
q.param("contribuição por habitante (" + v.ocupacao + ")", u, "L/hab.dia", "tr.contribuicao_17076", v.edicao);
q.aviso("aviso", "contribuição por habitante da Tabela 1 da 17076 (" + r.fmt(u) + " L/hab.dia — tabela de PEQUENO porte) usada na ETE", [], { texto: "informar entrada.contribuicao_L_hab_dia (consumo per capita × coeficiente de retorno da concessionária)" });
}
s.q = u;
var w = j(o, "k1", /\bk1\b/, p, q, r), x = j(o, "k2", /\bk2\b/, p, q, r), y = e(o.k3, null);
var z = e(o.infiltracao_Ls, null);
if (z == null) { q.pend("entrada.ete.infiltracao_Ls", "vazão de infiltração na rede não informada (sem taxa na base)", "vazões da ETE", "informar entrada.infiltracao_Ls (taxa de infiltração × extensão da rede; 0 só com a decisão do RT)"); z = 0; s.semInfiltracao = true; }
else q.premissa("vazão de infiltração", z + " L/s", "entrada");
var A = t * u / r.S_POR_DIA;
s.Qmed_Ls = A + z;
s.passos.push("Qméd = P·q/86400 + Qinf = " + t + " × " + r.fmt(u) + " / 86400 + " + r.fmt(z, i) + " = " + r.fmt(s.Qmed_Ls, i) + " L/s" + (s.semInfiltracao ? " (SEM infiltração — pendente)" : ""));
if (w != null && x != null) {
s.Qmax_Ls = w * x * A + z;
s.passos.push("Qmáx = K1·K2·P·q/86400 + Qinf = " + r.fmt(w) + " × " + r.fmt(x) + " × " + r.fmt(A, i) + " + " + r.fmt(z, i) + " = " + r.fmt(s.Qmax_Ls, i) + " L/s");
}
if (y != null) { q.premissa("k3", y, "entrada"); s.Qmin_Ls = y * A + z; s.passos.push("Qmín = K3·P·q/86400 + Qinf = " + r.fmt(s.Qmin_Ls, i) + " L/s"); }
else q.pend("ete.k3", "coeficiente da vazão mínima (K3) sem fonte na base", "vazão mínima da ETE", "informar entrada.k3 (concessionária do local)");
var B = e(o.dbo_g_hab_dia, null);
if (B != null) { q.premissa("DBO per capita", B + " g/hab.dia", "entrada"); s.cargaDBO_kg_dia = t * B / 1000; s.passos.push("carga orgânica = P × DBO = " + t + " × " + r.fmt(B) + " g = " + r.fmt(s.cargaDBO_kg_dia) + " kg DBO/dia"); }
else q.pend("entrada.ete.dbo_g_hab_dia", "DBO per capita não informada (sem tabela na base): carga orgânica não calculada", "carga orgânica", "informar entrada.dbo_g_hab_dia (literatura/concessionária)");
s.status = s.Qmax_Ls != null ? "ok" : "pendente";
return s;
}
function l(o, p, q, r, s) {
var t = { status: "pendente", passos: [] };
if (p.Qmed_Ls == null) return t;
var u = q.linhas(h, null, "UASB");
if (!u) return t;
var v = e(o.temperatura_C, null);
if (v == null) { r.pend("entrada.ete.temperatura_C", "temperatura média do esgoto no mês mais frio não informada — sem ela não há TDH do UASB", "UASB", "informar entrada.temperatura_C (°C)"); return t; }
var w = null;
u.forEach(function (U) {
if (!/^tdh para vazao media/.test(s.semAcento(U.parametro))) return;
var V = s.faixa(U.condicao); if (!V) return;
var W = V.incMin ? v >= V.min : v > V.min;
if (W && (!w || V.min > w.f.min)) w = { f: V, l: U };
});
if (!w) { q.pendencia(h + "[" + v + " °C]", "TDH do UASB não tabelado para " + v + " °C (a tabela começa em " + "18 a 21 °C" + ")", "UASB"); return t; }
var x = s.celula(w.l.valor), y = null, z = null, A = null, B = null;
u.forEach(function (U) {
var V = s.semAcento(U.parametro), W = s.semAcento(U.condicao);
if (!/^velocidade ascendente no compartimento/.test(V)) return;
if (/media/.test(W)) { y = s.celula(U.valor); A = U; }
if (/maxima/.test(W)) { z = s.celula(U.valor); B = U; }
});
var C = s.edicaoDe(q, h, null, null) || "NBR 12209:2011 (via fonte secundária)";
r.param("TDH do UASB (" + w.l.condicao + ")", x, "h", h, C);
if (y != null) r.param("velocidade ascendente máxima — vazão média", y, "m/h", h, C);
if (z != null) r.param("velocidade ascendente máxima — vazão máxima", z, "m/h", h, C);
var D = Math.max(1, Math.round(e(o.uasb && o.uasb.modulos, 1)));
var E = p.Qmed_Ls / 1000 * s.S_POR_H, F = p.Qmax_Ls != null ? p.Qmax_Ls / 1000 * s.S_POR_H : null;
var G = E * x, H = Math.max(y ? E / y : 0, z && F != null ? F / z : 0);
if (!(H > 0)) { q.pendencia(h + "[velocidade]", "velocidade ascendente não tabelada", "UASB"); return t; }
var I = e(o.uasb && o.uasb.altura_m, null);
if (I != null) {
r.premissa("altura útil do UASB", I + " m (entrada)", "entrada");
var J = H; H = G / I;
if (H < J - 1e-9) r.aviso("aviso", "altura do UASB de " + s.fmt(I) + " m deixa a área (" + s.fmt(H, i) + " m²) abaixo da exigida pela velocidade ascendente (" + s.fmt(J, i) + " m²)", ["uasb"],
{ texto: "reduzir a altura para ≤ " + s.fmt(G / J) + " m (ou retirar entrada.uasb.altura_m)" });
}
var K = G / H, L = G / D, M = H / D;
var N = s.teto2(Math.sqrt(M)), O = s.teto2(Math.max(N, M / N)), P = K;
t.n = D; t.TDH_h = x; t.V_m3 = G; t.A_m2 = H; t.H_m = P; t.largura_m = N; t.comprimento_m = O;
t.passos.push("V = Qméd × TDH = " + s.fmt(E, i) + " m³/h × " + s.fmt(x) + " h = " + s.fmt(G, i) + " m³");
t.passos.push("A ≥ máx(Qméd/" + s.fmt(y) + "; Qmáx/" + s.fmt(z) + ") = máx(" + s.fmt(E / y, i) + "; " + (F != null ? s.fmt(F / z, i) : "—") + ") = " + s.fmt(H, i) + " m²");
t.passos.push("H = V/A = " + s.fmt(K, i) + " m; " + D + " módulo(s) de " + s.fmt(O) + " × " + s.fmt(N) + " m em planta (quadrada: padrão do motor)");
r.premissa("planta do UASB", "quadrada, " + D + " módulo(s) (geometria, não norma) — o RT ajusta em entrada.uasb", "padrao_motor");
var Q = O * N * D, R = E / Q;
r.verif("uasb", "TDH na vazão média ≥ mínimo", s.r2(O * N * D * P / E), x, "h", O * N * D * P / E >= x - 1e-6, t.passos.slice(), h, C, "min");
if (y != null) r.verif("uasb", "velocidade ascendente (vazão média)", s.r3(R), y, "m/h", R <= y + 1e-9, ["v = " + s.fmt(E, i) + " / " + s.fmt(Q, i) + " = " + s.fmt(R, i) + " m/h"], h, C);
if (z != null && F != null) { var S = F / Q; r.verif("uasb", "velocidade ascendente (vazão máxima)", s.r3(S), z, "m/h", S <= z + 1e-9, ["v = " + s.fmt(F, i) + " / " + s.fmt(Q, i) + " = " + s.fmt(S, i) + " m/h"], h, C); }
var T = q.consulta("tr.nbr12209_uasb_profundidade_e_picos", null, "valor", "profundidade do UASB");
r.verif("uasb", "profundidade útil do UASB na faixa da norma", s.r2(P), null, "m", null, ["H = " + s.fmt(P) + " m; pendente: " + (T.ok ? "" : T.motivo)], null, "");
if (p.cargaDBO_kg_dia != null) t.passos.push("carga orgânica volumétrica = " + s.fmt(p.cargaDBO_kg_dia) + " kg DBO/dia ÷ " + s.fmt(G, i) + " m³ = " + s.fmt(p.cargaDBO_kg_dia / G, i) + " kg DBO/m³.dia (só informativo: o limite citado é de literatura)");
t.status = "ok";
return t;
}
function m(o) {
var p = o || {}, q = c(), r = d().util, s = r.novoRes("ete", p.ctx || q.contexto()), t = s.ctx;
var u = k(p, t, s, r);
var v = [];
s.pend("tr.nbr12209_preliminar", "grade e desarenador: nenhuma tabela da 12209 transcrita (espaçamento, velocidade, taxa de escoamento superficial)", "tratamento preliminar",
"transcrever da NBR 12209:2011 (convênio Confea) as tabelas da grade e do desarenador");
v.push({ id: "preliminar", nome: "Tratamento preliminar (grade + desarenador + medidor)", tipo: "preliminar", sistema: "esgoto", status: "pendente", dims: null });
var w = l(p, u, t, s, r);
if (w.status === "ok") {
for (var x = 0; x < w.n; x++) v.push({ alvos: ["uasb"], id: "uasb" + (w.n > 1 ? "-" + (x + 1) : ""), nome: "Reator UASB" + (w.n > 1 ? " " + (x + 1) : ""), tipo: "uasb", sistema: "esgoto", forma: "retangular", status: "ok",
param: { Vazao_m3_dia: u.Qmed_Ls / 1000 * r.S_POR_DIA / w.n, TDH_dia: w.TDH_h / r.H_POR_DIA, Volume_extra_m3: 0, Profundidade_util: w.H_m, Relacao_CL: 1, Largura_min: 0 },
dims: { comprimento_m: w.comprimento_m, largura_m: w.largura_m, profundidade_m: r.r3(w.H_m), volume_m3: r.r3(w.V_m3 / w.n) } });
} else v.push({ id: "uasb", nome: "Reator UASB", tipo: "uasb", sistema: "esgoto", status: "pendente", dims: null });
var y = f(p.posTratamento || "lodos_ativados");
t.consulta("tr.nbr12209_lodos_ativados_e_decantador_secundario", null, "valor", "pós-tratamento (" + y + ")");
s.aviso("aviso", "pós-tratamento (" + y + ") pendente: sem taxa de aplicação, idade do lodo e A/M transcritas da 12209", [], { texto: "transcrever da NBR 12209:2011 a tabela do pós-tratamento escolhido, ou o RT adota o filtro anaeróbio do HidTrat como pós-tratamento" });
v.push({ id: "pos", nome: "Pós-tratamento (" + y.replace(/_/g, " ") + ")", tipo: "pos_tratamento", sistema: "esgoto", status: "pendente", dims: null });
s.pend("tr.nbr12209_desinfeccao", "desinfecção: tempo de contato e dosagem sem fonte na base", "desinfecção", "transcrever a exigência da 12209 / do órgão ambiental para a desinfecção");
v.push({ id: "desinfeccao", nome: "Desinfecção", tipo: "desinfeccao", sistema: "esgoto", status: "pendente", dims: null });
return s.fechar({ vazoes: u, uasb: w, unidades: v });
}
var n = { VERSAO: 1, calcular: m };
a.HidETE = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
