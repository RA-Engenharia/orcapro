/*RA:1bc40cdd5c78484f027b6b6f9ee09c04:84c07b5dc2ec66521a1737d526f621fc*/
(function (a) {
"use strict";
function b(Q, R) { if (a[Q]) return a[Q]; if (typeof require === "function") { try { return require(R); } catch (S) { } } return null; }
function c(Q, R) { if (Q == null || Q === "") return R; var S = Number(String(Q).replace(",", ".")); return isFinite(S) ? S : R; }
function d(Q) { return c(Q, null); }
function e(Q) { return Q == null || (typeof Q === "number" && !isFinite(Q)) ? "" : String(Q).replace(".", ","); }
function f(Q, R) { if (Q == null || !isFinite(Q)) return "-"; return (Math.round(Q * Math.pow(10, R)) / Math.pow(10, R)).toFixed(R).replace(".", ","); }
function g(Q) { return Q == null || !isFinite(Q) || Q >= 999 ? "> 999" : f(Q, 2); }
function h(Q) { return String(Q == null ? "" : Q).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(Q) { return '<div class="nc-destaques">' + Q.map(function (R) { return "<div><span>" + h(R[0]) + "</span><b>" + h(R[1]) + "</b></div>"; }).join("") + "</div>"; }
function j(Q, R) { return '<table class="nc-tab"><thead><tr>' + Q.map(function (S) { return "<th>" + h(S) + "</th>"; }).join("") + "</tr></thead><tbody>" + R.map(function (S) { return "<tr>" + S.map(function (T) { return "<td>" + h(T) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
function k() {
var Q = a.BIM, R = b("InfCont", "./infcont.js"); if (!Q || !Q.editarOps || !R) return [];
try { return R.ultimas(Q.editarOps().filter(function (S) { return R.ehCont(S); })).filter(function (S) { return S.muro; }); } catch (S) { return []; }
}
function l() {
var Q = k();
return [["", Q.length ? "escolha a seção" : "nenhuma seção com muro no modelo"]].concat(Q.map(function (R) { return [R.id, R.nome || "Contenção " + R.id]; }));
}
function m(Q) {
var R = b("ContMuro", "./contmuro.js"), S = k().filter(function (U) { return U.id === Q.secao; })[0];
if (!S) return { erro: "Escolha no campo \"Seção do modelo\" uma seção com muro (criada em Estabilidade de taludes)." };
var T = R.entradaDaOp(S);
if (!T) return { erro: "A seção está sem a cota da base do muro." };
if (T.camadas.length > 8) return { erro: "A seção tem mais de 8 camadas: esta janela trabalha com até 8." };
return { valores: o(T), msg: "Dados de \"" + (S.nome || S.id) + "\" (alturas relativas à base do muro). A seção do modelo não muda." };
}
var n = ["H", "B", "tc", "ar", "bp", "tb", "ts", "tsb", "D", "gamma", "deltaBase", "adesaoBase", "sigAdm", "passivoFator", "fsTomb", "fsDesliz", "fsGlobal", "delta", "beta", "q", "na", "fundo", "comprimento"];
function o(Q) {
var R = {};
n.forEach(function (U) { R[U] = e(Q[U]); });
R.tipo = Q.tipo || "gravidade"; R.teoria = Q.teoria === "coulomb" ? "coulomb" : "rankine"; R.alinhar = Q.alinhar === "frente" ? "frente" : "tardoz";
R.passivo = Q.passivo === true; R.passivoNoTombamento = Q.passivoNoTombamento === true; R.desprezarCoesao = Q.desprezarCoesao === true;
R.fonteFS = Q.fonteFS || ""; R.trinca = Q.trinca || "";
R.degraus = (Q.degraus || []).map(function (U) { return e(U.w) + "x" + e(U.h); }).join("; ");
R.nCam = String(Math.max(1, Q.camadas.length));
for (var S = 1; S <= 8; S++) {
var T = Q.camadas[S - 1] || {};
["nome", "topo", "gamma", "gsat", "c", "phi"].forEach(function (U) { R["c" + S + "_" + U] = U === "nome" ? (T.nome || "") : e(T[U]); });
}
return R;
}
function p(Q) { return String(Q || "").split(";").map(function (R) { var S = R.split(/[x×]/); return { w: c(S[0], NaN), h: c(S[1], NaN) }; }).filter(function (R) { return R.w > 0 && R.h > 0; }); }
var q = { k: "trinca", rotulo: "Trinca de tração no topo", tipo: "sel", opcoes: [["", "Automática, seca"], ["agua", "Automática, cheia d'água"], ["nao", "Não considerar"]], padrao: "", grupo: "Ruptura global", ajuda: "em solo coesivo o topo abre; cheia d'água é o caso da chuva" };
var r = function (Q) { return function (R) { return (R.tipo || "gravidade") === Q; }; };
var s = function (Q) { return Q.tipo === "flexao"; };
var t = (function () {
var Q = [{ k: "nCam", rotulo: "Número de camadas", tipo: "sel", opcoes: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]], padrao: "1", grupo: "Solo (de cima para baixo)", ajuda: "a última camada continua abaixo da base: é o solo de fundação" }];
var R = function (T) {
var U = "Camada " + T + (T === 1 ? " (de cima)" : ""), V = function (X) { return c(X.nCam, 1) >= T; };
var W = [{ k: "c" + T + "_nome", rotulo: "Nome", tipo: "txt", grupo: U, se: V }];
if (T > 1) W.push({ k: "c" + T + "_topo", rotulo: "Começa na altura", un: "m", tipo: "num", grupo: U, se: V, ajuda: "acima da base do muro; negativo = abaixo" });
W.push({ k: "c" + T + "_gamma", rotulo: "Peso específico γ", un: "kN/m³", tipo: "num", grupo: U, se: V },
{ k: "c" + T + "_gsat", rotulo: "γ saturado", un: "kN/m³", tipo: "num", grupo: U, se: V, ajuda: "só com água" },
{ k: "c" + T + "_c", rotulo: "Coesão c'", un: "kPa", tipo: "num", grupo: U, se: V },
{ k: "c" + T + "_phi", rotulo: "Atrito φ'", un: "°", tipo: "num", grupo: U, se: V });
return W;
};
for (var S = 1; S <= 8; S++) Q = Q.concat(R(S));
return Q;
})();
var u = {
id: "muro-contencao", titulo: "Muro de contenção",
dados: [
{ k: "secao", rotulo: "Seção do modelo", tipo: "sel", opcoes: l, grupo: "Modelo (opcional)" },
{ k: "tipo", rotulo: "Tipo de muro", tipo: "sel", opcoes: [["gravidade", "Gravidade"], ["flexao", "Flexão (L ou T)"], ["gabiao", "Gabião"]], padrao: "gravidade", grupo: "Muro" },
{ k: "H", rotulo: "Altura total H", un: "m", tipo: "num", grupo: "Muro", se: function (Q) { return Q.tipo !== "gabiao"; } },
{ k: "B", rotulo: "Largura da base B", un: "m", tipo: "num", grupo: "Muro", se: function (Q) { return Q.tipo !== "gabiao"; } },
{ k: "tc", rotulo: "Largura do topo", un: "m", tipo: "num", grupo: "Muro", se: r("gravidade") },
{ k: "ar", rotulo: "Inclinação do tardoz (recuo no topo)", un: "m", tipo: "num", grupo: "Muro", se: r("gravidade") },
{ k: "bp", rotulo: "Ponta (frente do fuste)", un: "m", tipo: "num", grupo: "Muro", se: s },
{ k: "tb", rotulo: "Espessura da sapata", un: "m", tipo: "num", grupo: "Muro", se: s },
{ k: "ts", rotulo: "Fuste no topo", un: "m", tipo: "num", grupo: "Muro", se: s },
{ k: "tsb", rotulo: "Fuste na base", un: "m", tipo: "num", grupo: "Muro", se: s },
{ k: "degraus", rotulo: "Degraus (largura x altura, de baixo para cima)", tipo: "txt", grupo: "Muro", se: r("gabiao"), ph: "2x1; 1,5x1; 1x1" },
{ k: "alinhar", rotulo: "Face alinhada", tipo: "sel", opcoes: [["tardoz", "Tardoz (degraus na frente)"], ["frente", "Frente (degraus no aterro)"]], padrao: "tardoz", grupo: "Muro", se: r("gabiao") },
{ k: "D", rotulo: "Pé enterrado D (terreno da frente)", un: "m", tipo: "num", grupo: "Muro" },
{ k: "comprimento", rotulo: "Comprimento do muro", un: "m", tipo: "num", grupo: "Muro", ajuda: "vazio = quantitativos por metro" },
{ k: "gamma", rotulo: "Peso específico do muro", un: "kN/m³", tipo: "num", grupo: "Material e base", ajuda: "concreto armado: 25 (NBR 6120); gabião: γ da caixa cheia, já com os vazios" },
{ k: "deltaBase", rotulo: "Atrito base–solo δ", un: "°", tipo: "num", grupo: "Material e base" }, { k: "adesaoBase", rotulo: "Adesão na base", un: "kPa", tipo: "num", grupo: "Material e base", ajuda: "vazio = zero" },
{ k: "sigAdm", rotulo: "σ admissível do solo da base", un: "kPa", tipo: "num", grupo: "Material e base", ajuda: "do laudo (100 kPa = 1,0 kgf/cm²)" },
{ k: "fsTomb", rotulo: "FS mínimo ao tombamento", tipo: "num", grupo: "Critérios (do projetista)" }, { k: "fsDesliz", rotulo: "FS mínimo ao deslizamento", tipo: "num", grupo: "Critérios (do projetista)" },
{ k: "fsGlobal", rotulo: "FS mínimo à ruptura global", tipo: "num", grupo: "Critérios (do projetista)" }, { k: "fonteFS", rotulo: "Fonte dos FS", tipo: "txt", grupo: "Critérios (do projetista)", ph: "ex.: NBR 11682, tabela ..." },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Concreto armado", se: s },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4", grupo: "Concreto armado", se: s }
],
cargas: [
{ k: "q", rotulo: "Sobrecarga sobre o aterro q", un: "kPa", tipo: "num", grupo: "Aterro" }, { k: "beta", rotulo: "Talude do aterro β", un: "°", tipo: "num", grupo: "Aterro" },
{ k: "na", rotulo: "Nível d'água no aterro", un: "m", tipo: "num", grupo: "Aterro", ajuda: "altura acima da base; vazio = sem água" },
{ k: "teoria", rotulo: "Teoria do empuxo", tipo: "sel", opcoes: [["rankine", "Rankine"], ["coulomb", "Coulomb (só gravidade)"]], padrao: "rankine", grupo: "Empuxo" },
{ k: "delta", rotulo: "Atrito solo–muro δ", un: "°", tipo: "num", grupo: "Empuxo", se: function (Q) { return Q.teoria === "coulomb"; } },
{ k: "desprezarCoesao", rotulo: "Desprezar a coesão no empuxo (a favor da segurança)", tipo: "check", padrao: true, grupo: "Empuxo" },
{ k: "passivo", rotulo: "Contar o empuxo passivo na frente", tipo: "check", grupo: "Empuxo" },
{ k: "passivoFator", rotulo: "Fator de redução do passivo (0 a 1)", tipo: "num", grupo: "Empuxo", se: function (Q) { return !!Q.passivo; } },
{ k: "passivoNoTombamento", rotulo: "Passivo também no tombamento", tipo: "check", grupo: "Empuxo", se: function (Q) { return !!Q.passivo; } },
{ k: "fundo", rotulo: "Profundidade da busca global abaixo da base", un: "m", tipo: "num", grupo: "Ruptura global", ajuda: "vazio = a altura do muro" },
q
].concat(t),
acoesDados: [{ rotulo: "Puxar os dados da seção escolhida", fn: m }],
entrada: function (Q) {
var R = { tipo: Q.tipo || "gravidade", teoria: Q.teoria === "coulomb" ? "coulomb" : "rankine", alinhar: Q.alinhar === "frente" ? "frente" : "tardoz",
passivo: !!Q.passivo, passivoNoTombamento: !!Q.passivoNoTombamento, desprezarCoesao: !!Q.desprezarCoesao, fonteFS: Q.fonteFS || "",
degraus: p(Q.degraus), fck: c(Q.fck, 25), cob: c(Q.cob, 4), trinca: Q.trinca || "" };
n.forEach(function (T) { R[T] = d(Q[T]); });
R.camadas = [];
for (var S = 1; S <= Math.max(1, c(Q.nCam, 1)); S++) R.camadas.push({ nome: Q["c" + S + "_nome"] || "", topo: S > 1 ? d(Q["c" + S + "_topo"]) : null, gamma: d(Q["c" + S + "_gamma"]), gsat: d(Q["c" + S + "_gsat"]), c: d(Q["c" + S + "_c"]), phi: d(Q["c" + S + "_phi"]) });
return R;
},
calcular: function (Q) {
var R = Q.camadas.filter(function (S, T) { return T && S.topo == null; });
if (R.length) return b("NativCalc", "./nativcalc.js").invalido("contmuro", "Informe a altura onde começa cada camada abaixo da primeira.");
return b("ContMuro", "./contmuro.js").calcular(Q);
},
resumo: function (Q) {
var R = Q.detalhe, S = R.ver, T = Q.quantitativos, U = T.porMetro ? " /m" : "";
return i([["Tombamento FS", g(S.tombamento.FS)], ["Deslizamento FS", g(S.deslizamento.FS)], ["Ruptura global FS", R.global && R.global.ok ? g(R.global.FS) : "-"],
["Tensão máxima na base", isFinite(S.base.sigMax) ? f(S.base.sigMax, 0) + " kPa" : "fora da base"], ["Empuxo (horizontal)", f(S.forcas.Eh + S.forcas.Ew, 1) + " kN/m"],
["Volume do muro", f(T.concretoM3, 2) + " m³" + U], ["Fôrma", Q.entrada.tipo === "gabiao" ? "-" : f(T.formaM2, 1) + " m²" + U]].concat(T.acoKg != null ? [["Aço CA-50", f(T.acoKg, 0) + " kg" + U]] : []));
},
detalhe: function (Q) {
var R = Q.detalhe, S = R.ver, T = S.forcas;
var U = "<h4>Forças na base (por metro)</h4>" + j(["Parcela", "Força (kN/m)", "Braço do pé (m)"], T.pesos.map(function (V) { return [V.tipo === "muro" ? "Peso do muro" : "Solo sobre a base", f(V.W, 2), f(V.x, 2)]; })
.concat([["Empuxo vertical Ev", f(T.Ev, 2), f(T.xE, 2)], ["Subpressão U", "-" + f(T.U, 2), "-"], ["Empuxo horizontal Eh", f(T.Eh, 2), "altura " + f(T.yE, 2)], ["Água Ew", f(T.Ew, 2), "altura " + f(S.empuxo.yW, 2)]]));
U += "<h4>Coeficiente de empuxo</h4>" + j(["Camada", "Ka"], S.empuxo.K.map(function (V) { return [V.camada || "-", f(V.K, 4)]; }));
if (R.tabela) U += "<h4>Armadura</h4>" + j(["Posição", "Ø (mm)", "Qtd.", "Comp. (cm)", "kg"], R.tabela.linhas.map(function (V) { return [V.id + " — " + V.elemento + ": " + V.nome, f(V.phi, 1), String(V.qtd), f(V.comprimentoCm, 0), f(V.kg, 1)]; }).concat([["Total sem perdas", "", "", "", f(R.tabela.totalKg, 1)]]));
return U;
},
cena: function (Q) { return b("ContMuro", "./contmuro.js").cena(Q); },
figuras: function (Q) { return b("ContMuro", "./contmuro.js").figuras(Q); },
legenda3d: function () { return '<p class="nc-vazio">Vermelho: pressão do aterro no plano do calcanhar (e a água). Embaixo da base: pressão no solo. O solo está cortado ao meio para a seção aparecer.</p>'; },
memorial: function (Q) {
var R = Q.detalhe, S = Q.quantitativos, T = R.ver, U = S.porMetro ? " (por metro de muro)" : " (" + f(S.L, 2) + " m)";
var V = j(["Camada", "Começa em (m)", "γ / γsat (kN/m³)", "c' (kPa)", "φ' (°)"], Q.entrada.camadas.map(function (X, Y) { return [X.nome || "camada " + (Y + 1), Y ? f(X.topo, 2) : "superfície", f(X.gamma, 1) + (X.gsat != null ? " / " + f(X.gsat, 1) : ""), f(X.c, 1), f(X.phi, 1)]; })).replace(/nc-tab/, "t");
var W = j(["Empuxo ativo", "Valor"], [["Método", T.teoria === "coulomb" ? "Coulomb" : "Rankine no plano vertical do calcanhar"], ["Eh", f(T.forcas.Eh, 2) + " kN/m"], ["Ev", f(T.forcas.Ev, 2) + " kN/m"], ["Água Ew", f(T.forcas.Ew, 2) + " kN/m"], ["Altura da resultante sobre a base", f(T.forcas.yE, 2) + " m"]]).replace(/nc-tab/, "t");
return { titulo: u.tituloMemorial(Q), tabela: R.tabela, secoes: [{ titulo: "Solo", html: V }, { titulo: "Empuxo", html: W + this.detalhe(Q).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
figuras: u.figuras(Q), quantitativos: [["Volume do muro" + U, f(S.concretoM3, 2) + " m³"]].concat(Q.entrada.tipo === "gabiao" ? [] : [["Fôrma" + U, f(S.formaM2, 1) + " m²"]]).concat(S.acoKg != null ? [["Aço CA-50" + U, f(S.acoKg, 0) + " kg"]] : []),
fontes: ["Gerscovich, D. (2010). Empuxos de terra. FEUERJ (Rankine e Coulomb).", "Bishop, A. W. (1955), método simplificado das fatias (ruptura global).", "ABNT NBR 6118 (concreto armado) e NBR 6122 (tensão admissível): conferir na norma antes de assinar.", Q.entrada.fonteFS ? "Fatores de segurança: " + Q.entrada.fonteFS : "Fatores de segurança mínimos informados pelo projetista."] };
},
tituloMemorial: function (Q) { var R = b("ContMuro", "./contmuro.js"); return R.NOME[Q.entrada.tipo] || "Muro de contenção"; }
};
function v() {
var Q = [{ k: "nCam", rotulo: "Número de camadas", tipo: "sel", opcoes: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]], padrao: "1", grupo: "Solo (de cima para baixo)", ajuda: "a última camada continua até a ponta" }];
var R = function (T) {
var U = "Camada " + T + (T === 1 ? " (de cima)" : ""), V = function (X) { return c(X.nCam, 1) >= T; };
var W = [{ k: "c" + T + "_nome", rotulo: "Nome", tipo: "txt", grupo: U, se: V }];
if (T > 1) W.push({ k: "c" + T + "_topo", rotulo: "Começa na profundidade", un: "m", tipo: "num", grupo: U, se: V, ajuda: "medida do topo da parede" });
W.push({ k: "c" + T + "_gamma", rotulo: "Peso específico γ", un: "kN/m³", tipo: "num", grupo: U, se: V },
{ k: "c" + T + "_gsat", rotulo: "γ saturado", un: "kN/m³", tipo: "num", grupo: U, se: V, ajuda: "só com água" },
{ k: "c" + T + "_c", rotulo: "Coesão c'", un: "kPa", tipo: "num", grupo: U, se: V },
{ k: "c" + T + "_phi", rotulo: "Atrito φ'", un: "°", tipo: "num", grupo: U, se: V });
return W;
};
for (var S = 1; S <= 6; S++) Q = Q.concat(R(S));
return Q;
}
function w(Q) {
var R = [], S;
for (S = 1; S <= Math.max(1, c(Q.nCam, 1)); S++) R.push({ nome: Q["c" + S + "_nome"] || "", topo: S > 1 ? d(Q["c" + S + "_topo"]) : null, gamma: d(Q["c" + S + "_gamma"]), gsat: d(Q["c" + S + "_gsat"]), c: d(Q["c" + S + "_c"]), phi: d(Q["c" + S + "_phi"]) });
return R;
}
function x() { return b("ContCortina", "./contcortina.js"); }
var y = function (Q) { return (Q.tipo || "diafragma") !== "diafragma"; };
var z = function (Q) { return Q.apoio === "escora"; };
var A = {
id: "cortina-contencao", titulo: "Cortina de estacas e parede diafragma",
dados: [
{ k: "tipo", rotulo: "Tipo de parede", tipo: "sel", opcoes: [["diafragma", "Parede diafragma"], ["justapostas", "Estacas justapostas ou secantes"], ["espacadas", "Estacas espaçadas"]], padrao: "diafragma", grupo: "Parede" },
{ k: "esp", rotulo: "Espessura da parede", un: "cm", tipo: "num", grupo: "Parede", se: function (Q) { return !y(Q); } },
{ k: "diam", rotulo: "Diâmetro da estaca", un: "cm", tipo: "num", grupo: "Parede", se: y },
{ k: "s", rotulo: "Distância entre eixos", un: "cm", tipo: "num", grupo: "Parede", se: y },
{ k: "H", rotulo: "Altura escavada H", un: "m", tipo: "num", grupo: "Escavação" },
{ k: "apoio", rotulo: "Apoio", tipo: "sel", opcoes: [["balanco", "Em balanço"], ["escora", "1 nível de estronca"]], padrao: "balanco", grupo: "Escavação", ajuda: "com tirantes, use a ferramenta de tirantes" },
{ k: "a", rotulo: "Profundidade da estronca", un: "m", tipo: "num", grupo: "Escavação", se: z },
{ k: "ficha", rotulo: "Ficha adotada", un: "m", tipo: "num", grupo: "Escavação", ajuda: "vazio = a necessária, arredondada para cima" },
{ k: "FSp", rotulo: "FS do empuxo passivo", tipo: "num", grupo: "Critérios (do projetista)", ph: "ex.: 1,5", ajuda: "divide o passivo" },
{ k: "fsGlobal", rotulo: "FS mínimo à ruptura global", tipo: "num", grupo: "Critérios (do projetista)" },
{ k: "fsPiping", rotulo: "FS mínimo à ruptura hidráulica", tipo: "num", grupo: "Critérios (do projetista)", ajuda: "só com água" },
{ k: "fonteFS", rotulo: "Fonte dos FS", tipo: "txt", grupo: "Critérios (do projetista)" },
{ k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "30", grupo: "Concreto armado" },
{ k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "7", grupo: "Concreto armado" },
{ k: "gammaC", rotulo: "γc (vazio = 1,4)", tipo: "num", grupo: "Concreto armado", ajuda: "a NBR 6122 pode pedir mais para estaca e parede moldadas no terreno" },
{ k: "gammaF", rotulo: "γf dos esforços", tipo: "num", padrao: "1,4", grupo: "Concreto armado" },
{ k: "comprimento", rotulo: "Comprimento da cortina", un: "m", tipo: "num", grupo: "Quantitativos", ajuda: "vazio = um trecho de 3 m" }
],
cargas: [
{ k: "q", rotulo: "Sobrecarga junto à parede q", un: "kPa", tipo: "num", grupo: "Terreno" },
{ k: "na", rotulo: "Nível d'água atrás (profundidade)", un: "m", tipo: "num", grupo: "Água", ajuda: "do topo; vazio = sem água" },
{ k: "naf", rotulo: "Nível d'água na frente (profundidade)", un: "m", tipo: "num", grupo: "Água", ajuda: "vazio = no fundo da escavação" },
q,
{ k: "desprezarCoesao", rotulo: "Desprezar a coesão no empuxo ativo (a favor da segurança)", tipo: "check", padrao: true, grupo: "Empuxo" },
{ k: "desprezarCoesaoPassivo", rotulo: "Desprezar a coesão também no passivo", tipo: "check", grupo: "Empuxo" }
].concat(v()),
entrada: function (Q) {
var R = { tipo: Q.tipo || "diafragma", apoio: Q.apoio === "escora" ? "escora" : "balanco", desprezarCoesao: !!Q.desprezarCoesao, desprezarCoesaoPassivo: !!Q.desprezarCoesaoPassivo, fonteFS: Q.fonteFS || "",
fck: c(Q.fck, 30), cob: c(Q.cob, 7), gammaF: c(Q.gammaF, 1.4), trinca: Q.trinca || "", camadas: w(Q) };
["H", "a", "esp", "diam", "s", "q", "FSp", "fsGlobal", "fsPiping", "gammaC", "na", "naf", "ficha", "comprimento"].forEach(function (S) { R[S] = d(Q[S]); });
return R;
},
calcular: function (Q) {
var R = x(), S = R.calcular(Q);
if (!S.ok) return b("NativCalc", "./nativcalc.js").invalido("contcortina", S.motivo);
S.entrada = Q; S.tabela = R.posicoes(S, Q.comprimento); S.comprimento = Q.comprimento > 0 ? Q.comprimento : 3; S.volume = R.volume(S, Q.comprimento);
S.assinatura = b("NativCalc", "./nativcalc.js").assinatura(Q);
return S;
},
resumo: function (Q) {
var R = Q.ficha, S = Q.esforcos, T = Q.tipo === "diafragma" ? "/m" : "";
return i([["Ficha necessária", f(R.necessaria, 2) + " m"], ["Ficha adotada", f(R.adotada, 2) + " m"], ["Comprimento total", f(Q.H + R.adotada, 2) + " m"],
["Momento máximo (" + S.unidade + ")", f(Math.max(S.Mmais.M, -S.Mmenos.M), 0) + " kN·m" + T], ["Cortante máximo", f(Math.abs(S.Vmax.V), 0) + " kN" + T]]
.concat(Q.apoio === "escora" ? [["Força na estronca", f(S.TporMetro, 1) + " kN/m"]] : [])
.concat(Q.global ? [["Ruptura global FS", g(Q.global.FS)]] : [])
.concat([["Concreto (" + f(Q.comprimento, 1) + " m)", f(Q.volume, 2) + " m³"]]).concat(Q.tabela ? [["Aço CA-50", f(Q.tabela.totalKg, 0) + " kg"]] : []));
},
detalhe: function (Q) {
var R = Q.esforcos, S = Q.secao, T = "<h4>Esforços característicos (" + h(R.unidade) + ")</h4>" + j(["Esforço", "Valor", "Profundidade (m)"], [["Momento que traciona a face do solo", f(R.Mmais.M, 1) + " kN·m", f(R.Mmais.z, 2)], ["Momento que traciona a face da escavação", f(-R.Mmenos.M, 1) + " kN·m", f(R.Mmenos.z, 2)], ["Cortante máximo", f(Math.abs(R.Vmax.V), 1) + " kN", f(R.Vmax.z, 2)]].concat(Q.apoio === "escora" ? [["Força no apoio", f(R.T, 1) + " kN", f(Q.a, 2)]] : []));
if (S.estaca && !S.estaca.falha) T += "<h4>Armadura de cada estaca</h4>" + j(["Peça", "Armadura"], [["Longitudinal", S.estaca.n + " Ø" + f(S.estaca.phi, 1) + " (" + f(S.estaca.As, 1) + " cm²) · MRd " + f(S.estaca.MRd / 100, 0) + " kN·m"], ["Estribo", S.estribo ? "hélice Ø" + f(S.estribo.phi, 1) + " passo " + f(S.estribo.s, 1) + " cm" : "-"]]);
if (S.faces) T += "<h4>Armadura da parede</h4>" + j(["Face", "Armadura vertical"], S.faces.map(function (U) { return [U.nome, U.barra ? "Ø" + f(U.barra.phi, 1) + " c/" + f(U.barra.s, 1) + " cm (" + f(U.barra.As, 1) + " cm²/m)" : "-"]; }));
if (Q.tabela) T += "<h4>Aço (trecho de " + f(Q.comprimento, 1) + " m)</h4>" + j(["Posição", "Ø (mm)", "Qtd.", "Comp. (cm)", "kg"], Q.tabela.linhas.map(function (U) { return [U.id + " — " + U.elemento + ": " + U.nome, f(U.phi, 1), String(U.qtd), f(U.comprimentoCm, 0), f(U.kg, 1)]; }).concat([["Total sem perdas", "", "", "", f(Q.tabela.totalKg, 1)]]));
return T;
},
cena: function (Q) { return x().cena(Q); },
figuras: function (Q) { return x().figuras(Q); },
legenda3d: function (Q) { return '<p class="nc-vazio">Vermelho: pressão líquida que empurra a parede para a escavação. Azul: a reação abaixo do fundo. O solo está cortado ao meio para a parede aparecer' + (Q.apoio === "escora" ? "; em cinza, a longarina e as estroncas (sem dimensionamento)" : "") + ".</p>"; },
memorial: function (Q) {
var R = j(["Camada", "Começa em (m)", "γ / γsat (kN/m³)", "c' (kPa)", "φ' (°)"], Q.camadas.map(function (S, T) { return [S.nome, T ? f(S.topo, 2) : "superfície", f(S.gamma, 1) + (S.gsat != null ? " / " + f(S.gsat, 1) : ""), f(S.c, 1), f(S.phi, 1)]; })).replace(/nc-tab/, "t");
return { titulo: Q.nome, tabela: Q.tabela, secoes: [{ titulo: "Solo", html: R }, { titulo: "Esforços e armadura", html: this.detalhe(Q).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
figuras: x().figuras(Q), quantitativos: [["Concreto (" + f(Q.comprimento, 1) + " m de cortina)", f(Q.volume, 2) + " m³"]].concat(Q.tabela ? [["Aço CA-50", f(Q.tabela.totalKg, 0) + " kg"]] : []),
fontes: ["Caltrans. Trenching and Shoring Manual, cap. 7 (método simplificado em balanço, arqueamento) e cap. 8 (apoio com extremidade livre).", "Gerscovich, D. (2010). Empuxos de terra. FEUERJ (Rankine).", "Bishop, A. W. (1955), método simplificado das fatias (ruptura global).", "ABNT NBR 6118 (concreto armado) e NBR 6122 (fundações moldadas no terreno): conferir na norma antes de assinar.", Q.entrada.fonteFS ? "Fatores de segurança: " + Q.entrada.fonteFS : "Fatores de segurança informados pelo projetista."] };
}
};
function B() { return b("ContTirante", "./conttirante.js"); }
var C = function (Q) { return function (R) { return c(R.nNiv, 1) >= Q; }; };
var D = {
id: "tirante-contencao", titulo: "Cortina atirantada",
dados: A.dados.filter(function (Q) { return Q.k !== "apoio" && Q.k !== "a" && Q.k !== "fsPiping"; }).concat([
{ k: "nNiv", rotulo: "Níveis de tirantes", tipo: "sel", opcoes: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]], padrao: "1", grupo: "Tirantes" },
{ k: "a1", rotulo: "Tirante 1: profundidade", un: "m", tipo: "num", grupo: "Tirantes", ajuda: "do topo da parede" },
{ k: "a2", rotulo: "Tirante 2: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: C(2) },
{ k: "a3", rotulo: "Tirante 3: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: C(3) },
{ k: "a4", rotulo: "Tirante 4: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: C(4) },
{ k: "a5", rotulo: "Tirante 5: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: C(5) },
{ k: "sh", rotulo: "Espaçamento horizontal", un: "m", tipo: "num", grupo: "Tirantes" },
{ k: "incl", rotulo: "Inclinação (para baixo)", un: "°", tipo: "num", padrao: "15", grupo: "Tirantes" },
{ k: "prazo", rotulo: "Uso", tipo: "sel", opcoes: [["permanente", "Permanente"], ["provisorio", "Provisório"]], padrao: "permanente", grupo: "Tirantes" },
{ k: "cordoalha", rotulo: "Cordoalha CP190", un: "mm", tipo: "sel", opcoes: [["12.7", "Ø12,7"], ["15.2", "Ø15,2"]], padrao: "12.7", grupo: "Tirantes" },
{ k: "dfuro", rotulo: "Diâmetro do furo", un: "cm", tipo: "num", grupo: "Tirantes" },
{ k: "qs", rotulo: "Atrito no bulbo qs", un: "kPa", tipo: "num", grupo: "Tirantes", ajuda: "do ensaio ou do laudo; sem ele o bulbo não é calculado" }
]),
cargas: A.cargas,
entrada: function (Q) {
var R = A.entrada(Q); delete R.apoio; delete R.a; delete R.fsPiping;
R.nNiv = c(Q.nNiv, 1); R.prazo = Q.prazo === "provisorio" ? "provisorio" : "permanente"; R.cordoalha = Q.cordoalha || "12.7";
["a1", "a2", "a3", "a4", "a5", "sh", "incl", "dfuro", "qs"].forEach(function (S) { R[S] = d(Q[S]); });
return R;
},
calcular: function (Q) {
var R = B().calcular(Q);
if (!R.ok) return b("NativCalc", "./nativcalc.js").invalido("conttirante", R.motivo);
var S = x(); R.entrada = Q; R.tabela = S.posicoes(R, Q.comprimento); R.comprimento = Q.comprimento > 0 ? Q.comprimento : 3; R.volume = S.volume(R, Q.comprimento); R.qt = B().quantTirantes(R, R.comprimento);
R.assinatura = b("NativCalc", "./nativcalc.js").assinatura(Q);
return R;
},
resumo: function (Q) {
var R = Q.ficha, S = Q.esforcos, T = Q.tipo === "diafragma" ? "/m" : "", U = Math.max.apply(null, Q.tirantes.map(function (V) { return V.T; }));
return i([["Ficha necessária", f(R.necessaria, 2) + " m"], ["Ficha adotada", f(R.adotada, 2) + " m"], ["Maior carga de tirante", f(U, 0) + " kN"],
["Momento máximo (" + S.unidade + ")", f(Math.max(S.Mmais.M, -S.Mmenos.M), 0) + " kN·m" + T], ["Cortante máximo", f(Math.abs(S.Vmax.V), 0) + " kN" + T]]
.concat(Q.global ? [["Ruptura global FS", g(Q.global.FS)]] : [])
.concat([["Tirantes (" + f(Q.comprimento, 1) + " m)", Q.qt.quantidade + " un · " + f(Q.qt.furoM, 0) + " m" + (Q.qt.completo ? "" : " (sem bulbo)")], ["Concreto", f(Q.volume, 2) + " m³"]]).concat(Q.tabela ? [["Aço CA-50", f(Q.tabela.totalKg, 0) + " kg"]] : []))
+ "<h4>Tirantes</h4>" + E(Q);
},
detalhe: function (Q) { return "<h4>Tirantes</h4>" + E(Q) + A.detalhe(Q); },
cena: function (Q) { return B().cena(Q); },
figuras: function (Q) { return x().figuras(Q); },
legenda3d: function () { return '<p class="nc-vazio">Vermelho: pressão que empurra a parede para a escavação. Azul: a reação abaixo do fundo. Tirantes: trecho livre fino e bulbo grosso (sem comprimento calculado, o bulbo aparece com 3 m).</p>'; },
memorial: function (Q) {
var R = A.memorial.call({ detalhe: D.detalhe }, Q);
R.quantitativos = R.quantitativos.concat([["Tirantes (" + f(Q.comprimento, 1) + " m)", Q.qt.quantidade + " un, " + f(Q.qt.furoM, 1) + " m de furo"], ["Aço CP190 das cordoalhas", f(Q.qt.acoKg, 0) + " kg"]]);
R.fontes = ["Caltrans. Trenching and Shoring Manual, cap. 8 (diagrama aparente, método da rótula e exemplo 8-2).", "NBR 5629 (tirantes ancorados), fator de ensaio como citado na literatura: conferir na edição vigente.", "NBR 7483 (cordoalhas CP190).", "Gerscovich, D. (2010). Empuxos de terra. FEUERJ (Rankine).", "Bishop, A. W. (1955) (ruptura global).", "ABNT NBR 6118 e NBR 6122: conferir na norma antes de assinar.", Q.entrada.fonteFS ? "Fatores de segurança: " + Q.entrada.fonteFS : "Fatores de segurança informados pelo projetista."];
return R;
}
};
function E(Q) {
return j(["Nível", "Prof. (m)", "Horizontal (kN/m)", "No tirante (kN)", "Ensaio (kN)", "Cordoalhas", "Livre (m)", "Bulbo (m)"], Q.tirantes.map(function (R) { return ["T" + R.nivel, f(R.z, 2), f(R.Th, 1), f(R.T, 0), f(R.ensaio, 0), R.n + " " + R.cordoalha, f(R.Lf, 2), R.Lb == null ? "pendente" : f(R.Lb, 2)]; }));
}
function F() { return b("ContGrampo", "./contgrampo.js"); }
function G() {
var Q = v(), R, S = [];
Q.forEach(function (T) {
S.push(T);
var U = /^c(\d)_phi$/.exec(T.k); if (!U) return; R = Number(U[1]);
S.push({ k: "c" + R + "_qs", rotulo: "Atrito no grampo qs", un: "kPa", tipo: "num", grupo: T.grupo, se: T.se, ajuda: "do ensaio de arrancamento ou do laudo" },
{ k: "c" + R + "_nspt", rotulo: "N do SPT (se não houver qs)", tipo: "num", grupo: T.grupo, se: T.se, ajuda: "qs = 50 + 7,5·N (Ortigão, 1997)" });
});
return S;
}
var H = {
id: "grampo-contencao", titulo: "Solo grampeado",
dados: [
{ k: "H", rotulo: "Altura escavada H", un: "m", tipo: "num", grupo: "Escavação" },
{ k: "bat", rotulo: "Inclinação da face com a vertical", un: "°", tipo: "num", padrao: "0", grupo: "Escavação" },
{ k: "folga", rotulo: "Escavar abaixo de cada linha", un: "m", tipo: "num", padrao: "0,5", grupo: "Escavação", ajuda: "para as fases de execução" },
{ k: "z1", rotulo: "Profundidade da 1ª linha", un: "m", tipo: "num", grupo: "Grampos" },
{ k: "sv", rotulo: "Espaçamento vertical", un: "m", tipo: "num", grupo: "Grampos" },
{ k: "sh", rotulo: "Espaçamento horizontal", un: "m", tipo: "num", grupo: "Grampos" },
{ k: "L", rotulo: "Comprimento dos grampos", un: "m", tipo: "num", grupo: "Grampos", ajuda: "usual: 0,7 a 1,0·H" },
{ k: "incl", rotulo: "Inclinação (para baixo)", un: "°", tipo: "num", padrao: "15", grupo: "Grampos" },
{ k: "dfuro", rotulo: "Diâmetro do furo", un: "cm", tipo: "num", grupo: "Grampos" },
{ k: "barra", rotulo: "Barra CA-50", un: "mm", tipo: "sel", opcoes: [["16", "Ø16"], ["20", "Ø20"], ["25", "Ø25"], ["32", "Ø32"]], padrao: "20", grupo: "Grampos" },
{ k: "sacrificio", rotulo: "Sacrifício por corrosão", un: "mm", tipo: "num", grupo: "Grampos", ajuda: "na espessura, por face (NBR 16920-2)" },
{ k: "Fcab", rotulo: "Capacidade admissível da cabeça", un: "kN", tipo: "num", grupo: "Paramento", ajuda: "do cálculo do paramento (flexão e punção); vazio = T0" },
{ k: "face", rotulo: "Espessura do concreto projetado", un: "cm", tipo: "num", grupo: "Paramento", ajuda: "só para o quantitativo; o paramento não é calculado" },
{ k: "comprimento", rotulo: "Trecho para quantitativo", un: "m", tipo: "num", padrao: "10", grupo: "Paramento" },
{ k: "FSg", rotulo: "FS global mínimo", tipo: "num", padrao: "1,5", grupo: "Fatores de segurança", ajuda: "Cardoso e Fernandes (1994): 1,5 permanente, 1,3 temporário" },
{ k: "FSfase", rotulo: "FS mínimo nas fases de escavação", tipo: "num", padrao: "1,3", grupo: "Fatores de segurança" },
{ k: "FSa", rotulo: "FS do arrancamento", tipo: "num", padrao: "2,0", grupo: "Fatores de segurança", ajuda: "FHWA GEC7" },
{ k: "FSb", rotulo: "FS da barra", tipo: "num", padrao: "1,8", grupo: "Fatores de segurança", ajuda: "FHWA GEC7" }
],
cargas: [
{ k: "q", rotulo: "Sobrecarga no topo q", un: "kPa", tipo: "num", grupo: "Terreno" },
{ k: "na", rotulo: "Nível d'água (profundidade)", un: "m", tipo: "num", grupo: "Água", ajuda: "precisa estar abaixo do fundo" },
q,
{ k: "qs", rotulo: "qs para camadas sem valor", un: "kPa", tipo: "num", grupo: "Atrito nos grampos" }
].concat(G()),
entrada: function (Q) {
var R = { camadas: w(Q), barra: c(Q.barra, 20), trinca: Q.trinca || "" };
R.camadas.forEach(function (S, T) { S.qs = d(Q["c" + (T + 1) + "_qs"]); S.nspt = d(Q["c" + (T + 1) + "_nspt"]); });
["H", "bat", "folga", "z1", "sv", "sh", "L", "incl", "dfuro", "sacrificio", "Fcab", "face", "comprimento", "FSg", "FSfase", "FSa", "FSb", "q", "na", "qs"].forEach(function (S) { R[S] = d(Q[S]); });
return R;
},
calcular: function (Q) {
var R = F().calcular(Q);
if (!R.ok) return b("NativCalc", "./nativcalc.js").invalido("contgrampo", R.motivo);
R.entrada = Q; R.assinatura = b("NativCalc", "./nativcalc.js").assinatura(Q);
return R;
},
resumo: function (Q) {
var R = Math.min.apply(null, Q.fases.map(function (S) { return S.FS == null ? Infinity : S.FS; }));
return i([["FS global com grampos", g(Q.global.FS)], ["FS sem grampos", Q.global.sem != null ? g(Q.global.sem) : "-"], ["Menor FS das fases", isFinite(R) ? g(R) : "-"],
["Grampos (" + f(Q.comprimento, 1) + " m)", Q.qt.grampos + " un · " + f(Q.qt.furoM, 0) + " m"], ["Força na cabeça T0", f(Q.T0, 0) + " kN"], ["Aço das barras", f(Q.qt.acoKg, 0) + " kg"], ["Área de face", f(Q.qt.faceM2, 1) + " m²"]])
+ H.detalhe(Q);
},
detalhe: function (Q) {
return "<h4>Linhas de grampos</h4>" + j(["Linha", "Prof. (m)", "Tmáx (kN)", "Na cabeça T0 (kN)", "Além do plano (m)", "Arranc. admissível (kN)", "Barra admissível (kN)"], Q.linhas.map(function (R) { return [String(R.n), f(R.z, 2), f(R.Tmax, 1), f(R.T0, 1), f(R.Le, 2), f(R.Radm, 1), f(R.Tbarra, 1)]; }))
+ "<h4>Fases de escavação</h4>" + j(["Fase", "Escavado (m)", "Linhas instaladas", "FS"], Q.fases.map(function (R) { return [String(R.n), f(R.prof, 2), String(R.linhas), R.FS == null ? "-" : g(R.FS)]; }));
},
cena: function (Q) { return F().cena(Q); },
figuras: function (Q) { return F().figuras(Q); },
legenda3d: function () { return '<p class="nc-vazio">Marrom: grampos. Vermelho: a superfície de ruptura crítica, desenhada na face do bloco de solo.</p>'; },
memorial: function (Q) {
var R = j(["Camada", "Começa em (m)", "γ (kN/m³)", "c' (kPa)", "φ' (°)", "qs (kPa)"], Q.camadas.map(function (T, U) { return [T.nome, U ? f(T.topo, 2) : "superfície", f(T.gamma, 1), f(T.c, 1), f(T.phi, 1), Q.qsCam[U] > 0 ? f(Q.qsCam[U], 0) : "-"]; })).replace(/nc-tab/, "t");
var S = [["Grampos (" + f(Q.comprimento, 1) + " m de face)", Q.qt.grampos + " un, " + f(Q.qt.furoM, 1) + " m de furo"], ["Aço CA-50 das barras", f(Q.qt.acoKg, 0) + " kg"], ["Área de face", f(Q.qt.faceM2, 1) + " m²"]];
if (Q.qt.concretoM3 != null) S.push(["Concreto projetado (sem perdas)", f(Q.qt.concretoM3, 2) + " m³"]);
return { titulo: Q.nome, secoes: [{ titulo: "Solo", html: R }, { titulo: "Grampos e fases de escavação", html: H.detalhe(Q).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
figuras: F().figuras(Q), quantitativos: S,
fontes: ["FHWA. Geotechnical Engineering Circular No. 7, Soil Nail Walls (força na cabeça T0, FS de arrancamento e da barra).", "Clouterre (1991), força máxima empírica nos grampos, como citada na literatura.", "Ortigão (1997): qs = 50 + 7,5·N (só quando usado).", "Cardoso, F. A. e Fernandes, H. B. (1994): FS global.", "Bishop, A. W. (1955), método simplificado das fatias.", "FHWA-NHI-17-068 (tensões admissíveis: força do grampo já reduzida, FS global só no solo).", "NBR 16920-2:2021 (solo grampeado): conferir na norma antes de assinar."] };
}
};
function I() { return b("ContRebaix", "./contrebaix.js"); }
var J = function (Q) { return Q.sistema !== "pocos"; }, K = function (Q) { return Q.sistema === "pocos"; }, L = function (Q) { return Q.aquifero === "confinado"; };
var M = {
id: "rebaixo-contencao", titulo: "Rebaixamento de lençol",
dados: [
{ k: "a", rotulo: "Comprimento da escavação", un: "m", tipo: "num", grupo: "Escavação" },
{ k: "b", rotulo: "Largura da escavação", un: "m", tipo: "num", grupo: "Escavação" },
{ k: "He", rotulo: "Profundidade da escavação", un: "m", tipo: "num", grupo: "Escavação" },
{ k: "folga", rotulo: "Água abaixo do fundo", un: "m", tipo: "num", padrao: "0,5", grupo: "Escavação" },
{ k: "sistema", rotulo: "Sistema", tipo: "sel", opcoes: [["ponteiras", "Ponteiras filtrantes"], ["pocos", "Poços com bomba"]], padrao: "ponteiras", grupo: "Sistema" },
{ k: "afast", rotulo: "Afastamento da borda", un: "m", tipo: "num", padrao: "1", grupo: "Sistema" },
{ k: "qp", rotulo: "Vazão por ponteira", un: "m³/h", tipo: "num", padrao: "0,5", grupo: "Sistema", se: J, ajuda: "usual: 0,5 a 1" },
{ k: "coletor", rotulo: "Profundidade do coletor", un: "m", tipo: "num", padrao: "0", grupo: "Sistema", se: J, ajuda: "se instalado numa bancada já escavada" },
{ k: "dpoco", rotulo: "Diâmetro do poço", un: "cm", tipo: "num", grupo: "Sistema", se: K },
{ k: "hf", rotulo: "Filtro dentro d'água", un: "m", tipo: "num", grupo: "Sistema", se: K, ajuda: "com o lençol já rebaixado" },
{ k: "passo", rotulo: "Espaçamento máximo entre poços", un: "m", tipo: "num", padrao: "8", grupo: "Sistema", se: K },
{ k: "penetra", rotulo: "Poços chegam à camada impermeável", tipo: "check", grupo: "Sistema" }
],
cargas: [
{ k: "na", rotulo: "Nível d'água (profundidade)", un: "m", tipo: "num", grupo: "Terreno e água" },
{ k: "zimp", rotulo: "Camada impermeável (profundidade)", un: "m", tipo: "num", grupo: "Terreno e água", ajuda: "da sondagem" },
{ k: "k", rotulo: "Permeabilidade k", un: "m/s", tipo: "txt", grupo: "Terreno e água", ajuda: "ex.: 5e-5; do ensaio" },
{ k: "R", rotulo: "Raio de influência medido", un: "m", tipo: "num", grupo: "Terreno e água", ajuda: "vazio = fórmula de Sichardt" },
{ k: "aquifero", rotulo: "Aquífero", tipo: "sel", opcoes: [["livre", "Livre"], ["confinado", "Confinado"]], padrao: "livre", grupo: "Terreno e água" },
{ k: "topo", rotulo: "Topo do aquífero confinado", un: "m", tipo: "num", grupo: "Terreno e água", se: L }
],
entrada: function (Q) {
var R = { sistema: Q.sistema === "pocos" ? "pocos" : "ponteiras", aquifero: Q.aquifero === "confinado" ? "confinado" : "livre", penetra: !!Q.penetra };
["a", "b", "He", "folga", "afast", "qp", "coletor", "dpoco", "hf", "passo", "na", "zimp", "k", "R", "topo"].forEach(function (S) { R[S] = d(Q[S]); });
return R;
},
calcular: function (Q) {
var R = I().calcular(Q);
if (!R.ok) return b("NativCalc", "./nativcalc.js").invalido("contrebaix", R.motivo);
R.entrada = Q; R.assinatura = b("NativCalc", "./nativcalc.js").assinatura(Q);
return R;
},
resumo: function (Q) {
return i([["Vazão a bombear", f(Q.Q * 3600, 1) + " m³/h"], ["Bombas (com 10 %)", f(Q.Qd * 3600, 1) + " m³/h"], [Q.sistema === "ponteiras" ? "Ponteiras" : "Poços", Q.n + " un"], ["Espaçamento", f(Q.esp, 2) + " m"],
["Raio de influência", f(Q.R, 1) + " m"], ["Rebaixamento", f(Q.s, 2) + " m"]]) + M.detalhe(Q);
},
detalhe: function (Q) {
var R = Math.max(1, Math.round((Q.curva.length - 1) / 8)), S = Q.curva.filter(function (T, U) { return U % R === 0 || U === Q.curva.length - 1; });
return "<h4>Nível da água fora da linha de " + (Q.sistema === "ponteiras" ? "ponteiras" : "poços") + "</h4>" + j(["Distância (m)", "Profundidade da água (m)", "Quanto baixou (m)"], S.map(function (T) { return [f(T[0], 1), f(T[1], 2), f(Math.max(0, T[1] - Q.na), 2)]; }));
},
cena: function (Q) { return I().cena(Q); },
figuras: function (Q) { return I().figuras(Q); },
legenda3d: function () { return '<p class="nc-vazio">Azul escuro: a água depois de rebaixada. Azul claro: o nível original. Cinza: poços ou ponteiras. Laranja: o coletor.</p>'; },
memorial: function (Q) {
return { titulo: Q.nome, secoes: [{ titulo: "Lençol rebaixado", html: M.detalhe(Q).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
figuras: I().figuras(Q), quantitativos: [[Q.sistema === "ponteiras" ? "Ponteiras filtrantes" : "Poços", String(Q.n)], ["Perímetro da linha", f(Q.perim, 1) + " m"], ["Capacidade de bombeamento necessária", f(Q.Qd * 3600, 1) + " m³/h"]],
fontes: ["Urbano, C. (1999) e Velloso (1977), formulário de rebaixamento como reunido em dissertação da PUC-Rio (caso do Shopping Brooklin usado na conferência).", "Sichardt, raio de influência."] };
}
};
function N(Q) { var R = b("NativCalcUI", "./nativcalcui.js"); return R ? R.abrir(Q) : null; }
function O(Q) {
var R = a.BimRibbon; if (!Q || !R || !R.acrescentar) return false;
R.acrescentar("massa-terreno", "Massa e terreno", "Contenções", [{ id: "cont-muro", rotulo: "Muro de\ncontenção", icone: "calculadora", grande: true, dica: "Muro de gravidade, flexão ou gabião: empuxo, tombamento, deslizamento, tensão na base, ruptura global, armadura do muro de flexão, 3D, desenhos e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "cont-cortina", rotulo: "Cortina e\ndiafragma", icone: "calculadora", grande: true, dica: "Parede diafragma ou estacas, em balanço ou com estronca: ficha, momentos, força no apoio, ruptura global, armadura, 3D, desenhos e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "cont-tirante", rotulo: "Cortina\natirantada", icone: "calculadora", grande: true, dica: "Cortina ou parede diafragma com até 5 níveis de tirantes: cargas, trecho livre, bulbo, cordoalhas, ficha, armadura, 3D, desenhos e memorial. Solo granular. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "cont-grampeado", rotulo: "Solo\ngrampeado", icone: "calculadora", grande: true, dica: "Grampos em malha: ruptura global com os grampos, fases de escavação, arrancamento, barra, força na cabeça, quantitativo, 3D, desenho e memorial. Paramento não calculado. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "cont-rebaixo", rotulo: "Rebaixar\nlençol", icone: "calculadora", grande: true, dica: "Ponteiras ou poços: vazão, raio de influência, quantidade, curva do lençol, 3D, desenho e memorial. Estimativa que pede ensaio de bombeamento. Cálculo de apoio — o engenheiro confere e assina (ART)." }], "anotar");
Q["cont-muro"] = function () { N(u); return true; };
Q["cont-cortina"] = function () { N(A); return true; };
Q["cont-tirante"] = function () { N(D); return true; };
Q["cont-grampeado"] = function () { N(H); return true; };
Q["cont-rebaixo"] = function () { N(M); return true; };
return true;
}
var P = { MUROS: u, CORTINA: A, TIRANTES: D, GRAMPO: H, REBAIXO: M, registrar: O, abrir: N, puxarSecao: m, valoresDe: o };
a.ContUI = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
