/* =====================================================================
 * hidtrava.js — TRAVA DE DIREÇÃO DO TUBO NO 3D E NOS CORTES (pedido do Rogério, 29/11/2026, noite do Hidro à mão — F5 e F6)
 *
 * "No 3D uma das coisas mais difíceis é que a gente não sabe o sentido para onde o tubo tem que ir. Se eu clicar numa tecla,
 *  ele trava no sentido horizontal, vertical, ou nos planos X, Y, Z. Tem que ter essa estratégia para modelar rápido pelo 3D
 *  e nos cortes, nas vistas."
 *
 * COMO ERA: o clique do Tubo no 3D usava só o X e o Z do ponto sob o cursor (o ponto do raio no modelo ou no plano da cota) —
 *  não havia como subir/descer na vertical nem andar certinho num eixo; no corte a direção (vertical/horizontal/45°) saía do
 *  ângulo do cursor, sem tecla para forçar.
 * COMO FICA: com a ferramenta Tubo (ou eletroduto/eletrocalha/duto) e um traço em curso (há o 1º ponto), uma tecla TRAVA a
 *  direção do próximo trecho; a mesma tecla de novo SOLTA; outra tecla troca. A trava vale até soltar, trocar, Esc ou o traço
 *  acabar (clique num destino). Linha-guia colorida passando pelo ponto atual (as cores do BimEixo: X vermelho, Y verde,
 *  Z azul; o plano horizontal em laranja) + comprimento/ângulo na dica e perto do cursor.
 *
 *    TECLA   3D                                   CORTE / ELEVAÇÃO
 *    X       eixo X (lado)                        —
 *    Z       eixo Z (frente/trás)                 —
 *    Y       VERTICAL (sobe/desce; a cota vem     vertical
 *            do cursor projetado na reta)
 *    N       plano HORIZONTAL na cota do ponto    horizontal ao longo do corte
 *            atual (N de NÍVEL), com 45°/90°
 *    B       —                                    45° no plano do corte (B de bisseção)
 *
 *  POR QUE ESSAS TECLAS (conferido em 29/11/2026): H é "ocultar" e P "passeio" no BimMouse (js/bimmouse.js TECLAS: F H I C M P
 *  1-6); V é a 1ª letra do atalho VV (visibilidade); a barra de espaço gira a redução excêntrica; Shift é o ORTO do traço
 *  (js/bim.js editAjustarPonto) e continua sendo — aqui Shift só trava os 90° no plano horizontal. X Y Z N B não têm dono
 *  nem são 1ª letra de atalho de duas letras (BimPrecisao.ATALHOS/ATALHOS_CMD, BimInstTipos). X é 2ª letra de PX e CX: se a pessoa
 *  acabou de digitar P ou C (≤ 1,2 s), o X fica com o atalho de duas letras. Só captura a tecla com o traço em curso e a vista
 *  certa; fora disso a tecla segue para quem era dona dela. tools/test-hid-trava-eixo.js confere contra os mapas de verdade.
 *
 *  ESGOTO / PLUVIAL: na horizontal (X, Z ou N) o trecho gravado desce na declividade do DN no sentido do escoamento (a mesma
 *  conta do traço na planta — js/biminstui.js clique); na vertical é vertical. A prévia já mostra o ponto final na cota certa.
 *  DIGITAR O COMPRIMENTO (caixinha ao lado do cursor): vale com a trava — a direção do que está travado, o comprimento digitado.
 *
 * Duas metades: [PURA] (Node-testável: tools/test-hid-trava-eixo.js) e [VIVA] (teclas, linha-guia e ligação com o
 * BimInstUI/BIM; só no navegador).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ---------------------------------------------------------------- [PURA] */
  /* tecla (minúscula) → modo */
  var TECLAS = { x: "x", z: "z", y: "v", n: "h", b: "d45" };
  var NOMES = { s: "direção da seta", x: "eixo X (lado)", z: "eixo Z (frente/trás)", v: "VERTICAL (sobe/desce)", h: "plano HORIZONTAL (90°/45°)", d45: "45° no plano do corte" };
  var MODOS_3D = { x: 1, z: 1, v: 1, h: 1 }, MODOS_CORTE = { h: 1, v: 1, d45: 1 };
  /* as cores: as do BimEixo (X vermelho, Y verde, Z azul); o plano horizontal e o 45° têm a deles */
  var COR = { x: "#e03c31", z: "#1f6feb", v: "#2ea043", h: "#d97706", d45: "#7c3aed" };
  var ALCANCE_MAX = 500;   /* m: além disso o cursor está apontando para o horizonte */
  var SEN2_MIN = 0.01;     /* sen² do ângulo entre o raio e o eixo: abaixo (≈ 6°) a vista olha ao longo do eixo e o ponto dispara */

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function unit(d) { var L = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z); return L > 1e-12 ? { x: d.x / L, y: d.y / L, z: d.z / L } : null; }

  /* ev = { key, ctrlKey, altKey, metaKey, shiftKey, repeat }; ctx = { contexto: "3d" | "corte" | null, campo, modal }
     → o modo (x, z, v, h, d45) ou null. Sem Ctrl/Alt/Meta/Shift (Shift é o orto do traço) nem tecla segurada. */
  function modoDaTecla(ev, ctx) {
    ctx = ctx || {};
    if (!ev || ctx.campo || ctx.modal || !ctx.contexto) return null;
    if (ev.ctrlKey || ev.altKey || ev.metaKey || ev.shiftKey || ev.repeat) return null;
    var k = String(ev.key == null ? "" : ev.key).toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(TECLAS, k)) return null;
    var m = TECLAS[k];
    return (ctx.contexto === "corte" ? MODOS_CORTE : MODOS_3D)[m] ? m : null;
  }
  /* a mesma tecla de novo solta; outra tecla troca */
  function alternar(atual, novo) { return !novo ? atual || null : (atual === novo ? null : novo); }
  /* no corte, X e Z (do 3D) valem como "horizontal"; no 3D, o 45° do corte não existe */
  function modoNoContexto(modo, contexto) {
    if (!modo) return null;
    if (modo === "s") return "s";   /* a seta da ponta do traço (js/hidsetas.js): a direção vem junto, não de tecla */
    if (contexto === "corte") return modo === "x" || modo === "z" ? "h" : modo;
    return modo === "d45" ? null : modo;
  }

  /* o raio do mouse (o: origem, d: direção, em coordenadas do editor) cruza o plano horizontal y = Y? → ponto | null */
  function rayPlanoY(ray, Y) {
    var d = ray && unit(ray.d); if (!d || !ray.o || Math.abs(d.y) < 1e-6) return null;
    var t = (Y - ray.o.y) / d.y; if (!(t > 0) || t > ALCANCE_MAX * 4) return null;
    return { x: ray.o.x + d.x * t, y: Y, z: ray.o.z + d.z * t };
  }
  /* o ponto da reta P + s·u mais perto do raio: devolve s (m, com sinal) | null (raio paralelo à reta, ou apontando para trás) */
  function maisPertoDaReta(ray, P, u) {
    var d = ray && unit(ray.d), uu = unit(u); if (!d || !uu || !ray.o) return null;
    var w0 = { x: P.x - ray.o.x, y: P.y - ray.o.y, z: P.z - ray.o.z };
    var b = uu.x * d.x + uu.y * d.y + uu.z * d.z, den = 1 - b * b;
    if (den < SEN2_MIN) return null;
    var dd = uu.x * w0.x + uu.y * w0.y + uu.z * w0.z, ee = d.x * w0.x + d.y * w0.y + d.z * w0.z;
    var s = (b * ee - dd) / den, t = (ee - b * dd) / den;   /* a = c = 1 */
    if (!(t > 0) || !fin(s) || Math.abs(s) > ALCANCE_MAX) return null;
    return s;
  }
  /* direção travada no plano (45°/90°) projetando o cursor nela — a mesma conta de BimInstUI.travar */
  function travarAngulo(p1, p, so90) {
    var dx = p.x - p1.x, dz = p.z - p1.z, d = Math.sqrt(dx * dx + dz * dz); if (!(d > 1e-9)) return { x: p.x, z: p.z };
    var passo = Math.PI / (so90 ? 2 : 4), a = Math.round(Math.atan2(dz, dx) / passo) * passo, ux = Math.cos(a), uz = Math.sin(a), L = Math.max(0, dx * ux + dz * uz);
    return { x: r4(p1.x + ux * L), z: r4(p1.z + uz * L) };
  }

  /* O PONTO NO 3D com a trava: p1 = o ponto atual do traço; ray = o raio do mouse; o = { so90, livre }.
     → { modo, p:{x,y,z} (o que o CLIQUE usa: nos modos horizontais a cota é a do p1 — a declividade vem depois),
         dir:{x,y,z} (a direção travada, unitária), tipo: "horizontal"|"vertical", dist (m, horizontal ou vertical), graus (planta) }
       ou null (sem ponto: o raio não cruza, ou a vista olha ao longo do eixo). */
  function projetar3d(modo, p1, ray, o) {
    o = o || {}; if (!p1 || !ray) return null;
    /* SETA (js/hidsetas.js): só PARA O LADO da seta, na reta dela */
    if (modo === "s") {
      var ud = o.dir ? unit(o.dir) : null, ss = ud ? maisPertoDaReta(ray, p1, ud) : null; if (ss == null || !(ss > 0.01)) return null;
      var vert = Math.abs(ud.y) > 0.999, flat = Math.abs(ud.y) < 1e-6;
      return { modo: "s", p: { x: r4(p1.x + ud.x * ss), y: flat ? p1.y : r6(p1.y + ud.y * ss), z: r4(p1.z + ud.z * ss) }, dir: ud, tipo: vert ? "vertical" : (flat ? "horizontal" : "inclinado"), dist: ss, graus: Math.round(Math.atan2(-ud.z, ud.x) * 1800 / Math.PI) / 10 };
    }
    if (!MODOS_3D[modo]) return null;
    if (modo === "x" || modo === "z") {
      var u = modo === "x" ? { x: 1, y: 0, z: 0 } : { x: 0, y: 0, z: 1 }, s = maisPertoDaReta(ray, p1, u); if (s == null) return null;
      return { modo: modo, p: { x: r4(p1.x + u.x * s), y: p1.y, z: r4(p1.z + u.z * s) }, dir: u, tipo: "horizontal", dist: Math.abs(s), graus: modo === "x" ? (s >= 0 ? 0 : 180) : (s >= 0 ? 90 : -90) };
    }
    if (modo === "v") {
      var sv = maisPertoDaReta(ray, p1, { x: 0, y: 1, z: 0 }); if (sv == null) return null;
      return { modo: "v", p: { x: p1.x, y: r6(p1.y + sv), z: p1.z }, dir: { x: 0, y: sv >= 0 ? 1 : -1, z: 0 }, tipo: "vertical", dist: Math.abs(sv), graus: sv >= 0 ? 90 : -90 };
    }
    /* h: o cursor projetado no plano horizontal da cota do ponto atual + a trava de 45°/90° de sempre (Alt/livre solta o ângulo) */
    var hit = rayPlanoY(ray, p1.y); if (!hit) return null;
    var q = o.livre ? { x: r4(hit.x), z: r4(hit.z) } : travarAngulo(p1, hit, !!o.so90), dx = q.x - p1.x, dz = q.z - p1.z, L = Math.sqrt(dx * dx + dz * dz);
    if (L > ALCANCE_MAX) return null;
    return { modo: "h", p: { x: q.x, y: p1.y, z: q.z }, dir: L > 1e-9 ? { x: dx / L, y: 0, z: dz / L } : { x: 1, y: 0, z: 0 }, tipo: "horizontal", dist: L, graus: L > 1e-9 ? Math.round(Math.atan2(-dz, dx) * 1800 / Math.PI) / 10 : 0 };
  }

  /* TRAVA × DESTINO (F4, 29/11/2026): com a trava ligada o traço não agarrava destino ("solte e clique na peça"). Agora o ponto P de um alvo de ligação (conector,
     entrada de caixa, ponta/meio de tubo) que cai NA reta/plano travado (≤ tol, 2 cm) termina o traço nele; P fora da trava → o ponto fica na reta travada, como antes.
     X/Z: desvio lateral em planta; vertical: distância horizontal ao ponto atual (a cota é livre — é o destino); N (plano horizontal): desvio da direção de 45° (ou 90°)
     mais perto. Nos horizontais a cota de P é livre: a declividade do DN leva o tubo até ela. P colado em p1 (< 3 cm) não conta. o = { tol, so90 } */
  function alvoNaTrava(modo, p1, P, o) {
    o = o || {}; if (!p1 || !P || !fin(P.x) || !fin(P.z)) return false;
    if (modo === "s") {
      var us = o.dir ? unit(o.dir) : null; if (!us) return false;
      var wx = P.x - p1.x, wy = fin(P.y) ? P.y - p1.y : 0, wz = P.z - p1.z, sp = wx * us.x + wy * us.y + wz * us.z; if (!(sp > 0.03)) return false;
      if (Math.abs(us.y) < 1e-6) wy = 0;   /* deitado: a cota do destino é livre (a declividade leva até ela) */
      return Math.sqrt(Math.max(0, wx * wx + wy * wy + wz * wz - sp * sp)) <= (fin(o.tol) ? o.tol : 0.02);
    }
    if (!MODOS_3D[modo]) return false;
    var tol = fin(o.tol) ? o.tol : 0.02, dx = P.x - p1.x, dz = P.z - p1.z, h = Math.sqrt(dx * dx + dz * dz), dy = fin(P.y) && fin(p1.y) ? P.y - p1.y : 0;
    if (modo === "v") return h <= tol && Math.abs(dy) > 0.03;
    if (h < 0.03) return false;
    if (modo === "x") return Math.abs(dz) <= tol;
    if (modo === "z") return Math.abs(dx) <= tol;
    var passo = Math.PI / (o.so90 ? 2 : 4), a = Math.atan2(dz, dx), k = Math.round(a / passo);
    return h * Math.abs(Math.sin(a - k * passo)) <= tol;
  }

  /* a cota do fim do trecho horizontal com a declividade do DN (esgoto/pluvial desce no sentido do escoamento; água não tem) —
     a MESMA conta do clique (biminstui.js: yH = yH + sinal · inclinação/100 · L). o = { gravidade, inclinacao (%), sobe } */
  function comDeclividade(p1, p, o) {
    o = o || {}; var L = Math.sqrt(Math.pow(p.x - p1.x, 2) + Math.pow(p.z - p1.z, 2));
    var sinal = o.gravidade ? (o.sobe ? 1 : -1) : 0;
    return { x: p.x, y: r6(p1.y + sinal * (+o.inclinacao || 0) / 100 * L), z: p.z };
  }

  /* O PONTO NO CORTE com a trava (o ponto w já está no plano do corte, no mundo): → { tipo, p } | null.
     v = vertical (cota do cursor) · h (e x/z) = horizontal na cota do p1 · d45 = 45° no plano (comprimento do cursor) */
  function pontoTravado(p1, w, modo, dir) {
    if (!p1 || !w || !modo) return null;
    if (modo === "s") {
      var u = dir ? unit(dir) : null; if (!u) return null;
      var k = (w.x - p1.x) * u.x + (w.y - p1.y) * u.y + (w.z - p1.z) * u.z, flat = Math.abs(u.y) < 1e-6;
      if (!(k > 0.01)) return null;
      return { tipo: Math.abs(u.y) > 0.999 ? "vertical" : (flat ? "horizontal" : "inclinado"), p: { x: r4(p1.x + u.x * k), y: flat ? p1.y : r6(p1.y + u.y * k), z: r4(p1.z + u.z * k) } };
    }
    if (modo === "v") return { tipo: "vertical", p: { x: p1.x, y: r6(w.y), z: p1.z } };
    if (modo === "h" || modo === "x" || modo === "z") return { tipo: "horizontal", p: { x: r4(w.x), y: p1.y, z: r4(w.z) } };
    if (modo === "d45") {
      var dx = w.x - p1.x, dz = w.z - p1.z, h = Math.sqrt(dx * dx + dz * dz), dy = w.y - p1.y, L = Math.sqrt(h * h + dy * dy);
      if (h < 1e-9) return { tipo: "vertical", p: { x: p1.x, y: r6(w.y), z: p1.z } };   /* sem direção na horizontal: não há 45° a escolher */
      var s = Math.SQRT1_2 * L, ux = dx / h, uz = dz / h;
      return { tipo: "inclinado", p: { x: r4(p1.x + ux * s), y: r6(p1.y + (dy >= 0 ? s : -s)), z: r4(p1.z + uz * s) } };
    }
    return null;
  }

  function rotulo(modo, info) {
    info = info || {};
    var t = "Trava: " + (NOMES[modo] || modo);
    if (info.dist != null && isFinite(info.dist)) t += " · " + (Math.round(info.dist * 100) / 100).toFixed(2).replace(".", ",") + " m";
    if (info.graus != null && isFinite(info.graus) && modo === "h") t += " · " + String(Math.round(info.graus * 10) / 10).replace(".", ",") + "°";
    return t;
  }
  function teclaDoModo(modo) { var r = null; Object.keys(TECLAS).forEach(function (k) { if (TECLAS[k] === modo) r = k.toUpperCase(); }); return r; }
  /* as linhas da tela de Atalhos (js/bimatalhos.js): geradas daqui, para não desatualizar */
  function linhasAtalhos() {
    return [
      ["X", "Tubo (3D, com o traço aberto): trava no eixo X (lado); a mesma tecla solta"],
      ["Z", "Tubo (3D): trava no eixo Z (frente/trás)"],
      ["Y", "Tubo (3D e corte): trava na VERTICAL (sobe/desce; a cota vem do cursor)"],
      ["N", "Tubo (3D e corte): trava no plano HORIZONTAL (N de nível) com 45°/90°; no corte, ao longo dele; esgoto desce na declividade do DN"],
      ["B", "Tubo (corte): trava em 45° no plano do corte"]
    ];
  }

  var API = { TECLAS: TECLAS, NOMES: NOMES, COR: COR, MODOS_3D: MODOS_3D, MODOS_CORTE: MODOS_CORTE,
    modoDaTecla: modoDaTecla, alvoNaTrava: alvoNaTrava, alternar: alternar, modoNoContexto: modoNoContexto, rayPlanoY: rayPlanoY, maisPertoDaReta: maisPertoDaReta,
    travarAngulo: travarAngulo, projetar3d: projetar3d, comDeclividade: comDeclividade, pontoTravado: pontoTravado, rotulo: rotulo, teclaDoModo: teclaDoModo, linhasAtalhos: linhasAtalhos };

  /* ---------------------------------------------------------------- [VIVA] */
  var FERRS = { tubo: 1, eletroduto: 1, eletrocalha: 1, duto: 1 };
  function B() { return global.BIM; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }

  /* instala os métodos no BimInstUI (separado do js/biminstui.js: a trava é um módulo; só o clique e o pontoCorte dele a consultam) */
  function instalar(U, env) {
    if (!U) return false;
    env = env || {};
    var win = env.win !== undefined ? env.win : (typeof window !== "undefined" ? window : null), doc = env.doc !== undefined ? env.doc : (typeof document !== "undefined" ? document : null);
    U._trava = null;

    /* onde está a vista ativa: "3d" | "corte" | null (planta e outras não têm trava: não há vertical nelas) */
    U.travaContexto = function () {
      var c = this.cfg; if (!c || !FERRS[c.ferramenta]) return null;
      var ctx = this._ctx ? this._ctx() : null; if (!ctx || !ctx.edit || !ctx.edit.p1) return null;
      if (!doc) return "3d";
      var tela = doc.querySelector ? doc.querySelector('.bim-tela[data-ativa="1"]') : null, vid = tela ? tela.getAttribute("data-vista") : "3d";
      if (!vid || vid === "3d") return "3d";
      return /^d2[cv]-/.test(String(vid)) ? "corte" : null;
    };
    /* a trava em vigor NESTA vista (já traduzida: no corte x/z = h), ou null. Sem traço em curso a trava morre. */
    U.travaAtiva = function () {
      var ctx = this._ctx ? this._ctx() : null;
      if (!this._trava) return null;
      if (!this.cfg || !FERRS[this.cfg.ferramenta] || !ctx || !ctx.edit || !ctx.edit.p1) { this._trava = null; return null; }
      /* a seta vale só para o PRÓXIMO trecho: o traço andou, ela solta */
      if (this._trava === "s") { var a0 = this._setaP1, b0 = ctx.edit.p1; if (!a0 || Math.abs(a0.x - b0.x) + Math.abs(a0.y - b0.y) + Math.abs(a0.z - b0.z) > 1e-3) { this._trava = null; return null; } }
      var cx = this.travaContexto(); if (!cx) return null;
      return modoNoContexto(this._trava, cx);
    };
    U.alternarTrava = function (modo) {
      var cx = this.travaContexto(); if (!cx) return null;
      var m = modoNoContexto(modo, cx); if (!m) return null;
      /* a mesma tecla (já traduzida para esta vista) solta; senão guarda o modo novo */
      this._trava = modoNoContexto(this._trava, cx) === m ? null : m;
      var atual = this.travaAtiva();
      var t = atual ? "Trava: " + NOMES[atual] + " — " + teclaDoModo(atual) + " de novo solta; Esc sai do traço." : "Trava solta — o traço anda a 90°/45° como sempre (X, Z, Y ou N trava de novo).";
      status(t); try { var cx0 = this._ctx(); if (cx0 && cx0.hint) cx0.hint(t); } catch (eH) {}
      if (!atual) { this.travaEsconderGuia(); }
      try { if (cx === "corte") { if (this._ultCorte) this.moverCorte(this._ultCorte.id, this._ultCorte.ev, this._ultCorte.p); } else { var b = B(); if (b && b._travaMoverUltimo) b._travaMoverUltimo(); } } catch (eM) {}
      return atual;
    };
    U.soltarTrava = function () { this._trava = null; this.travaEsconderGuia(); };
    /* a trava a aplicar no CORTE agora (h, v, d45) ou null */
    U.travaCorte = function () { return this.travaContexto() === "corte" ? this.travaAtiva() : null; };

    /* A TECLA: captura na janela (antes do js/bimmouse.js, que registra depois) só com o traço em curso e a vista certa */
    var ultT = "", ultTt = 0;
    U._teclaTrava = function (ev) {
      var k = String(ev && ev.key != null ? ev.key : "").toLowerCase(), agora = Date.now();
      var par = agora - ultTt < 1200 ? (ultT + k).toUpperCase() : "";
      if (k.length === 1 && /[a-z]/.test(k)) { ultT = k; ultTt = agora; }
      var cx = U.travaContexto(); if (!cx) return;
      var t = (ev && ev.target) || {}, ae = doc ? doc.activeElement : null;
      var campo = function (el) { return !!el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || "") || !!el.isContentEditable); };
      var modal = !!(doc && doc.getElementById && doc.getElementById("modal-bg"));
      var m = modoDaTecla(ev, { contexto: cx, campo: campo(t) || campo(ae), modal: modal });
      if (!m) return;
      /* PX, CX… (atalhos de duas letras, js/biminsttipos.js + js/bimprecisao.js): a 2ª letra é do atalho */
      try { var TI = global.BimInstTipos; if (par.length === 2 && TI && TI.ehAtalho && TI.ehAtalho(par)) return; } catch (eP) {}
      U.alternarTrava(m);
      ev.preventDefault(); ev.stopImmediatePropagation();
    };
    if (win && win.addEventListener) {
      if (win.__hidTravaTecla) { try { win.removeEventListener("keydown", win.__hidTravaTecla, true); } catch (eR) {} }
      win.__hidTravaTecla = U._teclaTrava; win.addEventListener("keydown", U._teclaTrava, true);
    }

    /* O PONTO NO 3D com a trava, para o clique e para a prévia. ray = { o, d } do mouse (js/bim.js S._travaRaio); ev = o evento (Shift = 90°, Alt = livre)
       → { modo, p (clique), pv (prévia, com a declividade), dir, tipo, dist, graus, rotulo } | null */
    U.travaProjetar = function (ray, ev) {
      var modo = this.travaAtiva(), ctx = this._ctx ? this._ctx() : null, c = this.cfg, I = global.BimInst;
      if (!modo || !ctx || !ctx.edit || !ctx.edit.p1 || !ray || this.travaContexto() !== "3d") return null;
      var p1 = { x: ctx.edit.p1.x, y: ctx.edit.p1.y, z: ctx.edit.p1.z };
      var r = projetar3d(modo, p1, ray, { dir: this._setaDir, so90: !!(c && c.angulo === "orto") || !!(ev && ev.shiftKey), livre: this.livre ? this.livre(ev) : false });
      if (!r) return null;
      var Sis = I && I.SISTEMAS && c ? I.SISTEMAS[c.sistema] : null;
      r.pv = r.tipo === "horizontal" ? comDeclividade(p1, r.p, { gravidade: !!(Sis && Sis.gravidade), inclinacao: c ? c.inclinacao : 0, sobe: !!this._sobe }) : { x: r.p.x, y: r.p.y, z: r.p.z };
      r.p1 = p1; r.rotulo = rotulo(modo, r);
      return r;
    };

    /* A LINHA-GUIA (3D): passa pelo ponto atual, na direção travada, colorida; um rótulo perto do cursor-fim */
    var gEl = null;
    U.travaEsconderGuia = function () { if (gEl) gEl.style.display = "none"; };
    U.travaMostrarGuia = function (r) {
      var b = B(); if (!doc || !b || !b.telaDe || !r || !r.dir) return;
      var cor = COR[r.modo] || "#d97706", L = 3;
      var A = { x: r.p1.x - r.dir.x * L, y: r.p1.y - r.dir.y * L, z: r.p1.z - r.dir.z * L }, Bq = { x: r.p1.x + r.dir.x * L, y: r.p1.y + r.dir.y * L, z: r.p1.z + r.dir.z * L };
      var a = b.telaDe(A.x, A.y, A.z), z = b.telaDe(Bq.x, Bq.y, Bq.z), o = b.telaDe(r.p1.x, r.p1.y, r.p1.z), f = b.telaDe(r.pv.x, r.pv.y, r.pv.z);
      if (!o || !f) return;
      if (!a || a.atras) a = o; if (!z || z.atras) z = f;   /* ponta atrás da câmera: a linha vai só até o ponto */
      if (!gEl) {
        gEl = doc.createElementNS("http://www.w3.org/2000/svg", "svg"); gEl.setAttribute("data-bim", "trava-guia");
        gEl.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:62;overflow:visible";
        gEl.innerHTML = '<line stroke-width="2.5" stroke-dasharray="8 5" stroke-linecap="round"></line><circle r="4"></circle><circle r="3.5" fill="#fff" stroke-width="2"></circle>' +
          '<text font-size="12" font-weight="700" font-family="sans-serif" paint-order="stroke" stroke="#fff" stroke-width="3"></text>';
        doc.body.appendChild(gEl);
      }
      var ln = gEl.childNodes[0], c1 = gEl.childNodes[1], c2 = gEl.childNodes[2], tx = gEl.childNodes[3];
      ln.setAttribute("x1", a.x); ln.setAttribute("y1", a.y); ln.setAttribute("x2", z.x); ln.setAttribute("y2", z.y); ln.setAttribute("stroke", cor);
      c1.setAttribute("cx", o.x); c1.setAttribute("cy", o.y); c1.setAttribute("fill", cor);
      c2.setAttribute("cx", f.x); c2.setAttribute("cy", f.y); c2.setAttribute("stroke", cor);
      tx.textContent = "";   /* a trava e a medida já estão na caixinha junto do cursor: aqui só a linha (a etiqueta laranja duplicava) */
      gEl.setAttribute("data-modo", r.modo); gEl.setAttribute("data-dist", String(Math.round(r.dist * 10000) / 10000));
      gEl.style.display = "block";
    };

    /* A LINHA-GUIA NO CORTE (SVG do corte): a reta travada inteira, ao lado da linha elástica de moverCorte (g, a = p1 no desenho, q = o ponto no desenho) */
    U._travaGuiaCorte = function (g, NS, a, q, modo, vb) {
      var cor = COR[modo] || COR.h, vx = q.x - a.x, vy = q.y - a.y, L = Math.sqrt(vx * vx + vy * vy), ext = (vb && vb.w ? vb.w : 10);
      var ux, uy;
      if (modo === "v") { ux = 0; uy = 1; } else if (modo === "h") { ux = 1; uy = 0; } else if (L > 1e-9) { ux = vx / L; uy = vy / L; } else return;
      var ln = doc.createElementNS(NS, "line");
      ln.setAttribute("x1", a.x - ux * ext); ln.setAttribute("y1", a.y - uy * ext); ln.setAttribute("x2", a.x + ux * ext); ln.setAttribute("y2", a.y + uy * ext);
      ln.setAttribute("stroke", cor); ln.setAttribute("stroke-width", "1.5"); ln.setAttribute("stroke-dasharray", "10 6"); ln.setAttribute("vector-effect", "non-scaling-stroke"); ln.setAttribute("data-trava-guia", modo);
      g.insertBefore(ln, g.firstChild);
    };
    return true;
  }

  API.instalar = instalar;
  global.HidTrava = API;
  if (global.BimInstUI) { try { instalar(global.BimInstUI); } catch (e) { if (typeof console !== "undefined") console.warn("HidTrava:", e); } }
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
