/* =====================================================================
 * inftanquecotas.js - LER A COTA DO TERRENO NA PLANTA DO TANQUE (NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.        global InfTanqueCotas
 *
 * POR QUE EXISTE: o dono digitou a cota do fundo "estimada" e o tanque saiu como uma piramide acima do terreno, porque ele nao tinha como LER a cota do terreno
 * ali. Aqui ficam as tres ajudas de leitura da planta (a tela js/inftanqueui.js so desenha):
 *   1. grade de cotas: pontos cotados a cada N m (planta de pontos cotados), com rotulos sem sobreposicao;
 *   2. linha de perfil: cota do terreno ao longo de uma reta (distancia x cota), com minima e maxima e, se o tanque estiver calculado, fundo, NA e crista;
 *   3. a linha de perfil "pronta" pelo dreno.
 * O perfil do terreno e o MOTOR DA INF-3 (js/infeixoperfil.js, perfilTerreno): cota exata nos cruzamentos da reta com a triangulacao (entre dois cruzamentos o terreno
 * e um so plano, entao a interpolacao linear devolve a cota exata). A reta entra como um eixo de 2 PIs (js/infeixo.js). Sem esses motores, amostra a cada passo.
 * REFERENCIAL: todas as cotas aqui sao as da superficie do projeto (BimTerreno.cota), a mesma do campo "cota do fundo"; a tela diz se e altitude absoluta ou relativa.
 * Teste: node tools/test-inftanquecotas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function fmtC(v) { return fin(v) ? v.toFixed(2).replace(".", ",") : "—"; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* ---------------------------------------------------------------- grade de cotas */
  /* pontos nos multiplos de `passo` (m) dentro de ext = [x0, z0, x1, z1]; fn(x,z) -> cota ou null (fora da superficie: sem ponto) */
  function gradeCotas(fn, ext, passo, max) {
    var out = [], tr = false; max = max || 4000;
    if (!(passo > 0) || !ext || !fn) return { pts: out, truncado: false };
    var i0 = Math.ceil(ext[0] / passo - 1e-9), i1 = Math.floor(ext[2] / passo + 1e-9), j0 = Math.ceil(ext[1] / passo - 1e-9), j1 = Math.floor(ext[3] / passo + 1e-9), i, j;
    for (i = i0; i <= i1 && !tr; i++) for (j = j0; j <= j1; j++) {
      if (out.length >= max) { tr = true; break; }
      var x = i * passo, z = j * passo, y = fn(x, z); if (fin(y)) out.push({ x: x, z: z, y: y });
    }
    return { pts: out, truncado: tr };
  }
  /* rotulos {x, y, w, h} (canto superior esquerdo, em px): devolve para cada um se FICA (true) ou e descartado por tocar outro ja mantido (ordem = prioridade) */
  function semSobreposicao(itens, pad) {
    pad = pad == null ? 2 : pad; var kept = [];
    return itens.map(function (a) {
      for (var k = 0; k < kept.length; k++) { var b = kept[k]; if (a.x < b.x + b.w + pad && b.x < a.x + a.w + pad && a.y < b.y + b.h + pad && b.y < a.y + a.h + pad) return false; }
      kept.push(a); return true;
    });
  }

  /* ---------------------------------------------------------------- linha de perfil */
  /* reta que passa pelo centro do contorno na direcao do dreno (ponto marcado) ou da direcao do fundo (graus a partir de +x para +z); vai de borda a borda do contorno + 2 m */
  function linhaPeloDreno(P, dreno, dirGraus) {
    if (!P || P.length < 3) return null;
    var cx = 0, cz = 0, u, R = 0;
    P.forEach(function (q) { cx += q[0]; cz += q[1]; }); cx /= P.length; cz /= P.length;
    if (dreno && Math.hypot(dreno[0] - cx, dreno[1] - cz) > 1e-6) { var d = Math.hypot(dreno[0] - cx, dreno[1] - cz); u = [(dreno[0] - cx) / d, (dreno[1] - cz) / d]; }
    else if (fin(dirGraus)) u = [Math.cos(dirGraus * Math.PI / 180), Math.sin(dirGraus * Math.PI / 180)];
    else return null;
    P.forEach(function (q) { R = Math.max(R, Math.abs((q[0] - cx) * u[0] + (q[1] - cz) * u[1])); }); R += 2;
    return [[cx - u[0] * R, cz - u[1] * R], [cx + u[0] * R, cz + u[1] * R]];
  }
  /* perfil do terreno sob o segmento p0-p1 sobre a superficie S (BimTerreno.superficie). {ok, pontos:[{s,y,x,z}], L, min:{s,y}, max:{s,y}, fora:[[s0,s1]], motor} */
  function perfilLinha(S, p0, p1, passo) {
    var L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), EXm = dep("InfEixo", "./infeixo.js"), PF = dep("InfEixoPerfil", "./infeixoperfil.js"), BTm = dep("BimTerreno", "./bimterreno.js"), pts = [], fora = [], motor = "";
    if (!S || !S.ok) return { ok: false, motivo: "Sem terreno (superfície)." };
    if (!(L > 1e-6)) return { ok: false, motivo: "A linha de perfil tem comprimento zero." };
    passo = passo > 0 ? passo : Math.max(1, L / 40);
    if (EXm && PF) {
      var A = EXm.calcular({ pis: [{ x: p0[0], z: p0[1] }, { x: p1[0], z: p1[1] }], estacaInicial: 0, estaca: passo }), per = A && A.ok ? PF.perfilTerreno(A, S, { passo: passo }) : null;
      if (per && per.ok) { per.pontos.forEach(function (q) { if (fin(q.y)) pts.push({ s: q.s, y: q.y, x: q.x, z: q.z }); }); fora = per.fora || []; motor = "InfEixoPerfil.perfilTerreno (INF-3): cota exata nos cruzamentos com a triangulação"; }
    }
    if (!pts.length && BTm) {
      var n = Math.max(2, Math.ceil(L / passo)), k;
      for (k = 0; k <= n; k++) { var t = k / n, x = p0[0] + (p1[0] - p0[0]) * t, z = p0[1] + (p1[1] - p0[1]) * t, y = BTm.cota(S, x, z); if (fin(y)) pts.push({ s: L * t, y: y, x: x, z: z }); }
      motor = "amostragem a cada " + passo + " m (BimTerreno.cota)";
    }
    if (!pts.length) return { ok: false, motivo: "A linha fica fora da superfície do terreno." };
    var mn = pts[0], mx = pts[0]; pts.forEach(function (q) { if (q.y < mn.y) mn = q; if (q.y > mx.y) mx = q; });
    return { ok: true, pontos: pts, L: L, min: { s: mn.s, y: mn.y }, max: { s: mx.s, y: mx.y }, fora: fora, motor: motor, p0: p0, p1: p1 };
  }
  /* trecho [t0, t1] da reta p0-p1 dentro do poligono CONVEXO Q (Cyrus-Beck); null se nao passa */
  function recorte(Q, p0, p1) {
    if (!Q || Q.length < 3) return null;
    var a2 = 0, i, n = Q.length; for (i = 0; i < n; i++) { var a = Q[i], b = Q[(i + 1) % n]; a2 += a[0] * b[1] - b[0] * a[1]; }
    var sg = a2 >= 0 ? 1 : -1, t0 = 0, t1 = 1, dx = p1[0] - p0[0], dz = p1[1] - p0[1];
    for (i = 0; i < n; i++) {
      var A = Q[i], B = Q[(i + 1) % n], ex = B[0] - A[0], ez = B[1] - A[1];
      var c0 = sg * (ex * (p0[1] - A[1]) - ez * (p0[0] - A[0])), c1 = sg * (ex * dz - ez * dx);
      if (Math.abs(c1) < 1e-12) { if (c0 < -1e-9) return null; continue; }
      var t = -c0 / c1; if (c1 > 0) { if (t > t0) t0 = t; } else { if (t < t1) t1 = t; }
      if (t0 > t1) return null;
    }
    return [t0, t1];
  }
  /* junta o perfil do terreno com o tanque calculado (g = res.g; poliNA = res.agua.poligonoNA) */
  function perfilDados(per, g, poliNA) {
    var d = { per: per, fundo: null, na: null, zc: null };
    if (!per || !per.ok || !g) return d;
    var p0 = per.p0, p1 = per.p1, L = per.L, tf = recorte(g.F, p0, p1);
    if (tf && g.pf) { var zf = function (t) { return g.pf.a + g.pf.b * (p0[0] + (p1[0] - p0[0]) * t) + g.pf.c * (p0[1] + (p1[1] - p0[1]) * t); }; d.fundo = { s0: tf[0] * L, s1: tf[1] * L, y0: zf(tf[0]), y1: zf(tf[1]) }; }
    var tn = recorte(poliNA && poliNA.length >= 3 ? poliNA : g.F, p0, p1); if (tn && fin(g.NA)) d.na = { s0: tn[0] * L, s1: tn[1] * L, y: g.NA };
    if (fin(g.Zc)) d.zc = g.Zc;
    return d;
  }
  /* grafico distancia x cota em SVG: terreno, minima e maxima marcadas, e (se houver) fundo, NA e crista */
  function perfilSvg(dados, opt) {
    opt = opt || {}; var per = dados && dados.per; if (!per || !per.ok) return "";
    var W = opt.w || 640, H = opt.h || 320, ml = 56, mr = 18, mt = 18, mb = 42, ys = [], L = per.L;
    per.pontos.forEach(function (q) { ys.push(q.y); });
    if (dados.fundo) ys.push(dados.fundo.y0, dados.fundo.y1); if (dados.na) ys.push(dados.na.y); if (fin(dados.zc)) ys.push(dados.zc);
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), pad = Math.max(0.2, (y1 - y0) * 0.08); y0 -= pad; y1 += pad;
    function X(s) { return ml + (s / L) * (W - ml - mr); } function Y(y) { return H - mb - ((y - y0) / (y1 - y0)) * (H - mt - mb); }
    var s = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + W + " " + H + "' width='" + W + "' height='" + H + "' id='it-perfil-svg' data-min='" + per.min.y.toFixed(3) + "' data-max='" + per.max.y.toFixed(3) + "' style='background:#fff;border:1px solid #cfe1e8;border-radius:6px;font:11px Segoe UI,Arial,sans-serif;max-width:100%;height:auto'>";
    var k, nt = 5;
    for (k = 0; k <= nt; k++) { var yy = y0 + (y1 - y0) * k / nt; s += "<line x1='" + ml + "' y1='" + Y(yy).toFixed(1) + "' x2='" + (W - mr) + "' y2='" + Y(yy).toFixed(1) + "' stroke='#e3ecf0'/><text x='" + (ml - 4) + "' y='" + (Y(yy) + 3).toFixed(1) + "' text-anchor='end' fill='#47606b'>" + fmtC(yy) + "</text>"; }
    for (k = 0; k <= nt; k++) { var ss = L * k / nt; s += "<line x1='" + X(ss).toFixed(1) + "' y1='" + (H - mb) + "' x2='" + X(ss).toFixed(1) + "' y2='" + (H - mb + 4) + "' stroke='#47606b'/><text x='" + X(ss).toFixed(1) + "' y='" + (H - mb + 16) + "' text-anchor='middle' fill='#47606b'>" + ss.toFixed(1).replace(".", ",") + "</text>"; }
    s += "<text x='" + ((ml + W - mr) / 2) + "' y='" + (H - 6) + "' text-anchor='middle' fill='#16313c'>distância ao longo da linha (m)</text><text x='12' y='" + ((mt + H - mb) / 2) + "' transform='rotate(-90 12 " + ((mt + H - mb) / 2) + ")' text-anchor='middle' fill='#16313c'>cota (m)</text>";
    var linha = per.pontos.map(function (q) { return X(q.s).toFixed(1) + "," + Y(q.y).toFixed(1); }).join(" ");
    s += "<g id='pf-terreno'><polygon points='" + X(per.pontos[0].s).toFixed(1) + "," + (H - mb) + " " + linha + " " + X(per.pontos[per.pontos.length - 1].s).toFixed(1) + "," + (H - mb) + "' fill='#ead9b8' opacity='.7'/><polyline points='" + linha + "' fill='none' stroke='#7d5a2c' stroke-width='2'/></g>";
    if (fin(dados.zc)) s += "<g id='pf-crista'><line x1='" + ml + "' y1='" + Y(dados.zc).toFixed(1) + "' x2='" + (W - mr) + "' y2='" + Y(dados.zc).toFixed(1) + "' stroke='#b8860b' stroke-width='1.4' stroke-dasharray='2 3'/><text x='" + (W - mr - 2) + "' y='" + (Y(dados.zc) - 4).toFixed(1) + "' text-anchor='end' fill='#b8860b'>crista " + fmtC(dados.zc) + " m</text></g>";
    if (dados.na) s += "<g id='pf-na'><line x1='" + X(dados.na.s0).toFixed(1) + "' y1='" + Y(dados.na.y).toFixed(1) + "' x2='" + X(dados.na.s1).toFixed(1) + "' y2='" + Y(dados.na.y).toFixed(1) + "' stroke='#1f6fa0' stroke-width='2' stroke-dasharray='5 3'/><text x='" + X(dados.na.s1).toFixed(1) + "' y='" + (Y(dados.na.y) - 4).toFixed(1) + "' text-anchor='end' fill='#1f6fa0'>NA " + fmtC(dados.na.y) + " m</text></g>";
    if (dados.fundo) s += "<g id='pf-fundo'><line x1='" + X(dados.fundo.s0).toFixed(1) + "' y1='" + Y(dados.fundo.y0).toFixed(1) + "' x2='" + X(dados.fundo.s1).toFixed(1) + "' y2='" + Y(dados.fundo.y1).toFixed(1) + "' stroke='#0f5a73' stroke-width='3'/><text x='" + ((X(dados.fundo.s0) + X(dados.fundo.s1)) / 2).toFixed(1) + "' y='" + (Y((dados.fundo.y0 + dados.fundo.y1) / 2) + 14).toFixed(1) + "' text-anchor='middle' fill='#0f5a73'>fundo " + fmtC(dados.fundo.y0) + " → " + fmtC(dados.fundo.y1) + " m</text></g>";
    function marca(id, q, rot, cor, dy) { return "<g id='" + id + "'><circle cx='" + X(q.s).toFixed(1) + "' cy='" + Y(q.y).toFixed(1) + "' r='4' fill='" + cor + "' stroke='#fff'/><text x='" + Math.min(Math.max(X(q.s), ml + 40), W - mr - 40).toFixed(1) + "' y='" + (Y(q.y) + dy).toFixed(1) + "' text-anchor='middle' fill='" + cor + "' font-weight='700'>" + rot + " " + fmtC(q.y) + " m</text></g>"; }
    s += marca("pf-min", per.min, "mín", "#a01f1f", 16) + marca("pf-max", per.max, "máx", "#1d6b32", -8);
    return s + "</svg>";
  }

  var C = { VERSAO: 1, gradeCotas: gradeCotas, semSobreposicao: semSobreposicao, linhaPeloDreno: linhaPeloDreno, perfilLinha: perfilLinha, recorte: recorte, perfilDados: perfilDados, perfilSvg: perfilSvg };
  global.InfTanqueCotas = C; if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
