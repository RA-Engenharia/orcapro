/* =====================================================================
 * eletabela.js: a TABELA das pranchas elétricas (pedido 244, 28/12/2026). ES5. Global: EleTabela.
 *
 * ⚠ POR QUÊ: as folhas tinham quatro desenhos de tabela (grade cinza, título em caixa no meio, célula colorida, texto cortado com "…") e
 *   pareciam planilha colada no desenho. Aqui é um só: título em negrito à esquerda com filete, cabeçalho em negrito com a unidade menor
 *   em cinza, SEM grade (fio fino só entre as linhas, fio forte sob o cabeçalho e sobre o total), número à direita pela vírgula, texto à
 *   esquerda, grupo como subtítulo, zero vira traço e texto NUNCA é cortado (quebra em linhas).
 *
 * EleTabela.desenhar(D, A0, x, y, t) -> y de baixo
 *   D  = desenho do js/acopranchas.js (ou o "escalado"/"com piso" da prancha fundida: só linha, ponto, texto e traco são usados)
 *   A0 = AcoPranchas (largTexto e quebrar)
 *   t  = { titulo, w (largura total, mm), h (letra do corpo; 2,2), cam (camada dos fios finos, para o DXF),
 *          cols:   [{ w (fração se todas <= 1, senão mm), t, un, al: "E"|"C"|"D"|"V", marca: cor do ponto no cabeçalho }],
 *          grupos: [{ de, ate, t }]  (linha de cima do cabeçalho),
 *          linhas: [{ c: [texto], sub: "Subtítulo do grupo", total: true, pend: [bool], attr }] }
 *   al "V" = alinhado pela vírgula (coluna com casas diferentes); "D"/"V"/"C" trocam zero por traço.
 * ===================================================================== */
(function (global) {
  "use strict";
  var COR = { tinta: "#1f2328", cinza: "#6b7280", fio: "#b8bec6", pend: "#c00000" };
  var PADX = 1.3, LH = 1.34;
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function escreve(D, x, y, s, h, o) {
    o = o || {}; var q = { al: o.al, meio: true, peso: o.forte ? 0.7 : 0, cor: o.cor || COR.tinta, attr: (o.attr || "") + ' data-cam="' + (o.cor === COR.pend ? "ELE-PEND" : "ELE-TEXTO") + '"' };
    return D.texto(x, y, s, h, q);
  }
  function fio(D, x1, x2, y, cam) { D.linha(x1, y, x2, y, cam, ' data-cam="' + cam + '"'); }
  function ehZero(s) { return /^0(,0+)?(\s*(W|VA|A|m|un|%))?$/.test(s); }
  /* o negrito do Arial é ~7% mais largo que o medido pela letra fina */
  function larg(A0, s, h, forte) { return A0.largTexto(s, h) * (forte ? 1.09 : 1.02); }
  function quebra(A0, s, h, w, forte) {
    var out = []; txt(s).split("\n").forEach(function (p) { A0.quebrar(p, h, w / (forte ? 1.09 : 1.02)).forEach(function (l) { out.push(l); }); });
    return out.length ? out : [""];
  }
  /* larguras: nenhuma palavra ou número pode ficar maior que a coluna; o que falta sai da coluna de texto mais larga */
  function larguras(A0, t, h) {
    var cols = t.cols, fr = cols.every(function (c) { return !(c.w > 1); }), W = t.w;
    var ws = cols.map(function (c) { return fr ? c.w * W : c.w; });
    if (!fr) W = ws.reduce(function (a, b) { return a + b; }, 0);
    var min = cols.map(function (c, i) {
      var m = 0;
      (txt(c.t) + " " + txt(c.un)).split(/\s+/).forEach(function (p) { if (p) m = Math.max(m, larg(A0, p, h, true) + (c.marca ? 2.2 : 0)); });
      arr(t.linhas).forEach(function (l) { if (l.sub != null) return; txt(l.c[i]).split(/\s+/).forEach(function (p) { if (p) m = Math.max(m, larg(A0, p, h, l.total)); }); });
      return m + 2 * PADX + 0.3;
    });
    var falta = 0; ws.forEach(function (w, i) { if (w < min[i]) { falta += min[i] - w; ws[i] = min[i]; } });
    var volta = 0;
    while (falta > 0.01 && volta++ < 40) {
      var best = -1, sobra = 0;
      cols.forEach(function (c, i) { var s = ws[i] - min[i]; if (c.al === "E" && s > sobra) { sobra = s; best = i; } });
      if (best < 0) cols.forEach(function (c, i) { var s = ws[i] - min[i]; if (s > sobra) { sobra = s; best = i; } });
      if (best < 0) break;
      var tira = Math.min(sobra, falta); ws[best] -= tira; falta -= tira;
    }
    return ws;
  }
  function desenhar(D, A0, x, y, t) {
    var h = t.h || 2.2, lh = h * LH, cam = t.cam || "ELE-TAB-FIO", cols = t.cols, ws = larguras(A0, t, h), xs = [x], i;
    for (i = 0; i < ws.length; i++) xs.push(xs[i] + ws[i]);
    var xf = xs[xs.length - 1];
    function ax(al, i0, i1) { return al === "D" || al === "V" ? xs[i1 + 1] - PADX : al === "C" ? (xs[i0] + xs[i1 + 1]) / 2 : xs[i0] + PADX; }
    function an(al) { return al === "D" || al === "V" ? "D" : al === "C" ? "C" : "E"; }
    if (t.titulo) {
      quebra(A0, t.titulo, 3.0, xf - x, true).forEach(function (s, k) { escreve(D, x, y + 2.1 + k * 4, s, 3.0, { forte: true }); if (k) y += 4; });
      y += 5.0; fio(D, x, xf, y, "ELE-TAB-FORTE"); y += 0.6;
    }
    if (arr(t.grupos).length) {
      t.grupos.forEach(function (g) {
        escreve(D, (xs[g.de] + xs[g.ate + 1]) / 2, y + 2.2, g.t, h, { al: "C", forte: true });
        fio(D, xs[g.de] + 0.8, xs[g.ate + 1] - 0.8, y + 4.2, cam);
      });
      y += 4.4;
    }
    if (cols.some(function (c) { return c.t || c.un; })) {
      var nomes = cols.map(function (c, k) { return c.t ? quebra(A0, c.t, h, ws[k] - 2 * PADX - (c.marca ? 2.2 : 0), true) : []; });
      var nl = Math.max.apply(null, nomes.map(function (q) { return q.length; }).concat([1])), temUn = cols.some(function (c) { return c.un; });
      var hc = nl * lh + (temUn ? 2.0 * LH : 0) + 1.4, base = y + hc - 0.7;
      cols.forEach(function (c, k) {
        var xx = ax(c.al, k, k), al = an(c.al), yb = base - (temUn ? 2.0 * LH : 0);
        /* o nome antes da unidade: quem lê o SVG (e a busca no PDF) acha "Fluxo (lm)" junto */
        nomes[k].forEach(function (s0, q) { escreve(D, xx, yb - lh / 2 - (nomes[k].length - 1 - q) * lh, s0, h, { al: al, forte: true }); });
        if (c.un) escreve(D, xx, base - 2.0 * LH / 2, c.un, 2.0, { al: al, cor: COR.cinza });
        if (c.marca && nomes[k].length) {
          var wt = larg(A0, nomes[k][0], h, true), xm = al === "D" ? xx - wt - 1.3 : al === "C" ? xx - wt / 2 - 1.3 : xx - 0.4;
          D.ponto(xm, yb - lh / 2 - (nomes[k].length - 1) * lh, 0.75, c.marca);
        }
      });
      y += hc; fio(D, x, xf, y, "ELE-TAB-FORTE");
    }
    /* a casa decimal de cada coluna "V": o que vem depois da vírgula ocupa o mesmo espaço em todas as linhas */
    var frac = cols.map(function (c, k) {
      if (c.al !== "V") return 0; var m = 0;
      arr(t.linhas).forEach(function (l) { if (l.sub != null) return; var s = txt(l.c[k]), p = s.indexOf(","); if (p >= 0) m = Math.max(m, A0.largTexto(s.slice(p), h)); });
      return m;
    });
    arr(t.linhas).forEach(function (l, il) {
      if (l.sub != null) {
        var ls = quebra(A0, l.sub, h, xf - x - 2 * PADX, true), hs = ls.length * lh + 2.2;
        ls.forEach(function (s, q) { escreve(D, x + PADX, y + 1.5 + lh / 2 + q * lh, s, h, { forte: true }); });
        y += hs; fio(D, x, xf, y, cam); return;
      }
      if (l.total && il) fio(D, x, xf, y, "ELE-TAB-FORTE");
      var cels = cols.map(function (c, k) {
        var s = txt(l.c[k]); if (c.al && c.al !== "E" && ehZero(s)) s = "-";
        return s === "" ? [] : quebra(A0, s, h, ws[k] - 2 * PADX + 0.2, l.total);
      });
      var n = Math.max.apply(null, cels.map(function (q) { return q.length; }).concat([1])), hr = n * lh + 1.3;
      if (l.marca) D.ponto(xs[0] + PADX + 0.8, y + hr / 2, 0.8, l.marca);   /* a cor do condutor é um ponto, não a célula pintada */
      cels.forEach(function (q, k) {
        var c = cols[k], xx = ax(c.al, k, k), al = an(c.al), pend = l.pend && l.pend[k];
        if (l.marca && !k) xx += 2.6;
        q.forEach(function (s, j) {
          var xv = xx;
          if (c.al === "V") { var p = s.indexOf(","); xv = xx - (frac[k] - (p >= 0 ? A0.largTexto(s.slice(p), h) : 0)); }
          escreve(D, xv, y + hr / 2 + (j - (q.length - 1) / 2) * lh, s, h, { al: al, forte: l.total, cor: pend ? COR.pend : l.cor, attr: j ? "" : l.attr });
        });
      });
      y += hr;
      if (!l.total) fio(D, x, xf, y, cam); else fio(D, x, xf, y, "ELE-TAB-FORTE");
    });
    return y;
  }
  var EleTabela = { VERSAO: 1, desenhar: desenhar, larguras: larguras, COR: COR, PADX: PADX };
  global.EleTabela = EleTabela;
  if (typeof module !== "undefined" && module.exports) module.exports = EleTabela;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
