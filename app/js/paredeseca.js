/*RA:824b205a5e6342ae6cce4a77c72a8232:bee5ddc63153c88b648a99f9bc531387*/
(function (a) {
"use strict";
function b(G, H) { var I = typeof G === "number" ? G : parseFloat(G); return isFinite(I) ? I : (H == null ? 0 : H); }
function c(G) { return Array.isArray(G) ? G : []; }
function d(G) { return Math.round(b(G) * 1e4) / 1e4; }
function e(G) { return Math.round(b(G) * 1e6) / 1e6; }
var f = 7850;
var g = {
chapa_st_125: { rotulo: "Chapa de gesso ST 12,5 mm (standard)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [1.8, 2.4, 3.0], pesoM2: 8.35, mat3d: "chapaST", hach: "gesso",
fonte: "PL-MAN p.8 (8,00 a 8,35 kg/m²; vale o maior). Cartão cinza: PL-CAT p.5 (o SINAPI 39413 diz branca)" },
chapa_st_15: { rotulo: "Chapa de gesso ST 15 mm (standard)", tipo: "gesso", e: 15, larg: 1.2, comp: [1.8, 2.4], pesoM2: 11.5, mat3d: "chapaST", hach: "gesso", fonte: "PL-MAN p.8" },
chapa_ru_125: { rotulo: "Chapa de gesso RU 12,5 mm (resistente à umidade, verde)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [1.8, 2.4, 3.0], pesoM2: 8.6, mat3d: "chapaRU", hach: "gesso", espacMax: 0.40,
fonte: "PL-MAN p.8 (peso) e p.21 (montante a no máximo 400 mm com RU); cartão verde: PL-CAT p.9 e ABD" },
chapa_ru_15: { rotulo: "Chapa de gesso RU 15 mm (resistente à umidade, verde)", tipo: "gesso", e: 15, larg: 1.2, comp: [2.4], pesoM2: 11.8, mat3d: "chapaRU", hach: "gesso", espacMax: 0.40, fonte: "PL-MAN p.8 e p.21" },
chapa_rf_125: { rotulo: "Chapa de gesso RF 12,5 mm (resistente ao fogo, rosa)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [1.8, 2.4, 3.0], pesoM2: 9.35, mat3d: "chapaRF", hach: "gesso",
fonte: "PL-MAN p.8; cartão rosa: PL-CAT p.11 e ABD" },
chapa_rf_15: { rotulo: "Chapa de gesso RF 15 mm (resistente ao fogo, rosa)", tipo: "gesso", e: 15, larg: 1.2, comp: [2.4], pesoM2: 11.76, mat3d: "chapaRF", hach: "gesso", fonte: "PL-MAN p.8" },
chapa_habito_125: { rotulo: "Chapa de gesso alta resistência a impacto 12,5 mm (tipo Habito)", tipo: "gesso", e: 12.5, larg: 1.2, comp: [2.0], pesoM2: 12, mat3d: "chapaST", hach: "gesso", fonte: "PL-CAT p.21" },
chapa_glasroc_125: { rotulo: "Placa de gesso com véu de vidro 12,5 mm (área externa, tipo Glasroc X)", tipo: "glassmat", e: 12.5, larg: 1.2, comp: [2.4], pesoM2: 12, mat3d: "glassmat", hach: "cimenticia",
fonte: "PL-CAT p.25 e ficha Glasroc X (10,5 a 12 kg/m²; vale o maior)" },
cimenticia_6: { rotulo: "Placa cimentícia 6 mm", tipo: "cimenticia", e: 6, larg: 1.2, comp: [2.0, 2.4, 3.0], pesoM2: 10.2, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.30,
fonte: "ET-EP p.3 (10,2 kg/m²; Brasilit 9,2); montante a 300 mm: ET-CI p.14; junta ≥ 3 mm: ET-EP p.2" },
cimenticia_8: { rotulo: "Placa cimentícia 8 mm", tipo: "cimenticia", e: 8, larg: 1.2, comp: [2.0, 2.4, 3.0], pesoM2: 13.6, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.40, fonte: "ET-EP p.3 (Brasilit 12,2); ET-CI p.14" },
cimenticia_10: { rotulo: "Placa cimentícia 10 mm", tipo: "cimenticia", e: 10, larg: 1.2, comp: [2.0, 2.4, 3.0], pesoM2: 17.0, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.40, fonte: "ET-EP p.3 (Brasilit 15,3); ET-CI p.14" },
cimenticia_12: { rotulo: "Placa cimentícia 12 mm", tipo: "cimenticia", e: 12, larg: 1.2, comp: [2.4, 3.0], pesoM2: 20.4, mat3d: "cimenticia", hach: "cimenticia", junta: 3, espacMax: 0.40, fonte: "ET-EP p.3 (Brasilit 18,4); ET-CI p.14" },
osb_95: { rotulo: "OSB 9,5 mm", tipo: "osb", e: 9.5, larg: 1.2, comp: [2.4], pesoM2: 6.1, mat3d: "osb", hach: "osb", fonte: "LP-APA: 17,7 kg/placa 1,20 × 2,40 (6,1 kg/m² derivado)" },
osb: { rotulo: "OSB 11,1 mm", tipo: "osb", e: 11.1, larg: 1.2, comp: [2.4], pesoM2: 7.1, mat3d: "osb", hach: "osb", fonte: "LP-APA: 20,4 kg/placa (7,1 kg/m² derivado); montante a no máximo 600 mm: LP-CES" },
osb_151: { rotulo: "OSB 15,1 mm", tipo: "osb", e: 15.1, larg: 1.2, comp: [2.4], pesoM2: 9.5, mat3d: "osb", hach: "osb", fonte: "LP-APA: 27,3 kg/placa (derivado)" },
osb_183: { rotulo: "OSB 18,3 mm", tipo: "osb", e: 18.3, larg: 1.2, comp: [2.4], pesoM2: 11.7, mat3d: "osb", hach: "osb", fonte: "LP-APA: 33,7 kg/placa (derivado)" }
};
function h(G) { return d((b(G.alma) + 2 * b(G.aba) + 2 * b(G.enr || 0)) / 1000 * b(G.t) / 1000 * f); }
var i = {
M48: { rotulo: "Montante M48", sist: "drywall", papel: "montante", alma: 46.5, aba: 36, enr: 7, t: 0.5, peso: 0.49, barra: 3.0, sinapi: null, fonte: "PL-MAN p.9: alma 46,5, abas 37/35 (média 36), enrijecedor 7, chapa 0,50 mm Z275 (ABD), 0,49 kg/m" },
M70: { rotulo: "Montante M70", sist: "drywall", papel: "montante", alma: 68.5, aba: 36, enr: 7, t: 0.5, peso: 0.58, barra: 3.0, fonte: "PL-MAN p.9; 0,58 kg/m" },
M90: { rotulo: "Montante M90", sist: "drywall", papel: "montante", alma: 88.5, aba: 36, enr: 7, t: 0.5, peso: 0.70, barra: 3.0, fonte: "PL-MAN p.9; 0,70 kg/m" },
G48: { rotulo: "Guia G48", sist: "drywall", papel: "guia", alma: 48, aba: 30, enr: 0, t: 0.5, peso: 0.40, barra: 3.0, sinapi: "39418", fonte: "PL-MAN p.9; 0,40 kg/m; insumo SINAPI 39418" },
G70: { rotulo: "Guia G70", sist: "drywall", papel: "guia", alma: 70, aba: 30, enr: 0, t: 0.5, peso: 0.49, barra: 3.0, sinapi: "39419", fonte: "PL-MAN p.9; 0,49 kg/m; insumo SINAPI 39419" },
G90: { rotulo: "Guia G90", sist: "drywall", papel: "guia", alma: 90, aba: 30, enr: 0, t: 0.5, peso: 0.58, barra: 3.0, sinapi: "39420", fonte: "PL-MAN p.9; 0,58 kg/m; insumo SINAPI 39420" },
Ue90: { rotulo: "Montante Ue 90×40×12 #0,95", sist: "steelframe", papel: "montante", alma: 90, aba: 40, enr: 12, t: 0.95, barra: 6.0, fonte: "ET-CI p.9 e LP-CES p.17 (seção); chapa 0,95 mm Z275 (PL-CAT p.36); peso derivado" },
Ue140: { rotulo: "Montante Ue 140×40×12 #0,95", sist: "steelframe", papel: "montante", alma: 140, aba: 40, enr: 12, t: 0.95, barra: 6.0, fonte: "ET-CI p.9; peso derivado" },
Ue200: { rotulo: "Montante Ue 200×40×12 #1,25", sist: "steelframe", papel: "montante", alma: 200, aba: 40, enr: 12, t: 1.25, barra: 6.0, fonte: "ET-CI p.9 (0,95 a 3,0 mm; 1,25 adotado para a alma de 200)" },
U92: { rotulo: "Guia U 92×38 #0,95", sist: "steelframe", papel: "guia", alma: 92, aba: 38, enr: 0, t: 0.95, barra: 6.0, fonte: "ET-CI p.9; peso derivado" },
U142: { rotulo: "Guia U 142×38 #0,95", sist: "steelframe", papel: "guia", alma: 142, aba: 38, enr: 0, t: 0.95, barra: 6.0, fonte: "ET-CI p.9; peso derivado" },
U202: { rotulo: "Guia U 202×38 #1,25", sist: "steelframe", papel: "guia", alma: 202, aba: 38, enr: 0, t: 1.25, barra: 6.0, fonte: "ET-CI p.9; peso derivado" }
};
Object.keys(i).forEach(function (G) { var H = i[G]; if (H.peso == null) { H.peso = h(H); H.pesoDerivado = true; } });
var j = { M48: "G48", M70: "G70", M90: "G90", Ue90: "U92", Ue140: "U142", Ue200: "U202" };
var k = {
lv50: { rotulo: "Lã de vidro 50 mm", e: 50, dens: 10, fonte: "PL-CAT p.28 (o catálogo escreve 10 kg/m²; o peso do rolo só fecha com 10 kg/m³)" },
lv70: { rotulo: "Lã de vidro 70 mm", e: 70, dens: 10, fonte: "PL-CAT p.28" },
lv100: { rotulo: "Lã de vidro 100 mm", e: 100, dens: 10, fonte: "PL-CAT p.28" },
lr51: { rotulo: "Lã de rocha 51 mm", e: 51, dens: 32, fonte: "ET-LR (32 kg/m³)" },
lr75: { rotulo: "Lã de rocha 75 mm", e: 75, dens: 32, fonte: "ET-LR (32 kg/m³)" }
};
var l = {
"73/48/600": { alt: 2.50, peso: 20, db: [36, 43], fogo: [30, 30] }, "73/48/400": { alt: 2.70, peso: 20, db: [36, 43], fogo: [30, 30] },
"78/48/600": { alt: 2.60, peso: 26, db: [37, 45], fogo: [30, 60] }, "78/48/400": { alt: 2.80, peso: 26, db: [37, 45], fogo: [30, 60] },
"95/70/600": { alt: 3.00, peso: 20, db: [40, 47], fogo: [30, 30] }, "95/70/400": { alt: 3.30, peso: 20, db: [40, 47], fogo: [30, 30] },
"100/70/600": { alt: 3.10, peso: 26, db: [39, 46], fogo: [30, 60] }, "100/70/400": { alt: 3.40, peso: 27, db: [39, 46], fogo: [30, 60] },
"115/90/600": { alt: 3.50, peso: 20, db: [42, 47], fogo: [30, 30] }, "115/90/400": { alt: 3.85, peso: 21, db: [42, 47], fogo: [30, 30] },
"120/90/600": { alt: 3.60, peso: 26, db: [43, 48], fogo: [30, 60] }, "120/90/400": { alt: 3.95, peso: 27, db: [43, 48], fogo: [30, 60] },
"73/48/600/MD": { alt: 2.90, peso: 21, db: [36, 43], fogo: [30, 30] }, "73/48/400/MD": { alt: 3.25, peso: 21, db: [36, 43], fogo: [30, 30] },
"95/70/600/MD": { alt: 3.60, peso: 21, db: [40, 47], fogo: [30, 30] }, "95/70/400/MD": { alt: 4.05, peso: 22, db: [40, 47], fogo: [30, 30] },
"115/90/600/MD": { alt: 4.15, peso: 21, db: [42, 47], fogo: [30, 30] }, "115/90/400/MD": { alt: 4.60, peso: 22, db: [42, 47], fogo: [30, 30] },
"98/48/600": { alt: 2.90, peso: 36, db: [42, 50], fogo: [60, 90] }, "98/48/400": { alt: 3.20, peso: 37, db: [44, 50], fogo: [60, 90] },
"108/48/600": { alt: 3.00, peso: 49, db: [45, 51], fogo: [90, 120] }, "108/48/400": { alt: 3.30, peso: 49, db: [45, 51], fogo: [90, 120] },
"120/70/600": { alt: 3.70, peso: 36, db: [46, 54], fogo: [60, 90] }, "120/70/400": { alt: 4.10, peso: 37, db: [46, 54], fogo: [60, 90] },
"130/70/600": { alt: 3.80, peso: 49, db: [47, 53], fogo: [90, 120] }, "130/70/400": { alt: 4.20, peso: 50, db: [47, 53], fogo: [90, 120] },
"140/90/600": { alt: 4.20, peso: 37, db: [47, 55], fogo: [60, 90] }, "140/90/400": { alt: 4.60, peso: 37, db: [47, 55], fogo: [60, 90] },
"150/90/600": { alt: 4.30, peso: 49, db: [48, 56], fogo: [90, 120] }, "150/90/400": { alt: 4.70, peso: 50, db: [48, 56], fogo: [90, 120] },
"98/48/600/MD": { alt: 3.50, peso: 37, db: [44, 50], fogo: [60, 90] }, "98/48/400/MD": { alt: 3.80, peso: 38, db: [44, 50], fogo: [60, 90] },
"108/48/600/MD": { alt: 3.50, peso: 50, db: [45, 51], fogo: [90, 120], nota: "Knauf 3,50 m × Placo 3,60 m: vale o menor" },
"108/48/400/MD": { alt: 3.50, peso: 50, db: [45, 51], fogo: [90, 120], nota: "Knauf 3,50 m × Placo 4,00 m: vale o menor" },
"120/70/600/MD": { alt: 4.40, peso: 43, db: [46, 54], fogo: [60, 90] }, "120/70/400/MD": { alt: 4.80, peso: 38, db: [46, 54], fogo: [60, 90] },
"140/90/600/MD": { alt: 5.00, peso: 38, db: [47, 55], fogo: [60, 90] }, "140/90/400/MD": { alt: 5.00, peso: 39, db: [47, 55], fogo: [60, 90], nota: "Knauf 5,00 m × Placo 5,50 m: vale o menor" }
};
var m = "PL-MAN p.14–16 (Placostil; ensaios IPT) conferido com KN p.3–9 (Knauf W111/W112)";
function n(G, H, I) {
var J = H < 0.5;
var K = G >= 2 ? 6 : (J ? 30 : 22), L = G >= 2 ? (J ? 30 : 22) : 0;
return { parafuso25: K, parafuso35: L, metalMetal: I ? (J ? 10 : 6) : 2, massaKg: G >= 2 ? 1.88 : 0.94, fitaM: 2.80,
fonte: "PL-MAN p.21 (consumo por m² de parede; massa Placomix; 2 chapas/face com espaçamento 400: parafuso 35 pela mesma proporção de 1 chapa — adotado)" };
}
var o = {
"1+1": { semVao: "96358", vaoMaior6: "96359", vaoMenor6: "104718" },
"2+2": { semVao: "96366", vaoMaior6: "96367", vaoMenor6: "104722" },
"1+2": { semVao: "96362", vaoMaior6: "96363", vaoMenor6: "104720" },
"1+0": { semVao: "96370", vaoMaior6: "96371", vaoMenor6: "104724" },
la_vidro: "104725", la_pet: "104726", reforcoMetalico: "96373", reforcoMadeira: "96374"
};
var p = { sistema: "drywall", montante: "M70", espac: 0.60, md: false, la: null, folgaPiso: 0.010, folgaTeto: 0.0, montanteMenor: 0.010, vergaPasse: 0.15, ombreiraDupla: true };
function q(G) {
var H = {}, I; for (I in p) if (Object.prototype.hasOwnProperty.call(p, I)) H[I] = p[I];
if (G && typeof G === "object") for (I in G) if (Object.prototype.hasOwnProperty.call(G, I) && G[I] != null) H[I] = G[I];
if (!i[H.montante]) H.montante = H.sistema === "steelframe" ? "Ue90" : "M70";
H.guia = i[H.guia] ? H.guia : j[H.montante];
H.espac = Math.max(0.2, Math.min(0.8, b(H.espac, 0.6)));
if (H.la && !k[H.la]) H.la = null;
return H;
}
function r(G, H, I, J, K, L, M, N, O) {
var P = H / 1000, Q = I / 1000, R = J / 1000, S = K / 1000, T = [];
var U = O > 0 ? G : G + P - S, V = O > 0 ? G + P - S : G;
T.push({ u0: U, u1: U + S, y0: M, y1: N, w0: L - Q / 2, w1: L + Q / 2 });
T.push({ u0: G, u1: G + P, y0: M, y1: N, w0: L - Q / 2, w1: L - Q / 2 + S });
T.push({ u0: G, u1: G + P, y0: M, y1: N, w0: L + Q / 2 - S, w1: L + Q / 2 });
if (R > 0) {
T.push({ u0: V, u1: V + S, y0: M, y1: N, w0: L - Q / 2, w1: L - Q / 2 + R });
T.push({ u0: V, u1: V + S, y0: M, y1: N, w0: L + Q / 2 - R, w1: L + Q / 2 });
}
return T;
}
function s(G, H, I, J, K, L, M, N) {
var O = I / 1000, P = J / 1000, Q = K / 1000, R = [];
var S = N ? M - Q : M, T = N ? M - O : M, U = N ? M : M + O;
R.push({ u0: G, u1: H, y0: S, y1: S + Q, w0: L - P / 2, w1: L + P / 2 });
R.push({ u0: G, u1: H, y0: T, y1: U, w0: L - P / 2, w1: L - P / 2 + Q });
R.push({ u0: G, u1: H, y0: T, y1: U, w0: L + P / 2 - Q, w1: L + P / 2 });
return R;
}
function t(G) {
var H = q(G.sistema), I = b(G.L), J = b(G.H), K = [];
if (!(I > 0.05 && J > 0.05)) return { ok: false, motivo: "Parede curta demais para o quadro." };
var L = i[H.montante], M = i[H.guia];
var N = c(G.camadas), O = N.filter(function (oa) { return oa.face === "nucleo"; })[0];
var P = O ? (b(O.w0) + b(O.w1)) / 2 : 0;
var Q = L.aba / 1000, R = M.aba / 1000;
var S = c(G.vaos).map(function (oa) { return { x0: Math.max(0, b(oa.x0)), x1: Math.min(I, b(oa.x1)), y0: Math.max(0, b(oa.y0)), y1: Math.min(J, b(oa.y1)) }; })
.filter(function (oa) { return oa.x1 - oa.x0 > 0.05 && oa.y1 - oa.y0 > 0.05; }).sort(function (oa, pa) { return oa.x0 - pa.x0; });
var T = [];
var U = R - 0.0, V = J - b(H.montanteMenor, 0.01);
U = 0.0;
function W(oa, pa) { var qa = (oa + pa) / 2; for (var ra = 0; ra < S.length; ra++) { var sa = S[ra]; if (qa > sa.x0 + Q && qa < sa.x1 - Q) return sa; } return null; }
var X = [];
S.forEach(function (oa) {
T.push({ tipo: "ombreira", perfil: H.montante, u0: oa.x0 - Q, u1: oa.x0, y0: U, y1: V, abre: -1 });
T.push({ tipo: "ombreira", perfil: H.montante, u0: oa.x1, u1: oa.x1 + Q, y0: U, y1: V, abre: 1 });
if (H.ombreiraDupla) {
T.push({ tipo: "ombreira-reforco", perfil: H.montante, u0: oa.x0 - 2 * Q, u1: oa.x0 - Q, y0: U, y1: V, abre: 1 });
T.push({ tipo: "ombreira-reforco", perfil: H.montante, u0: oa.x1 + Q, u1: oa.x1 + 2 * Q, y0: U, y1: V, abre: -1 });
}
X.push([oa.x0 - (H.ombreiraDupla ? 2 : 1) * Q - 0.03, oa.x1 + (H.ombreiraDupla ? 2 : 1) * Q + 0.03]);
var pa = b(H.vergaPasse, 0.15);
T.push({ tipo: "verga", perfil: H.guia, u0: Math.max(0, oa.x0 - pa), u1: Math.min(I, oa.x1 + pa), y0: oa.y1, y1: oa.y1 + R, cima: false });
if (oa.y0 > 0.05) T.push({ tipo: "contraverga", perfil: H.guia, u0: Math.max(0, oa.x0 - pa), u1: Math.min(I, oa.x1 + pa), y0: oa.y0 - R, y1: oa.y0, cima: true, adotado: true });
});
function Y(oa, pa) { for (var qa = 0; qa < X.length; qa++) if (pa > X[qa][0] && oa < X[qa][1]) return false; return true; }
var Z = [0], _;
for (_ = H.espac; _ + Q / 2 < I - Q - 0.02; _ += H.espac) Z.push(_ - Q / 2);
Z.push(I - Q);
Z.forEach(function (oa, pa) {
var qa = oa + Q, ra = pa === 0, sa = pa === Z.length - 1;
var ta = sa ? -1 : 1;
var ua = W(oa, qa);
if (!ua && !Y(oa, qa) && !ra && !sa) return;
if (ua) {
if (V - (ua.y1 + R) > 0.05) T.push({ tipo: "bandeira", perfil: H.montante, u0: oa, u1: qa, y0: ua.y1 + R, y1: V, abre: ta });
if (ua.y0 - R > 0.05) T.push({ tipo: "peitoril", perfil: H.montante, u0: oa, u1: qa, y0: U, y1: ua.y0 - R, abre: ta });
return;
}
T.push({ tipo: ra ? "partida" : (sa ? "chegada" : "montante"), perfil: H.montante, u0: oa, u1: qa, y0: U, y1: V, abre: ta });
if (H.md && !ra && !sa) T.push({ tipo: "montante-duplo", perfil: H.montante, u0: qa, u1: qa + Q, y0: U, y1: V, abre: -1 });
});
T.push({ tipo: "guia-sup", perfil: H.guia, u0: 0, u1: I, y0: J - R, y1: J, cima: true });
var $ = 0;
S.filter(function (oa) { return oa.y0 < 0.05; }).forEach(function (oa) { if (oa.x0 - $ > 0.02) T.push({ tipo: "guia-inf", perfil: H.guia, u0: $, u1: oa.x0, y0: 0, y1: R, cima: false }); $ = oa.x1; });
if (I - $ > 0.02) T.push({ tipo: "guia-inf", perfil: H.guia, u0: $, u1: I, y0: 0, y1: R, cima: false });
var aa = [];
T.forEach(function (oa) {
var pa = i[oa.perfil];
var qa = /^guia|verga|contraverga/.test(oa.tipo) ? s(oa.u0, oa.u1, pa.aba, pa.alma, pa.t, P, oa.cima ? oa.y1 : oa.y0, !!oa.cima)
: r(oa.u0, pa.aba, pa.alma, pa.enr, pa.t, P, oa.y0, oa.y1, oa.abre);
qa.forEach(function (ra) { ra.tipo = oa.tipo; aa.push(ra); });
});
var ba = {}, ca = [], da = Math.max(H.espac, Math.round(0.6 / H.espac) * H.espac);
var ea = { fora: 0, dentro: 0 };
N.forEach(function (oa, pa) {
var qa = g[oa.id]; if (!qa || oa.face === "nucleo") return;
if (qa.espacMax && H.espac > qa.espacMax + 1e-6) K.push(qa.rotulo + ": o fabricante pede montante a no máximo " + Math.round(qa.espacMax * 1000) + " mm (o tipo está com " + Math.round(H.espac * 1000) + ").");
var ra = ea[oa.face] = (ea[oa.face] || 0) + 1;
var sa = (oa.face === "dentro" ? da : 0) + (ra - 1) * (da / (H.espac > 0.5 ? 1 : 2));
var ta = b(qa.larg, 1.2), ua = b(qa.junta, 0) / 1000;
var va = Math.max.apply(null, c(qa.comp).length ? qa.comp : [2.4]);
var wa = sa % ta, xa;
for (xa = 0; xa < 6; xa++) {
var ya = false;
for (var za = -wa; za < I + 1e-6; za += ta) { if (za <= 1e-6 || za >= I - 1e-6) continue; S.forEach(function (Ma) { if (Math.abs(za - Ma.x0) < 0.05 || Math.abs(za - Ma.x1) < 0.05) ya = true; }); }
if (!ya) break;
wa = (wa + H.espac) % ta;
}
if (xa === 6) K.push("Camada " + qa.rotulo + " (" + oa.face + "): não achei paginação sem junta na linha do batente.");
var Aa = b(H.folgaPiso, 0.01), Ba = J - b(H.folgaTeto, 0), Ca = [], Da = 0;
for (var Ea = -wa; Ea < I - 1e-6; Ea += ta, Da++) {
var Fa = Math.max(0, Ea), Ga = Math.min(I, Ea + ta);
if (Ga - Fa < 0.005) continue;
var Ha = [Aa];
if (Ba - Aa > va + 1e-6) { var Ia = Aa + (Da % 2 ? va / 2 : va); while (Ia < Ba - 0.05) { Ha.push(Ia); Ia += va; } }
Ha.push(Ba);
for (var Ja = 0; Ja + 1 < Ha.length; Ja++) {
var Ka = { u0: e(Fa + (Fa > 0 ? ua / 2 : 0)), u1: e(Ga - (Ga < I ? ua / 2 : 0)), y0: e(Ha[Ja]), y1: e(Ha[Ja + 1]), inteira: Math.abs((Ga - Fa) - ta) < 1e-6 && Ja === 0 && Ha.length === 2 };
var La = S.filter(function (Ma) { return Ma.x1 > Ka.u0 + 1e-6 && Ma.x0 < Ka.u1 - 1e-6 && Ma.y1 > Ka.y0 + 1e-6 && Ma.y0 < Ka.y1 - 1e-6; });
if (La.length) Ka.pol = u(Ka, La);
if (Ka.pol === null) continue;
Ca.push(Ka);
}
if (Ea > 1e-6 && Ea < I - 1e-6) ca.push({ face: oa.face, camada: oa.id, idx: pa, w: oa.face === "fora" ? b(oa.w0) : b(oa.w1), u: e(Ea), y0: Aa, y1: Ba, vaos: S });
}
ba[pa] = { camada: oa.id, face: oa.face, chapa: oa.id, lista: Ca, off: e(wa) };
});
var fa = [];
if (H.la && k[H.la]) {
var ga = Math.min(k[H.la].e / 1000, L.alma / 1000 - 0.002);
var ha = T.filter(function (oa) { return !/^guia|verga|contraverga/.test(oa.tipo); }).map(function (oa) { return [oa.u0, oa.u1]; }).sort(function (oa, pa) { return oa[0] - pa[0]; });
for (var ia = 0; ia + 1 < ha.length; ia++) {
var ja = ha[ia][1], ka = ha[ia + 1][0];
if (ka - ja < 0.05) continue;
var la = [{ u0: ja, u1: ka, y0: R, y1: J - R }];
S.forEach(function (oa) {
var pa = [];
la.forEach(function (qa) {
if (oa.x1 <= qa.u0 || oa.x0 >= qa.u1 || oa.y1 <= qa.y0 || oa.y0 >= qa.y1) { pa.push(qa); return; }
if (oa.x0 > qa.u0) pa.push({ u0: qa.u0, u1: oa.x0, y0: qa.y0, y1: qa.y1 });
if (oa.x1 < qa.u1) pa.push({ u0: oa.x1, u1: qa.u1, y0: qa.y0, y1: qa.y1 });
var ra = Math.max(qa.u0, oa.x0), sa = Math.min(qa.u1, oa.x1);
if (oa.y0 - R > qa.y0) pa.push({ u0: ra, u1: sa, y0: qa.y0, y1: oa.y0 - R });
if (oa.y1 + R < qa.y1) pa.push({ u0: ra, u1: sa, y0: oa.y1 + R, y1: qa.y1 });
});
la = pa;
});
la.forEach(function (oa) { if (oa.u1 - oa.u0 > 0.02 && oa.y1 - oa.y0 > 0.02) fa.push({ u0: e(oa.u0), u1: e(oa.u1), y0: e(oa.y0), y1: e(oa.y1), w0: e(P - ga / 2), w1: e(P + ga / 2), tipo: "la" }); });
}
}
var ma = { ok: true, params: H, L: I, H: J, wc: P, vaos: S, perfis: T, placas: aa, chapas: ba, juntas: ca, mantas: fa, avisos: K };
ma.quant = x(ma, G);
var na = l[v(G, H)];
if (na && J > na.alt + 1e-6) K.push("Pé-direito de " + J.toFixed(2).replace(".", ",") + " m passa da altura máxima do sistema " + v(G, H) + " (" + na.alt.toFixed(2).replace(".", ",") + " m — " + m + "). Use montante duplo, espaçamento de 400 ou montante maior.");
ma.sistemaTabela = na ? { chave: v(G, H), dados: na, fonte: m } : null;
return ma;
}
function u(G, H) {
var I = [G.u0, G.u1], J = [G.y0, G.y1];
H.forEach(function (fa) { [fa.x0, fa.x1].forEach(function (ga) { if (ga > G.u0 && ga < G.u1) I.push(ga); }); [fa.y0, fa.y1].forEach(function (ga) { if (ga > G.y0 && ga < G.y1) J.push(ga); }); });
I.sort(function (fa, ga) { return fa - ga; }); J.sort(function (fa, ga) { return fa - ga; });
var K = [], L, M, N = false;
for (L = 0; L + 1 < I.length; L++) { K.push([]); for (M = 0; M + 1 < J.length; M++) {
var O = (I[L] + I[L + 1]) / 2, P = (J[M] + J[M + 1]) / 2;
var Q = !H.some(function (fa) { return O > fa.x0 && O < fa.x1 && P > fa.y0 && P < fa.y1; });
K[L].push(Q); if (Q) N = true; } }
if (!N) return null;
var R = 0;
for (L = 0; L + 1 < I.length; L++) for (M = 0; M + 1 < J.length; M++) if (K[L][M]) R += (I[L + 1] - I[L]) * (J[M + 1] - J[M]);
G.area = e(R);
G.furo = H.some(function (fa) { return fa.x0 > G.u0 + 1e-6 && fa.x1 < G.u1 - 1e-6 && fa.y0 > G.y0 + 1e-6 && fa.y1 < G.y1 - 1e-6; });
var S = [];
function T(fa, ga) { return fa >= 0 && ga >= 0 && fa < K.length && ga < K[0].length && K[fa][ga]; }
for (L = 0; L < K.length; L++) for (M = 0; M < K[0].length; M++) {
if (!K[L][M]) continue;
if (!T(L, M - 1)) S.push([[I[L], J[M]], [I[L + 1], J[M]]]);
if (!T(L + 1, M)) S.push([[I[L + 1], J[M]], [I[L + 1], J[M + 1]]]);
if (!T(L, M + 1)) S.push([[I[L + 1], J[M + 1]], [I[L], J[M + 1]]]);
if (!T(L - 1, M)) S.push([[I[L], J[M + 1]], [I[L], J[M]]]);
}
function U(fa) { return fa[0].toFixed(6) + "," + fa[1].toFixed(6); }
var V = {}; S.forEach(function (fa) { (V[U(fa[0])] = V[U(fa[0])] || []).push(fa); });
var W = S[0], X = [W[0]], Y = W, Z = 1, _ = 0;
V[U(W[0])].splice(V[U(W[0])].indexOf(W), 1);
while (_++ < 400) {
var $ = V[U(Y[1])]; if (!$ || !$.length) break;
var aa = $.shift(); if (aa === W) break;
X.push(Y[1]); Y = aa; Z++;
if (U(Y[1]) === U(W[0])) break;
}
var ba = [];
for (L = 0; L < X.length; L++) {
var ca = X[(L + X.length - 1) % X.length], da = X[L], ea = X[(L + 1) % X.length];
if (Math.abs((da[0] - ca[0]) * (ea[1] - da[1]) - (da[1] - ca[1]) * (ea[0] - da[0])) > 1e-12) ba.push([e(da[0]), e(da[1])]);
}
return ba.length >= 3 ? ba : null;
}
function v(G, H) {
var I = c(G.camadas), J = { fora: [], dentro: [] };
I.forEach(function (O) { if (g[O.id] && g[O.id].tipo === "gesso" && J[O.face]) J[O.face].push(g[O.id].e); });
var K = Math.max(J.fora.length, J.dentro.length); if (!K) return null;
var L = (J.fora[0] || J.dentro[0]), M = { M48: 48, M70: 70, M90: 90 }[H.montante]; if (!M) return null;
var N = Math.round(M + K * 2 * L);
return N + "/" + M + "/" + Math.round(H.espac * 1000) + (H.md ? "/MD" : "");
}
function w(G) { var H = 0; for (var I = 0; I < G.length; I++) { var J = G[I], K = G[(I + 1) % G.length]; H += J[0] * K[1] - K[0] * J[1]; } return Math.abs(H) / 2; }
function x(G, H) {
var I = G.L, J = G.H, K = G.params, L = i[K.montante], M = i[K.guia];
var N = 0, O = 0, P = 0, Q = {};
G.perfis.forEach(function (fa) {
var ga = /^guia|verga|contraverga/.test(fa.tipo) ? fa.u1 - fa.u0 : fa.y1 - fa.y0;
Q[fa.tipo] = (Q[fa.tipo] || 0) + 1;
if (fa.perfil === K.guia) O += ga; else { N += ga; P++; }
});
var R = c(G.vaos).reduce(function (fa, ga) { return fa + Math.max(0, b(ga.x1) - b(ga.x0)) * Math.max(0, b(ga.y1) - b(ga.y0)); }, 0);
var S = I * J, T = Math.max(0, S - R);
var U = [], V = { fora: 0, dentro: 0 };
Object.keys(G.chapas).forEach(function (fa) {
var ga = G.chapas[fa], ha = g[ga.chapa], ia = 0;
ga.lista.forEach(function (ma) { ia += ma.area != null ? ma.area : (ma.pol ? w(ma.pol) : (ma.u1 - ma.u0) * (ma.y1 - ma.y0)); });
var ja = Math.max.apply(null, ha.comp), ka = ga.lista.length, la = ha.larg * ja;
V[ga.face] = (V[ga.face] || 0) + 1;
U.push({ camada: ga.camada, face: ga.face, rotulo: ha.rotulo, area: d(ia), pecas: ga.lista.length, inteiras: ga.lista.filter(function (ma) { return ma.inteira; }).length,
compra: ka, modulo: ha.larg + " × " + ja, peso: d(ia * ha.pesoM2), fonte: ha.fonte });
});
var W = Math.max(V.fora || 0, V.dentro || 0), X = n(W, K.espac, K.md);
var Y = K.la ? k[K.la] : null;
var Z = N * L.peso + O * M.peso, _ = U.reduce(function (fa, ga) { return fa + ga.peso; }, 0), $ = Y ? T * Y.e / 1000 * Y.dens : 0;
var aa = (V.fora ? (V.fora > 1 ? "2" : "1") : "0") + "+" + (V.dentro ? (V.dentro > 1 ? "2" : "1") : "0");
if (aa === "0+1") aa = "1+0"; if (aa === "2+1") aa = "1+2";
var ba = U.length > 0 && U.every(function (fa) { return /^chapa_(st|ru|rf|habito)_/.test(fa.camada); }), ca = o[aa], da = null, ea;
if (K.sistema === "drywall" && ba && ca) {
da = R <= 1e-6 ? ca.semVao : (T >= 6 ? ca.vaoMaior6 : ca.vaoMenor6);
ea = "composição de drywall de uso interno com chapa ST e guias simples; com RU/RF troque o insumo da chapa no analítico";
} else ea = "sem composição SINAPI deste sistema: orçar à parte (código nunca inventado)";
return {
areaParede: d(S), areaVaos: d(R), areaLiquida: d(T),
montante: { perfil: L.rotulo, metros: d(N), pecas: P, barras: Math.ceil(N / L.barra - 1e-9), porTipo: Q, fonte: L.fonte },
guia: { perfil: M.rotulo, metros: d(O), barras: Math.ceil(O / M.barra - 1e-9), fonte: M.fonte, sinapiInsumo: M.sinapi || null },
chapas: U,
parafusos: { chapaPerfil25: Math.ceil(T * X.parafuso25), chapaPerfil35: Math.ceil(T * X.parafuso35), metalMetal: Math.ceil(T * X.metalMetal), fonte: X.fonte },
massaJuntaKg: d(T * X.massaKg), fitaM: d(T * X.fitaM),
bandaAcusticaM: d(G.perfis.filter(function (fa) { return fa.tipo === "guia-inf" || fa.tipo === "guia-sup"; }).reduce(function (fa, ga) { return fa + (ga.u1 - ga.u0); }, 0) + 2 * J),
la: Y ? { rotulo: Y.rotulo, area: d(T), sinapi: o.la_vidro, fonte: Y.fonte } : null,
peso: { perfis: d(Z), chapas: d(_), la: d($), total: d(Z + _ + $), porM2: d(T > 0 ? (Z + _ + $) / T : 0) },
sinapi: da, sinapiObs: ea, faces: aa
};
}
function y(G) { return !!(G && G.tipo === "parede" && G.tipoParede && G.tipoParede.seco && c(G.tipoParede.camadas).length); }
function z(G) {
var H = 0, I; c(G).forEach(function (J) { H += b(J.e, 0); });
I = -H / 2;
return c(G).map(function (J) { var K = b(J.e, 0), L = { id: String(J.id), face: J.face || "", e: K, w0: e(I), w1: e(I + K) }; I += K; return L; });
}
var A = {};
function B(G, H) {
if (!y(G)) return null;
var I = b(G.comprimento, 0), J = b(G.altura, 0);
var K = z(G.tipoParede.camadas);
var L = G.uniao || {}, M = K.filter(function (W) { return W.face === "nucleo"; })[0], N = M ? (M.w0 + M.w1) / 2 * (G.inverterFaces ? -1 : 1) : 0;
function O(W, X) { return W && isFinite(Number(W.c0)) ? Number(W.c0) + b(W.c1, 0) * N + I / 2 : X; }
var P = O(L.ini, 0), Q = O(L.fim, I);
if (!(Q - P > 0.1)) { P = 0; Q = I; }
var R = c(H).map(function (W) { return { x0: b(W.x0, 0) + I / 2 - P, x1: b(W.x1, 0) + I / 2 - P, y0: b(W.y0, 0), y1: b(W.y1, 0) }; });
var S = JSON.stringify([d(I), d(J), d(P), d(Q), G.tipoParede.seco, K.map(function (W) { return [W.id, d(W.e)]; }), R.map(function (W) { return [d(W.x0), d(W.x1), d(W.y0), d(W.y1)]; })]);
var T = A[G.id];
var U = { cx: b(G.cx, 0), cy: b(G.cy, 0), cz: b(G.cz, 0), rotY: b(G.rotY, 0), comprimento: I, altura: J, inverterFaces: !!G.inverterFaces };
if (T && T.chave === S) { T.res.parede = U; return T.res; }
var V = t({ L: Q - P, H: J, vaos: R, sistema: G.tipoParede.seco, camadas: K });
V.parede = U; V.chave = S; V.deslocU = P;
if (Object.keys(A).length > 3000) A = {};
A[G.id] = { chave: S, res: V };
return V;
}
function C(G, H, I) {
var J = Math.cos(G.rotY), K = Math.sin(G.rotY), L = G.comprimento, M = G.inverterFaces ? -1 : 1;
var N = (H.u0 + H.u1) / 2 + b(I, 0) - L / 2, O = (H.w0 + H.w1) / 2 * M;
return { x: e(G.cx + N * J + O * K), y: e(G.cy - G.altura / 2 + (H.y0 + H.y1) / 2), z: e(G.cz - N * K + O * J), rotY: G.rotY,
comp: e(H.u1 - H.u0), alt: e(H.y1 - H.y0), esp: e(H.w1 - H.w0) };
}
function D(G, H) {
var I = G.parede; if (!I) return [];
var J = Math.cos(I.rotY), K = Math.sin(I.rotY), L = I.comprimento, M = I.inverterFaces ? -1 : 1, N = I.cy - I.altura / 2;
var O = {}; G.juntas.forEach(function (S) { var T = O[S.face]; if (T == null || (S.face === "fora" ? S.w < T : S.w > T)) O[S.face] = S.w; });
var P = [];
var Q = b(G.deslocU, 0);
function R(S, T, U) { var V = S + Q - L / 2, W = U * M; return [I.cx + V * J + W * K, N + T, I.cz - V * K + W * J]; }
G.juntas.forEach(function (S) {
if (Math.abs(S.w - O[S.face]) > 1e-9) return;
var T = (S.face === "fora" ? -H / 2 - 0.0004 : H / 2 + 0.0004);
var U = [[S.y0, S.y1]];
c(S.vaos).forEach(function (V) {
if (S.u <= V.x0 || S.u >= V.x1) return;
var W = []; U.forEach(function (X) { if (V.y0 > X[0]) W.push([X[0], Math.min(X[1], V.y0)]); if (V.y1 < X[1]) W.push([Math.max(X[0], V.y1), X[1]]); }); U = W;
});
U.forEach(function (V) { if (V[1] - V[0] > 0.01) { var W = R(S.u, V[0], T), X = R(S.u, V[1], T); P.push(W[0], W[1], W[2], X[0], X[1], X[2]); } });
});
return P;
}
function E(G, H) {
var I = G.parede; if (!I) return [];
var J = H - (I.cy - I.altura / 2), K = Math.cos(I.rotY), L = Math.sin(I.rotY), M = I.comprimento, N = I.inverterFaces ? -1 : 1;
var O = b(G.deslocU, 0);
function P(R, S) { R += O; return [e(I.cx + (R - M / 2) * K + N * S * L), e(I.cz - (R - M / 2) * L + N * S * K)]; }
var Q = [];
G.placas.forEach(function (R) {
if (/^guia|verga|contraverga/.test(R.tipo)) return;
if (J < R.y0 || J > R.y1) return;
Q.push({ k: "montante", aco: true, tipo: R.tipo, pts: [P(R.u0, R.w0), P(R.u1, R.w0), P(R.u1, R.w1), P(R.u0, R.w1)] });
});
return Q;
}
var F = {
CHAPAS: g, PERFIS: i, LAS: k, SISTEMAS: l, SISTEMAS_FONTE: m, SINAPI: o, GUIA_DE: j, PADRAO: p,
params: q, consumo: n, gerar: t, recorte: u, chaveSistema: v,
ehSeca: y, posCamadas: z, paraParede: B, emMundo: C, juntasMundo: D, plantaPerfis: E,
limparCache: function () { A = {}; }
};
a.ParedeSeca = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
