/* =====================================================================
 * infesgotodim.js — DIMENSIONAMENTO ASSISTIDO DA REDE DE ESGOTO (INF-7, NativBIM Infra). Motor puro ES5.
 * Dado o CRITERIO informado (tensao trativa minima, lamina maxima, declividade minima, diametro minimo, recobrimento minimo; velocidade maxima opcional) e a lista de diametros comerciais,
 * ajusta DECLIVIDADE e DIAMETRO trecho a trecho, de montante para jusante:
 *   1) para cada diametro candidato (do menor para o maior, nunca menor que o maior diametro que chega ao PV nem que o diametro minimo):
 *      I >= declividade minima ; I >= a que da y/D = lamina maxima na vazao de fim de plano ; I >= a que da a tensao trativa minima na vazao de inicio de plano (Manning invertido, js/infesgoto.js);
 *      I >= a que mantem o recobrimento minimo a jusante (o tubo ACOMPANHA o terreno quando o terreno cai mais que o necessario); se a velocidade maxima foi informada, I nao passa da que a produz.
 *   2) o primeiro diametro que fecha vira o proposto; se nenhum fecha, fica o maior e o trecho vai para a lista "fora do criterio".
 * NUNCA decide sozinho: devolve o modelo PROPOSTO (copia), a lista de mudancas trecho a trecho e o relatorio antes/depois. Trecho com `travado: true` nao muda.
 * Criterio faltando = pendencia (a funcao recusa, nao inventa numero).
 * ===================================================================== */
(function (global) {
  "use strict";
  function E() { return global.InfEsgoto || (typeof require === "function" ? require("./infesgoto.js") : null); }
  function T() { return global.InfEsgotoTabelas || (typeof require === "function" ? require("./infesgototabelas.js") : null); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function teto(v) { return Math.ceil(v * 1e5 - 1e-7) / 1e5; }   /* declividade arredondada PARA CIMA em 5 casas: nunca fica abaixo da necessaria */

  function dimensionar(m, crit, opc) {
    opc = opc || {};
    var Eg = E(), Tb = T(), novo = clone(m);
    novo.criterio = Object.assign({}, m.criterio || {}, crit || {});
    var c = novo.criterio, o = novo.opcoes || {};
    var falt = Tb.CRITERIO_CAMPOS.filter(function (k) { return num(c[k.id], null) == null; });
    if (falt.length) return { ok: false, motivo: "Sem criterio informado: " + falt.map(function (k) { return k.rotulo; }).join("; ") + " (NBR 9649 / concessionaria).", pendencias: Tb.pendenciasCriterio(c, o) };
    var lista = arr(opc.diametros).length ? arr(opc.diametros).map(function (d) { return { dn: num(d.dn, num(d.interno, 0)), interno: num(d.interno, num(d.dn, 0)) }; }) : Tb.serieInicial();
    lista = lista.filter(function (d) { return d.interno > 0; }).sort(function (a, b) { return a.interno - b.interno; });
    var tauMin = num(c.tauMin, 0), yDmax = num(c.yDmax, 0.75), declMin = num(c.declMin, 0), diamMin = num(c.diamMin, 0), recobGeral = num(c.recobMin, 0), kVc = num(c.kVc, null), yDmaxVc = num(c.yDmaxVc, null), velMax = num(c.velMax, null), esp = Math.max(0, num(o.espParede, 0));
    var nPad = num(opc.nPadrao, null), IMAXABS = num(opc.declMaxAbsoluta, 0.5);
    var orig = {}; arr(novo.trechos).forEach(function (t) { orig[String(t.id)] = { diam: t.diam, decl: t.decl }; });   /* o que o projetista tinha, antes do provisorio */
    /* provisorio: todo trecho livre recebe o menor diametro admitido e a declividade minima, so para o motor calcular as vazoes */
    arr(novo.trechos).forEach(function (t) { if (!(num(t.n, 0) > 0) && nPad != null) t.n = nPad; if (!t.travado) { t.diam = (lista.filter(function (d) { return d.interno >= diamMin; })[0] || lista[0]).interno; t.decl = Math.max(declMin, 0.001); } });
    var N = Eg.normalizar(novo);
    if (!N.ok) return { ok: false, motivo: N.erros[0], erros: N.erros, pendencias: Tb.pendenciasCriterio(c, o) };
    var antes = Eg.calcular(m), mud = {}, avisos = [], naoFechou = {};
    var nos = arr(novo.nos), ixT = {}; arr(novo.trechos).forEach(function (t) { ixT[String(t.id)] = t; });
    var ixN = {}; nos.forEach(function (n) { ixN[String(n.id)] = n; });
    for (var oi = 0; oi < N.ordem.length; oi++) {
      var nid = N.ordem[oi], tid = N.saida[nid]; if (!tid) continue;
      var t = ixT[tid]; if (t.travado) continue;
      var r0 = Eg.calcular(novo); if (!r0.ok) return { ok: false, motivo: r0.motivo, erros: r0.erros, pendencias: r0.pendencias || [] };
      var rt = r0.trechos[tid], Qi = rt.qIni / 1000, Qf = rt.qFim / 1000, L = rt.comp, nM = Number(t.n);
      var dEnt = Math.max(diamMin, 0); N.entra[nid].forEach(function (e) { dEnt = Math.max(dEnt, num(ixT[e].diam, 0)); });
      var recobT0 = Eg.recobDoTrecho ? Eg.recobDoTrecho(c, t) : null, recobMin = recobT0 != null ? recobT0 : recobGeral;
      var zJus = Number(ixN[String(t.para)].cota), antD = orig[tid].diam, antI = orig[tid].decl, escolhido = null, ultimo = null, motivos = [];
      for (var q = 0; q < lista.length && !escolhido; q++) {
        var dn = lista[q].interno; if (dn < dEnt - 1e-9) continue;
        var D = dn / 1000, Ilam = Eg.declParaLamina(D, nM, Qf, yDmax), Itau = Eg.declParaTensao(D, nM, Qi, tauMin, Math.max(declMin, 1e-6), IMAXABS);
        if (Ilam == null) Ilam = 0;
        ultimo = { dn: dn };
        if (Itau == null) continue;
        var Inec = Math.max(declMin, Ilam, Itau), I = Inec, k, Cup = null;
        for (k = 0; k < 4; k++) {
          t.diam = dn; t.decl = teto(I);
          var rr = Eg.calcular(novo); if (!rr.ok) break; Cup = rr.nos[nid].cotaFundoSaida;
          var Icob = (Cup - (zJus - recobMin - D - esp)) / L;
          var In = Math.max(Inec, Icob);
          if (Math.abs(In - I) < 1e-9) { I = In; break; } I = In;
        }
        var Icobf = Cup != null ? (Cup - (zJus - recobMin - D - esp)) / L : 0;
        /* NBR 9649:1986 5.1.5.1: com V > Vc a lamina maxima cai para yDmaxVc (50 %); verificado no ESTADO FINAL (fim de plano) com a declividade ja escolhida; se reprovar, sobe a declividade ate y/D = yDmaxVc */
        var usouVc = false;
        if (kVc != null && yDmaxVc != null) {
          var hv = Eg.estado(D, nM, I, Qf, kVc);
          if (hv.Vc != null && hv.V > hv.Vc + 1e-12 && hv.yD > yDmaxVc + 1e-9) { var Ivc = Eg.declParaLamina(D, nM, Qf, yDmaxVc); if (Ivc == null) continue; if (Ivc > I) { I = Ivc; usouVc = true; } }
        }
        if (velMax != null) {
          /* declividade que produz a velocidade maxima na vazao de fim de plano (V cresce com I): bissecao */
          var vf = function (Ix) { return Eg.estado(D, nM, Ix, Qf, null).V; };
          if (vf(Inec) > velMax + 1e-9) continue;
          var lo = Inec, hi = IMAXABS; if (vf(hi) <= velMax) lo = hi; else { for (k = 0; k < 120; k++) { var mm = (lo + hi) / 2; if (vf(mm) <= velMax) lo = mm; else hi = mm; } }
          if (I > lo) { I = lo; if (Icobf > lo + 1e-9) avisos.push("Trecho " + tid + ": o terreno cai mais do que a declividade maxima por velocidade permite; para manter o recobrimento minimo insira um PV intermediario com degrau ou tubo de queda."); }
        }
        if (I > IMAXABS) continue;
        escolhido = { dn: dn, I: teto(I), Inec: Inec, Ilam: Ilam, Itau: Itau, Icob: Icobf, vc: usouVc };
      }
      if (!escolhido) {
        var dd = lista[lista.length - 1].interno; t.diam = Math.max(dd, dEnt); t.decl = Math.max(declMin, 0.001); naoFechou[tid] = 1;
        avisos.push("Trecho " + tid + ": nenhum diametro da serie fecha o criterio (tensao trativa, lamina" + (velMax != null ? ", velocidade" : "") + "): fica o maior diametro e o trecho segue FORA do criterio.");
      } else {
        t.diam = escolhido.dn; t.decl = escolhido.I;
        if (escolhido.Itau >= escolhido.Ilam && escolhido.Itau >= declMin - 1e-12 && escolhido.Itau > escolhido.Icob) motivos.push("tensao trativa minima");
        if (escolhido.Ilam > escolhido.Itau && escolhido.Ilam >= escolhido.Icob) motivos.push("lamina maxima");
        if (escolhido.Icob > escolhido.Inec + 1e-9) motivos.push("recobrimento minimo (o tubo acompanha o terreno)");
        if (escolhido.vc) motivos.push("lamina maxima com V > Vc (NBR 9649 5.1.5.1)");
        if (!motivos.length) motivos.push("declividade minima");
      }
      if (Math.abs(antD - t.diam) > 1e-9 || Math.abs(antI - t.decl) > 1e-12) mud[tid] = { trecho: tid, de: { diam: antD, decl: antI }, para: { diam: t.diam, decl: t.decl }, motivos: motivos };
    }
    var depois = Eg.calcular(novo);
    var restantes = depois.ok ? depois.foraCriterio : [];
    var pend = Tb.pendenciasCriterio(c, o);
    if (depois.ok) depois.avisos.forEach(function (a) { avisos.push(a); });
    return { ok: true, modelo: novo, mudancas: Object.keys(mud).map(function (k) { return mud[k]; }), antes: antes.ok ? { foraCriterio: antes.foraCriterio } : null, depois: depois.ok ? { foraCriterio: depois.foraCriterio, resultado: depois } : null,
      converge: depois.ok && restantes.length === 0, foraCriterio: restantes, avisos: avisos, pendencias: pend, serie: lista, fonteSerie: Tb.FONTE_SERIE };
  }
  var Dim = { VERSAO: 1, dimensionar: dimensionar };
  global.InfEsgotoDim = Dim;
  if (typeof module !== "undefined" && module.exports) module.exports = Dim;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
