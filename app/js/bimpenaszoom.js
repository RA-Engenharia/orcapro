/* =====================================================================
 * OrçaPRO — BimPenasZoom: a espessura da linha da vista 2D AO VIVO segue o zoom
 * (15/11/2026). ES5 puro; o motor (funções puras) roda em Node:
 * node tools/test-bim-penas-zoom.js
 *
 * O PROBLEMA: a vista usa vector-effect="non-scaling-stroke" — a linha tem
 * os mesmos pixels em qualquer zoom. Afastando, paredes viram faixas pretas,
 * hachura vira mancha e os textos se amontoam.
 *
 * NA TELA COMO NO PAPEL: a pena é mm de PAPEL na escala da vista. Quantos
 * pixels vale 1 mm de papel agora?
 *     pxPorMm = (px de tela por metro do modelo) × escala / 1000
 * (1:50 com 50 px/m na tela = 2,5 px por mm). A linha de tela é a que o
 * desenho já traz (pena em px a 1 mm = 96/25,4 px, o "tamanho real" do papel)
 * multiplicada por pxPorMm / (96/25,4): perto engrossa, longe afina, com
 * PISO de 1 px (nunca some) e TETO (não vira barra).
 *   - data-mm (estilos de objeto P6: data/penas-ra.json, a MESMA tabela da
 *     folha, do PDF e do DXF) manda quando existe; senão vale o px do SVG
 *     (PENAS de js/desenho2d.js).
 *   - HACHURA: o passo do padrão já é em unidades do modelo; o que muda é a
 *     leitura — passo em px < 5 esmaece a linha; < 2,5 vira um tom de
 *     preenchimento leve (nunca mancha).
 *   - TEXTO: o tamanho já é de papel (escala com o zoom); abaixo de um
 *     tamanho mínimo em px é ocultado, por prioridade: nome do ambiente
 *     (some por último) > cotas > textos menores (somem primeiro).
 * Só ESTILO muda no zoom (atributo style): a geometria não é refeita.
 * ===================================================================== */
(function (global) {
  "use strict";

  var PX_MM_REAL = 96 / 25.4;   /* 1 mm de papel a 100% */
  var PISO_PX = 1;
  /* 24/12/2026 (pedido do RT da RA: "visibilidade melhor"): afastando, TODA pena caía no mesmo meio pixel e a parede sumia no meio das outras linhas; perto, o
     contorno virava uma barra de 7 px. A pena forte (contorno do que é cortado), a média (folha da porta, esquadria) e a fina têm piso e teto próprios:
     a parede é sempre a linha mais forte e nenhuma linha fica pesada, na casa inteira ou no detalhe. ⚠ é isso que deixa "Linhas finas" desligado de fábrica */
  /* 26/12/2026 (pedido do RT da RA: as linhas como nos programas de projeto, "com alta qualidade"): a linha fina é 1 px CHEIO (meio pixel saía cinza e borrado), a forte 2 px, e perto
     todas engrossam na proporção do papel, com teto mais alto. No DOM a largura é ajustada ao pixel da tela (`nitida`) */
  var MM_FORTE = 0.35, MM_MEDIA = 0.2, PISO_FORTE = 2, PISO_MEDIA = 1.25, TETO_FORTE = 4.5, TETO_MEDIA = 3, TETO_FINA = 2;
  /* o piso cheio vale da metade do tamanho do papel para cima. ⚠ Com a casa inteira na tela (25% do papel) 1 px já é 5× a linha do papel: tudo virava preto por igual; ali a fina cai a
     meio pixel e a forte a 1,3, e a parede continua mandando no desenho */
  var LONGE = 0.25, PERTO = 0.6, FRAC_LONGE = 0.5, FRAC_FORTE = 0.65;
  function pisoDe(mm, k) {
    var cheio = mm >= MM_FORTE ? PISO_FORTE : mm >= MM_MEDIA ? PISO_MEDIA : PISO_PX, f = mm >= MM_FORTE ? FRAC_FORTE : FRAC_LONGE;
    var t = k == null ? 1 : Math.max(0, Math.min(1, (k - LONGE) / (PERTO - LONGE)));
    return cheio * (f + (1 - f) * t);
  }
  var TETO_FATOR = 2.5;         /* a linha nunca passa de 2,5× a de papel a 100% … */
  var TETO_PX = TETO_FORTE;     /* … nem do teto da pena dela */
  function tetoDe(mm) { return mm >= MM_FORTE ? TETO_FORTE : mm >= MM_MEDIA ? TETO_MEDIA : TETO_FINA; }

  /* px de tela por mm de papel */
  function pxPorMmPapel(pxPorMetro, escala) {
    var s = +pxPorMetro, e = +escala;
    if (!(s > 0) || !(e > 0)) return PX_MM_REAL;
    return s * e / 1000;
  }

  /* largura final em px. base = px que a linha teria a 100% (papel real);
     mm (opcional) = a pena em mm de papel (vence a base) */
  function larguraPx(base, mm, pxMm) {
    var b = mm > 0 ? mm * PX_MM_REAL : +base;
    if (!(b > 0)) b = PISO_PX;
    var k = (pxMm > 0 ? pxMm : PX_MM_REAL) / PX_MM_REAL;
    var v = b * k;
    var teto = Math.max(PISO_PX * FRAC_LONGE, Math.min(tetoDe(b / PX_MM_REAL + 1e-9), b * TETO_FATOR));
    return Math.round(Math.max(pisoDe(mm > 0 ? mm : b / PX_MM_REAL, k), Math.min(teto, v)) * 1000) / 1000;
  }

  /* a largura no múltiplo do pixel FÍSICO da tela (dpr): 1,3 px numa tela comum borra em 2 px cinza; 1 px sai preto e nítido */
  function nitida(w, dpr) {
    var d = dpr > 0 ? dpr : 1; if (w * d < 1.5) return w * d < 0.95 ? w : 1 / d;   /* abaixo de 1 px a linha clareia de propósito (vista de longe) */
    return Math.max(1, Math.round(w * d)) / d;
  }

  /* hachura: passoPx = espaçamento do padrão na tela.
     → { linha: opacidade da linha 0..1, tom: opacidade do preenchimento de tom 0..0,22 } */
  var HACH_CHEIA = 5, HACH_TOM = 2.5;
  function hachura(passoPx) {
    var p = +passoPx;
    if (!(p > 0)) return { linha: 1, tom: 0 };
    if (p >= HACH_CHEIA) return { linha: 1, tom: 0 };
    if (p <= HACH_TOM) return { linha: 0, tom: 0.22 };
    var t = (p - HACH_TOM) / (HACH_CHEIA - HACH_TOM);   /* 0..1 */
    return { linha: Math.round((0.15 + 0.85 * t) * 100) / 100, tom: Math.round(0.22 * (1 - t) * 100) / 100 };
  }

  /* texto: prioridade pela classe; alturaPx = altura da fonte na tela.
     nome do ambiente < cota < resto: o mínimo em px sobe na mesma ordem. */
  /* 26/12/2026: o texto acompanha o zoom como no papel e não some mais (antes a cota sumia com 6 px e a bolinha da porta ficava vazia); só sai quando já é pó, e a bolinha sai junto (data-pz-longe) */
  var MIN_NOME = 4, MIN_COTA = 4, MIN_RESTO = 4, MIN_ANOT = 3, FADE = 1;
  function classeTexto(cls) {
    var c = " " + String(cls || "") + " ";
    if (/ d2-amb-nome /.test(c) || / d2-proj-seta-tx /.test(c)) return "nome";   /* o nome da projeção (seta) some junto com o do ambiente, não antes (18/12/2026) */
    /* rodada 8 do especialista de interface (12/12/2026): o texto das anotações postas à mão (Anotar › Cota/Texto, classe
       a7-tx) caía em "resto" (some abaixo de 8 px): numa planta de ~900 px a 1:50 a cota que o usuário acabou de pôr tem ~5 px
       e sumia (display:none) — nem se via nem se clicava (tools/e2e-bim-cotas-simulacao.js, "clicar no texto"). Regra:
       a anotação do usuário fica; só some quando vira pó (< 3 px). O texto gerado do desenho segue a ordem de antes. */
    if (/ a7-tx /.test(c)) return "anotacao";
    if (/ d2-cota-tx /.test(c)) return "cota";
    if (/ d2-(tit-tx|tit-esc|leg-tit|leg-tx|amb-leg-tit|amb-leg-tx) /.test(c)) return "titulo";
    return "resto";
  }
  /* mm (opcional) = a altura da letra no papel. MODELO DE VISTA PRONTO com letra miúda (cota de 1,8 mm): some no mesmo zoom em que a de 2,5 mm some, e não antes; senão, com a casa
     inteira na tela, sobravam as linhas de cota sem o número */
  var LETRA_MM = 2.5;
  function texto(alturaPx, cls, mm) {
    var h = +alturaPx, tp = classeTexto(cls);
    var min = tp === "nome" ? MIN_NOME : tp === "cota" ? MIN_COTA : tp === "titulo" ? MIN_NOME : tp === "anotacao" ? MIN_ANOT : MIN_RESTO;
    if (mm > 0 && mm < LETRA_MM && tp !== "anotacao") min *= Math.max(0.6, mm / LETRA_MM);
    if (!(h > 0)) return { visivel: false, opacidade: 0, tipo: tp };
    if (h >= min + FADE) return { visivel: true, opacidade: 1, tipo: tp };
    if (h < min) return { visivel: false, opacidade: 0, tipo: tp };
    return { visivel: true, opacidade: Math.round((0.35 + 0.65 * (h - min) / FADE) * 100) / 100, tipo: tp };
  }

  var Motor = { PX_MM_REAL: PX_MM_REAL, PISO_PX: PISO_PX, TETO_PX: TETO_PX, pxPorMmPapel: pxPorMmPapel, larguraPx: larguraPx, nitida: nitida,
    hachura: hachura, texto: texto, classeTexto: classeTexto, HACH_CHEIA: HACH_CHEIA, HACH_TOM: HACH_TOM };

  /* ---------------------------------------------------------------
   * DOM: aplica ao SVG vivo (não existe em Node)
   * --------------------------------------------------------------- */
  var SVGNS = "http://www.w3.org/2000/svg";
  /* camadas de interação (alças, seleção, elástico): ficam na espessura de tela */
  var PULAR = /(^|\s)d2-(pick|alca|sel-l|marca-sel|elastico|snap)[a-z0-9-]*(\s|$)/;

  function escalaDaVista(svg, escalaDada) {
    if (escalaDada > 0) return +escalaDada;
    /* título "ESC 1:50" no próprio SVG */
    var t = svg.querySelector(".d2-tit-esc");
    var m = t && /1\s*:\s*(\d+)/.exec(t.textContent || "");
    return m ? +m[1] : 0;
  }

  function aplicar(svg, opc) {
    if (!svg || !svg.getScreenCTM) return false;
    opc = opc || {};
    /* RODADA 11 (19/12/2026): `opc.escalaTela` = px por unidade do desenho já calculada SEM layout (Bim2D.escalaTela: tamanho do SVG guardado
       pelo ResizeObserver + viewBox). O getScreenCTM força o navegador a recalcular a página a cada chamada — era a nativa mais cara do perfil
       do zoom (4,6 s na Casa 487). Sem ela (teste em Node, vista sem tamanho ainda) cai no getScreenCTM, como sempre foi. */
    var scr;
    if (opc.escalaTela > 0) scr = +opc.escalaTela;
    else { var ctm = svg.getScreenCTM(); if (!ctm || !(ctm.a > 0)) return false; scr = ctm.a; }   /* px por unidade do desenho (metro) */
    var esc = escalaDaVista(svg, opc.escala); if (!(esc > 0)) return false;
    var pxMm = pxPorMmPapel(scr, esc);
    if (svg._pzUlt && Math.abs(svg._pzUlt - scr) / scr < 0.004 && !opc.forcar) return false;   /* arrastar não muda a escala */
    svg._pzUlt = scr;

    /* 1) LINHAS */
    var els = svg.querySelectorAll('[vector-effect="non-scaling-stroke"]'), i, el, b, mm, base;
    /* 30/11/2026 (o zoom suave chama isto a cada quadro): o que o elemento traz (classe, pena) é lido UMA vez e guardado nele;
       a largura só é escrita quando muda — antes eram 3 leituras de atributo + 1 escrita de estilo por linha, por quadro. */
    var d, w, jan = svg.ownerDocument && svg.ownerDocument.defaultView, dpr = (jan && jan.devicePixelRatio) || 1;
    for (i = 0; i < els.length; i++) {
      el = els[i]; d = el._pz;
      if (d === undefined) {
        d = null;
        if (!PULAR.test(el.getAttribute("class") || "")) {
          b = el.getAttribute("data-pz0");
          if (b === null) { b = el.getAttribute("stroke-width"); if (b !== null) el.setAttribute("data-pz0", b); }
          if (b !== null) { base = parseFloat(b); mm = parseFloat(el.getAttribute("data-mm")); d = { b: base, mm: mm > 0 ? mm : 0 }; }
        }
        el._pz = d;
      }
      if (!d) continue;
      w = nitida(larguraPx(d.b, d.mm, pxMm), dpr) + "px";
      if (el._pzW !== w) { el._pzW = w; el.style.strokeWidth = w; }
    }

    /* 2) HACHURA: passo (largura do padrão) em px */
    var pats = svg.querySelectorAll("pattern"), p, pw, ef, ls, j, rect;
    for (i = 0; i < pats.length; i++) {
      p = pats[i]; pw = parseFloat(p.getAttribute("width")); if (!(pw > 0)) continue;
      ef = hachura(pw * scr);
      rect = p.querySelector("rect[data-pz-tom]");
      if (!rect) {
        rect = svg.ownerDocument.createElementNS(SVGNS, "rect");
        rect.setAttribute("data-pz-tom", "1"); rect.setAttribute("width", p.getAttribute("width")); rect.setAttribute("height", p.getAttribute("height") || p.getAttribute("width"));
        rect.style.fill = "var(--d2-tinta,#000000)"; rect.setAttribute("fill-opacity", "0"); rect.setAttribute("stroke", "none");
        p.insertBefore(rect, p.firstChild);
      }
      if (p._pzT === ef.tom && p._pzL === ef.linha) continue;   /* o mesmo passo de hachura: nada a escrever (chamado a cada quadro do zoom) */
      p._pzT = ef.tom; p._pzL = ef.linha;
      rect.setAttribute("fill-opacity", String(ef.tom));
      ls = p.querySelectorAll("line, path");
      for (j = 0; j < ls.length; j++) ls[j].style.strokeOpacity = ef.linha;
    }

    /* 3) TEXTOS: altura de tela = font-size × escala do transform × px/m */
    var tx = svg.querySelectorAll("text"), t, h0, r, tr, mt;
    for (i = 0; i < tx.length; i++) {
      t = tx[i];
      h0 = t.getAttribute("data-pz-h");
      if (h0 === null) {
        tr = t.getAttribute("transform") || ""; mt = /scale\(\s*([0-9.eE+-]+)/.exec(tr);
        h0 = mt ? 100 * parseFloat(mt[1]) : parseFloat(t.getAttribute("font-size")) || 0;
        t.setAttribute("data-pz-h", String(h0));
      }
      h0 = parseFloat(h0); if (!(h0 > 0)) continue;
      r = texto(h0 * scr, t.getAttribute("class"), opc.modelo ? h0 * 1000 / esc : 0);
      var ds = r.visivel ? "" : "none", op = r.visivel && r.opacidade < 1 ? String(r.opacidade) : "";
      if (t._pzD !== ds) { t._pzD = ds; t.style.display = ds; }   /* só escreve o que mudou (o zoom chama isto a cada quadro) */
      if (t._pzO !== op) { t._pzO = op; t.style.opacity = op; }
    }
    /* a marca da porta e da janela (2,4 mm) some inteira junto com o texto dela: bolinha vazia não diz nada */
    var longe = 2.4 * pxMm < MIN_RESTO ? "1" : ""; if ((svg.getAttribute("data-pz-longe") || "") !== longe) { if (longe) svg.setAttribute("data-pz-longe", "1"); else svg.removeAttribute("data-pz-longe"); }
    return true;
  }

  var PenasZoom = { motor: Motor, aplicar: aplicar };
  PenasZoom.pxPorMmPapel = pxPorMmPapel; PenasZoom.larguraPx = larguraPx; PenasZoom.hachura = hachura; PenasZoom.texto = texto;
  global.BimPenasZoom = PenasZoom;
  if (typeof module !== "undefined" && module.exports) module.exports = PenasZoom;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
