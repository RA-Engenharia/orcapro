/*RA:bdd290a720190e8d7015c8af7efff2be:12dd710a99b4ff874edfa85533d9b3d6*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) {} } return null; }
function c() { return b("AcoSecao", "./acosecao.js"); }
function d() { return b("PerfisAco", "./perfisaco.js"); }
function e() { return b("AcoMateriais", "./acomateriais.js"); }
function f() { return b("AcoCargas", "./acocargas.js"); }
function g(t, u) { if (t == null || t === "") return u; var v = Number(t); return isFinite(v) ? v : u; }
function h(t) { return Array.isArray(t) ? t : []; }
function i(t, u) { if (t == null || !isFinite(t)) return "—"; u = u == null ? 2 : u; return (Math.round(t * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ","); }
function j(t) { return Math.round(t * 1e6) / 1e6; }
var k = {
geometria: { vao: 20, comprimento: 40, espacamento: 6, peDireito: 6, inclinacaoPct: 10, aguas: 2, base: "engastada", tipoPortico: "alma-cheia" },
perfis: { pilar: "W 310 x 38,7 Gerdau", viga: "W 310 x 32,7 Gerdau", tapamento: "W 200 x 15,0 Gerdau", escora: "auto", terca: "auto", travessa: "auto", contravento: "auto" },
acos: { perfil: "ASTM A572 Gr.50", frio: "NBR 6650 CF-26", barra: "ASTM A36" },
cobertura: { telhaPeso: null, telhaVaoMax: null, telhaNome: "telha de aço trapezoidal", permanenteExtra: 0.10, empocamentoVerificado: false },
fechamentos: {
esquerda: { tipo: "telha" }, direita: { tipo: "telha" }, frente: { tipo: "telha" }, fundo: { tipo: "telha" }
},
contraventamento: "auto",
maoFrancesa: "auto",
acrescimoLigacoes: 0.05,
espTercaMax: 2.5, espTravessaMax: 2.0, espTapamentoMax: 6.0, comprimentoContraventado: 60
};
function l(t, u) { var v = {}; Object.keys(t || {}).forEach(function (w) { v[w] = t[w]; }); Object.keys(u || {}).forEach(function (w) { if (u[w] != null) v[w] = (typeof u[w] === "object" && !Array.isArray(u[w]) && t && typeof t[w] === "object") ? l(t[w], u[w]) : u[w]; }); return v; }
function m(t) {
var u = d(), v = c(); if (!u || !v || !t) return null;
var w = u.obter(t); if (!w) return null;
var x = v.dePerfil(w, w.forma); if (!x) return null;
return { nome: w.nome, mm: x, A: x.A * 1e-6, Iz: x.Ix * 1e-12, Iy: x.Iy * 1e-12, J: x.J * 1e-12, massa: g(w.massa, x.massa), forma: w.forma, cat: w };
}
function n(t) { var u = c(), v = u.barraRedonda(t); return { nome: "Barra redonda Ø " + i(t, 1) + " mm", mm: v, A: v.A * 1e-6, Iz: v.Ix * 1e-12, Iy: v.Iy * 1e-12, J: v.J * 1e-12, massa: v.massa, forma: "circ" }; }
function o(t, u) {
var v = t.geometria, w = g(v.vao, 20), x = g(v.comprimento, 40), y = g(v.peDireito, 6), z = g(v.inclinacaoPct, 10) / 100, A = g(v.aguas, 2) === 1 ? 1 : 2;
var B = Math.atan(z), C = Math.cos(B);
var D = Math.max(1, Math.round(x / g(v.espacamento, 6))), E = x / D, F = [];
for (var G = 0; G <= D; G++) F.push(j(G * E));
u.push({ tema: "Pórticos", decisao: (D + 1) + " pórticos a cada " + i(E, 2) + " m", motivo: "comprimento " + i(x, 2) + " m dividido no espaçamento mais próximo do pedido (" + i(g(v.espacamento, 6), 2) + " m)" });
var H = g(t.cobertura.telhaVaoMax, null), I = Math.min(g(t.espTercaMax, 2.5), H || 99);
var J = A === 2 ? w / 2 : w, K = J / C, L = Math.max(1, Math.ceil(K / I - 1e-9)), M = K / L;
u.push({ tema: "Terças", decisao: (L + 1) * A + " linhas de terça, a cada " + i(M, 2) + " m na água (" + i(M * C, 2) + " m em planta)",
motivo: H ? "vão máximo da " + (t.cobertura.telhaNome || "telha") + " na carga do projeto = " + i(H, 2) + " m" + (H > I ? " (limitado a " + i(I, 2) + " m)" : "") : "sem tabela de vão da telha: limite de partida " + i(I, 2) + " m" });
var N = []; for (var O = 0; O <= L; O++) N.push(j(O * M * C));
function P(aa) {
var ba = t.fechamentos[aa] || {}, ca = ba.tipo === "misto" ? g(ba.alturaAlvenaria, 3) : 0;
if (!(ba.tipo === "telha" || ba.tipo === "misto")) return [];
var da = y - ca, ea = Math.max(1, Math.ceil(da / g(t.espTravessaMax, 2.0) - 1e-9)), fa = da / ea, ga = [];
for (var ha = (ba.tipo === "misto" ? 0 : 1); ha < ea; ha++) ga.push(j(ca + ha * fa));
return ga;
}
var Q = P("esquerda"), R = P("direita"), S = P("frente"), T = P("fundo");
if (Q.length || R.length) u.push({ tema: "Travessas de fechamento", decisao: "laterais: " + (Q.length ? Q.map(function (aa) { return i(aa, 2); }).join("; ") + " m (esquerda)" : "sem (esquerda)") + "; " + (R.length ? R.map(function (aa) { return i(aa, 2); }).join("; ") + " m (direita)" : "sem (direita)"), motivo: "espaçamento ≤ " + i(g(t.espTravessaMax, 2), 2) + " m (vão da telha de fechamento); a travessa trava a mesa de fora do pilar" });
function U(aa) {
var ba = t.fechamentos[aa] || {}; if (!ba.tipo || ba.tipo === "aberto") return [];
var ca = Math.max(0, Math.ceil(w / g(t.espTapamentoMax, 6) - 1e-9) - 1), da = [];
for (var ea = 1; ea <= ca; ea++) da.push(j(w * ea / (ca + 1)));
return da;
}
var V = U("frente"), W = U("fundo");
if (V.length || W.length) u.push({ tema: "Colunas de tapamento", decisao: V.length + " no oitão da frente e " + W.length + " no do fundo", motivo: "oitão fechado: o vão das travessas do oitão fica ≤ " + i(g(t.espTapamentoMax, 6), 1) + " m; a coluna leva o vento do oitão para a base e para o contraventamento da cobertura" });
var X = [0]; if (D > 1) X.push(D - 1);
var Y = g(t.comprimentoContraventado, 60);
if (x > Y && D > 3) { var Z = Math.floor(x / Y); for (var _ = 1; _ <= Z; _++) { var $ = Math.round(D * _ / (Z + 1)); if (X.indexOf($) < 0 && $ > 0 && $ < D - 1) X.push($); } }
X.sort(function (aa, ba) { return aa - ba; });
if (S.length || T.length) u.push({ tema: "Travessas dos oitões", decisao: "frente: " + (S.length ? S.map(function (aa) { return i(aa, 2); }).join("; ") + " m" : "sem") + "; fundo: " + (T.length ? T.map(function (aa) { return i(aa, 2); }).join("; ") + " m" : "sem"), motivo: "seguram a telha do oitão e TRAVAM as colunas de tapamento no eixo fraco (sem elas a coluna flamba de lado)" });
return { vao: w, Lt: x, H: y, i: z, th: B, co: C, aguas: A, nV: D, esp: E, zs: F, nT: L, sT: M, xsT: N, travE: Q, travD: R, travF: S, travB: T, tapF: V, tapB: W, vaosCV: X };
}
function p(t, u) { if (t.aguas === 2) return t.H + t.i * Math.min(u, t.vao - u); return t.H + t.i * u; }
function q(t) {
var u = l(k, t || {}), v = [], w = [], x = [];
var y = o(u, v);
var z = e(), A = function (ba) { return z ? (z.aco(u.acos[ba] || z.PADRAO[ba]) || z.padrao(ba)) : { id: "?", fy: 345, fu: 450 }; };
var B = z ? z.CONST.E * 1000 : 2e8, C = z ? z.CONST.G * 1000 : 7.7e7;
var D = m(u.perfis.pilar), E = m(u.perfis.viga), F = m(u.perfis.tapamento);
if (!D || !E) return { ok: false, motivo: "Perfil do pilar ou da viga não encontrado no catálogo (" + u.perfis.pilar + " / " + u.perfis.viga + ")." };
var G = u.perfis.escora && u.perfis.escora !== "auto" ? m(u.perfis.escora) : null;
if (!G) G = { nome: "Terça (escora)", A: 7e-4, Iz: 2e-6, Iy: 3e-7, J: 1e-9, massa: 5.5, forma: "frio", mm: null };
var H = g(u.contraventoDiametro, 12.5), I = (u.contraventamento === "X-cantoneira" && u.perfis.contravento && u.perfis.contravento !== "auto") ? m(u.perfis.contravento) : n(H);
var J = [], K = [], L = [], M = {}, N = {}, O = [];
function P(ba, ca, da, ea) { if (M[ba] != null) return ba; M[ba] = J.length; J.push({ id: ba, x: j(ca), y: j(da), z: j(ea) }); return ba; }
function Q(ba) { K.push(ba); return ba.id; }
function R(ba) { O.push(ba); return ba; }
var S = { i: { rx: true, ry: true, rz: true }, j: { ry: true, rz: true } };
var T = u.geometria.base === "engastada" ? { ux: true, uy: true, uz: true, ry: true, rz: true } : { ux: true, uy: true, uz: true, ry: true };
var U = A("perfil");
var V = [];
y.zs.forEach(function (ba, ca) {
var da = { k: ca, z: ba, pilares: [], vigas: [] };
var ea = y.aguas === 2 ? [0, 1] : [0, 1];
ea.forEach(function (ga) {
var ha = ga ? y.vao : 0, ia = ga && y.aguas === 1 ? y.H + y.i * y.vao : y.H;
var ja = (ga ? y.travD : y.travE).filter(function (qa) { return qa < ia - 1e-6; });
var ka = ca === 0 ? y.travF : (ca === y.nV ? y.travB : []);
var la = ja.concat(ka.filter(function (qa) { return qa < ia - 1e-6 && ja.every(function (ra) { return Math.abs(ra - qa) > 1e-6; }); })).sort(function (qa, ra) { return qa - ra; });
var ma = ["B" + ca + (ga ? "R" : "L")];
P(ma[0], ha, 0, ba);
la.forEach(function (qa) { var ra = ja.indexOf(qa); ma.push(P(ra >= 0 ? "T" + ca + (ga ? "R" : "L") + ra : "TG" + ca + (ga ? "R" : "L") + "_" + Math.round(qa * 1000), ha, qa, ba)); });
ma.push(P("E" + ca + (ga ? "R" : "L"), ha, ia, ba));
L.push({ no: ma[0], ux: T.ux, uy: T.uy, uz: T.uz, ry: T.ry, rz: T.rz });
var na = [];
for (var oa = 0; oa + 1 < ma.length; oa++) na.push(Q({ id: "P" + ca + (ga ? "R" : "L") + "_" + oa, i: ma[oa], j: ma[oa + 1], secao: { A: D.A, Iy: D.Iy, Iz: D.Iz, J: D.J }, E: B, G: C, vy: [ga ? -1 : 1, 0, 0], nElem: 2 }));
var pa = R({ id: "P" + ca + (ga ? "R" : "L"), papel: "pilar", grupo: "pilar", segs: na, nos: ma, L: ia, secao: D, aco: U, k: ca, lado: ga,
flambagem: { Lx: ia, Ly: ja.length ? Math.max.apply(null, [ja[0]].concat(ja.map(function (qa, ra) { return ra ? qa - ja[ra - 1] : qa; })).concat([ia - ja[ja.length - 1]])) : ia },
travamentos: { menos: ja.slice(), mais: [] } });
pa.flambagem.Lz = pa.flambagem.Ly;
da.pilares.push(pa);
});
function fa(ga, ha, ia, ja) {
var ka = y.xsT.map(function (va) { return ha + ja * va; }).filter(function (va) { return ja > 0 ? va <= ia + 1e-6 : va >= ia - 1e-6; });
var la = (ca === 0 ? y.tapF : ca === y.nV ? y.tapB : []).filter(function (va) { return (va - Math.min(ha, ia)) > 1e-6 && (Math.max(ha, ia) - va) > 1e-6; });
ka = ka.concat(la).sort(function (va, wa) { return ja > 0 ? va - wa : wa - va; }).filter(function (va, wa, xa) { return !wa || Math.abs(va - xa[wa - 1]) > 1e-6; });
var ma = ka.map(function (va, wa) {
if (wa === 0) return (ha === 0 ? "E" + ca + "L" : "E" + ca + "R");
if (y.aguas === 2 && Math.abs(va - y.vao / 2) < 1e-6) return P("C" + ca, va, p(y, va), ba);
if (y.aguas === 1 && Math.abs(va - y.vao) < 1e-6) return "E" + ca + "R";
return P("V" + ca + ga + "_" + wa, va, p(y, va), ba);
});
var na = [(ka[ka.length - 1] - ka[0]), p(y, ka[ka.length - 1]) - p(y, ka[0]), 0], oa = Math.sqrt(na[0] * na[0] + na[1] * na[1]);
var pa = [na[0] / oa, na[1] / oa, 0], qa = [-pa[1] * (ja > 0 ? 1 : -1) * (ja > 0 ? 1 : 1), pa[0] * (ja > 0 ? 1 : 1), 0];
qa = [-pa[1], pa[0], 0]; if (qa[1] < 0) qa = [pa[1], -pa[0], 0];
var ra = [];
for (var sa = 0; sa + 1 < ma.length; sa++) ra.push(Q({ id: "V" + ca + ga + "_" + sa, i: ma[sa], j: ma[sa + 1], secao: { A: E.A, Iy: E.Iy, Iz: E.Iz, J: E.J }, E: B, G: C, vy: qa, nElem: 2 }));
var ta = y.xsT.map(function (va) { return va / y.co; }).filter(function (va) { return va > 1e-6 && va < oa - 1e-6; });
var ua = R({ id: "V" + ca + ga, papel: "viga", grupo: "viga", segs: ra, nos: ma, L: oa, secao: E, aco: U, k: ca,
flambagem: { Lx: oa, Ly: y.sT, Lz: y.sT }, travamentos: { mais: ta, menos: [] } });
da.vigas.push(ua);
return ua;
}
if (y.aguas === 2) { fa("L", 0, y.vao / 2, 1); fa("R", y.vao, y.vao / 2, -1); }
else fa("L", 0, y.vao, 1);
V.push(da);
});
var W = [];
y.xsT.forEach(function (ba, ca) {
var da = y.aguas === 2 ? [["L", ba], ["R", y.vao - ba]] : [["L", ba]];
da.forEach(function (ea) {
if (y.aguas === 2 && ea[0] === "R" && Math.abs(ea[1] - y.vao / 2) < 1e-6) return;
var fa = [];
y.zs.forEach(function (ga, ha) {
var ia = ca === 0 ? "E" + ha + ea[0] : (y.aguas === 2 && Math.abs(ea[1] - y.vao / 2) < 1e-6 ? "C" + ha : (y.aguas === 1 && ca === y.nT ? "E" + ha + "R" : "V" + ha + ea[0] + "_" + ca));
if (M[ia] == null) { ia = null; }
fa.push(ia);
});
W.push({ x: ea[1], q: ca, nos: fa, beiral: ca === 0 });
});
});
function X(ba, ca, da) { for (var ea = 0; ea < J.length; ea++) { var fa = J[ea]; if (Math.abs(fa.x - ba) < 1e-5 && Math.abs(fa.y - ca) < 1e-5 && Math.abs(fa.z - da) < 1e-5) return fa.id; } return null; }
W.forEach(function (ba) { ba.nos = y.zs.map(function (ca) { return X(ba.x, p(y, ba.x), ca); }); });
W.forEach(function (ba, ca) {
for (var da = 0; da + 1 < y.zs.length; da++) {
if (!ba.nos[da] || !ba.nos[da + 1]) continue;
Q({ id: (ba.beiral ? "BE" : "ES") + ca + "_" + da, i: ba.nos[da], j: ba.nos[da + 1], secao: { A: G.A, Iy: G.Iy, Iz: G.Iz, J: G.J }, E: B, G: C, vy: [0, 1, 0], libera: S, semPeso: true });
}
});
[["L", y.travE], ["R", y.travD]].forEach(function (ba) {
ba[1].forEach(function (ca, da) {
for (var ea = 0; ea + 1 < y.zs.length; ea++) {
var fa = "T" + ea + ba[0] + da, ga = "T" + (ea + 1) + ba[0] + da;
if (M[fa] == null || M[ga] == null) continue;
Q({ id: "TR" + ba[0] + da + "_" + ea, i: fa, j: ga, secao: { A: G.A, Iy: G.Iy, Iz: G.Iz, J: G.J }, E: B, G: C, vy: [0, 1, 0], libera: S, semPeso: true });
}
});
});
var Y = [];
[[0, y.tapF, 1], [y.nV, y.tapB, -1]].forEach(function (ba) {
var ca = ba[0];
ba[1].forEach(function (da, ea) {
if (!F) return;
var fa = X(da, p(y, da), y.zs[ca]); if (!fa) return;
var ga = P("BT" + ca + "_" + ea, da, 0, y.zs[ca]);
L.push({ no: ga, ux: true, uy: true, uz: true, ry: true });
var ha = p(y, da), ia = (ca === 0 ? y.travF : y.travB).filter(function (pa) { return pa < ha - 0.3; });
var ja = [ga].concat(ia.map(function (pa) { return P("TT" + ca + "_" + ea + "_" + Math.round(pa * 1000), da, pa, y.zs[ca]); })).concat([fa]), ka = [];
for (var la = 0; la + 1 < ja.length; la++) ka.push(Q({ id: "TP" + ca + "_" + ea + "_" + la, i: ja[la], j: ja[la + 1], secao: { A: F.A, Iy: F.Iy, Iz: F.Iz, J: F.J }, E: B, G: C, vy: [0, 0, ba[2]], nElem: 2, libera: la + 2 === ja.length ? { j: { ry: true, rz: true } } : undefined }));
var ma = [0].concat(ia).concat([ha]), na = 0; for (var oa = 1; oa < ma.length; oa++) na = Math.max(na, ma[oa] - ma[oa - 1]);
Y.push(R({ id: "TP" + ca + "_" + ea, papel: "tapamento", grupo: "tapamento", segs: ka, nos: ja, L: ha, secao: F, aco: U, k: ca, x: da,
flambagem: { Lx: ha, Ly: na, Lz: na }, travamentos: { mais: [], menos: ia.slice() } }));
});
});
[[0, y.travF], [y.nV, y.travB]].forEach(function (ba) {
var ca = ba[0], da = y.zs[ca];
ba[1].forEach(function (ea) {
var fa = [0].concat((ca === 0 ? y.tapF : y.tapB).filter(function (ia) { return ea < p(y, ia) - 0.3; })).concat([y.vao]);
var ga = fa.map(function (ia) { return X(ia, ea, da); });
for (var ha = 0; ha + 1 < ga.length; ha++) {
if (!ga[ha] || !ga[ha + 1]) continue;
Q({ id: "TO" + ca + "_" + Math.round(ea * 1000) + "_" + ha, i: ga[ha], j: ga[ha + 1], secao: { A: G.A, Iy: G.Iy, Iz: G.Iz, J: G.J }, E: B, G: C, vy: [0, 1, 0], libera: S, semPeso: true });
}
});
});
var Z = u.contraventamento === "auto" ? "X-barra" : u.contraventamento;
if (u.contraventamento === "auto") v.push({ tema: "Contraventamento", decisao: "X de barra redonda (só tração) nos vãos " + y.vaosCV.map(function (ba) { return (ba + 1) + "º"; }).join(", ") + ", nas duas paredes e na cobertura", motivo: "estabilidade longitudinal e caminho do vento do oitão até a fundação; galpões acima de " + i(g(u.comprimentoContraventado, 60), 0) + " m ganham vão contraventado intermediário" });
var _ = 0;
if (Z === "nenhum") {
x.push({ tipo: "estabilidade-longitudinal", texto: "Sem contraventamento, o galpão não tem como resistir às forças longitudinais (vento no oitão, imperfeições): a estrutura fica instável na direção do comprimento.",
solucoes: [{ id: "X-barra", texto: "X de barra redonda nos vãos extremos (o usual, mais leve)" }, { id: "X-cantoneira", texto: "X de cantoneira nos vãos extremos" }, { id: "portico", texto: "Pórtico de travamento (viga do beiral ligada rígida aos pilares) nos vãos extremos — libera o vão para portão" }] });
} else if (Z === "portico") {
y.vaosCV.forEach(function (ba) {
["L", "R"].forEach(function (ca) {
var da = "E" + ba + ca, ea = "E" + (ba + 1) + ca;
Q({ id: "PT" + ba + ca, i: da, j: ea, secao: { A: E.A, Iy: E.Iy, Iz: E.Iz, J: E.J }, E: B, G: C, vy: [0, 1, 0], nElem: 2 });
_++;
});
});
v.push({ tema: "Contraventamento das paredes", decisao: "pórtico de travamento nos vãos contraventados (viga do beiral com ligação rígida)", motivo: "escolha do usuário (sem X nas paredes)" });
}
if (Z === "X-barra" || Z === "X-cantoneira" || Z === "portico") {
y.vaosCV.forEach(function (ba) {
if (Z !== "portico") ["L", "R"].forEach(function (fa) {
var ga = "B" + ba + fa, ha = "B" + (ba + 1) + fa, ia = "E" + ba + fa, ja = "E" + (ba + 1) + fa;
[[ga, ja], [ha, ia]].forEach(function (ka, la) { Q({ id: "XP" + ba + fa + la, i: ka[0], j: ka[1], secao: { A: I.A, Iy: I.Iy, Iz: I.Iz, J: I.J }, E: B, G: C, tracao: true, papel: "contravento" }); _++; });
});
var ca = Math.max(1, Math.round(y.esp / y.sT));
var da = W.filter(function (fa) { return fa.q % ca === 0 || fa.q === y.nT; });
var ea = {};
da.forEach(function (fa) {
var ga = y.aguas === 2 && Math.abs(fa.x - y.vao / 2) < 1e-6;
if (y.aguas === 1 || fa.x <= y.vao / 2 + 1e-6) (ea.L = ea.L || []).push(fa);
if (y.aguas === 2 && (fa.x >= y.vao / 2 - 1e-6 || ga)) (ea.R = ea.R || []).push(fa);
});
Object.keys(ea).forEach(function (fa) {
var ga = ea[fa].sort(function (ma, na) { return fa === "L" ? ma.x - na.x : na.x - ma.x; });
for (var ha = 0; ha + 1 < ga.length; ha++) {
var ia = ga[ha].nos[ba], ja = ga[ha].nos[ba + 1], ka = ga[ha + 1].nos[ba], la = ga[ha + 1].nos[ba + 1];
if (!ia || !ja || !ka || !la) continue;
[[ia, la], [ja, ka]].forEach(function (ma, na) { Q({ id: "XC" + ba + fa + ha + "_" + na, i: ma[0], j: ma[1], secao: { A: I.A, Iy: I.Iy, Iz: I.Iz, J: I.J }, E: B, G: C, tracao: Z !== "X-cantoneira" ? true : true, papel: "contravento" }); _++; });
}
});
});
}
var $ = {
pilar: { papel: "pilar", perfil: D.nome, aco: U, membros: [] }, viga: { papel: "viga", perfil: E.nome, aco: U, membros: [] },
tapamento: { papel: "tapamento", perfil: F ? F.nome : null, aco: U, membros: [] },
contravento: { papel: "tirante", perfil: I.nome, aco: A("barra"), barras: K.filter(function (ba) { return ba.papel === "contravento"; }).map(function (ba) { return ba.id; }) }
};
O.forEach(function (ba) { if ($[ba.grupo]) $[ba.grupo].membros.push(ba.id); });
var aa = { nos: J, barras: K, apoios: L, casos: [] };
return { ok: !x.length, problemas: x, par: u, layout: y, modelo: aa, membros: O, grupos: $, decisoes: v, avisos: w,
secoes: { pilar: D, viga: E, tapamento: F, escora: G, contravento: I }, linhasTerca: W, nContraventos: _ };
}
function r(t, u, v) {
var w = t.layout, x = t.modelo, y = t.par, z = [], A = t.decisoes;
var B = {}; x.nos.forEach(function (Q) { B[Q.id] = Q; });
var C = t.linhasTerca.slice().sort(function (Q, R) { return Q.x - R.x; });
function D(Q) {
var R = C.indexOf(Q), S = R > 0 ? (C[R - 1].x + Q.x) / 2 : (w.aguas === 2 || Q.x < 1e-6 ? 0 : Q.x), T = R < C.length - 1 ? (C[R + 1].x + Q.x) / 2 : (w.aguas === 2 ? w.vao : w.vao);
if (R === 0) S = 0; if (R === C.length - 1) T = w.vao;
return [S, T];
}
function E(Q) { var R = Q > 0 ? (w.zs[Q - 1] + w.zs[Q]) / 2 : 0, S = Q < w.zs.length - 1 ? (w.zs[Q] + w.zs[Q + 1]) / 2 : w.Lt; return [R, S]; }
var F = x.barras.filter(function (Q) { return !Q.semPeso; }).map(function (Q) { return Q.id; });
var G = 1 + g(y.acrescimoLigacoes, 0.05);
var H = [{ tipo: "pesoProprio", fator: G, barras: F }], I = [];
var J = [];
var K = g(u.telhaPeso, 0.05), L = g(u.permanenteExtra, 0.10), M = g(u.tercaMassa, 6) * 9.81 / 1000;
C.forEach(function (Q) {
var R = D(Q), S = R[1] - R[0];
Q.nos.forEach(function (T, U) {
if (!T) return;
var V = E(U), W = V[1] - V[0];
H.push({ tipo: "no", no: T, F: [0, -M * W, 0, 0, 0, 0] });
I.push({ tipo: "no", no: T, F: [0, -(K / w.co) * S * W, 0, 0, 0, 0] });
if (L > 0) J.push({ tipo: "no", no: T, F: [0, -L * S * W, 0, 0, 0, 0] });
});
});
var N = g(u.fechamentoPeso, 0.06) + g(u.travessaMassa, 5) * 9.81 / 1000 / g(y.espTravessaMax, 2);
t.membros.filter(function (Q) { return Q.papel === "pilar"; }).forEach(function (Q) {
var R = y.fechamentos[Q.lado ? "direita" : "esquerda"] || {}; if (!(R.tipo === "telha" || R.tipo === "misto")) return;
var S = E(Q.k), T = S[1] - S[0], U = R.tipo === "misto" ? g(R.alturaAlvenaria, 3) : 0;
Q.segs.forEach(function (V) {
var W = x.barras.filter(function (_) { return _.id === V; })[0], X = B[W.i].y, Y = B[W.j].y;
var Z = Math.max(0, Math.min(1, (U - X) / (Y - X)));
if (Z < 1) I.push({ tipo: "barra", barra: V, q: [0, -N * T, 0], a: Z, b: 1 });
});
});
z.push({ id: "G", tipo: "G", categoria: "G-metalica", nome: "Permanente — estrutura metálica", cargas: H });
z.push({ id: "G2", tipo: "G", categoria: "G-industrializado", nome: "Permanente — telhas e fechamentos", cargas: I });
if (J.length) z.push({ id: "G3", tipo: "G", categoria: "G-removivel", nome: "Permanente removível — instalações, forro, placas solares (γ 1,50; favorável 0)", cargas: J });
var O = [], P = g(u.sobrecarga, 0.25);
C.forEach(function (Q) {
var R = D(Q), S = R[1] - R[0];
Q.nos.forEach(function (T, U) { if (!T) return; var V = E(U); O.push({ tipo: "no", no: T, F: [0, -P * S * (V[1] - V[0]), 0, 0, 0, 0] }); });
});
z.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "Sobrecarga de cobertura", cargas: O });
if (v && h(v.casos).length && typeof v.pressao === "function") {
v.casos.forEach(function (Q) {
var R = [];
C.forEach(function (W) {
var X = D(W);
W.nos.forEach(function (Y, Z) {
if (!Y) return;
var _ = E(Z), $ = 0, aa = 0;
for (var ba = 0; ba < 4; ba++) for (var ca = 0; ca < 4; ca++) {
var da = X[0] + (ba + 0.5) / 4 * (X[1] - X[0]), ea = _[0] + (ca + 0.5) / 4 * (_[1] - _[0]);
$ += g(v.pressao(Q.id, "cobertura", da, ea), 0); aa++;
}
var fa = $ / aa, ga = (X[1] - X[0]) / w.co * (_[1] - _[0]);
var ha = w.aguas === 1 || W.x < w.vao / 2 - 1e-6, ia = w.aguas === 2 && Math.abs(W.x - w.vao / 2) < 1e-6;
var ja = Math.sin(w.th), ka = Math.cos(w.th), la = ia ? [0, 1, 0] : (ha ? [-ja, ka, 0] : [ja, ka, 0]);
R.push({ tipo: "no", no: Y, F: [-fa * ga * la[0], -fa * ga * la[1], 0, 0, 0, 0] });
});
});
var S = typeof v.atrito === "function" ? v.atrito(Q.id) : null;
if (S && g(S.total, 0) > 0) {
var T = [], U = 0;
C.forEach(function (W) {
var X = D(W);
W.nos.forEach(function (Y, Z) {
if (!Y) return;
var _ = E(Z), $ = S.eixo === "z" ? _[0] : X[0], aa = S.eixo === "z" ? _[1] : X[1];
var ba = Math.max(0, Math.min(aa, S.fim) - Math.max($, S.inicio)); if (ba <= 0) return;
var ca = ba * (S.eixo === "z" ? (X[1] - X[0]) : (_[1] - _[0])); T.push([Y, ca]); U += ca;
});
});
var V = /[−-]/.test(String(S.sentido)) ? -1 : 1;
T.forEach(function (W) { var X = g(S.total, 0) * W[1] / U * V; R.push({ tipo: "no", no: W[0], F: S.eixo === "z" ? [0, 0, X, 0, 0, 0] : [X, 0, 0, 0, 0, 0] }); });
}
t.membros.filter(function (W) { return W.papel === "pilar"; }).forEach(function (W) {
var X = W.lado ? "direita" : "esquerda", Y = y.fechamentos[X] || {};
if (!Y.tipo || Y.tipo === "aberto") return;
var Z = E(W.k), _ = 0; for (var $ = 0; $ < 6; $++) _ += g(v.pressao(Q.id, X, Z[0] + ($ + 0.5) / 6 * (Z[1] - Z[0]), 0), 0);
var aa = _ / 6, ba = aa * (Z[1] - Z[0]) * (W.lado ? -1 : 1);
W.segs.forEach(function (ca) { R.push({ tipo: "barra", barra: ca, q: [ba, 0, 0] }); });
});
[["frente", 0, 1], ["fundo", w.nV, -1]].forEach(function (W) {
var X = y.fechamentos[W[0]] || {}; if (!X.tipo || X.tipo === "aberto") return;
var Y = t.membros.filter(function (_) { return _.papel === "tapamento" && _.k === W[1]; }).sort(function (_, $) { return 0; });
var Z = [0].concat((W[1] === 0 ? w.tapF : w.tapB)).concat([w.vao]);
Z.forEach(function (_, $) {
var aa = $ ? (Z[$ - 1] + _) / 2 : 0, ba = $ < Z.length - 1 ? (_ + Z[$ + 1]) / 2 : w.vao, ca = 0;
for (var da = 0; da < 6; da++) ca += g(v.pressao(Q.id, W[0], aa + (da + 0.5) / 6 * (ba - aa), 0), 0);
var ea = ca / 6 * (ba - aa) * W[2];
if ($ === 0 || $ === Z.length - 1) {
var fa = t.membros.filter(function (ha) { return ha.papel === "pilar" && ha.k === W[1] && ha.lado === ($ ? 1 : 0); })[0];
if (fa) fa.segs.forEach(function (ha) { R.push({ tipo: "barra", barra: ha, q: [0, 0, ea] }); });
} else {
var ga = Y[$ - 1]; if (ga) ga.segs.forEach(function (ha) { R.push({ tipo: "barra", barra: ha, q: [0, 0, ea] }); });
}
});
});
z.push({ id: Q.id, tipo: "W", nome: Q.nome || Q.id, direcao: Q.direcao, cargas: R });
});
}
x.casos = z;
return z;
}
var s = { PADRAO: k, galpao: q, cargas: r, secaoDe: m, barraRedonda: n, layout: o, yTelhado: p };
a.AcoModelo = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
