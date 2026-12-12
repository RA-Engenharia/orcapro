/* =====================================================================
 * infbueirobacia.js — BACIA DE CONTRIBUIÇÃO DO BUEIRO (INF-13, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testável.
 * O projetista clica no ponto do eixo da via onde ela cruza um talvegue; este módulo acha o exutório, delimita a bacia e mede o que o cálculo de vazão precisa.
 *
 * COMO DELIMITA (não reinventa: reaproveita a delimitação da INF-6, InfSuperficie.bacia / drenagem):
 *  cada vértice do TIN escoa pela aresta de MAIOR DESCIDA (D8 sobre a malha triangular da superfície); a bacia é tudo o que escoa até o exutório.
 *  ⚠ O clique no eixo cai na crista do aterro/greide ou ao lado do talvegue; "o vértice mais perto" poderia ser uma encosta. Por isso o exutório é o vértice MAIS BAIXO dentro do raio de busca
 *  (padrão 10 m) ao redor do clique — o fundo do vale que a via cruza. O raio e o vértice escolhido aparecem no resultado: nada é silencioso.
 *  ⚠ O terreno usado aqui é o levantado/natural. Se o projeto já tem a via modelada na superfície, o clique deve ser dado sobre o terreno NATURAL, senão o aterro vira "barragem".
 *
 * O QUE ENTREGA: área (m² e km²), contorno (polígono fechado), talvegue principal (maior caminho da água até o exutório): comprimento L horizontal, desnível H e declividade média,
 * que são as entradas das fórmulas de tc (js/infbueirohid.js). Avisos: bacia encostada no limite do levantamento (pode estar cortada = área menor que a real).
 * Teste: node tools/test-infbueirobacia.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IS() { return dep("InfSuperficie", "./infsuperficie.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  var RAIO_PADRAO = 10;

  /* o vértice mais baixo dentro de `raio` do clique (empate: o mais perto do clique) */
  function exutorioPerto(S, x, z, raio) {
    var m = -1, mz = Infinity, md = Infinity, i, r2 = raio * raio;
    for (i = 0; i < S.P.length; i++) {
      var dx = S.P[i][0] - x, dz = S.P[i][1] - z, d = dx * dx + dz * dz; if (d > r2) continue;
      var y = S.P[i][2]; if (y < mz - 1e-12 || (Math.abs(y - mz) <= 1e-12 && d < md)) { mz = y; md = d; m = i; }
    }
    return m;
  }
  /* ------------------------------------------------------------------ PREENCHIMENTO DE DEPRESSÕES (Priority-Flood com épsilon, Barnes et al. 2014)
   * ⚠ Revisão adversarial: no D8 puro sobre o TIN, uma depressão de 10 cm no fundo do vale ou um trecho plano TIRA da bacia tudo o que fica a montante dele
   * (num vale de 800 m², 154 m² com a depressão e 134,5 m² com o trecho plano). Num terreno levantado esses defeitos são ruído de levantamento, não lagoa:
   * antes de traçar o escoamento, as depressões são preenchidas até o ponto de transbordo e os planos recebem um gradiente mínimo (épsilon), numa CÓPIA da
   * superfície (a original e o comportamento das outras ferramentas que usam o infsuperficie não mudam). Quem sai da superfície levantada: os vértices da borda do levantamento.
   * Cada depressão dentro da bacia é contada e avisada: se for REAL (lagoa, barragem existente) a água não escoa assim e a bacia precisa de outro tratamento. */
  var EPS = 1e-5;
  function heapPush(h, it) { h.push(it); var i = h.length - 1; while (i > 0) { var p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; var t = h[p]; h[p] = h[i]; h[i] = t; i = p; } }
  function heapPop(h) {
    var top = h[0], last = h.pop(); if (h.length) { h[0] = last; var i = 0, n = h.length; for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < n && h[l][0] < h[m][0]) m = l; if (r < n && h[r][0] < h[m][0]) m = r; if (m === i) break; var t = h[m]; h[m] = h[i]; h[i] = t; i = m; } }
    return top;
  }
  /* → { S2 (cópia preenchida), subida:[m por vértice], borda:[bool], viz } */
  function preencher(S, eps) {
    var I = IS(), D0 = I.drenagem(S), viz = D0.viz, n = S.P.length, z = new Array(n), z2 = new Array(n), fechado = new Array(n), borda = new Array(n), i, uso = {};
    for (i = 0; i < n; i++) { z[i] = S.P[i][2]; z2[i] = z[i]; fechado[i] = false; borda[i] = false; }
    S.T.forEach(function (t) { for (var e = 0; e < 3; e++) { var a = t[e], b = t[(e + 1) % 3], c = a < b ? a + "_" + b : b + "_" + a; (uso[c] = uso[c] || [a, b, 0])[2]++; } });
    Object.keys(uso).forEach(function (c) { if (uso[c][2] === 1) { borda[uso[c][0]] = true; borda[uso[c][1]] = true; } });
    var heap = [];
    for (i = 0; i < n; i++) if (borda[i]) { fechado[i] = true; heapPush(heap, [z[i], i]); }
    if (!heap.length) { /* sem borda (superfície fechada): não há por onde a água sair; não preenche */ return { S2: S, subida: z.map(function () { return 0; }), borda: borda, viz: viz, semBorda: true }; }
    while (heap.length) {
      var it = heapPop(heap), c = it[1];
      viz[c].forEach(function (w) { if (fechado[w]) return; fechado[w] = true; z2[w] = Math.max(z[w], z2[c] + eps); heapPush(heap, [z2[w], w]); });
    }
    var S2 = {}; Object.keys(S).forEach(function (k) { S2[k] = S[k]; });
    S2.P = S.P.map(function (p, k) { return [p[0], p[1], z2[k]]; });
    return { S2: S2, subida: z2.map(function (v, k) { return v - z[k]; }), borda: borda, viz: viz, semBorda: false };
  }
  /* depressões e planos dentro da bacia (vértices `dentro`): grupos conexos de vértices que subiram; "depressão" se a subida passa de 1 mm, senão é só plano (gradiente mínimo) */
  function sumidouros(F, dentro) {
    var vis = {}, deps = [], planos = 0, ks = Object.keys(dentro).map(Number);
    ks.forEach(function (v) {
      if (vis[v] || !(F.subida[v] > 1e-9) || F.borda[v]) return;
      var pilha = [v], maxS = 0, nv = 0, pior = v; vis[v] = 1;
      while (pilha.length) { var u = pilha.pop(); nv++; if (F.subida[u] > maxS) { maxS = F.subida[u]; pior = u; } F.viz[u].forEach(function (w) { if (!vis[w] && dentro[w] && F.subida[w] > 1e-9 && !F.borda[w]) { vis[w] = 1; pilha.push(w); } }); }
      if (maxS > 1e-3) deps.push({ vertices: nv, profundidade: maxS, vertice: pior }); else planos++;
    });
    return { depressoes: deps, planos: planos };
  }

  /* costura os segmentos da borda em laços fechados; devolve o de maior área (a bacia pode ter ilhas/buracos: o contorno é o externo) */
  function lacos(borda) {
    var pont = {}, i;
    function ch(p) { return p[0].toFixed(6) + "|" + p[1].toFixed(6); }
    borda.forEach(function (s, k) { [0, 1].forEach(function (e) { var c = ch(s[e]); (pont[c] = pont[c] || []).push(k); }); });
    var usado = {}, res = [];
    for (i = 0; i < borda.length; i++) {
      if (usado[i]) continue;
      var laco = [borda[i][0]], atual = borda[i][1], k = i; usado[i] = 1; laco.push(atual);
      for (var passo = 0; passo < borda.length + 2; passo++) {
        var c = ch(atual), cand = (pont[c] || []).filter(function (q) { return !usado[q]; });
        if (!cand.length) break; k = cand[0]; usado[k] = 1;
        var s = borda[k], prox = ch(s[0]) === c ? s[1] : s[0]; laco.push(prox); atual = prox;
        if (ch(atual) === ch(laco[0])) break;
      }
      res.push(laco);
    }
    function area(l) { var a = 0, j; for (j = 0; j < l.length - 1; j++) a += l[j][0] * l[j + 1][1] - l[j + 1][0] * l[j][1]; return Math.abs(a) / 2; }
    res.sort(function (a, b) { return area(b) - area(a); });
    return res.length ? res[0] : [];
  }

  /* S = superfície do projeto (TIN do BimTerreno); x, z = clique no eixo (m); opc = { raio } → resultado (ok:false com motivo se não der) */
  function delimitar(S, x, z, opc) {
    opc = opc || {}; var I = IS(), av = [], raio = num(opc.raio, RAIO_PADRAO);
    if (!I) return { ok: false, motivo: "Motor de superfície (js/infsuperficie.js) não carregou.", avisos: av };
    if (!S || !S.ok || !S.P || !S.P.length) return { ok: false, motivo: "Sem superfície do terreno: importe ou crie o terreno antes de delimitar a bacia.", avisos: av };
    if (!isFinite(x) || !isFinite(z)) return { ok: false, motivo: "Clique inválido no eixo da via.", avisos: av };
    /* superfície de trabalho: CÓPIA com as depressões preenchidas e os planos resolvidos (opc.preencher === false desliga, só para teste/comparação) */
    var F = opc.preencher === false ? null : preencher(S, EPS), Sx = F ? F.S2 : S, So = S;
    var ex = exutorioPerto(Sx, x, z, raio);
    if (ex < 0) return { ok: false, motivo: "Nenhum ponto do terreno a menos de " + raio + " m do clique: o clique está fora do levantamento ou o raio é pequeno.", avisos: av };
    var P = [Sx.P[ex][0], Sx.P[ex][1], So.P[ex][2]], B = I.bacia(Sx, P[0], P[1]);
    if (!B.triangulos.length) return { ok: false, motivo: "O exutório escolhido não recebe água de nenhum triângulo (bacia vazia).", avisos: av };
    var Dn = Sx._drn || I.drenagem(Sx), dentro = {};
    /* vértices da bacia = os dos triângulos que entraram */
    B.triangulos.forEach(function (k) { S.T[k].forEach(function (v) { dentro[v] = 1; }); });
    /* maior caminho da água até o exutório (comprimento horizontal acumulado) */
    var dist = {}; dist[ex] = 0;
    function comp(v) {
      var cadeia = [], u = v, g = 0;
      while (dist[u] == null && Dn.para[u] >= 0 && g++ < Sx.P.length) { cadeia.push(u); u = Dn.para[u]; }
      var base = dist[u] == null ? null : dist[u]; if (base == null) return null;
      for (var i = cadeia.length - 1; i >= 0; i--) { var a = Sx.P[cadeia[i]], b = Sx.P[Dn.para[cadeia[i]]]; base += Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); dist[cadeia[i]] = base; }
      return dist[v];
    }
    var topo = ex, dmax = 0, v;
    Object.keys(dentro).forEach(function (k) { v = Number(k); var d = comp(v); if (d != null && d > dmax + 1e-12) { dmax = d; topo = v; } });
    var pts = [], u = topo, g = 0; pts.push([So.P[u][0], So.P[u][1], So.P[u][2]]);
    while (u !== ex && Dn.para[u] >= 0 && g++ < Sx.P.length) { u = Dn.para[u]; pts.push([So.P[u][0], So.P[u][1], So.P[u][2]]); }
    /* desnível pelas cotas ORIGINAIS do terreno (o preenchimento só serve para achar o caminho da água) */
    var H = So.P[topo][2] - So.P[ex][2];
    var sm = F ? sumidouros(F, dentro) : { depressoes: [], planos: 0 };
    if (sm.depressoes.length) av.push(sm.depressoes.length + " depressão(ões) dentro da bacia foram PREENCHIDAS até o transbordo (a maior com " + (Math.max.apply(null, sm.depressoes.map(function (d) { return d.profundidade; })) * 100).toFixed(1).replace(".", ",") + " cm): se forem REAIS (lagoa, barragem existente), a água não passa e a bacia de projeto é outra; se forem ruído do levantamento, nada a fazer.");
    if (sm.planos) av.push(sm.planos + " trecho(s) plano(s) dentro da bacia receberam gradiente mínimo para a água seguir o talvegue.");
    /* bacia encostada no limite do levantamento? (aresta que só 1 triângulo da superfície inteira usa, com triângulo da bacia) */
    var uso = {}; S.T.forEach(function (t) { for (var e = 0; e < 3; e++) { var a = t[e], b = t[(e + 1) % 3], c = a < b ? a + "_" + b : b + "_" + a; uso[c] = (uso[c] || 0) + 1; } });
    var cortada = B.triangulos.some(function (k) { var t = S.T[k]; for (var e = 0; e < 3; e++) { var a = t[e], b = t[(e + 1) % 3], c = a < b ? a + "_" + b : b + "_" + a; if (uso[c] === 1) return true; } return false; });
    if (cortada) av.push("A bacia encosta no limite do levantamento: ela pode ser MAIOR que a calculada (área a montante fora do terreno). Amplie o terreno ou confira em planta.");
    var dxy = Math.sqrt((P[0] - x) * (P[0] - x) + (P[1] - z) * (P[1] - z));
    if (dxy > 0.5) av.push("Exutório tomado no ponto mais baixo a " + dxy.toFixed(1).replace(".", ",") + " m do clique (raio de busca " + raio + " m): conferir na planta se é o talvegue certo.");
    if (!(H > 0) || !(dmax > 0)) av.push("Talvegue sem desnível: a bacia é praticamente plana e o tempo de concentração não é confiável.");
    return { ok: true, clique: [x, z], exutorio: [P[0], P[1], P[2]], raioBusca: raio, vertices: B.vertices, triangulos: B.triangulos, areaM2: B.area, areaKm2: B.area / 1e6, areaHa: B.area / 1e4,
      contorno: lacos(B.borda), borda: B.borda, sumidouros: sm.depressoes, planosResolvidos: sm.planos, preenchida: !!F, talvegue: { pts: pts, L_m: dmax, L_km: dmax / 1000, H_m: H > 0 ? H : 0, declividade: dmax > 0 ? H / dmax : 0 }, cortada: cortada, avisos: av,
      metodo: "D8 sobre o TIN do terreno (cada vértice escoa pela aresta de maior descida; bacia = tudo o que chega ao exutório); exutório = vértice mais baixo no raio de busca do clique", fonte: "InfSuperficie.bacia/drenagem (INF-6)" };
  }

  var Bac = { VERSAO: 2, EPS: EPS, preencher: preencher, sumidouros: sumidouros, RAIO_PADRAO: RAIO_PADRAO, delimitar: delimitar, exutorioPerto: exutorioPerto, lacos: lacos };
  global.InfBueiroBacia = Bac;
  if (typeof module !== "undefined" && module.exports) module.exports = Bac;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
