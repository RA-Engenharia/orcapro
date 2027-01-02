/*RA:2cdf3402bfadd01539a4ea1cdd322428:eec10d6620b7314b389a49942b7cf9f4*/
(function (a) {
"use strict";
function b(K, L) { return typeof K === "number" && isFinite(K) ? K : L; }
function c(K, L, M) { return K < L ? L : (K > M ? M : K); }
function d(K, L) { return String(K == null || K === "" ? L : K).toLowerCase(); }
function e(K) { return String(Math.round(K * 1e4) / 1e4); }
var f = "metal preto", g = "borracha preta", h = "palha natural", i = Math.PI / 180;
function j(K, L, M, N) { N.id = K; N.nome = L; N.forma = "receita"; N.op = M; return N; }
function k(K, L, M, N) { return { nome: K, tipoDado: N || "comprimento", escopo: "tipo", valor: 0, formula: L, grupo: "Calculado", descricao: M }; }
function l(K, L, M) { return { tipo: "retangulo", dx: K, dz: L, canto: M || "0.003" }; }
function m(K) { return { tipo: "circulo", raio: K }; }
function n(K, L, M, N, O, P) { P.perfil = l(M, O, P.canto || e(b(parseFloat(P.borda), 0.003) + 0.002)); delete P.canto; P.altura = N; if (P.borda == null) P.borda = "0.003"; if (P.bordaBaixo == null) P.bordaBaixo = P.borda; return j(K, L, "extrusao", P); }
function o(K, L, M, N, O) { O.perfil = m(M); O.altura = N; return j(K, L, "extrusao", O); }
function p(K, L, M, N) { N.secoes = M.map(function (O) { return { y: O[0], x: O[1], z: O[2], perfil: m(O[3]) }; }); if (M.length > 2) N.suave = 1; return j(K, L, "transicao", N); }
function q(K, L, M, N, O) { O.caminho = M; O.raio = N; return j(K, L, "varredura", O); }
function r(K, L) { return K && L ? "(" + K + ") e (" + L + ")" : (K || L); }
function s(K, L) { for (var M in L) K[M] = L[M]; return K; }
function t(K, L) {
function M(R, S) { R.em = K; R.visivel = r(L.vis, S); return R; }
var N = L.est ? L.est + " <> \"palito\" e " + L.est + " <> \"rodape\" e " + L.est + " <> \"treno\" e " + L.est + " <> \"bloco\"" : "", O = L.est + " = \"palito\"", P = L.h, Q = [];
Q.push(p("pe_conico", "Pés torneados", [["0.004", "0.016", "0", "0.0135"], [P, "0", "0", "0.024"]], M({ material: L.mad }, N)));
Q.push(o("pe_conico_sapata", "Sapatas dos pés", "0.0125", "0.005", { em: K.map(function (R) { var S = R.rot || 0; return s(s({}, R), { x: R.x + " + " + e(Math.cos(S * i) * 0.016), z: R.z + " - (" + e(Math.sin(S * i) * 0.016) + ")" }); }), visivel: r(L.vis, N), material: g }));
Q.push(n("pe_chapa", "Chapas de fixação dos pés", "0.055", "0.004", "0.055", M({ borda: "0", canto: "0.006", y: P + " - 0.004", material: f }, L.est ? L.est + " <> \"rodape\" e " + L.est + " <> \"treno\" e " + L.est + " <> \"bloco\"" : "")));
if (!L.est) return Q;
Q.push(p("pe_palito", "Pés palito", [["0.006", "0.042", "0", "0.009"], [P, "0", "0", "0.015"]], M({ material: L.mad }, O)));
Q.push(o("pe_palito_sapata", "Sapatas dos pés palito", "0.011", "0.008", { em: K.map(function (R) { var S = R.rot || 0; return s(s({}, R), { x: R.x + " + " + e(Math.cos(S * i) * 0.042), z: R.z + " - (" + e(Math.sin(S * i) * 0.042) + ")" }); }), visivel: r(L.vis, O), material: g }));
Q.push(n("pe_bloco", "Pés em bloco", "0.07", P + " + 0.002", "0.07", M({ canto: "0.006", y: "0.003", material: L.mad }, L.est + " = \"bloco\"")));
Q.push(n("pe_bloco_sapata", "Feltros dos pés", "0.05", "0.004", "0.05", M({ borda: "0", material: g }, L.est + " = \"bloco\"")));
return Q;
}
function u(K) { K.costura = "@Costura"; if (K.borda == null) K.borda = "0.022"; return K; }
var v = { almofada: 1, encosto: 1, braco: 1, corpo: 1, painel: 1, travesseiro: 1 };
function w(K, L, M) {
return {
montagem: L.map(function (N) { return { id: N[0], nome: N[1], solidos: N[2].filter(function (O) { return K.some(function (P) { return P.id === O; }); }), fixa: N[3], corTecnica: N[4] }; }).filter(function (N) { return N.solidos.length; }),
textura: K.filter(function (N) { return !/^(borracha|metal|inox|lat)/.test(N.material); }).map(function (N) { return v[N.op] || N.pano ? { solido: N.id, sentido: "pano" } : { solido: N.id, sentido: "comprimento" }; }),
faces: M.faces, ligacoes: M.ligacoes, uso: M.uso
};
}
function x(K) { K.forEach(function (L) { delete L.pano; if (!L.visivel) delete L.visivel; }); return K; }
function y(K, L) {
L = L || {}; var M = "Quadro", N = "nao(Quadro)", O = !!L.chaise, P, Q, R = [
k("Topo_assento", K.hs, "Do piso ao topo da almofada do assento"),
k("Quadro", "se(Estilo_braco = \"madeira\" ou Estilo_braco = \"corda\"; 1; 0)", "1 = braço em quadro de madeira", "numero"),
k("Vao_livre", "se(Vao_pes > 0; max(0.03; min(Vao_pes; Topo_assento - 0.22)); 0.13)", "Altura dos pés"),
k("Espuma_assento", "max(0.13; min(Topo_assento - Vao_livre - 0.1; 0.19))", "Espessura da almofada do assento"),
k("Topo_base", "Topo_assento - Espuma_assento", "Do piso ao apoio das almofadas"),
k("Topo_braco", "se(Altura_braco > 0; Altura_braco; Topo_assento + 0.17)", "Do piso ao topo do braço"),
k("Braco_util", "se(Quadro; 0.055; se(Estilo_braco = \"fino\"; min(" + K.br + "; 0.09); " + K.br + "))", "Largura desenhada do braço"),
k("Fundo_sofa", K.D, "Profundidade do assento, sem a chaise"),
k("Lugares_util", K.n, "Almofadas do encosto", "numero"),
k("Vao_interno", K.W + " - 2*Braco_util", "Entre os braços"),
k("Modulo", "Vao_interno/Lugares_util", "Largura de cada almofada do encosto"),
k("Estrutura_encosto", "max(0.1; min(Fundo_sofa*0.15; 0.15))", "Estrutura atrás das almofadas"),
k("Espuma_encosto", "max(0.13; min(Fundo_sofa*0.19; 0.19))", "Espessura da almofada do encosto"),
k("Encosto_fixo", "se(Estilo_encosto = \"solto\" ou Estilo_encosto = \"\"; 0; 1)", "1 = encosto inteiriço", "numero"),
k("Inicio_assento", "se(Encosto_fixo; Estrutura_encosto + 0.05; Estrutura_encosto - 0.01)", "Onde começa a almofada do assento")];
if (O) R = R.concat([
k("Tem_chaise", K.tem, "1 = com chaise", "numero"), k("Lado", "se(Lado_ch = 1; -1; 1)", "1 = direita, -1 = esquerda", "numero"),
k("Chaise_comprimento", "se(Tem_chaise; max(" + K.Lc + "; Fundo_sofa + 0.2); Fundo_sofa)", "Do fundo à ponta da chaise"), k("Chaise_largura", "se(Tem_chaise; max(0.6; min(" + K.Wc + "; " + K.W + " - 2*Braco_util - 0.5)); 0)", "Com o braço"),
k("Chaise_vao", "se(Tem_chaise; Chaise_largura - Braco_util; 0)", "Largura da almofada da chaise"), k("Vao_assentos", "Vao_interno - Chaise_vao", "Largura das outras almofadas"),
k("Assentos", "se(Tem_chaise; max(1; Lugares_util - 1); Lugares_util)", "Almofadas de assento, sem a da chaise", "numero"), k("Meio_assentos", "-Lado*Chaise_vao/2", "Meio das almofadas curtas")]);
var S = K.W, T = "Fundo_sofa", U = "(" + S + "/2 - se(Quadro; 0.02; min(0.1; Braco_util/2 + 0.03)))", V = O ? "Meio_assentos" : "0", W = O ? "Vao_assentos" : "Vao_interno", X = O ? "Assentos" : "Lugares_util";
if (O) R.splice(R.length - 7, 0, k("Lado_ch", K.lado, "1 = chaise à esquerda", "numero"));
Q = [{ x: "-" + U, z: "0.09", rot: 135 }, { x: U, z: "0.09", rot: 45 }];
if (!O) Q.push({ x: "-" + U, z: T + " - 0.09", rot: -135 }, { x: U, z: T + " - 0.09", rot: -45 });
else Q.push({ x: "-" + U, z: "se(Lado < 0; Chaise_comprimento; Fundo_sofa) - 0.09", rot: -135 }, { x: U, z: "se(Lado > 0; Chaise_comprimento; Fundo_sofa) - 0.09", rot: -45 }, { x: "Lado*(" + S + "/2 - Chaise_largura + 0.09)", z: "Chaise_comprimento - 0.09", rot: -90, quando: "Tem_chaise" }, { x: "Lado*(" + S + "/2 - Chaise_largura - 0.05)", z: T + " - 0.09", rot: -90, quando: "Tem_chaise" });
Q.push({ x: "0", z: T + "*0.45", rot: -90, quando: S + " > 1.9 e Estilo_pe <> \"treno\"" });
P = t(Q, { est: "Estilo_pe", h: "Vao_livre", mad: K.mad, vis: N });
P.push(
n("treno_base", "Quadros de metal: barra do piso", "0.04", "0.01", T + " - 0.16", { borda: "0.002", x: S + "/2 - 0.12", z: T + "/2", espelha: "x", material: K.mad, visivel: r(N, "Estilo_pe = \"treno\"") }),
n("treno_montante", "Quadros de metal: montantes", "0.04", "Vao_livre + 0.005", "0.01", { borda: "0.002", x: S + "/2 - 0.12", z: "0.085", repete: { n: 2, dz: T + " - 0.17" }, espelha: "x", material: K.mad, visivel: r(N, "Estilo_pe = \"treno\"") }),
n("saia_comprida", "Saia de madeira: frente e fundo", S + " - 0.05", "0.056", "0.025", { borda: "0.004", y: "max(0.004; Vao_livre - 0.055)", z: "0.03", repete: { n: 2, dz: T + " - 0.06" }, material: K.mad, visivel: r(N, "Estilo_pe = \"rodape\"") }),
n("saia_lateral", "Saia de madeira: lados", "0.025", "0.056", T + " - 0.085", { borda: "0.004", x: S + "/2 - 0.0375", y: "max(0.004; Vao_livre - 0.055)", z: T + "/2", espelha: "x", material: K.mad, visivel: r(N, "Estilo_pe = \"rodape\"") }),
p("pe_saia", "Pés curtos sob a saia", [["0", "0", "0", "0.018"], ["Vao_livre + 0.004", "0", "0", "0.026"]], { em: Q, material: K.mad, visivel: r(N, "Estilo_pe = \"rodape\"") }));
P.push(
j("base", "Base estofada", "corpo", { dx: W + " + 0.01", dy: "Topo_base - Vao_livre", dz: T + " - 0.012", x: V, y: "Vao_livre", z: T + "/2 - 0.004", material: K.tec, visivel: N }),
n("base_madeira", "Quadro do assento em madeira", "Vao_interno + 0.01", "Topo_base - Vao_livre - 0.02", T + " - 0.06", { borda: "0.006", canto: "0.01", y: "Vao_livre + 0.02", z: T + "/2 - 0.004", material: K.mad, visivel: M }));
if (O) P.push(j("base_chaise", "Base da chaise", "corpo", { dx: "max(0.02; Chaise_vao)", dy: "Topo_base - Vao_livre", dz: "Chaise_comprimento - 0.012", x: "Lado*(Vao_interno/2 - Chaise_vao/2)", y: "Vao_livre", z: "Chaise_comprimento/2 - 0.004", material: K.tec, visivel: r(N, "Tem_chaise") }));
function Y(ca, da, ea, fa, ga) { var ha = u({ dx: "Braco_util", altura: "Topo_braco - Vao_livre", dz: ea, rolo: "Estilo_braco = \"rolo\"", leve: 1, cheia: 1, borda: "0.016", x: fa, y: "Vao_livre", z: ea + "/2", material: K.tec, visivel: N }); if (ga) ha.espelha = "x"; return j(ca, da, "braco", ha); }
if (O) P.push(Y("braco", "Braço do lado curto", T, "-Lado*(" + S + "/2 - Braco_util/2)"), Y("braco_chaise", "Braço da chaise", "Chaise_comprimento", "Lado*(" + S + "/2 - Braco_util/2)"));
else P.push(Y("braco", "Braços", T, S + "/2 - Braco_util/2", true));
P.push(j("botao_rolo", "Botão no centro do rolo do braço", "revolucao", { perfil: [["0.014", "0"], ["0.011", "0.005"], ["0.005", "0.008"]], segmentos: 12, giroX: 90, em: [{ x: "-(" + S + "/2 - Braco_util/2)", y: "Topo_braco - Braco_util/2", z: (O ? "se(Lado < 0; Chaise_comprimento; Fundo_sofa)" : T) + " - 0.0095" }, { x: S + "/2 - Braco_util/2", y: "Topo_braco - Braco_util/2", z: (O ? "se(Lado > 0; Chaise_comprimento; Fundo_sofa)" : T) + " - 0.0095" }], material: K.tec, pano: 1, visivel: r(N, "Estilo_braco = \"rolo\"") }));
P.push(
n("quadro_montante", "Montantes do braço", "0.042", "Topo_braco - 0.03", "0.052", { borda: "0.002", canto: "0.009", y: "0.002", x: S + "/2 - 0.03", z: "0.03", repete: { n: 2, dz: T + " - 0.06" }, espelha: "x", material: K.mad, visivel: M }),
n("quadro_sapata", "Sapatas dos montantes", "0.03", "0.003", "0.038", { borda: "0", x: S + "/2 - 0.03", z: "0.03", repete: { n: 2, dz: T + " - 0.06" }, espelha: "x", material: g, visivel: M }),
n("quadro_braco", "Tábuas do braço", "0.06", "0.032", T, { borda: "0.01", canto: "0.012", x: S + "/2 - 0.03", y: "Topo_braco - 0.032", z: T + "/2", espelha: "x", material: K.mad, visivel: M }),
n("quadro_travessa", "Travessas de baixo", "0.031", "0.06", T + " - 0.1", { borda: "0.006", x: S + "/2 - 0.03", y: "Vao_livre + 0.015", z: T + "/2", espelha: "x", material: K.mad, visivel: M }),
o("quadro_cavilha", "Cavilhas aparentes", "0.008", "0.004", { giroZ: -90, x: S + "/2 - 0.0095", y: "Vao_livre + 0.045", z: "0.03", repete: { n: 2, dz: T + " - 0.06" }, espelha: "x", material: K.mad, visivel: M }),
q("quadro_corda", "Corda trançada do braço", [["0", "0", "0"], ["0", "Topo_braco - Vao_livre - 0.085", "0"]], "0.005", { x: S + "/2 - 0.036", y: "Vao_livre + 0.06", z: "0.07", repete: [{ n: 2, dx: "0.012", dz: "(" + T + " - 0.14)/(2*arred(" + T + "*16) - 1)" }, { n: "arred(" + T + "*16)", dz: "2*(" + T + " - 0.14)/(2*arred(" + T + "*16) - 1)" }], espelha: "x", material: h, visivel: "Estilo_braco = \"corda\"" }));
P.push(
j("costas", "Estrutura do encosto", "corpo", { dx: "Vao_interno + 0.004", dy: "se(Encosto_fixo; " + K.H + " - 0.01; " + K.H + " - 0.07) - Vao_livre - 0.02", dz: "se(Encosto_fixo; 0.09; Estrutura_encosto)", canto: "0.025", y: "Vao_livre + 0.02", z: "se(Encosto_fixo; 0.045; Estrutura_encosto/2)", material: K.tec }),
j("encosto", "Almofadas do encosto", "encosto", u({ cheia: 1, dx: "Modulo - 0.001", altura: K.H + " - Topo_assento + 0.03", espessura: "Espuma_encosto", inclina: 9, canto: "0.05", coroa: "0.05", coroaB: "0.02", barriga: "0.011", semente: 2, leve: 1, x: "-Vao_interno/2 + Modulo/2", y: "Topo_assento - 0.03", z: "Estrutura_encosto - 0.012", repete: { n: "Lugares_util", dx: "Modulo" }, material: K.tec, visivel: "nao(Encosto_fixo)" })),
j("encosto_fixo", "Encosto inteiriço", "encosto", u({ dx: "Vao_interno", altura: K.H + " - Topo_base", espessura: "Estrutura_encosto + 0.04", inclina: 5, canto: "0.05", coroa: "0.02", leve: 1, y: "Topo_base", z: "0.035", material: K.tec, visivel: "Estilo_encosto = \"fixo\"" })),
j("encosto_relevo", "Painel do encosto com relevo", "painel", { dx: "Vao_interno", dy: K.H + " - Topo_base - 0.02", espessura: "Estrutura_encosto + 0.01", padrao: "@Estilo_encosto", passo: "se(Estilo_encosto = \"canelado\"; 0.085; se(Estilo_encosto = \"capitone\"; 0.15; 0.22))", y: "Topo_base + 0.02", z: "0.06", material: K.tec, visivel: "Encosto_fixo e Estilo_encosto <> \"fixo\"" }));
P.push(j("assento", "Almofadas do assento", "almofada", u({ cheia: 1, dx: W + "/" + X + " - 0.001", dy: "Espuma_assento", dz: T + " - 0.006 - Inicio_assento", canto: "0.045", coroa: "0.042", coroaB: "0.01", barriga: "0.016", barrigaL: "0.008", semente: 11, leve: 1, x: V + " - " + W + "/2 + " + W + "/" + X + "/2", y: "Topo_base", z: "(Inicio_assento + " + T + " - 0.006)/2", repete: { n: X, dx: W + "/" + X }, material: K.tec })));
if (O) P.push(j("assento_chaise", "Almofada da chaise", "almofada", u({ cheia: 1, dx: "max(0.03; Chaise_vao) - 0.001", dy: "Espuma_assento", dz: "Chaise_comprimento - 0.006 - Inicio_assento", canto: "0.045", coroa: "0.042", coroaB: "0.01", barriga: "0.016", barrigaL: "0.008", semente: 18, leve: 1, x: "Lado*(Vao_interno/2 - Chaise_vao/2)", y: "Topo_base", z: "(Inicio_assento + Chaise_comprimento - 0.006)/2", material: K.tec, visivel: "Tem_chaise" })));
var Z = "min(0.44; Vao_interno/2.6; " + K.H + " - Topo_assento)", _ = "Inicio_assento + Espuma_encosto + 0.05";
P.push(j("decoracao", "Almofadas de decoração", "travesseiro", { dx: Z, dy: Z, semente: 1, giroX: -15, y: "Topo_assento - 0.014", em: [0, 1, 2, 3].map(function (ca) { var da = ca % 2 ? 1 : -1, ea = Math.floor(ca / 2); return { x: da + "*(Vao_interno/2 - " + Z + "/2 - " + e(0.03 + ea * 0.2) + ")", z: _ + " + " + e(ea * 0.07), rot: da * -9, quando: K.nalm + " > " + ca }; }), material: K.alm, visivel: K.nalm + " > 0" }));
var $ = [["pes", "Pés", ["pe_conico", "pe_conico_sapata", "pe_chapa", "pe_palito", "pe_palito_sapata", "pe_bloco", "pe_bloco_sapata", "treno_base", "treno_montante", "saia_comprida", "saia_lateral", "pe_saia"], "Parafusados na base pela chapa", "#8a5a2b"],
["quadro", "Quadros laterais de madeira", ["quadro_montante", "quadro_sapata", "quadro_braco", "quadro_travessa", "quadro_cavilha", "quadro_corda"], "Cavilhados e colados; travessa parafusada na base", "#b5803a"],
["base", "Base", ["base", "base_madeira", "base_chaise"], "Estrutura única com o encosto", "#4f81bd"], ["bracos", "Braços", ["braco", "braco_chaise", "botao_rolo"], "Parafusados na lateral da base, por dentro", "#9bbb59"],
["costas", "Encosto", ["costas", "encosto_fixo", "encosto_relevo"], "Estrutura única com a base", "#8064a2"], ["assento", "Almofadas do assento", ["assento", "assento_chaise"], "Soltas, apoiadas na base", "#f79646"],
["encosto", "Almofadas do encosto", ["encosto"], "Soltas, apoiadas nas costas", "#c0504d"], ["decoracao", "Almofadas de decoração", ["decoracao"], "Soltas", "#31859b"]];
var aa = R, ba = null;
if (K.puff) { ba = K.puff; aa.push(k("Puff_altura", "0.42", "Do puff que acompanha o sofá")); P.push(
n("puff_pes", "Pés do puff", "0.06", "0.052", "0.06", { borda: "0.002", canto: "0.006", x: "(" + ba.L + ")/2 - 0.06", z: "0.06 - (" + ba.D + ")/2", repete: { n: 2, dz: ba.D + " - 0.12" }, espelha: "x", em: [{ z: ba.z }], material: K.mad, visivel: ba.quando }),
j("puff_caixa", "Caixa do puff", "corpo", { dx: ba.L + " - 0.008", dy: "0.266", dz: ba.D + " - 0.008", canto: "0.025", y: "0.05", z: ba.z, material: K.tec, visivel: ba.quando }),
j("puff_tampo", "Tampo do puff", "almofada", u({ dx: ba.L, dy: "0.1", dz: ba.D, canto: "0.035", coroa: "0.035", coroaB: "0.003", semente: 3, leve: 1, y: "0.32", z: ba.z, material: K.tec, visivel: ba.quando }))); $.push(["puff", "Puff", ["puff_pes", "puff_caixa", "puff_tampo"], "Solto, à frente do sofá", "#7f7f7f"]); }
return { calc: aa, solidos: P, ficha: w(P, $, {
faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], K.tec], ["lado", "Lado do braço", "vista", "braco", [1, 0, 0], K.tec], ["tras", "Costas", "parede", "costas", [0, 0, -1], K.tec], ["piso", "Pés", "apoio", "pe_conico_sapata", [0, -1, 0]]],
ligacoes: [["pes", "piso", "apoio"], ["pes", "base", "parafuso"], ["bracos", "base", "parafuso"], ["costas", "base", "engaste"], ["assento", "base", "apoio"], ["encosto", "costas", "apoio"]],
uso: { x0: "-" + S + "/2", x1: S + "/2", z0: K.Dt || K.D, z1: (K.Dt || K.D) + " + 0.6" } }) };
}
var z = {
abraco: [[[0,0,3.1],[7.6,0,4.3],[14.5,0,7.7],[20.3,0,13],[24.3,0,19.9],[26.3,0,27.7],[26.1,0,35.7]],[[0,25,1.5],[8,24.7,2.8],[15.3,23.8,6.4],[21.4,22,12],[25.6,19.3,19.3],[27.7,15.6,27.5],[27.5,11,36]],[[0,50,0],[8.4,49.5,1.3],[16.2,47.5,5.1],[22.5,43.9,11],[27,38.5,18.7],[29.2,31.3,27.3],[29,22,36.3]]],
conchaAssento: [[[0,11.9,51.8],[16.4,13.2,51.4],[32.9,16.6,49.1]],[[0,8.9,38.9],[18.1,10.5,38.5],[36.3,14.9,36.7]],[[0,6,26],[18.3,7.5,25.7],[36.5,12.2,24.6]],[[0,3,13.1],[18.1,4.5,12.8],[36.3,9.3,12.5]],[[0,0,0.2],[16.4,1.3,0],[32.9,5.4,0.6]]],
conchaEncosto: [[[0,0,11],[15.8,0.5,12],[31.5,2.7,15]],[[0,6.2,8.2],[17.4,6.8,9.6],[34.8,8.9,13.4]],[[0,12.3,5.5],[17.5,12.9,6.8],[35,14.7,10.9]],[[0,18.5,2.7],[17.4,19.1,4.1],[34.8,20.5,8.2]],[[0,24.7,0],[15.8,25.1,1.1],[31.5,25.9,4.7]]],
moldAssento: [[[0,0,51],[12,0.3,51],[24.9,1.4,51]],[[0,3.9,44.6],[12.5,4.2,44.6],[25.6,5.3,44.6]],[[0,3.3,38.3],[12.7,3.6,38.3],[26.1,4.7,38.3]],[[0,1.8,25.5],[12.9,2.1,25.5],[26.5,3.2,25.5]],[[0,0.8,12.8],[12.7,1.1,12.8],[26.1,2.2,12.8]],[[0,0.5,0],[12,0.8,0],[24.9,1.9,0]]],
moldEncosto: [[[0,0,10],[11.7,0.4,11.3],[23.4,3,15]],[[0,5.9,7.5],[12.8,6.1,8.8],[25.7,7.4,12.5]],[[0,11.8,5],[13,11.8,6.3],[26,11.8,10]],[[0,17.6,2.5],[12.8,17.4,3.8],[25.7,16.1,7.5]],[[0,23.5,0],[11.7,23.1,1.3],[23.4,20.5,5]]],
borboleta: [[[0,12,75.2],[9.1,13.9,75],[18.1,18.2,74.6],[27.2,24.3,74],[36.3,32,73.2]],[[0,7.4,63.9],[7.7,9.8,63.7],[15.5,15.2,63.3],[23.2,22.9,62.7],[31,32.7,61.9]],[[0,3.5,54.2],[6.6,6.4,54],[13.3,12.9,53.6],[19.9,22.2,53],[26.6,34,52.2]],[[0,0.9,44.9],[5.9,4.3,44.7],[11.8,11.8,44.3],[17.7,22.6,43.7],[23.6,36.3,42.9]],[[0,0,36],[5.6,3.8,35.8],[11.1,12.3,35.4],[16.7,24.6,34.7],[22.3,40.1,34]],[[0,11.2,27.2],[5.7,14.4,27.1],[11.3,21.7,26.6],[17,32.2,26],[22.7,45.4,25.2]],[[0,24.8,18.7],[6.2,27.4,18.5],[12.3,33.2,18.1],[18.5,41.5,17.5],[24.6,52.1,16.7]],[[0,39.5,10.3],[6.9,41.4,10.1],[13.8,45.8,9.7],[20.8,52,9.1],[27.7,59.8,8.3]],[[0,55,2],[7.8,56.3,1.8],[15.6,59.1,1.4],[23.4,63.1,0.8],[31.2,68.2,0]]],
bracoEsculpido: [[[-3.2,0.9,70],[0,1.2,70],[3.2,0.9,70]],[[-3,0,52],[0,0.3,52],[3,0,52]],[[-2.7,0,35],[0,0.3,35],[2.7,0,35]],[[-2.4,0.9,17],[0,1.2,17],[2.4,0.9,17]],[[-2.1,2.4,0],[0,2.6,0],[2.1,2.4,0]]],
longaAssento: [[[0,3.2,39],[12.5,3.5,39],[25,4.5,39]],[[0,5.2,31],[12.5,5.6,31],[25,6.6,31]],[[0,3.4,20],[12.5,3.8,20],[25,5,20]],[[0,1.8,10],[12.5,2.1,10],[25,3.1,10]],[[0,0.6,0],[12.5,0.6,0],[25,0.6,0]]],
longaDorso: [[[0,0,8.5],[12.5,0,9.4],[25,0,12]],[[0,8.1,5],[12.5,8.1,5.8],[25,7.4,8.5]],[[0,16.2,2.3],[12.3,16.1,3.1],[24.7,14.7,5.8]],[[0,24.3,0.7],[12,24.2,1.6],[23.9,22.1,4.2]],[[0,32.4,0],[11.3,32.2,0.9],[22.5,29.4,3.5]]]
};
function A(K, L, M, N, O, P, Q, R) { R.rede = z[M]; R.dx = N; R.dy = O; R.dz = P; R.espessura = Q; if (M !== "bracoEsculpido") R.simetrico = 1; return j(K, L, "concha", R); }
function B(K) {
var L = K.W, M = K.D, N = K.H, O = K.est, P = "Topo_assento", Q = "-" + M + "/2", R = M + "/2", S, T;
function U(oa) { return O + " = \"" + oa + "\""; }
var V = O + " = \"estofada\" ou " + O + " = \"\"", W = V + " ou " + U("clube"), X = U("clube"), Y = U("escandinava"), Z = U("corda"), _ = Y + " ou " + Z, $ = U("giratoria"), aa = U("lounge"), ba = U("moldada"), ca = U("borboleta");
var da = [k("Topo_assento", K.hs, "Do piso ao topo da almofada do assento"), k("Topo_braco", "se(Altura_braco > 0; Altura_braco; Topo_assento + 0.14)", "Do piso ao topo do braço"),
k("Braco_util", "se(" + X + "; max(0.14; min(" + L + "*0.19; 0.2)); max(0.09; min(" + L + "*0.16; 0.15)))", "Largura do braço estofado"), k("Vao_livre", "se(" + X + "; 0.075; max(0.03; min(0.17; Topo_assento - 0.25)))", "Altura dos pés"), k("Vao_interno", L + " - 2*Braco_util", "Entre os braços"),
k("Espuma_assento", "max(0.12; min(Topo_assento - Vao_livre - 0.09; 0.17))", "Espessura da almofada do assento"), k("Topo_base", "Topo_assento - Espuma_assento", "Do piso ao apoio da almofada")];
var ea = [{ x: "-(" + L + "/2 - 0.08)", z: Q + " + 0.08", rot: 135 }, { x: L + "/2 - 0.08", z: Q + " + 0.08", rot: 45 }, { x: "-(" + L + "/2 - 0.08)", z: R + " - 0.08", rot: -135 }, { x: L + "/2 - 0.08", z: R + " - 0.08", rot: -45 }];
S = t(ea, { est: K.epe || "", h: "Vao_livre", mad: K.mad, vis: V });
S.push(n("pe_clube", "Pés em bloco", "0.07", "Vao_livre + 0.002", "0.07", { canto: "0.006", em: ea, material: "madeira escura", visivel: X }),
j("base", "Base estofada", "corpo", { dx: "Vao_interno + 0.01", dy: "Topo_base - Vao_livre", dz: M + " - 0.014", y: "Vao_livre", z: "-0.004", material: K.tec, visivel: W }),
j("braco", "Braços", "braco", u({ dx: "Braco_util", altura: "Topo_braco - Vao_livre", dz: M, rolo: X, borda: "0.016", x: L + "/2 - Braco_util/2", y: "Vao_livre", espelha: "x", material: K.tec, visivel: W })),
j("costas", "Estrutura do encosto", "corpo", { dx: "Vao_interno + 0.004", dy: N + " - 0.06 - Vao_livre - 0.02", dz: "0.1", canto: "0.03", y: "Vao_livre + 0.02", z: Q + " + 0.05", material: K.tec, visivel: W }),
j("encosto", "Almofada do encosto", "encosto", u({ dx: "Vao_interno - 0.006", altura: N + " - Topo_assento + 0.03", espessura: "se(" + X + "; 0.19; 0.15)", inclina: 10, canto: "se(" + X + "; 0.08; 0.055)", coroa: "0.045", coroaB: "0.02", semente: 2, y: "Topo_assento - 0.03", z: Q + " + 0.088", material: K.tec, visivel: W })),
j("assento", "Almofada do assento", "almofada", u({ dx: "Vao_interno - 0.006", dy: "Espuma_assento", dz: M + " - 0.106", canto: "0.035", coroa: "0.034", coroaB: "0.004", semente: 9, y: "Topo_base", z: "0.046", material: K.tec, visivel: W })));
var fa = []; for (T = 0; T < 14; T++) { var ga = (-30 + 240 * T / 13) * i; fa.push({ x: L + "/2 - Braco_util/2 + (Braco_util/2 - 0.016)*(" + e(Math.cos(ga)) + ")", y: "Topo_braco - Braco_util/2 + (Braco_util/2 - 0.016)*(" + e(Math.sin(ga)) + ")", z: R + " - 0.007" }); }
S.push(j("tachas", "Tachas de latão do braço", "revolucao", { perfil: [["0.0055", "0"], ["0.004", "0.003"]], segmentos: 8, giroX: 90, em: fa, espelha: "x", material: "latão", visivel: X }));
var ha = L + "/2 - 0.038", ia = "(" + L + " - 0.125)";
S.push(
p("perna_frente", "Pernas da frente", [["0.004", "0", "0.015", "0.014"], ["Topo_assento - 0.1", "0", "0", "0.021"], ["Topo_braco - 0.016", "0", "-0.005", "0.016"]], { x: ha, z: R + " - 0.045", espelha: "x", material: K.mad, visivel: _ }),
p("perna_tras", "Pernas de trás e montantes do encosto", [["0.004", "0", "0", "0.014"], ["Topo_assento - 0.1", "0", "0.03", "0.021"], ["Topo_braco", "0", "-0.01", "0.019"], [N + " - 0.014", "-0.01", "-0.124", "0.013"]], { x: ha, z: Q + " + 0.14", espelha: "x", material: K.mad, visivel: _ }),
o("perna_sapata", "Sapatas", "0.0135", "0.005", { em: [{ x: ha, z: R + " - 0.03" }, { x: ha, z: Q + " + 0.14" }], espelha: "x", material: g, visivel: _ }),
A("braco_madeira", "Braços esculpidos", "bracoEsculpido", "0.064", "0.046", M + " - 0.13", "0.024", { macia: 1, nu: 4, nv: 12, x: L + "/2 - 0.032", y: "Topo_braco - 0.036", z: "0.065", espelha: "x", material: K.mad, visivel: _ }),
n("travessa_lado", "Travessas laterais", "0.026", "0.05", M + " - 0.24", { borda: "0.006", x: ha, y: "Topo_assento - 0.155", z: "0.02", espelha: "x", material: K.mad, visivel: _ }),
n("travessa_frente", "Travessas da frente e de trás", L + " - 0.09", "0.05", "0.026", { borda: "0.006", y: "Topo_assento - 0.15", z: R + " - 0.045", repete: { n: 2, dz: "0.215 - " + M }, material: K.mad, visivel: _ }),
q("travessa_topo", "Travessa do topo do encosto", [["-(" + L + "/2 - 0.045)", "0", "0"], [L + "/2 - 0.045", "0", "0"]], "0.014", { y: N + " - 0.014", z: Q + " + 0.014", material: K.mad, visivel: _ }),
q("travessa_encosto", "Travessas do encosto", [["-(" + ha + ")", "0", "0"], [ha, "0", "0"]], "0.012", { y: "Topo_assento + (" + N + " - 0.05 - Topo_assento)*0.34", z: Q + " + 0.109", repete: { n: 2, dy: "(" + N + " - 0.05 - Topo_assento)*0.32", dz: "-0.038" }, material: K.mad, visivel: Y }),
q("cordas", "Cordas do encosto", [["0", "Topo_assento - 0.11", Q + " + 0.17"], ["0", "(Topo_assento + " + N + ")/2", Q + " + 0.09"], ["0", N + " - 0.012", Q + " + 0.02"]], "0.0045", { curva: "0.3", x: "-" + ia + "/2", repete: { n: "arred(" + ia + "/0.022) + 1", dx: ia + "/arred(" + ia + "/0.022)" }, material: h, visivel: Z }),
j("assento_solto", "Almofada solta do assento", "almofada", u({ dx: ia, dy: "0.115", dz: M + " - 0.27", canto: "0.04", coroa: "0.028", semente: 4, y: "Topo_assento - 0.115", z: "0.05", material: K.tec, visivel: _ })),
j("encosto_solto", "Almofada solta do encosto", "encosto", u({ dx: ia + " - 0.01", altura: N + " - Topo_assento - 0.01", espessura: "0.105", inclina: 15, canto: "0.045", coroa: "0.03", semente: 5, y: "Topo_assento - 0.02", z: Q + " + 0.165", material: K.tec, visivel: Y })),
j("encosto_rolinho", "Almofada de apoio das costas", "travesseiro", { dx: "min(0.5; " + ia + ")", dy: "0.3", semente: 3, giroX: -16, y: "Topo_assento - 0.028", z: Q + " + 0.203", material: K.tec, visivel: Z }));
S.push(
q("giro_perna", "Pernas da base giratória", [["0", "Topo_assento - 0.2", "0"], ["(" + L + "/2 - 0.013)*0.55", "0.09", "(" + M + "/2 - 0.013)*0.55"], [L + "/2 - 0.013", "0.018", M + "/2 - 0.013"]], "0.017", { curva: "0.1", afina: 0.65, espelha: "xz", material: K.mad, visivel: $ }),
o("giro_sapata", "Sapatas", "0.013", "0.02", { x: L + "/2 - 0.013", z: M + "/2 - 0.013", espelha: "xz", material: g, visivel: $ }),
o("giro_eixo", "Eixo giratório", "0.032", "0.105", { y: "Topo_assento - 0.24", material: f, visivel: $ }), o("giro_prato", "Prato do giro", "0.1", "0.007", { y: "Topo_assento - 0.142", material: f, visivel: $ }),
j("giro_assento", "Almofada do assento", "almofada", u({ dx: L + " - 0.12", dy: "0.135", dz: M + " - 0.1", canto: "min(" + L + "; " + M + ")*0.36", coroa: "0.035", semente: 3, y: "Topo_assento - 0.135", z: "0.02", material: K.tec, visivel: $ })),
A("giro_concha", "Concha do encosto e dos braços", "abraco", L, N + " - Topo_assento + 0.12", "(" + M + "/2 - 0.028)*1.17 + 0.045", "0.056", { macia: 1, nu: 26, nv: 8, vivoR: "0.005", y: "Topo_assento - 0.12", z: Q + " + ((" + M + "/2 - 0.028)*1.17 + 0.045)/2", material: K.tec, pano: 1, visivel: $ }));
var ja = L + "*0.87";
function ka(oa, pa, qa, ra, sa, ta, ua, va) { return [A(oa, pa + ": compensado curvado", qa, ra, sa, ta, "0.011", { nu: 12, nv: 8, y: ua, z: va, material: K.mad, visivel: aa }), A(oa + "_couro", pa + ": almofada", qa, ra + " - 0.05", sa + (qa === "conchaAssento" ? " + 0.05" : " - 0.02"), ta + (qa === "conchaAssento" ? " - 0.03" : " + 0.035"), "0.09", { macia: 1, nu: 14, nv: 10, vivoR: 0, y: ua + (qa === "conchaAssento" ? " + 0.022" : " + 0.01"), z: va + (qa === "conchaAssento" ? " + 0.012" : " + 0.058"), material: K.tec, pano: 1, visivel: aa })]; }
S = S.concat(ka("lounge_assento", "Assento", "conchaAssento", ja, "0.175", M + "*0.62", "Topo_assento - 0.215", R + " - " + M + "*0.31"), ka("lounge_encosto", "Encosto", "conchaEncosto", ja + "*0.97", "0.265", "0.155", "Topo_assento - 0.03", Q + " + 0.2"), ka("lounge_cabeca", "Cabeceira", "conchaEncosto", ja + "*0.93", "0.245", "0.155", N + " - 0.245", Q + " + 0.0775"));
var la = [0, 1, 2, 3, 4].map(function (oa) { return { rot: -(90 + 72 * oa) }; });
S.push(
j("lounge_braco", "Apoios de braço", "almofada", u({ dx: "0.1", dy: "0.05", dz: "0.34", canto: "0.045", coroa: "0.012", semente: 7, leve: 1, x: L + "/2 - 0.05", y: "Topo_assento + 0.04", z: "0.03", espelha: "x", material: K.tec, visivel: aa })),
q("lounge_suporte", "Suportes do apoio de braço", [[L + "/2 - 0.05", "Topo_assento + 0.045", "0.05"], [L + "/2 - 0.045", "Topo_assento - 0.05", "0.03"], [ja + "*0.36", "Topo_assento - 0.13", "0.05"]], "0.011", { curva: "0.05", espelha: "x", material: f, visivel: aa }),
q("lounge_haste", "Hastes entre o encosto e a cabeceira", [[ja + "*0.2", "Topo_assento - 0.03", Q + " + 0.2"], [ja + "*0.2", "Topo_assento + 0.1", Q + " + 0.11"], [ja + "*0.2", N + " - 0.13", Q + " + 0.035"]], "0.009", { curva: "0.08", espelha: "x", material: f, visivel: aa }),
q("lounge_pe", "Base de cinco pés", [["0", "0.07", "0"], ["min(" + L + "; " + M + ")*0.2", "0.045", "0"], ["min(" + L + "; " + M + ")*0.4", "0.024", "0"]], "0.02", { curva: "0.1", afina: 0.55, em: la, material: f, visivel: aa }),
o("lounge_sapata", "Sapatas", "0.014", "0.016", { x: "min(" + L + "; " + M + ")*0.4 - 0.012", repete: { n: 1 }, em: la, material: g, visivel: aa }),
o("lounge_coluna", "Coluna giratória", "0.026", "Topo_assento - 0.24", { y: "0.05", material: f, visivel: aa }), o("lounge_prato", "Prato sob o assento", "0.11", "0.012", { y: "Topo_assento - 0.2", material: f, visivel: aa }));
var ma = L + "/2 - 0.02", na = "(Topo_assento + 0.06 + (" + N + " - Topo_assento - 0.06)*0.45)";
S.push(
q("mold_quadro", "Quadros laterais", [["0", "0.012", R + " - 0.018"], ["0", "Topo_assento - 0.085", R + " - 0.1"], ["0", "Topo_assento - 0.11", Q + " + 0.2"], ["0", N + " - 0.1", Q + " + 0.04"]], "0.018", { curva: "0.05", afina: 0.72, x: ma, espelha: "x", material: K.mad, visivel: ba }),
p("mold_perna", "Pernas de trás", [["0.004", "0", Q + " + 0.06", "0.014"], ["Topo_assento - 0.1", "0", Q + " + 0.19", "0.018"]], { x: ma, espelha: "x", material: K.mad, visivel: ba }),
o("mold_sapata", "Sapatas", "0.016", "0.014", { em: [{ x: ma, z: R + " - 0.018" }, { x: ma, z: Q + " + 0.06" }], espelha: "x", material: g, visivel: ba }),
q("mold_travessa", "Travessas", [["-(" + ma + ")", "0", "0"], [ma, "0", "0"]], "0.013", { y: "Topo_assento - 0.095", z: R + " - 0.13", repete: { n: 2, dz: "0.33 - " + M }, material: K.mad, visivel: ba }),
A("mold_assento", "Assento de compensado moldado", "moldAssento", L + " - 0.045", "0.065", M + " - 0.16", "0.012", { nu: 14, nv: 14, y: "Topo_assento - 0.065", z: "0.07", material: K.tec, visivel: ba }),
A("mold_encosto", "Encosto de compensado moldado", "moldEncosto", L, N + " - Topo_assento - 0.06", "0.16", "0.012", { nu: 14, nv: 8, y: "Topo_assento + 0.06", z: Q + " + 0.08", material: K.tec, visivel: ba }),
q("mold_coxim", "Coxins de borracha do encosto", [["-0.004", "0", Q + " + 0.2 - 0.16*(" + na + " - Topo_assento + 0.11)/(" + N + " - Topo_assento + 0.01)"], ["-0.03", "0", Q + " + 0.1"]], "0.011", { x: ma, y: na, espelha: "x", material: g, visivel: ba }),
j("mold_parafuso", "Parafusos aparentes do encosto", "revolucao", { perfil: [["0.007", "0"], ["0.005", "0.003"]], segmentos: 10, giroX: 90, x: L + "/2 - 0.05", y: "Topo_assento + 0.06 + (" + N + " - Topo_assento - 0.06)*0.45", z: Q + " + 0.105", espelha: "x", material: "inox", visivel: ba }));
S.push(
q("borb_frente", "Vergalhão das pontas da frente", [["-(" + L + "/2 - 0.02)", "Topo_assento + 0.16", R + " - 0.02"], ["-" + L + "*0.3", "0.007", Q + " + 0.1"], [L + "*0.3", "0.007", Q + " + 0.1"], [L + "/2 - 0.02", "Topo_assento + 0.16", R + " - 0.02"]], "0.007", { curva: "0.03", material: K.mad, visivel: ca }),
q("borb_tras", "Vergalhão das pontas de trás", [["-(" + L + "/2 - 0.03)*0.86", N + " - 0.03", Q + " + 0.024"], ["-" + L + "*0.3", "0.007", R + " - 0.06"], [L + "*0.3", "0.007", R + " - 0.06"], ["(" + L + "/2 - 0.03)*0.86", N + " - 0.03", Q + " + 0.024"]], "0.007", { curva: "0.03", material: K.mad, visivel: ca }),
A("borb_couro", "Couro pendurado", "borboleta", L, N + " - Topo_assento + 0.15", M, "0.005", { nu: 16, nv: 18, y: "Topo_assento - 0.15", material: K.tec, pano: 1, visivel: ca }));
return { calc: da, solidos: S, ficha: w(S, [
["pes", "Pés", ["pe_conico", "pe_conico_sapata", "pe_chapa", "pe_palito", "pe_palito_sapata", "pe_bloco", "pe_bloco_sapata", "pe_clube"], "Parafusados na base pela chapa", "#8a5a2b"], ["base", "Base", ["base"], "Estrutura única com o encosto", "#4f81bd"],
["bracos", "Braços", ["braco", "tachas"], "Parafusados na base, por dentro", "#9bbb59"], ["costas", "Encosto", ["costas"], "Estrutura única com a base", "#8064a2"], ["almofadas", "Almofadas", ["assento", "encosto", "assento_solto", "encosto_solto", "encosto_rolinho", "giro_assento"], "Soltas; na giratória, presa à concha", "#f79646"],
["quadro", "Quadro de madeira", ["perna_frente", "perna_tras", "perna_sapata", "braco_madeira", "travessa_lado", "travessa_frente", "travessa_topo", "travessa_encosto", "cordas", "mold_quadro", "mold_perna", "mold_sapata", "mold_travessa"], "Encaixe de espiga colado", "#b5803a"],
["giro", "Base giratória", ["giro_perna", "giro_sapata", "giro_eixo", "giro_prato", "lounge_pe", "lounge_sapata", "lounge_coluna", "lounge_prato"], "Prato parafusado sob o assento", "#595959"], ["concha", "Conchas", ["giro_concha", "lounge_assento", "lounge_encosto", "lounge_cabeca", "lounge_haste", "mold_assento", "mold_encosto", "mold_coxim", "mold_parafuso"], "Parafusadas na base, no quadro ou nas hastes", "#c0504d"],
["couro", "Almofadas das conchas e apoios", ["lounge_assento_couro", "lounge_encosto_couro", "lounge_cabeca_couro", "lounge_braco", "lounge_suporte"], "Presas por dentro das conchas", "#31859b"], ["vergalhao", "Quadro de vergalhão e couro", ["borb_frente", "borb_tras", "borb_couro"], "O couro veste as quatro pontas do quadro", "#7f7f7f"]], {
faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], K.tec], ["lado", "Lado do braço", "vista", "braco", [1, 0, 0], K.tec], ["tras", "Costas", "vista", "costas", [0, 0, -1], K.tec], ["piso", "Pés", "apoio", "pe_conico_sapata", [0, -1, 0]]],
ligacoes: [["pes", "piso", "apoio"], ["pes", "base", "parafuso"], ["bracos", "base", "parafuso"], ["costas", "base", "engaste"], ["almofadas", "base", "apoio"], ["quadro", "piso", "apoio"], ["giro", "piso", "apoio"], ["concha", "giro", "parafuso"]],
uso: { x0: "-" + L + "/2", x1: L + "/2", z0: R, z1: R + " + 0.6" } }) };
}
function C(K) {
var L = K.W, M = K.D, N = K.H, O = [], P, Q = [], R = [];
var S = [k("Topo_assento", K.hs, "Do piso ao topo da almofada do assento"), k("Braco_util", K.br, "Largura de cada braço"), k("Vao_interno", L + " - 2*Braco_util", "Entre os braços"), k("Lugares_util", K.n, "Assentos", "numero"), k("Modulo", "Vao_interno/Lugares_util", "Largura de cada assento"),
k("Fundo_fechado", "se(" + M + " > 1.05; 1; " + M + ")", "Profundidade com o assento recolhido"), k("Ficha_aberta", "se(" + M + " > Fundo_fechado + 0.05; 1; 0)", "1 = a profundidade da ficha é a do sofá aberto", "numero"), k("Curso", "se(Ficha_aberta; " + M + " - Fundo_fechado; 0.3)", "Quanto o assento corre"),
k("Topo_braco", "se(Altura_braco > 0; Altura_braco; min(Topo_assento + 0.19; " + N + " - 0.14))", "Do piso ao topo do braço"), k("Topo_base", "Topo_assento - 0.2", "Do piso ao apoio do assento"), k("Meio_encosto", "Topo_assento + (" + N + " - Topo_assento)*0.56", "Onde começa o apoio de cabeça")];
var T = "Fundo_fechado";
O.push(n("pes", "Pés", "0.07", "0.055", "0.07", { borda: "0.002", canto: "0.006", em: [["-(" + L + "/2 - 0.08)", "0.1"], [L + "/2 - 0.08", "0.1"], ["-(" + L + "/2 - 0.08)", T + " - 0.1"], [L + "/2 - 0.08", T + " - 0.1"], ["0", "0.1"]].map(function (V) { return { x: V[0], z: V[1] }; }), material: g }),
j("base", "Base estofada", "corpo", { dx: "Vao_interno + 0.01", dy: "Topo_base - 0.08", dz: T + " - 0.05", y: "0.05", z: T + "/2 - 0.02", material: K.tec }),
j("braco", "Braços", "braco", u({ dx: "Braco_util", altura: "Topo_braco - 0.1", dz: T, leve: 1, borda: "0.016", canto: "0.02", x: L + "/2 - Braco_util/2", y: "0.05", z: T + "/2", espelha: "x", material: K.tec })),
j("braco_almofada", "Almofadões dos braços", "almofada", u({ dx: "Braco_util", dy: "0.085", dz: T, canto: "0.045", coroa: "0.035", coroaB: "0.004", barriga: "0.01", semente: 6, leve: 1, x: L + "/2 - Braco_util/2", y: "Topo_braco - 0.085", z: T + "/2", espelha: "x", material: K.tec })),
j("costas", "Estrutura do encosto", "corpo", { dx: "Vao_interno + 0.004", dy: N + " - 0.17", dz: "0.16", canto: "0.03", y: "0.07", z: "0.08", material: K.tec }),
j("encosto", "Almofadas do encosto", "encosto", u({ dx: "Modulo - 0.006", altura: "Meio_encosto - Topo_assento + 0.06", espessura: "0.21", inclina: 9, canto: "0.06", coroa: "0.055", coroaB: "0.02", barriga: "0.014", semente: 2, leve: 1, x: "-Vao_interno/2 + Modulo/2", y: "Topo_assento - 0.03", z: "0.145", repete: { n: "Lugares_util", dx: "Modulo" }, material: K.tec })),
j("cabeca", "Apoios de cabeça", "encosto", u({ dx: "Modulo - 0.006", altura: N + " - Meio_encosto - 0.005", espessura: "0.22", inclina: 14, canto: "0.07", coroa: "0.05", coroaB: "0.03", barriga: "0.016", semente: 6, leve: 1, x: "-Vao_interno/2 + Modulo/2", y: "Meio_encosto + 0.005", z: "0.085", repete: { n: "Lugares_util", dx: "Modulo" }, material: K.tec })));
for (P = 1; P <= 4; P++) { R = "-Vao_interno/2 + Modulo*" + (P - 0.5); var U = "Lugares_util >= " + P;
O.push(j("assento" + P, "Assento " + P, "almofada", u({ dx: "Modulo - 0.006", dy: "0.2", dz: T + " - 0.26", canto: "0.05", coroa: "0.05", coroaB: "0.006", barriga: "0.014", semente: 10 + P, leve: 1, x: R, y: "Topo_base", z: T + "/2 + 0.121", material: K.tec, visivel: U })),
n("corredica" + P, "Quadro da corrediça " + P, "Modulo - 0.06", "0.02", T + " - 0.32", { x: R, y: "Topo_base - 0.022", z: T + "/2 + 0.12", material: f, visivel: U }));
Q.push({ id: "assento" + P, nome: "Assento " + P, tipo: "gaveta", solidos: ["assento" + P, "corredica" + P], vetor: { x: "0", y: "0", z: "1" }, curso: "Curso" }); }
O.push(j("apoio_pes", "Apoio dos pés (a ficha dá a medida aberta)", "almofada", u({ dx: "Modulo - 0.008", dy: "0.15", dz: "max(0.05; " + M + " - " + T + ")", canto: "min(0.04; max(0.05; " + M + " - " + T + ")/3)", coroa: "0.035", semente: 21, leve: 1, x: "-Vao_interno/2 + Modulo/2", y: "Topo_base + 0.03", z: "(" + T + " + " + M + ")/2", repete: { n: "Lugares_util", dx: "Modulo" }, material: K.tec, visivel: "Ficha_aberta" })),
o("apoio_perna", "Pernas do apoio dos pés", "0.014", "Topo_base + 0.035", { x: "Vao_interno/2 - 0.12", z: M + " - 0.1", espelha: "x", material: f, visivel: "Ficha_aberta" }));
return { calc: S, solidos: O, partesMoveis: Q, ficha: w(O, [["pes", "Pés", ["pes"], "Parafusados na base", "#8a5a2b"], ["base", "Base", ["base"], "Estrutura única com o encosto", "#4f81bd"], ["bracos", "Braços", ["braco", "braco_almofada"], "Parafusados na base; almofadão costurado no braço", "#9bbb59"],
["costas", "Encosto", ["costas", "encosto", "cabeca"], "Estrutura única com a base; apoio de cabeça em catraca", "#8064a2"], ["assentos", "Assentos que correm", ["assento1", "assento2", "assento3", "assento4"], "Sobre o quadro da corrediça", "#f79646"], ["corredicas", "Corrediças", ["corredica1", "corredica2", "corredica3", "corredica4"], "Parafusadas na base", "#595959"], ["apoio", "Apoio dos pés", ["apoio_pes", "apoio_perna"], "Articulado na frente do assento", "#31859b"]], {
faces: [["frente", "Frente do assento", "vista", "assento1", [0, 0, 1], K.tec], ["lado", "Lado do braço", "vista", "braco", [1, 0, 0], K.tec], ["tras", "Costas", "parede", "costas", [0, 0, -1], K.tec], ["piso", "Pés", "apoio", "pes", [0, -1, 0]]],
ligacoes: [["pes", "piso", "apoio"], ["bracos", "base", "parafuso"], ["costas", "base", "engaste"], ["corredicas", "base", "parafuso"], ["assentos", "corredicas", "apoio"]],
uso: { x0: "-" + L + "/2", x1: L + "/2", z0: M, z1: M + " + se(Ficha_aberta; 0.3; 0.9)" } }) };
}
function D(K) {
var L = K.W, M = K.D, N = K.H, O = K.est, P, Q = O + " = \"redondo\"", R = O + " = \"ripado\"", S = O + " = \"tabua\"", T = O + " = \"bau\"", U = O + " <> \"redondo\" e " + O + " <> \"ripado\" e " + O + " <> \"tabua\"", V = K.topo + " = \"capitone\"", W, X = [];
var Y = [k("Vao_livre", "se(" + T + "; 0.05; max(0.06; min(" + N + "*0.28; 0.17)))", "Altura dos pés"), k("Espuma_assento", "max(0.08; min(" + N + "*0.24; 0.15))", "Espessura do tampo estofado"), k("Ripas", "max(5; arred(" + M + "/0.042))", "Ripas do banco ripado", "numero")];
var Z = [{ x: "-(" + L + "/2 - 0.06)", z: "-(" + M + "/2 - 0.06)", rot: 135 }, { x: L + "/2 - 0.06", z: "-(" + M + "/2 - 0.06)", rot: 45 }, { x: "-(" + L + "/2 - 0.06)", z: M + "/2 - 0.06", rot: -135 }, { x: L + "/2 - 0.06", z: M + "/2 - 0.06", rot: -45 }];
P = t(Z, { est: K.epe, h: "Vao_livre", mad: K.mad, vis: U + " e " + O + " <> \"bau\"" });
P.push(n("pe_bau", "Pés do baú", "0.07", "Vao_livre + 0.002", "0.07", { borda: "0.002", canto: "0.006", em: Z, material: K.mad, visivel: T }),
j("caixa", "Caixa estofada", "corpo", { dx: L + " - 0.008", dy: N + " - Espuma_assento - Vao_livre - se(" + T + "; 0.004; 0)", dz: M + " - 0.008", canto: "0.025", y: "Vao_livre", material: K.tec, visivel: U }),
j("tampo", "Tampo estofado", "almofada", u({ dx: L, dy: "Espuma_assento", dz: M, exata: 1, canto: "0.035", coroa: "0.035", coroaB: "0.003", semente: 3, y: N + " - Espuma_assento", material: K.tec, visivel: r(U, "nao(" + V + ")") })),
j("tampo_base", "Base do tampo em losangos", "corpo", { dx: L, dy: "max(0.02; Espuma_assento - 0.06)", dz: M, canto: "0.03", y: N + " - Espuma_assento", material: K.tec, visivel: r(U, V) }),
j("tampo_capitone", "Tampo em losangos com botões", "painel", { dx: L, dy: M, espessura: "0.075", padrao: "capitone", passo: "0.16", giroX: -90, y: N + " - 0.075", z: M + "/2", material: K.tec, visivel: r(U, V) }));
for (W = 0; W < 12; W++) X.push({ x: L + "/2*" + e(Math.cos(W * 30 * i)), z: "-(" + M + "/2*(" + e(Math.sin(W * 30 * i)) + "))", rot: W * 30 });
P.push(j("redondo", "Corpo redondo", "almofada", { dx: L, dy: N + " - 0.03", dz: M, exata: 1, costura: "vivo", vivoR: "0.005", canto: "min(" + L + "; " + M + ")/2 - 0.001", coroa: "0.035", coroaB: "0.004", barriga: "0.012", y: "0.03", material: K.tec, visivel: Q }),
q("gomos", "Costuras dos gomos", [["-0.012", "0.05", "0"], ["-0.0032", "0.03 + (" + N + " - 0.03)*0.45", "0"], ["-0.012", N + " - 0.045", "0"]], "0.0028", { curva: "0.5", em: X, material: K.tec, pano: 1, visivel: Q }),
o("redondo_pe", "Pés do puff redondo", "0.018", "0.034", { em: [45, 135, 225, 315].map(function (_) { return { x: e(Math.cos(_ * i) * 0.33) + "*" + L, z: e(Math.sin(_ * i) * 0.33) + "*" + M }; }), material: f, visivel: Q }));
P.push(n("ripas", "Ripas", L, "0.03", M + "/Ripas*0.55", { y: N + " - 0.03", z: "-" + M + "/2 + " + M + "/Ripas*0.275", repete: { n: "Ripas", dz: M + "*(1 - 0.55/Ripas)/(Ripas - 1)" }, material: K.mad, visivel: R }),
n("ripado_travessa", "Travessas sob as ripas", "0.03", "0.036", M + " - 0.03", { borda: "0.004", x: L + "/2 - 0.22", y: N + " - 0.065", espelha: "x", material: K.mad, visivel: R }),
p("ripado_pe", "Pés", [["0", "0.03", "0", "0.013"], [N + " - 0.03", "0", "0", "0.019"]], { x: L + "/2 - 0.22", z: M + "/2 - 0.05", espelha: "xz", material: K.mad, visivel: R }),
n("ripado_trava", "Travas dos pés", "0.022", "0.03", M + " - 0.1", { borda: "0.004", x: L + "/2 - 0.2", y: N + "*0.3", espelha: "x", material: K.mad, visivel: R }));
P.push(n("tabua", "Tampo de madeira", L, "0.03", M, { borda: "0.008", canto: "0.012", y: N + " - 0.03", material: K.mad, visivel: S }),
n("tabua_travessa", "Travessas sob o tampo", "0.045", "0.036", M + " - 0.1", { borda: "0.006", x: L + "/2 - 0.16", y: N + " - 0.064", espelha: "x", material: K.mad, visivel: S }),
p("tabua_pe", "Pés torneados", [["0", "0.09", "0.055", "0.013"], [N + " - 0.03", "0", "0", "0.02"]], { x: L + "/2 - 0.16", z: M + "/2 - 0.09", espelha: "xz", material: K.mad, visivel: S }),
n("tabua_trava", "Trava comprida", L + " - 0.34", "0.032", "0.028", { borda: "0.005", y: N + " - 0.062", material: K.mad, visivel: S }));
return { calc: Y, solidos: P, ficha: w(P, [["pes", "Pés", ["pe_conico", "pe_conico_sapata", "pe_chapa", "pe_palito", "pe_palito_sapata", "pe_bloco", "pe_bloco_sapata", "pe_bau", "redondo_pe", "ripado_pe", "ripado_trava", "tabua_pe"], "Parafusados na caixa ou nas travessas", "#8a5a2b"], ["caixa", "Caixa", ["caixa", "redondo", "gomos"], "Estrutura única", "#4f81bd"],
["tampo", "Tampo", ["tampo", "tampo_base", "tampo_capitone", "ripas", "tabua"], "Parafusado por baixo; no baú, solto", "#f79646"], ["travessas", "Travessas", ["ripado_travessa", "tabua_travessa", "tabua_trava"], "Parafusadas no tampo, por baixo", "#b5803a"]], {
faces: [["topo", "Topo", "vista", "tampo", [0, 1, 0], K.tec], ["lado", "Lado", "vista", "caixa", [1, 0, 0], K.tec], ["piso", "Pés", "apoio", "pe_conico_sapata", [0, -1, 0]]], ligacoes: [["pes", "piso", "apoio"], ["pes", "caixa", "parafuso"], ["tampo", "caixa", "parafuso"]],
uso: { x0: "-" + L + "/2", x1: L + "/2", z0: M + "/2", z1: M + "/2 + 0.6" } }) };
}
function E(K) {
var L = K.W, M = K.D, N = K.H, O = K.est, P = "-" + M + "/2", Q = M + "/2", R = O + " <> \"concha\" e " + O + " <> \"inox\"", S = O + " = \"inox\"", T = O + " = \"concha\"", U = K.braco, V, W = { n: "Lugares_util", dx: "Modulo" }, X = "-(" + L + "/2 - Braco_util) + Largura_assento/2";
var Y = [k("Topo_assento", "min(" + K.hs + "; " + N + " - 0.25)", "Do piso ao topo do assento"), k("Lugares_util", K.n, "Assentos", "numero"), k("Braco_util", "se(" + U + "; 0.045; 0)", "Espaço do braço em cada ponta"), k("Largura_assento", "(" + L + " - 2*Braco_util - 0.035*(Lugares_util - 1))/Lugares_util", "De cada assento, com 35 mm de vão entre eles"), k("Modulo", "Largura_assento + 0.035", "Passo dos assentos"), k("Topo_viga", "Topo_assento - 0.07", "Do piso ao topo da viga")];
function Z(aa) { aa.repete = aa.repete ? [aa.repete, W] : W; return aa; }
var _ = L + "/2 - min(0.28; Modulo*0.5)", $ = N + " - Topo_assento - 0.046";
V = [
n("viga", "Viga de tubo oblongo", L + " - 0.1", "0.06", "0.035", { borda: "0.01", canto: "0.012", y: "Topo_viga - 0.06", material: K.mad }),
n("coluna", "Colunas", "0.06", "Topo_viga - 0.085", "0.03", { borda: "0.002", canto: "0.008", x: _, y: "0.03", espelha: "x", material: K.mad }),
q("pe", "Pés em T", [["0", "0.024", P + " + 0.03"], ["0", "0.04", "0"], ["0", "0.024", Q + " - 0.03"]], "0.014", { curva: "0.3", x: _, espelha: "x", material: K.mad }),
o("sapata", "Sapatas niveladoras", "0.017", "0.016", { x: _, z: Q + " - 0.045", espelha: "xz", material: g }),
n("chapa", "Chapas de fixação", "Largura_assento*0.42", "0.012", M + "*0.5", Z({ x: X, y: "Topo_viga - 0.005", z: "0.01", material: K.mad })),
o("parafuso", "Parafusos da chapa", "0.007", "0.005", Z({ x: X + " - 0.05", y: "Topo_viga + 0.007", z: "0.06", repete: { n: 2, dx: "0.1" }, material: "inox" })),
A("casca_assento", "Casca do assento", "longaAssento", "Largura_assento", "0.085", M + " - 0.11", "0.011", Z({ macia: 1, nu: 12, nv: 12, x: X, y: "Topo_assento - se(" + R + "; 0.135; 0.085)", z: "0.055", material: f, visivel: R })),
A("casca_dorso", "Casca do encosto", "longaDorso", "Largura_assento", $, "0.13", "0.01", Z({ macia: 1, nu: 12, nv: 10, x: X, y: "Topo_assento + 0.04", z: P + " + 0.065", material: f, visivel: R })),
j("espuma_assento", "Assentos estofados", "almofada", u({ dx: "Largura_assento", dy: "0.062", dz: M + " - 0.115", passo: "0.05", canto: "0.06", coroa: "0.022", semente: 2, leve: 1, x: X, y: "Topo_assento - 0.062", z: "0.0575", repete: W, material: K.tec, visivel: R })),
j("espuma_dorso", "Encostos estofados", "encosto", u({ dx: "Largura_assento*0.96", altura: N + " - Topo_assento - 0.05", espessura: "0.05", inclina: 9, passo: "0.05", canto: "0.06", coroa: "0.02", semente: 5, leve: 1, x: X, y: "Topo_assento + 0.05", z: P + " + 0.118", repete: W, material: K.tec, visivel: R })),
A("concha_assento", "Assentos em concha", "longaAssento", "Largura_assento", "0.085", M + " - 0.11", "0.008", Z({ macia: 1, nu: 12, nv: 12, x: X, y: "Topo_assento - 0.085", z: "0.055", material: K.tec, visivel: T })),
A("concha_dorso", "Encostos em concha", "longaDorso", "Largura_assento", N + " - Topo_assento - 0.04", "0.13", "0.008", Z({ macia: 1, nu: 12, nv: 10, x: X, y: "Topo_assento + 0.04", z: P + " + 0.065", material: K.tec, visivel: T })),
A("inox_assento", "Assentos de chapa de inox", "longaAssento", "Largura_assento", "0.085", M + " - 0.11", "0.004", Z({ nu: 12, nv: 12, x: X, y: "Topo_assento - 0.085", z: "0.055", material: "inox", visivel: S })),
A("inox_dorso", "Encostos de chapa de inox", "longaDorso", "Largura_assento", N + " - Topo_assento - 0.04", "0.13", "0.004", Z({ nu: 12, nv: 10, x: X, y: "Topo_assento + 0.04", z: P + " + 0.065", material: "inox", visivel: S })),
q("haste", "Hastes do encosto", [["0", "Topo_viga - 0.01", "0"], ["0", "Topo_assento - 0.09", P + " + 0.1"], ["0", "Topo_assento + 0.02", P + " + 0.072"], ["0", "Topo_assento + 0.14", P + " + 0.03"]], "0.009", Z({ curva: "0.04", x: X + " - Largura_assento*0.2", repete: { n: 2, dx: "Largura_assento*0.4" }, material: K.mad })),
q("braco_tubo", "Tubos dos braços", [[L + "/2 - 0.1", "Topo_viga - 0.03", "0"], [L + "/2 - 0.02", "Topo_viga - 0.03", "0"], [L + "/2 - 0.02", "Topo_assento + 0.19", "0.02"]], "0.011", { curva: "0.05", espelha: "x", material: K.mad, visivel: U }),
n("braco_apoio", "Apoios de braço", "0.04", "0.024", M + "*0.55", { borda: "0.008", canto: "0.01", x: L + "/2 - 0.02", y: "Topo_assento + 0.185", espelha: "x", material: f, visivel: U })];
return { calc: Y, solidos: V, ficha: w(V, [["viga", "Viga e pés", ["viga", "coluna", "pe", "sapata"], "Soldados", "#4f81bd"], ["chapas", "Chapas e parafusos", ["chapa", "parafuso"], "Parafusadas na viga", "#595959"], ["hastes", "Hastes do encosto", ["haste"], "Soldadas na chapa", "#7f7f7f"],
["assentos", "Assentos", ["casca_assento", "espuma_assento", "concha_assento", "inox_assento"], "Parafusados na chapa", "#f79646"], ["encostos", "Encostos", ["casca_dorso", "espuma_dorso", "concha_dorso", "inox_dorso"], "Parafusados nas hastes", "#c0504d"], ["bracos", "Braços", ["braco_tubo", "braco_apoio"], "Parafusados na ponta da viga", "#9bbb59"]], {
faces: [["frente", "Frente do encosto", "vista", "espuma_dorso", [0, 0, 1], K.tec], ["tras", "Casca do encosto", "vista", "casca_dorso", [0, 0, -1]], ["piso", "Sapatas", "apoio", "sapata", [0, -1, 0]]], ligacoes: [["viga", "piso", "apoio"], ["chapas", "viga", "parafuso"], ["hastes", "chapas", "solda"], ["assentos", "chapas", "parafuso"], ["encostos", "hastes", "parafuso"]],
uso: { x0: "-" + L + "/2", x1: L + "/2", z0: Q, z1: Q + " + 0.6" } }) };
}
function F(K, L) {
var M = K.ficha, N = x(K.solidos), O = {
versao: 2, tipo: "movel", identidade: L.identidade || { generica: true }, medidas: L.medidas, montagem: M.montagem, encaixes: "nenhum", materiais: L.materiais,
simulacao: { propriedades: {}, ligacoes: M.ligacoes.map(function (P) { return { de: P[0], para: P[1], tipo: P[2] }; }) },
orcamento: L.orcamento, documentos: { planta: "símbolo limpo da biblioteca", vistas: "da própria forma", garantia: "pendente" }, fontes: L.fontes, silhueta: [],
revisao: { numero: 1, data: "2027-01-01", mudou: L.mudou || "Passou do desenho em código para a receita de forma, com as mesmas cotas" }, naoSeAplica: { fixacao: "só apoiado no piso" },
faces: M.faces.map(function (P) { var Q = { id: P[0], nome: P[1], funcao: P[2], solido: P[3], dir: { x: P[4][0], y: P[4][1], z: P[4][2] } }; if (P[5]) Q.acabamento = P[5]; return Q; }), textura: M.textura,
espacos: [{ id: "frente", nome: "Passagem na frente do assento", uso: "uso", situacao: "estimado", caixa: { x0: M.uso.x0, x1: M.uso.x1, y0: "0", y1: "2", z0: M.uso.z0, z1: M.uso.z1 }, fonte: "usual, 60 cm: a conferir" }],
produto: {}, limites: {}, normas: [], manutencao: [], execucao: { ordem: M.montagem.map(function (P) { return P.id; }), ferramentas: [], equipe: "" } };
if (!K.partesMoveis) O.movimento = "nenhum";
return { solidos: N, partesMoveis: K.partesMoveis, calc: K.calc, padrao: O };
}
function G(K, L, M, N, O, P) {
var Q = [], R, S, T; P = Math.min(P || 0, (N - L) / 2, (O - M) / 2);
if (P < 0.005) Q = [[L, M], [N, M], [N, O], [L, O]];
else { T = [[N - P, O - P, 0], [L + P, O - P, 90], [L + P, M + P, 180], [N - P, M + P, 270]]; for (R = 0; R < 4; R++) for (S = 0; S <= 3; S++) { var U = (T[R][2] + 30 * S) * Math.PI / 180; Q.push([T[R][0] + Math.cos(U) * P, T[R][1] + Math.sin(U) * P]); } }
for (R = 0; R < Q.length; R++) { S = (R + 1) % Q.length; K.push(Q[R][0], Q[R][1], Q[S][0], Q[S][1]); }
}
function H(K, L) {
var M = K.Largura, N = K.Profundidade, O = /madeira|corda/.test(d(K.Estilo_braco, "")) ? 0.055 : b(K.Braco, 0.16), P = Math.max(1, Math.round(b(K.Lugares, 3))), Q = Math.min(0.24, N * 0.28), R = [], S, T = M - 2 * O;
var U = L ? Math.max(K.Comprimento_chaise, N + 0.2) : N, V = L ? c(K.Largura_chaise, 0.6, M - 2 * O - 0.5) : 0, W = d(K.Lado_chaise, "direita") === "esquerda" ? -1 : 1;
[-1, 1].forEach(function (_) { G(R, _ < 0 ? -M / 2 : M / 2 - O, 0, _ < 0 ? -M / 2 + O : M / 2, L && _ === W ? U : N, 0.03); });
G(R, -M / 2 + O, 0, M / 2 - O, Q, 0.03);
if (L) { var X = T - (V - O), Y = W > 0 ? -T / 2 : -T / 2 + V - O, Z = Math.max(1, P - 1); for (S = 0; S < Z; S++) G(R, Y + X * S / Z, Q, Y + X * (S + 1) / Z, N, 0.04); G(R, W > 0 ? T / 2 - (V - O) : -T / 2, Q, W > 0 ? T / 2 : -T / 2 + V - O, U, 0.05); }
else for (S = 0; S < P; S++) G(R, -T / 2 + T * S / P, Q, -T / 2 + T * (S + 1) / P, N, 0.04);
return { linhas: R };
}
function I(K) {
var L = K.Largura, M = K.Profundidade, N = /escandinava|corda|moldada|lounge|borboleta/.test(d(K.Estilo, "")) ? 0.045 : Math.min(0.14, L * 0.16), O = [];
if (d(K.Estilo, "") === "giratoria") { G(O, -L / 2, -M / 2, L / 2, M / 2, Math.min(L, M) * 0.48); G(O, -L / 2 + 0.06, -M / 2 + 0.08, L / 2 - 0.06, M / 2 - 0.03, Math.min(L, M) * 0.4); return { linhas: O }; }
G(O, -L / 2, -M / 2, -L / 2 + N, M / 2, 0.02); G(O, L / 2 - N, -M / 2, L / 2, M / 2, 0.02); G(O, -L / 2 + N, -M / 2, L / 2 - N, -M / 2 + 0.2, 0.03); G(O, -L / 2 + N, -M / 2 + 0.2, L / 2 - N, M / 2, 0.05);
return { linhas: O };
}
var J = { sofa: y, poltrona: B, retratil: C, puff: D, longarina: E, vestir: F, REDE: z, _X: j, _ficha: w, _C: k, _caixa: n, _almo: u, _disco: o, _perna: p, _tubo: q, _e: r, _contorno: G, simboloSofa: H, simboloPoltrona: I };
a.EstofadoMoveis = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
