/* =====================================================================
 * infmapaedit.js — EDIÇÃO DO CONTORNO no "Terreno pelo mapa" (NativBIM Infra, 05/12/2026), motor PURO (ES5, Node-testável). A tela é o js/infmapaui.js.
 * Pedido do dono: "tem que ter a opção de arrastar o polígono depois, corrigir certinho, porque tem que ter a precisão" — antes, errou o retângulo,
 * apagava tudo e refazia. Agora o contorno desenhado (retângulo ou polígono; o retângulo já é um polígono de 4 vértices) é editado como no Google My Maps / Civil 3D.
 *
 * O QUE ESTE ARQUIVO FAZ (nada de DOM, nada de mouse: a tela passa pontos em PIXEL e recebe o polígono novo):
 *  1. HIT-TEST em pixel: vértice (alça quadrada), meio do lado (alça pequena que cria vértice) e "dentro" (mover o contorno inteiro).
 *  2. EDIÇÃO que devolve um polígono NOVO (o antigo não é tocado — o desfazer depende disso): inserir, apagar (mínimo 3), mover vértice,
 *     transladar tudo, empurrar em metros (setas do teclado), definir por lat/lon digitado.
 *  3. MEDIDAS ao vivo: o comprimento de cada lado em metros e a área, pelas coordenadas UTM do fuso do centro (a mesma conta de InfMapa.area).
 *  4. VALIDAÇÃO: contorno que se cruza é RECUSADO ao soltar (a malha da superfície sairia errada) — durante o arrasto a tela só avisa.
 *  5. DESFAZER/REFAZER: pilha de estados do polígono (Ctrl+Z / Ctrl+Y dentro da janela).
 * ⚠ Mover em METROS (teclado, arrasto do contorno inteiro) é feito na quadrícula UTM, não somando graus: um grau de longitude não vale um grau de latitude
 *   e o contorno deformaria ao ser movido. O polígono se desloca sem mudar de forma nem de área (o teste prova: variação < 1e-6).
 * Teste: node tools/test-infmapaedit.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var RAIO_VERTICE = 9, RAIO_MEIO = 7, LADO_MIN_PX = 26, MIN_VERTICES = 3, MAX_VERTICES = 500, HIST_MAX = 200;
  var PASSO_M = 0.5, PASSO_GRANDE_M = 5;
  function IG() { return global.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
  function IM() { return global.InfMapa || (typeof require === "function" ? require("./infmapa.js") : null); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function clonar(P) { return (P || []).map(function (q) { return { lat: q.lat, lon: q.lon }; }); }

  /* ---------- 1. hit-test (pixels da tela; S = os vértices já em pixel, na mesma ordem de P) ---------- */
  function dist2(a, x, y) { var dx = a.x - x, dy = a.y - y; return dx * dx + dy * dy; }
  /* o vértice mais perto do ponto, dentro do raio; -1 se nenhum. Em empate vale o mais perto (vértices quase juntos não "roubam" um do outro) */
  function hitVertice(S, x, y, raio) {
    var r2 = Math.pow(raio == null ? RAIO_VERTICE : raio, 2), melhor = -1, md = Infinity, i;
    for (i = 0; i < (S || []).length; i++) { var d = dist2(S[i], x, y); if (d <= r2 && d < md) { md = d; melhor = i; } }
    return melhor;
  }
  /* o lado i (de S[i] a S[i+1]) cuja alça do MEIO está sob o ponto; só existe alça em lado de pelo menos LADO_MIN_PX (senão ela cobriria as alças dos vértices) */
  function pontoMeio(S, i) { var a = S[i], b = S[(i + 1) % S.length]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, len: Math.sqrt(dist2(a, b.x, b.y)) }; }
  function temAlcaMeio(S, i) { return pontoMeio(S, i).len >= LADO_MIN_PX; }
  function hitMeio(S, x, y, raio) {
    var r2 = Math.pow(raio == null ? RAIO_MEIO : raio, 2), melhor = -1, md = Infinity, i;
    if (!S || S.length < 3) return -1;
    for (i = 0; i < S.length; i++) {
      if (!temAlcaMeio(S, i)) continue;
      var m = pontoMeio(S, i), d = dist2(m, x, y);
      if (d <= r2 && d < md) { md = d; melhor = i; }
    }
    return melhor;
  }
  /* ponto dentro do polígono (par-ímpar) */
  function dentro(S, x, y) {
    var c = false, n = (S || []).length, i, j;
    for (i = 0, j = n - 1; i < n; j = i++) {
      if (((S[i].y > y) !== (S[j].y > y)) && (x < (S[j].x - S[i].x) * (y - S[i].y) / (S[j].y - S[i].y) + S[i].x)) c = !c;
    }
    return c;
  }

  /* ---------- 2. edição (sempre devolve polígono NOVO) ---------- */
  function validaIndice(P, i) { return P && i >= 0 && i < P.length && Math.floor(i) === i; }
  function validaLatLon(q) { return q && fin(q.lat) && fin(q.lon) && Math.abs(q.lat) <= 85 && Math.abs(q.lon) <= 180; }
  /* insere o ponto q logo DEPOIS do vértice i (no lado i → i+1) */
  function inserir(P, i, q) {
    if (!validaIndice(P, i) || !validaLatLon(q)) return null;
    if (P.length >= MAX_VERTICES) return null;
    var N = clonar(P); N.splice(i + 1, 0, { lat: q.lat, lon: q.lon }); return N;
  }
  /* apaga o vértice i; com 3 vértices NÃO apaga (um polígono precisa de 3). { ok, P, motivo } */
  function apagar(P, i) {
    if (!validaIndice(P, i)) return { ok: false, motivo: "Selecione um vértice primeiro.", P: P };
    if (P.length <= MIN_VERTICES) return { ok: false, motivo: "O contorno precisa de pelo menos " + MIN_VERTICES + " vértices.", P: P };
    var N = clonar(P); N.splice(i, 1); return { ok: true, P: N };
  }
  function mover(P, i, q) {
    if (!validaIndice(P, i) || !validaLatLon(q)) return null;
    var N = clonar(P); N[i] = { lat: q.lat, lon: q.lon }; return N;
  }
  /* o fuso e o hemisfério do centro do contorno (a mesma escolha de InfMapa.area) */
  function quadricula(P) {
    var G = IG(), b = IM().caixa(P), fuso = G.fusoDe(b.lon), sul = b.lat < 0;
    return { G: G, fuso: fuso, sul: sul };
  }
  /* o deslocamento em metros (leste, norte) de a até b, na quadrícula UTM do fuso de `ref` (o contorno) */
  function deslocamentoM(ref, a, b) {
    var Q = quadricula(ref), ua = Q.G.utm(a.lat, a.lon, Q.fuso), ub = Q.G.utm(b.lat, b.lon, Q.fuso);
    return { e: ub.e - ua.e, n: ub.n - ua.n };
  }
  /* todos os vértices ganham o mesmo deslocamento em metros: o contorno anda sem mudar de forma nem de área */
  function transladar(P, dE, dN) {
    if (!P || !P.length || !fin(dE) || !fin(dN)) return null;
    var Q = quadricula(P), N = P.map(function (q) {
      var u = Q.G.utm(q.lat, q.lon, Q.fuso), v = Q.G.deUtm(u.e + dE, u.n + dN, Q.fuso, Q.sul); return { lat: v.lat, lon: v.lon };
    });
    return N.every(validaLatLon) ? N : null;
  }
  /* um vértice só, em metros (setas do teclado) */
  function empurrar(P, i, dE, dN) {
    if (!validaIndice(P, i) || !fin(dE) || !fin(dN)) return null;
    var Q = quadricula(P), q = P[i], u = Q.G.utm(q.lat, q.lon, Q.fuso), v = Q.G.deUtm(u.e + dE, u.n + dN, Q.fuso, Q.sul);
    return mover(P, i, { lat: v.lat, lon: v.lon });
  }
  /* o passo do teclado: 0,5 m; com Shift, 5 m */
  function passoTecla(shift) { return shift ? PASSO_GRANDE_M : PASSO_M; }
  /* "−19,002263" ou "-19.002263" → número; vazio ou lixo → null */
  function lerNumero(t) {
    var s = String(t == null ? "" : t).trim().replace(/\s+/g, "").replace(/−/g, "-").replace(",", ".");
    if (!/^[+-]?\d+(\.\d+)?$/.test(s)) return null;
    var v = parseFloat(s); return fin(v) ? v : null;
  }
  /* digitar a coordenada do vértice (lat, lon em graus decimais): { ok, P, motivo } */
  function definirVertice(P, i, lat, lon) {
    var la = typeof lat === "string" ? lerNumero(lat) : lat, lo = typeof lon === "string" ? lerNumero(lon) : lon;
    if (!validaIndice(P, i)) return { ok: false, motivo: "Selecione um vértice primeiro.", P: P };
    if (!fin(la) || !fin(lo) || Math.abs(la) > 85 || Math.abs(lo) > 180) return { ok: false, motivo: "Coordenada inválida: use graus decimais (latitude entre −85 e 85, longitude entre −180 e 180).", P: P };
    return { ok: true, P: mover(P, i, { lat: la, lon: lo }) };
  }
  function iguais(A, B) {
    if (!A || !B || A.length !== B.length) return false;
    for (var i = 0; i < A.length; i++) if (Math.abs(A[i].lat - B[i].lat) > 1e-10 || Math.abs(A[i].lon - B[i].lon) > 1e-10) return false;
    return true;
  }

  /* ---------- 3. medidas ---------- */
  /* os lados em metros (distância na quadrícula UTM, a mesma da área) e a área: { lados:[{de, para, m}], area:{m2, ha, ...} } */
  function medidas(P) {
    if (!P || P.length < 3) return { lados: [], area: { m2: 0, ha: 0 } };
    var Q = quadricula(P), U = P.map(function (q) { return Q.G.utm(q.lat, q.lon, Q.fuso); }), L = [];
    for (var i = 0; i < U.length; i++) { var a = U[i], b = U[(i + 1) % U.length]; L.push({ de: i, para: (i + 1) % U.length, m: Math.sqrt(Math.pow(b.e - a.e, 2) + Math.pow(b.n - a.n, 2)) }); }
    return { lados: L, area: IM().area(P) };
  }

  /* ---------- 4. validação ---------- */
  function checar(P) {
    if (!P || P.length < MIN_VERTICES) return { ok: false, cruza: false, motivo: "O contorno precisa de pelo menos " + MIN_VERTICES + " vértices." };
    if (IM().seCruza(P)) return { ok: false, cruza: true, motivo: "O contorno se cruzaria (laço de borboleta): a edição foi desfeita. Mova o vértice para outro lugar." };
    return { ok: true, cruza: false };
  }

  /* ---------- 5. desfazer / refazer ---------- */
  function novoHistorico(P) { return { pilha: [clonar(P)], i: 0 }; }
  /* guarda o novo estado (corta o "refazer"); estado igual ao atual não entra. Devolve true se entrou */
  function empilhar(h, P) {
    if (!h || iguais(h.pilha[h.i], P)) return false;
    h.pilha.length = h.i + 1; h.pilha.push(clonar(P));
    if (h.pilha.length > HIST_MAX) h.pilha.shift();
    h.i = h.pilha.length - 1; return true;
  }
  function podeDesfazer(h) { return !!h && h.i > 0; }
  function podeRefazer(h) { return !!h && h.i < h.pilha.length - 1; }
  function desfazer(h) { if (!podeDesfazer(h)) return null; h.i--; return clonar(h.pilha[h.i]); }
  function refazer(h) { if (!podeRefazer(h)) return null; h.i++; return clonar(h.pilha[h.i]); }

  var InfMapaEdit = {
    RAIO_VERTICE: RAIO_VERTICE, RAIO_MEIO: RAIO_MEIO, LADO_MIN_PX: LADO_MIN_PX, MIN_VERTICES: MIN_VERTICES, PASSO_M: PASSO_M, PASSO_GRANDE_M: PASSO_GRANDE_M,
    clonar: clonar, hitVertice: hitVertice, hitMeio: hitMeio, pontoMeio: pontoMeio, temAlcaMeio: temAlcaMeio, dentro: dentro,
    inserir: inserir, apagar: apagar, mover: mover, deslocamentoM: deslocamentoM, transladar: transladar, empurrar: empurrar, passoTecla: passoTecla,
    lerNumero: lerNumero, definirVertice: definirVertice, iguais: iguais, medidas: medidas, checar: checar,
    novoHistorico: novoHistorico, empilhar: empilhar, podeDesfazer: podeDesfazer, podeRefazer: podeRefazer, desfazer: desfazer, refazer: refazer
  };
  global.InfMapaEdit = InfMapaEdit;
  if (typeof module !== "undefined" && module.exports) module.exports = InfMapaEdit;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
