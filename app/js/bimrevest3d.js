/* =====================================================================
 * bimrevest3d.js (BimRevest3D) — O REVESTIMENTO COM VOLUME NA CENA 3D
 * (24/12/2026, ES5; recebe o three.js de quem chama)
 *
 * O js/bimrevestcena.js diz ONDE cada revestimento vai e devolve a malha pronta;
 * aqui ela vira peça da cena do js/bim.js: material, textura, cache e a fila que
 * monta aos poucos. A malha entra no grupo do modelo com o id DA PAREDE: some, é
 * isolada, demolida e explodida junto com ela. O clique atravessa a pedra e pega
 * a parede de trás (é ela que se seleciona, mede e edita).
 *
 * ⚠ POR QUE UMA FILA. Uma parede de pedra leva de 10 a 150 ms para ser montada.
 * Um projeto com 40 delas abriria com a tela parada por vários segundos. Aqui a
 * montagem tem um tempo por vez (ORC_MS); o que não coube entra como uma chapa
 * lisa da mesma espessura e cor, e as pedras vão chegando nos quadros seguintes.
 * Quem precisa do desenho certo na hora (corte, prancha, PDF, IFC, render) chama
 * terminar() antes.
 *
 * ⚠ A GEOMETRIA FICA GUARDADA (o mesmo cache das peças metálicas do js/bim.js):
 * mexer numa porta do outro lado da casa não refaz nenhuma pedra. A chave é a
 * FORMA da região, a receita e a semente; mover a parede só muda a matriz.
 *
 * ⚠ AS LINHAS DO 2D VÃO EM `geo.rev2d`, FORA do userData: o que está no userData
 * da geometria é copiado para dentro do arquivo GLB exportado.
 *
 *   BimRevest3D.criar(api) → { montar(st, mo, addMesh, vaos, ralos), terminar(),
 *     pendentes(), linha(material, on), material(m), descobertas(malha, arestas), foto(trechos, janela, op), aoPronto }
 * Teste: node tools/test-bimrevest3d.js e tools/e2e-bim-revest.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function RV() { return dep("BimRevest", "./bimrevest.js"); }
  function RC() { return dep("BimRevestCena", "./bimrevestcena.js"); }
  function agora() { return typeof performance !== "undefined" ? performance.now() : Date.now(); }

  var ORC_MS = 220;      /* quanto a reconstrução da cena pode gastar montando pedra de uma vez */
  var PASSO_MS = 14;     /* quanto a fila gasta por vez, entre dois quadros */

  /* api = { THREE, cache: { mapa, rodada, ligado }, textura(slug) → Promise<{ ok, tex: { cor, normal } }>, acab(nome, cor) → material liso do catálogo,
             registrarLiso(malha), arestas(geo, linhas), sombra() → bool, sujar(), vivo(mo) → bool, aoTirar(malha), aoTrocar(mo), agendar(fn) } */
  function criar(api) {
    var T = api.THREE, mats = {}, fila = [], relogio = null, capas = { mo: null, id: {} }, ctl = { aoPronto: null };

    /* ------------------------------------------------ materiais */
    function vestir(mt, ent) {
      var t = ent && ent.tex; if (!t || !t.cor) return;
      var g = mt.userData._linha && mt.userData._linha.rev;   /* linha oculta ligada: guarda para quando ela sair */
      if (g) { g.map = t.cor; g.nm = t.normal || null; mt.userData._linha.c.setRGB(1, 1, 1); }
      else { mt.map = t.cor; mt.normalMap = t.normal || null; mt.color.setRGB(1, 1, 1); }
      if (t.normal) mt.normalScale.set(mt.userData.ns, mt.userData.ns);
      mt.userData.corLin = new T.Color(1, 1, 1); mt.needsUpdate = true; if (api.sujar) api.sujar();
    }
    /* um material por (foto, rugosidade, relevo): a cor de cada peça vai por vértice. ⚠ Até a foto chegar a cor do material é a média dela: a cor do vértice já vem
       dividida por essa média, e sem isto a parede nascia clara demais e "escurecia" sozinha um segundo depois */
    function material(m) {
      var k = [m.slug, m.rug, m.met, m.ns, m.dupla ? 1 : 0].join("|") + (m.foto ? "|foto" : ""), mt = mats[k]; if (mt) return mt;   /* o da foto é separado: a linha oculta do 3D tira a cor dos materiais da cena */
      var md = m.slug ? RV().mediaLin(m.slug) : [1, 1, 1];
      mt = mats[k] = new T.MeshStandardMaterial({ vertexColors: true, roughness: m.rug, metalness: m.met, side: m.dupla ? T.DoubleSide : T.FrontSide });
      mt.color.setRGB(md[0], md[1], md[2]);
      mt.name = "revest:" + (m.slug || "cor"); mt.userData.rev = true; mt.userData.ns = m.ns; mt.userData.corLin = mt.color.clone();
      if (m.slug && api.textura) { try { api.textura(m.slug).then(function (ent) { vestir(mt, ent); }, function () { /* sem a foto fica a cor */ }); } catch (e) { /* idem */ } }
      return mt;
    }
    /* a chapa lisa que segura o lugar enquanto a pedra não fica pronta */
    function matChapa(cor) {
      var k = "chapa|" + cor, mt = mats[k]; if (mt) return mt;
      var c = RV().lin(cor); mt = mats[k] = new T.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: T.DoubleSide }); mt.color.setRGB(c[0], c[1], c[2]);
      mt.name = "revest:chapa"; mt.userData.rev = true; mt.userData.corLin = mt.color.clone(); return mt;
    }
    /* linha oculta: face branca, sem foto e sem a cor das pedras (js/bim.js estLinhaFaces guarda o resto do material) */
    function linha(mt, on) {
      var L = mt.userData._linha; if (!mt.userData.rev || !L) return;
      if (on) { L.rev = { vc: mt.vertexColors, map: mt.map, nm: mt.normalMap }; mt.vertexColors = false; mt.map = null; mt.normalMap = null; }
      else if (L.rev) { mt.vertexColors = L.rev.vc; mt.map = L.rev.map; mt.normalMap = L.rev.nm; }
    }

    /* ------------------------------------------------ geometria */
    function geometria(p) {
      var g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(p.pos, 3)); g.setAttribute("normal", new T.BufferAttribute(p.nor, 3));
      g.setAttribute("uv", new T.BufferAttribute(p.uv, 2)); g.setAttribute("color", new T.BufferAttribute(p.cor, 3)); g.setIndex(new T.BufferAttribute(p.idx, 1));
      g.userData.metGeo = true;   /* quem reconstrói a cena não a descarta: volta do cache */
      return g;
    }
    function construir(q, op) {
      var C = RC(), s = C.montar(q, op); if (!s || !s.malhas.length) return null;
      return s.malhas.map(function (p, i) {
        var g = geometria(p);
        g.rev = { papel: p.papel, slug: p.slug, rug: p.rug, met: p.met, ns: p.ns, dupla: p.dupla, esp: s.esp, tipo: s.tipo, w: p.w };
        /* as linhas vão só na 1ª malha do trecho (a junta e a pedra são duas): senão cada traço sairia dobrado */
        g.rev2d = i ? null : { planta: s.planta, vista: s.vista, borda: s.borda, pecas: s.pecasLinhas, corpo: s.corpo || null };
        if (api.arestas) api.arestas(g, i ? new Float32Array(0) : s.borda);
        return g;
      });
    }

    /* ------------------------------------------------ na cena */
    function lugar(m, q) { m.position.set(q.M.x, q.M.y, q.M.z); m.rotation.order = "YXZ"; m.rotation.set(q.M.rx || 0, q.M.ry || 0, 0); m.updateMatrix(); m.updateMatrixWorld(true); }
    function semRaio() { /* o clique é da parede */ }
    function marcar(m, q, papel, esp) {
      m.userData.revest = { peca: q.id, face: q.face, camada: q.camada, material: q.material, item: q.liso ? "" : (q.rev && q.rev.item) || "", papel: papel, esp: esp, ambiente: q.ambiente || null };
      m.userData.foraDoMesclado = 1; m.raycast = semRaio;
      var s = !!(api.sombra && api.sombra()); m.receiveShadow = s; m.castShadow = s && papel !== "fundo" && !q.liso;
    }
    function por(q, geos, addMesh, mo) {
      var out = [];
      geos.forEach(function (g) {
        var r = g.rev, mt = q.liso ? api.acab(q.material) : material(r), m = new T.Mesh(g, mt);
        lugar(m, q); marcar(m, q, r.papel, r.esp); if (q.liso) m.renderOrder = 2;
        addMesh(m, q.ambiente ? "rev:" + q.id : q.id, "IFCCOVERING", mt); out.push(m);
        if (q.liso && api.registrarLiso) api.registrarLiso(m);
      });
      return out;
    }
    function chapa(q, addMesh) {
      var C = RC(), it = q.rev && RV().porId(q.rev.item), r = RV().receita(q.rev), p = {}, k; for (k in q) p[k] = q[k];
      p.rev = { tipo: "pele", esp: r.esp }; var s = null; try { s = C.montar(p, { teto: 3000 }); } catch (e) { s = null; } if (!s || !s.malhas.length) return [];
      return s.malhas.map(function (d, i) {
        var g = geometria(d); g.userData.metGeo = false; g.rev = { papel: "chapa", slug: "", rug: 0.9, met: 0, ns: 1, dupla: true, esp: r.esp, tipo: "pele", w: d.w }; g.rev2d = i ? null : { planta: s.planta, vista: s.vista, borda: s.borda, pecas: s.pecasLinhas, corpo: null };
        if (api.arestas) api.arestas(g, i ? new Float32Array(0) : s.borda);
        var m = new T.Mesh(g, matChapa(it ? RV().corMedia(it) : "#9a948a")); lugar(m, q); marcar(m, q, "chapa", r.esp);
        addMesh(m, q.ambiente ? "rev:" + q.id : q.id, "IFCCOVERING", m.material); return m;
      });
    }

    /* todos os revestimentos do modelo. Devolve quantos trechos entraram */
    function montar(st, mo, addMesh, vaos, ralos) {
      parar(); fila = []; capas = { mo: mo, id: {} };
      var C = RC(), R = RV(), L; if (!C || !R || !st) return 0;
      try { L = C.trechos(st, vaos || {}, { ralos: ralos || [] }); } catch (e) { try { console.warn("[revestimento]", e); } catch (_) { /* sem console */ } return 0; }
      if (!L.length) return 0;
      var n = 0; L.forEach(function (q) { if (!q.liso) n++; });
      var op = { teto: C.teto(n) }, t0 = agora();
      L.forEach(function (q) {
        if (!q.liso && !q.ambiente) (capas.id[q.id] || (capas.id[q.id] = [])).push(q);
        var k = "rev:" + q.id + ":" + q.face + ":" + q.camada + ":" + q.n, ch = C.chave(q, op), e = api.cache.mapa[k];
        if (e && e.chave === ch && api.cache.ligado !== false) { e.usado = api.cache.rodada; por(q, e.geos, addMesh, mo); return; }
        if (q.liso || agora() - t0 < ORC_MS) { e = guardar(k, ch, q, op); if (e) por(q, e.geos, addMesh, mo); return; }
        fila.push({ q: q, k: k, ch: ch, op: op, mo: mo, addMesh: addMesh, chapas: chapa(q, addMesh) });
      });
      if (fila.length) agendar();
      return L.length;
    }
    function guardar(k, ch, q, op) {
      var g = null; try { g = construir(q, op); } catch (e) { try { console.warn("[revestimento]", q.id, q.face, e); } catch (_) { /* sem console */ } }
      var v = api.cache.mapa[k]; if (v) v.geos.forEach(function (x) { x.dispose(); });
      if (!g) { delete api.cache.mapa[k]; return null; }
      return (api.cache.mapa[k] = { chave: ch, geos: g, usado: api.cache.rodada });
    }
    /* a próxima da fila: a chapa sai e as pedras entram no mesmo lugar */
    function uma() {
      var x = fila.shift(); if (!x) return;
      if (api.vivo && !api.vivo(x.mo)) { fila = []; return; }   /* a cena já é outra */
      var vis = !x.chapas.length || x.chapas[0].visible, fs = x.chapas.length ? x.chapas[0].userData._fase : null, e = guardar(x.k, x.ch, x.q, x.op); if (!e) return;
      e.usado = api.cache.rodada - 1;   /* nasceu entre duas reconstruções: a próxima a marca ou a varre */
      x.chapas.forEach(function (m) { if (m.parent) m.parent.remove(m); if (x.mo.nTri) x.mo.nTri -= m.geometry.index.count / 3; if (api.aoTirar) api.aoTirar(m); m.geometry.dispose(); });
      por(x.q, e.geos, x.addMesh, x.mo).forEach(function (m) { m.visible = vis; if (fs) m.userData._fase = fs; });
      x.mo._revTrocou = true;
    }
    function fim(mo) { if (mo && mo._revTrocou) { mo._revTrocou = false; if (api.aoTrocar) api.aoTrocar(mo); } if (api.sujar) api.sujar(); if (ctl.aoPronto) { try { ctl.aoPronto(); } catch (e) { /* a tela de quem ouve */ } } }
    function passo() {
      relogio = null; var t0 = agora(), mo = fila.length ? fila[0].mo : null; if (!mo) return;
      do uma(); while (fila.length && agora() - t0 < PASSO_MS);
      if (fila.length) { if (api.sujar) api.sujar(); agendar(); } else fim(mo);
    }
    function agendar() { if (relogio == null) relogio = (api.agendar || function (f) { return setTimeout(f, 16); })(passo); }
    function parar() { if (relogio != null) { try { (api.desagendar || clearTimeout)(relogio); } catch (e) { /* já rodou */ } relogio = null; } }
    /* monta já tudo o que falta: o desenho técnico e as exportações nunca saem com a chapa no lugar da pedra */
    function terminar() { if (!fila.length) return 0; parar(); var mo = fila[0].mo, n = 0; while (fila.length) { uma(); n++; } fim(mo); return n; }

    /* as arestas da parede sem o pedaço que a pedra dela tapa (o desenho técnico): a capa só é calculada na 1ª vista que pergunta */
    function descobertas(m, A) {
      var L = m.parent && capas.mo && m.parent === capas.mo.grupo ? capas.id[m.userData.expressID] : null; if (!L || !A.length) return A;
      if (!L.prontas) L.prontas = L.map(function (q) { try { return RC().capa(q); } catch (e) { return null; } }).filter(Boolean);
      return L.prontas.length ? RC().descobertas(A, m.matrixWorld.elements, L.prontas) : A;
    }

    /* A FOTO DE FRENTE da face, para a aba de delimitar (js/bimdelimitaui.js): as mesmas pedras da cena, com textura e relevo, sem perspectiva e com o fundo
       transparente. L = trechos no plano da própria face ; J = [x0, y0, x1, y1] em metros desse plano ; op = { px: pixels por metro, max: o maior lado, teto }
       → Promise<{ url, w, h, ms } | null> (quem pede solta a url).
       ⚠ Renderer próprio, solto na hora: pegar emprestado o do 3D piscava a vista, e renderer esquecido derruba o 3D quando o navegador chega ao teto de contextos. */
    function foto(L, J, op) {
      var C = RC(), larg = J[2] - J[0], alt = J[3] - J[1], t0 = agora(); op = op || {}; if (!L || !L.length || !(larg > 0) || !(alt > 0) || typeof document === "undefined") return Promise.resolve(null);
      var px = Math.min(op.px || 400, (op.max || 2600) / Math.max(larg, alt)), W = Math.max(2, Math.round(larg * px)), H = Math.max(2, Math.round(alt * px)), sc = new T.Scene(), geos = [], espera = [], feitos = {};
      function nada() { return null; }
      L.forEach(function (q) {
        var p = {}, k, s = null; for (k in q) p[k] = q[k]; p.arco = null;   /* a face curva aparece aberta, na medida dela */
        try { s = C.montar(p, { teto: op.teto || 90000 }); } catch (e) { s = null; } if (!s) return;
        s.malhas.forEach(function (d) {
          var g = geometria(d), mt = q.liso ? api.acab(q.material) : material({ slug: d.slug, rug: d.rug, met: d.met, ns: d.ns, dupla: d.dupla, foto: 1 }), m = new T.Mesh(g, mt), sl = q.liso ? (mt.userData.tex && mt.userData.tex.slug) : d.slug;
          geos.push(g); m.castShadow = !q.liso && d.papel !== "fundo"; sc.add(m); if (q.liso && api.registrarLiso) { try { api.registrarLiso(m); } catch (e2) { /* fica a cor */ } } m.receiveShadow = true;
          if (sl && !feitos[sl] && api.textura) { feitos[sl] = 1; espera.push(api.textura(sl).then(nada, nada)); }
        });
      });
      if (!geos.length) return Promise.resolve(null);
      return Promise.all(espera).then(function () {
        var cv = document.createElement("canvas"), rd = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, preserveDrawingBuffer: true }), cam = new T.OrthographicCamera(J[0], J[2], J[3], J[1], -3, 3), R = Math.max(larg, alt) / 2 + 0.2;
        function soltar() { geos.forEach(function (g) { g.dispose(); }); sc.children.slice().forEach(function (o) { sc.remove(o); }); rd.dispose(); try { rd.forceContextLoss(); } catch (e) { /* já perdido */ } }
        try {
          rd.setPixelRatio(1); rd.setSize(W, H, false); rd.setClearColor(0x000000, 0); rd.outputEncoding = T.sRGBEncoding; rd.toneMapping = T.NoToneMapping;
          sc.add(new T.HemisphereLight(0xffffff, 0xa9a9a9, 0.62)); var sol = new T.DirectionalLight(0xffffff, 0.62), cx = (J[0] + J[2]) / 2, cy = (J[1] + J[3]) / 2;
          sol.position.set(cx - 0.55 * R, cy + 0.85 * R, 1.35 * R); sol.target.position.set(cx, cy, 0); sc.add(sol); sc.add(sol.target);
          if (Math.max(larg, alt) < 16) {   /* a sombra é o que faz a pedra e a ripa saltarem; num muro de 40 m o mapa de sombra não teria resolução para ela */
            rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap; sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0008; sol.shadow.normalBias = 0.004;
            var o = sol.shadow.camera; o.left = -1.5 * R; o.right = 1.5 * R; o.top = 1.5 * R; o.bottom = -1.5 * R; o.near = 0.01; o.far = 6 * R; o.updateProjectionMatrix();
          }
          rd.render(sc, cam);
        } catch (e) { soltar(); try { console.warn("[revestimento] foto", e); } catch (_) { /* sem console */ } return null; }
        return new Promise(function (ok) {
          function fim(b) { soltar(); ok(b ? { url: URL.createObjectURL(b), w: W, h: H, ms: Math.round(agora() - t0) } : null); }
          try { cv.toBlob(fim, "image/webp", 0.92); } catch (e) { fim(null); }
        });
      });
    }

    ctl.foto = foto; ctl.descobertas = descobertas; ctl.montar = montar; ctl.terminar = terminar; ctl.pendentes = function () { return fila.length; }; ctl.linha = linha; ctl.material = material; ctl.mats = mats;
    return ctl;
  }

  var BimRevest3D = { criar: criar, ORC_MS: ORC_MS };
  if (typeof module !== "undefined" && module.exports) module.exports = BimRevest3D;
  global.BimRevest3D = BimRevest3D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
