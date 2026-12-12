/* =====================================================================
 * infredeviz.js — VISTAS DA REDE DE AGUA (INF-8, NativBIM Infra): mapa de cores de pressao e de velocidade, legenda, enquadramento da planta, captura (snap) do mouse e a rede
 * na CENA 3D do BIM (tubo ENTERRADO na profundidade informada). ES5. A parte de calculo (rampa, legenda, enquadramento, captura, tabelas) e pura e testada em Node
 * (tools/test-infredeviz.js); desenharPlano usa so o contexto 2D recebido e cena3d so o THREE recebido (BIM.cenaApresentacao()).
 *   InfRedeViz.rampa(t) -> "rgb(r,g,b)" (t em 0..1, paleta sequencial perceptual: baixo = roxo escuro, alto = amarelo)
 *   InfRedeViz.limites(m, sim, modo, k) -> { min, max, un }      modo: "pressao" | "velocidade"
 *   InfRedeViz.legenda(modo, lim, crit) -> { titulo, un, min, max, stops:[{ f, cor }], marcas:[{ v, rot }] }
 *   InfRedeViz.vista(m, w, h, pad) / paraTela / paraMundo / capturar(m, v, px, py, opc) / desenharPlano(ctx, m, sim, v, opc) / cena3d(cena, m, sim, opc)
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function f1(v) { return fin(v) ? (Math.round(v * 10) / 10).toFixed(1).replace(".", ",") : "—"; }

  var PARADAS = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
  function rgb(t) {
    t = fin(t) ? Math.max(0, Math.min(1, t)) : 0;
    var x = t * (PARADAS.length - 1), i = Math.min(PARADAS.length - 2, Math.floor(x)), f = x - i, a = PARADAS[i], b = PARADAS[i + 1];
    return [Math.round(a[0] + (b[0] - a[0]) * f), Math.round(a[1] + (b[1] - a[1]) * f), Math.round(a[2] + (b[2] - a[2]) * f)];
  }
  function rampa(t) { var c = rgb(t); return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")"; }
  function hex(t) { var c = rgb(t); return (c[0] << 16) | (c[1] << 8) | c[2]; }

  /* limites do mapa no instante k: pressao nas JUNCOES, velocidade nos TUBOS (sem bomba/valvula) */
  function limites(m, sim, modo, k) {
    var p = sim && sim.passos ? sim.passos[Math.max(0, Math.min(sim.passos.length - 1, k | 0))] : null, mn = Infinity, mx = -Infinity, i, v;
    if (!p) return { min: 0, max: 1, un: modo === "velocidade" ? "m/s" : "mca" };
    if (modo === "velocidade") {
      arr(m.trechos).forEach(function (t, j) { if (t.tipo === "tubo") { v = Math.abs(p.velocidade[j]); if (fin(v)) { if (v < mn) mn = v; if (v > mx) mx = v; } } });
    } else {
      arr(m.nos).forEach(function (n, j) { if (n.tipo === "juncao") { v = p.pressao[j]; if (fin(v)) { if (v < mn) mn = v; if (v > mx) mx = v; } } });
    }
    if (!fin(mn)) { mn = 0; mx = 1; }
    if (mx - mn < 1e-9) mx = mn + 1;
    return { min: mn, max: mx, un: modo === "velocidade" ? "m/s" : "mca" };
  }
  function frac(v, lim) { return fin(v) ? (v - lim.min) / (lim.max - lim.min) : 0; }
  function legenda(modo, lim, crit) {
    crit = crit || {};
    var stops = [], i, marcas = [], c = modo === "velocidade" ? { a: num(crit.velMin, null), b: num(crit.velMax, null) } : { a: num(crit.pMin, null), b: num(crit.pMax, null) };
    for (i = 0; i <= 4; i++) stops.push({ f: i / 4, cor: rampa(i / 4) });
    if (c.a != null) marcas.push({ v: c.a, rot: (modo === "velocidade" ? "mín. " : "mín. ") + f1(c.a) });
    if (c.b != null) marcas.push({ v: c.b, rot: "máx. " + f1(c.b) });
    return { titulo: modo === "velocidade" ? "Velocidade" : "Pressão", un: lim.un, min: lim.min, max: lim.max, stops: stops, marcas: marcas.map(function (q) { return { v: q.v, rot: q.rot, f: (q.v - lim.min) / (lim.max - lim.min) }; }) };
  }
  /* fora do criterio informado (so se ha criterio) */
  function foraNo(v, crit) { crit = crit || {}; var a = num(crit.pMin, null), b = num(crit.pMax, null); return fin(v) && ((a != null && v < a) || (b != null && v > b)); }
  function foraTr(v, crit) { crit = crit || {}; var a = num(crit.velMin, null), b = num(crit.velMax, null); return fin(v) && ((a != null && v < a) || (b != null && v > b)); }

  /* ---------------------------------------------------------- planta */
  function vista(m, w, h, pad, extra) {   /* extra = [x0,z0,x1,z1] a manter no quadro (ex.: a extensao do terreno) */
    pad = pad == null ? 36 : pad;
    var x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    arr(m && m.nos).forEach(function (n) { if (fin(n.x) && fin(n.z)) { if (n.x < x0) x0 = n.x; if (n.x > x1) x1 = n.x; if (n.z < z0) z0 = n.z; if (n.z > z1) z1 = n.z; } });
    if (extra && extra.length === 4 && extra.every(fin)) { x0 = Math.min(x0, extra[0]); z0 = Math.min(z0, extra[1]); x1 = Math.max(x1, extra[2]); z1 = Math.max(z1, extra[3]); }
    if (!fin(x0)) { x0 = -50; x1 = 50; z0 = -50; z1 = 50; }
    var dx = Math.max(x1 - x0, 20), dz = Math.max(z1 - z0, 20), k = Math.min((w - 2 * pad) / dx, (h - 2 * pad) / dz);
    if (!(k > 0)) k = 1;
    return { k: k, ox: x0 - (w / k - dx) / 2, oz: z0 - (h / k - dz) / 2, w: w, h: h, pad: pad };
  }
  function paraTela(v, x, z) { return [(x - v.ox) * v.k, (z - v.oz) * v.k]; }
  function paraMundo(v, px, py) { return [px / v.k + v.ox, py / v.k + v.oz]; }
  function projeta(pol, x, z) {   /* ponto mais proximo de uma polilinha [{x,z}] */
    var best = null, i;
    for (i = 0; i + 1 < pol.length; i++) {
      var ax = pol[i].x, az = pol[i].z, bx = pol[i + 1].x, bz = pol[i + 1].z, dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((x - ax) * dx + (z - az) * dz) / L2 : 0;
      t = Math.max(0, Math.min(1, t));
      var qx = ax + dx * t, qz = az + dz * t, d = Math.sqrt((x - qx) * (x - qx) + (z - qz) * (z - qz));
      if (!best || d < best.d) best = { x: qx, z: qz, d: d };
    }
    return best;
  }
  /* captura do mouse (px,py em pixels): no existente (raio px) > eixo de rua (raio px, o ponto fica SOBRE o eixo) > livre. opc: { raio, eixos:[[{x,z}]], grade } */
  function capturar(m, v, px, py, opc) {
    opc = opc || {};
    var raio = num(opc.raio, 12), w = paraMundo(v, px, py), best = null;
    arr(m.nos).forEach(function (n) { var q = paraTela(v, n.x, n.z), d = Math.sqrt((q[0] - px) * (q[0] - px) + (q[1] - py) * (q[1] - py)); if (d <= raio && (!best || d < best.d)) best = { d: d, no: n }; });
    if (best) return { tipo: "no", noId: best.no.id, x: best.no.x, z: best.no.z };
    var eb = null;
    arr(opc.eixos).forEach(function (pol, ie) { var q = projeta(arr(pol), w[0], w[1]); if (q && q.d * v.k <= raio && (!eb || q.d < eb.d)) eb = { d: q.d, x: q.x, z: q.z, eixo: ie }; });
    if (eb) return { tipo: "eixo", x: eb.x, z: eb.z, eixo: eb.eixo };
    var g = num(opc.grade, 0);
    if (g > 0) return { tipo: "livre", x: Math.round(w[0] / g) * g, z: Math.round(w[1] / g) * g };
    return { tipo: "livre", x: w[0], z: w[1] };
  }
  /* trecho mais proximo do clique (para selecionar) */
  function trechoEm(m, v, px, py, raio) {
    var ix = {}, best = null; arr(m.nos).forEach(function (n) { ix[n.id] = n; });
    arr(m.trechos).forEach(function (t) {
      var a = ix[t.de], b = ix[t.para]; if (!a || !b) return;
      var A = paraTela(v, a.x, a.z), B = paraTela(v, b.x, b.z), q = projeta([{ x: A[0], z: A[1] }, { x: B[0], z: B[1] }], px, py);
      if (q && q.d <= num(raio, 8) && (!best || q.d < best.d)) best = { d: q.d, id: t.id };
    });
    return best ? best.id : null;
  }

  function seta(c, x0, y0, x1, y1, cor) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy); if (L < 26) return;
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, ux = dx / L, uy = dy / L, s = 5;
    c.fillStyle = cor; c.beginPath(); c.moveTo(mx + ux * s, my + uy * s); c.lineTo(mx - ux * s - uy * s * 0.7, my - uy * s + ux * s * 0.7); c.lineTo(mx - ux * s + uy * s * 0.7, my - uy * s - ux * s * 0.7); c.closePath(); c.fill();
  }
  /* desenha a planta: tubos coloridos pelo modo, nos, reservatorios, rotulos; opc: { modo, k (instante), crit, sel:{no,trecho}, rotulos:bool, eixos, lim, pendente:{x,z}(rubber band) } */
  function desenharPlano(c, m, sim, v, opc) {
    opc = opc || {};
    var modo = opc.modo || "pressao", k = opc.k | 0, p = sim && sim.passos ? sim.passos[Math.max(0, Math.min(sim.passos.length - 1, k))] : null, lim = opc.lim || limites(m, sim, modo, k), ix = {}, i;
    arr(m.nos).forEach(function (n, j) { ix[n.id] = j; });
    c.save();
    arr(opc.eixos).forEach(function (pol) {   /* eixos de rua (referencia) */
      if (arr(pol).length < 2) return; c.strokeStyle = "rgba(120,120,120,.55)"; c.setLineDash([8, 5]); c.lineWidth = 1; c.beginPath();
      pol.forEach(function (q, j) { var s = paraTela(v, q.x, q.z); if (j) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.stroke(); c.setLineDash([]);
    });
    arr(m.trechos).forEach(function (t, j) {
      var a = m.nos[ix[t.de]], b = m.nos[ix[t.para]]; if (!a || !b) return;
      var A = paraTela(v, a.x, a.z), B = paraTela(v, b.x, b.z), cor = "#6b7280", fora = false, val = null;
      if (p) {
        if (modo === "velocidade") { val = Math.abs(p.velocidade[j]); cor = t.tipo === "tubo" ? rampa(frac(val, lim)) : "#6b7280"; fora = t.tipo === "tubo" && foraTr(val, opc.crit); }
        else { var pa = p.pressao[ix[t.de]], pb = p.pressao[ix[t.para]]; val = pa != null && pb != null ? (pa + pb) / 2 : (pa != null ? pa : pb); cor = val != null && t.tipo === "tubo" ? rampa(frac(val, lim)) : "#6b7280"; fora = t.tipo === "tubo" && (foraNo(pa, opc.crit) || foraNo(pb, opc.crit)); }
      }
      var sel = opc.sel && opc.sel.trecho === t.id;
      c.lineCap = "round";
      if (fora) { c.strokeStyle = "#c00000"; c.lineWidth = Math.max(3, (t.diam || 100) / 25) + 3; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); }
      if (sel) { c.strokeStyle = "#f59e0b"; c.lineWidth = Math.max(3, (t.diam || 100) / 25) + 6; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); }
      c.strokeStyle = cor; c.lineWidth = Math.max(2.5, Math.min(9, (t.diam || 100) / 25)); if (t.tipo !== "tubo") c.setLineDash([2, 3]);
      c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.setLineDash([]);
      if (p && p.vazao && t.tipo === "tubo" && Math.abs(p.vazao[j]) > 1e-9) { if (p.vazao[j] >= 0) seta(c, A[0], A[1], B[0], B[1], "#111"); else seta(c, B[0], B[1], A[0], A[1], "#111"); }
      if (opc.rotulos !== false && t.tipo === "tubo" && Math.abs(B[0] - A[0]) + Math.abs(B[1] - A[1]) > 70) {
        c.fillStyle = "#1f2937"; c.font = "10px sans-serif"; c.textAlign = "center"; c.fillText("DN" + Math.round(t.diam), (A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 6);
      }
    });
    arr(m.nos).forEach(function (n, j) {
      var s = paraTela(v, n.x, n.z), pr = p ? p.pressao[j] : null, selN = opc.sel && opc.sel.no === n.id;
      if (n.tipo === "juncao") {
        var fora = foraNo(pr, opc.crit);
        c.beginPath(); c.arc(s[0], s[1], selN ? 7 : 5, 0, Math.PI * 2); c.fillStyle = pr != null && modo === "pressao" ? rampa(frac(pr, lim)) : "#fff"; c.fill();
        c.lineWidth = fora ? 2.5 : 1.2; c.strokeStyle = fora ? "#c00000" : (selN ? "#f59e0b" : "#111"); c.stroke();
      } else {
        c.fillStyle = n.tipo === "tanque" ? "#1d4ed8" : "#0f766e"; c.strokeStyle = selN ? "#f59e0b" : "#111"; c.lineWidth = selN ? 3 : 1.5;
        if (n.tipo === "tanque") { c.fillRect(s[0] - 8, s[1] - 8, 16, 16); c.strokeRect(s[0] - 8, s[1] - 8, 16, 16); }
        else { c.beginPath(); c.moveTo(s[0], s[1] - 9); c.lineTo(s[0] + 9, s[1] + 7); c.lineTo(s[0] - 9, s[1] + 7); c.closePath(); c.fill(); c.stroke(); }
      }
      if (opc.rotulos !== false) {
        c.fillStyle = "#111"; c.font = "10px sans-serif"; c.textAlign = "left";
        c.fillText(n.id + (pr != null && n.tipo === "juncao" ? "  " + f1(pr) : ""), s[0] + 8, s[1] - 7);
      }
    });
    if (opc.pendente && opc.de != null && ix[opc.de] != null) {
      var a0 = m.nos[ix[opc.de]], A0 = paraTela(v, a0.x, a0.z), B0 = paraTela(v, opc.pendente.x, opc.pendente.z);
      c.strokeStyle = "#f59e0b"; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(A0[0], A0[1]); c.lineTo(B0[0], B0[1]); c.stroke(); c.setLineDash([]);
    }
    c.restore();
  }

  /* ---------------------------------------------------------- tabelas (as mesmas linhas da tela e dos testes) */
  function tabelaNos(m, sim, k) {
    var p = sim && sim.passos ? sim.passos[Math.max(0, Math.min(sim.passos.length - 1, k | 0))] : null;
    return arr(m.nos).map(function (n, j) { return { id: n.id, tipo: n.tipo, cota: n.cota, demanda: n.tipo === "juncao" ? n.demanda : null, carga: p ? p.carga[j] : null, pressao: p ? p.pressao[j] : null }; });
  }
  function tabelaTrechos(m, sim, k) {
    var p = sim && sim.passos ? sim.passos[Math.max(0, Math.min(sim.passos.length - 1, k | 0))] : null;
    return arr(m.trechos).map(function (t, j) { return { id: t.id, de: t.de, para: t.para, tipo: t.tipo, diam: t.diam, comp: t.comp, material: t.material || "", vazao: p ? p.vazao[j] : null, velocidade: p ? p.velocidade[j] : null, perda: p ? p.perda[j] : null, gradiente: p ? p.gradiente[j] : null, status: p ? p.status[j] : null }; });
  }

  /* ---------------------------------------------------------- cena 3D (THREE da cena do BIM): tubo enterrado, no no solo, risers ate o tubo */
  /* controlador dos sólidos da rede de água: atualizar(k, modo, crit) pinta o tubo pela pressão (média dos nós) ou pela velocidade, como nas linhas */
  function solidosAgua(S, m, sim, CS) {
    var ix = {}, kAtual = 0, lim = null; arr(m.nos).forEach(function (n, j) { ix[n.id] = j; });
    CS.envolver(S, { cor: function (t, modo, crit) {
      var j = arr(m.trechos).indexOf(t), p = sim && sim.passos ? sim.passos[Math.max(0, Math.min(sim.passos.length - 1, kAtual | 0))] : null; if (!p || j < 0 || t.tipo !== "tubo") return null;
      if (modo === "velocidade") { var vv = Math.abs(p.velocidade[j]); return foraTr(vv, crit) ? 0xc00000 : hex(frac(vv, lim)); }
      var pa = p.pressao[ix[t.de]], pb = p.pressao[ix[t.para]], pm = pa != null && pb != null ? (pa + pb) / 2 : (pa != null ? pa : pb); return foraNo(pa, crit) || foraNo(pb, crit) ? 0xc00000 : hex(frac(pm, lim)); } });
    S.atualizar = function (k, modo, crit) { kAtual = k; lim = limites(m, sim, modo, k); S.definirModo(modo, crit); return lim; };
    return S;
  }
  function cena3d(cena, m, sim, opc) {
    opc = opc || {};
    var T = cena && cena.THREE, sc = cena && cena.scene;
    if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    var CS = global.InfCenaSolidos;   /* INF-R2: tubo oco (PVC azul, PEAD, ferro), conexões, registros e reservatório em porte real; linhas só com opc.esquematico */
    if (CS && opc.esquematico !== true) { var SS = CS.agua(cena, m, { prof: opc.prof, terreno: opc.terreno, raioX: opc.raioX, espParede: opc.espParede }); if (SS && SS.ok) return solidosAgua(SS, m, sim, CS); }
    var prof = num(opc.prof, 1.2), exag = Math.max(1, num(opc.exag, 8)), raioX = opc.raioX !== false, g = new T.Group(), ix = {}, malhas = [], nosM = [], i;
    g.name = "inf-rede"; arr(m.nos).forEach(function (n, j) { ix[n.id] = j; });
    function y(n) { return n.tipo === "juncao" ? n.cota - prof : n.cota; }   /* reservatorio/tanque na cota informada */
    arr(m.trechos).forEach(function (t, j) {
      var a = m.nos[ix[t.de]], b = m.nos[ix[t.para]]; if (!a || !b) return;
      var A = new T.Vector3(a.x, y(a), a.z), B = new T.Vector3(b.x, y(b), b.z), d = new T.Vector3().subVectors(B, A), L = d.length(); if (!(L > 0)) return;
      var r = Math.max(0.25, (num(t.diam, 100) / 2000) * exag);
      var geo = new T.CylinderGeometry(r, r, L, 10, 1, false), mat = new T.MeshBasicMaterial({ color: 0x888888 }), me = new T.Mesh(geo, mat); mat.depthTest = !raioX; me.renderOrder = raioX ? 999 : 0;
      me.position.copy(A).add(B).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize());
      me.raycast = function () {}; me.userData.trecho = j; g.add(me); malhas.push({ me: me, j: j, tipo: t.tipo });
    });
    arr(m.nos).forEach(function (n, j) {
      var r = n.tipo === "juncao" ? 1.0 : 3.0, geo = n.tipo === "juncao" ? new T.SphereGeometry(r, 12, 8) : new T.BoxGeometry(r * 2, r * 2, r * 2), mat = new T.MeshBasicMaterial({ color: n.tipo === "juncao" ? 0xffffff : (n.tipo === "tanque" ? 0x1d4ed8 : 0x0f766e) }), me = new T.Mesh(geo, mat);
      me.position.set(n.x, y(n), n.z); me.raycast = function () {}; me.material.depthTest = !raioX; me.renderOrder = raioX ? 1000 : 0; g.add(me); nosM.push({ me: me, j: j, tipo: n.tipo });
      if (n.tipo === "juncao") {   /* riser do solo ate o tubo */
        var pts = [new T.Vector3(n.x, n.cota, n.z), new T.Vector3(n.x, n.cota - prof, n.z)], lg = new T.BufferGeometry().setFromPoints(pts), ln = new T.Line(lg, new T.LineBasicMaterial({ color: 0x444444 })); ln.raycast = function () {}; g.add(ln);
      }
    });
    sc.add(g);
    var ctrl = {
      ok: true, grupo: g,
      /* raio-X: o tubo enterrado aparece por dentro do terreno (sem teste de profundidade); desligado, o terreno esconde o que esta abaixo */
      raioX: function (on) { raioX = !!on; malhas.concat(nosM).forEach(function (o) { o.me.material.depthTest = !raioX; o.me.renderOrder = raioX ? 999 : 0; if (o.me.material.needsUpdate !== undefined) o.me.material.needsUpdate = true; }); },
      atualizar: function (k, modo, crit) {
        var p = sim && sim.passos ? sim.passos[Math.max(0, Math.min(sim.passos.length - 1, k | 0))] : null, lim = limites(m, sim, modo, k);
        malhas.forEach(function (o) {
          var t = m.trechos[o.j], c = 0x888888;
          if (p && t.tipo === "tubo") {
            if (modo === "velocidade") { var vv = Math.abs(p.velocidade[o.j]); c = foraTr(vv, crit) ? 0xc00000 : hex(frac(vv, lim)); }
            else { var pa = p.pressao[ix[t.de]], pb = p.pressao[ix[t.para]], pm = pa != null && pb != null ? (pa + pb) / 2 : (pa != null ? pa : pb); c = foraNo(pa, crit) || foraNo(pb, crit) ? 0xc00000 : hex(frac(pm, lim)); }
          }
          o.me.material.color.setHex(c);
        });
        nosM.forEach(function (o) { if (o.tipo === "juncao" && p) { var pr = p.pressao[o.j]; o.me.material.color.setHex(foraNo(pr, crit) ? 0xc00000 : (modo === "pressao" ? hex(frac(pr, lim)) : 0xffffff)); } });
        return lim;
      },
      destruir: function () { sc.remove(g); g.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); }
    };
    return ctrl;
  }

  var Viz = { VERSAO: 1, rampa: rampa, hex: hex, limites: limites, legenda: legenda, foraNo: foraNo, foraTr: foraTr, vista: vista, paraTela: paraTela, paraMundo: paraMundo, capturar: capturar, trechoEm: trechoEm, projeta: projeta,
    desenharPlano: desenharPlano, tabelaNos: tabelaNos, tabelaTrechos: tabelaTrechos, cena3d: cena3d };
  global.InfRedeViz = Viz;
  if (typeof module !== "undefined" && module.exports) module.exports = Viz;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
