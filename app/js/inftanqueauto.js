/* =====================================================================
 * inftanqueauto.js - PREENCHIMENTO AUTOMATICO DOS CRITERIOS DO TANQUE (NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.        global InfTanqueAuto
 *
 * POR QUE EXISTE: o dono (engenheiro) abria a janela do Tanque e via os campos de criterio VAZIOS, sem saber o que pôr. A regra da casa, porem, nao muda:
 * numero so entra quando a pessoa CLICA, e sempre com a fonte. O clique agora e um so ("Preencher automaticamente (Embrapa)") e este arquivo decide cada valor.
 * A tela (js/inftanqueui.js) so le/grava os campos e mostra os selos; a escolha por faixa, por solo e por veiculo, os selos e a regra de NAO SOBRESCREVER
 * o que o projetista editou a mao ficam aqui (e em tools/test-inftanqueauto.js, com controle negativo).
 *
 * FONTES (todas ja conferidas no PDF original em 05/12/2026, ver CRITERIOS_EMBRAPA em js/inftanque.js):
 *   Embrapa 2013 cap. 4, Tabela 3, p. 124: crista e borda livre por faixa de profundidade; talude interno/externo por tipo de solo.
 *   Embrapa 2015, p. 17: talude 3:1 interno e 2:1 externo; crista 2 a 3 m (5 m com veiculo); declividade do fundo 0,5 a 2 %; profundidade da parte funda 1,5 a 1,7 m.
 * REGRAS DE ESCOLHA (decisao do dono): dentro da faixa vale o valor CONSERVADOR: talude = o mais suave (maior H); crista e borda livre = o limite superior da faixa.
 * ⚠ PREMISSA nao e norma: Fh, camada vegetal e o padrao "sem revestimento" NAO tem numero nas fontes lidas; entram como "premissa RA (editavel)", com o aviso
 *   "premissa - conferir em campo/ensaio". Nunca apresentar premissa como norma (o selo e o memorial separam as duas coisas).
 * ⚠ Valor que NENHUMA fonte da (borda livre fora da Tabela 3, extravasor, esvaziamento, evaporacao/permeabilidade) fica PENDENTE, com a explicacao e quem decide.
 * Teste: node tools/test-inftanqueauto.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IT() { return dep("InfTanque", "./inftanque.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function pnum(s) { if (s == null) return NaN; var t = String(s).trim(); if (t === "") return NaN; var v = Number(t.replace(",", ".")); return isFinite(v) ? v : NaN; }
  function fmtN(v) { return String(Math.round(v * 10000) / 10000).replace(".", ","); }
  function fmtC(v) { return v.toFixed(2).replace(".", ","); }

  /* campos que o botao pode preencher (a ordem e a da tela) */
  var CAMPOS = ["cotaFundo", "cotaNA", "profMax", "taludeInt", "taludeExt", "crista", "bordaLivre", "declFundo", "fonteCriterio", "fh", "espessuraVegetal", "revTipo"];
  var ROTULO = { cotaFundo: "cota do fundo no dreno", cotaNA: "NA operacional", profMax: "profundidade de projeto", taludeInt: "talude interno", taludeExt: "talude externo", crista: "crista", bordaLivre: "borda livre", declFundo: "declividade do fundo", fonteCriterio: "fonte dos critérios", fh: "Fh", espessuraVegetal: "camada vegetal", revTipo: "revestimento" };
  var SELO = { t3: "auto · Embrapa 2013 T3", e15: "auto · Embrapa 2015 p. 17", terreno: "auto · terreno + Embrapa 2015 p. 17", premissa: "premissa RA", editado: "editado" };
  var PROF_ADOTADA = 1.6;          /* media de 1,5 a 1,7 m (parte funda, Embrapa 2015 p. 17) */
  var DECL_ADOTADA = 0.01;         /* 1 %, dentro de 0,5 a 2 % (Embrapa 2015 p. 17) */
  var PREMISSAS = {
    fh: { v: 1.15, texto: "Fh 1,15 (cada 1 m³ de aterro compactado pede cerca de 1,15 m³ de corte)" },
    espessuraVegetal: { v: 0.2, texto: "camada vegetal 0,20 m" },
    revTipo: { v: "sem revestimento (solo compactado)", texto: "sem revestimento (solo compactado)" }
  };
  var AVISO_PREMISSA = "premissa — conferir em campo/ensaio";

  /* ---------------------------------------------------------------- escolha dos valores */
  function docs() {
    var CR = IT().CRITERIOS_EMBRAPA;
    return { t3: "Embrapa 2013, cap. 4, Tabela 3, p. " + CR.tabela3.pagina, e15: "Embrapa 2015, p. " + CR.talude2015.pagina, terreno: "terreno da obra (superfície extraída) + Embrapa 2015, p. " + CR.profundidade2015.pagina + " (profundidade)", prem: "premissa RA (não é norma)" };
  }
  function auto(v, selo, doc, frase, nota) { return { o: "auto", v: v, selo: selo, doc: doc, frase: frase, nota: nota || "" }; }
  function premissa(v, frase, nota) { return { o: "premissa", v: v, selo: SELO.premissa, doc: docs().prem, frase: frase, nota: nota || (AVISO_PREMISSA) }; }
  function manual(valores, orig, c) { var o = orig && orig[c], v = valores && valores[c] != null ? String(valores[c]).trim() : ""; return (o && o.o === "editado") || (!o && v !== ""); }

  /* ent = { valores:{campo:texto}, orig:{campo:{...}}, solo:"" | chave de solo, veiculo:bool, terreno:{tem:bool, cota:numero|null, onde:texto} }
     devolve { valores, orig, profundidade:{v, origem}, pendentes:[{item, explica, quem}], avisos:[] }  (so o que o botao PODE preencher; nada e gravado aqui) */
  function preencher(ent) {
    ent = ent || {}; var T = IT(), CR = T.CRITERIOS_EMBRAPA, D = docs(), V = ent.valores || {}, O = ent.orig || {}, ter = ent.terreno || {};
    var out = { valores: {}, orig: {}, profundidade: null, pendentes: [], avisos: [] };
    var fM = manual(V, O, "cotaFundo") && fin(pnum(V.cotaFundo)), nM = manual(V, O, "cotaNA") && fin(pnum(V.cotaNA)), pM = manual(V, O, "profMax") && fin(pnum(V.profMax)) && pnum(V.profMax) > 0;
    var f0 = fM ? pnum(V.cotaFundo) : null, n0 = nM ? pnum(V.cotaNA) : null, P, Porig;
    if (fM && nM && n0 - f0 > 1e-9) { P = Math.round((n0 - f0) * 1e6) / 1e6; Porig = "tela"; }
    else if (pM) { P = pnum(V.profMax); Porig = "tela"; }
    else { P = PROF_ADOTADA; Porig = "embrapa2015"; if (fM && nM) out.avisos.push("NA operacional abaixo ou igual à cota do fundo informados: a profundidade da tela foi ignorada e adotada a da Embrapa 2015 (1,6 m)."); }
    out.profundidade = { v: P, origem: Porig, texto: Porig === "tela" ? "profundidade da tela: " + fmtC(P) + " m" : "profundidade adotada 1,60 m: média de 1,5 a 1,7 m da parte funda (" + D.e15 + ")" };
    var pfrase = Porig === "tela" ? "profundidade da tela " + fmtC(P) + " m" : "profundidade 1,60 m (média de 1,5 a 1,7 m da parte funda)";
    var semTerreno = !(fin(ter.cota));

    /* cota do fundo no dreno e NA operacional (a partir do terreno da obra) */
    var fundoV = null, viaTerreno = false;
    if (fM) fundoV = f0;
    else if (nM) { fundoV = n0 - P; out.valores.cotaFundo = fmtC(fundoV); out.orig.cotaFundo = auto(out.valores.cotaFundo, SELO.e15, D.e15, "cota do fundo " + fmtC(fundoV) + " m (NA informado − " + pfrase + ")", "NA informado " + fmtC(n0) + " − " + fmtC(P) + " = " + fmtC(fundoV)); }
    else if (!semTerreno) { viaTerreno = true; fundoV = ter.cota - P; out.valores.cotaFundo = fmtC(fundoV); out.orig.cotaFundo = origFundoTerreno(ter, P, pfrase); }
    else out.pendentes.push(ter.tem === false
      ? { item: "Cota do fundo no ponto do dreno e NA operacional", explica: "O programa tira a cota do fundo do terreno da obra (cota do terreno no dreno menos a profundidade) e ainda não há terreno.", quem: "extraia o terreno pelo mapa ou importe o levantamento, e clique de novo." }
      : { item: "Cota do fundo no ponto do dreno e NA operacional", explica: "Há terreno, mas o tanque ainda não tem contorno para saber onde fica o dreno.", quem: "desenhe o contorno (e marque o dreno, se quiser) e clique de novo." });
    if (nM) { /* NA do projetista fica */ }
    else if (fundoV != null) {
      var na = fundoV + P; out.valores.cotaNA = fmtC(na);
      out.orig.cotaNA = auto(out.valores.cotaNA, viaTerreno ? SELO.terreno : SELO.e15, viaTerreno ? D.terreno : D.e15, "NA operacional " + fmtC(na) + " m (fundo no dreno + " + pfrase + ")", "NA operacional = fundo no dreno " + fmtC(fundoV) + " + profundidade da parte funda " + fmtC(P) + " = " + fmtC(na));
    }
    /* sem como fechar fundo e NA: a profundidade fica registrada para o NA sair sozinho quando houver fundo */
    if (!fM && !nM && semTerreno) { out.valores.profMax = fmtN(P); out.orig.profMax = auto(out.valores.profMax, SELO.e15, D.e15, "profundidade de projeto 1,60 m (média de 1,5 a 1,7 m da parte funda)", "NA = fundo + " + fmtC(P)); }

    /* taludes: pelo solo (Tabela 3, o mais suave da faixa) ou Embrapa 2015 */
    var so = ent.solo && CR.tabela3.solos[ent.solo];
    if (so) {
      var ti = so.interno[1], te = so.externo[1];
      out.valores.taludeInt = fmtN(ti); out.orig.taludeInt = auto(out.valores.taludeInt, SELO.t3, D.t3, "talude interno " + fmtN(ti) + ":1 (solo " + so.rotulo.toLowerCase() + ", o mais suave da faixa " + fmtN(so.interno[0]) + " a " + fmtN(so.interno[1]) + ")", "solo " + so.rotulo + ", faixa " + fmtN(so.interno[0]) + " a " + fmtN(so.interno[1]) + ": adotado o mais suave (conservador)");
      out.valores.taludeExt = fmtN(te); out.orig.taludeExt = auto(out.valores.taludeExt, SELO.t3, D.t3, "talude externo " + fmtN(te) + ":1 (solo " + so.rotulo.toLowerCase() + ", o mais suave da faixa " + fmtN(so.externo[0]) + " a " + fmtN(so.externo[1]) + ")", "solo " + so.rotulo + ", faixa " + fmtN(so.externo[0]) + " a " + fmtN(so.externo[1]) + ": adotado o mais suave (conservador)");
    } else {
      out.valores.taludeInt = fmtN(CR.talude2015.interno); out.orig.taludeInt = auto(out.valores.taludeInt, SELO.e15, D.e15, "talude interno " + CR.talude2015.interno + ":1 (solo não escolhido)", "solo não escolhido: proporção do manual de 2015");
      out.valores.taludeExt = fmtN(CR.talude2015.externo); out.orig.taludeExt = auto(out.valores.taludeExt, SELO.e15, D.e15, "talude externo " + CR.talude2015.externo + ":1 (solo não escolhido)", "solo não escolhido: proporção do manual de 2015");
    }

    /* crista e borda livre: faixa da Tabela 3 pela profundidade (valor superior); com veiculo, 5 m (2015) */
    var F = T.faixaTabela3(P), faixaTxt = F ? fmtN(F.prof[0]) + " a " + fmtN(F.prof[1]) + " m" : "";
    if (ent.veiculo) {
      out.valores.crista = fmtN(CR.crista2015.comVeiculo); out.orig.crista = auto(out.valores.crista, SELO.e15, D.e15, "crista " + fmtN(CR.crista2015.comVeiculo) + " m (passagem de veículo)", "com passagem de veículo no dique: 5 m");
    } else if (F) {
      out.valores.crista = fmtN(F.crista[1]); out.orig.crista = auto(out.valores.crista, SELO.t3, D.t3, "crista " + fmtN(F.crista[1]) + " m (valor superior da faixa " + fmtN(F.crista[0]) + " a " + fmtN(F.crista[1]) + " para profundidade de " + faixaTxt + ")", "profundidade " + fmtC(P) + " m cai na faixa " + faixaTxt + ": adotado o valor superior");
    } else {
      var c15 = CR.crista2015.semVeiculo[1];
      out.valores.crista = fmtN(c15); out.orig.crista = auto(out.valores.crista, SELO.e15, D.e15, "crista " + fmtN(c15) + " m (limite superior de 2 a 3 m sem veículo; profundidade fora da Tabela 3)", "profundidade " + fmtC(P) + " m fora das faixas da Tabela 3 (1,0 a 2,5 m): usado o limite superior do manual de 2015");
    }
    if (F) { out.valores.bordaLivre = fmtN(F.bordaLivre[1]); out.orig.bordaLivre = auto(out.valores.bordaLivre, SELO.t3, D.t3, "borda livre " + fmtN(F.bordaLivre[1]) + " m (valor superior da faixa " + fmtN(F.bordaLivre[0]) + " a " + fmtN(F.bordaLivre[1]) + " para profundidade de " + faixaTxt + ")", "profundidade " + fmtC(P) + " m cai na faixa " + faixaTxt + ": adotado o valor superior"); }
    else out.pendentes.push({ item: "Borda livre", explica: "A Tabela 3 só cobre profundidades de 1,0 a 2,5 m; com " + fmtC(P) + " m não há faixa publicada, e o manual de 2015 só define a borda livre (p. 22), sem número.", quem: "decide o projetista (avalie chuva e onda do local) e informa o valor com a fonte." });

    out.valores.declFundo = fmtN(DECL_ADOTADA); out.orig.declFundo = auto(out.valores.declFundo, SELO.e15, D.e15, "declividade do fundo 1 % (dentro da faixa de 0,5 a 2 %)", "adotado 1 %, no meio da faixa de 0,5 a 2 % do manual de 2015 (a escolha dentro da faixa é sua)");

    /* seção 4: premissas RA (nao e norma) */
    out.valores.fh = fmtN(PREMISSAS.fh.v); out.orig.fh = premissa(out.valores.fh, PREMISSAS.fh.texto, AVISO_PREMISSA + " (ensaio de compactação do solo da jazida/corte)");
    out.valores.espessuraVegetal = fmtN(PREMISSAS.espessuraVegetal.v); out.orig.espessuraVegetal = premissa(out.valores.espessuraVegetal, PREMISSAS.espessuraVegetal.texto, AVISO_PREMISSA + " (sondagem ou inspeção do terreno)");
    out.valores.revTipo = PREMISSAS.revTipo.v; out.orig.revTipo = premissa(out.valores.revTipo, "revestimento: " + PREMISSAS.revTipo.texto, "padrão de piscicultura em viveiro escavado; a geomembrana é opção (espessura pelo fabricante). " + AVISO_PREMISSA);

    /* o que segue sem numero em qualquer fonte */
    out.pendentes.push({ item: "Extravasor (vertedouro)", explica: "Tem de existir (Embrapa 2013, p. 129), mas nenhuma fonte dá número: a largura depende da chuva de projeto (IDF da cidade e Tr) e da bacia que chega ao tanque.", quem: "decide o projetista, com a IDF do local (aba Extravasor)." });
    out.pendentes.push({ item: "Tempo de esvaziamento", explica: "Nenhuma das duas fontes fixa prazo para esvaziar o tanque; depende do manejo e do diâmetro do monge.", quem: "decide o projetista com o cliente." });
    out.pendentes.push({ item: "Evaporação e permeabilidade do local", explica: "São dados do lugar: evaporação (estação meteorológica) e permeabilidade do solo (ensaio no terreno). Sem eles o balanço hídrico não fecha.", quem: "dado de campo; o projetista informa com a fonte (aba Balanço mensal)." });
    return out;
  }

  /* a origem do fundo tirado do terreno (a mesma no botao automatico e no "usar" da sugestao) */
  function origFundoTerreno(ter, P, pfrase) {
    var D = docs(), f = ter.cota - P;
    return auto(fmtC(f), SELO.terreno, D.terreno, "cota do fundo " + fmtC(f) + " m (terreno " + fmtC(ter.cota) + " no " + (ter.onde || "ponto do dreno") + " − " + pfrase + ")", "terreno " + fmtC(ter.cota) + " − " + fmtC(P) + " = " + fmtC(f));
  }
  /* ---------------------------------------------------------------- coerencia com o terreno (cota do fundo digitada a mao estimada) */
  /* sugestao ao lado do campo da cota do fundo: terreno no dreno - profundidade de projeto; ent como em preencher() */
  function sugestaoFundo(ent) {
    var ter = (ent && ent.terreno) || {};
    if (!fin(ter.cota)) return { ok: false, motivo: ter.tem === false ? "Sem terreno medido: extraia o terreno pelo mapa ou importe o levantamento para ver a sugestão do fundo." : "Desenhe o contorno do tanque para ver o terreno no dreno." };
    var P = preencher(ent).profundidade.v, f = ter.cota - P;
    return { ok: true, terreno: ter.cota, P: P, sugerido: f, texto: "terreno no dreno: " + fmtC(ter.cota) + " m → fundo sugerido " + fmtC(ter.cota) + " − " + fmtC(P) + " = " + fmtC(f) + " m" };
  }
  function usarFundo(ent) {
    var ter = (ent && ent.terreno) || {}; if (!fin(ter.cota)) return null;
    var P = preencher(ent).profundidade.v, pfrase = "profundidade " + fmtC(P) + " m";
    return { valor: fmtC(ter.cota - P), orig: origFundoTerreno(ter, P, pfrase) };
  }
  function dentroConvexo(P, x, z) { var n = P.length, i, s = 0; for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } var sg = s >= 0 ? 1 : -1; for (i = 0; i < n; i++) { var a2 = P[i], b2 = P[(i + 1) % n]; if (sg * ((b2[0] - a2[0]) * (z - a2[1]) - (b2[1] - a2[1]) * (x - a2[0])) < -1e-9) return false; } return true; }
  /* amostras do terreno dentro de um poligono convexo (grade n x n + vertices); fn(x,z) -> cota ou null */
  function amostrar(fn, P, n, fz) {
    var out = [], x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, i, j; n = n || 30;
    P.forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; });
    function pega(x, z) { var y = fn(x, z); if (fin(y)) out.push({ x: x, z: z, y: y, f: fz ? fz(x, z) : null }); }
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var x = x0 + (i + 0.5) * (x1 - x0) / n, z = z0 + (j + 0.5) * (z1 - z0) / n; if (dentroConvexo(P, x, z)) pega(x, z); }
    P.forEach(function (q) { pega(q[0], q[1]); });
    return out;
  }
  /* cota minima, media e maxima do terreno dentro do contorno */
  function estatTerreno(fn, P, n) {
    if (!P || P.length < 3 || !fn) return null;
    var a = amostrar(fn, P, n), mn = Infinity, mx = -Infinity, s = 0; if (!a.length) return null;
    a.forEach(function (q) { if (q.y < mn) mn = q.y; if (q.y > mx) mx = q.y; s += q.y; });
    return { min: mn, media: s / a.length, max: mx, n: a.length };
  }
  var LIM_DIQUE = 3;
  /* ALERTAS de coerencia do resultado: fundo acima do terreno natural e dique alto demais. g = res.g (F, pf); aterroMax = res.alturas.aterroMax; sug = sugestaoFundo() */
  function alertas(g, fn, aterroMax, sug) {
    var out = [];
    if (g && g.F && g.pf && fn) {
      var a = amostrar(fn, g.F, 30, function (x, z) { return g.pf.a + g.pf.b * x + g.pf.c * z; }), acima = 0, mx = -Infinity, tmn = Infinity, tmx = -Infinity;
      a.forEach(function (q) { var d = q.f - q.y; if (d > 0.01) acima++; if (d > mx) mx = d; if (q.y < tmn) tmn = q.y; if (q.y > tmx) tmx = q.y; });
      if (a.length && mx > 0.01) out.push("ALERTA: o fundo fica até " + fmtC(mx) + " m ACIMA do terreno natural em " + Math.round(100 * acima / a.length) + " % da área do fundo (terreno de " + fmtC(tmn) + " a " + fmtC(tmx) + " m dentro do contorno; fundo no dreno " + fmtC(g.cotaFundo) + " m). Confira a cota do fundo" + (sug && sug.ok ? ": " + sug.texto + "." : ".") + " (Aviso de coerência do programa, sem norma.)");
    }
    if (fin(aterroMax) && aterroMax > LIM_DIQUE + 1e-9) out.push("ALERTA: o dique passa " + fmtC(aterroMax) + " m acima do terreno natural (usual: até cerca de 3 m). Faixa de referência: a Tabela 3 da Embrapa 2013 (cap. 4, p. 124) cobre viveiros de 1,0 a 2,5 m de profundidade com borda livre de até 0,6 m, ou seja, até cerca de 3,1 m do fundo à crista; um dique tão alto sobre o terreno costuma indicar cota do fundo alta demais" + (sug && sug.ok ? " (" + sug.texto + ")" : "") + ". Confira a cota do fundo. (O limite de 3 m é aviso de coerência, não norma.)");
    return out;
  }

  /* ---------------------------------------------------------------- aplicar sem sobrescrever o editado
     atual = { valores, orig }; novo = saida de preencher(); opc.campos = lista (sem a fonte) quando so parte deve ser aplicada.
     Campo EDITADO (ou digitado a mao, sem selo) e preservado: nunca e trocado por este motor. Devolve { valores, orig, preservados:[campos que o novo trocaria], mudou:[campos] } */
  function aplicar(atual, novo, opc) {
    opc = opc || {}; atual = atual || {}; novo = novo || { valores: {}, orig: {} };
    var V = {}, O = {}, pres = [], mud = [], lista = opc.campos || CAMPOS, k;
    var V0 = atual.valores || {}, O0 = atual.orig || {};
    for (k in V0) if (Object.prototype.hasOwnProperty.call(V0, k)) V[k] = V0[k];
    for (k in O0) if (Object.prototype.hasOwnProperty.call(O0, k)) O[k] = O0[k];
    lista.forEach(function (c) {
      if (c === "fonteCriterio") return;
      var cur = V0[c] != null ? String(V0[c]) : "", o = O0[c];
      if (manual(V0, O0, c)) {
        if (!o) O[c] = { o: "editado", v: cur, selo: SELO.editado, doc: "informado pelo projetista", frase: ROTULO[c] + " " + cur, nota: "valor digitado pelo projetista" };
        if (novo.valores[c] != null && String(novo.valores[c]) !== cur) pres.push(c);
      } else if (novo.valores[c] != null) {
        if (cur !== String(novo.valores[c])) mud.push(c);
        V[c] = String(novo.valores[c]); O[c] = novo.orig[c];
      } else if (o) { V[c] = ""; delete O[c]; mud.push(c); }
    });
    var fonteManual = manual(V0, O0, "fonteCriterio");
    if (!fonteManual && !opc.semFonte) { var ft = fonteTexto(V, O); if (ft !== (V0.fonteCriterio || "")) { V.fonteCriterio = ft; if (ft) O.fonteCriterio = { o: "auto", v: ft, selo: "auto", doc: "texto montado a partir das fontes de cada valor", frase: "", nota: "" }; else delete O.fonteCriterio; } }
    return { valores: V, orig: O, preservados: pres, mudou: mud };
  }

  /* texto da fonte: documento + pagina de cada valor, premissas separadas e o que o projetista editou */
  function fonteTexto(valores, orig) {
    var grupos = [], idx = {}, prem = [], edit = [];
    ["cotaFundo", "cotaNA", "profMax", "taludeInt", "taludeExt", "crista", "bordaLivre", "declFundo"].forEach(function (c) {
      var o = orig && orig[c]; if (!o) return;
      if (o.o === "auto") { if (idx[o.doc] == null) { idx[o.doc] = grupos.length; grupos.push({ doc: o.doc, f: [] }); } grupos[idx[o.doc]].f.push(o.frase); }
      else if (o.o === "editado") edit.push(ROTULO[c] + " " + (valores[c] != null ? valores[c] : ""));
    });
    ["fh", "espessuraVegetal", "revTipo"].forEach(function (c) { var o = orig && orig[c]; if (o && o.o === "premissa") prem.push(o.frase); else if (o && o.o === "editado") edit.push(ROTULO[c] + " " + (valores[c] != null ? valores[c] : "")); });
    var partes = grupos.map(function (g) { return g.doc + ": " + g.f.join("; "); });
    if (prem.length) partes.push("Premissa RA (não é norma; " + AVISO_PREMISSA + "): " + prem.join("; "));
    if (edit.length) partes.push("Editado pelo projetista (fonte dele): " + edit.join("; "));
    return partes.join(". ");
  }

  /* marca como editado o campo que a pessoa mexeu (so se o valor mudou em relacao ao que o programa pos) */
  function editar(orig, campo, valorNovo) {
    var o = orig && orig[campo]; if (!o || o.o === "editado") return orig;
    if (String(valorNovo) === String(o.v)) return orig;
    var r = {}, k; for (k in orig) if (Object.prototype.hasOwnProperty.call(orig, k)) r[k] = orig[k];
    r[campo] = { o: "editado", v: String(valorNovo), selo: SELO.editado, doc: "informado pelo projetista", frase: ROTULO[campo] + " " + valorNovo, nota: "valor alterado pelo projetista (era: " + o.v + ")" };
    return r;
  }

  /* o que mudaria se o botao fosse clicado de novo com os dados de agora (solo, profundidade, veiculo, terreno) */
  function diferencas(atual, ent) {
    var e2 = {}, k; for (k in (ent || {})) e2[k] = ent[k]; e2.valores = atual.valores; e2.orig = atual.orig;
    var novo = preencher(e2), r = aplicar(atual, novo), campos = r.mudou.filter(function (c) { return c !== "fonteCriterio"; });
    return { campos: campos, preservados: r.preservados, novo: novo, aplicado: r };
  }
  function rotulo(c) { return ROTULO[c] || c; }

  /* selo de um campo: texto + classe ("auto" | "premissa" | "editado") */
  function seloDe(o) { return o ? { texto: o.selo, classe: o.o === "premissa" ? "premissa" : (o.o === "editado" ? "editado" : "auto") } : null; }
  function origemRotulo(o) { return !o ? "informado pelo projetista" : (o.o === "auto" ? "automático (" + o.selo.replace(/^auto · /, "") + ")" : (o.o === "premissa" ? "premissa RA — " + AVISO_PREMISSA : "editado pelo projetista")); }

  /* ---------------------------------------------------------------- ajuda de cada campo (linguagem de obra) */
  var AJUDA = {
    profMax: { rot: "Profundidade de projeto", croqui: "profMax", oque: "Altura da água na parte mais funda do tanque, do fundo (junto ao dreno) até o nível d'água de operação.", serve: "Define o volume de água, a escavação e qual faixa da Tabela 3 vale para a crista e a borda livre.", erro: "Fora de 1,0 a 2,5 m a Tabela 3 não tem faixa: crista e borda livre voltam a ser decisão sua. Fundo demais encarece a escavação.", tipico: "1,5 a 1,7 m na parte funda; o automático adota 1,60 m.", fonte: "Embrapa 2015, p. 17 (Figura 3)" },
    cotaFundo: { rot: "Cota do fundo no dreno", croqui: "declFundo", oque: "Altura (cota) do ponto mais fundo do tanque, junto ao dreno (monge).", serve: "Com ela e a profundidade o programa calcula toda a escavação e a água.", erro: "Cota errada desloca o tanque inteiro: escava de menos (não enche) ou de mais.", tipico: "Cota do terreno no dreno menos a profundidade de projeto.", fonte: "terreno da obra + Embrapa 2015, p. 17 (profundidade)" },
    cotaNA: { rot: "Nível d'água operacional (NA)", croqui: "na", oque: "Altura (cota) da superfície da água com o tanque cheio em uso normal.", serve: "É a base de tudo acima dela: a crista do dique fica em NA + borda livre.", erro: "NA alto demais come a borda livre e a água passa por cima do dique.", tipico: "Fundo no dreno mais a profundidade da parte funda.", fonte: "terreno da obra + Embrapa 2015, p. 17 (profundidade)" },
    taludeInt: { rot: "Talude interno", croqui: "taludeInt", oque: "Inclinação da parede do tanque, do lado de dentro, em H:V: 3:1 quer dizer 3 m na horizontal para cada 1 m de altura.", serve: "Segura a parede do tanque contra desbarrancar e erodir.", erro: "Íngreme demais: a parede cai e assoreia o fundo. Suave demais: mais área e mais terra para escavar.", tipico: "Areno-argiloso 2,5 a 3:1; silto-argiloso 2 a 2,5:1; argiloso 1 a 2:1 (Tabela 3). O manual de 2015 usa 3:1.", fonte: "Embrapa 2013, Tabela 3, p. 124; Embrapa 2015, p. 17" },
    taludeExt: { rot: "Talude externo", croqui: "taludeExt", oque: "Inclinação do dique do lado de fora (o lado seco), em H:V.", serve: "Dá estabilidade ao aterro do dique contra a água e a chuva.", erro: "Íngreme demais: o dique escorrega e rompe. Suave demais: gasta mais terra e área.", tipico: "Areno-argiloso 1,5 a 2:1; silto-argiloso 1 a 1,5:1; argiloso 1:1 (Tabela 3). O manual de 2015 usa 2:1.", fonte: "Embrapa 2013, Tabela 3, p. 124; Embrapa 2015, p. 17" },
    crista: { rot: "Largura da crista", croqui: "crista", oque: "Largura do topo do dique, a faixa por onde se anda e se passa.", serve: "Dá resistência ao dique e caminho para manejo; com veículo, tem de caber a máquina ou a caminhonete.", erro: "Estreita: dique frágil e sem passagem. Com veículo e estreita: o pneu sai da crista.", tipico: "1,8 a 5,0 m conforme a profundidade (Tabela 3); 2 a 3 m sem veículo e 5 m com veículo (manual de 2015).", fonte: "Embrapa 2013, Tabela 3, p. 124; Embrapa 2015, p. 17" },
    bordaLivre: { rot: "Borda livre", croqui: "bordaLivre", oque: "Altura entre o nível da água e o topo do dique: folga para chuva e onda não transbordarem por cima do dique.", serve: "Guarda a água de uma chuva forte ou do vento sem que ela passe sobre a crista.", erro: "Pouca: uma chuva forte faz a água passar por cima e o dique pode romper. Demais: dique mais alto e mais caro.", tipico: "0,3 a 0,6 m para viveiros de 1,0 a 2,5 m de profundidade (Tabela 3).", fonte: "Embrapa 2013, Tabela 3, p. 124; definição em Embrapa 2015, p. 22" },
    declFundo: { rot: "Declividade do fundo", croqui: "declFundo", oque: "Caimento do fundo em direção ao dreno, em m por m: 0,01 = 1 cm de queda a cada metro (1 %).", serve: "Faz o tanque esvaziar por inteiro pelo dreno, sem poças no fundo.", erro: "Plano demais: sobra água parada. Muito inclinado: mais escavação.", tipico: "0,5 a 2 % (manual de 2015); 0,5 a 3 % (cap. 4 de 2013). O automático usa 1 %.", fonte: "Embrapa 2015, p. 17; Embrapa 2013, p. 123" },
    fonteCriterio: { rot: "Fonte dos critérios", croqui: "", oque: "O texto que diz de onde veio cada número: documento, tabela e página.", serve: "Vai para o memorial e para a auditoria; sem fonte o programa não calcula.", erro: "Sem fonte, ninguém consegue conferir o projeto depois.", tipico: "Montado sozinho pelo botão; você pode reescrever.", fonte: "—" },
    fh: { rot: "Fh (empolamento / compactação)", croqui: "", oque: "Quantos m³ de corte são precisos para fazer 1 m³ de aterro compactado (o solo solto vira menos volume depois de compactado).", serve: "Decide se a terra da escavação basta para o dique ou se sobra/falta.", erro: "Fh errado: o saldo de terra sai errado e você descobre na obra (bota-fora ou empréstimo).", tipico: "Premissa RA de 1,15 — NÃO é norma. Confirme com ensaio de compactação do solo.", fonte: "premissa RA (nenhuma fonte lida dá o valor)" },
    espessuraVegetal: { rot: "Camada vegetal", croqui: "", oque: "A camada de terra com raiz e matéria orgânica do topo do terreno, que se raspa e guarda separada.", serve: "Entra na decapagem e fica fora do aterro do dique (serve para forrar os taludes depois).", erro: "Camada subestimada: terra ruim vai para dentro do dique. Superestimada: decapagem a mais.", tipico: "Premissa RA de 0,20 m — NÃO é norma. Confirme por sondagem ou inspeção do terreno.", fonte: "premissa RA (nenhuma fonte lida dá o valor)" },
    revTipo: { rot: "Revestimento", croqui: "", oque: "O que cobre o fundo e os taludes do tanque.", serve: "Segura a água em solo que vaza; em piscicultura o comum é não revestir e compactar o próprio solo.", erro: "Solo que vaza sem revestimento perde água; geomembrana onde não precisa encarece.", tipico: "Padrão sugerido: sem revestimento (solo compactado). Geomembrana é opção; a espessura vem do fabricante.", fonte: "premissa RA (padrão de piscicultura)" }
  };

  /* ---------------------------------------------------------------- croqui do corte do dique (SVG; destaca o termo do campo em foco) */
  function croqui(destaque) {
    var COR = "#51616b", DST = "#d9480f";
    function on(k) { return destaque === k; }
    function g(k, corpo) { var d = destaque && !on(k); return "<g id='cq-" + k + "' opacity='" + (d ? ".45" : "1") + "' stroke='" + (on(k) ? DST : COR) + "' fill='" + (on(k) ? DST : COR) + "' font-weight='" + (on(k) ? "700" : "400") + "'>" + corpo + "</g>"; }
    function seta(x1, y1, x2, y2, k) { var m = on(k) ? "cq-d" : "cq-s"; return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke-width='1.2' marker-start='url(#" + m + ")' marker-end='url(#" + m + ")'/>"; }
    var w = function (k) { return on(k) ? 3.2 : 1.8; };
    var s = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 150' width='300' height='150' role='img' aria-label='Corte do dique: crista, taludes, borda livre, nível d&apos;água e fundo' style='background:#fff;border:1px solid #cfe1e8;border-radius:6px;font:9px Segoe UI,Arial,sans-serif'>";
    s += "<defs><marker id='cq-s' viewBox='0 0 6 6' refX='3' refY='3' markerWidth='5' markerHeight='5' orient='auto-start-reverse'><path d='M0,0 L6,3 L0,6 z' fill='" + COR + "' stroke='none'/></marker><marker id='cq-d' viewBox='0 0 6 6' refX='3' refY='3' markerWidth='5' markerHeight='5' orient='auto-start-reverse'><path d='M0,0 L6,3 L0,6 z' fill='" + DST + "' stroke='none'/></marker></defs>";
    s += "<path d='M0,150 L0,100 L8,100 L40,40 L78,40 L118,122 L182,122 L222,40 L260,40 L292,100 L300,100 L300,150 Z' fill='#e6d8b8' stroke='none'/>";
    s += "<path d='M87.8,60 L212.2,60 L182,122 L118,122 Z' fill='#cfe9f5' stroke='none'/>";
    s += "<line x1='0' y1='100' x2='8' y2='100' stroke='#8a7650' stroke-width='1'/><line x1='292' y1='100' x2='300' y2='100' stroke='#8a7650' stroke-width='1'/>";
    s += g("na", "<line x1='87.8' y1='60' x2='212.2' y2='60' stroke-dasharray='4 2' stroke-width='" + (on("na") ? 2.4 : 1.2) + "'/><text x='216' y='63' stroke='none'>NA</text>");
    s += g("crista", "<line x1='40' y1='40' x2='78' y2='40' stroke-width='" + w("crista") + "'/><line x1='222' y1='40' x2='260' y2='40' stroke-width='" + w("crista") + "'/>" + seta(40, 32, 78, 32, "crista") + "<text x='59' y='27' text-anchor='middle' stroke='none'>crista</text>");
    s += g("bordaLivre", "<line x1='78' y1='40' x2='222' y2='40' stroke-dasharray='1 3' stroke-width='1'/>" + seta(150, 41, 150, 59, "bordaLivre") + "<text x='155' y='53' stroke='none'>borda livre</text>");
    s += g("taludeInt", "<line x1='222' y1='40' x2='182' y2='122' stroke-width='" + w("taludeInt") + "'/><line x1='78' y1='40' x2='118' y2='122' stroke-width='" + w("taludeInt") + "'/><line x1='230' y1='89' x2='203' y2='82' stroke-width='.8'/><text x='232' y='92' stroke='none'>talude interno</text>");
    s += g("taludeExt", "<line x1='8' y1='100' x2='40' y2='40' stroke-width='" + w("taludeExt") + "'/><line x1='260' y1='40' x2='292' y2='100' stroke-width='" + w("taludeExt") + "'/><line x1='24' y1='18' x2='27' y2='62' stroke-width='.8'/><text x='2' y='14' stroke='none'>talude externo</text>");
    s += g("declFundo", "<line x1='118' y1='122' x2='182' y2='122' stroke-width='" + w("declFundo") + "'/><line x1='150' y1='132' x2='150' y2='123' stroke-width='.8'/><text x='150' y='142' text-anchor='middle' stroke='none'>fundo (cai para o dreno)</text>");
    s += g("profMax", seta(130, 61, 130, 121, "profMax") + "<text x='136' y='96' stroke='none'>profundidade</text>");
    return s + "</svg>";
  }

  var A = { VERSAO: 1, CAMPOS: CAMPOS, SELO: SELO, PREMISSAS: PREMISSAS, AVISO_PREMISSA: AVISO_PREMISSA, PROF_ADOTADA: PROF_ADOTADA, DECL_ADOTADA: DECL_ADOTADA, AJUDA: AJUDA,
    preencher: preencher, sugestaoFundo: sugestaoFundo, usarFundo: usarFundo, estatTerreno: estatTerreno, alertas: alertas, LIM_DIQUE: LIM_DIQUE, aplicar: aplicar, editar: editar, diferencas: diferencas, fonteTexto: fonteTexto, seloDe: seloDe, origemRotulo: origemRotulo, rotulo: rotulo, croqui: croqui, manual: manual };
  global.InfTanqueAuto = A; if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
