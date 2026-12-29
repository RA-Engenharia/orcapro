/* =====================================================================
 * elecab.js — CABEAMENTO ESTRUTURADO, Wi-Fi e CFTV IP (28/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 *
 *   EleCab.calcular(e) → por pavimento: enlaces, cabo (caixas de 305 m sem emenda), patch panels, switches, rack, PoE,
 *                        eletrocalha e sala; no edifício: backbone, gravação das câmeras e quantitativos.
 *
 * ⚠ Enlace de 90 m, 2 tomadas a cada 10 m², salas e ocupação de 40 % conferidos em material que segue a NBR 14565 (regra
 *   geral de cabeamento do CeTI/USP, 2024); o canal de 100 m é o usual das normas de cabeamento. Nada foi lido no texto
 *   oficial: itens marcados "a conferir".
 *   Distâncias de fibra pelas classes da IEEE 802.3; potência por porta pela IEEE 802.3af/at/bt. Potência e consumo de
 *   câmeras, pontos de acesso e telefones são do usuário (folha do equipamento).
 * Teste: node tools/test-ele-cab.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  /* ⚠ "1.500" é mil e quinhentos em PT-BR (grupo de 3 casas que não começa por zero) */
  function num(v, d) {
    var t = typeof v === "string" ? v.trim() : v;
    if (typeof t === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    var n = typeof t === "string" ? Number(t.replace(",", ".")) : Number(t); return v != null && v !== "" && isFinite(n) ? n : d;
  }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }

  /* diâmetro externo usual do cabo U/UTP (mm) — conferir no catálogo */
  var CATEGORIAS = { "5e": { nome: "Categoria 5e", d: 5.2, vmax: 2.5 }, "6": { nome: "Categoria 6", d: 6.2, vmax: 10 }, "6a": { nome: "Categoria 6A", d: 7.5, vmax: 10 } };
  var RACKS = [6, 8, 12, 16, 20, 24, 28, 32, 36, 42, 44];
  var CALHAS = [[50, 50], [100, 50], [150, 50], [200, 50], [150, 100], [200, 100], [300, 100], [400, 100], [500, 100], [600, 100]];
  /* alcance do backbone (m) por meio e velocidade (Gbit/s); fibra pelas classes da IEEE 802.3 */
  var BACKBONE = { om3: { nome: "fibra multimodo OM3", "1": 550, "10": 300 }, om4: { nome: "fibra multimodo OM4", "1": 550, "10": 400 },
    os2: { nome: "fibra monomodo OS2", "1": 5000, "10": 10000 }, utp: { nome: "par trançado categoria 6A", "1": 90, "10": 90 } };

  var PADRAO = { categoria: "6", velocidade: "1", patch: 10, folga: 3, reserva: 20, portas: 24, poeSw: 370, wCam: 8, wAp: 25, wTel: 7,
    bitrate: 4, dias: 30, grava: 100, backbone: "om3", velBk: "10", nobreak: true };
  var NUMS = ["patch", "folga", "reserva", "portas", "poeSw", "wCam", "wAp", "wTel", "bitrate", "dias", "grava"];
  var PAV = { nome: "", pontos: 0, area: 0, cameras: 0, aps: 0, tel: 0, dmin: 0, dmax: 0, dbk: 0 };
  var NUMS_PAV = ["pontos", "area", "cameras", "aps", "tel", "dmin", "dmax", "dbk"];
  function normPav(p, i) {
    var o = {}; Object.keys(PAV).forEach(function (k) { o[k] = p && p[k] != null && p[k] !== "" ? p[k] : PAV[k]; });
    NUMS_PAV.forEach(function (k) { o[k] = num(o[k], 0); });
    o.nome = String(o.nome || "").trim() || "Pavimento " + (i + 1);
    return o;
  }
  function normalizar(e) {
    var o = {}; Object.keys(PADRAO).forEach(function (k) { o[k] = PADRAO[k]; });
    Object.keys(e || {}).forEach(function (k) { if (e[k] !== "" && e[k] != null) o[k] = e[k]; });
    NUMS.forEach(function (k) { o[k] = num(o[k], PADRAO[k]); });
    o.pavimentos = arr(e && e.pavimentos).map(normPav);
    return o;
  }

  /* comprimento médio do lance: (menor + maior)/2 pelo caminho do cabo, mais a folga das pontas.
     ⚠ o MESMO comprimento é conferido e comprado: com folga só na compra, um lance de 99 m "passava" em 90 m */
  function lanceMedio(dmin, dmax, folga) { return (dmin + dmax) / 2 + folga; }
  /* potência que a porta do switch reserva pela classe do equipamento (IEEE 802.3af/at/bt), já com a perda no cabo; o
     máximo que chega a um equipamento é 71,3 W (bt tipo 4) */
  function porta(w) { return w <= 0 ? 0 : (w <= 12.95 ? 15.4 : (w <= 25.5 ? 30 : (w <= 51 ? 60 : 90))); }

  function calcular(entrada) {
    var NativCalc = NC(), e = normalizar(entrada);
    function inv(m) { return NativCalc.invalido("ele-cab", m); }
    var cat = CATEGORIAS[e.categoria], bk = BACKBONE[e.backbone], vel = Number(e.velocidade), velBk = String(e.velBk);
    if (!e.pavimentos.length) return inv("Acrescente ao menos um pavimento com os pontos.");
    if (!cat || !bk || !(vel === 1 || vel === 2.5 || vel === 10) || !(velBk === "1" || velBk === "10")) return inv("Escolha a categoria, a velocidade e o backbone.");
    if (!(e.portas === 24 || e.portas === 48)) return inv("Switch de 24 ou 48 portas.");
    if (!(e.reserva >= 0 && e.reserva <= 100 && e.folga >= 0 && e.patch >= 0 && e.poeSw >= 0 && e.wCam >= 0 && e.wAp >= 0 && e.wTel >= 0)) return inv("Reserva, folga, patch cords e potências não podem ser negativos (reserva até 100 %).");
    if (!(e.bitrate > 0 && e.dias > 0 && e.grava > 0 && e.grava <= 100)) return inv("Gravação: taxa em Mbit/s, dias e percentual do tempo (até 100).");
    var i, p;
    for (i = 0; i < e.pavimentos.length; i++) {
      p = e.pavimentos[i];
      if (NUMS_PAV.some(function (k) { return p[k] < 0; })) return inv(p.nome + ": valores negativos.");
      if (["pontos", "cameras", "aps", "tel"].some(function (k) { return p[k] % 1 !== 0; })) return inv(p.nome + ": quantidades são números inteiros.");
      if (!(p.pontos + p.cameras + p.aps > 0)) return inv(p.nome + ": informe os pontos, as câmeras ou os pontos de acesso.");
      if (p.tel > p.pontos) return inv(p.nome + ": os telefones PoE são parte dos pontos, não podem passar deles.");
      if (!(p.dmax > 0 && p.dmax >= p.dmin)) return inv(p.nome + ": informe a menor e a maior distância do rack ao ponto.");
      if (p.pontos + p.cameras + p.aps > 2000) return inv(p.nome + ": mais de 2.000 enlaces num só rack; divida o pavimento.");
    }
    /* ⚠ com mais de um pavimento é preciso saber qual é a sala principal: com duas "principais" o backbone sumia do projeto */
    var principais = e.pavimentos.filter(function (x) { return !(x.dbk > 0); });
    if (e.pavimentos.length > 1 && principais.length !== 1) return inv(principais.length ? "Há " + principais.length + " pavimentos com distância 0 até a sala principal (" + principais.map(function (x) { return x.nome; }).join(", ") + "): só o da sala principal fica com 0." : "Nenhum pavimento está com distância 0: marque com 0 o que tem a sala principal.");
    var temFibra = e.backbone !== "utp";
    var pots = [e.wCam, e.wAp, e.wTel];
    var R = NativCalc.novo("ele-cab"), N = "NBR 14565 (a conferir no texto oficial)", andares = [];
    var tot = { enlaces: 0, caixas: 0, cabo: 0, caixasBk: 0, caboBk: 0, panels: 0, switches: 0, distrib: 0, nvr: 0, organizadores: 0, racks: 0, cameras: 0, aps: 0, fibra: 0, dio: 0, poe: 0, nobreaks: 0 };

    /* o que chega à sala principal vindo dos outros pavimentos: fibras (ou cabos UTP) e uplinks */
    function dimensao(p) {
      var T = p.pontos + p.cameras + p.aps, portas = Math.ceil(T * (1 + e.reserva / 100) - 1e-9);
      return { T: T, portas: portas, panels: Math.ceil(portas / 24), switches: Math.ceil(portas / e.portas) };
    }
    var chegaFibras = 0, chegaCabos = 0, uplinks = 0, camerasTot = 0;
    e.pavimentos.forEach(function (p) {
      camerasTot += p.cameras;
      if (!(p.dbk > 0)) return;
      var d = dimensao(p); uplinks += d.switches;
      if (temFibra) chegaFibras += d.switches > 2 ? 12 : 6; else chegaCabos += 2;
    });

    e.pavimentos.forEach(function (p) {
      var P = p.nome + ": ", d = dimensao(p), T = d.T, principal = !(p.dbk > 0);
      var lm = lanceMedio(p.dmin, p.dmax, e.folga), porCaixa = Math.floor(305 / lm + 1e-9), enlace = p.dmax + e.folga, canal = enlace + e.patch;
      R.ver(P + "enlace permanente mais longo ≤ 90 m", r2(enlace), 90, "m", { norma: N, obs: f1(p.dmax) + " m de caminho + " + f1(e.folga) + " m de folga" });
      R.ver(P + "canal (enlace + patch cords) ≤ 100 m", r2(canal), 100, "m", { norma: N, obs: "patch cords somando " + f1(e.patch) + " m" });
      if (vel === 10 && e.categoria === "6") R.ver(P + "10 Gbit/s em categoria 6 até 55 m", r2(canal), 55, "m", { norma: "TIA TSB-155 (a conferir)", ressalva: canal > 37, obs: "acima de 37 m depende da diafonia entre cabos (certificar); para 100 m, categoria 6A" });
      if (porCaixa < 1) { porCaixa = 1; R.aviso(P + "lance médio de " + f1(lm) + " m não sai de uma caixa de 305 m sem emenda."); }
      var caixas = Math.ceil(T / porCaixa);
      if (p.area > 0) {
        var sug = Math.ceil(p.area / 10 - 1e-9) * 2;
        R.ver(P + "tomadas de trabalho ≥ 2 a cada 10 m²", sug, p.pontos, "un", { norma: N, soAviso: true, obs: f1(p.area) + " m²" });
        R.ver(P + "área atendida por uma sala ≤ 1.000 m²", r2(p.area), 1000, "m²", { norma: N, soAviso: true, obs: "sala de telecomunicações " + (p.area <= 500 ? "3,0 × 2,2 m" : p.area <= 800 ? "3,0 × 2,8 m" : "3,0 × 3,4 m") });
      }
      var panels = d.panels, switches = d.switches;
      /* sala principal: recebe o backbone (DIO de 24 fibras ou patch panel), o switch de distribuição e o gravador */
      var dio = temFibra && !principal ? 1 : 0, distrib = 0, nvr = 0;
      if (principal) {
        if (temFibra) dio = Math.ceil(chegaFibras / 24); else panels += Math.ceil(chegaCabos / 24);
        distrib = uplinks > 0 ? Math.ceil(uplinks / 24) : 0;
        nvr = camerasTot > 0 ? 1 : 0;
      }
      var org = panels + switches + distrib;
      /* régua e nobreak entram em CADA rack */
      var base = panels + switches + distrib + org + dio + 2 * nvr, porRack = 1 + (e.nobreak ? 2 : 0), qRacks = 1, u, uFinal;
      for (;;) {
        u = base + qRacks * porRack; uFinal = Math.ceil(u * (1 + e.reserva / 100) - 1e-9);
        if (Math.ceil(uFinal / 44) <= qRacks) break;
        qRacks = Math.ceil(uFinal / 44);
      }
      var rack = 44;
      if (qRacks === 1) for (i = 0; i < RACKS.length; i++) if (RACKS[i] >= uFinal) { rack = RACKS[i]; break; }
      /* PoE: o switch reserva a potência da CLASSE de cada porta, não o consumo do equipamento */
      var poe = p.cameras * porta(e.wCam) + p.aps * porta(e.wAp) + p.tel * porta(e.wTel), poeDisp = switches * e.poeSw;
      var usados = [p.cameras ? e.wCam : 0, p.aps ? e.wAp : 0, p.tel ? e.wTel : 0], maior = Math.max.apply(null, usados);
      if (maior > 0) R.ver(P + "equipamento dentro do máximo de uma porta PoE", r2(maior), 71.3, "W", { norma: "IEEE 802.3bt", obs: maior > 25.5 && maior <= 71.3 ? "pede switch 802.3bt (PoE++)" : "" });
      if (poe > 0) R.ver(P + "potência PoE pedida ≤ orçamento dos switches", r2(poe), poeDisp, "W", { norma: "IEEE 802.3af/at/bt", obs: qtos(switches, "switch", "switches") + " de " + f1(e.poeSw) + " W; soma pela classe de cada porta (15,4 / 30 / 60 / 90 W)" });
      if (maior > 12.95 && e.categoria !== "6a") R.ver(P + "categoria 6A com PoE+ ou PoE++", 1, 1, "", { sit: "atencao", norma: "regra geral CeTI/USP", obs: "cabos agrupados aquecem: a referência exige 6A" });
      /* calha: ocupação de 40 % com todos os cabos na saída do rack */
      var area = T * Math.PI * cat.d * cat.d / 4, precisa = area / 0.4, calha = null;
      for (i = 0; i < CALHAS.length; i++) if (CALHAS[i][0] * CALHAS[i][1] >= precisa) { calha = CALHAS[i]; break; }
      if (!calha) R.aviso(P + "cabos demais para uma calha de 600 × 100 mm: dividir em mais de um caminho na saída da sala.");
      var lbk = p.dbk > 0 ? p.dbk + 2 * e.folga : 0;
      if (p.dbk > 0) {
        R.ver(P + "backbone até a sala principal ≤ alcance", r2(lbk), bk[velBk], "m", { norma: temFibra ? "IEEE 802.3 (classes " + velBk + " Gbit/s; a conferir)" : N, obs: bk.nome + ", com " + f1(e.folga) + " m de folga em cada ponta" });
        if (!temFibra) R.ver(P + "canal do backbone em par trançado ≤ 100 m", r2(lbk + e.patch), 100, "m", { norma: N });
      }
      var fibras = temFibra && p.dbk > 0 ? (switches > 2 ? 12 : 6) : 0;
      andares.push({ nome: p.nome, p: p, principal: principal, enlaces: T, lance: lm, porCaixa: porCaixa, caixas: caixas, portas: d.portas, panels: panels, switches: switches, distrib: distrib, nvr: nvr,
        organizadores: org, dio: dio, u: u, uFinal: uFinal, rack: rack, racks: qRacks, poe: poe, poeDisp: poeDisp, calha: calha, areaCabos: area, fibras: fibras });
      tot.enlaces += T; tot.caixas += caixas; tot.cabo += T * lm; tot.panels += panels; tot.switches += switches; tot.distrib += distrib; tot.nvr += nvr; tot.organizadores += org; tot.racks += qRacks;
      tot.cameras += p.cameras; tot.aps += p.aps; tot.dio += dio; tot.poe += poe; tot.nobreaks += e.nobreak ? qRacks : 0;
      if (fibras) tot.fibra += lbk;
      else if (!temFibra && p.dbk > 0) { tot.caboBk += 2 * lbk; tot.caixasBk += Math.ceil(2 / Math.max(1, Math.floor(305 / lbk))); }
    });
    if (vel > cat.vmax) R.ver("Categoria do cabo suporta a velocidade pretendida", vel, cat.vmax, "Gbit/s", { norma: N, obs: cat.nome });

    /* ---- gravação das câmeras (TB decimais) */
    var tb = tot.cameras * e.bitrate * 1e6 / 8 * 86400 * e.dias * (e.grava / 100) / 1e12;
    if (tot.cameras > 0) {
      R.premissa("Gravação das câmeras", f2(tb) + " TB úteis: " + qtos(tot.cameras, "câmera", "câmeras") + " × " + f1(e.bitrate) + " Mbit/s × " + Math.round(e.dias) + " dias × " + Math.round(e.grava) + " % do tempo", "taxa conforme resolução, codec e cena — conferir na folha da câmera");
      R.premissa("Gravador (NVR)", "com ao menos " + Math.ceil(tot.cameras * (1 + e.reserva / 100) - 1e-9) + " canais e discos para " + f2(tb) + " TB úteis (somar a redundância escolhida)", "");
    }
    R.premissa("Meio físico", cat.nome + " U/UTP, diâmetro usual " + f1(cat.d) + " mm; " + bk.nome + " no backbone", "");
    R.premissa("Encaminhamento", "ocupação máxima de 40 %; caixa de passagem a cada 30 m e em toda curva; raio de curva de 6 vezes o diâmetro do eletroduto (10 vezes acima de 50 mm)", "TIA-569 (a conferir)");
    R.premissa("Energia", "cabos de dados separados dos de força e cruzando-os a 90°", "TIA-569 / NBR 14565 (a conferir)");
    R.premissa("Aterramento", "rack e calhas ligados à barra de aterramento de telecomunicações da sala", "NBR 14565 / TIA-607 (a conferir)");
    R.premissa("Aceitação", "certificar todos os enlaces e identificar tomadas, portas e cabos", "NBR 14565 (a conferir)");
    tot.fibra = Math.ceil(tot.fibra);
    return R.fechar({ assinatura: NativCalc.assinatura(e), e: e, cat: cat, bk: bk, andares: andares, tot: tot, tb: tb, temFibra: temFibra });
  }

  var EleCab = { calcular: calcular, lanceMedio: lanceMedio, CATEGORIAS: CATEGORIAS, BACKBONE: BACKBONE, PADRAO: PADRAO, PAV: PAV };
  global.EleCab = EleCab;
  if (typeof module !== "undefined" && module.exports) module.exports = EleCab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
