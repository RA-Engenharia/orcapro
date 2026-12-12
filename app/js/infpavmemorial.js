/* =====================================================================
 * infpavmemorial.js — MEMORIAL DO DIMENSIONAMENTO DO PAVIMENTO (INF-9, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo molde do memorial da drenagem
 * (js/infdrenmemorial.js): método, equações COM FONTE (documento, tabela e página), dados de entrada, tráfego, materiais, dimensionamento, inequações, camadas, quantitativos,
 * pendências e o que NÃO está abrangido. NÃO recalcula nada: apresenta o que veio de js/infpavtrafego.js, js/infpavflex.js, js/infpavalt.js e js/infpavaplic.js.
 *   InfPavMemorial.gerar(d, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos }
 *   d: { nome, metodo "flexivel"|"intertravado"|"permeavel", trafego (InfPavTrafego.calcularN), flex (InfPavFlex.dimensionar), alt (InfPavAlt.estruturaTipo), quadro (InfPavAplic.quadro),
 *        densidadeCBUQ, alvo (texto), secoes:[ids], entrada }
 *   opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "[valor indefinido]"; }
  function sci(v) { return fin(v) ? Number(v).toExponential(2).replace(".", ",").replace("e+", " × 10^").replace("e-", " × 10^−") : "[N indefinido]"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #5b6770;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #c9d0d6;padding:3px 6px;text-align:left;vertical-align:top}th{background:#eceff2}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}" +
      ".eq{font-family:Cambria,'Times New Roman',serif;font-size:13px;background:#f4f6f8;padding:1px 6px;border-radius:3px}.ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#c9d0d6;background:#f6f8fa}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
  }
  function tab(cab, linhas, nums, foras) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l, k) { h += "<tr" + (foras && foras[k] ? ' class="fora"' : "") + ">"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var NAO_ABRANGIDOS = [
    "Verificação mecanístico-empírica (fadiga do revestimento, deformação permanente, MeDiNa/IS-247): o método usado é o empírico do DNER (IPR-719); o MeDiNa está na biblioteca mas não foi aplicado.",
    "Pavimento rígido (placas de concreto): outro método (DNIT IPR-714), não coberto por este memorial.",
    "Dimensionamento do pavimento INTERTRAVADO e do PERMEÁVEL: a NBR 15953, a NBR 16416 e a ABCP ET-27 não estão na biblioteca da RA — só a estrutura-tipo como premissa do projetista (ver pendências).",
    "Projeto de misturas asfálticas, ensaios de CBR/expansão/granulometria, estudo de jazidas e de empréstimos: dados do projeto, informados.",
    "Estudo de tráfego em campo (contagem, pesagem, origem e destino): o N sai dos VMD, das taxas e dos fatores informados; classe de via urbana sem tabela de N na fonte lida — não há valor padrão.",
    "Drenagem do pavimento e rebaixamento do lençol (premissa do gráfico: lençol a 1,50 m ou mais do greide de regularização): verificar em projeto.",
    "Dimensionamento de acostamento (o IPR-719 diz não haver dados seguros, p. 148) e de pavimento de calçada e de ciclovia."
  ];

  function gerar(d, op) {
    op = op || {}; d = d || {};
    var ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, pend = [], metodo = d.metodo === "intertravado" || d.metodo === "permeavel" ? d.metodo : "flexivel";
    var tr = d.trafego, fx = d.flex, alt = d.alt, qd = d.quadro;
    if (metodo === "flexivel" && (!fx || !fx.camadas || !fx.camadas.length)) return { ok: false, motivo: "Sem dimensionamento flexível calculado: calcule antes de gerar o memorial." };
    if (metodo !== "flexivel" && (!alt || !alt.ok)) return { ok: false, motivo: "Sem estrutura-tipo válida (informe as espessuras das camadas)." };
    var h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial do dimensionamento do pavimento</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — dimensionamento do pavimento</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo</h2><p>Definir a estrutura do pavimento <b>" + esc(d.nome || "") + "</b> (" + esc(metodo === "flexivel" ? "flexível, método do DNER" : metodo === "intertravado" ? "intertravado — estrutura-tipo como premissa" : "permeável — estrutura-tipo como premissa") + ") e aplicá-la a: " + esc(d.alvo || "—") + ". As camadas entram na seção-tipo da via, no corredor, no sólido 3D e nas quantidades do orçamento.</p>";
    if (metodo === "flexivel") {
      h += "<h2>2. Método e fontes</h2><ul>" +
        "<li><b>Número N</b>: repetições do eixo-padrão de 8,2 tf (18 000 lb) no período de projeto. <span class='eq'>N = Σ Na (a = 1…p) ; Na = 365 · Σ(VMD<sub>i,a</sub> · FV<sub>i</sub>) · c ; FV<sub>i</sub> = Σ FC<sub>j</sub></span> — DNIT IPR-723, Manual de Estudos de Tráfego (2006), 9.5, p. 245-246 (PDF 249-250). O percentual c da faixa de projeto: Tabela 43, p. 246.</li>" +
        "<li><b>Fator de equivalência de carga</b> (USACE), P em tf — IPR-723, Tabela 42, p. 244 (PDF 248): eixo simples <span class='eq'>FC = 2,0782·10<sup>−4</sup>·P<sup>4,0175</sup> (P &lt; 8) ; 1,8320·10<sup>−6</sup>·P<sup>6,2542</sup> (P ≥ 8)</span>; tandem duplo <span class='eq'>1,5920·10<sup>−4</sup>·P<sup>3,472</sup> (P &lt; 11) ; 1,5280·10<sup>−6</sup>·P<sup>5,484</sup> (P ≥ 11)</span>; tandem triplo <span class='eq'>8,0359·10<sup>−5</sup>·P<sup>3,3549</sup> (P &lt; 18) ; 1,3229·10<sup>−7</sup>·P<sup>5,5789</sup> (P ≥ 18)</span>. AASHTO: Tabela 41, p. 244.</li>" +
        "<li><b>Crescimento</b>: ano a ano, geométrico por período (IPR-723, Tabela 46, p. 249) ou, pelo IPR-719 p. 143 (PDF 146), progressão aritmética <span class='eq'>Vm = V1·[2 + (P − 1)·t/100]/2 ; Vt = 365·P·Vm</span> ou geométrica <span class='eq'>Vt = 365·V1·[((1 + t/100)<sup>P</sup> − 1)/(t/100)]</span>, com <span class='eq'>N = Vt · FV</span>. Fator climático regional FR = 1,0 (IPR-719, p. 146, PDF 149).</li>" +
        "<li><b>Espessura total</b> em função de N e do CBR — DNIT IPR-719, Manual de Pavimentação (2006), Figura 43 e equação, p. 149 (PDF 152): <span class='eq'>H<sub>t</sub> = 77,67 · N<sup>0,0482</sup> · CBR<sup>−0,598</sup></span> (cm; espessura em termos de material com K = 1,00).</li>" +
        "<li><b>Coeficientes de equivalência estrutural K</b> — IPR-719, Tabela 31, p. 146 (PDF 149): concreto betuminoso 2,00 · pré-misturado a quente 1,70 · a frio 1,40 · penetração 1,20 · camadas granulares 1,00 · solo-cimento 1,70 / 1,40 / 1,20.</li>" +
        "<li><b>Espessura mínima do revestimento betuminoso</b> — IPR-719, Tabela 32, p. 147 (PDF 150): N ≤ 10<sup>6</sup> tratamento superficial; ≤ 5·10<sup>6</sup> 5,0 cm; ≤ 10<sup>7</sup> 7,5 cm; ≤ 5·10<sup>7</sup> 10,0 cm; acima 12,5 cm.</li>" +
        "<li><b>Camadas</b> — IPR-719, p. 148 (PDF 151), resolvidas em sequência: <span class='eq'>R·K<sub>R</sub> + B·K<sub>B</sub> ≥ H<sub>20</sub></span> ; <span class='eq'>R·K<sub>R</sub> + B·K<sub>B</sub> + h<sub>20</sub>·K<sub>S</sub> ≥ H<sub>n</sub></span> ; <span class='eq'>R·K<sub>R</sub> + B·K<sub>B</sub> + h<sub>20</sub>·K<sub>S</sub> + h<sub>n</sub>·K<sub>Ref</sub> ≥ H<sub>m</sub></span>. H<sub>m</sub>, H<sub>n</sub> e H<sub>20</sub> são as espessuras totais para o CBR do subleito, do reforço e 20 (a sub-base é sempre tratada com CBR 20, p. 147).</li>" +
        "<li><b>Materiais</b> — IPR-719, p. 142 (PDF 145): subleito expansão ≤ 2 % e CBR ≥ 2 %; reforço CBR maior que o do subleito e expansão ≤ 1 %; sub-base CBR ≥ 20 %, IG = 0, expansão ≤ 1 %; base CBR ≥ 80 % (≥ 60 % para N ≤ 5·10<sup>6</sup>), expansão ≤ 0,5 %, LL ≤ 25 % e IP ≤ 6 % (ou EA &gt; 30). <b>Espessuras</b> p. 147 (PDF 150): compactação 10 a 20 cm por camada; construtiva mínima 15 cm.</li></ul>";
      /* tráfego */
      h += "<h2>3. Tráfego — número N</h2>";
      if (tr && tr.ok) {
        if (tr.modo === "direto") h += "<p>N informado diretamente: <b>" + sci(tr.N) + "</b>. Fonte: " + ph(tr.fontes && tr.fontes[tr.fontes.length - 1], "fonte do N") + ".</p>";
        else {
          h += "<p>Período de projeto: " + f(tr.periodo, 0) + " anos · fator de equivalência: " + (tr.metodoFC === "aashto" ? "AASHTO" : "USACE") + " · crescimento: " + esc(tr.crescimento === "anual" ? "ano a ano (IPR-723)" : tr.crescimento === "aritmetica" ? "progressão aritmética (IPR-719)" : "progressão geométrica (IPR-719)") + " · FR = " + f(tr.FR, 2) + (tr.c != null ? " · c = " + f(tr.c, 0) + " %" : "") + ".</p>";
          h += tab(["Classe", "VMD no ano de abertura", "FV", "Origem do FV"], arr(tr.classes).map(function (c) { return [esc(c.nome), f(c.vmd, 0), f(c.fv, 4), esc(c.origem)]; }), [1, 2]);
          if (arr(tr.anos).length) { var A = tr.anos, mostrar = A.length > 8 ? [A[0], A[1], A[2], A[A.length - 2], A[A.length - 1]] : A; h += "<p class='nota'>Na por ano (primeiros e últimos; o N é o acumulado do último):</p>" + tab(["Ano", "Na", "N acumulado"], mostrar.map(function (a) { return [f(a.ano, 0), sci(a.Na), sci(a.Nacum)]; }), [1, 2]); }
          else h += "<p>Vt = " + sci(tr.Vt) + " · FV médio = " + f(tr.FVmedio, 4) + ".</p>";
          h += "<p><b>N de projeto = " + sci(tr.N) + "</b></p>";
          if (arr(tr.anos).length) h += "<p class='nota'>Observação sobre a conferência com o exemplo do IPR-723 (p. 247-250): os Na impressos na Tabela 48 do manual ficam de 6 a 14 % ACIMA do que a fórmula do próprio manual (item 9.5) dá com os mesmos dados. Isto NÃO é arredondamento: este cálculo segue a fórmula, não os números impressos na tabela.</p>";
        }
        arr(tr.fontes).forEach(function (x) { h += "<div class='nota'>" + esc(x) + "</div>"; });
        arr(tr.pendencias).forEach(function (x) { pend.push("Tráfego: " + x); });
      } else h += "<div class='cx'>N não calculado: " + esc((tr && tr.motivo) || "dados de tráfego ausentes") + ".</div>";
      /* dimensionamento */
      h += "<h2>4. Dimensionamento</h2>";
      h += tab(["Grandeza", "Valor", "Fonte"], [
        ["N de projeto", sci(fx.N), "item 3"], ["CBR do subleito (m)", f(fx.cbrSubleito, 1) + " %", "ensaio informado"],
        ["H<sub>m</sub> = 77,67·N<sup>0,0482</sup>·CBR<sup>−0,598</sup>", f(fx.H.Hm, 2) + " cm", "IPR-719, p. 149"], ["H<sub>20</sub> (CBR 20)", f(fx.H.H20, 2) + " cm", "IPR-719, p. 147 e 149"], fx.fator12 ? ["H<sub>20</sub> adotado (× 1,2, opção conservadora, N &gt; 10<sup>7</sup>)", f(fx.H.H20adotado, 2) + " cm", "DNER 1981 — NÃO CONFERIDO na biblioteca"] : ["Opção conservadora 1,2·H<sub>20</sub>", "desligada", "—"],
        fx.H.Hn != null ? ["H<sub>n</sub> (CBR do reforço " + f(fx.H.CBRn, 1) + " %)", f(fx.H.Hn, 2) + " cm", "IPR-719, p. 148-149"] : ["Reforço do subleito", "não usado", "—"],
        ["Revestimento mínimo (" + esc(fx.R.faixa) + ")", fx.R.tsd ? "tratamento superficial (espessura desprezível)" : f(fx.R.minimoCm, 1) + " cm", "IPR-719, Tabela 32, p. 147"],
        ["Revestimento adotado", fx.R.tsd ? "—" : f(fx.R.cm, 1) + " cm, K<sub>R</sub> = " + f(fx.R.K, 2) + " (" + esc(fx.R.material) + ")", "Tabela 31, p. 146"]]);
      if (fx.H.abacoHm != null) h += "<p class='nota'>Conferência com o ábaco (Figura 43, retas lidas do desenho do PDF): H<sub>m</sub> = " + f(fx.H.abacoHm, 1) + " cm e H<sub>20</sub> = " + f(fx.H.abacoH20, 1) + " cm. A equação impressa no manual fica acima do ábaco (de 2 a 18 % para N ≥ 10<sup>5</sup>): o dimensionamento usa a equação, do lado seguro.</p>";
      h += "<h3>Camadas</h3>" + tab(["Camada", "Material", "K", "Calculada (cm)", "Adotada (cm)", "Camadas de compactação"], fx.detalhe.map(function (c) { return [esc(c.nome), esc(c.material), f(c.K, 2), f(c.calculadoCm, 2), f(c.cm, 0), c.id === "rev" ? "—" : f(c.compactacao, 0)]; }), [2, 3, 4, 5]);
      h += "<h3>Inequações (IPR-719, p. 148)</h3>" + tab(["Inequação", "Primeiro membro (cm)", "Segundo membro (cm)", "Situação"], fx.inequacoes.map(function (q) { return [q.id + ": <span class='eq'>" + esc(q.texto) + "</span>", f(q.esq, 2), f(q.dir, 2), q.ok ? "atendida" : "<span class='ph'>NÃO atendida</span>"]; }), [1, 2], fx.inequacoes.map(function (q) { return !q.ok; }));
      h += "<p>Espessura total do pavimento: <b>" + f(fx.espessuraPavimentoCm, 0) + " cm</b>.</p>";
      h += "<h3>Requisitos dos materiais (IPR-719, p. 142)</h3>" + (arr(fx.verificacoes).length ? tab(["Verificação", "Situação"], fx.verificacoes.map(function (v) { return [esc(v.texto), v.ok ? "atende" : "<span class='ph'>NÃO atende</span>"]; }), null, fx.verificacoes.map(function (v) { return !v.ok; })) : "<p>Sem ensaios informados.</p>");
      arr(fx.avisos).forEach(function (x) { pend.push("Aviso do cálculo: " + x); });
      arr(fx.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    } else {
      h += "<h2>2. Método e fontes</h2><div class='cx'><b>Sem dimensionamento por norma.</b> A biblioteca de normas da RA não tem " + esc(alt.fontes && alt.fontes[0] ? alt.fontes[0] : "a norma do método") + ". As camadas abaixo são a estrutura-tipo informada como <b>premissa</b> do projetista.</div>";
      h += "<h2>3. Estrutura-tipo (premissa)</h2>" + tab(["Camada", "Material", "Espessura (cm)"], alt.camadas.map(function (c) { return [esc(c.nome), esc(c.material), f(c.espessura * 100, 1)]; }), [2]);
      h += "<p class='nota'>" + esc(alt.fonteCamadas) + "</p>";
      arr(alt.pendencias).forEach(function (x) { pend.push(x); });
    }
    /* quantitativos */
    h += "<h2>" + (metodo === "flexivel" ? "5" : "4") + ". Quantitativos por camada</h2>";
    if (qd && arr(qd.linhas).length) {
      h += tab(["Camada", "Material", "Espessura (m)", "Área (m²)", "Volume (m³)", "Massa (t)"], qd.linhas.map(function (l) { return [esc(l.nome), esc(l.material), f(l.espessura, 3), f(l.areaM2, 2), f(l.volumeM3, 2), l.betuminosa ? (l.massaT != null ? f(l.massaT, 1) : "<span class='ph'>[informar densidade]</span>") : "—"]; }), [2, 3, 4, 5]);
      h += "<p class='nota'>Volume por camada do corredor da via (largura da pista + sarjeta × comprimento, com as esquinas) — o mesmo que alimenta o orçamento. Massa de CBUQ = volume × densidade informada" + (d.densidadeCBUQ ? " (" + f(d.densidadeCBUQ, 3) + " t/m³)" : "") + ". Códigos SINAPI: só por escolha do orçamentista entre os candidatos da base carregada; nenhum código é escrito aqui.</p>";
      arr(qd.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    } else h += "<p>Sem quantidades: aplique o pavimento a uma via com corredor calculado (eixo + greide).</p>";
    h += "<h2>" + (metodo === "flexivel" ? "6" : "5") + ". Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>" + (metodo === "flexivel" ? "7" : "6") + ". O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>" + (metodo === "flexivel" ? "8" : "7") + ". Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial do dimensionamento do pavimento", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice() };
  }
  var M = { VERSAO: 1, gerar: gerar };
  global.InfPavMemorial = M; if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
