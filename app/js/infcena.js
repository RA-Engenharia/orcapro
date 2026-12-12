/* =====================================================================
 * infcena.js — A CENA DE INFRAESTRUTURA dentro do NativBIM Cena (INF-R2, frente A "terreno e paisagem", 05/12/2026). Motor PURO (ES5, Node-testável).
 * Plano: PLANO-INFRAESTRUTURA.md §13 (meta de qualidade visual).
 *
 * O QUE É: os DADOS que o render ao vivo (js/bimrendervivo.js, WebGPU) precisa para vestir uma obra de infraestrutura de paisagem —
 * não desenha nada. Quem desenha é o js/infcenamotor.js (three r186, TSL), que recebe daqui:
 *   1. TERRENO: a superfície da INF-1 reamostrada numa grade regular (suave, para a luz e as curvas de nível não saírem "em facetas"),
 *      com a escavação do tanque aplicada, pesos de material por vértice (grama, solo exposto, brita, asfalto — pela declividade, pelas
 *      vias, pelo corte/aterro e pela margem molhada) e o UV da foto de satélite quando existe. Mais uma MOLDURA (saia) que estende a
 *      borda até o horizonte na cota da borda: sem "placa flutuando".
 *   2. CURVAS DE NÍVEL suaves (marching squares na grade + Chaikin), mestras separadas.
 *   3. VEGETAÇÃO POR ÁREA: polígono + densidade + espécies → instâncias (x, y, z, espécie, altura) assentadas na cota do terreno,
 *      fora de vias, tanque/lago, área de corte e declive forte. Determinístico (semente).
 *   4. ÁGUA: lâminas em grade (lago do tanque e a lâmina da simulação de chuva) com a PROFUNDIDADE por nó — o motor pinta raso claro,
 *      fundo escuro e a margem some suave onde a profundidade chega a zero.
 *   5. LOCAL (lat/lon) da georreferência da superfície: o sol e o céu da Cena usam o lugar e a data reais da obra.
 *
 * ⚠ OBJETO DA CENA ≠ PEÇA DO PROJETO (mesma regra de js/bimcenaobjs.js): a vegetação plantada aqui NÃO entra no BIM, no
 *   quantitativo nem no orçamento. Mora no JSON da cena (`plantios`: polígono + parâmetros; as árvores são regeradas da semente).
 * ⚠ A SUPERFÍCIE É REAMOSTRADA E SUAVIZADA SÓ PARA O OLHO. Volumes, cotas e a terraplenagem continuam saindo da TIN (js/infsuperficie.js).
 *
 * Coordenadas: (x, z) da planta do BIM e y = cota (m); a conversão para a origem do motor é feita aqui (`origem`).
 * Teste: node tools/test-infcena.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var VERSAO = 1;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require("./" + arq); } catch (e) { return null; } } return null; }
  function BT() { return dep("BimTerreno", "bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function sstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------ qualidade (a Cena já escolhe leve/alta/ultra pelo aparelho e rebaixa sozinha) */
  var PERFIL = {
    leve:  { passo: 3.0, maxCel: 30000,  arvores: 140,  isoladas: 8,  curvas: false, ondas: false, aniso: 4,  fotoMax: 2048, moldura: 600 },
    alta:  { passo: 2.0, maxCel: 80000,  arvores: 700,  isoladas: 36, curvas: true,  ondas: true,  aniso: 8,  fotoMax: 4096, moldura: 1200 },
    ultra: { passo: 1.5, maxCel: 150000, arvores: 1800, isoladas: 70, curvas: true,  ondas: true,  aniso: 16, fotoMax: 4096, moldura: 2000 }
  };
  function perfil(nivel) { return PERFIL[nivel] || PERFIL.alta; }

  /* ------------------------------------------------------------ geometria plana */
  function areaPoli(P) { var s = 0, i; for (i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function dentroPoli(P, x, z) {
    var d = false, i, j;
    for (i = 0, j = P.length - 1; i < P.length; j = i++) {
      if (((P[i][1] > z) !== (P[j][1] > z)) && (x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) d = !d;
    }
    return d;
  }
  function distSeg(px, pz, a, b) {
    var dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz, t = l2 > 0 ? clamp(((px - a[0]) * dx + (pz - a[1]) * dz) / l2, 0, 1) : 0;
    var qx = a[0] + t * dx, qz = a[1] + t * dz; return Math.sqrt((px - qx) * (px - qx) + (pz - qz) * (pz - qz));
  }
  function distPoli(P, x, z, fechada) { var m = Infinity, i, n = P.length; for (i = 0; i < n - (fechada ? 0 : 1); i++) { var d = distSeg(x, z, P[i], P[(i + 1) % n]); if (d < m) m = d; } return m; }
  function pts2(v) { return arr(v).map(function (p) { return Array.isArray(p) ? [num(p[0], 0), num(p[1], 0)] : [num(p && p.x, 0), num(p && p.z, 0)]; }); }

  /* ------------------------------------------------------------ 1. GRADE REAMOSTRADA DA SUPERFÍCIE
   * S = a estrutura de js/bimterreno.js (P: [[x, z, y]], T, _g). opc: { passo, maxCel, suavizar (passadas, padrão 1), mod: [fn(x, z, y) → y'] (a escavação do tanque) }.
   * Devolve { ok, x0, z0, dx, nx, nz, y: Float32Array, dentro: Uint8Array (1 = dentro da TIN), zmin, zmax, area }. Fora da TIN a cota é a da
   * borda mais próxima (a moldura precisa de uma grade cheia). */
  function amostrarGrade(S, opc) {
    opc = opc || {};
    var B = BT(); if (!S || !S.ok || !B || !arr(S.P).length) return { ok: false, motivo: "Sem superfície." };
    var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, k;
    S.P.forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; });
    var W = x1 - x0, H = z1 - z0; if (!(W > 0 && H > 0)) return { ok: false, motivo: "A superfície não tem extensão." };
    var passo = Math.max(num(opc.passo, 2), 0.25), maxCel = num(opc.maxCel, 80000);
    if ((W / passo + 1) * (H / passo + 1) > maxCel) passo = Math.sqrt(W * H / maxCel);
    var nx = Math.ceil(W / passo) + 1, nz = Math.ceil(H / passo) + 1, N = nx * nz;
    var y = new Float32Array(N), dentro = new Uint8Array(N), i, j, c, zmin = Infinity, zmax = -Infinity;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; var x = Math.min(x1, x0 + i * passo), z = Math.min(z1, z0 + j * passo), v = B.cota(S, x, z);
      if (v == null || !fin(v)) { y[c] = NaN; } else { y[c] = v; dentro[c] = 1; }
    }
    /* preenche o que ficou fora com a cota do vizinho válido (varre 4 direções, até estabilizar) */
    var faltam = 0; for (c = 0; c < N; c++) if (!dentro[c]) faltam++;
    if (faltam === N) return { ok: false, motivo: "Nenhum nó da grade caiu dentro da superfície." };
    for (var it = 0; it < nx + nz && faltam; it++) {
      faltam = 0;
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
        c = j * nx + i; if (fin(y[c])) continue;
        var a = (i > 0 && fin(y[c - 1])) ? y[c - 1] : ((i < nx - 1 && fin(y[c + 1])) ? y[c + 1] : ((j > 0 && fin(y[c - nx])) ? y[c - nx] : ((j < nz - 1 && fin(y[c + nx])) ? y[c + nx] : NaN)));
        if (fin(a)) y[c] = a; else faltam++;
      }
    }
    for (c = 0; c < N; c++) if (!fin(y[c])) y[c] = 0;
    /* o que ficou fora da TIN (o casco da superfície não é o retângulo da grade) é RELAXADO: média dos vizinhos até assentar (Gauss-Seidel, a borda da TIN fixa).
       A cópia do vizinho deixava uma "rampa" riscada e íngreme nos cantos vazios — que a Cena pintava como parede de brita. */
    var fora = []; for (c = 0; c < N; c++) if (!dentro[c]) fora.push(c);
    if (fora.length) for (var rl = 0; rl < 500; rl++) {
      for (var q = 0; q < fora.length; q++) {
        c = fora[q]; i = c % nx; j = (c - i) / nx; var sm = 0, nn = 0;
        if (i > 0) { sm += y[c - 1]; nn++; } if (i < nx - 1) { sm += y[c + 1]; nn++; } if (j > 0) { sm += y[c - nx]; nn++; } if (j < nz - 1) { sm += y[c + nx]; nn++; }
        y[c] = sm / nn;
      }
    }
    /* suavização só para o olho: média 3×3 ponderada dentro da TIN; a borda e os nós fora ficam */
    var tmp = new Float32Array(N), pas = opc.suavizar == null ? 1 : opc.suavizar;
    if (pas === "auto") {
      /* levantamento ralo (satélite de 30 m) vira facetas largas: o raio do borrão acompanha o espaçamento médio dos pontos (≈ metade dele) e some quando o levantamento é denso */
      var esp = Math.sqrt((S.areaProjetada || W * H) / Math.max(1, S.P.length)), raio = clamp(Math.round(0.5 * esp / passo), 1, 14);
      G_suavizarCaixa(y, nx, nz, dentro, raio, 3); pas = 0;
    }
    for (k = 0; k < pas; k++) {
      tmp.set(y);
      for (j = 1; j < nz - 1; j++) for (i = 1; i < nx - 1; i++) {
        c = j * nx + i; if (!dentro[c]) continue;
        tmp[c] = (4 * y[c] + 2 * (y[c - 1] + y[c + 1] + y[c - nx] + y[c + nx]) + y[c - nx - 1] + y[c - nx + 1] + y[c + nx - 1] + y[c + nx + 1]) / 16;
      }
      y.set(tmp);
    }
    /* a escavação (tanque): depois de suavizar, para o fundo e o dique ficarem nítidos */
    var mods = arr(opc.mod);
    if (mods.length) for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { c = j * nx + i; var xx = x0 + i * passo, zz = z0 + j * passo; mods.forEach(function (f) { var r = f(xx, zz, y[c]); if (fin(r)) y[c] = r; }); }
    for (c = 0; c < N; c++) { if (y[c] < zmin) zmin = y[c]; if (y[c] > zmax) zmax = y[c]; }
    return { ok: true, x0: x0, z0: z0, dx: passo, nx: nx, nz: nz, y: y, dentro: dentro, zmin: zmin, zmax: zmax, area: W * H };
  }
  /* borrão de caixa separável (3 passadas ≈ gaussiana), só nos nós dentro da TIN; os de fora ficam com o que têm */
  function G_suavizarCaixa(y, nx, nz, dentro, r, passadas) {
    var N = nx * nz, a = new Float32Array(N), b = new Float32Array(N), p, i, j, k, soma, n;
    a.set(y);
    for (p = 0; p < passadas; p++) {
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {   /* horizontal */
        soma = 0; n = 0; for (k = Math.max(0, i - r); k <= Math.min(nx - 1, i + r); k++) { soma += a[j * nx + k]; n++; }
        b[j * nx + i] = soma / n;
      }
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {   /* vertical */
        soma = 0; n = 0; for (k = Math.max(0, j - r); k <= Math.min(nz - 1, j + r); k++) { soma += b[k * nx + i]; n++; }
        a[j * nx + i] = soma / n;
      }
    }
    for (i = 0; i < N; i++) if (dentro[i]) y[i] = a[i];
  }
  function cotaGrade(G, x, z) {
    var fx = (x - G.x0) / G.dx, fz = (z - G.z0) / G.dx, i = Math.floor(fx), j = Math.floor(fz);
    if (i < 0 || j < 0 || i >= G.nx - 1 || j >= G.nz - 1) { i = clamp(i, 0, G.nx - 2); j = clamp(j, 0, G.nz - 2); fx = clamp(fx, 0, G.nx - 1); fz = clamp(fz, 0, G.nz - 1); }
    var tx = fx - i, tz = fz - j, c = j * G.nx + i, y = G.y;
    return (y[c] * (1 - tx) + y[c + 1] * tx) * (1 - tz) + (y[c + G.nx] * (1 - tx) + y[c + G.nx + 1] * tx) * tz;
  }
  function declGrade(G, x, z) {   /* declividade em graus (diferença central de 1 passo) */
    var d = G.dx, gx = (cotaGrade(G, x + d, z) - cotaGrade(G, x - d, z)) / (2 * d), gz = (cotaGrade(G, x, z + d) - cotaGrade(G, x, z - d)) / (2 * d);
    return Math.atan(Math.sqrt(gx * gx + gz * gz)) * 180 / Math.PI;
  }

  /* ------------------------------------------------------------ 2. MALHA DO TERRENO (pesos de material) + MOLDURA
   * opc: { origem:[ox,oy,oz], vias:[{linha:[[x,z]…], larg}], cortes:[poli], brita:[poli], aguas:[{nivel}], foto:{uv: fn(x,z)→{u,v}} }
   * pesos: grama, solo, brita, asfalto (somam 1) + umidade (margem molhada). */
  function malhaTerreno(G, opc) {
    opc = opc || {};
    var o = opc.origem || [0, 0, 0], nx = G.nx, nz = G.nz, N = nx * nz, i, j, c;
    var pos = new Float32Array(N * 3), nor = new Float32Array(N * 3), cls = new Float32Array(N * 4), umid = new Float32Array(N), uv = opc.foto && opc.foto.uv ? new Float32Array(N * 2) : null;
    var vias = arr(opc.vias), cortes = arr(opc.cortes).map(pts2), britas = arr(opc.brita).map(pts2), aguas = arr(opc.aguas);
    var asf = new Float32Array(N), bri = new Float32Array(N), cor = new Uint8Array(N);
    vias.forEach(function (v) {
      var L = pts2(v.linha), meio = Math.max(0.5, num(v.larg, 7) / 2), ombro = num(v.ombro, 1.0), R = meio + ombro + G.dx;
      for (var s = 0; s < L.length - 1; s++) {
        var a = L[s], b = L[s + 1], ia = Math.max(0, Math.floor((Math.min(a[0], b[0]) - R - G.x0) / G.dx)), ib = Math.min(nx - 1, Math.ceil((Math.max(a[0], b[0]) + R - G.x0) / G.dx));
        var ja = Math.max(0, Math.floor((Math.min(a[1], b[1]) - R - G.z0) / G.dx)), jb = Math.min(nz - 1, Math.ceil((Math.max(a[1], b[1]) + R - G.z0) / G.dx));
        for (j = ja; j <= jb; j++) for (i = ia; i <= ib; i++) {
          var d = distSeg(G.x0 + i * G.dx, G.z0 + j * G.dx, a, b), cc = j * nx + i;
          var wa = 1 - sstep(meio - 0.35, meio + 0.35, d), wb = (1 - sstep(meio + ombro - 0.4, meio + ombro + 0.4, d)) * (1 - wa);
          if (wa > asf[cc]) asf[cc] = wa; if (wb > bri[cc]) bri[cc] = wb;
        }
      }
    });
    britas.forEach(function (P) { for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { if (dentroPoli(P, G.x0 + i * G.dx, G.z0 + j * G.dx)) bri[j * nx + i] = 1; } });
    cortes.forEach(function (P) { for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { if (dentroPoli(P, G.x0 + i * G.dx, G.z0 + j * G.dx)) cor[j * nx + i] = 1; } });
    var nivMax = -Infinity; aguas.forEach(function (a) { if (fin(a.nivel) && a.nivel > nivMax) nivMax = a.nivel; });
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; var x = G.x0 + i * G.dx, z = G.z0 + j * G.dx, y = G.y[c];
      pos[3 * c] = x - o[0]; pos[3 * c + 1] = y - o[1]; pos[3 * c + 2] = z - o[2];
      var yl = G.y[j > 0 ? c - nx : c], yr = G.y[j < nz - 1 ? c + nx : c], xl = G.y[i > 0 ? c - 1 : c], xr = G.y[i < nx - 1 ? c + 1 : c];
      var gx = (xr - xl) / ((i > 0 && i < nx - 1 ? 2 : 1) * G.dx), gz = (yr - yl) / ((j > 0 && j < nz - 1 ? 2 : 1) * G.dx), nl = Math.sqrt(gx * gx + gz * gz + 1);
      nor[3 * c] = -gx / nl; nor[3 * c + 1] = 1 / nl; nor[3 * c + 2] = -gz / nl;
      var decl = Math.atan(Math.sqrt(gx * gx + gz * gz)) * 180 / Math.PI;
      var solo = Math.max(sstep(16, 30, decl), cor[c] ? 1 : 0), um = 0;
      if (fin(nivMax)) { um = 1 - sstep(0.05, 0.9, y - nivMax); if (um > 0) solo = Math.max(solo, um * 0.85); }
      var wA = asf[c], wB = Math.min(1 - wA, bri[c]), resto = 1 - wA - wB, wS = Math.min(resto, solo), wG = Math.max(0, resto - wS);
      cls[4 * c] = wG; cls[4 * c + 1] = wS; cls[4 * c + 2] = wB; cls[4 * c + 3] = wA; umid[c] = um;
      if (uv) { var q = opc.foto.uv(x, z); uv[2 * c] = q.u; uv[2 * c + 1] = q.v; }
    }
    var idx = new Uint32Array((nx - 1) * (nz - 1) * 6), k = 0;
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) {
      var a0 = j * nx + i, b0 = a0 + 1, c0 = a0 + nx, d0 = c0 + 1;
      /* anti-horário visto de cima (+y): a normal sai para cima */
      if (((i + j) & 1) === 0) { idx[k++] = a0; idx[k++] = c0; idx[k++] = b0; idx[k++] = b0; idx[k++] = c0; idx[k++] = d0; }
      else { idx[k++] = a0; idx[k++] = c0; idx[k++] = d0; idx[k++] = a0; idx[k++] = d0; idx[k++] = b0; }
    }
    return { pos: pos, nor: nor, cls: cls, umid: umid, uv: uv, idx: idx, n: N, tris: idx.length / 3, nx: nx, nz: nz };
  }

  /* MOLDURA: o terreno continua além da borda, na cota da borda, até `lado` metros — a neblina do motor apaga o fim. Sem ela o terreno vira uma placa
     flutuando no céu. Anel de 4 faixas (uma por lado, com os nós da borda) e 4 cantos. A borda é a grade, então não há degrau. */
  /* A MOLDURA é um cinto de ANÉIS (INF-R2 acabamento): o terreno segue além da borda na cota da borda e, aos poucos (smoothstep até ~350 m),
     vai para a cota MÉDIA da borda — sem degrau, sem "parede" e sem a placa plana de antes; a neblina da Cena apaga o fim dela. Todo triângulo olha para cima. */
  function moldura(G, lado, origem) {
    var o = origem || [0, 0, 0], nx = G.nx, nz = G.nz, L = lado || 1200, P = [], I = [], i, j, k;
    var xa = G.x0, xb = G.x0 + (nx - 1) * G.dx, za = G.z0, zb = G.z0 + (nz - 1) * G.dx;
    var soma = 0, cont = 0;
    for (i = 0; i < nx; i++) { soma += G.y[i] + G.y[(nz - 1) * nx + i]; cont += 2; }
    for (j = 0; j < nz; j++) { soma += G.y[j * nx] + G.y[j * nx + nx - 1]; cont += 2; }
    var ymed = soma / cont;
    /* distâncias dos anéis: finas perto (a malha do terreno acaba ali), largas longe */
    var D = [0, 6, 16, 34, 62, 100, 150, 220, 320, 470, 700, 1000, 1400, 2000].filter(function (d) { return d < L; }); D.push(L);
    function ym(yb, d) { var t = Math.min(1, d / 350); t = t * t * (3 - 2 * t); return yb + (ymed - yb) * t; }
    /* o laço de nós da borda, na ordem: topo (x cresce), direita (z cresce), base (x decresce), esquerda (z decresce); cada nó sai na normal da borda; os cantos têm nó próprio na diagonal */
    var laco = [];
    function no_(x, z, y, dx, dz) { laco.push({ x: x, z: z, y: y, dx: dx, dz: dz }); }
    for (i = 0; i < nx; i++) no_(G.x0 + i * G.dx, za, G.y[i], 0, -1);
    no_(xb, za, G.y[nx - 1], 1, -1);
    for (j = 0; j < nz; j++) no_(xb, G.z0 + j * G.dx, G.y[j * nx + nx - 1], 1, 0);
    no_(xb, zb, G.y[nz * nx - 1], 1, 1);
    for (i = nx - 1; i >= 0; i--) no_(G.x0 + i * G.dx, zb, G.y[(nz - 1) * nx + i], 0, 1);
    no_(xa, zb, G.y[(nz - 1) * nx], -1, 1);
    for (j = nz - 1; j >= 0; j--) no_(xa, G.z0 + j * G.dx, G.y[j * nx], -1, 0);
    no_(xa, za, G.y[0], -1, -1);
    var nL = laco.length, base = [];
    for (k = 0; k < D.length; k++) {
      base.push(P.length / 3);
      for (i = 0; i < nL; i++) { var q = laco[i], d = D[k]; P.push(q.x + q.dx * d - o[0], ym(q.y, d) - o[1], q.z + q.dz * d - o[2]); }
    }
    for (k = 0; k < D.length - 1; k++) for (i = 0; i < nL; i++) {
      var i2 = (i + 1) % nL, a = base[k] + i, b = base[k] + i2, c = base[k + 1] + i, d2 = base[k + 1] + i2;
      I.push(a, c, b, b, c, d2);
    }
    /* a ordem pode ter ficado de cabeça para baixo: força a normal para cima (y do produto vetorial ≥ 0) e descarta o degenerado */
    var J = [];
    for (var t = 0; t < I.length; t += 3) {
      var p0 = I[t] * 3, p1 = I[t + 1] * 3, p2 = I[t + 2] * 3, ux = P[p1] - P[p0], uz = P[p1 + 2] - P[p0 + 2], wx = P[p2] - P[p0], wz = P[p2 + 2] - P[p0 + 2], cr = uz * wx - ux * wz;
      if (Math.abs(cr) < 1e-9) continue;
      if (cr < 0) J.push(I[t], I[t + 2], I[t + 1]); else J.push(I[t], I[t + 1], I[t + 2]);
    }
    var pos = new Float32Array(P), nor = new Float32Array(P.length); for (i = 1; i < nor.length; i += 3) nor[i] = 1;
    return { pos: pos, nor: nor, idx: new Uint32Array(J), n: P.length / 3 };
  }

  /* ------------------------------------------------------------ 3. CURVAS DE NÍVEL SUAVES (marching squares na grade + Chaikin)
   * Devolve { mestras: Float32Array (pares de pontos x,y,z), finas: Float32Array, nMestras, nFinas, passo }. y = cota + `subir` (evita brigar com o terreno). */
  function curvasSuaves(G, opc) {
    opc = opc || {};
    var passo = num(opc.passo, 0), zr = G.zmax - G.zmin; if (!(passo > 0)) { var cand = [0.25, 0.5, 1, 2, 5, 10]; passo = 10; for (var q = 0; q < cand.length; q++) if (zr / cand[q] <= 40) { passo = cand[q]; break; } }
    var mestraCada = Math.max(1, Math.round(num(opc.mestraCada, 5))), subir = num(opc.subir, 0.12), o = opc.origem || [0, 0, 0], nx = G.nx, nz = G.nz;
    var n0 = Math.ceil(G.zmin / passo), n1 = Math.floor(G.zmax / passo), out = { finas: [], mestras: [] }, nv, i, j;
    if (n1 - n0 > 200) n0 = n1 - 200;
    function pt(i0, j0, i1, j1, y0, y1, nivel) { var t = (nivel - y0) / (y1 - y0); return [G.x0 + (i0 + (i1 - i0) * t) * G.dx, G.z0 + (j0 + (j1 - j0) * t) * G.dx]; }
    for (nv = n0; nv <= n1; nv++) {
      var nivel = nv * passo + 1e-6, segs = [];
      for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) {
        var c = j * nx + i, v = [G.y[c], G.y[c + 1], G.y[c + nx + 1], G.y[c + nx]], cx = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], cr = [], e;
        for (e = 0; e < 4; e++) { var f = (e + 1) % 4; if ((v[e] - nivel) * (v[f] - nivel) < 0) cr.push(pt(cx[e][0], cx[e][1], cx[f][0], cx[f][1], v[e], v[f], nivel)); }
        if (cr.length === 2) segs.push(cr); else if (cr.length === 4) { segs.push([cr[0], cr[1]]); segs.push([cr[2], cr[3]]); }
      }
      var linhas = emendar(segs), alvo = (nv % mestraCada === 0) ? out.mestras : out.finas;
      linhas.forEach(function (L) {
        var P = chaikin(L.pts, L.fechada, 2);
        for (var s = 0; s < P.length - 1; s++) {
          var a = P[s], b = P[s + 1];
          alvo.push(a[0] - o[0], nv * passo + subir - o[1], a[1] - o[2], b[0] - o[0], nv * passo + subir - o[1], b[1] - o[2]);
        }
        if (L.fechada && P.length > 2) { var a2 = P[P.length - 1], b2 = P[0]; alvo.push(a2[0] - o[0], nv * passo + subir - o[1], a2[1] - o[2], b2[0] - o[0], nv * passo + subir - o[1], b2[1] - o[2]); }
      });
    }
    return { finas: new Float32Array(out.finas), mestras: new Float32Array(out.mestras), nFinas: out.finas.length / 6, nMestras: out.mestras.length / 6, passo: passo, mestraCada: mestraCada };
  }
  function emendar(segs) {
    function ch(p) { return Math.round(p[0] * 1e4) + "|" + Math.round(p[1] * 1e4); }
    var por = {}, usado = [];
    segs.forEach(function (s, i) { [0, 1].forEach(function (e) { var k = ch(s[e]); (por[k] = por[k] || []).push(i); }); });
    function prox(k) { var l = por[k] || []; for (var i = 0; i < l.length; i++) if (!usado[l[i]]) return l[i]; return -1; }
    var out = [];
    segs.forEach(function (s, i) {
      if (usado[i]) return; usado[i] = true;
      var pts = [s[0], s[1]], fim = s[1], j;
      while ((j = prox(ch(fim))) >= 0) { usado[j] = true; var q = segs[j], nx = ch(q[0]) === ch(fim) ? q[1] : q[0]; pts.push(nx); fim = nx; }
      var ini = s[0];
      while ((j = prox(ch(ini))) >= 0) { usado[j] = true; var q2 = segs[j], an = ch(q2[0]) === ch(ini) ? q2[1] : q2[0]; pts.unshift(an); ini = an; }
      var fechada = pts.length > 3 && ch(pts[0]) === ch(pts[pts.length - 1]); if (fechada) pts.pop();
      out.push({ pts: pts, fechada: fechada });
    });
    return out;
  }
  function chaikin(P, fechada, vezes) {
    var q = P.slice(), v, i;
    if (q.length < 3) return q;
    for (v = 0; v < vezes; v++) {
      var N = [], n = q.length;
      if (!fechada) N.push(q[0]);
      for (i = 0; i < (fechada ? n : n - 1); i++) {
        var a = q[i], b = q[(i + 1) % n];
        N.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]], [0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
      }
      if (!fechada) N.push(q[n - 1]);
      q = N;
    }
    return q;
  }

  /* ------------------------------------------------------------ 4. VEGETAÇÃO POR ÁREA
   * plantio = { id, nome, poly:[[x,z]…], dens (árvores/ha), especies:[ids], arbustos (0…1, fração de arbustos), semente }
   * ctx = { G (grade) | cota(x,z), vias:[{linha,larg}], evitar:[poli], aguas:[{nivel}], declMax (graus), teto } */
  var ESPECIES = {   /* espelho de VEGETACAO (js/bimcenaobjs.js) — o teste confere */
    carvalho: { tipo: "arvore", alt: [7.5, 10.5], r: 0.34 }, freixo: { tipo: "arvore", alt: [8.5, 12.0], r: 0.28 }, choupo: { tipo: "arvore", alt: [6.5, 9.0], r: 0.30 },
    palmeira: { tipo: "arvore", alt: [5.0, 7.5], r: 0.22 }, arbusto1: { tipo: "arbusto", alt: [1.0, 1.7], r: 0.45 }, arbusto2: { tipo: "arbusto", alt: [0.9, 1.5], r: 0.45 }
  };
  var TETO_PLANTIOS = 24, TETO_VERT = 40;
  function normalizarPlantio(p) {
    var q = p && typeof p === "object" ? p : {}, poly = pts2(q.poly).slice(0, TETO_VERT);
    var esp = arr(q.especies).filter(function (e) { return ESPECIES[e]; });
    var id = String(q.id == null ? "" : q.id).replace(/[^a-zA-Z0-9_\-]/g, "").slice(0, 40);
    if (poly.length < 3 || Math.abs(areaPoli(poly)) < 4 || !id) return null;
    return { id: id, nome: String(q.nome || "Vegetação").replace(/[\u0000-\u001f]/g, " ").slice(0, 60), poly: poly.map(function (a) { return [Math.round(a[0] * 100) / 100, Math.round(a[1] * 100) / 100]; }),
             dens: clamp(num(q.dens, 60), 2, 1500), especies: esp.length ? esp : ["carvalho", "freixo", "arbusto1"], arbustos: clamp(num(q.arbustos, 0.25), 0, 1), semente: (num(q.semente, 1) | 0) || 1 };
  }
  function normalizarPlantios(l) {
    var vistos = {}; return arr(l).map(normalizarPlantio).filter(function (p) { if (!p || vistos[p.id]) return false; vistos[p.id] = 1; return true; }).slice(0, TETO_PLANTIOS);
  }
  function plantar(plantio, ctx) {
    var p = normalizarPlantio(plantio); ctx = ctx || {};
    if (!p) return { ok: false, motivo: "Plantio inválido (polígono com menos de 3 vértices ou área menor que 4 m²).", itens: [] };
    var cota = ctx.cota || (ctx.G ? function (x, z) { return cotaGrade(ctx.G, x, z); } : null); if (!cota) return { ok: false, motivo: "Sem terreno para assentar as árvores.", itens: [] };
    var decl = ctx.G ? function (x, z) { return declGrade(ctx.G, x, z); } : function () { return 0; }, declMax = num(ctx.declMax, 32);
    var vias = arr(ctx.vias).map(function (v) { return { L: pts2(v.linha), meio: num(v.larg, 7) / 2 + num(v.margem, 2.5) }; });
    var evitar = arr(ctx.evitar).map(pts2), aguas = arr(ctx.aguas);
    var P = p.poly, x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    P.forEach(function (a) { x0 = Math.min(x0, a[0]); x1 = Math.max(x1, a[0]); z0 = Math.min(z0, a[1]); z1 = Math.max(z1, a[1]); });
    var area = Math.abs(areaPoli(P)), ha = area / 10000, alvo = Math.round(p.dens * ha), teto = Math.max(0, num(ctx.teto, 100000)), cortadas = 0;
    if (alvo > teto) { cortadas = alvo - teto; alvo = teto; }
    var rnd = mulberry32(p.semente * 7919 + 13), itens = [], celula = 6, grade = {}, tent = 0, rej = { fora: 0, via: 0, evitar: 0, agua: 0, declive: 0, perto: 0 };
    var nArb = Math.round(alvo * p.arbustos), nArv = alvo - nArb, esps = p.especies.map(function (e) { return { id: e, d: ESPECIES[e] }; });
    var arvs = esps.filter(function (e) { return e.d.tipo === "arvore"; }), arbs = esps.filter(function (e) { return e.d.tipo === "arbusto"; });
    if (!arvs.length) { nArb = alvo; nArv = 0; } if (!arbs.length) { nArv = alvo; nArb = 0; }
    function livre(x, z, r) {
      if (!dentroPoli(P, x, z)) { rej.fora++; return false; }
      var i;
      for (i = 0; i < vias.length; i++) if (distPoli(vias[i].L, x, z, false) < vias[i].meio + r * 0.5) { rej.via++; return false; }
      for (i = 0; i < evitar.length; i++) if (dentroPoli(evitar[i], x, z) || distPoli(evitar[i], x, z, true) < 1.5 + r * 0.3) { rej.evitar++; return false; }
      var y = cota(x, z);
      for (i = 0; i < aguas.length; i++) if (fin(aguas[i].nivel) && y < aguas[i].nivel + 0.35) { rej.agua++; return false; }
      if (decl(x, z) > declMax) { rej.declive++; return false; }
      var gi = Math.floor(x / celula), gj = Math.floor(z / celula), a, b;
      for (a = gi - 1; a <= gi + 1; a++) for (b = gj - 1; b <= gj + 1; b++) { var l = grade[a + "|" + b]; if (!l) continue; for (i = 0; i < l.length; i++) { var q = l[i]; if (Math.hypot(q.x - x, q.z - z) < (q.r + r) * 0.55) { rej.perto++; return false; } } }
      return true;
    }
    function sortear(L) { var e = L[Math.floor(rnd() * L.length) % L.length], h = e.d.alt[0] + (e.d.alt[1] - e.d.alt[0]) * rnd(); return { e: e, h: h, r: h * e.d.r }; }
    function lote(n, L, tipo) {
      var feitos = 0, maxT = n * 40 + 400;
      for (var k = 0; k < maxT && feitos < n; k++, tent++) {
        var s = sortear(L), x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0);
        if (tipo === "arbusto" && rnd() < 0.72 && dentroPoli(P, x, z) && distPoli(P, x, z, true) > 7) continue;   /* arbusto na BORDA da mancha (7 m); o resto fica solto dentro */
        if (!livre(x, z, s.r)) continue;
        var it = { sp: s.e.id, tipo: tipo, x: x, y: cota(x, z), z: z, h: s.h, r: s.r, yaw: rnd() * Math.PI * 2, esc: 0.78 + 0.5 * rnd(), ref: "plantio:" + p.id + ":" + itens.length };
        itens.push(it); var gk = Math.floor(x / celula) + "|" + Math.floor(z / celula); (grade[gk] = grade[gk] || []).push(it); feitos++;
      }
      return feitos;
    }
    var fa = nArv ? lote(nArv, arvs, "arvore") : 0, fb = nArb ? lote(nArb, arbs, "arbusto") : 0;
    return { ok: true, itens: itens, pedidas: alvo, plantadas: fa + fb, arvores: fa, arbustos: fb, areaM2: area, cortadas: cortadas, rejeitadas: rej, tentativas: tent };
  }
  function plantarTodos(plantios, ctx, teto) {
    var lista = normalizarPlantios(plantios), out = [], falta = num(teto, 100000), res = [];
    lista.forEach(function (p) {
      var c = Object.assign({}, ctx, { teto: Math.max(0, falta) }), r = plantar(p, c);
      res.push({ id: p.id, nome: p.nome, ok: r.ok, plantadas: r.plantadas || 0, cortadas: r.cortadas || 0, motivo: r.motivo || "" });
      (r.itens || []).forEach(function (it) { out.push(it); }); falta -= (r.plantadas || 0);
    });
    return { itens: out, plantios: res };
  }

  /* ÁRVORES ISOLADAS (INF-R2 acabamento): algumas árvores soltas pelo terreno todo, além das manchas — determinísticas (semente fixa), fora de via, lago, corte e
     declive forte, a pelo menos 14 m umas das outras e com 4 espécies. Não são gravadas: nascem do terreno (a mesma obra dá as mesmas árvores). */
  function isoladas(ctx, n, semente) {
    ctx = ctx || {}; if (!ctx.G || !(n > 0)) return [];
    var G = ctx.G, rnd = mulberry32((num(semente, 7) | 0) * 104729 + 31), out = [], vias = arr(ctx.vias).map(function (v) { return { L: pts2(v.linha), meio: num(v.larg, 7) / 2 + 4 }; });
    var evitar = arr(ctx.evitar).map(pts2), aguas = arr(ctx.aguas), esp = ["carvalho", "freixo", "choupo", "palmeira"], xa = G.x0 + 10, xb = G.x0 + (G.nx - 1) * G.dx - 10, za = G.z0 + 10, zb = G.z0 + (G.nz - 1) * G.dx - 10;
    for (var t = 0, max = n * 60; t < max && out.length < n; t++) {
      var x = xa + rnd() * (xb - xa), z = za + rnd() * (zb - za), ok = true, i, y = cotaGrade(G, x, z);
      if (declGrade(G, x, z) > num(ctx.declMax, 24)) continue;
      for (i = 0; i < vias.length && ok; i++) if (distPoli(vias[i].L, x, z, false) < vias[i].meio) ok = false;
      for (i = 0; i < evitar.length && ok; i++) if (dentroPoli(evitar[i], x, z) || distPoli(evitar[i], x, z, true) < 5) ok = false;
      for (i = 0; i < aguas.length && ok; i++) if (fin(aguas[i].nivel) && y < aguas[i].nivel + 0.6) ok = false;
      for (i = 0; i < out.length && ok; i++) if (Math.hypot(out[i].x - x, out[i].z - z) < 14) ok = false;
      if (!ok) continue;
      var sp = esp[Math.floor(rnd() * esp.length) % esp.length], d = ESPECIES[sp], h = d.alt[0] + (d.alt[1] - d.alt[0]) * rnd();
      out.push({ sp: sp, tipo: "arvore", x: x, y: y, z: z, h: h, r: h * d.r, yaw: rnd() * Math.PI * 2, esc: 0.8 + 0.55 * rnd(), ref: "isolada:" + out.length });
    }
    return out;
  }

  /* ------------------------------------------------------------ 5. ÁGUA — lâmina em grade com a profundidade por nó
   * lago: { poly:[[x,z]…], nivel } sobre a grade G → { x0,z0,dx,nx,nz, y: nível (m), prof: Float32Array, pMax, area, volume } (sub-grade do polígono + 2 células) */
  function laminaDeLago(G, lago, origem) {
    var P = pts2(lago.poly), nivel = num(lago.nivel, NaN); if (P.length < 3 || !fin(nivel)) return null;
    var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; P.forEach(function (a) { x0 = Math.min(x0, a[0]); x1 = Math.max(x1, a[0]); z0 = Math.min(z0, a[1]); z1 = Math.max(z1, a[1]); });
    var i0 = Math.max(0, Math.floor((x0 - G.x0) / G.dx) - 2), i1 = Math.min(G.nx - 1, Math.ceil((x1 - G.x0) / G.dx) + 2), j0 = Math.max(0, Math.floor((z0 - G.z0) / G.dx) - 2), j1 = Math.min(G.nz - 1, Math.ceil((z1 - G.z0) / G.dx) + 2);
    var nx = i1 - i0 + 1, nz = j1 - j0 + 1, prof = new Float32Array(nx * nz), pMax = 0, area = 0, vol = 0, i, j, o = origem || [0, 0, 0];
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var x = G.x0 + (i0 + i) * G.dx, z = G.z0 + (j0 + j) * G.dx, h = dentroPoli(P, x, z) ? Math.max(0, nivel - G.y[(j0 + j) * G.nx + i0 + i]) : 0;
      prof[j * nx + i] = h; if (h > pMax) pMax = h; if (h > 0.01) { area += G.dx * G.dx; vol += h * G.dx * G.dx; }
    }
    return { x0: G.x0 + i0 * G.dx - o[0], z0: G.z0 + j0 * G.dx - o[2], dx: G.dx, nx: nx, nz: nz, nivel: nivel - o[1], prof: prof, pMax: pMax, area: area, volume: vol, tipo: "lago" };
  }
  /* a lâmina da simulação de chuva: grade da simulação (zb) e um quadro h (Uint16, 0,5 mm) → mesma forma */
  function laminaDeChuva(grade, quadro, origem) {
    if (!grade || !quadro || !grade.nx) return null;
    var nx = grade.nx, nz = grade.nz, N = nx * nz, prof = new Float32Array(N), niv = new Float32Array(N), pMax = 0, area = 0, vol = 0, c, o = origem || [0, 0, 0];
    for (c = 0; c < N; c++) {
      var h = grade.ativo && !grade.ativo[c] ? 0 : quadro.h[c] / 2000;
      if (h >= 0.01) { prof[c] = h; niv[c] = grade.zb[c] + h - o[1]; if (h > pMax) pMax = h; area += grade.dx * grade.dx; vol += h * grade.dx * grade.dx; } else niv[c] = grade.zb[c] - o[1] - 0.2;
    }
    return { x0: grade.x0 - o[0], z0: grade.z0 - o[2], dx: grade.dx, nx: nx, nz: nz, nivelPorNo: niv, prof: prof, pMax: pMax, area: area, volume: vol, tipo: "chuva", ativo: grade.ativo || null };
  }
  /* triângulos da lâmina: só entram as células com alguma profundidade nos 4 cantos (as outras não têm água) */
  function malhaLamina(L) {
    var nx = L.nx, nz = L.nz, N = nx * nz, pos = new Float32Array(N * 3), prof = new Float32Array(N), idx = [], i, j, c;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; pos[3 * c] = L.x0 + i * L.dx; pos[3 * c + 1] = L.nivelPorNo ? L.nivelPorNo[c] : L.nivel; pos[3 * c + 2] = L.z0 + j * L.dx; prof[c] = L.prof[c];
    }
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) {
      var a = j * nx + i, b = a + 1, cc = a + nx, d = cc + 1;
      if (L.prof[a] > 0.005 || L.prof[b] > 0.005 || L.prof[cc] > 0.005 || L.prof[d] > 0.005) idx.push(a, cc, b, b, cc, d);
    }
    return { pos: pos, prof: prof, idx: new Uint32Array(idx), n: N, tris: idx.length / 3 };
  }

  /* ------------------------------------------------------------ 6. ADAPTADOR DA OBRA (só no navegador) — junta superfície, foto, vias, tanque, chuva
   * Defensivo: cada fonte que faltar vira `ausentes` e a cena segue com o resto. opc: { origem, nivel, plantios, lagos, vias, cortes, topoId, semFoto } */
  function B_() { return global.BIM || null; }
  function estadoBim() { try { var b = B_(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; } catch (x) { return null; } }
  function opsBim() { try { var b = B_(); return b && b.editarOps ? arr(b.editarOps()) : []; } catch (x) { return []; } }
  var PRIO = { final: 3, projeto: 2, existente: 1, camada: 0 };
  function superficieDaObra(topoId) {
    var IS = global.InfSuperficie, st = estadoBim(); if (!IS || !IS.listar || !st || !st.terreno) return null;
    var L = IS.listar(st.terreno); if (!L.length) return null;
    if (topoId != null) { var f = L.filter(function (s) { return String(s.id) === String(topoId); })[0]; if (f) return f; }
    return L.slice().sort(function (a, b) { return (PRIO[b.papel] || 0) - (PRIO[a.papel] || 0); })[0];
  }
  function localGeo() {
    var s = superficieDaObra(); var g = s && s.el && s.el.geo; if (!g || !fin(Number(g.lat0)) || !fin(Number(g.lon0))) return null;
    return { lat: Number(g.lat0), lon: Number(g.lon0), norte: 0, fonte: "georreferência da superfície (" + (g.fonte || "INF") + ")" };
  }
  function viasDaObra() {
    var EU = global.InfEixoUI, out = [];
    opsBim().forEach(function (o) { return o; });
    var E = {}, ap = {}; opsBim().forEach(function (o) { if (o && o.op === "infEixo" && o.id != null) E[o.id] = o; else if (o && o.op === "infEixoApagar" && o.alvo != null) ap[o.alvo] = 1; });
    Object.keys(E).forEach(function (k) {
      if (ap[k]) return; var e = E[k], sc = e.secao || {}, larg = num(sc.larguraE, 3.5) + num(sc.larguraD, 3.5);
      out.push({ id: k, nome: e.nome, linha: arr(e.pis).map(function (p) { return [num(p.x, 0), num(p.z, 0)]; }), larg: larg });
    });
    void EU; return out;
  }
  function tanqueDaObra() {
    var TU = global.InfTanqueUI, T = global.InfTanque, r = TU && TU._U ? TU._U.res : null; if (!r || !r.ok || !r.g || !T) return null;
    var g = r.g, ag = T.nivel(g, g.NA);
    return { g: g, NA: g.NA, poly: ag.poly, dique: g.Cout || g.C, mod: function (x, z, y) { var v = T.projetoZ(g, x, z, y); return fin(v) ? v : y; } };
  }
  function chuvaDaObra() {
    var AU = global.InfAguaUI, U = AU && AU._U; if (!U || !U.grade || !arr(U.quadros).length) return null;
    var Q = U.quadros, t = fin(U.tempoS) ? U.tempoS : Q[Q.length - 1].t, k = 0; while (k < Q.length - 1 && Q[k + 1].t <= t) k++;
    return { grade: U.grade, quadro: Q[k], t: Q[k].t };
  }
  /* o pacote que o motor da Cena consome */
  function dadosCena(opc) {
    opc = opc || {};
    var s = superficieDaObra(opc.topoId); if (!s) return null;
    var pf = perfil(opc.nivel), origem = opc.origem || [0, 0, 0], ausentes = [], tq = null;
    try { tq = tanqueDaObra(); } catch (e0) { ausentes.push("tanque: " + e0.message); }
    var mod = tq ? [tq.mod] : [];
    var G = amostrarGrade(s.S, { passo: pf.passo, maxCel: pf.maxCel, mod: mod, suavizar: "auto" }); if (!G.ok) return { ok: false, motivo: G.motivo };
    var vias = arr(opc.vias).length ? opc.vias : viasDaObra(), cortes = arr(opc.cortes), lagos = arr(opc.lagos).slice();
    if (tq) lagos.push({ poly: tq.poly, nivel: tq.NA, origem: "tanque" });
    var foto = null, im = global.InfMapaUI && global.InfMapaUI.imagemDe ? global.InfMapaUI.imagemDe(s.id) : null;
    if (im && im.canvas && im.ctx && global.InfMapa && opc.semFoto !== true) foto = { canvas: im.canvas, ctx: im.ctx, uv: function (x, z) { return global.InfMapa.uvDe(x, z, im.ctx); } };
    else if (opc.semFoto !== true) ausentes.push("foto de satélite (use 'Terreno pelo mapa' para a superfície): o terreno usa material por classe");
    var malha = malhaTerreno(G, { origem: origem, vias: vias, cortes: cortes, aguas: lagos, foto: foto });
    var lam = []; lagos.forEach(function (l) { var L = laminaDeLago(G, l, origem); if (L && L.pMax > 0.02) lam.push(L); });
    var ch = null; try { ch = chuvaDaObra(); } catch (e1) {}
    if (ch) { var Lc = laminaDeChuva(ch.grade, ch.quadro, origem); if (Lc && Lc.pMax > 0.02) { Lc.t = ch.t; lam.push(Lc); } }
    var evitar = []; if (tq && tq.dique) evitar.push(tq.dique); cortes.forEach(function (c) { evitar.push(c); });
    var curvas = pf.curvas ? curvasSuaves(G, { origem: origem, passo: opc.passoCurvas, mestraCada: opc.mestraCada }) : null;
    return {
      ok: true, versao: VERSAO, nivel: opc.nivel || "alta", perfil: pf, superficie: { id: s.id, nome: s.nome, papel: s.papel }, G: G, malha: malha,
      moldura: moldura(G, pf.moldura, origem), curvas: curvas, laminas: lam, foto: foto, vias: vias, evitar: evitar, aguas: lagos.map(function (l) { return { nivel: l.nivel }; }),
      plantios: normalizarPlantios(opc.plantios), local: localGeo(), ausentes: ausentes, origem: origem,
      caixa: { x0: G.x0, z0: G.z0, x1: G.x0 + (G.nx - 1) * G.dx, z1: G.z0 + (G.nz - 1) * G.dx, zmin: G.zmin, zmax: G.zmax }
    };
  }

  var InfCena = {
    VERSAO: VERSAO, PERFIL: PERFIL, ESPECIES: ESPECIES, TETO_PLANTIOS: TETO_PLANTIOS, perfil: perfil,
    amostrarGrade: amostrarGrade, cotaGrade: cotaGrade, declGrade: declGrade, malhaTerreno: malhaTerreno, moldura: moldura, curvasSuaves: curvasSuaves, chaikin: chaikin,
    normalizarPlantio: normalizarPlantio, normalizarPlantios: normalizarPlantios, isoladas: isoladas, plantar: plantar, plantarTodos: plantarTodos,
    laminaDeLago: laminaDeLago, laminaDeChuva: laminaDeChuva, malhaLamina: malhaLamina,
    dentroPoli: dentroPoli, areaPoli: areaPoli, distPoli: distPoli, mulberry32: mulberry32,
    superficieDaObra: superficieDaObra, localGeo: localGeo, viasDaObra: viasDaObra, dadosCena: dadosCena
  };
  global.InfCena = InfCena;
  if (typeof module !== "undefined" && module.exports) module.exports = InfCena;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
