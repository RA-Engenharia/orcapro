/* =====================================================================
 * infsuperficieworker.js — a TRIANGULAÇÃO (livre ou com restrição) num Web Worker, para a tela não travar com levantamento grande
 * (INF-1, 04/12/2026; o molde do js/acocalcworker.js: o MESMO código roda como Worker e, na página, como reserva).
 *
 * COMO WORKER (new Worker("js/infsuperficieworker.js")): carrega bimterreno.js, vendor/delaunator.js e infsuperficie.js com importScripts,
 *   recebe { tipo:"triangular", id, pontos, opts } e devolve { tipo:"fim", id, ms, r } — a resposta viaja como TYPED ARRAYS transferidos (sem cópia):
 *   P (Float64Array x, z, y), T (Uint32Array i, j, k), fixas (Uint32Array pares) + avisos/restricao/motivo. Lista de listas de 400 mil triângulos
 *   levaria segundos para ser clonada; o buffer atravessa de graça.
 * NA PÁGINA: registra InfSuperficieWorker.rodar(pontos, opts, cb, caminho): tenta o Worker; se o navegador não abre (arquivo local, política) ou
 *   o Worker erra, roda na própria página (a tela para enquanto calcula) e o resultado traz modo: "pagina". Quem chama não precisa saber qual foi.
 * ===================================================================== */
(function (global) {
  "use strict";
  var NO_WORKER = typeof global.importScripts === "function" && typeof global.document === "undefined";

  /* S → mensagem (typed arrays) e de volta; as duas pontas usam estas funções */
  function empacotar(S) {
    if (!S || !S.ok) return { ok: false, motivo: (S && S.motivo) || "Sem superfície.", avisos: (S && S.avisos) || [] };
    var nP = S.P.length, nT = S.T.length, P = new Float64Array(3 * nP), T = new Uint32Array(3 * nT), i;
    for (i = 0; i < nP; i++) { P[3 * i] = S.P[i][0]; P[3 * i + 1] = S.P[i][1]; P[3 * i + 2] = S.P[i][2]; }
    for (i = 0; i < nT; i++) { T[3 * i] = S.T[i][0]; T[3 * i + 1] = S.T[i][1]; T[3 * i + 2] = S.T[i][2]; }
    var fx = S.fixas || [], F = new Uint32Array(2 * fx.length);
    for (i = 0; i < fx.length; i++) { F[2 * i] = fx[i][0]; F[2 * i + 1] = fx[i][1]; }
    return { ok: true, P: P, T: T, fixas: F, avisos: S.avisos || [], restricao: S.restricao || null };
  }
  function reconstruir(m) {
    var BT = global.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null);
    if (!m || !m.ok) return { ok: false, motivo: (m && m.motivo) || "Sem superfície.", P: [], T: [], avisos: (m && m.avisos) || [] };
    var P = [], T = [], i;
    for (i = 0; i + 2 < m.P.length; i += 3) P.push([m.P[i], m.P[i + 1], m.P[i + 2]]);
    for (i = 0; i + 2 < m.T.length; i += 3) T.push([m.T[i], m.T[i + 1], m.T[i + 2]]);
    var S = BT.montar(P, T, (m.avisos || []).slice(), !!m.restricao);
    var fx = []; for (i = 0; i + 1 < m.fixas.length; i += 2) fx.push([m.fixas[i], m.fixas[i + 1]]);
    Object.defineProperty(S, "fixas", { value: fx, enumerable: false, configurable: true });
    if (m.restricao) Object.defineProperty(S, "restricao", { value: m.restricao, enumerable: false, configurable: true });
    return S;
  }

  if (!NO_WORKER) {
    /* ---------------------------------------------------- NA PÁGINA */
    var contador = 0;
    function rodar(pontos, opts, cb, caminho) {
      var IS = global.InfSuperficie, t0 = Date.now(), feito = false;
      function sync(motivo) {
        if (feito) return; feito = true;
        var S; try { S = IS.triangular(pontos, opts); } catch (e) { S = { ok: false, motivo: "Falhou: " + (e && e.message ? e.message : e), P: [], T: [], avisos: [] }; }
        cb(S, { modo: "pagina", ms: Date.now() - t0, motivo: motivo || "" });
      }
      var w = null;
      try { if (global.Worker) w = new global.Worker(caminho || "js/infsuperficieworker.js"); } catch (e) { w = null; }
      if (!w) { sync("o navegador não abriu o processo paralelo"); return { cancelar: function () { feito = true; } }; }
      var id = "t" + (++contador) + "_" + Date.now();
      w.onmessage = function (ev) {
        var m = ev.data || {}; if (m.id !== id || feito) return;
        if (m.tipo === "fim") { feito = true; var S = reconstruir(m.r); try { w.terminate(); } catch (e) {} cb(S, { modo: "worker", ms: Date.now() - t0, msWorker: m.ms }); }
        else if (m.tipo === "erro") { try { w.terminate(); } catch (e) {} sync(m.mensagem); }
      };
      w.onerror = function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); try { w.terminate(); } catch (e) {} sync("o processo paralelo falhou"); };
      try { w.postMessage({ tipo: "triangular", id: id, pontos: pontos, opts: opts || {} }); } catch (e) { try { w.terminate(); } catch (e2) {} sync("não foi possível enviar os pontos ao processo paralelo"); }
      return { cancelar: function () { feito = true; try { w.terminate(); } catch (e) {} } };
    }
    var API = { empacotar: empacotar, reconstruir: reconstruir, rodar: rodar };
    global.InfSuperficieWorker = API;
    if (typeof module !== "undefined" && module.exports) module.exports = API;
    return;
  }

  /* ---------------------------------------------------- WORKER */
  var carregado = false, faltou = [], ver = "";
  try { var mv = /[?&]v=([^&]+)/.exec(String(global.location && global.location.search || "")); if (mv) ver = "?v=" + mv[1]; } catch (e) {}
  function carregar() {
    if (carregado) return; carregado = true;
    ["bimterreno.js", "vendor/delaunator.js", "infsuperficie.js"].forEach(function (a) {
      try { global.importScripts(a + ver); } catch (e) { if (a !== "vendor/delaunator.js") faltou.push(a); }   /* sem o Delaunator o próprio resolve, só mais devagar */
    });
  }
  global.onmessage = function (ev) {
    var m = ev.data || {}; if (m.tipo !== "triangular") return;
    var t0 = Date.now();
    try {
      carregar();
      if (faltou.length) { global.postMessage({ tipo: "erro", id: m.id, mensagem: "Não carregou: " + faltou.join(", ") }); return; }
      var r = empacotar(global.InfSuperficie.triangular(m.pontos, m.opts || {}));
      var trans = r.ok ? [r.P.buffer, r.T.buffer, r.fixas.buffer] : [];
      global.postMessage({ tipo: "fim", id: m.id, ms: Date.now() - t0, r: r }, trans);
    } catch (e) {
      global.postMessage({ tipo: "erro", id: m.id, mensagem: e && e.message ? e.message : String(e) });
    }
  };
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
