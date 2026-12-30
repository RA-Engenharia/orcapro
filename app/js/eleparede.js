/* =====================================================================
 * eleparede.js — O ELETRODUTO NA HORIZONTAL PELA PAREDE (29/12/2026, pedido #244). Motor PURO, ES5, Node-testável.
 *
 * O pedido do Rogério: "no Brasil, quando é parede de vedação, eles cortam e passam também na horizontal, puxando de um ponto para outro, de uma
 * tomada para outra, para economizar tubo". Este arquivo sabe três coisas, e quem decide o traçado é o js/eletracado.js (critério "tracado"):
 *   1. ONDE se pode cortar na horizontal: cortavel(caixa) — a parede de vedação sim; a de bloco estrutural, a de concreto, o muro e a parede fina não;
 *      a drywall não se corta (o eletroduto passa pelos furos dos montantes).
 *   2. O CAMINHO entre duas caixas por dentro da parede: corrida(X, A, B) — reto na mesma parede, dobrando o canto, por baixo da janela; nunca pelo vão da
 *      porta, por pilar, por tubo, pelo quadro, por cima de outra caixa nem no mesmo trecho em que a outra face já foi cortada.
 *   3. QUEM se liga a quem: encadeia(nos, custo, K) — junta as tomadas do cômodo enquanto isso barateia, dentro da capacidade do eletroduto.
 *   4. A CHEGADA EM DIAGONAL (pedido #262: "para evitar que tenha que colocar outra caixinha de passagem, você pode fazer o corte na parede assim, em diagonal"): chega(X, D) — a descida
 *      que não cabe no prumo da caixa (janela, tubo, pilar) desce ao lado e entra na caixa por um corte inclinado, um eletroduto só, sem caixa e sem ir ao pé da parede.
 *
 * ⚠ NUNCA NA HORIZONTAL NEM NA DIAGONAL EM PAREDE ESTRUTURAL: a parede é a estrutura (js/alvcaderno.js, folha "ELETRODUTO E CAIXINHA"; Caderno de Encargos da
 *   SUDECAP, cap. 7, 2025: na alvenaria estrutural o horizontal vai na laje). Em vedação o mesmo caderno manda o horizontal pelos furos dos blocos.
 * ⚠ NENHUMA norma lida dá o limite do rasgo horizontal em parede de vedação: a profundidade (um terço da espessura), o comprimento e a folga do vão são
 *   critério RA, declarados em js/eleregras.js TRAJETO.
 * ⚠ PAREDE SEM TIPO: o modelo que não diz a função da parede é lido como vedação, e o traçado avisa — quem tem alvenaria estrutural marca o tipo da parede.
 * Teste: node tools/test-ele-parede.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function traj(k) { return dep("EleRegras", "./eleregras.js").TRAJETO[k].valor; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function d3(a, b) { var x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2]; return Math.sqrt(x * x + y * y + z * z); }
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }
  var RT = 0.0125, LADO = 0.04, FUNDO = 0.026, CX = 0.06, CXLADO = 0.035;   /* geometria: meia largura do corrugado DN 25; do centro da 4×2 à boca do lado e à de cima/baixo; o que uma caixa ocupa; a meia largura dela em pé (7 cm, a da família ele-caixa-4x2): é o que conta para quem passa a prumo, ao lado */

  /* ---------------------------------------------------------------- 1) ONDE SE CORTA
     c = a parede do modelo (estado.caixas, op "parede"); prof = da face até o fundo do rasgo (m).
     → { ok, semRasgo (passa por dentro, sem cortar), tipo: "vedacao"|"seca"|"estrutural"|"concreto"|"muro"|"fina", semTipo, motivo } */
  function funcaoDe(c) {
    var tp = c && c.tipoParede && typeof c.tipoParede === "object" ? c.tipoParede : null, AT = dep("AlvTipos", "./alvtipos.js"), T0 = tp && AT && AT.TIPOS ? AT.TIPOS[txt(tp.id)] : null;
    if (c && c.graute && c.graute.ativo) return "estrutural";
    var f = tp && (tp.funcao || (T0 && T0.funcao)); if (f) return txt(f);
    var AA = dep("AlvAssentamento3d", "./alvassentamento3d.js"), AU = dep("AlvUnidades", "./alvunidades.js"), fam = null;
    try { fam = AA && AA.familiaDe && AU && AU.familia ? AU.familia(AA.familiaDe(c, false)) : null; } catch (e) { fam = null; }
    return fam && fam.funcao ? txt(fam.funcao) : "";
  }
  function materialDe(c) {
    var tp = c && c.tipoParede && typeof c.tipoParede === "object" ? c.tipoParede : null, nuc = tp && arr(tp.camadas).filter(function (k) { return k && k.face === "nucleo"; })[0];
    return txt(tp && tp.rotulo) + " " + txt(nuc && (txt(nuc.material) + " " + txt(nuc.rotulo))) + " " + txt(c && c.material);
  }
  function cortavel(c, espessura, prof) {
    var m = materialDe(c), f = funcaoDe(c), e = num(espessura, num(c && c.espessura, 0)), id = txt(c && c.id), p = num(prof, 0.03 + RT);
    if (f === "estrutural") return { ok: false, tipo: "estrutural", motivo: "a parede " + id + " é de bloco estrutural" };
    if (c && c.muro) return { ok: false, tipo: "muro", motivo: "a parede " + id + " é muro" };
    if ((c && c.drywall) || (c && c.tipoParede && c.tipoParede.seco) || /drywall|gesso acartonado|(steel|wood) ?frame/i.test(m)) return { ok: true, semRasgo: true, tipo: "seca", motivo: "" };
    if (/concreto/i.test(m) && !/bloco/i.test(m)) return { ok: false, tipo: "concreto", motivo: "a parede " + id + " é de concreto" };
    if (p > e * traj("rasgoFracao") + 1e-9) return { ok: false, tipo: "fina", motivo: "a parede " + id + " tem " + cm(e) + " cm e o rasgo de " + cm(p) + " cm passa de um terço dela" };
    return { ok: true, semRasgo: false, tipo: "vedacao", semTipo: !f, motivo: "" };
  }
  /* o corte horizontal ou inclinado nesta parede é proibido? (a estrutural; a fina e o muro são critério de economia, não proibição) */
  function estrutural(c) { return funcaoDe(c) === "estrutural"; }

  /* ---------------------------------------------------------------- 2) O CAMINHO ENTRE DUAS CAIXAS
     X = { PW (paredes do traçado: { w, c, u, n, h, e, y0, y1 }), caixaDe(id) → a parede do modelo, vaoCruza(W, s, ya, yb, folga), tubos [{ id, a, b, r }], caixas [{ id, p }],
           quadro { p, u, largura, altura }, rasgos [{ p, q, W }] (os cortes que já existem), postos [[p, q]] (os eletrodutos que já existem) }
     A, B = { id, p: [x, y, z], W, soVertical }
     → { P, L, horizontal, vertical, semRasgo (m que passam sem cortar), curvas, paredes [ids] } | { motivo } */
  function sDe(W, x, z) { return (x - W.c[0]) * W.u[0] + (z - W.c[1]) * W.u[1]; }
  function tDe(W, x, z) { return (x - W.c[0]) * W.n[0] + (z - W.c[1]) * W.n[1]; }
  function naParede(W, p) { return Math.abs(sDe(W, p[0], p[2])) <= W.h + 0.002 && Math.abs(tDe(W, p[0], p[2])) <= W.e + 0.002 && p[1] >= W.y0 - 0.01 && p[1] <= W.y1 + 0.01; }
  function paralelas(W, V) { return Math.abs(W.u[0] * V.u[1] - W.u[1] * V.u[0]) < 0.02; }
  /* onde se cruzam a reta de a ao longo de u e a de b ao longo de v (planta) */
  function cruza(a, u, b, v) { var D = u[0] * v[1] - u[1] * v[0]; if (Math.abs(D) < 0.05) return null; var k = ((b[0] - a[0]) * v[1] - (b[1] - a[1]) * v[0]) / D; return [a[0] + u[0] * k, a[1] + u[1] * k]; }
  function dSegSeg(a, b, c, d) {   /* a menor distância entre dois segmentos (por amostras de 2 cm do 1º: basta para folgas de centímetros) */
    var L = d3(a, b), n = Math.max(1, Math.ceil(L / 0.02)), w = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], l2 = w[0] * w[0] + w[1] * w[1] + w[2] * w[2] || 1e-12, m = 1e9;
    for (var i = 0; i <= n; i++) { var x = [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, a[2] + (b[2] - a[2]) * i / n], k = Math.max(0, Math.min(1, ((x[0] - c[0]) * w[0] + (x[1] - c[1]) * w[1] + (x[2] - c[2]) * w[2]) / l2)); m = Math.min(m, d3(x, [c[0] + w[0] * k, c[1] + w[1] * k, c[2] + w[2] * k])); }
    return m;
  }
  function classe(X, W) { X._cl = X._cl || {}; var k = txt(W.w.id); if (!X._cl[k]) { var c = X.caixaDe ? X.caixaDe(k) : null; X._cl[k] = cortavel(c || W.w, 2 * W.e, 0.03 + RT); } return X._cl[k]; }
  /* o trecho p → q cabe na parede? → { semRasgo: m, W: [ids] } | { motivo, tipo } */
  function livre(X, p, q, foraIds, horizontal, folgaLado) {   /* folgaLado: a distância mínima para os lados do vão, quando quem pergunta já tem a dele (a descida ao lado do batente) */
    var L = d3(p, q), n = Math.max(1, Math.ceil(L / 0.04)), sem = 0, ids = {}, k, i;   /* ⚠ a cada 4 cm no máximo: o tubo fino com a folga dos lados ocupa 4,5 cm, e de 5 em 5 a conta às vezes passava por cima dele sem ver */
    /* ⚠ o corte INCLINADO passa ao lado do canto da janela, não só por baixo dela: a folga do vão (rasgoFolgaVao) vale para os lados também. Com os 2 cm do corte deitado, a diagonal
       cortava a ponta da contraverga */
    var fl = folgaLado != null ? folgaLado : !horizontal ? 0.05 : (Math.abs(q[1] - p[1]) > 0.2 * L ? traj("rasgoFolgaVao") - 0.002 : 0.02);
    for (i = 0; i <= n; i++) {
      var x = [p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, p[2] + (q[2] - p[2]) * i / n], Ws = X.PW.filter(function (W) { return naParede(W, x); });
      if (!Ws.length) return { tipo: "sem parede", motivo: "não há parede de um ponto ao outro" };
      for (k = 0; k < Ws.length; k++) {
        var W = Ws[k], cl = classe(X, W); if (!cl.ok && (horizontal || cl.tipo !== "estrutural")) return { tipo: cl.tipo, motivo: cl.motivo, parede: txt(W.w.id) };
        var f = traj("rasgoFolgaVao"), v = X.vaoCruza ? X.vaoCruza(W, sDe(W, x[0], x[2]), x[1] - f, x[1] + f, fl) : null;
        if (v) return { tipo: v.tipo === "pilar" || v.tipo === "tubo" ? v.tipo : "vão", motivo: (v.tipo === "pilar" ? "o pilar " + v.id : (v.tipo === "tubo" ? "o tubo " + v.id : "a " + (v.tipo === "janela" ? "janela " : (v.tipo === "porta" ? "porta " : "abertura ")) + v.id)) + " está no caminho", vao: v, parede: txt(W.w.id) };
        ids[txt(W.w.id)] = 1;
      }
      if (Ws.every(function (W) { return classe(X, W).semRasgo; })) sem += L / (n + 1);
    }
    var T = arr(X.tubos).filter(function (t) { return dSegSeg(p, q, t.a, t.b) < t.r + RT + traj("folgaTubo") - 0.002; })[0]; if (T) return { tipo: "tubo", motivo: "o tubo " + T.id + " está no caminho" };
    var C = arr(X.caixas).filter(function (c) { return !foraIds[c.id] && dSegSeg(p, q, c.p, c.p) < (folgaLado != null ? CXLADO + RT : CX); })[0]; if (C) return { tipo: "caixa", motivo: "a caixa " + C.id + " está no caminho" };
    if (X.quadro && X.quadro.p) {
      var Q = X.quadro, u = Q.u || [1, 0], hl = num(Q.largura, 0.4) / 2 + 0.05, ha = num(Q.altura, 0.5) / 2 + 0.05;
      for (i = 0; i <= n; i++) { var y = [p[0] + (q[0] - p[0]) * i / n - Q.p[0], p[1] + (q[1] - p[1]) * i / n - Q.p[1], p[2] + (q[2] - p[2]) * i / n - Q.p[2]], s = y[0] * u[0] + y[2] * u[1], t = -y[0] * u[1] + y[2] * u[0]; if (Math.abs(s) < hl && Math.abs(y[1]) < ha && Math.abs(t) < 0.15) return { tipo: "quadro", motivo: "o quadro está no caminho" }; }
    }
    /* o mesmo trecho da parede já cortado: pela outra face (os dois rasgos juntos passam de um terço da espessura) ou em cima deste */
    var R = arr(X.rasgos).filter(function (r) { return L > 0.12 && sobrepoe(p, q, r.p, r.q); })[0]; if (R) return { tipo: "rasgo", motivo: "a parede já está cortada ali, do outro lado" };
    var O = arr(X.postos).filter(function (r) { return L > 0.12 && emCima(p, q, r[0], r[1]); })[0]; if (O) return { tipo: "ocupado", motivo: "já há eletroduto nesse lugar" };
    return { semRasgo: sem, W: Object.keys(ids) };
  }
  function faixa(p, q, a, b) {   /* quanto de a → b anda ao lado de p → q (m), a distância em planta e em altura; null se não são paralelos */
    var L = d3(p, q), M = d3(a, b); if (L < 0.05 || M < 0.05) return null;
    var u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L, (q[2] - p[2]) / L], v = [(b[0] - a[0]) / M, (b[1] - a[1]) / M, (b[2] - a[2]) / M]; if (Math.abs(u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) < 0.98) return null;
    function t(x) { return (x[0] - p[0]) * u[0] + (x[1] - p[1]) * u[1] + (x[2] - p[2]) * u[2]; }
    var ta = t(a), w = [a[0] - p[0] - u[0] * ta, a[1] - p[1] - u[1] * ta, a[2] - p[2] - u[2] * ta], tb = t(b);
    return { m: Math.min(L, Math.max(ta, tb)) - Math.max(0, Math.min(ta, tb)), lado: Math.sqrt(w[0] * w[0] + w[2] * w[2]), alto: Math.abs(w[1]) };
  }
  function sobrepoe(p, q, a, b) { var f = faixa(p, q, a, b); return !!f && f.m > 0.10 && f.lado > 0.025 && f.lado < 0.30 && f.alto < traj("rasgoFaces"); }
  function emCima(p, q, a, b) { var f = faixa(p, q, a, b); return !!f && f.m > 0.05 && f.lado <= 0.025 && f.alto < 0.025; }

  function corrida(X, A, B) {
    var WA = A.W, WB = B.W; if (!WA || !WB) return { tipo: "sem parede", motivo: "o ponto não está em parede" };
    var a = [A.p[0], A.p[2]], b = [B.p[0], B.p[2]], planos = [], best = null, porque = null, fora = {}; fora[A.id] = 1; fora[B.id] = 1; arr(A.ids).concat(arr(B.ids)).forEach(function (i) { fora[i] = 1; });
    if (paralelas(WA, WB)) { if (Math.abs(tDe(WA, b[0], b[1]) - tDe(WA, a[0], a[1])) < 0.012) planos.push([a, b]); }
    else { var c = cruza(a, WA.u, b, WB.u); if (c) planos.push([a, c, b]); }
    X.PW.forEach(function (W3) {   /* dois cantos: a parede do meio */
      if (W3 === WA || W3 === WB || paralelas(W3, WA) || paralelas(W3, WB)) return;
      [-1, 1].forEach(function (sg) { var t3 = sg * (W3.e - 0.03), o3 = [W3.c[0] + W3.n[0] * t3, W3.c[1] + W3.n[1] * t3], c1 = cruza(a, WA.u, o3, W3.u), c2 = cruza(o3, W3.u, b, WB.u); if (c1 && c2 && Math.abs(c1[0] - c2[0]) + Math.abs(c1[1] - c2[1]) > 0.12) planos.push([a, c1, c2, b]); });
    });
    /* ⚠ (#262) com as duas caixas na MESMA parede, os dois cantos caem no mesmo ponto: o eletroduto ia até a parede do fundo e voltava por cima dele mesmo, com uma caixa de derivação no meio */
    var pa = traj("pesoParede"), ps = traj("pesoParedeSeca"), LM = traj("rasgoMax"), EL = dep("EleTabelas", "./eletabelas.js").ELETRODUTO;
    planos.forEach(function (pl) {
      var Lh = 0; for (var i = 1; i < pl.length; i++) Lh += Math.sqrt(Math.pow(pl[i][0] - pl[i - 1][0], 2) + Math.pow(pl[i][1] - pl[i - 1][1], 2));
      if (Lh > LM + 1e-9) { porque = porque || { tipo: "longe", motivo: "o corte na horizontal passaria de " + String(LM).replace(".", ",") + " m" }; return; }
      if (Lh < 0.15 && Math.abs(A.p[1] - B.p[1]) < 0.25) return;
      var ys = [Math.min(A.p[1], B.p[1]), Math.max(A.p[1], B.p[1])], feitos = {};
      for (var iy = 0; iy < ys.length && iy < 6; iy++) {
        var y0 = ys[iy], ch = Math.round(y0 * 1000); if (feitos[ch]) continue; feitos[ch] = 1;
        [0, 0.04, -0.04].some(function (dy) {
          var r = monta(pl, y0 + dy, Lh);
          if (r.motivo) {
            if (!porque || porque.tipo === "longe" || porque.tipo === "sem parede") porque = r;
            /* por baixo da janela: 10 cm (rasgoFolgaVao) sob o peitoril, se sobra parede */
            if (r.vao && num(r.vao.peitoril, 0) > 0.35 && !dy) { var Wv = X.PW.filter(function (W) { return txt(W.w.id) === r.parede; })[0], yb = Wv ? Wv.y0 + num(r.vao.peitoril, 0) - traj("rasgoFolgaVao") - 0.02 : null; if (yb != null && yb < y0 - 0.01) ys.push(yb); }
            return r.tipo !== "ocupado" && r.tipo !== "rasgo";
          }
          if (!best || r.custo < best.custo - 1e-6) best = r; return true;
        });
        chanfra(pl, y0, Lh);
      }
      /* ⚠ EM DIAGONAL, DE CAIXA A CAIXA (29/12/2026, #262): caixas em alturas diferentes iam na horizontal e subiam em pé, com um canto de 90° no meio da parede; a reta inclinada até
         diagonalGraus é mais curta e não faz curva nenhuma. A de até 25 cm de diferença já ia inclinada (monta) */
      var hBA = Math.abs(B.p[1] - A.p[1]); if (hBA > 0.25 && hBA <= (Lh - 2 * LADO) * tgMax() + 1e-9) [0, 0.04, -0.04].some(function (dy) { var r = monta(pl, A.p[1] + dy, Lh, { reta: dy }); return serve(r) || (r.tipo !== "ocupado" && r.tipo !== "rasgo"); });
    });
    return best || porque || { tipo: "sem parede", motivo: "não há parede de um ponto ao outro" };

    function serve(r) { if (r.motivo) return false; if (!best || r.custo < best.custo - 1e-6) best = r; return true; }
    /* o canto entre o pedaço em pé e o deitado vira um corte a 45°: o maior que cabe, depois a metade. Só entra quando está livre e sai mais barato que o canto */
    function chanfra(pl, y, Lh) {
      if (Lh < 0.05) return; var hA = Math.abs(y - A.p[1]), hC = Math.abs(y - B.p[1]); if (hA <= 0.25 && hC <= 0.25) return;
      serve(monta(pl, y, Lh, { corte: 1, boca: 0 })) || serve(monta(pl, y, Lh, { corte: 1, boca: traj("diagonalBoca") })) || serve(monta(pl, y, Lh, { corte: 0.5, boca: traj("diagonalBoca") }));
    }
    /* V (variante): { reta: dy } = a reta inclinada de uma caixa à outra; { corte, boca } = o canto chanfrado (corte: a fração do maior que cabe; boca: o reto que fica antes da caixa do outro lado) */
    function monta(pl, y, Lh, V) {
      var P = [], n = pl.length - 1, hB = B.p[1] - A.p[1], reta = !!V && V.reta != null, inclina = reta || (Math.abs(hB) <= 0.25 && y >= Math.min(A.p[1], B.p[1]) - 0.045 && y <= Math.max(A.p[1], B.p[1]) + 0.045), dy = reta ? V.reta : (inclina ? y - (Math.abs(y - A.p[1]) < Math.abs(y - B.p[1]) ? A.p[1] : B.p[1]) : 0), ac = 0, curvas = n - 1;
      if (V && !reta && inclina) return { tipo: "curva", motivo: "já vai inclinado" };
      function dir(i, j) { var L = Math.sqrt(Math.pow(pl[j][0] - pl[i][0], 2) + Math.pow(pl[j][1] - pl[i][1], 2)) || 1; return [(pl[j][0] - pl[i][0]) / L, (pl[j][1] - pl[i][1]) / L]; }
      function altura(k) { if (!inclina) return y; for (var i = 1, s = 0; i <= k; i++) s += Math.sqrt(Math.pow(pl[i][0] - pl[i - 1][0], 2) + Math.pow(pl[i][1] - pl[i - 1][1], 2)); return A.p[1] + dy + hB * (k ? s / Lh : 0); }
      var uA = dir(0, 1), uB = dir(n, n - 1), vA = !inclina && Math.abs(y - A.p[1]) > 0.045, vB = !inclina && Math.abs(y - B.p[1]) > 0.045;
      if ((vA && Math.abs(y - A.p[1]) < 0.25) || (vB && Math.abs(y - B.p[1]) < 0.25)) return { tipo: "curva", motivo: "não há altura para a curva do eletroduto" };
      if (Lh < 0.05) P.push([a[0], A.p[1] + (hB > 0 ? FUNDO : -FUNDO), a[1]], [b[0], B.p[1] + (hB > 0 ? -FUNDO : FUNDO), b[1]]);   /* no mesmo prumo: um pedaço em pé */
      else { if (vA) { P.push([a[0], A.p[1] + (y > A.p[1] ? FUNDO : -FUNDO), a[1]], [a[0], y, a[1]]); curvas++; } else P.push([a[0] + uA[0] * LADO, altura(0), a[1] + uA[1] * LADO]);
      for (var i = 1; i < n; i++) P.push([pl[i][0], altura(i), pl[i][1]]);
      if (vB) { P.push([b[0], y, b[1]], [b[0], B.p[1] + (y > B.p[1] ? FUNDO : -FUNDO), b[1]]); curvas++; } else P.push([b[0] + uB[0] * LADO, altura(n), b[1] + uB[1] * LADO]); }
      if (V && !reta && !corta45()) return { tipo: "curva", motivo: "não há lugar para a diagonal" };
      var L = 0, h = 0, v = 0, sem = 0, ids = {};
      for (i = 1; i < P.length; i++) {
        var hz = Math.abs(P[i][0] - P[i - 1][0]) + Math.abs(P[i][2] - P[i - 1][2]) > 0.005, l0 = d3(P[i - 1], P[i]); if (l0 < 0.005) continue;
        var r = livre(X, P[i - 1], P[i], fora, hz); if (r.motivo) return r;
        L += l0; if (hz) h += l0; else v += l0; sem += r.semRasgo; r.W.forEach(function (w) { ids[w] = 1; });
      }
      if (curvas > EL.curvasMax || L > EL.trechoInterno_m - EL.reducaoPorCurva_m * curvas) return { tipo: "longe", motivo: "o trecho passaria de " + EL.curvasMax + " curvas ou do comprimento sem caixa" };
      return { P: P, L: L, horizontal: h, vertical: v, semRasgo: sem, curvas: curvas, paredes: Object.keys(ids), custo: (L - sem) * pa + sem * ps };
      function corta45() {   /* troca P[canto] por dois pontos: um no pedaço em pé, outro no deitado */
        if (!vA && !vB) return false;
        /* (o que sobra deitado: nada, quando a diagonal entra na caixa; o reto da boca; ou 15 cm antes da dobra no canto das paredes) */
        var m = P.length, fim = [], ini = [], resto = m === 3 ? V.boca : (vA && vB && m === 4 ? 0 : 0.15);
        if (vA) { var l1 = d3(P[1], P[2]) - resto, k1 = tam(d3(P[0], P[1]), vB && m === 4 ? l1 / 2 : l1); if (k1 == null || (m === 3 && !V.boca && l1 - k1 > 0.01)) return false; ini = [P[0], anda(P[1], P[0], k1)].concat(d3(P[1], P[2]) - k1 > 0.01 ? [anda(P[1], P[2], k1)] : []); if (ini.length < 3) curvas -= 0.5; } else ini = [P[0]];
        if (vB) { var a2 = P[m - 3], c2 = P[m - 2], l2 = d3(a2, c2) - resto, k2 = tam(d3(c2, P[m - 1]), vA && m === 4 ? l2 / 2 : l2); if (k2 == null || (m === 3 && !V.boca && l2 - k2 > 0.01)) return false; fim = (d3(a2, c2) - k2 > 0.01 ? [anda(c2, a2, k2)] : []).concat([anda(c2, P[m - 1], k2), P[m - 1]]); if (fim.length < 3) curvas -= 0.5; } else fim = [P[m - 1]];
        P = ini.concat(P.slice(vA ? 2 : 1, vB ? m - 2 : m - 1), fim); return true;
      }
      /* (o pedaço em pé que sobra tem ao menos 10 cm: é onde a curva de cima cabe) */
      function tam(alto, deitado) { var k = Math.min(alto - 0.10, deitado) * V.corte; return k >= 0.10 ? k : null; }
      function anda(p, q, k) { var L0 = d3(p, q) || 1; return [p[0] + (q[0] - p[0]) * k / L0, p[1] + (q[1] - p[1]) * k / L0, p[2] + (q[2] - p[2]) * k / L0]; }
    }
  }

  function tgMax() { return Math.tan(traj("diagonalGraus") * Math.PI / 180); }
  /* ---------------------------------------------------------------- 2b) A CHEGADA EM DIAGONAL (29/12/2026, #262)
     ⚠ Roteiro do defeito: a tomada embaixo da janela. A descida ia ao lado do vão até a altura da caixa e corria deitada até ela; e, sem lugar junto do batente, descia ao PÉ da parede,
       corria no contrapiso e subia: três curvas de 90°, e a caixa de passagem no rodapé que ninguém quer ver. Na obra o corte sai da lateral da tomada e sobe inclinado até a descida.
     X = o mesmo da corrida · D = { id, ids (os nomes da caixa), p (o centro dela), W, sJ (o prumo da descida, ao longo da parede), alto (até onde a descida vem, em altura), direta (sem o
       trecho reto na boca: metade da curva) }
     → { P: [o pé da descida, (onde a diagonal acaba), a boca da caixa], L (m na parede, do pé à boca), sobe (quanto o pé fica acima da boca; 0 = deitado), curvas (voltas de 90°, com a do pé) }
       | { motivo, tipo }
     A diagonal é a mais alta que passa em `livre` (a mais curta): até diagonalGraus, por baixo do peitoril e ao lado do canto da janela com a folga do vão, sem tubo, pilar, quadro nem outra
     caixa. Não cabendo nenhuma, o corte deitado; nem ele, o motivo. Parede que não aceita corte (cortavel) responde com o motivo dela: a de bloco ESTRUTURAL nunca passa daqui. */
  function chega(X, D) {
    var W = D.W, s0 = sDe(W, D.p[0], D.p[2]), t0 = tDe(W, D.p[0], D.p[2]), sg = D.sJ > s0 ? 1 : -1, ds = Math.abs(D.sJ - s0), LM = traj("rasgoMax"), boca = traj("diagonalBoca"), pq = null, fora = {}, i, j, up, q;
    [D.id].concat(arr(D.ids)).forEach(function (k) { if (k != null) fora[k] = 1; });
    if (ds > LM + 1e-9) return { tipo: "longe", motivo: "o corte passaria de " + String(LM).replace(".", ",") + " m" };
    function em(s, y) { return [W.c[0] + W.u[0] * s + W.n[0] * t0, y, W.c[1] + W.u[1] * s + W.n[1] * t0]; }
    function nao(r) { if (r.motivo && !pq) pq = r; return !!r.motivo; }
    var DY = [0, 0.04, -0.04], RETO = D.direta || ds - LADO - boca < 0.15 ? [0] : [boca, 0];
    for (i = 0; i < DY.length; i++) for (j = 0; j < RETO.length; j++) {
      var yB = D.p[1] + DY[i], run = ds - LADO - RETO[j], fim = em(s0 + sg * (LADO + RETO[j]), yB), bc = em(s0 + sg * LADO, yB); if (run < 0.05) continue;
      if (RETO[j]) { q = livre(X, fim, bc, fora, true); if (nao(q)) continue; }
      for (up = Math.min(run * tgMax(), D.alto - yB - 0.15); up >= 0.10; up -= 0.05) {
        var pe = em(D.sJ, yB + up); q = livre(X, pe, fim, fora, true);
        if (!nao(q)) return { P: RETO[j] ? [pe, fim, bc] : [pe, bc], L: d3(pe, fim) + RETO[j], sobe: up, curvas: RETO[j] ? 1 : 1 - Math.atan2(up, run) / (Math.PI / 2) };
        if (classe(X, W).ok === false) return q;
      }
    }
    for (i = 0; i < DY.length; i++) { var a = em(D.sJ, D.p[1] + DY[i]), b = em(s0 + sg * LADO, D.p[1] + DY[i]); if (d3(a, b) > 0.05 && !nao(livre(X, a, b, fora, true))) return { P: [a, b], L: d3(a, b), sobe: 0, curvas: 1 }; }
    return pq || { tipo: "curva", motivo: "não há lugar para a curva do eletroduto" };
  }

  /* ---------------------------------------------------------------- 3) QUEM SE LIGA A QUEM
     nos = [{ id, S: { circuito: 1 }, raiz: custo de chegar nele pelo teto (ou 0: já tem eletroduto), fixo: bool (já ligado: é sempre raiz) }]
     liga(i, j, S, A, B) → { custo, r (a corrida) } | null (A, B: os dois grupos) · pesoDe(S) ≤ K · maxCirc: circuitos no máximo num eletroduto de parede · grauMax: eletrodutos por caixa ·
     aceitou(e): chamado a cada ligação feita (o lugar dela na parede fica ocupado)
     Junta dois grupos pela ligação que mais poupa: some a raiz mais cara dos dois e entra a corrida. → [{ nos: [ids], raiz: id, S, arestas: [{ de, para, S, r }] }] */
  function encadeia(nos, liga, op) {
    var G = nos.map(function (n, i) { return { nos: [i], S: copiaS(n.S), raiz: n.raiz, fixo: !!n.fixo, ar: [] }; }), dono = nos.map(function (n, i) { return i; }), grau = nos.map(function () { return 1; }), GM = num(op.grauMax, 3);
    function copiaS(S) { var o = {}; Object.keys(S || {}).forEach(function (k) { o[k] = 1; }); return o; }
    function uniao(a, b) { var o = copiaS(a); Object.keys(b).forEach(function (k) { o[k] = 1; }); return o; }
    for (;;) {
      var best = null;
      for (var i = 0; i < nos.length; i++) for (var j = i + 1; j < nos.length; j++) {
        var A = G[dono[i]], B = G[dono[j]]; if (A === B || (A.fixo && B.fixo) || grau[i] >= GM || grau[j] >= GM) continue;
        var S = uniao(A.S, B.S); if (op.pesoDe(S) > op.K + 1e-9 || Object.keys(S).length > op.maxCirc) continue;
        var e = liga(i, j, S, A, B); if (!e) continue;
        var ganho = (A.fixo ? B.raiz : (B.fixo ? A.raiz : Math.max(A.raiz, B.raiz))) - e.custo;
        if (ganho > num(op.ganhoMin, 0.05) && (!best || ganho > best.g + 1e-6)) best = { g: ganho, i: i, j: j, e: e, S: S };
      }
      if (!best) break;
      var a = G[dono[best.i]], b = G[dono[best.j]], idx = G.indexOf(a), ib = G.indexOf(b);
      a.nos = a.nos.concat(b.nos); a.S = best.S; a.raiz = a.fixo ? a.raiz : (b.fixo ? b.raiz : Math.min(a.raiz, b.raiz)); a.fixo = a.fixo || b.fixo; a.ar = a.ar.concat(b.ar, [{ i: best.i, j: best.j, r: best.e.r }]);
      b.nos.forEach(function (k) { dono[k] = idx; }); G[ib] = null; grau[best.i]++; grau[best.j]++; if (op.aceitou) op.aceitou(best.e);
    }
    return G.filter(Boolean);
  }
  /* a árvore do grupo pendurada no nó raiz → [{ de, para, S (os circuitos de quem vem depois), r, inv }] na ordem da raiz para fora */
  function arvore(g, raiz, nos) {
    var adj = {}, out = []; g.ar.forEach(function (e) { (adj[e.i] = adj[e.i] || []).push({ k: e.j, e: e, inv: false }); (adj[e.j] = adj[e.j] || []).push({ k: e.i, e: e, inv: true }); });
    (function desce(k, pai) {
      var S = {}; Object.keys(nos[k].S).forEach(function (c) { S[c] = 1; });
      arr(adj[k]).forEach(function (x) { if (x.k === pai) return; var no = { de: k, para: x.k, r: x.e.r, inv: x.inv, S: null }; out.push(no); no.S = desce(x.k, k); Object.keys(no.S).forEach(function (c) { S[c] = 1; }); });
      return S;
    })(raiz, null);
    return out;
  }

  /* ---------------------------------------------------------------- O QUE ESTÁ DENTRO DA PAREDE NO MODELO (para o auditor e para a comparação das opções) */
  function paredesDe(estado) {
    return arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "parede" && !(c.faseDemolida && c.faseDemolida !== "Nenhum"); }).map(function (c) {
      var r = num(c.rotY, 0), al = num(c.altura, 0); return { w: c, c: [num(c.cx, 0), num(c.cz, 0)], u: [Math.cos(r), -Math.sin(r)], n: [Math.sin(r), Math.cos(r)], h: num(c.comprimento, 0) / 2, e: num(c.espessura, 0.15) / 2, y0: num(c.cy, 0) - al / 2, y1: num(c.cy, 0) + al / 2 };
    });
  }
  function naoEletrico(t) { return !t || t.sistema !== "eletrica" || !t.p1 || !t.p2; }
  function ptT(p) { return [num(p.x, 0), num(p.y, 0), num(p.z, 0)]; }
  /* o corte horizontal ou inclinado dentro de parede estrutural (do lançador ou feito à mão) → [{ id, parede, m }] — mais de 15 cm na horizontal por dentro da parede marcada como
     estrutural. O que atravessa a parede (perpendicular) não conta.
     ⚠ EM PEDAÇOS TAMBÉM CONTA (29/12/2026, #262): a curva feita à mão em pedacinhos de 10 cm passava calada, porque nenhum deles chegava aos 15 cm. Os pedaços emendados um no outro (fora
     de caixa) somam: o que se mede é o corte, não o trecho. */
  function cortesEstruturais(estado) {
    var Ws = paredesDe(estado).filter(function (W) { return estrutural(W.w); }), out = [], soltos = {}; if (!Ws.length) return out;
    var cxs = arr(estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return k && /^caixa_/.test(txt(k.peca)); }).map(function (k) { return [num(k.x, 0), num(k.y, 0), num(k.z, 0)]; });
    function emCaixa(p) { return cxs.some(function (c) { return Math.abs(c[1] - p[1]) <= 0.12 && Math.sqrt(Math.pow(c[0] - p[0], 2) + Math.pow(c[2] - p[2], 2)) <= 0.07; }); }
    arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (naoEletrico(t) || (t.aplicacao && t.aplicacao !== "parede")) return;
      var p = ptT(t.p1), q = ptT(t.p2), n = Math.max(1, Math.ceil(d3(p, q) / 0.02));
      Ws.some(function (W) {
        var dentro = 0, dh = Math.abs(sDe(W, q[0], q[2]) - sDe(W, p[0], p[2])) / n;
        for (var i = 0; i < n; i++) { var k = (i + 0.5) / n; if (naParede(W, [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k])) dentro += dh; }
        if (dentro > 0.15) { out.push({ id: txt(t.id), parede: txt(W.w.id), m: dentro }); return true; }
        if (dentro > 0.02) (soltos[txt(W.w.id)] = soltos[txt(W.w.id)] || []).push({ id: txt(t.id), m: dentro, e: [p, q], g: null }); return false;
      });
    });
    Object.keys(soltos).forEach(function (w) {
      var S = soltos[w]; S.forEach(function (x, i) { x.g = i; });
      S.forEach(function (x, i) { S.slice(i + 1).forEach(function (y) { if (x.g === y.g || !x.e.some(function (a) { return !emCaixa(a) && y.e.some(function (b) { return d3(a, b) <= 0.03; }); })) return; var de = y.g, pa = x.g; S.forEach(function (z) { if (z.g === de) z.g = pa; }); }); });
      S.forEach(function (x, i) { var G = S.filter(function (z) { return z.g === x.g; }), m = G.reduce(function (s, z) { return s + z.m; }, 0); if (G.length > 1 && m > 0.15) out.push({ id: x.id, parede: w, m: x.m }); });
    });
    return out;
  }
  /* quanto se corta na parede: { vertical, horizontal (deitado ou inclinado: a mais de 30° do prumo), diagonal (o que há de inclinado dentro do horizontal), semCorte } em metros de eletroduto de parede (semCorte: drywall e furo do bloco estrutural; o que está marcado "parede" e não
     se acha parede ali conta como corte em pé, que é o que o orçamento cobra) */
  function cortes(estado) {
    var Ws = paredesDe(estado), out = { vertical: 0, horizontal: 0, semCorte: 0, diagonal: 0 };
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (naoEletrico(t) || t.aplicacao !== "parede") return;
      var p = ptT(t.p1), q = ptT(t.p2), L = d3(p, q), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2], dh = Math.sqrt(Math.pow(p[0] - q[0], 2) + Math.pow(p[2] - q[2], 2));
      var W = Ws.filter(function (x) { return naParede(x, m); }), sem = W.length && W.every(function (x) { var c = cortavel(x.w, 2 * x.e); return c.semRasgo || c.tipo === "estrutural"; });
      /* (o corte a 45° caía de um lado ou do outro por arredondamento; a subida do quadro em leque e a entrada a 8 cm do prumo continuam em pé) */
      if (sem) out.semCorte += L; else if (dh > 0.5 * L) { out.horizontal += L; if (Math.abs(p[1] - q[1]) > 0.17 * L) out.diagonal += L; } else out.vertical += L;
    });
    return out;
  }

  var EleParede = { cortavel: cortavel, estrutural: estrutural, funcaoDe: funcaoDe, corrida: corrida, chega: chega, encadeia: encadeia, arvore: arvore, cortesEstruturais: cortesEstruturais, cortes: cortes, livre: livre };
  global.EleParede = EleParede;
  if (typeof module !== "undefined" && module.exports) module.exports = EleParede;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
