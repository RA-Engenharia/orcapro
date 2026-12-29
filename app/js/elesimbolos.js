/* =====================================================================
 * RA Engenharia — SÍMBOLOS ELÉTRICOS DE PLANTA (uma fonte só)
 * ---------------------------------------------------------------------
 * 28/12/2026 (Rogério: "está tendo duas simbologias, deixar só essa da nossa
 * legenda, para todos"). Havia dois desenhos para a mesma peça: o da legenda
 * (js/elepranchas.js) e um por família (js/biminstnivel.js: triângulo grande
 * hachurado, "S"). A geometria passou a morar AQUI e os dois lados chamam:
 *   - a prancha e a vista do projeto: criar(ctx) devolve as funções de símbolo
 *     (o mesmo código de antes, mm de papel, saída idêntica);
 *   - a planta sem projeto / fora da vista elétrica: familia() devolve o MESMO
 *     símbolo em segmentos locais da família (m, na escala 1:50 da prancha).
 * ⚠ Não desenhar símbolo elétrico em outro arquivo: volta a haver dois.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }

  /* classe e amperagem: a prancha e o símbolo da família decidem pela MESMA regra */
  /* classe da tomada pela altura: a mais perto das alturas do EleRegras.criterios (baixa 30, média 120, alta 210 cm - padrão RA adotado pelo Rogério em 20/11/2026) */
  function classeAlt(h, C) {
    var al = [["baixa", C.alturaBaixa], ["media", C.alturaMedia], ["alta", C.alturaAlta]].filter(function (x) { return x[1] && fin(x[1].valor); }), best = al[0] || ["baixa", { valor: h }], bd = 1e9;
    al.forEach(function (x) { var d = Math.abs(h - x[1].valor); if (d < bd) { bd = d; best = x; } });
    return { classe: best[0], alt: best[1].valor };
  }
  /* ⚠ o número logo depois do "t" é a corrente: "t20x2" é dupla de 20 A (a expressão antiga exigia o fim do texto e a dupla saía como 10 A) */
  function ampDe(p) { var m = /^t(\d+)/.exec(txt(p.tipoId)); return m ? +m[1] : 10; }
  function intTipo(p) { var t0 = txt(p.tipoId); return { tipo: /^p/.test(t0) ? "p" : (/^i/.test(t0) ? "i" : (/^m/.test(t0) ? "m" : "s")), nm: Number(t0.replace(/\D/g, "")) || 1 }; }

  /* X = os utilitários de desenho de quem chama: L, T, cm, hPl (piso de texto), largTexto(s, h) e as cores das penas */
  function criar(X) {
    var L = X.L, T = X.T, cm = X.cm, hPl = X.hPl, C_TOM = X.C_TOM, C_INT = X.C_INT, C_LUZ = X.C_LUZ, C_QD = X.C_QD;
    /* símbolos da planta (azuis, como o modelo), em coordenadas LOCAIS: x = para dentro do ambiente (a normal da parede), y = ao longo da parede, origem na FACE da
       parede onde o ponto está. O quadradinho TOCA a face e o resto aponta para dentro do ambiente; na legenda ang = 0. MEDIDAS tiradas do PDF do modelo (20/11/2026,
       520 dpi): quadradinho 1,1 x 1,5 mm, tomada de 5,3 mm de comprimento com triângulo de 3,3 mm de altura, círculo de 20 A r = 1,9 mm, interruptor r = 1,45 mm,
       ponto de força r = 1,4 mm, círculo da luz r = 3,4 mm com texto de 3 mm, cúpula da luz de parede r = 2,8 mm, quadro 7,0 x 2,3 mm. */
    function xfm(cx, cy, ang) { var c0 = Math.cos(ang || 0), s0 = Math.sin(ang || 0); return function (x, y) { return [cx + x * c0 - y * s0, cy + x * s0 + y * c0]; }; }
    function plL(D, f, pts, fechado, cam) { D.poli(pts.map(function (q) { return f(q[0], q[1]); }), cam, fechado, cm(cam)); }
    function flL(D, f, pts, cor, cam) { D.cheio(pts.map(function (q) { return f(q[0], q[1]); }), cor, cm(cam)); }
    function ciL(D, f, x, y, r, cam) { var p = f(x, y); D.circ(p[0], p[1], r, cam, cm(cam)); }
    function lnL(D, f, x1, y1, x2, y2, cam) { var a1 = f(x1, y1), b1 = f(x2, y2); L(D, a1[0], a1[1], b1[0], b1[1], cam); }
    function sqL(D, f, x0, y0, w, h, cam) { plL(D, f, [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], true, cam); }
    function discoL(D, f, x, y, r, cor, cam1) { var pts = []; for (var i = 0; i < 20; i++) pts.push([x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]); flL(D, f, pts, cor || C_TOM, cam1 || "ELE-PONTO-TOM"); }
    function simTomada(D, cx, cy, classe, amp, piso, ang, sc, emb) {
      var f = xfm(cx, cy, ang), tri = [[2.25, -1.65], [5.3, 0], [2.25, 1.65]];
      if (!sc) { var bx = emb ? 0.45 : 0; sqL(D, f, bx, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); lnL(D, f, bx + 1.1, 0, 2.25, 0, "ELE-PONTO-TOM"); }
      if (classe === "alta" || (piso && amp >= 20)) flL(D, f, tri, C_TOM, "ELE-PONTO-TOM"); else if (classe === "media") flL(D, f, [[2.25, 0], [5.3, 0], [2.25, 1.65]], C_TOM, "ELE-PONTO-TOM");
      plL(D, f, tri, true, "ELE-PONTO-TOM");
      if (amp >= 20 && !piso) ciL(D, f, 3.4, 0, 1.9, "ELE-PONTO-TOM");
      if (piso) plL(D, f, [[1.7, -2.1], [5.9, -2.1], [5.9, 2.1], [1.7, 2.1]], true, "ELE-PONTO-TOM");
    }
    /* ponto de força: quadradinho + círculo; com placa (TUE) o círculo é CHEIO com uma faixa branca no meio; ligação direta / "h=x": círculo vazado com a faixa de 2 traços; haste à direita */
    function simPontoForca(D, cx, cy, hx, ang, sc, emb) {
      var f = xfm(cx, cy, ang);
      if (!sc) { var bx = emb ? 0.45 : 0; sqL(D, f, bx, -0.75, 1.1, 1.5, "ELE-PONTO-TOM"); lnL(D, f, bx + 1.1, 0, 2.0, 0, "ELE-PONTO-TOM"); }
      if (!hx) { discoL(D, f, 3.4, 0, 1.4, C_TOM); flL(D, f, [[2.05, -0.5], [4.75, -0.5], [4.75, 0.5], [2.05, 0.5]], "#ffffff", "ELE-PONTO-TOM"); }
      ciL(D, f, 3.4, 0, 1.4, "ELE-PONTO-TOM"); lnL(D, f, 2.1, -0.5, 4.7, -0.5, "ELE-PONTO-TOM"); lnL(D, f, 2.1, 0.5, 4.7, 0.5, "ELE-PONTO-TOM");
      lnL(D, f, 4.8, 0, 5.3, 0, "ELE-PONTO-TOM"); lnL(D, f, 5.3, -1.0, 5.3, 1.0, "ELE-PONTO-TOM");
    }
    /* ponto de luz no teto: círculo dividido (potência em cima; circuito | letra embaixo) - o do modelo; na parede: cúpula CHEIA deitada (base reta paralela à parede)
       com a haste e o quadradinho encostado na parede; o texto "100 / 1 a" vai ao lado (legenda) ou no rótulo empilhado (planta, semTexto) */
    function simLuz(D, cx, cy, va, circ, letra, parede, ang, semTexto, sc, emb) {
      var r = 3.4;
      if (parede) {
        var f = xfm(cx, cy, ang), cup = []; for (var i = 0; i <= 14; i++) cup.push([1.9 + 2.8 * Math.sin(i * Math.PI / 14), -2.8 * Math.cos(i * Math.PI / 14)]);
        if (!sc) { var bx = emb ? 0.45 : 0; sqL(D, f, bx, -0.8, 0.9, 1.6, "ELE-PONTO-LUZ"); lnL(D, f, bx + 0.9, 0, 1.9, 0, "ELE-PONTO-LUZ"); } flL(D, f, cup, C_LUZ, "ELE-PONTO-LUZ");
        if (!semTexto) { var pt = f(5.2, 0); T(D, pt[0], pt[1] - 0.8, va, 3.0); T(D, pt[0], pt[1] + 2.8, circ + " " + letra, 3.0); }
        return;
      }
      D.circ(cx, cy, r, "ELE-PONTO-LUZ", cm("ELE-PONTO-LUZ")); L(D, cx - r, cy, cx + r, cy, "ELE-PONTO-LUZ"); L(D, cx, cy, cx, cy + r, "ELE-PONTO-LUZ");
      T(D, cx, cy - 1.6, va, 2.8, { al: "C", meio: true }); T(D, cx - 1.7, cy + 1.8, circ, circ.length > 1 ? 2.2 : 2.8, { al: "C", meio: true }); T(D, cx + 1.7, cy + 1.8, letra, 2.8, { al: "C", meio: true });
    }
    /* FITA DE LED (sanca, perfil): luz LINEAR — a tira no comprimento REAL, de a até b (mm de papel), com os traços dos LEDs. ⚠ 29/12/2026 (Rogério mandou criar): saía como
       um ponto de luz só e a planta não dizia onde a fita corre nem quanto mede. O círculo com potência/circuito/comando continua, no ponto do driver (só ele tem fio) */
    function simFita(D, a, b) {
      var dx = b[0] - a[0], dy = b[1] - a[1], c = Math.hypot(dx, dy); if (!(c > 0.2)) return;
      var f = xfm(a[0], a[1], Math.atan2(dy, dx)), n = Math.max(1, Math.round(c / 2.5)), i;
      sqL(D, f, 0, -0.5, c, 1.0, "ELE-PONTO-LUZ");
      for (i = 0; i < n; i++) lnL(D, f, (i + 0.5) * c / n, -0.5, (i + 0.5) * c / n, 0.5, "ELE-PONTO-LUZ");
    }
    /* interruptor: quadradinho + círculo menor; as letras (a em cima, b embaixo, c à direita) em corpo pequeno como o modelo; paralelo = círculo cheio */
    function simInt(D, cx, cy, letras, tipo, ang, flip, sc, pref, emb, lopt) {
      var f = xfm(cx, cy, ang);
      /* o INTERMEDIÁRIO (S4w) leva um X dentro do círculo: sem isso ele era igual ao simples (planta e legenda) */
      function xis(ccx, ccy, rr) { if (tipo !== "i") return; lnL(D, f, ccx - rr * 0.72, ccy - rr * 0.72, ccx + rr * 0.72, ccy + rr * 0.72, "ELE-PONTO-INT"); lnL(D, f, ccx - rr * 0.72, ccy + rr * 0.72, ccx + rr * 0.72, ccy - rr * 0.72, "ELE-PONTO-INT"); }
      if (letras.length === 1 && tipo !== "p" && lopt && lopt.lat) {
        /* o do modelo: caixinha na parede, um 'cotovelo' lateral e o círculo (r = 1,5 mm) deslocado ao lado do eixo do eletroduto, com o circuito e a letra DENTRO ("1K") */
        var sy = flip ? 1 : -1, bx1 = emb ? 0.45 : 0, tx1 = (pref ? pref : "") + letras[0], w1 = X.largTexto(tx1, 1) || 1, t0 = Math.min(2.0, 2.6 / w1), tam = hPl(t0), r1 = tam > t0 + 1e-9 ? Math.max(1.5, w1 * tam / 2 + 0.3) : 1.5, cxl = 2.7 + r1, cyl = (1.0 + r1) * sy, pc = f(cxl, cyl);   /* ⚠ só com o piso de 2 mm (letra subiu) o círculo cresce para o "1K" caber dentro; sem piso, o r = 1,5 mm do modelo */
        if (!sc) { sqL(D, f, bx1, -0.7, 1.0, 1.4, "ELE-PONTO-INT"); lnL(D, f, bx1 + 1.0, 0, 1.8, 0, "ELE-PONTO-INT"); }
        lnL(D, f, 1.8, 0, 1.8, cyl, "ELE-PONTO-INT"); lnL(D, f, 1.8, cyl, cxl - r1, cyl, "ELE-PONTO-INT"); ciL(D, f, cxl, cyl, r1, "ELE-PONTO-INT"); xis(cxl, cyl, r1);
        T(D, pc[0], pc[1], tx1, tam, { al: "C", meio: true });
        return { c: pc, r: r1, texto: tx1, tam: tam };
      }
      if (!sc) { var bx = emb ? 0.45 : 0; sqL(D, f, bx, -0.7, 1.0, 1.4, "ELE-PONTO-INT"); lnL(D, f, bx + 1.0, 0, 2.3, 0, "ELE-PONTO-INT"); } ciL(D, f, 3.8, 0, 1.45, "ELE-PONTO-INT"); xis(3.8, 0, 1.45);
      if (tipo === "p") discoL(D, f, 3.8, 0, 1.45, C_INT, "ELE-PONTO-INT");
      if (letras.length > 1 && tipo !== "p") { if (letras.length === 2) lnL(D, f, 2.35, 0, 5.25, 0, "ELE-PONTO-INT"); else { lnL(D, f, 3.8, 0, 3.8, -1.45, "ELE-PONTO-INT"); lnL(D, f, 3.8, 0, 5.0, 0.7, "ELE-PONTO-INT"); lnL(D, f, 3.8, 0, 2.6, 0.7, "ELE-PONTO-INT"); } }
      var n0 = letras.length, fy = flip ? -1 : 1, pos = n0 === 1 ? [[4.9, -(tipo === "p" ? 3.5 : 2.3) * fy]] : (n0 === 2 ? (lopt && lopt.pos2 ? lopt.pos2 : [[4.9, -2.1 * fy], [4.9, 2.4 * fy]]) : [[2.4, -2.4], [1.6, 2.2], [6.1, 0.2]]);
      /* o modelo escreve o circuito colado à letra ("1K") dentro do círculo do interruptor simples; nos conjuntos e no paralelo, junto de cada módulo */
      letras.forEach(function (l1, i) {
        var q = pos[Math.min(i, pos.length - 1)], tx = (pref ? pref : "") + l1;
        if (n0 === 1 && lopt) q = lopt.dentro ? [3.8, 0] : [lopt.x, q[1]];   /* fora do círculo, do lado oposto ao da luminária: o eletroduto termina na caixinha e não passa pelo texto */
        var p = f(q[0], q[1]); T(D, p[0], p[1], tx, hPl(pref ? 1.25 : 1.5), { al: "C", meio: true });
      });
    }
    /* o quadro (QD) DENTRO da espessura da parede, com o lado cheio para o ambiente (tw = espessura em mm de papel, lw = largura ao longo da parede) */
    function simQuadro(D, cx, cy, ang, tw, lw) {
      var f = xfm(cx, cy, ang), t0 = tw || 3, w0 = (lw || 7) / 2;
      plL(D, f, [[-t0, -w0], [0, -w0], [0, w0], [-t0, w0]], true, "ELE-PONTO"); flL(D, f, [[-t0, w0], [0, -w0], [0, w0]], C_QD, "ELE-PONTO");
      lnL(D, f, -t0 - 3, 0, -t0, 0, "ELE-PONTO"); lnL(D, f, 0, 0, 3, 0, "ELE-PONTO");
    }
    return { xfm: xfm, plL: plL, flL: flL, ciL: ciL, lnL: lnL, sqL: sqL, discoL: discoL, simTomada: simTomada, simPontoForca: simPontoForca, simLuz: simLuz, simFita: simFita, simInt: simInt, simQuadro: simQuadro };
  }

  /* ------------------------------------------------------------ SÍMBOLO POR FAMÍLIA (sem projeto elétrico, ou fora da vista elétrica) */
  var ESC_FAM = 0.05;   /* m por mm de papel: o tamanho que o símbolo tem na prancha a 1:50 */
  var HACH = 0.08;      /* mm: passo da hachura que faz o "cheio" (a planta sem projeto é só de linhas; a folha DXF também). ⚠ Apertado de propósito: com 0,22 o zoom
                           mostrava riscos e parecia o triângulo hachurado antigo que o Rogério mandou tirar */
  /* a luminária de PAREDE do catálogo (as demais são de teto, pendentes ou de trilho) */
  var LUM_PAREDE = { "ra-ilum-arandela": 1, "ele-lum-emergencia": 1, "ele-lum-refletor": 1, "ele-lum-balizador": 1, "ele-lum-tartaruga": 1 };
  var POR_ID = { "ra-tomada": "tomada", "ra-interruptor": "interruptor", "ra-luminaria": "luminaria", "ele-quadro": "quadro", "ra-quadro-distribuicao": "quadro",
                 "hid-pz-ponto-forca": "forca", "ele-caixa-passagem-pvc": "passagem" };
  var POR_PECA = { tomada: "tomada", interruptor: "interruptor", luminaria: "luminaria", quadro: "quadro" };
  function tem(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function ehParede(famId) { return tem(LUM_PAREDE, txt(famId)); }
  /* uma luminária entra no lugar da outra? mesma montagem (teto × parede) e mesma forma: a fita de sanca é luz LINEAR, do comprimento
     da sanca, e não troca de lugar com um ponto de luz (nem o contrário) */
  function ehFita(famId) { return txt(famId) === "ra-ilum-fita"; }
  function mesmaMontagem(a, b) { return ehParede(a) === ehParede(b) && ehFita(a) === ehFita(b); }
  /* as duas pontas [x, z] (m) da fita no modelo: ela corre em +X local a partir da origem (js/familiasluz.js), com o giro rotY da instância */
  function pontasFita(f) {
    var I = (f && f.inst) || {}, L = Number(I.Comprimento), r = Number(f && f.rotY) || 0, x = Number(f && f.x) || 0, z = Number(f && f.z) || 0;
    if (!(L > 0)) L = 1; L = Math.min(50, Math.max(0.05, L));   /* os mesmos limites e o mesmo padrão (1 m) da malha */
    return [[x, z], [x + Math.cos(r) * L, z - Math.sin(r) * L]];
  }
  /* que símbolo a família leva; "" = não é ponto elétrico (a planta usa a malha) */
  function tipoDe(famId, peca) {
    var id = txt(famId);
    if (tem(POR_ID, id)) return POR_ID[id];
    if (/^(ra-ilum-|ele-lum-)/.test(id)) return "luminaria";
    return tem(POR_PECA, txt(peca)) ? POR_PECA[peca] : "";
  }
  /* um "Desenho" mínimo que só guarda segmentos e polígonos cheios, em mm */
  function gravaMm() {
    var segs = [], cheios = [];
    function seg(a, b) { segs.push([a[0], a[1], b[0], b[1]]); }
    return { segs: segs, cheios: cheios,
      linha: function (x1, y1, x2, y2) { seg([x1, y1], [x2, y2]); },
      poli: function (pts, cam, fechado) { for (var i = 0; i + 1 < pts.length; i++) seg(pts[i], pts[i + 1]); if (fechado && pts.length > 2) seg(pts[pts.length - 1], pts[0]); },
      circ: function (cx, cy, r) { var n = 24; for (var i = 0; i < n; i++) seg([cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n)], [cx + r * Math.cos((i + 1) * 2 * Math.PI / n), cy + r * Math.sin((i + 1) * 2 * Math.PI / n)]); },
      cheio: function (pts, cor) { cheios.push({ pts: pts, branco: txt(cor).toLowerCase() === "#ffffff" }); },
      texto: function () { return 0; }, fundo: function () {}, ponto: function () {} };
  }
  /* os trechos da reta y = yy dentro do polígono */
  function cortes(pts, yy) {
    var xs = [];
    for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      var a = pts[i], b = pts[j];
      if ((a[1] > yy) !== (b[1] > yy)) xs.push(a[0] + (b[0] - a[0]) * (yy - a[1]) / (b[1] - a[1]));
    }
    xs.sort(function (p, q) { return p - q; });
    var out = []; for (var k = 0; k + 1 < xs.length; k += 2) out.push([xs[k], xs[k + 1]]);
    return out;
  }
  function tirar(faixas, a, b) {
    var out = [];
    faixas.forEach(function (f) { if (b <= f[0] || a >= f[1]) { out.push(f); return; } if (a > f[0]) out.push([f[0], a]); if (b < f[1]) out.push([b, f[1]]); });
    return out;
  }
  /* o "cheio" vira hachura densa; a faixa branca do ponto de força continua branca (é desenhada depois do disco) */
  function hachurar(G) {
    G.cheios.forEach(function (c, ic) {
      if (c.branco) return;
      var y0 = 1e9, y1 = -1e9; c.pts.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      for (var yy = y0 + HACH / 2; yy < y1; yy += HACH) {
        var fx = cortes(c.pts, yy);
        for (var k = ic + 1; k < G.cheios.length; k++) if (G.cheios[k].branco) cortes(G.cheios[k].pts, yy).forEach(function (t) { fx = tirar(fx, t[0], t[1]); });
        fx.forEach(function (t) { if (t[1] - t[0] > 0.02) G.segs.push([t[0], yy, t[1], yy]); });
      }
    });
  }
  function criteriosAlt() {
    var R = dep("EleRegras", "./eleregras.js"), c = null;
    try { c = R && R.criteriosObra ? R.criteriosObra() : null; } catch (e) { c = null; }
    if (!c || !c.alturaBaixa) c = R && R.criterios ? R.criterios() : {};
    return c;
  }
  /* o símbolo da família em segmentos LOCAIS [x1, z1, x2, z2, …] (m): a parede em z = 0, o ambiente em +z (o mesmo referencial do FamiliasMob.linhasPlanta).
     caixa = a caixa da família avaliada; info = { tipoId, peca, inst }. null = não é ponto elétrico. */
  function familia(famId, caixa, valores, info) {
    info = info || {};
    var tp = tipoDe(famId, info.peca), c = caixa;
    if (!tp || !c || !(fin(c.x0) && fin(c.x1) && fin(c.y0) && fin(c.y1) && fin(c.z0) && fin(c.z1))) return null;
    var G = gravaMm(), nada = function () {};
    var SB = criar({ L: function (D, x1, y1, x2, y2) { D.linha(x1, y1, x2, y2); }, T: nada, cm: function () { return ""; }, hPl: function (h) { return h; },
                     largTexto: function (s, h) { return txt(s).length * h * 0.6; }, C_TOM: "#000000", C_INT: "#000000", C_LUZ: "#000000", C_QD: "#000000" });
    var h = Number((info.inst && info.inst.Altura_montagem) != null && info.inst.Altura_montagem !== "" ? info.inst.Altura_montagem : (valores && valores.Altura_montagem));
    var tipoId = txt(info.tipoId), cx = (c.x0 + c.x1) / 2, cz = (c.z0 + c.z1) / 2;
    /* origem do desenho na parede: 1,55 mm atrás da face, como na prancha (o quadradinho encosta na face e fica na espessura) */
    var REC = -1.55, base = [0, 0];
    if (tp === "tomada") {
      var piso = /piso/.test(txt(famId)) || (fin(h) && h < 0.1);
      var ca = classeAlt(fin(h) ? h : 0.3, criteriosAlt());
      SB.simTomada(G, REC, 0, ca.classe, ampDe({ tipoId: tipoId }), piso, 0, false, true);
    } else if (tp === "forca") SB.simPontoForca(G, REC, 0, false, 0, false, true);
    else if (tp === "interruptor") {
      var it = intTipo({ tipoId: tipoId }), letras = [], nm = Math.min(3, Math.max(1, it.nm)), i;
      for (i = 0; i < nm; i++) letras.push("");
      SB.simInt(G, REC, 0, letras, it.tipo, 0, false, false, "", true, nm === 1 && it.tipo !== "p" ? { lat: true } : null);
    } else if (tp === "luminaria") {
      if (ehFita(famId)) { var mF = (c.x1 - c.x0) / 2 / ESC_FAM; SB.simFita(G, [0, -mF], [0, mF]); base = [cx, cz]; }
      else if (ehParede(famId)) SB.simLuz(G, REC, 0, "", "", "", true, 0, true, false, true);
      else { SB.simLuz(G, 0, 0, "", "", "", false, 0, true); base = [cx, cz]; }
    } else if (tp === "quadro") {
      var lx = c.x1 - c.x0, lz = c.z1 - c.z0;
      if (!(lx > 1e-4 && lz > 1e-4)) return null;
      SB.simQuadro(G, c.z1 / ESC_FAM, 0, 0, lz / ESC_FAM, lx / ESC_FAM); base = [cx, 0];
    } else if (tp === "passagem") { G.poli([[-1.1, -1.1], [1.1, -1.1], [1.1, 1.1], [-1.1, 1.1]], "", true); base = [cx, cz]; }
    hachurar(G);
    /* mm (x = para o ambiente, y = ao longo da parede) → local da família (X = −y, Z = x); o ponto de teto e a caixa ficam centrados na própria peça */
    var out = [];
    G.segs.forEach(function (s) { out.push(base[0] - s[1] * ESC_FAM, base[1] + s[0] * ESC_FAM, base[0] - s[3] * ESC_FAM, base[1] + s[2] * ESC_FAM); });
    return out.length ? out : null;
  }

  /* ------------------------------------------------------------ NA VISTA DE PLANTA: o símbolo É a peça (28/12/2026) */
  function copiaItem(it, dx, dz) {
    var o = {}; Object.keys(it).forEach(function (k) { o[k] = it[k]; });
    if (it.pts) o.pts = it.pts.map(function (q) { return [q[0] + dx, q[1] + dz]; });
    if (it.c) o.c = [it.c[0] + dx, it.c[1] + dz];
    if (it.x != null) { o.x = it.x + dx; o.z = it.z + dz; }
    if (it.caixa) o.caixa = [it.caixa[0] + dx, it.caixa[1] + dz, it.caixa[2] + dx, it.caixa[3] + dz];
    return o;
  }
  function segsDe(it) {
    var s = [], i, n;
    if (it.pts) { n = it.pts.length; for (i = 0; i + 1 < n; i++) s.push([it.pts[i][0], it.pts[i][1], it.pts[i + 1][0], it.pts[i + 1][1]]); if ((it.fechado || it.tipo === "poligono") && n > 2) s.push([it.pts[n - 1][0], it.pts[n - 1][1], it.pts[0][0], it.pts[0][1]]); }
    else if (it.c) { var r = Number(it.r) || 0; for (i = 0; i < 20; i++) s.push([it.c[0] + r * Math.cos(i * Math.PI / 10), it.c[1] + r * Math.sin(i * Math.PI / 10), it.c[0] + r * Math.cos((i + 1) * Math.PI / 10), it.c[1] + r * Math.sin((i + 1) * Math.PI / 10)]); }
    return s;
  }
  function cresce(b, x, z) { if (!b) return [x, z, x, z]; if (x < b[0]) b[0] = x; if (z < b[1]) b[1] = z; if (x > b[2]) b[2] = x; if (z > b[3]) b[3] = z; return b; }
  /* área de clique confortável: nunca menor que 24 cm de lado */
  function folga(b) { var MIN = 0.24, x = (b[0] + b[2]) / 2, z = (b[1] + b[3]) / 2, w = Math.max(MIN, b[2] - b[0]), h = Math.max(MIN, b[3] - b[1]); return [x - w / 2, z - h / 2, x + w / 2, z + h / 2]; }
  function mesmaPose(a, f) {
    return a.famId === txt(f.famId || f.peca) && a.tipoId === txt(f.tipoId) && a.inst === JSON.stringify(f.inst || {}) && Math.abs(a.rotY - (Number(f.rotY) || 0)) < 1e-6 && Math.abs(a.y - (Number(f.y) || 0)) < 1e-6;
  }
  /* o = { itens (primitivas do projeto, ou []), pecas ({id: idDoSimbolo}), poses, desenhando, estado, ligacoes (da rede), linhas, linhasUd }
     → { itens, ocultar: {uid: 1} (linhas da vista que o símbolo substitui), hit: {uid: {caixas, segs}}, alias: {uid: uid} } */
  function naVista(o) {
    var E = o.estado || {}, inst = E.instalacoes || {}, porId = {}, caixas = {}, itens = o.itens || [], pecas = o.pecas || {}, poses = o.poses || {};
    (E.familias || []).concat(inst.pecas || []).forEach(function (f) { if (f && f.id != null) porId[txt(f.id)] = f; });
    /* a caixa de embutir de cada ponto: a que a rede liga por ela (pelaCaixa) e a "<ponto>-cx" do lançamento */
    (o.ligacoes || []).forEach(function (l) { if (l && l.pelaCaixa && l.famInst) caixas[txt(l.pelaCaixa)] = txt(l.famInst); });
    (inst.pecas || []).forEach(function (p) { var m = p && /^(.+)-cx$/.exec(txt(p.id)); if (m && porId[m[1]]) caixas[txt(p.id)] = m[1]; });
    /* enquanto a planta é refeita: peça que só andou leva o desenho junto; a que mudou de tipo/giro/altura ou sumiu perde o desenho velho (fica o símbolo da família, de agora) */
    var mover = {}, velhas = {};
    if (o.desenhando) Object.keys(poses).forEach(function (id) {
      var a = poses[id], f = porId[id];
      if (!f || !mesmaPose(a, f)) { velhas[id] = 1; return; }
      var dx = (Number(f.x) || 0) - a.x, dz = (Number(f.z) || 0) - a.z;
      if (Math.abs(dx) > 1e-6 || Math.abs(dz) > 1e-6) mover[id] = [dx, dz];
    });
    var out = [], hit = {}, ocultar = {}, alias = {}, comSimbolo = {};
    itens.forEach(function (it) {
      var id = it.peca;
      if (id != null && velhas[id]) return;
      if (id != null && mover[id]) it = copiaItem(it, mover[id][0], mover[id][1]);
      out.push(it);
      if (id == null) return;
      var u = "edit:" + id, H = hit[u] || (hit[u] = { caixas: [], segs: [], simb: null });
      if (it.tipo === "texto") { if (it.camada !== "simbolos" && it.caixa) H.caixas.push(it.caixa.slice()); else H.simb = cresce(H.simb, it.x, it.z); }
      if (it.camada !== "simbolos") return;
      comSimbolo[id] = 1;
      segsDe(it).forEach(function (s) { H.segs.push(s); H.simb = cresce(cresce(H.simb, s[0], s[1]), s[2], s[3]); });
    });
    Object.keys(pecas).forEach(function (id) { var dono = pecas[id]; if (!comSimbolo[dono]) return; ocultar["edit:" + id] = 1; if (id !== dono) alias["edit:" + id] = "edit:" + dono; });
    /* sem a planta do projeto para a peça: vale o símbolo da família, já desenhado nas linhas da vista */
    var L = o.linhas || [], U = o.linhasUd || [], daFam = {};
    for (var i = 0; i < L.length && i < U.length; i++) {
      var ud = U[i] && U[i].u; if (!ud || ud.indexOf("edit:") !== 0 || ocultar[ud]) continue;
      var pid = ud.slice(5), f = porId[pid];
      if (!f || !f.famId || !tipoDe(f.famId)) continue;
      var F = daFam[ud] || (daFam[ud] = { caixas: [], segs: [], simb: null });
      F.segs.push([L[i][0], L[i][1], L[i][2], L[i][3]]); F.simb = cresce(cresce(F.simb, L[i][0], L[i][1]), L[i][2], L[i][3]);
    }
    Object.keys(daFam).forEach(function (u) { hit[u] = daFam[u]; comSimbolo[u.slice(5)] = 1; });
    /* a caixa de embutir do ponto com símbolo não sai desenhada à parte (o símbolo já tem o quadradinho) e o clique nela é o ponto */
    Object.keys(caixas).forEach(function (cx) {
      var dono = caixas[cx]; dono = pecas[dono] || dono;
      if (cx === dono || !comSimbolo[dono]) return;
      ocultar["edit:" + cx] = 1; alias["edit:" + cx] = "edit:" + dono;
    });
    /* ⚠ a fita de LED não ganha área de clique pela caixa envolvente: numa sanca inclinada a caixa cobriria o ambiente todo e roubaria o clique das outras peças; valem os traços dela */
    Object.keys(hit).forEach(function (u) { var H = hit[u], fH = porId[u.slice(5)]; if (H.simb && !(fH && ehFita(fH.famId))) H.caixas.unshift(folga(H.simb)); delete H.simb; if (!H.caixas.length && !H.segs.length) delete hit[u]; });
    return { itens: out, ocultar: ocultar, hit: hit, alias: alias };
  }

  var EleSimbolos = { naVista: naVista, criar: criar, classeAlt: classeAlt, ampDe: ampDe, intTipo: intTipo, tipoDe: tipoDe, ehParede: ehParede, mesmaMontagem: mesmaMontagem, ehFita: ehFita, pontasFita: pontasFita, familia: familia, ESC_FAM: ESC_FAM };
  global.EleSimbolos = EleSimbolos;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSimbolos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
