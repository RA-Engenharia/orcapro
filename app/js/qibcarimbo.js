/* QibCarimbo — o carimbo (selo) de uma folha do QiBuilder vira o MODELO DE
 * CARIMBO DA CONTA no OrçaPRO.
 *
 * Por quê: o escritório que sai do QiBuilder já tem o carimbo dele desenhado
 * na folha (.cad). Redesenhar à mão erra medida e esquece campo; ler o arquivo
 * dá o carimbo igual, em milímetro.
 *
 * ⚠ O MODELO É DADO DA CONTA, NÃO CÓDIGO. Ele fica no cadastro da empresa
 * (prefs.carimboConta, via Empresa.salvarCarimboConta) e só existe na conta de
 * quem importou. Nada de cliente entra em js/ (CLAUDE.md §5).
 *
 * Modelo (versão 1), mm, origem no canto SUPERIOR esquerdo da coluna, y para
 * baixo (a mesma convenção das primitivas do Prancha.carimboRA):
 *   { versao, origem, nome, w, h, papel: {w, h},
 *     linhas: [{x1,y1,x2,y2,pena}], faixas: [{x,y,w,h}] (cabeçalho cheio),
 *     textos: [{s, x, y, h, al:"E"|"C"|"D", negrito, campo?, largura?}],
 *     logo: {x,y,w,h} | null, logoImagem: "data:image/png;base64,..." | "" }
 * `campo` = a chave do dado do OrçaPRO que preenche o texto (obra, local,
 * proprietario, pavimento, conteudo, data, folhaN, folhas, rev*, projeto);
 * sem `campo` o texto é fixo (rótulos, notas, dados da empresa).
 */
(function (global) {
  "use strict";

  function num(x, d) { var n = +x; return isFinite(n) ? n : (d == null ? 0 : d); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function txt(s) { return String(s == null ? "" : s); }

  /* nome do campo no QiBuilder → chave do OrçaPRO. O que não está aqui fica
   * com o texto gravado no modelo (ex.: "Notas Elétricas" do escritório). */
  var CAMPOS = {
    "Título": "obra", "Projeto - Título": "obra", "Projeto - Endereço": "local", "Projeto - Cliente": "proprietario",
    "Pavimento": "pavimento", "Desenho - Pavimento": "pavimento", "Conteúdo da Prancha": "conteudo", "Desenho - Título": "conteudo",
    "Nº da folha": "folhaN", "Nº de folhas": "folhas", "Data": "data", "Desenho - Data": "data", "Escala": "escala",
    "Revisões - Números": "revNumero", "Revisões - Comentários": "revDescricao", "Revisões - Datas": "revData", "Revisões - Autores": "revAutor",
    "Projeto - Tipo": "projeto", "Disciplina": "projeto", "Conferência": "revisor"
  };

  /* lido = QibLeitor.ler(bytes do .cad). opts.xMin (cm) força a borda esquerda da coluna. */
  function extrair(lido, opts) {
    opts = opts || {};
    var O = lido.objs, k, ids = Object.keys(O);
    function o(id) { return id ? O[id] || null : null; }
    function P(id) { var p = o(id); return p ? { x: num(p.x), y: num(p.y) } : null; }
    var hatch = [], lines = [], polys = [], textos = [], circ = [], imgs = [];
    ids.forEach(function (i) {
      var e = O[i];
      if (e._c === "TCadHatch") hatch.push(e); else if (e._c === "TCadLine") lines.push(e); else if (e._c === "TCadPolygon") polys.push(e);
      else if (e._c === "TCadText" || e._c === "TCadField") textos.push(e); else if (e._c === "TCadCircle") circ.push(e); else if (e._c === "TCadImage") imgs.push(e);
    });
    /* papel: a maior moldura (linhas e polígonos), em cm */
    var X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9;
    function caixa(p) { if (!p) return; X0 = Math.min(X0, p.x); X1 = Math.max(X1, p.x); Y0 = Math.min(Y0, p.y); Y1 = Math.max(Y1, p.y); }
    lines.forEach(function (l) { caixa(P(l.initialPos)); caixa(P(l.finalPos)); });
    polys.concat(hatch).forEach(function (pl) { (pl.points || []).forEach(function (q) { caixa(P(q)); }); });
    if (!(X1 > X0)) throw new Error("A folha não tem moldura nem linhas: não achei o carimbo neste arquivo.");
    /* ⚠ a coluna do carimbo: a borda esquerda é a das faixas cheias (hatch) ou,
     * sem elas, a do texto mais à esquerda que fica na metade direita do papel.
     * A moldura do papel atravessa a coluna e é recortada nela. */
    var xMin = opts.xMin;
    if (xMin == null) {
      xMin = 1e9;
      hatch.forEach(function (h) { (h.points || []).forEach(function (q) { var p = P(q); if (p && p.x > (X0 + X1) / 2) xMin = Math.min(xMin, p.x); }); });
      if (xMin === 1e9) textos.forEach(function (t) { var p = P(t.position); if (p && p.x > (X0 + X1) / 2) xMin = Math.min(xMin, p.x - 0.1); });
    }
    if (!(xMin < X1)) throw new Error("Não achei a coluna do carimbo na metade direita da folha.");
    var xMax = X1, top = Y1, bot = Y0, ESC = 10;   /* cm → mm */
    function X(x) { return r2((x - xMin) * ESC); }
    function Y(y) { return r2((top - y) * ESC); }
    var T = { versao: 1, origem: "QiBuilder", nome: opts.nome || "Carimbo importado", w: r2((xMax - xMin) * ESC), h: r2((top - bot) * ESC),
      papel: { w: r2((X1 - X0) * ESC), h: r2((Y1 - Y0) * ESC) }, linhas: [], faixas: [], textos: [], logo: null, logoImagem: "" };
    var EPS = 0.02;
    function seg(a, b, pena) {
      if (!a || !b) return;
      /* recorta na coluna: o que está todo à esquerda some; o que atravessa é cortado na borda */
      if (a.x < xMin - EPS && b.x < xMin - EPS) return;
      if (a.x < xMin - EPS || b.x < xMin - EPS) {
        var t = (xMin - a.x) / (b.x - a.x), c = { x: xMin, y: a.y + t * (b.y - a.y) };
        if (a.x < xMin) a = c; else b = c;
      }
      T.linhas.push({ x1: X(a.x), y1: Y(a.y), x2: X(b.x), y2: Y(b.y), pena: r2(Math.max(0.13, num(pena, 25) / 100)) });
    }
    lines.forEach(function (l) { seg(P(l.initialPos), P(l.finalPos), l.lineWidth); });
    polys.forEach(function (pl) {
      var ps = (pl.points || []).map(P).filter(Boolean), i;
      for (i = 0; i + 1 < ps.length; i++) seg(ps[i], ps[i + 1], pl.lineWidth);
      if (pl.closed && ps.length > 2) seg(ps[ps.length - 1], ps[0], pl.lineWidth);
    });
    hatch.forEach(function (h) {
      var ps = (h.points || []).map(P).filter(Boolean);
      if (ps.length < 3) return;
      var xs = ps.map(function (p) { return p.x; }), ys = ps.map(function (p) { return p.y; });
      var x0 = Math.max(xMin, Math.min.apply(null, xs)), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      if (x1 <= xMin) return;
      T.faixas.push({ x: X(x0), y: Y(y1), w: r2((x1 - x0) * ESC), h: r2((y1 - y0) * ESC) });
    });
    circ.forEach(function (c) {
      var p = P(c.center), r = num(c.radiusX), n = 12, i;
      if (!p || p.x < xMin) return;
      for (i = 0; i < n; i++) {
        var a1 = 2 * Math.PI * i / n, a2 = 2 * Math.PI * (i + 1) / n;
        seg({ x: p.x + r * Math.cos(a1), y: p.y + r * Math.sin(a1) }, { x: p.x + r * Math.cos(a2), y: p.y + r * Math.sin(a2) }, c.lineWidth);
      }
    });
    textos.forEach(function (t) {
      var p = P(t.position), f = o(t.font);
      if (!p || p.x < xMin - EPS) return;
      var h = r2(num(f && f.height, 0.2) * ESC), fld = t._c === "TCadField" ? o(t.field) : null;
      var al = t.horizAlignment === 1 ? "C" : (t.horizAlignment === 2 ? "D" : "E");
      var item = { s: txt(t.text), x: X(p.x), y: Y(p.y), h: h, al: al, va: num(t.vertAlignment), negrito: !!(f && f.bold) };
      if (t.textWrap) item.largura = r2(num(t.width) * ESC);   /* só quebra o que o CAD quebra: a "largura" dos outros é a do próprio texto */
      if (fld) { item.qiCampo = txt(fld.name); var nq = item.qiCampo.replace(/°/g, "º"); if (CAMPOS[nq]) item.campo = CAMPOS[nq]; }   /* o QiBuilder grava "N°" com sinal de GRAU */
      T.textos.push(item);
    });
    imgs.forEach(function (im) {
      var ps = (im.points || []).map(P).filter(Boolean);
      if (ps.length < 2) return;
      var xs = ps.map(function (q) { return q.x; }), ys = ps.map(function (q) { return q.y; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys), y0 = Math.min.apply(null, ys);
      if (x1 < xMin) return;
      T.logo = { x: X(x0), y: Y(y1), w: r2((x1 - x0) * ESC), h: r2((y1 - y0) * ESC) };
      var b = im.imageBlob;
      if (b && b.length > 8 && b[0] === 0x89 && b[1] === 0x50) T.logoImagem = "data:image/png;base64," + base64(b);
      else if (b && b.length > 3 && b[0] === 0xFF && b[1] === 0xD8) T.logoImagem = "data:image/jpeg;base64," + base64(b);
    });
    return T;
  }
  function base64(b) {
    if (typeof Buffer !== "undefined" && Buffer.from) return Buffer.from(b).toString("base64");
    var s = "", i, CH = 8192;
    for (i = 0; i < b.length; i += CH) s += String.fromCharCode.apply(null, Array.prototype.slice.call(b.subarray(i, i + CH)));
    return global.btoa(s);
  }

  /* validar — o modelo vem do prefs (sincronizado, pode ter sido mexido): só
   * passa o que tem a forma certa; o resto é null e a folha volta ao carimbo RA. */
  function validar(T) {
    if (!T || T.versao !== 1 || !(num(T.w) > 20) || !(num(T.h) > 20) || !Array.isArray(T.linhas) || !Array.isArray(T.textos)) return null;
    return T;
  }

  /* largura aproximada em mm de um texto de altura de maiúscula h (Arial ≈ 0,55 do corpo por letra) */
  function largura(s, h) { return txt(s).length * h / 0.716 * 0.58; }
  function quebrar(s, h, wmax) {
    var out = [];
    txt(s).split(/\r?\n/).forEach(function (par) {
      if (!(wmax > 0) || largura(par, h) <= wmax) { out.push(par); return; }
      var pal = par.split(" "), lin = "";
      pal.forEach(function (w) {
        var t = lin ? lin + " " + w : w;
        if (largura(t, h) > wmax && lin) { out.push(lin); lin = w; } else lin = t;
      });
      if (lin) out.push(lin);
    });
    return out;
  }

  /* desenhar(T, dados, geo) → as MESMAS primitivas do Prancha.carimboRA
   * ({x,y,w,h,k, retangulos, linhas, textos, logos, zonas, dados}), para a tela,
   * o PDF e o DXF desenharem sem saber que o carimbo é outro.
   * dados: o de Prancha.dadosCarimbo + pavimento/projeto. geo.carimbo: {x,y,w,h,k}. */
  function desenhar(T, d, car) {
    var k = num(car.k, 1), out = { x: car.x, y: car.y, w: car.w, h: car.h, k: k, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], dados: d, modeloConta: true };
    function S(v) { return r2(v * k); }
    out.retangulos.push({ x: 0, y: 0, w: S(T.w), h: S(T.h), camada: "RA-CARIMBO-MOLDURA" });
    T.linhas.forEach(function (l) { out.linhas.push({ x1: S(l.x1), y1: S(l.y1), x2: S(l.x2), y2: S(l.y2), camada: l.pena >= 0.4 ? "RA-CARIMBO-MOLDURA" : "RA-CARIMBO-LINHA" }); });
    (T.faixas || []).forEach(function (f) { out.retangulos.push({ x: S(f.x), y: S(f.y), w: S(f.w), h: S(f.h), camada: "RA-CARIMBO-LINHA", faixa: true }); });
    var rv = (d.revisoes && d.revisoes.length) ? d.revisoes[d.revisoes.length - 1] : {};
    var fol = txt(d.folha).split("/");
    var VAL = { obra: d.obra, local: d.local, proprietario: d.proprietario, pavimento: d.pavimento, conteudo: d.conteudo, data: d.data, escala: d.escala,
      folhaN: d.folhaN != null ? d.folhaN : fol[0], folhas: d.folhas != null ? d.folhas : fol[1], revNumero: rv.rev, revDescricao: rv.desc, revData: rv.data,
      revAutor: rv.exec, projeto: d.projeto, revisor: rv.ver };
    T.textos.forEach(function (t) {
      var s = t.campo ? txt(VAL[t.campo]) : t.s;
      if (t.campo) out.zonas.push({ campo: t.campo, x: S(t.al === "C" ? t.x - 20 : t.x), y: S(t.y - t.h * 1.6), w: S(40), h: S(t.h * 2.2) });
      if (!s) return;
      var hh = t.h, linhas = quebrar(s, hh, t.largura || 0), passo = hh * 1.6;
      /* posição do CAD: va 0 = linha de base, 1 = meio, 2 = topo do bloco */
      var y0 = t.va === 2 ? t.y + hh : (t.va === 1 ? t.y + hh / 2 - (linhas.length - 1) * passo / 2 : t.y);
      linhas.forEach(function (ln, i) {
        out.textos.push({ s: ln, x: S(t.x), y: S(y0 + i * passo), h: S(hh), al: t.al === "D" ? "E" : t.al, camada: t.campo ? "RA-CARIMBO-TEXTO" : "RA-CARIMBO-ROTULO",
          negrito: !!t.negrito, campo: t.campo || "" });
      });
    });
    if (T.logo) out.logos.push({ x: S(T.logo.x), y: S(T.logo.y), w: S(T.logo.w), h: S(T.logo.h), imagem: T.logoImagem || "" });
    return out;
  }

  /* geometria de folha com o carimbo da conta: coluna à direita, altura da
   * moldura; o modelo inteiro escala pela altura (feito no A2, sai no A1 maior). */
  function geometria(T, p, me, m) {
    var H = p.h - 2 * m, k = r2(H / T.h), W = r2(T.w * k);
    var mold = { x: me, y: m, w: p.w - me - m, h: H }, car = { x: r2(p.w - m - W), y: m, w: W, h: H, k: k };
    return { papel: p, colW: W, modelo: "RA", modeloConta: true, moldura: mold, carimbo: car,
      area: { x: me + 3, y: m + 3, w: r2(mold.w - W - 6), h: H - 6 }, coluna: { x: car.x, y: m, w: W, h: H } };
  }

  var QibCarimbo = { CAMPOS: CAMPOS, extrair: extrair, validar: validar, desenhar: desenhar, geometria: geometria, quebrar: quebrar };
  global.QibCarimbo = QibCarimbo;
  if (typeof module !== "undefined" && module.exports) module.exports = QibCarimbo;
})(typeof window !== "undefined" ? window : this);
