/* =====================================================================
 * infdrengaleria.js - GALERIA DE AGUAS PLUVIAIS POR GRAVIDADE (INF-6, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.   global InfDrenGaleria
 * Segue o esgoto (js/infesgoto.js): rede ramificada (arvore), secao circular parcialmente cheia (Manning, mesma geometria de InfEsgoto) e secao retangular/celular
 * (A = B y, P = B + 2y, T = B), concordancia dos PVs, recobrimento, degraus. O resultado tem a MESMA FORMA de InfEsgoto.calcular (listaTrechos, listaNos, trechos/nos, ordem, exutorios,
 * foraCriterio, cotaFundoMont/Jus, hFim.y...), entao InfEsgoto.coletores / InfEsgoto.perfil e a vista de rede servem tambem para a galeria.
 * VAZAO (metodo racional pela planilha de galerias, IPR-724 p. 295-301; HEC-22 eq. 4.1 p. 23):  Q = (sum C A) i(tc) / 360   (A ha, i mm/h, Q m3/s)
 *   tc do PV de montante = max( tempo de entrada do PV (>= tc minimo), max dos entrantes: tc de montante + L / V )   (V = velocidade no trecho para a vazao de projeto)
 *   coeficiente de distribuicao n = A^-0,15 (A em ha): OPCAO (opcoes.distribuicao), desligado por padrao.
 *   Vazoes concentradas dos PVs (qConc, m3/s) somam-se sem passar pela IDF (ex.: Qi captado pelas bocas de lobo).
 * NO:     { id, tipo: "pv"|"bl"|"cl"|"exutorio", x, z, cota (greide/terreno), areaHa, C, tEntrada (min), qConc (m3/s), profInicial, cotaFundoSaida }
 * TRECHO: { id, de, para, forma: "circular"|"retangular", diam (mm interno) | B, H (m), n, decl, comp, material, travado }
 * OPCOES: { tcMin (min), distribuicao, concordancia: "geratriz"|"lamina"|"coroa", perdaPV (m), espParede (m), nivelJusante (m), margemTerreno (m) }
 * CRITERIO: { velMax, velMin, yDmin, yDmax, diamMin (mm), recobMin (m), fonte }    (criterioPadrao() devolve os da tabela com fonte; o projetista pode trocar)
 * LINHA PIEZOMETRICA SIMPLES: do exutorio para montante; onde a linha de jusante esta acima da geratriz superior (tubo afogado) o gradiente e o do tubo CHEIO (Manning) acumulado;
 *   senao o nivel e o da lamina normal. Nao e remanso gradualmente variado nem perda localizada detalhada (perdaPV e um degrau fixo por PV, entrada do projetista).
 * ===================================================================== */
(function (global) {
  "use strict";
  var G = 9.80665;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function Esg() { return global.InfEsgoto || (typeof require === "function" ? require("./infesgoto.js") : null); }
  function Dren() { return global.InfDren || (typeof require === "function" ? require("./infdren.js") : null); }
  function Tab() { return global.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }

  /* ---------------------------------------------------------------- secao */
  /* sec = { forma, D (m) | B, H (m) };  y em metros */
  function secDe(t) { return String(t.forma) === "retangular" ? { forma: "retangular", B: num(t.B, 0), H: num(t.H, 0), alt: num(t.H, 0) } : { forma: "circular", D: num(t.diam, 0) / 1000, alt: num(t.diam, 0) / 1000 }; }
  function geo(sec, y) {
    if (sec.forma === "retangular") {
      /* ⚠ celula FECHADA: cheia (y >= H) a laje entra no perimetro molhado, P = 2B + 2H (HEC-22/Manning para conduto forcado); como canal aberto (P = B + 2y) a capacidade plena saia ~25 % alta
         (B 2,0 x H 1,5, n 0,015, S 0,003: 7,793 m3/s em vez de 6,227). Abaixo de H e escoamento livre, P = B + 2y. */
      var cheia = y >= sec.H; y = Math.max(0, Math.min(sec.H, y)); var A = sec.B * y, P = cheia ? 2 * sec.B + 2 * sec.H : sec.B + 2 * y; return { y: y, yD: sec.H > 0 ? y / sec.H : 0, A: A, P: P, R: P > 0 ? A / P : 0, T: sec.B }; }
    var g = Esg().geo(sec.D, y / sec.D); return g;
  }
  function qUnif(sec, n, I, y) { var g = geo(sec, y); return g.A > 0 ? g.A * Math.pow(g.R, 2 / 3) * Math.sqrt(I) / n : 0; }
  /* celula: a capacidade em escoamento livre para ABAIXO da laje, na lamina yDmax do padrao do criterio (IPR-724 6.5); em y = H a secao ja e fechada (P = 2B + 2H) e Qmax seria a de conduto forcado */
  function yMaxLivre(sec) { return sec.forma === "retangular" ? sec.H * (num(sec.yDmax, NaN) > 0 && num(sec.yDmax, NaN) < 1 ? num(sec.yDmax, 0.85) : Tab().dados.criterioGaleria.yDmax.valor) : Esg().YD_QMAX * sec.D; }
  /* estado em escoamento uniforme para a vazao Q (m3/s). Acima da capacidade em conduto livre: sobrecarga (tubo cheio, V = Q/A) */
  function estado(sec, n, I, Q) {
    var ym = yMaxLivre(sec), Qm = qUnif(sec, n, I, ym), Qf = qUnif(sec, n, I, sec.alt), y, g, sobre = false;
    if (!(Q > 0)) { y = 0; }
    else if (Q > Qm * (1 + 1e-12)) { y = sec.alt; sobre = true; }
    else { var lo = 0, hi = ym, k; for (k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (qUnif(sec, n, I, m) < Q) lo = m; else hi = m; } y = (lo + hi) / 2; }
    g = geo(sec, y);
    var V = g.A > 0 ? Q / g.A : 0;
    return { Q: Q, y: g.y, yD: sec.alt > 0 ? g.y / sec.alt : 0, A: g.A, Rh: g.R, T: g.T, V: V, Fr: g.T > 0 && g.A > 0 ? V / Math.sqrt(G * g.A / g.T) : null, sobrecarga: sobre, Qplena: Qf, Qmax: Qm };
  }
  /* declividade que da lamina yD (fracao da altura) para a vazao Q */
  function declParaLamina(sec, n, Q, yD) { var g = geo(sec, yD * sec.alt); if (!(g.A > 0)) return null; var t = Q * n / (g.A * Math.pow(g.R, 2 / 3)); return t * t; }
  /* menor declividade em [i0,iMax] em que fn(I) >= alvo (fn crescente em I); null se nao alcanca */
  function declParaMonotona(fn, alvo, i0, iMax) {
    if (fn(i0) >= alvo) return i0; if (!(fn(iMax) >= alvo)) return null;
    var lo = i0, hi = iMax, k; for (k = 0; k < 200; k++) { var m = (lo + hi) / 2; if (fn(m) < alvo) lo = m; else hi = m; } return hi;
  }
  /* declividade do tubo CHEIO para a vazao Q (gradiente da linha piezometrica em conduto forcado, Manning) */
  function gradienteCheio(sec, n, Q) { var g = geo(sec, sec.alt), t = Q * n / (g.A * Math.pow(g.R, 2 / 3)); return t * t; }

  function criterioPadrao() {
    var c = Tab().dados.criterioGaleria;
    return { velMax: c.velMax.valor, velMin: c.velMin.valor, yDmin: c.yDmin.valor, yDmax: c.yDmax.valor, diamMin: c.diamMin.valor, recobMin: c.recobMin.valor, tcMin: c.tcMin.valor, fonte: "DNIT IPR-724 (2006) 6.5, p. 297-301 (criterios da galeria urbana)" };
  }

  /* ---------------------------------------------------------------- topologia (mesma regra do esgoto: arvore, um trecho de saida por no) */
  function normalizar(m) {
    var erros = [], nos = arr(m && m.nos), tr = arr(m && m.trechos), ix = {}, saida = {}, entra = {}, vt = {};
    if (!nos.length) erros.push("Galeria sem PVs."); if (!tr.length) erros.push("Galeria sem trechos.");
    nos.forEach(function (n, j) { var id = String(n.id); if (ix[id] != null) erros.push("PV repetido: " + id); ix[id] = j; entra[id] = []; });
    tr.forEach(function (t) {
      var id = String(t.id); if (vt[id]) erros.push("Trecho repetido: " + id); vt[id] = 1;
      if (ix[String(t.de)] == null || ix[String(t.para)] == null) { erros.push("Trecho " + id + " liga PV inexistente."); return; }
      if (String(t.de) === String(t.para)) { erros.push("Trecho " + id + " liga o PV a ele mesmo."); return; }
      if (saida[String(t.de)]) erros.push("PV " + t.de + " tem dois trechos de saida: a galeria e ramificada."); else saida[String(t.de)] = id;
      entra[String(t.para)].push(id);
      var sc = secDe(t);
      if (sc.forma === "retangular" ? !(sc.B > 0 && sc.H > 0) : !(sc.D > 0)) erros.push("Trecho " + id + " sem dimensao da secao.");
      if (!(num(t.n, 0) > 0)) erros.push("Trecho " + id + " sem Manning n (informar com a fonte: IPR-724 Tabela 50 / HEC-22 Tabela 4.4).");
      if (!(num(t.decl, 0) > 0)) erros.push("Trecho " + id + " sem declividade (use o dimensionamento assistido ou informe).");
    });
    nos.forEach(function (n) { if (!fin(num(n.cota, NaN))) erros.push("PV " + n.id + " sem cota."); if (!fin(num(n.x, NaN)) || !fin(num(n.z, NaN))) erros.push("PV " + n.id + " sem posicao."); });
    var ind = {}, ordem = [], fila = [], porId = {}; tr.forEach(function (t) { porId[String(t.id)] = t; });
    nos.forEach(function (n) { ind[String(n.id)] = entra[String(n.id)].length; if (ind[String(n.id)] === 0) fila.push(String(n.id)); });
    while (fila.length) { var u = fila.shift(); ordem.push(u); var ts = saida[u]; if (ts) { var v = String(porId[ts].para); ind[v]--; if (ind[v] === 0) fila.push(v); } }
    if (ordem.length !== nos.length && !erros.length) erros.push("A galeria tem laco (ciclo): por gravidade ela e uma arvore.");
    return { ok: erros.length === 0, erros: erros, ix: ix, saida: saida, entra: entra, ordem: ordem, porId: porId };
  }
  function comprimento(t, a, b) { var c = num(t.comp, NaN); if (fin(c) && c > 0) return c; var dx = b.x - a.x, dz = b.z - a.z; return Math.sqrt(dx * dx + dz * dz); }

  /* ---------------------------------------------------------------- calculo */
  function calcular(m) {
    var N = normalizar(m); if (!N.ok) return { ok: false, motivo: N.erros[0], erros: N.erros };
    var o = m.opcoes || {}, c = m.criterio || {}, nos = arr(m.nos), tr = arr(m.trechos), pend = [], avisos = [], D = Dren();
    var regra = o.concordancia === "lamina" || o.concordancia === "coroa" || o.concordancia === "geratriz" ? o.concordancia : null;
    var perdaPV = Math.max(0, num(o.perdaPV, 0)), esp = Math.max(0, num(o.espParede, 0)), tcMin = num(o.tcMin, num(c.tcMin, null));
    var temArea = nos.some(function (n) { return num(n.areaHa, 0) > 0; });
    if (temArea) pend = pend.concat(D.pendenciasChuva(m.idf, num(m.Tr, NaN)));
    if (temArea && tcMin == null) pend.push("Informar o tempo de concentracao minimo (IPR-724 p. 298 traz 10 min como padrao da planilha; criterioPadrao()).");
    ["velMax", "velMin", "yDmax", "diamMin", "recobMin"].forEach(function (k) { if (num(c[k], null) == null) pend.push("Informar o criterio " + k + " (IPR-724 6.5 ou norma municipal; criterioPadrao())."); });
    if (!c.fonte || !String(c.fonte).trim()) pend.push("Informar a FONTE dos criterios.");
    if (!regra) { pend.push("Informar a regra de concordancia dos PVs (geratriz inferior, lamina ou geratriz superior): calculo provisorio pela geratriz inferior."); regra = "geratriz"; }
    var chuvaOk = !temArea || D.pendenciasChuva(m.idf, num(m.Tr, NaN)).length === 0;
    if (temArea && !chuvaOk) return { ok: false, motivo: "Falta a IDF (equacao e fonte) ou o tempo de retorno para a vazao racional.", erros: ["sem IDF/Tr"], pendencias: pend };
    var res = {}, lista = [], noRes = {}, listaNos = [], acc = {}, tcNo = {};
    /* acumulacao e vazao, de montante para jusante: o tempo de percurso usa a velocidade do trecho para a vazao de projeto */
    var tOut = {};   /* tc no fim de cada trecho */
    N.ordem.forEach(function (id) {
      var n = nos[N.ix[id]], A = { ha: num(n.areaHa, 0), ca: num(n.areaHa, 0) * num(n.C, 0), qc: num(n.qConc, 0) };
      var tcn = Math.max(tcMin == null ? 0 : tcMin, num(n.tEntrada, 0));
      N.entra[id].forEach(function (tid) { var e = res[tid]; A.ha += e.areaAcum; A.ca += e.caAcum; A.qc += e.qConcAcum; tcn = Math.max(tcn, tOut[tid]); });
      if (num(n.areaHa, 0) > 0 && !fin(num(n.C, NaN))) pend.push("PV " + id + " tem area de contribuicao sem coeficiente C (HEC-22 Tabela 4.1 / IPR-724 Tabela 39; InfDrenTabelas).");
      acc[id] = A; tcNo[id] = tcn;
      var ts = N.saida[id]; if (!ts) return;
      var t = N.porId[ts], b = nos[N.ix[String(t.para)]], L = comprimento(t, n, b), sec = secDe(t), nM = Number(t.n), I = Number(t.decl);
      if (sec.forma === "retangular") {   /* NBR 15396:2018 item 5.1.1: dimensoes internas de 0,50 m em 0,50 m (recomendacao) e parede >= 15 cm */
        var fora = [["B", sec.B], ["H", sec.H]].filter(function (d) { var k = d[1] / 0.5; return !(Math.abs(k - Math.round(k)) < 1e-6); });
        if (fora.length) avisos.push("Trecho " + ts + ": dimensao interna " + fora.map(function (d) { return d[0] + " = " + String(Math.round(d[1] * 1000) / 1000).replace(".", ",") + " m"; }).join(" e ") + " fora do multiplo de 0,50 m recomendado para a galeria celular pre-moldada (NBR 15396:2018 item 5.1.1; a norma admite aduela de caracteristica especial com projeto de profissional habilitado); valor conferido no texto da norma (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar).");
        if (esp > 0 && esp < 0.15 - 1e-9) avisos.push("Trecho " + ts + ": parede de " + String(Math.round(esp * 1000) / 1000).replace(".", ",") + " m abaixo do minimo de 15 cm das aduelas (NBR 15396:2018 item 5.1.1); valor conferido no texto da norma (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar).");
      }
      var i = A.ca > 0 ? D.intensidade(m.idf, Number(m.Tr), tcn) : 0, Qr = A.ca * i / 360;
      var dist = o.distribuicao && A.ha > 0 ? Math.pow(A.ha, -0.15) : 1;
      var Q = Qr * dist + A.qc, h = estado(sec, nM, I, Q), tPerc = h.V > 0 ? L / h.V / 60 : 0;
      tOut[ts] = tcn + tPerc;
      var r = { id: ts, de: String(t.de), para: String(t.para), forma: sec.forma, comp: L, diam: sec.alt * 1000, B: sec.forma === "retangular" ? sec.B : null, n: nM, decl: I, material: t.material || "", areaAcum: A.ha, caAcum: A.ca, qConcAcum: A.qc,
        tc: tcn, i: i, coefDist: dist, tPercurso: tPerc, tcFim: tcn + tPerc, qRacional: Qr * dist, qIni: Q, qFim: Q, qBrutoIni: Q, qBrutoFim: Q, hIni: h, hFim: h, violacoes: [], aviso: [] };
      res[ts] = r; lista.push(r);
    });
    /* cotas de fundo na ordem topologica (concordancia) */
    N.ordem.forEach(function (id) {
      var n = nos[N.ix[id]], ent = N.entra[id].map(function (tid) { return res[tid]; }), ts = N.saida[id], out = ts ? res[ts] : null, Cout = null, origem = "";
      var Do = out ? out.diam / 1000 : null, yo = out ? out.hFim.y : 0;
      if (fin(num(n.cotaFundoSaida, NaN))) { Cout = Number(n.cotaFundoSaida); origem = "fixada"; }
      else if (!ent.length) {
        if (fin(num(n.profInicial, NaN))) { Cout = n.cota - Number(n.profInicial); origem = "profundidade informada"; }
        else if (num(c.recobMin, null) != null && out) { Cout = n.cota - Number(c.recobMin) - Do - esp; origem = "recobrimento minimo"; }
        else { pend.push("PV " + id + " de cabeceira sem profundidade: informar a profundidade inicial ou o recobrimento minimo."); Cout = n.cota - (Do || 0.4) - 0.9; origem = "PROVISORIO (sem criterio)"; }
      } else {
        var cd = ent.map(function (e) { return noRes[e.de].cotaFundoSaida - e.decl * e.comp; }), base = Math.min.apply(null, cd);
        if (regra === "lamina" && out) { var w = Math.min.apply(null, ent.map(function (e, q) { return cd[q] + e.hFim.y; })); base = Math.min(base, w - yo); }
        else if (regra === "coroa" && out) { var cr = Math.min.apply(null, ent.map(function (e, q) { return cd[q] + e.diam / 1000; })); base = Math.min(base, cr - Do); }
        Cout = base - perdaPV; origem = "concordancia: " + regra;
      }
      var info = { id: id, tipo: n.tipo || "pv", x: n.x, z: n.z, cota: Number(n.cota), cotaFundoSaida: Cout, origem: origem, profundidade: Number(n.cota) - Cout, degraus: [], entrantes: ent.map(function (e) { return e.id; }), saida: ts || null, qFimTotal: out ? out.qFim : null, areaAcum: acc[id].ha, tc: tcNo[id] };
      noRes[id] = info; listaNos.push(info);
      ent.forEach(function (e) {
        var cdE = noRes[e.de].cotaFundoSaida - e.decl * e.comp, step = cdE - Cout;
        if (step < -1e-6) { avisos.push("PV " + id + ": o fundo de saida (" + Cout.toFixed(3) + ") fica ACIMA do fundo de chegada do trecho " + e.id + " (" + cdE.toFixed(3) + "): contra-declive."); e.violacoes.push("contra-declive no PV " + id); }
        info.degraus.push({ trecho: e.id, altura: Math.max(0, step), tuboQueda: false });
      });
      if (out) { out.cotaFundoMont = Cout; out.cotaFundoJus = Cout - out.decl * out.comp; }
    });
    /* verificacoes */
    var K = { velMax: num(c.velMax, null), velMin: num(c.velMin, null), yDmin: num(c.yDmin, null), yDmax: num(c.yDmax, null), diamMin: num(c.diamMin, null), recobMin: num(c.recobMin, null) };
    lista.forEach(function (r) {
      var a = noRes[r.de], b = noRes[r.para], Dh = r.diam / 1000, h = r.hFim;
      r.cotaTerrenoMont = a.cota; r.cotaTerrenoJus = b.cota;
      r.recobMont = a.cota - (r.cotaFundoMont + Dh + esp); r.recobJus = b.cota - (r.cotaFundoJus + Dh + esp);
      r.profMont = a.cota - r.cotaFundoMont; r.profJus = b.cota - r.cotaFundoJus; r.ldTerreno = r.comp > 0 ? (a.cota - b.cota) / r.comp : null; r.aguaJus = r.cotaFundoJus + h.y;
      if (h.sobrecarga) r.violacoes.push("sem capacidade em escoamento livre (Q " + h.Q.toFixed(3) + " m3/s acima da maxima " + h.Qmax.toFixed(3) + ")");
      if (K.yDmax != null && !h.sobrecarga && h.yD > K.yDmax + 1e-9) r.violacoes.push("lamina y/D " + h.yD.toFixed(3) + " acima de " + K.yDmax);
      if (K.yDmin != null && !h.sobrecarga && h.Q > 0 && h.yD < K.yDmin - 1e-9) r.aviso.push("lamina y/D " + h.yD.toFixed(3) + " abaixo de " + K.yDmin + " (IPR-724 p. 301)");
      if (K.velMax != null && h.V > K.velMax + 1e-9) r.violacoes.push("velocidade " + h.V.toFixed(2) + " m/s acima de " + K.velMax);
      if (K.velMin != null && h.Q > 0 && h.V < K.velMin - 1e-9) r.violacoes.push("velocidade " + h.V.toFixed(2) + " m/s abaixo de " + K.velMin + " (auto-limpeza)");
      if (K.diamMin != null && r.forma === "circular" && r.diam < K.diamMin - 1e-9) r.violacoes.push("diametro " + r.diam + " mm abaixo do minimo " + K.diamMin);
      if (K.recobMin != null && Math.min(r.recobMont, r.recobJus) < K.recobMin - 1e-6) r.violacoes.push("recobrimento " + Math.min(r.recobMont, r.recobJus).toFixed(2) + " m abaixo do minimo " + K.recobMin);
      r.fora = r.violacoes.length > 0;
    });
    var out2 = { ok: true, erros: [], pendencias: pend, avisos: avisos, ordem: N.ordem, regra: regra, trechos: res, nos: noRes, listaTrechos: lista, listaNos: listaNos, extensaoTotal: lista.reduce(function (s, r) { return s + r.comp; }, 0),
      exutorios: listaNos.filter(function (x) { return !x.saida; }).map(function (x) { return x.id; }), foraCriterio: lista.filter(function (r) { return r.fora; }).map(function (r) { return r.id; }) };
    piezometrica(out2, m);
    return out2;
  }

  /* ---------------------------------------------------------------- linha piezometrica simples + extravasamento */
  function piezometrica(res, m) {
    var o = m.opcoes || {}, margem = num(o.margemTerreno, 0), perda = Math.max(0, num(o.perdaPV, 0)), jus = num(o.nivelJusante, null), nos = res.nos;
    var ordemJus = res.ordem.slice().reverse();   /* de jusante para montante */
    /* nivel no PV: max dos niveis de montante dos entrantes e do proprio PV; o do exutorio parte do nivel de jusante (se dado) ou da lamina do ultimo trecho */
    var nivelNo = {};
    ordemJus.forEach(function (id) {
      var n = nos[id], ts = n.saida;
      if (!ts) {
        var base = n.cotaFundoSaida; var ent = n.entrantes.map(function (e) { return res.trechos[e]; });
        var yEnt = ent.length ? Math.max.apply(null, ent.map(function (e) { return e.cotaFundoJus + e.hFim.y; })) : base;
        nivelNo[id] = jus != null ? Math.max(jus, yEnt) : yEnt;
      } else {
        var t = res.trechos[ts], sec = t.forma === "retangular" ? { forma: "retangular", B: t.B, H: t.diam / 1000, alt: t.diam / 1000 } : { forma: "circular", D: t.diam / 1000, alt: t.diam / 1000 };
        var H1 = nivelNo[t.para], topoJus = t.cotaFundoJus + t.diam / 1000, yMont = t.cotaFundoMont + t.hFim.y, ymL = yMaxLivre(sec);
        var Hm;
        if (H1 > topoJus + 1e-9 || t.hFim.sobrecarga) {
          var Sf = gradienteCheio(sec, t.n, t.qFim), xc = Sf < t.decl ? (H1 - topoJus) / (t.decl - Sf) : Infinity;   /* onde a linha de pressao cruza a geratriz superior */
          if (xc < t.comp - 1e-9 && !t.hFim.sobrecarga) { Hm = yMont; t.pressurizado = "parcial"; t.compPressao = Math.max(0, xc); }   /* acima disso o escoamento volta a ser livre (lamina normal) */
          else { Hm = Math.max(yMont, H1 + Sf * t.comp); t.pressurizado = true; t.compPressao = t.comp; }
          t.Sf = Sf;
        }
        else { Hm = yMont; t.pressurizado = false; t.compPressao = 0; }
        nivelNo[id] = Hm + perda;
      }
      n.hgl = nivelNo[id];
    });
    var Lex = [];
    res.listaNos.forEach(function (n) {
      var lim = n.cota - margem; n.extravasa = n.hgl > lim + 1e-9; n.folgaHGL = lim - n.hgl;
      if (n.extravasa) Lex.push(n.id);
    });
    res.extravasam = Lex;
    if (Lex.length) res.avisos.push("Linha piezometrica acima do terreno (menos a margem " + margem + " m) nos PVs: " + Lex.join(", ") + " (a agua volta a rua nesses pontos).");
    /* capacidade em escoamento livre na saida de cada PV (para o acoplamento com a rua) */
    res.listaNos.forEach(function (n) { var t = n.saida ? res.trechos[n.saida] : null; n.qCapSaida = t ? t.hFim.Qmax : null; n.qCapPlena = t ? t.hFim.Qplena : null; });
    return res;
  }

  /* ---------------------------------------------------------------- planilha de calculo (modelo da planilha de galerias, IPR-724 p. 295-301) */
  function f2(v, c) { return v == null || !isFinite(v) ? "" : (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function planilha(res) {
    var cab = ["Trecho", "PV mont.", "PV jus.", "Ext. (m)", "Area acum. (ha)", "C.A acum.", "tc (min)", "i (mm/h)", "Q (m3/s)", "Secao", "n", "Decl. (m/m)", "Q plena (m3/s)", "y/D", "V (m/s)", "tpercurso (min)", "CT mont. (m)", "CT jus. (m)", "CF mont. (m)", "CF jus. (m)", "Recob. mont. (m)", "Recob. jus. (m)", "Degrau no PV jus. (m)", "NA PV jus. (m)", "Situacao"];
    var linhas = res.listaTrechos.map(function (r) {
      var nj = res.nos[r.para], dg = nj.degraus.filter(function (d) { return d.trecho === r.id; })[0];
      return [r.id, r.de, r.para, f2(r.comp, 2), f2(r.areaAcum, 3), f2(r.caAcum, 3), f2(r.tc, 1), f2(r.i, 1), f2(r.qFim, 3), r.forma === "retangular" ? f2(r.B, 2) + " x " + f2(r.diam / 1000, 2) : "DN " + f2(r.diam, 0), f2(r.n, 3), f2(r.decl, 5), f2(r.hFim.Qplena, 3), f2(r.hFim.yD, 3), f2(r.hFim.V, 2), f2(r.tPercurso, 2),
        f2(r.cotaTerrenoMont, 3), f2(r.cotaTerrenoJus, 3), f2(r.cotaFundoMont, 3), f2(r.cotaFundoJus, 3), f2(r.recobMont, 2), f2(r.recobJus, 2), dg ? f2(dg.altura, 2) : "", f2(nj.hgl, 3), r.fora ? "FORA: " + r.violacoes.join("; ") : (nj.extravasa ? "ALERTA: extravasa em " + nj.id : "ok")];
    });
    return { cab: cab, linhas: linhas };
  }
  function csv(res) {
    var p = planilha(res), q = function (v) { v = String(v); return /[;"\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    return "﻿" + [p.cab].concat(p.linhas).map(function (l) { return l.map(q).join(";"); }).join("\r\n") + "\r\n";
  }

  var API = { VERSAO: 1, geo: geo, estado: estado, qUnif: qUnif, secDe: secDe, declParaLamina: declParaLamina, declParaMonotona: declParaMonotona, gradienteCheio: gradienteCheio, yMaxLivre: yMaxLivre, criterioPadrao: criterioPadrao, normalizar: normalizar, calcular: calcular, piezometrica: piezometrica, comprimento: comprimento, planilha: planilha, csv: csv };
  global.InfDrenGaleria = API; if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
