/* =====================================================================
 * bimzoomsuave.js — ZOOM SUAVE NA RODA DO MOUSE (29/11/2026), no 3D, nas vistas 2D (planta, corte, elevação) e na folha.
 *
 * Pedido do Rogério: "quando a gente estiver dando o zoom pelo scroll do mouse, ele não ficar aquele zoom ampliando de uma
 * vez [...] ele vai pum, aí pum, pum. [...] De acordo com você rolar o scroll do mouse mais rápido, ele vai ampliar mais
 * rápido. E vice-versa, mas eu quero ele mais suave." E: "Não é só no 3D, não. É nas plantas também, nas vistas."
 *
 * ROTEIRO DO DEFEITO: cada evento da roda aplicava um passo FIXO (×1,18 na planta, ×1,12 no 3D, ×1,2 na folha) de uma vez só,
 * no mesmo quadro — o tamanho do giro (deltaY) era ignorado: o dente da roda dava um tranco, e o touchpad (dezenas de eventos
 * pequenos) dava dezenas de trancos inteiros.
 *
 * AGORA: (1) o tamanho do passo SEGUE o giro — o fator é exp(k · deltaY em px), calibrado para um dente comum (100 px) dar o
 * MESMO fator de antes (quem já estava acostumado não perde alcance); (2) o passo não entra de uma vez: o Animador o espalha
 * pelos quadros seguintes com queda exponencial (constante de tempo TAU_MS) — começa rápido e assenta; (3) girar mais rápido
 * soma passos ainda não terminados, então o zoom anda mais rápido — e para logo depois que a roda para.
 *
 * Puro (sem DOM): quem usa passa o relógio, o agendador de quadro e o que fazer com cada pedaço (tools/test-bim-zoom-suave.js).
 * ===================================================================== */
(function (global) {
  "use strict";

  var ZS = {
    /* o tempo para andar ~63% do que falta (≈ 3·TAU para assentar): curto o bastante para não parecer atrasado */
    /* 30/11/2026: era 85 ms — um dente levava ~330 ms para assentar e o Rogério sentiu "fluido, só que dá um delay" (o zoom
       seguia andando depois que a roda parava). Com 45 ms o mesmo dente assenta em ~190 ms e ainda se espalha por vários quadros. */
    TAU_MS: 45,
    /* abaixo disto (em log do fator = 0,15% de zoom / em metro = 1,5 mm) o resto entra todo: o movimento termina e o quadro para (o rabo invisível da curva não fica desenhando) */
    EPS: 1.5e-3,
    /* teto de um evento: o "page down" da roda ou um evento gigante não atravessa o modelo num tranco */
    MAX_PX: 300,

    /* o giro em PIXELS: mouse de "linhas" (deltaMode 1) manda 3, de "páginas" (2) manda 1 — sem converter, quase não anda */
    px: function (ev, altPagina) {
      var d = +(ev && ev.deltaY) || 0, m = ev && ev.deltaMode;
      if (m === 1) d *= 33; else if (m === 2) d *= (+altPagina > 0 ? +altPagina : 400);
      return Math.max(-ZS.MAX_PX, Math.min(ZS.MAX_PX, d));
    },
    /* o log do fator deste evento: `passo100` = o fator de um dente comum (100 px) — o de antes de cada tela. Positivo = deltaY
       positivo (roda para trás); cada tela decide se isso é afastar ou aproximar. */
    logFator: function (ev, passo100, altPagina) {
      var p = +passo100 > 1 ? +passo100 : 1.15;
      return ZS.px(ev, altPagina) * Math.log(p) / 100;
    },

    /* Animador(o): o.agora() → ms · o.quadro(fn) → agenda o próximo quadro · o.aplicar(parte, mov) → aplica um pedaço do
       movimento · o.fim() (opcional) → depois de aplicar os pedaços do quadro.
       mov = { resto: número que falta (log do fator, ou distância), ...o que a tela precisar (ponto, direção) }. */
    animador: function (o) { return new Animador(o || {}); }
  };

  function Animador(o) { this.o = o; this.movs = []; this._ag = false; this._ult = null; this.quadros = 0; }
  /* um movimento novo entra na fila e anda junto com os que ainda não terminaram (a roda rápida soma) */
  Animador.prototype.somar = function (mov) {
    if (!mov || !isFinite(mov.resto) || mov.resto === 0) return;
    this.movs.push(mov);
    this._agendar();
  };
  Animador.prototype.ativo = function () { return this.movs.length > 0; };
  /* o que ainda falta, somado (o 3D usa para prever a distância depois dos passos pendentes) */
  Animador.prototype.falta = function (filtro) {
    var s = 0; this.movs.forEach(function (m) { if (!filtro || filtro(m)) s += m.resto; }); return s;
  };
  /* outro movimento de câmera manda (enquadrar, trocar de vista, voo): o que falta do zoom é jogado fora */
  Animador.prototype.cancelar = function () { this.movs = []; this._ult = null; };
  /* o botão do mouse apertou (clique, arraste, janela): o que falta do zoom entra TODO agora — o clique cai exatamente onde a
     pessoa está vendo o desenho assentado, e o arraste não briga com o zoom ainda andando */
  Animador.prototype.concluir = function () {
    if (!this.movs.length) return 0;
    var ms = this.movs, n = 0; this.movs = []; this._ult = null;
    for (var i = 0; i < ms.length; i++) { var m = ms[i], r = m.resto; m.resto = 0; if (!r) continue; try { if (this.o.aplicar) this.o.aplicar(r, m); } catch (e) {} n++; }
    try { if (n && this.o.fim) this.o.fim(); } catch (eF) {}
    return n;
  };
  Animador.prototype._agendar = function () {
    if (this._ag || !this.movs.length) return;
    var self = this; this._ag = true;
    var q = this.o.quadro || function (fn) { return setTimeout(fn, 16); };
    q(function () { self._ag = false; self.passo(); });
  };
  /* um quadro: cada movimento anda a fração 1 − e^(−dt/TAU) do que falta; o que sobra abaixo de EPS entra todo */
  Animador.prototype.passo = function () {
    if (!this.movs.length) { this._ult = null; return 0; }
    var agora = this.o.agora ? this.o.agora() : Date.now();
    /* já andou NESTE quadro (o 3D chama o passo de dentro do desenho, antes dele; o quadro do próprio animador chega logo depois):
       não anda de novo — só fica de prontidão para o próximo */
    if (this._ult != null && agora - this._ult < 2) { this._agendar(); return 0; }
    var dt =this._ult == null ? 16 : Math.max(1, Math.min(64, agora - this._ult));   /* aba escondida / tranco: no máximo 64 ms por quadro */
    this._ult = agora;
    var k = 1 - Math.exp(-dt / ZS.TAU_MS), eps = ZS.EPS, vivos = [], n = 0;
    for (var i = 0; i < this.movs.length; i++) {
      var m = this.movs[i], parte = Math.abs(m.resto) <= eps ? m.resto : m.resto * k;
      m.resto -= parte;
      if (Math.abs(m.resto) <= eps) { parte += m.resto; m.resto = 0; }
      try { if (this.o.aplicar) this.o.aplicar(parte, m); } catch (e) { m.resto = 0; }
      n++;
      if (m.resto !== 0) vivos.push(m);
    }
    this.movs = vivos;
    try { if (n && this.o.fim) this.o.fim(); } catch (eF) {}
    this.quadros++;
    if (this.movs.length) this._agendar(); else this._ult = null;
    return n;
  };

  ZS.Animador = Animador;
  global.BimZoomSuave = ZS;
  if (typeof module !== "undefined" && module.exports) module.exports = ZS;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
