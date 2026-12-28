/* =====================================================================
 * bimrealce.js — SOMBRA NOS CANTOS do estilo Realista (NativRender, passo 1)
 *
 * O que resolve: sem oclusão de ambiente, móvel parece flutuar e canto de
 * parede some — é o que mais separa o 3D de um render (Enscape, Twinmotion).
 * A cena é desenhada num alvo com profundidade; a oclusão é calculada em
 * METADE da resolução (é o que faz caber em placa integrada), desfocada sem
 * atravessar quinas e multiplicada na imagem.
 *
 * ⚠ A CURVA DE TOM JÁ VEM PRONTA NO ALVO: no r150 os materiais aplicam o
 *   toneMapping mesmo desenhando em alvo (só o sRGB fica para o fim). A
 *   composição faz SÓ o sRGB — aplicar a curva de novo mudava a cor cadastrada
 *   (madeira e tinta saíam mais escuras e saturadas, revisão de 28/12/2026).
 * ⚠ O CÉU sai CRU (a foto é sRGB — js/bimfundo.js): no alvo ele grava alfa 0
 *   e a composição copia esses pixels sem converter. Sem isto o céu saía
 *   lavado. Por isso o motor SÓ roda com céu de fundo.
 * ⚠ A PROFUNDIDADE volta para a tela (gl_FragDepthEXT): a caixa de corte é
 *   desenhada DEPOIS e testa contra ela.
 * ⚠ Qualquer falha (placa sem WebGL2, shader recusado) desliga o motor e a
 *   vista volta ao desenho direto — nunca tela preta.
 *
 * Desligar: localStorage 'orcapro:bim:realce' = '0'; forçar (teste): '1'.
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro:bim:realce";

  /* decide se roda: a escolha gravada manda; sem ela, roda onde a placa aguenta */
  function ligado(pref, ap) {
    ap = ap || {};
    if (!ap.webgl2) return false;
    if (pref === "0") return false;
    if (pref === "1") return true;
    return !ap.software && ap.classe !== "leve";
  }

  var VS = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
  var COMUM = "varying vec2 vUv; uniform sampler2D tD; uniform mat4 inv; uniform mat4 pj; uniform vec2 px;\n" +
    "vec3 P(vec2 u){ float d = texture2D(tD, u).x; vec4 c = inv * vec4(vec3(u, d) * 2.0 - 1.0, 1.0); return c.xyz / c.w; }\n";

  var FS_AO = COMUM +
    "float acaso(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }\n" +
    "void main(){ if (texture2D(tD, vUv).x >= 1.0) { gl_FragColor = vec4(1.0); return; } vec3 p = P(vUv);\n" +
    "  vec3 r = P(vUv + vec2(px.x, 0.0)) - p, l = p - P(vUv - vec2(px.x, 0.0)), t = P(vUv + vec2(0.0, px.y)) - p, b = p - P(vUv - vec2(0.0, px.y));\n" +
    "  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(t.z) < abs(b.z) ? t : b)); float oc = 0.0, w = 0.0;\n" +
    /* dois raios: 25 cm (o pé do móvel, o rodateto) e 1,1 m (o canto do cômodo) */
    "  for (int e = 0; e < 2; e++) { float R = e == 0 ? 0.25 : 1.1; float rp = min(0.18, R * pj[1][1] * 0.5 / max(0.1, -p.z)); float a0 = acaso(gl_FragCoord.xy) * 6.2831853;\n" +
    "    for (int i = 0; i < 10; i++) { float s = (float(i) + 0.5) / 10.0, a = a0 + float(i) * 2.39996; vec2 u = vUv + vec2(cos(a) * px.x / px.y, sin(a)) * rp * s; vec3 v = P(u) - p; float d = length(v);\n" +
    "      oc += max(0.0, dot(n, v) / (d + 0.001) - 0.08) * smoothstep(R * 1.6, 0.0, d); w += 0.5; } }\n" +
    "  float ao = clamp(1.0 - 1.5 * oc / w, 0.0, 1.0); gl_FragColor = vec4(ao, ao, ao, 1.0); }";

  var FS_BLUR = "uniform sampler2D tA;\n" + COMUM +
    "void main(){ float z = P(vUv).z, s = 0.0, w = 0.0; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {\n" +
    "  vec2 u = vUv + vec2(float(x), float(y)) * px; float k = exp(-abs(P(u).z - z) * 8.0 / max(1.0, -z * 0.1)); s += texture2D(tA, u).x * k; w += k; }\n" +
    "  gl_FragColor = vec4(vec3(s / max(w, 0.0001)), 1.0); }";

  var FS_FIM = "varying vec2 vUv; uniform sampler2D tC, tA, tD; uniform float forca;\n" +
    "void main(){ vec4 c = texture2D(tC, vUv); float a = mix(1.0, texture2D(tA, vUv).x, forca); gl_FragColor = vec4(c.rgb * a, 1.0);\n" +
    "#include <encodings_fragment>\n" +
    "  gl_FragColor = vec4(mix(c.rgb, gl_FragColor.rgb, clamp(c.a, 0.0, 1.0)), 1.0); gl_FragDepthEXT = texture2D(tD, vUv).x; }";

  /* ⚠ a memória do alvo cresce com pixels × amostras (tela 4K ou foto grande estourava a placa): menos amostras
     quando os pixels já são miúdos, e acima do teto desenha direto, sem a sombra nos cantos */
  var TETO_PX = 9e6;
  function amostras(px) { return px > 4.5e6 ? 0 : px > 2.4e6 ? 2 : 4; }

  function criar(THREE) {
    var teto = TETO_PX, deuEm = 0, quad = null, cena = null, camq = null, alvo = null, meio = null, meio2 = null, mAO = null, mBlur = null, mFim = null;
    var tam = new THREE.Vector2(), quebrado = false, conferido = false, quadros = 0;

    function material(fs, uniforms, extra) {
      var m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: uniforms, depthTest: false, depthWrite: false });
      if (extra) for (var k in extra) m[k] = extra[k];
      return m;
    }
    function montar() {
      if (mAO) return;
      quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false;
      cena = new THREE.Scene(); cena.add(quad);
      camq = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      mAO = material(FS_AO, { tD: { value: null }, inv: { value: new THREE.Matrix4() }, pj: { value: new THREE.Matrix4() }, px: { value: new THREE.Vector2() } });
      mBlur = material(FS_BLUR, { tA: { value: null }, tD: mAO.uniforms.tD, inv: mAO.uniforms.inv, pj: mAO.uniforms.pj, px: mAO.uniforms.px });
      mFim = material(FS_FIM, { tC: { value: null }, tA: { value: null }, tD: mAO.uniforms.tD, forca: { value: BimRealce.FORCA } },
        { depthTest: true, depthWrite: true, depthFunc: THREE.AlwaysDepth, extensions: { fragDepth: true } });
    }
    function soltarAlvos() {
      if (alvo) { if (alvo.depthTexture) alvo.depthTexture.dispose(); alvo.dispose(); meio.dispose(); meio2.dispose(); }
      alvo = meio = meio2 = null;
    }
    function alvos(w, h) {
      if (alvo && alvo.width === w && alvo.height === h) return;
      soltarAlvos();
      conferido = false;   /* tamanho novo: falta de memória aparece agora, não só no primeiro quadro */
      alvo = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: amostras(w * h), depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
      var mw = Math.max(1, w >> 1), mh = Math.max(1, h >> 1);
      meio = new THREE.WebGLRenderTarget(mw, mh, { depthBuffer: false });
      meio2 = new THREE.WebGLRenderTarget(mw, mh, { depthBuffer: false });
    }
    function passo(r, m, destino) { quad.material = m; r.setRenderTarget(destino); r.render(cena, camq); }

    /* desenha a cena com a oclusão; false = não desenhou (quem chama desenha direto) */
    function desenhar(r, scene, camera, ceu) {
      if (quebrado || !ceu || !camera.isPerspectiveCamera || r.getRenderTarget() !== null) return false;
      var cortes = r.clippingPlanes, gl = r.getContext();
      try {
        montar();
        r.getDrawingBufferSize(tam);
        if (tam.x * tam.y > teto) return false;
        alvos(tam.x, tam.y);
        if (!conferido) while (gl.getError()) { /* esvazia erro que não é nosso */ }
        ceu.alfa(0);
        r.setRenderTarget(alvo); r.clear(); r.render(scene, camera);
        ceu.alfa(1);
        mAO.uniforms.tD.value = alvo.depthTexture;
        mAO.uniforms.inv.value.copy(camera.projectionMatrixInverse);
        mAO.uniforms.pj.value.copy(camera.projectionMatrix);
        mAO.uniforms.px.value.set(1 / meio.width, 1 / meio.height);
        /* ⚠ os planos de corte valem para a cena, não para o retângulo da tela: com eles o passo sairia recortado */
        r.clippingPlanes = [];
        passo(r, mAO, meio);
        mBlur.uniforms.tA.value = meio.texture; passo(r, mBlur, meio2);
        mFim.uniforms.forca.value = BimRealce.FORCA;
        mFim.uniforms.tC.value = alvo.texture; mFim.uniforms.tA.value = meio2.texture; passo(r, mFim, null);
        r.clippingPlanes = cortes;
        if (!conferido) { conferido = true; if (gl.getError()) throw new Error("a placa recusou o desenho"); }
        quadros++; if (!deuEm || tam.x * tam.y < deuEm) deuEm = tam.x * tam.y;
        return true;
      } catch (e) {
        /* já funcionou num tamanho menor: o problema é o TAMANHO (redimensionou, foto grande) — só ele fica de fora */
        if (deuEm && tam.x * tam.y > deuEm) teto = tam.x * tam.y - 1; else quebrado = true;
        ceu.alfa(1); r.clippingPlanes = cortes; r.setRenderTarget(null); soltarAlvos();
        try { console.warn("[Realista] sombra nos cantos desligada: " + (e && e.message || e)); } catch (_) {}
        return false;
      }
    }
    return { desenhar: desenhar, soltar: soltarAlvos, estado: function () { return { quebrado: quebrado, quadros: quadros, alvos: !!alvo, amostras: alvo ? alvo.samples : null }; } };
  }

  var BimRealce = { CHAVE: CHAVE, FORCA: 0.85, TETO_PX: TETO_PX, amostras: amostras, ligado: ligado, criar: criar, FS_AO: FS_AO, FS_FIM: FS_FIM };
  global.BimRealce = BimRealce;
  if (typeof module !== "undefined" && module.exports) module.exports = BimRealce;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
