/*RA:5696cd460e932cd5a9442985e103f938:6a51fa08e7165b2e816a306fa7025e77*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require("./" + A); } catch (B) { return null; } } return null; }
var c = b("EstofadoMoveis", "estofadomoveis.js"); if (!c) return;
var d = c._X, e = c._C, f = c._caixa, g = c._almo, h = c._disco, i = c._perna, j = c._tubo, k = c._e, l = "metal preto", m = "borracha preta";
function n(z) { return String(Math.round(z * 1e4) / 1e4); }
var o = {
ripa: [[[0, 0, 0], [5, 0, 0.5], [10, 0, 2]], [[0, 1, 0], [5, 1, 0.5], [10, 1, 2]]],
envolve: [
[[0, 0, 1.69], [4.84, 0.2, 1.67], [8.49, 0.3, 2.15], [9.92, 0.02, 3.76], [10.45, 0.03, 6.92], [10.51, -0.04, 10.37], [10.7, 0.18, 13.19]],
[[0, 2.4, 1.19], [4.74, 2.35, 1.14], [8.27, 2.23, 1.65], [10.08, 1.96, 3.28], [10.5, 1.74, 6.24], [10.38, 1.69, 9.68], [10.38, 1.81, 13.21]],
[[0, 6.5, 0.46], [4.83, 6.35, 0.38], [8.48, 5.96, 0.63], [9.62, 5.05, 2.23], [10.3, 3.19, 4.68], [10.28, 2.08, 8.01], [9.96, 1.86, 11.7]],
[[0, 11, -0.51], [4.9, 10.97, -0.44], [8.39, 10.73, -0.06], [9.41, 8.71, 1], [9.99, 4.63, 3.19], [9.98, 2, 6.41], [9.49, 1, 9.85]],
[[0, 15, -1.64], [5.45, 15.16, -1.67], [8.98, 15.34, -1.17], [9.59, 11.74, 0.03], [9.68, 5.72, 2.42], [9.66, 1.88, 5.42], [9.18, -0.07, 8.19]]],
casca: [
[[0, 1.36, 9.95], [4.33, 1.35, 9.43], [8.01, 1.45, 9.62], [9.4, 1.76, 9.55]],
[[0, 2.27, 8.36], [4.22, 1.65, 8.32], [8.48, 1.8, 8.21], [9.91, 2.33, 8.09]],
[[0, 1.81, 6.01], [4.03, 1.37, 6], [8.14, 1.81, 5.78], [9.91, 2.57, 5.73]],
[[0, 1.51, 3.68], [4.12, 1.14, 3.75], [7.91, 1.4, 3.24], [9.52, 2.41, 3.23]],
[[0, 2, 2.3], [3.75, 1.98, 2.11], [7.61, 2.32, 2.23], [9.08, 3.59, 2.55]],
[[0, 4.29, 1.74], [3.63, 4.2, 1.57], [7.17, 4.68, 1.77], [8.38, 5.85, 2.09]],
[[0, 7.57, 1.14], [3.54, 7.22, 1.01], [6.54, 7.63, 1.18], [7.71, 8.13, 1.4]],
[[0, 10.17, 0.08], [3.3, 10.07, 0.29], [5.94, 9.96, 0.53], [6.84, 9.48, 0.97]]],
plastico: [
[[0, 0.9, 10], [4, 1, 9.9], [7.4, 1.4, 9.4], [8.6, 1.8, 8.9]],
[[0, 1.35, 8.6], [4, 1.45, 8.6], [8, 2, 8.4], [9.4, 2.35, 8.1]],
[[0, 1.1, 5.8], [4, 1.25, 5.8], [8.3, 1.8, 5.8], [9.9, 2.6, 5.8]],
[[0, 0.75, 3], [4, 0.95, 3], [8.3, 1.85, 3.1], [10, 3.1, 3.4]],
[[0, 1.3, 1.5], [4, 1.6, 1.55], [8.1, 2.8, 1.8], [9.8, 4.4, 2.3]],
[[0, 3.6, 0.9], [4, 3.9, 0.95], [7.9, 5, 1.3], [9.3, 6.4, 1.9]],
[[0, 7, 0.4], [4, 7.1, 0.45], [7.5, 7.7, 0.8], [8.8, 8.4, 1.2]],
[[0, 10, 0], [3.8, 10, 0.05], [6.8, 9.75, 0.3], [7.9, 9.3, 0.6]]],
mol_assento: [[[0, 0, 10], [5, 0.5, 9.9], [9, 1.6, 9]], [[0, 2.1, 8.6], [5, 2.5, 8.5], [10, 3.7, 8]], [[0, 1.5, 5], [5, 2, 5], [10, 3.6, 5]], [[0, 1, 2], [5, 1.5, 2], [9.8, 3.2, 2.2]], [[0, 2, 0], [5, 2.3, 0.1], [8.6, 3.4, 0.8]]],
mol_encosto: [[[0, 0, 1.3], [5.5, 0.2, 1.9], [8.6, 1.6, 3.2]], [[0, 3.4, 0.5], [6, 3.4, 1.3], [10, 3.7, 3]], [[0, 7, 0.1], [6, 6.9, 0.9], [9.8, 6.6, 2.6]], [[0, 10, 0], [5.5, 9.8, 0.6], [8.4, 8.6, 1.7]]]
};
var p = {
qfx0: 0.0219, qfz0: 0.0124, qfx1: 0.0227, qfz1: 0.0237, qfa: 0.0248, qfb: 0.0451, qtx0: 0.0174, qtz0: 0.0592, qtx1: 0.0202, qtx2: 0.0191, qta: 0.0267, qtb: 0.0355, qtc: 0.0314, qtg: 0.0368, qinc: 0.0391, qrip: 0.0468, qrw: -0.0342, qh1: 0.053, qh2: 0.1301, qz1: 0.0024, qte: 0.04, qtf: 0.0417, qri2: 0.2334, qriy: 0.0207, qtr: 0.0246, qlt: 0, qth: 0.064, qtd: 0.0043,
bfx0: 0.016, bfz0: 0.0186, bfx1: 0.1198, bfz1: 0.0887, btx0: 0.0242, btz0: 0.0134, btx1: 0.1204, btz1: 0.1743, bra: 0.0161, brb: 0.0197, brc: 0.0252, bt: 0.4223, bti: 0.028, bcr: 0.0333, bcx: 0.9988, bcy: 0.0091, btr: 0.0161, baw: 0.0369, baf: 0.0194, bat: 0.0415, bsg: 2.6139, bkf: 9, bkt: 1.6725, bae: 0.032, bvx0: 0.3632, bvx1: 0.3846, bvxe: 0.3183, bvxa: 0.1293, bvxb: 0.1291, bvxc: 0.2555, bvz0: 0.0763, bvz1: 0.0657, bvc0: 0.0835, bvc1: 0.0418, bvr: 0.0099, btd: 0.0938, bth: 0.082, btg: 5.3406, bte: 0.0193, btw: 0.0302, bze: 0.0458,
efx0: 0.0277, efz0: 0.0227, efx1: 0.0613, efz1: 0.0749, etx0: 0.0744, etz0: 0.0588, etx1: 0.1343, etz1: 0.1285, ea: 0.0332, eb: 0.0584, ey: 0.1311, eay: 0.1104,
tx0: 0.0076, tx1: 0.0349, tzf0: 0.0083, tzf1: 0.0783, tzt0: 0.0724, tzt1: 0.1678, tc: 0.0229, tr: 0.0065, cw: 0.039, cy: 0.0733, cay: 0.0271, cad: 0.327, caz: 0.2397, cah: 0.0605 };
function q(z) { return n(p[z]); }
function r(z, A, B, C, D, E, F, G) { G.rede = o[B]; G.simetrico = 1; G.dx = C; G.dy = D; G.dz = E; G.espessura = F; return d(z, A, "concha", G); }
function s(z, A, B, C) { C.secoes = B.map(function (D) { return { y: D[0], x: D[1], z: D[2], perfil: { tipo: "retangulo", dx: D[3], dz: D[4], canto: "0.005" } }; }); if (B.length > 2) C.suave = 1; return d(z, A, "transicao", C); }
function t(z) {
var A = z.W, B = z.D, C = z.H, D = "Topo_assento", E = "-" + B + "/2", F = B + "/2", G = [];
function H(za) { return z.est + " = \"" + za + "\""; }
function I(za) { return z.enc + " = \"" + za + "\""; }
function J(za) { return z.epe + " = \"" + za + "\""; }
var K = "max(0.16; Costas*0.68)", L = H("quadro") + " ou " + z.est + " = \"\"", M = H("tubo"), N = H("balaustre"), O = H("envolvente"), P = H("casca"), Q = H("concha"), R = H("balanco"), S = H("moldada"), T = O + " ou " + P + " ou " + Q, U = L + " ou " + M, V = z.ass + " = \"madeira\"";
var W = [e("Topo_assento", z.hs, "Do piso ao topo do assento"), e("Costas", C + " - Topo_assento", "Do assento ao topo do encosto"),
e("Inclina", "se(" + L + "; min(" + q("qinc") + "; " + B + "*" + n(p.qinc / 0.565) + "); min(0.065; " + B + "*0.115))", "Quanto o encosto recua do assento até o topo"), e("Estofo", "se(" + V + "; 0.022; 0.05)", "Espessura do assento")];
var X = E + " + Inclina + 0.018";
var Y = z.ass + " = \"trama\"", Z = A + "/2 - " + q("qtx1");
G.push(
s("perna_frente", "Pés da frente", [["0", A + "/2 - " + q("qfx0"), F + " - " + q("qfz0"), q("qfa"), q("qfa")], [D + " - se(" + Y + "; " + q("qlt") + "; Estofo)", A + "/2 - " + q("qfx1"), F + " - " + q("qfz1"), q("qfb"), q("qfb")]], { espelha: "x", material: z.mad, visivel: L }),
s("perna_tras", "Pés de trás e montantes do encosto", [["0", A + "/2 - " + q("qtx0"), E + " + " + q("qtz0"), q("qta"), q("qta")], [D + " - " + q("qh1"), Z, X + " + " + q("qz1"), q("qtb"), q("qte")], [D + " + " + q("qh2"), Z, X + " + Inclina*" + n(0 - p.qh2) + "/Costas", q("qtb"), q("qtf")], [C, A + "/2 - " + q("qtx2"), E + " + " + n(p.qtg / 2 + 0.0005), q("qtc"), q("qtg")]], { espelha: "x", material: z.mad, visivel: L }),
f("aba_frente", "Travessas da frente e de trás", A + " - " + n(2 * Math.max(p.qfx1, p.qtx1) + 0.03), "0.055", "0.022", { borda: "0.004", y: D + " - se(" + Y + "; 0.058; Estofo + 0.055)", em: [{ z: F + " - 0.026" }, { z: X }], material: z.mad, visivel: L }),
f("aba_lado", "Travessas laterais", "0.022", "0.055", B + " - Inclina - 0.08", { borda: "0.004", x: A + "/2 - " + n(Math.max(p.qfx1, p.qtx1) + 0.001), y: D + " - se(" + Y + "; 0.058; Estofo + 0.055)", z: "(Inclina - 0.01)/2", espelha: "x", material: z.mad, visivel: L }),
h("sapata", "Sapatas", "0.01", "0.004", { em: [{ x: A + "/2 - " + q("qfx0"), z: F + " - " + q("qfz0") }, { x: A + "/2 - " + q("qtx0"), z: E + " + " + q("qtz0") }], y: "-0.0005", espelha: "x", material: m, visivel: L }));
G.push(
j("tubo_tras", "Tubos de trás e do encosto", [["0", "0.012", E + " + 0.012"], ["0", D + " - 0.05", X], ["0", C + " - 0.011*Inclina/raiz(Inclina^2 + Costas^2)", E + " + 0.0112"]], "0.011", { curva: "0.1", x: A + "/2 - 0.022", espelha: "x", material: z.mad, visivel: M }),
j("tubo_frente", "Tubos da frente e do assento", [["0", "0.012", F + " - 0.012"], ["0", D + " - Estofo - 0.012", F + " - 0.04"], ["0", D + " - Estofo - 0.012", X]], "0.011", { curva: "0.045", x: A + "/2 - 0.022", espelha: "x", material: z.mad, visivel: M }),
j("tubo_travessa", "Travessas sob o assento", [["-(" + A + "/2 - 0.022)", "0", "0"], [A + "/2 - 0.022", "0", "0"]], "0.009", { y: D + " - Estofo - 0.012", z: F + " - 0.1", repete: { n: 2, dz: "-(" + B + " - Inclina - 0.17)" }, material: z.mad, visivel: M }),
h("tubo_sapata", "Ponteiras de borracha", "0.0125", "0.022", { em: [{ x: A + "/2 - 0.022", z: F + " - 0.0125" }, { x: A + "/2 - 0.022", z: E + " + 0.0125" }], espelha: "x", material: m, visivel: M }));
var _ = "0 - atan(Inclina/max(0.1; Costas))", $ = "(" + C + " - max(0.12; Costas*0.5)*0.5)";
function aa(za) { return E + " + se(" + M + "; 0.0142; " + n(p.qtg / 2 + 0.003) + ") + Inclina*(" + C + " - (" + za + "))/Costas"; }
G.push(
d("assento", "Assento estofado", "almofada", g({ exata: 1, dx: A, dy: "Estofo", dz: B + " - Inclina - 0.035", canto: "0.032", coroa: "0.014", coroaB: "0", semente: 3, y: D + " - Estofo", z: "(Inclina + 0.035)/2", material: z.tec, visivel: k(U, "nao(" + V + " ou " + Y + ")") })),
f("assento_trama", "Assento de corda trançada", A + " - " + n(2 * (p.qfx1 + p.qfb / 2) + 0.001), q("qth"), B + " - Inclina - " + n(0.018 + 2 * p.qtd), { canto: "0.01", borda: "0.008", bordaBaixo: "0.006", y: D + " - " + q("qth"), z: "(Inclina + 0.018)/2", material: z.palha, visivel: k(U, Y) }),
f("assento_trama_lado", "Corda nas travessas de lado", A + " - " + q("qtr"), q("qth"), B + " - Inclina - " + n(0.018 + 2 * p.qtd + p.qfb + p.qtf), { canto: "0.01", borda: "0.008", bordaBaixo: "0.006", y: D + " - " + q("qth") + " - 0.001", z: "(Inclina + 0.018 + " + n(p.qtf - p.qfb) + ")/2", material: z.palha, visivel: k(U, Y) }),
f("assento_madeira", "Assento de madeira", A, "Estofo", B + " - Inclina - 0.02", { canto: "0.03", borda: "0.008", y: D + " - Estofo", z: "(Inclina + 0.02)/2", material: z.mad, visivel: k(U, V) }));
var ba = k(U, I("ripas") + " ou " + z.enc + " = \"\""), ca = k(U, I("palha")), da = k(U, I("estofado")), ea = k(U, I("lamina") + " ou " + I("chapa")), fa = A + " - " + n(p.qtx2 * 2 + p.qrw), ga = C + " - " + n(p.qrip + p.qriy);
G.push(
r("ripa", "Ripas do encosto", "ripa", fa, q("qrip"), "0.034", "0.016", { nu: 10, nv: 2, giroX: _, em: [{ y: ga, z: aa(ga) }, { y: ga + " - Costas*" + q("qri2"), z: aa(ga + " - Costas*" + q("qri2")) }], material: z.mad, visivel: ba }),
r("quadro_palha", "Travessas da palhinha", "ripa", fa, "0.04", "0.03", "0.018", { nu: 10, nv: 2, giroX: _, em: [{ y: C + " - 0.046", z: aa(C + " - 0.046") }, { y: D + " + Costas*0.3", z: aa(D + " + Costas*0.27") }], material: z.mad, visivel: ca }),
r("palha", "Palhinha trançada", "ripa", fa, "Costas*0.7 - 0.05", "0.026", "0.004", { nu: 10, nv: 3, giroX: _, y: D + " + Costas*0.3 + 0.02", z: aa(D + " + Costas*0.3 + 0.02"), material: z.palha, pano: 1, visivel: ca }),
r("encosto", "Encosto estofado", "ripa", A + " - 0.05", "Costas*0.66", "0.066", "0.042", { macia: 1, nu: 14, nv: 8, vivoR: "0.004", giroX: _, y: C + " - 0.012 - Costas*0.66", z: aa(C + " - 0.012 - Costas*0.66") + " + 0.0112 + se(" + M + "; 0.0012; 0) + max(0; Costas - 0.36)*0.018", material: z.tec, pano: 1, visivel: da }),
j("lamina_apoio", "Distanciadores do encosto", [["0", "0", "0"], ["0", "0", "0.031"]], "0.008", { x: A + "/2 - 0.022", y: $, z: aa($) + " - 0.002", espelha: "x", material: l, visivel: k(M, ea) }),
r("lamina", "Encosto de lâmina curvada", "mol_encosto", A + " - 0.004", "max(0.12; Costas*0.5)", "0.06", "se(" + I("chapa") + "; 0.003; 0.011)", { nu: 14, nv: 6, giroX: _, y: C + " - max(0.12; Costas*0.5)", z: aa(C + " - max(0.12; Costas*0.5)") + " + se(" + M + "; 0.016; 0.022)", material: z.lam || z.mad, visivel: ea }));
var ha = "(" + D + " - 0.03)";
function ia(za, Aa, Ba) { var Ca = p["b" + za + Aa + "0"], Da = p["b" + za + Aa + "1"]; return "(" + (Aa === "x" ? A : B) + "/2 - " + n(Ca + (Da - Ca) * Ba) + ")"; }
var ja = p.bt + p.bti, ka = p.bt - p.bti, la = ia("f", "x", p.bt) + " + " + ia("t", "x", p.bt),
ma = ia("f", "x", ja) + " - " + ia("t", "x", ka), na = ia("f", "z", ja) + " + " + ia("t", "z", ka), oa = ha + "*" + n(ja - ka), pa = "raiz((" + ma + ")^2 + (" + na + ")^2)", qa = "raiz((" + ma + ")^2 + (" + na + ")^2 + (" + oa + ")^2)";
function ra(za, Aa, Ba) { var Ca = function (Da) { return (Ba === "t" ? "0 - " : "") + ia(Ba, "z", Da); }; return i(za, Aa, [["0", ia(Ba, "x", 0), Ca(0), q("bra")], [ha + "*0.45", ia(Ba, "x", 0.45), Ca(0.45), q("brb")], [ha, ia(Ba, "x", 1), Ca(1), q("brc")]], { espelha: "x", material: z.mad, visivel: N }); }
G.push(
d("bal_assento", "Assento de tábua", "extrusao", { perfil: { tipo: "oval", largura: A + " - " + q("baw"), frente: B + "/2 - " + q("baf"), tras: B + "/2 - " + q("bat"), kFrente: q("bkf"), kTras: q("bkt") }, altura: q("bae"), borda: "0.012", bordaBaixo: "0.008", giroX: -p.bsg, y: D + " - " + q("bae"), material: z.mad, visivel: N }),
ra("bal_perna", "Pernas torneadas da frente", "f"), ra("bal_perna_tras", "Pernas torneadas de trás", "t"),
h("bal_calco", "Calços das pernas", q("bcr"), "0.012", { em: ["f", "t"].map(function (za) { return { x: ia(za, "x", p.bcx), z: (za === "t" ? "0 - " : "") + ia(za, "z", p.bcx) }; }), y: D + " - " + n(p.bae + p.bcy), espelha: "x", material: z.mad, visivel: N }),
i("bal_travessa", "Travessas laterais", [["0", "0", "0", "0.0085"], ["(" + qa + ")/2", "0", "0", q("btr")], [qa, "0", "0", "0.0085"]], { giroX: "90 - atan((" + oa + ")/(" + pa + "))", rot: "atan((" + ma + ")/(" + na + "))", x: ia("t", "x", ka), y: ha + "*" + n(ka), z: "0 - " + ia("t", "z", ka), espelha: "x", material: z.mad, visivel: N }),
i("bal_travessa_meio", "Travessa do meio", [["0", "0", "0", "0.008"], ["(" + la + ")/2", "0", "0", q("btr")], [la, "0", "0", "0.008"]], { giroZ: -90, x: "0 - (" + la + ")/2", y: ha + "*" + q("bt"), z: "(" + ia("f", "z", p.bt) + " - " + ia("t", "z", p.bt) + ")/2", material: z.mad, visivel: N }),
r("bal_topo", "Peça de cima do encosto", "ripa", A + " - " + q("btw"), q("bth"), q("btd"), q("bte"), { nu: 12, nv: 2, giroX: -p.btg, y: C + " - " + n(p.bth * Math.cos(p.btg * Math.PI / 180) + p.btd / 2 * Math.sin(p.btg * Math.PI / 180)), z: E + " + " + n(p.bze + p.btd / 2 * Math.cos(p.btg * Math.PI / 180) + p.bth * Math.sin(p.btg * Math.PI / 180)), material: z.mad, visivel: N }));
[0, 1 / 3, 2 / 3, 1].forEach(function (za, Aa) { G.push(j("vareta" + Aa, Aa === 3 ? "Montantes do encosto" : "Varetas do encosto", [[A + "*" + n([0, p.bvxa, p.bvx0 * za, p.bvxe][Aa]), D + " - 0.012", E + " + " + n(p.bvz0 + p.bvc0 * za * za)], [A + "*" + n([0, p.bvxb, p.bvxc, p.bvx1][Aa]), C + " - 0.045", E + " + " + n(p.bvz1 + p.bvc1 * za * za)]], Aa === 3 ? "0.0115" : q("bvr"), { espelha: Aa ? "x" : undefined, material: z.mad, visivel: N })); });
G.push(
d("env_assento", "Assento estofado", "almofada", g({ exata: 1, dx: A + " - 0.07", dy: "0.115", dz: B + " - 0.1", canto: "0.05", coroa: "0.026", coroaB: "0", semente: 5, y: D + " - 0.115", z: F + " - (" + B + " - 0.1)/2", material: z.tec, visivel: O })),
r("env_encosto", "Encosto que abraça", "envolve", A, C + " - " + D + " + " + q("ey"), B + " - 0.035", "0.044", { macia: 1, nu: 24, nv: 9, vivoR: "0.0045", y: D + " - " + q("ey"), z: "-0.0175", material: z.tec, pano: 1, visivel: O }),
r("casca", "Concha estofada", "casca", A + " - se(" + z.epe + " = \"treno\"; " + q("cw") + "; 0)", C + " - " + D + " + " + q("cy"), B, "0.03", { macia: 1, nu: 16, nv: 18, y: D + " - " + q("cy"), material: z.tec, pano: 1, visivel: P }),
d("casca_almofada", "Almofada do assento", "almofada", g({ dx: A + " - 0.07", dy: q("cah"), dz: B + "*" + q("cad"), canto: "0.09", coroa: "0.012", coroaB: "0.008", semente: 6, y: D + " - " + q("cay"), z: B + "*" + q("caz"), material: z.tec, visivel: P })),
r("concha", "Concha de plástico moldado", "plastico", A, C + " - " + D + " + 0.035", B, "0.006", { nu: 20, nv: 24, y: D + " - 0.035", material: z.tec, visivel: Q }));
var sa = D + " - se(" + O + "; 0.12; se(" + Q + "; 0.033 - 0.02*(Costas + 0.035); 0.052))", ta = k(T, J("reto") + " ou " + z.epe + " = \"\""), ua = k(T, J("palito")), va = k(T, J("treno")), wa = k(T, J("tubo")), xa = k(T, J("estrela"));
W.push(e("Base_y", sa, "Do piso ao fundo do assento"));
G.push(
f("quadro_base", "Quadro de apoio do assento", A + "*0.66", "0.022", B + "*0.6", { canto: "0.03", borda: "0", y: "Base_y - 0.018", z: B + "*0.05", material: l, visivel: k(T, "nao(" + Q + ") e " + z.epe + " <> \"treno\" e " + z.epe + " <> \"tubo\"") }),
f("concha_apoio", "Chapa de fixação da concha", "max(" + A + "*0.4 + 0.04; " + A + " - 0.205)", "0.012", "max(" + B + "*0.5 + 0.04; " + B + " - 0.265)", { canto: "0.02", borda: "0.002", y: "Base_y - 0.016", material: l, visivel: Q }),
h("concha_coxim", "Coxins da concha", "0.014", D + " - 0.035 + 0.08*(Costas + 0.035) - Base_y", { y: "Base_y - 0.004", x: A + "*0.2", z: B + "*0.25", espelha: "x", material: l, visivel: Q }),
h("concha_coxim_tras", "Coxins da concha, atrás", "0.014", D + " - 0.035 + 0.042*(Costas + 0.035) - Base_y", { y: "Base_y - 0.004", x: A + "*0.2", z: "-" + B + "*0.25", espelha: "x", material: l, visivel: Q }),
s("pe_reto", "Pés de madeira", [["0", A + "/2 - " + q("efx0"), F + " - " + q("efz0"), q("ea"), q("ea")], ["Base_y", A + "/2 - " + q("efx1"), F + " - " + q("efz1"), q("eb"), q("eb")]], { espelha: "x", material: z.mad, visivel: ta }),
s("pe_reto_tras", "Pés de madeira de trás", [["0", A + "/2 - " + q("etx0"), E + " + " + q("etz0"), q("ea"), q("ea")], ["Base_y", A + "/2 - " + q("etx1"), E + " + " + q("etz1"), q("eb"), q("eb")]], { espelha: "x", material: z.mad, visivel: ta }),
i("pe_palito", "Pés palito de madeira", [["0", A + "/2 - 0.02", B + "/2 - 0.03", "0.0095"], ["Base_y - 0.01", A + "/2 - 0.12", B + "/2 - 0.15", "0.0155"]], { espelha: "xz", material: z.mad, visivel: ua }),
j("palito_arame", "Arames de travamento", [["-(" + A + "/2 - 0.075)", "0", "-(" + B + "/2 - 0.1)"], [A + "/2 - 0.075", "0", B + "/2 - 0.1"]], "0.004", { y: "Base_y*0.52", em: [{}, { y: "0.008", rot: "2*atan((" + B + "/2 - 0.1)/(" + A + "/2 - 0.075))" }], material: l, visivel: ua }),
j("treno", "Trenó de vergalhão", [[A + "/2 - " + q("tx1"), "Base_y + 0.002", F + " - " + q("tzf1")], [A + "/2 - " + q("tx0"), n(p.tr + 0.004), F + " - " + q("tzf0")], [A + "/2 - " + q("tx0"), n(p.tr + 0.004), E + " + " + q("tzt0")], [A + "/2 - " + q("tx1"), "Base_y + 0.006", E + " + " + q("tzt1")]], q("tr"), { curva: q("tc"), espelha: "x", material: z.metal || z.mad, visivel: va }),
h("treno_sapata", "Sapatas do trenó", "0.0075", "0.008", { em: [{ z: F + " - " + q("tzf0") + " - 0.05" }, { z: E + " + " + q("tzt0") + " + 0.05" }], x: A + "/2 - " + q("tx0"), espelha: "x", material: m, visivel: va }),
j("treno_sob", "Vergalhões sob o assento", [["-(" + A + "/2 - " + q("tx1") + ")", "Base_y", "0"], [A + "/2 - " + q("tx1") + "", "Base_y", "0"]], "0.006", { em: [{ z: F + " - " + q("tzf1") }, { z: E + " + " + q("tzt1") }], material: z.metal || z.mad, visivel: va }),
j("pe_tubo", "Pernas de tubo de aço", [["0", "Base_y - se(" + Q + "; 0.012; 0.004)", B + "*0.16"], [A + "/2 - 0.085", "Base_y - se(" + Q + "; 0.012; 0.006)", B + "/2 - 0.12"], [A + "/2 - 0.016", "0.01", B + "/2 - 0.02"]], "0.01", { curva: "0.03", espelha: "xz", material: z.metal || z.mad, visivel: wa }),
h("pe_tubo_sapata", "Ponteiras", "0.0125", "0.02", { x: A + "/2 - 0.0165", z: B + "/2 - 0.0205", espelha: "xz", material: m, visivel: wa }),
j("estrela", "Base giratória de quatro pés", [["0", "Base_y*0.42", "0"], ["min(" + A + "; " + B + ")*0.26", "Base_y*0.3", "0"], ["min(" + A + "; " + B + ")*0.5 - 0.014", "0.02", "0"]], "0.018", { curva: "0.09", afina: 0.62, em: [{ rot: 45 }, { rot: 135 }, { rot: 225 }, { rot: 315 }], material: z.mad, visivel: xa }),
h("estrela_coluna", "Coluna giratória", "0.025", "Base_y*0.72", { y: "Base_y*0.28", material: l, visivel: xa }),
h("estrela_sapata", "Sapatas", "0.0105", "0.02", { x: "min(" + A + "; " + B + ")*0.5 - 0.016", em: [{ rot: 45 }, { rot: 135 }, { rot: 225 }, { rot: 315 }], material: m, visivel: xa }));
G.push(
j("bal_tubo", "Tubo contínuo da base", [["0", "0.0125", E + " + 0.05"], ["0", "0.0125", F + " - 0.0125"], ["0", D + " - 0.075", F + " - 0.03"], ["0", D + " - 0.075", E + " + 0.0125 + Inclina"], ["0", C + " - 0.1", E + " + 0.0125 + Inclina*0.25"]], "0.0125", { curva: "0.06", x: A + "/2 - 0.045", espelha: "x", material: z.metal || z.mad, visivel: R }),
j("bal_piso", "Travessa do piso", [["-(" + A + "/2 - 0.045)", "0.0125", "0"], [A + "/2 - 0.045", "0.0125", "0"]], "0.0125", { z: E + " + 0.05", material: z.metal || z.mad, visivel: R }),
j("bal_braco", "Tubos dos braços", [[A + "/2 - 0.045", D + " - 0.075", F + " - 0.12"], [A + "/2 - 0.016", D + " + 0.19", F + " - 0.13"], [A + "/2 - 0.016", D + " + 0.19", E + " + 0.12"], [A + "/2 - 0.045", D + " + 0.16", E + " + 0.07"]], "0.01", { curva: "0.045", espelha: "x", material: z.metal || z.mad, visivel: R }),
f("bal_apoio", "Apoios dos braços", "0.032", "0.022", "max(0.12; " + B + " - 0.3)", { canto: "0.012", borda: "0.006", bordaBaixo: "0.003", x: A + "/2 - 0.016", y: D + " + 0.19", z: "-0.005", espelha: "x", material: l, visivel: R }),
d("bal_almofada", "Assento estofado", "almofada", g({ exata: 1, dx: A + " - 0.09", dy: "0.065", dz: B + " - 0.1", canto: "0.05", coroa: "0.02", coroaB: "0", semente: 8, y: D + " - 0.065", z: "0.05", material: z.tec, visivel: R })),
r("bal_encosto", "Encosto", "ripa", A + " - 0.1", "Costas - 0.05", "0.05", "se(" + I("tela") + "; 0.008; 0.036)", { macia: 1, nu: 14, nv: 10, vivoR: "0.0045", giroX: _, y: D + " + se(" + I("tela") + "; 0.0511; 0.052)", z: E + " + se(" + I("tela") + "; 0.0234; 0.0203) + Inclina*(Costas - 0.05)/Costas", material: z.tec, pano: 1, visivel: R }));
G.push(
r("mol_assento", "Assento de compensado moldado", "mol_assento", A + " - 0.03", "0.055", B + "*0.7", "0.01", { nu: 16, nv: 14, y: D + " - 0.04", z: F + " - " + B + "*0.35", material: z.mad, visivel: S }),
r("mol_encosto", "Encosto de compensado moldado", "mol_encosto", A, "max(0.16; Costas*0.68)", "0.1", "0.01", { nu: 16, nv: 10, giroX: -8, y: C + " - max(0.16; Costas*0.68) + 0.0073", z: E + " + 0.0497 + 0.139*max(0.16; Costas*0.68)", material: z.mad, visivel: S }),
d("mol_perna", "Pernas de compensado em U", "varredura", { perfil: { tipo: "retangulo", dx: "0.05", dz: "0.016", canto: "0.003" }, curva: "0.05", caminho: [["-(" + A + "/2 - 0.03)", "0.0027", "0"], ["-(" + A + "/2 - 0.07)", D + " - 0.07", "0"], [A + "/2 - 0.07", D + " - 0.07", "0"], [A + "/2 - 0.03", "0.0027", "0"]], em: [{ z: F + " - 0.1" }, { z: E + " + 0.15" }], material: z.mad, visivel: S }),
d("mol_espinha", "Espinha que liga o assento ao encosto", "varredura", { perfil: { tipo: "retangulo", dx: "0.07", dz: "0.014", canto: "0.003" }, curva: "0.03", caminho: [["0", D + " - 0.053", F + " - 0.13"], ["0", D + " - 0.053", E + " + 0.04 + 0.139*" + K], ["0", C + " - " + K + " + 0.01", E + " + 0.0087 + 0.136*" + K], ["0", C + " - " + K + "*0.4", E + " + 0.0012 + 0.057*" + K]], material: z.mad, visivel: S }),
h("mol_coxim", "Coxins de borracha", "0.02", "0.0245", { em: [{ x: "0.02", z: F + " - 0.16" }, { x: "0.02", z: E + " + 0.2" }], y: D + " - 0.05", espelha: "x", material: m, visivel: S }));
var ya = function (za) { return G.filter(function (Aa) { return za.test(Aa.id); }).map(function (Aa) { return Aa.id; }); };
return { calc: W, solidos: G, ficha: c._ficha(G, [
["pes", "Pés e quadro", ["perna_frente", "perna_tras", "aba_frente", "aba_lado", "sapata"].concat(ya(/^(tubo_|bal_perna|bal_travessa|bal_calco|quadro_base|pe_|palito_|treno|estrela|bal_tubo|bal_piso|mol_perna|mol_espinha|mol_coxim|concha_)/)), "Encaixe colado na madeira; solda no aço", "#8a5a2b"],
["assento", "Assento", ["assento", "assento_madeira", "assento_trama", "assento_trama_lado", "bal_assento", "env_assento", "casca", "casca_almofada", "concha", "bal_almofada", "mol_assento"], "Parafusado por baixo", "#f79646"],
["encosto", "Encosto", ["ripa", "quadro_palha", "palha", "encosto", "lamina", "lamina_apoio", "bal_topo", "env_encosto", "bal_encosto", "mol_encosto"].concat(ya(/^vareta/)), "Encaixado nos montantes ou parafusado no quadro", "#4f81bd"],
["bracos", "Braços", ["bal_braco", "bal_apoio"], "Soldados no tubo da base", "#9bbb59"]], {
faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], z.tec], ["tras", "Costas", "vista", "perna_tras", [0, 0, -1], z.mad], ["piso", "Pés", "apoio", "sapata", [0, -1, 0]]],
ligacoes: [["pes", "piso", "apoio"], ["assento", "pes", "parafuso"], ["encosto", "pes", "encaixe"], ["bracos", "pes", "solda"]], uso: { x0: "-" + A + "/2", x1: A + "/2", z0: F, z1: F + " + 0.6" } }) };
}
function u(z) {
var A = z.Largura, B = z.Profundidade, C = [], D = Math.min(0.06, B * 0.14);
c._contorno(C, -A / 2, -B / 2 + D, A / 2, B / 2, 0.05); c._contorno(C, -A / 2 + 0.01, -B / 2, A / 2 - 0.01, -B / 2 + D, 0.02); return { linhas: C };
}
o.costas = [
[[0, 0, 7.6], [4, 0, 7.7], [6.6, 0.15, 8], [8.3, 0.75, 8.6]], [[0, 1.3, 8.3], [4, 1.3, 8.5], [7.6, 1.35, 8.9], [9.2, 1.6, 9.5]], [[0, 3, 8.5], [4, 3, 8.7], [8, 3, 9.2], [9.8, 3, 10]], [[0, 5.2, 6.4], [4, 5.2, 6.6], [8.1, 5.2, 7.2], [10, 5.2, 8]],
[[0, 7.4, 3.5], [4, 7.4, 3.7], [8, 7.4, 4.2], [9.7, 7.3, 5]], [[0, 9, 1.3], [4, 9, 1.5], [7.6, 8.95, 2], [9.1, 8.75, 2.8]], [[0, 10, 0], [4, 10, 0.1], [6.6, 9.9, 0.5], [8.1, 9.55, 1.1]]];
o.cabeca = [[[0, 0, 1.2], [5, 0, 1.6], [8.6, 0.8, 3]], [[0, 3, 0.6], [6, 3, 1.2], [9.8, 3.1, 3.4]], [[0, 7, 0.2], [6, 7, 0.9], [9.8, 6.8, 3.1]], [[0, 10, 0], [5, 10, 0.5], [8.4, 9.1, 1.9]]];
o.faixa = [[[0, 0, 0], [5, 0, 0.25], [10, 0, 1]], [[0, 1, 0], [5, 1, 0.25], [10, 1, 1]]];
function v(z, A, B, C) {
var D = o[z], E = D.length, F = D[0].length - 1, G = D[0].concat(D.slice(1, E - 1).map(function (N) { return N[F]; }), D[E - 1].slice().reverse()), H = [], I, J, K, L;
G = G.concat(G.slice(1, G.length - 1).reverse().map(function (N) { return [-N[0], N[1], N[2]]; })); L = G.length;
function M(N, O, P, Q, R) { return 0.5 * (2 * O + (P - N) * R + (2 * N - 5 * O + 4 * P - Q) * R * R + (3 * O - N - 3 * P + Q) * R * R * R); }
for (I = 0; I < L; I++) for (J = 0; J < 2; J++) { K = [0, 1, 2].map(function (N) { return M(G[(I + L - 1) % L][N], G[I][N], G[(I + 1) % L][N], G[(I + 2) % L][N], J / 2); }); K[1] = Math.max(0, Math.min(10, K[1])); H.push(["(" + A + ")*" + n(K[0] / 20), "(" + B + ")*" + n(K[1] / 10), "(" + C + ")*" + n(K[2] / 10 - 0.5)]); }
return H;
}
function w(z) {
var A = z.W, B = z.D, C = z.H, D = "Topo_assento", E = "-" + B + "/2", F = [], G = "plástico preto";
function H(ba) { return z.est + " = \"" + ba + "\""; }
var I = H("tela"), J = H("lamina"), K = H("concha"), L = "nao(" + I + " ou " + J + " ou " + K + ")", M = "nao(" + K + ")", N = z.cabeca, O = z.bra + " = \"T\"", P = z.bra + " = \"arco\"", Q = "nao(" + O + " ou " + P + ")";
var R = [e("Topo_assento", z.hs, "Do piso ao topo do assento"),
e("Raio_base", "min(" + B + "/2; (" + A + "/2 - 0.0077)/0.951)", "Do centro à ponta do rodízio"), e("Centro_base", B + "/2 - Raio_base", "Centro da coluna, no comprimento"),
e("Assento_larg", "se(" + Q + "; se(Raio_base < " + B + "/2; min(0.5; " + A + " - 0.06); " + A + "); min(0.52; " + A + " - 0.13))", "Largura do assento"), e("Assento_prof", "min(0.48; " + B + "*0.76)", "Profundidade do assento"),
e("Encosto_fundo", "max(0.09; min(0.17; Centro_base - Assento_prof/2 + 0.07 + " + B + "/2))", "Da lombar ao topo do encosto, na horizontal"), e("Assento_z", E + " + Encosto_fundo - 0.05 + Assento_prof/2", "Centro do assento"),
e("Cabeca_alt", "se(" + k(I, N) + "; 0.17; 0)", "Espaço do apoio de cabeça"), e("Encosto_alt", C + " - Topo_assento - 0.045 - Cabeca_alt", "Altura do encosto"), e("Encosto_larg", "min(0.47; Assento_larg - 0.02)", "Largura do encosto")];
var S = [0, 72, 144, 216, 288].map(function (ba) { return { rot: ba, z: "Centro_base" }; }), T = D + " + 0.045", U = E + " + Encosto_fundo/2", V = D + " - 0.085";
function W(ba) { return E + " + Encosto_fundo*" + n(ba); }
F.push(
d("pa", "Pás da base", "transicao", { secoes: [{ y: "0", z: "0", perfil: { tipo: "retangulo", dx: "0.026", dz: "0.02", canto: "0.004" } }, { y: "(Raio_base - 0.045)*0.55", z: "0.011", perfil: { tipo: "retangulo", dx: "0.036", dz: "0.026", canto: "0.005" } }, { y: "Raio_base - 0.045", z: "0.034", perfil: { tipo: "retangulo", dx: "0.05", dz: "0.036", canto: "0.006" } }], giroX: -90, em: S.map(function (ba) { return { rot: ba.rot, x: "sen(" + ba.rot + ")*(Raio_base - 0.02)", y: "0.068", z: "Centro_base + cos(" + ba.rot + ")*(Raio_base - 0.02)" }; }), material: z.base }),
h("cubo", "Cubo da base", "0.034", "0.062", { borda: "0.006", y: "0.07", z: "Centro_base", material: z.base }),
j("rodizio", "Rodas dos rodízios", [["0.0055", "0.025", "Raio_base - 0.025"], ["0.0235", "0.025", "Raio_base - 0.025"]], "0.025", { espelha: "x", em: S, material: G }),
f("garfo", "Garfos dos rodízios", "0.011", "0.034", "0.036", { borda: "0", y: "0.026", z: "Raio_base - 0.025", em: S, material: G }),
h("capa1", "Capa telescópica da coluna", "0.027", "(" + D + " - 0.25)*0.5", { y: "0.13", z: "Centro_base", material: l }),
h("capa2", "Capa telescópica, segundo estágio", "0.0225", "(" + D + " - 0.25)*0.3", { y: "0.13 + (" + D + " - 0.25)*0.5", z: "Centro_base", material: l }),
h("pistao", "Haste do pistão a gás", "0.014", "(" + D + " - 0.25)*0.2 + 0.012", { y: "0.128 + (" + D + " - 0.25)*0.8", z: "Centro_base", material: "inox" }),
f("mecanismo", "Mecanismo de inclinação", "0.17", "0.034", "0.2", { canto: "0.02", borda: "0.006", y: D + " - 0.115", z: "Centro_base", material: l }),
j("alavanca", "Alavanca da altura", [["0.07", D + " - 0.1", "Centro_base + 0.03"], ["Assento_larg/2 - 0.03", D + " - 0.108", "Centro_base + 0.03"]], "0.005", { material: l }),
j("alavanca_punho", "Punho da alavanca", [["Assento_larg/2 - 0.06", D + " - 0.107", "Centro_base + 0.03"], ["Assento_larg/2 - 0.012", D + " - 0.109", "Centro_base + 0.03"]], "0.009", { material: G }));
F.push(
f("assento_fundo", "Contra-assento", "Assento_larg - 0.03", "0.022", "Assento_prof - 0.03", { canto: "0.07", borda: "0.006", bordaBaixo: "0.012", y: D + " - 0.084", z: "Assento_z", material: G, visivel: M }),
d("assento", "Assento", "almofada", g({ exata: 1, dx: "Assento_larg", dy: "0.066", dz: "Assento_prof", canto: "0.085", borda: "0.026", coroa: "0.016", coroaB: "0", semente: 4, y: D + " - 0.066", z: "Assento_z", material: z.tec, visivel: M })));
var X = "Encosto_larg - 0.0188", Y = "Encosto_alt - 0.0188", Z = "Encosto_fundo - 0.0188";
F.push(
j("moldura", "Moldura do encosto", v("costas", X, Y, Z), "0.0094", { fechado: 1, y: T + " + 0.0094", z: U, material: G, visivel: I }),
r("malha", "Tela do encosto", "costas", "Encosto_larg - 0.018", "Encosto_alt - 0.018", "Encosto_fundo - 0.018", "0.0025", { nu: 14, nv: 12, y: T + " + 0.009", z: U, material: z.enc, pano: 1, visivel: I }),
r("lombar", "Apoio lombar", "faixa", "Encosto_larg*0.95", "0.05", "Encosto_fundo*0.15 + 0.008", "0.008", { nu: 14, nv: 2, y: T + " + Encosto_alt*0.22", z: W(0.9) + " - 0.014", material: G, visivel: I }),
d("haste", "Haste do encosto", "varredura", { perfil: { tipo: "retangulo", dx: "0.062", dz: "0.014", canto: "0.005" }, curva: "0.05", caminho: [["0", D + " - 0.1", "Centro_base - 0.06"], ["0", D + " - 0.1", W(0.84) + " - 0.045"], ["0", T + " + Encosto_alt*0.1", W(0.84) + " - 0.04"], ["0", T + " + Encosto_alt*0.34", W(0.8) + " - 0.022"]], material: G, visivel: M }),
r("cabeca", "Apoio de cabeça", "cabeca", "min(0.3; Encosto_larg*0.68)", "0.135", "0.06", "0.032", { macia: 1, nu: 12, nv: 8, vivoR: "0.003", y: C + " - 0.135", z: E + " + 0.034", material: z.tec, visivel: k(I, N) }),
d("cabeca_haste", "Haste do apoio de cabeça", "varredura", { perfil: { tipo: "retangulo", dx: "0.04", dz: "0.01", canto: "0.004" }, curva: "0.02", caminho: [["0", T + " + Encosto_alt*0.9", E + " + 0.016"], ["0", C + " - 0.1", E + " + 0.0062"], ["0", C + " - 0.05", E + " + 0.014"]], material: G, visivel: k(I, N) }));
F.push(
r("placa", "Capa traseira do encosto", "costas", "Encosto_larg - 0.02", "Encosto_alt - 0.015", "Encosto_fundo - 0.022", "0.008", { nu: 12, nv: 10, y: T, z: U + " - 0.011", material: G, visivel: L }),
r("espuma", "Encosto estofado", "costas", "Encosto_larg", "Encosto_alt", "Encosto_fundo - 0.004", "0.055", { macia: 1, nu: 16, nv: 14, vivoR: "0.0035", y: T, z: U + " + 0.008", material: z.enc, pano: 1, visivel: L }),
r("travesseiro", "Travesseiro do encosto", "cabeca", "Encosto_larg*0.8", "0.2", "0.065", "0.045", { macia: 1, nu: 14, nv: 8, vivoR: "0.003", giroX: "0 - atan(Encosto_fundo*0.85/Encosto_alt)", y: C + " - 0.245", z: E + " + 0.066 + Encosto_fundo*0.2", material: z.enc, pano: 1, visivel: k(L, N) }),
r("lamina", "Casca de compensado", "costas", "Encosto_larg", "Encosto_alt", "Encosto_fundo", "0.011", { nu: 16, nv: 14, y: T, z: U, material: z.enc, visivel: J }),
r("lamina_espuma", "Almofada do encosto", "costas", "Encosto_larg - 0.05", "Encosto_alt - 0.05", "Encosto_fundo - 0.012", "0.04", { macia: 1, nu: 16, nv: 14, vivoR: "0.0035", y: T + " + 0.025", z: U + " + 0.026", material: z.tec, pano: 1, visivel: J }),
r("casca", "Concha de plástico moldado", "plastico", "Assento_larg", C + " - " + D + " + 0.045", "Assento_z + Assento_prof/2 + " + B + "/2", "0.006", { nu: 20, nv: 24, y: D + " - 0.045", z: "(Assento_z + Assento_prof/2 - " + B + "/2)/2", material: z.tec, visivel: K }),
f("casca_apoio", "Apoio da concha", "0.22", "0.05", "0.2", { canto: "0.03", borda: "0.006", y: D + " - 0.083", z: "Centro_base", material: G, visivel: K }));
var _ = A + "/2 - 0.045", $ = A + "/2 - 0.026";
F.push(
d("braco_suporte", "Suportes dos braços", "varredura", { perfil: { tipo: "retangulo", dx: "0.05", dz: "0.014", canto: "0.005" }, curva: "0.035", caminho: [["Assento_larg/2 - 0.12", V, "0"], [_, V, "0"], [_, D + " + 0.1", "0"]], z: "Assento_z - 0.02", espelha: "x", material: G, visivel: O }),
f("braco_coluna", "Colunas dos braços", "0.02", "0.13", "0.055", { canto: "0.008", x: _, y: D + " + 0.045", z: "Assento_z - 0.02", espelha: "x", material: G, visivel: O }),
f("braco_apoio", "Apoios dos braços", "0.09", "0.026", "0.25", { canto: "0.03", borda: "0.009", bordaBaixo: "0.004", x: _, y: D + " + 0.174", z: "Assento_z + 0.005", espelha: "x", material: G, visivel: O }),
j("arco", "Braços em arco", [["Assento_larg/2 - 0.1", V + " + 0.004", "Assento_z + 0.1"], [$, V + " + 0.004", "Assento_z + 0.1"], [$, D + " + 0.19", "Assento_z + 0.14"], [$, D + " + 0.2", "Assento_z - 0.13"], [$, V + " + 0.004", "Assento_z - 0.1"], ["Assento_larg/2 - 0.1", V + " + 0.004", "Assento_z - 0.1"]], "0.0094", { curva: "0.055", espelha: "x", material: z.base, visivel: P }),
f("arco_apoio", "Apoios dos braços", "0.052", "0.026", "0.23", { canto: "0.02", borda: "0.01", bordaBaixo: "0.004", x: $, y: D + " + 0.2", z: "Assento_z + 0.005", giroX: -2, espelha: "x", material: z.tec, visivel: P }));
var aa = { pa: 1, cubo: 1, rodizio: 1, garfo: 1, capa1: 1, capa2: 1 };
return { calc: R, solidos: F, partesMoveis: [{ id: "giro", nome: "Assento que gira", tipo: "giro", solidos: F.filter(function (ba) { return !aa[ba.id]; }).map(function (ba) { return ba.id; }), eixo: { x: "0", y: "0", z: "Centro_base" }, angulo: "90", sentido: 1 }], ficha: c._ficha(F, [
["pes", "Base giratória", ["pa", "cubo", "rodizio", "garfo", "capa1", "capa2", "pistao"], "Pistão entra por pressão no cubo; rodízio de pino", "#7f7f7f"],
["mecanismo", "Mecanismo", ["mecanismo", "alavanca", "alavanca_punho", "haste"], "Parafusado sob o assento", "#8a5a2b"],
["assento", "Assento", ["assento_fundo", "assento", "casca", "casca_apoio"], "Parafusado no mecanismo", "#f79646"],
["encosto", "Encosto", ["moldura", "malha", "lombar", "placa", "espuma", "lamina", "lamina_espuma", "travesseiro", "cabeca", "cabeca_haste"], "Parafusado na haste", "#4f81bd"],
["bracos", "Braços", ["braco_suporte", "braco_coluna", "braco_apoio", "arco", "arco_apoio"], "Parafusados sob o assento", "#9bbb59"]], {
faces: [["frente", "Frente do assento", "vista", "assento", [0, 0, 1], z.tec], ["tras", "Costas", "vista", "haste", [0, 0, -1]], ["piso", "Rodízios", "apoio", "rodizio", [0, -1, 0]]],
ligacoes: [["pes", "piso", "apoio"], ["mecanismo", "pes", "encaixe"], ["assento", "mecanismo", "parafuso"], ["encosto", "mecanismo", "parafuso"], ["bracos", "assento", "parafuso"]], uso: { x0: "-" + A + "/2", x1: A + "/2", z0: B + "/2", z1: B + "/2 + 0.6" } }) };
}
function x(z) {
var A = z.Largura, B = z.Profundidade, C = [], D = Math.min(B / 2, A / 2), E, F, G, H = B / 2 - D;
for (E = 0; E < 24; E++) { F = E * Math.PI / 12; G = F + Math.PI / 12; C.push(D * Math.cos(F), H + D * Math.sin(F), D * Math.cos(G), H + D * Math.sin(G)); }
c._contorno(C, -A * 0.38, -B / 2 + 0.09, A * 0.38, B / 2 - 0.07, 0.07); c._contorno(C, -A * 0.36, -B / 2, A * 0.36, -B / 2 + 0.07, 0.03); return { linhas: C };
}
var y = { cadeira: t, simbolo: u, giratoria: w, simboloGiratoria: x, REDE: o, AJ: p };
a.CadeirasMoveis = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
