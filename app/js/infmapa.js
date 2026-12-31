/*RA:512219582a075841c0bb3bb7d0e8cc9d:e01089d4ddff53a139b3f29169121a77*/
(function (a) {
"use strict";
var b = Math.PI / 180, c = 256;
var d = "modelo de satélite: inclui copa de árvores e construções (exceto ANADEM); erro vertical de metros; serve para estudo; projeto executivo exige levantamento (drone ou GNSS RTK) — use Pontos do levantamento — este relevo NÃO é levantamento topográfico nos termos da NBR 13133:2021 (métodos de levantamento dos itens 5.2.12 e 5.2.13, nivelamento do item 5.5 e inspeção da Seção 6) e não atende ao levantamento planialtimétrico exigido pela NBR 9649 item 4.1.2 (escala mínima 1:2000, curvas de nível de metro em metro); valor conferido no texto da norma (exemplar de consulta, não licenciado à RA; a cópia da 9649 é a de 1986); conferir a edição vigente antes de assinar; sob mata (correção de vegetação) o terreno é ESTIMADO, com incerteza vertical maior";
var e = { pontos: 5000, ladoM: 5000 };
function f() { return a.InfRelevoMata || (typeof require === "function" ? require("./infrelevomata.js") : null); }
function g() { return a.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
function h(C) { return typeof C === "number" && isFinite(C); }
function i(C) { return Math.round(C * 1000) / 1000; }
function j(C) { return Math.round(C * 100) / 100; }
function k(C, D, E) {
var F = c * Math.pow(2, E), G = Math.max(-85.05112878, Math.min(85.05112878, C)) * b;
return { x: (D + 180) / 360 * F, y: (1 - Math.log(Math.tan(G) + 1 / Math.cos(G)) / Math.PI) / 2 * F };
}
function l(C, D, E) {
var F = c * Math.pow(2, E);
return { lat: Math.atan(Math.sinh(Math.PI * (1 - 2 * D / F))) / b, lon: C / F * 360 - 180 };
}
function m(C) {
var D = k(C.lat, C.lon, C.z), E = D.x - C.w / 2, F = D.y - C.h / 2, G = Math.pow(2, C.z);
var H = Math.floor(E / c), I = Math.max(0, Math.floor(F / c)), J = Math.floor((E + C.w - 0.001) / c), K = Math.min(G - 1, Math.floor((F + C.h - 0.001) / c));
var L = [];
for (var M = I; M <= K; M++) for (var N = H; N <= J; N++) L.push({ z: C.z, x: ((N % G) + G) % G, y: M, gx: N, gy: M, dx: Math.round(N * c - E), dy: Math.round(M * c - F) });
return { z: C.z, tiles: L, px0: E, py0: F };
}
function n(C, D) { return 156543.03392 * Math.cos(C * b) / Math.pow(2, D); }
function o(C, D) {
var E = Math.min(C.lat, D.lat), F = Math.max(C.lat, D.lat), G = Math.min(C.lon, D.lon), H = Math.max(C.lon, D.lon);
return [{ lat: F, lon: G }, { lat: F, lon: H }, { lat: E, lon: H }, { lat: E, lon: G }];
}
function p(C) {
var D = 90, E = -90, F = 180, G = -180;
C.forEach(function (H) { D = Math.min(D, H.lat); E = Math.max(E, H.lat); F = Math.min(F, H.lon); G = Math.max(G, H.lon); });
return { sul: D, norte: E, oeste: F, leste: G, lat: (D + E) / 2, lon: (F + G) / 2 };
}
function q(C, D) { var E = g(); return C.map(function (F) { var G = E.utm(F.lat, F.lon, D); return { e: G.e, n: G.n }; }); }
function r(C) {
if (!C || C.length < 3) return { m2: 0, ha: 0, fuso: null, ladoM: 0 };
var D = g(), E = p(C), F = D.fusoDe(E.lon), G = q(C, F), H = 0, I;
for (I = 0; I < G.length; I++) { var J = G[I], K = G[(I + 1) % G.length]; H += J.e * K.n - K.e * J.n; }
var L = G.map(function (O) { return O.e; }), M = G.map(function (O) { return O.n; });
var N = Math.max(Math.max.apply(null, L) - Math.min.apply(null, L), Math.max.apply(null, M) - Math.min.apply(null, M));
return { m2: Math.abs(H) / 2, ha: Math.round(Math.abs(H) / 2 / 100) / 100, fuso: F, ladoM: N };
}
function s(C) {
function D(L, M, N) { return (M.lon - L.lon) * (N.lat - L.lat) - (M.lat - L.lat) * (N.lon - L.lon); }
var E = C.length;
for (var F = 0; F < E; F++) for (var G = F + 1; G < E; G++) {
if (Math.abs(F - G) === 1 || (F === 0 && G === E - 1)) continue;
var H = C[F], I = C[(F + 1) % E], J = C[G], K = C[(G + 1) % E];
if (D(H, I, J) * D(H, I, K) < 0 && D(J, K, H) * D(J, K, I) < 0) return true;
}
return false;
}
function t(C) {
if (!C || C.length < 3) return { ok: false, motivo: "Desenhe a área no mapa (retângulo ou polígono com 3 pontos ou mais)." };
if (C.length > 500) return { ok: false, motivo: "Polígono com vértices demais (o limite é 500)." };
if (s(C)) return { ok: false, motivo: "O contorno se cruza: redesenhe sem cruzar as linhas." };
var D = r(C);
if (D.m2 < 100) return { ok: false, motivo: "Área pequena demais (menos de 100 m²)." };
if (D.ladoM > e.ladoM) return { ok: false, motivo: "Área grande demais (" + Math.round(D.ladoM) + " m de lado; o limite é " + e.ladoM + " m): desenhe só a parte que interessa." };
return { ok: true, area: D };
}
function u(C, D, E) {
var F = g(), G = F.utm(C, D, E), H = F.utm(C + 0.001, D, E);
return F.norteDeTrueNorth(H.e - G.e, H.n - G.n);
}
function v(C, D, E) {
E = E || {};
var F = g(), G = [];
if (!C || !C.ok || !C.pts || C.pts.length < 3) return { ok: false, motivo: "O servidor não devolveu pontos de relevo." };
var H = C.fuso, I = !!C.sul, J, K, L = E.implantacao, M = 0, N = 0;
if (L && h(+L.lat) && h(+L.lon) && L.lat !== null && L.lat !== "" && L.lon !== null && L.lon !== "") {
var O = F.utm(+L.lat, +L.lon, H); J = O.e; K = O.n;
var P = u(+L.lat, +L.lon, H);
M = (((+L.anguloNorte || 0) - P) * Math.PI) / 180;
if (L.elevacao !== null && L.elevacao !== "" && L.elevacao != null && h(+L.elevacao)) N = +L.elevacao;
var Q = Math.sqrt(Math.pow((C.origem.e - J), 2) + Math.pow((C.origem.n - K), 2));
if (Q > 20000) return { ok: false, motivo: "A área escolhida fica a " + Math.round(Q / 1000) + " km da origem da implantação desta obra: use uma obra nova para este terreno." };
} else { J = C.origem.e; K = C.origem.n; }
var R = Math.cos(M), S = Math.sin(M);
function T(ja, ka) { return { x: i(ja * R - ka * S), z: i(-(ja * S + ka * R)) }; }
var U = C.pts.map(function (ja) { var ka = T(ja[0] - J, ja[1] - K); return { x: ka.x, z: ka.z, y: j(ja[2] - N) }; });
var V = U, W = null, X = 0, Y = 0;
function Z(ja) { var ka = F.utm(ja.lat, ja.lon, H); return T(ka.e - J, ka.n - K); }
if (E.corrigir !== false && f()) {
var _ = C.mata, $ = null, aa = E.marcas || {}, ba = [];
if (_ && _.ok && _.flags && _.flags.length === U.length) {
$ = _.flags.map(function (ja) { return !!ja; });
Y = 0; _.flags.forEach(function (ja) { if (ja === 2) Y++; });
if (Y && Y / U.length > 0.1) G.push("Área construída grande (" + Math.round(100 * Y / U.length) + " % dos pontos): o chão sob telhados e galpões foi estimado a partir do chão aberto em volta, com incerteza maior.");
}
else if (_) G.push("Não consegui a máscara de vegetação da ESA WorldCover" + (_ && _.motivo ? " (" + String(_.motivo).slice(0, 120) + ")" : "") + ": o relevo NÃO foi corrigido automaticamente — as copas continuam nas cotas. Use Marcar mata onde houver árvores.");
if (E.usarOsm !== false && C.cursos && C.cursos.ok) (C.cursos.lista || []).forEach(function (ja) { ba.push({ pts: ja.pts.map(Z), sentido: 1, conferir: true, trocarSeContra: true, silencioso: true, nome: ja.nome || ja.tipo }); });
(E.cursos || []).forEach(function (ja) { if (ja && ja.pts && ja.pts.length >= 2) ba.push({ pts: ja.pts.map(Z), sentido: ja.sentido === -1 ? -1 : ja.sentido === 1 ? 1 : 0, nome: "marcado por você" }); });
if ($ || (aa.mata && aa.mata.length) || ba.length) {
W = f().corrigir(U, { remover: $, marcas: { mata: (aa.mata || []).map(function (ja) { return ja.map(Z); }), desmarca: (aa.desmarca || []).map(function (ja) { return ja.map(Z); }) },
cursos: ba, profLeito: E.profLeito, largMargem: E.largMargem });
U = W.pontos; X = W.stats.nCursos; W.stats.avisos.forEach(function (ja) { G.push(ja); });
}
}
if (U.length > e.pontos) return { ok: false, motivo: "Pontos demais (" + U.length + ") para uma superfície (o limite é " + e.pontos + ")." };
var ca = (D || []).map(Z);
var da = F.deUtm(J, K, H, I);
var ea = {
fonteId: String(C.fonteId || ""), fonte: String(C.fonte || ""), resolucao_m: +C.resolucao_m || 0, espacamento_m: +C.espacamento_m || 0,
espacamentoLeste_m: +C.espacamentoLeste_m || 0, espacamentoNorte_m: +C.espacamentoNorte_m || 0, passo: +C.passo || 1, data: String(C.data || ""),
datum: String(C.datum || ""), licenca: String(C.licenca || ""), atribuicao: String(C.atribuicao || ""), aviso: String(C.aviso || d),
fuso: H, sul: I, epsg: +C.epsg || 0, sistema: String(C.sistema || ""), e0: i(J), n0: i(K), lat0: Math.round(da.lat * 1e8) / 1e8, lon0: Math.round(da.lon * 1e8) / 1e8,
areaHa: +C.areaHa || 0, nPontos: U.length, giroNorte: Math.round(M * 180 / Math.PI * 1e4) / 1e4, cotaBase: j(N)
};
if (C.naoComercial) { ea.naoComercial = true; ea.licencaUrl = String(C.licencaUrl || ""); ea.avisoLicenca = String(C.avisoLicenca || ""); }
if (W) {
var fa = W.stats, ga = C.mata && C.mata.ok;
ea.vegCorrigida = true; ea.nSobMata = fa.nMascara; ea.nConstruido = Y; ea.nReinterp = fa.nReinterpolados; ea.nLeito = fa.nLeito; ea.nMargem = fa.nMargem; ea.nCursos = fa.nCursos;
ea.folgaMata_m = ga ? +C.mata.folgaM || 0 : 0; ea.mataFonte = ga ? String(C.mata.nome || "ESA WorldCover") : "só marcas manuais";
if (fa.nCursos) { ea.profLeito_m = j(+E.profLeito >= 0 && E.profLeito != null ? +E.profLeito : f().PADRAO.profLeito); ea.largMargem_m = j(E.largMargem != null && +E.largMargem >= 0 ? +E.largMargem : f().PADRAO.largMargem); }
ea.atribuicao = (ea.atribuicao + (ga ? " | " + String(C.mata.atribuicao || "") : "") + (fa.nCursos && C.cursos && C.cursos.ok && E.usarOsm !== false ? " | " + String(C.cursos.atribuicao || "© OpenStreetMap contributors") : "")).slice(0, 790);
} else ea.vegCorrigida = false;
if (C.fallback) G.push("A fonte pedida não respondeu e entrou a reserva (" + String(C.fonte || "") + "): " + String(C.fallback.motivo || "").slice(0, 200));
var ha = W ? "relevo corrigido: " + W.stats.nReinterpolados + " pontos sob mata reinterpolados; incerteza maior nessas áreas" + (W.stats.nLeito ? " (" + W.stats.nLeito + " pontos do leito de " + W.stats.nCursos + " curso(s) d'água forçados, com a profundidade e a faixa de margem informadas como premissa)" : "") : null;
var ia = { ok: true, pontos: U, brutos: V, correcao: W ? W.stats : null, recado: ha, limite: ca, geo: ea, avisos: G, origem: { e: J, n: K, fuso: H, sul: I },
nome: ("Terreno pelo mapa (" + (ea.fonte || "relevo") + ")").slice(0, 80) };
if (!L || L.lat === null || L.lat === "" || L.lat == null) {
ia.implantacao = { lat: ea.lat0, lon: ea.lon0, anguloNorte: Math.round(u(da.lat, da.lon, H) * 1e4) / 1e4, local: ("Terreno pelo mapa — origem em " + ea.sistema + " E " + Math.round(J) + " N " + Math.round(K)).slice(0, 200) };
}
return ia;
}
function w(C) {
if (!C) return "";
var D = C.espacamentoLeste_m && C.espacamentoNorte_m ? String(C.espacamentoLeste_m).replace(".", ",") + " × " + String(C.espacamentoNorte_m).replace(".", ",") + " m (leste-oeste × norte-sul)" : (C.espacamento_m ? String(C.espacamento_m).replace(".", ",") + " m" : "—");
return C.fonte + " — resolução de ~" + C.resolucao_m + " m, pontos da grade original a cada " + D + (C.passo > 1 ? " (1 pixel a cada " + C.passo + ")" : "") + ", baixado em " + C.data + ". " + C.sistema + ", origem em E " + Math.round(C.e0) + " m, N " + Math.round(C.n0) + " m." + (C.vegCorrigida ? " Vegetação: " + C.nReinterp + " pontos sob mata reinterpolados (" + C.mataFonte + ", folga de " + C.folgaMata_m + " m)" + (C.nCursos ? "; leito de " + C.nCursos + " curso(s) d'água forçado (" + C.nLeito + " pontos, profundidade " + String(C.profLeito_m).replace(".", ",") + " m e faixa de margem de " + String(C.largMargem_m).replace(".", ",") + " m: PREMISSAS)" : "") + "; a incerteza vertical nessas áreas é maior." : "");
}
function x(C) {
var D = [];
(C || []).forEach(function (E) {
if (!E) return;
D.push({ titulo: E.nome || "Superfície", fonte: E.fonte, resumo: w(E) + (E.avisoLicenca ? " " + E.avisoLicenca + "." : ""), datum: E.datum, licenca: E.licenca, atribuicao: E.atribuicao, aviso: E.aviso || d });
});
return D;
}
function y(C, D, E) {
var F = g(), G = F.deUtm(E.e0 + C, E.n0 - D, E.fuso, E.sul), H = k(G.lat, G.lon, E.z);
return { u: (H.x - E.px0) / E.w, v: 1 - (H.y - E.py0) / E.h };
}
function z(C, D, E) {
D = D || 2048; E = E || 49;
for (var F = 19; F >= 3; F--) {
var G = k(C.norte, C.oeste, F), H = k(C.sul, C.leste, F);
var I = Math.floor(G.x / c), J = Math.floor(H.x / c), K = Math.floor(G.y / c), L = Math.floor(H.y / c);
var M = J - I + 1, N = L - K + 1;
if (M * c <= D && N * c <= D && M * N <= E) {
var O = []; for (var P = K; P <= L; P++) for (var Q = I; Q <= J; Q++) O.push({ z: F, x: Q, y: P });
return { z: F, x0: I, y0: K, nx: M, ny: N, w: M * c, h: N * c, px0: I * c, py0: K * c, tiles: O };
}
}
return null;
}
function A(C, D) {
var E = g(), F = Infinity, G = Infinity, H = -Infinity, I = -Infinity;
C.forEach(function (K) { F = Math.min(F, K.x); H = Math.max(H, K.x); G = Math.min(G, K.z); I = Math.max(I, K.z); });
var J = [[F, G], [H, G], [H, I], [F, I]].map(function (K) { return E.deUtm(D.e0 + K[0], D.n0 - K[1], D.fuso, D.sul); });
return p(J);
}
var B = {
AVISO: d, LIM: e, mundo: k, deMundo: l, tilesDaVista: m, resolucao: n,
retangulo: o, caixa: p, area: r, seCruza: s, validarArea: t,
anguloNorteUtm: u, paraSuperficie: v, resumo: w, paragrafosMemorial: x,
uvDe: y, planoDeImagem: z, caixaDaSuperficie: A
};
a.InfMapa = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
