/*RA:ec77abe2debc546e165e38e75012ebc9:e6fdc008d6e45af84d7bace5ae147ddd*/
(function (a) {
"use strict";
function b(U, V) { return a[U] || (typeof require === "function" ? require("./" + V) : null); }
var c = b("MadT3TUMembros", "madt3tumembros.js"), d = b("MadT3L", "madt3l.js"), e = b("MadT3Calc", "madt3calc.js"), f = d._util, g = f.D, h = f.ext, i = f.hyp, j = f.r2, k = f.br, l = f.copia, m = f.norm;
var n = e.perfilFn, o = e.modulos, p = e.durClasse, q = e.modeloSemFalha, r = e.diagNo, s = e.slipDiag, t = e.slipTerca, u = e.pressaoParede, v = e.vigaEspigao, w = e.torcaoFR, x = e.excent, y = e.maxGap, z = null;
var A = 10 * 0.0075,
B = 7850 * 9.80665 / 1000 * 0.00065 * 0.70, C = h({}, e.T3_LIM, { RC: { hMax: 0.48, bMax: 0.24 }, CB: { hMax: 0.48, bMax: 0.24 } });
var D = function (U, V, W) { return U === "F" ? [0, W, -V] : U === "B" ? [0, W, V] : U === "W" ? [-V, W, 0] : [V, W, 0]; };
function E(U) { return JSON.stringify(U, function (V, W) { return (V.charAt(0) === "_" && V !== "") ? undefined : W; }); }
function F(U, V, W, X) { return 2 * (1 + Math.cos(Math.PI / X)) * Math.PI * Math.PI * U * 1e3 * V / Math.pow(W, 3); }
function G(U) {
var V = g(), W = {}; Object.keys(U).forEach(function (Y) { if (Y.charAt(0) !== "_") W[Y] = U[Y]; });
W.classe = W.classe || "mlc:GL24h"; W.umidade = W.umidade || 2; W.limVao = W.limVao || 300; W.limBalanco = W.limBalanco || 150; W.pesoMLC = W.pesoMLC != null ? W.pesoMLC : 5.0;
W.cargas = h({ outros: 0 }, W.cargas || {}); W.passo = h({ largura: 0.02, altura: 0.04 }, W.passo || {}); W.limites = h({}, C, W.limites || {});
var X = V.MM.classe2022(W.classe); if (X.incompleta) throw new Error("madmateriais: classe " + W.classe + " incompleta — " + X.incompleta);
W.params = c.parametros(W.params); return W;
}
var H = { 0: 90, 90: 0, 180: 270, 270: 180 };
var I = { frente: "esquerda", esquerda: "frente", fundo: "direita", direita: "fundo" };
function J(U, V) { var W = null; U.legs.forEach(function (X) { if (X.asa === V) W = X; }); return W; }
function K(U, V, W) {
var X = g(), Y = V.p, Z = V.info, _ = Math.atan(Y.incl) * 180 / Math.PI, $ = Z.Hp - Y.baseZ, aa = Z.cmax, ba = Y.a < aa - 1e-9;
var ca = ba ? { a: aa, b: Y.a, h: $, hCumeeira: Z.hA - Y.baseZ, inclinacaoGraus: _, cobertura: "duas-aguas" } : { a: Y.a, b: aa, h: $, hCumeeira: Z.hA - Y.baseZ, inclinacaoGraus: _, cobertura: "duas-aguas" };
var da = h({ nervuras: "retangulares" }, (U.vento && U.vento.geometria) || {}, ca), ea = h({}, U.vento, { geometria: da }), fa = JSON.stringify(ea) + "|" + Y.a + "|" + Y.b + "|" + JSON.stringify(Y.legs.map(function (oa) { return [oa.x0, oa.w, oa.c]; })) + "|" + (Y.anel ? "anel" : "-");
if (U._vento && U._ventoKey === fa) return U._vento;
if (!ea.faces) { ea.faces = {}; ["frente", "fundo", "esquerda", "direita"].forEach(function (oa) { ea.faces[oa] = { fechada: true, vedacao: "misto" }; }); W.push("T3L: faces do vento não informadas — adotadas as 4 fechadas (vedação mista, permeável)."); }
var ga = ea.faces;
if (ba) { var ha = {}; Object.keys(I).forEach(function (oa) { ha[oa] = ga[I[oa]]; }); ea = h({}, ea, { faces: ha }); }
var ia = X.VE.calcular(ea, { todasDirecoes: true, obliquos: true });
if (!ia.ok) throw new Error("vento: " + JSON.stringify(ia.erros));
if (ba) {
var ja = function (oa) {
oa.direcao = H[oa.direcao]; if (oa.barlavento) oa.barlavento = oa.barlavento.map(function (qa) { return H[qa]; });
if (oa.pressao && oa.pressao.paredes) { var pa = {}; Object.keys(oa.pressao.paredes).forEach(function (qa) { pa[I[qa] || qa] = oa.pressao.paredes[qa]; }); oa.pressao.paredes = pa; }
if (oa.id) oa.id = oa.id.replace(/^V(-?\d+)/, function (qa, ra) { return "V" + H[Number(ra)]; }); return oa;
};
ia.casos = ia.casos.map(ja); if (ia.cpi) ia.cpi.forEach(function (oa) { oa.direcao = H[oa.direcao]; });
W.push("T3L: a < c — vento do retângulo circunscrito calculado no quadro transposto (c × a) e devolvido ao quadro global.");
}
function ka(oa, pa, qa, ra) {
var sa = h({ nervuras: "retangulares" }, (U.vento && U.vento.geometria) || {}, { a: oa, b: pa, h: $, hCumeeira: qa - Y.baseZ, inclinacaoGraus: _, cobertura: "duas-aguas" }), ta = h({}, ea, { geometria: sa, faces: ra });
var ua = X.VE.calcular(ta, { todasDirecoes: true, obliquos: false, aberturaDominantePropria: true }); if (!ua.ok) throw new Error("vento (asa " + k(oa) + " × " + k(pa) + "): " + JSON.stringify(ua.erros)); return ua;
}
var la = {}; Object.keys(I).forEach(function (oa) { la[oa] = ga[I[oa]]; });
ia.alas = { A: ka(Y.a, Y.b, Z.hA, ga) }; Y.legs.forEach(function (oa, pa) { ia.alas[oa.asa] = ka(oa.c, oa.w, Z.pernas[pa].hB, la); });
if (Y.anel) ia.alas.D = ka(Y.a, Y.b, Z.hA, { frente: ga.fundo, fundo: ga.frente, esquerda: ga.direita, direita: ga.esquerda });
var ma = "asa A " + k(Y.a) + " × " + k(Y.b) + " m" + Y.legs.map(function (oa) { return "; asa " + oa.asa + " " + k(oa.c) + " × " + k(oa.w) + " m"; }).join("") + (Y.anel ? "; asa D (barra sul) " + k(Y.a) + " × " + k(Y.b) + " m, a barra norte girada 180°" : ""), na = Z.reflexos.map(function (oa) { return "canto côncavo (" + k(oa[0]) + "; " + k(oa[1]) + ")"; }).join(", ");
W.push("T3L: PREMISSA DE VENTO — a NBR 6123:2023 NÃO traz coeficientes para telhado de 4 águas nem em " + Y.planta + " (só uma e duas águas, Tabelas 5 e 6). Adotado o campo de pressões da Tabela 5 (duas águas) POR ASA, com a cumeeira e o h/b de cada uma (" + ma + "), aplicado normal a cada água; na água comum a duas asas vale a envoltória (maior |p|); os beirais internos são beirais reais, com +0,8·q por baixo a barlavento. " + ia.casos.length + " casos (4 direções × cpi); vento OBLÍQUO não montado; sombreamento entre as asas e a reentrância do rincão não considerados — PENDÊNCIA AO RT em cada " + na + ": sobrepressão local na reentrância (acúmulo) fora da Tabela 5. A confirmar pelo RT (ou por ensaio em túnel de vento) antes de emitir para execução.");
ia.pendenciasRT = Z.reflexos.map(function (oa) { return { canto: oa.slice(), texto: (Y.anel ? "Canto do pátio (" : "Canto côncavo (") + k(oa[0]) + "; " + k(oa[1]) + "): sobrepressão local na reentrância do rincão e sombreamento entre as asas não cobertos pela Tabela 5 — confirmar pelo RT (ou túnel de vento)." }; });
if (Y.anel) { ia.pendenciasRT.push({ canto: null, texto: "Pátio: anel/pátio NÃO verificado pelo RT — vento no pátio (as paredes voltadas ao pátio recebem a pressão das faces externas de mesma orientação; recirculação e sucção do pátio fora da Tabela 5) a confirmar pelo RT ou túnel de vento." }); ia.pendenciasRT.push({ canto: null, texto: "Pátio: drenagem da calha do pátio a dimensionar (vazão, declividade, condutores e extravasor) — a calha do pátio recebe a água das águas internas do anel e dos 4 rincões." }); }
U._vento = ia; U._ventoKey = fa; return ia;
}
function L(U, V, W) { var X = V.aguaId || U.aguaId; if (!X) return null; var Y = null; W.aguas.forEach(function (Z) { if (Z.id === X) Y = Z; }); return Y; }
function M(U, V, W, X, Y, Z) {
var _ = g().D2, $ = U.alas, aa = V.p; if (!$) throw new Error("madt3tucalc: vento sem as asas (rodar lVento)");
function ba(fa, ga) { var ha = null; fa.casos.forEach(function (ia) { if (ia.obliquo || ia.direcao !== ga) return; if ((W.cpi == null) !== (ia.cpi == null)) return; var ja = W.cpi == null ? 0 : Math.abs(ia.cpi - W.cpi); if (!ha || ja < ha.dd) ha = { dd: ja, c: ia }; }); return ha && ha.c; }
var ca = X ? X.asas : ["A"].concat(aa.legs.map(function (fa) { return fa.asa; })), da = !X || X.compartilhada, ea = [];
ca.forEach(function (fa) {
if (fa === "D") { if (da && Z < aa.c - aa.b - 1e-9) return; var ga = ba($.D, (W.direcao + 180) % 360); if (ga) ea.push(_._pressaoTeto({ x0: 0, x1: aa.a, y0: 0, y1: aa.b }, ga, aa.a - Y, aa.c - Z)); return; }
if (fa === "A") { if (da && Z > aa.b + 1e-9) return; var ha = ba($.A, W.direcao); if (ha) ea.push(_._pressaoTeto({ x0: 0, x1: aa.a, y0: 0, y1: aa.b }, ha, Y, Z)); }
else { var ia = J(aa, fa); if (ca.indexOf("A") >= 0 && !ia.flushL && !ia.flushR && (Y < ia.xl - 1e-9 || Y > ia.xr + 1e-9)) return; var ja = ba($[fa], H[W.direcao]); if (ja) ea.push(_._pressaoTeto({ x0: 0, x1: ia.c, y0: 0, y1: ia.w }, ja, Z, Y - ia.xl)); }
});
if (!ea.length) return 0;
return ea.reduce(function (fa, ga) { return Math.abs(fa) >= Math.abs(ga) ? fa : ga; });
}
function N(U, V, W, X, Y) {
var Z = g(), _ = Z.VE, $ = Z.D2, aa = V.G, ba = aa.p, ca = aa.info, da = ba.a, ea = ca.cmax, fa = { x0: 0, x1: da, y0: 0, y1: ea }, ga = V.cs, ha = V.sn, ia = [], ja = U.diagnostico || {};
var ka = V.barras.filter(function (ua) { return ua.mem.faces; }), la = V.barras.filter(function (ua) { return ua.grupo === "P" || ua.grupo === "PO"; }), ma = [], na = [];
ka.forEach(function (ua) { var va = 0; ua.mem.faces.forEach(function (wa) { va += wa.ws; }); ma.push({ tipo: "barra", barra: ua.id, q: [0, -Y * va, 0] }); na.push({ tipo: "barra", barra: ua.id, q: [0, -X.q * va / ca.sc, 0] }); });
ia.push({ id: "G1", tipo: "G", categoria: "G-insitu", nome: "peso próprio MLC", cargas: [{ tipo: "pesoProprio" }] });
V.barras.forEach(function (ua) { if (ua.grupo === "RC") ma.push({ tipo: "barra", barra: ua.id, q: [0, -B, 0] }); });
ia.push({ id: "G2", tipo: "G", categoria: "G-insitu", nome: "telha + ripas + calha", cargas: ma });
V.barras.forEach(function (ua) { if (ua.grupo === "RC") na.push({ tipo: "barra", barra: ua.id, q: [0, -A, 0] }); });
ia.push({ id: "Q", tipo: "Q", categoria: "Q-cobertura", nome: "sobrecarga de cobertura + água na calha do rincão", cargas: na });
var oa = {}; V.nos.forEach(function (ua) { oa[ua.id] = ua; });
function pa(ua, va) {
var wa = [];
ka.forEach(function (xa) {
var ya = oa[xa.i], za = oa[xa.j], Aa = xa.mem, Ba, Ca = 3;
for (Ba = 0; Ba < Ca; Ba++) {
var Da = Ba / Ca, Ea = (Ba + 1) / Ca, Fa = (Da + Ea) / 2, Ga = ya.x + (za.x - ya.x) * Fa + ba.origem.x, Ha = ya.z + (za.z - ya.z) * Fa + ba.origem.y, Ia = [0, 0, 0];
Aa.faces.forEach(function (Ja) {
var Ka = Ja.ws / ca.sc, La = 0, Ma = (Aa.g === "CM" && (Ja.sl === "F" || Ja.sl === "B")) ? (Ja.sl === "F" ? -0.01 : 0.01) : 0, Na = (Aa.g === "CM" && (Ja.sl === "E" || Ja.sl === "W")) ? (Ja.sl === "W" ? -0.01 : 0.01) : 0, Oa = (Ja.sl === "F" || Ja.sl === "B") ? [[0, -Ka / 2 + 0.01], [0, 0], [0, Ka / 2 - 0.01]] : [[-Ka / 2 + 0.01, 0], [0, 0], [Ka / 2 - 0.01, 0]];
Oa.forEach(function (Qa) { var Ra = Ga + Qa[0] + Na, Sa = Ha + Qa[1] + Ma; La += (va && Ja.sl === va.sl && (function (Ta) { return Ta ? !!Ta.cabeceira : (va.sl === "W" && Aa.g === "FR" && Math.abs(Aa.p0[0]) < 1e-6 && Math.abs(Aa.p1[0]) < 1e-6); })(L(Aa, Ja, ca)) && Ra >= 0 && Ra <= da && Sa >= 0 && Sa <= ea) ? (va.cpe - ua.cpi) * ua.q : M(W, aa, ua, L(Aa, Ja, ca), Ra, Sa); }); La /= 3;
var Pa = D(Ja.sl, ha, ga); Ia[0] += -La * Pa[0] * Ja.ws; Ia[1] += -La * Pa[1] * Ja.ws; Ia[2] += -La * Pa[2] * Ja.ws;
});
wa.push({ tipo: "barra", barra: xa.id, q: Ia, a: Da, b: Ea });
}
});
return wa;
}
function qa(ua) {
var va = [];
la.forEach(function (wa) { wa.mem.partes.forEach(function (xa) { var ya = u(ua, xa[0], xa[1]) * xa[2], za = xa[0] === "esquerda" ? [0, 0, ya] : xa[0] === "direita" ? [0, 0, -ya] : xa[0] === "frente" ? [ya, 0, 0] : [-ya, 0, 0]; va.push({ tipo: "barra", barra: wa.id, q: za }); }); });
return va;
}
W.casos.forEach(function (ua, va) {
var wa = (/cpi0/.test(ua.id) || (!!ua.obliquo && !ja.semObliquoExc));
ia.push({ id: "W" + va, tipo: "W", direcao: ua.direcao, nome: ua.nome || ua.id, cargas: pa(ua).concat(qa(ua)), q: ua.q, cpi0: wa });
});
W.casos.forEach(function (ua, va) { if ((ua.direcao === 0 || ua.direcao === 180) && ua.cpi < 0) ia.push({ id: "W" + va + "g", tipo: "W", direcao: ua.direcao, nome: (ua.nome || ua.id) + " + cpe +0,2 na água de cabeceira a barlavento", cargas: pa(ua, { sl: ua.direcao === 0 ? "W" : "E", cpe: 0.2 }).concat(qa(ua)), q: ua.q, cpi0: false, extra: true }); });
var ra = function (ua, va) {
var wa = va * ua.p, xa = [];
ka.forEach(function (ya) {
var za = ya.mem, Aa = oa[ya.i], Ba = oa[ya.j]; if (za.d != null && za.d < -1e-6) return;
var Ca = (Aa.x + Ba.x) / 2 + ba.origem.x, Da = (Aa.z + Ba.z) / 2 + ba.origem.y; if (Ca < -0.01 || Ca > da + 0.01 || Da < -0.01 || Da > ea + 0.01) return;
za.faces.forEach(function (Ea) { var Fa = D(Ea.sl, ha, ga); xa.push({ tipo: "barra", barra: ya.id, q: [wa * Fa[0] * Ea.wsIn, wa * Fa[1] * Ea.wsIn, wa * Fa[2] * Ea.wsIn] }); });
});
la.forEach(function (ya) { ya.mem.partes.forEach(function (za) { var Aa = za[0] === "esquerda" ? [0, 0, -wa * za[2]] : za[0] === "direita" ? [0, 0, wa * za[2]] : za[0] === "frente" ? [-wa * za[2], 0, 0] : [wa * za[2], 0, 0]; xa.push({ tipo: "barra", barra: ya.id, q: Aa }); }); });
return xa;
};
var sa = _.casoAberturaDominante(W.q); ia.push({ id: "DCPI", tipo: "E", nome: sa.nome, cargas: ra(sa, 1) });
var ta = ja.semDominanteSuccao ? null : _.casoAberturaDominanteSuccao(W, W.q); if (ta) ia.push({ id: "DCPIS", tipo: "E", nome: ta.nome, cargas: ra(ta, -1), dcpi: ta.cpi });
return ia;
}
function O(U, V) {
var W = g(), X = W.AN, Y = W.CA, Z = W.MM, _ = W.MD, $ = W.ML, aa = W.VE, ba = E(U), ca = U._pad3;
if (!ca || U._pad3Key !== ba) { ca = U._pad3 = G(U); U._pad3Key = ba; }
ca._krEf = U._krBase != null ? U._krBase : ca.krBase;
V = l(V); if (!V.RC) V.RC = { b: 0.12, h: 0.30 }; if (!V.CB) V.CB = { b: 0.10, h: 0.24 }; if (!V.LB) V.LB = { b: 0.10, h: 0.10 }; if (!V.DX) V.DX = { b: 0.08, h: 0.12 }; if (!ca.params.vedacaoRigida && !V.DP) V.DP = { b: 0.12, h: 0.12 };
var da = c.geometriaMembros(ca.params), ea = da.p, fa = da.info, ga = e.montar(ca, da, V), ha = n(ca), ia = ca.classe, ja = o(Z.classe2022(ca.classe)), ka = [];
var la = Y.sobrecargaCobertura(ea.incl * 100, { empocamentoVerificado: !!ca.empocamentoVerificado }), ma = ea.telha.peso + ca.cargas.outros;
if (!la.ok) throw new Error("sobrecarga de cobertura: " + la.motivo); (la.avisos || []).forEach(function (jb) { ka.push(jb); });
var na = K(ca, da, ka), oa = N(ca, ga, na, la, ma), pa = {}; ga.barras.forEach(function (jb) { pa[jb.id] = jb; });
var qa = {}; oa.forEach(function (jb) { var kb = [0, 0, 0]; jb.cargas.forEach(function (lb) { var mb = lb.tipo === "barra" ? pa[lb.barra] : null; if (!mb || !lb.q) return; var nb = (lb.b == null ? 1 : lb.b) - (lb.a == null ? 0 : lb.a); for (var ob = 0; ob < 3; ob++) kb[ob] += lb.q[ob] * mb.L * nb; }); qa[jb.id] = kb; });
var ra = oa.filter(function (jb) { return jb.tipo !== "E"; });
var sa = Y.combinacoes(ra.map(function (jb) { return { id: jb.id, tipo: jb.tipo, categoria: jb.categoria, direcao: jb.direcao, nome: jb.nome }; }), { nocional: true, segundaOrdem: true, nocionalDirecoes: [[1, 0, 0], [0, 0, 1]] });
var ta = sa.filter(function (jb) { return jb.tipo === "ELU"; });
oa.filter(function (jb) { return jb.tipo === "W" && jb.cpi0; }).forEach(function (jb) { oa.filter(function (kb) { return kb.tipo === "E"; }).forEach(function (kb) { var lb = { G1: 1, G2: 1 }; lb[jb.id] = 1; lb[kb.id] = 1; ta.push({ id: "EXC_" + jb.id + "_" + kb.id, nome: "excepcional: " + jb.nome + " + " + kb.nome, tipo: "ELU", fatores: lb, segundaOrdem: true }); }); });
var ua = { nos: ga.nos, barras: ga.barras, apoios: ga.apoios, casos: oa.map(function (jb) { return { id: jb.id, cargas: jb.cargas }; }) };
var va = X.analisar(ua, { combinacoes: ta, estacoes: 3, comPCG: true });
if (!va.ok) throw new Error("análise: " + (va.motivo || JSON.stringify(va.avisos)) + r(ga, va.motivo));
ca._slip = null; ca._slipT = null; var wa = null;
if (!ca._semSlip && (V.DX || V.DP)) {
var xa = { DX: 0, DP: 0 }, ya = ha("curta").kmod;
ta.forEach(function (jb) { var kb = va.combinacoes[jb.id]; if (!kb) return; var lb = ya / ha(p(jb)).kmod; ga.barras.forEach(function (mb) { if (mb.grupo !== "DX" && mb.grupo !== "DP") return; var nb = kb.barras[mb.id] && kb.barras[mb.id].estacoes; if (nb) nb.forEach(function (ob) { xa[mb.grupo] = Math.max(xa[mb.grupo], Math.max(0, ob.N) * lb); }); }); });
wa = s(ca, V, xa, ha, ga.barras); ca._slip = wa;
ga = e.montar(ca, da, V); ua = { nos: ga.nos, barras: ga.barras, apoios: ga.apoios, casos: ua.casos };
va = X.analisar(ua, { combinacoes: ta, estacoes: 3, comPCG: true });
}
if (!va.ok) throw new Error("análise: " + (va.motivo || JSON.stringify(va.avisos)) + r(ga, va.motivo));
var za = null, Aa = null, Ba = null, Ca = null;
(function () {
var jb = 0, kb = 0, lb = ha("curta").kmod;
ta.forEach(function (mb) { var nb = va.combinacoes[mb.id]; if (!nb) return; var ob = lb / ha(p(mb)).kmod; ga.barras.forEach(function (pb) { if (pb.grupo !== "T") return; var qb = nb.barras[pb.id] && nb.barras[pb.id].estacoes; if (qb) qb.forEach(function (rb) { jb = Math.max(jb, Math.abs(rb.N) * ob); kb = Math.max(kb, i(rb.Vy, rb.Vz) * ob); }); }); });
za = t(ca, V, jb, kb, ha); ca._slipT = za;
Aa = e.montar(ca, da, V, false, "b"); Ca = { nos: Aa.nos, barras: Aa.barras, apoios: Aa.apoios, casos: ua.casos };
Ba = X.analisar(Ca, { combinacoes: ta, estacoes: 3, comPCG: true });
if (!Ba.ok) throw new Error("análise (modelo b, estribo da terça com deslizamento): " + (Ba.motivo || JSON.stringify(Ba.avisos)) + r(Aa, Ba.motivo));
})();
var Da = e.montar(ca, da, V, true), Ea = P(Da, da), Fa = Q(Da, Ea), Ga = _.perfilEResist(ia, ha("curta")).f.Eef;
var Ha = { E0ef: Ga, nos: { BS: Ea.BS.length, BI: Ea.BI.length }, asa: {} }, Ia = function (jb) { var kb = 0, lb; for (lb = 1; lb < jb.length; lb++) kb = Math.max(kb, jb[lb] - jb[lb - 1]); return kb; }, Ja = ["A"].concat(ea.legs.map(function (jb) { return jb.asa; }));
Ja.forEach(function (jb) {
var kb = J(ea, jb), lb = jb === "A" ? fa.nH : kb.nHB, mb = Ia(jb === "A" ? fa.dlA : kb.dl), nb = Ha.asa[jb] = { BS: { m: lb, L1: mb * fa.sc, Kbr: Fa[jb].BS }, BI: { m: 2 * lb, L1: mb, Kbr: Fa[jb].BI } };
["BS", "BI"].forEach(function (ob) { var pb = nb[ob], qb = V[ob]; pb.I2 = qb.h * Math.pow(qb.b, 3) / 12; pb.Kmin = F(Ga, pb.I2, pb.L1, pb.m); pb.ok = pb.Kbr >= pb.Kmin; pb.L0z = pb.L1; pb.razao = pb.Kmin / pb.Kbr; });
});
["BS", "BI"].forEach(function (jb) { var kb = null; Ja.forEach(function (lb) { var mb = Ha.asa[lb][jb]; if (!kb || mb.razao > kb.razao) kb = mb; }); Ha[jb] = kb; });
Ha.razao = Math.max(Ha.BS.razao, Ha.BI.razao); Ha.ok = Ja.every(function (jb) { return Ha.asa[jb].BS.ok && Ha.asa[jb].BI.ok; }); Ha.slip = wa; Ha.semSlip = !wa;
if (!Ha.ok) ka.push("C3: a rigidez K_br,1 do contraventamento (NBR 7190-1:2022, 6.6.2) NÃO atende (" + Ja.map(function (jb) { var kb = Ha.asa[jb]; return "asa " + jb + ": BS " + Math.round(kb.BS.Kbr) + " × " + Math.round(kb.BS.Kmin) + ", BI " + Math.round(kb.BI.Kbr) + " × " + Math.round(kb.BI.Kmin); }).join("; ") + " kN/m) — o comprimento de flambagem fora do plano NÃO está provado; aumentar as diagonais/pinos.");
q(va.avisos);
var Ka = ha("curta").kmod, La = 1, Ma = { grupos: {}, esbeltez: {}, reacoes: {}, esf: {}, combinacoes: ta.length, kmodRef: Ka, kmod1Ref: ha("curta").kmod1, kmod2Ref: ha("curta").kmod2, avisos: ka, tracoes: { parede: 0, vert: 0, fita: 0 }, cinta: { N: 0, NEq: 0, fim: { N: 0, NEq: 0, S: 0, SEq: 0 } }, porModelo: { a: {}, b: {} }, pontaMI: { N: 0, NEq: 0, S: 0, SEq: 0, PD: 0, PDEq: 0, R: 0, REq: 0 }, espigao: { heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } }, meia: { N: 0, V: 0, NEq: 0, VEq: 0 }, rincao: { cintaC: { N: 0, NEq: 0, S: 0, SEq: 0 }, heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } }, espigao6: { heel: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 }, apice: { N: 0, S: 0, H: 0, V: 0, NEq: 0, SEq: 0, HEq: 0, VEq: 0 } } };
var Na = "a";
function Oa(jb, kb) { if (!kb || !kb.esbelto) return; var lb = kb.lambda, mb = Array.isArray(lb) ? lb[0] : lb, nb = Array.isArray(lb) ? lb[1] : lb, ob = Math.max(mb || 0, nb || 0), pb = Ma.esbeltez[jb]; if (!pb || ob > pb.lambdaMax) Ma.esbeltez[jb] = { esbelto: true, eixo: (nb || 0) >= (mb || 0) ? "b" : "h", lambdaMax: ob }; }
function Pa(jb, kb, lb, mb, nb) { if (!Ma.grupos[jb] || kb > Ma.grupos[jb].eta) Ma.grupos[jb] = { eta: kb, onde: lb, comb: mb, governa: nb }; var ob = Ma.porModelo[Na]; if (ob && (!ob[jb] || kb > ob[jb].eta)) ob[jb] = { eta: kb, onde: lb, comb: mb, governa: nb }; }
var Qa = {}, Ra = !!(Ha.ok && V.DP);
Ma.creditoTopo = { aplicado: Ra, motivo: Ra ? "K_br,1 do contraventamento da cobertura e das paredes VERIFICADO em todas as asas (pior caso: banzo superior " + Math.round(Ha.BS.Kbr) + " × " + Math.round(Ha.BS.Kmin) + " kN/m; banzo inferior " + Math.round(Ha.BI.Kbr) + " × " + Math.round(Ha.BI.Kmin) + " kN/m): topo do pilar travado lateralmente, L0 pelo modelo engastado-apoiado" : "K_br,1 NÃO atende ou paredes sem diagonais (vedação rígida informada): SEM crédito de topo travado — pilar em balanço com mola de base" };
ka.push("T3L: " + Ma.creditoTopo.motivo + ".");
function Sa(jb) {
var kb = V[jb.grupo], lb = (ca._krEf !== null && typeof ca._krEf === "object") ? (ca._krEf[jb.grupo] != null ? ca._krEf[jb.grupo] : 1e9) : (ca._krEf != null ? ca._krEf : 1e9), mb = ja.E * kb.b * Math.pow(kb.h, 3) / 12, nb = ja.E * kb.h * Math.pow(kb.b, 3) / 12, ob = jb.grupo + "|" + jb.mem.id;
if (!Qa[ob]) { var pb = Math.abs(jb.mem.p1[2] - jb.mem.p0[2]), qb = (Math.PI / 3) * Math.tan(Math.PI / 3) / pb, rb = Ra ? function (sb, tb) { return _.betaEngastadoApoiado({ C: sb, EI: tb, L: pb }).beta; } : function (sb, tb) { return _.betaFlambagemMola({ C: sb, EI: tb, L: pb }).beta; };
Qa[ob] = [rb(Math.max(lb, qb * mb), mb), rb(Math.max(lb, qb * nb), nb), pb]; }
return Qa[ob];
}
var Ta = {}, Ua = {}, Va = { BS: 0, BI: 0 }; ga.nos.forEach(function (jb) { Ta[jb.id] = jb; });
var Wa = { BS: "BS", MS: "BS", BI: "BI", MI: "BI" };
ga.barras.forEach(function (jb) { if (!Wa[jb.grupo]) return; var kb = Ta[jb.i], lb = Ta[jb.j], mb = Math.sqrt(Math.pow(lb.x - kb.x, 2) + Math.pow(lb.y - kb.y, 2) + Math.pow(lb.z - kb.z, 2)) || 1; [jb.i, jb.j].forEach(function (nb) { if (!Ua[nb]) Ua[nb] = { g: Wa[jb.grupo], t: [(lb.x - kb.x) / mb, (lb.y - kb.y) / mb, (lb.z - kb.z) / mb] }; }); });
var Xa = {}, Ya = { BS: 1, BI: 1, PD: 1, DG: 1, MS: 1, MI: 1, MP: 1, MG: 1, T: 1, CM: 1, E: 1, RC: 1, CB: 1, DX: 1, DP: 1, LB: 1, FR: 1 }, Za = ea.cobertura.travBaixo, _a = {};
da.membros.forEach(function (jb) { _a[jb.id] = y(jb); });
var $a = {}; da.membros.forEach(function (jb) { if (jb.g === "E" || jb.g === "RC") { var kb = jb.canto, lb = jb.p1; $a[jb.id] = kb ? Math.sqrt(Math.pow(lb[0] - kb[0], 2) + Math.pow(lb[1] - kb[1], 2) + Math.pow(lb[2] - fa.Hp, 2)) : m(jb.p0, jb.p1); } });
function ab(jb, kb, lb) { var mb = jb.ax, nb = jb.vy, ob = [mb[1] * nb[2] - mb[2] * nb[1], mb[2] * nb[0] - mb[0] * nb[2], mb[0] * nb[1] - mb[1] * nb[0]], pb = [0, 1, 2].map(function (qb) { return kb.N * mb[qb] + kb.Vy * nb[qb] + kb.Vz * ob[qb]; }); return { N: Math.abs(kb.N), S: i(kb.Vy, kb.Vz), H: i(pb[0], pb[2]), V: Math.abs(pb[1]) }; }
[{ M: ga, r: va, tag: "a" }, { M: Aa, r: Ba, tag: "b" }].forEach(function (jb) {
var kb = jb.M, lb = jb.r; Na = jb.tag;
ta.forEach(function (mb) {
var nb = lb.combinacoes[mb.id]; if (!nb) return; var ob = p(mb), pb = ha(ob), qb = {}, rb = { mi: 0, miS: 0, pd: 0 }; La = Ka / pb.kmod;
var sb = {};
da.membros.forEach(function (vb) { if (vb.g !== "E" && vb.g !== "RC") return; var wb = v(kb, nb, vb.canto ? vb : h({}, vb, { canto: [vb.p0[0], vb.p0[1]] }), ea), xb = 0; kb.barras.forEach(function (zb) { if (zb.m === vb.id && nb.barras[zb.id]) nb.barras[zb.id].estacoes.forEach(function (Ab) { xb = Math.max(xb, Math.abs(Ab.Mz)); }); });
sb[vb.id] = { k: xb > 1e-9 && wb.M > xb ? wb.M / xb : 1, M: wb.M, Mmod: xb, Ra: wb.Ra, Rc: wb.Rc }; var yb = Ma.espigaoViga || (Ma.espigaoViga = { M: 0, Mmodelo: 0, k: 1, Ra: 0, Rc: 0, comb: null }); if (wb.M > yb.M) { yb.M = wb.M; yb.Mmodelo = xb; yb.comb = mb.id; } yb.k = Math.max(yb.k, sb[vb.id].k); yb.Ra = Math.max(yb.Ra, wb.Ra); yb.Rc = Math.max(yb.Rc, wb.Rc); });
kb.barras.forEach(function (vb) {
var wb = nb.barras[vb.id] && nb.barras[vb.id].estacoes; if (!wb) return; var xb = vb.grupo;
if (Ya[xb]) { var yb = Ma.esf[xb] || (Ma.esf[xb] = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); wb.forEach(function (Qb) { var Rb = Math.max(0, Qb.N), Sb = Math.max(0, -Qb.N), Tb = i(Qb.Vy, Qb.Vz); yb.Nt = Math.max(yb.Nt, Rb); yb.Nc = Math.max(yb.Nc, Sb); yb.V = Math.max(yb.V, Tb); yb.NtEq = Math.max(yb.NtEq, Rb * La); yb.NcEq = Math.max(yb.NcEq, Sb * La); yb.VEq = Math.max(yb.VEq, Tb * La); }); }
if (xb === "PD" || xb === "DG" || xb === "MP" || xb === "MG") [[vb.i, wb[0].N, vb.j], [vb.j, wb[wb.length - 1].N, vb.i]].forEach(function (Qb) { if (!Ua[Qb[0]]) return; var Rb = Ta[Qb[0]], Sb = Ta[Qb[2]], Tb = Math.sqrt(Math.pow(Sb.x - Rb.x, 2) + Math.pow(Sb.y - Rb.y, 2) + Math.pow(Sb.z - Rb.z, 2)) || 1, Ub = qb[Qb[0]] || (qb[Qb[0]] = [0, 0, 0]); Ub[0] += Qb[1] * (Sb.x - Rb.x) / Tb; Ub[1] += Qb[1] * (Sb.y - Rb.y) / Tb; Ub[2] += Qb[1] * (Sb.z - Rb.z) / Tb; });
if (xb === "DX" || xb === "DP") wb.forEach(function (Qb) { Xa[vb.id] = Math.max(Xa[vb.id] || 0, Math.max(0, Qb.N)); });
if (xb === "E" || xb === "RC") { var zb = vb.mem.g === "RC" ? Ma.rincao : (vb.mem.canto ? Ma.espigao : Ma.espigao6);
var Ab = /#(\d+)$/.exec(vb.id), Bb = vb.mem; if (vb.j && vb.i) { }
var Cb = null; ga.nos.forEach(function (Qb) { if (Math.abs(Qb.x + ea.origem.x - Bb.p1[0]) < 1e-3 && Math.abs(Qb.z + ea.origem.y - Bb.p1[1]) < 1e-3 && Math.abs(Qb.y - Bb.p1[2]) < 1e-3) Cb = Qb.id; });
var Db = null; if (Bb.tip) ga.nos.forEach(function (Qb) { if (Math.abs(Qb.x + ea.origem.x - Bb.canto[0]) < 1e-3 && Math.abs(Qb.z + ea.origem.y - Bb.canto[1]) < 1e-3 && Math.abs(Qb.y - fa.Hp) < 1e-3) Db = Qb.id; }); else if (!Bb.canto) { ga.nos.forEach(function (Qb) { if (Math.abs(Qb.x + ea.origem.x - Bb.p0[0]) < 1e-3 && Math.abs(Qb.z + ea.origem.y - Bb.p0[1]) < 1e-3 && Math.abs(Qb.y - Bb.p0[2]) < 1e-3) Db = Qb.id; }); } else Db = null;
if (vb.j === Cb) { var Eb = ab(vb, wb[wb.length - 1], nb), Fb = zb.apice; Fb.N = Math.max(Fb.N, Eb.N); Fb.S = Math.max(Fb.S, Eb.S); Fb.SEq = Math.max(Fb.SEq, Eb.S * La); Fb.H = Math.max(Fb.H, Eb.H); Fb.V = Math.max(Fb.V, Eb.V); Fb.NEq = Math.max(Fb.NEq, Eb.N * La); Fb.HEq = Math.max(Fb.HEq, Eb.H * La); Fb.VEq = Math.max(Fb.VEq, Eb.V * La); }
if (Db && vb.i === Db) { var Gb = ab(vb, wb[0], nb), Hb = zb.heel; Hb.N = Math.max(Hb.N, Gb.N); Hb.S = Math.max(Hb.S, Gb.S); Hb.SEq = Math.max(Hb.SEq, Gb.S * La); Hb.H = Math.max(Hb.H, Gb.H); Hb.V = Math.max(Hb.V, Gb.V); Hb.NEq = Math.max(Hb.NEq, Gb.N * La); Hb.HEq = Math.max(Hb.HEq, Gb.H * La); Hb.VEq = Math.max(Hb.VEq, Gb.V * La); }
var Ib = sb[vb.mem.id], Jb = 1 / Math.sqrt(1 + fa.incl * fa.incl / 2);
if (Ib && vb.j === Cb) { var Kb = zb.apice; Kb.S = Math.max(Kb.S, Ib.Ra * Jb); Kb.SEq = Math.max(Kb.SEq, Ib.Ra * Jb * La); Kb.V = Math.max(Kb.V, Ib.Ra); Kb.VEq = Math.max(Kb.VEq, Ib.Ra * La); }
if (Ib && Db && vb.i === Db) { var Lb = zb.heel; Lb.S = Math.max(Lb.S, Ib.Rc * Jb); Lb.SEq = Math.max(Lb.SEq, Ib.Rc * Jb * La); Lb.V = Math.max(Lb.V, Ib.Rc); Lb.VEq = Math.max(Lb.VEq, Ib.Rc * La); }
}
if (xb === "MS") { var Mb = ab(vb, wb[wb.length - 1], nb); if (/#\d+$/.test(vb.id) && vb.mem.p1 && Ta[vb.j] && Math.abs(Ta[vb.j].y - vb.mem.p1[2]) < 1e-3 && Math.abs(Ta[vb.j].x + ea.origem.x - vb.mem.p1[0]) < 1e-3) { Ma.meia.N = Math.max(Ma.meia.N, Mb.N); Ma.meia.V = Math.max(Ma.meia.V, i(Mb.H, Mb.V)); Ma.meia.NEq = Math.max(Ma.meia.NEq, Mb.N * La); Ma.meia.VEq = Math.max(Ma.meia.VEq, i(Mb.H, Mb.V) * La); } }
if (xb === "FR") wb.forEach(function (Qb) { if (Qb.N > Ma.cinta.N) { Ma.cinta.N = Qb.N; Ma.cinta.NEq = Qb.N * La; } });
if (xb === "FR") [[vb.i, wb[0], vb.mem.p0], [vb.j, wb[wb.length - 1], vb.mem.p1]].forEach(function (Qb) {
var Rb = Ta[Qb[0]]; if (!Rb || Math.abs(Rb.x + ea.origem.x - Qb[2][0]) > 1e-3 || Math.abs(Rb.z + ea.origem.y - Qb[2][1]) > 1e-3 || Math.abs(Rb.y - Qb[2][2]) > 1e-3) return;
var Sb = ab(vb, Qb[1], nb), Tb = Math.max(0, Qb[1].N), Ub = Ma.cinta.fim; if (fa.reflexos.some(function (Xb) { return Math.abs(Rb.x + ea.origem.x - Xb[0]) < 1e-3 && Math.abs(Rb.z + ea.origem.y - Xb[1]) < 1e-3; })) { var Vb = Ma.rincao.cintaC, Wb = Math.max(0, -Qb[1].N); Vb.N = Math.max(Vb.N, Wb); Vb.NEq = Math.max(Vb.NEq, Wb * La); Vb.S = Math.max(Vb.S, Sb.S); Vb.SEq = Math.max(Vb.SEq, Sb.S * La); return; }
Ub.N = Math.max(Ub.N, Tb); Ub.NEq = Math.max(Ub.NEq, Tb * La); Ub.S = Math.max(Ub.S, Sb.S); Ub.SEq = Math.max(Ub.SEq, Sb.S * La); });
if (xb === "MI") { var Nb = Ta[vb.j]; if (Nb && vb.mem.p1 && Math.abs(Nb.x + ea.origem.x - vb.mem.p1[0]) < 1e-3 && Math.abs(Nb.z + ea.origem.y - vb.mem.p1[1]) < 1e-3 && Math.abs(Nb.y - vb.mem.p1[2]) < 1e-3) { var Ob = wb[wb.length - 1], Pb = ab(vb, Ob, nb); rb.mi = Math.max(rb.mi, Math.abs(Ob.N)); rb.miS = Math.max(rb.miS, Pb.S); } }
if (xb === "PD" && vb.mem.tes != null && ((vb.mem.asa === "A" && (vb.mem.tes === 0 || vb.mem.tes === fa.xs.length - 1) && (Math.abs(vb.mem.p0[1] - ea.b / 2) < 1e-3 || (ea.anel && Math.abs(vb.mem.p0[1] - (ea.c - ea.b / 2)) < 1e-3))) || (vb.mem.asa !== "A" && (function (Qb) { return vb.mem.tes === Qb.zs.length - 1 && Math.abs(vb.mem.p0[0] - Qb.xc) < 1e-3; })(J(ea, vb.mem.asa))))) rb.pd = Math.max(rb.pd, Math.abs(wb[0].N));
if (xb === "LB") { wb.forEach(function (Qb) { var Rb = V.LB, Sb = _.barra2022(_.deAnalise(Qb, { b: Rb.b, h: Rb.h, L0y: vb.L, L0z: vb.L, L1: 0.01, classe: ia, perfil: pb })); Pa("LB", Sb.eta, vb.id + "@" + Qb.x.toFixed(2), mb.id + " " + ob, Sb.governa); Oa("LB", Sb); }); return; }
if (xb === "DV") return;
wb.forEach(function (Qb) {
var Rb = null, Sb = V[xb];
if (xb === "P" || xb === "PO") { var Tb = Sa(vb); Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Tb[0] * Tb[2], L0z: Tb[1] * Tb[2], L1: 0.01, classe: ia, perfil: pb })); }
else if (xb === "T" || xb === "CM" || xb === "FR") { var Ub = _a[vb.mem.id]; Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Ub, L0z: Ub, L1: _.L1PorBorda(Qb.Mz, { cima: 0.5, baixo: Za || Math.min(Ub, 2) }), classe: ia, perfil: pb })); }
else if (xb === "CB") { var Vb = m(vb.mem.p0, vb.mem.p1); Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Vb, L0z: Vb, L1: _.L1PorBorda(Qb.Mz, { cima: Math.max(fa.lp, _a[vb.mem.id]), baixo: Vb }), classe: ia, perfil: pb })); }
else if (xb === "E" || xb === "RC") { var Wb = $a[vb.mem.id], Xb = fa.dz * Math.sqrt(2) * Math.sqrt(1 + fa.incl * fa.incl / 2), Yb = sb[vb.mem.id] ? sb[vb.mem.id].k : 1; if (Yb > 1) Qb = h({}, Qb, { Mz: Qb.Mz * Yb }); Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Wb, L0z: Wb, L1: _.L1PorBorda(Qb.Mz, { cima: Xb, baixo: Wb }), classe: ia, perfil: pb })); }
else if (xb === "BS") { var Zb = Ha.asa[vb.mem.asa || "A"].BS; Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Math.max(fa.lp, _a[vb.mem.id]), L0z: Zb.L0z, L1: Zb.L0z, classe: ia, perfil: pb })); }
else if (xb === "BI") { var _b = Ha.asa[vb.mem.asa || "A"].BI; Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Math.max(fa.dz, _a[vb.mem.id]), L0z: _b.L0z, L1: _b.L0z, classe: ia, perfil: pb })); }
else if (xb === "MS") { var $b = Math.max(fa.lp, _a[vb.mem.id]); Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: $b, L0z: $b, L1: $b, classe: ia, perfil: pb })); }
else if (xb === "MI") { var ac = m(vb.mem.p0, vb.mem.p1); Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: Math.max(fa.dz, _a[vb.mem.id]), L0z: ac, L1: ac, classe: ia, perfil: pb })); }
else if (xb === "PD" || xb === "DG" || xb === "MP" || xb === "MG" || xb === "DX" || xb === "DP") { Rb = _.barra2022(_.deAnalise(Qb, { b: Sb.b, h: Sb.h, L0y: vb.L, L0z: vb.L, L1: 0.01, classe: ia, perfil: pb })); }
if (Rb) { Pa(xb, Rb.eta, vb.id + "@" + Qb.x.toFixed(2), mb.id + " " + ob, Rb.governa); Oa(xb, Rb);
if (xb === "E" && Rb.lambda) { var bc = Ma.compressaoE || null, cc = Math.max(Rb.lambda[0] || 0, Rb.lambda[1] || 0); if (!bc || cc > bc.lambdaMax) Ma.compressaoE = { barra: vb.id, L0y: $a[vb.mem.id], L0z: $a[vb.mem.id], lambda: Rb.lambda.slice(), lambdaMax: cc, limite: 140, eta: Rb.eta }; }
if ((xb === "DG" || xb === "MG") && Rb.lambda) { var dc = Ma["compressao" + xb] || null, ec = Math.max(Rb.lambda[0] || 0, Rb.lambda[1] || 0); if (!dc || ec > dc.lambdaMax) Ma["compressao" + xb] = { barra: vb.id, L0y: vb.L, L0z: vb.L, lambda: Rb.lambda.slice(), lambdaMax: ec, limite: 40 * Math.sqrt(12), eta: Rb.eta }; } }
});
});
Object.keys(qb).forEach(function (vb) { var wb = Ua[vb], xb = qb[vb], yb = xb[0] * wb.t[0] + xb[1] * wb.t[1] + xb[2] * wb.t[2], zb = Math.sqrt(Math.pow(xb[0] - yb * wb.t[0], 2) + Math.pow(xb[1] - yb * wb.t[1], 2) + Math.pow(xb[2] - yb * wb.t[2], 2)) * La; if (zb > Va[wb.g]) Va[wb.g] = zb; });
if (rb.mi > 0) { var tb = Ma.pontaMI, ub = i(rb.mi, rb.pd); tb.N = Math.max(tb.N, rb.mi); tb.NEq = Math.max(tb.NEq, rb.mi * La); tb.S = Math.max(tb.S, rb.miS); tb.SEq = Math.max(tb.SEq, rb.miS * La); tb.PD = Math.max(tb.PD, rb.pd); tb.PDEq = Math.max(tb.PDEq, rb.pd * La); tb.R = Math.max(tb.R, ub); tb.REq = Math.max(tb.REq, ub * La); }
kb.apoios.forEach(function (vb) {
var wb = nb.reacoes[vb.no]; if (!wb) return;
var xb = Ma.reacoes[vb.no] || (Ma.reacoes[vb.no] = { Nmax: -1e9, Nmin: 1e9, Hmax: 0, Mmax: 0, NminEq: 1e9, HmaxEq: 0, grupo: vb.grupo, mem: vb.mem });
xb.Nmax = Math.max(xb.Nmax, wb[1]); xb.Nmin = Math.min(xb.Nmin, wb[1]); xb.Hmax = Math.max(xb.Hmax, i(wb[0], wb[2])); xb.Mmax = Math.max(xb.Mmax, i(wb[3], wb[5])); xb.NminEq = Math.min(xb.NminEq, wb[1] * (wb[1] < 0 ? La : 1)); xb.HmaxEq = Math.max(xb.HmaxEq, i(wb[0], wb[2]) * La);
});
});
});
Na = "env";
Ma.excent = x(V);
Ma.torcaoFR = w(V, Ma.espigao, Ma.cinta, _.perfilEResist(ia, ha("curta")).f.fvd, Math.PI / 4, Ma.excent); Ma.detalheSela = (ca.params && ca.params.detalheSela) === "torcao" ? "torcao" : "chapa";
if (Ma.detalheSela === "torcao" && !Ma.torcaoFR.ok) Ma.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, torcao: true };
(function () {
var jb = Z.classe2022(ia), kb = ha("longa").kmod, lb = 0; function mb(nb) { var ob = $.alfaN(nb); return Math.min(jb.fc90k * kb / 1.4 * ob, 0.25 * jb.fc0k * kb / 1.4 * ob); }
Object.keys(Ma.reacoes).forEach(function (nb) { lb = Math.max(lb, Ma.reacoes[nb].Nmax); });
Ma.apoioEta = { FR: Math.max(lb > 0 ? 1.03 * lb / (V.BI.b * V.FR.b) / 1000 / mb(V.BI.b * 100) : 0, lb > 0 ? 1.03 * lb / (V.FR.b * V.P.b) / 1000 / mb(V.P.b * 100) : 0) };
if (Ma.apoioEta.FR > 1 + 1e-9) Ma.esbeltez.FR = { esbelto: true, eixo: "b", lambdaMax: 0, apoio: true };
})();
(function () {
var jb = ha("curta"), kb = { BS: (Ma.esf.BS ? Ma.esf.BS.Nc : 0) / 150, BI: (Ma.esf.BI ? Ma.esf.BI.Nc : 0) / 150 }, lb = [], mb = fa.xs.length * (ea.anel ? 2 : 1) + fa.zsTotal;
var nb = function (yb, zb) { return Ea.asaDe[yb] !== "A" ? [0, 0, zb, 0, 0, 0] : [zb, 0, 0, 0, 0, 0]; }; Ea.BS.forEach(function (yb) { lb.push({ tipo: "no", no: yb, F: nb(yb, kb.BS) }); }); Ea.BI.forEach(function (yb) { lb.push({ tipo: "no", no: yb, F: nb(yb, kb.BI) }); });
var ob = X.analisar({ nos: Da.nos, barras: Da.barras, apoios: Da.apoios, casos: [{ id: "F1D", cargas: lb }] }, { combinacoes: [{ id: "F1D", fatores: { F1D: 1 } }], estacoes: 3, comPCG: false });
if (!ob.ok) throw new Error("análise (F1d do contraventamento): " + (ob.motivo || JSON.stringify(ob.avisos))); q(ob.avisos);
var pb = { T: 0, LBc: 0, LBt: 0 }, qb = ob.combinacoes.F1D;
Da.barras.forEach(function (yb) {
var zb = qb.barras[yb.id] && qb.barras[yb.id].estacoes; if (!zb) return; var Ab = yb.grupo;
if (Ab === "DX" || Ab === "DV" || Ab === "DP") zb.forEach(function (Bb) { var Cb = Ab === "DX" ? "DXn" : (Ab === "DP" ? "DPn" : "DVn"), Db = Ab === "DP" ? "DP" : "DX", Eb = V[Db], Fb = h({}, Bb, { N: Math.abs(Bb.N) + (Xa[yb.id] || 0) }); pb[Cb] = Math.max(pb[Cb] || 0, Fb.N); var Gb = _.barra2022(_.deAnalise(Fb, { b: Eb.b, h: Eb.h, L0y: yb.L, L0z: yb.L, L1: 0.01, classe: ia, perfil: jb })); Pa(Db, Gb.eta, yb.id + "@" + Bb.x.toFixed(2), "F1d", Gb.governa); Oa(Db, Gb); });
else if (Ab === "T" || Ab === "CM") zb.forEach(function (Bb) { pb.T = Math.max(pb.T, Math.abs(Bb.N)); });
else if (Ab === "LB") zb.forEach(function (Bb) { var Cb = V.LB; pb.LBc = Math.max(pb.LBc, Math.max(0, -Bb.N)); pb.LBt = Math.max(pb.LBt, Math.max(0, Bb.N)); var Db = _.barra2022(_.deAnalise(Bb, { b: Cb.b, h: Cb.h, L0y: yb.L, L0z: yb.L, L1: 0.01, classe: ia, perfil: jb })); Pa("LB", Db.eta, yb.id + "@" + Bb.x.toFixed(2), "F1d", Db.governa); Oa("LB", Db); });
});
if (V.LB && (pb.LBc > 0 || pb.LBt > 0 || Ma.esf.LB)) { var rb = Ma.esf.LB || (Ma.esf.LB = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }); rb.Nt = Math.max(rb.Nt, pb.LBt); rb.Nc = Math.max(rb.Nc, pb.LBc); rb.NtEq = Math.max(rb.NtEq, pb.LBt); rb.NcEq = Math.max(rb.NcEq, pb.LBc); }
if (V.DX) { var sb = Ma.esf.DX || (Ma.esf.DX = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), tb = Math.max(pb.DXn || 0, pb.DVn || 0); sb.Nt = Math.max(sb.Nt, tb); sb.Nc = Math.max(sb.Nc, tb); sb.NtEq = Math.max(sb.NtEq, tb); sb.NcEq = Math.max(sb.NcEq, tb); }
if (V.DP) { var ub = Ma.esf.DP || (Ma.esf.DP = { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 }), vb = pb.DPn || 0; ub.Nt = Math.max(ub.Nt, vb); ub.Nc = Math.max(ub.Nc, vb); ub.NtEq = Math.max(ub.NtEq, vb); ub.NcEq = Math.max(ub.NcEq, vb); }
if (Ma.esf.T) { var wb = V.T, xb = _.barra2022(_.deAnalise({ N: -(Ma.esf.T.Nc + pb.T), My: 0, Mz: 0, Vy: 0, Vz: 0, T: 0 }, { b: wb.b, h: wb.h, L0y: 2, L0z: 2, L1: 0.01, classe: ia, perfil: jb })); Pa("T", xb.eta, "T (axial + F1d)", "F1d", xb.governa); }
Ma.f90Perp = Va; Ha.F1d = kb; Ha.nTes = mb; Ha.Fd = { BS: 2 / 3 * mb * kb.BS, BI: 2 / 3 * mb * kb.BI }; Ha.maxN = pb; Ha.sec = { BS: V.BS, BI: V.BI, LB: V.LB }; Ma.contrav = Ha;
})();
var bb = ha("permanente").phi, cb = Y.PSI["Q-cobertura"].psi2, db = Y.PSI.W.psi1;
var eb = [{ id: "g", fatores: { G1: 1, G2: 1 } }, { id: "q", fatores: { Q: 1 } }].concat(oa.filter(function (jb) { return jb.tipo === "W"; }).map(function (jb) { var kb = {}; kb[jb.id] = 1; return { id: "w" + jb.id, fatores: kb }; }));
var fb = null, gb = {}, hb = {}, ib = 0;
[ga, Aa].forEach(function (jb) {
fb = X.analisar({ nos: jb.nos, barras: jb.barras, apoios: jb.apoios, casos: ua.casos }, { combinacoes: eb, estacoes: 3, comPCG: true }); q(fb.avisos);
var kb = {}; ga.nos.forEach(function (qb) { kb[qb.id] = qb; });
var lb = function (qb, rb) { return fb.combinacoes[qb].desloc[rb] || [0, 0, 0]; };
function mb(qb) { var rb = lb("g", qb), sb = lb("q", qb); return [0, 1, 2].map(function (tb) { return rb[tb] * (1 + bb) + sb[tb] * (1 + cb * bb); }); }
function nb(qb, rb, sb, tb, ub) { var vb = sb / tb; if (!gb[qb] || vb > gb[qb].eta) gb[qb] = h({ mm: Math.round(sb * 1e5) / 100, limite_mm: Math.round(tb * 1e5) / 100, eta: vb, grupo: rb }, ub || {}); hb[rb] = Math.max(hb[rb] || 0, vb); }
var ob = {}; jb.barras.forEach(function (qb) { (ob[qb.m] = ob[qb.m] || []).push(qb); });
function pb(qb) { var rb = [], sb = {}; qb.forEach(function (tb) { [tb.i, tb.j].forEach(function (ub) { if (!sb[ub]) { sb[ub] = 1; rb.push(ub); } }); }); return rb; }
da.membros.forEach(function (qb) {
if (qb.tracao || ["P", "PO", "PD", "DG", "MP", "MG", "DX", "DV", "DP", "LB"].indexOf(qb.g) >= 0) return;
var rb = ob[qb.id] || []; if (!rb.length) return; var sb = pb(rb), tb = m(qb.p0, qb.p1), ub = function (Kb) { var Lb = kb[Kb], Mb = [Lb.x + ea.origem.x, Lb.z + ea.origem.y, Lb.y]; return ((Mb[0] - qb.p0[0]) * (qb.p1[0] - qb.p0[0]) + (Mb[1] - qb.p0[1]) * (qb.p1[1] - qb.p0[1]) + (Mb[2] - qb.p0[2]) * (qb.p1[2] - qb.p0[2])) / (tb * tb); };
var vb = (qb.g === "E" || qb.g === "RC") ? [qb.tip ? [qb.canto[0], qb.canto[1], fa.Hp] : qb.p0, qb.p1] : (qb.g === "CB" ? [qb.pe, qb.p1] : [qb.p0].concat(qb.nos || []).concat([qb.p1]));
if (qb.g === "BS" || qb.g === "MS") vb = (qb.nos || []).concat([qb.p1]).filter(function (Kb) { return Kb[2] >= fa.Hp - 1e-6; }); else if (qb.g === "E") { }
var wb = vb.map(function (Kb) { return ((Kb[0] - qb.p0[0]) * (qb.p1[0] - qb.p0[0]) + (Kb[1] - qb.p0[1]) * (qb.p1[1] - qb.p0[1]) + (Kb[2] - qb.p0[2]) * (qb.p1[2] - qb.p0[2])) / (tb * tb); }).sort(function (Kb, Lb) { return Kb - Lb; });
if (qb.g === "T" || qb.g === "CM" || qb.g === "FR" || qb.g === "BI" || qb.g === "MI") wb = [0].concat(wb.filter(function (Kb) { return Kb > 1e-6 && Kb < 1 - 1e-6; })).concat([1]);
var xb = sb.map(function (Kb) { return { n: Kb, t: ub(Kb) }; }).sort(function (Kb, Lb) { return Kb.t - Lb.t; }), yb;
function zb(Kb) { var Lb = null; xb.forEach(function (Mb) { if (Math.abs(Mb.t - Kb) < 1e-4) Lb = Mb; }); return Lb; }
for (yb = 0; yb + 1 < wb.length; yb++) {
var Ab = zb(wb[yb]), Bb = zb(wb[yb + 1]); if (!Ab || !Bb) continue; var Cb = mb(Ab.n), Db = mb(Bb.n), Eb = (wb[yb + 1] - wb[yb]) * tb;
xb.forEach(function (Kb) { if (Kb.t <= wb[yb] + 1e-4 || Kb.t >= wb[yb + 1] - 1e-4) return; var Lb = (Kb.t - wb[yb]) / (wb[yb + 1] - wb[yb]), Mb = mb(Kb.n), Nb = [0, 1, 2].map(function (Ob) { return Mb[Ob] - (Cb[Ob] + (Db[Ob] - Cb[Ob]) * Lb); }); nb("vao" + qb.g, qb.g, Math.sqrt(Nb[0] * Nb[0] + Nb[1] * Nb[1] + Nb[2] * Nb[2]), Eb / ca.limVao, { onde: qb.id }); });
}
if ((qb.g === "E" || qb.g === "RC") && qb.tip) { var Fb = wb[0], Gb = zb(0), Hb = zb(Fb); if (Gb && Hb) { var Ib = mb(Gb.n), Jb = mb(Hb.n); nb("balancoE", "E", Math.sqrt(Math.pow(Ib[0] - Jb[0], 2) + Math.pow(Ib[1] - Jb[1], 2) + Math.pow(Ib[2] - Jb[2], 2)), Fb * tb / ca.limBalanco); } }
});
jb.barras.forEach(function (qb) { if (qb.grupo !== "P" && qb.grupo !== "PO") return; var rb = qb.j, sb = Math.abs(qb.mem.p1[2] - qb.mem.p0[2]); oa.filter(function (tb) { return tb.tipo === "W"; }).forEach(function (tb) { var ub = lb("w" + tb.id, rb); ib = Math.max(ib, db * i(ub[0], ub[2]) / (sb / 300)); }); });
});
hb.P = Math.max(hb.P || 0, ib); gb.topoPilarVentoFreq_H300 = { eta: ib, grupo: "P" };
Ma.flechasMm = gb; Ma.flechas = hb; Ma.phi = bb; Ma.QCOB = la; Ma.G2 = ma; Ma.vento = { v0: na.v0, q: na.q, vk: na.vk, cpiMax: Math.max.apply(null, na.casos.map(function (jb) { return jb.cpi; })) }; Ma.casosVento = na.casos.map(function (jb) { return jb.id; });
Ma.secoes = l(V); Ma.modelo = ga; Ma.slipT = za; Object.defineProperty(Ma, "modeloB", { value: Aa, enumerable: false }); Ma.geometria = { info: { nH: fa.nH, dz: fa.dz, lp: fa.lp, xs: fa.xs, pernas: fa.pernas.map(function (jb) { return { asa: jb.asa, nHB: jb.nHB, zs: jb.zs, w: jb.w, c: jb.c }; }) }, tipologia: "T3TU", planta: ea.planta };
Ma.excepcionais = ta.filter(function (jb) { return /^EXC_/.test(jb.id); }).map(function (jb) { return jb.id; });
Object.defineProperty(Ma, "_casos", { value: oa, enumerable: false }); Object.defineProperty(Ma, "_analise", { value: va, enumerable: false }); Object.defineProperty(Ma, "_elu", { value: ta, enumerable: false });
Ma.cargasTotais = qa; Ma.tipologia = "T3TU"; Ma.planta = ea.planta; Ma.pendenciasRT = na.pendenciasRT;
(function () {
var jb = [], kb = Object.keys(Ma.grupos).filter(function (lb) { return Ma.grupos[lb].eta > 1 + 1e-9; });
if (kb.length) jb.push("peças que reprovam: " + kb.join(", "));
Object.keys(Ma.flechas || {}).forEach(function (lb) { if (Ma.flechas[lb] > 1 + 1e-9) jb.push("flecha acima do limite em " + lb); });
if (!Ha.ok) jb.push("K_br,1 do contraventamento não atende em alguma asa (razão " + Ha.razao.toFixed(2) + ")");
if (Ha.slip) ["DX", "DP"].forEach(function (lb) { if (Ha.slip[lb] && Ha.slip[lb].cabe === false) jb.push("pinos das diagonais " + lb + " não cabem"); });
Ma.preliminarTU = { preliminar: jb.length > 0, motivos: jb, pendenciasRT: na.pendenciasRT.length };
})(); Ma.rincaoCalhaKNm = B; Ma.rincaoAguaKNm = A; Ma.ventoGeometria = na.geometria; Ma.avisosAnalise = va.avisos;
Ma.avisos.push("T3L: não modelados (declarado): torção por excentricidade do vento (6.6), vento oblíquo, sombreamento entre as asas, caibros/ripas secundários, tesoura de rincão/“falsa tesoura” (o rincão é modelado como viga inclinada apoiada no canto côncavo e no vértice V); travamento inferior das terças adotado " + (Za ? Za + " m" : "= vão (a favor)") + "; espigão com L0 fora do plano = comprimento total do canto à cumeeira (sem crédito das terças).");
Ma.avisos.push("T3L: espigão, ligação espigão × cumeeira e tesoura de extremidade dimensionados pela ENVOLVENTE de 2 modelos — (a) terça com rigidez axial cheia (espigão como arco com tirante) e (b) estribo da terça no espigão com deslizamento dos pinos (" + za.n + " pinos Ø" + Math.round(za.d * 1000) + " por ponta, Ku = " + Math.round(za.Ku) + " kN/m por pino, NBR 7190-1:2022, 7.1.12): η do espigão (a) " + (Ma.porModelo.a.E ? Ma.porModelo.a.E.eta.toFixed(3) : "-") + " × (b) " + (Ma.porModelo.b.E ? Ma.porModelo.b.E.eta.toFixed(3) : "-") + ".");
Ma.avisos.push("T3L: momento de projeto do espigão = MAIOR entre a envolvente dos modelos (a)/(b) e a viga bi-apoiada canto–ápice com as forças VERTICAIS reais das terças (Mz da viga " + (Ma.espigaoViga ? Ma.espigaoViga.M.toFixed(2) : "-") + " kN·m na combinação " + (Ma.espigaoViga ? Ma.espigaoViga.comb : "-") + "; do modelo " + (Ma.espigaoViga ? Ma.espigaoViga.Mmodelo.toFixed(2) : "-") + " kN·m). EXIGÊNCIA DE PROJETO: terça BIAPOIADA entre as tesouras/meias-tesouras (rotação liberada em cada tesoura no modelo); a emenda passante transmite só a força AXIAL (tirante do arco do espigão); não é emenda rígida. A telha apoia nas terças; caibros sobre o espigão não estão no modelo.");
Ma.avisos.push("T3L: vento — ADICIONADOS à envolvente (sem substituir) os casos de vento paralelo à cumeeira com cpe = +0,2 na água de cabeceira a barlavento (" + oa.filter(function (jb) { return jb.extra; }).map(function (jb) { return jb.id; }).join(", ") + "); premissa a confirmar pelo RT.");
return Ma;
}
function P(U, V) {
var W = V.p, X = V.info, Y = W.origem.x, Z = W.origem.y, _ = {}, $ = { BS: [], BI: [], linhas: [], asaDe: {} };
U.nos.forEach(function (da) { _[Math.round(da.x * 1e4) + "," + Math.round(da.y * 1e4) + "," + Math.round(da.z * 1e4)] = da.id; });
function aa(da, ea, fa) { return _[Math.round((da - Y) * 1e4) + "," + Math.round(fa * 1e4) + "," + Math.round((ea - Z) * 1e4)]; }
function ba(da, ea, fa) { var ga = { g: "BS", asa: da, k: ea, nos: [] }, ha = { g: "BI", asa: da, k: ea, nos: [] }; fa(function (ia, ja) { if (ia) { $.BS.push(ia); ga.nos.push(ia); $.asaDe[ia] = da; } if (ja) { $.BI.push(ja); ha.nos.push(ja); $.asaDe[ja] = da; } }); $.linhas.push(ga, ha); }
var ca;
for (ca = 1; ca < 2 * X.nH; ca++) (function (da) { ba("A", ca, function (ea) { X.xs.forEach(function (fa) { ea(aa(fa, da, X.yT(da)), aa(fa, da, X.Hp)); }); }); })(ca * X.dz);
if (W.anel) for (ca = 1; ca < 2 * X.nH; ca++) (function (da) { ba("A", 100 + ca, function (ea) { X.xs.forEach(function (fa) { ea(aa(fa, W.c - da, X.yT(da)), aa(fa, W.c - da, X.Hp)); }); }); })(ca * X.dz);
X.pernas.forEach(function (da) { var ea = da.nHB; for (ca = 1; ca < 2 * ea; ca++) (function (fa) { ba(da.asa, ca, function (ga) { da.zs.forEach(function (ha) { ga(aa(da.xl + fa, ha, X.yTs(fa, da.w)), aa(da.xl + fa, ha, X.Hp)); }); }); })(ca <= ea ? da.dl[ca] : da.w - da.dl[2 * ea - ca]); });
return $;
}
function Q(U, V) {
var W = g().AN, X = [], Y = [];
V.linhas.forEach(function ($, aa) { var ba = $.asa !== "A" ? [0, 0, 1, 0, 0, 0] : [1, 0, 0, 0, 0, 0]; X.push({ id: "K" + aa, cargas: $.nos.map(function (da) { return { tipo: "no", no: da, F: ba }; }) }); var ca = {}; ca["K" + aa] = 1; Y.push({ id: "K" + aa, fatores: ca }); });
var Z = W.analisar({ nos: U.nos, barras: U.barras, apoios: U.apoios, casos: X }, { combinacoes: Y, estacoes: 3, comPCG: false });
if (!Z.ok) throw new Error("análise (rigidez do contraventamento): " + (Z.motivo || JSON.stringify(Z.avisos)));
var _ = { A: { BS: 1e12, BI: 1e12 }, linhas: [] };
V.linhas.forEach(function ($, aa) { var ba = Z.combinacoes["K" + aa].desloc, ca = 0, da = $.asa !== "A" ? 2 : 0; $.nos.forEach(function (fa) { ca = Math.max(ca, Math.abs((ba[fa] || [0, 0, 0])[da])); }); var ea = ca > 1e-12 ? 1 / ca : 1e12; if (!_[$.asa]) _[$.asa] = { BS: 1e12, BI: 1e12 }; _[$.asa][$.g] = Math.min(_[$.asa][$.g], ea); _.linhas.push({ g: $.g, asa: $.asa, k: $.k, K: ea }); });
return _;
}
function R(U, V, W) {
W = W || {}; var X = l(V), Y = [], Z, _, $, aa, ba, ca;
if (!X.LB) X.LB = { b: 0.10, h: 0.10 }; if (!X.DX) X.DX = { b: 0.08, h: 0.12 }; if (!U.params.vedacaoRigida && !X.DP) X.DP = { b: 0.12, h: 0.12 };
for (Z = 0; Z < (W.maxIter || 30); Z++) {
try { _ = O(U, X); } catch (ea) {
if (!/instável|mecanismo/.test(String(ea.message)) || Z >= 12) throw ea;
var da = false; Object.keys(X).forEach(function (fa) { if (e.crescer(U._pad3 || G(U), X, fa)) da = true; }); if (!da) throw ea; Y.push({ it: Z, sec: l(X), instavel: String(ea.message).slice(0, 120) }); continue;
}
ca = U._pad3; $ = e.pior(_, X); Y.push({ it: Z, sec: l(X), pior: $ }); if (W.aoIterar) W.aoIterar(Z, X, $);
aa = Object.keys($).filter(function (ea) { return $[ea] > 1 && X[ea]; });
if (!aa.length) return { secoes: X, resultado: _, historico: Y, semSolucao: false, pior: $ };
ba = false; aa.sort(function (ea, fa) { return $[fa] - $[ea]; }).forEach(function (ea) { if (e.crescer(ca, X, ea, _)) ba = true; });
if (!ba) return { secoes: X, resultado: _, historico: Y, semSolucao: true, pior: $ };
}
return { secoes: X, resultado: _, historico: Y, semSolucao: true, pior: $, motivo: "limite de iterações" };
}
function S(U, V, W) { return e.base(U, V, W); }
var T = { AGUA_CALHA_KNM: A, CALHA_KNM: B, pressaoCobertura: M, aguaDeFace: L, padrao: G, vento: K, casos: N, rodar: O, dimensionar: R, familias: P, kMedido: Q, base: S, T3L_LIM: C, CALHA_KNM: B };
if (typeof module !== "undefined" && module.exports) module.exports = T;
else a.MadT3TUCalc = T;
})(typeof window !== "undefined" ? window : this);
