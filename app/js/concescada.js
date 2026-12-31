/*RA:c07fbf81d1070db6f10901cd1d1e4984:3c900591976c19f4370b9bd8211a53cb*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e(r, s) { var t = b("ConcDadosCalc", "./concdadoscalc.js"); return t ? t.v(r, s) : s; }
function f(r, s) { if (r == null || r === "") return s; var t = Number(String(r).replace(",", ".")); return isFinite(t) ? t : s; }
function g(r, s) { return (Math.round(r * Math.pow(10, s)) / Math.pow(10, s)).toFixed(s).replace(".", ","); }
var h = Math.PI, i = [6.3, 8, 10, 12.5];
function j(r) { return h * r * r / 400; }
var k = 1.4;
function l(r, s) {
var t = 0, u = 0, v;
for (v = 0; v < s.length; v++) { var w = s[v], x = w.p * (w.x1 - w.x0); u += x; t += x * (r - (w.x0 + w.x1) / 2) / r; }
var y = t, z = 0, A = 0, B = 0, C = 0;
for (v = 0; v < s.length; v++) {
var D = s[v], E = D.x1 - D.x0;
if (y > 0 && y - D.p * E <= 0) { var F = y / D.p, G = z + y * F - D.p * F * F / 2; if (G > A) { A = G; B = C + F; } }
z += y * E - D.p * E * E / 2; y -= D.p * E; C = D.x1;
if (z > A) { A = z; B = C; }
}
return { Ra: t, Rb: u - t, Mmax: A, x: B };
}
function m(r, s, t) {
var u, v = null;
for (u = 0; u < i.length; u++) {
var w = i[u]; if (w > 10 * s / 8 + 1e-9) break;
var x = Math.min(t, Math.floor(100 * j(w) / r * 2) / 2);
v = { phi: w, s: x, As: 100 * j(w) / x };
if (x >= 7) return v;
}
return v && v.s >= 5 ? v : null;
}
function n(r, s, t, u) {
var v = e("lajeVrd1TauCoef", 0.25) * r.fctd, w = Math.max(1, e("lajeVrd1KBase", 1.6) - t / 100), x = Math.min(e("lajeVrd1Rho1Max", 0.02), u / (s * t));
return v * w * (e("lajeVrd1Coef1", 1.2) + e("lajeVrd1Coef2", 40) * x) * s * t;
}
function o(r) { return r.tipo === "degraus"; }
function p(r) {
var s = c(), t = d(); r = r || {};
var u = r.tipo === "transversal" || r.tipo === "degraus" ? r.tipo : "longitudinal";
var v = f(r.e, 0), w = f(r.p, 0), x = Math.round(f(r.n, 0)), y = Math.max(0, f(r.a, 0)), z = Math.max(0, f(r.b, 0)), A = f(r.largura, 0), B = f(r.h, 0), C = f(r.cob, 2.5), D = f(r.fck, 25), E = f(r.apoio, 0) || 14;
var F = f(r.rev, 1), G = Math.max(0, f(r.mureta, 0)), H = r.uso === "comum", I = e(H ? "sobrecargaEscadaComumKNm2" : "sobrecargaEscadaUnidadeKNm2", H ? 3 : 2.5);
if (!(v > 0 && w > 0)) return s.invalido("escada", "Informe o espelho e o piso do degrau.");
if (!(A > 0)) return s.invalido("escada", "Informe a largura da escada.");
if (!(B > 0)) return s.invalido("escada", u === "degraus" ? "Informe a espessura do degrau." : "Informe a espessura da laje.");
if (u === "longitudinal" && !(x >= 2)) return s.invalido("escada", "Informe quantos espelhos tem o lance.");
if (!(D >= 20 && D <= 50)) return s.invalido("escada", "fck fora do intervalo do motor (C20 a C50).");
var J = t.material(D); if (!J.ok) return s.invalido("escada", J.motivo);
if (!o(r) && !(E >= 8 && E <= 100)) return s.invalido("escada", "Largura do apoio fora do que faz sentido (8 a 100 cm).");
var K = B - C - 0.5; if (!(K >= 3)) return s.invalido("escada", "Espessura pequena demais para o cobrimento.");
var L = w / Math.sqrt(w * w + v * v), M = u === "degraus";
var N = M && B < e("lajeGammaNBalancoHMinimoUnitarioCm", 19) ? e("lajeGammaNBalancoA", 1.95) - e("lajeGammaNBalancoB", 0.05) * B : 1;
var O = e("psi_resid_2", 0.3), P = 25 * (B / L + v / 2) / 100 + F, Q = 25 * B / 100 + F;
var R = s.novo("escada");
R.norma("ABNT NBR 6120:2019 (Tabela 10)"); R.norma("ABNT NBR 6118 (13.2.4, 17, 19)");
R.premissa("Sobrecarga de uso", g(I, 1) + " kN/m² (escada " + (H ? "de uso comum" : "dentro de unidade") + ")", "NBR 6120, Tabela 10");
R.pendencia("Sobrecarga só de escada residencial (privativa ou comum). Outro uso (público, comercial, escola, saída de emergência) pede carga maior: não usar este cálculo.");
R.premissa("Revestimento", g(F, 2) + " kN/m²", f(r.rev, null) == null ? "adotado" : "projetista");
R.premissa("Materiais", "C" + D + ", CA-50, cobrimento " + g(C, 1) + " cm", "projetista");
R.premissa("Altura útil d", g(K, 1) + " cm (h − cobrimento − 0,5)", "adotado");
var S = { tipo: u, e: v, p: w, n: x, a: y, b: z, largura: A, h: B, d: K, cob: C, fck: D, apoio: E, cos: L, q: I, rev: F, mureta: G, gn: N };
var T, U, V, W, X;
if (u === "longitudinal") {
var Y = (x - 1) * w, Z = y + Y + z, _ = G / (A / 100);
var $ = function (Ja) { var Ka = []; if (y > 0) Ka.push({ x0: 0, x1: y / 100, p: Ja(Q) }); Ka.push({ x0: y / 100, x1: (y + Y) / 100, p: Ja(P) }); if (z > 0) Ka.push({ x0: (y + Y) / 100, x1: Z / 100, p: Ja(Q) }); return Ka; };
var aa = $(function (Ja) { return Ja + _ + I; }), ba = $(function (Ja) { return k * (Ja + _ + I); });
var ca = l(Z / 100, ba), da = l(Z / 100, $(function (Ja) { return Ja + _ + O * I; }));
T = ca.Mmax; U = Math.max(ca.Ra, ca.Rb) ; V = 100; W = Z; X = 8 * da.Mmax / Math.pow(Z / 100, 2);
var ea = l(Z / 100, aa);
S.L = Z; S.L1 = Y; S.trechos = aa; S.xM = ca.x * 100; S.Ra = ea.Ra; S.Rb = ea.Rb; S.Mqp = da.Mmax;
R.premissa("Esquema", "viga inclinada biapoiada, vão horizontal " + g(Z / 100, 2) + " m, faixa de 1 m", "apostila de Machado (EPUSP/IPT)");
} else if (u === "transversal") {
var fa = f(r.vao, 0) || A, ga = (P + I) * L, ha = G;
T = k * ga * Math.pow(fa / 100, 2) / 8; U = k * ga * fa / 200; V = 100; W = fa; X = (P + O * I) * L;
S.L = fa; S.Ra = S.Rb = ga * fa / 200; S.Mqp = X * Math.pow(fa / 100, 2) / 8; S.pk = ga;
R.premissa("Esquema", "faixa de 1 m (medida na rampa) biapoiada na largura, vão " + g(fa / 100, 2) + " m; a colaboração dos degraus é desprezada", "apostila de Machado (EPUSP/IPT)");
if (ha > 0) R.pendencia("Mureta em escada armada na largura: ela descarrega direto na viga ou parede do lado — some lá, não na laje.");
} else {
var ia = A / 100, ja = 25 * w / 100 * B / 100 + F * w / 100, ka = I * w / 100, la = 2.5;
var ma = (ja + ka) * ia * ia / 2, na = ja * ia * ia / 2 + la * ia, oa = na > ma;
T = N * k * Math.max(ma, na); U = N * k * (oa ? ja * ia + la : (ja + ka) * ia); V = w; W = A; X = ja + O * ka;
S.L = A; S.gk = ja; S.qk = ka; S.P = la; S.ponta = oa; S.Mqp = X * ia * ia / 2; S.Ra = oa ? ja * ia + la : (ja + ka) * ia;
R.premissa("Esquema", "cada degrau é um balanço de " + g(ia, 2) + " m com seção " + g(w, 0) + " × " + g(B, 0) + " cm", "apostila de Machado (EPUSP/IPT)");
R.premissa("Carga na ponta", "2,5 kN no lugar da sobrecarga distribuída, quando for pior", "apostila de Machado — conferir o item na NBR 6120");
if (N > 1) R.premissa("Coeficiente adicional γn", g(N, 2) + " (balanço com h < 19 cm)", "NBR 6118 13.2.4.1");
if (G > 0) R.pendencia("Mureta ou guarda-corpo pesado em degrau isolado não entra nesta conta.");
R.pendencia("A viga ou parede que engasta os degraus recebe torção e tem de ser calculada à parte; a armadura de cada degrau precisa de ancoragem dentro dela.");
}
S.M = T; S.V = U; S.bw = V;
var pa = e(M ? "lajeEspessuraMinBalancoCm" : "lajeEspessuraMinPisoCm", M ? 10 : 8);
R.ver("Espessura mínima", pa, B, "cm", { norma: "NBR 6118", item: "13.2.4.1" });
var qa = { bw: V, h: B, d: K, dl: C + 0.5 }, ra = t.flexao(qa, T * 100, J), sa = t.asMin(qa, J), ta = null, ua = 0;
if (!ra.ok || ra.dupla) R.ver("Flexão sem armadura de compressão (x/d ≤ 0,45)", T, 0, "kN·m", { norma: "NBR 6118", item: "14.6.4.3", obs: "aumente a espessura" });
else {
ua = Math.max(ra.As, sa.As); S.AsCalc = ra.As; S.AsMin = sa.As; S.As = ua; S.x = ra.x;
R.ver("Ductilidade x/d", ra.xd, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3" });
if (M) {
var va, wa = 0, xa;
for (xa = 1; xa < i.length && !wa; xa++) { va = Math.max(2, Math.ceil(ua / j(i[xa]) - 1e-9)); if (va < 2 || (w - 2 * C) / (va - 1) >= 5) wa = i[xa]; }
if (wa) { va = Math.max(2, Math.ceil(ua / j(wa) - 1e-9)); ta = { n: va, phi: wa, As: va * j(wa), face: "superior" }; }
} else {
var ya = m(ua, B, Math.min(e("lajeEspacamentoMaxFracaoH", 2) * B, e("lajeEspacamentoMaxCm", 20)));
if (ya) {
ta = { phi: ya.phi, s: ya.s, As: ya.As, face: "inferior" };
var za = sa.As / (V * B), Aa = Math.max(e("lajeSecundariaFracaoPrincipal", 0.2) * ya.As, e("lajeSecundariaMinCm2m", 0.9), e("lajeSecundariaFracaoRhoMin", 0.5) * za * 100 * B);
var Ba = m(Aa, B, e("lajeEspacamentoMaxSecundariaCm", 33)), Ca = m(sa.As, B, e("lajeEspacamentoMaxCm", 20));
S.distribuicao = Ba ? { phi: Ba.phi, s: Ba.s, As: Ba.As, nec: Aa } : null; S.negativa = Ca ? { phi: Ca.phi, s: Ca.s, As: Ca.As } : null;
}
}
if (!ta) R.ver("As barras cabem na seção", ua, 0, "cm²", { obs: "aumente a espessura" });
S.armadura = ta;
var Da = n(J, V, K, ta ? ta.As : ua);
R.ver("Força cortante sem estribo", U, Da, "kN", { norma: "NBR 6118", item: "19.4.1", obs: "valor de cálculo no eixo do apoio, a favor da segurança" });
S.VRd1 = Da;
if (!M && ta) {
var Ea = 1.5 * U / J.fyd , Fa = t.ancoragemNecessaria(ta.phi, J, Math.min(Ea, ta.As), ta.As, { aderencia: "boa" });
S.entraNoApoio = Fa.lbNec; R.premissa("Largura do apoio (viga ou parede)", g(E, 0) + " cm", f(r.apoio, 0) ? "projetista" : "adotada");
R.ver("Barra de baixo dentro do apoio, desde a face", Fa.lbNec, E - C, "cm", { soAviso: true, norma: "NBR 6118", item: "9.4.2.5", obs: "se não couber, dobrar a ponta para cima dentro do apoio" });
}
var Ga = M ? { tipo: "balanco", p: X / 100, L: W } : { tipo: "biapoiada", p: X / 100 / (u === "longitudinal" ? L : 1), L: W };
var Ha = t.flecha(qa, ta ? ta.As : ua, 0, S.Mqp * 100, J, { caso: Ga, limite: "visual", L: M ? 2 * W : W });
if (Ha.ok) { S.flecha = Ha.at; S.flechaLim = Ha.limite; R.ver("Flecha total (quase permanente, com fluência)", Ha.at, Ha.limite, "cm", { norma: "NBR 6118", item: "Tabela 13.3" }); }
}
var Ia = 2 * v + w;
R.ver("Conforto do degrau: 2 espelhos + piso entre 61 e 65 cm", Ia < 61 ? 61 : Ia, Ia < 61 ? Ia : 65, "cm", { soAviso: true, fonte: "apostila de Machado (regra de Blondel)" });
R.ver("Espelho entre 16 e 19 cm", v < 16 ? 16 : v, v < 16 ? v : 19, "cm", { soAviso: true, fonte: "apostila de Machado" });
R.ver("Piso de pelo menos 28 cm", 28, w, "cm", { soAviso: true, fonte: "apostila de Machado" });
if (u === "longitudinal" && x > 19) R.ver("Lance sem patamar intermediário: até 19 degraus", x, 19, "", { soAviso: true, fonte: "apostila de Machado" });
R.pendencia("Largura, patamares, corrimão e rota de fuga (acessibilidade e incêndio) não são conferidos aqui.");
if (u === "longitudinal" && (y > 0 || z > 0)) R.aviso("Nos encontros do lance com os patamares as barras se cruzam retas, sem dobrar junto da face (empuxo ao vazio): seguir o corte.");
if (!M) R.pendencia("As reações nos apoios (" + g(S.Ra, 1) + " e " + g(S.Rb, 1) + " kN por metro, sem majorar) têm de entrar nas vigas ou paredes.");
S.assinatura = s.assinatura(r); S.gLance = P; S.gPat = Q;
return R.fechar(S);
}
var q = { calcular: p, viga: l, porMetro: m };
a.ConcEscada = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
