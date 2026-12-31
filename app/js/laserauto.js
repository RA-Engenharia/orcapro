/* =====================================================================
 * laserauto.js — A TRENA A LASER COMO A DE VERDADE, no 3D (30/12/2026, pedido 297 do Rogério)
 *
 * Na obra ninguém clica em dois pontos: encosta a trena na ombreira da janela e o laser vai até a outra; encosta na quina e o laser
 * corre a parede até a primeira coisa que aparecer. Até aqui o laser só saía RETO PARA A FRENTE da face (o vão do ambiente).
 *
 *   · perto de JANELA ou PORTA → o vão dela: deitada = largura, em pé = altura (peitoril até a verga);
 *   · perto da QUINA da parede, deitada → ao longo da parede, NA ALTURA DO CURSOR, até o primeiro obstáculo ou até a outra ponta;
 *   · perto do pé ou do topo da parede → a altura dela, do mesmo jeito;
 *   · no resto → null, e quem chama mede para a frente, como antes.
 * Baixar ou subir o cursor muda o que o feixe encontra: é assim que se passa por baixo (ou por cima) do armário.
 *
 * ⚠ A QUINA MANDA SOBRE A MÃO. Perto só da quina o feixe corre deitado mesmo com a trena em pé (e o contrário no pé da parede); a
 *   posição da mão só decide quando os dois estão perto, no canto. Na janela a mão decide sempre.
 * ⚠ O FEIXE ANDA A 2 CM DA FACE. Encostado, bateria no reboco vizinho e no próprio contorno; mais longe, passaria por cima do tubo aparente.
 *
 * Sem DOM. O raio vem de fora: `lanca(origem, direção, até, ignora)` → acertos VISÍVEIS em ordem [{ d, o, i, p, n }] (js/bim.js, S._laserAuto).
 * ===================================================================== */
(function (global) {
  "use strict";
  var FOLGA = 0.02, PERTO_JANELA = 0.30, PERTO_QUINA = 0.35, LONGE = 200, MAX_RAIOS = 220, MAX_VERT = 60000;   /* m · por medida */

  function abertura(o) { return !!(o && o.userData && /^IFC(WINDOW|DOOR)/.test(String(o.userData.tipo || "").toUpperCase())); }
  function chave(o) { var u = o && o.userData; return u && u.expressID != null ? u.mid + ":" + u.expressID : null; }

  var TETO = { teto: true };
  function criar(T) {
    var CIMA = new T.Vector3(0, 1, 0);
    function vai(p, d, m) { return p.clone().add(d.clone().multiplyScalar(m)); }
    /* a peça em metros do mundo: triângulos já no lugar (a instância leva a matriz dela) */
    function matriz(o, i) { var m = o.matrixWorld; if (o.isInstancedMesh && i != null) { var q = new T.Matrix4(); o.getMatrixAt(i, q); m = new T.Matrix4().multiplyMatrices(m, q); } return m; }
    function vertices(o, i, f) { var a = o.geometry && o.geometry.attributes && o.geometry.attributes.position, m = matriz(o, i), v = new T.Vector3(); for (var k = 0; a && k < a.count; k++) { v.fromBufferAttribute(a, k).applyMatrix4(m); f(v); } }

    /* ---- JANELAS E PORTAS: a caixa de cada uma, e o rumo da parede em que está ---- */
    function aberturas(objs) {
      var M = {}, L = []; (objs || []).forEach(function (o) {
        if (!abertura(o)) return; var k = chave(o); if (k == null) return; var J = M[k]; if (!J) { J = M[k] = { k: k, objs: [], cx: new T.Box3(), nome: o }; L.push(J); }
        J.objs.push(o); if (o.isInstancedMesh) { for (var i = 0; i < o.count; i++) vertices(o, i, function (v) { J.cx.expandByPoint(v); }); } else J.cx.union(new T.Box3().setFromObject(o));
      }); return L;
    }
    /* para onde olham as faces em pé, pela área. ⚠ MÓDULO 90°: a folha aberta fica atravessada e, sozinha, daria o rumo trocado */
    function rumo(J) {
      if (J.rumo != null) return J.rumo; var h = [], i, a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(); for (i = 0; i < 180; i++) h.push(0);
      J.objs.forEach(function (o) {
        var g = o.geometry, p = g && g.attributes && g.attributes.position, ix = g && g.index, m = matriz(o, 0), n = ix ? ix.count : p ? p.count : 0, passo = Math.max(1, Math.floor(n / 3 / 4000)) * 3;
        for (var k = 0; k + 2 < n; k += passo) {
          a.fromBufferAttribute(p, ix ? ix.getX(k) : k).applyMatrix4(m); b.fromBufferAttribute(p, ix ? ix.getX(k + 1) : k + 1).applyMatrix4(m); c.fromBufferAttribute(p, ix ? ix.getX(k + 2) : k + 2).applyMatrix4(m);
          b.sub(a); c.sub(a); b.cross(c); var ar = b.length(); if (ar < 1e-9 || Math.abs(b.y) > ar * 0.2) continue; var g1 = Math.atan2(b.z, b.x) * 180 / Math.PI; g1 = ((g1 % 90) + 90) % 90; h[Math.round(g1 * 2) % 180] += ar;
        }
      });
      var m1 = 0; for (i = 1; i < 180; i++) if (h[i] > h[m1]) m1 = i; J.rumo = m1 / 2 * Math.PI / 180; return J.rumo;
    }
    function lados(J, t) { var a = Infinity, b = -Infinity; J.objs.forEach(function (o) { var N = o.isInstancedMesh ? o.count : 1; for (var i = 0; i < N; i++) vertices(o, i, function (v) { var x = v.dot(t); if (x < a) a = x; if (x > b) b = x; }); }); return [a, b]; }

    /* o vão: do meio da peça para os dois lados, sem ver a própria peça. As duas ombreiras têm de estar logo ali: se o feixe
     * sai pela janela e bate no muro, não é ombreira */
    function vao(J, dir, p, nParede, lanca) {
      var ig = function (o) { return chave(o) === J.k; }, r = rumo(J), ts, y = Math.min(Math.max(p.y, J.cx.min.y + 0.05), J.cx.max.y - 0.05), melhor = null, k, z;
      if (nParede) ts = [new T.Vector3().crossVectors(CIMA, nParede).normalize()];
      else ts = [new T.Vector3(Math.cos(r), 0, Math.sin(r)), new T.Vector3(-Math.sin(r), 0, Math.cos(r))];
      ts.forEach(function (t) {
        var n = new T.Vector3().crossVectors(t, CIMA), lt = lados(J, t), ln = lados(J, n), meio = (lt[0] + lt[1]) / 2, alt = [(ln[0] + ln[1]) / 2, ln[0] + 0.03, ln[1] - 0.03, ln[0] + 0.08, ln[1] - 0.08];
        for (k = 0; k < alt.length; k++) {   /* folha aberta estica a caixa para dentro do ambiente: procura a profundidade em que há parede dos dois lados */
          var c = new T.Vector3().addScaledVector(t, meio).addScaledVector(n, alt[k]); c.y = y;
          var A = lanca(c, t.clone().negate(), LONGE, ig)[0], B = lanca(c, t, LONGE, ig)[0]; if (!A || !B) continue;
          var folga = (lt[1] - lt[0]) / 2 + 0.25; if (A.d > folga || B.d > folga) continue;
          if (!melhor || A.d + B.d < melhor.w - 0.002) melhor = { w: A.d + B.d, c: c, t: t, A: A, B: B };
        }
      });
      if (!melhor) return null;
      var a, b, d = melhor.w, toca = [melhor.A.o, melhor.B.o];
      if (dir === "v") {
        /* na coluna do cursor, sem encostar na ombreira */
        var o = melhor.c.clone(), x = Math.min(Math.max(p.clone().sub(o).dot(melhor.t), -melhor.A.d + 0.04), melhor.B.d - 0.04); o.add(melhor.t.clone().multiplyScalar(x)); o.y = (J.cx.min.y + J.cx.max.y) / 2;
        var S1 = lanca(o, CIMA.clone().negate(), LONGE, ig)[0], S2 = lanca(o, CIMA, LONGE, ig)[0], fv = (J.cx.max.y - J.cx.min.y) / 2 + 0.25; if (!S1 || !S2 || S1.d > fv || S2.d > fv) return null;
        a = vai(o, CIMA, -S1.d); b = vai(o, CIMA, S2.d); d = S1.d + S2.d; toca = [S1.o, S2.o]; z = p.y > o.y;
      } else { a = vai(melhor.c, melhor.t, -melhor.A.d); b = vai(melhor.c, melhor.t, melhor.B.d); z = p.distanceTo(b) < p.distanceTo(a); }
      return { ok: true, a: z ? b : a, b: z ? a : b, d: d, rot: dir === "v" ? "altura do vão" : "largura do vão", alvo: J.nome, toca: toca, tipo: "abertura" };
    }

    /* ---- AO LONGO DA PAREDE: até onde o feixe corre, para um lado ---- */
    function coberto(q, n, lanca) { var h = lanca(q, n.clone().negate(), FOLGA + 0.012, null)[0]; return h && Math.abs(h.d - FOLGA) < 0.009 ? h : null; }
    /* ⚠ A BEIRADA DA JANELA NÃO É O FIM DA PAREDE: o feixe passa pela frente do vão e segue. Quando a parede vem em pedaços, pula a peça que está no vão */
    function depois(q, n, dir, fim, J, lanca) {
      for (var j = 0; j < (J || []).length; j++) {
        var c = J[j].cx.clone().expandByScalar(0.12), x = fim + 0.05; if (!c.containsPoint(vai(vai(q, n, -FOLGA - 0.03), dir, x))) continue;
        while (x < fim + 12 && c.containsPoint(vai(vai(q, n, -FOLGA - 0.03), dir, x))) x += 0.05;
        for (var k = -0.1; k < 0.12; k += 0.05) { var h = coberto(vai(q, dir, x + k), n, lanca); if (h) return h; }
      }
      return null;
    }
    function ponta(q, o, i, n, dir, J, lanca) {
      var plano = q.dot(n) - FOLGA, x0 = q.dot(dir), fim = 0, voltas = 0, visto = {};
      while (o && voltas++ < 90) {
        var kk = o.id + ":" + (i == null ? "" : i); if (visto[kk]) break; visto[kk] = 1; var e = -Infinity; vertices(o, i, function (v) { if (Math.abs(v.dot(n) - plano) < 0.01) { var x = v.dot(dir) - x0; if (x > e) e = x; } });
        if (e > fim) fim = e; if (fim > LONGE) return LONGE; var h = coberto(vai(q, dir, fim + 0.02), n, lanca) || depois(q, n, dir, fim, J, lanca); if (!h) break; o = h.o; i = h.i;   /* a parede continua noutra peça, no mesmo plano */
      }
      if (fim > 0.03 && !coberto(vai(q, dir, fim - 0.01), n, lanca)) {   /* parede em cunha ou degrau: o vértice mais longe está em outra altura. Anda de 10 em 10 cm e fecha no milímetro */
        var a = 0, b = null, k, ps = Math.max(0.1, fim / 40); for (k = ps; k < fim; k += ps) { if (coberto(vai(q, dir, k), n, lanca)) a = k; } b = Math.min(fim, a + ps); for (k = 0; k < 9; k++) { var m = (a + b) / 2; if (coberto(vai(q, dir, m), n, lanca)) a = m; else b = m; } fim = a;
      }
      return fim;
    }
    function corre(H, n, dir, J, lanca) {
      var q = vai(H.p, n, FOLGA), h = lanca(q, dir, LONGE, null)[0], e = ponta(q, H.o, H.i, n, dir, J, lanca);
      return h && h.d <= e + 0.03 ? { d: h.d, o: h.o } : { d: e, o: null };
    }

    /* H = o acerto sob o cursor { p, n (para quem olha), o, i } · dir = "h" (deitada) ou "v" (em pé) · J = aberturas(…) ·
     * quina = o alcance da quina em metros (na câmera longe, 35 cm são poucos pixels) */
    function medir(H, dir, J, lanca, quina) {
      if (!H || !H.n) return null;
      /* ⚠ TETO DE CONTA (30/12/2026): numa face enorme (terreno, malha importada) a procura da ponta não acabava e a tela parava. Passou do teto,
       * não mede ao longo: quem chama segue com o vão para a frente. */
      if (H.o.geometry && H.o.geometry.attributes.position && H.o.geometry.attributes.position.count > MAX_VERT && !abertura(H.o)) return null;
      var raio = lanca, gasto = 0; lanca = function (a, b, c, d) { if (++gasto > MAX_RAIOS) throw TETO; return raio(a, b, c, d); };
      try { return medir0(H, dir, J, lanca, quina); } catch (e) { if (e === TETO) return null; throw e; }
    }
    function medir0(H, dir, J, lanca, quina) {
      var emPe = Math.abs(H.n.y) < 0.3, perto = Math.max(PERTO_QUINA, quina || 0), alvo = null, dj = Infinity, sob = abertura(H.o) ? chave(H.o) : null;
      (J || []).forEach(function (j) { var d = j.k === sob ? 0 : emPe ? j.cx.distanceToPoint(H.p) : Infinity; if (d < dj) { dj = d; alvo = j; } });
      if (!sob && dj > PERTO_JANELA) alvo = null;
      var P = null;
      if (emPe && !sob) {
        var n = H.n.clone(); n.y = 0; n.normalize(); var t = new T.Vector3().crossVectors(CIMA, n).normalize(), par = {};
        [["h", t], ["v", CIMA]].forEach(function (x) { var A = corre(H, n, x[1].clone().negate(), J, lanca), B = corre(H, n, x[1], J, lanca); par[x[0]] = { A: A, B: B, dir: x[1], m: Math.min(A.d, B.d) }; });
        var ph = par.h.m <= perto, pv = par.v.m <= perto, q = ph && pv ? dir : ph ? "h" : pv ? "v" : null; if (q) { P = par[q]; P.q = q; P.n = n; }
      }
      /* ⚠ FRISO NÃO É PAREDE: do lado da janela há guarnição, pilarete e caixilho de poucos cm. Medida menor que 30 cm não ganha da janela que está ali */
      if (alvo && (!P || sob || dj <= P.m || P.A.d + P.B.d < 0.30)) { var v = vao(alvo, dir, H.p, sob ? null : H.n, lanca); if (v) return v; }
      if (!P || P.A.d + P.B.d < 0.05) return null;
      var o = vai(H.p, P.n, 0.004), a = vai(o, P.dir, -P.A.d), b = vai(o, P.dir, P.B.d), troca = P.B.d < P.A.d, ate = troca ? P.A : P.B, de = troca ? P.B : P.A;
      return { ok: true, a: troca ? b : a, b: troca ? a : b, d: P.A.d + P.B.d, rot: P.q === "v" ? "altura" : "horizontal", alvo: ate.o, de: de.o, livre: !ate.o, tipo: "parede" };
    }
    return { medir: medir, aberturas: aberturas };
  }

  /* ---- DEITADA OU EM PÉ, pelo gesto. Mouse para os lados deita; para cima e para baixo põe em pé. Só vira com movimento DECIDIDO
   * (o dobro numa direção): sem isso o tremor da mão trocaria a medida na hora do clique. Começa em pé, como se pega a trena.
   * ⚠ CONTA A DISTÂNCIA, NÃO O TEMPO: o que vale são os últimos ~30 px do caminho. Pelo tempo, no PC lento a mão subia e a trena não ficava
   *   em pé, e a corrida de 300 px até a janela continuava pesando. ---- */
  var MEMORIA = 30, VIRA = 15;   /* px */
  function Mao() { this.dir = "v"; this.x = this.y = 0; }
  Mao.prototype.mexeu = function (dx, dy) {
    dx = Math.abs(dx); dy = Math.abs(dy); var d = Math.sqrt(dx * dx + dy * dy); if (!d) return false;
    var k = Math.exp(-d / MEMORIA), g = MEMORIA * (1 - k) / d; this.x = this.x * k + dx * g; this.y = this.y * k + dy * g;
    var n = this.x > VIRA && this.x > this.y * 2 ? "h" : this.y > VIRA && this.y > this.x * 2 ? "v" : this.dir, mudou = n !== this.dir; this.dir = n; return mudou;
  };

  var LaserAuto = { criar: criar, Mao: Mao, abertura: abertura, PERTO_JANELA: PERTO_JANELA, PERTO_QUINA: PERTO_QUINA };
  global.LaserAuto = LaserAuto;
  if (typeof module !== "undefined" && module.exports) module.exports = LaserAuto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
