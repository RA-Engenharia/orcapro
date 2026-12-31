/*RA:d0c9310d3791529d98514e6b98e06c0c:53ac2f95e6541e9ccc161704291068a4*/
(function (a) {
"use strict";
function b(t, u) {
if (a[t]) return a[t];
if (typeof require === "function") { try { return require(u); } catch (v) {} }
return null;
}
function c(t, u) { var v = Number(t); return t !== null && t !== "" && isFinite(v) ? v : u; }
function d() { return b("HidNormas", "./hidnormas.js"); }
var e = { bacia_caixa_acoplada: "bacia", bacia_valvula: "bacia", pia_cozinha: "pia", chuveiro_eletrico: "chuveiro" };
function f(t) { return e[t] || t; }
function g(t) { return String(Math.round(t * 100) / 100).replace(".", ","); }
function h(t, u, v) {
if (u === "pessoa" || u === "populacao") return v;
var w = String(u || "").split("."), x = t;
for (var y = 0; y < w.length; y++) { if (x == null) return null; x = x[w[y]]; }
if (x && typeof x === "object") {
var z = 0; Object.keys(x).forEach(function (A) { z += c(x[A], 0); }); return z;
}
return c(x, null);
}
function i(t, u) {
var v = { valor: null, status: "pendente", passos: [], fonte: null, origem: null };
if (c(t.populacao, null) != null) {
v.valor = Math.ceil(c(t.populacao, 0)); v.status = "ok"; v.origem = "entrada";
v.passos.push("população informada na entrada: " + v.valor + " pessoas (decisão do RT)");
return v;
}
var w = u.consulta("programa.populacao", { uso: t.uso }, "valor", "população");
if (!w.ok) { v.passos.push("pendente: " + w.motivo); return v; }
var x = w.linha, y = h(t, x.base, null);
if (y == null) {
u.pendencia("entrada.programa." + x.base, "o critério de população do uso \"" + t.uso + "\" pede \"" + x.base + "\" na entrada", "população");
v.passos.push("pendente: falta \"" + x.base + "\" na entrada"); return v;
}
var z = x.operacao === "divide" ? y / c(x.valor, NaN) : y * c(x.valor, NaN);
if (!isFinite(z)) { u.pendencia("programa.populacao", "operação \"" + x.operacao + "\" inválida na tabela", "população"); return v; }
v.valor = Math.ceil(z); v.status = "ok"; v.origem = "norma"; v.fonte = w.fonte;
v.passos.push("P = " + x.base + " " + (x.operacao === "divide" ? "÷" : "×") + " " + g(c(x.valor, 0)) + " = " + g(y) + (x.operacao === "divide" ? " ÷ " : " × ") + g(c(x.valor, 0)) + " = " + g(z) + " → " + v.valor + " pessoas (arredondado para cima)");
return v;
}
function j(t, u, v) {
var w = { L: null, status: "pendente", passos: [], fonte: null };
var x = v.consulta("programa.consumo_per_capita", { uso: t.uso }, "litros_dia", "consumo diário");
if (!x.ok) { w.passos.push("pendente: " + x.motivo); return w; }
var y = x.linha.base || "pessoa", z = h(t, y, u.valor);
if (z == null) {
if (y === "pessoa") w.passos.push("pendente: população não calculada");
else { v.pendencia("entrada.programa." + y, "o consumo do uso \"" + t.uso + "\" é por \"" + y + "\"", "consumo diário"); w.passos.push("pendente: falta \"" + y + "\" na entrada"); }
return w;
}
w.L = c(x.valor, 0) * z; w.status = "ok"; w.fonte = x.fonte;
w.passos.push("CD = " + g(c(x.valor, 0)) + " L/dia por " + y + " × " + g(z) + " = " + g(w.L) + " L/dia");
return w;
}
function k(t, u, v) {
var w = { minimo_L: null, maximo_L: null, incendio_L: c(t.reservaIncendio_L, 0), total_min_L: null, status: "pendente", passos: [], fonte: null };
var x = v.consulta("programa.reservacao", { uso: t.uso }, "fator_minimo", "reservação");
if (!x.ok) { w.passos.push("pendente: " + x.motivo); return w; }
if (u.L == null) { w.passos.push("pendente: consumo diário não calculado"); return w; }
w.fonte = x.fonte;
w.minimo_L = c(x.valor, 0) * u.L;
var y = c(x.linha.fator_maximo, null);
if (y != null) w.maximo_L = y * u.L;
w.total_min_L = w.minimo_L + w.incendio_L;
w.status = "ok";
w.passos.push("Vmín = " + g(c(x.valor, 0)) + " × CD = " + g(w.minimo_L) + " L" + (y != null ? "; Vmáx = " + g(y) + " × CD = " + g(w.maximo_L) + " L" : ""));
w.incendioOrigem = w.incendio_L > 0 ? (t.reservaIncendioOrigem || "informada na entrada") : null;
if (w.incendio_L > 0) w.passos.push("+ reserva técnica de incêndio " + g(w.incendio_L) + " L (" + w.incendioOrigem + ") = " + g(w.total_min_L) + " L");
return w;
}
function l(t, u, v, w) {
var x = v.linhas("programa.aparelhos_minimos", { uso: t.uso }, "aparelhos mínimos");
if (x === null) return { lista: [], status: "pendente" };
var y = d(), z = y ? y.fonte("programa.aparelhos_minimos") : null, A = [], B = "ok";
x.forEach(function (C) {
var D = { aparelho: C.aparelho, base: C.base, baseValor: null, exigido: null, noModelo: c((w || {})[C.aparelho] != null ? w[C.aparelho] : (w || {})[f(C.aparelho)], 0), falta: null, status: "pendente", regra: "", fonte: null };
var E = {}; Object.keys(z || {}).forEach(function (J) { E[J] = z[J]; });
if (C.fonte) { if (typeof C.fonte === "object") Object.keys(C.fonte).forEach(function (J) { E[J] = C.fonte[J]; }); else E.doc = C.fonte; }
D.fonte = E;
var F = h(t, C.base, u.valor), G = c(C.a_cada, null), H = c(C.quantidade, null), I = c(C.minimo, 0);
if (F == null) { v.pendencia("entrada.programa." + C.base, "aparelho mínimo \"" + C.aparelho + "\" é por \"" + C.base + "\"", "aparelhos mínimos"); B = "pendente"; A.push(D); return; }
if (!(G > 0) || H == null) { v.pendencia("programa.aparelhos_minimos[" + C.aparelho + "]", "linha sem a_cada/quantidade", "aparelhos mínimos"); B = "pendente"; A.push(D); return; }
D.baseValor = F;
D.exigido = Math.max(I, Math.ceil(F / G) * H);
D.regra = "⌈" + g(F) + " " + C.base + " ÷ " + g(G) + "⌉ × " + g(H) + (I ? " (mínimo " + I + ")" : "") + " = " + D.exigido;
D.falta = Math.max(0, D.exigido - D.noModelo);
D.status = D.falta > 0 ? "reprovado" : "ok";
if (D.falta > 0 && B === "ok") B = "reprovado";
A.push(D);
});
return { lista: A, status: B };
}
function m(t, u, v) {
var w = d();
u = u || w.contexto();
t = t || {};
if (!t.uso) {
u.pendencia("entrada.programa.uso", "uso da edificação não informado — sem ele não há programa", "programa");
return { uso: null, status: "pendente", populacao: null, consumoDiario: null, reservacao: null, aparelhosMinimos: [], avisos: [] };
}
var x = i(t, u), y = j(t, x, u), z = k(t, y, u), A = l(t, x, u, v);
var B = A.lista.filter(function (E) { return E.falta > 0; }).map(function (E) {
return { gravidade: "aviso", texto: "faltam " + E.falta + " " + E.aparelho.replace(/_/g, " ") + " (exigido " + E.exigido + ", no modelo " + E.noModelo + " — " + (E.fonte && E.fonte.doc ? E.fonte.doc : "fonte") + ")",
corrigir: { texto: "colocar " + E.falta + " " + E.aparelho.replace(/_/g, " ") + " no modelo, ou o RT registra a dispensa" } };
});
var C = [x.status, y.status, z.status, A.status];
var D = C.indexOf("pendente") >= 0 ? "pendente" : (C.indexOf("reprovado") >= 0 ? "reprovado" : "ok");
return { uso: t.uso, status: D, populacao: x, consumoDiario: y, reservacao: z, aparelhosMinimos: A.lista, avisos: B };
}
function n(t, u, v, w, x, y) {
var z = { verificacoes: [], pendencias: [], premissas: [] }, A = t && t.reservacao;
if (!A) return z;
function B(Z, _, $, aa, ba, ca, da, ea) { z.verificacoes.push({ alvo: Z, nome: _, valor: $, limite: aa, unidade: /^compartimentos/.test(_) ? "un" : "L", ok: ba, status: ba === null ? "pendente" : (ba ? "ok" : "reprovado"), passos: ca, fonte: da || null, corrigir: ea || null }); }
var C = Array.isArray(u) ? u : [];
if (!C.length) {
z.pendencias.push({ chave: "modelo.reservatorio", motivo: "nenhuma caixa d'água/reservatório no modelo: o volume exigido não foi conferido" });
B("reservatorio", "volume dos reservatórios × reservação", null, A.total_min_L, null, ["pendente: sem reservatório no modelo"], A.fonte, { texto: "colocar a caixa d'água no modelo (biblioteca hid-caixa-dagua)" });
return z;
}
if (A.status === "pendente" || A.total_min_L == null) { B(C[0].id, "volume dos reservatórios × reservação", null, null, null, ["pendente: reservação exigida não calculada (ver programa)"], null); return z; }
var D = C.filter(function (Z) { return c(Z.volume_L, null) == null; });
if (D.length) {
D.forEach(function (Z) { z.pendencias.push({ chave: "modelo.reservatorio[" + Z.id + "].Volume_L", motivo: "a família do reservatório " + Z.id + " não declara o volume (Volume_L)" }); });
B(D[0].id, "volume dos reservatórios × reservação", null, A.total_min_L, null, ["pendente: reservatório sem volume declarado (" + D.map(function (Z) { return Z.id; }).join(", ") + ")"], A.fonte, { texto: "usar a família hid-caixa-dagua (volume do catálogo) ou informar Volume_L" });
return z;
}
var E = C.reduce(function (Z, _) { return Z + c(_.volume_L, 0); }, 0), F = A.total_min_L, G = E >= F;
var H = ["Σ volume das caixas do modelo = " + C.map(function (Z) { return g(c(Z.volume_L, 0)) + " L (" + Z.id + ")"; }).join(" + ") + " = " + g(E) + " L",
"exigido = reservação mínima " + g(A.minimo_L) + " L" + (A.incendio_L > 0 ? " + reserva técnica de incêndio " + g(A.incendio_L) + " L" : "") + " = " + g(F) + " L"];
var I = null;
if (!G) {
var J = Math.max.apply(null, C.map(function (Z) { return c(Z.volume_L, 0); })), K = F - (E - J);
var L = (Array.isArray(v) ? v : []).filter(function (Z) { return c(Z.volume_L, null) != null && c(Z.volume_L, 0) >= K; }).sort(function (Z, _) { return Z.volume_L - _.volume_L; })[0];
I = { texto: L ? "trocar a caixa de " + g(J) + " L por uma de " + g(L.volume_L) + " L (" + L.nome + ")" : "nenhuma caixa do catálogo tem " + g(K) + " L: acrescentar reservatórios (faltam " + g(F - E) + " L)" };
H.push("faltam " + g(F - E) + " L");
}
B(C.length === 1 ? C[0].id : "reservatorio", "volume dos reservatórios × reservação", E, F, G, H, A.fonte, I);
var M = d(), N = M ? M.consulta("programa.reservacao.recomendacao_max_dias", null, "valor") : { ok: false }, O = t.consumoDiario && t.consumoDiario.L;
z.avisos = [];
if (N.ok && O > 0) {
if (x) x.consulta("programa.reservacao.recomendacao_max_dias", null, "valor", "reservatório");
var P = c(N.valor, 0), Q = E - (A.incendio_L || 0);
if (Q > P * O) z.avisos.push({ gravidade: "aviso", texto: "o volume para consumo (" + g(Q) + " L) passa de " + g(P) + " dias de consumo (" + g(P * O) + " L): risco à potabilidade (NBR 5626:2020, 6.5.6.3, NOTA)", alvo: C[0].id,
corrigir: { texto: "reduzir o volume para no máximo " + g(P * O + (A.incendio_L || 0)) + " L (consumo + incêndio)" } });
}
var R = C.filter(function (Z) { return Z.funcao !== "inferior"; });
if (R.length) {
var S = M ? M.consulta("af.reservatorio.compartimentos_min", { uso: y || "" }, "minimo") : { ok: false };
if (!y) { z.pendencias.push({ chave: "entrada.programa.uso", motivo: "uso da edificação não informado: o nº mínimo de compartimentos do reservatório elevado não foi verificado" });
B(R[0].id, "compartimentos do reservatório elevado (6.5.6.5)", null, null, null, ["pendente: uso não informado"], null); }
else if (!S.ok) { if (x) x.consulta("af.reservatorio.compartimentos_min", { uso: y }, "minimo", "reservatório"); B(R[0].id, "compartimentos do reservatório elevado (6.5.6.5)", null, null, null, ["pendente: " + S.motivo], null); }
else {
if (x) x.consulta("af.reservatorio.compartimentos_min", { uso: y }, "minimo", "reservatório");
var T = R.reduce(function (Z, _) { return Z + (c(_.compartimentos, null) != null ? c(_.compartimentos, 1) : 1); }, 0), U = c(S.valor, 0), V = T >= U;
B(R.length === 1 ? R[0].id : "reservatorio", "compartimentos do reservatório elevado (6.5.6.5)", T, U, V,
["reservatório elevado com " + T + (T === 1 ? " compartimento ≥ " : " compartimentos ≥ ") + U + " (" + (y === "residencial_unifamiliar" ? "residência unifamiliar isolada: dispensa" : "NBR 5626:2020, 6.5.6.5") + ")"], S.fonte,
V ? null : { texto: "usar " + U + " caixas (ou caixa compartimentada) no reservatório elevado; o menor compartimento atende o pico durante a manutenção" });
if (y === "residencial_unifamiliar") z.premissas.push({ item: "residência unifamiliar", valor: "considerada ISOLADA (6.5.6.5): reservatório elevado de 1 compartimento", origem: "padrao_motor" });
}
}
if (A.incendio_L > 0) {
var W = C.filter(function (Z) { return c(Z.diametro_m, null) != null && c(Z.ySaida_m, null) != null; });
if (W.length === C.length) {
var X = W.reduce(function (Z, _) { return Z + Math.PI * _.diametro_m * _.diametro_m / 4 * _.ySaida_m * o; }, 0);
var Y = X >= A.incendio_L;
B(C.length === 1 ? C[0].id : "reservatorio", "reserva técnica preservada (saída de consumo acima da reserva)", X, A.incendio_L, Y,
["volume abaixo da saída de consumo = Σ π·D²/4·h_saída = " + g(X) + " L ≥ reserva de incêndio " + g(A.incendio_L) + " L"], null,
Y ? null : { texto: "subir a saída de consumo (ou pôr a saída de incêndio no fundo e a de consumo acima de " + g(A.incendio_L) + " L de lâmina)" });
} else if (w) {
z.premissas.push({ item: "reserva técnica de incêndio", valor: "saída de consumo declarada acima da reserva de " + g(A.incendio_L) + " L (o modelo não tem a geometria para conferir)", origem: "entrada" });
B(C[0].id, "reserva técnica preservada (saída de consumo acima da reserva)", null, A.incendio_L, true, ["declarado pelo RT (entrada.alimentacao.saidaConsumoAcimaReserva)"], null);
} else {
z.pendencias.push({ chave: "modelo.reservatorio.saidaConsumo", motivo: "não há como conferir que a saída de consumo fica acima da reserva técnica de incêndio (" + g(A.incendio_L) + " L)" });
B(C[0].id, "reserva técnica preservada (saída de consumo acima da reserva)", null, A.incendio_L, null, ["pendente: reservatório sem diâmetro/cota da saída de consumo"], null,
{ texto: "declarar a disposição das saídas (entrada.alimentacao.saidaConsumoAcimaReserva = true) ou usar família com diâmetro e saída de consumo" });
}
}
return z;
}
var o = 1000;
function p(t) {
if (t.classeUso) return t.classeUso;
if (t.publico) return "publico";
if (!t.uso || t.uso === "residencial_unifamiliar") return null;
if (/^residencial/.test(t.uso)) return "privado_comum";
return "coletivo";
}
function q(t, u, v) {
var w = { itens: [], verificacoes: [], pendencias: [], classe: p(t || {}), situacao: (t && t.situacao) || "nova" };
var x = Array.isArray(u) ? u : [];
if (!t || !w.classe || !x.length) return w;
var y = v.consulta("ac9050.tabela7", { classe: w.classe, situacao: w.situacao }, "minimo", "acessibilidade");
if (!y.ok) { w.pendencias.push({ chave: "ac9050.tabela7", motivo: y.motivo }); return w; }
var z = y.linha, A = c(z.fracao_pct, null), B = c(z.minimo, 1), C = !!t.divisaoPorSexo;
var D = v.consulta("ac9050.banheiros_vestiarios", null, "fracao_pct", "acessibilidade");
var E = { bacia: "sanitário (Tabela 7)", lavatorio: "sanitário (Tabela 7)", mictorio: "mictório (7.10.4)", chuveiro: "banheiro/vestiário (7.4.5)" };
var F = x.length && x.every(function (I) { return I.acessivel == null; });
Object.keys(E).forEach(function (I) {
var J = x.filter(function (V) { return V.grupo === I; }); if (!J.length) return;
var K = J.length, L = {}; J.forEach(function (V) { L[V.pavimento == null ? "?" : V.pavimento] = 1; });
var M = Object.keys(L).length, N, O, P = y.fonte;
if (I === "chuveiro") {
if (!D.ok) { w.pendencias.push({ chave: "ac9050.banheiros_vestiarios", motivo: D.motivo }); return; }
var Q = c(D.valor, 0), R = c(D.linha.minimo, 1);
N = Math.max(R, Math.ceil(Q / 100 * K)); O = "⌈" + Q + " % × " + K + "⌉, mínimo " + R + " (7.4.5)"; P = D.fonte;
} else if (I === "mictorio") {
N = 1; O = "pelo menos um mictório acessível em cada sanitário com mictório (7.10.4)";
} else {
var S = z.por === "sexo_pavimento" ? M * (C ? 2 : 1) : (z.por === "pavimento" ? M : 1);
N = Math.max(B * S, A != null ? Math.ceil(A / 100 * K) : 0);
O = (A != null ? "⌈" + A + " % × " + K + "⌉" : "") + " e mínimo " + B + (z.por === "sexo_pavimento" ? " por sexo em cada pavimento" : (z.por === "pavimento" ? " por pavimento" : "")) + " → " + N + " (Tabela 7: " + z.texto + ")";
}
var T = J.filter(function (V) { return V.acessivel === true; }).length;
var U = { aparelho: I + "_acessivel", base: "peças " + I + " no modelo", baseValor: K, exigido: N, noModelo: F ? 0 : T, falta: null, status: "pendente", regra: O, fonte: P };
if (F) w.pendencias.push({ chave: "entrada.acessiveis", motivo: "nenhum aparelho do modelo está marcado como acessível ou não (entrada.acessiveis[id] = true/false, ou parâmetro Acessivel da família): a quantidade da NBR 9050 (Tabela 7) não foi verificada" });
else { U.falta = Math.max(0, N - T); U.status = U.falta > 0 ? "reprovado" : "ok"; }
w.itens.push(U);
});
function G(I) { var J = v.consulta("ac9050.dimensoes", { parametro: I }, "item", "acessibilidade"); return J.ok ? { min: c(J.linha.min, null), max: c(J.linha.max, null), item: J.linha.item, fonte: J.fonte } : null; }
function H(I, J, K, L, M) {
if (!L) return;
var N = K == null ? null : ((L.min == null || K >= L.min - r) && (L.max == null || K <= L.max + r));
w.verificacoes.push({ alvo: I.id, nome: J + " (NBR 9050, " + L.item + ")", valor: K, limite: L.max != null ? L.max : L.min, unidade: "m", ok: N, status: N === null ? "pendente" : (N ? "ok" : "reprovado"),
passos: [K == null ? "pendente: a família não informa " + M : M + " = " + g(K) + " m" + (L.min != null ? " ≥ " + g(L.min) : "") + (L.max != null ? " ≤ " + g(L.max) : "") + " m"], fonte: L.fonte });
}
x.filter(function (I) { return I.acessivel === true; }).forEach(function (I) {
var J = I.valores || {};
if (I.grupo === "bacia") {
if (J.Altura_borda != null) H(I, "altura da bacia sem o assento", c(J.Altura_borda, null), G("bacia_altura_sem_assento"), "altura da borda (sem assento)");
else H(I, "altura da bacia com o assento", J.Altura_assento != null ? c(J.Altura_assento, null) : null, G("bacia_altura_com_assento"), "altura do assento");
}
if (I.grupo === "lavatorio") {
H(I, "altura da superfície do lavatório", J.Altura_borda != null ? c(J.Altura_borda, null) : null, G("lavatorio_superficie"), "altura da borda");
if (/coluna/.test(I.famId || "")) w.verificacoes.push({ alvo: I.id, nome: "lavatório acessível sem coluna (NBR 9050, 7.5 d)", valor: null, limite: null, unidade: "", ok: false, status: "reprovado", passos: ["lavatório de coluna não é permitido no sanitário acessível (só suspenso, coluna suspensa ou sobre tampo)"], fonte: y.fonte });
}
var K = G("giro_diametro"), L = G("transferencia_largura"), M = G("transferencia_comprimento"), N = G("barra_bacia_altura");
if (I.grupo === "bacia" && K && L && M && N) w.verificacoes.push({ alvo: I.id, nome: "barras de apoio, giro e transferência do sanitário acessível (NBR 9050, 7.5 e 7.7)", valor: null, limite: null, unidade: "m", ok: null, status: "pendente",
passos: ["pendente: barras (0,75 m de altura, horizontal ≥ " + g(G("barra_bacia_horizontal_comprimento").min) + " m, vertical ≥ " + g(G("barra_bacia_vertical_comprimento").min) + " m), giro Ø " + g(K.min) + " m e área de transferência " + g(L.min) + " × " + g(M.min) + " m não estão no modelo — conferir no ambiente"], fonte: K.fonte,
corrigir: { texto: "modelar as barras de apoio e conferir o giro Ø " + g(K.min) + " m e a transferência " + g(L.min) + " × " + g(M.min) + " m no ambiente" } });
});
return w;
}
var r = 1e-9;
var s = { VERSAO: 1, calcular: m, verificarReservatorios: n, acessibilidade: q, classeUso9050: p, valorBase: h, grupo: f, GRUPO_DO_APARELHO: e };
a.HidPrograma = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
