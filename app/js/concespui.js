/*RA:595641384d349928ee77148ea7ce982e:4ad6203347c5e0cba06b1818a4d3f2e1*/
(function (a) {
"use strict";
function b(la, ma) { if (a[la]) return a[la]; if (typeof require === "function") { try { return require(ma); } catch (na) { } } return null; }
function c(la, ma) { if (la == null || la === "") return ma; var na = Number(String(la).replace(",", ".")); return isFinite(na) ? na : ma; }
function d(la, ma) { return (Math.round(la * Math.pow(10, ma)) / Math.pow(10, ma)).toFixed(ma).replace(".", ","); }
function e(la) { return String(Math.round(la * 100) / 100).replace(".", ","); }
function f(la) { return String(la == null ? "" : la).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function g(la) { return '<div class="nc-destaques">' + la.map(function (ma) { return "<div><span>" + f(ma[0]) + "</span><b>" + f(ma[1]) + "</b></div>"; }).join("") + "</div>"; }
function h(la) { return '<table class="t ficha"><tbody>' + la.map(function (ma) { return "<tr><td>" + f(ma[0]) + "</td><td>" + f(ma[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
var i = [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"], ["45", "C45"], ["50", "C50"]];
function j() { var la = a.BimEdit, ma = a.BIM; if (!ma || !ma.editarOps || !la) return null; try { return la.aplicar(ma.editarOps()); } catch (na) { return null; } }
function k() { var la = a.BIM, ma = la && la.selecao ? la.selecao() : null, na = ma && ma.uids && ma.uids.length === 1 ? String(ma.uids[0]) : ""; return na.indexOf("edit:") === 0 ? na.slice(5) : ""; }
function l() { try { var la = a.BimDisciplinas; return !(la && typeof la.trancada === "function" && la.trancada("estrutura")); } catch (ma) { return true; } }
function m() { return b("ConcPuncao", "./concpuncao.js"); }
function n() { return b("ConcPuncaoDesenho", "./concpuncaodesenho.js"); }
function o(la) { return la.forma !== "circ"; }
function p() {
var la = j(), ma = k(), na = b("FundPonte", "./fundponte.js");
var oa = la && ma ? na.pilaresDoModelo(la).filter(function (pa) { return pa.id === ma; })[0] : null;
if (!oa) return { erro: "Selecione no 3D um pilar (uma peça só)." };
return { valores: { forma: "ret", c1: e(oa.apCm), c2: e(oa.bpCm) }, msg: "Lados do pilar " + oa.marca + ". Na borda, o lado 1 é o perpendicular à borda: troque se for o caso." };
}
function q(la) {
var ma = b("NativArmadura", "./nativarmadura.js"), na = n(), oa = na.moldura(la), pa = la.geo, qa = la.h, ra = la.armadura, sa = [];
var ta = (oa.x0 + oa.x1) / 2, ua = (oa.z0 + oa.z1) / 2;
function va(Da, Ea, Fa) { return [Da - ta, Ea, Fa - ua]; }
function wa(Da, Ea, Fa, Ga) { return ma.ret(Da, Ea).map(function (Ha) { return [Ha[0] + Fa - ta, Ha[1] + Ga - ua]; }); }
var xa = { tipo: "prisma", base: wa(oa.x1 - oa.x0, oa.z1 - oa.z0, ta, ua), y0: 0, y1: qa, grupo: "concreto" };
var ya = pa.forma === "circ" ? pa.D : pa.c1, za = pa.forma === "circ" ? pa.D : pa.c2;
function Aa(Da, Ea) { return pa.forma === "circ" ? { tipo: "cilindro", cx: -ta, cz: -ua, r: pa.D / 2, y0: Da, y1: Ea, grupo: "pilar" } : { tipo: "prisma", base: wa(ya, za, 0, 0), y0: Da, y1: Ea, grupo: "pilar" }; }
function Ba(Da, Ea) { sa.push({ pontos: na.caminho(pa, Da).pontos.map(function (Fa) { return va(Fa[0], qa + 0.5, Fa[1]); }), phi: Ea, grupo: "pilar" }); }
Ba(2 * la.d, 8);
if (ra) {
Ba(ra.rUltima + 2 * la.d, 5);
var Ca = (qa - ra.comprimento) / 2;
na.pinos(la).forEach(function (Da) { sa.push({ pontos: [va(Da[0], Ca, Da[1]), va(Da[0], Ca + ra.comprimento, Da[1])], phi: ra.phi, grupo: "base" }); });
}
return { solidos: [xa, Aa(-90, 0), Aa(qa, qa + 70)], barras: sa, solo: null, pressao: null, cargas: [{ x: -ta, y: qa + 70, z: -ua, texto: "N = " + d(la.N, 0) + " kN" }], alvoY: qa / 2, alturaPeca: qa + 90 };
}
function r(la) {
var ma = [["Pilar", la.forma === "circ" ? "Ø " + d(la.geo.D, 0) + " cm" : d(la.geo.c1, 0) + " × " + d(la.geo.c2, 0) + " cm (" + la.posicao + ")"], ["Laje h / altura útil d", d(la.h, 0) + " / " + d(la.d, 1) + " cm"], ["τ em C (face) / resistente", d(la.C.tau * 10, 2) + " / " + d(la.tauRd2, 2) + " MPa"], ["τ em C' (2d) / sem armadura", d(la.Cl.tau * 10, 2) + " / " + d(la.tauRd1, 2) + " MPa"]];
if (la.armadura) { var na = la.armadura; ma.push(["Armadura de punção", na.linhas + " linhas × " + na.porLinha + " Ø" + d(na.phi, na.phi % 1 ? 1 : 0) + " (" + na.tipo + ")"], ["s0 / sr / total de barras", d(na.s0, 1) + " / " + d(na.sr, 1) + " cm / " + na.total], ["Área por linha", d(na.Asw, 2) + " cm²"]); }
else ma.push(["Armadura de punção", la.precisaArmadura ? "a armadura não resolve" : "dispensada"]);
ma.push(["Barras inferiores pelo pilar (colapso progressivo)", d(la.AsColapso, 2) + " cm²"]);
return ma;
}
function s(la) {
var ma = [["C", la.C], ["C'", la.Cl]].concat(la.Cll ? [["C''", la.Cll]] : []);
return '<table class="nc-tab"><thead><tr><th>Contorno</th><th>u (cm)</th><th>Wp1 (cm²)</th><th>K1</th><th>e* (cm)</th><th>τSd (MPa)</th></tr></thead><tbody>' +
ma.map(function (na) { var oa = na[1].termos[0]; return "<tr><td>" + na[0] + "</td><td>" + d(na[1].u, 1) + "</td><td>" + d(oa.Wp, 0) + "</td><td>" + d(oa.K, 2) + "</td><td>" + d(oa.estar, 1) + "</td><td>" + d(na[1].tau * 10, 3) + "</td></tr>"; }).join("") + "</tbody></table>";
}
var t = {
id: "puncao", titulo: "Punção em laje lisa",
dados: [
{ k: "posicao", rotulo: "Pilar", tipo: "sel", opcoes: [["interno", "Interno"], ["borda", "De borda"], ["canto", "De canto"]], padrao: "interno", grupo: "Pilar" },
{ k: "forma", rotulo: "Seção", tipo: "sel", opcoes: [["ret", "Retangular"], ["circ", "Circular"]], padrao: "ret", grupo: "Pilar" },
{ k: "c1", rotulo: "Lado 1 (na borda: perpendicular a ela)", un: "cm", tipo: "num", grupo: "Pilar", se: o }, { k: "c2", rotulo: "Lado 2", un: "cm", tipo: "num", grupo: "Pilar", se: o },
{ k: "D", rotulo: "Diâmetro", un: "cm", tipo: "num", grupo: "Pilar", se: function (la) { return la.forma === "circ"; } },
{ k: "h", rotulo: "Espessura da laje (ou capitel)", un: "cm", tipo: "num", grupo: "Laje" }, { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "2,5", grupo: "Laje" },
{ k: "d", rotulo: "Altura útil d", un: "cm", tipo: "num", grupo: "Laje", ajuda: "vazio = h − cobrimento − 1,25" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: i, padrao: "30", grupo: "Laje" },
{ k: "Asx", rotulo: "Armadura negativa sobre o pilar, direção 1", un: "cm²/m", tipo: "num", grupo: "Armaduras" }, { k: "Asy", rotulo: "Armadura negativa, direção 2", un: "cm²/m", tipo: "num", grupo: "Armaduras" },
{ k: "AsInf", rotulo: "Barras inferiores que atravessam o pilar", un: "cm²", tipo: "num", grupo: "Armaduras", ajuda: "soma das faces (colapso progressivo)" },
{ k: "tipoArm", rotulo: "Armadura de punção, se precisar", tipo: "sel", opcoes: [["conector", "Conectores (studs)"], ["estribo", "Estribos"]], padrao: "conector", grupo: "Armaduras" },
{ k: "furo", rotulo: "Perímetro perdido em C' por furo", un: "cm", tipo: "num", grupo: "Armaduras", ajuda: "vazio = sem furo perto" }
],
cargas: [
{ k: "N", rotulo: "Força que a laje entrega ao pilar (característica)", un: "kN", tipo: "num" },
{ k: "M1", rotulo: "Momento no plano do lado 1", un: "kN·m", tipo: "num", ajuda: "na borda e no canto: positivo = do vão interno; negativo = contrário" }, { k: "M2", rotulo: "Momento no plano do lado 2", un: "kN·m", tipo: "num", ajuda: "no canto, vale o mesmo sinal" }
],
acoesDados: [{ rotulo: "Usar o pilar selecionado no 3D", fn: p }],
entrada: function (la) { return { posicao: la.posicao || "interno", forma: la.forma === "circ" ? "circ" : "ret", c1: c(la.c1, 0), c2: c(la.c2, 0), D: c(la.D, 0), N: c(la.N, 0), M1: c(la.M1, 0), M2: c(la.M2, 0), h: c(la.h, 0), cob: c(la.cob, 2.5), d: c(la.d, 0), Asx: c(la.Asx, 0), Asy: c(la.Asy, 0), fck: c(la.fck, 30), furo: c(la.furo, 0), tipoArm: la.tipoArm || "conector", AsInf: c(la.AsInf, 0) }; },
calcular: function (la) { return m().calcular(la); },
resumo: function (la) { return g(r(la)); },
detalhe: s,
figuras: function (la) { return n().figuras(la); },
cena: q,
memorial: function (la) {
return { titulo: "Punção em laje lisa", tabela: null, secoes: [{ titulo: "Resultados", html: h(r(la)) }, { titulo: "Contornos críticos", html: s(la) }], figuras: t.figuras(la),
quantitativos: la.armadura ? [["Barras de punção por pilar", String(la.armadura.total)], ["Comprimento de cada uma", d(la.armadura.comprimento, 0) + " cm"]] : [],
fontes: ["ABNT NBR 6118, item 19.5 (como citado nas fontes abaixo).", "Bastos, P. S. S. Sapatas de fundação. UNESP, 2023 (item 1.6.4).", "Exemplo de conferência: monografia de especialização em estruturas, UFMG (repositorio.ufmg.br/bitstream/1843/45313)."] };
}
};
function u() { return b("ConcEscada", "./concescada.js"); }
function v() { return b("ConcEscadaDesenho", "./concescadadesenho.js"); }
function w() {
var la = j(), ma = k(), na = la && ma ? (la.caixas || []).filter(function (sa) { return String(sa.id) === ma && sa.ativo !== false; })[0] : null;
if (!na || na.tipo !== "escada" || !na.escada) return { erro: "Selecione no 3D uma escada (uma peça só)." };
var oa = na.escada.par || {}, pa = na.escada.calc || {}, qa = na.escada.k || [pa.n];
var ra = Math.max.apply(null, qa);
return { valores: { tipo: "longitudinal", e: e(pa.e * 100), p: e(pa.p * 100), n: String(ra), largura: e(oa.largura * 100), h: e(oa.espessura * 100) },
msg: (qa.length > 1 ? "Escada com " + qa.length + " lances: usei o maior (" + ra + " espelhos); calcule os outros trocando o número. " : "") + "Informe os patamares até o eixo dos apoios." };
}
function x(la) {
var ma = b("NativArmadura", "./nativarmadura.js"), na = v(), oa = la.h, pa = la.armadura, qa = [], ra = [], sa, ta;
var ua = la.tipo === "degraus" || la.tipo === "transversal" ? la.L : la.largura;
if (la.tipo === "longitudinal") {
var va = na.geometria(la), wa = la.largura, xa = va.L / 2;
ra.push({ tipo: "perfil", pontos: va.contorno.map(function (Na) { return [Na[0] - xa, Na[1]]; }), z0: -wa / 2, z1: wa / 2, grupo: "concreto" });
[[0, va.baixo[0][1]], [va.L, va.baixo[va.baixo.length - 1][1]]].forEach(function (Na) { ra.push({ tipo: "prisma", base: ma.ret(la.apoio || 14, wa).map(function (Oa) { return [Oa[0] + Na[0] - xa, Oa[1]]; }), y0: Na[1] - 35, y1: Na[1] + oa, grupo: "pilar" }); });
var ya = na.detalhar(la), za = 0;
(ya ? ya.posicoes : []).forEach(function (Na) {
if (Na.onde === "distribuicao") { Na.pontos.forEach(function (Qa) { qa.push({ pontos: [[Qa[0] - xa, Qa[1], -wa / 2 + la.cob], [Qa[0] - xa, Qa[1], wa / 2 - la.cob]], phi: Na.phi, grupo: "pilar" }); }); return; }
var Oa = (za++ % 2) * 1.5, Pa;
for (Pa = 0; Pa < Na.qtd; Pa++) { ta = -wa / 2 + la.cob + Pa * (wa - 2 * la.cob) / (Na.qtd - 1); qa.push({ pontos: Na.forma.map(function (Qa) { return [Qa[0] - xa, Qa[1], ta + (Pa === Na.qtd - 1 ? -Oa : Oa)]; }), phi: Na.phi, grupo: Na.onde === "baixo" ? "base" : "pilar" }); }
});
return { solidos: ra, barras: qa, solo: null, pressao: null, cargas: [{ x: 0, y: na.yBaixo(va, xa) + oa / la.cos + la.e / 2, z: 0, texto: "q = " + d(la.q, 1) + " kN/m²" }], alvoY: (va.H + oa) / 2, alturaPeca: va.H + oa + 100 };
}
var Aa = Math.max(4, Math.min(12, la.n || 8)), Ba = ua, Ca = la.tipo === "degraus";
for (sa = 0; sa < Aa; sa++) {
var Da = sa * la.e, Ea = sa * la.p - Aa * la.p / 2;
if (Ca) ra.push({ tipo: "prisma", base: ma.ret(Ba, la.p).map(function (Na) { return [Na[0], Na[1] + Ea + la.p / 2]; }), y0: Da, y1: Da + oa, grupo: "concreto" });
if (Ca && pa) for (var Fa = 0; Fa < pa.n; Fa++) { var Ga = Ea + la.cob + Fa * (la.p - 2 * la.cob) / ((pa.n - 1) || 1); qa.push({ pontos: [[-Ba / 2 - 20, Da + oa - la.cob, Ga], [Ba / 2 - la.cob, Da + oa - la.cob, Ga]], phi: pa.phi, grupo: "base" }); }
}
if (Ca) ra.push({ tipo: "prisma", base: ma.ret(20, Aa * la.p).map(function (Na) { return [Na[0] - Ba / 2 - 10, Na[1]]; }), y0: -20, y1: Aa * la.e + oa + 20, grupo: "pilar" });
else {
var Ha = { a: 0, b: 0, p: la.p, e: la.e, n: Aa + 1, h: oa, cos: la.cos }, Ia = na.geometria(Ha), Ja = Ia.L / 2;
ra.push({ tipo: "perfil", pontos: Ia.contorno.map(function (Na) { return [Na[0] - Ja, Na[1]]; }), z0: -Ba / 2, z1: Ba / 2, grupo: "concreto" });
[-Ba / 2 - 6, Ba / 2 + 6].forEach(function (Na) { ra.push({ tipo: "perfil", pontos: [[-Ja, Ia.y0 - 30], [Ja, Ia.y0 + Ia.L1 * Ia.tg - 30], [Ja, Ia.y0 + Ia.L1 * Ia.tg], [-Ja, Ia.y0]], z0: Na - 6, z1: Na + 6, grupo: "pilar" }); });
if (pa) { var Ka; for (Ka = 8; Ka < Ia.L - 4; Ka += pa.s * la.cos) { var La = na.yBaixo(Ia, Ka) + (la.cob + pa.phi / 20) / la.cos; qa.push({ pontos: [[Ka - Ja, La, -Ba / 2 - 8], [Ka - Ja, La, Ba / 2 + 8]], phi: pa.phi, grupo: "base" }); } }
}
var Ma = Aa * la.e + oa;
return { solidos: ra, barras: qa, solo: null, pressao: null, cargas: [{ x: Ca ? Ba / 2 - 2 : 0, y: Ca ? (Aa - 1) * la.e + oa : Ma * 0.5 + oa, z: Ca ? (Aa - 1) * la.p - Aa * la.p / 2 + la.p / 2 : 0, texto: Ca ? "2,5 kN na ponta" : "q = " + d(la.q, 1) + " kN/m²" }], alvoY: Ma / 2, alturaPeca: Ma + 90 };
}
function y(la) {
var ma = [[la.tipo === "degraus" ? "Balanço" : "Vão de cálculo", d(la.L / 100, 2) + " m"], [la.tipo === "degraus" ? "Degrau" : "Laje h / altura útil d", la.tipo === "degraus" ? d(la.p, 0) + " × " + d(la.h, 0) + " cm" : d(la.h, 0) + " / " + d(la.d, 1) + " cm"], ["Momento de cálculo", d(la.M, 2) + (la.tipo === "degraus" ? " kN·m por degrau" : " kN·m/m")], ["Força cortante", d(la.V, 2) + (la.tipo === "degraus" ? " kN" : " kN/m")]];
var na = la.armadura;
if (na) ma.push(["Armadura principal", la.tipo === "degraus" ? na.n + " Ø" + d(na.phi, na.phi % 1 ? 1 : 0) + " em cima, por degrau" : "Ø" + d(na.phi, na.phi % 1 ? 1 : 0) + " c/ " + d(na.s, 1) + " cm (" + d(na.As, 2) + " cm²/m)"]);
if (la.distribuicao) ma.push(["Distribuição", "Ø" + d(la.distribuicao.phi, la.distribuicao.phi % 1 ? 1 : 0) + " c/ " + d(la.distribuicao.s, 1) + " cm"]);
if (la.negativa) ma.push(["Em cima, nos apoios (mínima)", "Ø" + d(la.negativa.phi, la.negativa.phi % 1 ? 1 : 0) + " c/ " + d(la.negativa.s, 1) + " cm"]);
if (la.flecha != null) ma.push(["Flecha total / limite", d(la.flecha, 2) + " / " + d(la.flechaLim, 2) + " cm"]);
if (la.tipo !== "degraus") ma.push(["Reações nos apoios (características)", d(la.Ra, 1) + " e " + d(la.Rb, 1) + " kN/m"]);
return ma;
}
var z = function (la) { return !la.tipo || la.tipo === "longitudinal"; };
var A = {
id: "escada", titulo: "Escada de concreto",
dados: [
{ k: "tipo", rotulo: "Como a escada se apoia", tipo: "sel", opcoes: [["longitudinal", "Laje armada no comprimento (vigas ou patamares)"], ["transversal", "Armada na largura (vigas ou paredes dos lados)"], ["degraus", "Degraus isolados em balanço"]], padrao: "longitudinal", grupo: "Geometria" },
{ k: "e", rotulo: "Espelho", un: "cm", tipo: "num", padrao: "17", grupo: "Geometria" }, { k: "p", rotulo: "Piso", un: "cm", tipo: "num", padrao: "29", grupo: "Geometria" },
{ k: "n", rotulo: "Espelhos do lance", tipo: "num", grupo: "Geometria", se: z },
{ k: "a", rotulo: "Patamar de baixo, até o eixo do apoio", un: "cm", tipo: "num", grupo: "Geometria", se: z, ajuda: "0 = sem patamar" }, { k: "b", rotulo: "Patamar de cima, até o eixo do apoio", un: "cm", tipo: "num", grupo: "Geometria", se: z },
{ k: "largura", rotulo: "Largura da escada (no balanço: até a face do apoio)", un: "cm", tipo: "num", padrao: "100", grupo: "Geometria" },
{ k: "vao", rotulo: "Vão entre eixos dos apoios", un: "cm", tipo: "num", grupo: "Geometria", se: function (la) { return la.tipo === "transversal"; }, ajuda: "vazio = largura" },
{ k: "apoio", rotulo: "Largura do apoio (viga ou parede)", un: "cm", tipo: "num", padrao: "14", grupo: "Geometria", se: function (la) { return la.tipo !== "degraus"; }, ajuda: "as barras entram nele até o cobrimento" },
{ k: "h", rotulo: "Espessura da laje (ou do degrau)", un: "cm", tipo: "num", grupo: "Seção" }, { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "2,5", grupo: "Seção" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: i, padrao: "25", grupo: "Seção" }
],
cargas: [
{ k: "uso", rotulo: "Uso", tipo: "sel", opcoes: [["privativa", "Dentro da unidade (2,5 kN/m²)"], ["comum", "Uso comum (3,0 kN/m²)"]], padrao: "privativa" },
{ k: "rev", rotulo: "Revestimento", un: "kN/m²", tipo: "num", padrao: "1" },
{ k: "mureta", rotulo: "Mureta ou guarda-corpo pesado", un: "kN/m", tipo: "num" }
],
acoesDados: [{ rotulo: "Usar a escada selecionada no 3D", fn: w }],
entrada: function (la) { return { tipo: la.tipo || "longitudinal", e: c(la.e, 0), p: c(la.p, 0), n: c(la.n, 0), a: c(la.a, 0), b: c(la.b, 0), largura: c(la.largura, 0), vao: c(la.vao, 0), apoio: c(la.apoio, 0), h: c(la.h, 0), cob: c(la.cob, 2.5), fck: c(la.fck, 25), uso: la.uso || "privativa", rev: c(la.rev, 1), mureta: c(la.mureta, 0) }; },
calcular: function (la) { return u().calcular(la); },
resumo: function (la) { return g(y(la)); },
detalhe: function (la) {
var ma = v().detalhar(la); if (!ma) return h(y(la));
return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
ma.posicoes.map(function (na) { return "<tr><td>" + f(na.id + " — " + na.nome) + "<small>" + f(na.aco + " · cotas " + na.cotas.join(" + ") + " cm") + "</small></td><td>" + d(na.phi, na.phi % 1 ? 1 : 0) + "</td><td>" + na.qtd + "</td><td>" + d(na.comprimentoCm, 0) + "</td><td>" + d(na.kg, 1) + "</td></tr>"; }).join("") +
'<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + d(ma.tabela.totalKg, 1) + "</b></td></tr></tbody></table>" +
h(ma.quantitativos) + ma.avisos.map(function (na) { return "<p><b>Atenção:</b> " + f(na) + "</p>"; }).join("") + h(y(la));
},
figuras: function (la) { return v().figuras(la); },
cena: x,
memorial: function (la) {
var ma = v().detalhar(la), na = [{ titulo: "Resultados", html: h(y(la)) }];
if (ma && ma.avisos.length) na.push({ titulo: "Atenção na armação", html: ma.avisos.map(function (oa) { return "<p>" + f(oa) + "</p>"; }).join("") });
return { titulo: "Escada de concreto armado", tabela: ma ? ma.tabela : null, secoes: na, figuras: A.figuras(la), quantitativos: ma ? ma.quantitativos : [],
fontes: ["Machado, C. P. Escadas. FDTE/EPUSP/IPT, 1983 (wwwp.feb.unesp.br/pbastos/concreto3/).", "ABNT NBR 6120:2019, Tabela 10.", "ABNT NBR 6118: 13.2.4, 17 e 19."] };
}
};
function B() { return b("ConcReservatorio", "./concreservatorio.js"); }
function C() { return b("ConcReservatorioDesenho", "./concreservatoriodesenho.js"); }
function D(la) {
var ma = b("NativArmadura", "./nativarmadura.js"), na = la.t, oa = la.tf, pa = la.tc, qa = la.a * 100, ra = la.b * 100, sa = la.H * 100, ta = la.hw * 100, ua = la.cob, va = [];
var wa = qa + na, xa = ra + na;
function ya(Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka) { var La = { tipo: "prisma", base: ma.ret(Ca, Da).map(function (Ma) { return [Ma[0] + Ea, Ma[1] + Fa]; }), y0: Ga, y1: Ha, grupo: Ia }; if (Ja) { La.cor = Ja; La.opacidade = Ka; } return La; }
var za = [ya(qa + 2 * na, ra + 2 * na, 0, 0, 0, oa, "concreto"),
ya(qa + 2 * na, na, 0, -(ra + na) / 2, oa, oa + sa, "concreto"), ya(qa + 2 * na, na, 0, (ra + na) / 2, oa, oa + sa, "concreto"),
ya(na, ra, -(qa + na) / 2, 0, oa, oa + sa, "concreto"), ya(na, ra, (qa + na) / 2, 0, oa, oa + sa, "concreto"),
ya(qa - 1, ra - 1, 0, 0, oa + 0.5, oa + ta, "solo", "#4a90d9", 0.22)];
if (pa) za.push(ya(qa + 2 * na, ra + 2 * na, 0, 0, oa + sa, oa + sa + pa, "pilar"));
if (la.tipo === "elevado" && la.apoio === "continuo") {
za.push(ya(qa + 2 * na, na, 0, -(ra + na) / 2, -50, 0, "pilar"), ya(qa + 2 * na, na, 0, (ra + na) / 2, -50, 0, "pilar"), ya(na, ra, -(qa + na) / 2, 0, -50, 0, "pilar"), ya(na, ra, (qa + na) / 2, 0, -50, 0, "pilar"));
} else if (la.tipo === "elevado") [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (Ca) { za.push(ya(25, 25, Ca[0] * (wa / 2), Ca[1] * (xa / 2), -220, 0, "pilar")); });
var Aa = la.tipo === "enterrado" ? { x: qa / 2 + na + 120, z: ra / 2 + na + 120, y: oa + sa + pa + la.terra * 100, prof: oa + sa + pa + la.terra * 100 + 60 } : null;
la.elementos.forEach(function (Ca) {
if (Ca.tipo !== "parede") return;
var Da = Ca.lado === "a" ? wa : xa, Ea = Ca.lado === "a" ? xa / 2 : wa / 2;
[-1, 1].forEach(function (Fa) {
Ca.faces.forEach(function (Ma, Na) {
if (!Ma.arm) return;
var Oa = Na === 0 || Na === 2, Pa = Na < 2, Qa = Ea + (Oa ? -1 : 1) * (na / 2 - Ma.eixo), Ra = Ma.arm.phi, Sa, Ta;
function Ua(Va, Wa) { return Ca.lado === "a" ? [Va, Wa, Fa * Qa] : [Fa * Qa, Wa, Va]; }
if (Pa) for (Ta = oa + ua; Ta <= oa + sa - ua; Ta += Ma.arm.s) va.push({ pontos: [Ua(-Da / 2 + ua, Ta), Ua(Da / 2 - ua, Ta)], phi: Ra, grupo: "base" });
else for (Sa = -Da / 2 + ua; Sa <= Da / 2 - ua; Sa += Ma.arm.s) va.push({ pontos: [Ua(Sa, ua), Ua(Sa, oa + sa - ua)], phi: Ra, grupo: "pilar" });
});
if (Ca.vp) for (var Ga = 0; Ga < Ca.vp.arm.n; Ga++) {
var Ha = Ga % 2 ? 1 : -1, Ia = Math.floor(Ga / 2), Ja = Ca.vp.arm.n / 2, Ka = oa + 4 + Ia * Math.max(5, Ca.vp.faixa * 100 / Ja), La = Ea + Ha * Math.max(0, na / 2 - ua - 3 - Ca.vp.arm.phi / 20);
va.push({ pontos: (Ca.lado === "a" ? [[-Da / 2, Ka, Fa * La], [Da / 2, Ka, Fa * La]] : [[Fa * La, Ka, -Da / 2], [Fa * La, Ka, Da / 2]]), phi: Ca.vp.arm.phi, grupo: "base" });
}
});
});
var Ba = la.elementos.filter(function (Ca) { return Ca.tipo === "fundo"; })[0];
if (Ba) Ba.faces.forEach(function (Ca, Da) {
if (!Ca.arm) return;
var Ea = Da === 0 || Da === 2, Fa = Da < 2, Ga = Ea ? oa - Ca.eixo : Ca.eixo, Ha, Ia = Fa ? qa / 2 + na - ua : ra / 2 + na - ua, Ja = Fa ? ra / 2 : qa / 2;
for (Ha = -Ja; Ha <= Ja; Ha += Ca.arm.s) va.push({ pontos: Fa ? [[-Ia, Ga, Ha], [Ia, Ga, Ha]] : [[Ha, Ga, -Ia], [Ha, Ga, Ia]], phi: Ca.arm.phi, grupo: "base" });
});
return { solidos: za, barras: va, solo: Aa, pressao: null, cargas: [{ x: 0, y: oa + ta, z: 0, texto: d(la.volume * 1000, 0) + " litros" }], alvoY: (oa + sa) / 2, alturaPeca: oa + sa + pa };
}
function E(la) {
var ma = [["Volume de água", d(la.volume * 1000, 0) + " litros"], ["Peso do concreto / da água", d(la.peso, 0) + " / " + d(la.agua, 0) + " kN"], ["Maior abertura de fissura / limite", d(la.wkMax, 3) + " / " + d(la.wkLim, 2) + " mm"]];
if (la.tipo === "elevado") ma.push(["Apoio", la.apoio === "continuo" ? "viga ou parede sob todo o contorno" : "pilares nos quatro cantos (" + d((la.peso + la.agua) / 4, 0) + " kN cada)"]);
la.elementos.forEach(function (na) { if (na.vp) ma.push(["Tirante no pé: " + na.nome.toLowerCase(), na.vp.arm.n + " Ø" + d(na.vp.arm.phi, na.vp.arm.phi % 1 ? 1 : 0) + " (metade em cada face, nos " + d(na.vp.faixa * 100, 0) + " cm de baixo)"]); });
if (la.empuxo != null) ma.push(["Subpressão com o reservatório vazio", d(la.empuxo, 0) + " kN"]);
return ma;
}
function F(la) {
var ma = [];
la.elementos.forEach(function (na) { na.faces.forEach(function (oa) {
ma.push("<tr><td>" + f(na.nome) + "</td><td>" + f(oa.face) + "</td><td>" + d(oa.M, 2) + "</td><td>" + d(oa.N, 1) + "</td><td>" + (oa.As == null ? "-" : d(oa.As, 2)) + "</td><td>" + (oa.arm ? "Ø" + d(oa.arm.phi, oa.arm.phi % 1 ? 1 : 0) + " c/ " + d(oa.arm.s, 1) : "não atende") + "</td><td>" + (oa.wk == null ? "-" : d(oa.wk, 3)) + "</td></tr>");
}); });
return '<table class="nc-tab"><thead><tr><th>Peça</th><th>Barras</th><th>M (kN·m/m)</th><th>Tração (kN/m)</th><th>As (cm²/m)</th><th>Adotado (cm)</th><th>wk (mm)</th></tr></thead><tbody>' + ma.join("") + "</tbody></table>";
}
var G = function (la) { return la.tipo === "enterrado"; }, H = function (la) { return la.tipo === "enterrado" || la.tipo === "apoiado"; };
var I = {
id: "reservatorio", titulo: "Reservatório de concreto",
dados: [
{ k: "tipo", rotulo: "Onde fica", tipo: "sel", opcoes: [["elevado", "Elevado"], ["apoiado", "Apoiado no chão"], ["enterrado", "Enterrado ou semienterrado"]], padrao: "elevado", grupo: "Geometria interna" },
{ k: "apoio", rotulo: "Apoio do elevado", tipo: "sel", opcoes: [["cantos", "Pilares nos quatro cantos"], ["continuo", "Viga ou parede sob todo o contorno"]], padrao: "cantos", grupo: "Geometria interna", se: function (la) { return !la.tipo || la.tipo === "elevado"; } },
{ k: "a", rotulo: "Comprimento", un: "m", tipo: "num", grupo: "Geometria interna" }, { k: "b", rotulo: "Largura", un: "m", tipo: "num", grupo: "Geometria interna" },
{ k: "H", rotulo: "Altura", un: "m", tipo: "num", grupo: "Geometria interna" }, { k: "hw", rotulo: "Lâmina d'água máxima", un: "m", tipo: "num", grupo: "Geometria interna" },
{ k: "t", rotulo: "Espessura das paredes", un: "cm", tipo: "num", padrao: "15", grupo: "Seção" }, { k: "tf", rotulo: "Espessura do fundo", un: "cm", tipo: "num", padrao: "15", grupo: "Seção" },
{ k: "tc", rotulo: "Espessura da tampa", un: "cm", tipo: "num", padrao: "8", grupo: "Seção", ajuda: "0 = sem tampa" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "3", grupo: "Seção" }, { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: i, padrao: "30", grupo: "Seção" },
{ k: "wk", rotulo: "Abertura de fissura admitida", un: "mm", tipo: "num", grupo: "Seção", ajuda: "vazio = 0,2" }
],
cargas: [
{ k: "gs", rotulo: "Peso específico do solo", un: "kN/m³", tipo: "num", padrao: "18", se: G }, { k: "phi", rotulo: "Ângulo de atrito do solo", un: "°", tipo: "num", padrao: "30", se: G },
{ k: "qs", rotulo: "Sobrecarga no terreno ou na tampa", un: "kN/m²", tipo: "num", se: G }, { k: "terra", rotulo: "Terra sobre a tampa", un: "m", tipo: "num", se: G },
{ k: "na", rotulo: "Lençol freático: profundidade a partir do terreno", un: "m", tipo: "num", se: H, ajuda: "vazio = sem água no terreno" }
],
entrada: function (la) { return { tipo: la.tipo || "elevado", apoio: !la.tipo || la.tipo === "elevado" ? la.apoio || "cantos" : null, a: c(la.a, 0), b: c(la.b, 0), H: c(la.H, 0), hw: c(la.hw, 0), t: c(la.t, 15), tf: c(la.tf, 15), tc: c(la.tc, 8), cob: c(la.cob, 3), fck: c(la.fck, 30), wk: c(la.wk, null), gs: c(la.gs, 18), phi: c(la.phi, 30), qs: c(la.qs, 0), terra: la.tipo === "enterrado" ? c(la.terra, 0) : 0, na: la.tipo === "elevado" || !la.tipo ? null : c(la.na, null) }; },
calcular: function (la) { return B().calcular(la); },
resumo: function (la) { return g(E(la)); },
detalhe: F,
figuras: function (la) { return C().figuras(la); },
cena: D,
memorial: function (la) {
return { titulo: "Reservatório de concreto armado", tabela: null, secoes: [{ titulo: "Resultados", html: h(E(la)) }, { titulo: "Armaduras por peça e face", html: F(la) }], figuras: I.figuras(la), quantitativos: [],
fontes: ["Placas por elementos finitos (conferidas com Timoshenko, Plates and Shells).", "ABNT NBR 6118: 17.3.3 (fissuração), 19.4.1 e 22.4.", "Empuxo de terra em repouso, K0 = 1 − sen φ (Jaky).", "Viga-parede: braço de alavanca do CEB."] };
}
};
function J() { return b("ConcGamaZ", "./concgamaz.js"); }
function K() { var la = a.ConcUI, ma = la && la.ultimoCalculo ? la.ultimoCalculo() : null; return ma && ma.motor ? ma.motor.an : null; }
function L(la) { return String(la || "").split(";").map(function (ma) { var na = ma.split("|"); return na.length === 3 ? { nome: na[0].trim(), M1: c(na[1], NaN), dM: c(na[2], NaN) } : null; }).filter(function (ma) { return ma && isFinite(ma.M1) && isFinite(ma.dM); }); }
function M() {
var la = K();
if (!la || !la.gammaZ || !la.gammaZ.length) return { erro: la ? "O último cálculo não tem γz: informe o vento e calcule a estrutura de novo." : "Calcule a estrutura primeiro (Estrutura → Calcular estrutura)." };
var ma = la.modelo && la.modelo.niveis ? la.modelo.niveis : [], na = la.modelo && la.modelo.ymin != null ? la.modelo.ymin : 0;
return { valores: { modo: "calculo", andares: String(ma.length || ""), cotas: ma.map(function (oa) { return e(oa.y - na); }).join(" "),
combos: la.gammaZ.map(function (oa) { return String(oa.nome).replace(/[|;]/g, " ") + "|" + e(oa.M1) + "|" + e(oa.dM); }).join("; ") }, msg: la.gammaZ.length + " combinação(ões) com vento ou desaprumo trazidas do cálculo." };
}
function N(la) {
var ma = la.niveis.length ? la.niveis.map(function (ya) { return ya.z * 100; }) : (la.cotas.length ? la.cotas.map(function (ya) { return ya * 100; }) : []), na;
if (!ma.length) for (na = 1; na <= (la.andares || 4); na++) ma.push(na * 300);
ma = ma.filter(function (ya) { return ya > 0; });
var oa = 600, pa = 400, qa = ma[ma.length - 1], ra = 0, sa = [], ta = [];
la.niveis.forEach(function (ya) { ra = Math.max(ra, Math.abs(ya.u)); });
var ua = ra > 0 ? 0.12 * qa / ra : 0;
function va(ya, za, Aa, Ba, Ca, Da, Ea) { var Fa = ya - Aa / 2, Ga = ya + Aa / 2, Ha = za - Ba / 2, Ia = za + Ba / 2; return { tipo: "prisma", base: [[Fa, Ha], [Ga, Ha], [Ga, Ia], [Fa, Ia]], y0: Ca, y1: Da, grupo: Ea }; }
var wa = 0, xa = 0;
ma.forEach(function (ya, za) {
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (Ca) { sa.push(va(Ca[0] * (oa / 2 - 15), Ca[1] * (pa / 2 - 15), 20, 20, wa, ya - 12, "pilar")); });
sa.push(va(0, 0, oa, pa, ya - 12, ya, "concreto"));
var Aa = la.niveis[za];
if (Aa) {
var Ba = Aa.u * ua;
[-1, 1].forEach(function (Ca) { sa.push({ tipo: "perfil", pontos: [[Ca * (oa / 2 - 15) + xa - 4, wa], [Ca * (oa / 2 - 15) + xa + 4, wa], [Ca * (oa / 2 - 15) + Ba + 4, ya], [Ca * (oa / 2 - 15) + Ba - 4, ya]], z0: pa / 2 - 4, z1: pa / 2 + 4, grupo: "concreto", cor: "#c0392b" }); });
ta.push({ x: -oa / 2 - 110, y: ya, z: pa / 2, texto: d(Aa.F, 1) + " kN · " + d(Aa.u, 1) + " mm" });
xa = Ba;
}
wa = ya;
});
ta.push({ x: 0, y: qa + 90, z: 0, texto: "γz = " + (isFinite(la.gammaZ) ? d(la.gammaZ, 3) : "∞") });
return { solidos: sa, barras: [], solo: null, pressao: null, cargas: [], rotulos: ta, alvoY: qa / 2, alturaPeca: qa + 120 };
}
function O(la) {
var ma = la.combinacoes, na = Math.max(1.4, Math.min(2, la.gammaZ * 1.05)), oa = function (ra) { return 190 + (Math.min(ra, na) - 1) / (na - 1) * 340; }, pa = 30 + ma.length * 24 + 30, qa = "";
ma.forEach(function (ra, sa) {
var ta = 24 + sa * 24, ua = ra.gammaZ <= la.limites.fix ? "#1b4f8a" : ra.gammaZ <= la.limites.teto ? "#e67e22" : "#c0392b";
qa += '<text x="10" y="' + (ta + 13) + '" font-family="Arial" font-size="11" fill="#1d2733">' + f(String(ra.nome).slice(0, 30)) + '</text><rect x="190" y="' + ta + '" width="' + (oa(ra.gammaZ) - 190).toFixed(1) + '" height="16" fill="' + ua + '"/><text x="' + (oa(ra.gammaZ) + 5).toFixed(1) + '" y="' + (ta + 13) + '" font-family="Arial" font-size="11" fill="#1d2733">' + (isFinite(ra.gammaZ) ? d(ra.gammaZ, 3) : "∞") + "</text>";
});
[la.limites.fix, la.limites.teto].forEach(function (ra) { qa += '<line x1="' + oa(ra).toFixed(1) + '" y1="16" x2="' + oa(ra).toFixed(1) + '" y2="' + (pa - 24) + '" stroke="#1d2733" stroke-dasharray="4 3"/><text x="' + oa(ra).toFixed(1) + '" y="' + (pa - 8) + '" text-anchor="middle" font-family="Arial" font-size="11" fill="#1d2733">' + d(ra, 1) + "</text>"; });
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ' + pa + '" width="600" height="' + pa + '" role="img" aria-label="γz por combinação" style="max-width:100%;height:auto;background:#fff">' + qa + "</svg>";
}
function P(la) {
var ma = la.pior, na = [["γz (pior combinação)", isFinite(la.gammaZ) ? d(la.gammaZ, 3) : "instável"], ["Classificação", la.classe === "fixos" ? "nós fixos" : la.classe === "moveis" ? "nós móveis, processo aproximado" : "nós móveis, fora do processo aproximado"], ["M1 (tombamento das forças horizontais)", d(ma.M1, 1) + " kN·m"], ["ΔM (acréscimo das cargas verticais)", d(ma.dM, 1) + " kN·m"]];
if (la.classe === "moveis") na.push(["Multiplicador dos esforços horizontais (0,95·γz)", d(la.multiplicador, 3)]);
if (la.classe === "moveis" && la.niveis.length) na.push(["Forças horizontais majoradas, de baixo para cima", la.niveis.map(function (oa) { return d(oa.F * la.multiplicador, 1); }).join(" · ") + " kN"]);
return na;
}
var Q = function (la) { return la.modo !== "calculo"; }, R = function (la) { return la.modo === "calculo"; };
var S = {
id: "gamaz", titulo: "Estabilidade global (γz)",
dados: [
{ k: "modo", rotulo: "De onde vêm os valores", tipo: "sel", opcoes: [["tabela", "Informo por pavimento"], ["calculo", "Do cálculo da estrutura"]], padrao: "tabela", grupo: "Origem" },
{ k: "niveis", rotulo: "Um pavimento por linha, separados por ; — cota (m), força horizontal (kN), carga vertical (kN), deslocamento (mm)", tipo: "txt", grupo: "Pavimentos", se: Q, ph: "3 10 800 2,1; 6 12 800 5; 9 14 800 7,8; 12 8 600 10" },
{ k: "combos", rotulo: "Combinações (nome | M1 | ΔM, em kN·m)", tipo: "txt", grupo: "Pavimentos", se: R }, { k: "andares", rotulo: "Andares", tipo: "num", grupo: "Pavimentos", se: R }, { k: "cotas", rotulo: "Cotas dos níveis (m)", tipo: "txt", grupo: "Pavimentos", se: R }
],
cargas: [],
acoesDados: [{ rotulo: "Puxar do cálculo da estrutura", fn: M }],
entrada: function (la) { return la.modo === "calculo" ? { modo: "calculo", combinacoes: L(la.combos), andares: c(la.andares, 0), cotas: String(la.cotas || "").split(/\s+/).map(function (ma) { return c(ma, NaN); }).filter(isFinite) } : { modo: "tabela", niveis: String(la.niveis || "") }; },
calcular: function (la) { return J().calcular(la); },
resumo: function (la) { return g(P(la)); },
detalhe: function (la) { return h(P(la)); },
figuras: function (la) { return [{ titulo: "γz por combinação, com os limites de 1,1 e 1,3", svg: O(la) }]; },
cena: N,
legenda3d: function (la) { return la.niveis.length ? '<p class="nc-vazio">Esquema: em vermelho, a posição deslocada, com o deslocamento bastante ampliado.</p>' : '<p class="nc-vazio">Esquema dos pavimentos. O cálculo não guarda o deslocamento de cada nível.</p>'; },
memorial: function (la) {
return { titulo: "Estabilidade global (γz)", tabela: null, secoes: [{ titulo: "Resultados", html: h(P(la)) }], figuras: S.figuras(la), quantitativos: [], fontes: ["ABNT NBR 6118: 15.5.3, 15.7.2 e 15.7.3."] };
}
};
function T() { return b("ConcConsolo", "./concconsolo.js"); }
var U = function (la) { return la.tipo !== "gerber"; }, V = function (la) { return la.tipo === "gerber"; };
function W() {
var la = j(), ma = k(), na = b("FundPonte", "./fundponte.js");
var oa = la && ma ? na.pilaresDoModelo(la).filter(function (pa) { return pa.id === ma; })[0] : null;
if (!oa) return { erro: "Selecione no 3D um pilar (uma peça só)." };
return { valores: { hp: e(oa.apCm), b: e(oa.bpCm) }, msg: "Pilar " + oa.marca + ": lado na direção do consolo " + e(oa.apCm) + " cm, largura " + e(oa.bpCm) + " cm. Troque se o consolo sai pelo outro lado." };
}
function X(la) {
var ma = b("NativArmadura", "./nativarmadura.js"), na = la.geo, oa = la.tipo === "gerber", pa = [], qa = [];
var ra = oa ? Math.max(na.hv, na.lc * 1.5) : 0, sa = oa ? (na.lc - ra) / 2 : (na.lc - na.hp) / 2;
var ta = function (wa) { return [wa[0] - sa, wa[1], wa[2]]; }, ua = na.b;
if (oa) {
pa.push({ tipo: "perfil", pontos: [[-ra - sa, 0], [-sa, 0], [-sa, na.yBase], [na.lc - sa, na.yBase], [na.lc - sa, na.hv], [-ra - sa, na.hv]], z0: -ua / 2, z1: ua / 2, grupo: "concreto" });
pa.push({ tipo: "perfil", pontos: [[na.a - na.lp / 2 - sa, na.yBase - 3], [na.a + na.lp / 2 - sa, na.yBase - 3], [na.a + na.lp / 2 - sa, na.yBase], [na.a - na.lp / 2 - sa, na.yBase]], z0: -na.bp / 2, z1: na.bp / 2, grupo: "pilar", cor: "#4a4f57" });
} else {
pa.push({ tipo: "prisma", base: ma.ret(na.hp, ua).map(function (wa) { return [wa[0] - na.hp / 2 - sa, wa[1]]; }), y0: -50, y1: na.h + 50, grupo: "pilar" });
pa.push({ tipo: "perfil", pontos: [[-sa, 0], [na.lc - sa, na.h - na.he], [na.lc - sa, na.h], [-sa, na.h]], z0: -ua / 2, z1: ua / 2, grupo: "concreto" });
pa.push({ tipo: "perfil", pontos: [[na.a - na.lp / 2 - sa, na.h], [na.a + na.lp / 2 - sa, na.h], [na.a + na.lp / 2 - sa, na.h + 2], [na.a - na.lp / 2 - sa, na.h + 2]], z0: -na.bp / 2, z1: na.bp / 2, grupo: "concreto", cor: "#4a4f57" });
}
la.detalhe.posicoes.forEach(function (wa) {
var xa = wa.id === "N1" ? "base" : "pilar";
if (wa.id === "N2") { la.costuraLinhas.forEach(function (ya) { var za = wa.pontos; qa.push({ pontos: [ta([za[0][0], ya.y, za[0][2]]), ta([ya.xf, ya.y, za[1][2]]), ta([ya.xf, ya.y, za[2][2]]), ta([za[3][0], ya.y, za[3][2]])], phi: wa.phi, grupo: xa }); }); return; }
if (wa.id === "N3") { la.estribos.linhas.forEach(function (ya) { qa.push({ pontos: ya.map(ta), phi: wa.phi, grupo: xa }); }); return; }
wa.copias.forEach(function (ya) { qa.push({ pontos: wa.pontos.map(function (za) { return ta([za[0] + ya[0], za[1] + ya[1], za[2] + ya[2]]); }), phi: wa.phi, grupo: xa }); });
});
var va = [{ x: na.a - sa, y: oa ? na.yBase - 3 : na.h + 2, z: 0, texto: "V = " + d(la.Vk, 0) + " kN", dir: [0, oa ? 1 : -1, 0] }];
if (la.Hk > 0) va.push({ x: na.a - sa, y: oa ? na.yBase : na.h + 2, z: 0, texto: "H = " + d(la.Hk, 0) + " kN", dir: [1, 0, 0] });
return { solidos: pa, barras: qa, solo: null, pressao: null, cargas: va, alvoY: oa ? na.hv / 2 : na.h / 2, alturaPeca: (oa ? na.hv : na.h) + 80 };
}
function Y(la) {
var ma = la.geo, na = la.tirante, oa = function (qa) { return d(qa, qa % 1 ? 1 : 0); };
var pa = [["Peça", la.tipo === "gerber" ? "dente Gerber" : "consolo"], ["a / d (a/d)", d(ma.aCalc, 1) + " / " + d(ma.d, 1) + " cm (" + d(la.ad, 2) + ")"], ["Vd / Hd (de cálculo)", d(la.Vd, 0) + " / " + d(la.Hd, 0) + " kN"],
["Tirante", na.n + " pernas Ø" + oa(na.phi) + " (" + Math.round(na.n / 2) + " laços) · precisa de " + d(na.As, 2) + " cm²"]];
if (na.As9062 != null) pa.push(["Tirante por norma", "NBR 9062: " + d(na.As9062, 2) + " cm² · NBR 6118: " + (na.As6118 == null ? "biela não fecha" : d(na.As6118, 2) + " cm²")]);
if (na.sigma != null) pa.push(["Biela no nó do apoio", d(na.sigma, 2) + " MPa, a " + d(na.teta, 0) + "°"]);
pa.push(["Costura", la.costura.n + " U horizontais Ø" + oa(la.costura.phi) + " em " + d(la.costura.faixa, 1) + " cm junto ao tirante (" + d(la.costura.As, 2) + " cm²)"], ["Estribos verticais", la.estribos.n + " fechados Ø6,3"]);
if (la.suspensao) pa.push(["Suspensão", la.suspensao.n + " estribos Ø" + oa(la.suspensao.phi) + " nos primeiros " + d(la.suspensao.zona, 0) + " cm (" + d(la.suspensao.As, 2) + " cm²)"]);
pa.push(["Ancoragem reta do tirante (má aderência)", d(na.lb, 0) + " cm"]);
return pa;
}
var Z = {
id: "consolo", titulo: "Consolo e dente Gerber",
dados: [
{ k: "tipo", rotulo: "Peça", tipo: "sel", opcoes: [["consolo", "Consolo no pilar"], ["gerber", "Dente Gerber na ponta da viga"]], padrao: "consolo", grupo: "Geometria" },
{ k: "a", rotulo: "Da face até o centro do apoio (a)", un: "cm", tipo: "num", grupo: "Geometria" },
{ k: "b", rotulo: "Largura", un: "cm", tipo: "num", grupo: "Geometria" },
{ k: "h", rotulo: "Altura na face (consolo) ou do dente", un: "cm", tipo: "num", grupo: "Geometria" },
{ k: "he", rotulo: "Altura na ponta", un: "cm", tipo: "num", grupo: "Geometria", se: U, ajuda: "vazio = metade" },
{ k: "hv", rotulo: "Altura da viga", un: "cm", tipo: "num", grupo: "Geometria", se: V },
{ k: "hp", rotulo: "Lado do pilar na direção do consolo", un: "cm", tipo: "num", padrao: "30", grupo: "Geometria", se: U },
{ k: "lp", rotulo: "Placa de apoio: comprimento", un: "cm", tipo: "num", grupo: "Apoio" }, { k: "bp", rotulo: "Placa de apoio: largura", un: "cm", tipo: "num", grupo: "Apoio", ajuda: "vazio = a largura" },
{ k: "interface", rotulo: "Se muito curto: como é a ligação", tipo: "sel", opcoes: [["monolitico", "Moldado junto"], ["rugosa", "Junta rugosa"], ["lisa", "Junta lisa"]], padrao: "monolitico", grupo: "Apoio", se: U },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: i, padrao: "30", grupo: "Materiais" },
{ k: "phi", rotulo: "Bitola do tirante", un: "mm", tipo: "sel", opcoes: [["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"]], padrao: "12.5", grupo: "Materiais" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "3", grupo: "Materiais" },
{ k: "gn", rotulo: "Coeficiente γn da ligação", tipo: "num", padrao: "1", grupo: "Materiais", ajuda: "a NBR 9062 pode exigir mais que 1 em ligação de pré-moldado (a conferir)" }
],
cargas: [
{ k: "V", rotulo: "Reação vertical no apoio (característica)", un: "kN", tipo: "num" },
{ k: "H", rotulo: "Força horizontal no apoio (característica)", un: "kN", tipo: "num", ajuda: "vazio = 0,16·V (aparelho de elastômero; confira o seu apoio)" }
],
acoesDados: [{ rotulo: "Usar o pilar selecionado no 3D", fn: W }],
entrada: function (la) { return { tipo: la.tipo === "gerber" ? "gerber" : "consolo", V: c(la.V, 0), H: la.H == null || la.H === "" ? null : c(la.H, 0), a: c(la.a, 0), b: c(la.b, 0), h: c(la.h, 0), he: c(la.he, 0), hv: c(la.hv, 0), hp: c(la.hp, 30), lp: c(la.lp, 0), bp: c(la.bp, 0), "interface": la["interface"] || "monolitico", fck: c(la.fck, 30), phi: c(la.phi, 12.5), cob: c(la.cob, 3), gn: c(la.gn, 1) }; },
calcular: function (la) { return T().calcular(la); },
resumo: function (la) { var ma = Y(la); ma.push(["Concreto", d(la.quantitativos.concretoM3, 3) + " m³"], ["Aço", d(la.quantitativos.acoKg, 1) + " kg"]); return g(ma); },
detalhe: function (la) {
var ma = la.detalhe.tabela;
return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
ma.linhas.map(function (na) { return "<tr><td>" + f(na.id + " — " + na.nome) + "<small>" + f(na.aco) + "</small></td><td>" + d(na.phi, 1) + "</td><td>" + na.qtd + "</td><td>" + d(na.comprimentoCm, 0) + "</td><td>" + d(na.kg, 1) + "</td></tr>"; }).join("") +
'<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + d(ma.totalKg, 1) + "</b></td></tr></tbody></table>";
},
figuras: function (la) { return b("ConcConsoloDesenho", "./concconsolodesenho.js").figuras(la); },
cena: X,
memorial: function (la) {
var ma = la.tipo === "gerber" ? "Dente Gerber" : "Consolo curto";
return { titulo: ma, tabela: la.detalhe.tabela, secoes: [{ titulo: "Resultados", html: h(Y(la)) }], figuras: Z.figuras(la),
quantitativos: [["Concreto", d(la.quantitativos.concretoM3, 3) + " m³"], ["Aço (sem perdas)", d(la.quantitativos.acoKg, 1) + " kg"]],
fontes: ["ABNT NBR 9062:2017 e NBR 6118, conferidas pela publicação do CBPE 2025 (abpe.org.br, trabalhoscbpe2025, ID_035).", "NBR 9062:2006, atrito-cisalhamento, como reproduzida em monografia da UNESP (repositorio.unesp.br) — a conferir.", "Texto das normas não lido; itens a conferir estão marcados."] };
}
};
function _() { return b("ConcProtendido", "./concprotendido.js"); }
var $ = function (la) { return la.tipo !== "laje"; }, aa = function (la) { return la.tipo !== "laje" && (la.forma === "T" || la.forma === "I"); }, ba = function (la) { return la.tipo !== "laje" && la.forma === "I"; };
var ca = function (la) { return !la.sistema || la.sistema === "pre"; }, da = function (la) { return la.sistema === "pos" || la.sistema === "engraxada"; };
function ea(la) {
var ma = la.secao, na = la.L * 100, oa = na / 2, pa = [], qa = [], ra = la.tipo === "laje" ? 100 : ma.faixas[ma.faixas.length - 1].b;
ma.faixas.forEach(function (Ea) { var Fa = ma.h - Ea.y1, Ga = ma.h - Ea.y0; pa.push({ tipo: "perfil", pontos: [[-oa, Fa], [oa, Fa], [oa, Ga], [-oa, Ga]], z0: -Ea.b / 2, z1: Ea.b / 2, grupo: "concreto" }); });
var sa = a.ConcProtendido.posicoes(la, la.ycg), ta, ua;
for (ta = 0; ta < sa.cordoalhas.length; ta++) {
var va = sa.cordoalhas[ta], wa = [];
for (ua = 0; ua <= 20; ua++) { var xa = la.L * ua / 20, ya = la.sistema === "pre" ? la.ep : la.ep * 4 * xa * (la.L - xa) / (la.L * la.L); wa.push([xa * 100 - oa, ma.yb - ya + (va.y - la.ycg), va.z]); }
qa.push({ pontos: wa, phi: la.cord === "15.2" ? 15.2 : (la.cord === "9.5" ? 9.5 : 12.7), grupo: "base" });
}
function za(Ea, Fa, Ga) { if (!Ea) return; var Ha = Ea.n || Math.max(2, Math.floor(Ga / Ea.s)), Ia = Ga - 2 * la.cob - 2, Ja; for (Ja = 0; Ja < Ha; Ja++) { var Ka = Ha === 1 ? 0 : -Ia / 2 + Ia * Ja / (Ha - 1); qa.push({ pontos: [[-oa + 3, Fa, Ka], [oa - 3, Fa, Ka]], phi: Ea.phi, grupo: "pilar" }); } }
za(la.barrasInf, la.cob + 1, ra); za(la.barrasSup, ma.h - la.cob - 1, la.tipo === "laje" ? 100 : ma.faixas[0].b);
var Aa = la.cisalhamento.estribo;
if (Aa) { var Ba = ma.bw / 2 - la.cob, Ca = Math.max(Aa.s, na / 150); for (var Da = 5; Da <= na - 5; Da += Ca) qa.push({ pontos: [[Da - oa, la.cob, -Ba], [Da - oa, ma.h - la.cob, -Ba], [Da - oa, ma.h - la.cob, Ba], [Da - oa, la.cob, Ba], [Da - oa, la.cob, -Ba]], phi: Aa.phi, grupo: "pilar" }); }
return { solidos: pa, barras: qa, solo: null, pressao: null, cargas: [{ x: 0, y: ma.h, z: 0, texto: "g + q" }], alvoY: ma.h / 2, alturaPeca: ma.h + 80 };
}
function fa(la) {
var ma = la.forcas, na = la.flexao, oa = la.cisalhamento, pa = la.servico;
var qa = [["Peça", (la.tipo === "laje" ? "faixa de 1 m de laje, h = " + d(la.secao.h, 0) : "viga " + (la.forma === "ret" ? "retangular" : la.forma) + ", h = " + d(la.secao.h, 0)) + " cm, vão " + d(la.L, 2) + " m"],
["Cordoalhas", la.n + " CP-190 RB " + d(Number(la.cord), 1) + " (" + d(la.Ap, 2) + " cm²)" + (la.automatico ? " — a menor quantidade que passa" : "") + ", centro a " + d(la.ycg, 1) + " cm da base"],
["Força: no macaco / após as imediatas / final", d(ma.Pi, 0) + " / " + d(ma.P0, 0) + " / " + d(ma.Pinf, 0) + " kN"],
["Tensão: estiramento / final", d(ma.spi, 0) + " / " + d(ma.sigmaInf, 0) + " MPa"],
["Perdas no meio do vão", la.perdas.map(function (ra) { return ra.nome + " " + d(ra.pct, 1) + " %"; }).join("; ")],
["Alongamento previsto no estiramento", d(ma.alongamento, 0) + " mm"]];
la.ato.forEach(function (ra) { qa.push(["Tensões no ato, " + ra.onde + " (topo / base; + é tração)", d(ra.topo, 2) + " / " + d(ra.base, 2) + " MPa"]); });
[["qp", "quase permanente"], ["freq", "frequente"], ["rara", "rara"]].forEach(function (ra) { qa.push(["Serviço, " + ra[1] + " (topo / base; + é tração)", d(pa[ra[0]].t, 2) + " / " + d(pa[ra[0]].b, 2) + " MPa"]); });
qa.push(["Momento: de cálculo / resistente", d(na.MSd, 0) + " / " + d(na.MRd, 0) + " kN·m (x/d " + d(na.xd, 2) + ")"]);
qa.push(["Cortante: VSd (a d/2 do apoio) / Vc / VRd2", d(oa.VSd, 0) + " / " + d(oa.Vc, 0) + " / " + d(oa.VRd2, 0) + " kN"]);
qa.push(["Estribos", oa.estribo ? "Ø" + d(oa.estribo.phi, oa.estribo.phi % 1 ? 1 : 0) + " c/ " + oa.estribo.s + " cm, 2 ramos" : "dispensados na laje (conferir a verificação)"]);
qa.push(["Armadura comum", (la.barrasInf ? "embaixo " + la.barrasInf.texto : "embaixo: nenhuma") + " · " + (la.barrasSup ? "em cima " + la.barrasSup.texto : "em cima: nenhuma")]);
qa.push(["Flecha na protensão / final", [la.flecha.inicial, la.flecha.final].map(function (ra) { return (ra < 0 ? "contraflecha " : "flecha ") + d(Math.abs(ra), 1) + " cm"; }).join(" / ")]);
return qa;
}
function ga(la) {
return '<table class="nc-tab"><thead><tr><th>x (m)</th><th>Altura do cabo (cm)</th></tr></thead><tbody>' + la.tracado.map(function (ma) { return "<tr><td>" + d(ma.x, 2) + "</td><td>" + d(ma.y, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
}
var ha = {
id: "protendido", titulo: "Viga e laje protendidas",
dados: [
{ k: "tipo", rotulo: "Peça", tipo: "sel", opcoes: [["viga", "Viga biapoiada"], ["laje", "Faixa de 1 m de laje biapoiada"]], padrao: "viga", grupo: "Peça", ajuda: "só biapoiada: não faz viga contínua, laje lisa, punção nem fretagem das ancoragens" },
{ k: "sistema", rotulo: "Protensão", tipo: "sel", opcoes: [["pre", "Pré-tração (pista)"], ["pos", "Pós-tração com aderência"], ["engraxada", "Cordoalha engraxada"]], padrao: "pre", grupo: "Peça" },
{ k: "L", rotulo: "Vão", un: "m", tipo: "num", grupo: "Peça" },
{ k: "forma", rotulo: "Seção", tipo: "sel", opcoes: [["ret", "Retangular"], ["T", "T"], ["I", "I"]], padrao: "ret", grupo: "Seção", se: $ },
{ k: "bw", rotulo: "Largura da alma", un: "cm", tipo: "num", grupo: "Seção", se: $ },
{ k: "h", rotulo: "Altura total (ou espessura da laje)", un: "cm", tipo: "num", grupo: "Seção" },
{ k: "bf", rotulo: "Largura da mesa de cima", un: "cm", tipo: "num", grupo: "Seção", se: aa }, { k: "hf", rotulo: "Espessura da mesa de cima", un: "cm", tipo: "num", grupo: "Seção", se: aa },
{ k: "bi", rotulo: "Largura da mesa de baixo", un: "cm", tipo: "num", grupo: "Seção", se: ba }, { k: "hi", rotulo: "Espessura da mesa de baixo", un: "cm", tipo: "num", grupo: "Seção", se: ba },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: i, padrao: "40", grupo: "Concreto" },
{ k: "fckj", rotulo: "Resistência no dia da protensão (fckj)", un: "MPa", tipo: "num", grupo: "Concreto", ajuda: "vazio = 75 % do fck" },
{ k: "aE", rotulo: "Brita", tipo: "sel", opcoes: [["1.2", "Basalto ou diabásio"], ["1", "Granito ou gnaisse"], ["0.9", "Calcário"], ["0.7", "Arenito"]], padrao: "1", grupo: "Concreto" },
{ k: "caa", rotulo: "Agressividade do ambiente", tipo: "sel", opcoes: [["1", "I (rural)"], ["2", "II (urbano)"], ["3", "III (marinho, industrial)"], ["4", "IV"]], padrao: "2", grupo: "Concreto" },
{ k: "prefab", rotulo: "Peça de fábrica (γc 1,3)", tipo: "sel", opcoes: [["nao", "Não"], ["sim", "Sim"]], padrao: "nao", grupo: "Concreto" },
{ k: "cord", rotulo: "Cordoalha CP-190 RB", tipo: "sel", opcoes: [["9.5", "9,5 mm"], ["12.7", "12,7 mm"], ["15.2", "15,2 mm"]], padrao: "12.7", grupo: "Protensão" },
{ k: "n", rotulo: "Número de cordoalhas", tipo: "num", grupo: "Protensão", ajuda: "vazio = o app acha o menor que passa" },
{ k: "ycg", rotulo: "Centro da armadura à base, no meio", un: "cm", tipo: "num", grupo: "Protensão", ajuda: "vazio = o app escolhe" },
{ k: "ncabos", rotulo: "Número de cabos (bainhas)", tipo: "num", grupo: "Protensão", se: function (la) { return la.sistema === "pos"; }, ajuda: "vazio = 2" },
{ k: "bainha", rotulo: "Diâmetro externo da bainha", un: "cm", tipo: "num", padrao: "7", grupo: "Protensão", se: function (la) { return la.sistema === "pos"; }, ajuda: "pelo catálogo da ancoragem" },
{ k: "ancoras", rotulo: "Estiramento", tipo: "sel", opcoes: [["1", "Por uma ponta"], ["2", "Pelas duas pontas"]], padrao: "1", grupo: "Protensão", se: da },
{ k: "escorr", rotulo: "Escorregamento na ancoragem", un: "mm", tipo: "num", padrao: "6", grupo: "Protensão", ajuda: "a fonte dá de 4 a 10 mm" },
{ k: "pista", rotulo: "Comprimento da pista", un: "m", tipo: "num", grupo: "Protensão", se: ca, ajuda: "vazio = 50 m" },
{ k: "horas", rotulo: "Do estiramento à liberação", un: "h", tipo: "num", padrao: "24", grupo: "Protensão", se: ca },
{ k: "t0", rotulo: "Idade do concreto na protensão", un: "dias", tipo: "num", grupo: "Ambiente", ajuda: "vazio = 5 (pré) ou 7 (pós)" },
{ k: "umid", rotulo: "Umidade média do ambiente", un: "%", tipo: "num", padrao: "75", grupo: "Ambiente" },
{ k: "As", rotulo: "Armadura comum embaixo", un: "cm²", tipo: "num", grupo: "Armadura comum", ajuda: "vazio = o app calcula" },
{ k: "AsSup", rotulo: "Armadura comum em cima", un: "cm²", tipo: "num", grupo: "Armadura comum", ajuda: "vazio = o app calcula" }
],
cargas: [
{ k: "g2", rotulo: "Permanente além do peso próprio", un: "kN/m (laje: kN/m²)", tipo: "num" },
{ k: "q", rotulo: "Acidental", un: "kN/m (laje: kN/m²)", tipo: "num" },
{ k: "uso", rotulo: "Uso", tipo: "sel", opcoes: [["res", "Residencial"], ["com", "Comercial, escritório, escola"], ["dep", "Biblioteca, depósito, oficina"]], padrao: "res" }
],
entrada: function (la) {
var ma = {}; ha.dados.concat(ha.cargas).forEach(function (na) { ma[na.k] = la[na.k] == null ? "" : la[na.k]; });
ha.dados.forEach(function (na) { if (na.se && !na.se(la)) ma[na.k] = ""; });
return ma;
},
calcular: function (la) { return _().calcular(la); },
resumo: function (la) { var ma = fa(la); ma.push(["Concreto", d(la.quantitativos.concretoM3, 2) + " m³"], ["Cordoalha", d(la.quantitativos.cordoalhaM, 1) + " m (" + d(la.quantitativos.cordoalhaKg, 1) + " kg)"]); return h(ma); },
detalhe: function (la) { return "<h4>Traçado do cabo (altura do centro, da face de baixo)</h4>" + ga(la); },
figuras: function (la) { return b("ConcProtendidoDesenho", "./concprotendidodesenho.js").figuras(la); },
cena: ea,
memorial: function (la) {
return { titulo: la.tipo === "laje" ? "Laje protendida" : "Viga protendida", secoes: [{ titulo: "Resultados", html: h(fa(la)) }, { titulo: "Traçado do cabo", html: ga(la) }], figuras: ha.figuras(la),
quantitativos: [["Concreto", d(la.quantitativos.concretoM3, 2) + " m³"], ["Cordoalha", d(la.quantitativos.cordoalhaM, 1) + " m, " + d(la.quantitativos.cordoalhaKg, 1) + " kg"]],
fontes: ["P. S. Bastos, Fundamentos do Concreto Protendido, UNESP Bauru (wwwp.feb.unesp.br/pbastos), que reproduz a ABNT NBR 6118.", "Texto da norma não lido; itens a conferir estão marcados."] };
}
};
function ia(la) {
if (!l()) { try { a.BimShell.status("A disciplina Estrutura não está liberada nesta licença."); } catch (ma) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(la) : null;
}
function ja(la) {
var ma = a.BimRibbon; if (!ma || !la) return false;
ma.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-puncao", rotulo: "Punção", icone: "calculadora", grande: true, dica: "Punção em laje lisa ou cogumelo: pilar interno, de borda e de canto, com momento, armadura de conectores ou estribos, colapso progressivo, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
la["conc-puncao"] = function () { ia(t); return true; };
ma.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-escada", rotulo: "Escada", icone: "niveis", grande: true, dica: "Escada de concreto: laje armada no comprimento (com patamares), na largura ou degraus em balanço. Flexão, cortante, flecha, barras, 3D e memorial. Usa a escada desenhada no 3D." }]);
la["conc-escada"] = function () { ia(A); return true; };
ma.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-reservatorio", rotulo: "Reservatório", icone: "calculadora", grande: true, dica: "Reservatório retangular elevado, apoiado ou enterrado: paredes, fundo e tampa por elementos finitos, empuxo de água e terra, flutuação, fissuração, barras por face, 3D e memorial." }]);
la["conc-reservatorio"] = function () { ia(I); return true; };
ma.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-gamaz", rotulo: "Gama-Z", icone: "calculadora", grande: true, dica: "Estabilidade global pelo γz: puxa do cálculo da estrutura ou calcula por pavimento, classifica nós fixos ou móveis e dá o multiplicador das forças horizontais." }]);
la["conc-gamaz"] = function () { ia(S); return true; };
ma.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-consolo", rotulo: "Consolo", icone: "calculadora", grande: true, dica: "Consolo curto e dente Gerber: tirante, biela, costura, estribos e suspensão, barras em 3D, elevação, planta e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
la["conc-consolo"] = function () { ia(Z); return true; };
ma.acrescentar("estrutura", "Estrutura", "Concreto especial", [
{ id: "conc-protendido", rotulo: "Protendido", icone: "calculadora", grande: true, dica: "Viga e faixa de laje protendidas, só biapoiadas (pré, pós e cordoalha engraxada): perdas, tensões, momento e cortante, traçado do cabo, 3D e memorial. Não faz viga contínua, laje lisa nem fretagem. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
la["conc-protendido"] = function () { ia(ha); return true; };
if (a.ConcFerrosUI) a.ConcFerrosUI.registrar(la);
return true;
}
var ka = { PROTENDIDO: ha, cenaProt: ea, CONSOLO: Z, cenaConsolo: X, PUNCAO: t, ESCADA: A, RESERVATORIO: I, GAMAZ: S, cenaGz: N, cenaReserv: D, cenaPuncao: q, cenaEscada: x, registrar: ja, abrir: ia };
a.ConcEspUI = ka;
if (typeof module !== "undefined" && module.exports) module.exports = ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
