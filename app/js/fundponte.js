/* =====================================================================
 * fundponte.js — a PONTE entre o modelo BIM / cálculo da superestrutura e os motores de fundação. Motor PURO (ES5).
 *
 *   FundPonte.pilaresDoModelo(estado)            → pilares de concreto (centro, giro, seção, cota da base)
 *   FundPonte.pilarSob(pilares, x, z)            → o pilar sobre a fundação (até 50 cm do centro)
 *   FundPonte.cargasDoCalculo(an, pilarId, AA)   → reações CARACTERÍSTICAS e PERMANENTES na base do pilar (ConcAnalise)
 *   FundPonte.opSapata(res, onde) / opBloco      → a op {op:"fundacao"} que põe a peça calculada no modelo (metros)
 *   FundPonte.doisPilaresDoModelo / cargasDoisPilares / paredeDoModelo / cargaDaParede / opsCorrida / opsDivisa / opsAssociada
 *       → o mesmo para sapata corrida, de divisa (com a viga, como baldrame) e associada
 *
 * ⚠ Sinais: reação para cima = compressão. eu/ew = excentricidade do ponto de aplicação da resultante NO TOPO da
 *   fundação, nos eixos locais do pilar; HA/HB = força horizontal que o pilar aplica na fundação, no mesmo sinal.
 *   Assim a excentricidade na base é (MA + HA·h)/N, como o motor faz. Vento e desaprumo NÃO entram (aviso).
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  var PERMANENTES = ["PP", "REV", "ALV"];

  function pilaresDoModelo(estado) {
    return arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "pilar" && c.ativo !== false; }).map(function (c, i) {
      var base = c.basePilar != null ? num(c.basePilar, 0) : num(c.cy, 0) - num(c.altura, 0) / 2;
      /* comp = lado ao longo de u (rotY), esp = o outro (a mesma leitura do js/concmodelo.js) */
      return { id: String(c.id), marca: c.marca || "P" + (i + 1), cx: num(c.cx, 0), cz: num(c.cz, 0), rotY: num(c.rotY, 0), apCm: r2(num(c.comprimento, 0.2) * 100), bpCm: r2(num(c.espessura, 0.2) * 100), base: base };
    });
  }
  function pilarSob(pilares, x, z) {
    var melhor = null;
    arr(pilares).forEach(function (p) { var d = Math.sqrt(Math.pow(p.cx - x, 2) + Math.pow(p.cz - z, 2)); if (d <= 0.5 && (!melhor || d < melhor.d || (d === melhor.d && p.base < melhor.p.base))) melhor = { p: p, d: d }; });
    return melhor ? melhor.p : null;
  }

  /* roda só duas combinações a mais no mesmo modelo: tudo com fator 1 (característica) e só as permanentes */
  function cargasDoCalculo(an, pilarId, AA) {
    AA = AA || dep("AcoAnalise", "./acoanalise.js");
    var m = an && an.modelo, peca = m && m.pecas && m.pecas.pilares && m.pecas.pilares[pilarId];
    if (!an || an.ok === false || !m || !an.cargas || !AA) return { ok: false, motivo: "Rode o Calcular estrutura antes de puxar as cargas." };
    if (!peca) return { ok: false, motivo: "Este pilar não entrou no último cálculo." };
    if (!arr(m.apoios).some(function (a) { return a.no === peca.ni; })) return { ok: false, motivo: "A base deste pilar não é um apoio no cálculo (ele nasce em viga ou em outro pilar)." };
    var modelo = m.modelo("bruta"), casos = an.cargas.casos;
    modelo.casos = casos.map(function (c) { return { id: c.id, nome: c.nome, cargas: c.cargas }; });
    var car = {}, perm = {};
    casos.forEach(function (c) { car[c.id] = 1; if (PERMANENTES.indexOf(c.id) >= 0) perm[c.id] = 1; });
    var sol = AA.analisar(modelo, { combinacoes: [{ id: "CAR", fatores: car }, { id: "PERM", fatores: perm }], estacoes: 2 });
    if (!sol.ok) return { ok: false, motivo: sol.motivo || "a análise falhou" };
    function base(id) {
      var rs = sol.combinacoes && sol.combinacoes[id], R = rs && rs.reacoes && rs.reacoes[peca.ni];
      if (!R) return null;
      var N = R[1], cr = Math.cos(peca.rotY), sr = Math.sin(peca.rotY);
      if (!(N > 0)) return { N: N };
      var ex = R[5] / N, ez = -R[3] / N, Hx = -R[0], Hz = -R[2];
      return { N: N, eu: ex * cr - ez * sr, ew: ex * sr + ez * cr, Hu: Hx * cr - Hz * sr, Hw: Hx * sr + Hz * cr };
    }
    var c = base("CAR"), p = base("PERM");
    if (!c) return { ok: false, motivo: "O cálculo não devolveu a reação deste pilar." };
    if (!(c.N > 0)) return { ok: false, motivo: "A base do pilar está sob tração: sapata não resolve." };
    var out = { ok: true, N: r2(c.N), MA: r2(c.N * c.eu), MB: r2(c.N * c.ew), HA: r2(c.Hu), HB: r2(c.Hw), Ng: p && p.N > 0 ? r2(p.N) : null, MgA: p && p.N > 0 ? r2(p.N * p.eu) : null, MgB: p && p.N > 0 ? r2(p.N * p.ew) : null,
      avisos: ["Cargas características do cálculo do concreto (pilar " + (peca.marca || pilarId) + "). Vento e desaprumo não entram: some o que for o caso."] };
    return out;
  }

  /* onde = { id (fundação existente, ou null), x, z, giroGraus, base (cota do topo), fck } */
  function opSapata(res, onde) {
    if (!res || !res.dims) return null;
    var BF = dep("BimFundacao", "./bimfundacao.js"), d = res.dims, mesa = 3, o = onde || {};
    var campos = { tipoFundacao: "sapata", largura: d.A / 100, comprimento: d.B / 100, altura: d.h / 100, alturaBase: d.h0 / 100, larguraTopo: (d.ap + 2 * mesa) / 100, comprimentoTopo: (d.bp + 2 * mesa) / 100,
      lastro: d.lastro / 100, taxaAco: res.quantitativos && res.quantitativos.taxaKgM3 != null ? Math.round(res.quantitativos.taxaKgM3 * 10) / 10 : null, fck: o.fck };
    ["x", "z", "base"].forEach(function (k) { if (o[k] != null) campos[k] = o[k]; });
    if (o.giroGraus != null) campos.giro = o.giroGraus;
    var id = o.id || "sap-" + String(res.assinatura || "").slice(0, 8) + "-" + Math.round((o.x || 0) * 100) + "-" + Math.round((o.z || 0) * 100);
    return BF ? BF.op(id, campos) : null;
  }

  /* o bloco calculado (FundBloco) vira op de fundação: mesma planta, mesmas estacas e o mesmo arranjo do modelo */
  /* tubulão calculado → peça "tubulao" (base em falsa elipse: o trecho reto vai na largura) */
  function opTubulao(res, onde) {
    if (!res || !res.dims) return null;
    var BF = dep("BimFundacao", "./bimfundacao.js"), d = res.dims, o = onde || {}, q = res.quantitativos || {};
    var campos = { tipoFundacao: "tubulao", diametro: d.fuste / 100, comprimentoEstaca: d.L, largura: (d.D + d.x) / 100, comprimento: d.D / 100, alturaBase: d.H > 0 ? d.H / 100 : null,
      taxaAco: q.acoKg > 0 && q.concretoM3 > 0 ? Math.round(q.acoKg / q.concretoM3 * 10) / 10 : null, fck: o.fck };
    ["x", "z", "base"].forEach(function (k) { if (o[k] != null) campos[k] = o[k]; });
    if (o.giroGraus != null) campos.giro = o.giroGraus;
    var id = o.id || "tub-" + String(res.assinatura || "").slice(0, 8) + "-" + Math.round((o.x || 0) * 100) + "-" + Math.round((o.z || 0) * 100);
    var op = BF ? BF.op(id, campos) : null;
    if (op && !(d.H > 0)) op.alturaBase = null;   /* sem base alargada: apaga a altura que a peça trocada tivesse */
    return op;
  }

  function opBloco(res, onde) {
    if (!res || !res.dims || !(res.dims.L > 0)) return null;
    var BF = dep("BimFundacao", "./bimfundacao.js"), d = res.dims, o = onde || {};
    var campos = { tipoFundacao: "bloco", largura: d.Bx / 100, comprimento: d.Wz / 100, altura: d.h / 100, nEstacas: res.n, diametro: d.de / 100, comprimentoEstaca: d.L, espacamento: d.e / 100,
      lastro: d.lastro / 100, taxaAco: res.quantitativos && res.quantitativos.taxaKgM3 != null ? Math.round(res.quantitativos.taxaKgM3 * 10) / 10 : null, fck: o.fck };
    ["x", "z", "base"].forEach(function (k) { if (o[k] != null) campos[k] = o[k]; });
    if (o.giroGraus != null) campos.giro = o.giroGraus;
    var id = o.id || "blo-" + String(res.assinatura || "").slice(0, 8) + "-" + Math.round((o.x || 0) * 100) + "-" + Math.round((o.z || 0) * 100);
    return BF ? BF.op(id, campos) : null;
  }

  /* os baldrames escolhidos no modelo viram a linha de vãos: os apoios são os pilares sobre o eixo; sem pilar, as
     pontas de cada peça. Só aceita peças alinhadas e em sequência (uma linha de viga). */
  function vaosDoModelo(estado, ids) {
    var segs = arr(estado && estado.fundacoes).filter(function (f) { return f.tipoFundacao === "baldrame" && arr(ids).indexOf(String(f.id)) >= 0; });
    if (!segs.length) return { ok: false, motivo: "Selecione no 3D um ou mais baldrames da mesma linha." };
    var a = segs[0], ax = num(a.x, 0), az = num(a.z, 0), dx = num(a.x1, ax) - ax, dz = num(a.z1, az) - az, L = Math.sqrt(dx * dx + dz * dz);
    if (!(L > 0.1)) return { ok: false, motivo: "Baldrame sem comprimento." };
    var ux = dx / L, uz = dz / L, trechos = [], fora = false;
    function t(x, z) { return (x - ax) * ux + (z - az) * uz; }
    function desvio(x, z) { return Math.abs((x - ax) * uz - (z - az) * ux); }
    segs.forEach(function (s) {
      var p = [num(s.x, 0), num(s.z, 0)], q = [num(s.x1, 0), num(s.z1, 0)];
      if (desvio(p[0], p[1]) > 0.1 || desvio(q[0], q[1]) > 0.1) fora = true;
      var t0 = t(p[0], p[1]), t1 = t(q[0], q[1]); trechos.push([Math.min(t0, t1), Math.max(t0, t1)]);
    });
    if (fora) return { ok: false, motivo: "Os baldrames escolhidos não estão na mesma linha." };
    trechos.sort(function (x, y) { return x[0] - y[0]; });
    for (var i = 1; i < trechos.length; i++) if (trechos[i][0] - trechos[i - 1][1] > 0.8) return { ok: false, motivo: "Há um buraco entre os baldrames escolhidos: escolha peças em sequência." };
    var ini = trechos[0][0], fim = trechos.reduce(function (m, s) { return Math.max(m, s[1]); }, ini);
    var pils = pilaresDoModelo(estado).filter(function (p) { var tp = t(p.cx, p.cz); return desvio(p.cx, p.cz) <= 0.35 && tp >= ini - 0.5 && tp <= fim + 0.5; }).map(function (p) { var c = Math.min(1, Math.abs(ux * Math.cos(p.rotY) - uz * Math.sin(p.rotY)));
      /* ⚠ o apoio é o lado do pilar AO LONGO da viga (em parede, o lado maior): é o que ancora a barra */
      return { t: t(p.cx, p.cz), lado: r2(c * p.apCm + Math.sqrt(1 - c * c) * p.bpCm) }; }).sort(function (x, y) { return x.t - y.t; });
    var apoios = []; pils.forEach(function (p) { if (!apoios.length || p.t - apoios[apoios.length - 1].t > 0.3) apoios.push(p); });
    var avisos = [], pontos, apoioCm = 30;
    if (apoios.length >= 2) {
      pontos = apoios.map(function (p) { return p.t; });
      apoioCm = apoios.reduce(function (m, p) { return Math.min(m, p.lado); }, apoios[0].lado);
      if (pontos[0] - ini > 0.6 || fim - pontos[pontos.length - 1] > 0.6) avisos.push("O baldrame passa do último pilar (balanço): o balanço NÃO entra neste cálculo.");
    } else {
      pontos = [ini]; trechos.forEach(function (s) { if (s[1] - pontos[pontos.length - 1] > 0.3) pontos.push(s[1]); });
      avisos.push("Sem dois pilares na linha: os apoios foram postos nas pontas de cada peça — confira os vãos e a largura do apoio.");
    }
    var vaos = []; for (var k = 1; k < pontos.length; k++) vaos.push(Math.round((pontos[k] - pontos[k - 1]) * 100) / 100);
    var bw = r2(num(a.largura, 0) * 100), h = r2(num(a.altura, 0) * 100);
    if (segs.some(function (s) { return r2(num(s.largura, 0) * 100) !== bw || r2(num(s.altura, 0) * 100) !== h; })) avisos.push("As peças têm seções diferentes: usada a da primeira.");
    return { ok: true, vaos: vaos, bw: bw, h: h, apoioCm: apoioCm, ids: segs.map(function (s) { return String(s.id); }), avisos: avisos };
  }

  /* o radier escolhido no modelo (contorno retangular, em qualquer giro) → lados, espessura e os pilares dentro dele,
     nas coordenadas do próprio radier (m, a partir de um canto) */
  function radierDoModelo(estado, id) {
    var f = arr(estado && estado.fundacoes).filter(function (x) { return String(x.id) === String(id) && x.tipoFundacao === "radier"; })[0];
    if (!f) return { ok: false, motivo: "Selecione no 3D um radier." };
    var c = arr(f.contorno);
    if (c.length !== 4) return { ok: false, motivo: "O cálculo do radier é só para contorno retangular (4 cantos)." };
    var ux = c[1].x - c[0].x, uz = c[1].z - c[0].z, vx = c[3].x - c[0].x, vz = c[3].z - c[0].z, A = Math.sqrt(ux * ux + uz * uz), B = Math.sqrt(vx * vx + vz * vz);
    if (!(A > 0 && B > 0) || Math.abs(ux * vx + uz * vz) > 0.02 * A * B || Math.abs(c[2].x - c[1].x - vx) > 0.05 || Math.abs(c[2].z - c[1].z - vz) > 0.05) return { ok: false, motivo: "O cálculo do radier é só para contorno retangular." };
    ux /= A; uz /= A; vx /= B; vz /= B;
    var pils = [];
    pilaresDoModelo(estado).forEach(function (p) {
      var x = (p.cx - c[0].x) * ux + (p.cz - c[0].z) * uz, y = (p.cx - c[0].x) * vx + (p.cz - c[0].z) * vz;
      if (x < -0.1 || x > A + 0.1 || y < -0.1 || y > B + 0.1) return;
      if (pils.some(function (q) { return Math.abs(q.x - x) < 0.2 && Math.abs(q.y - y) < 0.2; })) return;   /* o mesmo pilar em outro pavimento */
      var k = Math.min(1, Math.abs(ux * Math.cos(p.rotY) - uz * Math.sin(p.rotY))), s = Math.sqrt(1 - k * k);
      pils.push({ id: p.id, marca: p.marca, x: r2(Math.max(0, Math.min(A, x))), y: r2(Math.max(0, Math.min(B, y))), ap: r2(k * p.apCm + s * p.bpCm), bp: r2(s * p.apCm + k * p.bpCm), base: p.base });
    });
    if (!pils.length) return { ok: false, motivo: "Nenhum pilar do modelo está sobre este radier." };
    return { ok: true, id: String(f.id), A: r2(A), B: r2(B), h: r2(num(f.altura, 0) * 100), pilares: pils };
  }

  /* ------------------------------------------------------------ DOIS PILARES (divisa e associada) e PAREDE (corrida) */
  function fundacaoDe(estado, pil, id) {
    var l = arr(estado && estado.fundacoes).filter(function (f) { return f.tipoFundacao === "sapata" || f.tipoFundacao === "bloco"; });
    var porId = l.filter(function (f) { return String(f.id) === id; })[0];
    if (porId) return porId;
    return l.filter(function (f) { return Math.sqrt(Math.pow(num(f.x, 0) - pil.cx, 2) + Math.pow(num(f.z, 0) - pil.cz, 2)) <= 0.5; })[0] || null;
  }
  /* dois pilares (ou as fundações deles) na ordem P1, P2; d = direção P1→P2 */
  function doisPilaresDoModelo(estado, ids) {
    var pils = pilaresDoModelo(estado), sel = [];
    arr(ids).forEach(function (id) {
      var p = pils.filter(function (q) { return q.id === String(id); })[0];
      if (!p) { var f = arr(estado && estado.fundacoes).filter(function (x) { return String(x.id) === String(id); })[0]; if (f) p = pilarSob(pils, num(f.x, 0), num(f.z, 0)); }
      if (p && !sel.some(function (q) { return Math.abs(q.cx - p.cx) < 0.05 && Math.abs(q.cz - p.cz) < 0.05; })) sel.push(p);
    });
    if (sel.length !== 2) return { ok: false, motivo: "Selecione no 3D dois pilares (ou as fundações sob eles)." };
    var a = sel[0], b = sel[1], dx = b.cx - a.cx, dz = b.cz - a.cz, L = Math.sqrt(dx * dx + dz * dz);
    if (!(L > 0.3)) return { ok: false, motivo: "Os dois pilares estão no mesmo lugar." };
    var u = [dx / L, dz / L];
    function lados(p) { var k = Math.min(1, Math.abs(u[0] * Math.cos(p.rotY) - u[1] * Math.sin(p.rotY))), s = Math.sqrt(1 - k * k); return { id: p.id, marca: p.marca, cx: p.cx, cz: p.cz, rotY: p.rotY, base: p.base, aoLongo: r2(k * p.apCm + s * p.bpCm), transversal: r2(s * p.apCm + k * p.bpCm) }; }
    var p1 = lados(a), p2 = lados(b);
    var avisos = [];
    if (Math.abs(p1.base - p2.base) > 0.05) avisos.push("Os dois pilares nascem em cotas diferentes: a fundação vai na cota do P1.");
    return { ok: true, p1: p1, p2: p2, d: u, z: r2(L * 100), avisos: avisos };
  }
  /* reações do cálculo levadas aos eixos da linha P1→P2 (M = longitudinal, Mt = transversal; H idem) */
  function cargasDoisPilares(an, sel, AA) {
    var out = { ok: true, avisos: [] }, d = sel.d;
    [["1", sel.p1], ["2", sel.p2]].forEach(function (q) {
      if (!out.ok) return;
      var c = cargasDoCalculo(an, q[1].id, AA);
      if (!c.ok) { out = { ok: false, motivo: "Pilar " + q[1].marca + ": " + c.motivo }; return; }
      var cr = Math.cos(q[1].rotY), sr = Math.sin(q[1].rotY);
      /* u do pilar = (cos, −sin); w = (sin, cos), em (x, z) */
      function eixos(a, b) { var gx = a * cr + b * sr, gz = -a * sr + b * cr; return [r2(gx * d[0] + gz * d[1]), r2(-gx * d[1] + gz * d[0])]; }
      var m = eixos(c.MA, c.MB), h = eixos(c.HA, c.HB);
      out["N" + q[0]] = c.N; out["M" + q[0]] = m[0]; out["Mt" + q[0]] = m[1]; out["H" + q[0]] = h[0]; out["Ht" + q[0]] = h[1];
      if (out.avisos.indexOf(c.avisos[0]) < 0 && q[0] === "1") out.avisos.push("Cargas características do cálculo do concreto. Vento e desaprumo não entram: some o que for o caso.");
    });
    return out;
  }
  function paredeDoModelo(estado, id) {
    var w = arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "parede" && String(c.id) === String(id) && c.ativo !== false; })[0];
    if (!w || w.arco || !(num(w.comprimento, 0) > 0.2)) return null;
    return { id: String(w.id), x: num(w.cx, 0), z: num(w.cz, 0), rotY: num(w.rotY, 0), L: r2(num(w.comprimento, 0)), t: r2(num(w.espessura, 0.14) * 100), base: num(w.cy, 0) - num(w.altura, 0) / 2 };
  }
  /* carga na base da parede, do cálculo da alvenaria estrutural (R.base, um item por trecho): fica o trecho mais carregado */
  function cargaDaParede(R, paredeId) {
    var l = arr(R && R.base).filter(function (b) { return String(b.parede) === String(paredeId); });
    if (!l.length) return { ok: false, motivo: "Esta parede não está no último cálculo da alvenaria estrutural." };
    function pico(b) { return num(b.total, 0) + (b.L > 0 ? 6 * Math.abs(num(b.M, 0)) / (b.L * b.L) : 0); }
    var m = l.reduce(function (a, b) { return pico(b) > pico(a) ? b : a; });
    return { ok: true, N: r2(m.total), Mp: r2(Math.abs(num(m.M, 0))), L: r2(m.L), trechos: l.length };
  }

  /* as ops de fundação de cada arranjo. Ids previsíveis: aplicar de novo atualiza, não duplica; o que sobra do outro
     arranjo (associada × divisa) é apagado no mesmo lote */
  function opFund(id, campos) { var BF = dep("BimFundacao", "./bimfundacao.js"); return BF ? BF.op(id, campos) : null; }
  function giroDe(d) { return r2(Math.atan2(d[1], d[0]) * 180 / Math.PI); }
  function m3(v) { return Math.round(v * 1000) / 1000; }
  function apagar(estado, ids) { return arr(estado && estado.fundacoes).filter(function (f) { return ids.indexOf(String(f.id)) >= 0; }).map(function (f) { return { op: "apagar", id: f.id }; }); }
  function blocoSob(estado, sel) {
    var p = [sel.p1, sel.p2].filter(function (q) { var f = fundacaoDe(estado, q, ""); return f && f.tipoFundacao === "bloco"; })[0];
    return p ? "Há um bloco sobre estacas sob o pilar " + p.marca + ": apague o bloco antes de levar a sapata." : "";
  }
  function fim(ops) { return ops.some(function (o) { return !o; }) ? { ok: false, motivo: "A peça calculada passa dos limites do modelo." } : { ok: true, ops: ops }; }
  function taxa(res) { var q = res.quantitativos; return q && q.acoKg > 0 && q.concretoM3 > 0 ? Math.round(q.acoKg / q.concretoM3 * 10) / 10 : null; }

  function opsCorrida(res, parede, fck) {
    var d = res.dims, L = parede.L;
    return fim([opFund("sap-c-" + parede.id, { tipoFundacao: "sapata", x: parede.x, z: parede.z, giro: r2(-parede.rotY * 180 / Math.PI), base: parede.base,
      largura: L, comprimento: m3(d.A / 100), altura: m3(d.h / 100), alturaBase: m3(d.h0 / 100), larguraTopo: L, comprimentoTopo: m3(Math.min(d.A, d.ap + 6) / 100), lastro: 0.05,
      taxaAco: res.quantitativos.acoKgm > 0 && res.quantitativos.concretoM3m > 0 ? Math.round(res.quantitativos.acoKgm / res.quantitativos.concretoM3m * 10) / 10 : null, fck: fck })]);
  }
  function opsDivisa(estado, res, sel, fck) {
    var motivo = blocoSob(estado, sel); if (motivo) return { ok: false, motivo: motivo };
    var d = res.dims, u = sel.d, s2 = res.sapata2 && res.sapata2.ok ? res.sapata2 : null, p1 = sel.p1, p2 = sel.p2;
    if (!s2) return { ok: false, motivo: "A sapata do pilar P2 não fechou: resolva antes de levar ao modelo." };
    function ao(cm) { return { x: r4(p1.cx + u[0] * cm / 100), z: r4(p1.cz + u[1] * cm / 100) }; }
    var f1 = fundacaoDe(estado, p1, "sap-p-" + p1.id), f2 = fundacaoDe(estado, p2, "sap-p-" + p2.id);
    var id1 = f1 && String(f1.id).indexOf("sap-a-") !== 0 ? f1.id : "sap-p-" + p1.id, id2 = f2 && String(f2.id).indexOf("sap-a-") !== 0 ? f2.id : "sap-p-" + p2.id;
    var xS1 = d.B1 / 2 - d.bp1 / 2 - d.f, c1 = ao(xS1), g = giroDe(u), tx = taxa(res);
    var ops = apagar(estado, ["sap-a-" + p1.id + "-" + p2.id, "sap-a-" + p2.id + "-" + p1.id]);
    ops.push(opFund(id1, { tipoFundacao: "sapata", x: c1.x, z: c1.z, giro: g, base: p1.base, largura: m3(d.B1 / 100), comprimento: m3(d.A1 / 100), altura: m3(d.h / 100), alturaBase: m3(d.h0 / 100),
      larguraTopo: m3(d.B1 / 100), comprimentoTopo: m3(Math.min(d.A1, d.bw + 6) / 100), lastro: 0.05, taxaAco: tx, fck: fck }));
    var s = s2.dims, c2 = ao(d.z);
    ops.push(opFund(id2, { tipoFundacao: "sapata", x: c2.x, z: c2.z, giro: g, base: p1.base, largura: m3(s.A / 100), comprimento: m3(s.B / 100), altura: m3(s.h / 100), alturaBase: m3(s.h0 / 100),
      larguraTopo: m3((s.ap + 6) / 100), comprimentoTopo: m3((s.bp + 6) / 100), lastro: 0.05, taxaAco: tx, fck: fck }));
    /* a viga vai entre as duas sapatas (o trecho sobre elas já está no volume delas) */
    var de = xS1 + d.B1 / 2, ate = d.z - s.A / 2, idV = "veq-" + p1.id + "-" + p2.id;
    if (ate - de >= 10) { var a = ao(de), b = ao(ate); ops.push(opFund(idV, { tipoFundacao: "baldrame", x: a.x, z: a.z, x1: b.x, z1: b.z, base: p1.base, largura: m3(d.bw / 100), altura: m3(d.h / 100), lastro: 0.05, taxaAco: tx, fck: fck })); }
    else ops = ops.concat(apagar(estado, [idV]));
    return fim(ops);
  }
  function opsAssociada(estado, res, sel, fck) {
    var motivo = blocoSob(estado, sel); if (motivo) return { ok: false, motivo: motivo };
    var d = res.dims, u = sel.d, p1 = sel.p1, p2 = sel.p2, cm = d.A / 2 - d.x1, id = "sap-a-" + p1.id + "-" + p2.id, idVR = "vr-" + p1.id + "-" + p2.id;
    var velhas = ["veq-" + p1.id + "-" + p2.id, "veq-" + p2.id + "-" + p1.id, "sap-a-" + p2.id + "-" + p1.id, "vr-" + p2.id + "-" + p1.id];
    [p1, p2].forEach(function (p) { var f = fundacaoDe(estado, p, "sap-p-" + p.id); if (f && String(f.id) !== id) velhas.push(String(f.id)); });
    var x = r4(p1.cx + u[0] * cm / 100), z = r4(p1.cz + u[1] * cm / 100), sobe = res.comVR ? Math.max(0, d.hv - d.h) / 100 : 0;
    if (!(sobe > 0)) velhas.push(idVR);
    var ops = apagar(estado, velhas);
    /* B1 fica na ponta do P1; o contorno vai em coordenadas da obra (o eixo u vai do P1 para o P2) */
    var trap = res.forma === "trapezoidal", B1 = trap ? d.B1 : d.B, B2 = trap ? d.B2 : d.B;
    function noMundo(a, t) { return { x: r4(x + u[0] * a / 100 - u[1] * t / 100), z: r4(z + u[1] * a / 100 + u[0] * t / 100) }; }
    var o = opFund(id, { tipoFundacao: "sapata", x: x, z: z, giro: giroDe(u), base: p1.base, deslocTopo: -m3(sobe), largura: m3(d.A / 100), comprimento: m3(d.B / 100),
      altura: m3(d.h / 100), alturaBase: m3(d.h / 100), larguraTopo: m3(d.A / 100), comprimentoTopo: m3(d.B / 100), lastro: 0.05, taxaAco: taxa(res), fck: fck,
      contorno: trap ? [noMundo(-d.A / 2, -B1 / 2), noMundo(d.A / 2, -B2 / 2), noMundo(d.A / 2, B2 / 2), noMundo(-d.A / 2, B1 / 2)] : null });
    /* ⚠ voltar de trapezoidal para retangular tem de APAGAR o contorno antigo: campo ausente na op não muda nada */
    if (o && !trap) o.contorno = null;
    ops.push(o);
    /* a viga de rigidez: só a nervura acima da sapata (o resto já está no volume dela). Terreno no fundo da nervura para
       não escavar duas vezes o mesmo buraco */
    if (sobe > 0) { var a0 = noMundo(-d.A / 2, 0), a1 = noMundo(d.A / 2, 0); ops.push(opFund(idVR, { tipoFundacao: "baldrame", x: a0.x, z: a0.z, x1: a1.x, z1: a1.z, base: p1.base, largura: m3(d.bw / 100), altura: m3(sobe), lastro: 0, terreno: -m3(sobe), taxaAco: taxa(res), fck: fck })); }
    var FC = dep("FundCorrida", "./fundcorrida.js");
    /* carimbo só em quem passou: peça reprovada levada assim mesmo continua no aviso */
    if (res.status !== "vermelho") ops.forEach(function (o) { if (o && o.op === "fundacao" && o.id === id && FC) o.conferencia = FC.CONFERENCIA; });
    return fim(ops);
  }
  /* sapatas associadas já no modelo que podem ter passado na punção sem poder (carimbo menor que o atual: calculadas desde a 1.2.637) */
  function associadasARever(estado) {
    var FC = dep("FundCorrida", "./fundcorrida.js"), ps = pilaresDoModelo(estado), out = [];
    arr(estado && estado.fundacoes).forEach(function (f) {
      var id = String(f.id); if (id.indexOf("sap-a-") !== 0 || num(f.conferencia, 0) >= FC.CONFERENCIA || arr(f.contorno).length) return;
      var A = num(f.largura, 0) * 100, B = num(f.comprimento, 0) * 100, h = num(f.altura, 0) * 100, par = null;
      ps.forEach(function (a) { ps.forEach(function (b) { if (a !== b && id === "sap-a-" + a.id + "-" + b.id) par = [a, b]; }); });
      if (!par || !(A > 0 && B > 0 && h > 0)) return;
      var r = doisPilaresDoModelo(estado, [par[0].id, par[1].id]); if (!r.ok) return;
      if (r.p1.id !== par[0].id) r = { p1: r.p2, p2: r.p1, d: [-r.d[0], -r.d[1]] };
      function pos(p) { return A / 2 + ((p.cx - num(f.x, 0)) * r.d[0] + (p.cz - num(f.z, 0)) * r.d[1]) * 100; }
      if (FC.associadaARever({ A: A, B: B, h: h, x1: pos(r.p1), x2: pos(r.p2), ap1: r.p1.aoLongo, bp1: r.p1.transversal, ap2: r.p2.aoLongo, bp2: r.p2.transversal }))
        out.push({ id: id, p1: r.p1.marca, p2: r.p2.marca, A: Math.round(A), B: Math.round(B), h: Math.round(h) });
    });
    return out;
  }
  function r4(v) { return Math.round(v * 10000) / 10000; }

  var FundPonte = { radierDoModelo: radierDoModelo, vaosDoModelo: vaosDoModelo, pilaresDoModelo: pilaresDoModelo, pilarSob: pilarSob, cargasDoCalculo: cargasDoCalculo, opSapata: opSapata, opTubulao: opTubulao, opBloco: opBloco,
    doisPilaresDoModelo: doisPilaresDoModelo, cargasDoisPilares: cargasDoisPilares, paredeDoModelo: paredeDoModelo, cargaDaParede: cargaDaParede, opsCorrida: opsCorrida, opsDivisa: opsDivisa, opsAssociada: opsAssociada, associadasARever: associadasARever };
  global.FundPonte = FundPonte;
  if (typeof module !== "undefined" && module.exports) module.exports = FundPonte;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
