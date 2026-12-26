/* =====================================================================
 * hidsetas.js — JOELHO EM UM CLIQUE: SETAS NA PONTA DO TRAÇO (B1, 26/12/2026). Global: HidSetas. ES5.
 *
 * Com o Tubo e um traço em curso no 3D (a ponta livre escolhida, ou o meio do traço), aparecem setas no ponto atual: cima, baixo, esquerda, direita e 45°.
 * ⚠ O clique na seta SÓ TRAVA A DIREÇÃO do próximo trecho (js/hidtrava.js, modo "s"): o comprimento vem do mouse ou do número digitado + Enter. Nenhum tubo
 * nasce sozinho; a conexão, o caimento e a gravação são os do clique de sempre.
 * ⚠ AS SETAS NÃO ROUBAM O MOUSE (26/12/2026): o botão é só desenho (pointer-events none) — mover o mouse e digitar a medida continuam valendo por cima
 * dele; só o CLIQUE em cima da seta a escolhe. Com a direção travada elas somem (o próximo clique é o comprimento) e voltam se o mouse voltar ao ponto.
 * ⚠ A ETIQUETA COM A MEDIDA TEM PRIORIDADE: a que segue o cursor sai de cima das setas; as fixas (guias de altura) é a seta que contorna.
 * ⚠ ESGOTO E PLUVIAL: a seta segue o que o motor já cobra (js/biminst.js): no horizontal só peça de até 45° (NBR 8160), e o trecho não sobe no sentido do
 * escoamento. A direção que não pode aparece apagada, com o motivo no tooltip (e na dica, no toque).
 * Teste: tools/test-hidsetas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var C45 = Math.SQRT1_2;
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function un(v) { var L = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z); return L > 1e-9 ? { x: v.x / L, y: v.y / L, z: v.z / L } : null; }
  function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function soma(a, b) { return un({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }); }
  var CIMA = { x: 0, y: 1, z: 0 }, BAIXO = { x: 0, y: -1, z: 0 };

  var M_VOLTA = "Voltaria por dentro do próprio tubo.";
  var M_90_ESG = "No horizontal, o esgoto e o pluvial só mudam de direção com peça de até 45° (NBR 8160): use a seta de 45° e, no trecho seguinte, outra de 45°.";
  var M_SOBE = "O trecho subiria no sentido do escoamento: o esgoto não sobe.";
  var M_MONT = "Desenhando para montante, descer faria o esgoto subir no sentido do escoamento.";

  /* inc = a direção com que o traço CHEGA no ponto atual (null = começo solto); o = { sistema, gravidade, sobe (desenhando para montante) }
     → [{ id, nome, dir, grau (90|45), motivo ("" = pode) }] */
  function direcoes(inc, o) {
    o = o || {};
    var i = inc ? un(inc) : null, emPe = !!i && Math.abs(i.y) > 0.85, deitado = !!i && !emPe;
    var f = deitado ? un({ x: i.x, y: 0, z: i.z }) : null, lista = [];
    function poe(id, nome, dir, grau) { if (dir) lista.push({ id: id, nome: nome, dir: { x: r4(dir.x), y: r4(dir.y), z: r4(dir.z) }, grau: grau }); }
    if (f) {
      var d = { x: -f.z, y: 0, z: f.x }, e = { x: f.z, y: 0, z: -f.x };   /* direita e esquerda de quem segue o tubo, visto de cima */
      poe("cima", "Subir (joelho 90°)", CIMA, 90);
      poe("baixo", "Descer (joelho 90°)", BAIXO, 90);
      poe("esq", "Virar à esquerda (90°)", e, 90);
      poe("dir", "Virar à direita (90°)", d, 90);
      poe("esq45", "45° à esquerda", soma(f, e), 45);
      poe("dir45", "45° à direita", soma(f, d), 45);
      poe("cima45", "45° subindo", soma(f, CIMA), 45);
      poe("baixo45", "45° descendo", soma(f, BAIXO), 45);
    } else {
      var v = emPe ? (i.y > 0 ? CIMA : BAIXO) : null;
      var eixos = [["xp", "para +X", { x: 1, y: 0, z: 0 }], ["zp", "para +Z", { x: 0, y: 0, z: 1 }], ["xm", "para −X", { x: -1, y: 0, z: 0 }], ["zm", "para −Z", { x: 0, y: 0, z: -1 }]];
      if (!v || v.y > 0) poe("cima", v ? "Seguir subindo" : "Subir", CIMA, 90);
      if (!v || v.y < 0) poe("baixo", v ? "Seguir descendo" : "Descer", BAIXO, 90);
      eixos.forEach(function (x) { poe(x[0], (v ? "Joelho 90° " : "Na horizontal ") + x[1], x[2], 90); });
      if (v) eixos.forEach(function (x) { poe(x[0] + "45", "45° " + x[1], soma(v, x[2]), 45); });
    }
    lista.forEach(function (s) { s.motivo = motivo(i, s.dir, o); });
    return lista;
  }
  function motivo(inc, dir, o) {
    o = o || {};
    var esg = o.sistema === "esgoto" || o.sistema === "pluvial";
    if (inc && dot(inc, dir) < -0.9) return M_VOLTA;
    if (o.gravidade) {
      if (!o.sobe && dir.y > 0.2) return M_SOBE;
      if (o.sobe && dir.y < -0.2) return M_MONT;
    }
    if (esg && inc && Math.abs(inc.y) < 0.2 && Math.abs(dir.y) < 0.2) {
      var hi = un({ x: inc.x, y: 0, z: inc.z }), hd = un({ x: dir.x, y: 0, z: dir.z });
      if (hi && hd && dot(hi, hd) < 0.5) return M_90_ESG;   /* mais de 60° em planta: não há peça de até 45° que faça */
    }
    return "";
  }
  /* a direção com que o traço chega em p1: o trecho que está sendo continuado, ou o único tubo do sistema que termina ali */
  function chegada(p1, cont, trechos, sistema) {
    function perto(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) <= 0.06; }
    if (cont && cont.perto && cont.longe && perto(cont.perto, p1)) return un({ x: cont.perto.x - cont.longe.x, y: cont.perto.y - cont.longe.y, z: cont.perto.z - cont.longe.z });
    var achou = [];
    (trechos || []).forEach(function (t) {
      if (!t || !t.p1 || !t.p2 || (sistema && t.sistema !== sistema)) return;
      if (perto(t.p2, p1)) achou.push({ x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z });
      else if (perto(t.p1, p1)) achou.push({ x: t.p1.x - t.p2.x, y: t.p1.y - t.p2.y, z: t.p1.z - t.p2.z });
    });
    return achou.length ? un(achou[achou.length - 1]) : null;
  }
  /* onde cada botão fica na tela: a partir do ponto, na direção projetada; quem cair em cima de outro anda para fora.
     lista = [{ s: {x,y} (vetor de tela da direção) }], c = ponto na tela; obst = retângulos {x0,y0,x1,y1} que a seta não pode cobrir → [{x, y, ang}] */
  function arrumar(c, lista, raio, lado, obst) {
    var postos = [];
    return lista.map(function (q, k) {
      var L = Math.sqrt(q.s.x * q.s.x + q.s.y * q.s.y), ux, uy;
      if (L > 4) { ux = q.s.x / L; uy = q.s.y / L; } else { var a0 = k * Math.PI / 4; ux = Math.cos(a0); uy = Math.sin(a0); }   /* a direção aponta para a câmera: lugar qualquer em volta */
      var r = raio, x, y, n = 0;
      function bate() { return postos.some(function (p) { return Math.abs(p.x - x) < lado && Math.abs(p.y - y) < lado; }) || (obst || []).some(function (o) { return cruza(quadrado(x, y, lado), o); }); }
      x = c.x + ux * r; y = c.y + uy * r;
      while (bate() && n < 10) { n++; r += lado * 0.7; x = c.x + ux * r; y = c.y + uy * r; if (n >= 3) { var t = (n - 2) * 0.5 * (n % 2 ? 1 : -1), co = Math.cos(t), si = Math.sin(t); x = c.x + (ux * co - uy * si) * r; y = c.y + (ux * si + uy * co) * r; } }
      var out = { x: Math.round(x), y: Math.round(y), ang: Math.round(Math.atan2(uy, ux) * 180 / Math.PI) };
      postos.push(out);
      return out;
    });
  }

  function quadrado(x, y, lado) { return { x0: x - lado / 2, y0: y - lado / 2, x1: x + lado / 2, y1: y + lado / 2 }; }
  function cruza(a, b) { return a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0; }
  /* quanto a etiqueta r tem de andar para não cobrir (nem ser coberta por) nenhuma seta: o menor passo entre direita, esquerda, abaixo e acima do conjunto */
  function desviar(r, botoes, outros, vw, vh) {
    var zero = { dx: 0, dy: 0 };
    if (!botoes || !botoes.length || !botoes.some(function (b) { return cruza(r, b); })) return zero;
    var bb = botoes.reduce(function (m, b) { return { x0: Math.min(m.x0, b.x0), y0: Math.min(m.y0, b.y0), x1: Math.max(m.x1, b.x1), y1: Math.max(m.y1, b.y1) }; }, botoes[0]);
    var op = [{ dx: bb.x1 + 6 - r.x0, dy: 0 }, { dx: bb.x0 - 6 - r.x1, dy: 0 }, { dx: 0, dy: bb.y1 + 6 - r.y0 }, { dx: 0, dy: bb.y0 - 6 - r.y1 }];
    var vale = function (o) {
      var q = { x0: r.x0 + o.dx, y0: r.y0 + o.dy, x1: r.x1 + o.dx, y1: r.y1 + o.dy };
      return q.x0 >= 0 && q.y0 >= 0 && q.x1 <= vw && q.y1 <= vh && !(outros || []).some(function (z) { return cruza(q, z); });
    };
    var ok = op.filter(vale);
    (ok.length ? ok : op).sort(function (a, b) { return Math.abs(a.dx) + Math.abs(a.dy) - Math.abs(b.dx) - Math.abs(b.dy); });
    var m = (ok.length ? ok : op)[0];
    return { dx: Math.round(m.dx), dy: Math.round(m.dy) };
  }

  /* ------------------------------------------------ na tela */
  var S = { el: null, sig: "", raf: null, rel: null, alvos: [], mouse: null, engole: null, tip: null };
  var RAIO = 62, PERTO = 24;   /* px: distância das setas ao ponto e a folga para elas voltarem quando a direção está travada */
  /* as etiquetas que andam com o cursor (saem de cima das setas) e as fixas da parede/guias (a seta é que contorna) */
  var MOVEIS = ['[data-edd="txt"]', '[data-sm="dist"]', '[data-sm="rot"]', "svg.hid-parede text.hp-cota", 'svg[data-bim="trava-guia"] text'];
  var FIXAS = "svg.hid-parede text:not(.hp-cota), svg.hid-guias text";
  function caixa(el) { if (!el) return null; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 ? { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom } : null; }
  function moveis() {
    var out = [];
    MOVEIS.forEach(function (sel) { [].slice.call(document.querySelectorAll(sel)).forEach(function (el) { if (sel === MOVEIS[0]) el = el.parentNode; if (el) out.push(el); }); });
    return out;
  }
  function deslocar(el, dx, dy) {
    var svg = typeof el.ownerSVGElement !== "undefined" && el.ownerSVGElement;
    if (!dx && !dy) { if (el.getAttribute("data-desviada")) { if (svg) el.removeAttribute("transform"); else el.style.margin = ""; el.removeAttribute("data-desviada"); } return; }
    if (svg) el.setAttribute("transform", "translate(" + dx + "," + dy + ")"); else { el.style.marginLeft = dx + "px"; el.style.marginTop = dy + "px"; }
    el.setAttribute("data-desviada", "1");
  }
  function darLugar() {
    var postas = [];
    moveis().forEach(function (el) {
      deslocar(el, 0, 0);
      var r = caixa(el); if (!r) return;
      var d = desviar(r, S.alvos, postas, global.innerWidth || 1e4, global.innerHeight || 1e4);
      deslocar(el, d.dx, d.dy);
      postas.push({ x0: r.x0 + d.dx, y0: r.y0 + d.dy, x1: r.x1 + d.dx, y1: r.y1 + d.dy });
    });
  }
  function U() { return global.BimInstUI || null; }
  function B() { return global.BIM || null; }
  function hint(t) { try { var x = U() && U()._ctx(); if (x && x.hint) x.hint(t); } catch (e) {} try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e2) {} }
  /* o estado do traço agora, ou null (sem tubo, sem ponto, ou fora do 3D) */
  function traco() {
    var u = U(); if (!u || !u.cfg || u.cfg.ferramenta !== "tubo" || !u._ctx || !u.travaContexto) return null;
    var x = u._ctx(); if (!x || !x.edit || x.edit.sub !== "inst" || !x.edit.p1 || u.travaContexto() !== "3d" || u._ligacao) return null;
    var p = x.edit.p1; return { u: u, x: x, p1: { x: p.x, y: p.y, z: p.z } };
  }
  function esconder() { if (S.el) S.el.style.display = "none"; S.sig = ""; S.alvos = []; dica(null); if (global.document && global.document.querySelectorAll) darLugar(); }
  function dica(a) {
    if (!a) { if (S.tip) S.tip.style.display = "none"; return; }
    if (!S.tip) { S.tip = document.createElement("div"); S.tip.setAttribute("data-bim", "hid-seta-dica"); S.tip.setAttribute("role", "tooltip"); S.tip.style.cssText = "position:fixed;z-index:62;max-width:280px;pointer-events:none;background:#fff;color:#1a2b3c;border:1px solid #7b8a99;border-radius:8px;padding:4px 8px;font:600 12px/1.35 system-ui,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.2)"; document.body.appendChild(S.tip); }
    var txt = a.s.nome + (a.s.motivo ? " — " + a.s.motivo : "");
    if (S.tip.textContent !== txt) S.tip.textContent = txt;
    S.tip.style.display = "";
    var w = S.tip.offsetWidth, h = S.tip.offsetHeight;
    S.tip.style.left = Math.max(4, Math.min((global.innerWidth || 1e4) - w - 4, (a.x0 + a.x1) / 2 - w / 2)) + "px";
    S.tip.style.top = (a.y0 - h - 6 > 4 ? a.y0 - h - 6 : a.y1 + 6) + "px";
  }
  /* a seta debaixo do ponteiro (só quando o que está ali é o 3D: janela ou menu por cima ganha) */
  function setaEm(e) {
    if (!S.alvos.length || !e || !e.target || e.target.tagName !== "CANVAS") return null;
    for (var k = 0; k < S.alvos.length; k++) { var a = S.alvos[k]; if (e.clientX >= a.x0 && e.clientX <= a.x1 && e.clientY >= a.y0 && e.clientY <= a.y1) return a; }
    return null;
  }
  /* o clique em cima da seta é dela (o 3D não pode fixar um trecho no mesmo clique); mover e digitar passam direto */
  function ouvir() {
    var d = global.document; if (!d || !d.addEventListener) return;
    var parar2 = function (e) { e.preventDefault(); e.stopImmediatePropagation(); };
    d.addEventListener("pointerdown", function (e) { S.engole = null; var a = e.button ? null : setaEm(e); if (a) { S.engole = a; parar2(e); } }, true);
    d.addEventListener("pointerup", function (e) { if (S.engole && !S.engole.feito) { parar2(e); S.engole.feito = true; var x = setaEm(e); if (x && x.s.id === S.engole.s.id) escolher(S.engole.s); } }, true);
    ["mousedown", "mouseup", "click", "dblclick"].forEach(function (n) { d.addEventListener(n, function (e) { if (S.engole && e.target && e.target.tagName === "CANVAS") parar2(e); }, true); });
    d.addEventListener("pointermove", function (e) { S.mouse = { x: e.clientX, y: e.clientY }; if (S.alvos.length || S.tip) dica(setaEm(e)); }, true);
  }
  function parar() { if (S.raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(S.raf); S.raf = null; esconder(); }
  function escolher(sel) {
    var t = traco(); if (!t) return false;
    if (sel.motivo) { hint("Seta " + sel.nome.toLowerCase() + ": " + sel.motivo); return false; }
    var ja = t.u._trava === "s" && t.u._setaId === sel.id;
    if (ja) { t.u.soltarTrava(); hint("Direção solta: o traço volta a seguir o mouse."); S.sig = ""; return true; }
    t.u._trava = "s"; t.u._setaId = sel.id; t.u._setaDir = sel.dir; t.u._setaP1 = t.p1;
    var b = B(); if (b && b.previaTravada) b.previaTravada(sel.dir);
    hint("Direção travada: " + sel.nome + ". Mova o mouse e clique no comprimento, ou digite a medida e tecle Enter. A mesma seta solta.");
    S.sig = "";
    return true;
  }
  var GLIFO = '<svg viewBox="-10 -10 20 20" width="18" height="18" aria-hidden="true"><path d="M-7 0H5M0 -5L6 0L0 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  function pintar() {
    var t = traco(), b = B(); if (!t || !b || !b.telaDe) { parar(); return false; }
    var c = b.telaDe(t.p1.x, t.p1.y, t.p1.z); if (!c || c.atras) { esconder(); return true; }
    /* direção travada: o próximo clique é o comprimento — as setas só voltam com o mouse no ponto */
    var trv = t.u.travaAtiva ? t.u.travaAtiva() : t.u._trava;
    if (trv && trv !== "s") { esconder(); return true; }   /* trava por tecla (X, Z, Y, N, B): a direção já está escolhida, a seta não pode tomar o clique */
    if (trv === "s" && S.mouse && Math.sqrt(Math.pow(S.mouse.x - c.x, 2) + Math.pow(S.mouse.y - c.y, 2)) > PERTO) { esconder(); return true; }
    var I = global.BimInst, Sis = I && I.SISTEMAS ? I.SISTEMAS[t.u.cfg.sistema] : null;
    var inc = chegada(t.p1, t.u._contDe, ((t.x.edit.estado || {}).instalacoes || {}).trechos, t.u.cfg.sistema);
    var lista = direcoes(inc, { sistema: t.u.cfg.sistema, gravidade: !!(Sis && Sis.gravidade), sobe: !!t.u._sobe });
    var telas = lista.map(function (s) { var q = b.telaDe(t.p1.x + s.dir.x * 0.3, t.p1.y + s.dir.y * 0.3, t.p1.z + s.dir.z * 0.3); return { s: q && !q.atras ? { x: q.x - c.x, y: q.y - c.y } : { x: 0, y: 0 } }; });
    var fixas = [].slice.call(document.querySelectorAll(FIXAS)).map(caixa).filter(function (r) { return !!r; });
    var pos = arrumar(c, telas, RAIO, 30, fixas), travada = trv === "s" ? t.u._setaId : "";
    var sig = JSON.stringify([pos, lista.map(function (s) { return [s.id, !!s.motivo]; }), travada]);
    if (!S.el) {
      S.el = document.createElement("div"); S.el.setAttribute("data-bim", "hid-setas");
      S.el.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:61";
      document.body.appendChild(S.el);
    }
    S.el.style.display = "";
    S.alvos = lista.map(function (s, k) { var q = quadrado(pos[k].x, pos[k].y, s.grau === 45 ? 24 : 28); q.s = s; return q; });
    darLugar();
    if (sig === S.sig) return true; S.sig = sig;
    while (S.el.firstChild) S.el.removeChild(S.el.firstChild);
    lista.forEach(function (s, k) {
      var bt = document.createElement("button"), p = pos[k], on = travada === s.id, menor = s.grau === 45, d = menor ? 24 : 28;
      bt.type = "button"; bt.setAttribute("data-seta", s.id); bt.setAttribute("aria-label", s.nome + (s.motivo ? " (não disponível: " + s.motivo + ")" : ""));
      bt.title = s.nome + (s.motivo ? " — " + s.motivo : "");
      if (s.motivo) bt.setAttribute("aria-disabled", "true");
      bt.innerHTML = GLIFO; bt.firstChild.style.transform = "rotate(" + p.ang + "deg)"; if (menor) { bt.firstChild.setAttribute("width", "14"); bt.firstChild.setAttribute("height", "14"); }
      bt.style.cssText = "position:fixed;left:" + (p.x - d / 2) + "px;top:" + (p.y - d / 2) + "px;width:" + d + "px;height:" + d + "px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;pointer-events:none;" +
        "border:1px " + (menor ? "dashed" : "solid") + " " + (on ? "#0b5cad" : "#7b8a99") + ";background:" + (on ? "#0b5cad" : "rgba(255,255,255,.86)") + ";color:" + (on ? "#fff" : "#21445f") + ";box-shadow:0 1px 3px rgba(0,0,0,.18)" + (s.motivo ? ";opacity:.38" : "");
      bt.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); escolher(s); });
      S.el.appendChild(bt);
    });
    return true;
  }
  function vigiar() {
    if (S.raf || !traco()) return;
    var passo = function () { S.raf = null; if (pintar()) S.raf = requestAnimationFrame(passo); };
    S.raf = requestAnimationFrame(passo);
  }

  var API = { direcoes: direcoes, motivo: motivo, chegada: chegada, arrumar: arrumar, desviar: desviar, escolher: escolher, pintar: pintar, MOTIVOS: { volta: M_VOLTA, esgoto90: M_90_ESG, sobe: M_SOBE, montante: M_MONT } };
  global.HidSetas = API;
  /* só olha se há traço (barato); o desenho quadro a quadro roda apenas enquanto houver */
  ouvir();
  if (global.document && typeof global.setInterval === "function" && typeof global.requestAnimationFrame === "function") S.rel = global.setInterval(function () { try { vigiar(); } catch (e) {} }, 200);
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
