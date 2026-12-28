/* =====================================================================
 * conttirante.js — CORTINA ATIRANTADA (NativBIM Contenção e geotecnia). Motor PURO (ES5, Node-testável).
 *   ContTirante.calcular(e) → resultado NativCalc + { ficha, tirantes, esforcos, secao, diagrama, ... }
 *   ContTirante.resolver(p) → só o equilíbrio (teste contra o exemplo 8-2 do Caltrans)
 *
 * MÉTODO (Caltrans Trenching and Shoring Manual, cap. 8, e FHWA):
 *  - acima da escavação, diagrama APARENTE trapezoidal para areia: PT = 1,3·P (P = empuxo ativo, com Ka ≥ 0,25),
 *    σa = PT / (H − (H1 + Hn+1)/3); sobrecarga Ka·q e água somadas à parte;
 *  - cargas nos tirantes pelo método da ROTULA: balanço acima do 1º, vãos biapoiados com rótula em cada apoio (o momento do
 *    balanço entra no 1º vão); o último recebe meio vão, o trecho até o fundo e o que sobra abaixo dele;
 *  - ficha: momento em torno do último tirante = 0 com o passivo ÷ FSp; a CARGA do último usa a ficha sem o FS (D'), como
 *    no exemplo do manual (é o que reproduz os valores publicados);
 *  - ancoragem: trecho livre além do plano de ruptura 45° + φ'/2 + máx(1,5 m; H/5), mínimo 3 m; bulbo para a carga de
 *    ensaio (1,75·T permanente; 1,5·T provisória — NBR 5629 como citada na literatura; confira na norma) com qs do projetista;
 *    cordoalhas CP190 com carga de ensaio ≤ 0,9·fpyk, fpyk = 0,9·fptk.
 * ⚠ Só solo granular/drenado: argila pede a envoltória de Peck, que não está implementada (o motor recusa).
 * ===================================================================== */
(function (global) {
  "use strict";
  var GW = 9.81, DZ = 0.005, PHI_KMIN = 36.8699;   /* φ em que Ka = 0,25 */
  var CORDOALHAS = { "12.7": { nome: "Ø12,7", fpt: 187, A: 101 }, "15.2": { nome: "Ø15,2", fpt: 265, A: 143 } };

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function EMP() { return dep("InfContEmpuxo", "./infcontempuxo.js"); }
  function CC() { return dep("ContCortina", "./contcortina.js"); }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }

  /* ---------- diagrama aparente (kN/m² por metro de parede), sem sobrecarga nem água ---------- */
  function aparente(H, a, PT) {
    var H1 = a[0], Hl = H - a[a.length - 1], sig = PT / (H - (H1 + Hl) / 3), t1 = 2 * H1 / 3, t2 = H - 2 * Hl / 3;
    return { sigma: sig, p: function (z) {
      if (z < 0 || z > H) return 0;
      if (z < t1) return sig * z / t1;
      if (z <= t2) return sig;
      return sig * (H - z) / (H - t2);
    } };
  }

  /* ---------- equilíbrio: p = { H, anc:[profundidades], acima(z), abaixo(z), passivo(z), FSp, dmax } (kN/m por unidade) ---------- */
  function resolver(p) {
    var H = p.H, anc = p.anc, n = anc.length, an = anc[n - 1], FSp = p.FSp > 0 ? p.FSp : 1, dmax = p.dmax > 0 ? p.dmax : Math.max(20, 3 * H);
    function liq(z, F) { return z <= H ? p.acima(z) : p.abaixo(z) - p.passivo(z) / F; }
    /* ∫ de z0 a z1 de p (força) e de p·(z − ref) (momento) */
    function integra(z0, z1, ref, F) {
      var k = Math.max(1, Math.ceil((z1 - z0) / DZ)), h = (z1 - z0) / k, i, W = 0, S = 0;
      for (i = 0; i < k; i++) { var z = z0 + (i + 0.5) * h, v = liq(z, F); W += v * h; S += v * h * (z - ref); }
      return { W: W, S: S };
    }
    function ficha(F) {
      var ini = n === 1 ? 0 : an, base = integra(ini, H, an, F), S = base.S, z, d = null;
      if (S <= 0) return { ok: false, motivo: "o último tirante está baixo demais: não há o que equilibrar abaixo dele" };
      for (z = H; z < H + dmax; z += DZ) {
        var zm = z + DZ / 2, v = liq(zm, F), S2 = S + v * DZ * (zm - an);
        if (S2 <= 0) { d = z + DZ * S / (S - S2) - H; break; }
        S = S2;
      }
      return d == null ? { ok: false, motivo: "não há ficha de até " + br(dmax, 1) + " m que equilibre a cortina: desça o último tirante ou revise o solo" } : { ok: true, D: d };
    }
    var f1 = ficha(FSp); if (!f1.ok) return f1;
    var f0 = ficha(1); if (!f0.ok) return f0;
    var T = [], i, baixo = integra(an, H + f0.D, an, 1);
    if (n === 1) T = [integra(0, H + f0.D, an, 1).W];
    else {
      var cant = integra(0, anc[0], anc[0], 1), M1 = -cant.S, sob = 0;   /* sob = reação que desce para o próximo apoio */
      for (i = 0; i + 1 < n; i++) {
        var L = anc[i + 1] - anc[i], vao = integra(anc[i], anc[i + 1], anc[i], 1), Rb = vao.S / L, Rt = vao.W - Rb;
        if (i === 0) { Rt += M1 / L; Rb -= M1 / L; T.push(cant.W + Rt); } else T.push(sob + Rt);
        sob = Rb;
      }
      T.push(sob + baixo.W);
    }
    for (i = 0; i < n; i++) if (T[i] < 0) return { ok: false, motivo: "o tirante " + (i + 1) + " ficaria comprimido: redistribua os níveis" };
    /* diagramas: de cima para baixo até a ficha sem FS (D'), com as forças dos tirantes */
    var pts = [{ z: 0, p: 0, V: 0, M: 0 }], V = 0, M = 0, fim = H + f0.D, k = Math.ceil(fim / DZ), h = fim / k, j = 0;
    var mais = { M: 0, z: 0 }, menos = { M: 0, z: 0 }, vmax = { V: 0, z: 0 };
    function marca(z) { if (M > mais.M) mais = { M: M, z: z }; if (M < menos.M) menos = { M: M, z: z }; if (Math.abs(V) > Math.abs(vmax.V)) vmax = { V: V, z: z }; }
    for (i = 0; i < k; i++) {
      var z0 = i * h, z1 = z0 + h, v = liq(z0 + h / 2, 1);
      M += V * h + v * h * h / 2; V += v * h;
      while (j < n && anc[j] <= z1 + 1e-9) { marca(anc[j]); M -= T[j] * (z1 - anc[j]); V -= T[j]; j++; }
      marca(z1);
      if (i % 10 === 9 || i === k - 1) pts.push({ z: z1, p: v, V: V, M: M });
    }
    return { ok: true, T: T, D: f1.D, Dsem: f0.D, Mmais: mais, Mmenos: menos, Vmax: vmax, diagrama: pts, fechoV: V, fechoM: M };
  }

  /* comprimento livre até passar o plano de ruptura, mais a folga (m) */
  function livre(H, a, incl, phi) {
    var i = incl * Math.PI / 180, th = (45 + phi / 2) * Math.PI / 180, s = (H - a) / (Math.sin(i) + Math.cos(i) * Math.tan(th));
    return Math.max(3, s + Math.max(1.5, H / 5));
  }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    var C = CC();
    if (!NC() || !EMP() || !C) return falha("módulos de cálculo não carregados");
    var tipo = C.TIPOS[e.tipo] ? e.tipo : "diafragma", pend0 = [];
    var H = num(e.H, NaN), esp = num(e.esp, NaN) / 100, diam = num(e.diam, NaN) / 100, s = num(e.s, NaN) / 100, q = num(e.q, 0), FSp = num(e.FSp, NaN);
    var sh = num(e.sh, NaN), incl = num(e.incl, NaN), Df = num(e.dfuro, NaN) / 100, qs = num(e.qs, null), perm = e.prazo !== "provisorio", cord = CORDOALHAS[e.cordoalha] || CORDOALHAS["12.7"];
    if (!(H > 0)) return falha("Informe a altura escavada H (m).");
    if (tipo === "diafragma") { if (!(esp >= 0.2)) return falha("Informe a espessura da parede diafragma (cm)."); }
    else {
      if (!(diam >= 0.2)) return falha("Informe o diâmetro da estaca (cm).");
      if (!(s > 0)) return falha("Informe a distância entre eixos das estacas (cm).");
      if (tipo === "espacadas" && s <= diam) return falha("Estacas espaçadas precisam de distância entre eixos maior que o diâmetro.");
      if (tipo === "justapostas" && s > 1.2 * diam) return falha("Com a distância entre eixos acima de 1,2 diâmetro as estacas não são justapostas: use \"espaçadas\".");
    }
    var anc = [], k; for (k = 1; k <= Math.min(5, num(e.nNiv, 1)); k++) { var z = num(e["a" + k], NaN); if (!(z > 0 && z < H)) return falha("Informe a profundidade do tirante " + k + " (entre o topo e o fundo)."); if (anc.length && z <= anc[anc.length - 1]) return falha("Os tirantes precisam estar em ordem, de cima para baixo."); anc.push(z); }
    if (!(sh > 0)) return falha("Informe o espaçamento horizontal entre tirantes (m).");
    if (!(incl >= 0 && incl <= 45)) return falha("Informe a inclinação dos tirantes (0 a 45°, para baixo).");
    if (!(FSp >= 1)) return falha("Informe o fator de segurança do empuxo passivo (≥ 1,0), critério do projetista.");
    var cs = C.lerCamadas(e.camadas, pend0); if (pend0.length) return falha(pend0.join(" "));
    var naTopo = cs.filter(function (c, i) { return i === 0 || c.topo < H; });
    if (naTopo.some(function (c) { return c.phi < 1 || (c.c > 0 && c.phi < 20); })) return falha("Há argila acima do fundo: a envoltória de empuxo aparente para argila (Peck) não está implementada. Este cálculo vale só para solos granulares (ou drenados com φ' ≥ 20°).");
    var na = num(e.na, null), naf = num(e.naf, null);
    if (naf == null || naf < H) naf = H;
    if (na != null && cs.some(function (c) { return c.gsat == null; })) return falha("Há nível d'água: informe o γ saturado de todas as camadas.");

    var emp = EMP(), cam = C.camadasEm(cs), dmax = Math.max(20, 3 * H), W = C.larguras({ tipo: tipo, s: s, diam: diam });
    var camMin = cam.map(function (c) { return { nome: c.nome, topo: c.topo, gamma: c.gamma, gsat: c.gsat, c: c.c, phi: Math.min(c.phi, PHI_KMIN) }; });
    var rP = emp.calcular({ teoria: "rankine", modo: "ativo", cotaTopo: 0, cotaBase: -H, camadas: camMin, nivelAgua: na != null ? -na : null, q: 0, desprezarCoesao: true });
    if (!rP.ok) return falha((rP.pendencias || []).join(" "));
    var P = rP.Eh, PT = 1.3 * P, ap = aparente(H, anc, PT);
    var Kq = 0; naTopo.forEach(function (c) { Kq = Math.max(Kq, Math.max(0.25, Math.pow(Math.tan((45 - c.phi / 2) * Math.PI / 180), 2))); });
    var ra = emp.calcular({ teoria: "rankine", modo: "ativo", cotaTopo: 0, cotaBase: -(H + dmax), camadas: cam, nivelAgua: na != null ? -na : null, q: q, desprezarCoesao: true });
    var rp = emp.calcular({ teoria: "rankine", modo: "passivo", cotaTopo: -H, cotaBase: -(H + dmax), camadas: cam, nivelAgua: na != null ? -naf : null, q: 0, desprezarCoesao: !!e.desprezarCoesaoPassivo });
    if (!ra.ok) return falha((ra.pendencias || []).join(" "));
    if (!rp.ok) return falha((rp.pendencias || []).join(" "));
    var pa = C.funcaoDe(ra, 0), pp = C.funcaoDe(rp, H);
    function u(z) { return na == null ? 0 : GW * (Math.max(0, z - na) - Math.max(0, z - naf)); }
    var sol = resolver({
      H: H, anc: anc, FSp: FSp, dmax: dmax,
      acima: function (z) { return (ap.p(z) + Kq * q + u(z)) * W.acima; },
      abaixo: function (z) { return pa(z) * W.ativo + u(z) * W.agua; },
      passivo: function (z) { return pp(z) * W.passivo(C.camadaNa(cs, z).phi); }
    });
    if (!sol.ok) return falha(sol.motivo);

    var B = NC().novo("conttirante"), porMetro = tipo === "diafragma" ? 1 : s;
    var dNec = sol.D, dAd = num(e.ficha, null), dUsada = dAd != null && dAd > 0 ? dAd : Math.ceil(dNec * 10 - 1e-9) / 10;
    B.premissa("Tipo", C.TIPOS[tipo] + (tipo === "diafragma" ? ", espessura " + br(esp * 100, 0) + " cm" : ", Ø" + br(diam * 100, 0) + " cm a cada " + br(s * 100, 0) + " cm"), "projetista");
    B.premissa("Tirantes", anc.length + " nível(is) a " + anc.map(function (z) { return br(z) + " m"; }).join(", ") + " · a cada " + br(sh) + " m · " + br(incl, 0) + "° · " + (perm ? "permanentes" : "provisórios"), "projetista");
    B.premissa("Empuxo", "aparente trapezoidal: P = " + br(P, 1) + " kN/m (Ka ≥ 0,25), PT = 1,3·P, σa = " + br(ap.sigma, 1) + " kPa; sobrecarga " + br(Kq, 3) + "·q; passivo ÷ " + br(FSp), "Caltrans T&S Manual, cap. 8");
    B.premissa("Método", "cargas pela rótula em cada apoio; ficha com FS no passivo; carga do último tirante com a ficha sem FS", "Caltrans, cap. 8 (exemplo 8-2)");
    cs.forEach(function (c, i) { B.premissa("Camada " + (i + 1) + " (" + c.nome + ")", (i ? "abaixo de " + br(c.topo) + " m · " : "") + "γ " + br(c.gamma, 1) + (c.gsat != null ? " / γsat " + br(c.gsat, 1) : "") + " kN/m³ · c' " + br(c.c, 1) + " kPa · φ' " + br(c.phi, 1) + "°", "sondagem / projetista"); });
    if (na != null) B.premissa("Água", "atrás a " + br(na) + " m, na frente a " + br(naf) + " m do topo (hidrostática)", "projetista");

    B.ver("Ficha necessária ≤ ficha adotada", dNec, dUsada, "m", { fonte: "Caltrans, cap. 8", obs: "momento em torno do tirante " + anc.length + " com o passivo ÷ " + br(FSp) });

    /* ancoragens */
    var phiMin = naTopo.reduce(function (m, c) { return Math.min(m, c.phi); }, 90), FSe = perm ? 1.75 : 1.5, tir = [];
    anc.forEach(function (z, i) {
      var Th = sol.T[i] / porMetro, Tc = Th * sh / Math.cos(incl * Math.PI / 180), Lf = livre(H, z, incl, phiMin);
      var Lb = qs != null && qs > 0 && Df > 0 ? Math.max(3, FSe * Tc / (Math.PI * Df * qs)) : null;
      var nc = Math.max(1, Math.ceil(FSe * Tc / (0.9 * 0.9 * cord.fpt) - 1e-9));
      tir.push({ nivel: i + 1, z: z, Th: Th, T: Tc, ensaio: FSe * Tc, Lf: Lf, Lb: Lb, n: nc, cordoalha: cord.nome, As: nc * cord.A });
      B.ver("Tirante " + (i + 1) + ": carga de ensaio ≤ 0,9·fpyk·Ap das cordoalhas", FSe * Tc, nc * 0.9 * 0.9 * cord.fpt, "kN", { fonte: "NBR 5629 (citada) e NBR 7483", obs: nc + " cordoalha(s) CP190 " + cord.nome + " · carga de trabalho " + br(Tc, 0) + " kN" });
    });
    if (qs == null || !(qs > 0) || !(Df > 0)) B.pendencia("Informe o diâmetro do furo e a resistência de atrito do bulbo (qs, do ensaio ou do laudo): sem eles o comprimento ancorado não é calculado.");
    else if (tir.some(function (t) { return t.Lb > 10; })) B.aviso("Bulbo com mais de 10 m: a resistência não cresce na mesma proporção. Aumente o diâmetro, reduza o espaçamento ou acrescente um nível.");
    B.aviso("A carga de ensaio usada é " + br(FSe) + "·T (NBR 5629, como citada na literatura). Confira na edição vigente e execute os ensaios de recebimento.");

    /* estabilidade global: círculos por baixo da ponta (sem contar os tirantes) */
    var glob = null;
    if (ES()) {
      var t = tipo === "diafragma" ? esp : diam, pe = -(H + dUsada), Lf0 = 2 * H + dUsada + 4, Lb0 = 3 * H + dUsada + 6;
      var M = ES().modelo({ perfil: [-Lf0, -H, -t / 2, -H, -t / 2, 0, Lb0, 0], camadas: C.camadasEm(cs), agua: na != null ? { modo: "piezo", pts: [-Lf0, -naf, -t / 2, -naf, t / 2, -na, Lb0, -na] } : { modo: "nenhum" },
        sobrecarga: q > 0 ? [{ q: q, x0: t / 2, x1: Lb0 }] : [], blocos: [{ poly: [[-t / 2, pe], [t / 2, pe], [t / 2, 0], [-t / 2, 0]], gamma: 25 }], fundo: pe - (H + dUsada), trinca: ES().opcaoTrinca(e.trinca).trinca, trincaAgua: ES().opcaoTrinca(e.trinca).trincaAgua });
      if (M.ok) { var rg = ES().buscar(M, "bishop", { fatias: 30, nRaios: 22 }); if (rg.ok) { glob = rg; B.premissa("Trinca de tração (ruptura global)", ES().textoTrinca(e.trinca, rg), "Rankine"); } }
    }
    var fsG = num(e.fsGlobal, null);
    if (!glob) B.pendencia("Estabilidade global não calculada para este caso.");
    else if (fsG == null) B.pendencia("Informe o FS mínimo de estabilidade global. Calculado (Bishop, sem contar os tirantes): " + br(glob.FS) + ".");
    else B.ver("Estabilidade global (Bishop): FS mínimo ≤ FS calculado", fsG, glob.FS, "", { fonte: e.fonteFS || "Bishop (1955)", obs: "círculos por baixo da ponta, sem contar os tirantes (a favor da segurança)" });

    var secao = C.dimensionarSecao(B, e, { tipo: tipo, esp: esp, diam: diam, s: s, Mmais: sol.Mmais, Mmenos: sol.Mmenos, Vmax: sol.Vmax });
    if (secao.erro) return falha(secao.erro);
    if (H + dUsada > 11.9) B.aviso("Barras com mais de 12 m: prever emendas (não calculadas aqui).");
    B.pendencia("Estabilidade do bloco de ancoragem (método de Kranz) não verificada: confirme o comprimento livre com ela.");
    B.pendencia("Longarina, placa de apoio, carga vertical dos tirantes na ponta da parede, deslocamentos e fases intermediárias de escavação não são calculados.");

    var res = B.fechar();
    res.tipo = tipo; res.nome = "Cortina atirantada — " + C.TIPOS[tipo].toLowerCase(); res.H = H; res.apoio = "tirantes"; res.esp = esp; res.diam = diam; res.s = s; res.q = q; res.sh = sh; res.incl = incl; res.dfuro = Df;
    res.camadas = cs; res.na = na; res.naf = naf; res.FSp = FSp; res.ficha = { D0: sol.Dsem, necessaria: dNec, adotada: dUsada };
    res.tirantes = tir; res.P = P; res.PT = PT; res.sigma = ap.sigma;
    res.esforcos = { T: sol.T, Mmais: sol.Mmais, Mmenos: sol.Mmenos, Vmax: sol.Vmax, unidade: W.unidade, porMetro: porMetro };
    res.diagrama = sol.diagrama; res.secao = secao; res.global = glob ? { FS: glob.FS, circulo: glob.circulo, xa: glob.xa, xb: glob.xb, trinca: glob.trinca || null } : null;
    return res;
  }

  /* comprimento de furo e aço dos tirantes num trecho de cortina */
  function quantTirantes(res, comp) {
    var L = comp > 0 ? comp : 3, porNivel = Math.max(1, Math.round(L / res.sh)), m = 0, kg = 0;
    res.tirantes.forEach(function (t) { var c = t.Lf + (t.Lb || 0); m += c * porNivel; kg += t.As * (c + 1) * 7.85e-3 * porNivel;   /* As em mm², +1 m para protensão; 7,85e-3 kg/(m·mm²) */ });
    return { quantidade: porNivel * res.tirantes.length, furoM: m, acoKg: kg, completo: res.tirantes.every(function (t) { return t.Lb != null; }) };
  }

  /* prisma inclinado no plano x-y, de A a B, com meia espessura r, extrudado em z */
  function haste(A, B, r, z, cor) {
    var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * r, ny = dx / L * r;
    return { tipo: "perfil", pontos: [[A[0] + nx, A[1] + ny], [B[0] + nx, B[1] + ny], [B[0] - nx, B[1] - ny], [A[0] - nx, A[1] - ny]], z0: z - r, z1: z + r, grupo: "pilar", cor: cor, opacidade: 1 };
  }

  /* 3D: a cortina de contcortina mais os tirantes (trecho livre fino, bulbo grosso) */
  function cena(res) {
    var alc = res.tirantes.reduce(function (mx, tt) { return Math.max(mx, (tt.Lf + (tt.Lb || 3)) * Math.cos(res.incl * Math.PI / 180)); }, 0);
    res.ladoSolo = (alc + 0.5) * 100;   /* o bloco de solo precisa cobrir o bulbo */
    var c = CC().cena(res), H = res.H * 100, piles = res.tipo !== "diafragma", t = (piles ? res.diam : res.esp) * 100;
    var zs = c.solidos.filter(function (x) { return x.grupo === "concreto"; }), z0 = Infinity, z1 = -Infinity;
    zs.forEach(function (x) { if (x.tipo === "cilindro") { z0 = Math.min(z0, x.cz - x.r); z1 = Math.max(z1, x.cz + x.r); } else { z0 = Math.min(z0, x.z0); z1 = Math.max(z1, x.z1); } });
    var sh = res.sh * 100, n = Math.max(1, Math.floor((z1 - z0) / sh + 1e-6)), i, k, cs = Math.cos(res.incl * Math.PI / 180), sn = Math.sin(res.incl * Math.PI / 180);
    res.tirantes.forEach(function (tt) {
      var y = -tt.z * 100, Lf = tt.Lf * 100, Lb = (tt.Lb || 3) * 100;
      for (i = 0; i < n; i++) {
        var z = (z0 + z1) / 2 + (i - (n - 1) / 2) * sh, A = [t / 2 + 20, y + 20 * sn / cs, z];   /* cabeça na face da escavação */
        var F = [t / 2 - Lf * cs, y - Lf * sn, z], G = [F[0] - Lb * cs, F[1] - Lb * sn, z];
        /* ⚠ sólidos e não barras: barra vai para a camada da armadura e sumiria junto com ela; espessura exagerada, em escala real some */
        c.solidos.push(haste(A, F, 6, z, "#33404d")); c.solidos.push(haste(F, G, 18, z, "#7a4e2d"));
        c.solidos.push({ tipo: "perfil", pontos: [[t / 2, y - 12], [t / 2 + 8, y - 12], [t / 2 + 8, y + 12], [t / 2, y + 12]], z0: z - 12, z1: z + 12, grupo: "pilar", cor: "#55606b", opacidade: 1 });
      }
      c.rotulos.push({ x: t / 2 + 80, y: y, z: (z0 + z1) / 2, texto: "T" + tt.nivel + " " + br(tt.T, 0) + " kN" });
    });
    c.alturaPeca = H + res.ficha.adotada * 100;
    return c;
  }

  var ContTirante = { VERSAO: 1, CORDOALHAS: CORDOALHAS, aparente: aparente, resolver: resolver, livre: livre, calcular: calcular, quantTirantes: quantTirantes, cena: cena };
  global.ContTirante = ContTirante;
  if (typeof module !== "undefined" && module.exports) module.exports = ContTirante;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
