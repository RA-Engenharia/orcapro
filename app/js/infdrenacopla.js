/* =====================================================================
 * infdrenacopla.js - ACOPLAMENTO RUA x BOCAS DE LOBO x GALERIA (INF-6 item 5 / INF-H2).            global InfDrenAcopla
 * Transforma as bocas de lobo (InfDrenSarjeta.varrer) em SUMIDOUROS do motor de aguas rasas (js/infagua.js):
 *   modo "projeto":  qmax = Qi captado no projeto (vazao interceptada da sarjeta para a vazao de projeto);
 *   modo "dinamico": a captacao depende da LAMINA que chega a celula (qfn(h, t)): vertedor/orificio da boca (InfDrenSarjeta.capacidadeSag, HEC-22 eq. 7.14-7.17 e IPR-724 6.07/6.08, com o
 *                    fator de reducao da Tabela 46 do IPR-724 para ponto baixo) E a capacidade da GALERIA: a captacao de cada boca e reduzida para que a soma no trecho nao passe da vazao
 *                    maxima em escoamento livre (Qmax, ou Qplena se opc.capacidade = "plena") do trecho da galeria, ate o exutorio. O que a rede nao leva fica na rua (a lamina sobe e escoa
 *                    pela via): "a galeria devolve a rua". Explicito em passo: a carga da galeria usa as demandas do passo anterior (defasagem de um passo).
 * Cada boca liga ao PV mais proximo da galeria (ou a `opc.ligacao[idBoca] = idPV`); distancia maior que opc.tol (m, 5 por padrao) vira aviso.
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function SJ() { return global.InfDrenSarjeta || (typeof require === "function" ? require("./infdrensarjeta.js") : null); }
  function TB() { return global.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }

  /* caminho de cada PV ate o exutorio: lista de ids de trecho */
  function caminhos(gal) {
    var out = {}; gal.listaNos.forEach(function (n) { var p = [], at = n; while (at && at.saida) { p.push(at.saida); at = gal.nos[gal.trechos[at.saida].para]; } out[n.id] = p; });
    return out;
  }
  function ligarBocas(bocas, gal, opc) {
    var tol = num(opc.tol, 5), lig = opc.ligacao || {}, av = [], res = {};
    arr(bocas).forEach(function (b) {
      var no = null, d = Infinity;
      if (lig[b.id] != null && gal && gal.nos[lig[b.id]]) { no = gal.nos[lig[b.id]]; d = Math.hypot(no.x - b.x, no.z - b.z); }
      else if (gal) gal.listaNos.forEach(function (n) { var dd = Math.hypot(n.x - b.x, n.z - b.z); if (dd < d) { d = dd; no = n; } });
      if (!no) { av.push("Boca " + b.id + ": sem PV de galeria para ligar."); return; }
      if (d > tol) av.push("Boca " + b.id + ": o PV mais proximo (" + no.id + ") esta a " + d.toFixed(1) + " m (acima de " + tol + " m): conferir a ligacao.");
      res[b.id] = { no: no.id, dist: d };
    });
    return { lig: res, avisos: av };
  }
  /* capacidade de captacao da boca na lamina y (m3/s) */
  function capBoca(b, y, g) {
    /* ⚠ boca em DECLIVE (local diferente de "baixo", com a geometria da sarjeta): a captacao e a eficiencia de declive (InfDrenSarjeta.captura, HEC-22 cap. 7) para a vazao que a lamina y
       carrega na sarjeta, nao o vertedor/orificio de ponto baixo (que superestimaria a boca de declive, onde parte da agua passa direto). Sem local ou sem sarjeta, segue o de ponto baixo. */
    if (g && b.local && b.local !== "baixo") { var T = SJ().espalhamentoSag(g, y), Q = SJ().vazao(g, T); return y > 0 ? SJ().captura(b, g, Q, b.local).Qi : 0; }
    var tipo = b.tipo || "guia", f = fin(b.fatorSag) ? b.fatorSag : TB().reducaoBL("baixo", tipo);
    return SJ().capacidadeSag(b, y) * (fin(f) ? f : 1);
  }
  function acoplar(bocas, gal, opc) {
    opc = opc || {}; var modo = opc.modo === "dinamico" ? "dinamico" : "projeto", av = [], L = ligarBocas(bocas, gal, opc), cam = gal ? caminhos(gal) : {}, i;
    var capTrecho = {}; if (gal) gal.listaTrechos.forEach(function (t) { capTrecho[t.id] = opc.capacidade === "plena" ? t.hFim.Qplena : t.hFim.Qmax; });
    var est = { modo: modo, bocas: {}, trechos: {}, passoT: null, avisos: av.concat(L.avisos) };
    arr(bocas).forEach(function (b) { est.bocas[b.id] = { id: b.id, no: L.lig[b.id] ? L.lig[b.id].no : null, demanda: 0, aceito: 0, volCapt: 0, volRej: 0, volDem: 0, qMaxCapt: 0, hMax: 0 }; });
    gal && gal.listaTrechos.forEach(function (t) { est.trechos[t.id] = { id: t.id, cap: capTrecho[t.id], carga: 0, cargaMax: 0, sobrecarregado: false, tSobre: 0 }; });
    var demandaAnt = {}, fTrecho = {};
    function novoPasso(t, dt) {
      if (est.passoT === t) return;
      est.passoT = t;
      /* carga de cada trecho = soma das demandas (passo anterior) das bocas a montante dele */
      var carga = {}; Object.keys(est.trechos).forEach(function (k) { carga[k] = 0; });
      Object.keys(est.bocas).forEach(function (id) { var e = est.bocas[id]; if (!e.no) return; cam[e.no].forEach(function (tid) { carga[tid] += demandaAnt[id] || 0; }); });
      Object.keys(est.trechos).forEach(function (k) { var T = est.trechos[k]; T.carga = carga[k]; if (carga[k] > T.cargaMax) T.cargaMax = carga[k]; fTrecho[k] = carga[k] > T.cap ? T.cap / carga[k] : 1; T.sobrecarregado = carga[k] > T.cap + 1e-12; if (T.sobrecarregado) T.tSobre += dt || 0; });
    }
    var lista = arr(bocas).map(function (b) {
      var s = { id: b.id, x: b.x, z: b.z, qmax: num(b.Qi, 0) };
      if (modo === "dinamico") {
        s.qmax = 0;
        s.qfn = function (h, t, dt, A) {   /* A = area da celula (m2), passada pelo motor: limita o "devolvido" a agua que existe */
          novoPasso(t, dt); var e = est.bocas[b.id], d = capBoca(b, h, b.g || (opc.geo && opc.geo[b.calha]) || null), f = 1;
          if (e.no) cam[e.no].forEach(function (tid) { if (fTrecho[tid] < f) f = fTrecho[tid]; });
          demandaAnt[b.id] = d; e.demanda = d; e.aceito = d * f; if (h > e.hMax) e.hMax = h; if (e.aceito > e.qMaxCapt) e.qMaxCapt = e.aceito;
          if (dt > 0) {
            e.volCapt += e.aceito * dt; e.volDem += (d - e.aceito) * dt;   /* volDem = demanda recusada SEM limite de agua (indicador antigo; so para comparacao) */
            /* devolvido no passo = o que a boca pediria (demanda x dt) limitado pela agua que ha na celula (h x A), menos o que ela captou: nunca passa da agua que existe */
            var disp = fin(A) && A > 0 ? h * A : Infinity; e.volRej += Math.max(0, Math.min(d * dt, disp) - e.aceito * dt);
          }
          return e.aceito;
        };
      }
      return s;
    });
    return { ok: true, modo: modo, sumidouros: lista, ligacao: L.lig, estado: est, avisos: est.avisos, capTrecho: capTrecho };
  }
  /* DA DRENAGEM PARA A AGUA (botao "Ligar a drenagem" da tela Simular chuva): dados = { bocas, galeria, calhas }. Cada boca recebe a geometria da sua sarjeta (n, Sx, SL do trecho da calha em que
     ela esta, W, a) para que a boca em DECLIVE use a eficiencia de declive e nao o vertedor de ponto baixo; o resto e o modo "dinamico" de acoplar(). Sem boca ou sem galeria calculada: ok false. */
  function daDrenagem(dados, opc) {
    dados = dados || {}; opc = opc || {}; var gal = dados.galeria, bocas = arr(dados.bocas), calhas = arr(dados.calhas), slMin = num(opc.slMin, 0.0005);
    if (!bocas.length) return { ok: false, motivo: "A drenagem não tem bocas de lobo: varra as sarjetas na janela Drenagem pluvial." };
    if (!gal || !arr(gal.listaNos).length || !arr(gal.listaTrechos).length) return { ok: false, motivo: "A galeria da drenagem não está calculada: calcule-a na janela Drenagem pluvial." };
    var avisos = [];
    var lista = bocas.map(function (b) {
      var c = null; calhas.forEach(function (x) { if (x.id === b.calha) c = x; });
      if (!c || !fin(num(c.n, NaN)) || !fin(num(c.Sx, NaN))) { if (b.local && b.local !== "baixo") avisos.push("Boca " + b.id + ": sem a geometria da sarjeta; a captação usa o vertedor de ponto baixo (pode superestimar numa boca em declive)."); return Object.assign({}, b); }
      var pts = arr(c.pts), SL = slMin, k;
      for (k = 0; k + 1 < pts.length; k++) if (b.s >= pts[k].s - 1e-9 && b.s <= pts[k + 1].s + 1e-9 && pts[k + 1].s > pts[k].s) { SL = Math.max(Math.abs((pts[k].y - pts[k + 1].y) / (pts[k + 1].s - pts[k].s)), slMin); break; }
      return Object.assign({}, b, { g: { n: Number(c.n), Sx: Number(c.Sx), SL: SL, W: num(c.W, 0), a: num(c.a, 0) } });
    });
    var ac = acoplar(lista, gal, { modo: "dinamico", capacidade: opc.capacidade, tol: opc.tol, ligacao: opc.ligacao });
    ac.avisos = avisos.concat(ac.avisos || []); ac.estado.avisos = ac.avisos; return ac;
  }
  /* resumo apos a simulacao. devolvidoARua = por passo, min(demanda x dt, agua na celula da boca h x A) menos o captado, somado no tempo (limitado pela agua que existe); demandaRecusada = (demanda - aceito) x dt sem esse limite (indicador antigo, pode passar da agua disponivel) */
  function resumo(ac) {
    var e = ac.estado, sobre = Object.keys(e.trechos).filter(function (k) { return e.trechos[k].tSobre > 0; }), rej = 0, capt = 0;
    var dem = 0; Object.keys(e.bocas).forEach(function (k) { rej += e.bocas[k].volRej; dem += e.bocas[k].volDem; capt += e.bocas[k].volCapt; });
    return { capturado: capt, devolvidoARua: rej, demandaRecusada: dem, trechosSobrecarregados: sobre, bocas: Object.keys(e.bocas).map(function (k) { var b = e.bocas[k]; return { id: b.id, no: b.no, hMax: b.hMax, qMax: b.qMaxCapt, volCapt: b.volCapt, volRej: b.volRej, volDem: b.volDem }; }), trechos: Object.keys(e.trechos).map(function (k) { var t = e.trechos[k]; return { id: t.id, cap: t.cap, cargaMax: t.cargaMax, sobrecarregado: t.tSobre > 0 }; }), avisos: ac.avisos.slice() };
  }
  var API = { VERSAO: 1, ligarBocas: ligarBocas, capBoca: capBoca, acoplar: acoplar, daDrenagem: daDrenagem, resumo: resumo, caminhos: caminhos };
  global.InfDrenAcopla = API; if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
