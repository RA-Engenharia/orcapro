/* =====================================================================
 * ventdesenho.js — DESENHOS da ventilação e exaustão NATIV (27/12/2026). Motor PURO (ES5): resultado → SVG e a cena 3D
 * do js/nativ3d.js (centímetros, y para cima). Nada aqui calcula engenharia: só desenha o que o motor devolveu.
 * ===================================================================== */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f0(v) { return v == null || !isFinite(v) ? "-" : String(Math.round(v)); }
  function f1(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }
  var AZUL = "#2b6cb0", VERMELHO = "#c0392b", LARANJA = "#e67e22", VERDE = "#1f9d55", CINZA = "#8a8f98";
  function cortar(s, n) { s = String(s == null ? "" : s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }
  /* ⚠ a placa do 3D (js/nativ3d.js) comporta umas 22 letras: acima disso o texto sai cortado DOS DOIS LADOS, número inclusive. Encurta só o nome */
  function placa(nome, valor, sep) { return cortar(nome, Math.max(4, 22 - valor.length - sep.length)) + sep + valor; }

  /* linhas do resultado (renovação ou exaustão) num formato só: nome, m³/h, cor */
  function itens(r) {
    if (r.modo === "exaustao") return (r.linhas || []).map(function (l) { return { nome: l.nome, q: l.m3h, area: l.area, cor: l.dispensada ? CINZA : VERMELHO }; });
    if (r.metodo === "residencial") return [{ nome: "Residência", q: r.total_m3h, area: r.area, cor: AZUL }];
    return (r.zonas || []).map(function (z) { return { nome: z.nome, q: z.m3h, area: z.area, cor: z.dco2 > 700 + 1e-6 ? LARANJA : AZUL }; });
  }

  function barras(r) {
    var L = itens(r), W = 560, max = 0, i; L.forEach(function (x) { max = Math.max(max, x.q); });
    var H = 40 + L.length * 26 + 24, s = T(10, 18, r.modo === "exaustao" ? "Vazão de exaustão por ambiente (m³/h)" : "Ar externo por ambiente (m³/h)", { b: 1, s: 13 }), k = 300 / (max || 1);
    for (i = 0; i < L.length; i++) {
      var y = 34 + i * 26;
      s += T(10, y + 12, cortar(L[i].nome, 24)) + '<rect x="170" y="' + y + '" width="' + Math.max(1, L[i].q * k).toFixed(1) + '" height="16" rx="2" fill="' + L[i].cor + '"/>' + T((176 + L[i].q * k).toFixed(1), y + 12, f0(L[i].q), { s: 11 });
    }
    s += T(W - 10, H - 8, "Total " + f0(r.total_m3h) + " m³/h", { a: "end", b: 1, s: 12 });
    return svg(W, H, s);
  }

  /* 3D: os ambientes lado a lado (quadrado de mesma área), com a seta do ar entrando (renovação) ou saindo (exaustão) */
  function cena(r) {
    var L = itens(r), sol = [], cargas = [], rot = [], x = 0, i, alt = 270;
    var lados = L.map(function (it) { return Math.sqrt(it.area > 0 ? it.area : 10) * 100; }), total = 0, porLinha = Math.ceil(Math.sqrt(L.length || 1));
    for (i = 0; i < L.length; i++) total += lados[i];
    var z = 0, naLinha = 0, maiorZ = 0;
    for (i = 0; i < L.length; i++) {
      var a = lados[i], it = L[i];
      sol.push({ base: [[x, z], [x + a, z], [x + a, z + a], [x, z + a]], y0: 0, y1: 8, cor: "#c9ced4", grupo: "solo" });
      sol.push({ base: [[x + 6, z + 6], [x + a - 6, z + 6], [x + a - 6, z + a - 6], [x + 6, z + a - 6]], y0: 8, y1: alt, cor: it.cor, opacidade: 0.22, grupo: "concreto" });
      var sai = r.modo === "exaustao";
      if (it.q > 0) cargas.push({ x: x + a / 2, y: sai ? alt + 150 : alt, z: z + a / 2, dir: sai ? [0, 1, 0] : [0, -1, 0], texto: "" });
      rot.push({ x: x + a / 2, y: alt + 190, z: z + a / 2, texto: placa(it.nome, f0(it.q) + " m³/h", " · "), escala: Math.max(2, Math.min(3.5, a / 130)), grupo: "solo" });
      x += a + 60; naLinha++; maiorZ = Math.max(maiorZ, a);
      if (naLinha >= porLinha) { x = 0; z += maiorZ + 90; maiorZ = 0; naLinha = 0; }
    }
    return { solidos: sol, barras: [], cargas: cargas, rotulos: rot };
  }

  /* ---------------------------------------------------------------- COIFA */
  function ret(x, y, w, h, o) { o = o || {}; return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (o.f || "none") + '" stroke="' + (o.c || "#1d2733") + '"' + (o.d ? ' stroke-dasharray="5 4"' : "") + "/>"; }
  function m2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ",") + " m"; }
  function medidas(r) {
    var L = r.L, b = r.b || 0.8, h = r.h || 1, La = r.La || Math.max(0.2, L - 0.3), ba = r.ba || Math.max(0.2, b - 0.3), ilha = r.coifa === "ilha" || r.coifa === "ilha_dupla";
    return { L: L, b: b, h: h, La: La, ba: ba, ilha: ilha, temLa: !!r.La, temBa: !!r.ba, temB: !!r.b, temH: !!r.h };
  }
  function coifa(r) {
    var m = medidas(r), W = 560, H = 330, k = Math.min(250 / Math.max(m.L, m.La, 1), 110 / Math.max(m.h + 0.6, 1)), s = "";
    var ox = 30, chao = 230, hf = 0.85, topo = chao - hf * k, boca = topo - m.h * k;
    s += T(10, 18, "Vista de frente", { b: 1, s: 13 });
    s += ret(ox + (m.L - m.La) / 2 * k, topo, m.La * k, hf * k, { f: "#dde1e6" });
    s += '<polygon points="' + [ox, boca, ox + m.L * k, boca, ox + m.L * k * 0.82, boca - 0.45 * k, ox + m.L * k * 0.18, boca - 0.45 * k].map(function (v) { return v.toFixed(1); }).join(" ") + '" fill="#cfe0f2" stroke="#1d2733"/>';
    s += ret(ox + m.L * k / 2 - 14, boca - 0.45 * k - 26, 28, 26, { f: "#cfe0f2" });
    s += T(ox + m.L * k / 2, boca - 0.45 * k - 32, "↑ " + f0(r.total_m3h) + " m³/h", { a: "middle", b: 1, c: VERMELHO });
    s += T(ox + m.L * k / 2, boca + 14, "coifa " + m2(m.L), { a: "middle" });
    if (m.temH) {
      var xc = ox + m.L * k + 8, tq = function (y) { return '<line x1="' + (xc - 4) + '" y1="' + y.toFixed(1) + '" x2="' + (xc + 4) + '" y2="' + y.toFixed(1) + '" stroke="#1d2733"/>'; };
      s += '<line x1="' + xc + '" y1="' + boca.toFixed(1) + '" x2="' + xc + '" y2="' + topo.toFixed(1) + '" stroke="#1d2733"/>' + tq(boca) + tq(topo) + T(xc + 8, (boca + topo) / 2 + 4, "h " + m2(m.h));
    }
    if (m.temLa) s += T(ox + m.L * k / 2, chao + 16, "equipamentos " + m2(m.La), { a: "middle" });
    s += '<line x1="10" y1="' + chao + '" x2="' + (ox + m.L * k + 30) + '" y2="' + chao + '" stroke="#1d2733"/>';
    /* planta */
    var px = 350, py = 60, kp = Math.min(180 / Math.max(m.L, 1), 150 / Math.max(m.b, m.ba, 1));
    s += T(px, 18, "Vista de cima", { b: 1, s: 13 });
    s += ret(px, py, m.L * kp, m.b * kp, { d: 1 });
    s += ret(px + (m.L - m.La) / 2 * kp, m.ilha ? py + (m.b - m.ba) / 2 * kp : py, m.La * kp, m.ba * kp, { f: "#dde1e6" });
    if (!m.ilha) s += '<line x1="' + (px - 8) + '" y1="' + py + '" x2="' + (px + m.L * kp + 8) + '" y2="' + py + '" stroke="#1d2733" stroke-width="4"/>' + T(px + m.L * kp / 2, py - 8, "parede", { a: "middle", c: CINZA });
    s += T(px + m.L * kp / 2, py + Math.max(m.b, m.ba) * kp + 16, m2(m.L) + (m.temB ? " × " + m2(m.b) : ""), { a: "middle" });
    s += T(10, 266, r.nomeCoifa + " · método " + r.metodo, { s: 12 });
    s += T(10, 282, "Exaustão " + f0(r.total_m3h) + " m³/h · reposição " + f0(r.reposicao[0]) + " a " + f0(r.reposicao[1]) + " m³/h", { s: 12 });
    s += T(10, 298, r.duto.v != null ? "Duto " + (r.duto.d ? "Ø " + r.duto.d + " mm" : r.duto.dl + " × " + r.duto.da + " mm") + " · " + f1(r.duto.v) + " m/s" : "Duto sugerido Ø " + r.duto.dSugerido + " mm", { s: 12 });
    s += T(10, 318, "Sem escala.", { c: CINZA });
    return svg(W, H, s);
  }
  function cenaCoifa(r) {
    var m = medidas(r), L = m.L * 100, b = m.b * 100, La = m.La * 100, ba = m.ba * 100, topo = 85, boca = topo + m.h * 100, sol = [], rot = [];
    function caixa(x0, z0, x1, z1, y0, y1, cor, grupo, op) { sol.push({ base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: y0, y1: y1, cor: cor, grupo: grupo, opacidade: op }); }
    caixa(-60, -40, L + 60, Math.max(b, ba) + 80, -6, 0, "#c9ced4", "solo");
    if (!m.ilha) caixa(-60, -20, L + 60, -2, 0, boca + 120, "#e5e0d8", "solo", 0.6);
    var az = m.ilha ? (b - ba) / 2 : 0;
    caixa((L - La) / 2, az, (L + La) / 2, az + ba, 0, topo, "#8a8f98", "aco");
    caixa(0, 0, L, b, boca, boca + 45, "#2b6cb0", "concreto", 0.55);
    var dd = (r.duto.d || r.duto.dSugerido) / 10, cz = m.ilha ? b / 2 : Math.max(dd / 2, b * 0.3);
    sol.push({ tipo: "cilindro", cx: L / 2, cz: cz, r: dd / 2, y0: boca + 45, y1: boca + 165, cor: "#9aa4ae", grupo: "aco" });
    rot.push({ x: L / 2, y: boca + 200, z: cz, texto: f0(r.total_m3h) + " m³/h", escala: 2.2, grupo: "solo" });
    return { solidos: sol, barras: [], cargas: [{ x: L / 2, y: boca - 5, z: cz, dir: [0, 1, 0], texto: "" }], rotulos: rot };
  }

  /* ---------------------------------------------------------------- REDE DE DUTOS */
  function arvoreDe(r) {
    var por = {}, raizes = [], i;
    r.trechos.forEach(function (t) { por["$" + t.nome] = { t: t, f: [] }; });
    for (i = 0; i < r.trechos.length; i++) { var t = r.trechos[i], no = por["$" + t.nome]; if (t.pai && por["$" + t.pai]) por["$" + t.pai].f.push(no); else raizes.push(no); }
    return raizes;
  }
  /* esquema: uma coluna por nível, uma linha por ponta; vermelho = caminho que define a pressão */
  function rede(r) {
    var raizes = arvoreDe(r), folha = 0, prof = 0, COL = 170, LIN = 46;
    function por(no, d) { prof = Math.max(prof, d); no.d = d; if (!no.f.length) { no.y = folha++; return; } no.f.forEach(function (x) { por(x, d + 1); }); no.y = (no.f[0].y + no.f[no.f.length - 1].y) / 2; }
    raizes.forEach(function (n) { por(n, 0); });
    var W = 90 + (prof + 1) * COL + 40, H = 40 + Math.max(1, folha) * LIN + 30, s = T(10, 18, "Rede de dutos (sem escala)", { b: 1, s: 13 });
    function Y(v) { return 52 + v * LIN; }
    function des(no, x0, y0) {
      var t = no.t, x1 = 70 + (no.d + 1) * COL, y = Y(no.y), crit = r.caminho.indexOf(t.nome) >= 0, cor = crit ? VERMELHO : AZUL, larg = Math.max(2, Math.min(9, t.De_mm / 80));
      s += '<polyline points="' + x0 + "," + y0.toFixed(1) + " " + x0 + "," + y.toFixed(1) + " " + x1 + "," + y.toFixed(1) + '" fill="none" stroke="' + cor + '" stroke-width="' + larg.toFixed(1) + '"/>';
      s += T(x0 + 8, y - 8, cortar(t.nome, 14) + " · " + t.medida, { b: 1 }) + T(x0 + 8, y + 15, f0(t.Q) + " m³/h · " + f1(t.v) + " m/s", { s: 10, c: CINZA });
      if (t.boca > 0) s += '<circle cx="' + x1 + '" cy="' + y.toFixed(1) + '" r="5" fill="#fff" stroke="' + cor + '" stroke-width="2"/>';
      no.f.forEach(function (x) { des(x, x1, y); });
    }
    raizes.forEach(function (n) { des(n, 62, Y(n.y)); });
    var yv = raizes.length ? Y(raizes[0].y) : 52;
    s += '<circle cx="40" cy="' + yv.toFixed(1) + '" r="20" fill="#dde1e6" stroke="#1d2733"/>' + T(40, yv + 4, "vent.", { a: "middle" });
    s += T(10, H - 8, "Ventilador: " + f0(r.total_m3h) + " m³/h · " + f0(r.dpTotal) + " Pa" + (r.motorCv ? " · motor " + String(r.motorCv).replace(".", ",") + " cv" : ""), { b: 1 });
    return svg(W, H, s);
  }
  /* 3D em planta: o ramo de maior vazão segue reto, os outros saem a 90°, ora para um lado, ora para o outro.
     É um arranjo ilustrativo: os comprimentos são os informados, o caminho na obra não vem do modelo */
  function cenaRede(r) {
    var sol = [], barras = [], rot = [], cargas = [], y = 300, raizes = arvoreDe(r);
    function seg(no, x, z, dx, dz) {
      var t = no.t, c = Math.max(60, t.L * 100), x1 = x + dx * c, z1 = z + dz * c;
      barras.push({ pontos: [[x, y, z], [x1, y, z1]], phi: t.De_mm, cor: r.caminho.indexOf(t.nome) >= 0 ? "#c0392b" : "#8fa9c4", grupo: "aco" });
      rot.push({ x: (x + x1) / 2, y: y + 55 + t.De_mm / 20, z: (z + z1) / 2, texto: placa(t.nome, t.medida, " "), escala: 3, grupo: "solo" });
      if (t.boca > 0) {
        sol.push({ base: [[x1 - 22, z1 - 22], [x1 + 22, z1 - 22], [x1 + 22, z1 + 22], [x1 - 22, z1 + 22]], y0: y - 45, y1: y - 10, cor: "#e9edf1", grupo: "solo" });
        cargas.push({ x: x1, y: y - 55, z: z1, dir: [0, -1, 0], texto: "" });
      }
      var fs = no.f.slice().sort(function (a, b) { return b.t.Q - a.t.Q; }), lado = 1;
      fs.forEach(function (ch, i) {
        if (i === 0 && !(t.boca > 0 && fs.length === 1)) seg(ch, x1, z1, dx, dz);
        else { seg(ch, x1, z1, -dz * lado, dx * lado); lado = -lado; }
      });
    }
    raizes.forEach(function (n, i) { if (i === 0) seg(n, 0, 0, 1, 0); else seg(n, 0, 0, 0, i % 2 ? 1 : -1); });
    sol.push({ base: [[-80, -40], [0, -40], [0, 40], [-80, 40]], y0: y - 40, y1: y + 40, cor: "#4a5568", grupo: "solo" });
    rot.push({ x: -40, y: y + 170, z: 0, texto: placa("Ventilador", f0(r.total_m3h) + " m³/h", " "), escala: 3, grupo: "solo" });
    return { solidos: sol, barras: barras, cargas: cargas, rotulos: rot };
  }

  /* ---------------------------------------------------------------- PISO RADIANTE */
  /* serpentina num quadrado de mesma área: n faixas ligadas ponta a ponta (esquema: o traçado na obra é do projeto) */
  function serpentina(x0, y0, lado, passos) {
    var p = [], i, dy = lado / passos;
    for (i = 0; i < passos; i++) { var y = y0 + dy * (i + 0.5), a = x0 + 6, b = x0 + lado - 6; p.push([i % 2 ? b : a, y], [i % 2 ? a : b, y]); }
    return p;
  }
  function faixas(amb, passo) { return Math.max(2, Math.min(40, Math.round(Math.sqrt(amb.area) / (passo / 100)))); }
  function piso(r) {
    var COL = 3, C = 180, W = COL * C + 20, linhas = Math.ceil(r.ambientes.length / COL), H = 34 + linhas * (C + 50), s = T(10, 18, "Piso radiante: serpentina por ambiente (esquema)", { b: 1, s: 13 });
    r.ambientes.forEach(function (a, i) {
      var x = 10 + (i % COL) * C, y = 34 + Math.floor(i / COL) * (C + 50), lado = C - 20, falha = a.q > a.qLim + 1e-6;
      s += ret(x, y, lado, lado, { f: "#f4f1ea" });
      s += '<polyline points="' + serpentina(x, y, lado, faixas(a, r.passo)).map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="none" stroke="' + (falha ? VERMELHO : LARANJA) + '" stroke-width="2"/>';
      s += T(x, y + lado + 16, cortar(a.nome, 22), { b: 1 }) + T(x, y + lado + 30, f0(a.q) + " W/m² · piso " + f1(a.tPiso) + " °C", { c: falha ? VERMELHO : "#1d2733" }) + T(x, y + lado + 43, a.circuitos + " circuito(s) de " + f0(a.comprimento) + " m", { s: 10, c: CINZA });
    });
    return svg(W, H, s);
  }
  function cenaPiso(r) {
    var sol = [], barras = [], rot = [], x = 0, z = 0, maior = 0, porLinha = Math.ceil(Math.sqrt(r.ambientes.length));
    r.ambientes.forEach(function (a, i) {
      var L = Math.sqrt(a.area) * 100;
      if (i && i % porLinha === 0) { x = 0; z += maior + 100; maior = 0; }
      sol.push({ base: [[x, z], [x + L, z], [x + L, z + L], [x, z + L]], y0: 0, y1: 10, cor: "#cfc9bd", grupo: "solo" });
      barras.push({ pontos: serpentina(x, z, L, faixas(a, r.passo)).map(function (p) { return [p[0], 14, p[1]]; }), phi: 40, cor: a.q > a.qLim + 1e-6 ? "#c0392b" : "#e67e22", grupo: "aco" });
      rot.push({ x: x + L / 2, y: 90, z: z + L / 2, texto: placa(a.nome, f0(a.q) + " W/m²", " · "), escala: 2, grupo: "solo" });
      x += L + 100; maior = Math.max(maior, L);
    });
    return { solidos: sol, barras: barras, cargas: [], rotulos: rot };
  }

  var VentDesenho = { piso: piso, cenaPiso: cenaPiso, rede: rede, cenaRede: cenaRede, coifa: coifa, cenaCoifa: cenaCoifa, barras: barras, cena: cena, itens: itens, _: { esc: esc, f0: f0, f1: f1, T: T, svg: svg, cortar: cortar } };
  global.VentDesenho = VentDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = VentDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
