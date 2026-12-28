/* =====================================================================
 * elespda.js — SPDA, proteção contra descargas atmosféricas (28/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 *
 *   EleSpda.calcular(e) → PROJETO para uma edificação retangular de cobertura plana: captação (malha e/ou captores), descidas,
 *                         anéis, eletrodo em anel, distância de segurança, DPS (entrada e coordenados) e quantitativos.
 *
 * A análise de risco e de frequência de danos (NBR 5419-2:2026) fica em js/elerisco.js.
 *
 * ⚠ CONFERIDO NO TEXTO: ABNT NBR 5419-1:2026 (correntes por nível, corrente de surto na entrada, aquecimento do condutor) e
 *   ABNT NBR 5419-3:2026 (captação, descidas, anéis, aterramento, distância de segurança, seções, ligações e inspeção) e
 *   ABNT NBR 5419-4:2026 (Tabela 1, Tabela A.1 e Anexo C: DPS coordenados), conferida na página; correntes dos DPS pelas
 *   Tabelas E.1 e E.2 da Parte 1.
 * Teste: node tools/test-ele-spda.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  /* ⚠ "1.500" é mil e quinhentos em PT-BR. Lido como 1,5, a resistividade do solo encolhia o eletrodo de 35 m para 5 m e o
     projeto saía verde. Só vale como milhar o grupo exato de 3 casas que não começa por zero ("0.044" continua decimal) */
  function num(v, d) {
    var t = typeof v === "string" ? v.trim() : v;
    if (typeof t === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    var n = typeof t === "string" ? Number(t.replace(",", ".")) : Number(t); return v != null && v !== "" && isFinite(n) ? n : d;
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function cien(v) { if (!(v > 0)) return "0"; var e = Math.floor(Math.log(v) / Math.LN10), m = v / Math.pow(10, e); if (m >= 9.995) { m /= 10; e++; } return f2(m) + " × 10" + String(e).split("").map(function (c) { return c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(Number(c)); }).join(""); }

  /* por classe do SPDA (nível de proteção). imin, imax, wr (MJ/Ω) e as duas probabilidades: NBR 5419-1:2026, Tabelas 3, 4
     e 5. esfera e malha: NBR 5419-3:2026, Tabela 2; descida: Tabela 5; ki: Tabela 11 */
  var CLASSES = {
    I: { esfera: 20, malha: 5, descida: 10, ki: 0.08, imax: 200, imin: 3, wr: 10, pmin: 99, pmax: 99, i82: 10, isinal: 2.5 },
    II: { esfera: 30, malha: 10, descida: 10, ki: 0.06, imax: 150, imin: 5, wr: 5.6, pmin: 97, pmax: 98, i82: 7.5, isinal: 1.875 },
    III: { esfera: 45, malha: 15, descida: 15, ki: 0.04, imax: 100, imin: 10, wr: 2.5, pmin: 91, pmax: 95, i82: 5, isinal: 1.25 },
    IV: { esfera: 60, malha: 20, descida: 20, ki: 0.04, imax: 100, imin: 16, wr: 2.5, pmin: 84, pmax: 95, i82: 5, isinal: 1.25 }
  };
  /* ⚠ i82: NBR 5419-1:2026, Tabela E.1, coluna S1 por acoplamento indutivo (8/20 µs), por condutor: é a corrente do DPS
     junto ao equipamento. isinal: Tabela E.2, coluna S1 resistiva (10/350 µs). Um valor fixo de 5 kA dava "atende" nas classes
     I e II com o UP/F real acima do limite */
  /* NBR 5419-1:2026, Tabela D.2: resistividade (Ω·m), coeficiente de temperatura (1/K), densidade (kg/m³), calor (J/kg·K) */
  var MATERIAIS = { cobre: { r: 17.8e-9, a: 3.92e-3, g: 8920, c: 385 }, aluminio: { r: 29e-9, a: 4.0e-3, g: 2700, c: 908 } };
  /* Equação D.7 (adiabática): elevação de temperatura, em K, com a energia específica wr (MJ/Ω) num condutor de q mm² */
  function aquecimento(material, q, wr) {
    var m = MATERIAIS[material] || MATERIAIS.cobre, a = q * 1e-6;
    return (Math.exp(wr * 1e6 * m.a * m.r / (a * a * m.g * m.c)) - 1) / m.a;
  }
  var ORDEM = ["IV", "III", "II", "I"];
  function N3(item) { return "ABNT NBR 5419-3:2026, " + item; }

  /* comprimento mínimo do eletrodo (NBR 5419-3:2026, Figura 3). Acima de 3.000 Ω·m a Nota 2 manda prolongar pelas
     Equações 1a e 1b */
  function l1(classe, rho) {
    if (classe === "I") return rho > 500 ? Math.max(5, 0.03 * rho - 10) : 5;
    if (classe === "II") return rho > 800 ? Math.max(5, 0.02 * rho - 11) : 5;
    return 5;
  }
  /* quanto a esfera "afunda" entre captores com diagonal d: p = R − √(R² − (d/2)²) */
  /* ⚠ com a diagonal maior que o diâmetro a esfera PASSA entre os captores: não há flecha, é reprovação. Devolver R fazia um
     captor mais alto que o raio "atender" um galpão de 100 × 100 m com quatro captores */
  function flecha(R, d) { return d / 2 >= R ? Infinity : R - Math.sqrt(R * R - d * d / 4); }

  /* NBR 5419-4:2026, Tabela A.1: tensão de impulso suportável Uw (kV) por categoria; chave = tensão fase-neutro da rede */
  var UW = { "127": { IV: 4, III: 2.5, II: 1.5, I: 0.8 }, "220": { IV: 6, III: 4, II: 2.5, I: 1.5 } };

  /* -1 em "dist" = não informada; 0 em "up"/"up2" = não informado */
  var PADRAO = { L: 0, W: 0, H: 0, classe: "III", captacao: "malha", hHaste: 0.6, nx: 0, ny: 0, hObj: 0, material: "cobre", rho: 0, meio: "solido", condutores: 4, uso: "comum",
    rede: "127", equip: "II", up: 0, tipoDps: "limitador", lc: 0.5, lcom: 0, dist: -1, up2: 0, critico: "nao", sinal: "sim",
    uwFab: 0, dpsJunto: "nao", quadroJunto: "nao", coord: "nao" };
  var NUMS = ["L", "W", "H", "hHaste", "nx", "ny", "hObj", "rho", "condutores", "up", "lc", "lcom", "dist", "up2", "uwFab"];
  function normalizar(e) {
    var o = {}; Object.keys(PADRAO).forEach(function (k) { o[k] = PADRAO[k]; });
    Object.keys(e || {}).forEach(function (k) { if (e[k] !== "" && e[k] != null) o[k] = e[k]; });
    NUMS.forEach(function (k) { o[k] = num(o[k], PADRAO[k]); });
    return o;
  }

  /* DPS coordenados. ⚠ sem o UP do catálogo não há conta nenhuma: a tela fica PENDENTE, nunca verde. Verde sem UP/F
     conferido era dizer "protegido" sem ser (NBR 5419-4:2026, C.2.1.9) */
  function dps(R, e, iimp, K, cond) {
    var N4 = function (i) { return "ABNT NBR 5419-4:2026, " + i; };
    var tab = UW[e.rede] || UW["127"], uwEq = e.uwFab > 0 ? e.uwFab : (tab[e.equip] || tab.II), critico = e.critico === "sim";
    var fc = critico ? 0.5 : 0.8, fcTxt = critico ? "0,5" : "0,8", longe = e.dist > 10, segundo = longe || e.up2 > 0;
    /* C.2.1.9, a: circuito desprezável (DPS direto nos terminais) permite Uw cheio */
    var junto = e.dpsJunto === "sim", fEq = junto ? 1 : fc, lim = r2(fEq * uwEq), alvo = junto ? "Uw" : fcTxt + " × Uw";
    /* ⚠ trecho comum até a barra leva a soma das correntes dos polos, não a de um só */
    var du = r2(0.1 * iimp * e.lc + 0.1 * iimp * cond * e.lcom);
    var saidas = "encurtar os condutores, usar DPS com UP menor, ligar o DPS direto nos terminais do equipamento, usar o Uw do fabricante ou um DPS de duas portas (C.2.1.9)";
    var o = { uw: uwEq, lim: lim, du: du, upf: null, upf2: null, longe: longe, segundo: segundo };
    R.premissa("Condutores de ligação dos DPS", "cobre 16 mm² no DPS classe I da entrada" + (segundo ? ", 6 mm² no classe II junto ao equipamento" : "") + "; " +
      (e.lcom > 0 ? "até " + f2(e.lc) + " m por polo mais " + f2(e.lcom) + " m em condutor comum até a barra" : "cada polo ligado direto à barra, sem condutor comum, com até " + f2(e.lc) + " m no total") +
      "; fusível de preferência a disjuntor no ramal", N4("Tabela 1, C.2.1.3 e C.3.3"));
    if (e.sinal === "sim") R.premissa("DPS classe I nas linhas de sinal", "em cada linha metálica de sinal ou telecomunicação que entra, Iimp ≥ " + String(K.isinal).replace(".", ",") + " kA por condutor, ligado à mesma barra do DPS de energia", "ABNT NBR 5419-3:2026, 6.2.4.2; NBR 5419-1:2026, Tabela E.2; NBR 5419-4:2026, C.2.2");
    if (e.tipoDps === "comutador") R.aviso("DPS comutador (centelhador): se o fabricante indicar tensão de arco, somar ao ΔU (NBR 5419-4:2026, C.2.1.3, nota 1).");
    if (!(e.up > 0)) {
      R.pendencia("Proteção dos equipamentos contra surtos NÃO verificada: informe o nível de proteção UP do DPS da entrada (catálogo do fabricante).");
      if (longe && !(e.up2 > 0)) R.ver("Equipamento a até 10 m do DPS (ou DPS adicional junto a ele)", e.dist, 10, "m", { norma: N4("C.2.1.9, d"), soAviso: true, obs: "prever DPS adicional junto ao equipamento" });
      return o;
    }
    o.upf = r2(e.tipoDps === "comutador" ? Math.max(e.up, du) : e.up + du);
    var obsUpf = "UP " + f2(e.up) + " kV e ΔU " + f2(du) + " kV (0,1 kV por kA e por metro: " + f2(iimp) + " kA × " + f2(e.lc) + " m" + (e.lcom > 0 ? " + " + f2(iimp * cond) + " kA × " + f2(e.lcom) + " m no trecho comum" : "") + ")" + (e.tipoDps === "comutador" ? "; comutador: vale o maior dos dois" : "");
    if (segundo) {
      var noQuadro = e.quadroJunto === "sim", limQ = r2((noQuadro ? 1 : fc) * tab.III);
      R.ver("UP/F do DPS de entrada ≤ " + (noQuadro ? "" : fcTxt + " × ") + "Uw dos quadros", o.upf, limQ, "kV", { norma: N4("C.2.1.3, C.2.1.9 e Tabela A.1"), obs: obsUpf + (o.upf > limQ ? ". Para atender: encurtar os condutores, usar DPS com UP menor ou, se o quadro protegido for o do próprio DPS, marcar essa opção" : "") });
      if (e.up2 > 0) {
        var du2 = r2(0.1 * K.i82 * e.lc);
        o.upf2 = r2(e.up2 + du2);
        R.ver("UP/F do DPS junto ao equipamento ≤ " + alvo, o.upf2, lim, "kV", { norma: N4("C.2.1.9") + "; NBR 5419-1:2026, Tabela E.1", obs: "UP " + f2(e.up2) + " kV e ΔU " + f2(du2) + " kV (" + String(K.i82).replace(".", ",") + " kA × " + f2(e.lc) + " m); equipamento com Uw " + f2(uwEq) + " kV" + (junto ? ", DPS nos terminais" : ", a até 10 m deste DPS") + (o.upf2 > lim ? ". Para atender: " + saidas : "") });
        if (e.coord !== "sim") R.pendencia("Coordenação de energia entre o DPS da entrada e o do equipamento não confirmada: pedir os dados ao fabricante (NBR 5419-4:2026, C.2.1.9 e C.3.4).");
      } else R.ver("Equipamento a até 10 m do DPS (ou DPS adicional junto a ele)", e.dist, 10, "m", { norma: N4("C.2.1.9, d"), soAviso: true, obs: "prever DPS classe II junto ao equipamento e informar o UP dele" });
    } else {
      R.ver("UP/F do DPS de entrada ≤ " + alvo + " do equipamento", o.upf, lim, "kV", { norma: N4("C.2.1.3 e C.2.1.9"), obs: obsUpf + "; Uw " + f2(uwEq) + " kV (" + (e.uwFab > 0 ? "do fabricante" : "Tabela A.1") + ")" + (o.upf > lim ? ". Para atender: " + saidas + ", ou pôr um segundo DPS junto ao equipamento" : "") });
      if (e.dist < 0 && !junto) R.pendencia("Informe a distância do DPS ao equipamento: a conta vale só para até 10 m (NBR 5419-4:2026, C.2.1.9).");
    }
    return o;
  }

  function calcular(entrada) {
    var NativCalc = NC(), e = normalizar(entrada);
    if (!(e.L > 0 && e.W > 0 && e.H > 0)) return NativCalc.invalido("ele-spda", "Informe o comprimento, a largura e a altura da edificação.");
    if (e.L > 500 || e.W > 500 || e.H > 300) return NativCalc.invalido("ele-spda", "Medidas fora do esperado para uma edificação (confira se estão em metros).");
    var K = CLASSES[e.classe]; if (!K) return NativCalc.invalido("ele-spda", "Escolha a classe do SPDA (I a IV).");
    if (!(e.lc > 0) || e.lc > 10) return NativCalc.invalido("ele-spda", "Comprimento dos condutores do DPS: informe em metros, maior que zero (recomendado até 0,5 m).");
    if (e.lcom < 0 || e.lcom > 10) return NativCalc.invalido("ele-spda", "Condutor comum do DPS até a barra: informe em metros (0 se cada polo vai direto).");
    if (e.uwFab < 0 || e.uwFab > 20) return NativCalc.invalido("ele-spda", "O Uw do equipamento é em kV (exemplo: 1,5).");
    if (e.up < 0 || e.up > 10 || e.up2 < 0 || e.up2 > 10) return NativCalc.invalido("ele-spda", "O nível de proteção UP do DPS é em kV (exemplo: 1,5).");
    if (e.dist !== -1 && !(e.dist >= 0)) return NativCalc.invalido("ele-spda", "A distância do DPS ao equipamento não pode ser negativa.");
    if (e.rho < 0 || e.hObj < 0) return NativCalc.invalido("ele-spda", "Resistividade do solo e altura dos equipamentos não podem ser negativas.");
    var R = NativCalc.novo("ele-spda"), i, j;

    /* ---- captação: o contorno da cobertura é sempre condutor; a malha e/ou os captores completam */
    var temMalha = e.captacao !== "hastes", temHaste = e.captacao !== "malha";
    var mx = Math.max(1, Math.ceil(e.L / K.malha - 1e-9)), my = Math.max(1, Math.ceil(e.W / K.malha - 1e-9)), dx = e.L / mx, dy = e.W / my;
    if (temMalha) R.ver("Módulo da malha de captação ≤ máximo da classe", r2(Math.max(dx, dy)), K.malha, "m", { norma: N3("Tabela 2"), obs: mx + " × " + my + " módulos de " + f2(dx) + " × " + f2(dy) + " m" });
    var hastes = [], nx = 0, ny = 0, p = 0, cel = null, livre = e.hHaste - e.hObj;
    if (temHaste) {
      if (!(e.hHaste > 0)) return NativCalc.invalido("ele-spda", "Informe a altura dos captores acima da cobertura.");
      if (e.hHaste > 20) return NativCalc.invalido("ele-spda", "Captor com mais de 20 m sobre a cobertura: confira se a altura está em metros.");
      /* o que foi informado é respeitado; só o que ficou vazio é calculado: a grade com menos captores cuja esfera não
         alcance a cobertura (nem os equipamentos). Cada direção tem no mínimo 2 (uma borda e a outra) */
      var fx = e.nx >= 1 ? Math.max(2, Math.round(e.nx)) : 0, fy = e.ny >= 1 ? Math.max(2, Math.round(e.ny)) : 0;
      if ((e.nx >= 1 && Math.round(e.nx) < 2) || (e.ny >= 1 && Math.round(e.ny) < 2)) R.aviso("São no mínimo 2 captores em cada direção (um em cada borda): calculado com 2.");
      if (fx && fy) { nx = fx; ny = fy; } else {
        var melhor = null;
        for (var ax = fx || 2; ax <= (fx || 200); ax++) for (var ay = fy || 2; ay <= (fy || 200); ay++) {
          if (flecha(K.esfera, Math.sqrt(Math.pow(e.L / (ax - 1), 2) + Math.pow(e.W / (ay - 1), 2))) >= livre - 1e-9) continue;
          var desvio = Math.abs(e.L / (ax - 1) - e.W / (ay - 1));
          if (!melhor || ax * ay < melhor.n || (ax * ay === melhor.n && desvio < melhor.d)) melhor = { x: ax, y: ay, n: ax * ay, d: desvio };
          break;
        }
        nx = melhor ? melhor.x : (fx || 2); ny = melhor ? melhor.y : (fy || 2);
      }
      cel = { a: e.L / (nx - 1), b: e.W / (ny - 1) };
      p = flecha(K.esfera, Math.sqrt(cel.a * cel.a + cel.b * cel.b));
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) hastes.push([-e.L / 2 + e.L * i / (nx - 1), -e.W / 2 + e.W * j / (ny - 1)]);
      R.ver("Esfera rolante entre captores não toca " + (e.hObj > 0 ? "os equipamentos" : "a cobertura"), r2(p), r2(Math.max(0, livre)), "m", { norma: N3("Tabela 2 e A.2"), obs: "esfera R = " + K.esfera + " m; captores a cada " + f2(cel.a) + " × " + f2(cel.b) + " m, altura " + f2(e.hHaste) + " m" + (e.hObj > 0 ? "; equipamentos com " + f2(e.hObj) + " m" : "") });
    } else if (e.hObj > 0) R.ver("Equipamentos acima da cobertura protegidos pela captação", r2(e.hObj), 0, "m", { norma: "ABNT NBR 5419-1:2026, 8.3.3 e 8.4.1.1 (zona protegida ZPR 0B)", soAviso: true, obs: "a malha não protege o que fica acima dela: acrescentar captores junto aos equipamentos (opção \"Malha e captores\")" });

    /* ---- descidas: nos cantos e a no máximo o espaçamento da classe em cada fachada */
    var sx = Math.max(1, Math.ceil(e.L / K.descida - 1e-9)), sy = Math.max(1, Math.ceil(e.W / K.descida - 1e-9)), nd = 2 * (sx + sy), espac = Math.max(e.L / sx, e.W / sy);
    var descidas = [];
    for (i = 0; i < sx; i++) { descidas.push([-e.L / 2 + e.L * i / sx, -e.W / 2]); descidas.push([e.L / 2 - e.L * i / sx, e.W / 2]); }
    for (j = 0; j < sy; j++) { descidas.push([e.L / 2, -e.W / 2 + e.W * j / sy]); descidas.push([-e.L / 2, e.W / 2 - e.W * j / sy]); }
    /* a norma conta pelo perímetro; aqui cada fachada é dividida à parte, com os quatro cantos, e sai igual ou acima */
    var ndMin = Math.max(2, Math.ceil(2 * (e.L + e.W) / K.descida - 1e-9));
    R.ver("Distância entre condutores de descida ≤ máximo da classe", r2(espac), K.descida, "m", { norma: N3("5.4.3 e Tabela 5"), obs: nd + " descidas, nos cantos e distribuídas nas fachadas" });
    R.ver("Número de descidas ≥ mínimo pelo perímetro", ndMin, nd, "", { norma: N3("5.4.3.1") });
    var aneis = e.H > K.descida + 1e-9 ? Math.ceil(e.H / K.descida - 1e-9) - 1 : 0;

    /* ---- distância de segurança no topo: s = (ki/km)·kc·l */
    var kc = nd >= 3 ? 0.44 : 0.66, km = e.meio === "ar" ? 1 : 0.5, s = K.ki / km * kc * e.H;
    /* ⚠ l é o comprimento AO LONGO do condutor até a equipotencialização: um equipamento no meio da cobertura soma o trecho
       horizontal até a descida mais próxima. Com l = H para todos, s saía quase pela metade */
    var lh = Math.min.apply(null, descidas.map(function (p) { return Math.abs(p[0]) + Math.abs(p[1]); }));
    /* ⚠ só com captores, a fileira interna escoa apenas pelo próprio condutor até a empena: do meio dela são L/2 mais o
       trecho na borda até a descida. A linha reta até a descida mais próxima dava s pela metade num galpão comprido */
    if (!temMalha && temHaste) for (j = 1; j < ny - 1; j++) {
      var zf = -e.W / 2 + e.W * j / (ny - 1);
      var borda = Math.min.apply(null, descidas.filter(function (p) { return Math.abs(Math.abs(p[0]) - e.L / 2) < 1e-6; }).map(function (p) { return Math.abs(p[1] - zf); }));
      lh = Math.max(lh, e.L / 2 + borda);
    }
    var sMeio = K.ki / km * kc * (e.H + lh);
    var meioTxt = (e.meio === "ar" ? "ar" : "alvenaria/concreto") + " (ki " + f2(K.ki) + ", kc " + f2(kc) + ", km " + f2(km);
    var fS = N3("6.3.2, Equação 5 e Tabelas 11 a 13");
    R.premissa("Distância de segurança no topo, junto às descidas", f2(s) + " m em " + meioTxt + ", l " + f2(e.H) + " m)", fS);
    R.premissa("Distância de segurança no meio da cobertura", f2(sMeio) + " m em " + meioTxt + ", l " + f2(e.H + lh) + " m: altura mais o percurso até a descida)", fS);
    R.aviso("Manter instalações metálicas, cabos e equipamentos afastados dos condutores do SPDA pelo menos " + f2(s) + " m junto às descidas e " + f2(sMeio) + " m no meio da cobertura, ou fazer a equipotencialização. Descidas com essa mesma distância de portas e janelas (5.4.4.4).");

    /* ---- eletrodo em anel a cerca de 1 m das paredes, enterrado a 0,5 m ou mais */
    var A = (e.L + 2) * (e.W + 2), re = Math.sqrt(A / Math.PI), lmin = l1(e.classe, e.rho), lv = re < lmin ? (lmin - re) / 2 : 0;
    R.ver("Eletrodo: raio médio do anel (+ hastes) ≥ comprimento mínimo l1", r2(lmin), r2(re + 2 * lv), "m", { norma: N3("5.5.2.3, 5.5.2.4 e Figura 3"), obs: "raio médio do anel " + f2(re) + " m" + (lv > 0 ? "; completar com haste vertical de " + f2(lv) + " m em cada descida" : "") });
    if (!(e.rho > 0) && (e.classe === "I" || e.classe === "II")) R.pendencia("Resistividade do solo não informada: nas classes I e II o comprimento mínimo do eletrodo depende dela (medir por Wenner).");
    if (e.rho > 3000 && (e.classe === "I" || e.classe === "II")) R.aviso("Acima de 3.000 Ω·m o comprimento mínimo do eletrodo vem das Equações 1a e 1b (NBR 5419-3:2026, Figura 3, Nota 2).");

    /* ---- materiais e DPS */
    var cabo = e.material === "aluminio" ? 70 : 35;
    R.premissa("Captação e descidas", (e.material === "aluminio" ? "alumínio " : "cobre ") + cabo + " mm²", N3("5.7.2.1 e Tabela 7"));
    R.premissa("Eletrodo de aterramento", "anel de cobre nu 50 mm², a 1 m das paredes e a 0,5 m ou mais de profundidade; a norma prefere a armadura da fundação, se puder ser usada", N3("5.5.2.1, 5.5.3 e Tabela 8"));
    R.premissa("Equipotencialização no nível do solo", "barra principal (BEP) de cobre 50 mm², ligada ao aterramento com cobre 50 mm²; instalações metálicas à barra com cobre 6 mm²" + (Math.max(e.L, e.W) > 20 ? "; lado com mais de 20 m: mais de uma barra interligada ou barra em anel" : ""), N3("6.2.2 e Tabelas 9 e 10") + "; NBR 5419-4:2026, Tabela 1 (com DPS vale a seção maior)");
    if (e.material === "aluminio") R.aviso("Alumínio não pode ser enterrado: a passagem para o cobre é feita no conector de ensaio, com conexão bimetálica.");
    /* E.2.3: metade da corrente sai pelas linhas (ke = 0,5), dividida pelos condutores. Só a linha de energia entra na conta
       (n = 1): tubulação ou linha de sinal a mais dividiria a corrente, então é a favor da segurança. 12,5 kA é o menor valor
       da Tabela E.1 e fica de piso */
    var cond = Math.max(2, Math.round(e.condutores)), iimp = Math.max(12.5, 0.5 * K.imax / cond);
    R.premissa("DPS classe I na entrada de energia", "Iimp ≥ " + String(r2(iimp)).replace(".", ",") + " kA por condutor (" + cond + " condutores; metade dos " + K.imax + " kA vai para o aterramento; só a linha de energia; mínimo de 12,5 kA)", "ABNT NBR 5419-1:2026, E.2.1.4, E.2.3.1 e Tabela E.1 (informativo); classe I obrigatória quando há SPDA (NBR 5419-4:2026, C.1.7)");
    var dp = dps(R, e, iimp, K, cond);
    R.premissa("Nível de proteção " + e.classe, "descargas de " + K.imin + " a " + K.imax + " kA; " + K.pmin + " % acima do mínimo (captação) e " + K.pmax + " % abaixo do máximo (componentes)", "ABNT NBR 5419-1:2026, 8.2 e Tabelas 3, 4 e 5");
    var dT = aquecimento(e.material, cabo, K.wr);
    R.premissa("Aquecimento do condutor com toda a descarga num só caminho", "+" + Math.round(dT) + " K em " + cabo + " mm² (" + String(K.wr).replace(".", ",") + " MJ/Ω)", "ABNT NBR 5419-1:2026, Anexo D, Equação D.7 e Tabela D.2 (informativo)");
    R.premissa("Inspeção", e.uso === "especial" ? "anual (área classificada, explosivos, material tóxico, corrosão severa ou serviço essencial)" : "a cada 3 anos (demais estruturas)", N3("7.3.2"));
    R.premissa("Fixação dos condutores", "a cada 1 m nos trechos horizontais e 1,5 m nos verticais; conexão de ensaio a cerca de 1,5 m do solo em cada descida", N3("5.4.6.1 e 5.6.2.2"));
    if (e.H > 60) R.pendencia("Edificação com mais de 60 m: proteger contra descargas laterais os 20 % superiores da altura, na parte acima de 60 m, pela esfera rolante do nível IV (NBR 5419-3:2026, 5.3.2.14.2). Não está dimensionada nem nos quantitativos.");
    R.aviso("Tensões de toque e passo: onde pessoas puderem ficar a até 3 m das descidas, contra o toque, isolar a descida (3 mm de polietileno reticulado); a isolação não protege contra o passo, que pede barreira com sinalização ou eletrodo reticulado com raio mínimo de 3 m. Dispensa: piso isolante ou 10 ou mais descidas naturais (NBR 5419-3:2026, Seção 8).");
    R.aviso("Projeto para cobertura plana e SPDA não isolado. Cobertura ou parede combustível pede afastadores ou SPDA isolado (5.1.2 e 5.3.2.15); área classificada ou com explosivos pede o Anexo D, que não está coberto.");

    /* ---- quantitativos */
    /* ⚠ captor no meio da cobertura sem condutor até o contorno não escoa nada: cada fileira interna ganha um condutor,
       a não ser que já exista condutor da malha no mesmo lugar */
    var ligacoes = [];
    if (temHaste) for (j = 1; j < ny - 1; j++) {
      var zh = -e.W / 2 + e.W * j / (ny - 1), naMalha = false;
      if (temMalha) for (i = 1; i < my; i++) if (Math.abs(-e.W / 2 + i * dy - zh) < 0.05) naMalha = true;
      if (!naMalha) ligacoes.push(zh);
    }
    var capt = 2 * (e.L + e.W) + (temMalha ? (mx - 1) * e.W + (my - 1) * e.L : 0) + ligacoes.length * e.L;
    var anel = 2 * (e.L + 2 + e.W + 2) + nd * 1.5;
    var q = { captacao: capt, hastes: hastes.length, hHaste: temHaste ? e.hHaste : 0, descidas: nd * (e.H + 0.5), aneisInt: aneis * 2 * (e.L + e.W), anel: anel, hastesTerra: lv > 0 ? nd : 0, lv: lv, ensaios: nd, fixacoes: Math.ceil((capt + aneis * 2 * (e.L + e.W)) / 1) + Math.ceil(nd * e.H / 1.5) };
    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, classe: e.classe, K: K, malha: temMalha ? { mx: mx, my: my, dx: dx, dy: dy } : null,
      hastes: hastes, nx: nx, ny: ny, hHaste: temHaste ? e.hHaste : 0, flecha: temHaste ? p : null, descidas: descidas, nd: nd, sx: sx, sy: sy, aneis: aneis,
      ligacoes: ligacoes, s: s, sMeio: sMeio, re: re, l1: lmin, lv: lv, cabo: cabo, iimp: iimp, dps: dp, dT: dT, quant: q });
  }

  var EleSpda = { calcular: calcular, aquecimento: aquecimento, l1: l1, flecha: flecha, cien: cien, CLASSES: CLASSES, PADRAO: PADRAO };
  global.EleSpda = EleSpda;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSpda;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
