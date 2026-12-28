/* =====================================================================
 * contcortina.js — CORTINA DE ESTACAS E PAREDE DIAFRAGMA (NativBIM Contenção e geotecnia). Motor PURO (ES5, Node-testável).
 *   ContCortina.calcular(e) → resultado NativCalc + { ficha, apoio, esforcos, secao, diagramas, ... }
 *   ContCortina.resolver(p) → só o equilíbrio (usado pelo teste contra o exemplo do Caltrans)
 *
 * MÉTODO (USS/Caltrans Trenching and Shoring Manual, cap. 7, método SIMPLIFICADO; suporte livre — "free earth" — no apoio):
 *  - empuxo ativo (InfContEmpuxo, Rankine) do lado contido, empuxo passivo do lado escavado dividido por FSp;
 *  - em balanço: a ficha D0 é a que zera o momento do diagrama líquido no ponto O; a ficha adotada é 1,2·D0 (o 1,2 cobre o
 *    empuxo passivo atrás do pé que o método simplificado põe todo em O — NÃO é coeficiente de segurança);
 *  - com 1 apoio (estronca): a ficha é a que zera o momento em torno do apoio; o apoio recebe a diferença das forças.
 *  - estacas espaçadas: acima da escavação o empuxo de toda a distância entre eixos vai para a estaca; abaixo, o ativo age na
 *    largura da estaca e o passivo em min(s, f·D), f = min(0,08·φ'; 3) (arqueamento do Caltrans; com f < 1 usa-se 1).
 *
 * UNIDADES: m, kN, kPa; seção de concreto em cm. Profundidade z a partir do topo (z positivo para baixo).
 * ⚠ Não calcula deslocamento, recalque de vizinho nem a estaca de borda. Isso vai como pendência no memorial.
 * ===================================================================== */
(function (global) {
  "use strict";
  var GW = 9.81, DZ = 0.005;

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function EMP() { return dep("InfContEmpuxo", "./infcontempuxo.js"); }
  function CV() { return dep("ConcViga", "./concviga.js"); }
  function CL() { return dep("ConcLaje", "./conclaje.js"); }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function CDT() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function br(v, n) { if (!fin(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }

  var TIPOS = { diafragma: "Parede diafragma", justapostas: "Cortina de estacas justapostas ou secantes", espacadas: "Cortina de estacas espaçadas" };

  /* ---------- equilíbrio: p = { H, a (profundidade do apoio; null = em balanço), ativo(z), passivo(z), agua(z), FSp, fator, dmax } ----------
   * ativo/passivo/agua já vêm multiplicados pela LARGURA (kN/m de profundidade). Passivo é zero acima de H.
   * ⚠ as funções podem ser quaisquer (o teste usa o diagrama do exemplo publicado), por isso o núcleo não conhece solo. */
  function resolver(p) {
    var H = p.H, a = p.a, FSp = p.FSp > 0 ? p.FSp : 1, dmax = p.dmax > 0 ? p.dmax : Math.max(20, 5 * H);
    var n = Math.ceil((H + dmax) / DZ), pts = [{ z: 0, p: 0, V: 0, M: 0, S: 0 }], i, V = 0, M = 0, S = 0, achou = null;
    for (i = 0; i < n; i++) {
      var z0 = i * DZ, z1 = z0 + DZ, zm = z0 + DZ / 2;   /* ponto médio: salto de camada no meio do trecho não vira erro */
      var liq = p.ativo(zm) + (p.agua ? p.agua(zm) : 0) - (zm > H ? p.passivo(zm) / FSp : 0);
      M += V * DZ + liq * DZ * DZ / 2; V += liq * DZ; S += liq * DZ * zm;
      var pt = { z: z1, p: liq, V: V, M: M, S: S };
      pts.push(pt);
      if (z1 > H + 1e-9) {
        /* momento em torno do ponto de referência: o próprio fundo (balanço, M(z)) ou o apoio (∫p·(ζ − a)) */
        var Mr = a == null ? M : S - a * V;
        if (Mr <= 0) { achou = pts.length - 1; break; }
      } else if (a != null && z1 > H - DZ && z1 <= H + 1e-9 && S - a * V <= 0) {
        return { ok: false, motivo: "o apoio está baixo demais: o empuxo acima dele já gira a cortina para o lado contido" };
      }
    }
    if (achou == null) return { ok: false, motivo: "não há ficha de até " + br(dmax, 1) + " m que equilibre a cortina: aumente o apoio, reduza a escavação ou revise o solo" };
    var fim = pts[achou], D0 = fim.z - H, T = 0, R = 0;
    if (a == null) R = fim.V;
    else {
      T = fim.V;
      if (T < 0) return { ok: false, motivo: "o apoio ficaria tracionado: confira a posição do apoio" };
      for (i = 0; i <= achou; i++) { var q = pts[i]; if (q.z > a) { q.V -= T; q.M -= T * (q.z - a); } }
    }
    var mais = { M: 0, z: 0 }, menos = { M: 0, z: 0 }, vmax = { V: 0, z: 0 };
    for (i = 0; i <= achou; i++) {
      var k = pts[i];
      if (k.M > mais.M) mais = { M: k.M, z: k.z };
      if (k.M < menos.M) menos = { M: k.M, z: k.z };
      if (Math.abs(k.V) > Math.abs(vmax.V)) vmax = { V: k.V, z: k.z };
    }
    if (a != null) {   /* o degrau do apoio: o cortante logo acima dele */
      var j = Math.min(achou, Math.round(a / DZ)), acima = pts[j].z > a ? pts[j].V + T : pts[j].V;
      if (Math.abs(acima) > Math.abs(vmax.V)) vmax = { V: acima, z: a };
    }
    var fator = a == null ? (p.fator > 0 ? p.fator : 1.2) : 1;
    /* diagrama resumido (a cada 5 cm) para desenho */
    var passo = Math.round(0.05 / DZ), diag = [];
    for (i = 0; i <= achou; i += passo) diag.push(pts[i]);
    if (diag[diag.length - 1] !== pts[achou]) diag.push(pts[achou]);
    return { ok: true, D0: D0, fator: fator, D: D0 * fator, T: T, R: R, Mmais: mais, Mmenos: menos, Vmax: vmax, diagrama: diag };
  }

  /* ---------- diagrama do InfContEmpuxo como função de z (profundidade global) ---------- */
  function funcaoDe(res, z0, soEfetiva) {
    var seg = [], d = res.diagrama, i;
    for (i = 0; i + 1 < d.length; i += 2) seg.push({ a: d[i].z + z0, b: d[i + 1].z + z0, sa: d[i].sEf, sb: d[i + 1].sEf });
    return function (z) {
      var k; for (k = 0; k < seg.length; k++) {
        var s = seg[k];
        if (z >= s.a - 1e-9 && z <= s.b + 1e-9) return Math.max(0, s.sa + (s.sb - s.sa) * (z - s.a) / Math.max(1e-9, s.b - s.a));
      }
      return 0;
    };
  }
  function camadasEm(cs) { return cs.map(function (c, i) { return { nome: c.nome, topo: i ? -c.topo : null, gamma: c.gamma, gsat: c.gsat, c: c.c, phi: c.phi }; }); }
  function camadaNa(cs, z) { var k, m = cs[0]; for (k = 1; k < cs.length; k++) if (z >= cs[k].topo - 1e-9) m = cs[k]; return m; }

  function lerCamadas(lista, pend) {
    var cs = (lista || []).map(function (c, i) { return { nome: String(c && c.nome || "camada " + (i + 1)), topo: i ? num(c && c.topo, null) : 0, gamma: num(c && c.gamma, null), gsat: num(c && c.gsat, null), c: num(c && c.c, null), phi: num(c && c.phi, null) }; });
    var i; for (i = 1; i < cs.length; i++) { if (cs[i].topo == null || cs[i].topo <= cs[i - 1].topo) pend.push("Informe a profundidade do topo da camada \"" + cs[i].nome + "\" (maior que a da camada de cima)."); }
    if (!cs.length) pend.push("Informe ao menos uma camada de solo.");
    cs.forEach(function (c) { if (c.gamma == null || c.phi == null || c.c == null) pend.push("Camada \"" + c.nome + "\": informe γ, c' e φ'."); });
    return cs;
  }

  /* larguras (por unidade: 1 m de parede ou 1 estaca) */
  function larguras(e) {
    if (e.tipo === "diafragma") return { s: 1, acima: 1, ativo: 1, agua: 1, passivo: function () { return 1; }, unidade: "por metro de parede" };
    if (e.tipo === "justapostas") return { s: e.s, acima: e.s, ativo: e.s, agua: e.s, passivo: function () { return e.s; }, unidade: "por estaca" };
    return { s: e.s, acima: e.s, ativo: e.diam, agua: e.diam, passivo: function (phi) { var f = Math.max(1, Math.min(0.08 * phi, 3)); return Math.min(e.s, f * e.diam); }, unidade: "por estaca" };
  }

  /* ---------- seção circular em flexão (estaca): parábola-retângulo da NBR 6118, 17.2.2, sem esforço normal ---------- */
  function barrasCirc(D, cob, phiT, phiL, n, gira) {
    var rs = D / 2 - cob - phiT / 10 - phiL / 20, As = Math.PI * Math.pow(phiL / 10, 2) / 4, out = [], i;
    for (i = 0; i < n; i++) { var t = 2 * Math.PI * (i + (gira ? 0.5 : 0)) / n; out.push({ y: rs * Math.cos(t), x: rs * Math.sin(t), As: As }); }
    return out;
  }
  /* MRd (kN·cm) da seção circular D (cm) com as barras; mat = ConcViga.material. y positivo = fibra comprimida */
  function resistenteCircular(D, barras, mat) {
    var R = D / 2, nf = 200, ec2 = 2 / 1000, ecu = 3.5 / 1000, esu = 10 / 1000, sc = 0.85 * (mat.etaC || 1) * mat.fcd, i;
    var dmaxBar = 0; barras.forEach(function (b) { dmaxBar = Math.max(dmaxBar, R - b.y); });
    function sigC(eps) { if (eps <= 0) return 0; return eps >= ec2 ? sc : sc * (1 - Math.pow(1 - eps / ec2, 2)); }
    function sigS(eps) { var s = eps * mat.Es; return s > mat.fyd ? mat.fyd : (s < -mat.fyd ? -mat.fyd : s); }
    function esf(x) {
      /* plano de deformações: topo em εcu (domínio 3/4) ou a barra mais tracionada em 10‰ (domínio 2) */
      var x23 = ecu / (ecu + esu) * dmaxBar, et = x >= x23 ? ecu : esu * x / (dmaxBar - x);
      function eps(y) { return et * (x - (R - y)) / x; }
      var N = 0, Mm = 0, dy = D / nf;
      for (i = 0; i < nf; i++) { var y = -R + (i + 0.5) * dy, bw = 2 * Math.sqrt(Math.max(0, R * R - y * y)), F = sigC(eps(y)) * bw * dy; N += F; Mm += F * y; }
      barras.forEach(function (b) { var F = sigS(eps(b.y)) * b.As; N += F; Mm += F * b.y; });
      return { N: N, M: Mm };
    }
    var lo = 1e-3, hi = D, k, r = null;
    for (k = 0; k < 60; k++) { var m = (lo + hi) / 2; r = esf(m); if (r.N > 0) hi = m; else lo = m; }
    var x = (lo + hi) / 2; r = esf(x);
    return { M: r.M, x: x, N: r.N };
  }

  /* arma a estaca: menor área (bitola, quantidade) com MRd ≥ Md nas duas posições das barras */
  function armarEstaca(D, cob, phiT, Md, mat) {
    var Ac = Math.PI * D * D / 4, W0 = Math.PI * Math.pow(D, 3) / 32, Mmin = 0.8 * W0 * mat.fctkSup, Malvo = Math.max(Md, Mmin);
    var AsMin = 0.0015 * Ac, AsMax = 0.04 * Ac, bitolas = [10, 12.5, 16, 20, 25, 32], melhor = null, custo = Infinity, i, n;
    for (i = 0; i < bitolas.length; i++) {
      var phi = bitolas[i], Ab = Math.PI * Math.pow(phi / 10, 2) / 4, rs = D / 2 - cob - phiT / 10 - phi / 20;
      if (rs <= 0) continue;
      for (n = 6; n <= 40; n++) {
        var As = n * Ab, livre = 2 * rs * Math.sin(Math.PI / n) - phi / 10;
        if (livre < Math.max(2, phi / 10)) break;
        if (As < AsMin) continue;
        if (As > AsMax) break;
        /* ⚠ cada barra a mais pesa 1 % na escolha: sem isso saíam 32 Ø10 numa estaca de 50 cm, que ninguém monta nem concreta */
        if (As * (1 + 0.01 * n) >= custo) break;
        var M1 = resistenteCircular(D, barrasCirc(D, cob, phiT, phi, n, false), mat), M2 = resistenteCircular(D, barrasCirc(D, cob, phiT, phi, n, true), mat);
        var pior = M1.M < M2.M ? M1 : M2;
        if (pior.M >= Malvo) { custo = As * (1 + 0.01 * n); melhor = { phi: phi, n: n, As: As, MRd: pior.M, x: pior.x, Mmin: Mmin, Md: Md, livre: livre }; break; }
      }
    }
    return melhor || { falha: true, Mmin: Mmin, Md: Md, motivo: "a estaca Ø" + br(D, 0) + " cm não resiste nem com a armadura máxima: aumente o diâmetro ou reduza o espaçamento" };
  }

  /* seção de concreto da parede ou da estaca: usada também pela cortina atirantada (js/conttirante.js).
   * x = { tipo, esp, diam, s (m), Mmais {M,z}, Mmenos {M,z}, Vmax {V,z} por unidade, obsV } */
  function dimensionarSecao(B, e, x) {
    var tipo = x.tipo, esp = x.esp, diam = x.diam;
    var fck = num(e.fck, 25), cob = num(e.cob, 7), gf = num(e.gammaF, 1.4), gc = num(e.gammaC, null), phiT = num(e.phiT, 6.3);
    var mat = CV().material(fck, 500, { gammaC: gc != null ? gc : 1.4 });
    if (!mat.ok) return { erro: mat.motivo };
    if (gc == null) B.pendencia("γc do concreto moldado no terreno: usado 1,4 (NBR 6118). A NBR 6122 pode exigir γc maior para fundação escavada; confira e informe.");
    var secao = { fck: fck, cob: cob, gammaF: gf, gammaC: mat.gammaC };
    var Vk = Math.abs(x.Vmax.V), Vd = gf * Vk;
    if (tipo === "diafragma") {
      var h = esp * 100, faces = [];
      [{ nome: "face do solo", M: x.Mmais.M, z: x.Mmais.z }, { nome: "face da escavação", M: -x.Mmenos.M, z: x.Mmenos.z }].forEach(function (f) {
        var Md = gf * f.M * 100, d = h - cob - 1.6 / 2 - 0.8, amin = CV().asMin({ bw: 100, h: h, d: d }, mat), fl = CV().flexao({ bw: 100, h: h, d: d }, Md, mat);
        if (!fl.ok || fl.dupla) {
          /* momento limite com armadura simples (x/d = 0,45, bloco retangular): o número que mostra quanto falta */
          var xl = 0.45 * d, Mlim = 0.85 * (mat.etaC || 1) * mat.fcd * 100 * 0.8 * xl * (d - 0.4 * xl) / 100;
          B.ver("Flexão (" + f.nome + "): Md ≤ momento limite da seção (x/d = 0,45)", Md / 100, Mlim, "kN·m/m", { norma: "NBR 6118", item: "14.6.4.3", obs: "aumente a espessura ou o fck" }); return;
        }
        var As = Math.max(fl.As, amin.As), bar = escolherLaje(As);
        faces.push({ nome: f.nome, Md: Md / 100, z: f.z, d: d, As: As, AsMin: amin.As, barra: bar, x: fl.x, xd: fl.x / d });
        B.ver("Flexão (" + f.nome + "): linha neutra x/d ≤ 0,45", fl.x / d, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3", obs: "Md = " + br(Md / 100, 1) + " kN·m/m (γf = " + br(gf) + "), d = " + br(d, 1) + " cm" });
        if (bar) B.ver("Flexão (" + f.nome + "): As necessária ≤ As adotada", As, bar.As, "cm²/m", { norma: "NBR 6118", item: "17.3.5.2.1", obs: "Ø" + br(bar.phi, bar.phi % 1 ? 1 : 0) + " c/" + br(bar.s, 1) + " cm" });
        else B.ver("Flexão (" + f.nome + "): há barra que atende", As, 0, "cm²/m", { norma: "NBR 6118" });
      });
      secao.faces = faces;
      var dv = h - cob - 1.6;
      /* armadura tracionada: a MENOR das duas faces (o cortante máximo pode estar em qualquer lado) */
      var As1 = faces.reduce(function (m, f) { return Math.min(m, f.barra ? f.barra.As : f.As); }, Infinity);
      var semE = CL() && faces.length ? CL().cortante(Vk, gf, 1, As1, dv, mat) : null;
      if (semE && semE.ok) { B.ver("Cortante: VSd ≤ VRd1 (sem estribo)", Vd, semE.Vrd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", obs: "Vk = " + br(Vk, 1) + " kN/m a " + br(x.Vmax.z) + " m" + (x.obsV || "") }); secao.estribo = null; }
      else {
        var cz = CV().cisalhamento({ bw: 100, d: dv }, Vd, mat);
        if (!cz.ok) B.ver("Cortante: VSd ≤ VRd2", Vd, cz.VRd2, "kN/m", { norma: "NBR 6118", item: "17.4.2.2" });
        else { B.ver("Cortante: VSd ≤ VRd2 (com estribos)", Vd, cz.VRd2, "kN/m", { norma: "NBR 6118", item: "17.4.2.2" }); secao.estribo = { AswS: cz.AswS, smax: cz.smax, governa: cz.governa }; B.aviso("Parede diafragma: prever estribos com Asw/s ≥ " + br(cz.AswS, 2) + " cm²/m² por metro de parede."); }
      }
    } else {
      var Mk = Math.max(x.Mmais.M, -x.Mmenos.M), Md = gf * Mk * 100;
      var arm = armarEstaca(diam * 100, cob, phiT, Md, mat);
      secao.estaca = arm; secao.Md = Md / 100; secao.Mk = Mk;
      if (arm.falha) B.ver("Flexão da estaca: Md ≤ MRd", Md / 100, resistenteCircular(diam * 100, barrasCirc(diam * 100, cob, phiT, 25, 12), mat).M / 100, "kN·m", { norma: "NBR 6118", item: "17.2.2", obs: arm.motivo });
      else B.ver("Flexão da estaca: Md ≤ MRd", Math.max(Md, arm.Mmin) / 100, arm.MRd / 100, "kN·m", { norma: "NBR 6118", item: "17.2.2 e 17.3.5.2.1", obs: arm.n + " Ø" + br(arm.phi, arm.phi % 1 ? 1 : 0) + " · As = " + br(arm.As, 1) + " cm²" + (arm.Mmin > Md ? " · governa o momento mínimo" : "") });
      /* cortante: quadrado inscrito no círculo (contido na seção, a favor da segurança) */
      var lado = diam * 100 / Math.SQRT2, dq = lado - 3, cq = CV().cisalhamento({ bw: lado, d: dq }, Vd, mat);
      if (!cq.ok) B.ver("Cortante da estaca: VSd ≤ VRd2", Vd, cq.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: "seção quadrada inscrita (aproximação)" });
      else {
        var est = CV().escolherEstribo(cq.AswS, lado, Math.min(cq.smax, 20), {});
        secao.estribo = est.ok ? est : null; secao.AswS = cq.AswS;
        B.ver("Cortante da estaca: VSd ≤ VRd2", Vd, cq.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2", obs: "seção quadrada inscrita de " + br(lado, 1) + " cm (aproximação); " + (est.ok ? "estribo em hélice Ø" + br(est.phi, 1) + " passo " + br(est.s, 1) + " cm" : est.motivo) });
        if (!est.ok) B.ver("Cortante: há estribo que atende", 1, 0, "", {});
      }
      if (tipo === "espacadas") B.aviso("Entre as estacas espaçadas, o solo precisa de fechamento (concreto projetado, pranchas) calculado à parte.");
    }
    return secao;
  }

  /* ---------- cálculo completo ---------- */
  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC() || !EMP() || !CV()) return falha("módulos de cálculo não carregados");
    var tipo = TIPOS[e.tipo] ? e.tipo : "diafragma", pend0 = [];
    var H = num(e.H, NaN), apoio = e.apoio === "escora" ? "escora" : "balanco", a = apoio === "escora" ? num(e.a, NaN) : null;
    var esp = num(e.esp, NaN) / 100, diam = num(e.diam, NaN) / 100, s = num(e.s, NaN) / 100, q = num(e.q, 0), FSp = num(e.FSp, NaN);
    if (!(H > 0)) return falha("Informe a altura escavada H (m).");
    if (tipo === "diafragma") { if (!(esp >= 0.2)) return falha("Informe a espessura da parede diafragma (cm)."); }
    else {
      if (!(diam >= 0.2)) return falha("Informe o diâmetro da estaca (cm).");
      if (!(s > 0)) return falha("Informe a distância entre eixos das estacas (cm).");
      if (tipo === "espacadas" && s <= diam) return falha("Estacas espaçadas precisam de distância entre eixos maior que o diâmetro. Use \"justapostas ou secantes\".");
      if (tipo === "justapostas" && s > 1.2 * diam) return falha("Com a distância entre eixos acima de 1,2 diâmetro as estacas não são justapostas: use \"espaçadas\".");
    }
    if (apoio === "escora" && !(a >= 0 && a < H)) return falha("Informe a profundidade do apoio, entre o topo e o fundo da escavação (m).");
    if (!(FSp >= 1)) return falha("Informe o fator de segurança do empuxo passivo (≥ 1,0), critério do projetista.");
    var cs = lerCamadas(e.camadas, pend0); if (pend0.length) return falha(pend0.join(" "));
    var na = num(e.na, null), naf = num(e.naf, null);
    if (naf == null || naf < H) naf = H;
    if (na != null && cs.some(function (c) { return c.gsat == null; })) return falha("Há nível d'água: informe o γ saturado de todas as camadas.");

    var dmax = Math.max(20, 5 * H), g = { s: s, diam: diam, tipo: tipo }, W = larguras(g);
    var emp = EMP(), cam = camadasEm(cs), teoria = "rankine";
    var ra = emp.calcular({ teoria: teoria, modo: "ativo", cotaTopo: 0, cotaBase: -(H + dmax), camadas: cam, nivelAgua: na != null ? -na : null, q: q, desprezarCoesao: e.desprezarCoesao !== false });
    if (!ra.ok) return falha((ra.pendencias || []).join(" "));
    var rp = emp.calcular({ teoria: teoria, modo: "passivo", cotaTopo: -H, cotaBase: -(H + dmax), camadas: cam, nivelAgua: na != null ? -naf : null, q: 0, desprezarCoesao: !!e.desprezarCoesaoPassivo });
    if (!rp.ok) return falha((rp.pendencias || []).join(" "));
    var pa = funcaoDe(ra, 0), pp = funcaoDe(rp, H);
    function uliq(z) { if (na == null) return 0; return GW * (Math.max(0, z - na) - Math.max(0, z - naf)); }
    function larg(z, parte) {
      if (z <= H) return W.acima;
      if (parte === "ativo") return W.ativo;
      if (parte === "agua") return W.agua;
      return W.passivo(camadaNa(cs, z).phi);
    }
    var sol = resolver({
      H: H, a: a, FSp: FSp, dmax: dmax, fator: 1.2,
      ativo: function (z) { return pa(z) * larg(z, "ativo"); },
      passivo: function (z) { return pp(z) * larg(z, "passivo"); },
      agua: na == null ? null : function (z) { return uliq(z) * larg(z, "agua"); }
    });
    if (!sol.ok) return falha(sol.motivo);

    var B = NC().novo("contcortina"), dNec = sol.D, dAd = num(e.ficha, null), dUsada = dAd != null && dAd > 0 ? dAd : Math.ceil(dNec * 10 - 1e-9) / 10;
    B.premissa("Tipo", TIPOS[tipo] + (tipo === "diafragma" ? ", espessura " + br(esp * 100, 0) + " cm" : ", Ø" + br(diam * 100, 0) + " cm a cada " + br(s * 100, 0) + " cm"), "projetista");
    B.premissa("Escavação", "H = " + br(H) + " m" + (apoio === "escora" ? ", apoio (estronca) a " + br(a) + " m do topo" : ", em balanço"), "projetista");
    B.premissa("Empuxo", "Rankine; ativo atrás, passivo na frente ÷ " + br(FSp) + (e.desprezarCoesao !== false ? "; coesão desprezada no ativo" : ""), "InfContEmpuxo (Gerscovich 2010)");
    B.premissa("Método", apoio === "balanco" ? "simplificado em balanço: ficha = 1,2·D0" : "apoio único, extremidade livre (free earth)", "Caltrans Trenching and Shoring Manual, cap. 7 e 8");
    if (q) B.premissa("Sobrecarga", "q = " + br(q) + " kPa em toda a profundidade", "projetista");
    cs.forEach(function (c, i) { B.premissa("Camada " + (i + 1) + " (" + c.nome + ")", (i ? "abaixo de " + br(c.topo) + " m · " : "") + "γ " + br(c.gamma, 1) + (c.gsat != null ? " / γsat " + br(c.gsat, 1) : "") + " kN/m³ · c' " + br(c.c, 1) + " kPa · φ' " + br(c.phi, 1) + "°", "sondagem / projetista"); });
    if (na != null) B.premissa("Água", "atrás a " + br(na) + " m, na frente a " + br(naf) + " m do topo (hidrostática, sem rede de fluxo)", "projetista");

    B.ver("Ficha necessária ≤ ficha adotada", dNec, dUsada, "m", { fonte: "Caltrans, cap. 7", obs: apoio === "balanco" ? "D0 = " + br(sol.D0) + " m; ficha = 1,2·D0" : "D = " + br(sol.D0) + " m (FS no passivo)" });
    if (dAd != null && dAd > 0 && dAd < dNec) B.aviso("A ficha adotada é menor que a necessária.");

    /* piping: gradiente médio pelo caminho mais curto de percolação */
    if (na != null && naf - na > 0.05) {
      var dh = naf - na, cFundo = camadaNa(cs, H + 0.01), icr = (cFundo.gsat - GW) / GW, i = dh / (dh + 2 * dUsada), fsPip = num(e.fsPiping, null);
      if (fsPip == null) { B.pendencia("Informe o FS mínimo à ruptura hidráulica (piping) no fundo. Calculado: " + br(icr / i) + "."); }
      else B.ver("Ruptura hidráulica: FS mínimo ≤ FS (i crítico ÷ i médio)", fsPip, icr / i, "", { fonte: "gradiente médio Δh/(Δh + 2D): aproximação", soAviso: false });
      B.aviso("Ruptura hidráulica calculada com o gradiente MÉDIO; junto à parede o gradiente de saída é maior. Confira com rede de fluxo quando houver água.");
    }
    var cFd = camadaNa(cs, H + 0.01);
    if (cFd.phi < 1) B.pendencia("Argila saturada no fundo (φ = 0): o levantamento de fundo (basal heave) não é calculado aqui. Verifique à parte.");

    /* estabilidade global: círculos por baixo da ponta */
    var glob = null;
    if (ES()) {
      var t = tipo === "diafragma" ? esp : diam, topoY = 0, pe = -(H + dUsada), Lf = 2 * H + dUsada + 4, Lb = 3 * H + dUsada + 6;
      var prof = [-Lf, -H, -t / 2, -H, -t / 2, topoY, Lb, topoY];
      var M = ES().modelo({
        perfil: prof, camadas: camadasEm(cs).map(function (c) { return c; }),
        agua: na != null ? { modo: "piezo", pts: [-Lf, -naf, -t / 2, -naf, t / 2, -na, Lb, -na] } : { modo: "nenhum" },
        sobrecarga: q > 0 ? [{ q: q, x0: t / 2, x1: Lb }] : [],
        blocos: [{ poly: [[-t / 2, pe], [t / 2, pe], [t / 2, 0], [-t / 2, 0]], gamma: 25 }], fundo: pe - (H + dUsada), trinca: ES().opcaoTrinca(e.trinca).trinca, trincaAgua: ES().opcaoTrinca(e.trinca).trincaAgua
      });
      if (M.ok) { var rg = ES().buscar(M, "bishop", { fatias: 30, nRaios: 22 }); if (rg.ok) { glob = rg; B.premissa("Trinca de tração (ruptura global)", ES().textoTrinca(e.trinca, rg), "Rankine"); } }
    }
    var fsG = num(e.fsGlobal, null);
    if (!glob) B.pendencia("Estabilidade global não calculada para este caso.");
    else if (fsG == null) B.pendencia("Informe o FS mínimo de estabilidade global. Calculado (Bishop): " + br(glob.FS) + ".");
    else B.ver("Estabilidade global (Bishop): FS mínimo ≤ FS calculado", fsG, glob.FS, "", { fonte: e.fonteFS || "Bishop (1955)", obs: "círculos que passam por baixo da ponta" });

    var secao = dimensionarSecao(B, e, { tipo: tipo, esp: esp, diam: diam, s: s, Mmais: sol.Mmais, Mmenos: sol.Mmenos, Vmax: sol.Vmax, obsV: apoio === "balanco" ? " (inclui a reação concentrada em O do método simplificado, a favor da segurança)" : "" });
    if (secao.erro) return falha(secao.erro);
    if (H + dUsada > 11.9) B.aviso("Barras com mais de 12 m: prever emendas (não calculadas aqui).");
    if (apoio === "escora") B.aviso("A estronca e a viga de distribuição (longarina) não são dimensionadas aqui: use a força de apoio informada.");
    B.pendencia("Deslocamentos da cortina e recalques nos vizinhos não são calculados.");
    B.aviso("Vale para a fase final, com a escavação completa" + (apoio === "escora" ? " e a estronca instalada. A fase antes da estronca (em balanço) precisa ser verificada à parte." : "."));

    var res = B.fechar();
    var porMetro = tipo === "diafragma" ? 1 : s;
    res.tipo = tipo; res.nome = TIPOS[tipo]; res.H = H; res.a = a; res.apoio = apoio; res.esp = esp; res.diam = diam; res.s = s; res.q = q;
    res.camadas = cs; res.na = na; res.naf = naf; res.FSp = FSp; res.ficha = { D0: sol.D0, necessaria: dNec, adotada: dUsada };
    res.esforcos = { T: sol.T, R: sol.R, Mmais: sol.Mmais, Mmenos: sol.Mmenos, Vmax: sol.Vmax, unidade: W.unidade, porMetro: porMetro, TporMetro: sol.T / porMetro };
    res.diagrama = sol.diagrama; res.secao = secao; res.global = glob ? { FS: glob.FS, circulo: glob.circulo, xa: glob.xa, xb: glob.xb, trinca: glob.trinca || null } : null;
    return res;
  }

  var BITOLAS = [8, 10, 12.5, 16, 20, 25];
  function escolherLaje(As) {
    var i, s;
    for (i = 0; i < BITOLAS.length; i++) {
      var Ab = Math.PI * Math.pow(BITOLAS[i] / 10, 2) / 4;
      s = Math.floor(Math.min(20, Ab * 100 / As) * 2) / 2;
      if (s >= 8) return { phi: BITOLAS[i], s: s, As: Ab * 100 / s };
    }
    return null;
  }

  /* ---------- quantitativos e tabela de aço (por painel de 3 m de cortina) ---------- */
  function posicoes(res, comp) {
    var CD = CDT(); if (!CD) return null;
    var L = comp > 0 ? comp : 3, H = res.H + res.ficha.adotada, pos = [], sec = res.secao, cob = sec.cob / 100;
    if (res.tipo === "diafragma") {
      var compBar = (H - 2 * cob) * 100;
      (sec.faces || []).forEach(function (f, i) { if (!f.barra) return; var n = Math.ceil(L / (f.barra.s / 100)) + 1; pos.push({ id: "N" + (i + 1), elemento: "Parede", nome: "vertical, " + f.nome, phi: f.barra.phi, qtd: n, comprimentoCm: Math.round(compBar) }); });
      var nH = Math.ceil(H / 0.2) + 1;
      pos.push({ id: "N3", elemento: "Parede", nome: "horizontal nas duas faces (construtiva Ø10 c/20)", phi: 10, qtd: 2 * nH, comprimentoCm: Math.round((L - 2 * cob) * 100) });
    } else {
      var a = sec.estaca, nE = Math.max(1, Math.round(L / res.s)), r = (res.diam * 100) / 2 - sec.cob;
      if (a && !a.falha) pos.push({ id: "N1", elemento: "Estacas", nome: "longitudinal (40 cm de arranque na viga de coroamento)", phi: a.phi, qtd: a.n * nE, comprimentoCm: Math.round((H - cob) * 100 + 40) });
      var est = sec.estribo;
      if (est) { var voltas = Math.ceil((H * 100) / est.s), cEsp = Math.round(voltas * Math.sqrt(Math.pow(2 * Math.PI * r, 2) + est.s * est.s)); pos.push({ id: "N2", elemento: "Estacas", nome: "estribo em hélice", phi: est.phi, qtd: nE, comprimentoCm: cEsp }); }
    }
    if (!pos.length) return null;
    return CD.tabelaAco(pos.map(function (p) { return { id: p.id, elemento: p.elemento, nome: p.nome, aco: "CA-50", phi: p.phi, qtd: p.qtd, comprimentoCm: p.comprimentoCm, totalM: r2(p.qtd * p.comprimentoCm / 100) }; }));
  }
  function volume(res, comp) {
    var L = comp > 0 ? comp : 3, H = res.H + res.ficha.adotada;
    if (res.tipo === "diafragma") return res.esp * H * L;
    return Math.max(1, Math.round(L / res.s)) * Math.PI * res.diam * res.diam / 4 * H;
  }

  /* ---------- 3D (cm; y para cima; escavação do lado +x, que é o que a câmera vê) ---------- */
  var CORES = ["#b08a5a", "#9c7450", "#c2a06e", "#8d6a48", "#a98f66", "#7f6043"];
  function retang(x0, x1, y0, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  function cena(res) {
    var H = res.H * 100, D = res.ficha.adotada * 100, piles = res.tipo !== "diafragma", s = piles ? res.s * 100 : 0, diam = piles ? res.diam * 100 : 0;
    var nE = piles ? Math.max(3, Math.min(9, Math.round(300 / s))) : 0, L = piles ? nE * s : 300, t = piles ? diam : res.esp * 100, z0 = -L / 2, z1 = L / 2;
    var lado = Math.max(200, 0.6 * H, res.ladoSolo || 0), solidos = [], barras = [], i, k;
    var pe = -(H + D), fundo = pe - Math.max(50, 0.1 * (H + D));
    /* solo: atrás da parede até o topo; na frente, abaixo da escavação */
    res.camadas.forEach(function (c, ci) {
      var topo = ci ? -c.topo * 100 : 0, base = ci + 1 < res.camadas.length ? -res.camadas[ci + 1].topo * 100 : fundo;
      topo = Math.min(topo, 0); base = Math.max(base, fundo); if (topo - base < 1) return;
      solidos.push({ tipo: "perfil", pontos: retang(-t / 2 - lado, -t / 2, base, topo), z0: z0, z1: 0, grupo: "solo", cor: CORES[ci % CORES.length], opacidade: 0.55 });
      var tf = Math.min(topo, -H); if (tf - base > 1) solidos.push({ tipo: "perfil", pontos: retang(t / 2, t / 2 + lado, base, tf), z0: z0, z1: 0, grupo: "solo", cor: CORES[ci % CORES.length], opacidade: 0.55 });
    });
    if (res.na != null) solidos.push({ tipo: "perfil", pontos: retang(-t / 2 - lado, -t / 2, pe, -res.na * 100), z0: z0 + 1, z1: -1, grupo: "solo", cor: "#2e7dd1", opacidade: 0.3 });
    /* parede ou estacas */
    if (!piles) solidos.push({ tipo: "perfil", pontos: retang(-t / 2, t / 2, pe, 0), z0: z0, z1: z1, grupo: "concreto" });
    else for (i = 0; i < nE; i++) solidos.push({ tipo: "cilindro", cx: 0, cz: z0 + s * (i + 0.5), r: diam / 2, y0: pe, y1: 0, grupo: "concreto" });
    /* armadura */
    var sec = res.secao, cob = sec.cob;
    if (!piles) (sec.faces || []).forEach(function (f) {
      if (!f.barra) return; var x = f.nome === "face do solo" ? -t / 2 + cob + 1 : t / 2 - cob - 1;
      for (var z = z0 + 5; z <= z1 - 5 + 1e-6; z += f.barra.s) barras.push({ pontos: [[x, pe + cob, z], [x, -cob, z]], phi: f.barra.phi / 10, grupo: "armadura" });
    }); else if (sec.estaca && !sec.estaca.falha) {
      var a = sec.estaca, bs = barrasCirc(diam, cob, 6.3, a.phi, a.n, false);
      for (i = 0; i < nE; i++) {
        var cz = z0 + s * (i + 0.5);
        bs.forEach(function (b) { barras.push({ pontos: [[b.y, pe + cob, cz + b.x], [b.y, -cob + 40, cz + b.x]], phi: a.phi / 10, grupo: "armadura" }); });
        var est = sec.estribo; if (!est) continue;
        var r = diam / 2 - cob - est.phi / 20, passo = Math.max(est.s, 8), voltas = Math.ceil((H + D) / passo), pts = [];
        for (k = 0; k <= voltas * 10; k++) { var ang = 2 * Math.PI * k / 10, y = pe + cob + passo * k / 10; if (y > -cob) break; pts.push([r * Math.cos(ang), y, cz + r * Math.sin(ang)]); }
        barras.push({ pontos: pts, phi: est.phi / 10, grupo: "armadura" });
      }
    }
    /* estronca */
    var cargas = [], rotulos = [];
    if (res.apoio === "escora") {
      var ya = -res.a * 100;
      [z0 + L * 0.25, z0 + L * 0.75].forEach(function (cz2) { solidos.push({ tipo: "perfil", pontos: retang(t / 2, t / 2 + lado, ya - 10, ya + 10), z0: cz2 - 10, z1: cz2 + 10, grupo: "pilar", cor: "#55606b", opacidade: 1 }); });
      solidos.push({ tipo: "perfil", pontos: retang(t / 2, t / 2 + 12, ya - 15, ya + 15), z0: z0, z1: z1, grupo: "pilar", cor: "#55606b", opacidade: 1 });
      /* rótulo e não seta: a força é horizontal e a janela só desenha carga vertical */
      rotulos.push({ x: t / 2 + lado, y: ya + 30, z: z0 + L * 0.75, texto: "estronca " + br(res.esforcos.TporMetro, 0) + " kN/m" });
    }
    /* diagrama líquido de pressão (por metro), desenhado no corte da frente; positivo = empurra para a escavação (lado do solo) */
    var d = res.diagrama, W = res.esforcos.porMetro, pmax = 0; d.forEach(function (p) { pmax = Math.max(pmax, Math.abs(p.p / W)); });
    if (pmax > 0) {
      var esc = lado * 0.8 / pmax, at = [[-t / 2, 0]], fr = [[t / 2, -H]];
      d.forEach(function (p) { var v = p.p / W, y = -p.z * 100; if (p.z > res.ficha.adotada + res.H) return; if (v > 0) at.push([-t / 2 - v * esc, y]); else if (p.z >= res.H && v < 0) fr.push([t / 2 - v * esc, y]); });
      var ult = at[at.length - 1]; at.push([-t / 2, ult[1]]);
      if (at.length > 3) solidos.push({ tipo: "perfil", pontos: at, z0: 2, z1: 6, grupo: "pressao", cor: "#d9534f", opacidade: 0.75 });
      if (fr.length > 2) { fr.push([t / 2, fr[fr.length - 1][1]]); solidos.push({ tipo: "perfil", pontos: fr, z0: 2, z1: 6, grupo: "pressao", cor: "#2e7dd1", opacidade: 0.75 }); }
    }
    if (res.q > 0) for (i = 0; i < 3; i++) cargas.push({ x: -t / 2 - lado * (0.2 + 0.3 * i), y: 0, z: z0 + L * 0.1, texto: i === 1 ? "q = " + br(res.q, 1) + " kPa" : "" });
    return { solidos: solidos, barras: barras, cargas: cargas, rotulos: rotulos, alturaPeca: H + D };
  }

  /* ---------- figuras SVG: corte, momento e cortante ---------- */
  function figuras(res) { return [{ titulo: "Corte com o diagrama líquido de pressões", svg: svgCorte(res) }, { titulo: "Momento fletor e força cortante (" + res.esforcos.unidade + ")", svg: svgEsforcos(res) }]; }
  function svgCorte(res) {
    var H = res.H, D = res.ficha.adotada, Z = H + D, W = 640, alt = 460, m = 30, x0 = 300, alc = (res.tirantes || []).reduce(function (mx, tt) { return Math.max(mx, (tt.Lf + (tt.Lb || 3)) * Math.cos(res.incl * Math.PI / 180)); }, 0),
      k = Math.min((alt - 2 * m) / (Z * 1.08), alc ? (x0 - 20) / alc : Infinity), y = function (z) { return m + z * k; };
    var t = res.tipo === "diafragma" ? res.esp : res.diam, tw = Math.max(6, t * k), o = [];
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    var nomes = [];   /* nomes das camadas entram por último: o tirante passava por cima e cortava a palavra */
    res.camadas.forEach(function (c, i) {
      var a = i ? c.topo : 0, b = i + 1 < res.camadas.length ? res.camadas[i + 1].topo : Z * 1.06; if (a >= Z * 1.06) return; b = Math.min(b, Z * 1.06);
      o.push('<rect x="10" y="' + y(a) + '" width="' + (x0 - 10) + '" height="' + (y(b) - y(a)) + '" fill="' + CORES[i % CORES.length] + '" opacity="0.3"/>');
      var af = Math.max(a, H); if (b > af) o.push('<rect x="' + (x0 + tw) + '" y="' + y(af) + '" width="' + (W - 10 - x0 - tw) + '" height="' + (y(b) - y(af)) + '" fill="' + CORES[i % CORES.length] + '" opacity="0.3"/>');
      nomes.push('<text x="16" y="' + (y(a) + 14) + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + esc(c.nome) + "</text>");
    });
    var d = res.diagrama, pmax = 0, Wm = res.esforcos.porMetro; d.forEach(function (p) { pmax = Math.max(pmax, Math.abs(p.p / Wm)); });
    var esc2 = 150 / Math.max(pmax, 1e-9), at = [x0 + "," + y(0)], fr = [(x0 + tw) + "," + y(H)];
    d.forEach(function (p) { if (p.z > Z) return; var v = p.p / Wm; if (v > 0) at.push((x0 - v * esc2) + "," + y(p.z)); else if (p.z >= H) fr.push((x0 + tw - v * esc2) + "," + y(p.z)); });
    at.push(x0 + "," + at[at.length - 1].split(",")[1]); fr.push((x0 + tw) + "," + fr[fr.length - 1].split(",")[1]);
    o.push('<polygon points="' + at.join(" ") + '" fill="#d9534f" opacity="0.35" stroke="#a3201a"/>');
    o.push('<polygon points="' + fr.join(" ") + '" fill="#2e7dd1" opacity="0.3" stroke="#1b4f8a"/>');
    o.push('<rect x="' + x0 + '" y="' + y(0) + '" width="' + tw + '" height="' + (y(Z) - y(0)) + '" fill="#b7bcc2" stroke="#33404d"/>');
    o.push('<line x1="10" y1="' + y(0) + '" x2="' + x0 + '" y2="' + y(0) + '" stroke="#5a4632"/><line x1="' + (x0 + tw) + '" y1="' + y(H) + '" x2="' + (W - 10) + '" y2="' + y(H) + '" stroke="#5a4632"/>');
    if (res.na != null) o.push('<line x1="10" y1="' + y(res.na) + '" x2="' + x0 + '" y2="' + y(res.na) + '" stroke="#2e7dd1" stroke-dasharray="6 3"/><text x="70" y="' + (y(res.na) - 4) + '" fill="#1b4f8a">NA ' + br(res.na) + " m</text>");
    if (res.apoio === "escora") o.push('<line x1="' + (x0 + tw) + '" y1="' + y(res.a) + '" x2="' + (W - 60) + '" y2="' + y(res.a) + '" stroke="#55606b" stroke-width="6"/><text x="' + (x0 + tw + 8) + '" y="' + (y(res.a) - 8) + '">apoio a ' + br(res.a) + " m · T = " + br(res.esforcos.TporMetro, 1) + " kN/m</text>");
    (res.tirantes || []).forEach(function (tt) {
      var sn = Math.sin(res.incl * Math.PI / 180), cs = Math.cos(res.incl * Math.PI / 180), Lf = tt.Lf, Lb = tt.Lb || 3, x1 = x0 - Lf * cs * k, y1 = y(tt.z) + Lf * sn * k, x2 = x1 - Lb * cs * k, y2 = y1 + Lb * sn * k;
      o.push('<line x1="' + (x0 + tw) + '" y1="' + y(tt.z) + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#33404d" stroke-width="2"/><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#33404d" stroke-width="7" stroke-linecap="round"/>');
      o.push('<text x="' + (x0 + tw + 8) + '" y="' + (y(tt.z) + 4) + '">T' + tt.nivel + ": " + br(tt.T, 0) + " kN · livre " + br(tt.Lf, 1) + " m" + (tt.Lb != null ? " + bulbo " + br(tt.Lb, 1) + " m" : "") + "</text>");
    });
    o.push('<text x="' + (W - 12) + '" y="' + (y(H) - 6) + '" text-anchor="end">fundo da escavação (H = ' + br(H) + " m)</text>");
    o.push('<text x="' + (x0 + tw + 8) + '" y="' + (y(Z) - 4) + '">ficha D = ' + br(D) + " m</text>");
    if (res.q > 0) o.push('<text x="' + (x0 - 8) + '" y="' + (y(0) - 8) + '" text-anchor="end">q = ' + br(res.q, 1) + " kPa</text>");
    o.push(nomes.join("") + "</svg>"); return o.join("");
  }
  function svgEsforcos(res) {
    var Z = res.H + res.ficha.adotada, W = 640, alt = 420, m = 34, k = (alt - 2 * m) / Z, y = function (z) { return m + z * k; }, d = res.diagrama, o = [];
    var mm = 0, vm = 0; d.forEach(function (p) { mm = Math.max(mm, Math.abs(p.M)); vm = Math.max(vm, Math.abs(p.V)); });
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    [["M", mm, 160, "#a3201a", "Momento (kN·m)"], ["V", vm, 480, "#1b4f8a", "Cortante (kN)"]].forEach(function (g) {
      var cx = g[2], e2 = 130 / Math.max(g[1], 1e-9), pts = [cx + "," + y(0)], ult = 0;
      d.forEach(function (p) { if (p.z > Z) return; pts.push((cx + p[g[0]] * e2) + "," + y(p.z)); ult = p.z; });
      pts.push(cx + "," + y(ult));
      o.push('<polygon points="' + pts.join(" ") + '" fill="' + g[3] + '" opacity="0.2" stroke="' + g[3] + '"/>');
      o.push('<line x1="' + cx + '" y1="' + y(0) + '" x2="' + cx + '" y2="' + y(Z) + '" stroke="#33404d"/><text x="' + cx + '" y="18" text-anchor="middle" font-weight="bold">' + g[4] + "</text>");
      o.push('<line x1="' + (cx - 140) + '" y1="' + y(res.H) + '" x2="' + (cx + 140) + '" y2="' + y(res.H) + '" stroke="#5a4632" stroke-dasharray="4 3"/>');
      var mx = null; d.forEach(function (p) { if (!mx || Math.abs(p[g[0]]) > Math.abs(mx[g[0]])) mx = p; });
      o.push('<text x="' + (cx + (mx[g[0]] >= 0 ? 6 : -6)) + '" y="' + (y(mx.z) - 4) + '" text-anchor="' + (mx[g[0]] >= 0 ? "start" : "end") + '">' + br(mx[g[0]], 1) + " a " + br(mx.z) + " m</text>");
    });
    o.push('<text x="' + W / 2 + '" y="' + (alt - 8) + '" text-anchor="middle">linha tracejada: fundo da escavação · positivo: traciona a face do solo</text></svg>');
    return o.join("");
  }
  function esc(x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var ContCortina = { cena: cena, figuras: figuras, dimensionarSecao: dimensionarSecao, lerCamadas: lerCamadas, larguras: larguras, funcaoDe: funcaoDe, camadasEm: camadasEm, camadaNa: camadaNa,  VERSAO: 1, TIPOS: TIPOS, resolver: resolver, calcular: calcular, resistenteCircular: resistenteCircular, barrasCirc: barrasCirc, armarEstaca: armarEstaca, posicoes: posicoes, volume: volume };
  global.ContCortina = ContCortina;
  if (typeof module !== "undefined" && module.exports) module.exports = ContCortina;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
