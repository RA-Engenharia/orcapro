/* =====================================================================
 * infbueiromemorial.js — MEMORIAL DO BUEIRO (INF-13, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do memorial da drenagem (js/infdrenmemorial.js).
 * Bacia, chuva, tempo de concentração, vazão, dimensionamento (controle de entrada e de saída), velocidade e dissipador, recobrimento e classe, quantitativos, pendências e o que NÃO está abrangido.
 * TODA equação sai com a fonte (documento, página impressa e, entre colchetes, a página do PDF). Dado que falta aparece como [pendente] em vermelho: nunca um número de memória.
 * NÃO é um segundo cálculo independente: apresenta o que veio dos motores e faz CONFERÊNCIAS de consistência (continuidade V·A = q; soma das parcelas da carga H; HW = max(entrada, saída); Q recalculado da bacia).
 *   InfBueiroMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { bueiro: elemento de InfBueiro.resolver (com .op), nome } ; opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var NAO_ABRANGIDOS = [
    "Edição vigente dos desenhos-tipo: os números de boca, berço e tubo (IPR-736) são os da EDIÇÃO 2018; as Emendas 3 (28/11/2024) e 4 (2025) substituíram os desenhos 6.1 a 7.79 e não estão publicadas no site do DNIT — conferir antes de assinar.",
    "Pontes e obras de arte especiais (INF-14): este memorial trata de bueiros tubulares e celulares sob a via.",
    "Tempo de recorrência por tipo de via: as fontes lidas (IPR-715, IPR-724) dão o Tr por tipo de OBRA (bueiro 10 a 20 anos), não por tipo de via; o Tr é dado de entrada do projetista, com a fonte.",
    "Limite de área do método racional: o IPR-715 não fixa um (p. 125); a escolha entre racional e hidrograma unitário triangular é do projetista e vem declarada no resultado.",
    "Carga do solo sobre o tubo (Marston-Spangler/ABTC) e a classe do tubo em função do recobrimento: a NBR 8890 dá a resistência das classes, não a carga; a classe só é indicada quando o projetista informa a carga de projeto.",
    "Remanso de jusante, canal a jusante, erosão e dissipador detalhado (HEC-14): o programa só indica a necessidade e o tipo DEB do álbum.",
    "Escoamento com sobrelevação (superfície d'água sobre a laje), galeria celular com tampa e assoreamento do bueiro.",
    "Dimensionamento estrutural das alas, da testa e da laje (armaduras do álbum) e a estabilidade do aterro sobre o bueiro.",
    "Vala escorada, esgotamento de água e talude de vala: a escavação é de paredes verticais com a folga informada, sem escoramento."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var el = d.bueiro, ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, D = dep("InfBueiroDados", "./infbueirodados.js"), Hd = dep("InfBueiroHid", "./infbueirohid.js");
    if (!el || !el.ok || !el.op) return { ok: false, motivo: "Sem bueiro resolvido para documentar." };
    var o = el.op, hi = el.hidrologia || {}, av = el.avaliacao || {}, q = el.quantitativos || {}, rc = el.recobrimento || {}, g = el._g || null, pend = [], conf = [], h;
    var secao = o.forma === "celular" ? f(o.B, 2) + " x " + f(o.H, 2) + " m" : "Ø " + f(o.dn * 100, 0) + " cm";
    arr(el.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(el.avisos).forEach(function (x) { if (pend.indexOf("Aviso: " + x) < 0) pend.push("Aviso: " + x); });
    /* conferências de consistência (não independentes) */
    if (av.ok) {
      var q1 = av.q1, A = av.forma === "celular" ? o.B * o.H : Math.PI * o.dn * o.dn / 4;
      conf.push({ nome: "Continuidade na seção plena: V = q/A (q por barril)", ok: Math.abs(av.saida.V - q1 / A) < 1e-9, valor: Math.abs(av.saida.V - q1 / A) });
      conf.push({ nome: "Controle de saída: H = carga de velocidade + entrada + atrito (soma das parcelas)", ok: Math.abs(av.saida.H - (av.saida.Hv + av.saida.He + av.saida.Hf)) < 1e-9, valor: Math.abs(av.saida.H - (av.saida.Hv + av.saida.He + av.saida.Hf)) });
      conf.push({ nome: "HW de projeto = maior entre o controle de entrada e o de saída (IPR-724, etapa IV, p. 98)", ok: Math.abs(av.HW - Math.max(av.entrada.HW, av.saida.HW)) < 1e-12, valor: Math.abs(av.HW - Math.max(av.entrada.HW, av.saida.HW)) });
    }
    if (hi.ok && !hi.manual && o.bacia && o.hid && hi.vazao && hi.vazao.i != null && /racional/.test(hi.vazao.metodo || "")) {
      var Qr = (hi.vazao.n || 1) * hi.vazao.C * hi.vazao.i * o.bacia.areaKm2 / 3.6;
      conf.push({ nome: "Recálculo do racional com i, C, A e n do resultado (mesma fórmula do motor: só detecta dado copiado errado)", ok: Math.abs(Qr - hi.Q) < 1e-9 * Math.max(1, hi.Q), valor: Math.abs(Qr - hi.Q) });
    }
    conf.forEach(function (c) { if (!c.ok) pend.push("Conferência não fecha: " + c.nome); });
    h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial do bueiro</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — bueiro sob a via</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo e dados do bueiro</h2><p>Dimensionar e verificar o bueiro <b>" + esc(el.nome) + "</b> (" + esc(o.tipo) + ", " + secao + ", " + (g ? g.n : 1) + " linha(s)) na travessia sob a via em (" + f(o.x, 2) + " ; " + f(o.z, 2) + ").</p>";
    h += tab(["Grandeza", "Valor", "Fonte / observação"], [
      ["Tipo e seção", esc(o.tipo) + " · " + secao, "Projetos-tipo do DNIT, IPR-736 (edição 2018; Emendas 3 e 4 não obtidas) · seções: IPR-724, Tabela 2"],
      ["Comprimento L (m)", f(o.L, 2), "informado"], ["Fundo de montante / jusante (m)", f(o.cotaMont, 3) + " / " + f(o.cotaJus, 3), "informado"], ["Declividade do bueiro (m/m)", f(av.S != null ? av.S : (o.cotaMont - o.cotaJus) / o.L, 4), "calculada"],
      ["Cota do greide sobre o bueiro (m)", f(o.cotaGreide, 3), o.cotaGreide != null ? "eixo e greide da via" : "<span class='ph'>[pendente]</span>"],
      ["n de Manning", f(av.nM != null ? av.nM : (o.nM != null ? o.nM : D.N_CONCRETO), 3), "concreto: IPR-724, Tabela 25 (nota), p. 90 — valor do projetista editável"],
      ["Boca de entrada (Ke)", av.ke ? esc(av.ke.rotulo) + " · Ke = " + f(av.ke.ke, 2) : "<span class='ph'>[pendente]</span>", av.ke ? esc(av.ke.fonte) : ""]]);
    /* 2 bacia */
    h += "<h2>2. Bacia de contribuição</h2>";
    if (o.bacia) {
      h += tab(["Grandeza", "Valor"], [["Área (km²)", f(o.bacia.areaKm2, 4)], ["Comprimento do talvegue principal L (km)", f(o.bacia.L_km, 3)], ["Desnível H (m)", f(o.bacia.H_m, 2)], ["Declividade média (m/m)", o.bacia.L_km > 0 ? f(o.bacia.H_m / (o.bacia.L_km * 1000), 4) : "—"],
        ["Exutório (x ; z ; cota)", o.bacia.exutorio ? f(o.bacia.exutorio[0], 1) + " ; " + f(o.bacia.exutorio[1], 1) + " ; " + f(o.bacia.exutorio[2], 2) : "—"]], [1]);
      h += "<p class='nota'>Delimitação automática sobre o terreno (js/infbueirobacia.js, reaproveitando InfSuperficie.bacia da INF-6): cada vértice do TIN escoa pela aresta de maior descida (D8) e a bacia é tudo o que escoa até o exutório; o exutório é o vértice mais baixo no raio de busca do clique no eixo. Terreno natural (superfície EXISTENTE). Antes do traçado do escoamento, as depressões e os trechos planos do TIN são resolvidos numa cópia (Priority-Flood com épsilon, Barnes et al. 2014) e cada depressão dentro da bacia é contada e avisada; bacia encostada no limite do levantamento pode estar cortada.</p>";
    } else h += "<p class='ph'>[pendente] Bacia não delimitada: clique o eixo da via no talvegue.</p>";
    /* 3 chuva */
    var ch = o.chuva, idf = ch && ch.idf;
    h += "<h2>3. Chuva de projeto</h2>" + tab(["Parâmetro", "Valor", "Fonte"], [
      ["Equação IDF i = K · Tr<sup>a</sup> / (t + b)<sup>c</sup>", idf && fin(idf.K) ? "K = " + f(idf.K, 3) + " · a = " + f(idf.a, 4) + " · b = " + f(idf.b, 2) + " · c = " + f(idf.c, 4) : "<span class='ph'>[pendente: informar a IDF]</span>", ph(idf && idf.fonte, "fonte da IDF")],
      ["Tempo de retorno Tr (anos)", ph(ch && ch.Tr, "informar o Tr"), "IPR-715, p. 19 [pdf 23]: bueiros, 10 a 20 anos; p. 20 [pdf 24]: dimensionar para 10 anos e verificar o nível a montante para 20 ou 25 anos — o Tr adotado é decisão do projetista"]]);
    /* 4 tc */
    var tc = hi.tc;
    h += "<h2>4. Tempo de concentração</h2>";
    if (tc && tc.ok) h += "<p>Fórmula adotada: <b>" + esc(tc.formula) + "</b> — <span class='eq'>" + esc(tc.eq || "valor informado") + "</span>. Fonte: " + esc(tc.fonte) + ".</p><p>t<sub>c</sub> = <b>" + f(tc.tcMin, 1) + " min</b>.</p>" + (tc.aviso ? "<p class='nota'>" + esc(tc.aviso) + "</p>" : "");
    else h += "<p class='ph'>[pendente] " + esc(arr(hi.pendencias)[0] || "tempo de concentração não calculado") + "</p>";
    h += "<p class='nota'><b>Erratas do IPR-715 aplicadas (conferidas contra a Tabela 13, p. 83, que dá as velocidades médias das 29 bacias-exemplo):</b> (1) Picking: o texto da p. 84 diz que o resultado sai em horas, mas a tabela só fecha com o resultado em MINUTOS (sem multiplicar por 60); (2) Ven Te Chow: a forma é Tc = 25,2 (L/raiz(I))^0,64, com a raiz de I (perdida na leitura do PDF). Kirpich, Corps, DNOS, Kirpich modificada, George Ribeiro e Giandotti reproduzem a tabela sem correção. Pasini e Ventura não foram implementadas (a raiz também se perdeu no PDF).</p>";
    /* 5 vazão */
    h += "<h2>5. Vazão de projeto</h2>";
    if (hi.ok && hi.manual) h += "<p>Vazão <b>informada pelo projetista</b>: Q = <b>" + f(hi.Q, 3) + " m³/s</b> (sem cálculo de bacia neste programa).</p>";
    else if (hi.ok && hi.vazao) {
      var vz = hi.vazao;
      h += "<p>Método: <b>" + esc(hi.escolha || "") + "</b>. " + esc(vz.metodo) + ". Fonte: " + esc(vz.fonte) + ".</p>";
      if (vz.i != null && vz.n != null) h += tab(["Grandeza", "Valor"], [["i (mm/h)", f(vz.i, 2)], ["C", f(vz.C, 3)], ["A (km²)", f(vz.areaKm2, 4)], ["Fator de distribuição n", f(vz.n, 4)], ["Q (m³/s)", "<b>" + f(vz.Q, 3) + "</b>"]], [1]);
      else { var dt = vz.detalhe || {}; h += tab(["Grandeza", "Valor"], [["Metodologia da chuva de projeto (IPR-715, 6.6)", esc(dt.metodo || "B")], ["Chuva de projeto total P (mm)", f(vz.P, 1)], ["Deflúvio efetivo total (mm)", f(vz.Pe, 1)], ["Duração unitária DU (min)", f(vz.DU, 1)], ["Perda mínima PM (mm/h)", f(dt.PM, 2)], ["TP (min)", f(vz.TP, 1)], ["TB (min)", f(vz.TB, 1)], ["QP (m³/s por mm)", f(vz.QP, 3)], ["Q de pico do hidrograma total (m³/s)", "<b>" + f(vz.Q, 3) + "</b>"]], [1]); h += "<p class='nota'>Fonte da chuva e rearranjo: " + esc(dt.fonte || "") + ". Reprodução das Tabelas 19 (metodologia A, 14,05 m³/s) e 20 (B, 11,07 m³/s) em tools/test-infbueirohid.js.</p>"; }
      arr(vz.avisos).forEach(function (a) { h += "<p class='nota'>" + esc(a) + "</p>"; });
    } else h += "<p class='ph'>[pendente] Vazão não determinada: " + esc(arr(hi.pendencias).join(" · ") || "informe a bacia ou a vazão") + "</p>";
    /* 6 hidráulica */
    h += "<h2>6. Dimensionamento hidráulico</h2>";
    if (av.ok) {
      h += "<h3>6.1 Controle de entrada</h3><p>Equações do FHWA HDS-5 (apêndice A) — o IPR-724 só as traz como nomogramas (p. 99-100), que têm precisão de ±10 % sobre elas (HDS-5, p. A.7): <span class='eq'>HW/D = H<sub>c</sub>/D + K·(K<sub>u</sub>Q/(A D<sup>0,5</sup>))<sup>M</sup> − 0,5 S</span> (não afogada, eq. A.1, formas 1 e 2) e <span class='eq'>HW/D = c·(K<sub>u</sub>Q/(A D<sup>0,5</sup>))² + Y − 0,5 S</span> (afogada, eq. A.3), K<sub>u</sub> = 1,811 (SI). Constantes: " + esc(av.entrada.constantes ? av.entrada.constantes.rot : "") + ". Transição entre Q/(A D<sup>0,5</sup>) = 1,93 e 2,21: interpolação linear entre as duas curvas (HDS-5 traça-a à mão).</p>" +
        tab(["Grandeza", "Valor"], [["Q por barril (m³/s)", f(av.q1, 3)], ["Q/(A·D<sup>0,5</sup>)", f(av.entrada.qad, 3)], ["Regime", esc(av.entrada.regime)], ["HW/D", f(av.entrada.HWD, 3)], ["HW de entrada (m)", f(av.entrada.HW, 3)]], [1]);
      h += "<h3>6.2 Controle de saída</h3><p><span class='eq'>H = (1 + K<sub>e</sub> + 2 g n² L / R<sup>1,33</sup>) · V²/2g</span> (eq. 2.03) e <span class='eq'>HW = H + h<sub>o</sub> − L·S</span> (eq. 2.04), h<sub>o</sub> = TW ou (d<sub>c</sub> + D)/2 (o maior). Fonte: IPR-724, p. 92-95 [pdf 96-99], “Circular nº 5 do Bureau of Public Roads”.</p>" +
        tab(["Grandeza", "Valor"], [["V na seção plena (m/s)", f(av.saida.V, 3)], ["Carga de velocidade V²/2g (m)", f(av.saida.Hv, 3)], ["Perda de entrada K<sub>e</sub>·V²/2g (m)", f(av.saida.He, 3)], ["Perda por atrito (m)", f(av.saida.Hf, 3)], ["H (m)", f(av.saida.H, 3)], ["d<sub>c</sub> (m)", f(av.saida.dc, 3)], ["h<sub>o</sub> (m)", f(av.saida.ho, 3)], ["HW de saída (m)", f(av.saida.HW, 3)]], [1]);
      h += "<h3>6.3 Resultado</h3><p>Controle de <b>" + esc(av.controle) + "</b>: HW = <b>" + f(av.HW, 3) + " m</b> (HW/D = " + f(av.HWD, 2) + "); nível d'água a montante na cota " + f(av.cotaAgua, 3) + " m.</p>";
      h += "<div class='cx " + (av.aprovado ? "ok" : "") + "'>" + av.verificacoes.map(function (v) { return (v.ok === true ? "ok — " : (v.ok === false ? "<b>NÃO ATENDE</b> — " : "<span class='ph'>[pendente]</span> ")) + esc(v.texto) + " <span class='nota'>(" + esc(v.fonte) + ")</span>"; }).join("<br>") + "</div>";
      h += "<p>Velocidade de saída: <b>" + f(av.V, 2) + " m/s</b> (IPR-724, etapa VI, p. 98 [pdf 102]). " + (av.dissipador ? "<b>Acima de " + D.V_MAX_CONCRETO + " m/s: dissipador de energia necessário.</b> " + (av.deb ? "Projeto-tipo indicado no álbum: " + esc(av.deb) + " (IPR-736)." : "") : "Abaixo do limite de erosão do concreto de " + D.V_MAX_CONCRETO + " m/s (IPR-724, Tabela 25, p. 90); sem dissipador pelo critério de velocidade.") + "</p>";
    } else h += "<p class='ph'>[pendente] Verificação hidráulica não executada: " + esc(arr(av.pendencias).join(" · ") || av.motivo || "faltam dados") + "</p>";
    /* 7 recobrimento e classe */
    h += "<h2>7. Recobrimento e classe do tubo</h2>";
    if (rc.ok) h += tab(["Grandeza", "Valor"], [["Topo externo mais alto do tubo (m)", f(rc.topoExterno, 3)], ["Recobrimento sob o greide (m)", f(rc.recobrimento, 2)], ["Altura de aterro MÁXIMA sobre o tubo (m): greide − topo externo mais baixo", f(rc.aterroMax, 2)], ["Recobrimento mínimo informado (m)", f(rc.minimo, 2)], ["Atende", rc.ok2 == null ? "<span class='ph'>[pendente]</span>" : (rc.ok2 ? "sim" : "<b>NÃO</b>")],
      ["Classe CA do desenho 6.2 (2018) pelo aterro máximo — NÃO CONFERIDO: faixas da edição 2018, superadas pela Emenda 3 (não obtida)", rc.classeCA && rc.classeCA.classe ? esc(rc.classeCA.classe) + " (referência, confirmar no IPR-736 vigente)" : esc(rc.classeCA ? rc.classeCA.motivo : "—")]], [1]);
    else h += "<p class='ph'>[pendente] " + esc(rc.motivo || "recobrimento não calculado") + "</p>";
    if (el.classeNBR8890) { var cn = el.classeNBR8890; h += "<p>Classe pela NBR 8890:2020 (Tabela A.5, só os valores de resistência; exemplar não licenciado à RA, valores NÃO conferidos contra a norma original): " + (cn.classe ? "<b>" + esc(cn.classe) + "</b> (força de fissura " + f(cn.forcaFissura, 0) + " kN/m)" : "<span class='ph'>[pendente] " + esc(cn.motivo || "") + "</span>") + "</p>"; }
    /* 8 quantitativos */
    h += "<h2>8. Quantitativos</h2>" + tab(["Item", "Quantidade", "Fonte"], [
      ["Tubo / galeria (m)", f(q.tubo_m, 2), "L x nº de linhas"], ["Concreto das 2 bocas (m³)", f(q.concretoBocas, 3), esc(q.fonteBocas || "")], ["Fôrma das 2 bocas (m²)", f(q.formaBocas, 2), esc(q.fonteBocas || "")], ["Concreto do berço (m³)", f(q.berco, 3), esc(q.fonteBerco || "")],
      ["Escavação da vala (m³)", f(q.escavacao, 2), "por estações de 1 m com o terreno; vala " + f(q.larguraVala, 2) + " m"], ["Reaterro (m³)", f(q.reaterro, 2), "escavação − volume do tubo externo − berço"]], [1]);
    h += "<p class='nota'>Códigos SINAPI nunca são escolhidos automaticamente: cada linha vai ao orçamento como PENDENTE, com os candidatos da base carregada.</p>";
    /* conferências */
    h += "<h2>9. Conferências</h2>" + (conf.length ? conf.map(function (c) { return "<div class='cx " + (c.ok ? "ok" : "") + "'>" + esc(c.nome) + ": " + c.valor.toExponential(2) + " — " + (c.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("") : "<p>Sem conferências (faltam dados de cálculo).</p>");
    h += "<div class='cx ok'>Paridade com exemplos resolvidos das fontes (tools/test-infbueirohid.js): método racional do IPR-715, p. 126-127 (12,31 m³/s e 107,9 m³/s) e controle de entrada contra o exemplo DG 1.3 do HDS-5 (tubo de 54&quot;, 5,663 m³/s, boca com ponta ranhurada: 7,92 ft calculado x 7,9 ft no HY-8 e 8,0 ft no nomograma).</div>";
    h += "<h2>10. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>11. Fontes</h2><ul>" + Object.keys(D.FONTES).map(function (k) { var s = D.FONTES[k]; return "<li>" + esc(s.doc) + (s.obs ? " — " + esc(s.obs) : "") + "</li>"; }).join("") + "</ul>";
    h += "<h2>12. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>13. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial do bueiro", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var M = { VERSAO: 1, gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS };
  global.InfBueiroMemorial = M; if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
