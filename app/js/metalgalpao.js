/*RA:10ed6a6ec58f19a7a9a2a2db298548b4:d9fdc7e57b813fa69a60d86954d4e5b7*/
(function (a) {
"use strict";
function b(v, w) {
if (a[v]) return a[v];
if (typeof require === "function") { try { return require(w); } catch (x) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalLig", "./metalligacao.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f(v, w) { if (v == null || v === "") return w; var x = Number(v); return isFinite(x) ? x : w; }
function g(v) { return Math.round(v * 100) / 100; }
function h() { return c().vet; }
var i = {
vao: 12, comprimento: 18, espacamento: 6, peDireito: 6, inclinacao: 10, base: 0, x0: 0, z0: 0,
tipo: "alma-cheia",
aguas: 2,
pilar: "W250X32.7", viga: "W250X25.3", terca: "C150X12.2", contravento: "L51X51X4.8",
tirante: 0.0125, tapamento: "W150X13", banzo: "L64X64X6.4", diagonal: "L51X51X4.8",
alturaTrelica: 0.6, paineisTrelica: 0,
espTercas: 1.5, contraventos: true, tirantes: true, tapamentos: 0, ligacoes: true,
tChapa: 0.016, parafuso: "M20", parafusoTerca: "M12", parafusoTrelica: "M16",
linhasCorrentes: 1, travessaLateral: "", travessaOitao: "", alturasTravessas: null, alturasTravessasOitao: null, paredesComTravessa: null,
xsTapamentos: null, contraventoBarra: 0, contraventosCalc: null, maosFrancesas: null, maoFrancesaPerfil: "L51X51X4.8",
ligPlacaBase: null, ligPlacaBaseTap: null, ligJoelho: null, ligCumeeira: null, ligClip: null,
acoPerfil: "ASTM A572 Gr.50", acoTerca: "ASTM A36", acoBarra: "ASTM A36",
vedacao: null, doCalculo: false
};
function j() { return b("AcoVedacao", "./acovedacao.js"); }
function k() { return b("AcoModelo", "./acomodelo.js"); }
function l(v) {
var w = k(), x = j(), y = v.vedacao; if (!w || !w.layout || !y || !y.faces) return null;
var z = {};
["esquerda", "direita", "frente", "fundo"].forEach(function (B) {
var C = y.faces[B] || {}, D = x ? x.tipoFace(C) : String(C.tipo || "aberto");
z[B] = { tipo: D, alturaAlvenaria: f(C.alturaAlvenaria, x ? x.PARTIDA.alturaAlvenaria : 3) };
});
var A = w.PADRAO || {};
try {
return w.layout({ geometria: { vao: v.vao, comprimento: v.comprimento, espacamento: v.espacamento, peDireito: v.peDireito, inclinacaoPct: v.inclinacao, aguas: v.aguas === 1 ? 1 : 2 }, cobertura: {}, fechamentos: z,
espTercaMax: f(A.espTercaMax, 2.5), espTravessaMax: f(A.espTravessaMax, 2), espTapamentoMax: f(A.espTapamentoMax, 6), comprimentoContraventado: f(A.comprimentoContraventado, 60) }, []);
} catch (B) { return null; }
}
function m(v) { var w = e(); return w ? w.paraPerfil(v) : null; }
function n(v) { return { ok: false, motivo: v }; }
function o(v) {
if (!(v.vao >= 4 && v.vao <= 60)) return "Vão entre 4 e 60 m.";
if (!(v.comprimento >= 3 && v.comprimento <= 300)) return "Comprimento entre 3 e 300 m.";
if (!(v.espacamento >= 2 && v.espacamento <= 15)) return "Espaçamento dos pórticos entre 2 e 15 m.";
if (!(v.peDireito >= 2.5 && v.peDireito <= 25)) return "Pé-direito entre 2,5 e 25 m.";
if (!(v.inclinacao >= 2 && v.inclinacao <= 60)) return "Inclinação do telhado entre 2 % e 60 %.";
if (Number(v.aguas) === 1 && v.tipo === "trelicado") return "Treliçado de uma água: use a biblioteca de pórticos (Metálica › Pórticos industriais).";
var w = ["pilar", "terca", v.tipo === "trelicado" ? "banzo" : "viga", v.tipo === "trelicado" ? "diagonal" : "pilar"].filter(function (x) { return !m(v[x]); });
if (v.contraventos && !(f(v.contraventoBarra, 0) > 0) && !m(v.contravento)) w.push("contravento");
if (v.travessaLateral && !m(v.travessaLateral)) w.push("travessaLateral");
if (v.travessaOitao && !m(v.travessaOitao)) w.push("travessaOitao");
if (v.tapamentos > 0 && !m(v.tapamento)) w.push("tapamento");
if (w.length) return "Perfil não encontrado no catálogo: " + w.map(function (x) { return x + " = " + v[x]; }).join(", ") + ".";
return null;
}
function p(v, w) {
var x = {}; Object.keys(i).forEach(function (kb) { x[kb] = v && v[kb] != null && v[kb] !== "" ? v[kb] : i[kb]; });
["vao", "comprimento", "espacamento", "peDireito", "inclinacao", "base", "x0", "z0", "tirante", "alturaTrelica", "espTercas", "tChapa"].forEach(function (kb) { x[kb] = f(x[kb], i[kb]); });
x.tapamentos = Math.max(0, Math.round(f(x.tapamentos, 0)));
x.aguas = f(x.aguas, 2) === 1 ? 1 : 2;
var y = x.aguas === 1;
var z = [];
if (x.vedacao && x.vedacao.faces && !x.doCalculo && !x.travessaLateral && !x.travessaOitao) {
var A = l(x);
if (A) {
var B = A.travE.length ? A.travE : A.travD, C = A.travF.length ? A.travF : A.travB;
if (B.length) { x.travessaLateral = x.terca; x.alturasTravessas = B.slice(); }
if (C.length) { x.travessaOitao = x.terca; x.alturasTravessasOitao = C.slice(); }
x.paredesComTravessa = { esquerda: A.travE.length > 0, direita: A.travD.length > 0, frente: A.travF.length > 0, fundo: A.travB.length > 0 };
if (!(x.tapamentos > 0) && !(Array.isArray(x.xsTapamentos) && x.xsTapamentos.length) && (A.tapF.length || A.tapB.length)) { x.xsTapamentos = (A.tapF.length ? A.tapF : A.tapB).slice(); x.tapamentos = x.xsTapamentos.length; }
if (B.length || C.length) z.push("Fechamento: travessas de partida (" + x.terca + ") a cada até " + g(f((k().PADRAO || {}).espTravessaMax, 2)) + " m e colunas de tapamento a cada até " + g(f((k().PADRAO || {}).espTapamentoMax, 6)) + " m nos oitões fechados — a mesma regra do cálculo; confira no projeto estrutural");
} else z.push("Fechamento: o motor do cálculo (js/acomodelo.js) não carregou — sem as travessas de partida; a telha lateral ficou só nos pilares");
}
var D = o(x); if (D) return n(D);
if (typeof w !== "function") return n("Sem gerador de id.");
var E = Math.max(2, Math.round(x.comprimento / x.espacamento) + 1), F = x.comprimento / (E - 1);
var G = Math.atan(x.inclinacao / 100), H = Math.cos(G), I = Math.sin(G);
var J = m(x.pilar), K = x.tipo === "trelicado" ? null : m(x.viga), L = m(x.terca);
var M = c().faces(J).length ? J.d : 0.25, N = x.tChapa;
var O = x.base, P = x.x0, Q = x.z0, R = x.vao, S = x.peDireito;
var T = function (kb) { var lb = y ? kb : Math.min(kb, R - kb); return O + S + x.inclinacao / 100 * lb; };
var U = [], V = z.slice(), W = [], X = [], Y = { pilares: 0, vigas: 0, tercas: 0, tirantes: 0, contraventos: 0, tapamentos: 0, banzos: 0, diagonais: 0 };
function Z(kb, lb) {
if (!kb || kb.erro) { V.push((lb || "peça") + ": " + (kb ? kb.erro : "falhou")); return null; }
kb.id = String(w()); U.push(kb); W.push({ op: "criar", id: kb.id, caixa: kb }); return kb;
}
function _(kb, lb, mb) { return [P + kb, lb, Q + mb]; }
function $(kb) { return c().perfil(kb); }
var aa = [];
for (var ba = 0; ba < E; ba++) {
var ca = ba * F, da = { z: ca, pilares: [], vigas: [], nos: [] };
[0, 1].forEach(function (kb) {
var lb = kb ? R : 0, mb = T(kb ? R - M / 2 : M / 2) - O;
var nb = Z($({ origem: _(lb, O, ca), ex: [0, 1, 0], ey: [1, 0, 0], perfil: J, L: mb, papel: "Pilar", ifc: "IFCCOLUMN", aco: x.acoPerfil, nome: "Pilar " + (kb ? "direito" : "esquerdo") + " — pórtico " + (ba + 1) }), "pilar");
if (nb) { da.pilares.push(nb); Y.pilares++; }
});
if (x.tipo !== "trelicado") {
var ea = K.d, fa = M / 2 + N, ga = (y ? R - M / 2 : R / 2) - N, ha = (ga - fa) / H, ia = Math.atan(x.inclinacao / 100) * 180 / Math.PI;
(y ? [0] : [0, 1]).forEach(function (kb) {
var lb = kb ? -1 : 1, mb = kb ? R - fa : fa, nb = [lb * H, I, 0], ob = [-lb * I, H, 0];
var pb = _(mb, T(fa) - ea / (2 * H), ca);
var qb = Z($({ origem: pb, ex: nb, ey: ob, perfil: K, L: ha, cortes: { almaIni: ia, almaFim: ia }, papel: "Viga de cobertura", ifc: "IFCBEAM", aco: x.acoPerfil, nome: "Viga de cobertura " + (y ? "(uma água)" : (kb ? "direita" : "esquerda")) + " — pórtico " + (ba + 1) }), "viga");
if (qb) { da.vigas.push(qb); Y.vigas++; }
});
} else r(x, da, ba, ca, Z, Y, V, _, T, M, G);
aa.push(da);
}
var ja = L.d || L.bw || 0.15, ka = (y ? R : R / 2) / H, la = Math.max(2, Math.ceil((ka - 0.3) / x.espTercas) + 1), ma = [];
var na = []; for (var oa = 0; oa < la; oa++) na.push(0.15 / H + (M / 2) / H + oa * ((ka - 0.3 / H - (y ? 2 : 1) * (M / 2) / H) / (la - 1)));
for (var pa = 0; pa + 1 < E; pa++) {
var qa = [];
(y ? [0] : [0, 1]).forEach(function (kb) {
na.forEach(function (lb, mb) {
var nb = lb * H, ob = kb ? R - nb : nb, pb = kb ? [I, H, 0] : [-I, H, 0];
var qb = _(ob, T(nb), aa[pa].z + 0.005);
var rb = h().add(qb, h().mul(pb, ja / 2));
var sb = Z($({ origem: rb, ex: [0, 0, 1], ey: pb, perfil: L, L: F - 0.01, papel: "Terça", ifc: "IFCMEMBER", aco: x.acoTerca, nome: "Terça " + (kb ? "D" : "E") + (mb + 1) + " — vão " + (pa + 1) }), "terça");
if (sb) { qa.push({ cx: sb, lado: kb, j: mb }); Y.tercas++; }
});
});
ma.push(qa);
}
function ra(kb, lb, mb) {
var nb = kb / Math.sqrt(Math.max(1, lb) * Math.max(mb, 0.2)), ob = [0.00635, 0.00953, 0.0127, 0.01588, 0.01905, 0.0254];
if (!(mb > 0.2)) return kb;
for (var pb = 0; pb < ob.length; pb++) if (ob[pb] >= nb - 1e-6 && ob[pb] >= kb - 1e-6) return ob[pb];
return Math.max(kb, nb);
}
var sa = [[0.00635, "BR 1/4\" (D 6,35 mm) Gerdau"], [0.00953, "BR 3/8\" (D 9,53 mm) Gerdau"], [0.0127, "BR 1/2\" (D 12,70 mm) Gerdau"], [0.01588, "BR 5/8\" (D 15,88 mm) Gerdau"], [0.01905, "BR 3/4\" (D 19,05 mm) Gerdau"], [0.0254, "BR 1\" (D 25,40 mm) Gerdau"]];
function ta(kb) { for (var lb = 0; lb < sa.length; lb++) if (sa[lb][0] >= kb - 1e-6) { var mb = m(sa[lb][1]); if (mb) return mb; } return { forma: "circ", d: kb }; }
var ua = [];
if (x.tirantes && x.tirante > 0.005) {
var va = ta(x.tirante);
ma.forEach(function (kb, lb) {
[0, 1].forEach(function (mb) {
var nb = kb.filter(function (Hb) { return Hb.lado === mb; }).sort(function (Hb, Ib) { return Hb.j - Ib.j; });
var ob = Math.max(1, Math.round(f(x.linhasCorrentes, 1)));
for (var pb = 0; pb + 1 < nb.length; pb++) {
for (var qb = 1; qb <= ob; qb++) {
var rb = c().membro(nb[pb].cx), sb = c().membro(nb[pb + 1].cx), tb = rb.L * qb / (ob + 1);
var ub = c().membroPonto(rb, tb, 0, 0), vb = c().membroPonto(sb, tb, 0, 0), wb = h().sub(vb, ub), xb = h().len(wb), yb = h().unit(wb), zb = 0.05;
var Ab = Z($({ origem: h().sub(ub, h().mul(yb, zb)), ex: yb, ey: [0, 0, 1], perfil: va, L: xb + 2 * zb, papel: "Tirante", ifc: "IFCMEMBER", aco: x.acoBarra || "ASTM A36", nome: "Corrente — vão " + (lb + 1) }), "tirante");
if (Ab) { ua.push({ cx: Ab, a: nb[pb].cx, b: nb[pb + 1].cx }); Y.tirantes++; }
}
}
if (nb.length >= 2) {
var Bb = c().membro(nb[nb.length - 1].cx), Cb = c().membro(nb[nb.length - 2].cx);
for (var Db = 1; Db <= ob; Db++) {
var Eb = Cb.L * Db / (ob + 1), Fb = c().membroPonto(Cb, Eb, 0, 0), Gb = [];
if (2 * Db <= ob + 1) Gb.push(c().membroPonto(Bb, 0, 0, 0));
if (2 * Db >= ob + 1) Gb.push(c().membroPonto(Bb, Bb.L, 0, 0));
Gb.forEach(function (Hb) {
var Ib = h().sub(Hb, Fb), Jb = h().len(Ib), Kb = h().unit(Ib), Lb = c().membroPonto(Bb, Eb, 0, 0), Mb = h().unit(h().sub(Lb, Fb));
var Nb = Math.abs(h().dot ? h().dot(Kb, Mb) : (Kb[0] * Mb[0] + Kb[1] * Mb[1] + Kb[2] * Mb[2]));
var Ob = ra(x.tirante, Gb.length, Nb);
var Pb = Z($({ origem: Fb, ex: Kb, ey: [0, 1, 0], perfil: ta(Ob), L: Jb, papel: "Tirante", ifc: "IFCMEMBER", aco: x.acoBarra || "ASTM A36", nome: "Corrente diagonal (ancoragem) — vão " + (lb + 1) }), "tirante");
if (Pb) { ua.push({ cx: Pb, a: nb[nb.length - 2].cx, b: nb[nb.length - 1].cx, ancoragem: true }); Y.tirantes++; Y.ancoragens = (Y.ancoragens || 0) + 1; }
});
}
}
});
});
}
var wa = [], xa = f(x.contraventoBarra, 0) > 0 && Array.isArray(x.contraventosCalc) && x.contraventosCalc.length;
if (x.contraventos && xa) {
var ya = { forma: "circ", d: f(x.contraventoBarra, 0.016) };
x.contraventosCalc.forEach(function (kb, lb) {
var mb = kb.plano === "cobertura" ? -0.06 : 0;
var nb = _(kb.P1[0], O + kb.P1[1] + mb, kb.P1[2]), ob = _(kb.P2[0], O + kb.P2[1] + mb, kb.P2[2]);
var pb = h().sub(ob, nb), qb = h().len(pb); if (!(qb > 0.05)) return;
var rb = h().unit(pb), sb = Math.abs(rb[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var tb = Z($({ origem: nb, ex: rb, ey: sb, perfil: ya, L: qb, papel: kb.plano === "cobertura" ? "Contravento da cobertura" : "Contravento da parede", ifc: "IFCMEMBER", aco: x.acoBarra,
nome: (kb.plano === "cobertura" ? "Contravento da cobertura" : "Contravento da parede") + " Ø " + Math.round(ya.d * 1000) + " mm — " + (lb + 1) }), "contravento");
if (tb) { wa.push({ cx: tb, apoios: [], barra: true }); Y.contraventos++; }
});
V.push("Contraventamento em barra redonda: rosca, arruela biselada, porca e contraporca na chapa de apoio — detalhe típico nas pranchas (a ligação não é modelada peça a peça)");
} else if (x.contraventos) {
var za = m(x.contravento), Aa = za.a;
var Ba = E > 2 ? [0, E - 2] : [0];
Ba.forEach(function (kb) {
var lb = aa[kb], mb = aa[kb + 1];
if (x.tipo !== "trelicado") {
[0, 1].forEach(function (nb) {
var ob = lb.vigas[nb], pb = mb.vigas[nb]; if (!ob || !pb) return;
var qb = c().membro(ob), rb = c().membro(pb), sb = nb ? [I, H, 0] : [-I, H, 0], tb = 3;
for (var ub = 0; ub < tb; ub++) {
var vb = qb.L * (0.12 + 0.76 * ub / tb), wb = qb.L * (0.12 + 0.76 * (ub + 1) / tb);
var xb = c().membroPonto(qb, ub % 2 ? wb : vb, 0, 0), yb = c().membroPonto(rb, ub % 2 ? vb : wb, 0, 0);
xb = h().add(xb, h().mul(sb, Aa / 2)); yb = h().add(yb, h().mul(sb, Aa / 2));
var zb = h().sub(yb, xb), Ab = h().unit(zb);
var Bb = Z($({ origem: xb, ex: Ab, ey: sb, perfil: za, L: h().len(zb), papel: "Contravento da cobertura", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Contravento da cobertura — vão " + (kb + 1) }), "contravento");
if (Bb) { wa.push({ cx: Bb, apoios: [ob, pb] }); Y.contraventos++; }
}
});
}
[0, 1].forEach(function (nb) {
var ob = lb.pilares[nb], pb = mb.pilares[nb]; if (!ob || !pb) return;
var qb = nb ? R : 0, rb = [nb ? 1 : -1, 0, 0], sb = 0.4, tb = S - 0.5;
for (var ub = 0; ub < 2; ub++) {
var vb = O + sb + (tb - sb) * ub / 2, wb = O + sb + (tb - sb) * (ub + 1) / 2;
var xb = _(qb, ub % 2 ? wb : vb, lb.z), yb = _(qb, ub % 2 ? vb : wb, mb.z);
xb = h().add(xb, h().mul(rb, Aa / 2)); yb = h().add(yb, h().mul(rb, Aa / 2));
var zb = h().sub(yb, xb), Ab = h().unit(zb);
var Bb = Z($({ origem: xb, ex: Ab, ey: rb, perfil: za, L: h().len(zb), papel: "Contravento da parede", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Contravento da parede — vão " + (kb + 1) }), "contravento");
if (Bb) { wa.push({ cx: Bb, apoios: [ob, pb] }); Y.contraventos++; }
}
});
});
}
var Ca = [];
if (x.tapamentos > 0) {
var Da = m(x.tapamento), Ea = K ? K.d : f(x.alturaTrelica, 0.6);
[0, E - 1].forEach(function (kb) {
var lb = Array.isArray(x.xsTapamentos) && x.xsTapamentos.length ? x.xsTapamentos : null;
for (var mb = 1; mb <= (lb ? lb.length : x.tapamentos); mb++) {
var nb = lb ? f(lb[mb - 1], 0) : R * mb / (x.tapamentos + 1), ob = T(nb) - (K ? Ea / H : f(x.alturaTrelica, 0.6) + 0.1) - 0.01;
var pb = Z($({ origem: _(nb, O, aa[kb].z), ex: [0, 1, 0], ey: [0, 0, 1], perfil: Da, L: ob - O, papel: "Coluna de tapamento", ifc: "IFCCOLUMN", aco: x.acoPerfil, nome: "Coluna de tapamento — oitão " + (kb ? "fundo" : "frente") }), "tapamento");
if (pb) { Ca.push(pb); Y.tapamentos++; }
}
});
V.push("Coluna de tapamento: o topo ficou livre (ligação ao pórtico a detalhar)");
}
var Fa = [], Ga = x.paredesComTravessa || {};
if (x.travessaLateral && Array.isArray(x.alturasTravessas) && x.alturasTravessas.length) {
var Ha = m(x.travessaLateral), Ia = Ha.d || Ha.bw || 0.15;
[0, 1].forEach(function (kb) {
if (Ga[kb ? "direita" : "esquerda"] === false) return;
var lb = kb ? R + M / 2 + Ia / 2 : -M / 2 - Ia / 2, mb = [kb ? 1 : -1, 0, 0];
x.alturasTravessas.forEach(function (nb) {
for (var ob = 0; ob + 1 < E; ob++) {
var pb = Z($({ origem: _(lb, O + f(nb, 0), aa[ob].z + 0.005), ex: [0, 0, 1], ey: mb, perfil: Ha, L: F - 0.01, papel: "Travessa de fechamento", ifc: "IFCMEMBER", aco: x.acoTerca,
nome: "Travessa " + (kb ? "direita" : "esquerda") + " h = " + g(f(nb, 0)) + " m — vão " + (ob + 1) }), "travessa");
if (pb) { Fa.push(pb); Y.travessas = (Y.travessas || 0) + 1; }
}
});
});
}
if (x.travessaOitao && Array.isArray(x.alturasTravessasOitao) && x.alturasTravessasOitao.length) {
var Ja = m(x.travessaOitao), Ka = Ja.d || Ja.bw || 0.15, La = x.tapamentos > 0 || (x.xsTapamentos && x.xsTapamentos.length) ? m(x.tapamento) : null;
var Ma = [0].concat(Array.isArray(x.xsTapamentos) && x.xsTapamentos.length ? x.xsTapamentos.map(function (kb) { return f(kb, 0); }) : []).concat([R]);
var Na = Math.max(La ? La.d / 2 : 0, J.bf / 2);
[0, E - 1].forEach(function (kb) {
if (Ga[kb ? "fundo" : "frente"] === false) return;
var lb = aa[kb].z + (kb ? 1 : -1) * (Na + Ka / 2), mb = [0, 0, kb ? 1 : -1];
x.alturasTravessasOitao.forEach(function (nb) {
for (var ob = 0; ob + 1 < Ma.length; ob++) {
var pb = Ma[ob] + 0.005, qb = Ma[ob + 1] - 0.005;
var rb = Z($({ origem: _(pb, O + f(nb, 0), lb), ex: [1, 0, 0], ey: mb, perfil: Ja, L: qb - pb, papel: "Travessa de fechamento", ifc: "IFCMEMBER", aco: x.acoTerca,
nome: "Travessa do oitão " + (kb ? "fundo" : "frente") + " h = " + g(f(nb, 0)) + " m" }), "travessa");
if (rb) { Fa.push(rb); Y.travessas = (Y.travessas || 0) + 1; }
}
});
});
}
if (Fa.length) V.push("Travessas: clipes nos pilares e tirantes de parede no detalhe típico das pranchas");
if (Array.isArray(x.maosFrancesas) && x.maosFrancesas.length) {
var Oa = m(x.maoFrancesaPerfil);
if (!Oa) V.push("Mão-francesa: perfil " + x.maoFrancesaPerfil + " não está no catálogo");
else x.maosFrancesas.forEach(function (kb) {
var lb = aa[Math.max(0, Math.min(E - 1, Math.round(f(kb.k, 0))))]; if (!lb) return;
var mb = kb.k >= E - 1 ? -1 : 1, nb, ob;
if (kb.tipo === "viga" && K) {
var pb = f(kb.x, 0), qb = y ? pb : Math.min(pb, R - pb), rb = na.map(function (Hb) { return Hb * H; }), sb = 0;
rb.forEach(function (Hb, Ib) { if (Math.abs(Hb - qb) < Math.abs(rb[sb] - qb)) sb = Ib; });
var tb = y || pb < R / 2 ? rb[sb] : R - rb[sb], ub = T(tb) - K.d / H + 0.012, vb = T(tb) + 0.3 * ja * H, wb = vb - ub;
nb = _(tb, ub, lb.z); ob = _(tb, vb, lb.z + mb * wb);
} else if (kb.tipo === "pilar") {
var xb = kb.lado ? 1 : 0, yb = xb ? R - M / 2 + 0.012 : M / 2 - 0.012, zb = x.travessaLateral ? (m(x.travessaLateral).bw || 0.15) : 0.15;
var Ab = xb ? R + M / 2 + zb / 2 : -M / 2 - zb / 2, Bb = O + f(kb.y, 0), Cb = Math.abs(Ab - yb);
nb = _(yb, Bb, lb.z); ob = _(Ab, Bb, lb.z + mb * Cb);
} else return;
var Db = h().sub(ob, nb), Eb = h().unit(Db), Fb = h().unit(h().cross(Eb, [0, 1, 0])); if (!(h().len(Fb) > 0.5)) Fb = [1, 0, 0];
var Gb = Z($({ origem: nb, ex: Eb, ey: Fb, perfil: Oa, L: h().len(Db), papel: "Mão-francesa", ifc: "IFCMEMBER", aco: "ASTM A36", nome: "Mão-francesa — " + (kb.tipo === "viga" ? "viga" : "pilar") + " do pórtico " + (f(kb.k, 0) + 1) }), "mão-francesa");
if (Gb) Y.maosFrancesas = (Y.maosFrancesas || 0) + 1;
});
}
var Pa = null;
if (x.vedacao) {
var Qa = j();
if (!Qa) V.push("Vedação: o motor das telhas (js/acovedacao.js) não carregou — o galpão saiu sem telhas");
else {
var Ra = x.travessaLateral && Array.isArray(x.alturasTravessas) && x.alturasTravessas.length, Sa = x.travessaOitao && Array.isArray(x.alturasTravessasOitao) && x.alturasTravessasOitao.length;
var Ta = Ra ? (m(x.travessaLateral).d || m(x.travessaLateral).bw || 0.15) : 0, Ua = Sa ? (m(x.travessaOitao).d || m(x.travessaOitao).bw || 0.15) : 0;
var Va = (x.tapamentos > 0 || (x.xsTapamentos && x.xsTapamentos.length)) ? m(x.tapamento) : null, Wa = Math.max(Va ? Va.d / 2 : 0, (J.bf || 0.15) / 2);
var Xa = function (kb) { return M / 2 + (Ra && Ga[kb] !== false ? Ta : 0); }, Ya = function (kb) { return Wa + (Sa && Ga[kb] !== false ? Ua : 0); };
var Za = x.vedacao;
Pa = Qa.galpao({ vao: R, comprimento: (E - 1) * F, peDireito: S, inclinacao: x.inclinacao, aguas: y ? 1 : 2, base: O, x0: P, z0: Q,
apoio: { telha: ja, lateral: { esquerda: Xa("esquerda"), direita: Xa("direita") }, oitao: { frente: Ya("frente"), fundo: Ya("fundo") } },
cobertura: Za.cobertura, faces: Za.faces, beiral: Za.beiral, beiralOitao: Za.beiralOitao, calha: !!Za.calha, partida: Za.partida });
if (!Pa.ok) V.push("Vedação: " + Pa.motivo);
else {
Pa.pecas.forEach(function (kb) { var lb = Qa.caixa(kb); if (lb.erro) { V.push("Vedação (" + kb.nome + "): " + lb.erro); return; } if (Z(lb, kb.nome)) Y.vedacao = (Y.vedacao || 0) + 1; });
Pa.avisos.forEach(function (kb) { V.push("Vedação: " + kb); });
}
}
}
if (x.ligacoes) {
var _a = d(), $a = {};
U.forEach(function (kb) { $a[kb.id] = kb; });
var ab = function (kb) { return kb && kb.id != null && $a[kb.id] ? $a[kb.id] : kb; };
var bb = function (kb, lb, mb) {
var nb = String(w()), ob = {}; Object.keys(mb || {}).forEach(function (rb) { ob[rb] = mb[rb] && mb[rb].tipo ? ab(mb[rb]) : mb[rb]; }); ob.lig = nb;
lb = lb.map(ab);
var pb = _a.aplicar(kb, lb, ob);
X.push({ tipo: kb, ok: pb.ok, resumo: pb.ok ? pb.resumo : pb.motivo, avisos: pb.ok ? pb.avisos : [] });
if (!pb.ok) { V.push(_a.MACROS[kb].rotulo + ": " + pb.motivo); return; }
var qb = _a.ops(pb, w);
qb.ops.forEach(function (rb) {
W.push(rb);
if (rb.op === "criar" && $a[rb.id]) { rb.caixa.id = rb.id; $a[rb.id] = JSON.parse(JSON.stringify(rb.caixa)); }
if (rb.op === "metalFuros" && $a[rb.id]) { var sb = $a[rb.id]; sb.metalFuros = (sb.metalFuros || []).filter(function (tb) { return tb.lig !== rb.lig; }).concat(rb.furos.map(function (tb) { var ub = JSON.parse(JSON.stringify(tb)); ub.lig = rb.lig; return ub; })); }
});
};
var cb = { parafuso: x.parafuso, t: N };
var db = function (kb) { var lb = {}; Object.keys(kb || {}).forEach(function (mb) { lb[mb] = kb[mb]; }); return lb; };
var eb = x.ligPlacaBase ? db(x.ligPlacaBase) : {}, fb = x.ligPlacaBaseTap ? db(x.ligPlacaBaseTap) : {};
var gb = x.ligJoelho ? db(x.ligJoelho) : cb, hb = x.ligCumeeira ? db(x.ligCumeeira) : cb;
aa.forEach(function (kb) {
kb.pilares.forEach(function (lb) { bb("placaBase", [lb], eb); });
if (kb.vigas.length === 2) {
bb("chapaExtremidade", [kb.vigas[0], kb.pilares[0]], gb);
bb("chapaExtremidade", [kb.vigas[1], kb.pilares[1]], gb);
bb("chapaExtremidade", [kb.vigas[0], kb.vigas[1]], hb);
} else if (y && kb.vigas.length === 1) {
bb("chapaExtremidade", [kb.vigas[0], kb.pilares[0]], gb);
bb("chapaExtremidade", [kb.vigas[0], kb.pilares[1]], gb);
}
kb.nos.forEach(function (lb) { bb("noTrelica", lb.barras, { apoio: lb.apoio || null, parafuso: x.parafusoTrelica, parafusos: 2 }); });
});
Ca.forEach(function (kb) { bb("placaBase", [kb], fb); });
if (x.tipo !== "trelicado") {
aa.forEach(function (kb, lb) {
[0, 1].forEach(function (mb) {
var nb = kb.vigas[mb]; if (!nb) return;
var ob = lb > 0 ? ma[lb - 1].filter(function (qb) { return qb.lado === mb; }) : [], pb = lb < ma.length ? ma[lb].filter(function (qb) { return qb.lado === mb; }) : [];
na.forEach(function (qb, rb) {
var sb = ob.filter(function (xb) { return xb.j === rb; })[0], tb = pb.filter(function (xb) { return xb.j === rb; })[0];
var ub = sb || tb, vb = sb && tb ? tb : null; if (!ub) return;
var wb = { terca2: vb ? vb.cx : null, parafuso: x.ligClip && x.ligClip.parafuso ? x.ligClip.parafuso : x.parafusoTerca };
if (x.ligClip) { if (x.ligClip.cat) wb.cat = x.ligClip.cat; if (x.ligClip.parafusos) wb.parafusos = x.ligClip.parafusos; }
bb("clipTerca", [ub.cx, nb], wb);
});
});
});
} else V.push("Treliçado: as terças ficaram apoiadas no banzo superior sem clip (ligação a detalhar)");
wa.forEach(function (kb) { if (kb.barra) return; kb.apoios.forEach(function (lb) { bb("contraventamento", [kb.cx, lb], { parafuso: "M16", parafusos: 2 }); }); });
ua.forEach(function (kb) {
var lb = String(w()), mb = c().membro(ab(kb.cx)), nb = mb.X, ob = mb.P0;
[kb.a, kb.b].forEach(function (pb) {
var qb = c().furosDoEixo(c().membro(ab(pb)), ob, nb, 0, mb.L, 0.003);
if (!qb.length) { V.push("Tirante sem furo na terça " + pb.id); return; }
var rb = Math.round(x.tirante * 1000 * 10) / 10;
W.push({ op: "metalFuros", id: pb.id, lig: lb, furos: qb.map(function (sb) { return { face: sb.face, x: sb.x, y: sb.y, db: rb, d: rb + 1.5, l: rb + 1.5, tipo: "padrao" }; }) });
});
});
}
var ib = []; X.forEach(function (kb) { kb.avisos.forEach(function (lb) { if (ib.indexOf(lb) < 0) ib.push(lb); }); });
var jb = "Galpão " + g(R) + " × " + g(x.comprimento) + " m (" + E + " pórticos a cada " + g(F) + " m, pé-direito " + g(S) + " m, telhado " + (y ? "de uma água, " : "") + x.inclinacao + " %): " +
Y.pilares + " pilares, " + (x.tipo === "trelicado" ? Y.banzos + " banzos e " + Y.diagonais + " diagonais/montantes" : Y.vigas + " vigas") + ", " + Y.tercas + " terças, " + Y.tirantes + " tirantes, " + Y.contraventos + " contraventos" +
(Y.tapamentos ? ", " + Y.tapamentos + " colunas de tapamento" : "") + (Y.travessas ? ", " + Y.travessas + " travessas" : "") + (Y.maosFrancesas ? ", " + Y.maosFrancesas + " mãos-francesas" : "") +
(x.ligacoes ? "; " + X.filter(function (kb) { return kb.ok; }).length + " ligações" : "") +
(Pa && Pa.ok && Y.vedacao ? "; vedação: " + q(Pa.quantidades) : "") + ".";
return { ok: true, op: { op: "lote", id: String(w()), origem: "metal-galpao", ops: W }, pecas: U, ligacoes: X, avisos: V, avisosLigacoes: ib, resumo: jb, contagem: Y, par: x, porticos: E, espacamento: F,
vedacao: Pa && Pa.ok ? Pa.quantidades : null };
}
function q(v) {
var w = function (z) { return String(Math.round(z * 10) / 10).replace(".", ","); }, x = [];
if (v.cobertura.area > 0) x.push("cobertura " + w(v.cobertura.area) + " m²" + (v.cobertura.telhas ? " (" + v.cobertura.telhas + " telhas)" : ""));
if (v.fechamento.area > 0) x.push("fechamento " + w(v.fechamento.area) + " m²");
if (v.paredes.area > 0) x.push("alvenaria " + w(v.paredes.area) + " m²");
var y = Object.keys(v.lineares); if (y.length) x.push(y.map(function (z) { return z.toLowerCase().replace(/ \(.*\)$/, "") + " " + w(v.lineares[z]) + " m"; }).join(", "));
return x.join(", ");
}
function r(v, w, x, y, z, A, B, C, D, E, F) {
var G = m(v.banzo), H = m(v.diagonal), I = v.vao, J = f(v.alturaTrelica, 0.6), K = 0.02;
var L = E / 2 + K, M = I / 2, N = Math.round(f(v.paineisTrelica, 0)) || Math.max(2, Math.ceil((M - L) / 1.5));
var O = D(0) - J;
function P(T) { return y + T.b / 2; }
function Q(T, U, V, W) {
var X = h().sub(U, T), Y = h().unit(X), Z = h().cross([0, 0, 1], Y);
var _ = z(c().perfil({ origem: T, ex: Y, ey: Z, perfil: V, L: h().len(X), papel: W, ifc: "IFCMEMBER", aco: "ASTM A36", nome: W + " — pórtico " + (x + 1) }), W);
if (_) { if (/Banzo/.test(W)) A.banzos++; else A.diagonais++; }
return _;
}
function R(T, U, V) { return C(T, U, P(V)); }
var S = function (T) { return D(T) - G.a / 2 / Math.cos(F); };
[0, 1].forEach(function (T) {
var U = function (ba) { return T ? I - ba : ba; };
var V = []; for (var W = 0; W <= N; W++) V.push(L + (M - L) * W / N);
var X = Q(R(U(L), S(L), G), R(U(M), S(M), G), G, "Banzo superior");
var Y = Q(R(U(L), O + G.a / 2, G), R(U(M), O + G.a / 2, G), G, "Banzo inferior");
var Z = [], _ = [];
V.forEach(function (ba, ca) {
if (ca === N && T === 1) return;
var da = S(ba), ea = O + G.a / 2;
if (da - ea < 0.15) return;
Z[ca] = Q(R(U(ba), ea, H), R(U(ba), da, H), H, "Montante");
});
for (var $ = 0; $ < N; $++) {
_[$] = Q(R(U(V[$]), S(V[$]), H), R(U(V[$ + 1]), O + G.a / 2, H), H, "Diagonal");
}
w.trelica = w.trelica || [];
w.trelica.push({ bs: X, bi: Y, mont: Z, diag: _ });
var aa = w.pilares[T];
V.forEach(function (ba, ca) {
var da = [X, Z[ca], _[ca]].filter(Boolean);
var ea = [Y, Z[ca], ca > 0 ? _[ca - 1] : null].filter(Boolean);
if (ca === 0) { w.nos.push({ barras: da, apoio: aa }); w.nos.push({ barras: [Y].concat(Z[0] ? [Z[0]] : []), apoio: aa }); return; }
if (ca === N) { if (T === 1) { var fa = w.trelica[0]; w.nos.push({ barras: [fa.bs, X, fa.mont[N]].filter(Boolean) }); w.nos.push({ barras: [fa.bi, Y, fa.mont[N], fa.diag[N - 1], _[N - 1]].filter(Boolean) }); } return; }
if (da.length >= 2) w.nos.push({ barras: da });
if (ea.length >= 2) w.nos.push({ barras: ea });
});
});
}
function s(v, w) {
w = w || {};
if (!v || !v.ok || !v.modelo || !v.modelo.layout) return null;
var x = v.modelo, y = x.layout, z = x.par.geometria || {}, A = v.grupos || {}, B = v.ligacoes || {}, C = x.par.fechamentos || {};
var D = {}; (x.modelo.nos || []).forEach(function (W) { D[W.id] = W; });
var E = (x.modelo.barras || []).filter(function (W) { return W.papel === "contravento" && D[W.i] && D[W.j]; }).map(function (W) {
var X = D[W.i], Y = D[W.j]; return { P1: [X.x, X.y, X.z], P2: [Y.x, Y.y, Y.z], i: W.i, j: W.j };
});
function F(W) { var X = [W.P2[0] - W.P1[0], W.P2[1] - W.P1[1], W.P2[2] - W.P1[2]], Y = Math.sqrt(X[0] * X[0] + X[1] * X[1] + X[2] * X[2]) || 1; return [X[0] / Y, X[1] / Y, X[2] / Y]; }
var G = true;
while (G) {
G = false;
for (var H = 0; H < E.length && !G; H++) for (var I = H + 1; I < E.length && !G; I++) {
var J = E[H], K = E[I], L = F(J), M = F(K), N = Math.abs(L[0] * M[0] + L[1] * M[1] + L[2] * M[2]) > 0.9999;
if (!N) continue;
var O = J.j === K.i ? "AjBi" : J.i === K.j ? "AiBj" : J.j === K.j ? "AjBj" : J.i === K.i ? "AiBi" : null; if (!O) continue;
var P = O === "AjBi" ? { P1: J.P1, P2: K.P2, i: J.i, j: K.j } : O === "AiBj" ? { P1: K.P1, P2: J.P2, i: K.i, j: J.j } : O === "AjBj" ? { P1: J.P1, P2: K.P1, i: J.i, j: K.i } : { P1: J.P2, P2: K.P2, i: J.j, j: K.j };
E.splice(I, 1); E.splice(H, 1, P); G = true;
}
}
E.forEach(function (W) { W.plano = Math.min(W.P1[1], W.P2[1]) >= y.H - 1e-6 ? "cobertura" : "parede"; });
var Q = [];
x.membros.forEach(function (W) {
if (!W.maosFrancesas || !W.maosFrancesas.length || !D[W.nos[0]] || !D[W.nos[W.nos.length - 1]]) return;
var X = D[W.nos[0]], Y = D[W.nos[W.nos.length - 1]], Z = Math.sqrt(Math.pow(Y.x - X.x, 2) + Math.pow(Y.y - X.y, 2) + Math.pow(Y.z - X.z, 2)) || 1;
W.maosFrancesas.forEach(function (_) {
var $ = _ / Z, aa = X.x + (Y.x - X.x) * $, ba = X.y + (Y.y - X.y) * $;
if (W.papel === "viga") Q.push({ tipo: "viga", k: W.k, x: aa });
else if (W.papel === "pilar") Q.push({ tipo: "pilar", k: W.k, lado: W.lado ? 1 : 0, y: ba });
});
});
function R(W) { var X = String((C[W] || {}).tipo || "telha").toLowerCase(); return /telha|misto/.test(X); }
function S(W, X) { var Y = f((C[X] || {}).alturaAlvenaria, 0); return (W || []).filter(function (Z) { return !(/misto/.test(String((C[X] || {}).tipo || "")) && Z < Y - 1e-6); }); }
var T = v.travessas && v.travessas.lateral && v.travessas.lateral.ok ? v.travessas.lateral : null, U = v.travessas && v.travessas.oitao && v.travessas.oitao.ok ? v.travessas.oitao : null;
var V = function (W) { return B[W] && B[W].desenho ? B[W].desenho : null; };
return {
vao: y.vao, comprimento: y.Lt, espacamento: y.esp, peDireito: y.H, inclinacao: Math.round(y.i * 100 * 1000) / 1000, base: f(w.base, 0), x0: f(w.x0, 0), z0: f(w.z0, 0),
tipo: "alma-cheia", aguas: y.aguas === 1 ? 1 : 2, pilar: A.pilar && A.pilar.perfil, viga: A.viga && A.viga.perfil, tapamento: A.tapamento && A.tapamento.perfil || i.tapamento,
terca: v.tercas && v.tercas.ok ? v.tercas.perfil : i.terca, espTercas: y.sT, linhasCorrentes: v.tercas && v.tercas.ok ? Math.max(1, v.tercas.linhas) : 1,
tirante: v.tercas && v.tercas.linhaTirante ? v.tercas.linhaTirante.d / 1000 : 0.0095,
tapamentos: (y.tapF || []).length, xsTapamentos: (y.tapF || []).slice(),
travessaLateral: T ? T.perfil : "", alturasTravessas: T ? S(y.travE, "esquerda") : null,
travessaOitao: U ? U.perfil : "", alturasTravessasOitao: U ? S(y.travF, "frente") : null,
paredesComTravessa: { esquerda: R("esquerda"), direita: R("direita"), frente: R("frente"), fundo: R("fundo") },
contraventos: E.length > 0, contraventoBarra: x.par.contraventamento === "X-cantoneira" ? 0 : f(x.par.contraventoDiametro, 12.5) / 1000, contraventosCalc: E,
maosFrancesas: Q, ligacoes: true,
maoFrancesaPerfil: (function () { var W = v.ligacoes || {}, X = W.maoFrancesaViga || W.maoFrancesaPilar; return X && X.dimensoes && X.dimensoes.perfil ? X.dimensoes.perfil : i.maoFrancesaPerfil; })(),
ligPlacaBase: V("base"), ligPlacaBaseTap: V("baseTapamento"), ligJoelho: V("joelho"), ligCumeeira: V("cumeeira"), ligClip: V("clip"),
acoPerfil: (x.grupos.pilar && x.grupos.pilar.aco && x.grupos.pilar.aco.id) || i.acoPerfil, acoTerca: (v.tercas && v.tercas.aco) || i.acoTerca, acoBarra: i.acoBarra,
vedacao: t(C, w.vedacao), doCalculo: true
};
}
function t(v, w) {
if (w === false) return null;
w = w || {};
var x = {};
["esquerda", "direita", "frente", "fundo"].forEach(function (z) {
var A = v[z] || {}, B = (w.faces && w.faces[z]) || {};
x[z] = { tipo: A.tipo || "telha", alturaAlvenaria: A.alturaAlvenaria, telhaId: B.telhaId || "", paredeId: B.paredeId || "", bloco: B.bloco || "",
aberturas: (Array.isArray(A.aberturas) ? A.aberturas : []).map(function (C) { return { s0: f(C.s0, 0), s1: f(C.s1, 0), altura: f(C.altura, 0), base: f(C.base, 0) }; }) };
});
var y = { cobertura: w.semCobertura ? null : { telhaId: w.telhaCobertura || "" }, faces: x, calha: !!w.calha };
if (w.beiral != null) y.beiral = f(w.beiral, null);
if (w.beiralOitao != null) y.beiralOitao = f(w.beiralOitao, null);
return y;
}
var u = { PADRAO: i, gerar: p, parDoCalculo: s, validar: function (v) { var w = {}; Object.keys(i).forEach(function (x) { w[x] = v && v[x] != null ? v[x] : i[x]; }); return o(w); } };
a.BimMetalGalpao = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
