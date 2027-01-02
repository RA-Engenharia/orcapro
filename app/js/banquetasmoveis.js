/*RA:5b68554edf26ba9a75799b6eb3ba70f1:711470064582f063069f7804575f5c20*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require("./" + C); } catch (D) { return null; } } return null; }
var c = b("EstofadoMoveis", "estofadomoveis.js"), d = b("CadeirasMoveis", "cadeirasmoveis.js"); if (!c || !d) return;
var e = c._X, f = c._C, g = c._caixa, h = c._almo, i = c._disco, j = c._perna, k = c._tubo, l = c._e, m = d.AJ, n = "metal preto", o = "borracha preta";
function p(B) { return String(Math.round(B * 1e4) / 1e4); }
function q(B, C, D, E) { E.secoes = D.map(function (F) { return { y: F[0], x: F[1], z: F[2], perfil: { tipo: "retangulo", dx: F[3], dz: F[4], canto: E.canto || "0.005" } }; }); delete E.canto; return e(B, C, "transicao", E); }
function r(B, C, D) { return "((" + B + ") + ((" + C + ") - (" + B + "))*(" + D + "))"; }
function s(B, C, D, E, F) { var G = [], H; for (H = 0; H < 10; H++) G.push(["(" + D + ") + " + p(Math.cos(H * 36 * Math.PI / 180) * E), p(Math.sin(H * 36 * Math.PI / 180) * E)]); F.perfil = G; F.fechar = "perfil"; F.segmentos = 48; return e(B, C, "revolucao", F); }
function t(B, C) { return B.filter(function (D) { return C.test(D.id); }).map(function (D) { return D.id; }); }
function u(B) {
var C = B.W, D = B.D, E = "-" + D + "/2", F = D + "/2", G = "Topo_assento", H = "Apoio_pe", I = "Fracao_pe", J = d.cadeira(B);
function K(sa) { return B.est + " = \"" + sa + "\""; }
function L(sa) { return B.epe + " = \"" + sa + "\""; }
var M = K("quadro"), N = K("tubo"), O = K("envolvente"), P = K("concha"), Q = K("moldada"), R = K("redonda"), S = K("banco"), T = "Apoio_pe > 0", U = B.ass + " = \"madeira\"", V = B.ass + " = \"sela\"", W = L("torneado"), X = L("palito");
var Y = J.solidos.filter(function (sa) { return !/^(casca|bal_(tubo|piso|braco|apoio|almofada|encosto)|estrela|assento_trama|treno)/.test(sa.id); });
var Z = J.calc.filter(function (sa) { return sa.nome !== "Topo_assento" && sa.nome !== "Costas"; });
Z.unshift(f("Topo_assento", "se(" + R + " ou " + S + "; " + B.H + "; " + B.hs + ")", "Do piso ao topo do assento"), f("Costas", "max(0.05; " + B.H + " - Topo_assento)", "Do assento ao topo do encosto"));
Z.push(f("Apoio_pe", "se(Topo_assento > 0.55; max(0.16; Topo_assento - 0.45); 0)", "Do piso ao apoio dos pés: 45 cm abaixo do assento (usual; a ficha não traz)"), f("Fracao_pe", "Apoio_pe/Topo_assento", "Altura do apoio na perna", "numero"),
f("Diametro_util", "se(" + B.diam + " > 0; " + B.diam + "; min(" + C + "; " + D + "))", "Do assento redondo"));
function _(sa, ta, ua, va, wa, xa, ya) {
var za = H + " + " + (xa === "tubo" ? "0" : "0.045"), Aa = "2*" + ta, Ba = "(" + ua + ") - (" + va + ")", Ca = [];
if (xa === "tubo") Ca.push(k(sa + "_frente", "Apoio dos pés e trava de trás", [["-" + ta, "0", "0"], [ta, "0", "0"]], "0.008", { y: H, em: [{ z: ua }, { z: va }], material: ya, visivel: l(wa, T) }), k(sa + "_lado", "Travas de lado", [["0", "0", va], ["0", "0", ua]], "0.008", { x: ta, y: za, espelha: "x", material: ya, visivel: l(wa, T) }));
else Ca.push(g(sa + "_frente", "Apoio dos pés e trava de trás", Aa, "0.036", "0.021", { borda: "0.004", y: H + " - 0.018", em: [{ z: ua }, { z: va }], material: ya, visivel: l(wa, T) }), g(sa + "_lado", "Travas de lado", "0.021", "0.032", Ba, { borda: "0.004", x: ta, y: za + " - 0.016", z: "((" + ua + ") + (" + va + "))/2", espelha: "x", material: ya, visivel: l(wa, T) }));
Y = Y.concat(Ca);
}
var $ = E + " + Inclina + 0.018", aa = "(Apoio_pe/Base_y)";
_("qua_apoio", "(" + C + "/2 - " + p((m.qfx0 + m.qfx1) / 2) + ")", r(F + " - " + p(m.qfz0), F + " - " + p(m.qfz1), I), r(E + " + " + p(m.qtz0), $, I), M, "ripa", B.mad);
_("tub_apoio", "(" + C + "/2 - 0.022)", r(F + " - 0.012", F + " - 0.04", I), r(E + " + 0.012", $, I), N, "tubo", B.mad);
_("pal_apoio", r(C + "/2 - 0.02", C + "/2 - 0.12", aa), r(F + " - 0.03", F + " - 0.15", aa), "0 - " + r(F + " - 0.03", F + " - 0.15", aa), l(P + " ou " + O, X), "ripa", B.mad);
_("tbo_apoio", r(C + "/2 - 0.016", C + "/2 - 0.085", aa), r(F + " - 0.02", F + " - 0.12", aa), "0 - " + r(F + " - 0.02", F + " - 0.12", aa), l(P + " ou " + O, L("tubo")), "tubo", B.mad);
_("env_apoio", r(C + "/2 - " + p(m.efx0), C + "/2 - " + p(m.efx1), aa), r(F + " - " + p(m.efz0), F + " - " + p(m.efz1), aa), r(E + " + " + p(m.etz0), E + " + " + p(m.etz1), aa), l(O, L("reto") + " ou " + B.epe + " = \"\""), "ripa", B.mad);
Y.push(k("mol_apoio", "Apoio dos pés cromado", [["-(" + C + "/2 - 0.045)", "0", "0"], [C + "/2 - 0.045", "0", "0"]], "0.009", { y: H, z: F + " - 0.1", repete: { n: 2, dz: "-(" + D + " - 0.25)" }, material: "inox", visivel: l(Q, T) }),
j("bal_apoio_pe", "Apoio dos pés torneado", [["0", "0", "0", "0.009"], ["(" + C + "/2 - 0.045)", "0", "0", "0.0145"], ["(" + C + " - 0.09)", "0", "0", "0.009"]], { giroZ: -90, x: "-(" + C + "/2 - 0.045)", y: H, z: r(F + " - " + p(m.bfz0), F + " - " + p(m.bfz1), I), material: B.mad, visivel: l(K("balaustre"), T) }));
var ba = "Diametro_util", ca = "max(" + ba + "/2*0.74; (" + C + "/2 - 0.0165))", da = "(" + ba + "/2*0.62)", ea = C + " > " + ba + " + 0.03", fa = "se(" + ea + "; " + C + "/2 - 0.0165; " + ba + "/2*0.66)", ga = "se(" + ea + "; " + D + "/2 - 0.0165; " + ba + "/2*0.66)", ha = "(" + ba + "/2*0.54)";
Z.push(f("Redonda_pe", r(fa, ha, I), "Meia distância entre pés na altura do apoio"), f("Redonda_pez", r(ga, ha, I), "O mesmo, na profundidade"));
Y.push(
e("red_assento", "Assento redondo estofado", "revolucao", { perfil: [["0", "0"], [ba + "/2 - 0.012", "0"], [ba + "/2 - 0.003", "0.004"], [ba + "/2 - 0.0035", "0.012"], [ba + "/2 - 0.0005", "0.03"], [ba + "/2 - 0.0035", "0.05"], [ba + "/2 - 0.0045", "0.057"], [ba + "/2 - 0.012", "0.0655"], [ba + "/2 - 0.035", "0.0745"], [ba + "*0.3", "0.0815"], [ba + "*0.15", "0.0845"], ["0", "0.085"]], segmentos: 64, y: G + " - 0.085", material: B.tec, visivel: l(R, "nao(" + U + ")") }),
s("red_vivo", "Vivo da costura", ba + "/2 - 0.0042", 0.0038, { em: [{ y: G + " - 0.0295" }, { y: G + " - 0.075" }], material: B.tec, visivel: l(R, "nao(" + U + ")") }),
i("red_base", "Aro do assento", ba + "/2 - 0.018", "0.034", { borda: "0.004", bordaBaixo: "0.004", y: G + " - 0.117", material: B.mad, visivel: l(R, "nao(" + U + ")") }),
i("red_madeira", "Assento redondo de madeira", ba + "/2", "0.034", { borda: "0.011", bordaBaixo: "0.007", y: G + " - 0.034", material: B.lam, visivel: l(R, U) }),
j("red_perna", "Pés", [["0.005", fa, ga, "0.0125"], [G + "*0.5", r(fa, ha, "0.5"), r(ga, ha, "0.5"), "se(" + W + "; 0.019; 0.0135)"], [G + " - se(" + U + "; 0.03; 0.1)", ha, ha, "se(" + W + "; 0.0155; 0.0145)"]], { espelha: "xz", material: B.mad, visivel: R }),
i("red_sapata", "Ponteiras", "0.0165", "0.016", { borda: "0.002", x: fa, z: ga, espelha: "xz", material: o, visivel: R }),
s("red_anel", "Anel de apoio dos pés", "raiz(Redonda_pe^2 + Redonda_pez^2) + 0.004", 0.0095, { y: H, material: B.mad, visivel: l(R, l("nao(" + W + ")", T)) }),
j("red_trava", "Travessas torneadas", [["0", "0", "0", "0.0075"], ["Redonda_pe", "0", "0", "0.0125"], ["2*Redonda_pe", "0", "0", "0.0075"]], { giroZ: -90, x: "-Redonda_pe", y: H, z: "Redonda_pez", repete: { n: 2, dz: "-2*Redonda_pez" }, material: B.mad, visivel: l(R, l(W, T)) }),
j("red_trava_lado", "Travessas torneadas de lado", [["0", "0", "0", "0.0075"], ["Redonda_pez", "0", "0", "0.0125"], ["2*Redonda_pez", "0", "0", "0.0075"]], { giroZ: -90, rot: 90, x: "Redonda_pe", y: H + " + 0.05", z: "Redonda_pez", espelha: "x", material: B.mad, visivel: l(R, l(W, T)) }));
var ia = "(" + W + " ou " + X + " ou " + V + ")", ja = "se(" + V + "; " + D + " - 0.045; " + D + ")", ka = G + " - se(" + V + "; 0.05; se(" + U + "; 0.034; 0.075))", la = "se(" + ia + "; " + C + "/2 - 0.019; " + C + "/2 - 0.022)", ma = "se(" + ia + "; " + D + "/2 - 0.015; " + D + "/2 - 0.022)", na = "se(" + ia + "; " + C + "/2 - 0.062; " + C + "/2 - 0.022)", oa = "se(" + ia + "; " + D + "/2 - 0.055; " + D + "/2 - 0.022)";
Y.push(
e("ban_assento", "Assento estofado", "almofada", h({ exata: 1, dx: C, dy: "0.065", dz: D, canto: "0.03", coroa: "0.02", coroaB: "0", semente: 6, y: G + " - 0.065", material: B.tec, visivel: l(S, "nao(" + U + " ou " + V + ")") })),
g("ban_base", "Base de compensado do assento", "2*(" + na + ") + 0.018", "0.012", "2*(" + oa + ") + 0.018", { canto: "0.006", borda: "0.001", y: G + " - 0.076", material: n, visivel: l(S, "nao(" + U + " ou " + V + ")") }),
g("ban_madeira", "Assento de madeira", C, "0.034", D, { canto: "0.03", borda: "0.008", y: G + " - 0.034", material: B.lam, visivel: l(S, U) }),
e("ban_sela", "Assento em sela", "concha", { rede: [[[0, 0.15, 10], [6, 1.6, 10], [9.4, 8.6, 10], [10, 9.4, 10]], [[0, 0, 5], [6, 1.5, 5], [9.4, 8.6, 5], [10, 9.6, 5]], [[0, 0.15, 0], [6, 1.6, 0], [9.4, 8.6, 0], [10, 9.4, 0]]], simetrico: 1, nu: 18, nv: 8, dx: C, dy: "0.056", dz: ja, espessura: "0.03", y: G + " - 0.056", material: B.lam, visivel: l(S, V) }),
q("ban_perna", "Pés", [["0.004", la, ma, "se(" + ia + "; 0.032; 0.02)", "se(" + ia + "; 0.03; 0.02)"], [ka + " + 0.004", na, oa, "se(" + ia + "; 0.04; 0.02)", "se(" + ia + "; 0.036; 0.02)"]], { canto: "0.0025", espelha: "xz", material: B.mad, visivel: S }),
g("ban_sapata", "Sapatas", "0.02", "0.005", "0.02", { borda: "0", x: la, z: ma, espelha: "xz", material: o, visivel: S }),
g("ban_aba", "Travessas sob o assento: frente e fundo", "2*(" + na + ")", "se(" + ia + "; 0.05; 0.02)", "0.02", { borda: "0.002", y: ka + " - se(" + ia + "; 0.05; 0.02)", z: oa, repete: { n: 2, dz: "-2*(" + oa + ")" }, material: B.mad, visivel: S }),
g("ban_aba_lado", "Travessas sob o assento: lados", "0.02", "se(" + ia + "; 0.05; 0.02)", "2*(" + oa + ")", { borda: "0.002", x: na, y: ka + " - se(" + ia + "; 0.05; 0.02)", espelha: "x", material: B.mad, visivel: S }));
Z.push(f("Banco_pe", r(la, na, I), "Meia distância entre pés na altura do apoio"), f("Banco_pez", r(ma, oa, I), "O mesmo, na profundidade"));
Y.push(g("ban_apoio", "Apoio dos pés e trava de trás", "2*Banco_pe", "0.022", "0.019", { borda: "0.003", y: H + " - 0.011", z: "Banco_pez", repete: { n: 2, dz: "-2*Banco_pez" }, material: B.mad, visivel: l(S, T) }),
g("ban_apoio_lado", "Travas de lado", "0.019", "0.022", "2*Banco_pez", { borda: "0.003", x: "Banco_pe", y: H + " + se(" + ia + "; 0.045; -0.011)", espelha: "x", material: B.mad, visivel: l(S, T) }));
var pa = t(Y, /assento|madeira$|_sela$|^concha$|red_base/), qa = t(Y, /^(ripa|quadro_palha|palha|encosto|lamina|bal_topo|env_encosto|mol_encosto|vareta)/), ra = Y.map(function (sa) { return sa.id; }).filter(function (sa) { return pa.indexOf(sa) < 0 && qa.indexOf(sa) < 0; });
return { calc: Z, solidos: Y, ficha: c._ficha(Y, [["pes", "Pés e quadro", ra, "Encaixe colado na madeira; solda no aço", "#8a5a2b"], ["assento", "Assento", pa, "Parafusado por baixo", "#f79646"], ["encosto", "Encosto", qa, "Encaixado nos montantes ou parafusado no quadro", "#4f81bd"]], {
faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], B.tec], ["tras", "Costas", "vista", "perna_tras", [0, 0, -1], B.mad], ["piso", "Pés", "apoio", "sapata", [0, -1, 0]]],
ligacoes: [["pes", "piso", "apoio"], ["assento", "pes", "parafuso"], ["encosto", "pes", "encaixe"]], uso: { x0: "-" + C + "/2", x1: C + "/2", z0: F, z1: F + " + 0.6" } }) };
}
function v(B) {
var C = B.W, D = B.D, E = B.H, F = B.est + " = \"estofada\" ou " + B.est + " = \"\"", G = [], H = l(F, B.rel + " <> \"lisa\" e " + B.rel + " <> \"\"");
function I(X) { return B.est + " = \"" + X + "\""; }
var J = I("palha"), K = I("ripas"), L = I("tiras"), M = I("moldura"), N = I("chapeu"), O = I("criados"), P = J + " ou " + K + " ou " + L, Q = "min(" + D + "; 0.07)";
var R = [f("Painel_base", "se(" + E + " > 0.75; max(0.4; " + E + "*0.4); 0)", "Do piso ao começo da parte que aparece: o resto fica atrás do colchão"), f("Vao_cabeceira", C + " - 0.13", "Entre os montantes"),
f("Colunas_tira", "max(6; arred(Vao_cabeceira/0.115/2)*2)", "Tiras em pé", "numero"), f("Linhas_tira", "max(4; arred((" + E + " - Painel_base - 0.11)/0.115/2)*2)", "Tiras deitadas", "numero"), f("Passo_tira", "Vao_cabeceira/Colunas_tira", "Largura de cada tira"), f("Passo_linha", "(" + E + " - Painel_base - 0.11)/Linhas_tira", "Altura de cada tira"),
f("Ripas_cab", "max(4; arred((" + E + " - Painel_base - 0.07)/0.075))", "Ripas deitadas", "numero"), f("Criado_largura", "max(0.3; (" + C + " - 1.62)/2)", "De cada criado"), f("Fundo_painel", "min(" + D + "; 0.06)", "Espessura do painel")];
G.push(
e("painel_estofado", "Painel estofado", "corpo", { dx: C, dy: E + " - Painel_base - 0.0022", dz: D + " - se(" + H + "; 0.022; 0)", canto: "0.014", borda: "min(0.016; " + D + "*0.3)", costura: "@Costura", y: "Painel_base + 0.0022", z: "(" + D + " - se(" + H + "; 0.022; 0))/2", material: B.tec, visivel: F }),
g("pe_estofado", "Pés de madeira atrás do colchão", "0.07", "Painel_base + 0.1", "0.02", { borda: "0.002", x: C + "/2 - 0.15", z: "0.011", espelha: "x", material: B.mad, visivel: l(F, "Painel_base > 0") }));
[["canelada", "canelado", "0.12"], ["botone", "botone", "0.2"], ["capitone", "capitone", "0.2"]].forEach(function (X) { G.push(e("painel_" + X[0], "Frente em relevo", "painel", { dx: C + " - 0.05", dy: E + " - Painel_base - 0.05", espessura: "0.04", padrao: X[1], passo: X[2], y: "Painel_base + 0.025", z: D + " - 0.04", material: B.tec, visivel: l(F, B.rel + " = \"" + X[0] + "\"") })); });
G.push(
g("quadro_montante", "Montantes", "0.065", E, Q, { borda: "0.006", x: C + "/2 - 0.0325", z: D + "/2", espelha: "x", material: B.mad, visivel: P }),
g("quadro_topo", "Travessa de cima", "Vao_cabeceira + 0.02", "0.055", Q + "*0.86", { borda: "0.005", y: E + " - 0.058", z: D + "/2", material: B.mad, visivel: P }),
g("quadro_pe", "Travessa de baixo", "Vao_cabeceira + 0.02", "0.055", Q + "*0.86", { borda: "0.005", y: "Painel_base", z: D + "/2", material: B.mad, visivel: P }),
g("quadro_divisa", "Divisões do quadro", "0.045", E + " - Painel_base - 0.1", Q + "*0.8", { borda: "0.004", x: "-Vao_cabeceira/6", y: "Painel_base + 0.05", z: D + "/2", repete: { n: 2, dx: "Vao_cabeceira/3" }, material: B.mad, visivel: J }),
g("palha", "Palhinha trançada", "Vao_cabeceira + 0.01", E + " - Painel_base - 0.1", "0.004", { borda: "0", canto: "0.002", y: "Painel_base + 0.05", z: D + "/2", material: "palha natural", visivel: J }),
g("ripa", "Ripas", "Vao_cabeceira + 0.02", "(" + E + " - Painel_base - 0.113)/Ripas_cab - 0.014", Q + "*0.55", { borda: "0.004", y: "Painel_base + 0.062", z: D + "/2", repete: { n: "Ripas_cab", dy: "(" + E + " - Painel_base - 0.113)/Ripas_cab" }, material: B.mad, visivel: K }));
function S(X, Y, Z, _) {
var $ = { rede: _ ? [[[0, 0, 10], [7, 0, 9], [10, 0, 0]], [[0, 10, 10], [7, 10, 9], [10, 10, 0]]] : [[[0, 0, 0], [10, 0, 0]], [[0, 1.5, 9], [10, 1.5, 9]], [[0, 5, 10], [10, 5, 10]], [[0, 8.5, 9], [10, 8.5, 9]], [[0, 10, 0], [10, 10, 0]]], simetrico: 1, nu: _ ? 8 : 2, nv: _ ? 2 : 8,
dx: _ ? "Passo_tira + 0.012" : "Passo_tira - 0.007", dy: _ ? "Passo_linha - 0.007" : "Passo_linha + 0.012", dz: "0.011", espessura: "0.0035", x: "-Vao_cabeceira/2 + Passo_tira*" + (Y + 0.5), y: "Painel_base + 0.055 + Passo_linha*" + Z + (_ ? " + 0.0035" : " - 0.006"), z: D + "/2 + 0.006",
repete: [{ n: "Colunas_tira/2", dx: "2*Passo_tira" }, { n: "Linhas_tira/2", dy: "2*Passo_linha" }], material: B.det, pano: 1, visivel: L };
return e(X, _ ? "Tiras deitadas" : "Tiras em pé", "concha", $);
}
G.push(S("tira_d1", 0, 0, true), S("tira_d2", 1, 1, true), S("tira_p1", 1, 0, false), S("tira_p2", 0, 1, false));
var T = ["-" + C + "/3 + 0.04", "0", C + "/3 - 0.04"], U = C + "/3 - 0.17", V = E + " - Painel_base - 0.24";
G.push(
g("mdf_painel", "Painel", C + " - se(" + N + "; 0.03; se(" + M + "; 0.05; 0))", E + " - se(" + M + "; 0.045; se(" + N + "; 0.015; 0))", "se(" + M + "; 0.022; 0.018)", { borda: "0.002", z: "se(" + M + "; 0.022; 0.018)/2", material: B.mad, visivel: M + " ou " + N + " ou " + O }),
g("moldura_montante", "Montantes", "0.085", E + " - 0.045", "0.045", { borda: "0.006", x: C + "/2 - 0.0675", z: "0.0225", espelha: "x", material: B.mad, visivel: M }),
g("moldura_topo", "Cimalha", C, "0.03", D, { borda: "0.01", bordaBaixo: "0.004", y: E + " - 0.03", z: D + "/2", material: B.mad, visivel: M }),
g("moldura_topo2", "Filete da cimalha", C + " - 0.03", "0.022", "0.06", { borda: "0.002", bordaBaixo: "0.01", canto: "0.012", y: E + " - 0.05", z: "0.03", material: B.mad, visivel: M }),
g("almofada_deitada", "Molduras aplicadas", U, "0.022", "0.014", { borda: "0.003", canto: "0.0045", em: T.map(function (X) { return { x: X }; }), y: "Painel_base + 0.06", z: "0.028", repete: { n: 2, dy: V }, material: B.mad, visivel: M }),
g("almofada_pe", "Molduras aplicadas em pé", "0.022", V + " + 0.022", "0.014", { borda: "0.003", canto: "0.0045", em: [0, 1, 2, 3, 4, 5].map(function (X) { return { x: "(" + T[X >> 1] + ") " + (X % 2 ? "+" : "-") + " ((" + U + ")/2 - 0.011)" }; }), y: "Painel_base + 0.06", z: "0.028", material: B.mad, visivel: M }),
g("chapeu", "Chapéu", C, "0.015", D, { borda: "0.0015", y: E + " - 0.015", z: D + "/2", material: B.mad, visivel: N }),
g("chapeu_lado", "Laterais do chapéu", "0.015", E + " - 0.015", D + " - 0.004", { borda: "0.001", canto: "0.002", x: C + "/2 - 0.0075", z: "(" + D + " - 0.004)/2", espelha: "x", material: B.mad, visivel: N }),
g("chapeu_testa", "Testeira", C + " - 0.03", "0.06", "0.015", { borda: "0.001", y: E + " - 0.075", z: D + " - 0.012", material: B.mad, visivel: N }),
g("chapeu_friso", "Frisos do painel", C + " - 0.03", "0.004", "0.003", { borda: "0", canto: "0.001", y: "0.55", z: "0.0192", repete: { n: 3, dy: "(" + E + " - 0.63)/3" }, material: n, visivel: N }),
g("criado_corpo", "Criados", "Criado_largura", "0.36", D + " - 0.036", { borda: "0.001", canto: "0.002", x: C + "/2 - Criado_largura/2", y: "0.22", z: "0.018 + (" + D + " - 0.036)/2", espelha: "x", material: B.mad, visivel: O }),
g("criado_tampo", "Tampos dos criados", "Criado_largura", "0.018", D, { borda: "0.0015", x: C + "/2 - Criado_largura/2", y: "0.58", z: D + "/2", espelha: "x", material: B.mad, visivel: O }),
g("criado_friso", "Frisos do painel", "0.004", E, "0.003", { borda: "0", canto: "0.001", x: "-(" + C + "/2 - Criado_largura)", z: "0.0192", repete: { n: 4, dx: "(" + C + " - 2*Criado_largura)/3" }, material: n, visivel: O }));
var W = [];
["e", "d"].forEach(function (X, Y) { [0, 1].forEach(function (Z) { var _ = "gaveta_" + X + (Z + 1), $ = (Y ? "" : "-") + "(" + C + "/2 - Criado_largura/2)", aa = "0.226 + " + p(Z * 0.177);
G.push(g(_, "Gaveta " + (Y ? "direita" : "esquerda") + (Z ? " de cima" : " de baixo"), "Criado_largura - 0.008", "0.171", "0.016", { borda: "0.001", canto: "0.002", x: $, y: aa, z: D + " - 0.009", material: B.mad, visivel: O }), i(_ + "_puxador", "Puxador", "0.011", "0.018", { borda: "0.003", giroX: 90, x: $, y: aa + " + 0.086", z: D + " - 0.0195", material: n, visivel: O }));
W.push({ id: _, nome: "Gaveta " + (Y ? "direita" : "esquerda") + (Z ? " de cima" : " de baixo"), tipo: "gaveta", solidos: [_, _ + "_puxador"], vetor: { x: "0", y: "0", z: "1" }, curso: "max(0.1; " + D + " - 0.12)" }); }); });
return { calc: R, solidos: G, partesMoveis: B.gavetas === false ? undefined : W, ficha: c._ficha(G, [
["quadro", "Quadro e painel", t(G, /^(quadro_|mdf_|moldura_|almofada_|chapeu|pe_estofado)/), "Parafusado na parede ou na base da cama", "#8a5a2b"], ["estofado", "Estofado", t(G, /^painel_/), "Grampeado no painel", "#f79646"], ["vao", "Palha, ripas ou tiras", t(G, /^(palha|ripa|tira_)/), "Presas no quadro", "#4f81bd"], ["criados", "Criados e gavetas", t(G, /^(criado_|gaveta_)/), "Parafusados no painel; gavetas em corrediça", "#9bbb59"]], {
faces: [["frente", "Frente", "vista", "painel_estofado", [0, 0, 1], B.tec], ["parede", "Costas", "parede", "painel_estofado", [0, 0, -1]]], ligacoes: [["quadro", "parede", "parafuso"], ["estofado", "quadro", "parafuso"], ["vao", "quadro", "encaixe"], ["criados", "quadro", "parafuso"]], uso: { x0: "-" + C + "/2", x1: C + "/2", z0: D, z1: D + " + 0.6" } }) };
}
function w(B) {
var C = B.W, D = B.D, E = B.H, F = B.est + " = \"tubo\" ou " + B.est + " = \"\"", G = B.est + " = \"estofada\"", H = B.est + " = \"dobravel\"", I = "-" + D + "/2", J = D + "/2", K = [], L = l(G, B.rel + " <> \"lisa\" e " + B.rel + " <> \"\"");
var M = [f("Espuma_leito", "se(" + G + "; 0.1; 0.065)", "Espessura do estofado do leito"), f("Parte_cabeca", "se(" + H + "; " + D + "/2; min(0.62; " + D + "*0.35))", "Comprimento da parte que levanta"), f("Dobradica", I + " + Parte_cabeca", "Onde a cabeceira gira"), f("Base_leito", E + " - Espuma_leito", "Do piso ao apoio do estofado")];
function N(U, V, W, X, Y) { return e(U, V, "almofada", h({ exata: 1, dx: C, dy: "Espuma_leito", dz: W, canto: "0.035", coroa: "0.012", coroaB: "0", barriga: "0.004", semente: Y, y: "Base_leito", z: X, material: B.tec })); }
K.push(N("leito", "Estofado do leito", D + " - Parte_cabeca - 0.002", "(Dobradica + 0.002 + " + J + ")/2", 3), N("leito_cabeca", "Estofado da cabeça", "Parte_cabeca - 0.002", "(Dobradica - 0.002 + " + I + ")/2", 9));
var O = C + "/2 - 0.03";
K.push(
g("tb_tampo", "Chapa do leito", C + " - 0.03", "0.012", D + " - Parte_cabeca - 0.02", { borda: "0.002", y: "Base_leito - 0.012", z: "(Dobradica + " + J + ")/2", material: B.mad, visivel: F }),
g("tb_tampo_cabeca", "Chapa da cabeça", C + " - 0.03", "0.012", "Parte_cabeca - 0.02", { borda: "0.002", y: "Base_leito - 0.012", z: "(Dobradica + " + I + ")/2", material: B.mad, visivel: F }),
k("tb_quadro", "Quadro do leito", [["-(" + O + ")", "0", I + " + 0.03"], [O, "0", I + " + 0.03"], [O, "0", J + " - 0.03"], ["-(" + O + ")", "0", J + " - 0.03"]], "0.014", { curva: "0.03", fechado: 1, y: "Base_leito - 0.027", material: B.mad, visivel: F }),
k("tb_pe", "Pés de tubo", [["0", "0.012", "0"], ["0", "Base_leito - 0.03", "0"]], "0.0159", { x: O, z: D + "/2 - 0.12", espelha: "xz", material: B.mad, visivel: F }),
i("tb_ponteira", "Ponteiras de borracha", "0.02", "0.03", { borda: "0.003", x: O, z: D + "/2 - 0.12", espelha: "xz", material: o, visivel: F }),
k("tb_travessa", "Travessas de baixo", [["0", "0", "-(" + D + "/2 - 0.12)"], ["0", "0", D + "/2 - 0.12"]], "0.0111", { x: O, y: "0.17", espelha: "x", material: B.mad, visivel: F }),
k("tb_travessa_ponta", "Travessas das pontas", [["-(" + O + ")", "0", "0"], [O, "0", "0"]], "0.0111", { y: "0.17", z: D + "/2 - 0.12", espelha: "z", material: B.mad, visivel: F }),
k("tb_lencol", "Suporte do lençol de papel", [["-(" + C + "/2 - 0.07)", "Base_leito - 0.03", I + " + 0.03"], ["-(" + C + "/2 - 0.07)", "Base_leito - 0.13", I + " + 0.04"], [C + "/2 - 0.07", "Base_leito - 0.13", I + " + 0.04"], [C + "/2 - 0.07", "Base_leito - 0.03", I + " + 0.03"]], "0.006", { curva: "0.02", material: B.mad, visivel: F }),
k("tb_cremalheira", "Cremalheira da cabeça", [["0", "Base_leito - 0.16", "Dobradica - 0.1"], ["0", "Base_leito - 0.02", "Dobradica - Parte_cabeca*0.72"]], "0.007", { x: C + "/2 - 0.08", espelha: "x", material: B.mad, visivel: F }),
k("tb_apoio_cremalheira", "Travessa da cremalheira", [["-(" + O + ")", "0", "0"], [O, "0", "0"]], "0.0095", { y: "Base_leito - 0.16", z: "Dobradica - 0.1", material: B.mad, visivel: F }),
k("tb_apoio_lado", "Apoios da travessa", [["0", "Base_leito - 0.16", "Dobradica - 0.1"], ["0", "Base_leito - 0.03", "Dobradica - 0.1"]], "0.0095", { x: O, espelha: "x", material: B.mad, visivel: F }),
g("tb_gaveteiro", "Caixa da gaveta", C + " - 0.12", "0.13", "0.4", { borda: "0.002", y: "Base_leito - 0.175", z: J + " - 0.25", material: B.mad, visivel: l(F, B.gav) }),
g("tb_gaveta", "Gaveta", C + " - 0.13", "0.115", "0.012", { borda: "0.002", y: "Base_leito - 0.168", z: J + " - 0.044", material: "inox", visivel: l(F, B.gav) }),
k("tb_gaveta_puxador", "Puxador", [["-0.06", "0", "0"], ["-0.06", "0", "0.022"], ["0.06", "0", "0.022"], ["0.06", "0", "0"]], "0.004", { curva: "0.008", y: "Base_leito - 0.11", z: J + " - 0.039", material: "inox", visivel: l(F, B.gav) }));
var P = "Base_leito - 0.17";
K.push(
e("es_caixa", "Caixa estofada", "corpo", { dx: C + " - se(" + L + "; 0.07; 0.012)", dy: P, dz: D + " - se(" + L + "; 0.07; 0.012)", canto: "0.02", y: "0.17", material: B.tec, visivel: G }),
j("es_pe", "Pés torneados", [["0.004", "0.012", "0.012", "0.017"], ["0.05", "0.008", "0.008", "0.021"], ["0.15", "0", "0", "0.029"], ["0.172", "0", "0", "0.029"]], { x: C + "/2 - 0.075", z: D + "/2 - 0.075", espelha: "xz", material: B.mad, visivel: G }),
e("es_canto", "Cantos estofados", "corpo", { dx: "0.056", dy: P, dz: "0.056", canto: "0.02", x: C + "/2 - 0.0345", z: D + "/2 - 0.0345", y: "0.17", espelha: "xz", material: B.tec, visivel: L }),
i("es_sapata", "Sapatas", "0.0155", "0.005", { borda: "0", x: C + "/2 - 0.063", z: D + "/2 - 0.063", espelha: "xz", material: o, visivel: G }));
[["botone", "0.19"], ["capitone", "0.17"]].forEach(function (U) { var V = l(G, B.rel + " = \"" + U[0] + "\"");
K.push(e("es_lado_" + U[0], "Lados em relevo", "painel", { dx: D + " - 0.1", dy: P, espessura: "0.045", padrao: U[0], passo: U[1], em: [{ x: C + "/2 - 0.052", rot: 90 }, { x: "-(" + C + "/2 - 0.052)", rot: -90 }], y: "0.17", material: B.tec, visivel: V }),
e("es_ponta_" + U[0], "Pontas em relevo", "painel", { dx: C + " - 0.1", dy: P, espessura: "0.045", padrao: U[0], passo: U[1], em: [{ z: D + "/2 - 0.052" }, { z: "-(" + D + "/2 - 0.052)", rot: 180 }], y: "0.17", material: B.tec, visivel: V })); });
var Q = D + "/2 - 0.16", R = "Base_leito";
K.push(
g("do_quadro", "Quadros das metades: lados", "0.024", "0.07", D + "/2 - 0.006", { borda: "0.003", x: C + "/2 - 0.025", y: R + " - 0.07", z: D + "/4", espelha: "xz", material: B.mad, visivel: H }),
g("do_ponta", "Quadros das metades: pontas", C + " - 0.07", "0.07", "0.022", { borda: "0.003", y: R + " - 0.07", em: [{ z: J + " - 0.02" }, { z: I + " + 0.02" }, { z: "0.014" }, { z: "-0.014" }], material: B.mad, visivel: H }),
g("do_pe", "Pés: parte de cima", "0.045", R + "*0.62", "0.02", { borda: "0.003", x: C + "/2 - 0.06", y: R + "*0.38 - 0.02", z: Q, espelha: "xz", material: B.mad, visivel: H }),
g("do_pe_baixo", "Pés: parte que regula", "0.045", R + "*0.56", "0.02", { borda: "0.003", x: C + "/2 - 0.06", y: "0.012", z: Q + " - 0.0205", espelha: "xz", material: B.mad, visivel: H }),
g("do_sapata", "Sapatas de borracha", "0.05", "0.014", "0.026", { borda: "0.002", x: C + "/2 - 0.06", z: Q + " - 0.0205", espelha: "xz", material: o, visivel: H }),
i("do_manipulo", "Manípulos de regulagem", "0.017", "0.02", { borda: "0.004", giroX: 90, x: C + "/2 - 0.06", y: R + "*0.44", z: Q + " + 0.008", repete: { n: 2, dy: "0.07" }, espelha: "xz", material: n, visivel: H }),
g("do_trava", "Travessas dos pés", C + " - 0.12", "0.05", "0.018", { borda: "0.003", y: R + "*0.62", z: Q + " + 0.019", espelha: "z", material: B.mad, visivel: H }),
k("do_cabo", "Cabos de aço", [["0", "0.2", "-(" + Q + ")"], ["0", R + " - 0.06", "0"], ["0", "0.2", Q]], "0.0022", { x: C + "/2 - 0.09", espelha: "x", material: "inox", visivel: H }),
i("do_dobradica", "Dobradiças do meio", "0.008", "0.05", { giroZ: 90, x: C + "/2 - 0.07", y: R + " - 0.072", espelha: "x", material: "inox", visivel: H }));
var S = ["leito_cabeca", "tb_tampo_cabeca"], T = [{ id: "cabeca", nome: "Cabeceira que levanta", tipo: "basculante", solidos: S, eixo: { x: "0", y: "Base_leito", z: "Dobradica" }, angulo: "se(" + H + "; 0; 45)", sentido: 1, visivel: "nao(" + H + ")" }, { id: "gaveta", nome: "Gaveta", tipo: "gaveta", solidos: ["tb_gaveta", "tb_gaveta_puxador"], vetor: { x: "0", y: "0", z: "1" }, curso: "0.28" }];
T.forEach(function (U) { delete U.visivel; });
return { calc: M, solidos: K, partesMoveis: T, ficha: c._ficha(K, [["base", "Base", t(K, /^(tb_(quadro|pe|ponteira|travessa|lencol|apoio|gaveteiro|tampo$)|es_|do_)/), "Soldada no aço; parafusada na madeira", "#4f81bd"], ["leito", "Leito", ["leito"], "Parafusado na base", "#f79646"], ["cabeca", "Cabeceira", ["leito_cabeca", "tb_tampo_cabeca", "tb_cremalheira"], "Dobradiça na base e cremalheira", "#c0504d"], ["gaveta", "Gaveta", ["tb_gaveta", "tb_gaveta_puxador"], "Corrediça na caixa", "#9bbb59"]], {
faces: [["topo", "Topo do leito", "vista", "leito", [0, 1, 0], B.tec], ["lado", "Lado", "vista", "leito", [1, 0, 0], B.tec], ["piso", "Pés", "apoio", "tb_ponteira", [0, -1, 0]]], ligacoes: [["base", "piso", "apoio"], ["leito", "base", "parafuso"], ["cabeca", "base", "encaixe"]], uso: { x0: C + "/2", x1: C + "/2 + 0.6", z0: I, z1: J } }) };
}
function x(B) {
var C = B.W, D = B.D, E = "-" + D + "/2", F = D + "/2", G = B.est + " = \"colchonete\" ou " + B.est + " = \"\"", H = B.est + " = \"corda\"", I = B.est + " = \"tela\"", J = B.est + " = \"ripas\"", K = B.qua + " = \"madeira\"", L = [], M = "sen(Angulo_util)", N = "cos(Angulo_util)";
var O = [f("Colchao_esp", "se(" + G + "; 0.075; se(" + H + "; 0.0095; se(" + I + "; 0.002; 0.006)))", "O que passa do quadro: colchonete, corda, tela ou ripa"), f("Longarina_alt", "se(" + K + "; 0.06; 0.04)", "Altura da longarina"), f("Topo_quadro", "max(0.12; (" + B.hs + ") - Colchao_esp)", "Do piso ao topo do quadro"),
f("Subida", B.H ? "max(0; " + B.H + " - (Topo_quadro - Longarina_alt/2))" : "0", "Do eixo do encosto ao ponto mais alto da peça"), f("Comprimento_encosto", B.H ? "max(min(0.78; " + D + "*0.4); Subida/0.93)" : "min(0.8; " + D + "*0.4)", "Do eixo ao topo do encosto"),
f("Quina_s", "Comprimento_encosto - 0.0256", "Quina do colchonete ao longo do encosto"), f("Quina_n", "Longarina_alt/2 + 0.0627", "Quina do colchonete acima do plano"),
f("Angulo_util", B.H ? "se(Subida < 0.12 + Colchao_esp; 0; se(" + G + "; min(asen(min(1; Subida/raiz(Quina_s^2 + Quina_n^2))) - atan(Quina_n/Quina_s); asen((Subida - 0.0125)/Comprimento_encosto)); asen((Subida - 0.0125)/Comprimento_encosto)))" : B.ang, "Do encosto com o plano do assento", "angulo"), f("Eixo_encosto", E + " + Comprimento_encosto + 0.02", "Onde o encosto gira"), f("Vao_util", C + " - 2*se(" + K + "; 0.032; 0.025)", "Entre as longarinas"), f("Assento_comp", F + " - Eixo_encosto - 0.03", "Do eixo à ponta dos pés")];
var P = "se(" + K + "; 0.032; 0.025)", Q = "Topo_quadro", R = Q + " - Longarina_alt/2";
L.push(
g("longarina", "Longarinas", P, "Longarina_alt", D, { borda: "se(" + K + "; 0.005; 0.004)", canto: "se(" + K + "; 0.008; 0.006)", x: C + "/2 - " + P + "/2", y: Q + " - Longarina_alt", espelha: "x", material: B.mad }),
g("travessa", "Travessas", "Vao_util + 0.006", "Longarina_alt*0.8", P, { borda: "0.003", y: Q + " - Longarina_alt*0.9", em: [{ z: F + " - " + P + "/2 - 0.001" }, { z: E + " + " + P + "/2 + 0.001" }, { z: "Eixo_encosto + 0.03" }, { z: "(Eixo_encosto + " + F + ")/2" }], material: B.mad }),
q("pe", "Pés", [["0.006", C + "/2 - " + P + "/2", F + " - 0.13", "se(" + K + "; 0.03; 0.022)", "se(" + K + "; 0.045; 0.034)"], [Q + " - Longarina_alt + 0.004", C + "/2 - " + P + "/2", F + " - 0.19", "se(" + K + "; 0.03; 0.022)", "se(" + K + "; 0.06; 0.034)"]], { espelha: "x", material: B.mad }),
g("sapata", "Sapatas", "se(" + K + "; 0.03; 0.022)", "0.007", "se(" + K + "; 0.045; 0.034)", { borda: "0", x: C + "/2 - " + P + "/2", z: F + " - 0.13", espelha: "x", material: o }),
q("pe_roda", "Pés das rodas", [["0.055", C + "/2 - " + P + "/2 - 0.002", E + " + 0.3", "0.02", "0.034"], [Q + " - Longarina_alt + 0.004", C + "/2 - " + P + "/2 - 0.002", E + " + 0.36", "0.02", "0.034"]], { espelha: "x", material: B.mad }),
e("roda", "Rodas", "revolucao", { perfil: [["0.012", "0"], ["0.06", "0"], ["0.068", "0.005"], ["0.068", "0.021"], ["0.06", "0.026"], ["0.012", "0.026"]], fechar: "perfil", segmentos: 28, giroZ: 90, em: [{ x: C + "/2 - " + P + " - 0.004" }, { x: "-(" + C + "/2 - " + P + " - 0.03)" }], y: "0.068", z: E + " + 0.3", material: o }),
k("eixo", "Eixo das rodas", [["-(" + C + "/2 - " + P + " + 0.003)", "0", "0"], [C + "/2 - " + P + " + 0.003", "0", "0"]], "0.0075", { y: "0.068", z: E + " + 0.3", material: "inox" }));
function S(Z, _) { return "(" + R + " + (" + Z + ")*" + M + " + (" + _ + ")*" + N + ")"; }
function T(Z, _) { return "(Eixo_encosto - (" + Z + ")*" + N + " + (" + _ + ")*" + M + ")"; }
var U = "Comprimento_encosto", V = "(Vao_util/2 - 0.017)", W = "Longarina_alt/2";
O.push(f("Topo_encosto", "se(Angulo_util > 0; " + S(U, "0") + "; " + R + ")", "Eixo do tubo de cima do encosto"), f("Alcance", U, "Comprimento desenhado do encosto"));
L.push(
g("enc_lado", "Quadro do encosto: lados", "0.022", "0.026", "Alcance - 0.01", { borda: "0.003", x: V, y: S("(Alcance - 0.01)/2", "-0.013"), z: T("(Alcance - 0.01)/2", "-0.013"), giroX: "Angulo_util", espelha: "x", material: B.mad }),
k("enc_topo", "Tubo de cima do encosto", [["-(" + V + " + 0.011)", "0", "0"], [V + " + 0.011", "0", "0"]], "0.0125", { y: "Topo_encosto", z: T("Alcance", "0"), material: B.mad }),
k("enc_meio", "Travessa do encosto", [["-" + V, "0", "0"], [V, "0", "0"]], "0.009", { y: S("Alcance*0.5", "-0.006"), z: T("Alcance*0.5", "-0.006"), material: B.mad }),
k("enc_eixo", "Eixo do encosto", [["-(Vao_util/2 + 0.004)", "0", "0"], ["Vao_util/2 + 0.004", "0", "0"]], "0.0075", { y: R, z: "Eixo_encosto", material: "inox" }),
k("escora", "Escora do encosto", [["-(" + V + " - 0.03)", "0", "0"], ["-(" + V + " - 0.03)", S("Alcance*0.5", "-0.006") + " - (" + R + ")", "0"], [V + " - 0.03", S("Alcance*0.5", "-0.006") + " - (" + R + ")", "0"], [V + " - 0.03", "0", "0"]], "0.0075", { curva: "0.02", y: R, z: T("Alcance*0.5", "-0.006"), material: n, visivel: "Angulo_util > 12" }),
g("cremalheira", "Cremalheira da escora", "0.014", "0.02", "0.34", { borda: "0.002", x: "Vao_util/2 - 0.008", y: R + " - 0.016", z: T("Alcance*0.5", "0"), espelha: "x", material: n, visivel: "Angulo_util > 12" }));
function X(Z, _, $, aa) { aa.dx = C + " - 0.03"; aa.dy = "0.075"; aa.dz = $; return e(Z, _, "almofada", h(y(aa, { exata: 1, canto: "0.035", coroa: "0.016", coroaB: "0", barriga: "0.005", material: B.tec, visivel: G }))); }
L.push(X("colchonete", "Colchonete do assento", "Assento_comp/2 - 0.001", { semente: 3, y: Q, z: "Eixo_encosto + 0.02 + Assento_comp/4", repete: { n: 2, dz: "Assento_comp/2" } }),
X("colchonete_encosto", "Colchonete do encosto", "Alcance - 0.02", { semente: 8, y: S("(Alcance - 0.02)/2 - 0.0", W), z: T("(Alcance - 0.02)/2 - 0.0", W), giroX: "Angulo_util" }));
O.push(f("Fios_assento", "arred(Assento_comp/0.022)", "Fios de corda no assento", "numero"), f("Fios_encosto", "arred((Alcance - 0.05)/0.022)", "Fios de corda no encosto", "numero"));
function Y(Z, _, $, aa) { return k(Z, _, [["-" + $, "0", "0"], [$, "0", "0"]], "0.0075", y(aa, { material: B.corda, visivel: H })); }
L.push(Y("fio_assento", "Cordas do assento", "(Vao_util/2 + 0.008)", { y: Q + " + 0.002", z: "Eixo_encosto + 0.04", repete: { n: "Fios_assento", dz: "(Assento_comp - 0.03)/(Fios_assento - 1)" } }),
Y("fio_encosto", "Cordas do encosto", "(" + V + " + 0.008)", { y: S("0.04", "0.008"), z: T("0.04", "0.008"), repete: { n: "Fios_encosto", dy: "(Alcance - 0.06)/(Fios_encosto - 1)*" + M, dz: "0 - (Alcance - 0.06)/(Fios_encosto - 1)*" + N } }),
k("trama_assento", "Amarração do assento", [["0", "0", "-(Assento_comp/2 - 0.01)"], ["0", "0", "Assento_comp/2 - 0.01"]], "0.006", { x: "-Vao_util/2 + Vao_util/8", y: Q + " + 0.0045", z: "Eixo_encosto + 0.03 + Assento_comp/2", repete: { n: 4, dx: "Vao_util/4" }, material: B.corda, visivel: H }),
k("trama_encosto", "Amarração do encosto", [["0", "0", "-(Alcance/2 - 0.025)"], ["0", "0", "Alcance/2 - 0.025"]], "0.006", { x: "-Vao_util/2 + Vao_util/8", y: S("Alcance/2", "0.011"), z: T("Alcance/2", "0.011"), giroX: "Angulo_util", repete: { n: 4, dx: "Vao_util/4" }, material: B.corda, visivel: H }));
L.push(g("tela_assento", "Tela do assento", "Vao_util + 0.02", "0.003", "Assento_comp", { borda: "0", canto: "0.004", y: Q + " - 0.001", z: "Eixo_encosto + 0.02 + Assento_comp/2", material: B.tela || "tela mesh cinza", visivel: I }),
g("tela_encosto", "Tela do encosto", "2*" + V + " + 0.02", "0.003", "Alcance - 0.01", { borda: "0", canto: "0.004", y: S("Alcance/2", "0.0005"), z: T("Alcance/2", "0.0005"), giroX: "Angulo_util", material: B.tela || "tela mesh cinza", visivel: I }));
O.push(f("Ripas_assento", "arred(Assento_comp/0.075)", "Ripas do assento", "numero"), f("Ripas_encosto", "max(2; arred((Alcance - 0.05)/0.075))", "Ripas do encosto", "numero"));
L.push(g("ripa_assento", "Ripas do assento", "Vao_util + 0.03", "0.018", "0.056", { borda: "0.004", y: Q + " - 0.012", z: "Eixo_encosto + 0.05", repete: { n: "Ripas_assento", dz: "(Assento_comp - 0.06)/(Ripas_assento - 1)" }, material: B.mad, visivel: J }),
g("ripa_encosto", "Ripas do encosto", "2*" + V + " + 0.02", "0.018", "0.056", { borda: "0.004", y: S("0.05", "0.002"), z: T("0.05", "0.002"), giroX: "Angulo_util", repete: { n: "Ripas_encosto", dy: "(Alcance - 0.1)/(Ripas_encosto - 1)*" + M, dz: "0 - (Alcance - 0.1)/(Ripas_encosto - 1)*" + N }, material: B.mad, visivel: J }));
return { calc: O, solidos: L, ficha: c._ficha(L, [["quadro", "Quadro, pés e rodas", t(L, /^(longarina|travessa|pe|sapata|roda|eixo)/), "Soldado no alumínio; espiga e parafuso na madeira", "#4f81bd"], ["encosto", "Encosto", t(L, /^(enc_|escora|cremalheira|ripa_encosto|tela_encosto|fio_encosto|trama_encosto)/), "Gira no eixo; a escora trava na cremalheira", "#c0504d"], ["assento", "Assento", t(L, /^(ripa|tela|fio|trama)_assento/), "Preso nas longarinas", "#9bbb59"], ["colchonete", "Colchonete", t(L, /^colchonete/), "Solto, amarrado por fitas", "#f79646"]], {
faces: [["topo", "Topo", "vista", "colchonete", [0, 1, 0], B.tec], ["lado", "Lado", "vista", "longarina", [1, 0, 0], B.mad], ["piso", "Pés", "apoio", "sapata", [0, -1, 0]]], ligacoes: [["quadro", "piso", "apoio"], ["encosto", "quadro", "pino"], ["assento", "quadro", "encaixe"], ["colchonete", "quadro", "apoio"]], uso: { x0: C + "/2", x1: C + "/2 + 0.6", z0: E, z1: F } }) };
}
function y(B, C) { for (var D in C) B[D] = C[D]; return B; }
function z(B) {
var C = B.W, D = B.D, E = B.H, F = "Topo_assento", G = "-" + D + "/2", H = D + "/2", I = B.qua + " = \"madeira\"", J = "nao(" + I + ")", K = [];
var L = [f("Topo_assento", B.hs, "Do piso ao topo da almofada"), f("Inclina", "max(0.07; min(0.42; " + D + " - 0.66))", "Quanto o encosto recua"), f("Braco_alt", "min(" + E + " - 0.03; Topo_assento + 0.21)", "Do piso ao topo do braço"), f("Espuma_assento", "max(0.07; min(0.13; Topo_assento - 0.24))", "Almofada do assento"), f("Apoio_assento", "Topo_assento - Espuma_assento", "Do piso ao quadro do assento"),
f("Pe_encosto", G + " + Inclina + 0.02", "Onde o encosto encontra o assento"), f("Z_braco", "Pe_encosto - Inclina*(Braco_alt - Apoio_assento)/(" + E + " - Apoio_assento)", "Onde o braço encontra o encosto"), f("Fios", "arred((" + C + " - 0.15)/0.021)", "Cordas do encosto", "numero"), f("Fios_lado", "max(4; arred((" + H + " - Pe_encosto - 0.06)/0.021))", "Cordas de cada lado", "numero"), f("Giro_encosto", "atan((Inclina)/(" + E + " - Apoio_assento))", "Do encosto com a vertical", "angulo")];
var M = C + "/2 - 0.0145", N = "(" + C + "/2 - 0.048)", O = "Apoio_assento - 0.018", P = G + " + 0.0145";
K.push(
k("lado", "Lados: pé, braço e pé de trás", [["0", "0.012", H + " - 0.0145"], ["0", "Braco_alt - 0.0145", H + " - 0.0145"], ["0", "Braco_alt - 0.0145", "Z_braco"], ["0", "0.012", "max(" + G + " + 0.03; Z_braco - 0.05)"]], "0.0145", { curva: "0.05", x: M, espelha: "x", material: B.mad, visivel: J }),
i("lado_ponteira", "Ponteiras", "0.0158", "0.022", { borda: "0.002", x: C + "/2 - 0.0159", em: [{ z: H + " - 0.0159" }, { z: "max(" + G + " + 0.03; Z_braco - 0.05)" }], espelha: "x", material: o, visivel: J }),
k("encosto_tubo", "Quadro do encosto", [["-" + N, O, "Pe_encosto"], ["-" + N, E + " - 0.0145", P], [N, E + " - 0.0145", P], [N, O, "Pe_encosto"]], "0.0145", { curva: "0.06", material: B.mad, visivel: J }),
g("mad_pe", "Pés da frente", "0.042", "Braco_alt - 0.019", "0.048", { borda: "0.003", canto: "0.006", y: "0", x: C + "/2 - 0.031", z: H + " - 0.028", espelha: "x", material: B.mad, visivel: I }),
q("mad_pe_tras", "Pés de trás", [["0", C + "/2 - 0.031", "max(" + G + " + 0.03; Z_braco - 0.05)", "0.04", "0.045"], ["Braco_alt - 0.02", C + "/2 - 0.031", "Z_braco", "0.04", "0.048"]], { espelha: "x", material: B.mad, visivel: I }),
g("mad_braco", "Tábuas do braço", "0.062", "0.024", H + " - Z_braco + 0.05", { borda: "0.006", canto: "0.014", x: C + "/2 - 0.031", y: "Braco_alt - 0.024", z: "(" + H + " + Z_braco - 0.05)/2", espelha: "x", material: B.mad, visivel: I }),
q("mad_montante", "Montantes do encosto", [[O + " - 0.02", N + " - 0.01", "Pe_encosto", "0.036", "0.03"], [E + " - 0.02", N + " - 0.01", G + " + 0.0175", "0.036", "0.03"]], { espelha: "x", material: B.mad, visivel: I }),
g("mad_topo", "Peça de cima do encosto", "2*" + N + " + 0.02", "0.045", "0.035", { borda: "0.008", y: E + " - 0.045", z: G + " + 0.0175", material: B.mad, visivel: I }),
g("assento_frente", "Quadro do assento: frente e fundo", C + " - 0.05", "0.036", "0.026", { borda: "0.003", y: "Apoio_assento - 0.036", em: [{ z: H + " - 0.035" }, { z: "Pe_encosto" }], material: B.mad }),
g("assento_lado", "Quadro do assento: lados", "0.026", "0.036", H + " - Pe_encosto - 0.04", { borda: "0.003", x: C + "/2 - 0.045", y: "Apoio_assento - 0.036", z: "(" + H + " + Pe_encosto - 0.035)/2", espelha: "x", material: B.mad }),
g("percinta", "Percintas do assento", "0.05", "0.004", H + " - Pe_encosto - 0.03", { borda: "0", x: "-(" + C + "/2 - 0.12)", y: "Apoio_assento - 0.004", z: "(" + H + " + Pe_encosto - 0.035)/2", repete: { n: 6, dx: "(" + C + " - 0.24)/5" }, material: o }),
k("corda_encosto", "Cordas do encosto", [["0", "Apoio_assento - 0.012", "Pe_encosto"], ["0", E + " - 0.02", P + " + 0.002"]], "0.0062", { x: "-(" + N + " - 0.026)", repete: { n: "Fios", dx: "2*(" + N + " - 0.026)/(Fios - 1)" }, material: B.corda }),
k("corda_lado", "Cordas dos lados", [["0", "Apoio_assento - 0.012", "0"], ["0", "Braco_alt - 0.016", "0"]], "0.0062", { x: C + "/2 - 0.03", z: H + " - 0.06", repete: { n: "Fios_lado", dz: "0 - (" + H + " - Pe_encosto - 0.08)/(Fios_lado - 1)" }, espelha: "x", material: B.corda, visivel: J }),
e("almofada_assento", "Almofada do assento", "almofada", h({ cheia: 1, exata: 1, dx: C + " - 0.085", dy: "Espuma_assento", dz: H + " - 0.012 - Pe_encosto - 0.02", canto: "0.04", coroa: "0.03", coroaB: "0.004", barriga: "0.01", semente: 7, leve: 1, y: "Apoio_assento", z: "(" + H + " - 0.012 + Pe_encosto + 0.02)/2", material: B.tec })),
e("almofada_encosto", "Almofada do encosto", "encosto", h({ cheia: 1, dx: C + " - 0.14", altura: "max(0.16; " + E + " - Topo_assento - 0.01)", espessura: "0.12", inclina: "min(38; Giro_encosto)", canto: "0.05", coroa: "0.045", coroaB: "0.01", barriga: "0.01", semente: 5, leve: 1, y: "Topo_assento - 0.012", z: "Pe_encosto - (Topo_assento - Apoio_assento)*Inclina/(" + E + " - Apoio_assento) + 0.014", material: B.tec, visivel: B.alm })));
return { calc: L, solidos: K, ficha: c._ficha(K, [["quadro", "Quadro", t(K, /^(lado|encosto_tubo|mad_|assento_|percinta)/), "Soldado no alumínio; cavilhado na madeira", "#4f81bd"], ["cordas", "Cordas", t(K, /^corda_/), "Enroladas no quadro", "#9bbb59"], ["almofadas", "Almofadas", t(K, /^almofada_/), "Soltas", "#f79646"]], {
faces: [["frente", "Frente", "vista", "almofada_assento", [0, 0, 1], B.tec], ["tras", "Costas", "vista", "corda_encosto", [0, 0, -1]], ["piso", "Pés", "apoio", "lado_ponteira", [0, -1, 0]]], ligacoes: [["quadro", "piso", "apoio"], ["cordas", "quadro", "encaixe"], ["almofadas", "quadro", "apoio"]], uso: { x0: "-" + C + "/2", x1: C + "/2", z0: H, z1: H + " + 0.6" } }) };
}
var A = { banqueta: u, cabeceira: v, maca: w, espreguicadeira: x, externa: z };
a.BanquetasMoveis = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
