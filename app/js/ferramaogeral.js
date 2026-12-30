/* =====================================================================
 * ferramaogeral.js — FERRAMENTA NA MÃO: as outras doze (30/12/2026)
 *
 * O cursor vira a ferramenta de obra do comando em uso: colher na parede,
 * chave grifo no tubo, rolo na pintura… A trena e o laser têm desenho próprio
 * (js/ferramaoui.js, que estica fita e dispara feixe); estas só acompanham o
 * cursor, e por isso o caminho aqui é o mais barato que existe: UM elemento
 * com a foto de fundo, movido por `transform`. Não há canvas para redesenhar.
 *
 * Que comando põe qual ferramenta na mão é decisão do js/ferramao.js
 * (`comando`), testável no Node. Aqui só se LÊ o que está armado: nenhum
 * comando sabe que este arquivo existe além do aviso "mudou o comando".
 *
 * ⚠ LÊ DE NOVO A CADA MOVIMENTO, em vez de confiar só no aviso. Vários
 *   comandos se desarmam sozinhos (o norte da prancha, a cota que conclui)
 *   sem passar por função nenhuma; com só o aviso, a ferramenta ficaria na
 *   mão depois de o comando ter acabado. A leitura são propriedades.
 *
 * ⚠ NUNCA RECEBE CLIQUE (pointer-events:none) e os ouvintes são passivos: a
 *   camada olha o cursor passar. Sem comando na mão, não há ouvinte.
 *
 * O MOVIMENTO DO CLIQUE (gesto) só acontece quando o clique CONCLUIU alguma
 * coisa: o contador de operações do editor (`edit.rev`) ou o de medidas
 * andou. Clicar no vazio não golpeia nada. Até 180 ms, e nunca dentro do
 * recorte do ponto de mira.
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = global.document, PASTA = "./img/ferramao/";
  var DUR = 180;                                  /* o gesto inteiro, ms */
  var CONFERE = [30, 120, 280, 600];              /* quando olhar se o clique concluiu (a operação pesada só termina depois) */
  var G = null, ST = { n: 0, soma: 0, max: 0, ult: [] };

  function FM() { return global.Ferramao; }
  function UI() { return global.FerramaoUI; }
  function AT(id) { return ((global.FerramaoAtlas || {}).obra || {})[id] || null; }
  function agora() { return global.performance && performance.now ? performance.now() : +new Date(); }
  function seco() { try { return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
  function P() { return UI()._p(); }
  function div(css, attr) { var e = doc.createElement("div"); e.style.cssText = css; for (var k in attr || {}) if (attr.hasOwnProperty(k)) e.setAttribute(k, attr[k]); return e; }

  /* ---------------------------------------------------------------
   * O QUE ESTÁ ARMADO, E EM QUE VISTA O CURSOR ESTÁ
   * --------------------------------------------------------------- */
  function armado() {
    var S = G.S, ed = S.edit || {}, e = {}, A = global.BimAnot2DUI, F = global.BimFolhaUI, m = S.medir;
    e.anot = A && A._f ? A._f.cmd : null;
    e.folha = F && F._ferr ? F._ferr.qual : null;
    if (m && m.on) return e;   /* medindo no 3D, a mão é da trena; as anotações e a prancha são de outra vista e continuam valendo */
    e.ang = !!(S.ang && S.ang.on);
    e.corte = !e.ang && !(S.area && S.area.on) && !!(S._medidaAtiva && S._medidaAtiva());   /* linha de corte técnico */
    e.sub = ed.on ? ed.sub || null : null;
    if (e.sub === "inst") { var c = (global.BimInstUI || {}).cfg, SI = (global.BimInst || {}).SISTEMAS || {}; e.inst = c ? { ferramenta: c.ferramenta, grupo: (SI[c.sistema] || {}).grupo } : null; }
    if (e.sub === "cota3d" && S._cot && S._cot.estado) e.cota3d = (S._cot.estado() || {}).modo;
    return e;
  }
  /* cada vista só obedece ao que é dela: a prancha não vira colher porque a parede ficou armada no 3D */
  function naVista(e, v) {
    if (v.tipo === "folha") return { folha: e.folha };
    if (v.tipo === "3d") return { ang: e.ang, corte: e.corte, sub: e.sub, inst: e.inst, cota3d: e.cota3d };
    if (e.anot) return { anot: e.anot };
    if (v.planta || !e.sub) return { sub: e.sub, inst: e.inst };
    /* no corte e na elevação, só os comandos que desenham ali (os outros avisam e não criam nada) */
    var VM = global.BimVistaModelar; return e.sub === "inst" || (VM && VM.ocupado && VM.ocupado(v.id, e.sub)) ? { sub: e.sub, inst: e.inst } : {};
  }
  function alguma(e) { var p = P(), M = FM(); return !!(M.naMao({ folha: e.folha }, p) || M.naMao({ anot: e.anot }, p) || M.naMao({ ang: e.ang, corte: e.corte, sub: e.sub, inst: e.inst, cota3d: e.cota3d }, p)); }
  function vistaDe(t) {
    if (!t || !t.closest) return null;
    var S = G.S, h; if (t === (S._cvVivo || S.renderer.domElement)) return { tipo: "3d", host: S.host, ref: t };
    if (t.closest("button,input,select,textarea,label,a")) return null;
    if ((h = t.closest(".d2-vista-tela"))) { var q = qualVista(h); return { tipo: "2d", host: h, ref: h, id: q.id, planta: q.planta, peca: UI()._tinta(t) }; }
    if ((h = t.closest(".pv-tela"))) { var pp = t.closest(".pv-papel"); if (!pp && G.tocando && G.v && G.v.ref === h) return G.v;   /* arrastando o desenho, a prancha captura o mouse e o alvo passa a ser a moldura */ return pp && h.parentNode ? { tipo: "folha", host: h.parentNode, ref: h, peca: naTinta(t, pp) } : null; }
    return null;
  }
  /* na prancha, o papel, a folha e a moldura de um bloco são área em branco; peça é o traço, o texto ou a imagem */
  function naTinta(t, pp) { return t.ownerSVGElement ? UI()._tinta(t) : !(t === pp || t.classList.contains("folha") || t.hasAttribute("data-pv-bloco") || /^svg$/i.test(t.tagName)); }
  function qualVista(h) {
    if (G.pl && G.pl.h === h) return G.pl;
    var D = global.Bim2D, c = D && D._cache || {}, r = { h: h, id: null, planta: false }; for (var k in c) if (c.hasOwnProperty(k) && c[k] && c[k].tela && (c[k].tela === h || h.contains(c[k].tela) || c[k].tela.contains(h))) { var d = D.def && D.def(k); r.id = k; r.planta = !!(d && d.tipo === "planta"); break; }
    return (G.pl = r);
  }

  /* ---------------------------------------------------------------
   * A CAMADA
   * --------------------------------------------------------------- */
  function pendurar(v) {
    if (!G.camada) {
      G.camada = div("position:absolute;pointer-events:none;z-index:4;overflow:hidden;contain:strict", { "data-bim": "ferramao-geral", "aria-hidden": "true" });
      G.fx = div("position:absolute;left:0;top:0;pointer-events:none", { "data-fm": "efeito" });
      G.mao = div("position:absolute;left:0;top:0;pointer-events:none;will-change:transform,opacity;opacity:0", { "data-fm": "mao" });
      G.foto = div("position:absolute;left:0;top:0;pointer-events:none;background-repeat:no-repeat", { "data-fm": "foto" });
      G.mao.appendChild(G.foto); G.camada.appendChild(G.fx); G.camada.appendChild(G.mao);
    }
    if (G.camada.parentNode !== v.host || G.ref !== v.ref) { v.host.appendChild(G.camada); G.ref = v.ref; G.lado = null; medirCaixa(v); }
  }
  function medirCaixa(v) {
    var h = v.host.getBoundingClientRect(), r = v.ref.getBoundingClientRect(), s = G.camada.style;
    G.x0 = r.left; G.y0 = r.top; G.w = v.ref.clientWidth || Math.round(r.width); G.h = v.ref.clientHeight || Math.round(r.height);
    s.left = (r.left - h.left - (v.host.clientLeft || 0)) + "px"; s.top = (r.top - h.top - (v.host.clientTop || 0)) + "px"; s.width = G.w + "px"; s.height = G.h + "px";
  }
  function ouvir() { if (G.ouve) return; G.ouve = true; var o = { passive: true, capture: true }; doc.addEventListener("pointermove", mover, o); doc.addEventListener("pointerdown", baixar, o); doc.addEventListener("pointerup", soltar, o); doc.addEventListener("pointercancel", largar, o); doc.documentElement.addEventListener("pointerleave", largar, { passive: true }); global.addEventListener("resize", caixa); }
  function calar() { if (!G.ouve) return; G.ouve = false; var o = { capture: true }; doc.removeEventListener("pointermove", mover, o); doc.removeEventListener("pointerdown", baixar, o); doc.removeEventListener("pointerup", soltar, o); doc.removeEventListener("pointercancel", largar, o); doc.documentElement.removeEventListener("pointerleave", largar); global.removeEventListener("resize", caixa); }
  function caixa() { if (G.v && G.camada && G.camada.parentNode) { medirCaixa(G.v); pedir(); } }

  /* o comando mudou (js/bim.js, js/bimanot2dui.js, js/bimfolhaui.js) */
  function revisar() {
    if (!G || !FM() || !UI()) return;
    if (alguma(armado())) { ouvir(); if (G.dentro && G.v) por(G.v); return; }
    fim();
  }
  /* sai da mão. Se o clique que acabou de sair ainda está sendo conferido (o norte da prancha se desarma no próprio clique), espera
   * a resposta: senão a ferramenta sumia antes do gesto que é dela. */
  function fim() {
    clearTimeout(G.tf); if (G.id && (G.confere || agora() < G.segura)) { G.tf = setTimeout(revisar, G.confere ? 60 : G.segura - agora() + 10); return; }
    /* ⚠ G.ts = 0: cancelar sem zerar deixava a sondagem "em andamento" para sempre. Saindo de um comando no meio dela, a
     *   ferramenta seguinte ficava apagada também no vazio, até recarregar a página. */
    calar(); esconder(); if (G.camada && G.camada.parentNode) G.camada.parentNode.removeChild(G.camada); G.v = G.ref = null; G.id = null; G.sn = null; G.dentro = false; clearTimeout(G.tm); clearTimeout(G.ts); G.ts = 0;
  }
  function esconder() { G.vis = false; G.alfa = 0; if (G.mao) G.mao.style.opacity = "0"; if (G.fx) G.fx.textContent = ""; if (G.raf) { global.cancelAnimationFrame(G.raf); G.raf = 0; } }

  /* ---------------------------------------------------------------
   * O CURSOR
   * --------------------------------------------------------------- */
  function mover(e) {
    if (e.isPrimary === false) return;
    var v = vistaDe(e.target); G.toque = e.pointerType === "touch";
    if (!v || (G.toque && !G.tocando)) { largar(); return; }
    G.dentro = true; G.mx = e.clientX; G.my = e.clientY; G.mt = agora(); G.v = v; por(v);
  }
  function por(v) {
    var e = armado(), id = FM().naMao(naVista(e, v), P());
    if (!id || !AT(id)) { if (!G.confere && agora() >= G.segura) { G.id = null; esconder(); if (!alguma(e)) fim(); } return; }
    pendurar(v); if (id !== G.id) { G.id = id; G.chave = ""; G.f = UI()._foto(id); }
    if (v.tipo !== "3d") G.sobre = !!v.peca; else sondar();
    pedir();
  }
  function largar() { if (!G) return; G.dentro = false; G.sn = null; if (!G.confere && agora() >= G.segura) esconder(); }
  /* no 3D, há peça debaixo do cursor? O ímã já responde quando agarra uma; no resto, um raio na lista guardada (≈ 1 ms no modelo
   * grande), no máximo 10 vezes por segundo e fora do quadro.
   * ⚠ O ímã também agarra a GRADE do terreno, o rastreamento e a extensão de uma aresta: ali não há peça nenhuma, e contá-los
   *   como peça deixava a ferramenta apagada no meio do vazio. */
  var SEM_PECA = { grade: 1, livre: 1, extensao: 1, paralelo: 1, rastreamento: 1, aparente: 1, eixos: 1 };   /* nomes do js/bimprecisao.js */
  function pegouPeca() { return !!(G.sn && G.sn.tipo && !SEM_PECA[G.sn.tipo]); }
  function sondar() {
    if (pegouPeca()) { G.sobre = true; return; } if (G.ts) return;
    G.ts = setTimeout(function () { G.ts = 0; if (!G.dentro || !G.v || G.v.tipo !== "3d" || !G.S._pecaSob) return; var s = true; try { s = G.S._pecaSob(G.mx, G.my); } catch (e) {} if (s !== G.sobre) { G.sobre = s; pedir(); } }, 90);
  }
  function baixar(e) {
    if (e.isPrimary === false) return; G.tocando = true; G.toque = e.pointerType === "touch"; if (e.button > 0) return;
    if (G.v && G.camada && G.camada.parentNode) medirCaixa(G.v);
    if (G.toque) mover(e); if (!G.id || !vistaDe(e.target)) return;
    G.px = e.clientX; G.py = e.clientY; G.marca = marca(); G.clicou = true;
  }
  function soltar(e) {
    G.tocando = false; if (!G.clicou) { if (G.toque) largar(); return; } G.clicou = false;
    if (Math.abs(e.clientX - G.px) + Math.abs(e.clientY - G.py) > 12 && !(G.v && G.v.tipo === "folha")) { if (G.toque) largar(); return; }   /* arrastou: girou a vista, não clicou (na prancha é o contrário: a linha e a imagem se desenham arrastando) */
    G.tc = agora(); pedir(); conferir(0, G.marca, G.id);
  }
  /* o que muda quando um clique CONCLUI: operação nova no editor, medida nova, desenho novo na prancha */
  function marca() { var S = G.S, F = global.BimFolhaUI; return [S.edit && S.edit.rev || 0, S.medir && S.medir.regs ? S.medir.regs.length : 0, F && F._nDesenhos || 0].join("|"); }
  function conferir(i, m, id) {
    G.confere = true; clearTimeout(G.tk);
    G.tk = setTimeout(function () {
      if (marca() !== m) { G.confere = false; gesto(id); G.segura = agora() + DUR; setTimeout(function () { if (!G) return; if (G.toque || !G.dentro) largar(); else revisar(); }, DUR + 20); return; }
      if (i + 1 < CONFERE.length) { conferir(i + 1, m, id); return; } G.confere = false; if (G.toque) largar(); else revisar();
    }, CONFERE[i] - (i ? CONFERE[i - 1] : 0));
  }

  /* o ponto que o ímã agarrou, quando não é o do cursor: a ponta vai para ele */
  function ima() {
    var v = G.v; if (!v) return null;
    if (v.tipo === "3d") { var s = G.sn; if (!s || !s.p || !s.tipo || s.tipo === "face" || s.tipo === "livre") return null; var q = G.v3.set(s.p.x, s.p.y, s.p.z).project(G.S.camera); return q.z > 1 ? null : perto((q.x + 1) / 2 * G.w, (1 - q.y) / 2 * G.h); }
    if (v.tipo === "2d") { var K = v.planta ? global.BimPlantaModelar : global.BimVistaModelar, c = K && K.cursorVivo ? K.cursorVivo() : null, sv = c && c.ima && c.id === v.id ? v.ref.querySelector("svg") : null, M = sv && sv.getScreenCTM ? sv.getScreenCTM() : null; if (M) return perto(c.x * M.a + c.y * M.c + M.e - G.x0, c.x * M.b + c.y * M.d + M.f - G.y0); }
    return null;
  }
  function perto(x, y) { return Math.abs(x - (G.mx - G.x0)) + Math.abs(y - (G.my - G.y0)) < 60 ? [x, y] : null; }   /* longe assim é resposta velha do ímã, ou o ponto que o eletroduto e o tubo descem para o piso de trabalho: a ferramenta fica com o cursor, que é onde a pessoa olha */

  /* ---------------------------------------------------------------
   * O QUADRO: só enquanto há o que mover
   * --------------------------------------------------------------- */
  function pedir() { if (!G.raf) G.raf = global.requestAnimationFrame(function () { G.raf = 0; var t = agora(), vivo = false; try { vivo = quadro(t); } catch (e) { if (global.console) console.error("Ferramenta na mão:", e); esconder(); } G.tq = t; var c = agora() - t; ST.n++; ST.soma += c; if (c > ST.max) ST.max = c; ST.ult.push(c); if (ST.ult.length > 600) ST.ult.shift(); if (vivo) pedir(); }); }
  function quadro(t) {
    var M = FM(), S = G.S, at = AT(G.id); if (!at || !G.f || !G.f.ok || !G.camada || !G.camada.parentNode) return false;
    var dt = Math.max(1, Math.min(64, t - (G.tq || t - 16))), sc = seco(), tam = P().tam, x = G.mx - G.x0, y = G.my - G.y0, im = ima(), anda = false; if (im) { x = im[0]; y = im[1]; }
    G.lado = M.ladoLivre(x, y, G.w, G.h, M.alcance(at, tam), G.lado, false);
    var q = M.posicao(at, G.lado, tam), ch = G.id + q.pose + tam; if (ch !== G.chave) vestir(q, at, ch);
    /* agarrou ou soltou o ímã, trocou de lado: desliza até lá */
    var reg = (im ? 1 : 0) + ch, ax = x + q.x + q.ax, ay = y + q.y + q.ay; if (!G.vis || sc) G.off = [0, 0]; else if (reg !== G.reg) G.off = [G.ax - ax, G.ay - ay]; G.reg = reg;
    var kq = Math.exp(-dt / 26); G.off[0] *= kq; G.off[1] *= kq; if (Math.abs(G.off[0]) + Math.abs(G.off[1]) < 0.4) G.off = [0, 0]; else anda = true;
    G.ax = ax + G.off[0]; G.ay = ay + G.off[1]; G.q = q; G.x = x; G.y = y; G.vis = true;
    G.mao.style.transform = "translate3d(" + Math.round(G.ax - q.ax) + "px," + Math.round(G.ay - q.ay) + "px,0)";
    var parado = t - (G.mt || 0), some = !!(S.lupa && S.lupa.on && G.v.tipo === "3d"), tr = M.TRANSP[P().transp];
    var a1 = some ? 0 : M.alfaAlvo({ clique: t - (G.tc || -1e9), sobre: G.sobre, parado: parado }, P().transp); G.alfa = M.alfaPasso(G.alfa || 0, a1, dt, sc); if (G.alfa !== a1) anda = true; G.mao.style.opacity = G.alfa.toFixed(3);
    clearTimeout(G.tm); var falta = t - (G.tc || -1e9) < M.T_CLIQUE ? M.T_CLIQUE - (t - G.tc) : G.sobre && tr && tr.sobre !== tr.mira && parado < M.T_MIRA ? M.T_MIRA - parado : 0; if (falta && !anda) G.tm = setTimeout(pedir, falta + 8);
    return anda;
  }
  function vestir(q, at, ch) {
    var s = G.foto.style; G.chave = ch; s.width = q.w + "px"; s.height = q.h + "px"; G.mao.style.width = q.w + "px"; G.mao.style.height = q.h + "px";
    s.backgroundImage = "url(" + PASTA + G.id + ".webp)"; s.backgroundSize = q.w * Object.keys(at.poses).length + "px " + q.h + "px"; s.backgroundPosition = -q.pose * q.w + "px 0";
  }

  /* ---------------------------------------------------------------
   * O GESTO DO CLIQUE QUE CONCLUI (até 180 ms, depois do clique, fora do recorte)
   * --------------------------------------------------------------- */
  function marcaFx(css, quadros, dur, ease) { var e = div("position:absolute;pointer-events:none;" + css); G.fx.appendChild(e); var a = e.animate(quadros, { duration: dur || DUR, easing: ease || "ease-out", fill: "both" }); a.onfinish = a.oncancel = function () { if (e.parentNode) e.parentNode.removeChild(e); }; return e; }
  function gesto(id) {
    var f = FM().ferramenta(id), g = f && f.gesto, q = G.q; if (!g || !q || !G.vis || G.id !== id || seco() || !G.foto.animate) return false;
    var R = FM().FURO + 2, x = G.x, y = G.y, s = q.ux >= 0 ? 1 : -1, b = G.lado.sy > 0 ? 1 : -1, dx = G.lado.sx, i, F = G.foto, o = { duration: DUR, easing: "linear" };
    G.fx.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)"; G.gestos = (G.gestos || 0) + 1; F.style.transformOrigin = q.ax + "px " + q.ay + "px";
    if (g === "giro") F.animate([{ transform: "rotate(0)" }, { transform: "rotate(" + (8 * dx * -b) + "deg)", offset: 0.45, easing: "ease-in-out" }, { transform: "rotate(0)" }], o);
    else if (g === "desliza") F.animate([{ transform: "translate(0,0)", easing: "ease-in-out" }, { transform: "translate(" + 14 * dx + "px," + 8 * b + "px)", offset: 0.5, easing: "ease-in-out" }, { transform: "translate(0,0)" }], o);
    else if (g === "golpe") {
      F.style.transformOrigin = (dx > 0 ? q.larg : 0) + "px " + q.ay + "px";
      F.animate([{ transform: "rotate(0)", easing: "ease-out" }, { transform: "rotate(" + 20 * dx * -b + "deg)", offset: 0.34, easing: "ease-in" }, { transform: "rotate(0)", offset: 0.6 }, { transform: "rotate(" + 4 * dx * -b + "deg)", offset: 0.78 }, { transform: "rotate(0)" }], o);
      /* a poeira sai para os LADOS: embaixo do ponto fica a etiqueta do ímã, e ela tapava tudo */
      for (i = 0; i < 10; i++) { var a = (i % 2 ? Math.PI : 0) + (i - 4.5) * 0.17, px = Math.cos(a) * (R + 6), py = Math.sin(a) * (R + 6), d = 7 + (i * 7) % 6; marcaFx("left:" + (px - d / 2) + "px;top:" + (py - d / 2) + "px;width:" + d + "px;height:" + d + "px;border-radius:50%;background:radial-gradient(circle,rgba(122,110,94,.95),rgba(150,138,120,.55) 60%,rgba(150,138,120,0))", [{ transform: "translate(0,0) scale(.4)", opacity: 0, offset: 0 }, { transform: "translate(0,0) scale(.6)", opacity: 0, offset: 0.5 }, { opacity: 0.9, offset: 0.58 }, { transform: "translate(" + px * 1.3 + "px," + py * 1.1 + "px) scale(1.7)", opacity: 0 }], DUR); }
    } else if (g === "bate") {
      F.animate([{ transform: "translate(0,0)", easing: "ease-out" }, { transform: "translate(" + q.ux * 11 + "px," + q.uy * 11 + "px)", offset: 0.4, easing: "ease-in" }, { transform: "translate(0,0)", offset: 0.66 }, { transform: "translate(0,0)" }], o);
      marcaFx("left:" + -(R + 5) + "px;top:" + -(R + 5) + "px;width:" + 2 * (R + 5) + "px;height:" + 2 * (R + 5) + "px;box-sizing:border-box;border:2.5px solid #b3131a;border-radius:50%", [{ transform: "scale(1)", opacity: 0, offset: 0 }, { transform: "scale(1)", opacity: 0, offset: 0.55 }, { opacity: 0.95, offset: 0.66 }, { transform: "scale(1.35)", opacity: 0 }]);
    } else if (g === "faixa") {
      var an = Math.atan2(q.uy, q.ux), L = 22 * q.k; F.animate([{ transform: "translate(0,0)", easing: "ease-in-out" }, { transform: "translate(" + q.ux * 20 + "px," + q.uy * 20 + "px)", offset: 0.55, easing: "ease-in-out" }, { transform: "translate(0,0)" }], o);
      marcaFx("left:0;top:" + -L / 2 + "px;width:66px;height:" + L + "px;transform-origin:0 50%;border-radius:2px 5px 5px 2px;background:linear-gradient(90deg,transparent " + R + "px,#2fd27a " + (R + 0.5) + "px,#2fd27a)", [{ transform: "rotate(" + an + "rad) scaleX(.3)", opacity: 0.9 }, { transform: "rotate(" + an + "rad) scaleX(1)", opacity: 0.85, offset: 0.55 }, { transform: "rotate(" + an + "rad) scaleX(1)", opacity: 0 }]);
    } else if (g === "faisca") {
      for (i = 0; i < 11; i++) { var an2 = Math.atan2(-q.uy, -q.ux) + (i / 10 - 0.5) * 3.4, c = Math.cos(an2), n = Math.sin(an2), l = 9 + (i * 5) % 8, ate = 22 + (i * 13) % 28, r0 = R + 1; marcaFx("left:0;top:-1.5px;width:" + l + "px;height:3px;border-radius:3px;transform-origin:0 50%;background:linear-gradient(90deg,#d9420b,#ff8a1a 45%,#ffe07a)", [{ transform: "translate(" + c * r0 + "px," + n * r0 + "px) rotate(" + an2 + "rad)", opacity: 1 }, { transform: "translate(" + c * (r0 + ate) + "px," + n * (r0 + ate) + "px) rotate(" + an2 + "rad) scaleX(.5)", opacity: 0 }], 110 + (i * 23) % 70); }
      marcaFx("left:" + -(R + 9) + "px;top:" + -(R + 9) + "px;width:" + 2 * (R + 9) + "px;height:" + 2 * (R + 9) + "px;border-radius:50%;background:radial-gradient(circle,transparent " + R + "px,rgba(255,226,120,.95) " + (R + 0.5) + "px,rgba(255,160,40,0) " + (R + 9) + "px)", [{ opacity: 1 }, { opacity: 0 }], 120);
    } else if (g === "linha") {
      [1, -1].forEach(function (l) { marcaFx("left:" + (l > 0 ? R : -R - 150) + "px;top:-3px;width:150px;height:6px;transform-origin:" + (l > 0 ? 0 : 100) + "% 50%;background:linear-gradient(rgba(255,45,30,0),#ff3b2a 40%,#ff3b2a 60%,rgba(255,45,30,0));-webkit-mask-image:linear-gradient(" + (l > 0 ? 90 : 270) + "deg,#000 40%,transparent);mask-image:linear-gradient(" + (l > 0 ? 90 : 270) + "deg,#000 40%,transparent)", [{ transform: "scaleX(.05)", opacity: 1 }, { transform: "scaleX(1)", opacity: 1, offset: 0.5 }, { transform: "scaleX(1)", opacity: 0 }]); });
    }
    return true;
  }

  /* ---------------------------------------------------------------
   * INSTALAR (uma vez por visualizador, pelo js/ferramaoui.js)
   * --------------------------------------------------------------- */
  function instalar(S, THREE) {
    if (!FM() || !doc) return false; if (G) { G.confere = false; G.segura = 0; fim(); }
    G = { S: S, v3: new THREE.Vector3(), id: null, segura: 0, mx: -999, my: -999, off: [0, 0], alfa: 0 }; revisar(); return true;
  }
  /* repassado pelo js/ferramaoui.js: o mesmo fio que avisa a trena */
  function aviso(q, x) {
    if (!G) return; if (q === "mira") { G.sn = x && x.p ? x : null; if (G.id && G.dentro && G.v && G.v.tipo === "3d") { sondar(); pedir(); } return; }
    if (q === "vista") { if (G.id && G.dentro && G.v && G.v.tipo === "2d") pedir(); return; }
    if (q === "comando" || q === "medir") revisar();
  }
  /* DEMOLIR não tem clique no modelo (vale para a seleção): a marreta aparece em cima da peça, bate uma vez e some. */
  function centro(ids) {
    var S = G && G.S, c = S && S.renderer.domElement, r = c && c.offsetParent ? c.getBoundingClientRect() : null, b = r && r.width > 0 && S._caixaUids && S._caixaUids((ids || []).map(function (i) { return "edit:" + i; })); if (!b) return null;
    var q = G.v3.set((b.min[0] + b.max[0]) / 2, (b.min[1] + b.max[1]) / 2, (b.min[2] + b.max[2]) / 2).project(S.camera), x = (q.x + 1) / 2 * r.width, y = (1 - q.y) / 2 * r.height;
    return q.z < 1 && x > 20 && y > 20 && x < r.width - 20 && y < r.height - 20 ? { x: r.left + x, y: r.top + y } : null;
  }
  function golpe(p) {
    if (!G || !p || FM().naMao({ sub: "apagar" }, P()) !== "marreta" || seco() || !AT("marreta")) return false;
    var f = UI()._foto("marreta"), c = G.S._cvVivo || G.S.renderer.domElement; if (!f.ok) return false;   /* nunca espera a foto: o golpe atrasado confundiria */
    G.v = { tipo: "3d", host: G.S.host, ref: c }; pendurar(G.v); medirCaixa(G.v); G.id = "marreta"; G.f = f; G.chave = ""; G.sn = null; G.sobre = false; G.vis = false; G.dentro = false; G.mx = p.x; G.my = p.y; G.alfa = 1; G.tc = agora(); G.confere = false; G.segura = agora() + DUR + 160; quadro(agora()); gesto("marreta"); fim(); return true;
  }
  function ordenado(l, q) { if (!l.length) return 0; var o = l.slice().sort(function (a, b) { return a - b; }); return +o[Math.min(o.length - 1, Math.floor(o.length * q))].toFixed(3); }

  global.FerramaoGeral = {
    instalar: instalar, aviso: aviso, revisar: revisar, centro: centro, golpe: golpe, DUR: DUR,
    comando: function () { return G ? armado() : null; },
    naMao: function () { return G ? G.id : null; },
    custo: function (zera) { var r = { n: ST.n, media: ST.n ? +(ST.soma / ST.n).toFixed(3) : 0, p50: ordenado(ST.ult, 0.5), p95: ordenado(ST.ult, 0.95), max: +ST.max.toFixed(3) }; if (zera) ST = { n: 0, soma: 0, max: 0, ult: [] }; return r; },
    _g: function () { return G; }, _gesto: function (id) { return gesto(id || (G && G.id)); }
  };
})(typeof window !== "undefined" ? window : this);
