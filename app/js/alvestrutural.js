/* =====================================================================
 * alvestrutural.js — CÁLCULO DE PAREDES DE ALVENARIA ESTRUTURAL (motor PURO, ES5, sem DOM, Node-testável; 24/12/2026).
 *
 * Bloco de CONCRETO e bloco CERÂMICO estrutural, de casa térrea a edifício baixo. Do modelo (paredes, vãos, lajes, pavimentos) o motor tira as
 * cargas, desce pavimento a pavimento, soma o vento e o desaprumo e verifica cada trecho de parede. O que entrega: a resistência do bloco (fbk), do
 * prisma (fpk), da argamassa e do graute por pavimento, onde grautear, a ferragem das bordas, as vergas e a carga que chega à fundação.
 *
 *   AlvEstrutural.calcular(entrada) → resultado            (contrato abaixo)
 *   partes testáveis: reducaoEsbeltez, viga, fvkJunta, secao, repartirVento, desaprumo, escolherBloco, cargasDasLajes
 *
 * ---------------------------------------------------------------------
 * NORMA — de onde vem cada número
 * ---------------------------------------------------------------------
 * A norma é a ABNT NBR 16868-1:2020 (projeto). As tabelas e fórmulas nasceram em 24/12/2026 de material de ensino e foram CONFERIDAS uma a uma no texto da norma em 27/12/2026
 * (cópia de consulta, sem exemplar licenciado da RA: o PDF não entra no produto). O que divergia foi corrigido e está marcado com ⚠ 27/12/2026. Material de ensino:
 *   [B] BASTOS, P. S. S. Alvenaria Estrutural (notas de aula). UNESP, Bauru, 2021. Tabelas 12 a 23 = Tabelas 1 a 11 da NBR 16868-1.
 *   [P] PARSEKIAN e MEDEIROS (2021), na dissertação de M. L. P. Leite (UEM): relação bloco × argamassa × graute × prisma de concreto (Anexo F).
 *   [S] PARSEKIAN e SOARES (2010), em [B]: aumento de 30% e 60% do cerâmico grauteado e a argamassa e o graute recomendados.
 *   [A] PARSEKIAN (2021), Parâmetros de projeto de alvenaria estrutural com blocos de concreto, 2ª ed., ABCP: exemplos resolvidos pela NBR 16868-1:2020 (gabaritos do grupo [15] do teste).
 *   As CARGAS (peso da alvenaria, uso, cobertura, revestimento) são da NBR 6120:2019, que está na biblioteca: Tabela 1 (p. 14 e 15), Tabela 4 (p. 18), Tabela 10 (p. 25 e 27).
 *   O VENTO é o do js/acovento.js (NBR 6123).
 * ⚠ O resultado traz `fonte` com `exemplarLicenciado: false`, e o memorial manda o responsável técnico conferir no exemplar dele. Os exemplos resolvidos de [B] são o gabarito do
 * teste (tools/test-alvestrutural.js): se a conta deixar de bater com eles, o teste reprova.
 *
 * ---------------------------------------------------------------------
 * O MÉTODO (e o lado para que ele erra)
 * ---------------------------------------------------------------------
 *   · LAJE → PAREDE: a laje é varrida em quadradinhos; na maciça cada um vai para a parede estrutural mais próxima (as linhas de 45° da NBR 6118, 14.7.6.1; onde a laje
 *     continua do outro lado da parede, a linha é de 60°: a parede do meio recebe mais). Na treliçada ou pré-moldada vai para as duas paredes que a nervura encontra, pela
 *     regra da alavanca (5/8 e 3/8 quando só um lado é contínuo). A soma das reações é a carga da laje (o motor confere).
 *   · VÃO: porta e janela cortam a parede em TRECHOS independentes; a carga sobre o vão vai para os dois vizinhos pela ALAVANCA (perto da direita, mais para a direita).
 *   · GRUPOS SEM INTERAÇÃO ([B] 11.4.2): trechos amarrados nos cantos e encontros dividem a carga por igual; nada passa por cima de vão. "isoladas" não divide.
 *   · VENTO E DESAPRUMO: laje como diafragma rígido; cada trecho é uma parede isolada engastada na base, com as abas de até 6t; a força se reparte pela inércia,
 *     com a torção do pavimento e a EXCENTRICIDADE da NBR 6123:2023, 6.1.4 (7,5% da fachada, 15% com vizinhança), para os dois lados. As direções do vento são as das
 *     paredes (planta girada dá o mesmo resultado). Não se conta o pórtico das vergas: é a favor da segurança.
 *   · VERGA: as cargas entram na posição real (laje, parede de cima, carga concentrada). A parede de cima só alivia a verga (triângulo de 45°) se for cheia sobre o vão inteiro,
 *     com apoio dos dois lados e altura de meio vão; trecho que cai DENTRO do vão carrega a verga com tudo o que traz.
 *   · ALTURA EFETIVA = altura da parede (travada em cima e embaixo). O travamento das paredes transversais não é usado: a favor da segurança.
 *
 * CONTRATO  (metros, kN, MPa; planta em x, z)
 *   entrada = {
 *     material: "concreto" | "ceramico" | "ceramico_macica" (bloco cerâmico de paredes maciças),
 *     uso: "residencial" | "escritorio" | "loja" | "deposito",
 *     pavimentos: [ do térreo para cima { id, nome, altura (da parede), espLaje, fbk (opcional: fixa o bloco) } ],
 *     paredes: [ { id, nome, pav (índice), a: {x,z}, b: {x,z}, t, revest (kN/m² de parede), vaos: [ { id, x0, x1, y0, y1 } ], amarrada (padrão sim), contraventa (padrão sim) } ],
 *     lajes: [ { id, pav, contorno: [ {x,z} ], furos: [ [ {x,z} ] ], g, q (kN/m²), tipo: "macica" | "unidirecional", dir: {x,z} } ],
 *     lineares: [ { pav (o das paredes que recebem), a, b, g (kN/m), nome, agua (sim = caixa d'água), grupo (a caixa) } ] = parede de vedação sobre a laje; aguaFora: [nomes] = peças com água cujo peso não entrou; pontuais: [ { pav, x, z, g, q (kN), nome } ],
 *     vento: { ativo, v0, categoria, classe, s1, s3, ca, vizinhanca: bool } , platibanda (m),
 *     opcoes: { distribuicao: "grupos" | "isoladas", argamassa: "total" | "parcial", casaTerrea: bool, bitola, lajeContinua: bool (padrão sim) }
 *   }
 *   Na saída, trecho.Ga = a parte de G que é água de caixa (não conta onde o peso ajuda: a caixa pode estar vazia); r.agua (kN) e r.sacada { area, borda, q, parapeito } = o que entrou no prédio.
 *
 * ⚠ REVISÃO ADVERSARIAL DE 24/12/2026: a primeira versão passava em 92 conferências com 13 defeitos (carga sobre o vão toda para a esquerda, trecho de cima caindo na verga sem
 *   contar, vento sem excentricidade, vedação e graute sem peso, laje sem carga aceita...). Cada um tem hoje um caso em tools/test-alvestrutural.js, grupos [7] a [12].
 * Teste: node tools/test-alvestrutural.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function soma(l, f) { var s = 0; l.forEach(function (x) { s += f(x); }); return s; }
  function maxDe(l, f) { var m = 0; l.forEach(function (x) { var v = f(x); if (v > m) m = v; }); return m; }

  /* ================================================================ DADOS DA NORMA (fonte em cada bloco) */
  var FONTE = {
    norma: "ABNT NBR 16868-1:2020",
    situacao: "valores conferidos no texto da NBR 16868-1:2020 em cópia de consulta. O responsável técnico confere no exemplar dele antes de assinar.",
    exemplarLicenciado: false,
    B: "Bastos, P. S. S. Alvenaria Estrutural. UNESP, Bauru, 2021"
  };
  /* [B] Tabela 13 = Tabela 2 da norma, combinações normais */
  var GAMA_M = 2.0, GAMA_S = 1.15, GAMA_M_TERREA = 3.0;
  /* [B] Tabela 18 = Tabela 7: tipo 2 (acidental até 5 kN/m²) 1,4 e 1,4; tipo 1 (acima de 5) 1,35 na permanente e 1,5 na variável */
  var GF_TIPO = { 1: { g: 1.35, q: 1.5 }, 2: { g: 1.4, q: 1.4 } }, GF_FAV = 0.9;
  /* [B] Tabela 17 = Tabela 6 */
  var PSI0 = { residencial: 0.5, escritorio: 0.7, loja: 0.7, deposito: 0.8 }, PSI0_VENTO = 0.6;
  /* NBR 6120:2019, Tabela 1, p. 14: peso específico aparente dos blocos assentados (kN/m³) */
  var PESO = { concreto: 14, ceramico: 12, ceramico_macica: 14 }, PESO_GRAUTE = 24;   /* NBR 6120:2019, Tabela 1, p. 15: concreto simples 24 */
  /* NBR 6120:2019, Tabela 10: residencial 1,5 (p. 27), escritório 2,5, loja 4,0, depósito 7,5; cobertura só para manutenção 1,0 (Tabela 10, p. 25); revestimento de piso de 5 cm 1,0 (Tabela 4, p. 18); revestimento de parede 19 kN/m³ × 1,5 cm por face */
  /* SACADA (NBR 6120:2019, Tabela 10): balcões, sacadas, varandas e terraços: residencial 2,5; comercial, corporativo e escritório 3; e 2 kN/m na borda com guarda-corpo (nota j), "além do peso próprio
   * do guarda-corpo". Vale na laje (js/alvlaje.js) e na parede que segura o balanço. ⚠ 27/12/2026: a laje já usava, a parede ainda recebia a carga do cômodo */
  var SACADA = { residencial: 2.5, escritorio: 3, loja: 3, deposito: 3 }, PARAPEITO = 2;
  var CARGAS = { residencial: 1.5, escritorio: 2.5, loja: 4.0, deposito: 7.5, cobertura: 1.0, revPiso: 1.0, revParede: 0.57, telhado: 0.7, concretoArmado: 25, vedacao: 14 };
  /* o PESO DO GRAUTE que sempre existe (premissa declarada no memorial): um furo cheio a cada 1,20 m de parede e a canaleta do respaldo. Trecho com todos os furos cheios: metade do volume é furo */
  var FURO_A_CADA = 1.20, VAZIO_BLOCO = 0.5;
  function grauteParede(t) { return PESO_GRAUTE * Math.max(0, t - 0.05) * 0.14 / FURO_A_CADA; }   /* kN/m² */
  function grauteCinta(t) { return PESO_GRAUTE * Math.max(0, t - 0.05) * 0.15; }                   /* kN/m */
  /* NBR 6123:2023, 6.1.4: excentricidade da força de arrasto, fração da fachada: sem e com efeito de vizinhança */
  var EXC_VENTO = 0.075, EXC_VIZINHO = 0.15;
  /* [B] Tabela 20 = Tabela 9 */
  var LAMBDA_MAX = 24, LAMBDA_MAX_ARMADA = 30;
  /* [B] Tabela 15 = Tabela 4: fvk = a + 0,5σ ≤ lim (MPa), pela resistência média da argamassa */
  var FVK = [{ ate: 3.45, a: 0.10, lim: 1.0 }, { ate: 7.0, a: 0.15, lim: 1.4 }, { ate: 1e9, a: 0.35, lim: 1.7 }];
  /* [B] Tabela 14 = Tabela 3: tração na flexão, perpendicular à fiada (MPa) */
  var FTK = [{ ate: 3.45, v: 0.10 }, { ate: 7.0, v: 0.20 }, { ate: 1e9, v: 0.25 }];
  /* [B] Tabela 21 = Tabela 10: junta de controle (m), sem armadura horizontal: [externa t≥14, externa t<14, interna t≥14, interna t<14] */
  var JUNTA = { concreto: [7, 6, 12, 10], ceramico: [10, 8, 12, 10] };
  /* [P] bloco de concreto (Anexo F): fbk, argamassa fa, graute fgk, prisma oco fpk e cheio fpk* (MPa) */
  var CONCRETO = [
    { fbk: 3, fa: 4, fgk: 15, fpk: 2.4, fpkG: 4.8 }, { fbk: 4, fa: 4, fgk: 15, fpk: 3.2, fpkG: 6.4 }, { fbk: 6, fa: 6, fgk: 15, fpk: 4.5, fpkG: 7.9 },
    { fbk: 8, fa: 6, fgk: 20, fpk: 6.0, fpkG: 10.5 }, { fbk: 10, fa: 8, fgk: 20, fpk: 7.0, fpkG: 12.3 }, { fbk: 12, fa: 8, fgk: 25, fpk: 8.4, fpkG: 13.4 },
    { fbk: 14, fa: 12, fgk: 25, fpk: 9.8, fpkG: 15.7 }, { fbk: 16, fa: 12, fgk: 30, fpk: 10.4, fpkG: 16.6 }, { fbk: 18, fa: 14, fgk: 30, fpk: 11.7, fpkG: 18.7 },
    { fbk: 20, fa: 14, fgk: 35, fpk: 12.0, fpkG: 19.2 }, { fbk: 22, fa: 18, fgk: 35, fpk: 12.1, fpkG: 19.4 }, { fbk: 24, fa: 18, fgk: 40, fpk: 13.2, fpkG: 21.1 }];
  /* bloco cerâmico, Tabela F.1 da norma (p. 69; bloco de 14 x 29): parede VAZADA e parede MACIÇA.
   * ⚠ 27/12/2026: valia prisma = 50% do bloco para todos; na vazada de 10 e 12 MPa a norma dá 45%, e acima de 12 ela não dá valor. A maciça (60%) saía com o prisma da vazada. */
  var CERAMICO = [
    { fbk: 4, fa: 4, fgk: 15, fpk: 2.0, fpkG: 3.2 }, { fbk: 6, fa: 6, fgk: 15, fpk: 3.0, fpkG: 4.8 }, { fbk: 8, fa: 6, fgk: 20, fpk: 4.0, fpkG: 6.4 },
    { fbk: 10, fa: 8, fgk: 25, fpk: 4.5, fpkG: 7.2 }, { fbk: 12, fa: 8, fgk: 25, fpk: 5.4, fpkG: 8.6 }];
  var CERAMICO_MACICA = [
    { fbk: 10, fa: 8, fgk: 20, fpk: 6.0, fpkG: 9.6 }, { fbk: 14, fa: 12, fgk: 25, fpk: 8.4, fpkG: 13.4 }, { fbk: 18, fa: 15, fgk: 30, fpk: 10.8, fpkG: 17.3 }];
  function classes(material) { return material === "concreto" ? CONCRETO : (material === "ceramico_macica" ? CERAMICO_MACICA : CERAMICO); }
  /* combinação frequente (NBR 8681:2003, Tabela 6), para a flecha da verga */
  var PSI1 = { residencial: 0.4, escritorio: 0.6, loja: 0.6, deposito: 0.7 };

  var ES = 210000, FYK = 500;                       /* CA-50 (MPa) */
  var FYD = FYK / GAMA_S;
  /* estribo de um ramo (cm²): a viga de alvenaria leva o ferro no meio da canaleta */
  var ESTRIBOS = [{ fi: 5, a: 0.196 }, { fi: 6.3, a: 0.312 }, { fi: 8, a: 0.503 }];
  var BARRAS = [{ fi: 8, a: 0.50 }, { fi: 10, a: 0.785 }, { fi: 12.5, a: 1.227 }, { fi: 16, a: 2.011 }];   /* cm² por barra (área nominal) */
  var PILAR = 5;                                    /* [B] 10.6.3.1: comprimento até 5t é pilar (0,9 na compressão). ⚠ 26/12/2026: "até" inclui 5t (parede é a que EXCEDE 5t, [B] p. 3): 70 cm em bloco de 14 passava por parede */
  var ABA = 6;                                      /* [B] 10.4.4: aba de até 6t */
  var K_FLEXAO = 1.5;                               /* [B] 10.6.1: flexão no plano da parede */

  /* ================================================================ PARTES */
  /* [B] 10.2.2 = item 11.2.1: R = 1 − (λ/40)³ */
  function reducaoEsbeltez(lambda) { return Math.max(0, 1 - Math.pow(lambda / 40, 3)); }
  function fvkJunta(fa, sigma) { for (var i = 0; i < FVK.length; i++) if (fa <= FVK[i].ate) return Math.min(FVK[i].lim, FVK[i].a + 0.5 * Math.max(0, sigma)); }
  function ftkJunta(fa) { for (var i = 0; i < FTK.length; i++) if (fa <= FTK[i].ate) return FTK[i].v; }
  /* [B] 8.5.2.2: θa = 1/(100√H) ≤ 1/(40H) */
  function desaprumo(H) { return H > 0 ? Math.min(1 / (100 * Math.sqrt(H)), 1 / (40 * H)) : 0; }
  /* o bloco: o de menor fbk cujo prisma atende. grauteado = todos os furos cheios */
  function escolherBloco(material, fpkReq, grauteado) {
    var l = classes(material);
    for (var i = 0; i < l.length; i++) if ((grauteado ? l[i].fpkG : l[i].fpk) >= fpkReq - 1e-9) return l[i];
    return null;
  }
  function classeDe(material, fbk) { return classes(material).filter(function (c) { return Math.abs(c.fbk - fbk) < 1e-6; })[0] || null; }

  /* VIGA/VERGA de alvenaria armada, armadura simples ([B] 10.4.3, item 11.3.3). b, d, h em m; fd em MPa; Md em kN·m. → { ok, x, z, As (cm²), limite } */
  function viga(b, d, fd, Md, fs, h) {
    fs = fs || FYD;
    var F = fd * 1000, q = Md / (0.8 * b * F), disc = d * d - 4 * 0.4 * q;
    if (disc < 0) return { ok: false, motivo: "a alvenaria esmaga antes: falta altura" };
    var x = (d - Math.sqrt(disc)) / (2 * 0.4), z = Math.min(0.95 * d, d - 0.4 * x);
    var As = Md / (fs * 1000 * z) * 1e4, min = 0.0015 * b * (h || d) * 1e4;
    return { ok: x <= 0.45 * d + 1e-9, motivo: x <= 0.45 * d + 1e-9 ? null : "linha neutra abaixo de 0,45d: falta altura", x: x, z: z, As: As, AsMin: min, limite: 0.45 * d };
  }
  /* cortante da viga ([B] 10.5; item 11.4): fvk = 0,35 + 17,5ρ ≤ 0,7; estribo quando passa. → { tau, fvd, ok, asw (cm²/m) } */
  function cortanteViga(b, d, Vd, As, fpk) {
    var ro = Math.min(0.02, As / 1e4 / (b * d)), fvk = Math.min(0.7, 0.35 + 17.5 * ro), fvd = fvk / GAMA_M, tau = Vd / (b * d) / 1000, Va = fvd * 1000 * b * d;
    if (tau <= fvd + 1e-9) return { ok: true, tau: tau, fvd: fvd, fvk: fvk, asw: 0 };
    var Vs = Vd - Va, lim = 0.4 * b * d * Math.sqrt(fpk) * 1000 / GAMA_M;
    return { ok: Vs <= lim + 1e-9, tau: tau, fvd: fvd, fvk: fvk, Vs: Vs, VsLim: lim, asw: Vs / (0.75 * FYD * 1000 * d) * 1e4 };
  }

  /* ESFORÇOS da verga biapoiada com as cargas ONDE ELAS ESTÃO: dist = [{ a, b, w (kN/m) }], conc = [{ x, P (kN) }], x a partir do apoio esquerdo. → { M, V, R1, R2 } de cálculo */
  function esforcos(L, dist, conc) {
    var T = 0, R2 = 0, X = []; for (var i = 0; i <= 40; i++) X.push(L * i / 40);
    dist.forEach(function (d) { var W = d.w * (d.b - d.a); T += W; R2 += W * (d.a + d.b) / 2 / L; X.push(d.a, d.b); });
    conc.forEach(function (c) { T += c.P; R2 += c.P * c.x / L; X.push(c.x); });
    var R1 = T - R2, M = 0;
    X.forEach(function (x) {
      if (x <= 0 || x >= L) return; var m = R1 * x;
      dist.forEach(function (d) { var f = Math.min(x, d.b); if (f > d.a) m -= d.w * (f - d.a) * (x - (d.a + f) / 2); });
      conc.forEach(function (c) { if (c.x < x) m -= c.P * (x - c.x); });
      if (m > M) M = m;
    });
    return { M: M, V: Math.max(R1, R2), R1: R1, R2: R2 };
  }
  /* VIGA DE CONCRETO no lugar da canaleta (js/alvvergaconc.js). As alturas param no topo de uma fiada (20 cm); a última vai até a laje quando sobra menos de 10 cm */
  function VC() { return dep("AlvVergaConc", "./alvvergaconc.js"); }
  function alturasDaViga(y1, H) {
    var k0 = Math.ceil((y1 - 0.025) / 0.20 - 1e-9), l = [], i, top; for (i = 1; i <= 5; i++) { top = 0.20 * (k0 + i); if (top > H + 0.006) break; if (H - top < 0.10) top = H; if (top - y1 >= 0.19 && l.indexOf(r3(top - y1)) < 0) l.push(r3(top - y1)); if (top === H) break; } return l;
  }
  /* o apoio de cada lado: múltiplo do meio bloco a partir de 30 cm; sem lugar para isso, o que houver, nunca menos de 20 cm */
  function apoiosDaViga(disp, mod) { var l = [], i; for (i = 1; i <= 8; i++) { var a = r3(mod * i); if (a >= 0.30 - 1e-6 && a <= 0.80 + 1e-6 && a <= disp + 0.005) l.push(a); } if (!l.length && disp >= 0.20 - 1e-6) l.push(Math.floor(disp * 100 + 1e-6) / 100); return l; }
  /* ESTRIBO MÍNIMO da viga de duas fiadas ou mais ([B] 9.3, p. 66: 0,07% de b·s com graute de 15 MPa a 0,14% com 40, interpolando; uma fiada dispensa, p. 91). cm²/m */
  function estriboMinimo(b, fgk) { var f = Math.max(15, Math.min(40, fgk)); return (0.0007 + 0.0007 * (f - 15) / 25) * b * 1e4; }
  /* bitola e passo do estribo de um ramo: passo até d/2 e menor que 40 cm ([B] p. 95) */
  function estriboPara(asw, d) {
    var out = null;
    ESTRIBOS.forEach(function (e) {
      var lim = Math.min(d / 2, 0.39, e.a / Math.max(asw, 1e-9)), s = [0.20, 0.15, 0.10, 0.07].filter(function (p) { return p <= lim + 1e-9; })[0]; if (!s) return;
      if (!out || (out.s < 0.10 - 1e-9 && s > out.s)) out = { fi: e.fi, s: s, area: e.a, asw: e.a / s, req: asw, texto: "φ" + String(e.fi).replace(".", ",") + " c/" + Math.round(s * 100) };
    });
    return out;
  }

  /* FLECHA da verga: seção fissurada (estádio II), carga frequente, E = 800 fpk* até 16 GPa (concreto) ou 600 fpk* até 12 GPa (cerâmico), e o dobro da inicial pela fluência
   * (NBR 16868-1, 9.2.4). Limite de 10.3.1, porque a verga apoia alvenaria: L/500 e 10 mm. m, cm², MPa, kN·m → { w, lim, ok } em m */
  function flechaVerga(L, b, d, As, bloco, grupo, Ms) {
    var E = grupo === "ceramico" ? Math.min(12000, 600 * bloco.fpkG) : Math.min(16000, (bloco.fbk > 20 ? 750 : 800) * bloco.fpkG), a = ES / E * As / 1e4 / b, x = -a + Math.sqrt(a * a + 2 * a * d), I = b * (x * x * x / 3 + a * (d - x) * (d - x));
    var w = 2 * 5 / 48 * Ms * L * L / (E * 1000 * I), lim = Math.min(L / 500, 0.010); return { w: w, lim: lim, ok: w <= lim + 1e-9, E: E, I: I };
  }
  /* o FERRO DA VERGA NO APOIO (NBR 16868-1, 12.7.3 e 12.9): reto, 12φ além do centro do apoio, ou 12φ + d/2 além da face; senão com dobra de 90° para cima, que vale até 10φ
   * (raio interno de 2,5φ). ap = apoio, d = altura útil (m). → { ok, dobra } */
  function ancoragemVerga(ap, d, fi) {
    var f = fi / 1000, r = ap - 0.02, s = r - 3.5 * f;
    if (r - ap / 2 >= 12 * f - 1e-6 || r >= 12 * f + d / 2 - 1e-6) return { ok: true, dobra: false };
    return { ok: s >= 4 * f - 1e-6 && ((s >= ap / 2 && s - ap / 2 >= 2 * f - 1e-6) || (s >= d / 2 && s >= 2 * f + d / 2 - 1e-6)), dobra: true };
  }
  /* o FURO do bloco inteiro da família: { l, b (m), a (cm²) }. Sem família, bloco de concreto com casca de 2,5 cm (3,2 no de 19) */
  function furoDaParede(w) {
    var U = dep("AlvUnidades", "./alvunidades.js"), k = w.familia && U ? U.familia(w.familia) : null, un = k && U.unidade(k.pecas.inteiro), g = un && U.geometria(un), h = g && g.furos && g.furos[0], l = h && h.eixo === "y" ? h.w : num(w.modulo, 0.20) - 0.0425, b = h && h.eixo === "y" ? h.d : w.t - (w.t >= 0.185 ? 0.064 : 0.05);
    l = Math.max(0.04, l); b = Math.max(0.04, b); return { l: l, b: b, a: l * b * 1e4 };
  }
  /* quantas barras cabem num furo contando a EMENDA (duas vezes o ferro): até 8% do graute (12.3), distância livre de 20 mm, 1,5φ ou brita 0 mais 5 mm (12.5), 15 mm de graute na borda. No máximo 2, que é o que a obra monta */
  function barrasNoFuro(b, furo) {
    var f = b.fi / 1000, e = Math.max(0.020, 1.5 * f, 0.0145); function lado(x) { return Math.floor((x - 0.03 + e) / (f + e) + 1e-6); }
    return Math.max(0, Math.min(2, Math.floor(0.08 * furo.a / (2 * b.a) + 1e-6), Math.floor(lado(furo.l) * lado(furo.b) / 2)));
  }
  /* o FERRO DA PONTA, em furos seguidos a partir da ponta. g = { L (trecho), D (altura da seção), fora (da face de fora da aba até a ponta do trecho), xt (zona tracionada), mod }.
   * ⚠ 27/12/2026: iam até 6 barras num furo só, que não cabem com a emenda. O ferro que entra parede adentro tem braço menor: a área sobe na mesma proporção. Furo fora da zona tracionada não conta. */
  function ferroDaPonta(As, furo, g, bitola) {
    var out = null, nM = Math.max(1, Math.min(6, Math.floor(g.L / (2 * g.mod) + 1e-6))), yc = (g.D - g.xt) / 3, y1 = Math.max(g.xt / 3, g.fora + g.mod / 2), z0 = g.D - y1 - yc, nf, pf;
    for (nf = 1; nf <= nM; nf++) {
      if (nf > 1 && g.fora + g.mod * (nf - 0.5) > g.xt + 1e-9) break; var yS = g.fora + g.mod * nf / 2, z = g.D - yS - yc, need = As * (yS > y1 && z > 0 ? Math.max(1, z0 / z) : 1);
      BARRAS.forEach(function (b) {
        if (bitola && Math.abs(b.fi - bitola) > 0.01) return; var mx = barrasNoFuro(b, furo);
        for (pf = 1; pf <= mx; pf++) { var a = nf * pf * b.a, cu = a + 0.15 * nf; if (a < need - 1e-9) continue; if (!out || cu < out.custo - 1e-9) { var t = b.fi === Math.round(b.fi) ? String(b.fi) : String(b.fi).replace(".", ","); out = { n: nf * pf, fi: b.fi, area: a, furos: nf, porFuro: pf, textoFuro: pf + "φ" + t, texto: nf * pf + "φ" + t + (nf > 1 ? " em " + nf + " furos" : ""), need: need, y: g.mod * nf / 2, custo: cu }; } break; }
      });
    }
    return out;
  }

  /* a SEÇÃO do trecho com as abas: alma t × L, abas = [{ s (posição no trecho), larg (soma dos dois lados, sem a alma), esp }] */
  function secao(t, L, abas) {
    var P = [{ a: t * L, s: L / 2, i: t * L * L * L / 12 }];
    arr(abas).forEach(function (f) { if (f.larg > 0) P.push({ a: f.larg * f.esp, s: f.s, i: f.larg * f.esp * f.esp * f.esp / 12 }); });
    var A = soma(P, function (p) { return p.a; }), g = soma(P, function (p) { return p.a * p.s; }) / A;
    var I = soma(P, function (p) { return p.i + p.a * (p.s - g) * (p.s - g); }), c0 = g, c1 = L - g;
    arr(abas).forEach(function (f) { if (!(f.larg > 0)) return; c0 = Math.max(c0, g - f.s + f.esp / 2); c1 = Math.max(c1, f.s - g + f.esp / 2); });
    return { A: A, alma: t * L, g: g, I: I, W0: I / c0, W1: I / c1, c0: c0, c1: c1 };
  }

  /* DIAFRAGMA RÍGIDO: a força (Fx, Fz) no ponto P reparte-se pelas inércias das paredes, com a torção. itens: [{ I, x, z, c, s }] (c, s = direção da parede) */
  function repartirVento(itens, F, P) {
    var K = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], O = { x: 0, z: 0 }, si = soma(itens, function (w) { return w.I; });
    if (!(si > 0)) return null;
    O.x = soma(itens, function (w) { return w.I * w.x; }) / si; O.z = soma(itens, function (w) { return w.I * w.z; }) / si;
    var B = itens.map(function (w) { return [w.c, w.s, (w.x - O.x) * w.s - (w.z - O.z) * w.c]; });
    itens.forEach(function (w, i) { for (var a = 0; a < 3; a++) for (var b = 0; b < 3; b++) K[a][b] += w.I * B[i][a] * B[i][b]; });
    var f = [F.x, F.z, (P.x - O.x) * F.z - (P.z - O.z) * F.x], d = resolver3(K, f);
    if (!d) return null;
    return itens.map(function (w, i) { return w.I * (B[i][0] * d[0] + B[i][1] * d[1] + B[i][2] * d[2]); });
  }
  function resolver3(K, f) {
    var M = K.map(function (l, i) { return l.concat([f[i]]); }), esc = Math.max(K[0][0], K[1][1], 1e-12), i, j, k;
    for (i = 0; i < 3; i++) {
      var p = i; for (j = i + 1; j < 3; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j;
      if (Math.abs(M[p][i]) < 1e-7 * esc) return null;
      var tr = M[i]; M[i] = M[p]; M[p] = tr;
      for (j = 0; j < 3; j++) if (j !== i) { var q = M[j][i] / M[i][i]; for (k = i; k < 4; k++) M[j][k] -= q * M[i][k]; }
    }
    return [M[0][3] / M[0][0], M[1][3] / M[1][1], M[2][3] / M[2][2]];
  }

  /* ================================================================ GEOMETRIA DAS PAREDES */
  function eixoDe(w) { var dx = w.b.x - w.a.x, dz = w.b.z - w.a.z, L = Math.sqrt(dx * dx + dz * dz); return { L: L, c: dx / L, s: dz / L }; }
  function noEixo(w, E, p) { var dx = p.x - w.a.x, dz = p.z - w.a.z; return { s: dx * E.c + dz * E.s, d: -dx * E.s + dz * E.c }; }
  function pontoEm(w, E, s) { return { x: w.a.x + E.c * s, z: w.a.z + E.s * s }; }
  var TOL = 0.12;      /* encontro de eixos: até 12 cm (meia parede de 19 mais a folga do desenho) */
  var MIN_TRECHO = 0.05;       /* menos que isso nem é pedaço de parede */
  var MIN_PAREDE = 0.30;       /* pedaço solto entre dois vãos: menos que isso não assenta bloco inteiro nem apoia duas vergas */

  /* os encontros amarrados entre paredes do mesmo pavimento: [{ i, si, j, sj, pontaI, pontaJ }] (índices em PS) */
  function encontros(PS) {
    var out = [];
    for (var i = 0; i < PS.length; i++) for (var j = i + 1; j < PS.length; j++) {
      var A = PS[i], B = PS[j]; if (A.pav !== B.pav || A.amarrada === false || B.amarrada === false) continue;
      var cr = A.E.c * B.E.s - A.E.s * B.E.c, tol = Math.max(TOL, (A.t + B.t) / 2);
      if (Math.abs(cr) < 0.25) {   /* em linha: ponta com ponta */
        [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (q) {
          var pa = q[0] ? A.b : A.a, pb = q[1] ? B.b : B.a;
          /* JUNTA DE CONTROLE (27/12/2026): as duas pontas soltas (vínculo desligado) = paredes separadas; sem isto a junta criada no desenho não valia no cálculo */
          if ((q[0] ? A.soltoB : A.soltoA) && (q[1] ? B.soltoB : B.soltoA)) return;
          if (Math.sqrt((pa.x - pb.x) * (pa.x - pb.x) + (pa.z - pb.z) * (pa.z - pb.z)) <= tol) out.push({ i: i, si: q[0] ? A.E.L : 0, j: j, sj: q[1] ? B.E.L : 0, pontaI: true, pontaJ: true, linha: true });
        });
        continue;
      }
      var dx = B.a.x - A.a.x, dz = B.a.z - A.a.z, si = (dx * B.E.s - dz * B.E.c) / cr, sj = (dx * A.E.s - dz * A.E.c) / cr;
      if (si < -tol || si > A.E.L + tol || sj < -tol || sj > B.E.L + tol) continue;
      out.push({ i: i, si: Math.max(0, Math.min(A.E.L, si)), j: j, sj: Math.max(0, Math.min(B.E.L, sj)), pontaI: si < tol || si > A.E.L - tol, pontaJ: sj < tol || sj > B.E.L - tol });
    }
    return out;
  }

  /* os TRECHOS (pedaços cheios entre vãos) */
  function cortarTrechos(PS, enc) {
    var out = [];
    PS.forEach(function (w, iw) {
      var ini = 0, fim = w.E.L;
      /* ponta que morre no MEIO de outra parede (T): o trecho para na face dela — o canto em L já fecha de eixo a eixo */
      enc.forEach(function (e) {
        [["i", "si", "pontaI", "pontaJ", "j"], ["j", "sj", "pontaJ", "pontaI", "i"]].forEach(function (q) {
          if (e.linha || e[q[0]] !== iw || !e[q[2]] || e[q[3]]) return;
          var m = PS[e[q[4]]].t / 2; if (e[q[1]] < w.E.L / 2) ini = Math.max(ini, m); else fim = Math.min(fim, w.E.L - m);
        });
      });
      var vs = arr(w.vaos).map(function (v) { return { id: v.id, x0: Math.max(0, num(v.x0, 0)), x1: Math.min(w.E.L, num(v.x1, 0)), y0: num(v.y0, 0), y1: num(v.y1, w.H), concreto: v.concreto || null }; })
        .filter(function (v) { return v.x1 - v.x0 > 0.01; }).sort(function (a, b) { return a.x0 - b.x0; });
      w.vs = vs; w.tr = [];
      var s = ini;
      vs.concat([{ x0: fim, x1: fim, fecha: true }]).forEach(function (v) {
        var f = Math.min(v.x0, fim);
        if (f - s >= MIN_TRECHO) { var k = { i: out.length, w: iw, pav: w.pav, s0: s, s1: f, L: f - s, t: w.t, H: w.H, G: 0, Q: 0, Gp: 0, abas: [] }; out.push(k); w.tr.push(k); }
        s = Math.max(s, v.x1);
      });
    });
    return out;
  }
  /* a carga que cai em [s0, s1] da parede (s0 = s1: concentrada): o que está sobre trecho fica nele; o que está sobre vão vai para os dois vizinhos pela alavanca.
   * ⚠ A primeira versão mandava a carga concentrada sobre o vão TODA para o trecho da esquerda: planta simétrica dava carga torta (trecho da direita com um terço do que recebe). */
  /* Ag = a parte de G que é água de caixa: pode faltar, então não ajuda na tração nem no corte (k.Ga) */
  function cairNaParede(w, s0, s1, G, Q, Ag) {
    var L = s1 - s0; if (!w.tr.length) return;
    function por(k, f) { k.G += G * f; k.Q += Q * f; k.Ga = num(k.Ga, 0) + num(Ag, 0) * f; }
    function naPosicao(m, f) {
      var d = w.tr.filter(function (k) { return m >= k.s0 - 1e-9 && m <= k.s1 + 1e-9; })[0]; if (d) { por(d, f); return; }
      var v = vizinhos(w, m); if (v.length < 2) { por(v[0], f); return; }
      var q = (m - v[0].s1) / (v[1].s0 - v[0].s1); por(v[0], f * (1 - q)); por(v[1], f * q);
    }
    if (L < 1e-9) { naPosicao(s0, 1); return; }
    var cortes = [s0, s1]; w.tr.forEach(function (k) { [k.s0, k.s1].forEach(function (x) { if (x > s0 + 1e-9 && x < s1 - 1e-9) cortes.push(x); }); });
    cortes.sort(function (a, b) { return a - b; });
    for (var i = 0; i + 1 < cortes.length; i++) if (cortes[i + 1] - cortes[i] > 1e-9) naPosicao((cortes[i] + cortes[i + 1]) / 2, (cortes[i + 1] - cortes[i]) / L);
  }
  function vizinhos(w, s) {
    var e = null, d = null;
    w.tr.forEach(function (k) { if (k.s1 <= s + 1e-9) e = k; if (!d && k.s0 >= s - 1e-9) d = k; });
    return e && d && e !== d ? [e, d] : [e || d];
  }

  /* ================================================================ LAJES */
  function dentro(poli, x, z) {
    var c = false; for (var i = 0, j = poli.length - 1; i < poli.length; j = i++) { var a = poli[i], b = poli[j]; if ((a.z > z) !== (b.z > z) && x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x) c = !c; }
    return c;
  }
  function areaPoli(p) { var s = 0; for (var i = 0, j = p.length - 1; i < p.length; j = i++) s += (p[j].x + p[i].x) * (p[j].z - p[i].z); return Math.abs(s) / 2; }
  var FOLGA_BAL = 0.05;   /* até 5 cm além da face da parede é revestimento, não balanço */
  var ALCANCE = 6, BEIRAL = 0.35;   /* laje a mais de 6 m da parede não está apoiada nela; a parede pode ficar até 35 cm para fora do contorno desenhado */
  function temLaje(lajes, pav, x, z) { return lajes.some(function (l) { return l.pav === pav && arr(l.contorno).length >= 3 && dentro(l.contorno, x, z) && !arr(l.furos).some(function (f) { return dentro(f, x, z); }); }); }
  /* a laje do modelo que apoia no topo de uma parede: o fundo no topo (até 35 cm, por causa de cinta e revestimento) ou
     embutida, com o topo dela no topo da parede. A MESMA regra vale para o cálculo e para a canaleta J. */
  function lajeNoTopo(c, topo) { var f = num(c.cy, 0) - num(c.altura, 0) / 2; return Math.abs(f - topo) <= 0.35 || Math.abs(f + num(c.altura, 0) - topo) <= 0.05; }
  function contornoDaLaje(c) { return c.contorno && c.contorno.length >= 3 ? c.contorno.map(function (q) { return { x: num(q.x, 0), z: num(q.z, 0) }; }) : cantos(c); }
  /* o furo da laje do modelador vem como {pts:[...]}; o do motor, como lista de pontos */
  function furosDaLaje(c) { return arr(c.furos).map(function (f) { return Array.isArray(f) ? f : arr(f && f.pts); }).filter(function (f) { return f.length >= 3; }); }
  /* CANALETA J (26/12/2026, pedido do Rogério): de que lado da parede a laje chega no TOPO dela, trecho a trecho.
     lado +1 = só do lado z+ da parede (referencial da caixa: mundo = (cx + u·cos + w·sen, cz − u·sen + w·cos)), −1 = só do
     lado z−. Laje dos dois lados ou de nenhum NÃO vira trecho: ali a cinta fica em canaleta U.
     x0/x1 ao longo da parede (0 = começo); base/topo = fundo e topo da laje, medidos do pé da parede.
     ⚠ O ponto de prova fica a 30 cm do eixo, como na regra da parede externa: laje desenhada pela face de dentro ainda o
     cobre, e laje desenhada pela face de fora (ou com poucos cm de beiral) não chega nele pelo lado da rua. */
  function apoiosDaLaje(st, w) {
    var L = num(w && w.comprimento, 0), H = num(w && w.altura, 0), y0 = num(w && w.cy, 0) - H / 2, out = [];
    if (!(L > 0.05) || !(H > 0.05) || w.arco) return out;
    var lj = arr(st && st.caixas).filter(function (c) { return c && c.tipo === "laje" && lajeNoTopo(c, y0 + H); }).map(function (c) {
      var furos = furosDaLaje(c);
      var f0 = num(c.cy, 0) - num(c.altura, 0) / 2 - y0;
      return { pav: 0, contorno: contornoDaLaje(c), furos: furos, base: r3(f0), topo: r3(f0 + num(c.altura, 0)) };
    });
    if (!lj.length) return out;
    var co = Math.cos(num(w.rotY, 0)), si = Math.sin(num(w.rotY, 0)), d = Math.max(0.3, num(w.espessura, 0.14) / 2 + 0.15);
    function doLado(s, sg) { var u = s - L / 2, x = num(w.cx, 0) + u * co + sg * d * si, z = num(w.cz, 0) - u * si + sg * d * co; return lj.filter(function (l) { return temLaje([l], 0, x, z); }); }
    /* nas pontas o ponto de prova cairia dentro da parede que cruza: prova-se a 25 cm da ponta */
    var m = Math.min(0.25, L / 2), passo = 0.05, atual = null;
    for (var i = 0; i * passo < L - 1e-6; i++) {
      var s0 = i * passo, s1 = Math.min(L, s0 + passo), s = Math.min(Math.max((s0 + s1) / 2, m), L - m), a = doLado(s, 1), b = doLado(s, -1);
      var lado = a.length && !b.length ? 1 : (b.length && !a.length ? -1 : 0), l = lado ? (lado > 0 ? a : b)[0] : null;
      if (!lado) { atual = null; continue; }
      if (atual && atual.lado === lado && atual.base === l.base && atual.topo === l.topo) atual.x1 = r3(s1);
      else { atual = { x0: r3(s0), x1: r3(s1), lado: lado, base: l.base, topo: l.topo }; out.push(atual); }
    }
    return out;
  }
  /* a reta de (x, z) até (px, pz) atravessa a borda do polígono? */
  function atravessa(poli, x, z, px, pz) {
    function lado(a, b, c, d, e, f) { return (c - a) * (f - b) - (d - b) * (e - a); }
    for (var i = 0, j = poli.length - 1; i < poli.length; j = i++) {
      var a = poli[j], b = poli[i]; if (lado(x, z, px, pz, a.x, a.z) * lado(x, z, px, pz, b.x, b.z) < 0 && lado(a.x, a.z, b.x, b.z, x, z) * lado(a.x, a.z, b.x, b.z, px, pz) < 0) return true;
    }
    return false;
  }
  /* a laje chega do ponto até a parede sem sair do contorno nem passar por cima de um furo? (d = distância ao eixo; a parede pode estar até 35 cm fora do contorno desenhado)
   * ⚠ 24/12/2026: só olhava perto do apoio, e a carga atravessava o vão da escada: a parede do lado de cá perdia 17% e a de lá ficava com o que não é dela. */
  function chega(l, x, z, p, d, t) {
    if (d > BEIRAL) { var k = BEIRAL / d, qx = p.x + (x - p.x) * k, qz = p.z + (z - p.z) * k; if (!dentro(l.contorno, qx, qz) || atravessa(l.contorno, x, z, qx, qz)) return false; }
    var f = t / 2 + 0.02; if (d <= f) return true;
    return !arr(l.furos).some(function (h) { return atravessa(h, x, z, p.x + (x - p.x) * f / d, p.z + (z - p.z) * f / d); });
  }
  /* o PRÓXIMO APOIO da laje depois da parede iw, saindo do ponto p do eixo dela na direção (ux, uz): → { w, s, r } ou null (borda livre: beiral, sacada, furo).
   * ⚠ 24/12/2026: a continuidade olhava 20 cm além da face, e um beiral de 60 cm virava "laje contínua": a parede do meio da casa perdia um terço da carga, sem aviso. */
  function alem(p, ux, uz, iw, ap, PS, lajes, pav, memo) {
    var ch = iw + "|" + Math.round(p.x / 0.05) + "|" + Math.round(p.z / 0.05) + "|" + Math.round(ux * 100) + "|" + Math.round(uz * 100); if (memo && memo[ch] !== undefined) return memo[ch];
    var m = null, t0 = PS[iw].t / 2;
    ap.forEach(function (j) {
      if (j === iw) return; var w = PS[j], cr = ux * w.E.s - uz * w.E.c; if (Math.abs(cr) < 0.17) return;
      var dx = w.a.x - p.x, dz = w.a.z - p.z, r = (dx * w.E.s - dz * w.E.c) / cr, s = (dx * uz - dz * ux) / cr; if (s < -0.1 || s > w.E.L + 0.1 || r < t0 + w.t / 2 + 0.20 || r > 2 * ALCANCE) return;
      if (!m || r < m.r) m = { w: j, s: Math.max(0, Math.min(w.E.L, s)), r: r };
    });
    if (m) for (var d = t0 + 0.05; d < m.r - BEIRAL; d += 0.15) if (!temLaje(lajes, pav, p.x + ux * d, p.z + uz * d)) { m = null; break; }
    if (memo) memo[ch] = m; return m;
  }
  /* para que parede vai a carga do ponto (x, z) da laje l: → { l: [[parede, s, fração]], balanco, livre (m até a borda de quem está em beiral) } ou null (sem apoio).
   * CONTINUIDADE (co = { macica, nervura }): se a laje segue até outro apoio depois da parede, a parede conta como engaste. Na maciça a linha é de 60° (distância ÷ √3; NBR 6118:2014,
   * 14.7.6.1). Na nervura é a viga contínua mesmo (equação dos três momentos, com o vão vizinho de cada lado; em três vãos iguais a do meio sai 1% a mais e a da ponta 3% a menos, e a da ponta é coberta pela hipótese da vigota só apoiada): a parede do meio leva 5/8 de cada lado quando os vãos são iguais, e mais que isso quando um deles é curto. */
  function destino(x, z, l, ap, PS, lajes, co, memo, semFuro) {
    if (l.tipo !== "unidirecional") {
      var bd = 1e9, em = [], livre = 0;
      ap.forEach(function (iw) {
        var w = PS[iw], e = noEixo(w, w.E, { x: x, z: z }), s = Math.max(0, Math.min(w.E.L, e.s)), d = Math.sqrt(e.d * e.d + (e.s - s) * (e.s - s)); if (d > ALCANCE || d / 1.7321 > bd + 1e-7) return;
        var p = pontoEm(w, w.E, s); if (!chega(semFuro ? { contorno: l.contorno } : l, x, z, p, d, w.t)) return;
        var sg = e.d >= 0 ? 1 : -1, de = co.macica && alem(p, w.E.s * sg, -w.E.c * sg, iw, ap, PS, lajes, l.pav, memo) ? d / 1.7321 : d;
        /* em cima da linha de divisa: metade para cada parede (senão a primeira da lista ficava com a diagonal toda) */
        if (de < bd - 1e-7) { bd = de; em = [[iw, s, 1]]; livre = d > 1 && !alem(p, -w.E.s * sg, w.E.c * sg, iw, ap, PS, lajes, l.pav, memo) ? d : 0; } else if (de <= bd + 1e-7) em.push([iw, s, 1]);
      });
      em.forEach(function (a) { a[2] = 1 / em.length; });
      if (em.length) { var q0 = PS[em[0][0]], e0 = pontoEm(q0, q0.E, em[0][1]), d0 = Math.sqrt((x - e0.x) * (x - e0.x) + (z - e0.z) * (z - e0.z)), bl = emBalanco(x, z, l, em[0][0], em[0][1], d0, ap, PS, lajes, memo); return { l: bl ? alavanca(em, d0, bl.vz) : em, balanco: false, livre: livre, sacada: !!bl }; }
      if (semFuro || !arr(l.furos).length) return null;
      var c1 = destino(x, z, l, ap, PS, lajes, co, memo, true); if (c1) c1.contorna = true; return c1;
    }
    var dir = l.dir || { x: 1, z: 0 }, dl = Math.sqrt(dir.x * dir.x + dir.z * dir.z) || 1, ux = dir.x / dl, uz = dir.z / dl, frente = null, tras = null;
    ap.forEach(function (iw) {
      var w = PS[iw], cr = ux * w.E.s - uz * w.E.c; if (Math.abs(cr) < 0.17) return;   /* parede paralela à nervura (até 10°) não apoia */
      var dx = w.a.x - x, dz = w.a.z - z, r = (dx * w.E.s - dz * w.E.c) / cr, s = (dx * uz - dz * ux) / cr, sg = r >= 0 ? 1 : -1, ab = Math.abs(r);
      if (s < -0.1 || s > w.E.L + 0.1 || ab > 2 * ALCANCE) return; s = Math.max(0, Math.min(w.E.L, s));
      var o = { r: ab, w: iw, s: s, sg: sg, p: { x: x + ux * r, z: z + uz * r } }; if (!chega(semFuro ? { contorno: l.contorno } : l, x, z, o.p, ab, w.t)) return;
      if (sg > 0 ? (!frente || ab < frente.r) : (!tras || ab < tras.r)) { if (sg > 0) frente = o; else tras = o; }
    });
    function segue(a, sg) { return co.nervura ? alem(a.p, ux * sg, uz * sg, a.w, ap, PS, lajes, l.pav, memo) : null; }
    if (frente && tras) {
      /* A = tras, B = frente; a carga unitária está a `a` de A e a `b` de B. MA e MB: momentos sobre os apoios */
      var T = frente.r + tras.r, a = tras.r, b = frente.r, A = segue(tras, -1), B = segue(frente, 1), ta = a * b * (T + b) / T, tb = a * b * (T + a) / T, ma = 0, mb = 0;
      if (T < 1e-6) return { l: [[frente.w, frente.s, 1]], balanco: false };
      if (A && B) { var k1 = 2 * (A.r + T), k2 = 2 * (T + B.r), dt = k1 * k2 - T * T; ma = (ta * k2 - tb * T) / dt; mb = (tb * k1 - ta * T) / dt; } else if (A) ma = ta / (2 * (A.r + T)); else if (B) mb = tb / (2 * (T + B.r));
      var sai = [[frente.w, frente.s, a / T + (mb - ma) / T + (B ? mb / B.r : 0)], [tras.w, tras.s, b / T + (ma - mb) / T + (A ? ma / A.r : 0)]];
      if (A && ma) sai.push([A.w, A.s, -ma / A.r]); if (B && mb) sai.push([B.w, B.s, -mb / B.r]);
      return { l: sai, balanco: false };
    }
    var so = frente || tras;
    if (so) { var vz = segue(so, so.sg); return { l: vz ? [[so.w, so.s, 1 + so.r / vz.r], [vz.w, vz.s, -so.r / vz.r]] : [[so.w, so.s, 1]], balanco: true, sacada: so.r > PS[so.w].t / 2 + FOLGA_BAL }; }   /* balanço: alavanca sobre o apoio, e alívio no seguinte */
    /* a faixa de beiral AO LADO da última nervura não tem parede na direção dela: quem segura é a parede de borda (até 1,20 m) */
    var lado = null; ap.forEach(function (iw) {
      var w = PS[iw], e = noEixo(w, w.E, { x: x, z: z }), s = Math.max(0, Math.min(w.E.L, e.s)), d = Math.sqrt(e.d * e.d + (e.s - s) * (e.s - s)); if (d > 1.2 || (lado && d >= lado.d)) return;
      if (chega(l, x, z, pontoEm(w, w.E, s), d, w.t)) lado = { d: d, w: iw, s: s };
    });
    if (lado) { var pl = pontoEm(PS[lado.w], PS[lado.w].E, lado.s), vl = lado.d > PS[lado.w].t / 2 + FOLGA_BAL ? alem(pl, (pl.x - x) / lado.d, (pl.z - z) / lado.d, lado.w, ap, PS, lajes, l.pav, memo) : null; return { l: alavanca([[lado.w, lado.s, 1]], lado.d, vl), balanco: true, sacada: lado.d > PS[lado.w].t / 2 + FOLGA_BAL }; }
    if (semFuro || !arr(l.furos).length) return null;
    var c2 = destino(x, z, l, ap, PS, lajes, co, memo, true); if (c2) c2.contorna = true; return c2;
  }
  /* A CÉLULA EM BALANÇO (sacada, beiral): saindo da parede, a laje acaba sem achar outra parede, nem à frente nem dos lados. → { vz: o apoio seguinte, para dentro (ou null) } ou null.
   * Laje com parede também do lado não é balanço: a carga dela se divide, e quem avisa é o cargasDasLajes */
  function emBalanco(x, z, l, iw, s, d, ap, PS, lajes, memo) {
    var w = PS[iw], p = pontoEm(w, w.E, s); if (d <= w.t / 2 + FOLGA_BAL) return null;
    var ux = (x - p.x) / d, uz = (z - p.z) / d; if (alem(p, ux, uz, iw, ap, PS, lajes, l.pav, memo)) return null;
    var lx = w.E.c, lz = w.E.s; if (Math.abs(ux * lx + uz * lz) > 0.98) { lx = -uz; lz = ux; }   /* laje que passa da ponta da parede: o lado é o outro */
    if (paredeAoLado(x, z, lx, lz, iw, ap, PS, lajes, l.pav) || paredeAoLado(x, z, -lx, -lz, iw, ap, PS, lajes, l.pav)) return null;
    return { vz: alem(p, -ux, -uz, iw, ap, PS, lajes, l.pav, memo) };
  }
  function cruza(x, z, ux, uz, w) { var cr = ux * w.E.s - uz * w.E.c; if (Math.abs(cr) < 0.17) return null; var dx = w.a.x - x, dz = w.a.z - z, r = (dx * w.E.s - dz * w.E.c) / cr, s = (dx * uz - dz * ux) / cr; return r > 0 && s >= 0 && s <= w.E.L ? r : null; }
  function paredeAoLado(x, z, ux, uz, iw, ap, PS, lajes, pav) {
    return ap.some(function (j) { if (j === iw) return false; var r = cruza(x, z, ux, uz, PS[j]); if (r == null || r > 2 * ALCANCE) return false; for (var d = 0.05; d < r - BEIRAL; d += 0.15) if (!temLaje(lajes, pav, x + ux * d, z + uz * d)) return false; return true; });
  }
  /* o momento do balanço vai para a parede de apoio como alavanca (1 + r/Lv), e o apoio seguinte alivia r/Lv: a mesma regra que a nervura já usava.
   * ⚠ 27/12/2026: na maciça a parede recebia só o peso do balanço, sem a alavanca */
  function alavanca(l, r, vz) { if (!vz) return l; var f = r / vz.r; l.forEach(function (a) { a[2] *= 1 + f; }); l.push([vz.w, vz.s, -f]); return l; }
  function continuidade(op) { var c = !(op && op.lajeContinua === false); return { macica: c, nervura: c && !(op && op.nervuraApoiada) }; }
  /* → { reacoes: [{ w (índice em PS), s, g, q }] (kN), area, semApoio (m²), avisos, sacada }. uso = { uso, cobertura: [por pavimento] }: sem ele a sacada leva só a carga da laje */
  function cargasDasLajes(lajes, PS, op, uso) {
    var out = { reacoes: [], area: 0, semApoio: 0, avisos: [], total: { g: 0, q: 0 }, sacada: { area: 0, borda: 0, q: 0, parapeito: PARAPEITO } }, co = continuidade(op), memo = {}; lajes = arr(lajes);
    lajes.forEach(function (l) {
      var ct = arr(l.contorno); if (ct.length < 3) return;
      var xs = ct.map(function (p) { return p.x; }), zs = ct.map(function (p) { return p.z; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), z0 = Math.min.apply(null, zs), z1 = Math.max.apply(null, zs);
      var area = areaPoli(ct) - soma(arr(l.furos), areaPoli), passo = Math.max(0.05, Math.min(0.20, Math.sqrt(area / 6000))), nx = Math.max(1, Math.round((x1 - x0) / passo)), nz = Math.max(1, Math.round((z1 - z0) / passo)), px = (x1 - x0) / nx, pz = (z1 - z0) / nz;
      var ap = []; PS.forEach(function (w, i) { if (w.pav === l.pav) ap.push(i); });
      var cel = [], n = 0, orfa = 0, balanco = 0, livre = 0, contorna = 0, nSac = 0, piso = !!uso && !arr(uso.cobertura)[l.pav];
      for (var i = 0; i < nx; i++) for (var j = 0; j < nz; j++) {
        var x = x0 + (i + 0.5) * px, z = z0 + (j + 0.5) * pz;
        if (!dentro(ct, x, z) || arr(l.furos).some(function (f) { return dentro(f, x, z); })) continue;
        n++; var de = destino(x, z, l, ap, PS, lajes, co, memo);
        if (!de) { orfa++; continue; }
        if (de.balanco) balanco++; if (de.contorna) contorna++; livre = Math.max(livre, de.livre || 0); if (de.sacada && piso) nSac++;
        /* c[3] = fração da carga de uso. O alívio no apoio seguinte só vale para o peso próprio: a sacada pode estar vazia */
        de.l.forEach(function (c) { c[3] = (de.balanco || de.sacada) && c[2] < 0 ? 0 : c[2]; c[4] = de.sacada && piso; cel.push(c); });
      }
      if (!n) return;
      var da = area / n, g = num(l.g, 0), q = num(l.q, 0), qs = piso ? Math.max(q, num(SACADA[uso.uso], 2.5)) : q;
      out.area += area; out.semApoio += orfa * da; out.total.g += area * g; out.total.q += area * q + nSac * da * (qs - q);
      /* l = largura da célula ao longo da parede: a reação é carga por metro, não um ponto */
      cel.forEach(function (c) { var E = PS[c[0]].E; out.reacoes.push({ w: c[0], s: c[1], l: Math.abs(E.c) * px + Math.abs(E.s) * pz, g: g * da * c[2], q: (c[4] ? qs : q) * da * c[3] }); });
      if (piso) bordaDaSacada(l, ap, PS, lajes, co, memo, out, nSac * da, qs, q);
      if (orfa) out.avisos.push("Laje " + (l.nome || l.id || "") + ": " + br(orfa * da, 2) + " m² sem parede estrutural para apoiar" + (l.tipo === "unidirecional" ? " na direção da nervura" : " (a mais próxima está a mais de " + ALCANCE + " m, ou fora da laje)") + ". Carga não distribuída: corrija antes de usar o resultado.");
      if (balanco) out.avisos.push("Laje " + (l.nome || l.id || "") + ": " + br(balanco * da, 2) + " m² com apoio de um lado só (balanço, ou nervura que para no furo). A carga foi para a parede de apoio; o momento do balanço e a viga de borda do furo não são verificados aqui.");
      if (livre > 1) out.avisos.push("Laje " + (l.nome || l.id || "") + ": balanço de " + br(livre, 1) + " m além da parede. A carga entrou na parede de apoio; a flexão do balanço, na laje e na parede, não é verificada aqui.");
      if (contorna * da > 0.05) out.avisos.push("Laje " + (l.nome || l.id || "") + ": " + br(contorna * da, 2) + " m² só chegam a uma parede dando a volta no furo. A borda do furo precisa de viga: calcular à parte.");
    });
    return out;
  }
  /* a BORDA da sacada leva 2 kN/m (guarda-corpo). A borda livre apoiada em duas ou mais paredes não é balanço: pode ser sacada, varanda ou o lado de uma parede de vedação. Aí o motor avisa e não decide */
  function bordaDaSacada(l, ap, PS, lajes, co, memo, out, area, qs, q) {
    var borda = 0, solta = 0, n = "Laje " + (l.nome || l.id || "") + ": "; function tem(x, z) { return dentro(l.contorno, x, z) && !arr(l.furos).some(function (f) { return dentro(f, x, z); }); }
    [l.contorno].concat(arr(l.furos)).forEach(function (P, ip) {
      P.forEach(function (a, i) {
        var b = P[(i + 1) % P.length], L = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.z - a.z) * (b.z - a.z)), nk = Math.max(1, Math.round(L / 0.1)), ds = L / nk, ex, ez; if (!(L > 0.01)) return; ex = (b.x - a.x) / L; ez = (b.z - a.z) / L;
        for (var k = 0; k < nk; k++) {
          var x = a.x + ex * (k + 0.5) * ds, z = a.z + ez * (k + 0.5) * ds, sg = tem(x - ez * 0.02, z + ex * 0.02) ? 1 : -1, ix = x - ez * 0.02 * sg, iz = z + ex * 0.02 * sg; if (!tem(ix, iz) || temLaje(lajes, l.pav, x + ez * 0.12 * sg, z - ex * 0.12 * sg)) continue;
          var de = destino(ix, iz, l, ap, PS, lajes, co, memo); if (!de) continue;
          if (de.sacada) { borda += ds; de.l.forEach(function (c) { if (c[2] > 0) out.reacoes.push({ w: c[0], s: c[1], l: Math.abs(PS[c[0]].E.c * ex + PS[c[0]].E.s * ez) * ds, g: 0, q: PARAPEITO * ds * c[2] }); }); continue; }
          if (!ip && !ap.some(function (j) { var w = PS[j], e = noEixo(w, w.E, { x: ix, z: iz }); return Math.abs(e.d) <= w.t / 2 + 0.12 && e.s > -0.12 && e.s < w.E.L + 0.12; }) && !ap.some(function (j) { return cruza(ix, iz, ez * sg, -ex * sg, PS[j]) != null; })) solta += ds;
        }
      });
    });
    out.total.q += PARAPEITO * borda; out.sacada.area += area; out.sacada.borda += borda; if (area > 0) out.sacada.q = Math.max(out.sacada.q, qs);
    if (area > 0.05) out.avisos.push(n + br(area, 2) + " m² em balanço entraram como sacada: " + br(qs, 1) + " kN/m² de uso e " + br(PARAPEITO, 0) + " kN/m em " + br(borda, 1) + " m de borda (NBR 6120:2019, Tabela 10). O peso do guarda-corpo não entra: desenhe a mureta ou some na laje.");
    if (solta > 0.5) out.avisos.push(n + br(solta, 1) + " m de borda sem parede estrutural embaixo, com a laje apoiada em duas ou mais paredes. Se ali for sacada ou varanda, a carga de uso é maior (" + br(qs, 1) + " kN/m² e " + br(PARAPEITO, 0) + " kN/m na borda com guarda-corpo; NBR 6120:2019, Tabela 10) e aqui entrou " + br(q, 1) + " kN/m²: conferir.");
  }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }

  /* ================================================================ O CÁLCULO */
  /* as DIREÇÕES do vento: as das paredes (e a perpendicular de cada uma). ⚠ Era só x e z: planta girada 45° no terreno perdia um quarto do vento. */
  function direcoesDe(PS) {
    var fam = [];
    PS.forEach(function (w) {
      var g = Math.atan2(w.E.s, w.E.c) * 180 / Math.PI; g = ((g % 90) + 90) % 90; if (g < 0.02 || g > 89.98) g = 0;
      var f = fam.filter(function (o) { var d = Math.abs(o.g - g); return Math.min(d, 90 - d) < 5; })[0]; if (f) f.L += w.E.L; else fam.push({ g: g, L: w.E.L });
    });
    fam.sort(function (a, b) { return b.L - a.L; }); var out = [];
    fam.slice(0, 6).forEach(function (f) { [0, 90].forEach(function (m) { var a = (f.g + m) * Math.PI / 180; out.push({ ang: f.g + m, u: { x: m && !f.g ? 0 : Math.cos(a), z: !m && !f.g ? 0 : Math.sin(a) }, rot: f.g ? Math.round(f.g + m) + "°" : (m ? "y" : "x") }); }); });
    return out;
  }

  /* LAJE NERVURADA: as duas hipóteses. Contínua (vigota com ferro negativo sobre a parede do meio) carrega mais a parede do meio; só apoiada carrega mais a de fora (8% a mais no teste).
   * Como a obra pode sair de um jeito ou do outro, calcula-se as duas e cada trecho e cada verga ficam com a pior. O bloco do pavimento é o que serve nas duas. */
  function calcular(E) {
    var op = (E || {}).opcoes || {}; if (op.lajeContinua === false || !arr((E || {}).lajes).some(function (l) { return l && l.tipo === "unidirecional"; })) return umaHipotese(E, {});
    var A = umaHipotese(E, {}), B = umaHipotese(E, { apoiada: true }); if (!A.pavimentos.length || !B.pavimentos.length || A.trechos.length !== B.trechos.length) return A;
    var mn = A.pavimentos.map(function (p, i) { return Math.max(p.bloco.fbk, B.pavimentos[i].bloco.fbk); });
    if (A.pavimentos.some(function (p, i) { return p.bloco.fbk < mn[i]; })) A = umaHipotese(E, { minimo: mn });
    if (B.pavimentos.some(function (p, i) { return p.bloco.fbk < mn[i]; })) B = umaHipotese(E, { apoiada: true, minimo: mn });
    function nota(k) { return (k.ok ? 0 : 100) + (k.graute ? 10 + num(k.usoG, 0) : k.uso); }
    A.trechos = A.trechos.map(function (k, i) {
      var b = B.trechos[i], f = nota(b) > nota(k) + 1e-9 ? b : k, o = f === b ? k : b; f.hipotese = f === b ? "apoiada" : "continua";
      if (o.tracao.As > f.tracao.As + 1e-9 || (o.tracao.As === f.tracao.As && o.tracao.sigma > f.tracao.sigma)) f.tracao = o.tracao; if (o.corte.uso > f.corte.uso) f.corte = o.corte;
      if (!o.ok) { f.ok = false; o.motivos.forEach(function (m) { if (f.motivos.indexOf(m) < 0) f.motivos.push(m); }); } return f;
    });
    if (A.vergas.length === B.vergas.length) A.vergas = A.vergas.map(function (v, i) { var b = B.vergas[i]; return (v.ok && !b.ok) || (v.ok === b.ok && b.Md > v.Md) ? b : v; });
    A.pavimentos.forEach(function (p, i) { var b = B.pavimentos[i]; p.usoMax = Math.max(p.usoMax, b.usoMax); p.fpkReq = Math.max(p.fpkReq, b.fpkReq); });
    A.base = A.base.map(function (b, i) { var c = B.base[i]; return c && c.total > b.total ? c : b; });
    /* o recado de grautear traz a porcentagem: um só por parede, o da pior hipótese */
    var graut = {}; A.trechos.forEach(function (k) { graut[k.nome + "|" + k.pav] = k.hipotese; });
    function vale(t, h) { var m = /^Parede (.+?), (.+?): grautear/.exec(t); if (!m) return true; return A.trechos.some(function (k) { return k.nome === m[1] && k.graute && k.hipotese === h && A.pavimentos[k.pav].nome === m[2]; }); }
    A.avisos = A.avisos.filter(function (t) { return vale(t, "continua"); }); B.avisos.forEach(function (t) { if (vale(t, "apoiada") && A.avisos.indexOf(t) < 0) A.avisos.push(t); });
    B.erros.forEach(function (t) { if (A.erros.indexOf(t) < 0) A.erros.push(t); });
    A.laje.duasHipoteses = true; A.ok = !A.erros.length; return A;
  }
  /* o peso do graute depende do resultado (trecho com todos os furos cheios pesa mais): repete até a lista de trechos cheios parar de crescer */
  function umaHipotese(E, hip) {
    var cheios = {}, R = null;
    for (var i = 0; i < 4; i++) {
      var novos = 0; R = passada(E, cheios, hip);
      R.trechos.forEach(function (k) { if (k.graute === "todos" && !cheios[k.i]) { cheios[k.i] = 1; novos++; } });
      if (!novos) break;
    }
    return R;
  }
  function passada(E, cheios, hip) {
    var R = { ok: false, erros: [], avisos: [], fonte: FONTE, premissas: [], pavimentos: [], trechos: [], vergas: [], grupos: [], base: [], vento: null, naoVerificado: [] };
    function erro(t) { if (R.erros.indexOf(t) < 0) R.erros.push(t); } function aviso(t) { if (R.avisos.indexOf(t) < 0) R.avisos.push(t); }
    E = E || {}; var op = { lajeContinua: (E.opcoes || {}).lajeContinua, nervuraApoiada: !!hip.apoiada }; Object.keys(E.opcoes || {}).forEach(function (k) { op[k] = E.opcoes[k]; });
    var mat = E.material === "concreto" ? "concreto" : (E.material === "ceramico_macica" ? "ceramico_macica" : (E.material === "ceramico" ? "ceramico" : null)), PV = arr(E.pavimentos), nP = PV.length, uso = E.uso || "residencial";
    /* as paredes de cada andar têm os mesmos nomes (P1 em todos): sem o andar na frase, quem lê vai à parede errada */
    function andar(w) { var v = PV[w.pav]; return v ? ", " + v.nome : ""; }
    if (!mat) erro("Diga o bloco: concreto ou cerâmico.");
    if (!nP) erro("Nenhum pavimento informado.");
    if (!PSI0[uso]) erro("Uso \"" + uso + "\" não está na tabela: escolha residencial, escritório, loja ou depósito e informe a carga.");
    var grupoMat = mat === "concreto" ? "concreto" : "ceramico", psi0 = PSI0[uso] || PSI0.residencial, gama = PESO[mat] || 14;
    var PS = arr(E.paredes).map(function (w) { var o = {}; Object.keys(w).forEach(function (k) { o[k] = w[k]; }); o.E = eixoDe(w); o.H = num(w.altura, num((PV[w.pav] || {}).altura, 0)); o.t = num(w.t, 0); return o; });
    PS = PS.filter(function (w) {
      if (!(w.E.L > 0.05) || !(w.t > 0) || !(w.H > 0) || !PV[w.pav]) { erro("Parede " + nomeW(w) + andar(w) + ": comprimento, espessura, altura ou pavimento inválido."); return false; }
      /* medida fora do que existe em alvenaria de bloco é unidade trocada (cm no lugar de m): conta com ela dá um resultado que parece bom */
      if (w.t < 0.09 - 1e-9 || w.t > 0.50 || w.H < 1 || w.H > 12 || w.E.L > 120) { erro("Parede " + nomeW(w) + andar(w) + ": espessura " + br(w.t, 3) + " m, altura " + br(w.H, 2) + " m e comprimento " + br(w.E.L, 2) + " m. Fora do que se faz em bloco: conferir a unidade (metros)."); return false; }
      return true;
    });
    if (!PS.length) erro("Nenhuma parede marcada como estrutural.");
    /* ---- lajes e cargas: número que falta não vira zero */
    function carga(v) { return typeof v === "number" && isFinite(v) && v >= 0; }
    var LAJ = arr(E.lajes), qMax = 0;
    LAJ.forEach(function (l) {
      var n = l.nome || l.id || "sem nome"; if (!PV[l.pav] || arr(l.contorno).length < 3) { erro("Laje " + n + ": pavimento ou contorno inválido."); return; }
      if (!carga(l.g) || !carga(l.q)) { erro("Laje " + n + ": informe a carga permanente e a de uso em kN/m²."); return; }
      if (l.g < 1.5) aviso("Laje " + n + ": permanente de " + br(l.g, 2) + " kN/m². É pouco para laje de concreto: conferir se está em kN/m², e não em tf/m²."); qMax = Math.max(qMax, l.q);
    });
    PV.forEach(function (pv, i) { if (!LAJ.some(function (l) { return l.pav === i; })) erro("Pavimento " + (pv.nome || i + 1) + ": não há laje. Sem ela o topo da parede fica solto e não há quem reparta o vento: este cálculo não vale."); });
    var tipoGF = qMax > 5 ? 1 : 2, gg = GF_TIPO[tipoGF].g, gq = GF_TIPO[tipoGF].q;
    R.gamas = { tipo: tipoGF, g: gg, q: gq, favoravel: GF_FAV };
    if (R.erros.length) return R;

    var enc = encontros(PS), TR = cortarTrechos(PS, enc);
    PS.forEach(function (w) { if (!w.tr.length) erro("Parede " + nomeW(w) + andar(w) + ": os vãos tomam a parede inteira; não sobra trecho para apoiar a carga."); });
    if (R.erros.length) return R;

    /* ---- abas e grupos */
    var pai = TR.map(function (k, i) { return i; }); function raiz(i) { while (pai[i] !== i) { pai[i] = pai[pai[i]]; i = pai[i]; } return i; }
    function trechoEm(w, s, folga) { return w.tr.filter(function (k) { return s >= k.s0 - folga && s <= k.s1 + folga; })[0] || null; }
    var Htot = soma(PV, function (p) { return num(p.altura, 0) + num(p.espLaje, 0); });
    /* ⚠ 27/12/2026: "em nenhuma hipótese pode existir superposição de flanges" (NBR 16868-1, 9.6.2.1). Duas paredes paralelas na mesma transversal usavam as duas o mesmo pedaço dela:
       agora a aba para no meio do vão livre até a alma da vizinha, e duas paredes que chegam no MESMO ponto (uma de cada lado) dividem a aba. */
    var almas = {}; enc.forEach(function (e) {
      if (e.linha) return; var A = PS[e.i], B = PS[e.j], ka = trechoEm(A, e.si, B.t), kb = trechoEm(B, e.sj, A.t); if (!ka || !kb) return;
      (almas[kb.i] = almas[kb.i] || []).push({ s: e.sj, m: A.t / 2, de: e.i }); (almas[ka.i] = almas[ka.i] || []).push({ s: e.si, m: B.t / 2, de: e.j });
    });
    function livreAte(o, so, m, de, lado) {
      var l = 1e9, junto = 1; arr(almas[o.i]).forEach(function (v) { if (v.de === de) return; var D = (v.s - so) * lado; if (Math.abs(v.s - so) < v.m + m - 1e-6) { junto++; return; } if (D > 0) l = Math.min(l, (D - v.m - m) / 2); }); return { l: Math.max(0, l), junto: junto };
    }
    enc.forEach(function (e) {
      var A = PS[e.i], B = PS[e.j], ka = trechoEm(A, e.si, B.t), kb = trechoEm(B, e.sj, A.t); if (!ka || !kb) return;
      pai[raiz(ka.i)] = raiz(kb.i); ka.preso = kb.preso = true;
      if (e.linha) return;
      [[ka, A, e.si, kb, B, e.sj, e.i], [kb, B, e.sj, ka, A, e.si, e.j]].forEach(function (q) {
        /* a aba da parede q[1]: o pedaço da OUTRA (q[4]) para cada lado do encontro, até 6t; a mesa inteira não passa de 1/3 da altura da parede ([B] p. 84) */
        var k = q[0], o = q[3], so = q[5], lim = ABA * o.t, m = q[1].t / 2, v1 = livreAte(o, so, m, q[6], -1), v2 = livreAte(o, so, m, q[6], 1), e1 = Math.max(0, Math.min(lim, so - m - o.s0, v1.l)), e2 = Math.max(0, Math.min(lim, o.s1 - so - m, v2.l)), larg = Math.min((e1 + e2) / v1.junto, Math.max(0, q[1].H / 3 - q[1].t));
        k.abas.push({ s: Math.max(0, Math.min(k.L, q[2] - k.s0)), larg: larg, esp: o.t, de: q[4].id });
      });
    });
    /* ---- vãos e pontas que a obra não consegue fazer */
    enc.forEach(function (e) {
      [[e.i, e.si, e.j], [e.j, e.sj, e.i]].forEach(function (q) { PS[q[0]].vs.forEach(function (v) { if (!e.linha && q[1] > v.x0 + 0.02 && q[1] < v.x1 - 0.02) erro("Parede " + nomeW(PS[q[0]]) + ", " + (PV[PS[q[0]].pav].nome || PS[q[0]].pav + 1) + ": o vão de " + br(v.x1 - v.x0, 2) + " m está em cima do encontro com a parede " + nomeW(PS[q[2]]) + ". Ali não há bloco para amarrar as duas: afaste o vão do encontro."); }); });
    });
    PS.forEach(function (w) {
      w.vs.forEach(function (v, i) { var o = w.vs[i + 1]; if (o && o.x0 < v.x1 - 0.005) erro("Parede " + nomeW(w) + andar(w) + ": dois vãos ocupam o mesmo lugar (de " + br(o.x0, 2) + " a " + br(v.x1, 2) + " m). Trate como um vão só."); });
      w.tr.forEach(function (k) { if (k.L < MIN_PAREDE - 1e-6 && !k.preso) erro("Parede " + nomeW(w) + ", " + (PV[w.pav].nome || w.pav + 1) + ": pedaço de " + br(k.L * 100, 0) + " cm solto (de " + br(k.s0, 2) + " a " + br(k.s1, 2) + " m). O mínimo é " + br(MIN_PAREDE * 100, 0) + " cm: junte os vãos, afaste-os ou amarre o pedaço numa parede transversal."); });
    });

    /* ---- cargas verticais, de cima para baixo */
    var LJ = cargasDasLajes(LAJ, PS, op, { uso: uso, cobertura: PV.map(function (pv) { return !!pv.cobertura; }) }); LJ.avisos.forEach(aviso);
    if (LJ.semApoio > 0.05) erro("Há " + br(LJ.semApoio, 2) + " m² de laje sem apoio em parede estrutural. Marque a parede de apoio, ou calcule essa viga à parte.");
    var linha = {};   /* carga de laje por parede, para as vergas: [{ s, g, q }] */
    /* cargas concentradas sobre a laje (reservatório, por exemplo): a parede estrutural mais próxima do mesmo pavimento recebe */
    arr(E.pontuais).forEach(function (c) {
      if (!carga(num(c.g, 0)) || !carga(num(c.q, 0)) || !(num(c.g, 0) + num(c.q, 0) > 0)) { erro((c.nome || "Carga concentrada") + ": informe o peso em kN."); return; }
      var bw = -1, bd = 1e9, bs = 0; PS.forEach(function (w, i) { if (w.pav !== c.pav) return; var e = noEixo(w, w.E, c), s = Math.max(0, Math.min(w.E.L, e.s)), d = Math.sqrt(e.d * e.d + (e.s - s) * (e.s - s)); if (d < bd - 1e-9) { bd = d; bw = i; bs = s; } });
      if (bw < 0) { erro("Carga concentrada " + (c.nome || "") + ": não há parede estrutural nesse pavimento."); return; }
      LJ.reacoes.push({ w: bw, s: bs, g: num(c.g, 0), q: num(c.q, 0), ponto: c.nome || "carga concentrada" }); aviso((c.nome || "Carga concentrada") + ": " + br(num(c.g, 0) + num(c.q, 0), 1) + " kN na parede " + nomeW(PS[bw]) + ", " + (PV[c.pav].nome || "pavimento " + (c.pav + 1)) + ", a " + br(bd, 2) + " m dela. A laje tem de levar essa carga até a parede: conferir.");
    });
    /* PAREDE DE VEDAÇÃO sobre a laje: vai para as paredes que apoiam a laje naquele ponto. ⚠ Sumia sem aviso: na casa de dois pavimentos com metade das paredes de vedação faltava o peso delas. */
    var veda = PV.map(function () { return 0; }), agua = PV.map(function () { return 0; }), memoV = {}, foraA = {};
    arr(E.lineares).forEach(function (r) {
      var L = r.a && r.b ? Math.sqrt((r.b.x - r.a.x) * (r.b.x - r.a.x) + (r.b.z - r.a.z) * (r.b.z - r.a.z)) : 0, n = Math.max(1, Math.round(L / 0.2)), solto = 0, ap = [];
      if (!PV[r.pav] || !(L > 0) || !carga(r.g)) { erro((r.nome || "Parede de vedação") + ": pavimento, comprimento ou peso inválido."); return; }
      PS.forEach(function (w, i) { if (w.pav === r.pav) ap.push(i); });
      for (var i = 0; i < n; i++) {
        var x = r.a.x + (r.b.x - r.a.x) * (i + 0.5) / n, z = r.a.z + (r.b.z - r.a.z) * (i + 0.5) / n, P = r.g * L / n, de = null;
        ap.forEach(function (iw) { var w = PS[iw], e = noEixo(w, w.E, { x: x, z: z }); if (!de && Math.abs(e.d) <= w.t / 2 + 0.02 && e.s >= -0.05 && e.s <= w.E.L + 0.05) de = { l: [[iw, Math.max(0, Math.min(w.E.L, e.s)), 1]] }; });
        if (!de) LAJ.forEach(function (l) { if (!de && l.pav === r.pav && dentro(l.contorno, x, z)) de = destino(x, z, l, ap, PS, LAJ, continuidade(op), memoV); });
        if (!de) { solto += L / n; continue; }
        (r.agua ? agua : veda)[r.pav] += P; de.l.forEach(function (c) { LJ.reacoes.push({ w: c[0], s: c[1], g: P * c[2], q: 0, a: r.agua ? P * c[2] : 0 }); });
      }
      /* a caixa vem em duas linhas: o aviso soma as duas (dizia metade), e qualquer pedaço fora conta */
      if (r.agua) { if (solto > 0.01) { var cf = r.pav + "|" + (r.grupo || r.nome); foraA[cf] = foraA[cf] || { nome: r.nome || "Caixa d'água", P: 0 }; foraA[cf].P += solto * r.g; } return; }
      if (solto > 0.25) aviso((r.nome || "Parede de vedação") + ": " + br(solto, 2) + " m não estão sobre laje nem sobre parede estrutural. Esse peso (" + br(solto * r.g, 1) + " kN) ficou de fora: conferir onde ela apoia.");
    });
    Object.keys(foraA).forEach(function (c) { aviso(foraA[c].nome + ": " + br(foraA[c].P, 1) + " kN de água caem fora da laje e das paredes e ficaram fora da conta. Conferir onde ela apoia."); });
    agua.forEach(function (v, i) { if (v > 0) aviso("Caixa d'água sobre a laje do " + (PV[i].nome || "pavimento " + (i + 1)) + ": " + br(v, 1) + " kN de água, levados para as paredes que apoiam a laje ali. O peso da caixa vazia e da base não entra. Confira a armação da laje debaixo dela."); });
    veda.forEach(function (v, i) { if (v > 0) aviso("Paredes de vedação sobre a laje do " + (PV[i].nome || "pavimento " + (i + 1)) + ": " + br(v, 1) + " kN levados para as paredes estruturais que apoiam a laje. A laje tem de ser calculada com essas paredes em cima."); });
    /* junta por posição (5 cm): a verga soma carga por carga. A reação da laje guarda a FAIXA que ocupa (s0 a s1). ⚠ 26/12/2026: era um ponto no meio da célula, e a célula que cai em cima da
     * ponta do vão entrava inteira ou sumia inteira: o cortante da verga saía até 9% menor (o momento quase não mudava, porque é carga junto do apoio) */
    LJ.reacoes.forEach(function (r) {
      var l = linha[r.w] = linha[r.w] || { m: {}, l: [] }, c = r.ponto ? null : (r.l ? "f" : "p") + Math.round(r.s / 0.05), o = c == null ? null : l.m[c], Lw = PS[r.w].E.L, a0 = Math.max(0, r.s - (r.l || 0) / 2), b0 = Math.min(Lw, r.s + (r.l || 0) / 2);
      if (o) { var P = o.g + o.q + r.g + r.q; if (o.g + o.q > 0 && r.g + r.q > 0) o.s = (o.s * (o.g + o.q) + r.s * (r.g + r.q)) / P; o.g += r.g; o.q += r.q; o.a += num(r.a, 0); if (r.l) { o.s0 = Math.min(o.s0, a0); o.s1 = Math.max(o.s1, b0); } } else { o = { s: r.s, g: r.g, q: r.q, a: num(r.a, 0), ponto: r.ponto || null }; if (r.l) { o.s0 = a0; o.s1 = b0; } if (c != null) l.m[c] = o; l.l.push(o); }
    });
    var aplicado = { g: 0, q: 0 }, perdido = 0, pesoPav = PV.map(function () { return { P: 0, x: 0, z: 0 }; }), recebe = PS.map(function () { return []; }), sobre = PS.map(function () { return []; });
    function lancar(w, s0, s1, G, Q, Ag) { var c = pontoEm(w, w.E, (s0 + s1) / 2), o = pesoPav[w.pav]; cairNaParede(w, s0, s1, G, Q, Ag); aplicado.g += G; aplicado.q += Q; o.P += G + Q; o.x += (G + Q) * c.x; o.z += (G + Q) * c.z; }
    var platib = num(E.platibanda, 0);
    if (platib > 0 && !PS.some(function (w) { return w.pav === nP - 1 && w.externa; })) aviso("Platibanda de " + br(platib, 2) + " m: nenhuma parede do último pavimento está marcada como externa, e o peso dela NÃO entrou na conta. Marque as paredes externas.");
    for (var p = nP - 1; p >= 0; p--) {
      PS.forEach(function (w, iw) {
        if (w.pav !== p) return;
        var gm = w.gm = gama * w.t + num(w.revest, 0) + grauteParede(w.t), ci = grauteCinta(w.t);
        w.tr.forEach(function (k) { var c = cheios[k.i] ? Math.max(0, PESO_GRAUTE * VAZIO_BLOCO * k.t - grauteParede(k.t)) : 0; lancar(w, k.s0, k.s1, ((gm + c) * w.H + ci) * k.L, 0); });
        w.vs.forEach(function (v) { lancar(w, v.x0, v.x1, (gm * Math.max(0, w.H - (v.y1 - v.y0)) + ci) * (v.x1 - v.x0), 0); });
        if (p === nP - 1 && platib > 0 && w.externa) { sobre[iw].push({ s0: 0, s1: w.E.L, w: gm * platib }); lancar(w, 0, w.E.L, gm * platib * w.E.L, 0); }
        ((linha[iw] || {}).l || []).forEach(function (r) { var fx = r.s1 > r.s0 + 1e-9; lancar(w, fx ? r.s0 : r.s, fx ? r.s1 : r.s, r.g, r.q, r.a); });
      });
      var doPav = TR.filter(function (k) { return k.pav === p; }), GR = {};
      doPav.forEach(function (k) { var g = raiz(k.i); (GR[g] = GR[g] || []).push(k); });
      Object.keys(GR).forEach(function (g) {
        var l = GR[g], A = soma(l, function (k) { return k.t * k.L; }), G = soma(l, function (k) { return k.G; }), Q = soma(l, function (k) { return k.Q; }), Ga = soma(l, function (k) { return num(k.Ga, 0); });
        l.forEach(function (k) {
          var gi = num(k.Ga, 0); k.Ga = gi; k.grupo = +g; k.Giso = k.G; k.Qiso = k.Q; if (op.distribuicao !== "isoladas") { k.G = G * k.t * k.L / A; k.Q = Q * k.t * k.L / A; k.Ga = Ga * k.t * k.L / A; }
          /* a carga que entrou NESTE pavimento ainda não teve altura para se espalhar pelo grupo: a compressão usa o maior entre o grupo e a própria parede, e a tração, o menor */
          var iso = k.Giso + k.Qiso > k.G + k.Q; k.Gc = iso ? k.Giso : k.G; k.Qc = iso ? k.Qiso : k.Q;
          /* ⚠ 27/12/2026: a água pesa quando aperta e não conta quando ajuda: a caixa esvazia para limpeza, e a parede sem ferro abria */
          k.Gt = Math.min(k.G - k.Ga, k.Giso - gi);
        });
        R.grupos.push({ pav: p, id: +g, trechos: l.map(function (k) { return k.i; }), comprimento: soma(l, function (k) { return k.L; }), G: G, Q: Q });
      });
      if (p > 0) {
        var alinhadas = {};
        doPav.forEach(function (k) {
          /* a carga do trecho pousa na parede de baixo que está na mesma linha */
          var w = PS[k.w], a = pontoEm(w, w.E, k.s0), b = pontoEm(w, w.E, k.s1), posto = 0;
          PS.forEach(function (v, iv) {
            if (v.pav !== p - 1 || Math.abs(w.E.c * v.E.s - w.E.s * v.E.c) > 0.05 || !v.tr.length) return;
            var ea = noEixo(v, v.E, a), eb = noEixo(v, v.E, b), folga = Math.max(w.t, v.t) / 2, desl = Math.max(Math.abs(ea.d), Math.abs(eb.d)); if (desl > folga) return;
            var s0 = Math.max(-folga, Math.min(ea.s, eb.s)), s1 = Math.min(v.E.L + folga, Math.max(ea.s, eb.s)); if (s1 - s0 < 0.01) return;
            var f = Math.min(1 - posto, (s1 - s0) / k.L); if (f <= 0) return;
            if (desl > v.t / 6 + 1e-3) erro("Parede " + nomeW(w) + " do " + (PV[p].nome || p + 1) + ": está " + br(desl * 100, 1) + " cm fora do eixo da parede de baixo (" + nomeW(v) + "). Acima de 1/6 da espessura a parede de baixo abre de um lado: alinhe os eixos.");
            else if (desl > 0.015) aviso("Parede " + nomeW(w) + " do " + (PV[p].nome || p + 1) + ": " + br(desl * 100, 1) + " cm fora do eixo da de baixo. Esse desvio não entra na conta: conferir.");
            s0 = Math.max(0, s0); s1 = Math.min(v.E.L, s1); if (s1 < s0) { s0 = s1 = Math.max(0, Math.min(v.E.L, (ea.s + eb.s) / 2)); }
            cairNaParede(v, s0, s1, k.G * f, k.Q * f, k.Ga * f); posto += f; alinhadas[k.w + "|" + iv] = [k.w, iv];
            recebe[iv].push({ s0: s0, s1: s1, G: Math.max(k.G, k.Giso) * f, Q: Math.max(k.Q, k.Qiso) * f, cheio0: Math.min(ea.s, eb.s), cheio1: Math.max(ea.s, eb.s), H: w.H, gm: w.gm });
          });
          if (1 - posto > 0.02) { perdido += (k.G + k.Q) * (1 - posto); erro("Parede " + nomeW(w) + " do pavimento " + (PV[p].nome || p + 1) + ": " + br((1 - posto) * k.L, 2) + " m sem parede estrutural embaixo. Isso é transição (viga ou laje que apoia parede): calcule à parte."); }
        });
        /* o peitoril da janela de cima assenta direto na verga de baixo */
        Object.keys(alinhadas).forEach(function (c) { var w = PS[alinhadas[c][0]], iv = alinhadas[c][1], v = PS[iv]; w.vs.forEach(function (o) { if (!(o.y0 > 0.05)) return; var a = noEixo(v, v.E, pontoEm(w, w.E, o.x0)).s, b = noEixo(v, v.E, pontoEm(w, w.E, o.x1)).s; sobre[iv].push({ s0: Math.min(a, b), s1: Math.max(a, b), w: w.gm * o.y0 }); }); });
      }
    }
    var naBase = TR.filter(function (k) { return k.pav === 0; }), bG = soma(naBase, function (k) { return k.G; }), bQ = soma(naBase, function (k) { return k.Q; });
    R.equilibrio = { aplicadoG: aplicado.g, aplicadoQ: aplicado.q, baseG: bG, baseQ: bQ, dif: Math.abs(aplicado.g + aplicado.q - bG - bQ) - perdido };

    /* ---- vento e desaprumo */
    var z = [], h0 = 0; PV.forEach(function (pv, i) { h0 += num(pv.altura, 0) + num(pv.espLaje, 0); z[i] = h0; });
    var V = E.vento || { ativo: false }, vAtivo = V.ativo !== false, v0 = num(V.v0, 0), AV = dep("AcoVento", "./acovento.js"), tet = desaprumo(Htot), ca = num(V.ca, 1.4), exc = V.vizinhanca ? EXC_VIZINHO : EXC_VENTO;
    if (vAtivo && !(v0 >= 20 && v0 <= 60)) { erro("Vento ligado sem velocidade básica V0 válida (de 30 a 50 m/s, mapa da NBR 6123)."); return R; }
    if (vAtivo && !AV) { erro("O motor de vento não carregou."); return R; }
    if (!vAtivo) aviso("Vento não considerado: o resultado vale só para a carga vertical e o desaprumo.");
    var DI = direcoesDe(PS), te = maxDe(PS, function (w) { return w.t; });
    /* a planta de um pavimento (ou de todos) vista na direção u: largura da fachada, centro */
    function vista(u, pav) {
      var a = 1e9, b = -1e9, c = 1e9, d = -1e9; PS.forEach(function (w) { if (pav != null && w.pav !== pav) return; [w.a, w.b].forEach(function (q) { var f = q.x * u.x + q.z * u.z, l = -q.x * u.z + q.z * u.x; a = Math.min(a, l); b = Math.max(b, l); c = Math.min(c, f); d = Math.max(d, f); }); });
      return { larg: b - a + te, prof: d - c + te, l: (a + b) / 2, f: (c + d) / 2 };
    }
    DI.forEach(function (d) { var v = vista(d.u, null), m = Math.max(v.larg, Htot); d.largura = v.larg; d.profundidade = v.prof; d.classe = V.classe || (m <= 20 ? "A" : (m <= 50 ? "B" : "C")); });   /* a classe é da superfície frontal de CADA direção */
    var ven = R.vento = { ativo: vAtivo, theta: tet, H: Htot, ca: ca, excentricidade: vAtivo ? exc : 0, vizinhanca: !!V.vizinhanca, direcoes: DI, casos: [], niveis: [], larguraX: DI[0].profundidade, larguraZ: DI[0].largura };
    if (vAtivo) { ven.v0 = v0; ven.categoria = V.categoria || "II"; ven.classe = DI[0].classe === DI[1].classe ? DI[0].classe : DI[0].classe + " e " + DI[1].classe; ven.s1 = num(V.s1, 1); ven.s3 = num(V.s3, 1); }
    PV.forEach(function (pv, i) {
      var hp = num(pv.altura, 0) + num(pv.espLaje, 0), hAc = PV[i + 1] ? num(PV[i + 1].altura, 0) + num(PV[i + 1].espLaje, 0) : 2 * platib, hi = hp / 2 + hAc / 2, o = pesoPav[i];
      var n = { pav: i, z: z[i], h: hi, peso: o.P, cg: o.P > 0 ? { x: o.x / o.P, z: o.z / o.P } : null, desaprumo: o.P * tet, dir: [] };
      /* ⚠ Mp = momento do vento na platibanda em relação à laje: a força dela age a meia altura, acima da laje. Lançada só como força na laje, faltavam 7% do momento na casa térrea com 1 m de platibanda (26/12/2026) */
      DI.forEach(function (d) {
        var s2 = 0, vk = 0, q = 0, pl = PV[i + 1] ? 0 : platib, vi = vista(d.u, i); if (vAtivo) { s2 = AV.fatorS2(ven.categoria, d.classe, Math.max(5, z[i] + pl)); s2 = typeof s2 === "number" ? s2 : num(s2 && (s2.valor != null ? s2.valor : s2.s2), 0); vk = v0 * ven.s1 * s2 * ven.s3; q = 0.613 * vk * vk / 1000; }
        n.dir.push({ s2: s2, vk: vk, q: q, largura: vi.larg, F: q * ca * vi.larg * hi, Mp: q * ca * vi.larg * pl * pl / 2, e: exc * vi.larg, l: vi.l, f: vi.f });
      });
      n.s2 = n.dir[0].s2; n.vk = n.dir[0].vk; n.q = n.dir[0].q; n.fxVento = n.dir[0].F; n.fzVento = n.dir[1].F; ven.niveis.push(n);
    });
    if (vAtivo && !(ven.niveis[0].s2 > 0)) { erro("Vento: categoria de terreno inválida."); return R; }

    DI.forEach(function (d, i) { (vAtivo ? [1, -1] : [0]).forEach(function (sg) { ven.casos.push({ dir: i, rot: d.rot, u: d.u, sinal: sg }); }); });
    TR.forEach(function (k) { k.sec = secao(k.t, k.L, k.abas); k.Vw = []; k.Mw = []; k.Vd = []; k.Md = []; ven.casos.forEach(function () { k.Vw.push(0); k.Mw.push(0); k.Vd.push(0); k.Md.push(0); }); });
    var semCv = {};
    for (p = 0; p < nP; p++) {
      var cv = TR.filter(function (k) { return k.pav === p && PS[k.w].contraventa !== false; }), zb = p ? z[p - 1] : 0;
      var itens = cv.map(function (k) { var w = PS[k.w], c = pontoEm(w, w.E, (k.s0 + k.s1) / 2); return { I: k.sec.I, x: c.x, z: c.z, c: w.E.c, s: w.E.s }; });
      ven.casos.forEach(function (c, ic) {
        ven.niveis.forEach(function (n) {
          if (n.pav < p) return; var d = n.dir[c.dir], l = d.l + c.sinal * d.e, P = { x: c.u.x * d.f - c.u.z * l, z: c.u.z * d.f + c.u.x * l }, f = itens.length ? repartirVento(itens, c.u, P) : null, fd = f ? repartirVento(itens, c.u, n.cg || P) : null;
          if (!f || !fd) { semCv[c.rot] = 1; return; }
          cv.forEach(function (k, i) { k.Vw[ic] += f[i] * d.F; k.Mw[ic] += f[i] * (d.F * (n.z - zb) + d.Mp); k.Vd[ic] += fd[i] * n.desaprumo; k.Md[ic] += fd[i] * n.desaprumo * (n.z - zb); });
        });
      });
    }
    if (Object.keys(semCv).length) erro("Sem paredes de contraventamento bastantes (nas duas direções e com braço para a torção): o vento e o desaprumo não têm por onde descer. Faltam paredes estruturais na direção " + Object.keys(semCv).join(" e ") + ".");

    /* ---- as verificações de cada trecho */
    var parcial = op.argamassa === "parcial" ? 0.8 : 1, terrea = nP === 1 && uso === "residencial" && op.casaTerrea !== false;
    TR.forEach(function (k) {
      var he = k.H, lam = he / k.t, Rz = reducaoEsbeltez(lam), gm = GAMA_M, A = k.t * k.L, pil = k.L <= PILAR * k.t + 1e-9, fp = pil ? 0.9 : 1, st = { itens: [], req: 0 };
      k.lambda = lam; k.R = Rz; k.pilar = pil; k.A = A; k.motivos = [];
      if (lam > LAMBDA_MAX + 1e-9) { if (terrea && lam <= LAMBDA_MAX_ARMADA + 1e-9) { gm = GAMA_M_TERREA; k.nota = "λ entre 24 e 30 em casa térrea: γm = 3,0"; } else k.motivos.push("esbeltez " + br(lam, 1) + " acima de " + LAMBDA_MAX + ": aumente a espessura ou reduza a altura"); }
      if (nP > 2 && k.t < 0.14 - 1e-9) k.motivos.push("espessura de " + br(k.t * 100, 0) + " cm: acima de dois pavimentos a parede estrutural tem no mínimo 14 cm");
      k.gm = gm;
      function req(nome, sig, dados) { var it = { nome: nome, fd: sig / 1000, fk: sig * gm / 1000, dados: dados || {} }; it.fpk = it.fk / 0.7 / parcial; st.itens.push(it); if (it.fpk > st.req) { st.req = it.fpk; k.governa = nome; } }
      k.Nd = gg * k.Gc + gq * k.Qc; var N3 = gg * k.Gc + gq * psi0 * k.Qc;
      req("Compressão", k.Nd / (A * Rz * fp), { Nd: k.Nd });
      var pontas = [k.abas.some(function (f) { return f.s < k.t && f.larg > 0; }), k.abas.some(function (f) { return f.s > k.L - k.t && f.larg > 0; })], tr = { s: -1e9 }, cor = { tau: 0 };
      ven.casos.forEach(function (cs, d) {
        var Mv = Math.abs(k.Mw[d]), Ms = Math.abs(k.Md[d]), M3 = gq * (Mv + Ms), M2 = gq * (PSI0_VENTO * Mv + Ms);
        [0, 1].forEach(function (q) {
          var W = q ? k.sec.W1 : k.sec.W0, Kq = K_FLEXAO * (pontas[q] ? 1 : Rz), a1 = k.Nd / (A * Rz * fp) + M2 / (W * Kq), a2 = N3 / (A * Rz * fp) + M3 / (W * Kq), v1 = a1 >= a2;
          req("Flexocompressão", Math.max(a1, a2), { direcao: cs.rot, ponta: q, Md: v1 ? M2 : M3, Nd: v1 ? k.Nd : N3, principal: v1 ? "uso" : "vento", W: W, K: Kq });
          /* tração na alvenaria não armada: Md sem a 2ª ordem ([B] p. 108, item d). A 2ª ordem (λ > 16) entra na armadura (item f2), abaixo */
          var s = M3 / W - GF_FAV * k.Gt / A; if (s > tr.s) tr = { s: s, M: M3, W: W, d: d, q: q, sm: M3 / W, sn: GF_FAV * k.Gt / A };
        });
        var Vk = Math.abs(k.Vw[d]) + Math.abs(k.Vd[d]); if (gq * Vk / A > cor.tau) cor = { tau: gq * Vk / A, V: gq * Vk, d: d };
      });
      k.fpkReq = st.req; k.verif = st.itens; k.tracao = tr; k.corte = cor;
    });

    /* ---- o bloco de cada pavimento */
    PV.forEach(function (pv, i) {
      var l = TR.filter(function (k) { return k.pav === i; }), rq = maxDe(l, function (k) { return k.fpkReq; }), fixo = num(pv.fbk, 0) > 0 ? classeDe(mat, num(pv.fbk, 0)) : null, c = fixo || escolherBloco(mat, rq, false);
      if (num(pv.fbk, 0) > 0 && !fixo) erro("Pavimento " + (pv.nome || i + 1) + ": bloco de " + pv.fbk + " MPa fora da tabela (" + classes(mat).map(function (x) { return x.fbk; }).join(", ") + ").");
      if (!fixo && hip.minimo && c && c.fbk < hip.minimo[i]) c = classeDe(mat, hip.minimo[i]) || c;
      if (!c) { var cg = escolherBloco(mat, rq, true); c = cg || classes(mat)[classes(mat).length - 1]; }
      var o = { pav: i, id: pv.id, nome: pv.nome || String(i + 1), altura: num(pv.altura, 0), fpkReq: rq, bloco: c, fixado: !!fixo, z: z[i] }; R.pavimentos.push(o);
      l.forEach(function (k) {
        k.bloco = c; k.fk = 0.7 * parcial * c.fpk; k.fd = k.fk / k.gm; k.uso = k.fpkReq / c.fpk; k.graute = null;
        if (k.uso > 1 + 1e-9 || cheios[k.i]) {
          if (k.fpkReq <= c.fpkG + 1e-9) { k.graute = "todos"; k.usoG = k.fpkReq / c.fpkG; aviso("Parede " + nomeW(PS[k.w]) + ", " + o.nome + ": grautear todos os furos do trecho (" + br(k.uso * 100, 0) + "% sem graute, " + br(k.usoG * 100, 0) + "% com graute)."); }
          else k.motivos.push("nem com todos os furos grauteados o bloco de " + c.fbk + " MPa resiste (precisa de prisma " + br(k.fpkReq, 1) + " MPa)");
        }
        /* cisalhamento na junta: [B] 8.3.5 (item 6.2.2.6 e 11.4) */
        var sg = GF_FAV * k.Gt / k.A / 1000, fvk = fvkJunta(c.fa, sg); k.corte = { tau: k.corte.tau / 1000, V: k.corte.V || 0, d: k.corte.d, sigma: sg, fvk: fvk, fvd: fvk / k.gm }; k.corte.uso = k.corte.tau / k.corte.fvd;
        /* tração: a junta aguenta ftd; passou disso, armadura no estádio II simplificado ([B] 10.6.2, item 11.5.3), fs = 0,5 fyd */
        var ft = ftkJunta(c.fa) / k.gm, T = k.tracao, s = T.s / 1000; k.tracao = { sigma: s, sn: T.sn / 1000, ftd: ft, Md: T.M, W: T.W, d: T.d, As: 0 };
        if (s > ft + 1e-9) {
          var a1 = ferroDaTracao(k, T, 1, gg * k.G + gq * psi0 * k.Q), a14 = ferroDaTracao(k, T, 1.4, gg * k.G + gq * psi0 * k.Q), mn = 0.001 * k.A * 1e4;
          k.tracao.Ft = a1.Ft; k.tracao.Ft2 = a1.Ft2; k.tracao.xt = a1.xt; k.tracao.AsCalc = a1.As; k.tracao.AsMin = mn; k.tracao.As14 = a14.As;
          k.tracao.As = Math.max(a1.As, Math.min(mn, a14.As));   /* o mínimo de 0,10% da alma é dispensado quando o ferro posto resiste a 1,4 vez o momento (12.2) */
          if (k.pilar) { k.tracao.AsMin = 0.0015 * k.A * 1e4; k.tracao.As = Math.max(a1.As, k.tracao.AsMin); k.tracao.estribo = "φ5 c/20"; aviso("Parede " + nomeW(PS[k.w]) + ", " + o.nome + ", trecho de " + br(k.L, 2) + " m: é pilar armado. Ferro de 0,30% da seção (metade em cada ponta) e estribo de 5 mm em toda fiada (NBR 16868-1, 12.2 e 12.6)."); }
          var wk = PS[k.w], md = num(wk.modulo, 0.20); k.furo = furoDaParede(wk);
          k.tracao.barras = ferroDaPonta(k.tracao.As, k.furo, { L: k.L, D: k.sec.c0 + k.sec.c1, fora: Math.max(0, T.q ? k.sec.c1 - (k.L - k.sec.g) : k.sec.c0 - k.sec.g), xt: a1.xt, mod: md }, num(op.bitola, 0));
          /* com ferro, a tensão de cisalhamento é V/(b·d): até o meio do ferro da ponta (11.4.1) */
          k.corte.dUtil = Math.max(0.5 * k.L, k.L - (k.tracao.barras ? k.tracao.barras.y : md / 2)); k.corte.tau = k.corte.V / (k.t * k.corte.dUtil) / 1000; k.corte.uso = k.corte.tau / k.corte.fvd;
          if (!k.tracao.barras) k.motivos.push("a tração do vento pede " + br(k.tracao.As, 1) + " cm² em cada ponta, mais do que cabe nos furos da ponta (duas barras por furo, por causa da emenda): ligue outra parede a esta ponta, aumente a espessura ou distribua o vento em mais paredes");
        }
        if (k.corte.uso > 1 + 1e-9) k.motivos.push("cisalhamento do vento acima do que a junta resiste (" + br(k.corte.tau, 2) + " > " + br(k.corte.fvd, 2) + " MPa)");
        k.ok = !k.motivos.length; k.motivos.forEach(function (m) { erro("Parede " + nomeW(PS[k.w]) + ", " + o.nome + ", trecho de " + br(k.s0, 2) + " a " + br(k.s1, 2) + " m: " + m + "."); });
      });
      o.usoMax = maxDe(l, function (k) { return k.graute ? k.usoG : k.uso; });
    });

    /* ---- vergas */
    PS.forEach(function (w, iw) {
      var pvn = PV[w.pav].nome || "pavimento " + (w.pav + 1);
      function presoNa(s) { var o = null; enc.forEach(function (e) { if (e.i === iw && Math.abs(e.si - s) < 0.02) o = { linha: e.linha, t: PS[e.j].t }; else if (e.j === iw && Math.abs(e.sj - s) < 0.02) o = { linha: e.linha, t: PS[e.i].t }; }); return !o ? 0 : (o.linha ? 1 : o.t / 2); }
      w.vs.forEach(function (v, iv) {
        var a = v.x1 - v.x0, acima = w.H - v.y1, c = R.pavimentos[w.pav].bloco, ant = w.vs[iv - 1], seg = w.vs[iv + 1], quem = "Parede " + nomeW(w) + ", " + pvn + ", vão de " + br(a, 2) + " m";
        /* as cargas dentro do vão, cada uma no seu lugar (s ao longo da parede) */
        var dist = [], conc = [], gT = 0, qT = 0, cheiaEmCima = false, pesada = false;
        function temArco(r) { return r.cheio0 <= v.x0 - 0.30 + 1e-6 && r.cheio1 >= v.x1 + 0.30 - 1e-6 && r.H >= a / 2; }   /* parede inteira em cima, com 30 cm de apoio de cada lado e altura para o arco */
        function faixa(s0, s1, g, q, local) { s0 = Math.max(v.x0, s0); s1 = Math.min(v.x1, s1); if (s1 - s0 < 1e-6) return; dist.push({ a: s0, b: s1, g: g, q: q, local: !!local }); gT += g * (s1 - s0); qT += q * (s1 - s0); }
        faixa(v.x0, v.x1, w.gm * Math.max(0, acima) + grauteCinta(w.t), 0);
        ((linha[iw] || {}).l || []).forEach(function (r) { if (r.s1 > r.s0 + 1e-9) { faixa(r.s0, r.s1, r.g / (r.s1 - r.s0), r.q / (r.s1 - r.s0)); return; } if (r.s > v.x0 && r.s < v.x1) { conc.push(r); gT += r.g; qT += r.q; if (r.ponto) pesada = true; } });
        sobre[iw].forEach(function (r) { faixa(r.s0, r.s1, r.w, 0); });
        recebe[iw].forEach(function (r) {
          if (Math.min(r.s1, v.x1) - Math.max(r.s0, v.x0) < 1e-6) return;
          if (temArco(r)) { cheiaEmCima = true; for (var i = 0; i < 10; i++) { var u = (i + 0.5) / 10; faixa(v.x0 + a * i / 10, v.x0 + a * (i + 1) / 10, r.gm * a * Math.min(u, 1 - u), 0); } }   /* o arco leva o resto para os lados: fica o triângulo de 45° */
          else { pesada = true; faixa(r.s0, r.s1, r.G / (r.s1 - r.s0), r.Q / (r.s1 - r.s0), true); }
        });
        if (acima < 0.19 - 0.006) {
          if (pesada) erro(quem + ": sobre ele há carga concentrada ou ponta de parede, e só " + br(Math.max(0, acima) * 100, 0) + " cm até a laje. Não cabe canaleta: é preciso uma viga de concreto, calculada à parte.");
          else aviso(quem + ": " + (acima < 0.01 ? "vai até a laje, sem verga" : "só há " + br(acima * 100, 0) + " cm até a laje, e a canaleta tem 19") + ". Quem vence esse vão é a laje, com " + br((gT + qT) / a, 1) + " kN/m em cima: este cálculo não verifica isso, calcular à parte.");
          return;
        }
        /* o apoio que existe de cada lado: até o vão vizinho, ou até a ponta da parede (entrando meia espessura na transversal amarrada) */
        var precisa = a > 1.0 + 0.005 ? 0.30 : 0.15, esq = ant ? v.x0 - ant.x1 : v.x0 + presoNa(0), dir = seg ? seg.x0 - v.x1 : w.E.L - v.x1 + presoNa(w.E.L), menor = Math.min(esq, dir);
        if (menor < 0.15 - 0.005) erro(quem + ": a verga tem só " + br(Math.max(0, menor) * 100, 0) + " cm de apoio de um lado; o mínimo é 15 cm. Afaste o vão da ponta ou do outro vão.");
        else if (menor < precisa - 0.005) aviso(quem + ": apoio de " + br(menor * 100, 0) + " cm de um lado, e para vão acima de 1,00 m a prática é 30 cm. Grautear o furo do apoio e conferir a compressão ali.");
        if (seg && seg.x0 - v.x1 < 2 * precisa - 0.005 && seg.x0 - v.x1 >= 0.15 - 0.005) aviso(quem + ": o pedaço de " + br((seg.x0 - v.x1) * 100, 0) + " cm até o vão seguinte apoia as duas vergas. Fazer uma verga só, corrida sobre os dois vãos, e grautear esse pedaço inteiro.");
        var melhor = null, guarda = null, apV = Math.min(precisa, menor), n = Math.max(1, Math.min(4, Math.floor((acima + 0.01) / 0.20)));
        for (var nf = 1; nf <= n && !(melhor && melhor.ok && melhor.flecha.ok); nf++) {
          if (melhor && melhor.ok) guarda = melhor;
          var h = 0.20 * nf - 0.01, dd = h - (nf === 1 ? 0.045 : 0.06), L = a + Math.min(h, 0.30), fd = 0.7 * parcial * c.fpkG / GAMA_M, vp = L / h < 3, vg, z1, kL = L / a;
          /* a carga por metro vai no vão de CÁLCULO inteiro, não só no vão livre (dava 4 a 7% a menos que wL²/8); a concentrada de verdade não muda de valor */
          var es = esforcos(L, dist.map(function (r) { return { a: (r.a - v.x0) * kL, b: (r.b - v.x0) * kL, w: (gg * r.g + gq * r.q) / (r.local ? kL : 1) }; }), conc.map(function (r) { return { x: (r.s - v.x0) * kL, P: (gg * r.g + gq * r.q) * (r.ponto ? 1 : kL) }; })), Md = es.M, Vd = es.V;
          /* viga-parede ([B] 10.4.6, item 11.3.6): braço de 2/3 da altura, e a norma manda conferir a compressão em cima. ⚠ 26/12/2026: isso faltava; laje pesada sobre vão curto passava com a alvenaria esmagada.
           * A norma não dá a conta: usa-se o limite da viga comum (linha neutra em 0,45d) */
          if (vp) { var esm = viga(w.t, dd, fd, Md, FYD, h).ok; z1 = Math.min(2 / 3 * h, 0.7 * L); vg = { ok: esm, motivo: esm ? null : "a compressão no alto da verga passa do limite: use bloco mais forte ou verga mais alta", As: Md / (FYD * 1000 * z1) * 1e4, AsMin: 0.0010 * w.t * dd * 1e4, x: null, z: z1 }; } else vg = viga(w.t, dd, fd, Md, FYD, h);
          if (vg.As == null) { melhor = { ok: false, motivo: vg.motivo, fiadas: nf, h: h, L: L, Md: Md, Vd: Vd, flecha: { w: 0, lim: 0, ok: false } }; continue; }
          var As = Math.max(vg.As, vg.AsMin), serve = function (fi) { return ancoragemVerga(apV, dd, fi).ok; }, bar = barrasPara(As, 0, 2, grupoMat, serve), semAnc = !bar && !!barrasPara(As, 0, 2, grupoMat), ct = cortanteViga(w.t, dd, Vd, bar ? bar.area : As, c.fpkG), aswMin = nf > 1 ? estriboMinimo(w.t, c.fgk) : 0, est = ct.asw > 0 || nf > 1 ? estriboPara(Math.max(ct.asw, aswMin), dd) : null;
          melhor = { ok: vg.ok && !!bar && ct.ok && (nf > 1 ? !!est : !ct.asw), motivo: vg.motivo || (semAnc ? "o ferro não ancora no apoio de " + br(apV * 100, 0) + " cm" : !bar ? "armadura não cabe em duas barras" : (!ct.ok ? "o cortante passa do limite da alvenaria" : (ct.asw && nf === 1 ? "precisa de estribo" : (nf > 1 && !est ? "o estribo não cabe" : null)))), fiadas: nf, h: h, d: dd, L: L, Md: Md, Vd: Vd, x: vg.x, z: vg.z, AsCalc: vg.As, AsMin: vg.AsMin, As: As, barras: bar, corte: ct, estribo: est, aswMin: aswMin, vigaParede: vp, ancoragem: bar ? ancoragemVerga(apV, dd, bar.fi) : null,
            /* quatro fiadas ou mais: uma barra de 10 a cada 20 cm até 2/3 da altura (12.9.2) */
            pele: nf >= 4 ? { n: Math.floor((2 / 3 * h - 0.05) / 0.20 + 1e-6), fi: 10 } : null };
          var esS = esforcos(L, dist.map(function (r) { return { a: (r.a - v.x0) * kL, b: (r.b - v.x0) * kL, w: (r.g + PSI1[uso] * r.q) / (r.local ? kL : 1) }; }), conc.map(function (r) { return { x: (r.s - v.x0) * kL, P: (r.g + PSI1[uso] * r.q) * (r.ponto ? 1 : kL) }; }));
          melhor.Mserv = esS.M; melhor.flecha = flechaVerga(L, w.t, dd, bar ? bar.area : As, c, grupoMat, esS.M);
          if (!melhor.ok && nf === n && vg.ok && bar && ct.ok && est) { melhor.ok = true; melhor.motivo = null; }   /* esgotou a altura: fica com estribo */
        }
        if (!melhor.ok && guarda) melhor = guarda;
        if (melhor.ok && !melhor.flecha.ok) aviso(quem + ": a verga resiste, mas pode descer " + br(melhor.flecha.w * 1000, 1) + " mm com o tempo, e a norma aceita " + br(melhor.flecha.lim * 1000, 1) + " mm onde há alvenaria em cima (NBR 16868-1, 10.3.1). Se couber, suba a verga ou use viga de concreto; senão, conferir a esquadria e o revestimento.");
        /* o que já desce em cima do apoio da viga (kN de cálculo): a parede, a laje e o andar de cima naquele pedaço, mais a metade do que o arco tira do vão.
           Para onde o arco joga essa sobra não há regra: conta toda dentro do apoio, a favor da segurança */
        function noApoio(s0, s1) {
          var N = gg * (w.gm * Math.max(0, acima) + grauteCinta(w.t)) * (s1 - s0); function em(r) { return Math.max(0, Math.min(r.s1, s1) - Math.max(r.s0, s0)); }
          ((linha[iw] || {}).l || []).forEach(function (r) { var d = gg * r.g + gq * r.q; if (r.s1 > r.s0 + 1e-9) N += d * em(r) / (r.s1 - r.s0); else if (r.s >= s0 - 1e-6 && r.s <= s1 + 1e-6 && !(r.s > v.x0 && r.s < v.x1)) N += d; });
          sobre[iw].forEach(function (r) { N += gg * r.w * em(r); });
          recebe[iw].forEach(function (r) {
            var d = (gg * r.G + gq * r.Q) / (r.s1 - r.s0); N += d * em(r);
            if (Math.min(r.s1, v.x1) - Math.max(r.s0, v.x0) > 1e-6 && temArco(r)) N += Math.max(0, d * (Math.min(r.s1, v.x1) - Math.max(r.s0, v.x0)) - gg * r.gm * a * a / 4) / 2;
          });
          return N;
        }
        /* a viga de concreto: a escolhida no desenho é conferida com as medidas dela; na canaleta que não passa, fica a proposta para o botão Corrigir */
        melhor.canaleta = { ok: melhor.ok, motivo: melhor.motivo, Md: melhor.Md };
        if (!melhor.ok) { var hC = 0.20 * n - 0.01, dC = hC - (n === 1 ? 0.045 : 0.06); melhor.canaleta.MdLimite = VC() ? VC().limiteCanaleta(w.t, dC, 0.7 * parcial * c.fpkG / GAMA_M) : null; }
        if (VC() && (v.concreto || !melhor.ok)) {
          var livre = Math.min(ant ? (v.x0 - ant.x1) / 2 : v.x0 - presoNa(0), seg ? (seg.x0 - v.x1) / 2 : w.E.L - v.x1 - presoNa(w.E.L)), base = { a: a, t: w.t, gm: w.gm, gg: gg, gq: gq, uso: uso, fck: num(op.fckViga, 25), caa: num(op.caaViga, 2), sobAlvenaria: recebe[iw].some(function (r) { return Math.min(r.s1, v.x1) - Math.max(r.s0, v.x0) > 0.01; }), fd: 0.7 * parcial * c.fpk / GAMA_M, fdG: 0.7 * parcial * c.fpkG / GAMA_M, revest: num(w.revest, 0), esforcos: esforcos, sobreApoio: function (ap) { return Math.max(noApoio(v.x0 - ap, v.x0), noApoio(v.x1, v.x1 + ap)); }, nome: "VC",
            dist: dist.map(function (r) { return { a: r.a - v.x0, b: r.b - v.x0, g: r.g, q: r.q, local: r.local }; }), conc: conc.map(function (r) { return { x: r.s - v.x0, g: r.g, q: r.q, ponto: r.ponto }; }) };
          if (!v.concreto) melhor.proposta = resumoViga(VC().propor(base, alturasDaViga(v.y1, w.H), apoiosDaViga(livre, num(w.modulo, 0.20))));
          else {
            var vc = v.concreto.h > acima + 0.006 ? { ok: false, motivo: "a viga de concreto não cabe mais entre o vão e a laje" } : (v.concreto.ap > livre + 0.012 ? { ok: false, motivo: "o apoio da viga de concreto não cabe mais na parede" } : VC().propor(base, [v.concreto.h], [v.concreto.ap])), can = melhor.canaleta;
            melhor = { tipo: "concreto", ok: vc.ok, motivo: vc.motivo, fiadas: Math.max(1, Math.round(v.concreto.h / 0.20)), h: v.concreto.h, d: vc.d, L: vc.Lef || a, Md: vc.Md || 0, Vd: vc.Vd || 0, barras: vc.barras || null, estribo: vc.estribo || null, viga: vc.ok ? vc : null, canaleta: can, apoioViga: v.concreto.ap };
            if (!vc.ok) melhor.proposta = resumoViga(VC().propor(base, alturasDaViga(v.y1, w.H), apoiosDaViga(livre, num(w.modulo, 0.20)))); else if (vc.contato.graute) aviso(quem + ": o apoio da viga de concreto pede os furos de baixo grauteados até o chão, " + br(v.concreto.ap * 100, 0) + " cm de cada lado.");
            if (vc.ok && can.ok) aviso(quem + ": a canaleta também passa aqui. A viga de concreto pode voltar a ser canaleta.");
          }
        }
        melhor.vaoId = v.id == null ? null : v.id; melhor.parede = w.id; melhor.nome = nomeW(w); melhor.pav = w.pav; melhor.vao = a; melhor.x0 = v.x0; melhor.x1 = v.x1; melhor.y1 = v.y1; melhor.janela = v.y0 > 0.05; melhor.g = gT / a; melhor.q = qT / a; melhor.apoio = melhor.tipo === "concreto" ? melhor.apoioViga : precisa; melhor.apoioDisponivel = menor; melhor.arco = cheiaEmCima; melhor.cargaLocal = pesada;
        R.vergas.push(melhor); if (!melhor.ok) erro("Verga do vão de " + br(a, 2) + " m da parede " + melhor.nome + " (" + pvn + "): " + (melhor.motivo || "não passa") + (melhor.tipo === "concreto" ? ". Refaça a viga, reduza o vão ou afaste o vão da ponta." : ". Suba a verga, reduza o vão ou use viga de concreto.") + (melhor.cargaLocal ? " Se a parede de cima foi desenhada em pedaços que se encontram sobre este vão, desenhe como uma parede só: a carga dela passa a ir para os lados." : ""));
      });
    });

    /* ---- limites construtivos */
    var maior = maxDe(DI, function (d) { return d.largura; });
    if (maior > 24) aviso("Edificação com " + br(maior, 1) + " m em planta: prever junta de dilatação (no máximo a cada 24 m).");
    if (mat === "concreto" && PS.some(function (w) { return Math.abs(w.t - 0.14) > 0.006; })) aviso("A relação entre bloco e prisma usada aqui foi levantada para bloco de concreto de 14 cm. Nas outras larguras, confirmar o prisma com o fabricante ou por ensaio.");
    if (mat !== "concreto") aviso("O prisma do bloco cerâmico é o valor de referência da Tabela F.1 da NBR 16868-1, para bloco de 14 x 29 cm" + (mat === "ceramico" ? " de parede vazada" : " de parede maciça") + ". Há fabricante que declara menos: confirmar com o fabricante ou por ensaio antes de comprar.");
    PS.forEach(function (w) { var lb = JUNTA[grupoMat][(w.externa ? 0 : 2) + (w.t >= 0.14 - 1e-9 ? 0 : 1)], lm = lb * (w.vs.length ? 0.85 : 1), ls = grupoMat === "concreto" ? lb * (w.vs.length ? 0.70 : 0.80) : lm; if (w.E.L > ls + 1e-6) aviso("Parede " + nomeW(w) + andar(w) + ": " + br(w.E.L, 2) + " m sem junta de controle; o limite aqui é " + br(lm, 1) + " m" + (w.externa ? " (externa)" : " (interna)") + (ls < lm - 1e-6 ? ", ou " + br(ls, 1) + " m se o bloco não for curado a vapor" : "") + ". Prever junta ou armadura horizontal nas juntas."); });
    if (nP > 1) aviso("Edifício de " + nP + " pavimentos: o dano acidental e o colapso progressivo (NBR 16868-1, Anexo A) não são verificados aqui. Conferir à parte.");

    /* ---- a carga na base (para a fundação) */
    naBase.forEach(function (k) { var M = 0; k.Mw.forEach(function (m, i) { M = Math.max(M, Math.abs(m) + Math.abs(k.Md[i])); }); R.base.push({ parede: PS[k.w].id, nome: nomeW(PS[k.w]), trecho: k.i, L: k.L, G: k.G / k.L, Q: k.Q / k.L, total: (k.G + k.Q) / k.L, M: M }); });

    R.trechos = TR.map(function (k) {
      var w = PS[k.w], a = pontoEm(w, w.E, k.s0), b = pontoEm(w, w.E, k.s1);
      return { i: k.i, parede: w.id, nome: nomeW(w), pav: k.pav, s0: r3(k.s0), s1: r3(k.s1), L: k.L, t: k.t, H: k.H, a: a, b: b, grupo: k.grupo, G: k.G, Q: k.Q, Giso: k.Giso, Qiso: k.Qiso, Gc: k.Gc, Qc: k.Qc, Gt: k.Gt, Ga: k.Ga, cv: w.contraventa !== false, g: k.G / k.L, q: k.Q / k.L, Nd: k.Nd, lambda: k.lambda, R: k.R, pilar: k.pilar, gm: k.gm, nota: k.nota || null,
        abas: k.abas, sec: k.sec, verif: k.verif, governa: k.governa, fpkReq: k.fpkReq, bloco: k.bloco, fk: k.fk, fd: k.fd, uso: k.uso, usoG: k.usoG || null, graute: k.graute, corte: k.corte, tracao: k.tracao, Vw: k.Vw, Mw: k.Mw, Vdes: k.Vd, Mdes: k.Md, ok: k.ok, motivos: k.motivos, pesoM2: w.gm };
    });
    R.laje = { area: LJ.area, g: LJ.total.g, q: LJ.total.q, continua: op.lajeContinua !== false }; R.vedacao = soma(veda, function (v) { return v; }); R.agua = soma(agua, function (v) { return v; }); R.sacada = LJ.sacada; R.material = mat; R.parcial = parcial < 1; R.distribuicao = op.distribuicao === "isoladas" ? "isoladas" : "grupos"; R.psi0 = psi0; R.gama = gama; R.uso = uso;
    R.pesoGraute = { furoACada: FURO_A_CADA, parede: grauteParede(PS[0].t), cinta: grauteCinta(PS[0].t) };
    R.naoVerificado = ["fundação (o relatório dá a carga por metro na base)", "as lajes, e o vão de parede que vai até a laje", "compressão localizada no apoio da verga de canaleta", "colapso progressivo", vAtivo ? "fissuração em serviço" : "deslocamento e fissuração em serviço", "flexão da parede fora do plano: vento direto na parede e momento da laje que apoia de um lado só ou em balanço", "a platibanda como peça em balanço", "escada e cobertura leve (arrancamento do vento): entram só como carga, se informadas" + (arr(E.aguaFora).length ? "; o peso da água de " + E.aguaFora.join(", ") + ", que não tem como ser lido na ficha" : Object.keys(foraA).length ? "; a parte da caixa d'água que cai fora da laje e das paredes (ver os avisos)" : soma(agua, function (v) { return v; }) > 0 ? "" : "; caixa d'água: não há nenhuma sobre as lajes do desenho, e o peso dela não entrou"), "incêndio"];
    if (!vAtivo) R.naoVerificado.unshift("o vento");
    /* ESTABILIDADE GLOBAL (9.1.3): a conta mora no js/alvmapa.js, junto do deslocamento de que ela sai */
    var MPA = dep("AlvMapa", "./alvmapa.js"), EG = R.estabilidade = MPA && MPA.estabilidade ? MPA.estabilidade(R) : { ok: false };
    if (!EG.ok) { R.naoVerificado.push("estabilidade global (γz)" + (vAtivo && EG.motivo ? ": " + EG.motivo.charAt(0).toLowerCase() + EG.motivo.slice(1).replace(/\.$/, "") : "")); if (vAtivo && EG.motivo) aviso("Estabilidade global não conferida: " + EG.motivo); }
    else if (!EG.passa) erro("O prédio inclina demais com o vento: a carga vertical fora do lugar soma " + (isFinite(EG.gz) ? br(EG.segunda * 100, 1) : "mais de 100") + "% ao efeito do vento, e a norma aceita 10% (γz " + (isFinite(EG.gz) ? br(EG.gz, 3) + ", limite 1,10" : "fora da escala") + "; NBR 16868-1, 9.1.3). Ponha mais parede estrutural na direção do vento, paredes mais compridas ou bloco mais forte.");
    R.ok = !R.erros.length;
    return R;
  }
  /* o ferro da ponta tracionada: diagrama linear de tensões com a força permanente favorável, no estádio II (fs = 0,5 fyd); com λ > 16 soma a 2ª ordem fora do plano,
   * trazida para o plano pelo coeficiente j ([B] p. 107 e 108, itens b, c e f2) */
  /* ⚠ 26/12/2026: a altura do diagrama é a da SEÇÃO (c0 + c1), porque s e sc são das faces de fora; com aba numa ponta só, usar L encurtava a zona tracionada e tirava até 5% do ferro. */
  function ferroDaTracao(k, T, mult, Nd) {
    var sn = GF_FAV * k.Gt / k.A, s = (T.M * mult / T.W - sn) / 1000, sc = (sn + T.M * mult / (T.q ? k.sec.W0 : k.sec.W1)) / 1000, xt = (k.sec.c0 + k.sec.c1) * s / (s + sc), Ft = 0.5 * s * 1000 * xt * k.t;
    Ft += soma(k.abas.filter(function (f) { return T.q ? f.s > k.L - xt : f.s < xt; }), function (f) { return f.larg * f.esp * s * 1000 * Math.max(0, 1 - (T.q ? k.L - f.s : f.s) / xt); });
    var F2 = 0; if (k.lambda > 16) { var M2 = Nd * k.H * k.H / (3600 * k.t); F2 = M2 * coefJ(Nd / (k.A * k.fk * 1000)) / Math.max(0.1, 0.8 * k.L) * (k.L / k.t); Ft += F2; }
    return { As: Ft / (0.5 * FYD * 1000) * 1e4, Ft: Ft, Ft2: F2, xt: xt };
  }
  /* o que o botão Corrigir precisa (o cálculo inteiro sai quando a viga entra no desenho) */
  function resumoViga(r) { return r.ok ? { ok: true, h: r.h, ap: r.ap, w: r3(r.a), arm: r.arm, barras: r.barras, estribo: r.estribo, fck: r.fck, Md: r.Md, aproveitamento: r.aproveitamento } : { ok: false, motivo: r.motivo }; }
  function nomeW(w) { return String(w.nome || w.id); }

  /* ================================================================ DO MODELO PARA O CÁLCULO
   * doModelo(estado, vaos, o) → { entrada, avisos, paredes: { id → {pav, nome, familia} } }
   *   estado = o do editor (caixas); vaos = BimEdit.vaosDasParedes; o = { ids (quais paredes são estruturais; padrão: as marcadas em Graute e armadura), familiaDe(c), larguraDe(familia),
   *   material, uso, niveis: [{ nome, cota }], cargas: { revPiso, q, qCob, telhado, revParede, vedacao (kN/m³) }, revestDe(c) → kN/m² das camadas da parede, usado quando revParede está vazio (nunca menos que o padrão), lajeTipo: "macica" | "unidirecional", espLaje, lajeAuto (padrão sim), vento, platibanda, opcoes, fbk: { indice → MPa } }
   * A parede NÃO marcada que está em cima de uma laje é vedação: não trabalha, mas PESA, e vai em `lineares` para as paredes que apoiam aquela laje. A que nasce no chão só pesa na fundação (`vedacaoTerreo`).
   * As paredes são separadas em pavimentos pela cota da base; a laje que apoia é a que tem o fundo no topo da parede (até 35 cm, por causa de cinta e revestimento). */
  function doModelo(st, vaos, o) {
    o = o || {}; var out = { entrada: null, avisos: [], paredes: {} }, cg = o.cargas || {}, ids = o.ids || null, uso = o.uso || "residencial";
    var L = arr(st && st.caixas).filter(function (c) { return c && c.tipo === "parede" && num(c.comprimento, 0) > 0.05 && (ids ? ids.indexOf(String(c.id)) >= 0 : !!(c.graute && c.graute.ativo)); });
    if (!L.length) { out.avisos.push("Nenhuma parede marcada como alvenaria estrutural."); return out; }
    if (L.some(function (c) { return !!c.arco; })) { out.avisos.push("Parede curva não entra no cálculo: ela foi deixada de fora."); L = L.filter(function (c) { return !c.arco; }); }
    var PV = [], nLaje = 0;
    L.map(function (c) { return { c: c, y0: num(c.cy, 0) - num(c.altura, 0) / 2, H: num(c.altura, 0) }; }).sort(function (a, b) { return a.y0 - b.y0; }).forEach(function (w) {
      var p = PV.length ? PV[PV.length - 1] : null; if (!p || w.y0 - p.y0 > 0.8) { p = { y0: w.y0, H: 0, l: [] }; PV.push(p); }
      p.l.push(w); p.H = Math.max(p.H, w.H);
    });
    var LJ = arr(st.caixas).filter(function (c) { return c && c.tipo === "laje"; }), pavs = [], pars = [], lajes = [];
    /* a parede que sobe no mesmo lugar tem o MESMO nome em todos os andares (P1 no térreo, P1 no 5º): é assim que a obra lê, e é o que deixa o pavimento tipo sair numa folha só.
       Mesmo lugar = as duas pontas a menos de 15 cm; mais curta ou deslocada ganha número novo. */
    var nPar = 0, naPlanta = {}; function nomeDaPrumada(f, i) {
      function d(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }
      for (var k = pars.length - 1; k >= 0; k--) { var w = pars[k]; if (w.pav >= i || naPlanta[i + "|" + w.nome]) continue; if ((d(w.a, f.a) < 0.15 && d(w.b, f.b) < 0.15) || (d(w.a, f.b) < 0.15 && d(w.b, f.a) < 0.15)) { naPlanta[i + "|" + w.nome] = 1; return w.nome; } }
      var n = "P" + (++nPar); naPlanta[i + "|" + n] = 1; return n;
    }
    /* ⚠ A ALTURA DO PAVIMENTO É ONDE A LAJE APOIA (27/12/2026, projeto do Rogério): uma parede de 3,30 m (platibanda) no meio das de 2,80 m
       fazia o topo do pavimento valer 3,30; a laje modelada a 2,80 não era achada e o cálculo usava, no lugar dela, o retângulo suposto.
       Vale a altura das paredes que têm laje em cima (a de maior comprimento somado); sem laje nenhuma, a da mais alta, como antes. */
    PV.forEach(function (p) {
      var alt = []; p.lj = LJ.filter(function (c) { var ap = false; p.l.forEach(function (w) { if (!lajeNoTopo(c, w.y0 + w.H)) return; ap = true; w.temLaje = true; }); return ap; });
      p.l.forEach(function (w) { if (!w.temLaje) return; var a = alt.filter(function (k) { return Math.abs(k.H - w.H) <= 0.05; })[0]; if (!a) alt.push(a = { H: w.H, L: 0 }); a.H = Math.max(a.H, w.H); a.L += num(w.c.comprimento, 0); });
      alt.sort(function (a, b) { return b.L - a.L || b.H - a.H; }); if (alt.length) p.H = alt[0].H;
    });
    PV.forEach(function (p, i) {
      var topo = p.y0 + p.H, cob = i === PV.length - 1, prox = PV[i + 1], esp = prox ? prox.y0 - topo : 0, nv = arr(o.niveis).filter(function (n) { return Math.abs(num(n.cota, 1e9) - p.y0) < 0.4; })[0];
      var minhas = p.lj, eLaje = maxDe(minhas, function (c) { return num(c.altura, 0); }) || num(o.espLaje, 0.10);
      if (!(esp > 0.02)) esp = eLaje;
      pavs.push({ id: "pav" + i, nome: (nv && nv.nome) || (i ? i + "º pavimento" : "Térreo"), altura: r3(p.H), espLaje: r3(esp), fbk: o.fbk ? o.fbk[i] : null, y0: p.y0, cobertura: cob });
      var qd = cob ? num(cg.qCob, CARGAS.cobertura) : num(cg.q, CARGAS[uso] || 1.5), extra = cob ? num(cg.telhado, CARGAS.telhado) : num(cg.revPiso, CARGAS.revPiso);
      function laje(ct, e, id, furos) { var xs = ct.map(function (q) { return q.x; }), zs = ct.map(function (q) { return q.z; }), dx = Math.max.apply(null, xs) - Math.min.apply(null, xs), dz = Math.max.apply(null, zs) - Math.min.apply(null, zs); lajes.push({ id: id, nome: /^laje suposta/.test(String(id)) ? String(id) : "L" + (++nLaje), pav: i, contorno: ct, furos: furos || [], esp: e, g: r3((num(cg.gLaje, 0) || e * CARGAS.concretoArmado) + extra), extra: r3(extra), q: qd, tipo: o.lajeTipo === "unidirecional" ? "unidirecional" : "macica", dir: dx <= dz ? { x: 1, z: 0 } : { x: 0, z: 1 } }); }
      minhas.forEach(function (c) {
        var ct = contornoDaLaje(c); laje(ct, num(c.altura, 0.1), c.id, furosDaLaje(c));
      });
      if (!minhas.length && o.lajeAuto !== false) {
        var pt = []; p.l.forEach(function (w) { var f = eixoCaixa(w.c); pt.push(f.a, f.b); });
        var X = pt.map(function (q) { return q.x; }), Z = pt.map(function (q) { return q.z; }), x0 = Math.min.apply(null, X), x1 = Math.max.apply(null, X), z0 = Math.min.apply(null, Z), z1 = Math.max.apply(null, Z);
        if (x1 - x0 > 0.5 && z1 - z0 > 0.5) { laje([{ x: x0, z: z0 }, { x: x1, z: z0 }, { x: x1, z: z1 }, { x: x0, z: z1 }], num(o.espLaje, 0.10), "laje suposta " + (i + 1)); out.avisos.push(pavs[i].nome + ": não há laje modelada sobre estas paredes. Usei o retângulo que envolve as paredes (" + br((x1 - x0) * (z1 - z0), 1) + " m²), laje de " + br(num(o.espLaje, 0.10) * 100, 0) + " cm. Modele a laje para o cálculo ficar exato. Se ali não houver laje (só telhado), o topo da parede fica solto e este resultado não vale."); }
      }
      p.l.forEach(function (w) {
        var c = w.c, f = eixoCaixa(c), fam = o.familiaDe ? o.familiaDe(c) : null, t = (fam && o.larguraDe ? o.larguraDe(fam) : 0) || num(c.espessura, 0.14), V = arr(vaos && vaos[c.id] && vaos[c.id].aceitos), nome = nomeDaPrumada(f, i), escV = VC() && c.graute && c.graute.vergas ? VC().lerEscolhas(c.graute.vergas) : {};
        out.paredes[c.id] = { pav: i, nome: nome, familia: fam, t: t };
        if (!w.temLaje && w.H - p.H > 0.25 && minhas.length) out.avisos.push("Parede " + nome + " (" + pavs[i].nome + ") passa " + br(w.H - p.H, 2) + " m da altura da laje: a laje apoia no meio dela, e o trecho de cima entra só como peso. Para o vento nele, informe a medida em Platibanda. Conferir a cinta na altura da laje.");
        else if (!w.temLaje && Math.abs(w.H - p.H) > 0.25) out.avisos.push("Parede " + nome + " (" + pavs[i].nome + ") tem " + br(w.H, 2) + " m e o pavimento, " + br(p.H, 2) + " m: ela não chega à laje. Conferir se é estrutural.");
        pars.push({ id: String(c.id), nome: nome, pav: i, a: f.a, b: f.b, t: t, altura: r3(w.H), modulo: fam && o.moduloDe ? o.moduloDe(fam) : null, familia: fam, revest: num(cg.revParede, Math.max(CARGAS.revParede, num(o.revestDe && o.revestDe(c), 0))), externa: false, soltoA: !!(c.vinculoSolto && c.vinculoSolto.a), soltoB: !!(c.vinculoSolto && c.vinculoSolto.b),
          vaos: V.map(function (v) { return { id: v.id, x0: r3(num(v.x0, 0) + f.L / 2), x1: r3(num(v.x1, 0) + f.L / 2), y0: r3(num(v.y0, 0)), y1: r3(num(v.y1, w.H)), concreto: v.id != null && escV[v.id] ? escV[v.id] : null }; }) });
      });
    });
    var est = {}; L.forEach(function (c) { est[c.id] = 1; }); var aguaFora = [], dem = L.filter(function (c) { return c.faseDemolida && String(c.faseDemolida) !== "Nenhum"; }).length, lineares = [], nv = 0, vedTerreo = [];
    arr(st.caixas).forEach(function (c) {
      if (!c || c.tipo !== "parede" || est[c.id] || !(num(c.comprimento, 0) > 0.05) || !(num(c.altura, 0) > 0.05)) return;
      var yb = num(c.cy, 0) - num(c.altura, 0) / 2, i = -1; PV.forEach(function (p, k) { if (p.y0 + p.H <= yb + 0.35) i = k; }); if (i < 0 && Math.abs(yb - PV[0].y0) > 0.5) return;
      var f = eixoCaixa(c), area = f.L * num(c.altura, 0); arr(vaos && vaos[c.id] && vaos[c.id].aceitos).forEach(function (v) { area -= Math.max(0, num(v.x1, 0) - num(v.x0, 0)) * Math.max(0, num(v.y1, 0) - num(v.y0, 0)); });
      /* a que nasce no chão não carrega parede nenhuma, mas pesa na fundação (js/alvfundacao.js) */
      if (i < 0) { vedTerreo.push({ id: String(c.id), a: f.a, b: f.b, g: r3(num(cg.vedacao, CARGAS.vedacao) * num(c.espessura, 0.14) * Math.max(0, area) / f.L) }); return; }
      lineares.push({ id: String(c.id), pav: i, a: f.a, b: f.b, g: r3(num(cg.vedacao, CARGAS.vedacao) * num(c.espessura, 0.14) * Math.max(0, area) / f.L), nome: "Parede de vedação " + (++nv) + " sobre a laje do " + pavs[i].nome });
    });
    /* CAIXA D'ÁGUA do desenho: a água pesa como carga permanente (NBR 6120:2019, 3: reservatório que fica cheio quase sempre), 10 kN/m³, espalhada na base da caixa por duas linhas
       em cruz. Vai para a laje que está logo abaixo dela; a cisterna no chão não carrega parede. */
    arr(o.reservatorios).forEach(function (q, k) {
      var P = num(q.volume_L, 0) * 0.01, d = Math.max(0.5, num(q.lado, 1)), nq = q.nome || "Caixa d'água", i = -1; PV.forEach(function (p, j) { if (p.y0 + p.H <= num(q.y, -1e9) + 0.35) i = j; }); if (i < 0) return;
      if (!(P > 0)) {
        aguaFora.push(nq + " (" + pavs[i].nome + ")");
        out.avisos.push(nq + " sobre a laje do " + pavs[i].nome + (num(q.junto_L, 0) > 0 ? ": " + br(q.junto_L, 0) + " L de água em caixas que a peça não diz onde apoiam. O peso (" + br(q.junto_L * 0.01, 1) + " kN) NÃO entrou: desenhe as caixas separadas." : " sem volume na ficha: o peso da água NÃO entrou. Informe o volume no tipo da peça ou use uma caixa que tenha.")); return;
      }
      [[d / 2, 0], [0, d / 2]].forEach(function (v, e) { lineares.push({ id: String(q.id || "caixa" + k) + "-" + e, pav: i, a: { x: r3(q.x - v[0]), z: r3(q.z - v[1]) }, b: { x: r3(q.x + v[0]), z: r3(q.z + v[1]) }, g: P / 2 / d, agua: true, grupo: String(q.id || "caixa" + k), nome: nq + " de " + br(num(q.volume_L, 0), 0) + " L sobre a laje do " + pavs[i].nome }); });
    });
    /* externa = de um dos lados não há laje, ou a laje acaba sem chegar a outra parede (beiral, sacada). ⚠ Só com a laje a 30 cm, um beiral de 40 cm deixava a casa inteira "interna": a platibanda não pesava. */
    var noPav = PV.map(function (p) { return arr(st.caixas).filter(function (c) { return c && c.tipo === "parede" && num(c.comprimento, 0) > 0.05 && Math.abs(num(c.cy, 0) - num(c.altura, 0) / 2 - p.y0) < 0.8; }).map(function (c) { var f = eixoCaixa(c); return { a: f.a, E: eixoDe(f) }; }); });
    pars.forEach(function (w) {
      var E = eixoDe(w), fora = [0, 0];
      [0.2, 0.5, 0.8].forEach(function (u) {
        var p = pontoEm(w, E, E.L * u);
        [1, -1].forEach(function (sg, i) {
          var ux = -E.s * sg, uz = E.c * sg; if (!lajes.some(function (k) { return k.pav === w.pav && dentro(k.contorno, p.x + ux * 0.3, p.z + uz * 0.3); })) { fora[i]++; return; }
          if (!noPav[w.pav].some(function (o) { var cr = ux * o.E.s - uz * o.E.c; if (Math.abs(cr) < 0.17) return false; var dx = o.a.x - p.x, dz = o.a.z - p.z, r = (dx * o.E.s - dz * o.E.c) / cr, s = (dx * uz - dz * ux) / cr; return r > 0.3 && s > -0.1 && s < o.E.L + 0.1; })) fora[i]++;
        });
      });
      w.externa = fora[0] > 1 || fora[1] > 1;
    });
    if (dem) out.avisos.push((dem > 1 ? dem + " paredes marcadas como demolidas entraram" : "Uma parede marcada como demolida entrou") + " no cálculo como estrutura. Tire a marca de Graute e armadura " + (dem > 1 ? "delas" : "dela") + " se não vão existir na obra pronta.");
    out.entrada = { obra: o.obra || "", material: o.material || "concreto", uso: uso, pavimentos: pavs, paredes: pars, lajes: lajes, lineares: lineares, aguaFora: aguaFora, vedacaoTerreo: vedTerreo, pontuais: arr(o.pontuais), vento: o.vento || { ativo: false }, platibanda: num(o.platibanda, 0), opcoes: o.opcoes || {} };
    return out;
  }
  function eixoCaixa(c) { var L = num(c.comprimento, 0), co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0)); function p(u) { return { x: r3(num(c.cx, 0) + u * co), z: r3(num(c.cz, 0) - u * si) }; } return { a: p(-L / 2), b: p(L / 2), L: L }; }
  function cantos(c) { var co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0)), a = num(c.comprimento, 0) / 2, b = num(c.espessura, 0) / 2; return [[-a, -b], [a, -b], [a, b], [-a, b]].map(function (q) { return { x: num(c.cx, 0) + q[0] * co + q[1] * si, z: num(c.cz, 0) - q[0] * si + q[1] * co }; }); }
  /* [B] Tabela 23 = Tabela 11 */
  function coefJ(x) { var T = [[0, 1], [0.1, 0.88], [0.2, 0.77], [0.3, 0.65], [0.4, 0.53], [0.5, 0.42], [0.6, 0.30]]; if (x >= 0.6) return 0.30; for (var i = 0; i < 6; i++) if (x <= T[i + 1][0]) return T[i][1] + (T[i + 1][1] - T[i][1]) * (x - T[i][0]) / (T[i + 1][0] - T[i][0]); return 1; }
  /* a menor quantidade de barras que cobre As (cm²). Cerâmico de furo liso: 12,5 vale 0,75 e 16 vale 0,5 (item 11.3.3) */
  function barrasPara(As, bitola, maxN, material, serve) {
    var out = null; maxN = maxN || 4;
    BARRAS.forEach(function (b) {
      if ((bitola && Math.abs(b.fi - bitola) > 0.01) || (serve && !serve(b.fi))) return;
      var ef = b.a * (material === "ceramico" ? (b.fi >= 16 ? 0.5 : (b.fi > 10 ? 0.75 : 1)) : 1), n = Math.max(1, Math.ceil(As / ef - 1e-9)); if (n > maxN) return;
      if (!out || n * b.a < out.area - 1e-9) out = { n: n, fi: b.fi, area: n * b.a, texto: n + "φ" + String(b.fi).replace(".", ",") };
    });
    return out;
  }

  var AlvEstrutural = { calcular: calcular, doModelo: doModelo, apoiosDaLaje: apoiosDaLaje, CARGAS: CARGAS, reducaoEsbeltez: reducaoEsbeltez, viga: viga, cortanteViga: cortanteViga, fvkJunta: fvkJunta, ftkJunta: ftkJunta, secao: secao, repartirVento: repartirVento, desaprumo: desaprumo, escolherBloco: escolherBloco,
    cargasDasLajes: function (lajes, paredes, op, uso) { return cargasDasLajes(lajes, arr(paredes).map(function (w) { var o = {}; Object.keys(w).forEach(function (k) { o[k] = w[k]; }); o.E = eixoDe(w); return o; }), op, uso); }, SACADA: SACADA, PARAPEITO: PARAPEITO,
    esforcos: esforcos, estriboMinimo: estriboMinimo, estriboPara: estriboPara, grauteParede: grauteParede, grauteCinta: grauteCinta, direcoesDe: function (paredes) { return direcoesDe(arr(paredes).map(function (w) { return { E: eixoDe(w) }; })); },
    barrasPara: barrasPara, ferroDaPonta: ferroDaPonta, barrasNoFuro: barrasNoFuro, furoDaParede: furoDaParede, ancoragemVerga: ancoragemVerga, flechaVerga: flechaVerga, coefJ: coefJ, classes: classes, FONTE: FONTE, TABELAS: { FVK: FVK, FTK: FTK, JUNTA: JUNTA, PSI0: PSI0, PESO: PESO, CONCRETO: CONCRETO, CERAMICO: CERAMICO, CERAMICO_MACICA: CERAMICO_MACICA }, FYD: FYD };
  global.AlvEstrutural = AlvEstrutural;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvEstrutural;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
