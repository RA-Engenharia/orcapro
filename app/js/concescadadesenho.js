/* =====================================================================
 * concescadadesenho.js — desenhos (SVG) e o contorno da escada para o 3D. Motor PURO (ES5): recebe o resultado do
 * ConcEscada. Coordenadas em cm: x ao longo do vão (do eixo do apoio de baixo), y para cima a partir da face de baixo
 * do patamar (ou do apoio) de baixo.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function nb(phi) { return fmt(phi, phi % 1 ? 1 : 0); }

  /* face de baixo (no eixo da peça) e contorno completo da escada longitudinal */
  function geometria(res) {
    var a = res.a, b = res.b, p = res.p, e = res.e, n = res.n, h = res.h, L1 = (n - 1) * p, L = a + L1 + b, H = n * e, i;
    var tg = e / p, hv = h / res.cos;                      /* espessura medida na vertical, no lance */
    /* topo: patamar de baixo na cota 0 + h, degraus, patamar de cima em H + h */
    var topo = [[0, h]];
    if (a > 0) topo.push([a, h]);
    for (i = 0; i < n - 1; i++) { topo.push([a + i * p, h + (i + 1) * e]); topo.push([a + (i + 1) * p, h + (i + 1) * e]); }
    topo.push([a + L1, h + H]);
    if (b > 0) topo.push([L, h + H]);
    /* baixo: reta paralela à linha dos cantos internos, a h de espessura, quebrando nos patamares */
    var y0 = h - hv;                                       /* cota da face inclinada em x = a */
    var baixo = [], xq0 = a + (0 - y0) / tg, xq1 = a + (H - y0) / tg;
    if (a > 0) { baixo.push([0, 0]); baixo.push([Math.min(L, xq0), 0]); } else baixo.push([0, y0]);
    /* ⚠ o canto da face de baixo fica cerca de um piso DEPOIS do último degrau. Patamar de cima curto (o apoio logo depois do
       degrau): o canto cairia em cima ou além do apoio, e a laje chega inclinada até ele. Cortar o canto em L afinava a laje no
       desenho e punha as barras para fora do concreto */
    var canto = b > 0 && xq1 <= L - 10;
    if (canto) { baixo.push([xq1, H]); baixo.push([L, H]); } else baixo.push([L, y0 + (L - a) * tg]);
    /* pontas das barras: até a face de fora do apoio menos o cobrimento (os eixos ficam em 0 e L) */
    var meio = (res.apoio || 14) / 2, sobraA = Math.max(0, meio - res.cob);
    return { cantoCima: canto, meioApoio: meio, xi: -sobraA, xf: L + sobraA, L: L, L1: L1, H: H, topo: topo, baixo: baixo, contorno: topo.concat(baixo.slice().reverse()), y0: y0, tg: tg };
  }
  /* cota da face de baixo em x */
  function yBaixo(g, x) {
    var q = g.baixo, i;
    for (i = 1; i < q.length; i++) if (x <= q[i][0] + 1e-9) return q[i - 1][1] + (q[i][1] - q[i - 1][1]) * (x - q[i - 1][0]) / ((q[i][0] - q[i - 1][0]) || 1);
    return q[q.length - 1][1];
  }
  /* barra paralela à face de baixo, a `c` cm dela, do começo ao fim */
  function barraBaixo(g, c, cos, x0, x1) {
    /* cada trecho corre c acima da face; no canto, o encontro das duas paralelas. ⚠ a ponta anda NA inclinação da barra. Sem x0 e x1, recua 2 cm dos eixos */
    var q = g.baixo, i, r = [];
    for (i = 1; i < q.length; i++) { var t = (q[i][1] - q[i - 1][1]) / ((q[i][0] - q[i - 1][0]) || 1); r.push({ t: t, k: q[i - 1][1] - t * q[i - 1][0] + c / (Math.abs(t) < 1e-9 ? 1 : cos) }); }
    return q.map(function (p, j) {
      var a = r[Math.max(0, j - 1)], b = r[Math.min(j, r.length - 1)], x = j === 0 ? (x0 != null ? x0 : p[0] + 2) : (j === q.length - 1 ? (x1 != null ? x1 : p[0] - 2) : (Math.abs(a.t - b.t) < 1e-9 ? p[0] : (b.k - a.k) / (a.t - b.t)));
      return [x, a.t * x + a.k];
    });
  }

  /* As barras de baixo e as de cima dos apoios, uma por trecho. ⚠ no canto REENTRANTE a barra dobrada junto da face é puxada para
     fora e arranca o cobrimento (empuxo ao vazio): é a trinca que aparece no encontro do lance com o patamar. Isso acontece
     embaixo, no encontro com o patamar de cima, e em cima, no encontro com o patamar de baixo. Ali são duas barras que se
     cruzam: cada uma segue reta até a face oposta e corre junto dela até somar, depois do cruzamento, o comprimento de
     ancoragem. Nos outros dois cantos a dobra empurra para dentro e a barra passa. */
  function dep(nome, arq) { return global[nome] || (typeof require === "function" ? require(arq) : null); }
  /* ancoragem reta (cm): lb básico (As,calc/As,ef = 1, a favor da segurança), boa aderência (laje fina), para cima de 5 em 5 */
  function ancora(phi, res) { var V = dep("ConcViga", "./concviga.js"), b = V.ancoragemBasica(phi, V.material(res.fck || 25), { aderencia: "boa" }); return Math.ceil(b.lb / 5 - 1e-9) * 5; }
  /* cotas das linhas no lance a c cm da face de baixo (cima = false) ou de cima do concreto liso, e o x onde cruzam a cota y */
  function noLance(g, res, c, cima) { var k = g.y0 + (cima ? res.h - c : c) / res.cos; return { y: function (x) { return k + (x - res.a) * g.tg; }, x: function (y) { return res.a + (y - k) / g.tg; } }; }
  /* ⚠ `falta` (cm): quanto do lb não coube dentro do concreto desenhado; o detalhamento avisa, não finge que coube */
  /* ⚠ ponta de ancoragem nunca menor que PONTA cm: trecho de 2 ou 3 cm não se dobra na bancada */
  var PONTA = 10;
  function barrasBaixo(g, res, phi) {
    var c = res.cob + phi / 20, l = barraBaixo(g, c, res.cos, g.xi, g.xf);
    var bx = noLance(g, res, c, false), cm = noLance(g, res, c, true), lb = ancora(phi, res), yp = g.H + c, yt = g.H + res.h - c - (res.negativa ? res.negativa.phi / 10 : 0), xf = g.xf;   /* a ponta passa POR BAIXO da barra de cima */
    var x1 = Math.min(bx.x(yt), xf), q = [x1, bx.y(x1)], reto1 = (x1 - bx.x(yp)) / res.cos, sobe = l.slice(0, l.length - 2).concat([q]);
    if (!g.cantoCima) {                                                               /* patamar curto: corrida até o apoio, sem sair pela face de cima */
      if (l[l.length - 1][1] > yt && bx.x(yt) > l[l.length - 2][0]) { var xt = bx.x(yt); l[l.length - 1] = [xt, yt]; if (xf - xt >= 5) l.push([xf, yt]); }
      return [l];
    }
    if (lb > reto1) {
      var x4 = Math.min(xf, x1 + Math.max(PONTA, lb - reto1)), sobra = lb - reto1 - (x4 - x1);
      /* ⚠ menos de 5 cm entre duas dobras não se faz na bancada: fica reta e o que falta de lb vai para o aviso */
      if (x4 - x1 >= 5) sobe.push([x4, yt]); else sobra = lb - reto1;
      if (sobra > 0.5) {                                                              /* patamar curto: dobra para baixo, dentro do apoio */
        var desce = x4 - x1 >= 5 ? Math.min(Math.max(5, sobra), yt - yp) : 0;
        if (desce > 1) sobe.push([sobe[sobe.length - 1][0], yt - desce]);
        if (sobra - desce > 0.5) sobe.falta = sobra - desce;
      }
    }
    var cp = noLance(g, res, c + (res.negativa ? res.negativa.phi / 10 : 0), true);    /* a cauda passa por baixo da barra de cima */
    var x2 = Math.max(cp.x(yp), res.a), reto2 = bx.x(yp) - x2, pat = [[x2, yp], [xf, yp]];
    if (lb > reto2) { var x3 = Math.max(res.a, x2 - Math.max(PONTA, lb - reto2) * res.cos), r3 = lb - reto2 - (x2 - x3) / res.cos; pat.unshift([x3, cp.y(x3)]); if (r3 > 0.5) pat.falta = r3; }
    return [sobe, pat];
  }
  /* de cima, nos apoios, até 1/4 do vão; na ponta do apoio a barra dobra 90° para baixo (perna h − 2 cobrimentos): ancora e
     fica em pé na fôrma sem caranguejo */
  function barrasCima(g, res, phi) {
    var c = res.cob + phi / 20, lg = g.L / 4, bx = noLance(g, res, c + (res.armadura ? res.armadura.phi / 10 : 0), false), cm = noLance(g, res, c, true),   /* bx: por cima da barra de baixo */ lb = ancora(phi, res), yt = res.h - c, out = [], xl = g.xf;
    var perna = res.h - 2 * c;
    function pernaNoInicio(l) { if (perna > 1.5) l.unshift([l[0][0], l[0][1] - perna]); return l; }
    function pernaNoFim(l) { var u = l[l.length - 1]; if (perna > 1.5) l.push([u[0], u[1] - perna]); return l; }
    if (!(res.a > 0)) out.push(pernaNoInicio([[g.xi, cm.y(g.xi)], [lg, cm.y(lg)]]));
    /* ⚠ parar junto do canto é parar onde ele trinca: a barra só fica reta no patamar se sobrar uma ancoragem até ele */
    else if (lg <= cm.x(yt) - lb) out.push(pernaNoInicio([[g.xi, yt], [lg, yt]]));
    else {
      var xq = cm.x(yt), x1 = bx.x(yt), l1 = [[g.xi, yt], [x1, yt]];                      /* a do patamar entra reta no lance até embaixo */
      if (lb > x1 - xq) { var xe = x1 + Math.max(PONTA, lb - (x1 - xq)) * res.cos; l1.push([xe, bx.y(xe)]); }
      var cB = c + (res.armadura ? res.armadura.phi / 10 : 0), x0 = Math.max(g.xi, cm.x(cB)), fim = Math.max(lg, xq + lb * res.cos), l2 = [[x0, cm.y(x0)], [fim, cm.y(fim)]], r2 = (xq - x0) / res.cos;   /* a do lance desce reta no patamar */
      if (lb > r2 && x0 - g.xi >= 5) { var x5 = Math.max(g.xi, x0 - Math.max(PONTA, lb - r2)); l2.unshift([x5, cB]); if (lb - r2 - (x0 - x5) > 0.5) l2.falta = lb - r2 - (x0 - x5); }
      else if (lb > r2) l2.falta = lb - r2;
      out.push(pernaNoInicio(l1), l2);
    }
    var yT = g.H + res.h - c, xk = cm.x(yT), xi = g.L - lg;
    if (xi < xk && xk - xi < 10) xi = xk - 10;   /* ponta inclinada de 2 ou 3 cm não se dobra */
    if (!(res.b > 0)) out.push(pernaNoFim([[xi, cm.y(xi)], [xl, cm.y(xl)]]));
    else if (xk > g.xf - 5) out.push(pernaNoFim([[xi, cm.y(xi)], [xl, cm.y(xl)]]));   /* patamar curto: chega reta ao apoio */
    else if (xi >= xk) out.push(pernaNoFim([[xi, yT], [xl, yT]]));
    else out.push(pernaNoFim([[xi, cm.y(xi)], [xk, yT], [xl, yT]]));
    return out;
  }

  /* ---------------------------------------------------------------- barra por barra: posições, cotas e tabela de aço */
  function dist2(a, b) { return Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)); }
  /* tira o ponto que não dobra (trecho < 1,5 cm): no papel do armador não existe cota de 1 cm */
  function limpar(pts) { var o = [pts[0]], i; for (i = 1; i < pts.length; i++) if (dist2(o[o.length - 1], pts[i]) >= 1.5 || (i === pts.length - 1 && o.length === 1)) o.push(pts[i]); return o; }
  function comprimentoDe(pts) { var s = 0, i; for (i = 1; i < pts.length; i++) s += dist2(pts[i - 1], pts[i]); return s; }
  /* pontos igualmente espaçados (≤ s) ao longo de uma linha */
  function aoLongo(pts, s) {
    var L = comprimentoDe(pts), n = Math.max(2, Math.ceil(L / s - 1e-9) + 1), out = [], k, i, ac;
    for (k = 0; k < n; k++) {
      var alvo = L * k / (n - 1); ac = 0;
      for (i = 1; i < pts.length; i++) { var d = dist2(pts[i - 1], pts[i]); if (ac + d >= alvo - 1e-9 || i === pts.length - 1) { var t = d ? (alvo - ac) / d : 0; out.push([pts[i - 1][0] + t * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + t * (pts[i][1] - pts[i - 1][1])]); break; } ac += d; }
    }
    return out;
  }
  function quantasNa(W, cob, s) { return Math.max(2, Math.ceil((W - 2 * cob) / s - 1e-9) + 1); }
  /* face de cima a c cm, de x0 a x1, quebrando nos patamares */
  function linhaCima(g, res, c, x0, x1) {
    var cm = noLance(g, res, c, true), yb = res.h - c, yT = g.H + res.h - c;
    function y(x) { var v = cm.y(x); if (res.a > 0) v = Math.max(v, yb); if (res.b > 0) v = Math.min(v, yT); return v; }
    var xs = [x0], xq = cm.x(yb), xk = cm.x(yT);
    if (res.a > 0 && xq > x0 && xq < x1) xs.push(xq);
    if (res.b > 0 && xk > x0 && xk < x1) xs.push(xk);
    xs.push(x1);
    return xs.map(function (x) { return [x, y(x)]; });
  }
  function detalhar(res) {
    var ar = res && res.armadura; if (!ar) return null;
    var D = dep("ConcDetalhe", "./concdetalhe.js"), lista = [], avisos = [], lbs = {}, cob = res.cob;
    function pos(nome, onde, phi, qtd, pts, extra) {
      var f = limpar(pts), cotas = [], i, C = 0;
      for (i = 1; i < f.length; i++) { var v = Math.max(1, Math.round(dist2(f[i - 1], f[i]))); cotas.push(v); C += v; }
      var p = D.criarPos(lista, { elemento: "Escada", tipo: "escada", nome: nome, phi: phi, qtd: qtd, comprimentoCm: C });
      p.onde = onde; p.forma = f; p.cotas = cotas; var k; for (k in extra || {}) p[k] = extra[k];
      lbs[phi] = ancora(phi, res);
      if (pts.falta) avisos.push(p.id + ": faltam " + fmt(pts.falta, 0) + " cm de ancoragem (lb = " + fmt(ancora(phi, res), 0) + " cm) dentro da escada: levar a barra para dentro da viga ou parede do apoio.");
      return p;
    }
    var unidade = "por escada (um lance)", q = [], concreto = 0, forma = 0;
    if (res.tipo === "longitudinal") {
      var g = geometria(res), W = res.largura, nz = quantasNa(W, cob, ar.s), bb = barrasBaixo(g, res, ar.phi);
      bb.forEach(function (l, i) { pos(i ? "embaixo, patamar de cima" : (g.cantoCima ? "embaixo, lance" : "embaixo, corrida"), "baixo", ar.phi, nz, l, { s: ar.s }); });
      var neg = res.negativa, linhasCima = [];
      if (neg) {
        var nn = quantasNa(W, cob, neg.s); linhasCima = barrasCima(g, res, neg.phi);
        linhasCima.forEach(function (l, i) { pos(i === linhasCima.length - 1 ? "em cima, apoio de cima" : (linhasCima.length === 2 ? "em cima, apoio de baixo" : (i ? "em cima, apoio de baixo (lance)" : "em cima, apoio de baixo (patamar)")), "cima", neg.phi, nn, l, { s: neg.s }); });
      }
      var di = res.distribuicao;
      if (di) {
        var pb = aoLongo(barraBaixo(g, cob + ar.phi / 10 + di.phi / 20, res.cos), di.s), pc = [];
        if (neg) { var cc = cob + neg.phi / 10 + di.phi / 20, lg = g.L / 4; pc = aoLongo(linhaCima(g, res, cc, 4, lg), di.s).concat(aoLongo(linhaCima(g, res, cc, g.L - lg, g.L - 4), di.s)); }
        var cd = Math.floor(W - 2 * cob);
        pos("distribuição (atravessada)", "distribuicao", di.phi, pb.length + pc.length, [[0, 0], [cd, 0]], { s: di.s, pontos: pb.concat(pc), nBaixo: pb.length, nCima: pc.length });
      }
      var A = 0, ct = g.contorno, i; for (i = 0; i < ct.length; i++) { var u = ct[i], v = ct[(i + 1) % ct.length]; A += u[0] * v[1] - v[0] * u[1]; }
      A = Math.abs(A) / 2; concreto = A * W / 1e6; forma = (comprimentoDe(g.baixo) * W + res.n * res.e * W + 2 * A) / 1e4;
    } else if (res.tipo === "transversal") {
      unidade = "por metro de escada (medido na rampa)";
      var lv = Math.round(res.L), n1 = Math.ceil(100 / ar.s - 1e-9), dt = res.distribuicao;
      pos("embaixo, na largura", "baixo", ar.phi, n1, [[-Math.max(0, (res.apoio || 14) / 2 - cob), 0], [lv + Math.max(0, (res.apoio || 14) / 2 - cob), 0]], { s: ar.s });
      if (dt) pos("distribuição (ao longo da escada)", "distribuicao", dt.phi, quantasNa(lv, cob, dt.s), [[0, 0], [100, 0]], { s: dt.s });
      concreto = (res.h + res.e * res.cos / 2) * 100 * lv / 1e6;
    } else {
      unidade = "por degrau";
      var lb = ancora(ar.phi, res), livre = Math.round(res.L - cob), pe = Math.max(0, res.h - 2 * cob - ar.phi / 10);
      pos("em cima do degrau, em balanço", "cima", ar.phi, ar.n, pe >= PONTA / 2 ? [[-lb, 0], [livre, 0], [livre, -pe]] : [[-lb, 0], [livre, 0]], { lbNoApoio: lb });
      avisos.push("Cada barra entra " + fmt(lb, 0) + " cm retos dentro da viga ou parede; se o apoio for mais estreito, dobrar a ponta para baixo e completar os " + fmt(lb, 0) + " cm.");
      concreto = res.p * res.h * res.L / 1e6;
    }
    var T = D.tabelaAco(lista), phis = [];
    lista.forEach(function (p) { if (phis.indexOf(p.phi) < 0) phis.push(p.phi); });
    q.push(["Quantidades", unidade], ["Concreto", fmt(concreto, 2) + " m³"]);
    if (forma) q.push(["Fôrma (fundo, espelhos e lados)", fmt(forma, 1) + " m²"]);
    q.push(["Aço sem perdas / com " + fmt(T.perda * 100, 0) + " % de perdas", fmt(T.totalKg, 1) + " / " + fmt(T.totalKgComPerda, 1) + " kg"],
      ["Taxa de aço", fmt(concreto ? T.totalKg / concreto : 0, 0) + " kg/m³"],
      ["Bitolas na obra", phis.sort(function (x, y) { return x - y; }).map(function (x) { return "Ø" + nb(x); }).join(" e ") + " (CA-50)"],
      [res.tipo === "longitudinal" ? "Ancoragem lb (reta, depois do cruzamento)" : "Ancoragem lb (reta)", phis.map(function (x) { return "Ø" + nb(x) + ": " + fmt(ancora(x, res), 0) + " cm"; }).join(" · ")]);
    if (res.entraNoApoio) q.push(["Barras de baixo dentro do apoio, desde a face", "pelo menos " + fmt(res.entraNoApoio, 0) + " cm (há " + fmt(res.apoio - cob, 0) + " cm no apoio de " + fmt(res.apoio, 0) + ")"]);
    return { posicoes: lista, tabela: T, quantitativos: q, avisos: avisos, unidade: unidade, lb: lbs, anguloGraus: Math.acos(res.cos) * 180 / Math.PI };
  }
  function rotuloPos(p) { return p.id + " — " + p.qtd + " Ø" + nb(p.phi) + (p.s ? " c/ " + fmt(p.s, 1) : "") + " — C = " + fmt(p.comprimentoCm, 0); }

  /* ---------------------------------------------------------------- corte com as barras */
  function etiqueta(x, y, id, cor) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="10" fill="#fff" stroke="' + cor + '" stroke-width="1.4"/>' + texto(x, y + 3.6, id, ' text-anchor="middle" font-weight="bold"'); }
  function cota(x1, y1, x2, y2, s) {
    var v = Math.abs(x1 - x2) < 0.5, c = '<path d="M' + r1(x1) + " " + r1(y1) + " L" + r1(x2) + " " + r1(y2) + '" stroke="#5b6773" stroke-width="0.8" fill="none"/>';
    [[x1, y1], [x2, y2]].forEach(function (p) { c += '<path d="M' + r1(p[0] - 3) + " " + r1(p[1] + 3) + " l6 -6" + '" stroke="#5b6773" stroke-width="1" fill="none"/>'; });
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return c + (v ? '<text transform="translate(' + r1(mx - 5) + " " + r1(my) + ') rotate(-90)" font-family="Arial, sans-serif" font-size="11" fill="#1d2733" text-anchor="middle">' + s + "</text>" : texto(mx, my - 4, s));
  }
  function corPos(p) { return p.onde === "baixo" ? "#c0392b" : (p.onde === "cima" ? "#1b4f8a" : "#2e7d32"); }
  function concretoSvg(g, pts) { return '<polygon points="' + pts(g.contorno) + '" fill="#e3e8ee" stroke="#1d2733" stroke-width="1.2"/>'; }

  function corteLongitudinal(res) {
    var g = geometria(res), det = detalhar(res), k = Math.min(820 / g.L, 480 / (g.H + res.h)), ML = 66, MR = 86, MT = 50;
    var W = g.L * k + ML + MR, alt = (g.H + res.h) * k, legenda = det ? det.posicoes : [], Hh = MT + alt + 78 + legenda.length * 16 + 22;
    function X(x) { return ML + x * k; }
    function Y(y) { return MT + (g.H + res.h - y) * k; }
    function pts(l) { return l.map(function (q) { return r1(X(q[0])) + "," + r1(Y(q[1])); }).join(" "); }
    var c = concretoSvg(g, pts);
    /* o apoio inteiro, para se ver a barra entrando nele */
    [[0, g.baixo[0][1]], [g.L, g.baixo[g.baixo.length - 1][1]]].forEach(function (s) { var w = g.meioApoio; c = '<rect x="' + r1(X(s[0] - w)) + '" y="' + r1(Y(s[0] ? g.H + res.h : (res.a > 0 ? res.h : s[1] + res.h / res.cos))) + '" width="' + r1(2 * w * k) + '" height="' + r1(((s[0] ? g.H + res.h : (res.a > 0 ? res.h : s[1] + res.h / res.cos)) - s[1] + 16) * k) + '" fill="#b9c3ce" stroke="#1d2733" stroke-width="0.8"/>' + c; });
    var tags = [];
    (det ? det.posicoes : []).forEach(function (p) {
      var cor = corPos(p);
      if (p.onde === "distribuicao") {
        p.pontos.forEach(function (q) { c += '<circle cx="' + r1(X(q[0])) + '" cy="' + r1(Y(q[1])) + '" r="2.6" fill="' + cor + '"/>'; });
        var m = p.pontos[Math.floor(p.nBaixo / 2)]; tags.push({ de: [X(m[0]), Y(m[1])], x: X(m[0]) + 16, y: Y(m[1]) + 46, id: p.id, cor: cor });
        return;
      }
      c += '<polyline fill="none" stroke="' + cor + '" stroke-width="2.2" stroke-linejoin="round" points="' + pts(p.forma) + '"/>';
      var i, iM = 1, dM = 0; for (i = 1; i < p.forma.length; i++) { var d = dist2(p.forma[i - 1], p.forma[i]); if (d > dM) { dM = d; iM = i; } }
      var a = p.forma[iM - 1], b = p.forma[iM], t = p.onde === "baixo" ? 0.62 : 0.5, mx = a[0] + (b[0] - a[0]) * t, my = a[1] + (b[1] - a[1]) * t;
      tags.push({ de: [X(mx), Y(my)], x: X(mx) + (p.onde === "baixo" ? 14 : -10), y: Y(my) + (p.onde === "baixo" ? 34 : -32), id: p.id, cor: cor });
    });
    tags.sort(function (u, v) { return u.x - v.x; });
    tags.forEach(function (t, i) {
      var j; for (j = 0; j < i; j++) if (Math.abs(tags[j].x - t.x) < 24 && Math.abs(tags[j].y - t.y) < 22) t.x = tags[j].x + 25;
      c += '<path d="M' + r1(t.de[0]) + " " + r1(t.de[1]) + " L" + r1(t.x) + " " + r1(t.y) + '" stroke="' + t.cor + '" stroke-width="0.8" fill="none"/>' + etiqueta(t.x, t.y, t.id, t.cor);
    });
    /* cotas: patamares e lance embaixo, altura e espessura do lado */
    var yc = Y(0) + 46, xs = [0]; if (res.a > 0) xs.push(res.a); if (res.b > 0) xs.push(res.a + g.L1); xs.push(g.L);
    var i; for (i = 1; i < xs.length; i++) c += cota(X(xs[i - 1]), yc, X(xs[i]), yc, fmt(xs[i] - xs[i - 1], 0));
    if (xs.length > 2) c += cota(X(0), yc + 20, X(g.L), yc + 20, fmt(g.L, 0) + " (eixo a eixo dos apoios)");
    c += cota(X(g.L + g.meioApoio) + 24, Y(g.H + res.h), X(g.L + g.meioApoio) + 24, Y(res.h), fmt(g.H, 0) + " (" + res.n + " × " + fmt(res.e, 1) + ")");
    c += cota(X(-g.meioApoio) - 14, Y(res.h), X(-g.meioApoio) - 14, Y(0), "h " + fmt(res.h, 0));
    c += texto(ML, 20, "Espelho " + fmt(res.e, 1) + " × piso " + fmt(res.p, 1) + " cm · largura " + fmt(res.largura, 0) + " cm · cobrimento " + fmt(res.cob, 1) + " cm · dobras no ângulo da escada, " + fmt(det ? det.anguloGraus : Math.acos(res.cos) * 180 / Math.PI, 0) + "°", ' text-anchor="start"');
    var yl = yc + (xs.length > 2 ? 42 : 24);
    legenda.forEach(function (p) { c += '<rect x="' + ML + '" y="' + r1(yl - 9) + '" width="10" height="10" fill="' + corPos(p) + '"/>' + texto(ML + 16, yl, rotuloPos(p) + " cm · " + p.nome, ' text-anchor="start"'); yl += 16; });
    return svg(W, Math.max(Hh, yl + 6), c, "Corte da escada");
  }

  /* o ponto da barra a `lb` do cruzamento, andando para a ponta mais próxima; null se a barra não passa ali */
  function depoisDoCruzamento(forma, x, lb) {
    var i, melhor = null, ac = 0, total = comprimentoDe(forma);
    for (i = 1; i < forma.length; i++) {
      var a = forma[i - 1], b = forma[i], d = dist2(a, b), t = d ? Math.max(0, Math.min(1, ((x[0] - a[0]) * (b[0] - a[0]) + (x[1] - a[1]) * (b[1] - a[1])) / (d * d))) : 0;
      var e = dist2(x, [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
      if (!melhor || e < melhor.e) melhor = { e: e, s: ac + t * d };
      ac += d;
    }
    if (!melhor || melhor.e > 6) return null;
    var alvo = melhor.s > total / 2 ? melhor.s + lb : melhor.s - lb; if (alvo < -1 || alvo > total + 1) return null;
    alvo = Math.max(0, Math.min(total, alvo)); ac = 0;
    for (i = 1; i < forma.length; i++) {
      var p = forma[i - 1], q = forma[i], L = dist2(p, q);
      if (ac + L >= alvo - 1e-9 || i === forma.length - 1) { var u = L ? (alvo - ac) / L : 0, dx = (q[0] - p[0]) / (L || 1), dy = (q[1] - p[1]) / (L || 1); return { p: [p[0] + u * (q[0] - p[0]), p[1] + u * (q[1] - p[1])], n: dy > 0 || (dy === 0 && dx < 0) ? [-dy, dx] : [dy, -dx] }; }
      ac += L;
    }
    return null;
  }

  /* os dois cantos reentrantes, ampliados: é onde a escada trinca quando a barra é dobrada junto da face */
  function encontros(res) {
    var g = geometria(res), det = detalhar(res); if (!det) return null;
    var c2 = res.cob + res.armadura.phi / 20, quadros = [];
    var bx = noLance(g, res, c2, false);
    if (g.cantoCima) quadros.push({ titulo: "Lance com o patamar de cima: barras de baixo cruzadas", x: bx.x(g.H + c2), y: g.H + c2, onde: "baixo", phi: res.armadura.phi });
    if (res.a > 0 && res.negativa) {
      var cn = res.cob + res.negativa.phi / 20, xq = noLance(g, res, cn, true).x(res.h - cn);
      if (g.L / 4 > xq - ancora(res.negativa.phi, res)) quadros.push({ titulo: "Patamar de baixo com o lance: barras de cima cruzadas", x: xq, y: res.h - cn, onde: "cima", phi: res.negativa.phi });
    }
    if (!quadros.length) return null;
    var LQ = 400, AQ = 300, c = "";
    quadros.forEach(function (q, i) {
      var lb = det.lb[q.phi] || ancora(q.phi, res), janela = Math.max(100, 2.4 * lb), k = LQ / janela, altJ = AQ / k;
      var x0 = q.x - janela / 2, yTopo = q.y + altJ / 2, ox = 10 + i * (LQ + 20);
      function X(x) { return r1((x - x0) * k); }
      function Y(y) { return r1((yTopo - y) * k); }
      function pts(l) { return l.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" "); }
      var d = concretoSvg(g, pts);
      det.posicoes.forEach(function (p) {
        if (p.onde === "distribuicao") p.pontos.forEach(function (z) { d += '<circle cx="' + X(z[0]) + '" cy="' + Y(z[1]) + '" r="3.2" fill="#2e7d32"/>'; });
        else d += '<polyline fill="none" stroke="' + corPos(p) + '" stroke-width="2.6" stroke-linejoin="round" points="' + pts(p.forma) + '"/>';
      });
      det.posicoes.forEach(function (p) {
        if (p.onde !== q.onde) return;
        var m = depoisDoCruzamento(p.forma, [q.x, q.y], lb); if (m) d += '<path d="M' + X(m.p[0] - m.n[0] * 6 / k) + " " + Y(m.p[1] - m.n[1] * 6 / k) + " L" + X(m.p[0] + m.n[0] * 6 / k) + " " + Y(m.p[1] + m.n[1] * 6 / k) + '" stroke="#1d2733" stroke-width="1.6"/>' + texto(+X(m.p[0]) + m.n[0] * 16, +Y(m.p[1]) - m.n[1] * 16 + 4, "lb " + fmt(lb, 0));
      });
      d += '<circle cx="' + X(q.x) + '" cy="' + Y(q.y) + '" r="7" fill="none" stroke="#1d2733" stroke-width="1.2" stroke-dasharray="3 2"/>';
      c += '<svg x="' + ox + '" y="30" width="' + LQ + '" height="' + AQ + '" viewBox="0 0 ' + LQ + " " + AQ + '">' + d +
        texto(LQ / 2, AQ - 26, "No círculo as duas se cruzam: cada uma segue reta") + texto(LQ / 2, AQ - 11, "pelo menos lb = " + fmt(lb, 0) + " cm além dele (Ø" + nb(q.phi) + ")") + "</svg>";
      c += '<rect x="' + ox + '" y="30" width="' + LQ + '" height="' + AQ + '" fill="none" stroke="#c5cdd6"/>' + texto(ox + LQ / 2, 20, q.titulo, ' text-anchor="middle" font-weight="bold"');
    });
    return svg(20 + quadros.length * (LQ + 20) - 20, AQ + 40, c, "Encontros do lance com os patamares");
  }

  /* cada posição sozinha, com as cotas de dobra: é a folha que vai para a bancada do armador */
  function ferros(res) {
    var det = detalhar(res); if (!det) return null;
    var larg = 0; det.posicoes.forEach(function (p) { var xs = p.forma.map(function (q) { return q[0]; }); larg = Math.max(larg, Math.max.apply(null, xs) - Math.min.apply(null, xs)); });
    var k = Math.min(2.2, 560 / (larg || 1)), M = 40, W = 560 + 2 * M + 60, y = 10, c = "";
    det.posicoes.forEach(function (p) {
      var xs = p.forma.map(function (q) { return q[0]; }), ys = p.forma.map(function (q) { return q[1]; });
      var x0 = Math.min.apply(null, xs), y1 = Math.max.apply(null, ys), y0 = Math.min.apply(null, ys), alt = Math.max(10, (y1 - y0) * k);
      y += 16; c += etiqueta(16, y - 4, p.id, corPos(p)) + texto(32, y, p.qtd + " Ø" + nb(p.phi) + " mm " + p.aco + " · C = " + fmt(p.comprimentoCm, 0) + " cm cada · " + p.nome, ' text-anchor="start" font-weight="bold"');
      y += 26;
      var P = p.forma.map(function (q) { return [M + (q[0] - x0) * k, y + (y1 - q[1]) * k]; });
      c += '<polyline fill="none" stroke="' + corPos(p) + '" stroke-width="2.6" stroke-linejoin="round" points="' + P.map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '"/>';
      var i; for (i = 1; i < P.length; i++) {
        var a = P[i - 1], b = P[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
        if (Math.abs(dx) < 1) c += texto(mx + (i === 1 ? -5 : 5), my + 4, fmt(p.cotas[i - 1], 0), i === 1 ? ' text-anchor="end"' : ' text-anchor="start"');
        else { var nx = dy / L, ny = -dx / L; if (ny > 0) { nx = -nx; ny = -ny; } c += texto(mx + nx * 10, my + ny * 10, fmt(p.cotas[i - 1], 0)); }
      }
      y += alt + 14;
      c += '<line x1="4" y1="' + r1(y) + '" x2="' + r1(W - 4) + '" y2="' + r1(y) + '" stroke="#dde2e8"/>'; y += 4;
    });
    c += texto(8, y + 14, "Medidas em cm, no eixo da barra. Pino de dobramento: 5 vezes a bitola.", ' text-anchor="start"'); y += 22;
    return svg(W, y, c, "Ferros dobrados, um por um");
  }

  /* corte na largura (transversal) ou o degrau em balanço */
  function corteLargura(res) {
    var balanco = res.tipo === "degraus", L = res.L, h = res.h, k = 420 / L, M = 50, W = 420 + 2 * M, Y0 = 50, esp = Math.max(14, h * k), Hh = Y0 + esp + 80;
    var c = '<rect x="' + M + '" y="' + Y0 + '" width="420" height="' + r1(esp) + '" fill="#dbe2ea" stroke="#1d2733"/>';
    c += '<rect x="' + (M - 18) + '" y="' + (Y0 - 14) + '" width="18" height="' + r1(esp + 40) + '" fill="#8b97a6"/>';
    if (!balanco) c += '<rect x="' + (M + 420) + '" y="' + (Y0 - 14) + '" width="18" height="' + r1(esp + 40) + '" fill="#8b97a6"/>';
    var ar = res.armadura, y = balanco ? Y0 + esp * res.cob / h : Y0 + esp - esp * res.cob / h;
    if (ar) c += '<line x1="' + (M - (balanco ? 16 : 6)) + '" y1="' + r1(y) + '" x2="' + (M + 420 + (balanco ? -6 : 6)) + '" y2="' + r1(y) + '" stroke="#c0392b" stroke-width="2.5"/>' +
      texto(M + 210, balanco ? Y0 - 8 : Y0 + esp + 18, balanco ? ar.n + " Ø" + nb(ar.phi) + " em cima, em cada degrau" : "Ø" + nb(ar.phi) + " c/ " + fmt(ar.s, 1) + " (embaixo, na largura)");
    if (balanco) c += '<line x1="' + (M + 420) + '" y1="10" x2="' + (M + 420) + '" y2="' + (Y0 - 4) + '" stroke="#1d2733"/><polygon points="' + (M + 420) + "," + Y0 + " " + (M + 415) + "," + (Y0 - 10) + " " + (M + 425) + "," + (Y0 - 10) + '" fill="#1d2733"/>' + texto(M + 410, 20, "2,5 kN", ' text-anchor="end"');
    c += texto(M + 210, Hh - 30, (balanco ? "Balanço " : "Vão ") + fmt(L / 100, 2) + " m · " + (balanco ? "degrau " + fmt(res.p, 0) + " × " + fmt(h, 0) + " cm" : "laje " + fmt(h, 0) + " cm"));
    if (res.distribuicao) c += texto(M + 210, Hh - 12, "Distribuição (ao longo da escada): Ø" + nb(res.distribuicao.phi) + " c/ " + fmt(res.distribuicao.s, 1));
    return svg(W, Hh, c, balanco ? "Degrau em balanço" : "Corte na largura");
  }

  /* diagrama de momento de cálculo */
  function momento(res) {
    var L = res.L / 100, pts = [], i, n = 60, max = res.M, balanco = res.tipo === "degraus";
    var W = 520, Hh = 190, M0 = 40, k = (W - 2 * M0) / L, ky = 110 / (max || 1);
    for (i = 0; i <= n; i++) {
      var x = L * i / n, m;
      if (balanco) m = max * Math.pow((L - x) / L, res.ponta ? 1 : 2);
      else if (res.tipo === "transversal") m = 4 * max * x * (L - x) / (L * L);
      else {
        var Ra = 0, tot = 0; res.trechos.forEach(function (t) { var Q = 1.4 * t.p * (t.x1 - t.x0); tot += Q; Ra += Q * (L - (t.x0 + t.x1) / 2) / L; });
        m = Ra * x; res.trechos.forEach(function (t) { var u = Math.min(t.x1, x) - t.x0; if (u > 0) m -= 1.4 * t.p * u * (x - t.x0 - u / 2); });
      }
      pts.push(r1(M0 + x * k) + "," + r1(40 + (balanco ? -m : m) * ky + (balanco ? 110 : 0)));
    }
    var eixo = balanco ? 150 : 40;
    var c = '<polygon points="' + M0 + "," + eixo + " " + pts.join(" ") + " " + (W - M0) + "," + eixo + '" fill="#cfe0f3" stroke="#1b4f8a"/><line x1="' + M0 + '" y1="' + eixo + '" x2="' + (W - M0) + '" y2="' + eixo + '" stroke="#1d2733"/>';
    c += texto(W / 2, 20, "Momento de cálculo: máximo " + fmt(max, 2) + (balanco ? " kN·m por degrau" : " kN·m por metro"));
    return svg(W, Hh, c, "Momento fletor");
  }

  function figuras(res) {
    var out = [res.tipo === "longitudinal" ? { titulo: "Corte com as barras", svg: corteLongitudinal(res) } : { titulo: res.tipo === "degraus" ? "Degrau engastado" : "Corte na largura", svg: corteLargura(res) }];
    var f = ferros(res); if (f) out.push({ titulo: "Ferros dobrados, um por um", svg: f });
    var e = res.tipo === "longitudinal" ? encontros(res) : null; if (e) out.push({ titulo: "Dobras nos encontros (contra a trinca)", svg: e });
    out.push({ titulo: "Diagrama de momento", svg: momento(res) });
    return out;
  }

  var ConcEscadaDesenho = { geometria: geometria, yBaixo: yBaixo, barraBaixo: barraBaixo, barrasBaixo: barrasBaixo, barrasCima: barrasCima, detalhar: detalhar, ancora: ancora, ferros: ferros, encontros: encontros, figuras: figuras, corteLongitudinal: corteLongitudinal, corteLargura: corteLargura, momento: momento };
  global.ConcEscadaDesenho = ConcEscadaDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcEscadaDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
