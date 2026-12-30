/* =====================================================================
 * elecircuitos.js — CIRCUITOS, QUADRO, CONDUTORES E ELETRODUTOS (frente E2, 21/10/2026). Motor PURO, ES5, Node-testável.
 *
 * Sobre os PONTOS da frente E1 (js/eleauto.js: luz, TUG, TUE e interruptor por ambiente) este motor:
 *   1. DIVIDE em circuitos — iluminação separada de tomadas (4.2.5.5), aparelho > 10 A em circuito independente (9.5.3.1),
 *      tomadas de cozinha/copa/serviço em circuitos só delas (9.5.3.2); o motor NÃO usa a exceção da 9.5.3.3 (luz + tomada).
 *      Limite por circuito quando a norma não fixa = critério RA declarado (luz IB ≤ 10 A, TUG IB ≤ 16 A e ≤ 8 pontos).
 *   2. POSICIONA o quadro (regra RA declarada: térreo, fora de banheiro/serviço/área externa, perto do centro de carga, 1,50 m)
 *      e calcula a potência INSTALADA e a DEMANDADA (CEMIG ND-5.1 8.2.3, Tabelas 10, 12 e 13) e o PADRÃO DE ENTRADA
 *      (ND-5.1 4.5.1 e Tabelas 1/2).
 *   3. DIMENSIONA cada circuito: IB; método pela Tabela 33 (a pior aplicação do percurso — 6.2.5.8); Iz pela Tabela 36 com os
 *      fatores das Tabelas 40 (temperatura) e 42 (agrupamento, o eletroduto mais cheio do percurso); seção mínima (Tabela 47);
 *      queda de tensão (6.2.7: ≤ 4 % no terminal, ≤ 5 % do ponto de entrega); disjuntor com IB ≤ In ≤ Iz (5.3.4.1); DR 30 mA
 *      onde a 5.1.3.2.2 exige; DPS no quadro (5.4.2.1.1 + Tabela 49); PE pela Tabela 58; reserva do quadro (Tabela 59).
 *   4. TRAÇA os eletrodutos que faltam (js/eletracado.js) e escolhe o DN pelo número de condutores (fabricante).
 *   5. ORÇA cabo por seção e cor, disjuntores, DR e DPS (SINAPI MG 06/2026) — o eletroduto, a caixa de passagem e o QUADRO
 *      já são orçados pelas instalações (js/biminst.js), o dispositivo e a caixa do ponto pela E1: nada é cobrado duas vezes.
 *
 * O PROJETO fica gravado no QUADRO (família ra-quadro-distribuicao, parâmetro de instância Projeto_eletrico = JSON em texto —
 * o Firestore não aceita lista dentro de lista) e o circuito de cada ponto no parâmetro Circuito da família (o usuário troca
 * em Propriedades e o motor respeita). O auditor (js/elecircauditor.js) confere o que está GRAVADO contra a norma.
 *
 *   EleCircuitos.analisar({ estado, avaliarFam, criterios }) → { ok, motivo?, pontos[], circuitos[], quadro, fornecimento, demanda,
 *        alimentador, geral, drs[], dps, quadroModelo, eletrodutos{}, projeto, projetoGravado, pendencias[], avisos[], criterios }
 *   EleCircuitos.lancar({ estado, avaliarFam, criterios, loteId, tracar: true }) → { ok, lote (UM Ctrl+Z), ops, analise, resumo,
 *        avisos[], pendencias[] }   — idempotente: rodar de novo sem mudança = nenhuma op.
 *   EleCircuitos.servicosOrc(estado, avaliarFam) → linhas para o js/orcmodelo.js (cabos, disjuntores, DR, DPS)
 * NBR 5410:2004 lida numa cópia NÃO licenciada à RA (versão corrigida de 2008): só valores com o item (js/eletabelas.js).
 * Teste: node tools/test-ele-circuitos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function RG() { return dep("EleRegras", "./eleregras.js"); }
  function EA() { return dep("EleAuto", "./eleauto.js"); }
  function ESA() { return dep("EsqAuto", "./esqauto.js"); }
  function TR() { return dep("EleTracado", "./eletracado.js"); }
  function CEST() { return dep("EleCaboEst", "./elecaboest.js"); }
  function EI() { return dep("EletIlum", "./eletilum.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function d2(a, b) { var x = a[0] - b[0], z = a[1] - b[1]; return Math.sqrt(x * x + z * z); }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  /* eletrica-v2 L6: o quadro NOVO é a família ele-quadro (dispositivos montados pelo projeto); o ra-quadro-distribuicao dos projetos antigos continua
     sendo LIDO e respeitado em todo lugar (FAMS_QD = os dois ids). */
  var FAM_QD = "ele-quadro", FAM_QD_ANTIGO = "ra-quadro-distribuicao", FAMS_QD = [FAM_QD, FAM_QD_ANTIGO];
  function ehQD(famId) { return FAMS_QD.indexOf(String(famId)) >= 0; }
  /* o tipo padrão do ele-quadro para N módulos: o menor padrão do catálogo (6, 12, 18, 24, 36) que comporta; aço = metálico de sobrepor */
  function tipoEleQuadro(espacos, material, instalacao) {   /* M2 (revisão 07/11/2026): aço de EMBUTIR (o que a SINAPI orça) = aco-e-N; só pedido "sobrepor" desenha o aco-s-N */
    var P = [6, 12, 18, 24, 36], n = 36; for (var i = 0; i < P.length; i++) { if (P[i] >= espacos) { n = P[i]; break; } }
    return (material === "aco" ? (instalacao === "sobrepor" ? "aco-s-" : "aco-e-") : "pvc-") + n;
  }
  /* tipo (geometria do catálogo) + os 4 parâmetros que o ORÇAMENTO lê (a chave SINAPI do quadro: material, instalação, espaços, corrente) —
     assim o código SINAPI casa com o mesmo do quadro antigo; a caixa desenhada é a do tipo padrão que comporta os módulos */
  function instQuadroEle(mt, modulos, aval) {
    var esp = Math.max(num(mt && mt.espacos, 12), num(modulos, 0)), tipoId = tipoEleQuadro(esp, mt && mt.material, mt && mt.instalacao);
    var t = { Material_quadro: mt.material, Instalacao: mt.instalacao, Disjuntores: mt.espacos, Corrente: mt.corrente || "" };
    /* acima do maior tipo do catálogo (36 módulos): mais fileiras no mesmo tipo (altura + 115 mm por fileira, a regra DERIVADA do metálico de
       js/elefamilias.js, sem-fonte-conferir) — assim a caixa desenhada comporta os dispositivos que o projeto pede */
    if (esp > 36 && typeof aval === "function") {
      var av = null; try { av = aval(FAM_QD, tipoId, {}); } catch (e) { av = null; }
      var v = (av && av.valores) || {}, fr = num(v.Fileiras, 0), cap = num(v.Modulos_fileira, 0);
      if (fr > 0 && cap > 0 && Math.ceil(esp / cap) > fr) {
        var nf = Math.ceil(esp / cap);
        t.Fileiras = nf; t.Altura = Math.round((num(v.Altura, 0.4) + (nf - fr) * 0.115) * 1000) / 1000;
        t.Cotas_a_conferir = "quadro de " + esp + " módulos: acima do maior do catálogo (36); " + nf + " fileiras, altura + 115 mm por fileira acrescentada — medida DERIVADA, sem-fonte-conferir";
      }
    }
    return { tipoId: tipoId, $tipo: t };
  }

  /* ------------------------------------------------------------------ CRITÉRIOS (C = critério RA, editável; A/N = fonte) */
  var CRITERIOS = {
    tensaoFN: { valor: 127, nivel: "A", rotulo: "Tensão fase-neutro (V)", fonte: "CEMIG ND-5.1 (rede secundária 127/220 V)" },
    tensaoFF: { valor: 220, nivel: "A", rotulo: "Tensão fase-fase (V)", fonte: "CEMIG ND-5.1 (rede secundária 127/220 V)" },
    tempAmbiente: { valor: 30, nivel: "C", rotulo: "Temperatura ambiente dos eletrodutos (°C)", fonte: "critério RA (30 °C = a referência da Tabela 40, fator 1,00; acima, a tabela reduz)" },
    luzIbMax: { valor: 10, nivel: "C", rotulo: "Circuito de iluminação: corrente de projeto máxima (A)", fonte: "critério RA (pesquisa 20/10/2026: 10 A = 1.270 VA em 127 V; a NBR 5410 não fixa)" },
    tugIbMax: { valor: 16, nivel: "C", rotulo: "Circuito de tomadas: corrente de projeto máxima (A)", fonte: "critério RA (16 A, coerente com o limite de 9.5.3.3 a; a NBR 5410 não fixa para circuito só de tomadas)" },
    tugPontosMax: { valor: 8, nivel: "C", rotulo: "Circuito de tomadas: pontos no máximo", fonte: "critério RA (manutenção e desligamento parcial — 4.2.5.2 a)" },
    luzPontosMax: { valor: 8, nivel: "C", rotulo: "Circuito de iluminação: pontos de luz no máximo", fonte: "critério RA (a casa não fica toda no escuro com um disjuntor — 4.2.5.2 a)" },
    luzCircuitosMin: { valor: 2, nivel: "C", rotulo: "Iluminação: circuitos no mínimo no pavimento com 4 ou mais cômodos", fonte: "critério RA (um disjuntor desligado não deixa a casa toda no escuro — 4.2.5.1 e 4.2.5.2 a pedem a divisão, sem número)" },
    luzEquilibrio: { valor: 2, nivel: "C", rotulo: "Iluminação: o circuito mais carregado até quantas vezes o menos carregado, no pavimento", fonte: "critério RA (a NBR 5410 não fixa)" },
    fpNaoAquecimento: { valor: 0.92, nivel: "A", rotulo: "Aparelho que não é de aquecimento: kVA = kW / este fator", fonte: "CEMIG ND-5.1, Tabela 13 nota 2 e Tabela 10 (tomadas e lâmpadas de descarga)" },
    alimentadorComprimento: { valor: 15, nivel: "C", rotulo: "Alimentador medidor → quadro: comprimento (m)", fonte: "critério RA PROVISÓRIO: o padrão de entrada não está no modelo — informe a distância real (orçado como provisório)" },
    quadroAltura: { valor: 1.50, nivel: "C", rotulo: "Quadro: altura do centro (m do piso)", fonte: "critério RA (pesquisa 20/10/2026; a NBR 5410 só pede fácil acesso — 6.5.4.8)" },
    sobraPonto: { valor: 0.30, nivel: "C", rotulo: "Cabo: sobra em cada caixa de ponto, por condutor (m)", fonte: "critério RA (ligação do dispositivo)" },
    sobraQuadro: { valor: 0.50, nivel: "C", rotulo: "Cabo: sobra no quadro, por condutor (m)", fonte: "critério RA (pentear e ligar no disjuntor/barramento)" },
    drCircuitosMax: { valor: 4, nivel: "C", rotulo: "DR: circuitos no máximo por dispositivo", fonte: "critério RA (pesquisa 20/10/2026: evita desligar a casa toda)" },
    dpsAQ2: { valor: 1, nivel: "C", rotulo: "Considerar AQ2 (> 25 dias de trovoada/ano) com linha aérea: DPS obrigatório (1 = sim)", fonte: "critério RA conservador para MG: a ND-5.1 é de rede aérea; o índice de trovoadas do local não foi lido — conferir (5.4.2.1.1 a)" },
    /* dado da OBRA (não é critério): -1 não informado, 0 sem SPDA, 1 nível I, 2 nível II, 3 nível III ou IV, 5 SPDA de nível não sabido,
       6 sem SPDA mas a análise de risco pede DPS classe I. Gravado por obra (spdaPorObra), nunca para todas. */
    spda: { valor: -1, nivel: "C", rotulo: "Edificação com SPDA (para-raios): define o DPS classe I", fonte: "dado da obra (NBR 5419-4:2026, C.1.7); sem resposta o DPS fica classe II, com pendência" },
    circuitosPorEletroduto: { valor: 3, nivel: "C", rotulo: "Eletroduto: circuitos no máximo (o aparelho pesado ocupa o eletroduto sozinho)", fonte: "critério RA (pesquisa 20/10/2026: \"preferir um eletroduto por trecho com ≤ 3 circuitos\" — o agrupamento da Tabela 42 cai a 0,70 e o DN 32 comporta 9 condutores de 2,5 mm² pelo fabricante)" },
    bocasAlvo: { valor: 6, nivel: "C", rotulo: "Caixa octogonal do teto: eletrodutos que o traçado procura não passar", fonte: "critério RA (sobra lugar para emendar o fio)" },
    bocasMax: { valor: 8, nivel: "A", rotulo: "Caixa octogonal 4 × 4: eletrodutos no máximo", fonte: "ficha do fabricante da caixa de fundo móvel (8 faces, uma medalha em cada)" },
    pesoLuz: { valor: 1.5, nivel: "C", rotulo: "Circuito de iluminação: peso no eletroduto (conta o retorno)", fonte: "critério RA (F, N, PE e o retorno: 4 condutores ≈ 1,5 circuito de tomada)" },
    pesadoIb: { valor: 20, nivel: "C", rotulo: "Circuito acima desta corrente de projeto vai em eletroduto exclusivo (A)", fonte: "critério RA (chuveiro, forno: evita o fator de agrupamento no circuito mais carregado)" },
    quedaAlimentadorMax: { valor: 1, nivel: "C", rotulo: "Alimentador: parcela da queda de tensão reservada (%)", fonte: "critério RA (5 % do ponto de entrega − 4 % do terminal)" }
  };
  /* ⚠ DPS E SPDA (28/12/2026): o quadro saía SEMPRE com DPS classe II, mesmo em obra com para-raios — a classe II não é ensaiada para a
     corrente do raio (10/350). NBR 5419-4:2026, C.1.7: com SPDA (ou outra fonte de corrente impulsiva) o DPS da entrada é classe I. */
  var SPDA_OPCOES = [[-1, "não informado"], [0, "não tem SPDA (e a análise de risco não pede DPS classe I)"], [1, "tem SPDA nível I"], [2, "tem SPDA nível II"],
    [3, "tem SPDA nível III ou IV"], [5, "tem SPDA, nível não sabido (adota o nível I)"], [6, "sem SPDA, mas a análise de risco pede DPS classe I"]];
  var SPDA_IMAX = { 1: 200, 2: 150, 3: 100, 5: 200 };   /* corrente de pico de cada nível de proteção (kA) */
  function spdaValido(v) { var n = numCrit(v); return n != null && SPDA_OPCOES.some(function (o) { return o[0] === n; }) ? n : -1; }
  var SPDA_GRAVIDADE = { "0": 0, "6": 1, "3": 2, "2": 3, "5": 4, "1": 4 };
  function spdaNome(v) { var o = SPDA_OPCOES.filter(function (x) { return x[0] === v; })[0]; return o ? o[1] : SPDA_OPCOES[0][1]; }
  function obraDaTela() { try { return String((global.Gestao && global.Gestao._bimSel) || ""); } catch (e) { return ""; } }
  /* ⚠ A RESPOSTA QUE VALE, entre a deste aparelho e a gravada no quadro: a MAIS RECENTE; empate, a mais severa. Sem isso, a resposta velha de
     um aparelho ("não tem SPDA") rebaixava calada o DPS que outro tinha corrigido; e o orçamento pelo modelo, que chama sem critérios, ignorava
     o que a pessoa acabou de responder. "Não informado" nunca apaga uma resposta gravada. */
  function spdaEfetivo(criterios, guardado) {
    var loc = criterios && criterios.spda != null ? criterios : (obraDaTela() ? criteriosGravados(obraDaTela()) : {});
    var lv = loc.spda != null ? spdaValido(loc.spda) : -1, le = numCrit(loc.spdaEm) || 0;
    var g = guardado && guardado.spda, gv = g ? spdaValido(g.v) : -1, ge = g ? numCrit(g.em) || 0 : 0;
    var r = { v: lv, em: le, gravado: gv, local: lv };
    if (lv < 0) { r.v = gv; r.em = ge; }
    else if (gv >= 0) {
      if (lv === gv) r.em = Math.max(le, ge);
      else if (ge > le || (ge === le && SPDA_GRAVIDADE[gv] > SPDA_GRAVIDADE[lv])) { r.v = gv; r.em = ge; }
    }
    return r;
  }
  /* Iimp por DPS (kA, 10/350): metade da corrente do raio vai para o aterramento e o resto se divide pelos condutores da linha de energia
     (NBR 5419-1:2026, E.2 e Tabela E.1 — só a linha de energia, o caso mais severo); nunca abaixo de 12,5 kA */
  function iimpDps(spda, nCondutores) { var imax = SPDA_IMAX[spda]; return Math.ceil(Math.max(12.5, imax ? 0.5 * imax / Math.max(2, nCondutores) : 0) * 10 - 1e-9) / 10; }
  /* número de um critério gravado: número finito, ou texto numérico ("12,5" com vírgula vale 12.5); o resto = null */
  function numCrit(v) {
    if (typeof v === "number") return isFinite(v) ? v : null;
    if (typeof v === "string") { var s = v.trim().replace(",", "."); return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : null; }
    return null;
  }
  /* ⚠ CRITÉRIOS GRAVADOS NESTE APARELHO (chave dos circuitos). O comprimento CONFIRMADO do alimentador é DA OBRA: vai em `alimentadorPorObra[obraId]`
     (nunca numa chave única, que valeria para todas as obras); `criteriosGravados(obraId)` devolve o objeto plano que o `criterios()` lê, com o comprimento e a
     marca só da obra pedida. Salvar MESCLA com o que já estava gravado. */
  var CHAVE_CIRC = "raerp:bim:eletrica-circuitos-criterios";
  function lsLer() { try { var t = global.localStorage && global.localStorage.getItem(CHAVE_CIRC), o = t ? JSON.parse(t) : {}; return o && typeof o === "object" && !Array.isArray(o) ? o : {}; } catch (e) { return {}; } }
  function lsGravar(o) { try { if (global.localStorage) global.localStorage.setItem(CHAVE_CIRC, JSON.stringify(o || {})); } catch (e) {} }
  function chaveObra(id) { return id == null || id === "" ? "_" : String(id); }
  function criteriosGravados(obraId) {
    var raw = lsLer(), o = {}, m = raw.alimentadorPorObra, v;
    Object.keys(raw).forEach(function (k) { if (k !== "alimentadorPorObra" && k !== "alimentadorComprimentoInformado" && k !== "spdaPorObra" && k !== "spda") o[k] = raw[k]; });
    var ms = raw.spdaPorObra, e = ms && typeof ms === "object" && obraId ? ms[chaveObra(obraId)] : null; if (e && spdaValido(e.v) >= 0) { o.spda = spdaValido(e.v); o.spdaEm = numCrit(e.em) || 0; }
    v = m && typeof m === "object" ? numCrit(m[chaveObra(obraId)]) : null;
    if (v != null && v > 0) { o.alimentadorComprimento = v; o.alimentadorComprimentoInformado = true; }
    return o;
  }
  /* novos = { chave: número } dos campos editados; alim = comprimento confirmado desta obra (número > 0), null = limpar a confirmação desta obra, undefined = não mexe */
  function gravarCriteriosMesclando(obraId, novos, alim) {
    var raw = lsLer(); Object.keys(novos || {}).forEach(function (k) { if (k !== "alimentadorComprimento" && k !== "alimentadorComprimentoInformado" && k !== "alimentadorPorObra" && k !== "spda" && k !== "spdaEm" && k !== "spdaPorObra" && isFinite(novos[k])) raw[k] = novos[k]; });
    /* ⚠ SPDA só com obra: sem obra a resposta fica só no projeto (uma chave comum responderia pelos modelos de outras obras).
       A data só muda quando a resposta muda: salvar outro critério não pode "rejuvenescer" uma resposta velha. */
    if (obraId && novos && novos.spda != null) {
      var ms = raw.spdaPorObra && typeof raw.spdaPorObra === "object" ? raw.spdaPorObra : {}, s = spdaValido(novos.spda), ant = ms[chaveObra(obraId)];
      /* com spdaEm a pessoa acabou de responder: renova a data mesmo que o aparelho já tivesse o mesmo valor (senão a resposta escolhida de
         novo perdia para uma outra, mais nova, gravada no quadro) */
      if (s < 0) delete ms[chaveObra(obraId)]; else if (!ant || ant.v !== s || numCrit(novos.spdaEm)) ms[chaveObra(obraId)] = { v: s, em: numCrit(novos.spdaEm) || Date.now() };
      raw.spdaPorObra = ms;
    }
    if (alim !== undefined) {
      var m = raw.alimentadorPorObra && typeof raw.alimentadorPorObra === "object" ? raw.alimentadorPorObra : {};
      delete raw.alimentadorComprimento; delete raw.alimentadorComprimentoInformado;   /* o valor solto de antes (de todas as obras) é substituído pelo da obra */
      if (alim != null && alim > 0) m[chaveObra(obraId)] = alim; else delete m[chaveObra(obraId)];
      raw.alimentadorPorObra = m;
    }
    lsGravar(raw); return raw;
  }
  function criteriosPadrao(obraId) { var raw = lsLer(), m = raw.alimentadorPorObra && typeof raw.alimentadorPorObra === "object" ? raw.alimentadorPorObra : {}, ms = raw.spdaPorObra && typeof raw.spdaPorObra === "object" ? raw.spdaPorObra : {}, o = {}; delete m[chaveObra(obraId)]; delete ms[chaveObra(obraId)]; if (Object.keys(m).length) o.alimentadorPorObra = m; if (Object.keys(ms).length) o.spdaPorObra = ms; lsGravar(o); return o; }
  function criterios(sobre) {
    var out = copia(CRITERIOS);
    Object.keys(sobre || {}).forEach(function (k) {
      if (!out[k] || sobre[k] == null || sobre[k] === "" || typeof sobre[k] === "boolean") return;   /* vazio/null/booleano não é número: Number(null) = 0 zerava o critério */
      var v = k === "alimentadorComprimento" ? numCrit(sobre[k]) : Number(sobre[k]); if (v == null || !isFinite(v)) return;
      if (k === "alimentadorComprimento" && !(v > 0)) return;   /* comprimento: só número finito > 0 */
      if (Math.abs(v - out[k].valor) > 1e-9) { out[k].valor = v; out[k].nivelOriginal = out[k].nivel; out[k].nivel = "C"; out[k].alterado = true; out[k].fonte = "alterado pelo usuário (era " + out[k].fonte + ")"; }
    });
    /* ⚠ o comprimento REAL do alimentador informado vale como informado MESMO quando coincide com os 15 m do padrão provisório (antes só "valor diferente de 15"
       tirava o PROVISÓRIO: quem digitava 15 de verdade seguia marcado provisório). A tela grava a marca `alimentadorComprimentoInformado` junto do valor:
       critério gravado antes (com os 15 m do padrão salvos sem o usuário ter informado nada) NÃO tem a marca e segue provisório. Valor vazio/zero/negativo = não informado. */
    var vAl = sobre ? numCrit(sobre.alimentadorComprimento) : null;
    if (sobre && (sobre.alimentadorComprimentoInformado === true || sobre.alimentadorComprimentoInformado === 1) && vAl != null && vAl > 0) {   /* só true/1 confirma ("false" não) */
      out.alimentadorComprimento.informado = true;
      if (!out.alimentadorComprimento.alterado) out.alimentadorComprimento.fonte = "informado pelo usuário (comprimento real do alimentador medidor → quadro)";
    }
    return out;
  }
  /* ⚠ PADRÃO RA DE CORES DOS CONDUTORES (18/12/2026, pedido do Rogério: "azul, preto, verde, vermelho" — uma cor por função, a mesma no 3D,
     na prancha, na legenda, no memorial e na planilha). A NBR 5410 6.1.5.3 só fixa o neutro (azul-claro, 6.1.5.3.1) e o PE (verde-amarelo
     ou verde, 6.1.5.3.2); fase e retorno podem ter qualquer outra cor, nunca só amarelo (nota da 6.1.5.3.4). Antes eram fases preto/vermelho/
     branco, PE verde-amarelo e retorno cinza: no 3D o branco da fase C se confundia e a legenda não tinha um padrão. As fases A, B e C são
     todas vermelhas e se distinguem pela anilha e pelo número do circuito no quadro. A conta dos cabos (cabos) separa por FUNÇÃO, não pela cor. */
  var CORES = { A: "vermelho", B: "vermelho", C: "vermelho", N: "azul-claro", PE: "verde", R: "preto",
    fonte: "6.1.5.3 (neutro azul-claro; PE verde-amarelo ou verde; fase qualquer outra cor, nunca só amarelo) — padrão RA: fase vermelho (A, B e C pela anilha), neutro azul-claro, terra verde, retorno preto" };
  var FUNCAO_CABO = { A: ["fase A", 0], B: ["fase B", 1], C: ["fase C", 2], N: ["neutro", 3], PE: ["terra", 4], R: ["retorno", 5] };

  /* ------------------------------------------------------------------ O CIRCUITO GRAVADO NO PONTO
     ⚠ CONTRATO com a ligação da iluminação (docs/eletrica/CONTRATO-ILUMINACAO.md, integração n23 de 23/10/2026): na LUMINÁRIA o
     `Circuito` é o legado do render (= o Comando, "cmd-<amb>-geral") e o circuito de proteção mora em `Circuito_quadro`. Antes os
     dois motores escreviam o mesmo campo: o "Circuitos e quadro" gravava "C3" no `Circuito` (o render passava a acender a casa
     inteira junto) e lia o "cmd-…" da ligação como circuito escolhido à mão (nascia um circuito chamado "cmd-A-SALA-geral"). O
     circuito PROVISÓRIO que a ligação propõe sem projeto (registro com circuitoOrigem ≠ "projeto") não é escolha do usuário. */
  function campoCircuito(kind) { return kind === "luz" ? "Circuito_quadro" : "Circuito"; }
  function circuitoManual(f, kind, regPorCmd) {
    var I = (f && f.inst) || {};
    if (kind !== "luz") return txt(I.Circuito);
    var cq = txt(I.Circuito_quadro);
    if (cq) { var rg = regPorCmd && regPorCmd[txt(I.Comando)]; if (!(rg && rg.circuitoOrigem !== "projeto" && txt(rg.circuito) === cq)) return cq; }
    var c0 = txt(I.Circuito);
    return c0 && !/^cmd-/.test(c0) && c0 !== txt(I.Comando) ? c0 : "";
  }

  /* ------------------------------------------------------------------ OS PONTOS COM CARGA */
  function potLuminaria(av) { var s = txt(av && av.valores && av.valores.Potencia_W), m = 0; s.split("/").forEach(function (q) { var n = parseFloat(String(q).replace(",", ".")); if (isFinite(n) && n > m) m = n; }); return m; }
  /* fluxo luminoso (lm) da família avaliada: Fluxo_lm (para as de vários tubos/spots a família já soma); 0 ou sem valor = não informado */
  function fluxoLuminaria(av) { var v = av && av.valores && Number(av.valores.Fluxo_lm); return isFinite(v) && v > 0 ? Math.round(v) : 0; }
  var AQUECIMENTO = /^(chuveiro|forno|fogao)/;
  /* C1 (revisão 07/11/2026): o grupo da demanda e o "aquecimento" (kVA = kW) de cada aparelho vêm da LINHA do aparelhos.json (grupoCemig / aquecimento),
     lidos de def.grupoCemig; este mapa só vale para os aparelhos antigos de eleregras.APARELHOS, que não têm o campo. */
  var GRUPO_CEMIG = { chuveiro_220: "b1", forno_embutir: "b3", fogao_4_bocas: "b3", lava_roupas: "b4", geladeira_freezer: "b5", micro_ondas: "b5", ar_condicionado: "c", hidromassagem: "d", bomba_dagua: "d" };
  /* C2 (revisão 07/11/2026): a PLACA do aparelho (Potencia_W / Tensao_V da instância ou do tipo > 0) manda sobre a tabela */
  /* ⚠ a família com MAIS DE UM aparelho (a torre quente: forno + micro-ondas) tem UM só parâmetro Potencia_W (o do primeiro aparelho, que o aumentar() cria): o valor da avaliação (padrão do parâmetro) só vale
     quando a instância tem um aparelho só; o valor GRAVADO NA INSTÂNCIA vale para o aparelho principal (sem sufixo). Sem isso o micro-ondas de 750 W virava 4.500 W (achado no e2e: demanda +3,8 kVA). */
  function placaDe(ap) {
    var I = (ap.f && ap.f.inst) || {}, V = ap.va || {}, nIr = ap.irmaos || 1, prim = !ap.def.sufixo;
    var wI = prim ? num(I.Potencia_W, 0) : 0, tI = prim ? num(I.Tensao_V, 0) : 0, wV = nIr === 1 ? num(V.Potencia_W, 0) : 0, tV = nIr === 1 ? num(V.Tensao_V, 0) : 0;
    var w = wI > 0 ? wI : wV, t = tI > 0 ? tI : tV;
    /* igual ao valor da tabela = o padrão do parâmetro, não uma placa informada */
    return { potW: w > 0 && w !== ap.def.potW ? w : 0, tensao: t > 0 && t !== ap.def.tensao ? t : 0 };
  }
  function comPlaca(ap) {
    var pl = placaDe(ap), d = ap.def; if (!pl.potW && !pl.tensao) return d;
    var o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; });
    if (pl.potW) o.potW = pl.potW; if (pl.tensao) o.tensao = pl.tensao; return o;
  }
  function lerPontos(estado, avaliarFam, L, C) {
    var R = RG(), EAl = EA(), C1 = R.criterios(), out = [], famPor = {}, porAmb = {};
    arr(estado && estado.familias).forEach(function (f) { if (f && f.id != null) famPor[String(f.id)] = f; });
    L.ambientes.forEach(function (a) { porAmb[a.id] = a; });
    function aval(f) { try { return typeof avaliarFam === "function" ? avaliarFam(f.famId, f.tipoId, f.inst) : null; } catch (e) { return null; } }
    var caixaPor = {}; L.caixas.forEach(function (k) { caixaPor[k.id] = k; });
    function cxP(k) { return k ? [k.p[0], k.y, k.p[1]] : null; }
    /* a TUE de cada aparelho (a mesma régua do js/eleauditor.js: a do lançador tem o id dele; senão a mais perto que serve) */
    var ehTue = {}, tuePor = {}, irmaosPor = {};
    L.aparelhos.forEach(function (ap) { irmaosPor[ap.id] = (irmaosPor[ap.id] || 0) + 1; });
    L.aparelhos.forEach(function (ap) { ap.irmaos = irmaosPor[ap.id]; });
    L.aparelhos.forEach(function (ap) {
      if (ap.def.semParede) return;
      var pref = "elee-" + ap.chave, best = null, Q = R.tueDe(comPlaca(ap), num((ap.f.inst && ap.f.inst.Capacidade_BTUh), num(ap.va.Capacidade_BTUh, 0)), C1);
      L.pontos.filter(function (q) { return q.kind === "tomada" && q.pav === ap.pav && !ehTue[q.id] && !/^elet-/.test(q.id); }).concat(L.caixas.filter(function (k) { return !k.dono && k.pav === ap.pav && !ehTue[k.id]; })).forEach(function (q) {
        if (!EAl.serveTue(Q, q)) return;
        var d0 = d2(q.p, ap.p), d = q.id === pref ? -1 : d0;
        if (d0 <= C1.distTue.valor + 1e-6 && (!best || d < best.d)) best = { q: q, d: d };
      });
      if (best) { ehTue[best.q.id] = ap; tuePor[ap.chave] = { q: best.q, Q: Q }; }
    });
    var regPorCmd = {};
    arr(estado && estado.instalacoes && estado.instalacoes.ligacoes).forEach(function (r) { arr(r && r.comandos).forEach(function (k) { if (k && k.id) regPorCmd[k.id] = r; }); });
    function base(q, kind) {
      var a = porAmb[q.amb], f = famPor[q.id];
      return { id: q.id, kind: kind, amb: q.amb, ambNome: a ? a.nome : "", grupo: a ? a.cls.grupo : "demais", tipoAmb: a ? a.tipo.id : "generico", pav: q.pav,
        h: q.h, tipoId: q.tipoId || "", caixa: q.caixa || null, caixaP: q.caixa && caixaPor[q.caixa] ? cxP(caixaPor[q.caixa]) : [q.p[0], num(q.y, 0) + num(q.h, 0), q.p[1]],
        circManual: circuitoManual(f, kind, regPorCmd), va: 0, w: 0, tensao: C.tensaoFN.valor, aquecimento: false, familia: !!f, auto: !!q.auto };
    }
    /* ⚠ a LUMINÁRIA POSTA À MÃO, sem caixa (revisão das suítes elétricas, 12/2026): o ponto de chegada era a cota + altura de montagem
       (2,60), mas o conector dela está 3 cm acima (o corpo do plafon) — os eletrodutos chegavam num nó sem caixa a 3 cm dele, a rede
       só liga aparelho a nó de UM eletroduto ou a caixa, e a luminária ficava "sem ponto de luz" (cenário [7] do test-ele-n23-rev, ordem
       circuitos → ligação). Agora o ponto de chegada é o CONECTOR, e o lancar põe a caixa octogonal nele (semCaixa). */
    var BIi = dep("BimInst", "./biminst.js");
    function conLuz(f) {
      if (!f || !BIi || !BIi.conectoresDe) return null;
      var k = null; try { k = BIi.conectoresDe(aval(f), f).filter(function (c) { return c.sistema === "eletrica"; })[0] || null; } catch (e) { k = null; }
      return k && isFinite(Number(k.y)) ? [num(k.x, 0), num(k.y, 0), num(k.z, 0)] : null;
    }
    /* luminárias e interruptores */
    L.pontos.forEach(function (q) {
      if (q.kind === "luminaria") {
        var p = base(q, "luz"), avL = aval(famPor[q.id] || {}); p.potLamp = potLuminaria(avL);
        /* a sanca: UM ponto, no driver, com a potência e o fluxo dos lados somados (js/eleregras.js pontoDaSanca) */
        var avLados = arr(q.fitas).filter(function (id) { return id !== q.id; }).map(function (id) { return aval(famPor[id] || {}); });
        if (q.fitas) { p.fitas = q.fitas.slice(); p.sanca = q.sanca; p.potLamp = r2(avLados.reduce(function (s0, a0) { return s0 + potLuminaria(a0); }, p.potLamp)); }
        /* a luminária que FOI colocada (19/12/2026): potência (W) e fluxo (lm) da família; fluxo 0 / ausente = sem dado (nunca se inventa lm); o tipo e o código SINAPI só se a família trouxer */
        p.fluxoLm = avLados.reduce(function (s0, a0) { return s0 + fluxoLuminaria(a0); }, fluxoLuminaria(avL)); p.lumTipo = txt(avL && avL.tipo && avL.tipo.nome); p.lumSinapi = txt(avL && avL.quantitativo && avL.quantitativo.codigo);
        if (!p.caixa) { var kc = conLuz(famPor[q.id]); if (kc) { p.caixaP = kc; p.semCaixa = true; } }
        out.push(p);
      }
      else if (q.kind === "interruptor") { var s = base(q, "interruptor"); s.paralelo = /^p/.test(q.tipoId || ""); out.push(s); }
    });
    /* a carga mínima de iluminação do ambiente (9.5.2.1.2) repartida pelas luminárias dele (ou a soma das lâmpadas, a maior) */
    L.ambientes.forEach(function (a) {
      var ls = out.filter(function (p) { return p.kind === "luz" && p.amb === a.id; }); if (!ls.length) return;
      var vaN = R.vaIluminacao(a.area), vaL = ls.reduce(function (s, p) { return s + p.potLamp / C.fpNaoAquecimento.valor; }, 0), va = Math.max(vaN, vaL);
      /* ⚠ a sanca com a potência da fita INFORMADA leva a dela (os lados somados); o resto da carga do ambiente é dos outros pontos. Sem isso 13 m de fita (180 W) e um
         plafon de 18 W saíam com a mesma carga na planta e no quadro. O total do ambiente não muda. Sem o W/m (a SINAPI não publica) ela divide como os outros pontos. */
      var deS = ls.filter(function (p) { return p.fitas && p.potLamp > 0; }), vaS = 0; if (deS.length === ls.length) deS = [];
      deS.forEach(function (p) { p.va = r2(p.potLamp / C.fpNaoAquecimento.valor); vaS += p.va; });
      var regraL = vaN >= vaL ? "carga mínima de iluminação " + vaN + " VA do ambiente (NBR 5410 9.5.2.1.2)" : "soma das lâmpadas";
      ls.forEach(function (p) {
        if (deS.indexOf(p) < 0) { p.va = r2(Math.max(0, va - vaS) / (ls.length - deS.length)); p.vaRegra = regraL; }
        else p.vaRegra = "fita de LED da sanca: " + p.fitas.length + " lado(s), " + f2(p.potLamp) + " W ÷ " + f2(C.fpNaoAquecimento.valor);
        p.w = r2(p.va * C.fpNaoAquecimento.valor);
      });
    });
    /* ⚠ a LUMINÁRIA FORA DE TODO AMBIENTE (18/12/2026): a carga acima é repartida POR AMBIENTE; a arandela da fachada (o lançador a põe do
       lado de fora da porta) e a luminária posta à mão fora dos ambientes ficavam com 0 VA — o circuito ganhava o ponto e não a corrente
       (casa de teste: Sala 4 → 5 pontos com IB 2,2 A nos dois; C487: a "LM" num circuito próprio, sem nome, de 0 A). Sem área não há o
       mínimo por área da 9.5.2.1.2: vale a lâmpada (Potencia_W da família ÷ fp), com piso de 100 VA — a carga mínima de um ponto, a
       mesma da área base (decisão RA, nível C: o ponto de luz externo conta pelo menos como um ponto de cômodo pequeno). */
    out.forEach(function (p) {
      if (p.kind !== "luz" || porAmb[p.amb]) return;
      var vaB = R.vaIluminacao(0), vaP = p.potLamp > 0 ? r2(p.potLamp / C.fpNaoAquecimento.valor) : 0;
      p.va = Math.max(vaB, vaP); p.w = r2(p.va * C.fpNaoAquecimento.valor);
      /* a conta à vista e a origem certa (revisão Codex 18/12/2026): o piso é critério RA, não a 9.5.2.1.2, que é a conta por área de cômodo */
      p.vaRegra = "ponto fora de ambiente: " + (p.potLamp > 0 ? "lâmpada " + p.potLamp + " W ÷ " + f2(C.fpNaoAquecimento.valor) + " = " + f2(vaP) + " VA; " : "sem potência na família; ") +
        (vaP > vaB ? "adotada a lâmpada" : "adotados " + vaB + " VA (critério RA para ponto fora de cômodo, nível C)");
    });
    /* ⚠ O DONO DA LUZ FORA DE AMBIENTE (29/12/2026, pedido #244). Roteiro do defeito: a arandela da fachada não tem ambiente e formava um grupo à
       parte na divisão — caía no circuito que tivesse vaga (o do quarto) e depois a ligação a puxava para o da sala, que tem o interruptor
       dela: 10 pontos e 1.200 VA num circuito, 200 VA no outro, e dois eletrodutos do quadro para a mesma caixa. O dono é o cômodo do comando;
       sem comando, o do nome que o lançador deu (elel-ext-<ambiente>); senão o ambiente do pavimento a até 1,50 m. */
    function donoDaLuz(p) {
      var f = famPor[p.id], rg = regPorCmd[txt(f && f.inst && f.inst.Comando)], m = /^elel-ext-(.+)$/.exec(p.id), best = null, bd = 1.5;
      if (rg && porAmb[rg.amb]) return porAmb[rg.amb];
      if (m) { if (porAmb[m[1]]) return porAmb[m[1]]; m = m[1].replace(/-\d+$/, ""); if (porAmb[m]) return porAmb[m]; }
      L.ambientes.forEach(function (a) { if (a.pav !== p.pav || !EAl.distPol) return; var d = EAl.distPol([p.caixaP[0], p.caixaP[2]], a.pts, dep("EsqAuto", "./esqauto.js").dentro); if (d < bd) { bd = d; best = a; } });
      return best;
    }
    out.forEach(function (p) {
      if (p.kind !== "luz") return;
      var a = porAmb[p.amb] || donoDaLuz(p);
      p.ambLuz = a ? a.id : null; p.setor = a ? R.setorLuz(a.tipo.id, a.cls.grupo, a.nome) : "social";
      /* a luminária solta acima da casa (num "pavimento" sem cômodo nenhum) vai com a luz do pavimento mais perto que tem cômodo: não ganha circuito só dela */
      p.pavLuz = p.pav; if (!a && L.ambientes.length && !L.ambientes.some(function (x) { return x.pav === p.pav; })) p.pavLuz = L.ambientes.map(function (x) { return x.pav; }).sort(function (x, y) { return Math.abs(x - p.pav) - Math.abs(y - p.pav) || x - y; })[0];
    });
    /* tomadas de uso geral: 600 VA nas 3 primeiras de cozinha/serviço/banheiro, 100 VA nas demais (9.5.2.2.2) */
    var tugAmb = {};
    L.pontos.forEach(function (q) { if (q.kind === "tomada" && !ehTue[q.id]) (tugAmb[q.amb || "-"] = tugAmb[q.amb || "-"] || []).push(q); });
    Object.keys(tugAmb).forEach(function (k) {
      var a = porAmb[k], g = a ? a.cls.grupo : "demais", L0 = tugAmb[k].slice().sort(function (x, y) { return x.id < y.id ? -1 : 1; });
      L0.forEach(function (q, i) {
        var p = base(q, "tug"), molh = g === "cozinha_servico" || g === "banheiro";
        p.va = molh && i < C1.qtdTugMolhada.valor ? C1.vaTugMolhada.valor : C1.vaTugDemais.valor; p.w = r2(p.va * C.fpNaoAquecimento.valor);
        p.vaRegra = (molh && i < C1.qtdTugMolhada.valor ? "600 VA" : "100 VA") + " (NBR 5410 9.5.2.2.2)";
        out.push(p);
      });
    });
    /* tomadas de uso específico e ligação direta */
    L.aparelhos.forEach(function (ap) {
      var t = tuePor[ap.chave]; if (!t) return;
      var q = t.q, Q = t.Q, ehCx = q.peca != null && q.kind == null;
      var placa = placaDe(ap), def = ap.def;
      var p = ehCx ? { id: q.id, kind: "tue", amb: ap.amb || q.amb, pav: q.pav, h: q.h, tipoId: "", caixa: q.id, caixaP: cxP(q), circManual: "", familia: false, auto: !!q.auto } : base(q, "tue");
      var a = porAmb[p.amb]; p.ambNome = a ? a.nome : ""; p.grupo = a ? a.cls.grupo : "demais"; p.tipoAmb = a ? a.tipo.id : "generico";
      p.kind = "tue"; p.direta = ehCx; p.aparelho = ap.id; p.aparelhoNome = ap.def.rotulo; p.aparelhoDef = ap.def.id; p.tensao = placa.tensao || ap.def.tensao || C.tensaoFN.valor;
      p.aquecimento = def.aquecimento != null ? !!def.aquecimento : AQUECIMENTO.test(def.id); p.cemig = def.grupoCemig || GRUPO_CEMIG[def.id] || "b5";
      p.w = Q.potW || 0; p.placa = !!(placa.potW || placa.tensao); p.potNivel = def.potNivel || ""; p.potConfirmar = def.confirmar || "";
      p.va = Q.pAr && Q.pAr.VA ? Q.pAr.VA : (p.aquecimento ? p.w : r2(p.w / C.fpNaoAquecimento.valor));
      p.potPendente = !Q.potW;
      p.vaRegra = Q.potW && placa.potW ? placa.potW + " W (placa informada no parâmetro Potencia_W do aparelho" + (placa.tensao ? ", " + placa.tensao + " V" : "") + ")" + (p.aquecimento ? ", aquecimento kVA = kW" : ", kVA = kW/0,92") : Q.potW ? (Q.pAr ? Q.pAr.VA + " VA (CEMIG ND-5.1 Tabela 9, " + Q.pAr.btuTabela + " BTU/h)" : p.w + " W (" + (def.v2 ? (def.cemig || "sem fonte") + " [nível " + (def.potNivel || "X") + "]" : "CEMIG ND-5.1 " + (def.cemig || "Tabelas 8A/8B")) + ")" + (p.aquecimento ? ", aquecimento kVA = kW" : ", kVA = kW/0,92")) : "potência da placa pendente";
      out.push(p);
    });
    return out;
  }

  /* ------------------------------------------------------------------ O QUADRO (o que existe ou a posição proposta) */
  function quadroDe(estado, avaliarFam) {
    var fs = arr(estado && estado.familias).filter(function (x) { return x && ehQD(x.famId); });
    var f = fs.filter(function (x) { return x.famId === FAM_QD; })[0] || fs[0];   /* eletrica-v2 L6: o novo primeiro, o antigo lido igual */
    if (!f) return null;
    var av = null; try { av = typeof avaliarFam === "function" ? avaliarFam(f.famId, f.tipoId, f.inst) : null; } catch (e) { av = null; }
    var v = (av && av.valores) || {}, hm = num(f.inst && f.inst.Altura_montagem, num(v.Altura_montagem, 1.5)), alt = num(v.Altura, 0.25), lg = num(v.Largura, 0.2), pr = num(v.Profundidade, 0.09);
    var r = num(f.rotY, 0), dirF = [Math.sin(r), Math.cos(r)], c = [num(f.x, 0) + dirF[0] * pr / 2, num(f.y, 0) + hm, num(f.z, 0) + dirF[1] * pr / 2];
    var proj = null; try { proj = f.inst && f.inst.Projeto_eletrico ? JSON.parse(f.inst.Projeto_eletrico) : null; } catch (e2) { proj = null; }
    return { id: String(f.id), f: f, p: c, topo: [c[0], c[1] + alt / 2, c[2]], raio: Math.sqrt(lg * lg + alt * alt) / 2 + 0.15, u: [Math.cos(r), -Math.sin(r)], dir: dirF,
      y: num(f.y, 0), hm: hm, largura: lg, altura: alt, profundidade: pr, projeto: proj, existente: true, espacos: num(v.Disjuntores, null), material: txt(v.Material_quadro) };
  }
  var PREF_QD = { circulacao: 0, sala_estar: 1, sala_jantar: 1, cozinha: 2, escritorio: 3, despensa: 3, generico: 3, dormitorio: 4, suite: 4 };
  function proporQuadro(L, estado, avaliarFam, pontos, C) {
    var EAl = EA(), C1 = RG().criterios(), best = null, carga = 0, cx = 0, cz = 0;
    pontos.forEach(function (p) { var w = Math.max(1, p.va || 0); carga += w; cx += p.caixaP[0] * w; cz += p.caixaP[2] * w; });
    var cc = carga ? [cx / carga, cz / carga] : [0, 0], pav0 = 0;
    /* eletrica-v2 L6 (print do e2e da casa completa): o quadro caiu EM CIMA do interruptor do corredor — a descida do eletroduto dele passava por dentro da caixa do
       quadro. Critério RA declarado: o centro do quadro fica a ≥ 0,35 m (meia largura 0,20 + 0,15 de folga) de qualquer tomada, interruptor ou caixa já existente na
       mesma parede/pavimento; só quando nenhuma parede serve (casa pequena) a folga é dispensada. */
    var FOLGA_QD = 0.35, outros = arr(L.pontos).concat(arr(L.caixas));
    function livreDe(c) { return outros.every(function (q) { return !q || !q.p || q.pav !== c.pav || d2(c.P, q.p) >= FOLGA_QD; }); }
    function escolher(estrito) {
    L.ambientes.forEach(function (a) {
      if (a.pav !== pav0 || PREF_QD[a.tipo.id] == null || a.cls.grupo === "externa" || a.cls.grupo === "varanda") return;
      var cands = EAl.candidatos(L, estado, avaliarFam, a, C1).map(function (c) { c.pav = a.pav; return c; });
      cands.forEach(function (c) {
        if (estrito && !livreDe(c)) return;
        var h = C.quadroAltura.valor, okL = [0, -0.15, 0.15].every(function (dt) {
          var c2 = { w: c.w, t: c.t + dt, P: [c.P[0] + Math.cos(num(c.w.rotY, 0)) * dt, c.P[1] - Math.sin(num(c.w.rotY, 0)) * dt], dir: c.dir, pav: c.pav };
          return !EAl.verificar(L, C1, c2, h, {}) && !EAl.verificar(L, C1, c2, h + 0.15, {}) && !EAl.verificar(L, C1, c2, h - 0.15, {});
        });
        if (!okL) return;
        var sc = PREF_QD[a.tipo.id] * 3 + d2(c.P, cc);
        if (!best || sc < best.sc - 1e-9) best = { sc: sc, c: c, a: a };
      });
    });
    }
    escolher(true); if (!best) escolher(false);
    if (!best) return null;
    var c = best.c, a = best.a, pr = 0.12, alt = 0.50;
    return { id: null, novo: true, cand: c, amb: a.id, ambNome: a.nome, p: [c.P[0] - c.dir[0] * pr / 2, num(a.base, 0) + C.quadroAltura.valor, c.P[1] - c.dir[1] * pr / 2], topo: [c.P[0] - c.dir[0] * 0.03, num(a.base, 0) + C.quadroAltura.valor + alt / 2, c.P[1] - c.dir[1] * 0.03],
      raio: 0.5, u: [Math.cos(num(c.w.rotY, 0)), -Math.sin(num(c.w.rotY, 0))], dir: c.dir, rotY: c.rotY, y: num(a.base, 0), hm: C.quadroAltura.valor, largura: 0.40, altura: alt, profundidade: pr,
      regra: "térreo, no ambiente de menor restrição (circulação → sala → cozinha → demais → dormitório; nunca banheiro, área de serviço, varanda ou área externa), na parede livre (fora de vão, porta e móvel) mais perto do centro de carga, centro a " + f2(C.quadroAltura.valor) + " m (critério RA; 6.5.4.8 pede fácil acesso)" };
  }

  /* ------------------------------------------------------------------ DIVISÃO DA ILUMINAÇÃO POR SETOR (29/12/2026, critério RA)
     ⚠ Antes a luz enchia um circuito até o limite e o resto ia para o próximo: a casa do pedido #244 saiu com 1.200 VA num (queda de 3,58 %) e 200 VA
     no outro. Agora, num pavimento que ainda não tem circuito de luz: a unidade é o CÔMODO inteiro com as arandelas dele (o mesmo interruptor não
     acende dois circuitos); os cômodos se juntam por setor (EleRegras.setorLuz); os setores que cabem juntos se somam até o número de
     circuitos preciso (corrente, pontos e o mínimo luzCircuitosMin) e, se ainda ficar desigual, um cômodo muda de circuito.
     U = [{ va, n, setor, pontos }] na ordem de distância do quadro → [[unidade…]…]  (a unidade que sozinha não cabe não entra aqui) */
  function repartirLuz(U, C) {
    var vaMax = C.luzIbMax.valor * C.tensaoFN.valor + 1e-6, nMax = C.luzPontosMax.valor;
    function va(g) { return g.reduce(function (s, u) { return s + u.va; }, 0); }
    function cabe(g) { return va(g) <= vaMax && g.reduce(function (s, u) { return s + u.n; }, 0) <= nMax; }
    if (!U.length) return [];
    var N = Math.max(Math.ceil(va(U) / vaMax - 1e-9), Math.ceil(U.reduce(function (s, u) { return s + u.n; }, 0) / nMax - 1e-9), U.filter(function (u) { return !u.solta; }).length >= 4 ? C.luzCircuitosMin.valor : 1), G = [];
    ["social", "servico", "intimo"].forEach(function (st) {
      var bins = [];
      U.forEach(function (u) { if (u.setor !== st) return; var b = bins.filter(function (g) { return cabe(g.concat([u])); })[0]; if (b) b.push(u); else bins.push([u]); });
      G = G.concat(bins);
    });
    function mistura(g) { var t = {}; g.forEach(function (u) { t[u.setor] = 1; }); return Object.keys(t).length > 1 && t.intimo ? 1.25 : 1; }
    while (G.length > N) {
      var par = null;
      for (var i = 0; i < G.length; i++) for (var j = i + 1; j < G.length; j++) { var s = G[i].concat(G[j]); if (cabe(s) && (!par || va(s) * mistura(s) < par.k - 1e-9)) par = { i: i, j: j, k: va(s) * mistura(s), s: s }; }
      if (!par) break;
      G[par.i] = par.s; G.splice(par.j, 1);
    }
    while (G.length < N) {
      var gi = -1; G.forEach(function (g, k) { if (g.length > 1 && (gi < 0 || va(g) > va(G[gi]))) gi = k; });
      if (gi < 0) break;
      var g0 = G[gi], corte = 1, dif = Infinity;
      for (var c = 1; c < g0.length; c++) { var d = Math.abs(va(g0.slice(0, c)) - va(g0.slice(c))); if (d < dif - 1e-9) { dif = d; corte = c; } }
      G.splice(gi, 1, g0.slice(0, corte), g0.slice(corte));
    }
    for (var volta = 0; volta < 10 && G.length > 1; volta++) {
      G.sort(function (x, y) { return va(y) - va(x); });
      var de = G[0], para = G[G.length - 1], razao = va(de) / Math.max(1, va(para)), troca = null; if (razao <= C.luzEquilibrio.valor + 1e-9 || de.length < 2) break;
      de.forEach(function (u) { var p2 = para.concat([u]), a2 = va(de) - u.va, b2 = va(p2), k = Math.max(a2, b2) / Math.max(1, Math.min(a2, b2)); if (cabe(p2) && k < razao - 0.05 && (!troca || k < troca.k)) troca = { k: k, u: u }; });
      if (!troca) break;
      de.splice(de.indexOf(troca.u), 1); para.push(troca.u);
    }
    return G.sort(function (x, y) { return U.indexOf(x[0]) - U.indexOf(y[0]); });
  }

  /* o equilíbrio da luz em cada pavimento: os circuitos que há × os que a regra faria hoje, do zero (sem o gravado nem o escolhido).
     → [{ pav, circuitos: [id…], maior, menor, razao, razaoNova, novos }] só dos pavimentos com 2 ou mais circuitos de luz */
  function equilibrioLuz(circs, existe, C) {
    var porPav = {}, out = [];
    function vaDe(ids, P) { return ids.reduce(function (s, id) { var p = P[id]; return s + (p && p.kind === "luz" ? p.va : 0); }, 0); }
    arr(circs).forEach(function (c) { if (c.tipo !== "luz") return; var p0 = c.pontos.map(function (id) { return existe[id]; }).filter(function (p) { return p && p.kind === "luz"; })[0]; if (p0) (porPav[p0.pavLuz] = porPav[p0.pavLuz] || []).push(c); });
    Object.keys(porPav).sort().forEach(function (pv) {
      var L = porPav[pv]; if (L.length < 2) return;
      var vs = L.map(function (c) { return vaDe(c.pontos, existe); }), mx = Math.max.apply(null, vs), mn = Math.min.apply(null, vs), livres = [], P = {};
      Object.keys(existe).forEach(function (id) { var p = existe[id]; if (p.kind !== "luz" || String(p.pavLuz) !== pv) return; var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.circManual = ""; livres.push(q); P[id] = q; });
      var nv = dividir(livres, null, C, null).circuitos.map(function (c) { return vaDe(c.pontos, P); });
      out.push({ pav: pv, circuitos: L.map(function (c) { return c.id; }), maior: r2(mx), menor: r2(mn), razao: r2(mx / Math.max(1, mn)), razaoNova: r2(Math.max.apply(null, nv) / Math.max(1, Math.min.apply(null, nv))), novos: nv.map(r2) });
    });
    return out;
  }

  /* ------------------------------------------------------------------ DIVISÃO EM CIRCUITOS */
  function chaveTug(p) { return p.grupo === "cozinha_servico" ? "tug-amb-" + p.amb : (p.grupo === "banheiro" ? "tug-banho-" + p.pav : (p.grupo === "externa" || p.grupo === "varanda" ? "tug-ext-" + p.pav : "tug-geral-" + p.pav)); }
  function dividir(pontos, guardado, C, qd) {
    var circs = [], porId = {}, ondeEsta = {}, avisos = [];
    function novo(id, tipo, chave, nome) { var c = { id: id, tipo: tipo, chave: chave, nome: nome, pontos: [] }; circs.push(c); porId[id] = c; return c; }
    var maxN = 0; function prox() { maxN++; return "C" + maxN; }
    arr(guardado && guardado.circuitos).forEach(function (g) { var m = /^C(\d+)$/.exec(g.id || ""); if (m) maxN = Math.max(maxN, +m[1]); });
    pontos.forEach(function (p) { var m = /^C(\d+)$/.exec(p.circManual || ""); if (m) maxN = Math.max(maxN, +m[1]); });
    var existe = {}; pontos.forEach(function (p) { existe[p.id] = p; });
    /* 1) o que está GRAVADO (o projeto anterior) — só os pontos que ainda existem */
    arr(guardado && guardado.circuitos).forEach(function (g) {
      var c = novo(g.id, g.tipo, g.chave, g.nome); c.guardado = g;
      arr(g.pontos).forEach(function (id) { if (existe[id] && !ondeEsta[id]) { c.pontos.push(id); ondeEsta[id] = c.id; } });
    });
    /* 2) o parâmetro Circuito que o usuário pôs no ponto vence o gravado */
    pontos.forEach(function (p) {
      if (!p.circManual || ondeEsta[p.id] === p.circManual) return;
      if (ondeEsta[p.id]) { var v = porId[ondeEsta[p.id]]; v.pontos.splice(v.pontos.indexOf(p.id), 1); }
      var c = porId[p.circManual] || novo(p.circManual, p.kind === "tue" ? "tue" : (p.kind === "tug" ? "tug" : "luz"), p.kind === "tug" ? chaveTug(p) : (p.kind === "tue" ? "tue-" + p.id : "luz-" + p.pav), "");
      c.pontos.push(p.id); ondeEsta[p.id] = c.id; c.manual = true;
    });
    /* 3) os pontos sem circuito: TUE = um circuito cada; TUG pela chave (cozinha/serviço por ambiente — 9.5.3.2); luz por pavimento */
    var orig = qd && qd.p ? [qd.p[0], qd.p[2]] : [0, 0];
    function ordem(L) { return L.slice().sort(function (x, y) { return d2([x.caixaP[0], x.caixaP[2]], orig) - d2([y.caixaP[0], y.caixaP[2]], orig) || (x.id < y.id ? -1 : 1); }); }
    function cabe(c, p) {
      var va = c.pontos.reduce(function (s, id) { return s + (existe[id] ? existe[id].va : 0); }, 0) + p.va;
      if (c.tipo === "tug") return va / C.tensaoFN.valor <= C.tugIbMax.valor + 1e-9 && c.pontos.length + 1 <= C.tugPontosMax.valor;
      if (c.tipo === "luz") { var nl = c.pontos.filter(function (id) { return existe[id] && existe[id].kind === "luz"; }).length + (p.kind === "luz" ? 1 : 0); return va / C.tensaoFN.valor <= C.luzIbMax.valor + 1e-9 && nl <= C.luzPontosMax.valor; }
      return false;
    }
    var soltos = pontos.filter(function (p) { return !ondeEsta[p.id]; });
    ordem(soltos.filter(function (p) { return p.kind === "tue"; })).forEach(function (p) { var c = novo(prox(), "tue", "tue-" + p.id, ""); c.pontos.push(p.id); ondeEsta[p.id] = c.id; });
    /* tomadas e luz: o AMBIENTE inteiro num circuito quando cabe (primeiro no circuito que já tem o ambiente, depois num da mesma
       chave, senão um novo); o ambiente que sozinho passa do limite reparte os pontos dele */
    function cabeLista(c, L) {
      var va = c.pontos.reduce(function (s, id) { return s + (existe[id] ? existe[id].va : 0); }, 0) + L.reduce(function (s, p) { return s + p.va; }, 0);
      if (c.tipo === "tug") return va / C.tensaoFN.valor <= C.tugIbMax.valor + 1e-9 && c.pontos.length + L.length <= C.tugPontosMax.valor;
      var nl = c.pontos.filter(function (id) { return existe[id] && existe[id].kind === "luz"; }).length + L.filter(function (p) { return p.kind === "luz"; }).length;
      return va / C.tensaoFN.valor <= C.luzIbMax.valor + 1e-9 && nl <= C.luzPontosMax.valor;
    }
    function donoDe(p) { return p.kind === "luz" && p.ambLuz != null ? p.ambLuz : p.amb; }   /* a arandela da fachada anda com o cômodo dela */
    function porAmbiente(L) { var m = {}, ord = []; L.forEach(function (p) { var k = donoDe(p); if (!m[k]) { m[k] = []; ord.push(k); } m[k].push(p); }); return ord.map(function (k) { return m[k]; }); }
    function alocar(tipo, chaveDe) {
      porAmbiente(ordem(soltos.filter(function (p) { return p.kind === (tipo === "luz" ? "luz" : "tug") && !ondeEsta[p.id]; }))).forEach(function (grupo) {
        var ch = chaveDe(grupo[0]), amb = donoDe(grupo[0]);
        var alvo = circs.filter(function (c) { return c.tipo === tipo && c.chave === ch && c.pontos.some(function (id) { return existe[id] && donoDe(existe[id]) === amb && existe[id].kind !== "interruptor"; }) && cabeLista(c, grupo); })[0] ||
                   (tipo === "luz" ? circs.filter(function (c) { return c.tipo === tipo && c.chave === ch && cabeLista(c, grupo) && c.pontos.some(function (id) { return existe[id] && existe[id].kind === "luz" && existe[id].setor === grupo[0].setor; }); })[0] : null) ||
                   circs.filter(function (c) { return c.tipo === tipo && c.chave === ch && cabeLista(c, grupo); })[0];
        if (!alvo) { var n0 = novo(prox(), tipo, ch, ""); if (cabeLista(n0, grupo)) alvo = n0; else { /* o ambiente sozinho não cabe: ponto a ponto */
          var atual = n0; grupo.forEach(function (p) { if (!cabe(atual, p)) atual = novo(prox(), tipo, ch, ""); atual.pontos.push(p.id); ondeEsta[p.id] = atual.id; }); return; } }
        grupo.forEach(function (p) { alvo.pontos.push(p.id); ondeEsta[p.id] = alvo.id; });
      });
    }
    alocar("tug", chaveTug);
    /* a luz: por setor no pavimento que ainda não tem circuito de luz (repartirLuz); onde já tem, o cômodo novo entra no circuito dele, no do setor ou no que couber */
    var pavLuz = {}; circs.forEach(function (c) { if (c.tipo === "luz") pavLuz[c.chave] = 1; });
    var livresLuz = {}; ordem(soltos.filter(function (p) { return p.kind === "luz" && !ondeEsta[p.id] && !pavLuz["luz-" + p.pavLuz]; })).forEach(function (p) { (livresLuz[p.pavLuz] = livresLuz[p.pavLuz] || []).push(p); });
    Object.keys(livresLuz).sort().forEach(function (pv) {
      var U = porAmbiente(livresLuz[pv]).map(function (g) { return { pontos: g, setor: g[0].setor || "social", solta: g[0].ambLuz == null, n: g.length, va: g.reduce(function (s, p) { return s + p.va; }, 0) }; });
      U = U.filter(function (u) { return u.n <= C.luzPontosMax.valor && u.va <= C.luzIbMax.valor * C.tensaoFN.valor + 1e-6; });   /* o cômodo que sozinho não cabe reparte os pontos dele, abaixo */
      repartirLuz(U, C).forEach(function (g) { var c = novo(prox(), "luz", "luz-" + pv, ""); g.forEach(function (u) { u.pontos.forEach(function (p) { c.pontos.push(p.id); ondeEsta[p.id] = c.id; }); }); });
    });
    alocar("luz", function (p) { return "luz-" + p.pavLuz; });
    soltos.filter(function (p) { return p.kind === "interruptor" && !ondeEsta[p.id]; }).forEach(function (p) {
      var c = circs.filter(function (k) { return k.tipo === "luz" && k.pontos.some(function (id) { return existe[id] && existe[id].kind === "luz" && existe[id].amb === p.amb; }); })[0];
      if (!c) { avisos.push("Interruptor " + p.id + " sem luminária no ambiente: ficou fora dos circuitos."); return; }
      c.pontos.push(p.id); ondeEsta[p.id] = c.id;
    });
    circs = circs.filter(function (c) { return c.pontos.length; });
    /* o nome do circuito (o gravado vale) */
    circs.forEach(function (c) {
      var ps = c.pontos.map(function (id) { return existe[id]; }).filter(Boolean), ambs = [];
      ps.forEach(function (p) { if (p.ambNome && ambs.indexOf(p.ambNome) < 0) ambs.push(p.ambNome); });
      var auto = c.tipo === "tue" ? (ps[0].aparelhoNome || "Uso específico") + (ps[0].ambNome ? " — " + ps[0].ambNome : "") : (c.tipo === "luz" ? "Iluminação" : "Tomadas") + " — " + ambs.join(", ");
      if (!c.nome) c.nome = auto;
    });
    return { circuitos: circs, ondeEsta: ondeEsta, avisos: avisos };
  }

  /* ------------------------------------------------------------------ FORNECIMENTO E DEMANDA (CEMIG ND-5.1) */
  function demandaDe(pontos, C) {
    var T = TB(), F = T.CEMIG, luzTug = 0, grupos = { b1: [], b3: [], b4: [], b5: [], c: [], d: [] }, pend = [], tem220 = false;
    pontos.forEach(function (p) {
      if (p.kind === "luz" || p.kind === "tug") luzTug += p.va;
      if (p.kind === "tue") { grupos[p.cemig || "b5"].push(p); if (p.tensao > C.tensaoFN.valor + 1) tem220 = true; }
    });
    var ciA = luzTug / 1000, fd = T.fdTabela10(ciA), a = ciA * fd / C.fpNaoAquecimento.valor;
    function grupo(L, aquec) { if (!L.length) return 0; var kw = L.reduce(function (s, p) { return s + p.w / 1000; }, 0); return kw * T.fdTabela13(L.length) / (aquec ? 1 : C.fpNaoAquecimento.valor); }
    var b1 = grupo(grupos.b1, true), b4 = grupo(grupos.b4, false), b5 = grupo(grupos.b5, false);
    var ate = grupos.b3.filter(function (p) { return p.w <= 3500; }), acima = grupos.b3.filter(function (p) { return p.w > 3500; });
    var b3 = (ate.length ? ate.reduce(function (s, p) { return s + p.w / 1000; }, 0) * T.fdTabela12(ate.length, false) : 0) + (acima.length ? acima.reduce(function (s, p) { return s + p.w / 1000; }, 0) * T.fdTabela12(acima.length, true) : 0);
    var cAr = grupos.c.length ? grupos.c.reduce(function (s, p) { return s + p.va / 1000; }, 0) * T.fdTabela13(grupos.c.length) : 0;
    var dMot = grupos.d.reduce(function (s, p) { return s + p.w / 1000 / C.fpNaoAquecimento.valor; }, 0);
    if (grupos.d.length) pend.push("Motores (" + grupos.d.map(function (p) { return p.aparelhoNome; }).join(", ") + "): a demanda das Tabelas 14 e 15 da ND-5.1 não foi transcrita — entrou 100 % da potência (conservador) — conferir.");
    var ciTue = pontos.filter(function (p) { return p.kind === "tue"; }).reduce(function (s, p) { return s + p.w / 1000; }, 0);
    var ci = ciA + ciTue, D = a + b1 + b3 + b4 + b5 + cAr + dMot;
    /* M5 (revisão 07/11/2026): a soma da iluminação e das tomadas é em VA e entra como kW (a favor da segurança: sem o fator de potência); o enquadramento (Tabelas 1 e 2) segue o mesmo critério, sem fonte nova */
    var ciTxt = f2(ci) + " kVA (somado como kW, a favor da segurança; fator de potência não aplicado — o RT pode reduzir)";
    /* o tipo de fornecimento (4.5.1) e a faixa (Tabelas 1 e 2) */
    var tipo, faixa = null, motivoTipo;
    if (ci <= F.tipos.A.ate_kW + 1e-9 && !tem220) { tipo = "A"; motivoTipo = "carga instalada " + ciTxt + " ≤ 8 kW, sem aparelho em 220 V (" + F.tipos.A.item + ")"; }
    else if (ci <= F.tipos.B.ate_kW + 1e-9) { tipo = "B"; motivoTipo = "carga instalada " + ciTxt + " ≤ 16 kW" + (tem220 && ci <= 8 ? " (aparelho em 220 V pede 2 fases)" : "") + " (" + F.tipos.B.item + ")"; }
    else if (ci <= F.tipos.C.ate_kW + 1e-9 && D <= F.tipos.C.demandaAte_kVA + 1e-9) { tipo = "C"; motivoTipo = "carga instalada " + ciTxt + " acima de 16 kW e até 75 kW, demanda " + f2(D) + " kVA ≤ 75 kVA (" + F.tipos.C.item + ")"; }
    else { tipo = null; motivoTipo = "carga instalada " + ciTxt + " / demanda " + f2(D) + " kVA acima do tipo C: medição indireta (ND-5.1 Tabela 4, não transcrita) — pendência"; pend.push("Fornecimento acima do tipo C da ND-5.1: " + motivoTipo + "."); }
    if (tipo === "A") faixa = F.tabela1.dados[0]; else if (tipo === "B") faixa = F.tabela1.dados[1];
    else if (tipo === "C") F.tabela2.dados.forEach(function (l) { if (!faixa && D <= l[2] + 1e-9) faixa = l; });
    var entrada = faixa ? { faixa: faixa[0], fios: faixa[3], fases: faixa[4], disjuntor_A: faixa[5], condutor_mm2: faixa[6], eletrodutoPVC_mm: faixa[7], eletrodutoAco_mm: faixa[8], aterramento_mm2: faixa[9], hastes: faixa[10], pe_mm2: faixa[11],
      tabela: tipo === "C" ? F.tabela2.item : F.tabela1.item } : null;
    return { cargaInstaladaTexto: ciTxt, cargaInstalada_kW: r2(ci), luzTomadas_kW: r2(ciA), fdLuzTomadas: fd, a: r2(a), b1: r2(b1), b3: r2(b3), b4: r2(b4), b5: r2(b5), c: r2(cAr), d: r2(dMot), demanda_kVA: r2(D),
      tipo: tipo, motivoTipo: motivoTipo, entrada: entrada, tem220: tem220, pendencias: pend,
      fonte: F.fonte + ", " + F.demanda.item + " (" + F.demanda.formula + "; " + F.tabela10.item + ", " + F.tabela12.item + ", " + F.tabela13.item + ")",
      grupos: { b1: grupos.b1.length, b3: grupos.b3.length, b4: grupos.b4.length, b5: grupos.b5.length, c: grupos.c.length, d: grupos.d.length } };
  }

  /* ------------------------------------------------------------------ FASES (4.2.5.6: o maior equilíbrio possível) */
  /* ⚠ A FASE E O NÚMERO DE DR (29/12/2026, #244). O DR bipolar serve circuitos de UMA fase, no máximo 4 (drCircuitosMax); a fase saía só pela carga. Roteiro do defeito: num sobrado
     de 22 circuitos, os 12 que pedem DR caíram 4, 1 e 7 em cada fase: 4 DR onde 3 bastam, 49 módulos e nenhum quadro da SINAPI (o maior tem 48). Quando trocar a fase de circuitos de
     tamanho parecido economiza um DR, troca — nunca aumentando a fase mais carregada em mais de 2 %, e nunca a fase que já está gravada */
  function juntarDR(circs, carga, va, fixo, comDR, C) {
    var N = C.drCircuitosMax.valor, fs = Object.keys(carga), teto = 1.02 * Math.max.apply(null, fs.map(function (f) { return carga[f]; }));
    function da(f, dr) { return circs.filter(function (c) { return c.fases === f && !!comDR(c) === dr; }); }
    function solto(c) { return !fixo[c.id]; }
    for (var volta = 0; volta < 6; volta++) {
      var melhor = null;
      fs.forEach(function (f) { fs.forEach(function (g) {
        if (f === g) return; var A = da(f, true), nf = A.length, ng = da(g, true).length;
        for (var k = 1; k <= N && k <= nf; k++) {
          if (Math.ceil((nf - k) / N) + Math.ceil((ng + k) / N) >= Math.ceil(nf / N) + Math.ceil(ng / N)) continue;
          var X = A.filter(solto), Y = da(g, false).filter(solto), tr = [], d = 0;   /* d: o que passa de f para g */
          for (var i = 0; i < k && X.length; i++) {
            var esc = null; X.forEach(function (x) { [null].concat(Y).forEach(function (y) { var m = d + va(x) - (y ? va(y) : 0), s = Math.max(carga[f] - m, carga[g] + m); if (!esc || s < esc.s - 1e-9) esc = { s: s, x: x, y: y, m: m }; }); });
            tr.push(esc); d = esc.m; X.splice(X.indexOf(esc.x), 1); if (esc.y) Y.splice(Y.indexOf(esc.y), 1);
          }
          if (tr.length < k) continue; var pico = Math.max(carga[f] - d, carga[g] + d);
          if (pico <= teto + 1e-6 && (!melhor || pico < melhor.pico - 1e-9)) melhor = { f: f, g: g, tr: tr, d: d, pico: pico };
        }
      }); });
      if (!melhor) return;
      melhor.tr.forEach(function (t) { t.x.fases = melhor.g; if (t.y) t.y.fases = melhor.f; }); carga[melhor.f] -= melhor.d; carga[melhor.g] += melhor.d;
    }
  }
  function distribuirFases(circs, existe, tipo, C, comDR) {
    var fases = tipo === "C" ? ["A", "B", "C"] : (tipo === "B" ? ["A", "B"] : ["A"]), carga = {}; fases.forEach(function (f) { carga[f] = 0; });
    function ok(s) { return s && s.split("").every(function (f) { return fases.indexOf(f) >= 0; }); }
    function va(c) { return c.pontos.reduce(function (s, id) { return s + (existe[id] ? existe[id].va : 0); }, 0); }
    var L = circs.slice().sort(function (x, y) { return va(y) - va(x) || (x.id < y.id ? -1 : 1); });
    /* o que está gravado e ainda vale fica */
    L.forEach(function (c) { var g = c.guardado; if (g && ok(g.fases) && (g.fases.length === 2) === (c.tensao > C.tensaoFN.valor + 1)) { c.fases = g.fases; c.fases.split("").forEach(function (f) { carga[f] += va(c) / c.fases.length; }); } });
    var fixo = {}; L.forEach(function (c) { if (c.fases) fixo[c.id] = 1; });
    L.forEach(function (c) {
      if (c.fases) return;
      if (c.tensao > C.tensaoFN.valor + 1) {
        if (fases.length < 2) { c.fases = null; return; }
        var pares = fases.length === 3 ? ["AB", "BC", "CA"] : ["AB"], b = pares.sort(function (x, y) { return (carga[x[0]] + carga[x[1]]) - (carga[y[0]] + carga[y[1]]); })[0];
        c.fases = b; carga[b[0]] += va(c) / 2; carga[b[1]] += va(c) / 2;
      } else { var f = fases.slice().sort(function (x, y) { return carga[x] - carga[y]; })[0]; c.fases = f; carga[f] += va(c); }
    });
    if (comDR && fases.length > 1) juntarDR(L, carga, va, fixo, comDR, C);
    return { fases: fases, carga: carga };
  }

  /* ------------------------------------------------------------------ CONDUTORES DE UM CIRCUITO EM CADA ELETRODUTO
     F, N e PE até os pontos; na descida do interruptor, F e retorno (paralelo: 3); entre luminárias do ambiente, mais o retorno */
  function condutoresPorTrecho(c, existe, rotas) {
    var porT = {};
    function soma(t, papel, n) { var o = porT[t] || (porT[t] = { F: 0, N: 0, PE: 0, R: 0 }); o[papel] = Math.max(o[papel], n); }
    var ps = c.pontos.map(function (id) { return existe[id]; }).filter(Boolean);
    if (c.tipo !== "luz") {
      ps.forEach(function (p) { var r = rotas[p.id]; if (!r) return; r.trechos.forEach(function (t) { soma(t, "F", c.fases && c.fases.length === 2 ? 2 : 1); if (!(c.fases && c.fases.length === 2)) soma(t, "N", 1); soma(t, "PE", 1); }); });
      return porT;
    }
    var noLuz = {}, noInt = {};
    ps.forEach(function (p) {
      var r = rotas[p.id]; if (!r) return;
      r.trechos.forEach(function (t) { if (p.kind === "luz") noLuz[t] = (noLuz[t] || []).concat([p]); else noInt[t] = (noInt[t] || []).concat([p]); });
    });
    Object.keys(noLuz).forEach(function (t) {
      soma(t, "F", 1); soma(t, "N", 1); soma(t, "PE", 1);
      /* retorno entre as luminárias do mesmo ambiente: o trecho que leva à luminária mas não ao interruptor dela */
      noLuz[t].forEach(function (p) {
        var ints = ps.filter(function (q) { return q.kind === "interruptor" && q.amb === p.amb; });
        if (ints.length && ints.every(function (q) { var rq = rotas[q.id]; return !rq || rq.trechos.indexOf(t) < 0; })) soma(t, "R", 1);
      });
    });
    Object.keys(noInt).forEach(function (t) {
      if (noLuz[t]) return;
      soma(t, "F", 1); soma(t, "R", noInt[t].some(function (q) { return q.paralelo; }) ? 2 : 1);
    });
    return porT;
  }
  function nCond(o) { return o.F + o.N + o.PE + o.R; }

  /* ------------------------------------------------------------------ DIMENSIONAR UM CIRCUITO */
  function dimensionar(c, existe, info, C, ref) {
    var T = TB(), V = c.tensao, ps = c.pontos.map(function (id) { return existe[id]; }).filter(Boolean);
    var va = ps.reduce(function (s, p) { return s + p.va; }, 0), ib = va / V;
    var secMin = c.tipo === "luz" ? T.T47.iluminacao : T.T47.forca, ft = T.fatorTemperatura(C.tempAmbiente.valor), fa = T.fatorAgrupamento(info.nAgrup);
    var limTerm = T.QUEDA.terminal_pct, limTotal = T.QUEDA.entregaSecundaria_pct - (ref && ref.dvAlim != null ? ref.dvAlim : C.quedaAlimentadorMax.valor), lim = Math.min(limTerm, limTotal);
    function dv(S) { var r = T.r70(S); return r == null ? Infinity : 200 * (r / 1000) * info.L * ib / V; }
    function inDe(i) { var L = T.DISJUNTORES_A; for (var k = 0; k < L.length; k++) if (L[k] >= i - 1e-9) return L[k]; return null; }
    var In = inDe(Math.max(ib, 0.01)), res = null, motivos = [];
    if (In == null) motivos.push("corrente de projeto " + f2(ib) + " A acima do maior disjuntor DIN da SINAPI (50 A)");
    /* o gravado (escolha anterior ou manual) fica se ainda atende tudo */
    var g = c.guardado;
    function confere(S, In0) {
      var iz0 = T.iz(info.metodo.ref, 2, S); if (iz0 == null || In0 == null) return null;
      var izc = iz0 * ft * fa, q = dv(S);
      return { S: S, In: In0, iz: iz0, izc: r2(izc), dv: r2(q), ok: S >= secMin - 1e-9 && ib <= In0 + 1e-9 && In0 <= izc + 1e-9 && q <= lim + 1e-9 };
    }
    if (g && g.secao && g.disjuntor) { var cg = confere(Number(g.secao), Number(g.disjuntor)); if (cg && cg.ok && (!In || cg.In >= In)) { res = cg; res.mantido = true; } }
    if (!res && In != null) T.SECOES.forEach(function (S) { if (res || S < secMin - 1e-9) return; var k = confere(S, In); if (k && k.ok) res = k; });
    if (!res) {
      var S16 = confere(16, In || 50); res = S16 || { S: 16, In: In || 50, iz: null, izc: null, dv: null };
      res.ok = false;
      if (In != null) motivos.push("nenhuma seção até 16 mm² atende Iz e a queda de tensão (" + (S16 ? "16 mm²: Iz corrigida " + f2(S16.izc) + " A, ΔV " + f2(S16.dv) + " %" : "") + ") — divida o circuito");
    }
    return { va: r2(va), ib: r2(ib), V: V, secMin: secMin, ft: ft, fa: fa, nAgrup: info.nAgrup, metodo: info.metodo, L: r2(info.L), estimado: !!info.estimado,
      secao: res.S, In: res.In, iz: res.iz, izc: res.izc, dv: res.dv, limiteQueda: lim, ok: !!res.ok, mantido: !!res.mantido, pe: T.secaoPE(res.S), motivos: motivos };
  }

  /* ------------------------------------------------------------------ DR (5.1.3.2.2) — que circuito exige, e os grupos */
  function exigeDR(c, existe, L) {
    var T = TB(), porAmb = {}; L.ambientes.forEach(function (a) { porAmb[a.id] = a; });
    var ps = c.pontos.map(function (id) { return existe[id]; }).filter(Boolean), why = [];
    ps.forEach(function (p) {
      if (p.kind === "interruptor") return;   /* interruptor não é ponto de utilização */
      /* a altura da LUMINÁRIA (Altura_montagem), limitada ao pé-direito — revisão 21/10/2026: usava só o pé-direito, e a arandela a
         1,80 m da área de serviço ficava sem DR (a nota 3 só dispensa o ponto de luz a 2,50 m ou mais) */
      var a = porAmb[p.amb], g = p.grupo, t = p.tipoAmb, pe = a ? num(a.pe, 2.6) : 2.6, h = p.kind === "luz" ? Math.min(num(p.h, pe), pe) : num(p.h, 0);
      /* ⚠ 28/12/2026: a alínea a) fala do LOCAL que tem banheira ou chuveiro, não do nome: a suíte com o banho aberto para o quarto e a área de serviço com
         chuveiro também entram (a.temBanho vem das peças — js/eleauto.js leitura). Antes só o grupo "banheiro" contava, e o banheiro chamado "SUÍTE" ficava sem DR. */
      if (g === "banheiro" || (a && a.temBanho)) { why.push("a"); return; }
      if ((g === "externa" || g === "varanda") && p.kind !== "luz") { why.push("b"); return; }
      if (g === "cozinha_servico" || t === "garagem") { if (p.kind === "luz" && h >= T.DR.nota3_luzAltura_m - 1e-9) return; why.push("d"); }
    });
    var u = []; why.forEach(function (w) { if (u.indexOf(w) < 0) u.push(w); });
    return u.sort();
  }
  /* ⚠ O DR NÃO tem proteção de sobrecarga (interruptor DR): pela 6.3.6.2.2 a) a sobrecorrente é dos disjuntores e o DR tem de
     suportar o que passa por ele. Critério RA conservador (integração n23, 23/10/2026): a corrente nominal do DR ≥ a soma das
     correntes nominais dos disjuntores a jusante, limitada à do disjuntor geral (que é o que de fato limita o conjunto) — antes só
     ≥ a soma das correntes de PROJETO, e um DR de 25 A ficava atrás de 16 + 16 A de cozinha. Sem DR em série no projeto (os DR
     de 30 mA saem do barramento, depois só do geral), a seletividade entre DR da 6.3.6.3 não se aplica. */
  function agruparDR(circs, C, inGeral) {
    var T = TB(), grupos = [], k = 0;
    var porFase = {};
    circs.filter(function (c) { return c.dr && c.dr.length; }).forEach(function (c) { (porFase[c.fases || "?"] = porFase[c.fases || "?"] || []).push(c); });
    function exigido(somaIb, somaIn, maxIn) { var lim = inGeral != null ? Math.min(somaIn, inGeral) : somaIn; return Math.max(somaIb, maxIn, lim); }
    Object.keys(porFase).sort().forEach(function (f) {
      var atual = null;
      porFase[f].forEach(function (c) {
        var ib = c.dim.ib, inC = num(c.dim.In, 0);
        function drIn(req) { var L = T.DR_A; for (var i = 0; i < L.length; i++) if (L[i] >= req - 1e-9) return L[i]; return null; }
        if (atual && atual.circuitos.length < C.drCircuitosMax.valor && drIn(exigido(atual.somaIb + ib, atual.somaIn + inC, Math.max(atual.maxIn, inC))) != null) {
          atual.circuitos.push(c.id); atual.somaIb += ib; atual.somaIn += inC; atual.maxIn = Math.max(atual.maxIn, inC); atual.In = drIn(exigido(atual.somaIb, atual.somaIn, atual.maxIn));
        } else {
          atual = { id: "DR" + (++k), fases: f, polos: 2, circuitos: [c.id], somaIb: ib, somaIn: inC, maxIn: inC, In: drIn(exigido(ib, inC, inC)) };
          grupos.push(atual);
        }
        c.drId = atual.id;
      });
    });
    grupos.forEach(function (g) { g.somaIb = r2(g.somaIb); g.sensibilidade_mA = 30; });
    return grupos;
  }

  /* corrente de linha da fase `f` = soma VETORIAL das correntes dos circuitos (com o mesmo fator de potência): a carga fase-neutro entra a 0°, a carga entre
     fases a +30° (com a fase seguinte) ou −30° (com a anterior), porque V_AB = V_A − V_B está 30° adiantada de V_A; a trifásica equilibrada entra a 0° */
  var FASE_SEGUINTE = { A: "B", B: "C", C: "A" };
  function correnteDaFase(circs, f) {
    var re = 0, im = 0;
    arr(circs).forEach(function (c) {
      var fx = String(c && c.fases || ""), ib = num(c && c.dim && c.dim.ib, 0); if (fx.indexOf(f) < 0) return;
      if (fx.length === 2) { re += ib * Math.sqrt(3) / 2; im += (FASE_SEGUINTE[f] === fx.replace(f, "") ? 1 : -1) * ib / 2; } else re += ib;
    });
    return Math.sqrt(re * re + im * im);
  }
  /* ⚠ O DISJUNTOR GERAL × O DA ENTRADA (25/12/2026). Roteiro do defeito: a corrente da fase era a soma ARITMÉTICA das correntes dos circuitos. Uma carga em 220 V não está em
     fase com a de 127 V, então a soma aritmética passa até 15 % da corrente real. Numa casa de 28,62 kVA de demanda (75 A por fase; entrada C2 da ND-5.1, 80 A) ela
     dava 82,9 A, o geral saía de 100 A e o auditor acusava "acima do disjuntor da entrada" — erro que ninguém consegue resolver, porque a entrada sai da mesma demanda.
     A soma aritmética continua mandando (a favor da segurança); só quando ela pede um geral acima do disjuntor da entrada a corrente é refeita pela
     soma vetorial, e o geral é o maior valor da série entre essa corrente e o disjuntor da entrada. Se nem a vetorial cabe, o erro fica: a entrada é que está pequena. */
  function disjuntorGeral(circs, fases, k, inEntrada) {
    var serie = TB().GERAL_A, soma = 0, vet = 0, In = null;
    arr(fases).forEach(function (f) {
      var s = 0; arr(circs).forEach(function (c) { if (c.fases && c.fases.indexOf(f) >= 0) s += c.dim.ib; });
      soma = Math.max(soma, s * k); vet = Math.max(vet, correnteDaFase(circs, f) * k);
    });
    serie.forEach(function (x) { if (In == null && x >= soma - 1e-9) In = x; });
    if (inEntrada && In != null && In > inEntrada) {
      var cabe = serie.filter(function (x) { return x >= vet - 1e-9 && x <= inEntrada + 1e-9; });
      if (cabe.length) return { In: cabe[cabe.length - 1], ib: vet, vetorial: true, aritmetica: soma, inAritmetica: In };
    }
    return { In: In, ib: soma, vetorial: false };
  }
  /* ------------------------------------------------------------------ ANALISAR */
  /* ⚠ O PAVIMENTO DE CADA ELETRODUTO — fonte única das pranchas (js/elepranchas.js e js/eleprancharef.js), 12/2026. Antes cada
     planta recortava os eletrodutos por uma janela de cota (ym < cota do pavimento de cima − 0,40): o eletroduto do FORRO ou do
     teto (laje) do térreo, a 2,5–2,9 m, caía na folha de cima quando o pavimento de cima ficava abaixo de ~3,3 m (casa térrea real:
     a planta do térreo do padrão de referência saiu sem eletroduto nenhum). Regra: o eletroduto de PISO é do pavimento em cujo piso
     está (tolerância de 0,30 m, a de sempre); o resto (teto, forro, laje, parede) é do pavimento em que COMEÇA — o do teto/forro é do
     pavimento de baixo, mesmo dentro da laje que é o piso do de cima.
     ⚠ E o eletroduto sobre um AMBIENTE é do pavimento do ambiente: o forro do estar de pé-direito duplo da casa real está a 4,43 m,
     acima da cota do caixote (4,40) — pela cota só, os 26 eletrodutos do forro do estar iam para a folha do caixote. */
  function dentroPol(p, P) {
    var c = false;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1] + 1e-15) + a[0]) c = !c; }
    return c;
  }
  function pavDoTrecho(L, t) {
    var ps = arr(L && L.pavimentos); if (!t || !t.p1 || !t.p2 || ps.length < 2) return 0;
    var y1 = num(t.p1.y, 0), y2 = num(t.p2.y, 0), y0 = Math.min(y1, y2), k = 0, i;
    if (t.aplicacao === "piso") { for (i = 0; i < ps.length; i++) if (Math.max(y1, y2) >= num(ps[i].cota, 0) - 0.3) k = i; return k; }
    var m = [(num(t.p1.x, 0) + num(t.p2.x, 0)) / 2, (num(t.p1.z, 0) + num(t.p2.z, 0)) / 2], ym = (y1 + y2) / 2, cands = [], amb = null;
    arr(L.ambientes).forEach(function (a) {
      var b = num(a.base, 0), topo = b + num(a.pe, 2.6) + 0.6;
      if (arr(a.pts).length && ym >= b - 0.3 && ym <= topo && dentroPol(m, a.pts)) cands.push(a);
    });
    /* dentro de um ambiente (meio do eletroduto a 0,25 m ou mais acima do piso dele): o mais alto deles */
    cands.forEach(function (a) { if (ym >= num(a.base, 0) + 0.25 && (!amb || num(a.base, 0) > num(amb.base, 0))) amb = a; });
    if (amb && amb.pav != null) return amb.pav;
    /* fora de ambiente ou na faixa do piso de um pavimento (até 0,30 m acima dele, sem marca de piso): é o forro/a laje do de BAIXO */
    for (i = 0; i < ps.length; i++) if (y0 >= num(ps[i].cota, 0) + 0.3) k = i;
    return k;
  }
  /* os pavimentos que VIRAM FOLHA: só o que tem ponto ligado a circuito (v2.3) — pavimento sem elétrica nunca gera planta vazia.
     → [{ k, nome, cota }] (k = índice em leitura.pavimentos). As duas pranchas leem daqui. */
  function pavimentosComEletrica(Z) {
    var L = (Z && Z.leitura) || {}, nomes = arr(L.pavimentos), ps = {}, noCirc = {};
    arr(Z && Z.circuitos).forEach(function (ci) { arr(ci.pontos).forEach(function (id) { noCirc[id] = 1; }); });
    arr(Z && Z.pontos).forEach(function (p) { if (noCirc[p.id]) ps[p.pav || 0] = 1; });
    return Object.keys(ps).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { return { k: k, nome: (nomes[k] && nomes[k].nome) || ("Pavimento " + (k + 1)), cota: num(nomes[k] && nomes[k].cota, 0) }; });
  }
  function analisar(o) {
    o = o || {};
    var T = TB(), EAl = EA(), Tr = TR(), C = criterios(o.criterios), est = o.estado, aval = o.avaliarFam, avisos = [], pend = [];
    if (!T || !EAl || !Tr) return { ok: false, motivo: "Motores elétricos não carregados (eletabelas.js, eleauto.js, eletracado.js).", criterios: C };
    var L = EAl.leitura(est, aval);
    if (!L.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes e os pontos elétricos antes dos circuitos.", criterios: C };
    var pontos = lerPontos(est, aval, L, C), existe = {}; pontos.forEach(function (p) { existe[p.id] = p; });
    if (!pontos.some(function (p) { return p.kind !== "interruptor"; })) return { ok: false, motivo: "Não há pontos elétricos no modelo: rode \"Lançar pontos elétricos\" primeiro.", criterios: C, leitura: L, pontos: pontos };
    var qd = o.quadro || quadroDe(est, aval), guardado = qd && qd.projeto ? qd.projeto : (o.projetoBase || null);
    if (!qd) { qd = proporQuadro(L, est, aval, pontos, C); if (!qd) pend.push({ texto: "Não achei parede livre para o quadro (térreo, fora de banheiro/serviço/área externa): ponha o quadro à mão (Instalações › Quadro elétrico) e rode de novo." }); }
    if (qd && !qd.ambNome && qd.dir && L.ambDe) { var aq = L.ambDe([qd.p[0] + qd.dir[0] * 0.3, qd.p[2] + qd.dir[1] * 0.3], 0), aQ = L.ambientes.filter(function (x) { return x.id === aq; })[0]; if (aQ) { qd.amb = aQ.id; qd.ambNome = aQ.nome; } }
    var dv0 = dividir(pontos, guardado, C, qd), circs = dv0.circuitos; avisos = avisos.concat(dv0.avisos);
    circs.forEach(function (c) { var ps = c.pontos.map(function (id) { return existe[id]; }).filter(Boolean); c.tensao = c.tipo === "tue" && ps[0] ? ps[0].tensao : C.tensaoFN.valor; });
    var dem = demandaDe(pontos, C); dem.pendencias.forEach(function (t) { pend.push({ texto: t }); });
    var fs = distribuirFases(circs, existe, dem.tipo || "C", C, function (c) { return exigeDR(c, existe, L).length > 0; });
    circs.forEach(function (c) { if (!c.fases) pend.push({ circuito: c.id, texto: c.id + " (" + c.nome + "): aparelho em 220 V num fornecimento de 1 fase — o tipo de fornecimento precisa de 2 fases." }); });
    /* as ROTAS: cada circuito anda só pelos eletrodutos DELE (o projeto grava a atribuição — senão o Dijkstra punha os fios de um
       circuito no eletroduto de outro e o agrupamento saía errado); o eletroduto feito à mão, sem registro, serve a qualquer um */
    var estG = o.estadoRede || est, atrib = {}, at0 = guardado && guardado.eletrodutos ? guardado.eletrodutos : {};
    Object.keys(at0).forEach(function (t) { atrib[t] = arr(at0[t]).slice(); });
    Object.keys(o.atribuicao || {}).forEach(function (t) { atrib[t] = arr(o.atribuicao[t]).slice(); });
    var nosPontos = pontos.map(function (p) { return { id: p.id, no: p.caixaP, caixa: p.caixa }; });
    var G = Tr.grafo(estG, qd && qd.p ? { id: qd.id || "QD", p: qd.p, raio: qd.raio, u: qd.u, dir: qd.dir, largura: qd.largura, altura: qd.altura } : null, nosPontos), rotas = {};
    Object.keys(atrib).forEach(function (t) { if (!G.trechos[t]) delete atrib[t]; });   /* eletroduto apagado sai do registro */
    /* (mapa à parte: o trecho do grafo é o mesmo objeto do estado — não se escreve nele) */
    var pavTrecho = {}; Object.keys(G.trechos || {}).forEach(function (t) { if (G.trechos[t]) pavTrecho[t] = pavDoTrecho(L, G.trechos[t]); });
    /* circuito que saiu do projeto (redividido) sai do registro; o eletroduto que fica sem circuito volta a servir a qualquer um */
    var idsC = {}; circs.forEach(function (c) { idsC[c.id] = 1; });
    Object.keys(atrib).forEach(function (t) { atrib[t] = atrib[t].filter(function (id) { return idsC[id]; }); if (!atrib[t].length) delete atrib[t]; });
    var temAtrib = Object.keys(atrib).length > 0;
    circs.forEach(function (c) {
      /* o eletroduto do PRÓPRIO circuito primeiro; o sem registro (à mão, ou que ficou sem circuito) só se o caminho dele for bem mais curto */
      var R0 = Tr.rotas(G, { pontos: c.pontos, permitido: function (t) { var a = atrib[t]; return !a || a.indexOf(c.id) >= 0; }, peso: function (t) { return atrib[t] || !temAtrib ? 1 : 5; } });
      Object.keys(R0).forEach(function (pid) { rotas[pid] = R0[pid]; });
      /* o ponto que mudou de circuito (à mão ou ao redividir) e só chega pelo eletroduto de outro: usa esse caminho e o registro
         do eletroduto passa a ter os dois circuitos (o agrupamento conta) */
      var faltam = c.pontos.filter(function (id) { return !rotas[id]; });
      if (faltam.length) {
        var R1 = Tr.rotas(G, { pontos: faltam });
        Object.keys(R1).forEach(function (pid) { rotas[pid] = R1[pid]; R1[pid].trechos.forEach(function (t) { if (atrib[t] && atrib[t].indexOf(c.id) < 0) atrib[t].push(c.id); }); });
      }
    });
    /* circuitos por eletroduto (pelo uso real das rotas) */
    /* ⚠ FIAÇÃO DA LIGAÇÃO DA ILUMINAÇÃO (integração n23): no eletroduto que a ligação traçou, os condutores do circuito de luz da
       sala são os DELA (fase, neutro, terra, retorno e os retornos do paralelo/intermediário, um a um) — ela sabe o esquema; aqui
       só a seção vem do dimensionamento. Um circuito, uma contagem: o cabo não sai em dobro (o js/biminst.js deixa de somar a
       fiação da ligação quando há projeto — ver cuidaDoCabo). */
    var ligFio = {};
    arr(estG && estG.instalacoes && estG.instalacoes.ligacoes).forEach(function (r) {
      Object.keys((r && r.fiacao) || {}).forEach(function (t) {
        var o2 = { F: 0, N: 0, PE: 0, R: 0 };
        txt(r.fiacao[t].c).split(" ").forEach(function (k) { if (!k) return; if (k === "F") o2.F++; else if (k === "N") o2.N++; else if (k === "T") o2.PE++; else o2.R++; });
        ligFio[t] = { amb: r.amb, cond: o2 };
      });
    });
    var porTrecho = {}; circs.forEach(function (c) {
      c.cond = condutoresPorTrecho(c, existe, rotas);
      if (c.tipo === "luz") {
        var ambsLuz = {}; c.pontos.forEach(function (id) { var p0 = existe[id]; if (p0 && p0.kind === "luz") ambsLuz[p0.amb] = 1; });
        /* TODO eletroduto da ligação da sala leva os condutores dela, esteja ou não na rota mais curta do quadro a cada ponto (revisão
           adversarial n23: o tronco cruza por cima da descida do interruptor e a rota "pulava" os retornos do paralelo — eletroduto
           cobrado sem fio). O que a rota acrescenta fora dos tubos da ligação fica (lado conservador). */
        Object.keys(ligFio).forEach(function (t) { var lf = ligFio[t]; if (lf && ambsLuz[lf.amb] && G.trechos[t]) { c.cond[t] = copia(lf.cond); c.condLig = (c.condLig || 0) + 1; } });
      }
      Object.keys(c.cond).forEach(function (t) { (porTrecho[t] = porTrecho[t] || []).push(c.id); });
    });
    /* ⚠ o registro do eletroduto por onde NENHUM circuito passa sai do projeto (ele volta a servir a qualquer um). Roteiro (revisão
       adversarial de 18/12/2026): tirar a tomada do box deixava os eletrodutos que ficam (o feito à mão no caminho dela e os que o
       ligam à rede) com o "C7" gravado sem fio nenhum do C7 passando — a fiação 3D desenhava o circuito do ponto apagado até a
       caixa de passagem. (As rotas acima já respeitaram o registro; isto só muda o que vai gravado.) */
    Object.keys(atrib).forEach(function (t) { if (!(porTrecho[t] && porTrecho[t].length)) delete atrib[t]; });
    var porAmb = {}; L.ambientes.forEach(function (a) { porAmb[a.id] = a; });
    function aplDe(t) { var tt = G.trechos[t]; return tt ? (tt.aplicacao || (Math.abs(num(tt.p1.y, 0) - num(tt.p2.y, 0)) > 0.3 ? "parede" : "laje")) : "laje"; }
    circs.forEach(function (c) {
      var ps = c.pontos.map(function (id) { return existe[id]; }).filter(Boolean), Lmax = 0, piorRef = null, estimado = false, semRota = [], ts = {}, Lest = {};
      ps.forEach(function (p) {
        var r = rotas[p.id];
        if (!r) {
          estimado = true; semRota.push(p.id);
          if (qd && qd.p) { var a = porAmb[p.amb], teto = a ? num(a.base, 0) + num(a.pe, 2.6) : qd.topo[1] + 1.2, le = Math.abs(p.caixaP[0] - qd.p[0]) + Math.abs(p.caixaP[2] - qd.p[2]) + Math.abs(teto - qd.topo[1]) + Math.abs(teto - p.caixaP[1]); Lest[p.id] = r2(le); Lmax = Math.max(Lmax, le); }
          return;
        }
        Lmax = Math.max(Lmax, r.comprimento);
        r.trechos.forEach(function (t) { ts[t] = 1; var m = T.T33[aplDe(t)] || T.T33.laje; if (!piorRef || T.ORDEM_METODO.indexOf(m.ref) < T.ORDEM_METODO.indexOf(piorRef.ref)) piorRef = { ref: m.ref, metodo: m.metodo, apl: aplDe(t), nivel: m.nivel }; });
      });
      if (!piorRef) piorRef = { ref: T.T33.laje.ref, metodo: T.T33.laje.metodo, apl: "laje", nivel: "C", estimado: true };
      c.semRota = semRota; c.semRotaL = Lest; c.Lmax = Lmax; c.metodoRef = piorRef; c.estimado = estimado; c.trechosRota = Object.keys(ts);
      c.dr = exigeDR(c, existe, L);
      c.polos = c.fases && c.fases.length === 2 ? 2 : 1;
    });
    /* AGRUPAMENTO (Tabela 42, ref. 1: circuitos no mesmo eletroduto) com a 6.2.5.5.2 — o circuito cuja corrente de projeto não passa de
       30 % da capacidade dele (já com o fator) não conta para os outros. Iterado até parar de mudar (no máximo 5 voltas). */
    function contaAgrup(c, despr) { var n = 1; c.trechosRota.forEach(function (t) { var k = (porTrecho[t] || []).filter(function (id) { return id === c.id || !despr[id]; }).length; if (k > n) n = k; }); return n; }
    function dimTodos(dvAlim) {
      var despr = {};
      for (var it = 0; it < 5; it++) {
        circs.forEach(function (c) { c.dim = dimensionar(c, existe, { L: c.Lmax, nAgrup: contaAgrup(c, despr), metodo: c.metodoRef, estimado: c.estimado }, C, { dvAlim: dvAlim }); });
        var novo = {}, igual = true;
        circs.forEach(function (c) { if (c.dim.izc && c.dim.ib <= T.AGRUP30 * c.dim.izc + 1e-9) novo[c.id] = 1; });
        circs.forEach(function (c) { if (!!novo[c.id] !== !!despr[c.id]) igual = false; });
        if (igual) break;
        despr = novo;
      }
      circs.forEach(function (c) { c.dim.desprezado = !!despr[c.id]; });
    }
    dimTodos(null);
    /* geral, alimentador e queda do alimentador */
    var nF = fs.fases.length;
    var ciKVA = pontos.reduce(function (s, p) { return s + (p.va || 0) / 1000; }, 0), k = ciKVA > 0 ? Math.min(1, dem.demanda_kVA / ciKVA) : 1;
    var dg = disjuntorGeral(circs, fs.fases, k, dem.entrada ? dem.entrada.disjuntor_A : null), iMax = dg.ib;
    /* revisão 21/10/2026: o geral ia só até 50 A (63 A no tripolar) — o SOBRADO de teste (70,6 A) saía SEM disjuntor geral e sem
       alimentador, no orçamento e no auditor, em silêncio. Agora a série usual até 250 A; acima do DIN da SINAPI o orçamento usa a
       composição pública de maior preço que cobre (provisório — js/eletabelas.js disjuntorCodigo) */
    var inG = dg.In;
    var geral = { In: inG, polos: nF, ib: r2(iMax), fatorDemanda: r2(k), regra: "corrente de demanda da fase mais carregada = soma " + (dg.vetorial ? "VETORIAL " : "") + "das correntes de projeto da fase × (demanda ND-5.1 ÷ carga instalada)" +
      (dg.vetorial ? " — cargas em " + C.tensaoFF.valor + " V a ±30°; a soma aritmética (" + f2(dg.aritmetica) + " A) pediria " + dg.inAritmetica + " A" : "") + "; o disjuntor geral não passa do disjuntor da entrada (critério RA, seletividade)" };
    if (dg.vetorial) { geral.vetorial = true; geral.aritmetica = r2(dg.aritmetica); geral.inAritmetica = dg.inAritmetica; }
    if (inG == null) pend.push({ texto: "Disjuntor geral: " + f2(iMax) + " A por fase passa de 250 A — divida a instalação em mais de um quadro ou faça o projeto do quadro geral à parte." });
    if (dem.entrada && inG != null && inG > dem.entrada.disjuntor_A) pend.push({ texto: "Disjuntor geral de " + inG + " A acima do disjuntor da entrada CEMIG (" + dem.entrada.disjuntor_A + " A): reveja o fornecimento." });
    var alim = { comprimento: C.alimentadorComprimento.valor, provisorio: !(C.alimentadorComprimento.alterado || C.alimentadorComprimento.informado), nCarr: nF === 1 ? 2 : 3, ref: "B1" }, secA = null;
    /* ⚠ 25/10/2026: o comprimento INFORMADO do alimentador vai gravado no projeto do quadro (informado: true) e vale nas contas
       seguintes que não passam critério — o Orçamento pelo modelo (servicosOrc) e o auditor sem a tela: antes o critério do
       usuário só vivia no aparelho (localStorage da tela dos circuitos) e o orçamento voltava aos 15 m PROVISÓRIOS (projeto exemplo) */
    if (!(C.alimentadorComprimento.alterado || C.alimentadorComprimento.informado) && guardado && guardado.alimentador && guardado.alimentador.informado && Number(guardado.alimentador.comprimento) > 0) {
      alim.comprimento = Number(guardado.alimentador.comprimento); alim.provisorio = false; alim.informadoNoProjeto = true;
    }
    /* o PADRÃO DE ENTRADA no modelo (js/elepadrao.js, 28/12/2026): o alimentador é medido dele ao quadro. Vale, nesta ordem: o informado nos critérios; o informado
       que o quadro gravou JÁ COM o padrão no modelo (comPadrao: a pessoa viu a medida e preferiu outra); a medida do modelo; o provisório.
       ⚠ o informado ANTES de haver padrão no modelo cede para a medida: era o palpite de quando não havia o que medir */
    var EP = dep("ElePadrao", "./elepadrao.js"), padr = EP ? EP.medir({ estado: est, quadro: qd, avaliarFam: aval }) : null;
    if (padr) {
      var digitado = !!(C.alimentadorComprimento.alterado || C.alimentadorComprimento.informado), antes = alim.informadoNoProjeto && !guardado.alimentador.comPadrao, vale = digitado || (alim.informadoNoProjeto && !antes), velho = alim.comprimento;
      alim.padrao = padr; alim.tracado = padr.tracado; alim.semDuto = padr.semDuto; alim.trechos = padr.estimado ? [] : padr.trechos; alim.pedacos = padr.pedacos;
      if (!vale) { alim.comprimento = padr.comprimento; alim.provisorio = false; alim.origem = "modelo"; delete alim.informadoNoProjeto; }
      if (vale && Math.abs(velho - padr.comprimento) > Math.max(0.5, 0.05 * padr.comprimento)) avisos.push("Alimentador: vale o comprimento informado (" + f2(velho) + " m); do padrão de entrada ao quadro o modelo mede " + f2(padr.comprimento) + " m. Para seguir o modelo, informe esse valor em Critérios dos circuitos.");
      if (antes && Math.abs(velho - padr.comprimento) > 0.05) avisos.push("Alimentador: os " + f2(velho) + " m informados antes deram lugar à medida do modelo, do padrão de entrada ao quadro (" + f2(padr.comprimento) + " m).");
      if (!vale && padr.estimado) avisos.push("Alimentador com " + f2(padr.comprimento) + " m ESTIMADOS em L do padrão de entrada ao quadro: puxe o eletroduto da saída do padrão até o quadro para medir pelo caminho.");
      if (padr.trechos.length && dem.entrada && padr.dns[0] < dem.entrada.eletrodutoPVC_mm) avisos.push("Eletroduto do alimentador no modelo com DN " + padr.dns[0] + ": a faixa " + dem.entrada.faixa + " da ND-5.1 usa DN " + dem.entrada.eletrodutoPVC_mm + ". Confira o diâmetro.");
      if (padr.quantos > 1) avisos.push("Há " + padr.quantos + " padrões de entrada no modelo: o alimentador foi medido do que tem o menor caminho até o quadro.");
    }
    var cons = EP ? EP.conselho(dem.entrada, padr) : null; if (cons && !cons.ok) pend.push({ chave: "padrao-menor", texto: cons.texto + "." });
    /* ⚠ queda no alimentador (6.2.7), em % da tensão fase-neutro, na fase mais carregada: ΔV ≤ R·L·(I_fase + I_neutro), o neutro
       com a soma VETORIAL das correntes fase-neutro (fases a 120°; a carga entre fases não passa por ele) — limite superior,
       conservador: 1 fase = 200·R·L·I/V; 3 fases equilibradas = 100; 2 fases equilibradas = 200. Integração n23 (revisão
       adversarial): antes era sempre ÷2 com 2 ou 3 fases (100), e a queda do bifásico saía até 43 % menor — o alimentador podia sair
       uma seção abaixo. */
    var iFN = {}; fs.fases.forEach(function (f) { iFN[f] = 0; });
    circs.forEach(function (c) { if (c.fases && c.fases.length === 1) iFN[c.fases] += c.dim.ib * k; });
    var ANG = { A: 0, B: -2 * Math.PI / 3, C: 2 * Math.PI / 3 }, nRe = 0, nIm = 0;
    Object.keys(iFN).forEach(function (f) { nRe += iFN[f] * Math.cos(ANG[f] || 0); nIm += iFN[f] * Math.sin(ANG[f] || 0); });
    var iNeutro = Math.sqrt(nRe * nRe + nIm * nIm), kQueda = nF === 1 ? 200 : 100 * (1 + (iMax > 0 ? Math.min(1, iNeutro / iMax) : 0));
    alim.iNeutro = r2(iNeutro); alim.kQueda = r2(kQueda);
    T.T36.secoes.forEach(function (S) { if (secA != null || inG == null) return; var izA = T.iz("B1", alim.nCarr, S); var q = kQueda * (T.r70(S) / 1000) * alim.comprimento * iMax / C.tensaoFN.valor; if (izA != null && inG <= izA * T.fatorTemperatura(C.tempAmbiente.valor) + 1e-9 && q <= C.quedaAlimentadorMax.valor + 1e-9) { secA = S; alim.iz = izA; alim.dv = r2(q); } });
    alim.secao = secA; alim.pe = secA != null ? T.secaoPE(secA) : null;
    if (secA == null && inG != null) pend.push({ texto: "Alimentador: nenhuma seção até 95 mm² atende o disjuntor geral de " + inG + " A e a queda de " + f2(C.quedaAlimentadorMax.valor) + " % em " + f2(alim.comprimento) + " m — confira a distância (Critérios dos circuitos) ou ponha o quadro mais perto do medidor." });
    if (alim.provisorio) avisos.push("Alimentador medidor → quadro com " + f2(alim.comprimento) + " m PROVISÓRIOS (critério RA): informe a distância real em Critérios dos circuitos." + (cons && cons.texto ? " " + cons.texto + "." : ""));
    /* com a queda real do alimentador, o limite do terminal é min(4 %, 5 % − alimentador) — redimensiona */
    dimTodos(alim.dv != null ? alim.dv : C.quedaAlimentadorMax.valor);
    var drs = agruparDR(circs, C, geral.In);
    drs.forEach(function (g) { if (g.In == null) pend.push({ texto: g.id + ": a soma das correntes passa do maior DR bipolar da SINAPI (63 A) — divida o grupo." }); });
    /* DPS (5.4.2.1.1 a: linha aérea + AQ2) e SPDA (NBR 5419-4:2026, C.1.7: classe I). A resposta gravada no projeto do quadro vale quando
       não vem critério (o orçamento pelo modelo chama sem os critérios do aparelho) */
    var se = spdaEfetivo(o.criterios, guardado), spda = se.v;
    C.spda.valor = spda;
    if (se.gravado >= 0 && se.gravado !== spda) avisos.push("SPDA: o quadro gravado diz \"" + spdaNome(se.gravado) + "\" e a resposta atual é \"" + spdaNome(spda) + "\". Refaça Circuitos e quadro para atualizar o DPS do quadro.");
    if (se.local >= 0 && se.local !== spda) avisos.push("SPDA: neste aparelho a resposta era \"" + spdaNome(se.local) + "\", mas vale a gravada no quadro (\"" + spdaNome(spda) + "\"), mais recente ou mais severa. Para mudar, responda de novo em Circuitos e quadro.");
    var classeI = spda > 0, nLin = nF + 1, iimp = classeI ? iimpDps(spda, nLin) : null, ucTxt = "Uc ≥ 1,1 Uo = " + f2(T.DPS.ucTNS.fasePE * C.tensaoFN.valor) + " V → 175 V (Tabela 49)";
    var aq2 = "linha da CEMIG aérea (ND-5.1) + região AQ2 adotada (" + C.dpsAQ2.fonte + "): DPS no quadro, um por fase (F-PE) e um neutro-PE (critério RA para o esquema TN-S); " + ucTxt + "; In 20 kA ≥ 5 kA por modo e ≥ " + (nF === 3 ? "20" : "10") + " kA no N-PE (6.3.5.2.4 d)";
    var porque = spda === 6 ? "a análise de risco pede DPS classe I (informado)" : "a edificação tem SPDA" + (spda === 5 ? " de nível não sabido (adotado o nível I)" : (spda === 3 ? " de nível III ou IV" : " de nível " + (spda === 1 ? "I" : "II"))) + " (informado)";
    var dps = { exigido: classeI || C.dpsAQ2.valor >= 1, quantidade: nF + 1, uc_V: 175, uo: C.tensaoFN.valor, ucMin_V: r2(T.DPS.ucTNS.fasePE * C.tensaoFN.valor), in_kA: classeI ? null : 20, iimp_kA: iimp, classe: classeI ? "I" : "II", spda: spda, spdaGravado: se.gravado,
      regra: classeI ? porque + ": DPS classe I na entrada da linha de energia (NBR 5419-4:2026, C.1.7), um por condutor (F-PE e N-PE); " + ucTxt + "; Iimp ≥ " + f2(iimp) + " kA (10/350) em cada um" + (spda === 6 ? " (mínimo; confirme o valor na análise de risco)" : " (NBR 5419-1:2026, E.2: metade da corrente do raio nos " + nLin + " condutores da linha, sem contar outras entradas metálicas; mínimo 12,5 kA)") + "; condutores de ligação do DPS em cobre ≥ 16 mm² (NBR 5419-4:2026, Tabela 1), o mais curtos possível (de preferência até 0,5 m no total)"
        : aq2 + (spda === 0 ? ". Informado: sem SPDA" : ". SPDA não informado: com para-raios o DPS da entrada tem de ser classe I") };
    dps.nome = "DPS classe " + dps.classe + " " + (classeI ? "Iimp ≥ " + f2(iimp) + " kA" : "20 kA") + " 175 V";
    if (spda < 0) pend.push({ texto: "DPS: informe se a edificação tem SPDA (para-raios), na janela Circuitos e quadro. " + (dps.exigido ? "O quadro está com DPS classe II" : "O quadro está sem DPS") + "; com SPDA o DPS classe I na entrada é obrigatório (NBR 5419-4:2026, C.1.7)." });
    if (classeI) {
      avisos.push("DPS classe I: confirme no produto escolhido a largura (módulos no quadro) e a proteção a montante que o fabricante pede. A SINAPI não tem composição de DPS classe I: cote.");
      if (alim.comprimento > 10) avisos.push("O quadro fica a " + f2(alim.comprimento) + " m do medidor" + (alim.provisorio ? " (PROVISÓRIO)" : "") + ": o DPS classe I vai no ponto de entrada da linha, junto ao barramento de equipotencialização; no quadro, avalie um DPS classe II coordenado (não orçado).");
    }
    /* o quadro: módulos (disjuntores + DR + DPS + geral + reserva da Tabela 59) */
    var nCirc = circs.length, res = T.reserva(nCirc), mod = circs.reduce(function (s, c) { return s + c.polos; }, 0) + drs.length * 2 + (dps.exigido ? dps.quantidade : 0) + nF + res;
    var modelo = null; T.SINAPI.quadro.forEach(function (q) { if (!modelo && q[0] >= mod) modelo = { espacos: q[0], material: q[1], instalacao: q[2], corrente: q[3], codigo: q[4] }; });
    /* 04/12/2026 (casa de referência): o quadro JÁ POSTO no modelo com espaços ≥ módulos (um de 70 orçado por composição própria/cotação) não pede
       divisão — a pendência fica só quando nem o maior da SINAPI nem o quadro do modelo comportam */
    if (!modelo && !(qd && qd.existente && num(qd.espacos, 0) >= mod)) pend.push({ texto: "O quadro precisaria de " + mod + " espaços: acima do maior da SINAPI (48) — divida em dois quadros." });
    /* DN de cada eletroduto (o que o modelo tem × o que os condutores pedem) */
    var eletrodutos = {};
    Object.keys(porTrecho).forEach(function (t) {
      var n = 0, smax = 0, cs = porTrecho[t];
      cs.forEach(function (id) { var c = circs.filter(function (x) { return x.id === id; })[0]; var o2 = c.cond[t]; n += nCond(o2); smax = Math.max(smax, c.dim.secao); });
      var need = T.dnMinimo(n, smax), tt = G.trechos[t];
      eletrodutos[t] = { circuitos: cs.slice(), condutores: n, secaoMaior: smax, dnMinimo: need, dn: tt ? num(tt.dn, 25) : null, lotado: need == null || (tt && num(tt.dn, 25) < need), auto: /^elec-/.test(t) };
    });
    /* o projeto que vai gravado no quadro */
    var projeto = { versao: 1, norma: T.NORMA.citar, tipoFornecimento: dem.tipo, faixa: dem.entrada ? dem.entrada.faixa : null,
      circuitos: circs.map(function (c) { return { id: c.id, nome: c.nome, tipo: c.tipo, chave: c.chave, tensao: c.tensao, fases: c.fases, pontos: c.pontos.slice(), secao: c.dim.secao, disjuntor: c.dim.In, polos: c.polos, dr: c.drId || null }; }),
      drs: drs.map(function (g) { return { id: g.id, In: g.In, polos: g.polos, fases: g.fases, circuitos: g.circuitos.slice() }; }),
      /* sem resposta sobre o SPDA o projeto gravado fica como antes (rodar de novo não cria operação nenhuma) */
      dps: !dps.exigido ? null : (classeI ? { quantidade: dps.quantidade, uc_V: dps.uc_V, iimp_kA: iimp, classe: "I" } : { quantidade: dps.quantidade, uc_V: dps.uc_V, in_kA: dps.in_kA }),
      geral: { In: geral.In, polos: geral.polos }, alimentador: { secao: alim.secao, comprimento: alim.comprimento, informado: !alim.provisorio && alim.origem !== "modelo" }, eletrodutos: atrib };
    /* ⚠ a medida do modelo NÃO é gravada como informada: congelaria no quadro e deixaria de acompanhar o padrão quando ele mudasse de lugar */
    if (padr && projeto.alimentador.informado) projeto.alimentador.comPadrao = true;
    if (spda >= 0) projeto.spda = { v: spda, em: se.em };
    if (guardado && guardado.tracado === "parede") projeto.tracado = "parede";   /* a opção de traçado escolhida (ver modoTracado); ausente = pelo teto, como todo projeto gravado antes */
    if (guardado && guardado.tracadoPor === "custo") projeto.tracadoPor = "custo";   /* ninguém escolheu: é o mais barato, ponto a ponto (ver peloCusto) */
    circs.forEach(function (c) { if (c.dim.estimado) avisos.push(c.id + " (" + c.nome + "): " + c.semRota.length + " ponto(s) sem eletroduto até o quadro — comprimento e agrupamento ESTIMADOS (trace os eletrodutos)."); });
    var res0 = { ok: true, leitura: L, pontos: pontos, existe: existe, circuitos: circs, quadro: qd, fornecimento: dem, demanda: dem, fases: fs, geral: geral, alimentador: alim, drs: drs, dps: dps,
      quadroModelo: modelo, modulos: mod, reserva: res, eletrodutos: eletrodutos, atribuicao: atrib, porTrecho: porTrecho, pavTrecho: pavTrecho, rotas: rotas, grafo: G, projeto: projeto, projetoGravado: guardado, pendencias: pend, avisos: avisos, criterios: C };
    /* ⚠ CABO ESTIMADO NA PRÓPRIA ANÁLISE (revisão 18/12/2026, dinheiro): o EleCaboEst (árvore mínima dos pontos sem eletroduto)
       era aplicado só no EleDocumentos — o memorial dizia um número e a lista de materiais (Pl.materiais → servicosOrc, que
       analisa de novo) e o orçamento do BIM seguiam com um cabo do quadro até cada ponto. Aplicado AQUI, memorial, planilha,
       lista de materiais, prancha e orçamento leem o mesmo metro. A queda de tensão já foi calculada acima com o comprimento até o
       ponto mais distante (o lado seguro) e não muda. o.caboCru = true devolve a análise sem o ajuste (só para comparação). */
    var CE = o.caboCru ? null : CEST();
    if (CE && CE.ajustar) { try { res0 = CE.ajustar(res0).A; } catch (eCE) { avisos.push("cabos (estimativa pela árvore mínima): " + (eCE && eCE.message ? eCE.message : eCE) + " — ficou um cabo do quadro a cada ponto sem eletroduto"); } }
    /* os eletrodutos em que a pessoa trocou o cabo para 0,6/1 kV (o metro deles sai noutra composição) */
    res0.cabo1kv = {}; arr(est.instalacoes && est.instalacoes.trechos).forEach(function (t) { if (t && t.sistema === "eletrica" && /0,6\/1/.test(String(t.cabo || ""))) res0.cabo1kv[t.id] = 1; });
    return res0;
  }

  /* ------------------------------------------------------------------ DERIVAÇÃO SEM CAIXA (6.2.11.1.9 a/b)
     ⚠ revisão adversarial n23 (23/10/2026): o grafo liga a ponta que cai no MEIO de outro eletroduto (o tê) e a rota dos condutores
     passava por ali — fio saindo de um eletroduto pelo lado de outro, ou o mesmo circuito se dividindo para dois pontos, num ponto SEM
     caixa. A NBR 5410 6.2.11.1.9 exige caixa "em todos os pontos da tubulação onde houver entrada ou saída de condutores" (a) e "em
     todos os pontos de emenda ou de derivação" (b). Na casa de teste: 10 a 14 nós assim, nenhuma caixa no orçamento.
     Derivação = nó de ponta (sem caixa, ponto nem quadro) em que um circuito (1) sai por dois ou mais caminhos, ou (2) troca de
     eletroduto entrando ou saindo PELO MEIO de um deles (o tê). A curva entre dois eletrodutos que só se encostam e o eletroduto
     partido que segue reto não contam. */
  function derivacoesSemCaixa(A) {
    var G = A && A.grafo; if (!G || G.noQD == null) return [];
    function temCaixa(k) { var nd = G.nos[k]; if (!nd || nd.tipo !== "ponta") return true; return G.adj[k].some(function (e) { return !e.trecho && G.nos[e.b] && G.nos[e.b].tipo !== "ponta"; }); }
    /* o eletroduto PASSA pelo nó (tem pedaço dos dois lados — o nó é um tê no meio dele) */
    function passa(k, t) { var n0 = 0; G.adj[k].forEach(function (e) { if (e.trecho === t) n0++; }); return n0 >= 2; }
    var achou = {};
    arr(A.circuitos).forEach(function (c) {
      var saidas = {};
      c.pontos.forEach(function (pid) {
        var r = A.rotas && A.rotas[pid]; if (!r || !r.passos) return;
        var ps = r.passos.filter(function (s) { return s.trecho; });
        ps.forEach(function (s, i) {
          (saidas[s.de] = saidas[s.de] || {})[s.trecho + "|" + s.para] = 1;
          var ant0 = ps[i - 1];
          /* entra num eletroduto PELO MEIO dele, ou sai de um pelo meio (a curva entre dois pedaços que só se encostam não conta) */
          if (ant0 && ant0.para === s.de && ant0.trecho !== s.trecho && (passa(s.de, ant0.trecho) || passa(s.de, s.trecho)) && !temCaixa(s.de)) (achou[s.de] = achou[s.de] || {})[c.id] = 1;
        });
      });
      Object.keys(saidas).forEach(function (k) { if (Object.keys(saidas[k]).length >= 2 && !temCaixa(Number(k))) (achou[k] = achou[k] || {})[c.id] = 1; });
    });
    return Object.keys(achou).map(function (k) {
      var nd = G.nos[Number(k)], vert = true, forro = false;
      G.adj[Number(k)].forEach(function (e) { if (!e.trecho) return; var t = G.trechos[e.trecho]; if (!t) return; if (Math.abs(num(t.p1.y, 0) - num(t.p2.y, 0)) < 0.3) vert = false; if (t.aplicacao === "forro") forro = true; });
      /* ⚠ a de PAREDE só dentro dela, abaixo do topo (29/12/2026): num projeto que seguia a água do telhado, a derivação a 3,88 m saía como caixa 4×4 de embutir, com a parede a 2,80 m */
      var Wd = arr(A.leitura && A.leitura.paredes).some(function (w) { var r = num(w.rotY, 0), dx = nd.p[0] - num(w.cx, 0), dz = nd.p[2] - num(w.cz, 0), y1 = num(w.topo, num(w.base, 0) + num(w.altura, 2.8)); return Math.abs(dx * Math.cos(r) - dz * Math.sin(r)) <= num(w.comprimento, 0) / 2 + 0.05 && Math.abs(dx * Math.sin(r) + dz * Math.cos(r)) <= num(w.espessura, 0.15) / 2 + 0.10 && nd.p[1] <= y1 - 0.05; });
      return { no: Number(k), p: nd.p, parede: vert && Wd, forro: forro || (vert && !Wd), circuitos: Object.keys(achou[k]).sort() };
    });
  }

  /* ------------------------------------------------------------------ LANÇAR (um lote: quadro, eletrodutos, circuito dos pontos, projeto) */
  /* ⚠ DUAS OPÇÕES DE TRAÇADO (29/12/2026, pedido #244): "teto" (cada tomada desce do teto) e "parede" (de tomada a tomada, na horizontal, em parede de vedação — js/eleparede.js).
     Quem escolhe é a pessoa, no "Projeto elétrico completo"; a escolha fica gravada no projeto do quadro. Sem escolha: a do projeto. Por isso abrir ou completar um projeto pronto nunca
     troca o traçado dele. */
  function modoTracado(pedido, projeto) { return pedido === "teto" || pedido === "parede" ? pedido : (projeto && projeto.tracado === "parede" ? "parede" : "teto"); }
  /* ⚠ PROJETO NOVO SEM ESCOLHA = O MAIS BARATO, ponto a ponto (29/12/2026, #262; antes era pelo teto). Roteiro do defeito: duas tomadas a metro e meio uma da outra, na mesma parede, subiam
     as duas ao teto só porque ninguém tinha escolhido nada, e isso custava mais que o corte entre elas. O quadro grava tracadoPor "custo", e completar o projeto segue a mesma conta. O
     projeto já traçado sem esse campo (gravado antes, ou com "pelo teto" escolhido) continua pelo teto: ele só muda se a pessoa mandar trocar. */
  function peloCusto(pedido, projeto) { return pedido !== "teto" && pedido !== "parede" && (!projeto || !arr(projeto.circuitos).length ? !(projeto && projeto.tracado) : projeto.tracadoPor === "custo"); }
  /* trocar de opção num projeto já traçado: sai o que o SISTEMA traçou (elec-, a caixa de passagem elecp- em que nada mais chega, o paralelo da ligação) e a ligação da iluminação volta ao
     DN dos fios dela; o que foi feito à mão, os pontos, as caixas e a ligação ficam → ops */
  function desfazTracado(est) {
    var I = est.instalacoes || {}, sai = {}, ops = [], fio = {}; arr(I.ligacoes).forEach(function (r) { Object.keys((r && r.fiacao) || {}).forEach(function (t) { fio[t] = { n: num(r.fiacao[t] && r.fiacao[t].n, 0), s: num(r.secao, 1.5) }; }); });
    arr(I.trechos).forEach(function (t) { if (t && t.sistema === "eletrica" && (/^elec-/.test(String(t.id)) || /^lig-.*-p\d+$/.test(String(t.id)))) { sai[String(t.id)] = 1; ops.push({ op: "apagar", id: String(t.id) }); } });
    arr(I.trechos).forEach(function (t) { var f = t && fio[String(t.id)], d = f && f.n ? TB().dnMinimo(f.n, f.s) : null; if (d != null && !sai[String(t.id)] && num(t.dn, 0) > Math.max(20, d)) ops.push({ op: "instAlterar", id: String(t.id), dn: Math.max(20, d) }); });
    arr(I.pecas).forEach(function (k) {
      if (!k || !/^elecp-/.test(String(k.id))) return; var p = [num(k.x, 0), num(k.y, 0), num(k.z, 0)];
      if (!arr(I.trechos).some(function (t) { return t && t.sistema === "eletrica" && !sai[String(t.id)] && t.p1 && t.p2 && [t.p1, t.p2].some(function (e) { return Math.sqrt(Math.pow(num(e.x, 0) - p[0], 2) + Math.pow(num(e.y, 0) - p[1], 2) + Math.pow(num(e.z, 0) - p[2], 2)) <= 0.12; }); })) ops.push({ op: "apagar", id: String(k.id) });
    });
    return ops;
  }
  function lancar(o) {
    o = o || {};
    var Tr = TR(), est = o.estado, C = criterios(o.criterios), ops = [], avisos = [], pend = [];
    var A0 = analisar({ estado: est, avaliarFam: o.avaliarFam, criterios: o.criterios });
    if (!A0.ok) return { ok: false, motivo: A0.motivo, ops: [], avisos: [], pendencias: [], analise: A0 };
    var qd = A0.quadro;
    if (!qd) return { ok: false, motivo: A0.pendencias.map(function (p) { return p.texto; }).join(" "), ops: [], avisos: [], pendencias: A0.pendencias, analise: A0 };
    /* 1) o quadro novo */
    if (qd.novo) {
      var idQ = "eleq-QD1", k = 1; while (arr(est.familias).some(function (f) { return f && String(f.id) === idQ; })) idQ = "eleq-QD" + (++k);
      qd.id = idQ;
      var m = A0.quadroModelo || { espacos: 24, material: "aco", instalacao: "embutir", corrente: "100A" };
      ops.push({ op: "familia", id: idQ, famId: FAM_QD, tipoId: instQuadroEle(m, A0.modulos, o.avaliarFam).tipoId, x: r4(qd.cand.P[0] - qd.cand.dir[0] * qd.profundidade), y: r4(qd.y), z: r4(qd.cand.P[1] - qd.cand.dir[1] * qd.profundidade), rotY: r4(qd.rotY),
        inst: { Altura_montagem: r4(qd.hm), $tipo: instQuadroEle(m, A0.modulos, o.avaliarFam).$tipo } });   /* as cotas vêm do catálogo do tipo (js/elefamilias.js) */
      avisos.push("Quadro " + idQ + " posto em \"" + qd.ambNome + "\": " + qd.regra + ".");
    }
    /* 1a) ⚠ o traçado chega no quadro que FOI POSTO, não no proposto (29/12/2026). Roteiro do defeito: a proposta supõe uma caixa de 40 × 50 cm; o quadro de 12 módulos do catálogo tem
       28 × 30 cm. As subidas acabavam na altura do topo da proposta, 10 cm ACIMA do quadro, no meio da parede, e o Verificar das instalações acusava ponta solta */
    var estQ = ops.length ? baseMaisOps(est, ops) : est, ligOps = [], EIl = EI(), qPosto = qd.novo ? quadroDe(estQ, o.avaliarFam) : null;
    if (qPosto && qPosto.espacos != null) { qd.topo = [qd.topo[0], qPosto.topo[1], qd.topo[2]]; qd.largura = qPosto.largura; qd.altura = qPosto.altura; qd.profundidade = qPosto.profundidade; }
    /* 1b) ⚠ FONTE ÚNICA (integração n23): a ligação da iluminação feita ANTES dos circuitos (em espera na porta, encadeada no ponto
       de luz vizinho ou direto no quadro) é RELIGADA só dentro da sala — o TRONCO do quadro às salas é daqui, com a capacidade de
       circuitos por eletroduto. Roteiro do defeito: a espera ficava no modelo, cobrada, e o traçado daqui puxava outro eletroduto do
       quadro até a mesma caixa; e a corrente encadeada da ligação virava o caminho das tomadas e dos aparelhos (o ar-condicionado
       da casa de teste a 22 m do quadro em vez de 10 m, cabo de 2,5 mm² na luz pela queda de tensão). */
    if (EIl && EIl.ligar && o.religarIluminacao !== false) arr(estQ.instalacoes && estQ.instalacoes.ligacoes).forEach(function (r) {
      if (!r || !r.alimentacao || r.alimentacao.tipo === "projeto" || r.alimentacao.tipo === "existente") return;
      var cL = null; A0.circuitos.forEach(function (c0) { if (!cL && c0.tipo === "luz" && c0.pontos.some(function (id) { var p0 = A0.existe[id]; return p0 && p0.kind === "luz" && p0.amb === r.amb; })) cL = c0.id; });
      var rl = null; try { rl = EIl.ligar({ estado: estQ, avaliarFam: o.avaliarFam, ambiente: r.amb, config: { alimentacao: "projeto", circuito: cL } }); } catch (eL) { rl = null; }
      if (!rl || !rl.ok || !rl.registro) return;
      ligOps = ligOps.concat(rl.ops); estQ = baseMaisOps(estQ, rl.ops);
      /* ⚠ as pendências do religar não somem (revisão adversarial n23): a sala sem porta ficava com a luminária sem interruptor e o
         "Circuitos e quadro" respondia sem pendência nenhuma */
      arr(rl.pendencias).forEach(function (q) { if (q && /^(interruptor|luminarias|teto)/.test(String(q.chave || ""))) pend.push({ ambiente: r.amb, texto: "Ligação da iluminação de \"" + (r.nomeAmb || r.amb) + "\": " + q.motivo }); });
      /* (29/12/2026, #244: o eletroduto da ligação que cruza uma viga sem volta possível, ou encosta num tubo, só aparecia rodando a ligação sozinha; o projeto completo calava) */
      arr(rl.avisos).forEach(function (q) { if (/ cruza | encosta em /.test(String(q))) avisos.push("Ligação da iluminação de \"" + (r.nomeAmb || r.amb) + "\": " + q + "."); });
      avisos.push("Ligação da iluminação de \"" + (r.nomeAmb || r.amb) + "\": a " + (r.alimentacao.tipo === "espera" ? "espera da porta" : (r.alimentacao.tipo === "ligacao" ? "alimentação pelo ponto de luz vizinho" : "alimentação até o quadro")) + " saiu; o tronco do quadro até a sala é deste projeto.");
    });
    /* 1b2) a pessoa trocou a opção de traçado: o que o sistema traçou sai e é refeito na outra */
    var pjQ = qd.projeto || null, modoT = modoTracado(o.tracado, pjQ), auto = peloCusto(o.tracado, pjQ);
    /* (o projeto feito pelo mais barato, com alguma tomada pela parede, conta como "pela parede"; quem escolhe a parede de verdade nele quer os metros, não o custo: refaz) */
    if (o.tracar !== false && !auto && pjQ && arr(pjQ.circuitos).length && (modoT !== modoTracado(null, pjQ) || (modoT === "parede" && pjQ.tracadoPor === "custo"))) {
      var opsT = desfazTracado(estQ);
      if (opsT.length) { ligOps = ligOps.concat(opsT); estQ = baseMaisOps(estQ, opsT); avisos.push("Traçado trocado para " + (modoT === "parede" ? "\"na horizontal pela parede\"" : "\"pelo teto\"") + ": os eletrodutos que o sistema tinha traçado foram refeitos; os feitos à mão ficaram."); }
    }
    /* 1c) o que sobrou de uma rodada anterior sai antes de traçar (js/eletracado.js sobras): o ramal sem fio e o que ficou com a ponta no ar quando a caixa mudou de lugar */
    function semFio(An) { var u = {}; arr(An && An.circuitos).forEach(function (c) { Object.keys(c.cond || {}).forEach(function (t) { u[t] = 1; }); }); return function (id) { return !u[String(id)]; }; }
    if (o.tracar !== false && arr(estQ.instalacoes && estQ.instalacoes.trechos).some(function (t) { return t && /^elec-/.test(String(t.id)); })) {
      var qQ = qdFinal(estQ, o.avaliarFam, qd), Aq = analisar({ estado: estQ, avaliarFam: o.avaliarFam, criterios: o.criterios, quadro: qQ, projetoBase: A0.projeto });
      if (Aq.ok) {
        var sF = semFio(Aq), sb = Tr.sobras(estQ, { id: qQ.id, p: qQ.p, raio: qQ.raio, u: qQ.u, dir: qQ.dir, largura: qQ.largura, altura: qQ.altura }, A0.pontos.map(function (p) { return { id: p.id, no: p.caixaP, caixa: p.caixa }; }),
          arr(estQ.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && sF(t.id); }).map(function (t) { return String(t.id); }));
        var opsS = sb.trechos.concat(sb.caixas).map(function (id) { return { op: "apagar", id: id }; });
        if (opsS.length) {
          ligOps = ligOps.concat(opsS); estQ = baseMaisOps(estQ, opsS);
          avisos.push(sb.trechos.length + " pedaço(s) de eletroduto de uma rodada anterior sem uso ou com a ponta solta saíram" + (sb.caixas.length ? ", com " + sb.caixas.length + " caixa(s) que ficaram vazias" : "") + ": o traçado daqueles pontos foi refeito.");
        }
      }
    }
    /* 1c2) ⚠ a parede que virou de bloco estrutural DEPOIS do traçado (29/12/2026, #244). Roteiro do defeito: a pessoa escolhe "na horizontal pela parede", depois troca o tipo da
       parede para bloco estrutural e roda de novo: todo ponto já tinha eletroduto, então nada era refeito e o corte deitado ficava onde ele é proibido. O ramal que o sistema
       traçou sai inteiro (metade dele não serve) e é traçado de novo, em pé. O feito à mão fica: quem o acusa é o auditor (ELE_CORTE_ESTRUTURAL) */
    var EPq = dep("EleParede", "./eleparede.js"), corE = o.tracar !== false && EPq ? EPq.cortesEstruturais(estQ).filter(function (c) { return /^elec-/.test(c.id); }) : [];
    if (corE.length) {
      var ramE = {}; corE.forEach(function (c) { ramE[c.id.replace(/-\d+(-p\d+)?$/, "$1")] = 1; });
      var opsE = arr(estQ.instalacoes.trechos).filter(function (t) { return t && /^elec-/.test(String(t.id)) && ramE[String(t.id).replace(/-\d+(-p\d+)?$/, "$1")]; }).map(function (t) { return { op: "apagar", id: String(t.id) }; });
      ligOps = ligOps.concat(opsE); estQ = baseMaisOps(estQ, opsE);
      avisos.push(corE.length + " corte(s) deitado(s) em parede de bloco estrutural (" + corE.map(function (c) { return c.parede; }).filter(function (w, i, L) { return L.indexOf(w) === i; }).join(", ") + ") saíram e o eletroduto foi refeito em pé.");
    }
    /* 1d) ⚠ o corrugado do lançador gravado antes do arco (29/12/2026, #244): quem roda o automático de novo passa a ter a curva desenhada e medida (js/biminst.js curvasDe). O projeto que
       só é aberto não muda, e o eletroduto feito à mão também não. Vem ANTES da análise: feito no fim, o resumo mostrava os metros e a queda sem as curvas, e o modelo aplicado media outros */
    if (o.tracar !== false) {
      var opsC = arr(estQ.instalacoes && estQ.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && /^(elec|lig)-/.test(String(t.id)) && /^elet_corrugado/.test(String(t.material)) && !(num(t.curvaDN, 0) > 0); }).map(function (t) { return { op: "instAlterar", id: String(t.id), curvaDN: Tr.curvaDN() }; });
      if (opsC.length) { ligOps = ligOps.concat(opsC); estQ = baseMaisOps(estQ, opsC); }
    }
    /* 2) os eletrodutos que faltam (o que existe não é tocado); cada eletroduto leva no máximo K "pesos" de circuito */
    var tr = { ops: [], trechos: [], caixas: [], avisos: [], pendencias: [], atribuicao: {} }, circDe = {}, pesos = {};
    A0.circuitos.forEach(function (c) { c.pontos.forEach(function (id) { circDe[id] = c.id; }); pesos[c.id] = c.dim && c.dim.ib > C.pesadoIb.valor + 1e-9 ? C.circuitosPorEletroduto.valor : (c.tipo === "luz" ? C.pesoLuz.valor : 1); });
    if (o.tracar !== false) {
      var Gx = Tr.grafo(estQ, { id: qd.id, p: qd.p, raio: qd.raio, u: qd.u, dir: qd.dir, largura: qd.largura, altura: qd.altura }, A0.pontos.map(function (p) { return { id: p.id, no: p.caixaP, caixa: p.caixa }; }));
      /* (aparelhoDef: a coifa de ilha desce do teto; pendente: a luminária pendente declarada pode ter a caixa abaixo do teto — ver
         js/eletracado.js, a descida de cada ponto) */
      var lumPor = {}; arr(A0.leitura && A0.leitura.pontos).forEach(function (q0) { lumPor[q0.id] = q0; });
      tr = Tr.tracar({ L: A0.leitura, tracado: auto ? "custo" : modoT, quadro: qd, pontos: A0.pontos.map(function (p) { var q0 = lumPor[p.id] || {}; return { id: p.id, kind: p.kind, amb: p.amb, pav: p.pav, caixa: p.caixa, caixaP: p.caixaP, dir: q0.dir || null, luminaria: p.kind === "luz", sanca: !!p.fitas, circ: circDe[p.id], aparelhoDef: p.aparelhoDef || null, pendente: p.kind === "luz" && /pendente|lustre/i.test(String(q0.famId || "") + " " + String(q0.tipoId || p.tipoId || "")) }; }),
        pesos: pesos, K: C.circuitosPorEletroduto.valor, estado: estQ, grafoExistente: Gx, criterios: C });
      pend = pend.concat(tr.pendencias);
    }
    /* 2b) a caixa octogonal do ponto de luz que não tem (luminária posta à mão — ver conLuz em lerPontos), no conector dela: é ali que o
       traçado chega, e a caixa liga a luminária aos eletrodutos (o "Ligação da iluminação" depois ADOTA esta caixa, não põe outra) */
    var forroDe = {}; arr(est.forros).forEach(function (fo) { if (fo && fo.ambienteId != null) forroDe[String(fo.ambienteId)] = 1; });
    var usadosL = {}; arr(estQ.instalacoes && estQ.instalacoes.pecas).forEach(function (k0) { if (k0) usadosL[String(k0.id)] = 1; });
    A0.pontos.forEach(function (p) {
      if (p.kind !== "luz" || p.caixa || !p.semCaixa || !p.caixaP || !circDe[p.id]) return;
      var idL = "elecl-" + p.id; if (usadosL[idL]) return; usadosL[idL] = 1;
      var opL = { op: "peca", id: idL, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(p.caixaP[0]), y: r4(p.caixaP[1]), z: r4(p.caixaP[2]), rotY: 0 };
      if (forroDe[String(p.amb)]) opL.aplicacao = "forro";
      tr.ops.push(opL);
    });
    /* 3) de novo, com o quadro e os eletrodutos novos: as rotas reais (cada circuito no eletroduto dele), o agrupamento e o DN */
    var estN = est;
    if (ops.length || ligOps.length || tr.ops.length) estN = baseMaisOps(est, ops.concat(ligOps).concat(tr.ops));
    var A = analisar({ estado: estN, avaliarFam: o.avaliarFam, criterios: o.criterios, quadro: qdFinal(estN, o.avaliarFam, qd), atribuicao: tr.atribuicao, projetoBase: A0.projeto });
    if (!A.ok) A = A0;
    /* 3a) o pedaço recém-traçado em que não passa fio nenhum não entra (o caminho do ponto se resolveu por um eletroduto que já existia): só quando todos os pontos dos circuitos dele têm rota */
    if (A !== A0) {
      var sF2 = semFio(A), semR = {}; A.circuitos.forEach(function (c) { if (arr(c.semRota).length) semR[c.id] = 1; });
      var toco = Tr.tocosDaCaixa ? Tr.tocosDaCaixa(estN, sF2) : {};
      var inut = {}; tr.trechos.forEach(function (t) { if (sF2(t.id) && !toco[t.id] && !t.circuitos.some(function (c) { return semR[c]; })) inut[t.id] = 1; });
      if (Object.keys(inut).length) {
        tr.ops = tr.ops.filter(function (op) { return !inut[op.id]; }); tr.trechos = tr.trechos.filter(function (t) { return !inut[t.id]; }); Object.keys(inut).forEach(function (id) { delete tr.atribuicao[id]; });
        estN = baseMaisOps(est, ops.concat(ligOps).concat(tr.ops));
        var A1 = analisar({ estado: estN, avaliarFam: o.avaliarFam, criterios: o.criterios, quadro: qdFinal(estN, o.avaliarFam, qd), atribuicao: tr.atribuicao, projetoBase: A0.projeto }); if (A1.ok) A = A1;
      }
    }
    /* 3b) a CAIXA em cada derivação sem caixa (6.2.11.1.9 a/b — ver derivacoesSemCaixa), cobrada como peça; de novo a análise com
       ela (a caixa liga as pontas em volta) até não sobrar derivação sem caixa (no máximo 3 voltas) */
    var usadosD = {}; arr(estN.instalacoes && estN.instalacoes.pecas).forEach(function (k0) { if (k0) usadosD[String(k0.id)] = 1; });
    tr.ops.forEach(function (op) { if (op && op.id != null) usadosD[String(op.id)] = 1; });
    var caixasDer = [];
    for (var volta = 0; volta < 3 && A.ok; volta++) {
      var der = derivacoesSemCaixa(A); if (!der.length) break;
      der.forEach(function (d) {
        var nk = 1, idD = "elecp-d" + nk; while (usadosD[idD]) idD = "elecp-d" + (++nk); usadosD[idD] = 1;
        var amb0 = null; arr(A.leitura && A.leitura.ambientes).forEach(function (a) { if (!amb0 && A.leitura.ambDe && A.leitura.ambDe([d.p[0], d.p[2]], 0) === a.id) amb0 = a; });
        var opD = { op: "peca", id: idD, peca: d.parede ? "caixa_4x4" : "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(d.p[0]), y: r4(d.p[1]), z: r4(d.p[2]), rotY: 0 };
        if (d.parede) opD.alturaPiso = r4(d.p[1] - (amb0 ? num(amb0.base, 0) : 0)); else if (d.forro) opD.aplicacao = "forro";
        tr.ops.push(opD); caixasDer.push({ id: idD, motivo: "derivação dos condutores de " + d.circuitos.join(", ") + " sem caixa — " + TB().n5410("6.2.11.1.9 b)") });
      });
      estN = baseMaisOps(est, ops.concat(ligOps).concat(tr.ops));
      var A2 = analisar({ estado: estN, avaliarFam: o.avaliarFam, criterios: o.criterios, quadro: qdFinal(estN, o.avaliarFam, qd), atribuicao: tr.atribuicao, projetoBase: A0.projeto });
      if (A2.ok) A = A2;
    }
    /* 3c) v2.6 (21/11/2026, Reforma Casa 487 — pedido do Rogério "faz a divisão dos eletrodutos lotados"): eletroduto do lançador
       (elec-/lig-) com mais condutores do que cabe num DN 32 ganha eletroduto(s) PARALELO(s) no MODELO, 8 mm por paralelo, até 2,5 cm (dentro da
       tolerância de encontro de pontas: liga nas mesmas caixas), e os circuitos se dividem entre eles pela contagem real de condutores
       — o orçamento e a planilha contam cada um. O feito à mão não é tocado (o auditor acusa). Até 3 voltas. */
    var usadosP = {}; arr(estN.instalacoes && estN.instalacoes.trechos).forEach(function (t0) { if (t0) usadosP[String(t0.id)] = 1; });
    var divididos = [];
    for (var voltaP = 0; voltaP < 3 && A.ok && o.dividirLotados !== false; voltaP++) {
      var trs = {}; arr(estN.instalacoes && estN.instalacoes.trechos).forEach(function (t0) { if (t0) trs[String(t0.id)] = t0; });
      var lotP = Object.keys(A.eletrodutos).filter(function (t) { var e = A.eletrodutos[t]; return e && e.dnMinimo == null && /^(elec|lig)-/.test(t) && trs[t] && trs[t].p1 && trs[t].p2; });
      if (!lotP.length) break;
      lotP.forEach(function (t) {
        var e = A.eletrodutos[t], t0 = trs[t], byC = {};
        A.circuitos.forEach(function (c) { byC[c.id] = c; });
        /* o circuito com fiação da ligação neste tubo fica no original (a ligação sabe os retornos dela) */
        var ordem = e.circuitos.slice().sort(function (a, b) { var la = byC[a] && byC[a].condLig ? 0 : 1, lb = byC[b] && byC[b].condLig ? 0 : 1; return la - lb || (a < b ? -1 : 1); });
        var grupos = [], semCond = [];
        ordem.forEach(function (cid) {
          var c = byC[cid], o2 = c && c.cond[t]; if (!o2) { semCond.push(cid); return; } var n = nCond(o2), s = c.dim.secao;
          var g = grupos.filter(function (g0) { return TB().dnMinimo(g0.n + n, Math.max(g0.s, s)) != null; })[0];
          if (!g) { g = { ids: [], n: 0, s: 0 }; grupos.push(g); }
          g.ids.push(cid); g.n += n; g.s = Math.max(g.s, s);
        });
        if (grupos.length < 2) return;
        grupos[0].ids = grupos[0].ids.concat(semCond);   /* circuito sem condutor contado aqui fica no tubo original (não perde a rota) */
        var dx = t0.p2.x - t0.p1.x, dz = t0.p2.z - t0.p1.z, dh = Math.sqrt(dx * dx + dz * dz), nx = dh > 1e-6 ? -dz / dh : 1, nz = dh > 1e-6 ? dx / dh : 0;
        tr.atribuicao[t] = grupos[0].ids.slice();
        grupos.forEach(function (g, gi) {
          if (!gi) return;
          var k0 = gi + 1, idP = t + "-p" + k0; while (usadosP[idP]) idP = t + "-p" + (++k0); usadosP[idP] = 1;
          var nP = gi + voltaP * 3, off = (nP % 2 ? 1 : -1) * Math.min(0.024, 0.008 * Math.ceil(nP / 2)), dnP = TB().dnMinimo(g.n, g.s);   /* alterna o lado: até 3 de cada lado dentro de 2,4 cm */
          if (dnP == null) { dnP = 32; pend.push({ texto: "Eletroduto " + idP + ": " + g.n + " condutores (" + g.ids.join(", ") + ") não cabem num DN 32 nem sozinhos — passe esse circuito em eletroduto exclusivo de DN maior." }); }
          var opP = { op: "trecho", id: idP, sistema: "eletrica", material: t0.material || "elet_corrugado", dn: dnP,
            p1: { x: r4(t0.p1.x + nx * off), y: r4(t0.p1.y), z: r4(t0.p1.z + nz * off) }, p2: { x: r4(t0.p2.x + nx * off), y: r4(t0.p2.y), z: r4(t0.p2.z + nz * off) } };
          if (t0.aplicacao) opP.aplicacao = t0.aplicacao;
          if (t0.cabo) opP.cabo = t0.cabo;
          if (t0.curvaDN) opP.curvaDN = t0.curvaDN;
          tr.ops.push(opP); tr.atribuicao[idP] = g.ids.slice();
        });
        divididos.push(t + " (" + e.condutores + " condutores → " + grupos.length + " eletrodutos: " + grupos.map(function (g) { return g.ids.join("+"); }).join(" | ") + ")");
      });
      estN = baseMaisOps(est, ops.concat(ligOps).concat(tr.ops));
      var A4 = analisar({ estado: estN, avaliarFam: o.avaliarFam, criterios: o.criterios, quadro: qdFinal(estN, o.avaliarFam, qd), atribuicao: tr.atribuicao, projetoBase: A0.projeto });
      if (!A4.ok) break;
      A = A4;
    }
    if (divididos.length) avisos.push(divididos.length + " eletroduto(s) que não cabiam num DN 32 divididos em eletrodutos paralelos no modelo: " + divididos.join("; ") + ".");
    if (caixasDer.length) { tr.caixas = arr(tr.caixas).concat(caixasDer); avisos.push(caixasDer.length + " caixa(s) de derivação postas onde os condutores se dividem ou trocam de eletroduto (" + TB().n5410("6.2.11.1.9") + ")."); }
    /* o DN dos eletrodutos NOVOS pelo número de condutores (fabricante); o que não cabe num DN 32 fica DN 32 e vira pendência
       (o auditor acusa "eletroduto lotado" com a solução) */
    tr.trechos.forEach(function (t) {
      var e = A.eletrodutos[t.id]; if (!e) return;
      if (e.dnMinimo != null) t.op.dn = e.dnMinimo;
      else { t.op.dn = 32; pend.push({ texto: "Eletroduto " + t.id + ": " + e.condutores + " condutores de até " + String(e.secaoMaior).replace(".", ",") + " mm² não cabem num DN 32 (" + TB().OCUPACAO.fonte + ") — divida o ramal ou passe um eletroduto ao lado." }); }
    });
    /* o eletroduto do lançador (elec-) que ficou pequeno para os condutores de agora sobe de DN (o feito à mão não é tocado: o
       auditor acusa e oferece a troca) */
    var novosIds = {}; tr.trechos.forEach(function (t) { novosIds[t.id] = 1; });
    Object.keys(A.eletrodutos).forEach(function (t) {
      /* o da ligação da iluminação (lig-) também: ela guarda o DN subido no religar (js/eletilum.js) */
      var e = A.eletrodutos[t]; if (novosIds[t] || !/^(elec|lig)-/.test(t) || e.dnMinimo == null || !(e.dn < e.dnMinimo)) return;
      tr.ops.push({ op: "instAlterar", id: t, dn: e.dnMinimo }); avisos.push("Eletroduto " + t + ": DN " + e.dn + " → " + e.dnMinimo + " (" + e.condutores + " condutores).");
    });
    /* 4) o circuito de cada ponto (parâmetro Circuito da família) e o projeto no quadro */
    A.circuitos.forEach(function (c) {
      c.pontos.forEach(function (id) {
        var p = A.existe[id]; if (!p || !p.familia) return;
        var f = arr(estN.familias).filter(function (x) { return x && String(x.id) === id; })[0], campo = campoCircuito(p.kind), insC = {};
        insC[campo] = c.id;
        /* a luminária com Comando e o `Circuito` velho ("C3" de uma versão anterior): o legado do render volta a ser o Comando */
        var I0 = (f && f.inst) || {}, legado = p.kind === "luz" && txt(I0.Comando) && txt(I0.Circuito) !== txt(I0.Comando);
        if (legado) insC.Circuito = txt(I0.Comando);
        if (f && (txt(I0[campo]) !== c.id || legado)) ops.push({ op: "instancia", id: id, inst: insC });
        /* os outros lados da sanca acompanham o driver (são a mesma luz): só o parâmetro, sem ponto, caixa nem eletroduto */
        arr(p.fitas).forEach(function (il) {
          if (il === id) return; var fl = arr(estN.familias).filter(function (x) { return x && String(x.id) === il; })[0], Il = (fl && fl.inst) || {}, insL = {}; insL[campo] = c.id;
          var legL = txt(Il.Comando) && txt(Il.Circuito) !== txt(Il.Comando); if (legL) insL.Circuito = txt(Il.Comando);
          if (fl && (txt(Il[campo]) !== c.id || legL)) ops.push({ op: "instancia", id: il, inst: insL });
        });
      });
    });
    if (auto && tr.parede && tr.parede.ligacoes) modoT = "parede";   /* o que se diz e se grava é o que foi feito: pela parede só se alguma tomada saiu por ela */
    if (modoT === "parede") A.projeto.tracado = "parede"; else delete A.projeto.tracado;
    if (auto && o.tracar !== false) A.projeto.tracadoPor = "custo"; else if (!auto) delete A.projeto.tracadoPor;
    var js = JSON.stringify(A.projeto), qf = arr(estN.familias).filter(function (f) { return f && String(f.id) === String(qd.id); })[0];
    var instQ = { Projeto_eletrico: js };
    if (A.quadroModelo && qf) {
      var mt = A.quadroModelo, tp = (qf.inst && qf.inst.$tipo) || {};
      /* o quadro do lançador (eleq-) acompanha o projeto; o posto à mão só cresce quando não comporta (nunca diminui) */
      var nosso = /^eleq-/.test(String(qd.id)), qn = quadroDe(estN, o.avaliarFam), espAtual = qn ? qn.espacos : num(tp.Disjuntores, null);
      if (qf.famId === FAM_QD) {
        /* eletrica-v2 L6: ele-quadro troca de TIPO (as cotas são as do catálogo), nunca de $tipo solto */
        var ieq = instQuadroEle(mt, A.modulos, o.avaliarFam);
        if (nosso ? (String(qf.tipoId) !== ieq.tipoId || tp.Disjuntores !== mt.espacos || tp.Material_quadro !== mt.material) : (espAtual == null || espAtual < A.modulos)) { instQ.tipoId = ieq.tipoId; instQ.$tipo = ieq.$tipo; }
      } else if (nosso ? (tp.Disjuntores !== mt.espacos || tp.Material_quadro !== mt.material) : (espAtual == null || espAtual < A.modulos)) instQ.$tipo = { Material_quadro: mt.material, Instalacao: mt.instalacao, Disjuntores: mt.espacos, Corrente: mt.corrente, Largura: mt.material === "pvc" ? 0.20 : 0.40, Altura: mt.material === "pvc" ? 0.25 : 0.50, Profundidade: mt.material === "pvc" ? 0.09 : 0.12 };
    }
    var mudou = !qf || txt(qf.inst && qf.inst.Projeto_eletrico) !== js || instQ.$tipo || instQ.tipoId;
    var todas = ops.slice(0, qd.novo ? 1 : 0).concat(ligOps).concat(tr.ops).concat(ops.slice(qd.novo ? 1 : 0));
    if (mudou) { var opQ = { op: "instancia", id: qd.id, inst: instQ }; if (instQ.tipoId) { opQ.tipoId = instQ.tipoId; delete instQ.tipoId; } todas.push(opQ); }
    A.circuitos.forEach(function (c) { if (c.guardado && !c.dim.mantido && (Number(c.guardado.secao) !== c.dim.secao || Number(c.guardado.disjuntor) !== c.dim.In)) avisos.push(c.id + " redimensionado: " + c.guardado.secao + " mm²/" + c.guardado.disjuntor + " A → " + c.dim.secao + " mm²/" + c.dim.In + " A (o anterior não atendia mais)."); });
    var lote = todas.length ? { op: "lote", id: "elc-" + (o.loteId || Date.now().toString(36)), origem: "circuitos-eletricos", pedido: "Circuitos, quadro e eletrodutos", ops: todas } : null;
    var resumo = { circuitos: A.circuitos.length, luz: A.circuitos.filter(function (c) { return c.tipo === "luz"; }).length, tug: A.circuitos.filter(function (c) { return c.tipo === "tug"; }).length,
      tue: A.circuitos.filter(function (c) { return c.tipo === "tue"; }).length, drs: A.drs.length, eletrodutos: tr.trechos.length, caixasPassagem: tr.caixas.length, quadroNovo: !!qd.novo };
    /* o que o lote acabou de regravar no quadro não é mais diferença: tira o "refaça" da resposta */
    var avA = mudou ? A.avisos.filter(function (t) { return !/^SPDA: o quadro gravado diz/.test(t); }) : A.avisos;
    return { ok: true, lote: lote, ops: todas, analise: A, resumo: resumo, avisos: avisos.concat(tr.avisos).concat(avA), pendencias: pend.concat(A.pendencias), caixasPassagem: tr.caixas, tracado: modoT, tracadoPor: auto ? "custo" : null, parede: tr.parede || null };
  }
  /* o estado com as ops novas por cima (o BimEdit refaz tudo a partir das ops do modelo: aqui o estado já aplicado + as ops) */
  /* ⚠ integração n23: também apagar, instância, a peça/o trecho com o MESMO id (a ligação da iluminação acerta a caixa que adota),
     instAlterar e o registro da ligação — o lote do "Circuitos e quadro" agora leva o religar da iluminação, e a análise do meio do
     lote precisa enxergar o modelo como ele fica (antes só somava família, trecho e peça novos: a espera apagada seguia "viva") */
  function baseMaisOps(est, ops) {
    var e = copia(est);
    e.instalacoes = e.instalacoes || { trechos: [], pecas: [] };
    var I = e.instalacoes;
    function semId(L, id) { return arr(L).filter(function (x) { return !x || String(x.id) !== String(id); }); }
    function comp(t) { return Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.y - t.p1.y, 2) + Math.pow(t.p2.z - t.p1.z, 2)); }
    arr(ops).forEach(function (op) {
      if (!op) return;
      if (op.op === "lote") { e = baseMaisOps(e, op.ops); I = e.instalacoes; return; }
      if (op.op === "familia") { e.familias = semId(e.familias, op.id).concat([{ id: op.id, famId: op.famId, tipoId: op.tipoId || "", x: op.x, y: op.y, z: op.z, rotY: op.rotY, inst: copia(op.inst || {}), host: op.host ? copia(op.host) : null }]); }
      else if (op.op === "instancia") {
        arr(e.familias).forEach(function (f) { if (!f || String(f.id) !== String(op.id)) return; if (op.tipoId != null) f.tipoId = String(op.tipoId); if (op.rotY != null) f.rotY = op.rotY; if (op.y != null) f.y = op.y; f.inst = f.inst || {}; Object.keys(op.inst || {}).forEach(function (k) { f.inst[k] = op.inst[k]; }); });
      }
      else if (op.op === "trecho") { var t0 = { id: op.id, sistema: op.sistema, material: op.material, dn: op.dn, p1: copia(op.p1), p2: copia(op.p2), aplicacao: op.aplicacao }; if (op.curvaDN) t0.curvaDN = op.curvaDN; t0.comprimento = r4(comp(t0)); I.trechos = semId(I.trechos, op.id).concat([t0]); }
      else if (op.op === "peca") { var k0 = { id: op.id, peca: op.peca, sistema: op.sistema, material: op.material, x: op.x, y: op.y, z: op.z, rotY: op.rotY }; if (op.alturaPiso != null) k0.alturaPiso = op.alturaPiso; if (op.aplicacao) k0.aplicacao = op.aplicacao; I.pecas = semId(I.pecas, op.id).concat([k0]); }
      else if (op.op === "instAlterar") { arr(I.trechos).concat(arr(I.pecas)).forEach(function (x) { if (x && String(x.id) === String(op.id)) Object.keys(op).forEach(function (k) { if (k !== "op" && k !== "id") x[k] = op[k]; }); }); }
      else if (op.op === "ligEletrica") { var r0 = copia(op); delete r0.op; I.ligacoes = semId(I.ligacoes, op.id).concat([r0]); }
      else if (op.op === "apagar") { e.familias = semId(e.familias, op.id); I.trechos = semId(I.trechos, op.id); I.pecas = semId(I.pecas, op.id); if (I.ligacoes) I.ligacoes = semId(I.ligacoes, op.id); }
    });
    /* (o comprimento com as curvas do corrugado, a mesma conta do fechar do js/biminst.js: senão a 2ª rodada media outra coisa e regravava o projeto) */
    var Bm = dep("BimInst", "./biminst.js"), cv = Bm && Bm.curvasDe ? Bm.curvasDe(I.trechos, I.pecas) : {};
    arr(I.trechos).forEach(function (t) { if (!t) return; if (cv[t.id]) t.comprimentoReal = cv[t.id].real; else delete t.comprimentoReal; });
    return e;
  }
  function qdFinal(estN, avaliarFam, qd) { var q = quadroDe(estN, avaliarFam); return q || qd; }

  /* ------------------------------------------------------------------ CABOS (metros por seção e cor) de um projeto analisado */
  function cabos(A) {
    var C = A.criterios, porChave = {};
    /* fn = a função do condutor (A, B, C, N, PE, R); a cor sai do padrão (CORES). ⚠ a chave é a FUNÇÃO: com as três fases vermelhas, chavear pela cor juntava as fases */
    function soma(S, fn, m, circ, est, kv) { var k = S + "|" + fn, o = porChave[k] || (porChave[k] = { secao: S, funcao: fn, nome: FUNCAO_CABO[fn] ? FUNCAO_CABO[fn][0] : fn, cor: CORES[fn] || fn, metros: 0, circuitos: [], estimado: 0, metros1kv: 0 }); o.metros += m; if (est) o.estimado += m; if (kv) o.metros1kv += m; if (circ && o.circuitos.indexOf(circ) < 0) o.circuitos.push(circ); }
    var porPedaco = {}; arr(A.grafo && A.grafo.pedacos).forEach(function (p) { porPedaco[p.trecho] = (porPedaco[p.trecho] || 0) + p.L; });
    A.circuitos.forEach(function (c) {
      var S = c.dim.secao, PE = c.dim.pe, fasesC = (c.fases || "A").split("");
      Object.keys(c.cond).forEach(function (t) {
        var o = c.cond[t], L = porPedaco[t] || 0, kv = !!(A.cabo1kv && A.cabo1kv[t]);
        if (o.F) { if (o.F === 2) { soma(S, fasesC[0], L, c.id, 0, kv); soma(S, fasesC[1] || "B", L, c.id, 0, kv); } else soma(S, fasesC[0], L * o.F, c.id, 0, kv); }
        if (o.N) soma(S, "N", L * o.N, c.id, 0, kv);
        if (o.PE) soma(PE, "PE", L * o.PE, c.id, 0, kv);
        if (o.R) soma(S, "R", L * o.R, c.id, 0, kv);
      });
      /* revisão 21/10/2026: o ponto SEM eletroduto até o quadro não tinha cabo nenhum no orçamento (só a sobra) — entra o
         comprimento ESTIMADO (o mesmo da queda de tensão: em L pelo teto), marcado estimado na linha */
      arr(c.semRota).forEach(function (pid) {
        var p = A.existe && A.existe[pid], Le = c.semRotaL && c.semRotaL[pid]; if (!p || !(Le > 0)) return;
        var dois = c.fases && c.fases.length === 2;
        if (p.kind === "interruptor") { soma(S, fasesC[0], Le, c.id, 1); soma(S, "R", Le * (p.paralelo ? 2 : 1), c.id, 1); }
        else { soma(S, fasesC[0], Le, c.id, 1); if (dois) soma(S, fasesC[1] || "B", Le, c.id, 1); else soma(S, "N", Le, c.id, 1); soma(PE, "PE", Le, c.id, 1); }
      });
      /* sobras: em cada ponto e no quadro, por condutor */
      var nP = c.pontos.length, nQ = c.fases && c.fases.length === 2 ? 3 : 3;
      soma(S, fasesC[0], (C.sobraPonto.valor * nP + C.sobraQuadro.valor), c.id);
      if (!(c.fases && c.fases.length === 2)) soma(S, "N", (C.sobraPonto.valor * nP + C.sobraQuadro.valor), c.id); else soma(S, fasesC[1], (C.sobraPonto.valor * nP + C.sobraQuadro.valor), c.id);
      soma(PE, "PE", (C.sobraPonto.valor * nP + C.sobraQuadro.valor), c.id);
      void nQ;
    });
    var al = A.alimentador;
    if (al && al.secao) {
      /* o pedaço que corre em eletroduto marcado com cabo 0,6/1 kV (A.cabo1kv) sai separado, como nos circuitos */
      var kvA = Math.min(al.comprimento, arr(al.pedacos).reduce(function (s, q) { return s + (A.cabo1kv && A.cabo1kv[q.trecho] ? q.L : 0); }, 0)), noAlim = function (S, fn) { if (al.comprimento - kvA > 1e-9) soma(S, fn, al.comprimento - kvA, "alimentador"); if (kvA > 0) soma(S, fn, kvA, "alimentador", 0, true); };
      A.fases.fases.forEach(function (f) { noAlim(al.secao, f); });
      noAlim(al.secao, "N"); noAlim(al.pe, "PE");
    }
    return Object.keys(porChave).map(function (k) { var o = porChave[k]; o.metros = r2(o.metros); o.estimado = r2(o.estimado); o.metros1kv = r2(o.metros1kv); return o; }).sort(function (x, y) { return x.secao - y.secao || ((FUNCAO_CABO[x.funcao] || [0, 9])[1] - (FUNCAO_CABO[y.funcao] || [0, 9])[1]); });
  }

  /* ------------------------------------------------------------------ ORÇAMENTO (para o js/orcmodelo.js) — só o que ninguém mais orça */
  function servicosOrc(estado, avaliarFam, opc) {
    var T = TB(), out = [];
    var qd = quadroDe(estado, avaliarFam); if (!qd || !qd.projeto) return out;
    var A = analisar({ estado: estado, avaliarFam: avaliarFam, criterios: opc && opc.criterios }); if (!A.ok) return out;
    /* ⚠ ORÇAMENTO 100 % — R$ 0 PROIBIDO (revisão E2 + integração n23): o item que a SINAPI não tem na medida exata NÃO sai
       pendente (R$ 0, "fora do orçamento"); entra pela composição pública de MAIOR preço da mesma família (o maior disjuntor, o
       maior cabo, o maior eletroduto do alimentador), marcado "provisório — cotar", e o motivo segue na observação. `reserva`
       = [código, texto da fonte] usado só quando não há código exato. */
    function linha(id, rotulo, un, q, cod, motivo, obs, reserva) {
      var l = { id: id, rotulo: rotulo, unidade: un, quantidade: r4(q) };
      if (cod) { l.codigo = cod; if (obs) l.observacao = obs; }
      else if (reserva && reserva[0]) { l.codigo = reserva[0]; l.provisorio = true; l.observacao = "provisório — cotar com o fornecedor: " + motivo + "; orçado pela composição SINAPI MG 06/2026 de maior preço da família (" + reserva[0] + " " + reserva[1] + ")" + (obs ? "; " + obs : ""); }
      else { l.codigo = ""; l.motivo = motivo; }
      out.push(l);
    }
    var DMAX = T.DISJ_MAIOR[T.DISJ_MAIOR.length - 1], RES_DISJ = [DMAX[1], DMAX[2]], RES_CABO = [T.CABO_MAIOR[95], "cabo de cobre 0,6/1 kV 95 mm²"], RES_ELD = [T.ELETRODUTO_ALIM[75], "eletroduto PVC DN 75 mm"], RES_DR = [T.SINAPI.dr[2][63], "DR bipolar 63 A 30 mA"];
    /* cabos por seção (a SINAPI não muda de código pela cor; a cor vai no rótulo) */
    var porS = {};
    var porK = {};   /* o que passa em eletroduto marcado 0,6/1 kV, por seção */
    cabos(A).forEach(function (c) {
      var kv = c.metros1kv || 0, m = r2(c.metros - kv);
      if (kv > 0) { var q = porK[c.secao] || (porK[c.secao] = { m: 0, cores: [] }); q.m += kv; q.cores.push(c.nome + " " + c.cor + " " + f1(kv) + " m"); }
      if (!(m > 0)) return;
      var o = porS[c.secao] || (porS[c.secao] = { m: 0, cores: [], alim: 0, est: 0 }); o.m += m; o.est += c.estimado || 0; o.cores.push(c.nome + " " + c.cor + " " + f1(m) + " m"); if (c.circuitos.indexOf("alimentador") >= 0) o.alim = 1;
    });
    Object.keys(porS).sort(function (a, b) { return a - b; }).forEach(function (S) {
      var o = porS[S], cod = T.SINAPI.cabo[S], codM = cod ? null : T.CABO_MAIOR[S], obs = [];
      if (o.alim && A.alimentador.provisorio) obs.push("inclui o alimentador com comprimento PROVISÓRIO (" + f2(A.alimentador.comprimento) + " m) — confira");
      if (o.est > 0) obs.push("inclui " + f1(o.est) + " m ESTIMADOS de pontos sem eletroduto até o quadro (trace os eletrodutos: Circuitos e quadro)");
      if (codM) obs.push("provisório — cotar com o fornecedor: a SINAPI MG 06/2026 não tem o cabo 450/750 V de " + String(S).replace(".", ",") + " mm²; orçado pelo de maior preço da seção (" + codM + ", 0,6/1 kV)");
      linha("ele-cabo-" + S, "Cabo de cobre flexível " + (codM ? "0,6/1 kV " : "450/750 V ") + String(S).replace(".", ",") + " mm² (" + o.cores.join(" · ") + ")", "m", o.m, cod || codM, "cabo de " + S + " mm² sem composição SINAPI MG 06/2026",
        obs.length ? obs.join("; ") : null, RES_CABO);
    });
    /* cabo 0,6/1 kV: a composição da seção exata; sem ela, PENDENTE (nunca a de outra seção ou a do 450/750 V) */
    Object.keys(porK).sort(function (a, b) { return a - b; }).forEach(function (S) {
      linha("ele-cabo-" + S + "-1kv", "Cabo de cobre flexível 0,6/1 kV " + String(S).replace(".", ",") + " mm² (" + porK[S].cores.join(" · ") + ")", "m", porK[S].m, (T.SINAPI.cabo1kv || {})[S], "cabo 0,6/1 kV de " + String(S).replace(".", ",") + " mm² sem composição SINAPI MG 06/2026 desta seção", null, null);
    });
    /* disjuntores dos circuitos + o geral */
    var porD = {};
    A.circuitos.forEach(function (c) { var k = c.polos + "|" + c.dim.In; (porD[k] = porD[k] || []).push(c.id); });
    if (A.geral.In) { var kg = A.geral.polos + "|" + A.geral.In; (porD[kg] = porD[kg] || []).push("geral"); }
    Object.keys(porD).forEach(function (k) {
      var p = +k.split("|")[0], In = +k.split("|")[1], dc = T.disjuntorCodigo(p, In);
      linha("ele-disj-" + p + "p-" + In, "Disjuntor " + (p === 1 ? "monopolar" : p === 2 ? "bipolar" : "tripolar") + (In <= 63 ? " DIN " : " ") + In + " A (" + porD[k].join(", ") + ")", "un", porD[k].length, dc && dc.codigo, "disjuntor " + p + "P " + In + " A sem composição SINAPI MG 06/2026", dc && dc.provisorio ? dc.motivo : null, RES_DISJ);
    });
    /* o geral que não fecha (acima de 250 A) não some do orçamento nem sai R$ 0: o maior da SINAPI, provisório, e a pendência
       (projeto do quadro geral à parte) segue no auditor */
    if (!A.geral.In) linha("ele-disj-geral", "Disjuntor geral " + A.geral.polos + "P (" + f2(A.geral.ib) + " A por fase)", "un", 1, null, "disjuntor geral acima de 250 A — projeto do quadro geral à parte", null, RES_DISJ);
    /* o alimentador medidor → quadro: o eletroduto dele não está no modelo (DN da faixa da ND-5.1, provisório) */
    var al0 = A.alimentador, dnA = A.demanda && A.demanda.entrada ? A.demanda.entrada.eletrodutoPVC_mm : null;
    /* ⚠ o eletroduto que está no modelo já é contado pelas instalações, o da saída na parede pela família do padrão, e dentro das caixas não há: aqui só o que falta (o cabo segue inteiro) */
    var faltaE = al0 ? Math.max(0, al0.comprimento - num(al0.tracado, 0) - num(al0.semDuto, 0)) : 0; if (faltaE < 0.01) faltaE = 0;
    if (al0 && faltaE > 0) {
      var codE = dnA != null ? T.ELETRODUTO_ALIM[dnA] : null;
      linha("ele-eletroduto-alim", "Eletroduto do alimentador medidor → quadro, PVC DN " + (dnA != null ? dnA : "?") + " mm", "m", faltaE, codE,
        "eletroduto do alimentador sem DN pela ND-5.1 (fornecimento fora das Tabelas 1/2)", dnA != null ? "provisório — cotar com o fornecedor: DN " + dnA + " mm da " + (A.demanda.entrada ? A.demanda.entrada.tabela : "ND-5.1") + " (faixa " + (A.demanda.entrada ? A.demanda.entrada.faixa : "?") + ")" + (al0.provisorio ? ", comprimento PROVISÓRIO de " + f2(al0.comprimento) + " m" : "") + (num(al0.tracado, 0) > 0 ? "; os outros " + f2(al0.tracado) + " m do caminho estão no modelo como eletroduto" : "") : (al0.provisorio ? "comprimento PROVISÓRIO de " + f2(al0.comprimento) + " m" : null), RES_ELD);
    }
    if (al0 && al0.secao == null) linha("ele-cabo-alim", "Cabo do alimentador medidor → quadro (" + f2(al0.comprimento) + " m × " + (A.fases.fases.length + 2) + " condutores)", "m", al0.comprimento * (A.fases.fases.length + 2), null, "alimentador: nenhuma seção até 95 mm² atende o geral e a queda (confira a distância)", null, RES_CABO);
    var porR = {};
    A.drs.forEach(function (g) { var k = g.polos + "|" + g.In; (porR[k] = porR[k] || []).push(g.id); });
    Object.keys(porR).forEach(function (k) {
      var p = +k.split("|")[0], In = +k.split("|")[1], cod = (T.SINAPI.dr[p] || {})[In];
      linha("ele-dr-" + p + "p-" + In, "Dispositivo DR " + p + "P " + (In || "?") + " A, 30 mA (" + porR[k].join(", ") + ")", "un", porR[k].length, cod, "DR sem composição SINAPI MG 06/2026 nesta corrente", null, RES_DR);
    });
    if (A.dps.exigido) linha("ele-dps", A.dps.nome + " (" + A.dps.quantidade + " = fases + neutro)", "un", A.dps.quantidade, A.dps.classe === "I" ? "" : T.SINAPI.dps,
      A.dps.classe === "I" ? "DPS classe I sem composição SINAPI MG 06/2026 (as de DPS são classe II): cotar com o fornecedor" : "",
      A.dps.spda < 0 ? "confirme se a edificação tem SPDA: com para-raios o DPS da entrada é classe I" : (A.dps.spdaGravado >= 0 && A.dps.spdaGravado !== A.dps.spda ? "a resposta sobre o SPDA difere da gravada no quadro: refaça Circuitos e quadro" : null));
    return out;
  }

  /* ⚠ O CABO tem UM dono (integração n23): com o projeto gravado no quadro, o cabo de TODA a instalação sai daqui (servicosOrc,
     por seção dimensionada — inclusive o da iluminação, com os condutores da ligação); o js/biminst.js então NÃO soma a fiação da
     ligação. Sem projeto, quem soma é o biminst (1,5 mm² da ligação). Antes os dois somavam o mesmo fio. */
  function cuidaDoCabo(estado, avaliarFam) { try { var q = quadroDe(estado, avaliarFam); return !!(q && q.projeto); } catch (e) { return false; } }

  /* ⚠ OS ELETRODUTOS DE UM PONTO QUE SAI DO MODELO — uma regra só para o "Projeto elétrico completo" (relança sozinho) e para o
     Corrigir do auditor dos pontos (relançar / só tirar). Roteiro do defeito (revisões adversariais de 18/12/2026): tirar a tomada do
     box apagava o ponto e a caixa e deixava os eletrodutos dela com o circuito C7, sem caixa na ponta — pelo projeto completo e pelo
     Corrigir manual também. A = analisar({ estado }).
     → { ok, motivo, apagar: [eletrodutos do traçado (elec-) INTEIROS que só levam a ele], ficam: [{ id, porque }], caixaFica }
       apagar: os pedaços da rota dele que nenhuma outra rota usa, de eletroduto que nenhum pedaço serve a outra rota (o toco dentro
         da caixa do hub, que rota nenhuma usa, sai junto). Sem rota (ponto sem circuito): a corrente da caixa até a 1ª junção.
       ficam: o eletroduto da ligação da iluminação ou feito à mão no caminho dele (não é do traçado: quem decide é a pessoa) e o que
         segue em parte para outros pontos (meio eletroduto não se apaga), e o que liga um desses à rede (senão a ponta dele ficava
         no ar).
       caixaFica: algum eletroduto que fica chega na caixa dele (outra rota passa por ela, ou um que fica termina nela): sem a caixa a
         ponta ficava no ar — ela fica, como caixa de passagem. O da ligação da iluminação (lig-) não conta: o religar o refaz.
       ok: dá para tirar o ponto só com o apagar (nada fica): o projeto completo relança sozinho; senão o motivo vai ao aviso. */
  function doPonto(A, pid) {
    var G = A && A.grafo, out = { ok: true, motivo: "", apagar: [], ficam: [], caixaFica: false };
    var n0 = G && G.noDePonto ? G.noDePonto[pid] : null; if (n0 == null || !G.adj[n0]) return out;
    var PASS = "a caixa dele é passagem de outros eletrodutos", MAO = "já tem eletroduto da ligação da iluminação ou feito à mão", SEGUE = "o eletroduto dele continua para outros pontos";
    function chave(t, a, b) { return t + "|" + Math.min(a, b) + "|" + Math.max(a, b); }
    function falha(m) { out.ok = false; if (!out.motivo) out.motivo = m; }
    var noCx = {}; noCx[n0] = 1; G.adj[n0].forEach(function (e) { if (!e.trecho) noCx[e.b] = 1; });   /* o ponto e a caixa dele */
    var R = A.rotas && A.rotas[pid], dele = {}, outros = {}, pelaCaixa = false;
    if (R) {
      Object.keys(A.rotas).forEach(function (q) { if (q === pid) return; arr(A.rotas[q].passos).forEach(function (p) { if (p.trecho) outros[chave(p.trecho, p.de, p.para)] = 1; if (p.de === n0 || p.para === n0) pelaCaixa = true; }); });
      arr(R.passos).forEach(function (p) { if (p.trecho && !outros[chave(p.trecho, p.de, p.para)]) dele[p.trecho] = 1; });
    } else {
      /* sem rota: a corrente da caixa até a primeira junção, caixa, ponto ou quadro (2+ eletrodutos saindo da caixa: passagem) */
      var saidas = [], vis = {}; vis[n0] = 1;
      Object.keys(noCx).forEach(function (k) { vis[k] = 1; G.adj[k].forEach(function (e) { if (e.trecho) saidas.push({ de: +k, e: e }); }); });
      if (saidas.length > 1) pelaCaixa = true;
      else if (saidas.length === 1) {
        var cur = saidas[0].de, e = saidas[0].e;
        for (var g = 0; g < 500; g++) {
          dele[e.trecho] = 1; var nx = e.b; if (vis[nx]) break; vis[nx] = 1;
          var ant = e, outras = G.adj[nx].filter(function (x) { return !(x.b === cur && x.trecho === ant.trecho); });
          if (G.nos[nx].tipo !== "ponta" || outras.length !== 1 || !outras[0].trecho) break;
          cur = nx; e = outras[0];
        }
        /* (o pedaço da corrente que segue além da junção é de outro: na corrente, "outros" = os pedaços fora dela) */
        var naCorr = {}; arr(G.pedacos).forEach(function (p) { if (dele[p.trecho] && (vis[p.a] && vis[p.b])) naCorr[chave(p.trecho, p.a, p.b)] = 1; });
        arr(G.pedacos).forEach(function (p) { if (dele[p.trecho] && !naCorr[chave(p.trecho, p.a, p.b)]) outros[chave(p.trecho, p.a, p.b)] = 1; });
      }
    }
    if (pelaCaixa) falha(PASS);
    Object.keys(dele).forEach(function (t) {
      if (!/^elec-/.test(t)) { out.ficam.push({ id: t, porque: /^lig-/.test(t) ? "da ligação da iluminação" : "feito à mão" }); falha(MAO); return; }
      if (arr(G.pedacos).some(function (p) { return p.trecho === t && outros[chave(t, p.a, p.b)]; })) { out.ficam.push({ id: t, porque: "segue para outros pontos" }); falha(SEGUE); return; }
      out.apagar.push(t);
    });
    /* nenhum eletroduto que FICA pode ficar com a ponta no ar: a ponta (nó de eletroduto, não caixa/ponto/quadro) em que só um que
       fica encontra os que saem devolve os que saem (eles ligam o que fica à caixa) — até parar. Roteiro: outro ponto ligado no meio
       do eletroduto do teto do ponto (fica, "segue para outros pontos"); a descida depois dele saía, e a ponta do teto ficava solta */
    var sai = {}; out.apagar.forEach(function (t) { sai[t] = 1; });
    for (var it = 0; it < 50; it++) {
      var volta = [];
      G.nos.forEach(function (nd) {
        if (nd.tipo !== "ponta" || noCx[nd.k] || G.adj[nd.k].some(function (e) { return !e.trecho; })) return;   /* (na caixa/ponto/quadro não fica no ar) */
        var es = G.adj[nd.k].filter(function (e) { return e.trecho; }), fica = es.filter(function (e) { return !sai[e.trecho]; }), vai = es.filter(function (e) { return sai[e.trecho]; });
        if (fica.length === 1 && vai.length) vai.forEach(function (e) { volta.push(e.trecho); });
      });
      if (!volta.length) break;
      volta.forEach(function (t) { if (!sai[t]) return; delete sai[t]; out.ficam.push({ id: t, porque: "liga à rede um eletroduto que fica" }); falha(SEGUE); });
    }
    out.apagar = out.apagar.filter(function (t) { return sai[t]; });
    /* ⚠ o eletroduto da LIGAÇÃO DA ILUMINAÇÃO (lig-) não segura a caixa (3ª revisão adversarial, 18/12/2026): o religar apaga e refaz
       esses eletrodutos até o interruptor novo. Roteiro do defeito: interruptor atrás da porta, ligado pela "Ligação da iluminação" →
       Corrigir (relançar): a descida lig- chegava na caixa, ela ficava como caixa de passagem (elecp-), o religar levava a descida
       para o lugar novo e a elecp- ficava sem eletroduto nenhum — cobrada no orçamento (5 caixas 4×2 para 4 pontos) e sem aviso */
    out.caixaFica = Object.keys(noCx).some(function (k) { return G.adj[k].some(function (e) { return e.trecho && !sai[e.trecho] && !/^lig-/.test(e.trecho); }); });
    if (out.caixaFica) falha(PASS);
    return out;
  }

  var EleCircuitos = {
    _correnteDaFase: correnteDaFase, _disjuntorGeral: disjuntorGeral,
    dividir: dividir, repartirLuz: repartirLuz, equilibrioLuz: equilibrioLuz, doPonto: doPonto, cuidaDoCabo: cuidaDoCabo, campoCircuito: campoCircuito, circuitoManual: circuitoManual,
    CRITERIOS: CRITERIOS, SPDA_OPCOES: SPDA_OPCOES, iimpDps: iimpDps, CORES: CORES, FUNCAO_CABO: FUNCAO_CABO, FAM_QD: FAM_QD, FAM_QD_ANTIGO: FAM_QD_ANTIGO, FAMS_QD: FAMS_QD, ehQD: ehQD, tipoEleQuadro: tipoEleQuadro, instQuadroEle: instQuadroEle, criterios: criterios, criteriosGravados: criteriosGravados, gravarCriteriosMesclando: gravarCriteriosMesclando, criteriosPadrao: criteriosPadrao, lerPontos: lerPontos, quadroDe: quadroDe, proporQuadro: proporQuadro,
    dividir: dividir, demandaDe: demandaDe, distribuirFases: distribuirFases, dimensionar: dimensionar, exigeDR: exigeDR, agruparDR: agruparDR,
    condutoresPorTrecho: condutoresPorTrecho, nCond: nCond, derivacoesSemCaixa: derivacoesSemCaixa, analisar: analisar, lancar: lancar, modoTracado: modoTracado, peloCusto: peloCusto, desfazTracado: desfazTracado, pavDoTrecho: pavDoTrecho, pavimentosComEletrica: pavimentosComEletrica, cabos: cabos, servicosOrc: servicosOrc, _baseMaisOps: baseMaisOps
  };
  global.EleCircuitos = EleCircuitos;
  if (typeof module !== "undefined" && module.exports) module.exports = EleCircuitos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
