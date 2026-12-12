/* =====================================================================
 * infcercaui.js — TELA DA CERCA PARAMÉTRICA (NativBIM Infra). Fiação fina sobre o motor js/infcerca.js.
 *
 * O QUE ESTÁ AQUI
 *   · A FERRAMENTA "Cerca" (sub p11-cerca do js/bimterrenoui.js, aba Terreno › Implantação): clique os pontos na planta ou no 3D; Enter cria;
 *     clicar perto do 1º ponto fecha o anel. "Cerca sobre a divisa" pega os vértices de uma Linha de divisa já desenhada (anel fechado).
 *   · A JANELA "Cercas" (js/infjanela.js: arrastar, ampliar, abrir em outra janela): lista as cercas, edita cada parâmetro (a op nova regera tudo),
 *     volta um campo ao padrão, relê a divisa, apaga, e mostra o resumo dos quantitativos.
 *   · O DESENHO: no 3D, mourões em INSTANCING (1 malha por tipo: ~330 por km), UMA malha de arame (a farpa vai na textura) e uma linha fina que
 *     mantém o arame visível de longe; na planta, a linha, um "x" em cada mourão (esticador maior) e o rótulo "CERCA – arame farpado N fios".
 *   · OS QUANTITATIVOS: cada cerca entra nos elementos do modelo do BIM (nº de mourões e esticadores, comprimento em planta e em verdadeira
 *     grandeza, m de arame com perda, grampos, volume de madeira).
 *
 *   · A SELEÇÃO (06/12/2026): clicar na cerca, na planta ou no 3D, a seleciona — a janela Cercas abre já nela, ela aparece destacada (laranja) e Delete a apaga (Ctrl+Z volta).
 *     ⚠ Seleção PRÓPRIA, não a do BIM (BimSelecao): as malhas da cerca são "sem raio" (mourão fino e arame de textura travavam o clique no terreno atrás) e o sistema de
 *       seleção do BIM só aceita peça com malha registrada. A cerca é pega por DISTÂNCIA (m na planta, px no 3D — js/infcerca.js `maisPerto` e `maisPertoTela`), no mesmo
 *       padrão do tubo e da linha de referência do Hidro. Ela e a seleção do BIM são exclusivas: pegar uma cerca limpa a do BIM, e o Delete só é nosso quando há cerca selecionada.
 *
 * OS VALORES INICIAIS são o "padrão do projetista (RA)": uma premissa de projeto, não uma norma — todos editáveis, e a op só grava o que o
 * projetista mudou (campo ausente = padrão), por isso a janela sabe dizer o que ainda é o padrão.
 * ⚠ A madeira é desenhada com a cor do eucalipto roliço (não há textura de roliço na biblioteca); o aviso fica no resumo da janela.
 * ES5 (js/): o 3D só monta buffers; a conta toda é do js/infcerca.js (roda no Node em tools/test-infcerca.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function CE() { return dep("InfCerca", "./infcerca.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return fin(Number(v)) && v != null ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }

  var SUB = "p11-cerca";
  var cfg = null;   /* o que a FERRAMENTA usa nas cercas novas (nasce do padrão RA) */
  var COR_SEL = 0xff7a00, COR_SEL_CSS = "#ff7a00";   /* laranja: não existe outra cor de destaque na cerca (madeira marrom, arame cinza) */
  function cfgPadrao() { var C = CE(), o = {}, k; if (!C) return o; for (k in C.PADRAO) o[k] = C.PADRAO[k]; return o; }
  function cfgAtual() { if (!cfg) cfg = cfgPadrao(); return cfg; }

  /* ------------------------------------------------------------------ texturas e materiais (uma vez por THREE) */
  var cacheMat = null;
  function canvasDe(w, h) { var d = global.document; if (!d || !d.createElement) return null; var c = d.createElement("canvas"); c.width = w; c.height = h; return c; }
  /* eucalipto roliço: marrom com veios verticais escuros (a coloração por mourão vem da cor da instância) */
  function texMadeira(T3) {
    var c = canvasDe(64, 128); if (!c || !c.getContext) return null;
    var g = c.getContext("2d"); if (!g) return null;
    g.fillStyle = "#d9cdb9"; g.fillRect(0, 0, 64, 128);   /* base clara e neutra: o tom do eucalipto vem da cor de cada instância */
    for (var i = 0; i < 26; i++) { var x = (i * 37 + 11) % 64, a = 0.10 + ((i * 53) % 10) / 70; g.fillStyle = "rgba(60,44,28," + a.toFixed(2) + ")"; g.fillRect(x, 0, 1 + (i % 3), 128); }
    var t = new T3.CanvasTexture(c); if (T3.RepeatWrapping) { t.wrapS = T3.RepeatWrapping; t.wrapT = T3.RepeatWrapping; }
    return t;
  }
  /* arame farpado: UM período da farpa (0,125 m) — o fio ao longo de u e o "x" da farpa; o resto é transparente (alphaTest) */
  function texArame(T3) {
    var c = canvasDe(64, 32); if (!c || !c.getContext) return null;
    var g = c.getContext("2d"); if (!g) return null;
    g.clearRect(0, 0, 64, 32);
    g.strokeStyle = "#ffffff"; g.lineWidth = 3; g.lineCap = "round";
    g.beginPath(); g.moveTo(0, 16); g.lineTo(64, 16); g.stroke();
    g.lineWidth = 2.5; g.beginPath(); g.moveTo(26, 4); g.lineTo(38, 28); g.moveTo(38, 4); g.lineTo(26, 28); g.stroke();
    var t = new T3.CanvasTexture(c); if (T3.RepeatWrapping) t.wrapS = T3.RepeatWrapping;
    t.generateMipmaps = false; if (T3.LinearFilter) { t.minFilter = T3.LinearFilter; t.magFilter = T3.LinearFilter; }
    return t;
  }
  function materiais(T3) {
    if (cacheMat && cacheMat.T3 === T3) return cacheMat;
    var tm = null, ta = null; try { tm = texMadeira(T3); } catch (e1) { tm = null; } try { ta = texArame(T3); } catch (e2) { ta = null; }
    cacheMat = {
      T3: T3,
      madeira: new T3.MeshStandardMaterial({ color: 0xffffff, map: tm || null, roughness: 0.92, metalness: 0 }),
      arame: new T3.MeshStandardMaterial({ color: 0xaab0b6, map: ta || null, alphaTest: ta ? 0.5 : 0, side: T3.DoubleSide, roughness: 0.42, metalness: 0.85 }),
      fio: new T3.LineBasicMaterial({ color: 0x8c9399 })
    };
    return cacheMat;
  }
  /* tons do eucalipto roliço (premissa visual, não dado de projeto): varia por mourão para não ficar com cara de clone */
  var TONS = [0xa98562, 0x9a7858, 0xb39070, 0xa28060, 0x8f6f52, 0xaa8766];   /* castanho acinzentado: eucalipto roliço descascado e seco */

  var InfCercaUI = {
    VERSAO: 1, SUB: SUB,
    _ui: null, _painel: null, _id: null, _mod: null,
    _sel: null, _grpSel: null, _teclas: false,
    cfg: function () { return JSON.parse(JSON.stringify(cfgAtual())); },
    ativo: function () { return !!(global.document && this._ui && this._ui.ativo && this._ui.ativo()); },
    _ops: function () { var b = global.BIM; try { return b && b.editarOps ? b.editarOps() : []; } catch (e) { return []; } },
    _enviar: function (o) { var b = global.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(o); return !!(b && b.instOp && b.instOp(o)); },
    toast: toast,
    novoId: function () { return "cer" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },

    /* ---------------- fita */
    botoes: function () {
      return [
        { id: SUB, rotulo: "Cerca", icone: "regua", grande: true, tipo: "alterna", dica: "Cerca de arame farpado paramétrica: clique os pontos (planta ou 3D) e Enter; clicar no 1º ponto fecha o anel. Mourão de eucalipto a cada 3,00 m, 5 fiadas, esticador mais grosso nos vértices e nas pontas — valores iniciais do padrão do projetista (RA), todos editáveis nas Propriedades. A base de cada mourão segue o terreno." },
        { id: "p11-cerca-divisa", rotulo: "Cerca sobre\na divisa", icone: "area", grande: true, dica: "Cria a cerca sobre uma Linha de divisa já desenhada (anel fechado, com esticador em cada vértice). Com mais de uma divisa, abre a janela Cercas para escolher." },
        { id: "p11-cercas", rotulo: "Cercas", icone: "tabela", grande: true, dica: "Janela das cercas do projeto: edita espaçamento, fiadas, diâmetros, esticador e escora; mostra o resumo dos quantitativos (mourões, arame, grampos, madeira)." }
      ];
    },
    registrar: function (R, reg, ui) {
      this._ui = ui; var self = this;
      if (!reg) return false;
      reg["p11-cerca-divisa"] = function () { self.cercaSobreDivisaBotao(); return true; };
      reg["p11-cercas"] = function () { self.abrirPainel(); return true; };
      this._ligarTeclas();
      return true;
    },

    /* ---------------- ferramenta: propriedades */
    paramsFerramenta: function () {
      var C = CE(), c = cfgAtual(), self = this, ps = [];
      if (!C) return ps;
      function ro(id, rot, v) { return { id: id, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v }; }
      function nm(campo, rot, un, passo, mult) { ps.push({ id: "b2f:p11:cerca:" + campo, rotulo: rot, unidade: un, tipo: "numero", passo: passo, valor: c[campo] == null ? "" : (mult ? Math.round(c[campo] * mult * 1e4) / 1e4 : c[campo]) }); }
      ps.push(ro("b2f:p11:cerca:selo", "Valores iniciais", C.NOME_PADRAO + " — todos editáveis"));
      nm("espacamento", "Espaçamento dos mourões", "m", "0.1");
      nm("comprimento", "Comprimento do mourão", "m", "0.1");
      nm("enterrado", "Enterrado", "m", "0.05");
      nm("diametro", "Diâmetro do mourão", "m", "0.01");
      nm("fiadas", "Fiadas de arame farpado", "un", "1");
      nm("fiadaBaixo", "Fiada de baixo, do chão", "m", "0.01");
      nm("fiadaTopo", "Fiada de cima, do topo", "m", "0.01");
      nm("esticDiametro", "Diâmetro do esticador", "m", "0.01");
      nm("esticCadaM", "Esticador a cada N m em reta longa (0 = desligado)", "m", "5");
      ps.push({ id: "b2f:p11:cerca:escora", rotulo: "Escora em cada esticador", tipo: "lista", valor: c.escora ? "sim" : "nao", opcoes: [{ id: "nao", rotulo: "Não" }, { id: "sim", rotulo: "Sim" }] });
      nm("perdaArame", "Perda de arame", "%", "1", 100);
      var p = C.parametros(c), livre = Math.round((p.comprimento - p.enterrado) * 1e4) / 1e4, al = C.alturasFiadas(livre, p.fiadas, p.fiadaBaixo, p.fiadaTopo);
      ps.push(ro("b2f:p11:cerca:livre", "Altura livre (calculada)", fm(livre, 2) + " m"));
      ps.push(ro("b2f:p11:cerca:alturas", "Alturas das fiadas (calculadas)", arr(al).map(function (a) { return fm(a, 2); }).join(" · ") + " m"));
      ps.push({ id: "b2f:p11:cerca:divisa", rotulo: "Sobre a divisa", tipo: "botao", rotuloBotao: "Cerca sobre a divisa…", fn: function () { self.cercaSobreDivisaBotao(); } });
      ps.push({ id: "b2f:p11:cerca:padrao", rotulo: "Padrão", tipo: "botao", rotuloBotao: "Voltar ao padrão do projetista (RA)", fn: function () { cfg = cfgPadrao(); self._repintarProps(); } });
      return ps;
    },
    _repintarProps: function () { try { if (global.BimShell && this._ui && this._ui.esquema) global.BimShell.pintarProps(this._ui.esquema(SUB)); } catch (e) {} },
    /* a propriedade mudou (id sem o prefixo "p11:cerca:"); devolve true se aceitou */
    mudarCfg: function (campo, valor) {
      var C = CE(), c = cfgAtual(); if (!C) return false;
      if (campo === "escora") { c.escora = valor === "sim" || valor === true; return true; }
      if (!C.FAIXA[campo]) return false;
      var v = valor === "" || valor == null ? null : num(valor, NaN);
      if (campo === "esticComprimento" && v == null) { c.esticComprimento = null; return true; }
      if (v == null || !fin(v)) return false;
      if (campo === "perdaArame") v = v / 100;
      var f = C.FAIXA[campo]; v = Math.min(f[1], Math.max(f[0], v)); if (campo === "fiadas" || campo === "grampos") v = Math.round(v);
      var antes = c[campo]; c[campo] = v;
      var inc = C.incoerencia(C.parametros(c));
      if (inc) { c[campo] = antes; toast(String(inc), "erro"); return false; }
      return true;
    },

    /* ---------------- seleção (clique na planta ou no 3D; Delete apaga) */
    selecionada: function () { return this._sel; },
    _elDe: function (id) { var st = estado(), r = null; arr(st && st.cercas).forEach(function (e) { if (e && e.ok && String(e.id) === String(id)) r = e; }); return r; },
    /* seleciona a cerca `id`: a janela Cercas abre/vai para ela, o destaque aparece na planta e no 3D. Devolve true se a cerca existe. */
    selecionar: function (id) {
      var el = this._elDe(id); if (!el) return false;
      var b = global.BIM; try { if (b && b.selecionar && b.selecao && arr(b.selecao().uids).length) b.selecionar([], "trocar"); } catch (e) { /* a seleção do BIM nunca impede a da cerca */ }
      this._sel = String(id); this._id = String(id);
      this.abrirPainel(id); this.atualizarRealce();
      try { if (global.BIM && global.BIM.dica) global.BIM.dica("Cerca selecionada: " + txt(el.nome) + ". Delete apaga (Ctrl+Z desfaz); Esc limpa."); } catch (e2) {}
      return true;
    },
    limpar: function () { if (this._sel == null) return false; this._sel = null; this.atualizarRealce(); this._refrescar(); return true; },
    /* clique na PLANTA (js/bim2dui.js, antes do SELECIONAR do BIM): p = [x, z] do projeto, tol em m. true = o clique era de uma cerca (o BIM não faz janela nem seleciona). */
    down2d: function (id, ev, p, tol) {
      var C = CE(); if (!C || !p || !ev || ev.button !== 0) return false;
      var SL = global.BimSelecao; if (SL && SL.ferramenta2d && SL.ferramenta2d()) return false;   /* ferramenta da vista armada: o clique é dela */
      var h = C.maisPerto(arr(estado() && estado().cercas), +p[0], +p[1], tol);
      if (h) { this.selecionar(h.id); return true; }
      this.limpar(); return false;
    },
    /* clique no 3D (js/bim.js sel3Clique, antes da peça sob o cursor): true = pegou uma cerca. Ctrl soma à seleção do BIM, então não toca na cerca. */
    clique3d: function (e) {
      var C = CE(), b = global.BIM; if (!C || !e || !b || !b.telaDe) return false;
      if (e.ctrlKey || e.metaKey) return false;
      var cs = arr(estado() && estado().cercas); if (!cs.length) { return false; }
      var h = C.maisPertoTela(cs, function (x, y, z) { return b.telaDe(x, y, z); }, e.clientX, e.clientY, 9);
      if (h) { this.selecionar(h.id); return true; }
      this.limpar(); return false;
    },
    /* Delete apaga a cerca selecionada (a op infCercaApagar vai para o desfazer do editor, como qualquer outra); Esc só limpa. Captura na janela: roda antes das teclas do BIM. */
    _ligarTeclas: function () {
      var self = this; if (this._teclas || !global.addEventListener) return; this._teclas = true;
      global.addEventListener("keydown", function (ev) {
        if (self._sel == null) return;
        var k = ev.key; if (k !== "Delete" && k !== "Del" && k !== "Escape") return;
        var t = ev.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) return;
        var d = global.document, raiz = d && d.querySelector ? (d.querySelector(".bim-revit") || null) : null; if (raiz && !(raiz.getClientRects && raiz.getClientRects().length)) return;
        if (!self._elDe(self._sel)) { self._sel = null; return; }
        try { var bb = global.BIM, us = bb && bb.selecao ? arr(bb.selecao().uids) : []; if (us.length) { self.limpar(); return; } } catch (eS) {}   /* o BIM tem peça selecionada depois da cerca (navegador, caixa): a tecla é dele */
        if (k === "Escape") { self.limpar(); return; }
        var id = self._sel; self._sel = null; self.apagar(id); self.atualizarRealce();
        try { if (self.toast) self.toast("Cerca apagada. Ctrl+Z desfaz.", "ok"); } catch (e) {}
        ev.preventDefault(); ev.stopPropagation();
      }, true);
    },
    /* o destaque: na planta um traçado laranja por cima (g.inf-cerca-sel, refeito a cada desenho da vista), no 3D um grupo de linhas e esferas */
    atualizarRealce: function () { this.realcarPlanta(); this.realcar3d(); },
    _caminhoSel: function () {
      var C = CE(), el = this._sel != null ? this._elDe(this._sel) : null; if (!C || !el) return "";
      var L = C.polilinhaDe(el), s = ""; L.forEach(function (q, i) { s += (i ? "L" : "M") + q.x + " " + q.z; });
      return s;
    },
    realcarPlanta: function (soId) {
      var d = global.document, P2 = global.Bim2D; if (!d || !P2 || !P2._cache) return;
      var caminho = this._caminhoSel();
      Object.keys(P2._cache).forEach(function (k) {
        if (soId != null && String(soId) !== String(k)) return;
        var c = P2._cache[k], svg = c && c.svg; if (!svg) return;
        var velho = svg.querySelector ? svg.querySelector("g.inf-cerca-sel") : null; if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
        if (!caminho) return;
        var NS = "http://www.w3.org/2000/svg", g = d.createElementNS(NS, "g"), pa = d.createElementNS(NS, "path");
        g.setAttribute("class", "inf-cerca-sel"); g.setAttribute("pointer-events", "none");
        pa.setAttribute("d", caminho); pa.setAttribute("fill", "none"); pa.setAttribute("stroke", COR_SEL_CSS); pa.setAttribute("stroke-width", "5"); pa.setAttribute("stroke-linejoin", "round"); pa.setAttribute("stroke-linecap", "round"); pa.setAttribute("opacity", "0.85"); pa.setAttribute("vector-effect", "non-scaling-stroke");
        g.appendChild(pa); svg.appendChild(g);
      });
    },
    /* depois que a vista 2D é redesenhada (js/bim2dui.js `_camadas`): o destaque volta por cima */
    aposDesenhar: function (id) { if (this._sel != null) this.realcarPlanta(id); },
    realcar3d: function () {
      var T3 = this._T3, grp0 = this._grp0; this._limparRealce3d();
      if (this._sel == null || !T3 || !grp0) return;
      var el = this._elDe(this._sel); if (!el || !el._g) return;
      try {
        var P = arr(el._g.postes), n = P.length, m = el.fechada ? n : n - 1, pos = [], i, a, c, h = (fin(el.alturaLivre) ? el.alturaLivre : 1.5) + 0.12;
        for (i = 0; i < m; i++) { a = P[i]; c = P[(i + 1) % n]; pos.push(a.x, (fin(a.y0) ? a.y0 : 0) + h, a.z, c.x, (fin(c.y0) ? c.y0 : 0) + h, c.z); }
        var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(pos, 3));
        var ln = new T3.LineSegments(g, new T3.LineBasicMaterial({ color: COR_SEL, depthTest: false, transparent: true })); ln.name = "cerca-sel-linha"; ln.renderOrder = 997; ln.frustumCulled = false; ln.raycast = function () {};
        var gr = new T3.Group(); gr.name = "inf-cerca-sel"; gr.userData.infCercaSel = true; gr.add(ln);
        /* uma esfera laranja no topo de cada mourão: a cerca selecionada se acha de longe */
        var gs = new T3.SphereGeometry(0.11, 8, 6), ms = new T3.MeshBasicMaterial({ color: COR_SEL, depthTest: false, transparent: true });
        P.forEach(function (q) { var s = new T3.Mesh(gs, ms); s.position.set(q.x, (fin(q.y0) ? q.y0 : 0) + h, q.z); s.renderOrder = 998; s.raycast = function () {}; gr.add(s); });
        grp0.add(gr); this._grpSel = gr;
      } catch (e) { /* o destaque nunca derruba o 3D */ }
    },
    _limparRealce3d: function () {
      var gr = this._grpSel; this._grpSel = null; if (!gr) return;
      try { if (gr.parent) gr.parent.remove(gr); gr.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); if (o.material && o.material.dispose) o.material.dispose(); }); } catch (e) {}
    },

    /* ---------------- criar */
    /* os campos que diferem do padrão RA (a op só grava o que o projetista mudou) */
    _difPadrao: function (c) { var C = CE(), d = {}, k; for (k in C.PADRAO) { if (c[k] !== C.PADRAO[k] && !(c[k] == null && C.PADRAO[k] == null)) d[k] = c[k]; } return d; },
    opDeCliques: function (pts, fechada, extra) {
      var C = CE(); if (!C) return null;
      var def = this._difPadrao(cfgAtual()), k; def.id = this.novoId(); def.pontos = arr(pts).map(function (q) { return { x: q.x, z: q.z }; });
      var n = this.lista().length + 1; def.nome = "Cerca " + n;
      if (fechada) def.fechada = true;
      if (extra) for (k in extra) def[k] = extra[k];
      return C.opCerca(def);
    },
    divisas: function () { var st = estado(), tr = st && st.terreno; return arr(tr && tr.divisas).filter(function (d) { return d && d.ok && arr(d.contorno).length >= 3; }); },
    cercaSobreDivisa: function (divisaId) {
      var C = CE(), dv = this.divisas().filter(function (d) { return divisaId == null || String(d.id) === String(divisaId); })[0];
      if (!C || !dv) return null;
      var o = this.opDeCliques(dv.contorno, true, { divisaId: String(dv.id), nome: "Cerca sobre a divisa " + dv.id });
      if (!o) return null;
      this._enviar(o); this._id = o.id; this._refrescar();
      return o;
    },
    cercaSobreDivisaBotao: function () {
      var d = this.divisas();
      if (!d.length) { toast("Desenhe antes a Linha de divisa (aba Terreno › Implantação): a cerca sobre a divisa usa os vértices dela.", "erro"); return false; }
      if (d.length > 1) { this.abrirPainel(); toast("Há " + d.length + " divisas: escolha uma na janela Cercas.", "ok"); return true; }
      var o = this.cercaSobreDivisa(d[0].id);
      if (o) { toast("Cerca criada sobre a divisa: esticador em cada vértice. Ajuste na janela Cercas.", "ok"); this.abrirPainel(); }
      return !!o;
    },
    apagar: function (id) { var C = CE(); this._enviar(C.opApagar(id)); if (String(this._id) === String(id)) this._id = null; this._refrescar(); },
    ajustar: function (id, campos) {
      var C = CE(), op = this._opDe(id); if (!C || !op) return false;
      var n = C.ajustar(op, campos); if (!n || C.valida(n) !== true) { toast("Valor fora do que a cerca aceita: nada mudou.", "erro"); return false; }
      this._enviar(n); this._refrescar(); return true;
    },
    aoPadrao: function (id, campo) { var C = CE(), op = this._opDe(id); if (!C || !op) return false; var n = C.aoPadrao(op, campo); if (!n) return false; this._enviar(n); this._refrescar(); return true; },
    reler: function (id) {
      var op = this._opDe(id); if (!op || op.divisaId == null) return false;
      var dv = this.divisas().filter(function (d) { return String(d.id) === String(op.divisaId); })[0];
      if (!dv) { toast("A divisa " + op.divisaId + " não existe mais.", "erro"); return false; }
      return this.ajustar(id, { pontos: dv.contorno, fechada: true });
    },
    _opDe: function (id) { return arr(CE() ? CE().ultimas(this._ops()) : []).filter(function (o) { return String(o.id) === String(id); })[0] || null; },
    lista: function () {
      var C = CE(); if (!C) return [];
      var st = estado(), res = {}; arr(st && st.cercas).forEach(function (e) { res[String(e.id)] = e; });
      return C.ultimas(this._ops()).map(function (op) { return { op: op, el: res[String(op.id)] || null }; });
    },
    _refrescar: function () { var self = this; if (this._painel) { this.render(); setTimeout(function () { if (self._painel) self.render(); }, 80); } },

    /* ---------------- planta 2D */
    anotarPlanta: function () {
      var out = [], C = CE(); if (!C) return out;
      var st = estado(); if (!st) return out;
      try {
        arr(st.cercas).forEach(function (el) {
          if (!el || !el.ok || !el._g) return;
          var P = el._g.postes, seg = [], i, n = P.length, a, b, q, r, m = el.fechada ? n : n - 1;
          for (i = 0; i < m; i++) { a = P[i]; b = P[(i + 1) % n]; seg.push(a.x, a.z, b.x, b.z); }
          P.forEach(function (p) {
            r = p.tipo === "esticador" ? 0.9 : 0.45;   /* na escala 1:50 a 1:100 o "x" precisa de 4 a 9 mm no papel para ler */
            seg.push(p.x - r, p.z - r, p.x + r, p.z + r, p.x - r, p.z + r, p.x + r, p.z - r);
            if (p.tipo === "esticador") seg.push(p.x - r, p.z, p.x, p.z - r, p.x, p.z - r, p.x + r, p.z, p.x + r, p.z, p.x, p.z + r, p.x, p.z + r, p.x - r, p.z);
          });
          var a0 = P[0], b0 = P[Math.min(1, n - 1)];
          out.push({ id: "inf-cerca-" + el.id, seg: seg, tx: [[(a0.x + b0.x) / 2, (a0.z + b0.z) / 2 - 0.6, el.rotuloPlanta]] });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },

    /* ---------------- 3D */
    desenhar3d: function (grp0, T3, st) {
      var C = CE(); if (!C || !grp0 || !T3 || !st) return;
      var cercas = arr(st.cercas).filter(function (e) { return e && e.ok && e._g; });
      this._T3 = T3; this._grp0 = grp0; this._grpSel = null;   /* o 3D foi refeito: o grupo do destaque antigo se foi junto */
      if (this._sel != null && !cercas.some(function (e) { return String(e.id) === String(this._sel); }, this)) this._sel = null;   /* a cerca selecionada sumiu (apagada, desfeita): sem seleção fantasma */
      if (!cercas.length) return;
      var M = materiais(T3), grp = new T3.Group(); grp.name = "inf-cercas"; grp.userData.infCercas = true; grp0.add(grp);
      function semRaio(o) { o.raycast = function () {}; return o; }
      try {
        cercas.forEach(function (el) {
          var I = C.instancias(el), mat4 = new T3.Matrix4(), pos = new T3.Vector3(), esc = new T3.Vector3(), qt = new T3.Quaternion(), cor = new T3.Color();
          var geoC = new T3.CylinderGeometry(0.5, 0.5, 1, 10, 1);
          function lote(lista, nome) {
            if (!lista.length) return;
            var im = new T3.InstancedMesh(geoC, M.madeira, lista.length); im.name = nome;
            lista.forEach(function (it, k) {
              pos.set(it.x, it.yc, it.z); esc.set(it.d, it.h, it.d); qt.set(0, 0, 0, 1);
              mat4.compose(pos, qt, esc); im.setMatrixAt(k, mat4);
              if (im.setColorAt) { cor.setHex(TONS[(it.i * 7 + k) % TONS.length]); im.setColorAt(k, cor); }
            });
            im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
            im.frustumCulled = false; grp.add(semRaio(im));
          }
          lote(I.comuns, "cerca-mouroes"); lote(I.esticadores, "cerca-esticadores");
          if (I.escoras.length) {
            var ie = new T3.InstancedMesh(geoC, M.madeira, I.escoras.length), up = new T3.Vector3(0, 1, 0), dir = new T3.Vector3();
            I.escoras.forEach(function (s, k) {
              dir.set(s.dx, s.dy, s.dz); qt.setFromUnitVectors(up, dir); pos.set(s.x, s.y, s.z); esc.set(s.d, s.comp, s.d);
              mat4.compose(pos, qt, esc); ie.setMatrixAt(k, mat4); if (ie.setColorAt) { cor.setHex(TONS[k % TONS.length]); ie.setColorAt(k, cor); }
            });
            ie.instanceMatrix.needsUpdate = true; if (ie.instanceColor) ie.instanceColor.needsUpdate = true; ie.frustumCulled = false; ie.name = "cerca-escoras"; grp.add(semRaio(ie));
          }
          /* o arame: UMA malha (a farpa é textura) + uma linha fina que o mantém visível de longe */
          var W = C.malhaArame(el);
          if (W.nTri > 0) {
            var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(W.pos, 3)); g.setAttribute("uv", new T3.Float32BufferAttribute(W.uv, 2)); g.setIndex(W.idx); g.computeVertexNormals();
            var ma = new T3.Mesh(g, M.arame); ma.name = "cerca-arame"; ma.frustumCulled = false; grp.add(semRaio(ma));
            var ls = []; el._g.arame.forEach(function (f) { for (var i = 0; i + 5 < f.seg.length; i += 6) ls.push(f.seg[i], f.seg[i + 1], f.seg[i + 2], f.seg[i + 3], f.seg[i + 4], f.seg[i + 5]); });
            var gl = new T3.BufferGeometry(); gl.setAttribute("position", new T3.Float32BufferAttribute(ls, 3));
            var ln = new T3.LineSegments(gl, M.fio); ln.name = "cerca-fio"; ln.frustumCulled = false; grp.add(semRaio(ln));
          }
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
      if (this._sel != null) this.realcar3d();
    },

    /* ---------------- quantitativos do BIM (os elementos do modelo, como as divisas) */
    contar: function (st) { return arr(st && st.cercas).filter(function (e) { return e && e.ok; }).length; },
    registrarQto: function (st, mo) {
      var n = 0; if (!st || !mo) return n;
      arr(st.cercas).forEach(function (el) {
        if (!el || !el.ok) return;
        var C = CE(), q = C.medidas(el), tipo = "IFCBUILDINGELEMENTPROXY";
        var qto = { comprimento: q.comprimento, comprimentoPlanta: q.comprimentoPlanta, arame: q.arame, volume: q.volume, mouroes: q.mouroes, esticadores: q.esticadores, grampos: q.grampos, contagem: 1 };
        mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[el.id] = qto;
        mo.elementos.push({ id: el.id, uid: "edit:" + el.id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: el.rotuloPlanta + " — " + txt(el.nome) + " (" + el.id + ")", etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
        mo.nEl++; n++;
      });
      return n;
    },

    /* ---------------- janela */
    _el: function (tag, at, filhos) {
      var d = (this._painel && this._painel.ownerDocument) || global.document, e = d.createElement(tag), k;
      if (at) for (k in at) { if (k === "style") e.style.cssText = at[k]; else if (k === "texto") e.textContent = at[k]; else if (k.indexOf("on") === 0) e[k] = at[k]; else e.setAttribute(k, at[k]); }
      arr(filhos).forEach(function (f) { if (f == null) return; e.appendChild(typeof f === "string" ? d.createTextNode(f) : f); });
      return e;
    },
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
    abrirPainel: function (id) {
      var d = global.document; if (!d) return false;
      if (id != null) this._id = id;
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { this.render(); return true; }
      if (!this._painel) {
        var p = this._el("div", { id: "inf-cerca-painel", style: "position:fixed;right:14px;top:96px;width:600px;max-width:96vw;max-height:80vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" });
        d.body.appendChild(p); this._painel = p;
      }
      this.render(); return true;
    },
    render: function () {
      var self = this, p = this._painel, C = CE(); if (!p || !C) return;
      var rolagem = p.scrollTop; p.innerHTML = "";
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-cerca", titulo: "Cercas", rolar: true, aoFechar: function () { self.fechar(); } }); } catch (eJan) {}
      var E = this._el.bind(this), L = this.lista(), at = L.filter(function (x) { return String(x.op.id) === String(self._id); })[0] || L[L.length - 1] || null;
      if (at) this._id = at.op.id;
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" });
      cab.appendChild(E("b", { texto: "Cercas" }));
      var sel = E("select", { "data-cerca-sel": "1", style: "max-width:220px", onchange: function () { self._id = sel.value; self.render(); } }, L.map(function (x) { var o = E("option", { value: x.op.id, texto: txt(x.op.nome) || ("Cerca " + x.op.id) }); if (at && String(x.op.id) === String(at.op.id)) o.setAttribute("selected", "selected"); return o; }));
      if (L.length) cab.appendChild(sel);
      cab.appendChild(E("span", { style: "flex:1" }));
      var dvs = this.divisas();
      if (dvs.length) {
        var sd = E("select", { "data-cerca-divisa-sel": "1" }, dvs.map(function (d) { return E("option", { value: d.id, texto: "Divisa " + d.id + " (" + fm(d.area, 0) + " m²)" }); }));
        cab.appendChild(sd);
        cab.appendChild(E("button", { type: "button", "data-cerca-sobre-divisa": "1", style: "padding:3px 8px;cursor:pointer", texto: "Cerca sobre a divisa", onclick: function () { self.cercaSobreDivisa(sd.value); } }));
      }
      p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      if (!L.length) { corpo.appendChild(E("p", { texto: "Nenhuma cerca ainda. Use a ferramenta Cerca (aba Terreno › Implantação): clique os pontos e Enter, ou escolha uma divisa e use \"Cerca sobre a divisa\"." })); return; }
      var op = at.op, el = at.el, par = el && el.params ? el.params : C.parametros(op);
      if (!el || !el.ok) corpo.appendChild(E("div", { style: "color:#b00020;margin-bottom:6px", texto: "Esta cerca não pôde ser calculada" + (el && el.motivo ? ": " + el.motivo : "") + "." }));
      corpo.appendChild(E("div", { style: "color:#6b7280;margin-bottom:6px", texto: "Campo marcado \"padrão RA\" ainda vale o " + C.NOME_PADRAO + ". Mudar um campo regera a cerca inteira." }));
      var tab = E("table", { style: "border-collapse:collapse;width:100%" });
      Object.keys(C.FAIXA).forEach(function (k) {
        var dado = op[k] !== undefined, v = dado ? op[k] : C.PADRAO[k], mult = k === "perdaArame" ? 100 : 1;
        var inp = E("input", { type: "text", "data-cerca-campo": k, value: v == null ? "" : String(Math.round(v * mult * 1e4) / 1e4).replace(".", ","), style: "width:70px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
        inp.onchange = function () { var x = inp.value === "" ? (k === "esticComprimento" ? null : undefined) : num(inp.value, NaN); if (x === undefined) { self.aoPadrao(op.id, k); return; } if (x !== null && !fin(x)) { self.render(); return; } var o = {}; o[k] = x === null ? null : x / mult; self.ajustar(op.id, o); };
        var tr = E("tr", null, [
          E("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3", texto: C.ROTULO[k] || k }),
          E("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3" }, [inp]),
          E("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3;color:" + (dado ? "#92400e" : "#047857"), texto: dado ? "alterado" : "padrão RA" }),
          E("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3" }, [dado ? E("button", { type: "button", "data-cerca-padrao": k, style: "padding:1px 6px;cursor:pointer", texto: "voltar ao padrão", onclick: function () { self.aoPadrao(op.id, k); } }) : null])
        ]);
        tab.appendChild(tr);
      });
      var ck = E("input", { type: "checkbox", "data-cerca-campo": "escora" }); if (par.escora) ck.checked = true;
      ck.onchange = function () { self.ajustar(op.id, { escora: ck.checked }); };
      tab.appendChild(E("tr", null, [E("td", { style: "padding:2px 6px", texto: C.ROTULO.escora || "Escora" }), E("td", { style: "padding:2px 6px" }, [ck]), E("td", { style: "padding:2px 6px;color:" + (op.escora !== undefined ? "#92400e" : "#047857"), texto: op.escora !== undefined ? "alterado" : "padrão RA" }), E("td")]));
      corpo.appendChild(tab);
      if (el && el.ok) {
        var s = E("div", { "data-cerca-resumo": "1", style: "margin-top:10px;padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" });
        s.appendChild(E("div", { texto: "Altura livre " + fm(el.alturaLivre, 2) + " m · fiadas a " + arr(el.alturas).map(function (a) { return fm(a, 2); }).join(" · ") + " m do chão" }));
        s.appendChild(E("div", { texto: el.nMouroes + " mourões (" + el.nMouroesComuns + " comuns + " + el.nEsticadores + " esticadores" + (el.nEscoras ? " + " + el.nEscoras + " escoras" : "") + ")" }));
        s.appendChild(E("div", { texto: "Comprimento: " + fm(el.comprimentoPlanta, 2) + " m em planta · " + fm(el.comprimentoReal, 2) + " m em verdadeira grandeza" }));
        s.appendChild(E("div", { texto: "Arame: " + fm(el.arameBase, 1) + " m + perda = " + fm(el.arame, 1) + " m · grampos estimados: " + el.grampos + " (premissa: " + par.grampos + " por mourão e fiada)" }));
        s.appendChild(E("div", { texto: "Volume de madeira: " + fm(el.volumeMadeira, 3) + " m³ (eucalipto roliço; desenhado só com a cor do eucalipto, sem textura de roliço)" }));
        s.appendChild(E("div", { texto: "Terreno: " + (el.fonteTerreno || "—") + " · cota das bases de " + fm(el.cotaMin, 2) + " a " + fm(el.cotaMax, 2) + " m" }));
        corpo.appendChild(s);
        arr(el.avisos).forEach(function (m) { corpo.appendChild(E("div", { style: "color:#92400e;margin-top:3px", texto: "• " + m })); });
      }
      var bar = E("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
      if (op.divisaId != null) bar.appendChild(E("button", { type: "button", "data-cerca-reler": "1", style: "padding:4px 9px;cursor:pointer", texto: "Reler a divisa " + op.divisaId, onclick: function () { self.reler(op.id); } }));
      bar.appendChild(E("button", { type: "button", "data-cerca-apagar": "1", style: "padding:4px 9px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar a cerca", onclick: function () { if (!global.confirm || global.confirm("Apagar a cerca " + (txt(op.nome) || op.id) + "?")) self.apagar(op.id); } }));
      bar.appendChild(E("button", { type: "button", "data-fechar": "1", style: "padding:4px 9px;cursor:pointer", texto: "Fechar", onclick: function () { self.fechar(); } }));
      corpo.appendChild(bar);
      p.scrollTop = rolagem;
    }
  };

  global.InfCercaUI = InfCercaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfCercaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
