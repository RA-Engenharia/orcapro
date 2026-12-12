/* =====================================================================
 * infesgoto.js — REDE COLETORA DE ESGOTO SANITARIO POR GRAVIDADE (INF-7, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.
 *
 * FISICA (conduto livre, escoamento uniforme, secao circular parcialmente cheia). D = diametro interno, y = lamina, theta = angulo CENTRAL do setor molhado (0..2 pi):
 *   y/D = (1 - cos(theta/2)) / 2            A = D^2 (theta - sen theta) / 8        P = D theta / 2        Rh = A/P        T (largura do espelho) = D sen(theta/2)
 *   Manning:  Q = (1/n) A Rh^(2/3) I^(1/2)        (SI; I = declividade do fundo = declividade da linha de energia no escoamento uniforme)
 *   Tensao trativa (tensao de cisalhamento media na parede):  tau = gamma Rh I,  gamma = rho g  (rho = 1000 kg/m3, g = 9,80665 m/s2)
 *   Froude: Fr = V / raiz(g A / T).      Velocidade critica: Vc = kVc raiz(g Rh), com o coeficiente kVc ENTRADA do projetista (nao ha valor assumido aqui).
 * FONTE LIDA: Wikipedia, "Flow in partially full conduits" (acesso 05/12/2026): A = (D^2/4)(t - sen(2t)/2), P = D t, Rh = A/P, com t = theta/2 (a pagina cita Chow, Open Channel Hydraulics, 1959, p. 134;
 * o livro NAO foi lido). As formulas sao geometria exata, conferidas a mao no teste (tools/test-infesgoto.js). Manning (1/n A R^(2/3) I^(1/2)) e a equacao classica; a tensao trativa e a definicao fisica.
 * CRITERIOS E COEFICIENTES (tensao trativa minima, lamina maxima y/D, declividade minima, diametro minimo, vazao minima de calculo, K1 e K2, coeficiente de retorno, taxa de infiltracao, consumo per capita,
 * recobrimento minimo, coeficiente da velocidade critica, altura de queda): sao ENTRADA do projetista, com campo de fonte e pendencia. A NBR 9649:1986 e a NBR 14486:2000 ESTAO na biblioteca de normas da RA
 * como COPIA DE CONSULTA, NAO licenciada: js/infesgototabelas.js traz PRESETS (so numero e citacao, o texto da norma nao entra no programa) que preenchem os campos quando o usuario clica; todos seguem editaveis e
 * levam a ressalva "valor conferido no texto da NBR xxxx:aaaa (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar)".
 * VAZAO (NBR 9649:1986 A-4.6.1 e A-4.7.1): Qi = Pi qi C K2 + I + SQci  (NAO inclui K1) ; Qf = Pf qf C K1 K2 + I + SQcf.
 *
 * REDE: ramificada (arvore) orientada pelo sentido do escoamento: cada PV tem no maximo UM trecho de saida; o no sem saida e o exutorio. Contribuicoes acumuladas de montante para jusante pela topologia.
 *   NO:     { id, tipo: "pv"|"til"|"tl"|"exutorio", x, z, cota (terreno), popIni, popFim, qConc (L/s), profInicial (m, so PV de cabeceira), cotaFundoSaida (m, fixa) }
 *   TRECHO: { id, de, para, comp (m; padrao = distancia em planta), diam (mm interno), n (Manning), decl (m/m), material, popIni, popFim | lotes | densIni, densFim (hab/m) | taxaLinIni, taxaLinFim (L/s.m) }
 *   OPCOES: { perCapita (L/hab.dia), retorno, k1, k2, k2Ini, infiltracao (L/s.km), qMin (L/s), habEconIni, habEconFim, densIni, densFim, concordancia: "geratriz"|"lamina"|"coroa", perdaPV (m), espParede (m) }
 *   CRITERIO: { tauMin (Pa), yDmax, yDmaxVc, declMin, velMax, diamMin (mm), recobMin (m), recobMinVia, recobMinPasseio (m; o trecho escolhe com assentamento: "via"|"passeio"), kVc, alturaQueda (m), degrauTabela { DN: m }, fonte }
 * VAZAO DO TRECHO: no fim do trecho (inclui a contribuicao do proprio trecho), Q = Qdomestica + Qinfiltracao + Qconcentradas, com Qdom(fim) = P q C K1 K2 / 86400 e Qdom(inicio) = P q C K2 / 86400 (sem K1), (+ contribuicao linear direta);
 *   dois momentos (inicio e fim de plano). Q de calculo = max(Q, qMin).
 * ===================================================================== */
(function (global) {
  "use strict";
  var PI = Math.PI, G = 9.80665, RHO = 1000, GAMMA = RHO * G;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ---------------------------------------------------------------- secao circular parcialmente cheia */
  function geo(D, yD) {
    yD = Math.max(0, Math.min(1, yD));
    var th = 2 * Math.acos(1 - 2 * yD), A = D * D * (th - Math.sin(th)) / 8, P = D * th / 2;
    return { theta: th, yD: yD, y: yD * D, A: A, P: P, R: P > 0 ? A / P : 0, T: D * Math.sin(th / 2) };
  }
  function qManning(D, n, I, yD) { var g = geo(D, yD); return g.A > 0 ? g.A * Math.pow(g.R, 2 / 3) * Math.sqrt(I) / n : 0; }
  /* y/D em que a vazao de Manning e maxima (a vazao CAI um pouco entre esse ponto e a secao plena) — so depende da forma */
  var YD_QMAX = (function () {
    var a = 0.5, b = 1, i, c1, c2, f = function (y) { return qManning(1, 1, 1, y); };
    for (i = 0; i < 200; i++) { c1 = a + (b - a) / 3; c2 = b - (b - a) / 3; if (f(c1) < f(c2)) a = c1; else b = c2; }
    return (a + b) / 2;
  })();
  /* lamina de escoamento uniforme para a vazao Q (m3/s). Q acima da maxima possivel em conduto livre: sobrecarga (conduto em pressao). */
  function lamina(D, n, I, Q) {
    var Qmax = qManning(D, n, I, YD_QMAX), Qf = qManning(D, n, I, 1);
    if (!(Q > 0)) return { yD: 0, sobrecarga: false, Qf: Qf, Qmax: Qmax };
    if (Q > Qmax * (1 + 1e-12)) return { yD: 1, sobrecarga: true, Qf: Qf, Qmax: Qmax };
    var lo = 0, hi = YD_QMAX, m, k;
    for (k = 0; k < 200; k++) { m = (lo + hi) / 2; if (qManning(D, n, I, m) < Q) lo = m; else hi = m; }
    return { yD: (lo + hi) / 2, sobrecarga: false, Qf: Qf, Qmax: Qmax };
  }
  /* estado hidraulico completo (D em m) */
  function estado(D, n, I, Q, kVc) {
    var l = lamina(D, n, I, Q), g = geo(D, l.yD), V = g.A > 0 ? Q / g.A : 0, Rh = g.R;
    var o = { Q: Q, yD: l.yD, y: g.y, A: g.A, Rh: Rh, T: g.T, V: V, tau: GAMMA * Rh * I, Fr: g.T > 0 && g.A > 0 ? V / Math.sqrt(G * g.A / g.T) : null, sobrecarga: l.sobrecarga, Qplena: l.Qf, Qmax: l.Qmax, Vc: null };
    if (kVc != null && isFinite(kVc) && kVc > 0) o.Vc = kVc * Math.sqrt(G * Rh);
    return o;
  }
  /* declividade que da y/D alvo para a vazao Q (Manning invertido) */
  function declParaLamina(D, n, Q, yD) { var g = geo(D, yD); if (!(g.A > 0)) return null; var t = Q * n / (g.A * Math.pow(g.R, 2 / 3)); return t * t; }
  /* menor declividade (>= i0) com tau >= tauMin para a vazao Q; null se nao alcanca ate iMax */
  function declParaTensao(D, n, Q, tauMin, i0, iMax) {
    function t(I) { return estado(D, n, I, Q, null).tau; }
    if (t(i0) >= tauMin) return i0;
    if (!(t(iMax) >= tauMin)) return null;
    var lo = i0, hi = iMax, k, m;
    for (k = 0; k < 200; k++) { m = (lo + hi) / 2; if (t(m) < tauMin) lo = m; else hi = m; }
    return hi;
  }

  /* ---------------------------------------------------------------- validacao e topologia */
  function normalizar(m) {
    var erros = [], nos = arr(m && m.nos), tr = arr(m && m.trechos), ix = {}, i, k;
    if (!nos.length) erros.push("Rede sem PVs.");
    if (!tr.length) erros.push("Rede sem trechos.");
    nos.forEach(function (n, j) { var id = String(n.id); if (ix[id] != null) erros.push("PV repetido: " + id); ix[id] = j; });
    var saida = {}, entra = {}, vt = {};
    nos.forEach(function (n) { entra[String(n.id)] = []; });
    tr.forEach(function (t) {
      var id = String(t.id);
      if (vt[id]) erros.push("Trecho repetido: " + id); vt[id] = 1;
      if (ix[String(t.de)] == null || ix[String(t.para)] == null) { erros.push("Trecho " + id + " liga PV inexistente."); return; }
      if (String(t.de) === String(t.para)) { erros.push("Trecho " + id + " liga o PV a ele mesmo."); return; }
      if (saida[String(t.de)]) erros.push("PV " + t.de + " tem dois trechos de saida (" + saida[String(t.de)] + " e " + id + "): a rede e ramificada, um so trecho sai de cada PV.");
      else saida[String(t.de)] = id;
      entra[String(t.para)].push(id);
      if (!(num(t.diam, 0) > 0)) erros.push("Trecho " + id + " sem diametro.");
      if (!(num(t.n, 0) > 0)) erros.push("Trecho " + id + " sem coeficiente de Manning n (informar com a fonte).");
      if (!fin(num(t.decl, NaN)) || !(num(t.decl, 0) > 0)) erros.push("Trecho " + id + " sem declividade (use o dimensionamento assistido ou informe).");
    });
    nos.forEach(function (n) { if (!fin(num(n.cota, NaN))) erros.push("PV " + n.id + " sem cota do terreno."); if (!fin(num(n.x, NaN)) || !fin(num(n.z, NaN))) erros.push("PV " + n.id + " sem posicao."); });
    /* ordem topologica (Kahn) */
    var ind = {}, ordem = [], fila = [], porId = {};
    tr.forEach(function (t) { porId[String(t.id)] = t; });
    nos.forEach(function (n) { ind[String(n.id)] = entra[String(n.id)].length; });
    nos.forEach(function (n) { if (ind[String(n.id)] === 0) fila.push(String(n.id)); });
    while (fila.length) { var u = fila.shift(); ordem.push(u); var ts = saida[u]; if (ts) { var v = String(porId[ts].para); ind[v]--; if (ind[v] === 0) fila.push(v); } }
    if (ordem.length !== nos.length && !erros.length) erros.push("A rede tem laco (ciclo): o esgoto por gravidade e uma arvore sem circuito fechado.");
    return { ok: erros.length === 0, erros: erros, ix: ix, saida: saida, entra: entra, ordem: ordem, porId: porId };
  }

  function comprimento(t, a, b) { var c = num(t.comp, NaN); if (fin(c) && c > 0) return c; var dx = b.x - a.x, dz = b.z - a.z; return Math.sqrt(dx * dx + dz * dz); }

  /* ---------------------------------------------------------------- calculo */
  /* INF-NBR: recobrimento minimo do trecho. NBR 9649:1986 5.2.8: 0,90 m na via de trafego, 0,65 m no passeio. O trecho pode trazer `assentamento: "via" | "passeio"`; sem ele (ou sem o campo
   * especifico no criterio) vale o recobMin geral. */
  function recobDoTrecho(c, t) {
    var a = t && t.assentamento, v = null;
    if (a === "passeio") v = num(c.recobMinPasseio, null); else if (a === "via") v = num(c.recobMinVia, null);
    return v != null ? v : num(c.recobMin, null);
  }
  /* degrau a partir do qual ha tubo de queda: tabela por DN do efluente (NBR 14486:2000 tab. 2, criterio.degrauTabela = { "100": 0.58, ... }) quando existir para o DN; senao alturaQueda */
  function limiteDegrau(c, dnEfluente) {
    var tb = c && c.degrauTabela;
    if (tb && dnEfluente != null) { var v = num(tb[String(Math.round(dnEfluente))], null); if (v != null) return v; }
    return num(c.alturaQueda, null);
  }

  function calcular(m) {
    var N = normalizar(m);
    if (!N.ok) return { ok: false, motivo: N.erros[0], erros: N.erros };
    var o = m.opcoes || {}, c = m.criterio || {}, nos = arr(m.nos), tr = arr(m.trechos), pend = [], avisos = [], i, k;
    var perCap = num(o.perCapita, null), ret = num(o.retorno, null), k1 = num(o.k1, null), k2 = num(o.k2, null), k2i = num(o.k2Ini, k2), inf = num(o.infiltracao, null), qMin = num(o.qMin, null);
    var perCapI = num(o.perCapitaIni, perCap), perCapF = num(o.perCapitaFim, perCap);   /* NBR 9649 A-2.5.1/A-2.5.2: consumo efetivo inicial e final (qi, qf) */
    var regra = o.concordancia === "lamina" || o.concordancia === "coroa" || o.concordancia === "geratriz" ? o.concordancia : null;
    var perdaPV = Math.max(0, num(o.perdaPV, 0)), esp = Math.max(0, num(o.espParede, 0));
    /* pendencias de entrada */
    function pedir(v, rot) { if (v == null) pend.push("Informar " + rot + " (NBR 9649 / concessionaria)."); }
    pedir(inf, "a taxa de infiltracao (L/s.km)"); pedir(qMin, "a vazao minima de calculo (L/s)");
    ["tauMin", "yDmax", "declMin", "diamMin", "recobMin"].forEach(function (kc) { if (num(c[kc], null) == null) pend.push("Informar o criterio " + ROTULO[kc] + " (NBR 9649 / concessionaria)."); });
    if (!regra) pend.push("Informar a regra de concordancia dos PVs (geratriz inferior, lamina ou geratriz superior): calculo provisorio pela geratriz inferior.");
    if (!c.fonte || !String(c.fonte).trim()) pend.push("Informar a FONTE dos criterios (norma, edicao e item, ou documento da concessionaria).");
    if (!regra) regra = "geratriz";
    var usaPop = false;
    /* contribuicoes proprias */
    var proprio = {}; /* por trecho */
    tr.forEach(function (t) {
      var a = nos[N.ix[String(t.de)]], b = nos[N.ix[String(t.para)]], L = comprimento(t, a, b), pi = 0, pf = 0, qi = 0, qf = 0;
      if (num(t.popIni, null) != null || num(t.popFim, null) != null) { pi = num(t.popIni, 0); pf = num(t.popFim, num(t.popIni, 0)); }
      else if (num(t.lotes, null) != null) { var hi = num(o.habEconIni, null), hf = num(o.habEconFim, null); if (hi == null || hf == null) { pend.push("Trecho " + t.id + " tem lotes: informar habitantes por economia (inicio e fim de plano)."); hi = 0; hf = 0; } pi = t.lotes * hi; pf = t.lotes * hf; }
      else if (num(t.densIni, null) != null || num(t.densFim, null) != null) { pi = num(t.densIni, 0) * L; pf = num(t.densFim, num(t.densIni, 0)) * L; }
      if (num(t.taxaLinIni, null) != null || num(t.taxaLinFim, null) != null) { qi = num(t.taxaLinIni, 0) * L; qf = num(t.taxaLinFim, num(t.taxaLinIni, 0)) * L; }
      if (pi > 0 || pf > 0) usaPop = true;
      proprio[String(t.id)] = { L: L, popIni: pi, popFim: pf, qDirIni: qi, qDirFim: qf };
    });
    nos.forEach(function (n) { if (num(n.popIni, 0) > 0 || num(n.popFim, 0) > 0) usaPop = true; });
    if (usaPop) {
      var falta = []; [["perCapita (ou perCapitaIni e perCapitaFim)", perCapI == null || perCapF == null ? null : 1], ["retorno", ret], ["k1", k1], ["k2", k2]].forEach(function (p) { if (p[1] == null) falta.push(p[0]); });
      if (falta.length) return { ok: false, motivo: "Ha populacao contribuinte: informar " + falta.join(", ") + " (consumo per capita, coeficiente de retorno, K1 e K2: NBR 9649 / concessionaria).", erros: ["faltam coeficientes: " + falta.join(", ")], pendencias: pend };
    }
    /* acumulacao de montante para jusante */
    var accNo = {}, accT = {};
    function vazio() { return { popIni: 0, popFim: 0, qDirIni: 0, qDirFim: 0, L: 0, qConcIni: 0, qConcFim: 0 }; }
    N.ordem.forEach(function (id) {
      var n = nos[N.ix[id]], A = vazio();
      A.popIni += num(n.popIni, 0); A.popFim += num(n.popFim, num(n.popIni, 0));
      var qc = num(n.qConc, 0); A.qConcIni += num(n.qConcIni, qc); A.qConcFim += num(n.qConcFim, qc);
      N.entra[id].forEach(function (tid) { var e = accT[tid]; ["popIni", "popFim", "qDirIni", "qDirFim", "L", "qConcIni", "qConcFim"].forEach(function (f) { A[f] += e[f]; }); });
      accNo[id] = A;
      var ts = N.saida[id];
      if (ts) { var p = proprio[ts], T = {}; ["popIni", "popFim", "qDirIni", "qDirFim", "L", "qConcIni", "qConcFim"].forEach(function (f) { T[f] = A[f]; }); T.popIni += p.popIni; T.popFim += p.popFim; T.qDirIni += p.qDirIni; T.qDirFim += p.qDirFim; T.L += p.L; accT[ts] = T; }
    });
    /* hidraulica de cada trecho (independe das cotas) */
    var res = {}, lista = [];
    tr.forEach(function (t) {
      var id = String(t.id), T = accT[id], p = proprio[id], D = num(t.diam, 0) / 1000, n = Number(t.n), I = Number(t.decl);
      var domI = usaPop ? T.popIni * perCapI * ret * k2i / 86400 : 0, domF = usaPop ? T.popFim * perCapF * ret * k1 * k2 / 86400 : 0;
      var infL = (inf == null ? 0 : inf) * T.L / 1000;
      var qIni = domI + T.qDirIni + infL + T.qConcIni, qFim = domF + T.qDirFim + infL + T.qConcFim;
      var qcI = qMin != null ? Math.max(qIni, qMin) : qIni, qcF = qMin != null ? Math.max(qFim, qMin) : qFim;
      var hI = estado(D, n, I, qcI / 1000, num(c.kVc, null)), hF = estado(D, n, I, qcF / 1000, num(c.kVc, null));
      var r = { id: id, de: String(t.de), para: String(t.para), comp: p.L, diam: num(t.diam, 0), n: n, decl: I, material: t.material || "", assentamento: t.assentamento || "", popAcumIni: T.popIni, popAcumFim: T.popFim, extensaoAcum: T.L,
        qDomIni: domI + T.qDirIni, qDomFim: domF + T.qDirFim, qInf: infL, qConcIni: T.qConcIni, qConcFim: T.qConcFim, qBrutoIni: qIni, qBrutoFim: qFim, qIni: qcI, qFim: qcF, usouQMin: qMin != null && (qIni < qMin || qFim < qMin), hIni: hI, hFim: hF, violacoes: [], aviso: [] };
      res[id] = r; lista.push(r);
    });
    /* cotas de fundo, na ordem topologica */
    var noRes = {}, listaNos = [];
    N.ordem.forEach(function (id) {
      var n = nos[N.ix[id]], ent = N.entra[id].map(function (tid) { return res[tid]; }), ts = N.saida[id], out = ts ? res[ts] : null, Cout = null, origem = "", dep = null;
      var Do = out ? out.diam / 1000 : null, yo = out ? out.hFim.y : 0;
      if (fin(num(n.cotaFundoSaida, NaN))) { Cout = Number(n.cotaFundoSaida); origem = "fixada"; }
      else if (!ent.length) {
        if (fin(num(n.profInicial, NaN))) { Cout = n.cota - Number(n.profInicial); origem = "profundidade informada"; }
        else if (out && recobDoTrecho(c, out) != null) { Cout = n.cota - recobDoTrecho(c, out) - Do - esp; origem = "recobrimento minimo"; }
        else { pend.push("PV " + id + " de cabeceira sem profundidade: informar a profundidade inicial ou o recobrimento minimo."); Cout = n.cota - (Do || 0.2) - 0.9; origem = "PROVISORIO (sem criterio)"; }
      } else {
        var cd = ent.map(function (e) { return noRes[e.de].cotaFundoSaida - e.decl * e.comp; });
        var base = Math.min.apply(null, cd);
        if (regra === "lamina" && out) { var w = Math.min.apply(null, ent.map(function (e, q) { return cd[q] + e.hFim.y; })); base = Math.min(base, w - yo); }
        else if (regra === "coroa" && out) { var cr = Math.min.apply(null, ent.map(function (e, q) { return cd[q] + e.diam / 1000; })); base = Math.min(base, cr - Do); }
        Cout = base - perdaPV; origem = "concordancia: " + regra;
      }
      var info = { id: id, tipo: n.tipo || "pv", x: n.x, z: n.z, cota: Number(n.cota), cotaFundoSaida: Cout, origem: origem, profundidade: Number(n.cota) - Cout, degraus: [], entrantes: ent.map(function (e) { return e.id; }), saida: ts || null, qFimTotal: out ? out.qFim : null };
      noRes[id] = info; listaNos.push(info);
      ent.forEach(function (e) {
        var cdE = noRes[e.de].cotaFundoSaida - e.decl * e.comp, step = cdE - Cout;
        if (step < -1e-6) { avisos.push("PV " + id + ": o fundo de saida (" + Cout.toFixed(3) + ") fica ACIMA do fundo de chegada do trecho " + e.id + " (" + cdE.toFixed(3) + "): contra-declive."); e.violacoes.push("contra-declive no PV " + id); }
        var lq = limiteDegrau(c, out ? out.diam : null);
        info.degraus.push({ trecho: e.id, altura: Math.max(0, step), tuboQueda: lq != null ? step > lq + 1e-9 : false, limite: lq });
      });
      /* NBR 9649:1986 5.1.7 (remanso): NA na saida do PV acima de qualquer NA de entrada pede a verificacao da influencia a montante (fim de plano, regime uniforme) */
      if (out && ent.length) {
        var naOut = Cout + out.hFim.y;
        ent.forEach(function (e) {
          var cdE2 = noRes[e.de].cotaFundoSaida - e.decl * e.comp, naIn = cdE2 + e.hFim.y;
          if (naOut > naIn + 1e-6) { var mr = "PV " + id + ": remanso (NBR 9649:1986 5.1.7): o nivel d'agua de saida (" + naOut.toFixed(3) + " m) fica acima do de chegada do trecho " + e.id + " (" + naIn.toFixed(3) + " m); verificar a influencia do remanso a montante."; avisos.push(mr); e.aviso.push(mr); info.remanso = true; }
        });
      }
      /* PV obrigatorio pela profundidade: NBR 9649:1986 5.2.5 d (TIL, TL e CP so ate 3,00 m) e NBR 14486:2000 6.2.6 (orgaos acessorios acima de 6 m, rede de PVC) */
      if (n.tipo === "til" || n.tipo === "tl") {
        if (info.profundidade >= 3.0 - 1e-9) { avisos.push("PV " + id + " (" + n.tipo.toUpperCase() + "): profundidade " + info.profundidade.toFixed(2) + " m; a NBR 9649:1986 (5.2.5 d) exige poco de visita (PV) a partir de 3,00 m" + (info.profundidade > 6 ? " e a NBR 14486:2000 (6.2.6) acima de 6 m (rede de PVC)" : "") + "."); info.pvObrigatorio = true; }
      }
      if (out) { out.cotaFundoMont = Cout; out.cotaFundoJus = Cout - out.decl * out.comp; }
    });
    /* cotas e verificacoes de cada trecho */
    var recobMin = num(c.recobMin, null), tauMin = num(c.tauMin, null), yDmax = num(c.yDmax, null), yDmaxVc = num(c.yDmaxVc, null), declMin = num(c.declMin, null), velMax = num(c.velMax, null), diamMin = num(c.diamMin, null);
    lista.forEach(function (r) {
      var a = noRes[r.de], b = noRes[r.para], D = r.diam / 1000;
      r.cotaTerrenoMont = a.cota; r.cotaTerrenoJus = b.cota;
      r.recobMont = a.cota - (r.cotaFundoMont + D + esp); r.recobJus = b.cota - (r.cotaFundoJus + D + esp);
      r.profMont = a.cota - r.cotaFundoMont; r.profJus = b.cota - r.cotaFundoJus;
      r.ldTerreno = r.comp > 0 ? (a.cota - b.cota) / r.comp : null;
      r.aguaJus = r.cotaFundoJus + r.hFim.y;
      var h = r.hFim;
      if (tauMin != null && r.hIni.tau < tauMin - 1e-9) r.violacoes.push("tensao trativa " + r.hIni.tau.toFixed(3) + " Pa (inicio de plano) abaixo de " + tauMin);
      var lim = yDmax; if (h.Vc != null && h.V > h.Vc && yDmaxVc != null) lim = yDmaxVc;
      if (lim != null && h.yD > lim + 1e-9) r.violacoes.push("lamina y/D " + h.yD.toFixed(3) + " (fim de plano) acima de " + lim + (lim === yDmaxVc && lim !== yDmax ? " (velocidade acima da critica)" : ""));
      if (h.sobrecarga) r.violacoes.push("conduto sem capacidade em escoamento livre (Q maior que a maxima do tubo)");
      if (velMax != null && h.V > velMax + 1e-9) r.violacoes.push("velocidade " + h.V.toFixed(2) + " m/s acima de " + velMax);
      if (diamMin != null && r.diam < diamMin - 1e-9) r.violacoes.push("diametro " + r.diam + " mm abaixo do minimo " + diamMin);
      if (declMin != null && r.decl < declMin - 1e-12) r.violacoes.push("declividade " + r.decl + " abaixo do minimo " + declMin);
      var recobT = recobDoTrecho(c, r);
      if (recobT != null && Math.min(r.recobMont, r.recobJus) < recobT - 1e-6) r.violacoes.push("recobrimento " + Math.min(r.recobMont, r.recobJus).toFixed(2) + " m abaixo do minimo " + recobT + (r.assentamento ? " (" + r.assentamento + ")" : ""));
      r.fora = r.violacoes.length > 0;
    });
    var Ltot = lista.reduce(function (s, r) { return s + r.comp; }, 0);
    return { ok: true, erros: [], pendencias: pend, avisos: avisos, ordem: N.ordem, regra: regra, usaPop: usaPop, trechos: res, nos: noRes, listaTrechos: lista, listaNos: listaNos, extensaoTotal: Ltot,
      exutorios: listaNos.filter(function (x) { return !x.saida; }).map(function (x) { return x.id; }), foraCriterio: lista.filter(function (r) { return r.fora; }).map(function (r) { return r.id; }) };
  }

  /* ---------------------------------------------------------------- coletores, perfil e planilha (usados pela tela, pelas pranchas e pelo memorial) */
  /* COLETORES: o principal de cada exutorio (o caminho de MAIOR extensao ate a cabeceira) e, depois, cada ramal que chega a um PV de coletor ja listado. Cada coletor: { id, nos:[ids de montante a jusante], trechos:[ids] } */
  function coletores(res) {
    var out = [], cobertos = {}, lu = {}, entra = {}, tr = res.trechos;
    res.listaNos.forEach(function (n) { entra[n.id] = n.entrantes.slice(); });
    res.ordem.forEach(function (id) { var mx = 0; entra[id].forEach(function (tid) { var t = tr[tid]; mx = Math.max(mx, lu[t.de] + t.comp); }); lu[id] = mx; });
    function cadeia(noFinal, soNaoCobertos) {   /* de jusante para montante, seguindo o entrante de maior extensao */
      var nos = [noFinal], ts = [], atual = noFinal;
      for (;;) {
        var best = null, bv = -1;
        entra[atual].forEach(function (tid) { if (soNaoCobertos && cobertos[tid]) return; var t = tr[tid], v = lu[t.de] + t.comp; if (v > bv) { bv = v; best = t; } });
        if (!best) break; ts.push(best.id); nos.push(best.de); atual = best.de;
      }
      return { nos: nos.reverse(), trechos: ts.reverse() };
    }
    var fila = [];
    res.exutorios.forEach(function (ex) { var c = cadeia(ex, false); if (c.trechos.length) { c.id = "C" + (out.length + 1); out.push(c); c.trechos.forEach(function (t) { cobertos[t] = 1; }); } });
    var mudou = true;
    while (mudou) {
      mudou = false;
      for (var i = 0; i < out.length && !mudou; i++) {
        for (var k = 0; k < out[i].nos.length && !mudou; k++) {
          var nid = out[i].nos[k];
          for (var q = 0; q < entra[nid].length; q++) {
            var tid = entra[nid][q]; if (cobertos[tid]) continue;
            var t = tr[tid], c = cadeia(t.de, true); c.nos.push(nid); c.trechos.push(tid); c.id = "C" + (out.length + 1); c.ramalDe = out[i].id; out.push(c);
            c.trechos.forEach(function (x) { cobertos[x] = 1; }); mudou = true; break;
          }
        }
      }
    }
    return out;
  }
  /* PERFIL de um coletor: pontos de terreno (de metro em metro, ate `passo`), fundo e topo do tubo em cada PV, e as estacas dos PVs. terreno(x,z) opcional (senao, interpola as cotas dos PVs) */
  function perfil(res, ids, terreno, passo) {
    passo = passo || 2; var pts = [], pvs = [], s = 0, i, k;
    for (i = 0; i < ids.nos.length; i++) {
      var n = res.nos[ids.nos[i]], t = i < ids.trechos.length ? res.trechos[ids.trechos[i]] : null, tAnt = i > 0 ? res.trechos[ids.trechos[i - 1]] : null;
      pvs.push({ id: n.id, s: s, cota: n.cota, fundoSaida: n.cotaFundoSaida, fundoChegada: tAnt ? tAnt.cotaFundoJus : null, prof: n.profundidade, tipo: n.tipo });
      if (t) {
        var a = n, b = res.nos[t.para], ns = Math.max(1, Math.ceil(t.comp / passo));
        for (k = 0; k < ns; k++) { var f = k / ns, x = a.x + (b.x - a.x) * f, z = a.z + (b.z - a.z) * f, ty = typeof terreno === "function" ? terreno(x, z) : null; if (ty == null) ty = a.cota + (b.cota - a.cota) * f; pts.push({ s: s + t.comp * f, terreno: ty, fundo: t.cotaFundoMont + (t.cotaFundoJus - t.cotaFundoMont) * f, topo: t.cotaFundoMont + (t.cotaFundoJus - t.cotaFundoMont) * f + t.diam / 1000 }); }
        s += t.comp;
      }
    }
    var ult = res.nos[ids.nos[ids.nos.length - 1]]; pts.push({ s: s, terreno: ult.cota, fundo: ids.trechos.length ? res.trechos[ids.trechos[ids.trechos.length - 1]].cotaFundoJus : ult.cotaFundoSaida, topo: (ids.trechos.length ? res.trechos[ids.trechos[ids.trechos.length - 1]].cotaFundoJus + res.trechos[ids.trechos[ids.trechos.length - 1]].diam / 1000 : ult.cotaFundoSaida) });
    return { pts: pts, pvs: pvs, extensao: s };
  }
  function f2(v, c) { return v == null || !isFinite(v) ? "" : (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  /* PLANILHA DE CALCULO no formato usual de projeto: uma linha por trecho */
  function planilha(res) {
    var cab = ["Trecho", "PV mont.", "PV jus.", "Ext. (m)", "Decl. (m/m)", "DN (mm)", "n", "Pop. ini.", "Pop. fim", "Q ini. (L/s)", "Q fim (L/s)", "y/D ini.", "y/D fim", "V ini. (m/s)", "V fim (m/s)", "Tensao ini. (Pa)", "Tensao fim (Pa)", "CT mont. (m)", "CT jus. (m)", "CF mont. (m)", "CF jus. (m)", "Prof. mont. (m)", "Prof. jus. (m)", "Recob. mont. (m)", "Recob. jus. (m)", "Degrau no PV jus. (m)", "Situacao"];
    var linhas = res.listaTrechos.map(function (r) {
      var nj = res.nos[r.para], dg = nj.degraus.filter(function (d) { return d.trecho === r.id; })[0];
      return [r.id, r.de, r.para, f2(r.comp, 2), f2(r.decl, 5), f2(r.diam, 0), f2(r.n, 3), f2(r.popAcumIni, 0), f2(r.popAcumFim, 0), f2(r.qIni, 2), f2(r.qFim, 2), f2(r.hIni.yD, 3), f2(r.hFim.yD, 3), f2(r.hIni.V, 2), f2(r.hFim.V, 2), f2(r.hIni.tau, 2), f2(r.hFim.tau, 2),
        f2(r.cotaTerrenoMont, 3), f2(r.cotaTerrenoJus, 3), f2(r.cotaFundoMont, 3), f2(r.cotaFundoJus, 3), f2(r.profMont, 2), f2(r.profJus, 2), f2(r.recobMont, 2), f2(r.recobJus, 2), dg ? f2(dg.altura, 2) + (dg.tuboQueda ? " (tubo de queda)" : "") : "", r.fora ? "FORA: " + r.violacoes.join("; ") : "ok"];
    });
    return { cab: cab, linhas: linhas };
  }
  function csv(res) {
    var p = planilha(res), q = function (v) { v = String(v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return "﻿" + [p.cab].concat(p.linhas).map(function (l) { return l.map(q).join(";"); }).join("\r\n") + "\r\n";
  }
  var ROTULO = { tauMin: "tensao trativa minima (Pa)", yDmax: "lamina maxima y/D", declMin: "declividade minima (m/m)", diamMin: "diametro minimo (mm)", recobMin: "recobrimento minimo (m)" };

  var Esg = { VERSAO: 1, G: G, GAMMA: GAMMA, YD_QMAX: YD_QMAX, geo: geo, qManning: qManning, lamina: lamina, estado: estado, declParaLamina: declParaLamina, declParaTensao: declParaTensao, normalizar: normalizar, calcular: calcular, recobDoTrecho: recobDoTrecho, limiteDegrau: limiteDegrau, comprimento: comprimento, coletores: coletores, perfil: perfil, planilha: planilha, csv: csv };
  global.InfEsgoto = Esg;
  if (typeof module !== "undefined" && module.exports) module.exports = Esg;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
