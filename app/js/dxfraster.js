/* =====================================================================
 * dxfraster.js — IMAGEM/LOGO DENTRO DO DXF (30/11/2026)
 *
 * O DXF não embute raster (a entidade IMAGE só aponta para um arquivo de fora, que se perde quando o DXF
 * muda de mão). Então a imagem é VETORIZADA dentro do próprio arquivo: vira retângulos de cor sólida
 * (SOLID com cor verdadeira, grupo 420) que o AutoCAD, o BricsCAD, o LibreCAD e o conversor para DWG leem.
 *
 * Motor PURO (ES5, sem DOM, Node-testável):
 *   DxfRaster.vetorizar(img, opcoes)  img = { w, h, data } (RGBA, 4 bytes por pixel, linha a linha de cima para baixo)
 *       → { ok, w, h, retangulos: [{ x, y, w, h, rgb }], cores, n, reducao, motivo }
 *       w/h = o tamanho da grade reduzida (a proporção da imagem); x,y,w,h dos retângulos em células dessa grade
 *       (y para BAIXO, como a imagem); rgb = 0xRRGGBB.
 *       Passos: reduz (média por caixa, ponderada pelo alfa) a no máximo `maxLado` px (360); alfa < 128 = nada (transparente
 *       não vira entidade); quantiza as cores (mediana, até `maxCores` = 16); junta corridas horizontais da mesma cor e
 *       depois linhas iguais consecutivas em retângulos maiores. Passou de `maxRet` (4000) retângulos → reduz mais e refaz.
 *       ⚠ BRANCO OPACO É COR: o logo pode ter branco sobre cor, então ele gera entidade (só o transparente some).
 *   DxfRaster.deDataUrl(url, opcoes)  (SÓ NAVEGADOR) data URL PNG/JPG/SVG → Promise<resultado de vetorizar> (nunca rejeita:
 *       falhou → { ok:false, motivo }).
 *   DxfRaster.encaixar(raster, x, y, w, h) → { s, ox, oy } escala e origem para caber no retângulo mantendo a proporção, centrado.
 *   DxfRaster.aci256(rgb)  0xRRGGBB → a ACI (1–255, sem a 7) mais parecida: o DWG é R2000 e não guarda cor verdadeira, só as 256 do AutoCAD.
 *   DxfRaster.faixaLogo(aci) → true se a ACI é da faixa que o CTB da RA imprime na cor da própria ACI (ver o comentário em aci256).
 *   DxfRaster.solidos(raster, x, y, w, h, Y) → [{ q:[[x,y]x4], rgb }] os SOLID em coordenadas do DXF (Y converte a coordenada
 *       do papel, que cresce para baixo, na do DXF, que cresce para cima); q já na ordem do SOLID (1-2-4-3).
 * Teste: node tools/test-dxfraster.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var MAX_LADO = 360, MAX_CORES = 16, MAX_RET = 4000, ALFA_MIN = 128;

  function rgbDe(r, g, b) { return (r << 16) + (g << 8) + b; }

  /* reduz a imagem por MÉDIA de caixa (alfa pesa a cor: pixel quase transparente não suja a cor do vizinho).
     → { w, h, r[], g[], b[], a[] } em Float/Int arrays por pixel (a = 0..255) */
  function reduzir(img, maxLado) {
    var w0 = img.w, h0 = img.h, f = Math.min(1, maxLado / Math.max(w0, h0));
    var w = Math.max(1, Math.round(w0 * f)), h = Math.max(1, Math.round(h0 * f)), n = w * h;
    var R = new Array(n), G = new Array(n), B = new Array(n), A = new Array(n);
    for (var y = 0; y < h; y++) {
      var y0 = Math.floor(y * h0 / h), y1 = Math.max(y0 + 1, Math.floor((y + 1) * h0 / h));
      for (var x = 0; x < w; x++) {
        var x0 = Math.floor(x * w0 / w), x1 = Math.max(x0 + 1, Math.floor((x + 1) * w0 / w));
        var sa = 0, sr = 0, sg = 0, sb = 0, c = 0;
        for (var yy = y0; yy < y1; yy++) for (var xx = x0; xx < x1; xx++) {
          var o = (yy * w0 + xx) * 4, a = img.data[o + 3];
          sa += a; sr += img.data[o] * a; sg += img.data[o + 1] * a; sb += img.data[o + 2] * a; c++;
        }
        var i = y * w + x;
        if (sa > 0) { R[i] = Math.round(sr / sa); G[i] = Math.round(sg / sa); B[i] = Math.round(sb / sa); } else { R[i] = G[i] = B[i] = 0; }
        A[i] = sa / c;
      }
    }
    return { w: w, h: h, r: R, g: G, b: B, a: A };
  }

  /* mediana (median cut) sobre as cores dos pixels opacos → paleta de até `max` cores (peso = nº de pixels) */
  function paleta(red, max) {
    var hist = {}, n = red.w * red.h, i;
    for (i = 0; i < n; i++) {
      if (red.a[i] < ALFA_MIN) continue;
      var k = rgbDe(red.r[i], red.g[i], red.b[i]);
      hist[k] = (hist[k] || 0) + 1;
    }
    var cores = Object.keys(hist).map(function (k) { k = +k; return { c: [(k >> 16) & 255, (k >> 8) & 255, k & 255], n: hist[k] }; });
    if (cores.length <= max) return cores.map(function (q) { return q.c; });   /* poucas cores (logo chapado): exatas */
    var caixas = [cores];
    while (caixas.length < max) {
      /* a caixa com mais pixels e que ainda dá para dividir */
      var bi = -1, bn = 0;
      caixas.forEach(function (cx, j) { if (cx.length > 1) { var s = 0; cx.forEach(function (q) { s += q.n; }); if (s > bn) { bn = s; bi = j; } } });
      if (bi < 0) break;
      var cx = caixas[bi], mn = [255, 255, 255], mx = [0, 0, 0];
      cx.forEach(function (q) { for (var e = 0; e < 3; e++) { if (q.c[e] < mn[e]) mn[e] = q.c[e]; if (q.c[e] > mx[e]) mx[e] = q.c[e]; } });
      var eixo = 0; if (mx[1] - mn[1] > mx[eixo] - mn[eixo]) eixo = 1; if (mx[2] - mn[2] > mx[eixo] - mn[eixo]) eixo = 2;
      cx.sort(function (p, q) { return p.c[eixo] - q.c[eixo]; });
      var tot = 0; cx.forEach(function (q) { tot += q.n; });
      var acc = 0, corte = 1; for (var m = 0; m < cx.length - 1; m++) { acc += cx[m].n; corte = m + 1; if (acc >= tot / 2) break; }
      caixas.splice(bi, 1, cx.slice(0, corte), cx.slice(corte));
    }
    return caixas.map(function (cx) {
      var s = 0, r = 0, g = 0, b = 0; cx.forEach(function (q) { s += q.n; r += q.c[0] * q.n; g += q.c[1] * q.n; b += q.c[2] * q.n; });
      return [Math.round(r / s), Math.round(g / s), Math.round(b / s)];
    });
  }

  /* a grade de índices da paleta (-1 = transparente) */
  function indices(red, pal) {
    var n = red.w * red.h, idx = new Array(n), cache = {};
    for (var i = 0; i < n; i++) {
      if (red.a[i] < ALFA_MIN) { idx[i] = -1; continue; }
      var k = rgbDe(red.r[i], red.g[i], red.b[i]);
      if (cache[k] === undefined) {
        var best = 0, bd = Infinity;
        for (var p = 0; p < pal.length; p++) { var d = Math.pow(red.r[i] - pal[p][0], 2) + Math.pow(red.g[i] - pal[p][1], 2) + Math.pow(red.b[i] - pal[p][2], 2); if (d < bd) { bd = d; best = p; } }
        cache[k] = best;
      }
      idx[i] = cache[k];
    }
    return idx;
  }

  /* corridas horizontais da mesma cor; linhas consecutivas com as MESMAS corridas (mesmo x, mesma largura, mesma cor) crescem em altura */
  function retangulos(idx, w, h, pal) {
    var out = [], abertos = {}, y, x;
    for (y = 0; y < h; y++) {
      var novos = {};
      x = 0;
      while (x < w) {
        var c = idx[y * w + x];
        if (c < 0) { x++; continue; }
        var x1 = x + 1; while (x1 < w && idx[y * w + x1] === c) x1++;
        var chave = x + "|" + (x1 - x) + "|" + c, r = abertos[chave];
        if (r && r.y + r.h === y) { r.h++; novos[chave] = r; }
        else { r = { x: x, y: y, w: x1 - x, h: 1, rgb: rgbDe(pal[c][0], pal[c][1], pal[c][2]) }; out.push(r); novos[chave] = r; }
        x = x1;
      }
      abertos = novos;
    }
    return out;
  }

  function vetorizar(img, opcoes) {
    opcoes = opcoes || {};
    var maxLado = opcoes.maxLado > 0 ? opcoes.maxLado : MAX_LADO, maxCores = opcoes.maxCores > 0 ? opcoes.maxCores : MAX_CORES, maxRet = opcoes.maxRet > 0 ? opcoes.maxRet : MAX_RET;
    if (!img || !(img.w > 0) || !(img.h > 0) || !img.data || img.data.length < img.w * img.h * 4) return { ok: false, retangulos: [], n: 0, motivo: "Imagem sem pixels." };
    var lado = maxLado, red, pal, idx, ret, tentativas = 0;
    for (;;) {
      red = reduzir(img, lado); pal = paleta(red, maxCores); idx = indices(red, pal); ret = retangulos(idx, red.w, red.h, pal); tentativas++;
      if (ret.length <= maxRet) break;
      var prox = Math.floor(lado * 0.75);
      if (prox < 8 || prox >= lado) return { ok: false, retangulos: [], n: 0, motivo: "A imagem tem detalhe demais para o DXF (mais de " + maxRet + " retângulos)." };
      lado = prox;
    }
    if (!ret.length) return { ok: false, retangulos: [], n: 0, motivo: "A imagem é toda transparente." };
    return { ok: true, w: red.w, h: red.h, retangulos: ret, cores: pal.length, n: ret.length, reducao: red.w / img.w, tentativas: tentativas };
  }

  /* --------------------------------------------------------- geometria no DXF */
  function encaixar(raster, x, y, w, h) {
    var s = Math.min(w / raster.w, h / raster.h);
    return { s: s, ox: x + (w - raster.w * s) / 2, oy: y + (h - raster.h * s) / 2 };
  }
  /* o retângulo de papel (x, y = canto superior esquerdo, y para baixo) → SOLIDs; Y(yPapel) = a coordenada Y do DXF */
  function solidos(raster, x, y, w, h, Y) {
    if (!raster || !raster.retangulos || !(raster.w > 0) || !(raster.h > 0)) return [];
    var e = encaixar(raster, x, y, w, h), conv = Y || function (v) { return -v; };
    return raster.retangulos.map(function (r) {
      var xa = e.ox + r.x * e.s, xb = e.ox + (r.x + r.w) * e.s, ya = conv(e.oy + r.y * e.s), yb = conv(e.oy + (r.y + r.h) * e.s);
      return { q: [[xa, yb], [xb, yb], [xa, ya], [xb, ya]], rgb: r.rgb };   /* ordem do SOLID: 1-2-4-3 → inferior esq., inferior dir., superior esq., superior dir. */
    });
  }

  /* --------------------------------------------------------- cor ACI mais próxima (o DWG é R2000: não tem cor verdadeira, só as 256 cores do AutoCAD) */
  /* a paleta ACI do AutoCAD (256 x RRGGBB; a mesma de js/arqcad.js) */
  var ACI = "000000ff0000ffff0000ff0000ffff0000ffff00ffffffff808080c0c0c0ff0000ff7f7fa50000a552527f00007f3f3f4c00004c2626260000261313ff3f00ff9f7fa52900a567527f1f007f4f3f4c13004c2f26260900261713ff7f00ffbf7fa55200a57c527f3f007f5f3f4c26004c3926261300261c13ffbf00ffdf7fa57c00a591527f5f007f6f3f4c39004c4226261c00262113ffff00ffff7fa5a500a5a5527f7f007f7f3f4c4c004c4c26262600262613bfff00dfff7f7ca50091a5525f7f006f7f3f394c00424c261c26002126137fff00bfff7f52a5007ca5523f7f005f7f3f264c00394c261326001c26133fff009fff7f29a50067a5521f7f004f7f3f134c002f4c2609260017261300ff007fff7f00a50052a552007f003f7f3f004c00264c2600260013261300ff3f7fff9f00a52952a567007f1f3f7f4f004c13264c2f00260913581700ff7f7fffbf00a55252a57c007f3f3f7f5f004c26264c3900261313581c00ffbf7fffdf00a57c52a591007f5f3f7f6f004c39264c4200261c13585800ffff7fffff00a5a552a5a5007f7f3f7f7f004c4c264c4c00262613585800bfff7fdfff007ca55291a5005f7f3f6f7f00394c26427e001c26135858007fff7fbfff0052a5527ca5003f7f3f5f7f00264c26397e001326131c58003fff7f9fff0029a55267a5001f7f3f4f7f00134c262f7e0009261317580000ff7f7fff0000a55252a500007f3f3f7f00004c26267e0000261313583f00ff9f7fff2900a56752a51f007f4f3f7f13004c2f267e0900261713587f00ffbf7fff5200a57c52a53f007f5f3f7f26004c39267e1300261c1358bf00ffdf7fff7c00a59152a55f007f6f3f7f39004c42264c1c0026581358ff00ffff7fffa500a5a552a57f007f7f3f7f4c004c4c264c260026581358ff00bfff7fdfa5007ca552917f005f7f3f6f4c00394c264226001c581358ff007fff7fbfa50052a5527c7f003f7f3f5f4c00264c263926001358131cff003fff7f9fa50029a552677f001f7f3f4f4c00134c262f260009581317333333505050696969828282bebebeffffff";
  /* ⚠ o DWG R2000 não guarda a cor verdadeira (420): o logo sai nas 256 cores do AutoCAD, a mais parecida. Preto = ACI 7; fora isso, sem a ACI 7 (preto OU branco conforme o fundo: um branco do logo
     viraria preto no papel; o branco vai para a ACI 255) e a 0 (PorBloco). rgb = 0xRRGGBB → índice ACI. */
  /* ⚠ COR NA IMPRESSÃO. O CTB da RA (js/arqcad.js ctbTexto) manda toda ACI SEM PENA para preto (0,0,0): ACI 1–9 são as penas pretas do padrão RA e as ACIs 20–240 do
     POOL_PRETA são penas pretas do arquitetônico. Para o logo imprimir COLORIDO ele só pode usar ACIs que nenhum CTB da RA usa como pena preta: a FAIXA DO LOGO.
     Nela o ctbTexto passa a gravar, para a ACI sem pena, a cor da própria ACI (a mesma codificação de pena que o CTB já usa) — nenhum desenho da RA usa ACI de pena
     nessa faixa sem pena, então nada do que a RA imprime hoje muda. A faixa = 10..249, menos as "gêmeas" (o DWG as devolve como 1–7), as penas pretas do
     POOL_PRETA e as ACIs que os perfis FIXOS (hidro, geral) usam como pena; mais os cinzas 250–254 (pena cinza nos perfis, cinza da própria ACI onde não há).
     O teste (tools/test-dxf-folha-imagem.js) confere esta lista contra os perfis de verdade: se um perfil novo pegar uma ACI da faixa, ele reprova. */
  var ACI_GEMEAS = [10, 50, 90, 130, 170, 210], POOL_PRETA = [30, 40, 60, 70, 80, 100, 110, 120, 140, 150, 160, 180, 190, 200, 220, 230, 240, 20, 25, 35, 45, 55];
  var PENAS_PERFIS = [12, 13, 14, 15, 20, 22, 23, 24, 25, 32, 33, 34, 35, 40, 41, 42, 52, 74, 83, 84, 85, 91, 92, 93, 94, 95, 103, 104, 105, 109, 112, 120, 121, 122, 123, 129, 132, 133, 134, 136, 137, 139, 140, 141, 142, 143, 146, 150, 151, 152, 153, 154, 157, 160, 161, 162, 163, 171, 181, 183, 193, 203, 213, 232, 234, 240, 242, 243, 244, 245, 249];
  /* a 239 É pena do hidro ("cheio-pendencia", imprime #C00000) e fica na faixa DE PROPÓSITO: é o único vermelho; sem ela o vermelho do logo virava a 224 (roxo).
     Nos outros perfis ela imprime na cor própria (#58131c). O teste confere que a pena dela continua vermelha. */
  var _faixa = null;
  function faixaLogo(k) {
    if (!_faixa) {
      _faixa = {};
      var ex = {}; ACI_GEMEAS.concat(POOL_PRETA, PENAS_PERFIS).forEach(function (v) { ex[v] = 1; });
      for (var i = 10; i <= 249; i++) if (!ex[i]) _faixa[i] = 1;
      for (var j = 250; j <= 254; j++) _faixa[j] = 1;
    }
    return !!_faixa[k];
  }
  var _aciCache = {};
  function aci256(rgb) {
    if (_aciCache[rgb] !== undefined) return _aciCache[rgb];
    var r = (rgb >> 16) & 255, g = (rgb >> 8) & 255, b = rgb & 255, best = 255, bd = Infinity;
    if (r <= 40 && g <= 40 && b <= 40) return (_aciCache[rgb] = 7);   /* o preto é a ACI 7 (como no resto do CAD da RA: texto e cheio preto) */
    for (var k = 10; k <= 255; k++) {
      if (k !== 255 && !faixaLogo(k)) continue;   /* só a faixa do logo (colorida na impressão) e a 255 (o branco, que o DWG deixa de fora) */
      var h = ACI.substr(k * 6, 6), dr = r - parseInt(h.substr(0, 2), 16), dg = g - parseInt(h.substr(2, 2), 16), db = b - parseInt(h.substr(4, 2), 16), d = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
      if (d < bd) { bd = d; best = k; }
    }
    return (_aciCache[rgb] = best);
  }

  /* --------------------------------------------------------- navegador */
  /* data URL → pixels (canvas) → vetorizar. SVG desenha no canvas como as demais. Nunca rejeita. */
  function deDataUrl(url, opcoes) {
    opcoes = opcoes || {};
    return new Promise(function (res) {
      try {
        if (typeof document === "undefined" || typeof Image === "undefined") { res({ ok: false, retangulos: [], n: 0, motivo: "Sem navegador." }); return; }
        if (!/^data:image\//.test(String(url || ""))) { res({ ok: false, retangulos: [], n: 0, motivo: "Imagem não disponível." }); return; }
        var im = new Image(), fim = false;
        function sai(r) { if (!fim) { fim = true; res(r); } }
        im.onerror = function () { sai({ ok: false, retangulos: [], n: 0, motivo: "Não consegui abrir a imagem." }); };
        im.onload = function () {
          try {
            var w0 = im.naturalWidth || im.width || 300, h0 = im.naturalHeight || im.height || 150, teto = opcoes.maxPx || 720, f = Math.min(1, teto / Math.max(w0, h0));
            if (/^data:image\/svg/.test(url) && Math.max(w0, h0) < 360) f = 360 / Math.max(w0, h0);   /* SVG pequeno: rasteriza maior para não perder o detalhe */
            var cw = Math.max(1, Math.round(w0 * f)), ch = Math.max(1, Math.round(h0 * f)), cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
            var cx = cv.getContext("2d"); cx.clearRect(0, 0, cw, ch); cx.drawImage(im, 0, 0, cw, ch);
            var d = cx.getImageData(0, 0, cw, ch);
            sai(vetorizar({ w: cw, h: ch, data: d.data }, opcoes));
          } catch (e) { sai({ ok: false, retangulos: [], n: 0, motivo: "Não consegui ler os pixels: " + (e && e.message || e) }); }
        };
        im.src = url;
        setTimeout(function () { sai({ ok: false, retangulos: [], n: 0, motivo: "A imagem demorou demais para abrir." }); }, 15000);
      } catch (e2) { res({ ok: false, retangulos: [], n: 0, motivo: String(e2 && e2.message || e2) }); }
    });
  }

  var DxfRaster = { MAX_LADO: MAX_LADO, MAX_CORES: MAX_CORES, MAX_RET: MAX_RET, vetorizar: vetorizar, encaixar: encaixar, solidos: solidos, aci256: aci256, faixaLogo: faixaLogo, deDataUrl: deDataUrl };
  global.DxfRaster = DxfRaster;
  if (typeof module !== "undefined" && module.exports) module.exports = DxfRaster;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
