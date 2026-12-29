/* OrçaPRO — hidparedes.js: A PAREDE DAS PRANCHAS DO HIDRO, com a quina fechada e o vão aberto.
 *
 * ⚠ PEDIDO DO ROGÉRIO (29/12/2026, repetido): "todas as paredes têm que se encaixar e ficar abertas, não tem que ficar passando nada para o lado; é como fazer as linhas no AutoCAD e depois
 * vir com o trim". Roteiro do defeito: com a foto do modelo por baixo, cada desenho da prancha riscava a parede por conta própria. A planta do ambiente e a da caixa d'água punham um retângulo
 * por parede e um por pilar (as linhas se cruzavam na quina e em todo T); a planta geral juntava os retângulos, mas sem levar a ponta até a face de fora da outra parede (o canto ficava com um
 * dente) e somava o pilar embutido, que sai 2 a 5 cm da parede (outro dente). No isométrico as duas paredes do fundo eram dois prismas atravessados na quina.
 * Agora há UM lugar que dá a linha da parede, para todos: a ponta vai até a face da outra (ArqDesenho.emendarParedes), a parede abre no vão (cortarParedesNosVaos), o pilar que está dentro da
 * parede some no contorno, e só sai a linha de fora da união. Na borda do recorte a parede fica ABERTA (sem o traço que a fechava).
 */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { v = +v; return isFinite(v) ? v : d; }
  function dep(nome, caminho) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(caminho); } catch (e) { return null; } } return null; }
  function ARQD() { return dep("ArqDesenho", "./arqdesenho.js"); }
  var K = {
    pilarEmbutido: 0.06,   /* m que o pilar pode sair da parede e ainda contar como embutido nela (o reboco cobre); acima disso é ressalto de verdade e o contorno mostra */
    juntaIso: 0.35,        /* m de folga entre a ponta de uma parede do fundo e a face da outra, no isométrico, para as duas fecharem a quina */
    capaIso: 0.05,         /* m de parede que sobra depois do tubo, na ponta que andou para cobri-lo */
    emendaIso: 0.05        /* m entre dois pedaços da mesma parede (vão, fase) que o isométrico lê como uma só */
  };

  function dentro(q, p) {
    var d = false;
    for (var i = 0, j = p.length - 1; i < p.length; j = i++) {
      var a = p[i], b = p[j];
      if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) d = !d;
    }
    return d;
  }
  function distSeg(q, a, b) {
    var dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, t = L2 > 0 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dz) / L2)) : 0, x = q[0] - a[0] - dx * t, z = q[1] - a[1] - dz * t;
    return Math.sqrt(x * x + z * z);
  }
  function distPol(q, p) { if (dentro(q, p)) return 0; var m = Infinity; for (var i = 0; i < p.length; i++) m = Math.min(m, distSeg(q, p[i], p[(i + 1) % p.length])); return m; }

  /* o pilar está DENTRO da parede? Cada ponto do contorno dele (e o centro) fica na parede ou a menos de K.pilarEmbutido dela. Pilar que fecha um buraco entre duas paredes não é embutido:
     sem ele a parede ficaria aberta no meio */
  function embutido(pts, paredes) {
    var P = arr(pts), L = arr(paredes); if (P.length < 3 || !L.length) return false;
    var am = [], cx = 0, cz = 0;
    P.forEach(function (a, i) { var b = P[(i + 1) % P.length]; cx += a[0] / P.length; cz += a[1] / P.length; [0, 0.25, 0.5, 0.75].forEach(function (t) { am.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }); });
    am.push([cx, cz]);
    return am.every(function (q, k) { var lim = k === am.length - 1 ? 1e-6 : K.pilarEmbutido; return L.some(function (w) { return distPol(q, w.pts) <= lim; }); });
  }

  /* os polígonos de parede prontos para a linha: { polys, cortados } em metros. `vaos` é opcional. A emenda vem ANTES do recorte: a parede cortada pela borda não tem mais ponta para emendar */
  function poligonos(paredes, pilares, vaos, rec, clip) {
    var A = ARQD(), L = arr(paredes).filter(function (w) { return w && arr(w.pts).length >= 3; }), cortados = [];
    if (A && A.emendarParedes) L = A.emendarParedes(L);
    var inteiras = L;
    if (A && A.cortarParedesNosVaos && arr(vaos).length) L = A.cortarParedesNosVaos(L, vaos, cortados);
    var pil = arr(pilares).filter(function (p) { return p && arr(p.pts).length >= 3 && !embutido(p.pts, inteiras); });
    /* o pilar que sobra ao lado de um vão não tapa a abertura: o vão já saiu da parede e o pilar é outra peça */
    var polys = [];
    L.concat(pil).forEach(function (w) { var q = rec && clip ? clip(w.pts, rec) : w.pts; if (q && q.length >= 3) polys.push(q); });
    return { polys: polys, cortados: cortados, pilaresEmbutidos: arr(pilares).length - pil.length };
  }

  /* A LINHA DE FORA da união (05/12/2026; veio do js/hidpranchas.js em 29/12): cada aresta é partida onde cruza outra parede e só o pedaço que separa dentro de fora é desenhado.
     Aresta sobre a borda do recorte não sai: a parede cortada pela ampliação fica aberta */
  function contornoUniao(polys, rec) {
    var P = arr(polys).filter(function (p) { return p && p.length >= 3; }), out = [], E = 1e-9, vistosS = {};
    var bb = P.map(function (p) { var xs = p.map(function (q) { return q[0]; }), zs = p.map(function (q) { return q[1]; }); return [Math.min.apply(null, xs), Math.min.apply(null, zs), Math.max.apply(null, xs), Math.max.apply(null, zs)]; });
    function dentro(q, p) { var d = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) { var a = p[i], b = p[j]; if ((a[1] > q[1]) !== (b[1] > q[1]) && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) d = !d; } return d; }
    function naBorda(a, b) { if (!rec) return false; var t = 1e-6; return (Math.abs(a[0] - rec.x0) < t && Math.abs(b[0] - rec.x0) < t) || (Math.abs(a[0] - rec.x1) < t && Math.abs(b[0] - rec.x1) < t) || (Math.abs(a[1] - rec.z0) < t && Math.abs(b[1] - rec.z0) < t) || (Math.abs(a[1] - rec.z1) < t && Math.abs(b[1] - rec.z1) < t); }
    P.forEach(function (p, i) {
      var viz = []; for (var j = 0; j < P.length; j++) if (j !== i && bb[j][0] <= bb[i][2] + E && bb[j][2] >= bb[i][0] - E && bb[j][1] <= bb[i][3] + E && bb[j][3] >= bb[i][1] - E) viz.push(j);
      for (var k = 0; k < p.length; k++) {
        var A = p[k], B = p[(k + 1) % p.length], dx = B[0] - A[0], dz = B[1] - A[1], ts = [0, 1];
        if (dx * dx + dz * dz < 1e-12 || naBorda(A, B)) continue;
        viz.forEach(function (j) { var q = P[j]; for (var m = 0; m < q.length; m++) { var C = q[m], D2 = q[(m + 1) % q.length], ex = D2[0] - C[0], ez = D2[1] - C[1], den = dx * ez - dz * ex; if (Math.abs(den) < 1e-12) continue; var t = ((C[0] - A[0]) * ez - (C[1] - A[1]) * ex) / den, u = ((C[0] - A[0]) * dz - (C[1] - A[1]) * dx) / den; if (t > E && t < 1 - E && u >= -E && u <= 1 + E) ts.push(t); } });
        ts.sort(function (a, b) { return a - b; });
        for (var r = 0; r + 1 < ts.length; r++) {
          if (ts[r + 1] - ts[r] < 1e-7) continue;
          var tm = (ts[r] + ts[r + 1]) / 2, M = [A[0] + dx * tm, A[1] + dz * tm], ln = Math.sqrt(dx * dx + dz * dz), eps = 1e-5, nx = -dz / ln * eps, nz = dx / ln * eps;
          var naUniao = function (q) { return dentro(q, p) || viz.some(function (j) { return dentro(q, P[j]); }); };
          if (naUniao([M[0] + nx, M[1] + nz]) === naUniao([M[0] - nx, M[1] - nz])) continue;   /* revisão 05/12: o ponto SOBRE a aresta de outra parede (face coincidente) caía "dentro" e as duas cópias sumiam */
          var a0 = [A[0] + dx * ts[r], A[1] + dz * ts[r]], b0 = [A[0] + dx * ts[r + 1], A[1] + dz * ts[r + 1]], kS = [a0, b0].map(function (q) { return Math.round(q[0] * 1e4) + "," + Math.round(q[1] * 1e4); }).sort().join("|");
          if (vistosS[kS]) continue; vistosS[kS] = 1;
          out.push([a0, b0]);
        }
      }
    });
    return out;
  }

  /* a porta e a janela em poucos riscos, para a planta baixa no piso do isométrico: a janela em dois traços no vão, a porta com a folha aberta (o mesmo lado e a mesma mão da planta de
     arquitetura, js/arqdesenho.js vaosPlanta) → [[[x, z], [x, z]]…] */
  function riscosDosVaos(vaos, paredes) {
    var por = {}, out = []; arr(paredes).forEach(function (w) { por[w.id] = w; });
    arr(vaos).forEach(function (v) {
      var w = por[v.parede]; if (!w || !(num(v.largura, 0) > 0)) return;
      var th = num(v.rotY, num(w.rotY, 0)), cs = Math.cos(th), sn = Math.sin(th), h = v.largura / 2, e = num(w.espessura, 0.15) / 2;
      function Q(a, b) { return [v.x + cs * a + sn * b, v.z - sn * a + cs * b]; }
      if (v.tipo === "janela" || /correr/i.test(String(v.famId || ""))) { out.push([Q(-h, -e / 3), Q(h, -e / 3)], [Q(-h, e / 3), Q(h, e / 3)]); return; }
      var lado = v.abreFora ? 1 : -1, sH = v.maoDireita ? 1 : -1; out.push([Q(sH * h, 0), Q(sH * h, lado * v.largura)]);
    });
    return out;
  }

  /* ------------------------------------------------------------ A QUINA DAS DUAS PAREDES DO ISOMÉTRICO
     lista = [{ pl: [[x,z]×4], y0, y1, lado: "x0"|"x1"|"z0"|"z1"|null }] → a mesma lista com os pedaços da mesma parede juntos e a quina em MEIA-ESQUADRIA: o canto de fora de uma é o canto de
     fora da outra, o de dentro também. `junta` = o lado do polígono que encosta na outra parede (não leva linha nem o creme da espessura: ali não há ponta). O polígono segue CONVEXO: o véu do
     isométrico (js/bim.js facesDaParede) separa a face da frente da de trás pelo centro dele. */
  function caixa(pl) { var xs = pl.map(function (q) { return q[0]; }), zs = pl.map(function (q) { return q[1]; }); return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs) }; }
  function retangulo(w) { var b = caixa(w.pl); return w.pl.length === 4 && w.pl.every(function (q) { return (Math.abs(q[0] - b.x0) < 2e-3 || Math.abs(q[0] - b.x1) < 2e-3) && (Math.abs(q[1] - b.z0) < 2e-3 || Math.abs(q[1] - b.z1) < 2e-3); }); }
  function copia(w, pl) { var o = {}; Object.keys(w).forEach(function (k) { o[k] = w[k]; }); o.pl = pl; return o; }
  /* ⚠ o tubo que está DENTRO de uma parede, logo depois da ponta em que o isométrico cortou a parede do fundo (o encontro com a parede do cômodo ao lado), ficava solto no ar ao lado dela
     (29/12/2026, a prumada AF-4 do Banho 2). A ponta anda até cobrir o tubo. tubos = [{ x, z, de }] em pé; naParede(x, z) = o ponto está dentro de alguma parede do modelo */
  function cobrirTubos(lista, tubos, naParede) {
    return arr(lista).map(function (w) {
      if (!w || !w.lado || !retangulo(w)) return w;
      var b = caixa(w.pl), eX = w.lado.charAt(0) === "x", a = eX ? "z0" : "x0", z = eX ? "z1" : "x1", n0 = eX ? b.x0 : b.z0, n1 = eX ? b.x1 : b.z1, mudou = false;
      arr(tubos).forEach(function (t) {
        var s = eX ? t.z : t.x, c = eX ? t.x : t.z, r = num(t.de, 0.05) / 2 + K.capaIso;
        if (c < n0 - 0.02 || c > n1 + 0.02 || !naParede(t.x, t.z)) return;
        if (s + r > b[z] && s - b[z] <= K.juntaIso) { b[z] = s + r; mudou = true; } else if (s - r < b[a] && b[a] - s <= K.juntaIso) { b[a] = s - r; mudou = true; }
      });
      return mudou ? copia(w, [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]]) : w;
    });
  }
  /* o tubo em pé corre POR FORA da parede do fundo (o condutor pluvial na fachada)? Depois da face de fora, para quem está no cômodo */
  function porFora(lista, x, z) { return arr(lista).some(function (w) { if (!w || !w.lado) return false; var b = caixa(w.pl); return w.lado === "x0" ? x < b.x0 : w.lado === "x1" ? x > b.x1 : w.lado === "z0" ? z < b.z0 : z > b.z1; }); }
  function quinaIso(lista) {
    var resto = [], por = {}, out = [];
    arr(lista).forEach(function (w) { if (w && w.lado && retangulo(w)) (por[w.lado] = por[w.lado] || []).push({ w: w, b: caixa(w.pl) }); else if (w) resto.push(w); });
    Object.keys(por).forEach(function (l) {   /* os pedaços alinhados da mesma parede viram um */
      var eX = l.charAt(0) === "x", a = eX ? "z0" : "x0", z = eX ? "z1" : "x1", n0 = eX ? "x0" : "z0", n1 = eX ? "x1" : "z1", L = por[l].sort(function (p, q) { return p.b[a] - q.b[a]; }), J = [];
      L.forEach(function (p) {
        var u = J[J.length - 1];
        if (u && p.b[a] - u.b[z] <= K.emendaIso && Math.abs(p.b[n0] - u.b[n0]) < 0.03 && Math.abs(p.b[n1] - u.b[n1]) < 0.03 && Math.abs(p.w.y0 - u.w.y0) < 0.02 && Math.abs(p.w.y1 - u.w.y1) < 0.02) { u.b[z] = Math.max(u.b[z], p.b[z]); return; }
        J.push(p);
      });
      por[l] = J;
    });
    function pol(b) { return [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]]; }
    var lx = por.x0 ? "x0" : por.x1 ? "x1" : null, lz = por.z0 ? "z0" : por.z1 ? "z1" : null, feitos = [];
    if (lx && lz) {
      /* de cada lado, o pedaço que chega mais perto da quina */
      var X = null, Z = null, baixoZ = lz === "z0", baixoX = lx === "x0";
      por[lx].forEach(function (p) { if (!X || (baixoZ ? p.b.z0 < X.b.z0 : p.b.z1 > X.b.z1)) X = p; });
      por[lz].forEach(function (p) { if (!Z || (baixoX ? p.b.x0 < Z.b.x0 : p.b.x1 > Z.b.x1)) Z = p; });
      var bx = X.b, bz = Z.b, fx = baixoX ? bx.x0 : bx.x1, dx = baixoX ? bx.x1 : bx.x0, fz = baixoZ ? bz.z0 : bz.z1, dz = baixoZ ? bz.z1 : bz.z0;   /* f = face de fora, d = face de dentro */
      var fX = baixoZ ? bx.z0 - dz : dz - bx.z1, fZ = baixoX ? bz.x0 - dx : dx - bz.x1, sobraX = baixoZ ? bx.z1 - dz : dz - bx.z0, sobraZ = baixoX ? bz.x1 - dx : dx - bz.x0;
      if (fX <= K.juntaIso && fZ <= K.juntaIso && sobraX > 0.05 && sobraZ > 0.05) {
        var cX = baixoZ ? bx.z1 : bx.z0, cZ = baixoX ? bz.x1 : bz.x0;
        var pX = copia(X.w, [[fx, fz], [dx, dz], [dx, cX], [fx, cX]]), pZ = copia(Z.w, [[fx, fz], [dx, dz], [cZ, dz], [cZ, fz]]);
        pX.junta = pZ.junta = 0; feitos = [X, Z]; out.push(pX, pZ);
      }
    }
    Object.keys(por).forEach(function (l) { por[l].forEach(function (p) { if (feitos.indexOf(p) < 0) out.push(copia(p.w, pol(p.b))); }); });
    return resto.concat(out);
  }

  var HidParedes = { VERSAO: 1, K: K, embutido: embutido, poligonos: poligonos, contornoUniao: contornoUniao, riscosDosVaos: riscosDosVaos, quinaIso: quinaIso, cobrirTubos: cobrirTubos, porFora: porFora, dentro: dentro, distPol: distPol };
  global.HidParedes = HidParedes;
  if (typeof module !== "undefined" && module.exports) module.exports = HidParedes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
