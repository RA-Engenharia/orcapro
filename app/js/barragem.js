/* =====================================================================
 * barragem.js — BARRAGEM DE TERRA HOMOGÊNEA (NativBIM Terraplenagem e infraestrutura). Motor PURO (ES5, Node-testável).
 *   Barragem.calcular(e) → resultado NativCalc + { vert, onda, borda, percola, estab, volumes, ... }
 *
 * O QUE CALCULA (pré-dimensionamento):
 *  - vertedouro: Q = C · L · H^1,5 → carga e nível máximo;
 *  - borda livre: onda pelo crescimento limitado por fetch (SPM, 1984), espraiamento de Hunt com a rugosidade do
 *    talude e sobrelevação do vento V²F/(63000·D); mínimos do guia da ANA (3,0 m sobre o nível normal e 1,0 m sobre
 *    a cheia, barragem de aterro);
 *  - percolação no maciço (Casagrande: ponto de entrada a 0,3 da projeção molhada; parábola de Kozeny com tapete
 *    drenante; sem tapete, Schaffernak ou Casagrande no talude) e na fundação (Darcy, por cima);
 *  - piping: gradiente médio de saída contra o crítico γsub/γw e a razão de Lane;
 *  - filtro de Terzaghi (D15 ≤ 5·d85; D15 ≥ 5·d15; CNU < 10);
 *  - estabilidade (Bishop, js/infcontestab.js): jusante em regime permanente (FS ≥ 1,5), montante em rebaixamento
 *    rápido (≥ 1,3) e final de construção com ru (≥ 1,4) — valores do manual do empreendedor da ANA, módulo 2;
 *  - volumes e enquadramento na Política Nacional de Segurança de Barragens (Lei 12.334/2010, com a 14.066/2020).
 *
 * ⚠ NÃO é projeto de barragem: não há estudo hidrológico (a cheia é informada), rede de fluxo, adensamento,
 * sismo, ruptura hipotética nem instrumentação. Barragem exige responsável técnico e licença.
 * ===================================================================== */
(function (global) {
  "use strict";

  var G = 9.81, GW = 9.81;
  /* razão de Lane (1935) mínima por material de fundação — tabela reproduzida em manuais de pequenas barragens;
     a fonte original não foi relida aqui: a janela pede conferência */
  var LANE = { silte: ["Areia muito fina ou silte", 8.5], areiaFina: ["Areia fina", 7], areiaMedia: ["Areia média", 6], areiaGrossa: ["Areia grossa", 5], pedregulhoFino: ["Pedregulho fino", 4], pedregulhoGrosso: ["Pedregulho grosso com blocos", 3], argilaMole: ["Argila mole", 3], argilaMedia: ["Argila média", 2], argilaRija: ["Argila rija", 1.8] };

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }
  function sci(v) { if (!(v > 0)) return "-"; var e = Math.floor(Math.log(v) / Math.LN10 + 1e-9); return br(v / Math.pow(10, e), 1) + "×10^" + e; }

  /* vento (km/h) e fetch (km) → altura significativa (m), período (s) e espraiamento num talude 1:m com rugosidade K */
  function onda(Vkmh, Fkm, m, K, D) {
    var U = Vkmh / 3.6, UA = 0.71 * Math.pow(U, 1.23), F = Fkm * 1000;
    var Hs = 0.0016 * UA * Math.sqrt(F / G), T = 0.2857 * Math.pow(UA * F / (G * G), 1 / 3), Lw = G * T * T / (2 * Math.PI);
    var R = K * (1 / m) * Math.sqrt(Hs * Lw), S = D > 0 ? Vkmh * Vkmh * Fkm / (63000 * D) : 0;
    return { V: Vkmh, UA: UA, Hs: Hs, T: T, L: Lw, R: R, S: S, total: R + S };
  }

  /* linha freática no maciço: x medido a partir do pé de montante */
  function percolar(p) {
    var h = p.NA, xb = p.mm * p.H + p.bc + p.mj * p.H, molhado = p.mm * p.NA, xB = 0.7 * molhado, r = {};
    if (p.Ld > 0) {
      var xd = xb - p.Ld, d = xd - xB;
      if (!(d > 0)) return null;
      var y0 = Math.sqrt(d * d + h * h) - d;
      r = { tipo: "tapete", d: d, y0: y0, q: p.k * y0, xd: xd, saida: 0 };
      r.y = function (x) { return x >= xd ? 0 : Math.min(h, Math.sqrt(y0 * y0 + 2 * y0 * (xd - x))); };
    } else {
      var dd = xb - xB, al = Math.atan(1 / p.mj), s2 = Math.sin(al) * Math.sin(al), a, q, forma;
      if (al < Math.PI / 6) {
        var c = dd / Math.cos(al), dentro = c * c - h * h / s2; if (!(dentro >= 0)) return null;
        a = c - Math.sqrt(dentro); q = p.k * a * Math.sin(al) * Math.tan(al); forma = "Schaffernak";
      } else {
        var s = Math.sqrt(dd * dd + h * h), dentro2 = s * s - h * h / s2; if (!(dentro2 >= 0)) return null;
        a = s - Math.sqrt(dentro2); q = p.k * a * s2; forma = "Casagrande";
      }
      var ys = a * Math.sin(al), xs = xb - a * Math.cos(al), K2 = (h * h - ys * ys) / Math.max(1e-6, xs - xB);
      r = { tipo: forma, d: dd, q: q, a: a, saida: ys, xs: xs };
      r.y = function (x) { return x >= xs ? Math.max(0, (xb - x) * Math.tan(al)) : Math.min(h, Math.sqrt(ys * ys + K2 * (xs - x))); };
    }
    var pts = [], i, N = 30, x0 = molhado, x1 = p.Ld > 0 ? r.xd : r.xs;
    /* a parábola nasce no ponto corrigido; na entrada ela é puxada até o nível d'água na face */
    var xLiga = Math.min(x1, x0 + 0.3 * molhado);
    pts.push([x0, h]);
    for (i = 0; i <= N; i++) { var x = xLiga + (x1 - xLiga) * i / N; pts.push([x, Math.min(h, r.y(x))]); }
    pts.push([xb, 0]);
    r.pts = pts; r.xb = xb;
    return r;
  }
  function yLinha(pts, x) {
    var i; if (x <= pts[0][0]) return pts[0][1];
    for (i = 1; i < pts.length; i++) if (x <= pts[i][0]) { var a = pts[i - 1], b = pts[i]; return b[0] - a[0] < 1e-9 ? b[1] : a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return pts[pts.length - 1][1];
  }

  /* círculo crítico de um talude. lado "jusante" (coordenadas normais) ou "montante" (espelhado: X = −x) */
  function analisar(p, perc, lado, agua) {
    var E = ES(); if (!E) return null;
    var mm = p.mm, H = p.H, bc = p.bc, ext = Math.max(1.5 * H, 5), perfil, pts = [], i, fundo = -Math.max(Math.min(p.T || H, 2 * H), 0.5 * H);
    var x0, x1;
    if (lado === "jusante") {
      var xc = mm * H, xb = perc.xb;
      perfil = [xc, H, xc + bc, H, xb, 0, xb + ext, 0];
      for (i = 0; i <= 30; i++) { var x = xc + (xb - xc) * i / 30; pts.push(x, Math.min(yLinha(perc.pts, x), x > xc + bc ? H * (xb - x) / (p.mj * H) : H)); }
      pts.push(xb + ext, 0);
      x0 = xc + bc * 0.5; x1 = xb + 0.5 * H;
    } else {
      perfil = [-(mm * H + bc), H, -mm * H, H, 0, 0, ext, 0];
      /* rebaixamento rápido: o maciço continua saturado até a face; o lago já saiu */
      pts.push(-(mm * H + bc), Math.min(H, yLinha(perc.pts, mm * H + bc)), -mm * H, Math.min(H, yLinha(perc.pts, mm * H)), -mm * p.NA, p.NA, 0, 0, ext, 0);
      x0 = -(mm * H); x1 = 0.5 * H;
    }
    var mac = { nome: "maciço", topo: null, gamma: p.ga, gsat: p.gsat, c: p.c, phi: p.phi }, fun = { nome: "fundação", topo: 0, gamma: p.gaf, gsat: p.gsatf, c: p.cf, phi: p.phif };
    var def = { perfil: perfil, camadas: [mac, fun], fundo: fundo, trinca: "auto", agua: agua === "ru" ? { modo: "ru", ru: p.ru } : { modo: "piezo", pts: pts } };
    var M = E.modelo(def);
    var r = E.buscar(M, "bishop", { malha: { x0: x0, x1: x1, nx: 16, ny: 12, y0: H * 1.05, y1: H * 3.5 }, nRaios: 16 });
    if (r && r.ok) { r.lado = lado; r.perfil = perfil; }
    return r;
  }

  function volume(p, L, Lb) {
    var V = 0, i, N = 200, dy = p.H / N;
    for (i = 0; i < N; i++) { var y = (i + 0.5) * dy; V += (p.bc + (p.mm + p.mj) * (p.H - y)) * (Lb + (L - Lb) * y / p.H) * dy; }
    return V;
  }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC()) return falha("módulos de cálculo não carregados");
    var H = num(e.H, NaN), bc = num(e.crista, NaN), mm = num(e.montante, NaN), mj = num(e.jusante, NaN), NA = num(e.NA, NaN), L = num(e.comprimento, null), Lb = num(e.compBase, null);
    var F = num(e.fetch, NaN), D = num(e.profMedia, NaN), Vn = num(e.vento, 80), Ve = num(e.ventoExc, 160), K = num(e.rugosidade, NaN);
    var Q = num(e.Q, NaN), Lv = num(e.largVert, NaN), tipoV = e.tipoVert || "espessa", C = num(e.C, tipoV === "creager" ? 2.2 : 1.7);
    var ga = num(e.gama, NaN), gsat = num(e.gsat, NaN), c = num(e.c, NaN), phi = num(e.phi, NaN), k = num(e.k, NaN), ru = num(e.ru, null);
    var gaf = num(e.gamaF, NaN), gsatf = num(e.gsatF, NaN), cf = num(e.cF, NaN), phif = num(e.phiF, NaN), kf = num(e.kF, null), T = num(e.T, null), Dc = num(e.corte, 0), Ld = num(e.tapete, 0);
    if (!(H > 0 && H <= 100)) return falha("Informe a altura do maciço (m).");
    if (!(bc > 0)) return falha("Informe a largura da crista (m).");
    if (!(mm >= 1 && mj >= 1)) return falha("Informe os taludes de montante e jusante (horizontal para 1 vertical, pelo menos 1).");
    if (!(NA > 0 && NA < H)) return falha("Informe o nível normal da água acima da base (menor que a altura do maciço).");
    if (!(F > 0 && D > 0)) return falha("Informe o fetch (km) e a profundidade média do reservatório (m).");
    if (!(K > 0.3 && K <= 1)) return falha("Informe a rugosidade do talude de montante (1 liso; 0,55 enrocamento de uma camada).");
    if (!(Q > 0)) return falha("Informe a vazão de cheia de projeto (m³/s), do estudo hidrológico.");
    if (!(Lv > 0 && C > 0)) return falha("Informe a largura do vertedouro (m).");
    if (!(ga > 10 && gsat >= ga && c >= 0 && phi > 0 && phi < 60)) return falha("Informe γ, γ saturado, coesão e atrito do maciço.");
    if (!(k > 0 && k < 0.1)) return falha("Informe a permeabilidade k do maciço em m/s (ex.: 1e-7).");
    if (!(gaf > 10 && gsatf >= gaf && cf >= 0 && phif >= 0)) return falha("Informe γ, γ saturado, coesão e atrito da fundação.");
    var p = { H: H, bc: bc, mm: mm, mj: mj, NA: NA, ga: ga, gsat: gsat, c: c, phi: phi, k: k, ru: ru, gaf: gaf, gsatf: gsatf, cf: cf, phif: phif, T: T, Ld: Ld };

    var Hv = Math.pow(Q / (C * Lv), 2 / 3), NAmax = NA + Hv;
    var oEx = onda(Ve, F, mm, K, D), oNor = onda(Vn, F, mm, K, D);
    var bordaNormal = Math.max(3.0, oEx.total), bordaCheia = Math.max(1.0, oNor.total);
    var cristaMin = Math.max(NA + bordaNormal, NAmax + bordaCheia);

    var perc = percolar(p);
    if (!perc) return falha(Ld > 0 ? "O tapete drenante é longo demais: ele chega ao espelho d'água." : "Geometria sem solução para a linha de saturação: confira os taludes e o nível.");
    var xb = perc.xb, qf = kf > 0 && T > 0 ? kf * NA * T / xb : null;
    var comp = L > 0 ? (L + (Lb > 0 ? Lb : L)) / 2 : null, qTot = perc.q + (qf || 0);
    var iSaida = NA / (xb + 2 * Dc), iCrit = (gsatf - GW) / GW, FSpip = iCrit / iSaida;
    var lane = LANE[e.solo] || null, Cw = (xb / 3 + 2 * Dc) / NA;

    var est = { jusante: analisar(p, perc, "jusante"), montante: analisar(p, perc, "montante"), construcao: ru != null && ru >= 0 ? analisar(p, perc, "jusante", "ru") : null };

    var B = NC().novo("barragem");
    B.premissa("Maciço", "H = " + br(H) + " m, crista " + br(bc) + " m, montante 1:" + br(mm, 1) + ", jusante 1:" + br(mj, 1) + "; γ = " + br(ga, 1) + " / " + br(gsat, 1) + " kN/m³, c' = " + br(c, 0) + " kPa, φ' = " + br(phi, 0) + "°, k = " + sci(k) + " m/s", "projetista / ensaios");
    B.premissa("Reservatório", "nível normal " + br(NA) + " m, fetch " + br(F, 2) + " km, profundidade média " + br(D, 1) + " m, vento " + br(Vn, 0) + " e " + br(Ve, 0) + " km/h", "projetista (80 e 160 km/h são as referências do guia da ANA na falta de dados)");
    B.premissa("Vertedouro", br(Lv) + " m de largura, " + (tipoV === "creager" ? "perfil Creager" : "soleira espessa") + ", C = " + br(C) + "; cheia " + br(Q, 1) + " m³/s → carga " + br(Hv) + " m, nível máximo " + br(NAmax) + " m", "valor usual de C: confirmar no projeto do vertedouro");
    B.premissa("Onda", "Hs = " + br(oEx.Hs) + " m e T = " + br(oEx.T, 1) + " s no vento excepcional; espraiamento " + br(oEx.R) + " m + vento " + br(oEx.S) + " m", "SPM (1984), Hunt, guia da ANA");

    B.ver("Borda livre: crista mínima ≤ crista adotada", cristaMin, H, "m", { fonte: "ANA, guia de projetos de barragens", obs: "nível normal + " + br(bordaNormal) + " m; cheia + " + br(bordaCheia) + " m" });
    B.ver("Crista com largura mínima de 3 m", 3, bc, "m", { fonte: "ANA, manual do empreendedor, módulo 2", obs: "usual entre 6 e 10 m, salvo barragens pequenas" });
    function verFS(nome, r, min) {
      if (r && r.ok) { B.ver(nome + ": FS ≥ " + br(min, 1), min, r.FS, "", { fonte: "ANA, manual do empreendedor, módulo 2" }); B.premissa("Trinca de tração: " + nome.charAt(0).toLowerCase() + nome.slice(1), ES().textoTrinca("", r), "Rankine"); (r.avisos || []).forEach(function (a) { B.aviso(nome + ": " + a); }); }
      else B.pendencia(nome + ": círculo crítico não encontrado.");
    }
    verFS("Talude de jusante em operação", est.jusante, 1.5);
    verFS("Talude de montante no rebaixamento rápido", est.montante, 1.3);
    if (est.construcao) verFS("Final de construção", est.construcao, 1.4);
    else B.pendencia("Final de construção não verificado: informe o ru (poropressão de construção).");
    B.ver("Piping na saída: gradiente crítico ÷ gradiente médio ≥ 3", 3, FSpip, "", { fonte: "ANA, manual do empreendedor, módulo 2 (entre 3 e 5)", obs: "gradiente médio " + br(iSaida, 3) + "; crítico " + br(iCrit) });
    if (lane) { B.ver("Razão de Lane: mínima ≤ disponível", lane[1], Cw, "", { fonte: "Lane (1935)", obs: lane[0] }); B.pendencia("Conferir a razão de Lane mínima na fonte."); }
    else B.pendencia("Informe o material da fundação para a razão de Lane.");
    if (perc.tipo !== "tapete") B.ver("Água saindo no talude de jusante (sem tapete drenante)", perc.saida, 0.05, "m", { soAviso: true, obs: "a água aflora " + br(perc.saida) + " m acima do pé: use tapete ou filtro vertical" });

    var d15f = num(e.d15f, null), d85 = num(e.d85, null), d15 = num(e.d15, null), cnu = num(e.cnu, null);
    if (d15f > 0 && d85 > 0 && d15 > 0) {
      B.ver("Filtro retém o solo: D15 do filtro ≤ 5·d85 do solo", d15f, 5 * d85, "mm", { fonte: "Terzaghi" });
      B.ver("Filtro drena: 5·d15 do solo ≤ D15 do filtro", 5 * d15, d15f, "mm", { fonte: "Terzaghi" });
      if (cnu > 0) B.ver("Uniformidade do filtro (CNU) < 10", cnu, 10, "", { soAviso: true, fonte: "ANA, manual do empreendedor, módulo 2" });
    } else B.pendencia("Filtro não verificado: informe D15 do filtro e d85 e d15 do solo.");

    var res0 = num(e.volReservatorio, null), dano = e.dano || "";
    var motivos = [];
    if (H >= 15) motivos.push("maciço com 15 m ou mais");
    if (res0 >= 3e6) motivos.push("reservatório com 3.000.000 m³ ou mais");
    if (dano === "medio" || dano === "alto") motivos.push("dano potencial associado " + (dano === "alto" ? "alto" : "médio"));
    if (motivos.length) B.aviso("Sujeita à Política Nacional de Segurança de Barragens (Lei 12.334/2010): " + motivos.join(", ") + ".");
    else if (!dano || res0 == null) B.pendencia("Enquadramento na Lei 12.334/2010 incompleto: informe o volume do reservatório e o dano potencial associado.");
    if (qf == null) B.pendencia("Percolação pela fundação não calculada: informe a permeabilidade e a espessura da camada permeável.");
    B.pendencia("Cheia de projeto, tempo de recorrência e amortecimento vêm do estudo hidrológico (a ANA cita no mínimo 1.000 anos quando não há risco de vidas).");
    B.pendencia("Rede de fluxo, recalques, sismo, proteção dos taludes, ruptura hipotética e instrumentação não calculados.");

    var res = B.fechar();
    res.nome = "Barragem de terra";
    res.p = p; res.H = H; res.NA = NA; res.NAmax = NAmax; res.Hv = Hv; res.Q = Q; res.Lv = Lv; res.C = C; res.ondaExc = oEx; res.ondaNor = oNor; res.cristaMin = cristaMin;
    res.perc = perc; res.q = perc.q; res.qf = qf; res.qTotal = comp ? qTot * comp : null; res.iSaida = iSaida; res.FSpip = FSpip; res.Cw = Cw; res.estab = est; res.pnsb = motivos;
    res.L = L; res.volMacico = L > 0 ? volume(p, L, Lb > 0 ? Lb : L) : null; res.areaSecao = (bc + (mm + mj) * H / 2) * H;
    res.volTapete = L > 0 && Ld > 0 ? Ld * num(e.espTapete, 1) * comp : null;
    res.areaMontante = L > 0 ? Math.sqrt(1 + mm * mm) * H * comp : null;
    return res;
  }

  /* ---------- 3D (cm) ---------- */
  function arco(r, espelha) {
    return ES().superficie(r, 30).map(function (q) { return [espelha ? -q[0] : q[0], q[1]]; });
  }
  function cena(res) {
    var p = res.p, H = p.H * 100, mm = p.mm * H, mj = p.mj * H, bc = p.bc * 100, xb = mm + bc + mj, o = xb / 2, S = [], rot = [];
    var Z = Math.max(400, Math.min(2500, H)), ext = Math.max(500, 0.6 * H), fundo = Math.max(100, Math.min(p.T || p.H / 2, p.H) * 100);
    function pf(pts, cor, op, grupo, z0, z1) { S.push({ tipo: "perfil", pontos: pts.map(function (q) { return [q[0] - o, q[1]]; }), z0: z0 == null ? -Z : z0, z1: z1 == null ? Z : z1, grupo: grupo || "solo", cor: cor, opacidade: op }); }
    pf([[-ext, -fundo], [xb + ext, -fundo], [xb + ext, 0], [-ext, 0]], "#8a7458", 1);
    pf([[0, 0], [xb, 0], [mm + bc, H], [mm, H]], "#b88f5e", 0.55, "concreto");
    /* lago */
    pf([[-ext, 0], [p.mm * p.NA * 100, p.NA * 100], [-ext, p.NA * 100]], "#2e7dd1", 0.6, "pressao");
    /* parte saturada dentro do maciço */
    var sat = res.perc.pts.map(function (q) { return [q[0] * 100, q[1] * 100]; });
    pf([[0, 0]].concat(sat), "#4f93d6", 0.55, "pressao", -Z + 3, Z - 3);
    if (p.Ld > 0) pf([[res.perc.xd * 100, 0], [xb, 0], [xb - 60 * p.mj, 60], [res.perc.xd * 100, 60]], "#d9c36a", 1, "pilar", -Z - 2, Z + 2);
    pf([[mm, H], [mm + bc, H], [mm + bc, H + 15], [mm, H + 15]], "#6b6f73", 1, "pilar");
    [["jusante", false], ["montante", true]].forEach(function (l) {
      var r = res.estab[l[0]]; if (!r || !r.ok) return;
      var pa = arco(r, l[1]).map(function (q) { return [q[0] * 100, q[1] * 100]; });
      if (l[1]) pa.reverse();
      var faixa = pa.concat(pa.slice().reverse().map(function (q) { return [q[0], q[1] + Math.max(12, H * 0.012)]; }));
      pf(faixa, l[1] ? "#e07b2a" : "#d93025", 0.95, "pressao", Z + 2, Z + 10);
      var mid = pa[Math.floor(pa.length / 2)];
      rot.push({ x: mid[0] - o, y: mid[1] - 60, z: Z + 20, texto: "FS " + br(r.FS) });
    });
    rot.push({ x: mm + bc / 2 - o, y: H + 90, z: 0, texto: "crista " + br(p.H) + " m" });
    rot.push({ x: -ext * 0.7 - o, y: p.NA * 100 + 50, z: Z, texto: "nível normal " + br(p.NA) + " m" });
    return { solidos: S, barras: [], cargas: [], rotulos: rot, alturaPeca: H };
  }

  /* ---------- seção ---------- */
  function svgSecao(res) {
    var p = res.p, H = p.H, mm = p.mm * H, mj = p.mj * H, bc = p.bc, xb = mm + bc + mj, ext = Math.max(0.3 * xb, H), W = 660, alt = 320;
    var k = Math.min((W - 30) / (xb + 2 * ext), (alt - 90) / (H * 1.35)), X = function (x) { return 15 + (x + ext) * k; }, Y = function (y) { return alt - 70 - y * k; }, o = [];
    function pl(pts) { return pts.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); }).join(" "); }
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    o.push('<rect x="15" y="' + Y(0) + '" width="' + (W - 30) + '" height="30" fill="#d8ccb8"/>');
    o.push('<polygon points="' + pl([[-ext, 0], [p.mm * p.NA, p.NA], [-ext, p.NA]]) + '" fill="#bfdcf5"/>');
    o.push('<polygon points="' + pl([[0, 0], [mm, H], [mm + bc, H], [xb, 0]]) + '" fill="#e8d3b0" stroke="#6b4f2f"/>');
    if (p.Ld > 0) o.push('<polygon points="' + pl([[res.perc.xd, 0], [xb, 0], [xb - 0.6 * p.mj, 0.6], [res.perc.xd, 0.6]]) + '" fill="#d9c36a" stroke="#8a7a2a"/>');
    o.push('<polyline points="' + pl(res.perc.pts) + '" fill="none" stroke="#1b4f8a" stroke-width="2"/>');
    [["jusante", false, "#d93025"], ["montante", true, "#e07b2a"]].forEach(function (l) { var r = res.estab[l[0]]; if (r && r.ok) o.push('<polyline points="' + pl(arco(r, l[1])) + '" fill="none" stroke="' + l[2] + '" stroke-width="2.2"/>'); });
    o.push('<line x1="' + X(-ext) + '" x2="' + X(mm) + '" y1="' + Y(res.NAmax) + '" y2="' + Y(res.NAmax) + '" stroke="#1b4f8a" stroke-dasharray="5 4"/>');
    o.push('<text x="18" y="' + (Y(res.NAmax) - 4) + '" fill="#1b4f8a">cheia ' + br(res.NAmax) + " m</text>");
    o.push('<text x="18" y="' + (Y(p.NA) + 12) + '" fill="#1b4f8a">normal ' + br(p.NA) + " m</text>");
    var leg = "crista " + br(H) + " m (mínima " + br(res.cristaMin) + " m)";
    o.push('<text x="' + X(mm + bc / 2) + '" y="' + (Y(H) - 8) + '" text-anchor="middle">' + leg + "</text>");
    var fsj = res.estab.jusante && res.estab.jusante.ok ? br(res.estab.jusante.FS) : "-", fsm = res.estab.montante && res.estab.montante.ok ? br(res.estab.montante.FS) : "-";
    o.push('<text x="20" y="' + (alt - 24) + '">vermelho: jusante em operação, FS ' + fsj + " · laranja: montante no rebaixamento rápido, FS " + fsm + "</text>");
    o.push('<text x="20" y="' + (alt - 8) + '">azul: linha de saturação · vazão pelo maciço ' + sci(res.q) + " m³/s por metro</text></svg>");
    return o.join("");
  }
  function figuras(res) { return [{ titulo: "Seção com a linha de saturação e os círculos críticos", svg: svgSecao(res) }]; }

  var Barragem = { VERSAO: 1, LANE: LANE, calcular: calcular, onda: onda, percolar: percolar, volume: volume, cena: cena, figuras: figuras };
  global.Barragem = Barragem;
  if (typeof module !== "undefined" && module.exports) module.exports = Barragem;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
