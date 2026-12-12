/* =====================================================================
 * infaguaentorno.js — ÁGUA DO ENTORNO 3D LIVRE (NativBIM Infra, INF-R2 rodadas 2 e 3, 06/12/2026): lago, açude, RIO e CÓRREGO do mapa com COR POR PROFUNDIDADE, REFLEXO do céu e brilho do sol.
 * É a mesma ideia da água da Cena de Infraestrutura (js/infcenamotor.js: raso esverdeado → fundo escuro, fresnel de Schlick com F0 = 0,02, ondulação leve, margem que some),
 * refeita em GLSL para o three r150 (WebGL) do visualizador: aquela usa os materiais de nó do WebGPU e não roda aqui. ES5; recebe o THREE de quem monta (js/bim.js).
 *
 * O QUE VEM DO MAPA: o polígono de cada lago (OpenStreetMap natural=water, reservoir) e a cota da margem; a LINHA de cada rio/córrego (waterway=river|stream|canal, o curso que a pessoa desenhou em
 *   "Marcar curso d'água" e a lista de cursos do relevo) com a largura da tag `width` ou, sem ela, a PREMISSA marcada (rio 8 m, córrego 2 m: js/infvegetacao.js LARG_AGUA). NADA de profundidade é medido: a "profundidade"
 *   que escurece a cor é a DISTÂNCIA À MARGEM (raso perto da borda, fundo no meio) — um recurso visual honesto, não um dado batimétrico (o painel e o relatório dizem isso).
 * ⚠ NÍVEL DA ÁGUA DO LAGO: o Copernicus mede a superfície da água, então o relevo sob o lago é plano. O plano d'água fica na MENOR cota da margem + 3 cm (a água não passa do ponto mais baixo da margem: transbordaria).
 * ⚠ NÍVEL DO RIO (rodada 3): o relevo corrigido já "queima" o leito (js/infrelevomata.js forcarLeito: 1,0 m abaixo das margens, decrescente a jusante). A lâmina fica `LAMINA` acima desse leito e o nível só pode
 *   DESCER (ou ficar igual) para jusante: o mínimo acumulado desde a nascente. Rio que subisse seria cascata ao contrário — foi o defeito dos primeiros testes. O sentido vem da seta (desenhado/OSM) ou é deduzido
 *   pelo terreno (fim mais baixo = jusante); OSM contra o terreno em 2 m ou mais é invertido (a mesma regra do relevo).
 * ⚠ FAIXA DE TERRA/AREIA NA BEIRA: uma fita rente ao terreno (colada na cota do relevo + 7 cm) de `BEIRA` m para cada lado, mais escura (barro molhado) junto da água e areia clara na ponta; é exatamente a faixa onde o motor
 *   de vegetação não planta (folga 2,6 m): nenhuma árvore dentro d'água nem na beira.
 * ⚠ A neblina da cena vale para a água (fog: true): sem isso o rio longe ficava azul sobre o horizonte branco. A COR não é azul de piscina: o corpo vai de verde-oliva turvo (raso) a verde-garrafa escuro (fundo),
 *   e o azul do céu entra só pelo reflexo (Fresnel) — rio de cerrado tem água barrenta, não turquesa.
 * ===================================================================== */
(function (global) {
  "use strict";
  var MAX_LAGOS = 40, MAX_PTS = 300, MAX_RIOS = 40, MAX_PTS_RIO = 420, PASSO_RIO = 5, LAMINA = 0.75, BEIRA = 2.6;
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function dentro(P, x, y) { var c = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; return c; }
  function distSeg(px, py, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, t = l2 > 0 ? clamp(((px - a[0]) * dx + (py - a[1]) * dy) / l2, 0, 1) : 0, qx = a[0] + dx * t - px, qy = a[1] + dy * t - py; return Math.sqrt(qx * qx + qy * qy); }
  function distBorda(P, x, y) { var m = Infinity, i; for (i = 0; i < P.length; i++) { var d = distSeg(x, y, P[i], P[(i + 1) % P.length]); if (d < m) m = d; } return m; }
  /* pontos demais → amostra uniforme (o contorno do OSM chega com um vértice a cada poucos metros) */
  function enxuga(P) { if (P.length <= MAX_PTS) return P; var o = [], k = P.length / MAX_PTS, i; for (i = 0; i < MAX_PTS; i++) o.push(P[Math.floor(i * k)]); return o; }
  /* o motor do lago, puro: contorno → caixa, nível d'água e a grade de "profundidade" (0 na margem … 1 no ponto mais distante), para o teste conferir sem GPU.
     opc.dmax = teto da distância que satura a cor (polígono de RIO é comprido e estreito: sem teto a água inteira ficaria rasa) */
  function preparar(pts, cota, opc) {
    var P = enxuga(arr(pts).map(function (q) { return [+q[0], +q[1]]; }));
    if (P.length >= 2 && P[0][0] === P[P.length - 1][0] && P[0][1] === P[P.length - 1][1]) P.pop();
    if (P.length < 3) return null;
    var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, i;
    for (i = 0; i < P.length; i++) { if (P[i][0] < x0) x0 = P[i][0]; if (P[i][0] > x1) x1 = P[i][0]; if (P[i][1] < y0) y0 = P[i][1]; if (P[i][1] > y1) y1 = P[i][1]; }
    var zs = P.map(function (q) { return cota(q[0], q[1]); }).filter(fin).sort(function (a, b) { return a - b; });
    if (!zs.length) return null;
    var nivel = zs[0] + 0.03, w = x1 - x0, h = y1 - y0;
    var N = clamp(Math.ceil(Math.max(w, h) / 2), 24, 96), tex = new Uint8Array(N * N * 4), dmax = Math.max(4, 0.45 * Math.min(w, h)), j;
    if (opc && opc.dmax) dmax = Math.max(2, Math.min(dmax, opc.dmax));
    for (j = 0; j < N; j++) for (i = 0; i < N; i++) {
      var x = x0 + (i + 0.5) / N * w, y = y0 + (j + 0.5) / N * h, d = dentro(P, x, y) ? clamp(distBorda(P, x, y) / dmax, 0, 1) : 0, o = (j * N + i) * 4;
      tex[o] = Math.round(d * 255); tex[o + 1] = 0; tex[o + 2] = 0; tex[o + 3] = 255;
    }
    return { P: P, x0: x0, x1: x1, y0: y0, y1: y1, nivel: nivel, N: N, tex: tex, dmax: dmax, area: Math.abs(areaPoli(P)) };
  }
  function areaPoli(P) { var a = 0, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) a += P[j][0] * P[i][1] - P[i][0] * P[j][1]; return a / 2; }

  /* ------------------------------------------------------------ o RIO (linha → eixo suavizado, leito, nível monotônico)
     pts = [[x, y]…] no MOTOR; larg = largura total (m); cota(x, y) = relevo corrigido; opc = { sentido: 1 (como desenhado) | -1 (invertido) | 0 (deduzir), trocarSeContra, lamina }.
     Devolve { centro:[[x,y]…] (de MONTANTE a JUSANTE), z (leito), nivel (lâmina, nunca sobe), dist (m desde a nascente), larg, sentido, deduzido, comprimento, queda, aviso } ou null. */
  function chaikin(P, n) {
    var k, i;
    for (k = 0; k < n && P.length >= 3; k++) { var o = [P[0]]; for (i = 0; i + 1 < P.length; i++) { var a = P[i], b = P[i + 1]; o.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]]); o.push([0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]); } o.push(P[P.length - 1]); P = o; }
    return P;
  }
  function reamostra(P, passo) {
    var L = [0], i; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    var tot = L[L.length - 1]; if (!(tot > 0)) return { P: P, tot: 0 };
    var n = clamp(Math.ceil(tot / passo), 2, MAX_PTS_RIO), o = [], s = 0, k = 0;
    for (i = 0; i <= n; i++) {
      var d = tot * i / n; while (k + 2 < P.length && L[k + 1] < d) k++;
      var seg = L[k + 1] - L[k], t = seg > 0 ? clamp((d - L[k]) / seg, 0, 1) : 0; o.push([P[k][0] + (P[k + 1][0] - P[k][0]) * t, P[k][1] + (P[k + 1][1] - P[k][1]) * t]);
    }
    return { P: o, tot: tot };
  }
  function prepararRio(pts, larg, cota, opc) {
    opc = opc || {};
    var P0 = arr(pts).map(function (q) { return [+q[0], +q[1]]; }).filter(function (q) { return fin(q[0]) && fin(q[1]); }), i;
    var Q = []; P0.forEach(function (q) { if (!Q.length || Math.hypot(q[0] - Q[Q.length - 1][0], q[1] - Q[Q.length - 1][1]) > 0.5) Q.push(q); });
    if (Q.length < 2) return null;
    var R = reamostra(chaikin(Q, 2), PASSO_RIO), C = R.P, Z = C.map(function (q) { return cota(q[0], q[1]); });
    /* só o trecho contínuo que cai sobre a superfície (cota finita): o resto do rio fica fora da área */
    var b0 = -1, b1 = -1, a0 = -1;
    for (i = 0; i <= C.length; i++) { if (i < C.length && fin(Z[i])) { if (a0 < 0) a0 = i; } else if (a0 >= 0) { if (i - a0 > b1 - b0) { b0 = a0; b1 = i; } a0 = -1; } }
    if (b1 - b0 < 2) return null;
    C = C.slice(b0, b1); Z = Z.slice(b0, b1);
    var n = C.length, q4 = Math.max(1, Math.floor(n / 4)), ini = 0, fim = 0, k;
    for (k = 0; k < q4; k++) { ini += Z[k]; fim += Z[n - 1 - k]; } ini /= q4; fim /= q4;
    var sent = opc.sentido === -1 ? -1 : (opc.sentido === 1 ? 1 : 0), ded = false, aviso = null;
    if (!sent) { if (Math.abs(ini - fim) < 0.05) { sent = 1; aviso = "As pontas do curso estão na mesma cota: sentido como desenhado."; } else sent = fim < ini ? 1 : -1; ded = true; }
    else if (opc.trocarSeContra && Math.abs(ini - fim) >= 2 && ((sent === 1) !== (fim < ini))) { sent = -sent; ded = true; aviso = "O sentido dado ia contra o terreno (" + (Math.round(Math.abs(ini - fim) * 10) / 10) + " m): usei o do terreno."; }
    if (sent === -1) { C.reverse(); Z.reverse(); }
    var lam = fin(opc.lamina) ? opc.lamina : LAMINA, nivel = [], dist = [0], lv = Infinity;
    for (i = 0; i < n; i++) {
      if (i > 0) dist.push(dist[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]));
      lv = Math.min(lv, Z[i] + lam); nivel.push(lv);   // ⚠ o mínimo acumulado: a água só desce (ou fica parada) para jusante
    }
    return { centro: C, z: Z, nivel: nivel, dist: dist, larg: Math.max(0.6, +larg || 2), sentido: sent, deduzido: ded, comprimento: dist[n - 1], queda: nivel[0] - nivel[n - 1], aviso: aviso, lamina: lam };
  }
  /* o nível d'água no ponto mais próximo de um conjunto de rios preparados (para polígono de rio que não tem eixo próprio): { nivel, dist } ou null */
  function nivelDosRios(rios, x, y, alcance) {
    var best = null, r, i;
    for (r = 0; r < rios.length; r++) { var C = rios[r].centro; for (i = 0; i + 1 < C.length; i++) { var d = distSeg(x, y, C[i], C[i + 1]); if (d < (best ? best.dist : alcance)) { var a = C[i], b = C[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, t = l2 > 0 ? clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l2, 0, 1) : 0; best = { nivel: rios[r].nivel[i] + (rios[r].nivel[i + 1] - rios[r].nivel[i]) * t, dist: d }; } } }
    return best;
  }

  function montar(cena) {
    var T = cena && cena.THREE, grupo = cena && cena.grupo, camera = cena && cena.camera;
    if (!T || !grupo || !camera) return { ok: false, motivo: "faltam o THREE, o grupo ou a câmera" };
    var S = { lagos: [], rios: [], meshes: [], meshesRio: [], meshesBeira: [], ligado: true, qual: 2, area: 0, estat: { lagos: 0, rios: 0, triangulos: 0, comprimentoM: 0 } };
    var raiz = new T.Group(); raiz.name = "entorno-livre-agua"; grupo.add(raiz);
    var sol = new T.Vector3(-0.45, 0.77, -0.45).normalize();
    var cor = function (hex) { return new T.Color(hex); };
    /* ---- GLSL compartilhado: lago e rio têm O MESMO corpo de cor, reflexo e brilho; só mudam a profundidade (textura × atributo) e a normal (ondas × correnteza) ---- */
    var GL_COMUM = "uniform float uTime; uniform vec3 uSol; uniform float uQual; uniform vec3 uHor; uniform vec3 uZen; uniform vec3 uRaso; uniform vec3 uFundo; uniform vec3 uEnt; uniform sampler2D uNm; varying vec3 vW;\n" +
      "#include <fog_pars_fragment>\n" +
      "float gh(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\n" +
      "float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(gh(i), gh(i + vec2(1.0, 0.0)), f.x), mix(gh(i + vec2(0.0, 1.0)), gh(i + vec2(1.0, 1.0)), f.x), f.y); }\n" +
      "vec2 nmG(vec2 q){ return texture2D(uNm, q).xy * 2.0 - 1.0; }\n" +
      "vec3 aguaCor(vec3 N, vec3 V, float d, float perto){\n" +
      "  float cosT = clamp(dot(N, V), 0.0, 1.0); float F = min(0.94, 0.02 + 0.98 * pow(1.0 - cosT, 5.0)); vec3 R = reflect(-V, N); float ry = max(R.y, 0.0);\n" +
      "  vec3 ceu = mix(uHor, uZen, smoothstep(0.0, 0.55, ry)); ceu = mix(ceu, vec3(dot(ceu, vec3(0.333))), 0.22);\n" +
      "  ceu = mix(ceu, uEnt, (1.0 - smoothstep(0.0, 0.20, ry)) * 0.72);\n" +
      "  vec3 corpo = mix(uRaso, uFundo, smoothstep(0.0, 0.85, d));\n" +
      "  vec3 col = mix(corpo, ceu, F); if (uQual > 0.5) col += vec3(1.0, 0.96, 0.85) * pow(max(dot(R, uSol), 0.0), 220.0) * 0.7 * (0.3 + 0.7 * perto);\n" +
      "  return col;\n}\n";
    /* ondulação fina: mapa de inclinação LADRILHÁVEL gerado em código (soma de ondas de período inteiro), 128 × 128 com mipmaps — some sozinho com a distância; sem arquivo, sem licença externa */
    var nmTex = (function () {
      var N = 128, h = new Float32Array(N * N), data = new Uint8Array(N * N * 4), x, y, k, mx = 1e-6, gx = new Float32Array(N * N), gy = new Float32Array(N * N);
      var W = [[1, 0, 0.9, 0.3], [0, 1, 0.8, 1.7], [2, 1, 0.55, 4.1], [1, 3, 0.5, 2.2], [3, 2, 0.38, 5.3], [4, 3, 0.30, 0.9], [2, 5, 0.26, 3.3], [6, 1, 0.2, 2.8], [5, 5, 0.16, 1.4]];
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) { var v = 0; for (k = 0; k < W.length; k++) v += W[k][2] * Math.sin(6.2831853 * (W[k][0] * x + W[k][1] * y) / N + W[k][3]); h[y * N + x] = v; }
      for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
        var a = h[y * N + (x + 1) % N] - h[y * N + (x + N - 1) % N], b = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]; gx[y * N + x] = a; gy[y * N + x] = b; mx = Math.max(mx, Math.abs(a), Math.abs(b));
      }
      for (k = 0; k < N * N; k++) { data[k * 4] = Math.round(255 * (0.5 + 0.5 * gx[k] / mx)); data[k * 4 + 1] = Math.round(255 * (0.5 + 0.5 * gy[k] / mx)); data[k * 4 + 2] = 255; data[k * 4 + 3] = 255; }
      var tx = new T.DataTexture(data, N, N, T.RGBAFormat); tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.generateMipmaps = true; tx.minFilter = T.LinearMipmapLinearFilter; tx.magFilter = T.LinearFilter; tx.anisotropy = 4; tx.needsUpdate = true;
      return tx;
    })();
    var uni = function () { return T.UniformsUtils.merge([T.UniformsLib.fog, { uDepth: { value: null }, uTime: { value: 0 }, uSol: { value: sol }, uQual: { value: 2 }, uHor: { value: cor(cena.horizonte || 0xd6e0e9) }, uZen: { value: cor(cena.zenite || 0x78a3d6) }, uRaso: { value: cor(0x77744a) }, uFundo: { value: cor(0x24392c) }, uEnt: { value: cor(0x3b4a2d) }, uNm: { value: null }, uW: { value: 3 } }]); };
    var mat = new T.ShaderMaterial({
      uniforms: uni(), transparent: true, depthWrite: false, side: T.DoubleSide, fog: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: "varying vec2 vUv; varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}",
      fragmentShader: "uniform sampler2D uDepth; varying vec2 vUv;\n" + GL_COMUM +
        "void main(){\n" +
        "  float d = texture2D(uDepth, vUv).r; vec3 V = normalize(cameraPosition - vW); vec2 p = vW.xz; float t = uTime;\n" +
        "  vec3 N = vec3(0.0, 1.0, 0.0);\n" +
        "  float perto = 1.0 - smoothstep(50.0, 260.0, length(cameraPosition - vW));\n" +
        "  if (uQual > 1.5) { float fade = 1.0 - smoothstep(60.0, 420.0, length(cameraPosition - vW)); vec2 g = nmG(p * 0.21 + vec2(t * 0.012, t * 0.007)) + 0.6 * nmG(p * 0.53 + vec2(-t * 0.018, t * 0.011)); N = normalize(vec3(g.x * 0.34 * fade, 1.0, g.y * 0.34 * fade)); }\n" +
        "  vec3 col = aguaCor(N, V, d, perto);\n" +
        "  float esp = smoothstep(0.02, 0.07, d) * (1.0 - smoothstep(0.07, 0.22, d)) * smoothstep(0.40, 0.80, gn(p * 1.3 + vec2(t * 0.05, 0.0))); col = mix(col, vec3(0.86, 0.9, 0.84), esp * 0.32 * (0.35 + 0.65 * perto));\n" +
        "  gl_FragColor = vec4(col, smoothstep(0.0, 0.10, d) * mix(0.72, 0.94, smoothstep(0.05, 0.5, d)));\n" +
        "#include <encodings_fragment>\n#include <fog_fragment>\n}"
    });
    /* o rio: uv.x = 0…1 de uma margem à outra, uv.y = metros desde a nascente; aDir = sentido da correnteza (xz do mundo). A correnteza anda NESSE sentido: o padrão de ondas é função de (s − v·t) */
    var matRio = new T.ShaderMaterial({
      uniforms: uni(), transparent: true, depthWrite: false, side: T.DoubleSide, fog: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      vertexShader: "attribute vec2 aDir; varying vec2 vUv; varying vec2 vDir; varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){ vUv = uv; vDir = aDir; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}",
      fragmentShader: "uniform float uW; varying vec2 vUv; varying vec2 vDir;\n" + GL_COMUM +
        "void main(){\n" +
        "  float across = vUv.x; float d = 1.0 - abs(across * 2.0 - 1.0); float s = vUv.y; float c = (across - 0.5) * uW; float t = uTime;\n" +
        "  vec3 V = normalize(cameraPosition - vW); float perto = 1.0 - smoothstep(50.0, 260.0, length(cameraPosition - vW));\n" +
        "  vec2 dir = normalize(vDir + vec2(0.0001)); vec2 rt = vec2(-dir.y, dir.x);\n" +
        "  vec3 N = vec3(0.0, 1.0, 0.0); float cor = 0.0;\n" +
        "  if (uQual > 1.5) {\n" +
        "    float fade = 1.0 - smoothstep(50.0, 380.0, length(cameraPosition - vW));\n" +
        "    vec2 g = nmG(vec2(c, s - t * 0.9) * 0.23) + 0.6 * nmG(vec2(c, s - t * 1.5) * 0.61 + 0.37);\n" +
        "    float A = 0.40 * fade; N = normalize(vec3(rt.x * g.x * A + dir.x * g.y * A, 1.0, rt.y * g.x * A + dir.y * g.y * A)); cor = gn(vec2(c * 1.6, s * 0.9 - t * 0.5));\n" +
        "  }\n" +
        "  vec3 col = aguaCor(N, V, d, perto);\n" +
        "  float esp = smoothstep(0.015, 0.06, d) * (1.0 - smoothstep(0.06, 0.20, d)) * smoothstep(0.35, 0.75, cor); col = mix(col, vec3(0.86, 0.9, 0.84), esp * 0.5 * (0.35 + 0.65 * perto));\n" +
        "  gl_FragColor = vec4(col, smoothstep(0.0, 0.14, d) * mix(0.70, 0.95, smoothstep(0.12, 0.5, d)));\n" +
        "#include <encodings_fragment>\n#include <fog_fragment>\n}"
    });
    /* a faixa de terra/areia da beira: cor e opacidade por vértice (barro molhado junto da água → areia clara → some), sem luz própria (a cena já tem o tom da foto) */
    var matBeira = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, fog: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: T.DoubleSide });
    S.mat = mat; S.matRio = matRio; S.matBeira = matBeira; S.raiz = raiz;
    function limpar(lst) { lst.forEach(function (m) { raiz.remove(m); try { m.geometry.dispose(); } catch (e) {} if (m.userData.tex) m.userData.tex.dispose(); }); lst.length = 0; }
    function poeLago(L, k, rio, nivelFn) {
      var cont = L.P.map(function (q) { return new T.Vector2(q[0], q[1]); }), tr = T.ShapeUtils.triangulateShape(cont, []); if (!tr.length) return false;
      var pos = [], uv = [], idx = [];
      L.P.forEach(function (q) { var ny = nivelFn ? nivelFn(q[0], q[1], L.nivel) : L.nivel; pos.push(q[0], ny, -q[1]); uv.push((q[0] - L.x0) / (L.x1 - L.x0 || 1), (q[1] - L.y0) / (L.y1 - L.y0 || 1)); });
      tr.forEach(function (f) { idx.push(f[0], f[1], f[2]); });
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      var tx = new T.DataTexture(L.tex, L.N, L.N, T.RGBAFormat); tx.minFilter = T.LinearFilter; tx.magFilter = T.LinearFilter; tx.wrapS = tx.wrapT = T.ClampToEdgeWrapping; tx.needsUpdate = true;
      var m = new T.Mesh(g, mat.clone()); m.material.uniforms.uDepth.value = tx; m.material.uniforms.uNm.value = nmTex; m.userData.tex = tx; m.name = "entorno-livre-agua-" + (rio ? "rio-poligono-" : "") + k; m.renderOrder = 3; m.frustumCulled = false; m.raycast = function () {};
      raiz.add(m); S.meshes.push(m); S.lagos.push({ nivel: L.nivel, area: L.area, caixa: [L.x0, L.y0, L.x1, L.y1], vertices: L.P.length, dmax: L.dmax, rio: !!rio }); S.area += L.area; S.estat.triangulos += tr.length;
      return true;
    }
    /* a fita d'água de um rio + as duas fitas de beira */
    function poeRio(R, k, cota) {
      var C = R.centro, n = C.length, hw = R.larg / 2 + 0.25, pos = [], uv = [], dirA = [], idx = [], i, nx, ny, tx, ty, ln;
      var T0 = [];
      for (i = 0; i < n; i++) {
        var a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)]; tx = b[0] - a[0]; ty = b[1] - a[1]; ln = Math.hypot(tx, ty) || 1; tx /= ln; ty /= ln; T0.push([tx, ty]);
        nx = -ty; ny = tx;   // à esquerda do sentido da correnteza (no motor: x leste, y norte)
        pos.push(C[i][0] + nx * hw, R.nivel[i], -(C[i][1] + ny * hw), C[i][0] - nx * hw, R.nivel[i], -(C[i][1] - ny * hw));
        uv.push(0, R.dist[i], 1, R.dist[i]); dirA.push(tx, -ty, tx, -ty);
        if (i > 0) { var j = (i - 1) * 2; idx.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
      }
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setAttribute("aDir", new T.Float32BufferAttribute(dirA, 2)); g.setIndex(idx);
      var m = new T.Mesh(g, matRio.clone()); m.material.uniforms.uW.value = R.larg; m.material.uniforms.uNm.value = nmTex; m.name = "entorno-livre-agua-rio-" + k; m.renderOrder = 3; m.frustumCulled = false; m.raycast = function () {};
      raiz.add(m); S.meshesRio.push(m); S.estat.triangulos += (n - 1) * 2;
      /* a beira: 5 vértices por lado (da água para fora), cada um colado ao relevo (cota + 7 cm; nunca abaixo da lâmina) */
      var OFF = [-0.3, 0.2, 0.9, 1.7, BEIRA], COR = [[0.33, 0.27, 0.2, 0.0], [0.36, 0.3, 0.22, 0.88], [0.52, 0.45, 0.33, 0.8], [0.7, 0.64, 0.5, 0.5], [0.76, 0.7, 0.56, 0.0]], bp = [], bc = [], bi = [], s, lado, o;
      [1, -1].forEach(function (L2) {
        var base = bp.length / 3;
        for (i = 0; i < n; i++) {
          nx = -T0[i][1] * L2; ny = T0[i][0] * L2;
          for (o = 0; o < OFF.length; o++) {
            var dd = R.larg / 2 + OFF[o], X = C[i][0] + nx * dd, Y = C[i][1] + ny * dd, zt = cota(X, Y); if (!fin(zt)) zt = R.z[i];
            bp.push(X, Math.max(zt, R.nivel[i]) + 0.07, -Y); bc.push(COR[o][0], COR[o][1], COR[o][2], COR[o][3]);
          }
          if (i > 0) for (o = 0; o + 1 < OFF.length; o++) { var q0 = base + (i - 1) * OFF.length + o, q1 = q0 + 1, q2 = base + i * OFF.length + o, q3 = q2 + 1; bi.push(q0, q1, q2, q1, q3, q2); }
        }
      });
      var gb = new T.BufferGeometry(); gb.setAttribute("position", new T.Float32BufferAttribute(bp, 3)); gb.setAttribute("color", new T.Float32BufferAttribute(bc, 4)); gb.setIndex(bi);
      var mb = new T.Mesh(gb, matBeira); mb.name = "entorno-livre-agua-beira-" + k; mb.renderOrder = 2; mb.frustumCulled = false; mb.raycast = function () {};
      raiz.add(mb); S.meshesBeira.push(mb); S.estat.triangulos += (n - 1) * 16;
      S.rios.push({ nome: R.nome || "", tipo: R.tipo || "", larg: R.larg, pontos: n, comprimentoM: Math.round(R.comprimento), queda: Math.round(R.queda * 100) / 100, sentido: R.sentido, deduzido: R.deduzido, aviso: R.aviso, nivelNascente: R.nivel[0], nivelFoz: R.nivel[n - 1], niveis: R.nivel.slice(), centro: R.centro.slice(), larguraDaTag: !!R.larguraDaTag });
      S.estat.comprimentoM += R.comprimento;
    }

    /* lagos = [{ pts:[[x, y]…] (MOTOR) }], rios = [{ pts, larg, sentido, trocarSeContra, nome, tipo }], riosPoligonos = [pts], cota(x, y) → z */
    S.definir = function (opc) {
      opc = opc || {};
      if (opc.cota) S.cota = opc.cota;
      if (opc.lagos || opc.rios || opc.riosPoligonos) {
        var lagos = opc.lagos || S.ultLagos || [], rios = opc.rios || S.ultRios || [], riosPol = opc.riosPoligonos || S.ultRiosPol || [];
        S.ultLagos = lagos; S.ultRios = rios; S.ultRiosPol = riosPol;
        limpar(S.meshes); limpar(S.meshesRio); limpar(S.meshesBeira); S.lagos = []; S.rios = []; S.estat = { lagos: 0, rios: 0, triangulos: 0, comprimentoM: 0 }; S.area = 0;
        var cota = S.cota || function () { return 0; };
        arr(lagos).slice(0, MAX_LAGOS).forEach(function (lg, k) { var L = preparar(lg.pts || lg, cota); if (L) poeLago(L, k, false, null); });
        var prep = [];
        arr(rios).slice(0, MAX_RIOS).forEach(function (r, k) { var R = prepararRio(r.pts || r, r.larg, cota, { sentido: r.sentido, trocarSeContra: r.trocarSeContra }); if (!R) return; R.nome = r.nome; R.tipo = r.tipo; R.larguraDaTag = r.larguraDaTag; prep.push(R); poeRio(R, k, cota); });
        arr(riosPol).slice(0, MAX_LAGOS).forEach(function (pg, k) {
          var L = preparar(pg.pts || pg, cota, { dmax: 6 }); if (!L) return;
          poeLago(L, k, true, function (x, y, plano) { var b = prep.length ? nivelDosRios(prep, x, y, 160) : null; return b ? b.nivel : plano; });   // polígono de rio acompanha o nível do eixo mais próximo; sem eixo, plano como o lago
        });
        S.estat.lagos = S.meshes.length; S.estat.rios = S.meshesRio.length;
      }
      if (typeof opc.ligado === "boolean") S.ligado = opc.ligado;
      if (opc.qualidade != null) S.qual = opc.qualidade;   // 0 = só a cor por profundidade e o reflexo parado; 1 = + brilho do sol; 2 = + ondulação e correnteza
      S.meshes.concat(S.meshesRio).forEach(function (m) { m.material.uniforms.uQual.value = S.qual; });
      raiz.visible = S.ligado && (S.meshes.length > 0 || S.meshesRio.length > 0);
      return S.estado();
    };
    S.tick = function () {
      if (!raiz.visible) return;
      var t = ((global.performance && global.performance.now) ? global.performance.now() : Date.now()) / 1000;
      S.meshes.concat(S.meshesRio).forEach(function (m) { m.material.uniforms.uTime.value = t; m.material.uniforms.uSol.value = sol; });
    };
    S.estado = function () { return { lagos: S.estat.lagos, rios: S.estat.rios, triangulos: S.estat.triangulos, areaM2: Math.round(S.area), comprimentoRiosM: Math.round(S.estat.comprimentoM), visivel: raiz.visible, qualidade: S.qual, detalhes: S.lagos.slice(0, 8), detalhesRios: S.rios.slice(0, 12) }; };
    S.destruir = function () {
      try { grupo.remove(raiz); } catch (e) {}
      limpar(S.meshes); limpar(S.meshesRio); limpar(S.meshesBeira);
      try { mat.dispose(); matRio.dispose(); matBeira.dispose(); nmTex.dispose(); } catch (e) {}
    };
    return { ok: true, sis: S };
  }
  var InfAguaEntorno = { montar: montar, preparar: preparar, prepararRio: prepararRio, nivelDosRios: nivelDosRios, distBorda: distBorda, dentro: dentro, LAMINA: LAMINA, BEIRA: BEIRA };
  global.InfAguaEntorno = InfAguaEntorno;
  if (typeof module !== "undefined" && module.exports) module.exports = InfAguaEntorno;
})(typeof window !== "undefined" ? window : this);
