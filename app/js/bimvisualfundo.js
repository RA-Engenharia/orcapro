/* =====================================================================
 * bimvisualfundo.js — O FUNDO PINTADO DA VISTA (cor, material, vidro e sombra de sol) dos MODELOS DE VISTA PRONTOS
 * (js/bimvisual.js). ES5; a conta da luz e do enquadramento é pura (Node: tools/test-bimvisual.js), o desenho usa a placa.
 *
 * Por que existe (29/12/2026, pedido do Rogério com duas imagens de corte: "quero visualizar a tela também nesse estilo"): o corte em
 * linha não tem cor de parede, de piso nem sombra. Em vez de inventar uma mancha 2D, aqui a PRÓPRIA cena do modelo é fotografada de
 * frente, sem perspectiva, na mesma moldura do desenho em linha (BIM.vista2d devolve `quadro`), e vai por BAIXO das linhas.
 *
 * ⚠ NADA DA CENA É TOCADO: nem material, nem luz, nem visibilidade. As malhas entram por cópia leve (a mesma geometria, outra malha)
 *   numa cena só daqui. O Realista, o raio-X e a seleção da pessoa continuam como estavam, mesmo se der erro no meio.
 * ⚠ A SOMBRA É CORTADA JUNTO COM O MODELO: o plano de corte entra em cada material (clippingPlanes + clipShadows). Com o plano geral do
 *   renderer a metade que foi retirada continuava fazendo sombra, e o cômodo cortado saía inteiro no escuro.
 * ⚠ A COR É A DO MATERIAL COMO SE VÊ (sRGB), sem a curva de tom do 3D: o bege cadastrado sai bege no papel. Por isso a conta de luz aqui
 *   é feita direto em sRGB (cor × claridade), como tinta de desenho, e não como fotografia.
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function lim(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rgb(hex) { var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex || "")); return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : null; }
  function paraVer(c) { return c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; }   /* linear → como se vê */

  /* ------------------------------------------------------------ PURO */
  /* de onde vem o sol, na base da vista: [para a direita, para cima, para quem olha]. O padrão é o do desenho de arquitetura: do alto, à
     esquerda e à frente, 45° nos três sentidos — a sombra cai para baixo e para a direita, e o tamanho dela mede a profundidade */
  function rumoDaLuz(luz) {
    luz = luz || {};
    var x = luz.lado === "dir" ? 1 : -1, y = num(luz.alto, 1), f = num(luz.frente, 1), t = num(luz.abre, 1) * x, L = Math.sqrt(t * t + y * y + f * f) || 1;
    return [t / L, y / L, f / L];
  }
  /* a janela do desenho (x para a direita, y para baixo, metros) em pixels da foto: mm de papel → resolução pedida, no teto da placa */
  function resolucao(jan, escala, dpi, teto) {
    var w = Math.max(0.01, jan.x1 - jan.x0), h = Math.max(0.01, jan.y1 - jan.y0), ppm = (1000 / Math.max(1, num(escala, 50))) / 25.4 * num(dpi, 170);
    var T = num(teto, 4096), k = Math.min(1, T / (Math.max(w, h) * ppm)); ppm *= k;
    var area = w * h * ppm * ppm; if (area > 12e6) ppm *= Math.sqrt(12e6 / area);   /* 12 milhões de pontos: um A1 inteiro ainda cabe na memória do celular */
    return { ppm: ppm, W: Math.max(8, Math.round(w * ppm)), H: Math.max(8, Math.round(h * ppm)) };
  }
  /* o grupo da peça na paleta do modelo de vista: pelo nome do material e pelo tipo IFC. Água e planta primeiro: a piscina é "laje" e a palmeira é "peça genérica" no modelo */
  var RE = {
    vidro: /vidro|glass|espelho|box de banho/i, agua: /^[aá]gua|[aá]gua da piscina|espelho d.[aá]gua/i,
    planta: /folha|folhagem|flor|grama|gramado|tronco|caule|palmeira|arbusto|cerca viva|planta|vegeta|casca de|galho|jardim|hera|leaf|grass/i,
    madeira: /madeira|mdf|ripad|deck|compensado|carvalho|freij|cumaru|wood/i, telha: /telha|metalic|zinco|tile roof/i,
    terra: /^(terra|solo|argila|barro|aterro)(?![a-zç])/i,
    metal: /a[cç]o|alum[ií]nio|metal|inox|ferro|cromad|latão|preto fosco/i
  };
  function grupoDe(tipo, material, classe) {
    var t = String(tipo || "").toUpperCase(), m = String(material || "");
    if (RE.agua.test(m)) return "agua";
    if (/pastilha|mosaico|azulejo|tijolo|bloco/i.test(m)) return "acabamento";   /* a pastilha DE vidro da piscina é revestimento: não se vê através */
    if (classe === "vidro" || RE.vidro.test(m)) return "vidro";
    if (/^IFC(SITE|GEOGRAPHICELEMENT|EARTHWORKS|GEOTECHNICAL)/.test(t)) return "terreno";
    if (RE.terra.test(m)) return "terreno";
    if (RE.planta.test(m)) return "planta";
    if (/^IFCROOF/.test(t) || RE.telha.test(m)) return "telhado";
    if (/^IFC(WALL|CURTAINWALL)/.test(t)) return "parede";
    if (/^IFC(SLAB|COVERING|RAMP|PAVEMENT)/.test(t)) return /^IFCCOVERING/.test(t) ? "acabamento" : "piso";
    if (/^IFC(DOOR|WINDOW|PLATE)/.test(t)) return RE.madeira.test(m) ? "madeira" : "esquadria";
    if (/^IFC(COLUMN|BEAM|FOOTING|PILE|STAIR|MEMBER)/.test(t)) return RE.madeira.test(m) ? "madeira" : "estrutura";
    if (/^IFC(FURNI|SYSTEMFURNI)/.test(t)) return "movel";
    if (/^IFC(SANITARY|FLOWTERMINAL)/.test(t)) return "louca";
    if (RE.madeira.test(m)) return "madeira";   /* peça genérica (brise, ripado): o nome do material é a única pista */
    return "outros";
  }
  /* ---- o 3D do modelo de vista (js/bim.js estLinhaFaces): a cor de cada material pelo grupo das peças que o usam. O mesmo material serve a várias peças (a cor do arquivo IFC é a chave dele): vale o grupo com mais peças */
  /* no 3D a peça inteira aparece: o metal e a madeira do móvel, da porta e da peça genérica têm a cor deles (o caixilho preto divide o material com a cadeira) */
  function refinar3d(g, nome) {
    if (!/^(movel|outros|esquadria|louca)$/.test(g)) return g;
    if (RE.madeira.test(nome)) return "madeira"; if (RE.metal.test(nome) && !/branc/i.test(nome)) return "metal";
    return g === "outros" && /concreto|ciment/i.test(nome) ? "estrutura" : g;
  }
  function gruposDosMateriais(malhas) {
    var votos = {}, out = {}, memo = {};
    (malhas || []).forEach(function (m) {
      var ud = m && m.userData || {}, b = ud.matOrig || (m && m.material), u, tx, nome, ch, g; if (Array.isArray(b)) b = b[0]; if (!b || b.id == null) return;
      u = b.userData || {}; tx = u.tex || null; nome = u.nomeMaterial || (tx && (tx.material || tx.termo)) || b.name || ""; ch = (ud.tipo || "") + "|" + nome + "|" + (tx && tx.classe || "");
      g = memo[ch] || (memo[ch] = SO_LINHA.test(String(ud.tipo || "").toUpperCase()) ? "tubo" : refinar3d(grupoDe(ud.tipo, nome, tx && tx.classe), nome));
      if (g === "outros" && b.transparent && b.opacity < 0.95) g = "vidro";   /* o vidro sem nome chega só como cor transparente */
      var v = votos[b.id] || (votos[b.id] = {}); v[g] = (v[g] || 0) + 1;
      if (!out[b.id] || v[g] > v[out[b.id]]) out[b.id] = g;
    });
    return out;
  }
  /* a cor do grupo: a dele, a das faces, ou null (o branco de sempre). ⚠ Tubo e eletroduto ficam com a cor do sistema: ela é informação */
  /* O TRAÇO POR PEÇA no 3D (30/12/2026). Roteiro do defeito: no Técnico em Cinza toda aresta saía no mesmo preto; a ripa de 5 cm tem três arestas em meia dúzia de pontos da tela, e o painel
     ripado, o caixilho e a palmeira viravam mancha preta. Como no desenho de prancha: parede e laje na linha cheia, porta e janela mais claras, o resto fino. Só no modelo de linha forte
     (contraste acima de 160 com a face); o de linha suave fica como está. null = um traço só */
  function linhas3d(t) {
    if (!t || t.estilo !== "linha") return null;
    var f = t.cores && t.cores.face, L = rgb(t.linha || "#151515"), F = rgb(/^#/.test(f || "") ? f : "#f7f7f7"); if (!L || !F) return null;
    function lum(c) { return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) * 255; }
    function meio(q) { return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round((L[i] + (F[i] - L[i]) * q) * 255).toString(16)).slice(-2); }).join(""); }
    return Math.abs(lum(L) - lum(F)) > 160 ? { forte: meio(0), media: meio(0.3), fina: meio(0.5) } : null;
  }
  function cor3d(cores, grupo) { if (!cores) return null; return grupo === "tubo" ? "material" : cores[grupo] || cores.face || null; }
  /* o que nunca é pintado: tubo, eletroduto e ferro são linha e símbolo no desenho 2D */
  var SO_LINHA = /^IFC(PIPE|DUCT|CABLE|VALVE|FLOW(?!TERMINAL)|JUNCTIONBOX|OUTLET|SWITCHINGDEVICE|INTERCEPTOR|ELECTRICDISTRIBUTION|DISTRIBUTIONCHAMBER|REINFORC|TENDON|GRID|SPACE|OPENING)/;
  /* a saturação e a claridade do grupo: as da ficha, ou as próprias dele em `tom` ({ planta: { satura, clareia } }) — o gramado de foto é forte demais para um desenho */
  function tomDe(fundo, grupo) { var t = ((fundo && fundo.tom) || {})[grupo] || {}; return { satura: num(t.satura, num(fundo && fundo.satura, 1)), clareia: num(t.clareia, num(fundo && fundo.clareia, 0)) }; }
  /* a tinta de um grupo: a paleta do modelo de vista manda; "material" = a cor da peça, com a saturação e a claridade pedidas */
  function tintaDe(fundo, grupo, corVista) {
    var P = (fundo && fundo.paleta) || {}, q = P[grupo], c;
    if (q && rgb(q)) return rgb(q);
    if (fundo && !((fundo.manter || {})[grupo]) && fundo.cor && fundo.cor !== "material") { c = rgb(fundo.cor); if (c) return c; }
    c = corVista || [0.85, 0.85, 0.85];
    var G = tomDe(fundo, grupo), s = G.satura, cl = G.clareia, l = 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
    return c.map(function (v) { v = l + (v - l) * s; return lim(v + (1 - v) * cl, 0, 1); });
  }

  function tomNoMaterial(n, tom) {
    if (tom.satura === 1 && !tom.clareia) return;
    n.onBeforeCompile = function (s) {
      s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\nfloat tomL = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)); diffuseColor.rgb = mix(vec3(tomL), diffuseColor.rgb, " + tom.satura.toFixed(3) + "); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), " + tom.clareia.toFixed(3) + ");");
    };
    n.customProgramCacheKey = function () { return "tom:" + tom.satura.toFixed(3) + ":" + tom.clareia.toFixed(3); };
  }
  /* ------------------------------------------------------------ A FOTO (K = o que o js/bim.js empresta: THREE, renderer, modelRoot, soltos, texturas)
     q = quadro da vista (BIM.vista2d): { dir, up, r, O, n, c, box:[min, max], prof }   jan = janela do desenho em metros   fundo = a ficha (js/bimvisual.js)
     o = { escala, dpi, papel, oculta(userData), chaoY (a altura do terreno, em metros do mundo), aguaCortada (o corte passa pela piscina), mapas: { slug: textura }, jpeg, tela } → { ok, url | tela, x, y, w, h, px } */
  function foto(K, q, jan, fundo, o) {
    o = o || {};
    var T = K.THREE, renderer = K.renderer, t0 = Date.now();
    function V(a) { return new T.Vector3(a[0], a[1], a[2]); }
    var dir = V(q.dir), up = V(q.up), r = V(q.r), O = V(q.O), R = resolucao(jan, o.escala, o.dpi, Math.min(4096, (renderer.capabilities && renderer.capabilities.maxTextureSize) || 4096));
    var plano = new T.Plane(V(q.n), q.c), cena = new T.Scene(), lixo = [], mats = {}, mapas = {}, cx = new T.Box3(), nM = 0;
    var L = rumoDaLuz(fundo.luz), sol = r.clone().multiplyScalar(L[0]).addScaledVector(up, L[1]).addScaledVector(dir, -L[2]).normalize();
    /* no corte e na fachada, debaixo da terra só a água da piscina é pintada: o resto (sapata, arranque de pilar, fundo do lote, caixa de inspeção) é linha, ou não aparece */
    var planoChao = o.chaoY != null && isFinite(o.chaoY) ? new T.Plane(new T.Vector3(0, 1, 0), -o.chaoY + 0.02) : null;
    /* PLANTA: o espelho d'água fica abaixo do fundo da vista (a piscina é escavada). A câmera desce mais 1,2 m (com 3 m a piscina aparecia dentro da planta do 1º pavimento), e um segundo plano segura todo o resto no fundo de sempre */
    var desce = q.dir[1] < -0.9 ? 1.2 : 0, planoFundo = desce ? new T.Plane(dir.clone().negate(), O.dot(dir) + num(q.d0, 0) + num(q.prof, 100)) : null;
    var temSombra = num(fundo.sombra, 0) > 0, amb = 1 - num(fundo.sombra, 0), dSol = num(fundo.sombra, 0) / Math.max(0.2, L[2]);   /* face de frente, no sol = 1 (a cor do material); na sombra = 1 − sombra */

    function mapaDe(tx) {   /* a mesma imagem da biblioteca, lida em sRGB cru: a conta daqui é de tinta */
      var t = tx && o.mapas && o.mapas[tx.slug]; if (!t || !t.image) return null;
      if (!mapas[tx.slug]) { var c = t.clone(); c.encoding = T.LinearEncoding; c.needsUpdate = true; mapas[tx.slug] = c; lixo.push(c); }
      return mapas[tx.slug];
    }
    function material(m) {
      var b = m.userData.matOrig || m.material; if (Array.isArray(b)) b = b[0]; if (!b) return null;
      var ud = b.userData || {}, tx = ud.tex || null, nome = ud.nomeMaterial || (tx && (tx.material || tx.termo)) || b.name || "", g = grupoDe(m.userData.tipo, nome, tx && tx.classe);
      if (g !== "vidro" && g !== "agua" && b.transparent && b.opacity < 0.6 && !tx) g = "vidro";
      if (fundo.esconde && fundo.esconde[g]) return null;
      /* a cor de antes de o estilo do 3D mexer nela (linha oculta deixa tudo branco; textura deixa a tinta da foto) */
      var cl = ud.corLin || (ud._linha && ud._linha.c) || b.color, cv = cl ? [paraVer(cl.r), paraVer(cl.g), paraVer(cl.b)] : [0.85, 0.85, 0.85];
      var usaTx = fundo.textura && (fundo.textura === true || fundo.textura[g]) && !((fundo.paleta || {})[g]) ? tx : null, mp = usaTx && usaTx.slug && K.temUv(m, usaTx) ? mapaDe(usaTx) : null;
      var tinta = tintaDe(fundo, g, cv), op = 1, md = mp && K.media ? K.media(usaTx.slug) : null;
      /* com textura a tinta é só o que falta à foto para chegar na cor do material: o tom do modelo entra no fim, na cor já pronta (`tomNoMaterial`) */
      if (mp && md) tinta = cv.map(function (v, i) { return lim(v / Math.max(0.08, md[i]), 0, 1.7); });
      if (g === "vidro") { var vd = fundo.vidro || {}; tinta = rgb(vd.cor) || [0.82, 0.9, 0.92]; op = num(vd.op, 0.45); mp = null; }
      if (g === "agua" && fundo.agua) { tinta = rgb(fundo.agua.cor) || tinta; op = num(fundo.agua.op, 0.8); }
      var ent = planoChao && (g !== "agua" || !o.aguaCortada);   /* a piscina atrás do plano de corte está dentro da terra: só a que o plano corta aparece */
      var ch = [ent ? 1 : 0, g === "vidro", mp ? usaTx.slug + ":" + g : "", op, tinta.map(function (v) { return Math.round(v * 255); }).join("-")].join("|");
      if (!mats[ch]) {
        var n = new T.MeshLambertMaterial({ side: T.DoubleSide, transparent: op < 1, opacity: op, depthWrite: op >= 1 });
        n.color.setRGB(tinta[0], tinta[1], tinta[2], T.LinearSRGBColorSpace); if (mp) { n.map = mp; tomNoMaterial(n, tomDe(fundo, g)); }
        n.clippingPlanes = ent ? [plano, planoChao] : planoFundo && g !== "agua" ? [plano, planoFundo] : [plano]; n.clipShadows = true; n.toneMapped = false; n.userData.semSombra = op < 1; n.userData.grupo = g;
        mats[ch] = n; lixo.push(n);
      }
      return mats[ch];
    }
    function por(m) {
      if (!m.isMesh || !m.geometry || !m.geometry.attributes || !m.geometry.attributes.position || SO_LINHA.test(String(m.userData.tipo || "").toUpperCase())) return;
      var mt = material(m); if (!mt) return;
      var c = new T.Mesh(m.geometry, mt); c.matrixAutoUpdate = false; c.matrix.copy(m.matrixWorld); c.matrixWorld.copy(m.matrixWorld); c.frustumCulled = false;
      c.castShadow = temSombra && !mt.userData.semSombra; c.receiveShadow = temSombra;
      if (m.geometry.boundingBox == null) m.geometry.computeBoundingBox();
      cx.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); cena.add(c); nM++;
    }
    K.malhas(por, o.oculta || null);
    if (!nM) return { ok: false, erro: "sem peças para pintar" };

    cena.matrixWorldAutoUpdate = true;
    cena.add(new T.AmbientLight(new T.Color().setRGB(1, 1, 1, T.LinearSRGBColorSpace), amb));
    var luz = new T.DirectionalLight(new T.Color().setRGB(1, 1, 1, T.LinearSRGBColorSpace), dSol), ctr = cx.getCenter(new T.Vector3()), raio = cx.getSize(new T.Vector3()).length() / 2 + 1;
    luz.position.copy(ctr).addScaledVector(sol, raio * 2); luz.target.position.copy(ctr); cena.add(luz); cena.add(luz.target);
    if (temSombra) {
      var sc = luz.shadow.camera; luz.castShadow = true; sc.left = -raio; sc.right = raio; sc.top = raio; sc.bottom = -raio; sc.near = 0.1; sc.far = raio * 4; sc.updateProjectionMatrix();
      var ms = Math.min(4096, (renderer.capabilities && renderer.capabilities.maxTextureSize) || 4096); luz.shadow.mapSize.set(ms, ms); luz.shadow.radius = 1.2;
      luz.shadow.normalBias = raio / ms * 6; luz.shadow.bias = -0.0006;
    }
    /* a distância clareia (o que está longe pesa menos), na cor do papel */
    var nb = fundo.neblina; if (nb && nb.ate > 0) { var cn = rgb(nb.cor || o.papel || "#ffffff"); cena.fog = new T.Fog(0, num(nb.de, 0) + 1, num(nb.ate, 30) + 1); cena.fog.color.setRGB(cn[0], cn[1], cn[2], T.LinearSRGBColorSpace); }

    var xm = (jan.x0 + jan.x1) / 2, ym = -(jan.y0 + jan.y1) / 2, w2 = (jan.x1 - jan.x0) / 2, h2 = (jan.y1 - jan.y0) / 2;
    var cam = new T.OrthographicCamera(-w2, w2, h2, -h2, 0.01, 1 + num(q.prof, 100) + desce);
    cam.position.copy(O).addScaledVector(r, xm).addScaledVector(up, ym).addScaledVector(dir, num(q.d0, 0) - 1); cam.up.copy(up); cam.lookAt(cam.position.clone().add(dir)); cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);

    var bk = { clip: renderer.clippingPlanes, loc: renderer.localClippingEnabled, tm: renderer.toneMapping, ac: renderer.autoClear, cor: renderer.getClearColor(new T.Color()).clone(), al: renderer.getClearAlpha(), rt: renderer.getRenderTarget(), se: renderer.shadowMap.enabled, tp: renderer.shadowMap.type, au: renderer.shadowMap.autoUpdate };
    var rt = null, buf = null;
    try {
      rt = new T.WebGLRenderTarget(R.W, R.H, { depthBuffer: true, stencilBuffer: true, samples: 4 });   /* ⚠ sem o estêncil a profundidade cai para 16 bits, e a tinta (3 mm à frente do bloco) sai riscada */
      renderer.clippingPlanes = []; renderer.localClippingEnabled = true; renderer.toneMapping = T.NoToneMapping; renderer.autoClear = true;
      renderer.shadowMap.enabled = temSombra; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = true;
      renderer.setRenderTarget(rt); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(cena, cam);
      buf = new Uint8Array(R.W * R.H * 4); renderer.readRenderTargetPixels(rt, 0, 0, R.W, R.H, buf);
    } finally {
      renderer.setRenderTarget(bk.rt); renderer.clippingPlanes = bk.clip; renderer.localClippingEnabled = bk.loc; renderer.toneMapping = bk.tm; renderer.autoClear = bk.ac; renderer.setClearColor(bk.cor, bk.al);
      renderer.shadowMap.enabled = bk.se; renderer.shadowMap.type = bk.tp; renderer.shadowMap.autoUpdate = bk.au;
      if (rt) rt.dispose(); if (luz.shadow && luz.shadow.map) luz.shadow.map.dispose(); if (luz.dispose) luz.dispose();
      lixo.forEach(function (x) { try { x.dispose(); } catch (e) { /* já solto */ } });
    }
    var cv = global.document.createElement("canvas"); cv.width = R.W; cv.height = R.H;
    var g = cv.getContext("2d"), im = g.createImageData(R.W, R.H), D = im.data, y, x, a, b, al, pp = rgb(o.papel || "#ffffff") || [1, 1, 1], cheio = !!o.jpeg;
    for (y = 0; y < R.H; y++) {
      a = (R.H - 1 - y) * R.W * 4; b = y * R.W * 4;   /* a placa lê de baixo para cima */
      for (x = 0; x < R.W; x++, a += 4, b += 4) {
        al = buf[a + 3] / 255;
        if (cheio) { D[b] = buf[a] + pp[0] * 255 * (1 - al); D[b + 1] = buf[a + 1] + pp[1] * 255 * (1 - al); D[b + 2] = buf[a + 2] + pp[2] * 255 * (1 - al); D[b + 3] = 255; }
        else if (al > 0) { D[b] = buf[a] / al; D[b + 1] = buf[a + 1] / al; D[b + 2] = buf[a + 2] / al; D[b + 3] = buf[a + 3]; }
      }
    }
    g.putImageData(im, 0, 0);
    if (o.tela) return { ok: true, tela: cv, x: jan.x0, y: jan.y0, w: jan.x1 - jan.x0, h: jan.y1 - jan.y0, px: [R.W, R.H], malhas: nM, materiais: Object.keys(mats).length, ms: Date.now() - t0 };
    var url = cheio ? cv.toDataURL("image/jpeg", 0.9) : cv.toDataURL("image/png");
    return { ok: true, url: url, x: jan.x0, y: jan.y0, w: jan.x1 - jan.x0, h: jan.y1 - jan.y0, px: [R.W, R.H], malhas: nM, materiais: Object.keys(mats).length, ms: Date.now() - t0 };
  }

  var BimVisualFundo = { rumoDaLuz: rumoDaLuz, resolucao: resolucao, grupoDe: grupoDe, gruposDosMateriais: gruposDosMateriais, cor3d: cor3d, linhas3d: linhas3d, tomDe: tomDe, tintaDe: tintaDe, foto: foto };
  global.BimVisualFundo = BimVisualFundo;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVisualFundo;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
