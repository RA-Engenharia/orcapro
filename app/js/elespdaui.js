/* =====================================================================
 * elespdaui.js — TELAS do SPDA na janela única NATIV (28/12/2026): projeto e análise de risco. Só tela: a conta é do
 * js/elespda.js e do js/elerisco.js, os desenhos do js/elespdadesenho.js. Fita: Elétrica › SPDA (ele-spda, ele-spda-risco).
 * ===================================================================== */
(function (global) {
  "use strict";
  var TRANCADA = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function E() { return global.EleSpda; }
  function R2() { return global.EleRisco; }
  function D() { return global.EleSpdaDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("eletrica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  function copia(v) { var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); return e; }
  function c(k, rotulo, tipo, padrao, grupo, extra) { var o = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: grupo }; for (var x in extra || {}) o[x] = extra[x]; return o; }
  var FONTES = ["ABNT NBR 5419-1:2026 (níveis de proteção, correntes de surto e aquecimento dos condutores)", "ABNT NBR 5419-3:2026 (captação, descidas, aterramento, distância de segurança, materiais e inspeção)", "ABNT NBR 5419-2:2026 (análise de risco e frequência de danos)", "ABNT NBR 5419-4:2026 (medidas de proteção contra surtos e DPS coordenados)"];
  var CLASSES = [["I", "I"], ["II", "II"], ["III", "III"], ["IV", "IV"]];

  /* medidas da edificação tiradas do modelo aberto (sem o terreno e o entorno, quando o BIM consegue separar) */
  function doModelo() {
    var B = global.BIM, p = null;
    try { p = B && B.pavimentos2d ? B.pavimentos2d() : null; } catch (e) { p = null; }
    var cx = p && (p.caixaEdif || p.caixa);
    if (!cx) return { erro: "Abra um projeto com modelo no 3D para pegar as medidas." };
    var L = cx.max[0] - cx.min[0], W = cx.max[2] - cx.min[2], H = cx.max[1] - cx.min[1];
    return { valores: { L: f2(L), W: f2(W), H: f2(H) }, msg: "Medidas do modelo: " + f2(L) + " × " + f2(W) + " m, altura " + f2(H) + " m (caixa envolvente — confira recortes e anexos)." };
  }
  var MEDIDAS = [c("L", "Comprimento da edificação", "num", "", "Edificação", { un: "m" }), c("W", "Largura", "num", "", "Edificação", { un: "m" }), c("H", "Altura até a cobertura", "num", "", "Edificação", { un: "m" })];

  var DADOS = MEDIDAS.concat([
    c("classe", "Classe do SPDA", "sel", "III", "Proteção", { opcoes: CLASSES, ajuda: "vem do gerenciamento de risco" }),
    c("uso", "Tipo de estrutura (inspeção)", "sel", "comum", "Proteção", { opcoes: [["comum", "Comum"], ["especial", "Área classificada ou serviço essencial"]] }),
    c("rho", "Resistividade do solo", "num", "", "Proteção", { un: "Ω·m" }), c("meio", "Separação medida através de", "sel", "solido", "Proteção", { opcoes: [["solido", "Alvenaria / concreto"], ["ar", "Ar"]] }),
    c("condutores", "Condutores da entrada de energia", "num", "4", "Proteção", { ajuda: "fases + neutro, para o DPS" }),
    c("rede", "Tensão da rede", "sel", "127", "Surtos (DPS)", { opcoes: [["127", "127/220 V"], ["220", "220/380 V"]] }),
    c("equip", "Equipamento mais sensível a proteger", "sel", "II", "Surtos (DPS)", { opcoes: [["II", "Equipamentos de uso comum"], ["I", "Eletrônicos especialmente protegidos"], ["III", "Quadros e circuitos fixos"]], ajuda: "define a suportabilidade Uw" }),
    c("uwFab", "Uw do equipamento pelo fabricante", "num", "", "Surtos (DPS)", { un: "kV", ajuda: "vazio = valor da norma" }),
    c("up", "UP do DPS da entrada (catálogo)", "num", "", "Surtos (DPS)", { un: "kV", ajuda: "vazio = proteção não verificada" }),
    c("tipoDps", "Tipo do DPS da entrada", "sel", "limitador", "Surtos (DPS)", { opcoes: [["limitador", "Limitador (varistor)"], ["comutador", "Comutador (centelhador)"], ["combinado", "Combinado"]] }),
    c("lc", "Comprimento dos condutores do DPS", "num", "0,5", "Surtos (DPS)", { un: "m", ajuda: "por polo, soma dos dois lados" }),
    c("lcom", "Trecho comum dos polos até a barra", "num", "", "Surtos (DPS)", { un: "m", ajuda: "vazio = cada polo vai direto" }),
    c("dist", "Distância do DPS ao equipamento", "num", "", "Surtos (DPS)", { un: "m" }),
    c("up2", "UP do DPS junto ao equipamento", "num", "", "Surtos (DPS)", { un: "kV", ajuda: "só se houver um segundo DPS" }),
    c("coord", "Coordenação entre os dois DPS confirmada?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim, pelo fabricante"]], ajuda: "só quando há segundo DPS" }),
    c("dpsJunto", "Último DPS ligado nos terminais do equipamento?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim"]] }),
    c("quadroJunto", "DPS da entrada no próprio quadro que protege?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim"]], ajuda: "só quando há segundo DPS" }),
    c("critico", "Falha dos sistemas é crítica?", "sel", "nao", "Surtos (DPS)", { opcoes: [["nao", "Não"], ["sim", "Sim"]] }),
    c("sinal", "Entra linha metálica de sinal?", "sel", "sim", "Surtos (DPS)", { opcoes: [["sim", "Sim"], ["nao", "Não (ou só fibra)"]] })]);
  function comHaste(v) { return v.captacao !== "malha"; }
  var CAPTACAO = [
    c("captacao", "Captação", "sel", "malha", "Captação", { opcoes: [["malha", "Malha na cobertura"], ["hastes", "Captores (esfera rolante)"], ["ambos", "Malha e captores"]] }),
    c("hHaste", "Altura dos captores", "num", "0,6", "Captação", { un: "m", se: comHaste }),
    c("nx", "Captores no comprimento (vazio = calcular)", "num", "", "Captação", { se: comHaste }), c("ny", "Captores na largura (vazio = calcular)", "num", "", "Captação", { se: comHaste }),
    c("hObj", "Altura dos equipamentos na cobertura", "num", "", "Captação", { un: "m" }),
    c("material", "Condutor de captação e descida", "sel", "cobre", "Condutores", { opcoes: [["cobre", "Cobre"], ["aluminio", "Alumínio"]] })];

  function figuras(r) { return [{ titulo: "Planta", svg: D().planta(r) }, { titulo: "Elevação e esfera rolante", svg: D().elevacao(r) }]; }
  function quantidades(r) {
    var q = r.quant, m = (r.e.material === "aluminio" ? "alumínio " : "cobre nu ") + r.cabo + " mm²", L = [["Captação, " + m, Math.round(q.captacao) + " m"]];
    if (q.hastes) L.push(["Captores de " + f2(q.hHaste) + " m", String(q.hastes)]);
    L.push(["Descidas, " + m, Math.round(q.descidas) + " m"]);
    if (q.aneisInt) L.push(["Anéis intermediários, " + m, Math.round(q.aneisInt) + " m"]);
    L.push(["Anel de aterramento, cobre nu 50 mm²", Math.round(q.anel) + " m"]);
    if (q.hastesTerra) L.push(["Hastes de aterramento de " + f2(q.lv) + " m", String(q.hastesTerra)]);
    L.push(["Conexões de ensaio", String(q.ensaios)]); L.push(["Fixadores (estimativa)", String(q.fixacoes)]);
    var p = r.dps, nc = Math.max(2, Math.round(r.e.condutores));
    L.push(["DPS classe I na entrada, Iimp ≥ " + f2(r.iimp) + " kA" + (r.e.up > 0 ? ", UP " + f2(r.e.up) + " kV" : "") + " (se não estiver no orçamento elétrico)", nc + " polos"]);
    if (p.segundo) L.push(["DPS classe II junto ao equipamento" + (r.e.up2 > 0 ? ", UP " + f2(r.e.up2) + " kV" : ""), "1 conjunto"]);
    if (r.e.sinal === "sim") L.push(["DPS classe I de sinal", "1 por linha metálica"]);
    return L;
  }
  var PROJETO = {
    id: "ele-spda", chave: "raerp:eletrica:", titulo: "SPDA: captação, descidas e aterramento", dados: DADOS, cargas: CAPTACAO,
    acoesDados: [{ rotulo: "Usar as medidas do modelo", fn: doModelo }],
    entrada: copia, calcular: function (e) { return assinar(E().calcular(e), e); },
    resumo: function (r) {
      return destaques([["Classe", r.classe], ["Descidas", String(r.nd)], [r.malha ? "Malha" : "Captores", r.malha ? f2(r.malha.dx) + " × " + f2(r.malha.dy) + " m" : String(r.hastes.length)], ["Distância de segurança", f2(r.s) + " a " + f2(r.sMeio) + " m"], ["Cabo de captação", r.cabo + " mm²"], ["Surtos (UP/F)", r.dps.upf == null ? "não verificado" : r.dps.segundo && r.dps.upf2 == null ? "falta o DPS junto ao equipamento" : f2(r.dps.upf2 != null ? r.dps.upf2 : r.dps.upf) + " kV"]]) +
        '<table class="nc-tab"><thead><tr><th>Material</th><th>Quantidade</th></tr></thead><tbody>' + quantidades(r).map(function (x) { return "<tr><td>" + esc(x[0]) + "</td><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
    },
    opcoes3d: [], legenda3d: function () { return '<p class="nc-nota">Cobre: captação. Vermelho: descidas e anéis. Verde: aterramento enterrado. Azul: a esfera rolante em corte.</p>'; },
    cena: function (r) { return D().cena(r); }, figuras: figuras,
    docsTexto: "Memorial com verificações, desenhos, distância de segurança, DPS, inspeção e lista de materiais.",
    memorial: function (r) { return { titulo: "SPDA classe " + r.classe + " — " + f2(r.e.L) + " × " + f2(r.e.W) + " × " + f2(r.e.H) + " m", secoes: [], figuras: figuras(r), tituloQuantidades: "Materiais (sem perdas)", quantitativos: quantidades(r), fontes: FONTES }; }
  };

  /* -------------------------------------------------- análise de risco (NBR 5419-2:2026, js/elerisco.js) */
  var ESC = ["", "— escolha —"];
  function sel(k, rotulo, opcoes, grupo, extra) { return c(k, rotulo, "sel", "", grupo, mais({ opcoes: [ESC].concat(opcoes) }, extra)); }
  function mais(a, b) { for (var x in b || {}) a[x] = b[x]; return a; }
  var POSICAO = [["cercada", "Cercada por objetos mais altos"], ["vizinha", "Vizinhos da mesma altura ou menores"], ["isolada", "Isolada"], ["morro", "Isolada no alto de morro"]];
  var INSTAL = [["aerea", "Aérea"], ["enterrada", "Enterrada"], ["malha", "Enterrada dentro de malha de aterramento"]];
  var AMBIENTE = [["rural", "Rural"], ["suburbano", "Suburbano"], ["urbano", "Urbano"], ["denso", "Urbano com prédios acima de 20 m"]];
  var BLIND_S = [["nenhuma", "Sem blindagem"], ["naoLigada", "Blindada, sem ligar ao barramento dos equipamentos"], ["ligada", "Blindada e ligada ao barramento"], ["duto", "Em eletroduto metálico ou cabo de proteção ligado"], ["isolante", "Interface isolante com DPS"]];
  var BLIND_E = [BLIND_S[0], ["multi", "Neutro multiaterrado"]].concat(BLIND_S.slice(1));
  function temE(v) { return v.le === "sim"; }
  function temS(v) { return v.se === "sim"; }
  function camposLinha(p, sinal) {
    var tem = sinal ? temS : temE, g = sinal ? "Linha de sinal (telefone, internet, dados)" : "Linha de energia";
    function se(f) { return function (v) { return tem(v) && (!f || f(v)); }; }
    var adj = se(function (v) { return v[p + "_adj"] === "sim"; });
    var L = [sel(p + "e", sinal ? "Há linha de sinal externa com metal?" : "Há linha de energia externa?", [["sim", "Sim"], ["nao", sinal ? "Não (ou só fibra sem metal)" : "Não"]], g),
      sel(p + "_inst", "Instalação", INSTAL, g, { se: se() }),
      sel(p + "_amb", "Ambiente", AMBIENTE, g, { se: se() })];
    if (!sinal) L.push(sel(p + "_ct", "Tipo", [["bt", "Baixa tensão"], ["at", "Alta tensão com transformador"]], g, { se: se() }));
    return L.concat([c(p + "_L", "Comprimento", "num", "", g, { un: "m", se: se(), ajuda: "vazio = desconhecido (a norma manda usar 1.000 m)" }),
      sel(p + "_blind", "Blindagem", sinal ? BLIND_S : BLIND_E, g, { se: se() }),
      sel(p + "_rsh", "Resistência da blindagem", [["baixa", "até 1 Ω/km"], ["media", "de 1 a 5 Ω/km"], ["alta", "de 5 a 20 Ω/km"], ["acima", "acima de 20 Ω/km"]], g, { se: se(function (v) { return v[p + "_blind"] === "ligada"; }) }),
      c(p + "_adj", "Estrutura na outra ponta da linha", "sel", "nao", g, { se: se(), opcoes: [["nao", "Não informar"], ["sim", "Informar medidas"]] }),
      c(p + "_aL", "Comprimento dela", "num", "", g, { un: "m", se: adj }), c(p + "_aW", "Largura dela", "num", "", g, { un: "m", se: adj }), c(p + "_aH", "Altura dela", "num", "", g, { un: "m", se: adj }),
      sel(p + "_aCD", "Posição dela", POSICAO, g, { se: adj })]);
  }
  function usa(v, t) { var n = Number(v.nzonas) || 1; for (var i = 1; i <= n; i++) if (v["z" + i + "sis"] === t || v["z" + i + "sis"] === "ambos") return true; return false; }
  var RISCO_DADOS = MEDIDAS.concat([
    c("HP", "Altura do topo da saliência, a partir do solo", "num", "", "Edificação", { un: "m", ajuda: "antena ou caixa d'água mais alta que a cobertura; vazio = não há" }),
    c("ng", "Densidade de descargas NG", "num", "", "Edificação", { un: "/km²·ano", ajuda: "tabela do Anexo F da NBR 5419-2:2026, pelo município" }),
    sel("cd", "Posição da edificação", POSICAO, "Edificação"),
    sel("rs", "Tipo de construção", [["robusta", "Concreto armado ou estrutura metálica"], ["simples", "Madeira ou alvenaria simples"]], "Edificação"),
    c("nt", "Total de pessoas na edificação", "num", "", "Edificação"),
    c("wm1", "Malha de blindagem da estrutura (largura)", "num", "", "Edificação", { un: "m", ajuda: "vazio = sem blindagem" })],
    camposLinha("l", false), camposLinha("s", true), [
    sel("mesmaRota", "As duas linhas seguem o mesmo caminho?", [["sim", "Sim"], ["nao", "Não"]], "Linhas", { se: function (v) { return temE(v) && temS(v); } }),
    c("rho", "Resistividade do solo", "num", "", "Linhas", { un: "Ω·m", se: function (v) { return (temE(v) && v.l_inst === "enterrada") || (temS(v) && v.s_inst === "enterrada"); } }),
    sel("uwE", "Tensão suportável dos equipamentos de energia", [["1.5", "1,5 kV"], ["2.5", "2,5 kV"], ["4", "4 kV"], ["6", "6 kV"], ["1", "1 kV"], ["0.5", "0,5 kV"], ["0.35", "0,35 kV"]], "Equipamentos", { se: function (v) { return usa(v, "energia"); } }),
    sel("uwS", "Tensão suportável dos equipamentos de sinal", [["1", "1 kV"], ["1.5", "1,5 kV"], ["2.5", "2,5 kV"], ["4", "4 kV"], ["6", "6 kV"], ["0.5", "0,5 kV"], ["0.35", "0,35 kV"]], "Equipamentos", { se: function (v) { return usa(v, "sinal"); } })]);

  function camposZona(i) {
    var p = "z" + i, g = "Zona " + i;
    function se(f) { return function (v) { return i <= (Number(v.nzonas) || 1) && (!f || f(v)); }; }
    var comSis = se(function (v) { return v[p + "sis"] && v[p + "sis"] !== "nenhum"; });
    var expl = function (v) { return String(v[p + "rf"] || "").indexOf("ex") === 0; };
    return [
      c(p + "nome", "Nome", "texto", "", g, { se: se(), ph: i === 1 ? "Edificação inteira" : "Zona " + i }),
      c(p + "nz", "Pessoas na zona", "num", "", g, { se: se() }),
      c(p + "tz", "Horas por ano com pessoas", "num", "", g, { se: se(), ajuda: "o ano inteiro são 8.760 h" }),
      sel(p + "tipo", "Uso", [["outro", "Residencial e outros"], ["industrial", "Industrial ou comercial"], ["reuniao", "Entretenimento público, igreja, museu"], ["hospital", "Hospital, hotel, escola, edifício cívico"]], g, { se: se() }),
      sel(p + "piso", "Piso ou solo", [["agricola", "Terra ou concreto"], ["marmore", "Mármore ou cerâmica"], ["brita", "Brita, tapete ou carpete"], ["asfalto", "Asfalto, linóleo ou madeira"]], g, { se: se() }),
      sel(p + "rf", "Risco de incêndio ou explosão", [["nenhum", "Nenhum"], ["baixo", "Incêndio baixo (até 400 MJ/m²)"], ["normal", "Incêndio normal (400 a 800 MJ/m²)"], ["alto", "Incêndio alto (800 MJ/m² ou material combustível)"], ["ex2", "Explosão: zonas 2 ou 22"], ["ex1", "Explosão: zonas 1 ou 21"], ["ex0", "Explosão: zonas 0, 20 ou explosivo sólido"]], g, { se: se() }),
      sel(p + "rp", "Proteção contra incêndio", [["nenhuma", "Nenhuma"], ["manual", "Extintores, hidrantes, alarme manual, compartimentação"], ["automatica", "Sistema automático (protegido contra surtos)"]], g, { se: se(function (v) { return !expl(v); }) }),
      sel(p + "hz", "Perigo especial", [["nenhum", "Nenhum"], ["panicoBaixo", "Pânico baixo (até 2 andares e 100 pessoas)"], ["panicoMedio", "Pânico médio (100 a 1.000 pessoas)"], ["dificil", "Difícil evacuação (pessoas imobilizadas)"], ["panicoAlto", "Pânico alto (mais de 1.000 pessoas)"]], g, { se: se() }),
      sel(p + "vital", "Falha de equipamento põe vida em risco?", [["nao", "Não"], ["uti", "Sim: UTI ou bloco cirúrgico"], ["outro", "Sim: outras áreas de hospital ou sistema vital"]], g, { se: se(function (v) { return !expl(v); }) }),
      sel(p + "patr", "Patrimônio cultural (museu, galeria, bem tombado)?", [["nao", "Não"], ["sim", "Sim"]], g, { se: se() }),
      c(p + "cult", "Parte do valor do prédio e conteúdo", "num", "", g, { un: "%", se: se(function (v) { return v[p + "patr"] === "sim"; }) }),
      c(p + "pta", "Proteção contra toque e passo junto às descidas", "sel", "nenhuma", g, { se: se(), opcoes: [["nenhuma", "Nenhuma"], ["aviso", "Placas de aviso"], ["isolacao", "Isolação das descidas"], ["solo", "Malha de equipotencialização do solo"], ["natural", "Descida natural (concreto armado ou estrutura metálica)"], ["restricao", "Acesso fisicamente restrito"]] }),
      c(p + "ptu", "Proteção contra toque nas linhas", "sel", "nenhuma", g, { se: se(), opcoes: [["nenhuma", "Nenhuma"], ["aviso", "Placas de aviso"], ["isolacao", "Isolação"], ["restricao", "Acesso fisicamente restrito"]] }),
      sel(p + "sis", "Sistemas internos", [["ambos", "Energia e sinal"], ["energia", "Só energia"], ["sinal", "Só sinal"], ["nenhum", "Nenhum"]], g, { se: se() }),
      sel(p + "ks3e", "Fiação de energia", FIACAO, g, { se: se(function (v) { return v[p + "sis"] === "ambos" || v[p + "sis"] === "energia"; }) }),
      sel(p + "ks3s", "Fiação de sinal", FIACAO, g, { se: se(function (v) { return v[p + "sis"] === "ambos" || v[p + "sis"] === "sinal"; }) }),
      c(p + "wm2", "Malha de blindagem interna (largura)", "num", "", g, { un: "m", se: comSis, ajuda: "vazio = não há" }),
      sel(p + "critico", "Sistema crítico (a falha afeta a comunidade)?", [["nao", "Não"], ["sim", "Sim"]], g, { se: comSis }),
      sel(p + "expo", "Há equipamento exposto ao raio direto (na cobertura)?", [["nao", "Não"], ["sim", "Sim"]], g, { se: comSis })];
  }
  var FIACAO = [["nenhum", "Sem cuidado para evitar laços"], ["grandes", "Evitando grandes laços"], ["medios", "Mesmo eletroduto (evita laços médios)"], ["pequenos", "Mesmo cabo (laços pequenos)"], ["blindado", "Blindada ou em eletroduto metálico ligado"]];
  var ZONAS = [c("nzonas", "Número de zonas", "sel", "1", "Zonas", { opcoes: [["1", "1 (edificação inteira)"], ["2", "2"], ["3", "3"], ["4", "4"]], ajuda: "separe por piso, compartimento corta-fogo, blindagem ou uso" })]
    .concat(camposZona(1), camposZona(2), camposZona(3), camposZona(4));

  /* ⚠ projeto salvo pela triagem antiga (método de 2015): abre com os dados que ainda servem e com aviso. A densidade NÃO
     é trazida, porque a edição nova só aceita a do Anexo F (A.1.3) e a antiga podia vir de outro mapa */
  function migrar(salvo) {
    if (!salvo || (salvo.linhaE === undefined && salvo.comprimentoE === undefined) || salvo.nzonas !== undefined) return null;
    var v = { nzonas: "1", le: "sim", se: salvo.linhaS === "nenhuma" ? "nao" : "sim" }, s = salvo;
    function t(k, de, mapa) { if (s[de] != null && s[de] !== "") v[k] = mapa ? (mapa[s[de]] != null ? mapa[s[de]] : "") : s[de]; }
    t("L", "L"); t("W", "W"); t("H", "H"); t("cd", "local"); t("l_amb", "ambiente"); t("l_inst", "linhaE"); t("l_ct", "ct", { bt: "bt", mt: "at" });
    t("l_L", "comprimentoE");
    if (v.se === "sim") { t("s_inst", "linhaS"); t("s_amb", "ambiente"); t("s_L", "comprimentoS"); }
    t("z1tipo", "tipo", { outro: "outro", comercial: "industrial", publico: "reuniao", escola: "hospital", hospital: "hospital" });
    t("z1rf", "risco"); t("z1rp", "incendio"); t("z1hz", "panico"); t("z1piso", "piso");
    t("z1pta", "toque"); t("z1ptu", "toque", { nenhuma: "nenhuma", aviso: "aviso", isolacao: "isolacao", solo: "nenhuma", restricao: "restricao" });
    var antiga = s.ng != null && s.ng !== "" ? " A densidade antiga era " + s.ng + ": confira no Anexo F e digite." : "";
    return { valores: v, aviso: "Este projeto foi salvo com a triagem antiga (método de 2015). Os dados que ainda servem vieram preenchidos; a análise de 2026 pede outros (pessoas, horas, zonas, blindagem, equipamentos) e não traz resultado sem eles." + antiga };
  }

  function nomeInd(r) { return r.indicado ? r.indicado.rot : "Nenhuma combinação atende"; }
  function tabelaCasos(r) {
    return '<table class="nc-tab"><thead><tr><th>Proteção</th><th>R1 (10⁻⁵)</th><th>R3 (10⁻⁴)</th><th>Maior F/FT</th><th></th></tr></thead><tbody>' + r.casos.map(function (x) {
      var fm = 0; x.zonas.forEach(function (z) { if (z.F != null) fm = Math.max(fm, z.F / z.FT); });
      var cor = x === r.indicado ? ' class="nc-indicada"' : "";
      return "<tr" + cor + "><td>" + esc(x.rot) + (x === r.indicado ? " <b>(indicada)</b>" : "") + "</td><td>" + num3(x.R1 * 1e5) + "</td><td>" + (x.R3 == null ? "-" : num3(x.R3 * 1e4)) + "</td><td>" + num3(fm) + "</td><td>" + (x.ok ? "atende" : "não") + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  function num3(v) { if (v === 0) return "0"; if (v < 0.001) return "< 0,001"; return v >= 100 ? Math.round(v).toString() : v.toFixed(v < 1 ? 3 : 2).replace(".", ","); }
  function tabelaComp(x) {
    var K = ["RA", "RB", "RC", "RM", "RU", "RV", "RW", "RZ"];
    return '<table class="t"><thead><tr><th>Zona</th>' + K.map(function (k) { return "<th>" + k + "</th>"; }).join("") + "<th>R1</th><th>F (/ano)</th></tr></thead><tbody>" + x.zonas.map(function (z) {
      return "<tr><td>" + esc(z.nome) + "</td>" + K.map(function (k) { return "<td>" + E().cien(z.comp[k]) + "</td>"; }).join("") + "<td>" + E().cien(z.R1) + "</td><td>" + (z.F == null ? "-" : num3(z.F)) + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  var RISCO = {
    id: "ele-spda-risco", chave: "raerp:eletrica:", titulo: "SPDA: análise de risco (NBR 5419-2)", abas: ["dados", "cargas", "resultados", "detalhe", "docs"], rotulos: { cargas: "Zonas" }, dados: RISCO_DADOS, cargas: ZONAS,
    migrar: migrar,
    acoesDados: [{ rotulo: "Usar as medidas do modelo", fn: doModelo }],
    entrada: copia, calcular: function (e) { return assinar(R2().calcular(e), e); },
    resumo: function (r) {
      if (r.incompleto) return '<p class="nc-erro">Faltam ' + r.faltam.length + " dado(s), listados em Pendências. Sem eles não há indicação.</p>";
      return destaques([["Indicação", nomeInd(r)], ["Raios na estrutura por ano", E().cien(r.ND)], ["R1 sem proteção", E().cien(r.casos[0].R1)], ["R1 com a indicada", E().cien(r.alvo.R1)]]) + tabelaCasos(r);
    },
    figuras: function (r) { return r.incompleto ? [] : [{ titulo: "Risco R1 por combinação de proteção", svg: D().risco(r) }]; },
    detalhe: function (r) { return r.incompleto ? "" : "<h4>Componentes com a proteção indicada</h4>" + tabelaComp(r.alvo) + "<h4>Sem proteção</h4>" + tabelaComp(r.casos[0]); },
    docsTexto: "Memorial com o risco, a frequência de danos, as premissas e as combinações de proteção avaliadas.",
    memorial: function (r) {
      var titulo = "Análise de risco de descargas atmosféricas (NBR 5419-2:2026)";
      if (r.incompleto) return { titulo: titulo + " — INCOMPLETA", secoes: [], figuras: [], quantitativos: [], fontes: FONTES };
      return { titulo: titulo, secoes: [{ titulo: "Combinações avaliadas", html: tabelaCasos(r) }, { titulo: "Componentes com a proteção indicada", html: tabelaComp(r.alvo) }, { titulo: "Componentes sem proteção", html: tabelaComp(r.casos[0]) }],
        figuras: [{ titulo: "Risco R1 por combinação", svg: D().risco(r) }], tituloQuantidades: "Resumo", quantitativos: [["Indicação", nomeInd(r)]], fontes: FONTES };
    }
  };

  function abrir(f) { if (!liberada()) { status(TRANCADA); return null; } return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null; }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.EleSpda) return false;
    R.acrescentar("instalacoes", "Instalações", "SPDA e energia", [
      { id: "ele-spda", rotulo: "SPDA", icone: "raio", grande: true, dica: "Proteção contra raios: malha e captores com esfera rolante, descidas, anel de aterramento, distância de segurança, materiais, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "ele-spda-risco", rotulo: "Risco\nde raios", icone: "calculadora", grande: true, dica: "Análise de risco e frequência de danos da NBR 5419-2:2026, por zonas, com a proteção indicada. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["ele-spda"] = function () { abrir(PROJETO); return true; };
    reg["ele-spda-risco"] = function () { abrir(RISCO); return true; };
    return true;
  }

  var EleSpdaUI = { registrar: registrar, abrir: abrir, PROJETO: PROJETO, RISCO: RISCO, doModelo: doModelo, liberada: liberada };
  global.EleSpdaUI = EleSpdaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSpdaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
