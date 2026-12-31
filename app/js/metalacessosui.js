/*RA:250daa2bcc060c742013f60dcdfefb76:5be617a2e18b858a1dcc90ab4dcab834*/
(function (a) {
"use strict";
function b() { return a.MetalProntas || null; }
function c() { return a.MetalProntasUI || null; }
function d() { return a.MetalAcessos || null; }
function e() { return a.AcoAcessos || null; }
function f() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (u) { return false; } }
function g(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function h(u) { return String(u == null ? "" : u).replace(/[&<>"]/g, function (v) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[v]; }); }
function i(u, v) { v = v == null ? 2 : v; return (Math.round(g(u, 0) * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ","); }
function j(u) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(u); } catch (v) {} }
function k(u, v, w) { try { if (a.UI && a.UI.toast) a.UI.toast(u, v || "info", w || 6000); } catch (x) {} }
var l = { norma: "nr12", forma: "patamares", desnivel: 3.0, largura: 0.8, degrau: "grade", gradeH: 0.030, gradeT: 0.005, gradeA: 0.030, rodape: true, hRodape: 0.20,
guarda: "dois", montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", espac: 1.0, usoGuarda: "industrial", usoPiso: "escada-sem-publico", longarina: "C200X17.1",
fixPe: "auto", fixTopo: "auto" };
var m = {
nr12: l,
"nr12-ingreme": { norma: "nr12-ingreme", forma: "patamares", desnivel: 2.5, largura: 0.6, degrau: "grade", gradeH: 0.030, gradeT: 0.005, rodape: true, montante: "HSS73X5.2", usoGuarda: "industrial", longarina: "C150X12.2" },
nbr9050: { norma: "nbr9050", forma: "patamares", desnivel: 3.0, largura: 1.2, degrau: "xadrez", tDegrau: 0.0095, espelho: true, rodape: false, guarda: "dois", montante: "HSS73X5.2", corrimao: "HSS42.2X3.6", usoGuarda: "industrial", usoPiso: "escada-publico", longarina: "C250X22.8" },
emergencia: { norma: "emergencia", forma: "U", desnivel: 3.0, largura: 1.2, degrau: "xadrez", tDegrau: 0.0095, espelho: true, rodape: false, guarda: "dois", montante: "HSS73X5.2", corrimao: "HSS48.3X3.7", usoGuarda: "industrial", usoPiso: "escada-publico", longarina: "C250X22.8" }
};
var n = [
{ id: "met-ac-escolher", rotulo: "Escolher o\nacesso", icone: "alvo", grande: true, dica: "Desnível, espaço em planta e o uso → o meio de acesso pela norma (rampa, escada, escada de degraus, marinheiro; rota acessível; saída de emergência), com o motivo e o item — e o botão que abre o diálogo dele." },
{ id: "met-ac-galeria", rotulo: "Galeria de\nmodelos", icone: "camadas", grande: true, dica: "Guarda-corpos (industrial de 2 e 3 travessas, tela, chapa perfurada, barras verticais para uso público, tubular redondo e quadrado, vidro, cancela, corrimão duplo) e escadas (patamar intermediário, emergência, navio, degrau dobrado, xadrez ou grade, escada fixa com descanso) — com a prévia, a norma de cada um e o botão que abre o diálogo." },
{ id: "met-ac-escada", tipo: "escada", rotulo: "Escada\nindustrial", icone: "niveis", grande: true, dica: "Escada pela norma escolhida (NR-12 industrial, NBR 9050 acessível, saída de emergência): degrau calculado, patamares de descanso, guarda-corpo com intermediária e rodapé; conformidade e cálculo da longarina, do degrau e do montante ao vivo." },
{ id: "met-ac-escada-linha", rotulo: "Escada\npor linha", icone: "desLinha", grande: true, dica: "Puxe a linha do topo (borda do piso de cima) para baixo, ou do pé para cima: enquanto o comprimento não vence a altura pela norma (NR-12: espelho 20–25 cm, piso ≥ espelho, patamar a cada 3,00 m) a prévia fica VERMELHA com quanto falta; ao caber, VERDE. Chegando num piso/laje, abre a passagem com guarda-corpo; a fixação (ancorada, parafusada, soldada ou apoiada com pés de apoio) já vem dimensionada." },
{ id: "met-ac-marinheiro", tipo: "marinheiro", rotulo: "Escada de\nmarinheiro", icone: "regua", grande: true, dica: "Escada fixa tipo marinheiro (NR-12, 13): gaiola acima de 3,50 m, lances de até 6 m com plataforma de descanso acima de 10 m, montantes passando 1,10 m no topo e cancela de autofechamento. Clique no pé da escada." },
{ id: "met-ac-helicoidal", tipo: "helicoidal", rotulo: "Escada no\ntanque", icone: "ciclo", grande: true, dica: "Escada helicoidal enrolada no costado do tanque: degrau pela NR-12 na linha de percurso, patamar de descanso a cada 3,00 m, consoles radiais e guarda-corpo do lado de fora. Clique o centro do tanque." },
{ id: "met-ac-rampa", tipo: "rampa", rotulo: "Rampa", icone: "desLinha", grande: true, dica: "Rampa de aço pela NR-12 (até 20°, peças transversais acima de 10°) ou pela NBR 9050 (até 8,33 %, patamar entre segmentos, corrimão duplo com prolongamento). Clique o pé da rampa." },
{ id: "met-ac-plataforma", tipo: "plataforma", rotulo: "Plataforma\nde manutenção", icone: "laje", grande: true, dica: "Plataforma retangular por dois cantos: pilares, vigas, piso em grade, guarda-corpo NR-12 (1,10 m, intermediária a 0,70 m, rodapé 0,20 m) e a abertura de acesso com cancela." },
{ id: "met-ac-anelar", tipo: "anelar", rotulo: "Plataforma\nanelar", icone: "desCirculo", grande: true, dica: "Plataforma em volta de tanque ou equipamento cilíndrico: consoles radiais no costado com mão-francesa, viga de borda, piso em setores de grade e guarda-corpo. Clique o centro do tanque." },
{ id: "met-ac-passarela", tipo: "passarela", rotulo: "Passarela", icone: "desLinha", grande: true, dica: "Passarela reta por dois cliques (começo e fim), apoiada nas pontas ou em pilares, piso em grade e guarda-corpo NR-12 dos dois lados." },
{ id: "met-ac-guarda", tipo: "guardacorpo", rotulo: "Guarda-\ncorpo", icone: "grade", grande: true, dica: "Guarda-corpo por POLILINHA (cliques, Enter fecha; Backspace desfaz) ou por RETÂNGULO (os 4 lados, com um lado aberto para o acesso), no 3D ou na planta: montantes, corrimão sem superfície plana, intermediária e rodapé; a força horizontal da NBR 6120 (2,0 kN/m industrial) verificada no montante, na solda da base e nos travessões." },
{ id: "met-ac-corrimao", tipo: "corrimaoparede", rotulo: "Corrimão\nde parede", icone: "regua", grande: true, dica: "Corrimão preso na parede: duas alturas (0,92 e 0,70 m), Ø 30–45 mm, 4 cm da parede, prolongamento de 0,30 m com as pontas recurvadas e suportes verificados com 900 N. Clique o começo e o fim na face da parede." },
{ id: "met-ac-piso", tipo: "piso", rotulo: "Piso\nindustrial", icone: "camadas", grande: true, dica: "Piso em grade, chapa xadrez, expandida ou perfurada por RETÂNGULO (2 cantos) ou CONTORNO (cliques, Enter fecha; Backspace desfaz): a estrutura de suporte sai dimensionada — vigas de borda e intermediárias no vão máximo do piso (tabela de vão × carga do catálogo) e pilaretes até o nível de baixo quando não há apoio." },
{ id: "met-ac-verificar", rotulo: "Verificar\nacesso", icone: "livro", grande: true, dica: "Selecione uma peça de um acesso (escada, marinheiro, plataforma, anelar, passarela, guarda-corpo, piso): a conformidade item a item com a norma e a correção, as verificações e o memorial." }
];
var o = {}; n.forEach(function (u) { if (u.tipo) o[u.tipo] = u.id; });
var p = [["", "Retorno ao montante (padrão)"], ["retorno", "Retorno ao montante (curva de 180°)"], ["curva", "Curva para baixo com tampão"], ["tampao", "Tampão no tubo"]];
function q() {
var u = c(), v = u ? u.USO_GUARDA : [], w = u ? u.USO_PISO : [];
var x = [["piso", "Piso", "sel", [["grade", "Grade eletrofundida"], ["xadrez", "Chapa xadrez"]]], ["gradeH", "Grade: altura da barra portante (m)", "num"], ["gradeT", "Grade: espessura da barra (m)", "num"], ["gradeA", "Grade: passo das barras (m)", "num"], ["tPiso", "Chapa xadrez: espessura (mm)", "mm"]];
var y = [["montante", "Montante do guarda-corpo", "cat", ["HSSC", "HSSR"]], ["corrimao", "Corrimão (travessão superior)", "cat", ["HSSC", "HSSR"]], ["espac", "Montantes a cada (m)", "num"], ["intermediaria", "Travessa intermediária (m do piso)", "num"], ["rodape", "Rodapé", "check"], ["hRodape", "Altura do rodapé (m)", "num"], ["usoGuarda", "Força no guarda-corpo (NBR 6120)", "sel", v]];
return {
marinheiro: [["altura", "Altura a vencer (m)", "num"], ["largura", "Largura entre montantes (m)", "num"], ["espac", "Degraus a cada (m, máx.)", "num"], ["afast", "Afastamento da parede (m)", "num"],
["diamDegrau", "Degrau: diâmetro/lado (m)", "num"], ["secaoDegrau", "Seção do degrau", "sel", [["redonda", "Barra redonda serrilhada"], ["quadrada", "Barra quadrada"]]], ["antiderrapante", "Degrau antiderrapante (serrilhado/ranhura)", "check"],
["gaiola", "Gaiola", "sel", [["auto", "Automática (acima de 3,50 m)"], ["sim", "Sempre"], ["nao", "Sem gaiola"]]], ["gaiolaDiam", "Diâmetro da gaiola (m)", "num"], ["gaiolaInicio", "Gaiola a partir de (m do piso)", "num"], ["arcosEsp", "Arcos a cada (m)", "num"], ["gaiolaVert", "Barras verticais a cada (m, no arco)", "num"],
["ultrapassa", "Montantes e gaiola passam do topo (m)", "num"], ["lanceMax", "Altura máx. por lance (m; NR-12 13 g: até 6,00 m entre descansos)", "num"], ["descansoSempre", "Plataforma de descanso também abaixo de 10 m", "check"], ["deslocLances", "Deslocamento entre lances (m)", "num"], ["cancela", "Cancela de autofechamento no topo", "check"],
["saida", "Saída no topo", "sel", [["frente", "Pela frente (piso de cima atrás da parede)"], ["esquerda", "Pela esquerda (plataforma de desembarque)"], ["direita", "Pela direita (plataforma de desembarque)"]]], ["desembarqueLarg", "Largura da plataforma de desembarque (m)", "num"],
["outrosImpossiveis", "Rampa/escada/plataforma tecnicamente impossíveis aqui (NR-12 1.3; NR-35 Anexo III 4.1.2.1)", "check"],
["spqDefinido", "SPQ definido pelo item 35.6 com análise de risco (NR-35 Anexo III 5.2.1.1 f)", "check"], ["projetoHabilitado", "Projeto por profissional legalmente habilitado (NR-35 Anexo III 5.2.1.1 g)", "check"]],
plataforma: [["Lx", "Comprimento em X (m) — ou 2 cliques", "num"], ["Lz", "Largura em Z (m) — ou 2 cliques", "num"], ["altura", "Cota do piso — topo do aço (m)", "num"], ["vaosX", "Vãos em X", "int"], ["vaosZ", "Vãos em Z", "int"], ["espSec", "Secundárias a cada (m)", "num"],
["principal", "Vigas principais", "cat", ["W", "GERDAU"]], ["secundaria", "Vigas secundárias", "cat", ["W", "GERDAU", "C"]], ["pilar", "Pilares", "cat", ["W", "GERDAU", "HSSR"]]].concat(x).concat(y).concat([
["frente", "Guarda-corpo na frente (Z mín.)", "check"], ["fundo", "Guarda-corpo no fundo (Z máx.)", "check"], ["esquerda", "Guarda-corpo à esquerda (X mín.)", "check"], ["direita", "Guarda-corpo à direita (X máx.)", "check"],
["contraventoPlano", "Contraventamento no plano do piso (vários vãos)", "check"],
["abertura", "Abertura de acesso", "sel", [["frente", "Na frente"], ["fundo", "No fundo"], ["esquerda", "À esquerda"], ["direita", "À direita"], ["", "Sem abertura"]]], ["aberturaLarg", "Largura da abertura (m)", "num"], ["aberturaPos", "Posição da abertura (0 a 1 no lado)", "num"], ["cancela", "Cancela na abertura", "check"],
["abastecimento", "Plataforma de abastecimento/sujidade (guarda 1,00–1,10 m)", "check"], ["usoPiso", "Sobrecarga (NBR 6120)", "sel", w], ["qInformado", "Sobrecarga do projeto (kN/m², se maior)", "num"], ["contraventar", "Contraventamento em X", "check"], ["placaBase", "Placa de base", "check"]]),
anelar: [["raioTanque", "Raio EXTERNO do costado (m)", "num"], ["altura", "Cota do piso (m acima da base)", "num"], ["largura", "Largura útil (m)", "num"], ["angIni", "Ângulo inicial (°)", "num"], ["abertura", "Ângulo da plataforma (°; 360 = volta inteira)", "num"],
["folga", "Folga entre costado e piso (m)", "num"], ["espConsoles", "Consoles a cada (m, na borda de fora)", "num"], ["console", "Console", "cat", ["C", "GERDAU-U", "W"]], ["vigaBorda", "Viga de borda", "cat", ["C", "GERDAU-U", "L"]],
["maoFrancesa", "Mão-francesa nos consoles", "check"], ["diagonal", "Perfil da mão-francesa", "cat", ["L"]], ["acessoPonta", "Ponta aberta para o acesso", "sel", [["inicio", "No ângulo inicial"], ["fim", "No ângulo final"], ["nenhuma", "Nenhuma (fechar as duas)"]]]].concat(x).concat(y).concat([["usoPiso", "Sobrecarga (NBR 6120)", "sel", w]]),
passarela: [["comprimento", "Comprimento (m) — ou 2 cliques", "num"], ["largura", "Largura útil (m)", "num"], ["altura", "Cota do piso (m)", "num"], ["apoio", "Apoio", "sel", [["pontas", "Nas pontas (estrutura existente)"], ["pilares", "Em pilares"]]], ["vaos", "Vãos (pilares)", "int"],
["viga", "Vigas longitudinais", "cat", ["W", "GERDAU", "C", "GERDAU-U"]], ["travessa", "Travessas", "cat", ["W", "GERDAU", "C", "L"]], ["pilar", "Pilares", "cat", ["W", "GERDAU", "HSSR"]], ["espSec", "Travessas a cada (m)", "num"],
["contraventar", "Contraventamento em X (com pilares)", "check"], ["contravento", "Perfil do contraventamento", "cat", ["L"]]].concat(x).concat(y).concat([["usoPiso", "Sobrecarga (NBR 6120)", "sel", w]]),
corrimaoparede: [["comprimento", "Comprimento (m) — ou 2 cliques", "num"], ["lado", "Lado do corrimão (olhando do começo para o fim)", "sel", [["esquerda", "À esquerda da parede"], ["direita", "À direita da parede"]]], ["norma", "Norma", "sel", [["nbr9050", "NBR 9050 (rota acessível)"], ["emergencia", "Saída de emergência (IT)"]]],
["duplo", "Duas alturas (0,92 e 0,70 m)", "check"], ["alturaSup", "Altura de cima (m)", "num"], ["alturaInf", "Altura de baixo (m)", "num"], ["folga", "Folga até a parede (m)", "num"], ["prolongamento", "Prolongamento nas pontas (m)", "num"],
["corrimao", "Tubo do corrimão", "cat", ["HSSC"]], ["espSuportes", "Suportes a cada (m)", "num"], ["suporteD", "Suporte: barra redonda Ø (m)", "num"]],
guardacorpo: [["caminho", "Caminho livre — x z; x z… (m, relativo; os cliques preenchem)", "txt"], ["comprimento", "Comprimento (m) — sem caminho", "num"], ["retornoIni", "Retorno no começo (m; encontro em L)", "num"], ["retornoFim", "Retorno no fim (m)", "num"], ["ladoRetorno", "Lado dos retornos", "sel", [["esquerda", "À esquerda (do começo para o fim)"], ["direita", "À direita"]]],
["travessasExtra", "Travessas a mais entre o rodapé e a intermediária", "int"], ["fixacao", "Fixação do montante", "sel", [["auto", "Automática por montante (aço: soldado; concreto: chapa chumbada)"], ["solda", "Soldado na estrutura"], ["chapa", "Chapa de base chumbada (laje)"]]], ["concEsp", "Laje da chapa chumbada: espessura (m; 0 = do modelo)", "num"], ["concFck", "Laje da chapa chumbada: fck (MPa; 0 = do modelo — sem fck a ancoragem do chumbador fica A CONFIRMAR)", "num"], ["alturaGuarda", "Altura do travessão superior (m)", "num"], ["norma", "Norma", "sel", [["nr12", "NR-12 (industrial)"], ["nbr14718", "NBR 14718 (edificação)"], ["nbr9050", "NBR 9050 / NBR 14718 (rota acessível)"]]], ["perna", "Solda da base: perna do filete (mm)", "num"], ["abastecimento", "Plataforma de abastecimento (1,00–1,10 m)", "check"],
["preenchimento", "Preenchimento entre os montantes", "sel", [["travessas", "Travessas (industrial)"], ["barras", "Barras verticais"], ["tela", "Tela (malha soldada)"], ["perfurada", "Chapa perfurada"], ["vidro", "Vidro laminado"]]], ["publico", "Uso público (vão-luz ≤ 0,11 m — NBR 14718)", "check"],
["vaoBarras", "Barras: vão livre máximo (m)", "num"], ["barraD", "Barras: diâmetro da barra redonda (m)", "num"], ["telaMalha", "Tela: malha (m)", "num"], ["telaFio", "Tela: fio (m)", "num"], ["tPainel", "Chapa perfurada: espessura (m)", "num"], ["furoD", "Chapa perfurada: furo Ø (m)", "num"], ["furoPasso", "Chapa perfurada: passo dos furos (m)", "num"],
["vidroComp", "Vidro laminado (mm): 8+8, 10+10…", "txt"], ["vidroFix", "Fixação do vidro", "sel", [["montante", "Garras nos montantes"], ["perfil", "Perfil de base no piso (sem montantes)"]]],
["abertura", "Abertura de acesso (m; 0 = sem)", "num"], ["aberturaPos", "Posição da abertura no comprimento (0 a 1)", "num"], ["cancela", "Cancela de autofechamento na abertura", "check"],
["corrimaoDuplo", "Corrimão duplo a 0,92 e 0,70 m (NBR 9050)", "check"], ["soCorrimao", "Só o corrimão duplo sobre montantes (sem guarda-corpo)", "check"], ["prolongamento", "Corrimão: prolongamento nas pontas (m)", "num"],
["terminalIni", "Acabamento da ponta do começo", "sel", p], ["terminalFim", "Acabamento da ponta do fim", "sel", p],
["ladoAberto", "Retângulo: lado aberto para o acesso", "sel", [["", "Nenhum (os 4 lados)"], ["frente", "Frente (Z mín.)"], ["direita", "Direita (X máx.)"], ["fundo", "Fundo (Z máx.)"], ["esquerda", "Esquerda (X mín.)"]]]].concat(y),
rampa: [["norma", "Norma", "sel", [["nr12", "Industrial — NR-12 (até 20°)"], ["nbr9050", "Rota acessível — NBR 9050 (até 8,33 %)"]]], ["desnivel", "Desnível (m)", "num"], ["inclinacao", "Inclinação (%)", "num"], ["largura", "Largura útil (m)", "num"],
["segMax", "Desnível máx. por segmento (m; 0 = o da norma)", "num"], ["patamarComp", "Comprimento do patamar (m)", "num"], ["vaoMax", "Apoios (pilaretes) a cada (m)", "num"], ["espTravessas", "Travessas sob o piso a cada (m)", "num"],
["longarina", "Longarinas", "cat", ["C", "GERDAU-U"]], ["travessa", "Travessas", "cat", ["C", "L", "GERDAU-U"]], ["pilarete", "Pilaretes", "cat", ["HSSR", "HSSC", "W"]],
["piso", "Piso", "sel", [["xadrez", "Chapa xadrez"], ["grade", "Grade"]]], ["tPiso", "Chapa xadrez: espessura (mm)", "mm"], ["pecasTransversais", "Peças transversais acima de 10° (NR-12, 6)", "check"], ["espPecas", "Peças transversais a cada (m)", "num"],
["guarda", "Guarda-corpo", "sel", [["dois", "Nos dois lados"], ["um", "Só de um lado"], ["nenhum", "Nenhum"]]]].concat(y).concat([["usoPiso", "Sobrecarga (NBR 6120)", "sel", w]]),
helicoidal: [["raioTanque", "Raio EXTERNO do costado (m)", "num"], ["altura", "Altura a vencer (m)", "num"], ["largura", "Largura útil (m)", "num"], ["folga", "Folga entre costado e escada (m)", "num"], ["angIni", "Ângulo do pé da escada (°)", "num"],
["sentido", "Sobe girando", "sel", [["anti-horario", "Anti-horário"], ["horario", "Horário"]]], ["norma", "Norma do degrau", "sel", [["nr12", "Industrial — NR-12 (20° a 45°)"], ["nr12-ingreme", "NR-12 íngreme (45° a 75°)"], ["emergencia", "Saída de emergência (IT)"]]],
["lanceMax", "Altura máx. por lance (m; 0 = a da norma)", "num"], ["patamarComp", "Comprimento do patamar (m, na linha de percurso)", "num"], ["longarina", "Longarinas", "cat", ["C", "GERDAU-U"]], ["console", "Consoles", "cat", ["C", "GERDAU-U", "W"]], ["espConsoles", "Consoles a cada (m)", "num"],
["degrau", "Degrau", "sel", [["grade", "Grade"], ["xadrez", "Chapa xadrez"]]], ["gradeH", "Grade: altura da barra (m)", "num"], ["gradeT", "Grade: espessura da barra (m)", "num"]].concat(y).concat([["usoPiso", "Sobrecarga (NBR 6120)", "sel", w]]),
piso: [["Lx", "Comprimento em X (m) — ou 2 cliques", "num"], ["Lz", "Largura em Z (m) — ou 2 cliques", "num"], ["material", "Tipo", "sel", [["grade", "Grade eletrofundida"], ["xadrez", "Chapa xadrez"], ["expandida", "Chapa expandida"], ["perfurada", "Chapa perfurada"], ["lisa", "Chapa lisa"]]],
["t", "Chapa: espessura (m)", "num"], ["gradeH", "Grade: altura da barra portante (m)", "num"], ["gradeT", "Grade: espessura da barra (m)", "num"], ["gradeA", "Grade: passo das barras (m)", "num"], ["gradeB", "Grade: passo das travessas (m)", "num"],
["losangoMenor", "Expandida: losango menor (m)", "num"], ["cordao", "Expandida: cordão (m)", "num"], ["furoD", "Perfurada: furo Ø (m)", "num"], ["furoPasso", "Perfurada: passo (m)", "num"], ["painelMax", "Largura máx. do painel (m)", "num"], ["vao", "Vão entre apoios — sem estrutura (m)", "num"], ["usoPiso", "Sobrecarga (NBR 6120)", "sel", w], ["qInformado", "Sobrecarga do projeto (kN/m², se maior)", "num"],
["contorno", "Contorno — x z; x z… (m, relativo; os cliques preenchem)", "txt"], ["estrutura", "Estrutura de suporte", "sel", [["auto", "Automática: vigas no vão máximo do piso + pilaretes/apoios"], ["nenhuma", "Nenhuma (só os painéis)"]]],
["cotaApoio", "Pilaretes até a cota (m) — o que está embaixo manda", "num"], ["concEsp", "Concreto embaixo: espessura (m; 0 = do modelo)", "num"], ["concFck", "Concreto embaixo: fck (MPa; 0 = do modelo)", "num"], ["concBorda", "Concreto embaixo: distância dos pilaretes até a borda (m; 0 = do contorno da laje)", "num"], ["apoioMax", "Apoios (pilaretes) a cada, no máximo (m; 0 = automático: 2,5 × altura no piso baixo)", "num"]]
};
}
function r() {
if (typeof document === "undefined" || document.getElementById("mac-css")) return;
var u = document.createElement("style"); u.id = "mac-css";
u.textContent = ".mac-form{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px 12px}.mac-form label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--texto)}.mac-form label.ck{flex-direction:row;align-items:center;gap:6px}" +
".mac-rk{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}.mac-rk li{border:1px solid var(--linha);border-radius:8px;padding:8px 10px;background:var(--surface);font-size:12px;color:var(--texto)}.mac-rk li.top{border-color:var(--verde)}.mac-rk li.nao{opacity:.65}" +
".mac-rk button{margin-top:6px;min-height:30px}.mac-t{width:100%;border-collapse:collapse;font-size:11.5px;color:var(--texto)}.mac-t th,.mac-t td{border-bottom:1px solid var(--linha);padding:4px 6px;text-align:left;vertical-align:top}" +
".mac-t tr.falha td{color:var(--vermelho)}.mac-t tr.rec td{color:var(--amarelo)}.mac-ok{color:var(--verde);font-weight:600}.mac-falha{color:var(--vermelho);font-weight:600}.mac-scroll{max-height:56vh;overflow:auto}.mac-av{font-size:11px;color:var(--texto-fraco)}";
document.head.appendChild(u);
}
var s = {
COMANDOS: n, PRESETS: m, ultimaVerificacao: null, ultimaEscolha: null,
ids: function () { return n.map(function (u) { return u.id; }); },
pronto: function () { return !!(b() && c() && d() && e() && d().registrado()); },
registrar: function (u) {
if (!f() || !this.pronto()) return false;
var v = this, w = q();
Object.keys(w).forEach(function (z) { c().registrarCampos(z, w[z]); });
n.forEach(function (z) {
u[z.id] = function () {
try {
if (z.id === "met-ac-escolher") v.escolher();
else if (z.id === "met-ac-galeria") { if (a.MetalModelosUI && MetalModelosUI.pronto()) MetalModelosUI.abrir(); else k("A galeria de modelos não carregou (js/metalmodelos.js).", "erro", 8000); }
else if (z.id === "met-ac-verificar") v.verificar();
else if (z.tipo === "escada") v.escada();
else if (z.id === "met-ac-escada-linha") { if (a.MetalEscadaLinhaUI && MetalEscadaLinhaUI.pronto()) MetalEscadaLinhaUI.abrir(); else k("A escada por linha não carregou (js/metalescadalinha.js).", "erro", 8000); }
else c().comando(z.tipo);
} catch (A) { k("Acessos: " + (A && A.message ? A.message : A), "erro", 8000); }
return true;
};
});
try {
var x = a.DicaRica;
if (x && x.item && x.registrar) d().ORDEM.forEach(function (z) { var A = b().dica(z); if (A) { x.item("acesso-" + z, A); x.registrar(o[z], "acesso-" + z); } });
if (x && x.item && x.registrar) { var y = b().dica("escada"); if (y) { y = JSON.parse(JSON.stringify(y)); y.titulo = "Escada industrial"; y.dica = "Escolha a norma: NR-12 (20° a 45°: espelho 20–25 cm, piso ≥ 20 cm, descanso a cada 3,00 m), NBR 9050 (16–18 cm × 28–32 cm, patamar a cada 3,20 m, corrimão duplo) ou saída de emergência (IT do Corpo de Bombeiros)."; x.item("acesso-escada", y); x.registrar("met-ac-escada", "acesso-escada"); } }
} catch (z) {}
return true;
},
escada: function (u) {
var v = c(), w = v.prontaSelecionada();
if (w && w.tipo === "escada" && w.info && w.info.par) return v.dialogo("escada", { alvo: w });
return v.dialogo("escada", { par: m[u || "nr12"] || l });
},
escolher: function () {
if (!a.UI) return false;
r();
var u = this, v = this._escolha || { desnivel: 3, espacoPlanta: 5, frequencia: "habitual", rotaAcessivel: false, material: false };
var w = '<div data-mac="escolher"><div class="mac-form">' +
'<label><span>Desnível a vencer (m)</span><input data-mac-c="desnivel" inputmode="decimal" value="' + h(i(v.desnivel)) + '"></label>' +
'<label><span>Espaço em planta na direção do acesso (m; 0 = sem limite)</span><input data-mac-c="espacoPlanta" inputmode="decimal" value="' + h(i(v.espacoPlanta)) + '"></label>' +
'<label><span>Uso</span><select data-mac-c="frequencia"><option value="habitual"' + (v.frequencia === "habitual" ? " selected" : "") + '>Habitual (operação, todo dia)</option><option value="eventual"' + (v.frequencia === "eventual" ? " selected" : "") + '>Eventual (manutenção)</option><option value="emergencia"' + (v.frequencia === "emergencia" ? " selected" : "") + ">Saída de emergência</option></select></label>" +
'<label class="ck"><input type="checkbox" data-mac-c="rotaAcessivel"' + (v.rotaAcessivel ? " checked" : "") + "><span>Rota acessível (NBR 9050)</span></label>" +
'<label class="ck"><input type="checkbox" data-mac-c="material"' + (v.material ? " checked" : "") + "><span>Carrega material ou ferramenta</span></label></div>" +
'<div data-mac="escolha-res"></div></div>';
UI.modal("Escolher o meio de acesso", w, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var x = document.querySelector('[data-mac="escolher"]');
var y = function () { var A = {}; ["desnivel", "espacoPlanta", "frequencia", "rotaAcessivel", "material"].forEach(function (B) { var C = x.querySelector('[data-mac-c="' + B + '"]'); if (!C) return; A[B] = C.type === "checkbox" ? !!C.checked : (B === "frequencia" ? C.value : g(C.value, 0)); }); return A; };
var z = function () {
var A = y(); u._escolha = A;
var B = e().escolher(A); u.ultimaEscolha = B;
var C = x.querySelector('[data-mac="escolha-res"]'); if (!C) return;
if (!B.ok) { C.innerHTML = '<p class="mac-falha">' + h(B.motivo) + "</p>"; return; }
var D = B.ranking.length ? B.ranking : [{ tipo: B.tipo, perfil: B.perfil, angulo: B.angulo, cabe: true, motivo: B.motivo, ref: "" }];
C.innerHTML = '<ul class="mac-rk">' + D.map(function (E, F) {
return '<li class="' + (F === 0 ? "top" : "") + (E.cabe === false ? " nao" : "") + '" data-mac-tipo="' + h(E.tipo) + '"><b>' + (F === 0 ? "Recomendado: " : "") + h(t(E.tipo, E.perfil)) + "</b>" + (E.angulo != null ? " — " + i(E.angulo, 1) + "°" : "") + (E.projecao != null ? ", projeção ≈ " + i(E.projecao, 2) + " m" : "") + (E.semDegrau ? " (sem degrau uniforme pela NR-12 para esse desnível)" : (E.cabe === false ? " (não cabe)" : "")) +
'<br><span class="mac-av">' + h(E.motivo) + (E.ref ? " — " + h(E.ref) : "") + "</span>" + ("<br><button class=\"secondary\" data-mac-criar=\"" + F + '">Abrir o diálogo deste acesso</button>') + "</li>";
}).join("") + "</ul>" + (B.avisos.length ? '<ul class="mac-av">' + B.avisos.map(function (E) { return "<li>" + h(E) + "</li>"; }).join("") + "</ul>" : "");
[].slice.call(C.querySelectorAll("[data-mac-criar]")).forEach(function (E) { E.addEventListener("click", function () { var F = D[+E.getAttribute("data-mac-criar")]; UI.fecharModal(); u.abrirTipo(F, A); }); });
};
x.addEventListener("input", z); x.addEventListener("change", z); z();
return true;
},
abrirTipo: function (u, v) {
var w = c();
if (u.tipo === "marinheiro") return w.dialogo("marinheiro", { par: { altura: v.desnivel } });
if (u.tipo === "escada" || u.tipo === "escada-ingreme") { var x = JSON.parse(JSON.stringify(m[u.perfil] || l)); x.desnivel = v.desnivel; return w.dialogo("escada", { par: x }); }
if (u.tipo === "rampa") return w.dialogo("rampa", { par: u.perfil === "nbr9050" ? { norma: "nbr9050", desnivel: v.desnivel, inclinacao: 8.33, largura: 1.2, guarda: "dois", corrimao: "HSS42.2X3.6", rodape: true, hRodape: 0.05, usoGuarda: "industrial", usoPiso: "escada-publico" } : { norma: "nr12", desnivel: v.desnivel, inclinacao: Math.max(1, Math.min(36, Math.round(Math.tan((u.angulo || 10) * Math.PI / 180) * 10000) / 100)) } });
return false;
},
acessoSelecionado: function () {
var u = c(), v = u ? u.prontaSelecionada() : null;
if (!v || !v.info || !v.info.par) return null;
var w = ["escada"].concat(d().ORDEM);
return w.indexOf(v.tipo) >= 0 ? v : null;
},
refazer: function (u) {
var v = b(), w = 0, x = v.parParaRefazer(u);
if (u.tipo === "escada" && !x.norma) x.norma = "nr12";
return v.gerar(u.tipo, x, function () { return "va" + (++w); }, {});
},
verificar: function () {
var u = this.acessoSelecionado();
if (!u) { var v = "Verificar acesso: selecione uma peça de uma escada, escada de marinheiro, plataforma, plataforma anelar, passarela, guarda-corpo ou piso criados pelas Peças prontas/Acessos."; j(v); k(v, "aviso", 8000); return false; }
var w = this.refazer(u); if (!w.ok) { k("Verificar acesso: " + w.motivo, "erro", 8000); return false; }
var x = d().avaliar(w) || {}, y = x.conformidade, z = x.dimensionamento, A = b().TIPOS[u.tipo] || {};
this.ultimaVerificacao = { tipo: u.tipo, prontaId: u.id, aprovado: y ? y.aprovado : null, naoConformes: y ? y.naoConformes.map(function (G) { return G.id; }) : [], dimAprovado: z ? z.aprovado : null, resumo: y ? y.resumo : null, dimResumo: z ? z.resumo : null };
if (!a.UI) return this.ultimaVerificacao;
r();
var B = u.tipo === "escada" && !(u.info.par && u.info.par.norma);
var C = '<div data-mac="verificar" class="mac-scroll">' + (B ? '<p class="mac-av">Esta escada foi criada sem norma de acesso: conferida pela NR-12 (industrial). Edite e escolha a norma para refazer o degrau por ela.</p>' : "") + "<p>" + h(w.resumo) + "</p>";
if (y && y.ok) {
C += '<h4 class="' + (y.aprovado ? "mac-ok" : "mac-falha") + '" data-mac="conf-res">Norma: ' + h(y.resumo) + "</h4>" + y.avisos.map(function (G) { return '<p class="mac-av">' + h(G) + "</p>"; }).join("");
C += '<table class="mac-t"><thead><tr><th>Requisito</th><th>Norma / item</th><th>Limite</th><th>Projeto</th><th>Situação / correção</th></tr></thead><tbody>' + y.itens.map(function (G) {
return '<tr class="' + (G.ok === false ? (G.sev === "nc" ? "falha" : "rec") : "") + '" data-mac-req="' + h(G.id) + '"><td>' + h(G.requisito) + "</td><td>" + h(G.norma) + "</td><td>" + h(G.limite) + "</td><td>" + h(G.valorTexto) + "</td><td>" + h(G.situacao) + (G.correcao ? " — " + h(G.correcao) : "") + "</td></tr>";
}).join("") + "</tbody></table>";
} else C += '<p class="mac-av">Sem regra de norma para este tipo (piso avulso): só o cálculo.</p>';
if (z && z.ok) {
C += '<h4 class="' + (z.aprovado ? "mac-ok" : "mac-falha") + '" data-mac="dim-res">Cálculo: ' + h(z.resumo) + "</h4>";
C += '<table class="mac-t"><thead><tr><th>Verificação</th><th>Norma</th><th>Aproveitamento</th></tr></thead><tbody>' + z.verificacoes.filter(function (G) { return !G.info; }).map(function (G) {
return '<tr class="' + (G.ok === false ? "falha" : "") + '"><td>' + h(G.nome) + "</td><td>" + h(G.item) + "</td><td>" + i(g(G.razao, 0) * 100, 0) + " %" + (G.ok === false ? " — não passa" : "") + "</td></tr>";
}).join("") + "</tbody></table>";
if (z.naoVerificados.length) C += '<ul class="mac-av" data-mac="nao-verificados">' + z.naoVerificados.map(function (G) { return "<li>" + h(G) + "</li>"; }).join("") + "</ul>";
}
var D = d().escopo(u.tipo);
if (D) C += '<p class="mac-av" data-mac="escopo"><b>Escopo.</b> Verifica: ' + h(D.verifica.join("; ")) + ". <b>Não verifica:</b> " + h(D.naoVerifica.join("; ")) + ".</p>";
C += "</div>";
var E = this;
var F = [{ texto: "Memorial", classe: "primary", onClick: function () { E.memorial(w); } }];
if (u.tipo === "plataforma" || u.tipo === "passarela" || (u.tipo === "piso" && w.medidas && w.medidas.estrutura && w.medidas.estrutura.pilaretes > 0)) F.push({ texto: "Calcular a estrutura", onClick: function () { UI.fecharModal(); E.calcularEstrutura(u); } });
UI.modal("Verificar acesso — " + (A.rotulo || u.tipo), C, F.concat([
{ texto: "Editar", onClick: function () { UI.fecharModal(); c().dialogo(u.tipo, { alvo: u }); } },
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]));
j("Verificar acesso: " + (y ? y.resumo : "") + (z ? " · " + z.resumo : ""));
return this.ultimaVerificacao;
},
calcularEstrutura: function (u) {
u = u || this.acessoSelecionado();
var v = a.MetalCalcLivreUI, w = a.BIM;
if (!v || !a.AcoDimLivre) { k("O cálculo da estrutura desenhada não carregou (js/metalcalclivreui.js / js/acodimlivre.js).", "erro", 8000); return false; }
var x = u ? d().entradaCalculo(c().caixas(), u) : { ok: false, motivo: "Selecione uma peça da plataforma ou da passarela." };
if (!x.ok) { j("Calcular a estrutura: " + x.motivo); k(x.motivo, "aviso", 8000); return false; }
try { if (w && w.precisao) w.precisao().selecionar(x.entrada.ids); } catch (C) {}
var y = v.estado(); y.soSelecao = true; y.areas = [x.area]; y.pontuais = x.pontuais || []; y.apoios = x.entrada.apoios; y.ligacoes = x.entrada.ligacoes; y.vento = y.vento || {}; y.vento.ativo = false; y.otimizar = false;
y.envoltorio = { situacao: "livre", porChave: {}, cobertura: { tipo: "sem" }, todasAbertas: true };
this.ultimoCalculo = { prontaId: u.id, tipo: u.tipo, barras: x.barras, area: x.area.id, rigida: !!x.rigida, premissa: x.premissa };
var z = v.resultado();
v.abrir(3); v.calcular();
if (x.rigida) {
k(x.aviso, "aviso", 14000);
var A = 0, B = function () { var C = v.resultado(); if (C && C !== z && v.tela() === "resultado") { C.avisos = (C.avisos || []).concat([x.aviso]); C.decisoes = (C.decisoes || []).concat([{ tema: "Ligações (premissa da plataforma)", decisao: x.premissa, motivo: x.aviso }]); return; } if (++A < 100) setTimeout(B, 100); };
setTimeout(B, 100);
}
j("Calcular a estrutura: " + x.barras + " barras da " + u.tipo + " no Cálculo › Estrutura desenhada (área de piso " + x.area.uso + "; " + (x.pontuais || []).length + " forças de guarda-corpo de " + String(x.forcaGuarda).replace(".", ",") + " kN/m).");
this.ultimoCalculo.forcas = (x.pontuais || []).length;
return true;
},
memorial: function (u) {
var v = {}; try { var w = a.Gestao, x = w && w._bimObra ? w._bimObra() : null; if (x) v.obra = x.nome; } catch (B) {}
var y = d().memorial(u, v); if (y && y.ok && a.UnidadesMemorial) y.html = UnidadesMemorial.preparar(y.html); this.ultimoMemorial = y && y.ok ? { titulo: y.titulo, secoes: y.secoes.length, bytes: y.html.length } : null;
if (!y || !y.ok) { k("Memorial: " + ((y && y.motivo) || "falhou"), "erro"); return null; }
var z = null; try { z = a.open("", "_blank"); } catch (B) { z = null; }
if (z && z.document) { z.document.open(); z.document.write(y.html); z.document.close(); k("Memorial aberto em outra aba: imprima ou salve em PDF (Ctrl+P).", "ok", 7000); }
else { var A = a.BimMetalUI; if (A && A.baixar) A.baixar("memorial-acesso.html", y.html, "text/html"); k("Memorial baixado (.html).", "ok", 6000); }
return y;
}
};
function t(u, v) {
if (u === "rampa") return v === "nbr9050" ? "Rampa acessível (NBR 9050)" : "Rampa (NR-12)";
if (u === "escada") return v === "nbr9050" ? "Escada NBR 9050 + equipamento eletromecânico" : (v === "emergencia" ? "Escada de emergência" : "Escada industrial (NR-12, 20° a 45°)");
if (u === "escada-ingreme") return "Escada de degraus íngreme (NR-12, 45° a 75°)";
if (u === "marinheiro") return "Escada de marinheiro (NR-12, 75° a 90°)";
return u;
}
a.MetalAcessosUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
