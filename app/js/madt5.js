/*RA:15be0e5a24d224cee16848d16e8530a8:0a74eb765c257c91e3057df78e14eddd*/
(function (a) {
"use strict";
function b(C, D) { return a[C] || (typeof require === "function" ? require("./" + D) : null); }
function c(C, D) { return Number(C.toFixed(D)); }
function d(C) { return Math.round(C * 1000) / 1000; }
function e(C, D) { return Math.sqrt(Math.pow(C[0] - D[0], 2) + Math.pow(C[1] - D[1], 2) + Math.pow(C[2] - D[2], 2)); }
function f(C, D) { return Math.sqrt(C * C + D * D); }
function g(C) { for (var D = 1; D < arguments.length; D++) for (var E in arguments[D]) if (Object.prototype.hasOwnProperty.call(arguments[D], E)) C[E] = arguments[D][E]; return C; }
function h(C, D) { var E = {}, F; for (F in C) E[F] = (C[F] && typeof C[F] === "object" && !Array.isArray(C[F])) ? h(C[F], (D || {})[F]) : ((D || {})[F] != null ? D[F] : C[F]); for (F in (D || {})) if (!(F in E)) E[F] = D[F]; return E; }
function i(C) { return JSON.parse(JSON.stringify(C)); }
function j(C, D, E) { var F = [], G; if (E === 1) return [C]; for (G = 0; G < E; G++) F.push(C + (D - C) * G / (E - 1)); return F; }
function k(C, D) { return (D == null ? Number(C).toFixed(2) : Number(C).toFixed(D)).replace(".", ","); }
function l() { return { MT: b("MadTipologias", "madtipologias.js") }; }
var m = "MLC GL24h (EN 14080) — pinus/eucalipto, cola PUR/MUF classe de serviço 3", n = "aço inox AISI 316 (A4)", o = "aço ASTM A36 galvanizado a fogo (NBR 6323)";
var p = 0.010;
var q = {
nenhuma: { rotulo: "sem cobertura (só sombreamento)", peso: 0, fonte: "—" },
policarbonato: { rotulo: "policarbonato alveolar 10 mm com perfis", peso: 0.06, fonte: "ADOTADO (catálogo típico ≈ 1,7 kg/m² da placa + perfis de alumínio) — informar o do fabricante" },
vidro: { rotulo: "vidro laminado 8 mm com perfis", peso: 0.25, fonte: "NBR 6120:2019, Tab. 1 (vidro plano 26 kN/m³ × 8 mm = 0,21 kN/m²) + perfis ADOTADOS" },
"telha-leve": { rotulo: "telha leve (termoacústica / metálica)", peso: 0.10, fonte: "ADOTADO (catálogo típico) — informar o do fabricante" }
};
var r = {
vao: 3.6, comp: 6.0, peDireito: 2.8, baseZ: 0, balCaibro: 0.5, balViga: 0.5, sPilarMax: 3.0, sCaibro: 0.60, mfD: 0.70, estab: "mf", plantas: 0, origem: { x: 0, y: 0 }, nome: "Pergolado",
ripado: { ativo: false, s: 0.12, b: 0.03, h: 0.05 },
cobertura: { tipo: "nenhuma", peso: null, incl: 0.10 },
encostado: { ativo: false, lado: "alto", ligacao: "estribo-chumbador" },
obstrucao: null, coberturaPresaEm: "caibros", diafragma: false
};
function s(C) {
var D = h(r, C || {});
if (!q[D.cobertura.tipo]) throw new Error("madt5: cobertura.tipo deve ser nenhuma, policarbonato, vidro ou telha-leve");
D.comCob = D.cobertura.tipo !== "nenhuma";
D.cobPeso = D.comCob ? (D.cobertura.peso != null && D.cobertura.peso !== "" ? Number(D.cobertura.peso) : q[D.cobertura.tipo].peso) : 0;
if (!(D.cobPeso >= 0)) throw new Error("madt5: peso da cobertura inválido");
D.incl = D.comCob ? Number(D.cobertura.incl) : 0;
if (D.comCob && !(D.incl >= 0.05)) throw new Error("madt5: a cobertura leve exige inclinação mínima de 5 % (escoamento da água; NBR 6120:2019, 6.4 recomenda ≥ 2 %, e placas de policarbonato/vidro pedem ≥ 5 %)");
if (D.incl > 0.7) throw new Error("madt5: inclinação acima de 70 % (Tabela 17 da NBR 6123 vale até tg θ = 0,7)");
if (!(D.vao >= 1.5 && D.vao <= 6.5)) throw new Error("madt5: vão entre alinhamentos de pilares fora de 1,5 a 6,5 m");
if (!(D.comp >= 1.5)) throw new Error("madt5: comprimento mínimo de 1,5 m");
if (!(D.peDireito >= 2.2)) throw new Error("madt5: pé-direito (alto) mínimo de 2,2 m");
if (!(D.balCaibro >= 0 && D.balCaibro <= 1.5)) throw new Error("madt5: balanço do caibro fora de 0 a 1,5 m");
if (!(D.balViga >= 0 && D.balViga <= 1.5)) throw new Error("madt5: balanço da viga principal fora de 0 a 1,5 m");
if (!(D.sCaibro >= 0.3 && D.sCaibro <= 1.2)) throw new Error("madt5: espaçamento dos caibros fora de 0,3 a 1,2 m");
if (!(D.sPilarMax >= 1.5 && D.sPilarMax <= 5)) throw new Error("madt5: espaçamento máximo dos pilares fora de 1,5 a 5 m");
if (D.ripado.ativo && !(D.ripado.s >= 0.04 && D.ripado.s <= 0.6)) throw new Error("madt5: espaçamento das ripas fora de 4 a 60 cm");
if (D.estab !== "mf") throw new Error("madt5: estab deve ser \"mf\" (mão-francesa, base rotulada) — a base engastada não foi implementada (T5-REFERENCIA.md §3)");
if (D.encostado.ativo && D.encostado.lado !== "alto" && D.encostado.lado !== "baixo") throw new Error("madt5: encostado.lado deve ser \"alto\" (parede em X = 0) ou \"baixo\" (parede em X = vão)");
if (D.obstrucao != null && D.obstrucao !== "sim" && D.obstrucao !== "nao") throw new Error("madt5: obstrucao deve ser \"sim\", \"nao\" ou nula (não informada)");
if (D.coberturaPresaEm !== "caibros" && D.coberturaPresaEm !== "ripas") throw new Error("madt5: coberturaPresaEm deve ser \"caibros\" ou \"ripas\"");
D.hBaixo = D.peDireito - D.incl * D.vao;
if (D.hBaixo < 2.0) throw new Error("madt5: o lado baixo ficaria a " + k(D.hBaixo) + " m do piso (mínimo 2,0 m): reduzir a inclinação/vão ou subir o pé-direito");
D._t5 = true; return D;
}
function t(C) {
var D = [C.p1[0] - C.p0[0], C.p1[1] - C.p0[1], C.p1[2] - C.p0[2]], E = Math.sqrt(D[0] * D[0] + D[1] * D[1] + D[2] * D[2]), F = f(D[0], D[1]);
if (C.up) return C.up;
if (F < 0.02 * E) return C.plano === "z" ? [0, 1, 0] : [1, 0, 0];
if (Math.abs(D[2]) < 0.02 * E) return [0, 0, 1];
var G = F / E, H = D[2] / E, I = D[0] / F, J = D[1] / F;
return [-H * I, -H * J, G];
}
function u(C) {
var D = C && C._t5 ? C : s(C), E = D.vao, F = D.comp, G = [], H = 0, I, J, K = D.incl, L = Math.sqrt(1 + K * K);
var M = D.encostado.ativo, N = M ? D.encostado.lado : null, O = D.mfD;
var P = function (ia) { return D.peDireito + D.baseZ - K * ia; };
var Q = -D.balViga, R = F + D.balViga;
var S = Math.max(1, Math.ceil(F / D.sPilarMax - 1e-9)), T = j(0, F, S + 1);
var U = []; if (!(M && N === "alto")) U.push(0); if (!(M && N === "baixo")) U.push(E);
var V = (M && N === "alto") ? 0 : -D.balCaibro, W = (M && N === "baixo") ? E : E + D.balCaibro;
var X = Math.max(1, Math.ceil((R - Q) / D.sCaibro - 1e-9)), Y = j(Q, R, X + 1);
T.forEach(function (ia) { if (!Y.some(function (ka) { return Math.abs(ka - ia) < 0.04; })) Y.push(ia); else { var ja = 0; Y.forEach(function (ka, la) { if (Math.abs(ka - ia) < Math.abs(Y[ja] - ia)) ja = la; }); if (ja > 0 && ja < Y.length - 1) Y[ja] = ia; } });
Y.sort(function (ia, ja) { return ia - ja; });
function Z(ia) { ia.p0 = ia.p0.map(function (ja) { return c(ja, 4); }); ia.p1 = ia.p1.map(function (ja) { return c(ja, 4); }); if (ia.nos) ia.nos = ia.nos.map(function (ja) { return ja.map(function (ka) { return c(ka, 4); }); }); G.push(ia); return ia; }
var _ = function (ia, ja, ka) { return [ia, ja, ka]; };
var $ = !M;
var aa = []; T.forEach(function (ia) { [-1, 1].forEach(function (ja) { var ka = ia + ja * O; if (ka >= Q - 1e-9 && ka <= R + 1e-9) aa.push(ka); }); });
var ba = {};
U.forEach(function (ia, ja) {
T.forEach(function (ka, la) {
var ma = P(ia), na = [_(ia, ka, ma - O)];
Z({ id: "P" + (++H), g: "P", p0: _(ia, ka, D.baseZ), p1: _(ia, ka, ma), nos: na, linha: ia, kz: la, pinJ: true });
ba["P" + H] = ma;
});
});
U.forEach(function (ia, ja) {
var ka = []; Y.concat(T).concat(aa).forEach(function (la) { if (la > Q + 1e-6 && la < R - 1e-6 && !ka.some(function (ma) { return Math.abs(ma[1] - la) < 1e-4; })) ka.push(_(ia, la, P(ia))); });
ka.sort(function (la, ma) { return la[1] - ma[1]; });
Z({ id: "VP" + (ja + 1), g: "VP", plano: "z", p0: _(ia, Q, P(ia)), p1: _(ia, R, P(ia)), nos: ka, linha: ia });
});
Y.forEach(function (ia, ja) {
var ka = [], la = [0, E, E / 2];
var ma = T.some(function (na) { return Math.abs(na - ia) < 1e-6; });
if ($ && ma) U.forEach(function (na) { [-1, 1].forEach(function (oa) { var pa = na + oa * O; if (pa >= V - 1e-9 && pa <= W + 1e-9) la.push(pa); }); });
la.sort(function (na, oa) { return na - oa; });
la.forEach(function (na) { if (na > V + 1e-6 && na < W - 1e-6 && !ka.some(function (oa) { return Math.abs(oa[0] - na) < 1e-4; })) ka.push(_(na, ia, P(na))); });
Z({ id: "VS" + (ja + 1), g: "VS", plano: "x", p0: _(V, ia, P(V)), p1: _(W, ia, P(W)), nos: ka, z: ia, kc: ja, pilarAqui: ma, parede: M ? (N === "alto" ? "p0" : "p1") : null });
});
var ca = 0, da = 0;
U.forEach(function (ia) {
T.forEach(function (ja) {
var ka = P(ia) - O;
[-1, 1].forEach(function (la) {
var ma = ja + la * O; if (ma < Q - 1e-9 || ma > R + 1e-9) return;
Z({ id: "MZ" + (++ca), g: "MF", sub: "MZ", plano: "z", p0: _(ia, ja, ka), p1: _(ia, ma, P(ia)), pinI: true, pinJ: true, linha: ia, zP: ja, pilarEm: [ia, ja, ka], vigaEm: [ia, ma, P(ia)], hospede: "VP" });
});
if ($) [-1, 1].forEach(function (la) {
var ma = ia + la * O; if (ma < V - 1e-9 || ma > W + 1e-9) return;
Z({ id: "MX" + (++da), g: "MF", sub: "MX", plano: "x", p0: _(ia, ja, ka), p1: _(ma, ja, P(ma)), pinI: true, pinJ: true, linha: ia, zP: ja, pilarEm: [ia, ja, ka], vigaEm: [ma, ja, P(ma)], hospede: "VS" });
});
});
});
var ea = null;
if (D.ripado.ativo) {
var fa = Math.floor((W - V) / D.ripado.s + 1e-9) + 1, ga = []; for (I = 0; I < fa; I++) ga.push(V + I * D.ripado.s);
ea = { n: fa, xs: ga, z0: Q, zN: R, L: R - Q, b: D.ripado.b, h: D.ripado.h, s: D.ripado.s };
}
var ha = (W - V) * (R - Q) * L;
return { p: D, membros: G, info: { vao: E, comp: F, incl: K, sc: L, Hh: P(0), Hl: P(E), yX: P, z0: Q, zN: R, xa: V, xb: W, zP: T, zC: Y, linhas: U, mfD: O, encostado: M, obstrucao: M || D.obstrucao === "sim", ladoEnc: N, ripa: ea, areaCob: ha, areaPlanta: (W - V) * (R - Q), temMFX: $, nCaibros: Y.length, nPilares: U.length * T.length } };
}
function v() {
var C = [];
return { pecas: C, add: function (D) {
if (D.qtd == null) D.qtd = 1; if (!D.unidade) D.unidade = "peça";
if (D.p0 && D.p1) { var E = e(D.p0, D.p1); D.comprimento_m = c(E, 3); var F = D.secao; if (F) { var G = F.tipo === "ret" ? F.b * F.h : (F.area_media || 0); D.volume_m3 = c(G * E * D.qtd, 4); } }
D.p0 = D.p0 ? D.p0.map(function (H) { return c(H, 4); }) : null; D.p1 = D.p1 ? D.p1.map(function (H) { return c(H, 4); }) : null; if (D.secao === undefined) D.secao = null; C.push(D); return D;
} };
}
function w(C) { return c(C * 100, 0); }
var x = { P: ["Pergolado — pilares", "Pilar"], VP: ["Pergolado — vigas principais", "Viga principal (sobre os pilares, com balanço)"], VS: ["Pergolado — caibros", "Viga secundária (caibro) sobre as vigas principais"],
MF: ["Pergolado — mãos-francesas", "Mão-francesa (pilar → viga), pontas aparadas: folga ≥ 10 mm, carga só por chapa + pinos"] };
var y = { VP: 1, VS: 1 };
function z(C, D, E, F) {
E = E || {}; var G = u(C), H = v(), I = F ? F.membros : G.membros, J = G.info, K = {}, L = [], M = {};
var N = String(E.classe || "mlc:GL24h").split(":")[1] || "GL24h";
function O(S) { ["material", "especificacao", "descricao"].forEach(function (T) { if (typeof S[T] === "string") S[T] = S[T].replace(/GL24h/g, N); }); return H.add(S); }
I.forEach(function (S) {
if (!x[S.g]) return;
var T = D[S.g] || {}, U = e(S.p0, S.p1), V = !!y[S.g], W = [S.g, c(U, 3), V ? S.id : "", JSON.stringify(T)].join("|");
if (!K[W]) { K[W] = { m: S, qtd: 0, sec: T }; L.push(W); }
K[W].qtd++;
});
L.forEach(function (S) {
var T = K[S], U = T.m, V = x[U.g], W = T.sec, X = !!y[U.g];
M[U.g] = (M[U.g] || 0) + 1;
var Y = { id: X ? U.id : U.g + M[U.g], marca: U.g, grupo: V[0], descricao: V[1], material: m, especificacao: "MLC GL24h " + w(W.b) + "×" + w(W.h) + " cm", secao: { tipo: "ret", b: W.b, h: W.h }, p0: U.p0, p1: U.p1, up: t(U), qtd: T.qtd };
if (U.bisel) { Y.bisel = U.bisel; Y.especificacao += "; pontas cortadas perpendiculares (folga ≥ 10 mm do pilar e da viga)"; }
O(Y);
});
if (J.ripa && D.RP) O({ id: "RP", marca: "RP", grupo: "Pergolado — ripado", descricao: "Ripa sobre os caibros (verificada à parte)", material: m.replace("GL24h", "GL24h"), especificacao: "MLC GL24h " + w(D.RP.b) + "×" + w(D.RP.h) + " cm", secao: { tipo: "ret", b: D.RP.b, h: D.RP.h }, p0: [J.xa, J.z0, J.yX(J.xa) + (D.VS ? D.VS.h / 2 + D.RP.h / 2 : 0)], p1: [J.xa, J.zN, J.yX(J.xa) + (D.VS ? D.VS.h / 2 + D.RP.h / 2 : 0)], up: [0, 0, 1], qtd: J.ripa.n });
var P = I.filter(function (S) { return S.g === "P"; }).length, Q = I.filter(function (S) { return S.g === "MF"; }).length, R = I.filter(function (S) { return S.g === "VS"; }).length;
if (P) O({ id: "LIG-BASE", grupo: "Ligações — bases", descricao: "Base rotulada do pilar: chapa interna de aço + pinos inox no pilar, placa de base e chumbadores (grupos dimensionados pela NBR 7190-1 e NBR 8800)", material: o, especificacao: "placa + chapa t = 8 mm + pinos inox, por base", secao: null, qtd: P });
if (P) O({ id: "LIG-CABECA", grupo: "Ligações — cabeça do pilar", descricao: "Cabeça do pilar × viga principal: UMA chapa interna de aço por nó + pinos inox no pilar e na viga", material: n, especificacao: "chapa t = 8 mm + pinos inox, por nó", secao: null, qtd: P });
if (Q) O({ id: "LIG-MF", grupo: "Ligações — mãos-francesas", descricao: "Pontas das mãos-francesas: chapa interna + pinos inox (nó do pilar: uma chapa em cruz por nó; nó da viga/caibro)", material: n, especificacao: "chapa t = 8 mm + pinos inox, por ponta", secao: null, qtd: Q * 2 });
if (R) O({ id: "LIG-VS", grupo: "Ligações — caibros", descricao: J.encostado ? "Caibro × viga principal (parafusos de rosca total a 45°) e caibro × parede (estribo + chumbadores)" : "Caibro × viga principal (parafusos de rosca total a 45°)", material: n, especificacao: "parafusos de rosca total inox", secao: null, qtd: R * (J.linhas.length + (J.encostado ? 1 : 0)) });
return { pecas: H.pecas, membros: I, info: J };
}
function A(C) { return l().MT.volumePorMaterial(C); }
var B = { PADRAO: r, COBERTURAS: q, parametros: s, geometria: u, fonte: z, upDe: t, FOLGA: p, volumePorMaterial: A,
_util: { linspace: j, norm: e, rd: c, copia: i, ext: g, mescla: h, hyp: f, r2: d, br: k, req: b } };
if (typeof module !== "undefined" && module.exports) module.exports = B;
else a.MadT5 = B;
})(typeof window !== "undefined" ? window : this);
