/* =====================================================================
 * infesgotomemorial.js — MEMORIAL DA REDE DE ESGOTO (INF-7, NativBIM Infra). Motor PURO, ES5, Node-testavel; mesmo formato do js/infredememorial.js:
 * metodo, formulas COM FONTE, premissas, criterios com fonte ou PENDENCIA, planilha, resultados, verificacoes, interferencias, quantitativos, conferencias, pendencias e o que nao esta abrangido.
 * NAO recalcula: apresenta o que veio do motor e CONFERE (a) o balanco de vazao (a soma das contribuicoes proprias + infiltracao = vazao bruta no exutorio, refeita aqui do modelo) e
 * (b) a hidraulica (a vazao de Manning na lamina encontrada devolve a vazao do trecho).
 *   InfEsgotoMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { nome, modelo, res (InfEsgoto.calcular), criterio, opcoes, dim (opcional), qto (opcional), interf (opcional), folga, berco }
 *   opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * Faltou dado -> [PLACEHOLDER] em vermelho. Teste: node tools/test-infesgotopranchas.js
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
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:13px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 10px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}.eq{font-family:Cambria,'Times New Roman',serif;margin:2px 0 2px 14px}tr.fora td{color:#a00000;font-weight:600}";
  }
  function tab(cab, linhas, nums, foras) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l, k) { h += "<tr" + (foras && foras[k] ? ' class="fora"' : "") + ">"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var NAO_ABRANGIDOS = [
    "Verificacao pela NBR 9649 e pela NBR 14486: os criterios entram como DADOS informados, com fonte; as normas nao estao na biblioteca de normas da RA e nenhum numero delas foi assumido.",
    "Escoamento nao uniforme (remanso, ressalto hidraulico, curva de remanso a montante de degraus e de PVs com mudanca de diametro): o calculo e de escoamento uniforme em cada trecho.",
    "Elevatoria, linha de recalque, sifao invertido, trecho em pressao (conduto sem capacidade em escoamento livre e marcado como FORA DO CRITERIO, nao calculado como pressurizado).",
    "Dimensionamento de PV (caixa, balao, laje), de tubo de queda em detalhe e de ligacao predial; ramal predial e a ligacao com a op de instalacao predial ficam para a proxima etapa da fase.",
    "Tratamento do esgoto e o corpo receptor: o exutorio e um ponto de lancamento ou de ligacao a rede existente, informado.",
    "Calibracao com medicoes de campo (vazao e nivel medidos): o resultado e um cenario de projeto, nao uma previsao calibrada.",
    "Escolha do material, da classe e do n de Manning: e decisao do projetista com o catalogo do fabricante; o programa nao assume n."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, m = d.modelo, res = d.res, crit = d.criterio || (m && m.criterio) || {}, opc = d.opcoes || (m && m.opcoes) || {}, pend = [], conf = [], T = dep("InfEsgotoTabelas", "./infesgototabelas.js"), G = dep("InfEsgoto", "./infesgoto.js");
    if (!m || !res || !res.ok) return { ok: false, motivo: "Sem resultado de calculo da rede para documentar." };
    var lt = res.listaTrechos, ln = res.listaNos;
    /* conferencia (a): balanco de vazao no exutorio, refeito do modelo */
    var usaPop = res.usaPop, L = 0;
    lt.forEach(function (r) { L += r.comp; });
    var proprioFim = 0, qdirFim = 0, qconcFim = 0;
    lt.forEach(function (r) {
      var t = arr(m.trechos).filter(function (x) { return String(x.id) === r.id; })[0], p = 0, q = 0, Lh = r.comp;
      if (t.popIni != null || t.popFim != null) p = Number(t.popFim != null ? t.popFim : t.popIni);
      else if (t.lotes != null) p = t.lotes * Number(opc.habEconFim || 0);
      else if (t.densIni != null || t.densFim != null) p = Number(t.densFim != null ? t.densFim : t.densIni) * Lh;
      if (t.taxaLinIni != null || t.taxaLinFim != null) q = Number(t.taxaLinFim != null ? t.taxaLinFim : t.taxaLinIni) * Lh;
      proprioFim += p; qdirFim += q;
    });
    arr(m.nos).forEach(function (n) { proprioFim += Number(n.popFim != null ? n.popFim : (n.popIni || 0)); qconcFim += Number(n.qConcFim != null ? n.qConcFim : (n.qConc || 0)); });
    var esperado = (usaPop ? proprioFim * Number(opc.perCapitaFim != null && opc.perCapitaFim !== "" ? opc.perCapitaFim : opc.perCapita) * Number(opc.retorno) * Number(opc.k1) * Number(opc.k2) / 86400 : 0) + qdirFim + qconcFim + (opc.infiltracao != null ? Number(opc.infiltracao) : 0) * L / 1000;
    var obtido = 0; res.exutorios.forEach(function (id) { arr(res.nos[id].entrantes).forEach(function (tid) { obtido += res.trechos[tid].qBrutoFim; }); });
    conf.push({ nome: "Balanco de vazao (contribuicoes proprias + infiltracao = vazao bruta que chega aos exutorios, fim de plano)", ok: Math.abs(esperado - obtido) < 1e-6 * Math.max(1, esperado), valor: Math.abs(esperado - obtido) });
    if (!conf[0].ok) pend.push("O balanco de vazao nao fecha (diferenca " + (esperado - obtido).toExponential(2) + " L/s): nao use o resultado antes de achar a causa.");
    /* conferencia (b): Manning na lamina encontrada devolve a vazao */
    var piorH = 0; lt.forEach(function (r) { [["hIni", r.qIni], ["hFim", r.qFim]].forEach(function (p) { var h = r[p[0]]; if (h.sobrecarga || !(p[1] > 0)) return; var q2 = G.qManning(r.diam / 1000, r.n, r.decl, h.yD) * 1000, e = Math.abs(q2 - p[1]) / p[1]; if (e > piorH) piorH = e; }); });
    conf.push({ nome: "Hidraulica (Manning na lamina encontrada devolve a vazao do trecho, erro relativo maximo)", ok: piorH < 1e-9, valor: piorH });
    if (!(piorH < 1e-9)) pend.push("A reconferencia de Manning diverge (erro relativo " + piorH.toExponential(2) + ").");
    if (T) T.pendenciasCriterio(crit, opc).forEach(function (x) { pend.push(x); });
    arr(res.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(res.avisos).forEach(function (x) { pend.push("Aviso do calculo: " + x); });
    var semMat = lt.filter(function (r) { return !r.material; }).length; if (semMat) pend.push(semMat + " trecho(s) sem material informado: quantitativo sem material.");
    var ns = {}; lt.forEach(function (r) { ns[r.material + "|" + r.n] = [r.material || "(nao informado)", r.n]; });
    pend.push("Coeficiente de Manning n de cada material: confirmar o valor adotado e registrar a fonte (catalogo do fabricante ou norma); o programa nao assume n.");
    if (d.interf) arr(d.interf.pendencias).forEach(function (x) { pend.push(x); });
    if (d.qto) arr(d.qto.pendencias).forEach(function (x) { pend.push(x); });
    var foras = lt.filter(function (r) { return r.fora; }), tubos = lt.length, Ltot = res.extensaoTotal, dnTab = {};
    lt.forEach(function (r) { var k = Math.round(r.diam) + "|" + (r.material || "—"); dnTab[k] = (dnTab[k] || 0) + r.comp; });
    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da rede de esgoto</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — rede coletora de esgoto sanitário</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo</h2><p>Calcular as vazões, a lâmina, a velocidade e a tensão trativa de cada trecho da rede coletora <b>" + esc(d.nome || m.nome || "") + "</b> (" + ln.length + " PVs/TILs/exutórios, " + tubos + " trechos, " + f(Ltot, 0) + " m de rede, " + res.exutorios.length + " exutório(s)), determinar as cotas de fundo e as profundidades dos PVs e verificar os trechos contra o critério de projeto informado.</p>";
    h += "<h2>2. Método</h2><ul>" +
      "<li><b>Seção circular parcialmente cheia.</b> Com θ o ângulo central do setor molhado (0 a 2π), D o diâmetro interno e y a lâmina: <span class='eq'>y/D = (1 − cos(θ/2))/2 · A = D²(θ − sen θ)/8 · P = Dθ/2 · R<sub>h</sub> = A/P · T = D sen(θ/2)</span>. Fonte lida: Wikipédia, <i>Flow in partially full conduits</i> (acesso em 05/12/2026), que traz A = (D²/4)(t − ½ sen 2t), P = D t e R<sub>h</sub> = A/P com t = θ/2 e cita Chow, <i>Open Channel Hydraulics</i> (1959), p. 134 — o livro não foi lido. As fórmulas são geometria exata e foram conferidas à mão no teste (y/D = 0,25; 0,5; 0,75; 1,0).</li>" +
      "<li><b>Escoamento uniforme (Manning).</b> <span class='eq'>Q = (1/n) · A · R<sub>h</sub><sup>2/3</sup> · I<sup>1/2</sup></span> (SI). A lâmina de cada trecho é a raiz de Q(y/D) = Q de cálculo, achada numericamente (bisseção, erro &lt; 10⁻¹²) no ramo crescente da curva; a vazão máxima em conduto livre ocorre perto de y/D = 0,938 e, acima dela, o conduto é marcado como sem capacidade em escoamento livre.</li>" +
      "<li><b>Tensão trativa</b> (tensão média de cisalhamento na parede, escoamento uniforme): <span class='eq'>τ = γ · R<sub>h</sub> · I</span>, γ = ρg = 1000 × 9,80665 N/m³. <b>Velocidade</b> V = Q/A. <b>Froude</b> Fr = V/√(gA/T). <b>Velocidade crítica</b> V<sub>c</sub> = k<sub>Vc</sub>·√(g R<sub>h</sub>) com o coeficiente informado pelo projetista.</li>" +
      "<li><b>Vazão de cálculo</b> no fim de cada trecho (inclui a contribuição do próprio trecho), nos dois momentos do plano, conforme o Anexo da NBR 9649:1986 (itens A-4.6.1 e A-4.7.1; valor conferido no texto da NBR 9649:1986, exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar): <b>início de plano</b> <span class='eq'>Q<sub>i</sub> = P<sub>i</sub> · q<sub>i</sub> · C · K<sub>2</sub> / 86400 + Q<sub>direta</sub> + t<sub>inf</sub> · L<sub>acum</sub> + ΣQ<sub>conc</sub></span> (a norma anota: <i>não inclui K<sub>1</sub></i>); <b>fim de plano</b> <span class='eq'>Q<sub>f</sub> = P<sub>f</sub> · q<sub>f</sub> · C · K<sub>1</sub> · K<sub>2</sub> / 86400 + Q<sub>direta</sub> + t<sub>inf</sub> · L<sub>acum</sub> + ΣQ<sub>conc</sub></span>, com P a população acumulada de montante, q o consumo per capita (inicial e final podem diferir), C o coeficiente de retorno, K<sub>1</sub> e K<sub>2</sub> os coeficientes de pico, t<sub>inf</sub> a taxa de infiltração e L<sub>acum</sub> a extensão de rede acumulada de montante. A vazão mínima de cálculo é aplicada quando informada. Todos esses coeficientes são ENTRADAS.</li>" +
      "<li><b>Acumulação.</b> Rede ramificada resolvida de montante para jusante pela ordem topológica da árvore (cada PV tem um só trecho de saída); a contribuição de cada trecho soma as dos trechos que chegam ao seu PV de montante.</li>" +
      "<li><b>Cotas de fundo e concordância dos PVs.</b> Cabeceira: profundidade informada ou recobrimento mínimo informado (fundo = terreno − recobrimento − D). Nos demais PVs, o fundo de saída é o menor entre as regras de concordância escolhida: <b>geratriz inferior</b> (fundo de saída = menor fundo de chegada), <b>lâmina</b> (nível d'água de saída = menor nível d'água de chegada, no fim de plano) ou <b>geratriz superior</b> (topo de saída = menor topo de chegada), sempre limitado ao menor fundo de chegada e descontada a perda mínima no PV informada. Cada chegada acima do fundo de saída forma um <b>degrau</b>; acima da altura informada vira <b>tubo de queda</b>. A regra escolhida é registrada abaixo; sem escolha, o cálculo é provisório pela geratriz inferior e aparece como pendência.</li>" +
      "<li><b>Dimensionamento assistido</b> (quando usado): de montante para jusante, o menor diâmetro (nunca menor que o que chega ao PV nem que o mínimo informado) cuja declividade necessária — a maior entre a mínima informada, a que dá y/D = lâmina máxima na vazão de fim de plano, a que dá a tensão trativa mínima na vazão de início de plano e a que mantém o recobrimento mínimo a jusante — fecha o critério. O programa só PROPÕE; nada muda sem aplicação.</li></ul>";
    h += "<h2>3. Dados de entrada</h2><h3>Coeficientes de vazão (informados pelo projetista)</h3>" + tab(["Parâmetro", "Valor", "Situação"], (T ? T.VAZAO_CAMPOS : []).map(function (k) { var v = opc[k.id]; return [esc(k.rotulo), ph(v, "informar"), v != null && v !== "" ? "informado" : "PENDENTE"]; }).concat([["Concordância dos PVs", ph(opc.concordancia ? ({ geratriz: "geratriz inferior", lamina: "lâmina", coroa: "geratriz superior" }[opc.concordancia]) : "", "informar"), opc.concordancia ? "informado" : "PENDENTE"], ["Perda mínima no PV (m)", opc.perdaPV != null ? f(opc.perdaPV, 3) : "0 (não informada)", ""]]), null);
    h += "<h3>Critério de projeto (informado pelo projetista)</h3>" + tab(["Parâmetro", "Valor", "Situação"], (T ? T.CRITERIO_CAMPOS.concat(T.CRITERIO_OPCIONAIS) : []).map(function (k) { var v = crit[k.id], obrig = T.CRITERIO_CAMPOS.some(function (x) { return x.id === k.id; }); return [esc(k.rotulo), ph(v, obrig ? "informar" : "não informado"), v != null && v !== "" ? "informado" : (obrig ? "PENDENTE" : "opcional")]; }).concat([["Fonte dos critérios", ph(crit.fonte, "fonte: norma, edição e item, ou concessionária"), crit.fonte ? "informada" : "PENDENTE"]]), null);
    h += "<p class='nota'>Os valores acima são os informados pelo projetista; os botões de preset (NBR 9649:1986 e NBR 14486:2000) só os preenchem quando acionados, e todos seguem editáveis. Valores conferidos no texto das normas (exemplares de consulta, não licenciados à RA; conferir a edição vigente antes de assinar). Sem preset, informar o critério (NBR 9649 / concessionária) com a fonte. A tensão trativa mínima define a declividade mínima (NBR 9649 5.1.4; NBR 14486 6.1.4); o recobrimento mínimo é 0,90 m na via de tráfego e 0,65 m no passeio (9649 5.2.8), conforme o trecho.</p>";
    h += "<h3>Tubos por diâmetro e material</h3>" + tab(["DN (mm)", "Material", "Comprimento (m)"], Object.keys(dnTab).sort(function (a, b) { return parseFloat(a) - parseFloat(b); }).map(function (k) { var p = k.split("|"); return [p[0], esc(p[1]), f(dnTab[k], 1)]; }), [0, 2]);
    h += "<h3>Coeficiente de Manning adotado</h3>" + tab(["Material", "n"], Object.keys(ns).map(function (k) { return [esc(ns[k][0]), f(ns[k][1], 4)]; }), [1]) + "<p class='nota'>Valor informado por trecho; a fonte do n (catálogo do fabricante ou norma) deve constar no registro do projeto.</p>";
    h += "<h2>4. Planilha de cálculo</h2>" + (G ? (function () { var p = G.planilha(res); return tab(p.cab.slice(0, 17).concat(["Situação"]), p.linhas.map(function (l) { return l.slice(0, 17).concat([esc(l[26])]).map(function (c) { return typeof c === "string" ? esc(c) : c; }); }), [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], res.listaTrechos.map(function (r) { return r.fora; })); })() : "");
    h += "<p class='nota'>As cotas de fundo, as profundidades e os degraus estão na tabela a seguir.</p>";
    h += tab(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "Origem do fundo", "Chegadas e degraus"], ln.map(function (n) { return [esc(n.id), esc(n.tipo), f(n.cota, 3), f(n.cotaFundoSaida, 3), f(n.profundidade, 2), esc(n.origem), esc(n.degraus.map(function (g) { return g.trecho + ": " + f(g.altura, 2) + " m" + (g.tuboQueda ? " (tubo de queda)" : ""); }).join("; "))]; }), [2, 3, 4]);
    h += "<h2>5. Verificações</h2>";
    h += foras.length ? "<div class='cx'>" + foras.length + " trecho(s) fora do critério informado: " + foras.map(function (r) { return "<b>" + esc(r.id) + "</b> (" + esc(r.violacoes.join("; ")) + ")"; }).join("; ") + ".</div>" : "<div class='cx ok'>Nenhum trecho fora do critério informado" + (T && T.pendenciasCriterio(crit, opc).length ? " — mas há critérios PENDENTES: a verificação só vale para os informados" : "") + ".</div>";
    if (d.dim && d.dim.ok) h += "<p>Dimensionamento assistido aplicado/proposto: " + d.dim.mudancas.length + " trecho(s) com troca de diâmetro ou declividade; " + (d.dim.converge ? "critério atendido" : "critério NÃO atendido em " + d.dim.foraCriterio.join(", ")) + ".</p>";
    h += "<h2>6. Interferências</h2>";
    if (d.interf) { var q = d.interf; h += "<p>" + q.resumo.pares + " par(es) de tubos verificados; " + q.resumo.cruzamentos + " cruzamento(s); <b>" + q.resumo.conflitos + " conflito(s)</b>.</p>" + (q.todos.length ? tab(["Tipo", "Esgoto", "Outro", "Folga vertical (m)", "Afast. horizontal (m)", "Situação"], q.todos.map(function (c) { return [esc(c.tipo), esc(c.a), esc(c.b), c.vertical == null ? "—" : f(c.vertical, 3), c.horizontal == null ? "—" : f(c.horizontal, 3), c.conflito ? "CONFLITO" : "ok"]; }), [3, 4], q.todos.map(function (c) { return c.conflito; })) : "<p>Nenhum cruzamento ou proximidade encontrados.</p>"); }
    else h += "<p><span class='ph'>[auditor de interferência não executado]</span></p>";
    h += "<h2>7. Quantitativos</h2>";
    if (d.qto && arr(d.qto.itens).length) h += tab(["Chave", "Descrição", "Un", "Quantidade", "Situação"], d.qto.itens.map(function (i) { return [esc(i.chave), esc(i.descricao), esc(i.un), f(i.qtd, 2), esc(i.status || "PENDENTE")]; }), [3]) + "<p class='nota'>Código de composição só com UM candidato na base carregada; senão PENDENTE com a quantidade. O escoramento é decisão do projetista.</p>" + (arr(d.qto.avisos).length ? "<ul class='nota'>" + d.qto.avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""); else h += "<p><span class='ph'>[quantitativos não levantados]</span></p>";
    h += "<h2>8. Conferências</h2>" + conf.map(function (c) { return "<div class='cx " + (c.ok ? "ok" : "") + "'>" + esc(c.nome) + ": " + c.valor.toExponential(2) + " — " + (c.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
    h += "<div class='cx ok'>Paridade com programa externo: o cálculo foi conferido por conta à mão e por uma segunda implementação independente (tools/test-infesgoto.js). Paridade com o EPA SWMM 5.2.4 (onda cinemática, escoamento permanente, 5 casos de seção circular): velocidade e y/D iguais dentro do arredondamento do relatório do SWMM (2 casas); ver tools/test-infesgoto.js.</div>";
    h += "<h2>9. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>10. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>11. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da rede de esgoto", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var M = { VERSAO: 1, gerar: gerar };
  global.InfEsgotoMemorial = M;
  if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
