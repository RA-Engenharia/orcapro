/* =====================================================================
 * elecaboest.js — comprimento ESTIMADO do cabo dos pontos sem eletroduto até o quadro (critério RA, 18/12/2026).
 *
 * ⚠ POR QUE EXISTE: o EleCircuitos estima o cabo de cada ponto sem eletroduto como uma linha PRÓPRIA do quadro até o ponto
 *   (em L pelo teto). Com muitos pontos sem caminho (projeto importado, eletrodutos ainda não traçados) o pacote somava um
 *   "home-run" por ponto: 248 pontos × ~26 m × 3 condutores = 18.704 m de cabo num projeto cujo cabo medido nos eletrodutos do
 *   QiBuilder é uma fração disso. Na obra o cabo de um circuito sai do quadro UMA vez e segue de ponto em ponto.
 *
 * CRITÉRIO RA (escrito no memorial e no LEIA-ME): os pontos sem eletroduto de cada circuito são ligados pela árvore mínima
 *   (algoritmo de Prim) partindo do quadro e dos pontos do MESMO circuito que já têm eletroduto; a distância entre dois pontos é
 *   em L pelo teto: |Δx| + |Δz| na horizontal + a subida/descida de cada ponta até o teto do ambiente do ponto sem eletroduto
 *   (base + pé-direito; sem ambiente, o topo do quadro + 1,20 m — o mesmo do EleCircuitos) OU direto na altura dos pontos
 *   (|Δx| + |Δz| + |Δy|: eletroduto de parede/piso entre pontos vizinhos), o menor dos dois. Cada ponto recebe o comprimento da
 *   ligação dele na árvore; o cabo continua marcado ESTIMADO. A queda de tensão NÃO muda: ela segue com o comprimento do quadro
 *   ao ponto mais distante (o lado seguro), calculado pelo EleCircuitos.
 *
 * API (puro, sem DOM; ES5):
 *   EleCaboEst.ajustar(A) → { A: cópia rasa de A com circuitos[].semRotaL trocado, antes: m, depois: m, pontos: n, criterio: texto }
 *     (antes/depois = soma dos comprimentos por ponto, em metros de percurso; o cabo multiplica pelos condutores no EleCircuitos.cabos)
 *   EleCaboEst.distL(a, b, teto) · EleCaboEst.CRITERIO
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  var CRITERIO = "critério RA: pontos sem eletroduto ligados pela árvore mínima a partir do quadro e dos pontos do mesmo circuito com eletroduto, distância em L (|Δx| + |Δz|) pelo teto (subida e descida até o teto do ambiente) ou direto na altura dos pontos, o menor; a queda de tensão segue com o comprimento até o ponto mais distante";

  /* a = [x, y, z] (y = altura), b idem; as duas pontas sobem/descem até o teto */
  /* o menor de dois caminhos em L: pelo teto (sobe e desce em cada ponta) ou direto na altura dos pontos (eletroduto de parede/piso
     entre pontos vizinhos, como se liga tomada baixa a tomada baixa) — ⚠ só pelo teto, duas tomadas a 0,30 m lado a lado custavam 5 m
     de subida e descida cada ligação e o cabo do projeto do QiBuilder no modelo ficava 2,3× o que o QiBuilder mede */
  function distL(a, b, teto) {
    var h = Math.abs(a[0] - b[0]) + Math.abs(a[2] - b[2]);
    return Math.min(h + Math.abs(teto - a[1]) + Math.abs(teto - b[1]), h + Math.abs(a[1] - b[1]));
  }

  function ajustar(A) {
    var out = { A: A, antes: 0, depois: 0, pontos: 0, criterio: CRITERIO };
    if (!A || !arr(A.circuitos).length) return out;
    /* ⚠ idempotente: a análise do EleCircuitos já sai ajustada (18/12/2026); ajustar de novo daria "antes" = o já ajustado e o
       aviso do pacote diria que um cabo por ponto custaria o mesmo que a árvore */
    if (A.caboEstimado) { out.antes = A.caboEstimado.antes; out.depois = A.caboEstimado.depois; out.pontos = A.caboEstimado.pontos; return out; }
    var qd = A.quadro, porAmb = {};
    arr(A.leitura && A.leitura.ambientes).forEach(function (a) { porAmb[a.id] = a; });
    var B = {}; Object.keys(A).forEach(function (k) { B[k] = A[k]; });
    B.circuitos = A.circuitos.map(function (c) {
      var sem = arr(c.semRota), L0 = c.semRotaL || {};
      if (!sem.length || !qd || !qd.p) return c;
      var c2 = {}; Object.keys(c).forEach(function (k) { c2[k] = c[k]; });
      var semSet = {}; sem.forEach(function (id) { semSet[id] = 1; });
      var topoQ = qd.topo ? qd.topo[1] : num(qd.p[1], 1.5);
      /* âncoras: o quadro + os pontos do circuito com eletroduto */
      var anc = [[qd.p[0], topoQ, qd.p[2]]];
      arr(c.pontos).forEach(function (id) { var p = A.existe && A.existe[id]; if (p && !semSet[id] && p.caixaP) anc.push(p.caixaP); });
      var U = sem.map(function (id) { var p = A.existe && A.existe[id]; if (!p || !p.caixaP) return null; var a = porAmb[p.amb]; return { id: id, p: p.caixaP, teto: a ? num(a.base, 0) + num(a.pe, 2.6) : topoQ + 1.2 }; }).filter(Boolean);
      var best = U.map(function (u) { var m = Infinity; anc.forEach(function (q) { m = Math.min(m, distL(u.p, q, u.teto)); }); return m; });
      var feito = U.map(function () { return false; }), Ln = {};
      for (var it = 0; it < U.length; it++) {
        var k = -1; for (var i = 0; i < U.length; i++) if (!feito[i] && (k < 0 || best[i] < best[k])) k = i;
        feito[k] = true; Ln[U[k].id] = r2(best[k]);
        for (var j = 0; j < U.length; j++) if (!feito[j]) best[j] = Math.min(best[j], distL(U[j].p, U[k].p, U[j].teto));
      }
      sem.forEach(function (id) { out.antes += num(L0[id], 0); if (Ln[id] != null) { out.depois += Ln[id]; out.pontos++; } else if (L0[id] != null) Ln[id] = L0[id]; });
      c2.semRotaL = Ln; c2.semRotaLCru = L0; c2.semRotaCriterio = CRITERIO;   /* o cru fica para comparação (e2e: o teto do cabo) */
      return c2;
    });
    out.antes = r2(out.antes); out.depois = r2(out.depois); out.A = B;
    B.caboEstimado = { antes: out.antes, depois: out.depois, pontos: out.pontos, criterio: CRITERIO };
    return out;
  }

  var EleCaboEst = { VERSAO: 1, ajustar: ajustar, distL: distL, CRITERIO: CRITERIO };
  global.EleCaboEst = EleCaboEst;
  if (typeof module !== "undefined" && module.exports) module.exports = EleCaboEst;
})(typeof window !== "undefined" ? window : this);
