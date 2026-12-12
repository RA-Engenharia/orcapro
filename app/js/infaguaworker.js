/* =====================================================================
 * infaguaworker.js — a SIMULAÇÃO DA ÁGUA (js/infagua.js) num Web Worker (INF-H1). O mesmo arquivo serve de Worker e, na página, de reserva:
 * se o navegador não abrir o Worker, roda em pedaços na própria página (a tela respira entre os pedaços) e o resultado traz modo:"pagina".
 *
 * NA PÁGINA: InfAguaWorker.rodar(cfg, opts, hooks) -> { cancelar() }
 *   cfg   o mesmo de InfAgua.criar (typed arrays zb, ativo, mat; materiais; chuva; bordas; sumidouros; tFim ...)
 *   opts  { quadros: n (quadros de visualização, padrão 90) }
 *   hooks onProgresso(t, tFim, parcial) · onQuadro(i, t, quadro) · onFim(resultado)  (resultado.erro = texto quando falhou)
 *   quadro  { t, h:Uint16Array (0,5 mm), u:Int16Array (5 mm/s), w:Int16Array (5 mm/s) }  — quantizado: 6 bytes por célula em vez de 12
 *   resultado  { ok, resumo, hidrograma, hmax, vmax, rmax (Float32Array), cmax (Uint8Array, pior classe H1..H6 de cada célula, só se cfg.classesRisco), avisos, ms, modo }
 * ===================================================================== */
(function (global) {
  "use strict";
  var NO_WORKER = typeof global.importScripts === "function" && typeof global.document === "undefined";

  function quadro(sim) {
    var N = sim.h.length, v = sim.exibicao(), h = new Uint16Array(N), u = new Int16Array(N), w = new Int16Array(N), k, x;
    for (k = 0; k < N; k++) {
      x = Math.round(v.h[k] * 2000); h[k] = x > 65535 ? 65535 : x;
      x = Math.round(v.u[k] * 200); u[k] = x > 32767 ? 32767 : (x < -32768 ? -32768 : x);
      x = Math.round(v.w[k] * 200); w[k] = x > 32767 ? 32767 : (x < -32768 ? -32768 : x);
    }
    return { t: sim.st.t, h: h, u: u, w: w };
  }
  function fimDe(sim, ms, modo) {
    return { ok: true, resumo: sim.resumo(), hidrograma: sim.hidrograma, hmax: sim.hmax, vmax: sim.vmax, rmax: sim.rmax, cmax: sim.cmax, avisos: (sim.nRapidas() ? [(global.InfAgua || (typeof require === "function" ? require("./infagua.js") : { avisoRapido: String })).avisoRapido(sim.nRapidas())] : []).concat(sim.avisos.slice(0, 20)), sumidouros: sim.sumidouros.map(function (s) { return s.vol; }), ms: ms, modo: modo };
  }
  /* o laço: avança em fatias; entre as fatias entrega progresso e quadros. `ceder(fn)` é setTimeout na página e chamada direta no Worker. */
  function laco(cfg, opts, hooks, ceder, cancelado) {
    var IA = global.InfAgua || (typeof require === "function" ? require("./infagua.js") : null), t0 = Date.now(), nq = Math.max(2, (opts && opts.quadros) || 90);
    var c2 = {}; Object.keys(cfg).forEach(function (k) { c2[k] = cfg[k]; });
    c2.passoVisS = (cfg.tFim || 3600) / nq;
    /* INF-H3: qualidade da água (js/infquim.js) pelo gancho opcional da H1; a água não muda. cfg.qualidade é só DADO (vai ao Worker); o gancho nasce aqui dentro. */
    var qual = null;
    if (cfg.qualidade) {
      var IQ = global.InfQuim || (typeof require === "function" ? require("./infquim.js") : null);
      if (!IQ) { hooks.onFim({ ok: false, erro: "O motor de qualidade da água (infquim.js) não carregou.", pendencias: [] }); return; }
      qual = IQ.criar(cfg.qualidade, cfg);
      if (!qual.ok) { hooks.onFim({ ok: false, erro: qual.motivo, pendencias: qual.pendencias || [] }); return; }
      c2.aoPasso = qual.aoPasso;
    }
    var sim = IA.criar(c2);
    if (!sim.ok) { hooks.onFim({ ok: false, erro: sim.motivo, pendencias: sim.pendencias || [] }); return; }
    var iq = 0;
    hooks.onQuadro(iq++, 0, quadro(sim));
    (function fatia() {
      if (cancelado()) return;
      var t1 = Date.now();
      while (!sim.fim && Date.now() - t1 < 60) {
        sim.avancar(null, 25);
        while (sim.visPronta()) hooks.onQuadro(iq++, sim.st.t, quadro(sim));
      }
      hooks.onProgresso(sim.st.t, sim.tFim, { erroMassa: sim.balanco().erroRel, hmaxAgora: sim.st.hmaxPasso });
      if (!sim.fim) { ceder(fatia); return; }
      hooks.onQuadro(iq++, sim.st.t, quadro(sim));
      var res = fimDe(sim, Date.now() - t0, global.document ? "pagina" : "worker");
      if (qual) { try { res.quim = qual.finalizar(sim); } catch (eq) { res.quim = { ok: false, erro: "Qualidade da água falhou ao fechar: " + (eq && eq.message ? eq.message : eq) }; } }
      hooks.onFim(res);
    })();
  }

  if (!NO_WORKER) {
    var contador = 0;
    function rodar(cfg, opts, hooks) {
      hooks = hooks || {}; opts = opts || {};
      var H = { onProgresso: hooks.onProgresso || function () {}, onQuadro: hooks.onQuadro || function () {}, onFim: hooks.onFim || function () {} };
      var feito = false, w = null;
      function pagina(motivo) {
        if (feito) return; var cancel = false; feito = "pagina";
        laco(cfg, opts, { onProgresso: H.onProgresso, onQuadro: H.onQuadro, onFim: function (r) { r.motivoPagina = motivo || ""; H.onFim(r); } },
          function (fn) { global.setTimeout(fn, 0); }, function () { return cancel; });
        ret.cancelar = function () { cancel = true; };
      }
      var ret = { cancelar: function () { feito = true; try { if (w) w.terminate(); } catch (e) {} } };
      if (opts.naPagina) { pagina(opts.naPagina); return ret; }   /* funções (qfn do acoplamento com a drenagem) não vão para o Worker */
      try { if (global.Worker) w = new global.Worker(opts.caminho || "js/infaguaworker.js"); } catch (e) { w = null; }
      if (!w) { pagina("o navegador não abriu o processo paralelo"); return ret; }
      var id = "a" + (++contador) + "_" + Date.now();
      w.onmessage = function (ev) {
        var m = ev.data || {}; if (m.id !== id || feito === true) return;
        if (m.tipo === "progresso") H.onProgresso(m.t, m.tFim, m.parcial);
        else if (m.tipo === "quadro") H.onQuadro(m.i, m.t, m.q);
        else if (m.tipo === "fim") { feito = true; try { w.terminate(); } catch (e) {} H.onFim(m.r); }
        else if (m.tipo === "erro") { try { w.terminate(); } catch (e) {} if (!feito) pagina(m.mensagem); }
      };
      w.onerror = function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); try { w.terminate(); } catch (e) {} if (!feito) pagina("o processo paralelo falhou"); };
      try { w.postMessage({ tipo: "simular", id: id, cfg: cfg, opts: { quadros: opts.quadros } }); } catch (e) { try { w.terminate(); } catch (e2) {} pagina("não foi possível enviar os dados ao processo paralelo"); }
      return ret;
    };
    var API = { rodar: rodar, _laco: laco, _quadro: quadro };
    global.InfAguaWorker = API;
    if (typeof module !== "undefined" && module.exports) module.exports = API;
    return;
  }

  /* ---------------------------------------------------- WORKER */
  var ver = "";
  try { var mv = /[?&]v=([^&]+)/.exec(String(global.location && global.location.search || "")); if (mv) ver = "?v=" + mv[1]; } catch (e) {}
  global.onmessage = function (ev) {
    var m = ev.data || {}; if (m.tipo !== "simular") return;
    try {
      global.importScripts("infagua.js" + ver, "infquim.js" + ver);
      var buffers = [];
      laco(m.cfg, m.opts, {
        onProgresso: function (t, tFim, p) { global.postMessage({ tipo: "progresso", id: m.id, t: t, tFim: tFim, parcial: p }); },
        onQuadro: function (i, t, q) { global.postMessage({ tipo: "quadro", id: m.id, i: i, t: t, q: q }, [q.h.buffer, q.u.buffer, q.w.buffer]); },
        onFim: function (r) {
          var tr = r.ok ? [r.hmax.buffer, r.vmax.buffer, r.rmax.buffer, r.cmax.buffer] : [];
          global.postMessage({ tipo: "fim", id: m.id, r: r }, tr);
        }
      }, function (fn) { global.setTimeout(fn, 0); }, function () { return false; });
    } catch (e) {
      global.postMessage({ tipo: "erro", id: m.id, mensagem: e && e.message ? e.message : String(e) });
    }
  };
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
