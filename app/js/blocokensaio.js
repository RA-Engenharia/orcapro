/*RA:49a92200a3de2eaad00b0e438495c186:580ce6ff8809792d3c97d1fca29dd8ee*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b();
else a.BlocokEnsaio = b();
})(typeof self !== "undefined" ? self : this, function () {
"use strict";
function a(j, k) { var l = +j; return isFinite(l) ? l : (k == null ? 0 : k); }
function b(j) { return Math.round((+j || 0) * 1000) / 1000; }
function c(j, k) { return (+j || 0).toFixed(k == null ? 2 : k).replace(".", ","); }
var d = {
valor: 12, unidade: "MPa", uso: "fck do microconcreto da face (PARAM.face.fck)", semLaudo: true,
fonte: "declarado pelo fabricante, sem laudo — site oficial blocok.vercel.app (acesso 14/10/2026): “alta resistência de 12MPa”, sem dizer de quê",
naoE: "não é resistência do painel nem dá função estrutural a ele"
};
var e = {
fonte: "site oficial blocok.vercel.app (acesso 14/10/2026) — lista sem resultado numérico",
situacao: "listado pelo fabricante, sem resultado publicado",
nomes: ["Calor e choque térmico", "Ação de cargas provenientes de peças suspensas", "Impacto de corpo duro", "Estanqueidade",
"Impacto de corpo mole", "Desempenho estrutural à compressão excêntrica de paredes", "Assentamento de placas cerâmicas", "Ruído externo e interno"]
};
var f = {
face: { t: 0.015, fck: d.valor, declarado: true, fonte: "faces de 1,5 cm (site oficial e artigo BJD 2024); fck 12 MPa " + d.fonte + " (no laudo UFMG/LAEES 2022 o valor foi informado pela empresa, não ensaiado) — atribuído ao microconcreto da face, " + d.naoE + "; abaixo do C20 do escopo da NBR 6118 (1.2): as fórmulas são EXTRAPOLADAS" },
gamaCSimples: { valor: 1.68, fonte: "NBR 6118:2014, 24.5.2.1 — concreto simples: γc = 1,2 × 1,4; tensões resistentes 24.5.2.2: σcRd = 0,85 fcd, σctRd = 0,85 fctd" },
eps: { tauK: 0.055, Gc: 1.9, Ec: 3.2, fTperp: 0.080, fonte: "EPS 70 (≈ classe F 13–15 kg/m³): τ médio 69 kPa e G 1,9 MPa (Vėjelis et al., Materials Science 2008, EN 12090), τ característico ≈ 69 − 1,645 × 8,6 ≈ 55 kPa; módulo de compressão 3,2 MPa (geofoam 14 kg/m³, Syracuse); aderência face–EPS ≥ 0,08 MPa (Diretriz SiNAT 019) — pesquisa RA Brain 14/10/2026" },
gamaEps: { valor: 2.0, fonte: "parâmetro RA (mesmo γm da alvenaria, NBR 16868-1)" },
junta: { fbk: 0.20, fArg: 4.0, gamaM: 2.0, fonte: "aderência à tração argamassa × substrato cimentício 0,20 MPa (NBR 13749, revestimento interno); argamassa de assentamento fk 4 MPa; γm 2,0 (NBR 16868-1)" },
proporcaoParalela: { valor: 2.0, fonte: "NBR 16868-1: ftk paralelo às juntas = 2 × perpendicular (amarração)" }
};
function g(j) { return JSON.parse(JSON.stringify(j)); }
function h(j, k) { if (!k) return j; Object.keys(k).forEach(function (l) { var m = k[l]; if (m && typeof m === "object" && !Array.isArray(m) && j[l] && typeof j[l] === "object") h(j[l], m); else if (m !== undefined && m !== null && m !== "") j[l] = m; }); return j; }
function i(j, k) {
k = k || {};
var l = h(g(f), k.param || null);
var m = a(j, 15) > 1 ? a(j, 15) / 100 : a(j, 0.15);
var n = l.face.t, o = m - n, p = Math.max(0.01, m - 2 * n);
var q = [];
var r = 0.3 * Math.pow(l.face.fck, 2 / 3), s = 0.7 * r, t = 0.85 * s / l.gamaCSimples.valor;
var u = Math.min(1, 0.8 + 0.2 * l.face.fck / 80) * 5600 * Math.sqrt(l.face.fck);
var v = 0.85 * l.face.fck / l.gamaCSimples.valor;
q.push({ passo: "Face — concreto simples", formula: "fctm = 0,3·fck^(2/3); fctk,inf = 0,7·fctm; σctRd = 0,85·fctk,inf/γc (γc = " + c(l.gamaCSimples.valor) + ")", resultado: "σctRd = " + c(t, 3) + " MPa · Ecs = " + c(u / 1000, 1) + " GPa", referencia: l.gamaCSimples.fonte });
var w = t * n * o * 1000;
var x = l.junta.fbk / l.junta.gamaM;
var y = a(k.pesoKgPeca, 0), z = a(k.H, 2.6);
var A = y > 0 ? 0.9 * (y * 0.00981 / 0.81) * (z / 2) / (2 * n * 1000) : 0;
var B = (x + A) * n * o * 1000;
var C = l.proporcaoParalela.valor * x * n * o * 1000;
var D = Math.min(l.eps.tauK, l.eps.fTperp) / l.gamaEps.valor;
var E = D * o * 1000;
var F = 0.5 * Math.pow(u * l.eps.Ec * l.eps.Gc, 1 / 3), G = F / l.gamaEps.valor;
var H = Math.min(G, v) * n * o * 1000;
var I = [
{ modo: "tração da face", MRd: b(w) },
{ modo: "junta — flexão vertical (perpendicular à fiada)", MRd: b(B), direcao: "y" },
{ modo: "junta — flexão horizontal (paralela à fiada, amarração)", MRd: b(C), direcao: "x" },
{ modo: "enrugamento da face comprimida", MRd: b(H) }
];
var J = Math.min(w, C, H), K = Math.min(w, B, H);
function L(V) { var W = I.filter(function (X) { return !X.direcao || X.direcao === V; }); return W.reduce(function (X, Y) { return X.MRd <= Y.MRd ? X : Y; }).modo; }
q.push({ passo: "Flexão — modos do sanduíche", formula: "M = σ·t·d (d = e − t = " + c(o * 100, 1) + " cm); junta: (fbk/γm + σpré)·t·d; ∥ = " + c(l.proporcaoParalela.valor, 1) + " × ⊥; enrugamento σ = 0,5·(Ef·Ec·Gc)^(1/3) (coeficiente empírico de Hoff & Mautner, 1945)",
resultado: I.map(function (V) { return V.modo + " " + c(V.MRd, 3); }).join(" · ") + " kN·m/m", referencia: "Allen / EN 14509 (sanduíche) · " + l.junta.fonte });
q.push({ passo: "Cisalhamento do núcleo", formula: "VRd = mín(τk; aderência)/γm · d", resultado: c(E, 2) + " kN/m", referencia: l.eps.fonte });
var M = u * 1000 * 2 * n * Math.pow(o / 2, 2);
var N = l.eps.Gc * 1000 * o * o / p;
var O = 2 * n * v * 1000;
var P = 2 * n * (l.junta.fArg / l.junta.gamaM) * 1000;
var Q = Math.PI * Math.PI * M / (z * z), R = Q / (1 + Q / N), S = R / l.gamaEps.valor;
var T = [{ modo: "esmagamento das faces", NRd: b(O) }, { modo: "esmagamento da junta", NRd: b(P) }, { modo: "flambagem do sanduíche (com cisalhamento do núcleo)", NRd: b(S) }];
var U = Math.min(O, P, S);
q.push({ passo: "Compressão — modos", formula: "faces 2t·0,85fck/γc; junta 2t·fk/γm; Ncr = Ne/(1+Ne/S), Ne = π²EI/H²", resultado: T.map(function (V) { return V.modo + " " + c(V.NRd, 1); }).join(" · ") + " kN/m", referencia: "Allen (sanduíche) · NBR 6118 seção 24" });
return {
ok: true, espessura: Math.round(m * 100), d: b(o), nucleo: b(p),
flexao: { MRdX: b(J), MRdY: b(K), VRd: b(E), modos: I, governaX: L("x"), governaY: L("y"), sigmaPre: b(A) },
compressao: { NRd: b(U), modos: T, governa: T.reduce(function (V, W) { return V.NRd <= W.NRd ? V : W; }).modo },
rigidez: { EI: b(M), S: b(N), Ef: b(u), Gc: l.eps.Gc },
parametros: l, memoria: q,
fonte: "Ensaio simulado RA — painel sanduíche (modelo analítico com os materiais da peça); substituível pelo ensaio do fabricante"
};
}
return { PARAM: f, DECLARADO: d, ENSAIOS_FABRICANTE: e, simular: i };
});
