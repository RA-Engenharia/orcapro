/* =====================================================================
 * infcontempuxo.js — EMPUXO DE TERRA: RANKINE E COULOMB, ATIVO E PASSIVO (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *   InfContEmpuxo.calcular(d) -> { ok, pendencias, avisos, teoria, modo, K:[{camada, K}], diagrama:[{z, sEf, u, camada}], Eh, Ev, E, Ew, yE, yW, momento, H, fonte }
 *   d: { teoria:"rankine"|"coulomb", modo:"ativo"|"passivo", cotaTopo, cotaBase, camadas:[{nome, topo, gamma, gsat, c, phi}], nivelAgua (cota ou null), q (kPa), beta (°), alfa (°, 90 = tardoz vertical), delta (°, Coulomb), semTracao (padrão true) }
 * CONVENÇÕES: z = profundidade abaixo de cotaTopo; y = altura acima de cotaBase. Eh = componente horizontal (para o muro), Ev = componente vertical PARA BAIXO (positiva ajuda a estabilidade), em kN/m.
 *   Rankine (parede vertical, atrito solo-muro nulo): σ'h = K·σ'v ∓ 2c·√K; K = tan²(45° ∓ φ/2). Com retroaterro inclinado β (c = 0): K = cosβ·(cosβ ∓ √(cos²β − cos²φ))/(cosβ ± √(…)), resultante paralela ao talude (Eh = E·cosβ, Ev = E·senβ).
 *   Coulomb (c desprezado): Ka = sen²(α+φ) / [sen²α · sen(α−δ) · (1 + √(sen(φ+δ)·sen(φ−β)/(sen(α−δ)·sen(α+β))))²];  Kp = sen²(α−φ) / [sen²α · sen(α+δ) · (1 − √(sen(φ+δ)·sen(φ+β)/(sen(α+δ)·sen(α+β))))²];
 *     a resultante forma δ com a normal ao tardoz: Eh = E·sen(α−δ), Ev = E·cos(α−δ) (α = ângulo do tardoz com a horizontal medido do lado do MURO, dentro dele; 90° = vertical; < 90° = tardoz que se afasta do solo, muro mais largo na base, com o solo apoiado no tardoz).
 *   Camadas estratificadas, nível d'água (γ' abaixo dele + empuxo hidrostático Ew = ½γw·hw², aplicado a hw/3) e sobrecarga uniforme q somada à tensão vertical.
 * ⚠ Sem tração: a parte negativa do diagrama ativo é desprezada (como no exemplo da fonte). Rankine com β ≠ 0 e Coulomb IGNORAM a coesão (a favor da segurança, avisado). Sobrecarga em linha/faixa, sismo e dreno: não cobertos (dreno = o nível d'água informado).
 * Paridade: tools/test-infcontempuxo.js — Gerscovich (FEUERJ 2010) p. 19-20 e p. 25-26; o Coulomb é conferido contra a cunha de tentativas (método independente) e contra Rankine (p. 35).
 * ===================================================================== */
(function (global) {
  "use strict";
  var GW = 9.81;
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function rad(g) { return g * Math.PI / 180; }
  var sin = Math.sin, cos = Math.cos, tan = Math.tan, sqrt = Math.sqrt;

  function KRankine(phi, beta, modo) {
    var f = rad(phi), b = rad(beta || 0);
    if (!beta) return modo === "passivo" ? Math.pow(tan(Math.PI / 4 + f / 2), 2) : Math.pow(tan(Math.PI / 4 - f / 2), 2);
    var rr = cos(b) * cos(b) - cos(f) * cos(f); if (rr < 0) return null;
    var s = sqrt(rr); return modo === "passivo" ? cos(b) * (cos(b) + s) / (cos(b) - s) : cos(b) * (cos(b) - s) / (cos(b) + s);
  }
  function KCoulomb(phi, delta, alfa, beta, modo) {
    var f = rad(phi), d = rad(delta), a = rad(alfa), b = rad(beta || 0), r;
    if (modo === "passivo") { r = sin(f + d) * sin(f + b) / (sin(a + d) * sin(a + b)); if (r < 0) return null; var dn = 1 - sqrt(r); if (dn <= 1e-9) return null; return sin(a - f) * sin(a - f) / (sin(a) * sin(a) * sin(a + d) * dn * dn); }
    r = sin(f + d) * sin(f - b) / (sin(a - d) * sin(a + b)); if (r < 0) return null; var up = 1 + sqrt(r); return sin(a + f) * sin(a + f) / (sin(a) * sin(a) * sin(a - d) * up * up);
  }
  function camadaPara(cs, y) { var i; for (i = cs.length - 1; i >= 0; i--) if (y <= cs[i].topo + 1e-12) return cs[i]; return cs[0]; }

  function calcular(d) {
    d = d || {}; var pend = [], av = [], teoria = d.teoria === "coulomb" ? "coulomb" : "rankine", modo = d.modo === "passivo" ? "passivo" : "ativo";
    var cT = num(d.cotaTopo, NaN), cB = num(d.cotaBase, NaN), q = num(d.q, 0), beta = num(d.beta, 0), alfa = num(d.alfa, 90), delta = num(d.delta, NaN), semTr = d.semTracao !== false;
    if (!fin(cT) || !fin(cB) || cT <= cB) return { ok: false, pendencias: ["pendente: cota do topo e da base do retroaterro (topo acima da base)."], avisos: [] };
    var cs = arr(d.camadas).map(function (c) { return { nome: String(c && c.nome || ""), topo: num(c && c.topo, null), gamma: num(c && c.gamma, null), gsat: num(c && c.gsat, null), c: num(c && c.c, null), phi: num(c && c.phi, null) }; });
    cs.sort(function (a, b) { return (b.topo == null ? Infinity : b.topo) - (a.topo == null ? Infinity : a.topo); }); if (cs.length) cs[0].topo = Infinity;
    if (!cs.length) return { ok: false, pendencias: ["pendente: camadas do retroaterro (γ, c', φ')."], avisos: [] };
    var H = cT - cB, nA = num(d.nivelAgua, null), hw = nA != null && nA > cB ? Math.min(nA, cT) - cB : 0, zW = nA != null ? cT - Math.max(Math.min(nA, cT), cB) : null   /* ⚠ água no topo do aterro (ou acima) é profundidade 0, e não "sem água": com nA < cT o diagrama saía seco e o muro passava com menos da metade do momento (27/12/2026) */, anyC = false;
    cs.forEach(function (c, k) { var r = c.nome || ("camada " + (k + 1)); if (c.gamma == null) pend.push("pendente: γ da camada \"" + r + "\"."); if (c.phi == null) pend.push("pendente: φ' da camada \"" + r + "\"."); if (c.c == null && teoria === "rankine" && !beta) pend.push("pendente: c' da camada \"" + r + "\"."); if (c.c > 0) anyC = true; if (zW != null && c.gsat == null) pend.push("pendente: γ saturado da camada \"" + r + "\" (há nível d'água)."); });
    if (teoria === "coulomb" && !fin(delta)) pend.push("pendente: atrito solo–muro δ (Coulomb).");
    if (pend.length) return { ok: false, pendencias: pend, avisos: av };
    if (teoria === "rankine" && beta && anyC) av.push("Rankine com retroaterro inclinado: a coesão foi desprezada (a favor da segurança no ativo).");
    if (teoria === "rankine" && !beta && anyC && modo === "ativo") av.push(d.desprezarCoesao ? "Coesão DESPREZADA no empuxo ativo (opção do projetista): a favor da segurança." : "O empuxo ativo usa a coesão (c' > 0): a fenda de tração no topo pode encher de água (empuxo hidrostático extra) e a coesão do aterro pode não se manter. Considere desprezar c' (opção \"desprezar coesão no empuxo\").");
    if (teoria === "coulomb" && anyC) av.push("Coulomb: a coesão foi desprezada (a favor da segurança no ativo).");
    if (modo === "passivo" && teoria === "coulomb" && Math.abs(alfa - 90) > 1e-9) av.push("Empuxo passivo de Coulomb com tardoz inclinado: confira a componente vertical (não considerada).");
    /* pontos de quebra em profundidade */
    var zs = [0, H], k; for (k = 1; k < cs.length; k++) { var zt = cT - cs[k].topo; if (zt > 1e-9 && zt < H - 1e-9) zs.push(zt); } if (zW != null && zW > 1e-9 && zW < H - 1e-9) zs.push(zW);
    zs.sort(function (a, b) { return a - b; }); var u0 = [], i; for (i = 0; i < zs.length; i++) if (!i || zs[i] - zs[i - 1] > 1e-9) u0.push(zs[i]); zs = u0;
    /* Coulomb com retroaterro inclinado: a sobrecarga q (por m² de superfície) entra com o fator senα/sen(α+β) (Das; Gerscovich 2010, p. 35) */
    var qEq = (teoria === "coulomb" && beta) ? q * sin(rad(alfa)) / sin(rad(alfa + beta)) : q;
    var diag = [], Ks = [], svTopo = qEq, E = 0, Mo = 0, soEf = 0, ind;   /* Mo: momento do E_solo em relação à base (E·y) */
    for (i = 0; i + 1 < zs.length; i++) {
      var za = zs[i], zb = zs[i + 1], zm = (za + zb) / 2, y = cT - zm, cm = camadaPara(cs, y), sub = zW != null && zm > zW, gef = sub ? cm.gsat - GW : cm.gamma;
      var K = teoria === "coulomb" ? KCoulomb(cm.phi, delta, alfa, beta, modo) : KRankine(cm.phi, beta, modo);
      if (K == null || !fin(K)) { pend.push("pendente: Ka/Kp indefinido (β maior que φ' ou ângulos incompatíveis) na camada \"" + (cm.nome || "?") + "\"."); return { ok: false, pendencias: pend, avisos: av }; }
      if (Ks.filter(function (e) { return e.camada === cm.nome; }).length === 0) Ks.push({ camada: cm.nome, K: K });
      var cc = (teoria === "rankine" && !beta && cm.c && !d.desprezarCoesao) ? cm.c : 0, sq = sqrt(K), mod = modo === "passivo" ? 1 : -1;
      var sv0 = svTopo, sv1 = svTopo + gef * (zb - za), s0 = K * sv0 + mod * 2 * cc * sq, s1 = K * sv1 + mod * 2 * cc * sq;
      var u1 = zW != null && zb > zW ? GW * (zb - zW) : 0, u0v = zW != null && za > zW ? GW * (za - zW) : 0;
      diag.push({ z: za, sEf: s0, u: u0v, camada: cm.nome }, { z: zb, sEf: s1, u: u1, camada: cm.nome });
      /* força do trecho (trapézio; sem tração: só a parte positiva) */
      var dz = zb - za, a = s0, b = s1, area = 0, zc = 0;
      if (modo === "ativo" && semTr) {
        if (a >= 0 && b >= 0) { area = (a + b) / 2 * dz; zc = area > 0 ? za + dz * (a + 2 * b) / (3 * (a + b)) : 0; }
        else if (a <= 0 && b <= 0) { area = 0; }
        else if (a < 0 && b > 0) { var l = dz * b / (b - a); area = b * l / 2; zc = zb - l / 3; }
        else { var l2 = dz * a / (a - b); area = a * l2 / 2; zc = za + l2 / 3; }
      } else { area = (a + b) / 2 * dz; zc = (a + b) !== 0 ? za + dz * (a + 2 * b) / (3 * (a + b)) : za + dz / 2; }
      E += area; Mo += area * (H - zc); svTopo = sv1; ind = sv1;
    }
    var Ew = hw > 0 && modo === "ativo" ? 0.5 * GW * hw * hw : 0, yW = hw / 3, yE = E > 1e-12 ? Mo / E : H / 3, Eh, Ev;
    if (teoria === "coulomb") { var ar = rad(alfa), dr = rad(delta); if (modo === "ativo") { Eh = E * sin(ar - dr); Ev = E * cos(ar - dr); } else { Eh = E * cos(dr); Ev = 0; } }
    else { var br = rad(beta || 0); Eh = E * cos(br); Ev = E * sin(br); if (modo === "passivo") { Ev = 0; Eh = E; } }
    return { ok: true, pendencias: [], avisos: av, teoria: teoria, modo: modo, K: Ks, diagrama: diag, H: H, E: E, Eh: Eh, Ev: Ev, Ew: Ew, yE: yE, yW: yW, momento: Eh * yE + Ew * yW, hw: hw, beta: beta, alfa: alfa, delta: delta, q: q,
      fonte: teoria === "coulomb" ? "Coulomb (Gerscovich 2010, p. 31-36)" : "Rankine (Gerscovich 2010, p. 15-26)" };
  }
  /* ---------- Coulomb pela CUNHA DE TENTATIVAS (método INDEPENDENTE da fórmula fechada; c = 0; retroaterro plano com inclinação β; H vertical) ----------
     Pé da parede na origem; tardoz sobe na direção (cosαs, senαs) com αs = 180° − α (α do lado do MURO, como em calcular); a superfície passa pelo topo do tardoz e sobe com β. Plano de ruptura: do pé, ângulo θ com a horizontal.
     Sobre a cunha: peso W (para baixo), reação R no plano (φ da normal, normal = (−sen θ, cos θ)) e a ação E da parede, δ da normal ao tardoz, com atrito para cima.
     Equilíbrio de forças: E(θ) = W·sen(θ − φ) / sen(αs + δ − (θ − φ)); o empuxo ativo é o MÁXIMO de E(θ) (varredura fina em θ). */
  function cunhaCoulombAtivo(H, phi, delta, alfa, beta, gamma) {
    var f = rad(phi), dl = rad(delta), a = Math.PI - rad(alfa), b = rad(beta || 0), melhor = 0, th, tx = H / tan(a), ty = H, tb = tan(b);
    for (th = f + rad(0.02); th < a - rad(0.02); th += rad(0.01)) {
      var den = sin(th) - cos(th) * tb; if (Math.abs(den) < 1e-12) continue;
      var t = (ty - tx * tb) / den; if (t <= 0) continue; var px = t * cos(th), py = t * sin(th);
      var W = gamma * Math.abs(tx * py - ty * px) / 2, dn = sin(a + dl - (th - f)); if (dn <= 1e-9) continue;
      var E = W * sin(th - f) / dn; if (isFinite(E) && E > melhor) melhor = E;
    }
    return melhor;
  }
  var InfContEmpuxo = { VERSAO: 1, calcular: calcular, KRankine: KRankine, KCoulomb: KCoulomb, cunhaCoulombAtivo: cunhaCoulombAtivo, GAMMA_AGUA: GW };
  global.InfContEmpuxo = InfContEmpuxo;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContEmpuxo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
