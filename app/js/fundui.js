/*RA:6271905dc8f226329e1b60b4c3b352c8:5f63237e700ce0482e948bbe97239f32*/
(function (a) {
"use strict";
function b(Da, Ea) { if (a[Da]) return a[Da]; if (typeof require === "function") { try { return require(Ea); } catch (Fa) { } } return null; }
function c(Da, Ea) { if (Da == null || Da === "") return Ea; var Fa = Number(String(Da).replace(",", ".")); return isFinite(Fa) ? Fa : Ea; }
function d(Da) { return Da == null ? "" : String(Math.round(Da * 100) / 100).replace(".", ","); }
function e(Da, Ea) { if (Da == null || !isFinite(Da)) return "-"; return (Math.round(Da * Math.pow(10, Ea)) / Math.pow(10, Ea)).toFixed(Ea).replace(".", ","); }
function f(Da) { return String(Da == null ? "" : Da).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = [["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"], ["25", "25"]];
var h = { pilarId: null, fundId: null, onde: null, baldrames: null, radier: null, par: null, parede: null };
function i() { var Da = a.BimEdit, Ea = a.BIM; if (!Ea || !Ea.editarOps || !Da) return null; try { return Da.aplicar(Ea.editarOps()); } catch (Fa) { return null; } }
function j() {
var Da = a.BIM, Ea = Da && Da.selecao ? Da.selecao() : null, Fa = Ea && Ea.uids && Ea.uids.length === 1 ? String(Ea.uids[0]) : "";
return Fa.indexOf("edit:") === 0 ? Fa.slice(5) : "";
}
function k() { try { var Da = a.BimDisciplinas; return !(Da && typeof Da.trancada === "function" && Da.trancada("estrutura")); } catch (Ea) { return true; } }
function l() {
var Da = j(), Ea = i(), Fa = b("FundPonte", "./fundponte.js");
if (!Ea || !Da) return { erro: "Selecione no 3D do BIM a fundação ou o pilar (uma peça só)." };
var Ga = Fa.pilaresDoModelo(Ea), Ha = (Ea.fundacoes || []).filter(function (La) { return String(La.id) === Da; })[0];
var Ia = Ga.filter(function (La) { return La.id === Da; })[0];
if (!Ha && !Ia) return { erro: "A peça selecionada não é pilar nem fundação." };
if (Ha) Ia = Fa.pilarSob(Ga, c(Ha.x, 0), c(Ha.z, 0));
h.fundId = Ha ? Ha.id : null; h.pilarId = Ia ? Ia.id : null;
h.onde = Ha ? { id: Ha.id, x: c(Ha.x, 0), z: c(Ha.z, 0), giroGraus: Ha.giro != null ? Ha.giro : (Ia ? -Ia.rotY * 180 / Math.PI : 0) }
: { x: Ia.cx, z: Ia.cz, giroGraus: -Ia.rotY * 180 / Math.PI, base: Ia.base };
var Ja = {}, Ka = [];
if (Ia) { Ja.ap = d(Ia.apCm); Ja.bp = d(Ia.bpCm); Ka.push("pilar " + Ia.marca + " (" + d(Ia.apCm) + " × " + d(Ia.bpCm) + " cm)"); }
else Ka.push("fundação sem pilar em cima: informe ap e bp");
if (Ha) {
if (Ha.fck) Ja.fck = String(Ha.fck);
if (Ha.tipoFundacao === "bloco") { if (Ha.diametro) Ja.dEstaca = d(Ha.diametro * 100); if (Ha.comprimentoEstaca) Ja.Lest = d(Ha.comprimentoEstaca); }
Ka.push("fundação do modelo (as dimensões vazias serão calculadas)");
}
return { valores: Ja, msg: "Usando " + Ka.join(" e ") + "." };
}
function m() {
var Da = a.ConcUI, Ea = Da && Da.ultimoCalculo ? Da.ultimoCalculo() : null, Fa = Ea && Ea.motor ? Ea.motor.an : null, Ga = b("FundPonte", "./fundponte.js");
if (!h.pilarId) return { erro: "Primeiro selecione o pilar (ou a fundação sob ele) e clique em \"Usar a peça selecionada\"." };
var Ha = Ga.cargasDoCalculo(Fa, h.pilarId, a.AcoAnalise);
if (!Ha.ok) return { erro: Ha.motivo };
var Ia = {}; ["N", "MA", "MB", "HA", "HB", "MgA", "MgB"].forEach(function (Ja) { Ia[Ja] = Ha[Ja] != null && Math.abs(Ha[Ja]) >= 0.005 ? d(Ha[Ja]) : ""; });
return { valores: Ia, msg: Ha.avisos.join(" ") };
}
function n(Da, Ea) {
var Fa = [];
Da.forEach(function (Ga) {
var Ha = Ga.barras || Ga.copias.map(function (Ia) { return Ga.pontos.map(function (Ja) { return [Ja[0] + Ia[0], Ja[1] + Ia[1], Ja[2] + Ia[2]]; }); });
Ha.forEach(function (Ia) { Fa.push({ pontos: Ia, phi: Ga.phi, grupo: Ea ? Ea(Ga) : "" }); });
});
return Fa;
}
function o(Da) {
var Ea = Da.dims, Fa = b("NativArmadura", "./nativarmadura.js"), Ga = Da.detalhe.concreto;
var Ha = [{ tipo: "prisma", base: Fa.ret(Ea.A + 10, Ea.B + 10), y0: -Ea.lastro, y1: 0, grupo: "lastro" },
{ tipo: "prisma", base: Ga[0].base, y0: Ga[0].y0, y1: Ga[0].y1, grupo: "concreto" },
{ tipo: "prisma", base: Ga[1].base, topo: Ga[1].topo, y0: Ga[1].y0, y1: Ga[1].y1, grupo: "concreto" },
{ tipo: "prisma", base: Ga[2].base, y0: Ga[2].y0, y1: Ga[2].y1, grupo: "pilar" }];
var Ia = Da.solo.pressao, Ja = Ga[2].y1;
var Ka = [{ x: 0, y: Ja, z: 0, texto: "N = " + e(Da.entradaN, 0) + " kN" }];
return { solidos: Ha, barras: n(Da.detalhe.posicoes, function (La) { return La.id === "N3" || La.id === "N4" ? "pilar" : "base"; }),
solo: { x: Ea.A / 2 + 60, z: Ea.B / 2 + 60, y: Ea.h + 30, prof: Ea.lastro + 45 },
pressao: Ia && Ia.ok ? { p: { A: Ia.A, B: Ia.B, a: Ia.a, b: Ia.b, c: Ia.c }, sigmaRef: Da.solo.sigmaAdm, y: -Ea.lastro } : null,
cargas: Ka, alvoY: Ea.h / 2, alturaPeca: Ea.h };
}
function p(Da) {
if (!Da) return "";
return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
Da.linhas.map(function (Ea) { return "<tr><td>" + f(Ea.id + " — " + Ea.nome) + "<small>" + f(Ea.aco) + "</small></td><td>" + e(Ea.phi, 1) + "</td><td>" + Ea.qtd + "</td><td>" + e(Ea.comprimentoCm, 0) + "</td><td>" + e(Ea.kg, 1) + "</td></tr>"; }).join("") +
'<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + e(Da.totalKg, 1) + "</b></td></tr></tbody></table>";
}
function q(Da) { return '<div class="nc-destaques">' + Da.map(function (Ea) { return "<div><span>" + f(Ea[0]) + "</span><b>" + f(Ea[1]) + "</b></div>"; }).join("") + "</div>"; }
function r(Da) { return Da.n + " Ø" + e(Da.phi, Da.phi % 1 ? 1 : 0) + " c/" + e(Da.s, 1); }
function s(Da, Ea, Fa, Ga) {
var Ha = a.BIM;
if (!k()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
if (!Ha || !Ha.editarLote) return { ok: false, msg: "Abra o 3D do BIM para levar a peça ao modelo." };
if (!h.onde) return { ok: false, msg: "Selecione o pilar ou a fundação no 3D e clique em \"Usar a peça selecionada\" (aba Dados) antes." };
var Ia = {}; for (var Ja in h.onde) Ia[Ja] = h.onde[Ja]; Ia.fck = c(Fa && Fa.fck, 25);
var Ka = Da(Ea, Ia);
if (!Ka) return { ok: false, msg: "A peça calculada passa dos limites do modelo." };
var La = !!Ha.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: Ga, ops: [Ka] });
if (La) { h.onde.id = Ka.id; h.fundId = Ka.id; }
return { ok: La, msg: La ? Ga + " no modelo (um Ctrl+Z desfaz)." : "O editor 3D recusou a peça." };
}
var t = {
id: "sapata", titulo: "Sapata isolada",
dados: [
{ k: "ap", rotulo: "Pilar: lado ap (direção A)", un: "cm", tipo: "num", grupo: "Pilar" }, { k: "bp", rotulo: "Pilar: lado bp (direção B)", un: "cm", tipo: "num", grupo: "Pilar" },
{ k: "phiPilar", rotulo: "Bitola do pilar", un: "mm", tipo: "sel", opcoes: g.slice(2), padrao: "12.5", grupo: "Pilar" }, { k: "nPilar", rotulo: "Nº de barras do pilar", tipo: "num", grupo: "Pilar", ajuda: "para desenhar as esperas" },
{ k: "gancho", rotulo: "Barras do pilar com gancho", tipo: "check", padrao: true, grupo: "Pilar" },
{ k: "sigma", rotulo: "Tensão admissível do solo σadm", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "do laudo de sondagem (100 kPa = 1,0 kgf/cm²)" },
{ k: "phiSolo", rotulo: "Ângulo de atrito do solo", un: "°", tipo: "num", grupo: "Solo", ajuda: "só para deslizamento" }, { k: "coesao", rotulo: "Coesão do solo", un: "kPa", tipo: "num", grupo: "Solo" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4,5", grupo: "Materiais" }, { k: "phiSapata", rotulo: "Bitola mínima da sapata", un: "mm", tipo: "sel", opcoes: g.slice(1, 6), padrao: "10", grupo: "Materiais" },
{ k: "A", rotulo: "Lado A", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" }, { k: "B", rotulo: "Lado B", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" },
{ k: "h", rotulo: "Altura h", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" }, { k: "h0", rotulo: "Borda h0", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" },
{ k: "metodo", rotulo: "Flexão pelo", tipo: "sel", opcoes: [["ceb70", "CEB-70"], ["bielas", "Método das bielas"]], padrao: "ceb70", grupo: "Cálculo" },
{ k: "tipo", rotulo: "Sapata", tipo: "sel", opcoes: [["auto", "Rígida (automática)"], ["flexivel", "Flexível"]], padrao: "auto", grupo: "Cálculo" },
{ k: "kmaj", rotulo: "Kmaj (peso próprio + solo)", tipo: "num", grupo: "Cálculo", ajuda: "vazio = 1,10 (rígida) ou 1,05" },
{ k: "recalque", rotulo: "Recalque já conferido com o laudo", tipo: "check", grupo: "Cálculo" }
],
cargas: [
{ k: "N", rotulo: "Carga vertical característica N", un: "kN", tipo: "num" },
{ k: "MA", rotulo: "Momento na direção A", un: "kN·m", tipo: "num", ajuda: "desloca a resultante para +A (negativo: −A)" }, { k: "MB", rotulo: "Momento na direção B", un: "kN·m", tipo: "num" },
{ k: "HA", rotulo: "Força horizontal em A", un: "kN", tipo: "num", ajuda: "no topo da sapata" }, { k: "HB", rotulo: "Força horizontal em B", un: "kN", tipo: "num" },
{ k: "MgA", rotulo: "Momento só das permanentes em A", un: "kN·m", tipo: "num" }, { k: "MgB", rotulo: "Momento só das permanentes em B", un: "kN·m", tipo: "num" }
],
acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: l }],
acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: m }],
entrada: function (Da) {
var Ea = { N: c(Da.N, 0), MA: c(Da.MA, 0), MB: c(Da.MB, 0), HA: c(Da.HA, 0), HB: c(Da.HB, 0) };
if (Da.MgA !== "" && Da.MgA != null) Ea.MgA = c(Da.MgA, 0);
if (Da.MgB !== "" && Da.MgB != null) Ea.MgB = c(Da.MgB, 0);
var Fa = { sigmaAdm: c(Da.sigma, 0), c: c(Da.coesao, 0) }; if (c(Da.phiSolo, NaN) === c(Da.phiSolo, NaN)) Fa.phi = c(Da.phiSolo);
return { pilar: { ap: c(Da.ap, 0), bp: c(Da.bp, 0), phi: c(Da.phiPilar, 12.5), gancho: !!Da.gancho, n: c(Da.nPilar, 0) }, cargas: Ea, solo: Fa,
mat: { fck: c(Da.fck, 25), cob: c(Da.cob, 4.5), phiSapata: c(Da.phiSapata, 10) }, geo: { A: c(Da.A, 0), B: c(Da.B, 0), h: c(Da.h, 0), h0: c(Da.h0, 0) },
opc: { metodo: Da.metodo || "ceb70", tipo: Da.tipo === "flexivel" ? "flexivel" : "auto", kmaj: Da.kmaj === "" || Da.kmaj == null ? null : c(Da.kmaj, null), recalqueConferido: !!Da.recalque } };
},
calcular: function (Da) { var Ea = b("FundSapata", "./fundsapata.js"), Fa = Ea.calcular(Da); if (Fa.ok) Fa.entradaN = Da.cargas.N; return Fa; },
resumo: function (Da) {
var Ea = Da.dims, Fa = Da.quantitativos;
return q([["Base A × B", Ea.A + " × " + Ea.B + " cm"], ["Altura h / borda h0", Ea.h + " / " + Ea.h0 + " cm"], ["Tipo", Da.rigida ? "rígida" : "flexível"], ["Armadura paralela a A", r(Da.armadura.A)], ["Armadura paralela a B", r(Da.armadura.B)],
[Da.solo.excentrica ? "Tensão máxima no solo" : "Tensão no solo", e(Da.solo.excentrica && Da.solo.pressao.ok ? Da.solo.pressao.max : Da.solo.sigmaMed, 0) + " kPa"], ["Concreto", e(Fa.concretoM3, 2) + " m³"], ["Aço", e(Fa.acoKg, 1) + " kg"], ["Taxa de aço", e(Fa.taxaKgM3, 0) + " kg/m³"]]);
},
detalhe: function (Da) { return p(Da.detalhe.tabela); },
figuras: function (Da) { var Ea = b("FundSapataDesenho", "./fundsapatadesenho.js"); return [{ titulo: "Planta", svg: Ea.planta(Da) }, { titulo: "Corte com a armadura", svg: Ea.corte(Da) }, { titulo: "Pressão no solo", svg: Ea.pressao(Da) }]; },
cena: o,
legenda3d: function (Da) { return '<div class="nc-legenda">Pressão no solo (abaixo da base): 0 <i></i> ' + e(Da.solo.sigmaAdm, 0) + " kPa (σadm)</div><p class=\"nc-vazio\">Armadura no diâmetro real; solo em corte só para situar (a cota de assentamento é do projeto).</p>"; },
memorial: function (Da) {
var Ea = b("FundDados", "./funddados.js"), Fa = Da.dims, Ga = Da.flexao, Ha = Da.quantitativos;
var Ia = '<table class="t"><thead><tr><th>Direção</th><th class="n">Balanço c (cm)</th><th class="n">Md (kN·cm) ou T (kN)</th><th class="n">d (cm)</th><th class="n">As (cm²)</th><th>Adotado</th></tr></thead><tbody>' +
["A", "B"].map(function (Ka) { var La = Ga[Ka], Ma = Da.armadura[Ka]; return "<tr><td>paralela a " + Ka + '</td><td class="n">' + e(La.c, 1) + '</td><td class="n">' + e(La.Md != null ? La.Md : La.T, 0) + '</td><td class="n">' + e(La.d, 1) + '</td><td class="n">' + e(La.As, 2) + "</td><td>" + r(Ma) + " (" + e(Ma.As, 2) + " cm²)</td></tr>"; }).join("") + "</tbody></table>";
var Ja = Da.puncao;
return { titulo: "Sapata isolada", tabela: Da.detalhe.tabela,
secoes: [{ titulo: "Geometria", html: '<table class="t ficha"><tbody>' + [["Base A × B", Fa.A + " × " + Fa.B + " cm"], ["Altura h / borda h0 / útil d", Fa.h + " / " + Fa.h0 + " / " + e(Fa.d, 1) + " cm"], ["Pilar ap × bp", Fa.ap + " × " + Fa.bp + " cm"], ["Balanços cA / cB", e(Fa.cA, 1) + " / " + e(Fa.cB, 1) + " cm"], ["Classificação", Da.rigida ? "rígida" : "flexível"]].map(function (Ka) { return "<tr><td>" + Ka[0] + "</td><td>" + Ka[1] + "</td></tr>"; }).join("") + "</tbody></table>" },
{ titulo: "Flexão (" + (Da.metodo === "bielas" ? "método das bielas" : "CEB-70") + ")", html: Ia },
{ titulo: "Punção e diagonal comprimida", html: "<p>Contorno C: u0 = " + e(Ja.u0, 0) + " cm; FSd = " + e(Ja.FSd, 0) + " kN; τSd = " + e(Ja.tau, 2) + " MPa; τRd2 = " + e(Ja.tauRd2, 2) + " MPa.</p>" + (Ja.cLinha ? "<p>Contorno C' a " + e(Ja.cLinha.a, 0) + " cm: τSd = " + e(Ja.cLinha.tau, 3) + " MPa; τRd1 = " + e(Ja.cLinha.tauRd1, 3) + " MPa (altura útil no próprio contorno: " + e(Ja.cLinha.d, 1) + " cm).</p>" : "") }],
figuras: t.figuras(Da),
quantitativos: [["Concreto", e(Ha.concretoM3, 3) + " m³"], ["Lastro de concreto magro", e(Ha.lastroM3, 3) + " m³"], ["Fôrma (bordas)", e(Ha.formaM2, 2) + " m²"], ["Aço (sem perdas)", e(Ha.acoKg, 1) + " kg"], ["Taxa de aço", e(Ha.taxaKgM3, 1) + " kg/m³"]],
fontes: Ea ? Object.keys(Ea.fontes).map(function (Ka) { return Ea.fontes[Ka]; }) : [] };
},
aplicar: function (Da, Ea) { return s(b("FundPonte", "./fundponte.js").opSapata, Da, Ea, "Sapata " + Da.dims.A + " × " + Da.dims.B + " × " + Da.dims.h + " cm"); }
};
function u() { return b("FundCorrida", "./fundcorrida.js"); }
function v(Da) { return !Da.tipo || Da.tipo === "corrida"; }
function w(Da) { return Da.tipo === "divisa"; }
function x(Da) { return Da.tipo === "associada"; }
function y(Da) { return !v(Da); }
function z(Da) { return x(Da) && Da.formaA === "trapezoidal"; }
function A(Da) { return x(Da) && !z(Da); }
function B(Da) { return x(Da) && !!Da.vr; }
function C() {
var Da = a.BIM, Ea = Da && Da.selecao ? Da.selecao() : null;
return ((Ea && Ea.uids) || []).map(String).filter(function (Fa) { return Fa.indexOf("edit:") === 0; }).map(function (Fa) { return Fa.slice(5); });
}
function D(Da, Ea) {
var Fa = { z: d(Ea.z) }, Ga = Ea.p1, Ha = Ea.p2;
if (Da === "divisa") { Fa.ap1 = d(Ga.transversal); Fa.bp1 = d(Ga.aoLongo); Fa.ap2 = d(Ha.aoLongo); Fa.bp2 = d(Ha.transversal); }
else { Fa.a1 = d(Ga.aoLongo); Fa.b1 = d(Ga.transversal); Fa.a2 = d(Ha.aoLongo); Fa.b2 = d(Ha.transversal); }
return Fa;
}
function E(Da) {
var Ea = i(), Fa = C(), Ga = b("FundPonte", "./fundponte.js");
if (!Ea || !Fa.length) return { erro: "Selecione no 3D uma parede (sapata corrida) ou dois pilares (divisa e associada)." };
var Ha = Fa.length === 1 ? Ga.paredeDoModelo(Ea, Fa[0]) : null;
if (Ha) { h.parede = Ha; h.par = null; return { valores: { tipo: "corrida", ap: d(Ha.t), Lp: d(Ha.L) }, msg: "Usando a parede de " + d(Ha.L) + " m, " + d(Ha.t) + " cm." }; }
var Ia = Ga.doisPilaresDoModelo(Ea, Fa); if (!Ia.ok) return { erro: Ia.motivo };
h.par = Ia; h.parede = null;
var Ja = Da && Da.tipo === "associada" ? "associada" : "divisa", Ka = D(Ja, Ia); Ka.tipo = Ja;
return { valores: Ka, msg: "P1 = " + Ia.p1.marca + (Ja === "divisa" ? " (na divisa)" : "") + ", P2 = " + Ia.p2.marca + ". Se for o contrário, use Inverter P1 e P2. " + Ia.avisos.join(" ") };
}
function F(Da) {
var Ea = h.par; if (!Ea) return { erro: "Primeiro use a seleção do 3D com dois pilares." };
h.par = { ok: true, p1: Ea.p2, p2: Ea.p1, d: [-Ea.d[0], -Ea.d[1]], z: Ea.z, avisos: Ea.avisos };
var Fa = D(Da && Da.tipo === "associada" ? "associada" : "divisa", h.par), Ga;
function Ha(Ia) { return Ia === "" || Ia == null ? "" : d(-c(Ia, 0)); }
if (Da) { Fa.N1 = Da.N2 || ""; Fa.N2 = Da.N1 || ""; ["M", "H"].forEach(function (Ia) { Fa[Ia + "1"] = Ha(Da[Ia + "2"]); Fa[Ia + "2"] = Ha(Da[Ia + "1"]); Fa[Ia + "t1"] = Ha(Da[Ia + "t2"]); Fa[Ia + "t2"] = Ha(Da[Ia + "t1"]); }); }
return { valores: Fa, msg: "Agora P1 = " + h.par.p1.marca + " e P2 = " + h.par.p2.marca + "." };
}
function G(Da) {
var Ea = b("FundPonte", "./fundponte.js");
if (!Da || v(Da)) {
var Fa = a.AlvEstruturalUI, Ga = Fa && Fa._x;
if (!h.parede) return { erro: "Primeiro selecione a parede no 3D e clique em \"Usar a seleção do 3D\" (aba Dados)." };
if (Ga && Fa._conferir) Fa._conferir();
if (!Ga || !Ga.r || Ga.velho) return { erro: "Rode antes o cálculo da Alvenaria estrutural (com o desenho atual), ou digite a carga por metro." };
var Ha = Ea.cargaDaParede(Ga.r, h.parede.id); if (!Ha.ok) return { erro: Ha.motivo };
return { valores: { Nm: d(Ha.N), Mp: Ha.Mp > 0.005 ? d(Ha.Mp) : "", Lp: d(Ha.L) }, msg: "Carga na base do cálculo da alvenaria" + (Ha.trechos > 1 ? " (o trecho mais carregado de " + Ha.trechos + ")" : "") + ". Peso de parede não estrutural não sai deste cálculo." };
}
if (!h.par) return { erro: "Primeiro selecione os dois pilares no 3D e clique em \"Usar a seleção do 3D\" (aba Dados)." };
var Ia = a.ConcUI, Ja = Ia && Ia.ultimoCalculo ? Ia.ultimoCalculo() : null;
var Ka = Ea.cargasDoisPilares(Ja && Ja.motor ? Ja.motor.an : null, h.par, a.AcoAnalise); if (!Ka.ok) return { erro: Ka.motivo };
var La = {}; ["N1", "N2", "M1", "M2", "Mt1", "Mt2", "H1", "H2", "Ht1", "Ht2"].forEach(function (Ma) { La[Ma] = Math.abs(Ka[Ma] || 0) >= 0.005 ? d(Ka[Ma]) : ""; });
return { valores: La, msg: Ka.avisos.join(" ") };
}
function H() {
var Da = i(), Ea = Da ? b("FundPonte", "./fundponte.js").associadasARever(Da) : [];
if (!Ea.length) return "";
return "<b>" + (Ea.length === 1 ? "Recalcule esta sapata associada:" : "Recalcule estas " + Ea.length + " sapatas associadas:") + "</b> " +
Ea.map(function (Fa) { return "pilares " + f(Fa.p1) + " e " + f(Fa.p2) + " (" + Fa.A + " × " + Fa.B + " × " + Fa.h + " cm)"; }).join("; ") +
". O cálculo antigo podia aprovar por engano a punção (o pilar furar a sapata) em sapata de altura baixa. Selecione os dois pilares no 3D, use a seleção, informe as cargas, calcule e leve de novo ao modelo: o aviso sai.";
}
function I(Da, Ea) {
var Fa = a.BIM, Ga = i(), Ha = b("FundPonte", "./fundponte.js"), Ia = c(Ea && Ea.fck, 25);
if (!k()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
if (!Fa || !Fa.editarLote || !Ga || !(Da.tipo === "corrida" ? h.parede : h.par)) return { ok: false, msg: "Selecione " + (Da.tipo === "corrida" ? "a parede" : "os dois pilares") + " no 3D e clique em \"Usar a seleção do 3D\" (aba Dados) antes." };
var Ja = Da.tipo === "corrida" ? Ha.opsCorrida(Da, h.parede, Ia) : (Da.tipo === "divisa" ? Ha.opsDivisa(Ga, Da, h.par, Ia) : Ha.opsAssociada(Ga, Da, h.par, Ia));
if (!Ja.ok) return { ok: false, msg: Ja.motivo };
var Ka = !!Fa.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: M[Da.tipo], ops: Ja.ops });
return { ok: Ka, msg: Ka ? M[Da.tipo] + " no modelo (um Ctrl+Z desfaz)." : "O editor 3D recusou a peça." };
}
function J(Da) {
var Ea = Da.dims, Fa = b("NativArmadura", "./nativarmadura.js"), Ga = [], Ha = [], Ia = n(Da.detalhe.posicoes, function (Za) { return /^P2-|pilar/i.test(Za.id + " " + Za.nome) ? "pilar" : "base"; });
Da.detalhe.concreto.forEach(function (Za) { var _a = {}, $a; for ($a in Za) _a[$a] = Za[$a]; _a.grupo = Za.esboco ? "pilar" : "concreto"; Ga.push(_a); });
var Ja = [], Ka = []; Ga.forEach(function (Za) { Za.base.forEach(function (_a) { Ja.push(_a[0]); Ka.push(_a[1]); }); });
var La = Math.min.apply(null, Ja), Ma = Math.max.apply(null, Ja), Na = (La + Ma) / 2, Oa = Math.max.apply(null, Ka.map(Math.abs)), Pa = (Ma - La) / 2, Qa = Ea.hv > Ea.h ? Ea.hv : Ea.h;
var Ra = Ga.filter(function (Za) { return Za.grupo === "concreto" && Za.y0 === 0; }).map(function (Za) { return { tipo: "prisma", base: Za.base.map(function (_a) { return [_a[0], _a[1]]; }), y0: -5, y1: 0, grupo: "lastro" }; });
Ga = Ra.concat(Ga);
Ga.forEach(function (Za) { Za.base = Za.base.map(function (_a) { return [_a[0] - Na, _a[1]]; }); if (Za.topo) Za.topo = Za.topo.map(function (_a) { return [_a[0] - Na, _a[1]]; }); });
Ia.forEach(function (Za) { Za.pontos = Za.pontos.map(function (_a) { return [_a[0] - Na, _a[1], _a[2]]; }); });
var Sa = null;
if (Da.tipo === "corrida") { Ha.push({ x: 0, y: Ea.h + 60, z: 0, texto: "N = " + e(Da.entradaN, 0) + " kN/m" }); Sa = { p: { A: Ea.A / 100, B: Da.detalhe.comprimento / 100, a: Da.esforcos.sMed, b: Da.esforcos.sMed * 12 * (Da.esforcos.e / 100) / Math.pow(Ea.A / 100, 2), c: 0 }, sigmaRef: Da.sadm, y: -5 }; }
else {
var Ta = Da.tipo === "divisa" ? [0, Ea.z] : [-Ea.A / 2 + Ea.x1, -Ea.A / 2 + Ea.x2], Ua = Ea.h + 50;
Ha.push({ x: Ta[0] - Na, y: Ua + Qa - Ea.h, z: 0, texto: "N1 = " + e(Da.entradaN1, 0) + " kN" }, { x: Ta[1] - Na, y: Ua + Qa - Ea.h, z: 0, texto: "N2 = " + e(Da.entradaN2, 0) + " kN" });
if (Da.tipo === "associada") {
var Va = Da.esforcos, Wa = Da.entradaKmaj * 1e4, Xa = (Va.pa + Va.pk * Ea.A / 2) * Wa, Ya = Va.pk * Wa * 100;
Sa = { p: { A: Ea.A / 100, B: Ea.B / 100, a: Xa, b: Ya, c: Xa * 12 * ((Ea.eB || 0) / 100) / Math.pow(Ea.B / 100, 2) }, sigmaRef: Da.sadm, y: -5 };
if (Da.forma === "trapezoidal") { Sa.p.B1 = Ea.B1 / 100; Sa.p.B2 = Ea.B2 / 100; }
}
}
return { solidos: Ga, barras: Ia, solo: { x: Pa + 60, z: Oa + 60, y: Qa + 30, prof: 50 }, pressao: Sa, cargas: Ha, alvoY: Qa / 2, alturaPeca: Qa };
}
function K(Da) { return '<table class="t ficha"><tbody>' + Da.map(function (Ea) { return "<tr><td>" + f(Ea[0]) + "</td><td>" + f(Ea[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
function L(Da) {
var Ea = Da.dims;
if (Da.tipo === "corrida") return [["Largura A", e(Ea.A, 0) + " cm"], ["Altura h / borda h0 / útil d", e(Ea.h, 0) + " / " + e(Ea.h0, 0) + " / " + e(Ea.d, 1) + " cm"], ["Comportamento", Da.rigida ? "rígida" : "flexível"], ["Armadura principal", "Ø" + e(Da.barras.phi, 1) + " c/" + Da.barras.s + " (" + e(Da.As, 2) + " cm²/m)"], ["Distribuição", "Ø" + e(Da.dist.phi, 1) + " c/" + Da.dist.s], [Da.esforcos.e > 0 ? "Tensão máxima no solo" : "Tensão no solo", e(Da.esforcos.sMax, 0) + " kPa"]];
if (Da.tipo === "divisa") {
var Fa = Da.sapata2 && Da.sapata2.ok ? Da.sapata2.dims : null, Ga = Da.viga;
return [["Sapata de divisa P1 (A1 × B1 × h)", e(Ea.A1, 0) + " × " + e(Ea.B1, 0) + " × " + e(Ea.h, 0) + " cm"], ["Sapata P2", Fa ? Fa.A + " × " + Fa.B + " × " + Fa.h + " cm" : "-"], ["Viga de equilíbrio", e(Ea.bw, 0) + " × " + e(Ea.h, 0) + " cm"], ["Reação R1 / alívio ΔN", e(Da.R1, 1) + " / " + e(Da.dN, 1) + " kN"],
["Viga: superior", Ga.top.n + " Ø" + e(Ga.top.phi, 1) + " (" + e(Ga.AsTop, 2) + " cm²)"], ["Viga: inferior", Ga.inf.n + " Ø" + e(Ga.inf.phi, 1)], ["Estribos (sapata)", Ga.est1 ? Ga.est1.ramos + " ramos Ø" + e(Ga.est1.phi, 1) + " c/" + e(Ga.est1.s, 1) : "-"], ["Sapata P1: armadura", r(Da.sapata1.barras)]];
}
var Ha = Da.forma === "trapezoidal" ? ["Trapézio A · B1 / B2", e(Ea.A, 0) + " · " + e(Ea.B1, 0) + " / " + e(Ea.B2, 0) + " cm"] : ["Base A × B", e(Ea.A, 0) + " × " + e(Ea.B, 0) + " cm"];
if (Da.comVR) return [Ha, ["Altura da sapata", e(Ea.h, 0) + " cm"], ["Viga de rigidez", e(Ea.bw, 0) + " × " + e(Ea.hv, 0) + " cm"], ["Viga: superior", Da.viga.top.n + " Ø" + e(Da.viga.top.phi, 1) + " (" + e(Da.viga.AsTop, 2) + " cm²)"], ["Viga: inferior", Da.viga.inf.n + " Ø" + e(Da.viga.inf.phi, 1) + " (" + e(Da.viga.AsInf, 2) + " cm²)"], ["Viga: estribos", Da.estribo ? Da.estribo.ramos + " ramos Ø" + e(Da.estribo.phi, 1) + " c/" + e(Da.estribo.s, 1) : "-"], ["Sapata: transversal", "Ø" + e(Da.viga.transv.phi, 1) + " c/" + Da.viga.transv.s], ["M− / M+", e(Da.esforcos.Mneg / 100, 0) + " / " + e(Da.esforcos.Mpos / 100, 0) + " kN·m"]];
return [Ha, ["Altura h", e(Ea.h, 0) + " cm (" + (Da.rigida ? "rígida" : "flexível") + ")"], ["Longitudinal superior", r(Da.barTop)], ["Longitudinal inferior", r(Da.barInf)],
["Transversal sob P1 / P2", "Ø" + e(Da.faixas[0].barras.phi, 1) + " c/" + Da.faixas[0].barras.s + " / Ø" + e(Da.faixas[1].barras.phi, 1) + " c/" + Da.faixas[1].barras.s], ["Estribos", Da.estribo ? Da.estribo.ramos + " ramos Ø" + e(Da.estribo.phi, 1) + " c/" + e(Da.estribo.s, 1) : "dispensados (laje)"], ["M− / M+", e(Da.esforcos.Mneg / 100, 0) + " / " + e(Da.esforcos.Mpos / 100, 0) + " kN·m"]];
}
var M = { corrida: "Sapata corrida", divisa: "Sapata de divisa com viga de equilíbrio", associada: "Sapata associada" };
var N = {
id: "corrida", titulo: "Sapata corrida, de divisa e associada",
dados: [
{ k: "tipo", rotulo: "Tipo", tipo: "sel", grupo: "Tipo", padrao: "corrida", opcoes: [["corrida", "Corrida (sob parede)"], ["divisa", "De divisa com viga de equilíbrio"], ["associada", "Associada (dois pilares)"]] },
{ k: "ap", rotulo: "Espessura da parede", un: "cm", tipo: "num", grupo: "Parede", se: v }, { k: "phiParede", rotulo: "Barras verticais da parede", un: "mm", tipo: "sel", opcoes: [["", "não informar"]].concat(g), grupo: "Parede", se: v, ajuda: "para conferir a ancoragem" },
{ k: "ap1", rotulo: "P1: lado paralelo à divisa", un: "cm", tipo: "num", grupo: "Pilar P1 (divisa)", se: w }, { k: "bp1", rotulo: "P1: lado perpendicular à divisa", un: "cm", tipo: "num", grupo: "Pilar P1 (divisa)", se: w },
{ k: "ap2", rotulo: "P2: lado ap", un: "cm", tipo: "num", grupo: "Pilar P2 (interno)", se: w }, { k: "bp2", rotulo: "P2: lado bp", un: "cm", tipo: "num", grupo: "Pilar P2 (interno)", se: w },
{ k: "a1", rotulo: "P1: lado na direção dos pilares", un: "cm", tipo: "num", grupo: "Pilar P1", se: x }, { k: "b1", rotulo: "P1: lado transversal", un: "cm", tipo: "num", grupo: "Pilar P1", se: x },
{ k: "a2", rotulo: "P2: lado na direção dos pilares", un: "cm", tipo: "num", grupo: "Pilar P2", se: x }, { k: "b2", rotulo: "P2: lado transversal", un: "cm", tipo: "num", grupo: "Pilar P2", se: x },
{ k: "formaA", rotulo: "Planta", tipo: "sel", opcoes: [["retangular", "Retangular"], ["trapezoidal", "Trapezoidal (um pilar bem mais carregado)"]], padrao: "retangular", grupo: "Forma da associada", se: x },
{ k: "vr", rotulo: "Com viga de rigidez", tipo: "check", grupo: "Forma da associada", se: x },
{ k: "z", rotulo: "Distância entre os eixos P1–P2", un: "cm", tipo: "num", grupo: "Posição", se: y },
{ k: "folgaD", rotulo: "Folga da face do P1 à divisa", un: "cm", tipo: "num", padrao: "2,5", grupo: "Posição", se: w },
{ k: "folgaA", rotulo: "Folga da face do P1 à divisa", un: "cm", tipo: "num", grupo: "Posição", se: x, ajuda: "vazio = P1 não é de divisa" },
{ k: "sobra1", rotulo: "Sobra além da face do P1", un: "cm", tipo: "num", grupo: "Posição", se: z, ajuda: "sem divisa; vazio = 40" },
{ k: "sobra2", rotulo: "Sobra além da face do P2", un: "cm", tipo: "num", grupo: "Posição", se: z, ajuda: "vazio = calcular" },
{ k: "sigma", rotulo: "Tensão admissível do solo σadm", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "do laudo de sondagem (100 kPa = 1,0 kgf/cm²)" },
{ k: "qSobre", rotulo: "Peso de solo e piso sobre a sapata", un: "kPa", tipo: "num", grupo: "Solo", se: x, ajuda: "vazio = usa Kmaj 1,10" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", grupo: "Materiais", ajuda: "vazio = 4,5 (corrida) ou 4,0" },
{ k: "cA", rotulo: "Largura A", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: v }, { k: "ch", rotulo: "Altura h", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: v },
{ k: "comport", rotulo: "Sapata", tipo: "sel", opcoes: [["auto", "Rígida (automática)"], ["flexivel", "Flexível"]], padrao: "auto", grupo: "Dimensões (vazio = calcular)", se: v },
{ k: "B1", rotulo: "B1 da sapata de divisa", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: w }, { k: "bw", rotulo: "Largura da viga", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: w },
{ k: "dh", rotulo: "Altura (sapata e viga)", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: w },
{ k: "aA", rotulo: "Comprimento A", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: x }, { k: "aB", rotulo: "Largura B", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: A },
{ k: "aB1", rotulo: "Largura B1 (ponta do P1)", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: z }, { k: "aB2", rotulo: "Largura B2 (ponta do P2)", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: z },
{ k: "vbw", rotulo: "Viga de rigidez: largura", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: B }, { k: "vhv", rotulo: "Viga de rigidez: altura", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: B },
{ k: "ah", rotulo: "Altura h", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: x },
{ k: "recalque", rotulo: "Recalque já conferido com o laudo", tipo: "check", grupo: "Cálculo" }
],
cargas: [
{ k: "Nm", rotulo: "Carga por metro de parede", un: "kN/m", tipo: "num", se: v },
{ k: "Mm", rotulo: "Momento transversal à parede", un: "kN·m/m", tipo: "num", se: v, ajuda: "na base; vazio = centrada" },
{ k: "Mp", rotulo: "Momento no plano da parede", un: "kN·m", tipo: "num", se: v, ajuda: "vento e desaprumo" }, { k: "Lp", rotulo: "Comprimento da parede", un: "m", tipo: "num", se: v },
{ k: "N1", rotulo: "P1: carga N", un: "kN", tipo: "num", grupo: "Pilar P1", se: y }, { k: "M1", rotulo: "P1: momento na direção P1→P2", un: "kN·m", tipo: "num", grupo: "Pilar P1", se: y, ajuda: "+ empurra a resultante para o P2" },
{ k: "Mt1", rotulo: "P1: momento transversal", un: "kN·m", tipo: "num", grupo: "Pilar P1", se: y }, { k: "H1", rotulo: "P1: força horizontal P1→P2", un: "kN", tipo: "num", grupo: "Pilar P1", se: y }, { k: "Ht1", rotulo: "P1: força horizontal transversal", un: "kN", tipo: "num", grupo: "Pilar P1", se: y },
{ k: "N2", rotulo: "P2: carga N", un: "kN", tipo: "num", grupo: "Pilar P2", se: y }, { k: "M2", rotulo: "P2: momento na direção P1→P2", un: "kN·m", tipo: "num", grupo: "Pilar P2", se: y },
{ k: "Mt2", rotulo: "P2: momento transversal", un: "kN·m", tipo: "num", grupo: "Pilar P2", se: y }, { k: "H2", rotulo: "P2: força horizontal P1→P2", un: "kN", tipo: "num", grupo: "Pilar P2", se: y }, { k: "Ht2", rotulo: "P2: força horizontal transversal", un: "kN", tipo: "num", grupo: "Pilar P2", se: y },
{ k: "phiP", rotulo: "Bitola dos pilares", un: "mm", tipo: "sel", opcoes: g.slice(2), padrao: "12.5", se: y }
],
acoesDados: [{ rotulo: "Usar a seleção do 3D", fn: E }, { rotulo: "Inverter P1 e P2", fn: F }],
acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: G }],
avisoDados: H,
aplicar: I,
entrada: function (Da) {
var Ea = { sigmaAdm: c(Da.sigma, 0) }, Fa = Da.cob === "" || Da.cob == null ? null : c(Da.cob, null), Ga = { fck: c(Da.fck, 25) }, Ha = { recalqueConferido: !!Da.recalque };
if (Fa != null) Ga.cob = Fa;
function Ia(Ja, Ka) { Ja.M = c(Da["M" + Ka], 0); Ja.H = c(Da["H" + Ka], 0); Ja.Mt = c(Da["Mt" + Ka], 0); Ja.Ht = c(Da["Ht" + Ka], 0); return Ja; }
if (w(Da)) return { tipo: "divisa", p1: Ia({ ap: c(Da.ap1, 0), bp: c(Da.bp1, 0), N: c(Da.N1, 0), phi: c(Da.phiP, 12.5) }, 1), p2: Ia({ ap: c(Da.ap2, 0), bp: c(Da.bp2, 0), N: c(Da.N2, 0) }, 2), z: c(Da.z, 0), folga: c(Da.folgaD, 2.5), solo: Ea, mat: Ga, geo: { B1: c(Da.B1, 0), bw: c(Da.bw, 0), h: c(Da.dh, 0) }, opc: Ha };
if (x(Da)) return { tipo: "associada", forma: Da.formaA === "trapezoidal" ? "trapezoidal" : "retangular", vr: !!Da.vr, p1: Ia({ ap: c(Da.a1, 0), bp: c(Da.b1, 0), N: c(Da.N1, 0), phi: c(Da.phiP, 12.5) }, 1), p2: Ia({ ap: c(Da.a2, 0), bp: c(Da.b2, 0), N: c(Da.N2, 0) }, 2), z: c(Da.z, 0), folga: Da.folgaA === "" || Da.folgaA == null ? null : c(Da.folgaA, null), sobra1: Da.sobra1 === "" || Da.sobra1 == null ? null : c(Da.sobra1, null), sobra2: Da.sobra2 === "" || Da.sobra2 == null ? null : c(Da.sobra2, null), qSobre: c(Da.qSobre, 0), solo: Ea, mat: Ga,
geo: { A: c(Da.aA, 0), B: c(Da.aB, 0), B1: c(Da.aB1, 0), B2: c(Da.aB2, 0), h: c(Da.ah, 0), bw: c(Da.vbw, 0), hv: c(Da.vhv, 0) }, opc: Ha };
Ha.comportamento = Da.comport === "flexivel" ? "flexivel" : "auto";
return { tipo: "corrida", parede: { ap: c(Da.ap, 0), phi: c(Da.phiParede, 0) }, cargas: { N: c(Da.Nm, 0), M: c(Da.Mm, 0), Mp: c(Da.Mp, 0), L: c(Da.Lp, 0) }, solo: Ea, mat: Ga, geo: { A: c(Da.cA, 0), h: c(Da.ch, 0) }, opc: Ha };
},
calcular: function (Da) {
var Ea = u().calcular(Da);
if (Ea.ok) { Ea.sadm = Da.solo.sigmaAdm; if (Da.tipo === "corrida") Ea.entradaN = Da.cargas.N; else { Ea.entradaN1 = Da.p1.N; Ea.entradaN2 = Da.p2.N; Ea.entradaKmaj = Da.qSobre > 0 ? 1 : 1.1; } }
return Ea;
},
resumo: function (Da) {
var Ea = Da.quantitativos, Fa = L(Da);
Fa.push(Da.tipo === "corrida" ? ["Concreto por metro", e(Ea.concretoM3m, 3) + " m³"] : ["Concreto", e(Ea.concretoM3, 2) + " m³"]);
return q(Fa);
},
detalhe: function (Da) { return p(Da.detalhe.tabela); },
figuras: function (Da) { return b("FundCorridaDesenho", "./fundcorridadesenho.js").figuras(Da); },
cena: J,
memorial: function (Da) {
var Ea = b("FundDados", "./funddados.js"), Fa = Da.quantitativos;
var Ga = [{ titulo: "Geometria e armaduras", html: K(L(Da)) }];
if (Da.tipo === "divisa") Ga.push({ titulo: "Viga de equilíbrio", html: "<p>V1L = " + e(Da.esforcos.V1L, 1) + " kN; M1L = " + e(Da.esforcos.M1L / 100, 1) + " kN·m; V2L = " + e(Da.esforcos.V2L, 1) + " kN; momento máximo = " + e(Da.esforcos.Mmax / 100, 1) + " kN·m em x = " + e(Da.esforcos.xmax, 1) + " cm.</p>" });
return { titulo: M[Da.tipo], tabela: Da.detalhe.tabela, secoes: Ga, figuras: N.figuras(Da),
quantitativos: Da.tipo === "corrida" ? [["Concreto por metro", e(Fa.concretoM3m, 3) + " m³"], ["Fôrma por metro", e(Fa.formaM2m, 2) + " m²"]] : [["Concreto", e(Fa.concretoM3, 3) + " m³"], ["Aço (sem perdas)", e(Fa.acoKg, 1) + " kg"]],
fontes: ["Bastos, P. S. S. Sapatas de fundação. UNESP, 2023 (itens 1.7, 1.10 e 1.12, inclusive 1.12.3 trapezoidal e 1.12.4 viga de rigidez)."].concat(Ea ? Object.keys(Ea.fontes).map(function (Ha) { return Ea.fontes[Ha]; }) : []) };
}
};
var O = [["", "automático"], ["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"], ["25", "25"]];
var P = "Ferros escolhidos (tudo vazio = automático)";
function Q(Da, Ea, Fa) { var Ga = { k: Da, rotulo: Ea, tipo: "num", grupo: P }, Ha; for (Ha in Fa || {}) Ga[Ha] = Fa[Ha]; return Ga; }
function R(Da, Ea, Fa) { return { k: Da, rotulo: Ea, tipo: "sel", grupo: P, opcoes: Fa || O }; }
var S = { chave: null, lista: [] };
function T(Da) { var Ea, Fa = []; for (Ea in Da) if (!/^f(Pos|Neg|Pt|Est|Pele|Opc)/.test(Ea)) Fa.push(Ea + "=" + Da[Ea]); return Fa.sort().join(";"); }
function U(Da) { return Da ? String(Da) : ""; }
function V(Da) {
var Ea = { fPosN: "", fPosPhi: "", fNegN: "", fNegPhi: "", fPtN: "", fPtPhi: "", fEstPhi: "", fEstS: "", fEstSp: "", fPeleN: "", fPelePhi: "" };
Da = Da || {};
if (Da.positivo) { Ea.fPosN = U(Da.positivo.n); Ea.fPosPhi = U(Da.positivo.phi); }
if (Da.negEsq) { Ea.fNegN = U(Da.negEsq.n); Ea.fNegPhi = U(Da.negEsq.phi); }
if (Da.porta) { Ea.fPtN = U(Da.porta.n); Ea.fPtPhi = U(Da.porta.phi); }
if (Da.estribo) { Ea.fEstPhi = Da.estribo.phi === 5 ? "" : U(Da.estribo.phi); Ea.fEstS = U(Da.estribo.s); Ea.fEstSp = U(Da.estribo.sPontas); }
return Ea;
}
var W = { k: "fOpc", rotulo: "Opção", tipo: "sel", largo: true, grupo: "Opções prontas", se: function (Da) { return S.lista.length > 0 && S.chave === T(Da); },
opcoes: function () { var Da = a.ConcEdita; return [["", "escolha uma para preencher os campos"]].concat(S.lista.map(function (Ea) { return [Ea.id, Da.rotuloOpcao(Ea)]; })); },
aoMudar: function (Da) { var Ea = S.lista.filter(function (Fa) { return Fa.id === Da.fOpc; })[0]; return Ea ? V(Ea.fixo) : {}; } };
function X(Da) {
var Ea = ba.entrada(Da); Ea.ferros = null;
var Fa = Z().otimizar(Ea);
if (!Fa.ok) return { erro: Fa.motivo };
var Ga = Fa.opcoes.length - 1;
S = { chave: T(Da), lista: Ga ? Fa.opcoes : [] };
return { valores: { fOpc: "" }, msg: Ga ? Ga + (Ga > 1 ? " opções conferidas" : " opção conferida") + ". Escolha em “Opções prontas” e clique em Calcular." : "Não achei arranjo melhor que o automático para este baldrame." };
}
function Y(Da) {
var Ea = {}, Fa = function (Ka) { return Da[Ka + "N"] || Da[Ka + "Phi"] ? { n: c(Da[Ka + "N"], 0), phi: c(Da[Ka + "Phi"], 0) } : null; };
var Ga = Fa("fPos"), Ha = Fa("fNeg"), Ia = Fa("fPt");
if (Ga) Ea.positivo = Ga; if (Ha) { Ea.negEsq = Ha; Ea.negDir = Ha; } if (Ia) Ea.porta = Ia;
if (Da.fEstS || Da.fEstSp || Da.fEstPhi) Ea.estribo = { phi: c(Da.fEstPhi, 5), s: c(Da.fEstS, 0), sPontas: c(Da.fEstSp, 0) };
var Ja = String(Da.fPeleN == null ? "" : Da.fPeleN).trim();
if (Ja !== "") Ea.pele = { n: c(Ja, 0), phi: c(Da.fPelePhi, 0) || (c(Ja, 0) ? 6.3 : 0) };
return Ea;
}
function Z() { return b("FundBaldrame", "./fundbaldrame.js"); }
function _() {
var Da = a.BIM, Ea = Da && Da.selecao ? Da.selecao() : null, Fa = i();
var Ga = (Ea && Ea.uids ? Ea.uids : []).map(String).filter(function (Ka) { return Ka.indexOf("edit:") === 0; }).map(function (Ka) { return Ka.slice(5); });
if (!Fa || !Ga.length) return { erro: "Selecione no 3D do BIM um ou mais baldrames da mesma linha." };
var Ha = b("FundPonte", "./fundponte.js").vaosDoModelo(Fa, Ga);
if (!Ha.ok) return { erro: Ha.motivo };
h.baldrames = Ha.ids;
var Ia = (Fa.fundacoes || []).filter(function (Ka) { return String(Ka.id) === Ha.ids[0]; })[0].fck;
var Ja = { vaos: Ha.vaos.map(d).join(" "), bw: d(Ha.bw), h: d(Ha.h), apoio: d(Ha.apoioCm) }; if (Ia) Ja.fck = String(Ia);
return { valores: Ja, msg: "Usando " + Ha.ids.length + " baldrame(s): " + Ha.vaos.length + " vão(s)." + (Ha.avisos.length ? " " + Ha.avisos.join(" ") : "") };
}
function $(Da) {
var Ea = Da.geo, Fa = b("NativArmadura", "./nativarmadura.js"), Ga = [], Ha = [], Ia = [];
var Ja = Ea.vaos.reduce(function (Ra, Sa) { return Ra + Sa * 100; }, 0), Ka = Ja / 2, La = Ea.apoio / 2;
function Ma(Ra, Sa, Ta, Ua, Va, Wa) { Ga.push({ tipo: "prisma", base: Fa.ret(Sa - Ra, Va).map(function (Xa) { return [Xa[0] + (Ra + Sa) / 2 - Ka, Xa[1]]; }), y0: Ta, y1: Ua, grupo: Wa }); }
Ma(-La - 5, Ja + La + 5, -5, 0, Ea.bw + 10, "lastro");
Ma(-La, Ja + La, 0, Ea.h, Ea.bw, "concreto");
if (Ea.parede) Ma(-La, Ja + La, Ea.h, Ea.h + Math.min(80, Ea.parede.h), Ea.parede.e, "pilar");
var Na = 0;
for (var Oa = 0; Oa <= Ea.vaos.length; Oa++) {
Ma(Na - Ea.apoio / 2, Na + Ea.apoio / 2, -35, -5, Ea.bw + 20, "concreto");
Ia.push({ x: Na - Ka, y: -55, z: Ea.bw / 2 + 20, texto: "P" + (Oa + 1) });
if (Oa < Ea.vaos.length) Na += Ea.vaos[Oa] * 100;
}
var Pa = Ea.h + (Ea.parede ? Math.min(80, Ea.parede.h) : 0);
Ha.push({ x: Ea.vaos[0] * 50 - Ka, y: Pa, z: 0, texto: "g + q = " + e(Da.g + Da.q, 1) + " kN/m" });
var Qa = n(Da.detalhe.posicoes, function (Ra) { return Ra.tipo === "estribo" ? "pilar" : "base"; });
Qa.forEach(function (Ra) { Ra.pontos = Ra.pontos.map(function (Sa) { return [Sa[0] - Ka, Sa[1], Sa[2]]; }); });
return { solidos: Ga, barras: Qa, solo: null, pressao: null, cargas: Ha, rotulos: Ia, alturaPeca: Ea.h };
}
function aa(Da) {
var Ea = Da.geo, Fa = [["Seção bw × h", e(Ea.bw, 0) + " × " + e(Ea.h, 0) + " cm"], ["Carga permanente g", e(Da.g, 2) + " kN/m"], ["Carga acidental q", e(Da.q, 2) + " kN/m"]];
var Ga = 0, Ha = 0; Da.entradaTramos.forEach(function (Ia) { Ga = Math.max(Ga, Ia.Mpos); Ha = Math.max(Ha, Ia.MnegEsq, Ia.MnegDir); });
Fa.push(["Momento de cálculo (+ / −)", e(Ga, 1) + " / " + e(Ha, 1) + " kN·m"]);
if (Da.detalhamento) Da.detalhamento.posicoes.forEach(function (Ia) { Fa.push([Ia.id + " — " + Ia.nome, Ia.qtd + " Ø" + e(Ia.phi, Ia.phi % 1 ? 1 : 0) + " C=" + e(Ia.comprimentoCm, 0) + " cm"]); });
return Fa;
}
var ba = {
id: "baldrame", titulo: "Baldrame",
dados: [
{ k: "vaos", rotulo: "Vãos entre eixos dos apoios (m)", tipo: "txt", ph: "3,5 4 3,5", grupo: "Linha", ajuda: "um número por vão, separados por espaço" },
{ k: "apoio", rotulo: "Largura do apoio na direção da viga", un: "cm", tipo: "num", padrao: "30", grupo: "Linha", ajuda: "lado do pilar ou do arranque" },
{ k: "bw", rotulo: "Largura bw", un: "cm", tipo: "num", padrao: "19", grupo: "Seção" }, { k: "h", rotulo: "Altura h", un: "cm", tipo: "num", padrao: "40", grupo: "Seção" },
{ k: "espessura", rotulo: "Parede de bloco cerâmico", tipo: "sel", grupo: "Parede sobre o baldrame", padrao: "14", opcoes: [["", "sem parede"], ["9", "9 cm"], ["11.5", "11,5 cm"], ["14", "14 cm"], ["19", "19 cm"]] },
{ k: "revest", rotulo: "Revestimento por face", tipo: "sel", grupo: "Parede sobre o baldrame", padrao: "1", opcoes: [["0", "sem"], ["1", "1 cm"], ["2", "2 cm"]], se: function (Da) { return Da.espessura !== ""; } },
{ k: "altura", rotulo: "Altura da parede", un: "m", tipo: "num", padrao: "2,8", grupo: "Parede sobre o baldrame", se: function (Da) { return Da.espessura !== ""; } },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
{ k: "caa", rotulo: "Classe de agressividade (CAA)", tipo: "sel", opcoes: [["1", "I"], ["2", "II"], ["3", "III"], ["4", "IV"]], padrao: "2", grupo: "Materiais", ajuda: "define o cobrimento" },
W,
Q("fPosN", "Embaixo: número de barras"), R("fPosPhi", "Embaixo: bitola (mm)"),
Q("fNegN", "Em cima, sobre os apoios: número"), R("fNegPhi", "Em cima, sobre os apoios: bitola (mm)"),
Q("fPtN", "Porta-estribo: número"), R("fPtPhi", "Porta-estribo: bitola (mm)"),
R("fEstPhi", "Estribo: bitola (mm)", [["", "automático (5, CA-60)"], ["6.3", "6,3"], ["8", "8"]]), Q("fEstS", "Estribo: espaçamento no meio", { un: "cm" }),
Q("fEstSp", "Estribo: espaçamento junto dos apoios", { un: "cm", ajuda: "vazio = igual ao do meio" }),
Q("fPeleN", "Pele: barras por face (0 = sem)"), R("fPelePhi", "Pele: bitola (mm)")
],
cargas: [
{ k: "q", rotulo: "Carga acidental (laje que descarrega)", un: "kN/m", tipo: "num" },
{ k: "gExtra", rotulo: "Outras cargas permanentes", un: "kN/m", tipo: "num", ajuda: "reação de laje, platibanda… o peso próprio e a parede já entram" }
],
acoesDados: [{ rotulo: "Usar os baldrames selecionados no 3D", fn: _ }, { rotulo: "Ver opções otimizadas", fn: X }],
entrada: function (Da) {
return { vaos: Z().lerVaos(Da.vaos), apoio: c(Da.apoio, 0), bw: c(Da.bw, 0), h: c(Da.h, 0), fck: c(Da.fck, 25), caa: c(Da.caa, 2), q: c(Da.q, 0), gExtra: c(Da.gExtra, 0),
parede: { espessura: Da.espessura || "", revest: c(Da.revest, 1), altura: c(Da.altura, 0) }, ferros: Y(Da) };
},
calcular: function (Da) { return Z().calcular(Da); },
resumo: function (Da) { var Ea = aa(Da), Fa = Da.quantitativos; Ea.push(["Concreto", e(Fa.concretoM3, 2) + " m³"]); if (Fa.acoKg != null) Ea.push(["Aço (sem perdas)", e(Fa.acoKg, 1) + " kg"]); if (Fa.acoAutoKg != null) Ea.push(["Aço no automático", e(Fa.acoAutoKg, 1) + " kg"]); return q(Ea); },
detalhe: function (Da) { return Da.detalhe.tabela ? p(Da.detalhe.tabela) : "<p class=\"nc-vazio\">A armadura sai quando todos os vãos atendem: ajuste a seção.</p>"; },
figuras: function (Da) { return b("FundBaldrameDesenho", "./fundbaldramedesenho.js").figuras(Da); },
cena: $,
memorial: function (Da) {
var Ea = Da.quantitativos;
var Fa = '<table class="t"><thead><tr><th>Vão</th><th class="n">L (m)</th><th class="n">Md+ (kN·m)</th><th class="n">Md− esq. / dir. (kN·m)</th><th class="n">Vd esq. / dir. (kN)</th></tr></thead><tbody>' +
Da.entradaTramos.map(function (Ga, Ha) { return "<tr><td>" + (Ha + 1) + '</td><td class="n">' + e(Ga.L, 2) + '</td><td class="n">' + e(Ga.Mpos, 1) + '</td><td class="n">' + e(Ga.MnegEsq, 1) + " / " + e(Ga.MnegDir, 1) + '</td><td class="n">' + e(Ga.Vesq, 1) + " / " + e(Ga.Vdir, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
return { titulo: "Baldrame", tabela: Da.detalhe.tabela, secoes: [{ titulo: "Geometria, cargas e armaduras", html: K(aa(Da)) }, { titulo: "Esforços de cálculo (envoltória)", html: Fa }], figuras: ba.figuras(Da),
quantitativos: [["Comprimento", e(Ea.comprimentoM, 2) + " m"], ["Concreto", e(Ea.concretoM3, 3) + " m³"], ["Fôrma (laterais)", e(Ea.formaM2, 2) + " m²"]].concat(Ea.acoKg != null ? [["Aço (sem perdas)", e(Ea.acoKg, 1) + " kg"]] : []),
fontes: ["ABNT NBR 6118:2023 (vigas) pelo mesmo motor de vigas do OrçaPRO; ABNT NBR 6120:2019 (pesos)."] };
},
aplicar: function (Da, Ea) {
var Fa = a.BIM, Ga = h.baldrames;
if (!k()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
if (!Fa || !Fa.editarLote || !Ga || !Ga.length) return { ok: false, msg: "Selecione os baldrames no 3D e clique em \"Usar os baldrames selecionados\" (aba Dados) antes." };
if (Da.ferros && Da.verificacoes.some(function (Ka) { return Ka.sit === "falha"; })) return { ok: false, msg: "Com os ferros escolhidos o baldrame não atende: aumente o aço ou deixe os campos vazios." };
var Ha = Da.quantitativos.acoKg != null ? Math.round(Da.quantitativos.acoKg / Da.quantitativos.concretoM3 * 10) / 10 : null;
var Ia = Ga.map(function (Ka) { var La = { op: "fundacao", id: Ka, largura: Da.geo.bw / 100, altura: Da.geo.h / 100, fck: c(Ea && Ea.fck, 25) }; if (Ha != null) La.taxaAco = Ha; return La; });
var Ja = !!Fa.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: "Baldrame " + Da.geo.bw + " × " + Da.geo.h + " cm", ops: Ia });
return { ok: Ja, msg: Ja ? "Seção e taxa de aço levadas a " + Ga.length + " baldrame(s) (um Ctrl+Z desfaz)." : "O editor 3D recusou a alteração." };
}
};
function ca() { return b("FundTubulao", "./fundtubulao.js"); }
function da(Da) {
var Ea = Da.dims, Fa = ca(), Ga = Ea.L * 100, Ha = [], Ia = Fa.contorno(Ea.fuste, 0, 32), Ja = Ga;
if (Ea.H > 0) {
var Ka = Fa.contorno(Ea.D, Ea.x, 32);
Ha.push({ tipo: "prisma", base: Ka, y0: 0, y1: Ea.rodape, grupo: "concreto" }, { tipo: "prisma", base: Ka, topo: Ia, y0: Ea.rodape, y1: Ea.H, grupo: "concreto" });
}
Ha.push({ tipo: "cilindro", cx: 0, cz: 0, r: Ea.fuste / 2, y0: Ea.H, y1: Ja, grupo: "concreto" });
var La = n(Da.detalhe.posicoes, function (Pa) { return Pa.id === "N2" ? "pilar" : "base"; });
La.forEach(function (Pa) { Pa.pontos = Pa.pontos.map(function (Qa) { return [Qa[0], Qa[1] + Ja, Qa[2]]; }); });
var Ma = (Math.max(Ea.D + Ea.x, Ea.fuste)) / 2 + 60, Na = [{ x: 0, y: Ja + 40, z: 0, texto: "N = " + e(Da.N, 0) + " kN" }], Oa = Da.momento;
if (Oa && Oa.H > 0) Na.push({ x: -Ea.fuste / 2 - 10, y: Ja + 10, z: 0, dir: [1, 0, 0], texto: "H = " + e(Oa.H, 0) + " kN" });
return { solidos: Ha, barras: La, solo: { x: Ma, z: Ma, y: Ja, prof: 20 }, pressao: null,
cargas: Na,
rotulos: [{ x: Ma, y: Ja, z: 0, texto: "L = " + e(Ea.L, 2) + " m" }, { x: Ma, y: Ea.H / 2, z: 0, texto: "base " + (Ea.x > 0 ? e(Ea.D, 0) + " × " + e(Ea.D + Ea.x, 0) : "Ø" + e(Ea.D, 0)) }].concat(Oa ? [{ x: Ma, y: Ja - 100, z: 0, texto: "M = " + e(Oa.M, 0) + " kN·m" }] : []), alturaPeca: Ja };
}
function ea(Da) {
var Ea = Da.dims;
return [["Fuste", "Ø" + e(Ea.fuste, 0) + " cm"], ["Base", Ea.H > 0 ? (Ea.x > 0 ? "falsa elipse " + e(Ea.D, 0) + " × " + e(Ea.D + Ea.x, 0) + " cm" : "Ø" + e(Ea.D, 0) + " cm") : "sem alargamento"], ["Altura da base H", e(Ea.H, 0) + " cm"], ["Profundidade", e(Ea.L, 2) + " m"],
["Tensão no solo", e(Da.sBase, 0) + " de " + e(Da.sigma, 0) + " kPa"], ["Tensão no fuste", e(Da.sFuste, 2) + " MPa"], [Da.arranque.armado ? "Armadura do fuste" : "Arranque", Da.arranque.n + " Ø" + e(Da.arranque.phi, Da.arranque.phi % 1 ? 1 : 0) + " em " + e(Da.arranque.comp, 0) + " cm"]]
.concat(Da.momento ? [["Momento máximo no fuste", e(Da.momento.Mmax, 1) + " kN·m a " + e(Da.momento.zMmax, 2) + " m"], ["Flexo-compressão (de cálculo)", e(Da.momento.MSd, 0) + " de " + e(Da.momento.MRd, 0) + " kN·m"], ["Momento na base", e(Da.momento.Mbase, 1) + " kN·m"]].concat(Da.momento.y0mm == null ? [] : [["Deslocamento no topo", e(Math.abs(Da.momento.y0mm), 1) + " mm"]]) : []);
}
var fa = {
id: "tubulao", titulo: "Tubulão a céu aberto",
dados: [
{ k: "ap", rotulo: "Pilar: lado ap", un: "cm", tipo: "num", grupo: "Pilar", ajuda: "para conferir se cabe no fuste" }, { k: "bp", rotulo: "Pilar: lado bp", un: "cm", tipo: "num", grupo: "Pilar" },
{ k: "sigma", rotulo: "Tensão admissível na cota da base", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "do laudo (100 kPa = 1,0 kgf/cm²)" },
{ k: "L", rotulo: "Profundidade da base", un: "m", tipo: "num", grupo: "Solo" },
{ k: "fuste", rotulo: "Diâmetro do fuste", un: "cm", tipo: "num", grupo: "Geometria", ajuda: "vazio = calcular (mínimo 90)" },
{ k: "B", rotulo: "Largura da base em falsa elipse", un: "cm", tipo: "num", grupo: "Geometria", ajuda: "vazio = base circular; preencha perto de divisa" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
{ k: "phi", rotulo: "Bitola do arranque", un: "mm", tipo: "sel", opcoes: g.slice(2), padrao: "16", grupo: "Materiais" },
{ k: "kh", rotulo: "Coeficiente de reação horizontal (kh ou nh)", un: "kN/m³", tipo: "num", grupo: "Solo lateral", ajuda: "do laudo; só com momento ou força horizontal. Vazio = o solo não ajuda" },
{ k: "khPerfil", rotulo: "Como o kh varia", tipo: "sel", opcoes: [["constante", "Constante (argila)"], ["crescente", "Cresce com a profundidade (areia): nh·z/D"]], padrao: "constante", grupo: "Solo lateral" },
{ k: "pp", rotulo: "Somar o peso próprio na base", tipo: "check", padrao: true, grupo: "Cálculo" }
],
cargas: [
{ k: "N", rotulo: "Carga vertical característica N", un: "kN", tipo: "num" },
{ k: "MA", rotulo: "Momento na direção A", un: "kN·m", tipo: "num", ajuda: "característico, no topo do tubulão" }, { k: "MB", rotulo: "Momento na direção B", un: "kN·m", tipo: "num" },
{ k: "HA", rotulo: "Força horizontal em A", un: "kN", tipo: "num" }, { k: "HB", rotulo: "Força horizontal em B", un: "kN", tipo: "num" }
],
acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: l }],
acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: m }],
entrada: function (Da) { return { N: c(Da.N, 0), sigma: c(Da.sigma, 0), L: c(Da.L, 0), pilar: { ap: c(Da.ap, 0), bp: c(Da.bp, 0) }, fuste: c(Da.fuste, 0), B: c(Da.B, 0), fck: c(Da.fck, 25), phi: c(Da.phi, 16), pesoProprio: Da.pp !== false && Da.pp !== "", M: Math.sqrt(Math.pow(c(Da.MA, 0), 2) + Math.pow(c(Da.MB, 0), 2)), Hh: Math.sqrt(Math.pow(c(Da.HA, 0), 2) + Math.pow(c(Da.HB, 0), 2)), kh: c(Da.kh, 0), khPerfil: Da.khPerfil || "constante" }; },
calcular: function (Da) { return ca().calcular(Da); },
resumo: function (Da) { var Ea = Da.quantitativos, Fa = ea(Da); Fa.push(["Concreto", e(Ea.concretoM3, 2) + " m³"], ["Aço do arranque", e(Ea.acoKg, 1) + " kg"]); return q(Fa); },
detalhe: function (Da) { return p(Da.detalhe.tabela); },
figuras: function (Da) { return b("FundTubulaoDesenho", "./fundtubulaodesenho.js").figuras(Da); },
cena: da,
memorial: function (Da) {
var Ea = Da.quantitativos;
return { titulo: "Tubulão a céu aberto", tabela: Da.detalhe.tabela, secoes: [{ titulo: "Geometria e armadura", html: K(ea(Da)) }], figuras: fa.figuras(Da),
quantitativos: [["Concreto da base", e(Ea.baseM3, 3) + " m³"], ["Concreto do fuste", e(Ea.fusteM3, 3) + " m³"], ["Escavação", e(Ea.escavacaoM3, 3) + " m³"], ["Aço (sem perdas)", e(Ea.acoKg, 1) + " kg"]],
fontes: ["ABNT NBR 6122, projeto de revisão em consulta pública (2018).", "NR-18, texto vigente (itens 18.7.2.16 a 18.7.2.23).", "Alonso, U. R. Exercícios de fundações (área e volume da base)."].concat(Da.momento ? ["Hetényi, M. Beams on elastic foundation (viga sobre apoios elásticos), resolvida por elementos finitos.", "ABNT NBR 6118, 8.2.8 e 17.2.2 (a conferir no texto publicado)."] : []) };
},
aplicar: function (Da, Ea) { return s(b("FundPonte", "./fundponte.js").opTubulao, Da, Ea, "Tubulão fuste Ø" + Da.dims.fuste + ", " + e(Da.dims.L, 2) + " m"); }
};
function ga() { return b("FundRadier", "./fundradier.js"); }
function ha() {
var Da = i(), Ea = j(), Fa = b("FundPonte", "./fundponte.js");
if (!Da || !Ea) return { erro: "Selecione o radier no 3D do BIM (uma peça só)." };
var Ga = Fa.radierDoModelo(Da, Ea);
if (!Ga.ok) return { erro: Ga.motivo };
h.radier = Ga.id;
var Ha = a.ConcUI, Ia = Ha && Ha.ultimoCalculo ? Ha.ultimoCalculo() : null, Ja = Ia && Ia.motor ? Ia.motor.an : null, Ka = 0;
var La = Ga.pilares.map(function (Ma) {
var Na = Fa.cargasDoCalculo(Ja, Ma.id, a.AcoAnalise), Oa = Na.ok ? d(Na.N) : "?"; if (!Na.ok) Ka++;
return [d(Ma.x), d(Ma.y), Oa, d(Ma.ap), d(Ma.bp)].join(" ");
});
return { valores: { A: d(Ga.A), B: d(Ga.B), h: d(Ga.h), pilares: La.join("; ") }, msg: "Radier com " + Ga.pilares.length + " pilar(es): " + Ga.pilares.map(function (Ma) { return Ma.marca; }).join(", ") + "." + (Ka ? " " + Ka + " sem carga do cálculo: troque o \"?\" pela carga (aba Cargas)." : "") };
}
function ia(Da) {
var Ea = Da.dims, Fa = b("NativArmadura", "./nativarmadura.js"), Ga = Ea.A * 100, Ha = Ea.B * 100, Ia = Da.fem;
function Ja(Oa, Pa, Qa, Ra, Sa, Ta, Ua) { return { tipo: "prisma", base: Fa.ret(Qa, Ra).map(function (Va) { return [Va[0] + Oa, Va[1] + Pa]; }), y0: Sa, y1: Ta, grupo: Ua }; }
var Ka = [Ja(0, 0, Ga + 20, Ha + 20, -5, 0, "lastro"), Ja(0, 0, Ga, Ha, 0, Ea.h, "concreto")], La = [], Ma = [];
Da.pilares.forEach(function (Oa) {
var Pa = Oa.x * 100 - Ga / 2, Qa = Oa.y * 100 - Ha / 2;
Ka.push(Ja(Pa, Qa, Oa.ap, Oa.bp, Ea.h, Ea.h + 90, "pilar"));
La.push({ x: Pa, y: Ea.h + 90, z: Qa, texto: e(Oa.N, 0) + " kN" });
Ma.push({ x: Pa, y: Ea.h + 20, z: Qa + Oa.bp / 2 + 25, texto: Oa.nome });
});
var Na = n(Da.detalhe.posicoes, function (Oa) { return /^Refor/.test(Oa.nome) ? "pilar" : "base"; });
return { solidos: Ka, barras: Na, solo: null, cargas: La, rotulos: Ma, alturaPeca: Ea.h,
pressao: { p: { A: Ea.A, B: Ea.B, nx: Ia.nx, nz: Ia.ny, vals: Ia.nos.map(function (Oa) { return Oa.p; }) }, sigmaRef: Da.sigma, y: -5 } };
}
function ja(Da) {
var Ea = Da.dims, Fa = [["Radier A × B × h", e(Ea.A, 2) + " × " + e(Ea.B, 2) + " m × " + e(Ea.h, 0) + " cm"], ["Tensão média / máxima", e(Da.pMed, 0) + " / " + e(Da.fem.pMax, 0) + " de " + e(Da.sigma, 0) + " kPa"], ["Recalque máximo / mínimo (kv)", e(Da.recalque.max, 1) + " / " + e(Da.recalque.min, 1) + " mm"]];
if (Da.recalque.distorcao.v > 0) Fa.push(["Maior distorção", "1/" + Math.round(1 / Da.recalque.distorcao.v) + " (" + Da.recalque.distorcao.a + "–" + Da.recalque.distorcao.b + ")"]);
["Malha inferior A", "Malha inferior B", "Malha superior A", "Malha superior B"].forEach(function (Ga, Ha) { var Ia = Da.malha[Ha]; Fa.push([Ga, Ia ? "Ø" + e(Ia.phi, Ia.phi % 1 ? 1 : 0) + " c/" + e(Ia.s, Ia.s % 1 ? 1 : 0) : "não cabe na espessura"]); });
Fa.push(["Reforços sob pilares", String(Da.reforcos.length)]);
return Fa;
}
var ka = {
id: "radier", titulo: "Radier",
dados: [
{ k: "A", rotulo: "Lado A", un: "m", tipo: "num", grupo: "Geometria" }, { k: "B", rotulo: "Lado B", un: "m", tipo: "num", grupo: "Geometria" },
{ k: "h", rotulo: "Espessura h", un: "cm", tipo: "num", padrao: "30", grupo: "Geometria" },
{ k: "kv", rotulo: "Coeficiente de reação do solo kv", un: "kN/m³", tipo: "num", grupo: "Solo", ajuda: "do laudo (também chamado módulo de reação)" },
{ k: "sigma", rotulo: "Tensão admissível σadm", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "100 kPa = 1,0 kgf/cm²" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4,5", grupo: "Materiais" }
],
cargas: [
{ k: "pilares", rotulo: "Pilares: x y carga ap bp (m, m, kN, cm, cm)", tipo: "txt", ph: "0,3 0,3 250 20 20; 4 0,3 400 20 30", ajuda: "um por pilar, separados por ponto e vírgula; x ao longo de A e y ao longo de B, a partir de um canto" },
{ k: "q", rotulo: "Carga distribuída sobre o radier (piso e uso)", un: "kPa", tipo: "num", ajuda: "o peso próprio já entra" }
],
acoesDados: [{ rotulo: "Usar o radier selecionado no 3D", fn: ha }],
entrada: function (Da) { return { A: c(Da.A, 0), B: c(Da.B, 0), h: c(Da.h, 0), kv: c(Da.kv, 0), sigma: c(Da.sigma, 0), q: c(Da.q, 0), fck: c(Da.fck, 25), cob: c(Da.cob, 4.5), pilares: ga().lerPilares(Da.pilares) }; },
calcular: function (Da) { return ga().calcular(Da); },
resumo: function (Da) { var Ea = Da.quantitativos, Fa = ja(Da); Fa.push(["Concreto", e(Ea.concretoM3, 2) + " m³"]); if (Ea.acoKg != null) Fa.push(["Aço (sem perdas)", e(Ea.acoKg, 0) + " kg"], ["Taxa de aço", e(Ea.taxaKgM3, 0) + " kg/m³"]); return q(Fa); },
detalhe: function (Da) { return Da.detalhe.tabela ? p(Da.detalhe.tabela) : "<p class=\"nc-vazio\">A armadura sai quando a flexão cabe na espessura: aumente h.</p>"; },
figuras: function (Da) { return b("FundRadierDesenho", "./fundradierdesenho.js").figuras(Da); },
cena: ia,
legenda3d: function (Da) { return '<div class="nc-legenda">Tensão no solo (abaixo da base): 0 <i></i> ' + e(Da.sigma, 0) + " kPa (σadm)</div>"; },
memorial: function (Da) {
var Ea = Da.quantitativos;
var Fa = '<table class="t"><thead><tr><th>Pilar</th><th class="n">N (kN)</th><th class="n">τ em C / τRd2 (MPa)</th><th class="n">τ em C\' / τRd1 (MPa)</th><th class="n">Recalque (mm)</th></tr></thead><tbody>' +
Da.pilares.map(function (Ga) { var Ha = Ga.puncao; return "<tr><td>" + f(Ga.nome) + '</td><td class="n">' + e(Ga.N, 0) + '</td><td class="n">' + e(Ha.tau0, 2) + " / " + e(Ha.tauRd2, 2) + '</td><td class="n">' + e(Ha.tau, 3) + " / " + e(Ha.tauRd1, 3) + (Ha.interno ? "" : " (borda)") + '</td><td class="n">' + e(Ga.w, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
return { titulo: "Radier", tabela: Da.detalhe.tabela, secoes: [{ titulo: "Geometria, solo e armaduras", html: K(ja(Da)) }, { titulo: "Pilares: punção e recalque", html: Fa }], figuras: ka.figuras(Da),
quantitativos: [["Concreto", e(Ea.concretoM3, 2) + " m³"], ["Lastro de concreto magro", e(Ea.lastroM3, 2) + " m³"], ["Fôrma (bordas)", e(Ea.formaM2, 2) + " m²"]].concat(Ea.acoKg != null ? [["Aço (sem perdas)", e(Ea.acoKg, 1) + " kg"]] : []),
fontes: ["Placa sobre base elástica por elementos finitos, conferida com Timoshenko e Woinowsky-Krieger, Theory of Plates and Shells.", "Wood (1968) e Armer (1968), momentos de dimensionamento.", "ABNT NBR 6118:2023, 19.5 (punção)."] };
},
aplicar: function (Da, Ea) {
var Fa = a.BIM, Ga = h.radier;
if (!k()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
if (!Fa || !Fa.editarLote || !Ga) return { ok: false, msg: "Selecione o radier no 3D e clique em \"Usar o radier selecionado\" (aba Dados) antes." };
var Ha = { op: "fundacao", id: Ga, altura: Da.dims.h / 100, fck: c(Ea && Ea.fck, 25) };
if (Da.quantitativos.taxaKgM3 != null) Ha.taxaAco = Math.round(Da.quantitativos.taxaKgM3 * 10) / 10;
var Ia = !!Fa.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: "Radier h = " + Da.dims.h + " cm", ops: [Ha] });
return { ok: Ia, msg: Ia ? "Espessura e taxa de aço levadas ao radier (um Ctrl+Z desfaz)." : "O editor 3D recusou a alteração." };
}
};
function la() { return b("FundRecalque", "./fundrecalque.js"); }
function ma() {
var Da = i(), Ea = j(), Fa = b("FundPonte", "./fundponte.js");
var Ga = Da && Ea ? (Da.fundacoes || []).filter(function (Na) { return String(Na.id) === Ea && Na.tipoFundacao === "sapata"; })[0] : null;
if (!Ga) return { erro: "Selecione no 3D do BIM uma sapata (uma peça só)." };
var Ha = { B1: d(Ga.largura), L1: d(Ga.comprimento) }, Ia = "Usando os lados da sapata do modelo.";
var Ja = Fa.pilarSob(Fa.pilaresDoModelo(Da), c(Ga.x, 0), c(Ga.z, 0)), Ka = a.ConcUI, La = Ka && Ka.ultimoCalculo ? Ka.ultimoCalculo() : null;
var Ma = Ja ? Fa.cargasDoCalculo(La && La.motor ? La.motor.an : null, Ja.id, a.AcoAnalise) : { ok: false };
if (Ma.ok) Ha.N1 = d(Ma.N); else Ia += " A carga não veio do cálculo: digite N.";
return { valores: Ha, msg: Ia };
}
function na(Da) {
var Ea = b("NativArmadura", "./nativarmadura.js"), Fa = Da.sapatas, Ga = [], Ha = [], Ia = [], Ja = ["#d9c7a3", "#c4a97c", "#b39468", "#a58459", "#cbb48d"];
var Ka = -Fa[0].B * 50 - 120, La = (Fa[1] ? Da.dist * 100 + Fa[1].B * 50 : Fa[0].B * 50) + 120, Ma = (Ka + La) / 2, Na = Math.max.apply(null, Fa.map(function (Sa) { return Sa.L * 50; })), Oa = Da.Df * 100;
var Pa = Math.min(Da.camadas.reduce(function (Sa, Ta) { return Sa + Ta.H * 100; }, 0), 3 * Math.max.apply(null, Fa.map(function (Sa) { return Sa.B * 100; })) + 200), Qa = 0;
function Ra(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) { var _a = { tipo: "prisma", base: Ea.ret(Ua, Va).map(function ($a) { return [$a[0] + Sa - Ma, $a[1] + Ta]; }), y0: Wa, y1: Xa, grupo: Ya }; if (Za) _a.cor = Za; return _a; }
Da.camadas.forEach(function (Sa, Ta) {
var Ua = Qa, Va = Math.min(Pa, Qa + Sa.H * 100); Qa += Sa.H * 100;
if (Va <= Ua) return;
Ga.push(Ra(Ma, -Na - 40, La - Ka, 60, -Oa - Va, -Oa - Ua, "solo", Ja[Ta % Ja.length]));
Ia.push({ x: La - Ma + 40, y: -Oa - (Ua + Va) / 2, z: -Na, texto: Sa.E > 0 ? "Es " + e(Sa.E, 0) + " MPa" : "Cc " + e(Sa.Cc, 2) });
});
Fa.forEach(function (Sa, Ta) {
var Ua = Sa.x * 100, Va = Math.max(30, Math.min(80, Sa.B * 25));
Ga.push(Ra(Ua, 0, Sa.B * 100, Sa.L * 100, -Oa, -Oa + Va, "concreto"), Ra(Ua, 0, 25, 25, -Oa + Va, 30, "pilar"));
Ha.push({ x: Ua - Ma, y: 30, z: 0, texto: e(Sa.N, 0) + " kN" });
Ia.push({ x: Ua - Ma, y: -Oa - 25, z: Sa.L * 50 + 20, texto: "S" + (Ta + 1) + ": " + e(Sa.total, 1) + " mm" });
});
return { solidos: Ga, barras: [], solo: null, pressao: null, cargas: Ha, rotulos: Ia, alturaPeca: Oa + 30 };
}
function oa(Da) {
var Ea = [];
Da.sapatas.forEach(function (Fa, Ga) { var Ha = Da.sapatas.length > 1 ? "Sapata " + (Ga + 1) : "Sapata"; Ea.push([Ha + " " + e(Fa.B, 2) + " × " + e(Fa.L, 2) + " m", e(Fa.total, 1) + " mm"], [Ha + ": imediato / adensamento", e(Fa.imediato, 1) + " / " + e(Fa.adensamento, 1) + " mm"]); });
if (Da.distorcao) Ea.push(["Distorção entre as sapatas", Da.distorcao.v > 0 ? "1/" + Math.round(1 / Da.distorcao.v) : "nula"]);
return Ea;
}
var pa = {
id: "recalque", titulo: "Recalque de sapatas",
dados: [
{ k: "Df", rotulo: "Profundidade da base", un: "m", tipo: "num", grupo: "Terreno", padrao: "1,5" },
{ k: "NA", rotulo: "Nível d'água abaixo do terreno", un: "m", tipo: "num", grupo: "Terreno", ajuda: "vazio = sem água" },
{ k: "camadas", rotulo: "Camadas abaixo da base: H Es γ (Cc e0 Cr σp)", tipo: "txt", ph: "3 20 18; 2 5 16 0,3 1,1; 5 40 19", grupo: "Terreno", ajuda: "H em m, Es em MPa, γ em kN/m³; Cc, e0, Cr e σp (kPa) só nas argilas" },
{ k: "admissivel", rotulo: "Recalque admissível", un: "mm", tipo: "num", grupo: "Critério", ajuda: "do projetista; vazio = só calcular" },
{ k: "alivio", rotulo: "Descontar o peso do solo escavado", tipo: "check", grupo: "Critério" }
],
cargas: [
{ k: "B1", rotulo: "Sapata 1: lado B (na direção da vizinha)", un: "m", tipo: "num" }, { k: "L1", rotulo: "Sapata 1: lado L", un: "m", tipo: "num" }, { k: "N1", rotulo: "Sapata 1: carga N", un: "kN", tipo: "num" },
{ k: "B2", rotulo: "Sapata 2: lado B", un: "m", tipo: "num", ajuda: "opcional, para a distorção" }, { k: "L2", rotulo: "Sapata 2: lado L", un: "m", tipo: "num" }, { k: "N2", rotulo: "Sapata 2: carga N", un: "kN", tipo: "num" },
{ k: "dist", rotulo: "Distância entre os centros", un: "m", tipo: "num" }
],
acoesCargas: [{ rotulo: "Usar a sapata selecionada no 3D", fn: ma }],
entrada: function (Da) {
var Ea = [{ B: c(Da.B1, 0), L: c(Da.L1, 0), N: c(Da.N1, 0) }]; if (c(Da.N2, 0) > 0) Ea.push({ B: c(Da.B2, 0), L: c(Da.L2, 0), N: c(Da.N2, 0) });
return { Df: c(Da.Df, 0), NA: Da.NA === "" || Da.NA == null ? null : c(Da.NA, null), alivio: !!Da.alivio, admissivel: c(Da.admissivel, 0), sapatas: Ea, dist: c(Da.dist, 0), camadas: la().lerCamadas(Da.camadas) };
},
calcular: function (Da) { return la().calcular(Da); },
resumo: function (Da) { return q(oa(Da)); },
detalhe: function (Da) {
return '<table class="nc-tab"><thead><tr><th>Sapata</th><th>Camada (m)</th><th>Δσ máx. (kPa)</th><th>Imediato (mm)</th><th>Adensamento (mm)</th></tr></thead><tbody>' +
Da.sapatas.map(function (Ea, Fa) { return Ea.camadas.map(function (Ga) { return "<tr><td>" + (Fa + 1) + "</td><td>" + e(Ga.de, 1) + "–" + e(Ga.ate, 1) + "</td><td>" + e(Ga.dsMax, 0) + "</td><td>" + e(Ga.imediato, 2) + "</td><td>" + e(Ga.adensamento, 2) + "</td></tr>"; }).join(""); }).join("") + "</tbody></table>";
},
figuras: function (Da) { return b("FundRecalqueDesenho", "./fundrecalquedesenho.js").figuras(Da); },
cena: na,
memorial: function (Da) {
return { titulo: "Recalque de sapatas", tabela: null, secoes: [{ titulo: "Resultados", html: K(oa(Da)) }, { titulo: "Por camada", html: pa.detalhe(Da) }], figuras: pa.figuras(Da), quantitativos: [],
fontes: ["Newmark, N. M. (1935), tensões sob área retangular.", "Terzaghi, K., teoria do adensamento.", "Bjerrum, L. (1963), limites de distorção."] };
}
};
function qa() {
var Da = a.Gestao, Ea = a.Sondagem, Fa = [];
if (!Da || !Da._sdRegs || !Ea) return Fa;
try { Da._sdRegs().forEach(function (Ga) { Ea.normalizar(Ga).furos.forEach(function (Ha) { Fa.push({ k: Ga.id + "|" + Ha.id, rotulo: Ha.id + " — " + (Ga.nome || "Sondagem"), furo: Ha }); }); }); } catch (Ga) { }
return Fa;
}
function ra(Da) {
var Ea = b("FundEstaca", "./fundestaca.js"), Fa = String(Da.furo || "");
if (Fa && Fa !== "manual") { var Ga = qa().filter(function (Ha) { return Ha.k === Fa; })[0]; return Ga ? { ok: true, furo: Ga.furo } : { ok: false, motivo: "Este furo não está mais na obra: escolha outro." }; }
return Ea.furoManual({ spt: Da.spt, camadas: Da.camadas, na: Da.na });
}
function sa(Da) { var Ea = b("Sondagem", "./sondagem.js"); return (Ea.TIPOS[Da] || Ea.TIPOS.areia).cor; }
function ta(Da) {
var Ea = Da.furo, Fa = Da.d, Ga = (Da.L || Ea.fim) * 100, Ha = Da.detalhe ? n(Da.detalhe.posicoes, function () { return "base"; }) : [], Ia = Math.max(70, Fa * 3, (Ea.fim || 10) * 14), Ja = [], Ka = [];
(Ea.camadas || []).forEach(function (Ma) { Ja.push({ tipo: "prisma", base: [[-Ia, -Ia], [Ia, -Ia], [Ia, -Fa / 2 - 1], [-Ia, -Fa / 2 - 1]], y0: -Ma.ate * 100, y1: -Ma.de * 100, grupo: "solo", cor: sa(Ma.tipo) }); });
Ja.push({ tipo: "cilindro", cx: 0, cz: 0, r: Fa / 2, y0: -Ga + (Da.dBase ? Da.dBase : 0), y1: 20, grupo: "concreto" });
if (Da.dBase) Ja.push({ tipo: "cilindro", cx: 0, cz: 0, r: Da.dBase / 2, y0: -Ga, y1: -Ga + Da.dBase, grupo: "concreto" });
(Ea.spt || []).forEach(function (Ma) { Ka.push({ x: Ia + 90, y: -Ma.prof * 100, z: -Ia, texto: e(Ma.prof, 0) + " m · N " + Ma.N }); });
var La = [{ x: 0, y: 20, z: 0, texto: e(Da.carga, 0) + " kN" }];
return { solidos: Ja, barras: Ha, solo: null, pressao: null, cargas: La, rotulos: Ka, alturaPeca: Ga };
}
function ua(Da) { return !!Da.tipo && Da.tipo !== "premoldada"; }
var va = {
id: "estaca", titulo: "Estacas pelo SPT",
dados: [
{ k: "furo", rotulo: "Sondagem", tipo: "sel", grupo: "Boletim", padrao: "manual", opcoes: function () { return [["manual", "Digitar o boletim abaixo"]].concat(qa().map(function (Da) { return [Da.k, Da.rotulo]; })); } },
{ k: "spt", rotulo: "N-SPT de cada metro (1 m, 2 m, …)", tipo: "txt", ph: "3 4 6 8 12 18", grupo: "Boletim", ajuda: "usado só quando \"Digitar\" está escolhido" },
{ k: "camadas", rotulo: "Camadas de solo", tipo: "txt", ph: "0-3 argila siltosa; 3-10 areia", grupo: "Boletim" },
{ k: "na", rotulo: "Nível d'água", un: "m", tipo: "num", grupo: "Boletim" },
{ k: "tipo", rotulo: "Tipo", tipo: "sel", grupo: "Estaca", padrao: "premoldada", opcoes: [["premoldada", "Cravada, pré-moldada"], ["helice", "Hélice contínua"], ["escavada", "Escavada sem fluido (trado)"], ["escavada_fluido", "Escavada com fluido estabilizante"], ["strauss", "Strauss"], ["franki", "Franki"], ["raiz", "Raiz"]] },
{ k: "d", rotulo: "Diâmetro da estaca", un: "cm", tipo: "num", grupo: "Estaca" },
{ k: "dBase", rotulo: "Diâmetro da base alargada", un: "cm", tipo: "num", grupo: "Estaca", se: function (Da) { return Da.tipo === "franki"; }, ajuda: "vazio = o do fuste" },
{ k: "FS", rotulo: "Fator de segurança global", tipo: "num", padrao: "2", grupo: "Estaca" },
{ k: "L", rotulo: "Comprimento", un: "m", tipo: "num", grupo: "Estaca", ajuda: "vazio = o primeiro que atende a carga" },
{ k: "semPonta", rotulo: "Desprezar a resistência de ponta", tipo: "check", grupo: "Estaca", se: ua },
{ k: "caa", rotulo: "Classe de agressividade", tipo: "sel", opcoes: [["I-II", "I ou II"], ["III-IV", "III ou IV"]], padrao: "I-II", grupo: "Concreto e aço", se: ua },
{ k: "phi", rotulo: "Barras longitudinais", un: "mm", tipo: "sel", opcoes: g.slice(2), padrao: "12.5", grupo: "Concreto e aço", se: ua },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", grupo: "Concreto e aço", se: ua, ajuda: "vazio = 5" }
],
cargas: [{ k: "carga", rotulo: "Carga na estaca (característica)", un: "kN", tipo: "num" }],
entrada: function (Da) { var Ea = ra(Da); return { furo: Ea.ok ? Ea.furo : null, motivoFuro: Ea.ok ? "" : Ea.motivo, tipo: Da.tipo || "premoldada", d: c(Da.d, 0), dBase: c(Da.dBase, 0), carga: c(Da.carga, 0), FS: c(Da.FS, 2), L: c(Da.L, 0), semPonta: ua(Da) && !!Da.semPonta, caa: Da.caa || "I-II", phi: c(Da.phi, 12.5), cob: Da.cob === "" || Da.cob == null ? null : c(Da.cob, null) }; },
calcular: function (Da) { return b("FundEstaca", "./fundestaca.js").calcular(Da); },
resumo: function (Da) {
var Ea = Da.cap, Fa = [["Diâmetro", e(Da.d, 0) + " cm"], ["Comprimento", Da.L == null ? "não atingida" : e(Da.L, 2) + " m" + (Da.Lauto ? " (mínimo)" : "")]];
if (Ea) Fa.push(["Capacidade admissível", e(Ea.Qadm, 0) + " kN"], ["Aoki-Velloso (ruptura)", e(Ea.aoki.Qu, 0) + " kN"], ["Décourt-Quaresma (ruptura)", e(Ea.decourt.Qu, 0) + " kN"], ["Décourt: PL/1,3 + PP/4", e(Ea.decourt.Qparcial, 0) + " kN"], ["Tração admissível", e(Ea.Qtracao, 0) + " kN"]);
if (Da.arm) Fa.push(["Concreto", "C" + Da.arm.fck + " · " + e(Da.quantitativos.concretoM3, 2) + " m³ por estaca"], ["Armadura", Da.arm.n + " Ø" + e(Da.arm.phi, 1) + " em " + e(Da.arm.comp, 1) + " m" + (Da.arm.armada ? " (pelo cálculo)" : " (mínima)")], ["Aço", e(Da.quantitativos.acoKg, 1) + " kg por estaca"]);
var Ga = Da.curva.filter(function (Ha) { return Math.abs(Ha.L - Math.round(Ha.L)) < 1e-9; });
return q(Fa) + '<table class="nc-tab"><thead><tr><th>Ponta (m)</th><th>Aoki (kN)</th><th>Décourt (kN)</th><th>Admissível (kN)</th></tr></thead><tbody>' +
Ga.map(function (Ha) { return "<tr" + (Ha.critico ? ' class="nc-falha"' : "") + "><td>" + e(Ha.L, 0) + (Ha.critico ? "<small>solo crítico</small>" : "") + "</td><td>" + e(Ha.aoki, 0) + "</td><td>" + e(Ha.decourt, 0) + "</td><td>" + e(Ha.Qadm, 0) + "</td></tr>"; }).join("") + "</tbody></table>";
},
figuras: function (Da) {
var Ea = a.SondagemUI; if (!Ea) return [];
var Fa = Math.ceil(Da.furo.fim || 10);
return [{ titulo: "Perfil e estaca", svg: Ea.perfilSVG(Da.furo, Da.classes, { zmax: Fa, estaca: Da.L ? { L: Da.L } : null, largura: 260, altura: 460 }).replace('width="100%"', 'width="260"') },
{ titulo: "Capacidade × profundidade", svg: Ea.curvaSVG(Da.curva, { carga: Da.carga, Lnec: Da.nec.L, Lmax: Fa, critico: Da.nec.primeiroCritico }).replace('width="100%"', 'width="420"') }];
},
detalhe: function (Da) { return Da.detalhe ? p(Da.detalhe.tabela) : ""; },
cena: ta,
legenda3d: function (Da) {
return '<p class="nc-legenda">' + (Da.classes || []).map(function (Ea) { return '<i style="width:14px;background:' + Ea.cor + '"></i> ' + e(Ea.de, 1) + "–" + e(Ea.ate, 1) + " m " + f(Ea.descricao || "") + (Ea.critico ? " (crítico)" : ""); }).join(" · ") + "</p>";
},
memorial: function (Da) {
var Ea = Da.cap;
var Fa = '<table class="t"><thead><tr><th class="n">Ponta (m)</th><th class="n">Aoki-Velloso (kN)</th><th class="n">Décourt-Quaresma (kN)</th><th class="n">Admissível (kN)</th></tr></thead><tbody>' + Da.curva.filter(function (Ia) { return Math.abs(Ia.L - Math.round(Ia.L)) < 1e-9; }).map(function (Ia) { return "<tr" + (Ia.critico ? ' class="linha-falha"' : "") + '><td class="n">' + e(Ia.L, 0) + '</td><td class="n">' + e(Ia.aoki, 0) + '</td><td class="n">' + e(Ia.decourt, 0) + '</td><td class="n">' + e(Ia.Qadm, 0) + "</td></tr>"; }).join("") + "</tbody></table>";
var Ga = '<table class="t"><thead><tr><th class="n">Prof. (m)</th><th class="n">N-SPT</th></tr></thead><tbody>' + Da.furo.spt.map(function (Ia) { return '<tr><td class="n">' + e(Ia.prof, 0) + '</td><td class="n">' + Ia.N + "</td></tr>"; }).join("") + "</tbody></table>";
var Ha = b("FundEstaca", "./fundestaca.js").PROC[Da.tipo || "premoldada"];
return { titulo: "Estaca " + Ha.nome + " — " + Da.furo.id, tabela: Da.detalhe ? Da.detalhe.tabela : null, secoes: [{ titulo: "Sondagem", html: Ga }, { titulo: "Capacidade por profundidade", html: Fa + (Ea ? "<p>Adotado: L = " + e(Da.L, 2) + " m, Qadm = " + e(Ea.Qadm, 1) + " kN (ponta em " + f(Ea.camadaPonta || "-") + ").</p>" : "") }],
figuras: va.figuras(Da), quantitativos: Da.L ? [["Comprimento por estaca", e(Da.L, 2) + " m"]].concat(Da.quantitativos ? [["Concreto por estaca", e(Da.quantitativos.concretoM3, 3) + " m³"], ["Aço por estaca", e(Da.quantitativos.acoKg, 1) + " kg"]] : []) : [], fontes: ["Aoki, N.; Velloso, D. A. (1975) e Décourt, L.; Quaresma, A. R. (1978/1996), com N até 50 e o critério PL/1,3 + PP/4 (UFPR, Capacidade de carga axial de fundações profundas; UFU, Análise da capacidade de carga de estacas).", "NBR 6122:2022, Tabela 4, como reproduzida no caderno de encargos da SUDECAP/PBH; limite de ponta da estaca escavada pelo projeto de revisão de 2018."] };
},
aplicarRotulo: "Usar no bloco sobre estacas",
aplicar: function (Da) {
if (!Da.cap || !(Da.cap.Qadm > 0)) return { ok: false, msg: "Sem capacidade calculada para levar ao bloco." };
var Ea = {}; try { Ea = JSON.parse(a.localStorage.getItem("raerp:fundacoes:bloco") || "{}") || {}; } catch (Fa) { Ea = {}; }
Ea.Radm = d(Math.floor(Da.cap.Qadm)); Ea.dEstaca = d(Da.d); Ea.Lest = d(Da.L); Ea.tipoEstaca = !Da.tipo || Da.tipo === "premoldada" ? "premoldada" : "moldada";
try { a.localStorage.setItem("raerp:fundacoes:bloco", JSON.stringify(Ea)); } catch (Fa) { return { ok: false, msg: "Não consegui guardar os dados do bloco." }; }
Aa(xa);
return { ok: true, msg: "Estaca levada ao bloco: Ø" + Ea.dEstaca + " cm, " + Ea.Lest + " m, " + Ea.Radm + " kN." };
}
};
function wa(Da) {
var Ea = Da.dims, Fa = b("NativArmadura", "./nativarmadura.js"), Ga = [{ tipo: "prisma", base: Fa.ret(Ea.Bx + 10, Ea.Wz + 10), y0: -Ea.lastro, y1: 0, grupo: "lastro" }];
Da.detalhe.concreto.forEach(function (Ja, Ka) {
if (Ja.tipo === "cilindro") Ga.push({ tipo: "cilindro", cx: Ja.cx, cz: Ja.cz, r: Ja.r, y0: Ja.y0, y1: Ja.y1, grupo: "concreto" });
else Ga.push({ tipo: "prisma", base: Ja.base, y0: Ja.y0, y1: Ja.y1, grupo: Ka === 0 ? "concreto" : "pilar" });
});
var Ha = Da.detalhe.concreto.filter(function (Ja) { return Ja.tipo === "cilindro"; })[0], Ia = Ha ? -Ha.y0 : 90;
return { solidos: Ga, barras: n(Da.detalhe.posicoes, function (Ja) { return /espera|estribo das esperas/.test(Ja.nome) ? "pilar" : "base"; }),
solo: { x: Ea.Bx / 2 + 60, z: Ea.Wz / 2 + 60, y: Ea.h + 30, prof: Ia + 55 }, pressao: null,
cargas: [{ x: 0, y: Ea.h + 40, z: 0, texto: "N = " + e(Da.entradaN, 0) + " kN" }].concat(Da.estacas.map(function (Ja) { return { x: Ja.u, y: -Ia, z: Ja.w, texto: e(Ja.R, 0) + " kN", sobe: true }; })),
alvoY: Ea.h / 2, alturaPeca: Ea.h };
}
var xa = {
id: "bloco", titulo: "Bloco sobre estacas",
dados: [
{ k: "ap", rotulo: "Pilar: lado ap (direção A)", un: "cm", tipo: "num", grupo: "Pilar" }, { k: "bp", rotulo: "Pilar: lado bp (direção B)", un: "cm", tipo: "num", grupo: "Pilar" },
{ k: "phiPilar", rotulo: "Bitola do pilar", un: "mm", tipo: "sel", opcoes: g.slice(2), padrao: "12.5", grupo: "Pilar" }, { k: "nPilar", rotulo: "Nº de barras do pilar", tipo: "num", grupo: "Pilar", ajuda: "para desenhar as esperas" },
{ k: "gancho", rotulo: "Barras do pilar com gancho", tipo: "check", padrao: true, grupo: "Pilar" },
{ k: "tipoEstaca", rotulo: "Estaca", tipo: "sel", opcoes: [["premoldada", "Pré-moldada"], ["moldada", "Moldada no local"]], padrao: "premoldada", grupo: "Estaca" },
{ k: "dEstaca", rotulo: "Diâmetro", un: "cm", tipo: "num", grupo: "Estaca" },
{ k: "Radm", rotulo: "Carga admissível de uma estaca", un: "kN", tipo: "num", grupo: "Estaca", ajuda: "do laudo, da sondagem ou do fabricante" },
{ k: "Lest", rotulo: "Comprimento", un: "m", tipo: "num", grupo: "Estaca", ajuda: "para o quantitativo e o modelo" },
{ k: "nEstacas", rotulo: "Número de estacas", tipo: "sel", opcoes: [["0", "Automático"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]], padrao: "0", grupo: "Estaca" },
{ k: "esp", rotulo: "Espaçamento entre eixos", un: "cm", tipo: "num", grupo: "Estaca", ajuda: "vazio = mínimo (2,5 Ø pré-moldada; 3 Ø moldada; com 5 estacas, até a do meio)" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4", grupo: "Materiais" },
{ k: "h", rotulo: "Altura do bloco", un: "cm", tipo: "num", grupo: "Cálculo", ajuda: "vazio = calcular pela inclinação da biela" },
{ k: "kmaj", rotulo: "Kmaj (peso do bloco e solo)", tipo: "num", grupo: "Cálculo", ajuda: "vazio = 1,10" }
],
cargas: [
{ k: "N", rotulo: "Carga vertical característica N", un: "kN", tipo: "num" },
{ k: "MA", rotulo: "Momento na direção A", un: "kN·m", tipo: "num", ajuda: "carrega mais as estacas do lado +A" }, { k: "MB", rotulo: "Momento na direção B", un: "kN·m", tipo: "num" },
{ k: "HA", rotulo: "Força horizontal em A", un: "kN", tipo: "num", ajuda: "no topo do bloco" }, { k: "HB", rotulo: "Força horizontal em B", un: "kN", tipo: "num" }
],
acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: l }],
acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: m }],
entrada: function (Da) {
return { pilar: { ap: c(Da.ap, 0), bp: c(Da.bp, 0), phi: c(Da.phiPilar, 12.5), gancho: !!Da.gancho, n: c(Da.nPilar, 0) },
cargas: { N: c(Da.N, 0), MA: c(Da.MA, 0), MB: c(Da.MB, 0), HA: c(Da.HA, 0), HB: c(Da.HB, 0) },
estaca: { tipo: Da.tipoEstaca || "premoldada", d: c(Da.dEstaca, 0), Radm: c(Da.Radm, 0), L: c(Da.Lest, 0), n: c(Da.nEstacas, 0), e: c(Da.esp, 0) },
mat: { fck: c(Da.fck, 25), cob: c(Da.cob, 4) }, geo: { h: c(Da.h, 0) }, opc: { kmaj: Da.kmaj === "" || Da.kmaj == null ? null : c(Da.kmaj, null) } };
},
calcular: function (Da) { var Ea = b("FundBloco", "./fundbloco.js").calcular(Da); if (Ea.ok) Ea.entradaN = Da.cargas.N; return Ea; },
resumo: function (Da) {
var Ea = Da.dims, Fa = Da.quantitativos, Ga = Da.detalhe.tabela ? Da.detalhe.tabela.linhas.filter(function (Ia) { return Ia.nome.indexOf("tirante") === 0; }) : [];
var Ha = [["Estacas", Da.n + " × Ø" + e(Ea.de, 0) + " cm"], ["Bloco A × B × h", Ea.Bx + " × " + Ea.Wz + " × " + Ea.h + " cm"], ["Altura útil d", e(Ea.d, 0) + " cm"], ["Estaca mais carregada", e(Da.Rmax, 0) + " / " + e(Da.Radm, 0) + " kN"]];
if (Da.biela) Ha.push(["Ângulo da biela", e(Da.biela.alfa, 1) + "°"]);
Ga.forEach(function (Ia) { Ha.push([Ia.nome.replace("tirante ", "Tirante "), Ia.qtd + " Ø" + e(Ia.phi, Ia.phi % 1 ? 1 : 0)]); });
Ha.push(["Concreto do bloco", e(Fa.concretoM3, 2) + " m³"], ["Aço do bloco", e(Fa.acoKg, 1) + " kg"]);
if (Fa.estacasM) Ha.push(["Estacas", e(Fa.estacasM, 1) + " m"]);
return q(Ha) + '<table class="nc-tab"><thead><tr><th>Estaca</th><th>x (cm)</th><th>z (cm)</th><th>Carga (kN)</th></tr></thead><tbody>' +
Da.estacas.map(function (Ia, Ja) { return "<tr><td>E" + (Ja + 1) + "</td><td>" + e(Ia.u, 0) + "</td><td>" + e(Ia.w, 0) + "</td><td>" + e(Ia.R, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
},
detalhe: function (Da) { return p(Da.detalhe.tabela); },
figuras: function (Da) { var Ea = b("FundBlocoDesenho", "./fundblocodesenho.js"); return [{ titulo: "Planta com a carga em cada estaca", svg: Ea.planta(Da) }, { titulo: "Corte com bielas e tirante", svg: Ea.corte(Da) }]; },
cena: wa,
legenda3d: function () { return '<p class="nc-vazio">Setas de baixo: carga em cada estaca. Estacas cortadas para caber na cena.</p>'; },
memorial: function (Da) {
var Ea = b("FundDados", "./funddados.js"), Fa = Da.dims, Ga = Da.quantitativos, Ha = Da.biela;
function Ia(Ma) { return '<table class="t ficha"><tbody>' + Ma.map(function (Na) { return "<tr><td>" + Na[0] + "</td><td>" + Na[1] + "</td></tr>"; }).join("") + "</tbody></table>"; }
var Ja = [{ titulo: "Geometria", html: Ia([["Bloco A × B × h", Fa.Bx + " × " + Fa.Wz + " × " + Fa.h + " cm"], ["Altura útil d / d'", e(Fa.d, 1) + " / " + e(Fa.dL, 1) + " cm (faixa da fonte " + e(Fa.faixaD[0], 1) + " a " + e(Fa.faixaD[1], 1) + ")"], ["Pilar ap × bp", Fa.ap + " × " + Fa.bp + " cm"], ["Estacas", Da.n + " × Ø" + e(Fa.de, 0) + " cm, e = " + e(Fa.e, 0) + " cm"]]) },
{ titulo: "Carga nas estacas", html: '<table class="t"><thead><tr><th>Estaca</th><th class="n">x (cm)</th><th class="n">z (cm)</th><th class="n">R (kN)</th></tr></thead><tbody>' + Da.estacas.map(function (Ma, Na) { return "<tr><td>E" + (Na + 1) + '</td><td class="n">' + e(Ma.u, 0) + '</td><td class="n">' + e(Ma.w, 0) + '</td><td class="n">' + e(Ma.R, 1) + "</td></tr>"; }).join("") + "</tbody></table><p>Nd = γf·n·Rmáx = " + e(Da.Nd, 0) + " kN.</p>" }];
if (Ha) Ja.push({ titulo: "Bielas", html: Ia([["α", e(Ha.alfa, 2) + "°"], ["σ junto ao pilar / limite", e(Ha.sigPil, 1) + " / " + e(Ha.limPil, 1) + " MPa"], ["σ junto à estaca / limite", e(Ha.sigEst, 1) + " / " + e(Ha.limEst, 1) + " MPa"]]) });
var Ka = Da.tirantes, La = Ka.principais.map(function (Ma) { return ["Tirante " + Ma.nome, e(Ma.As, 2) + " cm²"]; });
if (Ka.fretagem != null) La.push(["Fretagem (estribos horizontais)", e(Ka.fretagem, 2) + " cm²"]);
if (Ka.suspensao != null) La.push(["Suspensão total / por face", e(Ka.suspensao, 2) + " / " + e(Ka.suspensaoFace, 2) + " cm²"]);
if (Ka.malha != null) La.push(["Malha inferior (cada direção)", e(Ka.malha, 2) + " cm²"]);
if (Ka.superior != null) La.push(["Armadura superior", e(Ka.superior, 2) + " cm²"]);
if (Ka.peleFace != null) La.push(["Pele", e(Ka.peleFace, 2) + " " + Ka.peleModo]);
Ja.push({ titulo: "Armaduras calculadas", html: Ia(La) });
return { titulo: "Bloco sobre " + Da.n + " estaca(s)", tabela: Da.detalhe.tabela, secoes: Ja, figuras: xa.figuras(Da),
quantitativos: [["Concreto do bloco", e(Ga.concretoM3, 3) + " m³"], ["Lastro de concreto magro", e(Ga.lastroM3, 3) + " m³"], ["Fôrma", e(Ga.formaM2, 2) + " m²"], ["Aço do bloco (sem perdas)", e(Ga.acoKg, 1) + " kg"]].concat(Ga.estacasM ? [["Estacas", e(Ga.estacasM, 1) + " m (" + e(Ga.concretoEstacasM3, 2) + " m³)"]] : []),
fontes: Ea ? Object.keys(Ea.fontes).map(function (Ma) { return Ea.fontes[Ma]; }) : [] };
},
aplicar: function (Da, Ea) {
if (!(Da.dims.L > 0)) return { ok: false, msg: "Informe o comprimento da estaca para levar o bloco ao modelo." };
return s(b("FundPonte", "./fundponte.js").opBloco, Da, Ea, "Bloco " + Da.dims.Bx + " × " + Da.dims.Wz + " × " + Da.dims.h + " cm sobre " + Da.n + " estaca(s)");
}
};
var ya = [["pilar", "Pilar"], ["viga", "Viga"], ["laje", "Laje maciça"], ["estaca", "Estaca"]];
var za = {
id: "armaduras", titulo: "Armaduras paramétricas",
dados: [
{ k: "peca", rotulo: "Peça", tipo: "sel", opcoes: ya, padrao: "pilar" },
{ k: "b", rotulo: "b / bw / lx / diâmetro", un: "cm", tipo: "num", padrao: "20" }, { k: "h", rotulo: "h / ly", un: "cm", tipo: "num", padrao: "40", ajuda: "pilar e viga: altura da seção; laje: vão ly" },
{ k: "L", rotulo: "Comprimento / altura / espessura", un: "cm", tipo: "num", padrao: "280", ajuda: "pilar: altura; viga: vão; laje: espessura; estaca: comprimento" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "2,5" },
{ k: "phi", rotulo: "Bitola principal", un: "mm", tipo: "sel", opcoes: g, padrao: "12.5" }, { k: "n1", rotulo: "Barras (face b / inferior / total)", tipo: "num", padrao: "2" }, { k: "n2", rotulo: "Barras (face h / superior)", tipo: "num", padrao: "3" },
{ k: "phiT", rotulo: "Bitola do estribo / distribuição", un: "mm", tipo: "sel", opcoes: [["5", "5"]].concat(g.slice(0, 3)), padrao: "5" }, { k: "s", rotulo: "Espaçamento", un: "cm", tipo: "num", padrao: "15" }
],
cargas: [],
entrada: function (Da) { return { peca: Da.peca || "pilar", b: c(Da.b, 20), h: c(Da.h, 40), L: c(Da.L, 280), cob: c(Da.cob, 2.5), phi: c(Da.phi, 12.5), n1: c(Da.n1, 2), n2: c(Da.n2, 3), phiT: c(Da.phiT, 5), s: c(Da.s, 15) }; },
calcular: function (Da) {
var Ea = b("NativArmadura", "./nativarmadura.js"), Fa = b("NativCalc", "./nativcalc.js"), Ga;
if (!(Da.b > 0 && Da.h > 0 && Da.L > 0 && Da.s > 0)) return Fa.invalido("armaduras", "Informe as dimensões e o espaçamento.");
if (Da.peca === "viga") Ga = Ea.viga({ bw: Da.b, h: Da.h, vao: Da.L, apoio: Da.b, cob: Da.cob, nInf: Da.n1, phiInf: Da.phi, nSup: Da.n2, phiSup: Da.phi, phiT: Da.phiT, s: Da.s });
else if (Da.peca === "laje") Ga = Ea.laje({ lx: Da.b, ly: Da.h, h: Da.L, cob: Da.cob, phiX: Da.phi, sX: Da.s, phiY: Da.phi, sY: Da.s });
else if (Da.peca === "estaca") Ga = Ea.estaca({ d: Da.b, comp: Da.L, cob: Da.cob, nBarras: Da.n1, phi: Da.phi, phiT: Da.phiT, passo: Da.s });
else Ga = Ea.pilar({ b: Da.b, h: Da.h, altura: Da.L, cob: Da.cob, phi: Da.phi, nx: Da.n1, nz: Da.n2, phiT: Da.phiT, s: Da.s });
var Ha = Fa.novo("armaduras");
Ha.aviso("Geometria de armadura para desenho e quantitativo: não é dimensionamento. A armadura vem do cálculo da peça.");
var Ia = Ha.fechar({ assinatura: Fa.assinatura(Da), familia: Ga, peca: Da.peca });
Ia.situacao = "Só desenho e quantitativo";
return Ia;
},
resumo: function (Da) { var Ea = Da.familia; return q([["Aço (sem perdas)", e(Ea.tabela.totalKg, 1) + " kg"], ["Concreto", e(Ea.volumeM3, 3) + " m³"], ["Taxa", e(Ea.taxaKgM3, 0) + " kg/m³"]]) + p(Ea.tabela); },
detalhe: function (Da) { return p(Da.familia.tabela); },
cena: function (Da) {
var Ea = Da.familia, Fa = Ea.concreto[0], Ga = Fa.y1, Ha = Fa.tipo === "cilindro" ? Fa.r : Math.max.apply(null, Fa.base.map(function (Ia) { return Math.max(Math.abs(Ia[0]), Math.abs(Ia[1])); }));
return { solidos: [{ tipo: Fa.tipo, base: Fa.base, r: Fa.r, cx: Fa.cx, cz: Fa.cz, y0: Fa.y0, y1: Fa.y1, grupo: "concreto" }], barras: n(Ea.posicoes), alvoY: Ga / 2, alturaPeca: Ga, cargas: [],
solo: { x: Ha + 40, z: Ha + 40, y: 0, prof: 5 } };
},
memorial: function (Da) { return { titulo: "Armadura — " + Da.peca, tabela: Da.familia.tabela, secoes: [], figuras: [], quantitativos: [["Concreto", e(Da.familia.volumeM3, 3) + " m³"], ["Aço (sem perdas)", e(Da.familia.tabela.totalKg, 1) + " kg"]], fontes: [] }; }
};
function Aa(Da) {
if (!k()) { try { a.BimShell.status("A disciplina Estrutura não está liberada nesta licença."); } catch (Ea) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(Da) : null;
}
function Ba(Da) {
var Ea = a.BimRibbon; if (!Ea || !Da) return false;
Ea.acrescentar("estrutura", "Estrutura", "Fundações e armaduras", [
{ id: "fund-sapata", rotulo: "Sapata\nisolada", icone: "calculadora", grande: true, dica: "Dimensiona a sapata isolada (área pelo σadm, rigidez, flexão CEB-70 ou bielas, excentricidade, punção, estabilidade), mostra a armadura e a pressão no solo em 3D, gera o memorial e leva ao modelo. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "fund-bloco", rotulo: "Bloco sobre\nestacas", icone: "calculadora", grande: true, dica: "Bloco de 1 a 6 estacas: carga em cada estaca, altura pela inclinação da biela (Blévot), tensões, tirantes, armaduras complementares e ancoragem, com 3D, memorial e modelo. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "fund-corrida", rotulo: "Sapata corrida\ne associada", icone: "calculadora", grande: true, dica: "Sapata corrida sob parede, sapata de divisa com viga de equilíbrio e sapata associada de dois pilares: dimensionamento, armadura em 3D, desenhos, diagramas e memorial." },
{ id: "fund-baldrame", rotulo: "Baldrame", icone: "calculadora", grande: true, dica: "Viga baldrame contínua: cargas da parede, momentos e cortantes com cargas alternadas, armadura em 3D, elevação, memorial e a seção levada ao modelo. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "fund-tubulao", rotulo: "Tubulão", icone: "calculadora", grande: true, dica: "Tubulão a céu aberto: fuste e base alargada (circular ou falsa elipse) pelo σadm, limites da NR-18 e da NBR 6122, arranque, 3D, desenhos e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "fund-radier", rotulo: "Radier", icone: "calculadora", grande: true, dica: "Radier retangular sobre base elástica: pressão no solo, recalque, momentos, malhas e reforços, punção, mapas de cores, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "fund-recalque", rotulo: "Recalque", icone: "calculadora", grande: true, dica: "Recalque imediato e por adensamento de uma ou duas sapatas, em camadas de solo, com distorção, 3D do perfil e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "fund-estaca", rotulo: "Estaca\npelo SPT", icone: "calculadora", grande: true, dica: "Estaca cravada: comprimento e capacidade por Aoki-Velloso e Décourt-Quaresma a partir do boletim SPT (da obra ou digitado), com 3D do perfil, memorial e envio ao bloco. Estimativa — confirmar com prova de carga." },
{ id: "nativ-armaduras", rotulo: "Armaduras\nparamétricas", icone: "estrutura", grande: true, dica: "Pilar, viga, laje e estaca: armadura em 3D, tabela de aço e peso a partir das medidas e bitolas informadas." }]);
Da["fund-sapata"] = function () { Aa(t); return true; };
Da["fund-bloco"] = function () { Aa(xa); return true; };
Da["fund-corrida"] = function () { Aa(N); return true; };
Da["fund-baldrame"] = function () { Aa(ba); return true; };
Da["fund-tubulao"] = function () { Aa(fa); return true; };
Da["fund-radier"] = function () { Aa(ka); return true; };
Da["fund-recalque"] = function () { Aa(pa); return true; };
Da["fund-estaca"] = function () { Aa(va); return true; };
Da["nativ-armaduras"] = function () { Aa(za); return true; };
if (a.ConcEspUI) a.ConcEspUI.registrar(Da);
return true;
}
var Ca = { usarCorrida: E, inverterPar: F, cargasCorrida: G, aplicarCorrida: I, RECALQUE: pa, cenaRecalque: na, usarSapataRecalque: ma, RADIER: ka, cenaRadier: ia, usarRadier: ha, TUBULAO: fa, cenaTubulao: da, BALDRAME: ba, cenaBaldrame: $, usarBaldrames: _, SAPATA: t, BLOCO: xa, CORRIDA: N, ESTACA: va, cenaCorrida: J, cenaEstaca: ta, ARMADURAS: za, cenaSapata: o, cenaBloco: wa, registrar: Ba, abrir: Aa, contexto: h, usarSelecao: l, puxarCargas: m };
a.FundUI = Ca;
if (typeof module !== "undefined" && module.exports) module.exports = Ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
