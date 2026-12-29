/* =====================================================================
 * hidpecareal.js — A PEÇA REAL EM VISTA E EM CORTE (motor PURO, ES5, sem DOM e sem three.js). 27/12/2026.
 *
 * Pedido do Rogério: "eu quero que mostre o detalhamento da peça real, não aquele trem feio". Os detalhes das pranchas
 * desenhavam retângulos no lugar da caixa, do registro e do reservatório. Aqui a peça sai da MESMA malha que o 3D usa
 * (js/biminstgeo.js, js/hidcigeo.js e as famílias), projetada na folha em linha e tom, com as linhas ocultas removidas.
 *
 *   HidPecaReal.vista(malhas, o) → { w, h, X(m), Y(m), cheios:[{cor, d}], linhas:[[x0,y0,x1,y1,classe]], cortes:[{id, d, bordas:[[x0,y0,x1,y1]], cor, hach}] }
 *       malhas = [{ id, pos:[x,y,z…], idx:[…], cor, corCorte?, hach?, casca?, aberturas?, soVista?, soCorte? }]   (metros, mundo)
 *       o = { eixo: "x"|"-x"|"z"|"-z"|"cima", corte: posição do plano no eixo do olhar (m) ou null, k: mm de papel por metro,
 *             janela: { u0, u1, v0, v1 } em metros (u = horizontal da vista, v = altura; em "cima", v = z) }
 *       As coordenadas de saída são mm de papel a partir do canto de cima, à esquerda da janela.
 *   HidPecaReal.desenhar(D, v, x, y, o)         põe a vista na folha (D = o desenhista de js/acopranchas.js)
 *   HidPecaReal.daFamilia(av, f, o)             as malhas de uma família avaliada, no lugar dela
 *   HidPecaReal.prisma(pts, y0, y1, extra)      parede, laje, terreno: contorno em planta com altura
 *
 * COMO FUNCIONA
 *   1) o que está à frente do plano de corte é recortado fora; o resto vai para um z-buffer (o pixel é uma fração de mm de papel);
 *   2) o z-buffer vira ÁREAS DE TOM (contorno vetorial, sem imagem: sai igual no PDF e no papel A1);
 *   3) as arestas vivas e a silhueta de cada peça são percorridas ponto a ponto contra o z-buffer: só o pedaço visível vira linha;
 *   4) a peça cortada pelo plano sai pela SEÇÃO da malha.
 * ⚠ CASCA (`casca` em metros): os corpos de revolução da biblioteca (tambor da caixa, corpo do reservatório) são o sólido de FORA; a parede
 *   deles, no corte, é a faixa de `casca` para dentro do contorno. Onde a peça é aberta (boca, colarinho) o chamador passa `aberturas`.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — módulo de DESENHO (mm de papel, px, proporção de tom): nenhum valor de norma e nenhuma cota de produto aqui */
  var K = {
    pxMm: 7,          /* resolução do z-buffer: pixels por mm de papel */
    pxMax: 2600,      /* lado máximo do z-buffer */
    vinco: 0.80,      /* cosseno do ângulo (~37°) a partir do qual a aresta é viva */
    folgaZ: 0.0022,   /* m: a linha encostada na própria face conta como visível */
    solda: 1e5,       /* vértices a menos de 0,01 mm são o mesmo */
    /* do escuro ao claro: abaixo de 1 a cor escurece, acima de 1 vai para o branco. Poucos tons marcavam faixas no corpo redondo; com 12 a curva sai lisa e o PDF continua leve */
    tons: [0.66, 0.72, 0.78, 0.84, 0.90, 0.95, 1.0, 1.05, 1.10, 1.16, 1.23, 1.31], tomBase: 6,
    luz: [-0.50, 0.62, 0.60], ambiente: 0.34,
    areaMin: 10,      /* px: mancha menor que isto não vira área */
    dp: 0.75,         /* px: tolerância da simplificação do contorno */
    traco: { silhueta: 0.16, vinco: 0.07, corte: 0.32 }, corTraco: "#3b4047"
  };
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var x = Number(v); return v != null && isFinite(x) ? x : d; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function hexRgb(h) { if (typeof h === "number") return [(h >> 16) & 255, (h >> 8) & 255, h & 255]; var m = /^#?([0-9a-f]{6})$/i.exec(String(h || "")); var v = m ? parseInt(m[1], 16) : 0xc8ccd1; return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
  function rgbHex(c) { return "#" + c.map(function (v) { var x = Math.max(0, Math.min(255, Math.round(v))).toString(16); return x.length < 2 ? "0" + x : x; }).join(""); }
  var MEIO = 0.34 + 0.66 * 6.5 / 12;   /* a luz que cai no tom do meio (tomBase): a cor cheia */
  function tomDe(cor, t) { var c = hexRgb(cor), f = K.tons[t]; return rgbHex(c.map(function (v) { return f <= 1 ? v * f + (1 - f) * 18 : v + (255 - v) * (f - 1) * 1.5; })); }
  function tomSuave(t, s) { return s == null ? t : K.tomBase + Math.round((t - K.tomBase) * s); }   /* o interior do reservatório leva pouca sombra: por cima dele vão a linha d'água e a boia */
  function tomDaLuz(l, nT) { nT = nT || K.tons.length; var t = Math.floor((l - 0.34) / 0.66 * nT); return t < 0 ? 0 : t >= nT ? nT - 1 : t; }   /* 0,34 = a luz ambiente */

  /* A COR DA FOTO na folha (`tinta` = { luz, papel } de js/hidacabamento.js LUZ): a mesma luz da miniatura, girada para a câmera desta vista, em 16 tons do interior da
     boca (#0e…) ao fio de luz. Sem isto a caixa saía cinza-claro chapado na folha e cinza-chumbo na foto (pedido 216) */
  var TINTA = { n: 16, y0: 14, y1: 158 }, AC = null;
  function acab() { if (AC) return AC; AC = global.HidAcabamento || null; if (!AC && typeof require === "function") { try { AC = require("./hidacabamento.js"); } catch (e) { AC = null; } } return AC; }
  function giroDaVista(B, luz) { var A = acab(), h = B.d[0] * B.d[0] + B.d[2] * B.d[2] > 0.04 ? B.d : B.v, L = A && A.LUZ[luz]; return L ? Math.atan2(h[2], h[0]) - L.az * Math.PI / 180 : 0; }
  function rampaDe(tinta) {
    var c = acab().tom(tinta.luz, tinta.papel, 0, 0, 0, 0, 0), m = (c[0] + c[1] + c[2]) / 3 || 1, R = [], i, y;
    for (i = 0; i < TINTA.n; i++) { y = TINTA.y0 + (TINTA.y1 - TINTA.y0) * (i + 0.5) / TINTA.n; R.push(rgbHex([c[0] * y / m, c[1] * y / m, c[2] * y / m])); } return R;
  }

  /* a base da vista: u para a direita, v para BAIXO (papel), d para o olho */
  var OLHAR = {
    "z": { u: [1, 0, 0], v: [0, -1, 0], d: [0, 0, 1] },       /* olhando para −z (o olho em +z): x para a direita */
    "-z": { u: [-1, 0, 0], v: [0, -1, 0], d: [0, 0, -1] },
    "x": { u: [0, 0, -1], v: [0, -1, 0], d: [1, 0, 0] },
    "-x": { u: [0, 0, 1], v: [0, -1, 0], d: [-1, 0, 0] },
    "cima": { u: [1, 0, 0], v: [0, 0, 1], d: [0, 1, 0] }
  };
  function baseDe(o) { return o.base || OLHAR[o.eixo || "z"]; }
  function dot3(a, x, y, z) { return a[0] * x + a[1] * y + a[2] * z; }

  /* ---------------------------------------------------------------- z-buffer */
  function Tela(W, H) { this.W = W; this.H = H; this.z = new Float64Array(W * H).fill(-Infinity); this.lab = new Int32Array(W * H).fill(-1); }
  /* a, b, c = [x px, y px, profundidade m, luz 0–1]; ic = índice da cor. A luz é interpolada no triângulo: a superfície curva não fica facetada */
  /* fc = [cx, cz, r²] (m): furo cilíndrico de eixo vertical; os vértices trazem x e z do mundo em [4] e [5] */
  /* ag = [y, índice da cor]: abaixo do nível y (m) a face leva a outra cor (a parede de dentro do reservatório vista através da água); o y do mundo vem em [6] */
  Tela.prototype.tri = function (a, b, c, ic, fc, ag) {
    var W = this.W, H = this.H, z = this.z, L = this.lab, sv = this.suave;
    var x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]) - 0.5)), x1 = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0]) - 0.5));
    var y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]) - 0.5)), y1 = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1]) - 0.5));
    var A = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(A) < 1e-12) return;
    for (var y = y0; y <= y1; y++) {
      var py = y + 0.5;
      for (var x = x0; x <= x1; x++) {
        var px = x + 0.5, w0 = ((b[0] - px) * (c[1] - py) - (c[0] - px) * (b[1] - py)) / A, w1 = ((c[0] - px) * (a[1] - py) - (a[0] - px) * (c[1] - py)) / A, w2 = 1 - w0 - w1;
        if (w0 < -1e-9 || w1 < -1e-9 || w2 < -1e-9) continue;
        var d = w0 * a[2] + w1 * b[2] + w2 * c[2], i = y * W + x;
        if (fc) { var fx = w0 * a[4] + w1 * b[4] + w2 * c[4] - fc[0], fz = w0 * a[5] + w1 * b[5] + w2 * c[5] - fc[1]; if (fx * fx + fz * fz < fc[2]) continue; }
        if (d > z[i]) { z[i] = d; L[i] = (ag && w0 * a[6] + w1 * b[6] + w2 * c[6] < ag[0] ? ag[1] : ic) * 16 + tomSuave(tomDaLuz(w0 * a[3] + w1 * b[3] + w2 * c[3], this.nT), sv); }
      }
    }
  };
  /* o pedaço do polígono (u, v, d) com d <= d0 */
  function recorta(p, d0) {
    if (d0 == null) return p; var out = [];
    for (var i = 0; i < p.length; i++) {
      var A = p[i], B = p[(i + 1) % p.length], da = d0 - A[2], db = d0 - B[2];
      if (da >= 0) out.push(A);
      if ((da > 0 && db < 0) || (da < 0 && db > 0)) { var t = da / (da - db); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, d0, A[3] + (B[3] - A[3]) * t, A[4] + (B[4] - A[4]) * t, A[5] + (B[5] - A[5]) * t, A[6] + (B[6] - A[6]) * t]); }
    }
    return out;
  }

  /* ---------------------------------------------------------------- contorno das manchas (grade → polígonos) */
  function dp(pts, tol) {   /* Douglas-Peucker num anel */
    var nP = pts.length; if (nP < 5) return pts;
    var a = 0, far = 0, best = -1, i; for (i = 1; i < nP; i++) { var q = Math.abs(pts[i][0] - pts[0][0]) + Math.abs(pts[i][1] - pts[0][1]); if (q > best) { best = q; far = i; } }
    var fica = {}; fica[a] = 1; fica[far] = 1;
    function rec(i0, i1) {
      var pilha = [[i0, i1]];
      while (pilha.length) {
        var s = pilha.pop(), A = pts[s[0] % nP], B = pts[s[1] % nP], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), m = -1, im = -1;
        for (var j = s[0] + 1; j < s[1]; j++) { var P = pts[j % nP], e = L > 1e-9 ? Math.abs((P[0] - A[0]) * dy - (P[1] - A[1]) * dx) / L : Math.sqrt((P[0] - A[0]) * (P[0] - A[0]) + (P[1] - A[1]) * (P[1] - A[1])); if (e > m) { m = e; im = j; } }
        if (m > tol) { fica[im % nP] = 1; pilha.push([s[0], im], [im, s[1]]); }
      }
    }
    rec(0, far); rec(far, nP);
    return pts.filter(function (p, k) { return fica[k]; });
  }
  /* bordas de cada rótulo da grade, em anéis orientados; `rot(i)` devolve o rótulo do pixel i ou −1 */
  function contornos(W, H, rot, soRot) {
    var porR = {}, x, y;
    function lado(r, ax, ay, bx, by) { if (r < 0 || (soRot && !soRot(r))) return; var m = porR[r] || (porR[r] = {}), k = ay * (W + 1) + ax; (m[k] = m[k] || []).push(by * (W + 1) + bx); }
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var i = y * W + x, r = rot(i); if (r < 0) continue;
      if (y === 0 || rot(i - W) !== r) lado(r, x, y, x + 1, y);
      if (x === W - 1 || rot(i + 1) !== r) lado(r, x + 1, y, x + 1, y + 1);
      if (y === H - 1 || rot(i + W) !== r) lado(r, x + 1, y + 1, x, y + 1);
      if (x === 0 || rot(i - 1) !== r) lado(r, x, y + 1, x, y);
    }
    var out = {};
    Object.keys(porR).forEach(function (r) {
      var m = porR[r], aneis = [], ks = Object.keys(m);
      ks.forEach(function (k0) {
        while (m[k0] && m[k0].length) {
          var ini = +k0, at = m[k0].pop(), an = [[ini % (W + 1), Math.floor(ini / (W + 1))]], ant = ini;
          while (at !== ini) {
            an.push([at % (W + 1), Math.floor(at / (W + 1))]);
            var L = m[at]; if (!L || !L.length) break;
            var esc = L.length - 1;
            if (L.length > 1) {   /* encontro em X: vira à direita, para não juntar duas manchas pela ponta */
              var dx = (at % (W + 1)) - (ant % (W + 1)), dy = Math.floor(at / (W + 1)) - Math.floor(ant / (W + 1));
              for (var q = 0; q < L.length; q++) { var ex = (L[q] % (W + 1)) - (at % (W + 1)), ey = Math.floor(L[q] / (W + 1)) - Math.floor(at / (W + 1)); if (dx * ey - dy * ex > 0) esc = q; }
            }
            ant = at; at = L.splice(esc, 1)[0];
          }
          var ar = 0; for (var j = 0; j < an.length; j++) { var A = an[j], B = an[(j + 1) % an.length]; ar += A[0] * B[1] - B[0] * A[1]; }
          if (Math.abs(ar) / 2 >= K.areaMin) aneis.push(dp(an, K.dp));
        }
      });
      out[r] = aneis;
    });
    return out;
  }
  function caminho(aneis, px) { return aneis.map(function (an) { return "M" + an.map(function (p) { return r3(p[0] / px) + " " + r3(p[1] / px); }).join("L") + "Z"; }).join(""); }

  /* ---------------------------------------------------------------- seção da malha pelo plano d = d0 */
  function secao(U, V, Dp, idx, d0) {
    var seg = [], i, j;
    for (i = 0; i < idx.length; i += 3) {
      var t = [idx[i], idx[i + 1], idx[i + 2]], pts = [];
      for (j = 0; j < 3; j++) {
        var a = t[j], b = t[(j + 1) % 3], da = Dp[a] - d0, db = Dp[b] - d0;
        if (da === 0) da = 1e-9; if (db === 0) db = 1e-9;
        if ((da < 0) !== (db < 0)) { var f = da / (da - db); pts.push([U[a] + (U[b] - U[a]) * f, V[a] + (V[b] - V[a]) * f, da < 0]); }
      }
      if (pts.length === 2) seg.push(pts[0][2] ? [pts[0], pts[1]] : [pts[1], pts[0]]);
    }
    return seg;
  }
  /* o número de voltas do contorno em volta do ponto (o interior da peça é ≠ 0) */
  function voltas(seg, x, y) { var w = 0; for (var i = 0; i < seg.length; i++) { var a = seg[i][0], b = seg[i][1]; if ((a[1] <= y) !== (b[1] <= y)) { var xx = a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]); if (xx > x) w += b[1] > a[1] ? 1 : -1; } } return w; }
  function mascaraDe(seg, W, H) {   /* varredura por linha: pixel dentro da união das cascas */
    var m = new Uint8Array(W * H), y, i;
    for (y = 0; y < H; y++) {
      var py = y + 0.5, cr = [];
      for (i = 0; i < seg.length; i++) { var a = seg[i][0], b = seg[i][1]; if ((a[1] <= py) !== (b[1] <= py)) cr.push([a[0] + (py - a[1]) / (b[1] - a[1]) * (b[0] - a[0]), b[1] > a[1] ? 1 : -1]); }
      cr.sort(function (p, q) { return p[0] - q[0]; });
      var w = 0; for (i = 0; i + 1 < cr.length; i++) { w += cr[i][1]; if (w !== 0) { var x0 = Math.max(0, Math.ceil(cr[i][0] - 0.5)), x1 = Math.min(W - 1, Math.floor(cr[i + 1][0] - 0.5)); for (var x = x0; x <= x1; x++) m[y * W + x] = 1; } }
    }
    return m;
  }
  /* distância (px) de cada pixel de dentro até o de fora mais próximo: varredura dupla com vetor (8SSED) */
  function distancia(m, W, H) {
    var G = 1e6, dx = new Float64Array(W * H), dy = new Float64Array(W * H), i, x, y;
    for (i = 0; i < m.length; i++) if (m[i]) { dx[i] = G; dy[i] = G; }
    function t(i, x, y, ox, oy) {
      var X = x + ox, Y = y + oy, ex, ey; if (X < 0 || Y < 0 || X >= W || Y >= H) { ex = 0; ey = 0; } else { ex = dx[Y * W + X]; ey = dy[Y * W + X]; }
      ex += Math.abs(ox); ey += Math.abs(oy); if (ex * ex + ey * ey < dx[i] * dx[i] + dy[i] * dy[i]) { dx[i] = ex; dy[i] = ey; }
    }
    for (y = 0; y < H; y++) { for (x = 0; x < W; x++) { i = y * W + x; if (m[i]) { t(i, x, y, -1, 0); t(i, x, y, 0, -1); t(i, x, y, -1, -1); t(i, x, y, 1, -1); } } for (x = W - 1; x >= 0; x--) { i = y * W + x; if (m[i]) t(i, x, y, 1, 0); } }
    for (y = H - 1; y >= 0; y--) { for (x = W - 1; x >= 0; x--) { i = y * W + x; if (m[i]) { t(i, x, y, 1, 0); t(i, x, y, 0, 1); t(i, x, y, 1, 1); t(i, x, y, -1, 1); } } for (x = 0; x < W; x++) { i = y * W + x; if (m[i]) t(i, x, y, -1, 0); } }
    var out = new Float32Array(W * H); for (i = 0; i < m.length; i++) out[i] = m[i] ? Math.sqrt(dx[i] * dx[i] + dy[i] * dy[i]) : 0; return out;
  }

  /* ---------------------------------------------------------------- a vista */
  function vista(malhas, o) {
    var B = baseDe(o), k = o.k, cima = B.v[1] === 0, J = o.janela, px = o.px || K.pxMm, d0 = o.corteD != null ? o.corteD : o.corte == null ? null : dOlho(B, o.corte);
    /* a janela vem em metros do mundo: u no sentido do papel; v = altura (ou z, na vista de cima) */
    var uA = J.u0, vA = cima ? J.v0 : -J.v1, wP = (J.u1 - J.u0) * k, hP = (J.v1 - J.v0) * k;
    px = Math.min(px, K.pxMax / Math.max(wP, hP));
    var W = Math.max(2, Math.ceil(wP * px)), H = Math.max(2, Math.ceil(hP * px)), s = k * px, T = new Tela(W, H);
    var Lz = (function (l) { var n = Math.sqrt(l[0] * l[0] + l[1] * l[1] + l[2] * l[2]); return [l[0] / n, l[1] / n, l[2] / n]; })(K.luz);
    var cores = [], porCor = {}, prep = [], Tv = null;   /* Tv = a tela do que é transparente: entra por cima da pronta, misturando a cor */
    arr(malhas).forEach(function (m) {
      if (!m || !m.pos || !m.idx || !m.idx.length) return;
      var nV = m.pos.length / 3, U = new Float64Array(nV), V = new Float64Array(nV), Dp = new Float64Array(nV), i;
      for (i = 0; i < nV; i++) { var x = m.pos[i * 3], y = m.pos[i * 3 + 1], z = m.pos[i * 3 + 2]; U[i] = (dot3(B.u, x, y, z) - uA) * s; V[i] = (dot3(B.v, x, y, z) - vA) * s; Dp[i] = dot3(B.d, x, y, z); }
      var tin = m.tinta && acab() && acab().coefs(m.tinta.luz, m.tinta.papel) ? m.tinta : null, giro = tin ? giroDaVista(B, tin.luz) : 0;
      var cor = tin ? "tinta:" + tin.luz + "|" + tin.papel : rgbHex(hexRgb(m.cor)), ic = porCor[cor]; if (ic == null) { ic = porCor[cor] = cores.length; cores.push(tin ? rampaDe(tin) : cor); }
      var q = { m: m, U: U, V: V, D: Dp, ic: ic, nf: [], sol: soldar(m.pos) };
      for (i = 0; i < m.idx.length; i += 3) {
        var a = m.idx[i], b = m.idx[i + 1], c = m.idx[i + 2], ux = U[b] - U[a], uy = V[b] - V[a], uz = (Dp[b] - Dp[a]) * s, wx = U[c] - U[a], wy = V[c] - V[a], wz = (Dp[c] - Dp[a]) * s;
        var nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, L = Math.sqrt(nx * nx + ny * ny + nz * nz); if (L < 1e-9) { q.nf.push(null); continue; }
        nx /= L; ny /= L; nz /= L; q.nf.push([nx, ny, nz, L]);
      }
      if (!m.soCorte) {
        var viz = {};   /* vértice soldado → faces: a luz do canto é a média das faces vizinhas dentro do vinco */
        /* o peso de cada face no canto é ÂNGULO × ÁREA: só a área puxava a luz para um dos triângulos do quadrado (cilindro com faixas tortas); só o ângulo entortava a face plana de quina arredondada */
        var Tm = VIDRO.test(m.material) ? (Tv = Tv || new Tela(W, H)) : T; Tm.suave = m.suave; Tm.nT = tin ? TINTA.n : 0; var ag = null; if (m.agua) { var ca = rgbHex(hexRgb(m.agua.cor)), ia = porCor[ca]; if (ia == null) { ia = porCor[ca] = cores.length; cores.push(ca); } ag = [m.agua.y, ia]; }
        var fc = m.furoCil ? [m.furoCil.x, m.furoCil.z, m.furoCil.r * m.furoCil.r] : null;
        for (i = 0; i < m.idx.length; i += 3) if (q.nf[i / 3]) for (var j = 0; j < 3; j++) { var sv = q.sol[m.idx[i + j]]; (viz[sv] = viz[sv] || []).push([i / 3, canto(U, V, Dp, s, m.idx[i + j], m.idx[i + (j + 1) % 3], m.idx[i + (j + 2) % 3]) * q.nf[i / 3][3]]); }
        for (i = 0; i < m.idx.length; i += 3) {
          var N0 = q.nf[i / 3]; if (!N0 || m.porCima) continue;
          var sg = N0[2] < 0 ? -1 : 1, T3 = [];
          for (j = 0; j < 3; j++) {
            var vi = m.idx[i + j], sx = 0, sy = 0, sz = 0;
            viz[q.sol[vi]].forEach(function (g) { var w = q.nf[g[0]], p = g[1]; if (w[0] * N0[0] + w[1] * N0[1] + w[2] * N0[2] >= K.vinco) { sx += w[0] * p; sy += w[1] * p; sz += w[2] * p; } });
            var ls = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1;
            var es = m.esc ? m.esc[vi] || 0 : 0, lz;
            if (tin) {   /* a normal de volta ao mundo, a cor da foto nela, e a posição dessa cor na escala de tons */
              var wx3 = sg * (sx * B.u[0] + sy * B.v[0] + sz * B.d[0]) / ls, wy3 = sg * (sx * B.u[1] + sy * B.v[1] + sz * B.d[1]) / ls, wz3 = sg * (sx * B.u[2] + sy * B.v[2] + sz * B.d[2]) / ls, ct = acab().tom(tin.luz, tin.papel, wx3, wy3, wz3, es, giro);
              lz = 0.34 + 0.66 * ((ct[0] + ct[1] + ct[2]) / 3 - TINTA.y0) / (TINTA.y1 - TINTA.y0);
            } else if (m.tomFixo) lz = MEIO;
            else { lz = K.ambiente + (1 - K.ambiente) * Math.max(0, sg * (sx * Lz[0] - sy * Lz[1] + sz * Lz[2]) / ls); if (m.contraste != null) lz = MEIO + (lz - MEIO) * m.contraste; lz *= 1 - es; }
            T3.push([U[vi], V[vi], Dp[vi], lz, m.pos[vi * 3], m.pos[vi * 3 + 2], m.pos[vi * 3 + 1]]);
          }
          var P = recorta(T3, m.inteiro ? null : d0), fr = m.frente || 0; if (fr) P.forEach(function (p) { p[2] += fr; });   /* inteiro: tubo, conexão e registro não se cortam ao meio (convenção do desenho): aparecem de corpo inteiro no corte */
          for (var f = 1; f + 1 < P.length; f++) Tm.tri(P[0], P[f], P[f + 1], ic, fc, ag);
        }
      }
      prep.push(q);
    });
    if (Tv) mistura(T, Tv, cores);
    function corDoTom(c, t) { return Array.isArray(cores[c]) ? cores[c][t] : tomDe(cores[c], t); }
    /* áreas: a cor inteira no tom do meio e, por cima, os outros tons (assim não fica fio branco entre duas manchas) */
    var cheios = [], porTom = contornos(W, H, function (i) { return T.lab[i]; }), inteira = contornos(W, H, function (i) { var l = T.lab[i]; return l < 0 ? -1 : l >> 4; });
    Object.keys(inteira).forEach(function (r) { if (inteira[r].length) cheios.push({ cor: corDoTom(+r, K.tomBase), d: caminho(inteira[r], px) }); });
    Object.keys(porTom).forEach(function (r) { var t = +r & 15; if (t === K.tomBase || !porTom[r].length) return; cheios.push({ cor: corDoTom(+r >> 4, t), d: caminho(porTom[r], px) }); });
    /* fita fina por cima da peça (a ranhura da tampa): entra em VETOR, com o contorno dela, só onde se vê */
    prep.forEach(function (q) { if (q.m.porCima !== "cheia") return; camadas(q, T, px).forEach(function (d) { cheios.push({ cor: cores[q.ic], d: d }); }); });   /* letra e risco da gravação: na cor deles, sem luz */
    prep.forEach(function (q) { if (!q.m.porCima || q.m.porCima === "cheia") return; var d = fita(q, T, px); if (d) cheios.push({ cor: Array.isArray(cores[q.ic]) ? cores[q.ic][1] : tomDe(cores[q.ic], 0), d: d }); });
    /* linhas visíveis */
    var linhas = []; prep.forEach(function (q) { if (!q.m.soCorte && !q.m.semLinha) arestas(q, T, q.m.inteiro ? null : d0, px, linhas); });
    /* seções */
    var cortes = [], porG = {}, Gs = [];
    /* `grupo`: malhas que na peça real são um corpo só (o tambor com os bocais) — a seção é a da união delas */
    if (d0 != null) prep.forEach(function (q, iq) {
      if (q.m.soVista || q.m.inteiro) return;
      var seg = secao(q.U, q.V, q.D, q.m.idx, d0); if (!seg.length) return;
      var g = q.m.grupo != null ? "g" + q.m.grupo : "m" + iq; if (!porG[g]) { porG[g] = { m: q.m, seg: [] }; Gs.push(porG[g]); }
      porG[g].seg = porG[g].seg.concat(seg);
    });
    function Xpx(u) { return (u - uA) * s; } function Ypx(v) { return (cima ? v - vA : -v - vA) * s; }
    Gs.forEach(function (g) {
      if (g.m.casca > 0 || arr(g.m.furos).length || g.m.grupo != null) cortes.push(corteCasca(g.m, g.seg, W, H, s, px, Xpx, Ypx));
      else { var c = corteCheio(g.m, g.seg, px); if (c) cortes.push(c); }
    });
    cortes.sort(function (a, b) { return (a.ordem || 0) - (b.ordem || 0); });
    /* o papel ocupado, em células de 0,5 mm com soma acumulada: o rótulo pergunta se o lugar dele está livre */
    var cel = 0.5, nx = Math.ceil(wP / cel) + 1, ny = Math.ceil(hP / cel) + 1, oc = new Int32Array((nx + 1) * (ny + 1));
    for (var yo = 0; yo < H; yo++) for (var xo = 0; xo < W; xo++) if (T.lab[yo * W + xo] >= 0) oc[(Math.floor(yo / px / cel) + 1) * (nx + 1) + Math.floor(xo / px / cel) + 1] = 1;
    cortes.forEach(function (c) { c.bordas.forEach(function (b) { var xa = Math.floor(b[0] / cel), ya = Math.floor(b[1] / cel); if (xa >= 0 && ya >= 0 && xa < nx && ya < ny) oc[(ya + 1) * (nx + 1) + xa + 1] = 1; }); });
    for (yo = 1; yo <= ny; yo++) for (xo = 1; xo <= nx; xo++) oc[yo * (nx + 1) + xo] += oc[(yo - 1) * (nx + 1) + xo] + oc[yo * (nx + 1) + xo - 1] - oc[(yo - 1) * (nx + 1) + xo - 1];
    function ocupado(x0, y0, x1, y1) {
      var a = Math.max(0, Math.min(nx, Math.floor(x0 / cel))), b = Math.max(0, Math.min(nx, Math.ceil(x1 / cel))), c = Math.max(0, Math.min(ny, Math.floor(y0 / cel))), e = Math.max(0, Math.min(ny, Math.ceil(y1 / cel))); if (b <= a || e <= c) return 0;
      return oc[e * (nx + 1) + b] - oc[c * (nx + 1) + b] - oc[e * (nx + 1) + a] + oc[c * (nx + 1) + a];
    }
    return { w: wP, h: hP, k: k, ocupado: ocupado, cheios: cheios, linhas: linhas, cortes: cortes, X: function (u) { return (u - uA) * k; }, Y: function (v) { return (cima ? v - vA : -v - vA) * k; } };
  }
  /* PEÇA TRANSPARENTE (28/12/2026): a porta fumê do quadro saía como chapa escura e escondia os disjuntores. O que está atrás dela fica na folha, com metade da cor da porta */
  var VIDRO = /policarbonato fum|vidro fosco da arandela|lente cristal/i, OPACO = 0.5;
  function mistura(T, V, cores) {
    var nova = {}, i, n = T.lab.length; function mix(a, b) { var x = hexRgb(a), y = hexRgb(b); return rgbHex(x.map(function (v, k) { return v * (1 - OPACO) + y[k] * OPACO; })); }
    for (i = 0; i < n; i++) {
      var l = T.lab[i], v = V.lab[i]; if (v < 0 || V.z[i] <= T.z[i]) continue;
      var a = l < 0 ? -1 : l >> 4, ch = a + "|" + (v >> 4), c = cores[v >> 4];
      if (nova[ch] == null) { nova[ch] = cores.length; cores.push(a < 0 ? mix("#ffffff", c) : Array.isArray(cores[a]) ? cores[a].map(function (h) { return mix(h, c); }) : mix(cores[a], c)); }
      T.lab[i] = nova[ch] * 16 + (l < 0 ? v & 15 : l & 15);
    }
  }
  function canto(U, V, D, s, a, b, c) {   /* o ângulo do triângulo no vértice a */
    var x = U[b] - U[a], y = V[b] - V[a], z = (D[b] - D[a]) * s, p = U[c] - U[a], q = V[c] - V[a], r = (D[c] - D[a]) * s, L = Math.sqrt((x * x + y * y + z * z) * (p * p + q * q + r * r));
    return L > 0 ? Math.acos(Math.max(-1, Math.min(1, (x * p + y * q + z * r) / L))) : 0;
  }
  /* o plano de corte é dado na coordenada do mundo do eixo do olhar */
  function dOlho(B, p) { return p * (B.d[0] + B.d[1] + B.d[2]); }

  function corteCheio(m, seg, px) {
    /* encadeia os segmentos em anéis para o preenchimento; a borda só onde não está dentro de outra casca da mesma peça */
    var mapa = {}, i, aneis = [];
    function ch(p) { return Math.round(p[0] * 50) + "," + Math.round(p[1] * 50); }
    seg.forEach(function (s, j) { var a = ch(s[0]); if (a === ch(s[1])) return; (mapa[a] = mapa[a] || []).push(j); });
    var usado = {};
    for (i = 0; i < seg.length; i++) {
      if (usado[i] || ch(seg[i][0]) === ch(seg[i][1])) continue;
      var an = [], at = i, ini = ch(seg[i][0]);
      while (at != null && !usado[at]) { usado[at] = 1; an.push([seg[at][0][0], seg[at][0][1]]); var fim = ch(seg[at][1]); if (fim === ini) break; var L = (mapa[fim] || []).filter(function (j) { return !usado[j]; }); at = L.length ? L[0] : null; }
      if (an.length > 2) aneis.push(an);
    }
    if (!aneis.length) return null;
    var bordas = [];
    seg.forEach(function (s) {
      var dx = s[1][0] - s[0][0], dy = s[1][1] - s[0][1], L = Math.sqrt(dx * dx + dy * dy); if (L < 0.05) return;
      var nP = Math.max(1, Math.ceil(L / 3)), nx = dy / L, ny = -dx / L, ab = null, e = 0.35;
      for (var j = 0; j <= nP; j++) {
        var ok = false; if (j < nP) { var f = (j + 0.5) / nP, x = s[0][0] + dx * f, y = s[0][1] + dy * f; ok = (voltas(seg, x + nx * e, y + ny * e) === 0) !== (voltas(seg, x - nx * e, y - ny * e) === 0); }
        if (ok && ab == null) ab = j; if (!ok && ab != null) { bordas.push([(s[0][0] + dx * ab / nP) / px, (s[0][1] + dy * ab / nP) / px, (s[0][0] + dx * j / nP) / px, (s[0][1] + dy * j / nP) / px]); ab = null; }
      }
    });
    return { id: m.id, ordem: m.ordem, cor: m.corCorte || m.cor, hach: m.hach || null, nz: true, d: caminho(aneis.map(function (a) { return dp(a, 0.05); }), px), bordas: bordas, aneis: aneis.map(function (a) { return dp(a, 0.05).map(function (p) { return [p[0] / px, p[1] / px]; }); }) };
  }
  /* a parede de um corpo oco: a faixa de `casca` para dentro do contorno de fora, com as aberturas (m) abertas */
  function corteCasca(m, seg, W, H, s, px, Xp, Yp) {
    function emPx(L) { return arr(L).map(function (q) { var x0 = Xp(q.u0), x1 = Xp(q.u1), y0 = Yp(q.v1), y1 = Yp(q.v0); return [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)]; }); }
    function porRet(L, fn) { L.forEach(function (b) { for (var y = Math.max(0, Math.round(b[1])); y < Math.min(H, Math.round(b[3])); y++) for (var x = Math.max(0, Math.round(b[0])); x < Math.min(W, Math.round(b[2])); x++) fn(y * W + x); }); }
    var mk = mascaraDe(seg, W, H), i, t = m.casca > 0 ? m.casca * s : Infinity, lab = new Int8Array(W * H).fill(-1);
    /* `furos`: material que a malha tem e a peça real não tem (a abertura do porta-tampa, o canal da calha): sai antes de tudo */
    porRet(emPx(m.furos), function (j) { mk[j] = 0; });
    var fora = new Uint8Array(mk); porRet(emPx(m.aberturas), function (j) { fora[j] = 1; });
    var ds = t < Infinity ? distancia(fora, W, H) : null;
    for (i = 0; i < mk.length; i++) if (mk[i]) lab[i] = !ds || ds[i] <= t + 0.25 ? 1 : 0;
    var ct = contornos(W, H, function (q) { return lab[q]; });
    var par = ct[1] || [], bordas = [];
    par.forEach(function (an) { for (var j = 0; j < an.length; j++) { var A = an[j], C = an[(j + 1) % an.length]; bordas.push([A[0] / px, A[1] / px, C[0] / px, C[1] / px]); } });
    return { id: m.id, ordem: m.ordem, cor: m.corCorte || m.cor, hach: m.hach || null, aneis: par.map(function (a) { return a.map(function (p) { return [p[0] / px, p[1] / px]; }); }), d: caminho(par, px), bordas: bordas, vazio: ct[0] && ct[0].length ? caminho(ct[0], px) : null, corVazio: m.corVazio || null, aneisVazio: (ct[0] || []).map(function (a) { return a.map(function (p) { return [p[0] / px, p[1] / px]; }); }) };
  }

  function fita(q, T, px) {
    var idx = q.m.idx, sol = q.sol, E = {}, prox = {}, P = {}, i, j, d = "";
    for (i = 0; i < idx.length; i += 3) {
      if (!q.nf[i / 3] || (!q.umLado && q.nf[i / 3][2] <= 0)) continue;   /* a fita tem as duas faces: uma basta (a da gravação só tem uma) */
      var a = idx[i], b = idx[i + 1], c = idx[i + 2], X = Math.floor((q.U[a] + q.U[b] + q.U[c]) / 3), Y = Math.floor((q.V[a] + q.V[b] + q.V[c]) / 3), D = (q.D[a] + q.D[b] + q.D[c]) / 3;
      if (X < 0 || Y < 0 || X >= T.W || Y >= T.H || T.z[Y * T.W + X] > D + (q.umLado ? 0.0006 : K.folgaZ)) continue;
      for (j = 0; j < 3; j++) { var va = idx[i + j], vb = idx[i + (j + 1) % 3], sa = sol[va], sb = sol[vb]; P[sa] = va; P[sb] = vb; if (E[sb + "_" + sa]) delete E[sb + "_" + sa]; else E[sa + "_" + sb] = [sa, sb]; }
    }
    Object.keys(E).forEach(function (k) { (prox[E[k][0]] = prox[E[k][0]] || []).push(E[k][1]); });
    Object.keys(prox).forEach(function (k0) {
      while (prox[k0].length) { var an = [k0], at = prox[k0].pop(); while (String(at) !== String(k0)) { an.push(at); if (!prox[at] || !prox[at].length) break; at = prox[at].pop(); } if (an.length > 2) d += "M" + an.map(function (s) { return r3(q.U[P[s]] / px) + " " + r3(q.V[P[s]] / px); }).join("L") + "Z"; }
    });
    return d;
  }
  /* os pedaços soltos da gravação em caminhos sem sobreposição: dois traços cruzados no mesmo caminho abriam um furo no cruzamento (o preenchimento é par-ímpar) */
  function camadas(q, T, px) {
    var L = [], gr = grupos(q.m.idx, q.sol);
    /* o traço que volta sobre ele mesmo (6, 8, 9, 4, A) furava do mesmo jeito dentro da letra, e o "C6" lia-se "CS": o pedaço que passa por cima entra outra vez, em outro caminho */
    gr.slice().forEach(function (g) {
      var i, j, vistos = {}; for (i = 0; i < g.length; i++) for (j = i + 1; j < g.length; j++) if (!vistos[g[j]] && !vizinhos(g[i], g[j]) && cruzam(g[i], g[j])) { vistos[g[j]] = 1; gr.push([g[j]]); }
    });
    function vizinhos(a, b) { for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) if (q.sol[q.m.idx[a * 3 + i]] === q.sol[q.m.idx[b * 3 + j]]) return true; return false; }
    function cruzam(a, b) {   /* eixos separadores dos dois triângulos, com folga: encostar não conta */
      var P = [a, b].map(function (t) { return [0, 1, 2].map(function (j) { var v = q.m.idx[t * 3 + j]; return [q.U[v], q.V[v]]; }); });
      for (var t = 0; t < 2; t++) for (var i = 0; i < 3; i++) {
        var p = P[t][i], r = P[t][(i + 1) % 3], nx = r[1] - p[1], ny = p[0] - r[0], l = Math.sqrt(nx * nx + ny * ny) || 1, m = P.map(function (T3) { var d = T3.map(function (c) { return (c[0] * nx + c[1] * ny) / l; }); return [Math.min.apply(null, d), Math.max.apply(null, d)]; });
        if (m[0][1] < m[1][0] + 0.02 || m[1][1] < m[0][0] + 0.02) return false;
      }
      return true;
    }
    gr.forEach(function (g) {
      var b = [Infinity, Infinity, -Infinity, -Infinity], idx = [], nf = [];
      g.forEach(function (t) { nf.push(q.nf[t]); for (var j = 0; j < 3; j++) { var v = q.m.idx[t * 3 + j]; idx.push(v); b[0] = Math.min(b[0], q.U[v]); b[1] = Math.min(b[1], q.V[v]); b[2] = Math.max(b[2], q.U[v]); b[3] = Math.max(b[3], q.V[v]); } });
      var c = L.filter(function (c) { return !c.b.some(function (a) { return a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]; }); })[0];
      if (!c) L.push(c = { b: [], idx: [], nf: [] }); c.b.push(b); c.idx = c.idx.concat(idx); c.nf = c.nf.concat(nf);
    });
    return L.map(function (c) { return fita({ m: { idx: c.idx }, sol: q.sol, U: q.U, V: q.V, D: q.D, nf: c.nf, umLado: true }, T, px); }).filter(Boolean);
  }
  /* os triângulos de cada parte solta da malha */
  function grupos(idx, sol) {
    var pai = [], i, por = {}, o = []; function raiz(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    for (i = 0; i < idx.length; i++) if (pai[sol[idx[i]]] == null) pai[sol[idx[i]]] = sol[idx[i]];
    for (i = 0; i < idx.length; i += 3) { var a = raiz(sol[idx[i]]); pai[raiz(sol[idx[i + 1]])] = a; pai[raiz(sol[idx[i + 2]])] = a; }
    for (i = 0; i < idx.length; i += 3) { var r = raiz(sol[idx[i]]); if (!por[r]) o.push(por[r] = []); por[r].push(i / 3); } return o;
  }
  /* A GRAVAÇÃO SAI DO CORPO (28/12/2026): na peça feita da foto a letra, a marca e a costura são fitas chatas do MESMO material de outras partes. Na folha elas levavam luz, sombra de
     contato e linha de contorno: o "OFF" branco saía cinza e a sombra das letras manchava a face. Aqui a malha é dividida: o corpo com pouca diferença de tom entre as faces (na foto de
     catálogo o lado tem 0,97 do tom da frente; a luz da folha dava 0,66), a faixa larga chapada na cor dela e o traço fino em vetor.
     m = a malha da folha; esc = a sombra que o gerador já pôs em cada vértice (na gravação ela é o tom do sulco; no corpo é a mesma do 3D, e a folha não calcula outra por cima). Quem chama: js/elepranchasdet.js malhas() */
  var FOSCO = /concreto|argamassa|tijolo|brita|madeira/i, METAL = /aço|alum[ií]nio|latão|cobre|cromado|bronze|zincado/i;
  function separaChapas(m, esc) {
    var sol = soldar(m.pos), corpo = [], chapas = {}, i, j; function copia(idx, ex) { var o = {}, k; for (k in m) o[k] = m[k]; for (k in ex) o[k] = ex[k]; o.idx = idx; if (o.escPropria) { var mp = {}; o.esc = []; idx.forEach(function (v) { if (mp[v] == null) { mp[v] = 1; o.esc.push(esc[v] || 0); } }); } return enxuga(o); }   /* na ordem em que o enxuga() renumera os vértices */
    grupos(m.idx, sol).forEach(function (g) {
      var A = {}, k, e = 0, idx = [], volta = 0, area = 0;
      g.forEach(function (t) { for (j = 0; j < 3; j++) { var a = m.idx[t * 3 + j], b = m.idx[t * 3 + (j + 1) % 3], sa = sol[a], sb = sol[b], ch = sa < sb ? sa + "_" + sb : sb + "_" + sa; if (A[ch]) A[ch] = -1; else A[ch] = [a, b]; idx.push(a); e += esc && esc[a] || 0; } });
      function d(a, b) { return [0, 1, 2].map(function (n) { return m.pos[b * 3 + n] - m.pos[a * 3 + n]; }); }
      function L3(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); }
      for (k in A) if (A[k] !== -1) volta += L3(d(A[k][0], A[k][1]));
      if (!volta || g.length >= 60) { corpo.push(idx); return; }
      for (i = 0; i < idx.length; i += 3) { var p = d(idx[i], idx[i + 1]), q = d(idx[i], idx[i + 2]); area += L3([p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]) / 2; }
      var larga = 2 * area / volta > 0.0011;   /* a largura média da fita: a letra tem até 0,9 mm (a marca do quadro); a faixa da marca e o fundo escuro do borne, milímetros */
      var tom = Math.round(Math.max(0, Math.min(0.6, e / idx.length)) * 5) / 5, c = (larga ? "L" : "f") + tom; (chapas[c] = chapas[c] || { larga: larga, tom: tom, idx: [] }).idx.push(idx);
    });
    function junta(L) { return Array.prototype.concat.apply([], L); }
    var o = corpo.length ? [copia(junta(corpo), { contraste: FOSCO.test(m.material) || METAL.test(m.material) ? null : 0.3, escPropria: !!esc })] : [];
    Object.keys(chapas).forEach(function (k) { var c = chapas[k], cor = rgbHex(hexRgb(m.cor).map(function (v) { return v * (1 - c.tom); })); o.push(copia(junta(c.idx), c.larga ? { cor: cor, tomFixo: true, semSombra: true, semLinha: true, soVista: true } : { cor: cor, porCima: "cheia", semSombra: true, semLinha: true, soVista: true })); });
    return o;
  }
  function soldar(pos) {
    var id = {}, nS = 0, N = pos.length / 3, sol = new Int32Array(N);
    for (var i = 0; i < N; i++) { var kk = Math.round(pos[i * 3] * K.solda) + "," + Math.round(pos[i * 3 + 1] * K.solda) + "," + Math.round(pos[i * 3 + 2] * K.solda); if (id[kk] == null) id[kk] = nS++; sol[i] = id[kk]; }
    return sol;
  }
  /* arestas vivas + silhueta, só o que se vê */
  function arestas(q, T, d0, px, out) {
    var U = q.U, V = q.V, D = q.D, idx = q.m.idx, sol = q.sol, E = {}, i, j;
    for (i = 0; i < idx.length; i += 3) {
      var nf = q.nf[i / 3]; if (!nf) continue;
      for (j = 0; j < 3; j++) { var a = idx[i + j], b = idx[i + (j + 1) % 3], sa = sol[a], sb = sol[b]; if (sa === sb) continue; var ch = sa < sb ? sa + "_" + sb : sb + "_" + sa; if (!E[ch]) E[ch] = { a: a, b: b, f: [] }; E[ch].f.push(nf); }
    }
    var W = T.W, H = T.H, z = T.z, eps = K.folgaZ + (q.m.frente || 0), seg = [];
    Object.keys(E).forEach(function (ch) {
      var e = E[ch], cl = null, f = e.f;
      if (f.length !== 2) cl = "vinco";
      else {
        var s0 = f[0][2], s1 = f[1][2], co = f[0][0] * f[1][0] + f[0][1] * f[1][1] + f[0][2] * f[1][2];
        if ((s0 > 1e-4 && s1 < 1e-4) || (s1 > 1e-4 && s0 < 1e-4)) cl = "silhueta"; else if (co < K.vinco && (s0 > 1e-4 || s1 > 1e-4)) cl = "vinco";
      }
      if (!cl) return;
      var A = [U[e.a], V[e.a], D[e.a]], C = [U[e.b], V[e.b], D[e.b]], FC = q.m.furoCil, ps = q.m.pos;
      if (FC && [e.a, e.b].every(function (v) { var ax = ps[v * 3] - FC.x, az = ps[v * 3 + 2] - FC.z; return ax * ax + az * az < FC.r * FC.r; })) return;
      if (d0 != null) { if (A[2] > d0 && C[2] > d0) return; if (A[2] > d0 || C[2] > d0) { var t = (d0 - A[2]) / (C[2] - A[2]), M = [A[0] + (C[0] - A[0]) * t, A[1] + (C[1] - A[1]) * t, d0]; if (A[2] > d0) A = M; else C = M; } }
      var dx = C[0] - A[0], dy = C[1] - A[1], L = Math.sqrt(dx * dx + dy * dy); if (L < 0.35) return;
      var nP = Math.max(1, Math.ceil(L)), ini = null;
      for (var j2 = 0; j2 <= nP; j2++) {
        var ve = false;
        if (j2 < nP) {
          var g = (j2 + 0.5) / nP, X = Math.floor(A[0] + dx * g), Y = Math.floor(A[1] + dy * g), dd = A[2] + (C[2] - A[2]) * g + eps;
          if (X >= 0 && Y >= 0 && X < W && Y < H) { var ii = Y * W + X; ve = z[ii] <= dd || (X > 0 && z[ii - 1] <= dd) || (X < W - 1 && z[ii + 1] <= dd) || (Y > 0 && z[ii - W] <= dd) || (Y < H - 1 && z[ii + W] <= dd); }
        }
        if (ve && ini == null) ini = j2;
        if (!ve && ini != null) { if (j2 - ini > 1 || nP < 3) seg.push([A[0] + dx * ini / nP, A[1] + dy * ini / nP, A[0] + dx * j2 / nP, A[1] + dy * j2 / nP, cl]); ini = null; }
      }
    });
    /* duas arestas no mesmo lugar do papel (a de trás escondida pela folga, a face dupla) valem uma */
    var visto = {};
    seg.forEach(function (g) { var a = Math.round(g[0]) + "," + Math.round(g[1]), b = Math.round(g[2]) + "," + Math.round(g[3]), c = a < b ? a + "|" + b : b + "|" + a; if (visto[c] != null) { if (g[4] === "silhueta") out[visto[c]][4] = "silhueta"; return; } visto[c] = out.length; out.push([g[0] / px, g[1] / px, g[2] / px, g[3] / px, g[4]]); });
  }

  /* ---------------------------------------------------------------- na folha */
  function n3(v) { return String(Math.round(v * 1000) / 1000); }
  /* desloca um caminho "M x y L x y …Z" (é o único formato que este módulo escreve) */
  function desloca(d, ox, oy) { var i = 0; return d.replace(/-?\d+(?:\.\d+)?/g, function (t) { return n3(+t + (i++ % 2 ? oy : ox)); }); }
  function desenhar(D, v, x, y, o) {
    o = o || {}; var cam = o.camada || "HID-SIMBOLO", cor = o.corTraco || K.corTraco, porT = {}, esc = o.pena || 1;
    if (!o.semTom) v.cheios.forEach(function (c) { D.add('<path d="' + desloca(c.d, x, y) + '" fill="' + c.cor + '" fill-rule="evenodd" stroke="none"/>'); });
    v.linhas.forEach(function (l) { (porT[l[4]] = porT[l[4]] || []).push(l); });
    Object.keys(porT).forEach(function (t) { porT[t].forEach(function (l) { D.add('<line x1="' + n3(x + l[0]) + '" y1="' + n3(y + l[1]) + '" x2="' + n3(x + l[2]) + '" y2="' + n3(y + l[3]) + '" stroke="' + cor + '" stroke-width="' + n3(K.traco[t] * esc) + '" stroke-linecap="round" data-cam="' + cam + '"/>'); }); });
    v.cortes.forEach(function (c) { if (c.vazio && c.corVazio) D.add('<path d="' + desloca(c.vazio, x, y) + '" fill="' + c.corVazio + '" fill-rule="evenodd" stroke="none"/>'); });
    if (typeof o.meio === "function") o.meio();   /* o que fica dentro do vazio (água, boia): por cima do fundo e por baixo da parede cortada */
    v.cortes.forEach(function (c) { corteNaFolha(D, c, x, y, cam, o); });
    D.traco([[x, y], [x + v.w, y], [x + v.w, y + v.h], [x, y + v.h]], true);
  }
  function corteNaFolha(D, c, x, y, cam, o) {
    D.add('<path d="' + desloca(c.d, x, y) + '" fill="' + (typeof c.cor === "number" ? rgbHex(hexRgb(c.cor)) : c.cor) + '"' + (c.nz ? "" : ' fill-rule="evenodd"') + ' stroke="none"/>');
    if (c.hach && typeof o.hachura === "function") arr(c.aneis).forEach(function (a) { o.hachura(a.map(function (p) { return [p[0] + x, p[1] + y]; }), c.hach); });
    c.bordas.forEach(function (l) { D.add('<line x1="' + n3(x + l[0]) + '" y1="' + n3(y + l[1]) + '" x2="' + n3(x + l[2]) + '" y2="' + n3(y + l[3]) + '" stroke="#15181c" stroke-width="' + n3((o.penaCorte || K.traco.corte)) + '" stroke-linecap="round" data-cam="' + cam + '"/>'); });
  }

  /* ---------------------------------------------------------------- malhas */
  function daFamilia(av, f, o) {
    o = o || {}; var th = num(f.rotY, num(f.inst && f.inst.rotY, 0)), c = Math.cos(th), s = Math.sin(th), out = [];
    arr(av && av.solidos).forEach(function (q) {
      if (!q.v || !q.f) return; var pos = new Array(q.v.length), i, ox = num(q.x, 0), oy = num(q.y, 0), oz = num(q.z, 0);
      for (i = 0; i < q.v.length; i += 3) { var x = q.v[i] + ox, y = q.v[i + 1] + oy, z = q.v[i + 2] + oz; pos[i] = num(f.x, 0) + x * c + z * s; pos[i + 1] = num(f.y, 0) + y; pos[i + 2] = num(f.z, 0) - x * s + z * c; }
      var m = { id: q.id || q.nome, partes: q.partes, material: q.material, pos: pos, idx: q.f, cor: (o.cores && o.cores[q.material]) || q.cor || "#dfe3e7" };
      out.push(m);
    });
    return out;
  }
  function prisma(pts, y0, y1, extra) {
    var P = pts.slice(), a = 0, i, nP, pos = [], idx = []; for (i = 0; i < P.length; i++) { var A = P[i], C = P[(i + 1) % P.length]; a += A[0] * C[1] - C[0] * A[1]; } if (a < 0) P.reverse(); nP = P.length;
    P.forEach(function (p) { pos.push(p[0], y0, p[1]); }); P.forEach(function (p) { pos.push(p[0], y1, p[1]); });
    for (i = 1; i + 1 < nP; i++) idx.push(0, i, i + 1, nP, nP + i + 1, nP + i);
    for (i = 0; i < nP; i++) { var j = (i + 1) % nP; idx.push(i, nP + j, j, i, nP + i, nP + j); }
    var m = { pos: pos, idx: idx, cor: "#e6e6e6" }; for (var k in extra || {}) m[k] = extra[k]; return m;
  }
  /* as partes soltas de uma malha (peças que só se encostam), da maior para a menor */
  function componentes(m) {
    var sol = soldar(m.pos), pai = [], i; function raiz(a) { while (pai[a] !== a) { pai[a] = pai[pai[a]]; a = pai[a]; } return a; }
    for (i = 0; i < sol.length; i++) if (pai[sol[i]] == null) pai[sol[i]] = sol[i];
    for (i = 0; i < m.idx.length; i += 3) { var a = raiz(sol[m.idx[i]]); pai[raiz(sol[m.idx[i + 1]])] = a; pai[raiz(sol[m.idx[i + 2]])] = a; }
    var por = {}, L = []; for (i = 0; i < m.idx.length; i += 3) { var r = raiz(sol[m.idx[i]]); if (!por[r]) L.push(por[r] = []); por[r].push(m.idx[i], m.idx[i + 1], m.idx[i + 2]); }
    return L.sort(function (p, q) { return q.length - p.length; }).map(function (idx) { var o = {}; for (var k in m) o[k] = m[k]; o.idx = idx; return enxuga(o); });
  }
  function enxuga(m) { var mp = {}, pos = [], idx = m.idx.map(function (v) { if (mp[v] == null) { mp[v] = pos.length / 3; pos.push(m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]); } return mp[v]; }); m.pos = pos; m.idx = idx; return m; }
  function move(m, dx, dy, dz) { var o = {}; for (var k in m) o[k] = m[k]; o.pos = m.pos.slice(); for (var i = 0; i < o.pos.length; i += 3) { o.pos[i] += dx; o.pos[i + 1] += dy; o.pos[i + 2] += dz; } return o; }
  /* a SOMBRA DE CONTATO do conjunto desenhado (js/hidpecafoto.js oclusao), uma por vértice em m.esc. d0 (com a base) = plano de corte: o que está à frente dele não faz sombra —
     a peça aberta recebe a luz de quem olha, senão o interior do corte sairia preto */
  function sombrear(malhas, base, d0) {
    var PF = global.HidPecaFoto || null; if (!PF && typeof require === "function") { try { PF = require("./hidpecafoto.js"); } catch (e) { PF = null; } } if (!PF || !PF.oclusao) return malhas;
    var Ls = arr(malhas).filter(function (m) { return m && m.pos && m.idx && m.idx.length && !m.soCorte; }), ps = Ls.map(function (m) {
      var f = m.idx, i, D; if (d0 != null && base && !m.inteiro) { D = base.d; f = []; for (i = 0; i < m.idx.length; i += 3) if ([0, 1, 2].some(function (j) { var v = m.idx[i + j] * 3; return dot3(D, m.pos[v], m.pos[v + 1], m.pos[v + 2]) <= d0 + 1e-6; })) f.push(m.idx[i], m.idx[i + 1], m.idx[i + 2]); }
      return { v: m.pos, f: f, tapa: m.semSombra !== true, recebe: m.semSombra !== true && m.recebe !== false && !m.escPropria };
    });
    PF.oclusao(ps, { raios: 48 }).forEach(function (e, i) { if (!Ls[i].escPropria) Ls[i].esc = alisa(Ls[i], d0 != null ? e.map(function (v) { return Math.min(0.55, v * 0.75); }) : e); }); return malhas;   /* o corte está aberto para quem olha: sombra mais leve */
  }
  /* a sombra é uma amostra por vértice (48 raios): a média com os vizinhos tira o grão, que na folha vira mancha de borda dura */
  function alisa(m, e) {
    var sol = soldar(m.pos), n = 0, i, j, v, S, C; for (i = 0; i < sol.length; i++) n = Math.max(n, sol[i] + 1); v = new Float64Array(n); C = new Float64Array(n);
    for (i = 0; i < sol.length; i++) { v[sol[i]] += e[i] || 0; C[sol[i]]++; } for (i = 0; i < n; i++) v[i] /= C[i] || 1;
    for (var p = 0; p < 2; p++) { S = new Float64Array(n); C = new Float64Array(n); for (i = 0; i < m.idx.length; i += 3) for (j = 0; j < 3; j++) { var a = sol[m.idx[i + j]], b = sol[m.idx[i + (j + 1) % 3]]; S[a] += v[b]; S[b] += v[a]; C[a]++; C[b]++; } for (i = 0; i < n; i++) if (C[i]) v[i] = v[i] * 0.4 + S[i] / C[i] * 0.6; }
    return Array.prototype.map.call(sol, function (s) { return v[s]; });
  }
  /* a malha aumentada `f` vezes em volta do centro dela (o fundo escuro da boca, para não sobrar fio branco na borda do furo) */
  function abre(m, f) {
    var c = caixaDe([m]), o = {}, k; for (k in m) o[k] = m[k]; var x = (c.x0 + c.x1) / 2, y = (c.y0 + c.y1) / 2, z = (c.z0 + c.z1) / 2;
    o.pos = m.pos.map(function (v, i) { var q = i % 3 === 0 ? x : i % 3 === 1 ? y : z; return q + (v - q) * f; }); return o;
  }
  /* a base de uma axonométrica: gira `az` em volta da vertical e olha de `el` acima do horizonte (rad) */
  function axono(az, el) { var ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el); return { u: [ca, 0, -sa], v: [sa * se, -ce, ca * se], d: [sa * ce, se, ca * ce] }; }
  /* a janela (m) que contém as malhas na vista `o`, com a folga `f` */
  function janelaDe(malhas, o, f) {
    var B = baseDe(o), cima = B.v[1] === 0, J = { u0: Infinity, u1: -Infinity, v0: Infinity, v1: -Infinity }; f = f || 0;
    arr(malhas).forEach(function (m) { for (var i = 0; i < m.pos.length; i += 3) { var u = dot3(B.u, m.pos[i], m.pos[i + 1], m.pos[i + 2]), v = dot3(B.v, m.pos[i], m.pos[i + 1], m.pos[i + 2]); if (!cima) v = -v; if (u < J.u0) J.u0 = u; if (u > J.u1) J.u1 = u; if (v < J.v0) J.v0 = v; if (v > J.v1) J.v1 = v; } });
    J.u0 -= f; J.u1 += f; J.v0 -= f; J.v1 += f; return J;
  }
  function caixaDe(malhas) {
    var b = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
    arr(malhas).forEach(function (m) { for (var i = 0; i < m.pos.length; i += 3) { b.x0 = Math.min(b.x0, m.pos[i]); b.x1 = Math.max(b.x1, m.pos[i]); b.y0 = Math.min(b.y0, m.pos[i + 1]); b.y1 = Math.max(b.y1, m.pos[i + 1]); b.z0 = Math.min(b.z0, m.pos[i + 2]); b.z1 = Math.max(b.z1, m.pos[i + 2]); } });
    return b;
  }

  var HidPecaReal = { VERSAO: 1, K: K, vista: vista, desenhar: desenhar, daFamilia: daFamilia, prisma: prisma, caixaDe: caixaDe, componentes: componentes, separaChapas: separaChapas, move: move, abre: abre, sombrear: sombrear, axono: axono, janelaDe: janelaDe, projeta: function (o, p) { var B = baseDe(o), v = dot3(B.v, p[0], p[1], p[2]); return [dot3(B.u, p[0], p[1], p[2]), B.v[1] === 0 ? v : -v]; }, tomDe: tomDe };
  global.HidPecaReal = HidPecaReal;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPecaReal;
  /* hid:geometria-fim */
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
