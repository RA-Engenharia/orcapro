/* =====================================================================
 * infdrenmemorial.js - MEMORIAL DA DRENAGEM URBANA (INF-6, NativBIM Infra). Motor PURO, ES5, Node-testavel; mesmo formato do memorial do esgoto:
 * metodo, formulas COM FONTE (documento e pagina), premissas, criterios com fonte ou PENDENCIA, bacias, sarjetas e bocas, planilha da galeria, detencao, acoplamento, quantitativos,
 * conferencias, pendencias e o que nao esta abrangido. NAO recalcula: apresenta o que veio dos motores e faz o RECALCULO (a) da vazao racional do exutorio (mesma formula do motor, nao independente) e CONFERE (b) a hidraulica
 * (Manning na lamina encontrada devolve a vazao do trecho).
 *   InfDrenMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { nome, modelo, res (InfDrenGaleria.calcular), idf, Tr, Tadm, bacias:[{id,areaHa,C,CN,tc,Q,escolha}], sarjetas:[InfDrenSarjeta.varrer(...)], detencao:{curva, puls, estrutura, nome}, acopla (InfDrenAcopla.resumo), qto, dim }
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
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#f8f5ee;padding:0 4px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
  }
  function tab(cab, linhas, nums, foras) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l, k) { h += "<tr" + (foras && foras[k] ? ' class="fora"' : "") + ">"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var NAO_ABRANGIDOS = [
    "Verificacao pela NBR 10844 e por manuais municipais de drenagem (SP, BH, Curitiba): nao estao na biblioteca de normas da RA e nao foram lidos; os criterios municipais entram como DADOS informados, com fonte.",
    "Equacao IDF da cidade, tempo de retorno e largura de alagamento admissivel: sao dados de entrada com fonte; o programa nao assume valores. Os exemplos de frequencia do HEC-22 (Tabela 5.1) nao sao norma local.",
    "Kirpich e demais formulas empiricas de tempo de concentracao: sem fonte lida; o tempo de concentracao sai do metodo das velocidades (TR-55 cap. 3; HEC-22 4.2.2.3).",
    "Escoamento nao uniforme na galeria (remanso, ressalto, curvas de remanso a montante de degraus); a linha piezometrica e simples (gradiente de tubo cheio onde a jusante afoga, lamina normal onde nao), sem perdas localizadas alem de um degrau fixo por PV informado.",
    "Hidrograma pelo metodo racional modificado e modelagem hidrologica continua (infiltracao ao longo do tempo na bacia): o routing usa o hidrograma SCS/TR-55 ou o hidrograma informado.",
    "Curva de descarga do orificio parcialmente coberto: aproximacao pela area molhada e carga ao centroide (nao e do HEC-22). Saida livre, sem influencia do nivel a jusante.",
    "Vo da grelha (HEC-22 Fig. 7.8): o grafico nao e legivel como tabela; a eficiencia de grelha so calcula com Vo informado (ou nos dois pontos dos exemplos).",
    "Dimensionamento estrutural das galerias, das bocas de lobo e dos PVs, e a escolha do material, da classe e do n de Manning (decisao do projetista com o catalogo do fabricante).",
    "Qualidade da agua, erosao no lancamento e dissipacao de energia no exutorio."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, m = d.modelo, res = d.res, crit = (m && m.criterio) || {}, pend = [], conf = [], GL = dep("InfDrenGaleria", "./infdrengaleria.js"), TB = dep("InfDrenTabelas", "./infdrentabelas.js"), DR = dep("InfDren", "./infdren.js");
    if (!m || !res || !res.ok) return { ok: false, motivo: "Sem resultado de calculo da galeria para documentar." };
    var lt = res.listaTrechos, ln = res.listaNos, idf = d.idf || m.idf || null, Tr = d.Tr != null ? d.Tr : m.Tr;
    /* (a) RECALCULO, nao verificacao independente: repete C.A i / 360 como o motor (revisao de 05/12/2026); o que confere de verdade e o balanco de C.A (b) e a reconferencia de Manning (c) */
    var CA = 0, AH = 0, qc = 0; arr(m.nos).forEach(function (n) { CA += (Number(n.areaHa) || 0) * (Number(n.C) || 0); AH += Number(n.areaHa) || 0; qc += Number(n.qConc) || 0; });
    var ult = res.exutorios.reduce(function (s, id) { return s.concat(arr(res.nos[id].entrantes)); }, []);
    var esperado = 0, obtido = 0;
    ult.forEach(function (tid) { var r = res.trechos[tid]; var dist = r.coefDist; obtido += r.qFim; esperado += r.caAcum * r.i / 360 * dist + r.qConcAcum; });
    conf.push({ nome: "Recalculo da vazao racional nos exutorios com a mesma formula do motor (C.A acumulado x i(tc) / 360 x coef. de distribuicao + vazoes concentradas): so detecta dado copiado errado entre o modelo e o resultado, NAO e verificacao independente da hidrologia (esta esta nos testes a mao)", ok: Math.abs(esperado - obtido) < 1e-9 * Math.max(1, esperado), valor: Math.abs(esperado - obtido) });
    var somaCA = 0; ult.forEach(function (tid) { somaCA += res.trechos[tid].caAcum; });
    conf.push({ nome: "Balanco de C.A (soma de C x A dos PVs = C.A acumulado nos exutorios)", ok: Math.abs(somaCA - CA) < 1e-9 * Math.max(1, CA), valor: Math.abs(somaCA - CA) });
    var piorH = 0; lt.forEach(function (r) { var h = r.hFim; if (h.sobrecarga || !(r.qFim > 0)) return; var sec = GL.secDe({ forma: r.forma, diam: r.diam, B: r.B, H: r.diam / 1000 }); var q2 = GL.qUnif(sec, r.n, r.decl, h.y); var e = Math.abs(q2 - r.qFim) / r.qFim; if (e > piorH) piorH = e; });
    conf.push({ nome: "Hidraulica (Manning na lamina encontrada devolve a vazao do trecho, erro relativo maximo)", ok: piorH < 1e-9, valor: piorH });
    conf.forEach(function (c) { if (!c.ok) pend.push("Conferencia nao fecha: " + c.nome); });
    arr(res.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(res.avisos).forEach(function (x) { pend.push("Aviso do calculo: " + x); });
    arr(d.sarjetas).forEach(function (s) { arr(s.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); }); arr(s.avisos).forEach(function (x) { pend.push("Sarjeta " + s.calha + ": " + x); }); });
    if (TB) arr(TB.dados.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    if (d.qto) arr(d.qto.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    var semMat = lt.filter(function (r) { return !r.material && r.forma !== "retangular"; }).length; if (semMat) pend.push(semMat + " trecho(s) sem material informado.");
    pend.push("Coeficiente de Manning n de cada material: confirmar o valor adotado e registrar a fonte (catalogo do fabricante, IPR-724 Tabela 50 ou HEC-22 Tabela 4.4).");
    var foras = lt.filter(function (r) { return r.fora; });
    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da drenagem urbana</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — drenagem urbana de águas pluviais</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo</h2><p>Dimensionar e verificar o sistema de drenagem <b>" + esc(d.nome || m.nome || "") + "</b>: bacias de contribuição e vazões de projeto, capacidade das sarjetas e bocas de lobo, galeria por gravidade (" + ln.length + " PVs/exutórios, " + lt.length + " trechos, " + f(res.extensaoTotal, 0) + " m)" + (d.detencao ? ", reservatório de detenção" : "") + " e o acoplamento da rua com a rede.</p>";
    h += "<h2>2. Método e fontes</h2><ul>" +
      "<li><b>Método racional</b> (bacias de até " + f(TB.dados.racionalAreaMax.valor, 0) + " ha): <span class='eq'>Q = C · i · A / 360</span> (Q m³/s, i mm/h, A ha). Fonte: HEC-22 4ª ed. (FHWA-HIF-24-006, 2024) eq. 4.1, p. 23; limite de área p. 25; DNIT IPR-724 (2006) eq. 6.04, p. 281. <b>C</b> por ocupação: HEC-22 Tabela 4.1, p. 26, e IPR-724 Tabela 39, p. 220 (o valor é escolhido na faixa, não assumido).</li>" +
      "<li><b>Tempo de concentração</b> pelo método das velocidades: escoamento laminar em superfície (TR-55 eq. 3-3, p. 3-3, e HEC-22 eq. 4.3, p. 27, até " + f(TB.dados.escoamentoLaminarMax.valor, 0) + " m), escoamento concentrado em sarjeta/canal (v = k · √S, HEC-22 Tabela 4.3, p. 28) e galeria (Manning). Mínimo de " + f(TB.dados.criterioGaleria.tcMin.valor, 0) + " min (IPR-724, p. 298). <b>Kirpich: fora, sem fonte lida.</b></li>" +
      "<li><b>Bacias maiores</b>: hidrograma SCS/TR-55: <span class='eq'>Q = (P − 0,2S)² / (P + 0,8S), S = 25400/CN − 254</span> (mm; TR-55 eq. 2-1 a 2-4, p. 2-1), hidrograma unitário triangular (tp = 2/3 tc, base 8/3 tp, fator de pico 484; HEC-22 eq. 4.8 a 4.10, p. 33-34), convoluído com o excesso de chuva por bloco.</li>" +
      "<li><b>Constante do hidrograma triangular.</b> As constantes em SI impressas no HEC-22 (Ku = 0,0043 e 0,00645) <b>não reproduzem o próprio Exemplo 4.4</b> (Qp = 7,1 m³/s); este programa usa a constante deduzida da conservação do volume do triângulo, <span class='eq'>q<sub>p</sub> = 0,20833 · A · Q / t<sub>p</sub></span> (A km², Q mm, t<sub>p</sub> h, vazão em m³/s), que reproduz o exemplo.</li>" +
      "<li><b>Sarjeta</b> (Izzard): <span class='eq'>Q = (0,376/n) · S<sub>x</sub><sup>5/3</sup> · S<sub>L</sub><sup>1/2</sup> · T<sup>8/3</sup></span> (HEC-22 eq. 5.2 a 5.4, p. 47; IPR-724 eq. 6.01, p. 280); sarjeta composta e largura de alagamento: HEC-22 eq. 5.5 a 5.8, p. 48-49. n da sarjeta: HEC-22 Tabela 5.3, p. 47.</li>" +
      "<li><b>Boca de lobo</b>: eficiência de grelha (HEC-22 eq. 7.3 a 7.9, p. 92-94), de abertura na guia (eq. 7.10 a 7.13, p. 96-97) e em ponto baixo, vertedor e orifício (eq. 7.14 a 7.17, p. 106-110; IPR-724 eq. 6.07 e 6.08, p. 285-287). Fatores de redução por obstrução: IPR-724 Tabela 46, p. 303. O posicionamento automático <b>sugere</b> bocas; quem aplica é o projetista.</li>" +
      "<li><b>Galeria</b> (conduto livre, escoamento uniforme, Manning; circular parcialmente cheia ou retangular/celular): <span class='eq'>Q = (1/n) · A · R<sub>h</sub><sup>2/3</sup> · I<sup>1/2</sup></span>. Vazão pela planilha de galerias (IPR-724, p. 295-301): ΣC·A acumulado, i no tempo de concentração do PV (máximo entre o tempo de entrada e o percurso de montante: L/V) e opção de coeficiente de distribuição n = A<sup>−0,15</sup>. Critérios: velocidade entre 1,0 e 4,5 m/s, y/D entre 0,20 e 0,85, DN mínimo 400 mm, recobrimento mínimo 0,60 m (IPR-724, p. 297-301).</li>" +
      "<li><b>Linha piezométrica simples</b>: do exutório para montante; onde o nível de jusante passa da geratriz superior o gradiente é o do tubo cheio (Manning); onde não, vale a lâmina normal. Nível acima do terreno (menos a margem informada) marca o PV como extravasamento: a água volta à rua.</li>" +
      "<li><b>Detenção</b>: curva cota × volume exata pela superfície (volume sobre cada triângulo recortado, profundidade linear); orifício (HEC-22 eq. 10.23, p. 204: Q = C<sub>o</sub> A √(2gH), C<sub>o</sub> = 0,6) e vertedor retangular (eq. 10.32, p. 209: Q = C<sub>w</sub> L √(2g) H<sup>3/2</sup>); routing por Puls (eq. 10.45, p. 226).</li>" +
      "<li><b>Acoplamento</b>: cada boca vira sumidouro do motor de águas rasas; a captação depende da lâmina na célula e da capacidade da galeria (Qmax em escoamento livre) até o exutório; o que a rede não leva fica na rua.</li></ul>";
    h += "<h2>3. Dados de entrada</h2>" + tab(["Parâmetro", "Valor", "Fonte"], [
      ["Equação IDF i = K · Tr<sup>a</sup> / (t + b)<sup>c</sup>", idf ? "K = " + f(idf.K, 3) + " · a = " + f(idf.a, 4) + " · b = " + f(idf.b, 2) + " · c = " + f(idf.c, 4) : ph("", "informar a IDF"), ph(idf && idf.fonte, "fonte da IDF")],
      ["Tempo de retorno Tr (anos)", ph(Tr, "informar"), ph(m.fonteTr || d.fonteTr, "fonte do Tr")], ["Largura de alagamento admissível (m)", ph(d.Tadm, "informar"), ph(d.fonteTadm, "fonte (norma municipal)")],
      ["Critérios da galeria", "v " + f(crit.velMin, 2) + " a " + f(crit.velMax, 2) + " m/s · y/D até " + f(crit.yDmax, 2) + " · DN mín. " + f(crit.diamMin, 0) + " mm · recob. mín. " + f(crit.recobMin, 2) + " m", ph(crit.fonte, "fonte dos critérios")]]);
    if (arr(d.bacias).length) {
      h += "<h2>4. Bacias e vazões</h2>" + tab(["Bacia", "Área (ha)", "C", "CN", "tc (min)", "Método", "Q (m³/s)"], d.bacias.map(function (b) { return [esc(b.id), f(b.areaHa, 3), b.C != null ? f(b.C, 2) : "—", b.CN != null ? f(b.CN, 0) : "—", f(b.tc, 1), esc(b.escolha || b.metodo || ""), f(b.Q, 3)]; }), [1, 2, 3, 4, 6]);
    }
    if (arr(d.sarjetas).length) {
      h += "<h2>5. Sarjetas e bocas de lobo</h2>";
      d.sarjetas.forEach(function (s) {
        h += "<h3>Calha " + esc(s.calha) + " (alagamento admissível " + f(s.limiteT, 2) + " m)</h3>" + (arr(s.bocas).length ? tab(["Boca", "s (m)", "Local", "Tipo", "Q chegando (m³/s)", "Eficiência", "Fator", "Q captada (m³/s)", "Passa (m³/s)", "T (m)"], s.bocas.map(function (b) { return [esc(b.id), f(b.s, 1), esc(b.local), esc(b.tipo), f(b.Qapp, 4), f(b.E, 3), f(b.fator, 2), f(b.Qi, 4), f(b.Qb, 4), f(b.T, 2)]; }), [1, 4, 5, 6, 7, 8, 9]) : "<p>Sem bocas sugeridas nesta calha.</p>");
        h += arr(s.violacoes).length ? "<div class='cx'>" + s.violacoes.length + " trecho(s) de sarjeta acima do alagamento admissível: " + s.violacoes.map(function (v) { return "s " + f(v.s0, 1) + " a " + f(v.s1, 1) + " m (T máx. " + f(v.Tmax, 2) + " m)"; }).join("; ") + ".</div>" : "<div class='cx ok'>Sarjeta dentro do alagamento admissível ao longo de toda a calha, com as bocas indicadas.</div>";
      });
    }
    h += "<h2>6. Galeria — planilha de cálculo</h2>" + (GL ? (function () { var p = GL.planilha(res); return tab(p.cab.slice(0, 16).concat(["Situação"]), p.linhas.map(function (l) { return l.slice(0, 16).concat([esc(l[24])]).map(function (c) { return typeof c === "string" && /^<|&/.test(c) ? c : esc(c); }); }), [3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15], foras.length ? res.listaTrechos.map(function (r) { return r.fora; }) : null); })() : "");
    h += "<p class='nota'>Cotas de fundo, profundidades, degraus e nível da linha piezométrica:</p>";
    h += tab(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "Origem do fundo", "NA (m)", "Situação"], ln.map(function (n) { return [esc(n.id), esc(n.tipo), f(n.cota, 3), f(n.cotaFundoSaida, 3), f(n.profundidade, 2), esc(n.origem), f(n.hgl, 3), n.extravasa ? "<span class='ph'>extravasa (agua volta a rua)</span>" : "ok"]; }), [2, 3, 4, 6]);
    h += "<h2>7. Verificações</h2>" + (foras.length ? "<div class='cx'>" + foras.length + " trecho(s) fora do critério informado: " + foras.map(function (r) { return "<b>" + esc(r.id) + "</b> (" + esc(r.violacoes.join("; ")) + ")"; }).join("; ") + ".</div>" : "<div class='cx ok'>Todos os trechos dentro do critério informado.</div>");
    if (d.dim && d.dim.ok) h += "<p>Dimensionamento assistido: " + d.dim.mudancas.length + " trecho(s) com troca de seção ou declividade; " + (d.dim.converge ? "critério atendido" : "critério NÃO atendido em " + d.dim.foraCriterio.join(", ")) + ".</p>";
    if (d.detencao && d.detencao.puls && d.detencao.puls.ok) {
      var P = d.detencao.puls;
      h += "<h2>8. Reservatório de detenção</h2>" + tab(["Grandeza", "Valor"], [["Pico de entrada (m³/s)", f(P.picoEntrada, 3)], ["Pico de saída (m³/s)", f(P.picoSaida, 3)], ["Amortecimento do pico", f(P.amortecimento * 100, 1) + " %"], ["Cota máxima da lâmina (m)", f(P.hMax, 3)], ["Volume máximo armazenado (m³)", f(P.volumeMax, 1)], ["Volume extravasado (m³)", f(P.extravasado, 1)]], [1]);
      h += "<p class='nota'>Routing por Puls (HEC-22 eq. 10.45, p. 226): " + esc(P.metodo) + ".</p>";
    }
    if (d.acopla) h += "<h2>9. Acoplamento rua × bocas × galeria</h2><p>Captado pelas bocas: " + f(d.acopla.capturado, 1) + " m³; excedente estimado que fica na rua (INDICADOR, não é volume: por passo, o menor entre a demanda da boca e a água na célula dela, menos o captado; a água empocada é contada de novo a cada passo): " + f(d.acopla.devolvidoARua, 1) + " m³; trechos sobrecarregados: " + (arr(d.acopla.trechosSobrecarregados).length ? esc(d.acopla.trechosSobrecarregados.join(", ")) : "nenhum") + ".</p>";
    h += "<h2>10. Quantitativos</h2>";
    if (d.qto && arr(d.qto.itens).length) h += tab(["Chave", "Descrição", "Un", "Quantidade", "Situação"], d.qto.itens.map(function (i) { return [esc(i.chave), esc(i.descricao), esc(i.un), f(i.qtd, 2), esc(i.status || "PENDENTE")]; }), [3]) + "<p class='nota'>Códigos de composição só entram como SUGERIDO quando há um único candidato na base carregada; senão fica PENDENTE com a quantidade.</p>" + (arr(d.qto.avisos).length ? "<ul class='nota'>" + d.qto.avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""); else h += "<p><span class='ph'>[quantitativos não gerados]</span></p>";
    h += "<h2>11. Conferências</h2>" + conf.map(function (c) { return "<div class='cx " + (c.ok ? "ok" : "") + "'>" + esc(c.nome) + ": " + c.valor.toExponential(2) + " — " + (c.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
    h += "<div class='cx ok'>Paridade com programa externo: a hidráulica da galeria foi conferida contra o EPA SWMM 5.2 (swmm-toolkit 0.17.0) em seis casos: lâmina normal de seção circular (DN 600, DN 400 íngreme), seção retangular 2,0 × 1,5 m, dois trechos em série com vazões concentradas e dois níveis de jusante afogado (linha piezométrica parcial e total). Diferenças de lâmina até 0,2 mm e de nível até 0,2 mm; os valores estão gravados em tools/test-infdrengaleria.js.</div>";
    h += "<h2>12. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>13. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>14. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da drenagem urbana", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var M = { VERSAO: 1, gerar: gerar };
  global.InfDrenMemorial = M; if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
