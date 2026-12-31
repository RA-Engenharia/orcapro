/*RA:79622369cdc9c6a9af7087963e6548c3:ac85885eefcdd4fbae1504a1c5dda42c*/
(function (a) {
"use strict";
function b(la, ma) { if (a[la]) return a[la]; if (typeof require === "function") { try { return require(ma); } catch (na) {} } return null; }
function c() { return b("MetalProntas", "./metalprontas.js"); }
function d() { return b("AcoAcessos", "./acoacessos.js"); }
var e = Math.PI / 180;
function f(la, ma) { if (la == null || la === "") return ma; var na = Number(String(la).replace(",", ".")); return isFinite(na) ? na : ma; }
function g(la) { return Math.round(la * 1e4) / 1e4; }
function h(la, ma) { ma = ma == null ? 2 : ma; return (Math.round(f(la, 0) * Math.pow(10, ma)) / Math.pow(10, ma)).toFixed(ma).replace(".", ","); }
var i = { altura: 1.10, intermediaria: 0.70, rodape: 0.20, tRodape: 0.00475 };
function j(la, ma, na) {
var oa = [f(ma.alturaGuarda, i.altura)];
if (f(ma.intermediaria, i.intermediaria) > 0) oa.push(f(ma.intermediaria, i.intermediaria));
return { gid: na, montante: ma.montante, corrimao: ma.corrimao, altura: oa[0], alturas: oa, espac: f(ma.espac, 1.2), aco: "ASTM A36", rodape: ma.rodape === false ? 0 : f(ma.hRodape, i.rodape), tRodape: f(ma.tRodape, i.tRodape),
terminal: { ini: ma.terminalIni, fim: ma.terminalFim }, perna: ma.perna };
}
function k(la, ma, na, oa) {
var pa = la.perfilDe(ma.corrimao);
return { ladosLivres: na, ladosProtegidos: oa, altura: f(ma.alturaGuarda, i.altura), alturas: f(ma.intermediaria, i.intermediaria) > 0 ? [f(ma.intermediaria, i.intermediaria)] : [], rodape: ma.rodape === false ? 0 : f(ma.hRodape, i.rodape), espacMontantes: f(ma.espac, 1.2), superiorPlano: pa ? pa.forma !== "tubo-circ" : null };
}
function l(la, ma, na, oa, pa) {
if (!na || !na.metal) return na;
if (pa === "grade") return la.aplicarGrade(na, oa);
var qa = d(); if (!qa) return na;
var ra = qa.pisoKgM2(pa, { t: na.metal.t, cordao: oa.cordao, losangoMenor: oa.losangoMenor, furoD: oa.furoD, furoPasso: oa.furoPasso }), sa = na.metal.dim ? f(na.metal.dim.areaLiq, 0) : 0, ta = g(ra.kgm2 * sa);
na.metal.papel = pa === "xadrez" ? "Piso em chapa xadrez" : (pa === "expandida" ? "Piso em chapa expandida" : (pa === "perfurada" ? "Piso em chapa perfurada" : "Piso em chapa"));
na.metal.piso = { tipo: pa, kgm2: ra.kgm2, fonte: ra.fonte };
na.massa = ta; na.volume = g(ta / la.RHO * 1e2) / 1e2; na.medidas = na.medidas || {}; na.medidas.massa = ta; na.medidas.volume = na.volume;
return na;
}
function m(la, ma) { return la && la.cont && la.cont[ma] ? la.cont[ma] : 0; }
function n(la) { return la.piso === "grade" ? f(la.gradeH, 0.03) : f(la.tPiso, 0.00635); }
function o(la, ma) { return { tipo: "piso", material: la.piso === "grade" ? "grade" : (la.piso === "xadrez" ? "chapa" : la.piso), vao: ma, t: f(la.tPiso, 0.00635), gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, q: d() ? d().sobrecarga(la.usoPiso, la.qInformado).q : 3 }; }
function p(la, ma) { return d() ? d().sobrecarga(la.usoPiso, la.qInformado, ma).q : 3; }
function q(la, ma) { var na = d(); if (!na) return 0.5; var oa = ma.piso === "grade" ? na.pisoKgM2("grade", ma).kgm2 : na.pisoKgM2(ma.piso === "xadrez" ? "xadrez" : ma.piso, { t: ma.tPiso }).kgm2; return g(oa * 9.81 / 1000); }
function r(la, ma, na, oa, pa, qa, ra) {
var sa = la.perfilDe(qa.corrimao) || la.perfilDe("HSS48.3X3.7"); if (!sa) return 0;
var ta = la.sub(oa, na); ta[1] = 0; var ua = la.len(ta) - 0.04; if (!(ua > 0.2)) return 0;
var va = la.unit(ta), wa = la.add(la.add(na, la.mul(va, 0.02)), [0, 0, 0]), xa = ma.pecas.length, ya = [0.15, 0.55, 1.0];
[0, ua].forEach(function (Aa) { ma.perfil({ origem: la.add(wa, la.add(la.mul(va, Aa), [0, pa + 0.1, 0])), ex: la.UP, ey: [1, 0, 0], perfil: sa, L: 0.95, papel: "Cancela de autofechamento", ifc: "IFCDOOR", aco: "ASTM A36", lig: "gc-cancela-" + ra, nome: "Cancela — montante" }, "cancela"); });
ya.forEach(function (Aa) { ma.perfil({ origem: la.add(wa, [0, pa + 0.1 + Aa * 0.95 / 1.0 * (Aa === 1.0 ? 1 : 1), 0]), ex: va, ey: la.UP, perfil: sa, L: ua, papel: "Cancela de autofechamento", ifc: "IFCDOOR", aco: "ASTM A36", lig: "gc-cancela-" + ra, nome: "Cancela — travessa" }, "cancela"); });
for (var za = xa; za < ma.pecas.length; za++) ma.pecas[za].metal.acessorio = "cancela";
ma.avisos.push("Cancela de autofechamento: dobradiça com mola (ou gravidade) abrindo para dentro da plataforma, fechando sozinha — especificar o fabricante");
return ma.pecas.length - xa;
}
var s = { rotulo: "Escada de marinheiro", cliques: 1, calcula: true, PADRAO: {
altura: 6.0, largura: 0.45, espac: 0.30, afast: 0.18, diamDegrau: 0.025, secaoDegrau: "redonda", montB: 0.0635, montT: 0.0095,
gaiola: "auto", gaiolaInicio: 2.0, gaiolaDiam: 0.70, gaiolaVert: 0.25, arcosEsp: 1.20, arcoB: 0.050, arcoT: 0.00635,
ultrapassa: 1.10, lanceMax: 6.0, descansoSempre: false, deslocLances: 0.80, espFixacao: 2.0, cancela: true, antiderrapante: true, outrosImpossiveis: false, spqDefinido: false, projetoHabilitado: false, saida: "frente", desembarqueLarg: 0.80,
patamarProf: 0.80, montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espacGuarda: 1.0, usoGuarda: "industrial", piso: "grade", gradeH: 0.030, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
patamarPerfil: "C150X12.2", aco: "ASTM A36" },
nums: ["altura", "largura", "espac", "afast", "diamDegrau", "montB", "montT", "gaiolaInicio", "gaiolaDiam", "gaiolaVert", "arcosEsp", "arcoB", "arcoT", "ultrapassa", "lanceMax", "deslocLances", "espFixacao", "patamarProf", "espacGuarda", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS"],
bools: ["cancela", "antiderrapante", "outrosImpossiveis", "spqDefinido", "projetoHabilitado", "descansoSempre"], perfis: ["montante", "corrimao", "patamarPerfil"],
validar: function (la) {
if (!(la.altura >= 0.8 && la.altura <= 40)) return "Escada de marinheiro: altura entre 0,80 e 40 m.";
if (!(la.largura >= 0.3 && la.largura <= 0.8)) return "Largura entre montantes de 0,30 a 0,80 m (a NR-12 pede 0,40 a 0,60 m).";
if (!(la.espac >= 0.2 && la.espac <= 0.4)) return "Espaçamento máximo dos degraus de 0,20 a 0,40 m.";
if (!(la.afast >= 0.05 && la.afast <= 0.6)) return "Afastamento da parede de 0,05 a 0,60 m.";
if (!(la.diamDegrau >= 0.016 && la.diamDegrau <= 0.05)) return "Degrau (barra redonda) de 16 a 50 mm.";
if (la.gaiola !== "nao" && !(la.gaiolaDiam > la.largura + 0.1 && la.gaiolaDiam <= 1.2)) return "Gaiola: o diâmetro passa a largura da escada em pelo menos 10 cm.";
if (!(la.lanceMax >= 2 && la.lanceMax <= 10)) return "Altura máxima por lance de 2 a 10 m.";
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = la.largura, ra = String(na()), sa = ma.pecas.length, ta = la.gaiola === "sim" || (la.gaiola === "auto" && la.altura > 3.5);
var ua = la.altura <= 10 && !la.descansoSempre ? 1 : Math.max(2, Math.ceil(la.altura / la.lanceMax - 1e-9));
var va = la.altura / ua, wa = 0, xa = 0, ya = 0;
var za = la.gaiolaDiam / 2, Aa = -Math.sqrt(Math.max(0, za * za - qa * qa / 4)), Ba = Math.atan2(qa / 2, -Aa);
var Ca = [];
for (var Da = 0; Da < ua; Da++) {
var Ea = va * Da, Fa = va * (Da + 1), Ga = (Da % 2) * Math.max(la.deslocLances, 0.70);
var Ha = Da === ua - 1, Ia = la.ultrapassa;
[1, -1].forEach(function (yb) {
var zb = Ga + (yb > 0 ? qa / 2 + la.montT : -qa / 2);
ma.chapa({ origem: [-la.montB / 2, Ea, zb], ex: pa.UP, ey: [1, 0, 0], t: la.montT, ret: { L: Fa - Ea + Ia, B: la.montB }, papel: "Montante da escada de marinheiro", aco: la.aco, nome: "Montante " + (yb > 0 ? "esquerdo" : "direito") + " — lance " + (Da + 1) }, "montantes");
});
var Ja = Math.max(1, Math.ceil((Fa - Ea) / la.espac - 1e-9)), Ka = (Fa - Ea) / Ja;
if (Da === 0) { wa = Ka; xa = Ka; }
for (var La = 1; La <= Ja; La++) {
ma.perfil({ origem: [0, Ea + La * Ka, Ga - qa / 2], ex: [0, 0, 1], ey: pa.UP, perfil: la.secaoDegrau === "quadrada" ? { forma: "ret", b: la.diamDegrau, h: la.diamDegrau } : { forma: "circ", d: la.diamDegrau }, L: qa, papel: "Degrau da escada de marinheiro", ifc: "IFCMEMBER", aco: la.aco, nome: "Degrau " + La + " — lance " + (Da + 1) }, "degraus");
}
var Ma = Math.max(2, Math.ceil((Fa - Ea + Ia * (Ha ? 1 : 0)) / la.espFixacao - 1e-9) + 1);
for (var Na = 0; Na < Ma; Na++) {
var Oa = Ea + 0.3 + (Fa - Ea + (Ha ? Ia - 0.3 : 0) - 0.6) * Na / (Ma - 1);
[1, -1].forEach(function (yb) {
var zb = Ga + (yb > 0 ? qa / 2 + la.montT : -qa / 2);
ma.chapa({ origem: [la.montB / 2, Oa, zb], ex: [1, 0, 0], ey: pa.UP, t: la.montT, ret: { L: Math.max(0.02, la.afast - la.montB / 2), B: 0.08 }, papel: "Suporte da escada de marinheiro", aco: la.aco, nome: "Suporte " + (Na + 1) + " — lance " + (Da + 1) }, "suportes");
});
}
if (ta) {
var Pa = Da === 0 ? Ea + la.gaiolaInicio : Ea + 0.1, Qa = Fa + Ia;
if (Qa - Pa > 0.3) {
var Ra = Math.max(1, Math.ceil((Qa - Pa) / la.arcosEsp - 1e-9)), Sa = za * (2 * Math.PI - 2 * Ba), Ta = Math.max(2, Math.ceil(Sa / la.gaiolaVert - 1e-9) - 1);
for (var Ua = 0; Ua <= Ra; Ua++) {
var Va = Pa + (Qa - Pa) * Ua / Ra, Wa = [], Xa;
for (Xa = 0; Xa <= 24; Xa++) { var Ya = Ba + (2 * Math.PI - 2 * Ba) * Xa / 24; Wa.push([Aa + za * Math.cos(Ya), Ga + za * Math.sin(Ya)]); }
for (Xa = 24; Xa >= 0; Xa--) { var Za = Ba + (2 * Math.PI - 2 * Ba) * Xa / 24; Wa.push([Aa + (za - la.arcoB) * Math.cos(Za), Ga + (za - la.arcoB) * Math.sin(Za)]); }
ma.chapa({ origem: [0, Va, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: la.arcoT, contorno: Wa, papel: "Arco da gaiola", aco: la.aco, nome: "Arco da gaiola " + (Ua + 1) + " — lance " + (Da + 1) }, "arcos");
}
for (var _a = 1; _a <= Ta; _a++) {
var $a = Ba + (2 * Math.PI - 2 * Ba) * _a / (Ta + 1), ab = za - la.arcoB - la.arcoT, bb = [-Math.sin($a), 0, Math.cos($a)];
ma.chapa({ origem: [Aa + ab * Math.cos($a) - bb[0] * la.arcoB / 2, Pa - la.arcoT, Ga + ab * Math.sin($a) - bb[2] * la.arcoB / 2], ex: pa.UP, ey: bb, t: la.arcoT, ret: { L: Qa - Pa + la.arcoT, B: la.arcoB }, papel: "Barra vertical da gaiola", aco: la.aco, nome: "Barra vertical " + _a + " — lance " + (Da + 1) }, "verticais");
}
Ca.push({ nV: Ta, nA: Ra + 1, espArcos: (Qa - Pa) / Ra, espVert: Sa / (Ta + 1), inicio: Pa - Ea, ultrapassa: Qa - Fa });
}
}
if (!Ha) {
var cb = -qa / 2 - 0.15, db = Math.max(la.deslocLances, 0.7) + qa / 2 + 0.15;
var eb = -la.patamarProf, fb = la.afast, gb = f(la.gradeH, 0.03), hb = pa.perfilDe(la.patamarPerfil);
var ib = ma.chapa({ origem: [eb, Fa, cb], ex: [1, 0, 0], ey: [0, 0, 1], t: gb, ret: { L: fb - eb, B: db - cb }, papel: "Piso da plataforma de descanso", aco: "ASTM A36", nome: "Plataforma de descanso " + (Da + 1) }, "patamares");
if (ib) pa.aplicarGrade(ib, la);
[cb + 0.05, db - 0.05].forEach(function (yb, zb) { ma.barra([fb, Fa - gb, yb], [eb, Fa - gb, yb], { ferr: "viga", cat: hb ? hb.cat : la.patamarPerfil, just: "topo", papel: "Console da plataforma de descanso", ifc: "IFCMEMBER", aco: la.aco, nome: "Console da plataforma " + (Da + 1) + "-" + (zb + 1) }, "consoles"); });
var jb = j(pa, { montante: la.montante, corrimao: la.corrimao, espac: la.espacGuarda }, ra + "-pd" + Da);
pa.guardaCorpo(ma, [[fb, Fa, cb], [eb, Fa, cb], [eb, Fa, db], [fb, Fa, db]], jb);
}
}
for (var kb = sa; kb < ma.pecas.length; kb++) if (ma.pecas[kb].metal && !ma.pecas[kb].metal.acessorio && /gaiola|Arco|vertical/i.test(ma.pecas[kb].metal.papel || "")) ma.pecas[kb].metal.acessorio = "gaiola";
var lb = ((ua - 1) % 2) * Math.max(la.deslocLances, 0.70);
if (la.saida === "esquerda" || la.saida === "direita") {
var mb = la.saida === "esquerda" ? 1 : -1, nb = lb + mb * (qa / 2 + la.montT + 0.02), ob = nb + mb * f(la.desembarqueLarg, 0.8), pb = -0.80, qb = la.afast, rb = f(la.gradeH, 0.03), sb = pa.perfilDe(la.patamarPerfil);
var tb = ma.chapa({ origem: [pb, la.altura, Math.min(nb, ob)], ex: [1, 0, 0], ey: [0, 0, 1], t: rb, ret: { L: qb - pb, B: Math.abs(ob - nb) }, papel: "Piso da plataforma de desembarque", aco: "ASTM A36", nome: "Plataforma de desembarque" }, "desembarque");
if (tb) pa.aplicarGrade(tb, la);
[nb + mb * 0.05, ob - mb * 0.05].forEach(function (yb, zb) { ma.barra([qb, la.altura - rb, yb], [pb, la.altura - rb, yb], { ferr: "viga", cat: sb ? sb.cat : la.patamarPerfil, just: "topo", papel: "Console da plataforma de desembarque", ifc: "IFCMEMBER", aco: la.aco, nome: "Console do desembarque " + (zb + 1) }, "consoles"); });
pa.guardaCorpo(ma, [[pb, la.altura, nb], [pb, la.altura, ob], [qb, la.altura, ob]], j(pa, { montante: la.montante, corrimao: la.corrimao, espac: la.espacGuarda }, ra + "-de"));
if (la.cancela) r(pa, ma, [pb + 0.05, 0, nb], [qb - 0.05, 0, nb], la.altura, { corrimao: la.corrimao }, ra);
} else if (la.cancela) r(pa, ma, [la.afast + 0.06, 0, lb - qa / 2 - 0.05], [la.afast + 0.06, 0, lb + qa / 2 + 0.05], la.altura, { corrimao: la.corrimao }, ra);
if (!ta && la.altura > 3.5) ma.avisos.push("SEM GAIOLA acima de 3,50 m: não atende a NR-12, Anexo III, 13 c)");
ma.avisos.push("Degraus em barra " + (la.secaoDegrau === "quadrada" ? "quadrada de " : "redonda Ø ") + h(la.diamDegrau * 1000, 0) + " mm " + (la.antiderrapante ? "serrilhados/recartilhados (especificar)" : "LISOS — a NR-12 (13 l) pede superfície contra deslizamento"));
ma.avisos.push("Suportes (orelhas) e chumbadores na parede/equipamento: a detalhar com a estrutura onde fixa");
var ub = Ca[0] || {};
var vb = { tipo: "marinheiro", perfil: "nr12", desnivel: la.altura, largura: qa, lances: ua, desnivelEntrePatamares: g(va), angulo: 90,
marinheiro: { gaiola: ta, gaiolaInicio: ta ? g(ub.inicio) : null, gaiolaUltrapassa: ta ? g(ub.ultrapassa) : null, montantesUltrapassa: la.ultrapassa, deslocLances: ua > 1 ? Math.max(la.deslocLances, 0.7) : null,
espacDegraus: g(wa), primeiroDegrau: g(xa), afastamento: la.afast, diamDegrau: la.diamDegrau, secaoDegrau: la.secaoDegrau, antiderrapante: !!la.antiderrapante, gaiolaDiametro: ta ? la.gaiolaDiam : null,
gaiolaEspacVert: ta ? g(ub.espVert) : null, gaiolaEspacArcos: ta ? g(ub.espArcos) : null, gaiolaArranjo: "verticais", cancela: !!la.cancela,
justificado: !!la.outrosImpossiveis, spq: la.spqDefinido ? true : null, projeto: la.projetoHabilitado ? true : null, descansoLateral: ua > 1 ? true : null } };
var wb = { itens: [{ tipo: "marinheiro", P: 2.5, largura: qa, diamDegrau: la.diamDegrau, secaoDegrau: la.secaoDegrau, montB: la.montB, montT: la.montT, espFixacao: la.espFixacao, aco: la.aco }], naoVerificados: [] };
if ((ua > 1 || m(ma, "desembarque")) && pa.perfilDe(la.montante)) wb.itens.push({ tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: "ASTM A36", uso: la.usoGuarda, espac: la.espacGuarda });
if (ua > 1 && pa.perfilDe(la.patamarPerfil)) wb.itens.push({ tipo: "console", perfil: la.patamarPerfil, aco: la.aco, L: la.patamarProf + la.afast, area: (la.patamarProf + la.afast) * (qa + 0.7 + 0.3) / 2, q: 3, espac: 1.0 });
var xb = ma.cont;
return { resumo: "Escada de marinheiro de " + h(la.altura) + " m" + (ua > 1 ? " em " + ua + " lances com " + (ua - 1) + " plataforma(s) de descanso" : "") + ": " + (xb.degraus || 0) + " degraus a " + h(wa * 100, 1) + " cm" + (ta ? ", gaiola com " + (xb.arcos || 0) + " arcos e " + (xb.verticais || 0) + " barras verticais" : ", sem gaiola") + (xb.desembarque ? ", saída pela " + la.saida + " com plataforma de desembarque" : "") + (la.cancela ? ", cancela no topo" : ""),
medidas: { lances: ua, espac: wa, gaiola: ta, acesso: vb, dim: wb } };
},
dica: { titulo: "Escada de marinheiro", oQueE: "Escada fixa vertical com montantes, degraus em barra redonda, gaiola acima de 3,50 m, plataformas de descanso nos lances e cancela na saída.", ondeUsa: "Tanque, silo, cobertura, poço, equipamento alto — só quando rampa ou escada não cabem (NR-12, Anexo III, 1.3).", dica: "Largura 0,40–0,60 m, degraus a 0,25–0,30 m, gaiola Ø 0,65–0,80 m a partir de 2,00 m, montantes passando 1,10 m do topo (NR-12, 13)." },
desenho: function (la) {
var ma = la.mem(120, 190, 120, 20, false, 5) + la.mem(160, 190, 160, 20, false, 5), na;
for (na = 0; na < 11; na++) ma += la.ln(120, 180 - na * 15, 160, 180 - na * 15, la.DSTL, 3);
for (na = 0; na < 4; na++) ma += '<ellipse cx="140" cy="' + (120 - na * 30) + '" rx="34" ry="8" fill="none" stroke="' + la.DST + '" stroke-width="2.4"/>';
ma += la.ln(108, 130, 108, 25, la.DST, 1.6) + la.ln(172, 130, 172, 25, la.DST, 1.6) + la.ln(200, 20, 300, 20, la.AUX, 1, "4 3");
ma += la.tx(210, 140, "gaiola > 3,50 m") + la.tx(210, 160, "degraus 25–30 cm") + la.tx(210, 40, "+1,10 m no topo");
return ma;
}
};
var t = { rotulo: "Plataforma de manutenção", cliques: 2, modo: "retangulo", calcula: true, PADRAO: {
Lx: 4, Lz: 2.5, vaosX: 1, vaosZ: 1, altura: 3.0, direcao: "x", principal: "W200X15", secundaria: "W150X13", pilar: "W150X22.5", espSec: 1.0,
piso: "grade", tPiso: 0.00635, gradeH: 0.030, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
frente: true, fundo: true, esquerda: true, direita: true, abertura: "frente", aberturaPos: 0.5, aberturaLarg: 0.80, cancela: true,
montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, rodape: true, hRodape: 0.20, intermediaria: 0.70,
contraventar: true, contraventoPlano: true, contravento: "BR 5/8\" (D 15,88 mm) Gerdau", placaBase: true, usoPiso: "area-tecnica", usoGuarda: "industrial", qInformado: 0, abastecimento: false, aco: "ASTM A572 Gr.50" },
nums: ["Lx", "Lz", "vaosX", "vaosZ", "altura", "espSec", "tPiso", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "aberturaPos", "aberturaLarg", "espac", "hRodape", "intermediaria", "qInformado"],
bools: ["frente", "fundo", "esquerda", "direita", "cancela", "rodape", "contraventar", "contraventoPlano", "placaBase", "abastecimento"],
perfis: ["principal", "secundaria", "pilar", "montante", "corrimao"],
validar: function (la, ma) { return ma.validar("mezanino", x(la)); },
gerar: function (la, ma, na, oa, pa) {
var qa = pa.normalizar("mezanino", x(la)), ra = pa.geradores.mezanino(qa, ma, na);
if (!ra || ra.erro) return ra;
var sa = ra.medidas.abertura;
if (la.cancela && sa) r(pa, ma, sa.a, sa.b, 0, la, "pl");
w(ma, la, Math.round(la.vaosX) > 1 || Math.round(la.vaosZ) > 1);
var ta = la.direcao !== "z", ua = ta ? la.Lx : la.Lz, va = ta ? la.Lz : la.Lx, wa = Math.round(ta ? la.vaosX : la.vaosZ), xa = Math.round(ta ? la.vaosZ : la.vaosX);
var ya = ra.medidas.sSec || [], za = 0; for (var Aa = 1; Aa < ya.length; Aa++) za = Math.max(za, ya[Aa] - ya[Aa - 1]);
var Ba = ["frente", "fundo", "esquerda", "direita"].filter(function (Ea) { return la[Ea]; }).length;
var Ca = p(la, "plataforma"), Da = q(pa, la);
ra.medidas.acesso = { tipo: "plataforma", perfil: "nr12", largura: Math.min(la.Lx, la.Lz), comprimento: Math.max(la.Lx, la.Lz), abastecimento: !!la.abastecimento, alturaLivre: null, guarda: k(pa, la, 4, Ba), aberturaSemCancela: !!(sa && !la.cancela) };
ra.medidas.dim = { itens: [
{ tipo: "viga", nome: "Viga principal", perfil: la.principal, aco: la.aco, L: ua / wa, faixa: va / xa / 2, q: Ca, gPiso: Da, travadaPeloPiso: false },
{ tipo: "viga", nome: "Viga secundária", perfil: la.secundaria, aco: la.aco, L: va / xa, faixa: za, q: Ca, gPiso: Da, travadaPeloPiso: true },
o(la, za),
{ tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: "ASTM A36", uso: la.usoGuarda, espac: la.espac }],
naoVerificados: ["pilares e contraventamento: verificados em Cálculo › Estrutura desenhada (Verificar acesso › Calcular a estrutura)", "não verificado: ligações viga × viga e viga × pilar e as placas de base"] };
if (v(la, Math.round(la.vaosX) > 1 || Math.round(la.vaosZ) > 1)) ra.medidas.dim.avisos = [u];
ra.resumo = ra.resumo.replace(/^Mezanino/, "Plataforma de manutenção");
return ra;
},
dica: { titulo: "Plataforma de manutenção", oQueE: "Plataforma retangular completa: pilares, vigas, piso em grade, guarda-corpo NR-12 com intermediária a 0,70 m e rodapé de 0,20 m, abertura de acesso com cancela.", ondeUsa: "Acesso a válvulas, motores, filtros, topo de máquina, área técnica elevada.", dica: "Dois cliques nos cantos. A abertura fica no lado escolhido para a chegada da escada ou da marinheiro." },
desenho: function (la) {
var ma = '<polygon points="40,100 200,70 290,110 130,145" fill="' + la.DST + '" fill-opacity="0.3" stroke="' + la.DSTL + '"/>';
[[40, 100], [200, 70], [290, 110], [130, 145]].forEach(function (na) { ma += la.mem(na[0], na[1], na[0], na[1] + 50, false, 5); ma += la.ln(na[0], na[1], na[0], na[1] - 40, la.ACOL, 2); });
ma += la.ln(40, 60, 200, 30, la.ACOL, 2) + la.ln(200, 30, 290, 70, la.ACOL, 2) + la.ln(290, 70, 210, 87, la.ACOL, 2) + la.ln(170, 96, 130, 105, la.ACOL, 2) + la.ln(130, 105, 40, 60, la.ACOL, 2);
ma += la.ln(40, 80, 200, 50, la.AUX, 1.4) + la.tx(160, 190, "1,10 m · 0,70 m · rodapé 0,20 m", "middle") + la.tx(190, 125, "abertura", "middle");
return ma;
}
};
var u = "Sem contraventamento: a estrutura só fica estável com LIGAÇÃO DE MOMENTO viga-pilar e viga-viga (premissa rígida no cálculo) — dimensione e detalhe a ligação de momento (Ligação inteligente); executada rotulada, vira mecanismo";
function v(la, ma) { return la.contraventar === false || (ma && la.contraventoPlano === false); }
function w(la, ma, na) {
if (!v(ma, na)) return 0;
var oa = 0; la.pecas.forEach(function (pa) { if (pa.metal && pa.metal.kind === "perfil" && /^Viga (principal|secundária)/.test(pa.metal.papel || "")) { pa.metal.exigeMomento = { ini: true, fim: true, motivo: u }; oa++; } });
la.avisos.unshift(u);
return oa;
}
function x(la) {
return { Lx: la.Lx, Lz: la.Lz, vaosX: la.vaosX, vaosZ: la.vaosZ, altura: la.altura, direcao: la.direcao, principal: la.principal, secundaria: la.secundaria, pilar: la.pilar, espSec: la.espSec,
piso: la.piso === "grade" ? "grade" : (la.piso === "nenhum" ? "nenhum" : "xadrez"), tPiso: la.tPiso, gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, gradeB: la.gradeB, gradeS: la.gradeS,
frente: la.frente, fundo: la.fundo, esquerda: la.esquerda, direita: la.direita, montante: la.montante, corrimao: la.corrimao, espac: la.espac, travessas: 1,
contraventar: la.contraventar, contravento: la.contravento, placaBase: la.placaBase, rodape: la.rodape, hRodape: la.hRodape, intermediaria: la.intermediaria,
semPilares: !!la.semPilares, abertura: la.abertura, aberturaPos: la.aberturaPos, aberturaLarg: la.aberturaLarg, contraventoPlano: la.contraventar !== false && la.contraventoPlano !== false && (Math.round(la.vaosX) > 1 || Math.round(la.vaosZ) > 1),
aco: la.aco, x0: la.x0, y0: la.y0, z0: la.z0, giro: la.giro };
}
var y = { rotulo: "Passarela", cliques: 2, modo: "linha", calcula: true, PADRAO: {
comprimento: 6, largura: 1.0, altura: 3.0, vaos: 1, apoio: "pontas", viga: "W250X25.3", travessa: "W150X13", pilar: "W150X22.5", espSec: 1.0,
piso: "grade", tPiso: 0.00635, gradeH: 0.030, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, rodape: true, hRodape: 0.20, intermediaria: 0.70, usoPiso: "escada-sem-publico", usoGuarda: "industrial", qInformado: 0, placaBase: true, contraventar: true, contraventoPlano: true, contravento: "BR 5/8\" (D 15,88 mm) Gerdau", aco: "ASTM A572 Gr.50" },
nums: ["comprimento", "largura", "altura", "vaos", "espSec", "tPiso", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "espac", "hRodape", "intermediaria", "qInformado"],
bools: ["rodape", "placaBase", "contraventar", "contraventoPlano"], perfis: ["viga", "travessa", "montante", "corrimao"],
validar: function (la, ma) {
if (!(la.comprimento >= 1 && la.comprimento <= 60)) return "Passarela: comprimento de 1 a 60 m (clique o começo e o fim).";
if (!(la.largura >= 0.4 && la.largura <= 4)) return "Passarela: largura de 0,40 a 4 m.";
if (la.apoio === "pontas" && la.comprimento / Math.max(1, Math.round(la.vaos)) > 15) return "Passarela apoiada nas pontas: vão acima de 15 m — use pilares (apoio em pilares) ou treliça.";
return ma.validar("mezanino", z(la));
},
gerar: function (la, ma, na, oa, pa) {
var qa = pa.normalizar("mezanino", z(la)), ra = pa.geradores.mezanino(qa, ma, na);
if (!ra || ra.erro) return ra;
if (la.apoio !== "pontas") w(ma, la, Math.round(la.vaos) > 1);
var sa = la.apoio === "pontas" ? 1 : Math.max(1, Math.round(la.vaos)), ta = ra.medidas.sSec || [], ua = 0; for (var va = 1; va < ta.length; va++) ua = Math.max(ua, ta[va] - ta[va - 1]);
var wa = p(la, "passarela"), xa = q(pa, la);
ra.medidas.acesso = { tipo: "passarela", perfil: "nr12", largura: la.largura, comprimento: la.comprimento, alturaLivre: null, guarda: k(pa, la, 2, 2) };
ra.medidas.dim = { itens: [
{ tipo: "viga", nome: "Viga longitudinal", perfil: la.viga, aco: la.aco, L: la.comprimento / sa, faixa: la.largura / 2, q: wa, gPiso: xa + 0.3 / Math.max(0.4, la.largura), travadaPeloPiso: false },
{ tipo: "viga", nome: "Travessa", perfil: la.travessa, aco: la.aco, L: la.largura, faixa: ua, q: wa, gPiso: xa, travadaPeloPiso: true },
o(la, ua), { tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: "ASTM A36", uso: la.usoGuarda, espac: la.espac }],
naoVerificados: ["não verificado: apoios nas pontas (consoles/ligações na estrutura existente)" + (la.apoio !== "pontas" ? " e pilares" : ""), "não verificado: contraventamento horizontal do tabuleiro (estabilidade lateral da passarela) — o piso em grade não é diafragma"] };
ma.avisos.push("NBR 6120:2019, Tabela 10, nota t: passarela NÃO inserida na edificação está fora do escopo da NBR 6120 — consultar a ABNT NBR 7188");
ra.resumo = "Passarela de " + h(la.comprimento) + " × " + h(la.largura) + " m a " + h(la.altura) + " m (" + (la.apoio === "pontas" ? "apoiada nas pontas" : "em pilares") + ")" + ra.resumo.replace(/^Mezanino[^:]*/, "");
return ra;
},
dica: { titulo: "Passarela", oQueE: "Passarela reta com vigas longitudinais, travessas, piso em grade e guarda-corpo NR-12 dos dois lados.", ondeUsa: "Ligação entre plataformas, sobre tubulação, entre tanques, sobre esteira.", dica: "Clique o começo e o fim. Apoiada nas pontas (na estrutura existente) ou em pilares." },
desenho: function (la) { var ma = la.mem(20, 130, 300, 100, false, 7) + la.mem(20, 150, 300, 120, false, 5); for (var na = 0; na < 6; na++) ma += la.ln(30 + na * 52, 128 - na * 5.5, 30 + na * 52, 78 - na * 5.5, la.ACOL, 2.4); ma += la.ln(30, 78, 290, 50, la.ACOL, 2.6) + la.ln(30, 100, 290, 72, la.AUX, 1.6); return ma + la.tx(160, 185, "2 cliques: começo e fim", "middle"); }
};
function z(la) {
var ma = la.apoio === "pontas" ? 1 : Math.max(1, Math.round(la.vaos));
return { Lx: la.comprimento, Lz: la.largura, vaosX: ma, vaosZ: 1, altura: la.altura, direcao: "x", principal: la.viga, secundaria: la.travessa, pilar: la.pilar, espSec: la.espSec,
piso: la.piso === "grade" ? "grade" : "xadrez", tPiso: la.tPiso, gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, gradeB: la.gradeB, gradeS: la.gradeS,
frente: true, fundo: true, esquerda: false, direita: false, montante: la.montante, corrimao: la.corrimao, espac: la.espac, travessas: 1,
contraventar: la.apoio !== "pontas" && la.contraventar !== false, contraventoPlano: la.apoio !== "pontas" && la.contraventar !== false && la.contraventoPlano !== false && ma > 1, contravento: la.contravento || "BR 5/8\" (D 15,88 mm) Gerdau", placaBase: la.apoio !== "pontas" && la.placaBase, rodape: la.rodape, hRodape: la.hRodape, intermediaria: la.intermediaria,
semPilares: la.apoio === "pontas", aco: la.aco, x0: la.x0, y0: la.y0, z0: la.z0, giro: la.giro };
}
var A = { rotulo: "Plataforma anelar", cliques: 1, calcula: true, PADRAO: {
raioTanque: 3.0, largura: 0.9, altura: 6.0, angIni: 0, abertura: 180, folga: 0.10, espConsoles: 1.6,
console: "C150X12.2", vigaBorda: "C150X12.2", maoFrancesa: true, diagonal: "L64X64X6.4", hMaoFrancesa: 0.8,
piso: "grade", tPiso: 0.00635, gradeH: 0.030, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, rodape: true, hRodape: 0.20, intermediaria: 0.70,
acessoPonta: "inicio", usoPiso: "area-tecnica", usoGuarda: "industrial", qInformado: 0, aco: "ASTM A36" },
nums: ["raioTanque", "largura", "altura", "angIni", "abertura", "folga", "espConsoles", "hMaoFrancesa", "tPiso", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "espac", "hRodape", "intermediaria", "qInformado"],
bools: ["maoFrancesa", "rodape"], perfis: ["console", "vigaBorda", "montante", "corrimao"], perfisSe: function (la, ma) { return ma !== "diagonal" || la.maoFrancesa; },
validar: function (la) {
if (!(la.raioTanque >= 0.3 && la.raioTanque <= 40)) return "Plataforma anelar: raio do tanque de 0,30 a 40 m.";
if (!(la.largura >= 0.4 && la.largura <= 3)) return "Largura da plataforma de 0,40 a 3 m.";
if (!(la.abertura >= 20 && la.abertura <= 360)) return "Ângulo da plataforma de 20° a 360°.";
if (!(la.altura >= 0.5 && la.altura <= 80)) return "Cota da plataforma de 0,50 a 80 m.";
if (!(la.espConsoles >= 0.5 && la.espConsoles <= 4)) return "Espaçamento máximo dos consoles (na borda de fora) de 0,50 a 4 m.";
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = la.raioTanque, ra = qa + la.folga, sa = ra + la.largura, ta = la.altura, ua = n(la), va = ta - ua, wa = la.angIni * e, xa = la.abertura * e, ya = la.abertura >= 359.999;
var za = Math.max(1, Math.ceil(sa * xa / la.espConsoles - 1e-9)), Aa = String(na());
function Ba($a, ab, bb) { return [$a * Math.cos(ab), bb, $a * Math.sin(ab)]; }
var Ca = []; for (var Da = 0; Da <= za; Da++) Ca.push(wa + xa * Da / za);
var Ea = pa.perfilDe(la.console), Fa = pa.perfilDe(la.vigaBorda), Ga = Ea ? (Ea.d || 0.15) : 0.15;
Ca.forEach(function ($a, ab) {
if (ya && ab === za) return;
var bb = ma.barra(Ba(qa, $a, va), Ba(sa, $a, va), { ferr: "viga", cat: Ea ? Ea.cat : la.console, just: "topo", papel: "Console da plataforma anelar", ifc: "IFCMEMBER", aco: la.aco, nome: "Console " + (ab + 1) }, "consoles");
if (bb) bb.metal.solda = { tipo: "filete", perna: 6, lados: "ambos", comprimento: g(2 * (Ga + (Ea ? Ea.bf || 0.05 : 0.05))), campo: true, em: "costado do tanque" };
if (la.maoFrancesa) ma.barra(Ba(qa, $a, va - Ga - la.hMaoFrancesa), Ba(qa + 0.8 * (sa - qa), $a, va - Ga), { ferr: "diagonal", cat: la.diagonal, papel: "Mão-francesa do console", ifc: "IFCMEMBER", aco: la.aco, nome: "Mão-francesa " + (ab + 1) }, "maosFrancesas");
});
for (var Ha = 0; Ha < za; Ha++) ma.barra(Ba(sa, Ca[Ha], va), Ba(sa, Ca[Ha + 1], va), { ferr: "viga", cat: Fa ? Fa.cat : la.vigaBorda, just: "topo", lado: "esquerda", papel: "Viga de borda da plataforma anelar", ifc: "IFCBEAM", aco: la.aco, nome: "Viga de borda " + (Ha + 1) }, "bordas");
var Ia = la.piso === "grade" ? "grade" : la.piso;
for (var Ja = 0; Ja < za; Ja++) {
var Ka = [], La, Ma = 8;
for (La = 0; La <= Ma; La++) { var Na = Ca[Ja] + (Ca[Ja + 1] - Ca[Ja]) * La / Ma; Ka.push([sa * Math.cos(Na), sa * Math.sin(Na)]); }
for (La = Ma; La >= 0; La--) { var Oa = Ca[Ja] + (Ca[Ja + 1] - Ca[Ja]) * La / Ma; Ka.push([ra * Math.cos(Oa), ra * Math.sin(Oa)]); }
var Pa = ma.chapa({ origem: [0, ta, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: ua, contorno: Ka, papel: "Piso da plataforma anelar", aco: "ASTM A36", nome: "Piso — setor " + (Ja + 1) }, "piso");
l(pa, ma, Pa, la, Ia);
}
var Qa = j(pa, la, Aa), Ra = sa - 0.04, Sa = [];
Ca.forEach(function ($a, ab) { if (ya && ab === za) return; Sa.push(Ba(Ra, $a, ta)); });
if (ya) Sa.push(Sa[0]);
pa.guardaCorpo(ma, Sa, Qa);
var Ta = 0;
if (!ya) {
[["inicio", Ca[0]], ["fim", Ca[za]]].forEach(function ($a) {
if (la.acessoPonta === $a[0]) return;
var ab = pa.clone(Qa); ab.gid = Aa + "-" + $a[0]; pa.guardaCorpo(ma, [Ba(ra + 0.04, $a[1], ta), Ba(Ra, $a[1], ta)], ab); Ta++;
});
}
ma.avisos.push("Consoles soldados no costado: chapa de reforço (pad) e a verificação local da parede do tanque ficam com o projeto do tanque");
ma.avisos.push("Folga de " + h(la.folga * 100, 0) + " cm entre o costado e o piso: sem guarda-corpo do lado do tanque (a parede é a proteção) — se passar de 15 cm, fechar a folga");
var Ua = sa * xa / za, Va = (sa * sa - ra * ra) / 2 * (xa / za), Wa = p(la, "anelar"), Xa = q(pa, la);
var Ya = { tipo: "plataforma", perfil: "nr12", largura: la.largura, comprimento: sa * xa, alturaLivre: null, guarda: k(pa, la, ya ? 1 : 3, 1 + Ta + (ya ? 0 : (la.acessoPonta !== "nenhuma" ? 1 : 0))), aberturaSemCancela: !ya && la.acessoPonta !== "nenhuma" };
var Za = { itens: [
{ tipo: "console", perfil: la.console, aco: la.aco, L: sa - qa, area: Va, q: Wa, gPiso: Xa, espac: Ua },
{ tipo: "viga", nome: "Viga de borda", perfil: la.vigaBorda, aco: la.aco, L: 2 * sa * Math.sin(xa / za / 2), faixa: 0.15, q: Wa, gPiso: Xa + 0.25 / 0.15 * 0.15, travadaPeloPiso: true },
o(la, Ua), { tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: "ASTM A36", uso: la.usoGuarda, espac: Math.min(la.espac, Ua) }],
naoVerificados: ["não verificado: ligação console × costado e a parede do tanque (frente de Tanques)"].concat(la.maoFrancesa ? ["não verificado: mão-francesa (o console foi verificado em balanço, sem contar com ela — a favor da segurança)"] : []) };
var _a = ma.cont;
return { resumo: "Plataforma anelar de " + h(la.abertura, 0) + "° em volta de Ø " + h(2 * qa) + " m, largura " + h(la.largura) + " m a " + h(ta) + " m: " + (_a.consoles || 0) + " consoles" + (_a.maosFrancesas ? " com mão-francesa" : "") + ", " + (_a.piso || 0) + " setores de piso, " + (_a.guarda || 0) + " peças de guarda-corpo",
medidas: { nSeg: za, ri: ra, ro: sa, arcFora: Ua, angulos: Ca.map(function ($a) { return g($a / e); }), acesso: Ya, dim: Za } };
},
dica: { titulo: "Plataforma anelar", oQueE: "Plataforma em volta de tanque, silo ou equipamento cilíndrico: consoles radiais no costado com mão-francesa, viga de borda, piso em setores de grade e guarda-corpo NR-12.", ondeUsa: "Topo e meia-altura de tanque, silo, torre, reator, filtro.", dica: "Clique o CENTRO do tanque e digite o raio externo do costado, a cota, a largura e o ângulo. Uma ponta fica aberta para a escada." },
desenho: function (la) { var ma = '<circle cx="150" cy="105" r="55" fill="' + la.ACO + '" stroke="' + la.ACOL + '" stroke-width="2"/>'; ma += '<path d="M 150 30 A 75 75 0 1 1 75 105" fill="none" stroke="' + la.DST + '" stroke-width="14" stroke-opacity="0.6"/>'; ma += '<path d="M 150 22 A 83 83 0 1 1 67 105" fill="none" stroke="' + la.ACOL + '" stroke-width="2"/>'; for (var na = 0; na < 6; na++) { var oa = -Math.PI / 2 + na * Math.PI * 1.5 / 5; ma += la.ln(150 + 55 * Math.cos(oa), 105 + 55 * Math.sin(oa), 150 + 83 * Math.cos(oa), 105 + 83 * Math.sin(oa), la.DSTL, 3); } return ma + la.tx(250, 190, "clique o centro do tanque", "middle"); }
};
function B(la) {
var ma = []; String(la == null ? "" : la).split(";").forEach(function (na) { var oa = String(na).trim().split(/\s+/); if (oa.length < 2) return; var pa = f(oa[0], NaN), qa = f(oa[1], NaN); if (isFinite(pa) && isFinite(qa)) ma.push([pa, qa]); });
return ma;
}
function C(la) { return la.map(function (ma) { return h(ma[0], 3) + " " + h(ma[1], 3); }).join("; "); }
var D = { rotulo: "Guarda-corpo", cliques: 2, modo: "polilinha", modos: ["polilinha", "retangulo"], calcula: true, PADRAO: {
comprimento: 3, alturaGuarda: 1.10, intermediaria: 0.70, rodape: true, hRodape: 0.20, espac: 1.0, montante: "HSS73X5.2", corrimao: "HSS48.3X3.7",
norma: "nr12", usoGuarda: "industrial", perna: 6, abastecimento: false, retornoIni: 0, retornoFim: 0, ladoRetorno: "esquerda", travessasExtra: 0, fixacao: "solda", caminho: "", aco: "ASTM A36",
Lx: 0, Lz: 0, ladoAberto: "", concEsp: 0, concFck: 0, suporte: "",
modelo: "", preenchimento: "travessas", hInferior: 0, hSub: 0, vaoBarras: 0.10, barraD: 0.016, telaFio: 0.005, telaMalha: 0.05, tPainel: 0.003, furoD: 0.008, furoPasso: 0.012, folgaPainel: 0.02,
vidroComp: "8+8", vidroFix: "montante", juntaVidro: 0.015, perfilBase: "C75X6.1", corrimaoTopo: true, painelMax: 1.5,
abertura: 0, aberturaPos: 0.5, cancela: true, corrimaoDuplo: false, soCorrimao: false, prolongamento: 0.30, publico: false, terminalIni: "", terminalFim: "", fixacoes: "" },
nums: ["comprimento", "alturaGuarda", "intermediaria", "hRodape", "espac", "perna", "retornoIni", "retornoFim", "travessasExtra", "Lx", "Lz", "concEsp", "concFck",
"hInferior", "hSub", "vaoBarras", "barraD", "telaFio", "telaMalha", "tPainel", "furoD", "furoPasso", "folgaPainel", "juntaVidro", "painelMax", "abertura", "aberturaPos", "prolongamento"],
bools: ["rodape", "abastecimento", "corrimaoTopo", "cancela", "corrimaoDuplo", "soCorrimao", "publico"], perfis: ["montante", "corrimao"],
validar: function (la, ma) {
var na = B(la.caminho);
if (na.length === 1 || (String(la.caminho || "").trim() && na.length < 2)) return "Guarda-corpo: o caminho precisa de 2 pontos ou mais (x z; x z…).";
for (var oa = 1; oa < na.length; oa++) if (Math.hypot(na[oa][0] - na[oa - 1][0], na[oa][1] - na[oa - 1][1]) < 0.05) return "Guarda-corpo: dois pontos seguidos no mesmo lugar (trecho " + oa + ").";
if (na.length < 2 && !(la.comprimento >= 0.3 && la.comprimento <= 100)) return "Guarda-corpo: comprimento de 0,30 a 100 m (clique o começo e o fim).";
if (!(la.alturaGuarda >= 0.6 && la.alturaGuarda <= 1.6)) return "Altura do guarda-corpo de 0,60 a 1,60 m.";
if (!(la.espac >= 0.3 && la.espac <= 3)) return "Espaçamento dos montantes de 0,30 a 3 m.";
var pa = b("MetalGuardas", "./metalguardas.js"), qa = String(la.preenchimento || "travessas");
if (qa !== "travessas" && !pa) return "Preenchimento do guarda-corpo: o motor (js/metalguardas.js) não carregou.";
if (pa && !pa.TIPOS[qa]) return "Preenchimento do guarda-corpo: travessas, barras verticais, tela, chapa perfurada ou vidro.";
if (qa === "barras" && !(la.vaoBarras >= 0.04 && la.vaoBarras <= 0.30)) return "Barras verticais: vão livre entre as barras de 0,04 a 0,30 m.";
if (qa === "barras" && !(la.barraD >= 0.008 && la.barraD < 0.02)) return "Barras verticais: barra redonda de Ø 8 a 19 mm.";
if (qa === "tela" && !(la.telaMalha >= 0.01 && la.telaMalha <= 0.20 && la.telaFio >= 0.002 && la.telaFio <= 0.008)) return "Tela: malha de 10 a 200 mm e fio de 2 a 8 mm.";
if (qa === "perfurada" && !(la.tPainel >= 0.0015 && la.tPainel <= 0.008 && la.furoD > 0.002 && la.furoPasso > la.furoD)) return "Chapa perfurada: espessura de 1,5 a 8 mm e o passo maior que o furo.";
if (qa === "vidro") { var ra = pa.vidroEspessura(la.vidroComp); if (!ra || ra.n > 3 || ra.t < 0.006 || ra.t > 0.045) return "Vidro laminado: de 1 a 3 lâminas, \"8+8\" (mm), de 6 a 45 mm no total."; if (la.vidroFix === "perfil" && na.length >= 2) return "Vidro no perfil de base: por enquanto só em trecho reto (use o comprimento, sem caminho)."; }
if (la.abertura > 0 && !(la.abertura >= 0.5 && la.abertura <= 2)) return "Abertura (cancela): largura de 0,50 a 2,00 m.";
if (la.soCorrimao && !(la.prolongamento >= 0 && la.prolongamento <= 1)) return "Corrimão: prolongamento de 0 a 1 m.";
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = b("MetalGuardas", "./metalguardas.js");
var ra = la.ladoRetorno === "direita" ? 1 : -1, sa = [], ta = B(la.caminho);
if (ta.length >= 2) sa = ta.map(function (sb) { return [sb[0], 0, sb[1]]; });
else {
if (la.retornoIni > 0.05) sa.push([0, 0, ra * la.retornoIni]);
sa.push([0, 0, 0], [la.comprimento, 0, 0]);
if (la.retornoFim > 0.05) sa.push([la.comprimento, 0, ra * la.retornoFim]);
}
var ua = String(la.preenchimento || "travessas"), va = !!la.soCorrimao, wa = va ? Math.max(0, f(la.prolongamento, 0.30)) : 0;
if (va && wa > 0 && sa.length >= 2) {
var xa = pa.unit(pa.sub(sa[0], sa[1])), ya = pa.unit(pa.sub(sa[sa.length - 1], sa[sa.length - 2]));
if (xa) sa[0] = pa.add(sa[0], pa.mul(xa, wa)); if (ya) sa[sa.length - 1] = pa.add(sa[sa.length - 1], pa.mul(ya, wa));
}
var za = 0; for (var Aa = 1; Aa < sa.length; Aa++) za += Math.hypot(sa[Aa][0] - sa[Aa - 1][0], sa[Aa][2] - sa[Aa - 1][2]);
var Ba = String(na()), Ca = j(pa, la, Ba), Da = Math.max(0, Math.min(4, Math.round(f(la.travessasExtra, 0)))), Ea = la.rodape === false ? 0 : f(la.hRodape, 0.2), Fa = f(la.intermediaria, 0.7);
for (var Ga = 1; Ga <= Da; Ga++) Ca.alturas.push(g(Ea + (Fa - Ea) * Ga / (Da + 1)));
var Ha = pa.perfilDe(la.corrimao), Ia = qa ? qa.raioDe(Ha) : 0.024, Ja = Ca.altura, Ka = 0, La = 0;
if (va) { Ca.altura = 0.92; Ca.alturas = [0.92, 0.70]; Ca.corrimao2 = [0.70]; Ca.rodape = 0; }
else if (ua !== "travessas" && qa) {
Ka = f(la.hInferior, 0) > 0 ? f(la.hInferior, 0) : 0.05; if (Ca.rodape > 0) Ka = Math.max(Ka, Ca.rodape + Ia + 0.005);
La = f(la.hSub, 0) > 0 ? f(la.hSub, 0) : g(Ja - 0.10);
var Ma = (ua === "tela" || ua === "perfurada") && la.norma === "nr12" && Fa > 0 ? [Fa] : [];
Ca.alturas = ua === "vidro" ? [Ja] : [Ja].concat(Ma).concat([g(Ka), La]).concat(Ca.alturas.filter(function (sb) { return sb !== Ja && sb !== Fa && Ma.indexOf(sb) < 0 && sb > Ka + 0.05 && sb < La - 0.05 && Da > 0; }));
if (ua === "vidro") { Ca.rodape = 0; Ka = f(la.hInferior, 0) > 0 ? f(la.hInferior, 0) : 0.05; }
["vaoBarras", "barraD", "telaFio", "telaMalha", "tPainel", "furoD", "furoPasso", "folgaPainel", "juntaVidro", "vidroComp"].forEach(function (sb) { Ca[sb] = la[sb]; });
Ca.preenchimento = ua; Ca.hInferior = Ka; Ca.hSub = La;
}
if (la.corrimaoDuplo && !va) { [0.92, 0.70].forEach(function (sb) { if (Ca.alturas.indexOf(sb) < 0) Ca.alturas.push(sb); }); Ca.corrimao2 = [0.92, 0.70]; }
var Na = [sa], Oa = null;
if (la.abertura > 0.3) {
Oa = qa ? qa.dividirCaminho(sa, la.aberturaPos, la.abertura) : null;
if (!Oa) return { erro: "Guarda-corpo: a abertura de " + h(la.abertura) + " m não cabe num trecho (precisa de 0,15 m de guarda-corpo de cada lado)." };
Na = [Oa.antes, Oa.depois];
}
var Pa = ma.pecas.length, Qa = 0, Ra = [];
ma._preench = [];
if (ua === "vidro" && la.vidroFix === "perfil" && qa) {
var Sa = pa.clone(Ca); Sa.vidroComp = la.vidroComp; Sa.perfilBase = la.perfilBase; Sa.corrimaoTopo = la.corrimaoTopo; Sa.painelMax = la.painelMax; Sa.juntaVidro = f(la.juntaVidro, 0.01);
Qa = qa.vidroEmPerfil(ma, sa, Sa, pa).n;
} else Na.forEach(function (sb, tb) {
var ub = 0; for (var vb = 1; vb < sb.length; vb++) ub += pa.len(pa.sub(sb[vb], sb[vb - 1]));
if (sb.length < 2 || ub < 0.1) return;
var wb = pa.clone(Ca); wb.gid = Ba + (Na.length > 1 ? "-" + tb : "");
if (Na.length > 1) wb.terminal = tb === 0 ? { ini: la.terminalIni, fim: "tampao" } : { ini: "tampao", fim: la.terminalFim };
Qa += pa.guardaCorpo(ma, sb, wb);
if (qa) Ra = Ra.concat(qa.postsCaminho(sb, la.espac).posts);
});
if (!Qa) return { erro: "Guarda-corpo: os perfis do montante ou do corrimão não fecharam." };
if (!qa) { var Ta = sa.length > 3 && Math.hypot(sa[0][0] - sa[sa.length - 1][0], sa[0][2] - sa[sa.length - 1][2]) < 1e-3; for (var Ua = 0; Ua + 1 < sa.length; Ua++) { var Va = sa[Ua], Wa = sa[Ua + 1], Xa = Math.hypot(Wa[0] - Va[0], Wa[2] - Va[2]), Ya = Math.max(1, Math.ceil(Xa / la.espac - 1e-9)); for (var Za = 0; Za <= Ya; Za++) { if (Za === 0 && Ua > 0) continue; if (Ta && Ua === sa.length - 2 && Za === Ya) continue; Ra.push([Va[0] + (Wa[0] - Va[0]) * Za / Ya, 0, Va[2] + (Wa[2] - Va[2]) * Za / Ya]); } } }
var _a = Oa && la.cancela ? r(pa, ma, Oa.a, Oa.b, 0, la, Ba) : 0;
var $a = String(la.fixacoes || "").split(/[;,\s]+/).filter(function (sb) { return /^[scn]$/.test(sb); });
var ab = function (sb) { return $a[sb] || (la.fixacao === "chapa" ? "c" : "s"); };
var bb = Ra, cb = 0, db = [];
bb.forEach(function (sb, tb) { var ub = ab(tb); if (ub === "c") cb++; if (ub === "n") db.push(tb + 1); });
var eb = b("MetalEscadaLinha", "./metalescadalinha.js"), fb = cb && eb && eb.baseMontante ? eb.baseMontante({ perfil: la.montante, uso: la.usoGuarda, espac: la.espac, concreto: { esp: la.concEsp, fck: la.concFck } }) : null;
bb.forEach(function (sb, tb) {
if (ab(tb) !== "c") return;
if (fb && fb.desenho && eb.chapaFixacao) { eb.chapaFixacao(ma, ma.F, sb[0], sb[2], 0, fb.desenho, "gc-base-" + (tb + 1), "Chapa de base do montante " + (tb + 1), 0, "Chapa de base do montante"); return; }
ma.chapa({ origem: [sb[0] - 0.075, 0.0125, sb[2] - 0.075], ex: [1, 0, 0], ey: [0, 0, 1], t: 0.0125, ret: { L: 0.15, B: 0.15 }, furos: [[0.02, 0.02], [0.13, 0.02], [0.02, 0.13], [0.13, 0.13]].map(function (ub) { return { u: ub[0], v: ub[1], db: 12, tipo: "padrao" }; }), papel: "Chapa de base do montante", aco: "ASTM A36", lig: "gc-base", nome: "Chapa de base do montante " + (tb + 1) }, "basesMontante");
});
for (var gb = Pa; gb < ma.pecas.length; gb++) if (ma.pecas[gb].metal && !ma.pecas[gb].metal.acessorio) ma.pecas[gb].metal.acessorio = "guarda-corpo";
var hb = bb.length, ib = (ma._preench || [])[0] || null;
(ma._preench || []).forEach(function (sb) { if (ib && sb !== ib) { ib.vaoLuz = Math.max(ib.vaoLuz, sb.vaoLuz); ib.pecas += sb.pecas; ib.barras += sb.barras || 0; ib.paineis += sb.paineis || 0; } });
var jb = va ? "nbr9050" : (la.norma === "nbr9050" ? "nbr9050" : (la.norma === "nbr14718" ? "nbr14718" : "nr12"));
var kb = k(pa, la, 1, 1);
kb.alturas = Ca.alturas.filter(function (sb) { return sb !== Ca.altura; });
if (va || ua !== "travessas" || la.corrimaoDuplo) kb.altura = Ca.altura;
if (ua !== "travessas" && ib) { kb.vaoLuz = ib.vaoLuz; kb.vaoInferior = ib.vaoInferior; kb.preenchimento = ua; }
kb.publico = !!la.publico;
var lb = { tipo: va ? "corrimao" : "guarda-corpo", perfil: jb, abastecimento: !!la.abastecimento, guarda: kb, modelo: la.modelo || null };
if (Oa) { lb.aberturaSemCancela = !la.cancela; lb.abertura = { largura: Oa.largura, cancela: !!la.cancela }; }
if (va || la.corrimaoDuplo) lb.corrimao = { alturas: [0.92, 0.70], lados: 1, diametro: Ha && Ha.forma === "tubo-circ" ? Ha.D : null, prolongamento: wa, folga: 0.04 };
var mb = ma.cont;
var nb = [], ob = ["não verificado: o elemento onde o guarda-corpo fixa (viga, laje, borda de chapa)"], pb = [];
if (!(ua === "vidro" && la.vidroFix === "perfil")) nb.push({ tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: la.aco, uso: la.usoGuarda, espac: la.espac, perna: la.perna, corrimaoSo: va, altura: va ? 0.92 : null });
if (fb) nb.push({ tipo: "baseMontante", perfil: la.montante, uso: la.usoGuarda, espac: la.espac, concreto: { esp: la.concEsp, fck: la.concFck } });
if (cb && !fb) ob.push("não verificado: chapa de base 150 × 150 × 12,5 mm e os 4 chumbadores Ø 12 mm (de partida — dimensionar na laje) (CRÍTICO)");
if (!$a.length && la.fixacao !== "chapa" && la.suporte === "concreto") ob.push("não verificado: montante SOLDADO sobre CONCRETO não existe — use a fixação \"chapa de base chumbada\" (CRÍTICO)");
if (db.length) pb.push("não verificado: montante(s) " + db.join(", ") + " sem apoio embaixo (nem viga de aço, nem laje) — desenhe o apoio ou mova o guarda-corpo (CRÍTICO)");
if (ua !== "travessas" && ua !== "vidro" && ib) nb.push({ tipo: "preenchimento", preenchimento: ua, uso: la.usoGuarda, espac: la.espac, barraD: la.barraD, passo: g(ib.vaoLuz + f(la.barraD, 0.016)), hFaixa: g(Math.max.apply(null, [0.1].concat((function () { var sb = Ca.alturas.filter(function (vb) { return vb !== Ca.altura && (Ca.corrimao2 || []).indexOf(vb) < 0; }).sort(function (vb, wb) { return vb - wb; }), tb = []; for (var ub = 1; ub < sb.length; ub++) tb.push(sb[ub] - sb[ub - 1]); return tb; })()))), corrimao: la.corrimao, fio: la.telaFio, malha: la.telaMalha, t: la.tPainel, furoD: la.furoD, furoPasso: la.furoPasso, aco: la.aco });
if (ua === "vidro" && ib && ib.vidro) nb.push({ tipo: "vidro", composicao: ib.vidro.composicao, t: ib.vidro.t, fixacao: ib.vidro.fixacao, uso: la.usoGuarda, espac: la.espac });
if (_a) nb.push({ tipo: "cancela", largura: Oa.largura, corrimao: la.corrimao, uso: la.usoGuarda, aco: la.aco });
if (va || la.corrimaoDuplo) nb.push({ tipo: "corrimao", perfil: la.corrimao, aco: la.aco, vao: la.espac, braco: 0.04 + 0.035, suporteD: 0.016 });
var qb = $a.length ? " — fixação por montante: " + ["s", "c", "n"].map(function (sb) { var tb = $a.filter(function (ub) { return ub === sb; }).length; return tb ? tb + (sb === "s" ? " soldado(s) no aço" : (sb === "c" ? " chumbado(s) no concreto" : " SEM APOIO")) : ""; }).filter(Boolean).join(", ") : "";
var rb = ua === "travessas" || !ib ? "" : (ua === "barras" ? ", " + ib.barras + " barras verticais Ø " + h(la.barraD * 1000, 0) + " mm (vão livre ≤ " + h(ib.vaoLuz * 100, 1) + " cm)" : (ua === "vidro" ? ", vidro laminado " + ib.vidro.composicao + " mm (" + (ib.vidro.fixacao === "perfil" ? "no perfil de base" : "preso nos montantes") + ", " + ib.paineis + " painéis)" : ", " + ib.paineis + " painéis de " + (ua === "tela" ? "tela (malha " + h(la.telaMalha * 1000, 0) + " mm)" : "chapa perfurada (furo Ø " + h(la.furoD * 1000, 0) + " mm)")));
return { resumo: (va ? "Corrimão duplo (0,92 e 0,70 m) de " : "Guarda-corpo de ") + h(za) + " m" + (ta.length >= 2 ? " em " + (sa.length - 1) + " trecho(s)" : "") + (va ? " com prolongamento de " + h(wa * 100, 0) + " cm" : " a " + h(la.alturaGuarda) + " m") + ": " + hb + " montantes a ≤ " + h(la.espac) + " m, " + (!va && ua === "travessas" && f(la.intermediaria, 0) > 0 ? "intermediária a " + h(la.intermediaria) + " m, " : "") + (va ? "" : (Ca.rodape > 0 ? "rodapé de " + h(la.hRodape * 100, 0) + " cm, " : "sem rodapé, ")) + (mb.guarda || 0) + " peças" + rb + (Oa ? ", abertura de " + h(Oa.largura) + " m" + (la.cancela ? " com cancela de autofechamento" : " SEM cancela") : "") + (la.corrimaoDuplo && !va ? ", corrimão duplo 0,92/0,70 m" : "") + qb,
medidas: { montantes: hb, comprimento: g(za), trechos: sa.length - 1, caminho: sa.map(function (sb) { return [g(sb[0]), g(sb[1]), g(sb[2])]; }), partes: Na.map(function (sb) { return sb.map(function (tb) { return [g(tb[0]), g(tb[1]), g(tb[2])]; }); }), posts: bb.map(function (sb) { return [g(sb[0]), g(sb[1]), g(sb[2])]; }), fixacoes: bb.map(function (sb, tb) { return ab(tb); }), preenchimento: ib, acesso: lb, dim: { itens: nb, naoVerificados: ob, criticos: pb } } };
},
dica: { titulo: "Guarda-corpo", oQueE: "Guarda-corpo avulso: montantes de tubo, corrimão sem superfície plana, travessa intermediária e rodapé, com a força horizontal da NBR 6120 verificada no montante e na solda da base.", ondeUsa: "Borda de laje, mezanino existente, fosso, plataforma de máquina, cobertura.", dica: "Clique o começo e o fim. NR-12: 1,10–1,20 m, intermediária a 0,70 m, rodapé de 0,20 m." },
desenho: function (la) { var ma = la.mem(20, 160, 300, 160, false, 4); for (var na = 0; na < 4; na++) ma += la.mem(40 + na * 80, 160, 40 + na * 80, 50, false, 4); ma += la.mem(30, 50, 290, 50, true, 5) + la.mem(30, 95, 290, 95, false, 3) + '<rect x="30" y="140" width="260" height="20" fill="' + la.DST + '" fill-opacity="0.5" stroke="' + la.DSTL + '"/>'; return ma + la.tx(300, 45, "1,10", "end") + la.tx(300, 90, "0,70", "end") + la.tx(300, 135, "rodapé 0,20", "end"); }
};
function E(la) {
var ma = c(), na = b("MetalGuardas", "./metalguardas.js"); if (!ma || !na) return [];
var oa = ma.normalizar("guardacorpo", la), pa = ma.ajudantes(), qa = pa.quadroLocal([oa.x0, oa.y0, oa.z0], oa.giro), ra = [], sa = B(oa.caminho), ta = oa.ladoRetorno === "direita" ? 1 : -1;
if (sa.length >= 2) ra = sa.map(function (za) { return [za[0], 0, za[1]]; });
else { if (oa.retornoIni > 0.05) ra.push([0, 0, ta * oa.retornoIni]); ra.push([0, 0, 0], [oa.comprimento, 0, 0]); if (oa.retornoFim > 0.05) ra.push([oa.comprimento, 0, ta * oa.retornoFim]); }
if (oa.soCorrimao && oa.prolongamento > 0 && ra.length >= 2) { var ua = pa.unit(pa.sub(ra[0], ra[1])), va = pa.unit(pa.sub(ra[ra.length - 1], ra[ra.length - 2])); if (ua) ra[0] = pa.add(ra[0], pa.mul(ua, oa.prolongamento)); if (va) ra[ra.length - 1] = pa.add(ra[ra.length - 1], pa.mul(va, oa.prolongamento)); }
if (oa.preenchimento === "vidro" && oa.vidroFix === "perfil") return [];
var wa = [ra]; if (oa.abertura > 0.3) { var xa = na.dividirCaminho(ra, oa.aberturaPos, oa.abertura); if (xa) wa = [xa.antes, xa.depois]; }
var ya = []; wa.forEach(function (za) { na.postsCaminho(za, oa.espac).posts.forEach(function (Aa) { ya.push(qa.W(Aa)); }); });
return ya.map(function (za) { return [g(za[0]), g(za[1]), g(za[2])]; });
}
var F = ["C150X12.2", "C200X17.1", "W150X13", "W200X15", "W250X25.3", "W310X32.7", "W360X39", "W410X46.1", "W460X52", "W530X66"];
function G(la) {
var ma = B(la.contorno);
if (ma.length >= 3) { if (Math.hypot(ma[0][0] - ma[ma.length - 1][0], ma[0][1] - ma[ma.length - 1][1]) < 1e-6) ma.pop(); return ma; }
return [[0, 0], [la.Lx, 0], [la.Lx, la.Lz], [0, la.Lz]];
}
function H(la) { var ma = 0; for (var na = 0; na < la.length; na++) { var oa = la[na], pa = la[(na + 1) % la.length]; ma += oa[0] * pa[1] - pa[0] * oa[1]; } return ma / 2; }
function I(la, ma, na, oa, pa) {
var qa = la.slice();
[[0, ma, 1], [0, na, -1], [1, oa, 1], [1, pa, -1]].forEach(function (ra) {
var sa = ra[0], ta = ra[1], ua = ra[2], va = qa; qa = [];
if (!va.length) return;
var wa = function (Da) { return ua * (Da[sa] - ta); };
for (var xa = 0; xa < va.length; xa++) {
var ya = va[xa], za = va[(xa + 1) % va.length], Aa = wa(ya), Ba = wa(za);
if (Aa >= 0) qa.push(ya);
if ((Aa >= 0) !== (Ba >= 0)) { var Ca = Aa / (Aa - Ba); qa.push([ya[0] + (za[0] - ya[0]) * Ca, ya[1] + (za[1] - ya[1]) * Ca]); }
}
});
return qa;
}
function J(la, ma) {
var na = [];
for (var oa = 0; oa < la.length; oa++) { var pa = la[oa], qa = la[(oa + 1) % la.length]; if ((pa[0] <= ma && qa[0] > ma) || (qa[0] <= ma && pa[0] > ma)) na.push(pa[1] + (qa[1] - pa[1]) * (ma - pa[0]) / (qa[0] - pa[0])); }
na.sort(function (ta, ua) { return ta - ua; }); var ra = []; for (var sa = 0; sa + 1 < na.length; sa += 2) ra.push([na[sa], na[sa + 1]]); return ra;
}
function K(la, ma) {
var na = [la];
ma.forEach(function (oa) { var pa = []; na.forEach(function (qa) { if (oa[1] <= qa[0] || oa[0] >= qa[1]) pa.push(qa); else { if (oa[0] > qa[0]) pa.push([qa[0], oa[0]]); if (oa[1] < qa[1]) pa.push([oa[1], qa[1]]); } }); na = pa; });
return na.filter(function (oa) { return oa[1] - oa[0] > 0.05; });
}
function L(la) { var ma = la.map(function (oa) { return oa[0]; }), na = la.map(function (oa) { return oa[1]; }); return { x0: Math.min.apply(null, ma), x1: Math.max.apply(null, ma), z0: Math.min.apply(null, na), z1: Math.max.apply(null, na) }; }
function M(la, ma) {
var na = d(); if (!na) return { vao: f(la.vao, 1), fonte: "informado (sem o js/acoacessos.js)", conferir: true };
var oa = la.material === "lisa" || la.material === "xadrez" ? "chapa" : la.material, pa = null, qa = null;
if (oa === "expandida" || oa === "perfurada") return { vao: f(la.vao, 1), fonte: "informado — chapa " + oa + ": usar a tabela de vão × carga do fabricante", conferir: true };
for (var ra = 0.30; ra <= 3.0 + 1e-9; ra += 0.05) {
var sa = na.piso({ material: oa, vao: ra, t: la.t, gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, gradeB: la.gradeB, q: ma });
var ta = sa.verificacoes.filter(function (ua) { return !ua.info; });
if (!ta.length || !ta.every(function (ua) { return ua.ok; })) break;
pa = Math.round(ra * 100) / 100; qa = ta.some(function (ua) { return /tabela do fabricante/.test(ua.nome); }) ? "tabela de vão × carga do fabricante (catálogo industrial)" : (oa === "grade" ? "barras portantes (a grade não está nas tabelas do catálogo — conferir com o fabricante)" : "chapa: flexão e flecha");
}
return pa ? { vao: pa, fonte: qa, conferir: !/fabricante \(/.test(qa) } : { vao: 0, fonte: "nenhum vão de 0,30 m passa com " + h(ma, 1) + " kN/m² — escolha um piso mais forte", conferir: true };
}
function N(la, ma, na, oa, pa, qa, ra) {
var sa = d(), ta = Math.max(0, Math.min(F.length - 1, Math.round(f(ra, 0)))), ua = h(la, 2) + "|" + h(ma, 2) + "|" + ta; if (qa[ua]) return qa[ua];
var va = null;
for (var wa = ta; wa < F.length && sa; wa++) {
var xa = sa.viga({ nome: "Viga", perfil: F[wa], aco: pa, L: la, faixa: ma, q: na, gPiso: oa, travadaPeloPiso: false });
var ya = xa.verificacoes.filter(function (za) { return !za.info; });
if (ya.length && ya.every(function (za) { return za.ok; })) { va = { perfil: F[wa], L: la, faixa: ma }; break; }
}
qa[ua] = va; return va;
}
var O = { rotulo: "Piso industrial", cliques: 2, modo: "retangulo", modos: ["retangulo", "contorno"], calcula: true, PADRAO: {
Lx: 2, Lz: 1, material: "grade", t: 0.00635, gradeH: 0.030, gradeT: 0.003, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
cordao: 0.004, losangoMenor: 0.025, furoD: 0.010, furoPasso: 0.015, painelMax: 1.0, vao: 1.0, usoPiso: "area-tecnica", qInformado: 0, aco: "ASTM A36",
contorno: "", aberturas: [], estrutura: "auto", cotaApoio: 0, apoios: [], concEsp: 0, concFck: 0, minBorda: 0, minInter: 0, minPil: 0, bordasExistentes: [], concPoly: [], concBorda: 0, passagens: [], apoioMax: 0 },
nums: ["Lx", "Lz", "t", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "cordao", "losangoMenor", "furoD", "furoPasso", "painelMax", "vao", "qInformado", "cotaApoio", "concEsp", "concFck", "minBorda", "minInter", "minPil", "concBorda", "apoioMax"], bools: [], perfis: [],
validar: function (la) {
var ma = B(la.contorno);
if (String(la.contorno || "").trim() && ma.length < 3) return "Piso por contorno: 3 cantos ou mais (x z; x z; x z).";
if (ma.length >= 3) { var na = L(ma); if (Math.abs(H(ma)) < 0.04) return "Piso por contorno: a área fica abaixo de 0,04 m²."; if (na.x1 - na.x0 > 30 || na.z1 - na.z0 > 30) return "Piso: cada lado de 0,20 a 30 m."; }
else if (!(la.Lx >= 0.2 && la.Lx <= 30 && la.Lz >= 0.2 && la.Lz <= 30)) return "Piso: cada lado de 0,20 a 30 m (clique dois cantos).";
if (["grade", "xadrez", "expandida", "perfurada", "lisa"].indexOf(la.material) < 0) return "Piso: grade, chapa xadrez, expandida, perfurada ou lisa.";
if (!(la.painelMax >= 0.3 && la.painelMax <= 3)) return "Largura máxima do painel de 0,30 a 3 m.";
if (!(la.vao >= 0.2 && la.vao <= 4)) return "Vão do piso entre apoios de 0,20 a 4 m.";
if (["auto", "nenhuma"].indexOf(la.estrutura) < 0) return "Estrutura do piso: automática ou nenhuma.";
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = la.material === "grade" ? la.gradeH : la.t, ra = d() ? d().pisoKgM2(la.material === "lisa" ? "chapa" : la.material, la) : null, sa = G(la);
if (H(sa) < 0) sa = sa.slice().reverse();
var ta = L(sa), ua = Math.abs(H(sa)), va = p(la), wa = ra ? g(ra.kgm2 * 9.81 / 1000) : 0.5, xa = String(na()), ya = la.estrutura !== "nenhuma";
var za = $(la.aberturas).map(function (ec) { var fc = L(ec); return fc; }).filter(function (ec) { return ec.x1 - ec.x0 > 0.1 && ec.z1 - ec.z0 > 0.1; });
var Aa = ya ? M(la, va) : { vao: la.vao, fonte: "informado" };
if (ya && !(Aa.vao > 0)) return { erro: "Piso: " + Aa.fonte + "." };
var Ba = (ta.x1 - ta.x0) >= (ta.z1 - ta.z0);
function Ca(ec) { return Ba ? ec : [ec[1], ec[0]]; }
var Da = sa.map(Ca), Ea = L(Da), Fa = za.map(function (ec) { var fc = Ca([ec.x0, ec.z0]), gc = Ca([ec.x1, ec.z1]); return { x0: Math.min(fc[0], gc[0]), x1: Math.max(fc[0], gc[0]), z0: Math.min(fc[1], gc[1]), z1: Math.max(fc[1], gc[1]) }; });
var Ga = Ea.x1 - Ea.x0, Ha = ya ? Math.max(1, Math.ceil(Ga / Aa.vao - 1e-9)) : 1, Ia = Ga / Ha;
var Ja = Math.max(1, Math.ceil(Ga / Math.min(la.painelMax, ya ? Ia : la.painelMax) - 1e-9)), Ka = [];
for (var La = 0; La <= Ja; La++) Ka.push(Ea.x0 + Ga * La / Ja);
Fa.forEach(function (ec) { Ka.push(ec.x0, ec.x1); });
Ka = Ka.filter(function (ec) { return ec >= Ea.x0 - 1e-9 && ec <= Ea.x1 + 1e-9; }).sort(function (ec, fc) { return ec - fc; }).filter(function (ec, fc, gc) { return !fc || ec - gc[fc - 1] > 1e-4; });
var Ma = 0, Na = 0;
for (var Oa = 0; Oa + 1 < Ka.length; Oa++) {
var Pa = Ka[Oa], Qa = Ka[Oa + 1], Ra = (Pa + Qa) / 2, Sa = Fa.filter(function (ec) { return Ra > ec.x0 && Ra < ec.x1; }).map(function (ec) { return [ec.z0, ec.z1]; });
K([Ea.z0, Ea.z1], Sa).forEach(function (ec) {
var fc = I(Da, Pa, Qa, ec[0], ec[1]); if (fc.length < 3 || Math.abs(H(fc)) < 0.005) return;
var gc = fc.map(Ca); if (H(gc) < 0) gc.reverse();
var hc = ma.chapa({ origem: [0, 0, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: qa, contorno: gc.map(function (ic) { return [g(ic[0]), g(ic[1])]; }), papel: "Piso", aco: "ASTM A36", nome: "Painel de piso " + (Ma + 1) }, "paineis");
if (hc) { l(pa, ma, hc, la, la.material === "lisa" ? "chapa" : la.material); Ma++; Na += Math.abs(H(gc)); }
});
}
if (ra && ra.conferir) ma.avisos.push("Peso do piso: " + h(ra.kgm2, 1) + " kg/m² — " + ra.fonte);
var Ta = [{ tipo: "piso", material: la.material === "lisa" || la.material === "xadrez" ? "chapa" : la.material, vao: ya ? g(Ia) : la.vao, t: la.t, gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, gradeB: la.gradeB, q: va }];
var Ua = ["não verificado: fixação do piso nas vigas (presilha/clip da grade, solda ou parafuso)"], Va = [], Wa = null;
if (ya) {
var Xa = {}, Ya = [], Za = -qa, _a = 0;
var $a = [], ab = [];
Fa.forEach(function (ec) { [ec.x0, ec.x1].forEach(function (fc) { ab.push(fc); J(Da, fc).forEach(function (gc) { var hc = Fa.filter(function (ic) { return ic !== ec && fc > ic.x0 - 1e-6 && fc < ic.x1 + 1e-6; }).map(function (ic) { return [ic.z0, ic.z1]; }); K(gc, hc).forEach(function (ic) { $a.push([[fc, ic[0]], [fc, ic[1]], "abertura"]); _a = Math.max(_a, ic[1] - ic[0]); }); }); }); });
for (var bb = 1; bb < Ha; bb++) { var cb = Ea.x0 + Ia * bb; if (ab.some(function (ec) { return Math.abs(ec - cb) < 0.10; })) continue; J(Da, cb).forEach(function (ec) { var fc = Fa.filter(function (gc) { return cb > gc.x0 - 1e-6 && cb < gc.x1 + 1e-6; }).map(function (gc) { return [gc.z0, gc.z1]; }); K(ec, fc).forEach(function (gc) { $a.push([[cb, gc[0]], [cb, gc[1]]]); _a = Math.max(_a, gc[1] - gc[0]); }); }); }
var db = [], eb = $(la.bordasExistentes).map(function (ec) { return ec && ec.ref ? ec.ref : null; }).filter(Boolean);
var fb = $(la.bordasExistentes).filter(function (ec) { return ec && ec.a && ec.b; }).map(function (ec) { return [Ca([f(ec.a[0], 0), f(ec.a[1], 0)]), Ca([f(ec.b[0], 0), f(ec.b[1], 0)])]; });
var gb = function (ec, fc) { return Math.hypot(ec[0] - fc[0], ec[1] - fc[1]) < 0.02; }, hb = [];
var ib = function (ec, fc) {
var gc = [[0, 1]];
Fa.forEach(function (hc) {
var ic = 0, jc = 1, kc = [fc[0] - ec[0], fc[1] - ec[1]], lc = true;
[[-kc[0], ec[0] - hc.x0], [kc[0], hc.x1 - ec[0]], [-kc[1], ec[1] - hc.z0], [kc[1], hc.z1 - ec[1]]].forEach(function (nc) { if (!lc) return; var oc = nc[0], pc = nc[1]; if (Math.abs(oc) < 1e-12) { if (pc < 0) lc = false; return; } var qc = pc / oc; if (oc < 0) ic = Math.max(ic, qc); else jc = Math.min(jc, qc); });
if (!lc || jc - ic < 1e-6) return;
var mc = []; gc.forEach(function (nc) { if (jc <= nc[0] || ic >= nc[1]) mc.push(nc); else { if (ic > nc[0]) mc.push([nc[0], ic]); if (jc < nc[1]) mc.push([jc, nc[1]]); } }); gc = mc;
});
return gc.filter(function (hc) { return (hc[1] - hc[0]) * Math.hypot(fc[0] - ec[0], fc[1] - ec[1]) > 0.05; }).map(function (hc) { return [[ec[0] + (fc[0] - ec[0]) * hc[0], ec[1] + (fc[1] - ec[1]) * hc[0]], [ec[0] + (fc[0] - ec[0]) * hc[1], ec[1] + (fc[1] - ec[1]) * hc[1]]]; });
};
var jb = function (ec, fc) { var gc = false; for (var hc = 0, ic = Da.length - 1; hc < Da.length; ic = hc++) { var jc = Da[hc], kc = Da[ic]; if (((jc[1] > fc) !== (kc[1] > fc)) && (ec < (kc[0] - jc[0]) * (fc - jc[1]) / (kc[1] - jc[1]) + jc[0])) gc = !gc; } return gc; };
for (var kb = 0; kb < Da.length; kb++) { var lb = Da[kb], mb = Da[(kb + 1) % Da.length]; if (fb.some(function (ec) { return (gb(ec[0], lb) && gb(ec[1], mb)) || (gb(ec[0], mb) && gb(ec[1], lb)); })) { hb.push(kb); continue; } ib(lb, mb).forEach(function (ec) { db.push({ a: ec[0], b: ec[1], tipo: "borda" }); }); }
var nb = function (ec, fc) { var gc = []; for (var hc = 0; hc < ec.length; hc++) { var ic = ec[hc], jc = ec[(hc + 1) % ec.length]; if ((ic[1] <= fc && jc[1] > fc) || (jc[1] <= fc && ic[1] > fc)) gc.push(ic[0] + (jc[0] - ic[0]) * (fc - ic[1]) / (jc[1] - ic[1])); } gc.sort(function (mc, nc) { return mc - nc; }); var kc = []; for (var lc = 0; lc + 1 < gc.length; lc += 2) kc.push([gc[lc], gc[lc + 1]]); return kc; };
Fa.forEach(function (ec) { [[[ec.x0, ec.z0], [ec.x1, ec.z0]], [[ec.x1, ec.z1], [ec.x0, ec.z1]]].forEach(function (fc) {
var gc = fc[0][1], hc = Math.min(fc[0][0], fc[1][0]), ic = Math.max(fc[0][0], fc[1][0]);
[gc + 1e-3, gc - 1e-3].reduce(function (jc, kc) { return jc.length ? jc : nb(Da, kc); }, []).forEach(function (jc) {
var kc = Math.max(hc, jc[0]), lc = Math.min(ic, jc[1]); if (lc - kc < 0.05) return;
if (!jb((kc + lc) / 2, gc + 1e-3) || !jb((kc + lc) / 2, gc - 1e-3)) return;
var mc = fc[0][0] <= fc[1][0]; db.push({ a: [mc ? kc : lc, gc], b: [mc ? lc : kc, gc], tipo: "abertura" });
});
}); });
if (!_a) _a = Ea.z1 - Ea.z0;
var ob = [], pb = [], qb = f(la.y0, 0) - f(la.cotaApoio, 0), rb = f(la.apoioMax, 0) > 0 ? f(la.apoioMax, 0) : (qb > 0.15 && qb < 1.5 ? Math.max(1.2, 2.5 * qb) : 0);
function ptApoio(ec) { for (var fc = 0; fc < ob.length; fc++) if (Math.hypot(ob[fc].p[0] - ec[0], ob[fc].p[1] - ec[1]) < 0.02) return ob[fc]; var gc = { p: ec, N: 0 }; ob.push(gc); return gc; }
db.forEach(function (ec) {
var fc = Math.hypot(ec.b[0] - ec.a[0], ec.b[1] - ec.a[1]); if (fc < 0.1) return;
var gc = Math.abs(ec.b[0] - ec.a[0]) < 0.3 * fc, hc = gc ? Ia / 2 : _a / 2, ic = 1, jc = null;
var kc = ec.tipo === "borda" && rb > 0 && !gc ? Math.max(1, Math.ceil(fc / rb - 1e-9)) : 1;
for (ic = kc; ic <= Math.max(6, kc); ic++) { jc = N(fc / ic, hc, va, wa, la.aco, Xa, la.minBorda); if (jc) break; }
if (!jc) { pb.push("borda de " + h(fc) + " m"); ic = 1; jc = { perfil: F[F.length - 1], L: fc, faixa: hc, falha: true }; }
var lc = 1.25 * (wa * hc) + 1.5 * (va * hc);
Ya.push({ a: ec.a, b: ec.b, perfil: jc.perfil, papel: ec.tipo === "abertura" ? "Viga de borda da abertura do piso" : "Viga de borda do piso", L: fc / ic, faixa: hc, vaos: ic });
if (ec.tipo === "borda") for (var mc = 0; mc < ic; mc++) {
var nc = [ec.a[0] + (ec.b[0] - ec.a[0]) * mc / ic, ec.a[1] + (ec.b[1] - ec.a[1]) * mc / ic], oc = [ec.a[0] + (ec.b[0] - ec.a[0]) * (mc + 1) / ic, ec.a[1] + (ec.b[1] - ec.a[1]) * (mc + 1) / ic];
ptApoio(nc).N += lc * fc / ic / 2 * (mc > 0 ? 1.25 : 1); ptApoio(oc).N += lc * fc / ic / 2 * (mc < ic - 1 ? 1.25 : 1);
}
});
$a.forEach(function (ec) {
var fc = ec[2] === "abertura", gc = ec[1][1] - ec[0][1], hc = N(gc, fc ? Ia : Ia, va, wa, la.aco, Xa, fc ? Math.max(f(la.minInter, 0), f(la.minBorda, 0)) : la.minInter);
if (!hc) { pb.push((fc ? "viga da abertura" : "intermediária") + " de " + h(gc) + " m"); hc = { perfil: F[F.length - 1] }; }
Ya.push({ a: ec[0], b: ec[1], perfil: hc.perfil, papel: fc ? "Viga de borda da abertura do piso" : "Viga intermediária do piso", L: gc, faixa: Ia });
});
var sb = {};
Ya.forEach(function (ec, fc) {
var gc = Ca(ec.a), hc = Ca(ec.b);
ma.barra([gc[0], Za, gc[1]], [hc[0], Za, hc[1]], { ferr: "viga", cat: ec.perfil, just: "topo", papel: ec.papel, ifc: "IFCBEAM", aco: la.aco, nome: ec.papel + " " + (fc + 1) }, "vigas");
var ic = ec.papel + "|" + ec.perfil + "|" + h(ec.L, 2) + "|" + h(ec.faixa, 2); if (!sb[ic]) { sb[ic] = 1; Ta.push({ tipo: "viga", nome: ec.papel + " " + ec.perfil + " (" + h(ec.L) + " m)", perfil: ec.perfil, aco: la.aco, L: ec.L, faixa: ec.faixa, q: va, gPiso: wa, travadaPeloPiso: false }); }
});
var tb = b("MetalEscadaLinha", "./metalescadalinha.js"), ub = 0, vb = 0, wb = 0, xb = {}, yb = [];
var zb = f(la.cotaApoio, 0) - f(la.y0, 0);
hb.forEach(function (ec) { if (ec >= 0 && ec < Da.length) [Da[ec], Da[(ec + 1) % Da.length]].forEach(function (fc) { ptApoio(fc).existente = true; }); });
eb.forEach(function (ec) { xb[ec] = 1; });
ob.forEach(function (ec, fc) {
var gc = Ca(ec.p), hc = $(la.apoios).filter(function (tc) { return Math.hypot(f(tc.x, 0) - gc[0], f(tc.z, 0) - gc[1]) < 0.05; })[0];
if (ec.existente) { wb++; return; }
var ic = Ya.filter(function (tc) { return Math.hypot(tc.a[0] - ec.p[0], tc.a[1] - ec.p[1]) < 0.02 || Math.hypot(tc.b[0] - ec.p[0], tc.b[1] - ec.p[1]) < 0.02; }), jc = 0;
ic.forEach(function (tc) { var uc = pa.perfilDe(tc.perfil); if (uc) jc = Math.max(jc, uc.d || 0.15); });
var kc = Za - jc;
if (hc && hc.tipo === "existente") { wb++; xb[hc.ref || "?"] = 1; return; }
var lc = hc && hc.tipo === "pilarete" && isFinite(f(hc.y, NaN)) ? f(hc.y, 0) - f(la.y0, 0) : zb, mc = kc - lc;
if (mc < 0.15) { wb++; xb["piso embaixo"] = 1; return; }
var nc = ec.N * 1.0 + 0.3, oc = tb && tb.pilarete ? tb.pilarete(nc, mc, la.aco, la.minPil) : null, pc = oc && oc.ok ? oc.perfil : "HSS101.6X101.6X6.4";
if (oc && !oc.ok) pb.push("pilarete de " + h(mc) + " m (" + oc.motivo + ")");
ma.barra([gc[0], lc, gc[1]], [gc[0], Za, gc[1]], { ferr: "pilar", cat: pc, papel: "Pilarete do piso", ifc: "IFCCOLUMN", aco: la.aco, nome: "Pilarete do piso " + (vb + 1) }, "pilaretes");
yb.push({ p: gc, yB: lc, yF: Za }); vb++; ub = Math.max(ub, mc);
Ta.push({ tipo: "pilarete", perfil: pc, aco: la.aco, h: g(mc), N: g(nc), nome: "Pilarete do piso " + vb });
if (tb && tb.fixacao) {
var qc = pa.perfilDe(pc), rc = { tipo: "fixacao", ponta: "pe", modo: "pes", rotulo: "Base do pilarete do piso " + vb, pes: { s: { b: qc ? (qc.b || qc.bf || 0.1) * 1000 : 100, t: qc ? f(qc.t || qc.tw, 0.006) * 1000 : 6 } }, R: { V: nc, H: 0.1 * nc, hip: "base do pilarete: compressão + 10 % de horizontal (imperfeição, a favor)" }, longarina: { d: 100, bf: 100, tw: 6, tf: 6 }, alfa: 90, concreto: { esp: f(la.concEsp, 0), fck: f(la.concFck, 0), poly: $(la.concPoly), borda: f(la.concBorda, 0), rotulo: "Piso de concreto embaixo" }, P: ma.F.W([gc[0], lc, gc[1]]), eixo: [1, 0] };
var sc = tb.fixacao(rc); Ta.push(rc);
if (sc.desenho && sc.desenho.chapa && tb.chapaFixacao) tb.chapaFixacao(ma, ma.F, gc[0], gc[1], lc, sc.desenho, "pis-pb-" + xa + "-" + vb, "Base do pilarete do piso " + vb, 0, "Placa de base");
}
});
var Ab = 0;
if (yb.length >= 2 && tb) {
var Bb = [];
for (var Cb = 0; Cb < Da.length; Cb++) {
var Db = Ca(Da[Cb]), Eb = Ca(Da[(Cb + 1) % Da.length]), Fb = Eb[0] - Db[0], Gb = Eb[1] - Db[1], Hb = Math.hypot(Fb, Gb);
var Ib = yb.filter(function (ec) { var fc = ((ec.p[0] - Db[0]) * Fb + (ec.p[1] - Db[1]) * Gb) / (Hb * Hb); return fc > -1e-6 && fc < 1 + 1e-6 && Math.abs((ec.p[0] - Db[0]) * Gb - (ec.p[1] - Db[1]) * Fb) / Hb < 0.02; })
.sort(function (ec, fc) { return ((ec.p[0] - Db[0]) * Fb + (ec.p[1] - Db[1]) * Gb) - ((fc.p[0] - Db[0]) * Fb + (fc.p[1] - Db[1]) * Gb); });
for (var Jb = 0; Jb + 1 < Ib.length; Jb++) Bb.push([Ib[Jb], Ib[Jb + 1]]);
}
var Kb = $(la.passagens).filter(function (ec) { return $(ec).length >= 4; });
var Lb = function (ec, fc) {
var gc = [(ec.p[0] + fc.p[0]) / 2, (ec.p[1] + fc.p[1]) / 2], hc = [fc.p[0] - ec.p[0], fc.p[1] - ec.p[1]], ic = Math.hypot(hc[0], hc[1]) || 1;
return Kb.some(function (jc) {
var kc = L(jc); if (gc[0] < kc.x0 - 0.06 || gc[0] > kc.x1 + 0.06 || gc[1] < kc.z0 - 0.06 || gc[1] > kc.z1 + 0.06) return false;
var lc = kc.x1 - kc.x0, mc = kc.z1 - kc.z0, nc = lc >= mc ? [1, 0] : [0, 1];
return Math.abs((hc[0] * nc[0] + hc[1] * nc[1]) / ic) < 0.7;
});
};
Bb.forEach(function (ec) {
var fc = ec[0], gc = ec[1];
if (fc.yF - fc.yB < 0.15) return;
if (Lb(fc, gc)) return;
ma.barra([fc.p[0], fc.yB, fc.p[1]], [gc.p[0], gc.yF, gc.p[1]], { ferr: "diagonal", cat: tb.BR_X, papel: "Contraventamento do piso", ifc: "IFCMEMBER", aco: la.aco, nome: "X do piso " + (++Ab) }, "contravento");
ma.barra([gc.p[0], gc.yB, gc.p[1]], [fc.p[0], fc.yF, fc.p[1]], { ferr: "diagonal", cat: tb.BR_X, papel: "Contraventamento do piso", ifc: "IFCMEMBER", aco: la.aco, nome: "X do piso " + (++Ab) }, "contravento");
});
}
var Mb = 0;
if (!B(la.contorno).length && yb.length > 4 && tb) {
var Nb = [], Ob = [], Pb = [], Qb = [];
yb.forEach(function (ec) { var fc = Ca(ec.p); if (Math.abs(fc[1] - Ea.z0) < 0.02) Nb.push(fc[0]); else if (Math.abs(fc[1] - Ea.z1) < 0.02) Ob.push(fc[0]); if (Math.abs(fc[0] - Ea.x0) < 0.02) Pb.push(fc[1]); else if (Math.abs(fc[0] - Ea.x1) < 0.02) Qb.push(fc[1]); });
var Rb = function (ec, fc) { return ec.filter(function (gc) { return fc.some(function (hc) { return Math.abs(gc - hc) < 0.02; }); }).sort(function (gc, hc) { return gc - hc; }); };
var Sb = Rb(Nb, Ob), Tb = Rb(Pb, Qb), Ub = {};
var Vb = function (ec, fc) { return Fa.some(function (gc) { for (var hc = 0; hc <= 1.0001; hc += 0.05) { var ic = ec[0] + (fc[0] - ec[0]) * hc, jc = ec[1] + (fc[1] - ec[1]) * hc; if (ic > gc.x0 && ic < gc.x1 && jc > gc.z0 && jc < gc.z1) return true; } return false; }); };
var Wb = function (ec) {
var fc = [ec[0], ec[1]].map(function (ic) { return ic[0].toFixed(3) + "," + ic[1].toFixed(3); }).sort().join("|");
if (Ub[fc] || Vb(ec[0], ec[1])) return; Ub[fc] = 1;
var gc = Ca(ec[0]), hc = Ca(ec[1]);
ma.barra([gc[0], Za, gc[1]], [hc[0], Za, hc[1]], { ferr: "diagonal", cat: tb.BR_X, papel: "Contraventamento no plano do piso", ifc: "IFCMEMBER", aco: la.aco, nome: "X no plano do piso " + (++Mb) }, "contravento");
};
for (var Xb = 0; Xb + 1 < Sb.length; Xb++) { var Yb = Sb[Xb], Zb = Sb[Xb + 1]; Wb([[Yb, Ea.z0], [Zb, Ea.z1]]); Wb([[Zb, Ea.z0], [Yb, Ea.z1]]); }
if (Tb.length > 2) for (var _b = 0; _b + 1 < Tb.length; _b++) { var $b = Tb[_b], ac = Tb[_b + 1]; Wb([[Ea.x0, $b], [Ea.x1, ac]]); Wb([[Ea.x0, ac], [Ea.x1, $b]]); }
}
if (pb.length) ma.avisos.unshift("NÃO PASSA: " + pb.join("; ") + " — aumente os apoios ou divida o piso");
if (vb && ub > 0.15 && !Ab) Va.push("não verificado: estabilidade lateral dos pilaretes (sem X nas faces) (CRÍTICO)");
Ua.push("não verificado: ligações viga × viga e viga × pilarete do piso (use Ligação inteligente)");
if (wb && Object.keys(xb).some(function (ec) { return ec !== "piso embaixo"; })) Va.push("não verificado: o elemento existente onde o piso apoia (" + Object.keys(xb).join(", ") + ") com a carga do piso — calcule pela Estrutura desenhada com ele (CRÍTICO)");
Wa = { vigas: Ya.length, intermediarias: $a.length, pilaretes: vb, existentes: wb, refs: Object.keys(xb), vao: g(Ia), vaoMax: Aa.vao, fonteVao: Aa.fonte, x: Ab, falhas: pb };
ma.avisos.push("Vão das intermediárias: " + h(Ia) + " m ≤ vão máximo do piso " + h(Aa.vao) + " m (" + Aa.fonte + ")");
}
var bc = { grade: "grade eletrofundida", xadrez: "chapa xadrez", expandida: "chapa expandida", perfurada: "chapa perfurada", lisa: "chapa lisa" };
var cc = B(la.contorno).length >= 3 ? "contorno de " + sa.length + " lados, " + h(ua) + " m²" : h(la.Lx) + " × " + h(la.Lz) + " m";
var dc = Wa ? (Wa.pilaretes ? Wa.pilaretes + " pilarete(s) até a cota " + h(f(la.cotaApoio, 0)) + " m" + (Wa.x ? " com X nas faces" : "") : "") + (Wa.existentes ? (Wa.pilaretes ? "; " : "") + Wa.existentes + " apoio(s) no que está embaixo (" + Wa.refs.join(", ") + ")" : "") : "";
return { resumo: "Piso em " + bc[la.material] + " " + cc + " em " + Ma + " painel(éis)" + (ra ? " (" + h(ra.kgm2, 1) + " kg/m²)" : "") + (za.length ? ", " + za.length + " abertura(s)" : "") +
(Wa ? "; estrutura: " + Wa.vigas + " vigas (" + Wa.intermediarias + " intermediárias a cada " + h(Wa.vao) + " m — vão máx. do piso " + h(Wa.vaoMax) + " m pela " + Wa.fonteVao.split(" (")[0] + "); apoio: " + (dc || "—") : ""),
medidas: { paineis: Ma, area: g(Na), kgm2: ra ? ra.kgm2 : null, acesso: null, estrutura: Wa, aberturas: za.length, dim: { itens: Ta, naoVerificados: Ua, criticos: Va } } };
},
dica: { titulo: "Piso industrial", oQueE: "Piso em grade eletrofundida, chapa xadrez, expandida ou perfurada por RETÂNGULO (2 cantos) ou CONTORNO (cliques, Enter fecha), com a estrutura de suporte: vigas de borda e intermediárias no vão máximo do piso (tabela de vão × carga do catálogo) e pilaretes até o nível de baixo quando não há apoio.", ondeUsa: "Plataformas, mezaninos, passarelas, tampas de canaleta, piso técnico.", dica: "Retângulo: 2 cantos. Contorno: clique os cantos e Enter (Backspace desfaz o último, Esc cancela). A escada por linha abre a passagem neste piso sozinha." },
desenho: function (la) { var ma = "", na; for (na = 0; na < 12; na++) ma += la.ln(40 + na * 22, 50, 40 + na * 22, 160, la.ACOL, 3); for (na = 0; na < 5; na++) ma += la.ln(30, 55 + na * 26, 290, 55 + na * 26, la.DSTL, 1.2); return ma + la.tx(160, 185, "barra portante × travessa", "middle"); }
};
var P = { rotulo: "Escada helicoidal no tanque", cliques: 1, calcula: true, PADRAO: {
raioTanque: 3.0, altura: 6.0, largura: 0.8, folga: 0.10, angIni: 0, sentido: "anti-horario", norma: "nr12", lanceMax: 0, patamarComp: 0.9,
longarina: "C200X17.1", console: "C150X12.2", espConsoles: 1.8, degrau: "grade", tDegrau: 0.00635, gradeH: 0.030, gradeT: 0.005, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, rodape: true, hRodape: 0.20, intermediaria: 0.70, usoGuarda: "industrial", usoPiso: "escada-sem-publico", aco: "ASTM A36" },
nums: ["raioTanque", "altura", "largura", "folga", "angIni", "lanceMax", "patamarComp", "espConsoles", "tDegrau", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "espac", "hRodape", "intermediaria"],
bools: ["rodape"], perfis: ["longarina", "console", "montante", "corrimao"],
validar: function (la) {
if (!(la.raioTanque >= 1 && la.raioTanque <= 40)) return "Escada helicoidal: raio do tanque de 1 a 40 m.";
if (!(la.altura >= 1 && la.altura <= 40)) return "Altura a vencer de 1 a 40 m.";
if (!(la.largura >= 0.5 && la.largura <= 1.5)) return "Largura da escada de 0,50 a 1,50 m.";
var ma = d(); if (!ma) return "As regras de acesso (js/acoacessos.js) não carregaram.";
if (!ma.REGRA_DEG[la.norma]) return "Norma da escada desconhecida: " + la.norma + ".";
var na = ma.degraus(la.altura, la.norma); if (!na.ok) return na.motivo;
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = d(), ra = qa.degraus(la.altura, la.norma), sa = ra.n, ta = ra.e, ua = ra.p, va = la.largura, wa = la.raioTanque, xa = wa + la.folga, ya = xa + va, za = (xa + ya) / 2, Aa = la.sentido === "horario" ? -1 : 1;
var Ba = ua / za, Ca = la.degrau === "grade" ? f(la.gradeH, 0.03) : f(la.tDegrau, 0.00635), Da = pa.perfilDe(la.longarina), Ea = Da ? Da.d : 0.2, Fa = Da ? Da.bf : 0.06, Ga = String(na());
var Ha = la.lanceMax > 0 ? la.lanceMax : (la.norma === "nbr9050" ? 3.20 : (la.norma === "emergencia" ? 3.70 : 3.00));
var Ia = Math.max(1, Math.ceil(la.altura / Ha - 1e-9)); while (Ia < sa && Math.ceil(sa / Ia) * ta > Ha + 1e-9) Ia++;
var Ja = Math.floor(sa / Ia), Ka = sa % Ia, La = Math.max(la.patamarComp, 0.6), Ma = La / za;
if (Ja < 2) return { erro: "Lances curtos demais: aumente a altura máxima por lance." };
function Na(Ab, Bb, Cb) { return [Ab * Math.cos(Bb), Cb, Ab * Math.sin(Bb)]; }
function Oa(Ab, Bb, Cb, Db) { var Eb = [], Fb, Gb = Math.max(2, Math.ceil(Math.abs(Db - Cb) / 0.08)); for (Fb = 0; Fb <= Gb; Fb++) { var Hb = Cb + (Db - Cb) * Fb / Gb; Eb.push([Bb * Math.cos(Hb), Bb * Math.sin(Hb)]); } for (Fb = Gb; Fb >= 0; Fb--) { var Ib = Cb + (Db - Cb) * Fb / Gb; Eb.push([Ab * Math.cos(Ib), Ab * Math.sin(Ib)]); } return Eb; }
var Pa = la.degrau === "grade" ? "grade" : "xadrez", Qa = la.angIni * e, Ra = 0, Sa = j(pa, la, Ga), Ta = 0, Ua = [], Va = 0, Wa = -1e9;
function Xa(Ab, Bb) { ma.barra(Na(wa, Ab, Bb), Na(ya + Fa, Ab, Bb), { ferr: "viga", cat: la.console, just: "topo", papel: "Console da escada helicoidal", ifc: "IFCMEMBER", aco: la.aco, nome: "Console " + (Ua.length + 1) }, "consoles"); Ua.push(Ab); }
for (var Ya = 0; Ya < Ia; Ya++) {
var Za = Ja + (Ya < Ka ? 1 : 0), _a = Qa, $a = Ra, ab = [];
Va = Math.max(Va, Za * ta);
for (var bb = 1; bb < Za; bb++) {
var cb = _a + Aa * (bb - 1) * Ba, db = _a + Aa * bb * Ba, eb = $a + bb * ta;
var fb = ma.chapa({ origem: [0, eb, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: Ca, contorno: Oa(xa, ya, Math.min(cb, db), Math.max(cb, db)), papel: "Degrau", aco: "ASTM A36", nome: "Degrau " + (++Ta) }, "degraus");
l(pa, ma, fb, la, Pa);
if (fb) fb.metal.papel = Pa === "grade" ? "Degrau em grade" : "Degrau em chapa xadrez";
}
for (var gb = 0; gb < Za; gb++) ab.push({ th: _a + Aa * gb * Ba, y: $a + (gb + 1) * ta - Ca - Ea / 2 });
ab.unshift({ th: _a - Aa * Ba * 0.5, y: $a + ta / 2 - Ca - Ea / 2 });
[xa - Fa / 2, ya + Fa / 2].forEach(function (Ab, Bb) {
for (var Cb = 0; Cb + 1 < ab.length; Cb++) ma.barra(Na(Ab, ab[Cb].th, ab[Cb].y), Na(Ab, ab[Cb + 1].th, ab[Cb + 1].y), { ferr: "diagonal", cat: la.longarina, papel: "Longarina da escada helicoidal", ifc: "IFCMEMBER", aco: la.aco, nome: "Longarina " + (Bb ? "externa" : "interna") + " — lance " + (Ya + 1) + " trecho " + (Cb + 1) }, "longarinas");
});
ab.forEach(function (Ab, Bb) { if (Bb === 0 || Math.abs(Ab.th - Wa) * za >= la.espConsoles - 1e-6 || Bb === ab.length - 1) { Xa(Ab.th, Ab.y - Ea / 2); Wa = Ab.th; } });
var hb = _a + Aa * (Za - 1) * Ba, ib = $a + Za * ta, jb = Math.abs(hb - _a) * (ya + Fa / 2), kb = Math.max(1, Math.ceil(Math.sqrt(jb * jb + Math.pow(ib - $a - ta, 2)) / la.espac - 1e-9)), lb = [];
for (var mb = 0; mb <= kb; mb++) { var nb = mb / kb; lb.push(Na(ya + Fa / 2, _a + (hb - _a) * nb, $a + ta + (ib - $a - ta) * nb)); }
pa.guardaCorpo(ma, lb, (function () { var Ab = pa.clone(Sa); Ab.gid = Ga + "-l" + Ya; return Ab; })());
Qa = hb; Ra = ib;
if (Ya < Ia - 1) {
var ob = Qa, pb = Qa + Aa * Ma;
var qb = ma.chapa({ origem: [0, Ra, 0], ex: [1, 0, 0], ey: [0, 0, 1], t: Ca, contorno: Oa(xa, ya, Math.min(ob, pb), Math.max(ob, pb)), papel: "Patamar da escada helicoidal", aco: "ASTM A36", nome: "Patamar " + (Ya + 1) }, "patamares");
l(pa, ma, qb, la, Pa); if (qb) qb.metal.papel = "Patamar da escada helicoidal";
Xa(pb, Ra - Ca); Wa = pb;
var rb = Math.max(1, Math.ceil(La / la.espac - 1e-9)), sb = [];
for (var tb = 0; tb <= rb; tb++) sb.push(Na(ya + Fa / 2, ob + (pb - ob) * tb / rb, Ra));
pa.guardaCorpo(ma, sb, (function () { var Ab = pa.clone(Sa); Ab.gid = Ga + "-p" + Ya; return Ab; })());
Qa = pb;
}
}
var ub = Math.abs(Qa - la.angIni * e) / e;
ma.avisos.push("Degrau medido na linha de percurso (raio " + h(za) + " m): piso de " + h(ua * 100, 1) + " cm no meio, " + h(ua * xa / za * 100, 1) + " cm junto do costado e " + h(ua * ya / za * 100, 1) + " cm na borda de fora — " + ra.ref);
ma.avisos.push("Consoles soldados no costado: chapa de reforço e a verificação local da parede ficam com o projeto do tanque");
var vb = { tipo: la.norma === "nr12-ingreme" ? "escada-ingreme" : "escada", perfil: la.norma, forma: "helicoidal", pInterno: g(ua * xa / za), desnivel: la.altura, largura: va, e: ta, p: ua, n: sa, lances: Ia, desnivelEntrePatamares: g(Va), patamar: Ia > 1 ? { comprimento: La, largura: va } : null, alturaLivre: null,
guarda: k(pa, la, 1, 1), corrimao: { alturas: [f(la.intermediaria, 0.7)], lados: 1, diametro: (pa.perfilDe(la.corrimao) || {}).D || null, prolongamento: 0 } };
var wb = p({ usoPiso: la.usoPiso }, "helicoidal"), xb = la.espConsoles;
var yb = { itens: [
{ tipo: "longarina", perfil: la.longarina, aco: la.aco, e: ta, p: ua, Lh: xb, largura: va, gPiso: q(pa, { piso: Pa, gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, gradeB: la.gradeB, gradeS: la.gradeS, tPiso: la.tDegrau }), q: wb, qRef: "NBR 6120:2019, Tabela 10" },
{ tipo: "degrau", material: Pa === "grade" ? "grade" : "chapa", aco: "ASTM A36", t: Ca, vao: va, p: ua * ya / za, gradeH: la.gradeH, gradeT: la.gradeT, gradeA: la.gradeA, q: wb },
{ tipo: "console", perfil: la.console, aco: la.aco, L: ya + Fa - wa, area: va * xb, q: wb, espac: xb },
{ tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: "ASTM A36", uso: la.usoGuarda, espac: la.espac }],
naoVerificados: ["não verificado: ligação console × costado e a parede do tanque (frente de Tanques)", "não verificado: torção da longarina curva (as cordas entre consoles são verificadas como vigas inclinadas biapoiadas)"] };
var zb = ma.cont;
return { resumo: "Escada helicoidal em volta de Ø " + h(2 * wa) + " m, " + h(la.altura) + " m em " + Ia + " lance(s)" + (Ia > 1 ? " com " + (Ia - 1) + " patamar(es)" : "") + ", " + h(ub, 0) + "° de volta: " + sa + " espelhos de " + h(ta * 100, 1) + " cm, piso de " + h(ua * 100, 1) + " cm na linha de percurso; " + (zb.degraus || 0) + " degraus, " + (zb.consoles || 0) + " consoles",
medidas: { n: sa, e: ta, p: ua, lances: Ia, giro: ub, rm: za, acesso: vb, dim: yb } };
},
dica: { titulo: "Escada helicoidal no tanque", oQueE: "Escada que sobe enrolada no costado do tanque: degraus em setor, longarinas interna e externa, consoles radiais no costado, patamar de descanso a cada 3,00 m e guarda-corpo do lado de fora.", ondeUsa: "Tanque de armazenamento, silo, torre — acesso habitual ao teto e às plataformas.", dica: "Clique o CENTRO do tanque e digite o raio externo do costado e a altura. O degrau sai pela norma (NR-12) medido na linha de percurso." },
desenho: function (la) { var ma = '<rect x="110" y="20" width="100" height="170" fill="' + la.ACO + '" stroke="' + la.ACOL + '" stroke-width="2"/>'; for (var na = 0; na < 9; na++) { var oa = 100 + (na % 2 ? 110 : 10) + (na % 2 ? -na * 2 : na * 2), pa = 180 - na * 18; ma += la.ln(100 + na * 13, 185 - na * 18, 113 + na * 13, 185 - na * 18, la.DSTL, 3); void oa; void pa; } ma += la.mem(95, 190, 220, 30, false, 4); ma += la.ln(95, 150, 220, -10, la.ACOL, 2); return ma + la.tx(160, 14, "sobe enrolada no costado", "middle"); }
};
var Q = { rotulo: "Rampa", cliques: 1, calcula: true, PADRAO: {
norma: "nr12", desnivel: 1.0, inclinacao: 15, largura: 1.0, segMax: 0, patamarComp: 1.2, vaoMax: 3.0, espTravessas: 0.6,
longarina: "C200X17.1", travessa: "C100X10.8", pilarete: "HSS76.2X76.2X6.4", piso: "xadrez", tPiso: 0.00635, gradeH: 0.030, gradeT: 0.005, gradeA: 0.030, gradeB: 0.100, gradeS: 0.005,
pecasTransversais: true, espPecas: 0.45, guarda: "dois", montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, rodape: true, hRodape: 0.20, intermediaria: 0.70,
usoGuarda: "industrial", usoPiso: "escada-sem-publico", aco: "ASTM A36" },
nums: ["desnivel", "inclinacao", "largura", "segMax", "patamarComp", "vaoMax", "espTravessas", "tPiso", "gradeH", "gradeT", "gradeA", "gradeB", "gradeS", "espPecas", "espac", "hRodape", "intermediaria"],
bools: ["pecasTransversais", "rodape"], perfis: ["longarina", "travessa", "pilarete", "montante", "corrimao"],
validar: function (la) {
if (!(la.desnivel >= 0.1 && la.desnivel <= 10)) return "Rampa: desnível de 0,10 a 10 m.";
if (!(la.inclinacao > 0.5 && la.inclinacao <= 60)) return "Rampa: inclinação de 0,5 % a 60 %.";
if (!(la.largura >= 0.4 && la.largura <= 4)) return "Rampa: largura de 0,40 a 4 m.";
if (!(la.vaoMax >= 1 && la.vaoMax <= 8)) return "Vão máximo da longarina entre apoios de 1 a 8 m.";
if (la.desnivel / (la.inclinacao / 100) > 80) return "Rampa com mais de 80 m de projeção: divida.";
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = la.inclinacao / 100, ra = Math.atan(qa), sa = la.largura, ta = la.norma === "nbr9050", ua = String(na());
var va = la.segMax > 0 ? la.segMax : (ta ? (la.inclinacao <= 5 ? 1.5 : (la.inclinacao <= 6.25 ? 1.0 : 0.8)) : 99);
var wa = Math.max(1, Math.ceil(la.desnivel / va - 1e-9)), xa = la.desnivel / wa, ya = xa / qa, za = la.patamarComp;
var Aa = pa.perfilDe(la.longarina), Ba = Aa ? Aa.d : 0.2, Ca = Aa ? Aa.bf : 0.06, Da = n(la), Ea = la.piso === "grade" ? "grade" : (la.piso === "xadrez" ? "xadrez" : la.piso);
var Fa = la.guarda === "nenhum" ? [] : (la.guarda === "um" ? [1] : [1, -1]);
var Ga = [], Ha = 0, Ia = 0, Ja = [], Ka = ta ? 0.30 : 0;
function La(pb) { return pb; }
Ga.push([-Ka, 0]); if (Ka) Ga.push([0, 0]);
for (var Ma = 0; Ma < wa; Ma++) {
var Na = Ha + ya, Oa = Ia + xa, Pa = Math.sqrt(ya * ya + xa * xa), Qa = [ya / Pa, xa / Pa, 0];
var Ra = ma.chapa({ origem: [Ha, Ia, -sa / 2], ex: Qa, ey: [0, 0, 1], t: Da, ret: { L: Pa, B: sa }, papel: "Piso da rampa", aco: "ASTM A36", nome: "Piso da rampa — segmento " + (Ma + 1) }, "piso");
l(pa, ma, Ra, la, Ea); if (Ra) Ra.metal.papel = "Piso da rampa";
[1, -1].forEach(function (pb) { ma.barra([Ha, Ia - Da - Ba / 2 / Math.cos(ra), pb * (sa / 2 + Ca / 2)], [Na, Oa - Da - Ba / 2 / Math.cos(ra), pb * (sa / 2 + Ca / 2)], { ferr: "diagonal", cat: la.longarina, papel: "Longarina da rampa", ifc: "IFCMEMBER", aco: la.aco, nome: "Longarina " + (pb > 0 ? "esquerda" : "direita") + " — segmento " + (Ma + 1) }, "longarinas"); });
var Sa = Math.max(1, Math.ceil(ya / la.espTravessas - 1e-9));
for (var Ta = 0; Ta <= Sa; Ta++) { var Ua = Ha + ya * Ta / Sa, Va = Ia + xa * Ta / Sa - Da; ma.barra([Ua, Va, -sa / 2], [Ua, Va, sa / 2], { ferr: "viga", cat: la.travessa, just: "topo", papel: "Travessa da rampa", ifc: "IFCMEMBER", aco: la.aco, nome: "Travessa — segmento " + (Ma + 1) }, "travessas"); }
var Wa = Math.max(1, Math.ceil(Pa / la.vaoMax - 1e-9));
for (var Xa = (Ma === 0 ? 1 : 0); Xa <= Wa; Xa++) Ja.push([Ha + ya * Xa / Wa, Ia + xa * Xa / Wa]);
if (!ta && la.pecasTransversais && ra > 10 * e + 1e-9) {
var Ya = Math.floor(Pa / la.espPecas);
for (var Za = 1; Za <= Ya; Za++) { var _a = Za * la.espPecas, $a = Ha + _a * Math.cos(ra), ab = Ia + _a * Math.sin(ra); ma.chapa({ origem: [$a, ab, -sa / 2 + 0.02], ex: [0, 0, 1], ey: [0, 1, 0], t: 0.02, ret: { L: sa - 0.04, B: 0.015 }, papel: "Peça transversal antiderrapante", aco: "ASTM A36", nome: "Peça transversal " + Za + " — segmento " + (Ma + 1) }, "pecas"); }
}
Ga.push([Na, Oa]);
Ha = Na; Ia = Oa;
if (Ma < wa - 1) {
var bb = ma.chapa({ origem: [Ha, Ia, -sa / 2], ex: [1, 0, 0], ey: [0, 0, 1], t: Da, ret: { L: za, B: sa }, papel: "Patamar da rampa", aco: "ASTM A36", nome: "Patamar " + (Ma + 1) }, "patamares");
l(pa, ma, bb, la, Ea); if (bb) bb.metal.papel = "Patamar da rampa";
[1, -1].forEach(function (pb) { ma.barra([Ha, Ia - Da - Ba / 2, pb * (sa / 2 + Ca / 2)], [Ha + za, Ia - Da - Ba / 2, pb * (sa / 2 + Ca / 2)], { ferr: "viga", cat: la.longarina, papel: "Longarina da rampa", ifc: "IFCMEMBER", aco: la.aco, nome: "Longarina do patamar " + (Ma + 1) }, "longarinas"); });
ma.barra([Ha + za, Ia - Da, -sa / 2], [Ha + za, Ia - Da, sa / 2], { ferr: "viga", cat: la.travessa, just: "topo", papel: "Travessa da rampa", ifc: "IFCMEMBER", aco: la.aco, nome: "Travessa do patamar " + (Ma + 1) }, "travessas");
Ja.push([Ha + za, Ia]);
Ha += za; Ga.push([Ha, Ia]);
}
}
if (Ka) Ga.push([Ha + Ka, Ia]);
Ja.forEach(function (pb, qb) { if (pb[1] < 0.15) return; [1, -1].forEach(function (rb) { ma.barra([pb[0], 0, rb * (sa / 2 + Ca / 2)], [pb[0], pb[1] - Da - Ba, rb * (sa / 2 + Ca / 2)], { ferr: "pilar", cat: la.pilarete, papel: "Pilarete da rampa", ifc: "IFCCOLUMN", aco: la.aco, nome: "Pilarete " + (qb + 1) + (rb > 0 ? "e" : "d") }, "pilaretes"); }); });
var cb = j(pa, la, ua);
if (ta) { cb.alturas = [1.10, 0.92, 0.70]; cb.altura = 1.10; cb.corrimao2 = [0.92, 0.70]; cb.rodape = la.rodape ? f(la.hRodape, 0.05) : 0; }
Fa.forEach(function (pb) { var qb = pa.clone(cb); qb.gid = ua + (pb > 0 ? "e" : "d"); pa.guardaCorpo(ma, Ga.map(function (rb) { return [rb[0], rb[1], pb * (sa / 2 + Ca / 2)]; }), qb); });
var db = false;
if (ta && sa > 2.40 + 1e-9) {
var eb = ma.pecas.length;
pa.guardaCorpo(ma, Ga.map(function (pb) { return [pb[0], pb[1], 0]; }), { gid: ua + "-ci", montante: la.corrimao, corrimao: la.corrimao, altura: 0.92, alturas: [0.92, 0.70], corrimao2: [0.92, 0.70], espac: Math.max(la.espac, 1.5), aco: la.aco });
for (var fb = eb; fb < ma.pecas.length; fb++) ma.pecas[fb].metal.papel = /Montante/.test(ma.pecas[fb].metal.papel) ? "Montante do corrimão intermediário" : "Corrimão intermediário";
db = true;
}
var gb = Ha, hb = ra / e;
if (!ta && hb > 20 + 1e-9) ma.avisos.push("Rampa acima de 20°: PROIBIDA pela NR-12, Anexo III, 6.1 — use escada");
var ib = pa.perfilDe(la.corrimao);
var jb = { tipo: "rampa", perfil: ta ? "nbr9050" : "nr12", desnivel: la.desnivel, largura: sa, comprimento: gb, angulo: hb, inclinacaoPct: la.inclinacao, lances: wa, desnivelEntrePatamares: g(xa), patamar: wa > 1 ? { comprimento: za, largura: sa } : null,
rampa: { inclinacaoPct: la.inclinacao, travessas: !ta && la.pecasTransversais && hb > 10 ? { esp: la.espPecas, altura: 0.015 } : null },
guarda: k(pa, la, Fa.length ? 2 : 2, Fa.length), corrimao: ta ? { alturas: [0.92, 0.70], lados: Fa.length, diametro: ib && ib.forma === "tubo-circ" ? ib.D : null, prolongamento: Ka, intermediario: db } : null };
if (ta) { jb.guarda.alturas = [0.92, 0.70]; jb.guarda.rodape = la.rodape ? f(la.hRodape, 0.05) : 0; }
var kb = p(la, "rampa"), lb = q(pa, la), mb = Math.min(Math.sqrt(ya * ya + xa * xa), la.vaoMax) * Math.cos(ra);
var nb = { itens: [
{ tipo: "longarina", perfil: la.longarina, aco: la.aco, e: qa, p: 1, Lh: mb, largura: sa, gPiso: lb, q: kb, qRef: "NBR 6120:2019, Tabela 10" },
{ tipo: "viga", nome: "Travessa", perfil: la.travessa, aco: la.aco, L: sa, faixa: la.espTravessas, q: kb, gPiso: lb, travadaPeloPiso: true },
o(la, la.espTravessas), { tipo: "montante", perfil: la.montante, corrimao: la.corrimao, aco: "ASTM A36", uso: la.usoGuarda, espac: la.espac }],
naoVerificados: ["não verificado: pilaretes e as ligações dos apoios", "não verificado: base dos pilaretes (chumbadores)"] };
var ob = ma.cont;
return { resumo: "Rampa " + (ta ? "NBR 9050" : "NR-12") + " de " + h(la.desnivel) + " m a " + h(la.inclinacao, 2) + " % (" + h(hb, 1) + "°), largura " + h(sa) + " m: " + wa + " segmento(s)" + (wa > 1 ? " com " + (wa - 1) + " patamar(es)" : "") + ", projeção " + h(gb) + " m" + (ob.pecas ? ", " + ob.pecas + " peças transversais" : "") + ", " + (ob.pilaretes || 0) + " pilaretes",
medidas: { segmentos: wa, comprimento: gb, angulo: hb, acesso: jb, dim: nb } };
},
dica: { titulo: "Rampa", oQueE: "Rampa de aço com longarinas, travessas, piso, patamares, pilaretes e guarda-corpo — NR-12 (até 20°, peças transversais acima de 10°) ou NBR 9050 (até 8,33 %, patamar a cada segmento, corrimão duplo).", ondeUsa: "Acesso com carrinho ou ferramenta, rota acessível, docas, pequenos desníveis.", dica: "Clique o pé da rampa. A norma decide o desnível por segmento e os patamares." },
desenho: function (la) { var ma = la.mem(20, 180, 150, 110, false, 6) + la.mem(150, 110, 210, 110, false, 6) + la.mem(210, 110, 300, 60, false, 6); ma += la.ln(20, 140, 150, 70, la.ACOL, 2) + la.ln(150, 70, 210, 70, la.ACOL, 2) + la.ln(210, 70, 300, 20, la.ACOL, 2); for (var na = 0; na < 5; na++) ma += la.ln(40 + na * 24, 168 - na * 13, 44 + na * 24, 164 - na * 13, la.DSTL, 3); return ma + la.tx(160, 196, "até 20° (NR-12) · 8,33 % (NBR 9050)", "middle"); }
};
var R = { rotulo: "Corrimão de parede", cliques: 2, modo: "linha", calcula: true, PADRAO: {
comprimento: 3, norma: "nbr9050", duplo: true, alturaSup: 0.92, alturaInf: 0.70, folga: 0.04, corrimao: "HSS42.2X3.6", espSuportes: 1.2, prolongamento: 0.30,
lado: "esquerda", suporteD: 0.019, aco: "ASTM A36" },
nums: ["comprimento", "alturaSup", "alturaInf", "folga", "espSuportes", "prolongamento", "suporteD"], bools: ["duplo"], perfis: ["corrimao"],
validar: function (la) {
if (!(la.comprimento >= 0.3 && la.comprimento <= 60)) return "Corrimão: comprimento de 0,30 a 60 m (clique o começo e o fim na face da parede).";
if (!(la.alturaSup >= 0.6 && la.alturaSup <= 1.2)) return "Altura do corrimão de 0,60 a 1,20 m.";
if (!(la.folga >= 0.02 && la.folga <= 0.15)) return "Folga entre a parede e o corrimão de 2 a 15 cm.";
if (!(la.espSuportes >= 0.4 && la.espSuportes <= 2.5)) return "Suportes a cada 0,40 a 2,50 m.";
return null;
},
gerar: function (la, ma, na, oa, pa) {
var qa = pa.perfilDe(la.corrimao), ra = qa ? (qa.D || qa.b || 0.042) : 0.042, sa = la.lado === "direita" ? -1 : 1, ta = sa * (la.folga + ra / 2), ua = la.comprimento, va = Math.max(0, la.prolongamento);
var wa = la.duplo ? [la.alturaSup, la.alturaInf] : [la.alturaSup], xa = "gc-cp-" + String(na()), ya = ma.pecas.length;
wa.forEach(function (Ca) {
ma.perfil({ origem: [-va, Ca, ta], ex: [1, 0, 0], ey: pa.UP, perfil: qa, L: ua + 2 * va, papel: "Corrimão de parede", ifc: "IFCRAILING", aco: la.aco, lig: xa, nome: "Corrimão de parede a " + h(Ca) + " m" }, "corrimaos");
[-va, ua + va].forEach(function (Ha, Ia) { ma.perfil({ origem: [Ha, Ca, ta], ex: [0, 0, -sa], ey: pa.UP, perfil: qa, L: Math.abs(ta), papel: "Corrimão de parede", ifc: "IFCRAILING", aco: la.aco, lig: xa, nome: "Ponta recurvada " + (Ia + 1) + " a " + h(Ca) + " m" }, "pontas"); });
var Da = Math.max(1, Math.ceil(ua / la.espSuportes - 1e-9));
for (var Ea = 0; Ea <= Da; Ea++) {
var Fa = ua * Ea / Da, Ga = Ca - ra / 2 - 0.035;
ma.perfil({ origem: [Fa, Ga, 0], ex: [0, 0, sa], ey: pa.UP, perfil: { forma: "circ", d: la.suporteD }, L: Math.abs(ta), papel: "Suporte do corrimão", ifc: "IFCMEMBER", aco: la.aco, lig: xa, nome: "Suporte " + (Ea + 1) + " a " + h(Ca) + " m" }, "suportes");
ma.perfil({ origem: [Fa, Ga, ta], ex: pa.UP, ey: [1, 0, 0], perfil: { forma: "circ", d: la.suporteD }, L: 0.035, papel: "Suporte do corrimão", ifc: "IFCMEMBER", aco: la.aco, lig: xa, nome: "Suporte (pino) " + (Ea + 1) }, "suportes");
ma.chapa({ origem: [Fa - 0.04, Ga - 0.04, sa > 0 ? 0.006 : 0], ex: [1, 0, 0], ey: pa.UP, t: 0.006, ret: { L: 0.08, B: 0.08 }, furos: [{ u: 0.02, v: 0.04, db: 8, tipo: "padrao" }, { u: 0.06, v: 0.04, db: 8, tipo: "padrao" }], papel: "Chapa de fixação do corrimão", aco: la.aco, lig: xa, nome: "Chapa de fixação " + (Ea + 1) }, "chapas");
}
});
for (var za = ya; za < ma.pecas.length; za++) ma.pecas[za].metal.acessorio = "corrimão";
var Aa = { tipo: "corrimao", perfil: la.norma === "emergencia" ? "emergencia" : "nbr9050", corrimao: { alturas: wa.slice(), lados: 1, diametro: qa && qa.forma === "tubo-circ" ? qa.D : null, prolongamento: va, folga: la.folga } };
var Ba = ma.cont;
return { resumo: "Corrimão de parede de " + h(ua) + " m a " + wa.map(function (Ca) { return h(Ca); }).join(" e ") + " m, folga de " + h(la.folga * 100, 0) + " cm da parede, prolongamento de " + h(va * 100, 0) + " cm com as pontas recurvadas; " + ((Ba.suportes || 0) / 2) + " suportes",
medidas: { acesso: Aa, dim: { itens: [{ tipo: "corrimao", perfil: la.corrimao, aco: la.aco, vao: ua / Math.max(1, Math.ceil(ua / la.espSuportes - 1e-9)), braco: Math.abs(ta) + 0.035, suporteD: la.suporteD }], naoVerificados: ["não verificado: chumbadores/buchas da chapa de fixação na parede (dependem da parede)"] } } };
},
dica: { titulo: "Corrimão de parede", oQueE: "Corrimão preso na parede: tubo nas alturas da norma, suportes de barra redonda com chapa de fixação, pontas recurvadas para a parede e o prolongamento.", ondeUsa: "Escada encostada em parede, rampa, circulação de rota acessível.", dica: "Clique o começo e o fim NA FACE DA PAREDE e escolha o lado do corrimão. NBR 9050: 0,92 e 0,70 m, Ø 30–45 mm, 0,30 m de prolongamento." },
desenho: function (la) { var ma = '<rect x="20" y="20" width="18" height="170" fill="' + la.ACO + '" stroke="' + la.ACOL + '"/>'; ma += la.mem(60, 70, 300, 70, true, 5) + la.mem(60, 110, 300, 110, true, 5); for (var na = 0; na < 4; na++) { ma += la.ln(38, 78 + 0, 60, 78, la.ACOL, 2); } ma += la.ln(38, 75, 60, 75, la.ACOL, 2) + la.ln(38, 115, 60, 115, la.ACOL, 2); return ma + la.tx(180, 60, "0,92 m", "middle") + la.tx(180, 135, "0,70 m", "middle") + la.tx(180, 190, "pontas recurvadas para a parede", "middle"); }
};
var S = {
escada: { verifica: ["degrau e escada pela norma escolhida (espelho, piso, p + 2e, ângulo ≤ 45° na NR-12, largura, descanso)", "guarda-corpo (altura, intermediária, rodapé, lados livres) e corrimão (NBR 9050 / saída de emergência)", "longarina pela NBR 8800 (flexão, cortante, flexo-compressão, flecha)", "degrau em grade e em chapa: flexão com 2,5 kN (NBR 6120, nota t) e flecha com 1,5 kN (ISO 14122-3)", "montante do guarda-corpo, a solda da base e o travessão superior e a intermediária entre montantes (f·s²/8), com a força da NBR 6120, Tabela 12"],
naoVerifica: ["ligação degrau × longarina e a base da escada (chumbadores)", "pilaretes e ligações do patamar", "altura livre sobre a escada (informe no projeto)", "vibração", "escada caracol (mastro e degraus em balanço)", "largura pela população na saída de emergência (N = P/C)"] },
marinheiro: { verifica: ["NR-12, Anexo III, 13 e 13.1 inteiros (largura, degraus, 1º degrau, afastamento, gaiola, lances, descanso, montantes no topo)", "NR-35, Anexo III: hierarquia e inviabilidade técnica (4.1.2, 4.1.2.1), SPQ pelo 35.6 (5.2.1.1 f), projeto por profissional habilitado (5.2.1.1 g), descanso lateral (5.2.1.2.2) — as declarações do projetista são exigidas (sem elas: NÃO ATENDE / INCOMPLETO)", "degrau com 2,5 kN (NBR 6120, nota t) e montante (flexão, NBR 8800)"], naoVerifica: ["suportes e chumbadores na parede/equipamento", "gaiola (sem carga de projeto no texto da NR-12)", "o SPQ em si (seleção, ancoragem) — análise de risco da NR-35"] },
plataforma: { verifica: ["largura (NR-12, 10) e guarda-corpo (NR-12, 7)", "vigas principal e secundária (NBR 8800)", "piso (tabela do fabricante quando a grade está no catálogo; barras portantes; chapa)", "montante do guarda-corpo (2,0 kN/m), a solda da base e o travessão superior e a intermediária (f·s²/8)", "pilares, vigas e contraventamento no Cálculo › Estrutura desenhada (Verificar acesso › Calcular a estrutura), com a força do guarda-corpo nas vigas de borda"], naoVerifica: ["ligações e placas de base (frente de Ligações)", "torção da viga de borda pelo braço de 1,1 m da força do guarda-corpo", "vibração (NBR 8800, Anexo L — sem texto conferido)", "altura livre"] },
anelar: { verifica: ["largura e guarda-corpo (NR-12)", "console em balanço (sem contar a mão-francesa, a favor da segurança)", "viga de borda", "piso", "montante e a solda da base"], naoVerifica: ["ligação do console no costado e a parede do tanque (frente de Tanques)", "mão-francesa", "folga entre o costado e o piso acima de 15 cm"] },
passarela: { verifica: ["largura e guarda-corpo (NR-12)", "vigas longitudinais e travessas (NBR 8800)", "piso", "montante (2,0 kN/m) e a solda da base", "a estrutura inteira no Cálculo › Estrutura desenhada (apoios nas pontas ou pilares com contraventamento), com a força do guarda-corpo"], naoVerifica: ["os apoios na estrutura existente (ligações — frente de Ligações)", "contraventamento horizontal do tabuleiro", "vibração (NBR 8800, Anexo L — sem texto conferido)", "passarela fora da edificação: NBR 7188"] },
guardacorpo: { verifica: ["alturas, intermediária, rodapé, travessão sem superfície plana, montantes (NR-12, 7; ISO 14122-3)", "montante, a solda da base e o travessão superior e a intermediária entre montantes (f·s²/8) com a força da NBR 6120, Tabela 12", "edificação (NBR 14718): altura de 1,10 m e, no uso público, o vão-luz ≤ 0,11 m MEDIDO no preenchimento (o do piso também)", "preenchimento (barras verticais, tela, chapa perfurada) e as travessas dele com 1.200 Pa (NPT 011, 5.8.3.1); quadro da cancela (Tabela 12); corrimão sobre montantes com 900 N (NPT 011, 5.8.3.2)", "a fixação de cada montante pelo apoio embaixo (soldado no aço, chapa chumbada no concreto; sem apoio = crítico)"], naoVerifica: ["o elemento onde fixa", "ensaios de impacto da NBR 14718 (laudo do fabricante)", "vidro: espessura e fixação (NBR 7199:2025 e fabricante) — não dimensionado", "dobradiças, mola e trinco da cancela"] },
corrimaoparede: { verifica: ["alturas, diâmetro, prolongamento (NBR 9050) e a folga da parede (NPT 011)", "corrimão entre suportes e o suporte em balanço com 900 N (NPT 011, 5.8.3.2)"], naoVerifica: ["chumbadores/buchas na parede", "a parede"] },
rampa: { verifica: ["inclinação pela norma (NR-12: até 20°, peças transversais de 10° a 20°; NBR 9050: 8,33 % e desnível por segmento)", "largura, patamares, guarda-corpo e corrimão", "longarina entre apoios, travessa, piso e montante"], naoVerifica: ["pilaretes, ligações e chumbadores", "inclinação transversal e piso tátil (NBR 9050)", "guia de balizamento da NBR 9050 (altura a conferir)"] },
helicoidal: { verifica: ["degrau pela norma na linha de percurso, largura, descanso a cada 3,00 m, guarda-corpo de fora (NR-12)", "longarina entre consoles, degrau, console em balanço, montante e solda"], naoVerifica: ["ligação console × costado e a parede do tanque", "torção da longarina curva", "largura do degrau junto do costado (fica menor que na linha de percurso — ver o aviso)"] },
piso: { verifica: ["peso por tipo", "chapa: flexão e flecha (faixa de 1 m)", "grade: tabela do fabricante (catálogo) quando houver, e as barras portantes", "vão máximo do piso → espaçamento das vigas intermediárias", "vigas de borda, intermediárias e de borda das aberturas (NBR 8800, perfil mais leve que passa)", "pilaretes à compressão (KL/r ≤ 200) e a placa de base ancorada"], naoVerifica: ["fixação do piso nas vigas (presilhas, solda, parafuso)", "ligações viga × viga e viga × pilarete (Ligação inteligente)", "chapa expandida e perfurada (tabela do fabricante)", "carga concentrada de equipamento", "o elemento existente onde o piso apoia"] }
};
function T(la) { return S[la] || null; }
var U = { marinheiro: s, plataforma: t, anelar: A, passarela: y, guardacorpo: D, piso: O, helicoidal: P, rampa: Q, corrimaoparede: R };
var V = ["marinheiro", "plataforma", "anelar", "passarela", "guardacorpo", "piso", "helicoidal", "rampa", "corrimaoparede"];
var W = false;
function X() {
var la = c(); if (!la || !la.registrarTipo) return false;
V.forEach(function (ma) { la.registrarTipo(ma, U[ma]); });
W = true; return true;
}
X();
function Y(la) {
var ma = d(); if (!ma || !la || !la.ok || !la.medidas) return null;
var na = la.medidas.acesso, oa = la.medidas.dim;
if (oa && (la.tipo === "plataforma" || la.tipo === "passarela")) oa = Z(la, oa);
else if (oa && la.tipo === "piso" && la.medidas.estrutura && la.medidas.estrutura.pilaretes > 0 && !la.medidas.estrutura.existentes) oa = Z(la, oa);
return { conformidade: na ? ma.verificar(na) : null, dimensionamento: oa ? ma.dimensionar(oa) : null, estrutura: oa && oa._estrutura ? oa._estrutura : null };
}
function Z(la, ma) {
var na = JSON.parse(JSON.stringify(ma)); na.itens = $(na.itens).filter(function (xa) { return xa.tipo !== "viga" && xa.tipo !== "pilarete"; }); na.externas = []; na.criticos = [];
na.naoVerificados = $(na.naoVerificados).filter(function (xa) { return !/pilares e contraventamento/.test(xa); });
var oa = b("AcoDimLivre", "./acodimlivre.js"), pa = c();
if (!oa || !pa) { na.criticos.push("não verificado: vigas, pilares e contraventamento — calcule pela Estrutura desenhada (CRÍTICO)"); return na; }
var qa = Object.keys(la.finais || {}).map(function (xa) { return la.finais[xa]; }), ra = fa(la.tipo, pa.normalizar(la.tipo, la.par), qa, qa), sa = null;
if (!ra.ok) { na.criticos.push("não verificado: estrutura — " + ra.motivo + " (CRÍTICO)"); return na; }
try { sa = oa.calcular(ra.entrada); } catch (xa) { sa = { ok: false, motivo: "erro no cálculo: " + (xa && xa.message) }; }
na._estrutura = { ok: !!(sa && sa.ok), aprovado: !!(sa && sa.ok && sa.aprovado), barrasAprovadas: !!(sa && sa.ok && (sa.barrasAprovadas != null ? sa.barrasAprovadas : sa.aprovado)), situacao: sa && sa.situacao ? sa.situacao.id : null, motivo: sa && sa.motivo, premissa: ra.premissa };
var ta = "Cálculo › Estrutura desenhada (js/acodimlivre.js): NBR 8800 com 2ª ordem; cargas da NBR 6120 (área de piso e força do guarda-corpo, 6.3)";
if (!sa || !sa.ok) { na.externas.push({ nome: "Estrutura desenhada — análise", item: ta, passos: [{ rotulo: "o modelo não fechou", formula: "", valor: (la.tipo === "piso" ? "SAÍDA: diminua \"Apoios a cada (m)\" no diálogo do piso (mais pilaretes, X menos deitado) — " : "") + String(sa && sa.motivo || "sem resultado") }], resistencia: 1, solicitante: 9.99, unidade: "", razao: 9.99, ok: false }); return na; }
var ua = {}; qa.forEach(function (xa) { ua[String(xa.id)] = xa; });
sa.modelo.membros.forEach(function (xa) {
var ya = sa.membros[xa.id]; if (!ya) return; var za = ua[String(xa.peca)] || {}, Aa = za.metal ? za.metal.papel : xa.papel;
na.externas.push({ nome: "Estrutura desenhada — " + Aa + " " + xa.id + " (" + (xa.secao ? xa.secao.nome : "") + ")", item: ta, passos: [{ rotulo: "verificação que governa", formula: String(ya.governante || ""), valor: _(f(ya.razao, 0) * 100, 0) + " %" }], resistencia: 1, solicitante: f(ya.razao, 0), unidade: "", razao: f(ya.razao, 0), ok: !!ya.ok && f(ya.razao, 0) <= 1 + 1e-9 });
});
(sa.servico || []).forEach(function (xa) { na.externas.push({ nome: "Estrutura desenhada — flecha " + xa.membro, item: ta + " (" + (xa.ref || "Anexo C") + ")", passos: [{ rotulo: "flecha", formula: "", valor: _(xa.valor * 1000, 1) + " mm ≤ " + _(xa.limite * 1000, 1) + " mm" }], resistencia: xa.limite, solicitante: xa.valor, unidade: "m", razao: f(xa.razao, 0), ok: f(xa.razao, 0) <= 1 + 1e-9, els: true }); });
var va = !(sa.barrasAprovadas != null ? sa.barrasAprovadas : sa.aprovado) || (sa.situacao && sa.situacao.id === "reprovado");
if (va && !na.externas.some(function (xa) { return xa.ok === false; })) {
var wa = $(sa.avisos).filter(function (xa) { return /deslocabilidade|instáv|mecanismo|estabilidade|trava|não fech|NÃO/i.test(xa); }).slice(0, 2).join(" | ") || ("a Estrutura desenhada não aprovou (" + f(sa.falhas, 0) + " falha(s))");
if (la.tipo === "piso") wa = "SAÍDA: diminua \"Apoios a cada (m)\" no diálogo do piso (mais pilaretes, X menos deitado) ou desenhe o apoio embaixo — " + wa;
na.externas.push({ nome: "Estrutura desenhada — situação global", item: ta, passos: [{ rotulo: "não aprovada", formula: "", valor: wa.slice(0, 400) }], resistencia: 1, solicitante: 9.99, unidade: "", razao: 9.99, ok: false });
}
return na;
}
function _(la, ma) { ma = ma == null ? 2 : ma; return (Math.round(f(la, 0) * Math.pow(10, ma)) / Math.pow(10, ma)).toFixed(ma).replace(".", ","); }
function $(la) { return Array.isArray(la) ? la : []; }
function aa(la) {
var ma = {}, na = b("BimMetal", "./metalpeca.js");
Object.keys(la || {}).forEach(function (pa) {
var qa = la[pa]; if (!qa || !qa.metal) return;
var ra = qa.metal.papel || qa.metal.kind, sa = ma[ra] || (ma[ra] = { papel: ra, n: 0, massa: 0, area: 0 });
sa.n++; sa.massa += f(qa.massa, 0);
var ta = f(qa.area, NaN);
if (!isFinite(ta)) {
if (qa.metal.kind === "chapa" && qa.metal.dim) ta = 2 * f(qa.metal.dim.areaLiq, 0) * (qa.metal.grade ? 2 * f(qa.metal.grade.h, 0.03) / f(qa.metal.grade.a, 0.03) + 0.2 : 1);
else if (qa.metal.kind === "perfil" && na && na.membro) { var ua = na.membro(qa); ta = ua && ua.s ? f(ua.s.perimetro, 0) * ua.L : 0; }
else ta = 0;
}
sa.area += ta;
});
var oa = Object.keys(ma).map(function (pa) { var qa = ma[pa]; qa.massa = Math.round(qa.massa * 10) / 10; qa.area = Math.round(qa.area * 100) / 100; return qa; });
return { pecas: oa, massa: oa.reduce(function (pa, qa) { return pa + qa.massa; }, 0), area: oa.reduce(function (pa, qa) { return pa + qa.area; }, 0) };
}
function ba(la, ma) {
var na = d(); if (!na || !la || !la.ok) return { ok: false, motivo: "Sem resultado para o memorial." };
var oa = Y(la) || {}, pa = (c() && c().TIPOS[la.tipo]) || {};
return na.memorial({ titulo: pa.rotulo || la.tipo, descricao: la.resumo, tipo: la.tipo, uso: la.tipo, escopo: T(la.tipo), perfil: la.medidas && la.medidas.acesso ? la.medidas.acesso.perfil : "nr12", par: la.par,
conformidade: oa.conformidade, dimensionamento: oa.dimensionamento, quantitativo: aa(la.finais) }, ma);
}
var ca = { "area-tecnica": "area-tecnica", "escada-sem-publico": "passarela-sem-publico", "escada-publico": "passarela-publico", "informado": "outro" };
function da(la, ma, na) {
var oa = b("MetalEscadaLinha", "./metalescadalinha.js"), pa = oa && oa.plantaPronta ? oa.plantaPronta("piso", la) : null;
if (!pa) return { ok: false, motivo: "a planta do piso não fechou" };
var qa = ma.filter(function (xa) { return xa.metal && xa.metal.kind === "perfil" && !xa.metal.lig; });
var ra = qa.filter(function (xa) { return /^Viga/.test(xa.metal.papel || ""); }).map(function (xa) { return String(xa.id); });
var sa = d(), ta = sa ? sa.pisoKgM2(la.material === "lisa" ? "chapa" : la.material, la).kgm2 : 30, ua = ca[la.usoPiso] || "area-tecnica", va = f(la.qInformado, 0);
var wa = { id: "piso", nome: "Piso industrial", poligono: pa, cota: g(f(la.y0, 0)), vigas: ra, direcao: "auto", g: g(ta * 9.81 / 1000), gCategoria: "G-industrializado", gTexto: "piso " + la.material + " (" + h(ta, 1) + " kg/m²)", uso: ua, qInformado: va > 0 ? va : (ua === "outro" ? 3 : null) };
return { ok: true, tipo: "piso", rigida: false, aviso: null, premissa: "ligações rotuladas + contraventamento em X nas faces",
entrada: { caixas: na, ids: qa.map(function (xa) { return String(xa.id); }), apoios: { basePadrao: "rotulada", bases: {}, extras: {} }, ligacoes: { vigaPilar: "rotulada", vigaViga: "rotulada" }, cargas: { areas: [wa], pontuais: [], acrescimoLigacoes: 0.05, vento: null }, otimizar: false },
area: wa, barras: qa.length, pontuais: [], forcaGuarda: 0, naoVerificado: "a carga sobre as aberturas do piso fica na área (a favor)" };
}
function ea(la, ma) {
var na = c(); if (!na) return { ok: false, motivo: "js/metalprontas.js não carregou." };
if (!ma || !ma.info || !ma.info.par) return { ok: false, motivo: "Selecione uma peça da plataforma ou da passarela." };
var oa = ma.tipo; if (oa !== "plataforma" && oa !== "passarela" && oa !== "piso") return { ok: false, motivo: "Só a plataforma, a passarela e o piso industrial vão para a Estrutura desenhada (os outros acessos têm o cálculo próprio)." };
var pa = (la || []).filter(function (ra) { return ra && String(ra.pronta) === String(ma.id); });
var qa = fa(oa, na.normalizar(oa, na.parParaRefazer(ma)), pa, la);
if (qa.ok) qa.area.id = "piso-" + ma.id;
return qa;
}
function fa(la, ma, na, oa) {
if (la === "piso") return da(ma, na, oa);
var pa = c(), qa = pa.ajudantes(), ra = la === "plataforma" ? ma.Lx : ma.comprimento, sa = la === "plataforma" ? ma.Lz : ma.largura;
var ta = qa.quadroLocal([ma.x0, ma.y0, ma.z0], ma.giro);
var ua = [[0, 0], [ra, 0], [ra, sa], [0, sa]].map(function (Ja) { var Ka = ta.W([Ja[0], 0, Ja[1]]); return [g(Ka[0]), g(Ka[2])]; });
var va = na.filter(function (Ja) { return Ja.metal && Ja.metal.kind === "perfil" && !Ja.metal.lig; });
var wa = va.filter(function (Ja) { return /Viga secundária/.test(Ja.metal.papel || ""); }).map(function (Ja) { return String(Ja.id); });
var xa = ca[ma.usoPiso] || "area-tecnica", ya = f(ma.qInformado, 0);
if (ma.contraventoPlano == null) ma.contraventoPlano = true;
var za = { id: "piso", nome: "Piso da " + (la === "plataforma" ? "plataforma" : "passarela"), poligono: ua, cota: g(f(ma.y0, 0) + ma.altura), vigas: wa, direcao: "auto",
g: q(qa, ma), gCategoria: "G-industrializado", gTexto: "piso " + (ma.piso === "grade" ? "em grade" : "em chapa") + " (peso do gerador de acessos)", uso: xa, qInformado: ya > 0 ? ya : (xa === "outro" ? 3 : null) };
var Aa = [], Ba = d() ? d().forcaGuarda(ma.usoGuarda) : { f: 2.0, rotulo: "atividade industrial" }, Ca = function (Ja) { var Ka = qa.sub(Ja, ta.O); return qa.rotY(Ka, -ta.th); };
var Da = la === "plataforma" ? [["frente", 2, 0, [0, 0, -1], ra], ["fundo", 2, sa, [0, 0, 1], ra], ["esquerda", 0, 0, [-1, 0, 0], sa], ["direita", 0, ra, [1, 0, 0], sa]] : [["frente", 2, 0, [0, 0, -1], ra], ["fundo", 2, sa, [0, 0, 1], ra]];
var Ea = b("MetalCriar", "./metalcriar.js"), Fa = va.filter(function (Ja) { return /Viga/.test(Ja.metal.papel || ""); }).map(function (Ja) { var Ka = Ea && Ea.linhaAtual ? Ea.linhaAtual(Ja) : null; return Ka ? { id: String(Ja.id), a: Ka.a, b: Ka.b, la: Ca(Ka.a), lb: Ca(Ka.b) } : null; }).filter(Boolean);
if (ma.forcasGuarda !== false) Da.forEach(function (Ja) {
if (la === "plataforma" && !ma[Ja[0]]) return;
var Ka = Ja[1], La = Ja[2], Ma = Ka === 2 ? 0 : 2, Na = Ja[4], Oa = Math.max(1, Math.ceil(Na / f(ma.espac, 1) - 1e-9)), Pa = Na / Oa;
var Qa = Fa.filter(function (Xa) { return Math.abs(Xa.la[Ka] - La) < 0.02 && Math.abs(Xa.lb[Ka] - La) < 0.02; });
for (var Ra = 0; Ra <= Oa; Ra++) {
var Sa = Na * Ra / Oa, Ta = Ba.f * Pa * (Ra === 0 || Ra === Oa ? 0.5 : 1);
if (ma.abertura === Ja[0] && Sa > f(ma.aberturaPos, 0.5) * Na - f(ma.aberturaLarg, 0.8) / 2 && Sa < f(ma.aberturaPos, 0.5) * Na + f(ma.aberturaLarg, 0.8) / 2) continue;
var Ua = Qa.filter(function (Xa) { var Ya = Math.min(Xa.la[Ma], Xa.lb[Ma]), Za = Math.max(Xa.la[Ma], Xa.lb[Ma]); return Sa >= Ya - 1e-6 && Sa <= Za + 1e-6; })[0]; if (!Ua) continue;
var Va = Math.abs(Sa - Ua.la[Ma]) * qa.len(qa.sub(Ua.b, Ua.a)) / Math.max(1e-9, Math.abs(Ua.lb[Ma] - Ua.la[Ma])), Wa = ta.D(Ja[3]);
Aa.push({ peca: Ua.id, s: g(Va), F: [g(Wa[0] * Ta), 0, g(Wa[2] * Ta)], caso: "Q", nome: "Guarda-corpo " + Ja[0] + " (" + h(Ba.f, 1) + " kN/m)" });
}
});
var Ga = { basePadrao: "rotulada", bases: {}, extras: {} };
if (la === "passarela" && ma.apoio === "pontas") va.filter(function (Ja) { return /Viga principal/.test(Ja.metal.papel || ""); }).forEach(function (Ja) { Ga.extras[String(Ja.id) + ":ini"] = "fixo"; Ga.extras[String(Ja.id) + ":fim"] = "movel"; });
var Ha = la === "plataforma" ? (Math.round(ma.vaosX) > 1 || Math.round(ma.vaosZ) > 1) : (ma.apoio !== "pontas" && Math.round(ma.vaos) > 1);
var Ia = !(la === "passarela" && ma.apoio === "pontas") && v(ma, Ha);
return { ok: true, tipo: la, rigida: Ia, aviso: Ia ? u : null, premissa: Ia ? "ligações viga-pilar e viga-viga RÍGIDAS (sem contraventamento) — exige ligação de momento" : "ligações rotuladas + contraventamento em X", entrada: { caixas: oa, ids: va.map(function (Ja) { return String(Ja.id); }), apoios: Ga, ligacoes: { vigaPilar: Ia ? "rigida" : "rotulada", vigaViga: Ia ? "rigida" : "rotulada" },
cargas: { areas: [za], pontuais: Aa, acrescimoLigacoes: 0.05, vento: null }, otimizar: false }, area: za, barras: va.length, pontuais: Aa, forcaGuarda: Ba.f,
naoVerificado: "momento da força do guarda-corpo a 1,1 m (torção na viga de borda) — a força entra horizontal na viga, sem o braço" };
}
function ga(la) {
la = la || {}; var ma = c(), na = ma ? ma.padrao("anelar") : {};
["raio:raioTanque", "altura:altura", "largura:largura", "angIni:angIni", "abertura:abertura", "x0:x0", "y0:y0", "z0:z0", "folga:folga", "acessoPonta:acessoPonta"].forEach(function (oa) { var pa = oa.split(":"); if (la[pa[0]] != null) na[pa[1]] = la[pa[0]]; });
na.giro = 0;
return na;
}
function ha(la) {
la = la || {}; var ma = c(), na = ma ? ma.padrao("marinheiro") : {}, oa = f(la.raio, 3), pa = f(la.angEscada, f(la.angIni, 0)) * e, qa = f(la.afast, na.afast || 0.18);
na.altura = f(la.altura, 6); na.afast = qa;
["outrosImpossiveis", "spqDefinido", "projetoHabilitado"].forEach(function (xa) { if (la[xa] != null) na[xa] = !!la[xa]; });
var ra = oa + qa, sa = f(la.x0, 0) + ra * Math.cos(pa), ta = f(la.z0, 0) + ra * Math.sin(pa);
na.x0 = g(sa); na.y0 = f(la.y0, 0); na.z0 = g(ta); na.giro = g(((pa / e) + 180) % 360 * 1);
var ua = na.giro * e, va = Math.cos(ua), wa = -Math.sin(ua);
if (Math.abs(va + Math.cos(pa)) > 1e-6 || Math.abs(wa + Math.sin(pa)) > 1e-6) na.giro = g((180 - pa / e + 360) % 360);
return na;
}
function ia(la) {
la = la || {}; var ma = c(), na = ma ? ma.padrao("helicoidal") : {};
["raio:raioTanque", "altura:altura", "largura:largura", "angIni:angIni", "sentido:sentido", "x0:x0", "y0:y0", "z0:z0"].forEach(function (oa) { var pa = oa.split(":"); if (la[pa[0]] != null) na[pa[1]] = la[pa[0]]; });
if (la.angEscada != null) na.angIni = la.angEscada;
na.giro = 0; return na;
}
function ja(la, ma) {
var na = c(); if (!na) return { ok: false, motivo: "js/metalprontas.js não carregou." };
var oa = na.gerar("anelar", ga(la), ma), pa = na.gerar("marinheiro", ha(la), ma);
return { ok: oa.ok && pa.ok, anelar: oa, marinheiro: pa, avaliacao: { anelar: Y(oa), marinheiro: Y(pa) } };
}
var ka = { TIPOS: U, ORDEM: V, ESCOPO: S, escopo: T, TEXTO_MOMENTO: u, lerCaminho: B, textoCaminho: C, postsGuarda: E, entradaCalculo: ea, USO_LIVRE: ca, registrar: X, registrado: function () { return W; }, avaliar: Y, quantitativo: aa, memorial: ba,
emVoltaDoCilindro: ga, marinheiroNoCilindro: ha, escadaNoCilindro: ia, conjuntoTanque: ja, mezPar: x, pasPar: z };
a.MetalAcessos = ka;
if (typeof module !== "undefined" && module.exports) module.exports = ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
