/* =====================================================================
 * aterromole.js — ATERRO SOBRE SOLO MOLE (NativBIM Terraplenagem). Motor PURO (ES5, Node-testável).
 *   AterroMole.calcular(e) → resultado NativCalc + { S, curva, U, estab, etapas, ... }
 *
 * MÉTODO:
 *  - acréscimo de tensão no eixo do aterro trapezoidal: Osterberg (1957), meio espaço elástico;
 *  - adensamento primário por fatias: Cr até a pré-adensamento, Cc depois; adensamento secundário opcional (Cα);
 *  - grau de adensamento vertical: série de Terzaghi; radial com drenos: Barron/Hansbo, com amolgamento opcional;
 *    os dois juntos por Carrillo (1942): 1 − U = (1 − Uv)(1 − Uh);
 *  - carregamento em rampa: o tempo conta do MEIO da construção do aterro;
 *  - estabilidade: busca do círculo crítico (Bishop, js/infcontestab.js) com a argila em tensões totais (φ = 0,
 *    Su corrigido por Bjerrum), e a altura crítica (π + 2)·Su/γ como conferência;
 *  - construção por etapas (se informado o ganho m): ΔSu = m · U · Δσ.
 *
 * Critérios do DNIT 381/2022-PRO (aterros sobre solos moles): FS mínimo 1,2 na construção, 1,3 no final de
 * construção e 1,5 no longo prazo; sobrecarga 10 kPa na construção e 20 kPa na operação.
 * ⚠ Parâmetros da argila (Cc, Cr, e0, σ'p, cv, ch, Su, μ) vêm de ensaio: nada é estimado aqui.
 * ===================================================================== */
(function (global) {
  "use strict";

  var GW = 10, NC_PHI0 = Math.PI + 2;
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }

  /* Osterberg: fator de influência de MEIO aterro (crista b, projeção do talude a) no eixo, na profundidade z */
  function osterberg(b, a, z) {
    if (!(z > 0)) return 0.5;
    var a2 = Math.atan(b / z), a1 = Math.atan((a + b) / z) - a2;
    if (!(a > 1e-9)) { return (a2 + Math.sin(a2) * Math.cos(a2)) / Math.PI; }   /* faixa uniforme (talude vertical) */
    return (((a + b) / a) * (a1 + a2) - (b / a) * a2) / Math.PI;
  }
  function sigmaAterro(q, b, a, z) { return 2 * q * osterberg(b, a, z); }

  /* Terzaghi: grau médio de adensamento vertical */
  function Uv(Tv) {
    if (!(Tv > 0)) return 0;
    if (Tv < 0.05) return Math.sqrt(4 * Tv / Math.PI);
    var s = 0, m;
    for (m = 0; m < 60; m++) { var M = Math.PI / 2 * (2 * m + 1), t = 2 / (M * M) * Math.exp(-M * M * Tv); s += t; if (t < 1e-10) break; }
    return Math.min(1, Math.max(0, 1 - s));
  }
  /* dreno vertical: F(n) de Barron/Hansbo; com amolgamento (s = ds/dw, kr = kh/ks) usa a forma de Hansbo */
  function Fn(n, s, kr) {
    if (s > 1 && kr > 1) return Math.log(n / s) + kr * Math.log(s) - 0.75;
    return n * n / (n * n - 1) * Math.log(n) - (3 * n * n - 1) / (4 * n * n);
  }
  function Uh(t, ch, de, F) { return t > 0 ? 1 - Math.exp(-8 * ch * t / (de * de) / F) : 0; }
  function Utotal(t, p) {
    var uv = Uv(p.cv * t / (p.Hd * p.Hd));
    if (!p.dreno) return uv;
    return 1 - (1 - uv) * (1 - Uh(t, p.ch, p.de, p.F));
  }
  function tempoPara(U, p) {
    var a = 0, b = 1, i;
    while (Utotal(b, p) < U && b < 1e5) b *= 2;
    for (i = 0; i < 80; i++) { var m = (a + b) / 2; if (Utotal(m, p) < U) a = m; else b = m; }
    return b;
  }

  /* recalque primário por fatias de no máximo 0,5 m */
  function primario(p, q) {
    var n = Math.max(2, Math.ceil(p.Hs / 0.5)), dz = p.Hs / n, S = 0, fat = [], i;
    for (i = 0; i < n; i++) {
      var z = (i + 0.5) * dz, s0 = p.gsat * z - GW * Math.max(0, z - p.na), dS = sigmaAterro(q, p.b, p.a, z);
      var sp = p.sp != null ? Math.max(s0, p.sp) : (p.ocr != null ? Math.max(1, p.ocr) * s0 : s0), sf = s0 + dS, e;
      if (sf <= sp) e = p.Cr * Math.log(sf / s0) / Math.LN10;
      else e = (sp > s0 ? p.Cr * Math.log(sp / s0) / Math.LN10 : 0) + p.Cc * Math.log(sf / sp) / Math.LN10;
      var dh = e * dz / (1 + p.e0);
      S += dh; fat.push({ z: z, s0: s0, ds: dS, sp: sp, dh: dh });
    }
    return { S: S, fatias: fat };
  }

  function suEm(p, z) { return p.su0 + p.suk * z; }

  /* círculo crítico: aterro (metade) sobre a argila dividida em faixas, cada uma com o Su corrigido do meio */
  function estabilidade(p, H, q, qsob, ganho) {
    var E = ES(); if (!E) return null;
    var B = p.bc / 2, A = p.m * H, ext = Math.max(2.5 * (A + p.Hs), 3 * H);
    var perfil = [0, H, B, H, B + A, 0, B + A + ext, 0];
    var cam = [{ nome: "aterro", topo: null, gamma: p.ga, gsat: p.ga, c: p.ca, phi: p.fa }];
    var nf = Math.max(2, Math.min(8, Math.ceil(p.Hs / 1.5))), dz = p.Hs / nf, i;
    for (i = 0; i < nf; i++) cam.push({ nome: "argila " + (i + 1), topo: -i * dz, gamma: p.gsat, gsat: p.gsat, c: p.mu * suEm(p, (i + 0.5) * dz) + (ganho || 0), phi: 0 });
    var M = E.modelo({ perfil: perfil, camadas: cam, fundo: -p.Hs, trinca: "auto", sobrecarga: qsob > 0 ? [{ q: qsob, x0: 0, x1: B }] : [] });
    var r = E.buscar(M, "bishop", { malha: { x0: B * 0.5, x1: B + A + Math.max(H, p.Hs), nx: 16, ny: 12, y0: H + 0.2 * H + 0.3, y1: H + 2.5 * (H + p.Hs) }, nRaios: 16 });
    if (r && r.ok) r.perfil = perfil;
    return r;
  }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC()) return falha("módulos de cálculo não carregados");
    var H = num(e.H, NaN), bc = num(e.crista, NaN), m = num(e.talude, NaN), ga = num(e.gamaAterro, NaN), ca = num(e.cAterro, 0), fa = num(e.phiAterro, NaN);
    var Hs = num(e.Hs, NaN), na = num(e.na, NaN), gsat = num(e.gsat, NaN), e0 = num(e.e0, NaN), Cc = num(e.Cc, NaN), Cr = num(e.Cr, NaN), sp = num(e.sp, null), ocr = num(e.ocr, null);
    var cv = num(e.cv, NaN), ch = num(e.ch, null), dupla = !!e.duplaDrenagem, su0 = num(e.su, NaN), suk = num(e.suk, 0), mu = num(e.mu, NaN);
    var q = num(e.q, 20), qc = num(e.qc, 10), tc = num(e.tc, NaN) / 12, tpav = num(e.tpav, NaN) / 12, anos = num(e.anos, 10), adm = num(e.adm, null), Ca = num(e.Ca, null);
    if (!(H > 0 && H <= 40)) return falha("Informe a altura do aterro (m).");
    if (!(bc > 0)) return falha("Informe a largura da plataforma no topo (m).");
    if (!(m >= 0)) return falha("Informe o talude do aterro (metros na horizontal para 1 na vertical).");
    if (!(ga > 10 && ga < 30)) return falha("Informe o peso específico do aterro (kN/m³).");
    if (!(fa >= 0 && fa < 60)) return falha("Informe o ângulo de atrito do aterro (°).");
    if (!(Hs > 0 && Hs <= 60)) return falha("Informe a espessura da camada mole (m).");
    if (!(na >= 0)) return falha("Informe a profundidade do nível d'água (m).");
    if (!(gsat > 10 && gsat < 25)) return falha("Informe o peso específico saturado da argila (kN/m³).");
    if (!(e0 > 0)) return falha("Informe o índice de vazios inicial e0.");
    if (!(Cc > 0 && Cr > 0 && Cr <= Cc)) return falha("Informe Cc e Cr do ensaio de adensamento (Cr menor ou igual a Cc).");
    if (!(cv > 0)) return falha("Informe o coeficiente de adensamento vertical cv (m²/ano).");
    if (!(su0 > 0)) return falha("Informe a resistência não drenada Su no topo da argila (kPa).");
    if (!(mu > 0 && mu <= 1.3)) return falha("Informe o fator de correção de Bjerrum μ para o Su (o DNIT 381/2022 manda aplicar ao Su da palheta; use 1 se o Su já for corrigido).");
    if (!(tc >= 0)) return falha("Informe o tempo de construção do aterro (meses).");
    if (!(tpav >= tc)) return falha("A pavimentação não pode ser antes do fim do aterro.");
    var dreno = !!e.dreno, de = null, F = null, dw = null, s = null, n = null;
    if (dreno) {
      s = num(e.esp, NaN);
      var larg = num(e.drenoL, NaN), esp = num(e.drenoE, NaN), diam = num(e.drenoD, null);
      dw = diam > 0 ? diam / 1000 : (larg > 0 && esp > 0 ? 2 * (larg + esp) / 1000 / Math.PI : null);
      if (!(s > 0)) return falha("Informe o espaçamento dos drenos (m).");
      if (!(dw > 0)) return falha("Informe o diâmetro do dreno de areia, ou a largura e a espessura do geodreno (mm).");
      if (!(ch > 0)) return falha("Com drenos, informe o coeficiente de adensamento horizontal ch (m²/ano).");
      de = (e.malha === "quadrada" ? 1.13 : 1.05) * s; n = de / dw;
      if (!(n > 3)) return falha("Os drenos estão tão próximos que a fórmula não vale: aumente o espaçamento.");
      F = Fn(n, num(e.ds, null), num(e.kr, null));
    }
    var p = { b: bc / 2, a: m * H, bc: bc, m: m, ga: ga, ca: ca, fa: fa, Hs: Hs, na: na, gsat: gsat, e0: e0, Cc: Cc, Cr: Cr, sp: sp, ocr: ocr,
      cv: cv, ch: ch, Hd: dupla ? Hs / 2 : Hs, dreno: dreno, de: de, F: F, su0: su0, suk: suk, mu: mu };
    var qa = ga * H, pr = primario(p, qa), Sinf = pr.S;
    var tm = tc / 2, U = function (t) { return Utotal(Math.max(0, t - Math.min(tm, t / 2)), p); };
    var tsec = tm + tempoPara(0.95, p);
    var sec = function (t) { return Ca > 0 && t > tsec ? Ca / (1 + e0) * Hs * Math.log(t / tsec) / Math.LN10 : 0; };
    /* durante o aterro só parte da carga existe (rampa, regra de Terzaghi: metade do tempo × fração da carga) */
    var St = function (t) { return Sinf * U(t) * (tc > 0 ? Math.min(1, t / tc) : 1) + sec(t); };
    var tFim = tpav + anos, residual = St(tFim) - St(tpav);
    var t90 = tm + tempoPara(0.9, p);

    var qEst = qa, est = estabilidade(p, H, q, qc, 0);
    var zRef = Math.min(Hs, Math.max(0.5, Hs / 3)), suRef = mu * suEm(p, Math.min(Hs / 2, zRef));
    var Hcrit = NC_PHI0 * mu * su0 / ga, FScap = NC_PHI0 * suRef / (qa + qc);
    var estFim = est && est.ok ? est : null;

    /* etapas: altura segura com o Su do momento, adensa até U alvo, ganha resistência, sobe de novo */
    var etapas = [], gm = num(e.ganho, null), Ualvo = num(e.Ualvo, 80) / 100, FSe = num(e.fsConstr, 1.3);
    var s0Ref = gsat * zRef - GW * Math.max(0, zRef - na), spRef = sp != null ? Math.max(s0Ref, sp) : (ocr != null ? Math.max(1, ocr) * s0Ref : s0Ref);
    if (gm > 0 && Ualvo > 0 && Ualvo < 1) {
      var hAc = 0, ganho = 0, k;
      for (k = 1; k <= 8 && hAc < H - 1e-6; k++) {
        var hMax = NC_PHI0 * (mu * su0 + ganho) / (FSe * ga) - qc / ga;
        var hNova = Math.min(H, Math.floor(hMax * 20 + 1e-9) / 20);
        if (!(hNova > hAc + 0.05)) break;
        hAc = hNova;
        var espera = hAc < H - 1e-6 ? tempoPara(Ualvo, p) * 12 : 0;
        etapas.push({ n: k, H: hAc, su: mu * su0 + ganho, meses: espera });
        /* ⚠ a argila só ganha resistência quando a tensão efetiva passa da de pré-adensamento: até lá ela já "conhecia" a carga. Contar o ganho desde o primeiro centímetro
           liberava etapas mais altas que o seguro em argila pré-adensada (27/12/2026) */
        ganho = gm * Math.max(0, s0Ref + Ualvo * sigmaAterro(ga * hAc, p.b, m * hAc, zRef) - spRef);
      }
      if (hAc < H - 1e-6) { etapas.falta = H - hAc; etapas.semGanho = etapas.length > 0 && !(ganho > 0); }
    }

    var B = NC().novo("aterromole");
    B.premissa("Aterro", "H = " + br(H) + " m, topo " + br(bc) + " m, talude 1:" + br(m, 1) + ", γ = " + br(ga, 1) + " kN/m³, φ' = " + br(fa, 0) + "°", "projetista");
    B.premissa("Camada mole", br(Hs) + " m, γsat = " + br(gsat, 1) + " kN/m³, nível d'água a " + br(na) + " m; e0 = " + br(e0) + ", Cc = " + br(Cc, 3) + ", Cr = " + br(Cr, 3) + (sp != null ? ", σ'p = " + br(sp, 0) + " kPa" : (ocr != null ? ", OCR = " + br(ocr) : ", normalmente adensada")), "ensaios");
    B.premissa("Resistência não drenada", "Su = " + br(su0, 1) + " kPa no topo" + (suk ? " + " + br(suk, 2) + " kPa/m" : "") + ", μ = " + br(mu), "palheta / piezocone");
    B.premissa("Adensamento", "cv = " + br(cv) + " m²/ano, drenagem " + (dupla ? "pelas duas faces" : "só pelo topo") + (dreno ? "; drenos a cada " + br(s) + " m em malha " + (e.malha === "quadrada" ? "quadrada" : "triangular") + " (de = " + br(de) + " m, n = " + br(n, 1) + ", F = " + br(F) + "), ch = " + br(ch) + " m²/ano" : "; sem drenos"), "ensaios / projetista");
    B.premissa("Prazos", "aterro em " + br(tc * 12, 0) + " meses, pavimento aos " + br(tpav * 12, 0) + " meses, horizonte " + br(anos, 0) + " anos", "projetista");
    B.premissa("Sobrecarga", br(qc, 0) + " kPa na construção e " + br(q, 0) + " kPa na operação", "DNIT 381/2022-PRO, item 4.3.4");

    if (adm > 0) B.ver("Recalque depois de pavimentar (" + br(anos, 0) + " anos) ≤ admissível", residual * 100, adm, "cm", { norma: "DNIT 381/2022-PRO", item: "4.4.2" });
    else B.pendencia("Informe o recalque admissível depois de pavimentar. DNIT 381/2022, Classe I, longitudinal: 2 cm em 10 anos e 5 cm em 25 anos.");
    if (estFim) {
      B.ver("Ruptura no final de construção (círculo crítico, Bishop): FS ≥ 1,3", 1.3, estFim.FS, "", { norma: "DNIT 381/2022-PRO", item: "4.3.2", obs: "aterro em uma etapa só, sem ganho de resistência" });
      B.premissa("Trinca de tração no aterro", ES().textoTrinca("", estFim), "Rankine");
      (estFim.avisos || []).forEach(function (a) { B.aviso(a); });
    } else B.pendencia("Círculo crítico não encontrado: confira os dados da argila e do aterro.");
    B.ver("Capacidade de carga da argila, (π+2)·Su/(γH + q): FS ≥ 1,3", 1.3, FScap, "", { soAviso: true, obs: "conferência simplificada com o Su a " + br(Math.min(Hs / 2, zRef), 1) + " m" });
    B.pendencia("Longo prazo (tensões efetivas, FS ≥ 1,5), ruptura de extremidade e deslocamentos laterais não calculados.");
    if (etapas.semGanho) B.aviso("Etapas: a primeira altura não passa da tensão de pré-adensamento (σ'p), então a argila não ganha resistência ao esperar e não há segunda etapa.");
    if (!(Ca > 0)) B.pendencia("Recalque secundário não calculado: informe Cα do ensaio.");
    if (dreno && !(num(e.ds, null) > 1 && num(e.kr, null) > 1)) B.pendencia("Drenos sem amolgamento (ds/dw e kh/ks): o adensamento real tende a ser mais lento.");
    if (!(sp != null || ocr != null)) B.aviso("Sem σ'p nem OCR: a argila foi tratada como normalmente adensada (recalque maior).");
    B.aviso("O recalque é no eixo, com a carga do aterro na altura final; o volume extra para compensar o recalque não entra no cálculo da tensão.");

    var res = B.fechar();
    res.nome = "Aterro sobre solo mole";
    res.H = H; res.bc = bc; res.m = m; res.Hs = Hs; res.na = na; res.S = Sinf; res.fatias = pr.fatias; res.qa = qa; res.residual = residual; res.tpav = tpav; res.anos = anos; res.tc = tc; res.t90 = t90;
    res.Upav = U(tpav); res.estab = estFim; res.Hcrit = Hcrit; res.FScap = FScap; res.etapas = etapas; res.dreno = dreno; res.esp = s; res.de = de; res.dw = dw; res.F = F; res.malha = e.malha === "quadrada" ? "quadrada" : "triangular";
    res.comprimento = num(e.comprimento, null); res.params = p;
    res.volAterro = (bc + m * H) * H; res.volRecalque = Sinf * (bc + m * H);
    res.drenoM = dreno ? (bc + 2 * m * H) / (de * de * Math.PI / 4) * (Hs + 0.5) : 0;   /* metros de dreno por metro de aterro */
    res.curva = [];
    var tmax = Math.max(tFim, t90 * 1.2), i;
    for (i = 0; i <= 60; i++) { var t = tmax * i / 60; res.curva.push([t, St(t), dreno ? Sinf * Uv(cv * Math.max(0, t - Math.min(tm, t / 2)) / (p.Hd * p.Hd)) * (tc > 0 ? Math.min(1, t / tc) : 1) + sec(t) : null]); }
    return res;
  }

  /* ---------- 3D (cm) ---------- */
  function cena(res) {
    var H = res.H * 100, B = res.bc * 50, A = res.m * res.H * 100, Hs = res.Hs * 100, S = [], rot = [], ext = Math.max(400, 0.8 * (A + B)), Z = Math.max(300, B * 0.7), Xm = B + A + ext;
    var rec = res.S * 100;
    function pf(pts, cor, op, grupo, z0, z1) { S.push({ tipo: "perfil", pontos: pts, z0: z0 == null ? -Z : z0, z1: z1 == null ? Z : z1, grupo: grupo || "solo", cor: cor, opacidade: op }); }
    pf([[-Xm, -Hs], [Xm, -Hs], [Xm, 0], [-Xm, 0]], "#6f7f6a", res.dreno ? 0.45 : 0.85);
    pf([[-Xm, -Hs - 100], [Xm, -Hs - 100], [Xm, -Hs], [-Xm, -Hs]], "#8d8983", 1);
    /* base recalcada: o aterro afunda na argila (sem exagero) */
    var base = [], i, N = 24;
    for (i = 0; i <= N; i++) { var x = -(B + A) + 2 * (B + A) * i / N, f = Math.abs(x) <= B ? 1 : Math.max(0, 1 - (Math.abs(x) - B) / Math.max(1, A)); base.push([x, -rec * Math.pow(f, 0.8)]); }
    var camadas = Math.max(2, Math.min(8, Math.round(res.H / 0.5)));
    for (i = 0; i < camadas; i++) {
      var y0 = H * i / camadas, y1 = H * (i + 1) / camadas, w0 = B + A * (1 - y0 / H), w1 = B + A * (1 - y1 / H);
      var pts = i === 0 ? base.concat([[w1, y1], [-w1, y1]]) : [[-w0, y0], [w0, y0], [w1, y1], [-w1, y1]];
      pf(pts, i % 2 ? "#b88f5e" : "#c9a272", 1, "concreto");
    }
    if (res.na < res.Hs) pf([[-Xm, -res.na * 100 - 6], [-(B + A), -res.na * 100 - 6], [-(B + A), -res.na * 100], [-Xm, -res.na * 100]], "#2e7dd1", 0.8, "pressao");
    if (res.na < res.Hs) pf([[B + A, -res.na * 100 - 6], [Xm, -res.na * 100 - 6], [Xm, -res.na * 100], [B + A, -res.na * 100]], "#2e7dd1", 0.8, "pressao");
    if (res.dreno) {
      var sx = res.esp * 100, nx = Math.min(30, Math.floor(2 * (B + A) / sx) + 1), nz = Math.min(8, Math.floor(2 * Z / sx) + 1), j;
      for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) {
        var cx = -(nx - 1) * sx / 2 + i * sx + (res.malha === "triangular" && j % 2 ? sx / 2 : 0);
        S.push({ tipo: "cilindro", cx: cx, cz: -(nz - 1) * sx / 2 + j * sx, r: Math.max(3, res.dw * 50), y0: -Hs, y1: 25, grupo: "pilar", cor: "#f2e9c9", opacidade: 1 });
      }
    }
    var est = res.estab;
    if (est) {
      var pa = ES().superficie(est, 30).map(function (q) { return [q[0] * 100, q[1] * 100]; });
      var faixa = pa.concat(pa.slice().reverse().map(function (q) { return [q[0], q[1] + 12]; }));
      pf(faixa, "#d93025", 0.95, "pressao", Z + 2, Z + 10);
      rot.push({ x: B + A, y: H + 130, z: Z, texto: "FS " + br(est.FS) });
    }
    rot.push({ x: 0, y: H + 80, z: 0, texto: "recalque " + br(res.S * 100, 0) + " cm" });   /* ⚠ o rótulo do 3D corta texto longo (~19 letras) */
    rot.push({ x: -Xm * 0.75, y: -Hs / 2, z: Z, texto: "argila " + br(res.Hs) + " m" });
    return { solidos: S, barras: [], cargas: [], rotulos: rot, alturaPeca: H };
  }

  /* ---------- figuras ---------- */
  function svgTempo(res) {
    var W = 640, alt = 300, x0 = 60, y0 = 24, w = W - x0 - 20, h = alt - y0 - 50, tmax = res.curva[res.curva.length - 1][0], smax = Math.max(res.curva[res.curva.length - 1][1], res.S) * 1.05 || 1, o = [];
    var X = function (t) { return x0 + w * t / tmax; }, Y = function (s) { return y0 + h * s / smax; };
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    var i; for (i = 0; i <= 4; i++) { var s = smax * i / 4; o.push('<line x1="' + x0 + '" x2="' + (W - 20) + '" y1="' + Y(s) + '" y2="' + Y(s) + '" stroke="#dde2e8"/><text x="' + (x0 - 6) + '" y="' + (Y(s) + 4) + '" text-anchor="end">' + br(s * 100, 0) + " cm</text>"); }
    for (i = 0; i <= 5; i++) { var t = tmax * i / 5; o.push('<text x="' + X(t) + '" y="' + (y0 + h + 16) + '" text-anchor="middle">' + br(t, tmax < 5 ? 1 : 0) + " anos</text>"); }
    o.push('<line x1="' + X(res.tpav) + '" x2="' + X(res.tpav) + '" y1="' + y0 + '" y2="' + (y0 + h) + '" stroke="#e07b2a" stroke-dasharray="5 4"/><text x="' + (X(res.tpav) + 4) + '" y="' + (y0 + 12) + '" fill="#a35a12">pavimento</text>');
    if (res.dreno) o.push('<polyline fill="none" stroke="#8a8f98" stroke-width="2" stroke-dasharray="6 4" points="' + res.curva.map(function (p) { return X(p[0]).toFixed(1) + "," + Y(p[2]).toFixed(1); }).join(" ") + '"/>');
    o.push('<polyline fill="none" stroke="#1b4f8a" stroke-width="2.5" points="' + res.curva.map(function (p) { return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ") + '"/>');
    o.push('<text x="' + x0 + '" y="' + (alt - 8) + '">recalque final ' + br(res.S * 100, 1) + " cm · 90 % em " + br(res.t90, 1) + " anos" + (res.dreno ? " · tracejado cinza: sem os drenos" : "") + "</text></svg>");
    return o.join("");
  }
  function svgSecao(res) {
    var W = 640, alt = 330, B = res.bc / 2, A = res.m * res.H, ext = Math.max(A + B, res.Hs), tot = 2 * (B + A) + ext * 1.2, kx = (W - 30) / tot, hTot = res.H + res.Hs, ky = Math.min(kx * 2, (alt - 70) / hTot);
    var cx = 15 + (B + A + ext * 0.3) * kx, X = function (x) { return cx + x * kx; }, Y = function (y) { return 30 + (res.H - y) * ky; }, o = [];
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    o.push('<rect x="15" y="' + Y(0) + '" width="' + (W - 30) + '" height="' + (res.Hs * ky) + '" fill="#cfd8c6"/>');
    o.push('<polygon points="' + [X(-B - A) + "," + Y(0), X(-B) + "," + Y(res.H), X(B) + "," + Y(res.H), X(B + A) + "," + Y(0)].join(" ") + '" fill="#d9b98c" stroke="#6b4f2f"/>');
    if (res.na < res.Hs) o.push('<line x1="15" x2="' + (W - 15) + '" y1="' + Y(-res.na) + '" y2="' + Y(-res.na) + '" stroke="#2e7dd1" stroke-dasharray="6 4"/>');
    if (res.dreno) { var n = Math.min(60, Math.floor(2 * (B + A) / res.esp) + 1), i; for (i = 0; i < n; i++) { var x = X(-(n - 1) * res.esp / 2 + i * res.esp); o.push('<line x1="' + x + '" x2="' + x + '" y1="' + Y(0.2) + '" y2="' + Y(-res.Hs) + '" stroke="#9a8a4a" stroke-width="1.5"/>'); } }
    var est = res.estab;
    if (est) {
      var pts = ES().superficie(est, 40).map(function (q) { return X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); });
      o.push('<polyline points="' + pts.join(" ") + '" fill="none" stroke="#d93025" stroke-width="2.5"/>');
      o.push('<text x="' + (W - 20) + '" y="18" text-anchor="end" fill="#a3201a">círculo crítico: FS = ' + br(est.FS) + "</text>");
    }
    o.push('<text x="20" y="18">aterro ' + br(res.H) + " m sobre " + br(res.Hs) + " m de argila mole</text>");
    o.push('<text x="20" y="' + (alt - 8) + '">escala vertical diferente da horizontal</text></svg>');
    return o.join("");
  }
  function figuras(res) { return [{ titulo: "Seção com o círculo crítico", svg: svgSecao(res) }, { titulo: "Recalque no eixo ao longo do tempo", svg: svgTempo(res) }]; }

  var AterroMole = { VERSAO: 1, calcular: calcular, osterberg: osterberg, sigmaAterro: sigmaAterro, Uv: Uv, Uh: Uh, Fn: Fn, Utotal: Utotal, tempoPara: tempoPara, primario: primario, cena: cena, figuras: figuras };
  global.AterroMole = AterroMole;
  if (typeof module !== "undefined" && module.exports) module.exports = AterroMole;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
