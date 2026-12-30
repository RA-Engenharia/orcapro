/* =====================================================================
 * elemanual.js — A ELÉTRICA FEITA À MÃO (29/12/2026). Motor PURO, ES5, Node-testável.
 *
 * Duas coisas que a pessoa faz no mouse e que o automático já fazia certo:
 *   1. O ÍMÃ DA PAREDE: a caixa, a tomada, o interruptor, a arandela e o quadro grudam na face da parede, virados para o cômodo — pose(o).
 *      O pedido: "já ela tem que virar e entender e colocar a caixinha na posição certa (...) é como se tivesse um imã ali".
 *      ⚠ Roteiro do defeito: o ponto saía do plano do piso, o giro ficava em 0° e a caixa entrava solta no meio do cômodo ou de costas.
 *   2. O CAMINHO DO ELETRODUTO entre duas caixas: pela parede (a rota do js/eleparede.js) ou por cima (sobe na parede, corre no teto e desce) —
 *      plano(o) — e a troca do caminho de um eletroduto pronto — refazer(o).
 *      ⚠ Roteiro do defeito: o traço à mão saía da caixa, subia até a cota de trabalho da ferramenta (2,75 m) e não havia como pedir pela parede.
 * A convenção de posição e giro é a do lançador (js/eleauto.js): rotY = atan2 da direção que sai da parede; a tomada 5 mm à frente da face,
 * a caixa 4×2 com o centro 2,5 cm para dentro. Teste: node tools/test-ele-ima.js e node tools/test-ele-manual.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function d3(a, b) { var x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt(x * x + y * y + z * z); }
  function br(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function demolido(c) { return !!(c && c.faseDemolida && c.faseDemolida !== "Nenhum"); }
  function pt(p) { return [num(p && p.x, 0), num(p && p.y, 0), num(p && p.z, 0)]; }
  function obj(p) { return { x: r4(p[0]), y: r4(p[1]), z: r4(p[2]) }; }
  function dentro(p, P) { var ins = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) ins = !ins; return ins; }

  var ALCANCE = 0.60,      /* até onde o ímã puxa, em planta (pedido do dono: "uns 60 cm") */
      ALCANCE_TELA = 40,   /* e em pixels da tela, no 3D */
      FOLGA_VAO = 0.10,    /* a caixa que cai no vão vai para o lado dele, o centro a 10 cm do batente (o mesmo do lançador) */
      PASSO_ALTURA = 0.05; /* a altura com Shift anda de 5 em 5 cm */

  /* ---------------------------------------------------------------- AS PAREDES E O QUE HÁ NELAS */
  function paredes(estado) {
    return arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "parede" && !demolido(c); }).map(function (c) {
      var r = num(c.rotY, 0), al = num(c.altura, 2.8), y0 = num(c.cy, al / 2) - al / 2;
      return { w: c, id: txt(c.id), c: [num(c.cx, 0), num(c.cz, 0)], u: [Math.cos(r), -Math.sin(r)], n: [Math.sin(r), Math.cos(r)], h: num(c.comprimento, 0) / 2, e: num(c.espessura, 0.15) / 2, y0: y0, y1: y0 + al };
    });
  }
  function sDe(W, x, z) { return (x - W.c[0]) * W.u[0] + (z - W.c[1]) * W.u[1]; }
  function tDe(W, x, z) { return (x - W.c[0]) * W.n[0] + (z - W.c[1]) * W.n[1]; }
  function ptW(W, s, t) { return [W.c[0] + W.u[0] * s + W.n[0] * t, W.c[1] + W.u[1] * s + W.n[1] * t]; }
  function paredePorId(PW, id) { for (var i = 0; i < PW.length; i++) if (PW[i].id === txt(id)) return PW[i]; return null; }
  function ambientesDe(estado) {
    return arr(estado && estado.ambientes).filter(function (a) { return a && a.calc && arr(a.calc.contorno).length >= 3; }).map(function (a) {
      return { id: txt(a.id), base: num(a.calc.base, 0), P: a.calc.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }) };
    });
  }
  function ambienteEm(AM, x, z, base) { for (var i = 0; i < AM.length; i++) if (Math.abs(AM[i].base - base) < 1.2 && dentro([x, z], AM[i].P)) return AM[i]; return null; }
  function avalia(avaliar, f) { try { return typeof avaliar === "function" ? avaliar(f.famId, f.tipoId, f.inst || {}) : null; } catch (e) { return null; } }
  /* os vãos: porta, janela e vão hospedados na parede (não depende de haver ambiente delimitado) */
  function vaos(estado, avaliar) {
    var out = [];
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || !f.host || demolido(f)) return;
      var av = avalia(avaliar, f), ab = av && av.abertura; if (!ab || !(num(ab.largura, 0) > 0.05)) return;
      var cat = txt(av.categoria || f.famId), tipo = /porta/i.test(cat + " " + f.famId) ? "porta" : (/janela/i.test(cat + " " + f.famId) ? "janela" : "vao");
      out.push({ id: txt(f.id), tipo: tipo, parede: txt(f.host.id), t: num(f.host.t, 0) + num(ab.deslocX, 0), largura: num(ab.largura, 0), peitoril: num(ab.peitoril, 0), altura: num(ab.altura, 2.1) });
    });
    return out;
  }

  /* ---------------------------------------------------------------- QUE PEÇA GRUDA NA PAREDE */
  function pecaDef(nome) { var I = dep("BimInst", "./biminst.js"); return I && I.PECAS ? I.PECAS[nome] : null; }
  function famBaseDe(item, av) { return txt((av && av.famBase) || (item && item.famId)); }
  /* item = { tipo: "peca", peca } | { tipo: "familia", famId, tipoId, inst } → "caixa" (a caixa embutida) | "aparelho" | "quadro" | null (não é de parede) */
  function classeDe(item, av) {
    if (!item) return null;
    if (item.tipo === "peca") return /^caixa_4x/.test(txt(item.peca)) ? "caixa" : null;
    var id = famBaseDe(item, av), mep = av && av.mep && av.mep.peca, inst = txt(av && av.valores && av.valores.Instalacao), cx = av && (av.caixaObstaculo || av.caixa);
    if (inst === "piso" || inst === "solo") return null;
    if (/^ele-caixa-4x/.test(id)) return "caixa";
    if (/^(ra-quadro|ele-quadro)/.test(id) || mep === "quadro") return "quadro";
    if (/^(ra-tomada|ra-interruptor|ele-placa-4x)/.test(id) || mep === "tomada" || mep === "interruptor") return "aparelho";
    if (inst === "parede" && cx && num(cx.y0, 0) > 0.05) return "aparelho";
    return null;
  }
  /* da face da parede até a origem da peça, na direção que sai da parede (negativo = para dentro) */
  function recuo(item, av, classe) {
    if (item.tipo === "peca") { var P = pecaDef(item.peca) || {}; return -num(P.d, 0.05) / 2; }
    var cx = (av && av.caixa) || {}, z0 = num(cx.z0, 0), z1 = num(cx.z1, 0);
    if (classe === "quadro") return txt(av && av.valores && av.valores.Instalacao) === "sobrepor" ? -z0 : -z1;   /* o quadro de embutir fica com a frente na face (js/elecircuitos.js) */
    if (z0 >= -0.002) return -z0 + 0.001;   /* a família toda à frente: as costas na face */
    if (z1 <= 0.002) return -z1;            /* a família toda atrás: a boca na face */
    return 0.005;                           /* caixa atrás e placa na frente: o mesmo 5 mm do lançador */
  }
  /* meia largura e faixa de altura em torno do centro da peça */
  function medidas(item, av) {
    if (item.tipo === "peca") { var P = pecaDef(item.peca) || {}; return { hw: num(P.w, 0.1016) / 2, hh: num(P.hh, 0.0508), centro: null }; }
    var cx = (av && av.caixa) || {};
    return { hw: Math.max(Math.abs(num(cx.x0, -0.05)), Math.abs(num(cx.x1, 0.05))), hh: Math.max(0.03, (num(cx.y1, 0.05) - num(cx.y0, -0.05)) / 2), centro: isFinite(cx.y0) && isFinite(cx.y1) ? (cx.y0 + cx.y1) / 2 : null };
  }
  /* o que já está preso em paredes: { id, classe, x, y (centro), z, hw, hh, nx, nz } */
  function ocupantes(estado, avaliar, excluir) {
    var out = [], I = (estado && estado.instalacoes) || {};
    arr(I.pecas).forEach(function (k) {
      if (!k || !/^caixa_4x/.test(txt(k.peca)) || demolido(k) || (excluir && excluir[txt(k.id)])) return;
      var P = pecaDef(k.peca) || {};
      out.push({ id: txt(k.id), classe: "caixa", x: num(k.x, 0), y: num(k.y, 0), z: num(k.z, 0), hw: num(P.w, 0.1016) / 2, hh: num(P.hh, 0.0508), rotY: num(k.rotY, 0) });
    });
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || f.host || demolido(f) || (excluir && excluir[txt(f.id)])) return;
      var av = avalia(avaliar, f); if (!av) return;
      var item = { tipo: "familia", famId: f.famId }, cl = classeDe(item, av); if (!cl) return;
      var m = medidas(item, av);
      out.push({ id: txt(f.id), classe: cl, x: num(f.x, 0), y: num(f.y, 0) + (m.centro == null ? 0 : m.centro), z: num(f.z, 0), hw: m.hw, hh: m.hh, rotY: num(f.rotY, 0) });
    });
    return out;
  }
  function naFace(W, lado, o) { var t = tDe(W, o.x, o.z) * lado, s = sDe(W, o.x, o.z); return Math.abs(s) <= W.h + 0.02 && t <= W.e + 0.06 && t >= W.e - Math.min(0.12, W.e * 1.9); }

  /* os pedaços de s (ao longo da parede) onde o centro da peça não pode ficar, na face "lado", à altura y */
  function proibidos(ctx, W, lado, y, hw, hh, classe, emY) {
    var out = [], estado = ctx.estado;
    ctx.vaos.forEach(function (v) {
      if (v.parede !== W.id) return;
      var v0 = W.y0 + v.peitoril, v1 = v0 + v.altura; if (!(y + hh > v0 + 0.01 && y - hh < v1 - 0.01)) return;
      var m = Math.max(FOLGA_VAO, hw + 0.02); out.push({ a: v.t - v.largura / 2 - m, b: v.t + v.largura / 2 + m, porque: v.tipo === "porta" ? "porta" : (v.tipo === "janela" ? "janela" : "vão"), id: v.id });
    });
    ctx.ocupantes.forEach(function (o) {
      if (!naFace(W, lado, o) || Math.abs(o.y - y) >= hh + o.hh - 0.005) return;
      /* só a MESMA coisa disputa o lugar (caixa com caixa, aparelho com aparelho): a tomada entra na caixa e a caixa vai atrás da tomada. O par já formado ocupa para os dois */
      var par = ctx.ocupantes.some(function (p) { return p !== o && (p.classe === "caixa") !== (o.classe === "caixa") && Math.abs(p.x - o.x) < 0.07 && Math.abs(p.z - o.z) < 0.07 && Math.abs(p.y - o.y) < 0.08; });
      if ((o.classe === "caixa") !== (classe === "caixa") && !par) return;
      var s = sDe(W, o.x, o.z); out.push({ a: s - hw - o.hw, b: s + hw + o.hw, porque: "caixa", id: o.id });
    });
    /* a outra parede que chega (o canto) e o pilar que aparece na face */
    function corta(cantos, porque, id, recuoT) {
      var ss = cantos.map(function (q) { return sDe(W, q[0], q[1]); }), tt = cantos.map(function (q) { return tDe(W, q[0], q[1]) * lado; });
      var t0 = Math.min.apply(null, tt), t1 = Math.max.apply(null, tt); if (!(recuoT.some(function (t) { return t > t0 + 0.002 && t < t1 - 0.002; }))) return;
      var s0 = Math.min.apply(null, ss), s1 = Math.max.apply(null, ss); if (s1 < -W.h || s0 > W.h) return;
      out.push({ a: s0 - hw, b: s1 + hw, porque: porque, id: id });
    }
    ctx.PW.forEach(function (W2) {
      if (W2 === W || y + hh < W2.y0 + 0.01 || y - hh > W2.y1 - 0.01 || Math.abs(W2.u[0] * W.u[0] + W2.u[1] * W.u[1]) > 0.985) return;
      corta([ptW(W2, -W2.h, -W2.e), ptW(W2, W2.h, -W2.e), ptW(W2, W2.h, W2.e), ptW(W2, -W2.h, W2.e)], "canto", W2.id, [W.e + 0.012]);
    });
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "pilar" || demolido(c)) return;
      var al = num(c.altura, 3), y0 = num(c.cy, al / 2) - al / 2; if (y + hh < y0 || y - hh > y0 + al) return;
      var r = num(c.rotY, 0), cs = Math.cos(r), sn = Math.sin(r), a = num(c.comprimento, 0.2) / 2, b = num(c.espessura, 0.2) / 2;
      corta([[-a, -b], [a, -b], [a, b], [-a, b]].map(function (q) { return [num(c.cx, 0) + q[0] * cs + q[1] * sn, num(c.cz, 0) - q[0] * sn + q[1] * cs]; }), "pilar", txt(c.id), [W.e - 0.015, W.e + 0.012]);
    });
    return out;
  }
  /* o s livre mais perto de s dentro de [-lim, lim] → { s, porque, id } | null quando a face inteira está tomada */
  function livreEm(s, lim, blocos) {
    if (lim < 0) return null;
    var B = blocos.slice().sort(function (x, y) { return x.a - y.a; }), U = [];
    B.forEach(function (b) { var u = U[U.length - 1]; if (u && b.a <= u.b + 1e-6) { if (b.b > u.b) { u.b = b.b; } u.itens.push(b); } else U.push({ a: b.a, b: b.b, itens: [b] }); });
    var s0 = Math.max(-lim, Math.min(lim, s)), u = U.filter(function (x) { return s0 > x.a + 1e-6 && s0 < x.b - 1e-6; })[0];
    if (!u) return { s: s0, porque: null };
    var op = [u.a, u.b].filter(function (v) { return v >= -lim - 1e-6 && v <= lim + 1e-6; }); if (!op.length) return null;
    op.sort(function (x, y) { return Math.abs(x - s0) - Math.abs(y - s0); });
    var dono = u.itens.filter(function (b) { return s0 > b.a && s0 < b.b; })[0] || u.itens[0];
    return { s: op[0], porque: dono.porque, id: dono.id };
  }

  /* o lado da parede quando o cursor está em cima do eixo ou do topo dela: o de dentro do cômodo; se os dois são (ou nenhum), o de quem olha */
  function ladoDentro(AM, W, s, base, camera, t) {
    var a = ambientePonto(AM, W, s, 1, base), b = ambientePonto(AM, W, s, -1, base);
    if (a && !b) return 1; if (b && !a) return -1;
    if (camera && Math.abs(tDe(W, camera.x, camera.z)) > W.e) return tDe(W, camera.x, camera.z) >= 0 ? 1 : -1;
    return t >= 0 ? 1 : -1;
  }
  function ambientePonto(AM, W, s, lado, base) { var q = ptW(W, s, lado * (W.e + 0.20)); return ambienteEm(AM, q[0], q[1], base); }

  /* A POSE NA PAREDE.
     o = { estado, avaliar, item, av (a peça avaliada; só família), p: { x, z } (o ponto no plano), toque: { parede, x, y, z } | null (onde o raio do 3D bateu),
           camera: { x, y, z } | null, altura (m sobre o piso), base (cota do piso ativo), alturaCursor: m sobre o piso (Shift) | null,
           tela: function (x, y, z) → { x, y } | null, cursor: { x, y } (pixels), trocar: { <idParede>: true } (Espaço), excluir: { id: true } }
     → { x, y, z, rotY, parede, lado, s, altura, canto (m até a ponta livre mais perto), cota, motivo (por que saiu de onde o cursor está), aviso, texto } | null (longe de parede) */
  function pose(o) {
    var item = o.item, av = o.av, classe = classeDe(item, av); if (!classe) return null;
    var PW = paredes(o.estado); if (!PW.length) return null;
    var base = num(o.base, 0), h = num(o.altura, 0.30), AM = ambientesDe(o.estado), toque = o.toque || null, W = null, s = 0, lado = 1, p = o.p;
    if (o.alturaCursor != null && isFinite(o.alturaCursor)) h = Math.max(PASSO_ALTURA, Math.round(o.alturaCursor / PASSO_ALTURA) * PASSO_ALTURA);
    if (toque && toque.parede != null) {   /* o raio bateu na parede: é a face que a pessoa está vendo */
      W = paredePorId(PW, toque.parede);
      if (W) { s = sDe(W, toque.x, toque.z); var t = tDe(W, toque.x, toque.z); lado = Math.abs(t) > W.e * 0.6 ? (t >= 0 ? 1 : -1) : ladoDentro(AM, W, s, base, o.camera, t); }
    }
    if (!W) {
      /* o raio bateu em outra coisa junto da parede (uma placa, um móvel encostado): o ponto dele é melhor que o do plano do piso */
      var cands = [];
      if (toque && toque.y > base + 0.05) cands.push({ x: toque.x, z: toque.z, max: 0.15 });
      if (p) cands.push({ x: p.x, z: p.z, max: ALCANCE });
      for (var c = 0; c < cands.length && !W; c++) {
        var q = cands[c], best = null;
        PW.forEach(function (W2) {
          if (base + h < W2.y0 - 0.3 || base + h > W2.y1 + 0.3) return;
          var s2 = sDe(W2, q.x, q.z), t2 = tDe(W2, q.x, q.z), fora = Math.max(0, Math.abs(s2) - W2.h); if (fora > 0.05) return;
          var d = Math.max(0, Math.abs(t2) - W2.e) + fora; if (d > q.max) return;
          if (!best || d < best.d - 1e-6 || (Math.abs(d - best.d) <= 1e-6 && Math.abs(t2) - W2.e < best.folga)) best = { W: W2, s: s2, t: t2, d: d, folga: Math.abs(t2) - W2.e };
        });
        if (best) { W = best.W; s = best.s; lado = Math.abs(best.t) > W.e * 0.5 ? (best.t >= 0 ? 1 : -1) : ladoDentro(AM, W, s, base, o.camera, best.t); }
      }
    }
    if (!W && o.tela && o.cursor) {   /* no 3D, o cursor passa um pouco acima da parede: mede a distância na tela até a linha das faces, na altura da peça */
      var melhor = null;
      PW.forEach(function (W2) {
        if (base + h < W2.y0 || base + h > W2.y1) return;
        [1, -1].forEach(function (sg) {
          if (o.camera && tDe(W2, o.camera.x, o.camera.z) * sg <= W2.e) return;   /* a face de costas para a câmera não puxa */
          var a = ptW(W2, -W2.h, sg * W2.e), b = ptW(W2, W2.h, sg * W2.e), A = o.tela(a[0], base + h, a[1]), B = o.tela(b[0], base + h, b[1]); if (!A || !B) return;
          var dx = B.x - A.x, dy = B.y - A.y, L2 = dx * dx + dy * dy, k = L2 > 0 ? Math.max(0, Math.min(1, ((o.cursor.x - A.x) * dx + (o.cursor.y - A.y) * dy) / L2)) : 0.5;
          var d = Math.sqrt(Math.pow(A.x + dx * k - o.cursor.x, 2) + Math.pow(A.y + dy * k - o.cursor.y, 2));
          if (d <= ALCANCE_TELA && (!melhor || d < melhor.d)) melhor = { d: d, W: W2, lado: sg, s: -W2.h + 2 * W2.h * k };
        });
      });
      if (melhor) { W = melhor.W; lado = melhor.lado; s = melhor.s; }
    }
    if (!W) return null;
    if (o.trocar && o.trocar[W.id]) lado = -lado;   /* Espaço: a outra face */
    var m = medidas(item, av), yPiso = base + h >= W.y0 - 0.01 && base + h <= W.y1 + 0.01 ? base : W.y0;
    if (o.alturaCursor != null) h = Math.min(h, Math.max(PASSO_ALTURA, Math.floor((W.y1 - yPiso - m.hh) / PASSO_ALTURA) * PASSO_ALTURA));
    h = r4(h);
    var yC = item.tipo === "peca" ? yPiso + h : yPiso + (m.centro == null ? h : m.centro - num(av && av.valores && av.valores.Altura_montagem, h) + h);
    var ctx = { estado: o.estado, PW: PW, vaos: vaos(o.estado, o.avaliar), ocupantes: ocupantes(o.estado, o.avaliar, o.excluir) };
    /* a tomada perto da caixa vazia (ou a caixa atrás da tomada sem caixa) encaixa NELA */
    var encaixe = null;
    ctx.ocupantes.forEach(function (oc) {
      if (classe === "quadro" || (oc.classe === "caixa") === (classe === "caixa") || !naFace(W, lado, oc) || Math.abs(oc.y - yC) > 0.10) return;
      var d = Math.abs(sDe(W, oc.x, oc.z) - s); if (d > 0.12) return;
      var ocupada = ctx.ocupantes.some(function (x) { return x !== oc && (x.classe === "caixa") === (classe === "caixa") && Math.abs(x.x - oc.x) < 0.07 && Math.abs(x.z - oc.z) < 0.07 && Math.abs(x.y - oc.y) < 0.08; });
      if (!ocupada && (!encaixe || d < encaixe.d)) encaixe = { d: d, oc: oc };
    });
    var lim = W.h - m.hw, livre;
    if (encaixe) { livre = { s: sDe(W, encaixe.oc.x, encaixe.oc.z), porque: null }; if (o.alturaCursor == null && item.tipo === "peca") { yC = encaixe.oc.y; h = r4(yC - yPiso); } }
    else livre = livreEm(s, lim, proibidos(ctx, W, lado, yC, m.hw, m.hh, classe));
    var aviso = "";
    if (!livre) { livre = { s: Math.max(-Math.max(0, lim), Math.min(Math.max(0, lim), s)), porque: null }; aviso = "Não há lugar livre nesta face na altura de " + br(h) + " m: confira antes de colocar."; }
    s = livre.s;
    var off = recuo(item, av, classe), dir = [W.n[0] * lado, W.n[1] * lado], F = ptW(W, s, lado * W.e);
    if (classe === "quadro" && av && av.caixa && num(av.caixa.z1, 0) - num(av.caixa.z0, 0) > 2 * W.e + 0.005) aviso = "O quadro é mais fundo (" + br(av.caixa.z1 - av.caixa.z0) + " m) que a parede (" + br(2 * W.e) + " m).";
    /* a distância ao canto: até a ponta da face livre (o fim da parede ou a parede que chega) */
    var cantos = [-W.h, W.h];
    proibidos(ctx, W, lado, yC, 0, m.hh, classe).forEach(function (b) { if (b.porque === "canto") cantos.push(b.a, b.b); });
    var esq = Math.max.apply(null, cantos.filter(function (v) { return v <= s + 1e-6; }).concat([-W.h])), dire = Math.min.apply(null, cantos.filter(function (v) { return v >= s - 1e-6; }).concat([W.h]));
    var dc = s - esq <= dire - s ? esq : dire, Q = ptW(W, dc, lado * W.e);
    var R = { x: r4(F[0] + dir[0] * off), y: r4(item.tipo === "peca" ? yPiso + h : yPiso), z: r4(F[1] + dir[1] * off), rotY: r4(Math.atan2(dir[0], dir[1])),
      parede: W.id, lado: lado, s: r4(s), altura: h, alturaPiso: h, classe: classe, encaixe: encaixe ? "caixa" : "parede", noPar: encaixe ? encaixe.oc.id : null,
      canto: r4(Math.abs(s - dc)), cota: Math.abs(s - dc) > 0.02 ? { a: { x: r4(F[0]), z: r4(F[1]) }, b: { x: r4(Q[0]), z: r4(Q[1]) }, d: r4(Math.abs(s - dc)) } : null,
      motivo: livre.porque, aviso: aviso };
    R.texto = (encaixe ? "Na caixa " + encaixe.oc.id : "Na parede") + " · " + br(h) + " m do piso · " + br(R.canto) + " m do canto" +
      (livre.porque ? " (desviou d" + (livre.porque === "pilar" ? "o pilar" : (livre.porque === "canto" ? "o canto" : (livre.porque === "vão" ? "o vão" : "a " + livre.porque))) + ")" : "") + (aviso ? ". " + aviso : "");
    return R;
  }

  /* ---------------------------------------------------------------- AS PONTAS: a caixa, o aparelho (e a caixa atrás dele) e o quadro */
  function pontas(estado, avaliar) {
    var out = [], I = (estado && estado.instalacoes) || {};
    arr(I.pecas).forEach(function (k) {
      if (!k || !/^caixa_(4x|octog)/.test(txt(k.peca)) || (k.sistema && k.sistema !== "eletrica") || demolido(k)) return;
      out.push({ id: txt(k.id), tipo: /octog/.test(k.peca) ? "teto" : "caixa", p: [num(k.x, 0), num(k.y, 0), num(k.z, 0)], rotY: num(k.rotY, 0), fam: [] });
    });
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || f.host || demolido(f)) return;
      var av = avalia(avaliar, f); if (!av) return;
      var item = { tipo: "familia", famId: f.famId }, cl = classeDe(item, av), cx = av.caixa || {}, r = num(f.rotY, 0), dir = [Math.sin(r), Math.cos(r)];
      if (cl === "quadro") {
        var zm = (num(cx.z0, 0) + num(cx.z1, 0)) / 2, y0 = num(f.y, 0) + num(cx.y0, 1.4), y1 = num(f.y, 0) + num(cx.y1, 1.6);
        out.push({ id: txt(f.id), tipo: "quadro", p: [num(f.x, 0) + dir[0] * zm, (y0 + y1) / 2, num(f.z, 0) + dir[1] * zm], topo: y1, rotY: r, largura: num(cx.x1, 0.2) - num(cx.x0, -0.2), altura: y1 - y0, fam: [txt(f.id)] });
        return;
      }
      if (cl !== "aparelho" && !(cl === "caixa")) return;
      var m = medidas(item, av), y = num(f.y, 0) + (m.centro == null ? 0 : m.centro), c = [num(f.x, 0) - dir[0] * (recuo(item, av, cl) + 0.025), y, num(f.z, 0) - dir[1] * (recuo(item, av, cl) + 0.025)];
      var k0 = out.filter(function (q) { return q.tipo === "caixa" && Math.sqrt(Math.pow(q.p[0] - c[0], 2) + Math.pow(q.p[2] - c[2], 2)) <= 0.07 && Math.abs(q.p[1] - c[1]) <= 0.10; })[0];
      if (k0) { k0.fam.push(txt(f.id)); return; }
      out.push({ id: "f:" + txt(f.id), tipo: "caixa", p: [r4(c[0]), r4(c[1]), r4(c[2])], rotY: r, fam: [txt(f.id)], semCaixa: true });
    });
    return out;
  }
  /* a ponta do clique: pelo id (peça ou família) ou a mais perto do ponto (≤ raio em planta; na altura, quando o ponto a traz) */
  function pontaDe(lista, alvo, raio) {
    if (!alvo) return null;
    var id = txt(alvo.famInst || alvo.id);
    if (id) { var porId = lista.filter(function (q) { return q.id === id || q.fam.indexOf(id) >= 0; })[0]; if (porId) return porId; }
    var best = null, R = num(raio, 0.12);
    lista.forEach(function (q) {
      var d = Math.sqrt(Math.pow(q.p[0] - num(alvo.x, 1e9), 2) + Math.pow(q.p[2] - num(alvo.z, 1e9), 2)); if (d > R) return;
      if (alvo.y != null && q.tipo !== "quadro" && Math.abs(q.p[1] - alvo.y) > 0.25) return;
      var sc = d + (alvo.y != null ? Math.abs(q.p[1] - alvo.y) : 0); if (!best || sc < best.sc) best = { sc: sc, q: q };
    });
    return best ? best.q : null;
  }
  /* a parede em que a caixa está embutida (até 6 cm para fora dela) */
  function paredeDaPonta(PW, P) {
    var best = null, dir = [Math.sin(P.rotY), Math.cos(P.rotY)];
    if (P.tipo === "teto") return null;
    PW.forEach(function (W) {
      if (P.p[1] < W.y0 - 0.05 || P.p[1] > W.y1 + 0.05) return;
      var ds = Math.max(0, Math.abs(sDe(W, P.p[0], P.p[2])) - W.h), dt = Math.max(0, Math.abs(tDe(W, P.p[0], P.p[2])) - W.e), d = Math.sqrt(ds * ds + dt * dt); if (d > 0.06) return;
      var de = d + (Math.abs(W.n[0] * dir[0] + W.n[1] * dir[1]) > 0.7 ? 0 : 0.05);   /* no canto, a parede para a qual a caixa olha */
      if (!best || de < best.d) best = { W: W, d: de };
    });
    return best ? best.W : null;
  }

  /* ---------------------------------------------------------------- O QUE JÁ EXISTE E ATRAPALHA */
  function vertical(a, b) { return Math.abs(a[1] - b[1]) > 0.9 * d3(a, b); }
  function contexto(estado, avaliar, fora) {
    var TR = dep("EleTracado", "./eletracado.js"), PW = paredes(estado), V = vaos(estado, avaliar).slice(), TUB = TR.tubosDe(estado), BAR = TR.barreiras(estado);
    PW.forEach(function (W) {
      BAR.forEach(function (b) {
        if (b.tipo !== "pilar" || !b.o) return;
        var o = b.o, cs = Math.cos(o.r), sn = Math.sin(o.r), C = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (s) { var a = s[0] * o.h[0], c = s[1] * o.h[2]; return [o.c.x + a * cs + c * sn, o.c.z - a * sn + c * cs]; });
        var ss = C.map(function (q) { return sDe(W, q[0], q[1]); }), tt = C.map(function (q) { return tDe(W, q[0], q[1]); }), s0 = Math.min.apply(null, ss), s1 = Math.max.apply(null, ss);
        if (Math.max.apply(null, tt) < -W.e + 0.01 || Math.min.apply(null, tt) > W.e - 0.01 || s1 < -W.h || s0 > W.h || b.y1 < W.y0 + 0.05 || b.y0 > W.y1 - 0.05) return;
        V.push({ id: b.id, tipo: "pilar", parede: W.id, t: (s0 + s1) / 2, largura: s1 - s0, peitoril: b.y0 - W.y0, altura: b.y1 - b.y0 });
      });
      TUB.forEach(function (T) {
        if (!vertical(T.a, T.b) || Math.abs(tDe(W, T.a[0], T.a[2])) > W.e || Math.abs(sDe(W, T.a[0], T.a[2])) > W.h) return;
        V.push({ id: T.id, tipo: "tubo", parede: W.id, t: sDe(W, T.a[0], T.a[2]), largura: Math.max(0.005, 2 * T.r), peitoril: Math.min(T.a[1], T.b[1]) - W.y0, altura: Math.abs(T.a[1] - T.b[1]) });
      });
    });
    function vaoCruza(W, s, ya, yb, folga) {
      var lo = Math.min(ya, yb), hi = Math.max(ya, yb), f = folga == null ? 0.05 : folga, id = txt(W.w.id);
      return V.filter(function (v) { if (v.parede !== id) return false; var v0 = W.y0 + num(v.peitoril, 0); return Math.abs(s - num(v.t, 0)) < num(v.largura, 0) / 2 + f && hi > v0 + 0.01 && lo < v0 + num(v.altura, 0) - 0.01; })[0] || null;
    }
    var porId = {}; arr(estado && estado.caixas).forEach(function (c) { if (c && c.tipo === "parede") porId[txt(c.id)] = c; });
    var ex = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2 && !(fora && fora[txt(t.id)]); });
    var lista = pontas(estado, avaliar), Q = lista.filter(function (q) { return q.tipo === "quadro"; })[0] || null;
    return {
      PW: PW, lista: lista, barreiras: BAR,
      X: { PW: PW, caixaDe: function (id) { return porId[txt(id)] || null; }, vaoCruza: vaoCruza, tubos: TUB,
        caixas: lista.filter(function (q) { return q.tipo !== "quadro"; }).map(function (q) { return { id: q.id, p: q.p }; }),
        quadro: Q ? { p: Q.p, u: [Math.cos(Q.rotY), -Math.sin(Q.rotY)], largura: Q.largura, altura: Q.altura } : null,
        rasgos: ex.filter(function (t) { return t.aplicacao === "parede" && Math.abs(t.p1.x - t.p2.x) + Math.abs(t.p1.z - t.p2.z) > 0.05; }).map(function (t) { return { p: pt(t.p1), q: pt(t.p2) }; }),
        postos: ex.map(function (t) { return [pt(t.p1), pt(t.p2)]; }) }
    };
  }

  /* ---------------------------------------------------------------- PELA PAREDE → { ok, P, ap } | { ok: false, tipo, motivo } */
  function rotaParede(C, A, B) {
    var EP = dep("EleParede", "./eleparede.js");
    if (A.tipo === "quadro" || B.tipo === "quadro") return { ok: false, tipo: "quadro", motivo: "o eletroduto do quadro sai por cima dele" };
    if (A.tipo === "teto" || B.tipo === "teto") return { ok: false, tipo: "teto", motivo: "a caixa do teto não está em parede" };
    var WA = paredeDaPonta(C.PW, A), WB = paredeDaPonta(C.PW, B);
    if (!WA || !WB) return { ok: false, tipo: "sem parede", motivo: "a caixa " + (!WA ? A.id : B.id).replace(/^f:/, "") + " não está em parede" };
    var r = EP.corrida(C.X, { id: A.id, p: A.p, W: WA }, { id: B.id, p: B.p, W: WB });
    if (r.motivo) return { ok: false, tipo: r.tipo, motivo: r.motivo };
    return { ok: true, P: r.P, ap: r.P.slice(1).map(function () { return "parede"; }), semRasgo: r.semRasgo };
  }

  /* ---------------------------------------------------------------- POR CIMA */
  /* a subida de uma ponta até o teto, DENTRO da parede dela; no prumo de um vão, pilar ou tubo, sai pelo lado até passar dele
     → { P: [da caixa até o alto], x, z, semTeto } | { motivo } */
  function sobe(C, TT, AM, P, piso) {
    var W = P.tipo === "teto" ? null : paredeDaPonta(C.PW, P), EP = dep("EleParede", "./eleparede.js");
    var x = P.p[0], z = P.p[2], y0 = P.tipo === "quadro" ? P.topo : (P.tipo === "teto" ? P.p[1] : P.p[1] + 0.026), ini = [[x, y0, z]];
    function tetoEm(px, pz) {
      var m = TT.corre(px, pz, piso); if (m != null) return m;
      var am = ambienteEm(AM, px, pz, piso), S = am ? TT.dominante({ id: am.id, pts: am.P }, piso) : null, e = S ? TT.estende(S, px, pz) : null;
      return e ? TT.yTubo(e, px, pz) : null;
    }
    if (P.tipo === "teto") return { P: [], x: x, z: z, y: y0, topo: [x, y0, z] };
    if (P.tipo === "quadro" && W) { var tq = Math.max(-W.e + 0.02, Math.min(W.e - 0.02, tDe(W, x, z))), q = ptW(W, sDe(W, x, z), tq); ini = [[q[0], y0, q[1]]]; x = q[0]; z = q[1]; }
    var yT = tetoEm(x, z), semTeto = false;
    if (yT == null && W) { var lado = P.rotY != null && (Math.sin(P.rotY) * W.n[0] + Math.cos(P.rotY) * W.n[1]) < 0 ? -1 : 1, pd = ptW(W, sDe(W, x, z), lado * (W.e + 0.25)); yT = tetoEm(pd[0], pd[1]); }
    if (yT == null) { yT = W ? W.y1 : piso + 2.6; semTeto = true; }
    if (W) {
      var s = sDe(W, x, z), v = C.X.vaoCruza(W, s, y0, yT, 0.02);
      if (v) {
        var cl = C.X.caixaDe(W.id);
        if (EP.estrutural(cl)) return { motivo: "no prumo da caixa há " + nomeVao(v) + " e a parede é estrutural (não se corta na horizontal)" };
        var t = tDe(W, x, z), ops = [v.t - v.largura / 2 - FOLGA_VAO, v.t + v.largura / 2 + FOLGA_VAO].filter(function (sj) { return Math.abs(sj) <= W.h - 0.03 && !C.X.vaoCruza(W, sj, y0, yT, 0.02) && !C.X.vaoCruza(W, (s + sj) / 2, P.p[1] - 0.005, P.p[1] + 0.005, -0.05); }).sort(function (a, b) { return Math.abs(a - s) - Math.abs(b - s); });
        if (!ops.length) return { motivo: nomeVao(v) + " está no prumo da caixa e não há parede ao lado para subir" };
        var sj = ops[0], J = ptW(W, sj, t), sg = sj > s ? 1 : -1;
        ini = [[x + W.u[0] * sg * 0.04, P.p[1], z + W.u[1] * sg * 0.04], [J[0], P.p[1], J[1]]]; x = J[0]; z = J[1];
      }
    }
    return { P: ini, x: x, z: z, y: yT, semTeto: semTeto };
  }
  function nomeVao(v) { return v.tipo === "pilar" ? "o pilar " + v.id : (v.tipo === "tubo" ? "o tubo " + v.id : (v.tipo === "janela" ? "a janela " : (v.tipo === "porta" ? "a porta " : "o vão ")) + v.id); }
  function rotaTeto(C, estado, A, B) {
    var TR = dep("EleTracado", "./eletracado.js"), TT = TR.tetos(estado), AM = ambientesDe(estado);
    var piso = pisoEm(C, A, B), a = sobe(C, TT, AM, A, piso), b = sobe(C, TT, AM, B, piso);
    if (a.motivo || b.motivo) return { ok: false, tipo: "vão", motivo: a.motivo || b.motivo };
    function naParede(px, pz) { return C.PW.some(function (W) { return Math.abs(sDe(W, px, pz)) <= W.h && Math.abs(tDe(W, px, pz)) <= W.e; }); }
    function teto(px, pz) { var am = ambienteEm(AM, px, pz, piso), S = am ? TT.dominante({ id: am.id, pts: am.P }, piso) : null, e = S ? TT.estende(S, px, pz) : null; if (e) return { id: e.id, S: e }; return { id: am ? am.id : "sem", y: Math.min(a.y, b.y) }; }
    var D = TT.drapear([[a.x, a.z], [b.x, b.z]], piso, Math.max(a.y, b.y), { fallback: teto, neutro: naParede });
    var H = D.P.slice(), apH = D.sup.map(function (S) { return S === "degrau" ? "parede" : (S && S.tipo === "laje" ? "laje" : (S && S.tipo && S.tipo !== "ambiente" ? "forro" : (temForro(estado, piso) ? "forro" : "laje"))); });
    if (H.length < 2) H = [[a.x, Math.max(a.y, b.y), a.z], [b.x, Math.max(a.y, b.y), b.z]], apH = ["laje"];
    var P = [], ap = [];
    function poe(q, apl) { var u = P[P.length - 1]; if (u && d3(u, q) < 0.005) return; if (u) ap.push(apl); P.push(q.slice()); }
    a.P.forEach(function (q) { poe(q, "parede"); });
    H.forEach(function (q, i) { poe(q, i ? apH[i - 1] : "parede"); });
    b.P.slice().reverse().forEach(function (q) { poe(q, "parede"); });
    var avisos = [];
    if (D.semTeto || a.semTeto || b.semTeto) avisos.push("sem forro, laje nem telhado no modelo ali: o eletroduto foi a " + br(Math.max(a.y, b.y) - piso) + " m do piso; modele o teto para ele acompanhar");
    TR.batidas(H, C.barreiras).forEach(function (x) { avisos.push("cruza " + (x.tipo === "pilar" ? "o pilar " : (x.tipo === "abertura" ? "a abertura " : "")) + x.id + " no teto: confira"); });
    return { ok: true, P: P, ap: ap, avisos: avisos };
  }
  function temForro(estado, piso) { return arr(estado && estado.forros).some(function (f) { return f && !demolido(f) && num(f.cota, 0) > piso + 1.5 && num(f.cota, 0) < piso + 5; }); }
  function pisoEm(C, A, B) {
    var ys = [A, B].map(function (P) { var W = paredeDaPonta(C.PW, P); return W ? W.y0 : null; }).filter(function (v) { return v != null; });
    return ys.length ? Math.min.apply(null, ys) : Math.min(A.p[1], B.p[1]) - 2.6;
  }

  /* ---------------------------------------------------------------- O PLANO DE UM ELETRODUTO ENTRE DUAS PONTAS
     o = { estado, avaliar, de (ponta), para (ponta), caminho: "parede"|"teto", dn, material, fora: { trechoId: true } (os que vão sair), ids: [ids a reaproveitar], prefixo }
     → { ok, ops (as caixas que faltavam + os trechos), trechos: [ids], pontos, comprimento, curvas, avisos } | { ok: false, tipo, motivo, porCima (dá por cima?) } */
  function plano(o) {
    var TR = dep("EleTracado", "./eletracado.js"), C = contexto(o.estado, o.avaliar, o.fora), A = o.de, B = o.para;
    if (!A || !B) return { ok: false, tipo: "ponta", motivo: "clique numa caixa, tomada ou interruptor nas duas pontas" };
    if (A.id === B.id) return { ok: false, tipo: "ponta", motivo: "as duas pontas são a mesma caixa" };
    var r = o.caminho === "parede" ? rotaParede(C, A, B) : rotaTeto(C, o.estado, A, B);
    if (!r.ok) return { ok: false, tipo: r.tipo, motivo: r.motivo, porCima: o.caminho === "parede" && rotaTeto(C, o.estado, A, B).ok };
    var ops = [], ids = [], reusa = arr(o.ids).slice(), seq = 0, carimbo = txt(o.prefixo || ("elm-" + Date.now().toString(36))), L = 0;
    [A, B].forEach(function (P, i) {
      if (!P.semCaixa) return;   /* a tomada posta sem caixa ganha a 4×2 atrás dela, como o lançador faz */
      ops.push({ op: "peca", id: carimbo + "-cx" + i, peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: r4(P.p[0]), y: r4(P.p[1]), z: r4(P.p[2]), rotY: r4(P.rotY), alturaPiso: r4(P.p[1] - pisoEm(C, P, P)) });
    });
    for (var i = 1; i < r.P.length; i++) {
      if (d3(r.P[i - 1], r.P[i]) < 0.005) continue;
      var apl = r.ap[i - 1], id = reusa.length ? reusa.shift() : carimbo + "-" + (++seq);
      var mat = o.material && !/corrugado/.test(o.material) ? o.material : (apl === "laje" || apl === "piso" ? "elet_corrugado_ref" : "elet_corrugado");
      ops.push({ op: "trecho", id: id, sistema: "eletrica", material: mat, dn: num(o.dn, 20), p1: obj(r.P[i - 1]), p2: obj(r.P[i]), aplicacao: apl, curvaDN: TR.curvaDN() });
      ids.push(id); L += d3(r.P[i - 1], r.P[i]);
    }
    return { ok: true, ops: ops, trechos: ids, sobram: reusa, pontos: r.P, ap: r.ap, comprimento: r4(L), curvas: Math.max(0, r.P.length - 2), avisos: r.avisos || [] };
  }

  /* ---------------------------------------------------------------- A CAIXA QUE ENTRA NO CLIQUE
     tomada, interruptor ou arandela postos à mão NUMA parede: a 4×2 embutida atrás, para entrar no MESMO lote (um Ctrl+Z tira as duas). O lugar é o que
     pontas() espera: o eletroduto criado depois reconhece a caixa e não põe outra. → a op "peca", ou null (fora de parede, ou já há caixa ali)
     o = { estado, avaliar, op (a op "familia"), ops (as que já vão no mesmo lote: a ligação de iluminação traz as caixas dela) } */
  /* onde fica a caixa de uma peça de parede (tomada, interruptor, arandela): atrás da face, na altura do centro da placa. null = a peça não leva caixa */
  function caixaDaPeca(avaliar, f) {
    var av = avalia(avaliar, f); if (!av) return null;
    var item = { tipo: "familia", famId: f.famId }; if (classeDe(item, av) !== "aparelho") return null;
    var m = medidas(item, av), r = num(f.rotY, 0), k = recuo(item, av, "aparelho") + 0.025;
    return { x: num(f.x, 0) - Math.sin(r) * k, y: num(f.y, 0) + (m.centro == null ? 0 : m.centro), z: num(f.z, 0) - Math.cos(r) * k, rotY: r };
  }
  function naCaixa(q, c) { return /^caixa_4x/.test(txt(q && q.peca)) && !demolido(q) && Math.sqrt(Math.pow(num(q.x, 0) - c.x, 2) + Math.pow(num(q.z, 0) - c.z, 2)) <= 0.07 && Math.abs(num(q.y, 0) - c.y) <= 0.10; }

  function embutir(o) {
    var f = o.op; if (!f || f.host) return null;
    var cx = caixaDaPeca(o.avaliar, f); if (!cx) return null;
    var c = [cx.x, cx.y, cx.z], r = cx.rotY, d = [Math.sin(r), Math.cos(r)], PW = paredes(o.estado);
    var W = PW.filter(function (w) { return c[1] > w.y0 && c[1] < w.y1 && Math.abs(sDe(w, c[0], c[2])) <= w.h && Math.abs(tDe(w, c[0], c[2])) <= w.e + 0.005 && Math.abs(w.n[0] * d[0] + w.n[1] * d[1]) > 0.9; })[0];
    if (!W) return null;
    var ja = arr(o.estado.instalacoes && o.estado.instalacoes.pecas).concat(arr(o.ops).filter(function (q) { return q && q.op === "peca"; })).some(function (q) { return naCaixa(q, cx); });
    if (ja) return null;
    return { op: "peca", id: txt(f.id) + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: r4(c[0]), y: r4(c[1]), z: r4(c[2]), rotY: r4(r), alturaPiso: r4(c[1] - W.y0) };
  }

  /* ---------------------------------------------------------------- A CAIXA ACOMPANHA A PEÇA (30/12/2026)
     Como a caixa entra junto no clique, ela anda, gira, espelha, se copia e sai junto com a peça, no MESMO lote (um Ctrl+Z). Vale no ponto ÚNICO
     das ops do editor (editOp, js/bim.js), depois do desenho de cada ferramenta: a op que já mexe na caixa (o arraste da rede) fica como está.
     ⚠ A caixa só é "da peça" quando nasceu dela (id "<peça>-cx", ou de uma peça que já não existe) e está no lugar dela. Caixa posta antes à mão,
     ou que serve outra peça que fica ali, NÃO sai do lugar. */
  var ID_CX = /^(.*)-cx\d*$/;
  function serveOutra(estado, avaliar, caixa, fora) {
    return arr(estado && estado.familias).some(function (g) {
      if (!g || g.host || (fora && fora[txt(g.id)]) || Math.abs(num(g.x, 0) - num(caixa.x, 0)) > 0.3 || Math.abs(num(g.z, 0) - num(caixa.z, 0)) > 0.3) return false;
      var e = caixaDaPeca(avaliar, g); return !!e && naCaixa(caixa, e);
    });
  }
  function folhas(op, L) { L = L || []; if (op && op.op === "lote") arr(op.ops).forEach(function (q) { folhas(q, L); }); else if (op) L.push(op); return L; }
  function temEletroduto(estado, p) {
    return arr(estado && estado.instalacoes && estado.instalacoes.trechos).some(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2 && (d3(pt(t.p1), pt(p)) <= 0.12 || d3(pt(t.p2), pt(p)) <= 0.12); });
  }
  /* o = { estado (antes), ops (as já gravadas), op (a nova), avaliar } → { op, avisos } ou null (nada a acompanhar) */
  function acompanhar(o) {
    var BE = dep("BimEdit", "./bimedit.js"), est0 = o && o.estado; if (!BE || !est0 || !o.op) return null;
    var mex = {}, copias = [];
    folhas(o.op).forEach(function (q) {
      if (q.id != null) mex[txt(q.id)] = 1;
      arr(q.ids).forEach(function (i) { mex[txt(i)] = 1; });
      var mapas = q.op === "matriz" ? arr(q.novos) : (q.op === "transformar" && q.copia && q.novos ? [q.novos] : []);
      mapas.forEach(function (m) { Object.keys(m || {}).forEach(function (k) { copias.push([txt(k), txt(m[k])]); }); });
    });
    if (!Object.keys(mex).length) return null;
    var fam0 = {}; arr(est0.familias).forEach(function (f) { if (f) fam0[txt(f.id)] = f; });
    var pecas0 = arr(est0.instalacoes && est0.instalacoes.pecas), tinha = {}, deCopia = [];
    Object.keys(mex).forEach(function (id) {
      var f = fam0[id]; if (!f || f.host) return;
      var e = caixaDaPeca(o.avaliar, f); if (!e) return;
      var ali = pecas0.filter(function (q) { return naCaixa(q, e); });
      if (ali.length) tinha[id] = { f: f, e: e, ali: ali, dela: ali.filter(function (q) { var m = ID_CX.exec(txt(q.id)); return !!m && (m[1] === id || (/^f\d+$/.test(m[1]) && !fam0[m[1]])); }) };
    });
    copias.forEach(function (c) { var f = fam0[c[0]], e = f && !f.host ? caixaDaPeca(o.avaliar, f) : null; if (!e) return; var q = pecas0.filter(function (k) { return naCaixa(k, e); })[0]; if (q) deCopia.push({ novo: c[1], e: e, caixa: q }); });
    if (!Object.keys(tinha).length && !deCopia.length) return null;
    var depois; try { depois = BE.aplicar(JSON.parse(JSON.stringify(arr(o.ops).concat([o.op])))); } catch (x) { return null; }
    var fam1 = {}; arr(depois.familias).forEach(function (f) { if (f) fam1[txt(f.id)] = f; });
    var extra = [], avisos = [], feitas = {};
    function avisar(t) { if (avisos.indexOf(t) < 0) avisos.push(t); }
    Object.keys(tinha).forEach(function (id) {
      var r = tinha[id], f1 = fam1[id], e1 = f1 ? caixaDaPeca(o.avaliar, f1) : null;
      if (f1 && (!e1 || (Math.abs(num(f1.x, 0) - num(r.f.x, 0)) < 1e-4 && Math.abs(num(f1.z, 0) - num(r.f.z, 0)) < 1e-4 && Math.abs(e1.y - r.e.y) < 1e-4 && Math.abs(Math.sin((e1.rotY - r.e.rotY) / 2)) < 1e-4))) return;
      var soDela = r.dela.filter(function (b) { return !mex[txt(b.id)] && !feitas[txt(b.id)]; });
      if (f1 && !r.dela.length && !r.ali.some(function (b) { return mex[txt(b.id)]; })) avisar("A caixa ficou na parede: ela já existia ou é de outra peça.");
      soDela.forEach(function (b) {
        var dona = {}; dona[id] = 1;
        if (serveOutra(depois, o.avaliar, b, dona)) { if (f1) avisar("A caixa ficou na parede: ela serve outra peça."); return; }
        feitas[txt(b.id)] = 1;
        if (!f1) { extra.push({ op: "apagar", id: b.id }); if (temEletroduto(depois, b)) avisar("A caixa saiu junto: confira o eletroduto que chegava nela."); return; }
        var dr = e1.rotY - r.e.rotY, co = Math.cos(dr), si = Math.sin(dr), ox = num(b.x, 0) - r.e.x, oz = num(b.z, 0) - r.e.z, q = JSON.parse(JSON.stringify(b));
        q.op = "peca"; q.x = r4(e1.x + ox * co + oz * si); q.z = r4(e1.z - ox * si + oz * co); q.y = r4(e1.y + num(b.y, 0) - r.e.y); q.rotY = r4(num(b.rotY, 0) + dr);
        if (b.alturaPiso != null) q.alturaPiso = r4(num(b.alturaPiso, 0) + (e1.y - r.e.y));
        if (f1.nivelId && f1.nivelId !== r.f.nivelId) q.nivelId = f1.nivelId;
        extra.push(q);
        if (temEletroduto(depois, b) && !temEletroduto(depois, q)) avisar("O eletroduto ligado na caixa ficou no lugar antigo: confira (arrastar a peça leva o eletroduto).");
      });
    });
    var usados = {}; arr(depois.instalacoes && depois.instalacoes.pecas).forEach(function (q) { usados[txt(q.id)] = 1; });
    deCopia.forEach(function (c) {
      var f1 = fam1[c.novo], e1 = f1 && !f1.host ? caixaDaPeca(o.avaliar, f1) : null; if (!e1) return;
      if (arr(depois.instalacoes && depois.instalacoes.pecas).concat(extra.filter(function (q) { return q.op === "peca"; })).some(function (q) { return naCaixa(q, e1); })) return;
      var q = JSON.parse(JSON.stringify(c.caixa)), id = c.novo + "-cx", n = 1; while (usados[id]) id = c.novo + "-cx" + (++n); usados[id] = 1;
      delete q.nivelId; delete q.fixo; if (f1.nivelId) q.nivelId = f1.nivelId;
      q.op = "peca"; q.id = id; q.x = r4(e1.x); q.y = r4(e1.y + num(c.caixa.y, 0) - c.e.y); q.z = r4(e1.z); q.rotY = r4(e1.rotY);
      if (c.caixa.alturaPiso != null) q.alturaPiso = r4(num(c.caixa.alturaPiso, 0) + (e1.y - c.e.y));
      extra.push(q);
    });
    if (!extra.length) return avisos.length ? { op: o.op, avisos: avisos } : null;
    var novo = {};
    if (o.op.op === "lote") { Object.keys(o.op).forEach(function (k) { novo[k] = o.op[k]; }); novo.ops = arr(o.op.ops).concat(extra); }
    else { novo = { op: "lote", id: "cxa-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), origem: "ele-manual", ops: [o.op].concat(extra) }; if (o.op.vistaMuda) novo.vistaMuda = o.op.vistaMuda; if (o.op.nivelMover) novo.nivelMover = o.op.nivelMover; }
    var san = BE.sanear([novo])[0];
    return san ? { op: san, avisos: avisos } : null;
  }

  /* ---------------------------------------------------------------- O CAMINHO DE UM ELETRODUTO PRONTO
     → { ok, de, para (pontas), trechos (do caminho), tirar (os que só este caminho usa), ficam (tronco), caixas (de passagem que ficam sobrando), onde, avisos } | { ok: false, motivo } */
  function caminhoDe(estado, avaliar, trechoId) {
    var TR = dep("EleTracado", "./eletracado.js"), tid = txt(trechoId), I = (estado && estado.instalacoes) || {};
    var T = arr(I.trechos).filter(function (t) { return t && txt(t.id) === tid && t.sistema === "eletrica"; })[0];
    if (!T) return { ok: false, motivo: "selecione um eletroduto" };
    var lista = pontas(estado, avaliar), Q = lista.filter(function (q) { return q.tipo === "quadro"; });
    /* o quadro de cada vez (o grafo conhece um): o caminho que termina num quadro só aparece com o dele */
    var R = null;
    (Q.length ? Q : [null]).forEach(function (q) {
      if (R && R.ok) return;
      var G = TR.grafo(estado, q ? { id: q.id, p: q.p, raio: 0.5, u: [Math.cos(q.rotY), -Math.sin(q.rotY)], dir: [Math.sin(q.rotY), Math.cos(q.rotY)], largura: q.largura, altura: q.altura } : null, []);
      var C = TR.caminhos({ estado: estado, analise: { ok: true, grafo: G, pontos: [], eletrodutos: {} } });
      var meus = C.caminhos.filter(function (c) { return c.trechos.indexOf(tid) >= 0; });
      var inteiros = meus.filter(function (c) { return pontaDoNo(c.de) && pontaDoNo(c.para) && pontaDoNo(c.de) !== pontaDoNo(c.para); });
      if (!inteiros.length) { R = R || { ok: false, motivo: "este eletroduto não vai de uma caixa a outra (tem ponta solta ou deriva de outro eletroduto)" }; return; }
      if (inteiros.length > 1) { R = { ok: false, motivo: "este trecho é tronco de " + inteiros.length + " caminhos: selecione um trecho que seja de um caminho só" }; return; }
      var meu = inteiros[0], outros = {}; C.caminhos.forEach(function (c) { if (c !== meu) c.trechos.forEach(function (t) { outros[t] = 1; }); });
      var ficam = meu.trechos.filter(function (t) { return outros[t]; }), tirar = meu.trechos.filter(function (t) { return !outros[t]; });
      var de = pontaDoNo(meu.de), para = pontaDoNo(meu.para), porId = {}; arr(I.trechos).forEach(function (t) { porId[txt(t.id)] = t; });
      /* o que DERIVA do meio de um trecho (a ponta de outro eletroduto em cima dele, longe das duas caixas): tirar o trecho deixaria o outro no ar */
      tirar = tirar.filter(function (tt) {
        var a = pt(porId[tt].p1), b = pt(porId[tt].p2);
        var deriva = arr(I.trechos).some(function (u) {
          if (!u || u.sistema !== "eletrica" || meu.trechos.indexOf(txt(u.id)) >= 0 || !u.p1 || !u.p2) return false;
          return [pt(u.p1), pt(u.p2)].some(function (p) { return distSeg(p, a, b) <= 0.03 && d3(p, a) > 0.03 && d3(p, b) > 0.03; });
        });
        if (deriva) ficam.push(tt); return !deriva;
      });
      if (!tirar.length) { R = { ok: false, motivo: "este caminho é todo compartilhado com outros eletrodutos: mude os ramais primeiro" }; return; }
      var passa = arr(meu.passagem).map(function (k) { return k.id; }).filter(function (k) { return /^elecp-/.test(k); });
      var sobra = passa.filter(function (k) {
        var c = arr(I.pecas).filter(function (x) { return x && txt(x.id) === k; })[0]; if (!c) return false;
        return !arr(I.trechos).some(function (u) { return u && u.sistema === "eletrica" && u.p1 && u.p2 && tirar.indexOf(txt(u.id)) < 0 && [pt(u.p1), pt(u.p2)].some(function (p) { return d3(p, pt(c)) <= 0.12; }); });
      });
      R = { ok: true, de: de, para: para, trechos: meu.trechos.slice(), tirar: tirar, ficam: ficam, caixas: sobra, onde: meu.onde === "teto" ? "teto" : (meu.onde === "parede" ? "parede" : meu.onde), dn: meu.dn,
        avisos: ficam.length ? ["o trecho " + ficam.join(", ") + " também serve a outro caminho e ficou"] : [] };
    });
    return R;
    function pontaDoNo(n) { if (!n || n.tipo === "solta" || n.tipo === "derivacao" || n.id == null) return null; return lista.filter(function (q) { return q.id === txt(n.id); })[0] || null; }
  }
  function distSeg(p, a, b) { var e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], k = l2 > 0 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * e[0] + (p[1] - a[1]) * e[1] + (p[2] - a[2]) * e[2]) / l2)) : 0; return d3(p, [a[0] + e[0] * k, a[1] + e[1] * k, a[2] + e[2] * k]); }

  /* ---------------------------------------------------------------- TROCAR O CAMINHO (um lote só = um Ctrl+Z) */
  function refazer(o) {
    var info = caminhoDe(o.estado, o.avaliar, o.trecho); if (!info.ok) return info;
    var I = o.estado.instalacoes, porId = {}; arr(I.trechos).forEach(function (t) { porId[txt(t.id)] = t; });
    var fora = {}, dn = 0, material = null; info.tirar.forEach(function (t) { fora[t] = 1; var x = porId[t]; dn = Math.max(dn, num(x.dn, 0)); if (!/corrugado/.test(txt(x.material))) material = x.material; });
    /* o eletroduto de uma ligação de iluminação é dela pelo PREFIXO do id (js/eletilum.js religar): o trecho novo leva o mesmo prefixo, senão religar o ambiente deixaria o eletroduto em dobro */
    var dona = arr(I.ligacoes).filter(function (rg) { return rg && info.tirar.some(function (t) { return t.indexOf(txt(rg.id) + "-") === 0; }); })[0];
    var prefixo = txt(o.prefixo || ("elm-" + Date.now().toString(36))); if (dona) prefixo = txt(dona.id) + "-" + prefixo;
    var P = plano({ estado: o.estado, avaliar: o.avaliar, de: info.de, para: info.para, caminho: o.caminho, dn: dn || 20, material: material, fora: fora, ids: info.tirar, prefixo: prefixo });
    if (!P.ok) return P;
    /* a op "trecho" SUBSTITUI o objeto: o que a pessoa escreveu no eletroduto (cabo, comentário, nome, fase, pavimento) passa para o caminho novo */
    var ficha = {}; [txt(o.trecho)].concat(info.tirar).forEach(function (t) { var x = porId[t]; if (x && fora[t]) GUARDA.forEach(function (k) { if (ficha[k] === undefined && x[k] !== undefined && x[k] !== null && x[k] !== "") ficha[k] = x[k]; }); });
    P.ops.forEach(function (op) { if (op.op === "trecho") Object.keys(ficha).forEach(function (k) { op[k] = ficha[k]; }); });
    var ops = P.ops.slice(), sai = {}; P.sobram.forEach(function (id) { sai[id] = 1; });
    levarRastro(o.estado, info, P, sai, ops);   /* antes de apagar: o nome do sistema só se limpa com o trecho vivo */
    P.sobram.forEach(function (id) { ops.push({ op: "apagar", id: id }); });
    info.caixas.forEach(function (id) { ops.push({ op: "apagar", id: id }); });
    /* os circuitos gravados no quadro passam para os trechos novos (quem reaproveitou o id já os tem; os demais entram aqui) */
    arr(o.estado.familias).forEach(function (f) {
      var js = f && f.inst && f.inst.Projeto_eletrico; if (!js) return;
      var proj = null; try { proj = JSON.parse(js); } catch (e) { return; }
      var E = proj && proj.eletrodutos; if (!E) return;
      var uniao = [], achou = false; info.tirar.forEach(function (t) { if (E[t]) { achou = true; E[t].forEach(function (c) { if (uniao.indexOf(c) < 0) uniao.push(c); }); } });
      if (!achou) return;
      uniao.sort();
      P.sobram.forEach(function (t) { delete E[t]; }); P.trechos.forEach(function (t) { E[t] = uniao.slice(); });
      ops.push({ op: "instancia", id: txt(f.id), inst: { Projeto_eletrico: JSON.stringify(proj) } });
    });
    var presas = [].concat(arr(o.estado.cotas), arr(o.estado.cotas3d)).filter(function (c) { return c && arr(c.refs).some(function (r) { return r && fora[txt(r.el)]; }); }).length;
    var avisos = info.avisos.concat(P.avisos);
    if (presas) avisos.push(presas + (presas > 1 ? " cotas estavam presas" : " cota estava presa") + " no caminho antigo: confira");   /* cota não se muda sozinha: a medida seria outra */
    return { ok: true, ops: ops, trechos: P.trechos, pontos: P.pontos, comprimento: P.comprimento, curvas: P.curvas, de: info.de.id, para: info.para.id, tirados: info.tirar, ficam: info.ficam, avisos: avisos };
  }
  var GUARDA = ["cabo", "comentarios", "nome", "faseCriada", "faseDemolida", "nivelId"];
  /* tudo o que é guardado PELO ID do trecho acompanha a troca de caminho: a fiação da ligação de iluminação (é dela que saem os metros de cabo e o "3#1,5" da planta),
     o nome do sistema, o nome da prumada e o identificador na planta. Os circuitos do quadro vão logo abaixo, em refazer. */
  function levarRastro(estado, info, P, sai, ops) {
    var I = estado.instalacoes || {}, tirar = {}; info.tirar.forEach(function (t) { tirar[t] = 1; });
    arr(I.ligacoes).forEach(function (rg) {
      var F = rg && rg.fiacao; if (!F) return;
      var cont = {}, tem = false;
      info.tirar.forEach(function (t) {
        if (!F[t]) return; tem = true; var aqui = {};
        txt(F[t].c).split(" ").forEach(function (k) { if (k) aqui[k] = (aqui[k] || 0) + 1; });
        Object.keys(aqui).forEach(function (k) { cont[k] = Math.max(cont[k] || 0, aqui[k]); });
      });
      if (!tem) return;
      var c = []; Object.keys(cont).forEach(function (k) { for (var i = 0; i < cont[k]; i++) c.push(k); });
      var novo = { op: "ligEletrica" }; Object.keys(rg).forEach(function (k) { if (k !== "op") novo[k] = rg[k]; });
      novo.fiacao = {}; Object.keys(F).forEach(function (t) { if (!tirar[t]) novo.fiacao[t] = F[t]; });
      P.trechos.forEach(function (t) { novo.fiacao[t] = { n: c.length, c: c.join(" ") }; });
      ops.push(novo);
    });
    var nomes = I.nomesSistema || {}, nome = "";
    info.tirar.forEach(function (t) { if (!nome && nomes[t]) nome = nomes[t]; });
    if (nome) {
      info.tirar.forEach(function (t) { if (sai[t] && nomes[t]) ops.push({ op: "instSistema", id: t, nome: "" }); });
      P.trechos.forEach(function (t) { ops.push({ op: "instSistema", id: t, nome: nome }); });
    }
    Object.keys(I.nomesPrumada || {}).forEach(function (k) {
      if (!sai[k] || !P.trechos.length) return;
      ops.push({ op: "instPrumada", id: k, nome: "" }); ops.push({ op: "instPrumada", id: P.trechos[0], nome: I.nomesPrumada[k], ids: P.trechos.slice() });
    });
    /* o identificador de um trecho que some passa para o maior trecho deitado do caminho novo (é o que aparece na planta) */
    var alvo = null, maior = -1;
    P.ops.forEach(function (op) { if (op.op !== "trecho") return; var h = Math.sqrt(Math.pow(op.p2.x - op.p1.x, 2) + Math.pow(op.p2.z - op.p1.z, 2)); if (h > maior) { maior = h; alvo = op.id; } });
    var ocupado = {}; arr(estado.identificadores).forEach(function (x) { if (x && !sai[x.alvo]) ocupado[x.vista + "|" + x.alvo] = 1; });
    arr(estado.identificadores).forEach(function (x) {
      if (!x || !alvo || !(sai[x.alvo] || arr(x.cadeia).some(function (c) { return sai[c]; }))) return;
      var novoAlvo = sai[x.alvo] ? alvo : x.alvo, so = {}; so[x.alvo] = 1;
      ops.push({ op: "desidentificar", vista: x.vista, alvos: so });
      if (sai[x.alvo] && ocupado[x.vista + "|" + novoAlvo]) return;   /* já há um identificador ali: não se empilha */
      ocupado[x.vista + "|" + novoAlvo] = 1;
      var um = {}; um[novoAlvo] = x.param; var op = { op: "identificar", vista: x.vista, alvos: um };
      if (x.cadeia) { op.cadeias = {}; op.cadeias[novoAlvo] = P.trechos.slice(); }
      ops.push(op);
      var aj = {}; ["dx", "dy", "ch"].forEach(function (k) { if (x[k] != null) aj[k] = x[k]; });
      if (Object.keys(aj).length) { var m = {}; m[novoAlvo] = aj; ops.push({ op: "identificarAjustar", vista: x.vista, alvos: m }); }
    });
  }

  var EleManual = { ALCANCE: ALCANCE, paredes: paredes, vaos: vaos, classeDe: classeDe, recuo: recuo, medidas: medidas, ocupantes: ocupantes, pose: pose,
    pontas: pontas, pontaDe: pontaDe, embutir: embutir, caixaDaPeca: caixaDaPeca, serveOutra: serveOutra, acompanhar: acompanhar, plano: plano, caminhoDe: caminhoDe, refazer: refazer };
  global.EleManual = EleManual;
  if (typeof module !== "undefined" && module.exports) module.exports = EleManual;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
