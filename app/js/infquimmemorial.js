/* =====================================================================
 * infquimmemorial.js — MEMORIAL DA QUÍMICA E DO SEDIMENTO (INF-H3, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do js/infaguamemorial.js:
 * método, equações, fontes com página, premissas, pendências e o que não está abrangido; faltou dado → [PLACEHOLDER] em vermelho. NÃO recalcula: apresenta o que veio do js/infquim.js
 * e CONFERE as somas (massa lavada = exportada + captada + na água; acumulado = lavado + restante).
 *   InfQuimMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { superficie, grade{dx,nx,nz,ativas}, chuva{totalMm,picoMmh,durMin}, tFimMin, diasSecos, lsMetodo, lsParametros{mMB,nMB}, classes[{nome, areaHa, poluentes:{ID:{tipo,Bmax,KB,NB,C1,C2,fonte}|null}, musle:{K,C,P,fonte}}],
 *            poluentes[{id,nome}], quim (resultado de InfQuim.finalizar), musle{ativo,a,b,SDR,unidadeK}, avisos[] }
 * Teste: node tools/test-infquimmemorial.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return fin(Number(v)) && v !== null && v !== "" ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "[valor indefinido]"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }

  var FONTES = [
    "SWMM 5, Reference Manual Volume III - Water Quality. Rossman, L.A.; Huber, W.C. EPA/600/R-16/093, jul/2016: acúmulo eq. 3-1a/b/c (p. 49-50) e inversa 3-2 (p. 52); passos do acúmulo em tempo seco (p. 54); lavagem exponencial eq. 4-2 a 4-7 (p. 63-64); passos da lavagem (p. 71-72); exemplo de Burdoin, KW = 4,6 pol⁻¹ (p. 64); Figura 4-2 e texto (p. 67).",
    "Williams, J.R. (1975). Sediment-yield prediction with Universal Equation using runoff energy factor. In: <i>Present and Prospective Technology for Predicting Sediment Yields and Sources</i>, ARS-S-40, USDA, p. 244-252 (11,8 com Q em m³, qp em m³/s, sedimento em t e K americano: ver nota). A edição citada NÃO foi lida pelo programa; o coeficiente 11,8 e o expoente 0,56 são os da forma métrica usual (Q em m³, qp em m³/s, sedimento em t) e confere com o 95 da forma em acre-pé/cfs/ton curta dentro de 0,2 % (conferência feita em tools/test-infquim.js).",
    "Winchell, M.F.; Jackson, S.H.; Wadley, A.M.; Srinivasan, R. (2008). Extension and validation of a geographic information system-based method for calculating the Revised Universal Soil Loss Equation length-slope factor for erosion risk assessments in large watersheds. <i>Journal of Soil and Water Conservation</i> 63(3):105-111: equação 3 (L de Desmet e Govers, p. 106) e equação 4 (S de McCool, p. 107).",
    "Desmet, P.J.J.; Govers, G. (1996). A GIS procedure for automatically calculating the USLE LS factor on topographically complex landscape units. <i>Journal of Soil and Water Conservation</i> 51(5):427-433 (método; as equações vêm da reprodução de Winchell et al., 2008).",
    "Moore, I.D.; Burch, G.J. (1986), como reproduzido na tabela 6 de <i>Hydrology and Earth System Sciences</i> 22, 6059-6086 (2018): LS = (m+1)·(As/22,13)^m·(sen θ/0,0896)^n, m = 0,4-0,6 e n = 1,0-1,3 (o programa usa 0,4 e 1,3 salvo informado).",
    "Renard, K.G. et al. (1997), RUSLE (Agriculture Handbook 703), como reproduzido na tabela 6 do mesmo artigo do HESS: m = β/(1+β), β = (sen θ/0,0896)/(3·sen^0,8 θ + 0,56).",
    "Quinn, P.; Beven, K.; Chevallier, P.; Planchon, O. (1991). The prediction of hillslope flow paths for distributed hydrological modelling using digital terrain models. <i>Hydrological Processes</i> 5(1):59-79 (escoamento múltiplo, citado por Desmet e Govers 1996 e Winchell et al. 2008, p. 106; a leitura do original não foi feita)."
  ];
  var NAO_ABRANGIDOS = [
    "Valores típicos de acúmulo, lavagem, K, C e P: NENHUM é embutido no programa. Todos vêm do projetista, com a fonte; faltando fonte, o memorial a marca como pendência.",
    "Sedimento: a MUSLE é um modelo POR EVENTO e por sub-bacia. O sedimento NÃO é transportado célula a célula, não deposita e não é calculado nos nós da rede de drenagem; chega ao exutório distribuído no tempo como a vazão de saída (SDR informado, 1 por padrão).",
    "Poluentes: sem decaimento, reação, sedimentação, interação com o sedimento, infiltração de soluto (a massa fica na superfície quando a lâmina seca) e sem mistura além da numérica do esquema contra-vento (a primeira ordem é difusiva).",
    "Água de entrada (contornos de entrada) e chuva entram LIMPAS (concentração zero).",
    "Rede de drenagem: com 'Ligar à drenagem' a boca de lobo capta massa pela concentração da lâmina; a massa NÃO é roteada pela galeria (não há qualidade nos PVs nem no exutório da rede), só a carga captada em cada boca. Sem a ligação, só há exutório.",
    "Calibração e validação com amostras de campo: o resultado é um cenário de projeto, não uma previsão calibrada. Os parâmetros do SWMM variam muito de evento para evento (Avellaneda et al., 2009, citado no manual, p. 75: CV de KW = 1,8).",
    "Primeira chuva: calculada como a parcela da carga exportada pelos primeiros 30 % do VOLUME que saiu; é um indicador, não critério de norma."
  ];
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #7a5a1b;padding-bottom:3px;color:#5b4210}h3{font-size:13px;margin:14px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#f4efe3}td.n,th.n{text-align:right;white-space:nowrap}.ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}" +
      ".cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d9c79a;background:#faf5e8}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var TIPO = { pot: "potência", exp: "exponencial", sat: "saturação" };

  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, Qm = d.quim, pend = [], conf = [], P = arr(d.poluentes), CL = arr(d.classes);
    if (!Qm || !Qm.ok) return { ok: false, motivo: "Sem resultado de qualidade da água para documentar." };
    /* conferências: as duas somas fecham */
    Qm.totais.forEach(function (T) {
      var e1 = fin(T.erroAcumulo) ? T.erroAcumulo : 1, e2 = fin(T.erroTransporte) ? T.erroTransporte : 1;
      conf.push({ nome: T.id + ": acumulado inicial + acumulado no evento = restante + lavado", ok: e1 < 1e-6, valor: e1 * 100 });
      conf.push({ nome: T.id + ": lavado = exportado + captado nas bocas + ainda na água", ok: e2 < 1e-6, valor: e2 * 100 });
      if (e1 >= 1e-6 || e2 >= 1e-6) pend.push("O balanço de massa de " + T.id + " não fecha (" + f(Math.max(e1, e2) * 100, 6) + " %): não use o resultado antes de achar a causa.");
    });
    CL.forEach(function (c) {
      P.forEach(function (p) { var q = c.poluentes ? c.poluentes[p.id] : null; if (q && !String(q.fonte || "").trim()) pend.push("Fonte dos parâmetros de acúmulo e lavagem de " + p.id + " no uso '" + c.nome + "' não informada."); });
      if (d.musle && d.musle.ativo && (!c.musle || !String(c.musle.fonte || "").trim())) pend.push("Fonte de K, C e P do uso '" + c.nome + "' não informada.");
    });
    if (d.musle && d.musle.ativo) {
      if (d.musle.unidadeK !== "us" && d.musle.unidadeK !== "si") pend.push("Unidade do K da MUSLE não informada (americano ou SI): a constante 11,8 exige o K americano, t·acre·h/(100 acre·pé·tonf·pol).");
      if (d.musle.SDR != null && Number(d.musle.SDR) !== 1) pend.push("SDR diferente de 1: a MUSLE já estima o sedimento ENTREGUE na saída da bacia; aplicar o SDR conta a perda duas vezes.");
      pend.push("Referências bibliográficas de Williams (1975) e Quinn et al. (1991): título, volume e páginas citados de memória, NÃO conferidos em registro (DOI/biblioteca); conferir antes de entregar.");
      pend.push("Paridade da MUSLE com exemplo resolvido PUBLICADO não foi feita (nenhum achado com fonte confiável); só aritmética, coerência de unidade 95 × 11,8 e conferência do LS num plano.");
    }
    if (d.lsMetodo === "desmet-govers") pend.push("A expressão de m = β/(1+β) (RUSLE) foi conferida na tabela 6 do HESS 22 (2018), não no original de Renard et al. (1997).");
    if (Qm.sedimento && Qm.sedimento.avisoSemSaida) pend.push(Qm.sedimento.avisoSemSaida);
    arr(d.avisos).concat(arr(Qm.avisos)).forEach(function (a) { pend.push("Aviso do cálculo: " + a); });
    var g = d.grade || {}, ch = d.chuva || {};

    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da química e do sedimento</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — química e sedimento da água de chuva</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h1 style='font-size:14px;margin-top:10px'>1. Objetivo</h1><p>Estimar, sobre a superfície <b>" + esc(d.superficie || "") + "</b>, a carga de poluentes lavada pela chuva de projeto (acúmulo e lavagem por uso do solo), a concentração e a carga que chegam ao exutório e às bocas de lobo, a \"primeira chuva\" e o sedimento erodido pela MUSLE. A água é a da simulação da INF-H1 (sem mudança).</p>";
    h += "<h2>2. Método e equações</h2><ul>" +
      "<li><b>Acúmulo</b> por uso do solo (kg/ha, t em dias): potência B = mín(Bmax, KB·t<sup>NB</sup>) · exponencial B = Bmax·(1 − e<sup>−KB·t</sup>) · saturação B = Bmax·t/(KB + t) (SWMM Vol. III, eq. 3-1, p. 49-50). Condição inicial: B no tempo de " + f(d.diasSecos, 1) + " dias secos. Célula com escoamento &lt; 0,0254 mm/h (0,001 pol/h) acumula também durante o evento: acha o t da B atual pela inversa (eq. 3-2) e soma o passo (p. 54).</li>" +
      "<li><b>Lavagem</b> exponencial: w = C1·q<sup>C2</sup>·B (kg/h, q em mm/h, eq. 4-7, p. 64). No passo, com q constante, usa-se a forma exata B(t) = B(0)·e<sup>−C1·q<sup>C2</sup>·Δt</sup> (eq. 4-3). <b>q é a vazão que SAI da célula dividida pela área dela</b> (como o escoamento da sub-bacia no SWMM, que continua depois da chuva, p. 71); inclui a água de montante que atravessa a célula, então as células de jusante lavam mais. A célula só acumula quando não sai água dela e a chuva excedente também é menor que 0,0254 mm/h.</li>" +
      "<li><b>Transporte</b>: a massa lavada entra na água da célula e acompanha a vazão de cada face da grade (esquema contra-vento). Concentração = massa / (lâmina × área da célula). Sai pelas bordas livres (exutório) e pelas bocas de lobo.</li>" +
      "<li><b>Primeira chuva</b>: parcela da carga que sai com os primeiros 30 % do volume do exutório (curva M(V) = carga acumulada × volume acumulado, normalizados).</li>" +
      (d.musle && d.musle.ativo ? "<li><b>Erosão (MUSLE)</b>: sed = " + f(d.musle.a == null ? 11.8 : d.musle.a, 1) + "·(Q·q<sub>p</sub>)<sup>" + f(d.musle.b == null ? 0.56 : d.musle.b, 2) + "</sup>·K·LS·C·P·SDR, em t por evento (Q em m³, qp em m³/s, sedimento em t, <b>K americano</b> em t·acre·h/(100 acre·pé·tonf·pol)" + (d.musle.unidadeK === "si" ? "; o K foi informado em SI, t·h/(MJ·mm), e dividido por 0,1317 antes da conta" : "") + "); Q = volume de chuva excedente gerado na sub-bacia (m³); q<sub>p</sub> = pico da vazão, média em janelas de " + f((Qm.serie.t[0] || 60), 0) + " s (m³/s): com uma só sub-bacia (a área inteira) é o pico na SAÍDA; com várias é o pico da vazão GERADA, sem o amortecimento da rota, e tende a SUPERESTIMAR; K·LS·C·P = média ponderada pela área; SDR = " + f(d.musle.SDR == null ? 1 : d.musle.SDR, 2) + (Number(d.musle.SDR) !== 1 && d.musle.SDR != null ? " (⚠ a MUSLE já dá o sedimento entregue; o SDR conta a perda duas vezes)" : "") + ". O total da sub-bacia é repartido nas células proporcionalmente a K·LS·C·P·área (mapa do sedimento da MUSLE repartido: é uma repartição do total, não a erosão bruta de cada célula). A chegada ao exutório é distribuída no tempo como a vazão de saída (a concentração de sedimento sai constante por construção).</li>" +
        "<li><b>LS pela superfície</b> (método declarado: <b>" + (d.lsMetodo === "moore-burch" ? "Moore e Burch (1986), m = " + f((d.lsParametros || {}).mMB == null ? 0.4 : d.lsParametros.mMB, 2) + ", n = " + f((d.lsParametros || {}).nMB == null ? 1.3 : d.lsParametros.nMB, 2) : "Desmet e Govers (1996) com S de McCool") + "</b>): declive pela diferença central da grade; área a montante pelo escoamento múltiplo (Quinn et al., 1991); comprimento de rampa LIMITADO a 333 m (1.000 pés), como em Winchell e Jackson (2008), p. 107.</li>" : "<li><b>Erosão (MUSLE)</b>: não calculada neste cenário.</li>") +
      "</ul><h3>Fontes (com página)</h3><ul>" + FONTES.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul>";
    h += "<h2>3. Dados de entrada</h2>" + tab(["Item", "Valor"], [
      ["Superfície", esc(d.superficie || "")], ["Grade", f(g.dx, 2) + " m · " + g.nx + " × " + g.nz + " (" + g.ativas + " células ativas)"], ["Chuva · tempo simulado", f(ch.totalMm, 1) + " mm · pico " + f(ch.picoMmh, 0) + " mm/h · " + f(d.tFimMin, 0) + " min"],
      ["Dias secos antes da chuva", f(d.diasSecos, 1)], ["Poluentes", P.map(function (p) { return esc(p.id + " (" + p.nome + ")"); }).join(" · ")]], null);
    h += "<h3>Acúmulo e lavagem por uso do solo (valores do projetista, com fonte)</h3>";
    var linhas = [];
    CL.forEach(function (c) { P.forEach(function (p) { var q = c.poluentes ? c.poluentes[p.id] : undefined; if (q === null) { linhas.push([esc(c.nome), esc(p.id), "não gera", "—", "—", "declarado pelo projetista"]); return; } if (!q) { linhas.push([esc(c.nome), esc(p.id), "—", "—", "—", ph("", "parâmetros — informar")]); return; }
      linhas.push([esc(c.nome) + (fin(c.areaHa) ? " (" + f(c.areaHa, 2) + " ha)" : ""), esc(p.id), TIPO[q.tipo] || "—", "Bmax " + f(q.Bmax, 2) + " kg/ha · KB " + f(q.KB, 3) + (q.tipo === "pot" ? " · NB " + f(q.NB, 2) : ""), "C1 " + f(q.C1, 4) + " · C2 " + f(q.C2, 2), ph(q.fonte, "fonte — informar")]); }); });
    h += tab(["Uso do solo", "Poluente", "Acúmulo", "Parâmetros", "Lavagem", "Fonte"], linhas);
    if (d.musle && d.musle.ativo) h += "<h3>MUSLE por uso do solo</h3>" + tab(["Uso do solo", "K", "C", "P", "Fonte"], CL.map(function (c) { var m = c.musle || {}; return [esc(c.nome), f(m.K, 4), f(m.C, 3), f(m.P, 2), ph(m.fonte, "fonte — informar")]; }), [1, 2, 3]);
    h += "<h2>4. Resultados</h2>";
    h += tab(["Poluente", "Inicial (kg)", "Acumulado no evento (kg)", "Lavado (kg)", "Exutório (kg)", "Bocas (kg)", "Ainda na água (kg)", "Restante na superfície (kg)", "Primeira chuva (30 % do volume)"], Qm.totais.map(function (T, i) {
      var ffv = Qm.primeiraChuva[i] ? Qm.primeiraChuva[i].ff30 : null; return [esc(T.id), f(T.M0, 3), f(T.adicionado, 3), f(T.lavado, 3), f(T.exportado, 3), f(T.sumidouros, 3), f(T.naAgua, 3), f(T.restante, 3), ffv == null ? "—" : f(ffv * 100, 0) + " % da carga"];
    }), [1, 2, 3, 4, 5, 6, 7]);
    var pico = []; Qm.serie.conc.forEach(function (cs, i) { var mx = 0, tm = 0; cs.forEach(function (v, k) { if (v > mx) { mx = v; tm = Qm.serie.t[k]; } }); var Tt = Qm.totais[i], Vsai = Qm.volumeSaida; pico.push([esc(Tt.id), f(mx, 1) + " mg/L aos " + f(tm / 60, 1) + " min", Vsai > 0 ? f(Tt.exportado / Vsai * 1000, 1) + " mg/L" : "—"]); });
    h += tab(["Poluente", "Concentração máxima no exutório", "Concentração média do evento (CME)"], pico) + "<p class='nota'>Volume que saiu pelo exutório: " + f(Qm.volumeSaida, 0) + " m³.</p>";
    if (arr(Qm.sumidouros).length) h += "<h3>Carga captada nas bocas de lobo</h3>" + tab(["Boca", "Volume captado (m³)"].concat(P.map(function (p) { return p.id + " (kg)"; })), Qm.sumidouros.map(function (s) { return [esc(s.id), f(s.vol, 1)].concat(P.map(function (p, i) { return f(s.massa[i], 4); })); }), [1].concat(P.map(function (p, i) { return i + 2; })));
    if (Qm.sedimento) {
      var S = Qm.sedimento;
      h += "<h3>Erosão e sedimento (MUSLE)</h3>" + tab(["Sub-bacia", "Área (ha)", "Q (m³)", "qp (m³/s)", "K·LS·C·P médio", "Sedimento (t)"], S.subbacias.map(function (s) { return [esc(s.nome), f(s.areaHa, 3), f(s.Q, 1), f(s.qp, 4), f(s.KLSCP, 5), f(s.sed, 3)]; }), [1, 2, 3, 4, 5]);
      var sgmx = 0, sgt = 0; S.sedimentograma.tph.forEach(function (v, k) { if (v > sgmx) { sgmx = v; sgt = S.sedimentograma.t[k]; } });
      h += "<p>Total no evento: <b>" + f(S.total, 3) + " t</b> (" + f(S.total / Math.max(1e-12, S.subbacias.reduce(function (s2, x) { return s2 + x.areaHa; }, 0)), 3) + " t/ha). Pico do sedimentograma no exutório: " + f(sgmx, 3) + " t/h aos " + f(sgt / 60, 1) + " min.</p>";
    }
    h += conf.map(function (c) { return "<div class='cx " + (c.ok ? "ok" : "") + "'>Conferência: " + esc(c.nome) + " — erro de " + f(c.valor, 6) + " % — " + (c.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
    h += "<h2>5. Premissas</h2><ul><li>Os parâmetros de acúmulo, lavagem, K, C e P são do projetista e valem para o uso do solo inteiro; o programa não traz valor típico.</li><li>O uso do solo de cada célula vem do material da simulação ou do polígono informado; célula sem uso definido recebe o primeiro uso da lista.</li><li>A chuva e as entradas de água não carregam poluente.</li><li>O sedimento e os poluentes da lavagem são grandezas separadas: o SST lavado de superfície impermeável NÃO se soma ao sedimento da MUSLE.</li></ul>";
    h += "<h2>6. Verificação do motor</h2><p>Provas automatizadas em <code>node tools/test-infquim.js</code>, cada uma com controle negativo por mutante (o código é trocado pelo defeito e o teste tem de reprovar): acúmulo exponencial de KB = 0,33/dia chega a 90 % em 7 dias (SWMM Vol. III, p. 52); saturação com metade no tempo KB (p. 51); exemplo de Burdoin, 1/2 pol em 1 h lava 90 % com KW = 4,6 pol⁻¹ (p. 64); Figura 4-2 (p. 67): hidrograma triangular de 2 pol em 6 h, KW = 0,45 (pol/h)<sup>-1,5</sup>/h e NW = 1,5 remove cerca de 45 % (o programa dá 44,5 %, qualquer que seja o pico); balanço de massa das duas somas; LS da grade igual à equação 2 por segmento num plano.</p>" +
      "<p><b>Paridade que NÃO foi feita:</b> a MUSLE não foi comparada com um exemplo resolvido publicado (não se achou um com fonte confiável e números completos); conferiu-se só a aritmética e a coerência do coeficiente entre as formas 95 e 11,8. A paridade do transporte e da primeira chuva com outro modelo (SWMM rodado) também não foi feita: o manual traz só o exemplo da Figura 4-2 para o trecho de lavagem, que está coberto.</p>";
    h += "<h2>7. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (p) { return "<li class='ph'>" + esc(p) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
    h += "<h2>8. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
    h += "<h2>9. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "responsável técnico"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da química e do sedimento", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var API = { gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS, FONTES: FONTES };
  global.InfQuimMemorial = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
