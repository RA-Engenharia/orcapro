/* =====================================================================
 * infaguamemorial.js — MEMORIAL DA SIMULAÇÃO DE CHUVA (INF-H1, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do js/infterramemorial.js:
 * método, premissas, fontes, pendências e o que não está abrangido; faltou dado → [PLACEHOLDER] em vermelho. NÃO recalcula: apresenta o que veio do motor
 * e CONFERE a soma (chuva = infiltrado + saída + sumidouros + armazenado).
 *   InfAguaMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { superficie, final, grade{dx,nx,nz,ativas}, chuva{modo,idf{K,a,b,c,fonte},Tr,durMin,passoMin,mmh,totalMm,picoMmh}, materiais[{nome,n,metodo,cn,lambda,f0,fc,k,fonte}],
 *            bordas, sumidouros[{x,z,qmax}], tFimMin, resumo{balanco,picoQ,tPicoS,hMax,vMax,hvMax,passos}, avisos[] }
 *   opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * Teste: node tools/test-infaguamemorial.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return fin(Number(v)) && v !== null && v !== "" ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "[valor indefinido]"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }

  var NAO_ABRANGIDOS = [
    "Rede de drenagem (galerias, bueiros, pontes): sem a opção 'Ligar à drenagem' o sumidouro é uma vazão máxima fixa por célula; com ela, a galeria entra só como capacidade (sem remanso, laminação nos PVs ou pressurização), e bueiros e pontes não são tratados (INF-H2).",
    "A infiltração SCS-CN atua sobre a chuva da própria célula; a água que escoa de montante não infiltra (conservador para vazão).",
    "Infiltração com redistribuição de umidade no solo, evaporação, interceptação pela vegetação e escoamento subterrâneo.",
    "Transporte de sedimentos e de poluentes (INF-H3); erosão do talude.",
    "Edificações do modelo como obstáculo ao escoamento: a grade é só o terreno (e as plataformas e taludes de projeto); na cena 3D a água aparece atrás dos prédios, mas a simulação não a desvia em volta deles.",
    "Obstáculos menores que a célula (muros, meios-fios, sarjetas): a superfície é a do terreno amostrado; o que não aparece no modelo não desvia a água.",
    "Calibração e validação com chuva e vazão medidas na bacia: o resultado é um cenário de projeto, não uma previsão calibrada.",
    "Estabilidade específica de pessoas, de veículos e de edificações (curvas dedicadas do mesmo guia): a classificação usa só as curvas combinadas H1–H6, que foram feitas para inundação de rio e planície."
  ];
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #1b6ca8;padding-bottom:3px;color:#0f4c75}h3{font-size:13px;margin:14px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eaf2f8}td.n,th.n{text-align:right;white-space:nowrap}.ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}" +
      ".cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b3cfe3;background:#f0f6fb}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }

  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, R = d.resumo || {}, B = R.balanco || {}, ch = d.chuva || {}, pend = [], conf = [];
    if (!d.resumo) return { ok: false, motivo: "Sem resultado de simulação para documentar." };
    /* conferência: a soma fecha */
    var soma = (B.infiltrado || 0) + (B.saida || 0) + (B.sumidouros || 0) + (B.armazenado || 0), ent = fin(B.entrou) ? B.entrou : B.chuva, erro = ent > 0 ? Math.abs(ent - soma) / ent : 0;
    conf.push({ nome: "Balanço de massa (chuva + entradas = infiltrado + saída + sumidouros + armazenado)", ok: erro < 0.005, valor: erro * 100 });
    if (erro >= 0.005) pend.push("O balanço de massa não fecha dentro de 0,5 % (" + f(erro * 100, 3) + " %): não use o resultado antes de achar a causa.");
    if (ch.modo === "idf") { var idf = ch.idf || {}; if (!String(idf.fonte || "").trim()) pend.push("Fonte da equação IDF (cidade, autor, ano) não informada."); }
    arr(d.materiais).forEach(function (m) { if (!String(m.fonte || "").trim()) pend.push("Fonte dos valores do material '" + m.nome + "' (n de Manning e " + (m.metodo === "horton" ? "Horton" : "CN") + ") não informada."); });
    var IA0 = global.InfAgua || (typeof require === "function" ? require("./infagua.js") : null);
    if (R.nRapidas > 0 && !arr(d.avisos).some(function (a) { return /escoamento rápido/.test(a); })) pend.push(IA0.avisoRapido(R.nRapidas));
    var TB = global.InfAguaTabelas || (typeof require === "function" ? require("./infaguatabelas.js") : null);
    if (!(d.resumo.areaClasse && d.resumo.areaClasse.length)) pend.push("Resultado sem classes de perigo H1–H6 (rode a simulação de novo).");
    arr(d.avisos).forEach(function (a) { pend.push("Aviso do cálculo: " + a); });

    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da simulação de chuva</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — água de chuva escoando na superfície</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo</h2><p>Mostrar, com número, para onde a água de uma chuva de projeto vai sobre a superfície <b>" + esc(d.superficie || "") + "</b>" + (d.final ? " (terreno com plataformas e taludes de projeto)" : "") + ": lâmina, velocidade, risco h·v e hidrograma nas saídas.</p>";
    h += "<h2>2. Método</h2><ul>" +
      "<li><b>Chuva.</b> " + (ch.modo === "idf" ? "Equação IDF i = K·Tr<sup>a</sup>/(t + b)<sup>c</sup> (i em mm/h, t em min) com os parâmetros informados na seção 3, distribuída em blocos alternados (maior bloco no centro) a cada " + f(ch.passoMin, 0) + " min durante " + f(ch.durMin, 0) + " min." : "Intensidade constante de " + f(ch.mmh, 1) + " mm/h durante " + f(ch.durMin, 0) + " min.") + "</li>" +
      "<li><b>Escoamento.</b> Equações de águas rasas 2D resolvidas na grade pelo esquema <i>inercial local</i> (Bates, Horritt e Fewtrell, 2010): vazão por metro em cada face, q<sup>t+Δt</sup> = [θ q<sup>t</sup> + (1−θ)/2 (q<sub>viz.esq</sub> + q<sub>viz.dir</sub>) − g h<sub>f</sub> Δt ∂η/∂x] / [1 + g Δt n² |q<sup>t</sup>| / h<sub>f</sub><sup>7/3</sup>], com θ = 0,9, limite de Froude 1 e Δt = 0,7 Δx / √(g h<sub>máx</sub>) (Courant). Molhamento e secagem com lâmina mínima de 1 mm; um limitador impede a célula de entregar mais água do que tem.</li>" +
      "<li><b>Perdas.</b> SCS-CN: S = 25400/CN − 254 (mm), Ia = λ·S (λ = 0,2 se não informado), Q = (P − Ia)²/(P − Ia + S), aplicado à chuva acumulada de cada material; ou Horton: f(t) = fc + (f0 − fc) e<sup>−kt</sup> contado desde o início da chuva.</li>" +
      "<li><b>Contornos.</b> Parede ou saída livre (profundidade normal de Manning com a declividade do fundo, mínimo 0,1 %). Sumidouros: vazão máxima fixa por célula.</li>" +
      (TB ? "<li><b>Perigo (h·v).</b> Cada célula recebe a pior classe H1–H6 que atingiu durante a chuva, pelas curvas combinadas de perigo (profundidade D em m, velocidade V em m/s, D·V em m²/s): " + TB.risco.slice(0, 5).map(function (c) { return c.classe + ": D·V ≤ " + f(c.dv_max, 1) + ", D ≤ " + f(c.d_max, 1) + " m, V ≤ " + f(c.v_max, 1) + " m/s"; }).join("; ") + "; H6: acima disso. Fonte: " + esc(TB.riscoFonte) + ". " + (d.resumo.areaClasse && d.resumo.areaClasse.length ? "Área por classe (m²): " + d.resumo.areaClasse.map(function (a, i) { return TB.risco[i].classe + " " + f(a, 0); }).join(" · ") + ". " : "") + "A tabela foi feita para inundações de rio e planície; para lâmina rasa de chuva sobre o terreno quase toda a área cai em H1.</li>" : "") +
      "<li><b>Referências.</b> Bates, P.D.; Horritt, M.S.; Fewtrell, T.J. (2010). A simple inertial formulation of the shallow water equations for efficient two-dimensional flood inundation modelling. <i>Journal of Hydrology</i>, 387(1–2), 33–45. doi:10.1016/j.jhydrol.2010.03.027 · de Almeida, G.A.M.; Bates, P.; Freer, J.E.; Souvignet, M. (2012). Improving the stability of a simple formulation of the shallow water equations for 2-D flood modeling. <i>Water Resources Research</i>, 48(5), W05528. doi:10.1029/2011WR011570 · USDA-NRCS (1986). <i>Urban Hydrology for Small Watersheds</i>, Technical Release 55, 2ª ed.: n de Manning, tabela 3-1 (p. 3-3); CN, tabelas 2-2a (p. 2-5) e 2-2c (p. 2-7). Os valores de θ = 0,9 e do limite de Froude são escolhas do programa.</li></ul>";
    h += "<h2>3. Dados de entrada</h2>";
    h += tab(["Item", "Valor"], [
      ["Superfície", esc(d.superficie || "")], ["Grade", f((d.grade || {}).dx, 2) + " m · " + (d.grade || {}).nx + " × " + (d.grade || {}).nz + " (" + (d.grade || {}).ativas + " células ativas)"],
      ["Tempo simulado", f(d.tFimMin, 0) + " min"], ["Chuva total · pico", f(ch.totalMm, 1) + " mm · " + f(ch.picoMmh, 0) + " mm/h"],
      ["Bordas", Object.keys(d.bordas || {}).map(function (k) { return k + ": " + (d.bordas[k] === "livre" ? "saída livre" : "parede"); }).join(" · ")],
      ["Sumidouros", arr(d.sumidouros).length ? arr(d.sumidouros).map(function (s) { return "(" + f(s.x, 1) + "; " + f(s.z, 1) + ") " + f(s.qmax * 1000, 0) + " L/s"; }).join(" · ") : "nenhum"]], null);
    if (ch.modo === "idf") { var I = ch.idf || {}; h += tab(["K", "a", "b", "c", "Tr (anos)", "Fonte da equação"], [[ph(I.K, "K"), ph(I.a, "a"), ph(I.b, "b"), ph(I.c, "c"), ph(ch.Tr, "Tr"), ph(I.fonte, "fonte da IDF — informar")]]); }
    h += "<h3>Materiais</h3>" + tab(["Material", "n de Manning", "Perda", "Parâmetros", "Fonte dos valores"], arr(d.materiais).map(function (m) {
      return [esc(m.nome), f(m.n, 3), m.metodo === "scs" ? "SCS-CN" : (m.metodo === "horton" ? "Horton" : "nenhuma"), m.metodo === "scs" ? "CN " + f(m.cn, 0) + ", λ " + f(m.lambda == null ? 0.2 : m.lambda, 2) : (m.metodo === "horton" ? "f0 " + f(m.f0, 1) + " · fc " + f(m.fc, 1) + " mm/h · k " + f(m.k, 2) + " 1/h" : "—"), ph(m.fonte, "fonte — informar")];
    }), [1]);
    h += "<h2>4. Resultados</h2>" + tab(["Grandeza", "Valor"], [
      ["Volume de chuva", f(B.chuva, 0) + " m³ (" + f(R.chuvaMm, 1) + " mm sobre " + f(R.areaM2, 0) + " m²)"], ["Infiltrado", f(B.infiltrado, 0) + " m³"], ["Saiu pelas bordas", f(B.saida, 0) + " m³"],
      ["Captado nos sumidouros", f(B.sumidouros, 0) + " m³"], ["Ainda sobre a superfície no fim", f(B.armazenado, 0) + " m³"], ["Vazão de pico na saída", f(R.picoQ, 3) + " m³/s aos " + f((R.tPicoS || 0) / 60, 1) + " min"],
      ["Lâmina máxima", f(R.hMax, 2) + " m"], ["Velocidade máxima (onde h > 1 cm)", f(R.vMax, 2) + " m/s"], ["Risco h·v máximo", f(R.hvMax, 2) + " m²/s"], ["Passos de tempo", String(R.passos)]], null);
    if (d.drenagem) {
      var DG = d.drenagem;
      h += "<h3>Ligação com a drenagem (INF-6)</h3><p>As bocas de lobo da drenagem pluvial foram ligadas à simulação como sumidouros dinâmicos (<code>js/infdrenacopla.js</code>): a cada passo, cada boca capta o MENOR entre (a) a capacidade hidráulica da boca na lâmina que chega à célula (vertedor/orifício de ponto baixo, HEC-22 eq. 7.14–7.17 e IPR-724 6.07/6.08, com o fator da Tabela 46 do IPR-724; boca em declive pela eficiência de declive, HEC-22 cap. 7) e (b) a parte que cabe na galeria: a carga de cada trecho é a soma das demandas das bocas a montante dele e não passa da vazão máxima em escoamento livre do trecho. O que a rede não leva <b>fica na rua</b> (a lâmina sobe e escoa pela via); o número de \"excedente estimado\" é só um indicador (por passo, o menor entre a demanda da boca e a água na célula dela, menos o captado) e não fecha como volume, porque a água empocada é contada de novo a cada passo. A carga da galeria usa as demandas do passo anterior; a galeria é tratada por capacidade, sem remanso, sem laminação nos PVs e sem pressurização.</p>" +
        tab(["Captado pela rede", "Excedente estimado que fica na rua (indicador, não é volume)", "Trechos sobrecarregados"], [[f(DG.capturado, 1) + " m³", f(DG.devolvidoARua, 1) + " m³", (arr(DG.trechosSobrecarregados).length ? esc(arr(DG.trechosSobrecarregados).join(", ")) : "nenhum")]]) +
        tab(["Boca", "PV de ligação", "Lâmina máx. (m)", "Captação máx. (L/s)", "Captado (m³)", "Excedente estimado (indicador, m³)"], arr(DG.bocas).map(function (b) { return [esc(b.id), esc(b.no == null ? "—" : b.no), f(b.hMax, 3), f(b.qMax * 1000, 1), f(b.volCapt, 1), f(b.volRej, 1)]; }), [2, 3, 4, 5]) +
        tab(["Trecho", "Capacidade (L/s)", "Carga máx. (L/s)", "Sobrecarregado"], arr(DG.trechos).map(function (t) { return [esc(t.id), f(t.cap * 1000, 1), f(t.cargaMax * 1000, 1), t.sobrecarregado ? "sim" : "não"]; }), [1, 2]);
      arr(DG.avisos).forEach(function (a) { pend.push("Ligação com a drenagem: " + a); });
    }
    h += "<div class='cx " + (conf[0].ok ? "ok" : "") + "'>Conferência do balanço de massa: erro de " + f(conf[0].valor, 4) + " % (limite 0,5 %) — " + (conf[0].ok ? "fecha." : "NÃO FECHA.") + "</div>";
    h += "<h2>5. Premissas</h2><ul><li>A chuva é uniforme no espaço e na superfície toda.</li><li>A superfície é amostrada no centro de cada célula; o que é menor que a célula não existe para a água.</li><li>A perda por SCS-CN é calculada sobre a chuva acumulada e não devolve água depois que a chuva para; a de Horton conta o tempo desde o início da chuva.</li><li>O n de Manning vale para escoamento em lâmina rasa; o valor de cada material é do projetista.</li><li>A velocidade e o h·v máximos incluem picos transitórios da frente de molhamento nas células com correção Fr&gt;1 (a velocidade de exibição sai da normal de Manning com a declividade da superfície, que na frente é maior que a do regime); o mapa de perigo fica, portanto, a favor da segurança.</li></ul>";
    h += "<h2>6. Verificação do motor</h2><p>O motor passa em provas analíticas automatizadas (<code>node tools/test-infagua.js</code>): balanço de massa < 0,5 %; lâmina de canal largo em regime uniforme × profundidade normal de Manning (2 %); rampa com chuva constante × vazão de equilíbrio i·A (2 %) e tempo de equilíbrio da onda cinemática; reservatório fechado enchendo até o volume de chuva; pico × método racional (mesma ordem de grandeza, sem forçar igualdade). Cada prova tem um controle negativo que a reprova quando se injeta um defeito.</p>" +
      "<p><b>Paridade com 2D publicado</b> (<code>node tools/test-infagua-referencia.js</code>): os Testes 1 (lago desconectado) e 2 (enchimento de depressões, 2000 × 2000 m, 20 m, 48 h) do Environment Agency do Reino Unido — Néelz, S. e Pender, G. (2013), <i>Benchmarking the latest generation of 2D hydraulic modelling packages</i>, relatório SC120002, seções 4.2 e 4.3 (p. 18–33) e Apêndice A.1 e A.2 (p. 129–133), com o DEM oficial do conjunto de dados do relatório. O motor confere com o que o relatório publica em texto (nível de pico e final, soleiras, depressões que enchem e que ficam secas, picos transitórios, conservação de volume). O relatório traz os resultados dos pacotes só em gráficos (Figuras 4.3 e 4.5), que não foram lidos a olho, e <b>não inclui o HEC-RAS</b>: a paridade é com os pacotes publicados nele (TUFLOW, InfoWorks ICM, ISIS 2D, MIKE FLOOD, SOBEK, LISFLOOD-FP e outros), não com o HEC-RAS.</p>" +
      "<p><b>O que cada prova mostra.</b> O balanço de massa prova a conservação numérica (a água não some nem aparece); ele não prova que o escoamento está certo. A prova física é o infiltrado contra o SCS-CN calculado à parte, os casos analíticos acima e a paridade publicada.</p>";
    h += "<h2>7. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (p) { return "<li class='ph'>" + esc(p) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
    h += "<h2>8. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
    h += "<h2>9. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "responsável técnico"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da simulação de chuva", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var API = { gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS };
  global.InfAguaMemorial = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
