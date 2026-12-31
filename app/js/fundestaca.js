/*RA:8c76a2144df47c51b6031ababfae4a5b:ecc3636c20e398b125f55480572512c0*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) { } } return null; }
function c() { return b("Sondagem", "./sondagem.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e(r, s) { if (r == null || r === "") return s; var t = Number(String(r).replace(",", ".")); return isFinite(t) ? t : s; }
function f(r, s) { return (Math.round(r * Math.pow(10, s)) / Math.pow(10, s)).toFixed(s).replace(".", ","); }
function g(r) {
var s = c(), t = s.TIPOS, u = String(r && r.spt || "").split(/[\s;,]+/).filter(Boolean).map(function (z) { return Number(z); });
if (u.length < 3 || u.some(function (z) { return !isFinite(z) || z < 0 || z > 100; })) return { ok: false, motivo: "Informe o N-SPT de cada metro (pelo menos 3 números, ex.: 3 4 6 8 12)." };
var v = [], w = null;
String(r && r.camadas || "").split(/[;\n]+/).forEach(function (z) {
z = z.trim(); if (!z) return;
var A = z.match(/^([\d.,]+)\s*-\s*([\d.,]+)\s+(.+)$/);
if (!A) { w = z; return; }
var B = A[3].trim().toLowerCase().normalize ? A[3].trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : A[3].trim().toLowerCase();
B = B.replace(/[\s-]+/g, "_");
if (!t[B]) { w = z; return; }
v.push({ de: e(A[1], null), ate: e(A[2], null), tipo: B, descricao: t[B].nome });
});
if (w) return { ok: false, motivo: "Não entendi a camada \"" + w + "\". Use: 0-3 argila_siltosa; 3-10 areia. Tipos: " + Object.keys(t).join(", ") + "." };
if (!v.length) return { ok: false, motivo: "Informe as camadas de solo (ex.: 0-3 argila; 3-10 areia)." };
var x = s.normalizar({ furos: [{ id: "Digitado", camadas: v, na: r.na, fim: u.length, spt: u.map(function (z, A) { return { prof: A + 1, N: z }; }) }] }).furos[0];
var y = 0; x.camadas.forEach(function (z) { if (z.de <= y + 1e-9) y = Math.max(y, z.ate); });
if (y < x.fim - 1e-9) return { ok: false, motivo: "As camadas não cobrem até " + f(x.fim, 0) + " m (o fim do ensaio)." };
return { ok: true, furo: x };
}
var h = 5, i = 6.3, j = 0.004, k = 0.06, l = 420;
var m = { argila: 0.85, intermediario: 0.60, areia: 0.50 };
var n = {
premoldada: { nome: "cravada, pré-moldada" },
helice: { nome: "hélice contínua", F1: 2.0, alfa: { argila: 0.30, intermediario: 0.30, areia: 0.30 }, beta: { argila: 1, intermediario: 1, areia: 1 }, conc: [{ fck: 30, gc: 2.7 }, { fck: 40, gc: 3.6 }], sig: 6, comp: 4, limitaPonta: true, orient: true },
escavada: { nome: "escavada sem fluido estabilizante", F1: 3.0, alfa: m, beta: { argila: 0.80, intermediario: 0.65, areia: 0.50 }, conc: [{ fck: 25, gc: 3.1 }, { fck: 40, gc: 5.0 }], sig: 5, comp: 2, limitaPonta: true },
escavada_fluido: { nome: "escavada com fluido estabilizante", F1: 3.0, alfa: m, beta: { argila: 0.90, intermediario: 0.75, areia: 0.60 }, conc: [{ fck: 30, gc: 2.7 }, { fck: 40, gc: 3.6 }], sig: 6, comp: 4, limitaPonta: true },
strauss: { nome: "Strauss", F1: 3.0, alfa: m, beta: { argila: 0.80, intermediario: 0.65, areia: 0.50 }, conc: [{ fck: 20, gc: 2.5 }], sig: 5, comp: 2, limitaPonta: true, emprestado: true },
franki: { nome: "Franki", F1: 2.5, alfa: { argila: 1, intermediario: 1, areia: 1 }, beta: { argila: 1, intermediario: 1, areia: 1 }, conc: [{ fck: 20, gc: 1.8 }], comCAA: true, comp: null },
raiz: { nome: "raiz", F1: 2.0, alfa: m, beta: { argila: 1.5, intermediario: 1.5, areia: 1.5 }, conc: [{ fck: 20, gc: 1.6 }], comCAA: true, comp: null, orient: true }
};
function o(r, s, t, u, v, w, x) {
var y = d(), z = Math.PI * u * u / 4, A = x.caa === "III-IV", B = A && s.conc[1] ? s.conc[1] : s.conc[0];
if (A && !s.conc[1] && !s.comCAA) r.ver("Estaca " + s.nome + " em agressividade III ou IV", 1, 0, "", { obs: "a Tabela 4 só prevê CAA I e II para este tipo" });
var C = B.fck / B.gc, D = 1.4, E = v / z * 10, F = D * v;
var G = s.sig == null || E > s.sig + 1e-9;
var H = Math.max(0, (F - 0.85 * C * z / 10) / ((l - 0.85 * C) / 10)), I = Math.max(j * z, G ? H : 0);
var J = e(x.phi, 12.5), K = e(x.cob, h), L = u / 2 - K - i / 10 - J / 20;
if (!(L > 2)) return { erro: "Diâmetro pequeno demais para a armadura com este cobrimento." };
var M = Math.PI * J * J / 400, N = Math.max(6, Math.ceil(I / M - 1e-9)), O = 2 * Math.PI * L / N - J / 10;
var P = G || s.comp == null ? w : Math.min(s.comp, w);
r.premissa("Concreto", "C" + B.fck + ", γc = " + f(B.gc, 1) + " (fcd = " + f(C, 2) + " MPa)", "NBR 6122, Tabela 4" + (A && s.conc[1] ? " (CAA III e IV)" : ""));
r.premissa("Tensão no fuste", f(E, 2) + " MPa" + (s.sig == null ? "" : G ? " (acima de " + f(s.sig, 1) + " MPa: armada pelo cálculo ao longo de todo o comprimento)" : " (até " + f(s.sig, 1) + " MPa: armadura mínima)"), "NBR 6122, Tabela 4");
r.premissa("Armadura", "mínima 0,4 % do fuste" + (P < w ? " nos primeiros " + f(P, 1) + " m" : " em todo o comprimento") + "; γf = 1,4", "NBR 6122, Tabela 4");
r.premissa("Cobrimento", f(K, 1) + " cm, estribo circular Ø6,3 c/20", x.cob ? "projetista" : "escolha do OrçaPRO");
var Q = (0.85 * C * (z - N * M) + l * N * M) / 10;
r.ver("Compressão do fuste (NSd ≤ NRd)", F, Q, "kN", { norma: "NBR 6118", fonte: "0,85·fcd·Ac + As·σs (2 ‰)" });
r.ver("Taxa de armadura (≤ 6 %)", N * M / z * 100, k * 100, "%", { norma: "NBR 6122", obs: N * M > k * z ? "aumente o diâmetro" : "" });
r.ver("Espaço livre entre barras (≥ 2 cm)", 2, O, "cm", { fonte: "OrçaPRO", soAviso: true });
if (P > 12) r.pendencia("Barras com mais de 12 m: definir as emendas.");
var R = b("NativArmadura", "./nativarmadura.js"), S = [], T, U;
for (U = 0; U < N; U++) { var V = 2 * Math.PI * U / N, W = L * Math.cos(V), X = L * Math.sin(V); S.push([[W, 40, X], [W, -P * 100 + K, X]]); }
var Y = []; var Z = L + J / 20 + i / 20; for (T = 0; T <= 32; T++) { var _ = 2 * Math.PI * T / 32; Y.push([Z * Math.cos(_), 0, Z * Math.sin(_)]); }
var $ = Math.floor((P * 100 - 10) / 20) + 1, aa = []; for (U = 0; U < $; U++) aa.push([0, -5 - U * 20, 0]);
var ba = [R.posicao({ id: "N1", elemento: "Estaca", nome: "longitudinal", phi: J, pontos: S[0], copias: S.map(function (ca) { return [ca[0][0] - S[0][0][0], 0, ca[0][2] - S[0][0][2]]; }), comprimentoCm: Math.round(P * 100 + 40 - K) }),
R.posicao({ id: "N2", elemento: "Estaca", nome: "estribo circular c/20", phi: i, pontos: Y, comprimentoCm: Math.round(2 * Math.PI * Z + 30), copias: aa })];
return { fck: B.fck, gc: B.gc, sig: E, As: N * M, AsReq: H, n: N, phi: J, comp: P, Nrd: Q, armada: G && s.sig != null,
detalhe: { posicoes: ba, tabela: b("ConcDetalhe", "./concdetalhe.js").tabelaAco(ba) } };
}
function p(r) {
r = r || {};
var s = c(), t = d(), u = r.furo, v = e(r.d, 0), w = e(r.carga, 0), x = e(r.FS, 2);
var y = r.tipo || "premoldada", z = n[y], A = e(r.dBase, 0);
if (!z) return t.invalido("estaca", "Tipo de estaca desconhecido.");
if (!u || !(u.spt || []).length) return t.invalido("estaca", r.motivoFuro || "Escolha um furo de sondagem (ou digite o boletim).");
if (!(v >= 10)) return t.invalido("estaca", "Informe o diâmetro da estaca.");
if (!(w > 0)) return t.invalido("estaca", "Informe a carga na estaca (característica).");
if (!(x >= 1)) return t.invalido("estaca", "Fator de segurança inválido.");
var B = y === "premoldada" ? Math.max(1.75, 1 + v / 100 / 0.8) : z.F1, C = u.spt.some(function (P) { return P.N > s.N_TETO; });
var D = { dFuste: v / 100, dPonta: (y === "franki" && A > v ? A : v) / 100, ignorarTopo: 0.5 }, E = { FS: x, F1: B, F2: 2 * B }, F = Math.max(2, Math.floor((u.fim || 10) - 1));
if (y !== "premoldada") { E.alfa = z.alfa; E.beta = z.beta; E.pontaAteLateral = !!z.limitaPonta; }
if (r.semPonta) E.semPonta = true;
var G = s.profundidadeNecessaria(u, w, D, E, { de: 1, ate: F });
var H = e(r.L, 0) || G.L;
var I = t.novo("estaca");
I.norma("ABNT NBR 6122 (estimativa semiempírica)").norma("ABNT NBR 6484 (sondagem)");
I.premissa("Estaca", z.nome + ", Ø" + f(v, 0) + " cm" + (y === "franki" && A > v ? ", base Ø" + f(A, 0) + " cm" : " (ponta igual ao fuste)"), "projetista");
I.premissa("Métodos", "Aoki-Velloso (1975, F1 = " + f(B, 2) + " e F2 = " + f(2 * B, 2) + ") e Décourt-Quaresma (1978/1996" + (y === "premoldada" ? "" : ", α por solo da ponta e β por camada") + "): vale o MENOR", "UFPR e UFU, tabelas dos dois métodos");
if (z.limitaPonta && !r.semPonta) I.premissa("Ponta da estaca", "limitada ao atrito lateral (Rp ≤ Rl) e só com o contato da base com solo firme garantido na execução; sem isso, marque ponta desprezada", "NBR 6122:2019, 8.2.1.2, como reproduzida em trabalho da UFRJ");
if ((y === "escavada" || y === "strauss") && u.na != null && H != null && H > u.na) I.aviso("A ponta fica abaixo do nível d'água (" + f(u.na, 1) + " m): estaca " + z.nome + " não é indicada nesta condição. Avalie hélice contínua ou escavada com fluido.");
if (r.semPonta) I.premissa("Ponta da estaca", "desprezada (contato com o solo da base não garantido)", "projetista");
if (z.emprestado) I.pendencia("Strauss sem fator próprio nas fontes: usados os F1, F2, α e β da escavada (os menores). A conferir.");
if (z.orient) I.pendencia("Fatores α e β de " + z.nome + ": a fonte os dá como orientativos.");
if (y === "franki" && !(A > v)) I.pendencia("Base alargada da Franki não informada: ponta calculada com o diâmetro do fuste (a favor da segurança).");
I.premissa("Teto do N-SPT", "50" + (C ? " (há valores acima no furo, usados como 50)" : ""), "faixa de uso do método");
I.premissa("Critério de Décourt", "lateral/1,3 + ponta/4, junto com o fator global: vale o menor", "UFPR, Capacidade de carga axial de fundações profundas");
I.premissa("Fator de segurança global", f(x, 1), "projetista (2,0 é o usual da NBR 6122 para método semiempírico)");
I.premissa("Trecho ignorado no topo", "0,5 m", "OrçaPRO");
I.pendencia("Capacidade estimada por SPT: confirmar com prova de carga" + (y === "premoldada" || y === "franki" ? " ou controle de cravação (nega/repique)." : " e controle da execução."));
I.pendencia(y === "premoldada" ? "Capacidade estrutural da estaca (catálogo do fabricante), atrito negativo e efeito de grupo não conferidos." : "Atrito negativo, efeito de grupo e momento no topo da estaca não conferidos.");
if (x < 2) I.aviso("Fator de segurança menor que 2,0.");
(u.camadas || []).length || I.pendencia("Boletim sem camadas de solo.");
var J = s.curva(u, D, E, { de: 1, ate: F, passo: 0.5 });
if (H == null) {
var K = J.reduce(function (P, Q) { return !P || Q.Qadm > P.Qadm ? Q : P; }, null);
I.ver("Capacidade admissível (melhor profundidade ensaiada)", w, K ? K.Qadm : 0, "kN", { obs: G.aviso });
return I.fechar({ assinatura: t.assinatura(r), tipo: y, furo: u, d: v, carga: w, L: null, cap: null, curva: J, nec: G, classes: s.classificar(u) });
}
var L = s.fimUtil(u);
I.ver("Ponta dentro do trecho ensaiado", H, L, "m", { norma: "NBR 6122", obs: H > L ? "não há ensaio nesta profundidade: aprofundar o furo ou encurtar a estaca" : "" });
var M = s.capacidade(u, H, D, E);
I.ver("Capacidade admissível na profundidade", w, M.Qadm, "kN", { fonte: M.manda === "decourt-parcial" ? "Décourt: PL/1,3 + PP/4" : "menor dos dois métodos ÷ FS" });
I.ver("Ponta fora de solo crítico", M.criticoPonta ? 1 : 0, 0, "", { obs: "ponta em " + (M.camadaPonta || "?") });
if (G.primeiroCritico != null && H > G.primeiroCritico) I.aviso("A estaca atravessa solo crítico a partir de " + f(G.primeiroCritico, 2) + " m.");
var N = null, O = null;
if (y !== "premoldada") {
N = o(I, z, y, v, w, H, r);
if (N.erro) return t.invalido("estaca", N.erro);
O = { concretoM3: Math.PI * v * v / 4 * H * 100 / 1e6, acoKg: N.detalhe.tabela.totalKg };
}
return I.fechar({ assinatura: t.assinatura(r), tipo: y, furo: u, d: v, dBase: y === "franki" && A > v ? A : 0, carga: w, L: H, Lauto: !e(r.L, 0), cap: M, curva: J, nec: G, classes: s.classificar(u), arm: N, detalhe: N ? N.detalhe : null, quantitativos: O });
}
var q = { calcular: p, furoManual: g, PROC: n };
a.FundEstaca = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
