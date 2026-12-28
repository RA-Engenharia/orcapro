/* =====================================================================
 * bimcorviva.js — A LUZ E A COR DO MODELO NO 3D. Motor puro (sem DOM; o three entra por parâmetro): o js/bim.js aplica.
 *
 * Por quê (24/12/2026): o RT da RA pediu "verificar se a cor deve ficar mais viva" e "as paredes mais vivas também". Medido na
 * casinha de teste: a tinta creme da parede (233, 227, 215) chegava na tela (226, 226, 225), cinza. Eram duas causas somadas:
 *   1. o ambiente era AZULADO (sala do reflexo 0x9fb0c4, luz de preenchimento 0xbfd8ee, chão do hemisfério 0x223344): luz azul
 *      sobre tinta creme, reboco ou madeira apaga o amarelo, que é justamente a cor deles;
 *   2. a curva de tom ACES mistura os três canais perto do branco: face clara no sol perdia o resto da cor.
 * Conserto: ambiente NEUTRO e a curva "neutra" (PBR Neutral, do Khronos, a mesma opção "Neutra (cor fiel)" do
 * render), que devolve a cor cadastrada até 76% do brilho e só comprime dali para cima, sem trocar o matiz.
 *
 * ⚠ O three vendorizado do modelador é o r150, que ainda não tem a curva neutra. Ele tem o gancho para isso: a função
 *   CustomToneMapping do ShaderChunk, que vem vazia. `instalar` escreve a curva nela UMA vez, antes de o primeiro material compilar.
 *   Se uma versão futura mudar o texto do gancho, `instalar` devolve a ACES de sempre em vez de uma tela sem curva nenhuma.
 * ⚠ Os números das luzes são ENERGIA LINEAR lida direto do hex (ver `luzNum` no js/bim.js): não passar por conversão de sRGB.
 *
 * QUANTA LUZ CHEGA EM CADA FACE (24/12/2026). A curva neutra só devolve a cor cadastrada se a luz da face fica perto de 1. Com o teto
 * claro da sala e o céu do hemisfério somados ao sol, a face de cima recebia 3,7 vezes a cor dela e a parede 1,1: todo piso estourava (a
 * grama saía verde-limão, o concreto amarelo, a madeira clara quase branca). Agora a luz de cima é perto da das paredes. `RESPOSTA`
 * é o quanto cada luz, sozinha e com força 1, entrega em cada face (medida no navegador, com o three do modelador); a soma é linear, e
 * `luzNaFace` faz essa conta. O teste cobra a faixa de cada face: mexeu numa força, ele diz qual face estourou ou escureceu.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* a cor de fábrica da parede: branco neve. Quem quiser cor pinta (o RT da RA, 24/12/2026: parede creme faz a pessoa achar que o projeto é creme) */
  var BRANCO_NEVE = 0xfbfbfb;
  /* a laje de fábrica: cinza de concreto, sem tom. O azulado de antes (0x9aa7b4) só parecia cinza sob a luz azulada antiga */
  var CONCRETO = 0xb7b7b4;
  /* pilar e viga: o mesmo cinza, um pouco mais fechado, para a estrutura se destacar da laje e da parede branca */
  var CONCRETO_ARMADO = 0xa2a4a3;
  /* exposição e intensidade de cada luz: `normal` é a tela de todo dia; `ultra` é o botão de qualidade máxima; `real` é o sol do estilo
     Realista (com sombra). `linha` são os multiplicadores da linha oculta: lá não há reflexo do ambiente e a face tem de sair branca.
     ⚠ NEUTRAS de propósito: com a parede branca de fábrica, qualquer tom na luz aparece nela inteira, e o branco sai creme ou azulado. */
  var LUZ = {
    ceu: { cor: 0xffffff, chao: 0xffffff, forca: 0.30 },
    sol: { cor: 0xffffff, forca: 0.70, ultra: 0.82, real: 0.82 },
    contra: { cor: 0xf4f4f4, forca: 0.35, ultra: 0.42 },
    expo: { normal: 1.15, ultra: 1.2 },
    linha: { ceu: 2.07, chao: 1.24, sol: 1.43, contra: 1.09 }
  };
  /* A LUZ DO REALISTA (NativRender, passo 1): sol mais forte e de frente-lado, ambiente mais baixo — sem isto a fachada saía chapada e
     a sombra sumia. `dentro` é o que vale com a câmera dentro de um cômodo: com o ambiente baixo de fora, o interior ficava escuro.
     Só intensidades (as cores continuam neutras: a parede branca continua branca). */
  var REALISTA = {
    az: 55, el: 38,
    fora: { sol: 2.3, hemi: 0.18, fill: 0.05, env: 0.42, expo: 1.05 },
    dentro: { sol: 2.3, hemi: 0.42, fill: 0.16, env: 0.72, expo: 1.16 }
  };
  /* a câmera está dentro de um cômodo? (polígono na planta e altura entre o piso e o teto).
     ⚠ FOLGA na borda: o vão da porta fica fora dos dois polígonos (a espessura da parede) e a luz piscava ao passar */
  var FOLGA_PORTA = 0.25;
  function dentroDe(ambientes, p) {
    var i, j, k, a, c, dentro;
    for (i = 0; i < (ambientes || []).length; i++) {
      a = ambientes[i] && ambientes[i].calc; c = a && a.contorno;
      if (!c || c.length < 3 || p.y < a.base || p.y > a.base + 3.6) continue;
      dentro = false;
      for (k = 0, j = c.length - 1; k < c.length; j = k++) {
        if ((c[k].z > p.z) !== (c[j].z > p.z) && p.x < (c[j].x - c[k].x) * (p.z - c[k].z) / (c[j].z - c[k].z) + c[k].x) dentro = !dentro;
        var ex = c[j].x - c[k].x, ez = c[j].z - c[k].z, t = Math.max(0, Math.min(1, ((p.x - c[k].x) * ex + (p.z - c[k].z) * ez) / (ex * ex + ez * ez || 1)));
        if (Math.pow(p.x - c[k].x - ex * t, 2) + Math.pow(p.z - c[k].z - ez * t, 2) <= FOLGA_PORTA * FOLGA_PORTA) return true;
      }
      if (dentro) return true;
    }
    return false;
  }

  /* a sala que vira o reflexo do ambiente: [cor, largura, altura, fundo, x, y, z, ganho]. As quatro paredes claras e o teto fraco: é o
     que equilibra a face de cima, que já recebe o sol quase inteiro, com as paredes */
  var SALA = { cor: 0xb6b6b6, tam: [24, 18, 24], placas: [
    [0xffffff, 16, 1, 16, 0, 8.5, 0, 0.26],      /* teto */
    [0xffffff, 1, 10, 12, -11.5, 2, -3, 1.00],   /* parede da esquerda */
    [0xffffff, 1, 10, 12, 11.5, 2, 4, 1.54],     /* parede da direita */
    [0xffffff, 12, 10, 1, 3, 2, 11.5, 1.08],     /* parede da frente */
    [0xffffff, 12, 10, 1, -3, 2, -11.5, 0.58],   /* parede do fundo: a mais fraca, para o canto da parede branca aparecer */
    [0xffffff, 16, 1, 16, 0, -8.5, 0, 0.60]      /* piso claro: a luz que sobe para o forro */
  ] };
  var FACES = ["topo", "px", "pz", "nx", "nz", "baixo"];
  /* [topo, +x, +z, -x, -z, baixo] de cada lado da sala (teto, esquerda, direita, frente, fundo, piso) e de cada luz, com força 1 */
  var RESPOSTA = {
    lados: [[0.698, 0.070, 0.070, 0.079, 0.070, 0], [0.024, 0, 0.008, 0.322, 0.032, 0.008], [0.024, 0.298, 0.032, 0, 0.008, 0.008],
      [0.032, 0.032, 0.353, 0.008, 0, 0.008], [0.032, 0.008, 0, 0.032, 0.361, 0.008], [0, 0.079, 0.070, 0.070, 0.070, 0.698]],
    ceu: [0.957, 0.471, 0.471, 0.471, 0.471, 0], chao: [0, 0.471, 0.471, 0.471, 0.471, 0.957],
    sol: [0.847, 0.518, 0.345, 0, 0, 0], contra: [0.471, 0, 0, 0.753, 0.565, 0]
  };
  /* A SOMBRA EM LISTRAS (24/12/2026). O mapa de sombra do Realista guarda uma profundidade a cada 2 a 4 cm de obra. Na face quase paralela ao
     sol (a da frente), a profundidade anda mais que a folga entre um ponto e o vizinho e a face faz sombra nela mesma: a alma da viga de aço
     saía listrada em diagonal, e a parede branca, granulada. A folga precisa acompanhar o tamanho do ponto: 1,5 ponto (o borrão da sombra) x a
     tangente do ângulo entre o sol e a face. Fica em pontos do mapa; a câmera da sombra tem 2 raios de largura e 4 de fundo, daí o 2 x mapa.
     ⚠ Mais que isso descola a sombra do pé do pilar. */
  var FOLGA_SOMBRA = 4.9;
  function viesDaSombra(mapa) { return -FOLGA_SOMBRA / (2 * Math.max(256, +mapa || 2048)); }
  function ladoDaPlaca(p) { return p[5] > 5 ? 0 : p[5] < -5 ? 5 : p[4] < -5 ? 1 : p[4] > 5 ? 2 : p[6] > 0 ? 3 : 4; }
  /* a luz que chega em cada face, já com a exposição: 1 = a cor cadastrada. modo: "normal" | "real" (sol do Realista) | "sombra" (sem sol) */
  function luzNaFace(modo, L, S) {
    L = L || LUZ; S = S || SALA;
    function v(hex) { return (hex >> 8 & 255) / 255; }
    var sol = modo === "sombra" ? 0 : modo === "real" ? L.sol.real : L.sol.forca, out = {};
    FACES.forEach(function (f, i) {
      var s = RESPOSTA.ceu[i] * v(L.ceu.cor) * L.ceu.forca + RESPOSTA.chao[i] * v(L.ceu.chao) * L.ceu.forca + RESPOSTA.sol[i] * sol + RESPOSTA.contra[i] * v(L.contra.cor) * L.contra.forca;
      S.placas.forEach(function (p) { s += RESPOSTA.lados[ladoDaPlaca(p)][i] * v(p[0]) * p[7]; });
      out[f] = s * L.expo.normal;
    });
    return out;
  }
  /* A LUZ DO RETRATO DA PEÇA (js/retratopeca.js): a foto da porta, da janela e do componente foi acertada com esta, de frente e de perto,
     peça por peça. ⚠ Não trocar pela da tela: as fotos da lista saem mais escuras e o alumínio perde o brilho de cima. */
  var ESTUDIO = {
    LUZ: { ceu: { cor: 0xffffff, chao: 0x3c3c3c, forca: 0.62 }, sol: { cor: 0xffffff, forca: 1.0 }, contra: { cor: 0xf4f4f4, forca: 0.38 } },
    SALA: { cor: 0xb6b6b6, tam: [24, 18, 24], placas: [
      [0xffffff, 16, 1, 16, 0, 8.5, 0, 2.2], [0xf3f4f6, 1, 10, 12, -11.5, 2, -3, 1.35], [0xfaf7f2, 1, 10, 12, 11.5, 2, 4, 1.35], [0xd2d2d2, 16, 1, 16, 0, -8.5, 0, 0.6]
    ] }
  };

  /* ---- a curva neutra ---- */
  var INICIO = 0.8 - 0.04, BRANQUEIA = 0.10, BASE = 0.04;
  /* a conta em JavaScript, igual à do shader (o teste mede a cor por aqui). rgb linear de 0 a ... → rgb linear de 0 a 1 */
  function tom(rgb, expo) {
    var r = rgb[0] * expo, g = rgb[1] * expo, b = rgb[2] * expo, x = Math.min(r, g, b);
    var d0 = x < 0.08 ? x - 6.25 * x * x : BASE;
    r -= d0; g -= d0; b -= d0;
    var pico = Math.max(r, g, b);
    if (pico < INICIO) return [r, g, b];
    var d = 1 - INICIO, novo = 1 - d * d / (pico + d - INICIO), k = novo / pico;
    r *= k; g *= k; b *= k;
    var m = 1 - 1 / (BRANQUEIA * (pico - novo) + 1);
    return [r + (novo - r) * m, g + (novo - g) * m, b + (novo - b) * m];
  }
  function f(n) { var s = String(n); return s.indexOf(".") < 0 ? s + ".0" : s; }
  var GANCHO = "vec3 CustomToneMapping( vec3 color ) { return color; }";
  var GLSL = "vec3 CustomToneMapping( vec3 color ) {\n" +
    "  color *= toneMappingExposure;\n" +
    "  float menor = min( color.r, min( color.g, color.b ) );\n" +
    "  color -= menor < 0.08 ? menor - 6.25 * menor * menor : " + f(BASE) + ";\n" +
    "  float pico = max( color.r, max( color.g, color.b ) );\n" +
    "  if ( pico < " + f(INICIO) + " ) return color;\n" +
    "  float d = 1.0 - " + f(INICIO) + ";\n" +
    "  float novo = 1.0 - d * d / ( pico + d - " + f(INICIO) + " );\n" +
    "  color *= novo / pico;\n" +
    "  return mix( color, vec3( novo ), 1.0 - 1.0 / ( " + f(BRANQUEIA) + " * ( pico - novo ) + 1.0 ) );\n" +
    "}";
  /* escreve a curva no gancho do three e devolve o valor para `renderer.toneMapping` */
  function instalar(THREE) {
    var c = THREE && THREE.ShaderChunk, t = c && c.tonemapping_pars_fragment;
    if (typeof t !== "string") return THREE ? THREE.ACESFilmicToneMapping : null;
    if (t.indexOf(GLSL) >= 0) return THREE.CustomToneMapping;
    if (t.indexOf(GANCHO) < 0) return THREE.ACESFilmicToneMapping;
    c.tonemapping_pars_fragment = t.replace(GANCHO, GLSL);
    return THREE.CustomToneMapping;
  }
  /* o nome da curva em uso, para o estado do estilo e para os testes */
  function nome(THREE, valor) { return valor === THREE.NoToneMapping ? "nenhum" : valor === THREE.CustomToneMapping ? "neutro" : "aces"; }

  /* a cena do ambiente (o PMREM transforma em reflexo). `luz(hex)` é o `luzNum` do js/bim.js; `sala` = a SALA (padrão) ou a do ESTUDIO. Devolve { cena, soltar } */
  function ambiente(THREE, luz, sala) {
    var cena = new THREE.Scene(), s = sala || SALA, t = s.tam;
    cena.add(new THREE.Mesh(new THREE.BoxGeometry(t[0], t[1], t[2]), new THREE.MeshStandardMaterial({ side: THREE.BackSide, roughness: 1, metalness: 0, color: luz(s.cor) })));
    s.placas.forEach(function (p) {
      var m = new THREE.Mesh(new THREE.BoxGeometry(p[1], p[2], p[3]), new THREE.MeshBasicMaterial());
      m.material.color.copy(luz(p[0])).multiplyScalar(p[7]); m.position.set(p[4], p[5], p[6]);
      cena.add(m);
    });
    return { cena: cena, soltar: function () { cena.traverse(function (o) { if (o.material && o.material.dispose) o.material.dispose(); if (o.geometry && o.geometry.dispose) o.geometry.dispose(); }); } };
  }

  /* FOLHAGEM (25/12/2026): folha, flor e tronco de planta (js/familiaspais.js) são lâminas finas aos milhares; a linha de contorno de cada uma, somada,
     virava uma mancha cinza por cima do verde. No sombreado e no realista a planta vai SEM contorno; na linha oculta as arestas são o desenho dela.
     Grama e forração ficam de fora: ali a linha delimita o canteiro. */
  function ehFolhagem(nome) { return /^(folha (verde|variegada)|flor |tronco palmeira|casca de arvore)/i.test(String(nome || "")); }

  var BimCorViva = { REALISTA: REALISTA, dentroDe: dentroDe, ehFolhagem: ehFolhagem, BRANCO_NEVE: BRANCO_NEVE, CONCRETO: CONCRETO, CONCRETO_ARMADO: CONCRETO_ARMADO, LUZ: LUZ, SALA: SALA, ESTUDIO: ESTUDIO, RESPOSTA: RESPOSTA, luzNaFace: luzNaFace, FOLGA_SOMBRA: FOLGA_SOMBRA, viesDaSombra: viesDaSombra, GLSL: GLSL, GANCHO: GANCHO, tom: tom, instalar: instalar, nome: nome, ambiente: ambiente };
  if (!global.BimCorViva) global.BimCorViva = BimCorViva;   /* o js/bim.js também o importa (demo do site): vale o que o app carregou, que é o da versão */
  if (typeof module !== "undefined" && module.exports) module.exports = BimCorViva;
})(typeof window !== "undefined" ? window : globalThis);
