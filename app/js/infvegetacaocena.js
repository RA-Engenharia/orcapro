/* =====================================================================
 * infvegetacaocena.js — A VEGETAÇÃO 3D NA CENA AÉREA (NativBIM Infra, INF-R2 rodada 3, 06/12/2026): árvores do cerrado com galhos, casca, cartões de folha com alfa, impostores assados do próprio
 * modelo e a transição entre os níveis por dither. Motor puro (onde nasce árvore, espécie, tamanho) = js/infvegetacao.js; a malha das espécies = js/infarvoresmodelo.js (ES module, EZ-Tree MIT);
 * a folha desenhada em código = js/infarvorestex.js; casca = Poly Haven bark_brown_02 (CC0). Este arquivo só PÕE isso no three.js r150 do visualizador (js/bim.js, icEntornoLivre). ES5, sem import.
 *
 * OS 3 NÍVEIS (distância 3D da câmera ao meio da árvore, em m — o perfil baixa/média/alta muda os números, não a regra):
 *   0 COMPLETA  galhos + cartões de folha com alfa (casca PBR com normal map; folha com normal map desenhado). Luz da cena, normal ESFÉRICA da copa (a copa lê como volume, não como cartões soltos),
 *               OCLUSÃO AMBIENTE barata (mais escura por dentro da copa: distância ao centro da copa), TRANSLUCÊNCIA (luz que atravessa a folha quando o sol está atrás), variação de matiz/brilho por árvore.
 *   1 LEVE      os mesmos galhos sem os gravetos e metade dos cartões, 1,45× maiores (js/infarvoresmodelo.js): a faixa de 45 a 130 m, onde ninguém conta folha mas a silhueta precisa bater.
 *   2 IMPOSTOR  um cartão voltado para a câmera com 8 azimutes × 3 elevações ASSADOS do modelo completo (atlas por espécie, assado na própria placa, com a luz e o céu da cena): a vista de cima
 *               e a lateral são diferentes de verdade, e a emenda com o nível leve é um DITHER (ruído de gradiente intercalado) — nenhum salto. Além de dMedio só a foto de satélite.
 *   Sombra: uma mancha escura macia sob cada árvore (a foto é desenhada sem luz; sombra de verdade nela pediria uma segunda luz com sombra em TODA a cena e o BIM inteiro pagaria).
 * ⚠ ÁRVORE NO CHÃO CERTO: o tronco afunda 0,25 m abaixo da cota do relevo (a malha de cada nível é de 4 a 25 m e o campo é bicúbico: sem isso a base flutuaria nas concavidades).
 * ⚠ COR: o verde saturado era a "cor de videogame". A folha nasce em verde-oliva (js/infarvorestex.js) e a ESTAÇÃO muda o tom (chuva: verde-oliva; seca: amarelado e com falhas de folha nas decíduas),
 *   a pessoa ainda tinge pela "cor da folhagem". Trocar estação ou cor RE-ASSA os impostores (milissegundos), senão o impostor mostraria a estação errada.
 * ⚠ O ES module das espécies chega depois dos scripts clássicos: até ele chegar a cena não desenha árvore (estado().modelo = false) e tenta de novo a cada quadro; se ele falhar, estado().modeloErro diz.
 * ⚠ ESTADO LEMBRADO: ligado/desligado, qualidade, estação e floração em localStorage "orcapro:inf:vegetacao" (por aparelho: qualidade é da máquina).
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro:inf:vegetacao";
  var COR_PADRAO = "#5a7a38";   // a tinta neutra: a cor da pessoa tinge pela razão cor / COR_PADRAO (padrão = nenhuma tinta)
  var CAP = { completa: 360, leve: 1500, impostor: 22000 };   // alocação POR ESPÉCIE (a qualidade "alta"); as outras só usam menos
  var SINK = 0.25;                            // m — tronco abaixo da cota do relevo
  var NAZ = 8, NEL = 3, TILE = 128, ELEV = [8, 38, 72];   // impostor: azimutes, elevações (graus acima do horizonte) e lado de cada vista em pixels
  var IMP_BRILHO = 1.0;                       // calibrado no print: o impostor assado já traz a luz; este fator só acerta a emenda com o nível leve
  var SOL = (function () { var v = [-0.45, 0.45, 0.77], l = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); return [v[0] / l, v[1] / l, v[2] / l]; })();   // o MESMO sol de infEntornoLivre.malhaNivel (para o motor: x leste, y norte)
  var IDS = ["pequi", "ipe", "jatoba", "galeria", "eucalipto", "cerrado", "ipeflor"];   // 0–5 = espécies do motor (índice `esp`); 6 = ipê florido (mesma malha do 1, cartão de flor)
  var MALHA = [0, 1, 2, 3, 4, 5, 1];            // qual malha cada família usa
  /* estação: multiplicador do tom da folha e fração de falhas (tufos sem folha) por família — [chuva, seca] */
  var TINTA = [
    [[1.00, 1.00, 0.96], [1.10, 0.93, 0.72]], [[1.00, 1.00, 0.96], [1.24, 0.92, 0.52]], [[1.00, 1.00, 1.00], [1.18, 0.92, 0.58]], [[1.00, 1.00, 1.00], [1.03, 0.98, 0.84]],
    [[1.00, 1.00, 1.00], [1.04, 0.97, 0.90]], [[0.84, 0.88, 0.82], [0.98, 0.84, 0.58]], [[1, 1, 1], [1, 1, 1]]
  ];
  var PERDA = [[0.00, 0.20], [0.00, 0.58], [0.00, 0.52], [0.00, 0.06], [0.00, 0.08], [0.00, 0.24], [0.0, 0.0]];
  function IV() { return global.InfVegetacao || null; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerPref() { try { var j = JSON.parse(global.localStorage.getItem(CHAVE) || "null"); return j && typeof j === "object" ? j : {}; } catch (e) { return {}; } }
  function gravarPref(p) { try { var a = lerPref(); Object.keys(p).forEach(function (k) { a[k] = p[k]; }); global.localStorage.setItem(CHAVE, JSON.stringify(a)); } catch (e) {} }
  /* a qualidade de partida pela classe da máquina (js/bimdesempenho.js): forte → alta, média → média, leve → baixa; a escolha da pessoa vale mais */
  function perfilPadrao() {
    var p = lerPref(); if (p.perfil === "baixa" || p.perfil === "media" || p.perfil === "alta") return p.perfil;
    try { var c = global.BimDesempenho && global.BimDesempenho.perfilDaMaquina ? global.BimDesempenho.perfilDaMaquina().classe : ""; return c === "forte" ? "alta" : (c === "leve" ? "baixa" : "media"); } catch (e) { return "media"; }
  }
  /* a estação: "auto" segue o mês (outubro a abril = chuva do cerrado; maio a setembro = seca) */
  function estacaoDe(pref, mes) { if (pref === "chuva" || pref === "seca") return pref; var m = mes == null ? new Date().getMonth() : mes; return (m >= 9 || m <= 3) ? "chuva" : "seca"; }
  function nowMs() { return (global.performance && global.performance.now) ? global.performance.now() : Date.now(); }

  /* ------------------------------------------------------------ sombra (mancha macia) */
  function texSombra(doc, T) {
    var cv = doc.createElement("canvas"); cv.width = cv.height = 64; var g = cv.getContext("2d"), gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, "rgba(8,14,6,0.62)"); gr.addColorStop(0.55, "rgba(8,14,6,0.36)"); gr.addColorStop(1, "rgba(8,14,6,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    var tx = new T.CanvasTexture(cv); tx.generateMipmaps = true; tx.minFilter = T.LinearMipmapLinearFilter; tx.needsUpdate = true; return tx;
  }

  /* ------------------------------------------------------------ GLSL compartilhado pelos materiais das árvores */
  /* dither entre os níveis: s0 sobe de 0 a 1 em volta de uB0 (completa → leve) e s1 em volta de uB1 (leve → impostor). Os três papéis (ROL 0, 1, 2) são COMPLEMENTARES: para qualquer ruído n,
     exatamente um deles desenha. ROL 3 = assado (sem dither). */
  var GLSL_DITHER = [
    "uniform float uB0; uniform float uB1; uniform float uW0; uniform float uW1;",
    "varying float vDist;",
    "float vegIgn(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }",
    "bool vegVisivel(){",
    "#if ROL == 3", "  return true;", "#else",
    "  float n = vegIgn(gl_FragCoord.xy); float s0 = smoothstep(uB0 - uW0, uB0 + uW0, vDist); float s1 = smoothstep(uB1 - uW1, uB1 + uW1, vDist);",
    "#if ROL == 0", "  return n >= s0;", "#elif ROL == 1", "  return n < s0 && n >= s1;", "#else", "  return n < s1;", "#endif", "#endif", "}"
  ].join("\n");

  /* ------------------------------------------------------------ o sistema */
  function montar(cena) {
    var T = cena && cena.THREE, grupo = cena && cena.grupo, camera = cena && cena.camera, V = IV();
    if (!T || !grupo || !camera || !V) return { ok: false, motivo: "faltam o THREE, o grupo ou o motor da vegetação" };
    var doc = cena.documento || global.document, cenaRaiz = cena.scene || null;
    function rendDe() { return cena.rendererDe ? cena.rendererDe() : (cena.renderer || null); }
    var pref0 = lerPref();
    var S = { T: T, grupo: grupo, camera: camera, motor: null, perfil: V.perfil(perfilPadrao()), ligado: pref0.ligado !== false, cache: {}, nCache: 0, pend: false, tAtual: 0, camAnt: null, fwdAnt: null, forcar: true,
      estPref: pref0.estacao === "chuva" || pref0.estacao === "seca" ? pref0.estacao : "auto", flor: pref0.floracao === true, modelo: false, modeloErro: null, bakeOk: false, nBake: 0,
      stats: { completa: 0, leve: 0, impostor: 0, candidatos: 0, ms: 0, atualizacoes: 0, plantadas: 0, celulas: 0, geradas: 0, triangulos: 0 }, corHex: COR_PADRAO, botao: null };
    S.estacao = estacaoDe(S.estPref);
    var raiz = new T.Group(); raiz.name = "entorno-livre-vegetacao"; raiz.matrixAutoUpdate = true; grupo.add(raiz); S.raiz = raiz;
    var sombraTx = texSombra(doc, T), geos = [], mats = [], texs = [sombraTx], meshes = {};
    var tmpC = new T.Color(), frustum = new T.Frustum(), pm = new T.Matrix4(), cand = { cel: new Int32Array(140000), idx: new Int32Array(140000), d: new Float32Array(140000), k: new Float32Array(140000) };
    /* uniformes COMPARTILHADOS (um objeto por valor: os materiais de todas as espécies apontam para eles) */
    var UG = { uB0: { value: 40 }, uB1: { value: 120 }, uW0: { value: 7 }, uW1: { value: 18 } };
    var FAM = IDS.map(function (id, f) { return { id: id, tint: { value: new T.Vector3(1, 1, 1) }, perda: { value: 0 }, crown: { value: new T.Vector4(0, 0.5, 0, 0.4) }, crownH: { value: 0.25 }, ao: { value: 0.42 }, br: { value: 1 }, trans: { value: 0.22 }, hs: { value: 0.6 }, atlas: { value: null }, mod: null, R: 0.4, tinta: [1, 1, 1] }; });
    S.fam = FAM;
    var barkTex = { map: null, normal: null, rough: null, n: 0 };

    /* o tom de uma família agora = estação × tinta da pessoa */
    function tingir() {
      var cc = tmpC.set(S.corHex), nn = tmpC.set(COR_PADRAO), ne = [nn.r, nn.g, nn.b]; cc = new T.Color(S.corHex);
      var rz = [clamp(cc.r / Math.max(0.001, ne[0]), 0.5, 1.7), clamp(cc.g / Math.max(0.001, ne[1]), 0.5, 1.7), clamp(cc.b / Math.max(0.001, ne[2]), 0.5, 1.7)], es = S.estacao === "seca" ? 1 : 0;
      FAM.forEach(function (F, f) { var t = TINTA[f][es]; F.tint.value.set(t[0] * rz[0], t[1] * rz[1], t[2] * rz[2]); F.perda.value = PERDA[f][es]; });
    }

    /* ------------------------------------------------ materiais */
    function patchArvore(mat, tipo, f, papel, assar) {
      mat.defines = mat.defines || {}; mat.defines.ROL = assar ? 3 : papel; if (assar) mat.defines.BAKE = 1;
      mat.customProgramCacheKey = function () { return "infveg-" + tipo + "-" + (assar ? "b" : papel); };
      var F = FAM[f];
      mat.onBeforeCompile = function (sh) {
        sh.uniforms.uB0 = UG.uB0; sh.uniforms.uB1 = UG.uB1; sh.uniforms.uW0 = UG.uW0; sh.uniforms.uW1 = UG.uW1;
        sh.uniforms.uCrown = F.crown; sh.uniforms.uCrownH = F.crownH; sh.uniforms.uTint = F.tint; sh.uniforms.uPerda = F.perda; sh.uniforms.uAo = F.ao; sh.uniforms.uBr = F.br; sh.uniforms.uTrans = F.trans;
        var folha = tipo === "folha";
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nuniform vec4 uCrown; uniform float uCrownH;\nvarying vec3 vRnd; varying vec3 vLoc; varying float vDist;\n#ifndef BAKE\nattribute vec3 aRnd;\n#endif")
          .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLoc = position;\n#ifdef BAKE\nvRnd = vec3(0.5);\n#else\nvRnd = aRnd;\n#endif\n#ifdef USE_INSTANCING\nvec3 vegWc = (modelMatrix * (instanceMatrix * vec4(0.0, 0.5, 0.0, 1.0))).xyz;\n#else\nvec3 vegWc = (modelMatrix * vec4(0.0, 0.5, 0.0, 1.0)).xyz;\n#endif\nvDist = distance(vegWc, cameraPosition);");
        if (folha) sh.vertexShader = sh.vertexShader.replace("#include <beginnormal_vertex>", "vec3 objectNormal = vec3( normal );\n{ vec3 vegCe = (position - uCrown.xyz) / vec3(uCrown.w, uCrownH, uCrown.w); objectNormal = normalize(mix(objectNormal, normalize(vegCe), 0.72)); }");
        var fc = "#include <common>\nuniform vec3 uTint; uniform float uPerda; uniform vec4 uCrown; uniform float uCrownH; uniform float uAo; uniform float uBr; uniform float uTrans;\nvarying vec3 vRnd; varying vec3 vLoc;\n" + GLSL_DITHER +
          "\nfloat vegH3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }";
        sh.fragmentShader = sh.fragmentShader.replace("#include <common>", fc).replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nif (!vegVisivel()) discard;");
        if (folha) {
          sh.fragmentShader = sh.fragmentShader
            .replace("#include <map_fragment>", "#include <map_fragment>\nfloat vegRn = length((vLoc - uCrown.xyz) / vec3(uCrown.w, uCrownH, uCrown.w));\nfloat vegAo = mix(uAo, 1.0, smoothstep(0.10, 1.05, vegRn));\nif (vegH3(floor(vLoc * 9.0) + 3.7) < uPerda) discard;\nfloat vegBr = 0.50 + 0.26 * vRnd.x; float vegHs = (vRnd.y - 0.5) * 0.24;\ndiffuseColor.rgb *= vec3(1.0 + vegHs, 1.0, 1.0 - vegHs * 1.4) * vegBr * uBr * uTint * vegAo;")
            .replace("#include <alphatest_fragment>", "{ float vegAw = max(fwidth(diffuseColor.a), 0.22); diffuseColor.a = clamp((diffuseColor.a - 0.5) / vegAw + 0.5, 0.0, 1.0); if (diffuseColor.a < 0.02) discard; }")
            .replace("#include <normal_fragment_begin>", T.ShaderChunk.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0", "1.0"))
            .replace("#include <output_fragment>", "gl_FragColor = vec4( outgoingLight, diffuseColor.a );")
            .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n#if NUM_DIR_LIGHTS > 0\n{ vec3 vegLd = directionalLights[0].direction; float vegTr = pow(clamp(dot(-vegLd, geometry.viewDir), 0.0, 1.0), 2.0) * uTrans * (0.35 + 0.65 * smoothstep(0.1, 0.9, vegAo)); reflectedLight.directDiffuse += directionalLights[0].color * diffuseColor.rgb * vec3(1.0, 0.98, 0.7) * vegTr; }\n#endif");
        } else {
          sh.fragmentShader = sh.fragmentShader.replace("#include <map_fragment>", "#include <map_fragment>\ndiffuseColor.rgb *= 0.86 + 0.28 * vRnd.x;");
          if (assar) sh.fragmentShader = sh.fragmentShader.replace("#include <output_fragment>", "gl_FragColor = vec4( outgoingLight, 1.0 );");
        }
      };
      return mat;
    }
    /* tinta que MULTIPLICA a casca Poly Haven (já marrom): pequi e cerrado escuros e retorcidos, ipê e jatobá médios, galeria escura e úmida, eucalipto de fuste claro */
    var NUCLEO_COR = [0x2a3a1b, 0x2a3c1c, 0x22331a, 0x1d2c16, 0x34402a, 0x2f3d1d, 0x2a3c1c];   // verde-oliva quase preto, um por família (ordem de IDS)
    var NUCLEO_R = 0.40, NUCLEO_H = 0.36;   // fração do raio e da meia-altura da copa que o núcleo ocupa
    var CASCA = { pequi: 0x8a7258, ipe: 0x9c8e7a, jatoba: 0x907a60, galeria: 0x756652, eucalipto: 0xdad2c0, cerrado: 0x65503c, ipeflor: 0x9c8e7a };
    function matCasca(f, papel, assar) {
      var m = new T.MeshStandardMaterial({ color: CASCA[IDS[f]], map: barkTex.map, normalMap: barkTex.normal, roughnessMap: barkTex.rough, roughness: 1.0, metalness: 0, envMapIntensity: 0.5 });
      return patchArvore(m, "casca", f, papel, assar);
    }
    function matFolha(f, papel, assar) {
      var m = new T.MeshStandardMaterial({ color: 0xffffff, map: FAM[f].texF.map, normalMap: FAM[f].texF.normal, normalScale: new T.Vector2(0.25, 0.25), roughness: 0.95, metalness: 0, envMapIntensity: 0.45, side: T.DoubleSide });
      try { if (!assar) m.alphaToCoverage = true; } catch (e) {}
      return patchArvore(m, "folha", f, papel, assar);
    }
    function nucleoGeo(f, rnd) {
      var F = FAM[f], g0 = new T.IcosahedronGeometry(1, 1), p = g0.attributes.position.array, q = new Float32Array(p.length), nn = new Float32Array(p.length), i;
      var rx = F.R * NUCLEO_R, ry = F.mod.ch * NUCLEO_H;
      for (i = 0; i < p.length; i += 3) { var ux = p[i], uy = p[i + 1], uz = p[i + 2], l = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1; q[i] = F.mod.cx + ux * rx; q[i + 1] = F.mod.cy - 0.12 * F.mod.ch + uy * ry; q[i + 2] = F.mod.cz + uz * rx; nn[i] = ux / l; nn[i + 1] = uy / l; nn[i + 2] = uz / l; }
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(q, 3)); g.setAttribute("normal", new T.BufferAttribute(nn, 3)); g.setAttribute("uv", new T.BufferAttribute(new Float32Array((p.length / 3) * 2), 2));
      if (g0.index) g.setIndex(g0.index); if (rnd) g.setAttribute("aRnd", rnd); g.computeBoundingSphere(); geos.push(g); g0.dispose(); return g;
    }
    function matNucleo(f, papel, assar) {
      var m = new T.MeshStandardMaterial({ color: NUCLEO_COR[f], roughness: 1.0, metalness: 0, envMapIntensity: 0.3 });
      return patchArvore(m, "casca", f, papel, assar);
    }
    function geoDe(m, rnd) {
      var g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(m.pos, 3)); g.setAttribute("normal", new T.BufferAttribute(m.nor, 3)); g.setAttribute("uv", new T.BufferAttribute(m.uv, 2));
      g.setIndex(new T.BufferAttribute(m.idx, 1)); if (rnd) g.setAttribute("aRnd", rnd); g.computeBoundingSphere(); geos.push(g); return g;
    }
    function carregarCasca(fn) {
      var L = new T.TextureLoader(), base = "img/texturas/entorno/casca/", feitos = 0;
      function um(arq, chave, srgb) { L.load(base + arq, function (tx) { tx.wrapS = tx.wrapT = T.RepeatWrapping; tx.repeat.set(2, 6); try { tx.anisotropy = 4; } catch (e) {} if (srgb && T.sRGBEncoding !== undefined) tx.encoding = T.sRGBEncoding; barkTex[chave] = tx; texs.push(tx); if (++feitos === 3) fn(); }, undefined, function () { if (++feitos === 3) fn(); }); }
      um("cor.jpg", "map", true); um("normal.jpg", "normal", false); um("rugosidade.jpg", "rough", false);
    }

    /* ------------------------------------------------ as malhas, instanciadas por família e por nível */
    var inst = [];   // por família: { casca:[c0,c1], folha:[f0,f1], imp, mat..., rnd:[a0,a1,aI] }
    function nova(geo, mat, cap, nome, matriz) {
      var m = new T.InstancedMesh(geo, mat, cap); m.count = 0; m.frustumCulled = false; m.name = nome; m.castShadow = false; m.receiveShadow = false; m.renderOrder = 6; m.raycast = function () {};
      m.userData.semPick = true; m.userData.vegetacao = true; m.visible = false;
      if (matriz) { m.instanceMatrix = matriz; }
      raiz.add(m); mats.push(mat); return m;
    }
    function montarModelo() {
      var M = global.InfArvoresModelo, TX = global.InfArvoresTex; if (!M || !TX || !M.gerar) return false;
      try {
        IDS.forEach(function (id, f) {
          var mod = M.gerar(IDS[MALHA[f]]), F = FAM[f]; F.mod = mod; F.R = mod.R;
          F.crown.value.set(mod.cx, mod.cy, mod.cz, Math.max(0.12, mod.R * 1.05)); F.crownH.value = Math.max(0.12, mod.ch * 1.1); F.hs.value = Math.max(0.6, (mod.R + 0.07) * 1.12);
          F.texF = TX.folha(doc, T, id); texs.push(F.texF.map, F.texF.normal);
          F.ao.value = id === "eucalipto" ? 0.50 : (id === "cerrado" ? 0.42 : 0.38);
          F.br.value = id === "cerrado" ? 0.74 : (id === "pequi" ? 0.88 : 1);   // rodada 4: o arbusto baixo não tem copa que o sombreie por dentro — toda a casca da folha pega sol e saía clara; 26% menos brilho a iguala às árvores
        });
        FAM.forEach(function (F, f) {
          var mod = F.mod, rnds = [new T.InstancedBufferAttribute(new Float32Array(CAP.completa * 3), 3), new T.InstancedBufferAttribute(new Float32Array(CAP.leve * 3), 3), new T.InstancedBufferAttribute(new Float32Array(CAP.impostor * 3), 3)];
          var I = { f: f, rnd: rnds, casca: [], folha: [], nucleo: [], assar: null };
          [0, 1].forEach(function (nv) {
            var cap = nv === 0 ? CAP.completa : CAP.leve, mb = nv === 0 ? mod.b : mod.b1, ml = nv === 0 ? mod.l : mod.l1;
            var c = nova(geoDe(mb, rnds[nv]), matCasca(f, nv, false), cap, "entorno-livre-vegetacao-casca-" + IDS[f] + "-" + nv);
            var fo = nova(geoDe(ml, rnds[nv]), matFolha(f, nv, false), cap, "entorno-livre-vegetacao-folha-" + IDS[f] + "-" + nv, c.instanceMatrix);
            I.casca.push(c); I.folha.push(fo);
            /* o NÚCLEO da copa: um elipsoide escuro e baixo (80 triângulos) dentro dela, no mesmo lugar da árvore. Onde os cartões de folha deixam vão, quem aparece é o interior sombreado da copa — não o céu —, e é ele que
               faz a copa "ler" como massa (e o impostor assado, sólido). Sem alfa, sem luz própria além do tom escuro. */
            var nu = nova(nucleoGeo(f, rnds[nv]), matNucleo(f, nv, false), cap, "entorno-livre-vegetacao-nucleo-" + IDS[f] + "-" + nv, c.instanceMatrix); I.nucleo.push(nu);
          });
          /* o impostor: um quadrado 1 × 1 centrado (o vértice shader o orienta e o escala) */
          var gq = new T.PlaneGeometry(1, 1); gq.setAttribute("aRnd", rnds[2]); geos.push(gq);
          I.imp = nova(gq, matImpostor(f), CAP.impostor, "entorno-livre-vegetacao-impostor-" + IDS[f], null);
          inst.push(I);
        });
        S.modelo = true; return true;
      } catch (e) { S.modeloErro = String(e && e.message || e); return false; }
    }

    /* ------------------------------------------------ o impostor (8 azimutes × 3 elevações assados) */
    function matImpostor(f) {
      var F = FAM[f];
      var u = T.UniformsUtils.merge([T.UniformsLib.fog, { uAtlas: { value: null }, uHs: F.hs, uBrilho: { value: IMP_BRILHO }, uTint: F.tint }]);
      u.uB0 = UG.uB0; u.uB1 = UG.uB1; u.uW0 = UG.uW0; u.uW1 = UG.uW1;
      var vs = [
        "uniform float uHs; attribute vec3 aRnd; varying vec2 vUv; varying vec4 vTile; varying vec2 vPeso; varying vec3 vRnd; varying float vDist;",
        "#include <fog_pars_vertex>",
        "void main(){",
        "  mat4 Mi = modelMatrix * instanceMatrix; vec3 ctr = (Mi * vec4(0.0, 0.5, 0.0, 1.0)).xyz; float sx = length(Mi[0].xyz), sy = length(Mi[1].xyz);",
        "  vec3 dir = cameraPosition - ctr; float dd = length(dir); dir /= max(dd, 0.001); vDist = dd;",
        "  float ph = atan(dir.x, dir.z); float el = asin(clamp(dir.y, -1.0, 1.0));",
        "  vec3 rt = vec3(cos(ph), 0.0, -sin(ph)); vec3 up = normalize(cross(dir, rt));",
        "  vec3 p = ctr + rt * (position.x * 2.0 * uHs * sx) + up * (position.y * 2.0 * uHs * sy);",
        "  vec4 mvPosition = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;",
        "  vUv = position.xy + 0.5; vRnd = aRnd;",
        "  float fa = ph / 0.78539816; if (fa < 0.0) fa += 8.0; float a0 = floor(fa); float wa = fa - a0; float a1 = mod(a0 + 1.0, 8.0);",
        "  float e = degrees(el); float i0 = 0.0; float i1 = 1.0; float we = 0.0;",
        "  if (e < " + ELEV[1] + ".0) { we = clamp((e - " + ELEV[0] + ".0) / " + (ELEV[1] - ELEV[0]) + ".0, 0.0, 1.0); } else { i0 = 1.0; i1 = 2.0; we = clamp((e - " + ELEV[1] + ".0) / " + (ELEV[2] - ELEV[1]) + ".0, 0.0, 1.0); }",
        "  vTile = vec4(a0, a1, i0, i1); vPeso = vec2(wa, we);",
        "#include <fog_vertex>",
        "}"
      ].join("\n");
      var fs = [
        "uniform sampler2D uAtlas; uniform vec3 uTint; uniform float uBrilho;", GLSL_DITHER,
        "varying vec2 vUv; varying vec4 vTile; varying vec2 vPeso; varying vec3 vRnd;",
        "#include <fog_pars_fragment>",
        "vec4 vegTap(float a, float i){ vec2 uv = (vec2(a, i) + clamp(vUv, 0.01, 0.99)) / vec2(8.0, 3.0); vec4 c = texture2D(uAtlas, uv); c.rgb *= c.a; return c; }",
        "void main(){",
        "  if (!vegVisivel()) discard;",
        "  vec4 c = mix(mix(vegTap(vTile.x, vTile.z), vegTap(vTile.y, vTile.z), vPeso.x), mix(vegTap(vTile.x, vTile.w), vegTap(vTile.y, vTile.w), vPeso.x), vPeso.y);",
        "  float a = clamp((c.a - 0.20) / 0.30, 0.0, 1.0); if (a < 0.02) discard;",   // limiar BAIXO de propósito: o mipmap da placa dilui as frestas entre folhas em alfa parcial; com 0,5 a copa de longe virava renda furada
        "  vec3 col = c.rgb / max(c.a, 0.001);",
        "  float br = 0.80 + 0.40 * vRnd.x; float hs = (vRnd.y - 0.5) * 0.24;",
        "  col *= vec3(1.0 + hs, 1.0, 1.0 - hs * 1.4) * br * uBrilho;",
        "  gl_FragColor = vec4(col, a);",
        "#include <tonemapping_fragment>", "#include <encodings_fragment>", "#include <fog_fragment>",
        "}"
      ].join("\n");
      var m = new T.ShaderMaterial({ uniforms: u, vertexShader: vs, fragmentShader: fs, fog: true, side: T.DoubleSide });
      m.defines = { ROL: 2 }; m.customProgramCacheKey = function () { return "infveg-imp"; };
      try { m.alphaToCoverage = true; } catch (e) {}
      FAM[f].impMat = m; return m;
    }
    /* assa as 24 vistas de cada família com a luz e o céu da cena e os tons de agora */
    function assar() {
      var rend = rendDe(); if (!S.modelo || !rend || !barkTex.map) return false;
      var t0 = nowMs();
      var prev = { rt: rend.getRenderTarget(), tm: rend.toneMapping, ca: new T.Color(), cal: rend.getClearAlpha(), ac: rend.autoClear };
      rend.getClearColor(prev.ca);
      var sc = new T.Scene(); if (cenaRaiz) { sc.environment = cenaRaiz.environment || null; cenaRaiz.children.forEach(function (o) { if (o.isLight) { try { var c = o.clone(); sc.add(c); if (o.isDirectionalLight) { c.position.copy(o.position); } } catch (e) {} } }); }
      if (!sc.children.some(function (o) { return o.isLight; })) { sc.add(new T.HemisphereLight(0xffffff, 0x223344, 0.8)); var dl = new T.DirectionalLight(0xffffff, 1.0); dl.position.set(30, 50, 20); sc.add(dl); }
      var meio = rend.capabilities && rend.capabilities.isWebGL2 && (rend.extensions.has("EXT_color_buffer_float") || rend.extensions.has("EXT_color_buffer_half_float"));
      var W = TILE * NAZ, H = TILE * NEL, cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.05, 12);
      var ok = true;
      FAM.forEach(function (F, f) {
        var rt = F.rt; if (!rt) { rt = F.rt = new T.WebGLRenderTarget(W, H, { type: meio ? T.HalfFloatType : T.UnsignedByteType, format: T.RGBAFormat, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, generateMipmaps: true, depthBuffer: true }); rt.texture.generateMipmaps = true; rt.scissorTest = true; }
        var mb = new T.Mesh(F.mod && geoBase(f, 0), matCasca(f, 0, true)), ml = new T.Mesh(geoBase(f, 1), matFolha(f, 0, true));
        var mn = new T.Mesh(inst[f].nucleo[0].geometry, matNucleo(f, 0, true)); sc.add(mb); sc.add(ml); sc.add(mn);
        var hs = F.hs.value;
        cam.left = -hs; cam.right = hs; cam.top = hs; cam.bottom = -hs; cam.updateProjectionMatrix();
        rend.toneMapping = T.NoToneMapping; rend.autoClear = true; rend.setClearColor(0x4a5a32, 0); rend.setRenderTarget(rt);
        for (var a = 0; a < NAZ; a++) for (var e = 0; e < NEL; e++) {
          var ph = a * Math.PI * 2 / NAZ, el = ELEV[e] * Math.PI / 180, v = new T.Vector3(Math.sin(ph) * Math.cos(el), Math.sin(el), Math.cos(ph) * Math.cos(el));
          cam.position.set(v.x * 4, 0.5 + v.y * 4, v.z * 4); cam.up.set(0, 1, 0); cam.lookAt(0, 0.5, 0); cam.updateMatrixWorld();
          rt.viewport.set(a * TILE, e * TILE, TILE, TILE); rt.scissor.set(a * TILE, e * TILE, TILE, TILE); rend.setRenderTarget(rt);   // ⚠ o renderer só lê viewport/scissor do alvo NA TROCA de alvo: sem isto as 24 vistas caíam todas na placa inteira
          try { rend.render(sc, cam); } catch (ex) { ok = false; }
        }
        sc.remove(mb); sc.remove(ml); sc.remove(mn); mb.material.dispose(); ml.material.dispose(); mn.material.dispose();
        F.atlas.value = rt.texture; if (F.impMat) F.impMat.uniforms.uAtlas.value = rt.texture;
      });
      rend.setRenderTarget(prev.rt); rend.toneMapping = prev.tm; rend.setClearColor(prev.ca, prev.cal); rend.autoClear = prev.ac;
      S.bakeOk = ok; S.nBake++; S.msBake = nowMs() - t0; S.forcar = true; return ok;
    }
    function geoBase(f, folha) { var I = inst[f], F = FAM[f]; return folha ? I.folha[0].geometry : I.casca[0].geometry; }

    /* ------------------------------------------------ cache de células */
    function celulaDe(ci, cj) {
      var k = ci + "," + cj, c = S.cache[k];
      if (!c) { c = S.motor.celula(ci, cj); c.uso = 0; S.cache[k] = c; S.nCache++; S.stats.geradas++; S.stats.plantadas += c.n; }
      c.uso = S.stats.atualizacoes; return c;
    }
    function podarCache(cx, cy) {
      /* ⚠ o teto do cache tem de passar do conjunto de trabalho (≈ π·(dMedio/64)² células = 560 na qualidade alta): com teto menor, cada poda apagava células que o quadro seguinte pedia
         de novo e a cena regenerava sem parar (medido: 16 856 células geradas num passeio de 2 000 quadros) */
      if (S.nCache < 2500) return;
      var ks = Object.keys(S.cache), ds = ks.map(function (k) { var c = S.cache[k]; return { k: k, d: Math.pow((c.ci + 0.5) * 64 - cx, 2) + Math.pow((c.cj + 0.5) * 64 - cy, 2) }; });
      ds.sort(function (a, b) { return b.d - a.d; });
      for (var i = 0; i < ds.length - 1500; i++) { S.stats.plantadas -= S.cache[ds[i].k].n; delete S.cache[ds[i].k]; S.nCache--; }
    }
    function limparInst() { inst.forEach(function (I) { I.casca.forEach(function (m) { m.count = 0; m.visible = false; }); I.folha.forEach(function (m) { m.count = 0; m.visible = false; }); I.nucleo.forEach(function (m) { m.count = 0; m.visible = false; }); I.imp.count = 0; I.imp.visible = false; }); if (meshes.sombra) meshes.sombra.count = 0; S.stats.completa = S.stats.leve = S.stats.impostor = 0; }
    function famDe(e, yaw) { return (e === 1 && S.flor && ((yaw * 3.1) % 1) < 0.55) ? 6 : e; }
    function matriz(a, off, tx, tz, ty, sxz, sy, cs, sn) {
      a[off] = sxz * cs; a[off + 1] = 0; a[off + 2] = -sxz * sn; a[off + 3] = 0; a[off + 4] = 0; a[off + 5] = sy; a[off + 6] = 0; a[off + 7] = 0; a[off + 8] = sxz * sn; a[off + 9] = 0; a[off + 10] = sxz * cs; a[off + 11] = 0; a[off + 12] = tx; a[off + 13] = tz - SINK; a[off + 14] = -ty; a[off + 15] = 1;
    }

    /* ---- o laço: escolhe as células perto da câmera, gera as que faltam (poucas por vez), decide o nível de cada árvore e escreve as matrizes ---- */
    function atualizar(forcar) {
      if (!S.motor || !S.ligado) { if (raiz.visible) { raiz.visible = false; } return; }
      if (!S.modelo) { if (global.InfArvoresModelo && !S.modeloErro) { if (montarModelo()) { tingir(); carregarCasca(function () { assar(); }); } } if (!S.modelo) return; }
      raiz.visible = true;
      var agora = nowMs();
      camera.updateMatrixWorld();
      var wp = camera.matrixWorld.elements, lx = wp[12], ly = wp[13], lz = wp[14];   // câmera em mundo; o grupo tem a matriz do modelo (normalmente identidade)
      grupo.updateMatrixWorld(true);
      var inv = new T.Matrix4().copy(grupo.matrixWorld).invert(), cp = new T.Vector3(lx, ly, lz).applyMatrix4(inv);   // câmera no espaço local do grupo: (x, cota, −y)
      var fw = new T.Vector3(0, 0, -1).transformDirection(camera.matrixWorld).transformDirection(inv);
      if (!forcar && !S.forcar && !S.pend) {
        if (agora - S.tAtual < 140) return;
        if (S.camAnt && cp.distanceTo(S.camAnt) < 3.5 && S.fwdAnt && 1 - fw.dot(S.fwdAnt) < 0.0006) return;
      }
      var t0 = agora; S.tAtual = agora; S.camAnt = cp.clone(); S.fwdAnt = fw.clone(); S.forcar = false; S.stats.atualizacoes++;
      var P = S.perfil, cx = cp.x, cy = -cp.z, cz = cp.y;   // câmera no MOTOR
      /* 1. as células no alcance, as mais próximas primeiro; gera até 8 que faltam */
      var lista = S.motor.celulasEm(cx, cy, P.dMedio), CEL_ = S.motor.CEL || 64;
      lista.sort(function (a, b) { return (Math.pow((a[0] + 0.5) * CEL_ - cx, 2) + Math.pow((a[1] + 0.5) * CEL_ - cy, 2)) - (Math.pow((b[0] + 0.5) * CEL_ - cx, 2) + Math.pow((b[1] + 0.5) * CEL_ - cy, 2)); });
      /* células que faltam: pelo menos 8 por passada e, enquanto o orçamento de 5 ms não acabar, mais — a mata perto aparece em 2 ou 3 quadros em vez de em 10 segundos; as mais próximas primeiro */
      var gerar = 8, falta = 0, cels = [], tG = nowMs();
      lista.forEach(function (ij) {
        var k = ij[0] + "," + ij[1], c = S.cache[k];
        if (!c) { if (gerar > 0 || nowMs() - tG < 5) { gerar--; c = celulaDe(ij[0], ij[1]); } else { falta++; return; } } else c.uso = S.stats.atualizacoes;
        cels.push(c);
      });
      S.pend = falta > 0; S.stats.celulas = cels.length;
      /* 2. o frustum no espaço do grupo */
      pm.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(grupo.matrixWorld); frustum.setFromProjectionMatrix(pm);
      var pl = frustum.planes, nc = 0, thin0 = P.dLeve * 1.6, span = Math.max(1, P.dMedio - thin0), i, k2;
      for (i = 0; i < cels.length; i++) {
        var c2 = cels[i], X = c2.x, Y = c2.y, Z = c2.z, H = c2.h, Rr = c2.r, q;
        for (k2 = 0; k2 < c2.n; k2++) {
          var tx2 = X[k2], ty2 = Y[k2], tz2 = Z[k2], dx = tx2 - cx, dy = ty2 - cy, dz = tz2 + H[k2] * 0.5 - cz, d3 = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (d3 >= P.dMedio) continue;
          /* frustum (espaço local: x, cota, −y), com folga da copa */
          var rad = Math.max(Rr[k2], H[k2] * 0.55), ok = true, wx = tx2, wy = tz2 + H[k2] * 0.5, wz = -ty2;
          for (q = 0; q < 6; q++) { var pn2 = pl[q]; if (pn2.normal.x * wx + pn2.normal.y * wy + pn2.normal.z * wz + pn2.constant < -rad) { ok = false; break; } }
          if (!ok) continue;
          /* sorteio da PRÓPRIA árvore (não da câmera): a qualidade e a distância tiram sempre as mesmas, então nada pisca ao mover a vista */
          var ur = (c2.yaw[k2] * 5.9) % 1, esc = 1; if (ur > P.densidadeEsc) continue; ur /= P.densidadeEsc;
          if (d3 > thin0) { var s2 = clamp((d3 - thin0) / span, 0, 1), keep = 1 - 0.75 * s2 * s2 * (3 - 2 * s2); if (ur > keep) continue; esc = Math.min(1.5, 1 / Math.sqrt(keep * P.densidadeEsc)); }
          if (nc >= 140000) break;
          cand.cel[nc] = i; cand.idx[nc] = k2; cand.d[nc] = d3; cand.k[nc] = esc; nc++;
        }
      }
      S.stats.candidatos = nc;
      /* 3. as fronteiras entre os níveis, com o teto de cada um: se há árvore demais para a qualidade, a fronteira ENCOLHE (as mais próximas ficam no nível melhor) */
      var B0 = P.dFull, B1 = P.dLeve, dsF = [], dsL = [];
      for (i = 0; i < nc; i++) { if (cand.d[i] < B0 * 1.18) dsF.push(cand.d[i]); }
      if (dsF.length > P.maxFull) { dsF.sort(function (a, b) { return a - b; }); B0 = Math.max(2, dsF[P.maxFull - 1] / 1.18); }
      B1 = Math.max(B1, B0 * 1.5);
      for (i = 0; i < nc; i++) { if (cand.d[i] > B0 * 0.82 && cand.d[i] < B1 * 1.15) dsL.push(cand.d[i]); }
      if (dsL.length > P.maxLeve) { dsL.sort(function (a, b) { return a - b; }); B1 = Math.max(B0 * 1.5, dsL[P.maxLeve - 1] / 1.15); }
      var w0 = 0.18 * B0, w1 = 0.15 * B1; UG.uB0.value = B0; UG.uB1.value = B1; UG.uW0.value = w0; UG.uW1.value = w1;
      var nMed = 0, bins = new Int32Array(65), cutMed = P.dMedio, ini = B1 - w1;
      for (i = 0; i < nc; i++) if (cand.d[i] >= ini) { nMed++; bins[Math.min(64, Math.floor((cand.d[i] - ini) / Math.max(1, P.dMedio - ini) * 64))]++; }
      if (nMed > P.maxMedio) { var acc = 0, b2; for (b2 = 0; b2 < 65; b2++) { acc += bins[b2]; if (acc > P.maxMedio) { cutMed = ini + (b2 / 64) * (P.dMedio - ini); break; } } }
      /* 4. escreve as instâncias */
      var cnt = [[], [], []], f0; for (f0 = 0; f0 < 7; f0++) { cnt[0][f0] = 0; cnt[1][f0] = 0; cnt[2][f0] = 0; }
      var nS = 0, ang = Math.atan2(SOL[1], SOL[0]) + Math.PI, sdx = Math.cos(ang), sdy = Math.sin(ang), cotS = Math.sqrt(SOL[0] * SOL[0] + SOL[1] * SOL[1]) / SOL[2], tri = 0;
      for (i = 0; i < nc; i++) {
        var c3 = cels[cand.cel[i]], j = cand.idx[i], d = cand.d[i], tx = c3.x[j], ty = c3.y[j], tz = c3.z[j], h = c3.h[j], r = c3.r[j] * cand.k[i], e = c3.esp[j], yaw = c3.yaw[j], tom = c3.tom[j];
        var f = famDe(e, yaw), I = inst[f], Fm = FAM[f], sxz = r / (Fm.R + 0.05), cs = Math.cos(yaw), sn = Math.sin(yaw), ur2 = (yaw * 1.618) % 1, mm, a, off, ar;
        var emFull = d < B0 + w0, emLeve = d > B0 - w0 && d < B1 + w1, emImp = d > B1 - w1 && d < cutMed;
        if (emFull && cnt[0][f] < CAP.completa) {
          mm = I.casca[0]; a = mm.instanceMatrix.array; off = cnt[0][f] * 16; matriz(a, off, tx, tz, ty, sxz, h, cs, sn);
          ar = I.rnd[0].array; ar[cnt[0][f] * 3] = tom; ar[cnt[0][f] * 3 + 1] = ur2; ar[cnt[0][f] * 3 + 2] = ur; cnt[0][f]++; tri += Fm.mod.nTri0;
        }
        if (emLeve && cnt[1][f] < CAP.leve) {
          mm = I.casca[1]; a = mm.instanceMatrix.array; off = cnt[1][f] * 16; matriz(a, off, tx, tz, ty, sxz, h, cs, sn);
          ar = I.rnd[1].array; ar[cnt[1][f] * 3] = tom; ar[cnt[1][f] * 3 + 1] = ur2; ar[cnt[1][f] * 3 + 2] = ur; cnt[1][f]++; tri += Fm.mod.nTri1;
        }
        if (emImp && cnt[2][f] < CAP.impostor) {
          mm = I.imp; a = mm.instanceMatrix.array; off = cnt[2][f] * 16; matriz(a, off, tx, tz, ty, sxz, h, 1, 0);   // sem giro: o sol assado é o do mundo
          ar = I.rnd[2].array; ar[cnt[2][f] * 3] = tom; ar[cnt[2][f] * 3 + 1] = ur2; ar[cnt[2][f] * 3 + 2] = ur; cnt[2][f]++; tri += 2;
        }
        if (P.sombra && nS < meshes.sombra.instanceMatrix.count) {
          var sm = meshes.sombra, sa = sm.instanceMatrix.array, so = nS * 16, len = 2 * r * 1.15 + h * cotS * 0.62, wid = 2 * r * 1.05, cen = h * cotS * 0.34 + r * 0.15;
          sa[so] = len * sdx; sa[so + 1] = 0; sa[so + 2] = -len * sdy; sa[so + 3] = 0; sa[so + 4] = 0; sa[so + 5] = 1; sa[so + 6] = 0; sa[so + 7] = 0; sa[so + 8] = wid * sdy; sa[so + 9] = 0; sa[so + 10] = wid * sdx; sa[so + 11] = 0;
          sa[so + 12] = tx + sdx * cen; sa[so + 13] = tz + 0.28; sa[so + 14] = -(ty + sdy * cen); sa[so + 15] = 1; nS++;
        }
      }
      var tc = 0, tl = 0, ti = 0;
      inst.forEach(function (I2, f2) {
        [0, 1].forEach(function (nv) {
          var n = cnt[nv][f2], mc = I2.casca[nv], mf = I2.folha[nv]; mc.count = n; mf.count = n; mc.visible = mf.visible = n > 0; var mnu = I2.nucleo[nv]; mnu.count = n; mnu.visible = n > 0;
          if (n) { mc.instanceMatrix.needsUpdate = true; I2.rnd[nv].needsUpdate = true; }
        });
        var nI = cnt[2][f2]; I2.imp.count = nI; I2.imp.visible = nI > 0 && S.bakeOk; if (nI) { I2.imp.instanceMatrix.needsUpdate = true; I2.rnd[2].needsUpdate = true; }
        tc += cnt[0][f2]; tl += cnt[1][f2]; ti += nI;
      });
      meshes.sombra.count = nS; meshes.sombra.visible = nS > 0; meshes.sombra.instanceMatrix.needsUpdate = true;
      S.stats.completa = tc; S.stats.leve = tl; S.stats.impostor = ti; S.stats.sombras = nS; S.stats.triangulos = tri; S.stats.fronteiras = [Math.round(B0), Math.round(B1), Math.round(Math.min(cutMed, P.dMedio))];
      S.stats.ms = nowMs() - t0;
      podarCache(cx, cy);
      if (S.onMudou) { try { S.onMudou(); } catch (e0) {} }
    }
    S.atualizar = atualizar;

    /* a sombra: uma instância por árvore (todos os níveis) */
    (function () {
      var gs = new T.PlaneGeometry(1, 1); gs.rotateX(-Math.PI / 2); geos.push(gs);
      var ms = new T.MeshBasicMaterial({ map: sombraTx, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
      var m = new T.InstancedMesh(gs, ms, 32000); m.count = 0; m.frustumCulled = false; m.name = "entorno-livre-vegetacao-sombra"; m.renderOrder = 5; m.raycast = function () {}; m.userData.semPick = true; m.userData.vegetacao = true; m.visible = false;
      raiz.add(m); mats.push(ms); meshes.sombra = m;
    })();
    S.meshes = meshes; S.geos = geos; S.mats = mats; S.sombraTx = sombraTx;
    tingir();
    var cc0 = tmpC.set(COR_PADRAO);

    /* ---- API ---- */
    S.definir = function (opc) {
      opc = opc || {}; var refaz = false;
      if (opc.motor) { S.motor = opc.motor; S.cache = {}; S.nCache = 0; S.stats.plantadas = 0; S.stats.geradas = 0; }
      if (opc.cor != null && String(opc.cor) !== S.corHex) { S.corHex = String(opc.cor); refaz = true; }
      if (opc.estacao != null) { var ep = opc.estacao === "chuva" || opc.estacao === "seca" ? opc.estacao : "auto"; if (ep !== S.estPref) { S.estPref = ep; gravarPref({ estacao: ep }); } var ne = estacaoDe(ep, opc.mes); if (ne !== S.estacao) { S.estacao = ne; refaz = true; } }
      if (typeof opc.floracao === "boolean" && opc.floracao !== S.flor) { S.flor = opc.floracao; gravarPref({ floracao: opc.floracao }); }
      if (opc.perfil) { S.perfil = V.perfil(opc.perfil); gravarPref({ perfil: S.perfil.id }); }
      if (typeof opc.ligado === "boolean") { S.ligado = opc.ligado; gravarPref({ ligado: opc.ligado }); if (!S.ligado) { limparInst(); raiz.visible = false; } }
      if (refaz) { tingir(); if (S.modelo && barkTex.map) assar(); }
      S.forcar = true; S.pend = false;
      if (cena.aoMudar) { try { cena.aoMudar(S.ligado, S.perfil.id); } catch (e) {} }   // o gramado com ruído (bim.js) liga e desliga junto
      if (S.botao) botaoAtualiza();
      return S.estado();
    };
    S.estado = function () {
      var st = S.stats, dr = null;
      try { dr = global.BIM && global.BIM.desempenho ? global.BIM.desempenho() : null; } catch (e) {}
      var desenhos = 0; inst.forEach(function (I) { I.casca.forEach(function (m) { if (m.visible) desenhos += 3; }); if (I.imp.visible) desenhos++; }); if (meshes.sombra.visible) desenhos++;
      return { ligado: S.ligado, perfil: S.perfil.id, perto: st.completa + st.leve, completas: st.completa, leves: st.leve, medio: st.impostor, impostores: st.impostor, sombras: st.sombras || 0, candidatos: st.candidatos, celulasNoAlcance: st.celulas, celulasGeradas: st.geradas, arvoresGeradas: st.plantadas,
        msAtualizacao: Math.round(st.ms * 100) / 100, atualizacoes: st.atualizacoes, dFull: S.perfil.dFull, dLeve: S.perfil.dLeve, dMedio: S.perfil.dMedio, maxFull: S.perfil.maxFull, maxLeve: S.perfil.maxLeve, maxMedio: S.perfil.maxMedio, sombra: S.perfil.sombra,
        dPerto: S.perfil.dLeve, maxPerto: S.perfil.maxFull + S.perfil.maxLeve, fronteiras: st.fronteiras || null, triangulos: st.triangulos, desenhos: desenhos,
        visivel: raiz.visible && grupo.visible, quadros: dr ? dr.quadros : null, motor: S.motor ? S.motor.config : null, cor: S.corHex || null, pendente: S.pend, modelo: S.modelo, modeloErro: S.modeloErro, bakeOk: S.bakeOk, assados: S.nBake, msAssar: S.msBake || 0,
        estacao: S.estacao, estacaoPref: S.estPref, floracao: S.flor, especies: S.modelo ? FAM.slice(0, 6).map(function (F) { return F.id; }) : [] };
    };
    /* os dados das instâncias de cada nível, em coordenadas do MOTOR — para o teste conferir "tronco no chão" e "nenhuma na via" na cena de verdade (não só no motor).
       nivel 0 = completas + leves, 1 = impostores. Cada item leva a família (espécie) */
    S.instancias = function (nivel, max) {
      var out = [], lim = max || 100000;
      inst.forEach(function (I, f) {
        var ms = nivel === 0 ? [I.casca[0], I.casca[1]] : [I.imp];
        ms.forEach(function (m) { var a = m.instanceMatrix.array, n = m.count, k; for (k = 0; k < n && out.length < lim; k++) { var o = k * 16; out.push({ x: a[o + 12], y: -a[o + 14], z: a[o + 13] + SINK, h: a[o + 5], fam: f }); } });
      });
      return out;
    };
    /* depuração e prova: o atlas de impostor de uma família como PNG (fundo magenta onde o alfa é 0, cor com a codificação sRGB) — o teste e a análise visual olham o que foi assado de verdade */
    S.atlasPng = function (f) {
      var F = FAM[f], rend = rendDe(); if (!F || !F.rt || !rend) return null;
      var W = TILE * NAZ, H = TILE * NEL, rt2 = new T.WebGLRenderTarget(W, H, { type: T.UnsignedByteType, format: T.RGBAFormat }), sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      var mt = new T.ShaderMaterial({ uniforms: { t: { value: F.rt.texture } }, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: "uniform sampler2D t; varying vec2 vUv; void main(){ vec4 c = texture2D(t, vUv); vec3 rgb = pow(max(c.rgb, vec3(0.0)), vec3(1.0 / 2.2)); gl_FragColor = vec4(mix(vec3(0.6, 0.0, 0.6), rgb, step(0.5, c.a)), 1.0); }" });
      var q = new T.Mesh(new T.PlaneGeometry(2, 2), mt); sc.add(q);
      var prev = rend.getRenderTarget(); rend.setRenderTarget(rt2); rend.render(sc, cam); var px = new Uint8Array(W * H * 4); rend.readRenderTargetPixels(rt2, 0, 0, W, H, px); rend.setRenderTarget(prev);
      var cv = doc.createElement("canvas"); cv.width = W; cv.height = H; var g = cv.getContext("2d"), im = g.createImageData(W, H), y, x;
      for (y = 0; y < H; y++) for (x = 0; x < W * 4; x++) im.data[(H - 1 - y) * W * 4 + x] = px[y * W * 4 + x];
      g.putImageData(im, 0, 0); rt2.dispose(); q.geometry.dispose(); mt.dispose(); return cv.toDataURL("image/png");
    };
    /* a folha desenhada (cor com alfa sobre magenta, e o normal map ao lado) como PNG — para olhar o que o código pintou */
    S.folhaPng = function (f) {
      var F = FAM[f]; if (!F || !F.texF) return null; var m = F.texF.map.image, nm = F.texF.normal.image; if (!m || !m.data) return null;
      var W = m.width, H = m.height, cv = doc.createElement("canvas"); cv.width = W * 2; cv.height = H; var g = cv.getContext("2d"), im = g.createImageData(W * 2, H), x, y;
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        var o = (y * W + x) * 4, q = ((H - 1 - y) * W * 2 + x) * 4, q2 = ((H - 1 - y) * W * 2 + W + x) * 4, a = m.data[o + 3] / 255;
        im.data[q] = m.data[o] * a + 150 * (1 - a); im.data[q + 1] = m.data[o + 1] * a; im.data[q + 2] = m.data[o + 2] * a + 150 * (1 - a); im.data[q + 3] = 255;
        im.data[q2] = nm.data[o]; im.data[q2 + 1] = nm.data[o + 1]; im.data[q2 + 2] = nm.data[o + 2]; im.data[q2 + 3] = 255;
      }
      g.putImageData(im, 0, 0); return cv.toDataURL("image/png");
    };
    S.tick = function () { atualizar(false); };
    S.liga = function (v) { return S.definir({ ligado: !!v }).ligado; };

    /* ---- o botão "Vegetação 3D" NA CENA (canto inferior direito, ao lado dos créditos): liga/desliga e a qualidade; estado lembrado ---- */
    function botaoAtualiza() {
      var b = S.botao; if (!b) return;
      b.btn.setAttribute("aria-pressed", S.ligado ? "true" : "false"); b.btn.textContent = "Vegetação 3D: " + (S.ligado ? "ligada" : "desligada");
      b.sel.value = S.perfil.id; b.sel.disabled = !S.ligado; b.sel.style.opacity = S.ligado ? "1" : "0.55";
    }
    S.criarBotao = function (host) {
      if (S.botao || !host || !doc) return;
      var box = doc.createElement("div"); box.setAttribute("data-veg-controle", "1");
      box.style.cssText = "position:absolute;right:10px;bottom:34px;z-index:7;display:flex;gap:6px;align-items:center;padding:5px 7px;border-radius:8px;background:rgba(255,255,255,.92);color:#1f2a24;font:12px/1.2 system-ui,sans-serif;box-shadow:0 1px 6px rgba(0,0,0,.25)";
      var btn = doc.createElement("button"); btn.type = "button"; btn.setAttribute("data-veg", "alternar"); btn.title = "Liga ou desliga as árvores 3D da cena aérea (a foto de satélite continua)";
      btn.style.cssText = "min-height:38px;padding:4px 10px;border:1px solid #6f8f5c;border-radius:6px;background:#fff;color:#1f3a12;font:600 12px system-ui,sans-serif;cursor:pointer";
      var lab = doc.createElement("label"); lab.style.cssText = "display:flex;gap:4px;align-items:center;font:12px system-ui,sans-serif"; lab.appendChild(doc.createTextNode("Qualidade"));
      var sel = doc.createElement("select"); sel.setAttribute("data-veg", "qualidade"); sel.title = "Baixa: menos árvores e sem sombra (máquina fraca). Alta: mais árvores, mais detalhe e mais longe.";
      sel.style.cssText = "min-height:38px;border:1px solid #6f8f5c;border-radius:6px;background:#fff;color:#1f3a12;font:12px system-ui,sans-serif;padding:2px 4px";
      [["baixa", "Baixa"], ["media", "Média"], ["alta", "Alta"]].forEach(function (o) { var op = doc.createElement("option"); op.value = o[0]; op.textContent = o[1]; sel.appendChild(op); });
      lab.appendChild(sel); box.appendChild(btn); box.appendChild(lab); host.appendChild(box);
      btn.addEventListener("click", function () { S.liga(!S.ligado); }); sel.addEventListener("change", function () { S.definir({ perfil: sel.value }); });
      S.botao = { box: box, btn: btn, sel: sel }; botaoAtualiza();
    };
    S.mostrarBotao = function (v) { if (S.botao) S.botao.box.style.display = v ? "flex" : "none"; };
    S.destruir = function () {
      try { grupo.remove(raiz); } catch (e) {}
      geos.forEach(function (g) { try { g.dispose(); } catch (e) {} }); mats.forEach(function (m) { try { m.dispose(); } catch (e) {} });
      texs.forEach(function (t) { try { t.dispose(); } catch (e) {} }); FAM.forEach(function (F) { try { F.rt && F.rt.dispose(); } catch (e) {} });
      if (S.botao && S.botao.box.parentNode) S.botao.box.parentNode.removeChild(S.botao.box); S.botao = null;
      inst.forEach(function (I) { I.casca.concat(I.folha).concat([I.imp]).forEach(function (m) { try { m.dispose(); } catch (e) {} }); });
      try { meshes.sombra.dispose(); } catch (e) {}
    };
    /* o ES module das espécies pode chegar depois: tenta já e, se faltar, o evento dele chama de novo (e o laço também tenta a cada quadro) */
    S.tentarModelo = function () { if (!S.modelo && global.InfArvoresModelo && !S.modeloErro) { if (montarModelo()) { tingir(); carregarCasca(function () { assar(); }); S.forcar = true; } } return S.modelo; };
    return { ok: true, sis: S };
  }
  var InfVegetacaoCena = { montar: montar, lerPref: lerPref, gravarPref: gravarPref, perfilPadrao: perfilPadrao, estacaoDe: estacaoDe, CHAVE: CHAVE, CAP: CAP, SOL: SOL, COR_PADRAO: COR_PADRAO, IDS: IDS, NAZ: NAZ, NEL: NEL, ELEV: ELEV };
  global.InfVegetacaoCena = InfVegetacaoCena;
  if (typeof module !== "undefined" && module.exports) module.exports = InfVegetacaoCena;
})(typeof window !== "undefined" ? window : this);
