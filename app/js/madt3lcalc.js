/*RA:30f1d9655fe31b6af2911e06f6a4d5e6:a74756da360eb35a11793e6a0e97281b*/
(function (a) {
"use strict";
function b(S, T) { return a[S] || (typeof require === "function" ? require("./" + T) : null); }
var c = b("MadT3L", "madt3l.js"), d = b("MadT3Calc", "madt3calc.js"), e = c._util, f = e.D, g = e.ext, h = e.hyp, i = e.r2, j = e.br, k = e.copia, l = e.norm;
var m = d.perfilFn, n = d.modulos, o = d.durClasse, p = d.modeloSemFalha, q = d.diagNo, r = d.slipDiag, s = d.slipTerca, t = d.pressaoParede, u = d.vigaEspigao, v = d.torcaoFR, w = d.excent, x = d.maxGap, y = null;
var z = 10 * 0.0075,
A = 7850 * 9.80665 / 1000 * 0.00065 * 0.70, B = g({}, d.T3_LIM, { RC: { hMax: 0.48, bMax: 0.24 }, CB: { hMax: 0.48, bMax: 0.24 } });
var C = function (S, T, U) { return S === "F" ? [0, U, -T] : S === "B" ? [0, U, T] : S === "W" ? [-T, U, 0] : [T, U, 0]; };
function D(S) { return JSON.stringify(S, function (T, U) { return (T.charAt(0) === "_" && T !== "") ? undefined : U; }); }
function E(S, T, U, V) { return 2 * (1 + Math.cos(Math.PI / V)) * Math.PI * Math.PI * S * 1e3 * T / Math.pow(U, 3); }
function F(S) {
var T = f(), U = {}; Object.keys(S).forEach(function (W) { if (W.charAt(0) !== "_") U[W] = S[W]; });
U.classe = U.classe || "mlc:GL24h"; U.umidade = U.umidade || 2; U.limVao = U.limVao || 300; U.limBalanco = U.limBalanco || 150; U.pesoMLC = U.pesoMLC != null ? U.pesoMLC : 5.0;
U.cargas = g({ outros: 0 }, U.cargas || {}); U.passo = g({ largura: 0.02, altura: 0.04 }, U.passo || {}); U.limites = g({}, B, U.limites || {});
var V = T.MM.classe2022(U.classe); if (V.incompleta) throw new Error("madmateriais: classe " + U.classe + " incompleta — " + V.incompleta);
U.params = c.parametros(U.params); return U;
}
var G = { 0: 90, 90: 0, 180: 270, 270: 180 };
var H = { frente: "esquerda", esquerda: "frente", fundo: "direita", direita: "fundo" };
function I(S, T, U) {
var V = f(), W = T.p, X = T.info, Y = Math.atan(W.incl) * 180 / Math.PI, Z = X.Hp - W.baseZ, _ = W.a < W.c - 1e-9;
var $ = _ ? { a: W.c, b: W.a, h: Z, hCumeeira: X.hA - W.baseZ, inclinacaoGraus: Y, cobertura: "duas-aguas" } : { a: W.a, b: W.c, h: Z, hCumeeira: X.hA - W.baseZ, inclinacaoGraus: Y, cobertura: "duas-aguas" };
var aa = g({ nervuras: "retangulares" }, (S.vento && S.vento.geometria) || {}, $), ba = g({}, S.vento, { geometria: aa }), ca = JSON.stringify(ba) + "|" + W.a + "|" + W.b + "|" + W.c + "|" + W.bb;
if (S._vento && S._ventoKey === ca) return S._vento;
if (!ba.faces) { ba.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (ja) { ba.faces[ja] = { fechada: true, vedacao: "misto" }; }); U.push("T3L: faces do vento não informadas — adotadas as 4 fechadas (vedação mista, permeável)."); }
var da = ba.faces;
if (_) { var ea = {}; Object.keys(H).forEach(function (ja) { ea[ja] = da[H[ja]]; }); ba = g({}, ba, { faces: ea }); }
var fa = V.VE.calcular(ba, { todasDirecoes: true, obliquos: true });
if (!fa.ok) throw new Error("vento: " + JSON.stringify(fa.erros));
if (_) {
var ga = function (ja) {
ja.direcao = G[ja.direcao]; if (ja.barlavento) ja.barlavento = ja.barlavento.map(function (la) { return G[la]; });
if (ja.pressao && ja.pressao.paredes) { var ka = {}; Object.keys(ja.pressao.paredes).forEach(function (la) { ka[H[la] || la] = ja.pressao.paredes[la]; }); ja.pressao.paredes = ka; }
if (ja.id) ja.id = ja.id.replace(/^V(-?\d+)/, function (la, ma) { return "V" + G[Number(ma)]; }); return ja;
};
fa.casos = fa.casos.map(ga); if (fa.cpi) fa.cpi.forEach(function (ja) { ja.direcao = G[ja.direcao]; });
U.push("T3L: a < c — vento do retângulo circunscrito calculado no quadro transposto (c × a) e devolvido ao quadro global.");
}
function ha(ja, ka, la, ma) {
var na = g({ nervuras: "retangulares" }, (S.vento && S.vento.geometria) || {}, { a: ja, b: ka, h: Z, hCumeeira: la - W.baseZ, inclinacaoGraus: Y, cobertura: "duas-aguas" }), oa = g({}, ba, { geometria: na, faces: ma });
var pa = V.VE.calcular(oa, { todasDirecoes: true, obliquos: false, aberturaDominantePropria: true }); if (!pa.ok) throw new Error("vento (asa " + j(ja) + " × " + j(ka) + "): " + JSON.stringify(pa.erros)); return pa;
}
var ia = {}; Object.keys(H).forEach(function (ja) { ia[ja] = da[H[ja]]; });
fa.alas = { A: ha(W.a, W.b, X.hA, da), B: ha(W.c, W.bb, X.hB, ia) };
U.push("T3L: PREMISSA DE VENTO — a NBR 6123:2023 NÃO traz coeficientes para telhado de 4 águas nem em L (só uma e duas águas, Tabelas 5 e 6). Adotado o campo de pressões da Tabela 5 (duas águas) POR ASA, com a cumeeira e o h/b de cada uma (asa A " + j(W.a) + " × " + j(W.b) + " m; asa B " + j(W.c) + " × " + j(W.bb) + " m), aplicado normal a cada água; na água oeste (comum às duas asas) vale a envoltória (maior |p|); os beirais internos (Q e I) são beirais reais, com +0,8·q por baixo a barlavento. " + fa.casos.length + " casos (4 direções × cpi); vento OBLÍQUO não montado; sombreamento entre as asas e o canto côncavo não considerados. A confirmar pelo RT (ou por ensaio em túnel de vento) antes de emitir para execução.");
S._vento = fa; S._ventoKey = ca; return fa;
}
function J(S, T) { if (S.aguaId) return S.aguaId; if (S.id === "CMA") return T.sl === "F" ? "F" : "Q"; if (S.id === "CMB") return T.sl === "E" ? "I" : "W"; return S.agua === "W" ? "W" : null; }
function K(S, T, U, V, W, X) {
var Y = f().D2, Z = S.alas; if (!Z) throw new Error("madt3lcalc: vento sem as asas (rodar lVento)");
function _(fa, ga) { var ha = null; fa.casos.forEach(function (ia) { if (ia.obliquo || ia.direcao !== ga) return; if ((U.cpi == null) !== (ia.cpi == null)) return; var ja = U.cpi == null ? 0 : Math.abs(ia.cpi - U.cpi); if (!ha || ja < ha.dd) ha = { dd: ja, c: ia }; }); return ha && ha.c; }
var $ = _(Z.A, U.direcao), aa = _(Z.B, G[U.direcao]), ba = null, ca = null;
var da = V === "F" || V === "Q" || V === "L" || (V !== "I" && V !== "N" && X <= T.b + 1e-9), ea = V === "I" || V === "N" || V === "W" || V == null;
if (da && $) ba = Y._pressaoTeto({ x0: 0, x1: T.a, y0: 0, y1: T.b }, $, W, X);
if (ea && aa) ca = Y._pressaoTeto({ x0: 0, x1: T.c, y0: 0, y1: T.bb }, aa, X, W);
if (ba == null && ca == null) return 0;
if (ba == null) return ca; if (ca == null) return ba;
return Math.abs(ba) >= Math.abs(ca) ? ba : ca;
}
function L(S, T, U, V, W) {
var X = f(), Y = X.VE, Z = X.D2, _ = T.G, $ = _.p, aa = _.info, ba = $.a, ca = $.c, da = { x0: 0, x1: ba, y0: 0, y1: ca }, ea = T.cs, fa = T.sn, ga = [], ha = S.diagnostico || {};
var ia = T.barras.filter(function (sa) { return sa.mem.faces; }), ja = T.barras.filter(function (sa) { return sa.grupo === "P" || sa.grupo === "PO"; }), ka = [], la = [];
ia.forEach(function (sa) { var ta = 0; sa.mem.faces.forEach(function (ua) { ta += ua.ws; }); ka.push({ tipo: "barra", barra: sa.id, q: [0, -W * ta, 0] }); la.push({ tipo: "barra", barra: sa.id, q: [0, -V.q * ta / aa.sc, 0] }); });
ga.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
T.barras.forEach(function (sa) { if (sa.grupo === "RC") ka.push({ tipo: "barra", barra: sa.id, q: [0, -A, 0] }); });
ga.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "telha + ripas + calha", cargas: ka });
T.barras.forEach(function (sa) { if (sa.grupo === "RC") la.push({ tipo: "barra", barra: sa.id, q: [0, -z, 0] }); });
ga.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de cobertura + água na calha do rincão", cargas: la });
var ma = {}; T.nos.forEach(function (sa) { ma[sa.id] = sa; });
function na(sa, ta) {
var ua = [];
ia.forEach(function (va) {
var wa = ma[va.i], xa = ma[va.j], ya = va.mem, za, Aa = 3;
for (za = 0; za < Aa; za++) {
var Ba = za / Aa, Ca = (za + 1) / Aa, Da = (Ba + Ca) / 2, Ea = wa.x + (xa.x - wa.x) * Da + $.origem.x, Fa = wa.z + (xa.z - wa.z) * Da + $.origem.y, Ga = [0, 0, 0];
ya.faces.forEach(function (Ha) {
var Ia = Ha.ws / aa.sc, Ja = 0, Ka = (ya.g === "CM" && (Ha.sl === "F" || Ha.sl === "B")) ? (Ha.sl === "F" ? -0.01 : 0.01) : 0, La = (ya.g === "CM" && (Ha.sl === "E" || Ha.sl === "W")) ? (Ha.sl === "W" ? -0.01 : 0.01) : 0, Ma = (Ha.sl === "F" || Ha.sl === "B") ? [[0, -Ia / 2 + 0.01], [0, 0], [0, Ia / 2 - 0.01]] : [[-Ia / 2 + 0.01, 0], [0, 0], [Ia / 2 - 0.01, 0]];
Ma.forEach(function (Oa) { var Pa = Ea + Oa[0] + La, Qa = Fa + Oa[1] + Ka; Ja += (ta && Ha.sl === ta.sl && (ta.sl !== "E" || ya.aguaId === "L") && Pa >= 0 && Pa <= ba && Qa >= 0 && Qa <= ca) ? (ta.cpe - sa.cpi) * sa.q : K(U, $, sa, J(ya, Ha), Pa, Qa); }); Ja /= 3;
var Na = C(Ha.sl, fa, ea); Ga[0] += -Ja * Na[0] * Ha.ws; Ga[1] += -Ja * Na[1] * Ha.ws; Ga[2] += -Ja * Na[2] * Ha.ws;
});
ua.push({ tipo: "barra", barra: va.id, q: Ga, a: Ba, b: Ca });
}
});
return ua;
}
function oa(sa) {
var ta = [];
ja.forEach(function (ua) { ua.mem.partes.forEach(function (va) { var wa = t(sa, va[0], va[1]) * va[2], xa = va[0] === "esquerda" ? [0, 0, wa] : va[0] === "direita" ? [0, 0, -wa] : va[0] === "frente" ? [wa, 0, 0] : [-wa, 0, 0]; ta.push({ tipo: "barra", barra: ua.id, q: xa }); }); });
return ta;
}
U.casos.forEach(function (sa, ta) {
var ua = (/cpi0/.test(sa.id) || (!!sa.obliquo && !ha.semObliquoExc));
ga.push({ id: "W" + ta, tipo: "W", direcao: sa.direcao, nome: sa.nome || sa.id, cargas: na(sa).concat(oa(sa)), q: sa.q, cpi0: ua });
});
U.casos.forEach(function (sa, ta) { if ((sa.direcao === 0 || sa.direcao === 180) && sa.cpi < 0) ga.push({ id: "W" + ta + "g", tipo: "W", direcao: sa.direcao, nome: (sa.nome || sa.id) + " + cpe +0,2 na água de cabeceira a barlavento", cargas: na(sa, { sl: sa.direcao === 0 ? "W" : "E", cpe: 0.2 }).concat(oa(sa)), q: sa.q, cpi0: false, extra: true }); });
var pa = function (sa, ta) {
var ua = ta * sa.p, va = [];
ia.forEach(function (wa) {
var xa = wa.mem, ya = ma[wa.i], za = ma[wa.j]; if (xa.d != null && xa.d < -1e-6) return;
var Aa = (ya.x + za.x) / 2 + $.origem.x, Ba = (ya.z + za.z) / 2 + $.origem.y; if (Aa < -0.01 || Aa > ba + 0.01 || Ba < -0.01 || Ba > ca + 0.01) return;
xa.faces.forEach(function (Ca) { var Da = C(Ca.sl, fa, ea); va.push({ tipo: "barra", barra: wa.id, q: [ua * Da[0] * Ca.wsIn, ua * Da[1] * Ca.wsIn, ua * Da[2] * Ca.wsIn] }); });
});
ja.forEach(function (wa) { wa.mem.partes.forEach(function (xa) { var ya = xa[0] === "esquerda" ? [0, 0, -ua * xa[2]] : xa[0] === "direita" ? [0, 0, ua * xa[2]] : xa[0] === "frente" ? [-ua * xa[2], 0, 0] : [ua * xa[2], 0, 0]; va.push({ tipo: "barra", barra: wa.id, q: ya }); }); });
return va;
};
var qa = Y.casoAberturaDominante(U.q); ga.push({ id: "DCPI", tipo: "E", nome: qa.nome, cargas: pa(qa, 1) });
var ra = ha.semDominanteSuccao ? null : Y.casoAberturaDominanteSuccao(U, U.q); if (ra) ga.push({ id: "DCPIS", tipo: "E", nome: ra.nome, cargas: pa(ra, -1), dcpi: ra.cpi });
return ga;
}
function M(S, T) {
var U = f(), V = U.AN, W = U.CA, X = U.MM, Y = U.MD, Z = U.ML, _ = U.VE, $ = D(S), aa = S._pad3;
if (!aa || S._pad3Key !== $) { aa = S._pad3 = F(S); S._pad3Key = $; }
aa._krEf = S._krBase != null ? S._krBase : aa.krBase;
T = k(T); if (!T.RC) T.RC = { b: 0.12, h: 0.30 }; if (!T.CB) T.CB = { b: 0.10, h: 0.24 }; if (!T.LB) T.LB = { b: 0.10, h: 0.10 }; if (!T.DX) T.DX = { b: 0.08, h: 0.12 }; if (!aa.params.vedacaoRigida && !T.DP) T.DP = { b: 0.12, h: 0.12 };
var ba = c.geometria(aa.params), ca = ba.p, da = ba.info, ea = d.montar(aa, ba, T), fa = m(aa), ga = aa.classe, ha = n(X.classe2022(aa.classe)), ia = [];
var ja = W.sobrecargaCobertura(ca.incl * 100, { empocamentoVerificado: !!aa.empocamentoVerificado }), ka = ca.telha.peso + aa.cargas.outros;
if (!ja.ok) throw new Error("sobrecarga de cobertura: " + ja.motivo); (ja.avisos || []).forEach(function (gb) { ia.push(gb); });
var la = I(aa, ba, ia), ma = L(aa, ea, la, ja, ka), na = {}; ea.barras.forEach(function (gb) { na[gb.id] = gb; });
var oa = {}; ma.forEach(function (gb) { var hb = [0, 0, 0]; gb.cargas.forEach(function (ib) { var jb = ib.tipo === "barra" ? na[ib.barra] : null; if (!jb || !ib.q) return; var kb = (ib.b == null ? 1 : ib.b) - (ib.a == null ? 0 : ib.a); for (var lb = 0; lb < 3; lb++) hb[lb] += ib.q[lb] * jb.L * kb; }); oa[gb.id] = hb; });
var pa = ma.filter(function (gb) { return gb.tipo !== "E"; });
var qa = W.combinacoes(pa.map(function (gb) { return { id: gb.id, tipo: gb.tipo, categoria: gb.categoria, direcao: gb.direcao, nome: gb.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var ra = qa.filter(function (gb) { return gb.tipo === "ELU"; });
ma.filter(function (gb) { return gb.tipo === "W" && gb.cpi0; }).forEach(function (gb) { ma.filter(function (hb) { return hb.tipo === "E"; }).forEach(function (hb) { var ib = { G1: 1, G2: 1 }; ib[gb.id] = 1; ib[hb.id] = 1; ra.push({ id: "EXC_" + gb.id + "_" + hb.id, nome: "excepcional: " + gb.nome + " + " + hb.nome, tipo: "ELU", fatores: ib, segundaOrdem: true }); }); });
var sa = { nos: ea.nos, barras: ea.barras, apoios: ea.apoios, casos: ma.map(function (gb) { return { id: gb.id, cargas: gb.cargas }; }) };
var ta = V.analisar(sa, { combinacoes: ra, estacoes: 3, comPCG: true });
if (!ta.ok) throw new Error("análise: " + (ta.motivo || JSON.stringify(ta.avisos)) + q(ea, ta.motivo));
aa._slip = null; aa._slipT = null; var ua = null;
if (!aa._semSlip && (T.DX || T.DP)) {
var va = { DX: 0, DP: 0 }, wa = fa("curta").kmod;
ra.forEach(function (gb) { var hb = ta.combinacoes[gb.id]; if (!hb) return; var ib = wa / fa(o(gb)).kmod; ea.barras.forEach(function (jb) { if (jb.grupo !== "DX" && jb.grupo !== "DP") return; var kb = hb.barras[jb.id] && hb.barras[jb.id].estacoes; if (kb) kb.forEach(function (lb) { va[jb.grupo] = Math.max(va[jb.grupo], Math.max(0, lb.N) * ib); }); }); });
ua = r(aa, T, va, fa, ea.barras); aa._slip = ua;
ea = d.montar(aa, ba, T); sa = { nos: ea.nos, barras: ea.barras, apoios: ea.apoios, casos: sa.casos };
ta = V.analisar(sa, { combinacoes: ra, estacoes: 3, comPCG: true });
}
if (!ta.ok) throw new Error("análise: " + (ta.motivo || JSON.stringify(ta.avisos)) + q(ea, ta.motivo));
var xa = null, ya = null, za = null, Aa = null;
(function () {
var gb = 0, hb = 0, ib = fa("curta").kmod;
ra.forEach(function (jb) { var kb = ta.combinacoes[jb.id]; if (!kb) return; var lb = ib / fa(o(jb)).kmod; ea.barras.forEach(function (mb) { if (mb.grupo !== "T") return; var nb = kb.barras[mb.id] && kb.barras[mb.id].estacoes; if (nb) nb.forEach(function (ob) { gb = Math.max(gb, Math.abs(ob.N) * lb); hb = Math.max(hb, h(ob.Vy, ob.Vz) * lb); }); }); });
xa = s(aa, T, gb, hb, fa); aa._slipT = xa;
ya = d.montar(aa, ba, T, false, "b"); Aa = { nos: ya.nos, barras: ya.barras, apoios: ya.apoios, casos: sa.casos };
za = V.analisar(Aa, { combinacoes: ra, estacoes: 3, comPCG: true });
if (!za.ok) throw new Error("análise (modelo b, estribo da terça com deslizamento): " + (za.motivo || JSON.stringify(za.avisos)) + q(ya, za.motivo));
})();
var Ba = d.montar(aa, ba, T, true), Ca = N(Ba, ba), Da = O(Ba, Ca), Ea = Y.perfilEResist(ga, fa("curta")).f.Eef;
var Fa = { E0ef: Ea, nos: { BS: Ca.BS.length, BI: Ca.BI.length }, asa: {} }, Ga = function (gb) { var hb = 0, ib; for (ib = 1; ib < gb.length; ib++) hb = Math.max(hb, gb[ib] - gb[ib - 1]); return hb; };
["A", "B"].forEach(function (gb) {
var hb = gb === "A" ? da.nH : da.nHB, ib = Ga(gb === "A" ? da.dlA : da.dlB), jb = Fa.asa[gb] = { BS: { m: hb, L1: ib * da.sc, Kbr: Da[gb].BS }, BI: { m: 2 * hb, L1: ib, Kbr: Da[gb].BI } };
["BS", "BI"].forEach(function (kb) { var lb = jb[kb], mb = T[kb]; lb.I2 = mb.h * Math.pow(mb.b, 3) / 12; lb.Kmin = E(Ea, lb.I2, lb.L1, lb.m); lb.ok = lb.Kbr >= lb.Kmin; lb.L0z = lb.L1; lb.razao = lb.Kmin / lb.Kbr; });
});
["BS", "BI"].forEach(function (gb) { var hb = Fa.asa.A[gb], ib = Fa.asa.B[gb]; Fa[gb] = ib.razao > hb.razao ? ib : hb; });
Fa.razao = Math.max(Fa.BS.razao, Fa.BI.razao); Fa.ok = Fa.asa.A.BS.ok && Fa.asa.A.BI.ok && Fa.asa.B.BS.ok && Fa.asa.B.BI.ok; Fa.slip = ua; Fa.semSlip = !ua;
if (!Fa.ok) ia.push("C3: a rigidez K_br,1 do contraventamento (NBR 7190-1:2022, 6.6.2) NÃO atende (asa A: BS " + Math.round(Fa.asa.A.BS.Kbr) + " × " + Math.round(Fa.asa.A.BS.Kmin) + ", BI " + Math.round(Fa.asa.A.BI.Kbr) + " × " + Math.round(Fa.asa.A.BI.Kmin) + "; asa B: BS " + Math.round(Fa.asa.B.BS.Kbr) + " × " + Math.round(Fa.asa.B.BS.Kmin) + ", BI " + Math.round(Fa.asa.B.BI.Kbr) + " × " + Math.round(Fa.asa.B.BI.Kmin) + " kN/m) — o comprimento de flambagem fora do plano NÃO está provado; aumentar as diagonais/pinos.");
p(ta.avisos);
var Ha = fa("curta").kmod, Ia = 1, Ja = { grupos: {}, esbeltez: {}, reacoes: {}, esf: {}, combinacoes: ra.length, kmodRef: Ha, kmod1Ref: fa("curta").kmod1, kmod2Ref: fa("curta").kmod2, avisos: ia, tracoes: { parede: 0, vert: 0, fita: 0 }, cinta: { N: 0, NEq: 0, fim: { N: 0, NEq: 0, S: 0, SEq: 0 } }, porModelo: { a: {}, b: {} }, pontaMI: { N: 0, NEq: 0, S: 0, SEq: 0, PD: 0, PDEq: 0, R: 0, REq: 0 }, espigao: { heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } }, meia: { N: 0, V: 0, NEq: 0, VEq: 0 }, rincao: { cintaC: { N: 0, NEq: 0, S: 0, SEq: 0 }, heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } }, espigao6: { heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } } };
var Ka = "a";
function La(gb, hb) { if (!hb || !hb.esbelto) return; var ib = hb.lambda, jb = Array.isArray(ib) ? ib[0] : ib, kb = Array.isArray(ib) ? ib[1] : ib, lb = Math.max(jb || 0, kb || 0), mb = Ja.esbeltez[gb]; if (!mb || lb > mb.lambdaMax) Ja.esbeltez[gb] = { esbelto: true, eixo: (kb || 0) >= (jb || 0) ? "b" : "h", lambdaMax: lb }; }
function Ma(gb, hb, ib, jb, kb) { if (!Ja.grupos[gb] || hb > Ja.grupos[gb].eta) Ja.grupos[gb] = { eta: hb, onde: ib, comb: jb, governa: kb }; var lb = Ja.porModelo[Ka]; if (lb && (!lb[gb] || hb > lb[gb].eta)) lb[gb] = { eta: hb, onde: ib, comb: jb, governa: kb }; }
var Na = {}, Oa = !!(Fa.ok && T.DP);
Ja.creditoTopo = { aplicado: Oa, motivo: Oa ? "K_br,1 do contraventamento da cobertura e das paredes VERIFICADO nas duas asas (pior caso: banzo superior " + Math.round(Fa.BS.Kbr) + " × " + Math.round(Fa.BS.Kmin) + " kN/m; banzo inferior " + Math.round(Fa.BI.Kbr) + " × " + Math.round(Fa.BI.Kmin) + " kN/m): topo do pilar travado lateralmente, L0 pelo modelo engastado-apoiado" : "K_br,1 NÃO atende ou paredes sem diagonais (vedação rígida informada): SEM crédito de topo travado — pilar em balanço com mola de base" };
ia.push("T3L: " + Ja.creditoTopo.motivo + ".");
function Pa(gb) {
var hb = T[gb.grupo], ib = (aa._krEf !== null && typeof aa._krEf === "object") ? (aa._krEf[gb.grupo] != null ? aa._krEf[gb.grupo] : 1e9) : (aa._krEf != null ? aa._krEf : 1e9), jb = ha.E * hb.b * Math.pow(hb.h, 3) / 12, kb = ha.E * hb.h * Math.pow(hb.b, 3) / 12, lb = gb.grupo + "|" + gb.mem.id;
if (!Na[lb]) { var mb = Math.abs(gb.mem.p1[2] - gb.mem.p0[2]), nb = (Math.PI / 3) * Math.tan(Math.PI / 3) / mb, ob = Oa ? function (pb, qb) { return Y.betaEngastadoApoiado({ C: pb, EI: qb, L: mb }).beta; } : function (pb, qb) { return Y.betaFlambagemMola({ C: pb, EI: qb, L: mb }).beta; };
Na[lb] = [ob(Math.max(ib, nb * jb), jb), ob(Math.max(ib, nb * kb), kb), mb]; }
return Na[lb];
}
var Qa = {}, Ra = {}, Sa = { BS: 0, BI: 0 }; ea.nos.forEach(function (gb) { Qa[gb.id] = gb; });
var Ta = { BS: "BS", MS: "BS", BI: "BI", MI: "BI" };
ea.barras.forEach(function (gb) { if (!Ta[gb.grupo]) return; var hb = Qa[gb.i], ib = Qa[gb.j], jb = Math.sqrt(Math.pow(ib.x - hb.x, 2) + Math.pow(ib.y - hb.y, 2) + Math.pow(ib.z - hb.z, 2)) || 1; [gb.i, gb.j].forEach(function (kb) { if (!Ra[kb]) Ra[kb] = { g: Ta[gb.grupo], t: [(ib.x - hb.x) / jb, (ib.y - hb.y) / jb, (ib.z - hb.z) / jb] }; }); });
var Ua = {}, Va = { BS: 1, BI: 1, PD: 1, DG: 1, MS: 1, MI: 1, MP: 1, MG: 1, T: 1, CM: 1, E: 1, RC: 1, CB: 1, DX: 1, DP: 1, LB: 1, FR: 1 }, Wa = ca.cobertura.travBaixo, Xa = {};
ba.membros.forEach(function (gb) { Xa[gb.id] = x(gb); });
var Ya = {}; ba.membros.forEach(function (gb) { if (gb.g === "E" || gb.g === "RC") { var hb = gb.canto, ib = gb.p1; Ya[gb.id] = hb ? Math.sqrt(Math.pow(ib[0] - hb[0], 2) + Math.pow(ib[1] - hb[1], 2) + Math.pow(ib[2] - da.Hp, 2)) : l(gb.p0, gb.p1); } });
function Za(gb, hb, ib) { var jb = gb.ax, kb = gb.vy, lb = [jb[1] * kb[2] - jb[2] * kb[1], jb[2] * kb[0] - jb[0] * kb[2], jb[0] * kb[1] - jb[1] * kb[0]], mb = [0, 1, 2].map(function (nb) { return hb.N * jb[nb] + hb.Vy * kb[nb] + hb.Vz * lb[nb]; }); return { N: Math.abs(hb.N), S: h(hb.Vy, hb.Vz), H: h(mb[0], mb[2]), V: Math.abs(mb[1]) }; }
[{ M: ea, r: ta, tag: "a" }, { M: ya, r: za, tag: "b" }].forEach(function (gb) {
var hb = gb.M, ib = gb.r; Ka = gb.tag;
ra.forEach(function (jb) {
var kb = ib.combinacoes[jb.id]; if (!kb) return; var lb = o(jb), mb = fa(lb), nb = {}, ob = { mi: 0, miS: 0, pd: 0 }; Ia = Ha / mb.kmod;
var pb = {};
ba.membros.forEach(function (sb) { if (sb.g !== "E" && sb.g !== "RC") return; var tb = u(hb, kb, sb.canto ? sb : g({}, sb, { canto: [sb.p0[0], sb.p0[1]] }), ca), ub = 0; hb.barras.forEach(function (wb) { if (wb.m === sb.id && kb.barras[wb.id]) kb.barras[wb.id].estacoes.forEach(function (xb) { ub = Math.max(ub, Math.abs(xb.Mz)); }); });
pb[sb.id] = { k: ub > 1e-9 && tb.M > ub ? tb.M / ub : 1, M: tb.M, Mmod: ub, Ra: tb.Ra, Rc: tb.Rc }; var vb = Ja.espigaoViga || (Ja.espigaoViga = { M: 0, Mmodelo: 0, k: 1, Ra: 0, Rc: 0, comb: null }); if (tb.M > vb.M) { vb.M = tb.M; vb.Mmodelo = ub; vb.comb = jb.id; } vb.k = Math.max(vb.k, pb[sb.id].k); vb.Ra = Math.max(vb.Ra, tb.Ra); vb.Rc = Math.max(vb.Rc, tb.Rc); });
hb.barras.forEach(function (sb) {
var tb = kb.barras[sb.id] && kb.barras[sb.id].estacoes; if (!tb) return; var ub = sb.grupo;
if (Va[ub]) { var vb = Ja.esf[ub] || (Ja.esf[ub] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); tb.forEach(function (Nb) { var Ob = Math.max(0, Nb.N), Pb = Math.max(0, -Nb.N), Qb = h(Nb.Vy, Nb.Vz); vb.Nt = Math.max(vb.Nt, Ob); vb.Nc = Math.max(vb.Nc, Pb); vb.V = Math.max(vb.V, Qb); vb.NtEq = Math.max(vb.NtEq, Ob * Ia); vb.NcEq = Math.max(vb.NcEq, Pb * Ia); vb.VEq = Math.max(vb.VEq, Qb * Ia); }); }
if (ub === "PD" || ub === "DG" || ub === "MP" || ub === "MG") [[sb.i, tb[0].N, sb.j], [sb.j, tb[tb.length - 1].N, sb.i]].forEach(function (Nb) { if (!Ra[Nb[0]]) return; var Ob = Qa[Nb[0]], Pb = Qa[Nb[2]], Qb = Math.sqrt(Math.pow(Pb.x - Ob.x, 2) + Math.pow(Pb.y - Ob.y, 2) + Math.pow(Pb.z - Ob.z, 2)) || 1, Rb = nb[Nb[0]] || (nb[Nb[0]] = [0, 0, 0]); Rb[0] += Nb[1] * (Pb.x - Ob.x) / Qb; Rb[1] += Nb[1] * (Pb.y - Ob.y) / Qb; Rb[2] += Nb[1] * (Pb.z - Ob.z) / Qb; });
if (ub === "DX" || ub === "DP") tb.forEach(function (Nb) { Ua[sb.id] = Math.max(Ua[sb.id] || 0, Math.max(0, Nb.N)); });
if (ub === "E" || ub === "RC") { var wb = sb.mem.g === "RC" ? Ja.rincao : (sb.mem.canto ? Ja.espigao : Ja.espigao6);
var xb = /#(\d+)$/.exec(sb.id), yb = sb.mem; if (sb.j && sb.i) { }
var zb = null; ea.nos.forEach(function (Nb) { if (Math.abs(Nb.x + ca.origem.x - yb.p1[0]) < 1e-3 && Math.abs(Nb.z + ca.origem.y - yb.p1[1]) < 1e-3 && Math.abs(Nb.y - yb.p1[2]) < 1e-3) zb = Nb.id; });
var Ab = null; if (yb.tip) ea.nos.forEach(function (Nb) { if (Math.abs(Nb.x + ca.origem.x - yb.canto[0]) < 1e-3 && Math.abs(Nb.z + ca.origem.y - yb.canto[1]) < 1e-3 && Math.abs(Nb.y - da.Hp) < 1e-3) Ab = Nb.id; }); else if (!yb.canto) { ea.nos.forEach(function (Nb) { if (Math.abs(Nb.x + ca.origem.x - yb.p0[0]) < 1e-3 && Math.abs(Nb.z + ca.origem.y - yb.p0[1]) < 1e-3 && Math.abs(Nb.y - yb.p0[2]) < 1e-3) Ab = Nb.id; }); } else Ab = null;
if (sb.j === zb) { var Bb = Za(sb, tb[tb.length - 1], kb), Cb = wb.apice; Cb.N = Math.max(Cb.N, Bb.N); Cb.S = Math.max(Cb.S, Bb.S); Cb.SEq = Math.max(Cb.SEq, Bb.S * Ia); Cb.H = Math.max(Cb.H, Bb.H); Cb.V = Math.max(Cb.V, Bb.V); Cb.NEq = Math.max(Cb.NEq, Bb.N * Ia); Cb.HEq = Math.max(Cb.HEq, Bb.H * Ia); Cb.VEq = Math.max(Cb.VEq, Bb.V * Ia); }
if (Ab && sb.i === Ab) { var Db = Za(sb, tb[0], kb), Eb = wb.heel; Eb.N = Math.max(Eb.N, Db.N); Eb.S = Math.max(Eb.S, Db.S); Eb.SEq = Math.max(Eb.SEq, Db.S * Ia); Eb.H = Math.max(Eb.H, Db.H); Eb.V = Math.max(Eb.V, Db.V); Eb.NEq = Math.max(Eb.NEq, Db.N * Ia); Eb.HEq = Math.max(Eb.HEq, Db.H * Ia); Eb.VEq = Math.max(Eb.VEq, Db.V * Ia); }
var Fb = pb[sb.mem.id], Gb = 1 / Math.sqrt(1 + da.incl * da.incl / 2);
if (Fb && sb.j === zb) { var Hb = wb.apice; Hb.S = Math.max(Hb.S, Fb.Ra * Gb); Hb.SEq = Math.max(Hb.SEq, Fb.Ra * Gb * Ia); Hb.V = Math.max(Hb.V, Fb.Ra); Hb.VEq = Math.max(Hb.VEq, Fb.Ra * Ia); }
if (Fb && Ab && sb.i === Ab) { var Ib = wb.heel; Ib.S = Math.max(Ib.S, Fb.Rc * Gb); Ib.SEq = Math.max(Ib.SEq, Fb.Rc * Gb * Ia); Ib.V = Math.max(Ib.V, Fb.Rc); Ib.VEq = Math.max(Ib.VEq, Fb.Rc * Ia); }
}
if (ub === "MS") { var Jb = Za(sb, tb[tb.length - 1], kb); if (/#\d+$/.test(sb.id) && sb.mem.p1 && Qa[sb.j] && Math.abs(Qa[sb.j].y - sb.mem.p1[2]) < 1e-3 && Math.abs(Qa[sb.j].x + ca.origem.x - sb.mem.p1[0]) < 1e-3) { Ja.meia.N = Math.max(Ja.meia.N, Jb.N); Ja.meia.V = Math.max(Ja.meia.V, h(Jb.H, Jb.V)); Ja.meia.NEq = Math.max(Ja.meia.NEq, Jb.N * Ia); Ja.meia.VEq = Math.max(Ja.meia.VEq, h(Jb.H, Jb.V) * Ia); } }
if (ub === "FR") tb.forEach(function (Nb) { if (Nb.N > Ja.cinta.N) { Ja.cinta.N = Nb.N; Ja.cinta.NEq = Nb.N * Ia; } });
if (ub === "FR") [[sb.i, tb[0], sb.mem.p0], [sb.j, tb[tb.length - 1], sb.mem.p1]].forEach(function (Nb) {
var Ob = Qa[Nb[0]]; if (!Ob || Math.abs(Ob.x + ca.origem.x - Nb[2][0]) > 1e-3 || Math.abs(Ob.z + ca.origem.y - Nb[2][1]) > 1e-3 || Math.abs(Ob.y - Nb[2][2]) > 1e-3) return;
var Pb = Za(sb, Nb[1], kb), Qb = Math.max(0, Nb[1].N), Rb = Ja.cinta.fim; if (Math.abs(Ob.x + ca.origem.x - da.reflexo[0]) < 1e-3 && Math.abs(Ob.z + ca.origem.y - da.reflexo[1]) < 1e-3) { var Sb = Ja.rincao.cintaC, Tb = Math.max(0, -Nb[1].N); Sb.N = Math.max(Sb.N, Tb); Sb.NEq = Math.max(Sb.NEq, Tb * Ia); Sb.S = Math.max(Sb.S, Pb.S); Sb.SEq = Math.max(Sb.SEq, Pb.S * Ia); return; }
Rb.N = Math.max(Rb.N, Qb); Rb.NEq = Math.max(Rb.NEq, Qb * Ia); Rb.S = Math.max(Rb.S, Pb.S); Rb.SEq = Math.max(Rb.SEq, Pb.S * Ia); });
if (ub === "MI") { var Kb = Qa[sb.j]; if (Kb && sb.mem.p1 && Math.abs(Kb.x + ca.origem.x - sb.mem.p1[0]) < 1e-3 && Math.abs(Kb.z + ca.origem.y - sb.mem.p1[1]) < 1e-3 && Math.abs(Kb.y - sb.mem.p1[2]) < 1e-3) { var Lb = tb[tb.length - 1], Mb = Za(sb, Lb, kb); ob.mi = Math.max(ob.mi, Math.abs(Lb.N)); ob.miS = Math.max(ob.miS, Mb.S); } }
if (ub === "PD" && sb.mem.tes != null && ((sb.mem.asa !== "B" && (sb.mem.tes === 0 || sb.mem.tes === da.xs.length - 1) && Math.abs(sb.mem.p0[1] - ca.b / 2) < 1e-3) || (sb.mem.asa === "B" && sb.mem.tes === da.zs.length - 1 && Math.abs(sb.mem.p0[0] - ca.bb / 2) < 1e-3))) ob.pd = Math.max(ob.pd, Math.abs(tb[0].N));
if (ub === "LB") { tb.forEach(function (Nb) { var Ob = T.LB, Pb = Y.barra2022(Y.deAnalise(Nb, { b: Ob.b, h: Ob.h, L0y: sb.L, L0z: sb.L, L1: 0.01, classe: ga, perfil: mb })); Ma("LB", Pb.eta, sb.id + "@" + Nb.x.toFixed(2), jb.id + " " + lb, Pb.governa); La("LB", Pb); }); return; }
if (ub === "DV") return;
tb.forEach(function (Nb) {
var Ob = null, Pb = T[ub];
if (ub === "P" || ub === "PO") { var Qb = Pa(sb); Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Qb[0] * Qb[2], L0z: Qb[1] * Qb[2], L1: 0.01, classe: ga, perfil: mb })); }
else if (ub === "T" || ub === "CM" || ub === "FR") { var Rb = Xa[sb.mem.id]; Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Rb, L0z: Rb, L1: Y.L1PorBorda(Nb.Mz, { cima: 0.5, baixo: Wa || Math.min(Rb, 2) }), classe: ga, perfil: mb })); }
else if (ub === "CB") { var Sb = l(sb.mem.p0, sb.mem.p1); Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Sb, L0z: Sb, L1: Y.L1PorBorda(Nb.Mz, { cima: Math.max(da.lp, Xa[sb.mem.id]), baixo: Sb }), classe: ga, perfil: mb })); }
else if (ub === "E" || ub === "RC") { var Tb = Ya[sb.mem.id], Ub = da.dz * Math.sqrt(2) * Math.sqrt(1 + da.incl * da.incl / 2), Vb = pb[sb.mem.id] ? pb[sb.mem.id].k : 1; if (Vb > 1) Nb = g({}, Nb, { Mz: Nb.Mz * Vb }); Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Tb, L0z: Tb, L1: Y.L1PorBorda(Nb.Mz, { cima: Ub, baixo: Tb }), classe: ga, perfil: mb })); }
else if (ub === "BS") { var Wb = Fa.asa[sb.mem.asa || "A"].BS; Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Math.max(da.lp, Xa[sb.mem.id]), L0z: Wb.L0z, L1: Wb.L0z, classe: ga, perfil: mb })); }
else if (ub === "BI") { var Xb = Fa.asa[sb.mem.asa || "A"].BI; Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Math.max(da.dz, Xa[sb.mem.id]), L0z: Xb.L0z, L1: Xb.L0z, classe: ga, perfil: mb })); }
else if (ub === "MS") { var Yb = Math.max(da.lp, Xa[sb.mem.id]); Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Yb, L0z: Yb, L1: Yb, classe: ga, perfil: mb })); }
else if (ub === "MI") { var Zb = l(sb.mem.p0, sb.mem.p1); Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: Math.max(da.dz, Xa[sb.mem.id]), L0z: Zb, L1: Zb, classe: ga, perfil: mb })); }
else if (ub === "PD" || ub === "DG" || ub === "MP" || ub === "MG" || ub === "DX" || ub === "DP") { Ob = Y.barra2022(Y.deAnalise(Nb, { b: Pb.b, h: Pb.h, L0y: sb.L, L0z: sb.L, L1: 0.01, classe: ga, perfil: mb })); }
if (Ob) { Ma(ub, Ob.eta, sb.id + "@" + Nb.x.toFixed(2), jb.id + " " + lb, Ob.governa); La(ub, Ob);
if (ub === "E" && Ob.lambda) { var _b = Ja.compressaoE || null, $b = Math.max(Ob.lambda[0] || 0, Ob.lambda[1] || 0); if (!_b || $b > _b.lambdaMax) Ja.compressaoE = { barra: sb.id, L0y: Ya[sb.mem.id], L0z: Ya[sb.mem.id], lambda: Ob.lambda.slice(), lambdaMax: $b, limite: 140, eta: Ob.eta }; }
if ((ub === "DG" || ub === "MG") && Ob.lambda) { var ac = Ja["compressao" + ub] || null, bc = Math.max(Ob.lambda[0] || 0, Ob.lambda[1] || 0); if (!ac || bc > ac.lambdaMax) Ja["compressao" + ub] = { barra: sb.id, L0y: sb.L, L0z: sb.L, lambda: Ob.lambda.slice(), lambdaMax: bc, limite: 40 * Math.sqrt(12), eta: Ob.eta }; } }
});
});
Object.keys(nb).forEach(function (sb) { var tb = Ra[sb], ub = nb[sb], vb = ub[0] * tb.t[0] + ub[1] * tb.t[1] + ub[2] * tb.t[2], wb = Math.sqrt(Math.pow(ub[0] - vb * tb.t[0], 2) + Math.pow(ub[1] - vb * tb.t[1], 2) + Math.pow(ub[2] - vb * tb.t[2], 2)) * Ia; if (wb > Sa[tb.g]) Sa[tb.g] = wb; });
if (ob.mi > 0) { var qb = Ja.pontaMI, rb = h(ob.mi, ob.pd); qb.N = Math.max(qb.N, ob.mi); qb.NEq = Math.max(qb.NEq, ob.mi * Ia); qb.S = Math.max(qb.S, ob.miS); qb.SEq = Math.max(qb.SEq, ob.miS * Ia); qb.PD = Math.max(qb.PD, ob.pd); qb.PDEq = Math.max(qb.PDEq, ob.pd * Ia); qb.R = Math.max(qb.R, rb); qb.REq = Math.max(qb.REq, rb * Ia); }
hb.apoios.forEach(function (sb) {
var tb = kb.reacoes[sb.no]; if (!tb) return;
var ub = Ja.reacoes[sb.no] || (Ja.reacoes[sb.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, NminEq: 1e9, HmaxEq: 0, grupo: sb.grupo, mem: sb.mem });
ub.Nmax = Math.max(ub.Nmax, tb[1]); ub.Nmin = Math.min(ub.Nmin, tb[1]); ub.Hmax = Math.max(ub.Hmax, h(tb[0], tb[2])); ub.Mmax = Math.max(ub.Mmax, h(tb[3], tb[5])); ub.NminEq = Math.min(ub.NminEq, tb[1] * (tb[1] < 0 ? Ia : 1)); ub.HmaxEq = Math.max(ub.HmaxEq, h(tb[0], tb[2]) * Ia);
});
});
});
Ka = "env";
Ja.excent = w(T);
Ja.torcaoFR = v(T, Ja.espigao, Ja.cinta, Y.perfilEResist(ga, fa("curta")).f.fvd, Math.PI / 4, Ja.excent); Ja.detalheSela = (aa.params && aa.params.detalheSela) === "torcao" ? "torcao" : "chapa";
if (Ja.detalheSela === "torcao" && !Ja.torcaoFR.ok) Ja.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, torcao: true };
(function () {
var gb = X.classe2022(ga), hb = fa("longa").kmod, ib = 0; function jb(kb) { var lb = Z.alfaN(kb); return Math.min(gb.fc90k * hb / 1.4 * lb, 0.25 * gb.fc0k * hb / 1.4 * lb); }
Object.keys(Ja.reacoes).forEach(function (kb) { ib = Math.max(ib, Ja.reacoes[kb].Nmax); });
Ja.apoioEta = { FR: Math.max(ib > 0 ? 1.03 * ib / (T.BI.b * T.FR.b) / 1000 / jb(T.BI.b * 100) : 0, ib > 0 ? 1.03 * ib / (T.FR.b * T.P.b) / 1000 / jb(T.P.b * 100) : 0) };
if (Ja.apoioEta.FR > 1 + 1e-9) Ja.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, apoio: true };
})();
(function () {
var gb = fa("curta"), hb = { BS: (Ja.esf.BS ? Ja.esf.BS.Nc : 0) / 150, BI: (Ja.esf.BI ? Ja.esf.BI.Nc : 0) / 150 }, ib = [], jb = da.xs.length + da.zs.length;
var kb = function (vb, wb) { return Ca.asaDe[vb] === "B" ? [0, 0, wb, 0, 0, 0] : [wb, 0, 0, 0, 0, 0]; }; Ca.BS.forEach(function (vb) { ib.push({ tipo: "no", no: vb, F: kb(vb, hb.BS) }); }); Ca.BI.forEach(function (vb) { ib.push({ tipo: "no", no: vb, F: kb(vb, hb.BI) }); });
var lb = V.analisar({ nos: Ba.nos, barras: Ba.barras, apoios: Ba.apoios, casos: [{ id: "F1D", cargas: ib }] }, { combinacoes: [{ id: "F1D", fatores: { F1D: 1 } }], estacoes: 3, comPCG: false });
if (!lb.ok) throw new Error("análise (F1d do contraventamento): " + (lb.motivo || JSON.stringify(lb.avisos))); p(lb.avisos);
var mb = { T: 0, LBc: 0, LBt: 0 }, nb = lb.combinacoes.F1D;
Ba.barras.forEach(function (vb) {
var wb = nb.barras[vb.id] && nb.barras[vb.id].estacoes; if (!wb) return; var xb = vb.grupo;
if (xb === "DX" || xb === "DV" || xb === "DP") wb.forEach(function (yb) { var zb = xb === "DX" ? "DXn" : (xb === "DP" ? "DPn" : "DVn"), Ab = xb === "DP" ? "DP" : "DX", Bb = T[Ab], Cb = g({}, yb, { N: Math.abs(yb.N) + (Ua[vb.id] || 0) }); mb[zb] = Math.max(mb[zb] || 0, Cb.N); var Db = Y.barra2022(Y.deAnalise(Cb, { b: Bb.b, h: Bb.h, L0y: vb.L, L0z: vb.L, L1: 0.01, classe: ga, perfil: gb })); Ma(Ab, Db.eta, vb.id + "@" + yb.x.toFixed(2), "F1d", Db.governa); La(Ab, Db); });
else if (xb === "T" || xb === "CM") wb.forEach(function (yb) { mb.T = Math.max(mb.T, Math.abs(yb.N)); });
else if (xb === "LB") wb.forEach(function (yb) { var zb = T.LB; mb.LBc = Math.max(mb.LBc, Math.max(0, -yb.N)); mb.LBt = Math.max(mb.LBt, Math.max(0, yb.N)); var Ab = Y.barra2022(Y.deAnalise(yb, { b: zb.b, h: zb.h, L0y: vb.L, L0z: vb.L, L1: 0.01, classe: ga, perfil: gb })); Ma("LB", Ab.eta, vb.id + "@" + yb.x.toFixed(2), "F1d", Ab.governa); La("LB", Ab); });
});
if (T.LB && (mb.LBc > 0 || mb.LBt > 0 || Ja.esf.LB)) { var ob = Ja.esf.LB || (Ja.esf.LB = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); ob.Nt = Math.max(ob.Nt, mb.LBt); ob.Nc = Math.max(ob.Nc, mb.LBc); ob.NtEq = Math.max(ob.NtEq, mb.LBt); ob.NcEq = Math.max(ob.NcEq, mb.LBc); }
if (T.DX) { var pb = Ja.esf.DX || (Ja.esf.DX = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), qb = Math.max(mb.DXn || 0, mb.DVn || 0); pb.Nt = Math.max(pb.Nt, qb); pb.Nc = Math.max(pb.Nc, qb); pb.NtEq = Math.max(pb.NtEq, qb); pb.NcEq = Math.max(pb.NcEq, qb); }
if (T.DP) { var rb = Ja.esf.DP || (Ja.esf.DP = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), sb = mb.DPn || 0; rb.Nt = Math.max(rb.Nt, sb); rb.Nc = Math.max(rb.Nc, sb); rb.NtEq = Math.max(rb.NtEq, sb); rb.NcEq = Math.max(rb.NcEq, sb); }
if (Ja.esf.T) { var tb = T.T, ub = Y.barra2022(Y.deAnalise({ N: -(Ja.esf.T.Nc + mb.T), My: 0, Mz: 0, Vy: 0, Vz: 0, T: 0 }, { b: tb.b, h: tb.h, L0y: 2, L0z: 2, L1: 0.01, classe: ga, perfil: gb })); Ma("T", ub.eta, "T (axial + F1d)", "F1d", ub.governa); }
Ja.f90Perp = Sa; Fa.F1d = hb; Fa.nTes = jb; Fa.Fd = { BS: 2 / 3 * jb * hb.BS, BI: 2 / 3 * jb * hb.BI }; Fa.maxN = mb; Fa.sec = { BS: T.BS, BI: T.BI, LB: T.LB }; Ja.contrav = Fa;
})();
var _a = fa("permanente").phi, $a = W.PSI["Q-cobertura"].psi2, ab = W.PSI.W.psi1;
var bb = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(ma.filter(function (gb) { return gb.tipo === "W"; }).map(function (gb) { var hb = {}; hb[gb.id] = 1; return { id: "w" + gb.id, fatores: hb }; }));
var cb = null, db = {}, eb = {}, fb = 0;
[ea, ya].forEach(function (gb) {
cb = V.analisar({ nos: gb.nos, barras: gb.barras, apoios: gb.apoios, casos: sa.casos }, { combinacoes: bb, estacoes: 3, comPCG: true }); p(cb.avisos);
var hb = {}; ea.nos.forEach(function (nb) { hb[nb.id] = nb; });
var ib = function (nb, ob) { return cb.combinacoes[nb].desloc[ob] || [0, 0, 0]; };
function jb(nb) { var ob = ib("g", nb), pb = ib("q", nb); return [0, 1, 2].map(function (qb) { return ob[qb] * (1 + _a) + pb[qb] * (1 + $a * _a); }); }
function kb(nb, ob, pb, qb, rb) { var sb = pb / qb; if (!db[nb] || sb > db[nb].eta) db[nb] = g({ mm: Math.round(pb * 1e5) / 100, limite_mm: Math.round(qb * 1e5) / 100, eta: sb, grupo: ob }, rb || {}); eb[ob] = Math.max(eb[ob] || 0, sb); }
var lb = {}; gb.barras.forEach(function (nb) { (lb[nb.m] = lb[nb.m] || []).push(nb); });
function mb(nb) { var ob = [], pb = {}; nb.forEach(function (qb) { [qb.i, qb.j].forEach(function (rb) { if (!pb[rb]) { pb[rb] = 1; ob.push(rb); } }); }); return ob; }
ba.membros.forEach(function (nb) {
if (nb.tracao || ["P", "PO", "PD", "DG", "MP", "MG", "DX", "DV", "DP", "LB"].indexOf(nb.g) >= 0) return;
var ob = lb[nb.id] || []; if (!ob.length) return; var pb = mb(ob), qb = l(nb.p0, nb.p1), rb = function (Hb) { var Ib = hb[Hb], Jb = [Ib.x + ca.origem.x, Ib.z + ca.origem.y, Ib.y]; return ((Jb[0] - nb.p0[0]) * (nb.p1[0] - nb.p0[0]) + (Jb[1] - nb.p0[1]) * (nb.p1[1] - nb.p0[1]) + (Jb[2] - nb.p0[2]) * (nb.p1[2] - nb.p0[2])) / (qb * qb); };
var sb = (nb.g === "E" || nb.g === "RC") ? [nb.tip ? [nb.canto[0], nb.canto[1], da.Hp] : nb.p0, nb.p1] : (nb.g === "CB" ? [nb.pe, nb.p1] : [nb.p0].concat(nb.nos || []).concat([nb.p1]));
if (nb.g === "BS" || nb.g === "MS") sb = (nb.nos || []).concat([nb.p1]).filter(function (Hb) { return Hb[2] >= da.Hp - 1e-6; }); else if (nb.g === "E") { }
var tb = sb.map(function (Hb) { return ((Hb[0] - nb.p0[0]) * (nb.p1[0] - nb.p0[0]) + (Hb[1] - nb.p0[1]) * (nb.p1[1] - nb.p0[1]) + (Hb[2] - nb.p0[2]) * (nb.p1[2] - nb.p0[2])) / (qb * qb); }).sort(function (Hb, Ib) { return Hb - Ib; });
if (nb.g === "T" || nb.g === "CM" || nb.g === "FR" || nb.g === "BI" || nb.g === "MI") tb = [0].concat(tb.filter(function (Hb) { return Hb > 1e-6 && Hb < 1 - 1e-6; })).concat([1]);
var ub = pb.map(function (Hb) { return { n: Hb, t: rb(Hb) }; }).sort(function (Hb, Ib) { return Hb.t - Ib.t; }), vb;
function wb(Hb) { var Ib = null; ub.forEach(function (Jb) { if (Math.abs(Jb.t - Hb) < 1e-4) Ib = Jb; }); return Ib; }
for (vb = 0; vb + 1 < tb.length; vb++) {
var xb = wb(tb[vb]), yb = wb(tb[vb + 1]); if (!xb || !yb) continue; var zb = jb(xb.n), Ab = jb(yb.n), Bb = (tb[vb + 1] - tb[vb]) * qb;
ub.forEach(function (Hb) { if (Hb.t <= tb[vb] + 1e-4 || Hb.t >= tb[vb + 1] - 1e-4) return; var Ib = (Hb.t - tb[vb]) / (tb[vb + 1] - tb[vb]), Jb = jb(Hb.n), Kb = [0, 1, 2].map(function (Lb) { return Jb[Lb] - (zb[Lb] + (Ab[Lb] - zb[Lb]) * Ib); }); kb("vao" + nb.g, nb.g, Math.sqrt(Kb[0] * Kb[0] + Kb[1] * Kb[1] + Kb[2] * Kb[2]), Bb / aa.limVao, { onde: nb.id }); });
}
if ((nb.g === "E" || nb.g === "RC") && nb.tip) { var Cb = tb[0], Db = wb(0), Eb = wb(Cb); if (Db && Eb) { var Fb = jb(Db.n), Gb = jb(Eb.n); kb("balancoE", "E", Math.sqrt(Math.pow(Fb[0] - Gb[0], 2) + Math.pow(Fb[1] - Gb[1], 2) + Math.pow(Fb[2] - Gb[2], 2)), Cb * qb / aa.limBalanco); } }
});
gb.barras.forEach(function (nb) { if (nb.grupo !== "P" && nb.grupo !== "PO") return; var ob = nb.j, pb = Math.abs(nb.mem.p1[2] - nb.mem.p0[2]); ma.filter(function (qb) { return qb.tipo === "W"; }).forEach(function (qb) { var rb = ib("w" + qb.id, ob); fb = Math.max(fb, ab * h(rb[0], rb[2]) / (pb / 300)); }); });
});
eb.P = Math.max(eb.P || 0, fb); db.topoPilarVentoFreq_H300 = { eta: fb, grupo: "P" };
Ja.flechasMm = db; Ja.flechas = eb; Ja.phi = _a; Ja.QCOB = ja; Ja.G2 = ka; Ja.vento = { v0: la.v0, q: la.q, vk: la.vk, cpiMax: Math.max.apply(null, la.casos.map(function (gb) { return gb.cpi; })) }; Ja.casosVento = la.casos.map(function (gb) { return gb.id; });
Ja.secoes = k(T); Ja.modelo = ea; Ja.slipT = xa; Object.defineProperty(Ja, "modeloB", { value: ya, enumerable: false }); Ja.geometria = { info: { nH: da.nH, nHB: da.nHB, dz: da.dz, lp: da.lp, xs: da.xs, zs: da.zs }, tipologia: "T3L" };
Ja.excepcionais = ra.filter(function (gb) { return /^EXC_/.test(gb.id); }).map(function (gb) { return gb.id; });
Object.defineProperty(Ja, "_casos", { value: ma, enumerable: false }); Object.defineProperty(Ja, "_analise", { value: ta, enumerable: false }); Object.defineProperty(Ja, "_elu", { value: ra, enumerable: false });
Ja.cargasTotais = oa; Ja.tipologia = "T3L"; Ja.rincaoCalhaKNm = A; Ja.rincaoAguaKNm = z; Ja.ventoGeometria = la.geometria; Ja.avisosAnalise = ta.avisos;
Ja.avisos.push("T3L: não modelados (declarado): torção por excentricidade do vento (6.6), vento oblíquo, sombreamento entre as asas, caibros/ripas secundários, tesoura de rincão/“falsa tesoura” (o rincão é modelado como viga inclinada apoiada no canto côncavo e no vértice V); travamento inferior das terças adotado " + (Wa ? Wa + " m" : "= vão (a favor)") + "; espigão com L0 fora do plano = comprimento total do canto à cumeeira (sem crédito das terças).");
Ja.avisos.push("T3L: espigão, ligação espigão × cumeeira e tesoura de extremidade dimensionados pela ENVOLVENTE de 2 modelos — (a) terça com rigidez axial cheia (espigão como arco com tirante) e (b) estribo da terça no espigão com deslizamento dos pinos (" + xa.n + " pinos Ø" + Math.round(xa.d * 1000) + " por ponta, Ku = " + Math.round(xa.Ku) + " kN/m por pino, NBR 7190-1:2022, 7.1.12): η do espigão (a) " + (Ja.porModelo.a.E ? Ja.porModelo.a.E.eta.toFixed(3) : "-") + " × (b) " + (Ja.porModelo.b.E ? Ja.porModelo.b.E.eta.toFixed(3) : "-") + ".");
Ja.avisos.push("T3L: momento de projeto do espigão = MAIOR entre a envolvente dos modelos (a)/(b) e a viga bi-apoiada canto–ápice com as forças VERTICAIS reais das terças (Mz da viga " + (Ja.espigaoViga ? Ja.espigaoViga.M.toFixed(2) : "-") + " kN·m na combinação " + (Ja.espigaoViga ? Ja.espigaoViga.comb : "-") + "; do modelo " + (Ja.espigaoViga ? Ja.espigaoViga.Mmodelo.toFixed(2) : "-") + " kN·m). EXIGÊNCIA DE PROJETO: terça BIAPOIADA entre as tesouras/meias-tesouras (rotação liberada em cada tesoura no modelo); a emenda passante transmite só a força AXIAL (tirante do arco do espigão); não é emenda rígida. A telha apoia nas terças; caibros sobre o espigão não estão no modelo.");
Ja.avisos.push("T3L: vento — ADICIONADOS à envolvente (sem substituir) os casos de vento paralelo à cumeeira com cpe = +0,2 na água de cabeceira a barlavento (" + ma.filter(function (gb) { return gb.extra; }).map(function (gb) { return gb.id; }).join(", ") + "); premissa a confirmar pelo RT.");
return Ja;
}
function N(S, T) {
var U = T.p, V = T.info, W = U.origem.x, X = U.origem.y, Y = {}, Z = { BS: [], BI: [], linhas: [], asaDe: {} };
S.nos.forEach(function (ca) { Y[Math.round(ca.x * 1e4) + "," + Math.round(ca.y * 1e4) + "," + Math.round(ca.z * 1e4)] = ca.id; });
function _(ca, da, ea) { return Y[Math.round((ca - W) * 1e4) + "," + Math.round(ea * 1e4) + "," + Math.round((da - X) * 1e4)]; }
function $(ca, da, ea) { var fa = { g: "BS", asa: ca, k: da, nos: [] }, ga = { g: "BI", asa: ca, k: da, nos: [] }; ea(function (ha, ia) { if (ha) { Z.BS.push(ha); fa.nos.push(ha); Z.asaDe[ha] = ca; } if (ia) { Z.BI.push(ia); ga.nos.push(ia); Z.asaDe[ia] = ca; } }); Z.linhas.push(fa, ga); }
var aa, ba = V.nHB;
for (aa = 1; aa < 2 * V.nH; aa++) (function (ca) { $("A", aa, function (da) { V.xs.forEach(function (ea) { da(_(ea, ca, V.yT(ca)), _(ea, ca, V.Hp)); }); }); })(aa * V.dz);
for (aa = 1; aa < 2 * ba; aa++) (function (ca) { $("B", aa, function (da) { V.zs.forEach(function (ea) { da(_(ca, ea, V.yTB(ca)), _(ca, ea, V.Hp)); }); }); })(aa <= ba ? V.dlB[aa] : V.bb - V.dlB[2 * ba - aa]);
return Z;
}
function O(S, T) {
var U = f().AN, V = [], W = [];
T.linhas.forEach(function (Z, _) { var $ = Z.asa === "B" ? [0, 0, 1, 0, 0, 0] : [1, 0, 0, 0, 0, 0]; V.push({ id: "K" + _, cargas: Z.nos.map(function (ba) { return { tipo: "no", no: ba, F: $ }; }) }); var aa = {}; aa["K" + _] = 1; W.push({ id: "K" + _, fatores: aa }); });
var X = U.analisar({ nos: S.nos, barras: S.barras, apoios: S.apoios, casos: V }, { combinacoes: W, estacoes: 3, comPCG: false });
if (!X.ok) throw new Error("análise (rigidez do contraventamento): " + (X.motivo || JSON.stringify(X.avisos)));
var Y = { A: { BS: 1e12, BI: 1e12 }, B: { BS: 1e12, BI: 1e12 }, linhas: [] };
T.linhas.forEach(function (Z, _) { var $ = X.combinacoes["K" + _].desloc, aa = 0, ba = Z.asa === "B" ? 2 : 0; Z.nos.forEach(function (da) { aa = Math.max(aa, Math.abs(($[da] || [0, 0, 0])[ba])); }); var ca = aa > 1e-12 ? 1 / aa : 1e12; Y[Z.asa][Z.g] = Math.min(Y[Z.asa][Z.g], ca); Y.linhas.push({ g: Z.g, asa: Z.asa, k: Z.k, K: ca }); });
return Y;
}
function P(S, T, U) {
U = U || {}; var V = k(T), W = [], X, Y, Z, _, $, aa;
if (!V.LB) V.LB = { b: 0.10, h: 0.10 }; if (!V.DX) V.DX = { b: 0.08, h: 0.12 }; if (!S.params.vedacaoRigida && !V.DP) V.DP = { b: 0.12, h: 0.12 };
for (X = 0; X < (U.maxIter || 30); X++) {
try { Y = M(S, V); } catch (ca) {
if (!/instável|mecanismo/.test(String(ca.message)) || X >= 12) throw ca;
var ba = false; Object.keys(V).forEach(function (da) { if (d.crescer(S._pad3 || F(S), V, da)) ba = true; }); if (!ba) throw ca; W.push({ it: X, sec: k(V), instavel: String(ca.message).slice(0, 120) }); continue;
}
aa = S._pad3; Z = d.pior(Y, V); W.push({ it: X, sec: k(V), pior: Z }); if (U.aoIterar) U.aoIterar(X, V, Z);
_ = Object.keys(Z).filter(function (ca) { return Z[ca] > 1 && V[ca]; });
if (!_.length) return { secoes: V, resultado: Y, historico: W, semSolucao: false, pior: Z };
$ = false; _.sort(function (ca, da) { return Z[da] - Z[ca]; }).forEach(function (ca) { if (d.crescer(aa, V, ca, Y)) $ = true; });
if (!$) return { secoes: V, resultado: Y, historico: W, semSolucao: true, pior: Z };
}
return { secoes: V, resultado: Y, historico: W, semSolucao: true, pior: Z, motivo: "limite de iterações" };
}
function Q(S, T, U) { return d.base(S, T, U); }
var R = { AGUA_CALHA_KNM: z, CALHA_KNM: A, pressaoCobertura: K, aguaDeFace: J, padrao: F, vento: I, casos: L, rodar: M, dimensionar: P, familias: N, kMedido: O, base: Q, T3L_LIM: B, CALHA_KNM: A };
if (typeof module !== "undefined" && module.exports) module.exports = R;
else a.MadT3LCalc = R;
})(typeof window !== "undefined" ? window : this);
