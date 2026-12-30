/* =====================================================================
 * bimarmadura3d.js — O FERRO DIMENSIONADO, BARRA A BARRA, NO 3D.
 *
 * Pedido do Rogério (27/12/2026): "sempre que fizer o dimensionamento e
 * colocar blocos, vigas, radier, etc. ... é para colocar armadura já,
 * certinho, como foi dimensionado, para a gente ver em 3D."
 *
 * O texto do ferro (el.armadura) é o do js/bimarmadura.js; aqui ele vira
 * barra redonda da bitola real. O concreto da peça armada fica translúcido
 * enquanto o comando "Armadura" está ligado.
 *
 * DECISÕES
 *   · 2 malhas instanciadas por bitola na cena inteira (barra e quina): 20
 *     mil barras continuam sendo uma dúzia de chamadas de desenho.
 *   · Cada bitola tem a sua cor (js/ferrocores.js, a mesma das folhas) e a
 *     legenda fica no canto da vista: clicar numa bitola esconde ou mostra.
 *   · As barras moram na CENA, na camada 2, e não no modelo: a planta, o
 *     corte, a foto de prancha e o enquadrar leem o modelo com câmeras sem a
 *     camada 2 — o ferro não aparece neles nem muda a caixa do modelo.
 *   · Peça que mudou de tamanho depois do cálculo não desenha o ferro antigo:
 *     ferro da medida errada convence o engenheiro de uma coisa que não é.
 *
 * Teste: node tools/test-bimarmadura.js (parte pura: quadro, peças, medidas)
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }

  var TETO_SEGMENTOS = 150000;   /* acima disto a placa de vídeo do notebook de obra engasga: desenha até aqui e avisa */
  var OPACIDADE = 0.25;
  var CAMADA = 2;

  /* --------------------------------------------- PARTE PURA: onde cada peça põe o ferro */
  /* referencial da peça (o mesmo do cabeçalho do js/bimarmadura.js): origem em metros, X e Z no plano, Y sempre para cima */
  function quadro(el) {
    if (!el) return null;
    var g, dx, dz, L;
    if (el.tipo === "fundacao") {
      var y = num(el.cotaFundo, null); if (y == null) return null;
      if (el.tipoFundacao === "baldrame" || el.tipoFundacao === "corrida") {
        dx = num(el.x1, 0) - num(el.x, 0); dz = num(el.z1, 0) - num(el.z, 0); L = Math.sqrt(dx * dx + dz * dz); if (!(L > 0)) return null;
        return { o: [num(el.x, 0) + dx / 2, y, num(el.z, 0) + dz / 2], X: [dx / L, 0, dz / L], Z: [-dz / L, 0, dx / L] };
      }
      if (el.tipoFundacao === "radier") {
        var pts = arr(el.planta).length ? el.planta : arr(el.contorno), a = null;
        arr(pts).forEach(function (p) {
          var x = Number(Array.isArray(p) ? p[0] : p.x), z = Number(Array.isArray(p) ? p[1] : p.z);
          if (!a) a = [x, x, z, z]; else { a[0] = Math.min(a[0], x); a[1] = Math.max(a[1], x); a[2] = Math.min(a[2], z); a[3] = Math.max(a[3], z); }
        });
        return a ? { o: [(a[0] + a[1]) / 2, y, (a[2] + a[3]) / 2], X: [1, 0, 0], Z: [0, 0, 1] } : null;
      }
      g = num(el.giro, 0) * Math.PI / 180;
      return { o: [num(el.x, 0), y, num(el.z, 0)], X: [Math.cos(g), 0, Math.sin(g)], Z: [-Math.sin(g), 0, Math.cos(g)] };
    }
    g = num(el.rotY, 0);
    return { o: [num(el.cx, 0), num(el.cy, 0) - num(el.altura, 0) / 2, num(el.cz, 0)], X: [Math.cos(g), 0, -Math.sin(g)], Z: [Math.sin(g), 0, Math.cos(g)] };
  }

  /* as vergas armadas de uma parede: o ferro tem a origem no meio do vão, no topo dele, no eixo da parede */
  function vergasDe(c, vaos) {
    var out = { pecas: [], antigas: 0 };
    var txt = c && c.graute && c.graute.vergas; if (!txt) return out;
    var mapa = null;
    try { mapa = typeof txt === "string" ? JSON.parse(txt) : txt; } catch (e) { return out; }
    if (!mapa || typeof mapa !== "object") return out;
    var A = dep("BimArq", "./bimarq.js"); if (!A || !A.frameDe) return out;
    var f = A.frameDe(c), aceitos = arr(vaos && vaos.aceitos);
    Object.keys(mapa).forEach(function (vid) {
      var vg = mapa[vid]; if (!vg || !vg.arm) return;
      var v = aceitos.filter(function (q) { return String(q.id) === String(vid); })[0];
      if (!v || Math.abs((num(v.x1, 0) - num(v.x0, 0)) - num(vg.w, -1)) >= 0.005) { out.antigas++; return; }
      var meio = A.aMundo(f, (num(v.x0, 0) + num(v.x1, 0)) / 2, 0);
      out.pecas.push({ id: String(c.id), verga: String(vid), arm: String(vg.arm), q: { o: [meio[0], f.y0 + num(v.y1, 0), meio[1]], X: [f.co, 0, -f.si], Z: [f.si, 0, f.co] } });
    });
    return out;
  }

  /* o que há para desenhar no estado: { pecas: [{id, arm, q}], antigas: nº de peças com ferro que não serve mais } */
  function dados(st, vaosMap) {
    var M = dep("BimArmadura", "./bimarmadura.js"), pecas = [], antigas = 0;
    if (!M || !st) return { pecas: pecas, antigas: antigas };
    function peca(el) {
      if (!el || !el.armadura || !el.armadura.arm) return;
      if (!M.vale(el)) { antigas++; return; }
      var q = quadro(el); if (q) pecas.push({ id: String(el.id), arm: el.armadura.arm, q: q });
    }
    arr(st.fundacoes).forEach(function (f) { if (f && f.ok !== false) peca(f); });
    arr(st.caixas).forEach(function (c) {
      peca(c);
      if (c && c.tipo === "parede" && c.graute && c.graute.vergas && !c.arco) {
        var vg = vergasDe(c, vaosMap && vaosMap[c.id]);
        pecas.push.apply(pecas, vg.pecas); antigas += vg.antigas;
      }
    });
    return { pecas: pecas, antigas: antigas };
  }

  /* PAREDE ARMADA DESENHADA EM BLOCOS (js/alvassentamento3d.js): perto da câmera a malha da parede some e entram os blocos, num grupo à parte marcado
     com a parede. Opacos, eles escondiam todo o ferro em pé e deitado do arrimo e do tanque. Devolve as malhas de bloco das paredes pedidas */
  function malhasDosBlocos(root, paredes) {
    var l = [];
    arr(root && root.children).forEach(function (g) {
      var id = g.userData && g.userData.alvParede; if (id == null || !paredes || !paredes[String(id)]) return;
      arr(g.children).forEach(function (m) { if (m.isInstancedMesh) l.push(m); });
    });
    return l;
  }

  /* barras, quilos e trechos retos (o que vira instância) */
  function contar(pecas) {
    var M = dep("BimArmadura", "./bimarmadura.js"), barras = 0, kg = 0, segmentos = 0, ids = {};
    arr(pecas).forEach(function (p) {
      ids[p.id] = 1;
      M.ler(p.arm).forEach(function (it) {
        barras += it.n; kg += M.comprimento(it) * it.n * 0.006165 * it.phi * it.phi; segmentos += it.n * (it.pts.length - 1);
      });
    });
    return { pecas: Object.keys(ids).length, barras: barras, kg: kg, segmentos: segmentos };
  }

  /* a op do lote pôs ferro? (é o que liga o comando sozinho) */
  function poeFerro(o) {
    if (!o) return false;
    if (o.op === "lote") return arr(o.ops).some(poeFerro);
    if (o.op === "armadura") return !!o.arm;
    return !!(o.vergas && /arm/.test(typeof o.vergas === "string" ? o.vergas : JSON.stringify(o.vergas)));
  }
  /* só conta o que foi ACRESCENTADO ao histórico nesta sessão: abrir um projeto pronto troca a lista inteira e não liga nada */
  function ferroNovo(antes, agora) {
    var i, n = arr(antes).length;
    if (!n || arr(agora).length <= n) return false;
    for (i = 0; i < n; i++) if (agora[i] !== antes[i]) return false;
    for (i = n; i < agora.length; i++) if (poeFerro(agora[i])) return true;
    return false;
  }

  /* --------------------------------------------- O 3D */
  function novoEstado() {
    return { api: null, ult: null, ligado: false, escolheu: false, opsAntes: [], grupo: null, malhas: [], faixas: [], alvos: {}, blocos: {}, tocadas: [], cache: {},
             quadros: 0, avisouAntigas: 0, ocultas: {}, bitolas: [], leg: null, legFechada: false, resumo: { pecas: 0, barras: 0, kg: 0, antigas: 0, chamadas: 0 } };
  }
  var E = novoEstado();

  function soltarGrupo() {
    if (E.grupo) {
      if (E.grupo.parent) E.grupo.parent.remove(E.grupo);
      E.malhas.forEach(function (o) { try { o.im.dispose(); o.im.geometry.dispose(); o.im.material.dispose(); } catch (e) {} });
    }
    E.grupo = null; E.malhas = []; E.faixas = [];
  }

  function geoQuina(T) {
    var g = new T.IcosahedronGeometry(1, 0), p = g.attributes.position, n = g.attributes.normal, i, l;
    for (i = 0; i < p.count; i++) { l = Math.sqrt(p.getX(i) * p.getX(i) + p.getY(i) * p.getY(i) + p.getZ(i) * p.getZ(i)) || 1; n.setXYZ(i, p.getX(i) / l, p.getY(i) / l, p.getZ(i) / l); }   /* sombra lisa: a quina some na barra */
    return g;
  }

  function aviso(t) {
    try { if (E.api.S._hint) E.api.S._hint(t); } catch (e) {}
    try { if (global.UI && global.UI.toast) global.UI.toast(t, "alerta", 7000); } catch (e2) {}
  }

  function construir() {
    var api = E.api; if (!api) return;
    var T = api.THREE, S = api.S, M = dep("BimArmadura", "./bimarmadura.js");
    soltarGrupo(); restaurar(); E.alvos = {}; E.blocos = {};
    var vaosMap = {};
    try { vaosMap = api.vaos && E.ult ? api.vaos(E.ult) : {}; } catch (e) { vaosMap = {}; }
    var D = dados(E.ult, vaosMap), C = contar(D.pecas);
    E.resumo = { pecas: C.pecas, barras: C.barras, kg: Math.round(C.kg * 10) / 10, antigas: D.antigas, chamadas: 0 };
    if (D.antigas && D.antigas !== E.avisouAntigas) aviso("A armadura de " + D.antigas + " peça(s) é da medida antiga. Dimensione de novo.");
    E.avisouAntigas = D.antigas;
    D.pecas.forEach(function (p) { E.alvos[p.id] = 1; if (p.verga == null) E.blocos[p.id] = 1; });
    if (!D.pecas.length || !M) return;

    /* 1ª volta: quantas instâncias de cada malha. Bitola i: malha 2i = barra, 2i + 1 = quina */
    var lidas = [], tot = [], ind = {}, seg = 0, cortou = false, FC = dep("FerroCores", "./ferrocores.js");
    E.bitolas = [];
    D.pecas.forEach(function (p) {
      var itens = [];
      M.ler(p.arm).forEach(function (it) {
        var s = it.n * (it.pts.length - 1);
        if (seg + s > TETO_SEGMENTOS) { cortou = true; return; }
        seg += s;
        var k = ind[it.phi];
        if (k == null) { k = ind[it.phi] = tot.length; tot.push(0, 0); E.bitolas.push({ phi: it.phi, i: k, barras: 0, kg: 0 }); }
        tot[k] += s; tot[k + 1] += it.n * (it.pts.length - 2);
        E.bitolas[k / 2].barras += it.n; E.bitolas[k / 2].kg += M.comprimento(it) * it.n * 0.006165 * it.phi * it.phi;
        itens.push(it);
      });
      lidas.push({ p: p, itens: itens });
    });

    var grupo = new T.Group(); grupo.name = "arm3d";
    var geoBarra = new T.CylinderGeometry(1, 1, 1, 7, 1, false);
    /* metal quase zero: com mais, a cor escurece para o céu refletido e o verde e o azul ficam iguais */
    var mats = E.bitolas.map(function (b) { return new T.MeshStandardMaterial({ color: new T.Color(FC.cor(b.phi)), metalness: 0.1, roughness: 0.55 }); });
    E.malhas = tot.map(function (n, i) {
      if (!n) return null;
      var im = new T.InstancedMesh(i % 2 ? geoQuina(T) : geoBarra.clone(), mats[(i - i % 2) / 2].clone(), n);
      im.visible = !E.ocultas[E.bitolas[(i - i % 2) / 2].phi];
      im.frustumCulled = false; im.raycast = function () {}; im.layers.set(CAMADA); im.userData.armadura3d = true;
      grupo.add(im);
      return { im: im, n: 0 };
    });
    geoBarra.dispose(); mats.forEach(function (m) { m.dispose(); });

    var base = new T.Matrix4(), local = new T.Matrix4(), mundo = new T.Matrix4(), q = new T.Quaternion(), cima = new T.Vector3(0, 1, 0);
    var a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), meio = new T.Vector3(), esc = new T.Vector3(), um = new T.Quaternion();
    lidas.forEach(function (l) {
      var Q = l.p.q, X = Q.X, Z = Q.Z;
      base.set(X[0], 0, Z[0], Q.o[0],
               X[1], 1, Z[1], Q.o[1],
               X[2], 0, Z[2], Q.o[2],
               0, 0, 0, 1);
      var faixa = { id: l.p.id, partes: [], visivel: true };
      var ini = E.malhas.map(function (m) { return m ? m.n : 0; });
      l.itens.forEach(function (it) {
        var k = ind[it.phi], r = it.phi / 2000, reps = M.copias(it), i, c, o;
        function gravar(malha) {
          var alvo = malha.im.instanceMatrix.array, e = mundo.elements, j, ox, oy, oz, pos;
          for (c = 0; c < reps.length; c++) {
            o = reps[c]; ox = o[0] / 1000; oy = o[1] / 1000; oz = o[2] / 1000; pos = malha.n * 16;
            for (j = 0; j < 16; j++) alvo[pos + j] = e[j];
            /* a repetição é só um deslocamento: gira junto com a peça e soma na posição */
            alvo[pos + 12] += X[0] * ox + Z[0] * oz; alvo[pos + 13] += oy; alvo[pos + 14] += X[2] * ox + Z[2] * oz;
            malha.n++;
          }
        }
        for (i = 1; i < it.pts.length; i++) {
          a.set(it.pts[i - 1][0] / 1000, it.pts[i - 1][1] / 1000, it.pts[i - 1][2] / 1000);
          b.set(it.pts[i][0] / 1000, it.pts[i][1] / 1000, it.pts[i][2] / 1000);
          d.subVectors(b, a);
          var comp = d.length();
          if (comp > 1e-6) q.setFromUnitVectors(cima, d.multiplyScalar(1 / comp)); else q.identity();
          meio.addVectors(a, b).multiplyScalar(0.5); esc.set(r, comp, r);
          local.compose(meio, q, esc); mundo.multiplyMatrices(base, local);
          gravar(E.malhas[k]);
          if (i < it.pts.length - 1) {   /* a quina: fecha a fresta entre os dois trechos */
            esc.set(r, r, r); local.compose(b, um, esc); mundo.multiplyMatrices(base, local);
            gravar(E.malhas[k + 1]);
          }
        }
      });
      E.malhas.forEach(function (m, i) { if (m && m.n > ini[i]) faixa.partes.push({ i: i, ini: ini[i], fim: m.n, guarda: null }); });
      E.faixas.push(faixa);
    });
    E.malhas.forEach(function (m) { if (m) { m.im.instanceMatrix.needsUpdate = true; E.resumo.chamadas++; } });
    if (cortou) aviso("Armadura demais para desenhar de uma vez: o 3D mostra os primeiros " + TETO_SEGMENTOS + " trechos de barra.");
    S.scene.add(grupo);
    E.grupo = grupo;
  }

  /* A LEGENDA DAS BITOLAS, no canto da vista 3D */
  function br(v, c) { return Number(v).toFixed(c).replace(".", ","); }
  function htmlLegenda(bits, ocultas, fechada) {
    var FC = dep("FerroCores", "./ferrocores.js"), l = arr(bits).slice().sort(function (a, b) { return a.phi - b.phi; }), kg = l.reduce(function (s, b) { return s + b.kg; }, 0);
    var h = '<div class="ar-cab"><b>Bitolas da armadura</b><button type="button" class="ar-bt" data-ar="recolher" aria-expanded="' + (fechada ? "false" : "true") + '" title="' + (fechada ? "Abrir a legenda" : "Recolher a legenda") + '">' + (fechada ? "+" : "\u2212") + "</button></div>";
    if (fechada) return h;
    l.forEach(function (b) {
      var oc = !!(ocultas && ocultas[b.phi]);
      h += '<button type="button" class="ar-it" data-ar-phi="' + b.phi + '" aria-pressed="' + (oc ? "false" : "true") + '" title="' + (oc ? "Mostrar" : "Esconder") + " o ferro de " + FC.nome(b.phi).replace("Ø ", "") + ' mm"><i style="background:' + FC.cor(b.phi) + '"></i><span>' + FC.nome(b.phi) + "</span><em>" + FC.aco(b.phi) + "</em><b>" + br(b.kg, b.kg < 100 ? 1 : 0) + " kg</b></button>";
    });
    return h + '<div class="ar-tot"><span>Total</span><b>' + br(kg, kg < 100 ? 1 : 0) + " kg</b></div>";
  }
  /* o ferro vertical das paredes de bloco é desenhado pelo Graute e armadura (js/bimembreveui.js): soma na mesma legenda, senão ela diria menos aço do
     que o 3D mostra */
  function doGraute() { var S = E.api && E.api.S, e = S && S._emb; return e && e.ferro ? e : null; }
  function somar(bits, por) {
    var o = {}, l = [];
    function pega(phi) { return o[phi] || (l.push(o[phi] = { phi: phi, barras: 0, kg: 0 }), o[phi]); }
    arr(bits).forEach(function (b) { var x = pega(b.phi); x.barras += b.barras; x.kg += b.kg; });
    Object.keys(por || {}).forEach(function (p) { if (!(por[p].barras > 0)) return; var x = pega(Number(p)); x.barras += por[p].barras; x.kg += por[p].kg; });
    return l;
  }
  function daLegenda() { var e = doGraute(); return somar(E.bitolas, e ? e.ferro() : null); }
  /* desligado o comando não há legenda para reabrir a bitola: as barras da parede voltam todas */
  function verDaParede() { var e = doGraute(); if (e) Object.keys(e.ferro()).forEach(function (p) { e.verBitola(p, !E.ligado || !E.ocultas[p]); }); }
  function soltarLegenda() { if (E.leg && E.leg.parentNode) E.leg.parentNode.removeChild(E.leg); E.leg = null; }
  function pintarLegenda() {
    if (typeof document === "undefined") return;
    var S = E.api && E.api.S, cv = S && S.renderer && S.renderer.domElement, pai = cv && cv.parentNode;
    var tudo = E.ligado ? daLegenda() : [];
    verDaParede();
    if (!tudo.length || !pai || emDesenho()) { soltarLegenda(); return; }
    if (!E.leg) {
      var d = document.createElement("div"); d.className = "ar-leg"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Legenda das bitolas da armadura");
      ["pointerdown", "mousedown", "wheel", "dblclick"].forEach(function (ev) { d.addEventListener(ev, function (e) { e.stopPropagation(); }); });   /* clicar na legenda não gira nem seleciona o que está atrás */
      d.addEventListener("click", function (e) {
        e.stopPropagation(); var b = e.target.closest ? e.target.closest("button") : null; if (!b) return;
        if (b.getAttribute("data-ar") === "recolher") E.legFechada = !E.legFechada;
        else { var p = Number(b.getAttribute("data-ar-phi")); if (E.ocultas[p]) delete E.ocultas[p]; else E.ocultas[p] = 1; E.bitolas.forEach(function (q) { [0, 1].forEach(function (j) { var m = E.malhas[q.i + j]; if (m) m.im.visible = !E.ocultas[q.phi]; }); }); verDaParede(); S._cenaMudouEm = global.performance ? global.performance.now() : 0; }
        E.leg.innerHTML = htmlLegenda(daLegenda(), E.ocultas, E.legFechada);
      });
      E.leg = d;
    }
    E.leg.innerHTML = htmlLegenda(tudo, E.ocultas, E.legFechada);
    if (E.leg.parentNode !== pai) pai.appendChild(E.leg);
  }

  /* as malhas do modelo das peças armadas: refeito quando o modelo as troca */
  function malhasDasPecas() {
    var S = E.api && E.api.S, por = {};
    if (!S || !S.modelRoot) return por;
    arr(S.modelRoot.children).forEach(function (g) {
      arr(g.children).forEach(function (m) {
        var ud = m.userData || {};
        if (!m.isMesh || ud.mid !== "edit" || !E.alvos[String(ud.expressID)]) return;
        (por[String(ud.expressID)] || (por[String(ud.expressID)] = [])).push(m);
      });
    });
    return por;
  }

  function transluzir(m) {
    var S = E.api.S, mat = m.material;
    if (!mat || Array.isArray(mat) || mat._arm3dBase) return;
    if (mat === S.matAndamento || mat === S.clashMat) return;   /* conflito e obra em andamento continuam gritando */
    var t = E.cache[mat.uuid];
    if (!t) {
      t = mat.clone(); t.opacity = (mat.transparent ? mat.opacity : 1) * OPACIDADE; t.transparent = true; t.depthWrite = false; t._arm3dBase = mat;
      E.cache[mat.uuid] = t;
    }
    m.material = t; m.userData._arm3d = true;
    if (E.tocadas.indexOf(m) < 0) E.tocadas.push(m);
  }
  /* devolve o material de cada peça tocada, o mesmo objeto de antes */
  function restaurar() {
    var S = E.api && E.api.S;
    E.tocadas.forEach(function (m) {
      if (m.material && m.material._arm3dBase) m.material = m.material._arm3dBase;
      if (m.userData) delete m.userData._arm3d;
    });
    E.tocadas = [];
    /* a seleção guarda o material "de antes": se guardou o translúcido, desmarcar o traria de volta */
    if (S && S.prevMat && S.prevMat._arm3dBase) S.prevMat = S.prevMat._arm3dBase;
  }
  function soltarCache() {
    Object.keys(E.cache).forEach(function (k) { try { E.cache[k].dispose(); } catch (e) {} });
    E.cache = {};
  }

  function emDesenho() { var S = E.api && E.api.S; return !!(S && ((S.planta && S.planta.on) || (S.corteL && S.corteL.on))); }

  var ZERO = null;
  function mostrarFaixa(f, ver) {
    if (f.visivel === ver) return;
    f.visivel = ver;
    f.partes.forEach(function (p) {
      var im = E.malhas[p.i].im, al = im.instanceMatrix.array, i;
      if (!ver) {
        p.guarda = al.slice(p.ini * 16, p.fim * 16);
        if (!ZERO) { ZERO = new Float32Array(16); ZERO[15] = 1; }
        for (i = p.ini; i < p.fim; i++) al.set(ZERO, i * 16);
      } else if (p.guarda) { al.set(p.guarda, p.ini * 16); p.guarda = null; }
      im.instanceMatrix.needsUpdate = true;
    });
  }

  /* peça escondida (isolar, fase, 4D, pavimento) esconde o ferro dela; a parede escondida só porque os blocos assentados a cobrem conta como visível */
  /* ⚠ A PEÇA DE FUNDO DO FOCO (_focoOc 2) também conta: a malha dela fica apagada e quem a desenha é o fantasma cinza. Na disciplina Estrutura
     a laje e o radier caem nesse fundo — sem isto o ferro deles nunca aparecia justo na tela de quem dimensionou (visto na prova, 27/12/2026).
     O fantasma já é translúcido: aqui não se troca material nenhum dela. */
  function deFundo(m) { return !!(m.userData && m.userData._focoOc === 2); }
  function atualizarPecas() {
    var S = E.api.S, por = malhasDasPecas(), desenho = emDesenho();
    E.faixas.forEach(function (f) {
      var ms = por[f.id], ver = !!ms && ms.some(function (m) {
        return (m.visible || (m.userData && m.userData._alvOculta) || deFundo(m)) && (!m.parent || m.parent.visible !== false);
      });
      mostrarFaixa(f, ver);
    });
    if (!E.ligado || desenho) { if (E.tocadas.length) restaurar(); return; }
    Object.keys(por).forEach(function (id) { por[id].forEach(function (m) { if (!deFundo(m)) transluzir(m); }); });
    malhasDosBlocos(S.modelRoot, E.blocos).forEach(transluzir);
  }

  function seguirModelo() {
    var S = E.api.S, g = E.grupo, r = S.modelRoot; if (!g || !r) return;
    g.position.copy(r.position); g.quaternion.copy(r.quaternion); g.scale.copy(r.scale);
    g.visible = E.ligado && !emDesenho() && r.visible !== false;
  }

  function tick() {
    if (!E.ligado) return;   /* desligado não custa nada */
    seguirModelo();
    if (++E.quadros % 6 === 0) { atualizarPecas(); if (!!E.leg === emDesenho()) pintarLegenda(); }   /* a planta e o corte não levam a legenda do 3D */
  }

  function pintarBotao() {
    try {
      var R = global.BimRibbon; if (!R || !R.setAtivo) return;
      R.setAtivo("ver-armadura", E.ligado);
      if (global.BimShell && global.BimShell.pintarFita) global.BimShell.pintarFita();
    } catch (e) {}
  }

  function ligar(on, sozinho) {
    E.ligado = !!on;
    if (!sozinho) E.escolheu = true;
    var eg = doGraute(); if (eg && eg.atualizar) eg.atualizar();   /* ligado à mão mostra o ferro de todas as paredes; desligado, só o da selecionada */
    if (E.api) {
      if (E.ligado) { E.api.S.camera.layers.enable(CAMADA); construir(); seguirModelo(); atualizarPecas(); pintarLegenda(); }
      else { soltarGrupo(); restaurar(); soltarCache(); soltarLegenda(); verDaParede(); E.avisouAntigas = 0; }
      E.api.S._cenaMudouEm = global.performance ? global.performance.now() : 0;
    }
    /* a parede em blocos desenha a viga do vão com material próprio, fora das malhas que ficam translúcidas aqui */
    if (global.AlvAssentamento3D && global.AlvAssentamento3D.verFerro) global.AlvAssentamento3D.verFerro(E.ligado ? OPACIDADE : null);
    pintarBotao();
    return E.ligado;
  }

  function aposRebuild(st) {
    E.ult = st || null;
    var ops = arr(E.api && E.api.edit && E.api.edit.ops), novo = ferroNovo(E.opsAntes, ops);
    E.opsAntes = ops.slice();
    if (!E.ligado) { if (novo && !E.escolheu) ligar(true, true); return; }
    construir(); seguirModelo(); atualizarPecas(); pintarLegenda();
  }

  /* a vista 2D e a foto de prancha leem o modelo como ele é: sem o translúcido; devolve tudo depois */
  function paraDesenho(fn) {
    if (!E.tocadas.length) return fn();
    var antes = E.tocadas.slice();
    restaurar();
    try { return fn(); } finally { if (E.ligado && !emDesenho()) antes.forEach(transluzir); }
  }

  var BimArmadura3D = {
    quadro: quadro, vergasDe: vergasDe, malhasDosBlocos: malhasDosBlocos, dados: dados, contar: contar, ferroNovo: ferroNovo, htmlLegenda: htmlLegenda, somar: somar, TETO_SEGMENTOS: TETO_SEGMENTOS, OPACIDADE: OPACIDADE,
    montar3d: function (api) {
      if (!api || !api.THREE || !api.S) return null;
      var antes = E; soltarLegenda();
      E = novoEstado(); E.api = api;
      if (antes.api && antes.api !== api) { /* o visualizador anterior morreu com as malhas dele */ antes.tocadas = []; antes.malhas = []; }
      api.S._tickExtra.push(tick);
      pintarBotao();
      return { aposRebuild: aposRebuild, paraDesenho: paraDesenho };
    },
    registrar: function (reg) {
      var R = global.BimRibbon; if (!R || !reg) return false;
      R.acrescentar("estrutura", "Estrutura", "Ver no 3D", [
        { id: "ver-armadura", rotulo: "Armadura", icone: "armadura", grande: true, tipo: "alterna", persistente: true, requer: "modelo",
          dica: "Mostra no 3D as barras e os estribos dimensionados dentro do concreto, na posição do cálculo, com uma cor para cada bitola e a legenda. A peça armada fica translúcida; a planta e os cortes não mudam." }
      ]);
      reg["ver-armadura"] = function (c) { ligar(c && c.ligado != null ? c.ligado : !E.ligado); return true; };
      return true;
    },
    ligar: ligar, ligado: function () { return E.ligado; }, aMao: function () { return !!(E.ligado && E.escolheu); }, legenda: function () { if (E.ligado) pintarLegenda(); }, paraDesenho: paraDesenho,
    /* a RA nativa é um arquivo: os ferros ligados vão nele (as bitolas apagadas não), com o mesmo esconde-esconde das peças */
    paraArquivo: function () {
      if (!E.ligado || !E.grupo || emDesenho()) return [];
      atualizarPecas();
      return E.malhas.filter(function (m) { return m && m.im.visible; }).map(function (m) { return m.im; });
    },
    /* gancho de teste: o que está desenhado de cada peça */
    _faixas: function () { return E.faixas.map(function (f) { return { id: f.id, visivel: f.visivel, segmentos: f.partes.reduce(function (t, p) { return t + p.fim - p.ini; }, 0) }; }); },
    bitolas: function () { return daLegenda().map(function (b) { return { phi: b.phi, barras: b.barras, kg: Math.round(b.kg * 10) / 10, oculta: !!E.ocultas[b.phi] }; }); },
    resumo: function () {
      if (E.ligado) return { pecas: E.resumo.pecas, barras: E.resumo.barras, kg: E.resumo.kg, antigas: E.resumo.antigas, chamadas: E.resumo.chamadas };
      var vm = {}; try { vm = E.api && E.api.vaos && E.ult ? E.api.vaos(E.ult) : {}; } catch (e) {}
      var D = dados(E.ult, vm), C = contar(D.pecas);
      return { pecas: C.pecas, barras: C.barras, kg: Math.round(C.kg * 10) / 10, antigas: D.antigas, chamadas: 0 };
    }
  };

  global.BimArmadura3D = BimArmadura3D;
  if (typeof module !== "undefined" && module.exports) module.exports = BimArmadura3D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
