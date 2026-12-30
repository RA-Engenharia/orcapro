/* =====================================================================
 * bimzoomjanela.js — ZOOM POR JANELA (ZR) e ZOOM ANTERIOR (ZP). Motor puro.
 *
 * Por que existe (pedido 263): a roda amplia em volta do cursor, mas para
 * olhar um canto do desenho é preciso vários giros e um arrasto, e não há
 * como voltar à vista de antes. Aqui ficam só as contas (retângulo,
 * enquadramento da planta, da folha e da câmera do 3D) e a memória das
 * vistas por onde se passou. A tela é o js/bimzoomjanelaui.js.
 *
 * ZOOM É NAVEGAÇÃO: não muda o modelo, não entra no Ctrl+Z nem no projeto.
 *
 * Teste: node tools/test-bimzoomjanela.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var MIN_PX = 8, MAX_PILHA = 40, ASSENTA_MS = 350;

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  function retangulo(a, b) {
    return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
  }
  /* menor que isto é clique, não janela: o primeiro canto fica esperando o segundo */
  function janelaValida(r) { return !!r && r.w >= MIN_PX && r.h >= MIN_PX; }

  /* PLANTA, CORTE E ELEVAÇÃO: a viewBox que mostra a janela, na proporção da
     tela (sem isso o desenho sobraria de um lado e a escala da pena sairia
     pela medida errada). p1 e p2 já em unidades do desenho. */
  function vbDaJanela(p1, p2, aspecto) {
    var r = retangulo(p1, p2);
    if (!(r.w > 0) || !(r.h > 0)) return null;
    var a = fin(aspecto) && aspecto > 0 ? aspecto : r.w / r.h;
    var w = r.w, h = r.h;
    if (w / h < a) w = h * a; else h = w / a;
    return { x: r.x + r.w / 2 - w / 2, y: r.y + r.h / 2 - h / 2, w: w, h: h };
  }

  /* FOLHA: quanto ampliar para a janela (px de tela) caber no quadro (px) */
  function fatorFolha(r, quadro) {
    if (!r || !(r.w > 0) || !(r.h > 0) || !quadro) return 1;
    return Math.min(quadro.w / r.w, quadro.h / r.h);
  }

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function soma(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
  function esc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vet(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function unit(a) { var l = Math.sqrt(esc(a, a)); return l > 1e-9 ? [a[0] / l, a[1] / l, a[2] / l] : null; }

  /* 3D: a câmera NÃO gira. Ela mira o meio da janela (na profundidade do que
     está ali, ou na do alvo) e chega mais perto na proporção da janela.
     cam = {pos, alvo, up, fov, zoom}; tela = {w,h}; r = janela em px do canvas. */
  function camera3d(cam, tela, r, prof) {
    if (!cam || !tela || !r || !(tela.w > 0) || !(tela.h > 0) || !(r.w > 0) || !(r.h > 0)) return null;
    var dir = unit(sub(cam.alvo, cam.pos)); if (!dir) return null;
    var dir2 = unit(vet(dir, cam.up || [0, 1, 0])); if (!dir2) dir2 = [1, 0, 0];
    var cima = vet(dir2, dir);
    var d = fin(prof) && prof > 0 ? prof : esc(sub(cam.alvo, cam.pos), dir);
    if (!(d > 0)) return null;
    var meiaH = d * Math.tan((cam.fov || 60) * Math.PI / 360) / (cam.zoom || 1), meiaW = meiaH * tela.w / tela.h;
    var nx = ((r.x + r.w / 2) / tela.w) * 2 - 1, ny = 1 - ((r.y + r.h / 2) / tela.h) * 2;
    var meio = soma(soma(soma(cam.pos, dir, d), dir2, nx * meiaW), cima, ny * meiaH);
    var s = Math.max(r.w / tela.w, r.h / tela.h);
    return { pos: soma(meio, dir, -d * s), alvo: meio, dist: d * s };
  }

  function igual(a, b) {
    if (a === b) return true;
    if (a == null || b == null) return false;
    if (typeof a === "number") return typeof b === "number" && Math.abs(a - b) <= 1e-3 * Math.max(1, Math.abs(a) * 1e-2);
    if (typeof a !== "object") return false;
    var k, n = 0, m = 0;
    /* chave com "_" é recado para quem repõe (o plano de corte próximo do 3D), não enquadramento: o 3D ajusta esse número sozinho,
       e comparando-o o "anterior" devolvia a própria vista de agora */
    for (k in a) if (Object.prototype.hasOwnProperty.call(a, k) && k.charAt(0) !== "_") { n++; if (!igual(a[k], b[k])) return false; }
    for (k in b) if (Object.prototype.hasOwnProperty.call(b, k) && k.charAt(0) !== "_") m++;
    return n === m;
  }

  /* MEMÓRIA DAS VISTAS, uma pilha por vista. Em vez de avisar de cada caminho
     que amplia (roda, arrasto, botão, enquadrar, janela), a tela AMOSTRA o
     enquadramento: quando ele muda e para quieto, o anterior vai para a pilha.
     Um giro de roda inteiro vira um passo só. */
  function historico() {
    var V = {};
    function de(id) { return V[id] || (V[id] = { estavel: null, ultimo: null, t: 0, pilha: [] }); }
    function empilhar(o, e) { o.pilha.push(e); if (o.pilha.length > MAX_PILHA) o.pilha.shift(); }
    return {
      amostrar: function (id, estado, agora) {
        if (estado == null) return false;
        var o = de(id);
        if (o.estavel == null) { o.estavel = copia(estado); o.ultimo = copia(estado); o.t = agora; return false; }
        if (!igual(estado, o.ultimo)) { o.ultimo = copia(estado); o.t = agora; return false; }
        if (!igual(estado, o.estavel) && agora - o.t >= ASSENTA_MS) { empilhar(o, o.estavel); o.estavel = copia(estado); return true; }
        return false;
      },
      /* mudança feita de propósito (a janela): o passo entra na hora */
      registrar: function (id, antes, depois) {
        var o = de(id);
        if (o.estavel != null && !igual(antes, o.estavel)) empilhar(o, o.estavel);
        if (!igual(antes, depois)) empilhar(o, copia(antes));
        o.estavel = copia(depois); o.ultimo = copia(depois);
      },
      anterior: function (id, atual) {
        var o = de(id), alvo = null;
        if (atual != null && o.estavel != null && !igual(atual, o.estavel)) alvo = o.estavel;
        else {
          while (o.pilha.length) { var x = o.pilha.pop(); if (atual == null || !igual(x, atual)) { alvo = x; break; } }
        }
        if (alvo == null) return null;
        o.estavel = copia(alvo); o.ultimo = copia(alvo);
        return copia(alvo);
      },
      passos: function (id) { return de(id).pilha.length; },
      esquecer: function (id) { if (id == null) V = {}; else delete V[id]; }
    };
  }

  var BimZoomJanela = {
    MIN_PX: MIN_PX, ASSENTA_MS: ASSENTA_MS, retangulo: retangulo, janelaValida: janelaValida,
    vbDaJanela: vbDaJanela, fatorFolha: fatorFolha, camera3d: camera3d, igual: igual, historico: historico
  };
  global.BimZoomJanela = BimZoomJanela;
  if (typeof module !== "undefined" && module.exports) module.exports = BimZoomJanela;
})(typeof window !== "undefined" ? window : globalThis);
