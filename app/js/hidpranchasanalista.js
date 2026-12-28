/* =====================================================================
 * hidpranchasanalista.js — V10 do Hidro (item P13): PRANCHA E MEMORIAL NO NÍVEL DO ANALISTA. ES5, motor puro (sem DOM), Node-testável.
 *
 * O que o analista confere na prancha e que antes só aparecia no resultado do Dimensionar:
 *   1. nosCriticos(res)        o ponto mais desfavorável, a saída do reservatório (ou a entrada da rede) e cada derivação de coluna, cada um com
 *                              DN, vazão (L/s), pressão dinâmica (kPa) e a perda de carga (m.c.a) — TUDO do resultado, nenhum número digitado aqui;
 *   2. tubosQueda(res)         o UHC acumulado por tubo de queda (TQ) e por trecho (NBR 8160, Tabela 3: unidades de Hunter de contribuição);
 *   3. numeracaoConexoes(...)  o número do BALÃO de cada conexão/peça = o ITEM do quadro de materiais (a mesma linha do quantitativo e do orçamento);
 *   4. pontosUtilizacao(res)   a tabela "ponto / P dinâmica / P estática / P mínima / atende" de TODOS os pontos de utilização;
 *   5. redeExterna(...)        a rede externa de esgoto (a linha da rede, js/hidrede.js): caixas, cota de fundo, DN, declividade, comprimento e
 *                              a ligação na concessionária (o que o modelo não traz — cota e ponto da rede pública — fica como PENDÊNCIA, nunca inventado).
 * As folhas (folhaPontos, folhaRedeExterna) e os rótulos (rotulosDosNos) desenham SÓ o que as funções acima devolvem; quem chama (js/hidpranchas.js)
 * passa o desenho (D) e as ferramentas dele (api) — este arquivo não conhece o motor de prancha.
 * Teste: node tools/test-hid-pranchas-analista.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function br(v, c) { if (!fin(v)) return "-"; var f = Math.pow(10, c); return (Math.round(v * f) / f).toFixed(c).replace(".", ","); }   // hid:ok formatação decimal

  /* hid:geometria-inicio — formatação e diagramação (mm de papel; casas decimais). Nenhum valor de norma aqui: DN, vazão, pressão e declividade vêm do RESULTADO. */
  var K = {
    casas: { pressao_kpa: 1, vazao_ls: 2, perda_m: 2, cota_m: 2, comp_m: 2, decl_pct: 2, uhc: 1 },
    letra: 2.5, linhaF: 1.9, padF: 1.4, corCab: "#ffffff", corZebra: "#ffffff",   /* ⚠ 17/12/2026 (PDF 11 do Rogério): a rede externa e as pressões ainda saíam com barra escura e zebra; a prancha de referência e o quadro de materiais têm só linha fina */
    corGrupo: "#e3e9f0", vermelho: "#c00000", nota: { k: 0.9, linha: 1.35, folga: 1.4 },
    letraFolha: { base: 560, max: 1.5 }, ramal: { minPapel: 14, repete: 45, caixaMin: 6 },   // hid:ok folha larga (mm) a partir da qual a letra cresce, e o teto; ramal interno: trecho mínimo cotado, distância para repetir o DN e lado mínimo do símbolo (mm de papel)
    redeEntre: [7.5],   // hid:ok escala a mais só da rede externa, para encher a folha quando 1:10 sobra e 1:5 não cabe
    plano: { fracAlt: 0.46, fracPerfil: 0.28, margem: 8, ci: 2.2, kMax: 60, exagero: 10, setaTam: 1.6, tolVertice: 0.08, niveis: 4, folgaRot: 0.8, maxRotuloLongo: 8 },
    tit: { pontos: "QUADRO DE PRESSÕES NOS PONTOS DE UTILIZAÇÃO", rede: "REDE EXTERNA DE ESGOTO - PLANTA E PERFIL LONGITUDINAL" }
  };
  /* hid:geometria-fim */

  /* ------------------------------------------------------------ 4. TODOS os pontos de utilização */
  /* a verificação "pressão estática máxima" do resultado (NBR 5626): o limite e o item vêm do motor; null = não existe; limite null = pendente */
  function verifEstatica(sis) {
    var todas = arr(sis && sis.verificacoes).filter(function (x) { return /pressão estática máxima/.test(txt(x.nome)); });
    /* a reprovada primeiro, depois a pendente, só então a primeira */
    var v = null;
    todas.forEach(function (x) { if (!v && (x.ok === false || txt(x.status) === "reprovado")) v = x; });
    todas.forEach(function (x) { if (!v && (x.ok !== true || txt(x.status) === "pendente")) v = x; });
    if (!v) v = todas[0] || null;
    return v ? { pendente: v.ok !== true || txt(v.status) === "pendente", limite: fin(v.limite) ? v.limite : null, item: v.fonte && v.fonte.tabela ? txt(v.fonte.tabela) : "", norma: v.fonte ? (txt(v.fonte.norma) + " " + txt(v.fonte.edicao)).replace(/\s*\(.*$/, "").trim() : "" } : null;
  }
  /* ⚠ ATENDE = dinâmica ≥ mínima E estática ≤ máxima (as duas do resultado). Reprovou em qualquer uma = NÃO; sem verificar = PENDENTE, nunca SIM */
  function atendeDe(p, ve) {
    if (p.ok === false) return "NÃO";
    if (ve && fin(ve.limite) && fin(p.pressaoEstatica_kpa) && p.pressaoEstatica_kpa > ve.limite) return "NÃO";
    if (p.ok !== true) return "PENDENTE";
    if (!ve || ve.pendente || !fin(ve.limite) || !fin(p.pressaoEstatica_kpa)) return "PENDENTE";   /* estática não verificada (sem verificação, nível máximo ausente ou ponto sem estática): nunca SIM */
    return "SIM";
  }
  /* 26/12/2026: o ponto sem sigla (cuba dentro de bancada, móvel importado) saía na folha com o CÓDIGO INTERNO da peça; a folha é para a obra: nome do aparelho ou "ponto de água" */
  function nomeLegivel(p) { var a = txt(p && p.aparelho).replace(/_/g, " "); return a ? a.charAt(0).toUpperCase() + a.slice(1) : "Ponto de água"; }
  /* nenhum ponto verificado (a rede não chega à caixa, falta a alimentação…): a tabela seria uma coluna inteira de PENDENTE. Não sai na folha; vira item a confirmar na janela. "NÃO" sempre sai */
  function nadaVerificado(linhas) { return !!arr(linhas).length && arr(linhas).every(function (l) { return l.atende === "PENDENTE" && !fin(l.pDin_kpa); }); }
  function pontosUtilizacao(res, o) {
    o = o || {};
    var S = (res && res.sistemas) || {}, out = [];
    [["agua_fria", "AF"], ["agua_quente", "AQ"]].forEach(function (par) {
      var ve = verifEstatica(S[par[0]]);
      arr(S[par[0]] && S[par[0]].pontos).forEach(function (p) {
        var id = p.famInst != null ? p.famInst : p.no, nome = typeof o.nomeAp === "function" && p.famInst != null ? txt(o.nomeAp(p.famInst)) : "";
        /* 28/12/2026: a mínima e a máxima que valem são as do PRODUTO quando mais exigentes (js/hidpressaocores.js, o mesmo juiz das cores do 3D); o ponto que ele reprova não sai "SIM" aqui */
        var lm = o.limites && o.limites.pontos[par[0] + "|" + p.famInst], at = atendeDe(p, ve); if (lm && lm.cor === "vermelho") at = "NÃO";
        out.push({ sistema: par[0], sigla: par[1], id: txt(id), nome: nome || nomeLegivel(p), aparelho: txt(p.aparelho), cota_m: p.cota, vazao_ls: p.vazao_ls,
                   pDin_kpa: p.pressaoDinamica_kpa, pEst_kpa: p.pressaoEstatica_kpa, pMin_kpa: lm && fin(lm.pmin) ? lm.pmin : p.pressaoMinima_kpa, atende: at, cor: lm ? lm.cor : null, estMax_kpa: lm && fin(lm.pmax) ? lm.pmax : ve ? ve.limite : null, status: txt(p.status) });
      });
    });
    return out;
  }
  /* o limite e a fonte da estática máxima, para a nota da folha (do resultado; nunca digitado) */
  function notaEstatica(res) {
    var o = null;
    [["agua_fria", "AF"], ["agua_quente", "AQ"]].forEach(function (par) { var ve = verifEstatica(res && res.sistemas && res.sistemas[par[0]]); if (ve && !o) o = ve; });
    return o;
  }
  function celulasPonto(r) {
    return [r.nome, r.aparelho.replace(/_/g, " "), r.sigla, br(r.cota_m, K.casas.cota_m), br(r.vazao_ls, K.casas.vazao_ls), br(r.pDin_kpa, K.casas.pressao_kpa),
            br(r.pEst_kpa, K.casas.pressao_kpa), fin(r.pMin_kpa) ? br(r.pMin_kpa, K.casas.pressao_kpa) : "não verif.", r.atende];
  }
  /* a linha de um ponto para o bloco de notas da obra pequena (a tabela inteira iria numa folha só dela): os mesmos números da tabela */
  function textoPonto(r) {
    return r.nome + (r.aparelho ? " (" + r.aparelho.replace(/_/g, " ") + ")" : "") + " " + r.sigla + ": P din. " + br(r.pDin_kpa, K.casas.pressao_kpa) + " / est. " + br(r.pEst_kpa, K.casas.pressao_kpa) + " / mín. " + (fin(r.pMin_kpa) ? br(r.pMin_kpa, K.casas.pressao_kpa) : "não verif.") + (fin(r.estMax_kpa) ? " / máx. " + br(r.estMax_kpa, K.casas.pressao_kpa) : "") + " kPa - " + r.atende;
  }
  /* a cor do texto que diz se a pressão atende: mais escura que a do 3D, para ler no papel branco */
  var COR_SIT = { verde: "#1f7d45", amarelo: "#b27b00", vermelho: "#c00000" };
  var CAB_PONTOS = ["PONTO", "APARELHO", "SIST.", "COTA (m)", "Q (L/s)", "P DINÂMICA (kPa)", "P ESTÁTICA (kPa)", "P MÍNIMA (kPa)", "ATENDE"];

  /* ------------------------------------------------------------ 1. nós críticos da água fria */
  /* o resultado PARTE o trecho onde outro deriva no meio dele: o mesmo id, uma linha por parte. tr[id] = a última parte; partes[id] = todas, na ordem do resultado */
  function trechoPorId(res) { var m = {}; arr(res && res.sistemas && res.sistemas.agua_fria && res.sistemas.agua_fria.trechos).forEach(function (t) { m[t.id] = t; }); return m; }
  function partesPorId(res) { var m = {}; arr(res && res.sistemas && res.sistemas.agua_fria && res.sistemas.agua_fria.trechos).forEach(function (t) { (m[t.id] = m[t.id] || []).push(t); }); return m; }
  /* a perda de carga acumulada da alimentação até o nó: anda de `para` para `de` (um nó recebe de UM trecho), cada parte entra uma vez só */
  function perdaAteNo(af, no, info) {
    var chega = {}; arr(af.trechos).forEach(function (t) { if (chega[t.para] == null) chega[t.para] = t; });
    var perda = 0, tem = false, n = no, guarda = arr(af.trechos).length + 1;
    while (n != null && chega[n] && guarda-- > 0) { var t = chega[n]; if (fin(t.perda_m)) { perda += t.perda_m; tem = true; } n = t.de; }
    if (info) info.fim = n;   /* V12C: o nó onde a soma parou — se não é o da alimentação, o caminho foi cortado por uma aresta que não é trecho (a bomba) */
    return tem ? perda : null;
  }
  /* o trecho mais acima de uma coluna: o que não recebe de outro trecho da mesma coluna (o sentido do escoamento é o do resultado: de → para) */
  /* (22/12/2026) com DESVIO no meio a coluna tem duas partes "sem pai": a derivação é a mais perto da alimentação pela rede (nº de trechos), não a primeira na ordem dos ids — o modelo pode listar a parte de baixo antes */
  function profundidades(af) {
    var sai = {}, prof = {}, fila = [], ini = af && af.alimentacao && af.alimentacao.no;
    arr(af && af.trechos).forEach(function (t) { (sai[t.de] = sai[t.de] || []).push(t.para); });
    if (ini == null) return prof;
    prof[ini] = 0; fila.push(ini);
    while (fila.length) { var n = fila.shift(); arr(sai[n]).forEach(function (m) { if (prof[m] == null) { prof[m] = prof[n] + 1; fila.push(m); } }); }
    return prof;
  }
  function topoDaColuna(ids, partes, prof) {
    var rows = []; ids.forEach(function (id) { arr(partes[id]).forEach(function (t) { rows.push(t); }); });
    var para = {}; rows.forEach(function (t) { para[t.para] = 1; });
    var cand = rows.filter(function (t) { return !para[t.de]; });
    if (prof && cand.length > 1) { var P = function (t) { return prof[t.de] == null ? Infinity : prof[t.de]; }; cand = cand.slice().sort(function (a, b) { return P(a) - P(b); }); }
    return cand.length ? cand[0] : null;
  }
  function noDeTrecho(t, tipo, rotulo, extra) {
    var o = { tipo: tipo, rotulo: rotulo, trecho: t.id, dn: t.dn, vazao_ls: t.vazao_ls, pDin_kpa: t.pressaoMontante_kpa, perda_m: t.perda_m, famInst: null };
    if (extra) Object.keys(extra).forEach(function (k) { o[k] = extra[k]; });
    return o;
  }
  /* o.colunas: { <id do trecho>: { nome } } (as colunas de AF do desenho, js/hidprumadas.js); o.nomeAp: nome do ponto */
  function nosCriticos(res, o) {
    o = o || {};
    var af = res && res.sistemas && res.sistemas.agua_fria, out = [];
    if (!af) return out;
    var tr = trechoPorId(res), usados = {};
    function poe(n) {
      if (!n || usados[n.tipo + "|" + n.trecho]) return; usados[n.tipo + "|" + n.trecho] = 1;
      /* V12 (sobra da V10): a saída do reservatório e a derivação da 1ª coluna podem ser o MESMO trecho — um rótulo só (o da saída, que entra primeiro) */
      if (n.tipo === "saida_reservatorio" || n.tipo === "entrada" || n.tipo === "derivacao_coluna") {
        if (usados["origem|" + n.trecho]) {
          /* V12C (revisão Opus, achado 9): o nome da coluna que nasce no trecho de saída não se perde — vai junto no rótulo da saída */
          if (n.tipo === "derivacao_coluna") out.forEach(function (x) { if (x.trecho === n.trecho && (x.tipo === "saida_reservatorio" || x.tipo === "entrada") && x.rotulo.indexOf(n.rotulo) < 0) x.rotulo += " / " + n.rotulo; });
          return;
        }
        usados["origem|" + n.trecho] = 1;
      }
      out.push(n);
    }
    /* o ponto mais desfavorável: a pressão é a do PONTO; a vazão e o DN, os do trecho que chega nele; a perda, a soma do caminho crítico */
    var pc = af.pontoCritico;
    if (pc && pc.no && arr(pc.caminho).length) {
      var pt = null; arr(af.pontos).forEach(function (p) { if (p.no === pc.no || (pc.famInst != null && p.famInst === pc.famInst)) pt = p; });
      var ult = null; arr(af.trechos).forEach(function (t) { if (!ult && t.para === pc.no) ult = t; });
      if (!ult) ult = tr[pc.caminho[pc.caminho.length - 1]];
      var fimSoma = {}, perda = perdaAteNo(af, pc.no, fimSoma), tem = perda != null;
      /* V12C (revisão Opus, achado 8): "(até a bomba)" só quando a bomba está NO caminho crítico: a soma parou antes do nó de alimentação (a aresta da bomba não é trecho). Bomba em outro ramal = soma total */
      var parcialBomba = arr(af.bombas).length > 0 && af.alimentacao && af.alimentacao.no != null && fimSoma.fim != null && fimSoma.fim !== af.alimentacao.no;
      if (ult && pt) poe({ tipo: "desfavoravel", rotulo: "PONTO MAIS DESFAVORÁVEL", trecho: ult.id, dn: ult.dn, vazao_ls: ult.vazao_ls, pDin_kpa: pt.pressaoDinamica_kpa, perda_m: tem ? perda : null, acum: true, parcial: parcialBomba, famInst: pt.famInst });   /* V12: com a bomba no caminho a soma para na saída dela (a aresta da bomba não é trecho) → o rótulo avisa */
    }
    /* a saída do reservatório (ou, na rede pública, a entrada da rede): o trecho que parte do nó de alimentação */
    var al = af.alimentacao;
    if (al && al.no != null) {
      var sai = null; arr(af.trechos).forEach(function (t) { if (!sai && t.de === al.no) sai = t; });
      if (sai) poe(noDeTrecho(sai, al.tipo === "reservatorio" ? "saida_reservatorio" : "entrada", al.tipo === "reservatorio" ? "SAÍDA DO RESERVATÓRIO" : "ENTRADA DA REDE"));
    }
    /* cada derivação de coluna: o trecho de topo de cada coluna de AF */
    var porCol = {}, ordem = [];
    Object.keys(o.colunas || {}).forEach(function (id) { var nm = txt(o.colunas[id] && o.colunas[id].nome); if (!nm || !tr[id]) return; if (!porCol[nm]) { porCol[nm] = []; ordem.push(nm); } porCol[nm].push(id); });
    var partes = partesPorId(res), profAF = profundidades(af);
    ordem.sort().forEach(function (nm) { var topo = topoDaColuna(porCol[nm], partes, profAF); if (topo) poe(noDeTrecho(topo, "derivacao_coluna", nm)); });
    return out;
  }
  function textoNo(n) {
    return n.rotulo + "  Q " + br(n.vazao_ls, K.casas.vazao_ls) + " L/s  DN " + txt(n.dn) + "  P " + br(n.pDin_kpa, K.casas.pressao_kpa) + " kPa" +
           (fin(n.perda_m) ? (n.acum ? (n.parcial ? "  perda acum. (até a bomba) " : "  perda acum. ") : "  perda trecho ") + br(n.perda_m, K.casas.perda_m) + " m.c.a" : "");
  }
  /* os rótulos dos nós que ESTÃO na vista. vista: { temTrecho(id), ancoraTrecho(id) → [x,y]|null, ancoraPonto(famInst) → [x,y]|null } */
  function rotulosDosNos(nos, vista) {
    var out = [];
    arr(nos).forEach(function (n) {
      if (!vista.temTrecho(n.trecho)) return;
      var an = (n.famInst != null && vista.ancoraPonto(n.famInst)) || vista.ancoraTrecho(n.trecho);
      if (!an) return;
      out.push({ s: textoNo(n), no: n, anchors: [an] });
    });
    return out;
  }

  /* ------------------------------------------------------------ 2. UHC acumulado por tubo de queda e por trecho */
  function textoUhc(v) { return br(v, K.casas.uhc).replace(/,0+$/, ""); }
  function tubosQueda(res) {
    var es = res && res.sistemas && res.sistemas.esgoto, por = {};
    arr(es && es.trechos).forEach(function (t) { por[t.id] = t; });
    return arr(es && es.tubosQueda).map(function (q, i) {
      var vistos = {}, partes = [];
      arr(q.trechos).forEach(function (id) { if (vistos[id]) return; vistos[id] = 1; uhcPorParte(res, id).forEach(function (p) { partes.push(p.uhc); }); });
      return { nome: "TQ-" + (i + 1), id: q.id, uhc: q.uhc, dn: q.dn, pavimentos: q.pavimentos, ventilacaoPrimaria: !!q.ventilacaoPrimaria, partes: partes,
               trechos: arr(q.trechos).map(function (id) { var t = por[id]; return { id: id, uhc: t ? t.uhc : null, dn: t ? t.dn : null }; }) };
    });
  }
  /* o UHC acumulado de cada PARTE de um trecho do tubo de queda (o resultado parte o trecho a cada chegada de ramal: o mesmo id, `parte` 1 = a de cima) */
  function uhcPorParte(res, id) {
    var es = res && res.sistemas && res.sistemas.esgoto, ps = [];
    arr(es && es.trechos).forEach(function (t) { if (t.id === id && fin(t.uhc)) ps.push({ parte: fin(t.parte) ? t.parte : ps.length + 1, uhc: t.uhc, dn: t.dn }); });
    return ps.sort(function (p, q) { return p.parte - q.parte; });
  }
  function textoTQ(q) {
    var ps = arr(q.partes).filter(function (v) { return v > 0; }).map(textoUhc).join(", ");
    return "UHC acum. por trecho " + (ps ? ps + " " : "") + "(total " + textoUhc(q.uhc) + ")  DN " + txt(q.dn) + (fin(q.pavimentos) ? "  " + q.pavimentos + " pav." : "");
  }

  /* ------------------------------------------------------------ 3. balão = item do quadro de materiais */
  /* lq: as linhas do quadro (js/hidpranchas.js linhasQuadro: agrupadas por sistema|descrição|unidade, já na ordem do quadro). Devolve
     { porId: { <id da conexão ou peça>: nº do item }, itens: n, semItem: [ids] }. O nº do item é a posição 1-based da linha no quadro. */
  function numeracaoConexoes(o) {
    var B = o.B, PC = o.PC, est = o.est, lq = arr(o.lq), res = { porId: {}, itens: lq.length, semItem: [] };
    if (!B || !PC || !est) return res;
    var pos = {}; lq.forEach(function (l, i) { if (!l.grupo) pos[txt(l.sistema) + "|" + txt(l.descricao) + "|" + txt(l.unidade)] = i + 1; });
    var q = B.qto(est, o.aval);
    function numero(chaveGrupo, g) {
      var q1 = {}; q1[chaveGrupo] = [g];
      var L = []; try { L = PC.listaMaterial(q1, arr(est.familias)); } catch (e) { L = []; }
      var l = null; L.forEach(function (x) { if (!l && (x.classe === "conexao" || x.classe === "peca")) l = x; });
      return l ? pos[txt(l.sistema) + "|" + txt(l.descricao) + "|" + (txt(l.unidade) || "un")] : null;
    }
    ["conexoes", "pecas"].forEach(function (k) {
      arr(q[k]).forEach(function (g) {
        var n = numero(k, g);
        arr(g.ids).forEach(function (id) { if (n) res.porId[id] = n; else res.semItem.push(id); });
      });
    });
    return res;
  }

  /* ------------------------------------------------------------ 5. rede externa de esgoto */
  function horiz(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  /* estado: o estado do modelo (hidRedes + instalacoes); ix: HidIsometrico.indicesResultado(res). Devolve null sem linha da rede. */
  function redeExterna(estado, ix) {
    var linhas = arr(estado && estado.hidRedes), ins = (estado && estado.instalacoes) || {}, trs = arr(ins.trechos), pcs = arr(ins.pecas), out = [];
    linhas.forEach(function (L) {
      var pref = txt(L.id) + "-", re = new RegExp("^" + pref.replace(/[^A-Za-z0-9_-]/g, "\\$&") + "(c(\\d+)|saida)$");
      var col = trs.filter(function (t) { return t.sistema === "esgoto" && re.test(txt(t.id)); }).sort(function (a, b) {
        function ord(t) { var m = re.exec(txt(t.id)); return m[2] ? +m[2] : Infinity; }
        return ord(a) - ord(b);
      });
      if (!col.length) return;
      var cis = pcs.filter(function (p) { return p.peca === "caixa_inspecao" && txt(p.id).indexOf(pref) === 0; });
      var s = 0, vert = [{ x: col[0].p1.x, z: col[0].p1.z, y: col[0].p1.y, s: 0 }], trechos = [];
      col.forEach(function (t) {
        var Lh = horiz(t.p1, t.p2), inf = (ix && ix.esgoto && ix.esgoto[t.id]) || {}, s0 = s;
        s += Lh; vert.push({ x: t.p2.x, z: t.p2.z, y: t.p2.y, s: s });
        var dc = inf.declividade_pct, dm = inf.declividadeMin_pct, sit = (!fin(dc) || !fin(dm)) ? "pendente" : (dc < dm ? "abaixo" : "ok");   /* não informada ou sem mínimo = PENDENTE; zero/negativa (contrapendente) é abaixo do mínimo, nunca aprovada */
        trechos.push({ id: t.id, sit: sit, dn: inf.dn != null ? inf.dn : t.dn, decl_pct: dc, declMin_pct: dm, comp_m: Lh, yMont: t.p1.y, yJus: t.p2.y, s0: s0, s1: s,
                       saida: /-saida$/.test(txt(t.id)), p1: { x: t.p1.x, z: t.p1.z }, p2: { x: t.p2.x, z: t.p2.z } });
      });
      var caixas = cis.map(function (p) {
        var v = null, dm = Infinity; vert.forEach(function (q) { var d = horiz(q, p); if (d < dm) { dm = d; v = q; } });
        var tampa = p.y, prof = fin(p.prof) ? p.prof : null;
        return { id: p.id, nome: txt(p.nome) || txt(p.id), x: p.x, z: p.z, s: v ? v.s : 0, tampa: tampa, prof: prof, fundo: prof == null ? null : tampa - prof };
      }).sort(function (a, b) { return a.s - b.s; });
      var ultimo = col[col.length - 1], ponta = { x: ultimo.p2.x, z: ultimo.p2.z, y: ultimo.p2.y, s: s };
      out.push({ id: L.id, nome: txt(L.nome), cotaTerreno: L.cotaTerreno, caixas: caixas, trechos: trechos, vertices: vert, comprimento_m: s, ligacao: { x: ponta.x, z: ponta.z, y: ponta.y, s: s, livre: ultimo.continua === "p2", dn: fin(ultimo.dn) ? ultimo.dn : null, cotaPublica: fin(L.cotaRedePublica) ? L.cotaRedePublica : null } });
    });
    return out.length ? out : null;
  }

  /* hid:geometria-inicio - desenho das folhas (mm de papel, espaçamentos, casas decimais): nenhum valor de norma ou de cálculo; os números das tabelas vêm do resultado do Dimensionar */
  /* ------------------------------------------------------------ desenho: tabela */
  function largurasColunas(cab, linhas, api) {
    var pad = K.padF, h = api.h, w = [];
    cab.forEach(function (t, i) { w[i] = api.larg(t, h) + 2 * pad; });
    linhas.forEach(function (l) { l.forEach(function (c, i) { w[i] = Math.max(w[i], api.larg(txt(c), h) + 2 * pad); }); });
    return w;
  }
  /* a tabela no padrão da referência (cabeçalho branco em negrito, linhas finas, sem zebra): devolve o y de baixo. api: { larg(s,h), h (letra) } */
  function tabela(D, x, y, cab, linhas, api, opt) {
    opt = opt || {};
    var h = api.h, pad = K.padF, rowH = h * K.linhaF, w = largurasColunas(cab, linhas, api);
    var tot = w.reduce(function (a, b) { return a + b; }, 0), xs = [x];
    w.forEach(function (wi) { xs.push(xs[xs.length - 1] + wi); });
    D.fundo(x, y, tot, rowH, K.corCab);
    cab.forEach(function (t, i) { D.texto(xs[i] + pad, y + rowH / 2 + h * 0.36, t, h, { peso: 0.2, attr: ' data-analista="cab"' }); });
    var yIni = y; D.linha(x, y, x + tot, y, "HID-TABELA");
    y += rowH; D.linha(x, y, x + tot, y, "HID-TABELA");
    linhas.forEach(function (l, r) {
      if (r % 2) D.fundo(x, y, tot, rowH, K.corZebra);
      l.forEach(function (c, i) {
        var neg = opt.vermelho && opt.vermelho(l, i);
        D.texto(opt.dir && opt.dir(i) ? xs[i + 1] - pad : xs[i] + pad, y + rowH / 2 + h * 0.36, txt(c), h, { al: opt.dir && opt.dir(i) ? "D" : "E", cor: neg ? K.vermelho : undefined, attr: ' data-analista="cel"' });
      });
      y += rowH; D.linha(x, y, x + tot, y, "HID-COTA");
    });
    D.linha(x, y, x + tot, y, "HID-TABELA"); xs.forEach(function (xc) { D.linha(xc, yIni, xc, y, "HID-TABELA"); });
    return { y: y, w: tot, xs: xs };
  }
  /* quantas linhas de dados cabem numa folha (para paginar): a altura útil menos o título e o cabeçalho */
  function linhasPorFolha(area, titulo, h) { var rowH = h * K.linhaF; return Math.max(1, Math.floor((area.h - titulo - 2 * rowH) / rowH)); }
  function paginarPontos(linhas, area, titulo) {
    var por = linhasPorFolha(area, titulo, K.letra), pg = [];
    for (var i = 0; i < linhas.length; i += por) pg.push(linhas.slice(i, i + por));
    return pg;
  }
  /* ⚠ 25/12/2026: o quadro de pressões de uma casa ocupava uma folha A1 sozinho (um quarto usado). Ele desce para o vão da última folha do quadro de materiais quando CABE INTEIRO,
     em uma coluna ou em duas lado a lado; não cabendo, segue na folha dele (nunca encolhe a letra nem corta ponto). */
  /* em duas colunas os títulos das pressões abreviam (a unidade já está no subtítulo): por extenso, as duas tabelas passavam 1 cm da folha */
  function cabPontos(nc) { return nc > 1 ? CAB_PONTOS.map(function (t) { return t.replace("P DINÂMICA (kPa)", "P DIN.").replace("P ESTÁTICA (kPa)", "P EST.").replace("P MÍNIMA (kPa)", "P MÍN."); }) : CAB_PONTOS; }
  function altPontos(n) { return (n + 1) * K.letra * K.linhaF + K.letra * 4; }   // hid:ok nota de até duas linhas
  function encaixePontos(linhas, w, h, titulo, api) {
    var rows = arr(linhas).map(celulasPonto), nc;
    for (nc = 1; nc <= 2; nc++) {
      var wT = largurasColunas(cabPontos(nc), rows, { larg: api.larg, h: K.letra }).reduce(function (a, b) { return a + b; }, 0);
      var por = Math.ceil(rows.length / nc), hh = titulo + altPontos(por);
      if (nc * wT + (nc - 1) * K.letra * 4 + 8 <= w && hh <= h) return { cols: nc, por: por, h: hh };   // hid:ok margem lateral da folha (mm de papel)
    }
    return null;
  }
  /* a folha (ou o bloco) do quadro de pressões: c.linhasPontos (já paginadas), c.titulo, c.colunasPontos; api: { larg, AP (tituloVista), titulo (mm), h } */
  function folhaPontos(c, api) {
    var D = c.D, a = c.geo.area, rows = arr(c.linhasPontos).map(celulasPonto), nc = c.colunasPontos || 1, por = Math.ceil(rows.length / nc), x = a.x + 4, yFim = 0, k;
    c.AP.tituloVista(D, a.x + 4, a.y + 2, c.titulo, "Valores do resultado do Dimensionar - pressões em kPa; vazão em L/s" + (nc > 1 ? " (DIN. = dinâmica, EST. = estática, MÍN. = mínima)" : ""));
    var neg = function (l, i) { return i === 8 && l[8] !== "SIM"; };
    for (k = 0; k < nc; k++) {
      var t = tabela(D, x, a.y + api.titulo, cabPontos(nc), rows.slice(k * por, (k + 1) * por), { larg: api.larg, h: K.letra }, { vermelho: neg, dir: function (i) { return i >= 3 && i <= 7; } });
      x += t.w + K.letra * 4; yFim = Math.max(yFim, t.y);
    }
    var ve = c.estaticaMax, lim = ve && fin(ve.limite) ? "; P estática ≤ " + br(ve.limite, K.casas.pressao_kpa) + " kPa" + (ve.item ? " (" + ve.norma + ", " + ve.item + ")" : "") : "";
    /* a nota quebra na largura do quadro: numa linha só ela passava da tabela e impedia a folha de ampliar a letra */
    var nota = "ATENDE = P dinâmica ≥ P mínima da peça" + lim + ", como no resultado do Dimensionar; PENDENTE = não verificado, nunca aprovado.", hN = K.letra * 0.9, wN = Math.max(x - K.letra * 4 - a.x - 4, a.w / 2);
    arr(api.quebrar ? api.quebrar(nota, hN, wN) : [nota]).forEach(function (ln, iN) { D.texto(a.x + 4, yFim + K.letra * 1.6 + iN * hN * 1.5, ln, hN, { attr: ' data-analista="nota"' }); });
    return { escala: "SEM ESCALA" };
  }

  /* ------------------------------------------------------------ desenho: rede externa (planta + perfil + quadros) */
  var CAB_CAIXAS = ["CAIXA", "DIST. (m)", "COTA TAMPA (m)", "PROF. (m)", "COTA FUNDO (m)"];
  var CAB_TRECHOS = ["TRECHO", "DN", "i (%)", "i min (%)", "L (m)", "COTA MONT. EIXO (m)", "COTA JUS. EIXO (m)"];
  function linhasCaixas(R, numerado) { return R.caixas.map(function (cx, i) { return [numerado ? (i + 1) + " - " + cx.nome : cx.nome, br(cx.s + (R.sIni || 0), K.casas.comp_m), br(cx.tampa, K.casas.cota_m), br(cx.prof, K.casas.cota_m), fin(cx.fundo) ? br(cx.fundo, K.casas.cota_m) : "a definir"]; }); }
  function linhasTrechos(R) {
    return R.trechos.map(function (t) {
      var l = [txt(t.nome) || t.id.replace(/^.*-/, "").replace(/^saida$/, "saída"), txt(t.dn), fin(t.decl_pct) ? br(t.decl_pct, K.casas.decl_pct) : "PENDENTE", fin(t.declMin_pct) ? br(t.declMin_pct, K.casas.decl_pct) : "PENDENTE", br(t.comp_m, K.casas.comp_m), br(t.yMont, K.casas.cota_m), br(t.yJus, K.casas.cota_m)];
      l.sit = t.sit; return l;
    });
  }
  function vermelhoTrecho(l, i) { return (i === 2 || i === 3) && (l.sit === "abaixo" || l.sit === "pendente"); }
  /* os níveis (degraus) dos nomes das caixas sob o perfil: nenhum texto cobre o vizinho; quantos níveis forem precisos (o quadro desce junto) */
  function niveisNomes(R, kH, xPf, larg, numerado) {
    var ocup = [], out = [], P = K.plano;
    R.caixas.forEach(function (cx, i) {
      var rot = numerado ? String(i + 1) : cx.nome, w = larg(rot, K.letra), xx = xPf + cx.s * kH, nivel = 0, ok = false;
      while (!ok) {
        ok = true; for (var j = 0; j < ocup.length; j++) if (ocup[j].nivel === nivel && xx - w / 2 < ocup[j].x1 + P.folgaRot && xx + w / 2 > ocup[j].x0 - P.folgaRot) { ok = false; break; }
        if (!ok) nivel++;
      }
      ocup.push({ nivel: nivel, x0: xx - w / 2, x1: xx + w / 2 }); out.push({ cx: cx, x: xx, nivel: nivel, rot: rot });
    });
    /* V12 (sobra da V10): passou do teto de degraus (K.plano.niveis) → os nomes viram NÚMEROS no perfil e a lista numerada vai no quadro de caixas (nada sai da folha) */
    if (!numerado && out.some(function (q) { return q.nivel >= P.niveis; })) { var n2 = niveisNomes(R, kH, xPf, larg, true); n2.numerado = true; return n2; }
    return out;
  }
  /* o desenho da folha em números: onde começa o quadro, quantas linhas cabem, se os dois quadros cabem lado a lado */
  function layoutRede(R, a, tit, api) {
    var P = K.plano, h = K.letra, yTop = a.y + tit, hTot = a.h - tit, hPlano = hTot * P.fracAlt, hPerfil = hTot * P.fracPerfil, mg = P.margem, wA = a.w - 2 * mg;
    var kH = (wA * 0.7) / Math.max(R.comprimento_m, 1e-6), yP1 = yTop + hPlano + hPerfil - mg, yTx = yP1 + h * 0.2;
    var nv = niveisNomes(R, kH, a.x + mg, api.larg), nMax = 0; nv.forEach(function (q) { if (q.nivel > nMax) nMax = q.nivel; });
    var nota = linhasNota(R, a, api), hNota = nota.length * h * K.nota.k * K.nota.linha + h * K.nota.folga;
    var yQ = Math.max(yTop + hPlano + hPerfil + h * 0.4, yTx + nMax * h * 1.3 + h * 1.8), rowH = h * K.linhaF, yFim = a.y + a.h - hNota;
    var wC = largurasColunas(CAB_CAIXAS, linhasCaixas(R, nv.numerado), api).reduce(function (x, y) { return x + y; }, 0), wT = largurasColunas(CAB_TRECHOS, linhasTrechos(R), api).reduce(function (x, y) { return x + y; }, 0);
    var empilha = wC + wT + h * 3 > a.w - 8;
    /* ⚠ 27/12/2026 (A3 de um banheiro: a folha 1 com a planta, o perfil e metade em branco, e a folha 2 só com duas tabelas de três linhas): os quadros que não cabem lado a lado saem UM EMBAIXO DO OUTRO
       já nesta folha; só as linhas que passam da área seguem na continuação */
    var cap1 = empilha ? Math.max(0, Math.floor((yFim - yQ - h * 1.2) / (2 * rowH)) - 1) : Math.max(0, Math.floor((yFim - yQ) / rowH) - 1);
    var capC = Math.max(1, Math.floor((a.h - tit - hNota - h * 1.2) / rowH) - (empilha ? 3 : 1));
    return { nota: nota, yNota: yFim + h * K.nota.folga, P: P, h: h, yTop: yTop, hPlano: hPlano, hPerfil: hPerfil, mg: mg, wA: wA, kH: kH, yP1: yP1, yTx: yTx, niveis: nv, numerado: !!nv.numerado, yQ: yQ, rowH: rowH, empilha: empilha, cap1: cap1, capC: empilha ? Math.max(1, Math.floor(capC / 2)) : capC, wC: wC, wT: wT };
  }
  /* as páginas da rede externa: a 1ª leva planta, perfil e as primeiras linhas dos quadros; as seguintes só os quadros. Cada página: { k, n, ini, fim } */
  function paginarRede(R, a, tit, api) {
    var L = layoutRede(R, a, tit, api), tot = Math.max(R.caixas.length, R.trechos.length), pg = [], ini = 0, fim = Math.min(tot, L.cap1);
    pg.push({ k: 0, ini: 0, fim: fim }); ini = fim;
    while (ini < tot) { fim = Math.min(tot, ini + L.capC); pg.push({ k: pg.length, ini: ini, fim: fim }); ini = fim; }
    pg.forEach(function (q) { q.n = pg.length; });
    return pg;
  }
  /* a premissa da ligação e o recobrimento em linhas que cabem na folha. ⚠ 27/12/2026: era UMA linha de 600 mm, que atravessava o carimbo e saía da moldura */
  function linhasNota(R, a, api) {
    return (R.manual ? (R.proposta ? [NOTA_PROPOSTA, NOTA_RECOBRIMENTO] : R.sistema === "esgoto" || R.sistema === "pluvial" ? [NOTA_RECOBRIMENTO] : []) : [notaLigacao(R), NOTA_RECOBRIMENTO]).reduce(function (o, t) { return o.concat(api.quebrar ? api.quebrar(t, K.letra * K.nota.k, a.w - 8) : [t]); }, []);
  }
  function escreverNota(D, a, L) { L.nota.forEach(function (ln, i) { D.texto(a.x + 4, L.yNota + (i + 1) * K.letra * K.nota.k * K.nota.linha - K.letra * K.nota.k * (K.nota.linha - 1), ln, K.letra * K.nota.k, { attr: ' data-analista="nota"' }); }); }   /* ⚠ preto: vermelho na prancha quer dizer "não atende" (pedido 234); premissa e recobrimento são nota, não reprovação */
  function quadrosRede(D, c, api, L, x, y, pg, a) {
    var h = K.letra, lC = linhasCaixas(c.redeExt, L.numerado).slice(pg.ini, pg.fim), lT = linhasTrechos(c.redeExt).slice(pg.ini, pg.fim), ap = { larg: api.larg, h: h };
    if (!R0(c).caixas.length) { if (lT.length) tabela(D, x, y, CAB_TRECHOS, lT, ap, { dir: function (i) { return i > 0; }, vermelho: vermelhoTrecho }); return; }   /* perfil riscado sem caixa no caminho: só o quadro dos trechos */
    var tC = lC.length ? tabela(D, x, y, CAB_CAIXAS, lC, ap, { dir: function (i) { return i > 0; } }) : { y: y, w: 0 };
    if (L.empilha) { if (lT.length) tabela(D, x, tC.y + h * 1.2, CAB_TRECHOS, lT, ap, { dir: function (i) { return i > 0; }, vermelho: vermelhoTrecho }); }
    else if (lT.length) tabela(D, x + tC.w + h * 3, y, CAB_TRECHOS, lT, ap, { dir: function (i) { return i > 0; }, vermelho: vermelhoTrecho });
    void a;
  }
  /* PREMISSA DA COTA DA REDE PÚBLICA (21/12/2026): escrita na folha, com o número que o modelo dá. Sem a cota informada (op hidRede
     cotaRedePublica), a premissa é a que o projeto adota: a rede recebe o ramal predial ABAIXO da geratriz inferior da espera da saída
     — nunca uma cota inventada; o ponto e a cota reais ficam a confirmar com a concessionária. Informada e ACIMA da espera: aviso. */
  /* ligacao.y = p2.y do último trecho = cota do EIXO do tubo (convenção do BimInst: p1/p2 são o eixo); a geratriz inferior = eixo − DN/2
     (o mesmo critério do teste da rede, fundo da caixa ≤ geratriz — tools/test-hid-rede-barrilete.js [4]) */
  function notaLigacao(R) {
    var lg = (R && R.ligacao) || {}, g = fin(lg.y) && fin(lg.dn) ? lg.y - lg.dn / 2000 : null, f = function (v) { return br(v, 2); };
    if (g == null) return "Cota e ponto da rede pública: não constam do modelo - confirmar com a concessionária antes da execução.";
    if (fin(lg.cotaPublica)) {
      if (lg.cotaPublica > g - 1e-4) return "ATENÇÃO: rede pública informada na cota " + f(lg.cotaPublica) + " m, acima da geratriz inferior da saída (" + f(g) + " m) - o ramal predial não escoa por gravidade; rever com a concessionária.";
      return "Premissa: rede pública com geratriz inferior na cota " + f(lg.cotaPublica) + " m (informada); saída do coletor com geratriz inferior em " + f(g) + " m. Confirmar com a concessionária antes da execução.";
    }
    return "Premissa adotada: a rede pública recebe o ramal predial abaixo da cota " + f(g) + " m (geratriz inferior da saída do coletor), descontada a declividade do ramal até ela. Cota e ponto reais não constam do modelo - confirmar com a concessionária antes da execução.";
  }
  /* RECOBRIMENTO DO COLETOR ENTERRADO (23/12/2026): os valores são da Tabela B.4 da NBR 17015:2023 (esgoto e drenagem), que vale para a vala no passeio e na via.
     Dentro do lote a NBR 8160 não dá número: a nota diz isso, em vez de estender a tabela da rua para o quintal. */
  var NOTA_PROPOSTA = "PROPOSTA: não há tubo do projeto neste caminho. DN, caimento e profundidade são os escolhidos no perfil; nada foi lançado no modelo nem no quadro de materiais.";
  var NOTA_RECOBRIMENTO = "Recobrimento mínimo do tubo enterrado (NBR 17015:2023, Tabela B.4): 0,80 m sob passeio; 1,00 m sob via pavimentada; 1,20 m sob via de terra. Dentro do lote a NBR 8160 não fixa valor: seguir o fabricante do tubo.";
  /* A REDE EXTERNA COM AS PEÇAS DO MODELO (28/12/2026, pedido 226 do Rogério sobre a qualidade das pranchas): planta em escala com o tubo no diâmetro dele e a caixa real, e o perfil na escala
     de verdade (sem exagero vertical) com a caixa cortada no terreno. Devolve null — e a folha sai em linha, como antes — na rede comprida, em que a caixa ficaria menor que uma letra */
  /* PERFIL RISCADO PELO USUÁRIO (js/hidperfil.js, 28/12/2026): a mesma folha, sem a ligação na rede pública (que só existe na linha da rede do projeto) */
  function R0(c) { return c.redeExt; }
  function alturasSemCaixa(R) { return R.trechos.map(function (t) { return Math.max(0, num0(R.terreno) - Math.min(t.yMont, t.yJus) + t.dn / 2000); }); }
  function num0(v) { return fin(v) ? v : 0; }
  function estacasDoPerfil(R) { var v = R.caixas.map(function (q) { return q.s; }).concat(R.trechos.reduce(function (o, t) { return o.concat([t.s0, t.s1]); }, [])).sort(function (p, q) { return p - q; }), o = []; v.forEach(function (s) { if (!o.length || s - o[o.length - 1] > 0.05) o.push(s); }); return o; }
  function redeExternaReal(c, api, L, a, pg) {
    var DR = api.detReal, R = c.redeExt, D = c.D, h = K.letra, X = DR && DR.REX, i, eP = null, eV = null, pl = null, pf = null; if (!X || !api.ferr || !fin(R.comprimento_m) || !(R.caixas.length || R.manual) || R.caixas.some(function (q) { return !fin(q.fundo); })) return null;
    if (pg.n > 1 || L.numerado) return null;
    var H = api.ferr(c), xs = [], zs = []; R.vertices.forEach(function (v) { xs.push(v.x); zs.push(v.z); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), z0 = Math.min.apply(null, zs), z1 = Math.max.apply(null, zs), mR = 30;   // hid:ok mm de papel para os nomes em volta
    var ctx = DR.paredesDaRede(c, R, H); if (ctx.b) { x0 = Math.min(x0, ctx.b[0]); z0 = Math.min(z0, ctx.b[1]); x1 = Math.max(x1, ctx.b[2]); z1 = Math.max(z1, ctx.b[3]); }
    var fundo = Math.max.apply(null, R.caixas.map(function (q) { return q.tampa - q.fundo; }).concat(R.manual ? alturasSemCaixa(R) : []));
    for (i = 0; i < X.perfil.length && !eV; i++) if ((R.manual || X.perfil[i] <= X.redePerfil) && (R.comprimento_m + 1.1) * 1000 / X.perfil[i] <= a.w - 34) eV = X.perfil[i];   // hid:ok beira do terreno e coluna dos níveis
    if (!eV) return null;
    var hQ = L.yNota - h * K.nota.folga - L.yQ, nQ = (Math.max(R.caixas.length, R.trechos.length) + 1) * L.rowH, sobra = hQ - nQ * (L.empilha ? 2 : 1) - 6;
    var wLado = Math.max(R.caixas.length ? L.wC : 0, L.wT), yFim = L.yNota - h * K.nota.folga;   /* quadros um embaixo do outro, ao lado da planta */
    function arranjo(ev, listaP, lado) {   /* o perfil na escala ev e a maior planta que cabe em cima dele; null = a planta não cabe */
      var kv = 1000 / ev, hPf = 14 + 13 + (fundo + 0.25) * kv + 30, yQ = lado ? a.y + 15 : L.yQ, yPf = (lado ? yFim : yQ) - hPf, hPl = yPf - (a.y + 15), livre = a.w - 2 * mR - 20 - (lado ? wLado + h * 3 : 0), j;   // hid:ok título, cotas de cima, terreno e cotas de baixo
      if (!lado && sobra > 0) { yQ += sobra; yPf += sobra; hPl += sobra; }   /* os quadros descem para o pé da folha e o desenho ganha a altura */
      for (j = 0; j < listaP.length; j++) if ((R.manual || listaP[j] <= X.redePlanta) && (x1 - x0) * 1000 / listaP[j] <= livre && (z1 - z0) * 1000 / listaP[j] + 2 * mR <= hPl) return { eV: ev, eP: listaP[j], kv: kv, yQ: yQ, yPf: yPf, hPl: hPl, lado: !!lado };
      return null;
    }
    var g = arranjo(eV, X.escalas); if (!g) return null;
    /* folha com sobra (um banheiro só em A0): o par planta + perfil sobe para as escalas normais maiores, nunca abaixo do que já cabia */
    if (api.enche) {
      /* a rede de um banheiro só em A0: entre 1:10 (metade da folha em branco) e 1:5 (não cabe) entra o 1:7,5 */
      var lista = api.enche.escalas.concat(K.redeEntre).filter(function (e) { return e < X.escalas[0]; }).sort(function (p, q) { return p - q; });
      var listaP = lista.concat(X.escalas), listaV = lista.filter(function (e) { return e < X.perfil[0]; }).concat(X.perfil);
      var area = function (q) { return (x1 - x0) * (z1 - z0) / (q.eP * q.eP) + R.comprimento_m * (fundo + 0.25) / (q.eV * q.eV); };   // hid:ok terreno acima da caixa
      listaV.forEach(function (ev) {
        if (ev > g.eV || (R.comprimento_m + 1.1) * 1000 / ev > a.w - 34) return;   // hid:ok beira do terreno e coluna dos níveis
        [false, true].forEach(function (lado) { var n = arranjo(ev, listaP, lado); if (n && n.eP <= g.eP && area(n) > area(g)) g = n; });   /* com os quadros ao lado, o desenho ganha a altura deles */
      });
    }
    eV = g.eV; eP = g.eP;
    var kv = g.kv, yQ = g.yQ, yPf = g.yPf, hPl = g.hPl, kp = 1000 / eP;
    try { pl = DR.plantaRede(c, R, H, kp, ctx); pf = DR.perfilRede(c, R, H, kv); } catch (e) { pl = pf = null; } if (!pl || !pf) return null;
    /* ---- planta */
    var escTxt = function (e) { return String(e).replace(".", ","); };
    c.AP.tituloVista(D, a.x + 4, a.y + 2, R.manual ? "PLANTA DO CAMINHO - " + txt(R.nome).toUpperCase() : "PLANTA DA REDE EXTERNA DE ESGOTO", "1 : " + escTxt(eP));
    var oX = a.x + (api.enche ? mR : (a.w - (x1 - x0) * kp) / 2) - x0 * kp, xQ = g.lado ? oX + x1 * kp + mR + h * 3 : a.x + 4, oY = a.y + 15 + (hPl - (z1 - z0) * kp) / 2 - z0 * kp; pl.desenhar(D, oX, oY);
    var its = [], vx = oX + pl.J.u0 * kp, vy = oY + pl.J.v0 * kp;
    R.trechos.forEach(function (t) {
      var A = [oX + t.p1.x * kp, oY + t.p1.z * kp], B = [oX + t.p2.x * kp, oY + t.p2.z * kp], dx = B[0] - A[0], dy = B[1] - A[1], Lg = Math.sqrt(dx * dx + dy * dy) || 1;
      if (Lg > 26 && t.dn * kp / 1000 >= 1.8) DR.setaTubo(D, A[0] + dx * 0.64, A[1] + dy * 0.64, dx / Lg, dy / Lg, 9);   // hid:ok mm de papel
      var iT = t.sit === "abaixo" ? "i " + br(t.decl_pct, K.casas.decl_pct) + " % (mín. " + br(t.declMin_pct, K.casas.decl_pct) + " %: corrigir)" : t.sit === "pendente" ? "i PENDENTE" : "i = " + br(t.decl_pct, 1) + " %";
      if (t.sit !== "ok") c.avisos.push((R.manual ? "Perfil " : "Rede externa ") + (txt(R.nome) || txt(R.id)) + ", trecho " + (txt(t.nome) || t.id.replace(/^.*-/, "")) + (t.sit === "abaixo" ? ": declividade de " + br(t.decl_pct, K.casas.decl_pct) + " % abaixo do mínimo de " + br(t.declMin_pct, K.casas.decl_pct) + " % do resultado - corrigir o desnível." : ": declividade não verificada (nula ou sem mínimo no resultado) - PENDENTE."));
      its.push({ p: [A[0] + dx * 0.42, A[1] + dy * 0.42], linhas: ["DN " + txt(t.dn) + "  " + iT, "L = " + br(t.comp_m, K.casas.comp_m) + " m"], rMin: 5, cor: t.sit === "ok" ? undefined : K.vermelho });
    });
    R.caixas.forEach(function (q) { its.push({ p: [oX + q.x * kp, oY + q.z * kp], linhas: [q.nome, "tampa " + br(q.tampa, K.casas.cota_m), "fundo " + br(q.fundo, K.casas.cota_m)], rMin: 7 }); });
    if (!R.manual) its.push({ p: [oX + R.ligacao.x * kp, oY + R.ligacao.z * kp], linhas: ["LIGAÇÃO NA REDE DA", "CONCESSIONÁRIA"], rMin: 6 });
    ramaisDaCasa(D, c, R, oX, oY, kp, its);
    var falta = DR.rotula(D, its, { h: h, larg: api.larg, v: pl.v, x: vx, y: vy, area: [a.x + 3, a.y + 15, g.lado ? xQ - 3 : a.x + a.w - 3, a.y + 15 + hPl], obst: ctx.paredes.map(function (w) { var X1 = w.pts.map(function (p) { return oX + p[0] * kp; }), Z1 = w.pts.map(function (p) { return oY + p[1] * kp; }); return [Math.min.apply(null, X1), Math.min.apply(null, Z1), Math.max.apply(null, X1), Math.max.apply(null, Z1)]; }), rMax: 44, pDuas: 0 });
    if (falta.length) c.avisos.push("Planta da rede externa: sem lugar para " + falta.map(function (f) { return f.linhas[0]; }).join(", ") + ".");
    /* ---- perfil */
    c.AP.tituloVista(D, a.x + 4, yPf, "PERFIL LONGITUDINAL" + (R.proposta ? " - PROPOSTA" : ""), "1 : " + escTxt(eV) + " (horizontal e vertical)");
    var xP = a.x + (api.enche ? 4 : Math.max(4, (a.w - 34 - pf.w) / 2)), yT = yPf + 14 + 13, xm = function (s) { return xP + (s - pf.u0) * kv; }, ym = function (y) { return yT + (pf.yT - y) * kv; }, yB = yT + pf.h;   // hid:ok mm de papel
    pf.desenhar(D, xP, yT);
    R.caixas.forEach(function (q) { D.texto(xm(q.s), ym(q.tampa) - 2.4 - h * 1.35, q.nome, h * 1.1, { al: "C", peso: 0.2, attr: ' data-analista="perfil"' }); D.texto(xm(q.s), ym(q.tampa) - 2, "prof. " + br(q.tampa - q.fundo, K.casas.cota_m) + " m", h, { al: "C", attr: ' data-analista="perfil"' }); });
    R.trechos.forEach(function (t) {
      var x = (xm(t.s0) + xm(t.s1)) / 2, larg = (t.s1 - t.s0) * kv, s = "DN " + txt(t.dn) + "  i = " + (fin(t.decl_pct) ? br(t.decl_pct, 1) + " %" : "PENDENTE");
      if (api.larg(s, h) + 1.6 < larg) D.texto(x, yB + 6 + h * 1.35, s, h, { al: "C", cor: t.sit === "ok" ? undefined : K.vermelho, attr: ' data-analista="perfil"' });   /* embaixo da cota do trecho: no meio do terreno ela apagava a linha do piso nas escalas pequenas */
      if (larg > 26) DR.setaTubo(D, x, ym((t.yMont + t.yJus) / 2), 1, 0, 9);
    });
    if (!R.manual) D.texto(xP + pf.w + 2, ym(R.ligacao.y) + 0.9, "para a rede pública", h, { attr: ' data-analista="perfil"' });
    /* cotas: distância entre os eixos das caixas */
    var ss = R.caixas.map(function (q) { return q.s; }); if (R.manual) ss = estacasDoPerfil(R); else if (R.ligacao.s - ss[ss.length - 1] > 0.05) ss.push(R.ligacao.s);   // hid:ok m
    var ts = []; for (i = 1; i < ss.length; i++) ts.push(br(ss[i] - ss[i - 1], K.casas.comp_m)); if (ts.length) DR.cotasH(D, ss.map(xm), yB + 6, ts, h, yB + 0.8);
    var Lq = L; if (g.lado) { Lq = {}; for (var kl in L) Lq[kl] = L[kl]; Lq.empilha = true; }
    quadrosRede(D, c, api, Lq, xQ, yQ, pg, a); escreverNota(D, a, L);
    return { escala: "1:" + escTxt(eP) + (eP === eV ? "" : " / 1:" + escTxt(eV)) };
  }
  /* ⚠ OS RAMAIS DA CASA COM DN, A CAIXA SIFONADA E O RALO (28/12/2026, o Rogério no HID-05: "DN nos tubos internos; falta desenhar a caixa sifonada e o ralo").
     A planta mostrava os ramais até um ponto vazio, sem diâmetro: quem assenta a rede externa não via de onde cada tubo vem. */
  function ramaisDaCasa(D, c, R, oX, oY, kp, its) {
    var rede = c.redeTotal || c.rede || {}, externos = {}, postos = [], KR = K.ramal;
    R.trechos.forEach(function (t) { externos[t.id] = 1; });
    arr(rede.trechos).forEach(function (t) {
      if (t.sistema !== "esgoto" || externos[t.id] || t.vertical) return;
      var A = [oX + t.p1.x * kp, oY + t.p1.z * kp], B = [oX + t.p2.x * kp, oY + t.p2.z * kp], dn = txt(t.dn), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      if (!dn || Math.sqrt(Math.pow(B[0] - A[0], 2) + Math.pow(B[1] - A[1], 2)) < KR.minPapel) return;
      if (postos.some(function (q) { return q.dn === dn && Math.sqrt(Math.pow(q.p[0] - m[0], 2) + Math.pow(q.p[1] - m[1], 2)) < KR.repete; })) return;
      postos.push({ dn: dn, p: m }); its.push({ p: m, linhas: ["DN " + dn], rMin: 4 });
    });
    arr(rede.pecas).forEach(function (q) {
      var cs = q.peca === "caixa_sifonada", ralo = /^ralo/.test(txt(q.peca));
      if ((!cs && !ralo) || !fin(q.x) || !fin(q.z)) return;
      var dn = txt(q.dn).replace(/\s/g, ""), lado = Math.max((parseFloat(dn) || 100) * kp / 1000, KR.caixaMin), x = oX + q.x * kp, y = oY + q.z * kp, r = lado / 2;   // hid:ok mm → m; 100 mm se o modelo não traz o tamanho
      if (cs) { D.fundo(x - r, y - r, lado, lado, "#ffffff"); D.ret(x - r, y - r, lado, lado, "HID-SIMBOLO"); D.circ(x, y, r * 0.6, "HID-SIMBOLO"); }
      else { D.circ(x, y, r, "HID-SIMBOLO"); D.linha(x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, "HID-SIMBOLO"); D.linha(x - r * 0.7, y + r * 0.7, x + r * 0.7, y - r * 0.7, "HID-SIMBOLO"); }
      its.push({ p: [x, y], linhas: [(cs ? "CS " : "RALO ") + (dn ? dn + " mm" : "")], rMin: r + 2 });
    });
  }
  /* c.redeExt: a linha da rede (redeExterna()); c.redePag: { k, n, ini, fim } */
  function folhaRedeExterna(c, api) {
    /* ⚠ FOLHA GRANDE, LETRA GRANDE (28/12/2026, o Rogério no HID-05 em A0: título, textos e quadros miúdos com branco em volta). Só na folha única: a paginação foi contada com a letra normal. */
    var pg0 = c.redePag, fat = api.enche && !(pg0 && pg0.n > 1) ? Math.max(1, Math.min(K.letraFolha.max, c.geo.area.w / K.letraFolha.base)) : 1, l0 = K.letra, T = c.D.E.T, tt = T.titulo, te = T.escala;
    if (fat > 1) { K.letra = l0 * fat; T.titulo = tt * fat; T.escala = te * fat; }
    try { return folhaDaRede(c, api); } finally { K.letra = l0; T.titulo = tt; T.escala = te; }
  }
  function folhaDaRede(c, api) {
    var D = c.D, a = c.geo.area, R = c.redeExt, h = K.letra, pg = c.redePag || { k: 0, n: 1, ini: 0, fim: 1e9 }, L = layoutRede(R, a, api.titulo, api), P = L.P;
    if (R.proposta) { var HPf = api.perfil && api.perfil(), c0 = c; if (HPf) { c = {}; for (var kc in c0) c[kc] = c0[kc]; c.rede = HPf.redeDaProposta(c0.rede, R); } }   /* a proposta desenha tubo e caixa de verdade sem entrar no modelo */
    if (pg.k > 0) {
      c.AP.tituloVista(D, a.x + 4, a.y + 2, c.titulo, "Continuação dos quadros - cotas em m");
      quadrosRede(D, c, api, L, a.x + 4, L.yTop + h * 1.2, pg, a);
      escreverNota(D, a, L);
      return { escala: "SEM ESCALA" };
    }
    var real = redeExternaReal(c, api, L, a, pg); if (real) return real;
    c.AP.tituloVista(D, a.x + 4, a.y + 2, c.titulo, "SEM ESCALA - cotas em m; i = declividade do dimensionamento");
    var xs = [], zs = [];
    R.vertices.forEach(function (v) { xs.push(v.x); zs.push(v.z); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), z0 = Math.min.apply(null, zs), z1 = Math.max.apply(null, zs);
    var yTop = L.yTop, hPlano = L.hPlano, hPerfil = L.hPerfil, mg = L.mg, wA = L.wA;
    /* ---- PLANTA: o coletor em planta, as caixas e os rótulos pelo anticolisão da prancha (a faixa do perfil e dos quadros é obstáculo: nenhum rótulo cai nela) */
    var kP = Math.min(wA * 0.7 / Math.max(x1 - x0, 1e-6), (hPlano - 2 * mg) / Math.max(z1 - z0, 1e-6), P.kMax);
    var oxP = a.x + mg + (wA * 0.7 - (x1 - x0) * kP) / 2, oyP = yTop + mg + (hPlano - 2 * mg - (z1 - z0) * kP) / 2;
    function PX(x) { return oxP + (x - x0) * kP; }
    function PZ(z) { return oyP + (z - z0) * kP; }
    var prim = { linhas: [], simbolos: [], textos: [], trechos: [] }, pend = [], seg = [];
    /* a planta só pode usar a sua faixa: perfil e quadros embaixo, título em cima e as laterais da área da folha são obstáculo (rótulo nunca cai na coluna do carimbo nem no perfil) */
    [["faixa-perfil", a.x, yTop + hPlano, a.x + a.w, a.y + a.h], ["faixa-titulo", a.x, a.y, a.x + a.w, yTop], ["faixa-esq", a.x - 400, a.y - 50, a.x, a.y + a.h + 50], ["faixa-dir", a.x + a.w, a.y - 50, a.x + a.w + 400, a.y + a.h + 50]].forEach(function (q) {
      prim.simbolos.push({ tipo: "obst", x: q[1], y: q[2], r: 0, camada: "HID-SIMBOLO", box: [q[1], q[2], q[3], q[4]], id: q[0] + "-" + R.id, desenhado: true });
    });
    D.texto(a.x + 4, yTop + h * 0.9, R.manual ? "PLANTA DO CAMINHO" : "PLANTA DA REDE EXTERNA", h * 1.1, { peso: 0.2 });
    R.trechos.forEach(function (t) {
      var A = [PX(t.p1.x), PZ(t.p1.z)], B = [PX(t.p2.x), PZ(t.p2.z)];
      prim.linhas.push({ x1: A[0], y1: A[1], x2: B[0], y2: B[1], camada: "HID-ES-TUBO", tipo: "tubo", trecho: t.id }); seg.push([A[0], A[1], B[0], B[1]]);
      var m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], dx = B[0] - A[0], dy = B[1] - A[1], Lg = Math.sqrt(dx * dx + dy * dy);
      if (Lg > P.setaTam * 2) { var ux = dx / Lg, uy = dy / Lg; prim.simbolos.push({ tipo: "seta", x: m[0], y: m[1], r: 0, camada: "HID-SIMBOLO", pts: [[m[0] + ux * P.setaTam, m[1] + uy * P.setaTam], [m[0] - ux * 0.5 - uy * 0.7, m[1] - uy * 0.5 + ux * 0.7], [m[0] - ux * 0.5 + uy * 0.7, m[1] - uy * 0.5 - ux * 0.7]], box: [m[0] - 1, m[1] - 1, m[0] + 1, m[1] + 1], id: "seta-" + t.id, desenhado: true }); }
      /* declividade abaixo do mínimo: o rótulo diz (como o isométrico: "corrigir"); sem declividade ou sem mínimo no resultado: PENDENTE */
      var iTxt = t.sit === "abaixo" ? "i " + br(t.decl_pct, K.casas.decl_pct) + " % (mín. " + br(t.declMin_pct, K.casas.decl_pct) + " %: corrigir)" : (t.sit === "pendente" ? "i PENDENTE" : "i " + br(t.decl_pct, K.casas.decl_pct) + " %");
      if (t.sit === "abaixo") c.avisos.push((R.manual ? "Perfil " : "Rede externa ") + (txt(R.nome) || txt(R.id)) + ", trecho " + (txt(t.nome) || t.id.replace(/^.*-/, "")) + ": declividade de " + br(t.decl_pct, K.casas.decl_pct) + " % abaixo do mínimo de " + br(t.declMin_pct, K.casas.decl_pct) + " % do resultado - corrigir o desnível.");
      if (t.sit === "pendente") c.avisos.push((R.manual ? "Perfil " : "Rede externa ") + (txt(R.nome) || txt(R.id)) + ", trecho " + (txt(t.nome) || t.id.replace(/^.*-/, "")) + ": declividade não verificada (nula ou sem mínimo no resultado) - PENDENTE.");
      pend.push({ s: "DN " + txt(t.dn) + "  " + iTxt + "  L " + br(t.comp_m, K.casas.comp_m) + " m", h: h, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: [m], prio: 3, comprimento: Lg });
    });
    R.caixas.forEach(function (cx) {
      var X = PX(cx.x), Y = PZ(cx.z), r = P.ci;
      prim.simbolos.push({ tipo: "caixa", x: X, y: Y, r: r, camada: "HID-SIMBOLO", box: [X - r, Y - r, X + r, Y + r], id: cx.id });
      pend.push({ s: R.caixas.length > P.maxRotuloLongo ? cx.nome : cx.nome + "  fundo " + (fin(cx.fundo) ? br(cx.fundo, K.casas.cota_m) : "a definir"), h: h,   /* rede com muitas caixas: só o nome na planta (a cota de fundo está no perfil e no quadro) */ tipo: "coluna", camada: "HID-TEXTO", trecho: cx.id, anchors: [[X, Y]], prio: 1, d0: r });
    });
    var lg = R.ligacao, XL = PX(lg.x), YL = PZ(lg.z);
    prim.simbolos.push({ tipo: "obst", x: XL, y: YL, r: 0, camada: "HID-SIMBOLO", box: [XL - 1, YL - 1, XL + 1, YL + 1], id: "lig-" + R.id, desenhado: true });
    if (!R.manual) pend.push({ s: "LIGAÇÃO NA REDE DA CONCESSIONÁRIA", h: h,   /* "a confirmar" está na nota da folha; com 100 mm o rótulo não achava lugar perto do ponto */ tipo: "dn", camada: "HID-TEXTO", trecho: "lig-" + R.id, anchors: [[XL, YL]], prio: 1, d0: 2.4 });
    api.afastar(pend, prim.simbolos, prim.linhas, prim.textos, seg, c.avisos);
    api.desenhar(D, prim, 0, 0, c.chk);
    /* ---- PERFIL LONGITUDINAL: distância acumulada × cota. Eixo do tubo (degrau em cada caixa), tampa (terreno) e fundo de cada caixa */
    var yP0 = yTop + hPlano + mg, yP1 = L.yP1, ys = [];
    R.vertices.forEach(function (v) { if (fin(v.y)) ys.push(v.y); }); R.trechos.forEach(function (t) { ys.push(t.yMont, t.yJus); });   /* o caminho riscado só tem a cota nos trechos */
    R.caixas.forEach(function (cx) { ys.push(cx.tampa); if (fin(cx.fundo)) ys.push(cx.fundo); });
    var cMin = Math.min.apply(null, ys), cMax = Math.max.apply(null, ys), kH = L.kH, kV = Math.min((yP1 - yP0 - 2 * mg) / Math.max(cMax - cMin, 1e-6), kH * P.exagero), xPf = a.x + mg;
    function QX(s) { return xPf + s * kH; }
    function QY(y) { return yP1 - mg - (y - cMin) * kV; }
    D.texto(a.x + 4, yP0 - h * 0.2, "PERFIL LONGITUDINAL DO COLETOR (eixo do tubo; escala vertical exagerada)", h * 1.1, { peso: 0.2 });
    R.trechos.forEach(function (t) { D.linha(QX(t.s0), QY(t.yMont), QX(t.s1), QY(t.yJus), "HID-ES-TUBO"); });
    R.caixas.forEach(function (cx) {
      var xx = QX(cx.s), yt = QY(cx.tampa), yf = fin(cx.fundo) ? QY(cx.fundo) : yt + P.ci * 2, w2 = P.ci * 0.6;
      D.linha(xx - w2, yt, xx - w2, yf, "HID-SIMBOLO"); D.linha(xx + w2, yt, xx + w2, yf, "HID-SIMBOLO"); D.linha(xx - w2, yf, xx + w2, yf, "HID-SIMBOLO"); D.linha(xx - w2 * 2, yt, xx + w2 * 2, yt, "HID-EIXO");
    });
    /* os nomes das caixas embaixo do perfil: em degraus (quantos forem precisos); o quadro começa abaixo do último degrau */
    L.niveis.forEach(function (q) { D.texto(q.x, L.yTx + q.nivel * h * 1.3, q.rot, h, { al: "C", attr: ' data-analista="perfil"' }); });
    var lgX = QX(R.ligacao.s);
    if (!R.manual) D.texto(Math.min(lgX + 3, a.x + a.w - mg), QY(R.ligacao.y) - h * 0.6, "→ ligação na rede pública", h, { attr: ' data-analista="perfil"' });
    /* ---- QUADROS: caixas e trechos, em grade; o que não cabe segue nas folhas de continuação */
    if (pg.fim <= pg.ini) D.texto(a.x + 4, L.yQ + h, "Quadros de caixas e trechos nas folhas seguintes.", h, { attr: ' data-analista="nota"' });
    else quadrosRede(D, c, api, L, a.x + 4, L.yQ, pg, a);
    escreverNota(D, a, L);
    return { escala: "SEM ESCALA" };
  }
  /* hid:geometria-fim */

  var HidPranchasAnalista = {
    VERSAO: 1, K: K, TITULO: K.tit,
    pontosUtilizacao: pontosUtilizacao, nadaVerificado: nadaVerificado, textoPonto: textoPonto, notaEstatica: notaEstatica, paginarRede: paginarRede, celulasPonto: celulasPonto, COR_SIT: COR_SIT, CAB_PONTOS: CAB_PONTOS, paginarPontos: paginarPontos,
    nosCriticos: nosCriticos, textoNo: textoNo, rotulosDosNos: rotulosDosNos,
    tubosQueda: tubosQueda, uhcPorParte: uhcPorParte, textoTQ: textoTQ, textoUhc: textoUhc,
    numeracaoConexoes: numeracaoConexoes,
    redeExterna: redeExterna, notaLigacao: notaLigacao, NOTA_RECOBRIMENTO: NOTA_RECOBRIMENTO,
    folhaPontos: folhaPontos, encaixePontos: encaixePontos, folhaRedeExterna: folhaRedeExterna, _dep: dep
  };
  if (typeof module !== "undefined" && module.exports) module.exports = HidPranchasAnalista;
  if (typeof window !== "undefined") window.HidPranchasAnalista = HidPranchasAnalista;
  global.HidPranchasAnalista = HidPranchasAnalista;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
