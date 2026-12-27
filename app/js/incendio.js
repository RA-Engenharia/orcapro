/* =====================================================================
 * incendio.js — PERFIL DE AÇO I/H EM SITUAÇÃO DE INCÊNDIO (método simplificado da NBR 14323:2013), 27/12/2026.
 * Motor PURO (ES5, sem DOM). AcoIncendio.calcular(e) → resultado no contrato do js/nativcalc.js (+ .dados).
 *
 * O QUE CALCULA: temperatura do aço sob o incêndio-padrão ISO 834 (sem proteção ou com revestimento contra fogo),
 *   resistências à tração, compressão, flexão (local e lateral com torção), cortante e a combinação N + M na
 *   temperatura do tempo exigido (TRRF), a temperatura crítica, o tempo que a peça aguenta e a espessura mínima do
 *   revestimento informado.
 *
 * ⚠ DE ONDE SAÍRAM AS FÓRMULAS: o texto da NBR 14323:2013 NÃO foi conferido. Fatores ky,θ e kE,θ iguais na
 *   NBR 14323:2003 (texto completo) e na EN 1993-1-2 (Tabela 5.2); demais fórmulas da edição 2013 como reproduzidas
 *   em monografia da UFMG (repositorio.ufmg.br, "Dimensionamento de um edifício comercial de aço em situação de
 *   incêndio") e dissertação da UFMG; os dois exemplos da monografia estão em tools/test-incendio.js.
 * ⚠ ESCOLHAS A FAVOR DA SEGURANÇA, marcadas no memorial: κ (1,15/1,40 com laje) só na flambagem LOCAL, nunca na
 *   lateral; MRd,fi ≤ Mpl; seção esbelta não é calculada (vira pendência, nunca um número).
 * Unidades: m, kN, kN·m na entrada; mm, N e MPa no cálculo; temperatura em °C.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var E = 200000, G = 77000, RHO = 7850;
  /* θ (°C), ky,θ, kE,θ — NBR 14323:2003 Tabela 1 = EN 1993-1-2 */
  var TAB = [[20, 1, 1], [100, 1, 1], [200, 1, 0.9], [300, 1, 0.8], [400, 1, 0.7], [500, 0.78, 0.6], [600, 0.47, 0.31], [700, 0.23, 0.13],
             [800, 0.11, 0.09], [900, 0.06, 0.0675], [1000, 0.04, 0.045], [1100, 0.02, 0.0225], [1200, 0, 0]];
  function fator(th, col) {
    if (th <= 20) return 1; if (th >= 1200) return 0;
    for (var i = 1; i < TAB.length; i++) if (th <= TAB[i][0]) { var a = TAB[i - 1], b = TAB[i]; return a[col] + (b[col] - a[col]) * (th - a[0]) / (b[0] - a[0]); }
    return 0;
  }
  function ky(th) { return fator(th, 1); }
  function kE(th) { return fator(th, 2); }

  function gas(tMin) { return 20 + 345 * Math.log(8 * tMin + 1) / Math.LN10; }
  function calorAco(th) {
    if (th < 600) return 425 + 0.773 * th - 1.69e-3 * th * th + 2.22e-6 * th * th * th;
    if (th < 735) return 666 + 13002 / (738 - th);
    if (th < 900) return 545 + 17820 / (th - 731);
    return 650;
  }

  /* temperatura do aço, passo a passo. p = { uA (m⁻¹), ksh, prot: null ou { um (m⁻¹), lambda, rho, c, t (m) } }.
     Devolve θ no tempo tMin; com ate = temperatura, devolve o primeiro instante (min) em que θ chega lá (ou null) */
  function aquecer(p, tMin, ate) {
    var dt = p.prot ? 15 : 5, th = 20, t = 0, gAnt = 20, fim = (ate != null ? 360 : tMin) * 60;
    while (t < fim - 1e-9) {
      var passo = Math.min(dt, fim - t), tn = t + passo, g = gas(tn / 60), d;
      if (!p.prot) {
        var fluxo = 25 * (g - th) + 0.7 * 5.67e-8 * (Math.pow(g + 273, 4) - Math.pow(th + 273, 4));
        d = p.ksh * p.uA / (calorAco(th) * RHO) * fluxo * passo;
      } else {
        var r = p.prot, ca = calorAco(th), xi = r.c * r.rho * r.t * r.um / (ca * RHO);
        d = r.lambda * r.um / (r.t * ca * RHO) * (g - th) * passo / (1 + xi / 4) - (g - gAnt) / (4 / xi + 1);
        if (d < 0 && g > gAnt) d = 0;
      }
      th += d; gAnt = g; t = tn;
      if (ate != null && th >= ate) return t / 60;
    }
    return ate != null ? null : th;
  }

  function chiFi(l0fi, fy) {
    var a = 0.022 * Math.sqrt(E / fy), phi = 0.5 * (1 + a * l0fi + l0fi * l0fi);
    return 1 / (phi + Math.sqrt(Math.max(0, phi * phi - l0fi * l0fi)));
  }

  /* limites de flambagem local em incêndio = 0,85 × os de temperatura ambiente (NBR 8800) */
  function classificar(sec, fy) {
    var r = Math.sqrt(E / fy), sold = !!sec.soldado, hw = sold ? sec.hw : sec.h, fl = sec.bf / (2 * sec.tf), al = hw / sec.tw;
    var kc = Math.min(0.76, Math.max(0.35, 4 / Math.sqrt(sec.hw / sec.tw)));
    var flp = 0.85 * 0.38 * r, flr = 0.85 * (sold ? 0.95 * Math.sqrt(kc * E / (0.7 * fy)) : 0.83 * Math.sqrt(E / (0.7 * fy)));
    var alp = 0.85 * 3.76 * r, alr = 0.85 * 5.70 * r;
    var flc = 0.85 * (sold ? 0.64 * Math.sqrt(kc * E / fy) : 0.56 * r), alc = 0.85 * 1.49 * r;
    var alv = 0.85 * 1.10 * Math.sqrt(5 * E / fy), altV = (sold ? sec.hw : sec.h) / sec.tw;
    return { mesa: fl, alma: al, flp: flp, flr: flr, alp: alp, alr: alr, flexao: (fl > flr || al > alr) ? "esbelta" : ((fl > flp || al > alp) ? "semi" : "compacta"),
             compOk: fl <= flc && al <= alc, flc: flc, alc: alc, cortOk: altV <= alv, alv: alv };
  }

  function mcr(sec, Lb, Cb) {
    return Cb * Math.PI * Math.PI * E * sec.Iy / (Lb * Lb) * Math.sqrt(sec.Cw / sec.Iy * (1 + 0.039 * sec.J * Lb * Lb / sec.Cw));
  }

  /* resistências na temperatura th (kN, kN·m). null = não calculado, com o motivo em .falta */
  function resistencias(c, th) {
    var s = c.sec, fy = c.fy, o = c.o, K = ky(th), KE = kE(th), cl = c.cl, falta = [];
    var out = { th: th, ky: K, kE: KE, NtRd: K * s.A * fy / 1000, NcRd: null, MRd: null, VRd: null, falta: falta };
    if (o.Nc > 0) {
      if (!cl.compOk) falta.push("Compressão: mesa ou alma esbelta em incêndio (flambagem local não calculada).");
      else {
        var Nex = Math.PI * Math.PI * E * s.Ix / Math.pow(o.KLx * 1000, 2), Ney = Math.PI * Math.PI * E * s.Iy / Math.pow(o.KLy * 1000, 2);
        var Nez = (Math.PI * Math.PI * E * s.Cw / Math.pow(o.KLz * 1000, 2) + G * s.J) / (s.r0 * s.r0);
        var Ne = Math.min(Nex, Ney, Nez), l0 = Math.sqrt(s.A * fy / Ne), l0fi = l0 / 0.85;
        out.Ne = Ne / 1000; out.l0 = l0; out.l0fi = l0fi; out.chi = chiFi(l0fi, fy);
        out.NcRd = out.chi * K * s.A * fy / 1000;
      }
    }
    if (o.M > 0) {
      if (cl.flexao === "esbelta") falta.push("Flexão: mesa ou alma esbelta em incêndio (não calculada).");
      else {
        var Mpl = s.Zx * fy / 1e6, My = s.Wx * fy / 1e6, kap = c.kappa;
        var local = Math.min(Mpl, kap * K * (cl.flexao === "compacta" ? Mpl : My));
        out.Mlocal = local; out.MRd = local;
        if (o.Lb > 0) {
          var Mc = mcr(s, o.Lb * 1000, o.Cb) / 1e6;
          /* ⚠ o maior entre √(ky/kE) e 1/√0,85: nunca menos esbelta que a forma simplificada da norma */
          var lf = Math.sqrt(Mpl / Mc) * Math.max(KE > 0 ? Math.sqrt(K / KE) : 10, 1 / Math.sqrt(0.85));
          out.Mcr = Mc; out.l0fiFLT = lf; out.chiFLT = chiFi(lf, fy);
          out.MFLT = out.chiFLT * K * Mpl; out.MRd = Math.min(local, out.MFLT);
        }
      }
    }
    if (o.V > 0) {
      if (!cl.cortOk) falta.push("Cortante: alma esbelta em incêndio (não calculada).");
      else out.VRd = K * 0.6 * s.d * s.tw * fy / 1000;
    }
    return out;
  }
  function interacao(n, m) { if (n >= 0.2) return n + 8 / 9 * m; return n / 2 + m; }
  /* razões na temperatura th; pior = maior delas */
  function razoes(c, th) {
    var R = resistencias(c, th), o = c.o, l = [], div = function (a, b) { return b > 0 ? a / b : Infinity; };
    if (o.Nt > 0) l.push({ k: "tracao", nome: "Tração", s: o.Nt, r: R.NtRd, u: "kN" });
    if (R.NcRd != null) l.push({ k: "compressao", nome: "Compressão", s: o.Nc, r: R.NcRd, u: "kN" });
    if (R.MRd != null) l.push({ k: "flexao", nome: "Momento fletor", s: o.M, r: R.MRd, u: "kN·m" });
    if (R.VRd != null) l.push({ k: "cortante", nome: "Força cortante", s: o.V, r: R.VRd, u: "kN" });
    var pior = 0; l.forEach(function (x) { x.z = div(x.s, x.r); pior = Math.max(pior, x.z); });
    var Nz = o.Nt > 0 ? div(o.Nt, R.NtRd) : (o.Nc > 0 && R.NcRd != null ? div(o.Nc, R.NcRd) : null), Mz = R.MRd != null ? div(o.M, R.MRd) : null;
    if (Nz != null && Mz != null && o.M > 0) { var z = interacao(Nz, Mz); l.push({ k: "combinacao", nome: "Força axial + momento", s: z, r: 1, u: "", z: z }); pior = Math.max(pior, z); }
    return { R: R, lista: l, pior: pior };
  }
  function critica(c) {
    if (razoes(c, 20).pior > 1) return 20;
    var a = 20, b = 1199, i;
    if (razoes(c, b).pior <= 1) return b;
    for (i = 0; i < 50; i++) { var m = (a + b) / 2; if (razoes(c, m).pior <= 1) a = m; else b = m; }
    return a;
  }

  /* perímetros expostos (mm): contorno do perfil e caixa; 3 faces = a face de cima da mesa superior encosta na laje */
  function perimetros(s, faces) {
    var contorno = 4 * s.bf + 2 * s.d - 2 * s.tw, caixa = 2 * (s.bf + s.d);
    if (faces === 3) { contorno -= s.bf; caixa -= s.bf; }
    return { contorno: contorno, caixa: caixa };
  }

  function normalizar(e) {
    var tipo = e.tipo || "viga", N = num(e.N, 0);
    var o = { perfil: e.perfil || "", aco: e.aco || "ASTM A572 Gr.50", trrf: num(e.trrf, 30), faces: Math.round(num(e.faces, 4)), laje: e.laje === "sim" || e.laje === true,
      prot: e.prot || "nao", lambda: num(e.lambda, NaN), rho: num(e.rho, NaN), cp: num(e.cp, NaN), esp: num(e.esp, NaN),
      tipo: tipo, Nc: tipo === "pilar" ? Math.max(0, N) : 0, Nt: tipo === "tirante" ? Math.max(0, N) : 0,
      M: tipo === "tirante" ? 0 : Math.abs(num(e.M, 0)), V: tipo === "tirante" ? 0 : Math.abs(num(e.V, 0)),
      KLx: num(e.KLx, 0), KLy: num(e.KLy, 0), KLz: num(e.KLz, 0), Lb: num(e.Lb, 0), Cb: num(e.Cb, 1) };
    if (!(o.KLz > 0)) o.KLz = o.KLy;
    if (o.faces !== 3) o.faces = 4;
    return o;
  }
  function validar(o, sec, aco) {
    if (!sec) return "Escolha um perfil I ou H.";
    if (!aco) return "Escolha o aço.";
    if (!(o.trrf >= 15 && o.trrf <= 240)) return "TRRF entre 15 e 240 minutos.";
    if (o.prot !== "nao" && !(o.lambda > 0 && o.rho > 0 && o.cp > 0 && o.esp > 0)) return "Informe a condutividade, a massa específica, o calor específico e a espessura do revestimento (laudo do fabricante).";
    if (!(o.Nc + o.Nt + o.M + o.V > 0)) return "Informe os esforços na situação de incêndio.";
    if (o.Nc > 0 && !(o.KLx > 0 && o.KLy > 0)) return "Pilar: informe os comprimentos de flambagem nos dois eixos.";
    if (!(o.Lb >= 0 && o.Cb >= 1)) return "Lb não pode ser negativo e Cb não pode ser menor que 1.";
    return null;
  }

  function calcular(e) {
    var N = NC(), o = normalizar(e || {});
    var P = dep("PerfisAco", "./perfisaco.js"), S = dep("AcoSecao", "./acosecao.js"), M = dep("AcoMateriais", "./acomateriais.js");
    if (!P || !S || !M) return N.invalido("aco-incendio", "Falta o catálogo de perfis.");
    var cat = o.perfil ? P.obter(o.perfil) : null, sec = cat && cat.forma === "I" ? S.dePerfil(cat) : null, aco = M.aco(o.aco);
    var erro = validar(o, sec, aco); if (erro) return N.invalido("aco-incendio", erro);
    var B = N.novo("aco-incendio"), fy = aco.fy, cl = classificar(sec, fy);
    var per = perimetros(sec, o.faces), uA = per.contorno / sec.A * 1000, uAb = per.caixa / sec.A * 1000;
    var ksh = Math.min(1, 0.9 * uAb / uA);
    var prot = o.prot === "nao" ? null : { um: o.prot === "caixa" ? uAb : uA, lambda: o.lambda, rho: o.rho, c: o.cp, t: o.esp / 1000 };
    var p = { uA: Math.max(10, uA), ksh: ksh, prot: prot };
    /* ⚠ κ1: viga com laje por cima (3 faces) ganha pela diferença de temperatura na altura; κ2 (apoios hiperestáticos) = 1 */
    var kappa = o.faces === 3 ? (prot ? 1.15 : 1.40) : 1.0;
    var c = { sec: sec, fy: fy, o: o, cl: cl, kappa: kappa };

    var th = aquecer(p, o.trrf), Rz = razoes(c, th), thCr = critica(c), tRes = thCr >= 1199 ? null : aquecer(p, o.trrf, thCr), falta = Rz.R.falta.length > 0;
    Rz.lista.forEach(function (x) {
      var obs = x.k === "compressao" ? "χfi = " + br(Rz.R.chi, 3) + " · λ0,fi = " + br(Rz.R.l0fi, 2) :
        (x.k === "flexao" ? (Rz.R.MFLT != null ? "local " + br(Rz.R.Mlocal, 1) + " · lateral " + br(Rz.R.MFLT, 1) + " kN·m" : "mesa comprimida travada (sem flambagem lateral) · κ = " + br(kappa, 2)) : (x.k === "combinacao" ? "N/NRd + 8/9·M/MRd (ou N/2NRd + M/MRd)" : ""));
      B.ver(x.nome + " em incêndio (θ = " + br(th, 0) + " °C)", x.s, x.r, x.u, { item: "NBR 14323:2013", obs: obs });
    });
    Rz.R.falta.forEach(function (t) { B.ver(t.split(":")[0] + " em incêndio: não calculada", null, null, "", {}); B.pendencia(t); });
    /* ⚠ com uma resistência não calculada, a temperatura crítica sai só das outras: o tempo seria otimista ("não chega à temperatura
       crítica" numa peça que nem foi calculada). Fica pendente */
    if (falta) B.ver("Tempo de resistência ao fogo ≥ TRRF", null, null, "min", { obs: "não avaliado: falta uma das resistências em incêndio", item: "NBR 14323:2013" });
    else B.ver("Tempo de resistência ao fogo ≥ TRRF", o.trrf, tRes == null ? 360 : tRes, "min", { obs: tRes == null ? "a peça não chega à temperatura crítica em 360 min" : "temperatura crítica " + br(thCr, 0) + " °C aos " + br(tRes, 0) + " min", item: "NBR 14323:2013" });

    /* espessura mínima do mesmo material: busca de 5 a 150 mm */
    var espMin = null;
    if (prot && !Rz.R.falta.length && thCr > 20) {
      var serve = function (mm) { var q = { uA: p.uA, ksh: ksh, prot: { um: prot.um, lambda: prot.lambda, rho: prot.rho, c: prot.c, t: mm / 1000 } }; return aquecer(q, o.trrf) <= thCr; };
      if (serve(150)) { var a = 0.5, b = 150, i; for (i = 0; i < 18; i++) { var md = (a + b) / 2; if (serve(md)) b = md; else a = md; } espMin = b; }
    }

    B.premissa("Incêndio", "curva-padrão ISO 834 (NBR 5628) até o TRRF de " + br(o.trrf, 0) + " min", "TRRF informado (NBR 14432)");
    B.premissa("Aquecimento", o.faces + " faces expostas · u/A = " + br(uA, 0) + " m⁻¹" + (prot ? " · revestimento " + (o.prot === "caixa" ? "em caixa" : "no contorno") + " " + br(o.esp, 1) + " mm, λ = " + br(o.lambda, 3) + " W/m·°C" : " · ksh = " + br(ksh, 2)), "NBR 14323:2013");
    B.premissa("Esforços", "em situação de incêndio, já combinados (combinação excepcional)", "informados");
    if (o.M > 0 && o.faces === 3) B.premissa("κ da flambagem local", br(kappa, 2) + " (laje apoiada na mesa superior); não aplicado na flambagem lateral", "NBR 14323:2013");
    if (o.M > 0 && o.Lb <= 0) B.premissa("Flambagem lateral", "impedida (Lb = 0: mesa comprimida travada de forma contínua)", "informado");
    if (o.tipo === "viga" && Math.abs(num(e.N, 0)) > 0) B.ver("Força axial na viga em incêndio: não calculada", null, null, "", { obs: "N = " + br(Math.abs(num(e.N, 0)), 1) + " kN: use a peça Pilar (compressão com flexão)" });
    if (o.tipo === "tirante" && (num(e.M, 0) !== 0 || num(e.V, 0) !== 0)) B.ver("Momento ou cortante no tirante em incêndio: não calculado", null, null, "", { obs: "o tirante aqui é só tração" });
    if (o.Nc > 0) B.premissa("Esbeltez em incêndio", "λ0,fi = λ0/0,85 (forma da norma brasileira; não usa √(ky/kE) da norma europeia)", "NBR 14323:2013");
    if (o.M > 0) B.pendencia("Momento em torno do eixo fraco não considerado.");
    B.pendencia("Ligações, apoios e efeitos da dilatação térmica não verificados.");
    if (prot) B.pendencia("Revestimento: a aderência e as propriedades têm de ser as do laudo do produto.");
    B.norma("NBR 14323:2013"); B.norma("NBR 14432"); B.norma("NBR 8800");

    var curva = [], passoC = Math.max(1, Math.round(o.trrf / 30)), t;
    for (t = 0; t <= Math.max(o.trrf, 30) + 1e-9; t += passoC) curva.push({ t: t, gas: gas(t), aco: t === 0 ? 20 : aquecer(p, t) });
    return B.fechar({
      assinatura: N.assinatura(e),
      dados: { entrada: o, sec: sec, perfil: cat.nome, fy: fy, cl: cl, uA: uA, uAb: uAb, ksh: ksh, kappa: kappa, temperatura: th, gas: gas(o.trrf),
        critica: thCr, tempo: tRes, naoAvaliado: falta, espMin: espMin, razoes: Rz.lista, R: Rz.R, curva: curva, pior: Rz.pior }
    });
  }

  var AcoIncendio = { calcular: calcular, gas: gas, calorAco: calorAco, ky: ky, kE: kE, aquecer: aquecer, chiFi: chiFi, classificar: classificar, perimetros: perimetros };
  global.AcoIncendio = AcoIncendio;
  if (typeof module !== "undefined" && module.exports) module.exports = AcoIncendio;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
