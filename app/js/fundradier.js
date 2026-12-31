/*RA:3a6a77916dd1750604b8f98d18442bc7:825857b27a5b107e45c20d46ded11c85*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d() { return b("ConcViga", "./concviga.js"); }
function e(q, r) { var s = b("FundDados", "./funddados.js"); return s ? s.v(q, r) : r; }
function f(q, r) { if (q == null || q === "") return r; var s = Number(String(q).replace(",", ".")); return isFinite(s) ? s : r; }
function g(q, r) { return (Math.round(q * Math.pow(10, r)) / Math.pow(10, r)).toFixed(r).replace(".", ","); }
var h = [8, 10, 12.5, 16, 20, 25], i = 1 / 500;
function j(q) { return Math.PI * q * q / 400; }
function k(q) {
return String(q || "").split(/[;\n]+/).map(function (r) { return r.trim(); }).filter(Boolean).map(function (r, s) {
var t = r.split(/\s+/).map(function (u) { return f(u, NaN); });
return { nome: "P" + (s + 1), x: t[0], y: t[1], N: t[2], ap: t.length > 3 ? t[3] : 30, bp: t.length > 4 ? t[4] : (t.length > 3 ? t[3] : 30) };
});
}
function l(q, r) {
var s = e("espacamentoMinCm", 10), t = e("espacamentoMaxCm", 20), u, v = null;
for (u = 0; u < h.length; u++) {
if (h[u] < (r || 0) - 1e-9) continue;
var w = Math.min(t, Math.floor(j(h[u]) / q * 100 * 2) / 2);
v = { phi: h[u], s: w, As: j(h[u]) / w * 100 };
if (w >= s) return v;
}
return v;
}
function m(q, r, s) {
var t = Math.abs(s), u = q + t, v = r + t, w = q - t, x = r - t;
if (u < 0) { u = 0; v = r + Math.abs(q ? s * s / q : 0); }
if (v < 0) { v = 0; u = q + Math.abs(r ? s * s / r : 0); }
if (w > 0) { w = 0; x = r - Math.abs(q ? s * s / q : 0); }
if (x > 0) { x = 0; w = q - Math.abs(r ? s * s / r : 0); }
return [Math.max(0, u), Math.max(0, v), Math.max(0, -w), Math.max(0, -x)];
}
function n(q, r, s, t) {
var u = Math.max(q.dx, q.dy), v = Math.sqrt(r.ap * r.bp) / 100, w = Math.abs(r.x / q.dx - Math.round(r.x / q.dx)), x = Math.abs(r.y / q.dy - Math.round(r.y / q.dy));
var y = r.N * 1.2 / (4 * Math.PI) * Math.log(Math.max(1, u / v / (1.25 - 0.8 * (w + x))));
var z = Math.min(r.x, s - r.x) < 1.5 * r.ap / 100, A = Math.min(r.y, t - r.y) < 1.5 * r.bp / 100;
return [y * (z ? 0.5 : A ? 2 : 1), y * (A ? 0.5 : z ? 2 : 1)];
}
function o(q) {
q = q || {};
var r = c(), s = b("FundPlaca", "./fundplaca.js"), t = f(q.A, 0), u = f(q.B, 0), v = f(q.h, 0), w = f(q.kv, 0), x = f(q.sigma, 0), y = f(q.q, 0), z = f(q.fck, 25), A = f(q.cob, e("cobrimentoCm", 4.5));
var B = (q.pilares || []).map(function (pa, qa) { return { nome: pa.nome || "P" + (qa + 1), x: pa.x, y: pa.y, N: pa.N, ap: pa.ap || 30, bp: pa.bp || 30 }; });
if (!(t >= 1 && u >= 1 && t <= 40 && u <= 40)) return r.invalido("radier", "Informe os lados do radier (de 1 a 40 m).");
if (!(v >= 15 && v <= 200)) return r.invalido("radier", "Informe a espessura do radier (15 a 200 cm).");
if (!(w > 0)) return r.invalido("radier", "Informe o coeficiente de reação do solo kv (kN/m³), do laudo de sondagem.");
if (!(x > 0)) return r.invalido("radier", "Informe a tensão admissível do solo σadm.");
if (!B.length) return r.invalido("radier", "Informe os pilares: x, y (m), carga (kN) e seção (cm).");
var C = B.filter(function (pa) { return !(pa.x >= 0 && pa.x <= t && pa.y >= 0 && pa.y <= u && pa.N > 0); });
if (C.length) return r.invalido("radier", "Pilar fora do radier ou sem carga: " + C.map(function (pa) { return pa.nome; }).join(", ") + ".");
var D = d(), E = D.material(z, e("fykMPa", 500), {}); if (!E || E.ok === false) return r.invalido("radier", "fck fora do intervalo do motor (C20 a C50).");
var F = 25 * v / 100, G = Math.max(0.2, Math.min(0.35, v / 100));
function H(pa) { pa = Math.max(8, Math.min(56, Math.ceil(pa))); return pa + pa % 2; }
var I = s.resolver({ A: t, B: u, nx: H(t / G), ny: H(u / G), E: E.Ecs * 1e4, nu: 0.2, h: v / 100, kv: w, q: F + y, cargas: B.map(function (pa) { return { x: pa.x, y: pa.y, P: pa.N, ax: pa.ap / 100, by: pa.bp / 100 }; }) });
if (!I.ok) return r.invalido("radier", I.motivo);
var J = r.novo("radier");
J.norma("ABNT NBR 6118:2023").norma("ABNT NBR 6122");
J.premissa("Modelo", "placa sobre molas (Winkler), elementos finitos " + I.nx + " × " + I.ny + ", rigidez bruta; molas que puxariam são retiradas", "OrçaPRO");
J.premissa("Coeficiente de reação kv", g(w, 0) + " kN/m³", "projetista (laudo)");
J.premissa("Cargas", "pilares característicos; peso próprio " + g(F, 2) + " kPa; sobre o radier " + g(y, 2) + " kPa", "projetista");
J.premissa("Momentos de armar", "Wood-Armer, γf = 1,4", "NBR 6118 14.7");
J.premissa("Pico sob o pilar", "momento da malha mais P(1 + ν)/(4π)·ln(s/c), quando o elemento é maior que o pilar ou o pilar cai fora do nó", "Westergaard; ajuste do OrçaPRO contra malha fina");
J.pendencia("O recalque e os momentos dependem do kv: confirmar o valor com o laudo (recalques por adensamento de argila não entram).");
J.pendencia("Texto das normas não lido diretamente nas fundações; punção e flexão como nas demais fundações do app.");
var K = I.reacao / (t * u);
J.ver("Tensão média no solo", K, x, "kPa", { norma: "NBR 6122" });
J.ver("Tensão máxima no solo", I.pMax, x, "kPa", { obs: I.pMax > x ? "pico sob a borda ou o pilar: engrossar ou aumentar o radier" : "" });
if (I.soltos) J.aviso(g(100 * I.soltos / I.nos.length, 0) + " % do radier descola do solo (resultante excêntrica).");
var L = B.map(function (pa) { return { p: pa, x0: pa.x - (pa.ap / 100 + 3 * v / 100) / 2, x1: pa.x + (pa.ap / 100 + 3 * v / 100) / 2, y0: pa.y - (pa.bp / 100 + 3 * v / 100) / 2, y1: pa.y + (pa.bp / 100 + 3 * v / 100) / 2, m: [0, 0, 0, 0] }; });
var M = [0, 0, 0, 0], N = [0, 0, 0, 0], O;
I.nos.forEach(function (pa) {
var qa = m(pa.Mx, pa.My, pa.Mxy), ra = false;
L.forEach(function (sa) { if (pa.x >= sa.x0 - 1e-9 && pa.x <= sa.x1 + 1e-9 && pa.y >= sa.y0 - 1e-9 && pa.y <= sa.y1 + 1e-9) { ra = true; for (O = 0; O < 4; O++) sa.m[O] = Math.max(sa.m[O], qa[O]); } });
for (O = 0; O < 4; O++) { N[O] = Math.max(N[O], qa[O]); if (!ra) M[O] = Math.max(M[O], qa[O]); }
});
L.forEach(function (pa) { var qa = n(I, pa.p, t, u); pa.falta = qa; for (O = 0; O < 2; O++) if (pa.m[O] > 0) { pa.m[O] += qa[O]; N[O] = Math.max(N[O], pa.m[O]); } });
var P = 12.5, Q = v - A - P / 10, R, S;
if (!(v - A - 3.75 > 5)) return r.invalido("radier", "Espessura pequena demais para o cobrimento.");
function T(pa, qa) {
var ra = { bw: 100, h: v, d: v - A - (qa % 2 ? 1.5 : 0.5) * P / 10, dl: A + 1 }, sa = D.flexao(ra, 1.4 * pa * 100, E);
return sa.ok && !sa.dupla ? Math.max(sa.As, D.asMin(ra, E).As) : null;
}
for (R = 0; R < 6; R++) {
S = 0;
for (O = 0; O < 4; O++) {
var U = T(M[O], O); if (U == null) continue;
var V = l(U); S = Math.max(S, V.phi);
L.forEach(function (pa) { var qa = T(Math.max(pa.m[O], M[O]), O), ra = qa == null ? null : h.filter(function (sa) { return j(sa) / V.s * 100 >= qa - V.As - 1e-9; })[0]; if (ra && qa - V.As > 0.01) S = Math.max(S, ra); });
}
if (S <= P) break;
P = S;
}
Q = v - A - P / 10;
var W = ["inferior, direção A", "inferior, direção B", "superior, direção A", "superior, direção B"], X = [], Y = [], Z = false;
for (O = 0; O < 4; O++) {
var _ = T(M[O], O);
if (_ == null) { J.ver("Flexão " + W[O], 1, 0, "", { obs: "momento de " + g(M[O], 1) + " kN·m/m não cabe na espessura: aumente h" }); Z = true; X.push(null); continue; }
var $ = l(_);
X.push({ As: _, m: M[O], phi: $.phi, s: $.s, AsEf: $.As });
J.ver("Armadura " + W[O] + " (cm²/m)", _, $.As, "", { norma: "NBR 6118", item: "17.2.2" });
L.forEach(function (pa) {
if (pa.m[O] <= M[O] + 1e-9) return;
var qa = T(pa.m[O], O);
if (qa == null) { J.ver("Flexão " + W[O] + " sob " + pa.p.nome, 1, 0, "", { obs: "aumente h" }); Z = true; return; }
var ra = qa - $.As; if (ra <= 0.01) return;
var sa = h.filter(function (ta) { return j(ta) / $.s * 100 >= ra - 1e-9; })[0];
if (!sa) { J.ver("Reforço " + W[O] + " sob " + pa.p.nome, ra, j(25) / $.s * 100, "cm²", { obs: "aumente h" }); Z = true; return; }
Y.push({ k: O, zona: pa, pilar: pa.p.nome, phi: sa, s: $.s, As: j(sa) / $.s * 100, falta: ra });
});
}
var aa = E.fcd, ba = 1 - z / e("alphaV2Divisor", 250), ca = e("tauRd2Coef", 0.27) * ba * aa * 10, da = Q;
B.forEach(function (pa) {
var qa = pa.ap, ra = pa.bp, sa = 2 * da, ta = 2 * (qa + ra), ua = 1.4 * pa.N, va = L.filter(function (ib) { return ib.p === pa; })[0];
var wa = 0, xa = 0, ya = 24, za, Aa, Ba = qa / 200 + sa / 100, Ca = ra / 200 + sa / 100;
for (za = 0; za < ya; za++) for (Aa = 0; Aa < ya; Aa++) {
var Da = Ba * (2 * (za + 0.5) / ya - 1), Ea = Ca * (2 * (Aa + 0.5) / ya - 1), Fa = Math.max(0, Math.abs(Da) - qa / 200), Ga = Math.max(0, Math.abs(Ea) - ra / 200);
if (Fa * Fa + Ga * Ga > sa * sa / 1e4) continue;
var Ha = pa.x + Da, Ia = pa.y + Ea; if (Ha < 0 || Ha > t || Ia < 0 || Ia > u) continue;
var Ja = 4 * Ba * Ca / (ya * ya); xa += Ja; wa += (s.em(I, Ha, Ia, "p") - F - y) * Ja;
}
var Ka = Math.max(0, ua - 1.4 * Math.max(0, wa)), La = 0, Ma = 2 * (qa + ra) + 2 * Math.PI * sa, Na = 400, Oa;
for (Oa = 0; Oa < Na; Oa++) {
var Pa = (Oa + 0.5) / Na * Ma, Qa, Ra, Sa = Math.PI * sa / 2, Ta = [qa, Sa, ra, Sa, qa, Sa, ra, Sa], Ua = 0;
while (Pa > Ta[Ua]) { Pa -= Ta[Ua]; Ua++; }
var Va = Pa / sa;
if (Ua === 0) { Qa = -qa / 2 + Pa; Ra = -ra / 2 - sa; } else if (Ua === 1) { Qa = qa / 2 + sa * Math.sin(Va); Ra = -ra / 2 - sa * Math.cos(Va); }
else if (Ua === 2) { Qa = qa / 2 + sa; Ra = -ra / 2 + Pa; } else if (Ua === 3) { Qa = qa / 2 + sa * Math.cos(Va); Ra = ra / 2 + sa * Math.sin(Va); }
else if (Ua === 4) { Qa = qa / 2 - Pa; Ra = ra / 2 + sa; } else if (Ua === 5) { Qa = -qa / 2 - sa * Math.sin(Va); Ra = ra / 2 + sa * Math.cos(Va); }
else if (Ua === 6) { Qa = -qa / 2 - sa; Ra = ra / 2 - Pa; } else { Qa = -qa / 2 - sa * Math.cos(Va); Ra = -ra / 2 - sa * Math.sin(Va); }
var Wa = pa.x + Qa / 100, Xa = pa.y + Ra / 100; if (Wa >= 0 && Wa <= t && Xa >= 0 && Xa <= u) La += Ma / Na;
}
var Ya = La >= Ma - Ma / Na * 2;
var Za = Math.max(0, Math.min(pa.x, t - pa.x) * 100 - qa / 2), _a = Math.max(0, Math.min(pa.y, u - pa.y) * 100 - ra / 2), $a = b("ConcPuncao", "./concpuncao.js");
var ab = function (ib, jb) { La = Math.min(La, $a.contorno(ib, sa, da).u + jb); ta = Math.min(ta, $a.contorno(ib, 0, da).u + jb); };
if (Za < sa) ab({ posicao: "borda", c1: qa, c2: ra }, 2 * Za);
if (_a < sa) ab({ posicao: "borda", c1: ra, c2: qa }, 2 * _a);
if (Za < sa && _a < sa) ab({ posicao: "canto", c1: qa, c2: ra }, Za + _a);
var bb = 0, cb = 0; if (X[0] && X[1]) { bb = X[0].AsEf; cb = X[1].AsEf; Y.forEach(function (ib) { var jb = ib.k === 0 ? ra : qa;
var kb = ib.As * Math.min(1, (jb + 3 * v) / (jb + 6 * da)); if (ib.zona === va && ib.k === 0) bb += kb; if (ib.zona === va && ib.k === 1) cb += kb; }); }
var db = Math.min(e("tauRd1RhoMax", 0.02), Math.sqrt(bb * cb) / (100 * da)), eb = Math.min(2, 1 + Math.sqrt(20 / da));
var fb = Ka / (Math.max(La, 1) * da) * 10, gb = e("tauRd1Coef", 0.13) * eb * Math.pow(100 * db * z, 1 / 3), hb = ua / (ta * da) * 10;
pa.puncao = { tau0: hb, tauRd2: ca, tau: fb, tauRd1: gb, u: La, FSd: Ka, interno: Ya, rho: db };
J.ver(pa.nome + ": compressão diagonal junto ao pilar (C)", hb, ca, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
if (!Z) J.ver(pa.nome + ": punção no contorno C' (a 2d)", fb, gb, "MPa", { norma: "NBR 6118", item: "19.5.3.2", ressalva: !Ya, obs: fb > gb ? "armadura de punção não é tratada: aumentar h" : "" });
else J.pendencia(pa.nome + ": punção em C' não conferida porque a armadura de flexão não coube.");
if (!Ya) J.pendencia(pa.nome + " é de borda ou canto: a punção foi conferida com o perímetro reduzido da norma (19.5.2.3 e 19.5.2.4). Momento na base do pilar não entra no radier: se houver, conferir à parte.");
pa.w = s.em(I, pa.x, pa.y, "w") * 1000;
});
var ea = null;
if (!Z) [0, 1].forEach(function (pa) {
var qa = pa ? u : t, ra = pa ? t : u, sa = pa ? I.ny : I.nx, ta = qa / sa, ua, va = [X[pa], X[pa + 2]], wa = v - A - (pa ? 1.5 : 0.5) * P / 10;
for (ua = 0; ua < sa; ua++) {
var xa = (ua + 0.5) * ta, ya = 0;
if (B.some(function (Aa) { return Math.abs((pa ? Aa.y : Aa.x) - xa) < (pa ? Aa.bp : Aa.ap) / 200 + wa / 100; })) continue;
I.nos.forEach(function (Aa, Ba) { if ((pa ? Aa.y : Aa.x) < xa) ya += (Aa.p - F - y) * I.area[Ba]; });
B.forEach(function (Aa) { if ((pa ? Aa.y : Aa.x) < xa) ya -= Aa.N; });
var za = 1.4 * Math.abs(ya) / ra; if (!ea || za > ea.V) ea = { V: za, dir: pa, x: xa, d: wa, As: Math.min(va[0].AsEf, va[1].AsEf) };
}
});
if (ea) {
var fa = 0.25 * E.fctd * Math.max(1, 1.6 - ea.d / 100) * (1.2 + 40 * Math.min(0.02, ea.As / (100 * ea.d))) * 100 * ea.d;
J.ver("Cortante na seção inteira, a " + g(ea.x, 2) + " m na direção " + (ea.dir ? "B" : "A"), ea.V, fa, "kN/m", { norma: "NBR 6118", item: "19.4.1", obs: "média na largura, sem estribo" });
}
var ga = { v: 0, a: "", b: "", dw: 0 };
B.forEach(function (pa, qa) { B.slice(qa + 1).forEach(function (ra) { var sa = Math.sqrt(Math.pow(pa.x - ra.x, 2) + Math.pow(pa.y - ra.y, 2)); if (!(sa > 0)) return; var ta = Math.abs(pa.w - ra.w) / 1000 / sa; if (ta > ga.v) ga = { v: ta, a: pa.nome, b: ra.nome, dw: Math.abs(pa.w - ra.w) }; }); });
if (ga.v > 0) J.ver("Distorção angular entre " + ga.a + " e " + ga.b + " (×1000)", ga.v * 1000, i * 1000, "", { soAviso: true, fonte: "limite usual 1/500 (Bjerrum, 1963)" });
var ha = b("NativArmadura", "./nativarmadura.js"), ia = [], ja = 1;
function ka(pa, qa, ra, sa, ta, ua, va, wa, xa, ya) {
var za = pa === 0 ? [ua * 100, va * 100] : [wa * 100, xa * 100], Aa = pa === 0 ? [wa * 100, xa * 100] : [ua * 100, va * 100];
var Ba = qa === 0 ? A + (pa === 0 ? 0.5 : 1.5) * ra / 10 : v - A - (pa === 0 ? 0.5 : 1.5) * ra / 10;
var Ca = ya ? 0 : Math.max(0, v - 2 * A), Da = qa === 0 ? 1 : -1, Ea = [], Fa;
for (Fa = Aa[0] + ta; Fa <= Aa[1] + 1e-6; Fa += sa) {
var Ga = [[za[0], Ba, Fa], [za[1], Ba, Fa]];
if (Ca) { Ga.unshift([za[0], Ba + Da * Ca, Fa]); Ga.push([za[1], Ba + Da * Ca, Fa]); }
Ea.push(Ga.map(function (Ha) { return pa === 0 ? [Ha[0] - t * 50, Ha[1], Ha[2] - u * 50] : [Ha[2] - t * 50, Ha[1], Ha[0] - u * 50]; }));
}
return Ea;
}
function la(pa, qa, ra, sa) {
if (!qa.length) return;
var ta = qa[0][0];
ia.push(ha.posicao({ id: "N" + (ja++), elemento: "radier", nome: pa, phi: ra, pontos: qa[0], copias: qa.map(function (ua) { return [ua[0][0] - ta[0], ua[0][1] - ta[1], ua[0][2] - ta[2]]; }), comprimentoCm: sa }));
}
var ma = A / 100;
if (!Z) {
X.forEach(function (pa, qa) {
var ra = qa % 2, sa = qa < 2 ? 0 : 1, ta = (ra === 0 ? t : u) * 100 - 2 * A;
la("Malha " + W[qa] + " c/" + g(pa.s, pa.s % 1 ? 1 : 0), ka(ra, sa, pa.phi, pa.s, 0, ma, t - ma, ma, u - ma, false), pa.phi, ta + 2 * Math.max(0, v - 2 * A));
});
Y.forEach(function (pa) {
var qa = pa.k % 2, ra = pa.k < 2 ? 0 : 1, sa = D.ancoragemBasica(pa.phi, E, { aderencia: "boa" }).lb / 100, ta = pa.zona;
var ua = Math.max(ma, ta.x0 - (qa === 0 ? sa : 0)), va = Math.min(t - ma, ta.x1 + (qa === 0 ? sa : 0)), wa = Math.max(ma, ta.y0 - (qa === 1 ? sa : 0)), xa = Math.min(u - ma, ta.y1 + (qa === 1 ? sa : 0));
la("Reforço " + pa.pilar + " " + W[pa.k] + " c/" + g(pa.s, pa.s % 1 ? 1 : 0), ka(qa, ra, pa.phi, pa.s, pa.s / 2, ua, va, wa, xa, true), pa.phi, (qa === 0 ? va - ua : xa - wa) * 100);
});
if (Math.max(t, u) > 12) J.aviso("Barras com mais de 12 m: prever emenda por traspasse (não somada na tabela).");
}
var na = ia.length ? b("ConcDetalhe", "./concdetalhe.js").tabelaAco(ia) : null;
var oa = t * u * v / 100;
return J.fechar({ assinatura: r.assinatura(q), dims: { A: t, B: u, h: v, d: Q, cob: A }, kv: w, sigma: x, q: y, pp: F, pilares: B, fem: I, pMed: K, momentos: { base: M, max: N }, malha: X,
reforcos: Y.map(function (pa) { return { k: pa.k, pilar: pa.pilar, phi: pa.phi, s: pa.s, As: pa.As }; }), recalque: { max: I.wMax * 1000, min: I.wMin * 1000, distorcao: ga }, detalhe: { posicoes: ia, tabela: na },
quantitativos: { concretoM3: oa, lastroM3: (t + 0.2) * (u + 0.2) * 0.05, formaM2: 2 * (t + u) * v / 100, acoKg: na ? na.totalKg : null, taxaKgM3: na ? na.totalKg / oa : null } });
}
var p = { calcular: o, lerPilares: k, faltaDaMalha: n, woodArmer: m, porMetro: l };
a.FundRadier = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
