/* =====================================================================
 * inftanquememorial.js - MEMORIAL DO TANQUE ESCAVADO / LAGO (INF-TANQUE, NativBIM Infra). Motor PURO, ES5, Node-testavel; mesmo formato do js/infdrenmemorial.js.
 * Metodo e formulas COM FONTE (documento e pagina), criterios com a fonte que o PROJETISTA informou ou PENDENCIA, geometria, volumes, curva cota x area x volume, testes de agua
 * (encher, chuva, extravasor, balanco mensal), quantitativos, conferencias, pendencias e o que nao esta abrangido. NAO recalcula o tanque: apresenta o que veio do motor (js/inftanque.js).
 *   InfTanqueMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { nome, res (InfTanque.calcular), par (os parametros informados, com par.fonteCriterio), encher, chuva, extravasor, balanco }
 *   opcoes: obra{nome,endereco,cidade,proprietario} - documento{numero,revisao,data,situacao} - responsavel{nome,titulo,conselho,crea,empresa}
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "[valor indefinido]"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #1f4e79;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #b9cde3;padding:3px 6px;text-align:left;vertical-align:top}th{background:#e8f0f9}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Consolas,monospace;background:#f1f5f9;padding:2px 6px;display:inline-block;margin:2px 0}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b9cde3;background:#f4f8fc}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  /* CONFERENCIA DAS FONTES (05/12/2026): os dois PDFs oficiais da Infoteca/Embrapa foram baixados de novo e o texto extraido (pdftotext); a Tabela 3 foi conferida tambem no render da pagina. Cada valor: trecho literal curto,
     pagina IMPRESSA e link. Valor que nao se confirmar volta a ser pendente (nenhum ficou nessa situacao). */
  var E15 = "Embrapa 2015 (Lima et al.)", E13 = "Embrapa 2013, cap. 4 (Rezende e Bergamin)";
  var L15 = "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1038462/1/manual-piscicultura-familiar-viveiros-escavados-2015.pdf", L13 = "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1083511/1/cap.4.pdf";
  var CONFERENCIA_FONTES = [
    ["Declividade do fundo 0,5 % a 2 %", "\"D = Declividade (de 0,5% a 2%)\" (legenda da Figura 3)", E15, "17", L15],
    ["Declividade do fundo 0,5 % a 3 %", "\"leve inclinação (0,5 a 3%) entre o lado onde ocorre o abastecimento e o lado onde se encontra o sistema de escoamento da água\"", E13, "123", L13],
    ["Talude interno 3:1 e externo 2:1 (H:V)", "\"O talude deve apresentar proporção de 3:1 na borda interna do viveiro. [...] Na borda externa, a proporção é de 2:1\"", E15, "17", L15],
    ["Crista de 2 m a 3 m sem veículos; 5 m com veículos", "\"A largura da crista deverá ser de 2 m a 3 m quando não for prevista a passagem de veículos, ou de 5 m para a circulação de veículos\"", E15, "17", L15],
    ["Crista maior que 3,0 m com trânsito de veículos", "\"a crista deverá ter largura superior a 3,0 m\"", E13, "123", L13],
    ["Profundidade mínima 0,8 a 1,4 m e máxima 1,3 a 1,8 m; média 1,20 m (rasa) e 1,5 a 1,7 m (funda)", "\"Profundidade mínima (de 0,8 m a 1,4 m) ... Profundidade máxima (de 1,3 m a 1,8 m)\"; \"profundidade média deve ser de aproximadamente 1,20 m na parte mais rasa, e entre 1,5 m e 1,7 m na parte mais profunda\"", E15, "17", L15],
    ["Profundidade 1,0 a 1,3 m (rasa) e 1,5 a 1,7 m (funda)", "\"A profundidade deve variar entre 1,0 e 1,3 m na parte mais rasa e 1,5 e 1,7 m na mais profunda\"", E13, "118", L13],
    ["Tabela 3: crista, borda livre e taludes por faixa de profundidade e solo", "Tabela 3 (adaptada de Proença e Bittencourt, 1994): profundidade 1,0 a 1,5 | 1,5 a 1,7 | 1,7 a 2,0 | 2,0 a 2,5 m; crista 1,8 a 2,0 | 2,0 a 2,5 | 2,5 a 3,0 | 3,0 a 5,0 m; borda livre 0,3 a 0,4 | 0,4 a 0,5 | 0,5 a 0,6 | 0,5 a 0,6 m; areno-argiloso 3:1 a 2,5:1 (int.) e 2:1 a 1,5:1 (ext.); silto-argiloso 2,5:1 a 2:1 e 1,5:1 a 1:1; argiloso 2:1 a 1:1 e 1:1", E13, "124", L13],
    ["Monge na parte mais funda, com altura da crista; base da tubulação 10 cm abaixo do fundo", "\"O monge deve ser construído com altura equivalente à crista do talude\"; \"a base da tubulação [posicionada] cerca de 10 cm abaixo do nível do fundo\"", E13, "129", L13],
    ["Vertedouro: só qualitativo, sem dimensionamento", "\"deve ser prevista a construção de um vertedouro capaz de permitir o escoamento do excedente de águas das chuvas sem comprometer a estrutura do dique\"", E13, "129", L13],
    ["Cachimbo até 2.000 m²", "\"Cachimbos são recomendados para estruturas de até 2.000 m²\"", E13, "132", L13],
    ["Definição de borda livre (sem valor)", "\"A borda livre é a distância entre o nível da água e a altura da crista do viveiro\"", E15, "22", L15]
  ];
  var NAO_ABRANGIDOS = [
    "Estabilidade dos taludes, percolacao e piping pelo dique, recalque e capacidade de suporte: exigem geotecnia (sondagem, ensaios); os taludes e a crista sao os criterios informados.",
    "Borda livre por altura de onda e remanso de vento, e o dimensionamento do vertedor de emergencia para barragens: o programa usa a borda livre informada. Tanque que se enquadre como barragem pode exigir outorga e seguranca de barragem (norma estadual/federal): nao verificado.",
    "Outorga de uso da agua, licenciamento ambiental e enquadramento da atividade de aquicultura: fora do escopo do calculo.",
    "Qualidade da agua, oxigenio dissolvido, renovacao e densidade de estocagem dos peixes: zootecnia, nao geometria.",
    "Evaporacao e permeabilidade do local: nao ha valor padrao no programa; so entram se o projetista informar (com fonte).",
    "Rede de abastecimento, monge/cachimbo e tubulacao de drenagem do fundo: o programa posiciona o ponto mais fundo (dreno) e dimensiona so o extravasor; o desenho do monge e do abastecimento e do projetista.",
    "Cantos da cuba, do talude externo e da crista em QUINA (interseccao de planos), nao em arco: a obra arredonda os cantos; o volume e a area de um canto arredondado diferem ligeiramente dos calculados (o calculo nao tem o raio de arredondamento).",
    "Contorno concavo: o motor so aceita contorno convexo (retangulo ou poligono convexo).",
    "Volume de empolamento e compactacao: o programa usa o Fh informado (escavacao - Fh x aterro, como a INF-2); sem Fh, usa 1 e declara a pendencia.",
    "Bota-fora: o saldo sai em VOLUME NATURAL (medido no corte), sem empolamento de transporte; o volume a transportar em caminhao e maior e o programa nao o calcula.",
    "Camada vegetal: quando a espessura e informada, a parte dela que esta dentro do corte e DESCONTADA da escavacao e entra uma unica vez, no item de decapagem (area de intervencao x espessura); o saldo de terra usa a escavacao sem a camada vegetal, que fica fora da compensacao (estoque proprio para a protecao dos taludes)."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, res = d.res, par = d.par || {}, pend = [], conf = [], IT = dep("InfTanque", "./inftanque.js");
    if (!res || !res.ok) return { ok: false, motivo: "Sem resultado de calculo do tanque para documentar." };
    var g = res.g, ag = res.agua, vo = res.volumes, CR = IT && IT.CRITERIOS_EMBRAPA;
    /* conferencia: a curva cota x volume tem de bater com a integral da curva cota x area (trapezio) e o espelho do NA com o poligono */
    var pts = res.curva, soma = 0, k; for (k = 1; k < pts.length; k++) soma += (pts[k].A + pts[k - 1].A) / 2 * (pts[k].h - pts[k - 1].h);
    var VtopoCurva = pts[pts.length - 1].V, errTrap = Math.abs(soma - VtopoCurva) / Math.max(1, VtopoCurva);
    conf.push({ nome: "Curva cota x volume x integral da curva cota x area pela regra do trapezio (o trapezio so tem erro de 2a ordem: vale ate ~1 %)", ok: errTrap < 0.01, valor: errTrap });
    conf.push({ nome: "Volume ate a crista da curva = volume ate a crista do calculo exato", ok: Math.abs(VtopoCurva - ag.volumeAteCrista) <= 1e-9 * Math.max(1, ag.volumeAteCrista), valor: Math.abs(VtopoCurva - ag.volumeAteCrista) });
    conf.push({ nome: "Compensacao: saldo = escavacao (corte - camada vegetal) - Fh x aterro", ok: Math.abs(vo.saldo - (vo.corte - vo.vegetalNoCorte - vo.fh * vo.aterro)) < 1e-9 * Math.max(1, Math.abs(vo.corte)), valor: Math.abs(vo.saldo - (vo.corte - vo.vegetalNoCorte - vo.fh * vo.aterro)) });
    conf.forEach(function (c) { if (!c.ok) pend.push("Conferencia nao fecha: " + c.nome); });
    arr(res.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(res.avisos).forEach(function (x) { pend.push("Aviso do calculo: " + x); });
    [d.chuva, d.extravasor, d.balanco, d.encher].forEach(function (t) { if (!t) return; arr(t.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); }); arr(t.avisos).forEach(function (x) { if (x) pend.push("Teste de agua: " + x); }); if (t.ok === false && t.motivo && pend.indexOf(t.motivo) < 0) pend.push(t.motivo); });
    var fonteCrit = String(par.fonteCriterio || "").trim(); if (!fonteCrit) pend.push("Fonte dos criterios (talude, crista, borda livre, declividade do fundo) nao informada.");
    (function () { var OC0 = par.origemCriterios || {}; ["fh", "espessuraVegetal", "revTipo"].forEach(function (c) { if (OC0[c] && OC0[c].o === "premissa") pend.push("Premissa RA (não é norma) a conferir em campo/ensaio: " + OC0[c].frase + "."); }); })();
    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial do tanque escavado</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — tanque escavado / lago de piscicultura</h1><div class='nota'>" + esc(d.nome || "Tanque") + " — documento " + ph(doc.numero, "número") + ", revisão " + ph(doc.revisao, "revisão") + ", " + ph(doc.data, "data") + ", situação " + ph(doc.situacao || "para análise", "situação") + "</div>";
    h += tab(["Obra", "Endereço", "Cidade", "Proprietário"], [[ph(ob.nome, "obra"), ph(ob.endereco, "endereço"), ph(ob.cidade, "cidade"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objeto</h2><p>Cuba escavada com dique de aterro onde o terreno fica abaixo da crista, no terreno medido da obra, com curva cota × área × volume, tempo de enchimento, simulação de chuva sobre a superfície já escavada (motor INF-H1), dimensionamento do extravasor e balanço hídrico mensal (este só com dado informado).</p>";
    h += "<h2>2. Método</h2><ul>" +
      "<li><b>Geometria.</b> O contorno desenhado é a base do talude interno (o contorno do fundo), convexo. Fundo plano inclinado: <span class='eq'>zf(p) = cota do dreno + i · (s0 − p·u)</span> (u = direção do fundo para o dreno; s0 = extremo do contorno nessa direção). Talude interno por aresta: <span class='eq'>y_i = zf + d_i / m_i</span> (d_i = distância horizontal para fora da aresta; m_i = H:V). A cuba é <span class='eq'>B = max(zf, y_1…y_n)</span>. A crista fica em <span class='eq'>Zc = NA + borda livre</span>; o dique tem a crista na largura informada e o talude externo <span class='eq'>D' = Zc − max(0, d'_j) / m_e</span>.</li>" +
      "<li><b>Superfície de projeto.</b> <span class='eq'>min( B , max( T , D' ) )</span>, com T = terreno: dentro da cuba vale B (corte onde T &gt; B, aterro onde T &lt; B); fora, o dique só existe onde D' &gt; T, e o talude da cuba continua subindo até o terreno quando este passa acima dele.</li>" +
      "<li><b>Volumes de corte e aterro.</b> Mesmo princípio da terraplenagem INF-2 (js/infterraplenagem.js): sobre a triangulação do terreno, d = (plano do terreno) − (plano do projeto) é linear em cada pedaço, então ∫ d dA = área × d(centroide) é exato; cada triângulo é recortado por semiplanos em células de um só plano. Sem grade, sem amostragem.</li>" +
      "<li><b>Água.</b> No nível h a lâmina é {B ≤ h}; área e volume V(h) = ∫ (h − B) dA saem do mesmo recorte (exato). A curva cota × área × volume é uma amostra dessa função.</li>" +
      "<li><b>Compensação.</b> corte − Fh × aterro (a mesma regra da INF-2; Fh é dado informado).</li>" +
      "<li><b>Encher.</b> dV/dt = Q − p · A(h) com Q a vazão de abastecimento e p as perdas (evaporação + infiltração) informadas; o tempo é ∫ dV / (Q − p·A), integrado sobre a curva cota × volume com cada faixa dividida em 8 sub-faixas e a MÉDIA DE 1/q em cada uma (o trapézio em q médio subestima o tempo quando a perda se aproxima da vazão). Sem perdas informadas o tempo é o mínimo.</li>" +
      "<li><b>Chuva.</b> Simulação de águas rasas (esquema inercial local de Bates et al., 2010, doi:10.1016/j.jhydrol.2010.03.027), motor INF-H1 (js/infagua.js), sobre a grade da superfície já escavada; o espelho d'água não infiltra (CN 100) e começa cheio no NA. O vertedor é aplicado fora do motor, a cada 4 s, sobre o nível médio do tanque, com a vazão do vertedor retangular do HEC-22 (eq. 10.32, p. 209): o motor de águas rasas fica instável com um sumidouro puntual dentro de um tanque fundo, por isso o vertedor não entra como sumidouro dele. A bacia que contribui é a TOTAL: a delimitada por caminho de maior declive (D8) sobre a superfície escavada, fora da crista, mais a área dentro da crista (a chuva cai também sobre o espelho e os taludes internos).</li>" +
      "<li><b>Extravasor.</b> Vertedor retangular <span class='eq'>Q = Cw · L · √(2g) · H^1,5</span> (Cw = 0,37 típico, faixa 0,27 a 0,38; HEC-22, 4ª ed., 2024, eq. 10.32, p. 209) e tubo como orifício <span class='eq'>Q = Co · A · √(2 g H)</span> (Co e Cw lidos da tabela do motor da drenagem, js/infdrentabelas.js: Co = 0,6, eq. 10.23, p. 204), via js/infdrendet.js. <b>Tipo de soleira:</b> o Cw 0,37 é o da tabela para vertedor retangular de soleira delgada sem contração; o extravasor de um dique de terra é, na prática, de soleira espessa, e o programa <b>não tem coeficiente de soleira espessa com fonte</b>. Um Cw menor (a tabela vai até 0,27) exige vertedor mais largo para a mesma vazão: informe o Cw adotado no campo próprio para dimensionar com ele. A comparação soleira + carga × crista reprova o extravasor que chega à crista. Pico da bacia pelo método racional ou SCS/TR-55 (js/infdren.js), com IDF, Tr e C/CN informados.</li></ul>";
    h += "<h2>3. Critérios de projeto e fonte</h2><p>O programa <b>não assume critério</b>: campo vazio devolve \"pendente: informe o critério e a fonte\". Os valores abaixo são os adotados para este tanque, cada um com a origem (automático da Embrapa, premissa RA ou editado pelo projetista).</p>";
    var AU = dep("InfTanqueAuto", "./inftanqueauto.js"), OC = par.origemCriterios || {};
    function orig(c) { var o = OC[c]; return AU ? AU.origemRotulo(o) : "informado pelo projetista"; }
    function fnt(c) { var o = OC[c]; if (!o) return ph(fonteCrit, "fonte do critério"); if (o.o === "auto") return esc(o.doc) + (o.nota ? " — " + esc(o.nota) : ""); if (o.o === "premissa") return esc(o.doc) + " — " + esc(o.nota); return "informado pelo projetista (a fonte é dele: " + (fonteCrit ? esc(fonteCrit) : "<span class='ph'>[fonte do critério]</span>") + ")"; }
    var rows = [["Cota do fundo no dreno (m)", f(par.cotaFundo, 2), "cotaFundo"], ["Nível d'água operacional (m)", f(ag.NA, 2), "cotaNA"], ["Talude interno (H:V)", f(par.taludeInt, 2), "taludeInt"], ["Talude externo (H:V)", f(par.taludeExt, 2), "taludeExt"],
      ["Largura da crista (m)", f(par.crista, 2), "crista"], ["Borda livre (m)", f(par.bordaLivre, 2), "bordaLivre"], ["Declividade do fundo (m/m)", f(par.declFundo, 4), "declFundo"]];
    if (par.fh != null) rows.push(["Fh (fator de homogeneização)", f(par.fh, 3), "fh"]);
    if (par.espessuraVegetal != null) rows.push(["Camada vegetal (m)", f(par.espessuraVegetal, 2), "espessuraVegetal"]);
    h += tab(["Critério", "Valor", "Origem", "Fonte"], rows.map(function (r) { return [esc(r[0]), r[1], esc(orig(r[2])), fnt(r[2])]; }), [1]);
    h += "<p class='nota'>Origem: <b>automático</b> = valor escolhido pelo programa a partir da fonte citada (valor mais conservador da faixa), quando o projetista clicou em Preencher automaticamente; <b>premissa RA</b> = NÃO é norma, é valor usual a conferir em campo ou ensaio; <b>editado pelo projetista</b> = o valor foi alterado ou digitado por ele, e a fonte é dele.</p>";
    if (OC.revTipo) h += "<p class='nota'>Revestimento: " + esc(par.revestimento ? par.revestimento.tipo : String(OC.revTipo.v || "")) + " — " + esc(orig("revTipo")) + ".</p>";
    if (fonteCrit) h += "<p class='nota'><b>Texto da fonte dos critérios:</b> " + esc(fonteCrit) + "</p>";
    if (CR) {
      h += "<h3>Faixas publicadas que o programa oferece (só preenche se o projetista pedir; a escolha dentro da faixa é dele)</h3><ul>" +
        "<li>Declividade do fundo: 0,5 % a 2 % — " + esc(CR.declFundo2015.doc) + ", cap. 1, p. " + CR.declFundo2015.pagina + " (Figura 3); 0,5 a 3 % — " + esc(CR.declFundo2013.doc) + ", p. " + CR.declFundo2013.pagina + ".</li>" +
        "<li>Talude 3:1 interno e 2:1 externo (H:V); crista de 2 a 3 m (5 m com veículos) — " + esc(CR.talude2015.doc) + ", p. " + CR.talude2015.pagina + ". Crista maior que 3,0 m com trânsito de veículos — " + esc(CR.crista2013Veiculo.doc) + ", p. " + CR.crista2013Veiculo.pagina + ".</li>" +
        "<li>Tabela 3 (" + esc(CR.tabela3.doc) + ", p. " + CR.tabela3.pagina + ", adaptada de Proença e Bittencourt, 1994): largura da crista e borda livre por faixa de profundidade do viveiro e talude por tipo de solo.</li></ul>";
      h += tab(["Profundidade do viveiro (m)", "Largura da crista (m)", "Borda livre (m)"], CR.tabela3.faixas.map(function (x) { return [f(x.prof[0], 1) + " a " + f(x.prof[1], 1), f(x.crista[0], 1) + " a " + f(x.crista[1], 1), f(x.bordaLivre[0], 1) + " a " + f(x.bordaLivre[1], 1)]; }));
      var so = CR.tabela3.solos; h += tab(["Tipo de solo", "Talude interno (H:V)", "Talude externo (H:V)"], Object.keys(so).map(function (k2) { return [so[k2].rotulo, f(so[k2].interno[0], 1) + " a " + f(so[k2].interno[1], 1), f(so[k2].externo[0], 1) + " a " + f(so[k2].externo[1], 1)]; }));
      h += "<p class='nota'>Monge na parte mais funda, com altura equivalente à crista e a base da tubulação cerca de 10 cm abaixo do fundo; cachimbo até 2.000 m²; vertedouro para o excedente das chuvas em viveiros ou açudes de grande porte (qualitativo, sem dimensionamento) — " + esc(CR.monge.doc) + ", p. " + CR.monge.pagina + ".</p>";
      h += "<p class='nota'><b>Sem número nas fontes lidas:</b> " + CR.pendentes.map(esc).join("; ") + ".</p>";
      h += "<h3>Conferência das fontes (05/12/2026)</h3><p class='nota'>Os dois PDFs oficiais (Infoteca da Embrapa) foram baixados novamente e o texto extraído; a Tabela 3 foi conferida também na imagem da página. Páginas = numeração impressa. Situação de todos os valores abaixo: <b>confirmado</b>. Valor que não se confirmasse voltaria a ser pendente.</p>" +
        tab(["Valor", "Trecho literal", "Documento", "Página", "Link do PDF", "Situação"], CONFERENCIA_FONTES.map(function (c) { return [esc(c[0]), esc(c[1]), esc(c[2]), esc(c[3]), esc(c[4]), "confirmado"]; }));
    }
    h += "<h2>4. Geometria</h2>" + tab(["Item", "Valor"], [["Cota do fundo no dreno (m)", f(g.cotaFundo, 3)], ["Cota do ponto mais raso do fundo (m)", f(g.fundoAlto, 3)], ["Direção do fundo para o dreno (graus a partir de +x)", f(g.dirFundo, 1)], ["NA operacional (m)", f(g.NA, 3)], ["Cota da crista (m)", f(g.Zc, 3)], ["Contorno do fundo: vértices", String(g.F.length)], ["Contorno da crista interna: vértices", String(g.C.length)]], [1]);
    h += "<h2>5. Movimento de terra</h2>" + tab(["Item", "Valor"], [["Corte medido no terreno natural (m³)", f(vo.corte, 1)], ["Camada vegetal descontada do corte, já contada na decapagem (m³)", f(vo.vegetalNoCorte, 1)], ["Escavação do tanque, sem a camada vegetal (m³)", f(vo.escavacao, 1)], ["Aterro do dique (m³, medido no aterro)", f(vo.aterro, 1)], ["Fh", f(vo.fh, 3)], ["Aterro equivalente em corte, Fh × aterro (m³)", f(vo.aterroEquivalenteCorte, 1)], ["Saldo (escavação − Fh × aterro) (m³)", f(vo.saldo, 1)], ["Situação", esc(vo.situacao)], ["Área de intervenção (m²)", f(vo.areaIntervencao, 1)]], [1]);
    (function () {   /* INF-NBR: aterro compactado do dique (NBR 5681:2015) e escavacao acima de 5,00 m (NBR 9061:1985 7.3.4) */
      var NBS = global.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (e) { return null; } })() : null);
      if (!NBS) return;
      if (res.especAterro) h += "<h3>Aterro compactado do dique: especificação e controle tecnológico</h3>" + NBS.paragrafoHtml(res.especAterro, esc);
      var ac = res.alturas ? NBS.avisoCorte(res.alturas.corteMax, false) : null;
      if (ac) { h += "<div class='cx'>" + esc(ac) + "</div>"; if (pend.indexOf(ac) < 0) pend.push(ac); }
      if (res.especAterro && res.especAterro.aviso && pend.indexOf(res.especAterro.aviso) < 0) pend.push(res.especAterro.aviso);
    })();
    h += "<h2>6. Água e curva cota × área × volume</h2>" + tab(["Item", "Valor"], [["Espelho d'água no NA (m²)", f(ag.espelho, 1)], ["Volume no NA (m³)", f(ag.volume, 1)], ["Volume até a crista (m³)", f(ag.volumeAteCrista, 1)], ["Profundidade máxima (m)", f(ag.profMax, 2)], ["Profundidade no ponto mais raso do fundo (m)", f(ag.profMin, 2)], ["Profundidade média V/A (m)", f(ag.profMedia, 2)]], [1]);
    h += tab(["Cota (m)", "Área (m²)", "Volume (m³)"], res.curva.map(function (p) { return [f(p.h, 3), f(p.A, 1), f(p.V, 1)]; }), [0, 1, 2]);
    h += "<h2>7. Testes de água</h2><h3>7.1 Encher</h3>";
    if (d.encher && d.encher.ok) h += d.encher.enche === false ? "<p class='ph'>" + esc(d.encher.aviso) + "</p>" : "<p>Vazão de abastecimento " + f(d.encher.Q, 2) + " L/s" + (d.encher.perdasMmDia != null ? ", perdas " + f(d.encher.perdasMmDia, 2) + " mm/dia" : ", sem perdas informadas") + ": enche em <b>" + f(d.encher.horas, 1) + " h</b> (" + f(d.encher.dias, 2) + " dias) para " + f(d.encher.volume, 0) + " m³." + (d.encher.aviso ? " <span class='ph'>" + esc(d.encher.aviso) + "</span>" : "") + "</p>";
    else h += "<p class='ph'>" + esc(d.encher && d.encher.motivo || "pendente: informe a vazão de abastecimento (L/s)") + "</p>";
    h += "<h3>7.2 Chuva sobre a superfície escavada</h3>";
    var c = d.chuva;
    if (c && c.ok) h += tab(["Item", "Valor"], [["Chuva (mm) / pico (mm/h) / duração (min)", f(c.chuvaMm, 1) + " / " + f(c.picoMmh, 1) + " / " + f(c.duracaoMin, 0)], ["Grade (m) / células", f(c.dx, 2) + " / " + c.celulas], ["Bacia TOTAL que contribui (ha) = D8 de fora + área dentro da crista", f(c.bacia.areaHa, 4) + " = " + f(c.bacia.areaForaHa, 4) + " + " + f(c.bacia.areaDentroHa, 4)], ["Volume inicial do tanque, na grade × exato (m³)", f(c.volumeInicialGrade, 1) + " × " + f(c.volumeInicialExato, 1)], ["Chuva direta sobre o espelho (m³)", f(c.chuvaDiretaNoEspelho, 1)], ["Entrada vinda da bacia e dos taludes (m³)", f(c.vindoDaBacia, 1)], ["Extravasado (m³)", f(c.extravasado, 1)], ["Variação do volume do tanque (m³)", f(c.variacao, 1)], ["Nível máximo (m) / cota do extravasor / crista", f(c.nivelMax, 3) + " / " + f(c.cotaExtravasor, 3) + " / " + f(c.cotaCrista, 3)], ["Passa da cota do extravasor", c.passaDoExtravasor ? "SIM" : "não"], ["Passa da crista", c.passaDaCrista ? "SIM — TRANSBORDA" : "não"], ["Pico de vazão no extravasor (m³/s)", f(c.qPicoExtravasor, 3)], ["Erro do balanço de massa", f(c.balanco.erroRel * 100, 4) + " %"]], [1]);
    else h += "<p class='ph'>" + esc(c && c.motivo || "pendente: informe a chuva (IDF com fonte, Tr, duração) e o n e o CN do terreno") + "</p>";
    h += "<h3>7.3 Extravasor</h3>";
    var e = d.extravasor;
    if (e && e.ok) {
      var li = [["Vazão de pico (m³/s)", f(e.Q, 3)], ["Origem", esc(e.origemQ)], ["Cota da soleira (m)", f(e.cotaSoleira, 3)]];
      if (e.vertedorDimensionado) li.push(["Largura mínima do vertedor para a carga máxima de " + f(e.vertedorDimensionado.cargaMax, 2) + " m (m)", f(e.vertedorDimensionado.L, 2)], ["Cw usado / fonte", f(e.vertedorDimensionado.Cw, 3) + " — " + esc(e.vertedorDimensionado.fonteCw)]);
      if (e.vertedorInformado) li.push(["Vertedor informado L (m) → carga (m) / nível máximo (m) / folga até a crista (m)", f(e.vertedorInformado.L, 2) + " → " + f(e.vertedorInformado.carga, 3) + " / " + f(e.vertedorInformado.cotaNivelMax, 3) + " / " + f(e.vertedorInformado.folgaAteCrista, 3)]);
      if (e.tubo) li.push(["Tubo (orifício) diâmetro (mm) / cota da geratriz inferior (m)", f(e.tubo.diam * 1000, 0) + " / " + f(e.tubo.cota, 2)], ["Fonte do orifício", esc(e.tubo.fonte)]);
      h += tab(["Item", "Valor"], li, [1]);
    } else h += "<p class='ph'>" + esc(e && e.motivo || "pendente: informe a vazão de pico ou a bacia, com IDF, Tr e C ou CN") + "</p>";
    h += "<h3>7.4 Balanço hídrico mensal</h3>";
    var b = d.balanco;
    if (b && b.ok) h += tab(["Mês", "Dias", "Evap. (mm)", "Chuva (mm)", "Perdas (m³)", "Chuva no espelho (m³)", "Falta (m³)", "Vazão necessária (L/s)", "Saldo com o abastecimento (m³)"], b.meses.map(function (m) { return [m.mes, String(m.dias), f(m.evap, 0), m.chuva == null ? "—" : f(m.chuva, 0), f(m.perdasM3, 1), f(m.chuvaM3, 1), f(m.faltaM3, 1), f(m.vazaoNecessariaLps, 3), m.saldoM3 == null ? "—" : f(m.saldoM3, 1)]; }), [1, 2, 3, 4, 5, 6, 7, 8]);
    else h += "<p class='ph'>" + esc(b && b.motivo || "pendente: informe evaporação e infiltração com a fonte") + "</p>";
    h += "<h2>8. Quantitativos</h2>" + tab(["Chave", "Descrição", "Un", "Quantidade"], res.quantitativos.map(function (q) { return [esc(q.chave), esc(q.descricao), esc(q.un), f(q.qtd, 2)]; }), [3]);
    if (res.revestimento) h += "<p class='nota'>Revestimento: " + esc(res.revestimento.tipo) + ", " + esc(res.revestimento.abrangencia) + (res.revestimento.espessura != null ? ", espessura " + f(res.revestimento.espessura, 4) + " m (volume " + f(res.revestimento.volume, 1) + " m³)" : "") + ". Código SINAPI: pendente (o programa não escolhe composição).</p>";
    h += "<h2>9. Conferências</h2>" + conf.map(function (cx) { return "<div class='cx " + (cx.ok ? "ok" : "") + "'>" + esc(cx.nome) + ": " + cx.valor.toExponential(2) + " — " + (cx.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
    h += "<div class='cx ok'>Provas do motor (<code>node tools/test-inftanque.js</code>): caixa em terreno plano contra o prismatoide (exato para tronco de pirâmide retangular) e contra a fórmula clássica do tronco no caso quadrado; terreno inclinado com dique, fundo inclinado e água contra integrador numérico independente de grade fina; curva cota × volume; tempo de enchimento; critérios sem valor padrão; extravasor contra o HEC-22; chuva com balanço de massa; controles negativos.</div>";
    h += "<h2>10. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>11. Fontes</h2><ul><li>" + esc(CR ? CR.talude2015.doc : "Embrapa 2015") + ". Embrapa Pesca e Aquicultura, Brasília, DF, 2015. https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1038462/1/manual-piscicultura-familiar-viveiros-escavados-2015.pdf (cap. 1, p. 17-22).</li>" +
      "<li>Rezende, F.P.; Bergamin, G.T. Implantação de piscicultura em viveiros escavados e tanques-rede, cap. 4 de Piscicultura de água doce — Multiplicando conhecimentos, Embrapa. https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1083511/1/cap.4.pdf (p. 118, 123-124, 129).</li>" +
      "<li>FHWA. Urban Drainage Design, HEC-22, 4ª ed., FHWA-HIF-24-006, 2024 (eq. 10.23, p. 204; eq. 10.32, p. 209).</li>" +
      "<li>Bates, P.D.; Horritt, M.S.; Fewtrell, T.J. (2010). Journal of Hydrology 387(1-2), 33-45. doi:10.1016/j.jhydrol.2010.03.027.</li>" +
      "<li>USDA-NRCS. TR-55, 2ª ed., 1986 (SCS-CN).</li></ul>";
    h += "<h2>12. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>13. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial do tanque escavado", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var M = { VERSAO: 1, gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS };
  global.InfTanqueMemorial = M; if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
