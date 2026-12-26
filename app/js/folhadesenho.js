/* =====================================================================
 * folhadesenho.js — DESENHO NA FOLHA (Frente Pranchas, B3): o motor PURO (ES5, sem DOM, Node-testável) dos desenhos que a pessoa
 * põe direto na folha, fora das vistas: Linha, Retângulo, Círculo, Imagem/Logo, Norte, Escala gráfica e Nuvem de revisão.
 *
 * Cada desenho é um BLOCO da folha (`folha.blocos`, tipo "desenho", campo `forma`) em milímetros de papel, como texto e tabela:
 * seleciona, arrasta, Delete, Ctrl+Z e Propriedades já são os do bloco. Isto aqui só sabe NORMALIZAR (o que vai para o registro),
 * DESENHAR (SVG em mm — a tela e o PDF vetorial usam a MESMA função) e EXPORTAR (primitivas para o DXF).
 *
 *   FolhaDesenho.normalizar(b)              → bloco limpo | null
 *   FolhaDesenho.criar(forma, o)            → bloco novo a partir do arraste/clique (o = { x1,y1,x2,y2 | x,y, ... })
 *   FolhaDesenho.svg(b, o)                  → trecho SVG (mm, 1 unidade = 1 mm; o.x/o.y deslocam a origem; o.editor põe a área de clique)
 *   FolhaDesenho.primitivas(b)              → [{ t:"linha"|"poli"|"circulo"|"texto", ... }] em mm de papel (y para BAIXO) para o DXF
 *   FolhaDesenho.escalaGrafica(escala)      → { passoM, n, segMm, totalMm, rotulos }
 *   FolhaDesenho.nuvemPontos(x, y, w, h)    → contorno da nuvem (arcos para fora) em pontos
 *   FolhaDesenho.revisoesDasNuvens(blocos)  → ids de revisão ligados por nuvens (a tabela do carimbo as lê)
 *   FolhaDesenho.reduzirImagem(...)         → (tela) reduz e confere o teto de 400 KB; o cálculo do teto é puro: tetoImagem(dataUrl)
 * Teste: node tools/test-folha-desenho.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var FORMAS = ["linha", "retangulo", "circulo", "imagem", "norte", "escala", "nuvem"];
  var ROTULO = { linha: "Linha", retangulo: "Retângulo", circulo: "Círculo", imagem: "Imagem / logo", norte: "Norte", escala: "Escala gráfica", nuvem: "Nuvem de revisão" };
  var TETO_IMAGEM = 400 * 1024;   /* bytes do data URL guardado (o teto pedido) */
  var ESP_MIN = 0.05, ESP_MAX = 5;

  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var n = +v; return isFinite(n) ? n : d; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function cor(v, d) { v = txt(v); return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toLowerCase() : d; }
  function n3(v) { return String(r3(v)); }

  /* ------------------------------------------------------------ formas registradas (js/folhaformas.js e as que vierem) */
  var EXTRAS = {};
  function registrar(nome, def) { EXTRAS[nome] = def; ROTULO[nome] = def.rotulo; }
  /* ⚠ o que TODA forma registrada guarda além do dela: fixa (cadeado) e grp (grupo) */
  function comuns(b, o) { if (o && b.fixa === true) o.fixa = true; if (o && b.grp) o.grp = txt(b.grp).slice(0, 24); return o; }

  /* ------------------------------------------------------------ normalizar */
  function normalizar(b) {
    b = b || {};
    var f = txt(b.forma);
    if (EXTRAS[f]) return comuns(b, EXTRAS[f].normalizar(b, { tipo: "desenho", forma: f, x: 0, y: 0, w: 0, h: 0, titulo: "", subtitulo: "" }));
    if (FORMAS.indexOf(f) < 0) return null;
    var o = { tipo: "desenho", forma: f, x: r3(num(b.x, 0)), y: r3(num(b.y, 0)), w: Math.max(0, num(b.w, 0)), h: Math.max(0, num(b.h, 0)), titulo: "", subtitulo: "" };
    var estilado = f === "linha" || f === "retangulo" || f === "circulo" || f === "nuvem";
    if (estilado) {
      o.esp = r3(Math.min(ESP_MAX, Math.max(ESP_MIN, num(b.esp, 0.35))));
      o.cor = cor(b.cor, "#000000");
      o.trac = b.trac === true;
      if (f === "retangulo" || f === "circulo") o.preench = cor(b.preench, "");
    }
    if (f === "linha") { o.inv = b.inv === true; if (o.w < 0.01 && o.h < 0.01) return null; }
    else if (f === "retangulo") { o.w = Math.max(1, o.w); o.h = Math.max(1, o.h); }
    else if (f === "circulo") { var d = Math.max(1, o.w, o.h); o.w = o.h = d; }
    else if (f === "nuvem") { o.w = Math.max(8, o.w); o.h = Math.max(8, o.h); o.revId = txt(b.revId); o.revNum = txt(b.revNum).slice(0, 8); }
    else if (f === "imagem") { o.w = Math.max(5, o.w); o.h = Math.max(5, o.h); o.chave = txt(b.chave); if (!o.chave) return null; o.ar = Math.max(0.05, Math.min(20, num(b.ar, o.w / o.h))); }
    else if (f === "norte") { var s = Math.max(6, o.w, o.h); o.w = o.h = s; o.rot = ((Math.round(num(b.rot, 0)) % 360) + 360) % 360; o.cor = cor(b.cor, "#000000"); }
    else if (f === "escala") {
      o.escala = Math.max(1, Math.min(5000, Math.round(num(b.escala, 100)))); o.ref = txt(b.ref);   /* ref: id da vista da qual a escala foi lida ("" = digitada) */
      var g = escalaGrafica(o.escala); o.w = g.totalMm; o.h = 8; o.cor = cor(b.cor, "#000000");
    }
    return comuns(b, o);
  }

  /* ------------------------------------------------------------ criar */
  /* o = { x1, y1, x2, y2 } (o arraste, em mm de papel) para linha/retângulo/nuvem; círculo: centro (x1,y1) e um ponto do contorno (x2,y2);
     imagem: { x, y, w, h, chave, ar }; norte: { x, y } (centro); escala: { x, y, escala, ref } (canto superior esquerdo). */
  function criar(forma, o) {
    o = o || {}; var b = { forma: forma };
    if (EXTRAS[forma]) { Object.keys(o).forEach(function (k) { b[k] = o[k]; }); b.forma = forma; return normalizar(b); }
    if (forma === "linha") {
      var xa = num(o.x1, 0), ya = num(o.y1, 0), xb = num(o.x2, 0), yb = num(o.y2, 0);
      b.x = Math.min(xa, xb); b.y = Math.min(ya, yb); b.w = Math.abs(xb - xa); b.h = Math.abs(yb - ya);
      b.inv = (xb - xa) * (yb - ya) < 0;   /* a diagonal sobe (sentido de baixo para cima) */
    } else if (forma === "retangulo" || forma === "nuvem") {
      b.x = Math.min(num(o.x1, 0), num(o.x2, 0)); b.y = Math.min(num(o.y1, 0), num(o.y2, 0)); b.w = Math.abs(num(o.x2, 0) - num(o.x1, 0)); b.h = Math.abs(num(o.y2, 0) - num(o.y1, 0));
      if (forma === "nuvem") { b.revId = o.revId; b.revNum = o.revNum; }
    } else if (forma === "circulo") {
      var r = Math.sqrt(Math.pow(num(o.x2, 0) - num(o.x1, 0), 2) + Math.pow(num(o.y2, 0) - num(o.y1, 0), 2));
      b.x = num(o.x1, 0) - r; b.y = num(o.y1, 0) - r; b.w = b.h = 2 * r;
    } else if (forma === "imagem") { b.x = o.x; b.y = o.y; b.w = o.w; b.h = o.h; b.chave = o.chave; b.ar = o.ar; }
    else if (forma === "norte") { var s = Math.max(6, num(o.tam, 16)); b.x = num(o.x, 0) - s / 2; b.y = num(o.y, 0) - s / 2; b.w = b.h = s; b.rot = o.rot || 0; }
    else if (forma === "escala") { b.x = num(o.x, 0); b.y = num(o.y, 0); b.escala = o.escala; b.ref = o.ref; }
    ["esp", "cor", "trac", "preench"].forEach(function (k) { if (o[k] != null) b[k] = o[k]; });
    return normalizar(b);
  }

  /* ------------------------------------------------------------ escala gráfica */
  function escalaGrafica(escala) {
    var esc = Math.max(1, num(escala, 100)), passos = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000], passo = passos[passos.length - 1], n = 4;
    for (var i = 0; i < passos.length; i++) if (passos[i] * 1000 / esc >= 7) { passo = passos[i]; break; }
    var seg = passo * 1000 / esc, rot = [];
    for (var k = 0; k <= n; k++) rot.push(String(r3(k * passo)).replace(".", ",") + (k === n ? " m" : ""));
    return { passoM: passo, n: n, segMm: r3(seg), totalMm: r3(seg * n), rotulos: rot };
  }

  /* ------------------------------------------------------------ nuvem de revisão */
  /* o contorno de um retângulo com arcos (semicírculos) para fora, no sentido horário (y para baixo) — pontos, para o SVG, o PDF e o DXF serem o mesmo desenho */
  function nuvemPontos(x, y, w, h, arcMm) {
    var arco = arcMm > 0 ? arcMm : Math.max(4, Math.min(8, Math.min(w, h) / 4)), pts = [];
    var cantos = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    for (var s = 0; s < 4; s++) {
      var p0 = cantos[s], p1 = cantos[(s + 1) % 4], dx = p1[0] - p0[0], dy = p1[1] - p0[1], len = Math.sqrt(dx * dx + dy * dy);
      var nArc = Math.max(1, Math.round(len / arco)), ux = dx / len, uy = dy / len, nx = uy, ny = -ux, ch = len / nArc, rr = ch / 2;
      for (var a = 0; a < nArc; a++) {
        var mx = p0[0] + ux * (a + 0.5) * ch, my = p0[1] + uy * (a + 0.5) * ch;
        for (var k = 0; k < 10; k++) {   /* t de PI a 0: P0 → ponta do arco → P1 */
          var t = Math.PI * (1 - k / 10);
          pts.push([r3(mx + rr * Math.cos(t) * ux + rr * Math.sin(t) * nx), r3(my + rr * Math.cos(t) * uy + rr * Math.sin(t) * ny)]);
        }
      }
    }
    return pts;
  }
  function revisoesDasNuvens(blocos) {
    var ids = [];
    (blocos || []).forEach(function (b) { if (b && b.tipo === "desenho" && b.forma === "nuvem" && b.revId && ids.indexOf(String(b.revId)) < 0) ids.push(String(b.revId)); });
    return ids;
  }
  /* o número da revisão que o marcador da nuvem mostra: o do projeto (muda se a revisão for renumerada); sem projeto, o guardado no bloco */
  function numeroRev(b, projeto) {
    var l = projeto && projeto.revisoes ? projeto.revisoes : [], r = null;
    for (var i = 0; i < l.length; i++) if (String(l[i].id) === String(b.revId)) r = l[i];
    return r ? txt(r.numero) : txt(b.revNum);
  }

  /* ------------------------------------------------------------ rotação do norte */
  function giro(px, py, cx, cy, graus) { var a = graus * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), dx = px - cx, dy = py - cy; return [r3(cx + dx * c - dy * s), r3(cy + dx * s + dy * c)]; }

  /* ------------------------------------------------------------ primitivas (mm de papel, y para BAIXO) */
  function primitivas(b) {
    if (EXTRAS[b.forma]) return EXTRAS[b.forma].primitivas(b);
    var P = [], f = b.forma, x = b.x, y = b.y, w = b.w, h = b.h;
    if (f === "linha") P.push({ t: "linha", p: b.inv ? [x, y + h, x + w, y] : [x, y, x + w, y + h] });
    else if (f === "retangulo") P.push({ t: "poli", pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fechada: true });
    else if (f === "circulo") P.push({ t: "circulo", x: x + w / 2, y: y + h / 2, r: w / 2 });
    else if (f === "nuvem") {
      P.push({ t: "poli", pts: nuvemPontos(x, y, w, h), fechada: true });
      if (b.revNum) { P.push({ t: "poli", pts: [[x, y - 7], [x + 6, y - 7], [x + 3, y - 1.8]], fechada: true }); P.push({ t: "texto", x: x + 3, y: y - 5.8, h: 2.2, s: b.revNum, centro: true }); }
    } else if (f === "norte") {
      var cx = x + w / 2, cy = y + h / 2, R = w / 2, rot = b.rot || 0;
      P.push({ t: "circulo", x: cx, y: cy, r: R * 0.78 });
      P.push({ t: "poli", pts: [giro(cx, cy - R * 0.78, cx, cy, rot), giro(cx - R * 0.26, cy + R * 0.5, cx, cy, rot), giro(cx, cy + R * 0.22, cx, cy, rot), giro(cx + R * 0.26, cy + R * 0.5, cx, cy, rot)], fechada: true });
      var pn = giro(cx, cy - R * 1.02 - 1.4, cx, cy, rot); P.push({ t: "texto", x: pn[0], y: pn[1], h: Math.max(2, R * 0.4), s: "N", centro: true });
    } else if (f === "escala") {
      var g = escalaGrafica(b.escala), by = y + 4.2, hb = 2;
      P.push({ t: "texto", x: x, y: y + 2.4, h: 2.2, s: "ESCALA GRÁFICA 1:" + b.escala, centro: false });
      for (var i = 0; i < g.n; i++) P.push({ t: "poli", pts: [[x + i * g.segMm, by], [x + (i + 1) * g.segMm, by], [x + (i + 1) * g.segMm, by + hb], [x + i * g.segMm, by + hb]], fechada: true, cheio: i % 2 === 0 });
      for (var k = 0; k <= g.n; k++) P.push({ t: "texto", x: x + k * g.segMm, y: by + hb + 2.4, h: 1.8, s: g.rotulos[k], centro: true });
    } else if (f === "imagem") P.push({ t: "poli", pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fechada: true, imagem: true });
    return P;
  }

  /* ------------------------------------------------------------ SVG (mm) */
  function estilo(b, semPreench) {
    var pre = !semPreench && b.preench ? b.preench : "none";
    return ' fill="' + pre + '" stroke="' + (b.cor || "#000000") + '" stroke-width="' + n3(b.esp || 0.35) + '"' + (b.trac ? ' stroke-dasharray="' + n3(Math.max(2, (b.esp || 0.35) * 6)) + ' ' + n3(Math.max(1, (b.esp || 0.35) * 3)) + '"' : "") + ' stroke-linejoin="round" stroke-linecap="butt"';
  }
  function pontosStr(pts, ox, oy) { return pts.map(function (p) { return n3(p[0] - ox) + "," + n3(p[1] - oy); }).join(" "); }
  /* o = { x, y: deslocamento da origem (bloco em coordenadas locais na tela: passa b.x, b.y); editor: área de clique; imagem(b, x, y, w, h): <image/> da imagem;
           numeroRev: o número a mostrar no marcador da nuvem } */
  function svg(b, o) {
    if (EXTRAS[b.forma]) return EXTRAS[b.forma].svg(b, o || {});
    o = o || {}; var ox = o.x || 0, oy = o.y || 0, f = b.forma, s = "", cx0 = b.x - ox, cy0 = b.y - oy, w = b.w, h = b.h;
    /* o bloco pode ser de uma forma ainda não normalizada na tela: o motor só desenha o que conhece */
    if (f === "linha") {
      var p = b.inv ? [cx0, cy0 + h, cx0 + w, cy0] : [cx0, cy0, cx0 + w, cy0 + h];
      s += '<line x1="' + n3(p[0]) + '" y1="' + n3(p[1]) + '" x2="' + n3(p[2]) + '" y2="' + n3(p[3]) + '"' + estilo(b, true) + '/>';
      if (o.editor) s += '<line x1="' + n3(p[0]) + '" y1="' + n3(p[1]) + '" x2="' + n3(p[2]) + '" y2="' + n3(p[3]) + '" stroke="transparent" stroke-width="3" fill="none" style="pointer-events:stroke"/>';
    } else if (f === "retangulo") {
      s += '<rect x="' + n3(cx0) + '" y="' + n3(cy0) + '" width="' + n3(w) + '" height="' + n3(h) + '"' + estilo(b) + '/>';
    } else if (f === "circulo") {
      s += '<circle cx="' + n3(cx0 + w / 2) + '" cy="' + n3(cy0 + h / 2) + '" r="' + n3(w / 2) + '"' + estilo(b) + '/>';
    } else if (f === "nuvem") {
      s += '<polygon points="' + pontosStr(nuvemPontos(b.x, b.y, w, h), ox, oy) + '"' + estilo(b, true) + '/>';
      var nr = o.numeroRev != null ? o.numeroRev : b.revNum;
      if (nr) s += '<polygon points="' + pontosStr([[b.x, b.y - 7], [b.x + 6, b.y - 7], [b.x + 3, b.y - 1.8]], ox, oy) + '" fill="#fff" stroke="' + (b.cor || "#000000") + '" stroke-width="0.25"/><text x="' + n3(cx0 + 3) + '" y="' + n3(cy0 - 4.6) + '" font-size="2.4" text-anchor="middle" font-weight="bold" fill="' + (b.cor || "#000000") + '">' + esc(nr) + '</text>';
      if (o.editor) s += '<rect x="' + n3(cx0) + '" y="' + n3(cy0) + '" width="' + n3(w) + '" height="' + n3(h) + '" fill="none" stroke="transparent" stroke-width="3" style="pointer-events:stroke"/>';
    } else if (f === "norte") {
      var pr = primitivas(b), c = b.cor || "#000000";
      s += '<circle cx="' + n3(pr[0].x - ox) + '" cy="' + n3(pr[0].y - oy) + '" r="' + n3(pr[0].r) + '" fill="#fff" stroke="' + c + '" stroke-width="0.35"/>';
      var ap = pr[1].pts, meio = [ap[0], ap[1], ap[2]], meio2 = [ap[0], ap[2], ap[3]];
      s += '<polygon points="' + pontosStr(meio, ox, oy) + '" fill="' + c + '" stroke="' + c + '" stroke-width="0.25"/><polygon points="' + pontosStr(meio2, ox, oy) + '" fill="#fff" stroke="' + c + '" stroke-width="0.25"/>';
      s += '<text x="' + n3(pr[2].x - ox) + '" y="' + n3(pr[2].y - oy + pr[2].h * 0.36) + '" font-size="' + n3(pr[2].h) + '" text-anchor="middle" font-weight="bold" fill="' + c + '">N</text>';
      if (o.editor) s += '<rect x="' + n3(cx0) + '" y="' + n3(cy0) + '" width="' + n3(w) + '" height="' + n3(h) + '" fill="transparent" stroke="none"/>';
    } else if (f === "escala") {
      var g = escalaGrafica(b.escala), c2 = b.cor || "#000000", by = cy0 + 4.2;
      s += '<text x="' + n3(cx0) + '" y="' + n3(cy0 + 2.4) + '" font-size="2.2" font-weight="bold" fill="' + c2 + '">ESCALA GRÁFICA 1:' + esc(b.escala) + '</text>';
      for (var i = 0; i < g.n; i++) s += '<rect x="' + n3(cx0 + i * g.segMm) + '" y="' + n3(by) + '" width="' + n3(g.segMm) + '" height="2" fill="' + (i % 2 === 0 ? c2 : "#fff") + '" stroke="' + c2 + '" stroke-width="0.25"/>';
      for (var k = 0; k <= g.n; k++) s += '<text x="' + n3(cx0 + k * g.segMm) + '" y="' + n3(by + 4.4) + '" font-size="1.8" text-anchor="middle" fill="' + c2 + '">' + esc(g.rotulos[k]) + '</text>';
      if (o.editor) s += '<rect x="' + n3(cx0) + '" y="' + n3(cy0) + '" width="' + n3(w) + '" height="' + n3(h) + '" fill="transparent" stroke="none"/>';
    } else if (f === "imagem") {
      s += o.imagem ? o.imagem(b, cx0, cy0, w, h) : "";
      if (o.editor) s += '<rect x="' + n3(cx0) + '" y="' + n3(cy0) + '" width="' + n3(w) + '" height="' + n3(h) + '" fill="transparent" stroke="none"/>';
    }
    return s;
  }

  /* ------------------------------------------------------------ imagem: o teto */
  /* o data URL cabe no teto de 400 KB? (o tamanho é o dos bytes do data URL guardado) */
  function tetoImagem(dataUrl) { var n = txt(dataUrl).length; return { ok: n > 0 && n <= TETO_IMAGEM, bytes: n, teto: TETO_IMAGEM }; }

  var FolhaDesenho = { FORMAS: FORMAS, ROTULO: ROTULO, TETO_IMAGEM: TETO_IMAGEM, normalizar: normalizar, criar: criar, svg: svg, primitivas: primitivas, escalaGrafica: escalaGrafica,
    nuvemPontos: nuvemPontos, revisoesDasNuvens: revisoesDasNuvens, numeroRev: numeroRev, tetoImagem: tetoImagem,
    registrar: registrar, EXTRAS: EXTRAS };
  global.FolhaDesenho = FolhaDesenho;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = FolhaDesenho;
    /* no Node (testes) as formas registradas vêm junto; no navegador o index.html as carrega logo depois deste arquivo */
    require("./folhageom.js"); require("./folhaformas.js"); require("./folhacota.js"); require("./folhaquadro.js"); require("./folhabiblioteca.js");
  }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
