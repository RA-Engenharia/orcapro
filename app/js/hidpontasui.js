/* =====================================================================
 * hidpontasui.js (HidPontasUI) — AS PONTAS SOLTAS NA TELA (fiação FINA do js/hidpontas.js; pedido 276, 30/12/2026). ES5.
 *
 *  · marcas     um anel vermelho em cada ponta que ficou sem ligação, na vista ativa (planta, corte ou 3D). É um desenho por cima da tela: não recebe o mouse, não entra na
 *               prancha nem na exportação. O fim de verdade (ventilação aberta, espera, saída para a rede) não é marcado: quem decide é o BimInst.conectividade.
 *  · ligar      "Ligar pontas soltas" (fita e aba da seleção): com seleção, só as dela; sem seleção, o projeto todo. Mostra a prévia; Enter aplica num lote só, Esc cancela.
 *  · ímã        a peça recém-posta (ou a ponta recém-puxada) perto do que falta já entra ligada, e a barra curta diz o que foi ajustado e deixa trocar (js/hidligacaixaui.js).
 *  · itensMenu  botão direito no tubo com ponta solta: ligar só ele, ou dizer que ali é o fim da rede.
 *
 * ⚠ Mudar o caimento de tubo desenhado aparece só como oferta (na barra e no botão direito): nunca é o que entra sozinho.
 * ===================================================================== */
(function (global) {
  "use strict";
  var ID = "hid-ligar-pontas", NS = "http://www.w3.org/2000/svg", ESPERA = 350, RAIO = 8, MAX = 200;   // hid:ok ms, px e quantidades de tela
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function B() { return global.BIM || null; }
  function M() { return dep("HidPontas", "./hidpontas.js"); }
  function BR() { return dep("HidLigaCaixaUI", "./hidligacaixaui.js"); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function aviso(t) { status(t); try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} }
  function maiuscula(s) { s = txt(s); return s.charAt(0).toUpperCase() + s.slice(1); }
  function semEdit(u) { return txt(u).replace(/^edit:/, ""); }
  function n(q, um, varios) { return q + " " + (q === 1 ? um : varios); }
  function agora() { return new Date().getTime(); }
  function idLote(p) { return p + "-" + agora().toString(36); }   // hid:ok base 36 do id

  var U = {
    VERSAO: 1, ID_CMD: ID, marcas: [], _el: null, _t: null, _raf: null, _ate: 0, _sig: null, _vis: null, _visT: 0, _nOps: null, _pend: null, _st: null,
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _ctx: function () {
      var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; }
      return e && e.estado && M() ? { b: b, estado: e.estado, avaliarFam: b.familiaAvaliar, ops: b.editarOps ? b.editarOps() : [] } : null;
    },
    _sel: function () { var b = B(); try { return arr(b && b.selecao ? b.selecao().uids : []).map(semEdit); } catch (e) { return []; } },
    /* a marca só na disciplina que trabalha com a rede: na Hidráulica e na Coordenação; na Estrutura e na Elétrica ela seria recado de assunto alheio */
    _disciplina: function () { var D = global.BimDisciplinas, a = null; try { a = D && D.atual ? D.atual() : null; } catch (e) { a = null; } return !a || a === "hidraulica" || a === "completo"; },

    /* ================================================================ AS MARCAS */
    /* o gancho de toda reconstrução (js/biminstui.js). A conta sai depois de um respiro: num arraste ou num lote grande vale só a última */
    aoReconstruir: function () {
      if (!global.document || !global.setTimeout) return; if (U._t) global.clearTimeout(U._t);
      U._t = global.setTimeout(function () { U._t = null; U.remarcar(); }, ESPERA);
    },
    remarcar: function () {
      var c = U._ativo() ? U._ctx() : null, H = M(), L = [], antes = U.marcas, nA = U._nOps, R = global.BimInstUI && global.BimInstUI._ultimaRede; if (!H) return [];
      if (c && arr(c.estado.instalacoes && c.estado.instalacoes.trechos).length) { try { L = H.soltas(c.estado, c.avaliarFam, R || null).slice(0, MAX); } catch (e) { L = []; } }
      U.marcas = L.map(function (s) { return { trecho: txt(s.trecho), x: s.x, y: s.y, z: s.z, sistema: s.sistema }; }); U._nOps = c ? c.ops.length : null; U._vis = null; U._sig = null;   /* null, e não "": sem marca nenhuma o desenho de antes também tem de sair */
      U._contarNovas(c, antes, nA); U._acordar(); return U.marcas;
    },
    /* o comando que deixou ponta solta sem ninguém ver (apagar uma peça no meio da rede): diz quantas e o que fazer. Desenhar tubo deixa ponta solta de propósito: não fala nada */
    _contarNovas: function (c, antes, nA) {
      if (!c || nA == null || c.ops.length !== nA + 1) return; var op = c.ops[c.ops.length - 1], apagou = op && (op.op === "apagar" || (op.op === "lote" && /^(delete|modificar|hidautocorrige|)$/.test(txt(op.origem)) && arr(op.ops).some(function (q) { return q.op === "apagar"; }))); if (!apagou) return;
      var m = {}; antes.forEach(function (a) { m[a.trecho] = (m[a.trecho] || 0) + 1; }); var novas = U.marcas.filter(function (a) { if (m[a.trecho] > 0) { m[a.trecho]--; return false; } return true; }).length;
      if (novas) status((novas === 1 ? "Ficou 1 ponta solta, marcada" : "Ficaram " + novas + " pontas soltas, marcadas") + " em vermelho. Use Ligar pontas soltas, ou Ctrl+Z desfaz.");
    },
    _acordar: function () { U._ate = agora() + 700; if (!U._raf && global.requestAnimationFrame) U._raf = global.requestAnimationFrame(U._passo); },   // hid:ok ms: depois do último movimento o desenho para de rodar
    _passo: function () {
      U._raf = null; var mudou = false; try { mudou = U._quadro(); } catch (e) { mudou = false; } if (mudou) U._ate = agora() + 700;   // hid:ok ms
      if (U.marcas.length && agora() < U._ate) U._raf = global.requestAnimationFrame(U._passo);
    },
    _folha: function () {
      var d = global.document; if (U._el && U._el.parentNode) return U._el; if (!d || !d.body) return null;
      U._el = d.createElementNS(NS, "svg"); U._el.setAttribute("class", "hid-pontas"); U._el.setAttribute("aria-hidden", "true"); U._el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:38;pointer-events:none"; d.body.appendChild(U._el); return U._el;
    },
    /* as marcas que aparecem na vista ativa: o tubo tem de estar desenhado nela (pavimento, corte, disciplina e o que a pessoa escondeu) */
    _visiveis: function () {
      var C = global.HidCantoUI, v = C && C._vista ? C._vista() : null, id = v ? v.getAttribute("data-vista") : "3d", D = global.Bim2D, k = id && id !== "3d" && D && D._cache && D._cache[id] ? D._cache[id].dados : null, t = agora();
      if (U._vis && U._vis.id === id && U._vis.dados === k && (id && id !== "3d" || t - U._visT < 1500)) return U._vis.L;   // hid:ok ms: no 3D a lista do que está aceso custa
      var T = {}, c = U._ctx(), L = [], f = null; arr(c && c.estado.instalacoes && c.estado.instalacoes.trechos).forEach(function (q) { T[txt(q.id)] = q; });
      try { f = C && C._filtro ? C._filtro() : null; } catch (e) { f = null; }
      L = U.marcas.filter(function (m) { return T[m.trecho] && (!f || f(T[m.trecho])); });
      /* ⚠ vale o tubo DESENHADO na vista, e não "o que está sob o ponto": o ramal em pé é um símbolo na planta, o clique ali pega o tubo vizinho e a marca dele sumia */
      if (k && k.linhasUd) { var des = {}; arr(k.linhasUd).forEach(function (q) { if (q && q.u) des[q.u] = 1; }); L = L.filter(function (m) { return des["edit:" + m.trecho]; }); }
      U._vis = { id: id, dados: k, L: L }; U._visT = t; return L;
    },
    /* desenha; true = alguma coisa mudou de lugar (o laço continua acordado) */
    _quadro: function () {
      var K = global.BimInstCon, C = global.HidCantoUI, el = U._folha(); if (!el) return false;
      var v = C && C._vista ? C._vista() : null, r = v && v.getClientRects().length ? v.getBoundingClientRect() : null, pr = U.marcas.length && r && r.width > 1 && U._disciplina() && K && K._projetor ? K._projetor() : null;   // hid:ok px: vista fechada mede zero
      var P = [], s = ""; if (pr) U._visiveis().forEach(function (m) { var q = pr(m); if (q && q.x > r.left && q.x < r.right && q.y > r.top && q.y < r.bottom) P.push(q); });
      s = P.map(function (q) { return Math.round(q.x * 2) + "," + Math.round(q.y * 2); }).join(" "); if (s === U._sig) return false; U._sig = s;   // hid:ok meio pixel
      while (el.firstChild) el.removeChild(el.firstChild);
      P.forEach(function (q) { [["#fff", 5], ["#d1172a", 2.2]].forEach(function (e) { var o = global.document.createElementNS(NS, "circle"); o.setAttribute("cx", q.x); o.setAttribute("cy", q.y); o.setAttribute("r", RAIO); o.setAttribute("fill", "none"); o.setAttribute("stroke", e[0]); o.setAttribute("stroke-width", e[1]); if (e[1] > 3) o.setAttribute("stroke-opacity", ".8"); el.appendChild(o); }); });   // hid:ok espessuras em px
      return true;
    },

    /* ================================================================ O ÍMÃ: a peça recém-posta, a ponta recém-puxada */
    /* a op que está dentro (a tela grava tudo em lote): só o lote de UMA op, de ferramenta que põe ou estica */
    _soUma: function (o) {
      if (!o) return null; if (o.op !== "lote") return o; var L = arr(o.ops); return L.length === 1 && /^(|modificar|hidcanto|hidarrastar)$/.test(txt(o.origem)) ? L[0] : null;
    },
    /* chamado pelo editOp ANTES de gravar: devolve o lote já com a ligação, ou null */
    aoGravar: function (o, estado, ops, avaliar, kitLigado) {
      var H = M(), q = U._soUma(o); if (!H || !q || !U._ativo() || !/^(familia|peca|trecho)$/.test(txt(q.op))) return null;
      if (kitLigado && q.op === "familia") return null;   /* o automático ligado: o kit da louça monta a rede dela */
      var r = null; try { r = H.aoPor({ estado: estado, avaliarFam: avaliar, ops: ops }, q, {}); } catch (e) { r = null; } if (!r) return null;
      U._pend = { base: q, id: idLote("ima"), nOps: arr(ops).length, r: r, atual: r.opcoes.filter(function (x) { return x.ok && !x.sim && x.como === r.como; })[0] || null };
      if (global.setTimeout) global.setTimeout(U._mostrarBarra, 90);   // hid:ok ms: depois da dica que a ferramenta escreve
      return r.ligou ? U._lote(U._pend, U._pend.atual) : null;
    },
    _lote: function (d, q) { var b = q && q.base ? q.base : d.base; return { op: "lote", id: d.id, origem: "hid-ima", pedido: q ? q.texto : "", ops: (b ? [b] : []).concat(q ? q.ops : []) }; },
    _mostrarBarra: function () {
      var p = U._pend, c = U._ctx(), K = BR(); U._pend = null; if (!p || !c || !K || c.ops.length !== p.nOps + 1) return;
      U._barra(p, p.atual); status(p.atual ? maiuscula(p.atual.texto) + ". Um Ctrl+Z desfaz tudo." : "O tubo " + p.r.ponta.trecho + " não ligou sozinho: só fecha mudando o caimento dele. Escolha na barra, ou deixe solto.");
    },
    _barra: function (p, atual) {
      var K = BR(), op = p.r.opcoes.filter(function (x) { return x.ok; }), v = {}; op = op.filter(function (x) { if (v[x.como]) return false; v[x.como] = 1; return true; });   /* um botão por jeito de ligar: o primeiro que fechou */
      var pose = { x: p.r.ponta.x, y: p.r.ponta.y, z: p.r.ponta.z }, d = { titulo: "Como ligar a ponta do tubo", modo: atual ? atual.como : "solto", r: { texto: atual ? atual.texto : p.r.ligou === false ? "só liga mudando o caimento: " + p.r.texto : "a ponta ficou solta", pose: pose }, lote: K._topo(),
        aplicar: function (r) { return U._lote(p, r.q); },
        html: function (x) {
          var h = "", at = x.r.q === undefined ? atual : x.r.q; op.forEach(function (q, i) { h += '<button type="button" data-hlc="op' + i + '"' + (q === at ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + ' title="' + esc(maiuscula(q.texto) + (q.sim ? ". O caimento de tubo desenhado só muda com o seu sim." : "")) + '">' + esc(q.nome) + "</button>"; });
          return h + '<button type="button" data-hlc="solto"' + (at ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"') + ' title="A ponta fica solta e marcada em vermelho">Deixar solto</button><span class="hlc-m" data-hlc-aviso>' + esc(maiuscula(x.r.texto)) + "." + (at && arr(at.avisos).length ? " Atenção: " + esc(at.avisos[0]) + "." : "") + "</span>";
        },
        escolher: function (k) {
          var q = k === "solto" ? null : op[Number(k.slice(2))], t = K._topo(); if (k !== "solto" && !q) return false;   // hid:ok o prefixo "op"
          if (!q && !p.base) { K.fechar(); if (t.n !== d.lote.n || t.id !== d.lote.id || !B().desfazer()) { aviso("O modelo mudou depois da ligação: desfaça com Ctrl+Z."); return false; } status("A ponta do tubo " + p.r.ponta.trecho + " voltou a ficar solta."); return true; }   /* pelo botão direito não há peça nova: soltar é desfazer */
          return K._regravar(d, { q: q, texto: q ? maiuscula(q.texto) : "A ponta ficou solta", pose: pose, avisos: q ? arr(q.avisos) : [] }, q ? q.como : "solto");
        } };
      K._mostrar(d); return d;
    },

    /* ================================================================ LIGAR PONTAS SOLTAS */
    ligar: function (ids) {
      var c = U._ctx(), H = M(); if (!c) { aviso("Abra o projeto no BIM primeiro."); return null; } if (U._st) { status("Já estou ligando as pontas: Esc cancela."); return null; }
      var sel = arr(ids).length ? ids.map(semEdit) : U._sel(), ins = c.estado.instalacoes || {}, vale = {}; [ins.trechos, ins.pecas, c.estado.familias].forEach(function (L) { arr(L).forEach(function (q) { vale[txt(q.id)] = 1; }); });
      sel = sel.filter(function (i) { return vale[i]; });
      var st = H.iniciar(c, { ids: sel }); if (!st || !st.total) { status(sel.length ? "A seleção não tem ponta solta." : "Nenhuma ponta solta no projeto: a rede está toda ligada."); return { ok: false, total: 0 }; }
      U._st = st; st.nOps = c.ops.length; U._teclaSt(true); U._fatia(); return st;
    },
    /* uma ponta por vez, soltando a tela entre uma e outra: num projeto grande a conta de tudo prenderia a tela */
    _fatia: function () {
      var st = U._st; if (!st) return; status("Ligando pontas soltas: " + Math.min(st.n + 1, st.total) + " de " + st.total + "… Esc cancela.");
      global.setTimeout(function () { if (U._st !== st) return; var mais = false; try { mais = M().passo(st); } catch (e) { U._fimSt(); aviso("Não consegui fazer a conta (" + (e && e.message) + "). Nada foi mudado."); return; } if (mais) U._fatia(); else U._pronto(st); }, 0);
    },
    _teclaSt: function (liga) { if (!global.addEventListener) return; if (!U._kSt) U._kSt = function (e) { if (e.key === "Escape" && U._st) { e.preventDefault(); e.stopPropagation(); U._fimSt(); status("Cancelado: nada mudou."); } }; global[liga ? "addEventListener" : "removeEventListener"]("keydown", U._kSt, true); },
    _fimSt: function () { U._st = null; U._teclaSt(false); },
    _pronto: function (st) {
      U._fimSt(); var r = M().fim(st), K = global.HidKitUI, c = U._ctx(); if (!c || c.ops.length !== st.nOps) { aviso("O modelo mudou durante a conta: peça de novo."); return null; }
      if (!r.ligam) { var m = r.resta[0]; aviso((r.total === 1 ? "A ponta do tubo " + m.trecho + " não ligou: " : "Nenhuma das " + r.total + " pontas ligou. A primeira, do tubo " + m.trecho + ": ") + m.motivo + "."); if (r.total === 1 && m.sim) U.umaPonta(m.trecho); return r; }
      if (!K || !K._planoCorrigir) { aviso("A prévia do hidrossanitário não carregou."); return r; }
      var mud = {}, apg = {}; r.ops.forEach(function (q) { arr(q.op === "lote" ? q.ops : [q]).forEach(function (x) { arr(x.ids).concat(x.id != null ? [x.id] : []).forEach(function (i) { (x.op === "apagar" ? apg : mud)[txt(i)] = 1; }); }); });
      var P = K._planoCorrigir(K._ctx(), { ops: r.ops, texto: r.itens.filter(function (i) { return i.ok; }).map(function (i) { return i.texto + (i.avisos.length ? " (atenção: " + i.avisos[0] + ")" : ""); }).join("; "), mudados: Object.keys(mud), apagados: Object.keys(apg),
        restam: r.resta.map(function (i) { return { titulo: "ponta que continua solta", texto: "tubo " + i.trecho + ": " + i.motivo, ids: [i.trecho] }; }) }, "Ligar pontas soltas: " + r.texto);
      K._plano = P; K._planoUids = []; K._previa(P.ops); K._cardMostrar(P); status("Prévia: " + r.texto + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz."); return r;
    },
    /* uma ponta só (botão direito): entra o primeiro jeito que fecha e a barra deixa trocar, inclusive pelo que muda o caimento */
    umaPonta: function (id) {
      var c = U._ctx(), H = M(), K = BR(); id = semEdit(id); if (!c || !K) return null; var s = H.soltas(c.estado, c.avaliarFam).filter(function (q) { return txt(q.trecho) === id; })[0]; if (!s) { status("O tubo " + id + " não tem ponta solta."); return null; }
      var L = H.alvos(c, s, {}), r = null, mot = ""; for (var i = 0; i < L.length && i < H.GEO.tentativas && !r; i++) { var f = H.fechar(H._int.contexto(c), s, L[i], { todas: true }); if (f.ok || f.sim) r = f; else if (!mot) mot = f.motivo; }
      if (!r) { aviso("A ponta do tubo " + id + " não ligou: " + (mot || "não há boca nem tubo do mesmo sistema por perto") + "."); return null; }
      var boa = r.ok ? r.opcoes.filter(function (x) { return x.ok && !x.sim && x.como === r.como; })[0] : null, p = { base: null, id: idLote("ima"), nOps: c.ops.length, r: { opcoes: r.opcoes, ponta: { trecho: id, x: s.x, y: s.y, z: s.z } } }, d;
      if (boa && !c.b.editarLote(U._lote(p, boa))) { aviso("Não consegui gravar a ligação."); return null; }
      if (!boa) { U._oferta(p); return r; }
      d = U._barra(p, boa); status(maiuscula(boa.texto) + ". Um Ctrl+Z desfaz tudo."); return d;
    },
    /* nada fecha sem mudar o caimento: não grava nada, só oferece */
    _oferta: function (p) {
      var K = BR(), op = p.r.opcoes.filter(function (x) { return x.ok; }), d = { titulo: "Como ligar a ponta do tubo", modo: "solto", r: { texto: "", pose: p.r.ponta }, lote: K._topo(),
        html: function () { return op.map(function (q, i) { return '<button type="button" data-hlc="op' + i + '" aria-pressed="false" title="' + esc(maiuscula(q.texto)) + '">' + esc(q.nome) + "</button>"; }).join("") + '<span class="hlc-m" data-hlc-aviso>' + esc(maiuscula(op[0].texto)) + ". O caimento de tubo desenhado só muda com o seu sim.</span>"; },
        escolher: function (k) { var q = op[Number(k.slice(2))], b = B(); if (!q || !b) return false; K.fechar(); if (!b.editarLote(U._lote(p, q))) { aviso("Não consegui gravar a ligação."); return false; } status(maiuscula(q.texto) + ". Um Ctrl+Z desfaz."); return true; } };   // hid:ok o prefixo "op"
      K._mostrar(d); return d;
    },
    /* "ali a rede acaba" (js/hidpontas.js, fimDaRede): a ponta deixa de ser marcada */
    fimDaRede: function (id) {
      var c = U._ctx(), r; id = semEdit(id); if (!c) return false; r = M().fimDaRede(c, id); if (!r.ok) { aviso("Não marquei como fim da rede: " + r.motivo + "."); return false; }
      if (!c.b.editarLote({ op: "lote", id: idLote("fimrede"), origem: "hid-fim-rede", pedido: "a ponta do tubo " + id + " é o fim da rede", ops: r.ops })) { aviso("Não consegui gravar."); return false; }
      status("A ponta do tubo " + id + " ficou como fim da rede: não é mais marcada. Ctrl+Z desfaz, e as Propriedades do tubo mudam em Continua fora do modelo."); return true;
    },
    /* a marca debaixo do cursor. ⚠ Na planta o ramal em pé é um ponto, e a louça fica em cima dele: o clique ali pega a louça ou o tubo vizinho, nunca o tubo da marca */
    _sobMarca: function (ev) {
      var K = global.BimInstCon, pr = ev && K && K._projetor ? K._projetor() : null, d = RAIO + 6, q = null; if (!pr) return "";   // hid:ok px de folga em volta do anel
      U._visiveis().forEach(function (m) { var p = pr(m), e = p ? Math.sqrt((p.x - ev.clientX) * (p.x - ev.clientX) + (p.y - ev.clientY) * (p.y - ev.clientY)) : Infinity; if (e <= d) { d = e; q = m; } }); return q ? q.trecho : "";
    },
    itensMenu: function (o) {
      if (!U._ativo() || !U.marcas.length || !U._disciplina()) return []; var uid = "", clicado = o && o.uid ? semEdit(o.uid) : "", c, f; try { uid = U._sobMarca(o && o.ev); } catch (e) { uid = ""; }
      if (!uid && U.marcas.some(function (m) { return m.trecho === clicado; })) uid = clicado;
      if (!uid) {   /* a louça ou a caixa com ponta solta em volta */
        c = U._ctx(); f = c && arr(c.estado.familias).concat(arr(c.estado.instalacoes && c.estado.instalacoes.pecas)).filter(function (q) { return txt(q.id) === clicado; })[0];
        if (!f || !U.marcas.some(function (m) { return Math.abs(m.x - f.x) <= 1 && Math.abs(m.z - f.z) <= 1; })) return [];   // hid:ok 1 m: o que está em volta da peça
        return [{ id: ID, rotulo: "Ligar as pontas soltas em volta", topo: true, fn: function () { U.ligar([clicado]); } }];
      }
      return [{ id: ID, rotulo: "Ligar a ponta solta", topo: true, fn: function () { U.umaPonta(uid); } }, { id: "hid-fim-rede", rotulo: "A ponta é o fim da rede", topo: true, fn: function () { U.fimDaRede(uid); } }];
    },

    registrar: function (reg, R) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      if (!(R.comando && R.comando(ID))) try {
        R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-ligar-pontas", rotulo: "Ligar pontas\nsoltas", icone: "conexao",
          dica: "Liga as pontas de tubo que ficaram soltas (marcadas em vermelho): as da seleção, ou as do projeto todo se nada estiver selecionado. Estica o tubo, desce a caixa, põe o prolongador ou um desvio curto, sem mudar diâmetro nem caimento. Mostra a prévia; Enter aplica, um Ctrl+Z desfaz." }]);
      } catch (e) {}
      reg[ID] = function () { U.ligar(); return true; };
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar([ID], "hidraulica"); } catch (eD) {}
      return true;
    },
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando(ID))) return false;
        var reg = {}; U.registrar(reg, R); Cm.registrar(reg); var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita(); return true;
      } catch (e) { return false; }
    }
  };
  /* o mesmo gancho do js/hidcaixa90ui.js: o registrar do projeto inteligente chama o meu */
  (function embrulhar() {
    var K = global.HidKitUI; if (!K || K._hidPontasEmbrulho) return; K._hidPontasEmbrulho = true; var origR = K.registrar;
    if (typeof origR === "function") K.registrar = function (reg, R) { var r = origR.apply(this, arguments); try { U.registrar(reg, R); } catch (e) {} return r; };
  })();
  global.HidPontasUI = U;
  if (global.document && global.setTimeout) {
    global.setTimeout(function () { U._registrarTarde(); }, 0);
    /* a vista mexeu (roda, arraste, janela): o desenho acompanha; parada, nada roda */
    ["wheel", "pointermove", "pointerdown", "pointerup", "keydown", "resize"].forEach(function (ev) { global.addEventListener(ev, function (e) { if (U.marcas.length && (ev !== "pointermove" || e.buttons)) U._acordar(); }, { capture: true, passive: true }); });
    global.setInterval(function () { if (U.marcas.length && !global.document.hidden && !U._raf) { U._ate = 0; U._raf = global.requestAnimationFrame(U._passo); } }, 1200);   // hid:ok ms: painel aberto, vista trocada por programa
  }
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
