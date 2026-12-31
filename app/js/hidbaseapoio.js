/*RA:6d8d54a1fe34aff45288ec0bd089d4ce:9fc481eda144e9d7788e452b086b7275*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c() { return b("MadMateriais", "./madmateriais.js"); }
function d() { return b("MadDim", "./maddim7190.js"); }
function e() { return b("AcoDim8800", "./acodim8800.js"); }
function f() { return b("AcoMateriais", "./acomateriais.js"); }
function g() { return b("PerfisAco", "./perfisaco.js"); }
function h() { return b("HidHidraulica", "./hidhidraulica.js"); }
function i(A) { return Array.isArray(A) ? A : []; }
function j(A, B) { if (A === null || A === undefined || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
var k = 10000;
function l(A) { return Math.round(A * k) / k; }
function m(A) { return (Math.round(j(A, 0) * 100) / 100).toFixed(2).replace(".", ","); }
function n(A, B) { return Math.ceil(A / B - 1e-9) * B; }
var o = 1e-6;
var p = "hid-base-caixa";
var q = {
folgaLado: 0.05,
passoLado: 0.05,
vaoTabua: 0.40,
espTabua: 0.02,
pilarMin: 0.10,
espChapa: 0.0063,
massaChapa: 54.53,
pesoCaixaFracao: 0.05,
elevarMin: 0.10,
limVao: 300, limBalanco: 150
};
var r = {
classe: "nativa:D40", especie: "maçaranduba (ou equivalente da região), não aparelhada", umidade: 4, carregamento: "permanente",
pilares: [[0.10, "105061", "105064"], [0.15, "105068", "105071"], [0.20, "105074", "105077"]],
vigas: [[0.06, 0.12, "105082"], [0.06, 0.16, "105083"], [0.06, 0.20, "105084"], [0.08, 0.16, "105085"], [0.06, 0.25, "105086"], [0.06, 0.30, "105087"], [0.08, 0.30, "105093"]],
pilar3m: 3.0,
tablado: "101746",
contravento: "105082"
};
var s = {
aco: "ASTM A501 Gr A",
tubos: ["TQ 40 x 40 x 2 Tuper", "TQ 50 x 50 x 2 Tuper", "TQ 50 x 50 x 3 Tuper", "TQ 60 x 60 x 3 Tuper", "TQ 70 x 70 x 3 Tuper", "TQ 80 x 80 x 3 Tuper", "TQ 100 x 100 x 3 Tuper", "TQ 100 x 100 x 4,75 Tuper"],
precoKg: 27.43,
fontePreco: "SETOP-MG onerada 08/2023 (a mais recente no sistema) ED-49664 — fornecimento de estrutura metálica em PERFIL LAMINADO, inclusive fabricação, transporte, montagem e fundo anticorrosivo: R$ 27,43/kg (a referência pública mais próxima: as bases do sistema não têm estrutura de tubo formado a frio)",
dataPreco: "2023-08"
};
function t(A) {
var B = h(); if (!B) return null;
var C = Math.max.apply(null, i(B.TABELA_AGUA).map(function (D) { return j(D.rho != null ? D.rho : D[1], 0); }).concat([B.agua(4).rho]));
return A / 1000 * C * B.G / 1000;
}
function u(A) { var B = h(); return B ? B.mParaKpa(A) : null; }
function v(A, B) {
var C = c(), D = d(); if (!C || !D) { B.pendencias.push("o módulo de madeira (js/madmateriais.js, js/maddim7190.js) não carregou: sem verificação da base de madeira"); return null; }
var E = C.perfil2022({ produto: "serrada", carregamento: r.carregamento, umidade: r.umidade, limVao: q.limVao, limBalanco: q.limBalanco });
var F = C.classe2022(r.classe), G = j(E.gamaG, null), H = h();
var I = F.rho12 * (H ? H.G : 0) / 1000;
var J = [], K = A.L, L = A.Db;
function M(ha, ia, ja, ka, la) {
var ma = { L: ja, apoios: [0, ja], G: { d: la }, Q: { d: [] }, b: ha, h: ia, classe: r.classe, perfil: E };
return D.vigaFletida(ma);
}
var N = Math.max(2, Math.ceil((K - 0.06) / q.vaoTabua) + 1), O = (K - 0.06) / (N - 1);
var P = A.Pcaixa_k / (Math.PI * L * L / 4);
var Q = q.espTabua, R = P + Q * I;
var S = M(1, Q, O, null, [[0, O, R]]);
J.push({ nome: "Tablado (tábua de " + m(Q * 100) + " cm, vão " + m(O * 100) + " cm entre barrotes)", eta: S.eta, ok: S.ok, passos: S.passos });
function T(ha, ia) { for (var ja = 0; ja < ha.length; ja++) { var ka = ia(ha[ja]); if (ka && ka.ok) return { s: ha[ja], r: ka }; } var la = ha[ha.length - 1]; return { s: la, r: ia(la), falha: true }; }
var U = K;
var V = T(r.vigas, function (ha) { var ia = R * O + ha[0] * ha[1] * I; return M(ha[0], ha[1], U, null, [[0, U, ia]]); });
J.push({ nome: "Barrote " + m(V.s[0] * 100) + " × " + m(V.s[1] * 100) + " cm (vão " + m(U) + " m)", eta: V.r.eta, ok: !V.falha && V.r.ok, passos: V.r.passos });
var W = K * K * Q * I + N * V.s[0] * V.s[1] * K * I, X = Math.max(0, (K - L) / 2), Y = Math.min(K, X + L);
var Z = T(r.vigas, function (ha) {
var ia = A.Pcaixa_k / 2 / (Y - X), ja = W / 2 / K + ha[0] * ha[1] * I;
return M(ha[0], ha[1], K, null, [[X, Y, ia], [0, K, ja]]);
});
J.push({ nome: "Viga principal " + m(Z.s[0] * 100) + " × " + m(Z.s[1] * 100) + " cm (vão " + m(K) + " m, a caixa cheia no diâmetro da base)", eta: Z.r.eta, ok: !Z.falha && Z.r.ok, passos: Z.r.passos });
var _ = Q + V.s[1] + Z.s[1] + q.pilarMin, $ = Math.max(q.pilarMin, A.H - Q - V.s[1] - Z.s[1]);
var aa = 2 * Z.s[0] * Z.s[1] * K * I, ba = (A.Pcaixa_k + W + aa) / 4;
var ca = T(r.pilares, function (ha) { var ia = G * (ba + ha[0] * ha[0] * $ * I); return D.compressao2022({ N: ia, Mx: 0, My: 0, b: ha[0], h: ha[0], L0x: $, L0y: $, classe: r.classe, perfil: E }); });
J.push({ nome: "Pilar " + m(ca.s[0] * 100) + " × " + m(ca.s[0] * 100) + " cm (altura " + m($) + " m, contraventado em X: L0 = altura)", eta: ca.r.eta, ok: !ca.falha && ca.r.ok, passos: ca.r.passos });
var da = W + aa + 4 * ca.s[0] * ca.s[0] * $ * I;
var ea = 4 * (K - ca.s[0]) + 8 * Math.sqrt(Math.pow(K - 2 * ca.s[0], 2) + $ * $);
var fa = $ <= r.pilar3m ? ca.s[1] : ca.s[2];
var ga = [
{ id: "pilares", unidade: "m", quantidade: l(4 * $), codigo: fa, rotulo: "Base da caixa — pilares " + m(ca.s[0] * 100) + " × " + m(ca.s[0] * 100) + " cm (SINAPI " + fa + ")" },
{ id: "vigas", unidade: "m", quantidade: l(2 * K), codigo: Z.s[2], rotulo: "Base da caixa — vigas " + m(Z.s[0] * 100) + " × " + m(Z.s[1] * 100) + " cm (SINAPI " + Z.s[2] + ")" },
{ id: "barrotes", unidade: "m", quantidade: l(N * K), codigo: V.s[2], rotulo: "Base da caixa — barrotes " + m(V.s[0] * 100) + " × " + m(V.s[1] * 100) + " cm (SINAPI " + V.s[2] + ")" },
{ id: "contravento", unidade: "m", quantidade: l(ea), codigo: r.contravento, rotulo: "Base da caixa — travessas e diagonais 6 × 12 cm (SINAPI " + r.contravento + ")" },
{ id: "tablado", unidade: "m2", quantidade: l(K * K), codigo: r.tablado, rotulo: "Base da caixa — tablado (assoalho de madeira, SINAPI " + r.tablado + ")" }
];
return { pilha: l(_), material: "madeira", nome: "madeira (" + r.especie + ", classe " + F.nome + " — premissa)", geo: { Secao_pilar: ca.s[0], Base_viga: Z.s[0], Altura_viga: Z.s[1], Base_barrote: V.s[0], Altura_barrote: V.s[1], Espessura_tablado: Q, N_barrotes: N, Metalica: false },
hPilar: l($), verificacoes: J, pesoEstrutura_kN: l(da), servicos: ga, precoRef: null, norma: E.fonte + " — valores de fonte secundária (o memorial da madeira diz)" };
}
function w(A, B) {
var C = e(), D = g(), E = f(), F = c(); if (!C || !D || !E) { B.pendencias.push("o módulo da metálica (js/acodim8800.js, js/perfisaco.js) não carregou: sem verificação da base metálica"); return null; }
var G = E.aco(s.aco); if (!G) { B.pendencias.push("aço " + s.aco + " fora do js/acomateriais.js"); return null; }
var H = F ? j(F.perfil2022({ produto: "serrada", carregamento: "permanente", umidade: 1, limVao: q.limVao, limBalanco: q.limBalanco }).gamaG, null) : null, I = h(), J = I ? I.G : 0;
if (H == null) { B.pendencias.push("sem o coeficiente de ponderação (NBR 8681): a base metálica não foi verificada"); return null; }
var K = A.L, L = A.Db, M = [];
function N(pa) { var qa = D.completo(pa); return qa && qa.A > 0 ? qa : null; }
function O(pa) { return j(pa.massa, 0); }
function P(pa, qa, ra, sa) { return C.verificarBarra({ secao: pa, aco: G, L: qa, estacoes: ra, flambagem: { Lx: qa, Ly: qa, Lz: qa }, travamentos: { mais: [], menos: [] }, papel: sa }); }
function Q(pa, qa) {
var ra = 0, sa = [], ta = 16, ua; qa.forEach(function (ya) { var za = ya[2] * (ya[1] - ya[0]), Aa = (ya[0] + ya[1]) / 2; ra += za * (pa - Aa) / pa; });
for (ua = 0; ua <= ta; ua++) { var va = pa * ua / ta, wa = ra, xa = ra * va; qa.forEach(function (ya) { var za = ya[0], Aa = Math.min(ya[1], va); if (Aa > za) { var Ba = ya[2] * (Aa - za); wa -= Ba; xa -= Ba * (va - (za + Aa) / 2); } }); sa.push({ x: va, N: 0, Vy: wa, Mz: xa, comb: "ELU" }); }
return sa;
}
function R(pa) { return !!(pa && pa.ok && !i(pa.avisos).some(function (qa) { return /Esbeltez/i.test(String(qa)); })); }
function S(pa, qa) { for (var ra = 0; ra < pa.length; ra++) { var sa = N(pa[ra]); if (!sa) continue; var ta = qa(sa); if (R(ta)) return { n: pa[ra], s: sa, r: ta }; } var ua = pa[pa.length - 1], va = N(ua); return { n: ua, s: va, r: va ? qa(va) : { ok: false, razao: Infinity, verificacoes: [] }, falha: true }; }
function T(pa) { return i(pa && pa.verificacoes).map(function (qa) { return qa.nome + ": " + m(qa.solicitante) + " / " + m(qa.resistencia) + " " + (qa.unidade || "") + " = " + m(qa.razao) + " (" + (qa.item || "") + ")"; }); }
var U = q.espChapa, V = A.Pcaixa_k / (Math.PI * L * L / 4), W = V + q.massaChapa * J / 1000;
var X = Math.max(2, Math.ceil(K / q.vaoTabua) + 1), Y = K / (X - 1);
var Z = K;
var _ = S(s.tubos, function (pa) { var qa = H * (W * Y + O(pa) * J / 1000); return P(pa, Z, Q(Z, [[0, Z, qa]]), "viga"); });
M.push({ nome: "Barrote " + _.n + " (vão " + m(Z) + " m, chapa xadrez 1/4\" com vão " + m(Y * 100) + " cm)", eta: _.r.razao, ok: !_.falha && _.r.ok, passos: T(_.r) });
var $ = K * K * q.massaChapa * J / 1000 + X * K * O(_.s) * J / 1000, aa = Math.max(0, (K - L) / 2), ba = Math.min(K, aa + L);
var ca = S(s.tubos, function (pa) { var qa = H * A.Pcaixa_k / 2 / (ba - aa), ra = H * ($ / 2 / K + O(pa) * J / 1000); return P(pa, K, Q(K, [[aa, ba, qa], [0, K, ra]]), "viga"); });
M.push({ nome: "Viga principal " + ca.n + " (vão " + m(K) + " m, a caixa cheia no diâmetro da base)", eta: ca.r.razao, ok: !ca.falha && R(ca.r), passos: T(ca.r) });
var da = j(ca.s.h, 0) / 1000, ea = j(_.s.h, 0) / 1000, fa = Math.max(q.pilarMin, A.H - U - ea - da), ga = U + ea + da + q.pilarMin;
var ha = 2 * K * O(ca.s) * J / 1000, ia = (A.Pcaixa_k + $ + ha) / 4;
var ja = S(s.tubos, function (pa) { var qa = H * (ia + fa * O(pa) * J / 1000); return P(pa, fa, [{ x: 0, N: -qa, Vy: 0, Mz: 0, comb: "ELU" }, { x: fa, N: -qa, Vy: 0, Mz: 0, comb: "ELU" }], "pilar"); });
M.push({ nome: "Pilar " + ja.n + " (altura " + m(fa) + " m, contraventado em X: L0 = altura)", eta: ja.r.razao, ok: !ja.falha && R(ja.r), passos: T(ja.r) });
var ka = 4 * K + 8 * Math.sqrt(K * K + fa * fa), la = N(s.tubos[0]);
var ma = 4 * fa * O(ja.s) + 2 * K * O(ca.s) + X * K * O(_.s) + ka * (la ? O(la) : 0) + K * K * q.massaChapa;
var na = l(Math.round(ma * s.precoKg * 100) / 100);
var oa = function (pa) { return j(pa.b, 0) / 1000; };
return { pilha: l(ga), material: "metalica", nome: "metálica (tubo quadrado, aço fy ≥ 250 MPa — premissa; chapa xadrez 1/4\")", geo: { Secao_pilar: oa(ja.s), Base_viga: oa(ca.s), Altura_viga: da, Base_barrote: oa(_.s), Altura_barrote: ea, Espessura_tablado: U, N_barrotes: X, Metalica: true },
hPilar: l(fa), verificacoes: M, pesoEstrutura_kN: l(ma * J / 1000), massa_kg: l(ma), servicos: [], norma: "ABNT NBR 8800 (js/acodim8800.js)",
precoRef: { valor: na, data: s.dataPreco, fonte: s.fontePreco + " × " + m(ma) + " kg (pilares, vigas, barrotes, travessas, diagonais e a chapa)", provisorio: true, motivo: "estrutura metálica sem composição SINAPI na base MG: a referência pública por kg (SETOP-MG onerada 08/2023, perfil laminado) — desatualizada e de outro perfil: cotar com o serralheiro" } };
}
function x(A) {
A = A || {};
var B = A.caixa || {}, C = { ok: false, pendencias: [], premissas: [], verificacoes: [], ops: [] };
var D = (B.av && B.av.valores) || {}, E = j(B.D, 0), F = j(D.Diametro_base, 0) > 0 ? j(D.Diametro_base, 0) : E, G = j(B.volume, 0);
var H = j(A.elevar, 0), I = j(A.apoio, j(B.yb, 0));
if (!(E > 0) || !(G > 0)) { C.pendencias.push("a caixa " + (B.id || "?") + " não tem diâmetro ou volume no tipo: sem base proposta"); return C; }
if (!(H > 0)) { C.pendencias.push("nada a elevar"); return C; }
var J = H < q.elevarMin;
var K = t(G); if (K == null) { C.pendencias.push("sem o módulo de hidráulica (peso da água)"); return C; }
var L = K * (1 + q.pesoCaixaFracao);
C.premissas.push("Peso da caixa CHEIA: " + m(G).replace(",00", "") + " L de água = " + m(K) + " kN (ρ máximo da água × g) + o peso da caixa vazia, que a ficha do fabricante não dá: adotados " + m(q.pesoCaixaFracao * 100) + " % do peso da água (" + m(L - K) + " kN) — confira no manual do modelo");
var M = l(n(E + 2 * q.folgaLado, q.passoLado));
var N = { L: M, Db: Math.min(F, M), H: H, Pcaixa_k: L };
var O = A.material === "metalica" ? w : v, P = O(N, C);
if (!P) return C;
if (P.pilha > H + o) {
C.premissas.push("A base pede no mínimo " + m(P.pilha) + " m (tablado + barrote + viga + o pilar mínimo com travessa e diagonal): a caixa sobe " + m(P.pilha) + " m em vez dos " + m(H) + " m que a pressão pedia");
H = l(P.pilha); N.H = H; P = O(N, C); if (!P) return C;
}
var Q = P.verificacoes.every(function (T) { return T.ok; });
C.fecha = Q; C.material = P.material; C.nome = (J ? "calço/base baixa " : "base ") + P.nome; C.elevar = l(H); C.L = M; C.H = l(H); C.hPilar = P.hPilar;
C.cargas = { agua_kN: l(K), caixa_kN: l(L), estrutura_kN: P.pesoEstrutura_kN, total_kN: l(L + P.pesoEstrutura_kN), porPilar_kN: l((L + P.pesoEstrutura_kN) / 4) };
C.verificacoes = P.verificacoes; C.norma = P.norma;
C.status = Q ? "PRÉ-DIMENSIONADO (gravidade) — vento e apoio na laje com o RT" : "NÃO FECHOU — a maior seção da lista não atende: estrutura de projeto (RT)";
C.pendencias.push("Base da caixa " + B.id + ": o vento sobre a caixa elevada (NBR 6123) e o contraventamento não foram verificados — o RT confere a ligação das diagonais e o tombamento");
C.pendencias.push("Base da caixa " + B.id + ": a laje/forro de apoio recebe " + m(C.cargas.porPilar_kN) + " kN por pilar (característico, caixa cheia) — confira com o projeto estrutural");
if (!Q) C.pendencias.push("Base da caixa " + B.id + ": " + P.verificacoes.filter(function (T) { return !T.ok; }).map(function (T) { return T.nome + " (η = " + m(T.eta) + ")"; }).join("; ") + " — não atende com a maior seção da lista");
C.ganho_kPa = l(u(H));
var R = A.id || ("base-" + B.id), S = { Lado: M, Altura: l(H), Peso_cheio_kN: l(L) };
Object.keys(P.geo).forEach(function (T) { S[T] = typeof P.geo[T] === "number" ? l(P.geo[T]) : P.geo[T]; });
if (P.precoRef) { S.Preco_unitario = P.precoRef.valor; S.Fonte_preco = P.precoRef.fonte; S.Peca_catalogo = "base-caixa-metalica"; S.Preco_provisorio = true; S.Motivo_preco = P.precoRef.motivo; S.Data_preco = P.precoRef.data || ""; }
C.pilha = P.pilha;
if (!Q) { C.servicos = P.servicos; C.precoRef = P.precoRef || null; C.id = R; C.ok = true; return C; }
C.ops.push({ op: "familia", id: R, famId: p, tipoId: "t-generico", x: l(j(B.c && B.c.x, 0)), y: l(I), z: l(j(B.c && B.c.z, 0)), rotY: j(B.rot, 0), inst: S, baseDe: String(B.id) });
C.ops.push({ op: "instancia", id: String(B.id), y: l(I + H) });
if (P.servicos.length) C.ops.push({ op: "orcar", id: R, servicos: P.servicos.map(function (T) { return { codigo: T.codigo, medida: "servico:" + T.id, fator: 1, rotulo: T.rotulo }; }) });
C.servicos = P.servicos; C.precoRef = P.precoRef || null; C.id = R;
C.ok = true;
return C;
}
function y(A) { var B = {}, C = {}; Object.keys(A || {}).forEach(function (D) { B[D] = A[D]; C[D] = A[D]; }); B.material = "madeira"; C.material = "metalica"; return [x(B), x(C)]; }
var z = { VERSAO: 1, FAM: p, GEO_BASE: q, MAD: r, MET: s, propor: x, opcoes: y, _int: { pesoAgua_kN: t, ganhoKpa: u } };
a.HidBaseApoio = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
