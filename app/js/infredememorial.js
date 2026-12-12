/* =====================================================================
 * infredememorial.js — MEMORIAL DA REDE DE AGUA (INF-8, NativBIM Infra). Motor PURO, ES5, Node-testavel; mesmo formato do js/infaguamemorial.js e do js/infterramemorial.js:
 * metodo, formulas, premissas, criterios com fonte ou PENDENCIA, resultados, paridade com o EPANET, pendencias e o que nao esta abrangido. NAO recalcula: apresenta o que veio do motor
 * e CONFERE a continuidade (a soma das demandas e das vazoes das fontes fecha).
 *   InfRedeMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { nome, modelo, sim (InfRede.simular), criterio {pMin,pMax,velMax,velMin,diamMin,fonte}, dim (InfRedeDim.dimensionar, opcional), qto (InfRedeQto, opcional), prof, folga }
 *   opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * Faltou dado -> [PLACEHOLDER] em vermelho. Teste: node tools/test-infredememorial.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return fin(Number(v)) && v !== null && v !== "" ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "[valor indefinido]"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function TB() { return global.InfRedeTabelas || (typeof require === "function" ? require("./infredetabelas.js") : null); }
  function PP() { return global.InfRedePranchas || (typeof require === "function" ? require("./infredepranchas.js") : null); }

  /* PARIDADE REGISTRADA: numeros medidos por tools/test-infrede.js contra o EPANET 2.2 (epanet-js 0.9.0). O proprio teste confere que o medido NAO passa destes limites. */
  var PARIDADE = { data: "04/12/2026", engine: "EPANET 2.2.0 (epanet-js 0.9.0, MIT)", tolCarga: 0.01, tolVazaoRel: 0.001, tolVazaoAbs: 0.01,
    redes: [{ nome: "Net1 (exemplo do EPANET)", carga: 2e-4, vazao: 1e-3 }, { nome: "Net2 (exemplo do EPANET)", carga: 1e-4, vazao: 1e-3 }, { nome: "Net3 (exemplo do EPANET)", carga: 2e-4, vazao: 5e-3 }, { nome: "Loteamento sintetico (tanque, bomba, redutora, padrao de 24 h) Hazen-Williams", carga: 2e-3, vazao: 2e-3 }, { nome: "Loteamento sintetico Darcy-Weisbach", carga: 2e-3, vazao: 2e-3 }] };

  var NAO_ABRANGIDOS = [
    "Regras (RULES) do EPANET, valvulas PSV, PBV, FCV e GPV, curva de volume do tanque, demanda dependente da pressao, emissores, bombas por potencia constante e de velocidade variavel por padrao.",
    "Qualidade da agua (cloro residual, idade da agua, rastreio de fonte), energia e custo de bombeamento, golpe de ariete e transitorios.",
    "Dimensionamento de reservatorio (volume), adutora, elevatoria, hidrantes e descargas: ficam para as proximas etapas da fase.",
    "Calibracao com medicoes de campo (vazao e pressao medidas): o resultado e um cenario de projeto, nao uma previsao calibrada.",
    "A escolha do material e da classe de pressao do tubo, e a verificacao de pressao de servico contra a classe: e decisao do projetista com o catalogo do fabricante.",
    "Verificacoes de norma (NBR 12218, NBR 12211 e correlatas): os criterios entram como DADOS informados, com fonte; a norma nao esta na biblioteca de normas da RA."
  ];
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #1b6ca8;padding-bottom:2px}h3{font-size:13px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eaf2f8}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 10px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b3cfe3;background:#f0f6fb}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}.eq{font-family:Cambria,'Times New Roman',serif;margin:2px 0 2px 14px}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }

  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, m = d.modelo, sim = d.sim, crit = d.criterio || {}, pend = [], conf = [], T = TB(), P = PP();
    if (!m || !sim || !sim.ok || !arr(sim.passos).length) return { ok: false, motivo: "Sem resultado de calculo da rede para documentar." };
    var R = P ? P.resumo(m, sim, crit) : { no: {}, tr: {} }, nos = arr(m.nos), tr = arr(m.trechos), o = m.opcoes || {};
    /* conferencia: continuidade em todos os instantes */
    var piorC = 0; sim.passos.forEach(function (p) { var s = 0; p.demanda.forEach(function (v, i) { s += (m.nos[i] && m.nos[i].tipo !== "juncao") ? -v : v; }); if (Math.abs(s) > piorC) piorC = Math.abs(s); }); /* juncao: consumo (+); fonte/tanque: vazao que SAI do no, descontada. Residuo em L/s */
    conf.push({ nome: "Continuidade (consumos - vazao das fontes = 0)", ok: piorC < 0.01, valor: piorC });
    if (!(piorC < 0.01)) pend.push("A continuidade nao fecha em todos os instantes (residuo maximo " + piorC.toExponential(2) + " L/s): nao use o resultado antes de achar a causa.");
    var naoConv = sim.passos.filter(function (p) { return !p.convergiu; }).length;
    conf.push({ nome: "Convergencia do metodo em todos os instantes", ok: naoConv === 0, valor: naoConv });
    if (naoConv) pend.push(naoConv + " instante(s) sem convergencia: ver avisos do calculo.");
    if (T) T.pendenciasCriterio(crit).forEach(function (x) { pend.push(x); });
    var semMat = tr.filter(function (t) { return t.tipo === "tubo" && !t.material; }).length; if (semMat) pend.push(semMat + " trecho(s) sem material informado: rugosidade e quantitativo sem material.");
    if (!fin(Number(d.prof))) pend.push("Profundidade de assentamento nao informada: vala nao quantificada.");
    arr(sim.avisos).forEach(function (a) { pend.push("Aviso do calculo: " + a); });
    var rugSemFonte = tr.some(function (t) { return t.tipo === "tubo" && t.material && !t.rugFonte; });
    if (rugSemFonte) pend.push("Rugosidade de projeto de cada material: confirmar o valor adotado (a tabela do EPANET e para tubo NOVO) e registrar a fonte.");

    var nJ = nos.filter(function (n) { return !n.tipo || n.tipo === "juncao"; }).length, nR = nos.filter(function (n) { return n.tipo === "reservatorio"; }).length, nTk = nos.filter(function (n) { return n.tipo === "tanque"; }).length;
    var tubos = tr.filter(function (t) { return t.tipo === "tubo"; }), Ltot = tubos.reduce(function (s, t) { return s + (Number(t.comp) || 0); }, 0), dnTab = {};
    tubos.forEach(function (t) { var k = Math.round(t.diam) + "|" + (t.material || "—"); dnTab[k] = (dnTab[k] || 0) + (Number(t.comp) || 0); });
    var pmnG = Infinity, pmxG = -Infinity, pmnId = "", pmxId = "", vmxG = 0, vmxId = "", nForaN = 0, nForaT = 0;
    Object.keys(R.no).forEach(function (id) { var r = R.no[id], t = nos[r.idx]; if (t.tipo && t.tipo !== "juncao") return; if (r.pMin != null && r.pMin < pmnG) { pmnG = r.pMin; pmnId = id; } if (r.pMax != null && r.pMax > pmxG) { pmxG = r.pMax; pmxId = id; } if (r.fora) nForaN++; });
    Object.keys(R.tr).forEach(function (id) { var r = R.tr[id]; if (tr[r.idx].tipo === "tubo" && r.v > vmxG) { vmxG = r.v; vmxId = id; } if (r.fora) nForaT++; });
    var dur = Number(o.duracao) || 0, formula = o.formula === "DW" ? "DW" : "HW";

    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da rede de agua</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — rede de distribuição de água</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo</h2><p>Calcular as vazões nos trechos e as pressões nos nós da rede de distribuição <b>" + esc(d.nome || m.nome || "") + "</b> (" + nJ + " nós, " + nR + " reservatório(s), " + nTk + " tanque(s), " + tubos.length + " tubos, " + fm1(tr.length - tubos.length) + " bomba(s)/válvula(s), " + f(Ltot, 0) + " m de tubo) " + (dur > 0 ? "em período estendido de " + f(dur, 0) + " h" : "em regime permanente") + ", e verificar nós e trechos contra o critério de projeto informado.</p>";
    h += "<h2>2. Método</h2><ul>" +
      "<li><b>Equações da rede.</b> Continuidade em cada nó (soma das vazões que entram − soma das que saem = demanda) e conservação de energia em cada trecho (diferença de carga entre os nós = perda de carga do trecho). Resolvidas pelo <b>Método do Gradiente Global</b> (Todini e Pilati, 1988), o mesmo algoritmo do EPANET: a cada iteração, um sistema linear simétrico para as cargas dos nós, <span class='eq'>A·H = F, A<sub>ii</sub> = ΣP<sub>k</sub>, A<sub>ij</sub> = −P<sub>k</sub>, P<sub>k</sub> = 1/g<sub>k</sub>, g<sub>k</sub> = dh<sub>k</sub>/dQ</span>, e a atualização das vazões <span class='eq'>Q<sub>k</sub> ← Q<sub>k</sub> − Y<sub>k</sub> + P<sub>k</sub>(H<sub>a</sub> − H<sub>b</sub>), Y<sub>k</sub> = h<sub>k</sub>/g<sub>k</sub></span>, que conserva a massa em cada nó. Convergência quando Σ|ΔQ|/Σ|Q| &lt; 10<sup>−9</sup>. Rossman et al., <i>EPANET 2.2 Users Manual</i>, EPA/600/R-20/133 (2020), cap. 12, eqs. 12.5 a 12.12, p. 116 da tradução oficial em espanhol.</li>" +
      (formula === "HW" ? "<li><b>Perda de carga — Hazen-Williams</b> (SI): <span class='eq'>h = 10,66683 · L · Q<sup>1,852</sup> / (C<sup>1,852</sup> · d<sup>4,871</sup>)</span>, com L, d em m, Q em m³/s. A constante vem de 4,727 (pés e cfs; EPANET 2.2, tab. 3.1, p. 19) convertida para o SI.</li>" :
        "<li><b>Perda de carga — Darcy-Weisbach</b> (SI): <span class='eq'>h = f · 8 L Q² / (π² g d⁵)</span>; f = 64/Re (Re &lt; 2000), Swamee-Jain f = 0,25/[log<sub>10</sub>(ε/(3,7d) + 5,74/Re<sup>0,9</sup>)]² (Re &gt; 4000) e interpolação cúbica de Dunlop entre os dois (EPANET 2.2, cap. 12, p. 118-119); g = " + f(o.g || 9.80665, 5) + " m/s²; viscosidade cinemática " + f((o.viscosidade || 1.004e-6) * 1e6, 4) + "×10⁻⁶ m²/s.</li>") +
      "<li><b>Perdas localizadas:</b> <span class='eq'>h = K·v²/(2g) = 8K·Q²/(π² g d⁴)</span> (EPANET 2.2, cap. 3, p. 20 e eq. 12.19, p. 120), com K informado por trecho.</li>" +
      "<li><b>Bombas:</b> curva H×Q de 1 ponto (H<sub>0</sub> = 1,33334·H<sub>d</sub> e vazão máxima 2·Q<sub>d</sub>), de 3 pontos (H = H<sub>0</sub> − r·Q<sup>n</sup>) ou de vários pontos (linear por partes) — EPANET 2.2, cap. 3, p. 23. Bomba sem carga para vencer o desnível fecha (retenção da própria bomba).</li>" +
      "<li><b>Válvula redutora de pressão:</b> mantém a pressão de jusante no ajuste enquanto a de montante for maior; abre se a montante cair abaixo do ajuste; fecha com fluxo reverso. <b>Retenção:</b> o trecho marcado fecha com fluxo reverso.</li>" +
      "<li><b>Período estendido:</b> passo hidráulico, padrões de consumo, tanques cilíndricos de nível variável (volume atualizado a cada passo; o passo encurta para cair exatamente no tanque cheio/vazio e nos controles por nível), controles simples por nível/pressão, por tempo e por hora do dia.</li></ul>";
    h += "<h2>3. Dados de entrada</h2><h3>Critério de projeto (informado pelo projetista)</h3>" + tab(["Parâmetro", "Valor", "Situação"], [
      ["Pressão dinâmica mínima (mca)", ph(crit.pMin, "informar"), crit.pMin != null && crit.pMin !== "" ? "informado" : "PENDENTE"], ["Pressão estática máxima (mca) — nível máximo do reservatório menos a cota do nó, sem demanda (NBR 12218:2017 5.3.1)", ph(crit.pMax, "informar"), crit.pMax != null && crit.pMax !== "" ? "informado" : "PENDENTE"],
      ["Perda de carga unitária máxima (m/km), em cada trecho (NBR 12218:2017 5.6.4)", ph(crit.jMax, "informar"), crit.jMax != null && crit.jMax !== "" ? "informado" : "PENDENTE"], ["Velocidade máxima (m/s), opcional", ph(crit.velMax, "não informado"), crit.velMax != null && crit.velMax !== "" ? "informado" : "opcional"], ["K3 (verificação da pressão máxima noturna, 5.2.6), opcional", ph(crit.k3, "não informado"), crit.k3 != null && crit.k3 !== "" ? "informado" : "opcional"], ["Velocidade mínima (m/s)", ph(crit.velMin, "informar"), crit.velMin != null && crit.velMin !== "" ? "informado" : "PENDENTE"],
      ["Diâmetro mínimo (mm)", ph(crit.diamMin, "informar"), crit.diamMin != null && crit.diamMin !== "" ? "informado" : "PENDENTE"], ["Fonte dos critérios", ph(crit.fonte, "fonte: norma, edição e item, ou concessionária"), crit.fonte ? "informada" : "PENDENTE"]], null);
    h += "<p class='nota'>Critério sem preset: informar o critério (NBR 12218 / concessionária) com a fonte. Os valores acima são os informados pelo projetista (o botão de preset NBR 12218:2017 só os preenche quando acionado; todos seguem editáveis). A pressão máxima é verificada contra a pressão ESTÁTICA (nível máximo do reservatório menos a cota do nó, sem demanda; 5.3.1)" + (crit.k3 != null && crit.k3 !== "" ? " e contra o cenário noturno com K3 (5.2.6)" : "") + "; quando a estática não pode ser calculada neste modelo, o limite vale como pressão máxima de serviço. Valores da NBR 12218:2017 conferidos no texto da norma (exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar).</p>";
    h += "<h3>Tubos por diâmetro e material</h3>" + tab(["DN (mm)", "Material", "Comprimento (m)"], Object.keys(dnTab).sort(function (a, b) { return parseFloat(a) - parseFloat(b); }).map(function (k) { var p = k.split("|"); return [p[0], esc(p[1]), f(dnTab[k], 1)]; }), [0, 2]);
    h += "<h3>Rugosidade</h3><p>" + (formula === "HW" ? "Coeficiente C de Hazen-Williams" : "Rugosidade absoluta ε (mm)") + " informado por trecho. Faixas de referência para tubo NOVO (EPANET 2.2, tab. 3.2, p. 20): " + (T ? T.MATERIAIS.map(function (x) { return esc(x.nome) + " " + (formula === "HW" ? x.hwMin + (x.hwMax !== x.hwMin ? "–" + x.hwMax : "") : (x.dwMin == null ? "sem valor" : f(x.dwMin, 4) + (x.dwMax !== x.dwMin ? "–" + f(x.dwMax, 3) : "") + " mm")); }).join("; ") : "") + ". A rugosidade piora com a idade: o valor de projeto é do projetista.</p>";
    h += "<h3>Demandas e padrão de consumo</h3><p>Demanda total de base nos nós: <b>" + f(nos.reduce(function (s, n) { return s + (Number(n.demanda) || 0); }, 0), 3) + " L/s</b>. Padrões: " + (arr(m.padroes).length ? arr(m.padroes).map(function (p) { return esc(p.id) + " (" + arr(p.mult).length + " valores)"; }).join("; ") : "nenhum (demanda constante)") + ". Multiplicador global " + f(o.multDemanda == null ? 1 : o.multDemanda, 2) + ". " +
      "Os coeficientes do dia e da hora de maior consumo e o consumo per capita, quando usados para chegar às demandas, são ENTRADAS do projetista (Q = P·q·K1·K2/86400).</p>";
    h += "<h2>4. Resultados</h2>" + tab(["Grandeza", "Valor"], [
      ["Instantes calculados", String(sim.passos.length) + (dur > 0 ? " (período de " + f(dur, 0) + " h)" : "")],
      ["Menor pressão (nó " + esc(pmnId) + ")", isFinite(pmnG) ? f(pmnG, 2) + " mca" : "—"], ["Maior pressão (nó " + esc(pmxId) + ")", isFinite(pmxG) ? f(pmxG, 2) + " mca" : "—"],
      ["Maior velocidade (trecho " + esc(vmxId) + ")", f(vmxG, 2) + " m/s"], ["Nós fora do critério informado", String(nForaN)], ["Trechos fora do critério informado", String(nForaT)]], null);
    h += "<div class='cx " + (conf[0].ok ? "ok" : "") + "'>Conferência da continuidade: resíduo máximo " + conf[0].valor.toExponential(2) + " L/s (limite 1,0e-2, o mesmo piso da paridade; o motor admite 1e-6 m³/s por trecho fechado) — " + (conf[0].ok ? "fecha." : "NÃO FECHA.") + "</div>";
    var forasN = Object.keys(R.no).filter(function (id) { return R.no[id].fora; }), forasT = Object.keys(R.tr).filter(function (id) { return R.tr[id].fora; });
    if (forasN.length || forasT.length) h += "<h3>Fora do critério</h3>" + tab(["Elemento", "Valor", "Critério"], forasN.map(function (id) { var r = R.no[id]; return ["Nó " + esc(id), f(r.pMin, 2) + " a " + f(r.pMax, 2) + " mca", "pressão mín. " + esc(crit.pMin == null ? "—" : crit.pMin) + " / estática máx. " + esc(crit.pMax == null ? "—" : crit.pMax) + " mca"]; })
      .concat(forasT.map(function (id) { var r = R.tr[id]; return ["Trecho " + esc(id), f(r.v, 2) + " m/s; " + f(r.j, 2) + " m/km", (crit.jMax != null && crit.jMax !== "" ? "perda unitária máx. " + esc(crit.jMax) + " m/km" : "") + (crit.velMax != null && crit.velMax !== "" ? " velocidade máx. " + esc(crit.velMax) + " m/s" : "")]; })), null);
    h += "<h3>Pressões por nó (envelope do período)</h3>" + tab(["Nó", "Cota (m)", "Demanda base (L/s)", "P mín. (mca)", "P máx. (mca)"], nos.filter(function (n) { return !n.tipo || n.tipo === "juncao"; }).slice(0, 400).map(function (n) { var r = R.no[n.id]; return [esc(n.id), f(n.cota, 2), f(n.demanda, 3), r && r.pMin != null ? f(r.pMin, 2) : "—", r && r.pMax != null ? f(r.pMax, 2) : "—"]; }), [1, 2, 3, 4]);
    if (d.dim && d.dim.ok) { h += "<h2>5. Dimensionamento assistido</h2><p>A ferramenta SUGERE diâmetros por iteração a partir do critério informado; nada é aplicado sem a decisão do projetista. " + (d.dim.mudancas.length ? "Mudanças propostas:" : "Nenhuma mudança proposta.") + "</p>" +
      (d.dim.mudancas.length ? tab(["Trecho", "De (mm)", "Para (mm)", "Motivo"], d.dim.mudancas.map(function (x) { return [esc(x.trecho), f(x.de, 0), f(x.para, 0), esc(x.motivos.join("; "))]; }), [1, 2]) : "") +
      "<p class='nota'>Série de diâmetros usada: " + esc(d.dim.fonteSerie || "") + ".</p>"; }
    if (d.qto && arr(d.qto.itens).length) { h += "<h2>6. Quantitativos</h2>" + tab(["Chave", "Descrição", "Un", "Quantidade", "Situação"], d.qto.itens.map(function (it) { return [esc(it.chave), esc(it.descricao), esc(it.un), f(it.qtd, 2), esc(it.status || "PENDENTE") + (it.codigo ? " " + esc(it.codigo) : "")]; }), [3]) +
      "<p class='nota'>Cada chave é estável; o código da base só é sugerido quando há UM candidato na base carregada; com zero ou vários, a linha fica PENDENTE com a quantidade. Vala: largura × profundidade informadas; volume pela integral da profundidade ao longo do trecho sobre o terreno.</p>" + (arr(d.qto.avisos).length ? "<ul class='nota'>" + d.qto.avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""); }
    h += "<h2>7. Premissas</h2><ul><li>Rede em regime permanente em cada instante; água a temperatura constante; tubos cheios.</li><li>As cotas dos nós são as do terreno" + (d.terreno ? " lidas da superfície do projeto" : " informadas") + "; a pressão é a carga hidráulica menos a cota.</li><li>Comprimento do trecho = comprimento 3D informado.</li><li>Demanda concentrada nos nós; sem perdas físicas.</li></ul>";
    h += "<h2>8. Verificação do motor — paridade com o EPANET</h2><p>As mesmas redes foram calculadas no <b>" + esc(PARIDADE.engine) + "</b> (o programa da EPA, rodando dentro do teste <code>node tools/test-infrede.js</code>) e no motor deste programa, nó a nó e trecho a trecho, em todos os instantes de cálculo (passos de período estendido, tanque e controle). Tolerância declarada: carga " + f(PARIDADE.tolCarga, 3) + " m; vazão " + f(PARIDADE.tolVazaoRel * 100, 1) + " % (piso " + f(PARIDADE.tolVazaoAbs, 2) + " L/s). O EPANET roda com precisão 10<sup>−5</sup>; este motor converge até 10<sup>−9</sup>. Desvios máximos medidos (" + PARIDADE.data + "):</p>" +
      tab(["Rede", "Carga (m)", "Vazão (L/s)"], PARIDADE.redes.map(function (x) { return [esc(x.nome), "≤ " + x.carga.toExponential(0).replace(".", ","), "≤ " + x.vazao.toExponential(0).replace(".", ",")]; }), [1, 2]) +
      "<p>Controle negativo: trocar a rugosidade de um trecho, a demanda de um nó ou o diâmetro de um trecho FAZ o teste reprovar (desvios de 0,1 m a 12 m). O arquivo .inp lido e reescrito volta idêntico. Em Darcy-Weisbach o EPANET usa g = 32,2 pés/s² (9,81456 m/s²) e este motor usa g = 9,80665 m/s² por padrão: a paridade em D-W foi medida com o g do EPANET.</p>";
    h += "<h2>9. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (p) { return "<li class='ph'>" + esc(p) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
    h += "<h2>10. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>";
    h += "<h2>11. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "responsável técnico"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da rede de água", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  function fm1(v) { return String(v); }
  var API = { gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS, PARIDADE: PARIDADE };
  global.InfRedeMemorial = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
