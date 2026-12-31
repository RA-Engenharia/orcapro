/*RA:601abc0cafd7d8592550ea4a00e0569b:d68c243d1be4716e5c108f19cdeaa571*/
(function (a) {
"use strict";
var b = 98.0665, c = 9.81;
function d(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) { return null; } } return null; }
function e() { return d("NativCalc", "./nativcalc.js"); }
function f(v, w) { if (v == null || v === "") return w; var x = Number(String(v).replace(",", ".")); return isFinite(x) ? x : w; }
function g(v, w) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(w == null ? 2 : w).replace(".", ","); }
function h(v, w) {
var x = v / 2, y = w - x;
return { B: v, H: w, r: x, parede: y, area: v * y + Math.PI * x * x / 2, arco: Math.PI * x, perimetro: Math.PI * x + 2 * y, r0: Math.sqrt((v * y + Math.PI * x * x / 2) / Math.PI) };
}
function i(v) {
var w = [[0.01, "excepcionalmente ruim"], [0.1, "extremamente ruim"], [1, "muito ruim"], [4, "ruim"], [10, "regular"], [40, "bom"], [100, "muito bom"], [400, "extremamente bom"]], x;
for (x = 0; x < w.length; x++) if (v < w[x][0]) return w[x][1];
return "excepcionalmente bom";
}
function j(v, w) {
var x = v.r0 * (1 + v.nu) / v.E * (v.p0 - w);
if (w >= v.pcr) return { u: x, rp: v.r0, plastico: false };
var y = v.r0 * Math.pow(2 * (v.p0 * (v.k - 1) + v.scm) / ((1 + v.k) * ((v.k - 1) * w + v.scm)), 1 / (v.k - 1));
var z = v.r0 * (1 + v.nu) / v.E * (2 * (1 - v.nu) * (v.p0 - v.pcr) * Math.pow(y / v.r0, 2) - (1 - 2 * v.nu) * (v.p0 - w));
return { u: z, rp: y, plastico: true };
}
function k(v, w, x, y, z, A) {
var B = z * Math.PI / 180, C = (1 + Math.sin(B)) / (1 - Math.sin(B)), D = 2 * y * Math.cos(B) / (1 - Math.sin(B));
return { p0: v, E: w, nu: x, c: y, phi: z, r0: A, k: C, scm: D, pcr: Math.max(0, (2 * v - D) / (1 + C)) };
}
function l(v, w, x, y, z) {
var A = v - w;
return { K: x * (v * v - A * A) / ((1 + y) * ((1 - 2 * y) * v * v + A * A)), pmax: z / 2 * (1 - A * A / (v * v)) };
}
function m(v, w, x) {
var y = function (D) { return j(v, D).u - x - D * v.r0 / w; };
if (y(0) <= 0) return 0;
var z = 0, A = v.p0, B, C;
for (B = 0; B < 80; B++) { C = (z + A) / 2; if (y(C) > 0) z = C; else A = C; }
return (z + A) / 2;
}
function n(v, w, x, y, z, A) {
var B = A * Math.PI / 180, C = v / 2 + w * Math.tan(Math.PI / 4 - B / 2), D = Math.tan(B);
var E = D > 1e-6 ? (C * y - z) / D * (1 - Math.exp(-D * x / C)) : (y - z / C) * x;
return { B1: C, sv: Math.max(0, E), total: y * x };
}
function o(v) {
v = v || {};
var w = function (Ha) { return { ok: false, motivo: Ha }; };
if (!e()) return w("módulos de cálculo não carregados");
var x = v.metodo === "cc" ? "cc" : "q", y = f(v.B, NaN), z = f(v.H, NaN);
if (!(y >= 1.5 && y <= 30)) return w("Informe o vão (largura) do túnel, de 1,5 a 30 m.");
if (!(z >= y / 2 && z <= 30)) return w("Informe a altura total da seção (pelo menos metade do vão: o teto é em semicírculo).");
var A = h(y, z), B = f(v.tProj, 0) / 100, C = f(v.fck, 30), D = f(v.Ec, 25) * 1e6, E = f(v.tBarra, 0), F = f(v.sBarra, 0), G = f(v.FSmin, 1.5);
var H = Math.max(0, f(v.hAgua, 0)), I = c * H, J = B > 0 && B < A.r0, K = E > 0 && F > 0;
if (B >= A.r0) return w("Espessura de concreto projetado maior que o raio do túnel.");
var L = e().novo("tunel");
L.premissa("Seção", "ferradura com vão de " + g(y) + " m e altura de " + g(z) + " m: área " + g(A.area) + " m², raio do círculo equivalente " + g(A.r0) + " m", "projetista");
var M = J ? l(A.r0, B, D, 0.2, C * 1000) : null, N = K ? E / (F * F) : 0, O = (M ? M.pmax : 0) + N;
var P = null, Q = null, R = null, S = null, T = null;
if (x === "q") {
var U = f(v.RQD, NaN), V = f(v.Jn, NaN), W = f(v.Jr, NaN), X = f(v.Ja, NaN), Y = f(v.Jw, NaN), Z = f(v.SRF, NaN), _ = f(v.ESR, NaN);
if (!(U >= 0 && U <= 100 && V > 0 && W > 0 && X > 0 && Y > 0 && Z > 0)) return w("Informe RQD (0 a 100), Jn, Jr, Ja, Jw e SRF do levantamento geológico.");
if (!(_ > 0)) return w("Escolha o uso do túnel (ESR).");
var $ = Math.max(10, U), aa = v.local === "intersecao" ? 3 : v.local === "emboque" ? 2 : 1, ba = V * aa;
var ca = $ / ba * W / X * Y / Z, da = ca > 10 ? 5 * ca : ca >= 0.1 ? 2.5 * ca : ca;
var ea = 2 * Math.sqrt(ba) * Math.pow(ca, -1 / 3) / (3 * W) * b, fa = 2 * Math.sqrt(ba) * Math.pow(da, -1 / 3) / (3 * W) * b;
var ga = 2 * _ * Math.pow(ca, 0.4);
T = { teto: 2 + 0.15 * y / _, parede: 2 + 0.15 * z / _ };
P = { Q: ca, classe: i(ca), Qparede: da, pTeto: ea, pParede: fa, De: y / _, ESR: _, vaoMax: ga, RQD: $, Jn: ba, semSuporte: y <= ga };
S = ea + I;
L.premissa("Maciço (Q)", "RQD " + g($, 0) + ", Jn " + g(ba, 1) + (aa > 1 ? " (já multiplicado por " + aa + ")" : "") + ", Jr " + g(W, 1) + ", Ja " + g(X, 1) + ", Jw " + g(Y, 2) + ", SRF " + g(Z, 1) + " → Q = " + g(ca, ca < 1 ? 3 : 2) + " (" + P.classe + ")", "levantamento geológico informado");
L.premissa("ESR", g(_, 1) + " (vão equivalente " + g(P.De, 2) + " m)", "Barton, Lien e Lunde; IS 13365-2");
if (U < 10) L.aviso("RQD abaixo de 10 entra na conta como 10, como manda o método.");
L.ver("Vão dentro do limite sem suporte (2·ESR·Q^0,4)", y, ga, "m", { soAviso: true, fonte: "Barton et al.", obs: y <= ga ? "o método admite não ter suporte sistemático" : "o vão pede suporte" });
L.pendencia("Categoria de suporte (tipo e malha por zona): consulte o gráfico do sistema Q, que é gráfico e não é reproduzido aqui.");
} else {
var ha = f(v.cobertura, NaN), ia = f(v.gama, NaN), ja = f(v.E, NaN) * 1000, ka = f(v.nu, 0.3), la = f(v.c, NaN), ma = f(v.phi, NaN), na = f(v.frac, 0.5);
if (!(ha > 0)) return w("Informe a cobertura de terreno acima do teto (m).");
if (!(ia > 10 && ja > 0 && la >= 0 && ma > 0 && ma < 55)) return w("Informe peso específico, módulo E, coesão e atrito do terreno.");
if (!(ka > 0 && ka < 0.5 && na >= 0 && na < 1)) return w("Poisson entre 0 e 0,5 e fração de convergência entre 0 e 1.");
var oa = Math.max(la, 1), pa = ia * (ha + z / 2), qa = k(pa, ja, ka, oa, ma, A.r0), ra = j(qa, 0);
if (la < 1) L.aviso("Coesão abaixo de 1 kPa: a convergência é calculada com 1 kPa (sem coesão a escavação não fica aberta) e o terreno pode desabar antes do suporte. Trate a frente antes de escavar.");
var sa = na * ra.u, ta = J ? m(qa, M.K, sa) : null;
var ua = ta != null ? j(qa, ta) : null, va = [], wa;
for (wa = 0; wa <= 40; wa++) { var xa = pa * wa / 40; va.push([j(qa, xa).u, xa]); }
Q = { p0: pa, m: qa, pcr: qa.pcr, scm: qa.scm, livre: ra, u0: sa, frac: na, peq: ta, eq: ua, K: M ? M.K : null, curva: va, defLivre: ra.u / A.r0 * 100, defEq: ua ? ua.u / A.r0 * 100 : null, cobertura: ha };
R = n(y, z, ha, ia, la, ma);
var ya = ua && ua.plastico ? Math.min(ia * (ua.rp - A.r0), R.sv) : 0, za = ra.rp - A.r0 >= ha;
if (za && ta != null) ya = R.sv;
Q.solto = ya;
S = ta != null ? Math.max(ta, ya) + I : (R.sv + I);
if (ta != null) L.premissa("Carga no suporte", "equilíbrio " + g(ta, 0) + " kPa; peso do terreno rompido sobre o teto " + g(ya, 0) + " kPa (γ × espessura da zona plástica, até o arqueamento de Terzaghi, " + g(R.sv, 0) + " kPa): vale o maior", "convergência-confinamento e Terzaghi");
if (za) L.aviso("Sem suporte, a zona rompida chegaria à superfície: a solução de convergência não vale sozinha e a carga mínima usada é a de Terzaghi.");
L.premissa("Terreno", "cobertura " + g(ha, 1) + " m, γ " + g(ia, 1) + " kN/m³, E " + g(ja / 1000, 0) + " MPa, ν " + g(ka) + ", c " + g(la, 0) + " kPa, φ " + g(ma, 0) + "°", "sondagem e ensaios informados");
L.premissa("Estado de tensão", "p0 = γ × profundidade do eixo = " + g(pa, 0) + " kPa, igual em todas as direções", "hipótese da solução (K0 = 1)");
L.premissa("Momento do suporte", g(na * 100, 0) + " % da convergência livre já ocorreu quando o anel fica pronto", "projetista (depende da distância à frente)");
if (Q.defLivre > 1) L.aviso("Sem suporte a parede fecharia " + g(Q.defLivre, 1) + " % do raio: acima de 1 % o terreno pede atenção à frente e ao momento do suporte.");
if (!J) L.pendencia("Sem concreto projetado informado: a carga usada é a de arqueamento de Terzaghi.");
if (ha < 2 * y) L.aviso("Cobertura menor que 2 vãos: a solução circular em tensão uniforme perde precisão; compare com a carga de Terzaghi e avalie o recalque na superfície.");
L.pendencia("Estabilidade da frente de escavação e recalque na superfície não calculados.");
}
if (J) L.premissa("Concreto projetado", g(B * 100, 0) + " cm, fck " + g(C, 0) + " MPa, E " + g(D / 1e6, 0) + " GPa: resiste até " + g(M.pmax, 0) + " kPa como anel", "solução de Lamé; a ferradura aberta embaixo resiste menos que o anel fechado");
if (K) L.premissa("Tirantes", g(E, 0) + " kN a cada " + g(F, 2) + " × " + g(F, 2) + " m: " + g(N, 0) + " kPa", "projetista / fabricante");
if (I > 0) L.premissa("Água", g(H, 1) + " m de coluna sobre o eixo, somada à pressão no suporte (" + g(I, 0) + " kPa): revestimento sem drenagem", "projetista");
if (O > 0) {
L.ver("Pressão no suporte × segurança ≤ capacidade do suporte", S * G, O, "kPa", { fonte: "fator de segurança " + g(G, 1), obs: "pressão " + g(S, 0) + " kPa; capacidade " + g(O, 0) + " kPa" + (J && K ? " (anel + tirantes, admitindo que trabalham juntos)" : "") });
} else if (!(P && P.semSuporte)) L.pendencia("Informe o suporte (concreto projetado e tirantes) para conferir a capacidade.");
if (K && F > 3) L.aviso("Malha de tirantes acima de 3 m não segura blocos entre os pontos: reveja o espaçamento.");
var Aa = f(v.sobre, 10) / 100, Ba = f(v.reflexao, 15) / 100, Ca = f(v.lBarra, null) || (T ? T.teto : null);
var Da = K ? A.perimetro / F / F : 0;
var Ea = { escavacao: A.area * (1 + Aa), projetado: A.perimetro * B * (1 + Ba), tirantes: Da, metros: Ca ? Da * Ca : null, comprimento: Ca };
var Fa = f(v.extensao, null);
var Ga = L.fechar();
Ga.nome = "Túnel em ferradura"; Ga.metodo = x; Ga.geo = A; Ga.q = P; Ga.cc = Q; Ga.terzaghi = R; Ga.Ltir = T; Ga.quant = Ea; Ga.extensao = Fa;
Ga.suporte = { t: B, anel: M, pTir: N, pmax: O, demanda: S, FS: O > 0 && S > 0 ? O / S : null, s: F, Tb: E, temAnel: J, temTir: K, pw: I };
return Ga;
}
function p(v, w, x) {
var y = v.r + w, z = [], A, B;
z.push([y, 0]);
for (A = 0; A <= x; A++) { B = Math.PI * A / x; z.push([y * Math.cos(B), v.parede + y * Math.sin(B)]); }
z.push([-y, 0]);
return z;
}
function q(v) {
var w = v.geo, x = { r: w.r * 100, parede: w.parede * 100 }, y = v.suporte.t * 100, z = [], A = [], B = 600, C = 18, D;
var E = v.suporte.temTir ? (v.quant.comprimento || 2.5) * 100 + 40 : 0;
var F = x.r + Math.max(150, x.r * 0.8, E), G = x.parede + x.r + Math.max(120, x.r * 0.6, E);
function H(ca, da, ea, fa, ga, ha) { z.push({ tipo: "perfil", pontos: ca, z0: fa == null ? -B / 2 : fa, z1: ga == null ? B / 2 : ga, grupo: ea || "solo", cor: da, opacidade: ha == null ? 1 : ha }); }
var I = p(x, 0, C), J = p(x, -y, C);
var K = v.metodo === "q" ? "#8f8a82" : "#a57f55";
H([[-F, -80], [F, -80], [F, 0], [-F, 0]], K, "solo", null, null, 0.85);
function L(ca) { var da = ca[0], ea = ca[1]; if (ea >= G - 1e-6) return [da, G]; if (ea <= x.parede) return [da >= 0 ? F : -F, ea]; var fa = da, ga = ea - x.parede, ha = Math.min(fa ? F / Math.abs(fa) : 1e9, (G - x.parede) / Math.max(1e-9, ga)); return [fa * ha, x.parede + ga * ha]; }
for (D = 0; D < I.length - 1; D++) {
var M = I[D], N = I[D + 1], O = L(M), P = L(N), Q = [M, O];
if (Math.abs(Math.abs(O[0]) - F) < 1e-6 && Math.abs(P[1] - G) < 1e-6 && Math.abs(Math.abs(P[0]) - F) > 1e-6) Q.push([O[0], G]);
if (Math.abs(O[1] - G) < 1e-6 && Math.abs(Math.abs(P[0]) - F) < 1e-6 && Math.abs(O[0] - P[0]) > 1e-6) Q.push([P[0], G]);
Q.push(P, N);
H(Q, K, "solo", -B / 2, B / 2, 0.45);
if (y > 0) H([M, N, J[D + 1], J[D]], "#b9bcc0", "concreto");
}
if (v.suporte.temTir) {
var R = (v.quant.comprimento || 2.5) * 100, S = v.suporte.s * 100, T = Math.PI * x.r + 2 * x.parede, U = Math.max(1, Math.round(T / S)), V, W;
for (V = -B / 2 + S / 2; V < B / 2; V += S) for (W = 0; W < U; W++) {
var X = (W + 0.5) * T / U, Y, Z, _;
if (X < x.parede) { Y = [x.r, X]; Z = 1; _ = 0; }
else if (X > x.parede + Math.PI * x.r) { Y = [-x.r, T - X]; Z = -1; _ = 0; }
else { var $ = (X - x.parede) / x.r; Z = Math.cos($); _ = Math.sin($); Y = [x.r * Z, x.parede + x.r * _]; }
var aa = [Y[0] - Z * (y + 8), Y[1] - _ * (y + 8)], ba = [Y[0] + Z * R, Y[1] + _ * R];
H([[aa[0] - _ * 2.5, aa[1] + Z * 2.5], [aa[0] + _ * 2.5, aa[1] - Z * 2.5], [ba[0] + _ * 2.5, ba[1] - Z * 2.5], [ba[0] - _ * 2.5, ba[1] + Z * 2.5]], "#c0392b", "pilar", V - 2.5, V + 2.5);
}
}
A.push({ x: 0, y: G + 30, z: 0, texto: g(w.B, 1) + " × " + g(w.H, 1) + " m" });
return { solidos: z, barras: [], cargas: [], rotulos: A, alturaPeca: G };
}
function r(v) {
var w = v.geo, x = v.suporte.t, y = v.suporte.temTir ? (v.quant.comprimento || 2.5) : 0, z = 640, A = 380, B = [];
var C = Math.min((z - 40) / (w.B + 2 * y + 1), (A - 80) / (w.H + y + 0.5)), D = function (O) { return z / 2 + O * C; }, E = function (O) { return A - 40 - O * C; };
function F(O) { return O.map(function (P) { return D(P[0]).toFixed(1) + "," + E(P[1]).toFixed(1); }).join(" "); }
B.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + z + " " + A + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
B.push('<polygon points="' + F(p(w, 0, 36)) + '" fill="#b9bcc0" stroke="#5c6066"/>');
B.push('<polygon points="' + F(p(w, -x, 36)) + '" fill="#ffffff" stroke="#5c6066"/>');
if (y) {
var G = w.perimetro, H = Math.max(1, Math.round(G / v.suporte.s)), I;
for (I = 0; I < H; I++) {
var J = (I + 0.5) * G / H, K, L, M;
if (J < w.parede) { K = [w.r, J]; L = 1; M = 0; } else if (J > w.parede + Math.PI * w.r) { K = [-w.r, G - J]; L = -1; M = 0; }
else { var N = (J - w.parede) / w.r; L = Math.cos(N); M = Math.sin(N); K = [w.r * L, w.parede + w.r * M]; }
B.push('<line x1="' + D(K[0] - L * x).toFixed(1) + '" y1="' + E(K[1] - M * x).toFixed(1) + '" x2="' + D(K[0] + L * y).toFixed(1) + '" y2="' + E(K[1] + M * y).toFixed(1) + '" stroke="#c0392b" stroke-width="2"/>');
}
}
B.push('<text x="' + z / 2 + '" y="' + (A - 22) + '" text-anchor="middle">vão ' + g(w.B, 2) + " m · altura " + g(w.H, 2) + " m · área " + g(w.area, 1) + " m²</text>");
B.push('<text x="' + z / 2 + '" y="' + (A - 7) + '" text-anchor="middle">' + (x > 0 ? "concreto projetado " + g(x * 100, 0) + " cm" : "sem concreto projetado") + (y ? " · tirantes de " + g(y, 1) + " m a cada " + g(v.suporte.s, 2) + " m" : "") + "</text></svg>");
return B.join("");
}
function s(v) {
var w = v.cc, x = 640, y = 300, z = [], A = w.livre.u * 1.08 || 1e-3, B = w.p0;
var C = function (G) { return 60 + (x - 80) * G / A; }, D = function (G) { return y - 40 - (y - 60) * G / B; };
z.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + x + " " + y + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
z.push('<path d="M60 20 V' + (y - 40) + " H" + (x - 20) + '" fill="none" stroke="#1d2733"/>');
z.push('<polyline fill="none" stroke="#8a5a2b" stroke-width="2" points="' + w.curva.map(function (G) { return C(G[0]).toFixed(1) + "," + D(G[1]).toFixed(1); }).join(" ") + '"/>');
if (w.K && w.peq != null) {
var E = Math.min(B, v.suporte.anel.pmax), F = w.u0 + E * v.geo.r0 / w.K;
z.push('<line x1="' + C(w.u0).toFixed(1) + '" y1="' + D(0).toFixed(1) + '" x2="' + C(Math.min(A, F)).toFixed(1) + '" y2="' + D(Math.min(A, F) === F ? E : (A - w.u0) * w.K / v.geo.r0).toFixed(1) + '" stroke="#2c6fbb" stroke-width="2"/>');
z.push('<circle cx="' + C(w.eq.u).toFixed(1) + '" cy="' + D(w.peq).toFixed(1) + '" r="4" fill="#c0392b"/>');
z.push('<text x="' + (C(w.eq.u) + 8).toFixed(1) + '" y="' + (D(w.peq) - 6).toFixed(1) + '">equilíbrio: ' + g(w.peq, 0) + " kPa, " + g(w.eq.u * 1000, 0) + " mm</text>");
}
z.push('<text x="66" y="28">pressão (kPa), p0 = ' + g(B, 0) + "</text>");
z.push('<text x="' + (x - 20) + '" y="' + (y - 22) + '" text-anchor="end">deslocamento da parede (mm), até ' + g(A * 1000, 0) + "</text>");
z.push('<text x="60" y="' + (y - 6) + '">marrom: terreno · azul: concreto projetado · vermelho: equilíbrio</text></svg>');
return z.join("");
}
function t(v) {
var w = [{ titulo: "Seção e suporte", svg: r(v) }];
if (v.cc) w.push({ titulo: "Convergência-confinamento", svg: s(v) });
return w;
}
var u = { VERSAO: 1, calcular: o, geometria: h, classeQ: i, macico: k, reacao: j, anel: l, equilibrio: m, terzaghi: n, cena: q, figuras: t };
a.Tunel = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
