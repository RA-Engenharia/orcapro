/* =====================================================================
 * infrededim.js — DIMENSIONAMENTO ASSISTIDO DA REDE DE AGUA (INF-8, NativBIM Infra). Motor puro ES5.
 * Dado o CRITERIO informado (velocidade maxima, pressao minima e maxima, diametro minimo) e a lista de diametros disponiveis, SUGERE diametros por iteracao:
 *   - trecho com velocidade acima da maxima (em qualquer instante simulado) sobe para o menor diametro da lista que atende;
 *   - no com pressao abaixo da minima: pelo caminho de montante (maior vazao entrando, no instante da pior pressao) ate uma fonte, o trecho de maior perda unitaria sobe um diametro;
 *   - diametro abaixo do minimo sobe para o minimo; pressao ACIMA da maxima nao se resolve por diametro: vai para o relatorio (sugerir valvula redutora ou zona de pressao).
 * NUNCA decide sozinho: devolve o modelo PROPOSTO (copia), a lista de mudancas trecho a trecho e o relatorio dos nos e trechos fora da faixa antes e depois.
 * Trecho com `travado: true` nao muda. Criterio faltando = pendencia (a funcao recusa, nao inventa numero).
 * ===================================================================== */
(function (global) {
  "use strict";
  function R() { return global.InfRede || (typeof require === "function" ? require("./infrede.js") : null); }
  function T() { return global.InfRedeTabelas || (typeof require === "function" ? require("./infredetabelas.js") : null); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* PRESSAO ESTATICA / NOTURNA por no (NBR 12218:2017 5.3.1 e 5.2.6): a mesma rede com a demanda multiplicada por `fator` (0 = estatica, sem demanda; K3 = cenario noturno),
   * tanques no nivel MAXIMO; pressao = carga - cota, maxima ao longo da simulacao. Devolve { id: mca } ou null quando a rede nao calcula nessa condicao (ai o criterio vira "pressao maxima de servico"). */
  function pressaoMaxComFator(m, fator) {
    var c = clone(m), sim;
    arr(c.nos).forEach(function (n) {
      if (n.demanda != null) n.demanda = num(n.demanda, 0) * fator;
      arr(n.demandas).forEach(function (d) { d.vazao = num(d.vazao, 0) * fator; });
      if (n.tipo === "tanque" && n.nivelMax != null && n.nivelMax !== "") n.nivelIni = n.nivelMax;
    });
    try { sim = R().simular(c); } catch (e) { return null; }
    if (!sim || !sim.ok) return null;
    var out = {};
    sim.nos.forEach(function (id, i) { var mx = -Infinity; sim.passos.forEach(function (ps) { var pr = ps.pressao[i]; if (pr != null && pr > mx) mx = pr; }); out[id] = isFinite(mx) ? mx : null; });
    return out;
  }

  /* relatorio de faixa a partir de uma simulacao */
  function relatorio(m, sim, crit) {
    var nos = [], trechos = [], i, k, p;
    var vMaxCrit = num(crit.velMax, null), vMinCrit = num(crit.velMin, null), pMin = num(crit.pMin, null), pMax = num(crit.pMax, null), dMin = num(crit.diamMin, null);
    var jMaxCrit = num(crit.jMax, null), k3 = num(crit.k3, null), pEst = pMax != null ? pressaoMaxComFator(m, 0) : null, pNot = (pMax != null && k3 != null && k3 > 0) ? pressaoMaxComFator(m, k3) : null;
    var pmn = [], pmx = [], vmx = [], gmx = [], tPmin = [];
    for (i = 0; i < sim.nos.length; i++) { pmn.push(Infinity); pmx.push(-Infinity); tPmin.push(0); }
    for (k = 0; k < sim.trechos.length; k++) { vmx.push(0); gmx.push(0); }
    sim.passos.forEach(function (ps, pi) {
      for (i = 0; i < sim.nos.length; i++) { var pr = ps.pressao[i]; if (pr == null) continue; if (pr < pmn[i]) { pmn[i] = pr; tPmin[i] = pi; } if (pr > pmx[i]) pmx[i] = pr; }
      for (k = 0; k < sim.trechos.length; k++) { var v = Math.abs(ps.velocidade[k]); if (v > vmx[k]) vmx[k] = v; var gj = Math.abs(ps.gradiente[k]); if (gj > gmx[k]) gmx[k] = gj; }
    });
    var tipo = {}; arr(m.nos).forEach(function (n) { tipo[n.id] = n.tipo; });
    for (i = 0; i < sim.nos.length; i++) {
      if (tipo[sim.nos[i]] !== "juncao" && tipo[sim.nos[i]]) continue;
      if (!isFinite(pmn[i])) continue;
      var motivos = [];
      if (pMin != null && pmn[i] < pMin) motivos.push("pressao minima " + pmn[i].toFixed(2) + " mca abaixo de " + pMin);
      var ide = sim.nos[i], ee = pEst ? pEst[ide] : null, nn = pNot ? pNot[ide] : null;
      if (pMax != null) {
        if (ee != null) { if (ee > pMax + 1e-9) motivos.push("pressao estatica maxima " + ee.toFixed(2) + " mca (nivel maximo menos a cota do no, sem demanda) acima de " + pMax); }
        else if (pmx[i] > pMax + 1e-9) motivos.push("pressao maxima de servico " + pmx[i].toFixed(2) + " mca acima de " + pMax + " (estatica nao calculavel neste modelo)");
        if (nn != null && nn > pMax + 1e-9) motivos.push("pressao maxima noturna (K3 = " + k3 + ") " + nn.toFixed(2) + " mca acima de " + pMax);
      }
      nos.push({ id: ide, pMin: pmn[i], pMax: pmx[i], pEstatica: ee, pNoturna: nn, estaticaCalculada: ee != null, tPior: tPmin[i], fora: motivos.length > 0, motivos: motivos });
    }
    var tr = arr(m.trechos);
    for (k = 0; k < tr.length; k++) {
      if (tr[k].tipo !== "tubo") continue;
      var mot = [];
      if (vMaxCrit != null && vmx[k] > vMaxCrit + 1e-9) mot.push("velocidade " + vmx[k].toFixed(2) + " m/s acima de " + vMaxCrit);
      if (jMaxCrit != null && gmx[k] > jMaxCrit + 1e-9) mot.push("perda de carga unitaria " + gmx[k].toFixed(2) + " m/km acima de " + jMaxCrit + " (NBR 12218:2017 5.6.4)");
      if (vMinCrit != null && vmx[k] < vMinCrit && vmx[k] > 0) mot.push("velocidade maxima " + vmx[k].toFixed(2) + " m/s abaixo de " + vMinCrit + " (so informativo)");
      if (dMin != null && num(tr[k].diam, 0) < dMin) mot.push("diametro " + tr[k].diam + " mm abaixo do minimo " + dMin);
      trechos.push({ id: tr[k].id, diam: tr[k].diam, vMax: vmx[k], jMax: gmx[k], fora: mot.some(function (x) { return !/informativo/.test(x); }), motivos: mot });
    }
    return { nos: nos, trechos: trechos, nosFora: nos.filter(function (n) { return n.fora; }), trechosFora: trechos.filter(function (t) { return t.fora; }) };
  }

  function proximoDiam(lista, atual) { for (var i = 0; i < lista.length; i++) if (lista[i].interno > atual + 1e-9) return lista[i]; return null; }
  function menorQueAtende(lista, qLs, vMax) {   /* menor diametro cuja velocidade na vazao maxima nao passa de vMax */
    for (var i = 0; i < lista.length; i++) { var A = Math.PI * Math.pow(lista[i].interno / 1000, 2) / 4; if (Math.abs(qLs) / 1000 / A <= vMax + 1e-12) return lista[i]; }
    return lista[lista.length - 1];
  }

  function dimensionar(m, crit, opc) {
    opc = opc || {};
    crit = crit || {};
    var pend = T().pendenciasCriterio(crit);
    var temAlgum = ["pMin", "velMax", "diamMin", "jMax"].some(function (k) { return crit[k] != null && crit[k] !== "" && isFinite(Number(crit[k])); });
    if (!temAlgum) return { ok: false, motivo: "Sem criterio informado: informar ao menos perda de carga unitaria maxima, pressao minima ou diametro minimo (NBR 12218 / concessionaria).", pendencias: pend };
    var lista = arr(opc.diametros).length ? arr(opc.diametros).map(function (d) { return { dn: num(d.dn, num(d.interno, 0)), interno: num(d.interno, num(d.dn, 0)) }; }) : T().serieInicial();
    lista = lista.filter(function (d) { return d.interno > 0; }).sort(function (a, b) { return a.interno - b.interno; });
    var maxIter = num(opc.maxIter, 40), novo = clone(m), mud = {}, it, sim, rel;
    var antes = null;
    var vMax = num(crit.velMax, null), pMin = num(crit.pMin, null), dMin = num(crit.diamMin, null);
    var jMax = num(crit.jMax, null);
    for (it = 0; it <= maxIter; it++) {
      sim = R().simular(novo);
      if (!sim.ok) return { ok: false, motivo: "A rede nao calcula: " + sim.motivo, pendencias: pend };
      rel = relatorio(novo, sim, crit);
      if (it === 0) antes = rel;
      var mudou = false, ixT = {}; sim.trechos.forEach(function (id, k) { ixT[id] = k; });
      var tr = arr(novo.trechos);
      /* 1) diametro minimo e velocidade maxima */
      tr.forEach(function (t, k) {
        if (t.tipo !== "tubo" || t.travado) return;
        var d = num(t.diam, 0), alvo = d;
        if (dMin != null && d < dMin) { var s = proximoDiamMin(lista, dMin); if (s) alvo = s.interno; }
        var r = rel.trechos.filter(function (x) { return x.id === t.id; })[0];
        if (vMax != null && r && r.vMax > vMax + 1e-9) {
          var qmax = 0; sim.passos.forEach(function (ps) { var q = Math.abs(ps.vazao[ixT[t.id]]); if (q > qmax) qmax = q; });
          var s2 = menorQueAtende(lista, qmax, vMax); if (s2 && s2.interno > alvo) alvo = s2.interno;
        }
        if (jMax != null && r && r.jMax > jMax + 1e-9) { var sj = proximoDiam(lista, Math.max(alvo, d)); if (sj && sj.interno > alvo) alvo = sj.interno; }   /* NBR 12218:2017 5.6.4: sobe um diametro por iteracao ate a perda unitaria caber */
        if (alvo > d + 1e-9) { mud[t.id] = mud[t.id] || { trecho: t.id, de: m.trechos[k].diam, motivos: [] }; t.diam = alvo; mudou = true; mud[t.id].para = alvo; if (mud[t.id].motivos.indexOf("velocidade/perda unitaria/diametro minimo") < 0) mud[t.id].motivos.push("velocidade/perda unitaria/diametro minimo"); }
      });
      if (mudou) continue;
      /* 2) pressao minima: sobe o trecho de maior perda unitaria no caminho de montante de cada no deficiente */
      if (pMin != null && rel.nosFora.some(function (n) { return n.motivos.some(function (x) { return /minima/.test(x) && /abaixo/.test(x) && /pressao minima/.test(x); }); })) {
        var ixN = {}; sim.nos.forEach(function (id, k) { ixN[id] = k; });
        var feito = {};
        rel.nosFora.forEach(function (nf) {
          if (!nf.motivos.some(function (x) { return /pressao minima/.test(x); })) return;
          var ps = sim.passos[nf.tPior], atual = nf.id, vis = {}, cand = null, g = -1, guard = 0;
          while (atual != null && guard++ < 500) {
            vis[atual] = 1;
            if (tipoNo(novo, atual) !== "juncao") break;
            var melhor = null, qm = 0;
            tr.forEach(function (t, k) {
              var q = ps.vazao[k], entra = (t.para === atual && q > 0) || (t.de === atual && q < 0);
              if (entra && Math.abs(q) > qm) { qm = Math.abs(q); melhor = t; }
            });
            if (!melhor) break;
            var kk = ixT[melhor.id];
            if (melhor.tipo === "tubo" && !melhor.travado && !feito[melhor.id] && proximoDiam(lista, num(melhor.diam, 0)) && ps.gradiente[kk] > g) { g = ps.gradiente[kk]; cand = melhor; }
            atual = melhor.de === atual ? melhor.para : melhor.de;
            if (vis[atual]) break;
          }
          if (cand) { feito[cand.id] = 1; var prox = proximoDiam(lista, num(cand.diam, 0)), k0 = ixT[cand.id]; mud[cand.id] = mud[cand.id] || { trecho: cand.id, de: m.trechos[k0].diam, motivos: [] }; cand.diam = prox.interno; mud[cand.id].para = prox.interno; if (mud[cand.id].motivos.indexOf("pressao minima") < 0) mud[cand.id].motivos.push("pressao minima"); mudou = true; }
        });
      }
      if (!mudou) break;
    }
    var restantes = rel.nosFora.length + rel.trechosFora.length;
    var avisos = [];
    rel.nosFora.forEach(function (n) { n.motivos.forEach(function (x) { if (/pressao (estatica )?maxima|pressao maxima/.test(x)) avisos.push("No " + n.id + ": " + x + " — diametro nao resolve; avaliar valvula redutora de pressao ou zona de pressao."); }); });
    rel.nosFora.forEach(function (n) { n.motivos.forEach(function (x) { if (/minima/.test(x)) avisos.push("No " + n.id + " ainda fora do criterio: " + x + " — com a serie de diametros disponivel o diametro nao basta; avaliar carga do reservatorio, bomba ou outro tracado."); }); });
    rel.trechosFora.forEach(function (t) { arr(t.motivos).forEach(function (x) { avisos.push("Trecho " + t.id + " ainda fora do criterio: " + x + "."); }); });
    return { ok: true, modelo: novo, mudancas: Object.keys(mud).map(function (k) { return mud[k]; }), iteracoes: it, antes: antes, depois: rel, converge: restantes === 0, avisos: avisos, pendencias: pend, serie: lista, fonteSerie: T().FONTE_SERIE };
  }
  function proximoDiamMin(lista, dMin) { for (var i = 0; i < lista.length; i++) if (lista[i].interno >= dMin - 1e-9) return lista[i]; return null; }
  function tipoNo(m, id) { var l = arr(m.nos); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i].tipo || "juncao"; return null; }

  var Dim = { VERSAO: 1, dimensionar: dimensionar, relatorio: relatorio, pressaoMaxComFator: pressaoMaxComFator };
  global.InfRedeDim = Dim;
  if (typeof module !== "undefined" && module.exports) module.exports = Dim;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
