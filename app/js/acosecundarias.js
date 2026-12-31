/*RA:1235a3ba008b6ba8f52fca32998b87ec:99ddb99a10ea3e1b9dde110a64d43c2c*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c() { return b("PerfisAco", "./perfisaco.js"); }
function d() { return b("AcoDim14762", "./acodim14762.js"); }
function e() { return b("AcoMateriais", "./acomateriais.js"); }
function f(v, w) { if (v == null || v === "") return w; var x = Number(v); return isFinite(x) ? x : w; }
function g(v) { return Array.isArray(v) ? v : []; }
function h(v, w) { if (v == null || !isFinite(v)) return "—"; w = w == null ? 2 : w; return (Math.round(v * Math.pow(10, w)) / Math.pow(10, w)).toFixed(w).replace(".", ","); }
var i = 200000;
var j = { G: 1.25, G2: 1.35, Q: 1.5, W: 1.4, psiQ: 0.8, psiW: 0.6 };
var k = { tercaGrav: 180, tercaSuc: 120, travPerp: 120, travPlano: 180 };
function l() {
var v = c(); if (!v) return [];
return v.listar("UE").map(function (w) { var x = v.obter(w); return x ? { nome: w, bw: x.bw, bf: x.bf, D: x.D, t: x.t, ri: f(x.ri, x.t), massa: x.massa, Wx: x.Wx, Ix: x.Ix, Iy: x.Iy } : null; })
.filter(function (w) { return w && w.t < 6 && w.bw <= 300 && w.Wx > 0; })
.sort(function (w, x) { return w.massa - x.massa || w.bw - x.bw; });
}
function m(v, w, x, y, z, A) {
var B = { pre: 0, suc: 0, casoPre: null, casoSuc: null };
if (!v || typeof v.pressao !== "function") return B;
g(v.casos).forEach(function (C) {
var D = 0, E = 0;
for (var F = 0; F < 4; F++) for (var G = 0; G < 4; G++) { D += f(v.pressao(C.id, w, x + (F + 0.5) / 4 * (y - x), z + (G + 0.5) / 4 * (A - z)), 0); E++; }
var H = n.qClasseA && v.qLocal > 0 && C.q > 0 ? Math.max(1, v.qLocal / C.q) : 1;
var I = D / E * H;
if (I > B.pre) { B.pre = I; B.casoPre = C.id; }
if (I < B.suc) { B.suc = I; B.casoSuc = C.id; }
});
return B;
}
var n = { cpeMedio: true, qClasseA: true };
function o(v, w, x, y, z, A, B) {
var C = v && v.locais; if (!n.cpeMedio || !C) return null;
var D = 1e-6, E = [];
function F(T, U, V, W) { return Math.min(U, W) - Math.max(T, V); }
if (w === "cobertura") {
var G = g(C.cobertura).filter(function (T) { return isFinite(T.p) && F(x, y, T.x0, T.x1) > D && F(z, A, T.z0, T.z1) > D; });
if (!G.length) return null;
var H = [x, y]; G.forEach(function (T) { [T.x0, T.x1].forEach(function (U) { if (U > x && U < y) H.push(U); }); });
H.sort(function (T, U) { return T - U; });
var I = 0, J = y - x;
for (var K = 1; K < H.length; K++) {
var L = H[K - 1], M = H[K], N = (L + M) / 2, O = B, P = null; if (M - L < D) continue;
G.forEach(function (T) { if (N >= T.x0 - D && N <= T.x1 + D && T.p < O) { O = T.p; P = T; } });
I += O * (M - L);
if (P) { var Q = E.filter(function (T) { return T.zona === P.zona; })[0]; if (Q) Q.largura += M - L; else E.push({ zona: P.zona, cpe: P.cpe, cpi: P.cpi, coef: P.coef, p: P.p, largura: M - L }); }
}
return E.length ? { w: J > 0 ? I / J : B, itens: E } : null;
}
var R = g((C.paredes || {})[w]).filter(function (T) { return isFinite(T.p) && F(x, y, T.s0, T.s1) > D; }), S = null;
R.forEach(function (T) { if (T.p < B && (!S || T.p < S.p)) S = T; });
return S ? { w: S.p, itens: [{ zona: S.zona, cpe: S.cpe, cpi: S.cpi, coef: S.coef, p: S.p, largura: null }] } : null;
}
function p(v, w) { var x = h(v, w); return v < 0 ? "−" + x.replace("-", "") : x; }
var q = { oitao: "faixa do oitão", beiral1: "beiral junto ao oitão", beiral2: "beiral, trecho central", cumeeira: "cumeeira",
He: "faixa do oitão (metade alta)", Le: "faixa do oitão (metade baixa)", H1: "beiral alto junto ao oitão", L1: "beiral baixo junto ao oitão",
H2: "beiral alto, trecho central", L2: "beiral baixo, trecho central", "cpe médio": "faixa de borda da parede" };
function r(v, w, x, y, z, A, B) {
var C = v && v.locais;
if (!C) return { aplicado: false, motivo: v && v.casos ? "o vento não trouxe as zonas de borda (cpe médio)" : "sem vento" };
var D = "NBR 6123:2023, 6.1.1 (cpe médio só nas zonas de borda, para vedações e seus elementos de apoio; S2 da classe A) — Tabela 6 (nota 4: faixa 0,2·b ou h, o menor) e Tabelas 7/8 com as figuras (y = h ou 0,15·b, o menor — conferir na figura)";
var E = w.map(function (G) {
var H = Object.keys(G.zonas).map(function (I) { return G.zonas[I]; }).sort(function (I, J) { return I.p - J.p; });
if (!H.length) return { barra: A(G), borda: false, texto: z + " " + A(G) + ": fora das faixas de borda — cpe da zona (sucção " + p(G.sucZona, 3) + " kN/m²)" };
return { barra: A(G), borda: true, vaos: G.vaos.slice(), zonas: H, suc: G.suc, sucZona: G.sucZona,
texto: z + " " + A(G) + ": " + H.map(function (I) { return (q[I.zona] || I.zona) + " (cpe médio " + p(I.cpe, 2) + ", cpi " + p(I.cpi, 2) + " → p = " + p(I.p, 3) + " kN/m²)"; }).join("; ") +
" nos vãos " + G.vaos.join(", ") + " — sucção usada " + p(G.suc, 3) + " kN/m² (zona: " + p(G.sucZona, 3) + ")" };
});
var F = E.filter(function (G) { return G.borda; }).length;
B.push({ tema: (z === "terça" ? "Terças" : "Travessas") + " — cpe médio das zonas de borda",
decisao: F + " de " + E.length + " " + (z === "terça" ? "linha(s) de terça" : "barra(s)") + " em faixa de borda/canto; sucção de cálculo " + p(y, 3) + " kN/m² (só com o cpe da zona seria " + p(x, 3) + ")" + (E.length ? ". " + E.map(function (G) { return G.texto; }).join(". ") : ""),
motivo: D + "; q da classe A, cpi mais desfavorável; a barra que toca a faixa leva o cpe médio no vão inteiro (a favor da segurança) e vale o pior entre o médio e o da zona" });
return { aplicado: true, fonte: D, sucZona: x, suc: y, governa: y < x - 1e-9, linhas: E };
}
function s(v, w) {
var x = d(), y = l(), z = v.L, A = z * 1000, B = Math.cos(v.th), C = Math.sin(v.th), D = v.tipo === "travessa";
var E = z <= 4.5 ? [0, 1, 2] : [1, 2];
var F = [];
E.forEach(function (S) {
var T = z / (S + 1), U = T * 1000;
for (var V = 0; V < y.length; V++) {
var W = y[V], X = W.massa * 9.81 / 1000;
if (v.abaMin != null && W.bf < v.abaMin - 1e-9) continue;
var Y = v.gSup * v.s + v.gPlano * v.s * B, Z = v.q * v.s * B;
var _, $, aa, ba;
if (D) { _ = 0; $ = X + Y; aa = 0; ba = 0; }
else { _ = X * B; $ = X * C; aa = Z * B; ba = Z * C; }
var ca = D ? 0 : Y * B, da = D ? 0 : Y * C;
var ea = v.wPre * v.s, fa = v.wSuc * v.s;
var ga = [];
if (D) {
ga.push({ nome: "1,40·W (pressão) + 1,25·G + 1,35·G2", n: j.W * ea, t: j.G * X + j.G2 * Y, suc: false });
if (fa < 0) ga.push({ nome: "1,40·W (sucção) + 1,00·(G + G2)", n: j.W * fa, t: X + Y, suc: true });
} else {
ga.push({ nome: "1,25·G + 1,35·G2 + 1,50·Q" + (ea > 0 ? " + 0,84·W" : ""), n: j.G * _ + j.G2 * ca + j.Q * aa + (ea > 0 ? j.W * j.psiW * ea : 0), t: j.G * $ + j.G2 * da + j.Q * ba, suc: false });
if (ea > 0) ga.push({ nome: "1,25·G + 1,35·G2 + 1,40·W + 1,20·Q", n: j.G * _ + j.G2 * ca + j.W * ea + j.Q * j.psiQ * aa, t: j.G * $ + j.G2 * da + j.Q * j.psiQ * ba, suc: false });
var ha = v.gSup * v.s;
if (fa < 0) ga.push({ nome: "1,00·(G + telha) + 1,40·W (sucção; instalações/solar não aliviam)", n: _ + ha * B + j.W * fa, t: $ + ha * C, suc: true });
if (v.P > 0) { var ia = 2 * v.P / z; ga.push({ nome: "1,25·G + 1,35·G2 + 1,50·P (1 kN no meio do vão)", n: j.G * _ + j.G2 * ca + j.Q * ia * B, t: j.G * $ + j.G2 * da + j.Q * ia * C, suc: false, concentrada: true }); }
}
var ja = 0; ga.forEach(function (wa) { ja = Math.max(ja, Math.abs(wa.n) * z * z / 8); });
if (W.Wx * w.fy / 1.10 / 1e6 < ja) continue;
var ka = W.Ix, la = W.Iy;
function flecha(wa, xa, ya) { return 5 * wa * Math.pow(xa * 1000, 4) / (384 * i * ya); }
var ma = [];
if (D) {
ma.push({ nome: "Flecha ⊥ ao fechamento (vento característico): L/" + k.travPerp, valor: flecha(Math.max(ea, -fa), z, ka), limite: A / k.travPerp });
ma.push({ nome: "Flecha no plano do fechamento (peso, entre tirantes): L/" + k.travPlano, valor: flecha(X + Y, T, la), limite: U / k.travPlano });
} else {
ma.push({ nome: "Flecha na gravidade (rara: G + G2 + Q): L/" + k.tercaGrav, valor: flecha(_ + ca + aa, z, ka), limite: A / k.tercaGrav });
if (fa < 0) ma.push({ nome: "Flecha na sucção (só o vento, característico): L/" + k.tercaSuc, valor: flecha(-fa, z, ka), limite: A / k.tercaSuc });
}
if (ma.some(function (wa) { return wa.valor > wa.limite; })) continue;
var na = { tipo: "Ue", bw: W.bw, bf: W.bf, D: W.D, t: W.t, ri: W.ri }, oa = null, pa = [];
for (var qa = 0; qa < ga.length; qa++) {
var ra = ga[qa], sa = ra.n * z * z / 8, ta = ra.t * T * T / 8, ua = Math.abs(ra.n) * z / 2, va = Math.abs(ra.t) * T / 2;
[1, -1].forEach(function (wa) {
var xa = x.verificar(na, w, { N: 0, Mx: sa, My: wa * ta, Vx: va, Vy: ua }, { Lx: A, Ly: U, Lt: ra.suc ? U : A, Cb: 1.0 },
{ terca: { mesaFixadaNaTelha: true, succao: ra.suc, Lcorrentes: U } });
if (!xa || !xa.verificacoes) return;
var ya = f(xa.aproveitamento, f(xa.razao, Infinity));
pa.push({ comb: ra.nome + (wa < 0 ? " (My −)" : ""), razao: ya, resultado: xa, Mx: sa, My: wa * ta, Vy: ua });
if (!oa || ya > oa.razao) oa = { comb: ra.nome + (wa < 0 ? " (My −)" : ""), razao: ya, resultado: xa, Mx: sa, My: wa * ta, Vy: ua };
});
if (oa && oa.razao > 1) break;
}
if (!oa || oa.razao > 1) continue;
F.push({ nc: S, a: T, cand: W, pior: oa, combs: ga, els: ma, cargas: { Gn: _, Gt: $, G2n: ca, G2t: da, Qn: aa, Qt: ba, Wp: ea, Ws: fa } });
break;
}
});
if (!F.length) return { ok: false, tipo: v.tipo, motivo: "nenhum Ue do catálogo passa com até 2 linhas de " + (D ? "tirantes" : "correntes") + " no vão de " + h(z, 2) + " m", sugestao: D ? "Mais colunas de tapamento (vão menor) ou perfil laminado (U/W)." : "Pórticos mais próximos ou terça treliçada/laminada." };
F.sort(function (S, T) { return S.cand.massa - T.cand.massa || S.nc - T.nc; });
var G = F[0], H = G.pior.resultado;
var I = H.verificacoes.map(function (S) { return { nome: S.nome, item: S.item, passos: g(S.passos), resistencia: S.resistencia, unidade: S.unidade, solicitante: S.solicitante, razao: S.razao }; });
G.els.forEach(function (S) { I.push({ nome: S.nome, item: "NBR 8800:2008, Tabela C.1 (NBR 14762:2010, Tabela A.1)", passos: [{ rotulo: "Flecha", formula: "5·q·L⁴/(384·E·I)", valor: h(S.valor, 1) + " mm" }], resistencia: S.limite, unidade: "mm", solicitante: S.valor, razao: S.valor / S.limite }); });
var J = null;
if (G.nc > 0) {
var K = 0; G.combs.forEach(function (S) { K = Math.max(K, Math.abs(S.t)); });
var L = Math.max(1, Math.round(f(v.nLinhaTirante, 1))), M = 1.25 * K * G.a, N = L * M;
var O = e(), P = (O && O.aco(O.PADRAO.barra)) || { id: "ASTM A36", fy: 250, fu: 400 };
[9.5, 12.5, 16, 19, 22].some(function (S) {
var T = Math.PI * S * S / 4, U = Math.min(T * P.fy / 1.10, 0.75 * T * P.fu / 1.35) / 1000;
J = { nome: D ? "tirante" : "corrente", d: S, F: N, Rd: U, razao: N / U, aco: P.id, linhas: G.nc, entre: G.a,
texto: (D ? "Tirantes" : "Correntes") + " Ø " + String(S).replace(".", ",") + " mm (" + P.id + "), " + G.nc + " linha(s) por vão; força acumulada " + h(N, 2) + " kN ≤ " + h(U, 2) + " kN" };
return U >= N;
});
I.push({ nome: (D ? "Tirante" : "Corrente") + " Ø " + String(J.d).replace(".", ",") + " mm (força acumulada na linha)", item: "NBR 8800:2008, 5.2 e 6.3.3.1 (barra redonda com rosca)",
passos: [{ rotulo: "Reação de cada barra na linha", formula: "1,25·q∥·a (q∥ de cálculo = " + h(K, 3) + " kN/m; a = " + h(G.a, 2) + " m)", valor: h(M, 2) + " kN" },
{ rotulo: "Acumulada (" + L + " barras " + (D ? "da parede" : "da água") + ")", formula: "n·F1", valor: h(N, 2) + " kN" },
{ rotulo: "Resistente", formula: "mín(Ag·fy/γa1; 0,75·Ab·fu/γa2)", valor: h(J.Rd, 2) + " kN" }], resistencia: J.Rd, unidade: "kN", solicitante: N, razao: J.razao });
}
var Q = 0, R = null; I.forEach(function (S) { if (S.razao > Q) { Q = S.razao; R = S.nome; } });
return {
ok: Q <= 1 + 1e-9, tipo: v.tipo, perfil: G.cand.nome, secao: { tipo: "Ue", bw: G.cand.bw, bf: G.cand.bf, D: G.cand.D, t: G.cand.t, ri: G.cand.ri, fy: w.fy, fu: w.fu },
aco: w.id, massa: G.cand.massa, vao: z, faixa: v.s, linhas: G.nc, entreLinhas: G.a,
razao: Q, governante: R, combinacaoGovernante: G.pior.comb,
esforcos: { Mx: G.pior.Mx, My: G.pior.My, Vy: G.pior.Vy },
cargas: G.cargas, combinacoes: G.combs.map(function (S) { return { nome: S.nome, qPerp: S.n, qPlano: S.t, succao: S.suc }; }),
verificacoes: I, avisos: g(H.avisos),
alternativas: F.map(function (S) { return { perfil: S.cand.nome, massa: S.cand.massa, linhas: S.nc }; }),
linhaTirante: J
};
}
function t(v) {
var w = v.G, x = w.layout, y = w.par, z = v.cargas || {}, A = [], B = [];
var C = e(), D = (C && C.aco(C.PADRAO.frio)) || { id: "NBR 6650 CF-26", fy: 260, fu: 410 };
var E = f(z.telhaPeso, 0.05), F = f(z.permanenteExtra, 0.10), G = f(z.fechamentoPeso, E), H = f(v.sobrecarga, 0.25);
var I = g(w.linhasTerca).slice().sort(function (na, oa) { return na.x - oa.x; }), J = 0, K = 0, L = 0, M = 0, N = [];
I.forEach(function (na, oa) {
var pa = oa > 0 ? (I[oa - 1].x + na.x) / 2 : 0, qa = oa < I.length - 1 ? (I[oa + 1].x + na.x) / 2 : x.vao;
var ra = Math.abs(qa - pa) / x.co; if (ra > J) J = ra;
var sa = { x: na.x, vaos: [], zonas: {}, sucZona: 0, suc: 0 };
for (var ta = 0; ta < x.zs.length - 1; ta++) {
var ua = m(v.vento, "cobertura", pa, qa, x.zs[ta], x.zs[ta + 1]); if (ua.pre > K) K = ua.pre; if (ua.suc < M) M = ua.suc;
var va = o(v.vento, "cobertura", pa, qa, x.zs[ta], x.zs[ta + 1], ua.suc), wa = va ? Math.min(ua.suc, va.w) : ua.suc;
if (wa < L) L = wa; if (ua.suc < sa.sucZona) sa.sucZona = ua.suc; if (wa < sa.suc) sa.suc = wa;
if (va) { sa.vaos.push(ta + 1); va.itens.forEach(function (xa) { var ya = sa.zonas[xa.zona]; if (!ya || xa.p < ya.p) sa.zonas[xa.zona] = xa; }); }
}
N.push(sa);
});
var O = x.aguas === 2 ? Math.ceil(I.length / 2) : I.length;
var P = s({ tipo: "terca", L: x.esp, s: J, gSup: E, gPlano: F, q: H, P: f(v.concentrada, 1.0), wPre: K, wSuc: L, th: x.th, nLinhaTirante: O }, D);
if (P.ok) {
P.nLinhas = I.length; P.comprimentoTotal = I.length * x.Lt; P.pesoTotal = P.comprimentoTotal * P.massa;
B.push({ tema: "Terças", decisao: P.perfil + " biapoiadas entre pórticos (" + h(x.esp, 2) + " m), " + P.linhas + " linha(s) de correntes por vão", motivo: "o Ue mais leve do catálogo que passa na NBR 14762 (gravidade e sucção) e nas flechas; faixa de " + h(J, 2) + " m" });
} else A.push("Terças: " + P.motivo + ". " + P.sugestao);
P.cpeMedio = r(v.vento, N, M, L, "terça", function (na) { return "x = " + h(na.x, 2) + " m"; }, B);
var Q = {}, R = y.fechamentos || {};
function S(na) { var oa = String((R[na] || {}).tipo || "telha").toLowerCase(); return /telha|misto/.test(oa) && T(na).length > 0; }
function T(na) {
var oa = na === "esquerda" ? x.travE : na === "direita" ? x.travD : na === "frente" ? x.travF : x.travB, pa = R[na] || {};
var qa = /misto/.test(String(pa.tipo || "")) ? f(pa.alturaAlvenaria, 0) : -1;
return (oa || []).filter(function (ra) { return ra >= qa - 1e-6; });
}
function U(na, oa) { var pa = [0].concat(na).concat([oa]), qa = 0; for (var ra = 1; ra < pa.length - 1; ra++) qa = Math.max(qa, (pa[ra + 1] - pa[ra - 1]) / 2); return qa || 2; }
var V = ["esquerda", "direita"].filter(S);
if (V.length) {
var W = 0, X = 0, Y = 0, Z = 0, _ = 0, $ = [];
V.forEach(function (na) {
for (var oa = 0; oa < x.zs.length - 1; oa++) {
var pa = m(v.vento, na, x.zs[oa], x.zs[oa + 1], 0, 0); W = Math.max(W, pa.pre); Y = Math.min(Y, pa.suc);
var qa = o(v.vento, na, x.zs[oa], x.zs[oa + 1], 0, 0, pa.suc), ra = qa ? Math.min(pa.suc, qa.w) : pa.suc; X = Math.min(X, ra);
var sa = { f: na, vao: oa + 1, vaos: qa ? [oa + 1] : [], zonas: {}, sucZona: pa.suc, suc: ra }; if (qa) sa.zonas[qa.itens[0].zona] = qa.itens[0]; $.push(sa);
}
Z = Math.max(Z, U(T(na), x.H)); _ = Math.max(_, T(na).length);
});
var aa = s({ tipo: "travessa", L: x.esp, s: Z, gSup: G, gPlano: 0, q: 0, wPre: W, wSuc: X, th: Math.PI / 2, nLinhaTirante: _ }, D);
if (aa.ok) { var ba = 0; V.forEach(function (na) { ba += T(na).length; }); aa.nLinhas = ba; aa.comprimentoTotal = ba * x.Lt; aa.pesoTotal = aa.comprimentoTotal * aa.massa; aa.faces = V; }
else A.push("Travessas laterais: " + aa.motivo + ". " + aa.sugestao);
aa.cpeMedio = r(v.vento, $, Y, X, "travessa lateral", function (na) { return "(" + na.f + ", vão " + na.vao + ")"; }, B);
Q.lateral = aa;
}
var ca = ["frente", "fundo"].filter(S);
if (ca.length) {
var da = 0, ea = 0, fa = 0, ga = 0, ha = 0, ia = 0, ja = [];
ca.forEach(function (na) {
var oa = [0].concat((na === "frente" ? x.tapF : x.tapB) || []).concat([x.vao]);
for (var pa = 1; pa < oa.length; pa++) {
da = Math.max(da, oa[pa] - oa[pa - 1]); var qa = m(v.vento, na, oa[pa - 1], oa[pa], 0, 0); ea = Math.max(ea, qa.pre); ga = Math.min(ga, qa.suc);
var ra = o(v.vento, na, oa[pa - 1], oa[pa], 0, 0, qa.suc), sa = ra ? Math.min(qa.suc, ra.w) : qa.suc; fa = Math.min(fa, sa);
var ta = { f: na, vao: pa, vaos: ra ? [pa] : [], zonas: {}, sucZona: qa.suc, suc: sa }; if (ra) ta.zonas[ra.itens[0].zona] = ra.itens[0]; ja.push(ta);
}
ha = Math.max(ha, U(T(na), x.H)); ia = Math.max(ia, T(na).length);
});
var ka = s({ tipo: "travessa", L: da, s: ha, gSup: G, gPlano: 0, q: 0, wPre: ea, wSuc: fa, th: Math.PI / 2, nLinhaTirante: ia }, D);
if (ka.ok) { var la = 0; ca.forEach(function (na) { la += T(na).length; }); ka.nLinhas = la; ka.comprimentoTotal = la * x.vao; ka.pesoTotal = ka.comprimentoTotal * ka.massa; ka.faces = ca; }
else A.push("Travessas dos oitões: " + ka.motivo + ". " + ka.sugestao);
ka.cpeMedio = r(v.vento, ja, ga, fa, "travessa do oitão", function (na) { return "(" + na.f + ", vão " + na.vao + ")"; }, B);
Q.oitao = ka;
}
["lateral", "oitao"].forEach(function (na) {
var oa = Q[na]; if (oa && oa.ok) B.push({ tema: "Travessas " + (na === "lateral" ? "laterais" : "dos oitões"), decisao: oa.perfil + " (vão " + h(oa.vao, 2) + " m), " + oa.linhas + " linha(s) de tirantes por vão", motivo: "o Ue mais leve que passa no vento (pressão e sucção) e no peso do fechamento" });
});
var ma = 0; [P, Q.lateral, Q.oitao].forEach(function (na) { if (na && na.ok) ma += na.pesoTotal || 0; });
return { ok: !!(P && P.ok) && ["lateral", "oitao"].every(function (na) { return !Q[na] || Q[na].ok; }), tercas: P, travessas: Q, pesoTotal: ma, avisos: A, decisoes: B, aco: D.id };
}
var u = { dimensionar: t, dimensionarBarra: s, candidatos: l, ventoFaixa: m, localFaixa: o, OPC: n, LIM: k, GAMA: j };
a.AcoSecundarias = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
