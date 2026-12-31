/*RA:0cbdb33196dc8bb90481827bddcfa721:5f4a2f87de1e0c29ad979dc374946a46*/
(function (a) {
"use strict";
function b(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { } } return null; }
function c(s) { return Array.isArray(s) ? s : []; }
function d(s, t) { var u = Number(s); return s != null && s !== "" && isFinite(u) ? u : t; }
function e(s) { return Math.round(s * 10000) / 10000; }
function f(s) { return Math.round(s * 100); }
function g(s) { return JSON.parse(JSON.stringify(s)); }
var h = { ok: "#2e9e4f", falha: "#d23c3c", "fora-norma": "#f59e0b" };
var i = { ok: "atende", falha: "REPROVADA", "fora-norma": "atende, FORA da NBR 6118:2023 (habilitado pelo RT)", "sem-calculo": "sem cálculo" };
function j(s, t, u) { return { op: "ajustar", id: s, campos: { perfil: { forma: "ret", b: e(t), h: e(u) } } }; }
function k(s, t, u, v) {
var w = c(s.ed);
if (s.tipo !== "macica") return { ok: false, motivo: "laje " + (s.tipo === "trelicada" ? "treliçada: a altura certa é a da tabela do fabricante" : "do tipo " + s.tipo + ": fora do motor") };
if (w.length !== 4) return { ok: false, motivo: "laje não retangular (" + w.length + " bordas): fica nas charneiras do C1" };
var x = w.map(function (F) { return F.L; });
if (Math.abs(x[0] - x[2]) > 0.02 * Math.max(x[0], x[2]) || Math.abs(x[1] - x[3]) > 0.02 * Math.max(x[1], x[3])) return { ok: false, motivo: "laje não retangular (lados opostos diferentes)" };
var y = x[0] <= x[1] ? [0, 2] : [1, 3], z = x[0] <= x[1] ? [1, 3] : [0, 2], A = Math.min(x[0], x[1]), B = Math.max(x[0], x[1]), C = d(s.h, 0.1);
var D = t.cargas && t.cargas.usos ? t.cargas.usos[s.id] : null;
if (!D) return { ok: false, motivo: "sem a sobrecarga de uso da laje" };
var E = D.gKNm2 != null && isFinite(D.gKNm2);
return { ok: true, aviso: E ? null : "laje " + (s.marca || s.id) + ": sem a carga permanente do C1 — usado o padrão 25·h + 1,0 kN/m² (peso próprio + revestimento)", e: { id: s.id, marca: s.marca, lx: A, ly: B, h: C, fck: u, caa: v, g: E ? D.gKNm2 : 25 * C + 1.0, q: D.qKNm2,
usoLaje: s.balanco ? "balanco" : (D.usoLaje || "piso"), balanco: !!s.balanco, umaDirecao: !!s.umaDirecao,
bordas: { x: [w[z[0]].tipo, w[z[1]].tipo], y: [w[y[0]].tipo, w[y[1]].tipo] } } };
}
function l(s) {
var t = s && s.modelo, u = {};
if (!t) return u;
var v = 0.03, w = {}, x = t.pecas && t.pecas.pilares ? t.pecas.pilares : {}, y = t.pecas && t.pecas.vigas ? t.pecas.vigas : {};
c(t.nos).forEach(function (D) { w[D.id] = D; });
var z = c(t.barras);
function A(D, E) { var F = E.x - D.x, G = E.z - D.z, H = Math.sqrt(F * F + G * G); return H > 1e-9 ? [F / H, G / H] : null; }
var B = null;
function C(D, E, F) {
var G = null; B = null;
Object.keys(x).forEach(function (H) {
var I = x[H]; if (D.y < I.base - 0.05 || D.y > I.top + 0.05) return;
var J = D.x - I.cx, K = D.z - I.cz, L = J * Math.cos(I.rotY) - K * Math.sin(I.rotY), M = J * Math.sin(I.rotY) + K * Math.cos(I.rotY);
if (Math.abs(L) > I.comp / 2 + v || Math.abs(M) > I.esp / 2 + v) return;
var N = Math.abs(Math.cos(I.rotY) * E[0] - Math.sin(I.rotY) * E[1]), O = Math.abs(Math.sin(I.rotY) * E[0] + Math.cos(I.rotY) * E[1]);
var P = I.comp * N + I.esp * O; if (G == null || P > G) { G = P; B = H; }
});
if (G != null) return G;
B = null;
Object.keys(y).forEach(function (H) {
var I = y[H]; if (H === F || Math.abs(D.y - I.y) > 0.05) return;
var J = I.B.x - I.A.x, K = I.B.z - I.A.z, L = J * J + K * K; if (L < 1e-9) return;
var M = ((D.x - I.A.x) * J + (D.z - I.A.z) * K) / L; if (M < -0.001 || M > 1.001) return;
var N = Math.sqrt(Math.pow(I.A.x + J * M - D.x, 2) + Math.pow(I.A.z + K * M - D.z, 2)); if (N > v) return;
var O = Math.sqrt(L), P = Math.abs(E[0] * (K / O) - E[1] * (J / O)); if (P < 0.2) return;
var Q = I.b / P; if (G == null || Q > G) G = Q;
});
return G;
}
z.forEach(function (D) {
if (D.tipo !== "viga" || D.rigida) return;
var E = w[D.ni], F = w[D.nj], G = E && F ? A(E, F) : null; if (!G) return;
var H = {};
[["esq", D.ni, E, G, D.partida && !D.ptoI], ["dir", D.nj, F, [-G[0], -G[1]], D.partida && !D.ptoJ]].forEach(function (I) {
if (I[4]) { var J = C(I[2], I[3], D.peca); H[I[0]] = J != null ? { tipo: "intermediario", larg: J } : { tipo: "intermediario" }; return; }
var K = z.some(function (N) {
if (N === D || N.tipo !== "viga" || N.rigida || (N.ni !== I[1] && N.nj !== I[1])) return false;
var O = w[N.ni], P = w[N.nj], Q = A(N.ni === I[1] ? O : P, N.ni === I[1] ? P : O); return !!Q && Q[0] * I[3][0] + Q[1] * I[3][1] < -0.99;
});
if (K) { var L = C(I[2], I[3], D.peca); H[I[0]] = L != null ? { tipo: "intermediario", larg: L } : { tipo: "intermediario" }; return; }
var M = C(I[2], I[3], D.peca);
H[I[0]] = M != null ? { tipo: "extremo", larg: M, pilar: B, d: I[3] } : { tipo: "extremo" };
});
u[D.id] = { apoios: H };
});
return u;
}
function m(s, t, u, v, w, x) {
var y = w.rodar(s, { fck: t, agregado: "granito", estacoes: 21, lajesPorTabela: true, permitirPilar12: u });
if (!y.ok) return { ok: false, motivo: y.motivo, an: y };
var z = x.dimensionarDeAnalise(y, { caa: v, porBarra: l(y) }), A = {};
y.modelo.barras.forEach(function (C) { A[C.id] = C.peca; });
var B = {};
if (z.ok) c(z.vigas).forEach(function (C) { B[A[C.id] || C.id] = C; });
return { ok: z.ok, motivo: z.motivo, an: y, dv: z, porPeca: B };
}
function n(s, t) {
t = t || {};
var u = b("ConcAnalise", "./concanalise.js"), v = b("ConcPilar", "./concpilar.js"), w = b("ConcViga", "./concviga.js"), x = b("ConcLaje", "./conclaje.js"), y = b("ConcLanc", "./conclanc.js"), z = b("BimEdit", "./bimedit.js");
function A(fa) { return { feito: true, resultado: fa, passo: function () { return this; }, restantes: function () { return 0; }, feitos: 0, rotulo: "" }; }
if (!u || !v || !w || !x) return A({ ok: false, motivo: "Os módulos do cálculo de concreto (C1–C4) não carregaram." });
var B = c(s && s.caixas), C = B.some(function (fa) { return fa && fa.conc && (fa.conc.papel === "pilar" || fa.conc.papel === "viga" || fa.conc.papel === "laje"); });
if (!C) return A({ ok: false, motivo: "Não há estrutura lançada: rode o Sugerir estrutura antes de calcular." });
var D = d(t.fck, y && y.crit ? y.crit("fckPadraoMPa", 25) : 25), E = d(t.caa, 2), F = t.permitirPilar12 === true, G = [], H = [], I = [];
var J = [], K = { feito: false, resultado: null, feitos: 0, rotulo: "" }, L = null, M = null, N = null, O = null, P = {}, Q = [], R = {}, S = false; var T = [];
function U(fa) { J.length = 0; K.resultado = fa; }
function V(fa, ga) { J.push({ rot: fa, fn: ga }); }
function W(fa) { J = fa.concat(J); }
V("Pórtico (C1) e vigas (C2)", function () {
L = m(s, D, F, E, u, w);
if (!L.ok && !L.an.ok) return U({ ok: false, motivo: "A análise do pórtico (C1) não fechou: " + L.motivo, avisos: c(L.an && L.an.avisos) });
M = L.an; G = G.concat(c(M.avisos));
O = v.dimensionarDeAnalise(M, { caa: E, permitirPilar12: F, fatiado: true });
var fa = [];
if (O.fatiado) { for (var ga = 0; ga < O.total; ga++) fa.push({ rot: "Pilar " + (ga + 1) + " de " + O.total + " (C4)", fn: function () { O.passo(); } }); }
fa.push({ rot: "Pilares: fechando", fn: X }, { rot: "Vigas (C2)", fn: Y });
W(fa);
});
function X() {
N = O.fatiado ? O.fechar() : O;
B.forEach(function (fa) { if (fa) P[String(fa.id)] = fa; });
if (!N.ok) G.push("Pilares (C4): " + N.motivo);
c(N.pilares).forEach(function (fa) {
var ga = P[String(fa.id)], ha = ga ? f(d(ga.espessura, 0)) + " × " + f(d(ga.comprimento, 0)) : (fa.secao ? Math.round(fa.secao.hy) + " × " + Math.round(fa.secao.hx) : "");
var ia = fa.semCalculo ? "sem-calculo" : (!fa.ok || !fa.atende ? "falha" : (fa.foraNorma ? "fora-norma" : "ok")), ja = { id: String(fa.id), marca: fa.marca || (ga && ga.marca) || "", tipo: "pilar", estado: ia, aproveitamento: fa.aproveitamento, secao: ha, motivo: fa.ok ? "" : fa.motivo };
if (ia === "falha" && fa.sugestao && fa.sugestao.ok) {
ja.sugestao = { texto: "passar para " + f(fa.sugestao.hx) + " × " + f(fa.sugestao.hy) + " cm — " + fa.sugestao.texto, secao: f(fa.sugestao.hx) + " × " + f(fa.sugestao.hy), ops: [j(fa.id, fa.sugestao.hx, fa.sugestao.hy)] };
}
if (ia === "falha" && !fa.ok && !ja.sugestao && ga && y && y.crit) {
var ka = f(d(ga.comprimento, 0)), la = f(d(ga.espessura, 0)), ma = Math.min(ka, la), na = Math.max(ka, la), oa = Math.max(ma, y.crit("pilarLadoEspecialCm", 14)), pa = Math.max(na, Math.ceil(y.crit("pilarAreaMinimaCm2", 360) / oa));
if (ma < y.crit("pilarLadoEspecialCm", 14) || ma * na < y.crit("pilarAreaMinimaCm2", 360)) {
ja.sugestao = { texto: "passar para " + oa + " × " + pa + " cm (o mínimo da NBR 6118:2023, 13.2.3: lado 14 cm e área 360 cm²)", secao: oa + " × " + pa, ops: [j(fa.id, ka >= la ? pa / 100 : oa / 100, ka >= la ? oa / 100 : pa / 100)] };
}
}
if (ia === "fora-norma") ja.motivo = "fora da NBR 6118:2023, 13.2.3 — habilitado pelo RT";
I.push(ja);
});
}
function Y() {
if (!L.ok) G.push("Vigas (C2): " + L.motivo);
B.forEach(function (ja) {
if (!ja || !ja.conc || ja.conc.papel !== "viga") return;
var ka = L.porPeca[String(ja.id)];
var la = b("ConcMemorial", "./concmemorial.js"), ma = ka ? (la && la.reprovada ? la.reprovada(ka, "viga") : (!ka.atende || ka.incompleto === true)) : false;
var na = { id: String(ja.id), marca: ja.marca || "", tipo: "viga", estado: ka ? (ma ? "falha" : "ok") : "sem-calculo", incompleta: !!(ka && ka.atende && ka.incompleto), aproveitamento: ka ? ka.aproveitamento : null, secao: f(d(ja.espessura, 0)) + " × " + f(d(ja.altura, 0)), motivo: ka ? (ka.atende && ka.incompleto ? (c(ka.pendencias).filter(function (oa) { return /largura do apoio/.test(oa); })[0] || "largura do apoio não informada: a ancoragem não foi conferida") : "") : "a viga não entrou no modelo do pórtico" };
if (ka && !ka.atende) { na.motivo = c(ka.avisos)[0] || "reprovada em flexão, cortante, flecha ou fissuração"; Q.push(na); }
I.push(na);
});
var fa = [], ga = [], ha = {};
Q.forEach(function (ja) {
var ka = L.porPeca[ja.id], la = ka ? Z(ka) : [];
if (la.length && !$(ka)) { la.forEach(function (ma) { if (ma.pilar != null) (ha[ma.pilar] = ha[ma.pilar] || []).push({ p: ja, a: ma }); }); }
else ga.push(ja);
});
if (ga.length && z && c(t.ops).length) {
ga.forEach(function (ja) { R[ja.id] = ja; });
for (var ia = 5; ia <= 30; ia += 5) fa.push({ rot: "Vigas reprovadas: +" + ia + " cm de altura", fn: ba(ia) });
fa.push({ rot: "Vigas reprovadas: fechando", fn: function () { Object.keys(R).forEach(function (ja) { R[ja].motivo += " — até +30 cm de altura não fechou: o engenheiro concebe outra solução"; }); } });
} else if (ga.length) G.push("Sem as operações do editor não dá para sugerir a seção das vigas reprovadas.");
if (z && c(t.ops).length) Object.keys(ha).forEach(function (ja) { fa.push({ rot: "Alargar o apoio (pilar " + ((P[ja] && P[ja].marca) || ja) + ")", fn: function () { aa(ja, ha[ja]); } }); });
else if (Object.keys(ha).length) G.push("Sem as operações do editor não dá para sugerir o alargamento do apoio.");
c(M.modelo.lajes).forEach(function (ja) { fa.push({ rot: "Laje " + (ja.marca || ja.id) + " (C3)", fn: function () { ca(ja); } }); });
fa.push({ rot: "Fechando o resultado", fn: ea });
W(fa);
}
function Z(fa) {
var ga = l(M), ha = [];
c(fa.tramos).forEach(function (ia) {
["esq", "dir"].forEach(function (ja) {
var ka = ia.apoios && ia.apoios[ja]; if (!ka || ka.tipo !== "extremo") return;
var la = _(ka); if (!la) return;
var ma = ga[ia.id] && ga[ia.id].apoios && ga[ia.id].apoios[ja];
ha.push({ barra: ia.id, lado: ja, need: la + (ia.entrada ? ia.entrada.cobrimento : 0), pilar: ma && ma.pilar != null ? String(ma.pilar) : null, d: ma && ma.d });
});
});
return ha;
}
function _(fa) {
var ga = 0; if (fa && fa.comGancho && fa.comGancho.cabe === false) ga = fa.comGancho.trechoMin.valor;
if (fa && fa.negativa && !fa.negativa.cabe) ga = Math.max(ga, fa.negativa.trecho);
return ga;
}
function $(fa) {
return c(fa.tramos).some(function (ga) { return !ga.ok || c(ga.verificacoes).some(function (ha) { return ha.valor > 1 + 1e-9 && !/^Ancoragem no apoio/.test(ha.nome); }); });
}
function aa(fa, ga) {
var ha = P[fa], ia = M.modelo && M.modelo.pecas && M.modelo.pecas.pilares ? M.modelo.pecas.pilares[fa] : null;
if (!ha || !ia) return;
var ja = f(d(ha.comprimento, 0)), ka = f(d(ha.espessura, 0)), la = ha.marca || fa, ma = Math.cos(ia.rotY), na = Math.sin(ia.rotY);
var oa = I.filter(function (Da) { return Da.tipo === "pilar" && Da.id === String(ha.id) && Da.sugestao && Da.sugestao.ops && Da.sugestao.ops[0] && Da.sugestao.ops[0].campos && Da.sugestao.ops[0].campos.perfil; })[0], pa = null;
if (oa) { pa = oa.sugestao.ops[0]; ja = f(pa.campos.perfil.b); ka = f(pa.campos.perfil.h); }
function qa(Da) { return { u: Math.abs(ma * Da.a.d[0] - na * Da.a.d[1]), w: Math.abs(na * Da.a.d[0] + ma * Da.a.d[1]) }; }
var ra = [], sa = true, ta = ja, ua = ka, va = true;
ga.forEach(function (Da) {
var Ea = qa(Da), Fa = ka * Ea.u + ja * Ea.w;
if (Fa + 1e-9 < Da.a.need) sa = false;
if (Ea.u >= 0.99) ta = Math.max(ta, Math.ceil(Da.a.need - 1e-9)); else if (Ea.w >= 0.99) ua = Math.max(ua, Math.ceil(Da.a.need - 1e-9)); else va = false;
});
if (sa && ja !== ka) ra.push({ b: ka, h: ja, texto: "girar o pilar " + la + " (" + ka + " × " + ja + " em vez de " + ja + " × " + ka + " cm): o lado maior fica ao longo da viga e o apoio passa a caber a ancoragem" });
if (va && (ta !== ja || ua !== ka)) ra.push({ b: ta, h: ua, texto: "aumentar o lado do pilar " + la + " ao longo da viga (seção " + ta + " × " + ua + " cm em vez de " + ja + " × " + ka + " cm): a ancoragem da armadura no apoio extremo pede " + Math.max.apply(null, ga.map(function (Da) { return Math.ceil(Da.a.need - 1e-9); })) + " cm (NBR 6118:2023, 18.3.2.4.1)" });
var wa = {}; Q.forEach(function (Da) { wa[Da.id] = 1; });
for (var xa = 0; xa < ra.length; xa++) {
var ya = ra[xa], za = j(ha.id, ya.b / 100, ya.h / 100), Aa = null;
try { Aa = z.aplicar(g(c(t.ops).concat(pa ? [pa] : [], [za])), t.niveis ? { niveis: t.niveis } : undefined); } catch (Da) { Aa = null; }
if (!Aa) continue;
var Ba = m(Aa, D, F, E, u, w); if (!Ba.porPeca) continue;
var Ca = ga.every(function (Da) {
var Ea = Ba.porPeca[Da.p.id], Fa = Ea && c(Ea.tramos).filter(function (Ha) { return Ha.id === Da.a.barra; })[0], Ga = Fa && Fa.apoios && Fa.apoios[Da.a.lado];
return !!Ga && !_(Ga);
});
Object.keys(L.porPeca).forEach(function (Da) { var Ea = L.porPeca[Da], Fa = Ba.porPeca[Da]; if (Ea && Ea.atende && !(Fa && Fa.atende)) Ca = false; });
if (!Ca) continue;
ga.forEach(function (Da) {
var Ea = { texto: "alargar o apoio: " + ya.texto, secao: ya.b + " × " + ya.h, ops: [za], pecas: [Da.p.id, String(ha.id)] };
if (Da.p.sugestao && Da.p.sugestao.ops.length) { Ea.texto = Da.p.sugestao.texto + "; " + Ea.texto; Ea.ops = Da.p.sugestao.ops.concat(Ea.ops); Ea.secao = Da.p.sugestao.secao + "+" + Ea.secao; Ea.pecas = Da.p.sugestao.pecas.concat(Ea.pecas); }
Da.p.sugestao = Ea;
});
if (oa) { oa.sugestao = { texto: oa.sugestao.texto + "; e, para a viga ancorar, " + ya.texto, secao: ya.b + " × " + ya.h, ops: [za] }; }
return;
}
ga.forEach(function (Da) { if (!Da.p.sugestao && Da.p.motivo.indexOf("apoio maior") < 0) Da.p.motivo += " — girar ou aumentar o pilar " + la + " não fechou: o engenheiro concebe outra solução (apoio maior)"; });
}
function ba(fa) {
return function () {
if (S || !Object.keys(R).length) return;
var ga = {}, ha = [];
B.forEach(function (ka) {
if (!ka || !R[String(ka.id)]) return;
var la = d(ka.altura, 0), ma = d(ka.espessura, 0.15);
ga[String(ka.id)] = { b: ma, h: la + fa / 100 }; ha.push(j(ka.id, ma, la + fa / 100));
});
var ia = null; try { ia = z.aplicar(g(c(t.ops).concat(ha)), t.niveis ? { niveis: t.niveis } : undefined); } catch (ka) { ia = null; }
if (!ia) { S = true; return; }
var ja = m(ia, D, F, E, u, w);
if (!ja.ok && !ja.dv) return;
Object.keys(R).forEach(function (ka) {
var la = ja.porPeca && ja.porPeca[ka];
if (la && la.atende) {
var ma = ga[ka];
R[ka].sugestao = { texto: "aumentar a altura para " + f(ma.h) + " cm (seção " + f(ma.b) + " × " + f(ma.h) + ", o topo fica; conferida de novo no pórtico)", secao: f(ma.b) + " × " + f(ma.h), ops: [j(ka, ma.b, ma.h)] };
delete R[ka];
}
});
};
}
function ca(fa) {
var ga = P[String(fa.id)], ha = k(fa, M, D, E), ia = { id: String(fa.id), marca: fa.marca || (ga && ga.marca) || "", tipo: "laje", aproveitamento: null, secao: "h " + Math.round(d(fa.h, 0) * 100) };
if (!ha.ok) { ia.estado = "sem-calculo"; ia.motivo = ha.motivo; I.push(ia); return; }
if (ha.aviso && G.indexOf(ha.aviso) < 0) G.push(ha.aviso);
var ja = null; try { ja = x.dimensionarLaje(ha.e, { agregado: "granito" }); } catch (ka) { ja = { ok: false, motivo: String((ka && ka.message) || ka) }; } if (ja && ja.ok) T.push({ res: ja, lm: fa });
if (!ja || !ja.ok) { ia.estado = "sem-calculo"; ia.motivo = (ja && ja.motivo) || "o motor da laje não fechou"; I.push(ia); return; }
ia.aproveitamento = ja.aproveitamento; ia.estado = ja.atende ? "ok" : "falha";
if (!ja.atende) ia.motivo = c(ja.avisos)[0] || "reprovada (flexão, cortante, flecha ou fissuração)";
I.push(ia);
}
function da() {
var fa = [], ga = [];
B.forEach(function (ha) {
if (!ha || !ha.conc || ha.conc.papel !== "viga") return;
var ia = L.porPeca[String(ha.id)]; if (!ia) return;
var ja = false, ka = false, la = ha.marca || ia.marca || String(ha.id);
c(ia.tramos).forEach(function (ma) {
if (ma.topoTrocado) ja = true;
["esq", "dir"].forEach(function (na) { var oa = ma.apoios && ma.apoios[na]; if (oa && oa.negativa && !oa.negativa.cabe) ka = true; });
});
if (ka) ga.push(la); else if (ja) fa.push(la);
});
return { trocadas: fa, reprovadas: ga };
}
function ea() {
var fa = {}, ga = { ok: 0, falha: 0, foraNorma: 0, semCalculo: 0, total: I.length };
I.forEach(function (ia) {
if (ia.estado === "ok") ga.ok++; else if (ia.estado === "falha") ga.falha++; else if (ia.estado === "fora-norma") ga.foraNorma++; else ga.semCalculo++;
if (h[ia.estado]) fa["edit:" + ia.id] = h[ia.estado];
});
c(N.pendencias).concat(c(L.dv && L.dv.pendencias)).forEach(function (ia) { if (H.indexOf(ia) < 0) H.push(ia); });
var ha = (w && L.dv && L.dv.rotulo) || (N && N.rotulo) || "Cálculo de apoio";
K.resultado = { ok: true, topoRever: da(), rotulo: ha, fck: D, caa: E, permitirPilar12: F, pecas: I, pintura: fa, resumo: ga, avisos: G, pendencias: H, memorialPilar12: N.memorialPilar12 || null,
gammaZ: c(M.gammaZ), tempoMs: M.tempoMs,
assinaturaModelo: p(s) };
q(K.resultado, { an: M, dv: L.dv, dp: N, lajes: T });
}
K.restantes = function () { return J.length; };
K.passo = function () {
if (K.feito) return K;
var fa = J.shift();
if (fa) { K.rotulo = fa.rot; try { fa.fn(); } catch (ga) { U({ ok: false, motivo: "O cálculo parou no passo “" + fa.rot + "”: " + String((ga && ga.message) || ga) }); } K.feitos++; }
if (!J.length) K.feito = true;
return K;
};
return K;
}
function o(s, t) {
var u = n(s, t);
while (!u.feito) u.passo();
return u.resultado;
}
function p(s) {
var t = ""; try { t = JSON.stringify(c(s && s.caixas), function (w, x) { return typeof x === "function" || (w === "armadura" && x && typeof x.arm === "string") ? undefined : x; }); } catch (w) { t = String(c(s && s.caixas).length); }
var u = 0x811c9dc5, v; for (v = 0; v < t.length; v++) { u ^= t.charCodeAt(v); u = (u + ((u << 1) + (u << 4) + (u << 7) + (u << 8) + (u << 24))) >>> 0; }
return "m" + c(s && s.caixas).length + "-" + t.length + "-" + u.toString(16);
}
function q(s, t) { Object.defineProperty(s, "motor", { value: t, enumerable: false, writable: true, configurable: true }); return s; }
var r = { assinaturaDe: p, ocultarMotor: q, VERSAO: 1, COR: h, ROTULO_ESTADO: i, rodar: o, iniciar: n, entradaLaje: k, apoiosDeModelo: l };
a.ConcCalcular = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
