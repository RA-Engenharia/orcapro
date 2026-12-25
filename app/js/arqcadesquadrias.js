/* =====================================================================
 * arqcadesquadrias.js — DETALHAMENTO DE ESQUADRIAS POR ITEM do caderno executivo (20/12/2026, spec SPEC-CADERNO-EXECUTIVO "Esquadrias").
 * Motor PURO, ES5, sem DOM, Node-testável. Uma folha por TIPO de porta e janela do modelo (P01, J01…): QUADRO DE ESQUADRIAS no alto
 * (ITEM, QTD, ESPECIFICAÇÃO, MATERIAL, FERRAGEM, ALTURA, LARGURA, PEITORIL), PLANTA, CORTE AA e VISTA em 1:25 (1:50 se o vão for grande),
 * com EXTERNO/INTERNO, chamadas com ponto e cotas vermelhas. Tudo sai do vão do modelo (arqmodelo: esquadrias[], vaos[], paredes[]).
 * ⚠ O que o modelo não traz (ferragem, lado da abertura, material em branco) sai em VERMELHO com "informe": nada inventado.
 * Os desenhos de planta e de vista são os do mapa de portas/janelas (js/arqcaderno.js): chegam em H = { simboloPlanta, elevacao, paredeDoVao, tipoAbertura }.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { v = parseFloat(v); return isFinite(v) ? v : d; }
  function n(v) { return (Math.round(v * 1000) / 1000).toString(); }
  var VERMELHO = "#c00000";
  var K = { escalas: [25, 50], colPlanta: 60, colCorte: 60, colVista: 100, passoCol: 6 };

  /* os itens: um por sigla (P01, J01…) que existe de fato (novo ou existente); a demolir não ganha folha */
  function itens(dados) {
    return arr(dados && dados.esquadrias).filter(function (q) { return num(q.qtd && q.qtd.novo, 0) + num(q.qtd && q.qtd.existente, 0) > 0; });
  }
  function qtdDe(q) { return num(q.qtd && q.qtd.novo, 0) + num(q.qtd && q.qtd.existente, 0); }
  function dois(v) { return (v < 10 ? "0" : "") + v; }
  function cm(v) { return String(Math.round(num(v, 0) * 100)); }

  /* a linha do quadro de esquadrias do item (o que a família não traz vai em vermelho) */
  function linhaQuadro(q, tp) {
    var nome = txt(q.nome).toUpperCase(), md = q.folha || q;   /* porta: a medida da folha; as cotas da folha seguem no vão (nota 1) */
    return [q.cod, dois(qtdDe(q)), tp ? nome + " - " + tp.toUpperCase() : { t: nome + " - ABERTURA: informe", cor: VERMELHO },
      txt(q.material) ? txt(q.material).toUpperCase() : { t: "informe", cor: VERMELHO }, { t: "informe", cor: VERMELHO }, cm(md.altura), cm(md.largura), q.tipo === "janela" ? cm(q.peitoril) : "-"];
  }

  /* o ponto da chamada: bolinha cheia no objeto + traço marsala até o texto */
  function chamada(D, xo, yo, xt, yt, texto, cor) {
    D.add('<circle cx="' + n(xo) + '" cy="' + n(yo) + '" r="0.7" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
    D.linha(xo, yo, xt, yt, "CAD-CHAMADA");
    D.texto(xt + 1.2, yt + 0.9, texto, D.E.T.nota, cor ? { cor: cor } : {});
  }

  function br2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  /* ⚠ ESPESSURA (revisão adversarial 3, 20/12/2026): o corte também se agrupa pela ESPESSURA da parede (altura E espessura): P01 em paredes de mesma altura e espessuras 0,15 e 0,25
     saía com UM corte só, com a espessura da primeira parede. Sem parede (ou sem espessura no modelo) a espessura NÃO se inventa em 0,15: o desenho usa 0,15 só como gráfico e a cota sai "informe" em vermelho. */
  /* ⚠ A SIGLA agrupa os vãos pelas DIMENSÕES da esquadria (família + tipo + largura + altura + peitoril), não pela parede: duas P01 de 2,10 m podem estar em paredes de 2,20 e 2,50 m
     e a cota acima do vão é 0,10 e 0,40 (revisão 20/12/2026: o corte usava a parede do primeiro vão da sigla — inclusive de um vão DEMOLIDO — e a folha imprimia uma cota só).
     Aqui: os vãos MANTIDOS ou NOVOS da sigla, agrupados pela altura real da parede (mm); um corte para cada altura distinta. Altura 0 = o modelo não traz (um grupo só, "informe"). */
  function gruposDeParede(dados, q, parPadrao) {
    var pars = {}, G = [], porAlt = {};
    arr(dados && dados.paredes).forEach(function (p) { pars[p.id] = p; });
    arr(dados && dados.vaos).forEach(function (v) {
      if (v.status === "demolido" || arr(q.ids).indexOf(v.id) < 0) return;
      var p = pars[v.parede] || null, a = p ? num(p.altura, 0) : 0, e = p ? num(p.espessura, 0) : 0, k = Math.round(a * 1000) + "|" + Math.round(e * 1000), g = porAlt[k];
      if (!g) { g = porAlt[k] = { alt: a > 0 ? a : 0, esp: e > 0 ? e : 0, par: p, n: 0 }; G.push(g); }
      g.n++;
    });
    if (!G.length) G.push({ alt: parPadrao ? Math.max(0, num(parPadrao.altura, 0)) : 0, esp: parPadrao ? Math.max(0, num(parPadrao.espessura, 0)) : 0, par: parPadrao || null, n: 0 });
    G.sort(function (a, b) { return ((a.alt || 1e9) - (b.alt || 1e9)) || ((a.esp || 1e9) - (b.esp || 1e9)); });   /* as conhecidas da menor para a maior; "informe" por último */
    return G;
  }
  /* o título do corte de uma sigla em paredes diferentes: a ESPESSURA quando é ela que distingue (mesma altura), senão a ALTURA — em cm, como a referência */
  function tituloParede(g, espDifere) {
    if (espDifere) return g.temEsp ? " (PAREDE " + Math.round(g.esp * 100) + " cm)" : " (PAREDE: informe)";
    return g.temAlt ? " (PAREDE H = " + Math.round(g.altReal * 100) + " cm)" : " (PAREDE: informe)";
  }
  /* ⚠ MÃO E SENTIDO (21/12/2026): a frase dizia "o lado não vem do modelo" — errado: cada vão grava Mao_direita e Abre_para_fora (o
     js/arqmodelo.js leva como v.maoDireita / v.abreFora e a planta desenha o arco com eles, js/arqdesenho.js). Aqui a folha é do TIPO (sigla)
     e o símbolo é o típico; a frase conta o que os vãos MANTIDOS/NOVOS da sigla gravam e manda à planta, que mostra a mão de cada um.
     Sem vão vivo, ou tipo sem giro (correr/janela), não há mão a contar. Só porta de giro: correr não tem mão nem sentido de folha. */
  function maoSentido(dados, q, tp) {
    if (q.tipo !== "porta" || /correr/i.test(String(tp || "") + " " + txt(q.famId) + " " + txt(q.nome))) return { txt: "", falta: !tp };
    var n = 0, fora = 0, dir = 0;
    arr(dados && dados.vaos).forEach(function (v) {
      if (v.status === "demolido" || arr(q.ids).indexOf(v.id) < 0) return;
      n++; if (v.abreFora) fora++; if (v.maoDireita) dir++;
    });
    if (!n) return { txt: "; mão e sentido: informe", falta: true };
    var den = n - fora, esq = n - dir, verbo = n === 1 ? "ABRE" : "ABREM";
    var sent = !fora ? verbo + " PARA DENTRO" : (!den ? verbo + " PARA FORA" : den + " PARA DENTRO E " + fora + " PARA FORA");
    var maos = !dir ? "MÃO ESQUERDA" : (!esq ? "MÃO DIREITA" : esq + " MÃO ESQUERDA E " + dir + " MÃO DIREITA");
    return { txt: "; NO MODELO, " + (n === 1 ? "O VÃO " : "OS " + n + " VÃOS ") + sent + ", " + maos + " (A MÃO DE CADA VÃO ESTÁ NA PLANTA)", falta: false };
  }
  function desenhar(c, D, q, H) {
    var A = c.A, d = DS(), T = D.E.T, avisos = c.avisos, num0 = c.def && c.def.numero, par = H.paredeDoVao(c.dados, q), tp = H.tipoAbertura(q);
    var t = par ? num(par.espessura, 0.15) : 0.15, pe = q.tipo === "janela" ? num(q.peitoril, 0) : 0, alt = num(q.altura, 2.1), L = num(q.largura, 0.8), grupos = gruposDeParede(c.dados, q, par), nC = grupos.length;
    /* ⚠ ALTURA DA PAREDE: a REAL, a do modelo (revisão 20/12/2026: o detalhe forçava 30 cm acima do vão e COTAVA esses 30 cm — parede de 2,20 m com porta de 2,10 m
       saía com 2,40 m e cota de 30 cm em vez de 10). Sem a altura no modelo a cota do trecho acima do vão NÃO sai e o lugar vira "informe" em vermelho; o
       trecho de parede acima do vão é só GRÁFICO (extGraf), terminado por um corte de interrupção, e nunca entra numa cota. */
    var hDes = 0, tMax = t, x0 = A.x + 2, w = A.w - 4, y = A.y + 2;
    grupos.forEach(function (g) {
      g.altReal = g.alt; g.temAlt = g.altReal > 0; g.extGraf = g.temAlt ? 0 : 0.3; g.wallH = Math.max(g.altReal, pe + alt); g.hDes = g.wallH + g.extGraf; g.temEsp = g.esp > 0; g.t = g.temEsp ? g.esp : 0.15;   /* 0,15 = só o traço do desenho; sem espessura no modelo a cota vira "informe" */
      hDes = Math.max(hDes, g.hDes); tMax = Math.max(tMax, g.t);
      if (g.temAlt && g.altReal < pe + alt - 0.005) avisos.push("Página " + (c.def && c.def.numero) + " (" + q.cod + "): a parede do modelo (" + n(g.altReal) + " m) é mais baixa que o vão (" + n(pe + alt) + " m): conferir.");
    });
    /* 1) QUADRO DE ESQUADRIAS no alto */
    var Qd = QD(), cab = [{ t: "ITEM", f: 0.9 }, { t: "QTD", f: 0.7 }, { t: "ESPECIFICAÇÃO", f: 4.2, al: "E" }, { t: "MATERIAL", f: 2, al: "E" }, { t: "FERRAGEM", f: 1.4, al: "E" }, { t: "ALTURA (cm)", f: 1.2 }, { t: "LARGURA (cm)", f: 1.2 }, { t: "PEITORIL (cm)", f: 1.2 }];
    var tb = Qd.tabela(D, x0, y, w, "QUADRO DE ESQUADRIAS", cab, [linhaQuadro(q, tp)]);
    y += tb.h + 6;
    var altDifere = grupos.some(function (g) { return g.alt !== grupos[0].alt; }), espDifere = grupos.some(function (g, i) { return grupos.some(function (h, j) { return i !== j && h.alt === g.alt; }); });   /* a espessura entra no título e na nota só quando é ELA que distingue dois cortes (mesma altura) */
    /* 2) a escala: 1:25 se as três colunas cabem na largura, senão 1:50 */
    var esc = K.escalas[K.escalas.length - 1], k = 20, i, cols;
    for (i = 0; i < K.escalas.length; i++) {
      var kk = 1000 / K.escalas[i], wp = Math.max(K.colPlanta, L * kk + 30), wc = Math.max(K.colCorte, tMax * kk + 44), wv = Math.max(K.colVista, L * kk + 62);
      if (wp + nC * wc + wv + (nC + 1) * K.passoCol <= w && (pe + alt) * kk + (hDes - pe - alt) * kk + 40 <= A.y + A.h - y - 30) { esc = K.escalas[i]; k = kk; cols = [wp, wc, wv]; break; }
    }
    if (!cols) { k = 1000 / esc; cols = [Math.max(K.colPlanta, L * k + 30), Math.max(K.colCorte, tMax * k + 44), Math.max(K.colVista, L * k + 62)]; avisos.push("Página " + num0 + " (" + q.cod + "): a esquadria não cabe em 1:25 nem em 1:50 nesta folha."); }
        var xs = [x0], hT = 0, escTxt = "1:" + esc, nomes = ["PLANTA - " + q.cod];
    grupos.forEach(function (g, gi) { xs.push(x0 + cols[0] + K.passoCol + gi * (cols[1] + K.passoCol)); nomes.push("CORTE AA - " + q.cod); });   /* ⚠ cada corte leva a parede no PRÓPRIO título: "CORTE AA - P01 (PAREDE 18 cm)" e "(PAREDE 20 cm)" — antes as folhas 02 e 03 saíam com o mesmo "CORTE AA - P01" (espessuras diferentes) */
    xs.push(x0 + cols[0] + nC * cols[1] + (nC + 1) * K.passoCol); nomes.push("VISTA - " + q.cod);
    var xV = xs[xs.length - 1];
    nomes.forEach(function (nm, j) { hT = Math.max(hT, d.titulo(D, xs[j] + 2, y, nm, escTxt, j + 1)); });
    /* a parede de cada corte vai numa linha logo abaixo do título ("(PAREDE 18 cm)" / "(PAREDE 20 cm)"): o título "CORTE AA - P01" é o mesmo e a linha o distingue; na coluna de 60 mm um título com o parêntese já encavalava no vizinho */
    if (nC > 1) grupos.forEach(function (g, gi) { D.texto(xs[1 + gi] + 2, y + hT + 3.4, tituloParede(g, espDifere).replace(/^ /, ""), T.nota * 1.15, { peso: 0.2 }); });
    if (espDifere && altDifere) grupos.forEach(function (g, gi) { D.texto(xs[1 + gi] + 2, y + hT + 7.6, g.temAlt ? "PAREDE H = " + cm(g.altReal) + " cm" : "ALTURA DA PAREDE: informe", T.nota * 0.9, g.temAlt ? {} : { cor: VERMELHO }); });
    var yTop = y + hT + (espDifere && altDifere ? 13 : (nC > 1 ? 9 : 6)), yb = yTop + 12 + hDes * k + 6;   /* o piso (cota 0) das duas vistas verticais */
    /* PLANTA: o vão na parede, o arco/folha, a linha do corte AA, EXTERNO acima e INTERNO abaixo */
    var cxP = xs[0] + cols[0] / 2, y0p = yTop + 22, tw = Math.max(2.4, t * k);
    H.simboloPlanta(D, q, cxP, y0p, t, k);
    D.cota(cxP - L * k / 2, y0p - 4.5, cxP + L * k / 2, y0p - 4.5, 0, d.cotaTxt(+q.largura), { desde: [false, false], semExt: true });
    D.texto(cxP, y0p - 12, "EXTERNO", T.nota, { al: "C" });
    var yIn = y0p + tw + (q.tipo === "porta" ? L * k + 7 : 8);
    D.texto(cxP, yIn, "INTERNO", T.nota, { al: "C" });
    var xA = cxP + L * k / 2 + 14;
    D.linha(xA, y0p - 7, xA, y0p + tw + 7, "ARQ-FINA");
    D.texto(xA, y0p - 8, "A", T.nota, { al: "C", negrito: true }); D.texto(xA, y0p + tw + 11, "A", T.nota, { al: "C", negrito: true });
    /* a frase quebra na largura da coluna da planta (numa linha só ela passava por baixo do CORTE AA: 712 e 713 do modelo real) */
    var mao = maoSentido(c.dados, q, tp), APq = dep("AcoPranchas", "./acopranchas.js"), fraseAb = "SENTIDO DE ABERTURA: " + (tp ? tp.toUpperCase() + " (símbolo típico)" : "informe") + mao.txt, lnsAb = APq && APq.quebrar ? APq.quebrar(fraseAb, T.nota * 0.9, Math.max(30, xs[1] - xs[0] - 6)) : [fraseAb];
    lnsAb.forEach(function (ln, jj) { D.texto(xs[0] + 2, yIn + 9 + jj * T.nota * 1.4, ln, T.nota * 0.9, mao.falta ? { cor: VERMELHO } : {}); });
    /* CORTE AA: a parede (poché) acima do vão e, na janela, abaixo do peitoril; o vão com a folha; cotas vermelhas */
    var pocheCor = H.pocheCor || "#8a8a8a", yHead = yb - (pe + alt) * k, ySill = yb - pe * k;
    grupos.forEach(function (g, gi) {
    var cxC = xs[1 + gi] + cols[1] / 2 - 8, twc = Math.max(4, g.t * k), xw = cxC - twc / 2, yTopW = yb - g.hDes * k, wallH = g.wallH, extGraf = g.extGraf, temAltParede = g.temAlt;
    function bloco(yA, yB) { if (yB - yA < 0.2) return; D.fundo(xw, yA, twc, yB - yA, pocheCor); D.ret(xw, yA, twc, yB - yA, "ARQ-PAREDE"); }
    bloco(yTopW, yHead); if (pe > 0.005) bloco(ySill, yb);
    if (extGraf > 0) {   /* corte de interrupção (zigue-zague) no topo do trecho gráfico: a parede continua, a altura não é conhecida */
      var zx = xw - 1.5, zw = twc + 3, zk;
      D.fundo(xw - 1, yTopW - 1.6, twc + 2, 3.2, "#fff");
      for (zk = 0; zk < 4; zk++) D.linha(zx + zw * zk / 4, yTopW + (zk % 2 ? 1.2 : -1.2), zx + zw * (zk + 1) / 4, yTopW + (zk % 2 ? -1.2 : 1.2), "ARQ-FINA");
    }
    D.linha(xw - 8, yb, xw + twc + 8, yb, "ARQ-TERRENO");
    D.ret(cxC - 0.7, yHead, 1.4, ySill - yHead, "ARQ-VAO");
    D.texto(cxC - twc / 2 - 2, yTopW - 4, "EXTERNO", T.nota, { al: "D" }); D.texto(cxC + twc / 2 + 2, yTopW - 4, "INTERNO", T.nota);
    var xc = xw + twc + 6;
    if (pe > 0.005) D.cota(xc, yb, xc, ySill, 0, d.cotaTxt(pe), { desde: [false, false], semExt: true });
    D.cota(xc, ySill, xc, yHead, 0, d.cotaTxt(+q.altura), { desde: [false, false], semExt: true });
    if (temAltParede && wallH - pe - alt > 0.02) D.cota(xc, yHead, xc, yTopW, 0, d.cotaTxt(wallH - pe - alt), { desde: [false, false], semExt: true });
    if (!temAltParede) D.texto(xc + 1.5, (yHead + yTopW) / 2, "ALTURA DA PAREDE: informe", T.nota * 0.9, { cor: VERMELHO });
    if (g.temEsp) D.cota(xw, yTopW - 8.5, xw + twc, yTopW - 8.5, 0, d.cotaTxt(g.t), { desde: [false, false], semExt: true });
    else D.texto(xw, yTopW - 8.5, "ESPESSURA DA PAREDE: informe", T.nota * 0.9, { cor: VERMELHO });
    });
    /* VISTA: a elevação do mapa (cotas vermelhas) e as chamadas com ponto */
    var cxV = xV + 18 + L * k / 2;
    H.elevacao(D, q, cxV, yb, k);
    var xr = cxV + L * k / 2, yv0 = yb - pe * k, ytV = yv0 - alt * k;
    chamada(D, xr - 2.5, ytV + 3, xr + 12, ytV - 6, "ESQUADRIA: " + (txt(q.material) ? txt(q.material).toUpperCase() : "informe"), txt(q.material) ? null : VERMELHO);
    chamada(D, xr - 2.5, (ytV + yv0) / 2, xr + 12, (ytV + yv0) / 2 - 1, "ABERTURA: " + (tp ? tp.toUpperCase() : "informe"), tp ? null : VERMELHO);
    chamada(D, xr - 2.5, yv0 - 3, xr + 12, yv0 + 4, "FERRAGEM: informe", VERMELHO);
    var yN = yb + 22;
    D.texto(x0, yN, "NOTAS", T.tabelaCab, { peso: 0.2 });
    [q.folha ? "1- No quadro, a medida da folha da porta em centímetros; nas cotas (sem unidade), a do vão da parede: " + cm(q.largura) + " x " + cm(q.altura) + ". Conferir no local antes de pedir a esquadria."
             : "1- Medidas do vão em centímetros, nas cotas (sem unidade) e no quadro; conferir no local antes de pedir a esquadria.",
     "2- Ferragem, vidro e acabamento: o modelo não traz; informar antes de emitir (em vermelho).",
     "3- A planta desta folha mostra o símbolo típico; a mão e o sentido de cada vão estão na planta do pavimento."].concat(nC > 1 ? ["4- Esta sigla está em paredes de " + (altDifere ? "alturas" + (espDifere ? " e espessuras" : "") : "espessuras") + " diferentes: um corte para cada " + (altDifere ? "altura" + (espDifere ? " e espessura" : "") : "espessura") + ". " + grupos.map(function (g) { return g.temAlt ? "Parede " + br2(g.altReal) + " m" + (espDifere ? ", esp. " + (g.temEsp ? br2(g.esp) + " m" : "informe") : "") + ": " + br2(Math.max(0, g.wallH - pe - alt)) + " m acima do vão (" + g.n + " un)" : "Parede sem altura no modelo: informe (" + g.n + " un)"; }).join("; ") + "."] : []).forEach(function (ln, j) { D.texto(x0, yN + 5 + j * T.nota * 1.5, ln, T.nota); });
    return { escala: escTxt };
  }

  var ArqCadEsquadrias = { VERSAO: 1, K: K, itens: itens, linhaQuadro: linhaQuadro, desenhar: desenhar, qtdDe: qtdDe, tituloParede: tituloParede, gruposDeParede: gruposDeParede };
  global.ArqCadEsquadrias = ArqCadEsquadrias;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadEsquadrias;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
