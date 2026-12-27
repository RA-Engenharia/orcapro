/* =====================================================================
 * infcontmuro.js — MUROS DE CONTENÇÃO: GRAVIDADE, FLEXÃO (L/T) E GABIÃO (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *   InfContMuro.geometria(m)                 -> { ok, partes:[{poly, gamma, tipo:"muro"|"solo"}], contorno, B, H, xbt, area, concreto, forma, … }   (coordenadas LOCAIS: x do pé para o aterro, y da base para cima)
 *   InfContMuro.verificar(m, ctx)            -> { ok, pendencias, avisos, empuxo, forcas, tombamento, deslizamento, base, global }
 *   m   : { tipo:"gravidade"|"flexao"|"gabiao", H, B, tc, ar, bp, tb, ts, tsb, degraus:[{w,h}], alinhar:"tardoz"|"frente", gamma (peso específico do material do muro, kN/m³), D (embutimento do pé, m),
 *           teoria:"rankine"|"coulomb", delta (°, Coulomb), deltaBase (° atrito muro–solo na base), adesaoBase (kPa), sigAdm (kPa), passivo (bool), fsTomb, fsDesliz, fsGlobal (premissas) }
 *   ctx : { cotaBase, camadas (as da seção, por cota), beta (°), q (kPa), nivelAgua (cota|null), X0 (x da seção onde está o pé), fundoGlobal }
 * CONVENÇÕES: empuxo ativo sobre o plano vertical que passa pelo CALCANHAR (Rankine, o peso do solo entre o tardoz e esse plano entra como carga) ou, no muro de gravidade com Coulomb, sobre o próprio tardoz.
 *   Tombamento: FS = ΣM_resistentes / ΣM_solicitantes em torno do PÉ (o empuxo passivo só entra se `passivo` for ligado; a sobrecarga sobre o aterro é solicitante e NÃO resistente).
 *   Deslizamento: FS = (ΣV·tgδb + a·B_comprimida + Ep) / ΣH.   Base: x̄ = (ΣM_r − ΣM_s)/ΣV, e = B/2 − x̄; no núcleo central se |e| ≤ B/6: σ = ΣV/B·(1 ± 6e/B); fora dele, σ_pé = 2ΣV/(3x̄) (contato parcial).
 *   Ruptura global: o MESMO motor de fatias do talude (js/infcontestab.js), com o muro como bloco rígido: o círculo não pode atravessá-lo (passa por baixo da base ou atrás).
 * ⚠ γ do muro, δ da base, σ adm e os FS mínimos são DADOS DO PROJETISTA (campo vazio = pendente). Sem subpressão na base (avisado) e sem sismo; a sobrecarga é uniforme sobre o aterro.
 * Teste: tools/test-infcontmuro.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EM() { return dep("InfContEmpuxo", "./infcontempuxo.js"); }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function rad(g) { return g * Math.PI / 180; }
  var GWm = 9.81;
  var TIPOS = { gravidade: "Muro de gravidade (concreto ciclópico ou alvenaria de pedra)", flexao: "Muro de flexão (L ou T)", gabiao: "Muro de gabião" };

  function areaCentro(p) {
    var a = 0, cx = 0, cy = 0, i, n = p.length; for (i = 0; i < n; i++) { var q = p[i], r = p[(i + 1) % n], c = q[0] * r[1] - r[0] * q[1]; a += c; cx += (q[0] + r[0]) * c; cy += (q[1] + r[1]) * c; }
    a /= 2; if (Math.abs(a) < 1e-12) return { a: 0, x: 0, y: 0 }; return { a: Math.abs(a), x: cx / (6 * a), y: cy / (6 * a) };
  }
  function perim(p) { var s = 0, i; for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); } return s; }

  /* ---------- geometria local ---------- */
  function geometria(m, beta) {
    m = m || {}; var tp = m.tipo, pend = [], H, B, partes = [], contorno = [], xbt, back = null, tan = Math.tan(rad(beta || 0));
    if (tp === "gravidade") {
      H = num(m.H, NaN); B = num(m.B, NaN); var tc = num(m.tc, NaN), ar = num(m.ar, 0);
      if (!fin(H) || H <= 0) pend.push("pendente: altura H do muro."); if (!fin(B) || B <= 0) pend.push("pendente: largura B da base."); if (!fin(tc) || tc <= 0) pend.push("pendente: largura do topo."); if (pend.length) return { ok: false, pendencias: pend };
      var xf = B - ar - tc; if (xf < -1e-9 || ar < 0) return { ok: false, pendencias: ["Geometria impossível: B − recuo do tardoz − largura do topo < 0."] };
      partes.push({ poly: [[0, 0], [B, 0], [B - ar, H], [xf, H]], gamma: num(m.gamma, null), tipo: "muro" }); contorno = [[0, 0], [xf, H], [B - ar, H]]; xbt = B - ar;
      back = { x0: B, y0: 0, x1: B - ar, y1: H };
      if (ar > 1e-9) partes.push({ poly: [[B, 0], [B, H], [B - ar, H]], gamma: "aterro", tipo: "solo" });
    } else if (tp === "flexao") {
      H = num(m.H, NaN); B = num(m.B, NaN); var bp = num(m.bp, 0), tb = num(m.tb, NaN), ts = num(m.ts, NaN), tsb = num(m.tsb, NaN);
      if (!fin(H) || H <= 0) pend.push("pendente: altura total H."); if (!fin(B) || B <= 0) pend.push("pendente: largura da base B."); if (!fin(tb) || tb <= 0) pend.push("pendente: espessura da sapata."); if (!fin(ts) || ts <= 0) pend.push("pendente: espessura do fuste no topo."); if (!fin(tsb) || tsb < ts) pend.push("pendente: espessura do fuste na base (≥ a do topo)."); if (pend.length) return { ok: false, pendencias: pend };
      var xs = bp + tsb; if (xs > B + 1e-9 || tb >= H) return { ok: false, pendencias: ["Geometria impossível: o fuste não cabe na base, ou a sapata é mais alta que o muro."] };
      partes.push({ poly: [[0, 0], [B, 0], [B, tb], [0, tb]], gamma: num(m.gamma, null), tipo: "muro" });
      partes.push({ poly: [[bp, tb], [xs, tb], [xs, H], [xs - ts, H]], gamma: num(m.gamma, null), tipo: "muro" });
      if (B - xs > 1e-9) partes.push({ poly: [[xs, tb], [B, tb], [B, H], [xs, H]], gamma: "aterro", tipo: "solo" });
      contorno = [[0, 0], [0, tb], [bp, tb], [xs - ts, H], [xs, H]]; xbt = xs;
    } else if (tp === "gabiao") {
      var dg = arr(m.degraus).map(function (d) { return { w: num(d && d.w, NaN), h: num(d && d.h, NaN) }; }).filter(function (d) { return fin(d.w) && d.w > 0 && fin(d.h) && d.h > 0; });
      if (!dg.length) return { ok: false, pendencias: ["pendente: degraus do gabião (largura e altura de cada camada, de baixo para cima)."] };
      B = Math.max.apply(null, dg.map(function (d) { return d.w; })); var y = 0, alin = m.alinhar === "frente" ? "frente" : "tardoz"; H = 0; dg.forEach(function (d) { H += d.h; });
      dg.forEach(function (d, i) {
        var x0 = alin === "frente" ? 0 : B - d.w, x1 = x0 + d.w; partes.push({ poly: [[x0, y], [x1, y], [x1, y + d.h], [x0, y + d.h]], gamma: num(m.gamma, null), tipo: "muro" });
        if (x1 < B - 1e-9) partes.push({ poly: [[x1, y], [B, y], [B, y + d.h], [x1, y + d.h]], gamma: "aterro", tipo: "solo" });
        y += d.h;
      });
      /* contorno da face: degraus */
      if (alin === "tardoz") { contorno = [[B - dg[0].w, 0]]; var yy = 0; dg.forEach(function (d) { contorno.push([B - d.w, yy + d.h]); if (dg.indexOf(d) + 1 < dg.length) contorno.push([B - dg[dg.indexOf(d) + 1].w, yy + d.h]); yy += d.h; }); contorno.push([B, H]); xbt = B; }
      else { contorno = [[0, 0]]; var y2 = 0; dg.forEach(function (d, i) { contorno.push([0, y2 + d.h]); y2 += d.h; }); xbt = dg[dg.length - 1].w; contorno.push([xbt, H]); }
      /* o contorno do gabião de FRENTE alinhada: face vertical, tardoz em degraus (o aterro apoia nos degraus) */
    } else return { ok: false, pendencias: ["pendente: tipo do muro (gravidade, flexão ou gabião)."] };
    /* cunha de solo acima da crista, entre o canto do tardoz e o plano do calcanhar (talude do retroaterro β) */
    if (B - xbt > 1e-9) partes.push({ poly: [[xbt, H], [B, H], [B, H + (B - xbt) * tan]], gamma: "aterro", tipo: "solo", cunha: true });
    var Hv = H + Math.max(0, B - xbt) * tan, areaMuro = 0, cm = 0, cx = 0;
    partes.forEach(function (p) { if (p.tipo === "muro") { var ac = areaCentro(p.poly); areaMuro += ac.a; } });
    /* forma = perímetro exposto ao ar (face frontal + topo) e ao solo (tardoz) — sem a base */
    var forma = 0, ctr = contorno; for (var i2 = 0; i2 + 1 < ctr.length; i2++) { var a = ctr[i2], b = ctr[i2 + 1]; forma += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); }
    var tardozLen = back ? Math.sqrt((back.x1 - back.x0) * (back.x1 - back.x0) + (back.y1 - back.y0) * (back.y1 - back.y0)) : H; forma += tardozLen;
    return { ok: true, pendencias: [], partes: partes, contorno: contorno, B: B, H: H, Hv: Hv, xbt: xbt, back: back, area: areaMuro, forma: forma, tipo: tp };
  }

  /* ---------- verificação ---------- */
  function verificar(m, ctx) {
    var em = EM(), pend = [], av = [], g = geometria(m, ctx && ctx.beta); if (!g.ok) return { ok: false, pendencias: g.pendencias, avisos: av };
    ctx = ctx || {}; var gM = num(m.gamma, null), cotaBase = num(ctx.cotaBase, NaN), D = num(m.D, 0), beta = num(ctx.beta, 0), q = num(ctx.q, 0);
    if (gM == null) pend.push("pendente: peso específico do material do muro (kN/m³)."); if (!fin(cotaBase)) pend.push("pendente: cota da base do muro.");
    var dB = num(m.deltaBase, NaN); if (!fin(dB)) pend.push("pendente: ângulo de atrito entre a base do muro e o solo (δ base)."); if (!arr(ctx.camadas).length) pend.push("pendente: camadas do retroaterro (γ, c', φ').");
    if (pend.length) return { ok: false, pendencias: pend, avisos: av, geometria: g };
    if (m.tipo === "gabiao" && gM != null && gM > 24 + 1e-9) av.push("γ do gabião = " + gM + " kN/m³ parece ser o γ da PEDRA: o γ do gabião é γ_pedra·(1 − n), com n a porosidade (típico 16 a 19 kN/m³ para pedra de 26 a 27 e n ≈ 30 a 40 %). Confira.");
    var teoria = m.teoria === "coulomb" && m.tipo === "gravidade" ? "coulomb" : "rankine"; if (m.teoria === "coulomb" && m.tipo !== "gravidade") av.push("Coulomb só no muro de gravidade: usado Rankine no plano do calcanhar.");
    /* o aterro (peso do solo sobre o muro): γ da camada na cota média */
    var Es = ES(), gAt = null; (function () { var M0 = { camadas: arr(ctx.camadas).map(function (c) { return { topo: c.topo == null ? Infinity : num(c.topo, Infinity), gamma: num(c.gamma, null) }; }) }; M0.camadas.sort(function (a, b) { return b.topo - a.topo; }); gAt = function (y) { for (var i = M0.camadas.length - 1; i >= 0; i--) if (y <= M0.camadas[i].topo + 1e-12) return M0.camadas[i].gamma; return M0.camadas[0].gamma; }; })();
    var partes = g.partes.map(function (p) { var gm = p.gamma === "aterro" ? gAt(cotaBase + (ac0(p.poly).y)) : p.gamma; return { poly: p.poly, gamma: gm, tipo: p.tipo, cunha: p.cunha }; });
    function ac0(poly) { return areaCentro(poly); }
    if (partes.some(function (p) { return p.gamma == null; })) { pend.push("pendente: γ do retroaterro."); return { ok: false, pendencias: pend, avisos: av, geometria: g }; }
    /* empuxo ativo */
    var cotaTopo = cotaBase + g.Hv, nA = num(ctx.nivelAgua, null), emp;
    if (teoria === "coulomb") {
      var alfaD = Math.atan2(g.H, Math.max(0, g.B - g.xbt)) * 180 / Math.PI; if (!(g.B - g.xbt > 1e-9)) alfaD = 90;
      emp = em.calcular({ teoria: "coulomb", modo: "ativo", cotaTopo: cotaBase + g.H, cotaBase: cotaBase, camadas: ctx.camadas, nivelAgua: nA, q: q, beta: beta, alfa: alfaD, delta: num(m.delta, NaN), desprezarCoesao: m.desprezarCoesao === true });
    } else emp = em.calcular({ teoria: "rankine", modo: "ativo", cotaTopo: cotaTopo, cotaBase: cotaBase, camadas: ctx.camadas, nivelAgua: nA, q: q, beta: beta, desprezarCoesao: m.desprezarCoesao === true });
    if (!emp.ok) return { ok: false, pendencias: emp.pendencias, avisos: av.concat(emp.avisos), geometria: g };
    av = av.concat(emp.avisos);
    /* forças verticais (peso) e momentos em torno do pé */
    var V = 0, Mr = 0, pesos = [], k;
    partes.forEach(function (p) { var ac = areaCentro(p.poly); if (p.cunha && teoria === "coulomb") return; if (p.tipo === "solo" && teoria === "coulomb") return; var W = ac.a * p.gamma; pesos.push({ tipo: p.tipo, W: W, x: ac.x, y: ac.y }); V += W; Mr += W * ac.x; });
    /* a sobrecarga sobre o aterro (lado de dentro do plano do calcanhar) pesa sobre o que está entre o tardoz e o plano: parcela resistente pequena, desprezada (a favor da segurança) */
    var xE = g.B;   /* ponto de aplicação no plano do calcanhar */
    var Eh = emp.Eh, Ev = emp.Ev, yE = emp.yE;
    if (teoria === "coulomb" && g.back) { var fr = yE / g.H; xE = g.back.x0 + (g.back.x1 - g.back.x0) * fr; }
    V += Ev; Mr += Ev * xE;
    var Ms = Eh * yE + emp.Ew * emp.yW, H_ = Eh + emp.Ew;
    /* SUBPRESSÃO na base: carga piezométrica linear do pé (nível d'água da frente, no máximo o terreno da frente = D) ao calcanhar (nível d'água do retroaterro): U = ½(hPé + hCalc)·γw·B, aplicada no centroide do trapézio.
       Sem nível d'água informado, U = 0. Desconta de V (deslizamento e pressão na base) e entra no momento SOLICITANTE (levanta o muro). */
    var hCal = nA != null ? Math.max(0, nA - cotaBase) : 0, hPe = nA != null ? Math.max(0, Math.min(nA, cotaBase + D) - cotaBase) : 0, U = 0.5 * (hPe + hCal) * GWm * g.B, xU = (hPe + hCal) > 1e-12 ? g.B * (hPe + 2 * hCal) / (3 * (hPe + hCal)) : 0;
    if (U > 0) av.push("Subpressão na base considerada: U = " + U.toFixed(1) + " kN/m (carga piezométrica linear do pé, " + hPe.toFixed(2) + " m, ao calcanhar, " + hCal.toFixed(2) + " m). Confira o dreno do tardoz e a cortina de impermeabilização.");
    var Vef = V - U, MsT = Ms + U * xU;
    /* passivo: SÓ entra com o fator de redução informado pelo projetista, no solo da FRENTE; por padrão NÃO entra no momento resistente ao tombamento (opção explícita m.passivoNoTombamento) */
    var Ep = 0, yEp = 0, fPas = num(m.passivoFator, null), pendPas = [];
    if (m.passivo === true && D > 0) {
      if (fPas == null || !(fPas > 0 && fPas <= 1)) { pendPas.push("pendente: fator de redução do empuxo passivo (0 a 1, dado do projetista): sem ele o passivo NÃO entra."); }
      else {
        var camF = arr(ctx.camadasFrente).length ? ctx.camadasFrente : ctx.camadas; if (!arr(ctx.camadasFrente).length) av.push("Empuxo passivo calculado com as camadas da seção (solo da frente = o mesmo perfil por cota): informe as camadas da FRENTE se forem outras.");
        var pp = em.calcular({ teoria: "rankine", modo: "passivo", cotaTopo: cotaBase + D, cotaBase: cotaBase, camadas: camF, nivelAgua: null, q: 0 }); if (pp.ok) { Ep = fPas * pp.Eh; yEp = pp.yE; } else av = av.concat(pp.pendencias);
        av.push("Empuxo passivo reduzido pelo fator " + fPas + " (informado pelo projetista); a camada de embutimento pode ser removida/erodida: confira.");
      }
    }
    var Mrp = Mr + (m.passivoNoTombamento === true ? Ep * yEp : 0);
    var tomb = { FS: MsT > 1e-9 ? Mrp / MsT : Infinity, Mres: Mrp, Msol: MsT, min: num(m.fsTomb, null), subpressao: U, passivoNoMomento: m.passivoNoTombamento === true };
    var ca = num(m.adesaoBase, 0), xb = Vef > 1e-9 ? (Mr - MsT) / Vef : -Infinity, e = g.B / 2 - xb, nucleo = Math.abs(e) <= g.B / 6 + 1e-9, Bc = nucleo ? g.B : (e > 0 ? 3 * xb : 3 * (g.B - xb));
    var resist = Math.max(0, Vef) * Math.tan(rad(dB)) + ca * Math.max(0, Math.min(g.B, Bc)) + Ep;
    var desl = { FS: H_ > 1e-9 ? resist / H_ : Infinity, Hres: resist, Hsol: H_, min: num(m.fsDesliz, null), deltaBase: dB, adesao: ca, passivo: Ep, subpressao: U };
    /* tensões na base com |e|: no núcleo (|e| ≤ B/6) trapézio; fora dele, contato parcial a partir do lado da resultante (e>0: do pé; e<0: do calcanhar) */
    var sPe, sCal, dentro = xb > 0 && xb < g.B;
    if (!dentro) { sPe = xb <= 0 ? Infinity : 0; sCal = xb >= g.B ? Infinity : 0; if (Vef <= 1e-9) { sPe = Infinity; sCal = Infinity; } }
    else if (nucleo) { sPe = Vef / g.B * (1 + 6 * e / g.B); sCal = Vef / g.B * (1 - 6 * e / g.B); }
    else if (e > 0) { sPe = 2 * Vef / (3 * xb); sCal = 0; } else { sPe = 0; sCal = 2 * Vef / (3 * (g.B - xb)); }
    var base = { V: Vef, Vbruto: V, U: U, x: xb, e: e, nucleo: nucleo, sigPe: sPe, sigCalcanhar: sCal, sigMax: Math.max(sPe, sCal), ladoMax: sCal > sPe ? "calcanhar" : "pé", sigAdm: num(m.sigAdm, null), resultanteDentro: dentro };
    if (!nucleo && dentro) av.push("Resultante fora do núcleo central (|e| = " + Math.abs(e).toFixed(2) + " m > B/6 = " + (g.B / 6).toFixed(2) + " m): contato parcial, tensão máxima no " + base.ladoMax + ".");
    base.ok = base.sigAdm == null ? null : (base.resultanteDentro && base.sigMax <= base.sigAdm);
    tomb.ok = tomb.min == null ? null : tomb.FS >= tomb.min; desl.ok = desl.min == null ? null : desl.FS >= desl.min;
    var vq = pendPas.slice(); if (tomb.min == null) vq.push("pendente: FS mínimo ao tombamento (premissa do projetista, com a fonte)."); if (desl.min == null) vq.push("pendente: FS mínimo ao deslizamento."); if (base.sigAdm == null) vq.push("pendente: tensão admissível do solo da base (NBR 6122:2022, dado do projetista).");
    return { ok: true, pendencias: vq, avisos: av, geometria: g, empuxo: emp, teoria: teoria, forcas: { V: Vef, Vbruto: V, U: U, Eh: Eh, Ev: Ev, Ew: emp.Ew, yE: yE, xE: xE, pesos: pesos, Ep: Ep }, tombamento: tomb, deslizamento: desl, base: base };
  }

  /* ---------- ruptura global: modelo de fatias com o muro como bloco ---------- */
  function modeloGlobal(m, ctx, opc) {
    var Es = ES(), g = geometria(m, ctx.beta); if (!g.ok) return { ok: false, pendencias: g.pendencias };
    var X0 = num(ctx.X0, 0), cb = num(ctx.cotaBase, NaN), D = num(m.D, 0), beta = num(ctx.beta, 0), tan = Math.tan(rad(beta)), H = g.H, B = g.B, Lf = num(opc && opc.frente, 1.5 * H + 4), Lb = num(opc && opc.tras, 3 * H + 6), fundo = num(ctx.fundoGlobal, cb - H);
    /* contorno a partir da cota D do terreno da frente */
    var ct = g.contorno.map(function (p) { return [p[0], p[1]]; }), fr = [], i, cortou = false;
    for (i = 0; i + 1 < ct.length; i++) {
      var a = ct[i], b = ct[i + 1];
      if (!cortou && D >= Math.min(a[1], b[1]) - 1e-12 && D <= Math.max(a[1], b[1]) + 1e-12 && Math.abs(b[1] - a[1]) > 1e-12) { var t = (D - a[1]) / (b[1] - a[1]); fr.push([a[0] + (b[0] - a[0]) * t, D]); cortou = true; fr.push(b); }
      else if (cortou) fr.push(b);
    }
    if (!cortou) { fr = ct.slice(); if (D <= 1e-9) fr = ct.slice(); }
    var prof = [[-Lf, D], [fr[0][0], D]].concat(fr.slice(1)).map(function (p) { return [p[0] + X0, p[1] + cb]; });
    var last = prof[prof.length - 1]; if (Math.abs(last[1] - (cb + H)) > 1e-6 || true) { /* garante o canto de trás do topo */ }
    var xt = g.xbt + X0, yt = cb + H, xe = B + X0 + Lb; prof.push([xe, yt + (xe - xt) * tan]);
    var flat = []; prof.forEach(function (p) { flat.push(p[0], p[1]); });
    /* sobrecarga: do canto do tardoz para trás */
    var sob = num(ctx.q, 0) > 0 ? [{ q: num(ctx.q, 0), x0: xt, x1: xe }] : [];
    var blocos = g.partes.filter(function (p) { return p.tipo === "muro"; }).map(function (p) { return { poly: p.poly.map(function (q) { return [q[0] + X0, q[1] + cb]; }), gamma: num(m.gamma, null) }; });
    /* piezométrica: atrás do muro no nível d'água; na FRENTE desce até o terreno da frente (cb + D) — não existe lâmina d'água plana até a frente; sob a base, rampa linear (a mesma carga da subpressão) */
    var nAg = num(ctx.nivelAgua, null), yFrente = Math.min(nAg == null ? 0 : nAg, cb + D);
    var agua = nAg != null && ctx.gsatOk !== false ? { modo: "piezo", pts: [-Lf + X0, yFrente, X0, yFrente, B + X0, nAg, xe, nAg] } : { modo: "nenhum" };
    return Es.modelo({ perfil: flat, camadas: ctx.camadas, agua: agua, sobrecarga: sob, blocos: blocos, fundo: fundo, trinca: ctx.trinca === "nao" ? null : "auto", trincaAgua: ctx.trinca === "agua" });   /* ⚠ trinca automática também no aterro coesivo atrás do muro (ver trincaDe em js/infcont.js) */
  }
  function global_(m, ctx, opc) {
    var Es = ES(), M = modeloGlobal(m, ctx, opc); if (M.ok === false && M.pendencias && !M.P) return { ok: false, pendencias: M.pendencias };
    if (M.pendencias && M.pendencias.length) return { ok: false, pendencias: M.pendencias };
    var metodo = (opc && opc.metodo) || "bishop", r = Es.buscar(M, metodo, { fatias: 30, malha: opc && opc.malha, nRaios: 22 }); r.modelo = M; return r;
  }
  var InfContMuro = { VERSAO: 1, TIPOS: TIPOS, geometria: geometria, verificar: verificar, modeloGlobal: modeloGlobal, global: global_, areaCentro: areaCentro };
  global.InfContMuro = InfContMuro;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContMuro;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
