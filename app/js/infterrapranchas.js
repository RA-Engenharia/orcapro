/* =====================================================================
 * infterrapranchas.js — PRANCHAS DA TERRAPLENAGEM (NativBIM Infra, etapa 2).
 * Motor PURO (ES5, Node-testável). Mesmo caminho das outras pranchas da casa:
 * o desenho do js/acopranchas.js (penas, letra, cotas, RomanS), o carimbo RA
 * do js/prancha.js INTOCADO, e a saída em SVG por folha (o PDF vetorial é do
 * js/svgpdf.js).
 *
 *   InfTerraPranchas.gerar(d, opcoes) → { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas }], avisos }
 *
 *   d.nome / d.est   a plataforma do estado (BimEdit.aplicar().terreno.plataformas[i])
 *   d.rt             o resultado do talude (BimTerreno.taludeDe), com a malha (_m)
 *   d.S              a superfície do terreno (BimTerreno.superficieDe)
 *   d.secoes         InfTerraplenagem.secoes(...)        d.linear  InfTerraBruckner.linear(...)
 *   opcoes           obra, proprietario, local, codigo, revisao, data, responsavel, registro, empresa, logo, passoCurvas
 *
 * FOLHAS (A1 paisagem):
 *   01 PLANTA DE TERRAPLENAGEM — terreno existente em curvas TRACEJADAS finas, projeto em curvas CONTÍNUAS, crista (contorno) e pé do
 *      talude com PENTE (traço longo e curto alternados), cota da plataforma, cotas do terreno e do projeto e a COTA VERMELHA (em
 *      vermelho: + aterro, - corte) em cada canto, as seções locadas.
 *   02.. SEÇÕES EM SÉRIE — grade de 3 colunas, escala horizontal e vertical EXAGERADA declaradas em cada quadro, terreno × projeto,
 *      áreas de corte e de aterro da seção e a cota vermelha no eixo.
 *   NN QUADROS — quadro de volumes, quadro de Brückner (trechos, momento, DMT) e o diagrama de Brückner.
 * Nenhum texto nasce sobre outro: o desenho procura o lugar livre (DP.textoLivre) e o teste confere as caixas.
 * Teste: node tools/test-infterrapranchas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function A() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return fin(Number(v)) && v != null ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", COR_CORTE = "#ead9c6", COR_ATERRO = "#cfe5cb";
  var ESCALAS_PLANTA = [25, 50, 75, 100, 125, 150, 200, 250, 500, 1000, 2000, 5000], ESCALAS_H = [20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 500, 1000, 2000], ESCALAS_V = [5, 10, 15, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500];

  /* recorta a polilinha pela caixa [x0, z0, x1, z1] → lista de polilinhas */
  function recortar(pts, bb) {
    var out = [], atual = [];
    function dentro(p) { return p[0] >= bb[0] && p[0] <= bb[2] && p[1] >= bb[1] && p[1] <= bb[3]; }
    function inter(a, b) {   /* o ponto onde o segmento a-b cruza a borda da caixa (o primeiro, a partir de a) */
      var t0 = 0, t1 = 1, dx = b[0] - a[0], dz = b[1] - a[1], P = [-dx, dx, -dz, dz], Q = [a[0] - bb[0], bb[2] - a[0], a[1] - bb[1], bb[3] - a[1]];
      for (var i = 0; i < 4; i++) {
        if (P[i] === 0) { if (Q[i] < 0) return null; continue; }
        var t = Q[i] / P[i];
        if (P[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
      }
      return [[a[0] + t0 * dx, a[1] + t0 * dz], [a[0] + t1 * dx, a[1] + t1 * dz]];
    }
    for (var i = 0; i + 1 < pts.length; i++) {
      var s = inter(pts[i], pts[i + 1]);
      if (!s) { if (atual.length > 1) out.push(atual); atual = []; continue; }
      if (!atual.length) atual.push(s[0]); else if (Math.abs(atual[atual.length - 1][0] - s[0][0]) > 1e-9 || Math.abs(atual[atual.length - 1][1] - s[0][1]) > 1e-9) { if (atual.length > 1) out.push(atual); atual = [s[0]]; }
      atual.push(s[1]);
      if (!dentro(pts[i + 1])) { if (atual.length > 1) out.push(atual); atual = []; }
    }
    if (atual.length > 1) out.push(atual);
    return out;
  }

  /* a superfície FINAL como uma "superfície" para o BimTerreno.curvas: terreno intacto + peças recortadas + plataforma + talude (só o que toca a caixa) */
  function superficieComoMalha(S, sf, bb) {
    var P = [], T = [], zmin = Infinity, zmax = -Infinity, rem = {};
    arr(sf.removidos).forEach(function (k) { rem[k] = 1; });
    function tri(a, b, c) {   /* [x, z, y] */
      if (Math.max(a[0], b[0], c[0]) < bb[0] || Math.min(a[0], b[0], c[0]) > bb[2] || Math.max(a[1], b[1], c[1]) < bb[1] || Math.min(a[1], b[1], c[1]) > bb[3]) return;
      var i = P.length; P.push(a, b, c); T.push([i, i + 1, i + 2]);
      [a, b, c].forEach(function (p) { if (p[2] < zmin) zmin = p[2]; if (p[2] > zmax) zmax = p[2]; });
    }
    S.T.forEach(function (t, k) { if (!rem[k]) tri([S.P[t[0]][0], S.P[t[0]][1], S.P[t[0]][2]], [S.P[t[1]][0], S.P[t[1]][1], S.P[t[1]][2]], [S.P[t[2]][0], S.P[t[2]][1], S.P[t[2]][2]]); });
    function flat(t) { tri([t[0], t[2], t[1]], [t[3], t[5], t[4]], [t[6], t[8], t[7]]); }
    arr(sf.terreno).forEach(flat); arr(sf.plataforma).forEach(flat); arr(sf.talude).forEach(function (x) { flat(x.tri); });
    return { ok: P.length > 0, P: P, T: T, zmin: zmin, zmax: zmax };
  }

  /* ----------------------------------------------------------------- PLANTA */
  function folhaPlanta(c) {
    var D = c.D, E = c.E, geo = c.geo, d = c.d, B = BT(), rt = d.rt, m = rt._m, area = geo.area, T = E.T;
    var P0 = m.P, pe = arr(rt.pe), bx = [Infinity, Infinity, -Infinity, -Infinity];
    P0.concat(pe).forEach(function (q) { if (q[0] < bx[0]) bx[0] = q[0]; if (q[1] < bx[1]) bx[1] = q[1]; if (q[0] > bx[2]) bx[2] = q[0]; if (q[1] > bx[3]) bx[3] = q[1]; });
    var mg = Math.max(8, Math.max(bx[2] - bx[0], bx[3] - bx[1]) * 0.12), bb = [bx[0] - mg, bx[1] - mg, bx[2] + mg, bx[3] + mg];
    var aw = area.w - 24, ah = area.h - 34 - 36, esc0 = ESCALAS_PLANTA[ESCALAS_PLANTA.length - 1];
    for (var i = 0; i < ESCALAS_PLANTA.length; i++) { var Ei = ESCALAS_PLANTA[i]; if ((bb[2] - bb[0]) * 1000 / Ei <= aw && (bb[3] - bb[1]) * 1000 / Ei <= ah) { esc0 = Ei; break; } }
    var k = 1000 / esc0, ox = area.x + 12 + (aw - (bb[2] - bb[0]) * k) / 2, oy = area.y + 26 + (ah - (bb[3] - bb[1]) * k) / 2;
    function X(x) { return ox + (x - bb[0]) * k; } function Y(z) { return oy + (z - bb[1]) * k; }
    function pl(pts) { return pts.map(function (p) { return [X(p[0]), Y(p[1])]; }); }
    var passo = c.opcoes.passoCurvas > 0 ? c.opcoes.passoCurvas : 0.5, S = d.S, sf = c.sf;
    D.ret(X(bb[0]), Y(bb[1]), (bb[2] - bb[0]) * k, (bb[3] - bb[1]) * k, "MET-MOLDURA");
    /* terreno existente: curvas tracejadas finas; projeto: curvas contínuas */
    var existentes = B.curvas(S, passo), proj = c.mesh ? B.curvas(c.mesh, passo) : [];
    existentes.forEach(function (cv) { recortar(cv.pts, bb).forEach(function (seg) { D.poli(pl(seg), "MET-OCULTA", false); }); });
    proj.forEach(function (cv) { recortar(cv.pts, bb).forEach(function (seg) { D.poli(pl(seg), "MET-SECUNDARIO", false); }); });
    /* crista, pé e pente */
    D.poli(pl(P0), "MET-PRINCIPAL", true);
    if (pe.length > 2) D.poli(pl(pe), "MET-PERFIL", true);
    var rays = arr(m.feitos);
    rays.forEach(function (f, i) {
      var q = f.pts; if (!q || q.length < 2 || f.tf < 1e-6) return;
      var a = q[0], b = q[q.length - 1], longo = i % 2 === 0, fx = longo ? 1 : 0.5;
      D.linha(X(a[0]), Y(a[1]), X(a[0] + (b[0] - a[0]) * fx), Y(a[1] + (b[1] - a[1]) * fx), "MET-FINA");
    });
    /* seções locadas */
    var sc = d.secoes && d.secoes.ok ? d.secoes : null;
    if (sc) {
      var ux = sc.eixo.ux, uz = sc.eixo.uz, wx = -uz, wz = ux;
      sc.secoes.forEach(function (s, i) {
        if (s.offPeE == null || s.ox == null) return;
        var ax = s.ox + wx * s.offPeE, az = s.oz + wz * s.offPeE, bxx = s.ox + wx * s.offPeD, bzz = s.oz + wz * s.offPeD;
        D.linha(X(ax), Y(az), X(bxx), Y(bzz), "MET-EIXO");
      });
      sc.secoes.forEach(function (s, i) {
        if (s.offPeE == null || s.ox == null) return;
        var px = X(s.ox + wx * s.offPeD), pz = Y(s.oz + wz * s.offPeD);
        D.textoLivre([px + wx * 5, pz + wz * 5], "S" + (i + 1), T.eixo, [px - 9, pz - 9, px + 9, pz + 9], { passo: 0.8 });
      });
    }
    /* nome e cota da plataforma, no centro */
    var cx = 0, cz = 0; P0.forEach(function (q) { cx += q[0]; cz += q[1]; }); cx /= P0.length; cz /= P0.length;
    D.textoLivre([X(cx), Y(cz)], txt(d.nome || d.est.id).toUpperCase() + " — COTA " + fm(m.h, 3), T.quadro, [X(cx) - 40, Y(cz) - 8, X(cx) + 40, Y(cz) + 8], { passo: 0.8 });
    D.textoLivre([X(cx), Y(cz) + T.quadro * 1.4], "ÁREA " + fm(d.est.areaProjetada, 2) + " m²  ·  CORTE " + fm(d.est.corte, 1) + " m³  ·  ATERRO " + fm(d.est.aterro, 1) + " m³", T.cota, [X(cx) - 60, Y(cz) + 2, X(cx) + 60, Y(cz) + 20], { passo: 0.8 });
    /* cotas dos cantos: terreno, projeto e a cota vermelha */
    var h = m.h, rotCantos = [];
    P0.forEach(function (q, i) {
      var yt = B.cota(S, q[0], q[1]), ex = X(q[0]), ez = Y(q[1]);
      if (yt == null) return;
      var vm = h - yt, sinal = vm > 1e-9 ? "+" : (vm < -1e-9 ? "-" : ""), vmTxt = "CV " + sinal + fm(Math.abs(vm), 2);
      /* para fora do contorno: a bissetriz do canto */
      var p0 = P0[(i - 1 + P0.length) % P0.length], p1 = P0[(i + 1) % P0.length], ax = q[0] - p0[0], az = q[1] - p0[1], bxx = q[0] - p1[0], bzz = q[1] - p1[1];
      var la = Math.sqrt(ax * ax + az * az) || 1, lb = Math.sqrt(bxx * bxx + bzz * bzz) || 1, dx = ax / la + bxx / lb, dz = az / la + bzz / lb, ld = Math.sqrt(dx * dx + dz * dz);
      if (ld < 1e-6) { dx = az / la; dz = -ax / la; ld = 1; }
      dx /= ld; dz /= ld;
      var pref = [ex + dx * 14, ez + dz * 14];
      var b1 = D.textoLivre(pref, "T " + fm(yt, 2) + "  P " + fm(h, 2), T.cota, [pref[0] - 45, pref[1] - 30, pref[0] + 45, pref[1] + 30], { passo: 0.8 });
      D.textoLivre([(b1[0] + b1[2]) / 2, b1[3] + T.cota * 0.7], vmTxt, T.cota, [b1[0] - 8, b1[3], b1[2] + 8, b1[3] + 14], { passo: 0.8, cor: VERMELHO });
      D.linha(ex, ez, ex + dx * 6, ez + dz * 6, "MET-FINA");
    });
    /* rótulos das mestras (uma por curva, no maior trecho) */
    function rotulos(lista, dash) {
      lista.forEach(function (cv) {
        if (!cv.mestra) return;
        var melhor = null, bl = 0; recortar(cv.pts, bb).forEach(function (sg) { var L = 0; for (var q = 1; q < sg.length; q++) L += Math.hypot(sg[q][0] - sg[q - 1][0], sg[q][1] - sg[q - 1][1]); if (L > bl) { bl = L; melhor = sg; } });
        if (!melhor || bl * k < 25) return;
        var mid = melhor[Math.floor(melhor.length / 2)], px = X(mid[0]), pz = Y(mid[1]);
        var tw = A().largTexto(fm(cv.y, 1), T.nota), lugar = D.procura([px, pz], tw, T.nota * 0.94, [px - 30, pz - 30, px + 30, pz + 30], { passo: 0.8 });
        if (lugar) D.texto(lugar[0], lugar[1], fm(cv.y, 1), T.nota, { al: "C", meio: true });   /* sem lugar livre, a mestra fica sem rótulo (nunca sobre outro texto) */
      });
    }
    rotulos(existentes); rotulos(proj);
    /* título, escala, norte e legenda */
    D.texto(area.x + 12, area.y + 12, "PLANTA DE TERRAPLENAGEM — PLATAFORMA " + txt(d.nome || d.est.id), T.titulo, { peso: 0.3 });
    D.texto(area.x + 12, area.y + 12 + T.escala * 1.5, "ESCALA 1:" + esc0 + "   ·   CURVAS A CADA " + fm(passo, 2) + " m   ·   COTAS EM METROS", T.escala);
    var lx = area.x + 12, ly = area.y + area.h - 30, w1 = 0;
    var leg = [["MET-OCULTA", "TERRENO EXISTENTE (CURVAS TRACEJADAS)"], ["MET-SECUNDARIO", "PROJETO (CURVAS CONTÍNUAS)"], ["MET-PRINCIPAL", "CRISTA (CONTORNO DA PLATAFORMA)"], ["MET-PERFIL", "PÉ DO TALUDE (PENTE: TRAÇO LONGO E CURTO)"], ["MET-EIXO", "SEÇÃO S1, S2... (PRANCHAS SEGUINTES)"]];
    leg.forEach(function (q) { w1 = Math.max(w1, A().largTexto(q[1], T.nota)); });
    var colW = w1 + 24;
    leg.forEach(function (q, ii) {
      var cx0 = lx + Math.floor(ii / 2) * colW, cy0 = ly + (ii % 2) * 6;
      D.linha(cx0, cy0, cx0 + 14, cy0, q[0]); D.texto(cx0 + 17, cy0, q[1], T.nota, { meio: true });
    });
    D.texto(lx + 2 * colW, ly + 6, "CV = COTA VERMELHA = PROJETO - TERRENO (+ ATERRO, - CORTE)", T.nota, { meio: true, cor: VERMELHO });
    var nx = area.x + area.w - 22, ny = area.y + 34;
    D.linha(nx, ny + 14, nx, ny, "MET-PRINCIPAL"); D.cheio([[nx, ny - 2], [nx - 2.2, ny + 4], [nx + 2.2, ny + 4]], "#000"); D.texto(nx, ny - 5, "N", T.cota, { al: "C" });
    return { escala: "1:" + esc0 };
  }

  /* ----------------------------------------------------------------- SEÇÕES */
  function polCorteAterro(perfil) {   /* polígonos [[t, y]…] de corte (terreno acima do projeto) e de aterro */
    var cortes = [], aterros = [];
    for (var i = 0; i + 1 < perfil.length; i++) {
      var a = perfil[i], b = perfil[i + 1];
      if (a[1] == null || a[2] == null || b[1] == null || b[2] == null || b[0] - a[0] < 1e-9) continue;
      var d0 = a[1] - a[2], d1 = b[1] - b[2];
      if (d0 >= 0 && d1 >= 0) cortes.push([[a[0], a[1]], [b[0], b[1]], [b[0], b[2]], [a[0], a[2]]]);
      else if (d0 <= 0 && d1 <= 0) aterros.push([[a[0], a[1]], [b[0], b[1]], [b[0], b[2]], [a[0], a[2]]]);
      else {
        var f = d0 / (d0 - d1), tz = a[0] + f * (b[0] - a[0]), yz = a[1] + f * (b[1] - a[1]);
        var p1 = [[a[0], a[1]], [tz, yz], [a[0], a[2]]], p2 = [[tz, yz], [b[0], b[1]], [b[0], b[2]]];
        if (d0 > 0) { cortes.push(p1); aterros.push(p2); } else { aterros.push(p1); cortes.push(p2); }
      }
    }
    return { cortes: cortes, aterros: aterros };
  }
  function folhasSecoes(c) {
    var d = c.d, E = c.E, geo = c.geo, T = E.T, sc = d.secoes, area = geo.area, lista = sc.secoes.filter(function (s) { return s.perfil && s.perfil.length > 1; });
    if (!lista.length) return [];
    var colN = 3, gx = 8, gy = 8, topo = 24, linhas = 3, cw = (area.w - gx * (colN - 1)) / colN, ch = (area.h - topo - gy * (linhas - 1)) / linhas;
    var padL = 17, padR = 6, cab = T.nota * 3.4 + 3, padB = 10;
    var tmin = Infinity, tmax = -Infinity, ymin = Infinity, ymax = -Infinity;
    lista.forEach(function (s) { s.perfil.forEach(function (q) { if (q[0] < tmin) tmin = q[0]; if (q[0] > tmax) tmax = q[0]; [q[1], q[2]].forEach(function (y) { if (y != null) { if (y < ymin) ymin = y; if (y > ymax) ymax = y; } }); }); });
    var yref = Math.floor(ymin - 0.5), w = Math.max(tmax - tmin, 1), alt = Math.max(ymax - yref, 0.5), eh = ESCALAS_H[ESCALAS_H.length - 1], ev = ESCALAS_V[ESCALAS_V.length - 1], i;
    var inner = cw - padL - padR, ext = 0;
    /* a maior seção (pé a pé) ocupa ~70-75 % da largura do quadro; o terreno segue 12 % para cada lado (ou até a borda do terreno medido) */
    for (i = 0; i < ESCALAS_H.length; i++) if (w * 1000 / ESCALAS_H[i] <= 0.75 * inner) { eh = ESCALAS_H[i]; break; }
    ext = 0.12 * inner * eh / 1000; tmin -= ext; tmax += ext;
    var Sup = d.S;
    lista.forEach(function (s) {
      var ts = s.perfil.filter(function (q) { return q[1] != null; }).map(function (q) { return [q[0], q[1]]; });
      s._terr = ts;
      if (!Sup || s.ox == null || !sc.eixo || ts.length < 1) return;
      var wx = -sc.eixo.uz, wz = sc.eixo.ux, B0 = BT();
      function amostra(t0, t1) { var out = [], N = 14; for (var k = 1; k <= N; k++) { var t = t0 + (t1 - t0) * k / N, y = B0.cota(Sup, s.ox + wx * t, s.oz + wz * t); if (y == null) y = B0.cota(Sup, s.ox + wx * t + 1e-6, s.oz + wz * t + 1e-6); if (y == null || !fin(y)) continue; /* ponto sobre aresta da malha: tenta o vizinho; fora do terreno medido: pula */ out.push([t, y]); } return out; }
      var t0 = ts[0][0], t1 = ts[ts.length - 1][0];
      s._terr = amostra(t0, tmin).reverse().concat(ts, amostra(t1, tmax));
      s._terr.forEach(function (q) { if (q[1] < ymin) ymin = q[1]; if (q[1] > ymax) ymax = q[1]; });
    });
    yref = Math.floor(ymin - 0.5); alt = Math.max(ymax - yref, 0.5);
    for (i = 0; i < ESCALAS_V.length; i++) if (ESCALAS_V[i] <= eh && alt * 1000 / ESCALAS_V[i] <= ch - cab - padB - 4) { ev = ESCALAS_V[i]; break; }
    if (ev > eh) ev = eh;
    var kh = 1000 / eh, kv = 1000 / ev, porFolha = colN * linhas, folhas = [];
    for (var p0 = 0; p0 < lista.length; p0 += porFolha) {
      (function (ini) {
        var fn = function (cc) {
          var D = cc.D, cx0 = area.x, cy0 = area.y + topo;
          D.texto(area.x + 4, area.y + 10, "SEÇÕES TRANSVERSAIS — PLATAFORMA " + txt(d.nome || d.est.id), T.titulo, { peso: 0.3 });
          D.texto(area.x + 4, area.y + 10 + T.escala * 1.5, "ESCALA H 1:" + eh + "   V 1:" + ev + "   (EXAGERO VERTICAL " + fm(eh / ev, 1) + " x)   ·   COTAS EM METROS   ·   REFERÊNCIA " + fm(yref, 2) + " m", T.escala);
          lista.slice(ini, ini + porFolha).forEach(function (s, q) {
            var col = q % colN, lin = Math.floor(q / colN), x0 = cx0 + col * (cw + gx), y0 = cy0 + lin * (ch + gy), idx = ini + q + 1;
            D.ret(x0, y0, cw, ch, "MET-TABELA");
            D.texto(x0 + 2.5, y0 + T.nota * 1.5, "S" + idx + " — ESTACA " + s.estaca, T.nota * 1.1, { peso: 0.25 });
            D.texto(x0 + 2.5, y0 + T.nota * 3.0, "CORTE " + fm(s.areaCorte, 2) + " m²   ATERRO " + fm(s.areaAterro, 2) + " m²" + (s.cotaVermelha != null ? "   CV EIXO " + (s.cotaVermelha >= 0 ? "+" : "-") + fm(Math.abs(s.cotaVermelha), 2) : ""), T.nota, { cor: VERMELHO });
            var bx0 = x0 + padL, by1 = y0 + ch - padB;
            function XX(t) { return bx0 + (t - tmin) * kh; } function YY(y) { return by1 - (y - yref) * kv; }
            /* eixo das cotas (a cada 1 m, ou 2/5 quando o espaço aperta) e a linha de referência */
            var passoY = kv >= 7 ? 1 : (kv >= 3.5 ? 2 : 5);
            for (var yy = Math.ceil(yref); yy <= ymax + 1e-9; yy += passoY) { D.linha(x0 + padL - 1.5, YY(yy), x0 + padL + 0.5, YY(yy), "MET-COTA"); D.texto(x0 + padL - 2.5, YY(yy), fm(yy, 0), T.nota * 0.85, { al: "D", meio: true }); }
            D.linha(x0 + padL, YY(yref), x0 + cw - padR, YY(yref), "MET-COTA");
            D.linha(x0 + padL, YY(yref), x0 + padL, YY(ymax + 0.3), "MET-COTA");
            D.texto(x0 + padL - 2.5, YY(ymax + 0.3) - 1.5, "(m)", T.nota * 0.85, { al: "D" });
            var pc = polCorteAterro(s.perfil);
            function pol(l, cor) { D.add('<polygon points="' + l.map(function (a) { return n(XX(a[0])) + "," + n(YY(a[1])); }).join(" ") + '" fill="' + cor + '" stroke="none"/>'); }
            pc.cortes.forEach(function (l) { pol(l, COR_CORTE); }); pc.aterros.forEach(function (l) { pol(l, COR_ATERRO); });
            var terr = (s._terr || []).map(function (a) { return [XX(a[0]), YY(a[1])]; }), proj = s.perfil.filter(function (a) { return a[2] != null; }).map(function (a) { return [XX(a[0]), YY(a[2])]; });
            if (terr.length > 1) D.poli(terr, "MET-OCULTA", false);
            if (proj.length > 1) D.poli(proj, "MET-PRINCIPAL", false);
            D.linha(XX(0), YY(yref), XX(0), YY(yref) - 3, "MET-EIXO");
            D.texto(XX(0), YY(yref) + T.nota * 1.1, "EIXO", T.nota * 0.85, { al: "C" });
            if (s.cotaTerrenoEixo != null) D.textoLivre([XX(0), YY(s.cotaTerrenoEixo) - 5], "T " + fm(s.cotaTerrenoEixo, 2), T.nota, [XX(0) - 14, YY(s.cotaTerrenoEixo) - 12, XX(0) + 14, YY(s.cotaTerrenoEixo) - 2], { passo: 0.5 });
            if (s.cotaProjetoEixo != null) D.textoLivre([XX(0), YY(s.cotaProjetoEixo) + 6], "P " + fm(s.cotaProjetoEixo, 2), T.nota, [XX(0) - 14, YY(s.cotaProjetoEixo) + 1, XX(0) + 14, YY(s.cotaProjetoEixo) + 12], { passo: 0.5 });
          });
          var lgx = area.x + area.w - 150, lgy = area.y + 12;
          D.linha(lgx, lgy, lgx + 12, lgy, "MET-OCULTA"); D.texto(lgx + 14, lgy, "TERRENO", T.nota, { meio: true });
          D.linha(lgx + 42, lgy, lgx + 54, lgy, "MET-PRINCIPAL"); D.texto(lgx + 56, lgy, "PROJETO", T.nota, { meio: true });
          D.add('<rect x="' + n(lgx + 82) + '" y="' + n(lgy - 1.5) + '" width="8" height="3" fill="' + COR_CORTE + '"/>'); D.texto(lgx + 92, lgy, "CORTE", T.nota, { meio: true });
          D.add('<rect x="' + n(lgx + 112) + '" y="' + n(lgy - 1.5) + '" width="8" height="3" fill="' + COR_ATERRO + '"/>'); D.texto(lgx + 122, lgy, "ATERRO", T.nota, { meio: true });
          return { escala: "H 1:" + eh + " V 1:" + ev };
        };
        folhas.push({ id: "secoes" + (folhas.length + 1), titulo: "SEÇÕES TRANSVERSAIS" + (lista.length > porFolha ? " (" + (folhas.length + 1) + ")" : ""), fn: fn });
      })(p0);
    }
    return folhas;
  }

  /* ----------------------------------------------------------------- QUADROS + BRÜCKNER */
  function folhaQuadros(c) {
    var D = c.D, d = c.d, E = c.E, geo = c.geo, T = E.T, area = geo.area, e = d.est, tr = e.transporte, lin = d.linear;
    D.texto(area.x + 4, area.y + 10, "QUADROS DE VOLUMES E DIAGRAMA DE BRÜCKNER — PLATAFORMA " + txt(d.nome || e.id), T.titulo, { peso: 0.3 });
    var y = area.y + 18;
    D.texto(area.x + 4, y + T.quadro * 0.76, "QUADRO DE VOLUMES (m³)", T.quadro, { peso: 0.28 }); y += T.quadro * 1.8;
    var cols = [{ t: "PLATAFORMA", w: 62, al: "E" }, { t: "ÁREA (m²)", w: 24, al: "D" }, { t: "CORTE GRADE", w: 28, al: "D" }, { t: "CORTE TALUDE", w: 28, al: "D" }, { t: "CORTE TOTAL", w: 28, al: "D" }, { t: "ATERRO GRADE", w: 28, al: "D" }, { t: "ATERRO TALUDE", w: 28, al: "D" }, { t: "ATERRO TOTAL", w: 28, al: "D" }, { t: "LÍQUIDO", w: 26, al: "D" }];
    var tb = D.tabela(area.x + 4, y, cols, [[txt(d.nome || e.id), fm(e.areaProjetada, 2), fm(e.corteGrade != null ? e.corteGrade : e.corte, 3), fm(e.corteTalude || 0, 3), fm(e.corte, 3), fm(e.aterroGrade != null ? e.aterroGrade : e.aterro, 3), fm(e.aterroTalude || 0, 3), fm(e.aterro, 3), fm(e.liquido, 3)]]);
    y += tb.h + 10;
    D.texto(area.x + 4, y + T.quadro * 0.76, "ÁREAS E EQUILÍBRIO", T.quadro, { peso: 0.28 });
    var xTr = area.x + 4 + 100 + 70 + 14;
    if (tr) D.texto(xTr, y + T.quadro * 0.76, "TRANSPORTE (CENTROS DE MASSA)", T.quadro, { peso: 0.28 });
    y += T.quadro * 1.8;
    var ar = [["ÁREA DE TALUDE (PROTEÇÃO)", fm(e.areaTalude, 2) + " m²"], ["ÁREA DE LIMPEZA (DENTRO DO PÉ)", fm(e.areaLimpeza, 2) + " m²"], ["ALTURA MÁXIMA DO TALUDE", fm(e.alturaTaludeMax, 2) + " m"], ["CAMADA VEGETAL", e.vegetal ? fm(e.vegetal.volume, 3) + " m³ (" + fm(e.vegetal.espessura, 2) + " m)" : "NÃO CONSIDERADA"], ["COTA DE EQUILÍBRIO (CORTE = Fh · ATERRO)", e.equilibrio != null ? fm(e.equilibrio, 3) + " m" : "SEM RAIZ"], ["Fh", e.fh != null ? fm(e.fh, 3) : "NÃO INFORMADO (USADO 1,000)"]];
    var t2 = D.tabela(area.x + 4, y, [{ t: "ITEM", w: 100, al: "E" }, { t: "VALOR", w: 70, al: "D" }], ar.map(function (r) { return [r[0], { t: r[1], cor: r[0] === "Fh" && e.fh == null ? VERMELHO : null }]; }));
    var yq = y;
    if (tr) {
      var t3 = D.tabela(xTr, yq, [{ t: "ITEM", w: 100, al: "E" }, { t: "VALOR", w: 90, al: "D" }], [["VOLUME TRANSPORTADO", fm(tr.volume, 3) + " m³"], ["MOMENTO DE TRANSPORTE", fm(tr.momento, 1) + " m³·m (" + fm(tr.momentoKm, 3) + " m³·km)"], ["DMT", fm(tr.dmt_m, 2) + " m"], ["FAIXA DE DMT", txt(tr.faixa)], ["BOTA-FORA / EMPRÉSTIMO", fm(tr.botaFora, 2) + " / " + fm(tr.emprestimo, 2) + " m³"]]);
    }
    y += t2.h + 12;
    /* quadro de Brückner (trechos) e o diagrama */
    if (lin && lin.ok) {
      D.texto(area.x + 4, y + T.quadro * 0.76, "QUADRO DE BRÜCKNER — OBRA PELAS ESTAÇÕES (MÉDIAS DAS ÁREAS)", T.quadro, { peso: 0.28 }); y += T.quadro * 1.8;
      var tq = lin.trechos.slice(0, 8).map(function (t, i) { return ["T" + (i + 1), fm(t.s0, 2) + " a " + fm(t.s1, 2), t.sentido, fm(t.volume, 2), fm(t.momento, 1), fm(t.dmt, 2)]; });
      tq.push([{ t: "GLOBAL", cor: null }, "", "", fm(lin.volume, 2), fm(lin.momento, 1), fm(lin.dmt, 2)]);
      var t4 = D.tabela(area.x + 4, y, [{ t: "TRECHO", w: 28, al: "E" }, { t: "DE A (m)", w: 52, al: "C" }, { t: "SENTIDO", w: 24, al: "C" }, { t: "VOLUME (m³)", w: 34, al: "D" }, { t: "MOMENTO (m³·m)", w: 40, al: "D" }, { t: "DMT (m)", w: 28, al: "D" }], tq);
      D.texto(area.x + 4, y + t4.h + T.nota * 1.6, "LINHA DE COMPENSAÇÃO EM " + fm(lin.linha, 2) + " m³ (" + (lin.modo === "pontas" ? "ZERA NAS PONTAS" : (lin.modo === "inicio" ? "PELA ORDENADA DO INÍCIO: A OBRA NÃO FECHA" : "INFORMADA")) + "). BOTA-FORA " + fm(lin.botaFora, 2) + " m³, EMPRÉSTIMO " + fm(lin.emprestimo, 2) + " m³.", T.nota);
      /* o diagrama, à direita do quadro */
      var gx0 = area.x + 4 + 206 + 24, gy0 = y + 4, gw = area.w - (206 + 24) - 12, gh = Math.min(area.h - (gy0 - area.y) - 24, 280);
      var pts = lin.ordenadas, smin = pts[0].s, smax = pts[pts.length - 1].s, yo0 = Infinity, yo1 = -Infinity;
      pts.forEach(function (q) { if (q.y < yo0) yo0 = q.y; if (q.y > yo1) yo1 = q.y; }); yo0 = Math.min(yo0, lin.linha); yo1 = Math.max(yo1, lin.linha);
      lin.trechos.forEach(function (t) { yo0 = Math.min(yo0, t.nivel); yo1 = Math.max(yo1, t.nivel); });
      var span = Math.max(yo1 - yo0, 1e-6), padA = 14, hh = gh - 16;
      function GX(s) { return gx0 + padA + (s - smin) / Math.max(smax - smin, 1e-6) * (gw - padA - 4); } function GY(v) { return gy0 + 6 + hh - (v - yo0) / span * hh; }
      D.ret(gx0, gy0, gw, gh, "MET-TABELA");
      D.texto(gx0 + 2, gy0 + T.nota * 1.4, "DIAGRAMA DE BRÜCKNER (ORDENADA ACUMULADA, m³ DE CORTE EQUIVALENTE × ESTAÇÃO, m)", T.nota, { peso: 0.2 });
      lin.trechos.forEach(function (t) {
        var poli = [[GX(t.s0), GY(t.nivel)]];
        pts.forEach(function (q) { if (q.s > t.s0 + 1e-9 && q.s < t.s1 - 1e-9) poli.push([GX(q.s), GY(q.y)]); });
        poli.push([GX(t.s1), GY(t.nivel)]);
        D.add('<polygon points="' + poli.map(function (a) { return n(a[0]) + "," + n(a[1]); }).join(" ") + '" fill="' + (t.sentido === "avante" ? COR_CORTE : COR_ATERRO) + '" stroke="none"/>');
      });
      D.linha(GX(smin), GY(lin.linha), GX(smax), GY(lin.linha), "MET-EIXO");
      lin.trechos.forEach(function (t) { if (Math.abs(t.nivel - lin.linha) > 1e-6) D.linha(GX(t.s0), GY(t.nivel), GX(t.s1), GY(t.nivel), "MET-EIXO"); });
      D.poli(pts.map(function (q) { return [GX(q.s), GY(q.y)]; }), "MET-PRINCIPAL", false);
      D.texto(GX(smax), GY(lin.linha) - 1.2, "LINHA DE COMPENSAÇÃO", T.nota * 0.9, { al: "D" });
      D.texto(gx0 + padA, gy0 + gh - 3, "ESTAÇÕES " + fm(smin, 1) + " A " + fm(smax, 1) + " m", T.nota * 0.9);
      D.texto(gx0 + 2, GY(yo1), fm(yo1, 0), T.nota * 0.85, { meio: true }); D.texto(gx0 + 2, GY(yo0), fm(yo0, 0), T.nota * 0.85, { meio: true });
    } else if (tr) {
      D.texto(area.x + 4, y + T.quadro * 0.76, "ZONAS DE CORTE E DE ATERRO (CENTROS DE MASSA)", T.quadro, { peso: 0.28 });
    }
    return { escala: "—" };
  }

  /* ----------------------------------------------------------------- NOTAS */
  function blocosNotas(d, opcoes) {
    var e = d.est, rt = d.rt && d.rt.talude ? d.rt.talude : (e.talude || {}), t = rt, pend = [];
    arr(e.pendencias).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    if (e.fh == null && !arr(e.pendencias).some(function (x) { return /Fh/.test(x); })) pend.push({ t: "Fh não informado: usado 1,000 — informar com fonte.", cor: VERMELHO });
    arr(e.avisos).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    /* TERRENO DE SATÉLITE (js/infmapa.js): a fonte, a licença e a atribuição vão na prancha; FABDEM (CC BY-NC-SA) leva o aviso em VERMELHO — o produto derivado herda a licença e não pode ser vendido */
    var notasT = [];
    arr(opcoes && opcoes.terrenos).forEach(function (g) {
      if (!g || !g.fonte) return;
      notasT.push("Terreno: " + g.fonte + (g.licenca ? " — licença " + g.licenca : "") + (g.atribuicao ? ". " + g.atribuicao : "") + (g.vegCorrigida ? ". Sob mata o terreno foi ESTIMADO (copa removida e chão reinterpolado)." : "") + (g.aviso ? " Relevo de satélite: serve para estudo." : ""));
      if (g.naoComercial && g.avisoLicenca) pend.push({ t: g.avisoLicenca + ".", cor: VERMELHO });
    });
    var b = [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Volumes calculados de forma exata sobre a triangulação do terreno (prismas), sem grade nem amostragem; talude em faixas planas (cordas nos cantos convexos).",
        "Inclinações do talude (premissa do projetista, a confirmar com a geotecnia): corte " + fm(t.corteH != null ? t.corteH : rt.corteH, 2) + " H:V; aterro " + fm(t.aterroH != null ? t.aterroH : rt.aterroH, 2) + " H:V" + (t.bAlturaH > 0 ? "; banqueta de " + fm(t.bLargura, 2) + " m a cada " + fm(t.bAlturaH, 2) + " m de desnível." : "; sem banqueta."),
        "Cota vermelha = cota de projeto - cota do terreno: positiva = aterro, negativa = corte.",
        "Seções perpendiculares ao eixo (lado mais longo da plataforma). O volume pelas médias das áreas difere do exato nos leques dos cantos e nas pontas; vale o volume exato (ver memorial).",
        "Todas as cotas e dimensões em metros." ].concat(notasT) },
      { titulo: "PENDÊNCIAS", numerar: false, itens: pend.length ? pend : ["Sem pendências registradas."] }
    ];
    return b;
  }

  /* ----------------------------------------------------------------- GERAR */
  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], Ar = A(), Pr = PR(), B = BT(), IT = dep("InfTerraplenagem", "./infterraplenagem.js");
    if (!Ar || !Pr || !Pr.carimboRA || !B || !IT) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js), do terreno ou da terraplenagem não carregado."] };
    if (!d || !d.est || !d.rt || !d.rt._m || !d.S || !d.S.ok) return { ok: false, folhas: [], avisos: ["Sem plataforma com talude calculado: não há pranchas de terraplenagem."] };
    var sf = d.sf || IT.superficieFinal(d.S, d.rt);
    if (!sf) avisos.push("A superfície final não pôde ser montada (os taludes se cruzam?): a planta sai só com o terreno existente.");
    var m = d.rt._m, bx = [Infinity, Infinity, -Infinity, -Infinity];
    m.P.concat(arr(d.rt.pe)).forEach(function (q) { if (q[0] < bx[0]) bx[0] = q[0]; if (q[1] < bx[1]) bx[1] = q[1]; if (q[0] > bx[2]) bx[2] = q[0]; if (q[1] > bx[3]) bx[3] = q[1]; });
    var mg = Math.max(8, Math.max(bx[2] - bx[0], bx[3] - bx[1]) * 0.12), bb = [bx[0] - mg, bx[1] - mg, bx[2] + mg, bx[3] + mg];
    var mesh = sf ? superficieComoMalha(d.S, sf, bb) : null;
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = Ar.estilo(opcoes.padrao), Desenho = Ar.Desenho;
    var defs = [{ id: "planta", titulo: "PLANTA DE TERRAPLENAGEM", fn: folhaPlanta }];
    var ctx0 = { d: d, E: E, geo: geo, opcoes: opcoes, sf: sf, mesh: mesh && mesh.ok ? mesh : null };
    if (d.secoes && d.secoes.ok) {
      folhasSecoes(ctx0).forEach(function (f) { defs.push(f); });
      var sem = d.secoes.secoes.filter(function (s0) { return !(s0.perfil && s0.perfil.length > 1); }).length;
      if (sem) avisos.push(sem + " seção(ões) de ponta ficam sobre a linha do pé do talude (sem terreno nem projeto a desenhar, áreas zero): constam na tabela das seções, não nas pranchas.");
    } else avisos.push("Sem seções calculadas: as pranchas de seções não saem.");
    defs.push({ id: "quadros", titulo: "QUADROS DE VOLUMES E DIAGRAMA DE BRÜCKNER", fn: folhaQuadros });
    var codigo = txt(opcoes.codigo).trim() || "TERRA", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, blocos = blocosNotas(d, opcoes);
    var feitas = [];
    defs.forEach(function (df, i) {
      var D = new Desenho(E, null), c = { D: D, E: E, geo: geo, d: d, opcoes: opcoes, sf: sf, mesh: ctx0.mesh }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), 3, { cor: VERMELHO }); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var pr = Pr.normalizar({ id: "terraplenagem", nome: "Terraplenagem - projeto", formato: formato, orientacao: "paisagem", origem: "terraplenagem",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DE TERRAPLENAGEM", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!Ar.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
      Ar.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-TER-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + Ar.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }

  var InfTerraPranchas = { gerar: gerar, recortar: recortar, polCorteAterro: polCorteAterro };
  global.InfTerraPranchas = InfTerraPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTerraPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
