/* =====================================================================
 * folhaeditar.js — EDITAR BLOCOS DA FOLHA (26/12/2026): o motor PURO (ES5, sem DOM) de girar, espelhar, repetir em linha e
 * grade, alinhar, distribuir, agrupar e mudar a ordem (frente/trás) dos blocos de uma folha, em mm de papel.
 * Girar e espelhar mudam o TRAÇO dos desenhos; vista, texto, tabela e imagem só mudam de lugar (o conteúdo não se vira:
 * letra espelhada e planta de cabeça para baixo não são o que a pessoa pede).
 * ⚠ Bloco com cadeado (`fixa`) não se move, não gira e não é apagado por estas operações.
 * Teste: node tools/test-folha-editar.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function G() { return global.FolhaGeom; }
  function FD() { return global.FolhaDesenho; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function r1(v) { return Math.round(v * 1000) / 1000; }

  /* a caixa do que se vê (a nuvem com marcador e a escala gráfica contam só o quadro) */
  function caixaDe(b) { return { x: b.x, y: b.y, w: b.w || 0, h: b.h || 0 }; }
  function caixaSel(lista) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    lista.forEach(function (b) { var c = caixaDe(b); x0 = Math.min(x0, c.x); y0 = Math.min(y0, c.y); x1 = Math.max(x1, c.x + c.w); y1 = Math.max(y1, c.y + c.h); });
    return lista.length ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 } : null;
  }
  function norm(n) { return n.tipo === "desenho" && FD() ? (FD().normalizar(n) || n) : n; }
  function mover(b, dx, dy) { var n = clone(b); n.x = r1(n.x + dx); n.y = r1(n.y + dy); return n; }
  /* leva o CENTRO do bloco para (cx, cy) */
  function centrar(b, cx, cy) { var n = clone(b); n.x = r1(cx - (n.w || 0) / 2); n.y = r1(cy - (n.h || 0) / 2); return n; }

  /* transforma cada ponto do traço por f([x,y]); angulos: como o giro próprio (elipse/polígono) muda */
  function transformar(b, f, angulo) {
    var g = G(), c = [b.x + b.w / 2, b.y + b.h / 2], c2 = f(c);
    if (b.tipo !== "desenho") return centrar(b, c2[0], c2[1]);
    var n = clone(b);
    if (n.pts) {
      /* cota: a linha vai junto e a direção gira/espelha como os pontos (o número continua o mesmo) */
      if (n.pos) { n.pos = f([b.x + b.pos[0], b.y + b.pos[1]]); n.dir = g.volta(angulo(n.dir || 0)); }
      n.pts = n.pts.map(function (p) { return f([b.x + p[0], b.y + p[1]]); }); n.x = 0; n.y = 0; return norm(n);
    }
    if (n.forma === "elipse" || n.forma === "poligono") { n.cx = c2[0]; n.cy = c2[1]; n.ang = g.volta(angulo(n.ang || 0)); return norm(n); }
    if (n.forma === "linha") {
      var a = f([b.x, b.inv ? b.y + b.h : b.y]), z = f([b.x + b.w, b.inv ? b.y : b.y + b.h]);
      var o = FD().criar("linha", { x1: a[0], y1: a[1], x2: z[0], y2: z[1], esp: b.esp, cor: b.cor, trac: b.trac });
      if (!o) return n; if (b.fixa) o.fixa = true; if (b.grp) o.grp = b.grp; return o;
    }
    return null;
  }
  /* girar em volta de (cx, cy), graus no anti-horário da tela */
  function girar(b, cx, cy, graus) {
    var g = G(), a = g.volta(graus), rad = a * Math.PI / 180, co = Math.cos(rad), si = Math.sin(rad);
    var f = function (p) { var dx = p[0] - cx, dy = p[1] - cy; return [r1(cx + dx * co + dy * si), r1(cy - dx * si + dy * co)]; };
    var t = transformar(b, f, function (x) { return x + a; }); if (t) return t;
    var quarto = Math.abs(a - 90) < 1e-6 || Math.abs(a - 270) < 1e-6, meio = Math.abs(a - 180) < 1e-6 || a < 1e-6;
    var n = clone(b), c2 = f([b.x + b.w / 2, b.y + b.h / 2]);
    if (b.forma === "retangulo" && !quarto && !meio) {
      /* retângulo inclinado não existe como retângulo: vira polilinha fechada com o mesmo estilo */
      var pts = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]].map(f);
      var p = FD().criar("polilinha", { pts: pts, fechada: true, esp: b.esp, cor: b.cor, trac: b.trac, preench: b.preench });
      if (b.fixa) p.fixa = true; if (b.grp) p.grp = b.grp; return p;
    }
    if (quarto && (b.forma === "retangulo" || b.forma === "nuvem")) { n.w = b.h; n.h = b.w; }
    if (b.forma === "norte") n.rot = (b.rot || 0) - a;   /* o rot do norte é horário */
    return norm(centrar(n, c2[0], c2[1]));
  }
  /* espelhar: eixo "h" = eixo vertical em x=cx (troca esquerda/direita); "v" = eixo horizontal em y=cy */
  function espelhar(b, eixo, cx, cy) {
    var f = eixo === "v" ? function (p) { return [p[0], r1(2 * cy - p[1])]; } : function (p) { return [r1(2 * cx - p[0]), p[1]]; };
    var t = transformar(b, f, function (a) { return eixo === "v" ? -a : 180 - a; }); if (t) return t;
    var c2 = f([b.x + b.w / 2, b.y + b.h / 2]);
    return norm(centrar(b, c2[0], c2[1]));
  }

  /* modo: esquerda · centro · direita · topo · meio · base. Devolve os blocos na MESMA ordem. */
  function alinhar(lista, modo, ref) {
    var c = ref || caixaSel(lista);
    return lista.map(function (b) {
      if (b.fixa) return clone(b);
      var x = b.x, y = b.y;
      if (modo === "esquerda") x = c.x; else if (modo === "centro") x = c.x + (c.w - b.w) / 2; else if (modo === "direita") x = c.x + c.w - b.w;
      else if (modo === "topo") y = c.y; else if (modo === "meio") y = c.y + (c.h - b.h) / 2; else if (modo === "base") y = c.y + c.h - b.h;
      return mover(b, x - b.x, y - b.y);
    });
  }
  /* mesmo espaço entre um e outro; os dois das pontas ficam */
  function distribuir(lista, eixo) {
    var out = lista.map(clone); if (lista.length < 3) return out;
    var p = eixo === "v" ? "y" : "x", t = eixo === "v" ? "h" : "w";
    var ord = lista.map(function (b, i) { return i; }).sort(function (a, b) { return lista[a][p] + lista[a][t] / 2 - (lista[b][p] + lista[b][t] / 2); });
    var ini = lista[ord[0]][p], fim = lista[ord[ord.length - 1]][p] + lista[ord[ord.length - 1]][t], soma = lista.reduce(function (s, b) { return s + (b[t] || 0); }, 0);
    var vao = (fim - ini - soma) / (lista.length - 1), at = ini;
    ord.forEach(function (i) { var b = lista[i]; if (!b.fixa) out[i] = mover(b, p === "x" ? at - b.x : 0, p === "y" ? at - b.y : 0); at += (b[t] || 0) + vao; });
    return out;
  }
  /* cópias em linha/grade: nx colunas × ny linhas, passo dx/dy em mm (negativo vai para trás). A posição 0,0 é o original. */
  var TETO_COPIAS = 400;
  function repetir(lista, nx, ny, dx, dy, idGrupo) {
    nx = Math.max(1, Math.round(nx) || 1); ny = Math.max(1, Math.round(ny) || 1);
    if (nx * ny - 1 < 1 || (nx * ny - 1) * lista.length > TETO_COPIAS) return [];
    var out = [], n = 0;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      if (!i && !j) continue;
      n++;
      lista.forEach(function (b) {
        var c = mover(b, i * dx, j * dy); delete c.fixa;
        if (c.grp) c.grp = String(idGrupo || "g") + "-" + n + "-" + c.grp.slice(-8);   /* cada cópia do grupo é um grupo novo */
        out.push(c);
      });
    }
    return out;
  }
  /* os índices do grupo de ix (só ix se não houver grupo) */
  function grupoDe(blocos, ix) {
    var b = blocos[ix]; if (!b) return [];
    if (!b.grp) return [ix];
    var out = []; blocos.forEach(function (q, i) { if (q.grp === b.grp) out.push(i); }); return out;
  }
  function agrupar(blocos, ixs, id) { return blocos.map(function (b, i) { var n = clone(b); if (ixs.indexOf(i) >= 0) n.grp = id; return n; }); }
  function desagrupar(blocos, ixs) { return blocos.map(function (b, i) { var n = clone(b); if (ixs.indexOf(i) >= 0) delete n.grp; return n; }); }
  /* para: "frente" (desenhado por último, fica por cima) ou "tras". Devolve { blocos, ixs } */
  function ordem(blocos, ixs, para) {
    var sel = [], resto = [];
    blocos.forEach(function (b, i) { (ixs.indexOf(i) >= 0 ? sel : resto).push(b); });
    var novo = para === "tras" ? sel.concat(resto) : resto.concat(sel), base = para === "tras" ? 0 : resto.length;
    return { blocos: novo, ixs: sel.map(function (b, k) { return base + k; }) };
  }
  /* os blocos inteiramente dentro do retângulo (seleção por janela); cruzando = basta tocar */
  function naJanela(blocos, x0, y0, x1, y1, cruzando) {
    var ax = Math.min(x0, x1), bx = Math.max(x0, x1), ay = Math.min(y0, y1), by = Math.max(y0, y1), out = [];
    blocos.forEach(function (b, i) {
      var c = caixaDe(b);
      var dentro = c.x >= ax - 0.01 && c.x + c.w <= bx + 0.01 && c.y >= ay - 0.01 && c.y + c.h <= by + 0.01;
      var toca = !(c.x > bx || c.x + c.w < ax || c.y > by || c.y + c.h < ay);
      if (cruzando ? toca : dentro) out.push(i);
    });
    return out;
  }

  /* ALINHAR VISTAS PELO MODELO: move as outras vistas para o mesmo ponto do modelo cair na mesma vertical (eixo "x") ou na mesma
     horizontal (eixo "y") da primeira. vbs[i] = {x,y,w,h} (m) do que a vista i mostra; bloco que não é vista leva null.
     ⚠ exato entre vistas com as mesmas coordenadas (plantas). Vista girada ou travada fica onde está e é contada em `fora`. */
  function alinharModelo(lista, vbs, eixo) {
    var k = eixo === "y" ? "y" : "x", d = k === "y" ? "h" : "w", ref = -1, i, movidos = 0, fora = 0;
    function serve(j) { var b = lista[j], v = vbs[j]; return !!(b && b.tipo === "viewport" && v && b.escala > 0 && !b.rot); }
    for (i = 0; i < lista.length && ref < 0; i++) if (serve(i)) ref = i;
    if (ref < 0) return { blocos: lista.slice(), movidos: 0, fora: lista.length, ref: -1 };
    var A = lista[ref], va = vbs[ref];
    var blocos = lista.map(function (b, j) {
      if (j === ref || !b || b.tipo !== "viewport") return b;
      if (!serve(j) || b.fixa) { fora++; return b; }
      var vb = vbs[j], lo = Math.max(va[k], vb[k]), hi = Math.min(va[k] + va[d], vb[k] + vb[d]), m = hi > lo ? (lo + hi) / 2 : va[k] + va[d] / 2;
      var papel = A[k] + (m - va[k]) * 1000 / A.escala, n = JSON.parse(JSON.stringify(b));
      n[k] = Math.round((papel - (m - vb[k]) * 1000 / b.escala) * 10) / 10; movidos++;
      return n;
    });
    return { blocos: blocos, movidos: movidos, fora: fora, ref: ref };
  }

  /* LUGAR LIVRE para um bloco novo: o primeiro canto da área, da esquerda para a direita e de cima para baixo, que não cobre nada.
     Sem lugar (folha cheia), volta a escadinha do canto. ⚠ sem isto a segunda tabela nascia EM CIMA da primeira. */
  function lugarLivre(blocos, area, w, h) {
    var F = 3, PASSO = 5, ocup = (blocos || []).map(function (b) { return { x: +b.x || 0, y: +b.y || 0, w: +b.w || 0, h: (+b.h || 0) + (b.tipo === "viewport" && b.mostrarTitulo !== false ? 12 : 0) }; });
    for (var y = area.y + F; y + h <= area.y + area.h - F + 0.001; y += PASSO) {
      for (var x = area.x + F; x + w <= area.x + area.w - F + 0.001; x += PASSO) {
        var bate = false;
        for (var i = 0; i < ocup.length && !bate; i++) { var o = ocup[i]; bate = x < o.x + o.w + F && x + w + F > o.x && y < o.y + o.h + F && y + h + F > o.y; }
        if (!bate) return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, livre: true };
      }
    }
    var n = ocup.length % 6;
    return { x: Math.round((area.x + 8 + 6 * n) * 10) / 10, y: Math.round((area.y + 8 + 6 * n) * 10) / 10, livre: false };
  }

  var API = { lugarLivre: lugarLivre, alinharModelo: alinharModelo, caixaSel: caixaSel, mover: mover, girar: girar, espelhar: espelhar, alinhar: alinhar, distribuir: distribuir, repetir: repetir, TETO_COPIAS: TETO_COPIAS, grupoDe: grupoDe, agrupar: agrupar, desagrupar: desagrupar, ordem: ordem, naJanela: naJanela };
  global.FolhaEditar = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
