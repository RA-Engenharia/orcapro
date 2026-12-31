/* =====================================================================
 * ferramaoui.js — FERRAMENTA NA MÃO: o desenho e o painel (30/12/2026)
 *
 * Desenha a trena de obra e a trena a laser por cima do modelo enquanto a
 * pessoa mede. Só OUVE: o js/bim.js avisa pelo `S._mao(quê, dados)` e a
 * medida das vistas 2D avisa pelo `FerramaoUI.m2`. A distância, o ímã, o
 * eixo travado, o desfazer e a lupa do toque continuam sendo os de sempre.
 *
 * POR QUE CAMADA PRÓPRIA, E NÃO PEÇA NA CENA DO 3D
 *   A cena do modelador não redesenha à toa (parada, 5 quadros/s). Uma peça
 *   3D no cursor obrigaria a redesenhar o MODELO INTEIRO a cada movimento do
 *   mouse, entraria no raio, na caixa de corte, na foto e na exportação, e
 *   não existiria nas vistas 2D (que são SVG). Aqui a ferramenta é fotografada
 *   antes (tools/gerar-ferramao.js) e a tela só gira a foto.
 *   Dois canvas: o do CORPO é pequeno e, com o cursor livre, só é movido por
 *   `transform` (nem redesenha); o da FITA é do tamanho da vista e só existe à
 *   vista enquanto há fita ou feixe. Custo medido: `FerramaoUI.custo()`.
 *
 * ⚠ NUNCA RECEBE CLIQUE: a camada inteira é pointer-events:none. Quem clica
 *   em cima da ferramenta clica no que está atrás dela.
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = global.document, PASTA = "./img/ferramao/";
  var KMM = { trena: 0.86, laser: 0.76 };      /* px por milímetro da peça, no tamanho médio */
  var PONTA = 16;                              /* a ponta (gancho, feixe) para a esta distância do ponto de mira: fora do recorte de `Ferramao.FURO` */
  var RECUO = { trena: 22, laser: 28 };        /* da ponta ao corpo, com o cursor livre */
  var ALCANCE = { trena: 98, laser: 116 };     /* da ponta ao fim do corpo: decide a troca de lado na borda */
  var LARG = 30;                               /* largura da fita, mm (a mesma do modelo fotografado) */
  var CONCHA = 2.2;                            /* a borda da lâmina curva fica 2,2 mm acima do eixo fotografado: a foto desce isso para a borda graduada cair EM CIMA da linha medida */
  var VISOR = { x: -33, y: 0, z: 15.2, w: 37.2, h: 36, ap: [0, -10.5, 1.5] };
  var ARQ = { trena: ["trena-corpo", "trena-gancho"], laser: ["laser-corpo"] };

  var U = null;            /* a instância ligada ao modelador */
  var prefs = null, img = {}, red = {};
  var ST = { n: 0, soma: 0, max: 0, ult: [], vao: [] };

  function FM() { return global.Ferramao; }
  function AT() { return global.FerramaoAtlas || {}; }
  function agora() { return global.performance && performance.now ? performance.now() : +new Date(); }
  function seco() { try { return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; } }
  /* o laser de um clique: "auto" (janela, quina ou para a frente) ou "vao" (só para a frente). Nas vistas 2D os dois são o vão livre */
  function umClique() { return P().laser !== "dois"; }
  function doLaser(u, x, y) { return P().laser === "auto" && u.S._laserAuto ? u.S._laserAuto(x, y, u.mao ? u.mao.dir : "v") : u.S._vaoLivre(x, y); }
  function geral() { return global.FerramaoGeral || null; }
  function P() { if (!prefs) { var t = null; try { t = global.localStorage.getItem(FM().CHAVE); } catch (e) {} prefs = FM().lerPrefs(t); } return prefs; }
  function grava() { try { global.localStorage.setItem(FM().CHAVE, JSON.stringify(P())); } catch (e) {} }
  function el(tag, css, attr) { var e = doc.createElement(tag); if (css) e.style.cssText = css; for (var k in attr || {}) if (attr.hasOwnProperty(k)) e.setAttribute(k, attr[k]); return e; }
  function rot(v, g) { var c = Math.cos(g), s = Math.sin(g); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; }

  /* ---------------------------------------------------------------
   * AS FOTOS — só carregam quando a ferramenta é usada pela primeira vez
   * --------------------------------------------------------------- */
  function buscar(n, fim) { var i = new Image(); img[n] = { i: i, ok: false }; i.onload = function () { img[n].ok = true; if (U) { U.chave = ""; pedir(); } if (fim) fim(); }; i.onerror = function () { delete img[n]; if (fim) fim(); }; i.src = PASTA + n + ".webp"; }
  function carregar(op) { (ARQ[op] || []).forEach(function (n) { if (!img[n]) buscar(n); }); }
  /* AS FOTOS VÊM ANTES DE PRECISAR (30/12/2026): segundos depois de o modelador abrir, no tempo ocioso, uma por vez e só as das
   * ferramentas que a pessoa deixou em "Real". Sem isto, a 1ª vez que ela mede, a ferramenta demora a aparecer. */
  function preaquecer(u) {
    var fila = []; if (!P().ligado) return; var o = op(); if (o !== "linha") fila = fila.concat(ARQ[o] || []);
    if (geral()) FM().prontas().forEach(function (f) { if (f.id !== "medir" && FM().escolha(P(), f.id) === "real") fila.push(f.id); });
    function ocioso(f) { if (global.requestIdleCallback) global.requestIdleCallback(f); else setTimeout(f, 300); }
    function carregando() { var l = u.S.loading; return !!(l && l.style && l.style.display !== "none" && l.offsetWidth); }
    (function proxima() { ocioso(function () { if (u !== U || !fila.length) return; if (carregando()) { setTimeout(proxima, 1500); return; } var n = fila.shift(); if (img[n]) { proxima(); return; } buscar(n, function () { setTimeout(proxima, 60); }); }); })();
  }
  function pronta(op) { return (ARQ[op] || []).every(function (n) { return img[n] && img[n].ok && AT()[n]; }); }
  /* a folha já no tamanho da tela (uma vez): girar a foto grande a cada quadro custaria a redução de novo e serrilharia o logo */
  function folha(n, k, dpr) {
    var a = AT()[n], f = Math.min(1, k * dpr * 1.3 / a.pxmm), c = n + "|" + f.toFixed(3); if (red[n] && red[n].c === c) return red[n];
    var cv = doc.createElement("canvas"), cw = Math.max(2, Math.round(a.cel[0] * f)), ch = Math.max(2, Math.round(a.cel[1] * f)), nc = Math.round(img[n].i.naturalWidth / a.cel[0]), nl = Math.round(img[n].i.naturalHeight / a.cel[1]);
    cv.width = cw * nc; cv.height = ch * nl; var x = cv.getContext("2d"); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
    /* um fio de luz em volta: sem ele o marinho do aparelho some no fundo escuro (no claro, não aparece). Sai da
     * própria foto, uma vez só, aqui; a coluna da sombra fica de fora. O desenho cai fora da folha e só o brilho entra. */
    x.save(); x.beginPath(); x.rect(0, 0, cw * a.giros.length, cv.height); x.clip(); x.shadowColor = "rgba(222,234,252,.62)"; x.shadowBlur = 1.5 * dpr; x.shadowOffsetX = cv.width; x.drawImage(img[n].i, 0, 0, a.cel[0] * nc, a.cel[1] * nl, -cv.width, 0, cv.width, cv.height); x.restore();
    x.drawImage(img[n].i, 0, 0, a.cel[0] * nc, a.cel[1] * nl, 0, 0, cv.width, cv.height);
    var i = 0, ord = {}; for (var l in a.linhas) if (a.linhas.hasOwnProperty(l)) ord[l] = i++;
    return (red[n] = { c: c, cv: cv, cw: cw, ch: ch, ax: a.anc[0] * f, ay: a.anc[1] * f, e: k / (a.pxmm * f), ord: ord, a: a });
  }
  /* desenha a foto com a âncora em (x, y), girada; `sombra` usa a última coluna */
  function carimba(cx, n, k, dpr, linha, fo, x, y, sombra) {
    var f = folha(n, k, dpr), l = f.ord[linha] || 0, n0 = f.a.giros.length;
    cx.save(); cx.translate(x, y); cx.rotate(fo.giro); if (n !== "laser-corpo") { var ey = f.a.linhas[linha].y; cx.translate(-ey[0] * CONCHA * k, -ey[1] * CONCHA * k); } cx.scale(f.e, f.e);
    if (sombra) cx.drawImage(f.cv, n0 * f.cw, l * f.ch, f.cw, f.ch, -f.ax, -f.ay, f.cw, f.ch);
    else {
      cx.drawImage(f.cv, fo.a * f.cw, l * f.ch, f.cw, f.ch, -f.ax, -f.ay, f.cw, f.ch);
      if (fo.p > 0.02 && fo.b !== fo.a) { cx.globalAlpha *= fo.p; cx.drawImage(f.cv, fo.b * f.cw, l * f.ch, f.cw, f.ch, -f.ax, -f.ay, f.cw, f.ch); }
    }
    cx.restore();
  }
  function raioCorpo(op, k) { var a = AT()[op === "laser" ? "laser-corpo" : "trena-corpo"], x = Math.max(a.anc[0], a.cel[0] - a.anc[0]), y = Math.max(a.anc[1], a.cel[1] - a.anc[1]); return Math.ceil(Math.sqrt(x * x + y * y) / a.pxmm * k) + 8; }

  /* ---------------------------------------------------------------
   * A CAMADA
   * --------------------------------------------------------------- */
  function montar(u) {
    if (u.raiz) return;
    u.raiz = el("div", "position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:4;overflow:hidden;contain:strict", { "data-bim": "ferramao", "aria-hidden": "true" });
    u.cv = el("canvas", "position:absolute;left:0;top:0;pointer-events:none;display:none", { "data-fm": "fita" });
    u.cp = el("canvas", "position:absolute;left:0;top:0;pointer-events:none;display:none;will-change:transform,opacity", { "data-fm": "corpo" });
    u.val = el("div", "position:absolute;left:0;top:0;pointer-events:none;display:none;white-space:nowrap;padding:3px 9px;border-radius:8px;background:#0a1730;color:#eaf0f8;border:1px solid rgba(255,210,26,.85);font:700 13px 'IBM Plex Sans',Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 8px rgba(5,11,22,.4)", { "data-fm": "valor" });
    u.raiz.appendChild(u.cv); u.raiz.appendChild(u.cp); u.raiz.appendChild(u.val);
    u.cx = u.cv.getContext("2d"); u.cpx = u.cp.getContext("2d");
  }
  function anfitriao(u) { return u.modo === "2d" ? u.m2.cont : u.S.host; }
  function telaDoModo(u) { return u.modo === "2d" ? u.m2.svg : (u.S._cvVivo || u.S.renderer.domElement); }
  function pendurar(u) {
    montar(u); var h = anfitriao(u); if (!h) return false;
    if (u.raiz.parentNode !== h) { h.appendChild(u.raiz); ouvir(u, h); }
    medirCaixa(u); return true;
  }
  function medirCaixa(u) {
    var h = anfitriao(u), t = telaDoModo(u); if (!h || !t) return;
    var hr = h.getBoundingClientRect(), r = t.getBoundingClientRect();
    u.x0 = r.left; u.y0 = r.top; var w = Math.round(r.width), a = Math.round(r.height), d = Math.min(2, global.devicePixelRatio || 1);
    u.raiz.style.left = (r.left - hr.left - (h.clientLeft || 0)) + "px"; u.raiz.style.top = (r.top - hr.top - (h.clientTop || 0)) + "px"; u.raiz.style.right = "auto"; u.raiz.style.bottom = "auto"; u.raiz.style.width = w + "px"; u.raiz.style.height = a + "px";
    if (w === u.w && a === u.h && d === u.dpr) return;
    u.w = w; u.h = a; u.dpr = d; u.chave = ""; u.cvW = 0;
  }
  /* os ouvintes moram no anfitrião, passivos e na captura: olham o cursor passar e não seguram nada */
  function ouvir(u, h) {
    calar(u); u.ouvido = h; h.addEventListener("pointermove", u.mover, { passive: true, capture: true }); h.addEventListener("pointerdown", u.baixar, { passive: true, capture: true }); h.addEventListener("pointerup", u.soltar, { passive: true, capture: true }); h.addEventListener("pointerleave", u.sair, { passive: true }); h.addEventListener("wheel", u.roda, { passive: true, capture: true });
    global.addEventListener("resize", u.caixa); if (global.ResizeObserver) { u.ro = new global.ResizeObserver(u.caixa); u.ro.observe(h); }
  }
  function calar(u) { var h = u.ouvido; if (!h) return; h.removeEventListener("pointermove", u.mover, { capture: true }); h.removeEventListener("pointerdown", u.baixar, { capture: true }); h.removeEventListener("pointerup", u.soltar, { capture: true }); h.removeEventListener("pointerleave", u.sair); h.removeEventListener("wheel", u.roda, { capture: true }); global.removeEventListener("resize", u.caixa); if (u.ro) { u.ro.disconnect(); u.ro = null; } u.ouvido = null; }

  /* ---------------------------------------------------------------
   * DO MODELO PARA A TELA. No 3D, as coordenadas de recorte da câmera; na
   * vista 2D, a matriz do próprio SVG (w = 1).
   * --------------------------------------------------------------- */
  function recorte(u, p) {
    if (u.modo === "2d") { var M = u.ctm; if (!M) return null; var x = p.x * M.a + p.y * M.c + M.e - u.x0, y = p.x * M.b + p.y * M.d + M.f - u.y0; return [2 * x / u.w - 1, 1 - 2 * y / u.h, 0, 1]; }
    var c = u.S.camera, v = u.v4.set(p.x, p.y, p.z, 1).applyMatrix4(c.matrixWorldInverse).applyMatrix4(c.projectionMatrix); return [v.x, v.y, v.z, v.w];
  }
  function naTela(u, p) { var c = recorte(u, p); if (!c || c[3] <= 1e-6) return null; return [(c[0] / c[3] + 1) / 2 * u.w, (1 - c[1] / c[3]) / 2 * u.h]; }
  function copia(u, p) { return u.modo === "2d" ? { x: p.x, y: p.y } : new u.THREE.Vector3(p.x, p.y, p.z); }
  function dist(u, a, b) { var dx = b.x - a.x, dy = b.y - a.y; if (u.modo === "2d") return Math.sqrt(dx * dx + dy * dy); var dz = b.z - a.z; if (u.S.planta && u.S.planta.on) dy = 0; return Math.sqrt(dx * dx + dy * dy + dz * dz); }
  function deCima(u) { return u.modo === "2d" || !!(u.S.planta && u.S.planta.on) || !u.S.camera.isPerspectiveCamera; }

  /* ---------------------------------------------------------------
   * LIGA / DESLIGA
   * --------------------------------------------------------------- */
  function op() { return FM().escolha(P(), "medir"); }
  function ligar(modo, m2, area) {
    var u = U; if (!u) return;
    u.modo = modo; u.m2 = m2 || null; u.area = !!area; u.txtArea = ""; barra(); var o = op(); u.op = o;
    if (o === "linha") { fim(); return; }
    carregar(o); if (!pendurar(u)) return;
    u.E.ligar(agora()); u.ima = null; u.sobre = false; u.vao = null; u.pos = null; u.lado = null; u.fo = null; u.dentro = !!u.dentro && !u.toque; u.mt = agora();
    dicaLaser(); pedir();
  }
  function desligar() {
    var u = U; if (!u) return; barra(false);
    if (!u.raiz || u.E.fase === "fora") { u.modo = null; return; }
    u.vao = null; u.E.desligar(agora(), u.comp || 0, seco() || u.op === "laser");
    if (u.E.fase === "fora") fim(); else pedir();   /* ⚠ sem fita para recolher, limpa AGORA: já "fora" não há quadro novo, e a camada e os ouvintes ficavam presos quando o mouse estava parado */
  }
  /* some da tela e solta os ouvintes: com a ferramenta desligada não fica nada rodando.
   * ⚠ quem esconde zera as marcas de visível JUNTO: sem isso o corpo só aparecia na 1ª medição, e da 2ª
   * em diante vinha a fita sozinha, sem a trena na ponta. */
  function fim() { var u = U; if (!u) return; u.E.vai("fora", agora()); calar(u); if (u.raiz && u.raiz.parentNode) u.raiz.parentNode.removeChild(u.raiz); u.cvVis = false; if (u.cv) { u.cv.style.display = "none"; u.cv.width = u.cv.height = 1; u.cvW = 0; u.cp.style.display = "none"; u.val.style.display = "none"; u.cpVis = u.valVis = false; u.chave = ""; } u.A = u.B = u.Bv = null; u.vao = null; clearTimeout(u.tm); clearTimeout(u.tv); u.tv = 0; clearTimeout(u.tf); }   /* ⚠ u.tv = 0: cancelado mas "ligado", a prévia do vão nunca mais olhava (saiu do Medir no meio da espera) */
  function dicaLaser() {
    var u = U; if (u.op !== "laser" || u.modo !== "3d" || u.area || !umClique() || !u.S._hint) return;
    var ic = typeof Icones !== "undefined" ? Icones.get("medir", 15) : "";
    if (P().laser === "auto" && !(u.S.planta && u.S.planta.on)) { u.S._hint(ic + (u.toque || u.S._ehToque && u.S._ehToque() ? " Laser: toque perto da janela ou da quina da parede e ele mede sozinho." : " Laser: chegue perto da janela ou da quina e clique uma vez. Mouse para os lados deita a trena (largura); para cima e para baixo põe em pé (altura). Esc sai.")); return; }
    u.S._hint(ic + (u.S.planta && u.S.planta.on ? (u.toque || u.S._ehToque && u.S._ehToque() ? " Laser: toque junto à linha da parede e o feixe mede o vão livre até a parede oposta." : " Laser: clique junto à linha da parede e o feixe mede o vão livre até a parede oposta. Esc sai.") : (u.S._ehToque && u.S._ehToque() ? " Laser: toque numa face e o feixe mede o vão livre até a primeira superfície em frente." : " Laser: clique numa face e o feixe mede o vão livre até a primeira superfície em frente. Esc sai.")));
  }

  /* ---------------------------------------------------------------
   * O QUE A TRENA AVISA (js/bim.js)
   * --------------------------------------------------------------- */
  function aviso(q, x) {
    var u = U, t = agora(); if (!u) return; if (geral()) geral().aviso(q, x);   /* as outras doze (js/ferramaogeral.js) ouvem o mesmo fio */
    if (q === "medir") { if (x.on) ligar("3d"); else if (u.modo === "3d") desligar(); return; }
    /* ÁREA COM O LASER: o comando é o Área de sempre (clicar os cantos, fechar no 1º); o aparelho só está na mão e repete no visor o que ele deu */
    if (q === "area") { if (x.on) { if (op() === "laser") ligar("3d", null, true); } else if (u.area) { u.area = false; desligar(); } return; }
    if (q === "areaFeita") { if (u.area) { u.txtArea = x.txt; u.tc = t; pedir(); } return; }
    if (q === "eixo") { if (u.modo) barra(); return; }
    if (u.modo !== "3d" || u.op === "linha" || u.E.fase === "fora") return;
    if (q === "mira") { mira(x); return; }
    if (q === "fita") { u.B = copia(u, x.b); u.txt = x.txt; u.bt = t; u.bx = u.mx; u.by = u.my; if (!u.Bv) u.Bv = copia(u, x.b); }
    else if (q === "ponto") { prende(x.p, t); if (u.semOposta) { var mo = u.semOposta; u.semOposta = null; if (u.S._hint && (mo === "aberto" || mo === "planta")) u.S._hint((typeof Icones !== "undefined" ? Icones.get("medir", 15) : "") + (mo === "aberto" ? " Não há superfície em frente a esta face. Clique no 2º ponto: a medida segue entre dois pontos." : " Na planta, o vão livre sai da linha da parede. Aqui a medida segue entre dois pontos: clique no 2º.")); } }
    else if (q === "medida") trava(x, t);
    else if (q === "desfez") { if (u.E.fase === "puxando") solta(t); }
    pedir();
  }
  function prende(p, t) { var u = U; u.A = copia(u, p); u.B = copia(u, p); u.Bv = copia(u, p); u.txt = ""; u.fixa = false; u.tc = t; u.vao = null; u.E.ponto(t); }
  function trava(x, t) {
    var u = U; u.tc = t; if (!x.ok) { solta(t); return; }
    var T = u.THREE, v = function (q) { return u.modo === "2d" ? { x: q.x, y: q.y } : new T.Vector3(q[0], q[1], q[2]); };
    u.A = v(x.a); u.B = v(x.b); if (!u.Bv || x.vao) u.Bv = v(x.b); u.txt = x.txt; u.fixa = true; u.vao = null; u.E.medida(t, u.mx, u.my);
  }
  function solta(t) { var u = U; if (seco() || u.op === "laser" || !(u.comp > 4)) u.E.vai("livre", t); else u.E.recolher(t, u.comp); }
  function mira(sn) {
    var u = U; u.bx = u.mx; u.by = u.my; u.sobre = !!sn; u.ima = sn && sn.p && sn.tipo && sn.tipo !== "face" && sn.tipo !== "livre" ? copia(u, sn.p) : null;
    if (u.op === "laser" && !u.area && umClique() && u.E.fase === "livre" && !u.toque) { if (sn && !sn.mapa) olharVao(); else u.vao = null; }
    pedir();
  }
  /* a prévia do vão livre: um raio a mais, FORA do quadro e com freio — nunca ocupa mais que uns 20 % do tempo, por pesado que seja o modelo */
  function olharVao() {
    var u = U; if (u.tv) return;
    u.tv = setTimeout(function () {
      u.tv = 0; if (u.E.fase !== "livre" || u.op !== "laser" || !umClique() || !u.dentro || u.modo !== "2d" && (!u.S.medir || !u.S.medir.on)) return;
      var t = agora(), v = null; try { v = u.modo === "2d" ? u.m2.vao(u.p2) : doLaser(u); } catch (e) {}   /* sem ponto = prévia, de onde a mira está */
      var c = agora() - t; ST.vao.push(c); if (ST.vao.length > 200) ST.vao.shift(); u.prox = agora() + Math.max(50, c * 4);
      u.vao = v && (v.ok || v.motivo === "aberto") ? v : null; pedir();
    }, Math.max(0, (u.prox || 0) - agora()));
  }
  /* o clique da trena chega aqui antes de virar 1º ponto: com o laser em "vão livre", mede direto. Devolve true se mediu. */
  function vaoNoClique(e, sn) {
    var u = U; if (!u) return false; u.semOposta = null;
    if (u.modo !== "3d" || op() !== "laser" || !umClique() || !sn || sn.mapa) return false;   /* ponto do mapa: a medida tem aviso próprio e segue em dois pontos */
    if (e.pointerType === "touch" && u.mao) u.mao.dir = "h";   /* o dedo não tem gesto antes do toque: vale a largura, que é o que mais se mede */
    var v = doLaser(u, e.clientX, e.clientY); if (v.ok && u.S._medirVao(v)) return true;
    u.semOposta = v.motivo; return false;
  }

  /* ---- a medida das vistas 2D (js/bimfita.js, medir2d) ---- */
  function m2(q, x) {
    var u = U; if (!u) return;
    if (q === "liga") { if (u.modo === "2d") fim(); ligar("2d", x); return; }
    if (u.modo !== "2d") return;
    if (q === "desliga") { desligar(); return; }
    if (u.op === "linha" || u.E.fase === "fora") return;
    var t = agora();
    if (q === "mira") { if (u.op === "laser" && umClique() && u.E.fase === "livre" && !u.toque && u.m2.vao) { u.p2 = x; olharVao(); } return; }
    if (!x.b) { prende(x.a, t); u.ima = x.a.snap ? copia(u, x.a) : null; }
    else if (x.fim) { u.B = copia(u, x.b); trava({ ok: true, a: x.a, b: x.b, txt: x.txt, vao: u.E.fase !== "puxando" }, t); }
    else { u.B = copia(u, x.b); u.txt = x.txt; u.ima = x.b.snap ? copia(u, x.b) : null; if (!u.Bv) u.Bv = copia(u, x.b); }
    pedir();
  }

  /* o clique na vista 2D com o laser em "vão livre": o vão a partir do ponto, ou null quando não é o caso */
  function m2vao(p) { var u = U; return u && u.modo === "2d" && op() === "laser" && umClique() && u.m2 && u.m2.vao ? u.m2.vao(p) : null; }

  /* ---------------------------------------------------------------
   * O QUADRO
   * --------------------------------------------------------------- */
  function pedir() { var u = U; if (u && !u.raf && u.E.fase !== "fora") u.raf = global.requestAnimationFrame(function () { u.raf = 0; quadro(); }); }
  function quadro() {
    var u = U; if (!u || u.E.fase === "fora") return; var t0 = agora(), vivo = false;
    try { vivo = passo(u, t0, Math.max(1, Math.min(64, t0 - (u.tq || t0 - 16)))); } catch (e) { if (global.console) console.error("Ferramenta na mão:", e); fim(); return; }
    u.tq = t0; var c = agora() - t0; ST.n++; ST.soma += c; if (c > ST.max) ST.max = c; ST.ult.push(c); if (ST.ult.length > 600) ST.ult.shift();
    if (vivo) pedir();
  }
  function passo(u, t, dt) {
    var M = FM(), E = u.E, S = u.S, sc = seco(), laser = u.op === "laser", k = KMM[u.op] * M.TAMANHOS[P().tam], esc = M.TAMANHOS[P().tam], i;
    if (!pronta(u.op) || !(u.w > 0)) return false;
    if (u.modo === "3d" && u.raiz.parentNode !== S.host) pendurar(u);
    if (u.modo === "2d") u.ctm = u.m2.svg.getScreenCTM();
    E.quadro(t, u.mx, u.my, u.comp || 0, sc || laser);
    if (E.fase === "fora") { fim(); return false; }
    var anda = E.fase === "travada" || E.fase === "recolhe", estica = E.fase === "puxando" || anda;
    if (!estica) { u.comp = 0; u.A = null; }
    /* a boca da trena desliza até o ponto novo (o ímã responde 16×/s; sem isto a fita andaria aos pulos) */
    if (estica && u.Bv && u.B) { var q = sc ? 1 : 1 - Math.exp(-dt / 26), dx = u.B.x - u.Bv.x, dy = u.B.y - u.Bv.y, dz = u.modo === "2d" ? 0 : u.B.z - u.Bv.z; if (dx * dx + dy * dy + dz * dz < 1e-8) { u.Bv.x = u.B.x; u.Bv.y = u.B.y; if (u.modo !== "2d") u.Bv.z = u.B.z; } else { u.Bv.x += dx * q; u.Bv.y += dy * q; if (u.modo !== "2d") u.Bv.z += dz * q; anda = true; } }

    /* o segmento na tela */
    var s = null, cA = null, cB = null, metros = 0, vao = null;
    if (estica && u.A) { cA = recorte(u, u.A); cB = recorte(u, u.Bv); metros = dist(u, u.A, u.Bv); }
    else if (laser && u.vao && u.dentro && E.fase === "livre") { vao = u.vao; if (vao.ok) { cA = recorte(u, vao.a); cB = recorte(u, vao.b); metros = vao.d; } }
    if (cA && cB) s = M.segmento(cA, cB, u.w, u.h);
    var comp = s ? s.comp : 0; if (estica) u.comp = comp;

    /* onde está a ponta: o cursor, ou o ímã que ele agarrou */
    var mx = u.mx, my = u.my, im = u.ima && E.fase === "livre" && !vao ? naTela(u, u.ima) : null; if (im) { mx = im[0]; my = im[1]; }
    u.lado = M.ladoLivre(mx, my, u.w, u.h, PONTA + ALCANCE[u.op] * esc, u.lado, false);
    var angL = u.lado.ang, alvo = [mx, my], ang = angL, rec = PONTA + RECUO[u.op] * esc;
    /* O RECORTE em volta do ponto de mira: livre, o ponto do cursor ou do ímã; puxando, o ponto onde a medida vai fechar;
     * recolhendo, o cursor (ele já está à procura do próximo ponto). Travada, fecha: o clique já aconteceu. */
    var furo = E.fase === "livre" ? [mx, my] : E.fase === "puxando" ? naTela(u, u.B) : E.fase === "recolhe" ? [u.mx, u.my] : null;
    if (s) {
      /* o laser ou está alinhado com o feixe ou está livre: no meio-termo o feixe sairia quebrado do aparelho. Feixe curto na tela = vindo para quem olha */
      if (laser) u.alinha = comp > (u.alinha ? 26 : 40);
      var dirAB = Math.atan2(s.b[1] - s.a[1], s.b[0] - s.a[0]), g = laser ? (u.alinha ? 1 : 0) : M.suave(12, 62, comp);
      alvo = laser ? (s.cortadoA ? alvo : s.a) : s.b; ang = angL + M.norm((laser ? dirAB + Math.PI : dirAB) - angL) * g;
      var perto = E.fase === "puxando" && !laser || vao ? PONTA : 0; rec = perto + (rec - perto) * (1 - g);   /* o corpo só encosta no ponto depois do clique */
    }
    /* troca de regime (agarrou o ímã, travou, recolheu): o corpo vai até lá em vez de saltar */
    var rq = u.rec == null || sc ? rec : rec + (u.rec - rec) * Math.exp(-dt / 38); if (Math.abs(rq - rec) < 0.3) rq = rec; else anda = true; rec = u.rec = rq;
    var reg = E.fase + (im ? "i" : "") + (s && vao ? "v" : "") + u.lado.sx + u.lado.sy;
    if (!u.pos || sc) { u.pos = alvo.slice(); u.off = [0, 0]; u.ang = ang; u.reg = reg; }
    else {
      if (reg !== u.reg) { u.off = [u.pos[0] - alvo[0], u.pos[1] - alvo[1]]; u.reg = reg; }
      var kq = Math.exp(-dt / (E.fase === "livre" && !im ? 48 : 30)); u.off[0] *= kq; u.off[1] *= kq;
      if (Math.abs(u.off[0]) + Math.abs(u.off[1]) < 0.4) u.off = [0, 0]; else anda = true;
      u.pos = [alvo[0] + u.off[0], alvo[1] + u.off[1]]; u.ang = M.giraPara(u.ang, ang, dt, 42); if (Math.abs(M.norm(u.ang - ang)) > 0.004) anda = true;
    }
    var tr = E.tranco(t), dirC = [Math.cos(u.ang), Math.sin(u.ang)], boca = [u.pos[0] + dirC[0] * (rec + tr), u.pos[1] + dirC[1] * (rec + tr)];

    /* transparência */
    var parado = t - (u.mt || 0), longe = estica && Math.abs(boca[0] - u.mx) + Math.abs(boca[1] - u.my) > 120, some = E.fase === "livre" && (!u.dentro || (u.toque && !u.tocando)) || !!(S.lupa && S.lupa.on && u.modo === "3d");
    var a1 = some ? 0 : longe ? 0.92 : M.alfaAlvo({ clique: t - (u.tc || -1e9), sobre: u.sobre, parado: parado }, P().transp);
    u.alfa = M.alfaPasso(u.alfa == null ? 0 : u.alfa, a1, dt, sc); if (u.alfa !== a1) anda = true;
    if (!some && u.sobre && parado < M.T_MIRA) { clearTimeout(u.tm); u.tm = setTimeout(pedir, M.T_MIRA - parado + 8); }

    u.furo = furo; corpo(u, k, boca, u.ang + Math.PI, rec, laser, !!s);
    if (s) { fita(u, k, s, cA, cB, metros, boca, laser, t, vao); } else esconderFita(u);
    etiqueta(u, s, t, laser, vao, comp);
    /* o ponto novo ficou para trás do cursor (o ímã só responde a cada 60 ms e o último movimento pode cair no intervalo): pede uma mira a mais */
    if ((E.fase === "puxando" || E.fase === "livre") && u.modo === "3d" && u.dentro && !u.toque && S._mirarAgora && !u.tf && (Math.abs(u.mx - u.bx) + Math.abs(u.my - u.by) > 1)) u.tf = setTimeout(function () { u.tf = 0; if ((u.E.fase === "puxando" || u.E.fase === "livre") && agora() - u.mt >= 55) { u.bx = u.mx; u.by = u.my; S._mirarAgora(u.mx + u.x0, u.my + u.y0); } else pedir(); }, 70);
    return anda;
  }

  /* o CORPO: canvas pequeno. Com o cursor livre a foto não muda e só o `transform` anda. */
  function corpo(u, k, boca, ang, rec, laser, estica) {
    var M = FM(), n = laser ? "laser-corpo" : "trena-corpo", at = AT()[n], R = u.R || 0, d = u.dpr, fo = M.fotoDe(ang, at.giros, !laser, u.fo ? u.fo.lado : 0), vista = deCima(u) ? "cima" : "3d", linha = vista + (fo.lado > 0 ? "+" : "-");
    u.fo = fo; u.linha = linha;
    if (u.alfa <= 0.004) { if (u.cpVis) { u.cp.style.display = "none"; u.cpVis = false; } return; }
    if (u.Rk !== n + k + d) { u.Rk = n + k + d; R = u.R = raioCorpo(u.op, k); u.cp.width = u.cp.height = R * 2 * d; u.cp.style.width = u.cp.style.height = R * 2 + "px"; u.chave = ""; }
    var bx = Math.round(boca[0]), by = Math.round(boca[1]), fx = estica ? boca[0] - bx : 0, fy = estica ? boca[1] - by : 0;
    /* com o corpo parado no lugar dele o recorte já está livre pela geometria; só fura quando o corpo desliza ou a fita está para fora */
    var fr = u.furo && (estica || u.off[0] || u.off[1]) ? [u.furo[0] - bx, u.furo[1] - by] : null; if (fr && Math.max(Math.abs(fr[0]), Math.abs(fr[1])) > R + M.FURO) fr = null;
    var txt = laser ? visorDe(u) : "", ch = [linha, fo.a, fo.b, fo.p.toFixed(2), fo.giro.toFixed(3), rec.toFixed(1), fx.toFixed(2), fy.toFixed(2), txt, k, estica ? 1 : 0, fr ? fr[0].toFixed(1) + "," + fr[1].toFixed(1) : "", u.ima ? 1 : 0].join("|");
    if (ch !== u.chave) {
      u.chave = ch; u.redesenhos = (u.redesenhos || 0) + 1; var c = u.cpx; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, R * 2, R * 2); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = "medium";
      var x = R + fx, y = R + fy, ca = Math.cos(ang), sa = Math.sin(ang), pt = rec - PONTA;
      c.globalAlpha = 0.42; carimba(c, n, k, d, linha, fo, x + 3, y + 6, true); c.globalAlpha = 1;
      if (!laser && !estica && pt > 1) lamina(c, x, y, x + ca * pt, y + sa * pt, u, k, fo.giro, 0.9);
      carimba(c, n, k, d, linha, fo, x, y, false);
      if (laser) visorDesenha(c, x, y, k, at.linhas[linha], fo.giro, txt);
      if (!laser && !estica) carimba(c, "trena-gancho", k, d, linha, fo, x + ca * pt, y + sa * pt, false);
      if (laser && !estica) feixe(c, x, y, x + ca * pt, y + sa * pt, 1, 0);
      if (fr) furar(c, R + fr[0], R + fr[1]);
      if (laser && !estica && !u.ima) pontinho(c, x + ca * rec, y + sa * rec);
    }
    u.cp.style.transform = "translate3d(" + (bx - R) + "px," + (by - R) + "px,0)"; u.cp.style.opacity = u.alfa.toFixed(3);
    if (!u.cpVis) { u.cp.style.display = "block"; u.cpVis = true; }
  }
  function visorDe(u) { var v = u.area ? (u.txtArea ? FM().visor(u.txtArea) : null) : u.E.fase === "livre" ? (u.vao && u.vao.ok ? FM().visor(u.vao.texto) : null) : FM().visor(u.txt); return v ? v.n + " " + v.un : "\u2013 \u2013"; }
  /* o número no vidro do aparelho, na perspectiva da foto e sempre em pé (quatro posições) */
  function visorDesenha(c, x, y, k, L, g, txt) {
    var ux = rot(L.u, g), vy = rot(L.y, g), vz = rot(L.z, g), px = VISOR.x - VISOR.ap[0], py = VISOR.y - VISOR.ap[1], pz = VISOR.z - VISOR.ap[2];
    var ox = x + (ux[0] * px + vy[0] * py + vz[0] * pz) * k, oy = y + (ux[1] * px + vy[1] * py + vz[1] * pz) * k;
    /* no aparelho: direita = −y, para baixo = −x */
    var dr = [-vy[0], -vy[1]], bx = [-ux[0], -ux[1]], op4 = [[dr, bx], [bx, [-dr[0], -dr[1]]], [[-dr[0], -dr[1]], [-bx[0], -bx[1]]], [[-bx[0], -bx[1]], dr]], m = op4[0], i; for (i = 1; i < 4; i++) if (op4[i][0][0] > m[0][0]) m = op4[i];
    var p = txt.split(" "), num = p[0] === "\u2013" ? "\u2013 \u2013" : p[0], un = p[0] === "\u2013" ? "" : p[1];
    c.save(); c.transform(m[0][0] * k, m[0][1] * k, m[1][0] * k, m[1][1] * k, ox, oy);   /* daqui em diante, milímetros do aparelho */
    /* a tela ACESA: sem este fundo, com a luz de frente o vidro da foto fica branco e o número some no reflexo */
    c.fillStyle = "rgba(9,22,46,.93)"; c.fillRect(-17.2, -16.6, 34.4, 33.2);
    c.fillStyle = "#2fd27a"; c.fillRect(-15.6, -14.6, 31.2, 2.6);
    c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; var fs = Math.min(19, 62 / Math.max(3, num.length)); c.font = "700 " + fs.toFixed(1) + "px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; c.fillText(num, 0, 0.6);
    c.fillStyle = "#a3b4cc"; c.font = "600 9px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; if (un) c.fillText(un, 0, 12.6);
    c.restore();
  }
  function largura(u, k, g) { var L = AT()["trena-corpo"].linhas[u.linha], z = rot(L.z, g), f = -u.fo.lado * LARG * k; return [z[0] * f, z[1] * f]; }
  /* o aço da fita: o tom de lado a lado foi lido na foto da lâmina, então a parte desenhada emenda com a fotografada */
  function lamina(c, x0, y0, x1, y1, u, k, g, sombra) {
    var w = largura(u, k, g), dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l, h = w[0] * nx + w[1] * ny, tom = AT()["trena-gancho"].linhas[u.linha].tom, gr = c.createLinearGradient(x0, y0, x0 + nx * h, y0 + ny * h), i;
    function traca(ox, oy) { c.beginPath(); c.moveTo(x0 + ox, y0 + oy); c.lineTo(x1 + ox, y1 + oy); c.lineTo(x1 + ox + w[0], y1 + oy + w[1]); c.lineTo(x0 + ox + w[0], y0 + oy + w[1]); c.closePath(); }
    if (sombra) { c.fillStyle = "rgba(5,11,22,.1)"; traca(2, 5); c.fill(); traca(1.5, 3.5); c.fill(); traca(1, 2); c.fill(); }
    for (i = 0; i < tom.length; i++) gr.addColorStop(0.03 + 0.94 * i / (tom.length - 1), tom[i]);
    c.fillStyle = gr; traca(0, 0); c.fill();
    c.lineWidth = 0.8; c.strokeStyle = "rgba(40,30,0,.5)"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.moveTo(x0 + w[0], y0 + w[1]); c.lineTo(x1 + w[0], y1 + w[1]); c.stroke();
    return w;
  }
  function esconderFita(u) { if (u.cvVis) { u.cvVis = false; u.cv.style.display = "none"; } }
  /* a FITA (ou o FEIXE): canvas do tamanho da vista, à vista só enquanto há o que mostrar */
  function fita(u, k, s, cA, cB, metros, boca, laser, t, vao) {
    var c = u.cx, d = u.dpr, M = FM(), E = u.E;
    if (u.cvW !== u.w + "x" + u.h + "x" + d) { u.cvW = u.w + "x" + u.h + "x" + d; u.cv.width = u.w * d; u.cv.height = u.h * d; u.cv.style.width = u.w + "px"; u.cv.style.height = u.h + "px"; u.caixaSuja = null; }
    c.setTransform(d, 0, 0, d, 0, 0); var z = u.caixaSuja; if (z) c.clearRect(z[0], z[1], z[2] - z[0], z[3] - z[1]);
    if (!u.cvVis) { u.cvVis = true; u.cv.style.display = "block"; }
    var a = s.a, b = s.b, F = 60; u.caixaSuja = [Math.max(0, Math.min(a[0], b[0], boca[0]) - F), Math.max(0, Math.min(a[1], b[1], boca[1]) - F), Math.min(u.w, Math.max(a[0], b[0], boca[0]) + F), Math.min(u.h, Math.max(a[1], b[1], boca[1]) + F)];
    if (laser) {
      u.cv.style.opacity = "1"; var forca = t - (u.tc || -1e9) < M.T_CLIQUE ? 1.7 : 1, px2 = E.fase === "puxando"; feixe(c, boca[0], boca[1], a[0], a[1], forca, 0);
      feixe(c, a[0], a[1], b[0], b[1], forca, s.cortadoB || px2 ? 0 : 1); if (u.furo) furar(c, u.furo[0], u.furo[1]);
      if (px2 && !s.cortadoB && !u.ima) pontinho(c, b[0], b[1]);
      return;
    }
    u.cv.style.opacity = M.alfaFita(u.alfa).toFixed(3);
    /* recolhendo: o gancho corre de A para B, e a graduação corre com ele (o zero está no gancho) */
    var f = 1 - E.fora(t); if (f > 0) { cA = [0, 1, 2, 3].map(function (i) { return cA[i] + (cB[i] - cA[i]) * f; }); metros *= 1 - f; s = M.segmento(cA, cB, u.w, u.h); if (!s) return; a = s.a; b = s.b; }
    if (metros < 1e-6 || s.comp < 0.5) { a = b = s.b; }
    var ang = s.comp > 3 ? Math.atan2(a[1] - b[1], a[0] - b[0]) : u.ang + Math.PI, g = u.fo.lado > 0 ? M.norm(ang) : M.norm(ang - Math.PI), w;
    w = lamina(c, a[0], a[1], b[0], b[1], u, k, g, 1);
    if (Math.abs(boca[0] - b[0]) + Math.abs(boca[1] - b[1]) > 0.6) lamina(c, b[0], b[1], boca[0], boca[1], u, k, g, 0);   /* pertinho do gancho a caixa ainda não encostou no ponto: a fita emenda até a boca */
    if (s.comp > 5) riscos(c, u, s, metros, w, g);
    carimba(c, "trena-gancho", k, d, u.linha, { giro: g, a: u.fo.a, b: u.fo.b, p: u.fo.p }, a[0], a[1], false);
    if (u.furo) furar(c, u.furo[0], u.furo[1]);
  }
  /* apaga da camada tudo o que estiver em volta do ponto de mira */
  function furar(c, x, y) { c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; c.beginPath(); c.arc(x, y, FM().FURO, 0, 6.2832); c.fill(); c.restore(); }
  /* o ponto do laser enquanto mira: 2 px, dentro do recorte (com ímã nem ele, para não cobrir o símbolo) */
  function pontinho(c, x, y) { c.fillStyle = "#ff3b2a"; c.beginPath(); c.arc(x, y, 2, 0, 6.2832); c.fill(); }
  var ALT = [0.2, 0.3, 0.42, 0.56];   /* altura do risco na largura da fita: milímetro, meio, centímetro, decímetro */
  function riscos(c, u, s, metros, w, g) {
    var M = FM(), larg = Math.sqrt(w[0] * w[0] + w[1] * w[1]), ex = [Math.cos(g), Math.sin(g)], alt = Math.abs(w[0] * -ex[1] + w[1] * ex[0]);
    var gr = u.grad = M.graduacao(s, metros, { minRisco: 4.2, minRotulo: 25, minMetro: metros >= 100 ? 56 : metros >= 10 ? 45 : 35, caixa: [-20, -20, u.w + 20, u.h + 20] }), i, n, r;
    c.lineCap = "butt";
    for (n = 0; n < 4; n++) { c.beginPath(); for (i = 0; i < gr.riscos.length; i++) { r = gr.riscos[i]; if (r.n !== n || r.t === 0) continue; c.moveTo(r.x, r.y); c.lineTo(r.x + w[0] * ALT[n], r.y + w[1] * ALT[n]); } c.lineWidth = n ? 1 : 0.75; c.strokeStyle = n ? "rgba(18,20,24,.92)" : "rgba(18,20,24,.72)"; c.stroke(); }
    /* o metro inteiro atravessa a fita, em vermelho */
    c.beginPath(); for (i = 0; i < gr.rotulos.length; i++) { r = gr.rotulos[i]; if (r.metro) { c.moveTo(r.x, r.y); c.lineTo(r.x + w[0], r.y + w[1]); } } c.lineWidth = 1.5; c.strokeStyle = "#c8171e"; c.stroke();
    var fs = Math.max(7.5, Math.min(12.5, alt * 0.6)), kx = -w[0] / larg, ky = -w[1] / larg, d = u.dpr, meio = 0.735; c.textAlign = "center"; c.textBaseline = "middle";
    for (i = 0; i < gr.rotulos.length; i++) {
      r = gr.rotulos[i]; if (r.t < 1e-9) continue; var X = r.x + w[0] * (r.metro ? 0.5 : meio), Y = r.y + w[1] * (r.metro ? 0.5 : meio);
      c.save(); c.transform(ex[0], ex[1], kx, ky, X, Y);
      if (r.metro) { c.font = "800 " + (fs + 0.5).toFixed(1) + "px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; var tw = c.measureText(r.txt).width / 2 + 3.5, th = fs * 0.62 + 1.2; c.fillStyle = "#c8171e"; c.beginPath(); if (c.roundRect) c.roundRect(-tw, -th, tw * 2, th * 2, 2.5); else c.rect(-tw, -th, tw * 2, th * 2); c.fill(); c.fillStyle = "#fff"; }
      else { c.font = (r.dez ? "800 " : "600 ") + (r.dez ? fs : fs - 1).toFixed(1) + "px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; c.fillStyle = r.dez ? "#b3131a" : "#15171b"; }
      c.fillText(r.txt, 0, 0.5); c.restore();
    }
  }
  /* o feixe e o ponto vermelho (sem `lighter`: em fundo claro ele sumiria) */
  function feixe(c, x0, y0, x1, y1, forca, ponto) {
    c.save(); c.lineCap = "round"; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
    c.lineWidth = 6 * forca; c.strokeStyle = "rgba(255,45,30,.14)"; c.stroke(); c.lineWidth = 2.8 * forca; c.strokeStyle = "rgba(255,45,30,.34)"; c.stroke(); c.lineWidth = 1.2; c.strokeStyle = "#ff3b2a"; c.stroke();
    if (ponto) { var R = 9 * Math.sqrt(forca), g = c.createRadialGradient(x1, y1, 0.5, x1, y1, R); g.addColorStop(0, "rgba(255,240,235,1)"); g.addColorStop(0.2, "rgba(255,70,50,.95)"); g.addColorStop(0.45, "rgba(255,45,30,.4)"); g.addColorStop(1, "rgba(255,45,30,0)"); c.fillStyle = g; c.beginPath(); c.arc(x1, y1, R, 0, 6.2832); c.fill(); }
    c.restore();
  }
  /* o número por cima de tudo: enquanto puxa, quem mostra é a trena de sempre (embaixo do cursor); aqui, o vão antes do clique e o valor travado */
  function etiqueta(u, s, t, laser, vao, comp) {
    var txt = "", fase = u.E.fase, presa = !!s && (fase === "travada" || (fase === "recolhe" && u.fixa && u.E.fora(t) > 0.45)); if (presa) txt = u.txt;   /* fica até a fita descobrir a etiqueta da medida, que está embaixo dela */
    else if (vao && u.alfa > 0.02) txt = vao.ok ? vao.texto : "sem superfície em frente"; else if (s && fase === "puxando" && u.modo === "2d" && comp > 12) txt = u.txt;
    if (!txt) { if (u.valVis) { u.valVis = false; u.val.style.display = "none"; } return; }
    if (u.valTxt !== txt) { u.valTxt = txt; u.val.textContent = txt; u.valW = 0; }
    if (!u.valVis) { u.valVis = true; u.val.style.display = "block"; u.valW = 0; }
    if (!u.valW) { u.valW = u.val.offsetWidth; u.valH = u.val.offsetHeight; }
    var x = s ? (s.a[0] + s.b[0]) / 2 : u.mx, y = s ? (s.a[1] + s.b[1]) / 2 : u.my; if (presa && u.modo === "3d") { var m = naTela(u, u.v3.copy(u.A).add(u.B).multiplyScalar(0.5)); if (m) { x = m[0]; y = m[1]; } }
    if (u.modo === "2d" && s) y -= 9;   /* a vista 2D escreve o próprio número 6 px acima do meio: centrada na linha, a etiqueta deixava metade dele de fora */
    if (vao && s) { var mv = FM().meioVisivel(s.a, s.b, u.w, u.h, 8); if (mv) { x = mv[0]; y = mv[1]; comp = Math.min(comp, 2 * Math.max(Math.abs(mv[0] - s.a[0]), Math.abs(mv[1] - s.a[1]))); } }
    if (vao && comp < u.valW + 40) { x = u.mx; y = u.my + 58; if (u.barR && y + u.valH / 2 > u.barR.top - u.y0 - 4) y = u.my - 34; }   /* feixe vindo para quem olha: o número vai para baixo do cursor, depois do nome do ímã */
    x = Math.max(u.valW / 2 + 4, Math.min(u.w - u.valW / 2 - 4, x)); y = Math.max(u.valH / 2 + 4, Math.min(u.h - u.valH / 2 - 4, y));
    u.val.style.transform = "translate3d(" + Math.round(x - u.valW / 2) + "px," + Math.round(y - u.valH / 2) + "px,0)";
  }

  /* ---------------------------------------------------------------
   * A BARRINHA DE ESCOLHA (enquanto mede) e o PAINEL
   * --------------------------------------------------------------- */
  /* ⚠ o !important do svg: a vista 2D manda em TODO svg dentro dela (o desenho ocupa a folha) e os
   * ícones da barrinha cresciam junto. */
  function estilos() {
    if (!doc || doc.getElementById("fm-css")) return; var s = el("style", "", { id: "fm-css" });
    s.textContent =
      ".fm-barra{position:absolute;left:50%;transform:translateX(-50%);z-index:21;display:flex;align-items:center;justify-content:center;gap:2px;padding:3px;border-radius:12px;background:rgba(10,23,48,.92);border:1px solid rgba(255,255,255,.12);box-shadow:0 2px 10px rgba(5,11,22,.35);font:600 12px 'IBM Plex Sans',Inter,system-ui,sans-serif;max-width:calc(100% - 16px);box-sizing:border-box;white-space:nowrap}" +
      ".fm-barra button{border:0;border-radius:9px;padding:0 10px;height:30px;cursor:pointer;color:#c6d3e6;background:transparent;font:inherit;display:inline-flex;align-items:center;gap:6px;touch-action:manipulation}" +
      ".fm-barra button:hover{background:rgba(255,255,255,.1);color:#fff}.fm-barra button[aria-pressed=true]{background:#2fd27a;color:#06250f}.fm-barra button:focus-visible{outline:2px solid #ffd21a;outline-offset:1px}" +
      ".fm-barra i{width:1px;height:18px;background:rgba(255,255,255,.18);margin:0 4px}.fm-barra img{height:22px;width:auto;display:block}.fm-barra svg{width:18px!important;height:18px!important;flex:none}.fm-barra .fm-eng{padding:0 8px}" +
      "@media (max-width:560px){.fm-barra{flex-wrap:wrap}.fm-barra button{padding:0 8px;height:36px}.fm-barra .fm-rot{display:none}.fm-barra button[aria-pressed=true] .fm-rot{display:inline}}" +
      /* ⚠ cor do painel vem por HERANÇA da janela: as --rv-* seguem o tema do modelador e a janela segue o
       * do aplicativo; no escuro o texto saía azul-marinho sobre azul-marinho. */
      ".fm-pn{padding:14px 16px 16px;font:400 13px/1.45 'IBM Plex Sans',Inter,system-ui,sans-serif;color:inherit}" +
      ".fm-pn h4{margin:18px 0 8px;font:600 13px/1.3 inherit;font-size:13px;font-weight:600}.fm-pn p{margin:4px 0 0;opacity:.8;font-size:12px}" +
      ".fm-lin{display:flex;align-items:center;gap:12px;justify-content:space-between}.fm-lin b{font-weight:600}" +
      ".fm-ch{position:relative;flex:none;width:44px;height:24px;border:0;border-radius:12px;background:#7889a3;cursor:pointer;padding:0}.fm-ch:after{content:'';position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(5,11,22,.4);transition:transform .12s}.fm-ch[aria-checked=true]{background:#009c46}.fm-ch[aria-checked=true]:after{transform:translateX(20px)}" +
      ".fm-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px}" +
      ".fm-op{border:1.5px solid #7889a3;border-radius:10px;background:rgba(120,137,163,.09);color:inherit;padding:8px 6px 9px;cursor:pointer;font:600 12.5px inherit;font-family:inherit;font-size:12.5px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:6px}" +
      ".fm-op:hover{background:rgba(47,210,122,.12)}.fm-op[aria-checked=true]{border-color:#009c46;box-shadow:0 0 0 1px #009c46}.fm-op img,.fm-op svg{height:74px;width:100%;object-fit:contain;display:block}.fm-op small{font-weight:400;font-size:11px;opacity:.8}" +
      ".fm-seg{display:inline-flex;border:1px solid #7889a3;border-radius:9px;overflow:hidden}.fm-seg button{border:0;background:rgba(120,137,163,.09);color:inherit;font:500 12.5px inherit;font-family:inherit;font-size:12.5px;padding:7px 12px;cursor:pointer}.fm-seg button+button{border-left:1px solid #7889a3}.fm-seg button[aria-checked=true]{background:#00823b;color:#fff;font-weight:600}" +
      ".fm-ferr{display:flex;align-items:center;gap:12px;padding:7px 0;border-top:1px solid rgba(120,137,163,.35)}.fm-mini{flex:none;width:52px;height:50px;display:flex;align-items:center;justify-content:center}.fm-mini i{display:block}.fm-nome{flex:1;min-width:0}.fm-nome b{display:block;font-weight:600}.fm-nome small{display:block;font-size:11.5px;line-height:1.35;opacity:.8}.fm-ferr .fm-seg{flex:none}.fm-ferr .fm-seg button{padding:7px 10px;font-size:12px}@media (max-width:420px){.fm-ferr{flex-wrap:wrap}.fm-ferr .fm-seg{margin-left:64px}}" +
      ".fm-op:focus-visible,.fm-seg button:focus-visible,.fm-ch:focus-visible,.fm-volta:focus-visible{outline:2px solid #2f7de1;outline-offset:2px}" +
      ".fm-campo{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:9px 0;border-top:1px solid rgba(120,137,163,.35)}.fm-volta{border:1px solid #7889a3;border-radius:9px;background:transparent;color:inherit;font:500 12.5px inherit;font-family:inherit;font-size:12.5px;padding:7px 12px;cursor:pointer}.fm-off{opacity:.45;pointer-events:none}";
    (doc.head || doc.documentElement).appendChild(s);
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function linhaSvg() { return '<svg viewBox="0 0 120 74" aria-hidden="true"><path d="M22 54 98 20" stroke="#22c55e" stroke-width="2.4" fill="none"/><g fill="none" stroke="#22c55e" stroke-width="2"><circle cx="22" cy="54" r="4.5"/><circle cx="98" cy="20" r="4.5"/></g></svg>'; }
  /* OS QUATRO MODOS DO LASER. Só "vão" e "dois pontos" são daqui; Altura é a trena com o eixo Vertical travado e Área é o
   * comando Área: os dois já existem no modelador e são eles que calculam. (Volume o modelador só tem no Ambiente.) */
  function modoLaser(u) { return u.area ? "area" : umClique() ? (u.modo === "2d" || P().laser === "vao" ? "vao" : "auto") : u.modo !== "2d" && u.S.medir && u.S.medir.eixo === "v" && !(u.S.planta && u.S.planta.on) ? "altura" : "dois"; }
  function porModo(v) {
    var u = U, S = u && u.S; if (!S) return false;
    if (v === "area") { if (!u.area && S._setArea) S._setArea(true); return true; }
    if (S.medir && v !== "vao" && v !== "auto") { if (v === "altura") S.medir.eixo = "v"; else if (S.medir.eixo === "v") S.medir.eixo = "livre"; }
    P().laser = v === "auto" || v === "vao" && u.modo === "2d" ? "auto" : v === "vao" ? "vao" : "dois"; if (u.area) { grava(); S._setMedir(true); } else { if (S._pintarEixo) S._pintarEixo(); mudar("laser", P().laser); }
    return true;
  }
  function barra(on) {
    var u = U; if (!u) return;
    var vis = on !== false && !!u.modo && P().ligado, h = vis ? anfitriao(u) : null;
    if (u.S.eixoBar) u.S.eixoBar.style.minWidth = "";
    if (!vis || !h) { if (u.bar && u.bar.parentNode) u.bar.parentNode.removeChild(u.bar); return; }
    estilos(); var o = op(), d2 = u.modo === "2d", b = u.bar || (u.bar = el("div", "", { "class": "fm-barra", "data-bim": "ferramao-barra", role: "group", "aria-label": "Ferramenta de medir" }));
    b.innerHTML = FM().ferramenta("medir").opcoes.map(function (q) { return '<button type="button" data-fm-op="' + q.id + '" aria-pressed="' + (o === q.id) + '" title="' + esc(q.rot) + '">' + (q.id === "linha" ? '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 14 15 4" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="3" cy="14" r="2" fill="currentColor"/><circle cx="15" cy="4" r="2" fill="currentColor"/></svg>' : '<img alt="" src="' + PASTA + q.id + '-foto.webp">') + '<span class="fm-rot">' + { trena: "Trena", laser: "Laser", linha: "Linha" }[q.id] + "</span></button>"; }).join("") +
      (o === "laser" ? "<i></i>" + [d2 ? ["vao", "Vão livre", "Um clique numa face: mede até a primeira superfície em frente"] : ["auto", "Automático", "Um clique: perto da janela mede o vão; perto da quina corre a parede; no resto, o vão do ambiente"], ["dois", "Dois pontos", "Do 1º ao 2º ponto clicado"], ["altura", "Altura", "Dois pontos, só a diferença na vertical (o eixo Vertical da barra de baixo)"], ["area", "Área", "Clique os cantos e feche no 1º ponto (o comando Área)"]].map(function (q) { return d2 && q[0] !== "vao" && q[0] !== "dois" || q[0] === "altura" && u.S.planta && u.S.planta.on ? "" : '<button type="button" data-fm-laser="' + q[0] + '" aria-pressed="' + (modoLaser(u) === q[0]) + '" title="' + q[2] + '">' + q[1] + "</button>"; }).join("") : "") +
      '<i></i><button type="button" class="fm-eng" data-fm-painel="1" title="Ferramentas na mão: escolher e ajustar" aria-label="Ferramentas na mão: escolher e ajustar">' + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "\u2026") + "</button>";
    if (!u.barOuve) { u.barOuve = true; b.addEventListener("click", function (e) { var q = e.target.closest ? e.target.closest("button") : null; if (!q) return; e.stopPropagation(); if (q.hasAttribute("data-fm-op")) escolher("medir", q.getAttribute("data-fm-op")); else if (q.hasAttribute("data-fm-laser")) porModo(q.getAttribute("data-fm-laser")); else abrir(); }); ["pointerdown", "pointermove", "pointerup", "dblclick"].forEach(function (n) { b.addEventListener(n, function (e) { e.stopPropagation(); }); }); }
    if (b.parentNode !== h) h.appendChild(b);
    /* fica em cima da barra do eixo travado (só existe fora da planta) */
    var ex = !d2 && u.S.eixoBar && u.S.eixoBar.style.display !== "none" ? u.S.eixoBar : null; b.style.minWidth = "";
    if (ex) { var lg = Math.min(Math.max(ex.offsetWidth, b.offsetWidth), Math.max(0, h.clientWidth - 16)); ex.style.minWidth = b.style.minWidth = lg + "px"; }   /* empilhadas, as duas têm a mesma largura */
    b.style.bottom = (ex ? (parseFloat(ex.style.bottom) || 14) + ex.offsetHeight + 8 : !d2 && u.S.eixoBar ? parseFloat(u.S.eixoBar.style.bottom) || 14 : 14) + "px"; u.barR = b.getBoundingClientRect();
  }

  /* troca de escolha: vale na hora, inclusive no meio de uma medida (o 1º ponto continua marcado) */
  function aplicar() {
    grava(); var u = U; pintarPainel(); if (!u) return; if (geral()) geral().revisar(); barra(); clearTimeout(u.tp); u.tp = setTimeout(function () { if (u === U) preaquecer(u); }, 1200);
    if (!u.modo) return;
    var o = op(), A = u.E.fase === "puxando" ? u.A : null, B = u.B, m = u.modo, mm = u.m2; if (o === u.op && o !== "linha" && u.E.fase !== "fora") { u.chave = ""; u.vao = null; dicaLaser(); pedir(); return; }
    if (o === "linha") { u.op = o; if (u.area) { u.area = false; u.modo = null; barra(); } fim(); return; }
    if (u.op === "linha" || u.E.fase === "fora") A = pontoVivo(u);
    if (u.area) { u.S._setMedir(true); return; }   /* trocou de ferramenta no meio do Área: volta ao Medir, que é o que a trena faz */
    ligar(m, mm); if (A) { prende(A, agora() - 1000); if (B) { u.B = copia(u, B); u.Bv = copia(u, B); } } if (m === "3d" && u.dentro && u.S._mirarAgora) u.S._mirarAgora(u.mx + u.x0, u.my + u.y0); pedir();
  }
  function pontoVivo(u) { if (u.modo === "2d") return u.m2 && u.m2.a && !u.m2.b ? u.m2.a : null; var md = u.S.medir; return md && md.pts && md.pts.length === 1 ? md.pts[0].p : null; }
  function escolher(id, o) { var f = FM().ferramenta(id); if (!f || !f.opcoes.some(function (q) { return q.id === o; })) return false; P().itens[id] = o; if (o !== "linha") P().ligado = true; aplicar(); return true; }
  function mudar(c, v) { var p = P(); p[c] = v; prefs = FM().lerPrefs(p); aplicar(); }
  function padrao() { prefs = FM().padrao(); aplicar(); }

  /* a miniatura é a própria foto que vai para o cursor (1ª pose da folha): nada a mais para baixar nem para desatualizar */
  function miniatura(id) { var a = (AT().obra || {})[id]; if (!a) return '<span class="fm-mini"></span>'; var n = 0, k = Math.min(46 / a.cel[0], 46 / a.cel[1]); for (var q in a.poses) if (a.poses.hasOwnProperty(q)) n++; return '<span class="fm-mini"><i style="width:' + (a.cel[0] * k).toFixed(1) + "px;height:" + (a.cel[1] * k).toFixed(1) + "px;background:url(" + PASTA + id + ".webp) 0 0/" + (a.cel[0] * k * n).toFixed(1) + "px " + (a.cel[1] * k).toFixed(1) + 'px no-repeat"></i></span>'; }
  function painelHtml() {
    var p = P(), h = "";
    function seg(c, lista, rot) { return '<span class="fm-seg" role="radiogroup" aria-label="' + rot + '">' + lista.map(function (q) { return '<button type="button" role="radio" data-fm-c="' + c + '" data-fm-v="' + q[0] + '" aria-checked="' + (p[c] === q[0]) + '">' + q[1] + "</button>"; }).join("") + "</span>"; }
    h += '<div class="fm-lin"><div><b>Usar ferramentas na mão</b><p>O cursor vira a ferramenta do comando. O ponto do clique, o ímã e a conta não mudam.</p></div><button type="button" class="fm-ch" role="switch" data-fm-c="ligado" aria-checked="' + p.ligado + '" aria-label="Usar ferramentas na mão"></button></div>';
    h += '<div class="' + (p.ligado ? "" : "fm-off") + '">';
    FM().prontas().forEach(function (f) {
      if (f.id !== "medir") return; h += "<h4>" + esc(f.rot) + '</h4><div class="fm-ops" role="radiogroup" aria-label="' + esc(f.rot) + '">' + f.opcoes.map(function (q) { return '<button type="button" class="fm-op" role="radio" data-fm-op="' + f.id + ":" + q.id + '" aria-checked="' + (p.itens[f.id] === q.id) + '">' + (q.id === "linha" ? linhaSvg() : '<img alt="" src="' + PASTA + q.id + '-foto.webp">') + "<span>" + esc(q.rot) + "</span><small>" + { trena: "a fita sai e trava no ponto", laser: "um clique mede o vão livre", linha: "seta normal" }[q.id] + "</small></button>"; }).join("") + "</div>";
    });
    h += '<div style="height:12px"></div>';
    if (p.itens.medir === "laser") h += '<div class="fm-campo"><span>O laser mede</span>' + seg("laser", [["auto", "Automático, um clique"], ["dois", "Dois pontos"]], "O laser mede") + "</div>";
    var obras = FM().prontas().filter(function (f) { return f.id !== "medir"; });
    if (obras.length) h += "<h4>As outras ferramentas</h4>" + obras.map(function (f) { return '<div class="fm-ferr" data-fm-linha="' + f.id + '">' + miniatura(f.id) + '<span class="fm-nome"><b>' + esc(f.rot) + "</b><small>" + esc(f.dica) + '</small></span><span class="fm-seg" role="radiogroup" aria-label="' + esc(f.rot) + '">' + f.opcoes.map(function (q) { return '<button type="button" role="radio" data-fm-op="' + f.id + ":" + q.id + '" aria-checked="' + (p.itens[f.id] === q.id) + '">' + esc(q.rot) + "</button>"; }).join("") + "</span></div>"; }).join("") + '<div style="height:12px"></div>';
    h += '<div class="fm-campo"><span>Tamanho</span>' + seg("tam", [["pequeno", "Pequeno"], ["medio", "Médio"]], "Tamanho") + "</div>";
    h += '<div class="fm-campo"><span>Transparência em cima das peças</span>' + seg("transp", [["leve", "Mais discreta"], ["auto", "Automática"], ["forte", "Mais visível"]], "Transparência") + "</div></div>";
    h += '<div class="fm-campo"><p style="flex:1;min-width:180px;margin:0">Selecionar, mover, copiar, girar e navegar ficam sempre com a seta normal. A escolha fica guardada neste computador.</p><button type="button" class="fm-volta" data-fm-padrao="1">Voltar ao padrão</button></div>';
    return h;
  }
  function pintarPainel() { var c = doc && doc.querySelector("[data-fm-pn]"); if (!c) return; var foco = doc.activeElement && c.contains(doc.activeElement) ? [].indexOf.call(c.querySelectorAll("button"), doc.activeElement) : -1, r = c.scrollTop; c.innerHTML = painelHtml(); c.scrollTop = r; if (foco >= 0) { var l = c.querySelectorAll("button"); if (l[foco]) l[foco].focus(); } }
  function abrir() {
    if (!doc) return false; estilos(); var c = el("div", "", { "class": "fm-pn", "data-fm-pn": "1" }); c.innerHTML = painelHtml();
    c.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null; if (!b) return;
      if (b.hasAttribute("data-fm-op")) { var q = b.getAttribute("data-fm-op").split(":"); escolher(q[0], q[1]); }
      else if (b.hasAttribute("data-fm-padrao")) padrao();
      else if (b.getAttribute("data-fm-c") === "ligado") mudar("ligado", !P().ligado);
      else if (b.hasAttribute("data-fm-c")) mudar(b.getAttribute("data-fm-c"), b.getAttribute("data-fm-v"));
    });
    if (global.JanelasFlut && JanelasFlut.abrir) return !!JanelasFlut.abrir({ tipo: "ferramao", id: "fm-janela", titulo: "Ferramentas na mão", elemento: c, largura: 430 });
    return false;
  }

  /* ---------------------------------------------------------------
   * INSTALAR no modelador (uma vez por visualizador)
   * --------------------------------------------------------------- */
  /* na vista 2D, "em cima de uma peça" é ter traço desenhado debaixo do cursor. ⚠ O PAPEL é um retângulo do próprio desenho e
   * cobre a vista inteira: contado como peça, a ferramenta ficava apagada na planta toda, até no branco. */
  function tinta(t) { return !!(t && t.ownerSVGElement && !(t.classList && t.classList.contains("d2-papel"))); }
  function instalar(S, THREE) {
    if (!FM() || !doc) return false; if (U) fim();
    var u = U = { S: S, THREE: THREE, E: new (FM().Estado)(), modo: null, op: "linha", mx: -999, my: -999, bx: 0, by: 0, v4: new THREE.Vector4(), v3: new THREE.Vector3(), alfa: 0, dentro: false, mao: global.LaserAuto ? new global.LaserAuto.Mao() : null };
    u.mover = function (e) { if (e.isPrimary === false) return; var x = e.clientX - u.x0, y = e.clientY - u.y0, dn = naVista(e); u.toque = e.pointerType === "touch"; if (u.mao && !u.toque && !e.buttons && dn && u.mx > -900) { if (u.mao.mexeu(x - u.mx, y - u.my)) u.vao = null; } if (x === u.mx && y === u.my && dn === u.dentro) return; u.mx = x; u.my = y; u.mt = agora(); u.dentro = dn; if (u.modo === "2d") u.sobre = tinta(e.target); pedir(); };
    u.baixar = function (e) { medirCaixa(u); u.tocando = true; u.mover(e); };
    u.soltar = function () { u.tocando = false; pedir(); };
    u.sair = function () { u.dentro = false; u.tocando = false; u.vao = null; pedir(); };
    u.roda = function () { u.mt = agora(); if (u.modo === "2d") { pedir(); setTimeout(pedir, 60); } };
    u.caixa = function () { if (!u.raiz || !u.raiz.parentNode) return; medirCaixa(u); barra(); pedir(); };
    function naVista(e) { var t = e.target; return !!t && (u.modo === "2d" ? u.m2.svg === t || u.m2.svg.contains(t) || t === u.m2.cont : t === telaDoModo(u)); }
    S._mao = aviso; S._maoVao = vaoNoClique;
    /* a câmera andou: a fita é redesenhada DEPOIS do quadro do 3D, com a câmera já no lugar (antes, sairia um quadro atrasada) */
    S._tickPos.push(function () {
      if (u !== U || u.E.fase === "fora" || u.modo !== "3d" || !(u.A || u.vao || u.ima)) return;
      var a = S.camera.matrixWorldInverse.elements, b = S.camera.projectionMatrix.elements, s = 0, i; for (i = 0; i < 16; i++) s += a[i] * (i + 1.37) + b[i] * (i * 3.1 + 7);
      if (s !== u.cam) { u.cam = s; if (u.raf) { global.cancelAnimationFrame(u.raf); u.raf = 0; } quadro(); }
    });
    /* pan e zoom da vista 2D mexem no viewBox, sem evento */
    S._tickExtra.push(function () { if (u !== U || u.modo !== "2d" || !u.A || u.E.fase === "fora") return; var m = u.m2.svg.getScreenCTM(); if (m && (!u.ctm || m.a !== u.ctm.a || m.e !== u.ctm.e || m.f !== u.ctm.f)) pedir(); });
    if (S.medir && S.medir.on) ligar("3d"); if (geral()) geral().instalar(S, THREE);
    u.tp = setTimeout(function () { if (u === U) preaquecer(u); }, 4000);   /* nunca na abertura: ali a rede e o processador são do modelo */
    return true;
  }

  function ordenado(l, q) { if (!l.length) return 0; var o = l.slice().sort(function (a, b) { return a - b; }); return +o[Math.min(o.length - 1, Math.floor(o.length * q))].toFixed(3); }
  global.FerramaoUI = {
    instalar: instalar, abrir: abrir, escolher: escolher, mudar: mudar, modoLaser: porModo, padrao: padrao, m2: m2, m2vao: m2vao,
    prefs: function () { return JSON.parse(JSON.stringify(P())); },
    recarregarPrefs: function () { prefs = null; P(); aplicarSemGravar(); },
    /* custo por quadro da camada, em ms (o tempo de JavaScript do quadro) e do raio da prévia do vão, que corre fora do quadro */
    custo: function (zera) { var r = { n: ST.n, media: ST.n ? +(ST.soma / ST.n).toFixed(3) : 0, p50: ordenado(ST.ult, 0.5), p95: ordenado(ST.ult, 0.95), max: +ST.max.toFixed(3), vaoP50: ordenado(ST.vao, 0.5), vaoP95: ordenado(ST.vao, 0.95), vaoN: ST.vao.length }; if (zera) ST = { n: 0, soma: 0, max: 0, ult: [], vao: [] }; return r; },
    fotos: function () { return Object.keys(img).filter(function (n) { return img[n].ok; }); },   /* as que já chegaram (o tempo ocioso adianta) */
    _u: function () { return U; }, _p: P, _tinta: tinta,
    _foto: function (n) { if (!img[n]) buscar(n, function () { if (geral()) geral().revisar(); }); return img[n]; }   /* a mesma prateleira de fotos para as doze */
  };
  function aplicarSemGravar() { var g = grava; grava = function () {}; try { aplicar(); } finally { grava = g; } }
})(typeof window !== "undefined" ? window : this);
