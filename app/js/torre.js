/* =====================================================================
 * torre.js — TORRE TRELIÇADA AUTOPORTANTE de cantoneiras, seção quadrada ou triangular, 27/12/2026. Motor PURO (ES5, sem DOM).
 *   Torre.calcular(e) → resultado no contrato do js/nativcalc.js (+ .dados para a tela, o 3D e o memorial).
 *
 * O QUE CALCULA: geometria por módulo; índice de área exposta φ de uma face; força do vento Fa = Ca·q·Ae por módulo
 * (NBR 6123, 7.7), antenas e acessórios informados; vento em várias direções (quadrada: faces e diagonais, com
 * Kα = 1,16 nas diagonais; triangular: a cada 30°); pórtico espacial com P-Δ (js/acoanalise.js); montantes, diagonais
 * e horizontais pela NBR 8800 (js/acodim8800.js); deslocamento e inclinação do topo; reações para a fundação; massa.
 *
 * ⚠ O Ca NÃO é calculado: a NBR 6123 só o dá em gráfico (figura das torres reticuladas). A pessoa lê no gráfico com o φ
 *   que o programa mostra e informa. Sem Ca não há cálculo — nunca um valor chutado.
 * ⚠ EDIÇÃO: S3 pela NBR 6123:2023 (grupo 20231 a 20235; 1 a 5 = 1988, ver AcoVento.fatorS3); S1 e S2 iguais nas duas;
 * Kα e Ca não foram comparados com a 2023 e saem como pendência, com o efeito.
 * ⚠ NÃO CALCULA (sai como pendência): efeitos dinâmicos do vento (NBR 6123, cap. 9), mastro estaiado ou monopolo,
 *   ligações, chapas, chumbadores e fundação, cargas fora do eixo (torção), gelo e sismo.
 * Conferido: equilíbrio das reações com as forças aplicadas, força axial dos pés contra M/b feito à mão e a fórmula
 *   Fa = Ca·q·Ae contra dois cálculos publicados (tools/test-torre.js). Não há exemplo publicado completo conferido.
 * Unidades: m, kN (entrada das antenas em m², kg).
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var E = 2.0e8, G = 7.7e7;              /* kN/m² (NBR 8800) */
  var KALFA_DIAG = 1.16;                 /* NBR 6123, 7.7.2.1: torre quadrada, 20° ≤ α ≤ 45° */

  /* ------------------------------------------------------------ fórmulas (expostas para o teste) */
  function pressao(Vk) { return 0.613 * Vk * Vk; }                  /* N/m² (NBR 6123, 4.2) */
  function forcaModulo(Ca, q, Ae) { return Ca * q * Ae; }           /* N (NBR 6123, 7.7.2) */

  /* largura da face no nível y */
  function largura(o, y) { return o.bBase + (o.bTopo - o.bBase) * (o.H > 0 ? y / o.H : 0); }
  /* cantos em (x, z), no sentido da volta */
  function cantos(secao, b) {
    var h = b / 2;
    if (secao === "quadrada") return [[-h, -h], [h, -h], [h, h], [-h, h]];
    var R = b / Math.sqrt(3);
    return [90, 210, 330].map(function (a) { var r = a * Math.PI / 180; return [R * Math.cos(r), R * Math.sin(r)]; });
  }

  function perfilDe(nome) {
    var P = dep("PerfisAco", "./perfisaco.js"), S = dep("AcoSecao", "./acosecao.js"); if (!P || !S || !nome) return null;
    var c = P.obter(nome); if (!c || c.forma !== "L") return null;
    var p = S.dePerfil(c, c.forma); if (!p) return null;
    return { nome: c.nome, mm: p, a: Math.max(num(c.a, 0), num(c.b, 0)) / 1000, A: p.A * 1e-6, massa: c.massa };
  }

  /* lista "2,8" ou "2,8; 2,7; 2,6": um valor vale para todos; vários, um por módulo de baixo para cima */
  function listaCa(txt, n) {
    var partes = String(txt == null ? "" : txt).split(";").map(function (s) { return s.trim(); }).filter(function (s) { return s !== ""; });
    if (!partes.length) return null;
    var v = partes.map(function (s) { return num(s, NaN); });
    if (v.some(function (x) { return !(x > 0); })) return { erro: "Ca: use números, separados por ponto e vírgula (ex.: 2,8; 2,7)." };
    if (v.length !== 1 && v.length !== n) return { erro: "Ca: informe um valor só, ou " + n + " (um por módulo, de baixo para cima). Foram " + v.length + "." };
    var o = []; for (var i = 0; i < n; i++) o.push(v.length === 1 ? v[0] : v[i]);
    return { v: o };
  }

  function normalizar(e) {
    var o = {
      secao: e.secao === "triangular" ? "triangular" : "quadrada",
      H: num(e.H, 0), bBase: num(e.bBase, 0), bTopo: num(e.bTopo, 0), n: Math.round(num(e.modulos, 0)),
      contrav: e.contrav === "simples" ? "simples" : "x",
      montante: e.montante, diagonal: e.diagonal, horizontal: e.horizontal, aco: e.aco,
      Ct: num(e.ct, 0.6), AnAg: num(e.anAg, 0.85), extraPeso: num(e.extraPeso, 10),
      V0: num(e.V0, 0), s1: num(e.s1, 1), categoria: e.categoria || "II", grupo: Math.round(num(e.grupo, 20231)),
      ca: e.ca, aExtra: num(e.aExtra, 0), caExtra: num(e.caExtra, null),
      antenas: [], dispDiv: num(e.dispDiv, 100), rotLim: num(e.rotLim, null)
    };
    [1, 2, 3].forEach(function (i) {
      var z = num(e["ant" + i + "z"], null), a = num(e["ant" + i + "a"], null), ca = num(e["ant" + i + "ca"], null), p = num(e["ant" + i + "p"], 0);
      if (z == null && a == null && ca == null && !p) return;
      o.antenas.push({ i: i, z: z, a: a, ca: ca, p: p || 0 });
    });
    return o;
  }

  function validar(o, perf, aco) {
    if (!(o.H > 0 && o.H <= 150)) return "Informe a altura da torre (até 150 m).";
    if (!(o.bBase > 0) || !(o.bTopo > 0) || o.bTopo > o.bBase) return "Informe a largura da face na base e no topo (o topo não pode ser mais largo que a base).";
    if (!(o.n >= 2 && o.n <= 30)) return "Informe de 2 a 30 módulos.";
    if (o.H / o.n / o.bBase > 6) return "Módulos altos demais para a largura da base: aumente o número de módulos.";
    if (!perf.m || !perf.d || !perf.h) return "Escolha cantoneiras do catálogo para montantes, diagonais e horizontais.";
    if (!aco) return "Escolha o aço.";
    if (!(o.Ct >= 0.6 && o.Ct <= 1)) return "Ct da ligação: entre 0,60 e 1,00 (NBR 8800, 5.2.5).";
    if (!(o.AnAg > 0 && o.AnAg <= 1)) return "Relação An/Ag: entre 0 e 1.";
    if (!(o.V0 >= 20 && o.V0 <= 60)) return "Informe a velocidade básica do vento V0 (m/s) do mapa da NBR 6123.";
    if (!(o.s1 > 0 && o.s1 <= 2)) return "Fator S1: informe 1,0 (terreno plano) ou o valor do estudo do terreno.";
    if (!(o.dispDiv > 0)) return "Limite do deslocamento do topo: informe o divisor (ex.: 100 para H/100).";
    for (var i = 0; i < o.antenas.length; i++) {
      var an = o.antenas[i];
      if (!(an.z > 0 && an.z <= o.H + 1e-9)) return "Antena " + an.i + ": a altura vai de 0 até a altura da torre.";
      if (!(an.a >= 0 && an.a != null) || !(an.ca > 0)) return "Antena " + an.i + ": informe a área frontal (m²) e o Ca (do fabricante ou da NBR 6123).";
      if (!(an.p >= 0)) return "Antena " + an.i + ": o peso não pode ser negativo.";
    }
    if (o.aExtra > 0 && !(o.caExtra > 0)) return "Informe o Ca da área extra (escada, cabos).";
    return null;
  }

  /* ------------------------------------------------------------ geometria por módulo */
  function modulosDe(o, perf) {
    var h = o.H / o.n, lista = [];
    for (var k = 0; k < o.n; k++) {
      var z0 = k * h, z1 = (k + 1) * h, b0 = largura(o, z0), b1 = largura(o, z1);
      /* montante inclinado: meia diferença de largura na face, mais o afastamento perpendicular à face (no 3D) */
      var c0 = cantos(o.secao, b0)[0], c1 = cantos(o.secao, b1)[0], Lm = Math.sqrt(Math.pow(c1[0] - c0[0], 2) + Math.pow(c1[1] - c0[1], 2) + h * h);
      var Ld = Math.sqrt(Math.pow((b0 + b1) / 2, 2) + h * h);
      var nD = o.contrav === "x" ? 2 : 1;
      var Ae = 2 * perf.m.a * Lm + perf.h.a * b1 + nD * perf.d.a * Ld, A = (b0 + b1) / 2 * h;
      lista.push({ k: k, z0: z0, z1: z1, b0: b0, b1: b1, h: h, Lm: Lm, Ld: Ld, Ae: Ae, A: A, phi: Ae / A });
    }
    return lista;
  }

  /* ------------------------------------------------------------ modelo da análise */
  function montarModelo(o, perf, mods) {
    var nc = o.secao === "quadrada" ? 4 : 3, nos = [], barras = [], apoios = [], k, c;
    var id = function (c2, k2) { return "n" + c2 + "_" + k2; };
    for (k = 0; k <= o.n; k++) {
      var y = k * o.H / o.n, P = cantos(o.secao, largura(o, y));
      for (c = 0; c < nc; c++) nos.push({ id: id(c, k), x: P[c][0], y: y, z: P[c][1] });
    }
    var sec = function (p) { return { A: p.A, Iy: p.mm.Iy * 1e-12, Iz: p.mm.Ix * 1e-12, J: p.mm.J * 1e-12 }; };
    var rotula = { i: { ry: true, rz: true }, j: { ry: true, rz: true } };
    /* horizontal: rótula só no plano vertical (rz local). Soltando também o giro no plano, o nó de montante vertical fica
       só com a torção da cantoneira em torno do eixo vertical, e a análise acusa mecanismo (torre de faces paralelas) */
    var rotulaH = { i: { rz: true }, j: { rz: true } };
    function barra(bid, a, b, p, grupo, extra) {
      var x = { id: bid, i: a, j: b, secao: sec(p), E: E, G: G, grupo: grupo };
      Object.keys(extra || {}).forEach(function (q) { x[q] = extra[q]; });
      barras.push(x);
    }
    for (c = 0; c < nc; c++) apoios.push({ no: id(c, 0), ux: true, uy: true, uz: true });
    for (k = 0; k < o.n; k++) {
      for (c = 0; c < nc; c++) barra("M" + c + "_" + k, id(c, k), id(c, k + 1), perf.m, "montante");
      for (c = 0; c < nc; c++) {
        var d = (c + 1) % nc;
        barra("H" + c + "_" + (k + 1), id(c, k + 1), id(d, k + 1), perf.h, "horizontal", { libera: rotulaH });
        if (o.contrav === "x") {
          barra("D" + c + "_" + k + "a", id(c, k), id(d, k + 1), perf.d, "diagonal", { tracao: true, par: "D" + c + "_" + k + "b" });
          barra("D" + c + "_" + k + "b", id(d, k), id(c, k + 1), perf.d, "diagonal", { tracao: true, par: "D" + c + "_" + k + "a" });
        } else {
          var par = k % 2 === 0;
          barra("D" + c + "_" + k + "a", par ? id(c, k) : id(d, k), par ? id(d, k + 1) : id(c, k + 1), perf.d, "diagonal", { libera: rotula });
        }
      }
      /* ⚠ travamento no plano (diafragma) em cada nível da torre quadrada: sem ele a seção se deforma em losango e a
         análise acusa mecanismo. A triangular já é indeformável no plano. */
      if (nc === 4) {
        barra("Pa_" + (k + 1), id(0, k + 1), id(2, k + 1), perf.h, "travamento", { tracao: true, par: "Pb_" + (k + 1) });
        barra("Pb_" + (k + 1), id(1, k + 1), id(3, k + 1), perf.h, "travamento", { tracao: true, par: "Pa_" + (k + 1) });
      }
    }
    return { nos: nos, barras: barras, apoios: apoios, nc: nc, id: id };
  }

  /* ------------------------------------------------------------ calcular */
  function calcular(e) {
    var N = NC(), o = normalizar(e || {});
    var M = dep("AcoMateriais", "./acomateriais.js"), aco = M && M.aco ? M.aco(o.aco) : null;
    var perf = { m: perfilDe(o.montante), d: perfilDe(o.diagonal), h: perfilDe(o.horizontal) };
    var erro = validar(o, perf, aco); if (erro) return N.invalido("metal-torre", erro);
    var V = dep("AcoVento", "./acovento.js"), AA = dep("AcoAnalise", "./acoanalise.js"), D8 = dep("AcoDim8800", "./acodim8800.js");
    if (!V || !AA || !D8) return N.invalido("metal-torre", "Faltam os motores de vento, análise ou dimensionamento.");
    var mods = modulosDe(o, perf);
    var ca = listaCa(o.ca, o.n);
    if (!ca) return N.invalido("metal-torre", "Falta o Ca da torre. Leia no gráfico das torres reticuladas da NBR 6123 com o índice de área exposta φ de cada módulo, de baixo para cima: " +
      mods.map(function (m) { return br(m.phi, 3); }).join("; ") + ". Informe um valor para todos ou um por módulo (separados por ;).");
    if (ca.erro) return N.invalido("metal-torre", ca.erro);
    var classe = V.classePorDimensao(o.H), s3 = V.fatorS3(o.grupo);
    if (!s3) return N.invalido("metal-torre", "Escolha o grupo de ocupação (S3).");
    if (!V.fatorS2(o.categoria, classe, o.H)) return N.invalido("metal-torre", "Categoria de rugosidade de I a V.");

    /* vento por módulo (na altura do TOPO do módulo, a favor da segurança) */
    function ventoEm(z) {
      var s2 = V.fatorS2(o.categoria, classe, z).valor, Vk = o.V0 * o.s1 * s2 * s3.valor;
      return { s2: s2, Vk: Vk, q: pressao(Vk) };
    }
    mods.forEach(function (m, i) {
      var w = ventoEm(m.z1); m.s2 = w.s2; m.Vk = w.Vk; m.q = w.q; m.Ca = ca.v[i];
      m.F = forcaModulo(m.Ca, m.q, m.Ae) / 1000;                                       /* kN */
      m.Fextra = o.aExtra > 0 ? forcaModulo(o.caExtra, m.q, o.aExtra * m.h) / 1000 : 0;
    });
    var ant = o.antenas.map(function (a) { var w = ventoEm(a.z); return { i: a.i, z: a.z, a: a.a, ca: a.ca, q: w.q, F: forcaModulo(a.ca, w.q, a.a) / 1000, P: a.p * 9.80665 / 1000 }; });

    var md = montarModelo(o, perf, mods), nc = md.nc;
    /* distribui uma força (ou peso) na altura z entre os dois níveis vizinhos e os cantos */
    function nosDe(z, F, vet) {
      var h = o.H / o.n, k = Math.min(o.n - 1, Math.floor(z / h - 1e-9)), t = (z - k * h) / h, out = [];
      [[k, 1 - t], [k + 1, t]].forEach(function (q) {
        if (q[1] <= 1e-9) return;
        for (var c = 0; c < nc; c++) out.push({ tipo: "no", no: md.id(c, q[0]), F: [vet[0] * F * q[1] / nc, vet[1] * F * q[1] / nc, vet[2] * F * q[1] / nc, 0, 0, 0] });
      });
      return out;
    }
    var cargasG = [{ tipo: "pesoProprio", fator: 1 + o.extraPeso / 100 }];
    /* ⚠ antena é equipamento (γg = 1,50), não peso próprio de estrutura metálica (1,25): caso separado */
    var cargasA = [];
    ant.forEach(function (a) { if (a.P > 0) cargasA = cargasA.concat(nosDe(a.z, a.P, [0, -1, 0])); });
    var dirs = [];
    var passo = o.secao === "quadrada" ? 45 : 30;
    for (var ang = 0; ang < 360; ang += passo) dirs.push({ ang: ang, k: o.secao === "quadrada" && ang % 90 !== 0 ? KALFA_DIAG : 1 });
    var casos = [{ id: "G", cargas: cargasG }].concat(cargasA.length ? [{ id: "A", cargas: cargasA }] : []), combs = [], combsU = [];
    dirs.forEach(function (d) {
      var r = d.ang * Math.PI / 180, v = [Math.cos(r), 0, Math.sin(r)], cg = [];
      mods.forEach(function (m) {
        var F = (m.F * d.k + m.Fextra) / 2;
        cg = cg.concat(nosDe(m.z0 === 0 ? 1e-9 : m.z0, F, v), nosDe(m.z1, F, v));
      });
      ant.forEach(function (a) { cg = cg.concat(nosDe(a.z, a.F, v)); });
      casos.push({ id: "W" + d.ang, cargas: cg });
      var f1 = {}, f2 = {}, f3 = {}; f1.G = 1.25; f1["W" + d.ang] = 1.4; f2.G = 1.0; f2["W" + d.ang] = 1.4; f3.G = 1.0; f3["W" + d.ang] = 1.0;
      if (cargasA.length) { f1.A = 1.5; f2.A = 1.0; f3.A = 1.0; }
      combs.push({ id: "U1-" + d.ang, fatores: f1, segundaOrdem: true }, { id: "U2-" + d.ang, fatores: f2, segundaOrdem: true }, { id: "S-" + d.ang, fatores: f3, segundaOrdem: true });
      combsU.push("U1-" + d.ang, "U2-" + d.ang);
    });
    var R = AA.analisar({ nos: md.nos, barras: md.barras, apoios: md.apoios, casos: casos }, { combinacoes: combs, estacoes: 3 });
    if (!R.ok) {
      /* ⚠ se sem o P-Δ fecha, o que derruba é a flambagem global: dizer isso, e não "mecanismo" */
      var R1 = AA.analisar({ nos: md.nos, barras: md.barras, apoios: md.apoios, casos: casos }, { combinacoes: combs.map(function (c) { return { id: c.id, fatores: c.fatores, segundaOrdem: false }; }), estacoes: 2 });
      return N.invalido("metal-torre", R1.ok ? "A torre flamba com essas cargas: os perfis são finos demais para a altura e a largura. Use montantes maiores ou alargue a base."
        : "A análise da torre não fechou: " + (R.motivo || "") + " Confira larguras, módulos e perfis.");
    }

    var B = N.novo("metal-torre");
    /* ------------------------------ barras */
    var membros = {}, piorG = {};
    md.barras.forEach(function (b) {
      var est = [];
      combsU.forEach(function (cid) {
        var x = R.combinacoes[cid].barras[b.id]; if (!x) return;
        x.estacoes.forEach(function (s) { est.push({ comb: cid, x: s.x, N: b.tracao ? Math.max(0, s.N) : s.N, Mz: b.grupo === "montante" ? s.Mz : 0, My: b.grupo === "montante" ? s.My : 0, Vy: b.grupo === "montante" ? s.Vy : 0, Vz: b.grupo === "montante" ? s.Vz : 0 }); });
      });
      var ni = md.nos.filter(function (n) { return n.id === b.i; })[0], nj = md.nos.filter(function (n) { return n.id === b.j; })[0];
      var L = Math.sqrt(Math.pow(nj.x - ni.x, 2) + Math.pow(nj.y - ni.y, 2) + Math.pow(nj.z - ni.z, 2));
      var p = b.grupo === "montante" ? perf.m : (b.grupo === "diagonal" ? perf.d : perf.h);   /* travamento: o perfil das horizontais */
      var ver = D8.verificarBarra({ secao: p.mm, aco: aco, L: L, estacoes: est, papel: b.grupo === "montante" ? "coluna" : "contravento",
        flambagem: { Lx: L, Ly: L, Lz: L, umaAba: b.grupo !== "montante" }, /* ⚠ o montante também tem furos na emenda: a área líquida é a informada (ligado pelas duas abas, Ct = 1) */
        ligacao: b.grupo === "montante" ? { An_Ag: o.AnAg, Ct: 1 } : { An_Ag: o.AnAg, Ct: o.Ct } });
      var comp = ver.verificacoes.filter(function (v) { return v.nome === "Compressão"; })[0];
      var trac = ver.verificacoes.filter(function (v) { return v.nome === "Tração"; })[0];
      var Nc = 0, Nt = 0; est.forEach(function (s) { if (-s.N > Nc) Nc = -s.N; if (s.N > Nt) Nt = s.N; });
      var lamC = null; if (comp) { var rz = p.mm.rz, rx = p.mm.rx; lamC = b.grupo === "montante" ? L * 1000 / rz : (L * 1000 / rx <= 80 ? 72 + 0.75 * L * 1000 / rx : 32 + 1.25 * L * 1000 / rx); if (b.grupo !== "montante") lamC = Math.max(lamC, L * 1000 / rz); }
      var x = { id: b.id, grupo: b.grupo, i: b.i, j: b.j, L: L, razao: ver.razao, Nc: Nc, Nt: Nt, NcRd: comp ? comp.resistencia : null, NtRd: trac ? trac.resistencia : null, lamC: lamC, governante: ver.governante, comb: ver.pior && ver.pior.comb, avisos: ver.avisos, ok: ver.ok };
      membros[b.id] = x;
      if (!piorG[b.grupo] || x.razao > piorG[b.grupo].razao) piorG[b.grupo] = x;
      if (Nc > 1e-3 && (!piorG[b.grupo + ":esb"] || lamC > piorG[b.grupo + ":esb"].lamC)) piorG[b.grupo + ":esb"] = x;
    });
    var NOMES = { montante: "Montantes", diagonal: "Diagonais", horizontal: "Horizontais", travamento: "Travamento em planta" };
    ["montante", "diagonal", "horizontal", "travamento"].forEach(function (g) {
      var x = piorG[g], p = g === "montante" ? perf.m : (g === "diagonal" ? perf.d : perf.h); if (!x) return;
      var obs = "pior barra " + x.id + " (" + p.nome + "): Nc = " + br(x.Nc, 1) + " kN, Nt = " + br(x.Nt, 1) + " kN · " + (x.comb || "");
      B.ver(NOMES[g] + ": esforços resistentes", x.razao, 1, "", { item: "NBR 8800, " + (x.governante || "").toLowerCase(), obs: obs, sit: x.ok ? "ok" : "falha", razao: x.razao });
      var es = piorG[g + ":esb"];
      if (es) B.ver(NOMES[g] + ": esbeltez na compressão", es.lamC, 200, "", { item: "NBR 8800:2008, 5.3.4.1", obs: "barra " + es.id });
      var avs = []; md.barras.forEach(function (b) { if (b.grupo === g) membros[b.id].avisos.forEach(function (a) { if (avs.indexOf(a) < 0 && !/Esbeltez/.test(a)) avs.push(a); }); });
      avs.slice(0, 3).forEach(function (a) { B.aviso(NOMES[g] + ": " + a); });
      /* esbeltez à tração: recomendação (5.2.8), não reprova */
      var lt = 0; md.barras.forEach(function (b) { if (b.grupo !== g) return; var m = membros[b.id]; if (m.Nt > 1e-3) lt = Math.max(lt, m.L * 1000 / p.mm.rz); });
      if (lt > 300) B.ver(NOMES[g] + ": esbeltez na tração (recomendada)", lt, 300, "", { item: "NBR 8800, 5.2.8", soAviso: true });
    });

    /* ------------------------------ topo */
    var dTopo = 0, dComb = null, rot = 0;
    dirs.forEach(function (d) {
      var U = R.combinacoes["S-" + d.ang].desloc;
      for (var c = 0; c < nc; c++) {
        var u = U[md.id(c, o.n)], w = U[md.id(c, o.n - 1)], h = Math.sqrt(u[0] * u[0] + u[2] * u[2]);
        if (h > dTopo) { dTopo = h; dComb = "S-" + d.ang; }
        var th = Math.atan(Math.sqrt(Math.pow(u[0] - w[0], 2) + Math.pow(u[2] - w[2], 2)) / (o.H / o.n)) * 180 / Math.PI;
        if (th > rot) rot = th;
      }
    });
    B.ver("Deslocamento do topo (vento característico)", dTopo * 1000, o.H * 1000 / o.dispDiv, "mm", { item: "limite informado H/" + br(o.dispDiv, 0), obs: "critério do projeto, não é exigência de norma · " + dComb, soAviso: true });
    if (o.rotLim > 0) B.ver("Inclinação do topo (vento característico)", rot, o.rotLim, "°", { item: "limite da antena informado", soAviso: true });

    /* ------------------------------ reações para a fundação (cálculo) */
    var reac = { compressao: 0, arrancamento: 0, horizontal: 0, horizontalTotal: 0, verticalTotal: 0 };
    combsU.forEach(function (cid) {
      var rc = R.combinacoes[cid].reacoes, hx = 0, hz = 0, vy = 0;
      for (var c = 0; c < nc; c++) {
        var f = rc[md.id(c, 0)] || [0, 0, 0];
        reac.compressao = Math.max(reac.compressao, f[1]); reac.arrancamento = Math.max(reac.arrancamento, -f[1]);
        reac.horizontal = Math.max(reac.horizontal, Math.sqrt(f[0] * f[0] + f[2] * f[2])); hx += f[0]; hz += f[2]; vy += f[1];
      }
      reac.horizontalTotal = Math.max(reac.horizontalTotal, Math.sqrt(hx * hx + hz * hz)); reac.verticalTotal = Math.max(reac.verticalTotal, vy);
    });
    var massa = 0; md.barras.forEach(function (b) { var p = b.grupo === "montante" ? perf.m : (b.grupo === "diagonal" ? perf.d : perf.h); massa += p.massa * membros[b.id].L; });

    B.premissa("Vento", "V0 = " + br(o.V0, 0) + " m/s · S1 = " + br(o.s1, 2) + " · categoria " + o.categoria + " · classe " + classe + " · S3 = " + br(s3.valor, 2) + " (grupo " + s3.grupo + ")", "S3: NBR 6123:" + s3.edicao + "; S1, S2 e Vk: NBR 6123:1988, cap. 5 (mesmos valores na 2023)");
    B.premissa("Forças do vento", "Fa = Ca·q·Ae (área de uma face), q do topo de cada módulo" + (o.secao === "quadrada" ? "; nas diagonais, Kα = 1,16" : ""), "NBR 6123:1988, 7.7");
    B.premissa("Ca informado", ca.v.map(function (v) { return br(v, 2); }).join("; "), "leitura do gráfico da NBR 6123 feita por quem calcula");
    B.premissa("Peso próprio", "barras + " + br(o.extraPeso, 0) + " % para chapas e parafusos", "adotado");
    B.premissa("Diagonais e horizontais", "cantoneira ligada por uma aba (NBR 8800, 5.3.4.4); Ct = " + br(o.Ct, 2) + "; An/Ag = " + br(o.AnAg, 2) + " (também nos montantes, com Ct = 1)", "adotado: confira pela ligação (mínimo de 2 parafusos ou solda)");
    B.premissa("Combinações", "1,25·G + " + (cargasA.length ? "1,5·(peso das antenas) + " : "") + "1,4·W; 1,0·G + 1,4·W; flecha com G + W", "NBR 8800, 4.7");
    B.premissa("Contraventamento", o.contrav === "x" ? "em X, diagonais só de tração" : "diagonal simples alternada, tração e compressão", "");
    B.premissa("Apoios", "os " + nc + " pés articulados e travados nas três direções", "");
    B.pendencia("Efeitos dinâmicos do vento (NBR 6123, cap. 9) não avaliados: obrigatório avaliar torre alta, esbelta ou de frequência abaixo de 1 Hz. Os ábacos da edição de 2023 dão resposta maior que os de 1988: use os novos.");
    B.pendencia("Ligações, chapas, chumbadores e fundação não verificados aqui (use Ligações metálicas e Fundações).");
    B.pendencia("Ca" + (o.secao === "quadrada" ? " e Kα = 1,16" : "") + " não comparados com a NBR 6123:2023: leia o Ca no gráfico das torres reticuladas da edição de 2023. A força do vento muda na mesma proporção (Ca 10 % maior = força, montantes e arrancamento do vento 10 % maiores).");
    var avS3 = V.avisoS3(o.grupo); if (avS3) B.pendencia(avS3);
    B.norma("NBR 6123:" + s3.edicao + " (S3)"); B.norma("NBR 6123:1988 (S1, S2, forças em torres)"); B.norma("NBR 8800");

    var dirPior = dComb ? Number(dComb.split("-")[1]) : 0;
    return B.fechar({
      assinatura: N.assinatura(e),
      dados: { entrada: o, classe: classe, s3: s3.valor, modulos: mods, antenas: ant, perfis: { m: perf.m.nome, d: perf.d.nome, h: perf.h.nome }, aco: aco,
        nos: md.nos, membros: membros, pior: { montante: piorG.montante, diagonal: piorG.diagonal, horizontal: piorG.horizontal, travamento: piorG.travamento },
        topo: { desloc: dTopo, comb: dComb, rot: rot }, reacoes: reac, massa: massa * (1 + o.extraPeso / 100), massaBarras: massa,
        deform: dComb ? R.combinacoes[dComb].desloc : null, dirPior: dirPior, direcoes: dirs.length,
        forcaTotal: mods.reduce(function (s, m) { return s + m.F + m.Fextra; }, 0) + ant.reduce(function (s, a) { return s + a.F; }, 0) }
    });
  }

  var Torre = { calcular: calcular, pressao: pressao, forcaModulo: forcaModulo, largura: largura, cantos: cantos, listaCa: listaCa, KALFA_DIAG: KALFA_DIAG };
  global.Torre = Torre;
  if (typeof module !== "undefined" && module.exports) module.exports = Torre;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
