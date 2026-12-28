/* =====================================================================
 * hidlinharef.js — LINHA DE REFERÊNCIA (RP) do hidrossanitário (29/11/2026, hidro à mão F3). Motor PURO, ES5, Node-testável. Global: HidLinhaRef.
 * A fiação é a ferramenta "Linha de referência" e o Ligar A → B (js/biminstui.js: cliqueLinhaRef, tentarLigacao).
 *
 * PEDIDO DO ROGÉRIO (29/11/2026): "Quero ter também a opção de ter o RP, aquela linha de referência. Para às vezes eu colocar: eu puxo a linha de
 * referência primeiro, aí eu aperto na pia e na caixa sifonada, ele vai seguir a linha de referência, o tracejado. Isso para tudo."
 *
 * O QUE É. Uma polilinha tracejada gravada no projeto (op `instRef`, js/biminst.js; `instalacoes.referencias`). Não é tubo nem peça: não entra em
 * orçamento, lista de material, IFC de instalações nem verificador. Serve só de GUIA: no Ligar A → B (clique no aparelho e na caixa), se há uma linha
 * perto dos dois pontos, a 1ª opção da prévia é "Pela linha de referência" — o traço à mão refeito com os vértices dela como pontos intermediários.
 *
 *   refsDoPavimento(estado, base)        as linhas do pavimento (a cota delas cai na faixa do nível `base`)
 *   projetar(p, pts)                     o ponto da polilinha mais perto de p (em planta): { d, s, x, z, i }
 *   escolher(refs, A, B, o)              a linha a seguir de A para B + os vértices no meio, na ordem de A para B. → { ref, verts, dA, dB, invertida } | null
 * ⚠ Nenhum valor de norma aqui: só geometria de desenho (distância de captura, passo mínimo entre pontos).
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)

  /* GEOMETRIA DO DESENHO (não é norma): */
  var EPS = 1e-9, EPS_S = 1e-6, EPS_L2 = 1e-12;   // hid:ok tolerâncias numéricas de geometria (comparar distâncias e comprimentos em metros)
  var CAPTURA = 1.5;        // hid:ok 1,5 m: a linha só guia o ligar se estiver a até isso (em planta) de A e de B (pedido do Rogério)
  var CAPTURA_ULTIMA = 5;   // hid:ok 5 m: a linha que a pessoa ACABOU de desenhar vale mais longe (ela puxou de propósito para este ligar)
  var PASSO_MIN = 0.15;     // hid:ok 15 cm: vértice mais perto que isso do anterior/de A/de B é o mesmo ponto — uma perna menor que isso entre duas conexões não cabe (a bolsa pede ~13,4 cm; varredura F4: a linha saindo do CENTRO do ralo, a 5 cm da boca, fazia o tubo voltar por dentro da peça)
  var FAIXA_ABAIXO = 1.2;   // hid:ok o esgoto e o pluvial correm até ~1 m sob o piso (a planta do pavimento já mostra 0,80 m abaixo do nível)
  var FAIXA_ACIMA = 3.4;    // hid:ok a água de forro/barrilete a ~3 m do piso

  /* as linhas que são do pavimento: a cota da linha (a menor e a maior) dentro da faixa do nível `base` */
  function refsDoPavimento(estado, base) {
    var b = num(base, 0), out = [];
    arr(estado && estado.instalacoes && estado.instalacoes.referencias).forEach(function (r) {
      var ps = arr(r && r.pts); if (ps.length < 2 || r.perfil) return;   /* a linha de perfil longitudinal não guia tubo */
      var lo = Infinity, hi = -Infinity; ps.forEach(function (q) { lo = Math.min(lo, q.y); hi = Math.max(hi, q.y); });
      if (lo >= b - FAIXA_ABAIXO && hi <= b + FAIXA_ACIMA) out.push(r);
    });
    return out;
  }

  /* acumulado do comprimento em planta de cada vértice */
  function acumulado(pts) {
    var s = [0];
    for (var i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
    return s;
  }

  /* o ponto da polilinha mais perto de p (em planta): distância, comprimento acumulado até ele e o segmento */
  function projetar(p, pts) {
    var acc = acumulado(pts), melhor = null;
    for (var i = 0; i + 1 < pts.length; i++) {
      var a = pts[i], b = pts[i + 1], dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > EPS_L2 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2 : 0;
      t = Math.max(0, Math.min(1, t));
      var qx = a.x + dx * t, qz = a.z + dz * t, d = Math.hypot(p.x - qx, p.z - qz);
      if (!melhor || d < melhor.d - EPS) melhor = { d: d, s: acc[i] + Math.sqrt(L2) * t, x: qx, z: qz, i: i };
    }
    return melhor;
  }

  /* A linha a seguir de A para B e os vértices que ficam ENTRE os dois (na ordem de A para B).
     refs: as linhas candidatas; A, B: {x, z}; o: { max (m), ultima (id da linha que a pessoa acabou de desenhar), maxUltima (m) }.
     Vence a linha com a menor soma das distâncias a A e a B. A linha é percorrida de A para B (invertida se o fim dela estiver mais perto de A);
     ficam de fora o vértice que fica "para trás" de A (antes do pé da perpendicular de A na linha), o que fica além do pé de B e os que caem a menos de PASSO_MIN de A, de B ou do vértice anterior.
     Sem vértice no meio (A e B caem no mesmo trecho reto da linha): null — a linha não tem o que guiar. */
  function escolher(refs, A, B, o) {
    o = o || {};
    var lim = num(o.max, CAPTURA), limU = num(o.maxUltima, CAPTURA_ULTIMA), melhor = null;
    arr(refs).forEach(function (r) {
      var ps = arr(r && r.pts); if (ps.length < 2) return;
      var pA = projetar(A, ps), pB = projetar(B, ps), ehUltima = o.ultima != null && String(o.ultima) === String(r.id), L = ehUltima ? limU : lim;
      if (!pA || !pB || pA.d > L + EPS || pB.d > L + EPS) return;
      var soma = pA.d + pB.d;
      if (!melhor || soma < melhor.soma - EPS) melhor = { r: r, ps: ps, pA: pA, pB: pB, soma: soma, L: L };
    });
    if (!melhor) return null;
    var ps = melhor.ps, pA2 = melhor.pA, pB2 = melhor.pB, invertida = false, n = ps.length, Lm = melhor.L;
    function dd(p, q) { return Math.hypot(p.x - q.x, p.z - q.z); }
    /* AS PONTAS: a linha que COMEÇA perto de A e TERMINA perto de B (ou o contrário) é percorrida inteira, do primeiro ao último vértice — o pé da perpendicular
       de A cairia no meio dela quando B está do lado do começo (U apertado) e comeria vértices */
    var fw = dd(A, ps[0]) <= Lm + EPS && dd(B, ps[n - 1]) <= Lm + EPS, bw = dd(A, ps[n - 1]) <= Lm + EPS && dd(B, ps[0]) <= Lm + EPS, tot = acumulado(ps)[n - 1];
    if (bw && (!fw || dd(A, ps[n - 1]) + dd(B, ps[0]) < dd(A, ps[0]) + dd(B, ps[n - 1]) - EPS)) { ps = ps.slice().reverse(); invertida = true; fw = true; }
    if (fw) { pA2 = { d: dd(A, ps[0]), s: 0 }; pB2 = { d: dd(B, ps[n - 1]), s: tot }; }
    else if (pA2.s > pB2.s + EPS) { ps = ps.slice().reverse(); invertida = true; pA2 = projetar(A, ps); pB2 = projetar(B, ps); }
    var acc = acumulado(ps), verts = [], ant = { x: A.x, z: A.z };
    for (var i = 0; i < ps.length; i++) {
      if (acc[i] < pA2.s - EPS_S || acc[i] > pB2.s + EPS_S) continue;   /* para trás de A ou além de B (o vértice no pé da perpendicular de A, ou de B, FICA: o traço sobe até a linha e segue por ela) */
      var v = { x: r4(ps[i].x), z: r4(ps[i].z) };
      if (Math.hypot(v.x - ant.x, v.z - ant.z) < PASSO_MIN) continue;
      if (Math.hypot(v.x - B.x, v.z - B.z) < PASSO_MIN) continue;
      verts.push(v); ant = v;
    }
    if (!verts.length) return null;
    return { ref: melhor.r, verts: verts, dA: pA2.d, dB: pB2.d, invertida: invertida };
  }

  var HidLinhaRef = { CAPTURA: CAPTURA, CAPTURA_ULTIMA: CAPTURA_ULTIMA, PASSO_MIN: PASSO_MIN, refsDoPavimento: refsDoPavimento, projetar: projetar, escolher: escolher, acumulado: acumulado };
  global.HidLinhaRef = HidLinhaRef;
  if (typeof module !== "undefined" && module.exports) module.exports = HidLinhaRef;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
