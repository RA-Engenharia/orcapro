/* =====================================================================
 * bimcortealinharui.js — a TELA do alinhar/arrastar o topo e a base da parede
 * no CORTE e na ELEVAÇÃO (12/12/2026). A conta é do js/bimcortealinhar.js.
 *
 * 1. AL no corte: com o Alinhar armado (AL, Modificar › Alinhar), o 1º clique
 *    pega a LINHA DE REFERÊNCIA — a horizontal mais perto do clique: topo ou
 *    base de parede, pilar, laje, viga, ou um nível; o 2º clique pega o topo
 *    ou a base da PAREDE que muda, e essa face vai para a cota da referência.
 *    O passo e a referência moram no Alinhar de sempre (js/bimprecisaoui.js
 *    corteRef/corteFeito): o Esc volta um passo e depois sai, a barra de
 *    estado diz o que clicar, e o comando continua armado para o próximo
 *    (vários seguidos). Um Ctrl+Z por alinhamento (um lote).
 * 2. As ALÇAS: parede selecionada no corte/elevação (com o modelador) ganha
 *    uma seta no topo e outra na base (como no Revit). Arrastar sobe/desce a
 *    face com a cota temporária (cota da face, altura e o quanto andou), agarra
 *    nas linhas de referência perto (topo/base das outras peças, níveis) e,
 *    solta, vai no passo de 1 cm (ou o da grade). Um Ctrl+Z por arraste.
 * Quem chama: js/bimvistamodelar.js (clique e movimento com o AL armado no
 * corte) e js/bimselecao.js (as alças, o arraste e o desenho por cima).
 * ===================================================================== */
(function (global) {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  function CA() { return global.BimCorteAlinhar || null; }
  function D2() { return global.Bim2D || null; }
  function B() { return global.BIM || null; }
  function EL() { return global.BimElevar || null; }
  function SL() { return global.BimSelecao || null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function fin(v) { return typeof v === "number" && isFinite(v); }

  var st = { hover: null, hoverId: null, vis: null, ult: null, seq: 0 };
  var TOL_PX = 10;

  var BimCorteAlinharUI = {
    /* ------------------------------------------------ o contexto da vista */
    _def: function (id) { var P2 = D2(), d = P2 && P2.def ? P2.def(id) : null; return d && d.tipo === "corte" && d.corte ? d : null; },
    ehCorte: function (id) { return !!this._def(id); },
    _estado: function () { var b = B(); try { var e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; } catch (x) { return null; } },
    _niveis: function () { var P2 = D2(); try { return (P2 && P2.niveis ? P2.niveis() : []).map(function (n) { return { id: n.id, nome: n.nome, y: +n.y }; }); } catch (e) { return []; } },
    _escala: function (id) { var S = SL(); return S && S._escala ? S._escala(id) : 100; },
    _prec: function () { var b = B(); try { return b && b.precisao ? b.precisao() : null; } catch (e) { return null; } },
    /* as peças do editor que o desenho desta vista mostra (V/G, recorte, isolar: o que não aparece não é referência) */
    _visiveis: function (id) {
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null, dados = c && c.dados, S = SL();
      if (!dados || !S || !S.pecasDoDesenho) return null;
      if (st.vis && st.vis.dados === dados) return st.vis.m;
      var m = {}; S.pecasDoDesenho(dados, function (u) { return /^edit:/.test(u); }).forEach(function (pc) { m[String(pc.id).slice(5)] = 1; });
      st.vis = { dados: dados, m: m };
      return m;
    },
    _linhas: function (id) {
      var M = CA(), d = this._def(id), e = this._estado(); if (!M || !d || !e) return [];
      return M.linhas(e, d, { niveis: this._niveis(), visiveis: this._visiveis(id) });
    },
    /* o passo do arraste: o da grade, quando ela está ligada; senão 1 cm */
    _passo: function () {
      try { var b = global.BimBarraOpcoes, p = b && b.precisao ? b.precisao() : null; if (p && p.grade && +p.passo > 0) return +p.passo; } catch (e) {}
      return 0.01;
    },
    /* o Alinhar armado (o passo e a referência são do js/bimprecisaoui.js) */
    _al: function () { var pz = this._prec(); if (!pz || !pz.corteAlinhar) return null; var a = pz.corteAlinhar(); return a ? { pz: pz, passo: a.passo, ref: a.ref, outraRef: a.outraRef } : null; },
    _peca: function (id, p) { var S = SL(); try { var u = S && S.pecaEm ? S.pecaEm(id, p) : null; return u && /^edit:/.test(u) ? u.slice(5) : null; } catch (e) { return null; } },
    _novoId: function (p) { st.seq++; return (p || "l") + "cal" + Date.now().toString(36) + st.seq; },

    /* grava o plano: vínculos como o Elevar (Alt = só a parede), UM lote → um Ctrl+Z */
    _gravar: function (pl, pedido, ev) {
      var M = EL(), b = B(), e = this._estado();
      if (!pl || !pl.ok) return { ok: false, erro: pl && pl.erro };
      if (!M || !M.opFinal || !b || !b.editarLote || !e) return { ok: false, erro: "Abra o editor do modelo (modelador) para mudar a parede." };
      var VU = global.BimVinculosUI, solto = !VU || !VU.ligado || !VU.ligado() || (VU.sozinho && VU.sozinho(ev));
      var f = M.opFinal(e, pl, { solto: solto, novoId: this._novoId, pedido: pedido });
      if (!f.op || !b.editarLote(f.op)) return { ok: false, erro: "O editor recusou a mudança (nada foi gravado)." };
      var extra = (pl.avisos || []).join(" "), ac = f.res && f.res.acompanharam ? f.res.acompanharam.length : 0;
      st.ult = { op: f.op, resumo: pl.resumo, plano: { id: pl.id, face: pl.face, dy: pl.dy, depois: pl.depois } };
      return { ok: true, texto: pl.resumo + (ac ? " · " + ac + " peça(s) amarrada(s) acompanharam" : "") + (extra ? " · " + extra : "") + " (Ctrl+Z desfaz)." };
    },

    /* ------------------------------------------------ 1. AL no corte (js/bimvistamodelar.js repassa) */
    clique: function (id, ev, p) {
      var a = this._al(), M = CA(); if (!a || !M || !p || !this.ehCorte(id)) return false;
      var tol = TOL_PX / this._escala(id), u = p[0], y = -p[1], L = this._linhas(id);
      if (a.passo === "linhaAlvo" && a.ref) {
        var alvo = M.pegar(L, u, y, tol, { soParede: true, excluir: a.ref.tipo === "nivel" ? null : a.ref.id, preferir: this._peca(id, p) });
        if (!alvo) { status("Alinhar: clique o TOPO ou a BASE de uma parede criada no OrçaPRO (a referência é o " + a.ref.rotulo + "). Esc recomeça."); return true; }
        var pl = M.plano(this._estado(), alvo.id, alvo.face, a.ref.y);
        if (!pl.ok) { status("Alinhar: " + pl.erro); return true; }
        var r = this._gravar(pl, "Alinhar " + alvo.face + " no corte", ev);
        st.hover = null;
        if (!r.ok) { status("Alinhar: " + r.erro); return true; }
        a.pz.corteFeito("Alinhado: " + r.texto + " Clique outra referência, ou Esc.");
        return true;
      }
      /* 1º clique (ou a referência pega em outra vista): a linha de referência */
      var ref = M.pegar(L, u, y, tol, { preferir: this._peca(id, p) });
      if (!ref) { status("Alinhar no corte: não achei linha horizontal perto do clique — clique o topo ou a base de uma parede, pilar, laje, viga, ou a linha de um nível."); return true; }
      a.pz.corteRef({ corte: true, vista: id, id: ref.id, tipo: ref.tipo, face: ref.face, y: ref.y, rotulo: M.rotulo(ref) });
      st.hover = null;
      this._redesenhar(id);
      return true;
    },
    /* o realce da linha sob o cursor (antes do clique: o que o clique vai pegar) */
    mover: function (id, ev, p) {
      var a = this._al(), M = CA(); if (!a || !M || !this.ehCorte(id)) return false;
      if (!p) return true;
      var tol = TOL_PX / this._escala(id), L = this._linhas(id), alvo = a.passo === "linhaAlvo" && a.ref;
      var l = M.pegar(L, p[0], -p[1], tol, alvo ? { soParede: true, excluir: a.ref.tipo === "nivel" ? null : a.ref.id, preferir: this._peca(id, p) } : { preferir: this._peca(id, p) });
      var k = l ? l.id + "|" + l.face : null, k0 = st.hover ? st.hover.id + "|" + st.hover.face : null;
      if (k !== k0 || st.hoverId !== id) { st.hover = l; st.hoverId = id; this._redesenhar(id); }
      return true;
    },
    _redesenhar: function (id) { var S = SL(); try { if (S && S.desenhar) S.desenhar(id); } catch (e) {} },

    /* ------------------------------------------------ 2. as alças (js/bimselecao.js repassa) */
    /* a parede selecionada sozinha, nesta vista de corte/elevação → [{ k, u, y, id }] */
    alcas: function (id, sel) {
      var M = CA(), d = this._def(id), e = this._estado();
      if (!M || !d || !e || !sel || sel.length !== 1 || !/^edit:/.test(sel[0])) return [];
      var wid = sel[0].slice(5), vis = this._visiveis(id);
      if (vis && !vis[wid]) return [];
      return M.alcas(e, d, wid).map(function (x) { return { k: x.k, u: x.u, y: x.y, u0: x.u0, u1: x.u1, id: wid }; });
    },
    iniciar: function (d) {
      var M = CA(), e = this._estado(); if (!M || !e || !d || !d.alca) return false;
      var face = d.alca.k === "ctopo" ? "topo" : d.alca.k === "cbase" ? "base" : null; if (!face) return false;
      var al = this.alcas(d.id, ["edit:" + d.alca.id]).filter(function (x) { return x.k === face; })[0]; if (!al) return false;
      var cx = (e.caixas || []).filter(function (c) { return String(c.id) === String(d.alca.id); })[0], fv = M.faixaV(cx); if (!cx || !fv) return false;
      /* as recusas que valem já no aperto (o arraste não começa): fixada, topo anexado */
      if (cx.fixo) { status("Parede fixada: use Desafixar antes (a peça fixada não muda)."); return false; }
      if (face === "topo" && (cx.anexarTopo || cx.anexarTelhado === "sim")) { status(M.plano(e, cx.id, "topo", fv.topo + 1).erro); return false; }
      d.cv = { face: face, wid: String(d.alca.id), y0: al.y, y: al.y, u: al.u, u0: al.u0, u1: al.u1, linha: null, L: this._linhas(d.id), outra: face === "topo" ? fv.base : fv.topo,
               /* a seta fica a alguns pixels da face: a face anda o MESMO tanto que o mouse (sem pular para a ponta da seta) */
               off: d.p0 && fin(d.p0[1]) ? al.y + d.p0[1] : 0 };
      return true;
    },
    arrastar: function (d, p, ev) {
      var M = CA(), cv = d && d.cv, e = this._estado(); if (!M || !cv || !p || !e) return;
      var r = M.arraste(e, cv.wid, cv.face, -p[1] + cv.off, cv.L, { tol: TOL_PX / this._escala(d.id), passo: this._passo() });
      if (!r) return;
      cv.y = r.y; cv.linha = r.linha; cv.limitado = r.limitado;
      var H = cv.face === "topo" ? cv.y - cv.outra : cv.outra - cv.y, dy = cv.y - cv.y0;
      status((cv.face === "topo" ? "Topo" : "Base") + ": " + M.br(cv.y) + " m (" + M.sinal(dy) + ") · altura " + M.br(H) + " m" +
        (r.linha ? " · agarrou no " + M.rotulo(r.linha) : "") + (r.limitado ? " · mínimo de " + M.br(M.MIN_ALTURA) + " m de altura" : "") + " (Esc cancela).");
    },
    soltar: function (d, ev) {
      var M = CA(), cv = d && d.cv; if (!M || !cv) return false;
      if (Math.abs(cv.y - cv.y0) < 1e-4) { status("A parede ficou como estava."); return false; }
      var pl = M.plano(this._estado(), cv.wid, cv.face, cv.y);
      if (!pl.ok) { status(pl.erro); return false; }
      var r = this._gravar(pl, (cv.face === "topo" ? "Topo" : "Base") + " da parede pela alça", ev);
      status(r.ok ? r.texto : r.erro);
      return r.ok;
    },
    cancelar: function () { status("Cancelado."); return true; },

    /* ------------------------------------------------ o desenho por cima (camada da seleção, js/bimselecao.js) */
    desenhar: function (id, el, u1, o) {
      var M = CA(); if (!M || !this.ehCorte(id)) return;
      o = o || {};
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null, vb = c && c.vb ? c.vb : null;
      var x0 = vb ? vb.x - vb.w : -1e3, x1 = vb ? vb.x + 2 * vb.w : 1e3, s = 7 * u1;
      var a = this._al();
      if (a) {
        if (a.ref && a.passo === "linhaAlvo") el("line", { x1: x0, y1: -a.ref.y, x2: x1, y2: -a.ref.y, "class": "cal-ref", "data-cal-ref": a.ref.id + "|" + a.ref.face, style: "stroke:#1e88e5;stroke-width:1.5px;stroke-dasharray:8 4", "vector-effect": "non-scaling-stroke" });
        var h = st.hover && st.hoverId === id ? st.hover : null;
        if (h) el("line", { x1: fin(h.u0) ? h.u0 : x0, y1: -h.y, x2: fin(h.u1) ? h.u1 : x1, y2: -h.y, "class": "cal-hover", "data-cal-hover": h.id + "|" + h.face, style: "stroke:#1e88e5;stroke-width:4px;stroke-opacity:.55", "vector-effect": "non-scaling-stroke" });
        return;
      }
      if (o.ferr || !o.mod) return;
      var d = o.d && o.d.id === id ? o.d : null, cv = d && d.modo === "alcaV" ? d.cv : null;
      this.alcas(id, o.sel).forEach(function (q) {
        var y = cv && cv.face === q.k ? cv.y : q.y, up = q.k === "topo" ? -1 : 1, Y = -y;
        /* a seta (triângulo) fora da face, como no Revit: a do topo aponta para cima, a da base para baixo */
        var pts = [[q.u, Y + up * 1.7 * s], [q.u - s, Y + up * 0.35 * s], [q.u + s, Y + up * 0.35 * s]];
        el("path", { d: "M" + pts[0][0] + " " + pts[0][1] + "L" + pts[1][0] + " " + pts[1][1] + "L" + pts[2][0] + " " + pts[2][1] + "Z", "class": "sl-alca sl-alca-v",
          "data-sl-alca": "c" + q.k, "data-sl-id": q.id, style: "fill:#1e88e5;stroke:#fff;stroke-width:1px;cursor:ns-resize", "vector-effect": "non-scaling-stroke" });
      });
      if (cv) {
        var Yn = -cv.y, xm = cv.u1 + 3 * s;
        el("line", { x1: cv.u0, y1: Yn, x2: cv.u1, y2: Yn, "class": "sl-fantasma", "data-cal-fantasma": "1", "vector-effect": "non-scaling-stroke" });
        if (cv.linha) el("line", { x1: x0, y1: -cv.linha.y, x2: x1, y2: -cv.linha.y, "class": "cal-ref", style: "stroke:#1e88e5;stroke-width:1.2px;stroke-dasharray:8 4", "vector-effect": "non-scaling-stroke" });
        /* a COTA TEMPORÁRIA: da outra face até a nova, com a altura; e o quanto andou */
        el("line", { x1: xm, y1: -cv.outra, x2: xm, y2: Yn, "class": "cal-cota", style: "stroke:#1e88e5;stroke-width:1px", "vector-effect": "non-scaling-stroke" });
        [-cv.outra, Yn].forEach(function (yy) { el("line", { x1: xm - s, y1: yy, x2: xm + s, y2: yy, style: "stroke:#1e88e5;stroke-width:1px", "vector-effect": "non-scaling-stroke" }); });
        var H = Math.abs(cv.y - cv.outra), t = el("text", { x: xm + 1.5 * s, y: (Yn - cv.outra) / 2, "class": "cal-cota-tx", "data-cal-cota": M.br(H), style: "font:600 " + (12 * u1) + "px system-ui,sans-serif;fill:#1e88e5;paint-order:stroke;stroke:#fff;stroke-width:" + (3 * u1) + "px" });
        t.textContent = M.br(H) + " m (" + M.sinal(cv.y - cv.y0) + ")";
      }
    },
    /* para o e2e e o suporte (só leitura) */
    estado: function () { return { hover: st.hover ? { id: st.hover.id, face: st.hover.face, y: st.hover.y } : null, ultimo: st.ult ? JSON.parse(JSON.stringify(st.ult)) : null }; }
  };

  global.BimCorteAlinharUI = BimCorteAlinharUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimCorteAlinharUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
