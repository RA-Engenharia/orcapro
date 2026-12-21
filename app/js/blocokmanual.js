/* =====================================================================
 * blocokmanual.js — MANUAL DE MONTAGEM da edificação em Blocok (livro
 * enxuto A3 paisagem), gerado a partir do resultado do BlocokCalc.calcular.
 * Motor PURO, ES5, sem DOM e sem biblioteca externa (Node e navegador).
 *
 *   BlocokManual.gerar(resultado, opcoes) → { ok, html, paginas, avisos }
 *
 * MOLDE APROVADO pelo Rogério (livro enxuto do Quiosque, js/madmanual.js):
 * capa, sumário, como ler, UMA ETAPA POR PÁGINA, 3 a 5 frases por etapa,
 * ilustração grande e limpa, tabela resumida no fim. O livro "poluído" foi
 * reprovado — não acrescentar texto, tabela ou nota além do que está aqui.
 *
 * AS 10 ETAPAS (ordem da obra): 1 fundação e esperas · 2 marcação · 3
 * primeira fiada · 4 fiadas seguintes com amarração · 5 cantos e encontros
 * em T · 6 vergas e contravergas · 7 pilaretes e cinta · 8 instalações · 9
 * tratamento de juntas (sequência do vídeo oficial de 11/06/2026, a mesma
 * de BlocokExec.montagem) · 10 acabamento.
 *
 * ILUSTRAÇÕES: elevação SVG da parede de MAIOR número de peças do
 * resultado, peças numeradas (a numeração da prancha), a MESMA escala e o
 * mesmo recorte em todas as páginas; peças e faixas da etapa em cor, o já
 * montado em cinza, o que ainda não foi montado tracejado. A etapa 8 usa o
 * corte da peça com o tubo máximo de cada espessura (CATALOGO.tuboMax).
 *
 * MAIS PERTO DA OBRA REAL (14/10/2026, pedido do Rogério): a sequência segue
 * a casa de Itacaré/BA construída com Blocok — MARTINS et al., Brazilian
 * Journal of Development v. 10 n. 11, 2024, DOI 10.34117/bjdv10n11-037 — e o
 * site oficial (blocok.vercel.app): 3 fiadas até a laje e equipe de 3 (p. 8);
 * juntas com AC3, massa corrida fina e cerâmica direto na placa (p. 9 e 10);
 * furo no EPS com tubo de PVC e rasgo com serra (p. 10); EPS retraído, placa
 * como fôrma, vergas e contravergas embutidas (p. 10 e 11); junta de 1,5 cm
 * (quadro não oficial). Escolha da RA vai marcada "(recomendação RA)":
 * soprador térmico no lugar do maçarico (o EPS solta fumaça: ventilação e
 * EPI), divisão da equipe, fechamento do rasgo e argamassa colante AC-III.
 *
 * NADA INVENTADO: quantidades vêm de resultado.paredes[i].pag.quant e de
 * resultado.consolidado; o que não está nos dados aparece como "[a definir]"
 * (vermelho); consumo de argamassa, de tratamento de junta e fiadas por dia
 * são do fabricante ainda não publicado e saem marcados "estimado".
 * opcoes: obra { nome, cliente, local } · documento { numero, revisao, data }
 *         · responsavel { nome, abrev, conselho, crea, empresa }.
 * Teste: node tools/test-blocokmanual.js
 * ===================================================================== */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory(require("./blocokexec.js"), require("./blocokfabrica.js"), require("./blocokmarca.js"));
  else root.BlocokManual = factory(root.BlocokExec, root.BlocokFabrica, root.BlocokMarca);
})(typeof self !== "undefined" ? self : this, function (BlocokExec, BlocokFabrica, BlocokMarca) {
  "use strict";

  var NB = String.fromCharCode(160);
  var PH = '<span class="ph">[a definir]</span>';
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) {
    if (!fin(v)) return null;
    c = c == null ? 2 : c;
    var s = Math.abs(v).toFixed(c), p = s.split("."), i = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (v < 0 && Number(s) !== 0 ? "−" : "") + i + (p.length > 1 ? "," + p[1] : "");
  }
  function N(v, c, u) { var s = br(v, c); return s == null ? PH : s + (u ? NB + u : ""); }
  function T(v) {
    if (v == null || v === "" || (typeof v === "number" && !isFinite(v))) return PH;
    var s = String(v);
    return /^\[.*\]$/.test(s) ? '<span class="ph">' + esc(s) + "</span>" : esc(s);
  }
  function f1(n) { return (Math.round(n * 10) / 10).toString(); }
  var CAT = BlocokExec.CATALOGO, DIR = BlocokExec.DIRETRIZ;

  /* ----------------------------------------------------------------- CSS */
  var A = "#00406A", MARROM = "#6F5F48", VERDE = "#3F7818", AREIA = "#A89868", LARANJA = "#c8761a";
  var CSS = [
    "@page { size: 420mm 297mm; margin: 0 }",
    "* { box-sizing: border-box }",
    "body { margin: 0; font-family: 'Segoe UI', Arial, sans-serif; color: #1d2a33; -webkit-print-color-adjust: exact; print-color-adjust: exact }",
    ".pg { width: 420mm; height: 297mm; position: relative; overflow: hidden; page-break-after: always; break-after: page; background: #fff }",
    ".mold { position: absolute; left: 12mm; top: 8mm; width: 396mm; height: 281mm; border: .35mm solid " + A + "; pointer-events: none }",
    ".rod { position: absolute; left: 12mm; top: 269mm; width: 396mm; height: 20mm; border-top: .35mm solid " + A + "; display: flex; align-items: stretch }",
    ".rod > div { border-right: .2mm solid #b8c4cc; padding: 1.6mm 3mm; display: flex; flex-direction: column; justify-content: center }",
    ".rod .lg { width: 46mm; font-size: 7.5pt; font-weight: 700; color: " + A + "; line-height: 1.15 }",
    ".rod .tt { flex: 1 } .rod .obra { font-size: 7.2pt; letter-spacing: .35mm; color: " + MARROM + "; text-transform: uppercase }",
    ".rod .tit { font-size: 12pt; font-weight: 700; color: " + A + "; margin-top: .6mm }",
    ".rod .sec { width: 54mm; font-size: 7.5pt; color: #3d4b55 } .rod .sec b { color: " + VERDE + " }",
    ".rod .doc { width: 78mm; font-size: 7.2pt; color: #3d4b55; line-height: 1.35 }",
    ".rod .np { width: 26mm; border-right: 0; align-items: center; background: " + A + "; color: #fff } .rod .np b { font-size: 20pt; line-height: 1 } .rod .np small { font-size: 7pt; opacity: .85 }",
    ".cont { position: absolute; left: 20mm; top: 13mm; width: 380mm; height: 252mm }",
    "h1 { font-size: 21pt; color: " + A + "; margin: 0 0 2mm 0; font-weight: 700; line-height: 1.1 }",
    "h1 small { display: block; font-size: 8.5pt; color: " + MARROM + "; letter-spacing: .6mm; text-transform: uppercase; font-weight: 600; margin-bottom: 1mm }",
    "h2 { font-size: 10.5pt; color: " + A + "; margin: 2.6mm 0 1.2mm 0; border-bottom: .3mm solid " + AREIA + "; padding-bottom: .5mm }",
    "p, li { font-size: 10.4pt; line-height: 1.42; margin: 0 0 1.6mm 0 } ul, ol { margin: 0 0 1.4mm 0; padding-left: 5mm }",
    "table { border-collapse: collapse; width: 100% }",
    "th { background: " + A + "; color: #fff; font-size: 8.2pt; font-weight: 600; padding: 1mm 1.5mm; text-align: left; border: .2mm solid " + A + " }",
    "td { font-size: 8.8pt; padding: .8mm 1.5mm; border: .2mm solid #c9d2d8; vertical-align: top } tr:nth-child(even) td { background: #f3f6f8 }",
    "td.n, th.n { text-align: right; white-space: nowrap } .tot td { font-weight: 700; background: #e7edf1 !important }",
    ".box { border: .3mm solid " + AREIA + "; background: #faf7f0; padding: 1.8mm 3mm; margin: 2mm 0; font-size: 9.2pt; line-height: 1.4 }",
    ".aten { border-left: 1.2mm solid " + LARANJA + "; background: #fdf3e6; padding: 1.6mm 3mm; margin: 2mm 0; font-size: 9.2pt; line-height: 1.4 } .aten b { color: #8a4b0f }",
    ".ph { color: #b3261e; font-weight: 600 } .est { color: #8a5a00; font-size: 8pt; font-style: italic } .rec { color: " + VERDE + "; font-size: 8.5pt; font-weight: 600; white-space: nowrap }",
    ".etapa-cab { position: absolute; left: 20mm; top: 12mm; width: 380mm; height: 20mm; display: flex; align-items: center; gap: 5mm }",
    ".etapa-cab .num { width: 20mm; height: 20mm; border-radius: 50%; background: " + A + "; color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none }",
    ".etapa-cab .num small { font-size: 6.5pt; letter-spacing: .4mm; line-height: 1 } .etapa-cab .num b { font-size: 19pt; line-height: 1.05 }",
    ".etapa-cab h1 { margin: 0; font-size: 21pt } .etapa-cab .sub { font-size: 10pt; color: #3d4b55; margin-top: .8mm }",
    ".ilus { position: absolute; left: 20mm; top: 35mm; width: 380mm; height: 128mm; border: .25mm solid #d5dde3; border-radius: 1.5mm; background: #fff; padding: 1mm }",
    ".ilus svg { width: 100%; height: 100%; display: block }",
    ".txt { position: absolute; left: 20mm; top: 167mm; width: 232mm; height: 84mm } .txt p { font-size: 12pt; line-height: 1.45; margin-bottom: 2.4mm } .txt li { font-size: 11pt }",
    ".qt { position: absolute; left: 258mm; top: 167mm; width: 142mm; height: 84mm }",
    ".legenda-fixa { position: absolute; left: 20mm; top: 253mm; width: 380mm; height: 14mm; border-top: .25mm solid " + AREIA + "; padding-top: 1.3mm; display: flex; flex-wrap: wrap; align-content: flex-start; gap: .7mm 4mm }",
    ".legenda-fixa div { display: flex; align-items: center; gap: 1.4mm; font-size: 7.4pt; color: #3d4b55; white-space: nowrap }",
    ".legenda-fixa i, .legenda i { display: inline-block; width: 6mm; height: 3.4mm; border: .2mm solid #666; flex: none }",
    ".legenda { display: flex; flex-wrap: wrap; gap: 2mm 5mm } .legenda div { display: flex; align-items: center; gap: 2mm; font-size: 9.4pt; width: 47% } .legenda i { width: 9mm; height: 5.4mm }",
    ".capa .faixa { position: absolute; left: 0; top: 0; width: 118mm; height: 297mm; background: linear-gradient(180deg, " + A + " 0%, #0b3150 100%) }",
    ".capa .faixa .l1 { position: absolute; left: 18mm; top: 20mm; width: 82mm; background: #fff; border-radius: 3mm; padding: 6mm; text-align: center; color: " + A + "; font-weight: 700; font-size: 13pt; line-height: 1.3 }",
    ".capa .faixa .rod2 { position: absolute; left: 18mm; bottom: 18mm; width: 86mm; color: #dfe9ef; font-size: 8.4pt; line-height: 1.5 }",
    ".capa .lin { position: absolute; left: 118mm; top: 0; width: 3mm; height: 297mm; background: " + AREIA + " } .capa .lin2 { position: absolute; left: 122.5mm; top: 0; width: 1mm; height: 297mm; background: " + VERDE + " }",
    ".capa .tx { position: absolute; left: 140mm; top: 22mm; width: 262mm } .capa .sup { font-size: 10.5pt; letter-spacing: 1.2mm; color: " + MARROM + "; text-transform: uppercase; font-weight: 600 }",
    ".capa .t1 { font-size: 36pt; font-weight: 800; color: " + A + "; line-height: 1.04; margin: 4mm 0 3mm 0 } .capa .t2 { font-size: 13.5pt; color: #3d4b55; line-height: 1.3 }",
    ".capa .hero { position: absolute; left: 134mm; top: 92mm; width: 270mm; height: 130mm }",
    ".capa .t3 { position: absolute; left: 140mm; top: 228mm; width: 262mm; font-size: 9pt; color: #3d4b55; line-height: 1.5; border-top: .4mm solid " + AREIA + "; padding-top: 3mm }",
    ".capa .rv { position: absolute; left: 140mm; bottom: 12mm; display: flex; gap: 4mm } .capa .rv div { border: .35mm solid " + A + "; padding: 1.8mm 4mm; font-size: 8.3pt; color: " + A + " } .capa .rv b { display: block; font-size: 12.5pt }",
    ".sum { column-count: 2; column-gap: 12mm } .sum .s { break-after: avoid }",   /* 31 páginas no sumário: em uma coluna passava do rodapé */
    ".sum .s { font-size: 12pt; color: " + A + "; font-weight: 700; margin: 4mm 0 1.5mm 0 }",
    ".sum .i { break-inside: avoid; display: flex; align-items: center; font-size: 11.5pt; line-height: 1.7 } .sum .i span { flex: 1; border-bottom: .2mm dotted #9aa; margin: 0 2mm 1.4mm 0 } .sum .i b { color: " + A + "; min-width: 9mm; text-align: right }",
    ".chip { display: inline-block; background: " + A + "; color: #fff; font-weight: 700; font-size: 8pt; padding: .4mm 1.6mm; border-radius: 1mm; margin: 0 1mm .5mm 0 }",
    "svg text { font-family: 'Segoe UI', Arial, sans-serif }",
    ".pc { stroke-width: .8 } .pc.fut { fill: #fff; stroke: #c3ccd2; stroke-dasharray: 4 3 } .pc.feito { fill: #dde1e4; stroke: #aeb7bd } .pc.alvo { fill: #bcd9ee; stroke: " + A + "; stroke-width: 1.2 }",
    ".pc.alvoB { fill: #ecdcb8; stroke: " + MARROM + "; stroke-width: 1.2 } .pc.alvoL { fill: #f8dcb6; stroke: " + LARANJA + "; stroke-width: 1.6 } .pc.junta { fill: #eef1f3; stroke: " + LARANJA + "; stroke-width: 2.4 } .pc.pronta { fill: #eef3f7; stroke: #b9c6cf }",
    ".nr { text-anchor: middle; dominant-baseline: central; font-weight: 700 } .nr.alvo { fill: " + A + " } .nr.feito { fill: #8b969d } .nr.fut { fill: #b9c2c8 }",
    ".vao { fill: #fff; stroke: #55616a; stroke-width: 1.2 } .vaoT { font-size: 10px; fill: #55616a; font-weight: 700 }",
    ".rf-pil { fill: rgba(63,120,24,.38); stroke: " + VERDE + "; stroke-width: 1.4 } .rf-verga { fill: rgba(200,118,26,.42); stroke: " + LARANJA + "; stroke-width: 1.4 } .rf-cinta { fill: rgba(111,95,72,.45); stroke: " + MARROM + "; stroke-width: 1.4 }",
    ".rf-off { fill: none; stroke: #aeb7bd; stroke-width: .8; stroke-dasharray: 3 2 }",
    ".fund { fill: #d9dde0; stroke: #8b969d; stroke-width: 1 } .fund.alvo { fill: #bcd9ee; stroke: " + A + "; stroke-width: 1.6 }",
    ".aco { stroke: #1d2a33; stroke-width: 1.1; fill: none } .espera { stroke: " + VERDE + "; stroke-width: 3; fill: none }",
    ".marca { stroke: " + A + "; stroke-width: 1.6 } .marcaP { stroke: " + VERDE + "; stroke-width: 2 } .eixo { stroke: " + A + "; stroke-width: 1; stroke-dasharray: 10 3 2 3 }",
    ".esc { stroke: #55616a; stroke-width: 1.4; stroke-dasharray: 3 2 } .grampo { stroke: " + LARANJA + "; stroke-width: 2.4 }",
    ".tl { font-size: 11px; fill: #3d4b55 } .tl.b { font-weight: 700; fill: " + A + " } .tl.s { font-size: 9px } .tl.v { fill: " + VERDE + "; font-weight: 700 }",
    ".elv svg { width: 100%; height: 100%; display: block }",
    ".chipc { display: inline-block; width: 8mm; height: 4.4mm; border: .3mm solid #666; vertical-align: middle }",
    ".pcz { display: inline-block; border: .3mm solid #666; border-radius: .8mm; font-size: 8.2pt; padding: .3mm 1.6mm; margin: 0 .8mm .8mm 0; line-height: 1.2 } .pcz b { margin-left: 1.4mm; font-size: 7.4pt }",
    ".wm { position: absolute; left: 60mm; top: 56mm; width: 300mm; height: 180mm; background-repeat: no-repeat; background-position: center; background-size: contain; opacity: .07; pointer-events: none }",
    ".rod .lg img { height: 7mm; margin-top: 1mm; display: block }",
    ".capa .faixa .l1 img { width: 70mm; display: block; margin: 3mm auto 0 }",
    ".sec-face { fill: #cdb98d; stroke: #6F5F48; stroke-width: .6 } .sec-eps { fill: #f4f4f4; stroke: #8b969d; stroke-width: .6 } .sec-tubo { fill: #fff; stroke: " + A + "; stroke-width: 1.2 }"
  ].join("\n");

  /* ----------------------------------------------------------- geometria */
  var PADX = 0.55, PADT = 0.5, FUNDH = 0.25, PADB = 0.12;
  function escolher(paredes) {
    var melhor = null;
    paredes.forEach(function (w) { var n = arr(obj(w.pag).pecas).length; if (!melhor || n > arr(obj(melhor.pag).pecas).length) melhor = w; });
    return melhor;
  }
  function limites(pg) {
    var x0 = Infinity, x1 = -Infinity;
    arr(pg.pecas).forEach(function (p) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x + p.w); });
    var rf = obj(pg.reforcos);
    [].concat(arr(rf.pilaretes), arr(rf.vergas), arr(rf.contravergas), arr(rf.cintas)).forEach(function (f) { x0 = Math.min(x0, f.x); x1 = Math.max(x1, f.x + f.w); });
    if (!isFinite(x0)) { x0 = 0; x1 = pg.comprimento || 1; }
    return { x0: Math.min(x0, 0), x1: Math.max(x1, pg.comprimento || 0) };
  }
  function mkCam(pg) {
    var L = limites(pg), H = pg.altura || 2.75;
    var c = { x0: L.x0, x1: L.x1, H: H };
    c.W = (L.x1 - L.x0 + 2 * PADX) * 100; c.Hh = (H + PADT + FUNDH + PADB) * 100;
    c.sx = function (x) { return (x - c.x0 + PADX) * 100; };
    c.sy = function (y) { return (H - y + PADT) * 100; };
    return c;
  }
  function retR(cam, x, y, w, h, cls, extra) {
    return '<rect class="' + cls + '" x="' + f1(cam.sx(x)) + '" y="' + f1(cam.sy(y + h)) + '" width="' + f1(w * 100) + '" height="' + f1(h * 100) + '"' + (extra || "") + "/>";
  }
  function pecaPath(cam, pc, cls) {
    var x = cam.sx(pc.x), y = cam.sy(pc.y + pc.h), w = pc.w * 100, h = pc.h * 100;
    var d = "M" + f1(x) + " " + f1(y) + "h" + f1(w) + "v" + f1(h) + "h" + f1(-w) + "z";
    arr(pc.furos).forEach(function (f) { d += "M" + f1(cam.sx(f.x)) + " " + f1(cam.sy(f.y + f.h)) + "h" + f1(f.w * 100) + "v" + f1(f.h * 100) + "h" + f1(-f.w * 100) + "z"; });
    return '<path class="pc ' + cls + '" fill-rule="evenodd" d="' + d + '"/>';
  }
  function pontoNumero(pc) {
    var cands = [[0.5, 0.5], [0.5, 0.78], [0.5, 0.22], [0.78, 0.5], [0.22, 0.5], [0.78, 0.78], [0.22, 0.22]];
    for (var i = 0; i < cands.length; i++) {
      var px = pc.x + pc.w * cands[i][0], py = pc.y + pc.h * cands[i][1], dentro = false;
      arr(pc.furos).forEach(function (f) { if (px > f.x - 0.03 && px < f.x + f.w + 0.03 && py > f.y - 0.05 && py < f.y + f.h + 0.05) dentro = true; });
      if (!dentro) return [px, py];
    }
    return [pc.x + pc.w / 2, pc.y + pc.h / 2];
  }

  /* estado de cada peça por etapa */
  function estadoPeca(et, pc, pg, pontas) {
    var nf = arr(pg.fiadas).length;
    switch (et) {
      case 1: case 2: return "fut";
      case 3: return pc.fiada === 1 ? "alvo" : "fut";
      case 4: return pc.fiada === 1 ? "feito" : (pc.tipo === "recorte-L" ? "alvoL" : "alvo");
      case 5: return pontas[pc.cod] ? (pc.fiada % 2 ? "alvo" : "alvoB") : "feito";
      case 9: return "junta";
      case 10: return "pronta";
      default: return nf ? "feito" : "feito";
    }
  }

  function elevacao(cam, pg, et, o) {
    o = o || {};
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + f1(cam.W) + " " + f1(cam.Hh) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc("Elevação da parede " + (pg.id || "")) + '">';
    var rf = obj(pg.reforcos), pecas = arr(pg.pecas), fiadas = arr(pg.fiadas);
    // pontas de cada fiada (cantos / encontros)
    var pontas = {};
    fiadas.forEach(function (fi) {
      var l = pecas.filter(function (p) { return p.fiada === fi.n; }).sort(function (a, b) { return a.x - b.x; });
      if (l.length) { pontas[l[0].cod] = true; pontas[l[l.length - 1].cod] = true; }
    });
    // fundação
    s += retR(cam, cam.x0 - 0.25, -FUNDH, cam.x1 - cam.x0 + 0.5, FUNDH, "fund" + (et === 1 ? " alvo" : ""));
    s += '<text class="tl s" x="' + f1(cam.sx(cam.x0 - 0.2)) + '" y="' + f1(cam.sy(-FUNDH * 0.45)) + '">fundação</text>';
    // peças
    pecas.forEach(function (pc) {
      var cls = o.estado ? o.estado(pc) : estadoPeca(et, pc, pg, pontas);
      s += pecaPath(cam, pc, cls);
    });
    // reforços (antes dos números, depois das peças)
    var pils = arr(rf.pilaretes), vgs = arr(rf.vergas), cvs = arr(rf.contravergas), cts = arr(rf.cintas);
    function faixa(f, cls) { return retR(cam, f.x, f.y, f.w, f.h, cls); }
    if (et === 6) { vgs.concat(cvs).forEach(function (f) { s += faixa(f, "rf-verga"); }); pils.concat(cts).forEach(function (f) { s += faixa(f, "rf-off"); }); }
    if (et === 7) { pils.forEach(function (f) { s += faixa(f, "rf-pil"); }); cts.forEach(function (f) { s += faixa(f, "rf-cinta"); }); vgs.concat(cvs).forEach(function (f) { s += faixa(f, "rf-off"); }); }
    if (et === 10 || et === 9) { /* sem reforço em destaque */ }
    // números
    if (et !== 10) pecas.forEach(function (pc) {
      var cls = o.estado ? o.estado(pc) : estadoPeca(et, pc, pg, pontas);
      var k = cls === "alvo" || cls === "alvoB" || cls === "alvoL" ? "alvo" : (cls === "fut" ? "fut" : "feito");
      var pt = pontoNumero(pc), fs = pc.w < 0.3 ? 8 : 11;
      s += '<text class="nr ' + k + '" font-size="' + fs + '" x="' + f1(cam.sx(pt[0])) + '" y="' + f1(cam.sy(pt[1])) + '">' + esc(pc.n) + "</text>";
    });
    // vãos
    arr(pg.vaos).forEach(function (v) {
      s += retR(cam, v.x, v.y, v.w, v.h, "vao");
      s += '<text class="vaoT" text-anchor="middle" x="' + f1(cam.sx(v.x + v.w / 2)) + '" y="' + f1(cam.sy(v.y + v.h / 2)) + '" dominant-baseline="central">' + esc(v.id) + "</text>";
    });
    // fiadas à esquerda
    fiadas.forEach(function (fi) { s += '<text class="tl s" text-anchor="end" x="' + f1(cam.sx(cam.x0 - 0.06)) + '" y="' + f1(cam.sy(fi.y + fi.h / 2)) + '" dominant-baseline="central">' + fi.n + "ª</text>"; });
    // detalhes por etapa
    if (et === 1) {
      pils.filter(function (p) { return p.dono !== false; }).forEach(function (p) {
        var cx = p.x + p.w / 2, ep = obj(pg.cfg).pilarete ? obj(pg.cfg).pilarete.esperaFundacao : 0.5;
        [-0.05, 0.05].forEach(function (dx) { s += '<line class="espera" x1="' + f1(cam.sx(cx + dx)) + '" y1="' + f1(cam.sy(-FUNDH * 0.8)) + '" x2="' + f1(cam.sx(cx + dx)) + '" y2="' + f1(cam.sy(ep)) + '"/>'; });
        s += '<text class="tl v" text-anchor="middle" x="' + f1(cam.sx(cx)) + '" y="' + f1(cam.sy(ep) - 5) + '">' + esc(p.id) + "</text>";
      });
    }
    if (et === 2) {
      s += '<line class="eixo" x1="' + f1(cam.sx(cam.x0 - 0.2)) + '" y1="' + f1(cam.sy(0)) + '" x2="' + f1(cam.sx(cam.x1 + 0.2)) + '" y2="' + f1(cam.sy(0)) + '"/>';
      arr(pg.vaos).forEach(function (v) {
        [v.x, v.x + v.w].forEach(function (x) { s += '<line class="marca" x1="' + f1(cam.sx(x)) + '" y1="' + f1(cam.sy(0)) + '" x2="' + f1(cam.sx(x)) + '" y2="' + f1(cam.sy(0.14)) + '"/>'; });
        s += '<text class="tl b" text-anchor="middle" x="' + f1(cam.sx(v.x + v.w / 2)) + '" y="' + f1(cam.sy(0.07)) + '" dominant-baseline="central">' + esc(v.id) + "</text>";
      });
      pils.filter(function (p) { return p.dono !== false; }).forEach(function (p) {
        var cx = p.x + p.w / 2;
        s += '<line class="marcaP" x1="' + f1(cam.sx(cx)) + '" y1="' + f1(cam.sy(0)) + '" x2="' + f1(cam.sx(cx)) + '" y2="' + f1(cam.sy(0.45)) + '"/><text class="tl v" text-anchor="middle" x="' + f1(cam.sx(cx)) + '" y="' + f1(cam.sy(0.45) - 4) + '">' + esc(p.id) + "</text>";
      });
    }
    if (et === 5) {
      arr(rf.ligacoes).forEach(function (l) {
        var xe = l.lado === "ini" ? 0 : pg.comprimento, d = l.lado === "ini" ? 1 : -1, anc = l.ancoragem || DIR.ancoragemLigacao;
        fiadas.forEach(function (fi) { s += '<line class="grampo" x1="' + f1(cam.sx(xe)) + '" y1="' + f1(cam.sy(fi.y + fi.h / 2)) + '" x2="' + f1(cam.sx(xe + d * anc)) + '" y2="' + f1(cam.sy(fi.y + fi.h / 2)) + '"/>'; });
      });
    }
    if (et === 6) {
      vgs.forEach(function (v) {
        var vo = arr(pg.vaos).filter(function (x) { return x.id === v.vao; })[0];
        if (!vo) return;
        [0.15, 0.5, 0.85].forEach(function (k) { var x = vo.x + vo.w * k; s += '<line class="esc" x1="' + f1(cam.sx(x)) + '" y1="' + f1(cam.sy(vo.y)) + '" x2="' + f1(cam.sx(x)) + '" y2="' + f1(cam.sy(v.y)) + '"/>'; });
      });
    }
    if (et === 7) {
      pils.forEach(function (p) { var cx = p.x + p.w / 2; [-0.05, 0.05].forEach(function (dx) { s += '<line class="aco" x1="' + f1(cam.sx(cx + dx)) + '" y1="' + f1(cam.sy(p.y + 0.03)) + '" x2="' + f1(cam.sx(cx + dx)) + '" y2="' + f1(cam.sy(p.y + p.h - 0.03)) + '"/>'; }); });
      cts.forEach(function (c) { [0.04, c.h - 0.04].forEach(function (dy) { s += '<line class="aco" x1="' + f1(cam.sx(c.x + 0.03)) + '" y1="' + f1(cam.sy(c.y + dy)) + '" x2="' + f1(cam.sx(c.x + c.w - 0.03)) + '" y2="' + f1(cam.sy(c.y + dy)) + '"/>'; }); });
    }
    s += '<text class="tl b" x="' + f1(cam.sx(cam.x0 - 0.2)) + '" y="14">' + esc("Parede " + (pg.id || "") + (pg.nome ? " — " + pg.nome : "") + " · elevação, sem escala numérica") + "</text>";
    return s + "</svg>";
  }

  /* corte das peças com o tubo máximo (etapa 8) — escala fixa: 1 cm = 10 unidades */
  function cortes(espAtual) {
    var ks = Object.keys(CAT).sort(function (a, b) { return a - b; }), K = 10, x = 60, s = "", alt = 150;
    ks.forEach(function (k) {
      var c = CAT[k], e = c.esp * 100 * K, face = 1.5 * K, nuc = e - 2 * face;
      var g = '<g transform="translate(' + x + ',60)">';
      g += '<rect class="sec-face" x="0" y="0" width="' + f1(face) + '" height="' + alt + '"/><rect class="sec-eps" x="' + f1(face) + '" y="0" width="' + f1(nuc) + '" height="' + alt + '"/><rect class="sec-face" x="' + f1(face + nuc) + '" y="0" width="' + f1(face) + '" height="' + alt + '"/>';
      var d = Math.min(c.tuboMax / 10 * K, nuc - 2);
      g += '<circle class="sec-tubo" cx="' + f1(e / 2) + '" cy="' + f1(alt / 2) + '" r="' + f1(d / 2) + '"/>';
      g += '<text class="tl b" text-anchor="middle" x="' + f1(e / 2) + '" y="' + (alt + 30) + '" font-size="17">' + (espAtual === +k ? "● " : "") + "peça de " + k + " cm</text>";
      g += '<text class="tl" text-anchor="middle" x="' + f1(e / 2) + '" y="' + (alt + 52) + '" font-size="15">tubo máx. ' + c.tuboMax + " mm</text>";
      g += '<text class="tl s" text-anchor="middle" x="' + f1(e / 2) + '" y="' + (alt + 72) + '" font-size="13">núcleo de EPS ' + br(c.nucleo * 100, 0) + " cm</text></g>";
      s += g; x += Math.max(e, 190) + 90;
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (x - 30) + ' 300" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Corte das peças com o tubo máximo por espessura">' + '<text class="tl b" x="60" y="30" font-size="16">Corte horizontal da parede, na mesma escala: faces de 1,5 cm, núcleo de EPS e o maior tubo que passa em cada espessura</text>' + s + "</svg>";
  }

  /* ------------------------------------------------------------------ dados */
  function somaAco(q, re) {
    var m = 0, k = 0, n = 0;
    arr(q.aco).forEach(function (a) { if (re.test(a.elemento)) { m += a.metros; k += a.kg; n += a.barras; } });
    return { m: m, kg: k, barras: n };
  }
  function pecasDe(pg, filtro) {
    var n = 0, peso = 0, tipos = { inteira: 0, meia: 0, recorte: 0, "recorte-L": 0 };
    arr(pg.pecas).forEach(function (p) { if (filtro(p)) { n++; peso += p.peso; tipos[p.tipo] = (tipos[p.tipo] || 0) + 1; } });
    return { n: n, peso: peso, tipos: tipos };
  }
  function concretoVergas(pg) {
    var cw = obj(pg.catalogo).concreto || 0, rf = obj(pg.reforcos), R = BlocokExec._ret;
    var fx = [].concat(arr(rf.vergas), arr(rf.contravergas)).map(function (f) { return { x: f.x, y: f.y, w: f.w, h: f.h }; });
    var vaos = arr(pg.vaos).map(function (v) { return { x: v.x, y: v.y, w: v.w, h: v.h }; });
    return R.areaUniao(R.subtrairTodos(fx, vaos)) * cw;
  }

  /* ------------------------------------------------------------------ gerar */
  function gerar(r, opcoes) {
    opcoes = opcoes || {};
    var avisos = [];
    if (!r || !arr(r.paredes).length || !r.paredes.some(function (w) { return w && w.pag && arr(w.pag.pecas).length; })) {
      return { ok: false, html: "", paginas: [], avisos: ["Manual não gerado: o resultado do cálculo (BlocokCalc.calcular) não tem paredes paginadas."] };
    }
    var paredes = r.paredes.filter(function (w) { return w && w.pag && w.pag.ok; });
    var W = escolher(paredes), pg = W.pag, cam = mkCam(pg), q = obj(pg.quant), cons = obj(r.consolidado), TOT = obj(cons.totais);
    var obraO = obj(opcoes.obra), docO = obj(opcoes.documento), rtO = obj(opcoes.responsavel);
    var mont = BlocokExec.montagem(pg), dias = mont.diasAssentamento, por = mont.fiadasPorDia;
    /* equipe e produtividade da obra real (FONTES no cabeçalho); o que é da RA vai marcado */
    var eqObra = mont.equipe || 3, prodM2 = mont.m2Dia, REC = '<span class="rec">(recomendação RA)</span>';
    var esp = pg.espessura, catE = CAT[esp] || {}, rf = obj(pg.reforcos), cfg = obj(pg.cfg);
    var fiadas = arr(pg.fiadas);
    var donos = arr(rf.pilaretes).filter(function (p) { return p.dono !== false; });
    var rt = (rtO.nome || rtO.crea) ? ((rtO.abrev ? rtO.abrev + " " : "") + (rtO.nome || "")).trim() + (rtO.crea ? " — " + (rtO.conselho || "CREA") + " " + rtO.crea : "") : null;
    var tituloObra = (obraO.nome || "[OBRA]") + " · Alvenaria Blocok · Manual de montagem";

    var paginas = [];
    function pag(secao, titulo, tipo, extra) { var p = { n: paginas.length + 1, secao: secao, titulo: titulo, tipo: tipo }; for (var k in extra) p[k] = extra[k]; paginas.push(p); return p; }
    pag("Abertura", "Capa", "capa"); pag("Abertura", "Sumário", "sumario"); pag("Abertura", "Como ler este manual", "como_ler");

    /* ---------- dados por etapa */
    var f1p = pecasDe(pg, function (p) { return p.fiada === 1; }), fRest = pecasDe(pg, function (p) { return p.fiada > 1; });
    var aPil = somaAco(q, /^(pilarete|estribos) /), aVg = somaAco(q, /^(verga|viga|contraverga) /), aCin = somaAco(q, /^cinta/);
    var cVg = concretoVergas(pg), cTotal = q.concretoM3;
    var cPil = Math.max(0, cTotal - cVg);
    var vgs = arr(W.vergas), pilsC = arr(W.pilaretes), cintaC = W.cinta;
    function armPil() { var p = pilsC[0]; return p && p.armadura ? p.armadura : null; }
    function estr(c) { return c && c.cisalhamento && c.cisalhamento.ok ? "φ" + br(c.cisalhamento.phi, 1) + " c/ " + br(c.cisalhamento.s * 100, 0) + NB + "cm" : null; }
    /* ⚠ colunas fixas (46 % / resto): sem isto o valor comprido da etapa 7 ("Armadura da cinta") espremia o nome do item e a tabela passava do rodapé */
    function linhas(rows) { return "<table style='table-layout:fixed'><col style='width:46%'><col><tr><th>Item</th><th class='n'>Quantidade</th></tr>" + rows.map(function (l) { return "<tr><td>" + l[0] + "</td><td class='n' style='white-space:normal'>" + l[1] + "</td></tr>"; }).join("") + "</table>"; }
    var estim = ' <span class="est">(estimado)</span>';
    var dlbl = { 1: "ini", 2: "fim" };
    /* ---------- PEÇAS DE FÁBRICA (F e E) e MARCA — 20/12/2026 */
    var fab = null;
    try { fab = BlocokFabrica ? BlocokFabrica.gerar(r, { eletrica: opcoes.eletrica }) : null; } catch (ef) { avisos.push("Peças de fábrica não calculadas: " + (ef && ef.message ? ef.message : ef)); }
    var TIPOS = BlocokFabrica ? BlocokFabrica.TIPOS : [], logoK = BlocokMarca ? BlocokMarca.logoPreto : null, seloK = BlocokMarca ? BlocokMarca.selo : null;
    function tipoCor(id) { for (var i = 0; i < TIPOS.length; i++) if (TIPOS[i].id === id) return TIPOS[i]; return TIPOS[0] || { cor: "#eee", forte: "#999", nome: id, curto: id }; }
    function chip(id) { var t = tipoCor(id); return '<i class="chipc" style="background:' + t.cor + ";border-color:" + t.forte + '"></i>'; }
    function corInfo(i0) { return i0 ? tipoCor(i0.tipo) : tipoCor("comum"); }
    /* elevação colorida pelos MESMOS tipos e cores das pranchas de fabricação */
    function elevFab(w) {
      var pgw = w.pag, camw = mkCam(pgw), inf = fab && fab.porParede[String(pgw.id)], s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + f1(camw.W) + " " + f1(camw.Hh) + '" preserveAspectRatio="xMidYMid meet">';
      arr(pgw.pecas).forEach(function (pc) {
        var i0 = inf && inf.mapa[pc.cod], t = corInfo(i0), x = camw.sx(pc.x), y = camw.sy(pc.y + pc.h), d = "M" + f1(x) + " " + f1(y) + "h" + f1(pc.w * 100) + "v" + f1(pc.h * 100) + "h" + f1(-pc.w * 100) + "z";
        arr(pc.furos).forEach(function (f) { d += "M" + f1(camw.sx(f.x)) + " " + f1(camw.sy(f.y + f.h)) + "h" + f1(f.w * 100) + "v" + f1(f.h * 100) + "h" + f1(-f.w * 100) + "z"; });
        s += '<path fill-rule="evenodd" d="' + d + '" style="fill:' + t.cor + ";stroke:#555;stroke-width:.8" + '"/>';
      });
      if (inf) inf.pecas.forEach(function (i0) { i0.janelas.forEach(function (j) { s += '<polygon points="' + j.pts.map(function (q) { return f1(camw.sx(q[0])) + "," + f1(camw.sy(q[1])); }).join(" ") + '" style="fill:' + tipoCor(j.tipo).forte + ';opacity:.85;stroke:#222;stroke-width:.6"/>'; }); });
      arr(pgw.vaos).forEach(function (v) { s += retR(camw, v.x, v.y, v.w, v.h, "vao") + '<text class="vaoT" text-anchor="middle" x="' + f1(camw.sx(v.x + v.w / 2)) + '" y="' + f1(camw.sy(v.y + v.h / 2)) + '" dominant-baseline="central">' + esc(v.id) + "</text>"; });
      arr(pgw.pecas).forEach(function (pc) {
        var i0 = inf && inf.mapa[pc.cod], pt = pontoNumero(pc), fs = pc.w < 0.3 ? 7 : 10;
        s += '<text class="nr" style="fill:#111" font-size="' + fs + '" x="' + f1(camw.sx(pt[0])) + '" y="' + f1(camw.sy(pt[1])) + '">' + esc(i0 && i0.codigo ? i0.codigo : pc.n) + "</text>";
      });
      arr(pgw.fiadas).forEach(function (fi) { s += '<text class="tl s" text-anchor="end" x="' + f1(camw.sx(camw.x0 - 0.06)) + '" y="' + f1(camw.sy(fi.y + fi.h / 2)) + '" dominant-baseline="central">' + fi.n + "ª</text>"; });
      return s + "</svg>";
    }
    function chipPeca(w, pc) {
      var inf = fab && fab.porParede[String(w.pag.id)], i0 = inf && inf.mapa[pc.cod], t = corInfo(i0);
      return '<span class="pcz" style="background:' + t.cor + ";border-color:" + t.forte + '">' + esc(pc.n) + (i0 && i0.codigo ? '<b>' + esc(i0.codigo) + "</b>" : "") + "</span>";
    }
    function chunks(l, n) { var o = []; for (var i = 0; i < l.length; i += n) o.push(l.slice(i, i + n)); return o.length ? o : [[]]; }
    var RES = fab ? fab.resumo : null, TXTRES = RES ? { F: RES.totalF, E: RES.totalE } : { F: 0, E: 0 };
    /* ---------- páginas novas: preparação, sequência por parede, peças F e E, topo inclinado, ensaios */
    var PG_PREP1 = pag("Preparação", "Materiais, ferramentas e EPI", "livre", { corpo: function () {
      var sx = function (v, c, u) { return N(v, c, u); };
      var mat = linhas([["Painéis Blocok 90 × 90 cm (placas para compra)", sx(TOT.placasCompra, 0, "un")], ["Peso das peças (maior peso do catálogo)", sx(TOT.pesoPecasKg, 0, "kg")], ["Concreto de preenchimento (pilaretes, vergas, cintas)", sx(TOT.concretoM3, 2, "m³")],
        ["Aço CA-50 / CA-60", sx(TOT.acoKg, 1, "kg")], ["Grampos de ligação", sx(TOT.grampos, 0, "un")], ["Tela de fibra de vidro" + estim, sx(TOT.telaM, 1, "m")], ["Argamassa AC-III" + estim, sx(TOT.acIIIkg, 1, "kg")], ["Selador" + estim, sx(TOT.seladorL, 1, "L")],
        ["Peças F com fôrma removível (vêm de fábrica)", sx(TXTRES.F, 0, "un")], ["Peças E com eletroduto e caixa (vêm de fábrica)", fab && fab.eletrica.estado === "projetada" ? sx(TXTRES.E, 0, "un") : "aguardando projeto elétrico"]]);
      return '<div class="cont"><h1><small>Preparação</small>Materiais, ferramentas e EPI</h1><div style="display:flex;gap:10mm"><div style="width:180mm"><h2>Materiais da obra (quantidades do cálculo)</h2>' + mat +
        '<div class="box">Argamassa de assentamento: o fabricante não publicou o produto nem o consumo; vale o parâmetro editável marcado <i>estimado</i>. Fôrma removível e desmoldante das peças F saem da fábrica: <b>não há retirada de EPS com maçarico ou soprador na obra.</b></div></div>' +
        '<div style="width:100mm"><h2>Ferramentas e equipamentos ' + REC + '</h2><ul><li>Linha de náilon, nível de bolha e prumo; nível a laser (ou mangueira) para alinhar as fiadas</li><li>Misturador de argamassa</li><li>Serra/maquita com disco diamantado, para os cortes de ajuste</li><li>Vibrador de imersão de agulha fina, para o concreto das faixas</li><li>Escoras e gabarito de madeira para o fundo das vergas</li><li>Desempenadeira dentada, colher e espátula; carrinho para as peças</li><li>Esquadro e trena; giz ou lápis de carpinteiro para marcar</li></ul></div>' +
        '<div style="width:90mm"><h2>EPI ' + REC + '</h2><ul><li>Capacete e botina de segurança</li><li>Óculos de proteção</li><li>Luvas</li><li>Protetor auricular</li><li>Máscara PFF2 no corte com disco</li></ul><div class="aten"><b>Atenção.</b> O EPS não deve ser queimado na obra: solta fumaça. Peça com EPS a retirar chega de fábrica já recortada (peça F).</div></div></div></div>';
    } });
    var PG_PREP2 = pag("Preparação", "Recebimento e conferência das peças", "livre", { corpo: function () {
      var cont = fab ? fab.resumo : null;
      var qtd = { comum: cont ? cont.comuns : 0, recortada: cont ? cont.recortadas : 0, "F-PIL": cont ? cont.F["F-PIL"] : 0, "F-VER": cont ? cont.F["F-VER"] : 0, "F-CVE": cont ? cont.F["F-CVE"] : 0, "F-CIN": cont ? cont.F["F-CIN"] : 0, "F-ENC": cont ? cont.F["F-ENC"] : 0, E: cont ? cont.totalE : 0 };
      var leg = '<table><tr><th style="width:12mm">Cor</th><th>Tipo de peça (a mesma legenda das pranchas de fabricação)</th><th class="n">Quant.</th></tr>' + TIPOS.map(function (t) { return "<tr><td>" + chip(t.id) + "</td><td>" + esc(t.nome) + "</td><td class='n'>" + qtd[t.id] + "</td></tr>"; }).join("") + "</table>";
      return '<div class="cont"><h1><small>Preparação</small>Recebimento e conferência das peças</h1><div style="display:flex;gap:12mm"><div style="width:200mm"><h2>Cores e números</h2>' + leg +
        '<p style="margin-top:2mm">Cada peça chega com o <b>número da paginação</b> (parede-ordem) e, se for especial, o <b>código de fábrica</b> (F001… peça com fôrma removível; E001… peça elétrica). A cor da etiqueta é a da tabela acima.</p></div>' +
        '<div style="width:170mm"><h2>O que conferir no descarregamento</h2><ol><li>Contar as peças por tipo e cor e comparar com a tabela ao lado e com a tabela resumida (última página).</li><li>Conferir, em cada peça, o número gravado contra a prancha de paginação.</li><li>Nas peças F, ver se a fôrma removível está no lugar, com o puxador para o topo, e sem folga no recorte.</li><li>Nas peças E, ver as pontas macho e fêmea do eletroduto e a caixa no nicho; tampar as pontas até a montagem.</li><li>Rejeitar peça com face lascada, EPS exposto fora do recorte ou número ilegível; fotografar e avisar a fábrica.</li><li>Armazenar as peças apoiadas em piso nivelado, protegidas da chuva e de choques, perto de onde serão assentadas ' + REC + '.</li></ol>' +
        '<div class="box">Peso de referência por peça cheia: ' + Object.keys(CAT).sort(function (a, b) { return a - b; }).map(function (k) { return CAT[k].peso + NB + "kg (" + k + NB + "cm)"; }).join(", ") + ' — tabela de franqueado; confirmar com a fábrica.</div></div></div></div>';
    } });

    var ET = [
      { n: 1, titulo: "Fundação e esperas", sub: "A base nivelada e as barras dos pilaretes no lugar",
        frases: ["A parede parte de uma fundação nivelada e esquadrejada; nada na parede corrige a base depois.",
          "As esperas de aço dos pilaretes saem da fundação com " + N(obj(cfg.pilarete).esperaFundacao, 2, "m") + " acima do piso e têm de estar nos eixos marcados antes da primeira fiada.",
          "Tipo de fundação recomendado pelo cálculo: <b>" + T(obj(r.fundacao).recomendacao) + "</b>; o projeto de fundação é específico e prevalece."],
        aten: "Tolerância de nível e de esquadro da base: " + PH + " (a definir pelo projeto de fundação).",
        qt: linhas([["Pilaretes com espera (parede de referência)", N(donos.length, 0)], ["Barras de espera φ" + br(obj(obj(cfg.aco).pilarete).bitola, 0) + " (" + br(obj(obj(cfg.aco).pilarete).barras, 0) + " por pilarete)", N(donos.length * (obj(obj(cfg.aco).pilarete).barras || 0), 0)],
          ["Comprimento de espera acima do piso", N(obj(cfg.pilarete).esperaFundacao, 2, "m")], ["Carga linear máx. na fundação", N(obj(r.fundacao).qMax, 2, "kN/m")], ["Pilaretes na obra (todas as paredes)", N(arr(paredes).reduce(function (s, w) { return s + arr(obj(obj(w.pag).reforcos).pilaretes).filter(function (p) { return p.dono !== false; }).length; }, 0), 0)]]) },
      { n: 2, titulo: "Marcação", sub: "Eixo, vãos e pilaretes marcados sobre a fundação",
        frases: ["Marcar na fundação o eixo da parede, as bordas de cada vão e os eixos dos pilaretes, como na prancha.",
          "Conferir o comprimento e a diagonal do conjunto antes de assentar; a modulação é de " + N(0.9, 2, "m") + " mais junta de " + N((cfg.junta || 0.015) * 1000, 0, "mm") + ".",
          "Vão ou peitoril que não fecha com a altura da fiada deixa uma tira fina de peça, que quebra no corte: o ajuste é no projeto, não na obra."],
        aten: null,
        qt: linhas([["Comprimento da parede", N(pg.comprimento, 2, "m")], ["Altura da parede", N(pg.altura, 2, "m")], ["Vãos a marcar", N(arr(pg.vaos).length, 0)], ["Pilaretes a marcar", N(donos.length, 0)], ["Fiadas", N(fiadas.length, 0)]]) },
      { n: 3, titulo: "Primeira fiada", sub: "A fiada que dá o nível de toda a parede",
        frases: ["Espalhar a argamassa de nivelamento (cerca de " + N((obj(cfg.argamassa).nivelamento || 0.02) * 100, 0, "cm") + ") e assentar a primeira fiada com linha, nível e prumo.",
          "Peças inteiras nos trechos cegos; os recortes e as peças em L estão numerados na prancha e saem prontos do corte.",
          "Junta de " + N((cfg.junta || 0.015) * 1000, 0, "mm") + " cheia nos dois sentidos. A franquia acompanha esta fiada.",
          "Equipe de " + N(eqObra, 0) + " profissionais, como na casa de Itacaré: um assenta e dois cortam, preparam e levam as peças " + REC + "."],
        aten: null,
        qt: linhas([["Peças da 1ª fiada", N(f1p.n, 0)], ["Inteiras / recortes", N(f1p.tipos.inteira, 0) + " / " + N((f1p.tipos.recorte || 0) + (f1p.tipos["recorte-L"] || 0), 0)], ["Peso das peças", N(f1p.peso, 0, "kg")], ["Argamassa de assentamento da parede" + estim, N(q.argamassaM3, 3, "m³")]]) },
      { n: 4, titulo: "Fiadas seguintes e amarração", sub: "Meia peça, junta desencontrada, peça em L no canto do vão",
        frases: ["A segunda fiada começa em meia peça ou recorte, e assim a junta vertical nunca fica alinhada com a da fiada de baixo; transpasse mínimo de " + N(DIR.transpasseMin * 100, 0, "%") + " da peça.",
          "Assentar na ordem da numeração e retirar a argamassa que vaza da junta ainda fresca, até 1 cm de profundidade, para o tratamento posterior.",
          "No canto de cada vão entra peça em L (em laranja), de modo que nenhuma junta chegue ao canto da porta ou da janela.",
          N(fiadas.length, 0) + " fiadas de 90" + NB + "cm levam a parede a " + N(pg.altura, 2, "m") + " (na casa de Itacaré, 3 fiadas até a laje); ritmo de referência de até " + N(por, 0) + " fiadas por dia na mesma parede" + estim + " e cerca de " + N(prodM2, 2, "m²") + " por dia para a equipe, em várias paredes" + estim + "; esta parede leva " + N(dias, 0) + " " + (dias === 1 ? "dia" : "dias") + " de assentamento" + estim + "."],
        aten: "Peça de uma fiada nunca fica sobre a junta vertical da fiada de baixo.",
        qt: linhas([["Peças das fiadas 2 a " + fiadas.length, N(fRest.n, 0)], ["Em L (cantos de vão)", N(fRest.tipos["recorte-L"], 0)], ["Peso das peças", N(fRest.peso, 0, "kg")], ["Menor transpasse obtido", N(obj(pg.validacao).menorTranspasse, 3, "m") + " (mín. " + br(obj(pg.validacao).transpasseMin, 3) + NB + "m)"], ["Dias de assentamento" + estim, N(dias, 0)]]) },
      { n: 5, titulo: "Cantos e encontros em T", sub: "Amarração alternada nos cantos; grampo no T",
        frases: ["Nos cantos as duas paredes se entrelaçam: numa fiada passa uma, na seguinte passa a outra (as pontas em azul e em marrom alternam por fiada).",
          "O encontro em T segue a mesma ideia; onde não dá para entrelaçar, usar grampo de ligação a cada fiada, ancorado " + N(DIR.ancoragemLigacao * 100, 0, "cm") + " no mínimo.",
          "Os pilaretes de canto e de encontro ficam nessas pontas; o espaçamento entre elementos estruturais não passa de " + N(DIR.espacamentoEstruturaMax, 1, "m") + "."],
        aten: null,
        qt: linhas([["Extremidade inicial / final", esc((obj(pg.ini).tipo || "—") + " / " + (obj(pg.fim).tipo || "—"))], ["Grampos de ligação (parede de referência)", N(q.grampos, 0)], ["Grampos de ligação (obra)", N(TOT.grampos, 0)], ["Ancoragem do grampo", N(DIR.ancoragemLigacao * 100, 0, "cm") + " (mín.)"]]) },
      { n: 6, titulo: "Vergas e contravergas", sub: "Escorar, retirar o EPS da faixa, armar e concretar",
        frases: ["As vergas e as contravergas ficam embutidas na própria peça, no lugar do EPS, como na casa de Itacaré. Escorar o fundo de cada verga antes de concretar.",
          "Retrair o EPS na faixa marcada na prancha, posicionar a armadura do quadro ao lado e concretar; as faces da peça servem de fôrma.",
          "A verga avança de cada lado do vão o maior valor entre " + N(obj(cfg.verga).apoioMin * 100, 0, "cm") + " e " + N(obj(cfg.verga).apoioFrac * 100, 0, "%") + " do vão; a contraverga, entre " + N(obj(cfg.contraverga).apoioMin * 100, 0, "cm") + " e " + N(obj(cfg.contraverga).apoioFrac * 100, 0, "%") + ". Vão acima de " + N(obj(cfg.verga).vaoMaxVerga, 2, "m") + " é viga, com armadura própria."],
        aten: "Só retirar o escoramento depois da cura do concreto, conforme o projeto.",
        qt: linhas([["Vergas / contravergas", N(arr(rf.vergas).length, 0) + " / " + N(arr(rf.contravergas).length, 0)], ["Escoras (uma por verga)", N(q.escoramentoVergas, 0)],
          ["Armadura (calculada) da verga", vgs.length && vgs[0].armadura ? esc(vgs[0].armadura) + (estr(vgs[0]) ? "; estribos " + estr(vgs[0]) : "") : PH], ["Aço de vergas e contravergas", N(aVg.kg, 1, "kg")], ["Concreto C" + br(obj(r.parametros).fck, 0) + " (aprox.)", N(cVg, 3, "m³")]]) },
      { n: 7, titulo: "Pilaretes e cinta", sub: "Com a parede no topo: armar e concretar em camadas",
        frases: ["Com a parede montada até o topo, conferir o prumo e retrair o EPS das faixas dos pilaretes e da cinta de respaldo; as faces da peça ficam como fôrma, sem madeira.",
          "Retrair o EPS de preferência com soprador térmico (a obra de Itacaré usou maçarico): o EPS solta fumaça, então trabalhar com o ambiente ventilado, máscara com filtro para vapores, óculos e luvas " + REC + ".",
          "Armar os pilaretes sobre as esperas da fundação e a cinta com a armadura do quadro; concretar em camadas, adensando.",
          "Pilarete de peça de 20 cm recebe a laje e leva 4 barras; nas peças de 13 e 15 cm o pilarete só trava a parede ao vento."],
        aten: null,
        qt: linhas([["Pilaretes (parede de referência)", N(donos.length, 0)], ["Armadura do pilarete", armPil() ? esc(armPil()) + (pilsC[0].estrutural ? "; estribos φ" + br(obj(r.parametros).estribo, 1) : (estr(pilsC[0]) ? "; estribos " + estr(pilsC[0]) : "")) : PH],
          ["Armadura da cinta", cintaC && cintaC.armadura ? esc(cintaC.armadura) + (estr(cintaC) ? "; estribos " + estr(cintaC) : "") : PH], ["Aço de pilaretes e estribos / cinta", N(aPil.kg, 1, "kg") + " / " + N(aCin.kg, 1, "kg")], ["Concreto de pilaretes e cinta (por diferença)", N(cPil, 3, "m³")], ["Concreto total da parede", N(cTotal, 3, "m³")]]) },
      { n: 8, titulo: "Instalações", sub: "O tubo passa pelo núcleo de EPS, entre as faixas de concreto",
        frases: ["O núcleo de EPS comporta tubos até o diâmetro máximo de cada espessura, como no corte ao lado.",
          "Para o tubo, furar o EPS com um pedaço de tubo de PVC ou com a própria tubulação; para caixa e ramal, cortar a face com serra (maquita) e retrair o EPS com soprador térmico.",
          "Não furar nem rasgar as faixas de concreto armado (pilaretes, vergas e cinta): a tubulação passa pelo EPS, entre elas.",
          "Fechar o rasgo com AC-III e tela de fibra de vidro, como a junta " + REC + ", e passar as instalações antes do tratamento das juntas."],
        aten: null, ilus: cortes(esp),
        qt: linhas(Object.keys(CAT).sort(function (a, b) { return a - b; }).map(function (k) { return ["Peça de " + k + " cm" + (+k === esp ? " (esta parede)" : ""), "tubo até " + CAT[k].tuboMax + NB + "mm"]; })) },
      { n: 9, titulo: "Tratamento de juntas", sub: "Sequência do vídeo oficial Blocok Original (11/06/2026)",
        lista: ["Só depois de concretar a laje e retirar as escoras (sem laje: depois da cura da cinta).", "Junta de 1,5 cm entre as peças, tratada com argamassa AC-III, como na casa de Itacaré.", "Raspar a junta até 0 a 1 cm de profundidade (feito no assentamento, com a argamassa fresca).", "Quebrar a quina de 90° das bordas com ponteira triangular.",
          "Desbastar 2,5 a 3 cm de cada lado da junta, com maquita e disco flap, para abrir os poros do microconcreto.", "Limpar o pó com trincha seca.", "Selar a junta e 2,5 cm de cada lado com selador diluído 1:1 (no vídeo, “Prepara Certo”).",
          "Aplicar argamassa AC-III aditivada com espátula, em três movimentos, no interior da junta e 2,5 a 3 cm de cada lado.", "Assentar a tela de fibra de vidro centralizada na junta, sem dobras; na vertical, deixar sobra para sobrepor à horizontal.",
          "Segunda demão de AC-III escondendo a tela; retirar o excesso."],
        aten: "Fase seguinte só depois de seco: massa e pintura.",
        qt: (function () { var t = obj(q.tratamento); return linhas([["Juntas por face (parede de referência)", N(t.juntaPorFaceM, 1, "m")], ["Tela de fibra de vidro" + estim, N(t.telaM, 1, "m")], ["Argamassa AC-III" + estim, N(t.acIIIkg, 1, "kg")], ["Selador" + estim, N(t.seladorL, 2, "L")], ["Faces tratadas", N(t.faces, 0)]]); })() },
      { n: 10, titulo: "Acabamento", sub: "Massa e pintura sobre o painel; sem chapisco nem reboco",
        frases: ["Com as juntas tratadas e secas, aplicar a massa corrida em camada fina, porque a face da placa é lisa e regular, e depois a pintura.",
          "O painel dispensa chapisco, emboço e reboco; a superfície recebe o acabamento direto.",
          "Cerâmica e azulejo vão colados direto na placa, sem reboco; argamassa colante AC-III " + REC + ", porque o fabricante não especifica."],
        aten: null,
        qt: linhas([["Área líquida da parede (sem vãos)", N(q.areaLiquida, 2, "m²")], ["Área líquida da obra", N(TOT.areaLiquida, 2, "m²")], ["Consumo de massa e tinta", PH]]) }
    ];

    ET.forEach(function (e) { e.pagina = pag("Etapas de montagem", "Etapa " + e.n + " — " + e.titulo, "etapa", { etapa: e.n }); });
    /* sequência de montagem fiada a fiada, uma página por parede (lista gerada da paginação) */
    paredes.forEach(function (w) {
      var pgw = w.pag, d = BlocokExec.montagem(pgw).diasAssentamento;
      pag("Sequência por parede", "Parede " + pgw.id + (w.nome ? " — " + w.nome : "") + ": fiada a fiada", "livre", { corpo: function () {
        var nf = arr(pgw.fiadas).length, rows = arr(pgw.fiadas).map(function (fi) {
          var l = arr(pgw.pecas).filter(function (p) { return p.fiada === fi.n; }).sort(function (a, b) { return a.x - b.x; });
          return "<tr><td class='n' style='width:20mm'><b>" + fi.n + "ª</b></td><td class='n' style='width:22mm'>" + N(fi.y + fi.h, 2, "m") + "</td><td>" + l.map(function (p) { return chipPeca(w, p); }).join(" ") + "</td><td class='n' style='width:14mm'>" + l.length + "</td></tr>";
        }).join("");
        return '<div class="cont"><h1><small>Sequência por parede</small>Parede ' + esc(pgw.id) + (w.nome ? " — " + esc(w.nome) : "") + '</h1>' +
          (nf <= 12 ? '<div class="elv" style="height:120mm;border:.25mm solid #d5dde3;border-radius:1.5mm;padding:1mm;margin-bottom:3mm">' + elevFab(w) + "</div>" : "") +
          "<table><tr><th>Fiada</th><th class='n'>Topo (m)</th><th>Peças, da esquerda para a direita (nº da paginação; em destaque o código de fábrica)</th><th class='n'>Peças</th></tr>" + rows + "</table>" +
          '<p style="margin-top:2mm;font-size:9.5pt">Assentar de baixo para cima e da esquerda para a direita, com junta de ' + N(cfg.junta * 1000, 0, "mm") + ' cheia e a amarração indicada na prancha (a junta nunca fica alinhada com a da fiada de baixo). Estimativa: ' + N(nf, 0) + " fiadas, " + N(d, 0) + " " + (d === 1 ? "dia" : "dias") + " de assentamento" + estim + ".</p></div>";
      } });
    });
    /* peças F: como sacar a forma, armar e concretar + a lista numerada */
    pag("Peças de fábrica F", "Peças F: sacar a fôrma, armar e concretar", "livre", { corpo: function () {
      var pgF = pg, bF = obj(cfg.pilarete).largura || 0.2, wW = 120, hW = 120, x0 = 20, y0 = 30, xw = x0 + (wW - bF * 100 * 1.3) / 2, wF = bF * 100 * 1.3;
      var ilus = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 210" preserveAspectRatio="xMidYMid meet"><g font-family="Segoe UI,Arial" font-size="9">' +
        '<text x="20" y="14" class="tl b">1  Peça F assentada</text><rect x="20" y="30" width="120" height="120" style="fill:' + tipoCor("F-PIL").cor + ';stroke:#555"/><rect x="' + xw + '" y="30" width="' + wF + '" height="120" style="fill:' + tipoCor("F-PIL").forte + ';stroke:#222"/><rect x="' + (xw + wF / 2 - 6) + '" y="24" width="12" height="6" style="fill:#fff;stroke:#222"/>' +
        '<text x="190" y="14" class="tl b">2  Sacar a fôrma para cima</text><rect x="190" y="60" width="120" height="120" style="fill:' + tipoCor("F-PIL").cor + ';stroke:#555"/><rect x="' + (190 + xw - 20) + '" y="60" width="' + wF + '" height="120" style="fill:#fff;stroke:#555;stroke-dasharray:4 3"/><rect x="' + (190 + xw - 20) + '" y="14" width="' + wF + '" height="120" style="fill:' + tipoCor("F-PIL").forte + ';opacity:.85;stroke:#222"/><line x1="' + (190 + xw - 20 + wF + 14) + '" y1="110" x2="' + (190 + xw - 20 + wF + 14) + '" y2="20" style="stroke:#c8761a;stroke-width:2.4"/><polygon points="' + (190 + xw - 20 + wF + 14) + ",14 " + (190 + xw - 20 + wF + 9) + ",24 " + (190 + xw - 20 + wF + 19) + ',24" style="fill:#c8761a"/>' +
        '<text x="360" y="14" class="tl b">3  Armar e concretar</text><rect x="360" y="30" width="120" height="120" style="fill:' + tipoCor("F-PIL").cor + ';stroke:#555"/><rect x="' + (360 + xw - 20) + '" y="30" width="' + wF + '" height="120" style="fill:#c9c9c9;stroke:#222"/>' + [0.3, 0.7].map(function (k) { return '<circle cx="' + (360 + xw - 20 + wF * k) + '" cy="60" r="3" style="fill:#111"/><circle cx="' + (360 + xw - 20 + wF * k) + '" cy="120" r="3" style="fill:#111"/>'; }).join("") + '</g></svg>';
      var passos = ["Conferir o prumo e o nível da peça F já assentada; soltar o puxador no topo.", "Sacar a fôrma para cima, sem bater nas faces. O desmoldante aplicado de fábrica solta a fôrma sem arrancar a face.", "Limpar o recorte; retirar resíduo de desmoldante que ficou nas faces.",
        "Escorar o fundo da verga (peças F-VER) antes de concretar.", "Posicionar a armadura e os espaçadores de cobrimento conforme a prancha de aço; nos pilaretes, amarrar nas esperas da fundação.", "Concretar em camadas e adensar com vibrador de agulha fina; as duas faces de microconcreto são a fôrma do concreto.", "Guardar a fôrma limpa para devolver à fábrica " + REC + "."];
      return '<div class="cont"><h1><small>Peças de fábrica F</small>Sacar a fôrma, armar e concretar</h1><div class="ilus" style="position:relative;left:0;top:0;width:380mm;height:80mm;margin-bottom:3mm">' + ilus + '</div><div style="display:flex;gap:10mm"><div style="width:230mm"><ol>' + passos.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol></div>" +
        '<div style="width:140mm"><div class="aten"><b>Atenção.</b> Na obra <b>não se retira EPS</b> nas peças F: o recorte e a fôrma vêm de fábrica. Material da fôrma e do desmoldante: a definir pela fábrica ' + PH + '. Peça F é numerada (F001…) e tem a cor do reforço na prancha de fabricação.</div><div class="box">Esta obra: <b>' + N(TXTRES.F, 0) + " peças F</b>" + (RES ? " (" + N(RES.F["F-PIL"], 0) + " pilarete, " + N(RES.F["F-VER"], 0) + " verga, " + N(RES.F["F-CVE"], 0) + " contraverga, " + N(RES.F["F-CIN"], 0) + " cinta, " + N(RES.F["F-ENC"], 0) + " enchimento)" : "") + " e " + N(RES ? RES.volumeEpsM3 * 1000 : null, 0, "L") + " de EPS que deixa de ser retirado na obra.</div></div></div></div>";
    } });
    var listaF = fab ? fab.pecas : [];
    chunks(listaF, 56).forEach(function (ch, ci, all) {
      pag("Peças de fábrica F", "Lista de peças F" + (all.length > 1 ? " (" + (ci + 1) + "/" + all.length + ")" : ""), "livre", { corpo: function () {
        function tab(parte) {
          return "<table style='white-space:nowrap'><tr><th>Nº</th><th>Parede</th><th>Peça</th><th class='n'>Fiada</th><th>Reforço</th><th class='n'>Recorte (cm)</th><th class='n'>EPS (L)</th></tr>" + parte.map(function (i0) {
            return "<tr><td><span class='pcz' style='background:" + tipoCor(i0.tipo).cor + ";border-color:" + tipoCor(i0.tipo).forte + "'><b style='margin:0'>" + esc(i0.codigo) + "</b></span></td><td>" + esc(i0.parede) + "</td><td>" + esc(i0.cod || "—") + "</td><td class='n'>" + i0.fiada + "</td><td>" + i0.janelas.map(function (j) { return esc(j.ref); }).join(" + ") + "</td><td class='n'>" + i0.janelas.map(function (j) { return br(j.w * 100, 0) + "×" + br(j.h * 100, 0); }).join(" + ") + "</td><td class='n'>" + br(i0.volumeEpsM3 * 1000, 1) + "</td></tr>";
          }).join("") + "</table>";
        }
        var meio = Math.ceil(ch.length / 2);
        return '<div class="cont"><h1><small>Peças de fábrica F</small>Lista de peças F ' + (all.length > 1 ? "(" + (ci + 1) + "/" + all.length + ")" : "") + '</h1><div style="display:flex;gap:8mm"><div style="width:186mm">' + tab(ch.slice(0, meio)) + '</div><div style="width:186mm">' + tab(ch.slice(meio)) + "</div></div></div>";
      } });
    });
    /* peças E: encaixe macho/fêmea e caixinha */
    pag("Peças de fábrica E", "Peças E: eletroduto, caixa e encaixe macho/fêmea", "livre", { corpo: function () {
      var el = fab ? fab.eletrica : { estado: "aguardando", mensagem: "Aguardando projeto elétrico." }, cor = tipoCor("E");
      /* ILUSTRAÇÃO DA PEÇA E (maior e numerada, 20/12/2026): duas peças empilhadas, caixa, eletroduto, fêmea e macho com chamadas
         numeradas 1-4 que não se cruzam (de cima para baixo na ordem em que aparecem). viewBox 560 x 340 em 215 x 130 mm. */
      var COR = cor.cor, AZ = "#1971C2";
      function bola(n, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="11" style="fill:#fff;stroke:' + AZ + ';stroke-width:2"/><text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" style="font-size:14px;font-weight:700;fill:' + AZ + '">' + n + "</text>"; }
      function chamada(n, ay, ax, ty, t1, t2) { return '<line x1="' + ax + '" y1="' + ay + '" x2="187" y2="' + ty + '" style="stroke:#444;stroke-width:1.2"/><circle cx="' + ax + '" cy="' + ay + '" r="2.5" style="fill:#444"/>' + bola(n, 198, ty) + '<text x="218" y="' + (ty - 2) + '" style="font-size:14px;font-weight:700;fill:#222">' + t1 + '</text><text x="218" y="' + (ty + 15) + '" style="font-size:12.5px;fill:#444">' + t2 + "</text>"; }
      var ilus = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 354" preserveAspectRatio="xMidYMid meet"><g font-family="Segoe UI,Arial">' +
        '<rect x="20" y="10" width="140" height="150" style="fill:' + COR + ';stroke:#444;stroke-width:1.5"/><rect x="20" y="164" width="140" height="150" style="fill:' + COR + ';stroke:#444;stroke-width:1.5"/>' +
        '<text x="30" y="28" style="font-size:12px;font-weight:700;fill:#333">PEÇA QUE CHEGA</text><text x="182" y="34" style="font-size:12px;font-weight:700;fill:#444">desce</text><text x="30" y="304" style="font-size:12px;font-weight:700;fill:#333">PEÇA JÁ ASSENTADA</text>' +
        '<rect x="80" y="44" width="16" height="30" style="fill:#fff;stroke:' + AZ + ';stroke-width:2"/><line x1="88" y1="74" x2="88" y2="158" style="stroke:' + AZ + ';stroke-width:3"/><line x1="88" y1="170" x2="88" y2="262" style="stroke:' + AZ + ';stroke-width:3"/>' +
        '<rect x="80" y="130" width="16" height="30" style="fill:none;stroke:' + AZ + ';stroke-width:2;stroke-dasharray:5 3"/><circle cx="88" cy="166" r="6" style="fill:' + AZ + '"/>' +
        '<path d="M172 12 L172 52 M164 44 L172 54 L180 44" style="fill:none;stroke:#444;stroke-width:2"/>' +
        chamada(1, 58, 98, 58, "Caixa 4x2 ou 4x4", "já no nicho da peça; não se rasga a peça na obra") +
        chamada(2, 108, 90, 118, "Eletroduto embutido", "sai de fábrica dentro da peça, de ponta a ponta") +
        chamada(3, 148, 98, 178, "FÊMEA (borda de baixo)", "da peça que chega: o encaixe aberto") +
        chamada(4, 166, 94, 238, "MACHO (borda de cima)", "da peça já assentada: a ponta que sobe") +
        '<text x="20" y="332" style="font-size:12.5px;fill:#444">Lado a lado: macho na borda da DIREITA, fêmea na borda da ESQUERDA.</text><text x="20" y="348" style="font-size:12.5px;fill:#444">A montagem é sempre de baixo para cima.</text></g></svg>';
      var corpo = el.estado === "projetada" ? (function () {
        var rows = []; fab.todas.forEach(function (i0) { if (!i0.eletrica) return; rows.push("<tr><td><b>" + esc(i0.codigo) + "</b></td><td>" + esc(i0.parede) + "</td><td>" + esc(i0.cod || "—") + "</td><td class='n'>" + i0.fiada + "</td><td>" + i0.eletrica.caixas.map(function (c) { return esc(c.tipo) + " em " + br(c.lx * 100, 1) + ";" + br(c.ly * 100, 1) + NB + "cm"; }).join(" · ") + "</td><td>" + i0.eletrica.eletrodutos.map(function (e) { return esc(e.id) + ": " + pTxt(e.ponta0, e.borda0) + " → " + pTxt(e.ponta1, e.borda1); }).join("<br>") + "</td></tr>"); });
        return "<table><tr><th>Nº</th><th>Parede</th><th>Peça</th><th class='n'>Fiada</th><th>Caixas (posição na peça x;y)</th><th>Eletrodutos (ponta início → ponta fim)</th></tr>" + rows.slice(0, 22).join("") + "</table>" + (rows.length > 22 ? '<p class="est">Mais ' + (rows.length - 22) + " peça(s): ver o quadro de fabricação das pranchas.</p>" : "");
      })() : '<div class="aten"><b>' + esc(el.mensagem) + "</b></div>";
      function pTxt(t, b) { return t === "macho" ? "macho (" + (b === "topo" ? "cima" : "direita") + ")" : (t === "fêmea" ? "fêmea (" + (b === "base" ? "baixo" : "esquerda") + ")" : (t === "caixa" ? "caixa" : "espera")); }
      return '<div class="cont"><h1><small>Peças de fábrica E</small>Eletroduto e caixa já embutidos</h1><div style="display:flex;gap:10mm"><div style="width:215mm;height:136mm"><div class="ilus" style="position:relative;left:0;top:0;width:215mm;height:132mm">' + ilus + '</div></div><div style="width:155mm"><ol>' +
        "<li>A peça E chega com a caixa 4x2/4x4 no nicho e o eletroduto embutido; não se rasga a peça na obra.</li><li>Montagem de baixo para cima e da esquerda para a direita: o <b>macho</b> fica na borda de cima ou da direita da peça já assentada e a <b>fêmea</b> na borda de baixo ou da esquerda da peça que chega.</li><li>Encaixar a fêmea sobre o macho ao descer a peça; conferir a continuidade passando um fio-guia antes de concretar.</li><li>Fechar a junta sem deixar argamassa entrar no eletroduto; tampar as pontas até a montagem.</li><li>Nunca cortar o eletroduto: se a caixa estiver fora de lugar, avisar a fábrica e o projetista elétrico.</li></ol>" +
        '<div class="box">Caixa 4x2: nominal 4 × 2 pol (cerca de 10,2 × 5,1 cm), 4x4: 4 × 4 pol; conferir no catálogo do fabricante da caixa. O projeto elétrico define a posição de cada caixa e o diâmetro dos eletrodutos.</div></div></div><h2>Peças E desta obra</h2>' + corpo + "</div>";
    } });
    /* topo inclinado e cinta de respaldo */
    pag("Cobertura e respaldo", "Topo inclinado e cinta de respaldo", "livre", { corpo: function () {
      var incl = paredes.filter(function (w) { return arr(w.pag.perfil).length; });
      var acertoTxt = { dividir: "as duas últimas fiadas dividem a sobra por igual (nenhuma fica abaixo do mínimo de recorte)", cinta: "só fiadas inteiras; a sobra de altura vai para a cinta de respaldo, que cresce", topo: "uma só fiada recortada no topo, com o mínimo de recorte; a de baixo cede o que falta" }[(cfg.fiadaAcerto || (pg.acerto) || "dividir")] || "";
      var ilus = incl.length ? '<div class="ilus" style="position:relative;left:0;top:0;width:380mm;height:88mm;margin-bottom:3mm">' + elevFab(incl[0]) + "</div>" : "";
      return '<div class="cont"><h1><small>Cobertura e respaldo</small>Topo inclinado e cinta de respaldo</h1>' + ilus + '<div style="display:flex;gap:10mm"><div style="width:190mm"><h2>Cinta de respaldo</h2><p>A cinta de respaldo é o topo da parede: o EPS é retirado na faixa de ' + N(obj(cfg.cinta).altura * 100, 0, "cm") + ' (peças F-CIN, já recortadas de fábrica), armada e concretada com a parede no topo. Ela amarra as paredes, recebe a laje ou o telhado e fecha o respaldo.</p><p>Quando a altura da parede não fecha em fiadas de 90 cm, o motor aplica o acerto escolhido para esta obra: ' + esc(acertoTxt) + ".</p></div>" +
        '<div style="width:180mm"><h2>Topo inclinado (parede sob telhado)</h2>' + (incl.length ? "<p>Paredes com topo inclinado nesta obra: <b>" + incl.map(function (w) { return esc(w.pag.id); }).join(", ") + "</b>. As fiadas sobem até a altura máxima; as peças que passam do telhado são cortadas na inclinação (peças recortadas, numeradas na prancha) e a cinta acompanha a inclinação do telhado. Ponta menor que o recorte mínimo vira <b>enchimento</b> (F-ENC) moldado junto com a cinta.</p>" : "<p>Nenhuma parede desta obra tem topo inclinado; a cinta de respaldo é horizontal. Em paredes sob telhado de uma água ou duas águas, as peças do topo chegam cortadas na inclinação do telhado e a cinta acompanha essa inclinação.</p>") + "</div></div></div>";
    } });
    /* ensaios declarados pelo fabricante */
    pag("Referências", "Ensaios declarados pelo fabricante", "livre", { corpo: function () {
      return '<div class="cont"><h1><small>Referências</small>Ensaios declarados pelo fabricante</h1><div style="display:flex;gap:12mm"><div style="width:250mm"><p>Segundo o site oficial da franquia Blocok, o sistema foi ensaiado no <b>LAEES/DEES, Escola de Engenharia da UFMG</b>, com interveniência da Fundação Christiano Ottoni (FCO), com referência às <b>NBR 15575, NBR 11675 e NBR 16868</b> (“dentre outras”). Ensaios declarados:</p><ul style="columns:2">' +
        ["corpo mole", "corpo duro", "fechamento brusco", "ações de portas", "assentamento de cerâmica", "peças suspensas", "compressão excêntrica", "calor e choque térmico", "estanqueidade"].map(function (t) { return "<li>" + t + "</li>"; }).join("") + '</ul><div class="aten"><b>Atenção.</b> São ensaios <b>declarados pelo fabricante</b>. O site não publica resultados numéricos nem o número do laudo; por isso nenhum valor de ensaio entra neste manual nem nos cálculos. O painel é tratado como <b>vedação</b>: a estrutura são os pilaretes, vergas e cintas de concreto armado.</div><p>Franquia Blocok — fonte: franquiablocok.com.br, consultado em 20/12/2026.</p></div>' +
        (seloK ? '<div style="width:90mm;text-align:center"><img src="' + seloK + '" style="width:80mm;height:80mm"></div>' : "") + "</div></div>";
    } });
    pag("Fecho", "Tabela resumida da obra", "tabela");
    var NPAG = paginas.length;

    /* ---------- moldura */
    function legendaHtml(cls) {
      var it = [["#bcd9ee", A, "Peças da etapa"], ["#ecdcb8", MARROM, "Pontas das fiadas pares"], ["#f8dcb6", LARANJA, "Peça em L (canto de vão)"], ["#dde1e4", "#aeb7bd", "Já montado"], ["#fff", "#c3ccd2", "Ainda não montado (tracejado)"],
        ["rgba(63,120,24,.45)", VERDE, "Pilarete (concreto)"], ["rgba(200,118,26,.5)", LARANJA, "Verga / contraverga"], ["rgba(111,95,72,.5)", MARROM, "Cinta de respaldo"], ["#fff", "#55616a", "Vão (porta / janela)"]];
      return '<div class="' + cls + '">' + it.map(function (x) { return '<div><i style="background:' + x[0] + ";border-color:" + x[1] + '"></i>' + x[2] + "</div>"; }).join("") + "</div>";
    }
    function moldura(p, corpo, comLeg) {
      var rod = '<div class="rod"><div class="lg">RA ENGENHARIA ESPECIAL' + (logoK ? '<img src="' + logoK + '" alt="Blocok Paredes Prontas">' : "") + '</div><div class="tt"><div class="obra">' + esc(tituloObra) + '</div><div class="tit">' + esc(p.titulo) + "</div></div>" +
        '<div class="sec"><b>' + esc(p.secao) + "</b><br>Mesma vista em todas as páginas</div>" +
        '<div class="doc">' + esc(docO.numero || "") + (docO.revisao ? " · Revisão " + esc(docO.revisao) : "") + (docO.data ? " · " + esc(docO.data) : "") + "<br>RT " + (rt ? esc(rt) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') + "</div>" +
        '<div class="np"><b>' + p.n + "</b><small>de " + NPAG + "</small></div></div>";
      return '<div class="pg" id="p' + p.n + '" data-tipo="' + p.tipo + '">' + (logoK ? '<div class="wm" data-marca="blocok" style="background-image:url(' + logoK + ')"></div>' : "") + corpo + (comLeg ? legendaHtml("legenda-fixa") : "") + '<div class="mold"></div>' + rod + "</div>";
    }

    /* ---------- abertura */
    function capa(p) {
      var obraTxt = [obraO.nome, obraO.local].filter(Boolean).map(function (x) { return T(x); }).join(" — ") || PH;
      var c = '<div class="capa"><div class="faixa"><div class="l1">' + (rtO.empresa ? esc(rtO.empresa) : "RA ENGENHARIA ESPECIAL") + '' + (logoK ? '<img src="' + logoK + '" alt="Blocok Paredes Prontas"><span style="font-size:8pt;font-weight:400;display:block;margin-top:1mm">Blocok Paredes Prontas</span>' : "") + '</div><div class="rod2">Manual de montagem para a equipe de obra<br>Alvenaria de painéis Blocok</div></div>' +
        '<div class="lin"></div><div class="lin2"></div>' +
        '<div class="tx"><div class="sup">Manual de montagem</div><div class="t1">Alvenaria Blocok<br>' + T(obraO.nome) + '</div><div class="t2">' + ET.length + " etapas, da fundação ao acabamento, para a equipe que assenta os painéis" + "</div>" + (r.ok === false ? '<div style="margin-top:4mm;font-size:10pt;font-weight:600;color:#a3352b;border:.5mm solid #a3352b;padding:2mm 3mm">Atenção: o cálculo desta revisão tem itens não atendidos (ver o memorial). Manual não liberado para a obra.</div>' : "") + "</div>" +
        '<div class="hero">' + elevacao(cam, pg, 99, { estado: function (pc) { return pc.tipo === "recorte-L" ? "alvoL" : "alvo"; } }) + "</div>" +
        '<div class="t3"><b>Obra:</b> ' + obraTxt + (obraO.cliente ? " · <b>Cliente:</b> " + T(obraO.cliente) : "") + "<br><b>Responsável técnico:</b> " + (rt ? esc(rt) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') +
        "<br><b>Esta edificação:</b> " + N(paredes.length, 0) + " paredes, " + N(TOT.pecas, 0) + " peças, " + N(TOT.areaLiquida, 1, "m²") + " de parede.</div>" +
        '<div class="rv"><div>Documento<b>' + (docO.numero ? esc(docO.numero) : PH) + '</b></div><div>Revisão<b>' + (docO.revisao ? esc(docO.revisao) : PH) + '</b></div><div>Data<b>' + (docO.data ? esc(docO.data) : (r.data ? esc(String(r.data).split("-").reverse().join("/")) : PH)) + '</b></div><div>Formato<b>A3 · ' + NPAG + " páginas</b></div></div></div>";
      return '<div class="pg capa" id="p' + p.n + '" data-tipo="capa">' + c + "</div>";
    }
    function sumario(p) {
      var h = '<div class="cont"><h1><small>Sumário</small>As etapas, na ordem da obra</h1><div class="sum" style="width:260mm">', ult = null;
      paginas.forEach(function (q2) { if (q2.n <= 2) return; if (q2.secao !== ult) { ult = q2.secao; h += '<div class="s">' + esc(ult) + "</div>"; } h += '<div class="i">' + esc(q2.titulo) + "<span></span><b>" + q2.n + "</b></div>"; });
      h += '</div><div style="position:absolute;left:280mm;top:34mm;width:100mm"><div class="box"><b>Documentos que este manual acompanha (e não substitui):</b><br>· Pranchas do projeto executivo: paginação peça a peça de cada parede, vergas, pilaretes, armaduras;<br>· Memorial de cálculo da edificação em Blocok;<br>· Projeto da fundação.</div>' +
        '<div class="box"><b>Fora deste manual:</b> projeto de fundação, esquadrias, laje e cobertura, instalações hidráulicas e elétricas.</div></div></div>';
      return moldura(p, h, false);
    }
    function comoLer(p) {
      var ordem = ET.map(function (e) { return "<li>" + esc(e.titulo) + " <em style='color:" + MARROM + ";font-style:normal'>(p. " + e.pagina.n + ")</em></li>"; }).join("");
      var c = '<div class="cont"><h1><small>Como ler este manual</small>Cores, números e convenções</h1><div style="display:flex;gap:12mm">' +
        '<div style="width:170mm"><h2>Cores (as mesmas em todas as páginas)</h2>' + legendaHtml("legenda") +
        "<h2>Em cada etapa</h2><p>A ilustração mostra sempre a <b>mesma parede, do mesmo ponto de vista</b>: as peças e faixas da etapa em cor, o que já foi montado em cinza e o que ainda falta em traço pontilhado. Abaixo, o que fazer e, ao lado, as quantidades da etapa.</p></div>" +
        '<div style="width:110mm"><h2>Parede de referência e números das peças</h2><p>As ilustrações usam a parede <b>' + esc(pg.id) + (pg.nome ? " — " + esc(pg.nome) : "") + "</b>, a de maior número de peças (" + N(arr(pg.pecas).length, 0) + "); as outras seguem o mesmo procedimento. O número dentro de cada peça é o da prancha: assentar na ordem da numeração. Peças cortadas (recortes e peças em L) chegam prontas e numeradas.</p>" +
        "<h2>Prazos e consumos</h2><p>Consumo de argamassa, consumo do tratamento de juntas e fiadas por dia ainda não foram publicados pelo fabricante: os valores marcados <i>estimado</i> são parâmetros editáveis. A <b>" + N(dias, 0) + " " + (dias === 1 ? "dia" : "dias") + " de assentamento</b> desta parede são " + N(fiadas.length, 0) + " fiadas a " + N(por, 0) + " por dia" + estim + ".</p>" +
        "<h2>De onde vem a sequência</h2><p>Da obra real de Itacaré/BA, construída com Blocok (MARTINS et al., Brazilian Journal of Development, v. 10, n. 11, 2024), e do site oficial da Blocok. O que é escolha da RA vem marcado " + REC + ".</p></div>" +
        '<div style="width:80mm"><h2>Ordem das etapas</h2><ol style="font-size:9.8pt">' + ordem + "</ol></div></div></div>";
      return moldura(p, c, false);
    }
    function etapaPg(e) {
      var corpo = '<div class="etapa-cab"><div class="num"><small>ETAPA</small><b>' + e.n + "</b></div><div><h1>" + esc(e.titulo) + '</h1><div class="sub">' + esc(e.sub) + "</div></div></div>" +
        '<div class="ilus">' + (e.ilus || elevacao(cam, pg, e.n)) + "</div>" +
        '<div class="txt">' + (e.lista ? '<ol style="columns:2;column-gap:10mm;font-size:10pt">' + e.lista.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>" : e.frases.map(function (x) { return "<p>" + x + "</p>"; }).join("")) +
        (e.aten ? '<div class="aten"><b>Atenção.</b> ' + e.aten + "</div>" : "") + "</div>" +
        '<div class="qt"><h2 style="margin-top:0">Quantidades da etapa</h2>' + e.qt + "</div>";
      return moldura(e.pagina, corpo, e.n !== 8);
    }
    function tabelaFinal(p) {
      var rows = paredes.map(function (w) {
        var qq = obj(obj(w.pag).quant), d = BlocokExec.montagem(w.pag).diasAssentamento;
        return "<tr><td>" + esc(w.id) + (w.nome ? " — " + esc(w.nome) : "") + "</td><td class='n'>" + N(w.espessura, 0) + "</td><td class='n'>" + N(qq.pecas, 0) + "</td><td class='n'>" + N(qq.placasCompra, 0) + "</td><td class='n'>" + N(qq.pesoPecasKg, 0) + "</td><td class='n'>" + N(qq.concretoM3, 2) + "</td><td class='n'>" + N(qq.acoKg, 1) + "</td><td class='n'>" + N(qq.grampos, 0) + "</td><td class='n'>" + N(d, 0) + "</td></tr>";
      }).join("");
      var tot = "<tr class='tot'><td>Total da obra</td><td></td><td class='n'>" + N(TOT.pecas, 0) + "</td><td class='n'>" + N(TOT.placasCompra, 0) + "</td><td class='n'>" + N(TOT.pesoPecasKg, 0) + "</td><td class='n'>" + N(TOT.concretoM3, 2) + "</td><td class='n'>" + N(TOT.acoKg, 1) + "</td><td class='n'>" + N(TOT.grampos, 0) + "</td><td class='n'></td></tr>";
      var ac = arr(cons.aco).map(function (a) { return ["φ" + br(a.bitola, a.bitola % 1 ? 1 : 0) + " mm", N(a.metros, 1, "m"), N(a.kg, 1, "kg")]; });
      var c = '<div class="cont"><h1><small>Fecho</small>Tabela resumida da obra</h1><div style="display:flex;gap:10mm"><div style="width:250mm"><h2>Peças, concreto e aço por parede</h2>' +
        "<table><tr><th>Parede</th><th class='n'>Esp. (cm)</th><th class='n'>Peças</th><th class='n'>Placas p/ compra</th><th class='n'>Peso das peças (kg)</th><th class='n'>Concreto (m³)</th><th class='n'>Aço (kg)</th><th class='n'>Grampos</th><th class='n'>Dias assent.<span class='est'> (est.)</span></th></tr>" + rows + tot + "</table>" +
        '<div class="box">Quantidades do cálculo e da paginação, sem perdas além do plano de corte. O aço é a armadura construtiva do motor executivo; a calculada (memorial) prevalece onde for maior. Dias de assentamento: ' + N(por, 0) + " fiadas por dia" + estim + ", por parede, uma equipe.</div></div>" +
        '<div style="width:118mm"><h2>Peças por espessura</h2><table><tr><th>Esp. (cm)</th><th class="n">Peças</th><th class="n">Placas p/ compra</th><th class="n">Área (m²)</th></tr>' +
        arr(cons.porEspessura).map(function (e) { return "<tr><td>" + N(e.espessura, 0) + "</td><td class='n'>" + N(e.pecas, 0) + "</td><td class='n'>" + N(e.placasCompra, 0) + "</td><td class='n'>" + N(e.area, 1) + "</td></tr>"; }).join("") + "</table>" +
        "<h2>Aço por bitola</h2><table><tr><th>Bitola</th><th class='n'>Comprimento</th><th class='n'>Massa</th></tr>" + ac.map(function (a) { return "<tr><td>" + a[0] + "</td><td class='n'>" + a[1] + "</td><td class='n'>" + a[2] + "</td></tr>"; }).join("") + "</table>" +
        "<h2>Tratamento de juntas" + estim + "</h2><table><tr><td>Tela de fibra de vidro</td><td class='n'>" + N(TOT.telaM, 1, "m") + "</td></tr><tr><td>Argamassa AC-III</td><td class='n'>" + N(TOT.acIIIkg, 1, "kg") + "</td></tr><tr><td>Selador</td><td class='n'>" + N(TOT.seladorL, 1, "L") + "</td></tr></table></div></div></div>";
      return moldura(p, c, false);
    }

    var html = "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>" + esc("Manual de montagem — Alvenaria Blocok — " + (obraO.nome || "obra")) + "</title><style>" + CSS + "</style></head><body>";
    paginas.forEach(function (p) {
      if (p.tipo === "capa") html += capa(p);
      else if (p.tipo === "sumario") html += sumario(p);
      else if (p.tipo === "como_ler") html += comoLer(p);
      else if (p.tipo === "livre") html += moldura(p, p.corpo(p), false);
      else if (p.tipo === "etapa") html += etapaPg(ET[p.etapa - 1]);
      else html += tabelaFinal(p);
    });
    html += "</body></html>";

    // varredura de valores indefinidos no texto
    var txt = html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
    var ach = txt.match(/\b(undefined|nan|null|infinity)\b/gi);
    if (ach) {
      avisos.push("O manual continha " + ach.length + " valor(es) indefinido(s), trocado(s) por “[valor indefinido]”.");
      html = html.replace(/(>[^<]*?)\b(undefined|NaN|null|Infinity)\b/gi, function (m0, a) { return a + '<span class="ph">[valor indefinido]</span>'; });
    }
    if (r.ok === false) avisos.push("O cálculo desta revisão tem itens não atendidos (ver o memorial): manual não liberado para a obra.");
    if (arr(r.pendencias).length) avisos.push(arr(r.pendencias).length + " pendência(s) do cálculo em aberto (ver o memorial).");
    return { ok: true, html: html, paginas: paginas, avisos: avisos, parede: pg.id };
  }

  return { gerar: gerar };
});
