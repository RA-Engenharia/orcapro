/* =====================================================================
 * elecabdesenho.js — DESENHOS do cabeamento estruturado (28/12/2026). Motor PURO (ES5): resultado do js/elecab.js → topologia,
 * elevação dos racks e a cena 3D esquemática (js/nativ3d.js, cm; phi das barras em mm).
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function L(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#1d2733") + '" stroke-width="' + (w || 1.5) + '"/>'; }
  function R(x, y, w, h, fill, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || "none") + '" stroke="' + (st || "#1d2733") + '"/>'; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }
  var COR = { panel: "#2d6cdf", switch: "#1f7a4c", org: "#c9ced4", dio: "#d9822b", pdu: "#4d5a66", ups: "#7b3f98", livre: "#ffffff" };

  /* o primeiro pavimento da lista sem distância de backbone é a sala principal */
  function topologia(r) {
    var n = r.andares.length, W = 640, H = 70 + n * 58, i, s = T(10, 18, "Topologia: sala principal, salas de telecomunicações e pontos", { b: 1, s: 13 });
    var x0 = 40, yb = H - 20;
    s += L(x0, 40, x0, yb, r.temFibra ? COR.dio : COR.panel, 3) + T(x0, 34, r.temFibra ? "backbone óptico" : "backbone UTP", { a: "middle", s: 10 });
    for (i = 0; i < n; i++) {
      var a = r.andares[n - 1 - i], y = 48 + i * 58;
      s += L(x0, y + 18, 70, y + 18, r.temFibra ? COR.dio : COR.panel, 2);
      s += R(70, y, 190, 38, a.principal ? "#fdf1de" : "#eaf0f7") + T(165, y + 15, a.nome + (a.principal ? " (sala principal)" : ""), { a: "middle", b: 1, s: 11 }) + T(165, y + 30, "rack " + (a.racks > 1 ? a.racks + " × " : "") + a.rack + "U · " + qtos(a.switches, "switch", "switches"), { a: "middle", s: 10 });
      s += L(260, y + 19, 300, y + 19, COR.panel, 2) + T(280, y + 14, "≤ " + Math.round(a.p.dmax) + " m", { a: "middle", s: 9 });
      s += R(300, y, 330, 38, "#fff") + T(308, y + 15, a.enlaces + " enlaces: " + a.p.pontos + " pontos, " + a.p.cameras + " câmeras, " + a.p.aps + " Wi-Fi", { s: 10 }) +
        T(308, y + 30, qtos(a.caixas, "caixa", "caixas") + " de cabo · calha " + (a.calha ? a.calha[0] + " × " + a.calha[1] + " mm" : "a dividir"), { s: 10 });
    }
    return svg(W, H, s);
  }

  /* unidades de cima para baixo: DIO, patch panel/organizador/switch intercalados, PDU e nobreak embaixo */
  function unidades(a, nobreak) {
    var out = [], i;
    for (i = 0; i < a.dio; i++) out.push({ t: "dio", n: "DIO óptico" });
    for (i = 0; i < a.distrib; i++) { out.push({ t: "switch", n: "Switch de distribuição" }); out.push({ t: "org", n: "Organizador" }); }
    var k = Math.max(a.panels, a.switches);
    for (i = 0; i < k; i++) {
      if (i < a.panels) { out.push({ t: "panel", n: "Patch panel " + (i + 1) }); out.push({ t: "org", n: "Organizador" }); }
      if (i < a.switches) { out.push({ t: "switch", n: "Switch " + (i + 1) }); out.push({ t: "org", n: "Organizador" }); }
    }
    if (a.nvr) { out.push({ t: "dio", n: "Gravador (NVR)" }); out.push({ t: "dio", n: "Gravador (NVR)" }); }
    for (i = 0; i < a.racks; i++) {
      out.push({ t: "pdu", n: "Régua de tomadas" });
      if (nobreak) { out.push({ t: "ups", n: "Nobreak" }); out.push({ t: "ups", n: "Nobreak" }); }
    }
    return out;
  }

  function racks(r) {
    var W = 660, n = Math.min(r.andares.length, 6), i, j, col = 3, lw = 200, maxH = 0, partes = "", s = T(10, 18, "Elevação dos racks (cada faixa é 1U)", { b: 1, s: 13 });
    var alturas = [];
    for (i = 0; i < n; i++) alturas.push(Math.min(r.andares[i].uFinal, 44) * 9 + 30);
    var y = 30;
    for (i = 0; i < n; i += col) {
      var hl = Math.max.apply(null, alturas.slice(i, i + col));
      for (j = i; j < Math.min(n, i + col); j++) {
        var a = r.andares[j], x = 10 + (j - i) * (lw + 15), us = unidades(a, r.e.nobreak), total = Math.min(a.rack * a.racks, 44);
        partes += T(x, y + 12, a.nome + " — " + (a.racks > 1 ? a.racks + " × " : "") + a.rack + "U", { b: 1, s: 11 }) + R(x, y + 18, lw - 20, total * 9, "#f1f3f5");
        var k; for (k = 0; k < Math.min(us.length, total); k++) partes += R(x + 2, y + 18 + k * 9 + 0.5, lw - 24, 8, COR[us[k].t], "#8a949e") + T(x + 6, y + 18 + k * 9 + 7, us[k].n, { s: 7, c: us[k].t === "org" ? "#1d2733" : "#fff" });
        if (us.length > total) partes += T(x, y + 30 + total * 9, "continua no 2º rack", { s: 9 });
      }
      y += hl + 8; maxH = y;
    }
    if (r.andares.length > n) partes += T(10, maxH + 12, "Mais " + (r.andares.length - n) + " pavimento(s): ver a tabela.", { s: 10 });
    return svg(W, maxH + 18, s + partes);
  }

  /* esquema em 3D: um piso por pavimento, o rack num canto, a prumada e os lances radiais (até 40 por piso) */
  function cena(r) {
    var H = 300, sol = [], bar = [], rot = [], i, j, n = r.andares.length, Lx = 1200, Lz = 800;
    var rx = -Lx / 2 + 80, rz = -Lz / 2 + 80;
    for (i = 0; i < n; i++) {
      var a = r.andares[i], y = i * H;
      sol.push({ base: [[-Lx / 2, -Lz / 2], [Lx / 2, -Lz / 2], [Lx / 2, Lz / 2], [-Lx / 2, Lz / 2]], y0: y - 12, y1: y, cor: "#cfd6dd", opacidade: 0.35, grupo: "concreto" });
      var alt = Math.min(a.rack, 44) * 4.45 + 10;
      sol.push({ base: [[rx - 30, rz - 40], [rx + 30, rz - 40], [rx + 30, rz + 40], [rx - 30, rz + 40]], y0: y, y1: y + alt, cor: "#2b3440", grupo: "concreto" });
      var k = Math.min(a.enlaces, 40), cols = Math.ceil(Math.sqrt(k * Lx / Lz)), linhas = Math.ceil(k / cols);
      for (j = 0; j < k; j++) {
        var px = -Lx / 2 + (Lx / (cols + 1)) * (j % cols + 1), pz = -Lz / 2 + (Lz / (linhas + 1)) * (Math.floor(j / cols) + 1);
        bar.push({ pontos: [[rx, y + 250, rz], [px, y + 250, rz], [px, y + 250, pz], [px, y + 40, pz]], phi: 25, cor: "#2d6cdf", grupo: "aco", etapa: 2 });
        sol.push({ base: [[px - 8, pz - 4], [px + 8, pz - 4], [px + 8, pz + 4], [px - 8, pz + 4]], y0: y + 30, y1: y + 42, cor: "#1f7a4c", grupo: "concreto" });
      }
      bar.push({ pontos: [[rx, y + alt, rz], [rx, y + 250, rz]], phi: 120, cor: "#2d6cdf", grupo: "aco", etapa: 2 });
      rot.push({ x: Lx / 2, y: y + 60, z: Lz / 2, texto: a.nome + " · " + a.enlaces + " enlaces", escala: 0.7, grupo: "solo" });
    }
    if (n > 1) bar.push({ pontos: [[rx - 20, 30, rz], [rx - 20, (n - 1) * H + 30, rz]], phi: 90, cor: r.temFibra ? "#d9822b" : "#2d6cdf", grupo: "aco", etapa: 1 });
    return { solidos: sol, barras: bar, rotulos: rot, etapas: 3, alturaPeca: n * H, cargas: [] };
  }

  var EleCabDesenho = { topologia: topologia, racks: racks, unidades: unidades, cena: cena };
  global.EleCabDesenho = EleCabDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = EleCabDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
