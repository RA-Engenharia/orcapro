/* =====================================================================
 * tunel.js — TÚNEL em seção de ferradura: suporte e revestimento (NativBIM Infraestrutura). Motor PURO (ES5).
 *   Tunel.calcular(e) → resultado NativCalc + { geo, q, cc, terzaghi, suporte, quantitativos }
 *
 * DOIS CAMINHOS
 *  - "q" (rocha fraturada): Q = (RQD/Jn)·(Jr/Ja)·(Jw/SRF) de Barton; vão sem suporte 2·ESR·Q^0,4; tirante de teto
 *    2 + 0,15·B/ESR; pressão no teto 2·√Jn·Q^(-1/3)/(3·Jr) em kgf/cm² (Grimstad e Barton, 1993); nas paredes usa-se
 *    5Q (Q > 10), 2,5Q (0,1 a 10) ou Q (IS 13365-2). ⚠ O gráfico de categorias de suporte do Q não é reproduzido.
 *  - "cc" (solo ou rocha branda): convergência-confinamento em Mohr-Coulomb, solução de Duncan Fama para túnel
 *    circular equivalente (mesma área), sem dilatação; anel de concreto projetado pela solução de Lamé. A carga de
 *    arqueamento de Terzaghi é mostrada ao lado, para cobertura rasa.
 * ⚠ Não calcula estabilidade da frente, recalque na superfície, cunhas nas descontinuidades nem vibração de desmonte.
 * ===================================================================== */
(function (global) {
  "use strict";

  var KGFCM2 = 98.0665, GW = 9.81;   /* kPa por kgf/cm²; kN/m³ */

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }

  function geometria(B, H) {
    var r = B / 2, parede = H - r;
    return { B: B, H: H, r: r, parede: parede, area: B * parede + Math.PI * r * r / 2, arco: Math.PI * r, perimetro: Math.PI * r + 2 * parede, r0: Math.sqrt((B * parede + Math.PI * r * r / 2) / Math.PI) };
  }
  function classeQ(Q) {
    var t = [[0.01, "excepcionalmente ruim"], [0.1, "extremamente ruim"], [1, "muito ruim"], [4, "ruim"], [10, "regular"], [40, "bom"], [100, "muito bom"], [400, "extremamente bom"]], i;
    for (i = 0; i < t.length; i++) if (Q < t[i][0]) return t[i][1];
    return "excepcionalmente bom";
  }

  /* Duncan Fama (1993): p0, pi e σcm em kPa; devolve deslocamento da parede u (m) e raio plástico rp (m) */
  function reacao(m, pi) {
    var el = m.r0 * (1 + m.nu) / m.E * (m.p0 - pi);
    if (pi >= m.pcr) return { u: el, rp: m.r0, plastico: false };
    var rp = m.r0 * Math.pow(2 * (m.p0 * (m.k - 1) + m.scm) / ((1 + m.k) * ((m.k - 1) * pi + m.scm)), 1 / (m.k - 1));
    var u = m.r0 * (1 + m.nu) / m.E * (2 * (1 - m.nu) * (m.p0 - m.pcr) * Math.pow(rp / m.r0, 2) - (1 - 2 * m.nu) * (m.p0 - pi));
    return { u: u, rp: rp, plastico: true };
  }
  function macico(p0, E, nu, c, phi, r0) {
    var f = phi * Math.PI / 180, k = (1 + Math.sin(f)) / (1 - Math.sin(f)), scm = 2 * c * Math.cos(f) / (1 - Math.sin(f));
    return { p0: p0, E: E, nu: nu, c: c, phi: phi, r0: r0, k: k, scm: scm, pcr: Math.max(0, (2 * p0 - scm) / (1 + k)) };
  }
  /* anel de concreto (Lamé): rigidez p = K·u/r0 e pressão máxima, a partir do raio externo r0 e da espessura t */
  function anel(r0, t, Ec, nuc, fck) {
    var bi = r0 - t;
    return { K: Ec * (r0 * r0 - bi * bi) / ((1 + nuc) * ((1 - 2 * nuc) * r0 * r0 + bi * bi)), pmax: fck / 2 * (1 - bi * bi / (r0 * r0)) };
  }
  function equilibrio(m, K, u0) {
    var f = function (p) { return reacao(m, p).u - u0 - p * m.r0 / K; };
    if (f(0) <= 0) return 0;
    var a = 0, b = m.p0, i, x;
    for (i = 0; i < 80; i++) { x = (a + b) / 2; if (f(x) > 0) a = x; else b = x; }
    return (a + b) / 2;
  }
  /* arqueamento de Terzaghi (K = 1): tensão vertical no teto, kPa; z = cobertura sobre o teto */
  function terzaghi(B, H, z, gama, c, phi) {
    var f = phi * Math.PI / 180, B1 = B / 2 + H * Math.tan(Math.PI / 4 - f / 2), t = Math.tan(f);
    var sv = t > 1e-6 ? (B1 * gama - c) / t * (1 - Math.exp(-t * z / B1)) : (gama - c / B1) * z;
    return { B1: B1, sv: Math.max(0, sv), total: gama * z };
  }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC()) return falha("módulos de cálculo não carregados");
    var metodo = e.metodo === "cc" ? "cc" : "q", B = num(e.B, NaN), H = num(e.H, NaN);
    if (!(B >= 1.5 && B <= 30)) return falha("Informe o vão (largura) do túnel, de 1,5 a 30 m.");
    if (!(H >= B / 2 && H <= 30)) return falha("Informe a altura total da seção (pelo menos metade do vão: o teto é em semicírculo).");
    var g = geometria(B, H), t = num(e.tProj, 0) / 100, fck = num(e.fck, 30), Ec = num(e.Ec, 25) * 1e6, Tb = num(e.tBarra, 0), s = num(e.sBarra, 0), FSmin = num(e.FSmin, 1.5);
    var hw = Math.max(0, num(e.hAgua, 0)), pw = GW * hw, temAnel = t > 0 && t < g.r0, temTir = Tb > 0 && s > 0;
    if (t >= g.r0) return falha("Espessura de concreto projetado maior que o raio do túnel.");

    var N = NC().novo("tunel");
    N.premissa("Seção", "ferradura com vão de " + br(B) + " m e altura de " + br(H) + " m: área " + br(g.area) + " m², raio do círculo equivalente " + br(g.r0) + " m", "projetista");
    var an = temAnel ? anel(g.r0, t, Ec, 0.2, fck * 1000) : null, pTir = temTir ? Tb / (s * s) : 0, pmax = (an ? an.pmax : 0) + pTir;
    var q = null, cc = null, tz = null, demanda = null, Ltir = null;

    if (metodo === "q") {
      var RQD = num(e.RQD, NaN), Jn = num(e.Jn, NaN), Jr = num(e.Jr, NaN), Ja = num(e.Ja, NaN), Jw = num(e.Jw, NaN), SRF = num(e.SRF, NaN), ESR = num(e.ESR, NaN);
      if (!(RQD >= 0 && RQD <= 100 && Jn > 0 && Jr > 0 && Ja > 0 && Jw > 0 && SRF > 0)) return falha("Informe RQD (0 a 100), Jn, Jr, Ja, Jw e SRF do levantamento geológico.");
      if (!(ESR > 0)) return falha("Escolha o uso do túnel (ESR).");
      var RQDc = Math.max(10, RQD), mult = e.local === "intersecao" ? 3 : e.local === "emboque" ? 2 : 1, Jnc = Jn * mult;
      var Q = RQDc / Jnc * Jr / Ja * Jw / SRF, Qp = Q > 10 ? 5 * Q : Q >= 0.1 ? 2.5 * Q : Q;
      var proof = 2 * Math.sqrt(Jnc) * Math.pow(Q, -1 / 3) / (3 * Jr) * KGFCM2, pwall = 2 * Math.sqrt(Jnc) * Math.pow(Qp, -1 / 3) / (3 * Jr) * KGFCM2;
      var vmax = 2 * ESR * Math.pow(Q, 0.4);
      Ltir = { teto: 2 + 0.15 * B / ESR, parede: 2 + 0.15 * H / ESR };
      q = { Q: Q, classe: classeQ(Q), Qparede: Qp, pTeto: proof, pParede: pwall, De: B / ESR, ESR: ESR, vaoMax: vmax, RQD: RQDc, Jn: Jnc, semSuporte: B <= vmax };
      demanda = proof + pw;
      N.premissa("Maciço (Q)", "RQD " + br(RQDc, 0) + ", Jn " + br(Jnc, 1) + (mult > 1 ? " (já multiplicado por " + mult + ")" : "") + ", Jr " + br(Jr, 1) + ", Ja " + br(Ja, 1) + ", Jw " + br(Jw, 2) + ", SRF " + br(SRF, 1) + " → Q = " + br(Q, Q < 1 ? 3 : 2) + " (" + q.classe + ")", "levantamento geológico informado");
      N.premissa("ESR", br(ESR, 1) + " (vão equivalente " + br(q.De, 2) + " m)", "Barton, Lien e Lunde; IS 13365-2");
      if (RQD < 10) N.aviso("RQD abaixo de 10 entra na conta como 10, como manda o método.");
      N.ver("Vão dentro do limite sem suporte (2·ESR·Q^0,4)", B, vmax, "m", { soAviso: true, fonte: "Barton et al.", obs: B <= vmax ? "o método admite não ter suporte sistemático" : "o vão pede suporte" });
      N.pendencia("Categoria de suporte (tipo e malha por zona): consulte o gráfico do sistema Q, que é gráfico e não é reproduzido aqui.");
    } else {
      var z = num(e.cobertura, NaN), gama = num(e.gama, NaN), E = num(e.E, NaN) * 1000, nu = num(e.nu, 0.3), c = num(e.c, NaN), phi = num(e.phi, NaN), frac = num(e.frac, 0.5);
      if (!(z > 0)) return falha("Informe a cobertura de terreno acima do teto (m).");
      if (!(gama > 10 && E > 0 && c >= 0 && phi > 0 && phi < 55)) return falha("Informe peso específico, módulo E, coesão e atrito do terreno.");
      if (!(nu > 0 && nu < 0.5 && frac >= 0 && frac < 1)) return falha("Poisson entre 0 e 0,5 e fração de convergência entre 0 e 1.");
      /* ⚠ sem coesão a parede não para em pé sem suporte: a fórmula dá raio plástico infinito, a carga virava NaN e a conferência passava em silêncio (27/12/2026) */
      var cConv = Math.max(c, 1), p0 = gama * (z + H / 2), m = macico(p0, E, nu, cConv, phi, g.r0), livre = reacao(m, 0);
      if (c < 1) N.aviso("Coesão abaixo de 1 kPa: a convergência é calculada com 1 kPa (sem coesão a escavação não fica aberta) e o terreno pode desabar antes do suporte. Trate a frente antes de escavar.");
      var u0 = frac * livre.u, peq = temAnel ? equilibrio(m, an.K, u0) : null;
      var eq = peq != null ? reacao(m, peq) : null, curva = [], i;
      for (i = 0; i <= 40; i++) { var pp = p0 * i / 40; curva.push([reacao(m, pp).u, pp]); }
      cc = { p0: p0, m: m, pcr: m.pcr, scm: m.scm, livre: livre, u0: u0, frac: frac, peq: peq, eq: eq, K: an ? an.K : null, curva: curva, defLivre: livre.u / g.r0 * 100, defEq: eq ? eq.u / g.r0 * 100 : null, cobertura: z };
      tz = terzaghi(B, H, z, gama, c, phi);
      /* ⚠ a carga de equilíbrio cai quanto mais o terreno fecha, mas a zona rompida acima do teto PESA: o suporte carrega pelo menos γ·(rp − r0), limitado ao arqueamento de
         Terzaghi. Sem isto, terreno fraco dava carga quase nula e aprovava qualquer casca (27/12/2026) */
      var solto = eq && eq.plastico ? Math.min(gama * (eq.rp - g.r0), tz.sv) : 0, raso = livre.rp - g.r0 >= z;
      if (raso && peq != null) solto = tz.sv;
      cc.solto = solto;
      demanda = peq != null ? Math.max(peq, solto) + pw : (tz.sv + pw);
      if (peq != null) N.premissa("Carga no suporte", "equilíbrio " + br(peq, 0) + " kPa; peso do terreno rompido sobre o teto " + br(solto, 0) + " kPa (γ × espessura da zona plástica, até o arqueamento de Terzaghi, " + br(tz.sv, 0) + " kPa): vale o maior", "convergência-confinamento e Terzaghi");
      if (raso) N.aviso("Sem suporte, a zona rompida chegaria à superfície: a solução de convergência não vale sozinha e a carga mínima usada é a de Terzaghi.");
      N.premissa("Terreno", "cobertura " + br(z, 1) + " m, γ " + br(gama, 1) + " kN/m³, E " + br(E / 1000, 0) + " MPa, ν " + br(nu) + ", c " + br(c, 0) + " kPa, φ " + br(phi, 0) + "°", "sondagem e ensaios informados");
      N.premissa("Estado de tensão", "p0 = γ × profundidade do eixo = " + br(p0, 0) + " kPa, igual em todas as direções", "hipótese da solução (K0 = 1)");
      N.premissa("Momento do suporte", br(frac * 100, 0) + " % da convergência livre já ocorreu quando o anel fica pronto", "projetista (depende da distância à frente)");
      if (cc.defLivre > 1) N.aviso("Sem suporte a parede fecharia " + br(cc.defLivre, 1) + " % do raio: acima de 1 % o terreno pede atenção à frente e ao momento do suporte.");
      if (!temAnel) N.pendencia("Sem concreto projetado informado: a carga usada é a de arqueamento de Terzaghi.");
      if (z < 2 * B) N.aviso("Cobertura menor que 2 vãos: a solução circular em tensão uniforme perde precisão; compare com a carga de Terzaghi e avalie o recalque na superfície.");
      N.pendencia("Estabilidade da frente de escavação e recalque na superfície não calculados.");
    }

    if (temAnel) N.premissa("Concreto projetado", br(t * 100, 0) + " cm, fck " + br(fck, 0) + " MPa, E " + br(Ec / 1e6, 0) + " GPa: resiste até " + br(an.pmax, 0) + " kPa como anel", "solução de Lamé; a ferradura aberta embaixo resiste menos que o anel fechado");
    if (temTir) N.premissa("Tirantes", br(Tb, 0) + " kN a cada " + br(s, 2) + " × " + br(s, 2) + " m: " + br(pTir, 0) + " kPa", "projetista / fabricante");
    if (pw > 0) N.premissa("Água", br(hw, 1) + " m de coluna sobre o eixo, somada à pressão no suporte (" + br(pw, 0) + " kPa): revestimento sem drenagem", "projetista");
    if (pmax > 0) {
      N.ver("Pressão no suporte × segurança ≤ capacidade do suporte", demanda * FSmin, pmax, "kPa", { fonte: "fator de segurança " + br(FSmin, 1), obs: "pressão " + br(demanda, 0) + " kPa; capacidade " + br(pmax, 0) + " kPa" + (temAnel && temTir ? " (anel + tirantes, admitindo que trabalham juntos)" : "") });
    } else if (!(q && q.semSuporte)) N.pendencia("Informe o suporte (concreto projetado e tirantes) para conferir a capacidade.");
    if (temTir && s > 3) N.aviso("Malha de tirantes acima de 3 m não segura blocos entre os pontos: reveja o espaçamento.");

    var sobre = num(e.sobre, 10) / 100, reflex = num(e.reflexao, 15) / 100, Lb = num(e.lBarra, null) || (Ltir ? Ltir.teto : null);
    var nb = temTir ? g.perimetro / s / s : 0;
    var quant = { escavacao: g.area * (1 + sobre), projetado: g.perimetro * t * (1 + reflex), tirantes: nb, metros: Lb ? nb * Lb : null, comprimento: Lb };
    var L = num(e.extensao, null);
    var res = N.fechar();
    res.nome = "Túnel em ferradura"; res.metodo = metodo; res.geo = g; res.q = q; res.cc = cc; res.terzaghi = tz; res.Ltir = Ltir; res.quant = quant; res.extensao = L;
    res.suporte = { t: t, anel: an, pTir: pTir, pmax: pmax, demanda: demanda, FS: pmax > 0 && demanda > 0 ? pmax / demanda : null, s: s, Tb: Tb, temAnel: temAnel, temTir: temTir, pw: pw };
    return res;
  }

  /* contorno da ferradura (piso em y = 0): pontos com a normal para fora */
  function contorno(g, folga, n) {
    var r = g.r + folga, p = [], i, a;
    p.push([r, 0]);
    for (i = 0; i <= n; i++) { a = Math.PI * i / n; p.push([r * Math.cos(a), g.parede + r * Math.sin(a)]); }
    p.push([-r, 0]);
    return p;
  }

  /* ---------- 3D (cm): 6 m de túnel ---------- */
  function cena(res) {
    var g0 = res.geo, g = { r: g0.r * 100, parede: g0.parede * 100 }, t = res.suporte.t * 100, S = [], rot = [], Lz = 600, n = 18, i;
    var tirante = res.suporte.temTir ? (res.quant.comprimento || 2.5) * 100 + 40 : 0;   /* o bloco de rocha cobre os tirantes */
    var meio = g.r + Math.max(150, g.r * 0.8, tirante), alto = g.parede + g.r + Math.max(120, g.r * 0.6, tirante);
    function pf(pts, cor, grupo, z0, z1, op) { S.push({ tipo: "perfil", pontos: pts, z0: z0 == null ? -Lz / 2 : z0, z1: z1 == null ? Lz / 2 : z1, grupo: grupo || "solo", cor: cor, opacidade: op == null ? 1 : op }); }
    var ext = contorno(g, 0, n), dentro = contorno(g, -t, n);
    var cor = res.metodo === "q" ? "#8f8a82" : "#a57f55";
    pf([[-meio, -80], [meio, -80], [meio, 0], [-meio, 0]], cor, "solo", null, null, 0.85);
    function fora(p) { var x = p[0], y = p[1]; if (y >= alto - 1e-6) return [x, alto]; if (y <= g.parede) return [x >= 0 ? meio : -meio, y]; var dx = x, dy = y - g.parede, k = Math.min(dx ? meio / Math.abs(dx) : 1e9, (alto - g.parede) / Math.max(1e-9, dy)); return [dx * k, g.parede + dy * k]; }
    for (i = 0; i < ext.length - 1; i++) {
      var a = ext[i], b = ext[i + 1], fa = fora(a), fb = fora(b), pts = [a, fa];
      if (Math.abs(Math.abs(fa[0]) - meio) < 1e-6 && Math.abs(fb[1] - alto) < 1e-6 && Math.abs(Math.abs(fb[0]) - meio) > 1e-6) pts.push([fa[0], alto]);
      if (Math.abs(fa[1] - alto) < 1e-6 && Math.abs(Math.abs(fb[0]) - meio) < 1e-6 && Math.abs(fa[0] - fb[0]) > 1e-6) pts.push([fb[0], alto]);
      pts.push(fb, b);
      pf(pts, cor, "solo", -Lz / 2, Lz / 2, 0.45);
      if (t > 0) pf([a, b, dentro[i + 1], dentro[i]], "#b9bcc0", "concreto");
    }
    if (res.suporte.temTir) {
      var Lb = (res.quant.comprimento || 2.5) * 100, s = res.suporte.s * 100, per = Math.PI * g.r + 2 * g.parede, nb = Math.max(1, Math.round(per / s)), z, k;
      for (z = -Lz / 2 + s / 2; z < Lz / 2; z += s) for (k = 0; k < nb; k++) {
        var d = (k + 0.5) * per / nb, pos, nx, ny;
        if (d < g.parede) { pos = [g.r, d]; nx = 1; ny = 0; }
        else if (d > g.parede + Math.PI * g.r) { pos = [-g.r, per - d]; nx = -1; ny = 0; }
        else { var th = (d - g.parede) / g.r; nx = Math.cos(th); ny = Math.sin(th); pos = [g.r * nx, g.parede + g.r * ny]; }
        var p0 = [pos[0] - nx * (t + 8), pos[1] - ny * (t + 8)], p1 = [pos[0] + nx * Lb, pos[1] + ny * Lb];
        pf([[p0[0] - ny * 2.5, p0[1] + nx * 2.5], [p0[0] + ny * 2.5, p0[1] - nx * 2.5], [p1[0] + ny * 2.5, p1[1] - nx * 2.5], [p1[0] - ny * 2.5, p1[1] + nx * 2.5]], "#c0392b", "pilar", z - 2.5, z + 2.5);
      }
    }
    rot.push({ x: 0, y: alto + 30, z: 0, texto: br(g0.B, 1) + " × " + br(g0.H, 1) + " m" });
    return { solidos: S, barras: [], cargas: [], rotulos: rot, alturaPeca: alto };
  }

  /* ---------- desenhos ---------- */
  function svgSecao(res) {
    var g = res.geo, t = res.suporte.t, Lb = res.suporte.temTir ? (res.quant.comprimento || 2.5) : 0, W = 640, A = 380, o = [];
    var k = Math.min((W - 40) / (g.B + 2 * Lb + 1), (A - 80) / (g.H + Lb + 0.5)), X = function (x) { return W / 2 + x * k; }, Y = function (y) { return A - 40 - y * k; };
    function pl(p) { return p.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); }).join(" "); }
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + A + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    o.push('<polygon points="' + pl(contorno(g, 0, 36)) + '" fill="#b9bcc0" stroke="#5c6066"/>');
    o.push('<polygon points="' + pl(contorno(g, -t, 36)) + '" fill="#ffffff" stroke="#5c6066"/>');
    if (Lb) {
      var per = g.perimetro, nb = Math.max(1, Math.round(per / res.suporte.s)), i;
      for (i = 0; i < nb; i++) {
        var d = (i + 0.5) * per / nb, p, nx, ny;
        if (d < g.parede) { p = [g.r, d]; nx = 1; ny = 0; } else if (d > g.parede + Math.PI * g.r) { p = [-g.r, per - d]; nx = -1; ny = 0; }
        else { var th = (d - g.parede) / g.r; nx = Math.cos(th); ny = Math.sin(th); p = [g.r * nx, g.parede + g.r * ny]; }
        o.push('<line x1="' + X(p[0] - nx * t).toFixed(1) + '" y1="' + Y(p[1] - ny * t).toFixed(1) + '" x2="' + X(p[0] + nx * Lb).toFixed(1) + '" y2="' + Y(p[1] + ny * Lb).toFixed(1) + '" stroke="#c0392b" stroke-width="2"/>');
      }
    }
    o.push('<text x="' + W / 2 + '" y="' + (A - 22) + '" text-anchor="middle">vão ' + br(g.B, 2) + " m · altura " + br(g.H, 2) + " m · área " + br(g.area, 1) + " m²</text>");
    o.push('<text x="' + W / 2 + '" y="' + (A - 7) + '" text-anchor="middle">' + (t > 0 ? "concreto projetado " + br(t * 100, 0) + " cm" : "sem concreto projetado") + (Lb ? " · tirantes de " + br(Lb, 1) + " m a cada " + br(res.suporte.s, 2) + " m" : "") + "</text></svg>");
    return o.join("");
  }
  function svgCurva(res) {
    var c = res.cc, W = 640, A = 300, o = [], um = c.livre.u * 1.08 || 1e-3, pm = c.p0;
    var X = function (u) { return 60 + (W - 80) * u / um; }, Y = function (p) { return A - 40 - (A - 60) * p / pm; };
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + A + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    o.push('<path d="M60 20 V' + (A - 40) + " H" + (W - 20) + '" fill="none" stroke="#1d2733"/>');
    o.push('<polyline fill="none" stroke="#8a5a2b" stroke-width="2" points="' + c.curva.map(function (p) { return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ") + '"/>');
    if (c.K && c.peq != null) {
      var pa = Math.min(pm, res.suporte.anel.pmax), ua = c.u0 + pa * res.geo.r0 / c.K;
      o.push('<line x1="' + X(c.u0).toFixed(1) + '" y1="' + Y(0).toFixed(1) + '" x2="' + X(Math.min(um, ua)).toFixed(1) + '" y2="' + Y(Math.min(um, ua) === ua ? pa : (um - c.u0) * c.K / res.geo.r0).toFixed(1) + '" stroke="#2c6fbb" stroke-width="2"/>');
      o.push('<circle cx="' + X(c.eq.u).toFixed(1) + '" cy="' + Y(c.peq).toFixed(1) + '" r="4" fill="#c0392b"/>');
      o.push('<text x="' + (X(c.eq.u) + 8).toFixed(1) + '" y="' + (Y(c.peq) - 6).toFixed(1) + '">equilíbrio: ' + br(c.peq, 0) + " kPa, " + br(c.eq.u * 1000, 0) + " mm</text>");
    }
    o.push('<text x="66" y="28">pressão (kPa), p0 = ' + br(pm, 0) + "</text>");
    o.push('<text x="' + (W - 20) + '" y="' + (A - 22) + '" text-anchor="end">deslocamento da parede (mm), até ' + br(um * 1000, 0) + "</text>");
    o.push('<text x="60" y="' + (A - 6) + '">marrom: terreno · azul: concreto projetado · vermelho: equilíbrio</text></svg>');
    return o.join("");
  }
  function figuras(res) {
    var f = [{ titulo: "Seção e suporte", svg: svgSecao(res) }];
    if (res.cc) f.push({ titulo: "Convergência-confinamento", svg: svgCurva(res) });
    return f;
  }

  var Tunel = { VERSAO: 1, calcular: calcular, geometria: geometria, classeQ: classeQ, macico: macico, reacao: reacao, anel: anel, equilibrio: equilibrio, terzaghi: terzaghi, cena: cena, figuras: figuras };
  global.Tunel = Tunel;
  if (typeof module !== "undefined" && module.exports) module.exports = Tunel;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
