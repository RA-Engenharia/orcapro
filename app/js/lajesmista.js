/*RA:4b71770851fa66cf73765aa2c6fcac3c:1cd8b26a9d47c2f514bdb95150afd01f*/
(function (a) {
"use strict";
function b(R, S) { if (a[R]) return a[R]; if (typeof require === "function") { try { return require(S); } catch (T) {} } return null; }
var c = b("LajesMistaDados", "./lajesmistadados.js");
var d = 101.971621;
var e = 100;
var f = 1e-9;
var g = 9.80665;
function h(R, S) { if (R == null || R === "") return S; var T = Number(R); return isFinite(T) ? T : S; }
function i(R) { return Math.round(R * 100) / 100; }
function j(R) { return Math.round(R * 1000) / 1000; }
function k(R) { return Math.round(R * 10000) / 10000; }
function l(R) { return R == null ? R : JSON.parse(JSON.stringify(R)); }
function m(R) { return Array.isArray(R) ? R : []; }
function n(R) {
if (!c || !R || !R.fonte) return "";
var S = c.fontes[R.fonte.id];
return S ? (S.fabricante + " — " + S.documento + " (" + S.data + "), p. " + R.fonte.pag) : String(R.fonte.id);
}
var o = [];
function p() { return c ? c.tipos : []; }
function q(R) { var S = null; p().forEach(function (T) { if (T.id === R) S = T; }); return S; }
function r() {
var R = [];
p().forEach(function (S) { S.series.forEach(function (T) { R.push({ tipo: S, serie: T }); }); });
return R.concat(o.map(function (S) { return { tipo: q(S.tipoId), serie: S }; }));
}
function s(R) { var S = null; r().forEach(function (T) { if (T.serie.id === R) S = T.serie; }); return S; }
function t(R) { var S = null; r().forEach(function (T) { if (T.serie.id === R) S = T.tipo; }); return S; }
function u(R) {
var S = R || {};
return r().filter(function (T) {
var U = T.serie;
if (S.tipo && T.tipo && T.tipo.id !== S.tipo) return false;
if (S.fabricante && String(U.fabricante || "").toLowerCase().indexOf(String(S.fabricante).toLowerCase()) < 0) return false;
if (S.perfil && U.perfil !== S.perfil) return false;
if (S.fonte && U.fonte && U.fonte.id !== S.fonte) return false;
if (S.semUsuario && U.usuario) return false;
return true;
}).map(function (T) { return T.serie; });
}
function v(R) { return !!(R && R.tabela && (R.tabela.tipo === "sobrecarga-por-vao-apoios" || R.tabela.tipo === "sobrecarga-por-vao-unica")); }
function w(R) { return !!(R && R.tabela && R.tabela.tipo === "carga-por-espacamento"); }
function x(R) {
var S = R.tabela;
if (S.tipo === "sobrecarga-por-vao-unica") return S.linhas.map(function (T) { return { hCm: T.hMm / 10, uso: T.uso }; });
return S.sistemas[0].linhas.map(function (T) { return { hCm: T.h }; });
}
function y(R, S) { var T = null; R.tabela.linhas.forEach(function (U) { if (Math.abs(U.hMm / 10 - S) < f) T = U; }); return T; }
function z(R, S) { var T = null; m(R.concreto).forEach(function (U) { if (U.h === S) T = U; }); return T; }
function A(R, S) { for (var T = 0; T < R.length; T++) if (R[T] >= S - f) return T; return -1; }
var B = 1.0, C = "revestimento NÃO informado: adotado o padrão de 1,0 kN/m² (100 kgf/m²) — informe o revestimento real";
function D(R) {
var S = R.sobrecargaKnM2 != null ? h(R.sobrecargaKnM2, NaN) : (R.sobrecargaKgfM2 != null ? h(R.sobrecargaKgfM2, NaN) / d : NaN);
var T = R.revestimentoKnM2 == null && R.revestimentoKgfM2 == null;
var U = T ? B : (R.revestimentoKnM2 != null ? h(R.revestimentoKnM2, 0) : h(R.revestimentoKgfM2, 0) / d);
return { acidKn: S, revKn: U, totalKn: S + U, revAssumido: T };
}
var E = { simples: 2, duplo: 3, duplos: 3, triplo: 4, triplos: 4 };
function F(R) {
var S = R.apoio == null ? "simples" : R.apoio;
if (S === "balanco" || S === "balanço") return { balanco: true, nome: "balanço" };
if (typeof S === "number" || /^\d+$/.test(String(S))) { var T = Number(S); return { apoios: T, nome: T + " apoios" }; }
if (E[S]) return { apoios: E[S], nome: S };
return { invalido: String(S) };
}
function G(R, S, T) {
var U = { serieId: R.id, designacao: R.designacao, fonte: n(R), hCm: T, ok: false, status: "", avisos: [], notas: [] };
var V = h(S.vaoM, NaN), W = D(S), X = R.tabela;
if (W.revAssumido) U.avisos.push(C);
if (!isFinite(V) || V <= 0) { U.status = "entrada"; U.motivo = "informe o vão (m)"; return U; }
if (!isFinite(W.acidKn) || W.acidKn < 0) { U.status = "entrada"; U.motivo = "informe a sobrecarga (kN/m² ou kgf/m²)"; return U; }
if (R.usuario && R.usuario.geometriaAlterada && !(X && X.origem === "usuario")) {
U.status = "parametro-do-usuario"; U.parametroDoUsuario = true;
U.motivo = "série duplicada com parâmetros alterados: a tabela do fabricante NÃO vale para esta geometria; informe a tabela própria (origem \"usuario\") ou verifique pelo cálculo da laje mista (NBR 8800/14323) fora deste catálogo";
return U;
}
var Y = F(S);
if (Y.invalido) { U.status = "entrada"; U.motivo = "apoio \"" + Y.invalido + "\" não reconhecido (simples, duplo, triplo ou balanco)"; return U; }
if (Y.balanco) { U.status = "balanco"; U.motivo = "laje em balanço: as fontes só trazem o vão máximo sem escoramento do balanço, não há tabela de carga (consultar o fabricante)"; return U; }
U.demandaKnM2 = j(W.totalKn); U.apoio = Y.nome;
U.notas.push("carga SOBREPOSTA = revestimento + sobrecarga = " + j(W.totalKn) + " kN/m² (o peso próprio da laje não entra: as tabelas já o descontam)");
var Z, _, $, aa = null;
if (X.tipo === "sobrecarga-por-vao-unica") {
var ba = y(R, T);
if (!ba) { U.status = "altura-fora-da-tabela"; U.motivo = "altura " + T + " cm não consta da tabela desta série"; return U; }
var ca = A(X.vaosM, V);
if (ca < 0) { U.status = "vao-fora-da-tabela"; U.motivo = "vão " + V + " m acima do maior vão tabelado (" + X.vaosM[X.vaosM.length - 1] + " m)"; return U; }
_ = X.vaosM[ca]; Z = ba.cargasKnM2[ca];
var da = Y.apoios === 2 ? "simples" : (Y.apoios === 3 ? "duplos" : (Y.apoios === 4 ? "triplos" : null));
if (!da) { U.status = "apoio-sem-tabela"; U.motivo = "o catálogo trata vão simples, duplos (3 apoios) e triplos (4 apoios); " + Y.nome + " não consta"; return U; }
var ea = ba.vaoMaxSemEscoramentoM[da];
$ = V > ea + f ? "necessario" : "dispensado";
U.vaoMaxSemEscoramentoM = ea;
U.pesoProprioKnM2 = ba.pesoProprioKnM2; U.uso = ba.uso;
if (Z >= X.limiteTabelaKnM2 - f) U.notas.push("o valor tabelado (" + Z + " kN/m²) é o LIMITE impresso da tabela (\"20,00\"), não a resistência máxima da laje");
if (ba.uso === "piso" && T * 10 < 140) U.avisos.push("Metform, p. 6 (Observações): \"Para lajes de piso, recomenda-se que a altura total de concreto seja maior ou igual a 140 mm\" (altura " + (T * 10) + " mm; o texto da fonte não diz se a altura é da laje ou só do concreto: conferir com o fabricante)");
} else {
var fa = null; X.sistemas.forEach(function (ka) { if (ka.apoios === Y.apoios) fa = ka; });
if (!fa) { U.status = "apoio-sem-tabela"; U.motivo = "o catálogo trata 2, 3 e 4 apoios; " + Y.nome + " não consta"; return U; }
var ga = null; fa.linhas.forEach(function (ka) { if (ka.h === T) ga = ka; });
if (!ga) { U.status = "altura-fora-da-tabela"; U.motivo = "altura " + T + " cm não consta da tabela desta série"; return U; }
var ha = A(fa.vaosM, V);
if (ha < 0) { U.status = "vao-fora-da-tabela"; U.motivo = "vão " + V + " m acima do maior vão tabelado (" + fa.vaosM[fa.vaosM.length - 1] + " m)"; return U; }
if (ha >= ga.valoresDaNM2.length) { U.status = "vao-fora-da-tabela"; U.motivo = "para h = " + T + " cm o fabricante só tabela até " + fa.vaosM[ga.valoresDaNM2.length - 1] + " m (vão " + V + " m → célula vazia da tabela)"; return U; }
_ = fa.vaosM[ha];
var ia = null; m(fa.suspeitas).forEach(function (ka) { if (ka.h === T && ka.i === ha) ia = ka; });
if (ia) { U.status = "celula-suspeita"; U.motivo = "a célula impressa (h " + T + " cm, vão " + _ + " m, " + ia.valor + " daN/m²) é incoerente com a altura vizinha (a sobrecarga diminuiu ao aumentar a laje): erro de impressão provável do catálogo; pedir o valor ao fabricante (o motor não corrige o número impresso)"; return U; }
Z = ga.valoresDaNM2[ha] / e;
$ = ga.comEscoramento[ha] ? "necessario" : "dispensado";
U.vaoMaxSemEscoramentoM = fa.vaoMaxSemEscoramentoM;
var ja = z(R, T);
if (ja) U.pesoProprioKnM2 = j(ja.pesoPropriokgM2 * g / 1000);
}
U.vaoTabelaM = _; U.capacidadeKnM2 = j(Z); U.escoramento = $;
if (Z < W.totalKn - f) { U.status = "carga-acima-da-tabela"; U.motivo = "carga sobreposta " + j(W.totalKn) + " kN/m² > " + j(Z) + " kN/m² tabelados (h " + T + " cm, vão " + _ + " m, " + Y.nome + ")"; return U; }
U.ok = true; U.status = "ok";
if ($ === "necessario") U.avisos.push("vão " + V + " m exige ESCORAMENTO durante a concretagem (acima do vão máximo sem escoramento de " + U.vaoMaxSemEscoramentoM + " m ou célula \"com escoramento\"); o nº de linhas de escora não consta da fonte");
if (Y.apoios > 2) U.avisos.push("apoio contínuo (" + Y.nome + "): prever armadura negativa sobre os apoios intermediários (Perfilor, p. 2) — a malha de retração não resiste a momento negativo");
U.avisos.push("verificação normativa (Anexo C da NBR 14323 segundo o fabricante), cargas concentradas/lineares, conectores de viga mista, vibração e incêndio acima de 30 min: do calculista; este catálogo não substitui");
return U;
}
function H(R, S) {
var T = { serieId: R.id, designacao: R.designacao, fonte: n(R), ok: false, status: "", avisos: [], notas: [] };
var U = h(S.vaoM, NaN), V = D(S), W = R.tabela;
if (V.revAssumido) T.avisos.push(C);
if (!isFinite(U) || U <= 0) { T.status = "entrada"; T.motivo = "informe o vão (distância entre apoios, m)"; return T; }
if (!isFinite(V.acidKn) || V.acidKn < 0) { T.status = "entrada"; T.motivo = "informe a sobrecarga (kN/m² ou kgf/m²)"; return T; }
if (R.usuario && R.usuario.geometriaAlterada && !(W && W.origem === "usuario")) {
T.status = "parametro-do-usuario"; T.parametroDoUsuario = true;
T.motivo = "série duplicada com parâmetros alterados: a tabela do fabricante NÃO vale para este painel; informe a tabela própria (origem \"usuario\") ou verifique fora deste catálogo";
return T;
}
var X = F(S);
if (X.invalido) { T.status = "entrada"; T.motivo = "apoio \"" + X.invalido + "\" não reconhecido"; return T; }
if (X.balanco) { T.status = "balanco"; T.motivo = "balanços e beirais: o fabricante não recomenda (Decorlit, manual p. 7)"; return T; }
if (S.ambiente === "externo") { T.status = "uso-nao-recomendado"; T.motivo = "área externa: o fabricante não recomenda o Painel Wall como laje (Decorlit, manual p. 7)"; return T; }
if (S.ambiente === "umido") T.avisos.push("área úmida: exige impermeabilização correta, detalhada por especialista (Decorlit, manual p. 7; Eternit, p. 3)");
var Y = X.apoios != null ? X.apoios : (S.apoio == null ? null : X.apoios);
if (S.apoio == null) T.notas.push("nº de apoios não informado: assumido o mínimo do fabricante (3 apoios igualmente distanciados)");
else if (Y < W.apoiosMin) { T.status = "apoios-insuficientes"; T.motivo = "o fabricante exige no mínimo " + W.apoiosMin + " apoios (laje contínua sobre 3 apoios ou mais); informado: " + Y; return T; }
var Z = 0, _ = 0;
m(R.dimensoes).forEach(function (ca) { if (ca.pesoKgM2 > _) _ = ca.pesoKgM2; });
Z = _;
var $ = V.totalKn * d + Z;
T.demandaKgfM2 = i($); T.pesoProprioKgfM2 = Z;
T.notas.push("demanda = sobrecarga + revestimento + peso próprio do painel (" + Z + " kgf/m²) = " + i($) + " kgf/m²: a fonte não diz se a carga publicada já inclui o peso próprio (somado por segurança)");
var aa = -1;
W.opcoes.forEach(function (ca, da) { if (aa < 0 && ca.espacamentoMm / 1000 >= U - f) aa = da; });
if (aa < 0) { T.status = "vao-fora-da-tabela"; T.motivo = "espaçamento entre apoios " + U + " m acima do máximo do fabricante (" + W.opcoes[W.opcoes.length - 1].espacamentoMm / 1000 + " m)"; return T; }
var ba = W.opcoes[aa];
T.espacamentoTabelaM = ba.espacamentoMm / 1000;
if (ba.cargaKgfM2 == null) { T.status = "nao-atende"; T.motivo = "o fabricante marca \"–\" (não atende) para esta espessura com apoios a " + ba.espacamentoMm + " mm"; return T; }
T.capacidadeKgfM2 = ba.cargaKgfM2;
if (ba.cargaKgfM2 < $ - f) { T.status = "carga-acima-da-tabela"; T.motivo = "demanda " + i($) + " kgf/m² > " + ba.cargaKgfM2 + " kgf/m² (apoios a " + ba.espacamentoMm + " mm)"; return T; }
T.ok = true; T.status = "ok";
T.avisos.push("o Painel Wall só serve como laje SECA (piso exige revestimento); sem tráfego de empilhadeira/paleteira sem proteção e sem automotores; carga concentrada: " + (R.resistencias && R.resistencias.concentradaKgf ? R.resistencias.concentradaKgf + " kgf (fabricante)" : "consultar o fabricante"));
T.avisos.push("a estrutura de apoio (perfis metálicos/madeira) é dimensionada à parte: este catálogo só diz o que o painel aguenta entre apoios");
return T;
}
function I(R, S, T) {
S = S || {};
if (w(R)) return H(R, S);
if (v(R)) {
if (T == null) T = S.hCm;
if (T == null) return { serieId: R.id, designacao: R.designacao, fonte: n(R), ok: false, status: "entrada", motivo: "informe a altura total da laje (hCm)", avisos: [], notas: [] };
return G(R, S, Number(T));
}
return { serieId: R.id, ok: false, status: "tipo-de-tabela", motivo: "tipo de tabela desconhecido", avisos: [], notas: [] };
}
function J(R, S, T) {
S = S || {};
var U = { serieId: R.id, fonte: n(R), porM2: {}, publicado: {}, assumidos: [] };
if (w(R)) {
U.porM2.paineisM2 = 1; U.porM2.paineis = [];
m(R.dimensoes).forEach(function (Z) { U.porM2.paineis.push({ larguraMm: Z.larguraMm, comprimentoMm: Z.comprimentoMm, pecasPorM2: k(1 / Z.areaM2) }); });
U.publicado.pesoProprioKgfM2 = T && T.pesoProprioKgfM2 != null ? T.pesoProprioKgfM2 : m(R.dimensoes).reduce(function (Z, _) { return Math.max(Z, _.pesoKgM2); }, 0);
U.publicado.espessuraMm = R.espessuraMm;
var V = T && T.espacamentoTabelaM != null ? T.espacamentoTabelaM : h(S.vaoM, 0);
if (R.fabricante === "Decorlit" && V > 0) {
U.porM2.parafusos = i(1 / (V * 0.40));
U.assumidos.push("parafusos/m² = 1 ÷ (espaçamento dos apoios × 0,40 m): o manual da Decorlit (p. 13) manda um parafuso a cada 40 cm em cada apoio; perdas e bordas não contadas");
} else U.assumidos.push("a ficha da Eternit não dá espaçamento de parafusos: parafusos/m² não calculados");
return U;
}
var W = h(S.hCm, NaN); if (T && T.hCm != null) W = T.hCm;
if (!isFinite(W)) { U.assumidos.push("altura não informada: quantitativos de concreto e tela não calculados"); return U; }
U.hCm = W;
if (R.tabela.tipo === "sobrecarga-por-vao-unica") {
var X = y(R, W);
if (!X) { U.assumidos.push("altura fora da tabela"); return U; }
U.publicado.consumoConcretoM3M2 = X.consumoConcretoM3M2; U.publicado.pesoProprioKnM2 = X.pesoProprioKnM2; U.publicado.pesoChapaKgM2 = R.fisicas.pesoKgM2;
U.porM2.concretoM3 = X.consumoConcretoM3M2; U.porM2.chapaKg = R.fisicas.pesoKgM2; U.porM2.telaKg = X.tela.pesoKgM2; U.tela = { denominacao: X.tela.denominacao, composicao: X.tela.composicao };
} else {
var Y = z(R, W);
if (!Y) { U.assumidos.push("altura fora da tabela"); return U; }
U.publicado.consumoConcretoM3M2 = k(Y.volumeDm3M2 / 1000); U.publicado.pesoProprioKgfM2 = Y.pesoPropriokgM2; U.publicado.pesoChapaKgM2 = R.fisicas.pesoKgM2;
U.porM2.concretoM3 = U.publicado.consumoConcretoM3M2; U.porM2.chapaKg = R.fisicas.pesoKgM2;
if (Y.tela) { U.tela = { denominacao: Y.tela.denominacao, composicao: Y.tela.composicao }; U.assumidos.push("peso da tela (kg/m²) não publicado pela Perfilor: só a denominação Q e a composição"); }
else U.assumidos.push("tela: a Perfilor só especifica a malha até 20 cm de laje (esta altura fica sem tela especificada)");
}
return U;
}
function K(R) {
R = R || {};
var S = u({ tipo: R.tipo, fabricante: R.fabricante, perfil: R.perfil }), T = [];
S.forEach(function (V) {
if (w(V)) {
var W = H(V, R);
var X = { serie: V.id, tipo: "painel-wall", designacao: V.designacao, fabricante: V.fabricante, h: V.espessuraMm / 10, resultado: W };
if (W.ok) X.quantitativos = J(V, R, W);
T.push(X);
} else if (v(V)) {
x(V).forEach(function (Y) {
if (R.hMinCm != null && Y.hCm < R.hMinCm - f) return;
if (R.hMaxCm != null && Y.hCm > R.hMaxCm + f) return;
if (Y.uso && Y.uso !== (R.uso || "piso")) return;
var Z = G(V, R, Y.hCm);
var _ = { serie: V.id, tipo: "steel-deck", designacao: V.designacao, fabricante: V.fabricante, h: Y.hCm, resultado: Z };
if (Z.ok) _.quantitativos = J(V, R, Z);
T.push(_);
});
}
});
var U = T.filter(function (V) { return V.resultado.ok; });
U.sort(function (V, W) {
var X = V.resultado.escoramento === "necessario" ? 1 : 0, Y = W.resultado.escoramento === "necessario" ? 1 : 0;
function Z(_) { return _.resultado.pesoProprioKnM2 != null ? _.resultado.pesoProprioKnM2 : (_.resultado.pesoProprioKgfM2 != null ? _.resultado.pesoProprioKgfM2 / d : 0); }
return (X - Y) || (V.h - W.h) || (Z(V) - Z(W));
});
return { ok: U.length > 0, melhor: U[0] || null, atendem: U, todas: T, avisos: [{ codigo: "catalogo", texto: "dados de catálogo de fabricante (" + (c ? c.rotulo : "") + "); a verificação normativa é do calculista" }],
rotulo: c ? c.rotulo : "", pendencias: c ? c.pendencias : [] };
}
var L = ["tChapaMm", "geometria", "fisicas", "espessuraMm", "dimensoes", "composicao", "densidadeKgM3"];
function M(R, S, T, U) {
var V = s(R);
if (!V) return { ok: false, motivo: "série \"" + R + "\" não existe" };
var W = l(V), X = S || {}, Y = [];
Object.keys(X).forEach(function (_) {
if (_ === "geometria" && X.geometria && typeof X.geometria === "object" && W.geometria) {
Object.keys(X.geometria).forEach(function ($) { if (JSON.stringify(W.geometria[$]) !== JSON.stringify(X.geometria[$])) Y.push("geometria." + $); W.geometria[$] = X.geometria[$]; });
return;
}
if (L.indexOf(_) >= 0 && JSON.stringify(W[_]) !== JSON.stringify(X[_])) Y.push(_);
W[_] = X[_];
});
W.id = T || (R + "-usuario-" + (o.length + 1));
if (s(W.id)) return { ok: false, motivo: "já existe uma série com o id \"" + W.id + "\"" };
W.designacao = U || (V.designacao + " (usuário)");
W.origemId = R; W.tipoId = (t(R) || {}).id;
W.usuario = { marca: "parâmetro do usuário", geometriaAlterada: Y.length > 0, camposAlterados: Y, de: R, fonteOriginal: n(V) };
var Z = [];
if (Y.length) Z.push("parâmetros alterados (" + Y.join(", ") + "): a tabela do fabricante deixa de valer; resultado SEM verificação do fabricante");
N(W).forEach(function (_) { Z.push(_); });
o.push(W);
return { ok: true, serie: W, avisos: Z };
}
function N(R) {
var S = [], T = R.geometria;
if (v(R) && T) {
if (Math.abs(T.valeMm + T.baseNervuraMm - T.passoMm) > 0.5) S.push("vale (" + T.valeMm + ") + base da nervura (" + T.baseNervuraMm + ") ≠ passo (" + T.passoMm + " mm)");
if (!(T.mesaSuperiorMm > 0 && T.mesaSuperiorMm < T.baseNervuraMm)) S.push("mesa superior (" + T.mesaSuperiorMm + " mm) precisa ser menor que a base da nervura (" + T.baseNervuraMm + " mm)");
if (!(R.tChapaMm > 0 && R.tChapaMm < 5)) S.push("espessura da chapa fora de 0 a 5 mm");
}
if (w(R) && !(R.espessuraMm > 0)) S.push("espessura do painel ausente");
return S;
}
function O() { o = []; }
function P(R) {
var S = R.geometria;
var T = S.passoMm / 1000, U = S.valeMm / 1000, V = S.mesaSuperiorMm / 1000, W = S.baseNervuraMm / 1000, X = S.alturaPerfilMm / 1000;
return { passo: T, vale: U, mesa: V, base: W, alma: (W - V) / 2, altura: X, t: R.tChapaMm / 1000, cobTela: (S.coberturaTelaMm || 20) / 1000 };
}
var Q = {
versao: 1, KGF_KN: d, dados: function () { return c; }, tipos: p, series: u, serie: s, tipoDaSerie: t,
alturasCm: x, consultar: I, escolher: K, quantitativos: J, duplicar: M, verificarGeometria: N,
limparUsuario: O, fonteTxt: n, perfilSteelDeck: P, ehSteelDeck: v, ehPainel: w
};
a.LajesMista = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
