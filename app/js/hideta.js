/*RA:a88a03f8df800c6ef6ade23a4589527b:86e826daa9a61591ba15aa060401be3c*/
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
var g = "tr.nbr12216_eta";
var h = 3;
function i(o, p, q, r, s) {
var t = o.linhas(g, { unidade: p }, s);
if (!t) return null;
for (var u = 0; u < t.length; u++) if (q.test(r.semAcento(t[u].parametro))) return t[u];
o.pendencia(g + "[" + p + ": " + q.source + "]", "linha não encontrada na tabela da 12216", s);
return null;
}
function j(o, p, q, r, s, t) {
var u = { status: "pendente", passos: [] }, v = i(q, "floculador", /^tempo de detencao total/, s, "floculação");
if (!v) return u;
var w = s.faixa(v.valor), x = e(o.floculador && o.floculador.tempo_min, null);
r.param("tempo de detenção do floculador", f(v.valor), "min", g, t);
if (x == null) { x = w.max; r.premissa("tempo de floculação", s.fmt(x) + " min (limite superior da faixa " + f(v.valor) + " — floculador maior)", "padrao_motor", r.fonteDe(g)); }
else { r.premissa("tempo de floculação", x + " min", "entrada"); r.verif("floculador", "tempo de detenção na faixa", x, w.max, "min", s.naFaixa(w, x), ["T = " + s.fmt(x) + " min; faixa " + f(v.valor)], g, t); }
var y = p / s.S_POR_DIA * (x * s.MIN_POR_H);
u.T_min = x; u.V_m3 = y;
u.passos.push("V = Q × T = " + s.fmt(p / s.S_POR_DIA, h) + " m³/s × " + s.fmt(x) + " min = " + s.fmt(y, h) + " m³");
var z = q.consulta("tr.nbr12216_floculacao_gradiente_e_mistura_rapida", null, "valor", "gradiente de velocidade da floculação");
r.verif("floculador", "gradiente de velocidade", null, null, "s⁻¹", null, ["pendente: " + (z.ok ? "" : z.motivo)], null, "");
var A = e(o.floculador && o.floculador.profundidade_m, null);
if (A == null) { r.pend("entrada.eta.floculador.profundidade_m", "profundidade útil do floculador sem fonte na base: volume calculado, dimensões não", "floculação", "informar entrada.floculador.profundidade_m (decisão do projeto)"); return u; }
r.premissa("profundidade do floculador", A + " m", "entrada");
var B = e(o.floculador && o.floculador.relacao_CL, 2), C = y / A, D = s.teto2(Math.sqrt(C / B)), E = s.teto2(Math.max(B * D, C / D));
if (!(o.floculador && o.floculador.relacao_CL)) r.premissa("planta do floculador", "comprimento = 2 × largura (geometria, não norma)", "padrao_motor");
u.h_m = A; u.relacao = B; u.largura_m = D; u.comprimento_m = E; u.volumeReal_m3 = s.r3(E * D * A); u.camaras = Math.max(1, Math.round(e(o.floculador && o.floculador.camaras, 1)));
u.passos.push("A = V/h = " + s.fmt(C, h) + " m² → " + s.fmt(E) + " × " + s.fmt(D) + " m");
r.verif("floculador", "volume útil ≥ Q × T", u.volumeReal_m3, s.r3(y), "m³", u.volumeReal_m3 >= y - 1e-6, u.passos.slice(), g, t, "min");
u.status = "ok";
return u;
}
function k(o, p, q, r, s, t) {
var u = { status: "pendente", passos: [] }, v = q.linhas(g, { unidade: "decantador" }, "decantação");
if (!v) return u;
var w = !!(o.opcoes && o.opcoes.bomControleOperacional), x = null, y = null;
v.forEach(function (S) {
if (x != null || !/^taxa de aplicacao superficial|^estacao (de|acima)/.test(s.semAcento(S.parametro)) || !/m3\/m2/.test(s.semAcento(S.valor))) return;
var T = s.faixa(s.semAcento(S.parametro));
if (!T || p > T.max) return;
x = s.celula(S.valor); y = S;
var U = /caso contrario\s*(\d+(?:[.,]\d+)?)/.exec(s.semAcento(S.parametro));
if (U && !w) { x = s.numeroBR(U[1]); r.premissa("taxa do decantador", s.fmt(x) + " m³/m².dia (sem 'bom controle operacional' declarado — a menor da linha)", "padrao_motor", r.fonteDe(g)); }
});
if (x == null) { q.pendencia(g + "[decantador " + s.fmt(p, 0) + " m3/dia]", "nenhuma faixa de taxa de aplicação cobre " + s.fmt(p, 0) + " m³/dia", "decantação"); return u; }
r.param("taxa de aplicação superficial (" + y.parametro + ")", x, "m³/m².dia", g, t);
var z = i(q, "decantador", /em operacao continua/, s, "decantação"), A = 1;
if (z) {
var B = s.faixa(s.semAcento(z.parametro).replace(/\(.*\)/, ""));
if (B && s.naFaixa(B, p)) { A = s.celula(z.valor); r.param("número mínimo de decantadores (Q > " + s.fmt(B.min, 0) + " m³/dia)", A, "un", g, t); }
}
var C = e(o.decantador && o.decantador.unidades, null);
if (C != null) { r.verif("decantador", "número de decantadores", C, A, "un", C >= A, ["informado " + C + "; mínimo " + A], g, t, "min"); A = C; }
var D = p / x, E = D / A, F = p / A;
u.n = A; u.taxa = x; u.A_m2 = D;
u.passos.push("A = Q / taxa = " + s.fmt(p) + " / " + s.fmt(x) + " = " + s.fmt(D, h) + " m² (" + A + " unidade(s) de " + s.fmt(E, h) + " m²)");
var G = i(q, "decantador", /^vazao por metro linear de borda/, s, "decantação");
if (G) { var H = s.celula(G.valor); u.calha_m = s.r2(F / s.S_POR_DIA * 1000 / H); u.passos.push("borda de calha ≥ Q/" + s.fmt(H) + " L/(s.m) = " + s.fmt(u.calha_m) + " m por decantador"); }
var I = e(o.decantador && o.decantador.profundidade_m, null);
if (I == null) { r.pend("entrada.eta.decantador.profundidade_m", "profundidade útil do decantador sem fonte na base: área calculada, dimensões não", "decantação", "informar entrada.decantador.profundidade_m (decisão do projeto)"); return u; }
r.premissa("profundidade do decantador", I + " m", "entrada");
var J = i(q, "decantador", /^velocidade longitudinal maxima/, s, "decantação"), K = J ? s.celula(J.valor) / s.CM_POR_M : null;
var L = J ? s.faixa(s.semAcento(J.parametro)) : null;
if (J && L && p > L.max) {
K = null;
r.pend(g + "[velocidade longitudinal acima de " + s.fmt(L.max, 0) + " m3/dia]", "velocidade longitudinal máxima transcrita só para " + J.parametro, "decantação", "transcrever da 12216 o limite para a vazão desta estação");
}
var M = K ? F / s.S_POR_DIA / (K * I) : 0;
var N = e(o.decantador && o.decantador.relacao_CL, 2), O = s.teto2(Math.max(M, Math.sqrt(E / N))), P = s.teto2(Math.max(N * O, E / O));
if (!(o.decantador && o.decantador.relacao_CL)) r.premissa("planta do decantador", "comprimento ≥ 2 × largura (geometria, não norma); a largura cresce se a velocidade longitudinal pedir", "padrao_motor");
u.h_m = I; u.larguraMin_m = M; u.relacao = N; u.largura_m = O; u.comprimento_m = P; u.volumeReal_m3 = s.r3(P * O * I);
u.passos.push("B ≥ Q/(v·h) = " + s.fmt(M, h) + " m; B = " + s.fmt(O) + " m; L = " + s.fmt(P) + " m");
var Q = F / (P * O);
r.verif("decantador", "taxa de aplicação superficial", s.r2(Q), x, "m³/m².dia", Q <= x + 1e-9, u.passos.slice(), g, t);
if (K) { var R = F / s.S_POR_DIA / (O * I); r.verif("decantador", "velocidade longitudinal", s.r3(R * s.CM_POR_M), s.celula(J.valor), "cm/s", R <= K + 1e-12, ["v = Q/(B·h) = " + s.fmt(R * s.CM_POR_M, h) + " cm/s"], g, t); }
u.status = "ok";
return u;
}
function l(o, p, q, r, s, t) {
var u = { status: "pendente", passos: [] }, v = f(o.filtro && o.filtro.camada) || "dupla";
if (v !== "dupla") { q.consulta("tr.nbr12216_floculacao_gradiente_e_mistura_rapida", null, "valor", "taxa de filtração de leito " + v); r.pend("tr.nbr12216_filtro_" + v, "taxa de filtração de leito " + v + " não transcrita", "filtração", "transcrever da 12216 ou usar camada dupla"); return u; }
if (!(o.filtro && o.filtro.camada)) r.premissa("filtro", "rápido de camada dupla (areia + antracito) — o único com taxa transcrita", "padrao_motor");
var w = i(q, "filtro", /^taxa maxima de filtracao em filtro rapido de camada dupla/, s, "filtração");
if (!w) return u;
var x = s.celula(w.valor), y = Math.max(1, Math.round(e(o.filtro && o.filtro.unidades, 2)));
if (!(o.filtro && o.filtro.unidades)) r.premissa("número de filtros", y + " (geometria: lavar um sem parar a estação) — o RT ajusta", "padrao_motor");
r.param("taxa máxima de filtração (camada dupla)", x, "m³/m².dia", g, t);
var z = p / x, A = z / y;
var B = i(q, "filtro", /^areia: espessura/, s, "filtração"), C = i(q, "filtro", /^antracito: espessura/, s, "filtração");
var D = B ? s.celula(B.valor) / s.CM_POR_M : null, E = C ? s.celula(C.valor) / s.CM_POR_M : null;
if (D != null) r.param("espessura mínima da areia", D, "m", g, t);
if (E != null) r.param("espessura mínima do antracito", E, "m", g, t);
var F = (D || 0) + (E || 0);
var G = s.teto2(Math.sqrt(A)), H = s.teto2(Math.max(G, A / G));
u.n = y; u.taxa = x; u.A_m2 = z; u.hLeito_m = F; u.largura_m = G; u.comprimento_m = H;
u.passos.push("A = Q / taxa = " + s.fmt(p) + " / " + s.fmt(x) + " = " + s.fmt(z, h) + " m² → " + y + " filtros de " + s.fmt(H) + " × " + s.fmt(G) + " m (planta quadrada)");
u.passos.push("leito = areia " + s.fmt(D) + " m + antracito " + s.fmt(E) + " m = " + s.fmt(F) + " m (espessuras mínimas sem filtro-piloto)");
var I = p / y / (H * G);
r.verif("filtro", "taxa de filtração", s.r2(I), x, "m³/m².dia", I <= x + 1e-9, u.passos.slice(), g, t);
var J = i(q, "filtro", /^velocidade ascensional minima de lavagem/, s, "lavagem");
if (J) { u.lavagem_Ls = s.r2(s.celula(J.valor) / s.CM_POR_M * H * G / s.MIN_POR_H * 1000); u.passos.push("lavagem: " + f(J.valor) + " × " + s.fmt(H * G, h) + " m² = " + s.fmt(u.lavagem_Ls) + " L/s por filtro"); r.param("velocidade ascensional mínima de lavagem", f(J.valor), "-", g, t); }
u.status = "ok";
return u;
}
function m(o) {
var p = o || {}, q = c(), r = d().util, s = r.novoRes("eta", p.ctx || q.contexto()), t = s.ctx, u = [];
var v = e(p.vazao_m3_dia, null);
if (v == null && e(p.vazao_Ls, null) != null) v = e(p.vazao_Ls, 0) / 1000 * r.S_POR_DIA;
if (v == null) { s.pend("entrada.eta.vazao", "vazão da ETA não informada", "ETA", "informar entrada.vazao_Ls ou entrada.vazao_m3_dia"); return s.fechar({ vazao_m3_dia: null, unidades: u }); }
s.premissa("vazão de projeto", r.fmt(v) + " m³/dia (" + r.fmt(v / r.S_POR_DIA * 1000, h) + " L/s)", "entrada");
var w = r.edicaoDe(t, g, null, null);
t.consulta("tr.nbr12216_floculacao_gradiente_e_mistura_rapida", null, "valor", "mistura rápida");
s.aviso("aviso", "mistura rápida pendente: gradiente e tempo de mistura sem fonte na base", [], { texto: "transcrever da NBR 12216:1992 (convênio Confea) o item da mistura rápida" });
u.push({ id: "mistura", nome: "Mistura rápida (coagulação)", tipo: "mistura_rapida", sistema: "agua_fria", status: "pendente", dims: null });
var x = j(p, v, t, s, r, w);
u.push(x.status === "ok"
? { alvos: ["floculador"], id: "floculador", nome: "Floculador", tipo: "floculador", sistema: "agua_fria", forma: "retangular", status: "ok",
param: { Vazao_m3_dia: v, TDH_dia: x.T_min / r.MIN_POR_H / r.H_POR_DIA, Volume_extra_m3: 0, Profundidade_util: x.h_m, Relacao_CL: x.relacao, Largura_min: 0, Compartimentos: x.camaras },
dims: { comprimento_m: x.comprimento_m, largura_m: x.largura_m, profundidade_m: x.h_m, volume_m3: x.volumeReal_m3 } }
: { id: "floculador", nome: "Floculador", tipo: "floculador", sistema: "agua_fria", status: "pendente", dims: null, volume_m3: x.V_m3 != null ? r.r3(x.V_m3) : null });
var y = k(p, v, t, s, r, w);
if (y.status === "ok") {
for (var z = 0; z < y.n; z++) u.push({ alvos: ["decantador"], id: "decantador" + (y.n > 1 ? "-" + (z + 1) : ""), nome: "Decantador" + (y.n > 1 ? " " + (z + 1) : ""), tipo: "decantador", sistema: "agua_fria", forma: "retangular", status: "ok",
param: { Vazao_m3_dia: v / y.n, TDH_dia: y.h_m / y.taxa, Volume_extra_m3: 0, Profundidade_util: y.h_m, Relacao_CL: y.relacao, Largura_min: y.larguraMin_m },
dims: { comprimento_m: y.comprimento_m, largura_m: y.largura_m, profundidade_m: y.h_m, volume_m3: y.volumeReal_m3 } });
} else u.push({ id: "decantador", nome: "Decantador", tipo: "decantador", sistema: "agua_fria", status: "pendente", dims: null, area_m2: y.A_m2 != null ? r.r3(y.A_m2) : null });
var A = l(p, v, t, s, r, w);
if (A.status === "ok") {
for (var B = 0; B < A.n; B++) u.push({ alvos: ["filtro"], id: "filtro-" + (B + 1), nome: "Filtro rápido " + (B + 1), tipo: "filtro_rapido", sistema: "agua_fria", forma: "retangular", status: "ok",
param: { Vazao_m3_dia: v / A.n, TDH_dia: A.hLeito_m / A.taxa, Volume_extra_m3: 0, Profundidade_util: A.hLeito_m, Relacao_CL: 1, Largura_min: 0 },
dims: { comprimento_m: A.comprimento_m, largura_m: A.largura_m, profundidade_m: A.hLeito_m } });
} else u.push({ id: "filtro", nome: "Filtros", tipo: "filtro_rapido", sistema: "agua_fria", status: "pendente", dims: null });
s.pend("tr.nbr12216_desinfeccao", "desinfecção: tempo de contato e concentração de cloro sem fonte na base", "desinfecção", "transcrever a exigência da 12216 / Portaria de potabilidade para o tanque de contato");
u.push({ id: "contato", nome: "Tanque de contato (desinfecção)", tipo: "desinfeccao", sistema: "agua_fria", status: "pendente", dims: null });
return s.fechar({ vazao_m3_dia: v, floculador: x, decantador: y, filtros: A, unidades: u });
}
var n = { VERSAO: 1, calcular: m };
a.HidETA = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
