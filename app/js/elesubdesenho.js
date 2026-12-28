/* =====================================================================
 * elesubdesenho.js — DESENHOS da subestação (27/12/2026). Motor PURO (ES5): resultado do js/elesub.js → coordenograma e
 * unifilar em SVG e a cena 3D (js/nativ3d.js, cm): cabine abrigada, subestação ao tempo (pedestal) ou transformador no poste.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem */ } } return null; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f0(v) { return String(Math.round(v)); }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function L(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#1d2733") + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : "") + "/>"; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }

  /* coordenograma: corrente no primário (A) × tempo (s), escala log-log */
  function coordenograma(r) {
    var ES = dep("EleSub", "./elesub.js"), a = r.ajustes, W = 620, H = 470, ml = 52, mr = 14, mt = 28, mb = 62;
    var imax = Math.max(r.Iinr, r.Iansi, r.Icc2p, r.Icc1 || 0, a ? a.i50 : 0) * 2.2, imin = Math.max(1, (a ? Math.min(a.ip51, a.ip51n) : r.I1) * 0.6), tmin = 0.02, tmax = 1000;
    function X(i) { return ml + Math.log(i / imin) / Math.log(imax / imin) * (W - ml - mr); }
    function Y(t) { return mt + (1 - Math.log(t / tmin) / Math.log(tmax / tmin)) * (H - mt - mb); }
    function dentro(t) { return t >= tmin && t <= tmax; }
    var s = T(10, 18, "Coordenograma (correntes no lado de média)", { b: 1, s: 13 }), d, k;
    for (d = Math.pow(10, Math.ceil(Math.log(imin) / Math.LN10)); d <= imax; d *= 10) { for (k = 2; k < 10; k++) if (d / 10 * k >= imin) s += L(X(d / 10 * k), mt, X(d / 10 * k), H - mb, "#f0f2f4", 1); s += L(X(d), mt, X(d), H - mb, "#d5dae0", 1) + T(X(d), H - mb + 14, d + " A", { a: "middle", s: 10 }); }
    /* décadas cheias (0,1 · 1 · 10 …): o eixo começa em 0,02 s, mas o rótulo em 0,02 · 0,2 · 2 ninguém lê */
    [0.1, 1, 10, 100, 1000].forEach(function (t) { s += L(ml, Y(t), W - mr, Y(t), "#d5dae0", 1) + T(ml - 5, Y(t) + 4, t < 1 ? "0,1" : String(t), { a: "end", s: 10 }); });
    function curva(Ip, tms, nomeC, i50, cor, traco) {
      var pts = [], i;
      for (i = 0; i <= 200; i++) {
        var I = imin * Math.pow(imax / imin, i / 200); if (i50 && I >= i50) break;
        var t = ES.tempoRele(nomeC, I, Ip, tms); if (isFinite(t) && dentro(t)) pts.push(X(I).toFixed(1) + "," + Y(t).toFixed(1));
      }
      var out = "";
      if (i50 && i50 < imax) { var tb = ES.tempoRele(nomeC, i50 * 0.999, Ip, tms); pts.push(X(i50).toFixed(1) + "," + Y(isFinite(tb) ? Math.min(tmax, Math.max(tmin, tb)) : tmax).toFixed(1)); pts.push(X(i50).toFixed(1) + "," + Y(0.05).toFixed(1)); pts.push(X(imax).toFixed(1) + "," + Y(0.05).toFixed(1)); }
      if (pts.length > 1) out += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + cor + '" stroke-width="2"' + (traco ? ' stroke-dasharray="' + traco + '"' : "") + "/>";
      return out;
    }
    var leg = [];
    if (a) {
      s += curva(a.ip51, a.tms, a.curva, a.i50, "#1b4f8a"); leg.push(["#1b4f8a", "50/51 (fase)"]);
      s += curva(a.ip51n, a.tmsn, a.curvaN, a.i50n, "#16a085", "6 3"); leg.push(["#16a085", "50N/51N (neutro)", "6 3"]);
      var cIp = Number(String(r.e.concIp).replace(",", ".")), cTms = Number(String(r.e.concTms).replace(",", "."));
      if (cIp > 0 && cTms > 0) { s += curva(cIp, cTms, ES.CURVAS[r.e.concCurva] ? r.e.concCurva : "MI", 0, "#8e44ad", "2 3"); leg.push(["#8e44ad", "concessionária", "2 3"]); }
    }
    function ponto(i, t, cor, txt, dx, dy) { if (!dentro(t) || i < imin || i > imax) return ""; return '<circle cx="' + X(i) + '" cy="' + Y(t) + '" r="5" fill="' + cor + '" stroke="#fff"/>' + T(X(i) + (dx || 8), Y(t) + (dy || -6), txt, { s: 10, c: cor, b: 1 }); }
    s += ponto(r.Iansi, r.tAnsi, "#c0392b", "ANSI", 8, -6) + ponto(0.58 * r.Iansi, r.tAnsi, "#e67e22", "ANSI 58 %", -52, -8) + ponto(r.Iinr, r.tInr, "#7f8c8d", "magnetização", -78, 14);
    function vert(i, txt, cor, y) { if (!(i > imin && i < imax)) return ""; return L(X(i), mt, X(i), H - mb, cor, 1, "4 4") + T(X(i) - 3, y, txt, { a: "end", s: 9, c: cor }); }
    s += vert(r.Icc2p, "Icc baixa " + f0(r.Icc2p) + " A", "#555", mt + 12) + vert(r.Icc1, "Icc média " + f0(r.Icc1) + " A", "#555", mt + 24) + vert(r.I1, "In " + f1(r.I1) + " A", "#999", mt + 36);
    s += '<rect x="' + ml + '" y="' + mt + '" width="' + (W - ml - mr) + '" height="' + (H - mt - mb) + '" fill="none" stroke="#555"/>';
    s += T(12, mt + (H - mt - mb) / 2, "s", { s: 10 });
    leg.push(["#c0392b", "ponto ANSI (limite térmico do transformador)", "0"]);
    var lx = ml, ly = H - 34;
    leg.forEach(function (g, i) { if (i && i % 2 === 0) { lx = ml; ly += 14; } s += g[2] === "0" ? '<circle cx="' + (lx + 8) + '" cy="' + (ly - 4) + '" r="4" fill="' + g[0] + '"/>' : L(lx, ly - 4, lx + 18, ly - 4, g[0], 2, g[2]); s += T(lx + 24, ly, g[1], { s: 10 }); lx += 250; });
    return svg(W, H, s);
  }

  /* unifilar: entrada em média → proteção → transformador Δ-Y → disjuntor geral de baixa → QGBT */
  function unifilar(r) {
    var W = 460, H = 520, x = 130, s = T(10, 18, "Diagrama unifilar da subestação", { b: 1, s: 13 });
    s += T(x, 40, "Rede " + f1(r.V1) + " kV" + (r.Icc1 ? "  Icc " + f2(r.Icc1 / 1000) + " kA" : ""), { a: "middle", b: 1 });
    s += L(x, 46, x, 70);
    /* para-raios */
    s += L(x, 58, x + 40, 58) + '<rect x="' + (x + 40) + '" y="50" width="12" height="18" fill="none" stroke="#1d2733"/>' + L(x + 46, 68, x + 46, 80) + L(x + 38, 80, x + 54, 80) + L(x + 41, 84, x + 51, 84) + T(x + 60, 62, "para-raios", { s: 10 });
    /* seccionadora */
    s += '<circle cx="' + x + '" cy="72" r="2.5" fill="#1d2733"/>' + L(x, 98, x - 14, 76, "#1d2733", 2) + '<circle cx="' + x + '" cy="98" r="2.5" fill="#1d2733"/>' + T(x + 12, 99, r.protecao === "fusivel" ? "seccionadora / chave-fusível" : "seccionadora", { s: 10 });
    s += L(x, 98, x, 116);
    if (r.protecao === "fusivel") s += '<rect x="' + (x - 7) + '" y="116" width="14" height="34" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + L(x, 116, x, 150) + T(x + 14, 136, "fusível HH", { s: 10 });
    else {
      s += '<rect x="' + (x - 13) + '" y="116" width="26" height="26" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + T(x, 134, "DJ", { a: "middle", b: 1 }) + L(x, 142, x, 150);
      /* TC e relé */
      s += '<circle cx="' + x + '" cy="160" r="7" fill="none" stroke="#1d2733"/>' + T(x - 14, 164, "TC " + (r.tc ? r.tc.prim + "/5" : "?"), { a: "end", s: 10 });
      s += L(x + 7, 160, x + 60, 160, "#1b4f8a", 1, "3 3") + '<rect x="' + (x + 60) + '" y="142" width="118" height="36" rx="4" fill="#eef4fb" stroke="#1b4f8a"/>' + T(x + 119, 157, "Relé 50/51", { a: "middle", b: 1, s: 10 }) + T(x + 119, 170, "50N/51N", { a: "middle", s: 10 }) + L(x + 119, 142, x + 13, 128, "#1b4f8a", 1, "3 3");
    }
    s += L(x, 150, x, 210) + T(x + 12, 196, r.cabo ? "cabo " + r.cabo + " mm² " + (r.e.caboMat || "Cu") : "cabo de média (a definir)", { s: 10 });
    /* transformador */
    s += '<circle cx="' + x + '" cy="234" r="24" fill="none" stroke="#1d2733" stroke-width="1.6"/><circle cx="' + x + '" cy="266" r="24" fill="none" stroke="#1d2733" stroke-width="1.6"/>';
    s += T(x, 238, "Δ", { a: "middle", b: 1 }) + T(x, 274, "Y", { a: "middle", b: 1 });
    s += T(x + 34, 240, r.S + " kVA  Z " + f2(r.z) + " %", { b: 1 }) + T(x + 34, 256, f1(r.V1) + " kV / " + f0(r.V2) + " V", { s: 10 }) + T(x + 34, 270, "I " + f1(r.I1) + " A / " + f0(r.I2) + " A", { s: 10 });
    /* neutro aterrado */
    s += L(x - 24, 266, x - 50, 266) + L(x - 50, 266, x - 50, 284) + L(x - 58, 284, x - 42, 284) + L(x - 55, 288, x - 45, 288) + L(x - 52, 292, x - 48, 292);
    s += L(x, 290, x, 340);
    s += '<rect x="' + (x - 13) + '" y="340" width="26" height="26" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + T(x, 358, "DJ", { a: "middle", b: 1 }) + T(x + 20, 357, "geral BT " + (r.InBT || "?") + " A, ≥ " + f1(r.Icc2 / 1000) + " kA", { s: 10 });
    s += L(x, 366, x, 410) + L(40, 410, 420, 410, "#1d2733", 4) + T(x + 12, 402, "QGBT " + f0(r.V2) + " V — Icc " + f2(r.Icc2 / 1000) + " kA", { b: 1 });
    [80, 180, 280, 380].forEach(function (px) { s += L(px, 410, px, 450) + '<path d="M' + px + " 468 L" + (px - 8) + ' 452" stroke="#1d2733" stroke-width="1.6" fill="none"/>' + L(px, 468, px, 490); });
    s += T(230, 508, "alimentadores (ferramenta Quadro de cargas)", { a: "middle", s: 10 });
    return svg(W, H, s);
  }

  /* 3D: cabine (paredes em corte), pedestal ao tempo ou transformador no poste */
  function cena(r) {
    var sol = [], bar = [], rot = [];
    function box(x0, x1, y0, y1, z0, z1, cor, op) { sol.push({ base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: y0, y1: y1, cor: cor, opacidade: op == null ? 1 : op, grupo: "concreto" }); }
    function cil(cx, cz, raio, y0, y1, cor) { sol.push({ tipo: "cilindro", cx: cx, cz: cz, r: raio, y0: y0, y1: y1, cor: cor, grupo: "concreto" }); }
    /* dimensões do transformador crescem com a potência (ilustrativas) */
    var k = Math.pow(Math.max(r.S, 45) / 225, 0.28), tw = 110 * k, th = 110 * k, td = 75 * k;
    var fases = ["#c0392b", "#2c3e50", "#8e44ad"], i, x;
    function trafo(tx, ty, tz) {
      box(tx - tw / 2, tx + tw / 2, ty + 8, ty + 8 + th, tz - td / 2, tz + td / 2, "#5d7384");
      box(tx - tw / 2 + 6, tx - tw / 2 + 12, ty, ty + 8, tz - td / 2, tz + td / 2, "#333333"); box(tx + tw / 2 - 12, tx + tw / 2 - 6, ty, ty + 8, tz - td / 2, tz + td / 2, "#333333");
      for (i = 0; i < 6; i++) { var rx = tx - tw / 2 + 10 + i * (tw - 20) / 5; box(rx - 2, rx + 2, ty + 20, ty + th - 6, tz + td / 2, tz + td / 2 + 12 * k, "#8aa0b0"); }
      for (i = 0; i < 3; i++) { x = tx - tw / 4 + i * tw / 4; cil(x, tz - td / 4, 4 * k, ty + 8 + th, ty + 8 + th + 28 * k, "#a0522d"); cil(x, tz + td / 5, 3 * k, ty + 8 + th, ty + 8 + th + 12 * k, "#d9d9d9"); }
      return { mt: function (j) { return [tx - tw / 4 + j * tw / 4, ty + 8 + th + 28 * k, tz - td / 4]; }, bt: function (j) { return [tx - tw / 4 + j * tw / 4, ty + 8 + th + 12 * k, tz + td / 5]; } };
    }
    if (r.tipo === "poste") {
      cil(0, -td, 16, 0, 1100, "#b0b0ab");
      box(-110, 110, 990, 1000, -td - 6, -td + 6, "#6b4f34");
      box(-tw / 2 - 10, tw / 2 + 10, 700, 706, -td - 4, td / 2, "#555555");
      var t = trafo(0, 706, 0);
      for (i = 0; i < 3; i++) {
        x = -90 + i * 90;
        cil(x, -td, 5, 1000, 1025, "#8fa9bb");
        box(x - 3, x + 3, 940, 975, -td + 8, -td + 16, "#d9d9d9");   /* chave-fusível */
        bar.push({ pontos: [[x - 250, 1032, -td], [x, 1027, -td], [x, 975, -td + 12]], phi: 10, cor: fases[i], grupo: "aco", etapa: 1 });
        var m = t.mt(i); bar.push({ pontos: [[x, 940, -td + 12], [m[0], 900, m[2]], m], phi: 10, cor: fases[i], grupo: "aco", etapa: 2 });
        var b = t.bt(i); bar.push({ pontos: [b, [b[0], b[1] + 30, b[2] + 20], [-30 + i * 30, 660, td / 2 + 10], [-30 + i * 30, 0, td / 2 + 10]], phi: 14, cor: fases[i], grupo: "aco", etapa: 3 });
      }
      bar.push({ pontos: [[20, 706, -td + 8], [20, 0, -td + 18], [20, -40, -td + 18], [220, -40, -td + 18]], phi: 12, cor: "#27ae60", grupo: "aco", etapa: 4 });
      rot.push({ x: 0, y: 706 + th + 90, z: td, texto: r.S + " kVA", escala: 0.7, grupo: "solo" });
      return { solidos: sol, barras: bar, rotulos: rot, etapas: 5, alturaPeca: 1100, solo: { x: 300, z: 200, y: 0, prof: 0.6 }, cargas: [] };
    }
    /* cabine abrigada (ou pedestal com cerca): sala em corte */
    var cabine = r.tipo === "abrigada", nCub = r.protecao === "disjuntor" ? 3 : 1;
    var W = nCub * 100 + tw + 260, D = Math.max(td + 160, 260), H = 290, x0 = -W / 2;
    box(x0, -x0, -10, 0, -D / 2, D / 2, "#c9c4ba");
    if (cabine) {
      box(x0 - 12, -x0 + 12, 0, H, -D / 2 - 12, -D / 2, "#d8cfc2", 0.9);
      box(x0 - 12, x0, 0, H, -D / 2, D / 2, "#d8cfc2", 0.45); box(-x0, -x0 + 12, 0, H, -D / 2, D / 2, "#d8cfc2", 0.45);
      /* venezianas de ventilação: entrada baixa e saída alta */
      var lado = r.vent ? Math.min(140, Math.sqrt(r.vent.entrada) * 100) : 60;
      for (i = 0; i < 4; i++) { box(-x0 - 2, -x0 + 14, 20 + i * 9, 24 + i * 9, -lado / 2, lado / 2, "#4a5158"); box(x0 - 14, x0 + 2, H - 70 + i * 9, H - 66 + i * 9, -lado / 2, lado / 2, "#4a5158"); }
    } else {
      for (i = 0; i <= 10; i++) { x = x0 + i * W / 10; cil(x, -D / 2, 2.5, 0, 180, "#7f8c8d"); cil(x, D / 2, 2.5, 0, 180, "#7f8c8d"); }
      [-D / 2, D / 2].forEach(function (z) { [90, 170].forEach(function (y) { bar.push({ pontos: [[x0, y, z], [-x0, y, z]], phi: 6, cor: "#7f8c8d", grupo: "aco", etapa: 0 }); }); });
    }
    var cx = x0 + 70, nomes = r.protecao === "disjuntor" ? ["Seccionamento", "Medição", "Disjuntor MT"] : ["Seccionadora"];
    for (i = 0; i < nCub; i++) {
      box(cx - 45, cx + 45, 0, 220, -D / 2 + 5, -D / 2 + 95, i === nCub - 1 && r.protecao === "disjuntor" ? "#7c99ad" : "#9fb3c2");
      box(cx - 12, cx + 12, 130, 160, -D / 2 + 95, -D / 2 + 97, "#1b4f8a");
      if (r.protecao === "disjuntor" && i === nCub - 1) box(cx - 20, cx + 20, 170, 185, -D / 2 + 95, -D / 2 + 98, "#27ae60");
      rot.push({ x: cx, y: 240 + (i % 2) * 22, z: -D / 2 + 100, texto: nomes[i], escala: 0.55, grupo: "solo" });
      cx += 100;
    }
    var t2 = trafo(cx + tw / 2 + 20, 0, -D / 2 + td / 2 + 30);
    var saidaX = cx - 100;
    for (i = 0; i < 3; i++) {
      var zf = -D / 2 + 30 + i * 14;
      bar.push({ pontos: [[x0 - 40, H - 20 + i * 4, zf], [x0 + 70, 225, zf], [saidaX, 225 + i * 4, zf]], phi: 16, cor: fases[i], grupo: "aco", etapa: 1 });
      var m2 = t2.mt(i);
      bar.push({ pontos: [[saidaX + 20 + i * 4, 210, zf], [saidaX + 45, 5 + i * 4, zf], [m2[0] - tw / 2 - 5, 5 + i * 4, m2[2]], [m2[0] - tw / 2 - 5, m2[1] + 25, m2[2]], m2], phi: 16, cor: fases[i], grupo: "aco", etapa: 2 });
      var b2 = t2.bt(i), qx = -x0 - 45;
      bar.push({ pontos: [b2, [b2[0], b2[1] + 24 + i * 4, b2[2]], [qx, b2[1] + 24 + i * 4, b2[2] + i * 6], [qx, 200, D / 2 - 40 + i * 6]], phi: 22, cor: fases[i], grupo: "aco", etapa: 3 });
    }
    box(-x0 - 70, -x0 - 10, 0, 200, D / 2 - 70, D / 2 - 10, "#d5dbe1");
    rot.push({ x: -x0 - 40, y: 225, z: D / 2 - 10, texto: "QGBT " + (r.InBT || "?") + " A", escala: 0.55, grupo: "solo" });
    rot.push({ x: t2.mt(1)[0], y: th + 90, z: t2.mt(1)[2], texto: r.S + " kVA", escala: 0.65, grupo: "solo" });
    bar.push({ pontos: [[x0 + 10, 30, -D / 2 + 8], [-x0 - 10, 30, -D / 2 + 8]], phi: 16, cor: "#27ae60", grupo: "aco", etapa: 4 });
    return { solidos: sol, barras: bar, rotulos: rot, etapas: 5, alturaPeca: H, cargas: [] };
  }

  var EleSubDesenho = { coordenograma: coordenograma, unifilar: unifilar, cena: cena };
  global.EleSubDesenho = EleSubDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSubDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
