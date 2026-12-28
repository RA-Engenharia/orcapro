/* =====================================================================
 * hidtextodoc.js — O TEXTO QUE VAI PARA O CLIENTE (memorial, descritivo,
 * manual e planilhas do hidrossanitário) — motor PURO, ES5, sem DOM.
 *
 * POR QUE EXISTE (28/12/2026): o Rogério abriu o pacote que o programa gerou
 * e achou erro de português e código interno em todo documento: "3 caixa(s)",
 * "lavatorio", "te saida lateral", "tab. Tabela 8, p. p.21", "trecho
 * ambamb1-parede-af-13b", "f10". Os textos nascem em ~15 motores de cálculo;
 * consertar um a um deixa o próximo motor errar de novo. Aqui é a ÚLTIMA
 * passada, a mesma para todos.
 *
 *   HidTextoDoc.texto(s)          plural pelo número, acento, jargão, fonte
 *   HidTextoDoc.plural(s)         só o plural; aceita HTML (o número pode
 *                                 estar em <b>3</b> trecho(s))
 *   HidTextoDoc.preparar(r)       cópia rasa do resultado com os trechos na
 *                                 ordem do escoamento (o original não muda)
 *   HidTextoDoc.mapaIds(r)        { id interno: rótulo } — T-01 água fria,
 *                                 Q-01 água quente, E-01 esgoto, V-01
 *                                 ventilação, P-01 pluvial; aparelho = a
 *                                 MESMA sigla das pranchas (LV, BCA, CH…)
 *   HidTextoDoc.ids(s, mapa)      troca no texto
 *
 * ⚠ mapaIds só na SAÍDA FINAL. As conferências do memorial procuram o id do
 *   resultado no corpo; trocar antes delas faria toda conferência reprovar.
 * ⚠ Id curto em maiúscula (T1, BD) já é rótulo de gente: fica como está.
 * Teste: node tools/test-hid-texto-doc.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function objs(v) { return arr(v).filter(function (x) { return x && typeof x === "object" && !Array.isArray(x); }); }

  /* ---------------------------------------------------------------- PLURAL */
  var RE_PL = /([A-Za-zÀ-ÿ]+)\((s|es|ões|ães|ns|is|eis)\)/g;
  function flexiona(p, suf, um) {
    if (um) return p;
    if (suf === "ões" || suf === "ães") return p.replace(/ão$/, "") + suf;
    if (suf === "ns") return p.replace(/m$/, "") + suf;
    if (suf === "is") return p.replace(/l$/, "") + suf;
    if (suf === "eis") return p.replace(/[ei]l$/, "") + suf;
    return p + suf;
  }
  var OLHA = 160;   // hid:ok quantos caracteres se olha para trás à procura do número (texto)
  /* o número que manda é o último antes da palavra, na mesma frase e na mesma célula; sem número, plural ("coluna(s) indicada(s)") */
  function numeroAntes(s, ate) {
    var t = s.slice(Math.max(0, ate - OLHA), ate).replace(/<\/?(?:td|th|tr|p|li|div|h\d|br|caption|table)\b[^>]*>/gi, "\n").replace(/<[^>]*>/g, "").replace(/&nbsp;|\u00a0/g, " ");
    t = t.split(/\n|[.;!?|]\s/).pop();
    var m = /(?:^|[^\d.,])(\d+(?:[.,]\d+)*)[^\d]*$/.exec(t);
    return m ? m[1] : null;
  }
  function plural(s) {
    var x = String(s == null ? "" : s);
    if (x.indexOf("(") < 0) return x;
    return x.replace(RE_PL, function (m, p, suf, off) { return flexiona(p, suf, numeroAntes(x, off) === "1"); });
  }

  /* ---------------------------------------------------------------- ACENTO
     chave de tabela sem acento ("lavatorio", "te_saida_lateral") que virou texto. Só palavra solta: colada em _ - / . = @ é id, endereço ou arquivo.
     Descrição oficial do SINAPI vem TODA em maiúscula e não é tocada (é o texto da CAIXA). Palavra que também existe sem acento (esta, especifica, publica) só com o contexto. */
  var ACENTOS = "lavatório lavatórios higiênica higiênico higiênicas ventilação inspeção soldável soldáveis roscável ligação ligações redução reduções pressão pressões saída saídas reservatório reservatórios reservação alimentação " +
    "distribuição dormitório dormitórios mínimo mínima mínimos mínimas máximo máxima máximos máximas desnível latão água águas série séries opções catálogo catálogos metálico metálica plástico plástica mictório mictórios válvula válvulas " +
    "vazão vazões tubulação tubulações descrição situação verificação verificações instalação instalações conexão conexões junção junções sifão máquina máquinas área áreas nível níveis código códigos critério critérios crítico crítica " +
    "bidê residência fogão pavimentação elevação elevações posição seção seções proteção sucção sanitário sanitária sanitários sanitárias hidráulico hidráulica hidráulicas elétrico elétrica diâmetro diâmetros nominação declaração";
  var DE = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ç": "c" };
  function semAcento(s) { return s.replace(/[áàâãéêíóôõúç]/g, function (c) { return DE[c]; }); }
  var DIC = {};
  ACENTOS.split(" ").forEach(function (p) { DIC[semAcento(p)] = p; });
  function acentos(x) {
    return x.replace(/[A-Za-zÀ-ÿ]{4,}/g, function (p, off, s) {   // hid:ok tamanho mínimo da palavra (texto)
      var b = p.toLowerCase(); if (!Object.prototype.hasOwnProperty.call(DIC, b)) return p;
      if (p !== b && p !== b.charAt(0).toUpperCase() + b.slice(1)) return p;
      var a = off ? s.charAt(off - 1) : "", d = s.substr(off + p.length, 2);
      if (/[\w.\/\-:=@#\\]/.test(a) || /^(?:[\w\/\-=@\\(]|[.:][A-Za-z0-9])/.test(d)) return p;   // hid:ok classe de caractere (texto)
      return p === b ? DIC[b] : DIC[b].charAt(0).toUpperCase() + DIC[b].slice(1);
    });
  }

  /* ---------------------------------------------------------------- JARGÃO DO CÁLCULO */
  var JARGAO = [
    [/\b(joelho|curva)\s?(45|90)\b(?!\s*°|[,.]\d|\s*(?:mm|x|×))/gi, "$1 $2°"],   // hid:ok nome da peça (ângulo comercial)
    [/\bte (?=(?:de )?(?:sa[ií]da|passagem|redu[çc][ãa]o|normal|curto|lateral|direto))/g, "tê "],
    [/\bsa[ií]da lateral\b/g, "saída lateral"],
    [/\bluva bucha\b/g, "luva com bucha"],
    [/\bdarcy\b/g, "Darcy-Weisbach"],
    [/\bfair_?[ -]?whipple(?:_hsiao)?\b/g, "Fair-Whipple-Hsiao"],
    [/\bmétodo: pesos\b/g, "método dos pesos relativos"],
    [/\s*\((?:entrada|opcoes|opções|cfg|config|parametros)(?:\.\w+)+\)/g, ""],
    [/\bnenhuma linha de [^\[(|<]*? com [\[(]([^\])]*)[\])]/g, function (m, q) { var a = /aparelho\s*[=:]\s*([^,;]+)/.exec(q); return "a tabela da norma não traz linha própria para " + (a ? a[1].replace(/_/g, " ").trim() : "este caso"); }],
    [/\btab\.\s+(?=(?:Tabelas?|Figuras?|Quadros?|itens|item)\b)/gi, ""],
    [/\bp\.\s+(?=p\.\s?\d)/g, ""],
    [/\((p\.\s?\d+)\s\((?:Tabela|item)[^()]*\)\)/g, "($1)"],
    [/\bdestravar o trecho para o (?:motor|cálculo) aumentar o DN\b/g, "liberar o diâmetro do trecho para o cálculo aumentar o DN"],
    [/\bDN travado \(verificado, não alterado\)/g, "diâmetro fixado no projeto (verificado)"],
    [/\(trecho travado\)/g, "(diâmetro fixado no projeto)"],
    [/\(travado\)/g, "(DN fixado)"],
    [/\btraçado do HidRota\b/g, "traçado do projeto"],
    [/\b(rede|via|iluminação) publica\b/g, "$1 pública"],
    [/\bRede rede-auto\b/g, "Rede externa de esgoto"],
    [/\bcaixa dagua\b/gi, "caixa d'água"],
    [/\(\s*§\s*[\d.]+\s*\)/g, ""],
    /* 28/12/2026 (241, segunda leitura): nome de campo do programa no lugar do dado que falta */
    [/\bfalta entrada\.alimentador\b/g, "faltam os dados do alimentador predial"],
    [/\binforme entrada\.alimentador\.pressao_kpa \((press[ãa]o [^)]*)\), comprimento[_ ]m e desn[ií]vel[_ ]m/g, "informar a $1, o comprimento e o desnível do alimentador"],
    [/\binforme entrada\.opcoes\.altitude_m\b/g, "informar a altitude do local"],
    [/\bfalta programa\.aparelhos_minimos\b/g, "falta a tabela de aparelhos mínimos para este uso"],
    [/\s*\(bombas\.npsh\.margem\)/g, ""],
    [/\bbombas\.npsh\.margem\b/g, "margem de NPSH exigida para a bomba"],
    [/\bHidAF \((método[^)]*)\) no trecho\s*(?=$|\|)/g, "cálculo da água fria ($1)"],
    [/\bHidAF\b/g, "cálculo da água fria"],
    [/\bfica onde o motor o p[ôo]s\b/g, "segue o traçado do projeto"],
    [/\s*\(K —\)/g, ""],
    /* soma de UMA parcela saía "= 0,003 m = 0,003 m"; caixa única, "= 310 L (CX-1) = 310 L" */
    [/(perdas localizadas: [^+|]*?= ([\d.,]+ m)) = \2(?![\w.,]*\d)/g, "$1"],
    [/(\d[\d.]* L)( \([^()]+\))? = \1(?![\w\/])/g, "$1$2"],
    [/\b1 (opç[ãa]o|alternativa) avaliadas\b/g, "1 $1 avaliada"],
    [/\buse a hid-caixa-dagua do catálogo\b/g, "use a caixa d'água do catálogo"],
    /* a fonte primária é a regra; só a secundária (transcrição de terceiro) precisa ser dita */
    [/ · primária(?=\)|$|\||;|,)/g, ""],
    [/secundária · secundária\b/g, "secundária"],
    [/ · secundária(?=\))/g, ", fonte secundária"],
    /* o código do item orçado vai na coluna do SINAPI, não no nome da peça */
    [/ \(SINAPI \d+ - (junção de redução invertida)\)/g, " ($1)"]
  ];
  var SOBRE = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "+": "" };
  /* "2.31e-5" é notação de computador: 2,31 × 10⁻⁵ */
  function cientifica(x) { return x.replace(/(^|[^\w.,])(\d+)(?:[.,](\d+))?e([+-]?)0*(\d{1,2})(?![\w.,]*\d)/g, function (m, a, i, f, s, e) { return a + i + (f ? "," + f : "") + " × 10" + (s + e).replace(/./g, function (c) { return SOBRE[c]; }); }); }
  /* rede de segurança: qualquer "entrada.x.y_L" que os ~15 motores ainda escrevam sai como o NOME do dado ("volume adotado"). O campo entre parênteses, que só repete o que a frase já disse, sai inteiro. */
  var PALAVRA = { max: "máximo", min: "mínimo", dn: "DN", rt: "responsável técnico", pressao: "pressão", vazao: "vazão", geracao: "geração", captacao: "captação", precipitacao: "precipitação", recuperacao: "recuperação", recirculacao: "recirculação", isolamento: "isolamento", termica: "térmica",
                  documentacao: "documentação", orientacao: "orientação", populacao: "população", separacao: "separação", atmosferica: "atmosférica", valvula: "válvula", alivio: "alívio", simplificada: "simplificada", aguas: "águas", agua: "água", conexao: "conexão", cruzada: "cruzada", eficiencia: "eficiência", dif: "diferença de", area: "área", nivel: "nível", saida: "saída", acessiveis: "aparelhos acessíveis",
                  incendio: "incêndio", termico: "térmico", distancia: "distância", acumulacao: "acumulação", vazoes: "vazões", contribuicao: "contribuição", infiltracao: "infiltração", decisoes: "decisões", automaticas: "automáticas", gas: "gás", iluminacao: "iluminação", obstrucoes: "obstruções", disponivel: "disponível", condicoes: "condições",
                  confirmacoes: "confirmações", isencoes: "isenções", isencao: "isenção", ocupacao: "ocupação", projecao: "projeção", instalacao: "instalação", servico: "serviço", nos: "nós", obstaculos: "obstáculos", formula: "fórmula", padrao: "padrão", parametros: "parâmetros", pecas: "peças", periodo: "período", referencia: "referência", af: "água fria", aq: "água quente", cg: "caixa de gordura",
                  codigo: "código", conferencia: "conferência", revisao: "revisão", revisoes: "revisões", desinfeccao: "desinfecção", disposicao: "disposição", metodo: "método", mes: "mês", minima: "mínima", npsh: "NPSH", uhc: "UHC", til: "TIL", ifc: "IFC", n: "número de", dif: "diferença de" };
  /* os nomes que o cliente mais lê, por extenso */
  var FRASE = { "carga incêndio": "carga de incêndio", "curva perda": "curva de perda", "tempo recuperação": "tempo de recuperação", "coletor área": "área do coletor", "diferença de pressão misturador": "diferença de pressão no misturador", "válvula alívio": "válvula de alívio", "válvula alívio descarga": "descarga da válvula de alívio", "comprimento retorno": "comprimento do retorno", "nível água": "nível d'água", "nível água máximo": "nível d'água máximo",
                "caixas gordura": "caixas de gordura", "coeficiente escoamento": "coeficiente de escoamento", "meta atendimento": "meta de atendimento", "horas funcionamento": "horas de funcionamento", "quantidade bombas": "quantidade de bombas", "tempo fechamento": "tempo de fechamento", "período retorno anos": "período de retorno", "limitador temperatura": "limitador de temperatura", "limitador45": "limitador de 45 °C", "fonte válvula alívio": "fonte da válvula de alívio",
                "fonte vazões": "fonte das vazões", "fonte distância": "fonte da distância", "fonte clima": "fonte do clima", "fonte intensidade": "fonte da intensidade", "fonte diferença de pressão": "fonte da diferença de pressão", "posto referência": "posto de referência", "temperatura máxima geração": "temperatura máxima de geração", "acumulação mínima": "temperatura mínima de acumulação", "distância máxima sem retorno": "distância máxima sem retorno", "t mês frio": "temperatura da água no mês mais frio", "fórmula perda": "fórmula da perda de carga", "margem NPSH": "margem de NPSH",
                "confirmações responsável técnico": "confirmações do responsável técnico", "reserva água quente": "reserva de água quente", "temperatura instalação": "temperatura de instalação", "área sistema": "área do sistema", "defletor teto": "distância do defletor ao teto", "leq": "comprimento equivalente", "enterrada fora projeção": "rede enterrada fora da projeção", "pontos extra água fria": "pontos extras de água fria", "número de hidrantes": "número de hidrantes", "contribuição l hab dia": "contribuição por habitante", "dbo g hab dia": "DBO por habitante" };
  var FEM = /^(pressão|vazão|temperatura|velocidade|distância|altura|acumulação|área|coluna|profundidade|intensidade)/;
  var VAGA = /^(fonte|tipo|uso|pontos|area_m2|projeto|modo|demanda|rede)$/;
  function nomeCampo(cam) {
    var p = cam.replace(/\[[^\]]*\]?/g, "").split(".").filter(Boolean), u = p[p.length - 1] || "";
    function nome(s) { return s.replace(/_(?:L|Ls|kpa|kPa|mm|mm_h|m|m2|m3|m3h|m3_dia|C|h|s|l_h|l_s|l_min|ms|m_m|W|W_m|MJm2|pct|cm)$/, "").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").split(" ").map(function (w) { var k = w.toLowerCase(); return PALAVRA[k] || k; }).join(" "); }
    function ajeita(s) { if (FEM.test(s)) s = s.replace(/máximo/, "máxima").replace(/mínimo/, "mínima"); return FRASE[s] || s; }
    return ajeita(nome(u)) + (VAGA.test(u) && p.length > 1 ? " (" + ajeita(nome(p[p.length - 2])) + ")" : "");
  }
  function campos(x) {
    if (!/\b(?:entrada|opcoes)\.[a-zA-Z]/.test(x)) return x;
    return x.replace(/\s*\((?:informe |informar )?(?:entrada|opcoes)\.[^()]*\)/g, "").replace(/\b(falta|informe|informar|declarar em|corrigir|pedida em)?(\s*)(?:entrada|opcoes)\.([a-zA-Z][\w]*(?:\[[^\]]*\])?(?:\.[a-zA-Z<][\w<>]*(?:\[[^\]]*\])?)*)/g, function (m, v, sp, c) { return (v === "falta" ? "falta informar" : v || "") + sp + nomeCampo(c); });
  }
  function jargao(x) { JARGAO.forEach(function (r) { x = x.replace(r[0], r[1]); }); return campos(cientifica(x)); }
  function texto(s) {
    var x = String(s == null ? "" : s);
    if (!/[a-zà-ÿ]/.test(x)) return x;
    return acentos(jargao(plural(x))).replace(/\s+([,.;])(?!\d)/g, "$1");
  }

  /* ---------------------------------------------------------------- TRECHOS NA ORDEM DO ESCOAMENTO */
  var SIS = [["agua_fria", "T"], ["agua_quente", "Q"], ["esgoto", "E"], ["pluvial", "P"]];
  function emOrdem(trs) {
    var sai = {}, chega = {}, feito = [], out = [];
    trs.forEach(function (t, i) { if (t.de != null) (sai[t.de] = sai[t.de] || []).push(i); if (t.para != null) chega[t.para] = 1; });
    /* pilha própria (não recursão): ramal comprido de prédio não estoura a pilha do WebView antigo */
    function desce(i0) { var p = [i0]; while (p.length) { var i = p.pop(); if (feito[i]) continue; feito[i] = 1; out.push(trs[i]); arr(sai[trs[i].para]).slice().reverse().forEach(function (j) { if (!feito[j]) p.push(j); }); } }
    trs.forEach(function (t, i) { if (!chega[t.de]) desce(i); });
    trs.forEach(function (t, i) { if (!feito[i]) desce(i); });   /* anel (rede fechada): segue a ordem do resultado */
    return out;
  }
  function raso(o) { var n = {}; for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) n[k] = o[k]; return n; }
  /* A ducha higiênica escoa na bacia: não tem linha na Tabela 3 da NBR 8160 nem ponto de esgoto. Projeto gravado antes de 28/12/2026 guarda essa consulta vazia como "não verificado". */
  function falsaPendencia(p) { return /ducha_higienica/.test(String(p.chave) + " " + String(p.motivo || "")) && /es\.aparelhos/.test(String(p.chave) + " " + String(p.motivo || "")); }
  function preparar(r) {
    if (!r || typeof r !== "object" || !r.sistemas) return r;
    var n = raso(r); n.sistemas = raso(r.sistemas);
    if (Array.isArray(r.pendencias)) n.pendencias = r.pendencias.filter(function (p) { return !falsaPendencia(obj(p)); });
    if (Array.isArray(r.decisoesAutomaticas)) n.decisoesAutomaticas = r.decisoesAutomaticas.map(function (d) { if (!d || !Array.isArray(d.pendencias) || !d.pendencias.some(function (p) { return falsaPendencia(obj(p)); })) return d; var e = raso(d); e.pendencias = d.pendencias.filter(function (p) { return !falsaPendencia(obj(p)); }); return e; });
    SIS.forEach(function (s) { var x = n.sistemas[s[0]]; if (x && Array.isArray(x.trechos) && objs(x.trechos).length === x.trechos.length) { n.sistemas[s[0]] = raso(x); n.sistemas[s[0]].trechos = emOrdem(x.trechos); } });
    return n;
  }

  /* ---------------------------------------------------------------- RÓTULO DE CADA ID */
  /* as siglas são as da legenda das pranchas (js/hidpranchas.js, legTab.pecas): quem lê o memorial acha a peça na folha */
  var SIGLA = [[/caixa_?acoplada/, "BCA"], [/bacia|vaso/, "BS"], [/lavat|cuba/, "LV"], [/lavar_?roupa/, "MLR"], [/lavar_?lou/, "MLL"], [/ducha_?hig/, "DC"], [/chuveiro|ducha/, "CH"], [/tanque/, "TANQUE"], [/mict/, "MIC"], [/bide/, "BI"],
    [/banheira|ofuro/, "BH"], [/bebedouro/, "BEB"], [/jardim/, "TJ"], [/torneira_?limp/, "TL"], [/pia/, "PIA"], [/caixa_?sif/, "CS"], [/ralo_?sif/, "RS"], [/ralo_?sec/, "RSE"], [/ralo_?lin/, "RL"], [/ralo/, "RSE"], [/filtro/, "FILTRO"]];
  function siglaDe(ap) { var a = semAcento(String(ap || "").toLowerCase()); for (var i = 0; i < SIGLA.length; i++) if (SIGLA[i][0].test(a)) return SIGLA[i][1]; return ""; }
  function dois(n) { return (n < 10 ? "0" : "") + n; }   // hid:ok zero à esquerda do número do rótulo
  function interno(id) { return typeof id === "string" && /[a-z]/.test(id) && /\d|-|:|_/.test(id) && !/\s/.test(id); }
  function mapaIds(r, nomes) {
    var nA = 0, m = {}, S = obj(obj(r).sistemas), grupos = {}, ord = [], usados = {};
    function poe(id, rot) { if (interno(id) && !Object.prototype.hasOwnProperty.call(m, id)) m[id] = rot; }
    SIS.forEach(function (s) {
      var n = 0;
      emOrdem(objs(obj(S[s[0]]).trechos)).forEach(function (t) {
        var a = t.aresta || t.id; if (!interno(a) && !interno(t.id)) return;
        n++; poe(a, s[1] + "-" + dois(n)); poe(t.id, s[1] + "-" + dois(n));
        /* o acessório em linha é citado com e sem o prefixo "ac:" */
        if (typeof a === "string" && a.indexOf("ac:") === 0) poe(a.slice(3), s[1] + "-" + dois(n));   // hid:ok tamanho do prefixo "ac:"
      });
    });
    objs(obj(S.esgoto).ventilacao).forEach(function (v, i) { poe(v.id, "V-" + dois(i + 1)); poe(v.aresta, "V-" + dois(i + 1)); });
    /* aparelhos: a mesma família (f10) tem ponto de água e de esgoto, um rótulo só */
    function ap(id, sig) { if (!sig || !interno(id) || usados[id]) return; usados[id] = 1; if (!grupos[sig]) { grupos[sig] = []; ord.push(sig); } grupos[sig].push(id); }
    ["agua_fria", "agua_quente", "esgoto"].forEach(function (s) { objs(obj(S[s]).pontos).forEach(function (p) { ap(p.famInst || p.peca, siglaDe(p.aparelho)); }); });
    objs(obj(S.esgoto).caixas).forEach(function (c) { ap(c.id, "CS"); });
    objs(obj(obj(r).reservatorios).modelo).forEach(function (c) { ap(c.id, "CX"); });
    ord.forEach(function (sig) {
      var g = grupos[sig].sort(function (a, b) { return a.length - b.length || (a < b ? -1 : 1); });
      g.forEach(function (id, i) { poe(id, sig + (g.length > 1 || sig === "CX" ? "-" + (i + 1) : "")); });
    });
    /* "Ambiente ambamb1 (BCA, LV…)": o nome do cômodo no desenho; sem nome, o número de ordem */
    objs(obj(r).decisoesAutomaticas).forEach(function (d) { var q = /^Ambiente\s+(\S+)\s*\(/.exec(String(d.elemento || "")); if (!q || !interno(q[1]) || Object.prototype.hasOwnProperty.call(m, q[1])) return; nA++; poe(q[1], obj(nomes)[q[1]] || obj(nomes)[q[1].replace(/^amb/, "")] || dois(nA)); });
    /* caixas da rede externa: só aparecem como alvo de verificação/aviso ("rede-auto-ci1"); as pranchas escrevem CI-01 / CG-01 */
    function caixa(id) { var q = /-(ci|cg)-?(\d+)$/.exec(String(id || "")); if (q) poe(id, q[1].toUpperCase() + "-" + dois(Number(q[2]))); }
    objs(obj(r).verificacoes).forEach(function (v) { caixa(v.alvo); });
    objs(obj(r).avisos).forEach(function (a) { arr(a.elementos).forEach(caixa); });
    return m;
  }
  function regDe(mapa) {
    var ks = Object.keys(mapa).sort(function (a, b) { return b.length - a.length; });
    return ks.length ? new RegExp("(^|[^\\w\\-:.#\\/])(" + ks.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|") + ")(?![\\w\\-]|\\.\\w)", "g") : null;
  }
  function trocador(mapa) {
    var re = regDe(mapa || {});
    return function (s) { var x = String(s == null ? "" : s); return re ? x.replace(re, function (m, a, k) { return a + mapa[k]; }) : x; };
  }
  function ids(s, mapa) { return trocador(mapa)(s); }

  var HidTextoDoc = { VERSAO: 1, texto: texto, plural: plural, acentos: acentos, preparar: preparar, mapaIds: mapaIds, trocador: trocador, ids: ids, siglaDe: siglaDe };
  global.HidTextoDoc = HidTextoDoc;
  if (typeof module !== "undefined" && module.exports) module.exports = HidTextoDoc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
