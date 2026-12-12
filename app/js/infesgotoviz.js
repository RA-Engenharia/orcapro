/* =====================================================================
 * infesgotoviz.js — VISTAS DA REDE DE ESGOTO (INF-7, NativBIM Infra): mapa de cores (lamina y/D, tensao trativa, velocidade, profundidade) na planta com legenda, perfil longitudinal
 * do coletor e a rede na CENA 3D do BIM (tubo ENTERRADO pelo fundo calculado, PV com tampao na cota do terreno, raio-X). ES5. O calculo (limites, legenda, valores) e puro e testado
 * em Node (tools/test-infesgoto.js); desenharPlano e desenharPerfil usam so o contexto 2D recebido; cena3d so o THREE recebido (BIM.cenaApresentacao()).
 * A captura do mouse e o enquadramento sao os do js/infredeviz.js (mesma planta). Trecho FORA do criterio vai sempre em vermelho, qualquer que seja o mapa.
 * GANCHO DA FAMILIA DE PV: opc.criarPV(THREE, info) -> Object3D substitui o cilindro simples (a familia de PV de js/inffamilias.js, quando existir no ramo).
 * ===================================================================== */
(function (global) {
  "use strict";
  function V() { return global.InfRedeViz || (typeof require === "function" ? require("./infredeviz.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function f1(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c == null ? 1 : c)) / Math.pow(10, c == null ? 1 : c)).toFixed(c == null ? 1 : c).replace(".", ",") : "—"; }
  var MODOS = { lamina: { titulo: "Lâmina y/D (fim de plano)", un: "", dec: 2 }, tensao: { titulo: "Tensão trativa (início de plano)", un: "Pa", dec: 2 }, velocidade: { titulo: "Velocidade (fim de plano)", un: "m/s", dec: 2 }, profundidade: { titulo: "Profundidade do fundo (media)", un: "m", dec: 2 } };
  function valor(r, modo) {
    if (modo === "tensao") return r.hIni.tau; if (modo === "velocidade") return r.hFim.V; if (modo === "profundidade") return (r.profMont + r.profJus) / 2; return r.hFim.yD;
  }
  function limites(res, modo) {
    var mn = Infinity, mx = -Infinity; arr(res && res.listaTrechos).forEach(function (r) { var v = valor(r, modo); if (fin(v)) { if (v < mn) mn = v; if (v > mx) mx = v; } });
    if (!fin(mn)) { mn = 0; mx = 1; } if (mx - mn < 1e-9) mx = mn + 1; return { min: mn, max: mx };
  }
  function marcaCriterio(modo, crit) {
    crit = crit || {}; var m = [];
    if (modo === "lamina" && num(crit.yDmax, null) != null) m.push({ v: Number(crit.yDmax), rot: "max. " + f1(Number(crit.yDmax), 2) });
    if (modo === "tensao" && num(crit.tauMin, null) != null) m.push({ v: Number(crit.tauMin), rot: "min. " + f1(Number(crit.tauMin), 2) + " Pa" });
    if (modo === "velocidade" && num(crit.velMax, null) != null) m.push({ v: Number(crit.velMax), rot: "max. " + f1(Number(crit.velMax), 2) + " m/s" });
    if (modo === "profundidade" && num(crit.recobMin, null) != null) m.push({ v: Number(crit.recobMin), rot: "recob. min. " + f1(Number(crit.recobMin), 2) + " m" });
    return m;
  }
  function legenda(res, modo, crit) {
    var lim = limites(res, modo), z = V(), stops = [], i; for (i = 0; i <= 4; i++) stops.push({ f: i / 4, cor: z.rampa(i / 4) });
    var md = MODOS[modo] || MODOS.lamina;
    return { titulo: md.titulo, un: md.un, min: lim.min, max: lim.max, stops: stops, marcas: marcaCriterio(modo, crit).map(function (q) { return { v: q.v, rot: q.rot, f: (q.v - lim.min) / (lim.max - lim.min) }; }) };
  }
  function frac(v, lim) { return fin(v) ? Math.max(0, Math.min(1, (v - lim.min) / (lim.max - lim.min))) : 0; }

  /* vista: o enquadramento usa os PVs (x,z) como os nos da rede de agua */
  function vista(m, w, h, pad, extra) { return V().vista({ nos: arr(m && m.nos) }, w, h, pad, extra); }
  function capturar(m, v, px, py, opc) { return V().capturar({ nos: arr(m && m.nos) }, v, px, py, opc); }
  function trechoEm(m, v, px, py, raio) { return V().trechoEm({ nos: arr(m && m.nos), trechos: arr(m && m.trechos) }, v, px, py, raio); }


  /* ROTULOS SEM SOBREPOSICAO (regra RA: planta nao tem texto por cima de texto, de tubo ou de simbolo). O registro guarda as caixas de texto ja postas, os segmentos dos tubos e os
   * marcadores; rotular() testa cada posicao candidata (a lista que o chamador monta) e fica com a primeira livre; sem lugar perto, tenta mais longe e liga ao ponto por LINHA DE CHAMADA.
   * Sem posicao livre (planta lotada) usa a de menor cruzamento e conta em reg.falhas — o teste exige zero no cenario do loteamento. */
  function novoRegistro() {
    var reg = { caixas: [], segs: [], marc: [], falhas: 0 };
    function cx(a, b) { return a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0; }
    function segCaixa(sg, b) {
      var L = Math.sqrt(Math.pow(sg[2] - sg[0], 2) + Math.pow(sg[3] - sg[1], 2)), n = Math.max(2, Math.ceil(L / 2)), i, x, y;
      for (i = 0; i <= n; i++) { x = sg[0] + (sg[2] - sg[0]) * i / n; y = sg[1] + (sg[3] - sg[1]) * i / n; if (x > b.x0 + 1 && x < b.x1 - 1 && y > b.y0 + 1 && y < b.y1 - 1) return true; }
      return false;
    }
    function cruza(b) { var k = 0; reg.caixas.forEach(function (o) { if (cx(o, b)) k++; }); reg.marc.forEach(function (o) { if (cx(o, b)) k++; }); reg.segs.forEach(function (o) { if (segCaixa(o, b)) k++; }); return k; }
    function liderCruza(b, l) {   /* a linha de chamada tambem nao passa por cima de outro texto */
      var sg = [l[0], l[1], Math.max(b.x0, Math.min(b.x1, l[0])), Math.max(b.y0, Math.min(b.y1, l[1]))], k = 0; reg.caixas.forEach(function (o) { if (segCaixa(sg, o)) k++; }); return k;
    }
    reg.segmento = function (x0, y0, x1, y1) { reg.segs.push([x0, y0, x1, y1]); };
    reg.marcador = function (x, y, r) { reg.marc.push({ x0: x - r, y0: y - r, x1: x + r, y1: y + r }); };
    reg.cruza = cruza;
    /* gera(w, h) -> [{ x, y (centro da caixa), lider: [ax, ay] ou null }] em ordem de preferencia */
    reg.rotular = function (c, tx, gera, est) {
      est = est || {}; var fonte = est.fonte || "10px sans-serif", h = est.h || 11, w;
      c.font = fonte; w = (c.measureText ? c.measureText(tx).width : tx.length * 5.4) + 4;
      var cands = gera(w, h), melhor = null, mk = 1e9, i, p, b, k;
      for (i = 0; i < cands.length; i++) {
        p = cands[i]; b = { x0: p.x - w / 2, y0: p.y - h / 2, x1: p.x + w / 2, y1: p.y + h / 2, t: tx };
        k = cruza(b) + (p.lider ? 0.01 + liderCruza(b, p.lider) : 0); if (k < mk) { mk = k; melhor = { p: p, b: b }; } if (k < 0.5) break;
      }
      /* ⚠ 12/12/2026 (e2e-infui07 a 1280 px): na tela menor a planta aperta e as posições do chamador (até ~100 px) se esgotavam — o rótulo
         saía no lugar "menos ruim", POR CIMA de outro ("B2 1,02 m" sobre "BB2 0,4 ha"). Antes de desistir, tenta anéis mais afastados
         (130 a 260 px) com linha de chamada a partir do ponto de origem do rótulo; só conta falha se nem assim houver lugar livre. */
      if (mk >= 0.5 && cands.length) {
        var ref = null; for (i = 0; i < cands.length && !ref; i++) if (cands[i].lider) ref = cands[i].lider; if (!ref) ref = [cands[0].x, cands[0].y];
        var dirs2 = [[1, 0], [1, -1], [1, 1], [-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1]];
        [130, 165, 210, 260].some(function (g) { return dirs2.some(function (d) {
          var q = { x: ref[0] + d[0] * (g + w / 2), y: ref[1] + d[1] * (g + h / 2), lider: [ref[0], ref[1]] }, bb = { x0: q.x - w / 2, y0: q.y - h / 2, x1: q.x + w / 2, y1: q.y + h / 2, t: tx };
          var kk = cruza(bb) + 0.01 + liderCruza(bb, q.lider); if (kk < mk) { mk = kk; melhor = { p: q, b: bb }; } return kk < 0.5;
        }); });
      }
      if (!melhor) return null; if (mk >= 0.5) reg.falhas++;
      p = melhor.p; b = melhor.b; reg.caixas.push(b);
      c.save(); c.font = fonte; c.textAlign = "center"; c.textBaseline = "middle";
      if (p.lider) {
        var qx = Math.max(b.x0, Math.min(b.x1, p.lider[0])), qy = Math.max(b.y0, Math.min(b.y1, p.lider[1]));
        c.strokeStyle = "rgba(75,85,99,.8)"; c.lineWidth = 0.8; c.beginPath(); c.moveTo(p.lider[0], p.lider[1]); c.lineTo(qx, qy); c.stroke(); reg.segs.push([p.lider[0], p.lider[1], qx, qy]);
      }
      c.lineWidth = 3; c.strokeStyle = "rgba(247,244,238,.95)"; c.strokeText(tx, p.x, p.y + 0.5); c.fillStyle = est.cor || "#111"; c.fillText(tx, p.x, p.y + 0.5); c.restore();
      return b;
    };
    return reg;
  }
  /* posicoes ao redor de um ponto (aneis crescentes; do segundo em diante com linha de chamada) */
  function ao_redor(ax, ay, w, h) {
    var o = [], an = [8, 16, 30, 48, 72, 100], dirs = [[1, 0], [1, -1], [1, 1], [-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1]];
    an.forEach(function (g, a) { dirs.forEach(function (d) { o.push({ x: ax + d[0] * (g + w / 2), y: ay + d[1] * (g + h / 2) - (d[1] === 0 && d[0] !== 0 ? 0 : 0), lider: a >= 1 ? [ax, ay] : null }); }); });
    return o;
  }
  /* posicoes ao longo de um trecho A->B (tela): de cada lado, em varios pontos do comprimento; depois mais afastadas com linha de chamada */
  function ao_longo(A, B, w, h) {
    var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, o = [], ts = [0.5, 0.35, 0.65, 0.22, 0.78, 0.12, 0.88];
    var ext = Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2 + 4;
    [0, 14, 30, 52].forEach(function (extra, a) { ts.forEach(function (t) { [1, -1].forEach(function (sd) {
      var mx = A[0] + dx * t, my = A[1] + dy * t; o.push({ x: mx + nx * sd * (ext + extra), y: my + ny * sd * (ext + extra), lider: a >= 1 ? [mx, my] : null });
    }); }); });
    return o;
  }

  function seta(c, x0, y0, x1, y1, cor) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy); if (L < 30) return;
    var mx = (x0 + x1) / 2, my = (y0 + y1) / 2, ux = dx / L, uy = dy / L, s = 5.5;
    c.fillStyle = cor; c.beginPath(); c.moveTo(mx + ux * s, my + uy * s); c.lineTo(mx - ux * s - uy * s * 0.7, my - uy * s + ux * s * 0.7); c.lineTo(mx - ux * s + uy * s * 0.7, my - uy * s - ux * s * 0.7); c.closePath(); c.fill();
  }
  /* opc: { modo, sel:{no,trecho}, eixos, rotulos, pendente:{x,z}, de, aguas:[ [{x,z}] ] (rede de agua, fundo), conflitos:[{x,z}] } */
  function desenharPlano(c, m, res, v, opc) {
    opc = opc || {}; var modo = opc.modo || "lamina", z = V(), lim = res && res.ok ? limites(res, modo) : { min: 0, max: 1 }, ix = {};
    arr(m.nos).forEach(function (n, j) { ix[n.id] = j; });
    var reg = opc.registro || novoRegistro(), rotT = [], rotN = [];
    c.save();
    arr(opc.eixos).forEach(function (pol) {
      if (arr(pol).length < 2) return; c.strokeStyle = "rgba(120,120,120,.55)"; c.setLineDash([8, 5]); c.lineWidth = 1; c.beginPath();
      pol.forEach(function (q, j) { var s = z.paraTela(v, q.x, q.z); if (j) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.stroke(); c.setLineDash([]);
    });
    arr(opc.aguas).forEach(function (seg) { var A = z.paraTela(v, seg[0].x, seg[0].z), B = z.paraTela(v, seg[1].x, seg[1].z); c.strokeStyle = "rgba(30,100,200,.55)"; c.setLineDash([3, 4]); c.lineWidth = 2; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); c.setLineDash([]); });
    arr(m.trechos).forEach(function (t) {
      var a = m.nos[ix[t.de]], b = m.nos[ix[t.para]]; if (!a || !b) return;
      var A = z.paraTela(v, a.x, a.z), B = z.paraTela(v, b.x, b.z), r = res && res.ok ? res.trechos[String(t.id)] : null, cor = "#6b7280", fora = !!(r && r.fora);
      if (r) cor = z.rampa(frac(valor(r, modo), lim));
      var sel = opc.sel && opc.sel.trecho === t.id, esp = Math.max(2.5, Math.min(8, (t.diam || 150) / 40));
      c.lineCap = "round";
      if (fora) { c.strokeStyle = "#c00000"; c.lineWidth = esp + 4; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); }
      if (sel) { c.strokeStyle = "#f59e0b"; c.lineWidth = esp + 7; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke(); }
      c.strokeStyle = cor; c.lineWidth = esp; c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(B[0], B[1]); c.stroke();
      seta(c, A[0], A[1], B[0], B[1], "#111");
      reg.segmento(A[0], A[1], B[0], B[1]);
      if (opc.rotulos !== false && Math.abs(B[0] - A[0]) + Math.abs(B[1] - A[1]) > 80) rotT.push({ A: A, B: B, tx: "DN" + Math.round(t.diam) + " " + f1(t.decl * 100, 2) + "%", cor: fora ? "#c00000" : "#1f2937" });
    });
    arr(m.nos).forEach(function (n) {
      var s = z.paraTela(v, n.x, n.z), selN = opc.sel && opc.sel.no === n.id, info = res && res.ok ? res.nos[String(n.id)] : null, tipo = n.tipo || "pv";
      c.lineWidth = selN ? 3 : 1.5; c.strokeStyle = selN ? "#f59e0b" : "#111";
      if (tipo === "exutorio") { c.fillStyle = "#0f766e"; c.beginPath(); c.moveTo(s[0], s[1] - 9); c.lineTo(s[0] + 9, s[1] + 7); c.lineTo(s[0] - 9, s[1] + 7); c.closePath(); c.fill(); c.stroke(); }
      else if (tipo === "til" || tipo === "tl") { c.fillStyle = "#fff"; c.fillRect(s[0] - 4, s[1] - 4, 8, 8); c.strokeRect(s[0] - 4, s[1] - 4, 8, 8); }
      else { c.beginPath(); c.arc(s[0], s[1], selN ? 7 : 5.5, 0, Math.PI * 2); c.fillStyle = modo === "profundidade" && info ? z.rampa(frac(info.profundidade, lim)) : "#fff"; c.fill(); c.stroke(); }
      if (info && info.degraus.some(function (d) { return d.tuboQueda; })) { c.strokeStyle = "#c00000"; c.lineWidth = 2; c.beginPath(); c.arc(s[0], s[1], 9, 0, Math.PI * 2); c.stroke(); }
      reg.marcador(s[0], s[1], 10);
      if (opc.rotulos !== false) rotN.push({ s: s, tx: n.id + (info ? "  " + f1(info.profundidade, 2) + " m" : "") });
    });
    rotN.forEach(function (r) { reg.rotular(c, r.tx, function (w, h) { return ao_redor(r.s[0], r.s[1], w, h); }, { cor: "#111" }); });
    rotT.forEach(function (r) { reg.rotular(c, r.tx, function (w, h) { return ao_longo(r.A, r.B, w, h); }, { cor: r.cor }); });
    arr(opc.conflitos).forEach(function (q) { if (q.x == null) return; var s = z.paraTela(v, q.x, q.z); c.strokeStyle = "#c00000"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(s[0] - 7, s[1] - 7); c.lineTo(s[0] + 7, s[1] + 7); c.moveTo(s[0] + 7, s[1] - 7); c.lineTo(s[0] - 7, s[1] + 7); c.stroke(); });
    if (opc.pendente && opc.de != null && ix[opc.de] != null) {
      var a0 = m.nos[ix[opc.de]], A0 = z.paraTela(v, a0.x, a0.z), B0 = z.paraTela(v, opc.pendente.x, opc.pendente.z);
      c.strokeStyle = "#f59e0b"; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(A0[0], A0[1]); c.lineTo(B0[0], B0[1]); c.stroke(); c.setLineDash([]);
    }
    c.restore();
    return reg;
  }

  /* perfil do coletor no canvas: dados = InfEsgoto.perfil(...) */
  function desenharPerfil(c, w, h, dados, titulo) {
    c.save(); c.fillStyle = "#fff"; c.fillRect(0, 0, w, h);
    var ml = 84, mr = 28, mt = 28, mb = 56, pts = dados.pts, ymin = Infinity, ymax = -Infinity;
    pts.forEach(function (p) { ymin = Math.min(ymin, p.fundo, p.terreno); ymax = Math.max(ymax, p.terreno, p.topo); });
    ymin = Math.floor(ymin - 0.5); ymax = Math.ceil(ymax + 0.5); var L = Math.max(dados.extensao, 1), kx = (w - ml - mr) / L, ky = (h - mt - mb) / (ymax - ymin);
    function X(s) { return ml + s * kx; } function Y(y) { return h - mb - (y - ymin) * ky; }
    c.fillStyle = "#111"; c.font = "bold 12px sans-serif"; c.textAlign = "left"; c.fillText(titulo || "Perfil do coletor", ml, 16);
    c.strokeStyle = "#e2e8f0"; c.fillStyle = "#64748b"; c.font = "10px sans-serif"; c.textAlign = "right";
    var passo = Math.max(1, Math.ceil((ymax - ymin) / 8)), y;
    for (y = ymin; y <= ymax; y += passo) { c.beginPath(); c.moveTo(ml, Y(y)); c.lineTo(w - mr, Y(y)); c.stroke(); c.fillText(f1(y, 0), ml - 4, Y(y) + 3); }
    c.strokeStyle = "#8b6b3e"; c.lineWidth = 1.5; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(X(p.s), Y(p.terreno)); else c.moveTo(X(p.s), Y(p.terreno)); }); c.stroke();
    c.fillStyle = "rgba(100,116,139,.25)"; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(X(p.s), Y(p.topo)); else c.moveTo(X(p.s), Y(p.topo)); }); for (var k = pts.length - 1; k >= 0; k--) c.lineTo(X(pts[k].s), Y(pts[k].fundo)); c.closePath(); c.fill();
    c.strokeStyle = "#0f4c75"; c.lineWidth = 2; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(X(p.s), Y(p.fundo)); else c.moveTo(X(p.s), Y(p.fundo)); }); c.stroke();
    c.lineWidth = 1; c.strokeStyle = "#475569"; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(X(p.s), Y(p.topo)); else c.moveTo(X(p.s), Y(p.topo)); }); c.stroke();
    c.textAlign = "center"; c.fillStyle = "#111";
    dados.pvs.forEach(function (p, i) {
      var x = X(p.s); c.strokeStyle = "#111"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x, Y(p.cota)); c.lineTo(x, Y(Math.min(p.fundoSaida, p.fundoChegada == null ? p.fundoSaida : p.fundoChegada))); c.stroke();
      c.fillRect(x - 3, Y(p.cota) - 2, 6, 3);
      c.font = "bold 10px sans-serif"; c.fillText(p.id, x, h - mb + 12); c.font = "9px sans-serif"; c.fillText(f1(p.cota, 2), x, h - mb + 23); c.fillText(f1(p.fundoSaida, 2), x, h - mb + 33); c.fillText(f1(p.prof, 2) + " m", x, h - mb + 43);
    });
    c.textAlign = "left"; c.font = "9px sans-serif"; c.fillStyle = "#64748b"; c.fillText("CT", 6, h - mb + 23); c.fillText("CF", 6, h - mb + 33); c.fillText("Prof.", 6, h - mb + 43);
    c.restore();
  }

  /* ---------------------------------------------------------- cena 3D */
  /* controlador dos sólidos no mesmo formato do das linhas: atualizar(modo, crit) devolve os limites; a cor por resultado usa a rampa do mapa (fora do critério = vermelho) */
  function solidosCtrl(S, res, CS) {
    CS.envolver(S, { cor: function (r, modo) { var z = V(), md = modo || "lamina", lim = limites(res, md); return r.fora ? 0xc00000 : z.hex(frac(valor(r, md), lim)); } });
    S.atualizar = function (modo, crit) { S.definirModo(modo, crit); return limites(res, modo); };
    return S;
  }
  function cena3d(cena, m, res, opc) {
    opc = opc || {};
    var T = cena && cena.THREE, sc = cena && cena.scene;
    if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    if (!res || !res.ok) return { ok: false, motivo: "Calcule a rede antes de ver na cena 3D." };
    var CS = global.InfCenaSolidos;   /* INF-R2: peças sólidas em porte real (tubo oco, PV de anéis, tampão); as linhas ficam como opção "esquemático" */
    if (CS && opc.esquematico !== true) { var SS = (opc.sistemaSolidos === "dren" ? CS.drenagem : CS.esgoto)(cena, m, res, opc); if (SS && SS.ok) return solidosCtrl(SS, res, CS); }
    var exag = Math.max(1, num(opc.exag, 6)), raioX = opc.raioX !== false, g = new T.Group(), malhas = [], pvs = [], z = V();
    g.name = "inf-esgoto";
    arr(res.listaTrechos).forEach(function (r) {
      var a = res.nos[r.de], b = res.nos[r.para], D = r.diam / 1000;
      var A = new T.Vector3(a.x, r.cotaFundoMont + D / 2, a.z), B = new T.Vector3(b.x, r.cotaFundoJus + D / 2, b.z), d = new T.Vector3().subVectors(B, A), L = d.length(); if (!(L > 0)) return;
      var rad = Math.max(0.2, D / 2 * exag), geo = new T.CylinderGeometry(rad, rad, L, 10, 1, false), mat = new T.MeshBasicMaterial({ color: 0x888888 }), me = new T.Mesh(geo, mat); mat.depthTest = !raioX; me.renderOrder = raioX ? 999 : 0;
      me.position.copy(A).add(B).multiplyScalar(0.5); me.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.clone().normalize()); me.raycast = function () {}; me.userData.trecho = r.id; g.add(me); malhas.push({ me: me, r: r });
    });
    arr(res.listaNos).forEach(function (n) {
      var prof = Math.max(0.3, n.profundidade), obj;
      if (typeof opc.criarPV === "function") obj = opc.criarPV(T, n);
      if (!obj) {   /* cilindro simples: corpo do PV (da cota do terreno ao fundo) e tampao escuro na cota do terreno */
        var raio = n.tipo === "pv" ? 0.6 : 0.3, cor = n.tipo === "exutorio" ? 0x0f766e : 0xffffff;
        obj = new T.Group();
        var corpo = new T.Mesh(new T.CylinderGeometry(raio, raio, prof, 14, 1, false), new T.MeshBasicMaterial({ color: cor })); corpo.position.set(n.x, n.cota - prof / 2, n.z); corpo.material.depthTest = !raioX; corpo.renderOrder = raioX ? 1000 : 0; corpo.raycast = function () {}; obj.add(corpo);
        var tampa = new T.Mesh(new T.CylinderGeometry(raio * 0.8, raio * 0.8, 0.08, 14, 1, false), new T.MeshBasicMaterial({ color: 0x222222 })); tampa.position.set(n.x, n.cota + 0.04, n.z); tampa.raycast = function () {}; obj.add(tampa);
        pvs.push({ me: corpo, n: n });
      }
      g.add(obj);
    });
    sc.add(g);
    function cor(r, modo, lim, crit) { return r.fora ? 0xc00000 : z.hex(frac(valor(r, modo), lim)); }
    return {
      ok: true, grupo: g,
      raioX: function (on) { raioX = !!on; malhas.concat(pvs).forEach(function (o) { o.me.material.depthTest = !raioX; o.me.renderOrder = raioX ? 999 : 0; if (o.me.material.needsUpdate !== undefined) o.me.material.needsUpdate = true; }); },
      atualizar: function (modo, crit) { var lim = limites(res, modo); malhas.forEach(function (o) { o.me.material.color.setHex(cor(o.r, modo, lim, crit)); }); return lim; },
      destruir: function () { sc.remove(g); g.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); }
    };
  }
  var Viz = { VERSAO: 1, MODOS: MODOS, valor: valor, limites: limites, legenda: legenda, vista: vista, capturar: capturar, trechoEm: trechoEm, desenharPlano: desenharPlano, novoRegistro: novoRegistro, aoRedor: ao_redor, aoLongo: ao_longo, desenharPerfil: desenharPerfil, cena3d: cena3d, solidosCtrl: solidosCtrl };
  global.InfEsgotoViz = Viz;
  if (typeof module !== "undefined" && module.exports) module.exports = Viz;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
