/*RA:80bc057e15675568b724cab75b074910:e57c30a53ebc0d5c9a410c975d1f01cd*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require("./" + D); } catch (E) { return null; } } return null; }
var c = b("EstofadoMoveis", "estofadomoveis.js"); if (!c) return;
var d = c._X, e = c._C, f = c._caixa, g = c._disco, h = c._perna, i = c._tubo, j = c._e, k = "metal preto", l = "borracha preta", m = "madeira clara", n = "colchao";
function o(C) { return Math.round(C * 1e3) / 1e3; }
function p(C, D) { var E = Math.sin(C * 12.9898 + D * 78.233) * 43758.5453; return (E - Math.floor(E)) * 2 - 1; }
var q = [[-10, 0], [-9.9, 4.5], [-9.6, 8.4], [-8.7, 9.75], [-6.2, 10], [-3.2, 9.85], [0, 10], [3.2, 9.85], [6.2, 10], [8.7, 9.75], [9.6, 8.4], [9.9, 4.5], [10, 0]];
function r() {
var C = [], D, E = [0, 0.7, 1.9, 3.1, 4.3, 5.5, 6.7, 7.9, 9, 9.5, 9.78, 9.94, 10, 10], F = [0.93, 1, 1, 1, 1, 1, 1, 1, 0.995, 0.955, 0.86, 0.68, 0.36, 0];
for (D = 0; D < E.length; D++) C.push(q.map(function (G, H) {
var I = Math.abs(G[0]) > 9.7, J = F[D], K = Math.min(G[1], 10 * J), L = I && D < 9 ? (D % 2 ? -0.16 : 0.12) * (1 - G[1] / 10) : 0, M = p(H, D);
var N = G[0] - (G[0] < 0 ? -1 : 1) * (I ? 0.16 - L : 0) + (Math.abs(G[0]) < 9 ? M * 0.12 : 0);
if (D > 8) { N *= 1 - 0.02 * (1 - J); K = Math.min(K, G[1] * J + (I ? 0 : 10 * J - G[1] * J)); if (I) K = G[1] * J; }
return [o(N), o(Math.max(0, K + (K > 8 ? M * 0.2 : 0))), o(E[D] + (D && D < 9 ? M * 0.1 : 0) - (D > 8 && I ? 0.12 : 0))];
}));
return C;
}
var s = {
edredom: r(),
dobra: [0, 1].map(function (C) { return q.map(function (D, E) { return [D[0], o(D[1] + (D[1] > 9 ? p(E, 31) * 0.12 : 0)), C * 10]; }); })
};
var t = (function () {
var C = [], D = 9, E = 0.55, F;
function G(J, K, L) { var M = [], N; for (N = 0; N < J.length; N++) { var O = J[N], P = J[(N + 1) % J.length], Q = L * (O[0] - E * O[1] - K), R = L * (P[0] - E * P[1] - K); if (Q >= 0) M.push(O); if ((Q > 0 && R < 0) || (Q < 0 && R > 0)) { var S = Q / (Q - R); M.push([O[0] + (P[0] - O[0]) * S, O[1] + (P[1] - O[1]) * S]); } } return M; }
for (F = 0; F < D; F++) { var H = (1 + E) / D, I = G(G([[0, 0], [1, 0], [1, 1], [0, 1]], -E + F * H + 0.0035, 1), -E + (F + 1) * H - 0.0035, -1); if (I.length > 2) C.push(I); }
return C;
})();
function u(C, D, E, F, G, H, I, J) { J.rede = s[E]; J.dx = F; J.dy = G; J.dz = H; J.espessura = I; return d(C, D, "concha", J); }
function v(C, D, E, F, G, H) { H.dx = E; H.dy = F; H.dz = G; return d(C, D, "corpo", H); }
function w(C) {
var D = C.W, E = C.D, F = C.hh, G = C.hb, H = [], I, J;
function K(La) { return C.est + " = \"" + La + "\""; }
function L(La) { return "Tem_cabeceira e " + C.cab + " = \"" + La + "\""; }
var M = K("box"), N = K("estofada"), O = K("metal"), P = K("plataforma"), Q = K("madeira"), R = C.pe_de ? "(" + Q + " e " + C.pe_de + " = \"recuado\")" : "0 = 1", S = "(" + Q + " e nao(" + R + "))", T = "(" + N + " ou " + O + " ou " + Q + ")", U = "Tem_cabeceira e (" + C.cab + " = \"lisa\" ou " + C.cab + " = \"\")";
var V = [
e("Tem_cabeceira", "se(" + F + " > " + G + " + 0.2; 1; 0)", "1 = a altura da cama é a da cabeceira", "numero"),
e("Fundo_cabeceira", "se(Tem_cabeceira; se(" + C.est + " = \"metal\"; 0.03; se(" + C.cab + " = \"ripas\" ou " + C.cab + " = \"painel\" ou " + C.cab + " = \"espinha\" ou " + C.cab + " = \"balaustre\"; 0.05; max(0.05; min(0.1; " + E + " - " + C.lc + " - 0.015)))); 0)", "Espessura da cabeceira"),
e("Colchao_larg", "min(" + C.wc + "; " + D + " - se(" + T + "; 0.05; 0))", "Largura desenhada do colchão"),
e("Colchao_comp", "min(" + C.lc + "; " + E + " - Fundo_cabeceira - se(" + O + "; 0.055; se(" + T + "; 0.03; 0)))", "Comprimento desenhado do colchão"),
e("Inicio_colchao", "Fundo_cabeceira + max(0; min(0.01; " + E + " - Fundo_cabeceira - Colchao_comp))", "Da parede à cabeça do colchão"),
e("Topo_colchao", G + " + " + C.hc, "Do piso ao topo do colchão"),
e("Vestida", "se(" + C.roupa_de + " = \"sim\" ou (" + C.roupa_de + " <> \"nao\" e Tem_cabeceira); 1; 0)", "1 = com roupa de cama", "numero"),
e("Aba_lateral", "max(0.02; min(0.14; (" + D + " - Colchao_larg)/2 - 0.004))", "Espessura das laterais da cama"),
e("Alto_lateral", "max(0.1; min(0.24; " + G + " - se(" + C.est + " = \"estofada\"; 0.08; 0.06)))", "Altura da lateral"),
e("Topo_lateral", G + " + se(Vestida ou Tem_cabeceira; 0.03; 0)", "A lateral passa um pouco do estrado e segura o colchão")];
var W = "(Inicio_colchao + Colchao_comp/2)", X = "(" + D + "/2 - Aba_lateral/2)", Y = "(Topo_lateral - Alto_lateral)", Z = "(" + E + " - Fundo_cabeceira)", _ = "(Fundo_cabeceira + " + E + ")/2";
H.push(
v("box", "Base box", "se(Tem_cabeceira; Colchao_larg + 0.01; " + D + ")", G + " - 0.075", E + " - Fundo_cabeceira", { canto: "0.03", borda: "0.014", costura: "@Costura", y: "0.075", z: _, material: C.base, visivel: j(M, "nao(Tem_gaveta) e nao(Tem_bau)") }),
v("box_gaveta", "Base com gavetas", D + " - 0.036", G, E + " - Fundo_cabeceira", { canto: "0.006", borda: "0.004", costura: "lisa", y: "0", z: _, material: C.base, visivel: "Tem_gaveta" }),
f("gaveta_frente", "Frentes das gavetas", "0.018", "max(0.1; " + G + " - 0.1)", "(" + E + " - 0.16)/2", { x: D + "/2 - 0.009", y: "0.065", espelha: "x", em: [{ z: E + "*0.25 + 0.02" }, { z: E + "*0.75 - 0.02" }], material: C.base, visivel: "Tem_gaveta" }),
g("box_pe", "Pés do box", "0.026", "0.078", { bordaBaixo: "0.006", em: [{ z: "Fundo_cabeceira + 0.12" }, { z: _ }, { z: E + " - 0.12" }], x: "Colchao_larg/2 - 0.08", espelha: "x", material: C.pe || k, visivel: j(M, "nao(Tem_gaveta)") }));
H.push(
v("plataforma", "Base estofada", D, "max(0.1; " + G + " - 0.12)", Z, { canto: "0.05", borda: "0.02", costura: "@Costura", y: G + " - max(0.1; " + G + " - 0.12)", z: _, material: C.base, visivel: j(P, "nao(Tem_bau)") }),
f("plataforma_pe", "Apoio recuado", D + " - 0.5", G + " - max(0.1; " + G + " - 0.12) + 0.004", Z + " - 0.5", { borda: "0", z: _, material: k, visivel: P }));
var $ = "(" + M + " ou " + P + ") e Tem_bau", aa = "Fundo_cabeceira", ba = "0.6157", ca = "0.788", da = "se(" + M + " e Tem_cabeceira; Colchao_larg + 0.01; " + D + ")";
if (C.tem_bau) {
V.push(e("Bau_base", "se(" + P + "; " + G + " - max(0.1; " + G + " - 0.12); 0.075)", "Do piso ao fundo da caixa do baú"), e("Bau_tampo", "min(0.08; (" + G + " - Bau_base)*0.3)", "Espessura do tampo que levanta"), e("Bau_eixo", G + " - Bau_tampo", "Altura do eixo do tampo"),
e("Bau_avanco", "(Bau_tampo + se(Vestida ou (" + (C.com_colchao || "0 = 1") + "); " + C.hc + "; 0) + se(Vestida; 0.31; 0))*" + ba, "Quanto o tampo vem para a frente enquanto sobe"),
e("Pistao_y", "Bau_base + 0.05", "Pino do pistão na caixa"), e("Pistao_z", aa + " + 0.78 + Bau_avanco", "Pino do pistão na caixa, da cabeceira"), e("Pistao_by", "Bau_eixo - 0.012", "Pino do pistão no tampo"), e("Pistao_bz", aa + " + 0.45", "Pino do pistão no tampo, da cabeceira"),
e("Pistao_sobe", "0.45*" + ba + " - 0.012*" + ca + " + 0.012", "Subida do pino do tampo"), e("Pistao_anda", "0.45*" + ca + " + 0.012*" + ba + " - 0.45 + Bau_avanco", "Avanço do pino do tampo"),
e("Pistao_comp", "raiz((Pistao_by - Pistao_y)^2 + (Pistao_z - Pistao_bz)^2)", "Comprimento do pistão fechado"), e("Pistao_ang", "atan((Pistao_by - Pistao_y)/(Pistao_z - Pistao_bz))", "Inclinação do pistão fechado", "angulo"),
e("Pistao_giro", "atan((Pistao_by + Pistao_sobe - Pistao_y)/(Pistao_z - Pistao_bz - Pistao_anda)) - Pistao_ang", "Giro do pistão até o baú aberto", "angulo"));
function anelRet(La, Ma, Na, Oa, Pa, Qa, Ra, Sa) { Sa.furos = [{ tipo: "retangulo", dx: Na + " - 2*" + Pa, dz: Oa + " - 2*" + Pa, canto: "0.012" }]; Sa.canto = Sa.canto || "0.03"; Sa.y = Qa; Sa.z = _; return f(La, Ma, Na, Ra, Oa, Sa); }
H.push(
anelRet("bau_caixa", "Caixa do baú estofada", da, Z, "0.022", "Bau_base", "Bau_eixo - Bau_base - 0.003", { borda: "0.006", material: C.base, visivel: $ }),
f("bau_forro", "Caixa do baú: laterais de madeira por dentro", "0.016", "Bau_eixo - Bau_base - 0.011", Z + " - 0.045", { borda: "0.002", y: "Bau_base + 0.002", x: "(" + da + " - 0.056)/2", z: _, espelha: "x", material: m, visivel: $ }),
f("bau_forro_topo", "Caixa do baú: cabeceiras de madeira por dentro", da + " - 0.074", "Bau_eixo - Bau_base - 0.011", "0.016", { borda: "0.002", y: "Bau_base + 0.002", em: [{ z: aa + " + 0.03" }, { z: E + " - 0.03" }], material: m, visivel: $ }),
f("bau_fundo", "Fundo do baú", da + " - 0.06", "0.012", Z + " - 0.06", { borda: "0", y: "Bau_base + 0.004", z: _, material: m, visivel: $ }),
v("bau_tampo", "Tampo do baú", da, "Bau_tampo", Z, { canto: "0.03", borda: "0.014", costura: "@Costura", y: "Bau_eixo", z: _, material: C.base, visivel: $ }),
f("bau_tampo_madeira", "Madeira do tampo", da + " - 0.09", "0.006", Z + " - 0.09", { borda: "0", y: "Bau_eixo - 0.005", z: _, material: m, visivel: $ }),
f("bau_chapa", "Chapas dos pistões", "0.004", "0.05", "0.09", { borda: "0", canto: "0.001", x: "(" + da + ")/2 - 0.041", espelha: "x", y: "Pistao_y - 0.025", z: "Pistao_z", material: "inox", visivel: $ }),
i("bau_cilindro", "Pistões a gás: cilindro", [["0", "0", "0"], ["0", "Pistao_comp*0.9*sen(Pistao_ang)", "0 - Pistao_comp*0.9*cos(Pistao_ang)"]], "0.011", { x: "(" + da + ")/2 - 0.056", espelha: "x", y: "Pistao_y", z: "Pistao_z", material: k, visivel: $ }),
i("bau_haste", "Pistões a gás: haste", [["0", "0", "0"], ["0", "0 - Pistao_comp*0.9*sen(Pistao_ang)", "Pistao_comp*0.9*cos(Pistao_ang)"]], "0.005", { x: "(" + da + ")/2 - 0.056", espelha: "x", y: "Pistao_by", z: "Pistao_bz", material: "inox", visivel: $ }));
I = [{ id: "bau", nome: "Baú", tipo: "recolher", grupo: "bau", solidos: ["bau_tampo", "bau_tampo_madeira", "colchao", "edredom", "lencol", "travesseiro", "travesseiro_frente"], eixo: { x: "0", y: "Bau_eixo", z: aa }, dir: { x: "1", y: "0", z: "0" }, angulo: "38", sentido: -1, vetor: { x: "0", y: "0", z: "1" }, curso: "Bau_avanco", visivel: $ },
{ id: "bau_cil", nome: "Baú", tipo: "basculante", grupo: "bau", solidos: ["bau_cilindro"], eixo: { x: "0", y: "Pistao_y", z: "Pistao_z" }, angulo: "Pistao_giro", sentido: 1, visivel: $ },
{ id: "bau_haste", nome: "Baú", tipo: "recolher", grupo: "bau", solidos: ["bau_haste"], eixo: { x: "0", y: "Pistao_by", z: "Pistao_bz" }, dir: { x: "1", y: "0", z: "0" }, angulo: "Pistao_giro", sentido: 1, vetor: { x: "0", y: "Pistao_sobe", z: "Pistao_anda" }, curso: "raiz(Pistao_sobe^2 + Pistao_anda^2)", visivel: $ }];
}
H.push(
v("est_lado", "Laterais estofadas", "Aba_lateral", "Alto_lateral", Z, { canto: "0.012", borda: "0.012", costura: "@Costura", x: X, y: Y, z: _, espelha: "x", material: C.base, visivel: N }),
v("est_pe", "Peseira estofada", D + " - 2*Aba_lateral + 0.01", "Alto_lateral - 0.002", "max(0.02; min(0.06; " + E + " - Inicio_colchao - Colchao_comp))", { canto: "0.008", borda: "0.01", costura: "@Costura", y: Y, z: E + " - max(0.02; min(0.06; " + E + " - Inicio_colchao - Colchao_comp))/2 - 0.001", material: C.base, visivel: N }),
h("est_perna", "Pés de madeira", [["0.004", D + "/2 - 0.075", "0", "0.0135"], [Y + " + 0.005", D + "/2 - 0.085", "0", "0.027"]], { em: [{ z: "0.09" }, { z: E + " - 0.1" }], espelha: "x", material: C.pe || "madeira escura", visivel: N }),
g("est_sapata", "Sapatas", "0.0115", "0.006", { x: D + "/2 - 0.075", em: [{ z: "0.09" }, { z: E + " - 0.1" }], espelha: "x", material: l, visivel: N }));
var ea = "se(Aba_lateral > 0.05; Aba_lateral; 0.025)";
H.push(
f("mad_lado", "Laterais de madeira", ea, "min(0.16; Alto_lateral)", E + " - 0.06", { x: D + "/2 - 0.001 - " + ea + "/2", y: "Topo_lateral - min(0.16; Alto_lateral)", z: E + "/2", espelha: "x", material: C.base, visivel: S }),
f("mad_peseira", "Peseira", D + " - 0.07", "min(0.16; Alto_lateral)", "0.025", { y: "Topo_lateral - min(0.16; Alto_lateral)", z: E + " - 0.0165", material: C.base, visivel: S }),
f("mad_pe", "Pés da peseira", "0.05", "Topo_lateral + 0.012*Tem_cabeceira", "0.05", { borda: "0.004", x: D + "/2 - 0.025", z: E + " - 0.025", espelha: "x", material: C.base, visivel: S }),
f("mad_montante", "Montantes da cabeceira", "0.05", "se(Tem_cabeceira; " + F + " - se(" + C.cab + " = \"painel\" ou " + C.cab + " = \"espinha\"; 0.02; 0); Topo_lateral)", "0.05", { borda: "0.004", x: D + "/2 - 0.025", z: "0.025", espelha: "x", material: C.base, visivel: Q }));
var fa = "(Topo_lateral - 0.05)", ga = function (La, Ma) { return { tipo: "retangulo", dx: La, dz: Ma, canto: "0.006" }; };
H.push(
f("mad_quadro_lado", "Quadro: laterais", "0.11", "0.05", E + " - 0.05", { borda: "0.004", x: D + "/2 - 0.055", y: fa, z: "(" + E + " + 0.05)/2", espelha: "x", material: C.base, visivel: R }),
f("mad_quadro_pe", "Quadro: peseira", D + " - 0.221", "0.05", "0.11", { borda: "0.004", y: fa, z: E + " - 0.055", material: C.base, visivel: R }),
f("mad_saia_lado", "Travessa recuada: laterais", "0.025", "0.06", E + " - 0.13", { borda: "0.002", x: D + "/2 - 0.0565", y: fa + " - 0.06", z: E + "/2 - 0.015", espelha: "x", material: C.base, visivel: R }),
f("mad_saia_pe", "Travessa recuada: peseira", D + " - 0.14", "0.06", "0.025", { borda: "0.002", y: fa + " - 0.06", z: E + " - 0.0565", material: C.base, visivel: R }),
f("mad_pe_tras", "Pés da cabeceira", "0.06", fa, "0.045", { borda: "0.003", x: D + "/2 - 0.08", z: "0.025", espelha: "x", material: C.base, visivel: R }),
d("mad_pe_recuado", "Pés que afinam", "transicao", { secoes: [{ y: "0", x: "0.022", z: "0", perfil: ga("0.07", "0.07") }, { y: fa, x: "0", z: "0", perfil: ga("0.115", "0.085") }], x: D + "/2 - 0.1", z: E + " - 0.085", espelha: "x", material: C.base, visivel: R }));
var ha = D + "/2 - 0.015", ia = "min(0.62; " + F + "*0.65)", ja = "(" + D + " - 0.03)", ka = "max(3; arred(" + D + "/0.13; 0))";
H.push(
i("met_cabeceira", "Arco da cabeceira", [["-(" + ha + ")", "0.01", "0.015"], ["-(" + ha + ")", F + " - 0.015", "0.015"], [ha, F + " - 0.015", "0.015"], [ha, "0.01", "0.015"]], "0.015", { curva: "0.09", material: C.base, visivel: j(O, "Tem_cabeceira") }),
i("met_peseira", "Arco da peseira", [["-(" + ha + ")", "0.01", E + " - 0.015"], ["-(" + ha + ")", ia, E + " - 0.015"], [ha, ia, E + " - 0.015"], [ha, "0.01", E + " - 0.015"]], "0.015", { curva: "0.07", material: C.base, visivel: j(O, "Tem_cabeceira") }),
i("met_barra", "Barras da cabeceira", [["0", G + " - 0.06", "0.015"], ["0", F + " - 0.02", "0.015"]], "0.006", { x: "-" + ja + "/2 + " + ja + "/(" + ka + " + 1)", repete: { n: ka, dx: ja + "/(" + ka + " + 1)" }, material: C.base, visivel: j(O, "Tem_cabeceira") }),
i("met_barra_pe", "Barras da peseira", [["0", G + " - 0.06", E + " - 0.015"], ["0", ia + " - 0.005", E + " - 0.015"]], "0.006", { x: "-" + ja + "/2 + " + ja + "/(" + ka + " + 1)", repete: { n: ka, dx: ja + "/(" + ka + " + 1)" }, material: C.base, visivel: j(O, "Tem_cabeceira") }),
f("met_travessa", "Travessas da cabeceira e da peseira", ja, "0.03", "0.02", { borda: "0.002", y: G + " - 0.075", em: [{ z: "0.015" }, { z: E + " - 0.015" }], material: C.base, visivel: O }),
f("met_lado", "Laterais de tubo retangular", "0.024", "0.05", E + " - 0.03", { borda: "0.002", x: D + "/2 - 0.016", y: G + " - 0.05 + se(Tem_cabeceira; 0.02; 0)", z: E + "/2", espelha: "x", material: C.base, visivel: O }),
f("met_pe", "Pés", "0.03", G + " - 0.004", "0.03", { borda: "0.002", x: D + "/2 - 0.015", y: "0.004", em: [{ z: "0.015" }, { z: E + " - 0.015" }], espelha: "x", material: C.base, visivel: j(O, "nao(Tem_cabeceira)") }),
g("met_sapata", "Ponteiras de borracha", "0.0165", "0.012", { x: D + "/2 - 0.0165", em: [{ z: "0.0165" }, { z: E + " - 0.0165" }], espelha: "x", material: l, visivel: O }));
var la = "max(8; arred(Colchao_comp/0.15; 0))", ma = "(" + D + " - se(" + N + "; 2*Aba_lateral - 0.01; 0.06))";
H.push(
f("ripa", "Ripas do estrado", ma, "0.018", "0.07", { borda: "0", canto: "0.004", y: G + " - 0.018", z: "Inicio_colchao + 0.05", repete: { n: la, dz: "(Colchao_comp - 0.1)/(" + la + " - 1)" }, material: m, visivel: T }),
f("longarina", "Longarina do meio", "0.04", "0.06", E + " - Fundo_cabeceira - 0.09", { borda: "0", y: G + " - 0.078", z: _, material: m, visivel: j(T, D + " > 1.2") }),
f("pe_meio", "Pé do meio", "0.04", G + " - 0.078", "0.04", { borda: "0", z: _, material: m, visivel: j(T, D + " > 1.2") }));
var na = "se(" + M + " ou " + P + "; 0.01; " + Y + ")", oa = "(" + F + " - " + na + ")", pa = "(Topo_colchao - 0.12)", qa = "(" + F + " - 0.02 - " + pa + ")", ra = j("Tem_cabeceira", C.cab + " <> \"ripas\" e " + C.cab + " <> \"painel\" e " + C.cab + " <> \"espinha\" e " + C.cab + " <> \"balaustre\" e " + C.cab + " <> \"tubo\""), sa = j(ra, C.cab + " <> \"lisa\" e " + C.cab + " <> \"\"");
H.push(
v("cabeceira", "Cabeceira estofada", D, oa, "Fundo_cabeceira - se(" + sa + "; 0.02; 0.003)", { canto: "0.018", borda: "0.018", costura: "@Costura", y: na, z: "(Fundo_cabeceira - se(" + sa + "; 0.02; 0.003))/2", material: C.cabe, visivel: ra }),
d("cabeceira_relevo", "Frente da cabeceira", "painel", { dx: D + " - 0.05", dy: qa, espessura: "0.045", padrao: "se(" + C.cab + " = \"botone\" ou " + C.cab + " = \"capitone\" ou " + C.cab + " = \"canelada\"; 1; 1)", y: pa, z: "Fundo_cabeceira - 0.036", material: C.cabe, visivel: sa }),
v("aba", "Abas da cabeceira", "0.05", oa + " - 0.02", "0.17", { canto: "0.018", borda: "0.018", costura: "@Costura", x: D + "/2 - 0.0255", y: na, z: "Fundo_cabeceira + 0.08", espelha: "x", material: C.cabe, visivel: C.abas ? j(ra, C.abas) : "0 = 1" }));
var ta = "(" + D + " - 0.098)", ua = "max(3; arred(" + D + "/0.2; 0))", va = "(" + F + " - Topo_colchao + 0.05)";
H.push(
f("cab_ripa", "Tábuas da cabeceira", ta, "0.095", "0.022", { z: "0.025", y: F + " - 0.115", repete: { n: 3, dy: "0 - max(0.1; " + va + "*0.36)" }, material: C.cabe, visivel: L("ripas") }),
f("cab_painel", "Painel da cabeceira", ta, "max(0.2; " + F + " - " + G + " + 0.02)", "0.022", { z: "0.022", y: G + " - 0.04", material: C.cabe, visivel: L("painel") }),
f("cab_fundo", "Fundo da cabeceira", ta, "max(0.2; " + F + " - " + G + " + 0.02)", "0.014", { z: "0.018", y: G + " - 0.04", material: C.cabe, visivel: L("espinha") }),
f("cab_topo", "Peça de cima da cabeceira", D, "0.024", "0.05", { borda: "0.005", z: "0.025", y: F + " - 0.024", material: C.base, visivel: "Tem_cabeceira e (" + C.cab + " = \"painel\" ou " + C.cab + " = \"espinha\")" }),
f("cab_travessa", "Travessas da cabeceira", ta, "0.045", "0.03", { borda: "0.006", z: "0.025", em: [{ y: F + " - 0.085" }, { y: "Topo_colchao - 0.02" }], material: C.cabe, visivel: L("balaustre") }),
h("cab_balaustre", "Balaústres torneados", [["Topo_colchao + 0.02", "0", "0.025", "0.009"], ["Topo_colchao + " + va + "*0.3", "0", "0.025", "0.016"], ["Topo_colchao + " + va + "*0.5", "0", "0.025", "0.009"], [F + " - 0.08", "0", "0.025", "0.011"]], { x: "-" + ta + "/2 + " + ta + "/(" + ua + " + 1)", repete: { n: ua, dx: ta + "/(" + ua + " + 1)" }, material: C.cabe, visivel: L("balaustre") }));
var wa = "((" + F + " - 0.026 - " + G + ")/2)", xa = "(" + ta + "/2 - 0.001)";
t.forEach(function (La, Ma) {
["cima", "baixo"].forEach(function (Na, Oa) {
H.push(d("cab_tabua_" + Na + Ma, "Tábuas em espinha de peixe", "extrusao", { perfil: { tipo: "pontos", pontos: (Oa ? La.slice().reverse() : La).map(function (Pa) { return [o(1 - Pa[0]) + "*" + xa + " + 0.001", "0 - " + o(Oa ? 1 - Pa[1] : Pa[1]) + "*" + wa]; }) }, altura: "0.012", borda: "0.0015", bordaBaixo: "0", giroX: 90, y: G + (Oa ? "" : " + " + wa), z: "0.024", espelha: "x", material: C.cabe, visivel: L("espinha") }));
});
});
var ya = "Vestida ou (" + (C.com_colchao || "0 = 1") + ")", za = "Vestida", Aa = "min(Colchao_larg + 0.095; se(" + T + "; " + D + " - 0.012; 9))", Ba = "se(" + T + "; " + G + " + 0.035; " + G + " - 0.06)", Ca = "min(Inicio_colchao + Colchao_comp + 0.04; se(" + O + "; " + E + " - 0.03; se(" + T + "; " + E + " - 0.002; 9)))" , Da = "(Inicio_colchao + min(0.62; Colchao_comp*0.32))";
var Ea = "se(" + F + " > Topo_colchao + 0.46; 1; 0)", Fa = "min(0.7; (Colchao_larg - 0.04)/se(" + C.trav + " > 1; 2; 1))", Ga = "se(" + C.trav + " > 1; Colchao_larg/4; 0)";
H.push(
d("colchao", "Colchão", "almofada", { exata: 1, costura: "vivo", dx: "Colchao_larg", dy: C.hc + " - 0.004", dz: "Colchao_comp", canto: "0.07", coroa: "0.008", coroaB: "0", semente: 2, y: G + " + 0.004", z: W, material: n, visivel: ya }),
u("edredom", "Edredom", "edredom", Aa, "Topo_colchao + 0.05 - " + Ba, Ca + " - " + Da, "0.03", { macia: 1, nu: 30, nv: 22, y: Ba, z: "(" + Ca + " + " + Da + ")/2", material: C.edr, pano: 1, visivel: za }),
u("lencol", "Dobra do lençol", "dobra", Aa + " + 0.006", "Topo_colchao + 0.056 - " + Ba + " - 0.03", "0.24", "0.016", { macia: 1, nu: 26, nv: 4, y: Ba + " + 0.03", z: Da + " + 0.07", material: C.roupa, pano: 1, visivel: za }),
d("travesseiro", "Travesseiros", "travesseiro", { dx: Fa, dy: "0.48", espessura: "0.17", semente: 4, giroX: "se(" + Ea + "; -27; -80)", y: "Topo_colchao + se(" + Ea + "; -0.03; 0.05)", z: "Inicio_colchao + se(" + Ea + "; 0.3; 0.52)", x: Ga, em: [{}, { x: "-2*" + Ga, rot: 1.5, quando: C.trav + " > 1" }], material: C.roupa, visivel: j(za, C.trav + " > 0") }),
d("travesseiro_frente", "Travesseiros da frente", "travesseiro", { dx: Fa + " - 0.05", dy: "0.42", espessura: "0.15", semente: 9, giroX: "se(" + Ea + "; -40; -84)", y: "Topo_colchao + se(" + Ea + "; -0.03; 0.155)", z: "Inicio_colchao + se(" + Ea + "; 0.5; 0.55)", x: Ga, em: [{}, { x: "-2*" + Ga, rot: -2, quando: C.trav + " > 3" }], material: C.roupa, visivel: j(za, C.trav + " > 2") }));
var Ha = H.filter(function (La) { return La.id === "cabeceira_relevo"; })[0], Ia = H.indexOf(Ha), Ja = ["canelado", "botone", "capitone"].map(function (La, Ma) { var Na = {}, Oa; for (Oa in Ha) Na[Oa] = Ha[Oa]; Na.id = "cabeceira_" + La; Na.padrao = La; Na.passo = La === "canelado" ? "0.11" : "0.2"; Na.visivel = j(ra, C.cab + " = \"" + ["canelada", "botone", "capitone"][Ma] + "\""); return Na; });
H.splice.apply(H, [Ia, 1].concat(Ja));
if (!C.tem_gaveta) H = H.filter(function (La) { return !/gaveta/.test(La.id); });
H.forEach(function (La) { if (La.visivel) La.visivel = La.visivel.replace(/Tem_gaveta/g, C.tem_gaveta || "0 = 1").replace(/Tem_bau/g, C.tem_bau || "0 = 1"); });
(I || []).forEach(function (La) { La.visivel = La.visivel.replace(/Tem_bau/g, C.tem_bau); });
function Ka(La) { return H.filter(function (Ma) { return La.test(Ma.id); }).map(function (Ma) { return Ma.id; }); }
return { calc: V, solidos: H, partesMoveis: I, ficha: c._ficha(H, [
["base", "Base", Ka(/^(box|bau|gaveta|plataforma|est_|mad_(lado|pe)|met_(lado|pe|sapata|travessa|barra_pe|peseira))/), "Apoiada no piso", "#8a5a2b"],
["cabeceira", "Cabeceira", Ka(/^(cabeceira|aba|cab_|mad_montante|met_cabeceira|met_barra$)/), "Parafusada na base", "#4f81bd"],
["estrado", "Estrado", Ka(/^(ripa|longarina|pe_meio)$/), "Apoiado nas laterais", "#9bbb59"],
["colchao", "Colchão", ["colchao"], "Solto sobre a base", "#f2c53a"],
["roupa", "Roupa de cama", Ka(/^(edredom|lencol|travesseiro)/), "Solta sobre o colchão", "#f79646"]], {
faces: [["topo", "Topo do colchão", "apoio", "colchao", [0, 1, 0]], ["cabeceira", "Frente da cabeceira", "vista", "cabeceira", [0, 0, 1], C.cabe], ["parede", "Costas da cabeceira", "parede", "cabeceira", [0, 0, -1]]],
ligacoes: [["base", "piso", "apoio"], ["cabeceira", "base", "parafuso"], ["estrado", "base", "apoio"], ["colchao", "base", "apoio"], ["roupa", "colchao", "apoio"]], uso: { x0: D + "/2", x1: D + "/2 + 0.6", z0: "0", z1: E } }) };
}
function x(C) {
var D = C.W, E = C.D, F = C.H, G = [], H = E + "/2", I = C.pillow, J = "Alto_corpo";
function K(L, M, N, O, P, Q, R) { R.exata = 1; R.costura = "vivo"; R.dx = N; R.dy = O; R.dz = P; R.canto = "0.07"; R.coroa = "0.004"; R.coroaB = "0"; R.borda = R.borda || "0.018"; R.semente = 2; R.y = Q; R.z = H; return d(L, M, "almofada", R); }
G.push(
K("corpo", "Corpo do colchão", D + " - 0.008", J + " - 0.0042", E + " - 0.008", "0.0042", { material: C.topo }),
d("faixa", "Faixa lateral", "extrusao", { perfil: { tipo: "retangulo", dx: D + " - se(" + F + " >= 0.2; 0.0016; 0)", dz: E, canto: "0.07" }, altura: "Alto_corpo - 0.056", borda: "0.006", bordaBaixo: "0.006", y: "0.028", z: H, material: C.tec }),
K("pillow", "Pillow top", D + " - 0.012", "Alto_pillow", E + " - 0.012", J + " - 0.006", { borda: "0.022", material: C.topo, visivel: I }),
d("matelasse", "Matelassê do tampo", "painel", { dx: D + " - 0.07", dy: E + " - 0.07", espessura: "0.02", fundo: "0.007", padrao: "capitone", passo: "0.19", giroX: -90, y: F + " - 0.021", z: E + " - 0.035", material: C.topo }),
d("alca", "Alças", "varredura", { perfil: { tipo: "retangulo", dx: "0.003", dz: "0.03", canto: "0.001" }, curva: "0.01", caminho: [["0", "0", "-0.1"], ["0.006", "0", "-0.085"], ["0.006", "0", "0.085"], ["0", "0", "0.1"]], x: D + "/2 - 0.0075", y: "Alto_corpo/2", em: [{ z: E + "*0.25" }, { z: E + "*0.75" }], espelha: "x", material: C.topo, visivel: F + " >= 0.2" }));
return { calc: [e("Alto_pillow", "se(" + I + "; max(0.045; min(0.07; " + F + "*0.2)); 0)", "Altura da camada de conforto"), e("Alto_corpo", F + " - Alto_pillow + se(" + I + "; 0.006; 0)", "Altura do corpo")], solidos: G, ficha: c._ficha(G, [
["corpo", "Corpo", ["corpo", "faixa", "alca"], "Peça única, costurada", "#4f81bd"], ["tampo", "Tampo", ["pillow", "matelasse"], "Costurado no corpo", "#f79646"]], {
faces: [["topo", "Tampo", "apoio", "matelasse", [0, 1, 0]], ["lado", "Faixa lateral", "vista", "faixa", [0, 0, 1], C.tec], ["baixo", "Base", "apoio", "corpo", [0, -1, 0]]],
ligacoes: [["corpo", "piso", "apoio"], ["tampo", "corpo", "encaixe"]], uso: { x0: D + "/2", x1: D + "/2 + 0.6", z0: "0", z1: E } }) };
}
function y(C) {
var D = C.W, E = C.D, F = C.H, G = C.mad, H = [], I = C.est + " = \"beliche\"", J = C.est + " = \"bicama\"", K = C.tubo, L = "nao(" + K + ")", M = "(" + D + "/2 - 0.0225)", N = "(" + E + " - 0.09)", O = E + "/2", P = [{ y: "Leito_1" }, { y: "Leito_2", quando: "se(" + I + "; 1; 0)" }];
function Q(X) { return P.map(function (Y) { var Z = { y: Y.y + " + " + X }; if (Y.quando) Z.quando = Y.quando; return Z; }); }
var R = [e("Leito_1", "se(" + I + "; 0.28; se(" + J + "; 0.3; max(0.12; " + F + "*0.42)))", "Do piso ao estrado de baixo"), e("Leito_2", "min(" + F + " - 0.4; 1.62)", "Do piso ao estrado de cima"),
e("Colchao_alt", "se(" + C.est + " = \"infantil\"; 0.1; 0.14)", "Colchão desenhado; não faz parte do produto"), e("Vao_z", N, "Entre as cabeceiras"), e("Escada_z", E + " - 0.42", "Início da escada")];
var S = [{ y: F + " - 0.1" }, { y: F + " - 0.22", quando: "se(" + F + " > 0.5; 1; 0)" }, { y: "Leito_1 + 0.3", quando: "se(" + I + "; 1; 0)" }, { y: "Leito_1 + 0.18", quando: "se(" + I + "; 1; 0)" }], T = [];
S.forEach(function (X) { ["0.0225", E + " - 0.0225"].forEach(function (Y) { var Z = { y: X.y, z: Y }; if (X.quando) Z.quando = X.quando; T.push(Z); }); });
H.push(
f("montante", "Montantes", "0.045", F, "0.045", { borda: "0.005", em: [{ x: M, z: "0.0225" }, { x: M, z: E + " - 0.0225" }], espelha: "x", material: G, visivel: L }),
f("tabua", "Tábuas das cabeceiras", D + " - 0.085", "0.085", "0.02", { borda: "0.004", em: T, material: G, visivel: L }),
f("lateral", "Laterais", "0.022", "0.12", "Vao_z + 0.01", { borda: "0.004", x: D + "/2 - 0.018", z: O, em: Q("-0.07"), espelha: "x", material: G, visivel: L }),
i("aco_montante", "Montantes de tubo de aço", [["0", "0", "0"], ["0", F, "0"]], "0.019", { em: [{ x: D + "/2 - 0.019", z: "0.019" }, { x: D + "/2 - 0.019", z: E + " - 0.019" }], espelha: "x", material: G, visivel: K }),
i("aco_travessa", "Travessas das cabeceiras", [["-(" + D + "/2 - 0.019)", "0.06", "0"], [D + "/2 - 0.019", "0.06", "0"]], "0.0125", { em: T, material: G, visivel: K }),
i("aco_lateral", "Laterais de tubo", [["0", "0", "0.019"], ["0", "0", E + " - 0.019"]], "0.0155", { x: D + "/2 - 0.019", em: Q("-0.02"), espelha: "x", material: G, visivel: K }),
f("ripa", "Ripas do estrado", D + " - 0.05", "0.016", "0.07", { borda: "0", canto: "0.003", y: "Leito_1 - 0.016", z: "0.12", repete: { n: 11, dz: "(Vao_z - 0.15)/10" }, material: m }),
f("ripa_2", "Ripas do estrado de cima", D + " - 0.05", "0.016", "0.07", { borda: "0", canto: "0.003", y: "Leito_2 - 0.016", z: "0.12", repete: { n: 11, dz: "(Vao_z - 0.15)/10" }, material: m, visivel: I }),
d("colchao", "Colchão (fora do fornecimento)", "almofada", { exata: 1, costura: "vivo", dx: D + " - 0.07", dy: "Colchao_alt - 0.0042", dz: "Vao_z - 0.01", canto: "0.05", coroa: "0.006", coroaB: "0", semente: 2, z: O, em: Q("0.0042"), material: n }),
d("travesseiro", "Travesseiro", "travesseiro", { dx: "min(0.6; " + D + " - 0.2)", dy: "0.36", espessura: "0.09", semente: 4, giroX: -90, z: "0.46", em: Q("Colchao_alt + 0.036"), material: C.roupa }));
var U = [{ y: "Leito_2 + 0.17" }, { y: "min(" + F + " - 0.07; Leito_2 + 0.3)" }], V = "max(3; arred(Leito_2/0.25; 0))";
H.push(
f("grade_fundo", "Grade do leito de cima", "0.02", "0.065", "Vao_z + 0.01", { borda: "0.004", x: "-(" + D + "/2 - 0.016)", z: O, em: U, material: G, visivel: j(I, L) }),
f("grade_frente", "Grade do lado da escada", "0.02", "0.065", "Escada_z - 0.035", { borda: "0.004", x: D + "/2 - 0.016", z: "(Escada_z + 0.04)/2", em: U, material: G, visivel: j(I, L) }),
f("escada_montante", "Montantes da escada", "0.022", "min(" + F + "; Leito_2 + 0.365)", "0.045", { borda: "0.004", x: D + "/2 - 0.0115", em: [{ z: "Escada_z + 0.022" }, { z: E + " - 0.068" }], material: G, visivel: j(I, L) }),
f("degrau", "Degraus", "0.021", "0.05", E + " - 0.09 - Escada_z", { borda: "0.005", x: D + "/2 - 0.0125", y: "Leito_2/(" + V + " + 0.5)", z: "(Escada_z + " + E + " - 0.046)/2", repete: { n: V + " - 1", dy: "Leito_2/(" + V + " + 0.5)" }, material: G, visivel: j(I, L) }),
i("aco_grade_fundo", "Grade do leito de cima", [["0", "0.03", "0.019"], ["0", "0.03", E + " - 0.019"]], "0.0094", { x: "-(" + D + "/2 - 0.019)", em: U, material: G, visivel: j(I, K) }),
i("aco_grade_frente", "Grade do lado da escada", [["0", "0.03", "0.019"], ["0", "0.03", "Escada_z + 0.02"]], "0.0094", { x: D + "/2 - 0.019", em: U, material: G, visivel: j(I, K) }),
i("aco_escada", "Montante da escada", [["0", "0", "0"], ["0", "min(" + F + "; Leito_2 + 0.37)", "0"]], "0.0125", { x: D + "/2 - 0.019", z: "Escada_z + 0.02", material: G, visivel: j(I, K) }),
i("aco_degrau", "Degraus", [["0", "0", "Escada_z + 0.02"], ["0", "0", E + " - 0.019"]], "0.0125", { x: D + "/2 - 0.019", y: "Leito_2/(" + V + " + 0.5)", repete: { n: V + " - 1", dy: "Leito_2/(" + V + " + 0.5)" }, material: G, visivel: j(I, K) }));
H.push(
f("aux_frente", "Frente da cama auxiliar", "0.018", "0.2", "Vao_z - 0.02", { borda: "0.003", x: D + "/2 - 0.0095", y: "0.025", z: O, material: C.frente || G, visivel: J }),
f("aux_fundo", "Estrado da cama auxiliar", D + " - 0.08", "0.02", "Vao_z - 0.05", { borda: "0", canto: "0.004", x: "0.01", y: "0.06", z: O, material: m, visivel: J }),
g("aux_rodizio", "Rodízios da auxiliar", "0.018", "0.06", { em: [{ x: D + "/2 - 0.09", z: "0.2" }, { x: D + "/2 - 0.09", z: E + " - 0.2" }, { x: "-(" + D + "/2 - 0.12)", z: "0.2" }, { x: "-(" + D + "/2 - 0.12)", z: E + " - 0.2" }], material: l, visivel: J }),
d("aux_colchao", "Colchão da auxiliar (fora do fornecimento)", "almofada", { exata: 1, costura: "vivo", dx: D + " - 0.11", dy: "0.1", dz: "Vao_z - 0.08", canto: "0.05", coroa: "0.004", coroaB: "0", semente: 2, x: "0.005", y: "0.085", z: O, material: n, visivel: J }));
function W(X) { return H.filter(function (Y) { return X.test(Y.id); }).map(function (Y) { return Y.id; }); }
return { calc: R, solidos: H, partesMoveis: [{ id: "auxiliar", nome: "Cama auxiliar", tipo: "gaveta", solidos: W(/^aux_/), vetor: { x: "1", y: "0", z: "0" }, curso: D + " - 0.06" }], ficha: c._ficha(H, [
["quadro", "Cabeceiras", W(/^(montante|tabua|aco_montante|aco_travessa)$/), "Apoiadas no piso", "#8a5a2b"], ["laterais", "Laterais e grades", W(/^(lateral|aco_lateral|grade_|aco_grade_)/), "Parafusadas nas cabeceiras", "#4f81bd"],
["escada", "Escada", W(/^(escada_|degrau|aco_escada|aco_degrau)/), "Parafusada na lateral", "#f79646"], ["estrado", "Estrados", W(/^ripa/), "Apoiados nas laterais", "#9bbb59"], ["auxiliar", "Cama auxiliar", W(/^aux_(frente|fundo|rodizio)/), "Sobre rodízios, debaixo da cama", "#8064a2"],
["colchao", "Colchões e travesseiros", ["colchao", "travesseiro", "aux_colchao"], "Soltos sobre o estrado", "#f2c53a"]], {
faces: [["topo", "Topo do colchão", "apoio", "colchao", [0, 1, 0]], ["lado", "Lateral", "vista", "lateral", [1, 0, 0], C.mad], ["piso", "Pés", "apoio", "montante", [0, -1, 0]]],
ligacoes: [["quadro", "piso", "apoio"], ["laterais", "quadro", "parafuso"], ["escada", "laterais", "parafuso"], ["estrado", "laterais", "apoio"], ["auxiliar", "piso", "apoio"], ["colchao", "estrado", "apoio"]], uso: { x0: D + "/2", x1: D + "/2 + 0.6", z0: "0", z1: E } }) };
}
function z(C, D) { var E = []; c._contorno(E, -C / 2, 0, C / 2, D, 0.07); c._contorno(E, -C / 2 + 0.05, 0.05, C / 2 - 0.05, D - 0.05, 0.05); return { linhas: E }; }
function A(C, D, E, F, G, H) {
var I = [], J = G > 1 ? 2 : 1, K, L = H ? Math.min(0.1, Math.max(0.03, D - F - 0.02)) : 0, M = Math.min(0.7, (E - 0.08) / J), N = L + 0.06, O = L + Math.min(0.62, F * 0.32);
c._contorno(I, -C / 2, 0, C / 2, D, 0.03); if (L) I.push(-C / 2, L, C / 2, L);
for (K = 0; K < J; K++) { var P = J === 1 ? 0 : (K ? 1 : -1) * E / 4; c._contorno(I, P - M / 2, N, P + M / 2, N + 0.4, 0.06); }
I.push(-E / 2, O, E / 2, O); I.push(-E / 2, O + 0.22, E / 2, O + 0.22);
return { linhas: I };
}
var B = { cama: w, beliche: y, colchao: x, simboloColchao: z, simboloCama: A, REDE: s };
a.CamasMoveis = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
