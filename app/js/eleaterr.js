/* =====================================================================
 * eleaterr.js — MALHA DE ATERRAMENTO DE SUBESTAÇÃO (27/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 *
 *   EleAterr.calcular(e) → resultado NativCalc: resistividade, tensões de toque e passo toleráveis, resistência da malha,
 *                          elevação de potencial (GPR), tensões de malha e de passo, seção térmica do condutor e o mapa de
 *                          potencial (para a simulação)
 *   EleAterr.wenner(texto) → { rho, leituras[] } de medições "a=2 R=35" (uma por linha ou separadas por ;)
 *
 * Método: IEEE Std 80 (fórmulas simplificadas de Sverak e Thapar–Gerez, solo uniforme), conferido contra o exemplo B.1 da
 * própria IEEE 80 (tools/test-ele-aterr.js; também B.2 com hastes e B.3 retangular). A NBR 15751 usa a mesma corrente de curta
 * duração (0,116/√t, 50 kg, corpo de 1000 Ω), lido em trabalho acadêmico (UTFPR) e não na norma: conferir antes de assinar. Solo em duas camadas NÃO é tratado.
 * O mapa de potencial é uma soma de fontes pontuais (corrente uniforme): mostra a FORMA; a escala é a tensão de malha Em.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { var n = typeof v === "string" ? Number(v.trim().replace(",", ".")) : Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f0(v) { return String(Math.round(v)); }

  /* temperatura máxima admissível pela conexão (IEEE 80, tabela 1 e item 11.3) */
  var CONEXAO = { exotermica: { Tm: 1083, nome: "solda exotérmica" }, brasagem: { Tm: 450, nome: "brasagem" }, compressao: { Tm: 250, nome: "conector de pressão" } };
  /* cobre recozido (IEEE 80, tabela 1) */
  var COBRE = { alfa: 0.00393, K0: 234, rhoR: 1.72, TCAP: 3.42 };
  var SECOES = [25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
  var MIN_MALHA = 50;

  /* Wenner: ρ = 2·π·a·R (haste curta em relação ao espaçamento) */
  function wenner(texto) {
    var L = String(texto || "").split(/[;\n]+/), out = [], ruins = [];
    L.forEach(function (l) {
      var m = /a\s*=?\s*([\d.,]+)\s*(?:m)?[\s,:/]+R?\s*=?\s*([\d.,]+)/i.exec(l.trim());
      if (!m) { if (l.trim()) ruins.push(l.trim()); return; }
      if (m) { var a = num(m[1].replace(",", "."), null), R = num(m[2].replace(",", "."), null); if (a > 0 && R > 0) out.push({ a: a, R: R, rho: 2 * Math.PI * a * R }); else ruins.push(l.trim()); }
    });
    var media = out.length ? out.reduce(function (s, x) { return s + x.rho; }, 0) / out.length : null;
    var dif = out.length ? Math.max.apply(null, out.map(function (x) { return Math.abs(x.rho - media) / media; })) : 0;
    return { rho: media, leituras: out, variacao: dif, ignoradas: ruins };
  }

  /* linhas da malha (em planta, centrada na origem): horizontais (ao longo de x) e verticais */
  function geometria(Lx, Ly, D) {
    /* ⚠ para cima: arredondar ao mais próximo abria a malha além do espaçamento pedido (12 m com 5 m virava 6 m) */
    var nx = Math.max(2, Math.ceil(Lx / D - 1e-6) + 1), ny = Math.max(2, Math.ceil(Ly / D - 1e-6) + 1), i, linhas = [];
    for (i = 0; i < ny; i++) { var z = -Ly / 2 + Ly * i / (ny - 1); linhas.push([-Lx / 2, z, Lx / 2, z]); }
    for (i = 0; i < nx; i++) { var x = -Lx / 2 + Lx * i / (nx - 1); linhas.push([x, -Ly / 2, x, Ly / 2]); }
    return { linhas: linhas, nx: nx, ny: ny, Dx: Lx / (nx - 1), Dy: Ly / (ny - 1), Lc: ny * Lx + nx * Ly };
  }
  /* hastes distribuídas no perímetro (cantos primeiro) ou espalhadas quando não são de perímetro */
  function posHastes(Lx, Ly, n) {
    var P = 2 * (Lx + Ly), out = [], cantos = [[-Lx / 2, -Ly / 2], [Lx / 2, -Ly / 2], [Lx / 2, Ly / 2], [-Lx / 2, Ly / 2]];
    if (n <= 0) return out;
    if (n <= 4) return cantos.slice(0, n);
    for (var i = 0; i < n; i++) {
      var s = P * i / n;
      if (s <= Lx) out.push([-Lx / 2 + s, -Ly / 2]); else if (s <= Lx + Ly) out.push([Lx / 2, -Ly / 2 + (s - Lx)]);
      else if (s <= 2 * Lx + Ly) out.push([Lx / 2 - (s - Lx - Ly), Ly / 2]); else out.push([-Lx / 2, Ly / 2 - (s - 2 * Lx - Ly)]);
    }
    return out;
  }
  /* potencial relativo na superfície por fontes pontuais (corrente uniforme no condutor enterrado a h) */
  function mapa(G, Lx, Ly, h, Em, hastes, Lr) {
    var src = [];
    G.linhas.forEach(function (l) {
      var len = Math.sqrt(Math.pow(l[2] - l[0], 2) + Math.pow(l[3] - l[1], 2)), n = Math.max(1, Math.ceil(len / Math.max(0.5, Math.min(G.Dx, G.Dy) / 4)));
      for (var i = 0; i < n; i++) { var t = (i + 0.5) / n; src.push([l[0] + (l[2] - l[0]) * t, l[1] + (l[3] - l[1]) * t, h, len / n]); }
    });
    hastes.forEach(function (p) { for (var i = 0; i < 3; i++) src.push([p[0], p[1], h + Lr * (i + 0.5) / 3, Lr / 3]); });
    function V(x, z) { var s = 0; for (var i = 0; i < src.length; i++) { var p = src[i], dx = x - p[0], dz = z - p[1], r = Math.sqrt(dx * dx + dz * dz + p[2] * p[2]); s += p[3] / Math.max(r, 0.25); } return s; }
    var N = 32, A = Lx * 1.2, B = Ly * 1.2, vals = [], i, k, vmax = 0, vmin = Infinity;
    for (i = 0; i <= N; i++) for (k = 0; k <= N; k++) {
      var x = -A / 2 + A * i / N, z = -B / 2 + B * k / N, v = V(x, z); vals.push(v);
      if (Math.abs(x) <= Lx / 2 + 1e-9 && Math.abs(z) <= Ly / 2 + 1e-9) { if (v > vmax) vmax = v; if (v < vmin) vmin = v; }
    }
    /* centros das malhas dos cantos também entram no pior caso: a grade do mapa pode não cair neles */
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { var v = V(s[0] * (Lx / 2 - G.Dx / 2), s[1] * (Ly / 2 - G.Dy / 2)); if (v < vmin) vmin = v; });
    var den = Math.max(vmax - vmin, 1e-9);
    /* ⚠ Em só vale DENTRO da malha. Quem está 1 m para fora e encosta na cerca ligada à malha recebe mais que Em: sem este número o
       resultado ficava verde com o contorno do desenho em vermelho, e ninguém explicava a cerca. */
    var fora = Infinity;
    [[0, 1], [1, 0], [1, 1]].forEach(function (s) { fora = Math.min(fora, V(s[0] * (Lx / 2 + (s[1] ? 0.7071 : 1)), s[1] * (Ly / 2 + (s[0] ? 0.7071 : 1)))); });
    return { n: N, A: A, B: B, fora1m: Math.max(0, Em * (vmax - fora) / den), toque: vals.map(function (v) { return Math.max(0, Em * (vmax - v) / den); }) };
  }

  var PADRAO = { rhos: 3000, hs: 0.10, h: 0.5, D: 5, nH: 4, Lr: 2.4, hastesPerimetro: true, Sf: 1, ts: 0.5, peso: "50", conexao: "exotermica", secao: 50, Ta: 40, XR: 10 };

  function calcular(entrada) {
    var NativCalc = NC(), e = {};
    Object.keys(PADRAO).forEach(function (k) { e[k] = PADRAO[k]; });
    Object.keys(entrada || {}).forEach(function (k) { if (entrada[k] !== "" && entrada[k] != null) e[k] = entrada[k]; });
    var rho = num(e.rho, null), W = null;
    if (!(rho > 0) && e.medicoes) { W = wenner(e.medicoes); rho = W.rho; }
    var Lx = num(e.Lx, null), Ly = num(e.Ly, null), D = num(e.D, null), h = num(e.h, null), S = num(e.secao, null), If = num(e.If, null), ts = num(e.ts, null);
    var rhos = num(e.rhos, null), hs = num(e.hs, null), nH = Math.max(0, Math.round(num(e.nH, 0))), Lr = num(e.Lr, 0), Sf = num(e.Sf, 1);
    if (!(rho > 0)) return NativCalc.invalido("ele-aterr", "Informe a resistividade do solo (Ω·m) ou as medições de Wenner (ex.: a=2 R=35; a=4 R=18).");
    if (!(Lx > 0 && Ly > 0)) return NativCalc.invalido("ele-aterr", "Informe as dimensões da malha (m).");
    if (!(D > 0 && D <= Math.max(Lx, Ly))) return NativCalc.invalido("ele-aterr", "Espaçamento entre condutores inválido.");
    if (!(h > 0)) return NativCalc.invalido("ele-aterr", "Informe a profundidade da malha (m).");
    if (!(If > 0)) return NativCalc.invalido("ele-aterr", "Informe a corrente de falta fase-terra na média tensão (3I0, A) — a concessionária fornece.");
    if (!(ts >= 0.03 && ts <= 3)) return NativCalc.invalido("ele-aterr", "Tempo de eliminação da falta entre 0,03 e 3 s (faixa em que vale o limite de corrente no corpo).");
    if (!(S > 0)) return NativCalc.invalido("ele-aterr", "Informe a seção do condutor da malha (mm²).");
    if (!(rhos > 0 && hs >= 0)) return NativCalc.invalido("ele-aterr", "Informe a resistividade e a espessura da camada superficial.");
    if (!(Sf > 0 && Sf <= 1)) return NativCalc.invalido("ele-aterr", "Fator de divisão da corrente entre 0 e 1.");

    var R = NativCalc.novo("ele-aterr");
    var XR = num(e.XR, 10), Ta = XR / (2 * Math.PI * 60), Df = Math.sqrt(1 + Ta / ts * (1 - Math.exp(-2 * ts / Ta)));
    var IG = Df * Sf * If;
    var G = geometria(Lx, Ly, D), Dmax = Math.max(G.Dx, G.Dy), Dmin = Math.min(G.Dx, G.Dy), A = Lx * Ly, Lc = G.Lc, LR = nH * Lr, LT = Lc + LR, Lp = 2 * (Lx + Ly);
    var d = Math.sqrt(4 * S / Math.PI) / 1000;   /* diâmetro do condutor (m) */

    var Cs = 1 - 0.09 * (1 - rho / rhos) / (2 * hs + 0.09);
    var kp = String(e.peso) === "70" ? 0.157 : 0.116;
    var Etoque = (1000 + 1.5 * Cs * rhos) * kp / Math.sqrt(ts), Epasso = (1000 + 6 * Cs * rhos) * kp / Math.sqrt(ts);
    var Rg = rho * (1 / LT + 1 / Math.sqrt(20 * A) * (1 + 1 / (1 + h * Math.sqrt(20 / A))));
    var GPR = IG * Rg;

    var na = 2 * Lc / Lp, nb = Math.sqrt(Lp / (4 * Math.sqrt(A))), n = na * nb;
    var perim = !!e.hastesPerimetro && nH > 0;
    var Kii = perim ? 1 : 1 / Math.pow(2 * n, 2 / n), Kh = Math.sqrt(1 + h / 1);
    /* malha com espaçamentos diferentes nos dois sentidos: o MAIOR manda no toque (Km) e o MENOR no passo (Ks) — lado seguro */
    var Km = 1 / (2 * Math.PI) * (Math.log(Dmax * Dmax / (16 * h * d) + Math.pow(Dmax + 2 * h, 2) / (8 * Dmax * d) - h / (4 * d)) + Kii / Kh * Math.log(8 / (Math.PI * (2 * n - 1))));
    var Ki = 0.644 + 0.148 * n;
    var LM = perim ? Lc + (1.55 + 1.22 * (Lr / Math.sqrt(Lx * Lx + Ly * Ly))) * LR : Lc + LR;
    var Em = rho * IG * Km * Ki / LM;
    var Ks = (1 / Math.PI) * (1 / (2 * h) + 1 / (Dmin + h) + (1 / Dmin) * (1 - Math.pow(0.5, n - 2)));
    var LS = 0.75 * Lc + 0.85 * LR;
    var Es = rho * IG * Ks * Ki / LS;

    var cx = CONEXAO[e.conexao] || CONEXAO.exotermica, Ta0 = num(e.Ta, 40);
    /* ⚠ o aquecimento é com a corrente assimétrica (Df): com falta rápida e X/R alto ela passa bem da simétrica */
    var Amin = Df * If / 1000 / Math.sqrt((COBRE.TCAP * 1e-4) / (ts * COBRE.alfa * COBRE.rhoR) * Math.log((COBRE.K0 + cx.Tm) / (COBRE.K0 + Ta0)));

    var seguroGPR = GPR <= Etoque;
    var opc = function (obs) { return { norma: "IEEE Std 80", obs: obs }; };
    R.ver("Tensão de malha (toque dentro da malha) ≤ tolerável", r2(Em), r2(Etoque), "V", opc("pessoa de " + (kp === 0.157 ? "70" : "50") + " kg" + (seguroGPR ? "; o GPR já é menor que o toque tolerável" : "")));
    R.ver("Tensão de passo ≤ tolerável", r2(Es), r2(Epasso), "V", opc(""));
    R.ver("Condutor suporta a corrente de falta (fusão)", r2(Amin), S, "mm²", opc(cx.nome + " (Tm " + cx.Tm + " °C), " + f2(ts) + " s, corrente com decremento " + f0(Df * If) + " A"));
    R.ver("Condutor mínimo da malha", MIN_MALHA, S, "mm²", { norma: "critério de projeto (NBR 15751 / NBR 5419: cobre nu 50 mm²)" });
    var RgMax = num(e.rgMax, null);
    if (RgMax > 0) R.ver("Resistência da malha ≤ exigida", r2(Rg), RgMax, "Ω", { norma: "exigência informada (concessionária)" });
    if (GPR > Etoque) R.aviso("A elevação da malha (" + f0(GPR) + " V) passa do toque tolerável: cercas, tubulações, neutro da baixa e cabos de comunicação que saem da área levam essa tensão para fora — isolar, seccionar ou incluir na malha.");
    var mp = mapa(G, Lx, Ly, h, Em, posHastes(Lx, Ly, nH), Lr);
    if (mp.fora1m > Etoque) R.aviso("Do lado de fora, a 1 m da borda da malha, o toque chega a cerca de " + f0(mp.fora1m) + " V, acima do tolerável (" + f0(Etoque) + " V): cerca ou portão metálico ligado à malha deve ficar pelo menos 1 m para dentro da borda dela.");
    if (W && W.ignoradas.length) R.pendencia("Medição não lida: \"" + W.ignoradas.join("\"; \"") + "\". Escreva como a=2 R=35.");
    if (h < 0.25 || h > 2.5) R.pendencia("Profundidade fora de 0,25 a 2,5 m: faixa de validade das fórmulas simplificadas.");
    if (d >= 0.25 * h) R.pendencia("Diâmetro do condutor acima de h/4: faixa de validade das fórmulas simplificadas.");
    if (Dmin < 2.5) R.pendencia("Espaçamento abaixo de 2,5 m: faixa de validade das fórmulas simplificadas.");
    if (W && W.variacao > 0.3) R.pendencia("As medições variam " + f0(W.variacao * 100) + " % em relação à média: o solo é estratificado e o modelo de camada única não serve sozinho — fazer a estratificação (duas camadas).");
    if (e.peso !== "70") R.aviso("Limite para 50 kg (público ou acesso não controlado). Área restrita a adultos pode usar 70 kg.");
    else R.aviso("Limite para 70 kg, 35 % acima do de 50 kg: só para área restrita a trabalhadores. A NBR 15751 usa 50 kg — confirmar com a concessionária.");

    R.premissa("Solo", "ρ = " + f2(rho) + " Ω·m" + (W ? " (média de " + W.leituras.length + " leituras Wenner)" : " (informada)"), "");
    R.premissa("Camada superficial", "ρs = " + f0(rhos) + " Ω·m, " + f2(hs) + " m; Cs = " + f2(Cs), "IEEE 80 eq. 27");
    R.premissa("Falta", "3I0 = " + f0(If) + " A; divisão Sf " + f2(Sf) + "; decremento Df " + f2(Df) + " (X/R " + f0(XR) + "); corrente na malha IG = " + f0(IG) + " A; t = " + f2(ts) + " s", "IEEE 80");
    R.premissa("Malha", f2(Lx) + " × " + f2(Ly) + " m, " + G.ny + " × " + G.nx + " condutores (" + f2(G.Dx) + " × " + f2(G.Dy) + " m), h " + f2(h) + " m, " + f0(S) + " mm², " + nH + " haste(s) de " + f2(Lr) + " m; cabo " + f0(Lc) + " m", "");
    R.premissa("Resistência e GPR", "Rg = " + f2(Rg) + " Ω; GPR = " + f0(GPR) + " V", "Sverak");
    R.premissa("Toleráveis", "toque " + f0(Etoque) + " V; passo " + f0(Epasso) + " V", "");
    R.premissa("Fatores", "n " + f2(n) + "; Km " + f2(Km) + "; Ks " + f2(Ks) + "; Ki " + f2(Ki), "Thapar–Gerez");
    var hastes = posHastes(Lx, Ly, nH);
    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, rho: rho, Cs: Cs, Etoque: Etoque, Epasso: Epasso, Rg: Rg, GPR: GPR, IG: IG, Df: Df, Em: Em, Es: Es, Amin: Amin,
      n: n, Km: Km, Ks: Ks, Ki: Ki, Lc: Lc, LR: LR, G: G, Lx: Lx, Ly: Ly, h: h, secao: S, nH: nH, Lr: Lr, hastes: hastes, mapa: mp });
  }

  var EleAterr = { calcular: calcular, wenner: wenner, geometria: geometria, CONEXAO: CONEXAO, SECOES: SECOES, PADRAO: PADRAO };
  global.EleAterr = EleAterr;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAterr;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
