/* =====================================================================
 * bimdescidaui.js — POSICIONAR DESCIDA: a tela (fiação fina do js/bimdescida.js). 03/12/2026.
 * Fita › Arquitetura › Cobertura completa › "Posicionar descida" e o botão nas Propriedades da descida (ou do tubo dela).
 * 1º clique: a descida (ou a calha, longe de qualquer descida = nova). 2º clique: onde o tubo desce. Planta ou 3D. Um Ctrl+Z desfaz.
 * ===================================================================== */
(function (global) {
  "use strict";
  var SUB = "cob-descida", RAIO = 1, RAIO_CALHA = 0.6;
  var armando = false, pick = null;   /* { id } a descida a mover | { calha } a calha da nova */
  function arr(v) { return Array.isArray(v) ? v : []; }
  function B() { return global.BIM || null; }
  function D() { return global.BimDescida || null; }
  function estado() { try { var b = B(); return b && b.editarEstado ? b.editarEstado().estado : null; } catch (e) { return null; } }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function diz(hint, t) { if (hint) hint(t); status(t); }
  function cfgObra() {
    var o = null, c = null, av = null;
    try { var G = global.Gestao, S = global.Store, A = global.Auth; if (G && G._bimSel && S && A) { o = S.obter(A.empresaId(), "obras", G._bimSel) || null; if (o && o.clienteId) c = S.obter(A.empresaId(), "clientes", o.clienteId) || null; } } catch (e) {}
    try { var b = B(); av = b && b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null; } catch (e2) {}
    var r = { obra: o, cliente: c, avaliarFam: av }, cc = global.BimCoberturaUI && global.BimCoberturaUI._cidadeCalc;
    if (cc && cc.cidade && String(cc.obra) === String(o ? o.id : null)) r.cidade = cc.cidade;
    return r;
  }
  function dica() {
    if (pick) return "Agora clique ONDE o tubo deve descer (perto de uma parede ele encaixa no eixo dela). Esc cancela.";
    return "Posicionar descida: clique na descida da calha que você quer mudar — ou na calha, longe das descidas, para uma nova.";
  }
  /* os problemas novos da calha (a conta da NBR 10844 com a nova posição) */
  function conferir(calhaId, cfg) {
    var C = global.BimCobertura, CU = global.BimCoberturaUI; if (!C || !CU || !CU.cartoes) return;
    function ler() {
      var r = null; try { r = C.diagnosticarCobertura(estado(), { ops: B().editarOps(), obra: cfg.obra, cliente: cfg.cliente, cidade: cfg.cidade }); } catch (e) { r = null; }
      return arr(r && r.problemas).filter(function (p) { return (p.tipo === "calha-capacidade" && arr(p.pecas).map(String).indexOf(calhaId) >= 0) || p.tipo === "descida-no-ambiente" || p.tipo === "descida-bocal-longe"; });
    }
    try { var ps = ler(); if (ps.length) CU.cartoes("Posicionar descida — conferência", ps, ler); } catch (e) {}
  }
  /* as tabelas da NBR 10844 (grupo "hidro") baixam sob demanda: sem elas o DN não se confere */
  function hidroPronto() { var K = global.Carregar; return !!global.HidNormas || !K || !K.grupo || !K.temGrupo || !K.temGrupo("hidro"); }
  function comHidro(fn) {
    if (hidroPronto()) { fn(); return; }
    status("Carregando as tabelas da NBR 10844…");
    global.Carregar.grupo("hidro").then(fn, function () { status("Não consegui carregar as tabelas da NBR 10844 (sem internet?). Tente de novo."); });
  }
  function aplicar(r, hint, cfg) {
    if (!r || !r.ok) { diz(hint, (r && r.motivo) || "Não consegui mover a descida."); return false; }
    if (r.rua && !global.confirm("A rede pluvial até a rua já foi lançada.\n\nMudar a descida refaz essa rede (o que foi ajustado à mão nela se perde). Continuar? Um Ctrl+Z desfaz.")) { diz(hint, "Nada mudou."); return false; }
    var ok = !!B().editarLote({ op: "lote", id: "descida-" + new Date().getTime(), origem: "descida", ops: JSON.parse(JSON.stringify(r.ops)) });
    diz(hint, ok ? r.texto + "." + (r.avisos.length ? " " + r.avisos.join(" ") : "") + " Clique outra descida, ou Esc." : "Não consegui aplicar a mudança.");
    if (ok && r.condutor) conferir(String(r.condutor.calha), cfg);
    return ok;
  }
  var UI = {
    SUB: SUB, dica: dica,
    pendente: function () { return pick; },
    cancelar: function () { if (!armando) pick = null; },
    iniciar: function (e, id) {
      var b = B(); if (!b || !b.editarArmar || !D()) { status("O editor 3D não está aberto."); return false; }
      if (e && e.ligado === false) { pick = null; b.editarArmar(null); return true; }
      var st = estado(), C = global.BimCobertura;
      if (!st || !C || !C.listarCalhas(st).length) { status("Não há calha no modelo: lance a calha (Calha embutida e descidas, ou Rufos, calhas e descidas) antes."); return false; }
      var p0 = id != null ? { id: id } : null;
      pick = p0;   /* antes de armar: a dica da ferramenta já sai certa */
      var ok; armando = true;   /* o armar cancela o traço anterior, não a escolha de agora */
      try { ok = b.editarArmar(SUB) !== false; } finally { armando = false; }
      if (ok && !hidroPronto()) comHidro(function () { status(dica()); }); else status(dica());
      return ok;
    },
    clique: function (sub, e, hit, p, hint) {
      if (sub !== SUB) { return false; }
      var DD = D(), st = estado(), q = hit && hit.point ? { x: hit.point.x, z: hit.point.z } : (p ? { x: p.x, z: p.z } : null);
      if (!DD || !st || !q) { diz(hint, "Clique um ponto do modelo."); return true; }
      if (!pick) {
        var ud = hit && hit.object && hit.object.userData, c = ud && ud.mid === "edit" ? DD.donaDe(st, ud.expressID) : null;
        if (!c) c = DD.maisPerto(st, q, RAIO);
        if (c) pick = { id: c.id };
        else { var cal = DD.calhaPerto(st, q, RAIO_CALHA); if (cal) pick = { calha: String(cal.id) }; else { diz(hint, "Não há descida nem calha aqui. " + dica()); return true; } }
        diz(hint, (pick.id != null ? "Descida " + pick.id + ". " : "Nova descida na calha " + pick.calha + ". ") + dica());
        return true;
      }
      if (!hidroPronto()) { diz(hint, "Carregando as tabelas da NBR 10844: clique de novo em um instante."); comHidro(function () { diz(hint, dica()); }); return true; }
      var alvo = pick, cfg = cfgObra(), ops = B().editarOps(), r; pick = null;
      try { r = alvo.id != null ? DD.reposicionar(ops, alvo.id, q, cfg) : DD.nova(ops, alvo.calha, q, cfg); } catch (ex) { r = { ok: false, motivo: "O cálculo falhou: " + ex.message }; }
      if (!aplicar(r, hint, cfg)) pick = alvo;
      return true;
    },
    /* a planta mostra as calhas, as descidas e, depois da 1ª escolha, a ligação até o cursor */
    previaPlanta: function (cur) {
      var st = estado(), C = global.BimCobertura, out = []; if (!st || !C) return out;
      C.listarCalhas(st).forEach(function (cal) { arr(cal.segs).forEach(function (s) { out.push({ pts: [s.a, s.b], cls: "pm-telhado-queda" }); }); });
      function bola(c, r) { var P = [], i; for (i = 0; i < 16; i++) P.push({ x: c.x + r * Math.cos(i * Math.PI / 8), z: c.z + r * Math.sin(i * Math.PI / 8) }); return P; }
      arr(st.condutores).forEach(function (c) {
        if (!c || !c.ok) return;
        var sel = pick && String(pick.id) === String(c.id);
        out.push({ pts: bola(c, sel ? 0.16 : 0.10), cls: sel ? "pm-telhado" : "pm-telhado-seta", fechar: true });
        if (c.desvioCalc) out.push({ pts: [c.desvioCalc.bocal, { x: c.x, z: c.z }], cls: "pm-telhado-seta" });
      });
      if (pick && cur && D()) {
        var cond = arr(st.condutores).filter(function (c) { return String(c.id) === String(pick.id); })[0], cal = D().calhaDe(st, cond ? cond.calha : pick.calha), d = cal ? D().destino(st, cal, cur) : null;
        if (d && d.na && d.na.q) { out.push({ pts: [d.na.q, { x: d.x, z: d.z }], cls: "pm-elastico" }); out.push({ pts: bola(d, 0.12), cls: "pm-telhado", fechar: true }); }
      }
      return out;
    },
    /* Propriedades da descida (ou do tubo dela no hidro) */
    secoes: function (info) {
      var st = estado(), DD = D(), c = st && DD ? DD.donaDe(st, info && info.uid) : null; if (!c) return [];
      var ro = function (id, r, v) { return { id: id, rotulo: r, leitura: true, valor: v }; }, n = function (v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); };
      var ps = [ro("desc:onde", "Posição", c.desvio || c.direto ? "escolhida por você" : (c.manual ? "fixa" : "automática (o programa calcula)")), ro("desc:calha", "Calha", String(c.calha)),
        ro("desc:s", "Bocal a", n(c.distanciaDoInicio) + " m do início (calha com " + n(c.comprimentoCalha) + " m)"), ro("desc:dv", "Desvio", c.desvioCalc ? n(c.desvioCalc.comprimento) + " m" : "nenhum")];
      ps.push({ id: "desc:mover", rotulo: "Mudar de lugar", tipo: "botao", rotuloBotao: "Posicionar descida", fn: function () { UI.iniciar(null, c.id); } });
      if (c.manual || c.desvio || c.direto) ps.push({ id: "desc:auto", rotulo: "Arranjo", tipo: "botao", rotuloBotao: "Voltar ao automático", fn: function () { comHidro(function () { var cfg = cfgObra(), r; try { r = DD.automatico(B().editarOps(), c.id, cfg); } catch (e) { r = null; } aplicar(r, null, cfg); }); } });
      return [{ nome: "Descida da calha (tubo de queda)", params: ps }];
    }
  };
  global.BimDescidaUI = UI;
  if (typeof module !== "undefined" && module.exports) module.exports = UI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
