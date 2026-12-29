/* =====================================================================
 * fundbaldramedesenho.js — desenhos (SVG) do baldrame: elevação com as barras separadas por posição, envoltórias de
 * cortante e momento e a seção. Motor PURO (ES5): recebe o resultado do FundBaldrame. Cotas em cm.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", ACO = "#c0392b", CONC = "#e9ecef", AZUL = "#1b4f8a";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function poli(pts, fill, stroke, esp) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (esp || 1) + '"/>'; }
  function caminho(pts, cor, esp) { return '<polyline points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="none" stroke="' + cor + '" stroke-width="' + (esp || 1.6) + '"/>'; }
  function cotaH(x1, x2, y, s) { return linha(x1, y, x2, y, CINZA) + linha(x1, y - 4, x1, y + 4, CINZA) + linha(x2, y - 4, x2, y + 4, CINZA) + texto((x1 + x2) / 2, y - 4, s); }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  var W = 760, M = 46;

  function escala(res) {
    var g = res.geo, total = g.vaos.reduce(function (s, x) { return s + x * 100; }, 0), k = (W - 2 * M) / (total + g.apoio), x0 = M + g.apoio / 2 * k;
    return { total: total, k: k, X: function (x) { return x0 + x * k; }, eixos: g.vaos.reduce(function (a, x) { a.push(a[a.length - 1] + x * 100); return a; }, [0]) };
  }

  function elevacao(res) {
    var g = res.geo, E = escala(res), X = E.X, H = 64, top = 22, fundo = top + H, c = "";
    var lista = res.detalhamento ? dep("FundBaldrame", "./fundbaldrame.js").barrasDosVaos(g, res.detalhamento) : [];
    var ky = H / g.h, cob = res.tramos[0].entrada.cobrimento;
    c += poli([[X(-g.apoio / 2), top], [X(E.total + g.apoio / 2), top], [X(E.total + g.apoio / 2), fundo], [X(-g.apoio / 2), fundo]], CONC, "#1d2733", 1.4);
    E.eixos.forEach(function (x, i) {
      c += poli([[X(x - g.apoio / 2), fundo], [X(x + g.apoio / 2), fundo], [X(x + g.apoio / 2), fundo + 16], [X(x - g.apoio / 2), fundo + 16]], "#c8ced6", CINZA) + linha(X(x), top - 8, X(x), fundo + 22, CINZA, 0.8, ' stroke-dasharray="6 3 1 3"') + texto(X(x), 11, "P" + (i + 1));
    });
    lista.forEach(function (it) {
      if (it.p.tipo === "estribo" && it.p.zonas) it.p.zonas.forEach(function (z) { for (var i = 0; i < z.n; i++) { var x = X(it.x0 + z.x0 + Math.min(z.len, i * it.p.s)); c += linha(x, top + cob * ky, x, fundo - cob * ky, ACO, 0.5); } });
      else if (it.trecho) { var y = /positiva/.test(it.p.tipo) ? fundo - (cob + 1) * ky : top + (cob + 1) * ky; c += linha(X(it.trecho[0]), y, X(it.trecho[1]), y, ACO, 1.8); }
    });
    var y0 = fundo + 34;
    g.vaos.forEach(function (v, i) { c += cotaH(X(E.eixos[i]), X(E.eixos[i + 1]), y0, fmt(v * 100)); });
    /* posições separadas: estribos por vão e as barras longitudinais, cada uma na sua linha */
    var porVao = {}, maxEst = 1;
    lista.forEach(function (it) { if (it.p.tipo === "estribo") { porVao[it.tramo] = (porVao[it.tramo] || 0) + 1; maxEst = Math.max(maxEst, porVao[it.tramo]); } });
    var y = y0 + 44 + (maxEst - 1) * 14, jaEst = {};
    lista.forEach(function (it) {
      var p = it.p, qtd = it.qtd != null ? it.qtd : p.qtd;
      /* um vão com estribo c/10 nas pontas e c/20 no meio tem duas posições: uma em cada linha, senão os textos se montam */
      if (p.tipo === "estribo") { var n = jaEst[it.tramo] = (jaEst[it.tramo] || 0) + 1; c += texto(X(it.x0 + g.vaos[it.tramo] * 50), y0 + 4 + 14 * n, p.id + " — " + qtd + " Ø" + fmt(p.phi) + " c/" + fmt(p.s, p.s % 1 ? 1 : 0) + " C=" + fmt(p.comprimentoCm)); return; }
      if (!it.trecho) return;
      var a = X(it.trecho[0]), b = X(it.trecho[1]), dy = /positiva/.test(p.tipo) ? -7 : 7, pts = [[a, y], [b, y]];
      (p.ganchos || []).forEach(function (gc) { if (gc.lado === "esq") pts.unshift([a, y + dy]); else if (gc.lado === "dir") pts.push([b, y + dy]); });
      c += caminho(pts, ACO) + texto((a + b) / 2, y - 4, p.id + " — " + qtd + " Ø" + fmt(p.phi, p.phi % 1 ? 1 : 0) + " C=" + fmt(p.comprimentoCm));
      y += 22;
    });
    c += texto(W / 2, y + 6, "ELEVAÇÃO — baldrame " + fmt(g.bw) + "×" + fmt(g.h) + " cm (comprimentos sem perdas)");
    return svg(W, y + 14, c, "Elevação do baldrame com a armadura");
  }

  function envoltoria(res, chaves, titulo, un) {
    var E = escala(res), X = E.X, c = "", vmax = 1e-9, y0 = 78;
    res.diags.forEach(function (d) { chaves.forEach(function (k) { d[k[0]].forEach(function (v) { vmax = Math.max(vmax, Math.abs(v)); }); }); });
    var ky = 55 / vmax;
    chaves.forEach(function (k) {
      res.diags.forEach(function (d, j) {
        var x0 = E.eixos[j], pts = [[X(x0), y0]].concat(d.x.map(function (x, i) { return [X(x0 + x * 100), y0 + k[1] * d[k[0]][i] * ky]; }), [[X(E.eixos[j + 1]), y0]]);
        c += poli(pts, "rgba(27,79,138,0.14)", AZUL, 1.2);
        var im = 0; d[k[0]].forEach(function (v, i) { if (v > d[k[0]][im]) im = i; });
        if (d[k[0]][im] > 0.05) c += texto(X(x0 + d.x[im] * 100), y0 + k[1] * d[k[0]][im] * ky + (k[1] > 0 ? 12 : -4), fmt(d[k[0]][im], 1));
      });
    });
    c += linha(X(0), y0, X(E.total), y0, "#1d2733", 1.2);
    c += texto(W / 2, 152, titulo + " (" + un + ", valores de cálculo)");
    return svg(W, 160, c, titulo);
  }

  function secao(res) {
    var g = res.geo, cob = res.tramos[0].entrada.cobrimento, k = 150 / Math.max(g.h, g.bw), x0 = 70, y0 = 20, c = "";
    var X = function (z) { return x0 + (z + g.bw / 2) * k; }, Y = function (y) { return y0 + (g.h - y) * k; };
    c += poli([[X(-g.bw / 2), Y(0)], [X(g.bw / 2), Y(0)], [X(g.bw / 2), Y(g.h)], [X(-g.bw / 2), Y(g.h)]], CONC, "#1d2733", 1.4);
    c += poli([[X(-g.bw / 2 + cob), Y(cob)], [X(g.bw / 2 - cob), Y(cob)], [X(g.bw / 2 - cob), Y(g.h - cob)], [X(-g.bw / 2 + cob), Y(g.h - cob)]], "none", ACO, 1.6);
    var vistos = {};
    (res.detalhe.posicoes || []).forEach(function (p) {
      if (p.tipo === "estribo" || p.tramo !== 0) return;
      p.barras.forEach(function (b) { var v = b[Math.floor(b.length / 2)], chave = Math.round(v[1]) + "|" + Math.round(v[2]); if (vistos[chave]) return; vistos[chave] = 1; c += '<circle cx="' + r1(X(v[2])) + '" cy="' + r1(Y(v[1])) + '" r="' + r1(Math.max(2.4, p.phi / 20 * k)) + '" fill="' + ACO + '"/>'; });
    });
    c += cotaH(X(-g.bw / 2), X(g.bw / 2), Y(0) + 22, "bw = " + fmt(g.bw)) + texto(X(g.bw / 2) + 10, Y(g.h / 2) + 4, "h = " + fmt(g.h), ' text-anchor="start"');
    c += texto(x0 + g.bw * k / 2, Y(0) + 40, "SEÇÃO no vão 1 · cobrimento " + fmt(cob, 1) + " cm");
    return svg(x0 + g.bw * k + 100, Y(0) + 50, c, "Seção transversal do baldrame");
  }

  function figuras(res) {
    var out = [];
    if (res.detalhamento) out.push({ titulo: "Elevação com a armadura", svg: elevacao(res) }, { titulo: "Seção", svg: secao(res) });
    out.push({ titulo: "Momento fletor (envoltória)", svg: envoltoria(res, [["Mpos", 1], ["Mneg", -1]], "Momento fletor: tração embaixo para baixo", "kN·m") });
    out.push({ titulo: "Cortante (envoltória)", svg: envoltoria(res, [["V", -1]], "Cortante máximo em módulo", "kN") });
    return out;
  }

  var FundBaldrameDesenho = { figuras: figuras, elevacao: elevacao, secao: secao, envoltoria: envoltoria };
  global.FundBaldrameDesenho = FundBaldrameDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundBaldrameDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
