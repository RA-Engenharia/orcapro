/*RA:df16e514361a986c7247a9872329eb53:8a1f0e39a457fa5eeedf4f4a66c81d8c*/
(function (a) {
"use strict";
var b = 9.81, c = 0.005, d = 36.8699;
var e = { "12.7": { nome: "Ø12,7", fpt: 187, A: 101 }, "15.2": { nome: "Ø15,2", fpt: 265, A: 143 } };
function f(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { return null; } } return null; }
function g() { return f("NativCalc", "./nativcalc.js"); }
function h() { return f("InfContEmpuxo", "./infcontempuxo.js"); }
function i() { return f("ContCortina", "./contcortina.js"); }
function j() { return f("InfContEstab", "./infcontestab.js"); }
function k(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function l(u, v) { if (u == null || !isFinite(u)) return "-"; return u.toFixed(v == null ? 2 : v).replace(".", ","); }
function m(u, v, w) {
var x = v[0], y = u - v[v.length - 1], z = w / (u - (x + y) / 3), A = 2 * x / 3, B = u - 2 * y / 3;
return { sigma: z, p: function (C) {
if (C < 0 || C > u) return 0;
if (C < A) return z * C / A;
if (C <= B) return z;
return z * (u - C) / (u - B);
} };
}
function n(u) {
var v = u.H, w = u.anc, x = w.length, y = w[x - 1], z = u.FSp > 0 ? u.FSp : 1, A = u.dmax > 0 ? u.dmax : Math.max(20, 3 * v);
function B(ca, da) { return ca <= v ? u.acima(ca) : u.abaixo(ca) - u.passivo(ca) / da; }
function C(ca, da, ea, fa) {
var ga = Math.max(1, Math.ceil((da - ca) / c)), ha = (da - ca) / ga, ia, ja = 0, ka = 0;
for (ia = 0; ia < ga; ia++) { var la = ca + (ia + 0.5) * ha, ma = B(la, fa); ja += ma * ha; ka += ma * ha * (la - ea); }
return { W: ja, S: ka };
}
function D(ca) {
var da = x === 1 ? 0 : y, ea = C(da, v, y, ca), fa = ea.S, ga, ha = null;
if (fa <= 0) return { ok: false, motivo: "o último tirante está baixo demais: não há o que equilibrar abaixo dele" };
for (ga = v; ga < v + A; ga += c) {
var ia = ga + c / 2, ja = B(ia, ca), ka = fa + ja * c * (ia - y);
if (ka <= 0) { ha = ga + c * fa / (fa - ka) - v; break; }
fa = ka;
}
return ha == null ? { ok: false, motivo: "não há ficha de até " + l(A, 1) + " m que equilibre a cortina: desça o último tirante ou revise o solo" } : { ok: true, D: ha };
}
var E = D(z); if (!E.ok) return E;
var F = D(1); if (!F.ok) return F;
var G = [], H, I = C(y, v + F.D, y, 1);
if (x === 1) G = [C(0, v + F.D, y, 1).W];
else {
var J = C(0, w[0], w[0], 1), K = -J.S, L = 0;
for (H = 0; H + 1 < x; H++) {
var M = w[H + 1] - w[H], N = C(w[H], w[H + 1], w[H], 1), O = N.S / M, P = N.W - O;
if (H === 0) { P += K / M; O -= K / M; G.push(J.W + P); } else G.push(L + P);
L = O;
}
G.push(L + I.W);
}
for (H = 0; H < x; H++) if (G[H] < 0) return { ok: false, motivo: "o tirante " + (H + 1) + " ficaria comprimido: redistribua os níveis" };
var Q = [{ z: 0, p: 0, V: 0, M: 0 }], R = 0, S = 0, T = v + F.D, U = Math.ceil(T / c), V = T / U, W = 0;
var X = { M: 0, z: 0 }, Y = { M: 0, z: 0 }, Z = { V: 0, z: 0 };
function _(ca) { if (S > X.M) X = { M: S, z: ca }; if (S < Y.M) Y = { M: S, z: ca }; if (Math.abs(R) > Math.abs(Z.V)) Z = { V: R, z: ca }; }
for (H = 0; H < U; H++) {
var $ = H * V, aa = $ + V, ba = B($ + V / 2, 1);
S += R * V + ba * V * V / 2; R += ba * V;
while (W < x && w[W] <= aa + 1e-9) { _(w[W]); S -= G[W] * (aa - w[W]); R -= G[W]; W++; }
_(aa);
if (H % 10 === 9 || H === U - 1) Q.push({ z: aa, p: ba, V: R, M: S });
}
return { ok: true, T: G, D: E.D, Dsem: F.D, Mmais: X, Mmenos: Y, Vmax: Z, diagrama: Q, fechoV: R, fechoM: S };
}
function o(u, v, w, x) {
var y = w * Math.PI / 180, z = (45 + x / 2) * Math.PI / 180, A = (u - v) / (Math.sin(y) + Math.cos(y) * Math.tan(z));
return Math.max(3, A + Math.max(1.5, u / 5));
}
function p(u) {
u = u || {};
var v = function (ya) { return { ok: false, motivo: ya }; };
var w = i();
if (!g() || !h() || !w) return v("módulos de cálculo não carregados");
var x = w.TIPOS[u.tipo] ? u.tipo : "diafragma", y = [];
var z = k(u.H, NaN), A = k(u.esp, NaN) / 100, B = k(u.diam, NaN) / 100, C = k(u.s, NaN) / 100, D = k(u.q, 0), E = k(u.FSp, NaN);
var F = k(u.sh, NaN), G = k(u.incl, NaN), H = k(u.dfuro, NaN) / 100, I = k(u.qs, null), J = u.prazo !== "provisorio", K = e[u.cordoalha] || e["12.7"];
if (!(z > 0)) return v("Informe a altura escavada H (m).");
if (x === "diafragma") { if (!(A >= 0.2)) return v("Informe a espessura da parede diafragma (cm)."); }
else {
if (!(B >= 0.2)) return v("Informe o diâmetro da estaca (cm).");
if (!(C > 0)) return v("Informe a distância entre eixos das estacas (cm).");
if (x === "espacadas" && C <= B) return v("Estacas espaçadas precisam de distância entre eixos maior que o diâmetro.");
if (x === "justapostas" && C > 1.2 * B) return v("Com a distância entre eixos acima de 1,2 diâmetro as estacas não são justapostas: use \"espaçadas\".");
}
var L = [], M; for (M = 1; M <= Math.min(5, k(u.nNiv, 1)); M++) { var N = k(u["a" + M], NaN); if (!(N > 0 && N < z)) return v("Informe a profundidade do tirante " + M + " (entre o topo e o fundo)."); if (L.length && N <= L[L.length - 1]) return v("Os tirantes precisam estar em ordem, de cima para baixo."); L.push(N); }
if (!(F > 0)) return v("Informe o espaçamento horizontal entre tirantes (m).");
if (!(G >= 0 && G <= 45)) return v("Informe a inclinação dos tirantes (0 a 45°, para baixo).");
if (!(E >= 1)) return v("Informe o fator de segurança do empuxo passivo (≥ 1,0), critério do projetista.");
var O = w.lerCamadas(u.camadas, y); if (y.length) return v(y.join(" "));
var P = O.filter(function (ya, za) { return za === 0 || ya.topo < z; });
if (P.some(function (ya) { return ya.phi < 1 || (ya.c > 0 && ya.phi < 20); })) return v("Há argila acima do fundo: a envoltória de empuxo aparente para argila (Peck) não está implementada. Este cálculo vale só para solos granulares (ou drenados com φ' ≥ 20°).");
var Q = k(u.na, null), R = k(u.naf, null);
if (R == null || R < z) R = z;
if (Q != null && O.some(function (ya) { return ya.gsat == null; })) return v("Há nível d'água: informe o γ saturado de todas as camadas.");
var S = h(), T = w.camadasEm(O), U = Math.max(20, 3 * z), V = w.larguras({ tipo: x, s: C, diam: B });
var W = T.map(function (ya) { return { nome: ya.nome, topo: ya.topo, gamma: ya.gamma, gsat: ya.gsat, c: ya.c, phi: Math.min(ya.phi, d) }; });
var X = S.calcular({ teoria: "rankine", modo: "ativo", cotaTopo: 0, cotaBase: -z, camadas: W, nivelAgua: Q != null ? -Q : null, q: 0, desprezarCoesao: true });
if (!X.ok) return v((X.pendencias || []).join(" "));
var Y = X.Eh, Z = 1.3 * Y, _ = m(z, L, Z);
var $ = 0; P.forEach(function (ya) { $ = Math.max($, Math.max(0.25, Math.pow(Math.tan((45 - ya.phi / 2) * Math.PI / 180), 2))); });
var aa = S.calcular({ teoria: "rankine", modo: "ativo", cotaTopo: 0, cotaBase: -(z + U), camadas: T, nivelAgua: Q != null ? -Q : null, q: D, desprezarCoesao: true });
var ba = S.calcular({ teoria: "rankine", modo: "passivo", cotaTopo: -z, cotaBase: -(z + U), camadas: T, nivelAgua: Q != null ? -R : null, q: 0, desprezarCoesao: !!u.desprezarCoesaoPassivo });
if (!aa.ok) return v((aa.pendencias || []).join(" "));
if (!ba.ok) return v((ba.pendencias || []).join(" "));
var ca = w.funcaoDe(aa, 0), da = w.funcaoDe(ba, z);
function ea(ya) { return Q == null ? 0 : b * (Math.max(0, ya - Q) - Math.max(0, ya - R)); }
var fa = n({
H: z, anc: L, FSp: E, dmax: U,
acima: function (ya) { return (_.p(ya) + $ * D + ea(ya)) * V.acima; },
abaixo: function (ya) { return ca(ya) * V.ativo + ea(ya) * V.agua; },
passivo: function (ya) { return da(ya) * V.passivo(w.camadaNa(O, ya).phi); }
});
if (!fa.ok) return v(fa.motivo);
var ga = g().novo("conttirante"), ha = x === "diafragma" ? 1 : C;
var ia = fa.D, ja = k(u.ficha, null), ka = ja != null && ja > 0 ? ja : Math.ceil(ia * 10 - 1e-9) / 10;
ga.premissa("Tipo", w.TIPOS[x] + (x === "diafragma" ? ", espessura " + l(A * 100, 0) + " cm" : ", Ø" + l(B * 100, 0) + " cm a cada " + l(C * 100, 0) + " cm"), "projetista");
ga.premissa("Tirantes", L.length + " nível(is) a " + L.map(function (ya) { return l(ya) + " m"; }).join(", ") + " · a cada " + l(F) + " m · " + l(G, 0) + "° · " + (J ? "permanentes" : "provisórios"), "projetista");
ga.premissa("Empuxo", "aparente trapezoidal: P = " + l(Y, 1) + " kN/m (Ka ≥ 0,25), PT = 1,3·P, σa = " + l(_.sigma, 1) + " kPa; sobrecarga " + l($, 3) + "·q; passivo ÷ " + l(E), "Caltrans T&S Manual, cap. 8");
ga.premissa("Método", "cargas pela rótula em cada apoio; ficha com FS no passivo; carga do último tirante com a ficha sem FS", "Caltrans, cap. 8 (exemplo 8-2)");
O.forEach(function (ya, za) { ga.premissa("Camada " + (za + 1) + " (" + ya.nome + ")", (za ? "abaixo de " + l(ya.topo) + " m · " : "") + "γ " + l(ya.gamma, 1) + (ya.gsat != null ? " / γsat " + l(ya.gsat, 1) : "") + " kN/m³ · c' " + l(ya.c, 1) + " kPa · φ' " + l(ya.phi, 1) + "°", "sondagem / projetista"); });
if (Q != null) ga.premissa("Água", "atrás a " + l(Q) + " m, na frente a " + l(R) + " m do topo (hidrostática)", "projetista");
ga.ver("Ficha necessária ≤ ficha adotada", ia, ka, "m", { fonte: "Caltrans, cap. 8", obs: "momento em torno do tirante " + L.length + " com o passivo ÷ " + l(E) });
var la = P.reduce(function (ya, za) { return Math.min(ya, za.phi); }, 90), ma = J ? 1.75 : 1.5, na = [];
L.forEach(function (ya, za) {
var Aa = fa.T[za] / ha, Ba = Aa * F / Math.cos(G * Math.PI / 180), Ca = o(z, ya, G, la);
var Da = I != null && I > 0 && H > 0 ? Math.max(3, ma * Ba / (Math.PI * H * I)) : null;
var Ea = Math.max(1, Math.ceil(ma * Ba / (0.9 * 0.9 * K.fpt) - 1e-9));
na.push({ nivel: za + 1, z: ya, Th: Aa, T: Ba, ensaio: ma * Ba, Lf: Ca, Lb: Da, n: Ea, cordoalha: K.nome, As: Ea * K.A });
ga.ver("Tirante " + (za + 1) + ": carga de ensaio ≤ 0,9·fpyk·Ap das cordoalhas", ma * Ba, Ea * 0.9 * 0.9 * K.fpt, "kN", { fonte: "NBR 5629 (citada) e NBR 7483", obs: Ea + " cordoalha(s) CP190 " + K.nome + " · carga de trabalho " + l(Ba, 0) + " kN" });
});
if (I == null || !(I > 0) || !(H > 0)) ga.pendencia("Informe o diâmetro do furo e a resistência de atrito do bulbo (qs, do ensaio ou do laudo): sem eles o comprimento ancorado não é calculado.");
else if (na.some(function (ya) { return ya.Lb > 10; })) ga.aviso("Bulbo com mais de 10 m: a resistência não cresce na mesma proporção. Aumente o diâmetro, reduza o espaçamento ou acrescente um nível.");
ga.aviso("A carga de ensaio usada é " + l(ma) + "·T (NBR 5629, como citada na literatura). Confira na edição vigente e execute os ensaios de recebimento.");
var oa = null;
if (j()) {
var pa = x === "diafragma" ? A : B, qa = -(z + ka), ra = 2 * z + ka + 4, sa = 3 * z + ka + 6;
var ta = j().modelo({ perfil: [-ra, -z, -pa / 2, -z, -pa / 2, 0, sa, 0], camadas: w.camadasEm(O), agua: Q != null ? { modo: "piezo", pts: [-ra, -R, -pa / 2, -R, pa / 2, -Q, sa, -Q] } : { modo: "nenhum" },
sobrecarga: D > 0 ? [{ q: D, x0: pa / 2, x1: sa }] : [], blocos: [{ poly: [[-pa / 2, qa], [pa / 2, qa], [pa / 2, 0], [-pa / 2, 0]], gamma: 25 }], fundo: qa - (z + ka), trinca: j().opcaoTrinca(u.trinca).trinca, trincaAgua: j().opcaoTrinca(u.trinca).trincaAgua });
if (ta.ok) { var ua = j().buscar(ta, "bishop", { fatias: 30, nRaios: 22 }); if (ua.ok) { oa = ua; ga.premissa("Trinca de tração (ruptura global)", j().textoTrinca(u.trinca, ua), "Rankine"); } }
}
var va = k(u.fsGlobal, null);
if (!oa) ga.pendencia("Estabilidade global não calculada para este caso.");
else if (va == null) ga.pendencia("Informe o FS mínimo de estabilidade global. Calculado (Bishop, sem contar os tirantes): " + l(oa.FS) + ".");
else ga.ver("Estabilidade global (Bishop): FS mínimo ≤ FS calculado", va, oa.FS, "", { fonte: u.fonteFS || "Bishop (1955)", obs: "círculos por baixo da ponta, sem contar os tirantes (a favor da segurança)" });
var wa = w.dimensionarSecao(ga, u, { tipo: x, esp: A, diam: B, s: C, Mmais: fa.Mmais, Mmenos: fa.Mmenos, Vmax: fa.Vmax });
if (wa.erro) return v(wa.erro);
if (z + ka > 11.9) ga.aviso("Barras com mais de 12 m: prever emendas (não calculadas aqui).");
ga.pendencia("Estabilidade do bloco de ancoragem (método de Kranz) não verificada: confirme o comprimento livre com ela.");
ga.pendencia("Longarina, placa de apoio, carga vertical dos tirantes na ponta da parede, deslocamentos e fases intermediárias de escavação não são calculados.");
var xa = ga.fechar();
xa.tipo = x; xa.nome = "Cortina atirantada — " + w.TIPOS[x].toLowerCase(); xa.H = z; xa.apoio = "tirantes"; xa.esp = A; xa.diam = B; xa.s = C; xa.q = D; xa.sh = F; xa.incl = G; xa.dfuro = H;
xa.camadas = O; xa.na = Q; xa.naf = R; xa.FSp = E; xa.ficha = { D0: fa.Dsem, necessaria: ia, adotada: ka };
xa.tirantes = na; xa.P = Y; xa.PT = Z; xa.sigma = _.sigma;
xa.esforcos = { T: fa.T, Mmais: fa.Mmais, Mmenos: fa.Mmenos, Vmax: fa.Vmax, unidade: V.unidade, porMetro: ha };
xa.diagrama = fa.diagrama; xa.secao = wa; xa.global = oa ? { FS: oa.FS, circulo: oa.circulo, xa: oa.xa, xb: oa.xb, trinca: oa.trinca || null } : null;
return xa;
}
function q(u, v) {
var w = v > 0 ? v : 3, x = Math.max(1, Math.round(w / u.sh)), y = 0, z = 0;
u.tirantes.forEach(function (A) { var B = A.Lf + (A.Lb || 0); y += B * x; z += A.As * (B + 1) * 7.85e-3 * x; });
return { quantidade: x * u.tirantes.length, furoM: y, acoKg: z, completo: u.tirantes.every(function (A) { return A.Lb != null; }) };
}
function r(u, v, w, x, y) {
var z = v[0] - u[0], A = v[1] - u[1], B = Math.sqrt(z * z + A * A) || 1, C = -A / B * w, D = z / B * w;
return { tipo: "perfil", pontos: [[u[0] + C, u[1] + D], [v[0] + C, v[1] + D], [v[0] - C, v[1] - D], [u[0] - C, u[1] - D]], z0: x - w, z1: x + w, grupo: "pilar", cor: y, opacidade: 1 };
}
function s(u) {
var v = u.tirantes.reduce(function (J, K) { return Math.max(J, (K.Lf + (K.Lb || 3)) * Math.cos(u.incl * Math.PI / 180)); }, 0);
u.ladoSolo = (v + 0.5) * 100;
var w = i().cena(u), x = u.H * 100, y = u.tipo !== "diafragma", z = (y ? u.diam : u.esp) * 100;
var A = w.solidos.filter(function (J) { return J.grupo === "concreto"; }), B = Infinity, C = -Infinity;
A.forEach(function (J) { if (J.tipo === "cilindro") { B = Math.min(B, J.cz - J.r); C = Math.max(C, J.cz + J.r); } else { B = Math.min(B, J.z0); C = Math.max(C, J.z1); } });
var D = u.sh * 100, E = Math.max(1, Math.floor((C - B) / D + 1e-6)), F, G, H = Math.cos(u.incl * Math.PI / 180), I = Math.sin(u.incl * Math.PI / 180);
u.tirantes.forEach(function (J) {
var K = -J.z * 100, L = J.Lf * 100, M = (J.Lb || 3) * 100;
for (F = 0; F < E; F++) {
var N = (B + C) / 2 + (F - (E - 1) / 2) * D, O = [z / 2 + 20, K + 20 * I / H, N];
var P = [z / 2 - L * H, K - L * I, N], Q = [P[0] - M * H, P[1] - M * I, N];
w.solidos.push(r(O, P, 6, N, "#33404d")); w.solidos.push(r(P, Q, 18, N, "#7a4e2d"));
w.solidos.push({ tipo: "perfil", pontos: [[z / 2, K - 12], [z / 2 + 8, K - 12], [z / 2 + 8, K + 12], [z / 2, K + 12]], z0: N - 12, z1: N + 12, grupo: "pilar", cor: "#55606b", opacidade: 1 });
}
w.rotulos.push({ x: z / 2 + 80, y: K, z: (B + C) / 2, texto: "T" + J.nivel + " " + l(J.T, 0) + " kN" });
});
w.alturaPeca = x + u.ficha.adotada * 100;
return w;
}
var t = { VERSAO: 1, CORDOALHAS: e, aparente: m, resolver: n, livre: o, calcular: p, quantTirantes: q, cena: s };
a.ContTirante = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
