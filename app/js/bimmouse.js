/* =====================================================================
 * bimmouse.js — AJUSTES DE MOUSE E TECLADO NO BIM (BACKLOG #56, 16/10/2026).
 * ES5, sem build. Aprovado pelo dono em 16/10.
 *
 * O QUE ENTRA
 *   1. girar em torno do PONTO SOB O CURSOR: ao começar a girar, o alvo da
 *      órbita vira o ponto 3D sob o cursor (raycast); no vazio, mantém o alvo.
 *   2. a RODA aproxima/afasta na direção do cursor, com avanço que não trava
 *      perto do alvo: pelo fator (como sempre) quando longe; por passo mínimo
 *      linear, que ATRAVESSA o alvo, quando perto (mesma ideia do controle).
 *   3. Shift + botão do meio gira. ⚠ JÁ FUNCIONAVA: botoesOrbita() deixa o meio
 *      em "mover" e o OrbitControls inverte com Shift (mover+Shift = girar).
 *      O que NÃO gira é o Ctrl + meio (que move, como sempre foi). O e2e prova.
 *   4. teclas de UMA letra/número, sem Ctrl/Alt/Shift, com o foco fora de
 *      campo de texto: F enquadrar (sem seleção = tudo) · H ocultar · I isolar ·
 *      C caixa de corte · M medir (trena) · 1 topo · 2 frente · 3 lateral
 *      direita · 4 trás · 5 lateral esquerda · 6 isométrica.
 *      COLISÕES conferidas (grep keydown em js/bim*.js e js/gestao.js):
 *        G = grade do chão (bimshell.js) — não usada aqui;
 *        "EL" = Elevar (bimelevarui.js) lê E e L em sequência — nenhuma das
 *        nossas é E ou L; F3/F8 = snap/orto, Espaço = gira a peça, Enter,
 *        Esc, Delete, Ctrl+Z/Y — nenhum é nosso. WASD/Q/E do passeio (voo)
 *        usam e.code: as nossas teclas ficam MUDAS durante o voo.
 *   5. botões laterais do mouse (3 = voltar, 4 = avançar) = aba de ponto de
 *      vista anterior/próxima (a mesma ação do LB/RB do controle). Com o
 *      mouse sobre o BIM o navegador NÃO volta a página.
 *   6. duplo clique no VAZIO enquadra tudo (a parte do js/bim.js; duplo clique
 *      numa peça segue selecionando).
 *   7. passeio automático: já saiu com o START do controle; aqui só ganha a
 *      tecla P (trivial — a mesma ação). ⚠ P não colide com nada acima.
 *
 * DUAS METADES
 *   [PURA]  mapa tecla → ação, "esta pressão gira?", passo do zoom, botão
 *           lateral → passo. Sem DOM: tools/test-bim-mouse.js roda em Node.
 *   [VIVA]  instalar(S, env): teclas e botões laterais (window, captura). O
 *           pivô e o zoom ficam no js/bim.js (precisam do raycast da cena).
 *           Devolve dispor(); o js/bim.js chama no desmontarMorto.
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v) { v = +v; return isFinite(v) ? v : 0; }

  /* ----------------------------------------------------------- [PURA] */
  var TECLAS = {
    f: "enquadrar", h: "ocultar", i: "isolar", c: "caixaCorte", m: "trena", p: "passeioAuto",
    "1": "vistaTopo", "2": "vistaFrente", "3": "vistaLateral", "4": "vistaTras", "5": "vistaEsquerda", "6": "vistaIso"
  };
  /* códigos do OrbitControls (THREE.MOUSE) */
  var GIRAR = 0, MOVER = 2;
  var LIMIAR_PIVO = 3;   /* px: só começa a girar (e troca o alvo) depois de mexer isto */

  function campoDeTexto(el) {
    if (!el) return false;
    return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || "") || !!el.isContentEditable;
  }
  /* ev = { key, ctrlKey, altKey, metaKey, shiftKey, repeat }; ctx = { campo, naTela, voo, bloqueado }
     → o nome da ação (a mesma do mapa do controle: js/bimcontrole.js) ou null */
  function acaoDaTecla(ev, ctx) {
    ctx = ctx || {};
    if (!ev || ctx.campo || !ctx.naTela || ctx.voo || ctx.bloqueado) return null;
    if (ev.ctrlKey || ev.altKey || ev.metaKey || ev.shiftKey || ev.repeat) return null;
    var k = String(ev.key == null ? "" : ev.key).toLowerCase();
    return Object.prototype.hasOwnProperty.call(TECLAS, k) ? TECLAS[k] : null;
  }
  /* botão do mouse (e.button) → passo de aba: 3 = voltar = -1, 4 = avançar = +1; outros = 0 */
  function passoLateral(botao) { return botao === 3 ? -1 : (botao === 4 ? 1 : 0); }
  /* esta pressão vai GIRAR a vista? É a regra do OrbitControls do projeto (bim/vendor/OrbitControls.js):
     girar + (Ctrl|Meta|Shift) vira mover; mover + (Ctrl|Meta|Shift) vira girar. mb = { LEFT, MIDDLE, RIGHT } */
  function vaiGirar(botao, mb, mods) {
    mb = mb || {}; mods = mods || {};
    var acao = botao === 0 ? mb.LEFT : (botao === 1 ? mb.MIDDLE : (botao === 2 ? mb.RIGHT : -1));
    var mod = !!(mods.ctrlKey || mods.metaKey || mods.shiftKey);
    if (acao === GIRAR) return !mod;
    if (acao === MOVER) return mod;
    return false;
  }
  /* esta pressão vai MOVER (pan) a vista? A mesma regra de vaiGirar, ao contrário: mover sem modificador, ou girar COM
     modificador (o OrbitControls troca um pelo outro com Ctrl/Meta/Shift). */
  function vaiMover(botao, mb, mods) {
    mb = mb || {}; mods = mods || {};
    var acao = botao === 0 ? mb.LEFT : (botao === 1 ? mb.MIDDLE : (botao === 2 ? mb.RIGHT : -1));
    var mod = !!(mods.ctrlKey || mods.metaKey || mods.shiftKey);
    if (acao === MOVER) return !mod;
    if (acao === GIRAR) return mod;
    return false;
  }

  /* ---- ANDAR PELO 3D COM O TECLADO: Shift + W/A/S/D/Q/E (19/12/2026, pedido do Rogério) ----
     W frente · S trás · A esquerda · D direita · E sobe · Q desce (o mesmo Q/E do passeio). Câmera E alvo andam juntos: a
     vista não gira, só se desloca. "Frente" é a do chão (a direção do olhar sem a inclinação), para o W não mergulhar no piso;
     olhando reto para baixo (vista de topo) a frente é o alto da tela. Usa e.code (a posição da tecla): vale em qualquer
     layout e com o Shift apertado (e.key seria "W" maiúsculo). */
  var TECLAS_ANDAR = { KeyW: [1, 0, 0], KeyS: [-1, 0, 0], KeyD: [0, 1, 0], KeyA: [0, -1, 0], KeyE: [0, 0, 1], KeyQ: [0, 0, -1] };
  /* ev = { code, shiftKey, ctrlKey, altKey, metaKey }; ctx = { campo, naTela, voo, bloqueado } → true se a tecla é de andar */
  function ehTeclaAndar(ev, ctx) {
    ctx = ctx || {};
    if (!ev || ctx.campo || !ctx.naTela || ctx.voo || ctx.bloqueado) return false;
    if (!ev.shiftKey || ev.ctrlKey || ev.altKey || ev.metaKey) return false;
    return Object.prototype.hasOwnProperty.call(TECLAS_ANDAR, String(ev.code || ""));
  }
  /* teclas = { KeyW: true, ... } → [frente, direita, cima], cada um −1, 0 ou 1 (W+S se anulam) */
  function eixosAndar(teclas) {
    var r = [0, 0, 0]; teclas = teclas || {};
    for (var k in TECLAS_ANDAR) if (Object.prototype.hasOwnProperty.call(TECLAS_ANDAR, k) && teclas[k]) { var d = TECLAS_ANDAR[k]; r[0] += d[0]; r[1] += d[1]; r[2] += d[2]; }
    return r;
  }
  /* metros por segundo. dRef = distância da câmera ao que ela olha (perto de uma conexão anda devagar, longe anda rápido);
     tam = tamanho do modelo (teto); seg = há quanto tempo (s) a tecla está apertada: acelera até 2,5× em 1,5 s. */
  function velAndar(dRef, tam, seg) {
    var t = Math.max(num(tam), 5), v = Math.min(Math.max(num(dRef) * 0.4, 0.3), t * 0.5);
    return v * (1 + 1.5 * Math.min(Math.max(num(seg), 0) / 1.5, 1));
  }
  /* o deslocamento de UM quadro. o = { olhar:[x,y,z] (direção da câmera), cimaCam:[x,y,z] (o "up" da câmera no mundo),
     eixos:[f,r,u], vel (m/s), dt (s) } → [dx,dy,dz] no mundo (Y para cima) */
  function deslocAndar(o) {
    o = o || {};
    var e = o.eixos || [0, 0, 0], d = num(o.vel) * Math.min(Math.max(num(o.dt), 0), 0.1);   /* dt no máximo 0,1 s: aba que volta não dá salto */
    if (!d || (!e[0] && !e[1] && !e[2])) return [0, 0, 0];
    var f = o.olhar || [0, 0, -1], fx = num(f[0]), fz = num(f[2]), l = Math.sqrt(fx * fx + fz * fz);
    var vert = l < 0.15;
    if (vert) { var c = o.cimaCam || [0, 0, -1]; fx = num(c[0]); fz = num(c[2]); l = Math.sqrt(fx * fx + fz * fz); }   /* olhando reto p/ baixo ou p/ cima */
    if (l < 1e-9) { fx = 0; fz = -1; l = 1; }
    fx /= l; fz /= l;
    var rx = -fz, rz = fx;   /* direita = frente × Y */
    /* ⚠ olhando reto para CIMA, "frente × Y" sai invertido (Shift+D ia para a esquerda da tela — revisão cruzada 20/12/2026): na vista
       vertical a lateral é o eixo direito da PRÓPRIA câmera, no plano do chão */
    if (vert && o.direitaCam) { var dcx = num(o.direitaCam[0]), dcz = num(o.direitaCam[2]), ld = Math.sqrt(dcx * dcx + dcz * dcz); if (ld > 1e-9) { rx = dcx / ld; rz = dcz / ld; } }
    var n = Math.sqrt(e[0] * e[0] + e[1] * e[1] + e[2] * e[2]) || 1;   /* na diagonal anda na mesma velocidade */
    var a = e[0] / n * d, b = e[1] / n * d, u = e[2] / n * d;
    return [fx * a + rx * b, u, fz * a + rz * b];
  }

  function passouDoLimiar(x0, y0, x1, y1, lim) {
    var dx = num(x1) - num(x0), dy = num(y1) - num(y0), l = lim == null ? LIMIAR_PIVO : lim;
    return dx * dx + dy * dy > l * l;
  }
  /* o menor passo de um toque da roda, em unidades da cena: uma fração do modelo (nunca zero) */
  /* ⚠ 16/12/2026 (o Rogério: "perto das conexões o zoom vai muito rápido"): era 0,4% do modelo (8 cm por toque numa casa de 20 m,
     a 30 cm de um joelho = um quarto da distância de uma vez). Agora 0,15% (3 cm), com 5 mm de mínimo: perto da peça a roda anda
     devagar e continua atravessando. O passo comum de um dente é PASSO_RODA (era ×1,12, agora ×1,08). */
  var PASSO_RODA = 1.08;
  function pisoZoom(tamModelo) { return Math.max(num(tamModelo) * 0.0015, 0.005); }
  /* UM toque da roda. o = { dP: distância câmera→ponto do cursor, dAlvo: câmera→alvo da órbita, f: fator (<1 aproxima),
     piso, minD, maxD }.
     → { modo: "escala", g }  : camera e alvo escalam em torno do ponto (o de sempre, o ponto fica parado na tela)
       { modo: "avanca", avanco } : camera E alvo andam `avanco` na direção do ponto (+ aproxima, − afasta) — atravessa
       { modo: "nada" }       : fora dos limites da órbita ao afastar
     ⚠ Por que existe "avanca": só com o fator, perto do ponto o passo (dP × 0,107) encolhe a zero e, quando a distância
       ao alvo chegava no mínimo da órbita, a roda simplesmente parava (o "trava perto do alvo" do pedido). */
  function passoZoom(o) {
    o = o || {};
    var dP = Math.max(num(o.dP), 0), dA = Math.max(num(o.dAlvo), 0), f = num(o.f) || 1, piso = Math.max(num(o.piso), 1e-6);
    var minD = num(o.minD) > 0 ? num(o.minD) : 0, maxD = (o.maxD == null || !isFinite(o.maxD)) ? 1e12 : num(o.maxD), entra = f < 1;
    var base = dP * Math.abs(1 - f);
    if (base >= piso) {
      var nd = dA * f;
      if (nd >= minD && nd <= maxD) return { modo: "escala", g: f };
      if (!entra) return { modo: "nada" };
    }
    return { modo: "avanca", avanco: (entra ? 1 : -1) * Math.max(base, piso) };
  }

  /* ----------------------------------------------------------- [VIVA] */
  /* S = o viewer do js/bim.js (S._ctl.agir = a camada de ação do controle). env: { win, doc } para teste. */
  function instalar(S, env) {
    env = env || {};
    var win = env.win || (typeof window !== "undefined" ? window : null);
    var doc = env.doc || (typeof document !== "undefined" ? document : null);
    if (!win || !doc || !S) return { dispor: function () {} };
    if (win.__bimMouseDispor) { try { win.__bimMouseDispor(); } catch (e0) {} }

    function raizDoBim() { var h = S.host; return h && h.closest ? (h.closest(".bim-revit") || h) : h; }
    function naTela() { var r = raizDoBim(); return !!(r && r.isConnected && r.getClientRects().length); }
    function bloqueado() {
      if (doc.getElementById && doc.getElementById("modal-bg")) return true;   /* um diálogo aberto: a tecla é dele */
      try { if (win.BimSelInst && win.BimSelInst.menuAberto && win.BimSelInst.menuAberto()) return true; } catch (e) {}
      return false;
    }
    function agir(a) { try { if (S._ctl && S._ctl.agir) S._ctl.agir(a); } catch (er) { if (typeof console !== "undefined") console.warn("BimMouse:", a, er); } }

    /* ATALHOS DE DUAS LETRAS (js/biminsttipos.js, js/bimprecisao.js): a tecla de uma letra que COMEÇA um atalho de duas
       (p de PI, c de CO, m de MV…) espera a segunda — se ela fecha um atalho, a de uma letra não age (antes "PI" dava
       passeio + isolar). Sem o módulo, igual a antes. */
    var ultimaTecla = "", ultimaT = 0;
    function aoTecla(e) {
      if (!S.alive || S._visitante) return;
      /* P8 (junção 18/10/2026): os atalhos de duas letras das instalações só com a prévia hidro — sem ela a tecla de uma
         letra age na hora, como no master */
      var t = e.target || {}, TP = (win.BimPrevia && win.BimPrevia.hidro && win.BimPrevia.hidro()) ? win.BimInstTipos : null, k = String(e.key == null ? "" : e.key).toUpperCase(), agora = Date.now();
      var par = agora - ultimaT < 1200 ? ultimaTecla + k : "";
      ultimaTecla = /^[A-Z]$/.test(k) ? k : ""; ultimaT = agora;
      if (win.__bimTeclaUnica && TP && TP.ehAtalho && TP.ehAtalho(par)) { clearTimeout(win.__bimTeclaUnica); win.__bimTeclaUnica = null; return; }
      var a = acaoDaTecla(e, { campo: campoDeTexto(t) || campoDeTexto(doc.activeElement), naTela: naTela(), voo: !!(S.fly && S.fly.on), bloqueado: bloqueado() });
      if (!a) return;
      e.preventDefault();
      if (TP && TP.prefixo && TP.prefixo(k)) {
        if (win.__bimTeclaUnica) clearTimeout(win.__bimTeclaUnica);
        win.__bimTeclaUnica = setTimeout(function () { win.__bimTeclaUnica = null; agir(a); }, TP.ESPERA_MS || 450);
        return;
      }
      agir(a);
    }
    /* botões laterais: age no mousedown; o navegador volta a página no mouseup/auxclick — barra os três, SÓ sobre o BIM */
    function sobreOBim(e) { var r = raizDoBim(), t = e.target; return !!(r && t && r.contains && r.contains(t) && naTela()); }
    function aoMouseDown(e) {
      var p = passoLateral(e.button); if (!p || !S.alive || S._visitante || !sobreOBim(e)) return;
      e.preventDefault();
      agir(p < 0 ? "abaAnterior" : "abaProxima");
    }
    function aoMouseUpAux(e) {
      if (!passoLateral(e.button) || !S.alive || S._visitante || !sobreOBim(e)) return;
      e.preventDefault();
    }
    /* ANDAR COM Shift + W/A/S/D/Q/E: aqui só o estado das teclas; o passo de cada quadro é do js/bim.js (S._andarPasso).
       ⚠ A tecla de andar PARA aqui (captura na janela): sem isso Shift+E, Shift+L abria o Elevar (js/bimelevarui.js lê as letras
       com Shift) e os atalhos de duas letras das instalações (js/biminsttipos.js) somavam as letras do passeio. */
    var andar = {}, andarDesde = 0;
    function andarLimpar() { andar = {}; andarDesde = 0; }
    function podeAndar() { return !!(S.orbit && S.orbit.enabled !== false) && !(S.planta && S.planta.on); }
    function aoTeclaAndar(e) {
      if (!S.alive) return;
      var t = e.target || {};
      /* ⚠ a MESMA condição do passo (S._andarPasso): com a planta ligada ou a órbita desligada a câmera não anda — então a tecla não é
         engolida (revisão cruzada 20/12/2026: Shift+letra sumia sem mover nada) */
      if (!ehTeclaAndar(e, { campo: campoDeTexto(t) || campoDeTexto(doc.activeElement), naTela: naTela() && !S._principalOculta && podeAndar(), voo: !!(S.fly && S.fly.on), bloqueado: bloqueado() })) return;
      e.preventDefault(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); else if (e.stopPropagation) e.stopPropagation();
      if (!andar[e.code]) { if (!andarDesde) andarDesde = Date.now(); andar[e.code] = true; }
      if (S._marcarAtividade) { try { S._marcarAtividade(); } catch (eA) {} }
    }
    function aoSoltarAndar(e) {
      if (e.key === "Shift") { andarLimpar(); return; }   /* soltou o Shift: para (o W sozinho não anda) */
      if (andar[e.code]) { delete andar[e.code]; var resta = false; for (var k in andar) if (andar[k]) resta = true; if (!resta) andarDesde = 0; }
    }
    S._andarEstado = function () {
      var vivo = false; for (var k in andar) if (andar[k]) vivo = true;
      if (!vivo) return null;
      /* o foco foi para um campo de texto com a tecla ainda apertada (revisão 20/12): para — a digitação não pode mover a câmera */
      if (!naTela() || S._principalOculta || (S.fly && S.fly.on) || bloqueado() || !podeAndar() || campoDeTexto(doc.activeElement)) { andarLimpar(); return null; }
      return { eixos: eixosAndar(andar), seg: (Date.now() - andarDesde) / 1000 };
    };
    win.addEventListener("keydown", aoTeclaAndar, true);
    win.addEventListener("keyup", aoSoltarAndar, true);
    win.addEventListener("blur", andarLimpar);
    win.addEventListener("keydown", aoTecla, true);
    win.addEventListener("mousedown", aoMouseDown, true);
    win.addEventListener("mouseup", aoMouseUpAux, true);
    win.addEventListener("auxclick", aoMouseUpAux, true);
    function dispor() {
      win.removeEventListener("keydown", aoTeclaAndar, true);
      win.removeEventListener("keyup", aoSoltarAndar, true);
      win.removeEventListener("blur", andarLimpar);
      if (S._andarEstado) S._andarEstado = null;
      win.removeEventListener("keydown", aoTecla, true);
      win.removeEventListener("mousedown", aoMouseDown, true);
      win.removeEventListener("mouseup", aoMouseUpAux, true);
      win.removeEventListener("auxclick", aoMouseUpAux, true);
      if (win.__bimMouseDispor === dispor) win.__bimMouseDispor = null;
    }
    win.__bimMouseDispor = dispor;
    return { dispor: dispor };
  }

  var BimMouse = {
    TECLAS: TECLAS, LIMIAR_PIVO: LIMIAR_PIVO,
    campoDeTexto: campoDeTexto, acaoDaTecla: acaoDaTecla, passoLateral: passoLateral, vaiGirar: vaiGirar, vaiMover: vaiMover,
    TECLAS_ANDAR: TECLAS_ANDAR, ehTeclaAndar: ehTeclaAndar, eixosAndar: eixosAndar, velAndar: velAndar, deslocAndar: deslocAndar,
    passouDoLimiar: passouDoLimiar, pisoZoom: pisoZoom, passoZoom: passoZoom, PASSO_RODA: PASSO_RODA,
    instalar: instalar
  };
  global.BimMouse = BimMouse;
  if (typeof module !== "undefined" && module.exports) module.exports = BimMouse;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
