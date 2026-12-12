/* =====================================================================
 * infaguacena.js — A ÁGUA DENTRO DA CENA 3D PRINCIPAL DO BIM (INF-H1, NativBIM Infra; prévia `?previa=modelador`).
 *
 *   InfAguaCena.ligar(cena, grade, quadros, opcoes) -> ctrl | { ok:false, motivo }
 *     cena     = BIM.cenaApresentacao()  (THREE, scene, tickExtra); a água entra como um grupo da CENA, com as coordenadas do mundo (x, cota, z);
 *     grade    = { x0, z0, dx, nx, nz, zb, ativo }  a MESMA grade da simulação (a cota do fundo já é a superfície final: terreno, plataformas e taludes);
 *     quadros  = [{ t, h:Uint16Array (0,5 mm), u:Int16Array, w:Int16Array (5 mm/s) }]  do Worker;
 *   ctrl: setTempo(t), setParticulas(on), destruir(), aoQuadro (função(dt) chamada a cada quadro, para a linha do tempo tocar), info.
 *
 * O QUE A CENA JÁ TEM É USADO: o material da lâmina é um MeshStandardMaterial da própria cena, então recebe a luz, o reflexo do céu (scene.environment) e o
 * tone mapping do BIM; só o que é da água — cor por profundidade, transparência, ondulação que corre NA DIREÇÃO DA VELOCIDADE (flowmap de duas fases),
 * espuma onde a velocidade é alta — entra por onBeforeCompile. Os traços são partículas levadas pelo campo de velocidade (ver o cuidado com a densidade).
 * NADA do modelo muda: a malha não é selecionável (raycast vazio), fica atrás dos prédios (teste de profundidade, sem escrever profundidade) e sai inteira
 * em destruir(). Edificações do modelo NÃO são obstáculo da simulação (a grade é só o terreno): aparecem na cena e escondem a água que cai por baixo delas.
 * ===================================================================== */
(function (global) {
  "use strict";
  var LIM = 0.01;   /* lâmina mínima (m) para a água aparecer — a mesma da janela */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  var CODIGO_COR =
    "if(vS.x<uThr)discard;\n" +
    "float sp=length(vS.yz);vec2 dir=sp>0.02?vS.yz/sp:vec2(0.0);\n" +
    "float vis=uFluxo*(0.12+min(sp,3.0)*0.30);\n" +
    "vec2 uvA=vWp.xz*uEsc;float p0=fract(uTime*0.30),p1=fract(uTime*0.30+0.5);float w0=1.0-abs(1.0-2.0*p0);\n" +
    "vec2 dd=dir*vis;vec3 n0=texture2D(uNm,uvA-dd*p0).xyz*2.0-1.0;vec3 n1=texture2D(uNm,uvA*1.37+vec2(0.31,0.17)-dd*p1*1.37).xyz*2.0-1.0;\n" +
    "vec3 dn=n0*w0+n1*(1.0-w0);\n" +
    "float rip=0.20+0.55*min(sp,2.0)/2.0;\n" +
    "float prof=1.0-exp(-vS.x*6.0);\n" +
    "vec3 raso=pow(vec3(0.10,0.42,0.68),vec3(2.2)),fundo=pow(vec3(0.02,0.12,0.36),vec3(2.2));\n" +
    "diffuseColor.rgb=mix(raso,fundo,prof);\n" +
    "float esp=smoothstep(1.4,2.8,sp);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.85),esp*0.35*(0.5+0.5*dn.x));\n" +
    "float edgeA=smoothstep(uThr,uThr*2.5,vS.x);diffuseColor.a=mix(0.80,0.97,prof)*edgeA;\n";

  function ligar(cena, g, Q, opcoes) {
    opcoes = opcoes || {};
    var T = cena && cena.THREE, sc = cena && cena.scene;
    if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    if (!g || !g.nx || !g.zb) return { ok: false, motivo: "Sem grade da simulação." };
    if (!Q || !Q.length) return { ok: false, motivo: "Sem quadros: rode a simulação antes." };
    var Z = global.InfAguaViz; if (!Z || !Z.mapaNormais) return { ok: false, motivo: "Visualizador da água não carregou." };
    var nx = g.nx, nz = g.nz, N = nx * nz, dx = g.dx, i, j, c, k;
    var pos = new Float32Array(N * 3), nor = new Float32Array(N * 3), aS = new Float32Array(N * 3), idx = [];
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; pos[3 * c] = g.x0 + (i + 0.5) * dx; pos[3 * c + 1] = g.zb[c] - 0.2; pos[3 * c + 2] = g.z0 + (j + 0.5) * dx; nor[3 * c + 1] = 1;
    }
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) {
      var a = j * nx + i, b = a + 1, cc = a + nx, dd = cc + 1;
      if (g.ativo[a] && g.ativo[b] && g.ativo[cc] && g.ativo[dd]) idx.push(a, cc, b, b, cc, dd);
    }
    if (!idx.length) return { ok: false, motivo: "A grade não tem células ativas vizinhas." };
    var ext = Math.max(nx, nz) * dx;

    /* ---- a lâmina */
    var geo = new T.BufferGeometry();
    var aPos = new T.BufferAttribute(pos, 3), aFlow = new T.BufferAttribute(aS, 3);
    aPos.setUsage(T.DynamicDrawUsage); aFlow.setUsage(T.DynamicDrawUsage);
    geo.setAttribute("position", aPos); geo.setAttribute("normal", new T.BufferAttribute(nor, 3)); geo.setAttribute("aS", aFlow); geo.setIndex(new T.BufferAttribute(new Uint32Array(idx), 1));
    var px = Z.mapaNormais(512), texNm = new T.DataTexture(px, 512, 512, T.RGBAFormat, T.UnsignedByteType);
    texNm.wrapS = texNm.wrapT = T.RepeatWrapping; texNm.magFilter = T.LinearFilter; texNm.minFilter = T.LinearMipmapLinearFilter; texNm.generateMipmaps = true; texNm.needsUpdate = true;
    try { var rr = cena.renderer; if (rr && rr.capabilities) texNm.anisotropy = Math.min(8, rr.capabilities.getMaxAnisotropy()); } catch (e0) {}
    var U = { uNm: { value: texNm }, uTime: { value: 0 }, uThr: { value: LIM }, uFluxo: { value: 0.9 }, uEsc: { value: 1 / Math.max(2.5, dx * 2.2) } };
    var mat = new T.MeshStandardMaterial({ color: 0x2f8fc0, roughness: 0.06, metalness: 0.0, transparent: true, depthWrite: false, envMapIntensity: 0.7, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    mat.name = "infagua-lamina";
    mat.onBeforeCompile = function (sh) {
      Object.keys(U).forEach(function (n) { sh.uniforms[n] = U[n]; });
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aS;\nvarying vec3 vS;\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvS=aS;vWp=position;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vS;\nvarying vec3 vWp;\nuniform sampler2D uNm;uniform float uTime;uniform float uThr;uniform float uFluxo;uniform float uEsc;")
        .replace("#include <color_fragment>", CODIGO_COR)
        .replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nnormal=normalize(normal+(viewMatrix*vec4(dn.x*rip,0.0,dn.y*rip,0.0)).xyz);");
    };
    mat.customProgramCacheKey = function () { return "infagua-lamina-1"; };
    var malha = new T.Mesh(geo, mat); malha.name = "infagua-lamina"; malha.frustumCulled = false; malha.renderOrder = 20; malha.raycast = function () {};
    malha.userData.infAgua = true;

    /* ---- os traços (partículas levadas pelo campo de velocidade) */
    var np = Math.min(5000, Math.max(300, Math.round(idx.length / 3 * 0.3))), PX = new Float32Array(np), PZ = new Float32Array(np), vida = new Float32Array(np), idade = new Float32Array(np);
    var pPos = new Float32Array(np * 12), pA = new Float32Array(np * 4), pIdx = new Uint32Array(np * 6), molhadas = null;
    for (k = 0; k < np; k++) { var q4 = k * 4; pIdx.set([q4, q4 + 1, q4 + 2, q4 + 1, q4 + 3, q4 + 2], k * 6); idade[k] = 1e9; }
    var pgeo = new T.BufferGeometry(), pAP = new T.BufferAttribute(pPos, 3), pAA = new T.BufferAttribute(pA, 1);
    pAP.setUsage(T.DynamicDrawUsage); pAA.setUsage(T.DynamicDrawUsage);
    pgeo.setAttribute("position", pAP); pgeo.setAttribute("aA", pAA); pgeo.setIndex(new T.BufferAttribute(pIdx, 1));
    var pmat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false,
      vertexShader: "attribute float aA;varying float vA;void main(){vA=aA;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader: "varying float vA;void main(){gl_FragColor=vec4(0.80,0.92,1.0,vA*0.30);}" });
    var pmalha = new T.Mesh(pgeo, pmat); pmalha.name = "infagua-tracos"; pmalha.frustumCulled = false; pmalha.renderOrder = 21; pmalha.raycast = function () {};
    pmalha.visible = opcoes.particulas !== false;

    var grupo = new T.Group(); grupo.name = "infagua-cena"; grupo.add(malha); grupo.add(pmalha); sc.add(grupo);

    var V = { ok: true, grupo: grupo, malha: malha, info: { tris: idx.length / 3, celulas: N, particulas: np }, tempo: 0, aoQuadro: null };
    var idA = -1, idB = -1, mixT = 0, tAnim = 0, vivo = true;

    /* t -> campo interpolado (h, u, w) em aS e a altura de cada vértice */
    V.setTempo = function (t) {
      if (!vivo) return; V.tempo = t;
      var a = 0; while (a < Q.length - 2 && Q[a + 1].t <= t) a++;
      var b = Math.min(a + 1, Q.length - 1); if (a !== idA) { molhadas = null; } idA = a; idB = b;
      mixT = (b === a) ? 0 : clamp((t - Q[a].t) / (Q[b].t - Q[a].t), 0, 1);
      var A = Q[a], B = Q[b], m = mixT, im = 1 - m;
      for (c = 0; c < N; c++) {
        var h = (A.h[c] * im + B.h[c] * m) / 2000, o = 3 * c;
        aS[o] = h; aS[o + 1] = (A.u[c] * im + B.u[c] * m) / 200; aS[o + 2] = (A.w[c] * im + B.w[c] * m) / 200;
        pos[o + 1] = h >= LIM ? g.zb[c] + h + 0.03 : g.zb[c] - 0.2;
      }
      aPos.needsUpdate = true; aFlow.needsUpdate = true;
    };
    function vel(x, z) {   /* (h, u, w) bilinear no campo atual */
      var fx = (x - g.x0) / dx - 0.5, fz = (z - g.z0) / dx - 0.5, ii = Math.floor(fx), jj = Math.floor(fz);
      if (ii < 0 || jj < 0 || ii >= nx - 1 || jj >= nz - 1) return null;
      var tx = fx - ii, tz = fz - jj, o = (jj * nx + ii) * 3, o2 = o + nx * 3, r = [0, 0, 0], w = [(1 - tx) * (1 - tz), tx * (1 - tz), (1 - tx) * tz, tx * tz], of = [o, o + 3, o2, o2 + 3], m2, q;
      for (m2 = 0; m2 < 4; m2++) for (q = 0; q < 3; q++) r[q] += w[m2] * aS[of[m2] + q];
      return r;
    }
    function reiniciar(kk) {
      if (!molhadas) { molhadas = []; for (var cx = 0; cx < N; cx++) if (aS[3 * cx] > 0.03 && aS[3 * cx + 1] * aS[3 * cx + 1] + aS[3 * cx + 2] * aS[3 * cx + 2] > 0.0064) molhadas.push(cx); }
      var n = molhadas.length; if (!n) { idade[kk] = 1e9; return false; }
      var c2 = molhadas[Math.floor(Math.random() * n)], i2 = c2 % nx, j2 = Math.floor(c2 / nx);
      PX[kk] = g.x0 + (i2 + Math.random()) * dx; PZ[kk] = g.z0 + (j2 + Math.random()) * dx; idade[kk] = 0; vida[kk] = 1.2 + Math.random() * 2.2; return true;
    }
    function zero(kk) { var o = kk * 12, q; for (q = 0; q < 12; q++) pPos[o + q] = 0; for (q = 0; q < 4; q++) pA[kk * 4 + q] = 0; }
    function particulas(dt) {
      if (!pmalha.visible) return;
      var fv = 6, larg = ext * 0.0004, kk;
      for (kk = 0; kk < np; kk++) {
        if (molhadas && kk >= Math.max(40, Math.ceil(molhadas.length * 1.0))) { zero(kk); continue; }   /* ~1 traço por célula rápida: senão vira um risco branco */
        if (idade[kk] >= vida[kk]) { if (!reiniciar(kk)) { zero(kk); continue; } }
        var v = vel(PX[kk], PZ[kk]);
        if (!v || v[0] < 0.02) { idade[kk] = 1e9; zero(kk); continue; }
        var ux = v[1], uz = v[2], sp = Math.sqrt(ux * ux + uz * uz);
        if (sp < 0.05) { idade[kk] = 1e9; zero(kk); continue; }
        PX[kk] += ux * fv * dt; PZ[kk] += uz * fv * dt; idade[kk] += dt;
        var f = Math.min(1, idade[kk] * 2.5, (vida[kk] - idade[kk]) * 2.5), ex = ux / sp, ez = uz / sp, len = clamp(sp * fv * 0.25, larg * 2.0, ext * 0.03);
        var ii = clamp(Math.floor((PX[kk] - g.x0) / dx), 0, nx - 1), jj = clamp(Math.floor((PZ[kk] - g.z0) / dx), 0, nz - 1), cI = jj * nx + ii;
        var y = g.zb[cI] + aS[3 * cI] + 0.05, sx = -ez * larg, sz = ex * larg, tx = PX[kk] - ex * len, tz = PZ[kk] - ez * len, o = kk * 12, a0 = 0.8 * f * clamp((sp - 0.08) / 0.9, 0, 1);
        pPos[o] = PX[kk] - sx; pPos[o + 1] = y; pPos[o + 2] = PZ[kk] - sz; pPos[o + 3] = PX[kk] + sx; pPos[o + 4] = y; pPos[o + 5] = PZ[kk] + sz;
        pPos[o + 6] = tx - sx; pPos[o + 7] = y; pPos[o + 8] = tz - sz; pPos[o + 9] = tx + sx; pPos[o + 10] = y; pPos[o + 11] = tz + sz;
        pA[kk * 4] = a0; pA[kk * 4 + 1] = a0; pA[kk * 4 + 2] = 0; pA[kk * 4 + 3] = 0;
      }
      pAP.needsUpdate = true; pAA.needsUpdate = true;
    }
    var tick = function (dt) {
      if (!vivo) return; dt = Math.min(0.1, dt || 0.016); tAnim += dt; U.uTime.value = tAnim;
      if (V.aoQuadro) { try { V.aoQuadro(dt); } catch (e1) {} }
      particulas(dt);
    };
    var lista = cena.tickExtra; if (lista && lista.push) lista.push(tick);
    V.setParticulas = function (on) { pmalha.visible = !!on; };
    V.destruir = function () {
      if (!vivo) return; vivo = false;
      try { var ix = lista ? lista.indexOf(tick) : -1; if (ix >= 0) lista.splice(ix, 1); } catch (e2) {}
      try { sc.remove(grupo); geo.dispose(); mat.dispose(); texNm.dispose(); pgeo.dispose(); pmat.dispose(); } catch (e3) {}
    };
    V.setTempo(opcoes.tempo || 0);
    return V;
  }

  var API = { ligar: ligar, LIM: LIM };
  global.InfAguaCena = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
