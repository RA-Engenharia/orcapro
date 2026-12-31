/*RA:d4e59ed263568c29f8f396b3707a456d:9e9b69859f868b130b961fd13863912b*/
(function (a) {
"use strict";
var b = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function c() { return a.EleSpda; }
function d() { return a.EleRisco; }
function e() { return a.EleSpdaDesenho; }
function f(W) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(W); else if (a.UI && a.UI.toast) a.UI.toast(W); } catch (X) { } }
function g() { try { var W = a.BimDisciplinas; return !(W && typeof W.trancada === "function" && W.trancada("eletrica")); } catch (X) { return true; } }
function h(W) { return String(W == null ? "" : W).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(W) { return W == null || !isFinite(W) ? "-" : (Math.round(W * 100) / 100).toFixed(2).replace(".", ","); }
function j(W, X) { if (W && W.ok && a.NativCalc) W.assinatura = a.NativCalc.assinatura(X); return W; }
function k(W) { return '<div class="nc-destaques">' + W.map(function (X) { return "<div><b>" + h(X[1]) + "</b><span>" + h(X[0]) + "</span></div>"; }).join("") + "</div>"; }
function l(W) { var X = {}; Object.keys(W).forEach(function (Y) { X[Y] = W[Y]; }); return X; }
function m(W, X, Y, Z, _, $) { var aa = { k: W, rotulo: X, tipo: Y, padrao: Z, grupo: _ }; for (var ba in $ || {}) aa[ba] = $[ba]; return aa; }
var n = ["ABNT NBR 5419-1:2026 (níveis de proteção, correntes de surto e aquecimento dos condutores)", "ABNT NBR 5419-3:2026 (captação, descidas, aterramento, distância de segurança, materiais e inspeção)", "ABNT NBR 5419-2:2026 (análise de risco e frequência de danos)", "ABNT NBR 5419-4:2026 (medidas de proteção contra surtos e DPS coordenados)"];
var o = [["I", "I"], ["II", "II"], ["III", "III"], ["IV", "IV"]];
function p() {
var W = a.BIM, X = null;
try { X = W && W.pavimentos2d ? W.pavimentos2d() : null; } catch (aa) { X = null; }
var Y = X && (X.caixaEdif || X.caixa);
if (!Y) return { erro: "Abra um projeto com modelo no 3D para pegar as medidas." };
var Z = Y.max[0] - Y.min[0], _ = Y.max[2] - Y.min[2], $ = Y.max[1] - Y.min[1];
return { valores: { L: i(Z), W: i(_), H: i($) }, msg: "Medidas do modelo: " + i(Z) + " × " + i(_) + " m, altura " + i($) + " m (caixa envolvente — confira recortes e anexos)." };
}
var q = [m("L", "Comprimento da edificação", "num", "", "Edificação", { un: "m" }), m("W", "Largura", "num", "", "Edificação", { un: "m" }), m("H", "Altura até a cobertura", "num", "", "Edificação", { un: "m" })];
var r = q.concat([
m("classe", "Classe do SPDA", "sel", "III", "Proteção", { opcoes: o, ajuda: "vem do gerenciamento de risco" }),
m("uso", "Tipo de estrutura (inspeção)", "sel", "comum", "Proteção", { opcoes: [["comum", "Comum"], ["especial", "Área classificada ou serviço essencial"]] }),
m("rho", "Resistividade do solo", "num", "", "Proteção", { un: "Ω·m" }), m("meio", "Separação medida através de", "sel", "solido", "Proteção", { opcoes: [["solido", "Alvenaria / concreto"], ["ar", "Ar"]] }),
m("condutores", "Condutores da entrada de energia", "num", "4", "Proteção", { ajuda: "fases + neutro, para o DPS" }),
m("rede", "Tensão da rede", "sel", "127", "Surtos (DPS)", { opcoes: [["127", "127/220 V"], ["220", "220/380 V"]] }),
m("equip", "Equipamento mais sensível a proteger", "sel", "II", "Surtos (DPS)", { opcoes: [["II", "Equipamentos de uso comum"], ["I", "Eletrônicos especialmente protegidos"], ["III", "Quadros e circuitos fixos"]], ajuda: "define a suportabilidade Uw" }),
m("uwFab", "Uw do equipamento pelo fabricante", "num", "", "Surtos (DPS)", { un: "kV", ajuda: "vazio = valor da norma" }),
m("up", "UP do DPS da entrada (catálogo)", "num", "", "Surtos (DPS)", { un: "kV", ajuda: "vazio = proteção não verificada" }),
m("tipoDps", "Tipo do DPS da entrada", "sel", "limitador", "Surtos (DPS)", { opcoes: [["limitador", "Limitador (varistor)"], ["comutador", "Comutador (centelhador)"], ["combinado", "Combinado"]] }),
m("lc", "Comprimento dos condutores do DPS", "num", "0,5", "Surtos (DPS)", { un: "m", ajuda: "por polo, soma dos dois lados" }),
m("lcom", "Trecho comum dos polos até a barra", "num", "", "Surtos (DPS)", { un: "m", ajuda: "vazio = cada polo vai direto" }),
m("dist", "Distância do DPS ao equipamento", "num", "", "Surtos (DPS)", { un: "m" }),
m("up2", "UP do DPS junto ao equipamento", "num", "", "Surtos (DPS)", { un: "kV", ajuda: "só se houver um segundo DPS" }),
m("coord", "Coordenação entre os dois DPS confirmada?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim, pelo fabricante"]], ajuda: "só quando há segundo DPS" }),
m("dpsJunto", "Último DPS ligado nos terminais do equipamento?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim"]] }),
m("quadroJunto", "DPS da entrada no próprio quadro que protege?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim"]], ajuda: "só quando há segundo DPS" }),
m("critico", "Falha dos sistemas é crítica?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim"]] }),
m("sinal", "Entra linha metálica de sinal?", "sel", "sim", "Surtos (DPS)", { opcoes: [["sim", "Sim"], ["nao", "Não (ou só fibra)"]] })]);
function s(W) { return W.captacao !== "malha"; }
var t = [
m("captacao", "Captação", "sel", "malha", "Captação", { opcoes: [["malha", "Malha na cobertura"], ["hastes", "Captores (esfera rolante)"], ["ambos", "Malha e captores"]] }),
m("hHaste", "Altura dos captores", "num", "0,6", "Captação", { un: "m", se: s }),
m("nx", "Captores no comprimento (vazio = calcular)", "num", "", "Captação", { se: s }), m("ny", "Captores na largura (vazio = calcular)", "num", "", "Captação", { se: s }),
m("hObj", "Altura dos equipamentos na cobertura", "num", "", "Captação", { un: "m" }),
m("material", "Condutor de captação e descida", "sel", "cobre", "Condutores", { opcoes: [["cobre", "Cobre"], ["aluminio", "Alumínio"]] })];
function u(W) { return [{ titulo: "Planta", svg: e().planta(W) }, { titulo: "Elevação e esfera rolante", svg: e().elevacao(W) }]; }
function v(W) {
var X = W.quant, Y = (W.e.material === "aluminio" ? "alumínio " : "cobre nu ") + W.cabo + " mm²", Z = [["Captação, " + Y, Math.round(X.captacao) + " m"]];
if (X.hastes) Z.push(["Captores de " + i(X.hHaste) + " m", String(X.hastes)]);
Z.push(["Descidas, " + Y, Math.round(X.descidas) + " m"]);
if (X.aneisInt) Z.push(["Anéis intermediários, " + Y, Math.round(X.aneisInt) + " m"]);
Z.push(["Anel de aterramento, cobre nu 50 mm²", Math.round(X.anel) + " m"]);
if (X.hastesTerra) Z.push(["Hastes de aterramento de " + i(X.lv) + " m", String(X.hastesTerra)]);
Z.push(["Conexões de ensaio", String(X.ensaios)]); Z.push(["Fixadores (estimativa)", String(X.fixacoes)]);
var _ = W.dps, $ = Math.max(2, Math.round(W.e.condutores));
Z.push(["DPS classe I na entrada, Iimp ≥ " + i(W.iimp) + " kA" + (W.e.up > 0 ? ", UP " + i(W.e.up) + " kV" : "") + " (se não estiver no orçamento elétrico)", $ + " polos"]);
if (_.segundo) Z.push(["DPS classe II junto ao equipamento" + (W.e.up2 > 0 ? ", UP " + i(W.e.up2) + " kV" : ""), "1 conjunto"]);
if (W.e.sinal === "sim") Z.push(["DPS classe I de sinal", "1 por linha metálica"]);
return Z;
}
var w = {
id: "ele-spda", chave: "raerp:eletrica:", titulo: "SPDA: captação, descidas e aterramento", dados: r, cargas: t,
acoesDados: [{ rotulo: "Usar as medidas do modelo", fn: p }],
entrada: l, calcular: function (W) { return j(c().calcular(W), W); },
resumo: function (W) {
return k([["Classe", W.classe], ["Descidas", String(W.nd)], [W.malha ? "Malha" : "Captores", W.malha ? i(W.malha.dx) + " × " + i(W.malha.dy) + " m" : String(W.hastes.length)], ["Distância de segurança", i(W.s) + " a " + i(W.sMeio) + " m"], ["Cabo de captação", W.cabo + " mm²"], ["Surtos (UP/F)", W.dps.upf == null ? "não verificado" : W.dps.segundo && W.dps.upf2 == null ? "falta o DPS junto ao equipamento" : i(W.dps.upf2 != null ? W.dps.upf2 : W.dps.upf) + " kV"]]) +
'<table class="nc-tab"><thead><tr><th>Material</th><th>Quantidade</th></tr></thead><tbody>' + v(W).map(function (X) { return "<tr><td>" + h(X[0]) + "</td><td>" + h(X[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
},
opcoes3d: [], legenda3d: function () { return '<p class="nc-nota">Cobre: captação. Vermelho: descidas e anéis. Verde: aterramento enterrado. Azul: a esfera rolante em corte.</p>'; },
cena: function (W) { return e().cena(W); }, figuras: u,
docsTexto: "Memorial com verificações, desenhos, distância de segurança, DPS, inspeção e lista de materiais.",
memorial: function (W) { return { titulo: "SPDA classe " + W.classe + " — " + i(W.e.L) + " × " + i(W.e.W) + " × " + i(W.e.H) + " m", secoes: [], figuras: u(W), tituloQuantidades: "Materiais (sem perdas)", quantitativos: v(W), fontes: n }; }
};
var x = ["", "— escolha —"];
function y(W, X, Y, Z, _) { return m(W, X, "sel", "", Z, z({ opcoes: [x].concat(Y) }, _)); }
function z(W, X) { for (var Y in X || {}) W[Y] = X[Y]; return W; }
var A = [["cercada", "Cercada por objetos mais altos"], ["vizinha", "Vizinhos da mesma altura ou menores"], ["isolada", "Isolada"], ["morro", "Isolada no alto de morro"]];
var B = [["aerea", "Aérea"], ["enterrada", "Enterrada"], ["malha", "Enterrada dentro de malha de aterramento"]];
var C = [["rural", "Rural"], ["suburbano", "Suburbano"], ["urbano", "Urbano"], ["denso", "Urbano com prédios acima de 20 m"]];
var D = [["nenhuma", "Sem blindagem"], ["naoLigada", "Blindada, sem ligar ao barramento dos equipamentos"], ["ligada", "Blindada e ligada ao barramento"], ["duto", "Em eletroduto metálico ou cabo de proteção ligado"], ["isolante", "Interface isolante com DPS"]];
var E = [D[0], ["multi", "Neutro multiaterrado"]].concat(D.slice(1));
function F(W) { return W.le === "sim"; }
function G(W) { return W.se === "sim"; }
function H(W, X) {
var Y = X ? G : F, Z = X ? "Linha de sinal (telefone, internet, dados)" : "Linha de energia";
function _(ba) { return function (ca) { return Y(ca) && (!ba || ba(ca)); }; }
var $ = _(function (ba) { return ba[W + "_adj"] === "sim"; });
var aa = [y(W + "e", X ? "Há linha de sinal externa com metal?" : "Há linha de energia externa?", [["sim", "Sim"], ["nao", X ? "Não (ou só fibra sem metal)" : "Não"]], Z),
y(W + "_inst", "Instalação", B, Z, { se: _() }),
y(W + "_amb", "Ambiente", C, Z, { se: _() })];
if (!X) aa.push(y(W + "_ct", "Tipo", [["bt", "Baixa tensão"], ["at", "Alta tensão com transformador"]], Z, { se: _() }));
return aa.concat([m(W + "_L", "Comprimento", "num", "", Z, { un: "m", se: _(), ajuda: "vazio = desconhecido (a norma manda usar 1.000 m)" }),
y(W + "_blind", "Blindagem", X ? D : E, Z, { se: _() }),
y(W + "_rsh", "Resistência da blindagem", [["baixa", "até 1 Ω/km"], ["media", "de 1 a 5 Ω/km"], ["alta", "de 5 a 20 Ω/km"], ["acima", "acima de 20 Ω/km"]], Z, { se: _(function (ba) { return ba[W + "_blind"] === "ligada"; }) }),
m(W + "_adj", "Estrutura na outra ponta da linha", "sel", "nao", Z, { se: _(), opcoes: [["nao", "Não informar"], ["sim", "Informar medidas"]] }),
m(W + "_aL", "Comprimento dela", "num", "", Z, { un: "m", se: $ }), m(W + "_aW", "Largura dela", "num", "", Z, { un: "m", se: $ }), m(W + "_aH", "Altura dela", "num", "", Z, { un: "m", se: $ }),
y(W + "_aCD", "Posição dela", A, Z, { se: $ })]);
}
function I(W, X) { var Y = Number(W.nzonas) || 1; for (var Z = 1; Z <= Y; Z++) if (W["z" + Z + "sis"] === X || W["z" + Z + "sis"] === "ambos") return true; return false; }
var J = q.concat([
m("HP", "Altura do topo da saliência, a partir do solo", "num", "", "Edificação", { un: "m", ajuda: "antena ou caixa d'água mais alta que a cobertura; vazio = não há" }),
m("ng", "Densidade de descargas NG", "num", "", "Edificação", { un: "/km²·ano", ajuda: "tabela do Anexo F da NBR 5419-2:2026, pelo município" }),
y("cd", "Posição da edificação", A, "Edificação"),
y("rs", "Tipo de construção", [["robusta", "Concreto armado ou estrutura metálica"], ["simples", "Madeira ou alvenaria simples"]], "Edificação"),
m("nt", "Total de pessoas na edificação", "num", "", "Edificação"),
m("wm1", "Malha de blindagem da estrutura (largura)", "num", "", "Edificação", { un: "m", ajuda: "vazio = sem blindagem" })],
H("l", false), H("s", true), [
y("mesmaRota", "As duas linhas seguem o mesmo caminho?", [["sim", "Sim"], ["nao", "Não"]], "Linhas", { se: function (W) { return F(W) && G(W); } }),
m("rho", "Resistividade do solo", "num", "", "Linhas", { un: "Ω·m", se: function (W) { return (F(W) && W.l_inst === "enterrada") || (G(W) && W.s_inst === "enterrada"); } }),
y("uwE", "Tensão suportável dos equipamentos de energia", [["1.5", "1,5 kV"], ["2.5", "2,5 kV"], ["4", "4 kV"], ["6", "6 kV"], ["1", "1 kV"], ["0.5", "0,5 kV"], ["0.35", "0,35 kV"]], "Equipamentos", { se: function (W) { return I(W, "energia"); } }),
y("uwS", "Tensão suportável dos equipamentos de sinal", [["1", "1 kV"], ["1.5", "1,5 kV"], ["2.5", "2,5 kV"], ["4", "4 kV"], ["6", "6 kV"], ["0.5", "0,5 kV"], ["0.35", "0,35 kV"]], "Equipamentos", { se: function (W) { return I(W, "sinal"); } })]);
function K(W) {
var X = "z" + W, Y = "Zona " + W;
function Z(aa) { return function (ba) { return W <= (Number(ba.nzonas) || 1) && (!aa || aa(ba)); }; }
var _ = Z(function (aa) { return aa[X + "sis"] && aa[X + "sis"] !== "nenhum"; });
var $ = function (aa) { return String(aa[X + "rf"] || "").indexOf("ex") === 0; };
return [
m(X + "nome", "Nome", "texto", "", Y, { se: Z(), ph: W === 1 ? "Edificação inteira" : "Zona " + W }),
m(X + "nz", "Pessoas na zona", "num", "", Y, { se: Z() }),
m(X + "tz", "Horas por ano com pessoas", "num", "", Y, { se: Z(), ajuda: "o ano inteiro são 8.760 h" }),
y(X + "tipo", "Uso", [["outro", "Residencial e outros"], ["industrial", "Industrial ou comercial"], ["reuniao", "Entretenimento público, igreja, museu"], ["hospital", "Hospital, hotel, escola, edifício cívico"]], Y, { se: Z() }),
y(X + "piso", "Piso ou solo", [["agricola", "Terra ou concreto"], ["marmore", "Mármore ou cerâmica"], ["brita", "Brita, tapete ou carpete"], ["asfalto", "Asfalto, linóleo ou madeira"]], Y, { se: Z() }),
y(X + "rf", "Risco de incêndio ou explosão", [["nenhum", "Nenhum"], ["baixo", "Incêndio baixo (até 400 MJ/m²)"], ["normal", "Incêndio normal (400 a 800 MJ/m²)"], ["alto", "Incêndio alto (800 MJ/m² ou material combustível)"], ["ex2", "Explosão: zonas 2 ou 22"], ["ex1", "Explosão: zonas 1 ou 21"], ["ex0", "Explosão: zonas 0, 20 ou explosivo sólido"]], Y, { se: Z() }),
y(X + "rp", "Proteção contra incêndio", [["nenhuma", "Nenhuma"], ["manual", "Extintores, hidrantes, alarme manual, compartimentação"], ["automatica", "Sistema automático (protegido contra surtos)"]], Y, { se: Z(function (aa) { return !$(aa); }) }),
y(X + "hz", "Perigo especial", [["nenhum", "Nenhum"], ["panicoBaixo", "Pânico baixo (até 2 andares e 100 pessoas)"], ["panicoMedio", "Pânico médio (100 a 1.000 pessoas)"], ["dificil", "Difícil evacuação (pessoas imobilizadas)"], ["panicoAlto", "Pânico alto (mais de 1.000 pessoas)"]], Y, { se: Z() }),
y(X + "vital", "Falha de equipamento põe vida em risco?", [["nao", "Não"], ["uti", "Sim: UTI ou bloco cirúrgico"], ["outro", "Sim: outras áreas de hospital ou sistema vital"]], Y, { se: Z(function (aa) { return !$(aa); }) }),
y(X + "patr", "Patrimônio cultural (museu, galeria, bem tombado)?", [["nao", "Não"], ["sim", "Sim"]], Y, { se: Z() }),
m(X + "cult", "Parte do valor do prédio e conteúdo", "num", "", Y, { un: "%", se: Z(function (aa) { return aa[X + "patr"] === "sim"; }) }),
m(X + "pta", "Proteção contra toque e passo junto às descidas", "sel", "nenhuma", Y, { se: Z(), opcoes: [["nenhuma", "Nenhuma"], ["aviso", "Placas de aviso"], ["isolacao", "Isolação das descidas"], ["solo", "Malha de equipotencialização do solo"], ["natural", "Descida natural (concreto armado ou estrutura metálica)"], ["restricao", "Acesso fisicamente restrito"]] }),
m(X + "ptu", "Proteção contra toque nas linhas", "sel", "nenhuma", Y, { se: Z(), opcoes: [["nenhuma", "Nenhuma"], ["aviso", "Placas de aviso"], ["isolacao", "Isolação"], ["restricao", "Acesso fisicamente restrito"]] }),
y(X + "sis", "Sistemas internos", [["ambos", "Energia e sinal"], ["energia", "Só energia"], ["sinal", "Só sinal"], ["nenhum", "Nenhum"]], Y, { se: Z() }),
y(X + "ks3e", "Fiação de energia", L, Y, { se: Z(function (aa) { return aa[X + "sis"] === "ambos" || aa[X + "sis"] === "energia"; }) }),
y(X + "ks3s", "Fiação de sinal", L, Y, { se: Z(function (aa) { return aa[X + "sis"] === "ambos" || aa[X + "sis"] === "sinal"; }) }),
m(X + "wm2", "Malha de blindagem interna (largura)", "num", "", Y, { un: "m", se: _, ajuda: "vazio = não há" }),
y(X + "critico", "Sistema crítico (a falha afeta a comunidade)?", [["nao", "Não"], ["sim", "Sim"]], Y, { se: _ }),
y(X + "expo", "Há equipamento exposto ao raio direto (na cobertura)?", [["nao", "Não"], ["sim", "Sim"]], Y, { se: _ })];
}
var L = [["nenhum", "Sem cuidado para evitar laços"], ["grandes", "Evitando grandes laços"], ["medios", "Mesmo eletroduto (evita laços médios)"], ["pequenos", "Mesmo cabo (laços pequenos)"], ["blindado", "Blindada ou em eletroduto metálico ligado"]];
var M = [m("nzonas", "Número de zonas", "sel", "1", "Zonas", { opcoes: [["1", "1 (edificação inteira)"], ["2", "2"], ["3", "3"], ["4", "4"]], ajuda: "separe por piso, compartimento corta-fogo, blindagem ou uso" })]
.concat(K(1), K(2), K(3), K(4));
function N(W) {
if (!W || (W.linhaE === undefined && W.comprimentoE === undefined) || W.nzonas !== undefined) return null;
var X = { nzonas: "1", le: "sim", se: W.linhaS === "nenhuma" ? "nao" : "sim" }, Y = W;
function Z($, aa, ba) { if (Y[aa] != null && Y[aa] !== "") X[$] = ba ? (ba[Y[aa]] != null ? ba[Y[aa]] : "") : Y[aa]; }
Z("L", "L"); Z("W", "W"); Z("H", "H"); Z("cd", "local"); Z("l_amb", "ambiente"); Z("l_inst", "linhaE"); Z("l_ct", "ct", { bt: "bt", mt: "at" });
Z("l_L", "comprimentoE");
if (X.se === "sim") { Z("s_inst", "linhaS"); Z("s_amb", "ambiente"); Z("s_L", "comprimentoS"); }
Z("z1tipo", "tipo", { outro: "outro", comercial: "industrial", publico: "reuniao", escola: "hospital", hospital: "hospital" });
Z("z1rf", "risco"); Z("z1rp", "incendio"); Z("z1hz", "panico"); Z("z1piso", "piso");
Z("z1pta", "toque"); Z("z1ptu", "toque", { nenhuma: "nenhuma", aviso: "aviso", isolacao: "isolacao", solo: "nenhuma", restricao: "restricao" });
var _ = Y.ng != null && Y.ng !== "" ? " A densidade antiga era " + Y.ng + ": confira no Anexo F e digite." : "";
return { valores: X, aviso: "Este projeto foi salvo com a triagem antiga (método de 2015). Os dados que ainda servem vieram preenchidos; a análise de 2026 pede outros (pessoas, horas, zonas, blindagem, equipamentos) e não traz resultado sem eles." + _ };
}
function O(W) { return W.indicado ? W.indicado.rot : "Nenhuma combinação atende"; }
function P(W) {
return '<table class="nc-tab"><thead><tr><th>Proteção</th><th>R1 (10⁻⁵)</th><th>R3 (10⁻⁴)</th><th>Maior F/FT</th><th></th></tr></thead><tbody>' + W.casos.map(function (X) {
var Y = 0; X.zonas.forEach(function (_) { if (_.F != null) Y = Math.max(Y, _.F / _.FT); });
var Z = X === W.indicado ? ' class="nc-indicada"' : "";
return "<tr" + Z + "><td>" + h(X.rot) + (X === W.indicado ? " <b>(indicada)</b>" : "") + "</td><td>" + Q(X.R1 * 1e5) + "</td><td>" + (X.R3 == null ? "-" : Q(X.R3 * 1e4)) + "</td><td>" + Q(Y) + "</td><td>" + (X.ok ? "atende" : "não") + "</td></tr>";
}).join("") + "</tbody></table>";
}
function Q(W) { if (W === 0) return "0"; if (W < 0.001) return "< 0,001"; return W >= 100 ? Math.round(W).toString() : W.toFixed(W < 1 ? 3 : 2).replace(".", ","); }
function R(W) {
var X = ["RA", "RB", "RC", "RM", "RU", "RV", "RW", "RZ"];
return '<table class="t"><thead><tr><th>Zona</th>' + X.map(function (Y) { return "<th>" + Y + "</th>"; }).join("") + "<th>R1</th><th>F (/ano)</th></tr></thead><tbody>" + W.zonas.map(function (Y) {
return "<tr><td>" + h(Y.nome) + "</td>" + X.map(function (Z) { return "<td>" + c().cien(Y.comp[Z]) + "</td>"; }).join("") + "<td>" + c().cien(Y.R1) + "</td><td>" + (Y.F == null ? "-" : Q(Y.F)) + "</td></tr>";
}).join("") + "</tbody></table>";
}
var S = {
id: "ele-spda-risco", chave: "raerp:eletrica:", titulo: "SPDA: análise de risco (NBR 5419-2)", abas: ["dados", "cargas", "resultados", "detalhe", "docs"], rotulos: { cargas: "Zonas" }, dados: J, cargas: M,
migrar: N,
acoesDados: [{ rotulo: "Usar as medidas do modelo", fn: p }],
entrada: l, calcular: function (W) { return j(d().calcular(W), W); },
resumo: function (W) {
if (W.incompleto) return '<p class="nc-erro">Faltam ' + W.faltam.length + " dado(s), listados em Pendências. Sem eles não há indicação.</p>";
return k([["Indicação", O(W)], ["Raios na estrutura por ano", c().cien(W.ND)], ["R1 sem proteção", c().cien(W.casos[0].R1)], ["R1 com a indicada", c().cien(W.alvo.R1)]]) + P(W);
},
figuras: function (W) { return W.incompleto ? [] : [{ titulo: "Risco R1 por combinação de proteção", svg: e().risco(W) }]; },
detalhe: function (W) { return W.incompleto ? "" : "<h4>Componentes com a proteção indicada</h4>" + R(W.alvo) + "<h4>Sem proteção</h4>" + R(W.casos[0]); },
docsTexto: "Memorial com o risco, a frequência de danos, as premissas e as combinações de proteção avaliadas.",
memorial: function (W) {
var X = "Análise de risco de descargas atmosféricas (NBR 5419-2:2026)";
if (W.incompleto) return { titulo: X + " — INCOMPLETA", secoes: [], figuras: [], quantitativos: [], fontes: n };
return { titulo: X, secoes: [{ titulo: "Combinações avaliadas", html: P(W) }, { titulo: "Componentes com a proteção indicada", html: R(W.alvo) }, { titulo: "Componentes sem proteção", html: R(W.casos[0]) }],
figuras: [{ titulo: "Risco R1 por combinação", svg: e().risco(W) }], tituloQuantidades: "Resumo", quantitativos: [["Indicação", O(W)]], fontes: n };
}
};
function T(W) { if (!g()) { f(b); return null; } return a.NativCalcUI ? a.NativCalcUI.abrir(W) : null; }
function U(W) {
var X = a.BimRibbon; if (!X || !W || !a.EleSpda) return false;
X.acrescentar("instalacoes", "Instalações", "SPDA e energia", [
{ id: "ele-spda", rotulo: "SPDA", icone: "raio", grande: true, dica: "Proteção contra raios: malha e captores com esfera rolante, descidas, anel de aterramento, distância de segurança, materiais, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
{ id: "ele-spda-risco", rotulo: "Risco\nde raios", icone: "calculadora", grande: true, dica: "Análise de risco e frequência de danos da NBR 5419-2:2026, por zonas, com a proteção indicada. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
W["ele-spda"] = function () { T(w); return true; };
W["ele-spda-risco"] = function () { T(S); return true; };
return true;
}
var V = { registrar: U, abrir: T, PROJETO: w, RISCO: S, doModelo: p, liberada: g };
a.EleSpdaUI = V;
if (typeof module !== "undefined" && module.exports) module.exports = V;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
