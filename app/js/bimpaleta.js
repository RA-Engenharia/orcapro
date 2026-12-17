/* =====================================================================
 * bimpaleta.js — MINI-BARRA JUNTO DA SELEÇÃO (a "paleta flutuante" do Archicad), Fase 3 do plano "caminho curto" (17/12/2026).
 *
 * O QUE É: clicar (sem arrastar) numa ALÇA da peça selecionada abre, no ponto do clique, uma barrinha com o que dá para fazer
 * com aquele ponto: alongar (digitando), mover o vértice (mova e clique), arrastar, girar, espelhar, somar/subtrair do contorno.
 * Na OMBREIRA de uma porta/janela (js/bimvaoarr.js): largura digitada, mover a ombreira, espelhar a mão, inverter o lado.
 *
 * As regras que este arquivo guarda:
 *  ⚠ NENHUM COMANDO NOVO. Cada botão chama o que JÁ existe: BimShell.executar(id) com o MESMO id da fita (girar, espelhar,
 *    mover-preciso, editar-contorno), o esticar da precisão (BIM.precisao().esticar / alcaFlutuante) e a largura/inversão do
 *    js/bimvaoarr.js. tools/test-bimpaleta.js reprova id que não esteja na fita organizada (BimFita.ORG).
 *  ⚠ NÃO BRIGA COM AS ALÇAS: arrastar a alça continua esticando como sempre (js/bimprecisaoui.js no 3D, js/bimselecao.js na
 *    planta); a barra só abre no CLIQUE sem arrasto — quem chama é o "soltou sem arrastar" de cada um.
 *  ⚠ NÃO BRIGA COM O BOTÃO DIREITO: o menu de contexto é outro (js/bimselinst.js); a barra fecha quando ele abre (pointerdown fora).
 *  · Tecla F alterna a opção marcada (Shift+F volta); Enter ou espaço executa; Esc fecha. O foco vai para a barra ao abrir.
 *
 * MOTOR PURO (Node): OPCOES, opcoes(ctx), pontoAlongar(el, k, L, Pr), proxima(lista, atual, passo), ids().
 * A TELA (só no navegador): BimPaleta.abrirAlca / abrirVao / fechar / estado.
 * Teste: node tools/test-bimpaleta.js · e2e: tools/e2e-bim-paleta.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }

  /* cmd = o id da FITA (BimShell.executar); acao = o que a barra faz por conta própria, chamando o que já existe */
  var OPCOES = {
    alongar:  { rotulo: "Alongar", icone: "regua", acao: "alongar", dica: "Digite o comprimento: a ponta clicada anda ao longo da peça, a outra fica" },
    vertice:  { rotulo: "Mover vértice", icone: "clique", acao: "vertice", dica: "Mova o mouse e clique onde o ponto fica (com o snap); Esc cancela" },
    arrastar: { rotulo: "Arrastar", icone: "avancar", cmd: "mover-preciso", dica: "Mover a seleção: ponto base e destino" },
    girar:    { rotulo: "Girar", icone: "girar", cmd: "girar", dica: "Girar a seleção: centro e ângulo (Ctrl+Alt no clique = várias cópias)" },
    espelhar: { rotulo: "Espelhar", icone: "espelhar", cmd: "espelhar", dica: "Espelhar a seleção por um eixo de dois pontos" },
    contorno: { rotulo: "Somar/subtrair do contorno", icone: "contorno", cmd: "editar-contorno", dica: "Editar o contorno: clique numa aresta para somar um vértice, Delete no vértice para tirar" },
    largura:  { rotulo: "Largura", icone: "cotaLinear", acao: "largura", dica: "Digite a largura do vão: esta ombreira anda, a outra fica" },
    ombreira: { rotulo: "Mover ombreira", icone: "clique", acao: "ombreira", dica: "Mova o mouse e clique onde a ombreira fica (a outra não sai do lugar)" },
    mao:      { rotulo: "Espelhar (mão)", icone: "espelhar", acao: "mao", dica: "Troca a dobradiça de lado (Shift+espaço)" },
    lado:     { rotulo: "Inverter lado", icone: "seta", acao: "lado", dica: "Abre para dentro/para fora (espaço)" }
  };
  /* as opções de cada contexto, na ordem da barra. ctx = { tipo: 'parede'|'viga'|'laje'|'vao', alca: k, acoesVao: ['fora','mao'] } */
  function opcoes(ctx) {
    ctx = ctx || {};
    if (ctx.tipo === "vao") {
      var l = ["largura", "ombreira"], av = arr(ctx.acoesVao);
      if (av.indexOf("mao") >= 0) l.push("mao");
      if (av.indexOf("fora") >= 0) l.push("lado");
      return l;
    }
    if (ctx.tipo === "parede" || ctx.tipo === "viga") return ["alongar", "vertice", "arrastar", "girar", "espelhar"];
    if (ctx.tipo === "laje") return ["vertice", "arrastar", "girar", "espelhar", "contorno"];
    return ["arrastar", "girar", "espelhar"];
  }
  /* os ids da fita que a barra chama (o teste confere que existem) */
  function ids() { var o = []; Object.keys(OPCOES).forEach(function (k) { if (OPCOES[k].cmd) o.push(OPCOES[k].cmd); }); return o; }
  /* F alterna: a próxima (passo 1) ou a anterior (−1), dando a volta */
  function proxima(lista, atual, passo) {
    lista = arr(lista); if (!lista.length) return null;
    var i = lista.indexOf(atual); if (i < 0) return lista[0];
    return lista[(i + (passo < 0 ? lista.length - 1 : 1)) % lista.length];
  }
  /* ALONGAR: a ponta k (parede/viga: 'a'|'b') vai a L metros da OUTRA, na direção da peça — a outra fica. Pr = BimPrecisao. */
  function pontoAlongar(el, k, L, Pr) {
    if (!el || !Pr || !Pr.alcas || !fin(L) || !(L > 0.05)) return null;
    var al = Pr.alcas(el); if (al.length !== 2 || (k !== "a" && k !== "b")) return null;
    var esta = al[k === "a" ? 0 : 1].p, fica = al[k === "a" ? 1 : 0].p, dx = esta.x - fica.x, dz = esta.z - fica.z, d = Math.sqrt(dx * dx + dz * dz);
    if (!(d > 1e-9)) return null;
    return { x: r4(fica.x + dx / d * L), z: r4(fica.z + dz / d * L) };
  }

  var BimPaleta = { OPCOES: OPCOES, opcoes: opcoes, ids: ids, proxima: proxima, pontoAlongar: pontoAlongar };

  /* =================================================================
   * A TELA (navegador)
   * ================================================================= */
  if (typeof document !== "undefined") {
    function B() { return global.BIM || null; }
    function PZ() { var b = B(); try { return b && b.precisao ? b.precisao() : null; } catch (e) { return null; } }
    function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
    function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function ico(nome) { var I = global.Icones; if (!I || !I.solo) return ""; return I.tem && I.tem(nome) ? I.solo(nome, 16) : I.solo("pontos", 16); }
    function fmt(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
    function estadoEd() { var b = B(); try { var e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; } catch (x) { return null; } }
    function acharCaixa(id) { var E = estadoEd(); return arr(E && E.caixas).filter(function (c) { return c && String(c.id) === String(id); })[0] || null; }

    var UI = {
      _el: null, _ctx: null, _lista: [], _ativa: null, _x: 0, _y: 0,
      aberta: function () { return !!(this._el && this._el.parentNode && this._ctx); },
      /* a ALÇA (3D: js/bimprecisaoui.js; planta: js/bimselecao.js) clicada sem arrastar. vista = '3d' | id da vista 2D */
      abrirAlca: function (id, k, x, y, vista) {
        var el = acharCaixa(id); if (!el) return false;
        var tipo = el.tipo === "parede" || el.tipo === "viga" ? el.tipo : (el.tipo === "laje" ? "laje" : "outro");
        if ((tipo === "parede" || tipo === "viga") && k !== "a" && k !== "b") return false;
        return this._abrir({ tipo: tipo, id: String(id), alca: k, vista: vista || "3d" }, x, y);
      },
      /* a OMBREIRA de uma porta/janela (js/bimvaoarr.js) clicada sem arrastar */
      abrirVao: function (id, lado, x, y) {
        var V = global.BimVaoArr, ac = [];
        try { ac = V && V.acoes ? V.acoes(id).map(function (a) { return a.id; }) : []; } catch (e) { ac = []; }
        return this._abrir({ tipo: "vao", id: String(id), lado: lado, acoesVao: ac }, x, y);
      },
      /* ⚠ no <body> (as cotas do vão são uma camada fixa do body, z-index 40, e cobriam a barra dentro do .bim-revit); os tokens
         do tema vêm copiados do .bim-revit, para o claro e o escuro valerem fora dele */
      _raiz: function () { return document.body; },
      TOKENS: ["--rv-painel-bg", "--rv-painel-tx", "--rv-linha", "--rv-linha-forte", "--rv-sombra", "--rv-hover", "--rv-ativo", "--rv-ativo-borda",
        "--rv-foco", "--rv-campo", "--rv-tx-fraco", "--rv-fonte", "--bim-f-11", "--ic-acento", "--ic-tinta"],
      _tokens: function (el) {
        var r = document.querySelector(".bim-revit"); if (!r || !global.getComputedStyle) return;
        var cs = global.getComputedStyle(r);
        this.TOKENS.forEach(function (t) { var v = cs.getPropertyValue(t); if (v && String(v).trim()) el.style.setProperty(t, String(v).trim()); });
      },
      _abrir: function (ctx, x, y) {
        this.fechar(true);
        var lista = opcoes(ctx); if (!lista.length) return false;
        this._ctx = ctx; this._lista = lista; this._ativa = lista[0]; this._x = x; this._y = y;
        var el = document.createElement("div"), self = this;
        el.className = "bim-paleta"; el.setAttribute("data-bim-paleta", ctx.tipo); el.setAttribute("role", "toolbar");
        el.setAttribute("aria-label", "Opções do ponto — F alterna, Enter executa, Esc fecha");
        var h = '<div class="bim-paleta-bot">';
        lista.forEach(function (op) {
          var o = OPCOES[op];
          h += '<button type="button" class="bim-paleta-op" data-paleta-op="' + op + '" title="' + esc(o.rotulo + " — " + o.dica) + '" aria-label="' + esc(o.rotulo) + '">' + ico(o.icone) + "</button>";
        });
        h += '</div><div class="bim-paleta-rot" data-paleta-rot></div><div class="bim-paleta-campo" data-paleta-campo hidden></div>';
        el.innerHTML = h;
        this._tokens(el); this._raiz().appendChild(el); this._el = el;
        /* ao lado do ponto, sem sair da tela */
        var w = el.offsetWidth || 180, hh = el.offsetHeight || 60, vw = global.innerWidth || 1200, vh = global.innerHeight || 800;
        el.style.left = Math.max(4, Math.min(vw - w - 4, x + 14)) + "px"; el.style.top = Math.max(4, Math.min(vh - hh - 4, y + 14)) + "px";
        el.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-paleta-op]") : null; if (!b) return; e.preventDefault(); e.stopPropagation(); self.executar(b.getAttribute("data-paleta-op"), e); });
        el.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
        el.addEventListener("keydown", function (e) { self._tecla(e); });
        if (!this._fora) {
          this._fora = function (e) { if (!self.aberta()) return; if (self._el.contains(e.target)) return; self.fechar(); };
          this._teclaDoc = function (e) {
            if (!self.aberta() || (self._el.contains(e.target) && e.target.tagName !== "BUTTON")) return;
            if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName || "") && !self._el.contains(e.target)) return;
            self._tecla(e);
          };
        }
        /* o clique que abriu a barra ainda vai soltar o "click": o fechar por fora só vale a partir do próximo pressionar.
           ⚠ As teclas na JANELA (captura), não no document: um ouvinte de Esc do document em captura (cancelar arraste, sair de
           ferramenta) engolia o Esc antes de chegar à barra — medido na e2e-bim-paleta [c], a barra ficava aberta. */
        setTimeout(function () { if (self._el === el) { document.addEventListener("pointerdown", self._fora, true); global.addEventListener("keydown", self._teclaDoc, true); } }, 0);
        this._marcar(this._ativa, true);
        status("Opções do ponto: " + lista.map(function (op) { return OPCOES[op].rotulo; }).join(" · ") + ". F alterna, Enter executa, Esc fecha.");
        return true;
      },
      fechar: function (calado) {
        if (this._fora) { document.removeEventListener("pointerdown", this._fora, true); global.removeEventListener("keydown", this._teclaDoc, true); }
        var tinha = !!this._el;
        if (this._el && this._el.parentNode) this._el.parentNode.removeChild(this._el);
        this._el = null; this._ctx = null; this._lista = []; this._ativa = null;
        if (tinha && !calado) status("");
        return tinha;
      },
      _marcar: function (op, foco) {
        if (!this._el) return;
        this._ativa = op;
        Array.prototype.forEach.call(this._el.querySelectorAll("[data-paleta-op]"), function (b) { var on = b.getAttribute("data-paleta-op") === op; b.setAttribute("aria-pressed", on ? "true" : "false"); if (on && foco) { try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } } });
        var r = this._el.querySelector("[data-paleta-rot]"); if (r && OPCOES[op]) r.textContent = OPCOES[op].rotulo;
      },
      _tecla: function (e) {
        if (!this.aberta()) return;
        var k = e.key;
        if (k === "Escape") { e.preventDefault(); e.stopPropagation(); this.fechar(); status("Opções fechadas."); return; }
        if (e.target && e.target.tagName === "INPUT") return;   /* o campo do Alongar/Largura cuida das próprias teclas */
        if ((k === "f" || k === "F") && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); e.stopPropagation(); this._marcar(BimPaleta.proxima(this._lista, this._ativa, e.shiftKey ? -1 : 1), true); return; }
        if (k === "Enter" || k === " ") { e.preventDefault(); e.stopPropagation(); this.executar(this._ativa, e); }
      },
      /* faz a opção: comando da fita, campo digitado ou o modo "mova e clique" */
      executar: function (op, ev) {
        var ctx = this._ctx, o = OPCOES[op]; if (!ctx || !o || this._lista.indexOf(op) < 0) return { ok: false, erro: "Opção fora do contexto." };
        var V = global.BimVaoArr, x = this._x, y = this._y;
        if (o.cmd) {
          this.fechar(true);
          var r = global.BimShell && global.BimShell.executar ? global.BimShell.executar(o.cmd) : null;
          return { ok: !!(r && r.ok !== false), cmd: o.cmd };
        }
        if (op === "alongar") return this._campoAlongar();
        if (op === "vertice") {
          this.fechar(true);
          var pz = PZ(), SL = global.BimSelecao, ok = false;
          if (ctx.vista === "3d") ok = !!(pz && pz.alcaFlutuante && pz.alcaFlutuante(ctx.id, ctx.alca, { clientX: x, clientY: y }));
          else ok = !!(SL && SL.alcaFlutuante && SL.alcaFlutuante(ctx.vista, ctx.id, ctx.alca, { clientX: x, clientY: y }));
          if (!ok) status("Mover vértice: não deu para pegar o ponto (selecione a peça de novo).");
          return { ok: ok };
        }
        if (op === "largura") { this.fechar(true); return { ok: !!(V && V.abrirCampoLargura && V.abrirCampoLargura(ctx.lado)) }; }
        if (op === "ombreira") { this.fechar(true); return { ok: !!(V && V.larguraIniciar && V.larguraIniciar(ctx.lado, { clientX: x, clientY: y }, { solto: true })) }; }
        if (op === "mao" || op === "lado") { this.fechar(true); var rv = V && V.inverter ? V.inverter(op === "mao" ? "mao" : "fora", ctx.id) : null; return { ok: !!(rv && rv.ok) }; }
        return { ok: false };
      },
      /* ALONGAR: o campo dentro da própria barra; Enter estica a ponta clicada (a mesma op do esticar: vínculos e encaixe juntos) */
      _campoAlongar: function () {
        var self = this, ctx = this._ctx, el0 = acharCaixa(ctx.id), box = this._el && this._el.querySelector("[data-paleta-campo]");
        if (!el0 || !box) return { ok: false };
        box.hidden = false;
        box.innerHTML = '<label>Comprimento <input data-paleta-in type="text" inputmode="decimal" autocomplete="off" value="' + fmt(el0.comprimento) + '" aria-label="Comprimento em metros (2,50 ou 250 cm)"> m</label>';
        var inp = box.querySelector("input"); inp.focus(); inp.select();
        inp.addEventListener("keydown", function (e) {
          e.stopPropagation();
          if (e.key === "Escape") { e.preventDefault(); self.fechar(); status("Alongar: nada mudou."); return; }
          if (e.key !== "Enter") return;
          e.preventDefault();
          var Pr = global.BimPrecisao, L = Pr && Pr.lerNumero ? Pr.lerNumero(inp.value) : parseFloat(String(inp.value).replace(",", "."));
          var p = pontoAlongar(acharCaixa(ctx.id), ctx.alca, L, Pr), pz = PZ();
          if (!p || !pz || !pz.esticar) { inp.style.color = "#dc2626"; status("Alongar: comprimento inválido (use 2,50 ou 250 cm)."); return; }
          self.fechar(true);
          var r = pz.esticar(ctx.id, ctx.alca, p, e);
          status(r && r.ok ? "Comprimento agora é " + fmt(L) + " m (Ctrl+Z desfaz)." : "Alongar: não deu para esticar.");
        });
        status("Digite o comprimento e Enter: a ponta clicada anda, a outra fica. Esc cancela.");
        return { ok: true, campo: true };
      },
      /* e2e e suporte (só leitura) */
      estado: function () { return { aberta: this.aberta(), ctx: this._ctx ? JSON.parse(JSON.stringify(this._ctx)) : null, opcoes: this._lista.slice(), ativa: this._ativa }; }
    };
    Object.keys(UI).forEach(function (k) { BimPaleta[k] = UI[k]; });
    global.BimPaletaUI = BimPaleta;
  }

  global.BimPaleta = BimPaleta;
  if (typeof module !== "undefined" && module.exports) module.exports = BimPaleta;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
