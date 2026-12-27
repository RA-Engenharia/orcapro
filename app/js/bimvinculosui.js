/* =====================================================================
 * bimvinculosui.js — VÍNCULOS NA TELA (fiação fina; a conta é do
 * js/bimvinculos.js). 14/10/2026, frente S13.
 *
 * O que mora aqui:
 *   · LIGADO/DESLIGADO — o botão "Vínculos" da barra de baixo (js/
 *     bimbarrasnaps.js), lembrado por usuário no MESMO estado da precisão
 *     (js/bimbarraopcoes.js, campo `vinculos`; padrão ligado);
 *   · MOVER SOZINHO — a tecla ALT segurada durante o arraste (ou no clique do
 *     Mover, ou no Enter da cota): a peça anda sem levar as amarradas. Alt
 *     porque é a única modificadora que nenhum arraste do BIM lê (Shift = orto
 *     temporário, Ctrl no clique = alternar seleção). ⚠ No Windows, soltar o
 *     Alt sozinho manda o foco para o menu do navegador; o Alt que foi usado
 *     num arraste tem o keyup engolido aqui (e só ele);
 *   · GRAVAR — a op que a tela ia gravar passa pelo motor e sai a MESMA op
 *     (nada amarrado, ou Alt) ou UM lote (um Ctrl+Z desfaz tudo);
 *   · PRÉVIA — a topologia é lida uma vez no começo do arraste (`preparar`) e
 *     a cada movimento o motor diz para onde vão as pontas (sem refazer as
 *     barras metálicas: só as linhas);
 *   · BARRA DE ESTADO — "3 peças acompanharam" (e os avisos no balão).
 * ===================================================================== */
(function (global) {
  "use strict";

  function V() { return global.BimVinculos || null; }
  function BO() { var b = global.BimBarraOpcoes; return b && typeof b.precisao === "function" ? b : null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }

  var BimVinculosUI = {
    /* ------------------------------------------- A PAREDE LEVA AS PEÇAS E OS TUBOS (27/12/2026, js/hidseguirparede.js)
       Pedido do Rogério: "quando puxar uma parede que já tenha peças e tubos hidrossanitários, ter a opção de eles virem juntos também".
       Vale com os Vínculos ligados e a opção marcada (seta ao lado do botão); Alt move só a parede. */
    levaInst: function () { var b = BO(); try { return !b || b.precisao().vincInst !== false; } catch (e) { return true; } },
    _aval: function (f, t, i) { return global.BIM.familiaAvaliar(f, t, i); },
    /* as paredes que ANDARAM inteiras nesta op (a puxada, a pilha dela e a que veio junto sem mudar de tamanho) e o deslocamento; null = não se aplica */
    _paredes: function (estado, op, res) {
      var H = global.HidSeguirParede, b = global.BIM; if (!H || !b || !b.familiaAvaliar || !this.levaInst()) return null;
      var porId = {}, ids = {}, d = null;
      (estado.caixas || []).forEach(function (c) { if (c && c.tipo === "parede" && c.id != null) porId[String(c.id)] = c; });
      if (op.op === "transformar" && !op.copia && op.T && op.T.tipo === "mover") { d = { x: Number(op.T.dx) || 0, z: Number(op.T.dz) || 0 }; (op.ids || []).forEach(function (id) { ids[String(id)] = 1; }); }
      else if (op.op === "mover" && porId[String(op.id)]) { var c0 = porId[String(op.id)]; d = { x: Number(op.cx) - c0.cx, z: Number(op.cz) - c0.cz }; ids[String(op.id)] = 1; }
      if (!d || !isFinite(d.x) || !isFinite(d.z) || Math.abs(d.x) + Math.abs(d.z) < 1e-4) return null;
      if (!Object.keys(ids).some(function (id) { return porId[id] && !porId[id].fixo; })) return null;
      ((res && res.empilhadas) || []).forEach(function (id) { ids[String(id)] = 1; });
      Object.keys((res && res.caixas) || {}).forEach(function (id) {
        var a = porId[id], n = res.caixas[id]; if (!a || !n) return;
        if (Math.abs(n.comprimento - a.comprimento) < 1e-3 && Math.abs(n.cx - a.cx - d.x) < 1e-3 && Math.abs(n.cz - a.cz - d.z) < 1e-3) ids[id] = 1;
      });
      var ws = Object.keys(ids).filter(function (id) { return porId[id] && !porId[id].fixo; }).sort();
      return ws.length ? { paredes: ws.map(function (id) { return porId[id]; }), d: d, chave: ws.join("|") } : null;
    },
    _presosDe: function (estado, w) {
      var m = this._instMemo; if (m && m.estado === estado && m.chave === w.chave) return m;
      var P = global.HidSeguirParede.presos(estado, this._aval, w.paredes);
      return (this._instMemo = { estado: estado, chave: w.chave, P: P, linhas: null });
    },
    _alt: false, _altUsado: false, _ouvindo: false, _prep: null, _ultimo: null,

    /* o botão da barra de baixo (sem a barra de opções: ligado, como nasce) */
    ligado: function () { var b = BO(); try { return !b || b.precisao().vinculos !== false; } catch (e) { return true; } },
    alternar: function () {
      var b = BO(); if (!b || !b.alternar) return null;
      var v = b.alternar("vinculos");
      status(v ? "Vínculos ligados: ao mover ou esticar, o que está amarrado acompanha (segure Alt para mover só a peça)." : "Vínculos desligados: só a peça que você mexe anda (as amarradas ficam).");
      return v;
    },
    /* Alt segurado agora? (o evento manda; sem evento, o que os ouvintes viram por último) */
    sozinho: function (e) { if (e && typeof e.altKey === "boolean") return e.altKey; return !!this._alt; },
    _ouvir: function () {
      if (this._ouvindo || typeof document === "undefined") return;
      this._ouvindo = true;
      var self = this;
      function de(e) { if (e && typeof e.altKey === "boolean") { if (e.altKey && e.buttons) self._altUsado = true; self._alt = e.altKey; } }
      document.addEventListener("keydown", function (e) { if (e.key === "Alt") { self._alt = true; if (!e.repeat) self._altUsado = false; } }, true);
      document.addEventListener("keyup", function (e) {
        if (e.key !== "Alt") return;
        self._alt = false;
        /* o Alt que serviu para mover sozinho não abre o menu do navegador */
        if (self._altUsado) { e.preventDefault(); self._altUsado = false; }
      }, true);
      ["pointerdown", "pointermove", "pointerup"].forEach(function (t) { document.addEventListener(t, de, true); });
      global.addEventListener && global.addEventListener("blur", function () { self._alt = false; self._altUsado = false; });
    },

    /* a topologia de antes, guardada para o arraste inteiro */
    preparar: function (estado) {
      var M = V(); if (!M || !estado) { this._prep = null; return null; }
      this._ouvir();
      try { this._prep = M.preparar(estado); } catch (e) { this._prep = null; }
      return this._prep;
    },
    soltar: function () { this._prep = null; },
    /* para onde vão as amarradas com a op provisória (null: desligado, Alt ou nada amarrado) */
    previa: function (estado, op, e) {
      var M = V(); if (!M || !estado || !op || !this.ligado() || this.sozinho(e)) return null;
      var prep = this._prep && this._prep.estado === estado ? this._prep : this.preparar(estado);
      var r = null; try { r = M.propagar(estado, op, { prep: prep, previa: true }); } catch (eP) { r = null; }
      if (r) try {
        var w = this._paredes(estado, op, r), m = w ? this._presosDe(estado, w) : null;
        if (m && !m.P.vazio) {
          if (!m.linhas) m.linhas = global.HidSeguirParede.desenho(estado, this._aval, m.P);
          r.inst = { pecas: m.P.familias.length + m.P.pecas.length, tubos: m.P.trechos.length, d: w.d, linhas: m.linhas };
        }
      } catch (eI) { r.inst = null; }
      return r && (r.acompanharam.length || r.avisos.length || r.fundacoes.length || r.presas || r.inst) ? r : null;
    },
    /* a op que a tela ia gravar → { op (a mesma ou o lote), res } */
    gravar: function (estado, op, o) {
      o = o || {};
      var M = V(); this._ouvir();
      if (!M || !estado || !op || !this.ligado() || this.sozinho(o.evento)) { this._prep = null; this._ultimo = null; return { op: op, res: null, sozinho: !!(M && this.sozinho(o.evento)) }; }
      var prep = this._prep && this._prep.estado === estado ? this._prep : null, r = null;
      try { r = M.propagar(estado, op, { prep: prep, novoId: o.novoId, nome: o.nome }); } catch (eG) { r = null; }
      this._prep = null; this._ultimo = r;
      if (!r) return { op: op, res: null };
      if (!o.semInst) this._levar(estado, op, r);
      this._instMemo = null;
      return { op: r.op || op, res: r };
    },
    /* junta ao lote as peças e os tubos presos na parede; se não couber, a parede anda e o aviso diz por que eles ficaram */
    _levar: function (estado, op, r) {
      var PR = global.BimPrecisao, x = null;
      try {
        var w = this._paredes(estado, op, r); if (!w || !PR || !PR.juntarOps) return;
        x = global.HidSeguirParede.seguir(estado, this._aval, w.paredes, w.d, { presos: this._presosDe(estado, w).P });
      } catch (e) { x = { ok: false, erro: "erro ao calcular (" + (e && e.message || e) + ")", presos: null }; }
      if (x.vazio) return;
      if (!x.ok) { r.avisos.unshift("As peças e os tubos da parede ficaram onde estavam: " + x.erro + ". Mova menos, ou desfaça com Ctrl+Z"); r.resumo += (r.resumo ? " · " : "") + "peças e tubos NÃO vieram"; r.instFicou = true; return; }
      r.op = PR.juntarOps(r.op || op, x.ops, "Mover a parede com as peças e os tubos");
      r.inst = { pecas: x.presos.familias.length + x.presos.pecas.length, tubos: x.presos.trechos.length, ajustados: x.ajustados };
      r.resumo += (r.resumo ? " · " : "") + x.texto + (x.ajustados ? " (" + x.ajustados + (x.ajustados === 1 ? " tubo ajustado" : " tubos ajustados") + ")" : "");
      x.avisos.forEach(function (a) { r.avisos.push(a.charAt(0).toUpperCase() + a.slice(1)); });
    },
    /* o texto da barra de estado e o do balão */
    falar: function (res, base, dica) {
      var t = base || "";
      if (res && res.resumo) t += (t ? " · " : "") + res.resumo;
      if (res && (res.acompanharam.length || res.fundacoes.length || res.ligacoes.length || res.inst)) t += " — Ctrl+Z desfaz tudo";
      else if (base && !/Ctrl\+Z/.test(base)) t += " (Ctrl+Z desfaz)";
      if (t) status(t);
      if (res && res.avisos.length && typeof dica === "function") dica(t + ". " + res.avisos[0] + (res.avisos.length > 1 ? " (+" + (res.avisos.length - 1) + ")" : ""));
      else if (typeof dica === "function" && t) dica(t + ".");
      return t;
    },
    /* o texto curto DURANTE o arraste */
    textoPrevia: function (res, e) {
      if (!this.ligado()) return "vínculos desligados";
      if (this.sozinho(e)) return "Alt: só esta peça";
      if (!res) return "";
      var n = res.acompanharam.length + res.fundacoes.length;
      var i = res.inst, ti = i ? [i.pecas ? i.pecas + (i.pecas === 1 ? " peça" : " peças") : "", i.tubos ? i.tubos + (i.tubos === 1 ? " tubo" : " tubos") : ""].filter(Boolean).join(" e ") : "";
      if (ti && !n) return "leva " + ti + (res.pendentes.length ? " · " + res.pendentes.length + " não acompanha(m)" : "") + " (Alt: só esta)";
      return (n ? n + (n === 1 ? " peça acompanha" : " peças acompanham") + (ti ? " · leva " + ti : "") : "nada acompanha") + (res.pendentes.length ? " · " + res.pendentes.length + " não acompanha(m)" : "") + " (Alt: só esta)";
    },
    /* as linhas-fantasma das que ACOMPANHAM (o movido a tela já desenha): [{a:[x,y,z], b:[x,y,z], k, h}] */
    linhas: function (res, excluir) {
      var fora = {}; (excluir || []).forEach(function (id) { fora[String(id)] = 1; });
      if (!res || !res.linhas) return [];
      var L = Object.keys(res.linhas).filter(function (id) { return !fora[id]; }).map(function (id) { var l = res.linhas[id]; return { id: id, a: l.a, b: l.b, k: l.k, h: l.h }; }), i = res.inst;
      if (i && i.linhas) i.linhas.forEach(function (l, q) { L.push({ id: "inst" + q, a: [l.a[0] + i.d.x, l.a[1], l.a[2] + i.d.z], b: [l.b[0] + i.d.x, l.b[1], l.b[2] + i.d.z], k: "inst", h: 0 }); });
      return L;
    },
    /* o contorno em planta de uma parede de eixo a→b e espessura h (para o fantasma) */
    contorno: function (l) {
      var dx = l.b[0] - l.a[0], dz = l.b[2] - l.a[2], L = Math.sqrt(dx * dx + dz * dz) || 1, nx = -dz / L * (l.h || 0) / 2, nz = dx / L * (l.h || 0) / 2;
      var p = [{ x: l.a[0] + nx, z: l.a[2] + nz }, { x: l.b[0] + nx, z: l.b[2] + nz }, { x: l.b[0] - nx, z: l.b[2] - nz }, { x: l.a[0] - nx, z: l.a[2] - nz }];
      return [[p[0], p[1]], [p[1], p[2]], [p[2], p[3]], [p[3], p[0]]];
    }
  };

  /* os ouvintes do Alt desde o carregamento: o 1º gesto (um clique do Mover com Alt) já sabe que é "só esta peça" */
  try { if (typeof document !== "undefined") BimVinculosUI._ouvir(); } catch (eO) {}
  global.BimVinculosUI = BimVinculosUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVinculosUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
