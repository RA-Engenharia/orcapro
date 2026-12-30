/* =====================================================================
 * acsbanheiro.js — O BANHEIRO ACESSÍVEL ACHADO PELO PROGRAMA (NBR 9050:2020, cap. 7) — 29/12/2026
 * Motor PURO, ES5, Node-testável. A pessoa aponta o cômodo; o motor testa as posições da bacia, do lavatório (e do boxe, se pedido) e devolve até 3
 * arranjos em que TUDO cabe ao mesmo tempo: giro de Ø 1,50 m, transferência ao lado da bacia, aproximação frontal do lavatório e chegada pela porta.
 *   AcsBanheiro.resolver({ estado, avaliarFam, dados, ambienteId, boxe, bacia: "caixa"|"valvula" })
 *     → { ok, ambiente, opcoes: [{ id, nome, itens[], medidas[], ops[], lote|null, desenho }], falta: [{ parede, lado, m, texto }], motivo, avisos[] }
 *   AcsBanheiro.conferir({ … }) → as mesmas medidas, sobre as peças que JÁ estão no cômodo (o auditor usa)
 *
 * ⚠ NÃO CABE = NÃO LANÇA. O motor não encolhe folga para dar resultado: diz quanto falta e em qual parede. Banheiro "acessível" em que a cadeira não gira é pior
 *   que nenhum: a pessoa entra e não sai.
 * ⚠ UM LOTE SÓ, ids fixos por cômodo (acsb-<cômodo>-<peça>): um Ctrl+Z desfaz, e rodar de novo troca as mesmas peças em vez de duplicar. As louças que já estavam no
 *   cômodo saem no mesmo lote, e a tela diz quais (é a louça da pessoa).
 * ⚠ A bacia e o lavatório são os da linha acessível da biblioteca de hidráulica, com a ligação de água e esgoto deles: o hidráulico enxerga e liga.
 * Teste: node tools/test-acessibilidade.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IA() { return dep("IncAuto", "./incauto.js"); }
  function EA() { return dep("EsqAuto", "./esqauto.js"); }
  function RG() { return dep("IncRegras", "./incregras.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && typeof v !== "boolean" && isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  var N9 = "NBR 9050:2020 ", EPS = 1e-6;

  /* AS MEDIDAS DA NORMA, num lugar só, cada uma com o item. Nenhum número solto no código de baixo */
  var M = {
    giro: { v: 1.5, f: "4.3.4 e 7.5" }, sobBacia: { v: 0.1, f: "7.5 a" }, sobLavatorio: { v: 0.3, f: "7.5 a" }, moduloL: { v: 0.8, f: "4.2.2" }, moduloC: { v: 1.2, f: "4.2.2" },
    barraEixo: { v: 0.75, f: "7.7.2.2" }, barraFundoCaixa: { v: 0.89, f: "7.7.2.2.3" }, barraComp: { v: 0.8, f: "7.7.2.2" }, barraLado: { v: 0.4, f: "7.7.2.2.1" }, barraAvanco: { v: 0.5, f: "7.7.2.2.1" }, barraFundoAlem: { v: 0.3, f: "7.7.2.2" },
    vertComp: { v: 0.7, f: "7.7.2.2.1" }, vertBase: { v: 0.85, f: "7.7.2.2.1" }, vertFrente: { v: 0.3, f: "7.7.2.2.1" }, bordaMin: { v: 0.43, f: "7.7.2.1" }, bordaMax: { v: 0.45, f: "7.7.2.1" },
    lavMin: { v: 0.78, f: "7.8" }, lavMax: { v: 0.8, f: "7.8" }, lavBarra: { v: 0.5, f: "7.8.1 f" }, lavBarraBase: { v: 0.9, f: "7.8.1 e" }, alarme: { v: 0.4, f: "5.6.4.1" }, espelho: { v: 0.9, f: "7.11" }, acessorio: { v: 1.0, f: "7.11 (0,80 a 1,20 m)" },
    boxeL: { v: 0.9, f: "7.12.1.2" }, boxeC: { v: 0.95, f: "7.12.1.2" }, porta: { v: 0.8, f: "6.11.2.4 e 7.5" }
  };
  /* comp e larg = a ficha (é delas que a norma mede); caixaC e caixaL = o que a peça ocupa no 3D, com a tampa e a caixa: a folga conta com a peça inteira */
  var BACIA = {
    caixa: { famId: "hid-bacia-caixa-acoplada", tipoId: "t-celite-54359-54510-789-ficha", esg: 0.3, comp: 0.665, larg: 0.35, caixaC: 0.68, caixaL: 0.366, borda: 0.45, fundo: M.barraFundoCaixa.v, topo: 0.8, nome: "Bacia com caixa acoplada, borda a 0,45 m" },
    valvula: { famId: "hid-bacia-convencional", tipoId: "t-celite-54309-787", esg: 0.26, comp: 0.56, larg: 0.35, caixaC: 0.58, caixaL: 0.366, borda: 0.43, fundo: M.barraEixo.v, topo: 0.43, nome: "Bacia para válvula, borda a 0,43 m" }
  };
  /* a peça do catálogo tem a borda a 0,83 m do piso; o conjunto (com a ligação de água e o sifão) desce 3 cm para ficar a 0,80 m */
  var LAV = { famId: "hid-lavatorio-suspenso", tipoId: "t-celite-54055-56202-788-ficha", prof: 0.45, larg: 0.6, borda: 0.83, desce: 0.03, nome: "Lavatório suspenso, borda a 0,80 m" };
  var BARRA_Z = 0.059, BARRA_R = 0.019;   /* eixo da barra à parede (40 mm livres + meio tubo) */
  var LOUCA = /bacia|vaso|lavatorio|cuba|bide|barra|^acs-(alarme|espelho|acessorio|banco|ducha)|valvula-descarga|ducha-higienica|hid-torneira/i;
  var CHAO_LIVRE = /ralo|chuveiro|tomada|interruptor|luminaria|registro|lampada|sensor|detector|placa|grelha|exaustor/i;

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function dist(a, b) { var d = sub(a, b); return Math.sqrt(dot(d, d)); }
  function distSeg(p, a, b) { var e = sub(b, a), l2 = dot(e, e), k = l2 > 0 ? Math.max(0, Math.min(1, dot(sub(p, a), e) / l2)) : 0; return dist(p, [a[0] + e[0] * k, a[1] + e[1] * k]); }
  function distPol(p, P) { var m = Infinity; for (var i = 0; i < P.length; i++) m = Math.min(m, distSeg(p, P[i], P[(i + 1) % P.length])); return m; }
  function dentro(p, P) { return EA().dentro(p, P); }
  function bbox(P) { var b = [Infinity, Infinity, -Infinity, -Infinity]; P.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); }); return b; }
  /* dois convexos se tocam? (eixos separadores; encostar não é bater) */
  function bate(A, B) {
    var q = [A, B];
    for (var k = 0; k < 2; k++) for (var i = 0; i < q[k].length; i++) {
      var e = sub(q[k][(i + 1) % q[k].length], q[k][i]), n = [-e[1], e[0]], a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity, l = Math.sqrt(dot(n, n)) || 1;
      A.forEach(function (p) { var d = dot(p, n) / l; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }); B.forEach(function (p) { var d = dot(p, n) / l; b0 = Math.min(b0, d); b1 = Math.max(b1, d); });
      if (a1 <= b0 + 0.002 || b1 <= a0 + 0.002) return false;
    }
    return true;
  }
  /* o retângulo inteiro dentro do cômodo, sem quina de parede entrando nele */
  function cabeNo(R, P) {
    for (var i = 0; i < R.length; i++) if (!dentro(R[i], P) && distPol(R[i], P) > 0.004) return false;
    var c = [(R[0][0] + R[2][0]) / 2, (R[0][1] + R[2][1]) / 2], enc = R.map(function (q) { return [c[0] + (q[0] - c[0]) * 0.985, c[1] + (q[1] - c[1]) * 0.985]; });
    return !P.some(function (q) { return dentro(q, enc); });
  }

  /* ------------------------------------------------------------ O CÔMODO: lados com direção, normal para dentro, parede e vãos */
  function lados(L, a, P, base) {
    var out = [], n = P.length, i;
    for (i = 0; i < n; i++) {
      var p = P[i], q = P[(i + 1) % n], c = dist(p, q); if (c < 0.02) continue;
      var d = [(q[0] - p[0]) / c, (q[1] - p[1]) / c], nn = [-d[1], d[0]], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      if (!dentro([m[0] + nn[0] * 0.03, m[1] + nn[1] * 0.03], P)) nn = [-nn[0], -nn[1]];
      out.push({ i: i, p: p, d: d, n: nn, c: c, vaos: [], parede: null });
    }
    /* ⚠ cômodo ALARGADO só para medir quanto falta: a porta anda junto com a parede dela. Sem isto a porta sumia da conta e o "faltam 50 cm" saía otimista */
    if (base) { base.forEach(function (e0) { var e = out.filter(function (x) { return x.i === e0.i; })[0]; if (!e) return; e.parede = e0.parede; e0.vaos.forEach(function (x) { var s = dot(sub(pt(e0, (x.s0 + x.s1) / 2, 0), e.p), e.d), m = (x.s1 - x.s0) / 2; e.vaos.push({ v: x.v, w: x.w, tr: x.tr, s0: s - m, s1: s + m, y0: x.y0, y1: x.y1, C: x.C }); }); }); return out; }
    /* os vãos: o lado do cômodo encostado na face da parede deles */
    L.vaos.forEach(function (v) {
      var w = L.porParede[v.parede]; if (!w || v.pav !== a.pav) return;
      var C = EA().ptParede(w, v.t, 0);
      a.trechos.forEach(function (tr) {
        if (tr.paredeId !== v.parede || v.t < tr.t0 - 0.05 || v.t > tr.t1 + 0.05) return;
        var F = EA().ptParede(w, v.t, tr.lado * w.espessura / 2);
        out.forEach(function (e) { var r = sub(F, e.p), s = dot(r, e.d); if (Math.abs(dot(r, e.n)) > 0.08 || s < -0.05 || s > e.c + 0.05 || e.vaos.some(function (x) { return x.v.id === v.id; })) return; e.vaos.push({ v: v, w: w, tr: tr, s0: s - v.largura / 2, s1: s + v.largura / 2, y0: num(v.peitoril, 0), y1: num(v.topo, num(v.peitoril, 0) + v.altura), C: C }); });
      });
    });
    a.trechos.forEach(function (tr) { var w = L.porParede[tr.paredeId]; if (!w) return; var F = EA().ptParede(w, (tr.t0 + tr.t1) / 2, tr.lado * w.espessura / 2); out.forEach(function (e) { var r = sub(F, e.p), s = dot(r, e.d); if (Math.abs(dot(r, e.n)) < 0.08 && s > -0.02 && s < e.c + 0.02 && !e.parede) e.parede = tr.paredeId; }); });
    return out;
  }
  function pt(e, s, d) { return [e.p[0] + e.d[0] * s + e.n[0] * d, e.p[1] + e.d[1] * s + e.n[1] * d]; }
  function ret(e, s0, s1, d0, d1) { return [pt(e, s0, d0), pt(e, s1, d0), pt(e, s1, d1), pt(e, s0, d1)]; }
  function rot(e) { return r4(Math.atan2(e.n[0], e.n[1])); }
  /* a faixa da parede está livre de vão nessa altura? */
  function parede(e, s0, s1, y0, y1) { return s0 >= -0.004 && s1 <= e.c + 0.004 && !e.vaos.some(function (v) { return s1 > v.s0 - 0.02 && s0 < v.s1 + 0.02 && y1 > v.y0 - 0.02 && y0 < v.y1 + 0.02; }); }

  /* ------------------------------------------------------------ BACIA encostada num canto: o lado da barra lateral de um lado, a transferência do outro */
  function posBacias(E, P, obst, B) {
    /* ⚠ uma FUNÇÃO por canto, não um laço: S e D ficam guardadas no arranjo, e num laço com var todas apontariam para o último canto (o botão de alarme saía noutra parede) */
    var out = [], eixo = M.barraLado.v + BARRA_Z;
    E.forEach(function (f, i) { E.forEach(function (l, j) {
      if (i === j || Math.abs(dot(f.d, l.d)) > 0.03) return;
      var ini = dist(pt(l, 0, 0), f.p) < 0.03 || dist(pt(l, l.c, 0), f.p) < 0.03, fim = !ini && (dist(pt(l, 0, 0), pt(f, f.c, 0)) < 0.03 || dist(pt(l, l.c, 0), pt(f, f.c, 0)) < 0.03); if (!ini && !fim) return;
      if (dot(l.n, f.d) * (ini ? 1 : -1) < 0.9) return;   /* quina para fora não serve */
      var sg = ini ? 1 : -1, s0 = ini ? 0 : f.c, S = function (x) { return s0 + sg * x; }, faixa = function (a, b) { return [Math.min(S(a), S(b)), Math.max(S(a), S(b))]; };
      var lIni = dist(l.p, pt(f, s0, 0)) < 0.03, D = function (x) { return lIni ? x : l.c - x; }, fx = function (a, b) { return [Math.min(D(a), D(b)), Math.max(D(a), D(b))]; };
      var q = faixa(eixo - B.caixaL / 2, eixo + B.caixaL / 2), corpo = ret(f, q[0], q[1], 0.0, B.caixaC);
      var bf = faixa(eixo - M.barraFundoAlem.v, eixo - M.barraFundoAlem.v + M.barraComp.v), fimLat = B.comp + M.barraAvanco.v, bl = fx(fimLat - M.barraComp.v, fimLat), bv = D(B.comp + M.vertFrente.v);
      if (!parede(f, bf[0], bf[1], B.fundo - 0.05, B.fundo + 0.05) || !parede(f, q[0], q[1], 0, B.topo) || !parede(l, bl[0], bl[1], M.barraEixo.v - 0.05, M.barraEixo.v + 0.05) || !parede(l, bv - 0.04, bv + 0.04, M.vertBase.v, M.vertBase.v + M.vertComp.v)) return;
      if (!cabeNo(corpo, P) || obst.some(function (o) { return bate(o.pts, corpo); })) return;
      var tq = faixa(eixo + B.caixaL / 2, eixo + B.caixaL / 2 + M.moduloL.v), transf = ret(f, tq[0], tq[1], 0, M.moduloC.v);
      if (!cabeNo(transf, P) || obst.some(function (o) { return bate(o.pts, transf); })) return;
      out.push({ f: f, l: l, eixo: S(eixo), corpo: corpo, transf: transf, barraF: (bf[0] + bf[1]) / 2, barraL: (bl[0] + bl[1]) / 2, barraV: bv, D: D, B: B, chave: i + "-" + j });
    }); });
    return out;
  }
  function posLavs(E, P, obst) {
    var out = [];
    E.forEach(function (e, i) {
      var meia = 0.4 + BARRA_R + 0.02;
      for (var s = meia; s <= e.c - meia + EPS; s += 0.05) {
        var corpo = ret(e, s - LAV.larg / 2, s + LAV.larg / 2, 0, LAV.prof), ap = ret(e, s - M.moduloL.v / 2, s + M.moduloL.v / 2, LAV.prof - M.sobLavatorio.v, LAV.prof - M.sobLavatorio.v + M.moduloC.v);
        if (!parede(e, s - LAV.larg / 2, s + LAV.larg / 2, 0.5, 0.95) || !parede(e, s - 0.44, s - 0.36, 0.9, 1.3) || !parede(e, s + 0.36, s + 0.44, 0.9, 1.3)) continue;
        if (!cabeNo(corpo, P) || !cabeNo(ap, P) || obst.some(function (o) { return bate(o.pts, corpo) || bate(o.pts, ap); })) continue;
        out.push({ e: e, s: r4(s), corpo: corpo, ap: ap, barras: ret(e, s - 0.42, s + 0.42, 0, 0.08), espelho: parede(e, s - 0.25, s + 0.25, 0.9, 1.8), chave: i });
      }
    });
    return out;
  }
  function posBoxes(E, P, obst) {
    var out = [];
    E.forEach(function (e, i) { [0, 1].forEach(function (k) {
      [[M.boxeL.v, M.boxeC.v], [M.boxeC.v, M.boxeL.v]].forEach(function (t) {
        if (e.c < t[0]) return; var a = k ? e.c - t[0] : 0, R = ret(e, a, a + t[0], 0, t[1]); if (!cabeNo(R, P) || obst.some(function (o) { return bate(o.pts, R); }) || !parede(e, a + 0.02, a + t[0] - 0.02, 0.4, 2.2)) return;
        /* o banco fica na outra parede do canto do boxe */
        var canto = pt(e, k ? e.c : 0, 0), l = E.filter(function (x) { return x !== e && Math.abs(dot(x.d, e.d)) < 0.03 && (dist(x.p, canto) < 0.03 || dist(pt(x, x.c, 0), canto) < 0.03); })[0]; if (!l) return;
        var li = dist(l.p, canto) < 0.03, b0 = li ? 0.02 : l.c - 0.72; if (t[1] < 0.72 || !parede(l, b0, b0 + 0.7, 0.3, 0.9)) return;
        /* a transferência para o banco: 0,80 × 1,20 m encostado no boxe, do lado aberto */
        out.push({ e: e, l: l, k: k, t: t, R: R, meio: a + t[0] / 2, banco: b0 + 0.35, chave: i + "-" + k });
      });
    }); });
    return out;
  }
  /* o centro do giro de Ø 1,50 m com a maior folga; tol = quanto a cadeira entra embaixo de cada peça */
  function centros(P, fixos) {
    var r = M.giro.v / 2, b = bbox(P), out = [], x, z;
    for (x = b[0] + r; x <= b[2] - r + 0.0251; x += 0.05) for (z = b[1] + r; z <= b[3] - r + 0.0251; z += 0.05) { var c = [Math.min(x, b[2] - r), Math.min(z, b[3] - r)]; if (dentro(c, P) && distPol(c, P) >= r - 0.003 && livreEm(c, fixos)) out.push(c); }
    return out;
  }
  function livreEm(c, fixos) { return fixos.every(function (o) { return !dentro(c, o.pts) && distPol(c, o.pts) >= M.giro.v / 2 - num(o.tol, 0) - 0.003; }); }

  function achar(L, a, P, o, max, base) {
    var E = lados(L, a, P, base), obst = arr(o.obst), B = BACIA[o.bacia] || BACIA.caixa, portas = [], sol = [];
    /* a chegada: o módulo 0,80 × 1,20 m logo depois de cada porta fica livre */
    E.forEach(function (e) { e.vaos.forEach(function (v) { if (v.v.tipo !== "porta") return; var m = (v.s0 + v.s1) / 2, R = ret(e, m - M.moduloL.v / 2, m + M.moduloL.v / 2, 0, M.moduloC.v); portas.push(R); }); });
    var bs = posBacias(E, P, obst, B).filter(function (b) { return !portas.some(function (R) { return bate(R, b.corpo); }); }), ls = posLavs(E, P, obst), xs = o.boxe ? posBoxes(E, P, obst) : [null];
    bs.forEach(function (b) {
      var fb = obst.concat([{ pts: b.corpo, tol: M.sobBacia.v }]), c0 = centros(P, fb); if (!c0.length) return;
      xs.forEach(function (x) {
        if (x && (bate(x.R, b.corpo) || bate(x.R, b.transf) || portas.some(function (R) { return bate(R, x.R); }))) return;
        var c1 = x ? c0.filter(function (c) { return livreEm(c, [{ pts: x.R, tol: 0 }]); }) : c0; if (!c1.length) return;
        ls.forEach(function (v) {
          if (bate(v.corpo, b.corpo) || bate(v.corpo, b.transf) || bate(v.barras, b.corpo) || bate(v.ap, b.corpo) || portas.some(function (R) { return bate(R, v.corpo); }) || (x && (bate(x.R, v.corpo) || bate(x.R, v.ap)))) return;
          /* a barra lateral e a vertical da bacia ficam livres do lavatório */
          if (v.e === b.l) { var a0 = b.D(0), a1 = b.D(b.B.comp + M.barraAvanco.v + 0.05); if (v.s + 0.44 > Math.min(a0, a1) && v.s - 0.44 < Math.max(a0, a1)) return; }
          if (v.e === b.f && Math.abs(v.s - b.barraF) < 0.4 + 0.44) return;
          var c2 = c1.filter(function (c) { return livreEm(c, [{ pts: v.corpo, tol: M.sobLavatorio.v }]); }); if (!c2.length) return;
          var g = c2[Math.floor(c2.length / 2)], nota = Math.min(c2.length, 60) + (v.e === b.f ? 25 : 0) + (v.espelho ? 15 : 0) - (portas.some(function (R) { return bate(R, b.transf); }) ? 8 : 0) + (v.e === b.l ? 10 : 0);
          /* menos reforma: perto de onde a louça já está */
          if (o.baciaAtual) nota -= Math.min(40, dist(o.baciaAtual, pt(b.f, b.eixo, 0.3)) * 15); if (o.lavAtual) nota -= Math.min(20, dist(o.lavAtual, pt(v.e, v.s, 0.25)) * 8);
          sol.push({ b: b, v: v, x: x, giro: g, folga: c2.length, nota: nota, chave: b.chave + "|" + v.chave });
        });
      });
    });
    sol.sort(function (p, q) { return q.nota - p.nota || (p.chave < q.chave ? -1 : 1); });
    var vis = {}, out = []; sol.forEach(function (s) { if (vis[s.chave] || out.length >= (max || 3)) return; vis[s.chave] = 1; out.push(s); });
    return { sol: out, lados: E, portas: portas };
  }

  /* alarga um lado do cômodo (os vizinhos acompanham) — só para medir quanto falta */
  function alargar(P, i, m) { var n = P.length, p = P[i], q = P[(i + 1) % n], c = dist(p, q), d = [(q[0] - p[0]) / c, (q[1] - p[1]) / c], nn = [-d[1], d[0]]; if (dentro([(p[0] + q[0]) / 2 + nn[0] * 0.03, (p[1] + q[1]) / 2 + nn[1] * 0.03], P)) nn = [-nn[0], -nn[1]]; return P.map(function (k, j) { return j === i || j === (i + 1) % n ? [k[0] + nn[0] * m, k[1] + nn[1] * m] : k.slice(); }); }

  function contexto(o) {
    var A = IA(), L = A.leitura(o.estado, o.avaliarFam, o.dados || {}), a = L.ambientes.filter(function (x) { return x.id === o.ambienteId; })[0]; if (!a) return null;
    var chao = num(a.base, 0), mv = L.moveis.filter(function (m) { return m.pav === a.pav && m.pts && m.pts.some(function (q) { return dentro(q, a.pts); }); });
    var fams = arr(o.estado && o.estado.familias).filter(function (f) { return f && !f.host && Math.abs(num(f.y, 0) - chao) < 2.6 && dentro([num(f.x, 0) + Math.sin(num(f.rotY, 0)) * 0.05, num(f.z, 0) + Math.cos(num(f.rotY, 0)) * 0.05], a.pts); });
    var velhas = fams.filter(function (f) { return LOUCA.test(txt(f.famId)); });
    var obst = mv.filter(function (m) { return !LOUCA.test(txt(m.famId)) && !CHAO_LIVRE.test(txt(m.famId)) && num(m.h0, 0) < chao + 2 && num(m.h1, 9) > chao + 0.02; }).map(function (m) { return { pts: m.pts, tol: 0, id: m.id, nome: m.nome }; });
    function pos(re) { var f = velhas.filter(function (x) { return re.test(txt(x.famId)); })[0]; return f ? [num(f.x, 0), num(f.z, 0)] : null; }
    return { L: L, a: a, chao: chao, moveis: mv, velhas: velhas, obst: obst, baciaAtual: pos(/bacia|vaso/i), lavAtual: pos(/lavatorio|cuba/i) };
  }

  /* ------------------------------------------------------------ AS PEÇAS do arranjo */
  function pecas(C, s, o) {
    var pre = "acsb-" + txt(C.a.id).replace(/[^A-Za-z0-9_-]/g, "") + "-", y = C.chao, it = [], b = s.b, v = s.v, B = b.B;
    function poe(k, famId, tipoId, e, sx, d, inst, nome, fonte, dy) { var p = pt(e, sx, d); it.push({ id: pre + k, nome: nome, fonte: fonte ? N9 + fonte : "", op: { op: "familia", id: pre + k, famId: famId, tipoId: tipoId, x: r4(p[0]), y: r4(y + (dy || 0)), z: r4(p[1]), rotY: rot(e), inst: inst || {} } }); }
    poe("bacia", B.famId, B.tipoId, b.f, b.eixo, B.esg, { Esgoto_parede: B.esg }, B.nome, M.bordaMin.f);
    poe("barra-fundo", "acs-barra", "reta-80", b.f, b.barraF, 0.001, { Altura_eixo: B.fundo }, "Barra do fundo, 80 cm, a " + f2(B.fundo) + " m", B === BACIA.caixa ? M.barraFundoCaixa.f : M.barraEixo.f);
    poe("barra-lateral", "acs-barra", "reta-80", b.l, b.barraL, 0.001, { Altura_eixo: M.barraEixo.v }, "Barra lateral, 80 cm, a 0,75 m", M.barraEixo.f);
    poe("barra-vertical", "acs-barra", "reta-70", b.l, b.barraV, 0.001, { Altura_eixo: M.vertBase.v }, "Barra vertical, 70 cm, a partir de 0,85 m", M.vertComp.f);
    poe("lavatorio", LAV.famId, LAV.tipoId, v.e, v.s, LAV.prof / 2, {}, LAV.nome, M.lavMin.f, -LAV.desce);
    [-1, 1].forEach(function (q, i) { poe("barra-lav-" + (i + 1), "acs-barra", "reta-40", v.e, v.s + q * 0.4, 0.001, { Altura_eixo: M.lavBarraBase.v }, "Barra vertical do lavatório, 40 cm, a partir de 0,90 m", M.lavBarraBase.f); });
    if (v.espelho) poe("espelho", "acs-espelho", "50x90", v.e, v.s, 0.001, { Altura_base: M.espelho.v }, "Espelho de 0,50 × 0,90 m, a partir de 0,90 m", M.espelho.f);
    /* acessórios ao alcance: a papeleira na parede da barra lateral, à frente da bacia; sabonete e toalha ao lado do lavatório */
    var pp = b.D(B.comp - 0.12); if (parede(b.l, pp - 0.08, pp + 0.08, 0.9, 1.1)) poe("papeleira", "acs-acessorio", "papeleira", b.l, pp, 0.001, { Altura_montagem: M.acessorio.v }, "Papeleira a 1,00 m", M.acessorio.f);
    [["saboneteira", 0.1], ["toalheiro", 0.17]].forEach(function (t, i) {
      var lado = [-1, 1].map(function (q) { return v.s + q * (0.48 + t[1]); }).filter(function (sx) { return parede(v.e, sx - t[1], sx + t[1], 0.8, 1.2) && !it.some(function (k) { return k.lado === v.e && Math.abs(k.s - sx) < 0.3; }) && !(v.e === b.f && Math.abs(sx - b.barraF) < 0.45 + t[1]) && !(v.e === b.l && Math.abs(sx - b.barraL) < 0.45 + t[1] || v.e === b.l && Math.abs(sx - b.barraV) < 0.06 + t[1]) && !(s.x && bate(ret(v.e, sx - t[1], sx + t[1], 0, 0.1), s.x.R)); });
      if (lado.length) { var sx = lado[i % lado.length]; poe(t[0], "acs-acessorio", t[0], v.e, sx, 0.001, { Altura_montagem: M.acessorio.v }, (t[0] === "toalheiro" ? "Toalheiro" : "Saboneteira") + " a 1,00 m", M.acessorio.f); it[it.length - 1].lado = v.e; it[it.length - 1].s = sx; }
    });
    var al = b.D(B.comp + 0.12); poe("alarme", "acs-alarme", "botao", b.l, al, 0.001, { Altura_montagem: M.alarme.v }, "Botão de alarme a 0,40 m, ao alcance da bacia", M.alarme.f);
    if (s.x) {
      var x = s.x; poe("banco", "acs-banco", "inox", x.l, x.banco, 0.001, { Altura_assento: 0.46 }, "Banco articulado do boxe, a 0,46 m", "7.12.3"); poe("ducha", "acs-ducha", "ducha", x.e, x.meio, 0.001, { Altura_montagem: 1.0 }, "Chuveiro com ducha manual, comando a 1,00 m", "7.12.2");
      poe("barra-boxe", "acs-barra", "l-70", x.e, x.k ? x.meio - 0.02 : x.meio + 0.02, 0.001, { Altura_eixo: M.barraEixo.v }, "Barra em L do boxe, 70 × 70 cm", "7.12.3"); poe("alarme-boxe", "acs-alarme", "botao", x.l, x.banco, 0.001, { Altura_montagem: 0.3 + 0.1 }, "Botão de alarme dentro do boxe", M.alarme.f);
      /* o botão atrás do banco não se alcança: vai para a parede do chuveiro */
      var u = it[it.length - 1].op, qx = pt(x.e, x.k ? x.meio - 0.36 : x.meio + 0.36, 0.001); u.x = r4(qx[0]); u.z = r4(qx[1]); u.rotY = rot(x.e);
    }
    return it;
  }
  /* A PORTA: abre para fora, folha com vão ≥ 0,80 m, puxador e chapa do lado de dentro, símbolo do lado de fora, avisador sobre ela */
  function opsPorta(C, E, pre) {
    var it = [], av = [], ESQ = dep("EsqRegras", "./esqregras.js"), desc = ESQ && ESQ.CRITERIOS && ESQ.CRITERIOS.descontoVaoLivre ? ESQ.CRITERIOS.descontoVaoLivre.valor : 0.05, k = 0;
    E.forEach(function (e) { e.vaos.forEach(function (x) {
      var v = x.v; if (v.tipo !== "porta") return; k++; var op = { op: "instancia", id: v.id }, muda = [], folha = v.folha;
      if (!v.correr && (v.abreFora ? 1 : -1) === x.tr.lado) { op.inst = { Abre_para_fora: !v.abreFora }; muda.push("passa a abrir para fora"); }
      if ((v.correr ? v.largura : v.folha) - desc < M.porta.v - 0.02 - EPS) { var T = arr(ESQ && ESQ.PORTAS).filter(function (t) { return t.folha / 100 >= M.porta.v + desc - EPS; })[0]; if (v.famId === "ra-porta-giro" && T) { op.tipoId = T.tipoId; folha = T.folha / 100; muda.push("passa para folha de " + f2(folha) + " m"); } else av.push("A porta tem vão livre menor que 0,80 m: troque por uma maior (" + N9 + M.porta.f + ")."); }
      if (muda.length) it.push({ id: v.id, nome: "Porta: " + muda.join(" e "), fonte: N9 + M.porta.f, op: op });
      if (v.correr) return;
      /* a folha fechada fica na face de FORA (Lado_folha da família); a ferragem vai na face de dentro dela */
      var w = x.w, sFora = -x.tr.lado, f = EA().ptParede(w, v.t, sFora * (w.espessura / 2 - 0.036)), nIn = e.n, mao = v.maoDireita ? 1 : -1, xl = [nIn[1], -nIn[0]], u = EA().eixoU(w.rotY);   /* xl = +X da peça que olha para dentro */
      var dobX = mao * dot(u, xl);   /* a dobradiça está em +X ou −X da peça? */
      it.push({ id: pre + "ferragem-" + k, nome: "Puxador de 40 cm e chapa de proteção na porta", fonte: N9 + "4.6.6.3 e 6.11.2.7", op: { op: "familia", id: pre + "ferragem-" + k, famId: "acs-porta-ferragem", tipoId: "puxador-chapa", x: r4(f[0]), y: r4(C.chao), z: r4(f[1]), rotY: r4(Math.atan2(nIn[0], nIn[1])), inst: { Mao: dobX > 0 ? -1 : 1, Altura_montagem: 0.95 } } });
      if (k > 1) return;
      /* lado de fora: símbolo na parede ao lado da maçaneta e avisador em cima da porta */
      var nF = [-nIn[0], -nIn[1]], face = EA().ptParede(w, v.t, sFora * w.espessura / 2), sm = -mao, tl = v.t + sm * (v.largura / 2 + 0.22), L2 = num(w.comprimento, 0) / 2, rF = r4(Math.atan2(nF[0], nF[1]));
      it.push({ id: pre + "avisador", nome: "Avisador do alarme, do lado de fora", fonte: N9 + M.alarme.f, op: { op: "familia", id: pre + "avisador", famId: "acs-alarme", tipoId: "avisador", x: r4(face[0]), y: r4(C.chao), z: r4(face[1]), rotY: rF, inst: { Altura_montagem: Math.max(2.3, r4(v.topo - C.chao + 0.2)) } } });
      if (Math.abs(tl) < L2 - 0.12) { var pl = EA().ptParede(w, tl, sFora * w.espessura / 2); it.push({ id: pre + "placa", nome: "Placa tátil com Braille ao lado da porta", fonte: N9 + "5.4.1 (altura a conferir)", op: { op: "familia", id: pre + "placa", famId: "acs-placa", tipoId: "tatil", x: r4(pl[0]), y: r4(C.chao), z: r4(pl[1]), rotY: rF, inst: { Texto: "SANITÁRIO" } } }); }
    }); });
    if (!k) av.push("O cômodo não tem porta modelada: sem ela não dá para conferir a chegada.");
    return { itens: it, avisos: av };
  }
  function medidas(s) {
    var B = s.b.B;
    return [
      { texto: "Giro completo da cadeira", valor: "Ø 1,50 m", fonte: N9 + M.giro.f }, { texto: "Transferência ao lado da bacia", valor: "0,80 × 1,20 m", fonte: N9 + "7.5 b" },
      { texto: "Eixo da bacia até a barra lateral", valor: "0,40 m", fonte: N9 + M.barraLado.f }, { texto: "Borda da bacia, sem o assento", valor: f2(B.borda) + " m", fonte: N9 + M.bordaMin.f },
      { texto: "Barra lateral além da borda da bacia", valor: "0,50 m", fonte: N9 + M.barraAvanco.f }, { texto: "Barra do fundo além do eixo da bacia", valor: "0,30 m", fonte: N9 + M.barraFundoAlem.f },
      { texto: "Borda do lavatório", valor: f2(LAV.borda - LAV.desce) + " m", fonte: N9 + M.lavMin.f }, { texto: "Aproximação de frente ao lavatório", valor: "0,80 × 1,20 m, 0,30 m por baixo", fonte: N9 + "7.8 e 4.2.2" },
      { texto: "Altura livre embaixo do lavatório (mínimo 0,73 m)", valor: "conferir no produto", pendente: true, fonte: N9 + "7.8" }
    ];
  }
  function igual(a, b) { return a && a.famId === b.famId && a.tipoId === b.tipoId && ["x", "y", "z", "rotY"].every(function (k) { return Math.abs(num(a[k], 0) - num(b[k], 0)) < 0.0015; }) && Object.keys(b.inst || {}).every(function (k) { return (a.inst || {})[k] === b.inst[k]; }); }

  function resolver(o) {
    o = o || {}; var C = contexto(o); if (!C) return { ok: false, motivo: "Cômodo não encontrado. Dê nome ao banheiro (Ambiente) e tente de novo.", opcoes: [], falta: [], avisos: [] };
    var a = C.a, op = { obst: C.obst, boxe: !!o.boxe, bacia: o.bacia || (C.velhas.some(function (f) { return /bacia-convencional/.test(txt(f.famId)); }) ? "valvula" : "caixa"), baciaAtual: C.baciaAtual, lavAtual: C.lavAtual };
    var r = achar(C.L, a, a.pts, op, 3), pre = "acsb-" + txt(a.id).replace(/[^A-Za-z0-9_-]/g, "") + "-", out = { ok: r.sol.length > 0, ambiente: { id: a.id, nome: a.nome, area: a.area, pts: a.pts }, bacia: op.bacia, boxe: op.boxe, opcoes: [], falta: [], avisos: [], saem: [] };
    var porta = opsPorta(C, r.lados, pre); out.avisos = porta.avisos.slice();
    if (!r.sol.length) {
      /* QUANTO FALTA: 5 em 5 cm em cada parede, até 1,50 m */
      r.lados.forEach(function (e) { for (var m = 0.05; m <= 1.5 + EPS; m += 0.05) { var P2 = alargar(a.pts, e.i, m); if (achar(C.L, a, P2, op, 1, r.lados).sol.length) { out.falta.push({ lado: e.i, parede: e.parede, m: r4(m), texto: "Faltam " + Math.round(m * 100) + " cm: afaste a parede " + orienta(e) + (e.parede ? " (" + e.parede + ")" : "") + "." }); break; } } });
      out.falta.sort(function (x, y) { return x.m - y.m; }); out.falta = out.falta.slice(0, 3);
      out.motivo = "O banheiro acessível não cabe em \"" + a.nome + "\"" + (op.boxe ? " com o boxe" : "") + "." + (out.falta.length ? "" : " Mexer numa parede só não resolve: o cômodo é pequeno nas duas direções, ou há um móvel no caminho.");
      if (C.obst.length && achar(C.L, a, a.pts, { obst: [], boxe: op.boxe, bacia: op.bacia }, 1).sol.length) out.motivo += " Sem " + C.obst.map(function (x) { return x.nome; }).filter(Boolean).join(", ") + " no caminho, cabe.";
      return out;
    }
    var fams = {}; arr(o.estado && o.estado.familias).forEach(function (f) { if (f) fams[f.id] = f; });
    out.opcoes = r.sol.map(function (s, k) {
      var it = pecas(C, s, op).concat(porta.itens), novos = {}; it.forEach(function (i) { novos[i.id] = 1; });
      var saem = C.velhas.filter(function (f) { return !novos[f.id]; }), ops = saem.map(function (f) { return { op: "apagar", id: f.id }; });
      it.forEach(function (i) { if (i.op.op !== "familia" || !igual(fams[i.id], i.op)) ops.push(i.op); });
      if (!/\b(pne|pcd|acessivel)\b/.test(txt(a.norm))) ops.push({ op: "ajustarAmbiente", id: a.id, campos: { nome: txt(a.nome).slice(0, 72) + " PNE" } });
      var q = s.v.e === s.b.f ? "lavatório ao lado da bacia" : s.v.e === s.b.l ? "lavatório na parede da barra" : dot(s.v.e.d, s.b.f.d) > 0.9 || dot(s.v.e.d, s.b.f.d) < -0.9 ? "lavatório de frente para a bacia" : "lavatório do lado da transferência";
      return { id: "op" + (k + 1), nome: "Bacia na parede " + orienta(s.b.f) + ", " + q, itens: it.map(function (i) { return { id: i.id, nome: i.nome, fonte: i.fonte }; }), medidas: medidas(s), ops: ops, saem: saem.filter(function (f) { return !/^acsb-/.test(f.id); }).map(function (f) { return { id: f.id, famId: f.famId }; }),
        lote: ops.length ? { op: "lote", id: "acs-banheiro-" + txt(a.id), origem: "acs-banheiro", pedido: "Banheiro acessível: " + a.nome, ops: ops } : null, desenho: { sala: a.pts, bacia: s.b.corpo, transf: s.b.transf, lav: s.v.corpo, aprox: s.v.ap, boxe: s.x ? s.x.R : null, giro: s.giro, r: M.giro.v / 2, portas: r.portas, barras: [ret(s.b.f, s.b.barraF - 0.4, s.b.barraF + 0.4, 0.04, 0.08), ret(s.b.l, s.b.barraL - 0.4, s.b.barraL + 0.4, 0.04, 0.08), ret(s.v.e, s.v.s - 0.42, s.v.s - 0.38, 0.04, 0.08), ret(s.v.e, s.v.s + 0.38, s.v.s + 0.42, 0.04, 0.08)], obst: C.obst.map(function (x) { return x.pts; }) } };
    });
    return out;
  }
  /* de cima, no papel: −Z é o alto da folha */
  function orienta(e) { var n = e.n; return Math.abs(n[0]) > Math.abs(n[1]) ? (n[0] > 0 ? "da esquerda" : "da direita") : (n[1] > 0 ? "de cima" : "de baixo"); }

  /* ------------------------------------------------------------ CONFERIR o que já está no cômodo (peças de qualquer origem) */
  function conferir(o) {
    var C = contexto(o || {}); if (!C) return null; var a = C.a, E = lados(C.L, a, a.pts), out = { ambiente: a.id, faltas: [], ok: [], desenho: { giro: null, r: M.giro.v / 2, transf: null, aprox: null } };
    function diz(cod, bom, t, f) { (bom ? out.ok : out.faltas).push({ codigo: cod, texto: t, fonte: N9 + f }); }
    function acha(re) { return C.moveis.filter(function (m) { return re.test(txt(m.famId)); })[0]; }
    var b = acha(/bacia|vaso/i), lv = acha(/lavatorio|cuba/i), fams = arr(o.estado && o.estado.familias).filter(function (f) { return f && dentro([num(f.x, 0) + Math.sin(num(f.rotY, 0)) * 0.05, num(f.z, 0) + Math.cos(num(f.rotY, 0)) * 0.05], a.pts); });
    diz("BACIA", !!b, b ? "Bacia no modelo" : "Sem bacia no modelo", "7.7");
    if (b) {
      /* o lado em que a bacia encosta: o que tem a direção de saída dela */
      var dir = [Math.sin(num(b.rotY, 0)), Math.cos(num(b.rotY, 0))], f = E.filter(function (e) { return dot(e.n, dir) > 0.97; }).sort(function (p, q) { return Math.abs(dot(sub([b.x, b.z], p.p), p.n)) - Math.abs(dot(sub([b.x, b.z], q.p), q.n)); })[0];
      if (f) {
        var s = dot(sub([b.x, b.z], f.p), f.d), xs = b.pts.map(function (q) { return dot(sub(q, f.p), f.d); }), mi = Math.min.apply(null, xs), ma = Math.max.apply(null, xs), resto = C.obst.concat(lv ? [{ pts: lv.pts }] : []);
        var ok = [[mi - M.moduloL.v, mi], [ma, ma + M.moduloL.v]].some(function (t) { var R = ret(f, t[0], t[1], 0, M.moduloC.v), cabe = cabeNo(R, a.pts) && !resto.some(function (x) { return bate(x.pts, R); }); if (cabe) out.desenho.transf = R; return cabe; });
        diz("TRANSFERENCIA", ok, ok ? "Transferência de 0,80 × 1,20 m livre ao lado da bacia" : "Não há 0,80 × 1,20 m livres ao lado da bacia para passar da cadeira", "7.5 b");
      }
      var bd = b.valores && num(b.valores.Altura_borda, null); if (bd != null) diz("BORDA", bd >= M.bordaMin.v - EPS && bd <= M.bordaMax.v + EPS, "Borda da bacia a " + f2(bd) + " m (de 0,43 a 0,45 m)", M.bordaMin.f);
    }
    if (lv) { var hl = lv.valores && num(lv.valores.Altura_borda, null); if (hl != null) { hl += num(lv.y, 0) - C.chao; diz("LAVATORIO", hl >= M.lavMin.v - 0.001 && hl <= M.lavMax.v + 0.001, "Borda do lavatório a " + f2(hl) + " m (de 0,78 a 0,80 m)", M.lavMin.f); } }
    var nb = fams.filter(function (x) { return x.famId === "acs-barra"; }).length; diz("BARRAS", nb >= 3, nb + " barra(s) de apoio (3 na bacia)", "7.7.2.2"); diz("ALARME", fams.some(function (x) { return x.famId === "acs-alarme" && x.tipoId === "botao"; }), "Botão de alarme a 0,40 m", M.alarme.f);
    /* a altura das barras deitadas: eixo a 0,75 m; atrás da bacia com caixa acoplada, até 0,89 m */
    var dirB = b ? [Math.sin(num(b.rotY, 0)), Math.cos(num(b.rotY, 0))] : null; fams.forEach(function (x) {
      if (x.famId !== "acs-barra" || !dirB) return; var ab = null; try { ab = o.avaliarFam(x.famId, x.tipoId, x.inst); } catch (e) { ab = null; } var vb = (ab && ab.valores) || {}; if (vb.Vertical || num(vb.Altura_eixo, null) == null) return;
      var h = num(vb.Altura_eixo, 0) + num(x.y, 0) - C.chao, atras = dot([Math.sin(num(x.rotY, 0)), Math.cos(num(x.rotY, 0))], dirB) > 0.9, bom = Math.abs(h - M.barraEixo.v) <= 0.011 || (atras && h > M.barraEixo.v && h <= M.barraFundoCaixa.v + 0.001);
      if (!bom) diz("BARRA_ALTURA", false, "Barra de apoio com o eixo a " + f2(h) + " m (0,75 m; atrás da bacia com caixa acoplada, até 0,89 m)", atras ? M.barraFundoCaixa.f : M.barraEixo.f);
    });
    /* o que a folha de acessibilidade desenha: o giro com a maior folga e o módulo de frente para o lavatório (entra 0,30 m embaixo dele) */
    var gs = centros(a.pts, C.obst.concat(b ? [{ pts: b.pts, tol: M.sobBacia.v }] : [], lv ? [{ pts: lv.pts, tol: M.sobLavatorio.v }] : [])); out.desenho.giro = gs.length ? gs.map(function (c) { return { c: c, f: Math.min(1.2, distPol(c, a.pts)) - (b ? Math.max(0, 1.1 - distPol(c, b.pts)) : 0) - (lv ? Math.max(0, 1.0 - distPol(c, lv.pts)) : 0) }; }).sort(function (p, q) { return q.f - p.f; })[0].c : null;
    if (lv) { var dl = [Math.sin(num(lv.rotY, 0)), Math.cos(num(lv.rotY, 0))], fl = E.filter(function (e) { return dot(e.n, dl) > 0.97; }).sort(function (p, q) { return Math.abs(dot(sub([lv.x, lv.z], p.p), p.n)) - Math.abs(dot(sub([lv.x, lv.z], q.p), q.n)); })[0]; if (fl) { var sl = dot(sub([lv.x, lv.z], fl.p), fl.d), pf = Math.max.apply(null, lv.pts.map(function (q) { return dot(sub(q, fl.p), fl.n); })), Ra = ret(fl, sl - M.moduloL.v / 2, sl + M.moduloL.v / 2, Math.max(0, pf - M.sobLavatorio.v), Math.max(0, pf - M.sobLavatorio.v) + M.moduloC.v); if (cabeNo(Ra, a.pts)) out.desenho.aprox = Ra; } }
    return out;
  }

  /* o desenho do arranjo para a tela (SVG simples, em metros) */
  function svg(op, larg) {
    var d = op.desenho, b = bbox(d.sala), m = 0.18, W = b[2] - b[0] + 2 * m, H = b[3] - b[1] + 2 * m, k = Math.min((larg || 260) / W, (larg || 260) * 0.95 / H);
    function p(P, est) { return '<polygon points="' + P.map(function (q) { return ((q[0] - b[0] + m) * k).toFixed(1) + "," + ((q[1] - b[1] + m) * k).toFixed(1); }).join(" ") + '" style="' + est + '"/>'; }
    var g = d.giro, t = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (W * k).toFixed(0) + " " + (H * k).toFixed(0) + '" width="' + (W * k).toFixed(0) + '" height="' + (H * k).toFixed(0) + '" role="img" aria-label="Planta do banheiro">';
    t += p(d.sala, "fill:#fff;stroke:#39424e;stroke-width:5") + p(d.transf, "fill:#1f6fd1;fill-opacity:.13;stroke:#1f6fd1;stroke-width:1;stroke-dasharray:4 3") + p(d.aprox, "fill:#1f6fd1;fill-opacity:.07;stroke:#1f6fd1;stroke-width:1;stroke-dasharray:4 3");
    arr(d.portas).forEach(function (R) { t += p(R.slice(0, 2).concat([[R[1][0], R[1][1]]]), "fill:none;stroke:#f2a33a;stroke-width:7"); });
    t += '<circle cx="' + ((g[0] - b[0] + m) * k).toFixed(1) + '" cy="' + ((g[1] - b[1] + m) * k).toFixed(1) + '" r="' + (d.r * k).toFixed(1) + '" style="fill:none;stroke:#1f8a4c;stroke-width:1.6;stroke-dasharray:6 4"/>';
    arr(d.obst).forEach(function (P) { t += p(P, "fill:#c9ced6;stroke:#6b7480;stroke-width:1"); }); if (d.boxe) t += p(d.boxe, "fill:#dff1f7;stroke:#4a90a4;stroke-width:1.4");
    t += p(d.bacia, "fill:#f4f5f7;stroke:#39424e;stroke-width:1.6") + p(d.lav, "fill:#f4f5f7;stroke:#39424e;stroke-width:1.6"); arr(d.barras).forEach(function (P) { t += p(P, "fill:#8a94a3;stroke:#39424e;stroke-width:.6"); });
    function rot2(P, s) { var c = [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2]; return '<text x="' + ((c[0] - b[0] + m) * k).toFixed(1) + '" y="' + ((c[1] - b[1] + m) * k + 3).toFixed(1) + '" text-anchor="middle" style="font:600 10px sans-serif;fill:#39424e">' + s + "</text>"; }
    return t + rot2(d.bacia, "bacia") + rot2(d.lav, "lavatório") + (d.boxe ? rot2(d.boxe, "boxe") : "") + '<text x="' + ((g[0] - b[0] + m) * k).toFixed(1) + '" y="' + ((g[1] - b[1] + m) * k + 4).toFixed(1) + '" text-anchor="middle" style="font:600 11px sans-serif;fill:#1f8a4c">giro 1,50 m</text></svg>';
  }

  var api = { resolver: resolver, conferir: conferir, svg: svg, MEDIDAS: M, BACIA: BACIA, LAV: LAV, bate: bate, cabeNo: cabeNo, _int: { contexto: contexto, lados: lados } };
  global.AcsBanheiro = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
