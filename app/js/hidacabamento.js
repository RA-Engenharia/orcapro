/* =====================================================================
 * hidacabamento.js (HidAcabamento) — A PELE DO PLÁSTICO, gerada por código (27/12/2026).
 *
 * Pedido do Rogério: "tem que chegar a textura também do mesmo jeito". O material das peças era cor + rugosidade constantes: o PVC cinza e a tampa
 * de ABS saíam lisos como tinta. Peça injetada tem o granulado do molde e o brilho varia um pouco na superfície; polietileno rotomoldado tem a
 * ondulação larga ("casca de laranja").
 *
 * COMO: um ruído no espaço (posição no mundo, em mm) inclina a normal e varia a rugosidade dentro do próprio material do three.js
 * (onBeforeCompile). Não precisa de uv nem de imagem — nenhuma foto de fabricante vira textura — e some sozinho de longe (quando o grão fica
 * menor que o pixel ele vira chiado, então a força cai com a distância).
 *
 * SOMBRA DE CONTATO: o vértice traz `hidEsc` (js/hidpecafoto.js oclusao: quanto do céu dele está tapado) e a luz da peça é multiplicada por (1 − esc) — difusa e reflexo
 * juntos, no fim da conta. Só o mapa de sombra da cena deixava o fundo da bolsa e o canto embaixo da aba claros. ⚠ Geometria sem o atributo lê 0 (WebGL): nada muda nela.
 *
 * MATERIAL DE OBRA (28/12/2026, caixa de passagem elétrica enterrada): concreto, tijolo e brita não são peça injetada. `nuvem` mancha a COR em três escalas (o cimento e o
 * barro nunca saem da mesma cor de ponta a ponta) e `pedra` divide a superfície em pedras de tom próprio com o vão escuro. Tipo sem esses campos gera o mesmo programa de antes.
 *
 *   HidAcabamento.aplicar(material, "plastico" | "acetinado" | "fosco" | "polietileno" | "concreto" | "barro" | "brita") → o mesmo material
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — aparência: tamanho do grão (mm), inclinação da normal e variação do brilho; nenhum valor de norma */
  var TIPOS = {
    plastico: { grao: 2.4, relevo: 0.008, mancha: 0.12, nome: "PVC injetado polido" },
    acetinado: { grao: 0.9, relevo: 0.14, mancha: 0.05, nome: "PVC injetado acetinado (granulado fino do molde)" },
    fosco: { grao: 1.1, relevo: 0.25, mancha: 0.02, nome: "ABS texturizado fosco (tampa)" },
    polietileno: { grao: 6, relevo: 0.07, mancha: 0.14, nome: "polietileno rotomoldado" },
    liso: { grao: 1, relevo: 0, mancha: 0, nome: "sem granulado: só a sombra de contato" },
    concreto: { grao: 3, relevo: 0.2, mancha: 0.05, nuvem: 0.16, nome: "concreto e argamassa: poro fino e mancha de cimento" },
    barro: { grao: 4, relevo: 0.3, mancha: 0.05, nuvem: 0.34, nome: "tijolo maciço: barro queimado" },
    brita: { grao: 5, relevo: 0.25, mancha: 0.05, nuvem: 0.12, pedra: 17, nome: "brita 1" }
  };
  /* LUZ DE CATÁLOGO: a luz do estúdio da foto, medida pixel a pixel. A malha foi posta na câmera da foto (paralela, calibrada nos cantos da tampa) e a cor de cada ponto
     foi ajustada por mínimos quadrados a uma função suave da NORMAL (harmônicos esféricos até a 2ª ordem, por canal, em cor linear) × (1 − sombra de contato). São 27
     números por peça: nenhum pedaço da foto entra no programa. Quem usa: a miniatura (material) e a folha (`tom`), com o giro da vista — a luz anda com a câmera.
     `az` = azimute da câmera da foto em graus (x → z); `tampa` e `escuro` = tom chapado medido (0–255) da tampa e dos sulcos/fundo da boca. */
  var LUZ = {
    caixa_gordura: { az: -46, corpo: [[0.1051, 0.1192, 0.1491], [-0.0848, -0.0819, -0.0761], [0.0118, 0.0222, 0.0519], [0.0202, 0.0203, 0.013], [-0.0254, -0.0402, -0.0806], [0.0261, 0.0372, 0.068], [-0.0151, -0.0155, -0.0192], [-0.02, -0.0179, -0.0159], [0.0686, 0.0733, 0.089]], tampa: [94, 94, 94], escuro: [30, 33, 40] },
    caixa_inspecao: { az: -65.9, corpo: [[0.094, 0.1262, 0.1548], [0.0456, 0.0618, 0.091], [-0.0034, 0.0122, 0.0442], [-0.0439, -0.0282, -0.0334], [-0.1261, -0.1645, -0.2206], [0.0939, 0.113, 0.1517], [-0.0079, 0.0009, 0.007], [0.0525, 0.07, 0.1032], [-0.0014, -0.0042, -0.0088]], tampa: [68, 68, 68], escuro: [36, 41, 47] }
  };
  function linear(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function base9(x, y, z) { return [1, x, y, z, x * y, y * z, 3 * z * z - 1, x * z, x * x - y * y]; }
  /* os 9 coeficientes (cor linear) de um papel da peça; tom chapado = só o primeiro */
  function coefs(luz, papel) { var L = typeof luz === "string" ? LUZ[luz] : luz, c = L && L[papel]; if (!c) return null; if (typeof c[0] !== "number") return c; var o = [c.map(linear)], i; for (i = 1; i < 9; i++) o.push([0, 0, 0]); return o; }
  /* a cor (0–255, sRGB) do ponto de normal n e oclusão esc visto com a luz da foto; giro = radianos que a vista girou em relação à foto */
  function tom(luz, papel, nx, ny, nz, esc, giro) {
    var C = coefs(luz, papel); if (!C) return null; var g = giro || 0, c = Math.cos(g), s = Math.sin(g), B = base9(nx * c + nz * s, ny, -nx * s + nz * c), k = 1 - Math.max(-1, Math.min(1, esc || 0)), o = [0, 0, 0], i, e;
    for (e = 0; e < 3; e++) { for (i = 0; i < 9; i++) o[e] += B[i] * C[i][e]; o[e] = Math.max(0, Math.min(1, o[e] * k)); o[e] = 255 * (o[e] <= 0.0031308 ? o[e] * 12.92 : 1.055 * Math.pow(o[e], 1 / 2.4) - 0.055); }
    return o;
  }
  function n(v) { var s = String(v); return s.indexOf(".") < 0 ? s + ".0" : s; }
  /* os pontos do programa do three.js em que o código entra (o teste confere que eles existem na versão embarcada) */
  var GANCHOS = { vert: ["#include <common>", "#include <project_vertex>"], frag: ["#include <common>", "#include <roughnessmap_fragment>", "#include <normal_fragment_maps>", "#include <output_fragment>"] };
  /* mancha de cor e pedras (só os tipos que as pedem) */
  function corDaObra(T) {
    return (T.nuvem ? "\ndiffuseColor.rgb *= 1.0 + " + n(T.nuvem) + " * ( hidN( vHidP / 110.0 ) + 0.8 * hidN( vHidP / 31.0 ) + 0.6 * hidN( vHidP / 6.0 ) - 1.2 );" : "") +
      (T.pedra ? "\n{ vec3 hq = hidV( vHidP / " + n(T.pedra) + " ); diffuseColor.rgb *= mix( 0.3, 1.0, smoothstep( 0.02, 0.2, hq.y - hq.x ) ) * ( 0.68 + 0.6 * hq.z ); }" : "");
  }
  var PEDRAS = "vec3 hidV( vec3 x ) { vec3 i = floor( x ), f = fract( x ); float d1 = 9.0, d2 = 9.0, t = 0.0;\n" +
    " for ( int a = -1; a <= 1; a ++ ) for ( int b = -1; b <= 1; b ++ ) for ( int c = -1; c <= 1; c ++ ) { vec3 g = vec3( float( a ), float( b ), float( c ) ), k = i + g;\n" +
    "  vec3 r = g + vec3( hidH( k ), hidH( k + 7.13 ), hidH( k + 13.71 ) ) - f; float d = dot( r, r ); if ( d < d1 ) { d2 = d1; d1 = d; t = hidH( k + 3.37 ); } else if ( d < d2 ) d2 = d; }\n" +
    " return vec3( sqrt( d1 ), sqrt( d2 ), t ); }";
  function programa(sh, T, E) {
    sh.vertexShader = sh.vertexShader.replace(GANCHOS.vert[0], GANCHOS.vert[0] + "\nattribute float hidEsc;\nvarying float vHidE;\nvarying vec3 vHidP;")
      .replace(GANCHOS.vert[1], GANCHOS.vert[1] + "\nvHidE = hidEsc;\n{ vec4 hidW = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n hidW = instanceMatrix * hidW;\n#endif\n vHidP = ( modelMatrix * hidW ).xyz * 1000.0; }");
    sh.fragmentShader = sh.fragmentShader.replace(GANCHOS.frag[0], GANCHOS.frag[0] + "\nvarying float vHidE;\nvarying vec3 vHidP;\n" +
      "float hidH( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }\n" +
      "float hidN( vec3 x ) { vec3 i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );\n" +
      " return mix( mix( mix( hidH( i ), hidH( i + vec3( 1, 0, 0 ) ), f.x ), mix( hidH( i + vec3( 0, 1, 0 ) ), hidH( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),\n" +
      "  mix( mix( hidH( i + vec3( 0, 0, 1 ) ), hidH( i + vec3( 1, 0, 1 ) ), f.x ), mix( hidH( i + vec3( 0, 1, 1 ) ), hidH( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }" + (T.pedra ? "\n" + PEDRAS : ""))
      .replace(GANCHOS.frag[1], GANCHOS.frag[1] + "\nroughnessFactor = clamp( roughnessFactor * ( 1.0 + " + n(T.mancha) + " * ( 2.0 * hidN( vHidP / 14.0 ) - 1.0 ) ), 0.04, 1.0 );" + corDaObra(T))
      .replace(GANCHOS.frag[2], GANCHOS.frag[2] + "\n{ vec3 hp = vHidP / " + n(T.grao) + "; float hk = " + n(T.relevo) + " * ( 1.0 - smoothstep( 0.3, 1.1, length( fwidth( hp ) ) ) );\n" +
        " if ( hk > 0.0005 ) { float h0 = hidN( hp ); vec3 hg = vec3( hidN( hp + vec3( 0.35, 0, 0 ) ) - h0, hidN( hp + vec3( 0, 0.35, 0 ) ) - h0, hidN( hp + vec3( 0, 0, 0.35 ) ) - h0 ) / 0.35;\n" +
        "  hg = ( viewMatrix * vec4( hg, 0.0 ) ).xyz; hg -= dot( hg, normal ) * normal; normal = normalize( normal - hk * hg ); } }")
      .replace(GANCHOS.frag[3], (E ? "{ vec3 hw = inverseTransformDirection( normal, viewMatrix ); hw = vec3( hw.x * hidG.x + hw.z * hidG.y, hw.y, -hw.x * hidG.y + hw.z * hidG.x );\n" +
        " outgoingLight = max( vec3( 0.0 ), hidL[0] + hidL[1] * hw.x + hidL[2] * hw.y + hidL[3] * hw.z + hidL[4] * hw.x * hw.y + hidL[5] * hw.y * hw.z + hidL[6] * ( 3.0 * hw.z * hw.z - 1.0 ) + hidL[7] * hw.x * hw.z + hidL[8] * ( hw.x * hw.x - hw.y * hw.y ) ); }\n" : "") +
        "outgoingLight *= 1.0 - clamp( vHidE, -1.0, 1.0 );\n" + GANCHOS.frag[3]);
    if (E) { sh.uniforms.hidL = { value: E.L }; sh.uniforms.hidG = { value: E.g }; sh.fragmentShader = "uniform vec3 hidL[9];\nuniform vec2 hidG;\n" + sh.fragmentShader; }
  }
  function aplicar(mat, tipo) {
    var T = TIPOS[tipo]; if (!mat || !T) return mat;
    mat.onBeforeCompile = function (sh) { programa(sh, T); };
    mat.customProgramCacheKey = function () { return "hidacab:" + tipo; };   /* sem a chave o three.js reaproveita o programa de outro material com os mesmos parâmetros */
    if (mat.userData) mat.userData.hidAcabamento = tipo;
    return mat;
  }
  /* os materiais das peças feitas da foto, pelo nome que a família usa (minúsculas). A cor é a do plástico sem luz: sob a luz da cena ela dá os tons medidos na foto.
     ⚠ o js/bim.js (FAM_PBR) tem as mesmas cores para a peça posta como família — o teste cobra que as duas tabelas sejam iguais, senão a caixa do traçado e a da biblioteca saem diferentes */
  var MATERIAIS = {
    "pvc cinza tigre": { cor: 0x4d5869, rug: 0.46, verniz: 0.3, env: 0.55, tipo: "acetinado" },
    "tampa preta tigre": { cor: 0x47484a, rug: 0.85, verniz: 0, env: 0.45, tipo: "liso" },
    "sombra da peça": { cor: 0x16191e, rug: 1, verniz: 0, env: 0.12, tipo: "liso" },
    /* registro de esfera monobloco: o matiz é o da foto da ficha (meio-tom do corpo #AE826F, alavanca #E97049), no brilho que a luz da cena pede */
    "pvc marrom polido": { cor: 0x7e6456, rug: 0.34, verniz: 0.55, env: 0.55, tipo: "plastico" },
    "alavanca laranja": { cor: 0xe0482a, rug: 0.42, verniz: 0.35, env: 0.7, tipo: "plastico" }
  };
  function material(THREE, nome) {
    var d = MATERIAIS[String(nome || "").toLowerCase()]; if (!d) return null;
    var o = { color: new THREE.Color(d.cor), roughness: d.rug, metalness: 0, side: THREE.DoubleSide }, m = d.verniz ? new THREE.MeshPhysicalMaterial(o) : new THREE.MeshStandardMaterial(o);
    if (d.verniz) { m.clearcoat = d.verniz; m.clearcoatRoughness = 0.42; } m.envMapIntensity = d.env; m.name = "peca:" + String(nome).toLowerCase();
    return aplicar(m, d.tipo);
  }
  /* a peça na LUZ DA FOTO (miniatura): troca a luz da cena pela do catálogo; THREE = a biblioteca da página */
  function estudio(THREE, mat, tipo, luz, papel, giro) {
    var C = coefs(luz, papel), T = TIPOS[tipo] || TIPOS.liso; if (!C) return aplicar(mat, tipo);
    T = { grao: T.grao, relevo: T.relevo * 0.25, mancha: T.mancha };   /* na luz da foto o granulado cheio vira chiado */
    var E = { L: C.map(function (c) { return new THREE.Vector3(c[0], c[1], c[2]); }), g: new THREE.Vector2(Math.cos(giro || 0), Math.sin(giro || 0)) };
    mat.onBeforeCompile = function (sh) { programa(sh, T, E); }; mat.customProgramCacheKey = function () { return "hidestudio:" + (tipo || "liso"); }; mat.toneMapped = false;
    return mat;
  }
  var HidAcabamento = { VERSAO: 1, LUZ: LUZ, tom: tom, coefs: coefs, estudio: estudio, TIPOS: TIPOS, GANCHOS: GANCHOS, programa: programa, aplicar: aplicar, MATERIAIS: MATERIAIS, material: material };
  /* hid:geometria-fim */
  global.HidAcabamento = HidAcabamento;
  if (typeof module !== "undefined" && module.exports) module.exports = HidAcabamento;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
