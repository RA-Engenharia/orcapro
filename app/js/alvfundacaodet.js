/* =====================================================================
 * alvfundacaodet.js — O DETALHAMENTO DA ARMAÇÃO DA FUNDAÇÃO DA ALVENARIA (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026), com o memorial e o caderno dele na mão: "detalhamento da viga, quando for bloco, viga baldrame, mostrando toda
 * a armação em desenho técnico, aquela mesma configuração que a gente já tem". O cálculo (js/alvfundacao.js) dá "2 Ø 10 embaixo"; a obra precisa
 * da barra: quantas, com que comprimento, onde dobra, onde emenda. Aqui o resultado vira POSIÇÕES (N1, N2…) no mesmo formato da viga de concreto
 * do sistema (js/concdetalhe.js), que o js/alvarmacao.js desenha e o js/bimarmadura.js mostra em 3D: papel e modelo saem da mesma lista.
 *
 *   detalhar(R, ctx) → { ok, tipo, vigas: [v], sapatas: [v], blocos: [B], radier: { posicoes, faixas, contorno }, avisos }
 *     ctx.esperas = { "<id da parede>": [{ s (m, no eixo da parede), n, fi }] }  os furos com graute da 1ª fiada
 *     v (cm, x = 0 no começo do concreto) = { nome, b, h, L, cob, posicoes, contorno, apoiosMeio, cortes, arranques, entrada, arm }
 *     B = { nomes, nome, A, B, h, estacas, e, dE, posicoes, arm }  (cm); blocos iguais saem uma vez só, com a lista de nomes
 *   elementos(det) → [{ titulo, posicoes, vol }]: a lista para a tabela de aço (bloco repetido entra com a quantidade de todos)
 *
 * ⚠ A BARRA vai até a face de fora da viga que cruza (não para na face do concreto da própria viga): é o que amarra o canto.
 * ⚠ BARRA DE 12 m: passou disso, emenda por traspasse com todas as barras no mesmo lugar (α0t da NBR 6118 9.5.2.2.1 para mais de 50%): a de baixo
 *   sobre o bloco, a de cima no meio do vão, onde cada uma trabalha menos.
 * Teste: node tools/test-alvfundacaodet.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function CV() { return dep("ConcViga", "./concviga.js"); }
  function BA() { return dep("BimArmadura", "./bimarmadura.js"); }
  function AF() { return dep("AlvFundacao", "./alvfundacao.js"); }
  var BARRA = 1200;   /* cm: a barra comercial */
  function sobe5(v) { return Math.ceil(v / 5 - 1e-6) * 5; }
  function aco(f) { return f <= 5 ? "CA-60" : "CA-50"; }
  function area(f) { return Math.PI * f * f / 400; }

  function traspasse(phi, mat, ma) { return sobe5(CD().traspasseTracionada(phi, mat, 100, { aderencia: ma ? "ma" : "boa" }).l0t); }
  function gancho90(phi) { return sobe5(CD().ganchoTracao(phi, 90)); }

  /* uma linha de barras de x0 a x1 (cm), com ganchos nas pontas e, passando de 12 m, emendada nos lugares preferidos (cands = centro da emenda) */
  function corrida(o) {
    var out = [], x0 = o.x0, x1 = o.x1, ge = num(o.gE, 0), gd = num(o.gD, 0), cs = [], i, guarda = 0;
    if (x1 - x0 + ge + gd > BARRA) {
      while (guarda++ < 40) {
        var ini = cs.length ? cs[cs.length - 1] - o.l0 / 2 : x0, g = cs.length ? 0 : ge, resta = x1 - ini + g + gd; if (resta <= BARRA + 1e-6) break;
        var lim = ini + BARRA - g - o.l0 / 2, bons = arr(o.cands).filter(function (c) { return c <= lim + 1e-6 && c > ini + o.l0 + 100; });
        cs.push(bons.length ? bons[bons.length - 1] : lim);
      }
    }
    for (i = 0; i <= cs.length; i++) {
      var a = i ? cs[i - 1] - o.l0 / 2 : x0, b = i < cs.length ? cs[i] + o.l0 / 2 : x1, gs = [];
      if (!i && ge) gs.push({ lado: "esq", angulo: 90, pontaCm: ge }); if (i === cs.length && gd) gs.push({ lado: "dir", angulo: 90, pontaCm: gd });
      out.push({ tipo: o.tipo, nome: o.nome, phi: o.phi, aco: aco(o.phi), qtd: o.qtd, comprimentoCm: Math.round(b - a) + (gs.length ? gs.reduce(function (s, q) { return s + q.pontaCm; }, 0) : 0), trecho: [a, b], ganchos: gs });
    }
    return out;
  }
  function numera(pos, elem) { var D = CD(); pos.forEach(function (p, i) { p.id = "N" + (i + 1); p.elemento = elem; p.totalM = p.qtd * p.comprimentoCm / 100; p.kg = p.totalM * D.massaLinear(p.phi); }); return pos; }

  /* os blocos embaixo da viga: { x (cm no desenho), larg (cm, no sentido da viga), nome } */
  function blocosDa(R, p) {
    var u = [(p.b1[0] - p.a[0]) / (p.L || 1), (p.b1[1] - p.a[1]) / (p.L || 1)];
    return arr(p.apoios).map(function (s) {
      var q = [p.a[0] + u[0] * s, p.a[1] + u[1] * s], m = null, dm = 0.36; arr(R.blocos).forEach(function (b) { var d = Math.sqrt(Math.pow(b.p[0] - q[0], 2) + Math.pow(b.p[1] - q[1], 2)); if (d < dm) { dm = d; m = b; } });
      return { x: (s + p.e0) * 100, larg: (m ? (Math.abs(m.dir[0] * u[0] + m.dir[1] * u[1]) > 0.7 ? m.A : m.B) : p.b) * 100, nome: m ? m.nome : "" };
    }).sort(function (a, b) { return a.x - b.x; });
  }
  /* até onde vai a barra: a face de fora da peça que cruza (larg), ou o fim do próprio concreto */
  function pontaDe(e, larg, cob, max) { return e >= 0 ? cob : -Math.min(larg - cob, max || 1e9); }
  function larguraQueCruza(p, k) { return p[k] >= 0 ? 0 : 2 * Math.abs(p[k]) * 100; }

  /* O FURO DO ENCONTRO É DE DUAS PAREDES E O FERRO É UM SÓ. Ele fica na primeira peça que passa embaixo dele: na outra, o furo pode cair fora da ponta. Antes ficava
     sempre com a primeira parede da lista e, caindo fora, sumia calado (casa em L: 41 esperas para 49 furos, justo as do canto, revisão de 27/12/2026). */
  function repartir(R, mapa) {
    var o = {}, por = {}, pcs = R.tipo === "radier" ? arr(R.paredes).map(function (w) { return { id: w.id, e0: 0, e1: 0, L: w.L, solta: true }; }) : arr(R.pecas), lista = [], total = 0;
    pcs.forEach(function (p) {
      o[p.id] = o[p.id] || []; var T = (p.L + p.e0 + p.e1) * 100;
      arr((mapa || {})[p.id]).forEach(function (e, i) { var x = (e.s + p.e0) * 100, fora = p.solta ? (x < 0 ? -x : Math.max(0, x - T)) : (x < 2 ? 2 - x : Math.max(0, x - T + 2)), ch = e.ch || p.id + "#" + i, c = { p: p, e: e, fora: fora, T: T }; if (!por[ch]) { por[ch] = c; lista.push(ch); } else if (fora < por[ch].fora - 1e-6) por[ch] = c; });
    });
    lista.forEach(function (ch) { var c = por[ch], e = { s: c.e.s, n: c.e.n, fi: c.e.fi }; if (c.fora > 0 && !c.p.solta) { var x = (e.s + c.p.e0) * 100; e.s = Math.max(6, Math.min(c.T - 6, x)) / 100 - c.p.e0; } o[c.p.id].push(e); total += e.n || 1; });
    o._total = total; return o;
  }
  function esperas(L, p, cob, hc, enterrada, mat) {   /* uma posição por bitola: gancho no fundo, a altura da viga, a parede enterrada e a emenda com o ferro da parede */
    var por = {}, xs = []; arr(L).forEach(function (q) { var x = (q.s + p.e0) * 100, k = q.fi; xs.push(x); por[k] = por[k] || { n: 0, xs: [] }; por[k].n += q.n || 1; por[k].xs.push({ x: x, n: q.n || 1 }); });
    return { xs: xs, pos: Object.keys(por).map(function (k) { var fi = Number(k), g = gancho90(fi), e = Math.max(40, sobe5(CD().traspasseTracionada(fi, mat, 100, {}).l0t)); return { tipo: "arranque", nome: "Espera do graute", phi: fi, aco: aco(fi), qtd: por[k].n, comprimentoCm: Math.round(g + hc - cob + enterrada + e), ganchos: [{ angulo: 90, pontaCm: g }], xs: por[k].xs, sobe: enterrada + e }; }) };
  }
  function estriboV(b, h, cob, phi, s, comp, x0) {
    var D = CD(), n = Math.max(2, Math.ceil(comp / s - 1e-6) + 1), g = D.ganchoEstribo(phi, 135);
    return { tipo: "estribo", nome: "Estribo", phi: phi, aco: aco(phi), qtd: n, comprimentoCm: Math.round(D.comprimentoEstribo(b, h, cob, phi, 135)), s: s, zonas: [{ nome: "viga inteira", x0: x0, len: comp, n: n }], ganchos: [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] };
  }

  /* ---------------------------------------------------------------- VIGA BALDRAME */
  function viga(R, p, ctx, mat, avisos) {
    if (!p.inf || !p.sup || !p.estribo) return null; var cob = num((R.op || {}).cob, 4), b = p.b * 100, h = p.h * 100, T = (p.L + p.e0 + p.e1) * 100, ap = blocosDa(R, p), meio = ap.slice(1).map(function (a, i) { return (a.x + ap[i].x) / 2; });
    var xi = pontaDe(p.e0, larguraQueCruza(p, "e0"), cob), xf = T - pontaDe(p.e1, larguraQueCruza(p, "e1"), cob), gi = gancho90(p.inf.phi), gs = Math.max(gancho90(p.sup.phi), Math.min(sobe5(3.5 * p.sup.phi), Math.floor(h - 2 * cob))), pos;
    /* o ferro de baixo entra no bloco da ponta até a face de fora dele: é lá que ele ancora (o fundo da viga fica sempre dentro do bloco) */
    var bi = ap.length ? Math.min(xi, ap[0].x - ap[0].larg / 2 + cob) : xi, bf = ap.length ? Math.max(xf, ap[ap.length - 1].x + ap[ap.length - 1].larg / 2 - cob) : xf;
    pos = corrida({ x0: bi, x1: bf, gE: gi, gD: gi, qtd: p.inf.n, phi: p.inf.phi, tipo: "inferior", nome: "Ferro de baixo", l0: traspasse(p.inf.phi, mat, false), cands: ap.map(function (a) { return a.x; }) })
      .concat(corrida({ x0: xi, x1: xf, gE: gs, gD: gs, qtd: p.sup.n, phi: p.sup.phi, tipo: "superior", nome: "Ferro de cima", l0: traspasse(p.sup.phi, mat, h > 30), cands: meio }));
    pos = pos.filter(function (q) { return q.tipo === "superior"; }).concat(pos.filter(function (q) { return q.tipo !== "superior"; }));
    if (h > 60) {   /* viga alta: ferro nas laterais, 0,10% de b·h em cada face, a até 20 cm (NBR 6118 17.3.5.2.3) */
      var nf = Math.max(Math.ceil(0.001 * b * h / area(6.3) - 1e-9), Math.ceil((h - 2 * cob) / 20) - 1); pos = pos.concat(corrida({ x0: cob, x1: T - cob, qtd: 2 * nf, phi: 6.3, tipo: "pele", nome: "Ferro das laterais", l0: traspasse(6.3, mat, false), cands: [] }));
    }
    pos.push(estriboV(b, h, cob, p.estribo.phi, p.estribo.s, T - 10, 5));
    var es = esperas((ctx.esperas || {})[p.id], p, cob, h, num(R.prof, 0) * 100, mat); pos = pos.concat(es.pos); numera(pos, "viga " + p.nome);
    /* a ponta no bloco do canto: o tirante da biela, metade do cortante (al = d), tem de caber no pedaço de ferro que passa da face do bloco */
    [[ap[0], 1], [ap[ap.length - 1], -1]].forEach(function (q) {
      var a = q[0]; if (!a) return; var disp = q[1] > 0 ? a.x + a.larg / 2 - bi : bf - (a.x - a.larg / 2), As = Math.min(p.inf.As, Math.max(1.4 * p.V / mat.fyd, p.inf.As / 3)), nec = CV().ancoragemNecessaria(p.inf.phi, mat, As, p.inf.As, { aderencia: "boa", gancho: true }).lbNec;
      if (nec > disp + 0.5) avisos.push("Viga " + p.nome + ": o ferro de baixo precisa de " + br(nec, 0) + " cm dentro do bloco da ponta e tem " + br(Math.max(0, disp), 0) + ". Usar bitola menor ou bloco maior.");
    });
    var vaos = ap.slice(1).map(function (a, i) { return { x: (a.x + ap[i].x) / 2, l: a.x - ap[i].x }; }).sort(function (x, y) { return y.l - x.l; }), xc = vaos.length ? vaos[0].x : T / 2;
    var v = { id: p.id, nome: "VB-" + p.nome, parede: p.nome, b: b, h: h, L: T, cob: cob, larg: { esq: 0, dir: 0 }, posicoes: pos, entrada: { phiEstribo: p.estribo.phi }, contorno: { x0: 0, x1: T }, apoiosMeio: ap, cortes: [["A", xc]], arranques: es.xs, arranqueAlt: es.pos.length ? es.pos[0].sobe : 0, tipoPeca: "baldrame" };
    v.arm = armViga(v, es.pos, cob, h); return v;
  }
  function armEsperas(l, T, cob, zc) {
    var A = BA(), it = []; l.forEach(function (p) { var g = p.ganchos[0].pontaCm * 10, y = (cob + 1) * 10; p.xs.forEach(function (q) { for (var i = 0; i < q.n; i++) { var x = (q.x - T / 2) * 10 + (q.n > 1 ? (i - (q.n - 1) / 2) * 40 : 0); it.push(A.item(p.phi, "A", [[x + g, y, zc || 0], [x, y, zc || 0], [x, y + (p.comprimentoCm * 10 - g), zc || 0]])); } }); }); return it;
  }
  function armViga(v, es, cob) { var A = BA(), V = dep("AlvVergaConc", "./alvvergaconc.js"); if (!A || !V) return ""; return A.juntar([V.armadura(v, v.L / 2)].concat(armEsperas(es, v.L, cob, 0))); }

  /* ---------------------------------------------------------------- SAPATA CORRIDA */
  function sapata(R, p, ctx, mat) {
    var l = p.longo || {}; if (!p.principal || !p.principal.ok || !l.inf || !l.inf.ok || !l.sup || !l.sup.ok) return null;
    var cob = num((R.op || {}).cob, 4), b = p.A * 100, h = p.h * 100, T = (p.L + p.e0 + p.e1) * 100, pt = Math.min(10, h - 2 * cob);
    function linha(q, tipo, nome) { var ma = tipo === "superior" && h > 30, e = (ma ? 6.5 : 4.5) * q.phi;   /* ferro de cima em peça de mais de 30 cm: má aderência (NBR 6118 9.3.1) */
       return corrida({ x0: pontaDe(p.e0, larguraQueCruza(p, "e0"), cob, e), x1: T - pontaDe(p.e1, larguraQueCruza(p, "e1"), cob, e), qtd: q.n, phi: q.phi, tipo: tipo, nome: nome, l0: traspasse(q.phi, mat, ma), cands: [] }); }
    var comp = T - 2 * cob, s = p.principal.s, n = Math.max(2, Math.ceil(comp / s - 1e-6) + 1), pos = linha(l.sup, "superior", "Corrido em cima").concat(linha(l.inf, "inferior", "Corrido embaixo"));
    pos.push({ tipo: "estribo", nome: "Ferro atravessado", phi: p.principal.phi, aco: aco(p.principal.phi), qtd: n, comprimentoCm: Math.round(b - 2 * cob + 2 * pt), s: s, zonas: [{ nome: "sapata inteira", x0: cob, len: comp, n: n }], ganchos: [{ angulo: 90, pontaCm: pt }, { angulo: 90, pontaCm: pt }] });
    var es = esperas((ctx.esperas || {})[p.id], p, cob, h, num(R.prof, 0) * 100, mat); pos = pos.concat(es.pos); numera(pos, "sapata " + p.nome);
    var v = { id: p.id, nome: "SC-" + p.nome, parede: p.nome, b: b, h: h, L: T, cob: cob, larg: { esq: 0, dir: 0 }, posicoes: pos, entrada: { phiEstribo: p.principal.phi }, forma: "u", contorno: { x0: 0, x1: T }, apoiosMeio: [], cortes: [["A", T / 2]], arranques: es.xs, arranqueAlt: es.pos.length ? es.pos[0].sobe : 0, tipoPeca: "corrida" };
    v.arm = armSapata(v, es.pos); return v;
  }
  function armSapata(v, es) {
    var A = BA(); if (!A) return ""; var it = [], W = v.b * 10, h = v.h * 10, c = v.cob * 10, x = function (q) { return (q - v.L / 2) * 10; };
    v.posicoes.forEach(function (p) {
      var f = p.phi; if (p.tipo === "estribo") { var g = p.ganchos[0].pontaCm * 10, z = W / 2 - c - f / 2, y = c + f / 2, q = p.zonas[0]; it.push(A.item(f, "L", [[x(q.x0), y + g, -z], [x(q.x0), y, -z], [x(q.x0), y, z], [x(q.x0), y + g, z]], [[q.n, q.len * 10 / (q.n - 1), 0, 0]])); return; }
      if (p.tipo === "arranque") return; var emb = p.tipo === "inferior", fT = v.entrada.phiEstribo, zz = W / 2 - c - fT - f / 2, yy = emb ? c + fT + f / 2 : h - c - f / 2, pa = p.qtd > 1 ? 2 * zz / (p.qtd - 1) : 0;
      it.push(A.item(f, emb ? "L" : "S", [[x(p.trecho[0]), yy, p.qtd > 1 ? -zz : 0], [x(p.trecho[1]), yy, p.qtd > 1 ? -zz : 0]], [[p.qtd, 0, 0, pa]]));
    });
    return A.juntar(it.concat(armEsperas(es, v.L, v.cob, 0)));
  }

  /* ---------------------------------------------------------------- BLOCO SOBRE ESTACAS (medidas em cm) */
  function bloco(R, q) {
    var D = CD(), A0 = BA(), cob = num((R.op || {}).cob, 4), A = q.A * 100, B = q.B * 100, h = q.h * 100, pos = [], it = [], g, W = A - 2 * cob, Z = B - 2 * cob, H = h - 2 * cob;
    function fechado(a, b, phi) { return Math.round(2 * (a + b) + 2 * D.ganchoEstribo(phi, 135)); }
    function deitado(phi, n, y0, y1) { var x = (W * 10 - phi) / 2, z = (Z * 10 - phi) / 2, gg = 35; if (A0) it.push(A0.item(phi, "E", [[-x + gg, y0, -z + gg], [-x, y0, -z], [x, y0, -z], [x, y0, z], [-x, y0, z], [-x, y0, -z], [-x + gg, y0 + phi, -z + gg]], [[n, 0, n > 1 ? (y1 - y0) / (n - 1) : 0, 0]])); }
    function emPeX(phi, n) { if (!A0) return; var x = W * 5 - phi / 2; it.push(A0.estribo(phi, -x, Z * 10 - 3 * phi, H * 10 - 3 * phi, cob * 10 + 1.5 * phi, 0, [[n, 2 * x / (n - 1), 0, 0]], 50)); }
    if (q.estacas === 1) {
      var f = 6.3, na = Math.ceil(W / 15 - 1e-9) + 1, nb = Math.ceil(Z / 15 - 1e-9) + 1;   /* no máximo 15 cm de um ao outro */ g = D.ganchoEstribo(f, 135);
      pos.push({ tipo: "deitado", nome: "Estribo deitado", phi: f, aco: "CA-50", qtd: q.nEst, comprimentoCm: fechado(W, Z, f), s: Math.floor(H / Math.max(1, q.nEst - 1)), dim: [W, Z], ganchos: [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] });
      pos.push({ tipo: "empe", nome: "Estribo em pé, um sentido", phi: f, aco: "CA-50", qtd: na, comprimentoCm: fechado(Z, H, f), s: Math.floor(10 * W / (na - 1)) / 10, dim: [Z, H], ganchos: [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] });
      pos.push({ tipo: "empe2", nome: "Estribo em pé, outro sentido", phi: f, aco: "CA-50", qtd: nb, comprimentoCm: fechado(W, H, f), s: Math.floor(10 * Z / (nb - 1)) / 10, dim: [W, H], ganchos: [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] });
      deitado(f, q.nEst, (cob + 3) * 10, (h - cob - 3) * 10); emPeX(f, na);
      if (A0) { var x2 = W * 5 - 2.5 * f, z2 = Z * 5 - f / 2, y2 = cob * 10 + 2.5 * f, y3 = (h - cob) * 10 - 2.5 * f; it.push(A0.item(f, "E", [[-x2 + 35, y3 - 35, -z2], [-x2, y3, -z2], [-x2, y2, -z2], [x2, y2, -z2], [x2, y3, -z2], [-x2, y3, -z2], [-x2 + 35, y3 - 35, -z2 + f]], [[nb, 0, 0, 2 * z2 / (nb - 1)]])); }
    } else {
      var P = q.principal, S = q.superior, L = q.pele, y0 = (q.h - q.d) * 100, sobeG = Math.floor(h - cob - y0), nd = Math.max(2, Math.ceil(h / L.s - 1e-9)), np = Math.max(2, Math.ceil(A / L.s - 1e-9)); g = D.ganchoEstribo(L.phi, 135);
      pos.push({ tipo: "principal", nome: "Ferro principal, sobre as estacas", phi: P.phi, aco: "CA-50", qtd: P.n, comprimentoCm: Math.round(W + 2 * sobeG), reto: W, ganchos: [{ angulo: 90, pontaCm: sobeG }, { angulo: 90, pontaCm: sobeG }] });
      if (S && S.ok) pos.push({ tipo: "superior", nome: "Ferro de cima", phi: S.phi, aco: "CA-50", qtd: S.n, comprimentoCm: Math.round(W), reto: W, ganchos: [] });
      pos.push({ tipo: "deitado", nome: "Estribo deitado", phi: L.phi, aco: "CA-50", qtd: nd, comprimentoCm: fechado(W, Z, L.phi), s: L.s, dim: [W, Z], ganchos: [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] });
      pos.push({ tipo: "empe", nome: "Estribo em pé", phi: L.phi, aco: "CA-50", qtd: np, comprimentoCm: fechado(Z, H, L.phi), s: L.s, dim: [Z, H], ganchos: [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] });
      if (A0) {
        /* o ferro principal fica em cima das estacas: a faixa é a largura da estaca */
        var fx = Math.min(R.estaca.d * 1000 - P.phi, Z * 10 - 2 * L.phi - P.phi), xp = W * 5 - 2 * L.phi - P.phi / 2; it.push(A0.item(P.phi, "L", [[-xp, y0 * 10 + sobeG * 10, -fx / 2], [-xp, y0 * 10, -fx / 2], [xp, y0 * 10, -fx / 2], [xp, y0 * 10 + sobeG * 10, -fx / 2]], [[P.n, 0, 0, P.n > 1 ? fx / (P.n - 1) : 0]]));
        if (S && S.ok) { var zs = Z * 5 - 2 * L.phi - S.phi / 2, ys = (h - cob) * 10 - 2 * L.phi - S.phi / 2; it.push(A0.item(S.phi, "S", [[-xp, ys, -zs], [xp, ys, -zs]], [[S.n, 0, 0, S.n > 1 ? 2 * zs / (S.n - 1) : 0]])); }
        deitado(L.phi, nd, (cob + 3) * 10, (h - cob - 3) * 10); emPeX(L.phi, np);
      }
    }
    /* o ferro da estaca moldada no local (js/alvfundacao.js, estacaFerro): sobe até perto do topo do bloco e desce dentro da estaca. Ele é uma peça
       à parte na folha e na lista (o.estacas), com a gaiola que o usuário escolheu (js/estacagaiola.js); no 3D ele vai com o bloco. */
    var F = R.estaca.ferro, LE = num(((R.op || {}).estaca || {}).L, 0) * 100, fe = null, EG = dep("EstacaGaiola", "./estacagaiola.js"), pe = null;
    if (F && F.ok && !(F.inteira && !(LE > 0))) {
      var H1 = h - cob - 3, desce = F.inteira ? LE - 10 : Math.min(F.Lmin * 100 - H1, LE > 0 ? LE - 10 : 1e9), CE = Math.round(H1 + desce), xs = q.estacas > 1 ? [-q.e * 500, q.e * 500] : [0], Dc = R.estaca.d * 100, pp = [], m = null;
      fe = { n: F.n, phi: F.phi, raio: F.raio, desce: CE - H1, sobe: H1, inteira: F.inteira, gaiola: F.gaiola };
      pp.push({ tipo: "estaca", nome: F.inteira ? "Ferro da estaca" : "Arranque da estaca", phi: F.phi, aco: aco(F.phi), qtd: F.n, comprimentoCm: CE, reto: CE, ganchos: [] });
      if (F.estribo) { g = D.ganchoEstribo(F.estribo.phi, 135); m = EG.medida(F.gaiola, Dc, F.cob, F.estribo.phi, F.estribo.s, CE - H1, g); }
      if (m) { fe.diam = m.diam; fe.phiE = m.phi; fe.s = m.s; pp.push({ tipo: "estacaE", nome: F.gaiola === "espiral" ? "Espiral da estaca, fio único" : F.gaiola === "hexagonal" ? "Estribo hexagonal da estaca" : "Estribo da estaca", phi: F.estribo.phi, aco: "CA-50", qtd: m.qtd, comprimentoCm: Math.round(m.C), s: F.estribo.s, diam: m.diam, ganchos: F.gaiola === "espiral" ? [] : [{ angulo: 135, pontaCm: g }, { angulo: 135, pontaCm: g }] }); }
      pe = { nome: "ESTACA", tipoPeca: "estaca", dE: Dc, cob: F.cob, sobe: H1, desce: CE - H1, n: F.n, phi: F.phi, raio: F.raio, gaiola: F.gaiola, medida: m, posicoes: pp, porBloco: q.estacas };
      if (A0) xs.forEach(function (x0) {
        for (var i = 0; i < F.n; i++) { var an = EG.ini(F.n) + 2 * Math.PI * i / F.n, bx = x0 + Math.cos(an) * F.raio * 10, bz = Math.sin(an) * F.raio * 10; it.push(A0.item(F.phi, "A", [[bx, -(CE - H1) * 10, bz], [bx, H1 * 10, bz]], [])); }
        it = it.concat(EG.itens(A0, m, x0, 0, CE - H1));
      });
    }
    return { nome: q.nome, nomes: [q.nome], ferroEstaca: fe, estaca: pe, A: A, B: B, h: h, d: q.d * 100, cob: cob, estacas: q.estacas, e: q.e * 100, dE: R.estaca.d * 100, posicoes: pos, arm: A0 ? A0.juntar(it) : "", tipoPeca: "bloco" };
  }

  /* ---------------------------------------------------------------- RADIER: a malha barra a barra, cortada pelo contorno */
  function radier(R, ctx, mat) {
    var cob = num((R.op || {}).cob, 4), A = BA(), gr = num(R.giro, 0) * Math.PI / 180, co = Math.cos(gr), si = Math.sin(gr), C = R.contorno.map(function (p) { return [(p[0] * co + p[1] * si) * 100, (-p[0] * si + p[1] * co) * 100]; }), h = R.h * 100, pos = [], fx = [], it = [];
    var X = R.contorno.map(function (p) { return p[0]; }), Zs = R.contorno.map(function (p) { return p[1]; }), cx = (Math.max.apply(null, X) + Math.min.apply(null, X)) / 2, cz = (Math.max.apply(null, Zs) + Math.min.apply(null, Zs)) / 2;
    function corta(k, v) {   /* os pedaços de dentro do contorno na linha k = v (k = 0: x fixo; k = 1: z fixo) */
      var l = []; C.forEach(function (a, i) { var b = C[(i + 1) % C.length]; if ((a[k] > v) !== (b[k] > v)) l.push(a[1 - k] + (b[1 - k] - a[1 - k]) * (v - a[k]) / (b[k] - a[k])); }); l.sort(function (a, b) { return a - b; }); var o = []; for (var i = 0; i + 1 < l.length; i += 2) o.push([l[i] + cob, l[i + 1] - cob]); return o;
    }
    function mundo(a, b) { return [(a * co - b * si) / 100, (a * si + b * co) / 100]; }
    [["iz", 0], ["ix", 1], ["sz", 0], ["sx", 1]].forEach(function (q) {
      var f = R.ferro[q[0]], k = q[1], emb = q[0].charAt(0) === "i"; if (!f || !f.ok) return; var l0 = traspasse(f.phi, mat, !emb && h > 30), a = Math.min.apply(null, C.map(function (p) { return p[k]; })) + cob + 1, z = Math.max.apply(null, C.map(function (p) { return p[k]; })) - cob - 1, n = Math.max(1, Math.ceil((z - a) / f.s - 1e-6)), pa = (z - a) / n, abertos = [], fechadas = [], por = {};
      for (var i = 0; i <= n; i++) {
        var v = a + pa * i, l = corta(k, v), novos = [];
        l.forEach(function (s) { if (s[1] - s[0] < 20) return; var m = abertos.filter(function (o) { return Math.abs(o.s[0] - s[0]) < 1 && Math.abs(o.s[1] - s[1]) < 1; })[0]; if (m) { m.n++; m.v1 = v; novos.push(m); } else { m = { s: s, v0: v, v1: v, n: 1, k: k, passo: pa }; novos.push(m); fechadas.push(m); } });
        abertos = novos;
      }
      fechadas.forEach(function (o) {
        var c = o.s[1] - o.s[0], ne = c > BARRA ? Math.ceil((c - l0) / (BARRA - l0) - 1e-9) : 1, cc = ne > 1 ? Math.ceil((c + (ne - 1) * l0) / ne) : Math.round(c); o.camada = q[0]; o.phi = f.phi; o.C = cc; o.partes = ne; o.l0 = Math.round(l0); fx.push(o); por[cc] = (por[cc] || 0) + o.n * ne; o.chave = q[0] + cc;
        if (A) { /* no desenho 3D a barra emendada aparece como uma linha só */
          var fT = emb ? f.phi : -f.phi, y = (emb ? cob * 10 + f.phi / 2 : h * 10 - cob * 10 - f.phi / 2) + (k ? fT : 0), p0 = k ? mundo(o.s[0], o.v0) : mundo(o.v0, o.s[0]), p1 = k ? mundo(o.s[1], o.v0) : mundo(o.v0, o.s[1]), d = k ? mundo(0, pa) : mundo(pa, 0);
          it.push(A.item(f.phi, emb ? "L" : "S", [[(p0[0] - cx) * 1000, y, (p0[1] - cz) * 1000], [(p1[0] - cx) * 1000, y, (p1[1] - cz) * 1000]], [[o.n, d[0] * 1000, 0, d[1] * 1000]])); }
      });
      Object.keys(por).sort(function (x, y) { return y - x; }).forEach(function (cc) { pos.push({ tipo: emb ? "positiva" : "negativa", camada: q[0], nome: f.nome, phi: f.phi, aco: aco(f.phi), qtd: por[cc], comprimentoCm: Number(cc), s: f.s, ganchos: [] }); });
    });
    /* as esperas do graute nascem no radier, no furo de cada parede: gancho sobre a malha de baixo, no sentido da parede */
    var ep = [], pe = {}; arr(R.paredes).forEach(function (w) {
      esperas((ctx.esperas || {})[w.id], { e0: 0, e1: 0, L: w.L }, cob, h, num(R.prof, 0) * 100, mat).pos.forEach(function (e) {
        if (!pe[e.phi]) { pe[e.phi] = e; e.camada = "esp"; pos.push(e); } else pe[e.phi].qtd += e.qtd;
        e.xs.forEach(function (q) {
          var x = w.o[0] + w.dir[0] * q.x / 100, z = w.o[1] + w.dir[1] * q.x / 100, g = e.ganchos[0].pontaCm * 10 * (q.x > w.L * 50 ? -1 : 1), px = (x - cx) * 1000, pz = (z - cz) * 1000, y = cob * 10 + e.phi / 2; ep.push([x, z]);
          if (A) for (var i = 0; i < q.n; i++) { var af = (i - (q.n - 1) / 2) * 3 * e.phi, ax = px + w.dir[0] * af, az = pz + w.dir[1] * af; it.push(A.item(e.phi, "A", [[ax + w.dir[0] * g, y, az + w.dir[1] * g], [ax, y, az], [ax, h * 10 + e.sobe * 10, az]])); }
        });
      });
    });
    numera(pos, "radier"); fx.forEach(function (o) { o.pos = pos.filter(function (p) { return p.camada + p.comprimentoCm === o.chave; })[0]; });
    return { nome: "RADIER", h: h, cob: cob, giro: R.giro || 0, contorno: R.contorno, C: C, faixas: fx, posicoes: pos, esperas: ep, arm: A ? A.juntar(it) : "", tipoPeca: "radier", area: R.area };
  }

  /* ---------------------------------------------------------------- tudo */
  function chave(b) { return [b.A, b.B, b.h, b.estacas, b.posicoes.map(function (p) { return [p.tipo, p.qtd, p.phi, p.comprimentoCm].join("x"); }).join()].join("|"); }
  function detalhar(R, ctx) {
    ctx = ctx || {}; var o = { ok: false, tipo: R && R.tipo, vigas: [], sapatas: [], blocos: [], estacas: [], porBloco: {}, porPeca: {}, radier: null, avisos: [] }; if (!R || !CD() || !CV() || !AF()) { o.avisos.push("O detalhamento não carregou."); return o; }
    var mat = CV().material(num((R.op || {}).fck, 25), 500, {}); if (!mat || !mat.ok) { o.avisos.push("Concreto fora da faixa do detalhamento."); return o; }
    ctx = { esperas: repartir(R, ctx.esperas) };
    if (R.tipo === "radier") { if (R.contorno && R.ferro) o.radier = radier(R, ctx, mat); }
    else {
      arr(R.pecas).forEach(function (p, i) { if (p.L + p.e0 + p.e1 < 0.1) return; var v = R.tipo === "corrida" ? sapata(R, p, ctx, mat) : viga(R, p, ctx, mat, o.avisos); if (!v) { o.avisos.push("Parede " + p.nome + ": sem ferro que passe, fica fora do detalhamento."); return; } o.porPeca[i] = v; (R.tipo === "corrida" ? o.sapatas : o.vigas).push(v); });
      var g = {}; arr(R.blocos).forEach(function (q, i) { if (!q.ok) return; var b = bloco(R, q), k = chave(b); o.porBloco[i] = b; if (g[k]) g[k].nomes.push(q.nome); else { g[k] = {}; Object.keys(b).forEach(function (n) { g[k][n] = b[n]; }); g[k].nomes = [q.nome]; o.blocos.push(g[k]); } });
      o.blocos.forEach(function (b) { b.nome = b.nomes[0]; numera(b.posicoes, "bloco " + b.nome); });
      /* estacas iguais numa peça só: o ferro muda quando muda a altura do bloco */
      var ge = {}; o.blocos.forEach(function (b) { var p = b.estaca, k; if (!p) return; k = p.posicoes.map(function (q) { return [q.qtd, q.phi, q.comprimentoCm].join("x"); }).join() + "|" + Math.round(p.sobe); if (!ge[k]) { ge[k] = p; p.nomes = []; p.qtd = 0; o.estacas.push(p); } ge[k].nomes = ge[k].nomes.concat(b.nomes); ge[k].qtd += b.nomes.length * b.estacas; });
      o.estacas.forEach(function (p, i) { p.nome = "ESTACA" + (o.estacas.length > 1 ? "-" + (i + 1) : ""); numera(p.posicoes, p.nome.toLowerCase()); });
    }
    var na = 0; o.vigas.concat(o.sapatas, o.radier ? [o.radier] : []).forEach(function (p) { p.posicoes.forEach(function (q) { if (q.tipo === "arranque") na += q.qtd; }); }); o.esperas = na;
    if (na !== ctx.esperas._total) o.avisos.push("Esperas do graute: " + na + " no desenho para " + ctx.esperas._total + " nos furos. Conferir na planta da 1ª fiada.");
    o.ok = !!(o.vigas.length || o.sapatas.length || o.radier); return o;
  }
  function vezes(p, n) { var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; }); q.qtd = p.qtd * n; q.totalM = p.totalM * n; q.kg = p.kg * n; return q; }
  function elementos(o) {
    return o.vigas.concat(o.sapatas).map(function (v) { return { titulo: v.nome + " " + Math.round(v.b) + "/" + Math.round(v.h), posicoes: v.posicoes, vol: v.b * v.h * v.L / 1e6, ref: v.nome }; })
      .concat(o.blocos.map(function (b) { var n = b.nomes.length; return { titulo: "BLOCOS " + b.nomes.join(", ") + " (" + n + "x)", posicoes: b.posicoes.map(function (p) { return vezes(p, n); }), vol: b.A * b.B * b.h / 1e6 * n, ref: b.nome }; }))
      .concat(arr(o.estacas).map(function (e) { return { titulo: "ESTACAS " + e.nomes.join(", ") + " (" + e.qtd + "x)", posicoes: e.posicoes.map(function (p) { return vezes(p, e.qtd); }), vol: 0, ref: e.nome }; }))
      .concat(o.radier ? [{ titulo: "RADIER h=" + br(o.radier.h, 0), posicoes: o.radier.posicoes, vol: num(o.radier.area, 0) * o.radier.h / 100, ref: "RADIER" }] : []);
  }
  /* o aço da lista, em kg (sem perda) */
  function peso(o) { return elementos(o).reduce(function (s, e) { return s + e.posicoes.reduce(function (t, p) { return t + p.kg; }, 0); }, 0); }

  var X = { detalhar: detalhar, elementos: elementos, peso: peso, corrida: corrida, BARRA: BARRA };
  global.AlvFundacaoDet = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
