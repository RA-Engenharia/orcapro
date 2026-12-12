/* =====================================================================
 * infarvorestex.js — A FOLHA DAS ÁRVORES DO CERRADO, desenhada em código (NativBIM Infra, INF-R2 rodada 3, 06/12/2026). ES5, sem import, sem arquivo de imagem.
 *
 * POR QUE EM CÓDIGO: a folha do pacote do EZ-Tree é um PNG sem origem declarada (js/bimentorno.js e bim/vendor/jsm/ez-tree/ORIGEM.txt explicam), então não entra. A RA só usa material de licença
 *   conhecida; folha desenhada aqui não tem terceiro, e ainda sai com a FORMA da espécie (pequi trifoliolado, ipê palmado, jatobá em par de folíolos, eucalipto estreito pendente...), que uma folha
 *   genérica de carvalho não tem. A casca é a Poly Haven bark_brown_02 (CC0), em img/texturas/entorno/casca. Tudo registrado em img/arvores/LICENCAS.txt.
 * O QUE SAI de folha(doc, T, id, opc): { map (cor sRGB, RGBA com alfa), normal (normal map tangente, a partir de um mapa de altura: nervura funda, bordas altas), id }.
 *   O cartão é um RAMO (haste + folhas) com a base presa na borda de baixo — como o cartão do EZ-Tree se prende no galho.
 * ⚠ O pixel transparente leva a COR da folha com alfa 0: sem isso o mipmap mistura preto na borda e a copa ganha um contorno escuro que pisca com a distância (a mesma regra do atlas anterior).
 * ⚠ DataTexture com as linhas JÁ viradas (v = 0 na base do cartão): não dependo de flipY.
 * ===================================================================== */
(function (global) {
  "use strict";
  var S = 512;
  /* cor-base por espécie (sRGB, 0–255): verde-oliva do cerrado, não o verde saturado; a estação e a tinta da pessoa multiplicam isto no shader */
  var BASE = {
    pequi: [86, 102, 54], ipe: [74, 100, 52], jatoba: [58, 90, 44], galeria: [52, 82, 42], eucalipto: [96, 114, 90], cerrado: [64, 76, 44], ipeflor: [74, 100, 52]
  };
  function mulb(a) { return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function cl(v) { return v < 0 ? 0 : (v > 255 ? 255 : Math.round(v)); }
  function rgb(c, k) { return "rgb(" + cl(c[0] * k) + "," + cl(c[1] * k) + "," + cl(c[2] * k) + ")"; }
  function rgba(c, k, a) { return "rgba(" + cl(c[0] * k) + "," + cl(c[1] * k) + "," + cl(c[2] * k) + "," + a + ")"; }

  /* perfis de largura ao longo do folíolo (t: 0 base … 1 ponta) → 0…1 */
  var FORMA = {
    eliptica: function (t) { return Math.pow(Math.sin(Math.PI * t), 0.78); },
    ovada: function (t) { return Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.85); },
    lanceolada: function (t) { return Math.pow(Math.sin(Math.PI * t), 1.25) * (1 - 0.25 * t); },
    obovada: function (t) { return Math.pow(Math.sin(Math.PI * Math.pow(t, 1.45)), 0.9); },
    falcada: function (t) { return Math.pow(Math.sin(Math.PI * t), 1.05) * (1 - 0.35 * t); }
  };

  /* desenha UM folíolo no cartão (cor) e no mapa de altura. (x, y) = base do folíolo; ang = direção (0 = para cima, + = horário); len, wid em px */
  function folio(g, gh, x, y, ang, len, wid, forma, col, curva, rnd, opc) {
    opc = opc || {};
    var f = FORMA[forma] || FORMA.eliptica, N = 22, i, serra = opc.serra || 0;
    var luz = 0.86 + 0.28 * rnd(), matiz = (rnd() - 0.5) * 0.16, cc = [col[0] * (1 + matiz), col[1] * (1 + matiz * 0.3), col[2] * (1 - matiz)];
    function contorno(ctx) {
      ctx.beginPath(); ctx.moveTo(0, 0);
      for (i = 1; i <= N; i++) { var t = i / N, hw = f(t) * wid / 2 * (1 + (serra ? serra * 0.06 * Math.sin(i * 5.3) : 0)); ctx.lineTo(-hw + curva * len * 0.16 * Math.sin(Math.PI * t), -t * len); }
      for (i = N; i >= 1; i--) { var t2 = i / N, hw2 = f(t2) * wid / 2 * (1 + (serra ? serra * 0.06 * Math.sin(i * 5.3 + 1.7) : 0)); ctx.lineTo(hw2 + curva * len * 0.16 * Math.sin(Math.PI * t2), -t2 * len); }
      ctx.closePath();
    }
    g.save(); g.translate(x, y); g.rotate(ang);
    var gr = g.createLinearGradient(-wid / 2, 0, wid / 2, 0), sw = rnd() < 0.5 ? 1 : -1;
    gr.addColorStop(0, rgb(cc, 0.70 * luz)); gr.addColorStop(0.5 - 0.06 * sw, rgb(cc, 1.02 * luz)); gr.addColorStop(0.5 + 0.06 * sw, rgb(cc, 1.16 * luz)); gr.addColorStop(1, rgb(cc, 0.80 * luz));
    contorno(g); g.fillStyle = gr; g.fill();
    /* ponta mais clara (folha nova) e base escura */
    var gl = g.createLinearGradient(0, 0, 0, -len);
    gl.addColorStop(0, "rgba(10,18,6,0.30)"); gl.addColorStop(0.35, "rgba(10,18,6,0)"); gl.addColorStop(0.85, rgba([230, 235, 150], 1, 0.0)); gl.addColorStop(1, rgba([230, 235, 150], 1, opc.ponta == null ? 0.14 : opc.ponta));
    contorno(g); g.fillStyle = gl; g.fill();
    g.lineWidth = 1; g.strokeStyle = "rgba(14,22,8,0.34)"; contorno(g); g.stroke();
    /* nervura central e nervuras laterais */
    g.strokeStyle = rgba(cc, 1.38, 0.55); g.lineWidth = Math.max(1, wid * 0.045);
    g.beginPath(); g.moveTo(0, 0); for (i = 1; i <= N; i++) { var tt = i / N; g.lineTo(curva * len * 0.16 * Math.sin(Math.PI * tt), -tt * len); } g.stroke();
    var nv = opc.nervuras == null ? 7 : opc.nervuras;
    g.lineWidth = 0.8;
    for (i = 1; i <= nv; i++) {
      var tv = 0.12 + 0.76 * i / (nv + 1), t2v = Math.min(1, tv + 0.13), bx = curva * len * 0.16 * Math.sin(Math.PI * tv), hv = f(t2v) * wid / 2 * 0.92;
      g.strokeStyle = rgba(cc, 1.30, 0.20); g.beginPath(); g.moveTo(bx, -tv * len); g.lineTo(-hv + curva * len * 0.16 * Math.sin(Math.PI * t2v), -t2v * len); g.stroke();
      g.beginPath(); g.moveTo(bx, -tv * len); g.lineTo(hv + curva * len * 0.16 * Math.sin(Math.PI * t2v), -t2v * len); g.stroke();
    }
    g.restore();
    /* altura: folha = patamar, nervura = sulco, borda = aro */
    gh.save(); gh.translate(x, y); gh.rotate(ang);
    contorno(gh); gh.fillStyle = "rgb(150,150,150)"; gh.fill(); gh.strokeStyle = "rgb(190,190,190)"; gh.lineWidth = 1.6; gh.stroke();
    gh.strokeStyle = "rgb(88,88,88)"; gh.lineWidth = Math.max(1.4, wid * 0.07); gh.beginPath(); gh.moveTo(0, 0); for (i = 1; i <= N; i++) { var t3 = i / N; gh.lineTo(curva * len * 0.16 * Math.sin(Math.PI * t3), -t3 * len); } gh.stroke();
    gh.lineWidth = 1.1; gh.strokeStyle = "rgb(118,118,118)";
    for (i = 1; i <= nv; i++) { var tv2 = 0.12 + 0.76 * i / (nv + 1), t22 = Math.min(1, tv2 + 0.13), bx2 = curva * len * 0.16 * Math.sin(Math.PI * tv2), hv2 = f(t22) * wid / 2 * 0.92;
      gh.beginPath(); gh.moveTo(bx2, -tv2 * len); gh.lineTo(-hv2 + curva * len * 0.16 * Math.sin(Math.PI * t22), -t22 * len); gh.stroke(); gh.beginPath(); gh.moveTo(bx2, -tv2 * len); gh.lineTo(hv2 + curva * len * 0.16 * Math.sin(Math.PI * t22), -t22 * len); gh.stroke(); }
    gh.restore();
  }
  function haste(g, gh, x0, y0, x1, y1, cx, cy, larg) {
    g.strokeStyle = "rgb(88,72,48)"; g.lineWidth = larg; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
    gh.strokeStyle = "rgb(168,168,168)"; gh.lineWidth = larg; gh.lineCap = "round"; gh.beginPath(); gh.moveTo(x0, y0); gh.quadraticCurveTo(cx, cy, x1, y1); gh.stroke();
  }
  function pontoNaHaste(x0, y0, cx, cy, x1, y1, t) { var u = 1 - t; return { x: u * u * x0 + 2 * u * t * cx + t * t * x1, y: u * u * y0 + 2 * u * t * cy + t * t * y1, ang: Math.atan2(2 * u * (cx - x0) + 2 * t * (x1 - cx), -(2 * u * (cy - y0) + 2 * t * (y1 - cy))) }; }

  /* os layouts de cada espécie: o que muda é a FORMA, o tamanho, o número e o arranjo dos folíolos */
  var LAYOUT = {
    /* pequi: folha composta com 3 folíolos ovados e margem serrilhada, em hastes alternas */
    pequi: function (g, gh, col, rnd) {
      var x0 = S / 2, y0 = S - 8, x1 = S / 2 + (rnd() - 0.5) * 70, y1 = 70, cx = S / 2 + (rnd() - 0.5) * 120, cy = S * 0.5, k, nos = 4;
      haste(g, gh, x0, y0, x1, y1, cx, cy, 5);
      for (k = 0; k < nos; k++) {
        var t = 0.22 + 0.7 * k / (nos - 1), p = pontoNaHaste(x0, y0, cx, cy, x1, y1, t), esc = 1 - 0.22 * t, lado = k % 2 ? 1 : -1;
        folio(g, gh, p.x, p.y, p.ang + lado * 0.95, 150 * esc, 78 * esc, "ovada", col, lado * 0.25, rnd, { serra: 1, nervuras: 6 });
        folio(g, gh, p.x, p.y, p.ang - lado * 0.45, 146 * esc, 76 * esc, "ovada", col, -lado * 0.2, rnd, { serra: 1, nervuras: 6 });
        folio(g, gh, p.x, p.y, p.ang + lado * 0.2, 160 * esc, 84 * esc, "ovada", col, 0.1, rnd, { serra: 1, nervuras: 6 });
      }
    },
    /* ipê: folha palmada, 5 folíolos elípticos que saem de um ponto, 3 pontos por ramo */
    ipe: function (g, gh, col, rnd) {
      var x0 = S / 2, y0 = S - 8, x1 = S / 2 + (rnd() - 0.5) * 50, y1 = 120, cx = S / 2 + (rnd() - 0.5) * 80, cy = S * 0.55, k, j;
      haste(g, gh, x0, y0, x1, y1, cx, cy, 4);
      for (k = 0; k < 3; k++) {
        var t = 0.35 + 0.6 * k / 2, p = pontoNaHaste(x0, y0, cx, cy, x1, y1, t), esc = 1 - 0.18 * k;
        for (j = -2; j <= 2; j++) folio(g, gh, p.x, p.y, p.ang + j * 0.46 + (rnd() - 0.5) * 0.12, (150 - Math.abs(j) * 22) * esc, 54 * esc, "eliptica", col, j * 0.05, rnd, { nervuras: 8 });
      }
    },
    /* jatobá: dois folíolos falcados e brilhantes por haste (a "pata de vaca"), 5 pares por ramo */
    jatoba: function (g, gh, col, rnd) {
      var x0 = S / 2, y0 = S - 8, x1 = S / 2 + (rnd() - 0.5) * 60, y1 = 60, cx = S / 2 + (rnd() - 0.5) * 100, cy = S * 0.5, k, nos = 5;
      haste(g, gh, x0, y0, x1, y1, cx, cy, 5);
      for (k = 0; k < nos; k++) {
        var t = 0.2 + 0.72 * k / (nos - 1), p = pontoNaHaste(x0, y0, cx, cy, x1, y1, t), esc = 1 - 0.2 * t, lado = k % 2 ? 1 : -1;
        folio(g, gh, p.x, p.y, p.ang + lado * 0.8 - 0.28, 138 * esc, 58 * esc, "falcada", col, 0.9, rnd, { nervuras: 9, ponta: 0.08 });
        folio(g, gh, p.x, p.y, p.ang + lado * 0.8 + 0.28, 138 * esc, 58 * esc, "falcada", col, -0.9, rnd, { nervuras: 9, ponta: 0.08 });
      }
    },
    /* galeria: folha pinada de folíolos pequenos e numerosos, verde escuro */
    galeria: function (g, gh, col, rnd) {
      var x0 = S / 2, y0 = S - 8, x1 = S / 2 + (rnd() - 0.5) * 50, y1 = 40, cx = S / 2 + (rnd() - 0.5) * 90, cy = S * 0.5, k, nos = 12;
      haste(g, gh, x0, y0, x1, y1, cx, cy, 4);
      for (k = 0; k < nos; k++) {
        var t = 0.14 + 0.82 * k / (nos - 1), p = pontoNaHaste(x0, y0, cx, cy, x1, y1, t), esc = 1 - 0.30 * t;
        folio(g, gh, p.x, p.y, p.ang + 1.1, 96 * esc, 40 * esc, "eliptica", col, 0.2, rnd, { nervuras: 4 });
        folio(g, gh, p.x, p.y, p.ang - 1.1, 96 * esc, 40 * esc, "eliptica", col, -0.2, rnd, { nervuras: 4 });
      }
      folio(g, gh, x1, y1, pontoNaHaste(x0, y0, cx, cy, x1, y1, 1).ang, 90, 38, "eliptica", col, 0, rnd, { nervuras: 4 });
    },
    /* eucalipto: folhas longas, estreitas e curvas, azul-acinzentadas, pendentes de um ramo fino (o cartão se prende em cima: as folhas descem) */
    eucalipto: function (g, gh, col, rnd) {
      var x0 = S / 2, y0 = S - 8, x1 = S / 2 + (rnd() - 0.5) * 60, y1 = S * 0.42, cx = S / 2 + (rnd() - 0.5) * 70, cy = S * 0.7, k, nos = 7;
      haste(g, gh, x0, y0, x1, y1, cx, cy, 4);
      for (k = 0; k < nos; k++) {
        var t = 0.1 + 0.88 * k / (nos - 1), p = pontoNaHaste(x0, y0, cx, cy, x1, y1, t), lado = k % 2 ? 1 : -1;
        folio(g, gh, p.x, p.y, p.ang + lado * (0.55 + 0.35 * rnd()), 250 - 20 * k, 40, "lanceolada", col, lado * 0.55, rnd, { nervuras: 0, ponta: 0.06 });
      }
      folio(g, gh, x1, y1, pontoNaHaste(x0, y0, cx, cy, x1, y1, 1).ang, 190, 36, "lanceolada", col, 0.5, rnd, { nervuras: 0, ponta: 0.06 });
    },
    /* cerrado: folha coriácea obovada, curta, grossa, cinza-oliva com uma penugem clara (a "pelúcia" do barbatimão e da lixeira) */
    cerrado: function (g, gh, col, rnd) {
      var x0 = S / 2, y0 = S - 8, x1 = S / 2 + (rnd() - 0.5) * 60, y1 = 60, cx = S / 2 + (rnd() - 0.5) * 100, cy = S * 0.5, k, nos = 8;
      haste(g, gh, x0, y0, x1, y1, cx, cy, 5);
      for (k = 0; k < nos; k++) {
        var t = 0.14 + 0.82 * k / (nos - 1), p = pontoNaHaste(x0, y0, cx, cy, x1, y1, t), esc = 1 - 0.18 * t, lado = k % 2 ? 1 : -1;
        folio(g, gh, p.x, p.y, p.ang + lado * (0.7 + 0.3 * rnd()), 118 * esc, 74 * esc, "obovada", col, lado * 0.15, rnd, { nervuras: 5, ponta: 0.22 });
      }
      folio(g, gh, x1, y1, pontoNaHaste(x0, y0, cx, cy, x1, y1, 1).ang, 112, 70, "obovada", col, 0, rnd, { nervuras: 5, ponta: 0.22 });
    },
    /* ipê florido: cacho de flores amarelas (5 pétalas de bordas onduladas, garganta alaranjada) sobre poucas folhas */
    ipeflor: function (g, gh, col, rnd) {
      var k, j, n = 58;
      for (k = 0; k < 5; k++) folio(g, gh, S / 2 + (rnd() - 0.5) * 60, S - 10, (rnd() - 0.5) * 1.6, 120 + 40 * rnd(), 44, "eliptica", col, 0, rnd, { nervuras: 5 });
      for (k = 0; k < n; k++) {
        var a = rnd() * 6.2832, r = Math.sqrt(rnd()) * 200, x = S / 2 + Math.cos(a) * r * 0.95, y = S * 0.46 + Math.sin(a) * r * 0.80, R = 22 + rnd() * 13, rot = rnd() * 6.2832, luz = 0.86 + 0.28 * rnd();
        for (j = 0; j < 5; j++) {
          var pa = rot + j * 1.2566;
          g.save(); g.translate(x, y); g.rotate(pa); var gr = g.createRadialGradient(0, -R * 0.15, 1, 0, -R * 0.55, R * 0.85);
          gr.addColorStop(0, rgb([236, 150, 26], luz)); gr.addColorStop(0.5, rgb([252, 206, 40], luz)); gr.addColorStop(1, rgb([255, 226, 96], luz));
          g.fillStyle = gr; g.beginPath(); g.ellipse(0, -R * 0.55, R * 0.42, R * 0.62, 0, 0, 6.2832); g.fill(); g.strokeStyle = "rgba(150,90,10,0.35)"; g.lineWidth = 0.8; g.stroke(); g.restore();
          gh.save(); gh.translate(x, y); gh.rotate(pa); gh.fillStyle = "rgb(150,150,150)"; gh.beginPath(); gh.ellipse(0, -R * 0.55, R * 0.42, R * 0.62, 0, 0, 6.2832); gh.fill(); gh.restore();
        }
        g.fillStyle = "rgb(214,120,20)"; g.beginPath(); g.arc(x, y, R * 0.16, 0, 6.2832); g.fill();
      }
    }
  };

  /* mapa de altura → normal map tangente (OpenGL: verde para cima), com um leve borrão para tirar o serrilhado do desenho */
  function normalDe(gh, esc) {
    var d = gh.getImageData(0, 0, S, S).data, h = new Float32Array(S * S), i, x, y;
    for (i = 0; i < S * S; i++) h[i] = d[i * 4] / 255;
    var b = new Float32Array(S * S);
    for (y = 1; y < S - 1; y++) for (x = 1; x < S - 1; x++) { var k = y * S + x; b[k] = (h[k] * 4 + h[k - 1] + h[k + 1] + h[k - S] + h[k + S]) / 8; }
    var out = new Uint8Array(S * S * 4);
    for (y = 0; y < S; y++) for (x = 0; x < S; x++) {
      var k2 = y * S + x, xm = x > 0 ? k2 - 1 : k2, xp = x < S - 1 ? k2 + 1 : k2, ym = y > 0 ? k2 - S : k2, yp = y < S - 1 ? k2 + S : k2;
      var dx = (b[xp] - b[xm]) * esc, dy = (b[yp] - b[ym]) * esc, nx = -dx, ny = dy, nz = 1, l = Math.sqrt(nx * nx + ny * ny + nz * nz);
      var ro = ((S - 1 - y) * S + x) * 4;   // vira as linhas: v = 0 na base do cartão
      out[ro] = cl((nx / l * 0.5 + 0.5) * 255); out[ro + 1] = cl((ny / l * 0.5 + 0.5) * 255); out[ro + 2] = cl((nz / l * 0.5 + 0.5) * 255); out[ro + 3] = 255;
    }
    return out;
  }

  function tex(T, data, srgb, W) {
    var tx = new T.DataTexture(data, W || S, S, T.RGBAFormat);
    tx.flipY = false; tx.generateMipmaps = true; tx.minFilter = T.LinearMipmapLinearFilter; tx.magFilter = T.LinearFilter; tx.wrapS = tx.wrapT = T.ClampToEdgeWrapping;
    if (srgb && T.sRGBEncoding !== undefined) tx.encoding = T.sRGBEncoding;
    try { tx.anisotropy = 4; } catch (e) {}
    tx.needsUpdate = true; return tx;
  }

  /* id = pequi | ipe | jatoba | galeria | eucalipto | cerrado | ipeflor. Devolve { map, normal, base, variantes }. Semente fixa por espécie: a mesma folha em toda máquina.
     RODADA 4: NV = 2 variantes de folha por espécie, lado a lado num cartão de 2S × S (mesma cor-base, outra disposição e outro sorteio de tom de cada folíolo). Quem monta a malha
     sorteia a variante de cada cartão pela semente (js/infarvoresmodelo.js, uvVariantes) — duas folhas vizinhas deixam de ser cópia uma da outra. */
  var NV = 2;
  function folha(doc, T, id, opc) {
    var fn = LAYOUT[id]; if (!fn) return null;
    var col = BASE[id], seed = 0, q, v, x, y, ri, ro, W = S * NV, out = new Uint8Array(W * S * 4), nrm = new Uint8Array(W * S * 4);
    for (q = 0; q < id.length; q++) seed = (seed * 31 + id.charCodeAt(q)) | 0;
    for (v = 0; v < NV; v++) {
      var cv = doc.createElement("canvas"), cv2 = doc.createElement("canvas"); cv.width = cv.height = cv2.width = cv2.height = S;
      var g = cv.getContext("2d"), gh = cv2.getContext("2d"), rnd = mulb(seed + 77 + v * 1013);
      gh.fillStyle = "rgb(0,0,0)"; gh.fillRect(0, 0, S, S);
      fn(g, gh, col, rnd);
      /* cor: pixel transparente com a cor da folha (alfa 0); linhas viradas */
      var d = g.getImageData(0, 0, S, S).data, nv = normalDe(gh, 3.2);
      for (y = 0; y < S; y++) for (x = 0; x < S; x++) {
        ri = (y * S + x) * 4; ro = ((S - 1 - y) * W + v * S + x) * 4;
        if (d[ri + 3] < 6) { out[ro] = col[0]; out[ro + 1] = col[1]; out[ro + 2] = col[2]; out[ro + 3] = 0; }
        else { out[ro] = d[ri]; out[ro + 1] = d[ri + 1]; out[ro + 2] = d[ri + 2]; out[ro + 3] = d[ri + 3]; }
        var rr = S - 1 - y, qn = (rr * S + x) * 4; nrm[ro] = nv[qn]; nrm[ro + 1] = nv[qn + 1]; nrm[ro + 2] = nv[qn + 2]; nrm[ro + 3] = 255;   // normalDe já devolve as linhas viradas
      }
    }
    return { map: tex(T, out, true, W), normal: tex(T, nrm, false, W), base: col, id: id, variantes: NV };
  }
  global.InfArvoresTex = { folha: folha, BASE: BASE, TAM: S, VARIANTES: NV, IDS: ["pequi", "ipe", "jatoba", "galeria", "eucalipto", "cerrado", "ipeflor"] };
})(typeof window !== "undefined" ? window : this);
