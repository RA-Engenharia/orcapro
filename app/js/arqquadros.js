/* =====================================================================
 * arqquadros.js — OS QUADROS DAS PRANCHAS DE ARQUITETURA (motor PURO, ES5, sem DOM).
 * Tabelas do desenho da casa (AcoPranchas.Desenho.tabela), uma função por quadro. Cada uma recebe o
 * Desenho `D`, o canto (x, y) e a largura disponível `w`, e devolve { w, h } (o que ocupou).
 *
 *   quadroAreas(D, x, y, w, idx)            ÁREAS: terreno, construída existente / a demolir / a construir / total, projeção
 *   quadroIndices(D, x, y, w, idx)          ÍNDICES: ocupação, permeabilidade, aproveitamento × limite × ATENDE / NÃO ATENDE
 *   quadroRecuos(D, x, y, w, idx)           RECUOS por lado da divisa (edificação e cobertura)
 *   quadroEsquadrias(D, x, y, w, esq)       ESQUADRIAS: código, tipo, dimensão, peitoril, material, quantidade por fase
 *   quadroAcabamentos(D, x, y, w, ambs)     ACABAMENTOS por ambiente: área, piso, rodapé, parede, forro, pé-direito
 *   quadroLuminarias(D, x, y, w, ...)       resumo do forro
 *   detalheEsquadrias(D, x, y, w, esq, o)   elevação 1:25 cotada de cada tipo do quadro de esquadrias (P01, J01…), só com os dados do modelo
 * O que a lei do município pede e o modelo não traz sai com a palavra "informe" — nunca um número inventado.
 * Teste: tools/ (pranchas de arquitetura)
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  var VERMELHO = "#c00000";
  /* o que o modelo não traz: "informe" em vermelho; no PADRÃO GRÁFICO (js/arqestilo.js) a folha sai com um traço e quem projeta é avisado na janela (ArqQuadros.faltas, lido por js/arqpranchas.js) */
  function grafico() { var E = global.ArqEstilo; if (!E && typeof require === "function") { try { E = require("./arqestilo.js"); } catch (e) { E = null; } } return !!(E && E.grafico); }
  function falta(t) {
    if (!grafico()) return { t: t, cor: VERMELHO };
    if (t === "NÃO ATENDE") return { t: t, cor: null };
    ArqQuadros.faltas++; return { t: "-", cor: null };
  }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  /* a largura das colunas, escalada para a largura disponível (as proporções ficam) */
  function cols(def, w) {
    var tot = 0; def.forEach(function (c) { tot += c.f; });
    return def.map(function (c) { return { t: c.t, w: c.f / tot * w, al: c.al }; });
  }
  function tabela(D, x, y, w, titulo, def, linhas, o) {
    o = o || {};
    var T = D.E.T, hT = 0;
    if (titulo) { D.texto(x, y + T.tabelaCab * 0.8, titulo, T.tabelaCab, grafico() ? { negrito: true } : { peso: 0.2 }); hT = T.tabelaCab * 1.5 + 1.2; }
    /* padrão gráfico: o cabeçalho em cinza claro, as linhas de dentro finas e só o contorno grosso. Com todas as linhas na mesma força o quadro pesava mais que o desenho ao lado */
    var fino = null, fsc = o.fsc || T.tabelaCab * 0.85;
    if (grafico()) {
      var nl = 1; def.forEach(function (c) { if (Array.isArray(c.t)) nl = Math.max(nl, c.t.length); });
      D.add('<rect x="' + n3(x) + '" y="' + n3(y + hT) + '" width="' + n3(w) + '" height="' + n3(nl * fsc * 1.3 + 2.4) + '" fill="#eceef0" stroke="none" data-cam="ARQ-TABELA"/>');
      fino = D.E.camadas["MET-TABELA"]; D.E.camadas["MET-TABELA"] = { mm: 0.13, dash: null, cor: "#6b7178" };
    }
    var r; try { r = D.tabela(x, y + hT, cols(def, w), linhas, { fs: o.fs || T.tabela, fsc: fsc }); } finally { if (fino) D.E.camadas["MET-TABELA"] = fino; }
    if (fino) D.ret(x, y + hT, r.w, r.h, "MET-TABELA");
    return { w: r.w, h: r.h + hT };
  }
  function n3(v) { return String(Math.round(v * 1000) / 1000); }
  function c2(v) { return br(v, 2); }

  function quadroAreas(D, x, y, w, idx) {
    var a = idx.areas, t = idx.terreno, p = idx.projecao;
    var L = [
      ["ÁREA DO TERRENO", t.area != null ? c2(t.area) : falta("informe")],
      ["CONSTRUÍDA EXISTENTE (A MANTER)", c2(a.existente)], ["A DEMOLIR", c2(a.demolir)], ["A CONSTRUIR (AMPLIAÇÃO / REFORMA)", c2(a.construir)],
      { total: [{ t: "ÁREA CONSTRUÍDA TOTAL", cor: null }, c2(a.total)] },
      ["PROJEÇÃO DA EDIFICAÇÃO (APÓS A OBRA)", c2(p.depois)], ["PROJEÇÃO DA EDIFICAÇÃO (SITUAÇÃO EXISTENTE)", c2(p.antes)],
      ["ÁREA PERMEÁVEL (DESCOBERTA)", c2(idx.permeavel.area)]
    ];
    return tabela(D, x, y, w, "QUADRO DE ÁREAS (m²)", [{ t: "DISCRIMINAÇÃO", f: 4.2, al: "E" }, { t: "ÁREA m²", f: 1.2, al: "D" }], L);
  }
  function quadroIndices(D, x, y, w, idx) {
    var L = idx.verificacao.map(function (v) {
      var val = v.valor == null ? "-" : (v.un === "%" ? c2(v.valor) + " %" : c2(v.valor));
      var lim = v.limite == null ? falta("informe") : ((v.op === "<=" ? "≤ " : "≥ ") + c2(v.limite) + (v.un === "%" ? " %" : ""));
      var sit = v.atende === true ? "ATENDE" : (v.atende === false ? falta("NÃO ATENDE") : { t: "-", cor: null });
      return [v.rotulo, val, lim, sit];
    });
    var extra = idx.antes && idx.antes.ocupacaoPct != null ? [["Ocupação antes da obra (existente)", c2(idx.antes.ocupacaoPct) + " %", "", ""]] : [];
    return tabela(D, x, y, w, "ÍNDICES URBANÍSTICOS", [{ t: "ÍNDICE", f: 3.4, al: "E" }, { t: "PROJETO", f: 1.5, al: "D" }, { t: "LIMITE", f: 1.5, al: "D" }, { t: "SITUAÇÃO", f: 1.8, al: "C" }], L.concat(extra));
  }
  function quadroRecuos(D, x, y, w, idx) {
    var L = arr(idx.recuos).map(function (r) {
      return [txt(r.nome).toUpperCase(), c2(r.comprimento), r.recuo == null ? "-" : c2(r.recuo), r.recuoCobertura == null ? "-" : c2(r.recuoCobertura)];
    });
    if (!L.length) L = [[falta("sem divisa no modelo"), "", "", ""]];
    return tabela(D, x, y, w, "RECUOS (m)", [{ t: "DIVISA", f: 2.6, al: "E" }, { t: "TESTADA", f: 1.4, al: "D" }, { t: "EDIFICAÇÃO", f: 1.6, al: "D" }, { t: "COBERTURA", f: 1.6, al: "D" }], L);
  }
  /* A MEDIDA DA PORTA NO QUADRO É A DA FOLHA (24/12/2026): 80 x 210, que é como se compra; o vão da parede (90 x 215, com o batente) vai na observação */
  function medEsq(q) { return q && q.folha ? q.folha : { largura: q.largura, altura: q.altura }; }
  function vaoEsq(q) { return q && q.folha ? "vão " + Math.round(q.largura * 100) + " x " + Math.round(q.altura * 100) : ""; }
  function quadroEsquadrias(D, x, y, w, esq) {
    var L = arr(esq).map(function (q) {
      var tot = (q.qtd.novo || 0) + (q.qtd.existente || 0), md = medEsq(q);
      var obs = q.dimPadrao ? falta("conferir medida") : vaoEsq(q);
      return [q.cod, q.tipo === "porta" ? "Porta" : "Janela", txt(q.nome), String(Math.round(md.largura * 100)), String(Math.round(md.altura * 100)), String(Math.round(q.peitoril * 100)),
        txt(q.material) || falta("informe"), String(q.qtd.existente || 0), String(q.qtd.novo || 0), String(q.qtd.demolido || 0), String(tot), obs];
    });
    if (!L.length) L = [[falta("sem portas nem janelas no modelo"), "", "", "", "", "", "", "", "", "", "", ""]];
    return tabela(D, x, y, w, "QUADRO DE ESQUADRIAS", [{ t: "COD", f: 1 }, { t: "TIPO", f: 1.5 }, { t: "DESCRIÇÃO", f: 4.4, al: "E" }, { t: ["LARG", "(cm)"], f: 1.2 }, { t: ["ALT", "(cm)"], f: 1.2 }, { t: ["PEIT", "(cm)"], f: 1.2 },
      { t: "MATERIAL", f: 2.4, al: "E" }, { t: ["EXIST.", "MANTER"], f: 1.4 }, { t: ["A", "CONSTR."], f: 1.4 }, { t: ["A", "DEMOL."], f: 1.4 }, { t: ["QTD", "FINAL"], f: 1.2 }, { t: "OBS", f: 2.2, al: "E" }], L);
  }
  function quadroAcabamentos(D, x, y, w, ambs) {
    var L = arr(ambs).map(function (a) {
      function v(s) { return s ? s : falta("informe"); }
      return [txt(a.numero), txt(a.nome).toUpperCase(), c2(a.area), v(a.piso), v(a.rodape), v(a.parede), v(a.forro), c2(a.pe)];
    });
    if (!L.length) L = [[falta("sem ambiente no modelo"), "", "", "", "", "", "", ""]];
    return tabela(D, x, y, w, "QUADRO DE ACABAMENTOS POR AMBIENTE", [{ t: "Nº", f: 0.8 }, { t: "AMBIENTE", f: 2.6, al: "E" }, { t: ["ÁREA", "(m²)"], f: 1.2 }, { t: "PISO", f: 3.2, al: "E" }, { t: "RODAPÉ", f: 2, al: "E" },
      { t: "PAREDES", f: 3.2, al: "E" }, { t: "FORRO", f: 3.2, al: "E" }, { t: ["PÉ-DIREITO", "(m)"], f: 1.5 }], L);
  }
  /* ÁREAS POR AMBIENTE da planta (área do MODELO, nunca digitada) + o total do pavimento; ambiente sem área vira "informe" */
  function quadroAreasAmbientes(D, x, y, w, ambs, titulo) {
    var tot = 0, L = arr(ambs).map(function (a, i) { var ar = isFinite(+a.area) && a.area > 0 ? +a.area : null; if (ar != null) tot += ar; return [txt(a.numero) || String(i + 1), txt(a.nome).toUpperCase(), ar != null ? c2(ar) : falta("informe")]; });
    if (!L.length) L = [[falta("sem ambiente no modelo"), "", ""]];
    else L.push({ total: ["", "TOTAL", c2(tot)] });
    return tabela(D, x, y, w, titulo || "QUADRO DE ÁREAS POR AMBIENTE", [{ t: "Nº", f: 0.8 }, { t: "AMBIENTE", f: 3.2, al: "E" }, { t: ["ÁREA", "(m²)"], f: 1.3 }], L);
  }
  function quadroForros(D, x, y, w, forros, ambs, nLum) {
    var por = {}; arr(ambs).forEach(function (a) { por[a.id] = a; });
    var L = arr(forros).map(function (f) { var a = por[f.ambienteId]; return [txt(a ? a.nome : f.id).toUpperCase(), txt(f.tipo) || falta("informe"), (f.cota > 0 ? "+" : "") + c2(f.cota), c2(f.area)]; });
    L.push({ total: [{ t: "LUMINÁRIAS (símbolo no desenho)", cor: null }, "", "", String(nLum)] });
    return tabela(D, x, y, w, "QUADRO DE FORROS", [{ t: "AMBIENTE", f: 2.6, al: "E" }, { t: "TIPO", f: 3.4, al: "E" }, { t: "NÍVEL (m)", f: 1.4 }, { t: ["ÁREA", "(m²)"], f: 1.2 }], L);
  }

  /* DETALHE DAS ESQUADRIAS (F1, 14/11/2026 — o padrão do Rogério: "tabelas de portas e janelas com detalhe"): a ELEVAÇÃO de cada tipo do quadro (P01, J01…) em 1:25, cotada,
     só com o que o modelo traz: largura, altura, peitoril, o nome da família e o material (informe, em vermelho, quando falta). A divisão das folhas vem do NOME da família
     (de correr = duas folhas com a seta do movimento; o resto = uma folha): o modelo não traz ferragem, vidro nem perfil, e o detalhe NÃO inventa. medir: só devolve a altura. */
  /* A ELEVAÇÃO NO PADRÃO GRÁFICO: marco, folhas com montante e o vidro com o reflexo. O número de folhas é o que o NOME da família diz ("de correr 4 folhas"); a porta de giro leva o
     tracejado que aponta para a dobradiça, no lado que o modelo diz. A largura do perfil (5 cm) é só traço: não é cotada, porque o modelo não a traz. */
  function caixilho(D, x, y, L, H, K, q, corre) {
    var m = 0.05 * K, p = 0.045 * K, nome = txt(q.nome) + " " + txt(q.famId), mf = /(\d+)\s*folhas?/i.exec(nome), nf = mf ? Math.max(1, Math.min(8, +mf[1])) : (corre ? 2 : 1), i, folha = L - 2 * m;
    var vidro = q.tipo === "janela" || corre || /vidro/i.test(nome + " " + txt(q.material)), peDaFolha = q.tipo === "porta" ? 0 : m;   /* a porta não tem marco embaixo */
    function ret(a, b, w, h, cam) { if (w > 0.2 && h > 0.2) D.ret(a, b, w, h, cam); }
    ret(x, y, L, H, "ARQ-PAREDE-VAO"); ret(x + m, y + m, folha, H - m - peDaFolha, "ARQ-VAO");
    for (i = 0; i < nf; i++) {
      var fx = x + m + folha * i / nf, fw = folha / nf, fy = y + m, fh = H - m - peDaFolha;
      if (i) D.linha(fx, fy, fx, fy + fh, "ARQ-VAO");
      if (vidro) {
        ret(fx + p, fy + p, fw - 2 * p, fh - 2 * p, "ARQ-FINA");
        var gx = fx + p, gy = fy + p, gw = fw - 2 * p, gh = fh - 2 * p, u = Math.min(gw, gh) * 0.28;
        if (u > 2) [0, 0.35].forEach(function (d) { var a = u * (1 + d); D.linha(gx + gw * 0.18, gy + gh * 0.22 + a, gx + gw * 0.18 + a, gy + gh * 0.22, "ARQ-REFLEXO"); });
        if (corre) { var ym = fy + fh * 0.62, sg = i % 2 ? -1 : 1, x1 = fx + fw / 2 - sg * fw * 0.16, x2 = fx + fw / 2 + sg * fw * 0.16; D.linha(x1, ym, x2, ym, "ARQ-FINA"); D.cheio([[x2, ym], [x2 - sg * 2, ym - 0.7], [x2 - sg * 2, ym + 0.7]], "#111111"); }
      }
      if (!corre && q.tipo === "porta") {
        /* o vértice do tracejado fica na dobradiça */
        var dir = nf > 1 ? i % 2 === 1 : !!q.maoDireita, xd = dir ? fx + fw : fx, xa = dir ? fx : fx + fw, yh = fy + fh - 1.05 * K, xm = dir ? fx + 0.06 * K : fx + fw - 0.06 * K;
        D.linha(xa, fy, xd, fy + fh / 2, "ARQ-ABERTURA"); D.linha(xd, fy + fh / 2, xa, fy + fh, "ARQ-ABERTURA");
        if (yh > fy) { D.circ(xm, yh, 0.6, "ARQ-FINA"); D.linha(xm, yh, xm + (dir ? 1 : -1) * 0.11 * K, yh, "ARQ-VAO"); }
      }
    }
  }
  /* os blocos do detalhe caem em folhas diferentes: o título diz QUAIS esquadrias estão ali ("P01 A P06"), e não "continuação" de uma folha que a pessoa nem abriu */
  function faixaCod(lista) { var a = txt(lista[0].cod), b = txt(lista[lista.length - 1].cod); return a === b ? a : a + " A " + b; }
  function detalheEsquadrias(D, x, y, w, esq, o) {
    o = o || {};
    var T = D.E.T, K = 40, lista = arr(esq), hTit = T.tabelaCab * 1.5 + 1.2, hL = T.nota * 1.6 + 1.5, cx = x, cy = y + hTit, rowH = 0, usada = 0, AD = global.ArqDesenho || (typeof require === "function" ? require("./arqdesenho.js") : null);
    function lw(s) { return AD ? AD.largTexto(s, T.nota) : s.length * T.nota * 0.62; }
    if (!o.medir) D.texto(x, y + T.tabelaCab * 0.8, "DETALHE DAS ESQUADRIAS - ELEVAÇÃO (ESC 1:25)" + (grafico() && lista.length ? " - " + faixaCod(lista) : o.continuacao ? " - CONTINUAÇÃO" : ""), T.tabelaCab, grafico() ? { negrito: true } : { peso: 0.2 });
    if (!lista.length) return { w: 0, h: 0 };
    lista.forEach(function (q) {
      var L = Math.max(0.1, +q.largura || 0) * K, pe = Math.max(0, +q.peitoril || 0), A = Math.max(0.1, +q.altura || 0) * K, Hv = pe * K + A;
      var nome = txt(q.nome).toUpperCase().slice(0, 28), rot = txt(q.cod) + " - " + (nome || (q.tipo === "porta" ? "PORTA" : "JANELA")), mat = txt(q.material);
      var cw = Math.max(L + 30, lw(rot) + 4, 52), ch = hL + Hv + 12 + 6;
      if (cx > x && cx + cw > x + w) { cx = x; cy += rowH + 5; rowH = 0; }
      rowH = Math.max(rowH, ch); usada = Math.max(usada, cx + cw - x);
      if (!o.medir) {
        var x0 = cx + 18 + (cw - 30 - L) / 2, yb = cy + hL + Hv + 1.5, yt = yb - Hv, corre = /correr/i.test(txt(q.famId) + " " + txt(q.nome));
        D.texto(cx, cy + T.nota * 0.8, rot, T.nota);
        D.linha(x0 - 6, yb, x0 + L + 6, yb, "ARQ-TERRENO");                                   /* o piso acabado */
        var yv0 = yb - pe * K;                                                              /* a base do vão (peitoril) */
        if (grafico()) caixilho(D, x0, yt, L, yv0 - yt, K, q, corre);
        else {
        D.ret(x0, yt, L, yv0 - yt, "ARQ-VAO");                                              /* o vão */
        D.ret(x0 + 0.8, yt + 0.8, L - 1.6, yv0 - yt - 1.6, "ARQ-FINA");                     /* o marco (folga de 2 cm no papel) */
        }
        if (corre && !grafico()) {
          D.linha(x0 + L / 2, yt + 0.8, x0 + L / 2, yv0 - 0.8, "ARQ-FINA");
          var ym = (yt + yv0) / 2; D.linha(x0 + 3, ym, x0 + L / 2 - 3, ym, "ARQ-FINA"); D.cheio([[x0 + L / 2 - 3, ym], [x0 + L / 2 - 5.2, ym - 0.9], [x0 + L / 2 - 5.2, ym + 0.9]], "#000");
          D.linha(x0 + L / 2 + 3, ym, x0 + L - 3, ym, "ARQ-FINA"); D.cheio([[x0 + L / 2 + 3, ym], [x0 + L / 2 + 5.2, ym - 0.9], [x0 + L / 2 + 5.2, ym + 0.9]], "#000");
        }
        /* cotas: largura embaixo; altura (e o peitoril, quando há) à esquerda */
        D.cota(x0, yb + 5, x0 + L, yb + 5, 0, AD ? AD.cotaTxt(+q.largura) : br(+q.largura, 2), { desde: [false, false], semExt: true });
        var xv = x0 - 6, pv = pe > 0.005 ? [[xv, yb], [xv, yv0], [xv, yt]] : [[xv, yb], [xv, yt]], vv = pe > 0.005 ? [AD ? AD.cotaTxt(pe) : br(pe, 2), AD ? AD.cotaTxt(+q.altura) : br(+q.altura, 2)] : [AD ? AD.cotaTxt(+q.altura) : br(+q.altura, 2)];
        D.cadeia(pv, 0, vv, { offs: [4.5], desde: pv.map(function () { return false; }), semExt: true });
        if (q.dimPadrao && !grafico()) D.texto(cx + cw - 2, cy + T.nota * 0.8, "CONFERIR MEDIDA", T.nota * 0.8, { al: "D", cor: VERMELHO });
        if (!mat && !grafico()) D.texto(cx + cw - 2, yb + 5 + T.nota * 1.4, "MATERIAL: INFORME", T.nota * 0.8, { al: "D", cor: VERMELHO });
      }
      cx += cw + 4;
    });
    return { w: usada, h: (cy + rowH) - y };
  }

  var ArqQuadros = { faltas: 0, quadroAreas: quadroAreas, quadroAreasAmbientes: quadroAreasAmbientes, quadroIndices: quadroIndices, quadroRecuos: quadroRecuos, quadroEsquadrias: quadroEsquadrias, medEsq: medEsq, vaoEsq: vaoEsq, quadroAcabamentos: quadroAcabamentos, quadroForros: quadroForros, detalheEsquadrias: detalheEsquadrias, tabela: tabela };
  global.ArqQuadros = ArqQuadros;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqQuadros;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
