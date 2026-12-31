/*RA:afb735efcf6b9479285d217c7b43b046:ab5e3240b411520e0e7819030458bd72*/
(function (a) {
"use strict";
function b(D) { return Array.isArray(D) ? D : []; }
function c(D, E) { var F = Number(D); return D != null && D !== "" && typeof D !== "boolean" && isFinite(F) ? F : E; }
function d(D) { return Math.round(D * 10000) / 10000; }
function e(D) { return (Math.round(D * 100) / 100).toFixed(2).replace(".", ","); }
function f(D) { return D == null ? D : JSON.parse(JSON.stringify(D)); }
var g = "texto de 2011 em cópia não oficial + alterações no Diário Oficial; conferir no texto consolidado da Prefeitura";
var h = "padrão nacional conservador da RA: conferir o código de obras do município";
var i = {
residencial_unifamiliar: "Residencial unifamiliar",
residencial_vertical: "Residencial vertical (multifamiliar)",
nao_residencial: "Não residencial"
};
var j = "residencial_unifamiliar";
var k = {
uberlandia: {
id: "uberlandia", nome: "Uberlândia/MG", sin: ["uberlandia"], padrao: false, nivel: "B",
sigla: "LC 524/2011",
lei: "Lei Complementar nº 524, de 8 de abril de 2011 (Código Municipal de Obras de Uberlândia), alterada pelas LC 713/2020 e LC 739/2022",
fonte: "LC 524/2011 de Uberlândia, com as alterações da LC 713/2020 e da LC 739/2022 — " + g,
conferir: "Conferir no texto consolidado da Prefeitura: o texto de 2011 foi lido em cópia não oficial; a LC 638/2018 e qualquer lei posterior à LC 739/2022 não foram lidas.",
aviso: null, orgao: "a Seplan (Prefeitura de Uberlândia)",
gravidadeNovas: "erro",
iluminacao: { base: "vao", art: "53", nivel: "B", prolongada: { fracao: 1 / 6, inc: "I" }, transitoria: { fracao: 1 / 8, inc: "II" } },
ventilacao: { base: "area_que_abre", art: "54", nivel: "B", fracaoDaIluminacao: 0.5 },
profundidade: { art: "50", nivel: "B", externo: 2.5, interno: 2.0 },
divisa: { art: "47", nivel: "B", minimo: 1.5, referencia: "eixo", incluiPortasExternas: "aviso",
frenteViaPublica: "a lei fala em \"divisa de outra unidade autônoma\"; o texto lido não diz se a frente do lote (via pública) entra — conferir com a Prefeitura" },
peDireito: { art: "41", nivel: "B", transitoria: 2.4, demais: 2.6 },
areaMinima: { art: "72", nivel: "B", soResidencial: true,
itens: {
sala_estar: { rotulo: "sala", inc: "I", area: 7.0, dim: 2.0 },
dormitorio: { rotulo: "dormitório", inc: "II", area: 7.0, dim: 2.0, demais: 6.0, grupo: "dormitorio" },
suite: { rotulo: "dormitório (suíte)", inc: "II", area: 7.0, dim: 2.0, demais: 6.0, grupo: "dormitorio" },
cozinha: { rotulo: "cozinha", inc: "III", area: 5.0, dim: 1.8 },
banheiro: { rotulo: "banheiro", inc: "IV", area: 1.8, dim: 1.0, reduzida: 1.2 },
area_servico: { rotulo: "espaço de lavagem de roupa e serviços de limpeza (área de serviço)", inc: "V", area: 1.5, dim: null }
},
naoCobre: "O art. 72 não fixa lavabo, circulação, escritório, sala de jantar/copa, varanda nem garagem: sem conferência de área mínima para eles." },
poco: { artCirculo: "48", nivelCirculo: "A", circulo: 1.5, facesMin: 3,
artArea: "49", nivelArea: "B", areaProlongada: 6.0, areaTransitoria: 4.0,
divisa: "claraboia na divisa respeita o afastamento mínimo do loteamento (art. 48, parágrafo único, LC 739/2022)",
antes: "A redação de 2011 do art. 48 (círculo h/4, mínimo 2,00 m) foi revogada pela LC 739/2022: não usar." },
sanitario: { artAbertura: "51", artIndireta: "52", nivel: "A",
indiretaSomenteEm: ["nao_residencial", "residencial_vertical"],
lavaboArtificial: "o art. 51, parágrafo único, dispensa a abertura para espaço descoberto nos lavabos com ventilação artificial assegurada por poços ou dutos",
duto: "duto horizontal: seção ≥ 0,25 m², dimensão mínima 0,20 m, extensão máxima 6,00 m, com boca para o exterior; chaminé: 0,006 m² por metro de altura, círculo de 0,60 m, 1 m acima da cobertura; ou ventilação forçada (art. 52)",
confirmar: "Depois da LC 739/2022 caiu a restrição \"só o lavabo\" no uso residencial: como o analista da Prefeitura interpreta é ponto a confirmar",
laudoArtificial: "o art. 51, parágrafo único, VIII (redação da LC 739/2022) dispensa a abertura para espaço descoberto nos demais ambientes acompanhados de laudo técnico e ART que atestem iluminação e ventilação artificiais por equipamentos que atendam às normas técnicas",
seplan: "ponto a confirmar com a Seplan (Prefeitura de Uberlândia) antes de aprovar" },
classes: {
pendentes: { area_servico: { usar: "prolongada", texto: "A LC 524/2011 não classifica a área de serviço/lavanderia nos arts. 37 e 38 (o art. 72, V só fixa 1,50 m²). Usada a regra MAIS EXIGENTE (permanência prolongada: iluminação 1/6, ventilação 1/12, pé-direito 2,60 m). Pendência: confirmar a classificação com a Prefeitura." } },
porTipo: { garagem: "transitoria" }
}
},
nacional: {
id: "nacional", nome: "Padrão nacional conservador", sin: [], padrao: true, nivel: "C",
sigla: "padrão nacional RA",
lei: "Sem código de obras cadastrado para o município: usados, como referência conservadora, os critérios da LC 524/2011 de Uberlândia",
fonte: h + " (referência: LC 524/2011 de Uberlândia, arts. 41, 50, 53, 54 e 72)",
conferir: "Conferir o código de obras do município: a regra local pode ser mais ou menos exigente.",
aviso: "Município sem regra cadastrada: usado o padrão nacional conservador — conferir o código de obras do município.", orgao: "a Prefeitura do município",
gravidadeNovas: "aviso",
iluminacao: { base: "vao", art: "-", nivel: "C", prolongada: { fracao: 1 / 6, inc: "" }, transitoria: { fracao: 1 / 8, inc: "" } },
ventilacao: { base: "area_que_abre", art: "-", nivel: "C", fracaoDaIluminacao: 0.5 },
profundidade: { art: "-", nivel: "C", externo: 2.5, interno: 2.0 },
divisa: null,
peDireito: { art: "-", nivel: "C", transitoria: 2.4, demais: 2.6 },
areaMinima: { art: "-", nivel: "C", soResidencial: true,
itens: {
sala_estar: { rotulo: "sala", inc: "", area: 7.0, dim: 2.0 },
dormitorio: { rotulo: "dormitório", inc: "", area: 7.0, dim: 2.0, demais: 6.0, grupo: "dormitorio" },
suite: { rotulo: "dormitório (suíte)", inc: "", area: 7.0, dim: 2.0, demais: 6.0, grupo: "dormitorio" },
cozinha: { rotulo: "cozinha", inc: "", area: 5.0, dim: 1.8 },
banheiro: { rotulo: "banheiro", inc: "", area: 1.8, dim: 1.0, reduzida: 1.2 },
area_servico: { rotulo: "área de serviço", inc: "", area: 1.5, dim: null }
},
naoCobre: "" },
poco: { artCirculo: "-", nivelCirculo: "C", circulo: 1.5, facesMin: 3, artArea: "-", nivelArea: "C", areaProlongada: 6.0, areaTransitoria: 4.0, divisa: "", antes: "" },
sanitario: null,
classes: {
pendentes: { area_servico: { usar: "prolongada", texto: "A classificação da área de serviço depende do código de obras do município. Usada a regra MAIS EXIGENTE (permanência prolongada: iluminação 1/6, ventilação 1/12). Pendência: conferir o código de obras do município." } },
porTipo: { garagem: "transitoria" }
}
}
};
function l(D) {
var E = String(D == null ? "" : D).toLowerCase(), F = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ü": "u", "ç": "c" };
E = E.replace(/[áàâãéêíóôõúüç]/g, function (G) { return F[G] || G; });
return E.replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}
function m(D) {
var E = null, F = "", G, H, I;
if (D && typeof D === "object") {
if (D.iluminacao && D.ventilacao) { E = f(D); F = String(D.nome || ""); }
else { F = String(D.municipio || D.id || D.nome || D.local || D.endereco || ""); }
} else F = String(D == null ? "" : D);
var J = l(F);
if (!E) {
var K = Object.keys(k);
for (G = 0; G < K.length && !E; G++) {
var L = k[K[G]];
if (!L.padrao && (J === L.id || L.sin.some(function (N) { return (" " + J + " ").indexOf(" " + N + " ") >= 0; }))) E = f(L);
}
}
var M = !!E;
if (!E) { E = f(k.nacional); if (J) E.aviso = "Município \"" + String(F).trim() + "\" sem regra cadastrada: usado o padrão nacional conservador — conferir o código de obras do município."; }
E.reconhecido = M; E.entrada = F;
return E;
}
function n(D) { return i[D] ? D : j; }
function o() { return Object.keys(k).map(function (D) { return { id: D, nome: k[D].nome, padrao: !!k[D].padrao }; }); }
function p(D, E, F) {
if (!E || E === "-") return D.sigla;
return D.sigla + ", art. " + E + (F ? ", " + F : "");
}
function q(D, E, F) {
var G = D.classes && D.classes.pendentes ? D.classes.pendentes[E] : null;
if (G) return { classe: G.usar, pendente: true, texto: G.texto };
return { classe: F, pendente: false, texto: "" };
}
function r(D, E) {
if (!D || !D.iluminacao || !E) return null;
var F = E === "transitoria" ? D.iluminacao.transitoria : D.iluminacao.prolongada;
return { valor: F.fracao, art: D.iluminacao.art, inc: F.inc, nivel: D.iluminacao.nivel, texto: E === "transitoria" ? "1/8" : "1/6", citacao: p(D, D.iluminacao.art, F.inc) };
}
function s(D, E, F) {
var G = F[0] - E[0], H = F[1] - E[1], I = G * G + H * H, J = I > 0 ? Math.max(0, Math.min(1, ((D[0] - E[0]) * G + (D[1] - E[1]) * H) / I)) : 0;
var K = E[0] + G * J, L = E[1] + H * J;
return Math.sqrt((D[0] - K) * (D[0] - K) + (D[1] - L) * (D[1] - L));
}
function t(D, E) {
var F = false;
for (var G = 0, H = E.length - 1; G < E.length; H = G++) {
var I = E[G], J = E[H];
if ((I[1] > D[1]) !== (J[1] > D[1]) && D[0] < (J[0] - I[0]) * (D[1] - I[1]) / (J[1] - I[1] + 1e-15) + I[0]) F = !F;
}
return F;
}
function u(D) {
var E = Infinity, F = Infinity, G = -Infinity, H = -Infinity;
D.forEach(function (I) { E = Math.min(E, I[0]); F = Math.min(F, I[1]); G = Math.max(G, I[0]); H = Math.max(H, I[1]); });
return [E, F, G, H];
}
function v(D, E) { var F = Infinity; for (var G = 0; G < E.length; G++) F = Math.min(F, s(D, E[G], E[(G + 1) % E.length])); return F; }
function w(D) {
if (!D || D.length < 3) return 0;
var E = u(D), F = Math.max(0.05, Math.min(E[2] - E[0], E[3] - E[1]) / 40), G = [], H, I;
for (H = E[0] + F / 2; H < E[2]; H += F) for (I = E[1] + F / 2; I < E[3]; I += F) if (t([H, I], D)) G.push({ p: [H, I], d: v([H, I], D) });
if (!G.length) return 0;
G.sort(function (K, L) { return L.d - K.d; });
var J = 0;
G.slice(0, 6).forEach(function (K) {
var L = K.p.slice(), M = K.d, N = F;
while (N > 0.0005) {
var O = false;
[[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (P) {
var Q = [L[0] + P[0] * N, L[1] + P[1] * N];
if (!t(Q, D)) return;
var R = v(Q, D); if (R > M + 1e-12) { M = R; L = Q; O = true; }
});
if (!O) N /= 2;
}
if (M > J) J = M;
});
return 2 * J;
}
function x(D, E, F, G) {
var H = D && D.profundidade;
G = b(G);
if (!H || !(E > 0) || !F || F.length < 3 || !G.length) return null;
var I = u(F), J = Math.max(0.1, Math.sqrt(Math.max(0, (I[2] - I[0]) * (I[3] - I[1])) / 4000)), K = F.map(function (O) { return [O[0], O[1]]; }), L, M;
for (L = I[0] + J / 2; L < I[2]; L += J) for (M = I[1] + J / 2; M < I[3]; M += J) if (t([L, M], F)) K.push([L, M]);
var N = null;
K.forEach(function (O) {
var P = null;
G.forEach(function (Q) {
var R = s(O, Q.a, Q.b), S = (Q.interno ? H.interno : H.externo) * E, T = R / S;
if (!P || T < P.r) P = { r: T, d: R, lim: S, interno: !!Q.interno };
});
if (!N || P.r > N.r) N = { r: P.r, d: P.d, lim: P.lim, interno: P.interno, ponto: O };
});
if (!N) return null;
return { maxima: d(N.d), limite: d(N.lim), ponto: N.ponto, interno: N.interno, ok: N.r <= 1 + 1e-9, fator: N.interno ? H.interno : H.externo, pe: E, citacao: p(D, H.art, N.interno ? "II" : "I"), nivel: H.nivel };
}
function y(D, E, F) {
var G = b(D), H = null;
for (var I = 0; I < G.length; I++) {
var J = G[I], K = G[(I + 1) % G.length], L = K[0] - J[0], M = K[1] - J[1], N = F[0] * M - F[1] * L;
if (Math.abs(N) < 1e-12) continue;
var O = J[0] - E[0], P = J[1] - E[1], Q = (O * M - P * L) / N, R = (O * F[1] - P * F[0]) / N;
if (Q > 1e-9 && R >= -1e-9 && R <= 1 + 1e-9 && (!H || Q < H.dist)) H = { dist: d(Q), lado: I };
}
return H;
}
function z(D, E) {
var F = D && D.peDireito; if (!F) return null;
var G = E === "transitoria" || E === "semPermanencia";
return { valor: G ? F.transitoria : F.demais, inc: G ? "I" : "II", art: F.art, nivel: F.nivel, citacao: p(D, F.art, G ? "I" : "II") };
}
function A(D, E, F) {
F = F || {};
var G = [], H = D.gravidadeNovas || "aviso", I = 0.005;
function J(W, X, Y, Z, _, $, aa) { G.push({ codigo: W, gravidade: X, nivel: Y, titulo: Z, texto: _, art: $, solucao: aa, ambiente: E.id }); }
var K = D.classes && D.classes.porTipo && D.classes.porTipo[E.tipoId] ? D.classes.porTipo[E.tipoId] : E.classe;
if (K && E.tipoId !== "escada" && E.pe > 0) {
var L = z(D, K), M = c(E.peMedio, null);
if (L && E.pe < L.valor - I && M != null && M > E.pe + 0.01 && M >= L.valor - I) J("ESQ_PE_DIREITO", "aviso", L.nivel, "\"" + E.nome + "\": forro a " + e(E.pe) + " m no ponto mais baixo (média " + e(M) + " m; mínimo " + e(L.valor) + " m)",
"O forro é inclinado ou cobre só parte do ambiente: a menor altura é " + e(E.pe) + " m e a média é " + e(M) + " m. O pé-direito mínimo é " + e(L.valor) + " m, medido do piso ao forro acabados (" + L.citacao + "), e o texto lido não diz onde medir em forro inclinado ou rebaixo parcial — ponto a confirmar com " + (D.orgao || "a Prefeitura") + ".", L.citacao,
"Confirme o critério com " + (D.orgao || "a Prefeitura") + "; para eliminar a dúvida, suba o ponto mais baixo do forro para " + e(L.valor) + " m.");
else if (L && E.pe < L.valor - I) J("ESQ_PE_DIREITO", H, L.nivel, "\"" + E.nome + "\": pé-direito " + e(E.pe) + " m < " + e(L.valor) + " m",
"Pé-direito mínimo de " + (K === "transitoria" ? "permanência transitória" : "os demais compartimentos") + ": " + e(L.valor) + " m, medido do piso ao forro acabados (" + L.citacao + ").", L.citacao,
"Aumente a altura das paredes/do forro do ambiente para " + e(L.valor) + " m ou mais.");
}
var N = D.areaMinima;
if (N && N.itens && N.itens[E.tipoId]) {
var O = N.itens[E.tipoId], P = n(F.uso);
if (N.soResidencial && P === "nao_residencial") return G;
var Q = O.area, R = "", S = false, T = p(D, N.art, O.inc ? O.inc : "");
if (O.grupo === "dormitorio") {
var U = b(F.dormitorios).slice().sort(function (W, X) { return X.area - W.area; });
if (U.length > 1 && U[0].id !== E.id) { Q = O.demais; R = " (havendo mais de um dormitório, os demais podem ter " + e(O.demais) + " m²)"; }
}
if (O.reduzida) {
if (E.area >= O.area - I) Q = O.area;
else if (E.area >= O.reduzida - I) {
if (c(F.nBanheiros, 1) > 1) Q = O.reduzida;
else { S = true; J("ESQ_AREA_MINIMA", "aviso", N.nivel, "\"" + E.nome + "\": " + e(E.area) + " m² só vale com lavatório fora do banheiro",
"O banheiro com vaso, chuveiro e lavatório tem mínimo de " + e(O.area) + " m²; cai para " + e(O.reduzida) + " m² quando o lavatório é externo ou há mais de um banheiro (" + T + "). Há um banheiro só e o modelo não diz onde está o lavatório: confirme.", T,
"Ponha o lavatório fora do banheiro, ou aumente o banheiro para " + e(O.area) + " m², ou preveja outro banheiro."); }
} else Q = O.reduzida;
}
if (!S && E.area < Q - I) J("ESQ_AREA_MINIMA", H, N.nivel, "\"" + E.nome + "\": " + e(E.area) + " m² < " + e(Q) + " m²",
"Área mínima de " + O.rotulo + ": " + e(Q) + " m²" + R + " (" + T + ").", T, "Aumente o ambiente para " + e(Q) + " m² ou mais.");
if (O.dim && E.pts) {
var V = w(E.pts);
if (V < O.dim - 0.01) J("ESQ_AREA_MINIMA", H, N.nivel, "\"" + E.nome + "\": dimensão mínima " + e(V) + " m < " + e(O.dim) + " m",
"A dimensão mínima de " + O.rotulo + " é " + e(O.dim) + " m — o diâmetro do círculo inscrito no plano horizontal do compartimento (" + p(D, N.art, "parágrafo único") + ").", p(D, N.art, "parágrafo único"),
"Alargue o ambiente até caber um círculo de " + e(O.dim) + " m.");
}
}
return G;
}
function B(D, E, F) {
var G = D && D.poco, H = [], I = D.gravidadeNovas || "aviso";
if (!G) return H;
function J(P, Q, R, S, T, U, V) { H.push({ codigo: P, gravidade: Q, nivel: R, titulo: S, texto: T, art: U, solucao: V, ambiente: E.id }); }
var K = w(E.pts), L = p(D, G.artCirculo), M = p(D, G.artArea);
if (K < G.circulo - 0.01) J("ESQ_POCO", I, G.nivelCirculo, "\"" + E.nome + "\": cabe um círculo de só " + e(K) + " m (mínimo " + e(G.circulo) + " m)",
"Claraboia (espaço interno descoberto, fechado em 3 ou mais faces pela edificação) precisa comportar um círculo de diâmetro mínimo de " + e(G.circulo) + " m (" + L + ", redação da LC 739/2022).", L, "Alargue o poço até caber um círculo de " + e(G.circulo) + " m.");
var N = b(F).some(function (P) { return P.classe === "prolongada"; }), O = N ? G.areaProlongada : G.areaTransitoria;
if (E.area < O - 0.005) J("ESQ_POCO", I, G.nivelArea, "\"" + E.nome + "\": " + e(E.area) + " m² < " + e(O) + " m²",
"Espaço interno descoberto: área mínima de " + e(G.areaProlongada) + " m² para compartimentos de permanência prolongada e " + e(G.areaTransitoria) + " m² para os de permanência transitória (" + M + "). Este serve " + (N ? "permanência prolongada" : "permanência transitória") + ".", M, "Aumente o poço para " + e(O) + " m² ou mais.");
if (E.faces != null && E.faces < G.facesMin) J("ESQ_POCO", "aviso", G.nivelCirculo, "\"" + E.nome + "\": fechado em " + E.faces + " face(s)",
"A claraboia é \"fechada em 03 (três) ou mais faces\" da área edificada (" + L + ").", L, "Confira se o poço é cercado por edificação em 3 faces ou mais; com menos, ele é pátio/recuo, não claraboia.");
return H;
}
var C = {
MUNICIPIOS: k, USOS: i, USO_PADRAO: j, CONFERIR_UDI: g, CONFERIR_NAC: h,
resolver: m, listaMunicipios: o, usoValido: n, normalizar: l, cita: p,
classeEfetiva: q, fracao: r, peDireitoMinimo: z, conferirAmbiente: A, conferirPoco: B,
profundidade: x, raioDivisa: y, circuloInscrito: w, distSeg: s, dentroPol: t
};
a.EsqCodigo = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
