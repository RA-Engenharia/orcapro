/* =====================================================================
 * ferrovia.js — VIA FERROVIÁRIA: curva, trem e via permanente (NativBIM Infraestrutura). Motor PURO (ES5).
 *   Ferrovia.calcular(e) → resultado NativCalc + { curva, trem, via, quantitativos, ... }
 *
 * MÉTODO
 *  - curva: superelevação teórica h = B·V²/(127·R) (B = bitola + boleto), prática = 2/3 da teórica; velocidade máxima
 *    pela aceleração não compensada (0,55 m/s² passageiros; 0 carga carregada); limites de 160 mm (larga) e 100 mm
 *    (estreita), mínimo de 20 mm e rampa de superelevação ≤ 2 mm/m (INFRA PRO-00019);
 *  - trem: resistência de Davis (locomotiva e vagão), de curva (500·b/R nos vagões; Stevenson na locomotiva), de
 *    rampa (1 kgf/t por mm/m), aderência f0/(1 + 0,01·V) e potência;
 *  - via: Zimmermann como no manual didático de ferrovias da UFPR (M máximo e tensão no trilho ≤ 1.500 kgf/cm²),
 *    viga sobre apoio elástico para a carga no dormente, pressão no lastro (65 psi madeira, 85 psi concreto) e
 *    altura de lastro de Talbot h = (16,8·pa/pc)^(4/5), em polegadas e psi.
 * Perfis de trilho: tabela do curso de Estruturas Metálicas da UFPR (TR 37 a TR 68).
 * ⚠ Não calcula aparelho de mudança de via, trilho soldado (temperatura), drenagem nem obras de arte.
 * ===================================================================== */
(function (global) {
  "use strict";

  var G = 9.81, E = 2100000, PSI = 0.070307;   /* kgf/cm² por psi */
  /* massa kg/m, I cm⁴, W cm³ (menor, do boleto), altura e boleto em mm */
  var TRILHOS = { TR37: { m: 37, I: 951, W: 149.1, h: 122.2, b: 62.7 }, TR45: { m: 45, I: 1605, W: 204.7, h: 142.9, b: 65.1 }, TR50: { m: 50, I: 2037, W: 246.6, h: 152.4, b: 68.2 },
    TR57: { m: 57, I: 2735, W: 295.4, h: 168.3, b: 69.0 }, TR68: { m: 68, I: 3950, W: 391.7, h: 185.7, b: 74.6 } };
  var BITOLAS = { metrica: { v: 1.0, nome: "métrica (1,000 m)", hmax: 100 }, padrao: { v: 1.435, nome: "padrão (1,435 m)", hmax: 160 }, larga: { v: 1.6, nome: "larga (1,600 m)", hmax: 160 } };

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }

  /* Davis: lb por tonelada curta com V em mph, w = tonelada curta por eixo, A em pé² → devolve kgf por tonelada (× 0,5) */
  function davis(tipo, massa, eixos, vKmh, areaM2) {
    var w = massa / eixos / 0.907185, v = vKmh / 1.609344, A = areaM2 * 10.7639;
    var b = tipo === "loco" ? 0.03 : 0.045, C = tipo === "loco" ? 0.0024 : 0.0005;
    return 0.5 * (1.3 + 29 / w + b * v + C * A * v * v / (w * eixos));
  }
  function zimmermann(P, Cd, a, I, W, C, bd, c) {
    var D = 0.9 * C * bd * c, g = 6 * E * I / (D * a * a * a);
    var m1 = (7 + 8 * g) / (8 * (5 + 2 * g)) * P * Cd * a, m2 = g / (2 + 3 * g) * P * Cd * a, M = Math.max(m1, m2);
    var u = D / a, beta = Math.pow(u / (4 * E * I), 0.25);
    return { D: D, gama: g, M1: m1, M2: m2, M: M, sigma: M / W, u: u, beta: beta, Q: P * Cd * beta * a / 2, y: P * Cd * beta / (2 * u), Mb: P * Cd / (4 * beta) };
  }
  function talbot(pa, pc) { return Math.pow(16.8 * (pa / PSI) / (pc / PSI), 0.8) * 2.54; }   /* cm */

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC()) return falha("módulos de cálculo não carregados");
    var bit = BITOLAS[e.bitola || "metrica"] || BITOLAS.metrica, R = num(e.R, NaN), Vp = num(e.Vp, null), Vc = num(e.Vc, NaN), rampa = num(e.rampa, 0), Lt = num(e.Lt, null);
    var tr = e.trilho === "outro" ? { m: num(e.trM, NaN), I: num(e.trI, NaN), W: num(e.trW, NaN), h: num(e.trH, 150), b: num(e.trB, 68) } : TRILHOS[e.trilho || "TR57"];
    if (!(R >= 50)) return falha("Informe o raio da curva (m), a partir de 50.");
    if (!(Vc > 0)) return falha("Informe a velocidade do trem de carga (km/h).");
    if (!tr || !(tr.I > 0 && tr.W > 0 && tr.m > 0)) return falha("Informe massa, inércia e módulo resistente do trilho.");
    var nL = Math.round(num(e.nLoco, NaN)), mL = num(e.mLoco, NaN), eL = Math.round(num(e.eLoco, 6)), pot = num(e.potencia, null), ef = num(e.rendimento, 0.82), f0 = num(e.aderencia, 0.22), base = num(e.baseRigida, 4);
    var nV = Math.round(num(e.nVag, NaN)), mV = num(e.mVag, NaN), eV = Math.round(num(e.eVag, 4)), aL = num(e.areaLoco, 11), aV = num(e.areaVag, 10);
    var temTrem = nL > 0 && mL > 0 && nV > 0 && mV > 0;
    var Cd = num(e.Cd, 1.4), a = num(e.a, NaN), c = num(e.socaria, NaN), bd = num(e.bDorm, NaN), Ld = num(e.lDorm, NaN), hd = num(e.hDorm, NaN), Cl = num(e.lastroC, NaN), hl = num(e.hLastro, NaN), pc = num(e.pc, null);
    var eixo = num(e.eixo, null) || (temTrem ? Math.max(mL / eL, mV / eV) : null);
    if (!(eixo > 0)) return falha("Informe a carga por eixo (t) ou o trem.");
    if (!(a > 30 && a < 100)) return falha("Informe o espaçamento entre eixos dos dormentes (cm).");
    if (!(bd > 0 && c > 0 && Ld > 0 && hd > 0)) return falha("Informe comprimento, largura, altura e faixa de socaria do dormente (cm).");
    if (!(Cl > 0)) return falha("Informe o coeficiente de lastro C (kgf/cm³). Como referência, o manual da UFPR cita 15 para via de padrão alto e 5 a 8 para padrão médio.");
    if (!(hl > 0)) return falha("Informe a altura de lastro sob o dormente (cm).");

    var B = NC().novo("ferrovia");
    /* curva */
    var Bm = bit.v + tr.b / 1000, V = Math.max(Vp || 0, Vc);
    var hteor = Bm * V * V / (127 * R) * 1000, hprat = hteor * 2 / 3, hAd = num(e.h, null);
    if (hAd == null) hAd = Math.min(bit.hmax, Math.max(20, Math.ceil(hprat / 5 - 1e-9) * 5));
    var acel = function (vv) { return Math.pow(vv / 3.6, 2) / R - G * (hAd / 1000) / Bm; };
    var vlim = function (gama) { return Math.sqrt(R * (gama + G * (hAd / 1000) / Bm)) * 3.6; };
    var curva = { B: Bm, R: R, V: V, hTeor: hteor, hPrat: hprat, h: hAd, hmax: bit.hmax, VlimPass: vlim(0.55), VlimCarga: vlim(0), aPass: Vp > 0 ? acel(Vp) : null, aCarga: acel(Vc), Lmin: hAd / 2, L: Lt,
      excesso: hAd - Bm * Vc * Vc / (127 * R) * 1000 };
    B.premissa("Curva", "raio " + br(R, 0) + " m, bitola " + bit.nome + ", B = " + br(Bm, 3) + " m" + (Vp > 0 ? ", passageiros a " + br(Vp, 0) + " km/h" : "") + ", carga a " + br(Vc, 0) + " km/h", "projetista");
    B.premissa("Superelevação", br(hAd, 0) + " mm (teórica " + br(hteor, 0) + ", prática " + br(hprat, 0) + " mm)" + (num(e.h, null) == null ? ", adotada automaticamente" : ""), "manual UFPR; INFRA PRO-00019");
    B.ver("Superelevação ≤ máxima da bitola", hAd, bit.hmax, "mm", { fonte: bit.v === 1.435 ? "INFRA PRO-00019 / UFPR (adotado o da bitola larga: confirmar)" : "INFRA PRO-00019 / manual UFPR" });
    B.ver("Superelevação ≥ mínima de 20 mm", 20, hAd, "mm", { fonte: "INFRA PRO-00019" });
    if (Vp > 0) B.ver("Velocidade dos passageiros ≤ máxima na curva", Vp, curva.VlimPass, "km/h", { fonte: "aceleração não compensada de 0,55 m/s² (manual UFPR)" });
    B.ver("Velocidade da carga ≤ máxima sem aceleração não compensada", Vc, curva.VlimCarga, "km/h", { soAviso: true, fonte: "manual UFPR" });
    if (Lt != null) B.ver("Comprimento de transição ≥ superelevação ÷ 2 mm/m", curva.Lmin, Lt, "m", { fonte: "INFRA PRO-00019" });
    else B.pendencia("Curva de transição: mínimo de " + br(curva.Lmin, 0) + " m pela rampa de superelevação de 2 mm/m.");

    /* trem */
    var trem = null;
    if (temTrem) {
      if (!(eL > 0 && eV > 0)) return falha("Informe os eixos da locomotiva e do vagão.");
      var rL = davis("loco", mL, eL, Vc, aL), rV = davis("vag", mV, eV, Vc, aV), cL = 0.2 + 100 / R * (base + bit.v + 3.8), cV = 500 * bit.v / R, g = 10 * rampa;
      var porL = (rL + cL + g) * mL, porV = (rV + cV + g) * mV, Rtot = porL * nL + porV * nV;
      var Fad = mL * nL * 1000 * f0 / (1 + 0.01 * Vc), Fpot = pot > 0 ? pot * nL * ef * 3600 / (G * Vc) : null, F = Fpot != null ? Math.min(Fad, Fpot) : Fad;
      trem = { rL: rL, rV: rV, curvaL: cL, curvaV: cV, rampa: g, R: Rtot, Fad: Fad, Fpot: Fpot, F: F, maxVag: Math.max(0, Math.floor((F - porL * nL) / porV)), massa: mL * nL + mV * nV, limita: Fpot != null && Fpot < Fad ? "potência" : "aderência", nL: nL, nV: nV,
        rampaComp: rampa + cV / 10 };
      B.premissa("Trem", nL + " locomotiva(s) de " + br(mL, 0) + " t + " + nV + " vagões de " + br(mV, 0) + " t; aderência f0 = " + br(f0) + (pot > 0 ? ", " + br(pot, 0) + " kW por locomotiva, rendimento " + br(ef) : ""), "projetista / fabricante");
      B.premissa("Resistências (kgf/t)", "locomotiva: Davis " + br(rL) + " + curva " + br(cL) + "; vagão: Davis " + br(rV) + " + curva " + br(cV) + "; rampa " + br(g), "Davis original (acima da fórmula AAR moderna, a favor da segurança); manual UFPR");
      B.ver("Resistência do trem ≤ esforço trator", Rtot / 1000, F / 1000, "tf", { fonte: "manual UFPR", obs: "a " + br(Vc, 0) + " km/h cabem até " + trem.maxVag + " vagões (limite: " + trem.limita + ")" });
      if (!(pot > 0)) B.pendencia("Potência da locomotiva não informada: conferida só a aderência.");
    } else B.pendencia("Trem não informado: tração e rampa não verificadas.");

    /* via */
    var P = eixo / 2 * 1000, z = zimmermann(P, Cd, a, tr.I, tr.W, Cl, bd, c), pa = z.Q / (bd * c), paMax = (e.dormente === "concreto" ? 85 : 65) * PSI;
    var hreq = pc > 0 ? talbot(pa, pc) : null;
    var via = { P: P, eixo: eixo, z: z, pa: pa, paMax: paMax, hReq: hreq, h: hl, trilho: tr, nomeTrilho: e.trilho === "outro" ? "informado" : (e.trilho || "TR57"), dormente: e.dormente === "concreto" ? "concreto" : "madeira", a: a, bd: bd, Ld: Ld, hd: hd, c: c, pc: pc };
    B.premissa("Via", "trilho " + via.nomeTrilho + " (I = " + br(tr.I, 0) + " cm⁴, W = " + br(tr.W, 0) + " cm³), dormente de " + via.dormente + " " + br(Ld, 0) + " × " + br(bd, 0) + " × " + br(hd, 0) + " cm a cada " + br(a, 0) + " cm, C = " + br(Cl, 1) + " kgf/cm³", "projetista");
    B.premissa("Carga", "eixo de " + br(eixo, 1) + " t, coeficiente dinâmico " + br(Cd), "1,4 é o recomendado no manual UFPR");
    B.ver("Tensão no trilho (Zimmermann) ≤ 1.500 kgf/cm²", z.sigma, 1500, "kgf/cm²", { fonte: "manual UFPR", obs: "momento máximo " + br(z.M / 100000, 2) + " tf·m" });
    B.ver("Pressão do dormente no lastro ≤ admissível", pa, paMax, "kgf/cm²", { fonte: (via.dormente === "concreto" ? "85 psi (concreto)" : "65 psi (madeira)") + ", prática norte-americana" });
    if (hreq != null) B.ver("Lastro necessário (Talbot) ≤ adotado", hreq, hl, "cm", { fonte: "Talbot" });
    else B.pendencia("Informe a tensão admissível no subleito (ou sublastro) para conferir a altura do lastro. A prática AREMA usa perto de 1,4 a 1,75 kgf/cm².");
    B.pendencia("Trilho longo soldado (temperatura e flambagem), aparelhos de mudança de via, contato roda-trilho e drenagem não calculados.");

    /* quantitativos por km */
    var topo = Ld / 100 + 0.6, hLm = hl / 100, sub = num(e.hSublastro, 0) / 100;
    var nd = Math.round(100000 / a), vd = Ld * bd * hd / 1e6;
    var q = { dormentes: nd, trilhoT: 2 * tr.m, lastro: ((topo + 1.5 * hLm) * hLm + topo * hd / 100) * 1000 - nd * vd, sublastro: sub > 0 ? (topo + 3 * hLm + 2 * 0.3 + 1.5 * sub) * sub * 1000 : 0 };

    var res = B.fechar();
    res.nome = "Via ferroviária"; res.curva = curva; res.trem = trem; res.via = via; res.quant = q; res.km = num(e.km, null); res.sublastro = sub * 100; res.bitola = bit.v;
    return res;
  }

  /* ---------- 3D (cm): 7,2 m de via, inclinada pela superelevação ---------- */
  function cena(res) {
    var v = res.via, S = [], rot = [], Lz = 720, bit = res.bitola * 100, ang = Math.atan(res.curva.h / 1000 / res.curva.B), hl = v.h, hd = v.hd, sub = res.sublastro, Ld = v.Ld, i;
    var yb = 0, yl = sub + hl;   /* topo do lastro = face de baixo do dormente, no eixo */
    function gira(x, y) { return [x * Math.cos(ang) - y * Math.sin(ang), x * Math.sin(ang) + y * Math.cos(ang) + yl + Ld / 2 * Math.sin(ang)]; }
    function pf(pts, cor, grupo, z0, z1, op) { S.push({ tipo: "perfil", pontos: pts, z0: z0 == null ? -Lz / 2 : z0, z1: z1 == null ? Lz / 2 : z1, grupo: grupo || "solo", cor: cor, opacidade: op || 1 }); }
    var meio = Ld / 2 + 30;
    pf([[-meio - 2 * hl - 120, -40], [meio + 2 * hl + 120, -40], [meio + 2 * hl + 120, 0], [-meio - 2 * hl - 120, 0]], "#9c7a55", "solo");
    if (sub > 0) pf([[-meio - 1.5 * hl - 60, yb], [meio + 1.5 * hl + 60, yb], [meio + 1.5 * hl + 40, sub], [-meio - 1.5 * hl - 40, sub]], "#b9a27a", "solo");
    var e1 = gira(-meio, hd * 0.7), e2 = gira(meio, hd * 0.7), c1 = gira(-meio, 0), c2 = gira(meio, 0);
    pf([[-meio - 1.5 * hl, sub], [meio + 1.5 * hl, sub], [c2[0], c2[1]], [e2[0], e2[1]], gira(Ld / 2 + 2, hd * 0.7), gira(Ld / 2 + 2, 0), gira(-Ld / 2 - 2, 0), gira(-Ld / 2 - 2, hd * 0.7), [e1[0], e1[1]], [c1[0], c1[1]]], "#8d8f91", "concreto");
    var n = Math.floor(Lz / v.a);
    for (i = 0; i < n; i++) {
      var z = -Lz / 2 + (Lz - (n - 1) * v.a) / 2 + i * v.a - v.bd / 2;
      pf([gira(-Ld / 2, 0), gira(Ld / 2, 0), gira(Ld / 2, hd), gira(-Ld / 2, hd)], v.dormente === "concreto" ? "#b9bcc0" : "#6b4a2b", "pilar", z, z + v.bd);
    }
    var t = v.trilho, th = t.h / 10, tb = t.b / 10, patim = tb * 2.05;
    [-1, 1].forEach(function (sn) {
      var x = sn * (bit / 2 + tb / 2);
      pf([[-patim / 2, hd], [patim / 2, hd], [patim / 2, hd + 1.5], [0.9, hd + 3], [0.9, hd + th - 4], [tb / 2, hd + th - 3], [tb / 2, hd + th], [-tb / 2, hd + th], [-tb / 2, hd + th - 3], [-0.9, hd + th - 4], [-0.9, hd + 3], [-patim / 2, hd + 1.5]].map(function (p) { return gira(x + p[0], p[1]); }), "#4b3b34", "pilar");
    });
    var topo = gira(0, hd + th + 40);
    rot.push({ x: topo[0], y: topo[1] + 25, z: 0, texto: "superelev. " + br(res.curva.h, 0) + " mm" });
    rot.push({ x: meio + hl + 60, y: sub + hl / 2, z: Lz / 2, texto: "lastro " + br(hl, 0) + " cm" });
    return { solidos: S, barras: [], cargas: [], rotulos: rot, alturaPeca: yl + hd + th };
  }

  /* ---------- seção transversal ---------- */
  function svgSecao(res) {
    var v = res.via, W = 640, alt = 300, bit = res.bitola * 100, Ld = v.Ld, hl = v.h, hd = v.hd, sub = res.sublastro, meio = Ld / 2 + 30, larg = 2 * (meio + 1.5 * hl + 80);
    var k = (W - 30) / larg, o = [], X = function (x) { return W / 2 + x * k; }, Y = function (y) { return alt - 60 - y * k; }, ang = Math.atan(res.curva.h / 1000 / res.curva.B);
    function g(x, y) { return [x * Math.cos(ang) - y * Math.sin(ang), x * Math.sin(ang) + y * Math.cos(ang) + sub + hl + Ld / 2 * Math.sin(ang)]; }
    function pl(p) { return p.map(function (q) { return X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); }).join(" "); }
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    o.push('<line x1="10" x2="' + (W - 10) + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="#5a4632" stroke-width="2"/>');
    if (sub > 0) o.push('<polygon points="' + pl([[-meio - 1.5 * hl - 60, 0], [meio + 1.5 * hl + 60, 0], [meio + 1.5 * hl + 40, sub], [-meio - 1.5 * hl - 40, sub]]) + '" fill="#d8c8a4" stroke="#8a7a52"/>');
    o.push('<polygon points="' + pl([[-meio - 1.5 * hl, sub], [meio + 1.5 * hl, sub], g(meio, 0), g(-meio, 0)]) + '" fill="#c4c6c8" stroke="#6d7074"/>');
    o.push('<polygon points="' + pl([g(-Ld / 2, 0), g(Ld / 2, 0), g(Ld / 2, hd), g(-Ld / 2, hd)]) + '" fill="' + (v.dormente === "concreto" ? "#b9bcc0" : "#a9793f") + '" stroke="#3d2a17"/>');
    var th = v.trilho.h / 10, tb = v.trilho.b / 10;
    [-1, 1].forEach(function (sn) { var x = sn * (bit / 2 + tb / 2); o.push('<polygon points="' + pl([g(x - tb, hd), g(x + tb, hd), g(x + 1, hd + 3), g(x + 1, hd + th - 4), g(x + tb / 2, hd + th - 3), g(x + tb / 2, hd + th), g(x - tb / 2, hd + th), g(x - tb / 2, hd + th - 3), g(x - 1, hd + th - 4), g(x - 1, hd + 3)]) + '" fill="#4b3b34"/>'); });
    o.push('<text x="' + W / 2 + '" y="18" text-anchor="middle">bitola ' + br(res.bitola, 3) + " m · superelevação " + br(res.curva.h, 0) + " mm · " + v.nomeTrilho + "</text>");
    o.push('<text x="20" y="' + (alt - 26) + '">lastro ' + br(hl, 0) + " cm" + (v.hReq != null ? " (necessário " + br(v.hReq, 0) + " cm)" : "") + " · sublastro " + br(sub, 0) + " cm</text>");
    o.push('<text x="20" y="' + (alt - 9) + '">dormente ' + br(Ld, 0) + " × " + br(v.bd, 0) + " × " + br(hd, 0) + " cm a cada " + br(v.a, 0) + " cm · tensão no trilho " + br(v.z.sigma, 0) + " kgf/cm²</text></svg>");
    return o.join("");
  }
  function figuras(res) { return [{ titulo: "Seção transversal da via na curva", svg: svgSecao(res) }]; }

  var Ferrovia = { VERSAO: 1, TRILHOS: TRILHOS, BITOLAS: BITOLAS, calcular: calcular, davis: davis, zimmermann: zimmermann, talbot: talbot, cena: cena, figuras: figuras };
  global.Ferrovia = Ferrovia;
  if (typeof module !== "undefined" && module.exports) module.exports = Ferrovia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
