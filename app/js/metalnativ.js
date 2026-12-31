/*RA:d4de442c0c6c21a6e58e0a9ad79da39f:04995d588e6e94af2f320084473315b2*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(G) { return Object.prototype.toString.call(G) === "[object Array]" ? G : []; }
function e(G) { return typeof G === "number" && !isNaN(G) ? G : null; }
function f(G, H) { if (typeof G === "string" && G !== "") G = +G; if (G == null || !isFinite(G)) return "-"; H = H == null ? 2 : H; return (Math.round(G * Math.pow(10, H)) / Math.pow(10, H)).toFixed(H).replace(".", ","); }
function g(G) { return G ? Object.keys(G) : []; }
var h = /NÃO VERIFICAD|não verificad|A CONFIRMAR|não foi verificad/;
function i(G, H, I, J) {
if (!I || I.info) return false;
var K = e(I.solicitante), L = e(I.resistencia), M = e(I.razao), N = { item: I.item || "" };
var O = I.ok === false || (M != null && M > 1 + 1e-6);
if (M == null && I.ok == null) { if (K == null || L == null || !(L > 0)) return false; M = K / L; O = M > 1 + 1e-6; }
N.sit = O ? "falha" : "ok";
N.razao = M;
if (J && J.obs) N.obs = J.obs;
else if (M != null && K != null && L != null && L > 0 && Math.abs(K / L - M) > 0.01) N.obs = "aproveitamento do motor: " + f(M * 100, 0) + " %";
G.ver((H ? H + " · " : "") + I.nome, K != null && isFinite(K) ? K : null, L != null && isFinite(L) && L > 0 ? L : null, I.unidade === "—" ? "" : (I.unidade || ""), N);
return O;
}
function j(G, H, I) { G.ver(H, null, null, "", { sit: "falha", obs: I || "reprovado pelo motor de cálculo" }); }
function k(G, H) { if (H) G.pendencia(String(H)); }
function l(G, H) { d(H).forEach(function (I) { if (typeof I !== "string") return; if (h.test(I)) G.pendencia(I); else G.aviso(I); }); }
function m(G) { var H = {}; d(G.modelo && G.modelo.membros).forEach(function (I) { H[I.id] = I; }); return H; }
function n(G, H) { if (!G) return String(H); var I = G.secao && G.secao.nome; return (G.nome && I && G.nome.indexOf(I) >= 0) ? H + " (" + G.nome + ")" : H + " (" + [G.papelLivre || G.papel, I].filter(Boolean).join(" ") + ")"; }
function o(G, H) {
var I = m(H), J = {};
g(H.grupos).forEach(function (K) {
var L = H.grupos[K] && H.grupos[K].membro, M = L && H.membros && H.membros[L];
if (!M) return; J[L] = 1;
var N = false, O = n(I[L], L);
d(M.verificacoes).forEach(function (P) { if (i(G, O, P)) N = true; });
if (M.ok === false && !N) j(G, O, d(M.avisos).join(" ") || M.governante || M.motivo);
d(M.avisos).forEach(function (P) { G.aviso(O + ": " + P); });
});
g(H.membros).forEach(function (K) {
var L = H.membros[K]; if (J[K] || !L || L.ok !== false) return;
var M = n(I[K], K), N = false;
d(L.verificacoes).forEach(function (O) { if (O.ok === false || O.razao > 1 + 1e-6) { if (i(G, M, O)) N = true; } });
if (!N) j(G, M, L.governante || d(L.avisos).join(" ") || L.motivo);
});
}
function p(G, H) {
var I = {}, J = m(H), K = { pilarTopo: "Deslocamento no topo do pilar", viga: "Flecha da viga", cumeeira: "Descida da cumeeira" };
d(H.servico).forEach(function (M) {
if (M.razao > 1 + 1e-6) { L(M); return; }
if (!I[M.tipo] || M.razao > I[M.tipo].razao) I[M.tipo] = M;
});
g(I).forEach(function (M) { if (!d(H.servico).some(function (N) { return N.tipo === M && N.razao > 1 + 1e-6; })) L(I[M]); });
function L(M) {
G.ver((K[M.tipo] || "Deslocamento") + " · " + n(J[M.membro], M.membro), e(M.valor) != null ? M.valor * 1000 : null, e(M.limite) != null ? M.limite * 1000 : null, "mm",
{ item: M.ref || "", obs: M.texto || "", razao: M.razao, sit: M.razao > 1 + 1e-6 ? "falha" : "ok" });
}
}
function q(G, H, I) {
if (!I) return;
var J = false;
d(I.verificacoes).forEach(function (K) { if (i(G, H, K)) J = true; });
if (I.aConfirmar) k(G, H + ": A CONFIRMAR — " + I.aConfirmar);
if (I.ok === false && !J) j(G, H, I.aConfirmar && I.okVerificacoes !== false
? "A CONFIRMAR: " + I.aConfirmar + ". O cálculo não aprova sem esse dado; as demais verificações passam."
: (I.sugestao || I.governante || I.motivo));
d(I.naoVerificadoCritico).forEach(function (K) { k(G, H + ": " + K); });
}
function r(G, H, I) {
if (!I || !I.n) return;
G.ver(H, null, null, "", { sit: I.reprovados ? "falha" : "ok", obs: I.resumo || "", razao: I.pior && e(I.pior.razao) });
if (I.naoVerificados) k(G, H + ": " + I.naoVerificados + " sem verificação");
d(I.pendencias).forEach(function (J) { k(G, H + ": " + J); });
}
function s(G) { return d(G && G.problemas).map(function (H) { return typeof H === "string" ? H : H.texto; }).filter(Boolean).join(" "); }
function t(G, H) {
var I = {};
d(H.modelo && H.modelo.membros).forEach(function (K) { if (K.aco && K.aco.id) I[K.aco.id + (K.aco.fy ? " (fy " + K.aco.fy + " MPa)" : "")] = 1; });
if (g(I).length) G.premissa("Aço das barras", g(I).join("; "));
if (H.combinacoes) G.premissa("Combinações de ações", H.combinacoes.length + " (ELU e ELS)", "NBR 8681 / NBR 8800");
var J = H.vento;
if (J && J.v0Info) G.premissa("Vento", typeof J.v0Info === "string" ? J.v0Info : (J.v0Info.texto || ("V0 = " + f(J.v0Info.v0, 0) + " m/s")), "NBR 6123");
if (H.sobrecarga && H.sobrecarga.texto) G.premissa("Sobrecarga de cobertura", H.sobrecarga.texto, H.sobrecarga.referencia);
if (H.peso) G.premissa("Peso dos perfis", f(H.peso, 0) + " kg");
}
function u(G, H, I) {
var J = H.deslocabilidade;
if (J && e(J.razao) != null) {
G.premissa("Deslocabilidade (Δ2/Δ1)", f(J.razao, 2) + " — " + J.classe);
if (J.classe === "grande") k(G, "Estrutura de grande deslocabilidade: a NBR 8800 pede análise rigorosa.");
}
d(H.decisoes).forEach(function (K) { G.premissa(K.tema, K.decisao, K.motivo); });
G.norma("ABNT NBR 8800"); G.norma("ABNT NBR 8681");
if (H.vento) G.norma("ABNT NBR 6123");
return G.fechar({ tipo: I });
}
function v(G) {
var H = c();
if (!G) return H.invalido("metal-galpao", "Nenhum cálculo do galpão ainda: rode o Calcular no assistente.");
if (!G.ok) return H.invalido("metal-galpao", G.motivo || s(G) || "O cálculo não fechou.");
var I = H.novo("metal-galpao"), J = G.parametros && G.parametros.geometria;
if (J) I.premissa("Galpão", f(+J.vao, 2) + " × " + f(+J.comprimento, 2) + " m · pé-direito " + f(+J.peDireito, 2) + " m · inclinação " + f(+J.inclinacaoPct, 1) + " %" + (J.base ? " · base " + J.base : ""));
t(I, G);
o(I, G);
if (G.contravento && G.contravento.verificacao) {
var K = G.contravento.verificacao, L = false;
d(K.verificacoes).forEach(function (P) { if (i(I, "Contraventamento " + (G.contravento.perfil || ""), P)) L = true; });
if (K.ok === false && !L) j(I, "Contraventamento", K.governante);
}
p(I, G);
q(I, "Terças " + ((G.tercas && G.tercas.perfil) || ""), G.tercas);
var M = G.travessas || {};
if (M.lateral) q(I, "Travessas laterais " + (M.lateral.perfil || ""), M.lateral);
if (M.oitao) q(I, "Travessas do oitão " + (M.oitao.perfil || ""), M.oitao);
var N = G.ligacoes || {}, O = {};
d(N.lista).forEach(function (P) { O[P.id] = P.nome; });
g(N).forEach(function (P) { var Q = N[P]; if (Q && Q.verificacoes) q(I, O[P] || P, Q); });
if (G.instavel2a) j(I, "Estabilidade global (2ª ordem)", "A análise de 2ª ordem não converge (" + G.instavel2a + "): a carga de cálculo passa da carga crítica de flambagem.");
l(I, G.avisos);
l(I, N.avisos);
if ((G.aprovado === false || N.aprovado === false) && !I.temFalha())
j(I, "Conferência do motor", (G.falhas || 0) + " verificação(ões) não atende(m): veja o resultado do cálculo.");
I.norma("ABNT NBR 14762"); I.norma("ABNT NBR 6120");
return u(I, G, "galpao");
}
function w(G) {
var H = c();
if (!G) return H.invalido("metal-livre", "Nenhum cálculo da estrutura desenhada ainda: rode o Calcular.");
if (!G.ok) return H.invalido("metal-livre", G.motivo || s(G) || "O cálculo não fechou.");
var I = H.novo("metal-livre");
I.premissa("Estrutura desenhada", d(G.modelo && G.modelo.membros).length + " barras · " + d(G.modelo && G.modelo.modelo && G.modelo.modelo.nos).length + " nós");
t(I, G);
o(I, G);
p(I, G);
var J = G.estabilidadeGlobal;
if (J && J.ok === false) j(I, "Estabilidade lateral global", J.texto);
r(I, "Ligações dimensionadas", G.ligDim);
r(I, "Nós soldados de tubo", G.nosTubo);
r(I, "Nós com chapa de treliça", G.nosChapa);
d(G.naoVerificados).forEach(function (L) { k(I, "Não verificado — " + L.tema + ": " + L.motivo); });
l(I, G.avisos);
var K = G.situacao && G.situacao.id;
if (!I.temFalha() && (K === "reprovado" || (G.aprovado === false && K !== "incompleto" && !d(G.naoVerificados).length)))
j(I, "Conferência do motor", (G.falhas || 0) + " verificação(ões) não atende(m): veja o resultado do cálculo.");
if (K === "incompleto" && !d(G.naoVerificados).length) k(I, "O motor marcou o cálculo como incompleto.");
I.norma("ABNT NBR 14762"); I.norma("ABNT NBR 6120");
return u(I, G, "livre");
}
function x(G) {
var H = c();
if (!G) return H.invalido("metal-tanque", "Nenhum cálculo de tanque ainda: rode Calcular e memorial.");
if (!G.ok) return H.invalido("metal-tanque", G.motivo || "O cálculo não fechou.");
var I = H.novo("metal-tanque"), J = G.par || {};
I.premissa("Tanque", (J.tipo || G.tipo) + " · D " + f(J.D, 2) + " m" + (J.H ? " · H " + f(J.H, 2) + " m" : "") + " · " + ((G.produto && G.produto.nome) || ""));
if (G.aco && G.aco.id) I.premissa("Aço", G.aco.id + " (fy " + G.aco.fy + " MPa)");
var K = false;
d(G.verificacoes).forEach(function (L) { if (i(I, "", L)) K = true; });
d(G.pendencias).forEach(function (L) { k(I, typeof L === "string" ? L : L.texto); });
d(G.naoVerificado).forEach(function (L) { k(I, "Não verificado — " + (typeof L === "string" ? L : (L.tema || "") + " " + (L.motivo || L.texto || ""))); });
d(G.problemas).forEach(function (L) { k(I, typeof L === "string" ? L : L.texto); });
d(G.avisos).forEach(function (L) { I.aviso(typeof L === "string" ? L : L.texto); });
d(G.decisoes).forEach(function (L) { if (L && L.tema) I.premissa(L.tema, L.decisao, L.motivo); });
d(G.normas).forEach(function (L) { I.norma(typeof L === "string" ? L : (L.id || L.titulo || "")); });
if ((G.aprovado === false || G.okVerificacoes === false) && !K) j(I, "Conferência do motor", G.governante || G.situacaoTexto);
return I.fechar({ tipo: "tanque" });
}
function y(G) { return G == null ? "#7d8894" : (G <= 0.7 ? "#1f9d55" : (G <= 0.9 ? "#d4b106" : (G <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }
function z(G) { return G === "pilar" || G === "tapamento" ? 0 : (G === "viga" || G === "escora" ? 1 : 2); }
function A(G) {
var H = G.modelo && G.modelo.modelo; if (!H) return null;
var I = {}; d(H.nos).forEach(function (ca) { I[ca.id] = ca; });
var J = {}; d(G.modelo.membros).forEach(function (ca) { d(ca.segs).forEach(function (da) { J[da] = ca; }); });
var K = [], L = 0, M = [1e9, -1e9], N = [1e9, -1e9], O = [1e9, -1e9];
d(H.nos).forEach(function (ca) { M = [Math.min(M[0], ca.x), Math.max(M[1], ca.x)]; N = [Math.min(N[0], ca.y), Math.max(N[1], ca.y)]; O = [Math.min(O[0], ca.z), Math.max(O[1], ca.z)]; });
L = Math.max(M[1] - M[0], N[1] - N[0], O[1] - O[0], 1);
var P = (M[0] + M[1]) / 2, Q = (O[0] + O[1]) / 2;
function R(ca, da, ea) { return [(ca.x - P + (da ? da[0] * ea : 0)) * 100, (ca.y + (da ? da[1] * ea : 0)) * 100, (ca.z - Q + (da ? da[2] * ea : 0)) * 100]; }
var S = null, T = 0, U = G.analise && G.analise.combinacoes;
d(G.combinacoes).forEach(function (ca) {
if (!/^ELS/.test(ca.tipo) || !U || !U[ca.id] || !U[ca.id].desloc) return;
g(U[ca.id].desloc).forEach(function (da) { var ea = U[ca.id].desloc[da], fa = Math.sqrt(ea[0] * ea[0] + ea[1] * ea[1] + ea[2] * ea[2]); if (fa > T) { T = fa; S = ca; } });
});
var V = T > 0 ? Math.max(1, Math.round(L * 0.04 / T)) : 1, W = S ? U[S.id].desloc : null;
var X = Math.max(40, Math.min(220, L * 9));
function Y(ca) { if (!ca) return null; if (ca.ok === false && !ca.aConfirmar) return Math.max(1.01, ca.razao || 0); return e(ca.razao) != null ? ca.razao : d(ca.verificacoes).reduce(function (da, ea) { return Math.max(da == null ? 0 : da, ea.razao || 0); }, null); }
function Z(ca) {
if (ca.papel === "contravento") return G.contravento && G.contravento.verificacao ? G.contravento.verificacao.razao : null;
if (/^(ES|BE)\d/.test(ca.id)) return Y(G.tercas);
if (/^TR[LR]\d/.test(ca.id)) return Y(G.travessas && G.travessas.lateral);
if (/^TO\d/.test(ca.id)) return Y(G.travessas && G.travessas.oitao);
return null;
}
d(H.barras).forEach(function (ca) {
var da = I[ca.i], ea = I[ca.j]; if (!da || !ea) return;
var fa = J[ca.id], ga = fa && G.membros && G.membros[fa.id], ha = ga ? ga.razao : (fa ? null : Z(ca));
if (fa && ga && ga.ok === false) ha = Math.max(1.01, ha || 0);
var ia = fa ? fa.papel : ca.papel, ja = !fa || ca.tracao || ia === "tirante" || ia === "contravento";
K.push({ pontos: [R(da), R(ea)], phi: ja ? X * 0.45 : X, grupo: "aco", cor: y(ha), etapa: ja ? 2 : z(ia) });
if (W && W[ca.i] && W[ca.j]) K.push({ pontos: [R(da, W[ca.i], V), R(ea, W[ca.j], V)], phi: X * 0.3, grupo: "deformada", cor: "#2563c9", etapa: 0 });
});
var _ = Math.max(1, L / 9), $ = S ? [{ x: 0, y: (N[1] + L * 0.08) * 100, z: 0, texto: "Deslocamento máx. " + f(T * 1000, 1) + " mm (" + S.id + ")", grupo: "deformada", escala: _ }] : [];
var aa = G.ligacoes || {}, ba = [];
d(aa.lista).forEach(function (ca) { if (ca.ok === false) ba.push(aa[ca.id] && aa[ca.id].aConfirmar ? ca.nome + " (a confirmar)" : ca.nome); });
ba.slice(0, 3).forEach(function (ca, da) { $.push({ x: 0, y: -(L * (0.06 + 0.05 * da)) * 100, z: (O[1] - Q) * 100, texto: "Não aprovado: " + ca, grupo: "aco", escala: _ * 1.2 }); });
return { barras: K, solidos: [], etapas: 3, deformada: S ? { comb: S.id, fator: V, dmaxMm: T * 1000 } : null, rotulos: $ };
}
function B(G) {
var H = G.par || {}, I = G.costado && G.costado.aneis;
if (H.tipo !== "vertical" || !d(I).length || !(H.D > 0)) return null;
var J = [];
d(G.verificacoes).forEach(function (M) { var N = /^Costado — anel (\d+)/.exec(M.nome); if (N) J[+N[1] - 1] = M.ok === false ? 2 : M.razao; });
var K = [], L = [];
I.forEach(function (M, N) {
var O = M.z0, P = M.largura;
K.push({ tipo: "cilindro", cx: 0, cz: 0, r: H.D * 50, y0: O * 100, y1: (O + P) * 100 - 1.5, cor: y(J[N] == null ? null : J[N]), opacidade: 0.75, grupo: "concreto" });
L.push({ x: (H.D / 2 + 1) * 100, y: (O + P / 2) * 100, z: 0, texto: "Anel " + (N + 1) + ": " + f(M.t, 2) + " mm", escala: Math.max(1.8, Math.max(H.D, H.H || 0) / 3) });
});
return { solidos: K, barras: [], rotulos: L };
}
function C(G, H) { if (!H || !H.ok) return null; return G === "tanque" ? B(H) : A(H); }
var D = { galpao: "Galpão de aço", livre: "Estrutura de aço desenhada", tanque: "Tanque metálico" };
function E(G, H, I) {
var J = [];
if (H.peso) J.push(["Aço dos perfis", f(H.peso, 0) + " kg"]);
if (H.pesoTotal && H.pesoTotal !== H.peso) J.push(["Peso total calculado", f(H.pesoTotal, 0) + " kg"]);
g(H.grupos).forEach(function (K) { var L = H.grupos[K]; if (L && L.perfil) J.push(["Perfil — " + K.split("|")[0], L.perfil]); });
if (G === "tanque" && H.pesosKN) g(H.pesosKN).forEach(function (K) { if (typeof H.pesosKN[K] === "number") J.push(["Peso — " + K, f(H.pesosKN[K], 1) + " kN"]); });
return { titulo: D[G] || "Estrutura metálica", quantitativos: J, tituloQuantidades: "Perfis e quantitativos",
fontes: ["O detalhe passo a passo de cada verificação está no memorial completo da ferramenta (mesmo cálculo)."] };
}
var F = { deGalpao: v, deLivre: w, deTanque: x, cena: C, memorial: E, corRazao: y, TITULOS: D };
a.MetalNativ = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
