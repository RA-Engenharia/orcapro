/* =====================================================================
 * vaoprevia3d.js — A PORTA E A JANELA ANTES DO CLIQUE, NO 3D (24/12/2026)
 *
 * Pedido do engenheiro: ao passar a porta em cima da parede o 3D mostrava uma caixa de linhas. Agora mostra a peça que vai ficar
 * (folha, batente, maçaneta, vidro que se enxerga através), já com o vão aberto na parede e a distância de cada lado.
 *
 * O LUGAR vem do mesmo motor da planta e do arraste (BimPlantaModelar.vaoEm → js/bimvaoarr.js colocar); aqui só se desenha.
 *
 * O VÃO é um RECORTE, não uma parede refeita: refazer a malha a cada movimento do mouse custa a cena inteira (as paredes moram numa
 * malha só, a mesclada). São seis planos virados para fora da caixa do vão com `clipIntersection`: some só o que está dentro dos seis.
 * ⚠ Os materiais recortados são os de TODAS as paredes daquela malha; o que protege as outras é a caixa ser do tamanho do vão.
 * ⚠ Todo material que recebeu os planos precisa devolvê-los (limpar): material esquecido deixa um buraco na parede errada depois.
 *
 *   planos(pose, caixa) → seis [nx, ny, nz, d] (n·p + d > 0 = fora da caixa) — puro, testado em tools/test-vaoprevia.js
 *   caixaDoVao(v) → { x0, x1, y0, y1, z0, z1 } no sistema da peça (origem no meio do vão, no eixo e no pé da parede)
 *   requadro(b, esp) / quinas(b, esp) → as faces de dentro do vão e as linhas da boca dele, no mesmo sistema
 *   montar(ctx) → { mover(v), limpar(), estado() }  (js/bim.js é quem chama)
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { var n = +v; return v != null && v !== "" && isFinite(n) ? n : d; }
  function fmt(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }

  /* o eixo x da peça no mundo é (cos, 0, −sen) e o z é (sen, 0, cos), como em BimEdit.posicaoHospedada */
  function planos(pose, b) {
    var c = Math.cos(pose.rotY || 0), s = Math.sin(pose.rotY || 0), ox = pose.x * c - pose.z * s, oz = pose.x * s + pose.z * c, oy = pose.y || 0;
    return [[c, 0, -s, -ox - b.x1], [-c, 0, s, ox + b.x0], [0, 1, 0, -oy - b.y1], [0, -1, 0, oy + b.y0], [s, 0, c, -oz - b.z1], [-s, 0, -c, oz + b.z0]];
  }
  var FUNDO_MIN = 0.005;   /* o mesmo do BimEdit.FUNDO_MIN_NICHO: fundo mais fino que isto é vão passante */
  /* até onde o recorte passa da face: a face está exatamente no plano da parede, e o revestimento com volume (pedra, ripado) sai dela */
  function folga(w) {
    var e = 0, r = w.revests || {}; Object.keys(r).forEach(function (k) { var q = r[k]; if (q && q.rev && +q.rev.esp > e) e = +q.rev.esp; });
    return e + 0.02;
  }
  /* ⚠ o recorte da porta para meio milímetro ACIMA do pé da parede: o piso mora na mesma malha, e recorte até o chão abria um buraco nele */
  function caixaDoVao(v) {
    var ab = v.av.abertura, w = v.w, h = w.espessura / 2, dx = num(ab.deslocX, 0), y0 = Math.max(0, num(ab.peitoril, 0)), pf = num(ab.profundidade, 0), g = folga(w);
    return { x0: dx - ab.largura / 2, x1: dx + ab.largura / 2, y0: y0 > 0 ? y0 : 0.0005, y1: Math.min(w.altura, y0 + ab.altura),
             z0: pf > 0 && w.espessura - pf >= FUNDO_MIN ? h - pf : -h - g, z1: h + g };
  }
  /* as quatro faces de dentro do vão (as duas ombreiras, a verga e o peitoril): a parede é oca na malha, e sem elas se via o miolo vazio.
     → posições de triângulos, no sistema da peça */
  function requadro(b, esp) {
    var h = esp / 2, nicho = b.z0 > -h, a = nicho ? b.z0 : -h, z = h, p = [];
    function q(A, B, C, D) { p.push.apply(p, A.concat(B, C, A, C, D)); }
    q([b.x0, b.y0, a], [b.x0, b.y0, z], [b.x0, b.y1, z], [b.x0, b.y1, a]);
    q([b.x1, b.y0, z], [b.x1, b.y0, a], [b.x1, b.y1, a], [b.x1, b.y1, z]);
    q([b.x0, b.y1, a], [b.x0, b.y1, z], [b.x1, b.y1, z], [b.x1, b.y1, a]);
    if (b.y0 > 0.01) q([b.x0, b.y0, z], [b.x0, b.y0, a], [b.x1, b.y0, a], [b.x1, b.y0, z]);
    if (nicho) q([b.x0, b.y0, a], [b.x0, b.y1, a], [b.x1, b.y1, a], [b.x1, b.y0, a]);
    return p;
  }
  /* o chão da passagem: a base da parede fica no plano do topo da laje e as duas piscavam. Sai na cor do que está embaixo */
  function soleira(b, esp) {
    var h = esp / 2, y = b.y0 + 0.001; if (b.y0 > 0.01) return [];
    return [b.x0, y, h, b.x1, y, h, b.x1, y, -h, b.x0, y, h, b.x1, y, -h, b.x0, y, -h];
  }
  function quinas(b, esp) {
    var h = esp / 2, nicho = b.z0 > -h, zs = nicho ? [h, b.z0] : [h, -h], p = [], janela = b.y0 > 0.01;
    zs.forEach(function (z) {
      p.push(b.x0, b.y0, z, b.x0, b.y1, z, b.x1, b.y0, z, b.x1, b.y1, z, b.x0, b.y1, z, b.x1, b.y1, z);
      if (janela) p.push(b.x0, b.y0, z, b.x1, b.y0, z);
    });
    [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]].forEach(function (q) { p.push(q[0], q[1], zs[0], q[0], q[1], zs[1]); });
    return p;
  }

  /* ctx = { THREE, cena, modelo (grupo do modelo: a transformação dele vale para a peça), renderer(), malhas(av, inst), pecasDaParede(id) →
     { mats: [materiais que desenham a parede e as linhas dela], mat: o da face }, arestas(geo) → segmentos, linha(peso) → material da linha de contorno
     ou null (desligada), rotulo(texto) → sprite, reescalar(o), chao(parede, pose) → a cor do que está no pé da porta ou null, clipEmUso() → alguém mais recorta por material, sujar() } */
  function montar(ctx) {
    var T = ctx.THREE, P = { grupo: null, chave: "", pecas: null, erro: null, matErro: null, cortados: [], planos: null, clipAntes: null, matBorda: null, cotas: null, chaveCota: "", v: null };
    function descartar(o) { o.traverse(function (x) { if (x.geometry && !(x.geometry.userData && x.geometry.userData._guardada)) x.geometry.dispose(); if (x.isSprite && x.material) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); } }); }
    function linhasDe(seg) {
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(seg, 3));
      var l = new T.LineSegments(g); l.raycast = function () {}; l.userData.vaoLinha = true; return l;
    }
    function soltarCorte() {
      P.cortados.forEach(function (c) { c.m.clippingPlanes = c.pl; c.m.clipIntersection = c.ci; });
      P.cortados = [];
      if (P.clipAntes != null) { if (!P.clipAntes && !(ctx.clipEmUso && ctx.clipEmUso())) ctx.renderer().localClippingEnabled = false; P.clipAntes = null; }
    }
    function cortar(v, b) {
      var M = ctx.modelo.matrixWorld, r = ctx.renderer(), alvo = ctx.pecasDaParede(v.w.id), novos;
      if (!P.planos) P.planos = [0, 1, 2, 3, 4, 5].map(function () { return new T.Plane(); });
      planos(v.pose, b).forEach(function (q, i) { P.planos[i].normal.set(q[0], q[1], q[2]); P.planos[i].constant = q[3]; P.planos[i].applyMatrix4(M); });
      novos = alvo.mats.filter(function (m) { return m.clippingPlanes !== P.planos; });
      /* a mescla refeita ou outra parede: os materiais de antes devolvem o recorte */
      P.cortados = P.cortados.filter(function (c) { if (alvo.mats.indexOf(c.m) >= 0) return true; c.m.clippingPlanes = c.pl; c.m.clipIntersection = c.ci; return false; });
      novos.forEach(function (m) { P.cortados.push({ m: m, pl: m.clippingPlanes || null, ci: !!m.clipIntersection }); m.clippingPlanes = P.planos; m.clipIntersection = true; });
      if (P.clipAntes == null) P.clipAntes = !!r.localClippingEnabled;
      r.localClippingEnabled = true;
      return alvo.mat;
    }
    function peca(v) {
      var k = v.k + "|" + v.w.espessura + "|" + (v.fam && v.fam.id);
      if (P.grupo && P.chave === k) return P.grupo;
      if (P.grupo) { ctx.cena.remove(P.grupo); descartar(P.grupo); }
      P.grupo = new T.Group(); P.grupo.name = "vao-previa"; P.chave = k; P.chaveCota = ""; P.cotas = null;
      P.pecas = new T.Group(); P.grupo.add(P.pecas);
      var seg = [], p3 = new T.Vector3();
      ctx.malhas(v.av, { x: 0, y: 0, z: 0, rotY: 0, inst: v.inst }).forEach(function (m) {
        m.castShadow = false; m.userData._mat = m.material; m.raycast = function () {}; P.pecas.add(m);
        if (m.userData.decal) return;
        var a = ctx.arestas(m.geometry); m.updateMatrix();
        for (var i = 0; i + 2 < a.length; i += 3) { p3.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(m.matrix); seg.push(p3.x, p3.y, p3.z); }
      });
      P.linhas = linhasDe(seg); P.grupo.add(P.linhas);
      P.borda = new T.Mesh(new T.BufferGeometry(), new T.MeshStandardMaterial({ side: T.DoubleSide, metalness: 0.05, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
      P.borda.raycast = function () {}; P.grupo.add(P.borda);
      P.quinas = linhasDe([]); P.grupo.add(P.quinas);
      P.piso = new T.Mesh(new T.BufferGeometry(), P.borda.material.clone()); P.piso.raycast = function () {}; P.grupo.add(P.piso);
      ctx.cena.add(P.grupo);
      return P.grupo;
    }
    /* vermelho por cima de tudo: a peça que não cabe fica dentro da parede e sem isto não se via por que o clique é recusado */
    function pintarErro(erro) {
      if (P.erro === erro) return; P.erro = erro;
      if (!P.matErro) P.matErro = new T.MeshBasicMaterial({ color: 0xd92d20, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false });
      P.pecas.children.forEach(function (m) { m.material = erro ? P.matErro : m.userData._mat; m.renderOrder = erro ? 998 : 0; });
    }
    /* o que sobra de parede de cada lado, na face de quem olha */
    function cotar(v) {
      var c = v.c, b = v.w, k = [c.esq, c.dir, v.frente, b.espessura].join("|");
      if (k === P.chaveCota && P.cotas) return;
      if (P.cotas) { P.grupo.remove(P.cotas); descartar(P.cotas); }
      P.cotas = new T.Group(); P.chaveCota = k; P.grupo.add(P.cotas);
      if (!c.ok || b.arco) return;
      if (!P.matCota) P.matCota = new T.LineBasicMaterial({ color: 0x1a73d9, depthTest: false, transparent: true });
      var z = (v.frente < 0 ? -1 : 1) * (b.espessura / 2 + 0.02), dx = c.tVao - c.t, m = c.largura / 2, y = 0.06, seg = [];
      function cota(xa, xb) {
        if (!(xb - xa > 0.004)) return;
        seg.push(new T.Vector3(xa, y, z), new T.Vector3(xb, y, z), new T.Vector3(xa, y - 0.05, z), new T.Vector3(xa, y + 0.05, z), new T.Vector3(xb, y - 0.05, z), new T.Vector3(xb, y + 0.05, z));
        var s = ctx.rotulo(fmt(xb - xa)); s.position.set((xa + xb) / 2, y, z); s.renderOrder = 1001; s.raycast = function () {}; P.cotas.add(s);
      }
      if (c.esq != null) cota(dx - m - c.esq, dx - m);
      if (c.dir != null) cota(dx + m, dx + m + c.dir);
      if (seg.length) { var l = new T.LineSegments(new T.BufferGeometry().setFromPoints(seg), P.matCota); l.renderOrder = 1000; l.raycast = function () {}; P.cotas.add(l); }
    }
    /* v = BimPlantaModelar.vaoEm(…) + { frente: ±1, de que lado da parede está quem olha }; null = o mouse saiu da parede */
    function mover(v) {
      if (!v || !v.pose || !v.av || !v.av.abertura) { limpar(); return false; }
      var g = peca(v), b = caixaDoVao(v), ok = !!v.c.ok, M = ctx.modelo;
      P.v = v; pintarErro(!ok);
      M.updateMatrixWorld();
      g.matrixAutoUpdate = false;
      g.matrix.copy(M.matrixWorld).multiply(new T.Matrix4().makeRotationY(v.pose.rotY || 0).setPosition(v.pose.x, v.pose.y, v.pose.z));
      g.matrixWorldNeedsUpdate = true; g.visible = true;
      if (ok) {
        var mat = cortar(v, b), kb = JSON.stringify(b);
        if (P.borda.userData.k !== kb) {
          var gb = new T.BufferGeometry(), gq = new T.BufferGeometry(), gp = new T.BufferGeometry();
          gp.setAttribute("position", new T.Float32BufferAttribute(soleira(b, v.w.espessura), 3)); gp.computeVertexNormals(); P.piso.geometry.dispose(); P.piso.geometry = gp;
          gb.setAttribute("position", new T.Float32BufferAttribute(requadro(b, v.w.espessura), 3)); gb.computeVertexNormals();
          gq.setAttribute("position", new T.Float32BufferAttribute(quinas(b, v.w.espessura), 3));
          P.borda.geometry.dispose(); P.borda.geometry = gb; P.quinas.geometry.dispose(); P.quinas.geometry = gq; P.borda.userData.k = kb;
        }
        if (mat && mat.color) P.borda.material.color.copy(mat.color);
        if (P.pisoDe !== v.w.id) { P.pisoDe = v.w.id; P.corPiso = b.y0 > 0.01 ? null : ctx.chao(v.w, v.pose); if (b.y0 > 0.01) P.pisoDe = null; }
        if (P.corPiso) P.piso.material.color.copy(P.corPiso);
      } else soltarCorte();
      P.piso.visible = ok && !!P.corPiso;
      var lp = ctx.linha("media"), lq = ctx.linha("forte");
      if (lp) P.linhas.material = lp; if (lq) P.quinas.material = lq;
      P.linhas.visible = !!lp; P.quinas.visible = !!lq && ok; P.borda.visible = ok;
      cotar(v);
      reescalar();
      ctx.sujar();
      return true;
    }
    function reescalar() { if (P.cotas) P.cotas.children.forEach(function (o) { if (o.isSprite) ctx.reescalar(o); }); }
    function esconder() { soltarCorte(); if (P.grupo && P.grupo.visible) { P.grupo.visible = false; ctx.sujar(); } P.v = null; }
    function limpar() { esconder(); }
    function soltar() {
      esconder();
      if (P.grupo) { ctx.cena.remove(P.grupo); P.borda.material.dispose(); P.piso.material.dispose(); descartar(P.grupo); }
      P.grupo = P.pecas = P.borda = P.piso = P.linhas = P.quinas = P.cotas = null; P.chave = P.chaveCota = ""; P.erro = P.pisoDe = P.corPiso = null;
    }
    return {
      mover: mover, limpar: limpar, soltar: soltar, reescalar: reescalar,
      vivo: function () { return !!(P.grupo && P.grupo.visible); },
      estado: function () { return { visivel: !!(P.grupo && P.grupo.visible), erro: !!P.erro, malhas: P.pecas ? P.pecas.children.length : 0, cortados: P.cortados.length, rotulos: P.cotas ? P.cotas.children.filter(function (o) { return o.isSprite; }).length : 0,
        t: P.v ? P.v.c.t : null, parede: P.v ? P.v.w.id : null }; }
    };
  }

  var VaoPrevia3d = { planos: planos, caixaDoVao: caixaDoVao, requadro: requadro, soleira: soleira, quinas: quinas, montar: montar };
  global.VaoPrevia3d = VaoPrevia3d;
  if (typeof module !== "undefined" && module.exports) module.exports = VaoPrevia3d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
