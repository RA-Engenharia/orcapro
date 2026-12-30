/* =====================================================================
 * escauto.js — ESCADA E RAMPA COLOCADAS PELO PROGRAMA (Fase 6 das folhas nas normas, 29/12/2026)
 * Motor PURO, ES5, sem DOM, Node-testável. A pessoa escolhe o modelo, clica o começo e a direção; o motor calcula tudo e devolve UM lote.
 *
 *   EscadaAuto.MODELOS                     → os modelos, com o que a norma deixa cada um ser (rota acessível, saída de emergência)
 *   EscadaAuto.degraus(H, o)               → { ok, n, e, p, soma } o degrau que vence H exatamente
 *   EscadaAuto.resolver({ estado, avaliarFam, modelo, x, z, ang, giro, base, topo, largura, material, id, nivelId, … })
 *       → { ok, motivo, peca, lote, ops, calc, medidas[], conferencia[], avisos[], faltam[], sugestao, alternativas[], bloqueio }
 *   EscadaAuto.quadro(caixa, estado)       → o quadro exigido × projeto de uma escada ou rampa que JÁ está no modelo (folha e auditor usam)
 *   EscadaAuto.svg(res, estado)            → a prévia em planta
 *
 * ⚠ NÃO CABE = DIZ QUANTO FALTA, e oferece outro modelo que cabe. Nunca encolhe degrau, largura ou patamar para caber.
 * ⚠ O VÃO DA LAJE É DA ESCADA (js/bimarq.js vaosDasEscadas): sai junto com ela no Ctrl+Z e se refaz quando o pé-direito muda. Vão que pega viga ou pilar NÃO
 *   corta: é decisão do calculista. O motor procura a posição mais perto que não pega e diz para onde mover.
 * ⚠ Todo número tem o item da norma em N. O que não foi lido sai na conferência como "conferir", nunca como "ok".
 * Teste: node tools/test-escadas-rampas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BA() { return dep("BimArq", "./bimarq.js"); }
  function BE() { return dep("BimEstrut", "./bimestrut.js"); }
  function EF() { return dep("EscadaFormas", "./escadaformas.js"); }
  function RG() { return dep("IncRegras", "./incregras.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && typeof v !== "boolean" && isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f3(v) { var s = (Math.round(v * 1000) / 1000).toFixed(3).replace(".", ","); return s.replace(/0$/, ""); }
  function hip(a, b) { return Math.sqrt(a * a + b * b); }

  var N9 = "NBR 9050:2020 ", IT = "IT 08 CBMMG ";
  /* cada medida com a fonte. `v` pode ser faixa [mín, máx] */
  var N = {
    espelho: { v: [0.16, 0.18], f: N9 + "6.8.2 e " + IT + "5.7.3.1 a" }, piso: { v: [0.28, 0.32], f: N9 + "6.8.2" }, soma: { v: [0.63, 0.64], f: IT + "5.7.3.1 b (a NBR 9050 aceita até 0,65 m)" },
    patamarH: { v: 3.20, f: N9 + "6.8.7" }, patamarC: { v: 1.20, f: N9 + "6.8.8" }, larguraAcs: { v: 1.20, f: N9 + "6.8.3" }, larguraUni: { v: 0.80, f: IT + "5.7.5.1 b (acesso restrito)" }, larguraSaida: { v: 1.10, f: IT + "5.4" }, entreLances: { v: 0.10, f: IT + "5.7.2.1 c" },
    corrimao: { v: [0.92, 0.70], f: N9 + "6.9.3.2" }, prolonga: { v: 0.30, f: N9 + "6.9.3.2" }, secao: { v: [0.038, 0.045], f: IT + "5.8.2.3 (38 a 60 mm) e " + N9 + "4.6.5 (30 a 45 mm)" }, afasta: { v: 0.04, f: IT + "5.8.2.4 e " + N9 + "4.6.5" },
    guarda: { v: 1.10, f: "NBR 14718 (1,10 m), maior que os 1,05 m da " + IT + "5.8.1.2" }, guardaExt: { v: 1.30, f: IT + "5.8.1.3" }, vaoLuz: { v: 0.11, f: "NBR 14718 4.4.2.1" }, desnivelGuarda: { v: 0.19, f: IT + "5.8.1.1" },
    cabeca: { v: 2.10, f: "critério RA" }, tatilEscada: { v: 0.25, f: "NBR 16537 6.4" }, tatilRampa: { v: [0.25, 0.60], f: "NBR 16537 6.4.4" }, minDegraus: { v: 3, f: IT + "5.7.3.2" }, estreitoSaida: { v: 0.15, f: IT + "5.7.3.1 c" }, estreitoUni: { v: 0.07, f: IT + "5.7.5.1 f" },
    espelhoVazado: { f: N9 + "6.7.1" }, raio: { v: 3.00, f: N9 + "6.6.2.4" }, guia: { v: 0.05, f: N9 + "6.6.2.8 e 6.6.3" }, transv: { v: [0.02, 0.03], f: N9 + "6.6.2.3" }, rampaL: { v: 1.20, f: N9 + "6.6.2.5" }, rampaP: { v: 1.20, f: N9 + "6.6.4" }
  };
  /* rota = pode ser rota acessível · saida = o que a IT 08 permite na saída de emergência */
  var REST = "Só como acesso restrito: até 20 pessoas e 3,70 m de altura (IT 08, 5.7.5.1).";
  var MODELOS = [
    { id: "reta", nome: "Reta", tipo: "escada", forma: "reta", rota: true, grupo: "Escadas de lance reto" },
    { id: "reta-patamar", nome: "Reta com patamar", tipo: "escada", forma: "retaP", rota: true, grupo: "Escadas de lance reto" },
    { id: "l", nome: "Em L", tipo: "escada", forma: "L", rota: true, grupo: "Escadas de lance reto" },
    { id: "u", nome: "Em U", tipo: "escada", forma: "U", vao: 0.10, rota: true, grupo: "Escadas de lance reto" },
    { id: "u-vao", nome: "Em U com vão central", tipo: "escada", forma: "U", vao: 0.60, rota: true, grupo: "Escadas de lance reto" },
    { id: "tres", nome: "Três lances", tipo: "escada", forma: "tres", rota: true, grupo: "Escadas de lance reto" },
    { id: "leque", nome: "Em L com leque", tipo: "escada", forma: "leque", rota: false, estreito: 0.07, saida: REST, grupo: "Escadas curvas" },
    { id: "caracol", nome: "Caracol", tipo: "escada", forma: "caracol", rota: false, estreito: 0.07, largura: 0.80, material: "aco", saida: REST, grupo: "Escadas curvas" },
    { id: "helicoidal", nome: "Helicoidal", tipo: "escada", forma: "helicoidal", rota: false, estreito: 0.15, saida: "Serve de saída não enclausurada até 12 m de altura, com largura de 1,10 a 1,65 m, menos em F-3 (IT 08, 5.7.7.3).", grupo: "Escadas curvas" },
    { id: "enclausurada", nome: "Enclausurada (EP)", tipo: "escada", forma: "U", vao: 0.10, rota: true, caixa: "EP", grupo: "Escadas de emergência" },
    { id: "fumaca", nome: "À prova de fumaça (PF)", tipo: "escada", forma: "U", vao: 0.10, rota: true, caixa: "PF", grupo: "Escadas de emergência" },
    { id: "externa", nome: "Externa aberta", tipo: "escada", forma: "U", vao: 0.10, rota: true, externa: true, material: "aco", grupo: "Escadas de emergência" },
    { id: "premoldada", nome: "Pré-moldada em U", tipo: "escada", forma: "U", vao: 0.10, rota: true, premoldada: true, grupo: "Escadas de lance reto" },
    { id: "marinheiro", nome: "Marinheiro", tipo: "comando", comando: "met-ac-marinheiro", rota: false, saida: "Acesso técnico (NR-12). Não conta como saída.", grupo: "Acesso técnico" },
    { id: "rampa-reta", nome: "Rampa reta", tipo: "rampa", forma: "reta", rota: true, grupo: "Rampas" },
    { id: "rampa-l", nome: "Rampa em L", tipo: "rampa", forma: "L", rota: true, grupo: "Rampas" },
    { id: "rampa-u", nome: "Rampa em U", tipo: "rampa", forma: "U", vao: 0.10, rota: true, grupo: "Rampas" },
    { id: "rampa-curva", nome: "Rampa em curva", tipo: "rampa", forma: "curva", raio: 3, rota: true, grupo: "Rampas" },
    { id: "rampa-acesso", nome: "Rampa de acesso à edificação", tipo: "rampa", forma: "reta", largura: 1.50, externa: true, rota: true, grupo: "Rampas" },
    { id: "rampa-soleira", nome: "Rampa de soleira (até 7,5 cm)", tipo: "rampa", forma: "reta", soleira: true, rota: true, grupo: "Rampas" },
    { id: "rampa-metalica", nome: "Rampa metálica removível", tipo: "rampa", forma: "reta", material: "aco", rota: true, grupo: "Rampas" },
    { id: "rampa-calcada", nome: "Rebaixo de calçada", tipo: "familia", famId: "acs-rebaixo", tipoId: "150", rota: true, grupo: "Rampas" }
  ];
  function modelo(id) { return MODELOS.filter(function (m) { return m.id === id; })[0] || null; }

  function degraus(H, o) { return EF().degraus(H, o); }

  /* ------------------------------------------------------------ GEOMETRIA */
  function dentro(p, P) { var d = false, i, j, a, b; for (i = 0, j = P.length - 1; i < P.length; j = i++) { a = P[i]; b = P[j]; if (((a[1] > p[1]) !== (b[1] > p[1])) && (p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0])) d = !d; } return d; }
  function cruz(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
  function segs(a, b, c, d) { return cruz(a, b, c) * cruz(a, b, d) < -1e-12 && cruz(c, d, a) * cruz(c, d, b) < -1e-12; }
  function tocam(A, B) { var i, j; if (A.some(function (p) { return dentro(p, B); }) || B.some(function (p) { return dentro(p, A); })) return true; for (i = 0; i < A.length; i++) for (j = 0; j < B.length; j++) if (segs(A[i], A[(i + 1) % A.length], B[j], B[(j + 1) % B.length])) return true; return dentro(meio(A), B) || dentro(meio(B), A); }
  function meio(A) { var x = 0, z = 0; A.forEach(function (p) { x += p[0]; z += p[1]; }); return [x / A.length, z / A.length]; }
  function encolhe(A, d) { var c = meio(A); return A.map(function (p) { var L = hip(p[0] - c[0], p[1] - c[1]) || 1, k = Math.max(0, L - d) / L; return [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]; }); }
  function ret(c) { var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0)), hx = num(c.comprimento, 0) / 2, hz = num(c.espessura, 0) / 2; return [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].map(function (q) { return [num(c.cx, 0) + q[0] * co + q[1] * si, num(c.cz, 0) - q[0] * si + q[1] * co]; }); }
  function y0(c) { return num(c.cy, 0) - num(c.altura, 0) / 2; }
  function y1(c) { return num(c.cy, 0) + num(c.altura, 0) / 2; }
  function distSeg(p, a, b) { var dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, t = L2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / L2)) : 0; return hip(p[0] - a[0] - t * dx, p[1] - a[1] - t * dz); }
  function distPol(p, P) { if (dentro(p, P)) return 0; var m = Infinity, i; for (i = 0; i < P.length; i++) m = Math.min(m, distSeg(p, P[i], P[(i + 1) % P.length])); return m; }

  /* o piso acabado num ponto: a face de cima mais alta das lajes, contrapisos e revestimentos que passam por ali, perto da cota do nível */
  function cotaPiso(est, x, z, ref, min) {
    var m = null; arr(est && est.caixas).forEach(function (c) { if (!c || c.tipo !== "laje") return; var P = c.contorno ? c.contorno.map(function (q) { return [q.x, q.z]; }) : ret(c), t = y1(c); if (Math.abs(t - ref) > 0.20 || min != null && t < min || !dentro([x, z], P)) return; if (m == null || t > m) m = t; });
    return m == null ? { y: ref, lido: false } : { y: r4(m), lido: true };
  }
  /* o conjunto que a escada fura em cima: do piso acabado ao fundo da laje mais baixa (com o forro, se houver) */
  function espessuraEmCima(est, V, topo) {
    var F = V.map(function (q) { return [q.x, q.z]; }), fundo = topo, achou = false, forro = null;
    arr(est && est.caixas).forEach(function (c) { if (!c || c.tipo !== "laje" || y1(c) > topo + 0.06 || y1(c) < topo - 0.8) return; var P = c.contorno ? c.contorno.map(function (q) { return [q.x, q.z]; }) : ret(c); if (tocam(F, P)) { achou = true; fundo = Math.min(fundo, y0(c)); } });
    arr(est && est.forros).forEach(function (f) { var P = arr(f && f.contorno).map(function (q) { return Array.isArray(q) ? q : [q.x, q.z]; }); if (P.length > 2 && num(f.cota, 0) < topo && num(f.cota, 0) > topo - 1.0 && tocam(F, P)) forro = f; });
    return { esp: achou ? r4(topo - fundo) : null, forro: forro };
  }
  /* as peças em planta: lances, patamares e degraus curvos */
  function pegada(c) {
    var E = c.escada || c.rampa, L = [], R = !!c.rampa;
    arr(E.lances).forEach(function (l) {
      if (l.curvo) { var K = E.calc, ex = K.ex, ey = K.ey, P = [], i, q = 10, p = function (ro, a) { return [K.centro.x + ro * (Math.cos(a) * ex[0] + Math.sin(a) * ey[0]), K.centro.z + ro * (Math.cos(a) * ex[1] + Math.sin(a) * ey[1])]; }; for (i = 0; i <= q; i++) P.push(p(K.raio + l.largura, l.a0 + l.da * i / q)); for (i = q; i >= 0; i--) P.push(p(K.raio, l.a0 + l.da * i / q)); L.push(P); return; }
      var d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]], w = l.largura / 2, u = R ? num(E.calc.comprimentoSegmento, 0) : (l.k - 1) * E.calc.p;
      L.push([[0, -w], [u, -w], [u, w], [0, w]].map(function (q) { return [l.x + q[0] * d[0] + q[1] * r[0], l.z + q[0] * d[1] + q[1] * r[1]]; }));
    });
    arr(E.prismas).forEach(function (q) { if (q.papel === "patamar" || q.papel === "degrau" || q.papel === "coluna") L.push(q.pts.map(function (v) { return [v.x, v.z]; })); });
    if (E.patamar) L.push(E.patamar.pts.map(function (v) { return [v.x, v.z]; }));
    arr(E.patamares).forEach(function (q) { L.push(q.pts.map(function (v) { return [v.x, v.z]; })); });
    return L;
  }
  function pontas(c) { return EF().pontas(c); }
  function faixa(P, a, b, W) { var r = [-P.dz, P.dx]; return [[a, -W / 2], [b, -W / 2], [b, W / 2], [a, W / 2]].map(function (q) { return [P.x + q[0] * P.dx + q[1] * r[0], P.z + q[0] * P.dz + q[1] * r[1]]; }); }

  /* CABE? parede ou pilar por dentro da escada, da área de saída (1,20 m antes) ou da chegada (1,20 m depois). Para cada um diz quanto falta */
  function conferirEspaco(est, c, o) {
    var par = (c.escada || c.rampa).par, base = par.base, topo = base + par.desnivel, W = par.largura, pt = pontas(c), pe = pegada(c), faltam = [], livre = 1.20;
    var zonas = pe.map(function (P) { return { P: encolhe(P, 0.012), a: base + 0.05, b: topo - 0.35, nome: c.rampa ? "a rampa" : "a escada" }; });
    zonas.push({ P: encolhe(faixa(pt.ini, -livre, 0, W), 0.012), a: base + 0.05, b: base + 2, nome: "a saída" }, { P: encolhe(faixa(pt.fim, 0, livre, W), 0.012), a: topo + 0.05, b: topo + 2, nome: "a chegada" });
    arr(o && o.zonas).forEach(function (z) { zonas.push(z); });
    var centro = [pt.ini.x, pt.ini.z];
    arr(est && est.caixas).forEach(function (w) {
      if (!w || (w.tipo !== "parede" && w.tipo !== "pilar") || (o && o.ignorar && o.ignorar[w.id])) return; var Q = ret(w), a = y0(w), b = y1(w), pior = 0, onde = null;
      zonas.forEach(function (z) {
        if (b < z.a || a > z.b) return; if (!tocam(z.P, Q)) return;
        /* quanto a zona passa da face da parede virada para o começo */
        var co = Math.cos(num(w.rotY, 0)), si = Math.sin(num(w.rotY, 0)), n = [si, co], s0 = (centro[0] - w.cx) * n[0] + (centro[1] - w.cz) * n[1], ld = s0 >= 0 ? 1 : -1, h = num(w.espessura, 0) / 2, m = 0;
        z.P.forEach(function (p) { var s = ((p[0] - w.cx) * n[0] + (p[1] - w.cz) * n[1]) * ld; m = Math.max(m, h - s); });
        if (m > pior) { pior = m; onde = z.nome; }
      });
      if (pior > 0.005) faltam.push({ id: w.id, tipo: w.tipo, m: r4(pior + 0.012), onde: onde, texto: "Faltam " + f2(pior + 0.012) + " m para " + onde + " passar " + (w.tipo === "parede" ? "da parede " : "do pilar ") + w.id });
    });
    return faltam.sort(function (a, b) { return b.m - a.m; });
  }

  /* ------------------------------------------------------------ MONTAR A PEÇA */
  function peca(o, M, x, z, giro) {
    var est = o.estado, W = num(o.largura, num(M.largura, 1.20)), base = o._base, topo = o._topo;
    if (M.tipo === "rampa") {
      var inc = num(o.inclinacao, null), H = topo - base; if (inc == null) inc = M.soleira && H <= 0.075 + 1e-9 && o.reforma ? 12.5 : 8.33;
      /* na curva quem manda é a borda de dentro (NBR 9050, 6.6.2.4): o eixo fica mais suave para ela não passar de 8,33% */
      if (M.forma === "curva" && o.inclinacao == null) { var Ri = Math.max(3, num(o.raio, M.raio)); inc = Math.floor(8.33 * Ri / (Ri + W / 2) * 100) / 100; }
      var rp = BE().rampa({ x: x, z: z, ang: o.ang, base: base, desnivel: r4(H), largura: W, inclinacao: inc, patamar: Math.max(1.20, num(o.patamar, 1.50)), espessura: M.material === "aco" ? 0.06 : 0.12, forma: M.forma, giro: giro, vao: M.vao, raio: num(o.raio, M.raio), material: o.material || M.material, reforma: o.reforma, modelo: M.id, nivelId: o.nivelId });
      if (!rp) { var k = BE().rampaCalc(H, { inclinacao: inc, reforma: o.reforma, largura: W }); return { ok: false, motivo: k.motivo || "A rampa não fecha com essas medidas." }; }
      return { ok: true, c: rp };
    }
    var D = degraus(topo - base, { n: o.n }); if (!D.ok) return { ok: false, motivo: D.motivo };
    var mat = o.material || M.material || "concreto", parE = { x: x, z: z, ang: o.ang, base: base, desnivel: r4(topo - base), n: D.n, piso: D.p, pmin: Math.min(D.p, 0.28), emax: 0.18, largura: W, larguraMin: M.rota ? 1.20 : 0.80, autoNorma: !o.n, forma: M.forma, giro: giro, vao: num(o.vao, M.vao), estreito: num(o.estreito, M.estreito), espessura: num(o.espessura, 0.12), material: mat, modelo: M.id, raio: o.raio, coluna: o.coluna, k1: o.k1, abrirLaje: o.semVao ? null : { esp: num(o._esp, 0.15), folga: 0.02 }, faixa: 0.03 };
    var c = BA().escada(parE); if (!c) return { ok: false, motivo: "Com " + D.n + " espelhos este modelo não fecha: são degraus demais no trecho em curva ou de menos por lance. Escolha outro modelo." };
    return { ok: true, c: c };
  }
  /* preso ao nível de baixo e ao de cima: mudou o pé-direito, a escada refaz a altura, o número de degraus, o vão, os patamares e os guarda-corpos (js/bimarq.js) */
  function nivelDe(o, c) {
    if (o.nivelId == null) return c; c.nivelId = String(o.nivelId); if (!c.escada || o.nivelTopoId == null) return c; var p = c.escada.par;
    c.v = 2; c.nivelBase = c.nivelId; c.deslocBase = r4(p.base - num(o.base, 0)); c.restricaoSuperior = String(o.nivelTopoId); c.deslocSuperior = r4(p.base + p.desnivel - num(o.topo, 0)); c.alturaNaoConectada = r4(p.desnivel); return c;
  }

  /* ------------------------------------------------------------ GUARDA-CORPO E CORRIMÃO */
  function guardas(o, M, c, idE, novoId) {
    var A = BA(), info = c.escada || c.rampa, cams = info.caminhos, todos = Object.keys(cams), ops = [], est = o.estado, W = info.par.largura, H = M.externa ? N.guardaExt.v : N.guarda.v, resumo = { guarda: 0, corrimao: 0 }, base = info.par.base, topo = base + info.par.desnivel;
    var paredes = arr(est && est.caixas).filter(function (w) { return w && w.tipo === "parede"; }).concat(arr(o._paredes)), baixo = info.par.desnivel <= N.desnivelGuarda.v + 1e-9;
    todos.forEach(function (lado, ordem) {
      var ps = cams[lado], vao = /^vao/.test(lado), ya = vao ? topo : base, i, n = 0, perto = 0, somaL = 0;
      /* encostado na parede: a maior parte do caminho a menos de 25 cm de uma parede que sobe até a altura da guarda */
      for (i = 0; i + 1 < ps.length; i++) for (var t = 0.1; t < 1; t += 0.2) {
        var p = [ps[i].x + (ps[i + 1].x - ps[i].x) * t, ps[i].z + (ps[i + 1].z - ps[i].z) * t], y = ps[i].y + (ps[i + 1].y - ps[i].y) * t, L = hip(ps[i + 1].x - ps[i].x, ps[i + 1].z - ps[i].z); somaL += L;
        if (paredes.some(function (w) { return y0(w) <= y + 0.1 && y1(w) >= y + 0.9 && distPol(p, ret(w)) < (vao ? 0.12 : 0.25); })) perto += L; n++;
      }
      var parede = perto > 0.8 * somaL; void n; void ya;
      if (vao && parede) return;
      if (!vao && baixo && c.rampa && info.par.desnivel < 0.05) return;
      var og = { altura: H, espac: 1.20, balaustre: N.vaoLuz.v };
      if (!vao) {
        /* corrimão duplo do lado de quem anda: a 40 mm livres da guarda (8 cm de eixo a eixo) */
        var pm = pontas(c).ini, a0 = ps[0], a1 = ps[1], nx = -(a1.z - a0.z), nz = a1.x - a0.x, C = hip(nx, nz) || 1, para = ((pm.x - a0.x) * nx + (pm.z - a0.z) * nz) / C > 0 ? 1 : -1, desl = parede ? 0.03 : 0.08;
        og.c1Altura = N.corrimao.v[0]; og.c2Altura = N.corrimao.v[1]; og.c1Desloc = og.c2Desloc = para * desl; og.cProlonga = N.prolonga.v;
        if (parede) { og.soCorrimao = true; og.lado = -para; }
        else if (c.rampa) og.guia = N.guia.v;
        if (baixo && c.rampa) og.soCorrimao = true;
      }
      var g = A.guarda(ps, og); if (!g) return; g.guarda.host = { id: idE, lado: lado, ordem: ordem }; if (c.nivelId != null) g.nivelId = c.nivelId;
      if (og.soCorrimao) resumo.corrimao++; else resumo.guarda++;
      ops.push({ op: "criar", id: novoId("g"), caixa: A.paraOp(g) });
    });
    void W; return { ops: ops, resumo: resumo };
  }

  /* piso tátil de alerta: na largura toda, antes do primeiro degrau e depois do último (afastado até um piso); na rampa, junto do pé e a 0,25 m do topo */
  function tatil(o, M, c, novoId) {
    var info = c.escada || c.rampa, pt = pontas(c), W = info.par.largura, L = 0.30, ops = [], af = c.escada ? info.calc.p : 0;
    if (c.rampa && num(info.calc.inclinacao, 0) < 5) return ops; var ini = -(af + L / 2), fim = (c.escada ? af : 0.25) + L / 2;
    [[pt.ini, ini, info.par.base, "ini"], [pt.fim, fim, info.par.base + info.par.desnivel, "fim"]].forEach(function (q) { var P = q[0]; ops.push({ op: "familia", id: novoId("t"), famId: "acs-piso-tatil", tipoId: "alerta", x: r4(P.x + q[1] * P.dx), y: r4(q[2]), z: r4(P.z + q[1] * P.dz), rotY: r4(Math.atan2(-P.dx, -P.dz)), inst: { Comprimento: r4(W), Largura: L }, segue: { id: c.id, ponta: q[3], u: r4(q[1] - (q[3] === "fim" ? af : -af)), k: c.escada ? (q[3] === "fim" ? 1 : -1) : 0 } }); });
    return ops;
  }

  /* O que a IT 08 exige da escada de emergência e o modelo não prova (ok null = conferir). ⚠ Vai na tela ao criar E na conferência das folhas (js/escfolhas.js): antes só
     aparecia ao criar, e a escada externa aberta não dizia nada da parede de 2 h nem da distância das janelas, que é o que a faz valer como saída. */
  function exigencias(M) {
    if (M && M.caixa === "EP") return [["Paredes da caixa", "2 h de fogo", "bloco de 15 cm: conferir a classe com o fabricante", null, IT + "5.7.8.1 a"], ["Portas", "PCF P-60", "PCF P-60", true, IT + "5.7.8.1 b"], ["Janela em cada pavimento", "0,80 m² no mínimo, a até 15 cm do teto", "lançar na parede externa", null, IT + "5.7.8.2"], ["Ventilação embaixo", "1,20 m² junto ao piso", "lançar", null, IT + "5.7.8.4"]];
    if (M && M.caixa === "PF") return [["Paredes da caixa", "4 h de fogo", "bloco de 20 cm: conferir a classe com o fabricante", null, IT + "5.7.9.1 a"], ["Portas", "PCF P-60 na antecâmara e na escada", "2 por pavimento", true, IT + "5.7.9.1 c e 5.7.10.1 c"], ["Antecâmara", "1,80 m de comprimento", "1,80 m", true, IT + "5.7.10.1 a"], ["Dutos de entrada e de saída de ar", "0,84 m² cada um, no mínimo", "lançar os dois dutos", null, IT + "5.7.11"]];
    if (M && M.id === "externa") return [["Porta de acesso", "PCF P-60 em cada pavimento", "lançar", null, IT + "5.7.14.1 a"], ["Parede do prédio junto à escada", "2 h de fogo", "conferir a classe da parede", null, IT + "5.7.14.1 d"], ["Janelas do prédio até a escada", "3 m (altura até 12 m) ou 8 m (acima de 12 m)", "conferir", null, IT + "5.7.14.1 e"], ["Estrutura da escada", "incombustível, 2 h de fogo", "aço: conferir a proteção com o responsável pela estrutura", null, IT + "5.7.14.1 g"], ["Altura da edificação", "até 30 m", "conferir", null, IT + "5.7.14.1 i"]];
    return [];
  }

  /* CAIXA da escada enclausurada: paredes em volta, porta corta-fogo na entrada de cada pavimento e, na à prova de fumaça, a antecâmara de 1,80 m com a segunda porta */
  /* a caixa inteira (paredes e antecâmara) também precisa caber */
  function zonaCaixa(o, M, c) { var L = [], k = 0; caixaEscada(o, M, c, function (x) { return x + (++k); }).paredes.forEach(function (w) { L.push({ P: encolhe(ret(w), 0.012), a: y0(w) + 0.05, b: y1(w) - 0.05, nome: "a caixa da escada" }); }); return L; }
  function caixaEscada(o, M, c, novoId) {
    var A = dep("BimEdit", "./bimedit.js"), par = c.escada.par, W = par.largura, calc = c.escada.calc, g = par.giro === "esquerda" ? -1 : 1, d = [Math.cos(par.ang), Math.sin(par.ang)], r = [-d[1], d[0]], e = M.caixa === "PF" ? 0.20 : 0.15, fol = 0.02, land = 1.30, uFim = (c.escada.k[0] - 1) * calc.p + W + fol, w0 = -g * (W / 2 + fol), w1 = g * (W * 1.5 + par.vao + fol), ops = [], ps = [], pts = [];
    var andares = [[par.base, par.base + par.desnivel], [par.base + par.desnivel, par.base + par.desnivel + num(o.peCima, par.desnivel)]];
    function P(u, w) { return { x: par.x + u * d[0] + w * r[0], z: par.z + u * d[1] + w * r[1] }; }
    andares.forEach(function (an, k) {
      var h = e / 2, us = [-land - h, uFim + h], ws = [w0 - g * h, w1 + g * h], U0 = us[0], cxs = [[P(U0, ws[0]), P(us[1], ws[0])], [P(us[1], ws[0]), P(us[1], ws[1])], [P(us[1], ws[1]), P(U0, ws[1])], [P(U0, ws[1]), P(U0, ws[0])]], frente;
      cxs.forEach(function (q, i) { var cx = A.parede(q[0], q[1], e, r4(an[1] - an[0]), an[0]); if (!cx) return; if (c.nivelId != null && !k) cx.nivelId = c.nivelId; var id = novoId("p"); ops.push({ op: "criar", id: id, caixa: cx }); pts.push(cx); if (i === 3) frente = id; });
      var wc = k ? g * (W + par.vao) : 0, meioW = (ws[0] + ws[1]) / 2;
      function porta(id, t) { ops.push({ op: "familia", id: novoId("d"), famId: "ra-porta-corta-fogo", tipoId: "p60-90b", host: { id: id, t: r4(t) }, inst: {} }); }
      /* a parede da frente vai de ws[1] para ws[0]: t cresce ao contrário de w quando g > 0 */
      porta(frente, (meioW - wc) * (ws[1] > ws[0] ? 1 : -1));
      if (M.caixa === "PF") {
        var U1 = U0 - 1.80 - e, f2x = [[P(U0, ws[0]), P(U1, ws[0])], [P(U1, ws[1]), P(U0, ws[1])], [P(U1, ws[1]), P(U1, ws[0])]], f2id; f2x.forEach(function (q, i) { var cx = A.parede(q[0], q[1], e, r4(an[1] - an[0]), an[0]); if (!cx) return; var id = novoId("p"); ops.push({ op: "criar", id: id, caixa: cx }); pts.push(cx); if (i === 2) f2id = id; });
        porta(f2id, (meioW - wc) * (ws[1] > ws[0] ? 1 : -1));
      }
    });
    return { ops: ops, paredes: pts, conf: exigencias(M) };
  }

  /* ------------------------------------------------------------ O QUADRO exigido × projeto */
  function quadro(c, est) {
    var L = [], info = c.escada || c.rampa, par = info.par, K = info.calc, M = modelo(par.modelo) || {}, W = par.largura, rota = M.rota !== false && ["leque", "caracol", "helicoidal"].indexOf(par.forma) < 0;
    function li(item, ex, pj, ok, f) { L.push({ item: item, exigido: ex, projeto: pj, ok: ok, fonte: f }); }
    var gs = arr(est && est.caixas).filter(function (g) { return g && g.tipo === "guarda" && g.guarda && g.guarda.host && String(g.guarda.host.id) === String(c.id); }), lados = Object.keys(info.caminhos).filter(function (k) { return !/^vao/.test(k); }), duplo = gs.filter(function (g) { var p = g.guarda.par; return lados.indexOf(g.guarda.host.lado) >= 0 && Math.abs(num(p.c1Altura, 0) - 0.92) < 0.011 && Math.abs(num(p.c2Altura, 0) - 0.70) < 0.011; }), Hg = gs.filter(function (g) { return !g.guarda.par.soCorrimao; }).reduce(function (m, g) { return Math.min(m, num(g.guarda.par.altura, 0)); }, Infinity);
    if (c.escada) {
      var G = info.geo || {}, lanc = 0, lm = rota ? N.larguraAcs : (par.forma === "helicoidal" ? N.larguraSaida : N.larguraUni);
      li("Espelho", "16 a 18 cm", f1(K.e * 100) + " cm", K.e >= 0.16 - 1e-4 && K.e <= 0.18 + 1e-4, N.espelho.f); li("Piso", "28 a 32 cm", f1(K.p * 100) + " cm", K.p >= 0.28 - 1e-6 && K.p <= 0.32 + 1e-6, N.piso.f);
      li("Piso + 2 espelhos", "63 a 64 cm", f1((2 * K.e + K.p) * 100) + " cm", 2 * K.e + K.p >= 0.63 - 1e-4 && 2 * K.e + K.p <= 0.64 + 1e-4, N.soma.f);
      li("Largura", "≥ " + f2(lm.v) + " m", f2(W) + " m", W >= lm.v - 1e-6, lm.f);
      (info.lances.length && par.forma !== "leque" ? info.lances.map(function (l) { return l.k * K.e; }) : [par.desnivel]).forEach(function (h) { lanc = Math.max(lanc, h); }); li("Altura entre patamares", "≤ 3,20 m", f2(lanc) + " m", lanc <= N.patamarH.v + 1e-6, N.patamarH.f);
      var pats = arr(info.prismas).filter(function (q) { return q.papel === "patamar"; }).concat(info.patamar ? [info.patamar] : []); if (pats.length) { var cp = par.forma === "retaP" ? num(G.patamar, 0) : W; li("Patamar", "≥ 1,20 m", f2(cp) + " m", cp >= 1.2 - 1e-6, par.forma === "retaP" ? N.patamarC.f + " e " + IT + "5.7.3.3 a" : N.patamarC.f + " e " + IT + "5.7.3.3 b"); }
      if (par.forma === "U") li("Espaço entre lances", "≥ 10 cm", f1(num(par.vao, 0) * 100) + " cm", num(par.vao, 0) >= 0.1 - 1e-6, N.entreLances.f);
      if (G.estreito != null) { var es = par.forma === "helicoidal" ? N.estreitoSaida : N.estreitoUni; li("Parte estreita do degrau", "≥ " + f1(es.v * 100) + " cm", f1(G.estreito * 100) + " cm", G.estreito >= es.v - 1e-4, es.f); }
      li("Espelho", rota ? "fechado" : "livre no acesso restrito", par.forma === "caracol" ? "aberto" : "fechado", !rota || par.forma !== "caracol", N.espelhoVazado.f);
      var hl = alturaLivre(c, est); li("Altura livre sobre os degraus", "≥ 2,10 m", hl == null ? "sem laje em cima" : f2(hl) + " m", hl == null ? true : hl >= N.cabeca.v - 0.005, N.cabeca.f);
      li("Rota acessível", "", rota ? "serve" : "não serve como rota acessível", null, rota ? N9 + "6.8" : (M.saida || REST));
    } else {
      var fx = K.faixa, hs = K.h; li("Inclinação", "≤ " + (par.reforma ? "12,50" : "8,33") + "%", f2(K.inclinacao) + "%", true, N9 + "6.6.2.1"); li("Desnível por segmento", "≤ " + f2(K.hMax) + " m (" + fx + ")", f2(hs) + " m", hs <= K.hMax + 1e-6, N9 + "6.6.2.1, tabela " + (/reforma/.test(fx) ? "5" : "4")); li("Segmentos", K.inclinacao > 6.25 && !par.reforma ? "≤ 15" : "sem limite", String(K.segmentos), K.inclinacao <= 6.25 || K.segmentos <= 15, N9 + "tabela 4");
      li("Largura", "≥ 1,20 m", f2(W) + " m", W >= 1.2 - 1e-6, N.rampaL.f); if (K.segmentos > 1) li("Patamar", "≥ 1,20 m", f2(par.forma === "L" ? Math.min(par.patamar, Math.max(W, 1.2)) : par.patamar) + " m", par.patamar >= 1.2 - 1e-6, N.rampaP.f); if (par.forma === "curva") li("Raio interno", "≥ 3,00 m", f2(K.raio) + " m", K.raio >= 3 - 1e-6, N.raio.f);
      li("Inclinação transversal", "≤ " + (M.externa ? "3" : "2") + "%", "0%", true, N.transv.f);
    }
    var baixo = par.desnivel <= N.desnivelGuarda.v + 1e-9; if (!(c.rampa && par.desnivel < 0.05)) li("Corrimão", "duplo, 0,92 e 0,70 m, nos 2 lados", duplo.length >= Math.min(2, lados.length) || c.rampa && duplo.length >= lados.length ? "duplo, dos 2 lados" : (par.forma === "caracol" && duplo.length ? "duplo, do lado de fora" : duplo.length + " de " + lados.length + " lado(s)"), par.forma === "caracol" ? duplo.length > 0 : duplo.length >= lados.length, N.corrimao.f);
    if (!baixo && isFinite(Hg)) { var hg = M.externa ? N.guardaExt : N.guarda; li("Guarda-corpo", "≥ " + f2(hg.v) + " m", f2(Hg) + " m", Hg >= hg.v - 1e-6, hg.f); }
    return L;
  }
  /* a menor altura livre sobre a linha dos bocéis: contra as lajes de cima, já com o vão aberto */
  function alturaLivre(c, est) {
    var E = c.escada, m = null, K = E.calc, base = E.par.base, topo = base + E.par.desnivel, A = EF().eixo(c), tot = 0, i, L = [];
    var lajes = arr(est && est.caixas).filter(function (l) { return l && l.tipo === "laje" && y0(l) > base + 1 && y0(l) < topo + 0.01; }); if (!lajes.length) return null;
    for (i = 0; i + 1 < A.length; i++) { L.push(tot); tot += hip(A[i + 1][0] - A[i][0], A[i + 1][1] - A[i][1]); } void L;
    pegadaComCota(c).forEach(function (q) { q.pts.forEach(function (p) { lajes.forEach(function (l) { var P = l.contorno ? l.contorno.map(function (v) { return [v.x, v.z]; }) : ret(l); if (!dentro(p, P) || arr(l.furos).some(function (f) { return dentro(p, arr(f.pts || f).map(function (v) { return [v.x, v.z]; })); })) return; var h = y0(l) - q.y; if (h > 0 && (m == null || h < m)) m = h; }); }); }); void K;
    return m == null ? null : r4(m);
  }
  function pegadaComCota(c) {   /* pontos de cada piso com a cota dele (5 na largura, meio do degrau) */
    var E = c.escada, K = E.calc, L = [], ac = 0, base = E.par.base, j;
    E.lances.forEach(function (l) { var d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]]; for (j = 1; j < l.k; j++) { var u = (j - 0.5) * K.p; L.push({ y: l.y + j * K.e, pts: [-0.45, -0.2, 0, 0.2, 0.45].map(function (w) { return [l.x + u * d[0] + w * l.largura * r[0], l.z + u * d[1] + w * l.largura * r[1]]; }) }); } ac += l.k; });
    arr(E.prismas).concat(E.patamar ? [{ papel: "patamar", pts: E.patamar.pts, y1: E.patamar.y1 }] : []).forEach(function (q) { if (q.papel === "patamar" || q.papel === "degrau") L.push({ y: q.y1, pts: [meio(q.pts.map(function (v) { return [v.x, v.z]; }))] }); }); void base; void ac;
    return L;
  }

  /* ------------------------------------------------------------ RESOLVER */
  function tentar(o, M, x, z, giro) {
    var p = peca(o, M, x, z, giro); if (!p.ok) return p; var c = p.c, est = o.estado, ig = o._ignorar;
    if (c.escada && !o.semVao && c.escada.vao) { var ec = espessuraEmCima(est, c.escada.vao, o._topo); if (ec.esp != null && Math.abs(ec.esp - num(o._esp, 0.15)) > 1e-4) { o._esp = ec.esp; p = peca(o, M, x, z, giro); if (!p.ok) return p; c = p.c; } p.temLaje = ec.esp != null; p.forro = ec.forro; }
    c.id = o._id; p.c = c; p.faltam = conferirEspaco(est, c, { ignorar: ig, zonas: M.caixa ? zonaCaixa(o, M, c) : null });
    if (c.escada && c.escada.vao) { var v = BA().vaoNaLaje(arr(est && est.caixas).filter(function (q) { return !(q && ig[q.id]); }), c, c.escada.vao); p.conflitos = v.conflitos; } else p.conflitos = [];
    p.livre = !p.faltam.length && !p.conflitos.length; return p;
  }
  function resolver(o) {
    o = Object.assign ? Object.assign({}, o) : JSON.parse(JSON.stringify(o)); var M = modelo(o.modelo), est = o.estado; if (!M) return { ok: false, motivo: "Escolha um modelo." };
    if (M.tipo === "comando") return { ok: false, comando: M.comando, motivo: "A escada de marinheiro sai pela ferramenta de acessos metálicos." };
    var id = String(o.id || proximoId(est, M.tipo === "escada" ? "ESC" : "RMP")), seq = {}, ig = {}; arr(est && est.caixas).forEach(function (q) { if (q && (String(q.id) === id || String(q.id).indexOf(id + "-") === 0)) ig[q.id] = 1; }); o._ignorar = ig; o._id = id;
    function novoId(k) { seq[k] = (seq[k] || 0) + 1; return id + "-" + k + seq[k]; }
    if (M.tipo === "familia") { var fo = { op: "familia", id: id, famId: M.famId, tipoId: M.tipoId, x: r4(o.x), y: r4(num(o.base, 0)), z: r4(o.z), rotY: r4(Math.atan2(-Math.cos(o.ang), -Math.sin(o.ang))), inst: {} }; return { ok: true, modelo: M, ops: [fo], lote: { op: "lote", id: "esc-auto-" + id, origem: "escada", pedido: M.nome, ops: apagar(est, id).concat([fo]) }, medidas: [], conferencia: [], avisos: [], faltam: [], alternativas: [] }; }
    /* 1) os pisos acabados de saída e de chegada: primeiro o de saída, depois o de chegada no ponto em que a escada realmente chega */
    var bRef = num(o.base, 0), tRef = num(o.topo, bRef + 2.88), cb = cotaPiso(est, o.x, o.z, bRef), avisos = []; o._base = cb.y; o._topo = tRef; o._esp = num(o.espLaje, 0.15); var giro = o.giro === "esquerda" ? "esquerda" : "direita";
    var p = peca(o, M, o.x, o.z, giro); if (p.ok) { var ch = pontas(p.c).fim, ct = cotaPiso(est, ch.x + ch.dx * 0.3, ch.z + ch.dz * 0.3, tRef, (cb.y + tRef) / 2); if (ct.lido) o._topo = ct.y; else if (M.tipo === "escada") avisos.push("Não achei laje no ponto de chegada: usei a cota do nível (" + f2(tRef) + " m)."); }
    p = tentar(o, M, o.x, o.z, giro); if (!p.ok) return { ok: false, modelo: M, motivo: p.motivo, avisos: avisos, alternativas: outros(o, M), faltam: [] };
    var c = nivelDe(o, p.c), out = { ok: true, id: id, modelo: M, peca: c, calc: (c.escada || c.rampa).calc, avisos: avisos, faltam: p.faltam, bloqueio: p.conflitos, alternativas: [] };
    if (!p.livre && !o.forcar) {
      out.ok = false; out.sugestao = procurar(o, M, giro); out.alternativas = outros(o, M);
      out.motivo = p.faltam.length ? "Não cabe aqui. " + p.faltam[0].texto + "." : "O vão da laje não pode abrir aqui: " + p.conflitos.map(function (q) { return q.texto; }).join("; ") + ".";
      if (p.conflitos.length) avisos.push("Nada foi cortado. Se a escada tiver de ficar aqui, o calculista precisa prever viga de borda em volta do vão.");
    }
    var info = c.escada || c.rampa; avisos.push.apply(avisos, arr(info.avisos).concat(arr(info.calc && info.calc.avisos).filter(function (t) { return c.rampa && !/recomend/.test(t); })));
    if (c.escada && !p.temLaje && !o.semVao) avisos.push("Não há laje em cima deste ponto: nenhum vão foi aberto.");
    if (!M.rota) avisos.push("Este modelo não serve como rota acessível. " + (M.saida || "")); if (M.premoldada) avisos.push("Peça pré-moldada: conferir içamento e apoio com o fabricante.");
    /* 2) o lote */
    var ops = apagar(est, id), cxE = M.caixa ? caixaEscada(o, M, c, novoId) : null; if (cxE) o._paredes = cxE.paredes; if (o.forcar && p.conflitos.length) { delete c.escada.par.abrirLaje; c = BA().escada(c.escada.par); c.id = id; nivelDe(o, c); out.peca = c; }
    ops.push({ op: "criar", id: id, caixa: semId((c.escada ? BA() : BE()).paraOp(c)) }); var G = guardas(o, M, c, id, novoId); ops = ops.concat(G.ops, tatil(o, M, c, novoId), cxE ? cxE.ops : []);
    out.ops = ops; out.lote = { op: "lote", id: "esc-auto-" + id, origem: "escada", pedido: M.nome, ops: ops }; out.guardas = G.resumo;
    out.vaoArea = c.escada && c.escada.vao && p.temLaje && !p.conflitos.length ? r4(Math.abs(areaP(c.escada.vao))) : 0;
    /* 3) a conferência roda sobre o estado COMO FICA (com o vão aberto e os corrimãos no lugar) */
    var dep2 = simular(est, ops), c2 = dep2 && arr(dep2.caixas).filter(function (q) { return q && String(q.id) === id; })[0]; out.medidas = quadro(c2 || c, dep2 || est); exigencias(M).forEach(function (q) { out.medidas.push({ item: q[0], exigido: q[1], projeto: q[2], ok: q[3], fonte: q[4] }); });
    out.conferencia = conferencia(M, c); if (!out.ok) { out.lotePronto = out.lote; out.lote = null; }
    return out;
  }
  function semId(c) { delete c.id; return c; }
  function areaP(P) { var a = 0, i, p, q; for (i = 0; i < P.length; i++) { p = P[i]; q = P[(i + 1) % P.length]; a += p.x * q.z - q.x * p.z; } return a / 2; }
  /* o que o projeto ainda precisa e o programa não decide: vai para a tela, nunca para a folha */
  function conferencia(M, c) {
    var L = []; if (M.tipo === "escada") { L.push("Estrutura da escada: calcular (peso próprio, sobrecarga e apoio nos patamares).", "Largura pela população: a unidade de passagem é 0,55 m (IT 08, 5.4). Confira em Auditar incêndio."); if (c.escada && c.escada.vao) L.push("Reforço das bordas do vão da laje: definir com o calculista.");
      L.push("Faixa do degrau: 3 cm em cor contrastante é medida de partida. O item 5.4.4 da NBR 9050 não foi lido: conferir."); }
    L.push("Placa de pavimento e luz de emergência: use Lançar extintores, placas e luminárias depois de colocar a escada."); return L;
  }
  function apagar(est, id) { var L = []; arr(est && est.caixas).concat(arr(est && est.familias)).forEach(function (q) { if (q && q.id != null && (String(q.id) === id || String(q.id).indexOf(id + "-") === 0)) L.push({ op: "apagar", id: q.id }); }); return L; }
  function proximoId(est, pre) { var n = 1, tem = {}; arr(est && est.caixas).concat(arr(est && est.familias)).forEach(function (q) { if (q) tem[q.id] = 1; }); while (tem[pre + n]) n++; return pre + n; }
  function simular(est, ops) {   /* só as caixas: o bastante para a altura livre e o corrimão */
    try { var L = JSON.parse(JSON.stringify(arr(est && est.caixas))), por = {}; L.forEach(function (q) { por[q.id] = q; }); ops.forEach(function (q) { if (q.op === "apagar") { L = L.filter(function (z) { return z.id !== q.id; }); } else if (q.op === "criar") { var z = JSON.parse(JSON.stringify(q.caixa)); z.id = q.id; L.push(z); } }); void por; var s = { caixas: L, familias: [] }; BA().derivar(s); return s; } catch (e) { return null; }
  }
  /* a posição mais perto que cabe: até 3 m para os quatro lados, de 10 em 10 cm perto e de 20 em 20 cm longe */
  function procurar(o, M, giro) {
    var d = [Math.cos(o.ang), Math.sin(o.ang)], r = [-d[1], d[0]], C = [], i, j; for (i = -30; i <= 30; i++) for (j = -30; j <= 30; j++) if ((i || j) && (hip(i, j) <= 15 || i % 2 === 0 && j % 2 === 0)) C.push([i / 10, j / 10, hip(i, j)]); C.sort(function (a, b) { return a[2] - b[2]; });
    for (i = 0; i < C.length; i++) { var x = o.x + C[i][0] * d[0] + C[i][1] * r[0], z = o.z + C[i][0] * d[1] + C[i][1] * r[1], p = tentar(o, M, x, z, giro); if (p.ok && p.livre) { var t = []; if (C[i][0]) t.push(f2(Math.abs(C[i][0])) + " m para " + (C[i][0] > 0 ? "a frente" : "trás")); if (C[i][1]) t.push(f2(Math.abs(C[i][1])) + " m para a " + (C[i][1] > 0 ? "direita" : "esquerda")); return { x: r4(x), z: r4(z), giro: giro, texto: "Mover " + t.join(" e ") }; } }
    return null;
  }
  function outros(o, M) {
    var L = []; MODELOS.forEach(function (m) { if (L.length >= 4 || m.id === M.id && 0 || m.tipo !== M.tipo || m.caixa || m.externa || m.premoldada || m.soleira || m.material && m.tipo === "rampa" || (M.rota && !m.rota)) return; ["direita", "esquerda"].some(function (g) { if (m.id === M.id && g === (o.giro || "direita")) return false; var p = tentar(o, m, o.x, o.z, g); if (p.ok && p.livre) { L.push({ modelo: m.id, giro: g, nome: m.nome + (m.forma === "reta" || m.forma === "retaP" ? "" : ", virando à " + g) }); return true; } return false; }); });
    return L;
  }

  /* clicou perto de uma parede paralela à subida (até 40 cm da lateral): a escada encosta nela, com o corrimão na parede */
  function encostar(est, o) {
    var M = modelo(o.modelo) || {}, W = num(o.largura, num(M.largura, 1.20)), d = [Math.cos(o.ang), Math.sin(o.ang)], r = [-d[1], d[0]], m = null, base = num(o.base, 0);
    arr(est && est.caixas).forEach(function (w) {
      if (!w || w.tipo !== "parede" || y0(w) > base + 0.5 || y1(w) < base + 1) return; var u = [Math.cos(num(w.rotY, 0)), -Math.sin(num(w.rotY, 0))]; if (Math.abs(u[0] * d[1] - u[1] * d[0]) > 0.03) return;
      var a = (o.x + d[0] - w.cx) * u[0] + (o.z + d[1] - w.cz) * u[1]; if (Math.abs(a) > num(w.comprimento, 0) / 2 + 0.3) return; var s = (w.cx - o.x) * r[0] + (w.cz - o.z) * r[1], L = s >= 0 ? 1 : -1, g = Math.abs(s) - num(w.espessura, 0) / 2 - W / 2; if (Math.abs(g) <= 0.40 && (!m || Math.abs(g) < Math.abs(m.g))) m = { g: g, L: L };
    });
    return m ? { x: r4(o.x + r[0] * m.L * m.g), z: r4(o.z + r[1] * m.L * m.g), encostou: true } : { x: o.x, z: o.z };
  }

  /* ------------------------------------------------------------ PRÉVIA EM PLANTA */
  function svg(res, est, mini) {
    var c = res.peca; if (!c) return ""; var pe = pegada(c), info = c.escada || c.rampa, V = info.vao, b = [Infinity, -Infinity, Infinity, -Infinity], pt = pontas(c), W = info.par.largura; pe.concat(mini ? [] : [faixa(pt.ini, -1.2, 0, W), faixa(pt.fim, 0, 1.2, W)]).forEach(function (P) { P.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); }); });
    var mg = mini ? 0.12 : 0.8; b = [b[0] - mg, b[1] + mg, b[2] - mg, b[3] + mg]; var K = 100, s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [b[0] * K, b[2] * K, (b[1] - b[0]) * K, (b[3] - b[2]) * K].map(Math.round).join(" ") + '" style="width:100%;' + (mini ? "height:74px" : "max-height:340px") + ';background:#fff">', dd = info.par.base + 1.2, ru = {}; arr(res.faltam).forEach(function (f) { ru[f.id] = 1; }); arr(res.bloqueio).forEach(function (f) { ru[f.id] = 1; });
    function pol(P, at) { return '<polygon points="' + P.map(function (p) { return (p[0] * K).toFixed(1) + "," + (p[1] * K).toFixed(1); }).join(" ") + '" ' + at + "/>"; }
    arr(est && est.caixas).forEach(function (w) { if (!w) return; if ((w.tipo === "parede" || w.tipo === "pilar") && y0(w) < dd && y1(w) > dd - 1) s += pol(ret(w), 'fill="' + (ru[w.id] ? "#d9534f" : "#8d949c") + '"'); if (w.tipo === "viga" && ru[w.id]) s += pol(ret(w), 'fill="none" stroke="#d9534f" stroke-width="3" stroke-dasharray="10 6"'); });
    if (V && !mini) s += pol(V.map(function (q) { return [q.x, q.z]; }), 'fill="rgba(47,111,235,.08)" stroke="#2f6feb" stroke-width="2.5" stroke-dasharray="10 6"');
    if (c.escada) info.lances.forEach(function (l) { var d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]], w = l.largura / 2, u; for (u = 0; u < l.k - 1; u++) s += pol([[u, -w], [u + 1, -w], [u + 1, w], [u, w]].map(function (q) { return [l.x + q[0] * info.calc.p * d[0] + q[1] * r[0], l.z + q[0] * info.calc.p * d[1] + q[1] * r[1]]; }), 'fill="#fff" fill-opacity=".6" stroke="#1d242c" stroke-width="1.5"'); });
    pe.slice(c.escada ? info.lances.length : 0).forEach(function (P) { s += pol(P, 'fill="#fff" fill-opacity=".6" stroke="#1d242c" stroke-width="1.5"'); });
    var ax = c.escada ? EF().eixo(c) : [[pt.ini.x, pt.ini.z]].concat(info.lances.map(function (l) { var u = num(info.calc.comprimentoSegmento, 0); return l.curvo ? null : [l.x + u * Math.cos(l.ang), l.z + u * Math.sin(l.ang)]; }).filter(Boolean)); if (ax.length > 1) s += '<polyline points="' + ax.map(function (p) { return (p[0] * K).toFixed(1) + "," + (p[1] * K).toFixed(1); }).join(" ") + '" fill="none" stroke="#2f6feb" stroke-width="2.5"/>'; s += '<circle cx="' + pt.ini.x * K + '" cy="' + pt.ini.z * K + '" r="6" fill="#2f6feb"/>' + pol([[pt.fim.x, pt.fim.z], [pt.fim.x - pt.fim.dx * 0.2 - pt.fim.dz * 0.09, pt.fim.z - pt.fim.dz * 0.2 + pt.fim.dx * 0.09], [pt.fim.x - pt.fim.dx * 0.2 + pt.fim.dz * 0.09, pt.fim.z - pt.fim.dz * 0.2 - pt.fim.dx * 0.09]], 'fill="#2f6feb"');
    return s + "</svg>";
  }

  var EscadaAuto = { exigencias: exigencias, MODELOS: MODELOS, N: N, modelo: modelo, degraus: degraus, resolver: resolver, encostar: encostar, quadro: quadro, alturaLivre: alturaLivre, cotaPiso: cotaPiso, pegada: pegada, pontas: pontas, svg: svg, _int: { conferirEspaco: conferirEspaco, simular: simular, ret: ret, dentro: dentro, faixa: faixa } };
  global.EscadaAuto = EscadaAuto;
  if (typeof module !== "undefined" && module.exports) module.exports = EscadaAuto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
