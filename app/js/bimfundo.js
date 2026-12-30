/* =====================================================================
 * bimfundo.js — FUNDO (Padrão | Céu com nuvens | Fim de tarde | Branco | Preto) e GRADE da vista 3D do BIM.
 * Motor puro (sem DOM; o three entra por parâmetro): o js/bim.js aplica; a tela mora em Propriedades › Gráficos da
 * vista 3D (js/gestao.js, _bimPropsVista), no botão "Céu" da barra da vista e na fita Exibir.
 *
 * Por quê (27/10/2026): material de venda e apresentação ao cliente sai com o
 * 3D sem grade e com fundo branco ou preto — antes só por script.
 *   - "padrao" = o fundo do tema (cena transparente sobre o contêiner) e o céu
 *     físico quando há sol; "branco" e "preto" = cor lisa, sem céu.
 *   - "nuvens" e "tarde" (24/12/2026) = foto de céu atrás do modelo, como nas imagens de divulgação que o RT da RA aprovou.
 *     É desenhado só na TELA e nas fotos da vista: prancha, plano de içamento e miniatura seguem no branco (o js/bim.js
 *     acende o céu no quadro da vista e apaga em seguida, então nenhuma foto técnica nasce com nuvem).
 *   - grade: null = a pessoa nunca mexeu (vale o padrão: desligada na tela e fora
 *     da foto HD); true/false = escolha dela, que vale também na foto.
 *   - preferência por pessoa e aparelho (localStorage, chave orcapro:tela:...).
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro:tela:bim-fundo:v1";
  var MODOS = [{ id: "padrao", rotulo: "Padrão" }, { id: "nuvens", rotulo: "Céu com nuvens" }, { id: "tarde", rotulo: "Fim de tarde" }, { id: "branco", rotulo: "Branco" }, { id: "preto", rotulo: "Preto" }];
  var COR = { branco: 0xffffff, preto: 0x000000 };
  var CSS = { branco: "#ffffff", preto: "#000000" };

  /* CÉU: faixa acima do horizonte de uma foto 360° (img/ceus/ORIGEM.txt); nevoa = a cor da foto rente ao horizonte; chao = o
     tom claro abaixo dele, onde o modelo é lido. As cores saem cruas (sRGB), sem o tom da cena: foto de céu não leva exposição. */
  var CEUS = {
    nuvens: { url: "img/ceus/fundo/nuvens.jpg", nevoa: [0.80, 0.84, 0.90], chao: [0.890, 0.910, 0.935], giro: 0.10 },
    tarde: { url: "img/ceus/fundo/tarde.jpg", nevoa: [0.90, 0.86, 0.80], chao: [0.920, 0.898, 0.870], giro: 0.10 }
  };
  var GRAU = Math.PI / 180, CEU_MAX = 35 * GRAU, CEU_FOV = 45;

  function modo(m) { m = String(m || ""); return COR.hasOwnProperty(m) || CEUS.hasOwnProperty(m) ? m : "padrao"; }
  function ceu(m) { m = modo(m); return CEUS.hasOwnProperty(m) ? CEUS[m] : null; }
  function cor(m) { m = modo(m); return COR.hasOwnProperty(m) ? COR[m] : null; }
  /* a cor do contêiner: no céu é a do chão — é ela que aparece no instante em que a foto ainda carrega */
  function css(m) {
    m = modo(m); if (CSS.hasOwnProperty(m)) return CSS[m]; if (!CEUS.hasOwnProperty(m)) return null;
    return "#" + CEUS[m].chao.map(function (v) { return ("0" + Math.round(v * 255).toString(16)).slice(-2); }).join("");
  }
  /* ⚠ O HORIZONTE DESCE COM A CÂMERA. Quem projeta olha a casa de cima (20° a 40°): com o horizonte no lugar físico o céu
     ficaria fora da tela e a pessoa ligaria "Céu" sem ver nada mudar. Ele acompanha 3/4 da inclinação, até 35°. De frente ou
     de baixo (andando no modelo) vale o horizonte de verdade; na vista de topo só resta o tom claro. inc = inclinação da câmera, em radianos (negativa = olhando para baixo) */
  function desvioCeu(inc) { inc = +inc || 0; return inc >= 0 ? 0 : Math.min(CEU_MAX, -inc * 0.75); }
  /* a abertura usada no céu: na ortogonal a câmera do programa tem 1,2° (telefoto), e com ela o céu seria um pedaço borrado de nuvem */
  function fovCeu(fov) { fov = +fov || CEU_FOV; return fov < 20 ? CEU_FOV : fov; }

  /* A malha do céu: um retângulo do tamanho da tela, atrás de tudo, que acha a direção de cada ponto pela câmera que está
     desenhando (vale para a {3D} e para as vistas extras). Nasce INVISÍVEL: quem desenha a vista acende e apaga. */
  function criarCeu(THREE, aoCarregar) {
    var u = { uFoto: { value: null }, uTem: { value: 0 }, uRot: { value: new THREE.Matrix3() }, uTan: { value: new THREE.Vector2(1, 1) },
      uAlfa: { value: 1 }, uGiro: { value: 0 }, uNevoa: { value: new THREE.Vector3(1, 1, 1) }, uChao: { value: new THREE.Vector3(1, 1, 1) } };
    var mat = new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, fog: false,
      vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 0.9999, 1.0); }",
      fragmentShader: "precision highp float; varying vec2 vP; uniform sampler2D uFoto; uniform float uTem, uGiro, uAlfa; uniform mat3 uRot; uniform vec2 uTan; uniform vec3 uNevoa, uChao;\n" +
        "void main(){ vec3 d = normalize(uRot * vec3(vP * uTan, -1.0)); float e = asin(clamp(d.y, -1.0, 1.0));\n" +
        " vec3 baixo = mix(uNevoa, uChao, smoothstep(0.0, 0.10, -e));\n" +
        " vec3 foto = texture2D(uFoto, vec2(fract(atan(d.z, d.x) / 6.2831853 + uGiro), clamp(e / 1.5707963, 0.001, 0.999))).rgb;\n" +
        " gl_FragColor = vec4(mix(baixo, foto, uTem * smoothstep(0.0, 0.09, e)), uAlfa); }" });
    var m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat);
    m.name = "fundo-ceu"; m.frustumCulled = false; m.renderOrder = -1000; m.visible = false; m.userData.foraDaFoto = true;
    m.matrixAutoUpdate = false; m.raycast = function () {};
    var fotos = {}, atual = null, giro = new THREE.Matrix4(), eixo = new THREE.Vector3();
    m.onBeforeRender = function (r, cena, cam) {
      var e = cam.matrixWorld.elements, n = Math.sqrt(e[8] * e[8] + e[9] * e[9] + e[10] * e[10]) || 1;
      /* ⚠ o desvio GIRA a câmera do céu em volta do eixo horizontal dela. Somar o ângulo à altura de cada ponto (a 1ª versão) fazia do
         horizonte um cone, e ele saía curvo na tela, como uma lente olho de peixe */
      eixo.set(e[0], e[1], e[2]).normalize();
      giro.makeRotationAxis(eixo, desvioCeu(Math.asin(Math.max(-1, Math.min(1, -e[9] / n))))).multiply(cam.matrixWorld);
      u.uRot.value.setFromMatrix4(giro);
      var t = Math.tan(fovCeu(cam.fov) * GRAU / 2) / (cam.zoom || 1), a = cam.aspect || 1;
      u.uTan.value.set(t * a, t);
      mat.uniformsNeedUpdate = true;
    };
    m.userData.definir = function (id) {
      var c = ceu(id); atual = c ? modo(id) : null; if (!c) return false;
      u.uNevoa.value.fromArray(c.nevoa); u.uChao.value.fromArray(c.chao); u.uGiro.value = c.giro;
      var f = fotos[atual]; u.uTem.value = f && f.pronta ? 1 : 0; if (f) { u.uFoto.value = f.tex; return true; }
      f = fotos[atual] = { pronta: false, tex: null }; var meu = atual;
      f.tex = new THREE.TextureLoader().load(c.url, function () { f.pronta = true; if (atual === meu) { u.uFoto.value = f.tex; u.uTem.value = 1; } if (aoCarregar) aoCarregar(meu); },
        undefined, function () { delete fotos[meu]; });   /* sem a foto (arquivo ausente) fica o degradê liso; a próxima troca tenta de novo */
      f.tex.generateMipmaps = false; f.tex.minFilter = THREE.LinearFilter; f.tex.magFilter = THREE.LinearFilter; f.tex.wrapS = THREE.RepeatWrapping;
      u.uFoto.value = f.tex; return true;
    };
    m.userData.alfa = function (a) { u.uAlfa.value = a; mat.uniformsNeedUpdate = true; };   /* js/bimrealce.js marca o céu com alfa 0 */
    m.userData.pronta = function () { return !!(atual && fotos[atual] && fotos[atual].pronta); };
    return m;
  }
  /* contorno/arestas escuros somem no preto: nele as linhas ficam claras */
  function contorno(m, padrao) { return modo(m) === "preto" ? 0xe6e6e6 : padrao; }
  /* no céu a grade começa apagada: ela vai até 100 m e passaria por cima das nuvens; a pessoa ainda pode ligar (G) */
  /* no Realista, o fundo "Padrão" vira céu: fundo branco sem horizonte era o que mais denunciava maquete. A preferência gravada não muda */
  function efetivo(m, realista) { m = modo(m); return realista && m === "padrao" ? "nuvens" : m; }
  function gradeEfetiva(g, m) { return ceu(m) ? false : (g === null || g === undefined ? false : !!g); }

  function ler(st) {
    var r = { fundo: "padrao", grade: null };
    try {
      st = st || (typeof localStorage !== "undefined" ? localStorage : null);
      var raw = st ? st.getItem(CHAVE) : null, o = raw ? JSON.parse(raw) : null;
      if (o && typeof o === "object") { r.fundo = modo(o.fundo); r.grade = typeof o.grade === "boolean" ? o.grade : null; }
    } catch (e) { /* storage ausente ou corrompido: volta ao padrão, nunca trava a tela */ }
    return r;
  }
  function gravar(pref, st) {
    try {
      st = st || (typeof localStorage !== "undefined" ? localStorage : null);
      if (!st) return false;
      st.setItem(CHAVE, JSON.stringify({ fundo: modo(pref && pref.fundo), grade: pref && typeof pref.grade === "boolean" ? pref.grade : null }));
      return true;
    } catch (e) { return false; }
  }

  var BimFundo = { CHAVE: CHAVE, MODOS: MODOS, modo: modo, cor: cor, css: css, ceu: ceu, desvioCeu: desvioCeu, fovCeu: fovCeu, criarCeu: criarCeu, contorno: contorno, gradeEfetiva: gradeEfetiva, efetivo: efetivo, ler: ler, gravar: gravar };
  global.BimFundo = BimFundo;
  if (typeof module !== "undefined" && module.exports) module.exports = BimFundo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
