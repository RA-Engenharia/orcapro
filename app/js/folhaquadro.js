/* =====================================================================
 * folhaquadro.js — TABELA DESENHADA NA FOLHA (26/12/2026): a tabela livre (criar, editar célula, juntar, colar do Excel)
 * e a tabela LIGADA ao modelo (quantitativos de tubos, conexões, acessórios, as tabelas salvas do modelo e as listas do
 * conjunto). É uma forma de desenho (js/folhaformas.js): o traço sai das mesmas primitivas na tela, no PDF e no DXF.
 * Motor PURO (ES5, sem DOM). A ligação só LÊ o modelo (o documento nunca altera o desenho).
 * Teste: node tools/test-folha-quadro.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function F() { return global.FolhaFormas; }
  function txt(v) { return v == null ? "" : String(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) && v !== null && v !== "" ? n : d; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  var MAX_LIN = 300, MAX_COL = 30, FATOR = 0.716;   /* corpo da letra = altura da maiúscula / 0,716 */
  var BORDAS = ["todas", "externas", "nenhuma"], ALINH = ["centro", "esq", "dir"];
  var LISTAS = { folhas: 1, vistas: 1, revisoes: 1, esquadrias: 1, cobertura: 1, demolicao: 1, construcao: 1 };

  function medir(s, corpo, neg) {
    var P = global.SvgPdf;
    return P && P.largura ? P.largura(String(s), corpo, !!neg) : String(s).length * corpo * 0.55;
  }

  /* o que se cola do Excel: linhas por quebra, colunas por TAB; sem TAB, por ";" (CSV brasileiro) */
  function deTexto(s) {
    var t = txt(s).replace(/\r\n?/g, "\n").replace(/\n+$/, "");
    if (!t) return [];
    var linhas = t.split("\n"), sep = t.indexOf("\t") >= 0 ? "\t" : (linhas.every(function (l) { return l.indexOf(";") >= 0; }) ? ";" : null);
    return retangular(linhas.map(function (l) { return sep ? l.split(sep).map(function (c) { return c.replace(/^"(.*)"$/, "$1").trim(); }) : [l.trim()]; }));
  }
  function paraTexto(cel) { return arr(cel).map(function (l) { return arr(l).map(function (c) { return txt(c).replace(/[\t\n]/g, " "); }).join("\t"); }).join("\n"); }
  function retangular(cel) {
    var L = arr(cel).slice(0, MAX_LIN), nc = 0;
    L.forEach(function (l) { nc = Math.max(nc, arr(l).length); });
    nc = Math.min(MAX_COL, Math.max(1, nc));
    return L.map(function (l) { var o = []; for (var j = 0; j < nc; j++) o.push(txt(arr(l)[j]).slice(0, 300)); return o; });
  }
  function vazia(nl, nc) { var out = []; for (var i = 0; i < nl; i++) { var l = []; for (var j = 0; j < nc; j++) l.push(i === 0 ? "Coluna " + (j + 1) : ""); out.push(l); } return out; }

  /* largura de cada coluna pelo texto mais largo (letra de altura `alt`), com folga */
  function largAuto(cel, alt, cab) {
    var corpo = alt / FATOR, nc = cel[0].length, out = [];
    for (var j = 0; j < nc; j++) {
      var m = 0;
      cel.forEach(function (l, i) { m = Math.max(m, medir(l[j], corpo, cab && i === 0)); });
      out.push(r3(lim(m + 2 * alt * 0.8, 8, 140)));
    }
    return out;
  }

  /* "A1:C1" (coluna em letra, linha a partir de 1, contando o cabeçalho) → {l,c,nl,nc} */
  function lerRef(s) {
    var m = /^\s*([A-Za-z]{1,2})(\d{1,3})\s*$/.exec(txt(s)); if (!m) return null;
    var c = 0, L = m[1].toUpperCase(); for (var i = 0; i < L.length; i++) c = c * 26 + (L.charCodeAt(i) - 64);
    var l = +m[2]; return l >= 1 ? { l: l - 1, c: c - 1 } : null;
  }
  function lerFaixa(s) {
    var p = txt(s).split(":"); if (p.length !== 2) return null;
    var a = lerRef(p[0]), b = lerRef(p[1]); if (!a || !b) return null;
    var j = { l: Math.min(a.l, b.l), c: Math.min(a.c, b.c) };
    j.nl = Math.abs(a.l - b.l) + 1; j.nc = Math.abs(a.c - b.c) + 1;
    return j.nl * j.nc > 1 ? j : null;
  }
  function nomeRef(l, c) { var s = ""; c++; while (c > 0) { s = String.fromCharCode(65 + (c - 1) % 26) + s; c = Math.floor((c - 1) / 26); } return s + (l + 1); }
  function faixas(juntas) { return arr(juntas).map(function (j) { return nomeRef(j.l, j.c) + ":" + nomeRef(j.l + j.nl - 1, j.c + j.nc - 1); }).join("; "); }
  function cruza(a, b) { return !(a.l + a.nl <= b.l || b.l + b.nl <= a.l || a.c + a.nc <= b.c || b.c + b.nc <= a.c); }
  /* junções dentro da tabela e sem sobrepor (a que vem depois e cruza cai fora) */
  function juntasValidas(juntas, nl, nc) {
    var out = [];
    arr(juntas).slice(0, 200).forEach(function (j) {
      if (!j) return;
      var q = { l: Math.round(num(j.l, -1)), c: Math.round(num(j.c, -1)), nl: Math.round(num(j.nl, 1)), nc: Math.round(num(j.nc, 1)) };
      if (q.l < 0 || q.c < 0 || q.nl < 1 || q.nc < 1 || q.nl * q.nc < 2 || q.l + q.nl > nl || q.c + q.nc > nc) return;
      if (out.some(function (o) { return cruza(o, q); })) return;
      out.push(q);
    });
    return out;
  }

  function fonteValida(f) {
    if (!f || typeof f !== "object") return null;
    var o = null;
    if (f.tipo === "bim" && f.id) o = { tipo: "bim", id: txt(f.id).slice(0, 60) };
    else if (f.tipo === "cat" && /^[a-z_]{2,40}$/.test(txt(f.cat))) o = { tipo: "cat", cat: f.cat };
    else if (f.tipo === "lista" && LISTAS[f.qual]) o = { tipo: "lista", qual: f.qual };
    if (!o) return null;
    var de = Math.round(num(f.de, 0)), ate = f.ate == null ? null : Math.round(num(f.ate, 0));
    if (de > 0) o.de = de; if (ate != null && ate > de) o.ate = ate;
    return o;
  }

  var DEF = {
    rotulo: "Tabela",
    normalizar: function (b, o) {
      var cel = retangular(b.cel); if (!cel.length) return null;
      var nl = cel.length, nc = cel[0].length;
      o.cel = cel;
      o.alt = r3(lim(num(b.alt, 2), 1.2, 10));
      o.rh = r3(lim(num(b.rh, o.alt * 2.4), o.alt * 1.4, 40));
      o.cab = b.cab !== false;
      o.tit = txt(b.tit).slice(0, 160);
      o.bordas = BORDAS.indexOf(b.bordas) >= 0 ? b.bordas : "todas";
      o.alin = ALINH.indexOf(b.alin) >= 0 ? b.alin : "centro";
      o.esp = r3(lim(num(b.esp, 0.18), 0.05, 1.4));
      o.cor = /^#[0-9a-fA-F]{6}$/.test(txt(b.cor)) ? txt(b.cor) : "#000000";
      o.fundo = /^#[0-9a-fA-F]{6}$/.test(txt(b.fundo)) ? txt(b.fundo) : (b.fundo === "" ? "" : "#eef2f5");
      var larg = arr(b.larg).map(function (v) { return num(v, 0); });
      o.larg = larg.length === nc && larg.every(function (v) { return v > 0; }) ? larg.map(function (v) { return r3(lim(v, 3, 800)); }) : largAuto(cel, o.alt, o.cab);
      o.juntas = juntasValidas(b.juntas, nl, nc);
      var f = fonteValida(b.fonte); if (f) o.fonte = f;
      o.x = r3(num(b.x, 0)); o.y = r3(num(b.y, 0));
      o.w = r3(o.larg.reduce(function (s, v) { return s + v; }, 0));
      o.h = r3((o.tit ? alturaTitulo(o) : 0) + nl * o.rh);
      return o;
    },
    primitivas: function (b) {
      var P = [], cel = b.cel, nl = cel.length, nc = cel[0].length, corpo = b.alt / FATOR, ht = b.tit ? alturaTitulo(b) : 0, y0 = b.y + ht;
      var xs = [b.x]; b.larg.forEach(function (w) { xs.push(xs[xs.length - 1] + w); });
      var W = xs[nc] - b.x, coberta = {}, dono = {};
      arr(b.juntas).forEach(function (j) { for (var l = j.l; l < j.l + j.nl; l++) for (var c = j.c; c < j.c + j.nc; c++) if (l !== j.l || c !== j.c) coberta[l + "," + c] = 1; dono[j.l + "," + j.c] = j; });
      function rect(x, y, w, h, extra) {
        var q = { t: "poli", pts: [[r3(x), r3(y)], [r3(x + w), r3(y)], [r3(x + w), r3(y + h)], [r3(x), r3(y + h)]], fechada: true };
        for (var k in extra) q[k] = extra[k];
        return q;
      }
      /* quadro invisível: clicar em qualquer lugar da tabela a seleciona (não desenha, não vai ao PDF) */
      P.push(rect(b.x, b.y, W, b.h, { so: "encaixe" }));
      if (b.tit) P.push({ t: "texto", x: r3(b.x), y: r3(b.y + corpo * 1.15 * 0.9), h: r3(corpo * 1.25), s: b.tit, ancora: "start", negrito: true });
      var i, j;
      for (i = 0; i < nl; i++) for (j = 0; j < nc; j++) {
        if (coberta[i + "," + j]) continue;
        var jn = dono[i + "," + j], cw = (jn ? xs[j + jn.nc] : xs[j + 1]) - xs[j], ch = b.rh * (jn ? jn.nl : 1), x = xs[j], y = y0 + i * b.rh, cabeca = b.cab && i === 0;
        if (cabeca && b.fundo) P.push(rect(x, y, cw, ch, { preench: b.fundo, semTraco: true, semDxf: true }));   /* no CAD o fundo sairia chapado (preto na pena) */
        if (b.bordas === "todas") P.push(rect(x, y, cw, ch, {}));
        var s = cel[i][j];
        if (!s) continue;
        var fs = corpo, larg = medir(s, fs, cabeca), livre = Math.max(0.5, cw - b.alt * 0.8);
        if (larg > livre) fs = Math.max(corpo * 0.5, corpo * livre / larg);
        if (medir(s, fs, cabeca) > livre) { while (s.length > 1 && medir(s + "…", fs, cabeca) > livre) s = s.slice(0, -1); s += "…"; }
        var al = cabeca ? "centro" : b.alin;
        P.push({ t: "texto", x: r3(al === "esq" ? x + b.alt * 0.4 : al === "dir" ? x + cw - b.alt * 0.4 : x + cw / 2), y: r3(y + ch / 2 + fs * FATOR / 2), h: r3(fs), s: s,
          ancora: al === "esq" ? "start" : al === "dir" ? "end" : "middle", negrito: cabeca });
      }
      if (b.bordas === "externas") {
        P.push(rect(b.x, y0, W, nl * b.rh, {}));
        if (b.cab && nl > 1) P.push({ t: "linha", p: [r3(b.x), r3(y0 + b.rh), r3(b.x + W), r3(y0 + b.rh)] });
      }
      return P;
    }
  };
  function alturaTitulo(b) { return r3(b.alt / FATOR * 1.25 * 1.5); }

  /* a célula sob o ponto (mm da folha) → { l, c } do dono (junção), ou null */
  function celulaEm(b, px, py) {
    var y0 = b.y + (b.tit ? alturaTitulo(b) : 0), l = Math.floor((py - y0) / b.rh), x = b.x, c = -1;
    for (var j = 0; j < b.larg.length; j++) { if (px >= x && px < x + b.larg[j]) { c = j; break; } x += b.larg[j]; }
    if (l < 0 || l >= b.cel.length || c < 0) return null;
    var jn = arr(b.juntas).filter(function (q) { return l >= q.l && l < q.l + q.nl && c >= q.c && c < q.c + q.nc; })[0];
    return jn ? { l: jn.l, c: jn.c } : { l: l, c: c };
  }

  /* a tabela que vem do modelo ({cabecalho, linhas, titulo}) nas células do bloco (respeita o pedaço de/ate da tabela dividida) */
  function celulasDe(fonte, t) {
    var cab = arr(t && t.cabecalho).map(txt), lin = arr(t && t.linhas);
    var de = fonte && fonte.de ? fonte.de : 0, ate = fonte && fonte.ate != null ? fonte.ate : lin.length;
    return retangular([cab].concat(lin.slice(de, ate)));
  }
  /* a saída do motor de tabela do modelo (BimTabela.gerar) → {cabecalho, linhas} em texto */
  function deSaida(saida) {
    var cols = arr(saida && saida.colunas).filter(function (c) { return !c.oculto; });
    if (!cols.length) return null;
    function linha(l) { return cols.map(function (c, i) { var v = txt(l.textos ? l.textos[c.id] : ""); return i === 0 && !v ? txt(l.titulo) : i === 0 && l.titulo && l.tipo !== "item" ? l.titulo + " " + v : v; }); }
    var L = [];
    arr(saida.linhas).forEach(function (l) {
      if (l.tipo === "cabecalho") L.push(cols.map(function (c, i) { return i ? "" : txt(l.titulo); }));
      else L.push(linha(l));
    });
    if (saida.totalGeral) L.push(linha(saida.totalGeral));
    return { cabecalho: cols.map(function (c) { return c.titulo + (c.un ? " (" + c.un + ")" : ""); }), linhas: L };
  }

  /* quantitativos prontos (mesmo motor das tabelas do modelo; nada é gravado no modelo) */
  var PRONTAS = {
    tubo: { titulo: "QUANTITATIVO DE TUBOS", def: { nome: "Quantitativo de tubos", categoria: "tubo", tipo: "quantidades",
      campos: ["RBS_PIPING_SYSTEM_TYPE_PARAM", "RBS_CALCULATED_SIZE", "CURVE_ELEM_LENGTH"], ordenar: [{ param: "RBS_PIPING_SYSTEM_TYPE_PARAM" }, { param: "RBS_CALCULATED_SIZE" }], itemizar: false, totalGeral: true, filtroFase: "tudo" } },
    conexao_tubo: { titulo: "QUANTITATIVO DE CONEXÕES", def: { nome: "Quantitativo de conexões", categoria: "conexao_tubo", tipo: "quantidades",
      campos: ["RA_MEP_CONEXAO", "RBS_CALCULATED_SIZE", "RA_CONTAGEM"], ordenar: [{ param: "RA_MEP_CONEXAO" }, { param: "RBS_CALCULATED_SIZE" }], itemizar: false, totalGeral: true, filtroFase: "tudo" } },
    acessorio_tubo: { titulo: "QUANTITATIVO DE ACESSÓRIOS", def: { nome: "Quantitativo de acessórios", categoria: "acessorio_tubo", tipo: "quantidades",
      campos: ["RA_MEP_VARIANTE", "RBS_CALCULATED_SIZE", "RA_CONTAGEM"], ordenar: [{ param: "RA_MEP_VARIANTE" }, { param: "RBS_CALCULATED_SIZE" }], itemizar: false, totalGeral: true, filtroFase: "tudo" } }
  };

  /* DIVIDIR: a parte 1 fica com as `n` primeiras linhas do corpo; a parte 2 (cabeçalho repetido) vai para a direita.
     Ligada ao modelo, cada parte guarda o seu pedaço (a última segue aberta: linha nova entra nela). */
  function dividir(b, n) {
    var cab = b.cab ? 1 : 0, corpo = b.cel.length - cab; n = Math.round(num(n, 0));
    if (!(n >= 1 && n < corpo)) return null;
    function copia() { return JSON.parse(JSON.stringify(b)); }
    var a = copia(), z = copia(), corte = cab + n;
    a.cel = b.cel.slice(0, corte); z.cel = b.cel.slice(0, cab).concat(b.cel.slice(corte));
    a.juntas = arr(b.juntas).filter(function (j) { return j.l + j.nl <= corte; });
    z.juntas = arr(b.juntas).filter(function (j) { return j.l >= corte || (cab && j.l === 0 && j.nl === 1); }).map(function (j) { var q = { l: j.l >= corte ? j.l - corte + cab : j.l, c: j.c, nl: j.nl, nc: j.nc }; return q; });
    if (b.fonte) {
      var de = b.fonte.de || 0;
      a.fonte.de = de; a.fonte.ate = de + n; z.fonte.de = de + n; if (b.fonte.ate != null) z.fonte.ate = b.fonte.ate; else delete z.fonte.ate;
    }
    if (z.tit && !/\(continuação\)$/.test(z.tit)) z.tit += " (continuação)";
    z.x = r3(b.x + b.w + 5); delete z.fixa;
    return [a, z];
  }

  var API = { DEF: DEF, deTexto: deTexto, paraTexto: paraTexto, vazia: vazia, celulaEm: celulaEm, celulasDe: celulasDe, deSaida: deSaida, lerFaixa: lerFaixa, faixas: faixas, juntasValidas: juntasValidas, dividir: dividir, nomeRef: nomeRef, PRONTAS: PRONTAS, LISTAS: LISTAS, alturaTitulo: alturaTitulo };
  global.FolhaQuadro = API;
  /* a forma "quadro" no registro das formas da folha */
  if (F() && F().registrar) F().registrar("quadro", DEF);
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
