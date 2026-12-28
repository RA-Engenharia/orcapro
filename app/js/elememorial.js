/* =====================================================================
 * elememorial.js — MEMORIAL DE CÁLCULO E DESCRITIVO da instalação elétrica de baixa tensão (Elétrica v2, lote L5, 06/11/2026).
 * Motor PURO, ES5, sem DOM, Node-testável. Molde: js/hidmemorial.js (capa, seções numeradas, termo do RT).
 *
 *   EleMemorial.gerar(analise, opcoes) → { ok, titulo, secoes: [{ id, titulo, itens[], blocos[] }], html, texto, pendencias[], situacao, indefinidos }
 *       analise = EleCircuitos.analisar(...)  (a MESMA que alimenta as pranchas — um cálculo, um número)
 *       opcoes  = { obra, proprietario, contratante, local, empresa (texto ou objeto { nome, cnpj }), responsavel, tituloProfissional,
 *                   registro (CREA/CAU), revisao, data, numero, logo (data URL), esquemaAterramento, estado (para ler a Origem do ponto),
 *                   materiais (linhas já calculadas por ElePlanilhas.materiais), servicos / qto / avaliarFam (para a lista de materiais) }
 *   EleMemorial.pendencias(analise, opcoes) → [{ nivel: "vermelho" | "amarelo", texto, secao }]
 *   ElePranchas.memorial (js/elepranchas.js) delega a este módulo.
 *
 * SEÇÕES: 1 Identificação · 2 Normas e referências (com a ressalva e o nível de cada fonte) · 3 Fornecimento e padrão de entrada ·
 * 4 Levantamento de cargas por ambiente (a conta aparece: "12 m² → 100 + 60 = 160 VA") · 5 Divisão de circuitos · 6 Demanda (conta
 * passo a passo) · 7 Dimensionamento por circuito (tabelas + memória de cálculo explícita) · 8 Eletrodutos · 9 Quadro · 10 Aterramento
 * e equipotencialização · 11 NR-10 10.4.9 a–f · 12 Lista de materiais (resumo) · 13 Pendências e itens sem fonte · 14 Termo do RT.
 *
 * ⚠ NENHUM VALOR DE NORMA AQUI. Todo número vem do cálculo (analise), de js/eletabelas.js (com item e fonte) ou de js/eleregras.js
 *   (com item e nível). As fórmulas são o ENUNCIADO do cálculo; os coeficientes entram pelas tabelas. test-ele-memorial varre este arquivo.
 * ⚠ A CAPA NUNCA DIZ "ATENDE" COM PENDÊNCIA. A NBR 5410:2004 é cópia não licenciada, sem a Errata 1/2008: a ressalva sai em toda emissão.
 * Teste: node tools/test-ele-memorial.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function RG() { return dep("EleRegras", "./eleregras.js"); }
  function PL() { return dep("ElePlanilhas", "./eleplanilhas.js"); }
  function EPr() { return dep("ElePranchas", "./elepranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { if (!fin(v)) return "-"; c = c == null ? 2 : c; var k = Math.pow(10, c), s = (Math.round(v * k) / k).toFixed(c).replace(".", ","); var pb = s.split(","); pb[0] = pb[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return pb.join(",");   /* B1 (revisão): o separador de milhar só na parte inteira */ }
  function sec(S) { return fin(S) ? String(S).replace(".", ",") : "-"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function listaPt(l) { l = arr(l); return l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l[l.length - 1] : (l[0] || ""); }
  var RE_INDEF = /\b(undefined|NaN|null|Infinity)\b/;

  /* ------------------------------------------------------------------ REFERÊNCIAS (citação + situação + nível; sem valor de norma) */
  /* nível: N norma lida (cópia não licenciada) · A fonte primária lida · C critério RA · X sem fonte lida. As situações abaixo vêm de
     docs/eletrica/PADRAO-PRANCHA-ELETRICA.md e docs/eletrica/pesquisa/ (CIRCUITOS-QUADRO.md §8 e RESUMO.md). */
  function referencias() {
    var T = TB(), N = T.NORMA, Cm = T.CEMIG;
    return [
      ["ABNT NBR 5410:2004 — Instalações elétricas de baixa tensão", "dimensionamento, divisão de circuitos, proteções, quadro (itens citados um a um)",
        "edição original (" + N.edicaoLida + "); vigente: " + N.vigente + ". Valor usado com o item", "N"],
      ["ABNT NBR 5444:1989 — Símbolos gráficos para instalações elétricas prediais", "simbologia das pranchas",
        "CANCELADA em 11/2014, sem norma substituta (a ABNT remete à IEC 60617, não lida). Os símbolos são os de uso corrente e TODOS levam texto", "X"],
      [Cm.fonte, "tipo de fornecimento, padrão de entrada e cálculo da demanda (" + Cm.demanda.item + ")",
        "PDF público da CEMIG, fonte primária lida: Tabelas 1, 2, 3, 10, 12 e 13 e os itens 4.5.1 e 8.2.3. NÃO lidos: capítulo 7 (caixa de medição, poste, afastamentos), Tabelas 4, 5, 14, 15 e 18 a 20", "A"],
      ["NR-10 — Segurança em instalações e serviços em eletricidade (texto de 2026, Portaria MTE 737/2026)", "itens do memorial (10.4.9 a–f) e responsabilidade do projeto (10.4.8)",
        "fonte primária lida; vigência do texto atual: 01/06/2027. Prontuário das instalações elétricas e demais capítulos: não lidos", "A"],
      ["ABNT NBR 9050:2020 — Acessibilidade", "altura do interruptor (4.6.9)", "fonte primária lida", "A"],
      [T.FONTES.SINAPI, "códigos de composição na lista de materiais", "base pública lida; item sem composição sai \"pendente\" ou \"provisório — cotar\"", "A"],
      ["Fabricantes: " + [T.FONTES.SIL, T.FONTES.PLASTUBOS, T.FONTES.LAPP].join("; "), "diâmetro do cabo, DN do eletroduto pelo número de condutores, resistência do condutor", "catálogos públicos lidos na imagem", "A"],
      ["Critério RA", "limites por circuito, posição do quadro, comprimento provisório do alimentador, esquema de aterramento adotado", "decisão de projeto, editável, a validar com o RT", "C"]
    ];
  }

  /* ------------------------------------------------------------------ O QUE O RT PRECISA CONFERIR (texto fixo, sem número de norma) */
  var NR10 = [
    ["a", "proteção contra choques elétricos e queimaduras", "10.4.9 a)"],
    ["b", "identificação dos circuitos elétricos", "10.4.9 b)"],
    ["c", "restrições e impedimentos de acesso", "10.4.9 c)"],
    ["d", "influências externas", "10.4.9 d)"],
    ["e", "princípio funcional dos dispositivos de proteção", "10.4.9 e)"],
    ["f", "compatibilidade dos dispositivos de proteção com a instalação", "10.4.9 f)"]
  ];

  /* ------------------------------------------------------------------ BLOCOS */
  function Sec(id, titulo) { this.id = id; this.titulo = titulo; this.blocos = []; }
  Sec.prototype.p = function (t) { this.blocos.push({ t: "p", x: t }); return this; };
  Sec.prototype.li = function (t) { this.blocos.push({ t: "li", x: t }); return this; };
  Sec.prototype.alerta = function (t) { this.blocos.push({ t: "alerta", x: t }); return this; };
  Sec.prototype.sub = function (t) { this.blocos.push({ t: "sub", x: t }); return this; };
  Sec.prototype.tab = function (titulo, cab, linhas, alin) { this.blocos.push({ t: "tab", titulo: titulo, cab: cab, linhas: linhas, alin: alin || [] }); return this; };
  Sec.prototype.calc = function (titulo, linhas) { this.blocos.push({ t: "calc", titulo: titulo, linhas: linhas }); return this; };
  function itensDe(s) {
    var o = [];
    s.blocos.forEach(function (b) {
      if (b.t === "p" || b.t === "li" || b.t === "alerta") o.push(b.x);
      else if (b.t === "sub") o.push(b.x);
      else if (b.t === "tab") { o.push(b.titulo); b.linhas.forEach(function (l) { o.push(l.join(" | ")); }); }
      else if (b.t === "calc") { o.push(b.titulo); b.linhas.forEach(function (l) { o.push(l); }); }
      else if (b.t === "assin") { o.push(b.rt + " — " + b.titulo + " — " + b.reg + " — " + b.empresa); o.push("Contratante: " + b.contratante); o.push(b.local + ", " + b.data); }
    });
    return o;
  }

  /* ------------------------------------------------------------------ CÁLCULOS (o enunciado; os coeficientes vêm das tabelas) */
  /* queda de tensão percentual do circuito terminal: 200 · R70(S) · L · IB / V  (a mesma fórmula do js/elecircuitos.js, refeita aqui) */
  function quedaTerminal(S, L, ib, V) { var r = TB().r70(S); return r == null ? null : 200 * (r / 1000) * L * ib / V; }
  /* a sensibilidade do DR vem do próprio cálculo (A.drs), nunca digitada aqui */
  function sens(A) { return A.drs && A.drs.length && fin(A.drs[0].sensibilidade_mA) ? A.drs[0].sensibilidade_mA + " mA" : "sensibilidade a definir"; }
  /* a fronteira da coluna da Tabela 12 (kW) é lida do texto da própria tabela em js/eletabelas.js */
  function limiteB3() { var m = /até\s*([0-9]+(?:[.,][0-9]+)?)\s*kW/i.exec(TB().CEMIG.tabela12.nota); return m ? parseFloat(m[1].replace(",", ".")) : null; }
  function menorIn(ib) { var L = TB().DISJUNTORES_A; for (var k = 0; k < L.length; k++) if (L[k] >= ib - 1e-9) return L[k]; return null; }
  function secaoCapacidade(ref, In, ft, fa) {
    var T = TB(), S = T.T36.secoes;
    for (var i = 0; i < S.length; i++) { var iz0 = T.iz(ref, 2, S[i]); if (iz0 != null && iz0 * ft * fa >= In - 1e-9) return S[i]; }
    return null;
  }
  function secaoQueda(L, ib, V, lim) {
    var T = TB(), S = T.T36.secoes;
    for (var i = 0; i < S.length; i++) { var q = quedaTerminal(S[i], L, ib, V); if (q != null && q <= lim + 1e-9) return S[i]; }
    return null;
  }
  /* o circuito em linhas de memória de cálculo */
  function memoriaCircuito(c, A) {
    var T = TB(), C = A.criterios, d = c.dim, V = d.V, ib = d.va / V, L = fin(c.Lmax) ? c.Lmax : d.L, o = [];
    var cap = secaoCapacidade(d.metodo.ref, d.In, d.ft, d.fa), qS = secaoQueda(L, ib, V, d.limiteQueda), r70 = T.r70(d.secao);
    var inMin = menorIn(ib), qd = quedaTerminal(d.secao, L, ib, V);
    o.push("1) Corrente de projeto: IB = P / V = " + br(d.va, 0) + " VA / " + V + " V = " + br(ib, 2) + " A");
    o.push("2) Método de instalação (pior aplicação do percurso — " + T.n5410("6.2.5.8") + "): " + d.metodo.apl + " → " + T.T33.item + ", método " + d.metodo.metodo + " (referência " + d.metodo.ref + ")" + (d.metodo.estimado ? " — ESTIMADO (sem eletroduto traçado)" : ""));
    o.push("3) Fator de correção de temperatura: FCT = " + br(d.ft, 2) + " (" + T.T40.item + ", " + C.tempAmbiente.valor + " °C)");
    o.push("4) Fator de agrupamento: " + d.nAgrup + " circuito(s) no eletroduto mais cheio → FCA = " + br(d.fa, 2) + " (" + T.T42.item + ")" + (d.desprezado ? "; este circuito é desprezado no agrupamento dos outros (" + T.n5410("6.2.5.5.2") + ")" : ""));
    o.push("5) Disjuntor: menor corrente nominal normalizada com In ≥ IB = " + (inMin != null ? inMin + " A" : "acima da série") + " (série " + T.DISJUNTORES_A.join(", ") + " A)" + (inMin != null && inMin !== d.In ? "; no projeto está " + d.In + " A (valor gravado mantido)" : ""));
    o.push("6) Seção pelo critério da capacidade de condução (" + T.T36.item + ", " + d.metodo.ref + ", 2 condutores carregados — " + T.T46.item + "): Iz corrigida = Iz(tabela) × FCT × FCA ≥ In = " + d.In + " A");
    var S = T.T36.secoes;
    for (var i = 0; i < S.length; i++) {
      var iz0 = T.iz(d.metodo.ref, 2, S[i]), izc = iz0 * d.ft * d.fa, bom = izc >= d.In - 1e-9;
      o.push("      " + sec(S[i]) + " mm²: " + br(iz0, 1) + " A × " + br(d.ft, 2) + " × " + br(d.fa, 2) + " = " + br(izc, 1) + " A " + (bom ? "≥" : "<") + " " + d.In + " A" + (bom ? " → atende" : ""));
      if (bom) break;
    }
    o.push("7) Seção mínima (" + T.T47.item + ", " + (c.tipo === "luz" ? "iluminação" : "força") + "): " + sec(d.secMin) + " mm²");
    o.push("8) Queda de tensão (" + T.QUEDA.item + ", calculada com a corrente de projeto): ΔV% = 200 × R70 × L × IB / V; R70(" + sec(d.secao) + " mm²) = " + br(T.RESISTENCIA.r20[d.secao], 3) + " × (1 + " + br(T.RESISTENCIA.alfa.valor, 5) + " × (" + T.RESISTENCIA.tCondutor + " − 20)) = " + br(r70, 3) + " Ω/km");
    o.push("      ΔV% = 200 × " + br(r70, 3) + " / 1000 × " + br(L, 2) + " m × " + br(ib, 2) + " A / " + V + " V = " + br(qd, 2) + " %  (limite " + br(d.limiteQueda, 2) + " % = o menor entre " + br(T.QUEDA.terminal_pct, 0) + " % no terminal e " + br(T.QUEDA.entregaSecundaria_pct, 0) + " % do ponto de entrega menos a queda do alimentador)" + (qd != null && qd <= d.limiteQueda + 1e-9 ? " → atende" : " → NÃO ATENDE") + (d.estimado ? "; comprimento ESTIMADO" : ""));
    o.push("9) Seção adotada = maior entre capacidade (" + sec(cap) + " mm²), mínima (" + sec(d.secMin) + " mm²) e queda de tensão (" + sec(qS) + " mm²) = " + sec(d.secao) + " mm²" + (d.mantido ? " (valor gravado no projeto, ainda atende)" : ""));
    o.push("10) Condutor de proteção (PE): " + T.T58.item + " → " + sec(d.pe) + " mm²");
    o.push("11) Coordenação (" + T.COORD.item + "): IB ≤ In ≤ Iz → " + br(ib, 2) + " ≤ " + d.In + " ≤ " + br(d.izc, 1) + (ib <= d.In + 1e-9 && fin(d.izc) && d.In <= d.izc + 1e-9 ? " → atende" : " → NÃO ATENDE") + ". " + T.COORD.i2.fonte + ".");
    o.push("12) DR " + sens(A) + ": " + (c.dr && c.dr.length ? "exigido (" + T.DR.item + " " + c.dr.map(function (k) { return k + ")"; }).join(", ") + ") — grupo " + (c.drId || "?") : "não exigido pelos casos da " + T.DR.item) + "; disjuntor " + c.polos + (c.polos === 1 ? " polo" : " polos") + (c.polos === 2 ? " (secciona todas as fases — " + T.DIVISAO.multipolar.split(" — ")[0] + ")" : ""));
    return o;
  }
  /* o alimentador medidor → quadro */
  function memoriaAlimentador(A) {
    var T = TB(), C = A.criterios, al = A.alimentador, g = A.geral, o = [], fs = {};
    A.fases.fases.forEach(function (f) { fs[f] = 0; });
    A.circuitos.forEach(function (c) { if (c.fases) c.fases.split("").forEach(function (f) { fs[f] += c.dim.va / c.dim.V; }); });
    var cargaTxt = A.fases.fases.map(function (f) { return f + " = " + br(fs[f], 2) + " A"; }).join("; "), mx = 0;
    Object.keys(fs).forEach(function (f) { mx = Math.max(mx, fs[f]); });
    var k = A.demanda.cargaInstalada_kW > 0 ? Math.min(1, A.demanda.demanda_kVA / (A.pontos.reduce(function (s, p) { return s + (p.va || 0); }, 0) / 1000)) : 1;
    o.push("1) Corrente de projeto por fase (soma das IB dos circuitos de cada fase): " + cargaTxt);
    /* o divisor é a POTÊNCIA instalada (soma dos pontos em VA, a do quadro de cargas) — não a "carga instalada" da ND-5.1, que é outra conta (18/12/2026: com o mesmo nome, 16,49 aqui e 16,08 na seção da demanda pareciam um erro) */
    o.push("2) Fator de demanda do conjunto: k = demanda da ND-5.1 / potência instalada (soma dos pontos, em VA) = " + br(A.demanda.demanda_kVA, 2) + " kVA / " + br(A.pontos.reduce(function (s, p) { return s + (p.va || 0); }, 0) / 1000, 2) + " kVA = " + br(k, 2) + " (no máximo 1)");
    o.push("3) Corrente de demanda da fase mais carregada: Ig = " + br(mx, 2) + " A × " + br(k, 2) + " = " + br(mx * k, 2) + " A");
    /* a soma aritmética pediu um geral acima do disjuntor da entrada e a corrente foi refeita pela soma vetorial (js/elecircuitos.js, disjuntorGeral) */
    if (g.vetorial) o.push("      A soma aritmética pediria " + g.inAritmetica + " A, acima do disjuntor da entrada. Refeita pela soma VETORIAL (carga fase-neutro a 0°, carga entre fases a ±30° da tensão da fase, mesmo fator de potência): Ig = " + br(g.ib, 2) + " A");
    var inG = null; T.GERAL_A.forEach(function (x) { if (inG == null && x >= mx * k - 1e-9) inG = x; });
    o.push(g.vetorial ? "4) Disjuntor geral: maior valor da série (" + T.GERAL_A.join(", ") + " A) com Ig ≤ In ≤ disjuntor da entrada = " + g.In + " A, " + g.polos + (g.polos === 1 ? " polo" : " polos") + "; disjuntor da entrada da ND-5.1: " + A.demanda.entrada.disjuntor_A + " A, faixa " + A.demanda.entrada.faixa :
      "4) Disjuntor geral: menor valor da série (" + T.GERAL_A.join(", ") + " A) com In ≥ Ig = " + (inG != null ? inG + " A" : "acima da série") + ", " + g.polos + (g.polos === 1 ? " polo" : " polos") + (A.demanda.entrada ? "; limitado pelo disjuntor da entrada da ND-5.1 (" + A.demanda.entrada.disjuntor_A + " A, faixa " + A.demanda.entrada.faixa + ")" : ""));
    o.push("5) Seção pelo critério da capacidade (" + T.T36.item + ", " + al.ref + ", " + al.nCarr + " condutores carregados — " + T.T46.item + "; FCT = " + br(T.fatorTemperatura(C.tempAmbiente.valor), 2) + "): Iz(tabela) × FCT ≥ In do geral = " + g.In + " A");
    var S = T.T36.secoes, ftA = T.fatorTemperatura(C.tempAmbiente.valor);
    for (var i = 0; i < S.length; i++) {
      var iz0 = T.iz(al.ref, al.nCarr, S[i]), izc = iz0 * ftA, bom = g.In != null && izc >= g.In - 1e-9;
      o.push("      " + sec(S[i]) + " mm²: " + br(iz0, 1) + " A × " + br(ftA, 2) + " = " + br(izc, 1) + " A " + (bom ? "≥" : "<") + " " + g.In + " A" + (bom ? " → atende" : ""));
      if (bom) break;
    }
    o.push("6) Queda de tensão do alimentador (parcela reservada: " + br(C.quedaAlimentadorMax.valor, 2) + " % — " + C.quedaAlimentadorMax.fonte + "): ΔV% = K × R70 × L × Ig / V, com K = " + br(al.kQueda, 2) + " (" + (A.fases.fases.length === 1 ? "1 fase: 200" : "100 × (1 + I_neutro / I_fase); I_neutro = soma vetorial das correntes fase-neutro = " + br(al.iNeutro, 2) + " A, limite superior conservador") + ")");
    var r70 = al.secao != null ? T.r70(al.secao) : null, dv = r70 != null ? al.kQueda * (r70 / 1000) * al.comprimento * g.ib / C.tensaoFN.valor : null;
    o.push("      ΔV% = " + br(al.kQueda, 2) + " × " + br(r70, 3) + " / 1000 × " + br(al.comprimento, 1) + " m × " + br(g.ib, 2) + " A / " + C.tensaoFN.valor + " V = " + br(dv, 2) + " %" + (al.provisorio ? " — comprimento PROVISÓRIO (critério RA)" : ""));
    /* M3 (revisão 07/11/2026): a queda por seção candidata — de quem passa na capacidade até a adotada — para o RT auditar por que a seção subiu */
    if (al.secao != null && g.ib != null) {
      var i0 = -1; for (var ic = 0; ic < S.length && i0 < 0; ic++) if (g.In != null && T.iz(al.ref, al.nCarr, S[ic]) * ftA >= g.In - 1e-9) i0 = ic;
      if (i0 >= 0) {
        o.push("      Queda por seção candidata (da menor que passa na capacidade até a adotada), limite da parcela = " + br(C.quedaAlimentadorMax.valor, 2) + " %:");
        for (var iq = i0; iq < S.length; iq++) {
          var dq = al.kQueda * (T.r70(S[iq]) / 1000) * al.comprimento * g.ib / C.tensaoFN.valor, okq = dq <= C.quedaAlimentadorMax.valor + 1e-9;
          o.push("      " + sec(S[iq]) + " mm²: ΔV% = " + br(dq, 2) + " % " + (okq ? "≤" : ">") + " " + br(C.quedaAlimentadorMax.valor, 2) + " %" + (okq ? " → atende" : " → não atende"));
          if (S[iq] >= al.secao - 1e-9) break;
        }
        o.push("      O limite de " + br(C.quedaAlimentadorMax.valor, 2) + " % do alimentador é critério RA (nível " + C.quedaAlimentadorMax.nivel + "), não é da norma: a norma limita a queda TOTAL do ponto de entrega ao ponto mais distante (o circuito terminal leva o restante); se a soma da queda do terminal mais carregado com a do alimentador couber no limite da norma, uma seção menor que a adotada pode ser aceita pelo RT (a seção maior custa mais ao cliente).");
      }
    }
    o.push("7) Seção adotada (fases e neutro) = " + sec(al.secao) + " mm²; PE (" + T.T58.item + ") = " + sec(al.pe) + " mm²" + (A.demanda.entrada ? "; mínimo da ND-5.1 para a faixa " + A.demanda.entrada.faixa + ": " + sec(A.demanda.entrada.condutor_mm2) + " mm² — " + (al.secao != null && al.secao >= A.demanda.entrada.condutor_mm2 ? "atende" : "NÃO ATENDE") : ""));
    return o;
  }

  /* ------------------------------------------------------------------ DEMANDA (a conta da ND-5.1, refeita para o texto) */
  var GRUPOS_DEM = [["b1", "chuveiros, torneiras e cafeteiras elétricas", true], ["b3", "fornos, fogões e grill", false], ["b4", "lavar e secar roupa, lava-louças e ferro", false], ["b5", "demais aparelhos", false], ["c", "condicionadores de ar", false], ["d", "motores", false]];
  function contaDemanda(A) {
    var T = TB(), C = A.criterios, fp = C.fpNaoAquecimento.valor, grupos = { b1: [], b3: [], b4: [], b5: [], c: [], d: [] }, vaLT = 0;
    A.pontos.forEach(function (p) {
      if (p.kind === "luz" || p.kind === "tug") vaLT += p.va;
      if (p.kind === "tue") grupos[p.cemig || "b5"].push(p);
    });
    var lim35 = limiteB3(), ciA = vaLT / 1000, fd = T.fdTabela10(ciA), a = ciA * fd / fp, lin = [], v = { a: a, b1: 0, b3: 0, b4: 0, b5: 0, c: 0, d: 0 }, linhas = [], tab = [];
    lin.push("a) Iluminação e tomadas: Σ VA = " + br(vaLT, 0) + " VA = " + br(ciA, 2) + " kW; fator da " + T.CEMIG.tabela10.item + " = " + br(fd, 2) + "; kVA = kW / " + br(fp, 2) + " → a = " + br(ciA, 2) + " × " + br(fd, 2) + " / " + br(fp, 2) + " = " + br(a, 2) + " kVA");
    tab.push(["a", "iluminação e tomadas", String(A.pontos.filter(function (p) { return p.kind === "luz" || p.kind === "tug"; }).length) + " pontos", br(ciA, 2) + " kW", br(fd, 2), br(a, 2)]);
    GRUPOS_DEM.forEach(function (gd) {
      var L = grupos[gd[0]]; if (!L.length) return;
      var kw = L.reduce(function (s, p) { return s + p.w / 1000; }, 0), nome = gd[0], f, val, desc;
      if (nome === "b1") { f = T.fdTabela13(L.length); val = kw * f; desc = kw; lin.push("b1) " + gd[1] + ": " + L.length + " aparelho(s), Σ = " + br(kw, 2) + " kW (aquecimento: kW = kVA); fator da " + T.CEMIG.tabela13.item + " para " + L.length + " = " + br(f, 2) + " → b1 = " + br(kw, 2) + " × " + br(f, 2) + " = " + br(val, 2) + " kVA"); }
      else if (nome === "b3") {
        var ate = L.filter(function (p) { return lim35 == null || p.w <= lim35 * 1000; }), ac = L.filter(function (p) { return lim35 != null && p.w > lim35 * 1000; }), s1 = ate.reduce(function (s, p) { return s + p.w / 1000; }, 0), s2 = ac.reduce(function (s, p) { return s + p.w / 1000; }, 0);
        val = (ate.length ? s1 * T.fdTabela12(ate.length, false) : 0) + (ac.length ? s2 * T.fdTabela12(ac.length, true) : 0); f = kw > 0 ? val / kw : 0; desc = kw;
        lin.push("b3) " + gd[1] + ": " + (ate.length ? ate.length + " até " + br(lim35, 1) + " kW (Σ " + br(s1, 2) + " kW × " + br(T.fdTabela12(ate.length, false), 2) + ")" : "") + (ate.length && ac.length ? " + " : "") + (ac.length ? ac.length + " acima de " + br(lim35, 1) + " kW (Σ " + br(s2, 2) + " kW × " + br(T.fdTabela12(ac.length, true), 2) + ")" : "") + " (" + T.CEMIG.tabela12.item + "; kW = kVA) → b3 = " + br(val, 2) + " kVA");
      } else if (nome === "c") { var kva = L.reduce(function (s, p) { return s + p.va / 1000; }, 0); f = T.fdTabela13(L.length); val = kva * f; desc = kva; lin.push("c) " + gd[1] + ": " + L.length + " aparelho(s), Σ = " + br(kva, 2) + " kVA; fator da " + T.CEMIG.tabela13.item + " para " + L.length + " = " + br(f, 2) + " → c = " + br(kva, 2) + " × " + br(f, 2) + " = " + br(val, 2) + " kVA"); }
      else if (nome === "d") { f = 1; val = kw / fp; desc = kw; lin.push("d) " + gd[1] + ": " + L.length + " aparelho(s), Σ = " + br(kw, 2) + " kW; as Tabelas 14 e 15 da ND-5.1 não foram transcritas — 100 % da potência, kVA = kW / " + br(fp, 2) + " → d = " + br(val, 2) + " kVA (conservador)"); }
      else { f = T.fdTabela13(L.length); val = kw * f / fp; desc = kw; lin.push(nome + ") " + gd[1] + ": " + L.length + " aparelho(s), Σ = " + br(kw, 2) + " kW; fator da " + T.CEMIG.tabela13.item + " para " + L.length + " = " + br(f, 2) + "; kVA = kW / " + br(fp, 2) + " → " + nome + " = " + br(kw, 2) + " × " + br(f, 2) + " / " + br(fp, 2) + " = " + br(val, 2) + " kVA"); }
      v[nome] = val; tab.push([nome, gd[1], L.length + " aparelho(s)", br(desc, 2) + (nome === "c" ? " kVA" : " kW"), br(f, 2), br(val, 2)]);
    });
    var D = v.a + v.b1 + v.b3 + v.b4 + v.b5 + v.c + v.d;
    lin.push("D = " + T.CEMIG.demanda.formula.replace(/^D = /, "") + " = " + br(v.a, 2) + " + " + br(v.b1, 2) + " + " + br(v.b3, 2) + " + " + br(v.b4, 2) + " + " + br(v.b5, 2) + " + " + br(v.c, 2) + " + " + br(v.d, 2) + " = " + br(D, 2) + " kVA");
    void linhas;
    return { v: v, D: D, linhas: lin, tab: tab, grupos: grupos, ciA: ciA };
  }

  /* ------------------------------------------------------------------ PENDÊNCIAS E ITENS SEM FONTE */
  function pendencias(A, opc) {
    if (A && A.cascata) return pendenciasCascata(A, opc);
    opc = opc || {}; var T = TB(), R = RG(), out = [], vistos = {};
    function add(nivel, texto, secao) { texto = txt(texto).trim(); if (!texto || vistos[nivel + texto]) return; vistos[nivel + texto] = 1; out.push({ nivel: nivel, texto: texto, secao: secao || "" }); }
    if (!A || !A.ok) return out;
    arr(A.pendencias).forEach(function (p) { add("vermelho", p.texto, "7"); });
    A.circuitos.forEach(function (c) {
      if (!c.dim.ok) add("vermelho", c.id + " (" + c.nome + "): NÃO ATENDE — " + (c.dim.motivos.join("; ") || "dimensionamento sem solução") + ".", "7");
      if (!c.fases) add("vermelho", c.id + " (" + c.nome + "): sem fase definida (aparelho em 220 V num fornecimento de 1 fase).", "5");
    });
    A.pontos.forEach(function (p) {
      if (p.potPendente) add("vermelho", "Ponto " + p.id + " (" + p.aparelhoNome + "): potência da placa do aparelho pendente — informe a potência.", "4");
      /* A2 (revisão 07/11/2026): potência sem fonte (nível X) ou com aviso "confirme a placa" — a que o RT assina sem saber */
      else if (p.kind === "tue" && !p.placa && (p.potNivel === "X" || p.potConfirmar)) add("vermelho", "Ponto " + p.id + " (" + p.aparelhoNome + "): " + p.w + " W " + (p.potNivel === "X" ? "sem fonte lida (nível X)" : "a confirmar") + (p.potConfirmar ? " — " + p.potConfirmar : " — confirme a potência da placa do aparelho") + ".", "4");
    });
    Object.keys(A.eletrodutos).forEach(function (t) { var e = A.eletrodutos[t]; if (e.lotado) add("vermelho", "Eletroduto " + t + ": " + e.condutores + " condutores de até " + sec(e.secaoMaior) + " mm² " + (e.dnMinimo == null ? "não cabem num DN 32 pela ficha do fabricante" : "pedem DN " + e.dnMinimo + " e o modelo tem DN " + e.dn) + " — divida o ramal ou troque o DN.", "8"); });
    arr(A.avisos).forEach(function (t) { add("amarelo", t, "13"); });
    if (A.demanda && A.demanda.cargaInstaladaTexto) add("amarelo", "Carga instalada: " + A.demanda.cargaInstaladaTexto + " — o enquadramento do fornecimento (tipo A/B/C) usa essa soma; se o RT aplicar o fator de potência, o tipo pode mudar.", "3");
    /* itens sem fonte lida (nível X) — vermelho */
    if (T.COORD.i2.nivel === "X") add("vermelho", "Sem fonte lida: " + T.COORD.i2.fonte + ".", "7");
    if (T.RESISTENCIA.alfa.nivel === "X") add("vermelho", "Sem fonte lida: " + T.RESISTENCIA.alfa.fonte + ".", "7");
    Object.keys(A.criterios).forEach(function (k) { var q = A.criterios[k]; if (q.nivel === "X") add("vermelho", "Sem fonte lida: " + q.rotulo + " — " + q.fonte + ".", "13"); });
    var C1 = R && R.criterios ? R.criterios() : {};
    Object.keys(C1).forEach(function (k) { var q = C1[k]; if (q && q.nivel === "X") add("vermelho", "Sem fonte lida: " + q.rotulo + " — " + q.fonte + ".", "4"); });
    /* critérios RA em uso, a validar com o RT */
    var cra = []; Object.keys(A.criterios).forEach(function (k) { if (A.criterios[k].nivel === "C" && k !== "spda") cra.push(A.criterios[k].rotulo); });   /* o SPDA é dado da obra, não critério RA */
    if (cra.length) add("amarelo", cra.length + " critério(s) RA em uso (decisão de projeto, não é norma): " + cra.join("; ") + ". Validar com o RT.", "2");
    if (A.criterios.dpsAQ2 && A.criterios.dpsAQ2.valor >= 1 && !(A.dps && A.dps.classe === "I")) add("amarelo", "DPS adotado por região AQ2 (critério RA conservador): o índice de trovoadas do local não foi lido — conferir se o DPS é obrigatório ou opcional.", "7");
    add("amarelo", "Temperatura de referência " + A.criterios.tempAmbiente.valor + " °C (Tabela 40): no entreforro sob telhado sem ventilação a temperatura pode passar disso — conferir e, se passar, ajustar nos critérios.", "7");
    add("amarelo", "Caixa de medição, poste e afastamentos: capítulo 7 e desenhos da ND-5.1 não transcritos — conferir com a CEMIG.", "3");
    add("amarelo", "Simbologia: a NBR 5444:1989 está cancelada sem norma substituta; os símbolos das pranchas são os de uso corrente e todos levam texto.", "2");
    /* o que só o RT define */
    /* v2.3 (20/11/2026): esquema de aterramento e equipotencialização ESPECIFICADOS na seção 10 (TN-S, BEP e suplementar) — viraram critério RA a validar, não pendência */
    if (!opc.esquemaAterramento) add("amarelo", "Esquema de aterramento adotado: TN-S a partir do quadro (critério RA, seção 10) — confirmar com a concessionária na ligação.", "10");
    add("amarelo", "NBR 5410:2004: valores da edição original, sem a Errata 1/2008. Conferir na edição vigente antes de assinar.", "2");
    /* dados do RT e da obra */
    if (!txt(opc.responsavel)) add("vermelho", "Responsável técnico não informado: nome, título e registro no conselho (placeholders no memorial).", "1");
    else if (!txt(opc.registro)) add("vermelho", "Registro do responsável técnico (CREA/CAU) não informado.", "1");
    if (!txt(opc.obra)) add("vermelho", "Nome da obra não informado.", "1");
    /* lista de materiais */
    arr(opc.materiais).forEach(function (m) {
      if (m.situacao === "pendente") add("vermelho", "Material sem código SINAPI (pendente): " + m.item + (m.motivo ? " — " + m.motivo : "") + ".", "12");
      else if (m.situacao === "provisório") add("amarelo", "Material provisório — cotar com o fornecedor: " + m.item + ".", "12");
    });
    var ord = { vermelho: 0, amarelo: 1 };
    return out.map(function (p, i) { p.i = i; return p; }).sort(function (a, b) { return ord[a.nivel] - ord[b.nivel] || a.i - b.i; }).map(function (p) { delete p.i; return p; });
  }

  /* ------------------------------------------------------------------ SEÇÕES */
  function origemDe(p, opc) {
    var f = opc && opc.estado ? arr(opc.estado.familias).filter(function (x) { return x && String(x.id) === String(p.id); })[0] : null;
    return f && f.inst && f.inst.Origem ? txt(f.inst.Origem) : "";
  }
  function sIdent(A, opc, pend) {
    var s = new Sec("identificacao", "1. Identificação"), emp = opc.empresa, nomeEmp = emp && typeof emp === "object" ? txt(emp.nome) : txt(emp), cnpj = emp && typeof emp === "object" ? txt(emp.cnpj) : "";
    var rt = txt(opc.responsavel), reg = txt(opc.registro);
    s.tab("Dados do projeto", ["Campo", "Informação"], [
      ["Obra", txt(opc.obra) || "[OBRA]"], ["Local", txt(opc.local) || "[ENDEREÇO DA OBRA]"], ["Proprietário / contratante", txt(opc.proprietario || opc.contratante) || "[PROPRIETÁRIO]"],
      ["Responsável técnico", rt ? rt + (txt(opc.tituloProfissional) ? " — " + txt(opc.tituloProfissional) : "") : "[NOME DO RESPONSÁVEL TÉCNICO]"],
      ["Registro", reg || "[Nº DO REGISTRO NO CREA/CAU]"], ["Empresa", (nomeEmp || "RA Engenharia") + (cnpj ? " — CNPJ " + cnpj : "")],
      ["Documento", (txt(opc.numero) || "[Nº DO DOCUMENTO]") + " " + (txt(opc.revisao) || "R00")], ["Data", txt(opc.data) || hoje()]]);
    s.p("Objeto: memorial descritivo e de cálculo da instalação elétrica de baixa tensão (" + A.criterios.tensaoFN.valor + "/" + A.criterios.tensaoFF.valor + " V), com " + A.pontos.filter(function (p) { return p.kind !== "interruptor"; }).length + " pontos de utilização em " + A.circuitos.length + " circuito(s), do padrão de entrada ao quadro de distribuição. Gerado do modelo 3D e do cálculo atual: o que está nas pranchas é o que está aqui.");
    void pend; return s;
  }
  function sNormas(A) {
    var T = TB(), R = RG(), s = new Sec("normas", "2. Normas e referências"), niv = R && R.NIVEIS ? R.NIVEIS : {};
    s.alerta(T.NORMA.ressalva);
    s.tab("Referências, situação e nível da fonte", ["Referência", "Uso neste projeto", "Situação da fonte", "Nível"], referencias().map(function (r) { return [r[0], r[1], r[2], r[3]]; }));
    s.p("Níveis: N = " + (niv.N || "norma lida") + " · A = " + (niv.A || "fonte primária lida") + " · C = " + (niv.C || "critério RA") + " · X = " + (niv.X || "sem fonte lida — conferir") + ".");
    s.p("Todo valor de tabela da NBR 5410 sai citado como \"" + T.CIT + "\", com o item ou a tabela. Páginas lidas e como foram conferidas: cabeçalho de js/eletabelas.js.");
    void A; return s;
  }
  function sFornecimento(A) {
    var T = TB(), C = A.criterios, dm = A.demanda, en = dm.entrada, s = new Sec("fornecimento", "3. Fornecimento e padrão de entrada");
    s.p("Tensão " + C.tensaoFN.valor + "/" + C.tensaoFF.valor + " V, " + C.tensaoFN.fonte + ".");
    s.p("Carga instalada: " + br(dm.cargaInstalada_kW, 2) + " kW (iluminação e tomadas " + br(dm.luzTomadas_kW, 2) + " kW, mais os aparelhos de uso específico). Demanda provável: " + br(dm.demanda_kVA, 2) + " kVA (seção 6).");
    s.p(dm.tipo ? "Tipo de fornecimento " + dm.tipo + ": " + dm.motivoTipo + "." : "Fornecimento: " + dm.motivoTipo + ".");
    if (en) s.tab("Padrão de entrada — valores mínimos da " + en.tabela + ", faixa " + en.faixa, ["Item", "Valor"], [
      ["Fios / fases", en.fios + " fios, " + en.fases + (en.fases === 1 ? " fase" : " fases")], ["Disjuntor termomagnético pós-medidor", en.disjuntor_A + " A"], ["Condutor (cobre)", sec(en.condutor_mm2) + " mm²"],
      ["Eletroduto PVC / aço", en.eletrodutoPVC_mm + " mm / " + en.eletrodutoAco_mm + " mm"], ["Aterramento (cobre nu)", sec(en.aterramento_mm2) + " mm²"], ["Hastes", String(en.hastes)], ["Condutor de proteção", sec(en.pe_mm2) + " mm²"]]);
    else s.alerta("Padrão de entrada não verificado: " + dm.motivoTipo);
    s.p("Fonte: " + dm.fonte + ". Caixa de medição, poste e afastamentos: capítulo 7 e desenhos da ND-5.1 — não transcritos, conferir com a CEMIG.");
    void T; return s;
  }
  function sCargas(A, opc) {
    var T = TB(), R = RG(), RC = R && R.criterios ? R.criterios() : null, s = new Sec("cargas", "4. Levantamento de cargas por ambiente"), linhas = [], tot = 0, contas = [];
    s.p("Iluminação dos cômodos: carga mínima por área pela " + T.n5410("9.5.2.1.2") + " (ou a soma das lâmpadas, se maior). Luminária fora de cômodo (fachada, quintal): a lâmpada ÷ fp, com piso de 100 VA por ponto — critério RA, nível C, não a norma. Tomadas de uso geral (TUG): potência atribuída pela " + T.n5410("9.5.2.2.2") + ". Tomadas de uso específico (TUE) e ligações diretas: potência do aparelho (CEMIG ND-5.1, Tabelas 8A/8B e 9), kVA = kW / " + br(A.criterios.fpNaoAquecimento.valor, 2) + " nos que não são de aquecimento.");
    arr(A.leitura.ambientes).forEach(function (a) {
      var ps = A.pontos.filter(function (p) { return p.amb === a.id; }), luz = ps.filter(function (p) { return p.kind === "luz"; }), tug = ps.filter(function (p) { return p.kind === "tug"; }), tue = ps.filter(function (p) { return p.kind === "tue"; });
      var vaL = luz.reduce(function (x, p) { return x + p.va; }, 0), vaT = tug.reduce(function (x, p) { return x + p.va; }, 0), vaE = tue.reduce(function (x, p) { return x + p.va; }, 0);
      if (!ps.length) return;
      var circs = []; A.circuitos.forEach(function (c) { if (c.pontos.some(function (id) { return A.existe[id] && A.existe[id].amb === a.id; })) circs.push(c.id); });
      linhas.push([a.nome, br(a.area, 2), br(vaL, 0), String(tug.length), br(vaT, 0), br(vaE, 0), br(vaL + vaT + vaE, 0), circs.join(", ")]); tot += vaL + vaT + vaE;
      /* a conta de cada ambiente */
      if (luz.length) {
        var vaN = R.vaIluminacao(a.area, RC), base = RC.luzAreaBase.valor, passo = RC.luzAreaPasso.valor, k = Math.round((vaN - RC.luzVaBase.valor) / RC.luzVaPasso.valor), soma = /^soma/.test(txt(luz[0].vaRegra));
        contas.push(a.nome + " — iluminação: " + br(a.area, 2) + " m² " + (a.area <= base + 1e-9 ? "≤ " + base + " m² → " + RC.luzVaBase.valor + " VA" : "→ " + RC.luzVaBase.valor + " VA nos primeiros " + base + " m² + " + RC.luzVaPasso.valor + " VA × " + k + " (a cada " + passo + " m² inteiros além de " + base + " m²) = " + RC.luzVaBase.valor + " + " + (RC.luzVaPasso.valor * k) + " = " + vaN + " VA") + (soma ? "; a soma das lâmpadas é maior: " + br(vaL, 0) + " VA" : "; " + luz.length + " ponto(s) de luz de " + br(luz[0].va, 2) + " VA cada → " + br(vaL, 0) + " VA") + " (" + T.n5410("9.5.2.1.2") + ").");
      }
      if (tug.length) {
        var molh = a.cls && (a.cls.grupo === "cozinha_servico" || a.cls.grupo === "banheiro"), n = tug.length, q = Math.min(n, RC.qtdTugMolhada.valor);
        contas.push(a.nome + " — TUG: " + n + " ponto(s)" + (molh ? "; " + q + " × " + RC.vaTugMolhada.valor + " VA + " + (n - q) + " × " + RC.vaTugDemais.valor + " VA = " + (q * RC.vaTugMolhada.valor) + " + " + ((n - q) * RC.vaTugDemais.valor) + " = " + br(vaT, 0) + " VA" : "; " + n + " × " + RC.vaTugDemais.valor + " VA = " + br(vaT, 0) + " VA") + " (" + T.n5410("9.5.2.2.2") + (molh ? " a)" : " b)") + ").");
      }
      tue.forEach(function (p) {
        var og = origemDe(p, opc);
        contas.push(a.nome + " — TUE " + p.aparelhoNome + (p.direta ? " (ligação direta)" : "") + ": " + p.vaRegra + (p.potPendente ? "" : " = " + br(p.va, 0) + " VA em " + p.tensao + " V") + (og ? "; Origem: " + og : "") + ".");
      });
    });
    /* ⚠ PONTO FORA DOS AMBIENTES LIDOS (18/12/2026, pente fino da elétrica): o ponto cujo ambiente não foi lido (ambiente sem nome, ignorado
       ou fora de todos) ficava fora desta tabela, mas entra no circuito — o TOTAL daqui saía menor que a potência instalada da prancha e do
       LEIA-ME (200 VA a menos num projeto com um ambiente sem nome). Agora ele tem linha própria e o TOTAL é o mesmo do quadro de cargas. */
    var idsAmb = {}; arr(A.leitura.ambientes).forEach(function (a) { idsAmb[a.id] = 1; });
    var fora = A.pontos.filter(function (p) { return !idsAmb[p.amb] && (p.kind === "luz" || p.kind === "tug" || p.kind === "tue") && (p.va || 0) > 0; });
    if (fora.length) {
      var fL = 0, fT = 0, fE = 0, nT = 0, cF = [];
      fora.forEach(function (p) { if (p.kind === "luz") fL += p.va; else if (p.kind === "tug") { fT += p.va; nT++; } else fE += p.va; });
      A.circuitos.forEach(function (c) { if (c.pontos.some(function (id) { return fora.some(function (p) { return p.id === id; }); })) cF.push(c.id); });
      linhas.push(["Fora dos ambientes lidos (" + fora.length + " ponto(s))", "-", br(fL, 0), String(nT), br(fT, 0), br(fE, 0), br(fL + fT + fE, 0), cF.join(", ")]); tot += fL + fT + fE;
      contas.push("Fora dos ambientes lidos — " + fora.length + " ponto(s) cujo ambiente não foi lido no modelo (" + fora.map(function (p) { return p.id; }).slice(0, 8).join(", ") + (fora.length > 8 ? "…" : "") + "): a potência entra no total e no circuito. Ponto externo (fachada, quintal) fica aqui de propósito; ponto de dentro de um cômodo: dê nome ao ambiente para a conta da " + T.n5410("9.5.2") + " sair por ambiente.");
      /* a conta de cada luminária fora de cômodo, com a origem do valor (revisão Codex 18/12/2026: o piso de 100 VA é critério RA, não a norma) */
      /* ⚠ sem corte: a lista resumida acima para em 8, mas a conta de cada luminária vai inteira (revisão Codex 18/12/2026, volta 2: com 9
         arandelas o total somava 900 VA e o memorial mostrava a conta de 8) */
      fora.filter(function (p) { return p.kind === "luz" && p.vaRegra; }).forEach(function (p) { contas.push("Fora dos ambientes — luminária " + p.id + ": " + p.vaRegra + "."); });
    }
    linhas.push(["TOTAL", "", "", "", "", "", br(tot, 0), ""]);
    s.tab("Cargas por ambiente (VA)", ["Ambiente", "Área (m²)", "Iluminação", "TUG (pontos)", "TUG", "TUE", "Total", "Circuitos"], linhas, ["", "r", "r", "r", "r", "r", "r", ""]);
    s.sub("A conta de cada ambiente");
    contas.forEach(function (t) { s.li(t); });
    /* ILUMINAÇÃO como na prancha (19/12/2026): VA inteiro por ponto (maior resto — a soma do ambiente fecha) e as luminárias colocadas, com W e lm do cadastro */
    var EPx = EPr(), IR = EPx && EPx.iluminacaoResumo ? EPx.iluminacaoResumo(A) : null;
    if (IR && IR.ambientes.length) {
      s.sub("Iluminação: carga de projeto por ponto (VA inteiro)");
      s.p("A carga de cada ambiente é dividida entre os pontos em VA INTEIRO (o maior resto fica com o ponto de maior fração): a soma por ambiente fecha com a carga mínima da norma e é a mesma escrita na etiqueta da planta, no quadro de cargas, na planilha e no LEIA-ME.");
      IR.ambientes.forEach(function (a) { s.li(a.texto); });
      s.tab("Luminárias colocadas (tipo, potência e fluxo do cadastro da família; \"-\" = sem dado, nada foi inventado)", ["Tipo de luminária", "Qtd.", "Potência (W)", "Fluxo (lm)", "Carga de projeto (VA/ponto)", "SINAPI"],
        IR.luminarias.map(function (o) { return [o.tipo, String(o.qtd), o.w ? br(o.w, o.w % 1 ? 1 : 0) : "-", o.lm ? String(o.lm) : "-", o.vmin == null ? "-" : (o.vmin === o.vmax ? String(o.vmin) : o.vmin + " a " + o.vmax), o.sinapi || "-"]; }).concat([["Total", String(IR.totalLuminarias), "", "", "", ""]]), ["", "r", "r", "r", "r", ""]);
    }
    return s;
  }
  function sDivisao(A) {
    var T = TB(), C = A.criterios, R = RG(), RC = R && R.criterios ? R.criterios() : null, s = new Sec("divisao", "5. Divisão de circuitos"), D = T.DIVISAO;
    s.p("Critérios: " + D.luzTomadaSeparados + "; " + D.exclusivo10A + "; " + D.cozinhaServico + ". " + D.excecaoHabitacao + ". Limites por circuito (critério RA, a norma não fixa): iluminação IB ≤ " + C.luzIbMax.valor + " A e até " + C.luzPontosMax.valor + " pontos de luz; tomadas IB ≤ " + C.tugIbMax.valor + " A e até " + C.tugPontosMax.valor + " pontos.");
    var li = A.circuitos.map(function (ci) {
      var d = ci.dim, motivo;
      if (ci.tipo === "luz") motivo = "iluminação separada das tomadas (" + D.luzTomadaSeparados.split(" — ")[0] + "); IB " + br(d.ib, 2) + " A ≤ " + C.luzIbMax.valor + " A";
      else if (ci.tipo === "tug") motivo = /^tug-amb-/.test(ci.chave) ? "tomadas de cozinha/serviço só delas (" + D.cozinhaServico.split(" — ")[0] + ")" : "tomadas de uso geral (" + D.luzTomadaSeparados.split(" — ")[0] + "); IB " + br(d.ib, 2) + " A ≤ " + C.tugIbMax.valor + " A, " + ci.pontos.length + " ponto(s)";
      else motivo = RC && d.ib > RC.correnteExclusivo.valor + 1e-9 ? "aparelho de " + br(d.ib, 2) + " A > " + RC.correnteExclusivo.valor + " A: circuito independente (" + D.exclusivo10A.split(" — ")[0] + ")" : "ponto dedicado ao aparelho (decisão RA)";
      return ci.id + " — " + ci.nome + ": " + br(d.va, 0) + " VA em " + ci.tensao + " V (" + (ci.fases || "fase não definida") + "), IB = " + br(d.ib, 2) + " A, " + ci.pontos.filter(function (id) { return A.existe[id] && A.existe[id].kind !== "interruptor"; }).length + " ponto(s); " + motivo + ".";
    });
    li.forEach(function (t) { s.li(t); });
    var fc = A.fases.carga, fases = A.fases.fases, soma = 0; fases.forEach(function (f) { soma += fc[f]; });
    s.p("Equilíbrio entre as fases (" + D.equilibrio.split(" — ")[0] + "): " + fases.map(function (f) { return "fase " + f + " = " + br(fc[f], 0) + " VA (" + br(soma > 0 ? fc[f] / soma * 100 : 0, 0) + " %)"; }).join("; ") + ".");
    s.p("Circuito de duas fases: o dispositivo de proteção secciona todas as fases (" + D.multipolar.split(" — ")[0] + "). Cores: " + D.cores + " — padrão RA: fase vermelho (A, B e C identificadas por anilha), neutro azul-claro, terra verde, retorno preto.");
    return s;
  }
  function sDemanda(A) {
    var T = TB(), dm = A.demanda, s = new Sec("demanda", "6. Demanda"), c = contaDemanda(A), div = [];
    s.p("Demanda provável pela CEMIG ND-5.1, " + T.CEMIG.demanda.item + ": " + T.CEMIG.demanda.formula + ". Termos: " + T.CEMIG.demanda.termos + ".");
    s.calc("Conta passo a passo", c.linhas);
    s.tab("Resumo da demanda", ["Termo", "Grupo", "Aparelhos", "Soma", "Fator", "Demanda (kVA)"], c.tab.concat([["D", "demanda provável", "", "", "", br(c.D, 2)]]), ["", "", "", "r", "r", "r"]);
    ["a", "b1", "b3", "b4", "b5", "c", "d"].forEach(function (k) { if (Math.abs(c.v[k] - dm[k]) > 0.011) div.push(k + ": " + br(c.v[k], 2) + " × " + br(dm[k], 2)); });
    if (Math.abs(c.D - dm.demanda_kVA) > 0.011) div.push("D: " + br(c.D, 2) + " × " + br(dm.demanda_kVA, 2));
    if (div.length) s.alerta("Divergência entre a conta do memorial e o cálculo do motor (" + div.join("; ") + "): vale o do motor (" + br(dm.demanda_kVA, 2) + " kVA) — conferir antes de assinar.");
    s.p("Resultado do cálculo do projeto: D = " + br(dm.demanda_kVA, 2) + " kVA; carga instalada " + br(dm.cargaInstalada_kW, 2) + " kVA (somada como kW; fator de potência não aplicado). " + (dm.tipo ? "Tipo " + dm.tipo + ": " + dm.motivoTipo + "." : dm.motivoTipo + "."));
    if (dm.entrada) s.p("Faixa " + dm.entrada.faixa + " (" + dm.entrada.tabela + ", pela " + (dm.tipo === "C" ? "demanda provável" : "carga instalada") + "): disjuntor da entrada " + dm.entrada.disjuntor_A + " A, condutor " + sec(dm.entrada.condutor_mm2) + " mm².");
    arr(dm.pendencias).forEach(function (t) { s.alerta(t); });
    return s;
  }
  function sDimensionamento(A) {
    var T = TB(), s = new Sec("dimensionamento", "7. Dimensionamento por circuito"), L1 = [], L2 = [], vistos = {};
    s.p("Método (" + T.COORD.item + " e " + T.n5410("6.2.5") + "): IB = P/V; método de instalação pela " + T.T33.item + "; Iz = Iz(" + T.T36.item + ") × FCT (" + T.T40.item + ") × FCA (" + T.T42.item + "); seção = a maior entre a capacidade de condução, a mínima (" + T.T47.item + ") e a que mantém a queda de tensão (" + T.QUEDA.item + "); disjuntor com IB ≤ In ≤ Iz; PE pela " + T.T58.item + ".");
    A.circuitos.forEach(function (c) {
      var d = c.dim, cap = secaoCapacidade(d.metodo.ref, d.In, d.ft, d.fa), L = fin(c.Lmax) ? c.Lmax : d.L, qS = secaoQueda(L, d.va / d.V, d.V, d.limiteQueda);
      L1.push([c.id, c.nome, br(d.va, 0), d.V + " V " + (c.fases || "?"), br(d.ib, 2), d.metodo.ref + " (nº " + d.metodo.metodo + ", " + d.metodo.apl + ")", br(d.ft, 2), String(d.nAgrup), br(d.fa, 2)]);
      L2.push([c.id, sec(cap), sec(d.secMin), sec(qS), sec(d.secao), sec(d.pe), fin(d.iz) ? br(d.iz, 1) : "-", br(d.izc, 1), d.In + " A " + c.polos + "P", c.drId || "-", br(L, 1) + (d.estimado ? "*" : ""), br(d.dv, 2) + " (≤ " + br(d.limiteQueda, 2) + ")", d.ok ? "atende" : "NÃO ATENDE"]);
    });
    s.tab("7.1 Corrente de projeto, método e fatores", ["Circ.", "Descrição", "VA", "Tensão / fases", "IB (A)", "Método (Tab. 33)", "FCT", "Circ. no eletroduto", "FCA"], L1, ["", "", "r", "", "r", "", "r", "r", "r"]);
    s.tab("7.2 Seção, proteção e queda de tensão", ["Circ.", "S capacidade", "S mínima", "S queda", "S adotada (mm²)", "PE (mm²)", "Iz tab. (A)", "Iz corrigida (A)", "Disjuntor", "DR", "L (m)", "Queda % (limite)", "Situação"], L2, ["", "r", "r", "r", "r", "r", "r", "r", "", "", "r", "r", ""]);
    if (A.circuitos.some(function (c) { return c.dim.estimado; })) s.p("* comprimento ESTIMADO (ponto sem eletroduto traçado até o quadro)." + (A.caboEstimado && A.caboEstimado.pontos ? " Na lista de cabos, os " + A.caboEstimado.pontos + " ponto(s) sem eletroduto somam " + br(A.caboEstimado.depois, 1) + " m de percurso estimado (" + A.caboEstimado.criterio + ")." : ""));
    s.sub("7.3 Memória de cálculo");
    var ordem = A.circuitos.slice().sort(function (x, y) { return y.dim.ib - x.dim.ib; }), escolhidos = [];
    if (ordem[0]) escolhidos.push([ordem[0], "circuito mais carregado"]);
    ["luz", "tug", "tue"].forEach(function (tp) { var c = ordem.filter(function (x) { return x.tipo === tp; })[0]; if (c && !vistos[c.id] && escolhidos.every(function (e) { return e[0].id !== c.id; })) escolhidos.push([c, "circuito de " + (tp === "luz" ? "iluminação" : tp === "tug" ? "tomadas" : "uso específico") + " mais carregado"]); });
    escolhidos.forEach(function (e) { s.calc(e[0].id + " — " + e[0].nome + " (" + e[1] + ")", memoriaCircuito(e[0], A)); });
    s.calc("Alimentador medidor → quadro e disjuntor geral", memoriaAlimentador(A));
    s.sub("7.4 DR, DPS e disjuntor geral");
    s.tab("Dispositivos DR (" + sens(A) + ")", ["DR", "Fases", "Polos", "Circuitos", "Σ IB (A)", "Σ In dos disjuntores (A)", "In do DR (A)"], A.drs.map(function (g) { return [g.id, g.fases, String(g.polos), g.circuitos.join(", "), br(g.somaIb, 2), br(g.somaIn, 0), g.In == null ? "não cabe" : String(g.In)]; }), ["", "", "r", "", "r", "r", "r"]);
    s.p("DR: " + T.DR.item + " — casos: " + ["a", "b", "c", "d"].map(function (k) { return k + ") " + T.DR.casos[k]; }).join("; ") + ". O DR não protege contra sobrecarga: a corrente nominal dele cobre a soma dos disjuntores a jusante, limitada à do geral (" + T.n5410("6.3.6.2.2 a)") + "; critério RA conservador). Grupos de até " + A.criterios.drCircuitosMax.valor + " circuitos.");
    s.p("DPS: " + (A.dps.exigido ? A.dps.regra + "." : "não adotado (" + A.criterios.dpsAQ2.fonte + ")."));
    s.p("Disjuntor geral: " + (A.geral.In ? A.geral.In + " A, " + A.geral.polos + (A.geral.polos === 1 ? " polo" : " polos") : "não verificado") + " (Ig = " + br(A.geral.ib, 2) + " A). Alimentador: " + (A.alimentador.secao ? sec(A.alimentador.secao) + " mm² + PE " + sec(A.alimentador.pe) + " mm², " + br(A.alimentador.comprimento, 1) + " m" + (A.alimentador.provisorio ? " (PROVISÓRIO)" : "") + ", queda " + br(A.alimentador.dv, 2) + " %" : "não verificado") + ".");
    return s;
  }
  function sEletrodutos(A) {
    var T = TB(), s = new Sec("eletrodutos", "8. Eletrodutos"), grupos = {}, ordem = [], porDn = {}, tr = A.grafo && A.grafo.trechos ? A.grafo.trechos : {};
    s.p("DN pelo número de condutores da mesma seção (" + T.OCUPACAO.fonte + "); com seções diferentes no mesmo eletroduto, todos contados como a maior (" + T.OCUPACAO.regra + "). A ficha não traz o diâmetro interno: a taxa de ocupação da " + T.n5410("6.2.11.1.6 a)") + " fica com o fabricante. Caixas e trechos: " + T.ELETRODUTO.texto + ".");
    s.p("Cada ramal do quadro leva no máximo " + A.criterios.circuitosPorEletroduto.valor + " circuito(s) (" + A.criterios.circuitosPorEletroduto.fonte + "); o aparelho de mais de " + A.criterios.pesadoIb.valor + " A vai em eletroduto só dele.");
    Object.keys(A.eletrodutos).forEach(function (t) {
      var e = A.eletrodutos[t], k = [e.circuitos.join(","), e.condutores, e.secaoMaior, e.dnMinimo, e.dn, e.lotado ? 1 : 0].join("|"), g = grupos[k];
      if (!g) { g = grupos[k] = { e: e, n: 0, m: 0, ids: [] }; ordem.push(k); }
      g.n++; g.ids.push(t); g.m += tr[t] ? tr[t].comprimento : 0;
      var dn = e.dn == null ? "?" : String(e.dn); porDn[dn] = (porDn[dn] || 0) + (tr[t] ? tr[t].comprimento : 0);
    });
    s.tab("Eletrodutos agrupados (trechos iguais juntos)", ["Circuitos", "Trechos", "Metros", "Condutores", "Seção maior (mm²)", "DN mínimo (ficha)", "DN no modelo", "Situação"],
      ordem.map(function (k) { var g = grupos[k], e = g.e; return [e.circuitos.join(", "), String(g.n), br(g.m, 2), String(e.condutores), sec(e.secaoMaior), e.dnMinimo == null ? "não cabe em DN 32" : String(e.dnMinimo), e.dn == null ? "-" : String(e.dn), e.lotado ? "LOTADO" : "atende"]; }), ["", "r", "r", "r", "r", "r", "r", ""]);
    s.p("Metros de eletroduto por DN (do modelo): " + Object.keys(porDn).sort(function (a, b) { return a - b; }).map(function (dn) { return "DN " + dn + " = " + br(porDn[dn], 2) + " m"; }).join("; ") + ". Total de trechos: " + Object.keys(A.eletrodutos).length + ".");
    /* trecho enterrado marcado 0,6/1 kV tem de sair assim no memorial, e não como o 450/750 V dos demais */
    var kv = Object.keys(A.cabo1kv || {}).filter(function (t) { return tr[t]; });   /* pelo modelo: o trecho do ramal pode não ter circuito na análise */
    if (kv.length) s.p("Cabo 0,6/1 kV (" + T.n5410("6.2.11.6.1") + "): " + kv.length + " trecho(s), " + br(kv.reduce(function (m, t) { return m + (tr[t] ? tr[t].comprimento : 0); }, 0), 2) + " m de eletroduto marcados com esse cabo. Nos demais trechos, condutor isolado 450/750 V.");
    return s;
  }
  function sQuadro(A) {
    var T = TB(), q = A.quadro, mod = A.modulos, nC = A.circuitos.length, s = new Sec("quadro", "9. Quadro de distribuição"), pol = A.circuitos.reduce(function (x, c) { return x + c.polos; }, 0);
    s.p((q && q.regra ? "Posição: " + q.regra + "." : "Posição: a do modelo" + (q && q.ambNome ? " (" + q.ambNome + ")" : "") + ".") + " Local de fácil acesso, identificado (" + T.n5410("6.5.4.8 e 6.5.4.9") + ").");
    s.tab("Espaços (módulos DIN)", ["Item", "Quantidade", "Módulos"], [
      ["Disjuntores dos circuitos (Σ polos)", String(nC) + " circuito(s)", String(pol)], ["Dispositivos DR (2 módulos cada)", String(A.drs.length), String(A.drs.length * 2)],
      ["DPS", A.dps.exigido ? String(A.dps.quantidade) : "0", String(A.dps.exigido ? A.dps.quantidade : 0)], ["Disjuntor geral", A.geral.polos + " polo(s)", String(A.geral.polos)],
      ["Reserva (" + T.T59.item + ")", String(A.reserva), String(A.reserva)], ["TOTAL", "", String(mod)]], ["", "r", "r"]);
    s.p(A.quadroModelo ? "Quadro escolhido: " + A.quadroModelo.espacos + " espaços, " + (A.quadroModelo.material === "pvc" ? "PVC" : "aço") + ", " + A.quadroModelo.instalacao + (A.quadroModelo.corrente ? ", barramento " + A.quadroModelo.corrente : "") + " (SINAPI " + A.quadroModelo.codigo + ")." :
      q && q.existente && isFinite(q.espacos) && q.espacos >= mod ? "Quadro: quadro do modelo com " + q.espacos + " espaços (comporta " + mod + " módulos com reserva de " + A.reserva + ")." :   /* o quadro já posto comporta: não manda dividir (como a análise) */
      "Quadro: nenhum da SINAPI comporta " + mod + " espaços — dividir em dois quadros.");
    return s;
  }
  function sAterramento(A, opc) {
    var C = A.criterios, en = A.demanda.entrada, s = new Sec("aterramento", "10. Aterramento e equipotencialização");
    s.p("Esquema de aterramento considerado no cálculo: " + (opc.esquemaAterramento ? txt(opc.esquemaAterramento) + " (informado pelo usuário)" : "TN-S a partir do quadro (adotado, critério RA — base do dimensionamento do DPS e do PE)") + ". Tensão fase-neutro de referência " + C.tensaoFN.valor + " V.");
    s.p(en ? "Entrada (" + en.tabela + ", faixa " + en.faixa + "): aterramento em cobre nu " + sec(en.aterramento_mm2) + " mm², " + en.hastes + " haste(s), condutor de proteção " + sec(en.pe_mm2) + " mm². Valores mínimos da CEMIG." : "Entrada: padrão não verificado.");
    s.p("Condutor de proteção (PE) de cada circuito: seção pela " + TB().T58.item + " (seção 7). Todo circuito leva PE e as tomadas e luminárias são ligadas a ele.");
    s.p("Esquema TN-S: neutro e condutor de proteção separados a partir do quadro de distribuição; o neutro é ligado à terra só no padrão de entrada e não volta a ser ligado ao PE dentro da instalação (critério RA, confirmar com a concessionária).");
    s.p("Equipotencialização principal (NBR 5410, 6.4.2.1): barramento de equipotencialização principal (BEP) junto ao padrão de entrada, ao qual se ligam o condutor de aterramento, o PE do alimentador, as tubulações metálicas de água e de gás que entram na edificação e as armaduras do concreto acessíveis. Condutor da ligação equipotencial principal com seção não inferior à metade da do maior condutor de proteção (6.4.4.1.1, por fonte secundária).");
    s.p("Equipotencialização suplementar nos banheiros (critério RA): os elementos condutivos acessíveis do banheiro — tubulação metálica, ralo e esquadria metálica do box, banheira ou hidromassagem metálica — ligados ao PE do circuito do banheiro por condutor de cobre de 2,5 mm², em caixa de equipotencialização local.");
    return s;
  }
  function sNr10(A) {
    var T = TB(), s = new Sec("nr10", "11. NR-10 — itens de segurança do memorial (10.4.9 a–f)"), nDR = A.drs.length, q = A.quadro;
    var conteudo = {
      a: "Proteção contra choques: PE em todos os circuitos (" + T.T58.item + "); DR de " + sens(A) + " em " + A.circuitos.filter(function (c) { return c.dr && c.dr.length; }).length + " circuito(s), agrupados em " + nDR + " dispositivo(s) (" + T.DR.item + "); " + (A.dps && A.dps.exigido ? "DPS no quadro" : "sem DPS (não adotado)") + "; quadro com tampa e advertência. Queimaduras: seção e disjuntor coordenados (" + T.COORD.item + ").",
      b: "Identificação: circuitos " + A.circuitos.map(function (c) { return c.id; }).join(", ") + " identificados no quadro e nos pontos (ver quadro de cargas ELE-01); luz, tomadas e aparelhos em circuitos distintos e separados (NR-10 10.4.3.1; " + T.DIVISAO.luzTomadaSeparados.split(" — ")[0] + ").",
      c: "Restrições de acesso: quadro de distribuição" + (q && q.ambNome ? " em " + q.ambNome : "") + ", centro a " + br(q && q.hm, 2) + " m do piso, de fácil acesso; restrição a pessoas qualificadas e sinalização de impedimento de reenergização: a definir pelo RT.",
      d: "Influências externas: temperatura ambiente de referência " + A.criterios.tempAmbiente.valor + " °C; banheiros, cozinha, área de serviço e externa tratados como locais molhados (DR); classificação das influências (água, corpos sólidos, corrosão) do local: a definir pelo RT.",
      e: "Princípio funcional: disjuntor termomagnético (sobrecarga e curto-circuito), DR de " + sens(A) + " (corrente diferencial-residual), DPS classe " + A.dps.classe + " (sobretensão transitória) e disjuntor geral seccionando a instalação.",
      f: "Compatibilidade: IB ≤ In ≤ Iz em todos os circuitos (" + (A.circuitos.every(function (c) { return c.dim.ok; }) ? "atendido" : "NÃO atendido em " + A.circuitos.filter(function (c) { return !c.dim.ok; }).map(function (c) { return c.id; }).join(", ")) + "); DR com In ≥ soma dos disjuntores a jusante, limitada ao geral; DPS com Uc " + A.dps.uc_V + " V e " + (A.dps.classe === "I" ? "Iimp ≥ " + br(A.dps.iimp_kA, 1) + " kA." : "In " + A.dps.in_kA + " kA.")
    };
    NR10.forEach(function (n) { s.li("NR-10 " + n[2] + " — " + n[1] + ": " + conteudo[n[0]]); });
    s.p("Demais itens aplicáveis ao projeto (NR-10 2026, vigência 01/06/2027): 10.4.1 dispositivos de desligamento com impedimento de reenergização e sinalização; 10.4.2 seccionamento de ação simultânea; 10.4.4 esquema de aterramento definido; 10.4.8 projeto sob responsabilidade de profissional legalmente habilitado; 10.4.13 projeto atualizado como executado.");
    return s;
  }
  function sMateriais(A, opc, mats) {
    var s = new Sec("materiais", "12. Lista de materiais (resumo)"), P = PL();
    if (!mats || !mats.length) { s.p("Lista de materiais: veja a planilha (.xlsx) deste projeto."); return s; }
    s.tab("Materiais por item", ["Item", "Un.", "Quantidade", "Código SINAPI", "Situação"], mats.map(function (m) { return [m.item, m.unidade, m.quantidade === null ? "a definir" : br(m.quantidade, 2), m.codigo || "pendente", m.situacao]; }), ["", "", "r", "", ""]);
    s.p("Quantidades do cálculo (cabo por seção e cor, disjuntores, DR, DPS) e do modelo 3D (eletrodutos, caixas, dispositivos). Detalhe, origem e fonte do preço: planilha .xlsx, aba \"Lista de materiais\". Nada é cobrado duas vezes: o cabo é do projeto de circuitos; o eletroduto, a caixa e o quadro, do modelo.");
    void P; return s;
  }
  function sPendencias(pend) {
    var s = new Sec("pendencias", "13. Pendências e itens sem fonte");
    if (!pend.length) { s.p("Nenhuma pendência registrada."); return s; }
    s.p("Vermelho = sem fonte lida ou a decidir pelo RT; amarelo = aviso ou critério RA a validar. O memorial não diz \"atende\" enquanto houver item vermelho.");
    pend.forEach(function (p) { s.blocos.push({ t: p.nivel === "vermelho" ? "alerta" : "li", x: (p.nivel === "vermelho" ? "[VERMELHO] " : "[AMARELO] ") + p.texto }); });
    return s;
  }
  /* secPend: número da seção de pendências no documento (13 na casa; 14 no modo cascata do QiBuilder) */
  function situacao(pend, secPend) {
    var v = pend.filter(function (p) { return p.nivel === "vermelho"; }).length, a = pend.length - v, sp = secPend || "13";
    return { vermelhos: v, amarelos: a, ok: v === 0, texto: v ? "EMITIDO COM " + v + " ITEM(NS) EM VERMELHO — não atende para assinatura até o RT resolver as pendências da seção " + sp : "Sem item em vermelho; conferir os " + a + " aviso(s) da seção " + sp };
  }
  function sTermo(A, opc, pend, secPend) {
    var s = new Sec("termo", "14. Termo do responsável técnico"), sit = situacao(pend, secPend), rt = txt(opc.responsavel), reg = txt(opc.registro), emp = opc.empresa, nomeEmp = emp && typeof emp === "object" ? txt(emp.nome) : txt(emp);
    s.p("O responsável técnico declara que o cálculo acima segue os métodos e as fontes indicados, com os valores da NBR 5410:2004 sem a Errata 1/2008 (seção 2). Situação nesta emissão: " + sit.texto + ".");
    s.blocos.push({ t: "assin", rt: rt || "[NOME DO RESPONSÁVEL TÉCNICO]", titulo: txt(opc.tituloProfissional) || "[TÍTULO]", reg: reg || "[Nº DO REGISTRO NO CREA/CAU]", empresa: nomeEmp || "RA Engenharia", contratante: txt(opc.contratante || opc.proprietario) || "[NOME DO CONTRATANTE]", local: txt(opc.local) || "[LOCAL]", data: txt(opc.data) || hoje() });
    return s;
  }

  /* ==================================================================== MODO CASCATA — projeto importado do QiBuilder (18/12/2026)
   * A análise vem do adaptador js/qibdocs.js (QibDocs.analisar: A.cascata = true, A.quadros[] em cascata). O caminho da casa (acima)
   * não passa aqui: gerar()/pendencias() desviam no começo e o resto é o mesmo código de saída (montarDoc).
   * ⚠ O QUE ESTE MODO NÃO FAZ, DE PROPÓSITO:
   *   - a demanda NUNCA sai da conta da CEMIG para residência (contaDemanda): é a dos relatórios do QiBuilder; sem relatório = PENDÊNCIA;
   *   - nenhum "atende" sem conferência: valor ausente (FCA, tensão, In, Icc, Icn) sai "não conferido" e vira pendência vermelha;
   *   - DR, DPS e aterramento não vêm no arquivo de fiação do QiBuilder: não se inventa, fica pendente.
   * Os limites e as referências vêm de js/eletabelas.js (test-ele-memorial varre este arquivo atrás de valor de norma digitado). */
  function simQ(v) { return v == null ? "não conferido" : (v ? "atende" : "NÃO atende"); }
  function contaConf(lista) { var r = { ok: 0, nao: 0, nc: 0 }; lista.forEach(function (v) { if (v === true) r.ok++; else if (v === false) r.nao++; else r.nc++; }); return r; }
  function pendenciasCascata(A, opc) {
    opc = opc || {}; var T = TB(), out = [], vistos = {}, i2v = br(T.COORD.i2.valor, 2);
    function add(nivel, texto, secao) { texto = txt(texto).trim(); if (!texto || vistos[nivel + texto]) return; vistos[nivel + texto] = 1; out.push({ nivel: nivel, texto: texto, secao: secao || "" }); }
    if (!A || !A.ok) return out;
    arr(A.quadros).forEach(function (Q) {
      if (!Q.demanda) add("vermelho", "Demanda do " + Q.nome + ": o arquivo não trouxe o relatório \"Cálculo da demanda - " + Q.nome + "\" do QiBuilder — demanda PENDENTE (não se usa a conta da CEMIG para residência num projeto importado)" + (Q.alimentador ? "; o alimentador do " + Q.nome + " não foi conferido pela demanda" : "") + ".", "4");
      Q.circuitos.forEach(function (c) {
        c.problemas.forEach(function (p) { add(p.nivel === "aviso" ? "amarelo" : "vermelho", Q.nome + " circ. " + c.numero + ": " + p.texto, c.alimentador ? "7" : "6"); });
        if (c.reserva) return;
        if (c.conf.i2 == null && c.conf.inIz != null) add("vermelho", Q.nome + " circ. " + c.numero + ": I2 ≤ " + i2v + "·Iz não conferido — o dispositivo de proteção não é disjuntor (\"" + (c.dim.dispositivo || "tipo não lido") + "\") e o arquivo não traz o I2 dele.", "6");
        if (c.conf.dv === false) add("vermelho", Q.nome + " circ. " + c.numero + ": queda de tensão parcial de " + br(c.dim.dvParcial, 2) + " % acima de " + br(T.QUEDA.terminal_pct, 0) + " % no circuito terminal (" + T.n5410(T.QUEDA.item) + ").", "6");
      });
      if (Q.alimentador && !Q.alimentador.noQuadroDeMontante) Q.alimentador.problemas.forEach(function (p) { if (!Q.demanda && /^Demanda do /.test(p.texto)) return; add(p.nivel === "aviso" ? "amarelo" : "vermelho", "Alimentador do " + Q.nome + ": " + p.texto, "7"); });
    });
    var C = A.curto;
    if (!C || C.icc0kA == null) add("vermelho", "Icc presumida no ponto de entrega não informada: capacidade de interrupção dos disjuntores não conferida (não se adota valor padrão) — informe o valor da concessionária na importação.", "8");
    else {
      if (C.Zs == null) add("vermelho", "Icc não calculada: tensão de linha não lida do arquivo — capacidade de interrupção não conferida.", "8");
      arr(C.dispositivos).forEach(function (d) { if (d.ok === false) add("vermelho", "Capacidade de interrupção: " + d.o + " em " + d.onde + " — Icn " + br(d.capKA, 1) + " kA < Icc máx " + br(d.iccKA, 2) + " kA (" + T.n5410("5.3.5.5.1") + "); só vale com proteção de retaguarda coordenada pelo fabricante, que o arquivo não traz.", "8"); });
      var semIcn = arr(C.dispositivos).filter(function (d) { return d.ok == null; }).map(function (d) { return d.onde + " " + d.o; });
      if (semIcn.length) add("vermelho", "Capacidade de interrupção não conferida em " + semIcn.length + " dispositivo(s) (Icn ou Icc do ponto não lida): " + semIcn.join("; ") + ".", "8");
    }
    if (C) arr(C.seletividade).forEach(function (s) {
      if (s.ok === false) add("vermelho", "Seletividade no " + s.quadro + ": o disjuntor de montante (" + s.montante + ", " + s.inMontante + " A) não é maior que o " + s.maiorJusante.nome + " (" + s.maiorJusante.In + " A) — a condição amperimétrica básica falha.", "8");
      else if (s.ok == null) add("amarelo", "Seletividade no " + s.quadro + ": sem disjuntor de montante lido no arquivo — não conferida.", "8");
    });
    add("amarelo", "Seletividade completa (curvas tempo × corrente do fabricante) e suportabilidade térmica do condutor ao curto (" + T.n5410("5.3.5.5.2") + "): não conferidas.", "8");
    /* ⚠ a Icc mínima é pendência PRÓPRIA (revisão 18/12/2026): a coluna que se chamava "Icc mín" era a trifásica com o cabo a 70 °C */
    add("amarelo", (C && C.pendenciaIccMin) || "Icc mínima fase-terra no fim de cada circuito terminal: não calculada — a atuação da proteção por curto mínimo não foi conferida.", "8");
    var O = A.ocupacao || {};
    if (!O.conferido) add("vermelho", "Ocupação dos eletrodutos não conferida: o roteamento da fiação ou a ficha do fabricante não carregou.", "9");
    arr(O.ruim).forEach(function (t) { add("vermelho", "Eletroduto abaixo do DN mínimo do fabricante: " + t + ".", "9"); });
    if (O.fora) add("amarelo", O.fora + " eletroduto(s) de PVC fora da ficha do fabricante (muitos condutores ou seção acima da ficha): ocupação não conferida.", "9");
    if (O.semFio) add("amarelo", O.semFio + " eletroduto(s) de PVC sem fiação roteada pelo arquivo: ocupação não conferida.", "9");
    var CB = A.cabos || {};
    if (CB.pontosSem) add("amarelo", CB.pontosSem + " ponto(s) sem eletroduto até o quadro: cabo ESTIMADO de " + br(CB.estimado, 1) + " m (" + CB.criterio + "). Trace os eletrodutos no QiBuilder para o cabo sair medido.", "10");
    arr(CB.alimSemComprimento).forEach(function (n) { add("amarelo", "Alimentador do " + n + ": o arquivo não traz o comprimento — cabo e impedância do trecho fora da conta.", "10"); });
    add("vermelho", "DR e DPS: o arquivo de fiação do QiBuilder não traz os dispositivos de cada quadro nem os circuitos protegidos por DR — conferir contra a " + T.n5410(T.DR.item) + " e a " + T.n5410(T.DPS.item) + " antes de assinar.", "11");
    add("amarelo", "Aterramento (eletrodo, condutor de aterramento e equipotencialização principal): não vem no arquivo de fiação do QiBuilder — detalhar no projeto do padrão de entrada conforme a concessionária.", "11");
    add("amarelo", "Fator de agrupamento: é o que o QiBuilder calculou e gravou em cada circuito (o OrçaPRO não recontou os circuitos de cada eletroduto/eletrocalha).", "6");
    add("amarelo", "Temperatura ambiente na referência da " + T.T40.item + " (" + T.T40.referencia_C + " °C): o arquivo não traz outra — conferir no local.", "6");
    add("amarelo", "Queda de tensão TOTAL (do ponto de entrega ao ponto mais distante): o arquivo traz a parcial de cada circuito e alimentador; a soma pela cascata não foi refeita.", "7");
    arr(A.pendenciasModelo).forEach(function (t) { add("amarelo", "Orçamento dos eletrodutos de aço: " + t, "13"); });
    arr(A.avisos).forEach(function (t) { add("amarelo", "Leitura do arquivo: " + t, "3"); });
    add("amarelo", "NBR 5410:2004: valores da edição original, sem a Errata 1/2008. Conferir na edição vigente antes de assinar.", "2");
    if (!txt(opc.responsavel)) add("vermelho", "Responsável técnico não informado: nome, título e registro no conselho (placeholders no memorial).", "1");
    else if (!txt(opc.registro)) add("vermelho", "Registro do responsável técnico (CREA/CAU) não informado.", "1");
    if (!txt(opc.obra)) add("vermelho", "Nome da obra não informado.", "1");
    var ord = { vermelho: 0, amarelo: 1 };
    return out.map(function (p, i) { p.i = i; return p; }).sort(function (a, b) { return ord[a.nivel] - ord[b.nivel] || a.i - b.i; }).map(function (p) { delete p.i; return p; });
  }
  function quadrosOrdem(A) { return arr(A.quadros).map(function (Q) { return Q.nome; }).join(" → "); }
  function sIdentQ(A, opc) {
    var s = new Sec("identificacao", "1. Identificação"), emp = opc.empresa, nomeEmp = emp && typeof emp === "object" ? txt(emp.nome) : txt(emp), rt = txt(opc.responsavel), reg = txt(opc.registro);
    s.tab("Dados do projeto", ["Campo", "Informação"], [
      ["Obra", txt(opc.obra) || "[OBRA]"], ["Local", txt(opc.local) || "[ENDEREÇO DA OBRA]"], ["Proprietário / contratante", txt(opc.proprietario || opc.contratante) || "[PROPRIETÁRIO]"],
      ["Responsável técnico", rt ? rt + (txt(opc.tituloProfissional) ? " — " + txt(opc.tituloProfissional) : "") : "[NOME DO RESPONSÁVEL TÉCNICO]"],
      ["Registro", reg || "[Nº DO REGISTRO NO CREA/CAU]"], ["Empresa", nomeEmp || "RA Engenharia"],
      ["Documento", (txt(opc.numero) || "[Nº DO DOCUMENTO]") + " " + (txt(opc.revisao) || "R00")], ["Data", txt(opc.data) || hoje()],
      ["Projeto de origem", "QiBuilder (AltoQi)" + (txt(opc.arquivo || A.arquivo) ? " — arquivo " + txt(opc.arquivo || A.arquivo) : "")]]);
    var R = A.resumo || {}, nT = A.circuitos.filter(function (c) { return !c.alimentador; }).length;
    s.p("Objeto: memorial descritivo e de cálculo da instalação elétrica de baixa tensão (" + (A.tensoes || "tensão não lida") + "), com " + A.quadros.length + " quadro(s) em cascata (" + quadrosOrdem(A) + ") e " + nT + " circuito(s) terminal(is)" + (R.pontos ? ", " + ((R.pontos.luz || 0) + (R.pontos.tomada || 0)) + " pontos de utilização" : "") + ". Projeto lançado no QiBuilder e importado no OrçaPRO, que refez as somas e conferiu o que está marcado em cada seção.");
    return s;
  }
  function sNormasQ(A) {
    var T = TB(), R = RG(), s = new Sec("normas", "2. Normas e referências"), niv = R && R.NIVEIS ? R.NIVEIS : {}, N = T.NORMA;
    s.alerta(N.ressalva);
    s.tab("Referências, situação e nível da fonte", ["Referência", "Uso neste projeto", "Situação da fonte", "Nível"], [
      ["ABNT NBR 5410:2004 — Instalações elétricas de baixa tensão", "coordenação condutor × proteção, capacidade de condução, seção mínima, queda de tensão, curto-circuito, ocupação de eletroduto (itens citados um a um)",
        "edição original (" + N.edicaoLida + "); vigente: " + N.vigente + ". Valor usado com o item", "N"],
      ["IEC 60364-5-52:2009 (Tabelas B.52.2, B.52.4 e B.52.10)", "capacidade de condução acima de 95 mm² (só a célula em que a NBR e a IEC conferem; onde divergem, o menor valor)", "lida em fonte secundária (catálogo de fabricante de cabos que a reproduz)", "A"],
      ["Projeto do QiBuilder (arquivo .qibzip)", "pontos, potências, circuitos, fases, seções, disjuntores, método de instalação, FCA, quedas de tensão parciais, comprimento dos alimentadores e relatórios de demanda", "dado do projeto, lido do arquivo; o dimensionamento é o do QiBuilder e o OrçaPRO confere", "A"],
      ["NR-10 — Segurança em instalações e serviços em eletricidade (texto de 2026, Portaria MTE 737/2026)", "itens do memorial (10.4.9 a–f)", "fonte primária lida; vigência do texto atual: 01/06/2027", "A"],
      ["Fabricantes: " + [T.FONTES.SIL, T.FONTES.PLASTUBOS, T.FONTES.LAPP].join("; "), "diâmetro do cabo, DN mínimo do eletroduto pelo número de condutores, resistência do condutor no curto-circuito", "catálogos públicos lidos na imagem", "A"],
      ["Critério RA", "comprimento estimado do cabo dos pontos sem eletroduto até o quadro", "decisão de projeto, a validar com o RT", "C"]]);
    s.p("Níveis: N = " + (niv.N || "norma lida") + " · A = " + (niv.A || "fonte primária lida") + " · C = " + (niv.C || "critério RA") + " · X = " + (niv.X || "sem fonte lida — conferir") + ".");
    s.p("Critérios de conferência: corrente de projeto IB = S / V (monofásico e bifásico) e IB = S / (√3 · V) (trifásico), S em VA; " + T.n5410(T.COORD.item) + ": " + T.COORD.texto + "; Iz = Iz(" + T.T36.item + " para os métodos A1 a D, " + T.T38.item + " para E, F e G; cobre, PVC 70 °C, " + T.T40.referencia_C + " °C) × FCA lido do QiBuilder × condutores em paralelo; seção mínima " + sec(T.T47.iluminacao) + " mm² iluminação e " + sec(T.T47.forca) + " mm² força (" + T.n5410(T.T47.item) + "); queda de tensão no circuito terminal ≤ " + br(T.QUEDA.terminal_pct, 0) + " % (" + T.n5410(T.QUEDA.item) + ").");
    return s;
  }
  function sOrigemQ(A) {
    var s = new Sec("origem", "3. Origem dos dados e resumo da instalação"), R = A.resumo || {}, p = R.pontos || {};
    s.p("Projeto lançado no QiBuilder (AltoQi) e importado no OrçaPRO" + (A.arquivo ? " a partir do arquivo " + A.arquivo : "") + ". Pontos, potências, circuitos, fases, seções, disjuntores, métodos de instalação, fatores de agrupamento e quedas de tensão são os do projeto original; a demanda é a dos relatórios \"Cálculo da demanda\" do QiBuilder. O OrçaPRO refez as somas e conferiu o que cada seção diz; o que não conferiu está escrito como \"não conferido\" e na seção 14.");
    s.tab("Quadros em cascata", ["Quadro", "Alimentado por", "Alimenta", "Circuitos", "Potência instalada (VA)", "Demanda (kVA)"], A.quadros.map(function (Q) {
      return [Q.nome, Q.alimentadoPor || "ponto de entrega", Q.alimenta.join(", ") || "-", String(Q.circuitos.length), br(Q.total.va, 0), Q.demanda ? br(Q.demanda.totalKVA, 2) + " (QiBuilder)" : "PENDENTE"];
    }), ["", "", "", "r", "r", "r"]);
    s.p("Cadeia: " + (A.cadeia || quadrosOrdem(A)) + ". Pontos: " + (p.luz || 0) + " de iluminação, " + (p.tomada || 0) + " de tomada/força, " + (p.comando || 0) + " comandos. Eletrodutos: " + br(R.eletrodutos_m, 1) + " m; eletrocalhas: " + br(R.eletrocalhas_m, 1) + " m (medidos no traçado do projeto).");
    return s;
  }
  function sDemandaQ(A) {
    var s = new Sec("demanda", "4. Fornecimento e demanda");
    s.p("Tensões de fornecimento lidas do arquivo: " + (A.tensoes || "não lidas") + ".");
    s.p("Demanda: a dos relatórios \"Cálculo da demanda\" que o QiBuilder gera e que vêm no próprio arquivo, quadro a quadro. Quadro sem relatório fica com a demanda PENDENTE: o OrçaPRO não aplica a conta da CEMIG para residência a um projeto importado, nem inventa fator de demanda.");
    A.quadros.forEach(function (Q) {
      if (!Q.demanda) { s.alerta(Q.nome + ": demanda PENDENTE — o arquivo não trouxe o relatório \"Cálculo da demanda - " + Q.nome + "\"." + (Q.alimentador ? " O alimentador do " + Q.nome + " não foi conferido pela demanda." : "")); return; }
      var d = Q.demanda;
      if (d.linhas.length) s.tab(Q.nome + " — fonte: " + d.fonte, ["Tipo de carga", "Instalada (kVA)", "FD (%)", "Demanda (kVA)"], d.linhas.map(function (l) { return [txt(l.tipo), br(l.instaladaKVA, 2), br(l.fdPct, 2), br(l.demandaKVA, 2)]; }).concat([["TOTAL", "", "", br(d.totalKVA, 2)]]), ["", "r", "r", "r"]);
      else s.p(Q.nome + ": demanda " + br(d.totalKVA, 2) + " kVA — fonte: " + d.fonte + " (só o total foi lido).");
    });
    s.p("Padrão de entrada (caixa de medição, poste, ramal): não vem no arquivo de fiação do QiBuilder — detalhar no projeto do padrão de entrada conforme a concessionária.");
    return s;
  }
  function sCargasQ(A) {
    var s = new Sec("cargas", "5. Quadros de cargas");
    s.p("Potências por circuito e por fase somadas pelo OrçaPRO a partir dos pontos do projeto (o quadro alimentado em cascata entra como uma linha, com a carga instalada dele inteira). Fases R, S e T em W.");
    A.quadros.forEach(function (Q) {
      var al = Q.alimentador;
      var lin = Q.circuitos.map(function (c) {
        return [String(c.numero), c.nome + (c.reserva ? " (reserva)" : ""), c.esquema, String(c.tensaoV), br(c.va, 0), br(c.w, 0), c.fases || "-", c.R ? br(c.R, 0) : "", c.S ? br(c.S, 0) : "", c.T ? br(c.T, 0) : "",
          c.dim.ib == null ? "-" : br(c.dim.ib, 1), sec(c.dim.secao), c.dim.In == null ? "-" : String(c.dim.In), c.dim.curva || "-", c.dim.icnKA == null ? "-" : br(c.dim.icnKA, 1), c.dim.dvParcial == null ? "-" : br(c.dim.dvParcial, 2),
          c.problemas.length ? c.problemas.map(function (p) { return p.texto; }).join(" ") : "sem observação"];
      });
      lin.push(["TOTAL", "", "", "", br(Q.total.va, 0), br(Q.total.w, 0), "", br(Q.total.R, 0), br(Q.total.S, 0), br(Q.total.T, 0), "", "", "", "", "", "", "desequilíbrio entre fases " + br(Q.desequilibrioPct, 1) + " %"]);
      s.tab("Quadro " + Q.nome + (Q.alimentadoPor ? " — alimentado pelo " + Q.alimentadoPor : " — raiz da cascata") + (al ? " · alimentador " + sec(al.secao) + " mm², disjuntor " + (al.disjuntor.nome || (al.disjuntor.In + " A")) : "") + (Q.demanda ? " · demanda " + br(Q.demanda.totalKVA, 2) + " kVA (QiBuilder)" : " · demanda PENDENTE"),
        ["Circ.", "Descrição", "Esquema", "Tensão (V)", "Pot. (VA)", "Pot. (W)", "Fases", "R (W)", "S (W)", "T (W)", "IB (A)", "Seção (mm²)", "Disj. (A)", "Curva", "Icn (kA)", "ΔV parc. (%)", "Observação do OrçaPRO"],
        lin, ["", "", "", "r", "r", "r", "", "r", "r", "r", "r", "r", "r", "", "r", "r", ""]);
    });
    return s;
  }
  function sDimQ(A) {
    var T = TB(), s = new Sec("dimensionamento", "6. Dimensionamento circuito a circuito"), i2v = br(T.COORD.i2.valor, 2), tot = { ok: 0, nao: 0, nc: 0 }, nFca = 0, nC = 0;
    s.p(T.n5410(T.COORD.item) + ": " + T.COORD.texto + ". Iz = Iz,tabela × FCA × condutores em paralelo. Premissa para b): disjuntor NBR NM 60898 (I2 = " + i2v + "·In — " + T.COORD.i2.fonte + "); com ela, b) equivale a In ≤ Iz. Dispositivo que não é disjuntor: b) fica \"não conferido\". " +
      "Acima de 95 mm², as Tabelas 36 e 38 só usam células em que o texto da NBR 5410:2004 confere com a IEC 60364-5-52:2009; onde as duas divergem vale o menor valor; método D acima de 95 mm² fica não conferido. Circuitos de reserva não entram (sem carga definida). O limite de queda de tensão é do circuito terminal; no alimentador o valor só é mostrado.");
    A.quadros.forEach(function (Q) {
      var lin = [];
      Q.circuitos.forEach(function (c) {
        nC++; if (c.dim.fcaLido != null) nFca++;
        if (c.reserva) return;
        var k = c.conf, cp = c.dim.cap, ct = contaConf([k.ibIn, k.inIz].concat(c.alimentador ? [] : [k.dv]));
        tot.ok += ct.ok; tot.nao += ct.nao; tot.nc += ct.nc;
        lin.push([String(c.numero), c.nome, c.dim.ib == null ? "-" : br(c.dim.ib, 1), c.dim.In == null ? "-" : String(c.dim.In), sec(c.dim.secao), cp ? cp.ref : (c.dim.metodo || "-"), cp ? String(cp.n) : "-", cp ? br(cp.izTabela, 1) + " (" + cp.tabela + ")" : "-",
          c.dim.fcaLido == null ? "não lido" : br(c.dim.fcaLido, 2), cp ? br(cp.iz, 1) : "-", simQ(k.ibIn), simQ(k.inIz), simQ(k.i2), c.dim.dvParcial == null ? "-" : br(c.dim.dvParcial, 2) + (c.alimentador ? " (alimentador: sem limite aplicado)" : " " + simQ(k.dv))]);
      });
      s.tab(Q.nome, ["Circ.", "Descrição", "IB (A)", "In (A)", "Seção (mm²)", "Mét.", "Carreg.", "Iz,tab (A)", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + i2v + "·Iz", "ΔV parc. (%)"], lin, ["", "", "r", "r", "r", "", "r", "r", "r", "r", "", "", "", "r"]);
    });
    A.quadros.forEach(function (Q) { if (Q.alimentador && !Q.alimentador.noQuadroDeMontante) { nC++; if (Q.alimentador.fcaLido != null) nFca++; } });
    s.p("Resumo: " + tot.ok + " verificação(ões) atendida(s), " + tot.nao + " não atendida(s), " + tot.nc + " não conferida(s) (sem método/tabela ou sem dado no arquivo). FCA lido do QiBuilder em " + nFca + " de " + nC + " circuito(s) (terminais e alimentadores).");
    return s;
  }
  function sAlimQ(A) {
    var T = TB(), s = new Sec("alimentadores", "7. Alimentadores dos quadros em cascata"), i2v = br(T.COORD.i2.valor, 2);
    s.p("Cada quadro tem o seu alimentador, conferido pela DEMANDA do quadro alimentado (a do relatório do QiBuilder), não pela carga instalada: IB = demanda / (√3 · V). Sem relatório de demanda o alimentador fica não conferido. O disjuntor do alimentador está no quadro de montante (o da raiz, no ponto de entrega).");
    var lin = A.quadros.filter(function (Q) { return Q.alimentador; }).map(function (Q) {
      var a = Q.alimentador, cp = a.cap;
      return [Q.nome, a.de, a.esquema, sec(a.secao) + (a.paralelos > 1 ? " × " + a.paralelos : ""), a.comprimento == null ? "não lido" : br(a.comprimento, 2), (a.disjuntor.nome || "-"), Q.demanda ? br(Q.demanda.totalKVA, 2) : "PENDENTE",
        a.ib == null ? "-" : br(a.ib, 1), cp ? cp.ref + ", " + cp.n + " carreg." : "-", a.fcaLido == null ? "não lido" : br(a.fcaLido, 2), cp ? br(cp.iz, 1) : "-", simQ(a.conf.ibIn), simQ(a.conf.inIz), simQ(a.conf.i2), a.dvParcial == null ? "-" : br(a.dvParcial, 2)];
    });
    if (lin.length) s.tab("Alimentadores", ["Quadro alimentado", "Sai de", "Esquema", "Seção (mm²)", "Comprimento (m)", "Disjuntor", "Demanda (kVA)", "IB (A)", "Método", "FCA (QiBuilder)", "Iz (A)", "IB ≤ In", "In ≤ Iz", "I2 ≤ " + i2v + "·Iz", "ΔV parc. (%)"], lin, ["", "", "", "r", "r", "", "r", "r", "", "r", "r", "", "", "", "r"]);
    else s.p("Nenhum alimentador lido no arquivo (quadro único).");
    A.quadros.forEach(function (Q) { var a = Q.alimentador; if (a && a.problemas.length) s.alerta("Alimentador do " + Q.nome + ": " + a.problemas.map(function (p) { return p.texto; }).join(" ")); });
    s.p("Queda de tensão: o arquivo traz a parcial de cada alimentador e de cada circuito; a total (do ponto de entrega ao ponto mais distante, somando a cascata) não foi refeita — pendência na seção 14.");
    return s;
  }
  function sCurtoQ(A) {
    var T = TB(), s = new Sec("curto", "8. Curto-circuito, capacidade de interrupção e seletividade"), C = A.curto;
    if (!C) { s.alerta("Curto-circuito não calculado: o motor (js/qibeletrica.js) não carregou — capacidade de interrupção e seletividade não conferidas."); return s; }
    if (C.icc0kA == null) s.alerta("Icc presumida no ponto de entrega não informada: a capacidade de interrupção dos disjuntores fica NÃO CONFERIDA (não se adota valor padrão). Informe o valor da concessionária na importação.");
    else s.p("Icc presumida no ponto de entrega: " + br(C.icc0kA, 2) + " kA (informada na importação); VL = " + br(C.VL, 0) + " V. Curto trifásico simétrico. Fator de tensão c = " + br(C.cMax || 1, 2) + " (" + (C.fonteC || "sem fator") + ") na Icc máxima. Zs = c · VL / (√3 · Icc0) = " + br(C.Zs * 1000, 2) + " mΩ. Resistência do cabo R = r · L / (1000 · n), r em Ω/km da " + T.FONTES.LAPP + ", cobre, a menor entre as classes 2 e 5 a 20 °C para a Icc máxima e a maior corrigida para " + T.RESISTENCIA.tCondutor + " °C para a trifásica informativa; L é o comprimento que o QiBuilder grava em cada alimentador. " +
      "Icc máx = c · VL / (√3 · √(Zs² + ΣR²)): Zs tomada toda reativa e a reatância dos cabos desprezada (sem fonte para ela) — as duas hipóteses dão a maior corrente, o lado seguro para a capacidade de interrupção. Icc trifásica a 70 °C = VL / (√3 · (VL/(√3·Icc0) + ΣR70)), só informativa — NÃO é a Icc mínima: a mínima fase-terra no fim de cada circuito fica pendente (seção 14). Cada disjuntor é comparado com a Icc máx do quadro onde está instalado (o do alimentador, com a do quadro de montante).");
    s.tab("Icc por quadro", ["Quadro", "Alimentado por", "Trecho (seção × comprimento)", "R20 trecho (mΩ)", "Icc máx (kA)", "Icc trifásica a 70 °C (informativa) (kA)", "Observação"], C.quadros.map(function (q) {
      var t = q.trecho; return [q.nome, q.pai, (t.S ? sec(t.S) + " mm²" + (t.n > 1 ? " ×" + t.n : "") : "-") + " × " + (t.L ? br(t.L, 2) + " m" : "-"), br(t.Rmin * 1000, 3), q.iccMaxKA != null ? br(q.iccMaxKA, 2) : "não calculada", q.iccMinKA != null ? br(q.iccMinKA, 2) : "não calculada", txt(t.nota)];
    }), ["", "", "", "r", "r", "r", ""]);
    var ct = contaConf(arr(C.dispositivos).map(function (d) { return d.ok; }));
    s.p("Capacidade de interrupção (Icn do disjuntor ≥ Icc máx no ponto, " + T.n5410("5.3.5.5.1") + "): " + ct.ok + " atende(m), " + ct.nao + " não atende(m), " + ct.nc + " não conferido(s) de " + arr(C.dispositivos).length + ". A norma admite Icn menor só com proteção de retaguarda a montante coordenada pelo fabricante: essa associação não vem no arquivo e não foi conferida — sem ela, o \"NÃO atende\" vale.");
    var ruins = arr(C.dispositivos).filter(function (d) { return d.ok === false; });
    if (ruins.length) s.tab("Dispositivos que não atendem", ["Onde", "Dispositivo", "In (A)", "Icn (kA)", "Icc máx (kA)", "Situação"], ruins.map(function (d) { return [d.onde, d.o, d.In == null ? "-" : String(d.In), br(d.capKA, 1), br(d.iccKA, 2), "NÃO atende"]; }), ["", "", "r", "r", "r", ""]);
    s.p("Seletividade amperimétrica básica (In do disjuntor de montante maior que o de cada disjuntor do quadro alimentado). É condição necessária, não suficiente: a seletividade completa pede as curvas do fabricante e fica pendente.");
    s.tab("Seletividade básica", ["Quadro", "Disjuntor de montante", "In montante (A)", "Maior a jusante", "In (A)", "Situação"], arr(C.seletividade).map(function (x) {
      return [x.quadro, x.montante || "-", x.inMontante == null ? "-" : String(x.inMontante), x.maiorJusante.nome, String(x.maiorJusante.In), simQ(x.ok)];
    }), ["", "", "r", "", "r", ""]);
    return s;
  }
  function sOcupQ(A) {
    var T = TB(), s = new Sec("eletrodutos", "9. Eletrodutos e ocupação"), O = A.ocupacao || {};
    s.p(T.n5410(T.ELETRODUTO.item) + ": " + T.ELETRODUTO.texto + ". A ficha do fabricante (" + T.OCUPACAO.fonte + ") não dá o diâmetro interno: a conferência usa o DN mínimo que ela indica para o número de condutores (todos contados como a maior seção do trecho — " + T.OCUPACAO.regra + "). Só eletroduto de PVC; aço e eletrocalha ficam fora. A fiação de cada trecho é a do roteamento da prancha (do quadro ao ponto pelos condutos do arquivo).");
    if (!O.conferido) { s.alerta("Ocupação NÃO conferida: o roteamento da fiação ou a ficha do fabricante não carregou."); return s; }
    s.p("Eletrodutos de PVC com fiação roteada: " + O.n + " · atendem o DN mínimo: " + O.ok + " · abaixo do mínimo: " + O.ruim.length + " · fora da ficha (não conferidos): " + O.fora + (O.semFio ? " · sem fiação roteada (não conferidos): " + O.semFio : "") + ".");
    O.ruim.slice(0, 40).forEach(function (t) { s.alerta("Abaixo do mínimo: " + t); });
    if (O.ruim.length > 40) s.alerta("… e mais " + (O.ruim.length - 40) + " eletroduto(s) abaixo do mínimo.");
    return s;
  }
  function sCabosQ(A) {
    var s = new Sec("cabos", "10. Cabos"), CB = A.cabos || {}, ks = Object.keys(CB.porSecao || {}).map(Number).sort(function (a, b) { return a - b; });
    s.p("Cabo dos circuitos terminais MEDIDO nos condutos do projeto: comprimento de cada trecho de eletroduto/eletrocalha por onde a fiação do circuito passa (do quadro a cada ponto e do interruptor à luminária) × o número de condutores (fases, neutro, proteção e retornos). Pontos sem eletroduto até o quadro: cabo ESTIMADO (" + txt(CB.criterio) + "). Alimentadores: o comprimento que o QiBuilder grava em cada um × condutores. Sem perdas nem sobras.");
    s.tab("Metros de cabo por seção", ["Seção (mm²)", "Medido nos condutos (m)", "Estimado (m)", "Alimentadores (m)", "Total (m)"], ks.map(function (k) { var x = CB.porSecao[k]; return [sec(k), br(x.medido, 1), br(x.estimado, 1), br(x.alimentadores, 1), br(x.medido + x.estimado + x.alimentadores, 1)]; })
      .concat([["TOTAL", br(CB.medido, 1), br(CB.estimado, 1), br(CB.alimentadores, 1), br(CB.medido + CB.estimado + CB.alimentadores, 1)]]), ["r", "r", "r", "r", "r"]);
    if (CB.pontosSem) s.alerta(CB.pontosSem + " ponto(s) sem eletroduto até o quadro: " + br(CB.estimado, 1) + " m de cabo ESTIMADO (critério RA). Trace os eletrodutos no QiBuilder para o cabo sair medido.");
    if (arr(CB.alimSemComprimento).length) s.alerta("Alimentador sem comprimento no arquivo (cabo fora da soma): " + CB.alimSemComprimento.join(", ") + ".");
    return s;
  }
  function sProtecaoQ(A) {
    var T = TB(), s = new Sec("protecao", "11. DR, DPS e aterramento");
    s.alerta("DR e DPS NÃO conferidos: o arquivo de fiação do QiBuilder não traz os dispositivos de cada quadro nem a lista de circuitos protegidos por DR. Conferir contra a " + T.n5410(T.DR.item) + " (casos: " + ["a", "b", "c", "d"].map(function (k) { return k + ") " + T.DR.casos[k]; }).join("; ") + ") e a " + T.n5410(T.DPS.item) + " antes de assinar.");
    s.p("Aterramento (eletrodo, condutor de aterramento, equipotencialização principal) e esquema de aterramento: não vêm no arquivo de fiação — detalhar no projeto do padrão de entrada conforme a concessionária. Circuitos com esquema \"+T\" no quadro de cargas levam condutor de proteção (lido do arquivo).");
    return s;
  }
  function sNr10Q(A) {
    var T = TB(), s = new Sec("nr10", "12. NR-10 — itens de segurança do memorial (10.4.9 a–f)"), nOk = A.circuitos.filter(function (c) { return !c.reserva && c.conf.ibIn === true && c.conf.inIz === true; }).length, nT = A.circuitos.filter(function (c) { return !c.reserva; }).length;
    var conteudo = {
      a: "condutor de proteção nos circuitos com esquema \"+T\" (lido do arquivo); DR e DPS não lidos do arquivo — a definir e conferir pelo RT (seção 11).",
      b: "circuitos numerados por quadro (" + quadrosOrdem(A) + "), com descrição, no quadro de cargas (seção 5).",
      c: "restrições de acesso aos quadros e sinalização de impedimento de reenergização: a definir pelo RT.",
      d: "temperatura ambiente na referência da " + T.T40.item + " (" + T.T40.referencia_C + " °C) e fatores de agrupamento do QiBuilder; classificação das influências externas do local: a definir pelo RT.",
      e: "disjuntores termomagnéticos (sobrecarga e curto-circuito) lidos do arquivo, com a corrente nominal e a capacidade de interrupção de cada um; DR e DPS: não lidos.",
      f: "IB ≤ In ≤ Iz conferido em " + nOk + " de " + nT + " circuito(s) com carga (seção 6); capacidade de interrupção e seletividade na seção 8" + (A.curto && A.curto.icc0kA == null ? " (não conferida: falta a Icc do ponto de entrega)" : "") + "."
    };
    NR10.forEach(function (n) { s.li("NR-10 " + n[2] + " — " + n[1] + ": " + conteudo[n[0]]); });
    return s;
  }
  function sQuantQ(A) {
    var s = new Sec("materiais", "13. Quantitativos"), Q = A.quantitativos || {};
    function tab(tit, m, un, dec) { var ks = Object.keys(m || {}).sort(); if (!ks.length) return; s.tab(tit, ["Item", "Quant. (" + un + ")"], ks.map(function (k) { return [k, br(m[k], dec || 0)]; }), ["", "r"]); }
    tab("Luminárias / pontos de luz", Q.luminarias, "un"); tab("Tomadas e pontos de força", Q.tomadas, "un"); tab("Interruptores e comandos", Q.comandos, "un");
    tab("Caixas e conduletes de passagem", Q.caixas, "un"); tab("Eletrodutos", Q.eletrodutos, "m", 1); tab("Eletrocalhas", Q.eletrocalhas, "m", 1); tab("Acessórios de eletrocalha", Q.acessoriosEletrocalha, "un");
    s.p("Comprimentos medidos no traçado do projeto (eixo, com as descidas verticais até cada caixa), sem perdas nem sobras. Cabos: seção 10. Códigos SINAPI: no orçamento do modelo, depois de \"Colocar no modelo\" (nenhum código é atribuído aqui).");
    return s;
  }
  function gerarCascata(A, opc) {
    var titulo0 = "Memorial descritivo e de cálculo — instalações elétricas";
    if (!A || !A.ok || !arr(A.circuitos).length) return { ok: false, motivo: A && A.motivo ? A.motivo : "Sem circuitos no projeto importado.", titulo: titulo0, secoes: [], html: "", texto: "", pendencias: [], indefinidos: 0 };
    var pend = pendenciasCascata(A, opc);
    var sp = sPendencias(pend); sp.titulo = "14. Pendências e itens sem fonte"; sp.blocos.forEach(function (b) { if (b.t === "p") b.x = b.x.replace("enquanto houver item vermelho", "para assinatura enquanto houver item vermelho"); });
    var st = sTermo(A, opc, pend, "14"); st.titulo = "15. Termo do responsável técnico";
    var secs = [sIdentQ(A, opc), sNormasQ(A), sOrigemQ(A), sDemandaQ(A), sCargasQ(A), sDimQ(A), sAlimQ(A), sCurtoQ(A), sOcupQ(A), sCabosQ(A), sProtecaoQ(A), sNr10Q(A), sQuantQ(A), sp, st];
    var R = montarDoc(secs, pend, opc, titulo0, "14", true);
    R.materiais = []; R.cascata = true;
    return R;
  }

  /* ------------------------------------------------------------------ SAÍDA */
  var CSS = "body{font:10.5pt/1.5 'Segoe UI',Helvetica,Arial,sans-serif;max-width:980px;margin:24px auto;padding:0 18px;color:#1d2733}" +
    "h1{font-size:19pt;margin:0 0 4px;color:#0F2740}h2{font-size:13.5pt;margin:26px 0 8px;color:#0F2740;border-bottom:2px solid #A89868;padding-bottom:3px}h3{font-size:11pt;margin:14px 0 4px;color:#0F2740}" +
    "table{border-collapse:collapse;width:100%;margin:8px 0 12px;font-size:9pt}th{background:#0F2740;color:#fff;padding:4px 6px;text-align:left}td{border:1px solid #cbd5e1;padding:3px 6px;vertical-align:top}" +
    "td.r,th.r{text-align:right}tr:nth-child(even) td{background:#f4f6f9}.cap{font-size:9.5pt;color:#475569;margin:10px 0 0;font-weight:600}" +
    "pre.calc{background:#f4f6f9;border-left:3px solid #A89868;padding:8px 10px;font:9pt/1.4 Consolas,'Courier New',monospace;white-space:pre-wrap;margin:4px 0 12px}" +
    ".alerta{background:#fbefed;border-left:4px solid #a3352b;color:#7a1f18;padding:7px 10px;border-radius:4px;margin:8px 0}.aviso{background:#fff3cd;padding:8px 10px;border-radius:4px}" +
    "li.v{color:#7a1f18}.sit{font-weight:700}.assin{display:flex;gap:40px;margin-top:40px}.assin div{flex:1;border-top:1px solid #1d2733;padding-top:4px;font-size:9.5pt}" +
    ".capa{border-bottom:3px solid #0F2740;padding-bottom:10px;margin-bottom:10px}nav ol{columns:2;font-size:9.5pt}@media print{h2{page-break-after:avoid}table{page-break-inside:auto}tr{page-break-inside:avoid}body{margin:0 auto}}";
  function htmlBloco(b) {
    if (b.t === "p") return "<p>" + esc(b.x) + "</p>";
    if (b.t === "li") return "<ul><li>" + esc(b.x) + "</li></ul>";
    if (b.t === "alerta") return "<div class=\"alerta\">" + esc(b.x) + "</div>";
    if (b.t === "sub") return "<h3>" + esc(b.x) + "</h3>";
    if (b.t === "tab") return "<div class=\"cap\">" + esc(b.titulo) + "</div><table><thead><tr>" + b.cab.map(function (h, i) { return "<th" + (b.alin[i] === "r" ? " class=\"r\"" : "") + ">" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      b.linhas.map(function (l) { return "<tr>" + l.map(function (c, i) { return "<td" + (b.alin[i] === "r" ? " class=\"r\"" : "") + ">" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
    if (b.t === "calc") return "<div class=\"cap\">" + esc(b.titulo) + "</div><pre class=\"calc\">" + esc(b.linhas.join("\n")) + "</pre>";
    if (b.t === "assin") return "<div class=\"assin\"><div><b>" + esc(b.rt) + "</b><br>" + esc(b.titulo) + " — " + esc(b.reg) + "<br>" + esc(b.empresa) + "</div><div><b>" + esc(b.contratante) + "</b><br>Contratante</div></div><p>" + esc(b.local) + ", " + esc(b.data) + ".</p>";
    return "";
  }
  function textoBloco(b) {
    if (b.t === "p" || b.t === "alerta") return b.x;
    if (b.t === "li") return "- " + b.x;
    if (b.t === "sub") return "\n" + b.x;
    if (b.t === "tab") return b.titulo + "\n" + b.cab.join(" | ") + "\n" + b.linhas.map(function (l) { return l.join(" | "); }).join("\n");
    if (b.t === "calc") return b.titulo + "\n" + b.linhas.join("\n");
    if (b.t === "assin") return b.rt + " — " + b.titulo + " — " + b.reg + " — " + b.empresa + "\nContratante: " + b.contratante + "\n" + b.local + ", " + b.data + ".";
    return "";
  }
  function gerar(A, opc) {
    opc = opc || {};
    /* ⚠ projeto importado do QiBuilder (vários quadros em cascata, demanda dos relatórios dele): outro conjunto de seções, a mesma saída */
    if (A && A.cascata) return gerarCascata(A, opc);
    var titulo0 = "Memorial descritivo e de cálculo — instalações elétricas";
    if (!A || !A.ok || !arr(A.circuitos).length) return { ok: false, motivo: A && A.motivo ? A.motivo : "Sem circuitos analisados: rode \"Circuitos e quadro\" antes do memorial.", titulo: titulo0, secoes: [], html: "", texto: "", pendencias: [], indefinidos: 0 };
    var P = PL(), mats = opc.materiais || null;
    if (!mats && P && P.materiais) { try { mats = P.materiais(A, opc); } catch (e) { mats = null; } }
    var o2 = {}; Object.keys(opc).forEach(function (k) { o2[k] = opc[k]; }); o2.materiais = mats || [];
    var pend = pendencias(A, o2);
    var secs = [sIdent(A, o2, pend), sNormas(A), sFornecimento(A), sCargas(A, o2), sDivisao(A), sDemanda(A), sDimensionamento(A), sEletrodutos(A), sQuadro(A), sAterramento(A, o2), sNr10(A), sMateriais(A, o2, mats), sPendencias(pend), sTermo(A, o2, pend)];
    var R = montarDoc(secs, pend, opc, titulo0, "13", false);
    R.materiais = mats || [];
    return R;
  }
  /* a saída comum (capa, sumário, html, texto, limpeza de indefinidos) — a da casa sai byte a byte igual à de antes do modo cascata */
  function montarDoc(secs, pend, opc, titulo0, secPend, capaCompleta) {
    var T = TB(), sit = situacao(pend, secPend), data = txt(opc.data) || hoje();
    var titulo = titulo0 + (opc.obra ? " — " + txt(opc.obra) : "");
    var indef = 0;
    function limpa(s) { s = txt(s); if (RE_INDEF.test(s)) { indef++; return s.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]"); } return s; }
    /* limpeza dos textos (nunca "undefined"/"NaN" no documento) */
    secs.forEach(function (s) {
      s.blocos.forEach(function (b) {
        if (b.x != null) b.x = limpa(b.x);
        if (b.titulo != null) b.titulo = limpa(b.titulo);
        if (b.linhas) b.linhas = b.linhas.map(function (l) { return Array.isArray(l) ? l.map(limpa) : limpa(l); });
        if (b.cab) b.cab = b.cab.map(limpa);
      });
      s.itens = itensDe(s);
    });
    var cap = "<div class=\"capa\">" + (opc.logo ? "<img src=\"" + esc(opc.logo) + "\" alt=\"\" style=\"max-height:56px;float:right\">" : "") + "<h1>" + esc(titulo) + "</h1><div>" + esc((txt(opc.numero) ? opc.numero + " " : "") + (txt(opc.revisao) || "R00") + " — " + data) + "</div>" +
      (capaCompleta ? "<p>" + [["Obra", txt(opc.obra) || "[OBRA]"], ["Local", txt(opc.local) || "[ENDEREÇO DA OBRA]"], ["Responsável técnico", (txt(opc.responsavel) || "[NOME DO RESPONSÁVEL TÉCNICO]") + (txt(opc.registro) ? " — " + txt(opc.registro) : "")]].map(function (x) { return "<b>" + esc(x[0]) + ":</b> " + esc(x[1]); }).join("<br>") + "</p>" : "") +
      "<p class=\"sit\" style=\"color:" + (sit.ok ? "#1b6e3c" : "#a3352b") + "\">" + esc(sit.texto) + "</p></div>";
    var nav = (capaCompleta ? "<h2 id=\"s-sumario\">Sumário</h2>" : "") + "<nav><ol>" + secs.map(function (s) { return "<li><a href=\"#s-" + s.id + "\">" + esc(s.titulo.replace(/^\d+\.\s*/, "")) + "</a></li>"; }).join("") + "</ol></nav>";
    var corpo = secs.map(function (s) { return "<h2 id=\"s-" + s.id + "\">" + esc(s.titulo) + "</h2>" + s.blocos.map(htmlBloco).join(""); }).join("");
    var html = "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + esc(titulo) + "</title><style>" + CSS + "</style></head><body>" + cap +
      "<p class=\"aviso\">" + esc(T.NORMA.ressalva) + "</p>" + nav + corpo + "</body></html>";
    var texto = titulo + "\n" + (txt(opc.numero) ? opc.numero + " " : "") + (txt(opc.revisao) || "R00") + " — " + data + "\n" + sit.texto + "\n\n" + secs.map(function (s) { return s.titulo + "\n" + s.blocos.map(textoBloco).join("\n"); }).join("\n\n");
    return { ok: true, titulo: titulo, secoes: secs.map(function (s) { return { id: s.id, titulo: s.titulo, itens: s.itens, blocos: s.blocos }; }), html: html, texto: texto, pendencias: pend, situacao: sit, indefinidos: indef };
  }

  var EleMemorial = { VERSAO: 1, gerar: gerar, pendencias: pendencias, referencias: referencias, memoriaCircuito: memoriaCircuito, memoriaAlimentador: memoriaAlimentador, contaDemanda: contaDemanda,
    quedaTerminal: quedaTerminal, secaoCapacidade: secaoCapacidade, secaoQueda: secaoQueda, situacao: situacao, simQ: simQ };
  global.EleMemorial = EleMemorial;
  if (typeof module !== "undefined" && module.exports) module.exports = EleMemorial;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
