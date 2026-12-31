/*RA:abda795e8f1b053e49fc252d999b159c:55fd930ebe9f3622fd3b621feb89d0e2*/
(function (a) {
"use strict";
function b(B) { var C = Number(B); return B != null && isFinite(C) && C > 0 && C < 1 ? ":" + Math.round((1 - C) * 100) / 100 : ""; }
function c() { return a.BimTelhado || null; }
function d() { return a.BimTelhadoEstrut || null; }
function e() { return a.BimFundacao || null; }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (B) { return false; } }
function g(B) { return Array.isArray(B) ? B : []; }
function h(B) { return typeof B === "number" && isFinite(B); }
function i(B, C) { if (B == null || B === "") return C; var D = parseFloat(String(B).replace(",", ".")); return isFinite(D) ? D : C; }
function j(B, C) { var D = Number(B); return isFinite(D) ? D.toFixed(C == null ? 2 : C).replace(".", ",") : "—"; }
function k(B, C, D) { return { id: B, rotulo: C, leitura: true, valor: D == null || D === "" ? "—" : D }; }
function l(B) { var C = 0, D = g(B).length; for (var E = 0; E < D; E++) { var F = B[E], G = B[(E + 1) % D]; C += F.x * G.z - G.x * F.z; } return C / 2; }
function m(B) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(B); } catch (C) {} }
var n = {
telhado: { modo: "retangulo", aguas: 4, inclinacao: 30, beiral: 0.5, tipoId: "generico-8", deslocBase: null, comprimentoExtrusao: null, modelo: "auto", madCalc: "nao", beiralMexido: false,
ref: "beiral", comp: null, larg: null, seguir: null,
conjunto: false, forroTipoId: "drywall-12_5-madeira", v0: null,
forma: null, formaParams: {}, cor: null },
fundacao: { tipoFundacao: "sapata", largura: 1.2, comprimento: 1.2, altura: 0.4, alturaBase: null, larguraTopo: null, comprimentoTopo: null,
nEstacas: 2, diametro: 0.3, comprimentoEstaca: 6, espacamento: 0.9, deslocTopo: 0, taxaAco: null, fck: null, lastro: 0.05, folga: 0, terreno: 0, radierModo: "retangulo" },
borda: { tipoBorda: "calha" }
};
var o = { sapata: "Sapata isolada", bloco: "Bloco sobre estacas", estaca: "Estaca", baldrame: "Baldrame (viga de fundação)", corrida: "Sapata corrida", radier: "Radier" };
(function () {
var B = a.BimRibbon; if (!B) return;
B.SOBRE_MODELADOR = B.SOBRE_MODELADOR || {};
B.SOBRE_MODELADOR.cobertura = { emBreve: false, tipo: "alterna", rotulo: "Telhado", dica: "Telhado: na barra da ferramenta, o TIPO (1 água, 2 águas, várias águas) e o DESENHO — retângulo (dois cantos), LINHA (início e fim do beiral ou da cumeeira e o lado do caimento) ou POR CORTE (a linha do perfil e onde começa e termina); no de 1 água, \"Seguir inclinação de…\" uma peça. Também por PERÍMETRO (contorno qualquer — L, T, U), inclinação POR ARESTA (a aresta que não define vira oitão), beiral; ou por EXTRUSÃO. Espigão, rincão e cumeeira saem sozinhos; área inclinada, projeção e as linhas no quantitativo. As paredes com \"anexar topo\" sobem até ele." };
B.SOBRE_MODELADOR.fundacao = { emBreve: false, tipo: "alterna", dica: "Fundação: sapata (reta ou chanfrada), bloco sobre 1 a 6 estacas, estaca, baldrame, sapata corrida e radier. Volume, fôrma, lastro, escavação, reaterro e o aço pela taxa (kg/m³) no quantitativo e no Orçamento do modelo." };
})();
function p(B, C) { return { x: B, z: C }; }
function q(B, C) { return B.map(function (D, E) { var F = { x: Math.round(D.x * 1e6) / 1e6, z: Math.round(D.z * 1e6) / 1e6 }; if (C[E] === false) F.d = false; return F; }); }
function r(B) {
var C = B.length, D = 0, E = 0, F = [];
B.forEach(function (T) { D += T.x / C; E += T.z / C; });
for (var G = 0; G < C; G++) {
if (B[G].d === false) continue;
var H = B[G], I = B[(G + 1) % C], J = (H.x + I.x) / 2, K = (H.z + I.z) / 2, L = I.x - H.x, M = I.z - H.z, N = Math.sqrt(L * L + M * M); if (!(N > 1e-6)) continue;
var O = -M / N, P = L / N; if ((D - J) * O + (E - K) * P < 0) { O = -O; P = -P; }
var Q = Math.abs((D - J) * O + (E - K) * P), R = Math.min(Q * 0.8, 2.5), S = Math.min(Q * 0.15, 0.3);
F.push({ de: p(J + O * R, K + P * R), ate: p(J + O * S, K + P * S), dir: p(-O, -P), aresta: G });
}
return F;
}
function s(B, C, D, E) {
E = E || {};
if (!B || !C) return { ok: false, motivo: "Clique o início e o fim da linha do telhado." };
var F = C.x - B.x, G = C.z - B.z, H = Math.sqrt(F * F + G * G);
if (!(H > 1e-6)) return { ok: false, motivo: "A linha do telhado precisa de comprimento." };
var I = F / H, J = G / H;
if (h(E.comprimento) && E.comprimento > 0) H = E.comprimento;
if (!(H > 0.3)) return { ok: false, motivo: "Linha curta demais para o telhado (mínimo 0,30 m)." };
var K = -J, L = I, M = 1, N = null;
if (D) { var O = (D.x - B.x) * K + (D.z - B.z) * L; M = O < 0 ? -1 : 1; N = Math.abs(O); }
if (h(E.largura) && E.largura > 0) N = E.largura;
if (N == null) return { ok: false, motivo: "Clique para que lado é o caimento." };
if (!(N > 0.3)) return { ok: false, motivo: "Clique mais longe da linha: a água precisa de largura (mínimo 0,30 m)." };
var P = K * M, Q = L * M, R = E.aguas === 1 || E.aguas === 2 ? E.aguas : 4, S = E.ref === "cumeeira";
function T(X, Y) { return p(B.x + I * X + P * Y, B.z + J * X + Q * Y); }
var U, V;
if (!S) { U = [T(0, 0), T(H, 0), T(H, N), T(0, N)]; V = R === 1 ? [true, false, false, false] : (R === 2 ? [true, false, true, false] : [true, true, true, true]); }
else if (R === 1) { U = [T(0, N), T(H, N), T(H, 0), T(0, 0)]; V = [true, false, false, false]; }
else if (R === 2) { U = [T(0, -N), T(H, -N), T(H, N), T(0, N)]; V = [true, false, true, false]; }
else { U = [T(-N, -N), T(H + N, -N), T(H + N, N), T(-N, N)]; V = [true, true, true, true]; }
var W = q(U, V);
return { ok: true, contorno: W, setas: r(W), comprimento: H, largura: N, p2: T(H, 0), lado: p(P, Q) };
}
function t(B, C, D, E, F) {
F = F || {};
if (!B || !C) return { ok: false, motivo: "Desenhe a linha do perfil: clique o beiral e a cumeeira." };
var G = B, H = C, I = h(G.y) && h(H.y) && Math.abs(H.y - G.y) > 0.01;
if (I && H.y < G.y) { G = C; H = B; }
var J = H.x - G.x, K = H.z - G.z, L = Math.sqrt(J * J + K * K);
if (!(L > 0.3)) return { ok: false, motivo: "Linha do perfil curta demais na planta (mínimo 0,30 m)." };
var M = J / L, N = K / L, O = -N, P = M, Q = I ? Math.abs(H.y - G.y) / L * 100 : i(F.inclinacao, 30);
var R = c(), S = R && R.LIM ? R.LIM.inclinacao : [1, 300];
if (!(Q >= S[0] && Q <= S[1])) return { ok: false, motivo: "Inclinação do perfil fora da faixa (" + S[0] + " a " + S[1] + " %): " + j(Q, 1) + " %." };
var T = F.aguas === 1 || F.aguas === 2 ? F.aguas : 4, U = T === 1 ? L : 2 * L;
var V = { ok: true, inclinacao: Math.round(Q * 1e4) / 1e4, cotaApoio: I ? G.y : null, perfil: [G, H], vao: U };
if (!D) return V;
var W = (D.x - G.x) * O + (D.z - G.z) * P, X = E ? (E.x - G.x) * O + (E.z - G.z) * P : W;
if (!E) { V.inicio = W; return V; }
var Y = Math.min(W, X), Z = Math.max(W, X);
if (!(Z - Y > 0.3)) return { ok: false, motivo: "O começo e o fim do telhado estão perto demais (mínimo 0,30 m)." };
function _(ca, da) { return p(G.x + M * ca + O * da, G.z + N * ca + P * da); }
var $ = [_(0, Z), _(0, Y), _(U, Y), _(U, Z)], aa = T === 1 ? [true, false, false, false] : (T === 2 ? [true, false, true, false] : [true, true, true, true]);
var ba = q($, aa);
V.contorno = ba; V.setas = r(ba); V.comprimento = Z - Y; V.largura = U;
return V;
}
function u(B, C) {
var D = c(), E = D && D.LIM ? D.LIM.inclinacao : [1, 300], F, G, H;
if (!B) return { ok: false, motivo: "Clique numa peça inclinada (viga, terça, peça de madeira ou face inclinada)." };
if (B.a && B.b) {
var I = B.b.x - B.a.x, J = B.b.y - B.a.y, K = B.b.z - B.a.z, L = Math.sqrt(I * I + K * K);
if (!(L > 1e-3)) return { ok: false, motivo: "Essa peça está em pé (vertical): escolha uma peça inclinada." };
F = Math.abs(J) / L; G = J > 0 ? p(-I / L, -K / L) : p(I / L, K / L);
var M = h(B.topo) ? B.topo : 0;
H = { x: (B.a.x + B.b.x) / 2, y: (B.a.y + B.b.y) / 2 + M, z: (B.a.z + B.b.z) / 2 };
} else if (B.normal && B.ponto) {
var N = B.normal.x, O = B.normal.y, P = B.normal.z, Q = Math.sqrt(N * N + O * O + P * P);
if (!(Q > 1e-9)) return { ok: false, motivo: "Face sem direção." };
N /= Q; O /= Q; P /= Q; if (O < 0) { N = -N; O = -O; P = -P; }
var R = Math.sqrt(N * N + P * P);
if (O < 1e-3) return { ok: false, motivo: "Essa face está em pé (vertical): clique na face de CIMA da peça." };
if (R < 1e-4) return { ok: false, motivo: "Essa face é horizontal (sem inclinação): clique numa face inclinada." };
F = R / O; G = p(N / R, P / R); H = { x: B.ponto.x, y: B.ponto.y, z: B.ponto.z };
} else return { ok: false, motivo: "Clique numa peça inclinada (viga, terça, peça de madeira ou face inclinada)." };
var S = F * 100;
if (S < 0.5) return { ok: false, motivo: "Essa peça está na horizontal (" + j(S, 2) + " %): escolha uma peça inclinada." };
if (!(S >= E[0] && S <= E[1])) return { ok: false, motivo: "A inclinação da peça (" + j(S, 1) + " %) está fora da faixa do telhado (" + E[0] + " a " + E[1] + " %)." };
return { ok: true, inclinacao: Math.round(S * 1e4) / 1e4, dir: G, ponto: H, rotulo: C || "peça" };
}
function v(B, C, D) {
if (!D || !D.ok) return { ok: false, motivo: "Escolha a peça a seguir." };
if (!B || !C) return { ok: false, motivo: "Clique dois cantos opostos." };
var E = D.dir, F = p(-E.z, E.x);
var G = B.x * E.x + B.z * E.z, H = C.x * E.x + C.z * E.z, I = B.x * F.x + B.z * F.z, J = C.x * F.x + C.z * F.z;
var K = Math.min(G, H), L = Math.max(G, H), M = Math.min(I, J), N = Math.max(I, J);
if (!(L - K > 0.3 && N - M > 0.3)) return { ok: false, motivo: "Retângulo pequeno demais para o telhado." };
function O(S, T) { return p(E.x * S + F.x * T, E.z * S + F.z * T); }
var P = q([O(L, M), O(L, N), O(K, N), O(K, M)], [true, false, false, false]);
var Q = D.inclinacao / 100, R = D.ponto.x * E.x + D.ponto.z * E.z;
return { ok: true, contorno: P, setas: r(P), inclinacao: D.inclinacao, cotaApoio: D.ponto.y - Q * (L - R), comprimento: N - M, largura: L - K };
}
function w(B, C, D) {
D = D || {};
if (!B || !C) return { ok: false, motivo: "Clique dois cantos opostos." };
var E = C.x >= B.x ? 1 : -1, F = C.z >= B.z ? 1 : -1;
var G = p(h(D.comprimento) && D.comprimento > 0 ? B.x + E * D.comprimento : C.x, h(D.largura) && D.largura > 0 ? B.z + F * D.largura : C.z);
var H = Math.min(B.x, G.x), I = Math.max(B.x, G.x), J = Math.min(B.z, G.z), K = Math.max(B.z, G.z);
if (!(I - H > 0.3 && K - J > 0.3)) return { ok: false, motivo: "Retângulo pequeno demais para o telhado." };
var L = c(), M = L ? L.op("x", { contorno: [p(H, J), p(I, J), p(I, K), p(H, K)], aguas: D.aguas === 1 || D.aguas === 2 ? D.aguas : 4, inclinacao: 30 }) : null;
var N = M ? M.contorno : q([p(H, J), p(I, J), p(I, K), p(H, K)], [true, true, true, true]);
return { ok: true, contorno: N, setas: r(N), p2: G, comprimento: I - H, largura: K - J };
}
var x = { retanguloDeLinha: s, retanguloDeCorte: t, inclinacaoDePeca: u, retanguloSeguindo: v,
retanguloDoisCantos: w, setasDoContorno: r };
var y = ["aguas", "modo", "seguir", "modelo", "tipoId", "inclinacao", "beiral", "beiralMexido", "inclMexida"];
var z = {
ativo: f,
desenho: x,
conjuntoLigar: function (B) {
var C = n.telhado, D = c();
if (B && !C._guarda) { C._guarda = {}; y.forEach(function (H) { C._guarda[H] = C[H] == null ? C[H] : JSON.parse(JSON.stringify(C[H])); }); }
if (!B && C._guarda) { y.forEach(function (H) { C[H] = C._guarda[H]; }); delete C._guarda; }
C.conjunto = !!B; C._ate = B ? Date.now() + 2500 : 0;
if (B) {
C.aguas = 1; C.modo = C.modo === "linha" || C.modo === "corte" ? "retangulo" : C.modo; C.seguir = null; C.modelo = "nenhum";
var E = a.BimTelhadoParam, F = D && D.telha(C.tipoId) && D.telha(C.tipoId).familia === "sanduiche" ? C.tipoId : (E ? E.TELHA_PADRAO : C.tipoId);
C.tipoId = F; if (D && D.inclinacaoPadrao) { var G = D.inclinacaoPadrao(F); if (h(G)) C.inclinacao = G; }
if (!C.beiralMexido) C.beiral = 0.3;
C.inclMexida = false;
}
return C.conjunto;
},
cfg: function (B) { return JSON.parse(JSON.stringify(B ? n[B] : n)); },
ROT_FUND: o,
registrar: function (B, C, D) {
var E = D && D.previa != null ? !!D.previa : f();
var F = a.BimRibbon;
if (!E || !F || !c() || !e() || !B) return false;
F.acrescentar("arquitetura", "Arquitetura", "Telhado", [
{ id: "telhado-borda", rotulo: "Bordas do\ntelhado", icone: "regua", grande: true, tipo: "alterna",
dica: "Calha, rufo, testeira e intradorso (forro do beiral): escolha em Propriedades e clique perto da aresta do telhado. O comprimento (inclinado na empena) e a área vão para o quantitativo." },
{ id: "telhado-modelo", rotulo: "Telhado\ncompleto", icone: "estrutura", grande: true, tipo: "menu",
dica: "Modelo do telhado: madeiramento (tesoura, terça, caibro, ripa) ou estrutura metálica (terça Ue) e TODAS as telhas modeladas, derivados do telhado — muda a inclinação, muda tudo. Pregos, parafusos e fixação da telha no Quantitativo da cobertura. Vale para os telhados do modelo e para os próximos (Propriedades da ferramenta Telhado › Modelo).",
itens: [{ id: "tel-mod-auto", rotulo: "Automático pela telha", icone: "telhado" }, { id: "tel-mod-mad-tesoura", rotulo: "Madeira — tesoura + terça + caibro + ripa", icone: "estrutura" },
{ id: "tel-mod-mad-terca", rotulo: "Madeira — terça + caibro + ripa (paredes/pontaletes)", icone: "estrutura" }, { id: "tel-mod-mad-terca-direta", rotulo: "Madeira — terça (fibrocimento/termoacústica)", icone: "estrutura" },
{ id: "tel-mod-mad-tesoura-terca", rotulo: "Madeira — tesoura + terça (fibrocimento/termoacústica)", icone: "estrutura" },
{ id: "tel-mod-mad-onduline", rotulo: "Madeira — ripas a 46 cm (Onduline)", icone: "estrutura" }, { id: "tel-mod-mad-shingle", rotulo: "Madeira — OSB + subcobertura (shingle)", icone: "estrutura" },
{ id: "tel-mod-aco-trapezoidal", rotulo: "Metálica — terça Ue + trapezoidal", icone: "estrutura" }, { id: "tel-mod-aco-sanduiche", rotulo: "Metálica — terça Ue + sanduíche", icone: "estrutura" },
{ id: "tel-mod-aco-viga", rotulo: "Metálica — terça Ue + viga W com pilar na cumeeira (baixa inclinação)", icone: "estrutura" },
{ id: "tel-mod-nenhum", rotulo: "Sem estrutura (só o telhado)", icone: "telhado" }] },
{ id: "telhado-auto", rotulo: "Telhado\nautomático", icone: "telhado", grande: true,
dica: "Lança o telhado sozinho: acha o contorno externo das paredes que delimitam a edificação (face externa), soma o beiral (o do parâmetro do Telhado) e pergunta 1, 2 ou 4 águas. 1 água: clique na parede para onde a água cai. 2 águas: cumeeira no sentido do lado maior (clique uma parede para indicar o oitão). 4 águas: sai direto. No fim pergunta se calcula a madeira. Um Ctrl+Z desfaz." },
{ id: "telhado-ambientes", rotulo: "Telhado nos\nambientes", icone: "telhado", grande: true,
dica: "Selecione um ou mais ambientes e clique: o contorno sai da união dos ambientes mais as paredes que os fecham (face externa); o resto é igual ao Telhado automático." },
{ id: "telhado-unir", rotulo: "Unir\ntelhado", icone: "mais", grande: true, tipo: "alterna",
dica: "Unir/desunir telhado: clique o telhado que ENTRA e depois o telhado em que ele encosta — a parte que fica por baixo sai e o rincão do encontro é medido. Clicar de novo o mesmo par desune." }
]);
["telhado-borda", "telhado-unir", "cobertura", "fundacao"].forEach(function (J) { if (F._EXCLUSIVOS && F._EXCLUSIVOS.indexOf(J) < 0) F._EXCLUSIVOS.push(J); });
function G(J) {
return function (K) {
if (K && K.ligado === false) { var L = a.BIM; if (L && L.editarArmar) L.editarArmar(null); return true; }
return C && C.armar ? C.armar(J) : false;
};
}
B.cobertura = function (J) { if (!(n.telhado._ate && Date.now() < n.telhado._ate) && n.telhado.conjunto) z.conjuntoLigar(false); return G("telhado")(J); }; B.fundacao = G("fundacao");
B["telhado-borda"] = G("telhado-borda"); B["telhado-unir"] = G("telhado-unir");
function H(J) {
return function () {
var K = a.BIM; if (!K || !K.telhadoAuto) return false;
if (C && C.armar) C.armar("telhado");
return K.telhadoAuto(J);
};
}
B["telhado-auto"] = H("edificacao"); B["telhado-ambientes"] = H("ambientes");
var I = z;
B["telhado-modelo"] = function () { return true; };
["auto", "nenhum", "mad-tesoura", "mad-terca", "mad-terca-direta", "mad-tesoura-terca", "mad-onduline", "mad-shingle", "aco-trapezoidal", "aco-sanduiche", "aco-viga"].forEach(function (J) {
B["tel-mod-" + J] = function () {
n.telhado.modelo = J;
var K = a.BIM, L = a.BimEdit, M = null;
try { M = K && K.editarOps && L ? L.aplicar(K.editarOps()) : null; } catch (R) { M = null; }
var N = I.opsModelo(M, J === "nenhum" ? null : J), O = J === "auto" ? "automático pela telha" : I.rotuloModelo(J === "nenhum" ? null : J);
if (N.length && K && K.editarLote && K.editarLote({ op: "lote", id: "tel-mod-" + J, origem: "modelo-telhado", ops: N })) {
var P = [];
try { var Q = L.aplicar(K.editarOps()); g(Q && Q.telhados).forEach(function (R) { if (R && R.pacote) g(R.pacote.avisos).forEach(function (S) { P.push("Telhado " + R.id + ": " + S); }); }); } catch (R) { P = []; }
m("Modelo do telhado: " + O + " (" + N.length + " telhado(s)). Quantitativo em Cobertura completa › Quantitativo da cobertura." + (P.length ? " AVISOS: " + P.join(" | ") : ""));
}
else m("Próximos telhados nascem com o modelo: " + O + ".");
return true;
};
});
if (a.BimTelhadoParamUI) a.BimTelhadoParamUI.registrar(B, C, D, G);
if (a.MadCoberturaUI) a.MadCoberturaUI.registrar(B, C, D);
if (a.BimCoberturaUI) a.BimCoberturaUI.registrar(B, C, D);
return true;
},
esquema: function (B, C) {
var D = this, E = [], F = c(), G = e();
if (!F || !G) return null;
if (C && C._secNivel && (B === "telhado" || B === "fundacao")) E.push(C._secNivel());
var H = "Ferramenta";
if (B === "telhado") {
var I = n.telhado, J = F.tipo(I.tipoId);
H = "Ferramenta: Telhado";
E.push({ nome: "Telhado", params: [
{ id: "b2f:te:tipoId", rotulo: "Tipo", tipo: "lista", valor: J.id, opcoes: F.TIPOS.map(function (N) { return { id: N.id, rotulo: N.rotulo, grupo: N.grupo || null }; }) }
].concat(D.paramsForma(I, F)).concat(I.forma ? [] : [
{ id: "b2f:te:modo", rotulo: "Desenho", tipo: "lista", valor: I.modo, opcoes: [{ id: "retangulo", rotulo: "Retângulo — dois cantos" }, { id: "linha", rotulo: "Linha — início, fim e o lado do caimento" }, { id: "corte", rotulo: "Por corte — perfil, começo e fim" }, { id: "contorno", rotulo: "Perímetro — clique os cantos" }, { id: "paredes", rotulo: "Escolher paredes — o contorno sai das faces" }, { id: "edificacao", rotulo: "Contorno da edificação — 1 clique" }, { id: "extrusao", rotulo: "Extrusão — base e comprimento" }] },
{ id: "b2f:te:aguas", rotulo: "Águas", tipo: "lista", valor: String(I.aguas), opcoes: [{ id: "4", rotulo: "Várias águas (4 águas / espigão)" }, { id: "2", rotulo: "2 águas" }, { id: "1", rotulo: "1 água" }] },
].concat(a.BimContornoUI ? a.BimContornoUI.paramsAlinhar("telhado", I.modo) : []).concat([
{ id: "b2f:te:ref", rotulo: "A linha desenhada é (Linha)", tipo: "lista", valor: I.ref, opcoes: [{ id: "beiral", rotulo: "o beiral (pé da água)" }, { id: "cumeeira", rotulo: "a cumeeira (topo)" }] },
k("b2f:te:seguirEf", "Seguir inclinação de (1 água)", I.seguir && I.aguas === 1 ? I.seguir.rotulo + " — " + j(I.seguir.inclinacao, 1) + " %" : "—"),
{ id: "b2f:te:modelo", rotulo: "Modelo (estrutura e telhas)", tipo: "lista", valor: I.modelo || "nenhum", opcoes: D.opcoesModelo() },
k("b2f:te:modeloEf", "Modelo que sai", D.rotuloModelo(D.modeloEf(I))),
{ id: "b2f:te:madCalc", rotulo: "Madeira (módulo de cálculo)", tipo: "lista", valor: I.madCalc === "auto" ? "auto" : "nao", opcoes: [{ id: "nao", rotulo: "Só desenhar (madeira de partida)" }, { id: "auto", rotulo: "Calcular ao lançar — apoio e sistema automáticos" }] },
{ id: "b2f:te:inclinacao", rotulo: "Inclinação", unidade: "%", tipo: "numero", passo: "1", valor: I.inclinacao },
k("b2f:te:incMin", "Inclinação mínima do fabricante", (function () { var N = F.telha(I.tipoId); return N && h(N.inclinacaoMinPct) ? j(N.inclinacaoMinPct, 1) + " %" + (I.inclinacao < N.inclinacaoMinPct - 1e-9 ? " — ABAIXO DO MÍNIMO" : "") : (N ? "não verificada (valor de partida)" : "— (tipo sem catálogo)"); })()),
{ id: "b2f:te:beiral", rotulo: "Beiral (projeção na parede)", unidade: "m", tipo: "numero", passo: "0.05", valor: D.beiralEf(I) },
{ id: "b2f:te:deslocBase", rotulo: "Deslocamento da base do nível (vazio = pé-direito)", unidade: "m", tipo: "numero", passo: "0.05", valor: I.deslocBase == null ? "" : I.deslocBase },
k("b2f:te:esp", "Espessura (soma das camadas)", j(J.espessura * 1000, 0) + " mm")
])).concat(I.forma ? [k("b2f:te:esp", "Espessura (soma das camadas)", j(J.espessura * 1000, 0) + " mm"),
{ id: "b2f:te:deslocBase", rotulo: "Altura do apoio acima do nível (vazio = pé-direito)", unidade: "m", tipo: "numero", passo: "0.05", valor: I.deslocBase == null ? "" : I.deslocBase }] : [])});
} else if (B === "fundacao") {
var K = n.fundacao, L = K.tipoFundacao;
H = "Ferramenta: Fundação";
var M = [{ id: "b2f:fu:tipoFundacao", rotulo: "Tipo", tipo: "lista", valor: L, opcoes: Object.keys(o).map(function (N) { return { id: N, rotulo: o[N] }; }) }];
function nm(N, O, P, Q) { M.push({ id: "b2f:fu:" + N, rotulo: O, unidade: P || "m", tipo: "numero", passo: Q || "0.05", valor: K[N] == null ? "" : K[N] }); }
if (L === "sapata" || L === "bloco") { nm("largura", "Largura (B)"); nm("comprimento", "Comprimento (L)"); nm("altura", "Altura"); }
if (L === "sapata") { nm("alturaBase", "Altura do rodapé (vazio = reta)"); nm("larguraTopo", "Largura do topo (chanfrada)"); nm("comprimentoTopo", "Comprimento do topo (chanfrada)"); }
if (L === "baldrame" || L === "corrida") { nm("largura", "Largura (b)"); nm("altura", "Altura (h)"); }
if (L === "radier") { nm("altura", "Espessura"); M.push({ id: "b2f:fu:radierModo", rotulo: "Desenho", tipo: "lista", valor: K.radierModo, opcoes: [{ id: "retangulo", rotulo: "Retângulo — dois cantos" }, { id: "contorno", rotulo: "Contorno — clique os cantos" }] }); }
if (L === "bloco") { nm("nEstacas", "Número de estacas (1 a 6)", "", "1"); nm("espacamento", "Espaçamento entre estacas"); }
if (L === "bloco" || L === "estaca") { nm("diametro", "Diâmetro da estaca"); nm("comprimentoEstaca", "Comprimento da estaca"); }
nm("deslocTopo", "Deslocamento do topo (em relação ao nível)");
nm("taxaAco", "Taxa de aço (vazio = a informar)", "kg/m³", "5");
if (L !== "estaca" && L !== "baldrame") nm("fck", "fck do concreto (vazio = a informar)", "MPa", "5");
if (L !== "estaca") { nm("lastro", "Lastro (espessura)", "m", "0.01"); nm("folga", "Folga da escavação (cada lado)"); }
nm("terreno", "Cota do terreno (em relação ao nível)");
E.push({ nome: o[L], params: M });
} else if (B === "telhado-borda") {
H = "Ferramenta: Bordas do telhado";
E.push({ nome: "Borda", params: [
{ id: "b2f:bo:tipoBorda", rotulo: "Tipo", tipo: "lista", valor: n.borda.tipoBorda, opcoes: Object.keys(F.BORDAS).map(function (N) { return { id: N, rotulo: F.BORDAS[N].rotulo }; }) },
k("b2f:bo:onde", "Onde vai", F.BORDAS[n.borda.tipoBorda].onde === "beiral" ? "nas arestas que definem inclinação (beiral)" : "em qualquer aresta (beiral ou empena)")
] });
} else if (B === "telhado-unir") {
H = "Ferramenta: Unir telhado";
E.push({ nome: "Unir", params: [k("b2f:un:como", "Como", "clique o telhado que entra e depois aquele em que ele encosta")] });
} else return null;
return { titulo: H, icone: B === "fundacao" ? "laje" : "telhado", semEditarTipo: true, secoes: E,
onMudar: function (N, O) { return D.mudar(B, N, O, C); } };
},
mudar: function (B, C, D, E) {
var F = String(C).replace(/^b2f:/, ""), G = c();
if (F === "nivel" && E && E.mudarFerramenta) return E.mudarFerramenta(B, C, D);
if (a.BimContornoUI && a.BimContornoUI.mudar(B, F, D)) return this.esquema(B, E);
var H = /^(te|fu|bo):(\w+)$/.exec(F); if (!H) return this.esquema(B, E);
var I = H[1] === "te" ? n.telhado : (H[1] === "fu" ? n.fundacao : n.borda), J = H[2];
if (J === "tipoId") {
if (G && G.tipo(D).id === String(D)) {
I.tipoId = String(D);
if (H[1] === "te" && G.inclinacaoPadrao) { var K = G.inclinacaoPadrao(D); if (h(K)) I.inclinacao = K; }
}
}
else if (J === "forma") { var L = a.BimTelhadoForma; I.forma = L && L.tipo(D) ? String(D) : null; if (I.forma) I.modo = "retangulo"; }
else if (/^fp_\w+$/.test(J)) { var M = J.slice(3); if (D === "" || D == null || !isFinite(Number(D))) delete I.formaParams[M]; else I.formaParams[M] = Number(D); }
else if (J === "corPaleta") { var N = a.BimTelhadoForma, O = N ? N.paleta(G.telha(I.tipoId)).filter(function (Q) { return Q.id === D; })[0] : null; I.cor = O && O.hex ? { hex: O.hex, nome: O.nome, id: O.id, ral: O.ral || undefined } : null; }
else if (J === "corLivre") I.cor = /^#[0-9a-fA-F]{6}$/.test(String(D)) ? { hex: String(D).toUpperCase(), nome: "Cor livre" } : I.cor;
else if (J === "madCalc") I.madCalc = D === "auto" ? "auto" : "nao";
else if (J === "modelo") { var P = d(); I.modelo = D === "auto" || D === "nenhum" || (P && P.MODELOS && P.MODELOS[D]) ? String(D) : I.modelo; }
else if (J === "modo") I.modo = D === "contorno" || D === "paredes" || D === "edificacao" || D === "extrusao" || D === "linha" || D === "corte" ? D : "retangulo";
else if (J === "ref") I.ref = D === "cumeeira" ? "cumeeira" : "beiral";
else if (J === "aguas") I.aguas = D === "1" || D === 1 ? 1 : (D === "2" || D === 2 ? 2 : 4);
else if (J === "tipoFundacao") { if (o[D]) I.tipoFundacao = D; }
else if (J === "radierModo") I.radierModo = D === "contorno" ? "contorno" : "retangulo";
else if (J === "tipoBorda") { if (G && G.BORDAS[D]) I.tipoBorda = D; }
else if (A(I, J)) { I[J] = D === "" || D == null ? null : i(D, I[J]); if (H[1] === "te" && J === "beiral") I.beiralMexido = D !== "" && D != null; }
return this.esquema(B, E);
},
paramsForma: function (B, C) {
var D = a.BimTelhadoForma; if (!D) return [];
var E = [{ id: "b2f:te:forma", rotulo: "Forma do telhado", tipo: "lista", valor: B.forma || "planas",
opcoes: [{ id: "planas", rotulo: "Águas planas (1, 2 ou várias águas)" }].concat(D.TIPOS.map(function (M) { return { id: M.id, rotulo: M.rotulo, grupo: M.grupo === "revolucao" ? "Planta circular" : "Formas de perfil" }; })) }];
var F = D.paleta(C.telha(B.tipoId)), G = B.cor ? (F.filter(function (M) { return String(M.hex).toUpperCase() === String(B.cor.hex).toUpperCase(); })[0] || { id: "livre" }).id : "padrao";
var H = [{ id: "b2f:te:corPaleta", rotulo: "Cor da telha", tipo: "lista", valor: G, opcoes: [{ id: "padrao", rotulo: "Padrão do produto" }].concat(F.map(function (M) { return { id: M.id, rotulo: M.nome + (M.ral ? " — " + M.ral : "") }; })).concat([{ id: "livre", rotulo: "Cor livre (seletor)" }]) },
{ id: "b2f:te:corLivre", rotulo: "Cor (seletor)", tipo: "cor", valor: B.cor ? B.cor.hex : "#B9BEC2" }];
if (!B.forma) return E.concat(H);
var I = D.tipo(B.forma), J = { tipo: B.forma }, K; for (K in B.formaParams) if (Object.prototype.hasOwnProperty.call(B.formaParams, K)) J[K] = B.formaParams[K];
var L = D.normalizar(J);
E.push({ id: "b2f:te:formaDesc", rotulo: "Sobre", leitura: true, valor: I.descricao });
E.push({ id: "b2f:te:formaComo", rotulo: "Desenho", leitura: true, valor: I.grupo === "revolucao" ? "Retângulo de dois cantos: o círculo inscrito é a base (centro e raio)" : "Retângulo de dois cantos nos apoios: o lado menor é o vão, o maior é o comprimento; o beiral sai para fora" });
I.params.forEach(function (M) {
if (M.k === "vao" || (I.grupo === "revolucao" && M.k === "raio")) return;
E.push({ id: "b2f:te:fp_" + M.k, rotulo: M.rotulo, unidade: M.un, tipo: "numero", passo: String(M.passo || 0.05), valor: B.formaParams[M.k] != null ? B.formaParams[M.k] : (L.forma[M.k] == null ? "" : L.forma[M.k]), title: M.dica || (M.min + " a " + M.max) });
});
return E.concat(H);
},
opcoesModelo: function () {
var B = d(), C = [{ id: "auto", rotulo: "Automático pela telha" }, { id: "nenhum", rotulo: "Sem estrutura (só o telhado)" }];
if (B && B.MODELOS) Object.keys(B.MODELOS).forEach(function (D) { if (B.MODELOS[D].interno) return; C.push({ id: D, rotulo: B.MODELOS[D].rotulo }); });
return C;
},
modeloEf: function (B) {
var C = d(), D = c(); B = B || n.telhado;
if (!C || !C.MODELOS || !B.modelo || B.modelo === "nenhum") return null;
if (B.modelo === "auto") return D && D.telha(B.tipoId) ? C.modeloSugerido(B.tipoId) : null;
return C.MODELOS[B.modelo] ? B.modelo : null;
},
beiralEf: function (B) {
B = B || n.telhado; var C = c(), D = C && C.telha ? C.telha(B.tipoId) : null, E = i(B.beiral, 0.5);
if (B.beiralMexido) return E;
var F = D && D.balanco && D.balanco.semCalha && h(D.balanco.semCalha.max) ? D.balanco.semCalha.max : null;
return F != null && F < E ? F : E;
},
rotuloModelo: function (B) { var C = d(); return B && C && C.MODELOS[B] ? C.MODELOS[B].rotulo : "sem estrutura (só o telhado)"; },
opsModelo: function (B, C) {
var D = d(), E = [];
g(B && B.telhados).forEach(function (F) {
if (!F || F.modo === "extrusao" || F.conjunto) return;
var G = C === "auto" ? (D ? D.modeloSugerido(F.tipoId, F, B) : null) : (C && D && D.MODELOS[C] ? C : null);
E.push({ op: "telhado", id: F.id, modelo: G });
});
return E;
},
novoId: function (B, C) {
var D = {};
["caixas", "coberturas", "familias", "volumes", "forros", "ambientes", "telhados", "bordas", "fundacoes", "separadores", "eixos"].forEach(function (F) { g(B && B[F]).forEach(function (G) { if (G && G.id != null) D[String(G.id)] = 1; }); });
var E = 1; while (D[C + E]) E++;
return C + E;
},
opTelhado: function (B, C, D, E, F) {
var G = c(); if (!G) return { ok: false, motivo: "O motor do telhado (js/bimtelhado.js) não carregou." };
var H = n.telhado, I = { inclinacao: H.inclinacao, beiral: this.beiralEf(H), tipoId: H.tipoId }, J = this.modeloEf(H);
if (J && !(C.p1 && C.p2 && C.p3)) I.modelo = J;
if (H.madCalc === "auto" && a.MadCobertura && !(C.p1 && C.p2 && C.p3)) I.modelo = a.MadCobertura.modeloMadeira("terca", { telha: G.telha(H.tipoId) });
if (h(C.beiral) && C.beiral >= 0) I.beiral = C.beiral;
if (h(C.distMeio) && C.distMeio > 0) I.distMeio = C.distMeio;
if (C.modeloMadeira && a.MadCobertura && !(C.p1 && C.p2 && C.p3)) { var K = a.MadCobertura.modeloMadeira("terca", { telha: G.telha(H.tipoId) }); if (K) I.modelo = K; }
I.deslocBase = H.deslocBase != null ? H.deslocBase : (D && +D.peDireito > 0 ? +D.peDireito : 2.8);
if (D && D.id != null) { I.nivelId = String(D.id); I.base = +D.elevacao || 0; } else I.base = +E || 0;
if (h(C.inclinacao)) I.inclinacao = C.inclinacao;
if (h(C.cotaApoio)) I.deslocBase = Math.round((C.cotaApoio - I.base) * 1e6) / 1e6;
if (C.contorno) {
I.contorno = C.contorno;
if (g(C.furos).length) I.furos = C.furos;
var L = a.BimContorno;
if (L && C.aguasContorno !== false && (H.aguas === 1 || H.aguas === 2) && C.contorno.length >= 3 && !C.contorno.some(function (oa) { return oa && (oa.d === false || oa.i != null); }))
I.contorno = L.aguasContorno(C.contorno, H.aguas === 1 ? "uma" : "duas", C.arestaSobe);
if (L && C.vincular && L.vincularArestas && B && B.caixas) {
var M = L.vincularArestas(B.caixas, I.contorno, { alinhar: C.vincular, tol: 0.3 });
if (M.ok) I.contorno = M.contorno;
}
}
else if (C.p1 && C.p2 && !C.p3 && H.forma && a.BimTelhadoForma) {
var N = a.BimTelhadoForma, O = Math.min(C.p1.x, C.p2.x), P = Math.max(C.p1.x, C.p2.x), Q = Math.min(C.p1.z, C.p2.z), R = Math.max(C.p1.z, C.p2.z);
var S = P - O, T = R - Q, U = { tipo: H.forma }, V;
if (!(S > 0.5 && T > 0.5)) return { ok: false, motivo: "Retângulo pequeno demais para o telhado." };
for (V in H.formaParams) if (Object.prototype.hasOwnProperty.call(H.formaParams, V)) U[V] = H.formaParams[V];
I.modo = "extrusao"; delete I.modelo;
if (N.eRevolucao(U)) { U.raio = Math.min(S, T) / 2; I.origem = { x: (O + P) / 2, z: (Q + R) / 2 }; I.ang = 0; I.inicio = 0; I.fim = 1; }
else if (S <= T) { U.vao = S; I.origem = { x: O, z: Q }; I.ang = 0; I.inicio = 0; I.fim = T; }
else { U.vao = T; I.origem = { x: P, z: Q }; I.ang = 90; I.inicio = 0; I.fim = S; }
I.forma = U;
}
else if (C.p1 && C.p2 && !C.p3) {
var W = Math.min(C.p1.x, C.p2.x), X = Math.max(C.p1.x, C.p2.x), Y = Math.min(C.p1.z, C.p2.z), Z = Math.max(C.p1.z, C.p2.z);
if (!(X - W > 0.3 && Z - Y > 0.3)) return { ok: false, motivo: "Retângulo pequeno demais para o telhado." };
I.contorno = [{ x: W, z: Y }, { x: X, z: Y }, { x: X, z: Z }, { x: W, z: Z }]; I.aguas = H.aguas;
} else if (C.p1 && C.p2 && C.p3) {
var _ = C.p2.x - C.p1.x, $ = C.p2.z - C.p1.z, aa = Math.sqrt(_ * _ + $ * $);
if (!(aa > 0.3)) return { ok: false, motivo: "Base da extrusão curta demais." };
var ba = _ / aa, ca = $ / aa, da = (C.p3.x - C.p1.x) * (-ca) + (C.p3.z - C.p1.z) * ba;
if (!(Math.abs(da) > 0.3)) return { ok: false, motivo: "Clique mais longe da base: a extrusão precisa de comprimento." };
var ea = H.inclinacao / 100;
I.modo = "extrusao"; I.perfil = [{ u: 0, y: 0 }, { u: aa / 2, y: aa / 2 * ea }, { u: aa, y: 0 }];
I.origem = { x: C.p1.x, z: C.p1.z }; I.ang = Math.atan2(ca, ba) * 180 / Math.PI; I.inicio = Math.min(0, da); I.fim = Math.max(0, da);
} else return { ok: false, motivo: "Clique os cantos do telhado." };
if (H.conjunto && !F && I.modo !== "extrusao" && g(I.contorno).length >= 3)
return { ok: true, conjuntoPendente: true, contorno: I.contorno.map(function (oa) { var pa = { x: oa.x, z: oa.z }; if (oa.pr != null && oa.pr !== "") { pa.pr = oa.pr; if (oa.pf) pa.pf = oa.pf; if (oa.po != null) pa.po = oa.po; } return pa; }), nivel: D, base: E,
resumo: "Contorno de " + j(Math.abs(l(I.contorno)), 1) + " m²: clique a ARESTA onde cai a água (a calha) — a seta mostra o caimento — ou Enter para aceitar a sugerida." };
if (H.cor) I.cor = H.cor;
var fa = this.novoId(B, "te"), ga = G.op(fa, I);
if (!ga) return { ok: false, motivo: "Telhado inválido: confira o contorno e as Propriedades." };
var ha = G.calcular(ga, D ? [{ id: D.id, elevacao: +D.elevacao || 0 }] : []);
if (!ha.ok) return { ok: false, motivo: (ha.avisos || []).join(" ") || "Não deu para montar o telhado." };
if (F) return { ok: true, op: ga, telhado: ha };
var ia = d(); if (ga.modelo && H.modelo === "auto" && !C.modeloMadeira && ia && ia.modeloSugerido) ga.modelo = ia.modeloSugerido(H.tipoId, ha, B);
var ja = (ha.avisos || []).filter(function (oa) { return /abaixo do mínimo/i.test(oa); })[0];
var ka = [], la = d();
if (ga.modelo && la && la.modelar) { try { var ma = JSON.parse(JSON.stringify(ha)); ma.modelo = ga.modelo; var na = la.modelar(ma, B, {}); ka = na ? g(na.avisos) : []; } catch (oa) { ka = []; } }
return { ok: true, op: ga, telhado: ha, resumo: "Telhado (" + ha.tipoTelhado.rotulo + "): " + ha.nAguas + " água" + (ha.nAguas > 1 ? "s" : "") + ", " + j(ha.area) + " m² inclinados (" + j(ha.areaProjecao) + " m² em projeção)" +
(ha.cumeeira > 0 ? ", cumeeira " + j(ha.cumeeira) + " m" : "") + (ha.espigao > 0 ? ", espigões " + j(ha.espigao) + " m" : "") + (ha.rincao > 0 ? ", rincões " + j(ha.rincao) + " m" : "") + "." +
(ga.modelo ? " Modelo: " + this.rotuloModelo(ga.modelo) + " (estrutura, telhas e fixação no quantitativo da cobertura)." : "") + (ja ? " ATENÇÃO: " + ja : "") +
(ka.length ? " AVISOS DO MODELO: " + ka.join(" | ") : ""), avisosModelo: ka };
},
desenhoOpcoes: function () { var B = n.telhado; return { aguas: B.aguas, ref: B.ref, comprimento: B.comp, largura: B.larg, inclinacao: B.inclinacao }; },
contornoDesenho: function (B, C) {
C = C || {}; B = g(B);
var D = n.telhado, E = C.modo || D.modo, F = this.desenhoOpcoes(), G = C.seguir !== undefined ? C.seguir : D.seguir;
if (E === "linha") return s(B[0], B[1], B[2], F);
if (E === "corte") return t(B[0], B[1], B[2], B[3], F);
if (E === "retangulo" && D.aguas === 1 && G && G.ok) return v(B[0], B[1], G);
if (E === "retangulo") return w(B[0], B[1], F);
return { ok: false, motivo: "Modo de desenho sem contorno pronto." };
},
opTelhadoDesenho: function (B, C, D, E, F) {
var G = this.contornoDesenho(C, F);
if (!G.ok) return { ok: false, motivo: G.motivo };
if (!G.contorno) return { ok: false, motivo: "Faltam pontos para o telhado." };
var H = this.opTelhado(B, { contorno: G.contorno, inclinacao: G.inclinacao, cotaApoio: G.cotaApoio }, D, E, F && F.leve);
if (H.ok) H.desenho = G;
return H;
},
seguir: function (B, C) {
if (B === null) { n.telhado.seguir = null; return { ok: true, desligado: true }; }
var D = u(B, C);
if (D.ok) { n.telhado.seguir = D; n.telhado.aguas = 1; if (n.telhado.modo !== "retangulo") n.telhado.modo = "retangulo"; }
return D;
},
barraTelhado: function () {
var B = n.telhado, C = !!(B.seguir && B.aguas === 1), D = !!(this._m3d && this._m3d.pegando && this._m3d.pegando());
function E(N) { return String(N == null ? "" : N).replace(/[&<>"]/g, function (O) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[O]; }); }
function F(N) { return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + N + "</svg>"; }
function G(N, O, P, Q, R) { return '<button type="button" class="bbo-forma" data-bbo="p3" data-p3="' + N + '" aria-pressed="' + (O ? "true" : "false") + '" title="' + E(P + " — " + Q) + '" aria-label="' + E(P) + '">' + F(R) + "</button>"; }
function H(N, O) { return '<span class="bbo-grupo bbo-desenhar" data-bbo-grupo="' + E(N) + '"><span class="bbo-rot">' + E(N) + "</span>" + O + "</span>"; }
function I(N, O, P, Q, R) { return '<label class="bbo-campo" title="' + E(R) + '">' + E(O) + ' <input data-bbo="p3:' + N + '" inputmode="decimal" autocomplete="off" placeholder="livre" value="' + (P == null || P === "" ? "" : E(String(P).replace(".", ","))) + '" style="width:3.6em"> ' + E(Q) + "</label>"; }
var J = H("Tipo",
G("aguas:1", B.aguas === 1, "1 água", "caimento para um lado só", '<path d="M3 17 L21 9"/><path d="M5 17 V20 M19 10 V20"/>') +
G("aguas:2", B.aguas === 2, "2 águas", "cumeeira e duas águas (oitões nas pontas)", '<path d="M3 16 L12 7 L21 16"/><path d="M5 16 V20 M19 16 V20"/>') +
G("aguas:4", B.aguas !== 1 && B.aguas !== 2, "Várias águas", "4 águas com espigões (e o contorno que for)", '<path d="M3 18 L8 9 H16 L21 18 Z"/><path d="M8 9 L5 18 M16 9 L19 18" stroke-dasharray="2 2"/>'));
J += H("Desenho",
G("modo:retangulo", B.modo === "retangulo", "Retângulo", "dois cantos opostos", '<rect x="4" y="6" width="16" height="12"/>') +
G("modo:linha", B.modo === "linha", "Linha", "início e fim da linha (beiral ou cumeeira) e depois o lado do caimento", '<path d="M4 7 H20"/><circle cx="4" cy="7" r="1.4"/><circle cx="20" cy="7" r="1.4"/><path d="M12 9 V18 M9 15 L12 18 L15 15"/>') +
G("modo:corte", B.modo === "corte", "Por corte", "a linha do perfil (beiral → cumeeira) e depois onde o telhado começa e termina", '<path d="M3 18 L13 8"/><path d="M13 8 V18 M3 18 H13" stroke-dasharray="2 2"/><path d="M16 6 V19 M21 6 V19"/>'));
if (B.modo === "linha") J += H("Linha é",
G("ref:beiral", B.ref !== "cumeeira", "Beiral", "a linha desenhada é o pé da água", '<path d="M3 17 H21"/><path d="M6 11 L12 6 L18 11" stroke-dasharray="2 2"/>') +
G("ref:cumeeira", B.ref === "cumeeira", "Cumeeira", "a linha desenhada é o topo (cumeeira)", '<path d="M3 7 H21"/><path d="M6 17 L12 8 L18 17" stroke-dasharray="2 2"/>'));
if (B.aguas === 1 && B.modo === "retangulo") J += H("Seguir", '<button type="button" class="bbo-liga" data-bbo="p3" data-p3="seguir" aria-pressed="' + (C || D ? "true" : "false") + '" title="Seguir inclinação de… — clique numa peça já modelada (viga/terça inclinada, peça de madeira, face inclinada de volume/laje): o telhado pega a inclinação, o sentido do caimento e a cota de apoio dela. Clique de novo para desligar.">' +
F('<path d="M3 19 L21 9"/><circle cx="12" cy="14" r="3"/><path d="M12 9 V11 M12 17 V19"/>') + "<span>" + (D ? "Clique na peça…" : (C ? "Seguindo " + E(B.seguir.rotulo) + " (" + j(B.seguir.inclinacao, 1) + " %)" : "Seguir inclinação de…")) + "</span></button>");
if (B.conjunto) {
var K = c(), L = K ? K.TIPOS.filter(function (N) { var O = K.telha(N.id); return O && O.familia === "sanduiche"; }) : [], M = a.BimForro ? a.BimForro.TIPOS : [];
function sel(N, O, P, Q, R) { return '<label class="bbo-campo" title="' + E(R) + '">' + E(O) + ' <select data-bbo="p3:' + N + '">' + Q.map(function (S) { return '<option value="' + E(S.id) + '"' + (S.desab ? " disabled" : "") + (String(S.id) === String(P) ? " selected" : "") + ">" + E(S.rotulo) + "</option>"; }).join("") + "</select></label>"; }
J += H("Conjunto", sel("tipoId", "Telha", B.tipoId, L.map(function (N) { var O = K.telha(N.id), P = O && h(O.vaoMaxEntreApoios) && h(O.pesoKgM2); return { id: N.id, rotulo: N.rotulo + (P ? "" : " — sem vão máximo e peso com fonte: não serve ao conjunto"), desab: !P }; }), "Só telha sanduíche do catálogo (a lista traz só essas)") +
sel("forroTipoId", "Forro", B.forroTipoId, M.map(function (N) { return { id: N.id, rotulo: N.rotulo }; }), "Forro hospedado no telhado: a face de baixo fica no plano") +
I("v0", "V0", B.v0, "m/s", "Velocidade básica do vento (NBR 6123) do local: sem ela as terças saem verificadas só na gravidade"));
}
J += H("Medidas", I("comp", "Compr.", B.comp, "m", B.modo === "corte" ? "Comprimento — vazio: pelos cliques" : "Comprimento da linha/retângulo — vazio: pelo clique (digite um número durante o desenho)") +
I("larg", "Larg.", B.larg, "m", "Largura da água (linha) ou do retângulo — vazio: pelo clique") +
I("incl", "Incl.", C ? "" : B.inclinacao, "%", C ? "Inclinação da peça seguida" : "Inclinação (%) — no corte pelo 3D, a da linha desenhada"));
return J;
},
barraClique: function (B) {
var C = n.telhado, D = /^(\w+):?(.*)$/.exec(String(B || "")); if (!D) return false;
if (D[1] === "aguas") { C.aguas = D[2] === "1" ? 1 : (D[2] === "2" ? 2 : 4); if (C.modo !== "retangulo" && C.modo !== "linha" && C.modo !== "corte") C.modo = "retangulo"; }
else if (D[1] === "modo") C.modo = D[2] === "linha" || D[2] === "corte" ? D[2] : "retangulo";
else if (D[1] === "ref") C.ref = D[2] === "cumeeira" ? "cumeeira" : "beiral";
else if (D[1] === "seguir") {
var E = this._m3d;
if (C.seguir || (E && E.pegando && E.pegando())) { C.seguir = null; if (E && E.pegarPeca) E.pegarPeca(false); m("Seguir inclinação desligado: vale a inclinação da ferramenta."); }
else if (E && E.pegarPeca) { E.pegarPeca(true); m("Seguir inclinação: clique na peça (viga, terça, peça de madeira) ou na face inclinada."); }
} else return false;
if (this._m3d && this._m3d.refazerPrevia) { if (D[1] !== "seguir") this._m3d.cancelar(); this._m3d.refazerPrevia(); }
return true;
},
barraCampo: function (B, C) {
var D = n.telhado, E = i(C, NaN), F = C == null || String(C).trim() === "";
if (B === "v0") { D.v0 = F ? null : (E > 5 && E < 100 ? E : D.v0); return true; }
if (B === "tipoId") { var G = c(); if (G && G.telha(C) && G.telha(C).familia === "sanduiche" && h(G.telha(C).vaoMaxEntreApoios) && h(G.telha(C).pesoKgM2)) { D.tipoId = String(C); if (G.inclinacaoPadrao) { var H = G.inclinacaoPadrao(C); if (h(H)) D.inclinacao = H; } } return true; }
if (B === "forroTipoId") { if (a.BimForro && a.BimForro.tipo(C) && a.BimForro.tipo(C).id === String(C)) D.forroTipoId = String(C); return true; }
if (B === "comp") D.comp = F ? null : (E > 0.05 ? E : D.comp);
else if (B === "larg") D.larg = F ? null : (E > 0.05 ? E : D.larg);
else if (B === "incl") { if (!F && E > 0) { D.inclinacao = E; D.seguir = null; D.inclMexida = true; } }
else return false;
var I = this._m3d;
if (I && I.pendentes && I.pendentes() && !F && (B === "comp" || B === "larg") && I.avancar) I.avancar();
else if (I && I.refazerPrevia) I.refazerPrevia();
return true;
},
pecaNaPlanta: function (B, C, D) {
var E = this, F = null, G = h(D) ? D : 0.4;
if (!C) return null;
g(B && B.caixas).forEach(function (H) {
if (!H || (H.tipo !== "metal" && H.tipo !== "viga")) return;
var I = E.infoDaPeca(B, H.id, C); if (!I || !I.info.a) return;
var J = I.info.a, K = I.info.b, L = K.x - J.x, M = K.z - J.z, N = L * L + M * M;
var O = N > 1e-9 ? Math.max(0, Math.min(1, ((C.x - J.x) * L + (C.z - J.z) * M) / N)) : 0;
var P = Math.sqrt(Math.pow(J.x + O * L - C.x, 2) + Math.pow(J.z + O * M - C.z, 2));
if (P <= G) { G = P; F = I; }
});
return F;
},
infoDaPeca: function (B, C, D) {
if (C == null || !B) return null;
var E = String(C), F = a.BimMetal, G = c();
var H = g(B.caixas).filter(function (Q) { return Q && String(Q.id) === E; })[0];
if (H && F && F.membro) {
var I = null; try { I = F.membro(H); } catch (Q) { I = null; }
if (I && I.P0 && I.X && h(I.L) && I.L > 0) {
var J = { x: I.P0[0], y: I.P0[1], z: I.P0[2] }, K = { x: I.P0[0] + I.X[0] * I.L, y: I.P0[1] + I.X[1] * I.L, z: I.P0[2] + I.X[2] * I.L };
var L = I.s && h(I.s.alt) ? I.s.alt : 0, M = I.B && h(I.B[1]) ? Math.abs(I.B[1]) : 1;
var N = H.tipo === "metal" ? "peça metálica " + (H.metal && H.metal.perfil && H.metal.perfil.nome ? H.metal.perfil.nome : E) : (H.tipo === "viga" ? "viga " + E : H.tipo + " " + E);
return { info: { a: J, b: K, topo: L > 0 ? L / 2 / Math.max(0.2, M) : 0 }, rotulo: N };
}
}
var O = g(B.telhados).filter(function (Q) { return Q && String(Q.id) === E; })[0];
if (O && O.ok && G && D) {
var P = g(O.aguasCalc).filter(function (Q) { return Q.plano && g(Q.pecas).some(function (R) { return G.dentro([D.x, D.z], R.pts.map(function (S) { return [S.x, S.z]; })); }); })[0];
if (P) return { info: { normal: { x: -P.plano.bx, y: 1, z: -P.plano.bz }, ponto: { x: D.x, y: G.yPlano(P.plano, D.x, D.z), z: D.z } }, rotulo: "água do telhado " + E };
}
return null;
},
opFundacao: function (B, C, D, E) {
var F = e(); if (!F) return { ok: false, motivo: "O motor da fundação (js/bimfundacao.js) não carregou." };
var G = n.fundacao, H = {}, I = G.tipoFundacao;
Object.keys(G).forEach(function (Q) { if (Q !== "radierModo" && G[Q] != null) H[Q] = G[Q]; });
if (I !== "sapata") { delete H.alturaBase; delete H.larguraTopo; delete H.comprimentoTopo; }
if (I !== "bloco") { delete H.nEstacas; delete H.espacamento; }
if (I !== "bloco" && I !== "estaca") { delete H.diametro; delete H.comprimentoEstaca; }
if (I === "estaca") { delete H.largura; delete H.comprimento; delete H.altura; delete H.lastro; delete H.folga; }
if (I === "baldrame" || I === "corrida" || I === "radier") delete H.comprimento;
if (I === "radier") delete H.largura;
if (D && D.id != null) { H.nivelId = String(D.id); H.base = +D.elevacao || 0; } else H.base = +E || 0;
if (I === "baldrame" || I === "corrida") { if (!C.p1 || !C.p2) return { ok: false, motivo: (I === "corrida" ? "Sapata corrida" : "Baldrame") + ": clique o início e o fim." }; H.x = C.p1.x; H.z = C.p1.z; H.x1 = C.p2.x; H.z1 = C.p2.z; }
else if (I === "radier") {
if (C.contorno) H.contorno = C.contorno;
else if (C.p1 && C.p2) { var J = Math.min(C.p1.x, C.p2.x), K = Math.max(C.p1.x, C.p2.x), L = Math.min(C.p1.z, C.p2.z), M = Math.max(C.p1.z, C.p2.z); H.contorno = [{ x: J, z: L }, { x: K, z: L }, { x: K, z: M }, { x: J, z: M }]; }
else return { ok: false, motivo: "Radier: clique os cantos." };
} else { if (!C.p1) return { ok: false, motivo: "Clique onde a fundação fica." }; H.x = C.p1.x; H.z = C.p1.z; }
var N = this.novoId(B, "fu"), O = F.op(N, H);
if (!O) return { ok: false, motivo: "Fundação inválida: confira as medidas em Propriedades." };
var P = F.calcular(O, D ? [{ id: D.id, elevacao: +D.elevacao || 0 }] : []);
if (!P.ok) return { ok: false, motivo: (P.avisos || []).join(" ") || "Não deu para montar a fundação." };
return { ok: true, op: O, fundacao: P, resumo: o[I] + ": " + j(P.volume, 3) + " m³ de concreto" + (P.volumeEstacas > 0 && I === "bloco" ? " + " + j(P.volumeEstacas, 3) + " m³ de estacas (" + j(P.comprimentoEstacas) + " m)" : "") +
(P.escavacao > 0 ? ", escavação " + j(P.escavacao, 3) + " m³" : "") + (P.aco != null ? ", aço " + j(P.aco, 1) + " kg" : ", aço a informar (taxa kg/m³)") + "." };
},
opBorda: function (B, C, D) {
var E = c(); if (!E) return { ok: false, motivo: "O motor do telhado (js/bimtelhado.js) não carregou." };
var F = null, G = n.borda.tipoBorda;
g(B && B.telhados).forEach(function (K) {
if (!K || !K.ok || K.modo !== "perimetro" || (D != null && String(K.id) !== String(D))) return;
g(K.arestasCalc).forEach(function (L) {
var M = [L.beiral.a.x, L.beiral.a.z], N = [L.beiral.b.x, L.beiral.b.z], O = N[0] - M[0], P = N[1] - M[1], Q = O * O + P * P;
var R = Q > 0 ? Math.max(0, Math.min(1, ((C.x - M[0]) * O + (C.z - M[1]) * P) / Q)) : 0;
var S = Math.sqrt(Math.pow(M[0] + R * O - C.x, 2) + Math.pow(M[1] + R * P - C.z, 2));
if (S <= 1.0 && (!F || S < F.d)) F = { d: S, t: K, e: L };
});
});
if (!F) return { ok: false, motivo: "Clique perto de uma aresta de um telhado por perímetro (até 1 m da borda do beiral)." };
if (E.BORDAS[G].onde === "beiral" && !F.e.define) return { ok: false, motivo: E.BORDAS[G].rotulo + " vai no beiral: esta aresta é empena (não define inclinação)." };
var H = g(B && B.bordas).filter(function (K) { return K && String(K.telhado) === String(F.t.id) && K.tipoBorda === G; })[0];
if (H) {
var I = g(H.arestas).map(Number);
if (I.indexOf(F.e.orig) >= 0) return { ok: false, motivo: E.BORDAS[G].rotulo + " já está na aresta " + (F.e.orig + 1) + "." };
return { ok: true, op: { op: "borda", id: H.id, arestas: I.concat([F.e.orig]) }, resumo: E.BORDAS[G].rotulo + ": + aresta " + (F.e.orig + 1) + " (" + j(F.e.comprimento) + " m)." };
}
var J = E.opBorda(this.novoId(B, "bt"), { telhado: F.t.id, tipoBorda: G, arestas: [F.e.orig] });
return J ? { ok: true, op: J, resumo: E.BORDAS[G].rotulo + " na aresta " + (F.e.orig + 1) + " do telhado " + F.t.id + ": " + j(F.e.comprimento) + " m." } : { ok: false, motivo: "Borda inválida." };
},
opUnir: function (B, C, D) {
var E = g(B && B.telhados), F = E.filter(function (H) { return String(H.id) === String(C); })[0], G = E.filter(function (H) { return String(H.id) === String(D); })[0];
if (!F || !G) return { ok: false, motivo: "Clique em dois telhados criados aqui." };
if (String(C) === String(D)) return { ok: false, motivo: "Escolha um telhado diferente do primeiro." };
if (F.unir != null && String(F.unir) === String(D)) return { ok: true, op: { op: "telhado", id: F.id, unir: null }, resumo: "Telhado " + F.id + " desunido de " + G.id + "." };
return { ok: true, op: { op: "telhado", id: F.id, unir: String(G.id) }, resumo: "Telhado " + F.id + " unido a " + G.id + ": a parte de baixo sai e o encontro vira rincão." };
},
montar3d: function (B) {
if (!this.ativo() || !B || !B.THREE || !B.scene || !c() || !e()) return null;
var C = this, D = B.THREE, E = B.edit, F = new D.Group(), G = [], H = [], I = null;
var J = false, K = null, L = null, M = 0, N = "", O = null;
F.name = "p3-previa"; B.scene.add(F);
var P = { telhado: 1, fundacao: 1, "telhado-borda": 1, "telhado-unir": 1 };
function Q() { return E && E.b2 && E.b2.nivel ? E.b2.nivel : null; }
function R() { F.children.slice().forEach(function (sa) { F.remove(sa); if (sa.geometry) sa.geometry.dispose(); }); }
function S() { G = []; I = null; K = null; O = null; N = ""; H.forEach(function (sa) { if (B.limparMarca) B.limparMarca(sa); }); H = []; R(); }
function T(sa) { if (!B.marca) return; var ta = B.marca(new D.Vector3(sa.x, h(sa.y) ? sa.y : E.base, sa.z)); B.scene.add(ta); if (B.reescalar) B.reescalar(ta); H.push(ta); }
var U = new D.LineBasicMaterial({ color: 0x2fbf71, depthTest: false });
function V(sa) {
R(); if (sa.length < 2) return;
var ta = new D.BufferGeometry().setFromPoints(sa.map(function (va) { return new D.Vector3(va.x, E.base + 0.02, va.z); }));
var ua = new D.Line(ta, U); ua.renderOrder = 998; ua.raycast = function () {}; F.add(ua);
}
function W(sa) {
if (!sa.ok) { B.hint(sa.motivo); return true; }
if (sa.conjuntoPendente) {
S();
var ta = a.BimTelhadoParam, ua = [];
try { if (a.BIM && a.BIM.apoiarRaios && ta) ua = ta.semConjunto(E && E.estado, a.BIM.apoiarRaios(ta.amostrasDe(sa.contorno, null, null, E && E.estado), { excluirTipos: ta.TIPOS_SEM_TOPO })); } catch (ya) { ua = []; }
var va = ta ? ta.sugerirQueda(sa.contorno, ua) : { k: 0, fonte: "" };
O = { contorno: sa.contorno, nivel: sa.nivel, base: sa.base, amostras: ua, sug: va.k, fonteSug: va.fonte, hover: null };
B.hint(sa.resumo + " Sugerida: aresta " + (va.k + 1) + " (" + va.fonte + ")."); m(sa.resumo);
return true;
}
S(); B.op(sa.op); if (B.fechou) B.fechou();
var wa = d(), xa = !!(sa.op && sa.op.modelo && wa && wa.MODELOS && wa.MODELOS[sa.op.modelo] && wa.MODELOS[sa.op.modelo].mat === "madeira");
if ((n.telhado.madCalc === "auto" || xa) && sa.op && sa.op.op === "telhado" && a.MadCoberturaUI) a.MadCoberturaUI.aposLancar(sa.op.id);
B.hint(sa.resumo + " Clique para outro, ou Esc."); m(sa.resumo);
return true;
}
function X(sa) {
if (G.length < 3 || !sa || !isFinite(sa.clientX) || !B.telaDe) return false;
var ta = B.telaDe(G[0].x, E.base, G[0].z);
return ta && Math.abs(ta.x - sa.clientX) <= 12 && Math.abs(ta.y - sa.clientY) <= 12;
}
function Y(sa) {
if (sa === "telhado") return n.telhado.modo;
if (sa === "fundacao") { var ta = n.fundacao.tipoFundacao; return ta === "baldrame" || ta === "corrida" ? "dois" : (ta === "radier" ? n.fundacao.radierModo : "um"); }
return "um";
}
function Z(sa, ta, ua) {
var va = Y(sa), wa = a.BimBarraOpcoes, xa = G[G.length - 1];
if (!xa || !wa || !wa.travar || va === "um" || (va === "retangulo" && G.length === 1)) return ta;
var ya = null; try { var za = a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; ya = za && za.estado ? za.estado().ultimo : null; } catch (Ca) { ya = null; }
var Aa = ya && ya.p && Math.abs(ya.p.x - ta.x) < 1e-6 && Math.abs(ya.p.z - ta.z) < 1e-6 ? ya.tipo : null;
var Ba = wa.travar(xa, ta, { shift: !!(ua && ua.shiftKey), tipoSnap: Aa });
return Ba && Ba.travado ? { x: Ba.p.x, z: Ba.p.z } : ta;
}
var _ = new D.MeshBasicMaterial({ color: 0x2fbf71, transparent: true, opacity: 0.28, depthWrite: false, side: D.DoubleSide });
var $ = new D.LineBasicMaterial({ color: 0xe8a33d, depthTest: false });
function aa() { var sa = n.telhado.modo; return sa === "retangulo" || sa === "linha" || sa === "corte"; }
function ba() { var sa = n.telhado.modo; return sa === "linha" ? 3 : (sa === "corte" ? 4 : 2); }
function ca() { return n.telhado.aguas === 1 && n.telhado.modo === "retangulo" ? (n.telhado.seguir || K) : null; }
function da(sa) { var ta = G.slice(); if (sa && ta.length < ba()) ta.push(sa); return ta; }
function ea(sa, ta) {
var ua = sa.ate.x - sa.de.x, va = sa.ate.z - sa.de.z, wa = Math.sqrt(ua * ua + va * va); if (!(wa > 1e-6)) return null;
var xa = ua / wa, ya = va / wa, za = Math.min(0.35, wa * 0.35), Aa = typeof ta === "function" ? ta : function () { return ta; };
function Ba(Ca, Da) { return { x: Ca, y: Aa(Ca, Da), z: Da }; }
return [[Ba(sa.de.x, sa.de.z), Ba(sa.ate.x, sa.ate.z)], [Ba(sa.ate.x - xa * za - ya * za * 0.6, sa.ate.z - ya * za + xa * za * 0.6), Ba(sa.ate.x, sa.ate.z), Ba(sa.ate.x - xa * za + ya * za * 0.6, sa.ate.z - ya * za - xa * za * 0.6)]];
}
function fa(sa, ta) {
if (!sa || sa.length < 2) return;
var ua = new D.BufferGeometry().setFromPoints(sa.map(function (wa) { return new D.Vector3(wa.x, h(wa.y) ? wa.y : E.base + 0.02, wa.z); }));
var va = new D.Line(ua, ta || U); va.renderOrder = 998; va.raycast = function () {}; va.frustumCulled = false; F.add(va);
}
function ga(sa, ta) {
var ua = JSON.stringify([G, ta || null, sa ? [Math.round(sa.x * 100), Math.round(sa.z * 100), h(sa.y) ? Math.round(sa.y * 100) : null] : null, n.telhado.modo, n.telhado.aguas, n.telhado.ref, n.telhado.comp, n.telhado.larg, n.telhado.inclinacao, !!ca()]);
if (ua === N) return; N = ua;
R();
var va = ta || da(sa), wa = E.base + 0.02, xa = C.contornoDesenho(va, { seguir: ca() });
if (n.telhado.modo === "corte" && va.length >= 2) fa([va[0], va[1]]);
if (!xa.ok || !xa.contorno) { if (va.length >= 2 && n.telhado.modo !== "corte") fa(va); return; }
fa(xa.contorno.concat([xa.contorno[0]]).map(function (Fa) { return { x: Fa.x, y: wa, z: Fa.z }; }));
var ya = null; try { ya = C.opTelhadoDesenho(E.estado, va, Q(), E.base, { seguir: ca(), leve: true }); } catch (Fa) { ya = null; }
var za = c(), Aa = ya && ya.ok ? ya.telhado : null, Ba = function () { return wa; };
if (Aa && za) {
var Ca = [];
g(Aa.aguasCalc).forEach(function (Fa) {
g(Fa.pecas).forEach(function (Ga) {
var Ha = Ga.pts.map(function (Ja) { return [Ja.x, Ja.z]; }), Ia = []; try { Ia = za.triangular(Ha); } catch (Ja) { Ia = []; }
Ia.forEach(function (Ja) { Ja.forEach(function (Ka) { Ca.push(Ka[0], za.yPlano(Fa.plano, Ka[0], Ka[1]) + 0.01, Ka[1]); }); });
});
});
if (Ca.length) {
var Da = new D.BufferGeometry(); Da.setAttribute("position", new D.Float32BufferAttribute(Ca, 3));
var Ea = new D.Mesh(Da, _); Ea.renderOrder = 997; Ea.raycast = function () {}; Ea.frustumCulled = false; F.add(Ea);
Ba = function (Fa, Ga) { var Ha = za.alturaEm ? za.alturaEm(Aa, Fa, Ga) : null; return Ha == null ? wa : Ha + 0.05; };
}
}
g(xa.setas).forEach(function (Fa) { var Ga = ea(Fa, Ba); if (Ga) Ga.forEach(function (Ha) { fa(Ha, $); }); });
}
function ha(sa) {
if (!O) return -1;
var ta = O.contorno, ua = ta.length, va = -1, wa = Infinity;
for (var xa = 0; xa < ua; xa++) {
var ya = ta[xa], za = ta[(xa + 1) % ua], Aa = za.x - ya.x, Ba = za.z - ya.z, Ca = Aa * Aa + Ba * Ba, Da = Ca > 0 ? Math.max(0, Math.min(1, ((sa.x - ya.x) * Aa + (sa.z - ya.z) * Ba) / Ca)) : 0;
var Ea = Math.sqrt(Math.pow(ya.x + Da * Aa - sa.x, 2) + Math.pow(ya.z + Da * Ba - sa.z, 2));
if (Ea < wa) { wa = Ea; va = xa; }
}
return va;
}
function ia(sa) {
if (!O) return false;
var ta = a.BIM, ua = a.BimTelhadoParam, va = a.BimTelhadoParamUI, wa = null;
if (!ua || !va) { B.hint("O motor do Telhado paramétrico não carregou."); return true; }
try { wa = ta && ta.editarEstado ? ta.editarEstado().estado : null; } catch (Ba) { wa = null; }
var xa = O, ya = va.entrada(n.telhado, xa, sa, wa, ta);
var za = ua.montarLote(wa || {}, ya);
if (!za.ok && za.substituir && za.substituir.length) {
var Aa = false;
try { Aa = a.confirm("Substituir o conjunto existente?\n\nO tracejado cai sobre o conjunto " + za.substituir.join(", ") + " (telhado, forro, calha, rufo e testeira). Aceitando, ele é apagado e o novo entra no lugar, num passo só: um Ctrl+Z restaura o antigo."); } catch (Ba) { Aa = false; }
if (!Aa) { S(); B.hint("Nada mudou: o conjunto existente ficou como estava. Desenhe outro contorno, em outro lugar, ou Esc."); m("Substituição recusada: nada mudou."); return true; }
ya.substituir = za.substituir; za = ua.montarLote(wa || {}, ya);
}
if (!za.ok) { B.hint(za.motivo + (za.corrigir ? " " + za.corrigir : "")); m(za.motivo); return true; }
S(); B.op(za.lote); if (B.fechou) B.fechou();
B.hint(za.resumo.titulo + ". Clique para outro, ou Esc."); m(za.resumo.titulo + " — " + za.resumo.linhas[0]);
va.mostrarResumo(za, sa);
return true;
}
function ja(sa) {
var ta = ha(sa);
if (ta < 0) { B.hint("Clique perto de uma aresta do contorno."); return true; }
return ia(ta);
}
function ka(sa) {
if (!O) return [];
if (sa) O.hover = ha(sa);
var ta = O.hover != null && O.hover >= 0 ? O.hover : O.sug, ua = O.contorno, va = ua.length, wa = ua[ta], xa = ua[(ta + 1) % va], ya = [{ pts: ua, cls: "pm-telhado-param", fechar: true }];
var za = xa.x - wa.x, Aa = xa.z - wa.z, Ba = Math.sqrt(za * za + Aa * Aa); if (!(Ba > 1e-6)) return ya;
var Ca = 0, Da = 0; ua.forEach(function (Ma) { Ca += Ma.x / va; Da += Ma.z / va; });
var Ea = -Aa / Ba, Fa = za / Ba; if ((Ca - wa.x) * Ea + (Da - wa.z) * Fa < 0) { Ea = -Ea; Fa = -Fa; }
var Ga = (wa.x + xa.x) / 2, Ha = (wa.z + xa.z) / 2, Ia = Math.min(1.2, Ba * 0.25), Ja = Ga + Ea * Ia, Ka = Ha + Fa * Ia, La = Math.min(0.35, Ia * 0.35);
ya.push({ pts: [{ x: Ja, z: Ka }, { x: Ga, z: Ha }], cls: "pm-telhado-seta" });
ya.push({ pts: [{ x: Ga + Ea * La - za / Ba * La * 0.6, z: Ha + Fa * La - Aa / Ba * La * 0.6 }, { x: Ga, z: Ha }, { x: Ga + Ea * La + za / Ba * La * 0.6, z: Ha + Fa * La + Aa / Ba * La * 0.6 }], cls: "pm-telhado-seta" });
ya.push({ pts: [wa, xa], cls: "pm-telhado-queda" });
return ya;
}
function la(sa, ta, ua) {
var va = B.alvo ? B.alvo() : null, wa = va != null ? C.infoDaPeca(E.estado, va, ta) : null;
if (wa) return wa;
if (ua && ua._planta) { wa = C.pecaNaPlanta(E.estado, ta, 0.4); if (wa) return wa; }
if (sa && sa.face && sa.object && sa.object.matrixWorld) {
var xa = sa.face.normal.clone().transformDirection(sa.object.matrixWorld);
return { info: { normal: { x: xa.x, y: xa.y, z: xa.z }, ponto: { x: sa.point.x, y: sa.point.y, z: sa.point.z } }, rotulo: "face inclinada" };
}
return null;
}
function ma() { try { if (a.BimBarraOpcoes && a.BimBarraOpcoes.pintar) a.BimBarraOpcoes.pintar(); } catch (sa) {} }
function na() {
var sa = n.telhado, ta = sa.modo, ua = G.length, va = sa.aguas === 1 ? "1 água" : (sa.aguas === 2 ? "2 águas" : "várias águas");
if (J) return "Seguir inclinação: clique na peça (viga, terça, peça de madeira) ou na face inclinada de um volume/laje. Esc cancela.";
if (ta === "linha") return ua === 0 ? "Telhado (" + va + ") por linha: clique o INÍCIO da " + (sa.ref === "cumeeira" ? "cumeeira" : "linha do beiral") + "." :
(ua === 1 ? "Agora o FIM da linha" + (sa.comp ? " (comprimento " + j(sa.comp) + " m: só a direção)" : "") + ". Digite um número para cotar." : "Agora clique para que lado é o CAIMENTO" + (sa.larg ? " (largura " + j(sa.larg) + " m)" : " (a distância é a largura)") + ". Enter confirma.");
if (ta === "corte") return ua === 0 ? "Telhado (" + va + ") por corte: clique o pé da água (beiral) na linha do perfil." : (ua === 1 ? "Agora o topo da água (cumeeira). No 3D, com a altura dos pontos, a inclinação sai da linha." :
(ua === 2 ? "Agora onde o telhado COMEÇA." : "Agora onde o telhado TERMINA. Enter confirma."));
if (ta === "retangulo") { var wa = ca(); return (wa ? "Seguindo " + wa.rotulo + " (" + j(wa.inclinacao, 1) + " %): " : "Telhado (" + va + "): ") + (ua === 0 ? "clique dois cantos OPOSTOS (pela linha da parede, sem o beiral)." : "agora o canto oposto. Enter confirma."); }
return "";
}
function oa() {
var sa = C.opTelhadoDesenho(E.estado, G, Q(), E.base, { seguir: ca() });
if (sa.ok && K && !n.telhado.seguir) sa.resumo += " (inclinação da face: " + j(K.inclinacao, 1) + " %)";
if (sa.ok && (n.telhado.comp != null || n.telhado.larg != null)) { n.telhado.comp = null; n.telhado.larg = null; setTimeout(ma, 0); }
return W(sa);
}
function pa(sa, ta, ua) {
var va = n.telhado, wa = { x: ua.x, y: ua.y, z: ua.z };
if (J) {
var xa = la(ta, wa, sa), ya = C.seguir(xa ? xa.info : null, xa ? xa.rotulo : null);
if (!ya.ok) { B.hint(ya.motivo); return true; }
J = false; S(); ma();
var za = "Seguindo " + ya.rotulo + ": " + j(ya.inclinacao, 1) + " %, apoio na cota " + j(ya.ponto.y) + " m. Clique dois cantos do telhado de 1 água.";
B.hint(za); m(za); return true;
}
if (!G.length && va.modo === "retangulo" && va.aguas === 1 && !va.seguir && ta && ta.face && !(sa && sa._planta)) {
var Aa = la(ta, wa), Ba = Aa && Aa.info && Aa.info.normal ? u(Aa.info, "face inclinada") : null;
if (Ba && Ba.ok) K = Ba;
}
if (G.length === 1 && va.modo !== "retangulo" && !(sa && sa._corte)) { var Ca = Z("telhado", wa, sa); if (Ca !== wa) wa = { x: Ca.x, y: wa.y, z: Ca.z }; }
G.push(wa); T(wa);
if (G.length >= ba()) return oa();
N = ""; ga(L);
B.hint(na() + (K && G.length === 1 ? " Face inclinada capturada: " + j(K.inclinacao, 1) + " %." : ""));
return true;
}
function qa() {
if (!E || !E.on || E.sub !== "telhado" || !aa() || !G.length) return false;
var sa = n.telhado, ta = L;
if (!ta) { var ua = G[G.length - 1]; ta = { x: ua.x + 1, y: ua.y, z: ua.z + 1 }; }
if (sa.modo === "linha" && G.length === 1 && h(sa.comp) && sa.comp > 0) {
var va = G[0], wa = ta.x - va.x, xa = ta.z - va.z, ya = Math.sqrt(wa * wa + xa * xa); if (!(ya > 1e-6)) { wa = 1; xa = 0; ya = 1; }
ta = { x: va.x + wa / ya * sa.comp, y: ta.y, z: va.z + xa / ya * sa.comp };
}
G.push(ta); T(ta);
if (G.length >= ba()) { oa(); return true; }
N = ""; ga(L); B.hint(na());
return true;
}
var ra = {
contar: function (sa) { return g(sa && sa.telhados).length + g(sa && sa.bordas).length + g(sa && sa.fundacoes).length + g(sa && sa.platibandas).length + g(sa && sa.calhasEmbutidas).length + g(sa && sa.condutores).length + g(sa && sa.sancas).length; },
dica: function (sa) {
if (sa === "telhado" && (aa() || J)) return na();
if (sa === "telhado") { var ta = n.telhado.modo; return ta === "contorno" ? "Telhado por perímetro: clique os cantos (pela linha da parede); feche no primeiro ponto ou com Enter. O beiral sai para fora." : (ta === "extrusao" ? "Telhado por extrusão: clique o início e o fim da base e depois até onde ele vai." : "Telhado: clique dois cantos OPOSTOS (pela linha da parede, sem o beiral)."); }
if (sa === "fundacao") { var ua = n.fundacao.tipoFundacao; return ua === "baldrame" ? "Baldrame: clique o início e o fim." : ua === "corrida" ? "Sapata corrida: clique o início e o fim." : (ua === "radier" ? (n.fundacao.radierModo === "contorno" ? "Radier: clique os cantos; feche no primeiro ponto ou com Enter." : "Radier: clique dois cantos opostos.") : o[ua] + ": clique o centro."); }
if (sa === "telhado-borda") return c().BORDAS[n.borda.tipoBorda].rotulo + ": clique perto da aresta do telhado (a borda do beiral).";
if (sa === "telhado-unir") return I ? "Agora clique o telhado em que o " + I + " encosta." : "Unir telhado: clique o telhado que ENTRA no outro.";
return "";
},
aoSub: function (sa) { S(); J = false; void sa; },
cancelar: function () { S(); J = false; },
pendentes: function () { return G.length + (J ? 1 : 0) + (O ? 1 : 0); },
queda: function (sa) { return O ? ia(sa != null ? sa : O.sug) : false; },
quedaPendente: function () { return O ? { sug: O.sug, fonte: O.fonteSug, n: O.contorno.length, contorno: O.contorno } : null; },
base: function () { var sa = G[0]; return sa && G.length === 1 && E && E.sub === "telhado" && aa() && n.telhado.modo !== "retangulo" ? { x: sa.x, z: sa.z } : null; },
avancar: qa,
pegarPeca: function (sa) { var ta = sa == null ? !J : !!sa; S(); J = ta; if (B.hint && E && E.sub === "telhado") B.hint(na()); return J; },
pegando: function () { return J; },
refazerPrevia: function () { N = ""; if (G.length) ga(L); else R(); },
previaPontos: function (sa) { if (!E || !E.on || E.sub !== "telhado") return false; N = ""; ga(null, g(sa)); return true; },
previaPlanta: function (sa) {
if (E && E.on && E.sub === "telhado" && O) return ka(sa);
if (!E || !E.on || E.sub !== "telhado" || !aa()) return [];
if (sa) L = { x: sa.x, y: E.base, z: sa.z };
var ta = [], ua = da(L), va = G.length ? C.contornoDesenho(ua, { seguir: ca() }) : null;
if (n.telhado.modo === "corte" && ua.length >= 2) ta.push({ pts: [ua[0], ua[1]], cls: "pm-elastico" });
if (va && va.ok && va.contorno) {
ta.push({ pts: va.contorno, cls: "pm-telhado", fechar: true });
g(va.setas).forEach(function (wa) { var xa = ea(wa, 0); if (xa) xa.forEach(function (ya) { ta.push({ pts: ya, cls: "pm-telhado-seta" }); }); });
} else if (ua.length >= 2) ta.push({ pts: ua, cls: "pm-elastico" });
return ta;
},
estado: function () { return { pts: G.map(function (sa) { return { x: sa.x, y: sa.y, z: sa.z }; }), pegando: J, segAuto: K, cursor: L, previa: F.children.length }; },
criarPorContorno: function (sa, ta) {
if (!E || !E.on || E.sub !== "telhado") return false;
S();
var ua = C.opTelhado(E.estado, { contorno: sa.map(function (va) { var wa = { x: va.x, z: va.z }; if (va.d === false) wa.d = false; return wa; }), arestaSobe: ta && ta.arestaSobe, vincular: ta && ta.vincular }, Q(), E.base);
if (ua.ok && ua.conjuntoPendente) { W(ua); return ta && h(ta.arestaSobe) && ta.arestaSobe >= 0 ? ia(ta.arestaSobe) : true; }
return ua.ok ? W(ua) && true : (B.hint(ua.motivo), false);
},
lancarAuto: function (sa, ta) {
ta = ta || {};
if (!E || !E.on) return { ok: false, motivo: "Ligue o Editor (Modelador) para lançar o telhado." };
S();
var ua = { contorno: g(sa).map(function (xa) { var ya = { x: xa.x, z: xa.z }; if (xa.d === false) ya.d = false; return ya; }), vincular: ta.vincular || "externa", beiral: ta.beiral, distMeio: h(ta.distMeio) ? ta.distMeio : (a.BimTelhadoAuto ? a.BimTelhadoAuto.DIST_MEIO : undefined), modeloMadeira: ta.modeloMadeira !== false, aguasContorno: false };
var va = C.opTelhado(E.estado, ua, Q(), E.base);
if (!va.ok) { B.hint(va.motivo); return { ok: false, motivo: va.motivo }; }
if (va.conjuntoPendente) { var wa = "O Telhado paramétrico está ligado: desligue-o para lançar o telhado automático."; B.hint(wa); return { ok: false, motivo: wa }; }
B.op(va.op); if (B.fechou) B.fechou();
B.hint(va.resumo); m(va.resumo);
return { ok: true, id: va.op.id, resumo: va.resumo, op: va.op };
},
fechar: function () {
var sa = E && E.sub; if (!P[sa] || G.length < 3) return false;
var ta = G.map(function (ua) { return { x: ua.x, z: ua.z }; });
if (sa === "telhado" && n.telhado.modo === "contorno") return W(C.opTelhado(E.estado, { contorno: ta }, Q(), E.base));
if (sa === "fundacao" && n.fundacao.tipoFundacao === "radier" && n.fundacao.radierModo === "contorno") return W(C.opFundacao(E.estado, { contorno: ta }, Q(), E.base));
return false;
},
mover: function (sa) {
if (E && E.on && E.sub === "telhado" && O && B.planoPonto) { var ta = B.planoPonto(sa.clientX, sa.clientY); if (ta) O.hover = ha({ x: ta.x, z: ta.z }); return false; }
var ua = E && E.on ? E.sub : null; if (!P[ua] || !G.length || !B.planoPonto) return false;
var va = B.planoPonto(sa.clientX, sa.clientY); if (!va) return false;
if (ua === "telhado" && aa()) {
var wa = null; try { var xa = a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; wa = xa && xa.estado ? xa.estado().ultimo : null; } catch (Da) { wa = null; }
var ya = wa && wa.p && h(wa.p.x) ? { x: wa.p.x, y: h(wa.p.y) ? wa.p.y : va.y, z: wa.p.z } : { x: va.x, y: va.y, z: va.z };
if (n.telhado.modo !== "retangulo" && G.length === 1) { var za = Z(ua, ya, sa); ya = { x: za.x, y: ya.y, z: za.z }; }
L = ya;
var Aa = Date.now(); if (Aa - M < 30) return false; M = Aa;
ga(L); return false;
}
var Ba = Y(ua), Ca = G[0];
if (Ba === "retangulo" && G.length === 1) V([Ca, { x: va.x, z: Ca.z }, { x: va.x, z: va.z }, { x: Ca.x, z: va.z }, Ca]);
else V(G.concat([Z(ua, { x: va.x, z: va.z }, sa)]));
return false;
},
clique: function (sa, ta, ua, va) {
if (!P[sa]) return false;
if (!va) { B.hint("Não achei o ponto no plano de trabalho: clique no chão do nível."); return true; }
var wa = { x: va.x, z: va.z };
if (sa === "telhado" && O) return ja(wa);
if (sa === "telhado-unir") {
var xa = B.alvo ? B.alvo() : null, ya = xa != null && g(E.estado && E.estado.telhados).some(function (Ba) { return String(Ba.id) === String(xa); });
if (!ya) { B.hint("Clique EM CIMA de um telhado criado aqui."); return true; }
if (!I) { I = String(xa); B.hint(ra.dica(sa)); return true; }
var za = C.opUnir(E.estado, I, xa); I = null; return W(za);
}
if (sa === "telhado-borda") return W(C.opBorda(E.estado, wa, null));
if (sa === "telhado" && (aa() || J)) return pa(ta, ua, va);
var Aa = Y(sa);
if (Aa === "um") return W(C.opFundacao(E.estado, { p1: wa }, Q(), E.base));
if (Aa === "contorno" && X(ta)) return ra.fechar();
wa = Z(sa, wa, ta);
G.push(wa); T(wa);
if (Aa === "dois" && G.length === 2) return W(C.opFundacao(E.estado, { p1: G[0], p2: G[1] }, Q(), E.base));
if (Aa === "retangulo" && G.length === 2) return W(sa === "telhado" ? C.opTelhado(E.estado, { p1: G[0], p2: G[1] }, Q(), E.base) : C.opFundacao(E.estado, { p1: G[0], p2: G[1] }, Q(), E.base));
if (Aa === "extrusao" && G.length === 3) return W(C.opTelhado(E.estado, { p1: G[0], p2: G[1], p3: G[2] }, Q(), E.base));
B.hint(Aa === "contorno" ? G.length + " ponto(s)" + (G.length >= 3 ? " — clique no primeiro ponto ou Enter para fechar." : " — siga clicando os cantos.") : (Aa === "extrusao" ? (G.length === 1 ? "Agora o fim da base." : "Agora até onde a extrusão vai.") : "Agora o outro ponto."));
return true;
},
malhas: function (sa, ta, ua) { C.desenhar(D, sa, ta, ua); }
};
if (typeof window !== "undefined") window.addEventListener("keydown", function (sa) {
if (!E || !E.on || !P[E.sub]) return;
var ta = sa.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(ta.tagName || "") || ta.isContentEditable) return;
if (E.sub === "telhado" && O && sa.key === "Enter") { sa.preventDefault(); sa.stopImmediatePropagation(); ia(O.sug); return; }
if (E.sub === "telhado" && aa() && G.length) {
if (sa.key === "Enter") { if (qa()) { sa.preventDefault(); sa.stopImmediatePropagation(); } return; }
if (!sa.ctrlKey && !sa.metaKey && !sa.altKey && /^[0-9]$/.test(sa.key)) {
var ua = n.telhado.modo, va = ua === "linha" ? (G.length === 1 ? "comp" : "larg") : (ua === "retangulo" ? "comp" : "incl");
var wa = typeof document !== "undefined" ? document.querySelector('[data-bbo="p3:' + va + '"]') : null;
if (wa) { wa.focus(); wa.value = sa.key; try { wa.setSelectionRange(1, 1); } catch (xa) {} sa.preventDefault(); sa.stopImmediatePropagation(); }
return;
}
}
if (sa.key !== "Enter" || G.length < 3) return;
if (ra.fechar()) { sa.preventDefault(); sa.stopPropagation(); }
}, true);
this._m3d = ra;
return ra;
},
_mats: null,
_mat: function (B, C) {
var D = this._mats || (this._mats = {});
if (D[C]) return D[C];
var E = { ceramica: 0xa65a3a, fibrocimento: 0xb9bcbe, metalica: 0x8f9aa6, concreto: 0xa9b0b8, chapa: 0x8a8f96, intradorso: 0xe8e2d4, isolante: 0xf3efe2, reboco: 0xe4e0d8, pvc: 0xeceae4,
madeiraEstr: 0x9c6b3f, concretoTelha: 0x6e7275,
"nucleo-eps": 0xe6e4dc, "nucleo-pir": 0xe3cf8f, "nucleo-pu": 0xe8d27c };
if (C === "madeira") {
var F = a.BimTextura, G = "forro_madeira_lambri", H = F && F.BIB && F.BIB[G], I = H && H.media ? H.media : [0.63, 0.44, 0.28];
var J = new B.MeshStandardMaterial({ color: new B.Color().setRGB(I[0], I[1], I[2], B.SRGBColorSpace), metalness: 0.05, roughness: 0.65, side: B.DoubleSide });
J.userData.corLin = J.color.clone(); J.userData.rgba = [I[0], I[1], I[2], 1];
if (H) { J.userData.tex = { slug: G, escala: H.m, asp: H.asp || 1, fonte: "telha", classe: "", material: G }; J.userData.corIfc = [I[0], I[1], I[2]]; }
D[C] = J;
return D[C];
}
if (/^tex:/.test(C)) {
var K = C.slice(4).split(":"), L = K[0], M = a.BimTextura, N = M && M.BIB && M.BIB[L];
var O = K[1] ? K[1].split(",").map(Number) : (N && N.media ? N.media : [0.8, 0.8, 0.8]);
var P = new B.MeshStandardMaterial({ color: new B.Color().setRGB(O[0], O[1], O[2], B.SRGBColorSpace), metalness: 0.05, roughness: 0.55, side: B.DoubleSide });
P.userData.corLin = P.color.clone(); P.userData.rgba = [O[0], O[1], O[2], 1];
var Q = K[2] != null ? Number(K[2]) : 1;
if (Q > 0 && Q < 1) { P.transparent = true; P.opacity = Q; P.depthWrite = false; P.userData.rgba[3] = Q; }
if (N && (!M.existe || M.existe(L))) { P.userData.tex = { slug: L, escala: N.m, asp: N.asp || 1, fonte: "telha", classe: "", material: L }; P.userData.corIfc = [O[0], O[1], O[2]]; }
D[C] = P;
return D[C];
}
D[C] = new B.MeshStandardMaterial({ color: E[C] || 0xa9b0b8, metalness: C === "chapa" || C === "metalica" ? 0.4 : 0.03, roughness: /^nucleo/.test(C) ? 0.95 : 0.85, side: B.DoubleSide });
var R = { ceramica: { slug: "telha_ceramica", escala: 4.1 }, concretoTelha: { slug: "cimento_queimado" }, fibrocimento: { slug: "concreto_liso_claro" }, metalica: { slug: "aluminio_escovado" } }[C];
var S = a.BimTextura, T = R && S && S.BIB ? S.BIB[R.slug] : null;
if (T && (!S.existe || S.existe(R.slug))) {
var U = E[C], V = [((U >> 16) & 255) / 255, ((U >> 8) & 255) / 255, (U & 255) / 255];
if (B.SRGBColorSpace) D[C].color = new B.Color().setRGB(V[0], V[1], V[2], B.SRGBColorSpace);
D[C].userData.corLin = D[C].color.clone(); D[C].userData.rgba = [V[0], V[1], V[2], 1];
D[C].userData.tex = { slug: R.slug, escala: R.escala || T.m, asp: T.asp || 1, fonte: "telha", classe: "", material: R.slug }; D[C].userData.corIfc = V;
}
return D[C];
},
_prisma: function (B, C, D, E) {
var F = function (L) { return new B.Vector2(L[0], L[1]); }, G = [], H = [];
try { H = B.ShapeUtils.triangulateShape(C.map(F), []); } catch (L) { H = []; }
function I(L, M) { G.push(C[L][0], M ? E(L) : D(L), C[L][1]); }
H.forEach(function (L) { I(L[0], 0); I(L[2], 0); I(L[1], 0); I(L[0], 1); I(L[1], 1); I(L[2], 1); });
for (var J = 0; J < C.length; J++) { var K = (J + 1) % C.length; I(J, 0); I(K, 0); I(K, 1); I(J, 0); I(K, 1); I(J, 1); }
return this._geo(B, G);
},
_faces: function (B, C) {
var D = [];
C.forEach(function (E) { for (var F = 1; F + 1 < E.length; F++) [E[0], E[F], E[F + 1]].forEach(function (G) { D.push(G[0], G[1], G[2]); }); });
return this._geo(B, D);
},
_geo: function (B, C) {
var D = new B.BufferGeometry(); D.setAttribute("position", new B.Float32BufferAttribute(C, 3));
var E = []; for (var F = 0; F < C.length / 3; F++) E.push(F);
D.setIndex(E); D.computeVertexNormals(); D.computeBoundingBox(); return D;
},
desenhar: function (B, C, D, E) {
var F = this;
function G(H, I, J, K, L) {
D.tipos[I] = (D.tipos[I] || 0) + 1; D.qto[H] = K;
D.elementos.push({ id: H, uid: "edit:" + H, mid: "edit", arquivo: D.nome, tipo: I, nome: J, etapa: null, codOrc: null, qto: K, disciplina: L || "arquitetura" });
D.nEl++;
}
g(C.telhados).forEach(function (H) {
if (!H || !H.ok) return;
var I = a.BimTelhadoForma;
if (H.forma && I && I.geometria) {
var J = null; try { J = I.geometria(H); } catch (V) { J = null; }
if (J && J.grupos.length) {
var K = c().telha(H.tipoId), L = K ? K.familia : "";
J.grupos.forEach(function (V) {
var W = V.material === "aco" ? "chapa" : (V.corRgb ? "tex:" + V.textura + ":" + V.corRgb.join(",") + b(V.transparencia) : /policarb|vidro|fibra de vidro/.test(L) ? "tex:" + I.texturaDaTelha(K) + ":0.867,0.922,0.949:0.45" : (L === "fibrocimento" ? "fibrocimento" : (L === "concreto" ? "concretoTelha" : (/ceram/.test(L) ? "ceramica" : "metalica"))));
var X = F._mat(B, W), Y = new B.Mesh(F._geo(B, V.pos), X);
Y.userData.telhadoGrupo = V.chave;
E(Y, H.id, "IFCROOF", X);
});
G(H.id, "IFCROOF", "Telhado " + (H.formaRotulo || "") + (H.tipoTelhado ? " — " + H.tipoTelhado.rotulo : "") + " (sintético " + H.id + ")", { area: H.area, areaProjecao: H.areaProjecao, volume: H.volume, comprimento: H.cumeeira, contagem: 1 });
return;
}
}
var M = d();
if (H.pacote && H.pacote.ok && M && M.geometria) {
var N = null; try { N = M.geometria(H); } catch (V) { N = null; }
if (N && N.grupos.length) {
var O = c().telha(H.tipoId), P = O ? O.familia : "";
N.grupos.forEach(function (V) {
var W = H.cor && I && I.corValida(H.cor) && /^telha-(?!baixo|nucleo)/.test(String(V.chave)) && V.material !== "telha-madeira" && V.material !== "telha-nucleo" ? I.rgbDe(H.cor.hex) : null;
var X = W ? "tex:" + I.texturaDaTelha(O) + ":" + W.join(",") : V.textura ? "tex:" + V.textura + (V.corRgb ? ":" + V.corRgb.join(",") : "") : V.material === "madeira" ? "madeiraEstr" : (V.material === "aco" ? "chapa" : (V.material === "telha-madeira" ? "madeira" : (V.material === "telha-nucleo" ? "nucleo-" + String(V.nucleo || "EPS").toLowerCase() : (P === "fibrocimento" ? "fibrocimento" : (P === "metalica" || P === "sanduiche" ? "metalica" : (P === "concreto" ? "concretoTelha" : "ceramica"))))));
var Y = F._mat(B, X), Z = new B.Mesh(F._geo(B, V.pos), Y);
Z.userData.telhadoGrupo = V.chave;
E(Z, H.id, "IFCROOF", Y);
});
G(H.id, "IFCROOF", "Telhado " + (H.tipoTelhado ? H.tipoTelhado.rotulo : "") + " — " + H.nAguas + " água(s), " + H.pacote.rotulo + " (sintético " + H.id + ")", { area: H.area, areaProjecao: H.areaProjecao, volume: H.volume, comprimento: H.cumeeira, contagem: 1 });
return;
}
}
var Q = H.tipoTelhado && H.tipoTelhado.camadas && H.tipoTelhado.camadas[0], R = String(Q && Q.material || "").toLowerCase();
var S = F._mat(B, /fibro/.test(R) ? "fibrocimento" : (/aço|aco|metal|eps/.test(R) ? "metalica" : "ceramica")), T = +H.espessura || 0.08;
if (H.cor && I && I.corValida(H.cor)) S = F._mat(B, "tex:" + I.texturaDaTelha(c().telha(H.tipoId)) + ":" + I.rgbDe(H.cor.hex).join(",") + b(H.cor.transparencia));
var U = H.tipoTelhado && g(H.tipoTelhado.camadas).length > 1 ? H.tipoTelhado.camadas : null;
g(H.aguasCalc).forEach(function (V) {
V.pecas.forEach(function (W) {
var X = W.pts.map(function (ha) { return [ha.x, ha.z]; }), Y = W.pts.map(function (ha) { return ha.y; }), Z = T * V.fator;
if (!U) { E(new B.Mesh(F._prisma(B, X, function (ha) { return Y[ha]; }, function (ha) { return Y[ha] + Z; }), S), H.id, "IFCROOF", S); return; }
var _ = Z, $;
for ($ = 0; $ < U.length; $++) {
var aa = (+U[$].e || 0) * V.fator, ba = String(U[$].material || "").toLowerCase(), ca = _, da = _ - aa, ea;
ea = /madeira/.test(ba) ? "madeira" : (/eps|pir|isol/.test(ba) ? "isolante" : (/aço|aco|metal/.test(ba) ? "metalica" : "ceramica"));
var fa = F._mat(B, ea), ga = F._prisma(B, X, function (ha) { return Y[ha] + da; }, function (ha) { return Y[ha] + ca; });
E(new B.Mesh(ga, fa), H.id, "IFCROOF", fa);
_ = da;
}
});
});
G(H.id, "IFCROOF", "Telhado " + (H.tipoTelhado ? H.tipoTelhado.rotulo : "") + " — " + H.nAguas + " água(s) (sintético " + H.id + ")", { area: H.area, areaProjecao: H.areaProjecao, volume: H.volume, comprimento: H.cumeeira, contagem: 1 });
});
g(C.bordas).forEach(function (H) {
if (!H || !H.ok) return;
var I = F._mat(B, H.tipoBorda === "intradorso" ? "intradorso" : "chapa"), J = +H.larguraEf || 0.1, K = +H.alturaEf || 0.1, L = 0;
if (H.tipoBorda === "intradorso") g(H.placas).forEach(function (M) {
var N = M.pts.map(function (P) { return [P.x, P.z]; }), O = +M.y || 0;
if (B.ShapeUtils.area(N.map(function (P) { return new B.Vector2(P[0], P[1]); })) < 0) N.reverse();
E(new B.Mesh(F._prisma(B, N, function () { return O - J; }, function () { return O; }), I), H.id, H.ifc, I); L++;
});
else if (H.tipoBorda === "calha" && H.perfil && a.BimCoberturaUI && a.BimCoberturaUI.trocho) L += a.BimCoberturaUI.trocho(B, F, H.perfil, I, E, H.id, H.ifc);
else g(H.segs).forEach(function (M) {
var N = new B.Vector3(M.a.x, M.a.y - K / 2, M.a.z), O = new B.Vector3(M.b.x, M.b.y - K / 2, M.b.z), P = N.distanceTo(O);
if (!(P > 1e-4)) return;
var Q = new B.Mesh(new B.BoxGeometry(P, K, J), I);
Q.position.copy(N).add(O).multiplyScalar(0.5);
Q.quaternion.setFromUnitVectors(new B.Vector3(1, 0, 0), O.clone().sub(N).normalize());
E(Q, H.id, H.ifc, I); L++;
});
if (L) G(H.id, H.ifc, ({ calha: "Calha", rufo: "Rufo", testeira: "Testeira", intradorso: "Intradorso" })[H.tipoBorda] + " (sintético " + H.id + ")", { comprimento: H.comprimento, area: H.area, contagem: 1 });
});
g(C.fundacoes).forEach(function (H) {
if (!H || !H.ok) return;
var I = F._mat(B, "concreto"), J = +H.cotaFundo, K = +H.cotaTopo;
if (H.tipoFundacao === "estaca") {
var L = new B.Mesh(new B.CylinderGeometry(H.diametroEf / 2, H.diametroEf / 2, K - J, 24), I);
L.position.set(+H.x || 0, (J + K) / 2, +H.z || 0); E(L, H.id, H.ifc, I);
} else if (H.tipoFundacao === "sapata" && H.chanfrada) {
var M = (+H.giro || 0) * Math.PI / 180, N = Math.cos(M), O = Math.sin(M), P = +H.x || 0, Q = +H.z || 0, R = J + H.alturaBaseEf;
var S = function (ma, na, oa) { return [P + ma * N - na * O, oa, Q + ma * O + na * N]; };
var T = [[-1, -1], [1, -1], [1, 1], [-1, 1]], U = H.largura / 2, V = H.comprimento / 2, W = H.larguraTopoEf / 2, X = H.comprimentoTopoEf / 2;
var Y = T.map(function (ma) { return S(ma[0] * U, ma[1] * V, J); }), Z = T.map(function (ma) { return S(ma[0] * U, ma[1] * V, R); }), _ = T.map(function (ma) { return S(ma[0] * W, ma[1] * X, K); });
var $ = [Y.slice(), _.slice().reverse()];
for (var aa = 0; aa < 4; aa++) { var ba = (aa + 1) % 4; $.push([Y[aa], Z[aa], Z[ba], Y[ba]]); $.push([Z[aa], _[aa], _[ba], Z[ba]]); }
E(new B.Mesh(F._faces(B, $), I), H.id, H.ifc, I);
} else if (H.tipoFundacao === "tubulao" && H.aneisTubulao) {
var ca = H.alturaBaseEf || 0, da = new B.Mesh(new B.CylinderGeometry(H.diametroEf / 2, H.diametroEf / 2, K - J - ca, 32), I);
da.position.set(+H.x || 0, (J + ca + K) / 2, +H.z || 0); E(da, H.id, H.ifc, I);
if (ca > 0) {
var ea = function (ma, na) { return ma.map(function (oa) { return [oa.x, na, oa.z]; }); };
var fa = ea(H.aneisTubulao.base, J), ga = ea(H.aneisTubulao.base, J + H.rodapeEf), ha = ea(H.aneisTubulao.fuste, J + ca), ia = [fa.slice(), ha.slice().reverse()];
for (var ja = 0; ja < fa.length; ja++) { var ka = (ja + 1) % fa.length; ia.push([fa[ja], ga[ja], ga[ka], fa[ka]]); ia.push([ga[ja], ha[ja], ha[ka], ga[ka]]); }
E(new B.Mesh(F._faces(B, ia), I), H.id, H.ifc, I);
}
} else if (g(H.planta).length >= 3) {
var la = H.planta.map(function (ma) { return [ma.x, ma.z]; });
if (B.ShapeUtils.area(la.map(function (ma) { return new B.Vector2(ma[0], ma[1]); })) < 0) la.reverse();
E(new B.Mesh(F._prisma(B, la, function () { return J; }, function () { return K; }), I), H.id, H.ifc, I);
}
if (H.tipoFundacao === "bloco") g(H.estacas).forEach(function (ma) {
var na = H.comprimentoEstacaEf, oa = new B.Mesh(new B.CylinderGeometry(H.diametroEf / 2, H.diametroEf / 2, na, 24), I);
oa.position.set(ma.x, J - na / 2, ma.z); E(oa, H.id, H.ifc, I);
});
G(H.id, H.ifc, (H.rotuloTipo || "Fundação") + " (sintética " + H.id + ")", { volume: H.volume, area: H.areaBase, comprimento: H.comprimentoPeca || H.comprimentoEstacas || 0, contagem: 1 }, "estrutura");
});
if (a.BimCoberturaUI && a.BimCoberturaUI.desenhar) a.BimCoberturaUI.desenhar(B, C, D, E, F, G);
}
};
function A(B, C) { return Object.prototype.hasOwnProperty.call(B, C); }
a.BimP3UI = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
(function (a) {
"use strict";
function b() { return a.BimTelhadoEstrut || null; }
function c() { return a.BIM || null; }
function d(v) { return Array.isArray(v) ? v : []; }
function e(v, w) { w = w == null ? 2 : w; var x = Number(v); return isFinite(x) ? x.toFixed(w).replace(".", ",") : "—"; }
function f(v) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(v); } catch (w) {} }
var g = { sub: null, ultimo: null, app: null, info: null, sel: [], tidAvisado: "" };
function h() { var v = c(), w = v && v.editarEstado ? v.editarEstado() : null; return w ? w.estado : null; }
function i(v) { var w = h(); return w ? d(w.telhados).filter(function (x) { return x && String(x.id) === String(v); })[0] || null : null; }
function j(v) { var w = i(v); return w && w.pacote && w.pacote.ok ? w : null; }
function k(v) { var w = /^edit:(.+)$/.exec(String(v || "")); return w ? w[1] : null; }
function l(v, w) { return v && v.pacote ? d(v.pacote.pecas).filter(function (x) { return x.id === w; })[0] || null : null; }
function m() {
var v = c(); if (!v || !v.realceTelhadoPeca) return;
var w = g.sub ? j(g.sub.tid) : null, x = w ? l(w, g.sub.pid) : null;
if (g.sub && !x) g.sub = null;
try { v.realceTelhadoPeca(x && b() ? b().malhaPeca(x) : null); } catch (B) {}
try { if (a.BimTelhadoPecaArr && a.BimTelhadoPecaArr.aoMudarPeca) a.BimTelhadoPecaArr.aoMudarPeca(); } catch (B) {}
var y = g.sub ? g.sub.tid : "";
if (y !== g.tidAvisado) {
var z = g.tidAvisado; g.tidAvisado = y;
try { var A = a.BimContornoUI && a.BimContornoUI._ativo; if (A && A.pecaDoTelhado) A.pecaDoTelhado(y || z, !!y); } catch (B) {}
}
}
function n(v) { try { var w = c(); if (w && w.dica) w.dica(v); } catch (x) {} }
function o(v) {
var w = b(), x = w && w.planoArrasto ? w.planoArrasto(v, false).tipo : "horizontal";
var y = x === "agua" ? "arraste move ao longo da água" : "arraste move no plano horizontal (Shift: vertical)";
var z = "Peça: " + s(v) + " — " + y + "; alças verdes esticam as pontas; Alt solta o snap; Delete apaga só ela; Esc volta ao telhado.";
f(z); n(z);
}
function p() {
if (!g.app || !g.info || !a.BimShell) return;
try { a.BimShell.pintarProps(g.app._bimPropsPeca(g.info)); } catch (v) {}
}
function q(v, w, x) {
var y = j(v), z = b(); if (!y || !z || !w) return null;
var A = z.pecaMaisPerto(y, w); if (!A || (!x && A.d > 0.6)) return null;
g.sub = { tid: String(v), pid: A.id };
return A.peca;
}
function r(v, w) {
var x = d(w).filter(function (z) { return z && z.object && z.object.userData && z.point && String(z.object.userData.expressID) === String(v); });
var y = x.filter(function (z) { return /^estr-/.test(String(z.object.userData.telhadoGrupo || "")); })[0] || x[0];
return y ? [y.point.x, y.point.y, y.point.z] : null;
}
function s(v) { return b().rotuloPeca(v) + " " + (v.perfil || (e(v.w * 100, 0) + "×" + e(v.h * 100, 0) + " cm")) + ", " + e(v.L) + " m"; }
var t = {
estado: function () { return { sub: g.sub ? { tid: g.sub.tid, pid: g.sub.pid } : null, ultimo: g.ultimo, sel: g.sel.slice() }; },
pecaAtual: function () {
if (!g.sub) return null;
var v = j(g.sub.tid), w = v ? l(v, g.sub.pid) : null;
return w ? { tid: g.sub.tid, pid: g.sub.pid, t: v, o: w } : null;
},
cliqueNaPeca: function (v, w) {
var x = this.pecaAtual(), y = b(); if (!x || !y || String(v) !== "edit:" + x.tid) return false;
var z = r(x.tid, w); if (!z) return false;
var A = y.pecaMaisPerto(x.t, z);
return !!(A && A.id === x.pid && A.d <= 0.15);
},
atualizarRealce: function () { m(); },
repintar: function () { p(); },
mostrarPeca: function (v) { var w = c(); if (w && w.realceTelhadoPeca && b()) w.realceTelhadoPeca(v ? b().malhaPeca(v) : null); },
clique: function (v, w, x) {
var y = k(v), z = y ? j(y) : null;
if (!z) { g.sub = null; g.ultimo = null; m(); return false; }
var A = r(y, w);
var B = d(x).length ? d(x) : g.sel, C = B.length === 1 && B[0] === v;
g.ultimo = A ? { tid: String(y), p: A } : null;
if (C && A) {
var D = q(y, A);
if (D) { m(); setTimeout(function () { o(D); }, 0); return true; }
}
g.sub = null; m();
setTimeout(function () { var E = "Telhado inteiro selecionado — arraste para mover o telhado. Clique de novo numa peça da estrutura (ou Tab) para mover, esticar ou apagar só ela."; f(E); n(E); }, 0);
return false;
},
aoSelecionar: function (v) {
g.sel = d(v).slice();
if (!g.sub) return;
if (!(d(v).length === 1 && v[0] === "edit:" + g.sub.tid)) { g.sub = null; m(); }
},
tecla: function (v) {
var w = v.key; if (w !== "Tab" && w !== "Escape" && w !== "Delete" && w !== "Del") return false;
if (a.BimTelhadoPecaArr && a.BimTelhadoPecaArr.ocupado && a.BimTelhadoPecaArr.ocupado()) return false;
if (v.ctrlKey || v.metaKey || v.altKey) return false;
var x = v.target || {}; if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(x.tagName || "") || x.isContentEditable) return false;
if (a.document && a.document.getElementById("modal-bg")) return false;
var y = g.sel;
if (w === "Tab") {
if (!(y.length === 1 && g.ultimo && y[0] === "edit:" + g.ultimo.tid && j(g.ultimo.tid))) return false;
if (g.sub) { g.sub = null; var z = "Telhado inteiro selecionado (Tab entra na peça)."; f(z); n(z); }
else { var A = q(g.ultimo.tid, g.ultimo.p, true); if (!A) return false; o(A); }
v.preventDefault(); v.stopImmediatePropagation(); m(); p(); return true;
}
if (!g.sub || !(y.length === 1 && y[0] === "edit:" + g.sub.tid)) return false;
v.preventDefault(); v.stopImmediatePropagation();
if (w === "Escape") { g.sub = null; m(); p(); f("Telhado inteiro selecionado."); n("Telhado inteiro selecionado — arraste para mover o telhado. Tab ou 2º clique pegam uma peça."); return true; }
this.apagar();
return true;
},
editar: function (v, w, x) {
var y = c(), z = b(); if (!y || !y.b2Op || !z) return false;
var A = j(v), B = A ? l(A, w) : null;
var C = y.b2Op(z.opPeca(v, w, x, B ? { t: A, o: B } : null));
if (!C) f("O editor recusou a edição da peça.");
return C;
},
apagar: function () {
if (!g.sub) return false;
var v = j(g.sub.tid), w = l(v, g.sub.pid), x = g.sub;
if (!w) return false;
if (!this.editar(x.tid, x.pid, { removida: true })) return false;
g.sub = null; m();
var y = j(x.tid), z = y ? d(y.pacote.problemas).filter(function (B) { return B.peca === x.pid; })[0] : null;
var A = b().rotuloPeca(w) + " apagada (só ela; Ctrl+Z desfaz)." + (z ? " Atenção: " + z.texto : "") + " Para trazer de volta: Propriedades do telhado › Peças editadas.";
f(A); n(A);
p();
return true;
},
props: function (v, w) {
if (v && /^edit:/.test(String(v.uid || ""))) { g.app = w; g.info = v; }
if (!g.sub || !v || v.uid !== "edit:" + g.sub.tid) return null;
var x = this, y = g.sub, z = j(y.tid), A = l(z, y.pid), B = b();
if (!A || !B) { g.sub = null; m(); return null; }
var C = function (P, Q, R) { return { id: P, rotulo: Q, leitura: true, valor: R == null || R === "" ? "—" : R }; };
var D = (z.sobrepor || {})[A.id] || {}, E = B.opcoesSecao(A), F = A.mat === "aco";
var G = F ? A.perfil : (A.secao || null), H = A.auto ? (A.auto.perfil || (e(A.auto.w * 100, 0) + "×" + e(A.auto.h * 100, 0) + " cm")) : (A.perfil || (e(A.w * 100, 0) + "×" + e(A.h * 100, 0) + " cm"));
var I = [{ id: "", rotulo: "Automático (" + H + ")" }].concat(E);
var J = A.deslocEf ? { x: A.deslocEf[0], y: A.deslocEf[1], z: A.deslocEf[2] } : (D.desloc || {}), K = D.ext || {};
var L = null; try { var M = a.PerfisAco, N = F && M ? M.obter(A.perfil) : null; L = N && isFinite(N.massa) ? N.massa * A.L : null; } catch (P) {}
var O = [
{ nome: "Peça do telhado", params: [
C("tpe:rot", "Peça", B.rotuloPeca(A)), C("tpe:id", "Identificador", A.id), C("tpe:tel", "Telhado", String(y.tid) + " — " + (z.pacote.rotulo || "")),
C("tpe:mat", "Material", F ? "Aço" : "Madeira"),
C("tpe:ed", "Edição", A.editada && A.editada.length ? "editada (" + A.editada.join(", ") + ") — sobrevive às mudanças do telhado" : "automática (segue o telhado)") ] },
{ nome: "Editar a peça", params: [
{ id: "tpe:secao", rotulo: F ? "Perfil" : "Seção", tipo: "lista", valor: D.perfil || D.secao || "", opcoes: I },
{ id: "tpe:dx", rotulo: "Deslocar em X", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round((J.x || 0) * 1000) / 10 },
{ id: "tpe:dy", rotulo: "Deslocar em Y (altura)", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round((J.y || 0) * 1000) / 10 },
{ id: "tpe:dz", rotulo: "Deslocar em Z", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round((J.z || 0) * 1000) / 10 },
{ id: "tpe:ea", rotulo: "Esticar no início", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round((K.a || 0) * 1000) / 10 },
{ id: "tpe:eb", rotulo: "Esticar no fim", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round((K.b || 0) * 1000) / 10 },
{ id: "tpe:apagar", rotulo: "Apagar só esta peça", tipo: "botao", rotuloBotao: "Apagar peça (Delete)", fn: function () { x.apagar(); } } ]
.concat(A.editada && A.editada.length ? [{ id: "tpe:auto", rotulo: "Voltar ao automático", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { x.editar(y.tid, y.pid, null); m(); p(); } }] : [])
.concat([{ id: "tpe:conj", rotulo: "Telhado inteiro", tipo: "botao", rotuloBotao: "Voltar ao conjunto (Tab)", fn: function () { g.sub = null; m(); p(); } }]) },
{ nome: "Quantidades", params: [ C("tpe:L", "Comprimento", e(A.L) + " m"), F ? C("tpe:kg", "Massa", L == null ? "—" : e(L, 1) + " kg") : C("tpe:m3", "Volume", e(A.L * A.w * A.h, 4) + " m³") ] }
];
return {
daPeca: true, uid: v.uid, semEditarTipo: true, titulo: B.rotuloPeca(A) + " — telhado " + y.tid, icone: "telhado", secoes: O,
onMudar: function (P, Q) {
var R = String(P), S = null, T = parseFloat(String(Q).replace(",", "."));
if (R === "tpe:secao") { S = {}; S[F ? "perfil" : "secao"] = Q ? String(Q) : null; }
else if (/^tpe:d[xyz]$/.test(R) && isFinite(T)) { var U = { x: J.x || 0, y: J.y || 0, z: J.z || 0 }; U[R.slice(5)] = T / 100; S = { desloc: U.x || U.y || U.z ? U : null }; }
else if (/^tpe:e[ab]$/.test(R) && isFinite(T)) { var V = { a: K.a || 0, b: K.b || 0 }; V[R.slice(5)] = T / 100; S = { ext: V.a || V.b ? V : null }; }
if (S) { x.editar(y.tid, y.pid, S); m(); }
return w._bimPropsPeca(v);
}
};
},
secoesTelhado: function (v) {
var w = k(v && v.uid), x = w ? j(w) : null, y = this; if (!x || (g.sub && g.sub.tid === w)) return [];
var z = x.pacote, A = [], B = b();
d(z.problemas).forEach(function (D, E) {
A.push({ id: "tpe:pb" + E, rotulo: "Problema", leitura: true, valor: D.texto });
if (D.corrigir) A.push({ id: "tpe:pc" + E, rotulo: "Corrigir", tipo: "botao", rotuloBotao: D.corrigir.texto, fn: function () { y.editar(w, D.peca, null); p(); } });
});
d(z.removidas).forEach(function (D, E) { A.push({ id: "tpe:rm" + E, rotulo: D.rotulo + " " + D.id + " (removida)", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { y.editar(w, D.id, null); p(); } }); });
d(z.pecas).filter(function (D) { return D.editada && D.editada.length; }).forEach(function (D, E) {
A.push({ id: "tpe:ed" + E, rotulo: B.rotuloPeca(D) + " " + D.id + " (" + D.editada.join(", ") + ")", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { y.editar(w, D.id, null); p(); } });
});
if (d(z.sobreporOrfas).length) A.push({ id: "tpe:orf", rotulo: d(z.sobreporOrfas).length + " edição(ões) sem a peça", tipo: "botao", rotuloBotao: "Limpar", fn: function () { var D = {}; z.sobreporOrfas.forEach(function (F) { D[F] = null; }); var E = c(); if (E && E.b2Op) E.b2Op({ op: "telhado", id: w, sobrepor: D }); p(); } });
if (!A.length) A.push({ id: "tpe:dica", rotulo: "Editar uma peça", leitura: true, valor: "clique de novo no telhado (ou Tab) para pegar a terça, viga, caibro, ripa ou tesoura sob o cursor" });
var C = [{ nome: "Peças da estrutura", params: A }];
if (x.conjunto) C.unshift(u(x, w));
if (a.MadCoberturaUI && a.MadCoberturaUI.secao && !x.conjunto) C.push(a.MadCoberturaUI.secao(x, w));
return C;
}
};
function u(v, w) {
var x = v.conjunto || {}, y = x.calc || null, z = v.pacote || {}, A = z.conjunto || {}, B = a.BimTelhadoParam, C = a.BimTelhadoParamUI, D = a.ProblemaCard, E = c(), F = [];
var G = function (K, L, M) { return { id: K, rotulo: L, leitura: true, valor: M == null || M === "" ? "—" : M }; };
var H = null; try { H = E && E.editarEstado ? E.editarEstado().estado : null; } catch (K) { H = null; }
F.push(G("tpc:st", "Terças", y && y.ok && !(A.tercasSemApoio > 0) ? x.perfilTerca + " — verificadas pelo motor NBR 14762 (vão " + e(y.vaoM) + " m, espaçamento " + e(y.espacamentoM) + " m" + (y.comVento ? ", com vento V0 = " + e(x.v0, 0) + " m/s" : ", só gravidade: vento NÃO verificado") + ")" : x.perfilTerca + " — NÃO verificadas"));
F.push({ id: "tpc:v0", rotulo: "V0 (m/s) — NBR 6123", tipo: "numero", passo: "1", valor: x.v0 || "" });
F.push({ id: "tpc:refazer", rotulo: "Verificação", tipo: "botao", rotuloBotao: "Refazer a verificação das terças", fn: function () { if (C) C.refazer(w, ""); } });
d(A.pendencias).concat(B && B.pendenciasMembros && H ? B.pendenciasMembros(H, v) : []).forEach(function (K, L) {
F.push(G("tpc:pb" + L, K.gravidade === "alta" ? "Problema" : "Aviso", K.titulo + ": " + K.texto));
if (D) F.push({ id: "tpc:mo" + L, rotulo: "Mostrar", tipo: "botao", rotuloBotao: "Mostrar no 3D", fn: function () { D.mostrarNo3D([w]); } });
if (d(K.solucoes).some(function (M) { return M.id === "ajustar-forro"; })) F.push({ id: "tpc:af" + L, rotulo: "Corrigir", tipo: "botao", rotuloBotao: "Corrigir: ajustar o conjunto ao forro atual", fn: function () { var M = B && B.opsAjustarForro && H ? B.opsAjustarForro(H, v) : null; if (M && E && E.editarLote) E.editarLote({ op: "lote", id: "tp-ajustar-forro-" + w + "-" + new Date().getTime(), origem: "telhado-param", ops: M }); } });
if (d(K.solucoes).some(function (M) { return M.id === "refazer-verificacao"; })) F.push({ id: "tpc:co" + L, rotulo: "Corrigir", tipo: "botao", rotuloBotao: "Corrigir: refazer a verificação das terças", fn: function () { if (C) C.refazer(w, ""); } });
});
var I = null; try { I = E && E.editarEstado ? E.editarEstado().estado : null; } catch (K) { I = null; }
var J = B && B.foraDoTotalDe && I ? B.foraDoTotalDe(v, I) : [];
J.forEach(function (K, L) { F.push(G("tpc:ft" + L, "Fora do total", K.peca + " — " + e(K.qtd, 2) + " " + K.un + ": " + K.motivo + ". O total do orçamento NÃO inclui esta peça.")); });
return { nome: "Telhado paramétrico — verificação", params: F };
}
if (typeof a.addEventListener === "function") a.addEventListener("keydown", function (v) { try { t.tecla(v); } catch (w) {} }, true);
a.BimTelhadoPecaUI = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
(function (a) {
"use strict";
function b() { return a.BimTelhadoPecaUI || null; }
function c() { return a.BimTelhadoEstrut || null; }
function d() { return a.BIM || null; }
function e(y) { return Array.isArray(y) ? y : []; }
function f(y, z) { z = z == null ? 2 : z; var A = Number(y); return isFinite(A) ? A.toFixed(z).replace(".", ",") : "—"; }
function g(y, z) { var A = Number(y); return (A > 0.00049 ? "+" : "") + f(A, z); }
function h(y) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(y); } catch (z) {} }
function i(y) { try { var z = d(); if (z && z.dica) z.dica(y); } catch (A) {} }
function j() { try { var y = a.BimBarraOpcoes; return y && y.cfg ? y.cfg("mover") : null; } catch (z) { return null; } }
var k = null;
var l = { camada: null, lista: [], raf: 0, arr: null, chave: "" };
var m = { dig: "", tk: null };
var n = null;
function o(y) {
var z = d(), A = z && z.telaDe ? z.telaDe(y[0], y[1], y[2]) : null, B = A ? z.telaDe(y[0] + 1, y[1], y[2]) : null, C = A && B ? Math.sqrt(Math.pow(B.x - A.x, 2) + Math.pow(B.y - A.y, 2)) : 0;
if (C < 1 && A) { B = z.telaDe(y[0], y[1] + 1, y[2]); C = B ? Math.sqrt(Math.pow(B.x - A.x, 2) + Math.pow(B.y - A.y, 2)) : 0; }
return 1 / Math.max(C, 1);
}
function p(y, z) {
var A = j() || {}, B = m.dig ? parseFloat(String(m.dig).replace(",", ".")) : NaN;
return { tol: 12 * o(z), passo: A.grade !== false && A.passo > 0 ? A.passo : 0, snap: A.snap !== false, livre: !!(y && y.altKey), dig: isFinite(B) && B > 0 ? B : null };
}
function q(y, z) { Object.keys(z).forEach(function (A) { y[A] = z[A]; }); return y; }
function r() {
if (!n) {
n = a.document.createElement("div"); n.className = "tpa-rot"; n.setAttribute("data-tpa", "cota");
n.style.cssText = "position:fixed;z-index:60;pointer-events:none;background:#14532d;color:#fff;font:600 12px/1.3 sans-serif;padding:3px 7px;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.35);white-space:nowrap";
a.document.body.appendChild(n);
}
return n;
}
function s(y, z, A) { var B = r(); B.textContent = A; B.style.left = (y + 16) + "px"; B.style.top = (z + 14) + "px"; B.style.display = "block"; B.setAttribute("data-texto", A); }
function t() { if (n) n.style.display = "none"; }
var u = { agua: "plano da água", horizontal: "plano horizontal", vertical: "plano vertical" };
function v(y, z, A) {
var B = c().rotuloPeca(y) + " · " + u[z.tipo] + ": ";
if (m.dig) B += "⌨ " + m.dig + " m";
else if (z.tipo === "agua") B += "ao longo " + g(A.c1) + " m · na água " + g(A.c2) + " m";
else if (z.tipo === "vertical") B += "↔ " + g(A.c1) + " m · altura " + g(A.c2) + " m";
else B += "X " + g(A.c1) + " m · Z " + g(A.c2) + " m";
B += " (" + f(A.dist) + " m)";
if (A.guia) B += " · " + A.guia; else if (A.grade) B += " · grade";
return B;
}
function w(y) {
if (!a.document) return;
if (!m.tk) m.tk = function (z) {
if (!k && !l.arr) return;
var A = z.key;
if (A === "Escape") { z.preventDefault(); z.stopPropagation(); x.cancelar(); return; }
if (A === "Enter") { z.preventDefault(); z.stopPropagation(); if (k) { x._calcular(); x.soltar(null); } else x._soltarAlca(); return; }
if (/^[0-9]$/.test(A) || A === "," || A === ".") m.dig += A;
else if (A === "Backspace") m.dig = m.dig.slice(0, -1);
else return;
z.preventDefault(); z.stopPropagation();
if (k) x._calcular(); else x._calcularAlca();
};
if (y) a.document.addEventListener("keydown", m.tk, true); else a.document.removeEventListener("keydown", m.tk, true);
}
var x = {
ocupado: function () { return !!(k || l.arr); },
estado: function () {
return { arrasto: k ? { tid: k.tid, pid: k.pid, plano: k.plano.tipo, d: k.res ? k.res.d : null, guia: k.res ? k.res.guia : null } : null,
alcas: l.lista.map(function (y) { return { ext: y.ext, p: y.p, x: y.dom ? y.dom.style.left : null, y: y.dom ? y.dom.style.top : null }; }), alcaArrasto: l.arr ? { ext: l.arr.ext, delta: l.arr.delta } : null,
rotulo: n && n.style.display !== "none" ? n.getAttribute("data-texto") : null };
},
pode: function (y, z) { var A = b(), B = A && A.pecaAtual ? A.pecaAtual() : null; return !!(B && String(y) === "edit:" + B.tid && c() && A.cliqueNaPeca && A.cliqueNaPeca(y, z)); },
iniciar: function (y, z, A, B, C) {
if (k || l.arr || !this.pode(z, C)) return false;
var D = b(), E = c(), F = D.pecaAtual(); if (!F) return false;
var G = F.o, H = E.planoArrasto(G, !!(A && A.shiftKey)), I = [(G.a[0] + G.b[0]) / 2, (G.a[1] + G.b[1]) / 2, (G.a[2] + G.b[2]) / 2];
var J = B && isFinite(B.x) ? [B.x, B.y, B.z] : I;
m.dig = "";
k = { vista: y, tid: F.tid, pid: F.pid, t: F.t, o: G, outras: e(F.t.pacote.pecas), plano: H, P0: J, vert: H.tipo === "vertical", res: null, ev: null, raf: null };
w(true);
h("Movendo " + E.rotuloPeca(G) + " no " + u[H.tipo] + " — digite a medida e Enter; Alt solta o snap; Shift troca o plano; Esc cancela.");
return true;
},
mover: function (y) {
if (!k) return false;
k.ev = { clientX: y.clientX, clientY: y.clientY, shiftKey: !!y.shiftKey, altKey: !!y.altKey };
if (k.raf) return true;
var z = this, A = a.requestAnimationFrame || function (B) { return setTimeout(B, 16); };
k.raf = A(function () { if (k) k.raf = null; z._calcular(); });
return true;
},
_calcular: function () {
var y = k, z = d(), A = c(), B = b(); if (!y || !y.ev || !z || !z.raioEm) return;
var C = !!y.ev.shiftKey;
if (C !== y.vert) { y.vert = C; y.plano = A.planoArrasto(y.o, C); }
var D = A.raioNoPlano(z.raioEm(y.ev.clientX, y.ev.clientY), y.P0, y.plano.n); if (!D) return;
var E = A.arrastoPeca(y.o, y.outras, [D[0] - y.P0[0], D[1] - y.P0[1], D[2] - y.P0[2]], y.plano, p(y.ev, y.P0));
y.res = E;
try { B.mostrarPeca(A.pecaMovida(y.o, E.d)); } catch (F) {}
s(y.ev.clientX, y.ev.clientY, v(y.o, y.plano, E));
},
cancelar: function () {
var y = !!(k || l.arr);
if (k) { if (k.raf && a.cancelAnimationFrame) { try { a.cancelAnimationFrame(k.raf); } catch (B) {} } k = null; }
if (l.arr) { var z = l.arr.bt; l.arr = null; if (z) { try { z.classList.remove("arrastando"); } catch (B) {} } }
m.dig = ""; w(false); t();
var A = b(); if (A && A.atualizarRealce) A.atualizarRealce();
if (y) h("Arraste cancelado: nada mudou.");
return y;
},
soltar: function (y) {
var z = k; if (!z) return false;
if (y && y.clientX != null) { z.ev = { clientX: y.clientX, clientY: y.clientY, shiftKey: !!y.shiftKey, altKey: !!y.altKey }; this._calcular(); }
k = null; m.dig = ""; w(false); t();
var A = b(), B = c(), C = z.res;
if (!C || !(C.dist > 1e-4)) { A.atualizarRealce(); h("Nada foi movido."); return true; }
var D = B.camposDesloc(z.t, z.pid, C.d, z.plano);
if (!D) { A.atualizarRealce(); h("O deslocamento passa de 20 m: não gravei."); return true; }
var E = A.editar(z.tid, z.pid, D);
A.atualizarRealce(); A.repintar();
if (E) { var F = B.rotuloPeca(z.o) + " movida " + f(C.dist) + " m no " + u[z.plano.tipo] + (C.guia ? " (" + C.guia + ")" : "") + " — só ela; um Ctrl+Z desfaz."; h(F); i(F); }
return true;
},
aoMudarPeca: function () {
var y = b(), z = y && y.pecaAtual ? y.pecaAtual() : null;
if (!z) { this._limparAlcas(); return; }
var A = z.tid + "|" + z.pid + "|" + z.o.a.join(",") + "|" + z.o.b.join(",");
if (l.chave === A && l.lista.length) return;
this._montarAlcas(z, A);
},
_limparAlcas: function () {
l.lista = []; l.chave = ""; if (l.camada) l.camada.innerHTML = "";
if (l.raf && a.cancelAnimationFrame) { try { a.cancelAnimationFrame(l.raf); } catch (y) {} } l.raf = 0;
},
_css: function () {
var y = a.document; if (!y || y.getElementById("tpa-css")) return;
var z = y.createElement("style"); z.id = "tpa-css";
z.textContent = ".tpa-camada{position:absolute;inset:0;pointer-events:none;z-index:41}" +
".tpa-alca{position:absolute;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;border:2px solid var(--surface,#fff);background:var(--verde,#15803d);box-shadow:0 0 0 1px var(--texto,#1d2733);pointer-events:auto;cursor:grab;padding:0}" +
".tpa-alca:focus-visible{outline:2px solid var(--amarelo,#d99a1e);outline-offset:2px}.tpa-alca.arrastando{cursor:grabbing;background:var(--amarelo,#d99a1e)}";
y.head.appendChild(z);
},
_montarAlcas: function (y, z) {
var A = d(), B = a.document; if (!A || !A.host || !A.telaDe || !B) return false;
var C = A.host(); if (!C) return false;
this._limparAlcas(); this._css();
if (!l.camada || l.camada.parentNode !== C) { l.camada = B.createElement("div"); l.camada.className = "tpa-camada"; l.camada.setAttribute("data-tpa", "alcas"); C.appendChild(l.camada); this._ligar(l.camada); }
l.chave = z;
var D = y.o, E = this;
[{ ext: "a", p: D.a, rot: "Início" }, { ext: "b", p: D.b, rot: "Fim" }].forEach(function (G, H) {
var I = B.createElement("button"); I.type = "button"; I.className = "tpa-alca"; I.setAttribute("data-tpa-alca", G.ext);
I.title = G.rot + " da " + c().rotuloPeca(D).toLowerCase() + " — arraste para esticar ou encurtar; setas: 1 cm (Shift: 5 cm). Ctrl+Z volta.";
I.setAttribute("aria-label", G.rot + " da peça — alça para esticar");
l.camada.appendChild(I); G.dom = I; l.lista.push(G); void H;
});
var F = function () { if (!l.lista.length) { l.raf = 0; return; } E._posicionar(); l.raf = a.requestAnimationFrame ? a.requestAnimationFrame(F) : 0; };
F();
return true;
},
_posicionar: function () {
var y = d(), z = y && y.host ? y.host() : null; if (!z || !z.isConnected) return;
var A = z.getBoundingClientRect(), B = z.getClientRects().length > 0;
l.lista.forEach(function (C) {
if (!C.dom) return;
var D = l.arr && l.arr.a === C && l.arr.P ? l.arr.P : C.p, E = y.telaDe(D[0], D[1], D[2]);
if (!E || E.atras || !B) { C.dom.style.display = "none"; return; }
C.dom.style.display = ""; C.dom.style.left = (E.x - A.left) + "px"; C.dom.style.top = (E.y - A.top) + "px";
});
},
_ligar: function (y) {
var z = this;
y.addEventListener("pointerdown", function (A) {
var B = A.target.closest ? A.target.closest("[data-tpa-alca]") : null; if (!B) return;
var C = B.getAttribute("data-tpa-alca"), D = b(), E = D && D.pecaAtual ? D.pecaAtual() : null, F = l.lista.filter(function (G) { return G.ext === C; })[0];
if (!E || !F || k) return;
A.preventDefault(); A.stopPropagation();
try { B.setPointerCapture(A.pointerId); } catch (G) {}
m.dig = ""; B.classList.add("arrastando");
l.arr = { ext: C, a: F, bt: B, id: A.pointerId, tid: E.tid, pid: E.pid, t: E.t, o: E.o, outras: e(E.t.pacote.pecas), delta: 0, P: F.p.slice(), res: null, ev: { clientX: A.clientX, clientY: A.clientY, altKey: !!A.altKey }, sinal: 1 };
w(true);
h("Esticando o " + (C === "a" ? "início" : "fim") + " da " + c().rotuloPeca(E.o).toLowerCase() + " — digite a medida e Enter; Alt solta o snap; Esc cancela.");
});
y.addEventListener("pointermove", function (A) {
var B = l.arr; if (!B || A.pointerId !== B.id) return;
B.ev = { clientX: A.clientX, clientY: A.clientY, altKey: !!A.altKey };
z._calcularAlca();
});
y.addEventListener("pointerup", function (A) { var B = l.arr; if (!B || A.pointerId !== B.id) return; B.ev = { clientX: A.clientX, clientY: A.clientY, altKey: !!A.altKey }; z._calcularAlca(); z._soltarAlca(); });
y.addEventListener("pointercancel", function (A) { var B = l.arr; if (!B || A.pointerId !== B.id) return; z.cancelar(); });
y.addEventListener("keydown", function (A) {
var B = A.target.closest ? A.target.closest("[data-tpa-alca]") : null; if (!B || l.arr) return;
var C = B.getAttribute("data-tpa-alca"), D = A.shiftKey ? 0.05 : 0.01, E = (A.key === "ArrowRight" || A.key === "ArrowUp") ? D : ((A.key === "ArrowLeft" || A.key === "ArrowDown") ? -D : 0);
if (!E) return;
A.preventDefault(); A.stopPropagation();
z.esticar(C, E);
});
},
_calcularAlca: function () {
var y = l.arr, z = d(), A = c(); if (!y || !z || !z.raioEm) return;
var B = A.esticarAlcaPeca(y.o, y.outras, y.ext, z.raioEm(y.ev.clientX, y.ev.clientY), q(p(y.ev, y.a.p), { sinal: y.sinal }));
if (!B) return;
y.res = B; y.delta = B.delta; if (B.delta) y.sinal = B.delta < 0 ? -1 : 1;
var C = A.planoArrasto(y.o, false).ax, D = y.ext === "b" ? C : [-C[0], -C[1], -C[2]];
y.P = [y.a.p[0] + D[0] * B.delta, y.a.p[1] + D[1] * B.delta, y.a.p[2] + D[2] * B.delta];
try { b().mostrarPeca(A.pecaMovida(y.o, [0, 0, 0], y.ext === "a" ? B.delta : 0, y.ext === "b" ? B.delta : 0)); } catch (E) {}
s(y.ev.clientX, y.ev.clientY, A.rotuloPeca(y.o) + " · " + (y.ext === "a" ? "início" : "fim") + " " + (m.dig ? "⌨ " + m.dig + " m" : g(B.delta) + " m") + " → comprimento " + f(B.L) + " m" + (B.guia ? " · " + B.guia : ""));
this._posicionar();
},
_soltarAlca: function () {
var y = l.arr; if (!y) return false;
l.arr = null; try { y.bt.classList.remove("arrastando"); } catch (C) {}
m.dig = ""; w(false); t();
var z = b(), A = c();
if (!y.res || Math.abs(y.res.delta) < 0.003) { z.atualizarRealce(); this._posicionar(); return false; }
var B = this.esticar(y.ext, y.res.delta, true);
return B;
},
esticar: function (y, z, A) {
var B = b(), C = c(), D = B && B.pecaAtual ? B.pecaAtual() : null; void A;
if (!D || !C) return false;
var E = C.camposEsticar(D.t, D.pid, y, z);
if (!E) { h("O alongamento passa de 20 m: não gravei."); return false; }
var F = B.editar(D.tid, D.pid, E);
B.atualizarRealce(); B.repintar();
if (F) { var G = C.rotuloPeca(D.o) + ": " + (y === "a" ? "início" : "fim") + " " + (z >= 0 ? "esticado " : "encurtado ") + f(Math.abs(z)) + " m — um Ctrl+Z desfaz."; h(G); i(G); }
return F;
}
};
a.BimTelhadoPecaArr = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
(function (a) {
"use strict";
function b(F) { return typeof F === "number" && isFinite(F); }
function c(F, G) { G = G == null ? 2 : G; var H = Number(F); return isFinite(H) ? H.toFixed(G).replace(".", ",") : "—"; }
function d(F) { return Math.round(F * 10000) / 10000; }
function e(F) { return Array.isArray(F) ? F : []; }
function f(F) {
if (!F || F.tipo === "planta") return null;
var G = F.corte || F, H = +G.ax, I = +G.az, J = (+G.bx) - H, K = (+G.bz) - I, L = Math.sqrt(J * J + K * K);
if (!(L > 0.05)) return null;
var M = K / L, N = -J / L; if (G.inv) { M = -M; N = -N; }
return { ax: H, az: I, nx: M, nz: N, ux: -N, uz: M, prof: +G.prof > 0 ? +G.prof : null };
}
function g(F, G, H) {
var I = f(F); if (!I || !G) return null; H = +H || 0;
return { x: d(I.ax + G.x * I.ux + I.nx * H), y: d(-G.y), z: d(I.az + G.x * I.uz + I.nz * H) };
}
function h(F, G) {
var H = f(F); if (!H || !G) return null;
return { x: d((G.x - H.ax) * H.ux + (G.z - H.az) * H.uz), y: d(-G.y) };
}
function i(F, G) { var H = f(F); return H && G ? d((G.x - H.ax) * H.nx + (G.z - H.az) * H.nz) : null; }
function j(F, G, H, I, J) {
var K = f(F); if (!K || !G || !H) return null;
function L(M) { return { x: d(G.x + K.nx * M), y: G.y, z: d(G.z + K.nz * M) }; }
return [{ x: G.x, y: G.y, z: G.z }, { x: H.x, y: H.y, z: H.z }, L(+I || 0), L(+J || 0)];
}
function k(F, G, H) {
var I = g(F, G, 0), J = g(F, H, 0); if (!I || !J) return null;
var K = Math.sqrt(Math.pow(J.x - I.x, 2) + Math.pow(J.z - I.z, 2)), L = J.y - I.y;
return { a: I, b: J, vao: d(K), dy: d(L), inclinacao: K > 1e-6 ? d(Math.abs(L) / K * 100) : null, cotaBeiral: d(Math.min(I.y, J.y)), cotaCumeeira: d(Math.max(I.y, J.y)) };
}
var l = null;
var m = "http://www.w3.org/2000/svg";
function n() { return a.BimP3UI || null; }
function o() { var F = n(); return F && F._m3d ? F._m3d : null; }
function p() { return a.Bim2D || null; }
function q(F) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(F); } catch (G) {} }
function r(F) { try { var G = a.BIM; if (G && G.dica) G.dica(F); } catch (H) {} }
function s(F) { var G = p(); return G && G._cache ? G._cache[F] : null; }
function t() { var F = n(); try { return !!F && F.cfg("telhado").modo === "corte"; } catch (G) { return false; } }
function u() { try { var F = a.BimBarraOpcoes; return F && F.cfg ? F.cfg("telhado") : null; } catch (G) { return null; } }
function v(F, G) {
var H = u() || {}, I = H.snap !== false && H.grade !== false && H.passo > 0 ? H.passo : 0;
if (!I || (G && G.altKey)) return { x: F[0], y: F[1] };
return { x: d(Math.round(F[0] / I) * I), y: d(Math.round(F[1] / I) * I) };
}
function w() { try { var F = a.BIM, G = F && F.pavimentos2d ? F.pavimentos2d() : null, H = G && G.caixa; return H && H.min && H.max && b(H.min[0]) && b(H.max[0]) && b(H.min[2]) && b(H.max[2]) ? H : null; } catch (I) { return null; } }
function x() {
var F = [];
try {
var G = a.BIM, H = G && G.editarEstado ? G.editarEstado() : null, I = H && H.estado;
e(I && I.caixas).forEach(function (J) {
if (!J || J.tipo !== "parede" || !b(J.cx) || !b(J.cz) || !b(J.comprimento) || !(J.comprimento > 0) || !b(J.rotY)) return;
var K = Math.cos(J.rotY), L = -Math.sin(J.rotY), M = J.comprimento / 2, N = (b(J.espessura) && J.espessura > 0 ? J.espessura : 0) / 2;
F.push([[J.cx - K * M - L * N, J.cz - L * M + K * N], [J.cx + K * M - L * N, J.cz + L * M + K * N],
[J.cx + K * M + L * N, J.cz + L * M - K * N], [J.cx - K * M + L * N, J.cz - L * M - K * N]]);
});
} catch (J) { return []; }
return F;
}
function y() {
var F = o(), G = F && F.estado ? F.estado() : null;
if (l && G && e(G.pts).length !== l.w.length) { l = null; }
}
function z(F) {
var G = s(F); if (!G || !G.svg) return null;
var H = G.svg.querySelector("g.tcp-prev");
if (!H) { H = a.document.createElementNS(m, "g"); H.setAttribute("class", "tcp-prev"); H.setAttribute("pointer-events", "none"); }
if (H.parentNode !== G.svg || G.svg.lastChild !== H) G.svg.appendChild(H);
while (H.firstChild) H.removeChild(H.firstChild);
return H;
}
function A(F) { var G = s(F), H = G && G.svg ? G.svg.querySelector("g.tcp-prev") : null; if (H && H.parentNode) H.parentNode.removeChild(H); C(F, null, null); }
function B(F, G, H) { var I = a.document.createElementNS(m, G); Object.keys(H).forEach(function (J) { I.setAttribute(J, H[J]); }); I.setAttribute("vector-effect", "non-scaling-stroke"); F.appendChild(I); return I; }
function C(F, G, H) {
var I = s(F); if (!I || !I.tela || !a.document) return;
var J = I.tela.querySelector(".tcp-rot");
if (!J) { J = a.document.createElement("div"); J.className = "tcp-rot"; J.setAttribute("data-tcp", "rotulo"); J.setAttribute("aria-live", "off"); I.tela.appendChild(J); }
if (!H || !G || !b(G.clientX)) { J.style.display = "none"; return; }
var K = I.tela.getBoundingClientRect();
J.textContent = H; J.style.display = ""; J.style.left = (G.clientX - K.left + 16) + "px"; J.style.top = (G.clientY - K.top + 14) + "px";
}
function D(F, G, H) {
var I = s(F), J = I ? z(F) : null; if (!J) return;
var K = null;
var L = I.vb || { w: 10 }, M = L.w / 160;
if (l && l.qa) {
B(J, "circle", { cx: l.qa.x, cy: l.qa.y, r: M, fill: "#2fbf71", stroke: "#14532d", "stroke-width": "1.5" });
var N = l.qb || G;
if (N) {
B(J, "line", { x1: l.qa.x, y1: l.qa.y, x2: N.x, y2: N.y, stroke: "#2fbf71", "stroke-width": "2.5", "stroke-dasharray": l.qb ? "" : "6 4" });
var O = k(l.def, l.qa, N);
if (O && O.vao > 0.01 && !l.qb) K = c(O.inclinacao, 1) + " % · vão " + c(O.vao) + " m · Δ " + c(Math.abs(O.dy)) + " m";
}
if (l.qb) B(J, "circle", { cx: l.qb.x, cy: l.qb.y, r: M, fill: "#fff", stroke: "#14532d", "stroke-width": "1.5" });
}
if (G && !l.qb) {
B(J, "circle", { cx: G.x, cy: G.y, r: M * 0.8, fill: "none", stroke: "#14532d", "stroke-width": "1.5" });
if (!l.qa) K = "cota " + c(-G.y) + " m";
}
C(F, H, K);
}
var E = {
puro: { quadroCorte: f, mundoDoCorte: g, desenhoDoCorte: h, profundidadeNoCorte: i, pontosDoCorte: j, perfilDoCorte: k },
estado: function () { y(); return l ? { id: l.id, etapa: l.qb ? 2 : (l.qa ? 1 : 0), qa: l.qa, qb: l.qb, ini: l.ini, fim: l.fim, painel: !!(l.painel && l.painel.isConnected) } : null; },
cliqueCorte: function (F, G, H) {
var I = p(), J = I && I.def ? I.def(F) : null, K = o();
if (!J || J.tipo === "planta" || !H || !a.document) return false;
if (!t()) { var L = "Na vista de corte/elevação o telhado se desenha no modo \"Por corte\": troque em Desenho, na barra do Telhado (ou desenhe na planta/3D)."; r(L); q(L); return true; }
if (!K || !K.clique || !K.estado || !f(J)) { var M = "O telhado por corte precisa do 3D aberto: abra a aba {3D} uma vez e volte a este corte."; r(M); q(M); return true; }
y();
if (l && l.id !== F) this.cancelar();
if (l && l.qb) { this._piscar(); return true; }
var N = v(H, G), O = g(J, N, 0); if (!O) return false;
if (!l) { K.cancelar(); l = { id: F, def: J, qa: null, qb: null, w: [], ini: 0, fim: null }; }
if (l.qa) {
var P = k(J, l.qa, N);
if (!P || !(P.vao > 0.3)) { r("Vão curto demais na horizontal (mínimo 0,30 m): clique a cumeeira mais longe do beiral."); q("Vão curto demais: mínimo 0,30 m."); return true; }
if (!(Math.abs(P.dy) > 0.01)) { r("Os dois pontos estão na mesma cota: o telhado precisa de inclinação. Clique a cumeeira mais alto."); return true; }
}
var Q = e((K.estado() || {}).pts).length;
try { K.clique("telhado", { _corte: true, shiftKey: !!(G && G.shiftKey), altKey: !!(G && G.altKey), clientX: G && G.clientX, clientY: G && G.clientY }, null, O); } catch (T) { void T; }
if (e((K.estado() || {}).pts).length !== Q + 1) { this.cancelar(); var R = "O 3D não aceitou o ponto do corte: abra a aba {3D} uma vez (com a ferramenta Telhado) e desenhe de novo no corte."; r(R); q(R); return true; }
if (!l.qa) {
l.qa = N; l.w.push(O);
r("Telhado por corte: agora clique o TOPO da água (cumeeira) — a inclinação sai da linha."); q("Beiral na cota " + c(O.y) + " m. Agora a cumeeira.");
} else {
l.qb = N; l.w.push(O);
this._painel();
var S = k(J, l.qa, N);
r("Perfil: " + c(S.inclinacao, 1) + " %, beiral na cota " + c(S.cotaBeiral) + " m. Informe onde o telhado começa e termina e confirme (Enter).");
q("Perfil pronto: " + c(S.inclinacao, 1) + " %. Informe o começo e o fim do telhado (distância atrás do plano do corte).");
}
D(F, null);
return true;
},
moverCorte: function (F, G, H) {
var I = p(), J = I && I.def ? I.def(F) : null;
if (!J || J.tipo === "planta" || !H || !t() || !a.document) return false;
y();
if (l && l.id !== F) return false;
if (!l) l = { id: F, def: J, qa: null, qb: null, w: [], ini: 0, fim: null };
var K = v(H, G);
D(F, l.qb ? null : K, G);
return true;
},
cancelar: function () {
var F = l && l.id, G = o();
if (l && l.painel && l.painel.parentNode) l.painel.parentNode.removeChild(l.painel);
l = null; if (G) G.cancelar(); if (F) A(F);
return !!F;
},
_piscar: function () { var F = l && l.painel; if (F) { try { F.querySelector("[data-tcp=ini]").focus(); } catch (G) {} } },
_painel: function () {
var F = s(l.id), G = this; if (!F || !F.tela) return;
var H = k(l.def, l.qa, l.qb), I = f(l.def), J = n() ? n().cfg("telhado") : {};
var K = this.padraoIniFim(l.def, J, l.qa && l.qb ? { u0: l.qa.x, u1: l.qb.x } : null);
l.ini = K.ini; l.fim = K.fim;
var L = a.document.createElement("div"); L.className = "tcp-painel"; L.setAttribute("data-tcp", "painel"); L.setAttribute("role", "dialog"); L.setAttribute("aria-label", "Telhado por corte: começo e fim");
L.style.cssText = "position:absolute;right:12px;top:12px;z-index:8;background:var(--surface,#fff);color:var(--texto,#1d2733);border:2px solid #14532d;border-radius:8px;padding:10px 12px;font:13px/1.4 sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.28);max-width:330px";
L.innerHTML = '<div style="font-weight:700;margin-bottom:4px">Telhado por corte</div>' +
'<div data-tcp="resumo" style="font-size:12px;margin-bottom:6px"></div>' +
'<label style="display:flex;justify-content:space-between;gap:8px;margin:3px 0">Começa a <input data-tcp="ini" inputmode="decimal" autocomplete="off" style="width:5.5em" aria-label="Começa a quantos metros atrás do plano do corte"> m</label>' +
'<label style="display:flex;justify-content:space-between;gap:8px;margin:3px 0">Termina a <input data-tcp="fim" inputmode="decimal" autocomplete="off" style="width:5.5em" aria-label="Termina a quantos metros atrás do plano do corte"> m</label>' +
'<div style="font-size:11px;color:var(--texto-fraco,#555);margin:4px 0 6px">Distâncias atrás do plano do corte (o lado que a vista mostra); negativo = na frente. O telhado se estende perpendicular ao corte.</div>' +
'<div style="display:flex;gap:6px"><button type="button" class="btn sm" data-tcp="ok">Criar telhado (Enter)</button><button type="button" class="btn sm" data-tcp="cancelar">Cancelar (Esc)</button></div>';
F.tela.appendChild(L); l.painel = L;
var M = L.querySelector("[data-tcp=resumo]");
M.textContent = c(H.inclinacao, 1) + " %  ·  beiral na cota " + c(H.cotaBeiral) + " m  ·  cumeeira na cota " + c(H.cotaCumeeira) + " m  ·  vão " + c(H.vao) + " m" + (K.doModelo ? "  ·  começo e fim propostos pela construção (a vista fica fora dela)" : "");
var N = L.querySelector("[data-tcp=ini]"), O = L.querySelector("[data-tcp=fim]");
N.value = c(l.ini); O.value = c(l.fim);
["pointerdown", "mousedown", "click", "dblclick", "wheel"].forEach(function (Q) { L.addEventListener(Q, function (R) { R.stopPropagation(); }); });
L.addEventListener("keydown", function (Q) {
Q.stopPropagation();
if (Q.key === "Enter") { Q.preventDefault(); G.confirmar(); }
else if (Q.key === "Escape") { Q.preventDefault(); G.cancelar(); q("Telhado por corte cancelado."); }
});
function P() { var Q = parseFloat(String(N.value).replace(",", ".")), R = parseFloat(String(O.value).replace(",", ".")); l.ini = isFinite(Q) ? Q : l.ini; l.fim = isFinite(R) ? R : l.fim; G._previa3d(); }
N.addEventListener("input", P); O.addEventListener("input", P);
L.querySelector("[data-tcp=ok]").addEventListener("click", function () { G.confirmar(); });
L.querySelector("[data-tcp=cancelar]").addEventListener("click", function () { G.cancelar(); q("Telhado por corte cancelado."); });
this._previa3d();
setTimeout(function () { try { O.focus(); O.select(); } catch (Q) {} }, 0);
},
padraoIniFim: function (F, G, H) {
G = G || {};
var I = f(F), J = b(G.comp) && G.comp > 0 ? G.comp : null, K = J != null ? J : (I && I.prof ? I.prof : 5);
var L = [];
if (I) {
var M = x(), N = H && b(H.u0) && b(H.u1) ? Math.min(H.u0, H.u1) - 0.05 : null, O = N != null ? Math.max(H.u0, H.u1) + 0.05 : null;
var P = N == null ? M : M.filter(function (T) {
var U = Infinity, V = -Infinity; T.forEach(function (W) { var X = (W[0] - I.ax) * I.ux + (W[1] - I.az) * I.uz; if (X < U) U = X; if (X > V) V = X; });
return V >= N && U <= O;
});
(P.length ? P : M).forEach(function (T) { T.forEach(function (U) { L.push(U); }); });
if (!L.length) { var Q = w(); if (Q) [Q.min[0], Q.max[0]].forEach(function (T) { [Q.min[2], Q.max[2]].forEach(function (U) { L.push([T, U]); }); }); }
}
if (L.length) {
var R = Infinity, S = -Infinity;
L.forEach(function (T) { var U = (T[0] - I.ax) * I.nx + (T[1] - I.az) * I.nz; if (U < R) R = U; if (U > S) S = U; });
if (b(R) && b(S) && S - R > 0.3 && R > 0.05) {
R = d(R); S = d(S);
return { ini: R, fim: J != null ? d(R + J) : S, doModelo: true };
}
}
return { ini: 0, fim: K, doModelo: false };
},
_pontos: function () { return l && l.qb ? j(l.def, l.w[0], l.w[1], l.ini, l.fim) : null; },
_previa3d: function () {
var F = o(), G = this._pontos(); if (!F || !G || !F.previaPontos) return;
F.previaPontos(G);
},
confirmar: function () {
y(); var F = o(), G = this._pontos(); if (!l || !l.qb || !F || !G) return false;
if (!(Math.abs(l.fim - l.ini) > 0.3)) { r("O começo e o fim estão perto demais (mínimo 0,30 m)."); q("O começo e o fim estão perto demais: mínimo 0,30 m."); return true; }
var H = l.id, I = l.painel;
F.clique("telhado", { _corte: true }, null, G[2]);
F.clique("telhado", { _corte: true }, null, G[3]);
if (I && I.parentNode) I.parentNode.removeChild(I);
l = null; A(H);
return true;
}
};
a.BimTelhadoCorte = E;
if (a.document && a.document.addEventListener) a.document.addEventListener("keydown", function (F) {
if (F.key === "Escape" && l && !(F.target && F.target.closest && F.target.closest("[data-tcp=painel]"))) { E.cancelar(); q("Telhado por corte cancelado."); }
}, true);
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
