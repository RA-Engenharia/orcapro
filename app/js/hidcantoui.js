/* =====================================================================
 * hidcantoui.js — A TELA DO APARAR/ESTENDER TUBO E DE PUXAR A PONTA (22/12/2026). Global: HidCantoUI. A conta é de js/hidcanto.js.
 *
 * Os botões são os da fita (Modificar › "Aparar para canto", TR, e "Aparar/estender vários"), que só conheciam parede e viga. Com um deles armado:
 *   · o cursor em cima de um tubo o realça; o 1º clique o escolhe; passando por outro tubo aparece a LINHA TRACEJADA até o encontro, com o nome da
 *     conexão que vai nascer (joelho, joelho + redução, tê); o 2º clique grava. Um Ctrl+Z desfaz. Esc solta o 1º tubo.
 *   · "Aparar/estender vários": o 1º tubo é a REFERÊNCIA (fica parado) e cada tubo clicado depois vai até ela.
 * Clique em parede ou viga segue o caminho de sempre (js/bimprecisaoui.js).
 *
 * ⚠ UMA CONTA SÓ PARA AS TRÊS VISTAS: tudo é medido na TELA, pelo projetor da vista ativa (BimInstCon._projetor: planta, corte e 3D). Fazer um por vista foi
 *   o que deixou o Aparar sem existir no corte. O desenho é um SVG por cima da tela, que não recebe o mouse.
 * ===================================================================== */
(function (global) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var PX_TUBO = 9, PX_SOBRE_PAREDE = 4, PX_ARRASTO = 5;   // hid:ok pixels: distância para pegar o tubo e para o clique virar arrasto
  function dep(n) { return global[n] || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function fmt(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }   // hid:ok m com 2 casas
  function estado() { var b = dep("BIM"), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function aval(f, t, i) { return global.BIM.familiaAvaliar(f, t, i); }
  function hist() { try { return global.BIM.editarOps() || []; } catch (e) { return []; } }
  function trechos() { var e = estado(); return arr(e && e.instalacoes && e.instalacoes.trechos); }

  var U = {
    VERSAO: 1, a: null, _sobre: null, _pux: null, _arrT: 0, _el: null, _raf: null, _calc: null,

    ferramenta: function () {
      var U0 = dep("BimInstUI"); if (U0 && U0._previaHidro && !U0._previaHidro()) return null;
      var b = dep("BIM"), P = null; try { P = b && b.precisao ? b.precisao() : null; } catch (e) { P = null; }
      var f = P && P.ferramenta ? P.ferramenta() : null;
      if (f !== "aparar" && f !== "aparar-varios") return null;
      /* a 1ª parede já foi escolhida: o 2º clique é de parede também */
      var es = null; try { es = P.estado ? P.estado() : null; } catch (e2) {}
      if (!U.a && es && (es.passo === "pecaB" || es.passo === "alvoV")) return null;
      return f;
    },
    engajado: function () { return !!U.a; },
    arrastou: function () { return Date.now() - U._arrT < 300; },   // hid:ok ms: o click que o navegador manda logo depois do arrasto

    /* ------------------------------------------------ o tubo sob o cursor, em qualquer vista */
    _vista: function () { return typeof document === "undefined" ? null : document.querySelector('.bim-tela[data-ativa="1"]'); },
    _filtro: function () {
      var v = U._vista(), id = v ? v.getAttribute("data-vista") : "3d", D = dep("Bim2D"), def = id && id !== "3d" && D && D.def ? D.def(id) : null, K = dep("BimInstCon");
      if (!def) {   /* 3D: só o que está aceso */
        var vis = {}; try { arr(global.BIM.uidsNaVista3d()).forEach(function (u) { vis[String(u).replace(/^edit:/, "")] = 1; }); } catch (e) { return null; }
        return function (t) { return !!vis[t.id]; };
      }
      if (def.tipo === "planta") {   /* a planta empilha todos os andares no mesmo desenho: vale o tubo que passa neste pavimento */
        if (!def.nivel) return null;
        var y0 = +def.nivel.y - 0.8, y1 = Infinity; try { D.niveis().forEach(function (n) { if (+n.y > +def.nivel.y + 0.5 && +n.y < y1) y1 = +n.y; }); } catch (e2) {}   // hid:ok 80 cm abaixo do piso: o esgoto do pavimento
        return function (t) { return Math.max(t.p1.y, t.p2.y) >= y0 && Math.min(t.p1.y, t.p2.y) <= y1; };
      }
      return function (t) { if (!K || !K.profundidade) return true; return [t.p1, t.p2].some(function (p) { return K.naFaixa(def, K.profundidade(def, p), 0); }); };
    },
    /* o "o que está aqui" oficial de cada vista: a lista das peças DESENHADAS sob o ponto (2D) ou a primeira atingida (3D); null = a vista não sabe dizer */
    _sob: function (x, y) {
      var v = U._vista(), id = v ? v.getAttribute("data-vista") : "3d", D = dep("Bim2D"), SL = dep("BimSelecao"), b = dep("BIM");
      try {
        if (id && id !== "3d") return SL && SL.candidatosEm && D && D._ptSvg ? arr(SL.candidatosEm(id, D._ptSvg(id, { clientX: x, clientY: y }))).map(U._semEdit) : null;
        if (!b || !b.pegarEm) return null;
        var q = b.pegarEm(x, y, null); return q ? [String(q.id)] : [];
      } catch (e) { return null; }
    },
    _semEdit: function (u) { return String(u).replace(/^edit:/, ""); },
    /* parede, viga ou outro sólido do modelo (o que o Aparar de sempre conhece) */
    _solido: function (ids) { var e = estado(), m = {}; if (!e || !ids) return null; arr(e.paredes).concat(arr(e.caixas)).forEach(function (w) { m[String(w.id)] = 1; }); return ids.filter(function (i) { return m[i]; })[0] || null; },
    /* ⚠ O TUBO NÃO ROUBA O CLIQUE DA PAREDE (revisão de 23/12/2026): com a água embutida no eixo, a 9 px do tubo a parede inteira ficava sem Aparar; e o tubo que a vista
       ESCONDE também capturava. Em cima de parede o tubo só vale mirado de perto, e nunca escondido na vista 2D */
    pegarClique: function (x, y) {
      var t = U.pegar(x, y, null); if (!t) return null;
      var K = dep("BimInstCon"), pr = K && K._projetor ? K._projetor() : null, q = pr ? pr(t.p) : null, id = U._vista() ? U._vista().getAttribute("data-vista") : "3d";
      if (id && id !== "3d" && q) { var la = U._sob(q.x, q.y); if (la && la.indexOf(String(t.id)) < 0) return null; }
      if (t.d > PX_SOBRE_PAREDE && U._solido(U._sob(x, y))) return null;
      return t;
    },
    pegar: function (x, y, fora) {
      var K = dep("BimInstCon"), pr = K && K._projetor ? K._projetor() : null; if (!pr) return null;
      var agora = Date.now(); if (!U._fil || agora - U._filT > 700) { U._fil = U._filtro(); U._filT = agora; }   // hid:ok ms: a lista do que está aceso no 3D custa; refaz no máximo a cada 0,7 s
      var melhor = null;
      trechos().forEach(function (t) {
        if (t.id === fora || /^(eletrica|ar|frigorigeno|bandeja)$/.test(t.sistema) || (U._fil && !U._fil(t))) return;
        var a = pr(t.p1), b = pr(t.p2); if (!a || !b) return;
        var dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy, u = L2 > 1 ? Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / L2)) : 0;
        var ex = a.x + u * dx - x, ey = a.y + u * dy - y, d = Math.sqrt(ex * ex + ey * ey) - (L2 <= 1 ? 2 : 0);   // hid:ok tubo de topo (um ponto na tela) ganha 2 px sobre o que passa ao lado
        if (d <= PX_TUBO && (!melhor || d < melhor.d)) melhor = { id: t.id, d: d, p: { x: t.p1.x + (t.p2.x - t.p1.x) * u, y: t.p1.y + (t.p2.y - t.p1.y) * u, z: t.p1.z + (t.p2.z - t.p1.z) * u } };
      });
      return melhor;
    },

    /* ------------------------------------------------ a conta do par (guardada enquanto o cursor não troca de tubo) */
    _par: function (f, alvo) {
      var h = hist(), k = f + "|" + U.a.id + "|" + alvo.id + "|" + h.length + "|" + (f === "aparar" ? "" : Math.round(alvo.p.x * 10) + "," + Math.round(alvo.p.y * 10) + "," + Math.round(alvo.p.z * 10));   // hid:ok 10 cm: o lado clicado
      if (U._calc && U._calc.k === k) return U._calc.r;
      var H = dep("HidCanto"), r;
      try {
        r = f === "aparar" ? H.ligar(estado(), U.a.id, alvo.id, { avaliarFam: aval, ops: h }) : H.ligar(estado(), alvo.id, U.a.id, { modo: "estender", cliqueA: alvo.p, avaliarFam: aval, ops: h });
      } catch (e) { r = { ok: false, motivo: "A conta falhou (" + (e && e.message ? e.message : e) + ").", ops: [], previa: [] }; }
      U._calc = { k: k, r: r }; return r;
    },
    _gravar: function (r, id) { var b = dep("BIM"), ok = false; try { ok = !!b.editarLote({ op: "lote", id: id + "-" + Date.now().toString(36), origem: "hidcanto", pedido: r.mensagem, ops: r.ops }); } catch (e) { ok = false; } U._calc = null; return ok; },   // hid:ok base do id e espessuras em px

    _clicar: function (f, alvo) {
      if (!U.a) {
        U.a = { id: alvo.id, p: alvo.p, f: f };
        status(f === "aparar" ? "Aparar para canto: agora clique o 2º tubo. Os dois vão até o ponto de encontro. Esc cancela." : "Aparar/estender: este tubo é a referência e fica parado. Clique cada tubo que vai até ele. Esc termina.");
        U._pintar(); return;
      }
      if (alvo.id === U.a.id) { U.soltar("Tubo solto. Clique o 1º tubo de novo."); return; }
      var r = U._par(f, alvo);
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return; }
      if (!U._gravar(r, "canto")) { status("O editor recusou a ligação: nada foi gravado."); toast("O editor recusou a ligação: nada foi gravado.", "erro"); return; }
      var txt = r.mensagem + (r.avisos.length ? ". Confira: " + r.avisos.join("; ") : "") + ". Ctrl+Z desfaz.";
      status(txt); if (r.avisos.length || arr(r.notas).length) toast(txt, r.avisos.length ? "aviso" : "info");
      U._sobre = null;
      /* no Estender a referência segue armada — se ela foi partida, continua valendo o pedaço que ficou com o id */
      if (f === "aparar" || !trechos().some(function (t) { return t.id === U.a.id; })) U.a = null;
      U._pintar();
    },
    soltar: function (msg) { U.a = null; U._sobre = null; U._calc = null; U._pintar(); if (msg) status(msg); },

    /* ------------------------------------------------ puxar a ponta solta */
    puxar: function (m, ev) {
      var t = trechos().filter(function (x) { return String(x.id) === String(m.trecho); })[0]; if (!t) return;
      var d1 = Math.pow(t.p1.x - m.x, 2) + Math.pow(t.p1.y - m.y, 2) + Math.pow(t.p1.z - m.z, 2), d2 = Math.pow(t.p2.x - m.x, 2) + Math.pow(t.p2.y - m.y, 2) + Math.pow(t.p2.z - m.z, 2);
      var k = d1 < d2 ? "p1" : "p2", F = k === "p1" ? t.p2 : t.p1, Q = t[k], v = { x: Q.x - F.x, y: Q.y - F.y, z: Q.z - F.z }, L = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
      U._pux = { id: t.id, k: k, F: F, Q: Q, u: { x: v.x / L, y: v.y / L, z: v.z / L }, L: L, comp: L, x0: ev.clientX, y0: ev.clientY, on: false, dn: t.dn };
    },
    /* o comprimento cujo fim, na tela, fica mais perto do cursor (o eixo do tubo projetado na vista) */
    _compEm: function (x, y, P) {
      var pr = dep("BimInstCon")._projetor(); if (!pr) return null;
      var pt = function (s) { return pr({ x: P.F.x + P.u.x * s, y: P.F.y + P.u.y * s, z: P.F.z + P.u.z * s }); };
      var s = P.L;
      for (var i = 0; i < 6; i++) {   // hid:ok a perspectiva do 3D não é linear: 6 passos chegam no mesmo pixel
        var a = pt(s), b = pt(s + 0.05); if (!a || !b) return null;   // hid:ok 5 cm: o passo da derivada
        var dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy; if (d2 < 0.04) return null;   // hid:ok o tubo está de topo para a vista: não há direção na tela
        var ds = ((x - a.x) * dx + (y - a.y) * dy) / d2 * 0.05;   // hid:ok
        s = Math.max(0.05, Math.min(100, s + Math.max(-20, Math.min(20, ds)))); if (Math.abs(ds) < 0.0005) break;   // hid:ok limites do laço (m)
      }
      return Math.round(s * 100) / 100;   // hid:ok de 1 em 1 cm
    },

    /* a ponta que se puxa também ALINHA (25/12/2026, js/hidguias.js): com a boca de uma peça, o eixo ou a ponta de outro tubo, a parede; na vertical, a
       mesma altura. O tubo não sai do eixo dele: só muda o comprimento. Alt suspende. → { s, guias } | null */
    _alinhar: function (s, P, ev) {
      var H = dep("HidGuias"), UI = dep("BimInstUI"), I = dep("BimInst"); if (!H || !UI || !UI.tolGuia || H.suspenso(ev)) return null;
      if (!P.refs) { var cs = []; try { cs = I.conectoresDoEstado(estado(), aval); } catch (e) {} P.refs = H.referencias(estado(), { conectores: cs, fora: [P.id] }); }
      var u = P.u, h = Math.sqrt(u.x * u.x + u.z * u.z), pt = { x: P.F.x + u.x * s, y: P.F.y + u.y * s, z: P.F.z + u.z * s }, tol = UI.tolGuia(pt, pt.y); if (!(tol > 0)) return null;
      if (h < 0.2) {   // hid:ok tubo em pé: alinha a ALTURA
        var q = H.cota(pt.y, P.refs, tol); if (!q) return null;
        var sv = (q.y - P.F.y) / u.y; return sv > 0.05 ? { s: sv, y: q.y, guias: [{ a: q.anc, b: { x: pt.x, y: q.y, z: pt.z }, tipo: "cota", rotulo: q.rotulo }] } : null;   // hid:ok 5 cm
      }
      var r = H.encaixar({ x: pt.x, z: pt.z }, P.refs, { tol: tol, de: { x: P.F.x, z: P.F.z }, dir: { x: u.x / h, z: u.z / h } }); if (!r) return null;
      var sh = ((r.p.x - P.F.x) * u.x + (r.p.z - P.F.z) * u.z) / (h * h); return sh > 0.05 ? { s: sh, y: P.F.y + u.y * sh, guias: r.guias } : null;   // hid:ok 5 cm
    },

    /* ------------------------------------------------ o mouse */
    _naVista: function (ev) { var v = U._vista(); return !!(v && ev.target && v.contains(ev.target) && !(ev.target.closest && ev.target.closest("button,input,select,textarea,a,[role=dialog]"))); },
    _mover: function (ev) {
      if (U._pux) {
        var P = U._pux; if (!P.on && Math.hypot(ev.clientX - P.x0, ev.clientY - P.y0) < PX_ARRASTO) return;
        ev.preventDefault(); ev.stopPropagation();
        P.on = true; var c = U._compEm(ev.clientX, ev.clientY, P), H = dep("HidGuias");
        if (c == null) status("O tubo está de topo nesta vista: puxe a ponta em outra vista.");
        else {
          var al = U._alinhar(c, P, ev); if (al) c = al.s;
          if (H) { if (al) H.desenhar(al.guias, al.y, function () { return !!(U._pux && U._pux.on); }); else H.limpar(); }
          P.comp = c; status("Comprimento: " + fmt(c) + " m (" + (c >= P.L ? "+" : "−") + fmt(Math.abs(c - P.L)) + " m)" + (al ? ", alinhado " + al.guias[0].rotulo : "") + ". Solte para gravar, Esc cancela, Alt solta o alinhamento.");
        }
        U._pintar(); return;
      }
      var f = U.ferramenta(); if (!f) { if (U.a || U._sobre) U.soltar(); return; }
      if (U.a && U.a.f !== f) U.soltar();
      U._xy = { x: ev.clientX, y: ev.clientY };
      var antes = U._sobre ? U._sobre.id : null; U._sobre = U._naVista(ev) ? U.pegarClique(ev.clientX, ev.clientY) : null;
      if (U._sobre && U.a && U._sobre.id !== U.a.id) { var r = U._par(f, U._sobre); if (antes !== U._sobre.id) status(r.ok ? "Clique para ligar: " + r.rotulo + (arr(r.notas).length ? " (" + r.notas.join("; ") + ")" : "") + (arr(r.avisos).length ? ". ATENÇÃO: " + r.avisos.join("; ") : "") : r.motivo); }
      if (U._sobre || U.a || antes) U._pintar();
    },
    _apertar: function (ev) {
      if (ev.button !== 0 || U._pux) return;
      var f = U.ferramenta(); if (!f || !U._naVista(ev)) return;
      var t = U.pegarClique(ev.clientX, ev.clientY);
      if (!t) {
        /* com um tubo escolhido e o clique numa parede: a pessoa quer a parede — solta o tubo e o clique segue para o Aparar de sempre */
        if (U.a && U._solido(U._sob(ev.clientX, ev.clientY))) U.soltar("Tubo solto: agora é a parede."); else if (U.a) status("Clique em cima de um tubo. Esc cancela.");
        return;
      }
      ev.preventDefault(); ev.stopImmediatePropagation(); U._eng = Date.now(); U._clicar(f, t);
    },
    /* o resto do MESMO clique (mousedown, pointerup, click…) não pode chegar na vista: ela selecionaria a peça ou pegaria a parede de trás */
    _engolir: function (ev) {
      if (ev.type === "pointerup" && U._pux) { U._largar(ev); return; }
      if (U._eng && Date.now() - U._eng < 1500 && ev.button === 0) { ev.preventDefault(); ev.stopImmediatePropagation(); if (ev.type === "click") U._eng = 0; }   // hid:ok ms: um clique demorado
    },
    _largar: function (ev) {
      var P = U._pux; U._pux = null; if (dep("HidGuias")) dep("HidGuias").limpar(); if (!P.on) { U._pintar(); return; }
      ev.preventDefault(); ev.stopPropagation(); U._arrT = Date.now(); U._pintar();
      if (Math.abs(P.comp - P.L) < 0.005) return;   // hid:ok meio centímetro
      var r = dep("HidCanto").esticar(estado(), P.id, P.k, P.comp, { avaliarFam: aval });
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return; }
      if (U._gravar(r, "puxar")) { status(r.mensagem + ". Ctrl+Z desfaz."); try { dep("BimInstCon").atualizar(); } catch (e) {} } else status("O editor recusou: nada foi gravado.");
    },
    _tecla: function (ev) {
      /* ESPAÇO aceita o tracejado, como na sugestão do traço (23/12/2026): o tubo sob o cursor é o 2º tubo */
      if ((ev.key === " " || ev.code === "Space") && U.a && U._sobre && U._sobre.id !== U.a.id && !ev.ctrlKey && !ev.altKey && !ev.metaKey) {
        var HS = dep("HidSugestao"), f = U.ferramenta(); if (!f || (HS && !HS.enterLivre(ev, document, true))) return;
        ev.preventDefault(); ev.stopImmediatePropagation(); if (!ev.repeat) U._clicar(f, U._sobre); return;
      }
      if (ev.key !== "Escape" && ev.keyCode !== 27) return;   // hid:ok 27 = Esc
      if (U._pux) { U._pux = null; if (dep("HidGuias")) dep("HidGuias").limpar(); U._arrT = Date.now(); ev.stopImmediatePropagation(); U._pintar(); status("Cancelado: o tubo ficou como estava."); return; }
      if (U.a) { ev.stopImmediatePropagation(); U.soltar("1º tubo solto. Clique outro, ou Esc de novo para sair da ferramenta."); }
    },

    /* ------------------------------------------------ o desenho (px da tela, redesenhado a cada quadro porque a vista pode girar) */
    _pintar: function () {
      if (typeof document === "undefined") return;
      if (!U._el) { U._el = document.createElementNS(NS, "svg"); U._el.setAttribute("class", "hid-canto"); U._el.setAttribute("aria-hidden", "true"); U._el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:39;pointer-events:none;display:none"; document.body.appendChild(U._el); }
      var ativo = !!(U.a || U._sobre || (U._pux && U._pux.on));
      U._el.style.display = ativo ? "" : "none";
      if (!(U._pux && U._pux.on) && U._bta) { U._bta = false; var T0 = dep("BimTuboArraste"); if (T0) T0.limpar(); }
      if (!ativo) { while (U._el.firstChild) U._el.removeChild(U._el.firstChild); if (U._raf) { cancelAnimationFrame(U._raf); U._raf = null; } U._sig = null; return; }
      U._quadro();
      if (!U._raf) U._raf = requestAnimationFrame(function passo() { U._raf = null; if (!(U.a || U._sobre || (U._pux && U._pux.on))) return; if (U.a && !U.ferramenta()) { U.soltar(); return; } U._quadro(); U._raf = requestAnimationFrame(passo); });
    },
    _quadro: function () {
      var K = dep("BimInstCon"), pr = K ? K._projetor() : null, L = [], por = {}; if (!pr) return;
      trechos().forEach(function (t) { por[t.id] = t; });
      function linha(a, b, cls) { var p = pr(a), q = pr(b); if (p && q) L.push([cls, p.x, p.y, q.x, q.y]); }
      function tubo(id, cls) { var t = por[id]; if (t) linha(t.p1, t.p2, cls); }
      if (U._pux) {
        var P = U._pux, fim = { x: P.F.x + P.u.x * P.comp, y: P.F.y + P.u.y * P.comp, z: P.F.z + P.u.z * P.comp }, rot = fmt(P.comp) + " m";
        /* O TUBO DE VERDADE enquanto se puxa (25/12/2026, js/bimtuboarraste.js): o tubo como vai ficar (diâmetro, cor) e, tracejado, o pedaço que sai */
        var T = dep("BimTuboArraste"), t0 = por[P.id];
        if (T && t0) {
          var q = T.quadro(estado(), [{ op: "trecho", id: t0.id, sistema: t0.sistema, dn: t0.dn, material: t0.material, p1: P.k === "p1" ? fim : t0.p1, p2: P.k === "p2" ? fim : t0.p2 }]);
          if (q.tubos[0]) rot = T.medida(q.tubos[0]);
          var sigT = JSON.stringify([q.tubos.map(function (t) { return [pr(t.p1), pr(t.p2)]; })]); if (sigT !== U._sigT || !U._bta) { U._sigT = sigT; T.desenhar(q, {}); U._bta = true; }
          if (P.comp < P.L) linha(fim, P.Q, "sai");
        } else { linha(P.F, P.comp < P.L ? fim : P.Q, "sel"); linha(P.Q, fim, P.comp < P.L ? "sai" : "prev"); }
        var pf = pr(fim); if (pf) L.push(["txt", pf.x + 14, pf.y - 10, rot]);   // hid:ok px
      } else {
        if (U.a) tubo(U.a.id, "sel");
        /* já com o 1º clique: o tracejado sai da ponta, no eixo do tubo, até a altura do cursor */
        var tA = U.a && !U._sobre && U._xy ? por[U.a.id] : null;
        if (tA) {
          var vx = { x: tA.p2.x - tA.p1.x, y: tA.p2.y - tA.p1.y, z: tA.p2.z - tA.p1.z }, LA = Math.sqrt(vx.x * vx.x + vx.y * vx.y + vx.z * vx.z), uA = { x: vx.x / LA, y: vx.y / LA, z: vx.z / LA }, nA = { x: -uA.x, y: -uA.y, z: -uA.z };
          [[tA.p1, tA.p2, uA], [tA.p2, tA.p1, nA]].forEach(function (g) {
            var c = U._compEm(U._xy.x, U._xy.y, { F: g[0], u: g[2], L: LA });
            if (c != null && c > LA + 0.02 && c < 60) linha(g[1], { x: g[0].x + g[2].x * c, y: g[0].y + g[2].y * c, z: g[0].z + g[2].z * c }, "prev");   // hid:ok m
          });
        }
        if (U._sobre && (!U.a || U._sobre.id !== U.a.id)) tubo(U._sobre.id, "sobre");
        if (U.a && U._sobre && U._sobre.id !== U.a.id) {
          var r = U._par(U.a.f, U._sobre);
          if (r.ok) {
            r.previa.forEach(function (s) { linha(s.a, s.b, "prev"); });
            var pj = pr(r.ponto); if (pj) { L.push(["no", pj.x, pj.y]); L.push(["txt", pj.x + 14, pj.y - 12, r.rotulo]); if (arr(r.avisos).length) L.push(["nao", pj.x + 14, pj.y + 6, "Confira antes: veja o aviso embaixo"]); }   // hid:ok px
          } else { var ps = pr(U._sobre.p); if (ps) L.push(["nao", ps.x + 14, ps.y - 12, "Não liga: veja o motivo embaixo"]); }   // hid:ok px
        }
      }
      var sig = JSON.stringify(L, function (k, v) { return typeof v === "number" ? Math.round(v * 2) / 2 : v; }); if (sig === U._sig) return; U._sig = sig;   // hid:ok meio pixel
      while (U._el.firstChild) U._el.removeChild(U._el.firstChild);
      var EST = { sel: ["#1d6fd8", 5, "", 0.55], sobre: ["#f59e0b", 5, "", 0.55], prev: ["#e11d1d", 2, "9 6", 1], sai: ["#8a8a8a", 2, "3 5", 1] };   // hid:ok base do id e espessuras em px
      function cria(tag, at, txt) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (txt != null) e.textContent = txt; U._el.appendChild(e); return e; }
      L.forEach(function (q) {
        var s = EST[q[0]];
        if (s) { var at = { x1: q[1], y1: q[2], x2: q[3], y2: q[4], stroke: s[0], "stroke-width": s[1], "stroke-opacity": s[3], "stroke-linecap": "round", "data-hc": q[0] }; if (s[2]) at["stroke-dasharray"] = s[2]; cria("line", at); }   // hid:ok índices e px
        else if (q[0] === "no") cria("circle", { cx: q[1], cy: q[2], r: 5, fill: "#fff", stroke: "#e11d1d", "stroke-width": 2, "data-hc": "no" });   // hid:ok px
        else cria("text", { x: q[1], y: q[2], fill: q[0] === "nao" ? "#8a5a00" : "#b01414", stroke: "#fff", "stroke-width": 4, "paint-order": "stroke", "font-size": 13, "font-weight": 600, "font-family": "sans-serif", "data-hc": q[0] }, q[3]);   // hid:ok px
      });
    },

    ligar: function () {
      if (U._on || typeof window === "undefined" || !window.addEventListener) return; U._on = true;
      window.addEventListener("pointermove", U._mover, true); window.addEventListener("pointerdown", U._apertar, true);
      ["mousedown", "pointerup", "mouseup", "click", "dblclick"].forEach(function (t) { window.addEventListener(t, U._engolir, true); });
      window.addEventListener("pointercancel", function () { if (U._pux) { U._pux = null; if (dep("HidGuias")) dep("HidGuias").limpar(); U._pintar(); } }, true);
      window.addEventListener("keydown", U._tecla, true);
    }
  };
  global.HidCantoUI = U; U.ligar();
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
