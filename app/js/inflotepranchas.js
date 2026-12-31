/*RA:ffa6459a103c015e4138e1624c2597d7:b6ec114321a091c1c3501845aafb3cfa*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("InfLoteRegiao", "./infloteregiao.js"); }
function f(z) { return Array.isArray(z) ? z : []; }
function g(z) { return z == null ? "" : String(z); }
function h(z) { return typeof z === "number" && isFinite(z); }
function i(z) { return h(z) ? String(Math.round(z * 1000) / 1000) : "NaN"; }
function j(z) { return g(z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(z, A) { return z != null && h(Number(z)) ? (Math.round(Number(z) * Math.pow(10, A)) / Math.pow(10, A)).toFixed(A).replace(".", ",") : "—"; }
function l(z) { return (z < 10 ? "0" : "") + z; }
function m() { var z = new Date(); return l(z.getDate()) + "/" + l(z.getMonth() + 1) + "/" + z.getFullYear(); }
var n = "#c00000", o = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 7500, 10000, 15000, 20000];
function p(z) {
var A = Infinity, B = Infinity, C = -Infinity, D = -Infinity;
z.gleba.anel.p.forEach(function (E) { A = Math.min(A, E[0]); C = Math.max(C, E[0]); B = Math.min(B, E[1]); D = Math.max(D, E[1]); });
return { x0: A, z0: B, x1: C, z1: D };
}
function q(z, A, B, C) {
if (C > 0) return C;
var D;
for (D = 0; D < o.length; D++) if ((z.x1 - z.x0) * 1000 / o[D] <= A && (z.z1 - z.z0) * 1000 / o[D] <= B) return o[D];
return o[o.length - 1];
}
function r(z, A, B, C, D, E) {
var F = C * Math.PI / 180, G = Math.cos(F), H = Math.sin(F), I = Infinity, J = -Infinity;
function K(T) { return [T[0] * G + T[1] * H, -T[0] * H + T[1] * G]; }
function L(T) { return [T[0] * G - T[1] * H, T[0] * H + T[1] * G]; }
var M = A.map(function (T) { return T.map(K); });
M.forEach(function (T) { T.forEach(function (U) { J = Math.max(J, U[1]); I = Math.min(I, U[1]); }); });
var N, O = 0;
for (N = Math.ceil(I / B) * B; N <= J && O < 4000; N += B, O++) {
var P = [];
M.forEach(function (T) { var U = T.length, V; for (V = 0; V < U; V++) { var W = T[V], X = T[(V + 1) % U]; if ((W[1] <= N) !== (X[1] <= N)) P.push(W[0] + (N - W[1]) / (X[1] - W[1]) * (X[0] - W[0])); } });
P.sort(function (T, U) { return T - U; });
for (var Q = 0; Q + 1 < P.length; Q += 2) { var R = L([P[Q], N]), S = L([P[Q + 1], N]); if (Math.abs(S[0] - R[0]) + Math.abs(S[1] - R[1]) > 0.4) z.linha(R[0], R[1], S[0], S[1], D || "MET-HACHURA"); }
}
}
function s(z) {
var A = [["MET-PRINCIPAL", "Divisa da gleba"], ["MET-SECUNDARIO", "Quadra e lote"], ["MET-EIXO", "Eixo da rua"], ["MET-OCULTA", "Restrição (leito, domínio, APP, faixa, declividade)"], ["MET-PEND", "Lote abaixo do mínimo"]];
return A;
}
function t(z) {
var A = z.D, B = z.E, C = B.T, D = z.geo, E = z.R, F = D.area, G = z.A_, H = z.G, I = z.opcoes;
var J = 192, K = F.w - J - 6, L = F.h - 22, M = F.x + 2, N = F.y + 20;
var O = p(E), P = q(O, K - 12, L - 12, I.escala), Q = 1000 / P;
var R = M + K / 2 - (O.x0 + O.x1) / 2 * Q, S = N + L / 2 - (O.z0 + O.z1) / 2 * Q;
function T(oa) { return [R + oa[0] * Q, S + oa[1] * Q]; }
var U = [M, N, M + K, N + L];
A.texto(F.x + 4, F.y + 8, "PLANTA GERAL DO LOTEAMENTO " + g(E.def.nome).toUpperCase(), C.titulo, { peso: 0.3 });
A.texto(F.x + 4, F.y + 14, "ESCALA 1:" + P + "   —   ÁREA DA GLEBA " + k(E.gleba.area, 2) + " m²   —   " + E.quadras.length + " QUADRAS   —   " + E.lotes.length + " LOTES", C.escala);
A.ret(M, N, K, L, "MET-TABELA");
E.lotes.filter(function (oa) { return !oa.ok; }).forEach(function (oa) { A.cheio(oa.anel.p.map(T), "#f6d4d4"); });
["leito", "dominio", "app", "faixa", "decl"].forEach(function (oa, pa) {
var qa = f(E.regioes[oa]).filter(function (ra) { return ra.p.length >= 3; });
if (!qa.length) return;
r(A, qa.map(function (ra) { return ra.p.map(T); }), oa === "leito" ? 1.1 : (oa === "dominio" ? 1.9 : (oa === "app" ? 1.6 : (oa === "faixa" ? 2.2 : 2.8))), oa === "leito" ? 90 : (oa === "app" ? 45 : (oa === "faixa" || oa === "dominio" ? -45 : 0)), "MET-HACHURA");
qa.forEach(function (ra) { A.poli(ra.p.map(T), "MET-OCULTA", true); });
});
var V = f(E.regioes.resto).filter(function (oa) { return oa.p.length >= 3; });
if (V.length) r(A, V.map(function (oa) { return oa.p.map(T); }), 3.2, 45, "MET-HACHURA");
E.quadras.forEach(function (oa) { oa.regiao.forEach(function (pa) { A.poli(pa.p.map(T), "MET-PRINCIPAL", true); }); });
E.lotes.forEach(function (oa) { A.poli(oa.anel.p.map(T), oa.ok ? "MET-SECUNDARIO" : "MET-PEND", true); });
E.ruas.forEach(function (oa) { A.poli(oa.pts.map(T), "MET-EIXO", false); });
A.poli(E.gleba.anel.p.map(T), "MET-PRINCIPAL", true, ' stroke-width="0.7"');
f(E.publicas).forEach(function (oa) {
oa.regiao.filter(function (pa) { return H.areaPts(pa.p) > 0; }).forEach(function (pa) {
var qa = T(H.centroide(pa.p)), ra = oa.tipo === "verde" ? "ÁREA VERDE" : "INSTITUCIONAL";
A.poli(pa.p.map(T), "MET-PRINCIPAL", true);
if (G.largTexto(ra, C.nota) < 0.9 * Math.sqrt(Math.max(1, H.areaPts(pa.p)) * Q * Q)) z.rotulos.push(A.textoLivre(qa, ra, C.nota, [qa[0] - 30, qa[1] - 12, qa[0] + 30, qa[1] + 12], { passo: 0.6 }));
});
});
var W = Math.min.apply(null, E.lotes.map(function (oa) { var pa = H.caixa([oa.anel]); return Math.min(pa.x1 - pa.x0, pa.z1 - pa.z0); }).concat([1e9])) * Q;
var X = Math.max(C.minimo, C.nota * 0.8), Y = E.lotes.length && W >= G.largTexto("00", X) + 1.2;
E.quadras.forEach(function (oa) {
var pa = T(oa.centro), qa = "QUADRA " + l(oa.num), ra = C.marca;
var sa = Math.sqrt(oa.area) * Q > G.largTexto(qa, ra) + 4;
if (sa && !Y) z.rotulos.push(A.textoLivre(pa, qa, ra, [pa[0] - 40, pa[1] - 15, pa[0] + 40, pa[1] + 15], { passo: 0.8 }));
else if (!Y) { var ta = "Q" + l(oa.num); if (G.largTexto(ta, C.nota) < Math.sqrt(oa.area) * Q) z.rotulos.push(A.textoLivre(pa, ta, C.nota, [pa[0] - 12, pa[1] - 6, pa[0] + 12, pa[1] + 6], { passo: 0.5 })); }
});
if (Y) {
E.lotes.forEach(function (oa) { var pa = T(H.centroide(oa.anel.p)); A.texto(pa[0], pa[1], l(oa.num), X, { al: "C", meio: true, cor: oa.ok ? null : n }); });
z.avisos.push("Planta geral: números dos lotes na escala 1:" + P + "; nomes de quadra na planta de cada quadra.");
} else z.avisos.push("Planta geral na escala 1:" + P + ": os lotes são pequenos demais para o número — ver as folhas de cada quadra e o quadro de lotes.");
var Z = Math.min.apply(null, E.ruas.map(function (oa) { return oa.largura; }).concat([1e9])) * Q, _ = 0, $ = 0;
E.lotes.forEach(function (oa) {
var pa = z.IL.cadeiasDeFrente(oa.anel, "via", 20).filter(function (Ea) { return Ea.comp >= 1; }).sort(function (Ea, Fa) { return Fa.comp - Ea.comp; })[0];
if (!pa) return;
var qa = k(pa.comp, 2), ra = Math.max(C.minimo, C.nota * 0.8);
if (Z >= 12 && pa.comp * Q >= G.largTexto(qa, ra) + 1) {
var sa = pa.pts[0], ta = pa.pts[pa.pts.length - 1], ua = (sa[0] + ta[0]) / 2, va = (sa[1] + ta[1]) / 2, wa = ta[0] - sa[0], xa = ta[1] - sa[1], ya = Math.sqrt(wa * wa + xa * xa) || 1;
var za = xa / ya, Aa = -wa / ya, Ba = T([ua, va]), Ca = [Ba[0] + za * 2.4, Ba[1] + Aa * 2.4], Da = Math.atan2(xa, wa) * 180 / Math.PI;
if (Da > 90) Da -= 180; if (Da < -90) Da += 180;
A.texto(Ca[0], Ca[1], qa, ra, { al: "C", meio: true, rot: Da }); _++;
} else $++;
});
if ($) z.avisos.push("Planta geral: " + $ + " cota(s) de frente omitidas (não cabem na escala 1:" + P + "): ver as folhas das quadras e o quadro de lotes.");
E.ruas.forEach(function (oa) {
var pa = oa.pts.map(T), qa = 0, ra = 0, sa;
for (sa = 0; sa + 1 < pa.length; sa++) { var ta = Math.sqrt(Math.pow(pa[sa + 1][0] - pa[sa][0], 2) + Math.pow(pa[sa + 1][1] - pa[sa][1], 2)); if (ta > qa) { qa = ta; ra = sa; } }
var ua = g(oa.nome).toUpperCase(), va = C.nota;
if (qa < G.largTexto(ua, va) + 6 || oa.largura * Q < va * 1.4) { z.avisos.push("Planta geral: nome da rua \"" + oa.nome + "\" omitido (rua curta ou estreita demais nesta escala)."); return; }
var wa = pa[ra], xa = pa[ra + 1], ya = Math.atan2(xa[1] - wa[1], xa[0] - wa[0]) * 180 / Math.PI; if (ya > 90) ya -= 180; if (ya < -90) ya += 180;
var za = (wa[0] + xa[0]) / 2, Aa = (wa[1] + xa[1]) / 2;
A.texto(za, Aa - 0.9, ua, va, { al: "C", meio: true, rot: ya });
});
var aa = M + K - 16, ba = N + 18, ca = (+E.norte || 0) * Math.PI / 180, da = -Math.sin(ca), ea = -Math.cos(ca);
A.linha(aa - da * 8, ba - ea * 8, aa + da * 10, ba + ea * 10, "MET-PRINCIPAL"); A.cheio([[aa + da * 10, ba + ea * 10], [aa + da * 4 - ea * 2, ba + ea * 4 + da * 2], [aa + da * 4 + ea * 2, ba + ea * 4 - da * 2]], "#000");
A.texto(aa + da * 14, ba + ea * 14, "N", C.marca, { al: "C", meio: true });
var fa = Math.max(1, Math.round(60 / Q / 10) * 10) || 10, ga = M + 6, ha = N + L - 8;
A.linha(ga, ha, ga + fa * Q, ha, "MET-PRINCIPAL"); A.linha(ga, ha - 1.2, ga, ha + 1.2, "MET-PRINCIPAL"); A.linha(ga + fa * Q, ha - 1.2, ga + fa * Q, ha + 1.2, "MET-PRINCIPAL");
A.texto(ga + fa * Q / 2, ha - 3, fa + " m", C.nota, { al: "C", meio: true });
var ia = F.x + F.w - J + 2, ja = N, ka = E.quadro;
A.texto(ia, ja + 3.4, "QUADRO DE ÁREAS", C.quadro * 0.55, { peso: 0.3 });
var la = ka.linhas.map(function (oa) { return [{ t: oa.nome.replace(/ \(\d+\)$/, "") + (oa.id === "lotes" ? " (" + E.lotes.length + ")" : "") }, k(oa.area, 2), k(oa.pctGleba, 2)]; });
la.push({ total: [{ t: "SOMA DAS PARCELAS" }, k(ka.soma, 2), k(100 * ka.soma / ka.linhas[0].area, 2)] });
var ma = A.tabela(ia, ja + 6, [{ t: "DESCRIÇÃO", w: 98, al: "E" }, { t: ["ÁREA", "(m²)"], w: 50, al: "D" }, { t: ["%", "GLEBA"], w: 36, al: "D" }], la, { fs: C.tabela * 0.82, fsc: C.tabelaCab * 0.8, hl: 5.2 });
var na = ja + 6 + ma.h + 5;
A.texto(ia, na, ka.fecha ? "O QUADRO FECHA COM A GLEBA (dif. " + k(ka.erro, 4) + " m²)" : "O QUADRO NÃO FECHA: dif. " + k(ka.erro, 4) + " m²", C.nota * 0.9, { cor: ka.fecha ? null : n }); na += 5;
A.texto(ia, na, "ÁREA LOTEÁVEL: " + k(ka.areaLoteavel, 2) + " m²", C.nota * 0.9); na += 6;
A.texto(ia, na, "PARÂMETROS DO MUNICÍPIO", C.nota * 0.95, { peso: 0.3 }); na += 4.4;
ka.comparacao.forEach(function (oa) {
var pa = oa.ok === null ? oa.nome + ": informe" : (oa.ok ? oa.nome + ": atende" : oa.nome + ": NÃO ATENDE");
var qa = G.quebrar(pa, C.nota * 0.85, J - 6);
qa.forEach(function (ra) { A.texto(ia, na, ra, C.nota * 0.85, { cor: oa.ok === false ? n : null }); na += 3.6; });
});
na += 3; A.texto(ia, na, "LEGENDA", C.nota * 0.95, { peso: 0.3 }); na += 5;
s(E).forEach(function (oa) { A.linha(ia, na - 1, ia + 12, na - 1, oa[0]); A.texto(ia + 15, na, oa[1], C.nota * 0.85); na += 4.4; });
A.linha(ia, na - 2.4, ia + 12, na + 0.4, "MET-HACHURA"); A.linha(ia, na - 0.4, ia + 12, na + 2.4, "MET-HACHURA"); A.texto(ia + 15, na + 1, "Remanescente de quadra", C.nota * 0.85); na += 5.4;
return { escala: "1:" + P };
}
function u(z) {
var A = z.D, B = z.E.T, C = z.geo, D = z.R, E = z.quadra, F = C.area, G = z.A_, H = z.G, I = z.IL;
var J = F.x + 2, K = F.y + 20, L = F.w - 4, M = F.h - 24;
var N = H.caixa([E.anel]), O = N.x1 - N.x0, P = N.z1 - N.z0;
var Q = { x0: N.x0 - 12, x1: N.x1 + 12, z0: N.z0 - 12, z1: N.z1 + 12 }, R = q(Q, L - 20, M - 20, 0), S = 1000 / R;
var T = J + L / 2 - (N.x0 + N.x1) / 2 * S, U = K + M / 2 - (N.z0 + N.z1) / 2 * S;
function V(da) { return [T + da[0] * S, U + da[1] * S]; }
A.texto(F.x + 4, F.y + 8, "PLANTA DA QUADRA " + l(E.num) + " — " + g(D.def.nome).toUpperCase(), B.titulo, { peso: 0.3 });
A.texto(F.x + 4, F.y + 14, "ESCALA 1:" + R + "   —   ÁREA DA QUADRA " + k(E.area, 2) + " m²   —   " + E.lotes.length + " LOTES   —   REMANESCENTE " + k(E.areaResto, 2) + " m²", B.escala);
A.ret(J, K, L, M, "MET-TABELA");
E.lotes.filter(function (da) { return !da.ok; }).forEach(function (da) { A.cheio(da.anel.p.map(V), "#f6d4d4"); });
var W = E.resto.filter(function (da) { return da.p.length >= 3; });
if (W.length) r(A, W.map(function (da) { return da.p.map(V); }), 3.2, 45, "MET-HACHURA");
E.regiao.forEach(function (da) { A.poli(da.p.map(V), "MET-PRINCIPAL", true); });
E.lotes.forEach(function (da) { A.poli(da.anel.p.map(V), da.ok ? "MET-SECUNDARIO" : "MET-PEND", true); });
var X = Math.max(B.minimo, B.nota * 0.85), Y = 0;
E.lotes.forEach(function (da) {
var ea = V(H.centroide(da.anel.p)), fa = H.caixa([da.anel]), ga = (fa.x1 - fa.x0) * S, ha = (fa.z1 - fa.z0) * S;
var ia = l(da.num), ja = k(da.area, 2) + " m²";
if (ga >= G.largTexto(ia, X) + 1 && ha >= X * 2.6) {
A.texto(ea[0], ea[1] - X * 0.5, ia, X * 1.15, { al: "C", meio: true, cor: da.ok ? null : n });
if (ga >= G.largTexto(ja, X * 0.85) + 1) A.texto(ea[0], ea[1] + X * 0.85, ja, X * 0.85, { al: "C", meio: true, cor: da.ok ? null : n });
else Y++;
} else Y++;
da.anel.p.forEach(function (ka, la) {
if (da.anel.t[la] !== "via") return;
var ma = da.anel.p[(la + 1) % da.anel.p.length], na = ma[0] - ka[0], oa = ma[1] - ka[1], pa = Math.sqrt(na * na + oa * oa); if (pa < 1) return;
var qa = k(pa, 2), ra = X * 0.9;
if (pa * S < G.largTexto(qa, ra) + 1) { Y++; return; }
var sa = V([(ka[0] + ma[0]) / 2, (ka[1] + ma[1]) / 2]), ta = -oa / pa, ua = na / pa, va = Math.atan2(oa, na) * 180 / Math.PI; if (va > 90) va -= 180; if (va < -90) va += 180;
A.texto(sa[0] + ta * (ra * 0.9), sa[1] + ua * (ra * 0.9), qa, ra, { al: "C", meio: true, rot: va });
});
});
if (Y) z.avisos.push("Quadra " + l(E.num) + ": " + Y + " texto(s) omitidos por não caberem na escala 1:" + R + " — ver o quadro de lotes.");
var Z = []; E.regiao.forEach(function (da) { I.cadeiasDeFrente(da, "via", 20).forEach(function (ea) { if (ea.comp >= 1) Z.push(ea); }); });
Z.sort(function (da, ea) { return ea.comp - da.comp; });
Z.slice(0, 4).forEach(function (da) {
var ea = da.pts[0], fa = da.pts[da.pts.length - 1], ga = fa[0] - ea[0], ha = fa[1] - ea[1], ia = Math.sqrt(ga * ga + ha * ha) || 1, ja = [(ea[0] + fa[0]) / 2, (ea[1] + fa[1]) / 2];
var ka = "", la = Infinity; D.ruas.forEach(function (sa) { var ta = H.distPolilinha(ja[0], ja[1], sa.pts) - sa.largura / 2; if (ta < la) { la = ta; ka = sa.nome; } });
var ma = ha / ia, na = -ga / ia, oa = V(ja), pa = [oa[0] + ma * 5, oa[1] + na * 5], qa = Math.atan2(ha, ga) * 180 / Math.PI; if (qa > 90) qa -= 180; if (qa < -90) qa += 180;
var ra = g(ka).toUpperCase(); if (ra && da.comp * S > G.largTexto(ra, B.nota) + 4) A.texto(pa[0], pa[1], ra, B.nota, { al: "C", meio: true, rot: qa });
});
var _ = (+D.norte || 0) * Math.PI / 180, $ = -Math.sin(_), aa = -Math.cos(_), ba = J + L - 14, ca = K + 16;
A.linha(ba - $ * 7, ca - aa * 7, ba + $ * 9, ca + aa * 9, "MET-PRINCIPAL"); A.cheio([[ba + $ * 9, ca + aa * 9], [ba + $ * 3 - aa * 2, ca + aa * 3 + $ * 2], [ba + $ * 3 + aa * 2, ca + aa * 3 - $ * 2]], "#000");
A.texto(ba + $ * 13, ca + aa * 13, "N", B.marca, { al: "C", meio: true });
return { escala: "1:" + R };
}
function v(z, A, B, C) {
var D = z.D, E = z.E.T, F = z.geo, G = F.area, H = z.R;
D.texto(G.x + 4, G.y + 8, "QUADRO DE LOTES" + (B > 1 ? " — " + A + "/" + B : ""), E.titulo, { peso: 0.3 });
D.texto(G.x + 4, G.y + 14, "TOTAL: " + H.lotes.length + " LOTES — ÁREA DOS LOTES " + k(H.quadro.linhas.filter(function (R) { return R.id === "lotes"; })[0].area, 2) + " m² — MÍNIMOS: " + k(H.minimos.area, 2) + " m² E " + k(H.minimos.frente, 2) + " m DE FRENTE (" + (H.minimos.fonteArea === "mínimo do município" ? "MUNICÍPIO" : "LEI 6.766, ART. 4º, II") + ")", E.escala);
var I = [{ t: "LOTE", w: 26, al: "E" }, { t: ["ÁREA", "(m²)"], w: 24, al: "D" }, { t: ["FRENTE", "(m)"], w: 20, al: "D" }, { t: "ESQ.", w: 12 }, { t: "SITUAÇÃO", w: 120, al: "E" }];
var J = 26 + 24 + 20 + 12 + 120, K = 6, L = Math.max(1, Math.floor((G.w - 4 + K) / (J + K))), M = Math.max(1, Math.floor((G.h - 36) / 5.2) - 3), N, O;
for (O = 0; O < L; O++) {
var P = C.slice(O * M, (O + 1) * M); if (!P.length) break;
var Q = P.map(function (R) { return [{ t: R.id, cor: R.ok ? null : n }, k(R.area, 2), k(R.frente, 2), R.esquina ? "S" : "", { t: R.ok ? "atende" : R.motivos.join("; ").slice(0, 70), cor: R.ok ? null : n }]; });
D.tabela(G.x + 2 + O * (J + K), G.y + 20, I, Q, { fs: E.tabela * 0.8, fsc: E.tabelaCab * 0.8, hl: 5.2 });
}
return { escala: "—" };
}
function w(z, A, B) {
var C = [];
f(z.pendencias).concat(f(z.avisos), f(A)).forEach(function (E) { C.push({ t: E, cor: n }); });
var D = z.quadro;
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Gleba, restrições, ruas, quadras e lotes calculados em planta; coordenadas em metros do modelo (x leste, z sul). Azimutes a partir do norte" + (z.norte ? " verdadeiro (norte do projeto + " + k(z.norte, 4) + " graus)" : " do projeto") + ".",
"APP de curso d'água: Lei 12.651/2012, art. 4º, I (30, 50, 100, 200 ou 500 m, conforme a largura do curso, medidos da borda da calha). Faixa de rodovia e de ferrovia: Lei 6.766/1979, art. 4º, III e III-A. Declividade igual ou superior a 30 %: Lei 6.766/1979, art. 3º, parágrafo único, III.",
"Lote mínimo de " + k(z.minimos.area, 0) + " m² e frente mínima de " + k(z.minimos.frente, 0) + " m (" + (z.minimos.fonteArea === "mínimo do município" || z.minimos.fonteFrente === "mínimo do município" ? "mínimo do município quando maior que o federal" : "Lei 6.766/1979, art. 4º, II") + "). Percentuais de áreas públicas, recuos e índices: parâmetros do município; o que não foi informado consta no quadro como \"informe\".",
"Quadro de áreas conta cada metro quadrado uma vez, na ordem: leito, faixa de domínio, APP, faixa não edificável, declividade, viário, áreas públicas, lotes, remanescente.",
"Esquinas em ângulo vivo (raio de esquina na ferramenta de Vias). Lotes abaixo do mínimo estão em vermelho.",
"Todas as dimensões em metros; áreas em metros quadrados." ] },
{ titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: C.length ? C : ["Sem pendências registradas."] }
];
}
function x(z, A) {
A = A || {};
var B = [], C = c(), D = d(), E = e(), F = b("InfLote", "./inflote.js");
if (!C || !D || !D.carimboRA || !E || !F) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou do loteamento não carregado."] };
if (!z || !z.ok) return { ok: false, folhas: [], avisos: [(z && z.motivo) || "Sem loteamento calculado: não há pranchas."] };
var G = "A1", H = D.geometria(G, "paisagem", "RA"), I = C.estilo(A.padrao), J = C.Desenho;
var K = A.maxQuadras > 0 ? A.maxQuadras : 40, L = z.quadras.filter(function (aa) { return aa.lotes.length || aa.area > 1; });
if (L.length > K) { B.push("São " + L.length + " quadras: só as " + K + " primeiras ganharam folha própria (limite por jogo); as demais estão na planta geral e no quadro de lotes."); L = L.slice(0, K); }
var M = [{ id: "geral", titulo: "PLANTA GERAL DO LOTEAMENTO", fn: function (aa) { return t(aa); } }];
L.forEach(function (aa) { M.push({ id: "q" + l(aa.num), titulo: "PLANTA DA QUADRA " + l(aa.num), fn: function (ba) { ba.quadra = aa; return u(ba); } }); });
var N = z.lotes.length, O = 3 * Math.max(1, Math.floor((H.area.h - 36) / 5.2) - 3), P = Math.max(1, Math.ceil(N / O));
if (N) for (var Q = 0; Q < P; Q++) (function (aa) { M.push({ id: "lotes" + (aa + 1), titulo: "QUADRO DE LOTES", fn: function (ba) { return v(ba, aa + 1, P, z.lotes.slice(aa * O, (aa + 1) * O)); } }); })(Q);
var R = g(A.codigo).trim() || "LOT", S = (g(A.revisao).trim() || "R00").toUpperCase(), T = g(A.data).trim() || m(), U = S.replace(/^R/i, "") || "00";
var V = A.empresa, W = V && typeof V === "object" ? V : null, X = M.length, Y = [];
M.forEach(function (aa, ba) {
var ca = new J(I, null), da = { D: ca, E: I, geo: H, R: z, opcoes: A, A_: C, G: E, IL: F, avisos: B, rotulos: [] }, ea = {};
try { ea = aa.fn(da) || {}; } catch (fa) { B.push("Folha " + l(ba + 1) + " (" + aa.titulo + "): " + (fa && fa.message ? fa.message : fa)); ca.texto(H.area.x + 10, H.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (fa && fa.message ? fa.message : fa), 3, { cor: n }); }
Y.push({ def: aa, D: ca, escala: ea.escala || "INDICADA", rotulo: l(ba + 1) });
});
var Z = w(z, B);
var _ = D.normalizar({ id: "loteamento", nome: "Loteamento - planta geral, quadras e lotes", formato: G, orientacao: "paisagem", origem: "loteamento",
carimbo: { modelo: "RA", empresa: W ? "" : g(V), responsavel: g(A.responsavel), registro: g(A.registro), titulo: g(A.tituloProfissional), obra: g(A.obra), proprietario: g(A.proprietario),
contratante: g(A.contratante), local: g(A.local), codigo: R, data: T, revisoes: [[U, g(A.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO LOTEAMENTO", T]] },
folhas: Y.map(function (aa, ba) { return { id: aa.def.id, n: ba + 1, conteudo: aa.def.titulo, escala: aa.escala, numero: R + " " + S }; }) });
var $ = [];
Y.forEach(function (aa, ba) {
var ca = new J(I, null), da = _.folhas[ba], ea = H.papel.w, fa = H.papel.h, ga = H.moldura;
ca.ret(ga.x, ga.y, ga.w, ga.h, "MET-MOLDURA");
if (!C.colunaNotas(ca, H, Z) && ba === 0) B.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
C.carimbo(ca, _, da, H, W, A.logo || null, aa.rotulo + "/" + l(X));
var ha = R + "-LOT-" + aa.rotulo;
var ia = '<svg xmlns="http://www.w3.org/2000/svg" width="' + i(ea) + 'mm" height="' + i(fa) + 'mm" viewBox="0 0 ' + i(ea) + " " + i(fa) + '" font-family="' + C.FONTE + '" data-folha="' + aa.def.id + '" data-numero="' + j(ha) + '">' +
"<title>" + j(ha + " - " + aa.def.titulo + " - " + S) + "</title>" + '<rect x="0" y="0" width="' + i(ea) + '" height="' + i(fa) + '" fill="#fff"/>' + '<g data-corpo="1">' + aa.D.svg() + "</g>" + ca.svg() + "</svg>";
$.push({ id: aa.def.id, rotulo: aa.rotulo, numero: ha, titulo: aa.def.titulo, formato: G, escala: aa.escala, svg: ia, caixas: aa.D.tb.concat(ca.tb), area: H.area });
});
$.forEach(function (aa) { if (/NaN|undefined/.test(aa.svg)) B.push("Folha " + aa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: $, avisos: B };
}
var y = { VERSAO: 1, gerar: x, hachurar: r, escolher: q };
a.InfLotePranchas = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
