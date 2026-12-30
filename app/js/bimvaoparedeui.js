/* =====================================================================
 * bimvaoparedeui.js — ABERTURA NA PAREDE: a tela. Dois cantos sobre a
 * mesma parede abrem o vão, na planta (largura pelos cantos; altura e
 * peitoril na barra de opções) ou no 3D (largura e altura pelos cantos).
 * As contas estão no js/bimvaoparede.js.
 * ===================================================================== */
(function (global) {
  "use strict";

  var SUB = "vao-parede", CMD = "abertura-parede";
  var canto = null;                 /* { par (id), p: {x,z,y?}, em3d } — o primeiro canto */
  var barra = { altura: 2.10, peitoril: 0 };
  var seq = 0;

  function A() { return global.BimVaoParede; }
  function B() { return global.BIM; }
  function status(t) { if (global.BimSubFerr) global.BimSubFerr.status(t); }
  function fmt(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function estado() { try { return B().editarEstado().estado; } catch (e) { return null; } }
  function paredeDe(id) { var e = estado(); return ((e && e.caixas) || []).filter(function (c) { return c.id === id; })[0] || null; }
  function vaos(parId) {
    var BE = global.BimEdit; if (!BE || !BE.vaosDasParedes) return null;
    try { return BE.vaosDasParedes(estado(), function (f, t, i) { return B().familiaAvaliar(f, t, i); })[parId] || null; } catch (e) { return null; }
  }
  function limpar() { canto = null; if (B() && B().previa3d) B().previa3d(null); }

  function dica() {
    if (!canto) return "Abertura: clique o 1º canto do vão sobre uma parede (no 3D, um canto de baixo ou de cima). Esc sai.";
    return canto.em3d ? "Abertura: clique o canto OPOSTO na mesma parede. Esc sai." : "Abertura: clique o 2º canto, ao longo da mesma parede (altura e peitoril na barra de opções). Esc sai.";
  }

  /* o ponto do clique: na planta já vem pronto (e._planta); no 3D, a face da parede ou, no 2º canto, o plano dela */
  function pontoDoClique(e, p) {
    if (e && e._planta) return p ? { em3d: false, p: { x: p.x, z: p.z } } : null;
    var h = e && B().paredeSob ? B().paredeSob(e.clientX, e.clientY) : null;
    if (h && (!canto || h.parede.id === canto.par)) return { em3d: true, par: h.parede.id, p: { x: h.ponto[0], y: h.ponto[1], z: h.ponto[2] } };
    if (canto && canto.em3d) {   /* o 2º canto pode cair no ar (acima da parede, num vão): vale o plano da face do 1º */
      var par = paredeDe(canto.par), r = par && B().raioEm ? B().raioEm(e.clientX, e.clientY) : null;
      if (r) {
        var nx = Math.sin(par.rotY), nz = Math.cos(par.rotY), den = r.direcao[0] * nx + r.direcao[2] * nz;
        if (Math.abs(den) > 1e-6) {
          var k = ((canto.p.x - r.origem[0]) * nx + (canto.p.z - r.origem[2]) * nz) / den;
          if (k > 0) return { em3d: true, par: canto.par, p: { x: r.origem[0] + r.direcao[0] * k, y: r.origem[1] + r.direcao[1] * k, z: r.origem[2] + r.direcao[2] * k } };
        }
      }
    }
    return null;
  }

  function clique(e, hit, p) {
    var q = pontoDoClique(e, p);
    if (!canto) {
      var par0 = q && (q.em3d ? paredeDe(q.par) : A().paredeNoPonto(estado(), q.p, { y: B().baseEdicao ? B().baseEdicao() : null }));
      if (!par0 || !A().paredeReta(par0)) { status("Abertura: clique sobre uma parede reta criada no modelador."); return; }
      canto = { par: par0.id, p: q.p, em3d: q.em3d };
      status(dica());
      return;
    }
    var par = paredeDe(canto.par);
    if (!par || !q) { status("Abertura: o 2º canto precisa ficar na mesma parede."); return; }
    var a = canto.p, b = q.p;
    if (!canto.em3d || !q.em3d) { a = { x: a.x, z: a.z }; b = { x: b.x, z: b.z }; }
    var m = A().medir(par, a, b, barra);
    if (!m.ok) { status(m.erro + " Nada foi aberto."); return; }
    if (A().ocupado(vaos(par.id), m.t, m.largura)) { status("Já há uma porta, janela ou abertura neste trecho da parede. Nada foi aberto."); return; }
    var id = "ab" + Date.now().toString(36) + (++seq);
    var ok = global.BimSubFerr.gravar(id, [A().op(id, par, m)]);
    limpar();
    status(!ok ? "Não foi possível abrir o vão." : "Abertura de " + fmt(m.largura) + " × " + fmt(m.altura) + " m" + (m.peitoril > 0 ? ", peitoril " + fmt(m.peitoril) + " m" : "") + ". Clique o 1º canto da próxima, ou Esc.");
  }

  function mover3d(e) {
    if (!B().previa3d) return;
    if (!canto || !canto.em3d) { B().previa3d(null); return; }
    var par = paredeDe(canto.par), q = pontoDoClique(e, null);
    var m = par && q ? A().medir(par, canto.p, q.p, barra) : null;
    B().previa3d(m && m.largura > 0.005 && m.altura > 0.005 ? A().contorno3d(par, m) : null);
    /* depois dos avisos de encaixe do próprio editor, que saem no mesmo movimento e cobririam a medida */
    if (m) setTimeout(function () { if (canto) status("Abertura: " + fmt(m.largura) + " × " + fmt(m.altura) + " m" + (m.peitoril > 0 ? ", peitoril " + fmt(m.peitoril) + " m" : "") + " — clique para abrir."); }, 60);
  }
  function previaPlanta(p) {
    if (!canto || !p) return [];
    var par = paredeDe(canto.par); if (!par) return [];
    var m = A().medir(par, { x: canto.p.x, z: canto.p.z }, { x: p.x, z: p.z }, barra);
    return m.largura > 0.005 && m.altura > 0 ? [{ pts: A().contornoPlanta(par, m), cls: "pm-elastico", fechar: true }] : [];
  }

  function campos(campoNum) {
    return campoNum("ex:altura", "Altura", fmt(barra.altura), "m", "Altura do vão desenhado na planta (no 3D ela sai dos dois cantos)", "3.4em") +
      campoNum("ex:peitoril", "Peitoril", fmt(barra.peitoril), "m", "Altura do piso até a base do vão (planta)", "3.4em");
  }
  function mudar(k, valor) {
    var v = Number(String(valor).replace(",", "."));
    if (k === "altura") { if (v >= A().MIN && v <= 20) barra.altura = v; else status("Altura do vão entre 0,10 e 20 m."); }
    else if (k === "peitoril") { if (v >= 0 && v <= 10) barra.peitoril = v; else status("Peitoril entre 0 e 10 m."); }
  }

  function registrar(reg) {
    var R = global.BimRibbon, F = global.BimSubFerr;
    if (!R || !reg || !F || !A()) return false;
    F.registrar(SUB, { comando: CMD, rotulo: "Abertura", dica: dica, clique: clique, mover3d: mover3d, previaPlanta: previaPlanta, campos: campos, mudar: mudar,
      aoSub: function (sub) { if (sub !== SUB) limpar(); } });
    R.acrescentar("arquitetura", "Arquitetura", "Abertura", [
      { id: "abertura-parede", rotulo: "Abertura\nna parede", icone: "parede", grande: true, tipo: "alterna", dica: "Abre um vão sem porta nem janela: clique dois cantos sobre a parede. A área sai da alvenaria e do revestimento." }
    ]);
    if (R._EXCLUSIVOS && R._EXCLUSIVOS.indexOf(CMD) < 0) R._EXCLUSIVOS.push(CMD);
    reg[CMD] = function () { if (F.armar(SUB)) status(dica()); return true; };
    return true;
  }

  var BimVaoParedeUI = { SUB: SUB, registrar: registrar, clique: clique, dica: dica, limpar: limpar, _estado: function () { return { canto: canto, altura: barra.altura, peitoril: barra.peitoril }; } };
  global.BimVaoParedeUI = BimVaoParedeUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVaoParedeUI;
})(typeof window !== "undefined" ? window : globalThis);
