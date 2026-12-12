/* =====================================================================
 * infcenasolidos.js — SÓLIDOS DA INFRAESTRUTURA NA CENA 3D (INF-R2, frente B, NativBIM Infra). ES5. Motor PURO (planejar + malhas, testável em Node) e montagem no THREE da cena.
 *
 * O QUE SUBSTITUI: as redes de esgoto, drenagem e água apareciam como LINHAS coloridas e o tanque como planos. Aqui tudo é peça sólida em porte real, SEMPRE a partir dos dados do cálculo
 * (res.listaTrechos / listaNos, modelo da rede, resultado do tanque) — nunca desenho solto. As linhas continuam como opção "esquemático" (opc.esquematico) nos três visualizadores.
 *
 *   TUBO        casca oca (DN interno do cálculo + espessura de parede), peças de comprimento comercial com BOLSA/junta; material: concreto, PVC ocre (esgoto), PVC azul (água), PEAD, ferro fundido.
 *   POÇO DE VISITA  anéis de concreto (corpo oco), laje de redução, chaminé, laje de fundo, degraus de ferro fundido, juntas dos anéis e TAMPÃO de ferro fundido (js/inffamilias.js, IPR-736 d. 5.8)
 *               no nível do terreno. Tudo em InstancedMesh com geometria compartilhada por tipo de PV.
 *   BOCA DE LOBO    a família de js/inffamilias.js (guia-chapéu ou grelha) + a caixa de concreto, instanciadas e giradas pela direção da sarjeta.
 *   GALERIA CELULAR aduelas (parede >= 0,15 m, NBR 15396:2018 5.1.1) com juntas.
 *   REGISTRO / RESERVATÓRIO / TERMINAL DE LIMPEZA / TESTA DO EXUTÓRIO quando existem nas ops.
 *   TANQUE      talude interno (terra molhada abaixo do NA, grama acima), dique com crista de cascalho, MONGE com o tubo de saída e o EXTRAVASOR (vertedouro).
 *   CORTE       "Corte do terreno": caixa de corte (planos do renderer) + bloco de solo com a vala aberta (berço, tubo, escoramento onde a profundidade passa de 1,25 m) e a parte reaterrada
 *               em camadas de 0,20 m (NBR 17015:2023 4.2.6.1 e 4.2.10.3), sem truque: as cotas do corte SAEM do mesmo plano das peças.
 *
 * CONTRATO DE COTA (testado em tools/test-infcenasolidos.js): a geratriz inferior INTERNA do tubo é a cota de fundo calculada (cotaFundoMont/Jus); o tampão do PV fica na cota do terreno do nó;
 * na rede de água a geratriz inferior EXTERNA fica na profundidade informada abaixo do terreno do nó.
 * Valores sem fonte lida (espessura de parede, comprimento de peça, diâmetro do anel, escoramento): "valor inicial de catálogo comum — confirmar" e voltam em plano.pendencias.
 * ===================================================================== */
(function (global) {
  "use strict";
  var FONTE_INICIAL = "valor inicial de catálogo comum — confirmar com o fabricante e o projeto";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function FM() { return global.InfFamilias || (typeof require === "function" ? (function () { try { return require("./inffamilias.js"); } catch (e) { return null; } })() : null); }
  function VD() { return global.InfValaDados || (typeof require === "function" ? (function () { try { return require("./infvaladados.js"); } catch (e) { return null; } })() : null); }

  /* ------------------------------------------------------------------ materiais (PBR do pipeline 2K de infviaui.js; `nome` = o que o NativBIM Cena casa pela biblioteca de materiais) */
  var MATERIAIS = {
    concreto:   { slug: "concreto_liso_claro", cor: [0.60, 0.60, 0.58], tom: [0.90, 0.90, 0.88], rug: 0.9, metal: 0, nome: "Concreto armado" },
    concreto_escuro: { slug: "concreto_liso_claro", cor: [0.50, 0.50, 0.48], tom: [0.74, 0.74, 0.72], rug: 0.92, metal: 0, nome: "Concreto armado" },
    pvc_ocre:   { slug: "plastico_liso_branco", soRelevo: true, cor: [0.68, 0.47, 0.25], rug: 0.42, metal: 0, nome: "PVC" },
    pvc_azul:   { slug: "plastico_liso_branco", soRelevo: true, cor: [0.09, 0.30, 0.64], rug: 0.42, metal: 0, nome: "PVC" },
    pead:       { slug: "borracha_preta", soRelevo: true, cor: [0.045, 0.047, 0.052], rug: 0.55, metal: 0, nome: "Polietileno" },
    ferro_tubo: { slug: "metal_preto_fosco", soRelevo: true, cor: [0.20, 0.21, 0.22], rug: 0.5, metal: 0.5, nome: "Ferro fundido" },
    ferro:      { slug: "metal_preto_fosco", soRelevo: true, cor: [0.20, 0.19, 0.18], rug: 0.5, metal: 0.5, nome: "Ferro fundido" },
    ferro_fundido: { slug: "metal_preto_fosco", soRelevo: true, cor: [0.24, 0.24, 0.25], rug: 0.55, metal: 0.4, nome: "Ferro fundido" },   /* tampão e grelha: sem mapa de ambiente o metal pleno sai preto; metal 0,4 e cor de ferro fundido envelhecido */
    azul_agua:  { slug: "plastico_liso_branco", soRelevo: true, cor: [0.10, 0.34, 0.70], rug: 0.35, metal: 0, nome: "PVC" },
    vazio:      { slug: null, cor: [0.09, 0.09, 0.09], rug: 1, metal: 0, nome: "Concreto armado" },
    solo:       { slug: "terra", cor: [0.45, 0.33, 0.22], tom: [0.80, 0.74, 0.68], rug: 1, metal: 0, nome: "Terra" },
    solo_molhado: { slug: "terra", cor: [0.30, 0.22, 0.15], tom: [0.55, 0.50, 0.46], rug: 0.8, metal: 0, nome: "Terra" },
    vegetal:    { slug: "terra", cor: [0.30, 0.22, 0.14], tom: [0.62, 0.58, 0.52], rug: 1, metal: 0, nome: "Terra" },
    reaterro_a: { slug: "terra", cor: [0.50, 0.37, 0.25], tom: [0.88, 0.82, 0.76], rug: 1, metal: 0, nome: "Terra" },
    reaterro_b: { slug: "terra", cor: [0.44, 0.32, 0.22], tom: [0.74, 0.68, 0.62], rug: 1, metal: 0, nome: "Terra" },
    areia:      { slug: "areia", cor: [0.76, 0.68, 0.52], rug: 1, metal: 0, nome: "Terra (areia do berço)" },   /* a biblioteca de render não tem areia: "terra" é o mais próximo e fica dito no nome */
    madeira:    { slug: "madeira_tabua_vertical_avela", cor: [0.60, 0.46, 0.30], tom: [0.9, 0.85, 0.8], rug: 0.8, metal: 0, nome: "Madeira" },
    aco:        { slug: "aco_galvanizado", cor: [0.55, 0.57, 0.60], rug: 0.4, metal: 0.8, nome: "Aço galvanizado" },
    grama_tq:   { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.74, 0.78, 0.52], rug: 1, metal: 0, nome: "Grama" },
    cascalho:   { slug: "cascalho", cor: [0.55, 0.50, 0.42], tom: [0.9, 0.86, 0.8], rug: 1, metal: 0, nome: "Cascalho" },
    vermelho:   { slug: null, cor: [0.65, 0.07, 0.05], rug: 0.5, metal: 0.2, nome: "Aço pintado" }
  };
  /* as chaves da família de vias (inffamilias.js) que entram direto: ferro_fundido, sarjeta_boca, concreto_guia, concreto_calcada, junta, vazio */
  function pbrDe(chave) {
    var m = MATERIAIS[chave]; if (m) return m;
    var F = FM(); if (F && F.MATERIAIS && F.MATERIAIS[chave]) { var f = F.MATERIAIS[chave]; return { slug: f.slug, cor: f.cor, tom: f.tom, rug: f.rug, metal: f.metal, soRelevo: !!f.soRelevo, nome: /ferro/.test(chave) ? "Ferro fundido" : "Concreto armado" }; }
    return MATERIAIS.concreto;
  }

  /* ------------------------------------------------------------------ catálogo do tubo (DN interno do cálculo -> parede) */
  /* ⚠ O diâmetro do cálculo é o INTERNO (y/D, Manning e Hazen-Williams usam o interno). A parede é somada por fora; o ISO 2531 (ferro: e = K (0,5 + 0,001 DN), K = 9) e o SDR 17 do PEAD
     têm fórmula; PVC e concreto levam percentual de catálogo comum. Tudo "valor inicial": o modelo manda (opcoes.espParede, trecho.espParede) quando informou. */
  function normMaterial(mat, sistema) {
    var s = String(mat == null ? "" : mat).toLowerCase();
    if (/pead|\bpe\b|polietil/.test(s)) return "pead";
    if (/ferro|fofo|f\.?f\.?|d[uú]ctil/.test(s)) return "ferro";
    if (/concr|\bcp\b|\bca\b|armad|\bpa\b|aduela/.test(s)) return "concreto";
    if (/pvc|pbv|defofo|pba/.test(s)) return "pvc";
    return sistema === "agua" ? "pvc" : (sistema === "dren" ? "concreto" : "pvc");
  }
  function tuboDim(material, dnMm, sistema, espInformada) {
    var mt = normMaterial(material, sistema), DI = Math.max(0.02, num(dnMm, 100) / 1000), e, L, chave, valorInicial = true;
    if (mt === "ferro") { e = 0.009 * (0.5 + DI); L = 6; chave = "ferro_tubo"; }
    else if (mt === "pead") { e = DI / 15; L = 12; chave = "pead"; }
    else if (mt === "concreto") { e = DI / 12 + 0.03; L = 1.5; chave = "concreto"; }
    else { e = Math.max(0.0025, 0.0225 * DI); L = 6; chave = sistema === "agua" ? "pvc_azul" : "pvc_ocre"; }
    var info = num(espInformada, 0); if (info > 0) { e = info; valorInicial = false; }
    return { material: mt, chave: chave, dnInt: DI, esp: e, dnExt: DI + 2 * e, rInt: DI / 2, rExt: DI / 2 + e, lPeca: L, valorInicial: valorInicial, fonte: valorInicial ? FONTE_INICIAL : "informado no modelo (espessura de parede)" };
  }
  /* PV de anéis: diâmetro interno pelo maior DN que chega (anel comercial de 0,10 em 0,10; valor inicial) */
  function pvDim(dnMaxM) {
    var R = Math.max(1.0, Math.ceil((dnMaxM + 0.80) * 10 - 1e-9) / 10); if (dnMaxM <= 0.6) R = 1.0; else if (dnMaxM <= 0.8) R = Math.max(R, 1.2);
    return { dInt: R, rInt: R / 2, t: 0.10, hLaje: 0.15, rChamIn: 0.30, rChamOut: 0.40, hCham: 0.60, hAnel: 0.60 };
  }

  /* ------------------------------------------------------------------ vetores */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function lerp(a, b, f) { return a + (b - a) * f; }

  /* ------------------------------------------------------------------ malha (pos/nor/uv/idx, em metros; uv em metros para a textura 2K) */
  function novoG() { return { pos: [], nor: [], uv: [], idx: [] }; }
  function pv(g, p, n, u, v) { g.pos.push(p[0], p[1], p[2]); g.nor.push(n[0], n[1], n[2]); g.uv.push(u, v); return g.pos.length / 3 - 1; }
  function tri(g, a, b, c) { g.idx.push(a, b, c); }
  function quadV(g, a, b, c, d) { g.idx.push(a, b, c, a, c, d); }
  /* quadrilátero plano com a normal pelo sentido a-b-c-d; uv planar pelo eixo dominante da normal */
  function quad(g, A, B, C, D, uvEsc) {
    var n = unit(cross(sub(B, A), sub(C, A))), ax = Math.abs(n[0]), ay = Math.abs(n[1]), az = Math.abs(n[2]), P = [A, B, C, D], i, ids = [];
    for (i = 0; i < 4; i++) { var p = P[i], u = ay >= ax && ay >= az ? p[0] : (ax >= az ? p[2] : p[0]), v = ay >= ax && ay >= az ? p[2] : p[1]; ids.push(pv(g, p, n, u, v)); }
    quadV(g, ids[0], ids[1], ids[2], ids[3]);
  }
  function quadDbl(g, A, B, C, D) { quad(g, A, B, C, D); }
  function caixaEixos(g, cx, cy, cz, sx, sy, sz) {   /* paralelepípedo alinhado aos eixos, centro (cx,cy,cz) */
    var x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2, z0 = cz - sz / 2, z1 = cz + sz / 2;
    quad(g, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); quad(g, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    quad(g, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); quad(g, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    quad(g, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]); quad(g, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
  }
  /* base ortonormal (u,v) perpendicular ao eixo d */
  function baseEixo(d) { var a = Math.abs(d[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], u = unit(cross(a, d)), v = cross(d, u); return [u, v]; }
  /* anel de vértices em torno do eixo, no ponto P, raio r; fora=true -> normais para fora */
  function anelV(g, P, uv0, r, seg, fora, s) {
    var ids = [], i; for (i = 0; i <= seg; i++) { var a = i * 2 * Math.PI / seg, n = add(mul(uv0[0], Math.cos(a)), mul(uv0[1], Math.sin(a))); ids.push(pv(g, add(P, mul(n, r)), fora ? n : mul(n, -1), s, a * r)); }
    return ids;
  }
  /* casca cilíndrica oca entre A e B (raio externo rE, interno rI), com as duas coroas das pontas. Devolve os anéis internos (para a conferência das cotas). */
  function tuboPeca(g, A, B, rE, rI, seg) {
    var d = sub(B, A), L = len(d); if (!(L > 1e-9)) return null; d = unit(d); var uv0 = baseEixo(d), i;
    var eA = anelV(g, A, uv0, rE, seg, true, 0), eB = anelV(g, B, uv0, rE, seg, true, L), iA = anelV(g, A, uv0, rI, seg, false, 0), iB = anelV(g, B, uv0, rI, seg, false, L);
    for (i = 0; i < seg; i++) { quadV(g, eA[i], eB[i], eB[i + 1], eA[i + 1]); quadV(g, iA[i], iA[i + 1], iB[i + 1], iB[i]); }
    var cA = [], cB = [], dn = mul(d, -1);   /* coroas planas das pontas */
    for (i = 0; i <= seg; i++) { var a = i * 2 * Math.PI / seg, n = add(mul(uv0[0], Math.cos(a)), mul(uv0[1], Math.sin(a)));
      cA.push([pv(g, add(A, mul(n, rE)), dn, 0, 0), pv(g, add(A, mul(n, rI)), dn, 0, 0)]); cB.push([pv(g, add(B, mul(n, rE)), d, 0, 0), pv(g, add(B, mul(n, rI)), d, 0, 0)]); }
    for (i = 0; i < seg; i++) { quadV(g, cA[i][0], cA[i + 1][0], cA[i + 1][1], cA[i][1]); quadV(g, cB[i][0], cB[i][1], cB[i + 1][1], cB[i + 1][0]); }
    function pts(P) { var o = [], k; for (k = 0; k < seg; k++) { var a2 = k * 2 * Math.PI / seg, n2 = add(mul(uv0[0], Math.cos(a2)), mul(uv0[1], Math.sin(a2))); o.push(add(P, mul(n2, rI))); } return o; }
    return { internoA: pts(A), internoB: pts(B) };
  }
  /* banda (bolsa/junta): cilindro curto um pouco mais grosso, centrado em P */
  function banda(g, P, d, rE, esp, comp, seg) {
    var A = sub(P, mul(d, comp / 2)), B = add(P, mul(d, comp / 2)); tuboPeca(g, A, B, rE + esp, rE - 0.0005, seg);
  }
  /* galeria celular: casca retangular (interior w x h) ao longo de A->B; A e B no CENTRO DO FUNDO INTERNO (cota = fundo calculado). Parede t. */
  function caixaOca(g, A, B, w, h, t) {
    var d = unit(sub(B, A)), lat = unit(cross([0, 1, 0], d)); if (len(cross([0, 1, 0], d)) < 1e-6) lat = [1, 0, 0]; var up = unit(cross(d, lat)); if (up[1] < 0) { up = mul(up, -1); lat = mul(lat, -1); }
    function P(O, a, b) { return add(O, add(mul(lat, a), mul(up, b))); }
    var oE = [[-w / 2 - t, -t], [w / 2 + t, -t], [w / 2 + t, h + t], [-w / 2 - t, h + t]], oI = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], k, k2;
    for (k = 0; k < 4; k++) { k2 = (k + 1) % 4;
      quad(g, P(A, oE[k][0], oE[k][1]), P(B, oE[k][0], oE[k][1]), P(B, oE[k2][0], oE[k2][1]), P(A, oE[k2][0], oE[k2][1]));
      quad(g, P(A, oI[k2][0], oI[k2][1]), P(B, oI[k2][0], oI[k2][1]), P(B, oI[k][0], oI[k][1]), P(A, oI[k][0], oI[k][1]));
      quad(g, P(A, oE[k][0], oE[k][1]), P(A, oE[k2][0], oE[k2][1]), P(A, oI[k2][0], oI[k2][1]), P(A, oI[k][0], oI[k][1]));
      quad(g, P(B, oI[k][0], oI[k][1]), P(B, oI[k2][0], oI[k2][1]), P(B, oE[k2][0], oE[k2][1]), P(B, oE[k][0], oE[k][1]));
    }
    return { lat: lat, up: up };
  }
  /* cilindro oco de eixo Y entre y=0 e y=h (rI pode ser 0 = maciço) */
  function cilY(g, rI, rE, h, seg, y0) {
    y0 = y0 || 0; var i, a0, a1, c0, s0, c1, s1;
    for (i = 0; i < seg; i++) {
      a0 = i * 2 * Math.PI / seg; a1 = (i + 1) * 2 * Math.PI / seg; c0 = Math.cos(a0); s0 = Math.sin(a0); c1 = Math.cos(a1); s1 = Math.sin(a1);
      var b0 = [rE * c0, y0, rE * s0], b1 = [rE * c1, y0, rE * s1], t0 = [rE * c0, y0 + h, rE * s0], t1 = [rE * c1, y0 + h, rE * s1];
      var n0 = [c0, 0, s0], n1 = [c1, 0, s1]; var q = [pv(g, b0, n0, i * rE * 0.5, y0), pv(g, b1, n1, (i + 1) * rE * 0.5, y0), pv(g, t1, n1, (i + 1) * rE * 0.5, y0 + h), pv(g, t0, n0, i * rE * 0.5, y0 + h)]; quadV(g, q[0], q[3], q[2], q[1]);
      quad(g, [rE * c0, y0 + h, rE * s0], [rE * c1, y0 + h, rE * s1], [rI * c1, y0 + h, rI * s1], [rI * c0, y0 + h, rI * s0]); quad(g, [rI * c0, y0, rI * s0], [rI * c1, y0, rI * s1], [rE * c1, y0, rE * s1], [rE * c0, y0, rE * s0]);
      if (rI > 0) { var m0 = [-c0, 0, -s0], m1 = [-c1, 0, -s1]; var p = [pv(g, [rI * c0, y0, rI * s0], m0, i * rI * 0.5, y0), pv(g, [rI * c1, y0, rI * s1], m1, (i + 1) * rI * 0.5, y0), pv(g, [rI * c1, y0 + h, rI * s1], m1, (i + 1) * rI * 0.5, y0 + h), pv(g, [rI * c0, y0 + h, rI * s0], m0, i * rI * 0.5, y0 + h)]; quadV(g, p[0], p[1], p[2], p[3]); }
    }
  }
  function esferaG(g, r, seg) {
    var i, j, ids = [];
    for (j = 0; j <= seg; j++) { var th = j * Math.PI / seg, row = []; for (i = 0; i <= seg * 2; i++) { var ph = i * Math.PI / seg, n = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; row.push(pv(g, mul(n, r), n, i * r * 0.5, j * r * 0.5)); } ids.push(row); }
    for (j = 0; j < seg; j++) for (i = 0; i < seg * 2; i++) quadV(g, ids[j][i], ids[j + 1][i], ids[j + 1][i + 1], ids[j][i + 1]);
  }

  /* ================================================================== PLANEJAMENTO (dados -> peças) */
  function noProp(o, k, v) { Object.defineProperty(o, k, { value: v, enumerable: false, configurable: true, writable: true }); }
  function novoPlano(sistema) { return { ok: true, sistema: sistema, tubos: [], pvs: [], bocas: [], registros: [], reservatorios: [], conexoes: [], testas: [], terminais: [], avisos: [], pendencias: [] }; }
  function pendTubo(plano, d) { if (d.valorInicial) { var t = "Espessura de parede do tubo (" + d.material + "): " + FONTE_INICIAL; if (plano.pendencias.indexOf(t) < 0) plano.pendencias.push(t); } }

  /* rede por gravidade (esgoto e galeria de drenagem): res = InfEsgoto.calcular / InfDrenGaleria.calcular (mesmo formato de listaTrechos e listaNos) */
  function planejarGravidade(sistema, m, res, opc) {
    opc = opc || {}; var plano = novoPlano(sistema === "dren" ? "dren" : "esgoto");
    if (!res || !res.ok) return { ok: false, motivo: "Calcule a rede antes de ver os sólidos." };
    var op = (m && m.opcoes) || {}, espG = num(opc.espParede, num(op.espParede, 0)), maxDnPorNo = {}, ES = sistema === "dren";
    arr(res.listaTrechos).forEach(function (r) {
      var a = res.nos[r.de], b = res.nos[r.para]; if (!a || !b) return;
      var ret = r.forma === "retangular", D = r.diam / 1000, mt = r.material || (m && arr(m.trechos).filter(function (t) { return String(t.id) === String(r.id); })[0] || {}).material || "";
      var esp0 = num(r.espParede, espG), dim = tuboDim(ret ? "concreto" : mt, r.diam, ES ? "dren" : "esgoto", esp0), esp = dim.esp;
      var t = { id: r.id, de: r.de, para: r.para, forma: ret ? "retangular" : "circular", material: dim.material, chave: dim.chave, dnInt: D, esp: esp, dnExt: dim.dnExt, rInt: D / 2, rExt: D / 2 + esp, lPeca: dim.lPeca,
        fundoMont: r.cotaFundoMont, fundoJus: r.cotaFundoJus, valorInicial: dim.valorInicial };
      if (ret) { var w = num(r.B, D), esR = Math.max(0.15, esp0 > 0 ? esp0 : 0.15); t.esp = esR; t.largInt = w; t.altInt = D; t.dnExt = D + 2 * esR; t.rExt = Math.max(w, D) / 2 + esR; t.chave = "concreto"; t.valorInicial = !(esp0 >= 0.15); t.lPeca = 1.0;
        t.A = [a.x, r.cotaFundoMont, a.z]; t.B = [b.x, r.cotaFundoJus, b.z]; }
      else { var Lh0 = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.z - a.z, 2)) || 1, k0 = Math.sqrt(1 + Math.pow((r.cotaFundoJus - r.cotaFundoMont) / Lh0, 2)); t.A = [a.x, r.cotaFundoMont + D / 2 * k0, a.z]; t.B = [b.x, r.cotaFundoJus + D / 2 * k0, b.z]; }   /* a geratriz inferior é paralela ao eixo: na vertical fica a r/cos(θ) dele */
      noProp(t, "ref", r); plano.tubos.push(t); pendTubo(plano, t.valorInicial ? { valorInicial: true, material: ret ? "galeria celular (aduela)" : dim.material } : { valorInicial: false });
      maxDnPorNo[r.de] = Math.max(maxDnPorNo[r.de] || 0, ret ? Math.max(w, D) : D); maxDnPorNo[r.para] = Math.max(maxDnPorNo[r.para] || 0, ret ? Math.max(w, D) : D);
    });
    arr(res.listaNos).forEach(function (n) {
      var tipo = n.tipo || "pv", dm = maxDnPorNo[n.id] || 0.15, prof = Number(n.cota) - Number(n.cotaFundoSaida);
      if (tipo === "pv") {
        var P = pvDim(dm); plano.pvs.push({ id: n.id, x: n.x, z: n.z, cotaTampao: Number(n.cota), cotaFundo: Number(n.cotaFundoSaida), prof: prof, rInt: P.rInt, t: P.t, dInt: P.dInt, queda: arr(n.degraus).some(function (d) { return d.tuboQueda; }) });
      } else if (tipo === "til" || tipo === "tl") plano.terminais.push({ id: n.id, tipo: tipo, x: n.x, z: n.z, cotaTampao: Number(n.cota), cotaFundo: Number(n.cotaFundoSaida), rInt: 0.075, esp: 0.004 });
      else if (tipo === "exutorio") plano.testas.push({ id: n.id, x: n.x, z: n.z, cota: Number(n.cota), cotaFundo: Number(n.cotaFundoSaida), dm: dm });
    });
    if (plano.pvs.length) plano.pendencias.push("Diâmetro do anel do PV, parede de 0,10 m, laje de redução e chaminé: " + FONTE_INICIAL + " (NBR 9649:1986 e NBR 14486:2000 não fixam a geometria).");
    /* bocas de lobo (drenagem): posição, cota do greide e o tipo vêm das ops; a direção, da sarjeta mais próxima */
    arr(opc.bocas).forEach(function (b) {
      var tang = b.tang, fora = b.fora, best = 1e18;
      if (!tang) arr(opc.calhas).forEach(function (cl) { var p = arr(cl.pts), j; for (j = 1; j < p.length; j++) { var ax = p[j - 1].x, az = p[j - 1].z, bx = p[j].x, bz = p[j].z, dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1, f = Math.max(0, Math.min(1, ((b.x - ax) * dx + (b.z - az) * dz) / L2)), qx = ax + f * dx, qz = az + f * dz, dd = Math.pow(b.x - qx, 2) + Math.pow(b.z - qz, 2);
        if (dd < best) { best = dd; var Ll = Math.sqrt(L2); tang = [dx / Ll, dz / Ll]; fora = [-dz / Ll, dx / Ll]; if ((fora[0] * (b.x - qx) + fora[1] * (b.z - qz)) < 0 && dd > 1e-6) fora = [-fora[0], -fora[1]]; } } });
      if (!tang) { tang = [1, 0]; fora = [0, 1]; }
      if (!fora) fora = [-tang[1], tang[0]];
      var nVias = arr(opc.eixos); if (nVias.length && !b.fora) { var bz = 1e18, bq = null; nVias.forEach(function (pol) { arr(pol).forEach(function (q) { var dd2 = Math.pow(b.x - q.x, 2) + Math.pow(b.z - q.z, 2); if (dd2 < bz) { bz = dd2; bq = q; } }); }); if (bq && (fora[0] * (b.x - bq.x) + fora[1] * (b.z - bq.z)) < 0) fora = [-fora[0], -fora[1]]; }
      plano.bocas.push({ id: b.id, x: b.x, z: b.z, y: num(b.y, 0), tipo: (b.tipo === "grelha" || b.tipo === "combinada") ? "BLG" : "BLS", tang: tang, fora: fora, h: num(b.h, 1.0) });
    });
    return plano;
  }

  /* rede de água sob pressão: m = modelo (nos, trechos), opc.prof = profundidade da geratriz INFERIOR externa abaixo do terreno do nó (m) */
  function planejarAgua(m, opc) {
    opc = opc || {}; var plano = novoPlano("agua"), ix = {}, prof = num(opc.prof, 0);
    if (!m || !arr(m.nos).length) return { ok: false, motivo: "Rede sem nós." };
    if (!(prof > 0)) { prof = 1.2; plano.avisos.push("Profundidade do tubo não informada: 1,20 m só para o desenho (valor de visualização, não de projeto)."); }
    arr(m.nos).forEach(function (n, j) { ix[n.id] = j; });
    var espG = num(opc.espParede, num((m.opcoes || {}).espParede, 0)), grau = {};
    arr(m.trechos).forEach(function (t) {
      var a = m.nos[ix[t.de]], b = m.nos[ix[t.para]]; if (!a || !b) return;
      var DNm = num(t.diam, t.tipo === "bomba" ? 150 : 100), dim = tuboDim(t.tipo === "bomba" ? "ferro" : t.material, DNm, "agua", num(t.espParede, espG));
      var Lh1 = Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.z - a.z, 2)) || 1, k1 = Math.sqrt(1 + Math.pow((Number(b.cota) - Number(a.cota)) / Lh1, 2)), yA = Number(a.cota) - prof + dim.rExt * k1, yB = Number(b.cota) - prof + dim.rExt * k1, o = { id: t.id, de: t.de, para: t.para, forma: "circular", material: dim.material, chave: dim.chave, dnInt: dim.dnInt, esp: dim.esp, dnExt: dim.dnExt, rInt: dim.rInt, rExt: dim.rExt, lPeca: dim.lPeca, valorInicial: dim.valorInicial,
        A: [a.x, yA, a.z], B: [b.x, yB, b.z], tipo: t.tipo || "tubo", geratrizExtA: Number(a.cota) - prof, geratrizExtB: Number(b.cota) - prof };
      if (t.tipo === "bomba") {   /* a bomba é um elemento, não um tubo: corpo de ferro fundido junto ao nó de montante, no nível do tubo; as cotas do trecho não são de tubulação */
        var dd = unit([b.x - a.x, 0, b.z - a.z]); plano.registros.push({ id: t.id, tipo: "bomba", x: a.x + dd[0] * 3, z: a.z + dd[2] * 3, y: Number(a.cota) - prof + dim.rExt, rExt: dim.rExt, d: dd, terreno: Number(a.cota) });
        plano.avisos.push("Bomba " + t.id + ": peça ilustrativa (as dimensões do conjunto motobomba não constam nas ops)."); grau[t.de] = Math.max(grau[t.de] || 0, dim.rExt); grau[t.para] = Math.max(grau[t.para] || 0, dim.rExt); return;
      }
      noProp(o, "ref", t); plano.tubos.push(o); pendTubo(plano, dim);
      grau[t.de] = Math.max(grau[t.de] || 0, dim.rExt); grau[t.para] = Math.max(grau[t.para] || 0, dim.rExt);
      if (t.tipo === "valvula" || t.registro) plano.registros.push({ id: t.id, tipo: t.tipo === "bomba" ? "bomba" : "registro", x: (a.x + b.x) / 2, z: (a.z + b.z) / 2, y: (yA + yB) / 2, rExt: dim.rExt, d: unit([b.x - a.x, 0, b.z - a.z]), terreno: (Number(a.cota) + Number(b.cota)) / 2 });
    });
    arr(m.nos).forEach(function (n) {
      if (n.tipo === "juncao") { if (grau[n.id]) plano.conexoes.push({ id: n.id, x: n.x, y: Number(n.cota) - prof + grau[n.id], z: n.z, r: grau[n.id] * 1.12 });
        if (n.hidrante === true || n.tipo === "hidrante") plano.registros.push({ id: n.id, tipo: "hidrante", x: n.x, z: n.z, y: Number(n.cota), terreno: Number(n.cota) }); }
      else if (n.tipo === "tanque") plano.reservatorios.push({ id: n.id, tipo: "tanque", x: n.x, z: n.z, yBase: Number(n.cota), diam: num(n.diam, 10), alt: Math.max(1, num(n.nivelMax, num(n.nivelIni, 4))), terreno: num(opc.terreno && opc.terreno(n.x, n.z), Number(n.cota)) });
      else if (n.tipo === "reservatorio") { plano.reservatorios.push({ id: n.id, tipo: "fonte", x: n.x, z: n.z, yBase: num(opc.terreno && opc.terreno(n.x, n.z), Number(n.cota)), diam: 5, alt: 3, terreno: num(opc.terreno && opc.terreno(n.x, n.z), Number(n.cota)) });
        plano.avisos.push("Reservatório " + n.id + " (carga fixa) sem dimensões nas ops: desenhado como símbolo ilustrativo (Ø 5 m, 3 m); a carga vem do cálculo."); }
    });
    return plano;
  }

  /* ================================================================== MALHAS (planejado -> grupos por material) */
  function G_(S, chave) { return S[chave] || (S[chave] = novoG()); }
  function construir(plano, opc) {
    opc = opc || {}; var seg0 = opc.seg || 0, S = {}, ranges = [], stat = { tubos: 0, pecas: 0, juntas: 0 }, medidas = [];
    arr(plano.tubos).forEach(function (t) {
      var seg = seg0 || (t.rExt < 0.1 ? 12 : (t.rExt < 0.4 ? 16 : 20)), g = G_(S, t.chave), d = unit(sub(t.B, t.A)), L = len(sub(t.B, t.A)), ini = g.pos.length / 3, rEnd0 = 0, rEnd1 = 0, pvA = null, pvB = null, k;
      arr(plano.pvs).forEach(function (p) { if (String(p.id) === String(t.de)) pvA = p; if (String(p.id) === String(t.para)) pvB = p; });
      if (pvA) rEnd0 = pvA.rInt; if (pvB) rEnd1 = pvB.rInt;
      if (L <= rEnd0 + rEnd1 + 0.05) { rEnd0 = rEnd1 = 0; }
      var A0 = add(t.A, mul(d, rEnd0)), B0 = sub(t.B, mul(d, rEnd1)), Lu = len(sub(B0, A0)), np = Math.max(1, Math.round(Lu / t.lPeca)), pecas = [];
      for (k = 0; k < np; k++) {
        var f0 = k / np, f1 = (k + 1) / np, P0 = add(A0, mul(sub(B0, A0), f0)), P1 = add(A0, mul(sub(B0, A0), f1)), ret;
        if (t.forma === "retangular") { caixaOca(g, P0, P1, t.largInt, t.altInt, t.esp); ret = null; }
        else ret = tuboPeca(g, P0, P1, t.rExt, t.rInt, seg);
        pecas.push({ f0: f0, f1: f1, P0: P0, P1: P1, interno: ret });
        if (k > 0 && t.forma !== "retangular") { banda(g, P0, d, t.rExt, Math.max(0.006, t.esp * 0.5), 0.12, seg); stat.juntas++; }
        stat.pecas++;
      }
      if (t.forma === "retangular") for (k = 1; k < np; k++) { var Pj = add(A0, mul(sub(B0, A0), k / np)); quad(g, [Pj[0] - 0.01, Pj[1] - t.esp, Pj[2] - 0.01], [Pj[0] + 0.01, Pj[1] - t.esp, Pj[2] + 0.01], [Pj[0] + 0.01, Pj[1] + t.altInt + t.esp, Pj[2] + 0.01], [Pj[0] - 0.01, Pj[1] + t.altInt + t.esp, Pj[2] - 0.01]); }
      ranges.push({ chave: t.chave, v0: ini, v1: g.pos.length / 3, ref: t.ref, id: t.id }); stat.tubos++;
      medidas.push({ id: t.id, pecas: pecas, A0: A0, B0: B0 });
    });
    arr(plano.conexoes).forEach(function (c) { var g = novoG(); esferaG(g, c.r, 8); var tg = G_(S, "azul_agua"), base = tg.pos.length / 3, i; for (i = 0; i < g.pos.length; i += 3) pv(tg, [g.pos[i] + c.x, g.pos[i + 1] + c.y, g.pos[i + 2] + c.z], [g.nor[i], g.nor[i + 1], g.nor[i + 2]], g.uv[i / 3 * 2], g.uv[i / 3 * 2 + 1]); for (i = 0; i < g.idx.length; i++) tg.idx.push(g.idx[i] + base); });
    arr(plano.registros).forEach(function (r) {
      if (r.tipo === "hidrante") {   /* coluna do hidrante sobre o solo: corpo vermelho, bocais e tampa */
        var gv = G_(S, "vermelho"), ff = G_(S, "ferro"), y0 = r.terreno; cilYAt(gv, 0, 0.11, 0.9, 12, r.x, y0, r.z); cilYAt(gv, 0, 0.14, 0.12, 12, r.x, y0 + 0.9, r.z); cilYAt(ff, 0, 0.06, 0.12, 10, r.x + 0.16, y0 + 0.55, r.z); cilYAt(ff, 0, 0.06, 0.12, 10, r.x - 0.16, y0 + 0.55, r.z);
      } else if (r.tipo === "bomba") { var g2 = G_(S, "ferro_tubo"); caixaEixos(g2, r.x, r.y, r.z, 1.2, r.rExt * 2.6, r.rExt * 2.6);
      } else {   /* registro de gaveta enterrado: corpo, bonete e volante + a haste até a caixa do tampão (a tampa de ferro fundido fica no nível do terreno, instanciada à parte) */
        var fe = G_(S, "ferro_tubo"); cilYAt(fe, 0, r.rExt * 1.5, r.rExt * 2.4, 14, r.x, r.y - r.rExt * 1.2, r.z); cilYAt(fe, 0, 0.05, Math.max(0.2, r.terreno - 0.15 - (r.y + r.rExt * 1.2)), 8, r.x, r.y + r.rExt * 1.2, r.z);
        cilYAt(G_(S, "concreto_escuro"), 0.17, 0.22, Math.max(0.2, r.terreno - 0.12 - (r.y - r.rExt * 1.2)), 14, r.x, r.y - r.rExt * 1.2, r.z); }
    });
    arr(plano.reservatorios).forEach(function (q) {
      var gc = G_(S, "concreto"), top = q.yBase + q.alt;
      if (q.terreno < q.yBase - 0.2) cilYAt(gc, 0, Math.min(1.4, q.diam / 5), q.yBase - q.terreno, 14, q.x, q.terreno, q.z);   /* fuste do reservatório elevado */
      cilYAt(gc, q.diam / 2 - 0.25, q.diam / 2, q.alt, 36, q.x, q.yBase, q.z); cilYAt(gc, 0, q.diam / 2, 0.25, 36, q.x, q.yBase - 0.25, q.z); cilYAt(gc, 0, q.diam / 2 + 0.1, 0.2, 36, q.x, top, q.z);
    });
    arr(plano.testas).forEach(function (q) { var gc = G_(S, "concreto"); caixaEixos(gc, q.x, q.cotaFundo + 0.55, q.z, q.dm + 1.0, 1.1, 0.4); });
    arr(plano.terminais).forEach(function (q) { var gp = G_(S, "pvc_ocre"); cilYAt(gp, q.rInt, q.rInt + q.esp, Math.max(0.1, q.cotaTampao - q.cotaFundo), 14, q.x, q.cotaFundo, q.z); cilYAt(G_(S, "ferro"), 0, 0.12, 0.03, 14, q.x, q.cotaTampao - 0.01, q.z); });
    var tris = 0; Object.keys(S).forEach(function (k) { tris += S[k].idx.length / 3; });
    return { grupos: S, ranges: ranges, estat: { triangulos: tris, tubos: stat.tubos, pecas: stat.pecas, juntas: stat.juntas }, medidas: medidas };
  }
  function cilYAt(g, rI, rE, h, seg, x, y, z) { var t = novoG(); cilY(t, rI, rE, h, seg, 0); var base = g.pos.length / 3, i; for (i = 0; i < t.pos.length; i += 3) pv(g, [t.pos[i] + x, t.pos[i + 1] + y, t.pos[i + 2] + z], [t.nor[i], t.nor[i + 1], t.nor[i + 2]], t.uv[i / 3 * 2], t.uv[i / 3 * 2 + 1]); for (i = 0; i < t.idx.length; i++) g.idx.push(t.idx[i] + base); }

  /* peças de PV em geometria compartilhada (origem local; instanciadas com T(x, y, z) e escala em Y) */
  function geoPV(P) {
    var seg = 28, corpo = novoG(), laje = novoG(), cham = novoG(), fundo = novoG(), junta = novoG(), degrau = novoG();
    cilY(corpo, P.rInt, P.rInt + P.t, 1, seg, 0);
    cilY(laje, P.rChamIn, P.rInt + P.t, P.hLaje, seg, 0);
    cilY(cham, P.rChamIn, P.rChamOut, 1, 20, 0);
    cilY(fundo, 0, P.rInt + P.t, P.hLaje, seg, 0);
    cilY(junta, P.rInt + P.t - 0.01, P.rInt + P.t + 0.012, 0.035, seg, -0.0175);
    caixaEixos(degrau, 0, 0, 0, 0.30, 0.025, 0.025);
    return { corpo: corpo, laje: laje, chamine: cham, fundo: fundo, junta: junta, degrau: degrau };
  }
  /* quantas instâncias cada PV gera (para o teste e o relatório de desempenho) */
  function instanciasPV(pvp, P) {
    var yLajeTop = pvp.cotaTampao - 0.11 - P.hCham, yLaje = yLajeTop - P.hLaje, hCorpo = Math.max(0.2, yLaje - pvp.cotaFundo), juntas = Math.floor(hCorpo / P.hAnel), degraus = hCorpo > 0.9 ? Math.floor((hCorpo - 0.5) / 0.30) : 0;
    return { yLaje: yLaje, yLajeTop: yLajeTop, hCorpo: hCorpo, hCham: Math.max(0.2, (pvp.cotaTampao - 0.1) - yLajeTop), juntas: juntas, degraus: degraus };
  }

  /* ================================================================== CONFERÊNCIA DAS COTAS (a geometria contra o cálculo) */
  /* mede na geometria gerada: para n pontos ao longo do trecho, a cota da geratriz inferior INTERNA do sólido (menor y do anel interno da peça, interpolado) contra o fundo CALCULADO
     (esgoto/drenagem: cotaFundoMont/Jus; água: geratriz externa informada + parede). No PV, confere o tampão e o fundo do plano contra o nó do cálculo (res.listaNos). */
  function conferirCotas(plano, geom, opc) {
    opc = opc || {}; var n = opc.n || 5, tol = opc.tol || 5e-4, erros = [], pontos = 0, ok = true;
    arr(plano.tubos).forEach(function (t) {
      var md = arr(geom.medidas).filter(function (q) { return String(q.id) === String(t.id); })[0]; if (!md || !md.pecas.length) { erros.push("trecho " + t.id + ": sem geometria"); ok = false; return; }
      var Lh = Math.sqrt(Math.pow(t.B[0] - t.A[0], 2) + Math.pow(t.B[2] - t.A[2], 2)) || 1, k;
      for (k = 0; k < n; k++) {
        var f = (k + 0.5) / n, i0 = Math.min(md.pecas.length - 1, Math.floor(f * md.pecas.length)), pc = md.pecas[i0], ff = (f * md.pecas.length) - i0, yMed, Pm = [lerp(pc.P0[0], pc.P1[0], ff), 0, lerp(pc.P0[2], pc.P1[2], ff)];
        if (t.forma === "retangular") yMed = lerp(pc.P0[1], pc.P1[1], ff);
        else {   /* o vértice mais baixo de cada anel interno está sobre a geratriz inferior: interpola entre os dois anéis da peça */
          var la = null, lb = null; pc.interno.internoA.forEach(function (p) { if (!la || p[1] < la[1]) la = p; }); pc.interno.internoB.forEach(function (p) { if (!lb || p[1] < lb[1]) lb = p; });
          yMed = lerp(la[1], lb[1], ff); Pm = [lerp(la[0], lb[0], ff), 0, lerp(la[2], lb[2], ff)];
        }
        var fa = Math.sqrt(Math.pow(Pm[0] - t.A[0], 2) + Math.pow(Pm[2] - t.A[2], 2)) / Lh, yCalc = t.fundoMont != null ? lerp(t.fundoMont, t.fundoJus, fa) : (lerp(t.geratrizExtA, t.geratrizExtB, fa) + t.esp * Math.sqrt(1 + Math.pow((t.geratrizExtB - t.geratrizExtA) / Lh, 2)));   /* a parede medida na vertical é esp/cos(θ) */
        pontos++; if (Math.abs(yMed - yCalc) > tol) { ok = false; erros.push("trecho " + t.id + " ponto " + (k + 1) + "/" + n + ": geratriz inferior interna no sólido = " + r3(yMed) + " m, calculada = " + r3(yCalc) + " m"); }
      }
    });
    arr(plano.pvs).forEach(function (p) {
      var no = opc.res && opc.res.nos ? opc.res.nos[p.id] : null; if (!no) return; pontos += 2;
      if (Math.abs(p.cotaTampao - Number(no.cota)) > tol) { ok = false; erros.push("PV " + p.id + ": tampão em " + r3(p.cotaTampao) + " m, terreno do nó " + r3(Number(no.cota)) + " m"); }
      if (Math.abs(p.cotaFundo - Number(no.cotaFundoSaida)) > tol) { ok = false; erros.push("PV " + p.id + ": fundo em " + r3(p.cotaFundo) + " m, calculado " + r3(Number(no.cotaFundoSaida)) + " m"); }
    });
    return { ok: ok, pontos: pontos, erros: erros };
  }

  /* ================================================================== MONTAGEM NO THREE */
  function matThree(T, chave, opc) {
    var b = pbrDe(chave), vc = !!(opc && opc.vc);
    var VU = global.InfViaUI;
    if (VU && VU.materialVia && !vc) { try { var m0 = VU.materialVia(T, { cls: "infsolido", material: b.slug, pbr: { slug: b.slug, cor: b.cor, tom: b.tom || null, rug: b.rug, metal: b.metal, soRelevo: !!b.soRelevo }, pos: [0] }); if (m0) return m0; } catch (e) { /* cai no material liso */ } }
    var m = new T.MeshStandardMaterial({ roughness: b.rug, metalness: b.metal || 0, side: T.DoubleSide, vertexColors: vc });
    if (T.SRGBColorSpace && m.color.setRGB) m.color.setRGB(b.cor[0], b.cor[1], b.cor[2], T.SRGBColorSpace); else m.color.setRGB(b.cor[0], b.cor[1], b.cor[2]);
    return m;
  }
  function geoThree(T, g, comCor) {
    var ge = new T.BufferGeometry();
    ge.setAttribute("position", new T.Float32BufferAttribute(g.pos, 3)); ge.setAttribute("normal", new T.Float32BufferAttribute(g.nor, 3)); ge.setAttribute("uv", new T.Float32BufferAttribute(g.uv, 2));
    if (comCor) { var c = new Float32Array(g.pos.length); c.fill(1); ge.setAttribute("color", new T.BufferAttribute(c, 3)); }
    ge.setIndex(g.idx.length > 65000 ? new T.Uint32BufferAttribute(g.idx, 1) : new T.Uint32BufferAttribute(g.idx, 1)); return ge;
  }
  function noRay() {}
  /* o objeto da cena: malha ou instâncias, marcada para o NativBIM Cena (userData.infSolido + matNome) e sem seleção */
  function marcar(me, chave) { me.raycast = noRay; me.frustumCulled = false; me.userData.infSolido = true; me.userData.matNome = pbrDe(chave).nome; me.userData.matChave = chave; me.castShadow = true; me.receiveShadow = true; return me; }

  /* constrói o grupo THREE do plano. Devolve { grupo, estat, tubos:[{me, ranges}], raioX(on), resultado(fn|null), destruir() } */
  function montar(T, plano, opc) {
    opc = opc || {}; var grupo = new T.Group(), geoms = [], mats = [], raioX = opc.raioX !== false && opc.raioX != null, meshes = [], estat = { instancias: 0, desenhos: 0, triangulos: 0 };
    grupo.name = opc.nome || "inf-solidos";
    var geo = construir(plano, opc), tubosM = [], chaves = Object.keys(geo.grupos);
    chaves.forEach(function (k) {
      var g = geo.grupos[k]; if (!g.idx.length) return;
      var ge = geoThree(T, g, true), ma = matThree(T, k), me = marcar(new T.Mesh(ge, ma), k); geoms.push(ge); grupo.add(me); meshes.push(me); estat.desenhos++; estat.triangulos += g.idx.length / 3;
      tubosM.push({ me: me, chave: k, ranges: geo.ranges.filter(function (r) { return r.chave === k; }), matBase: ma });
    });
    function inst(g, chave, matrizes, calque) {   /* InstancedMesh com geometria compartilhada; calque = peça no nível do terreno (tampão, grelha): polygonOffset para não brigar com o terreno coplanar, a cota não muda */
      if (!matrizes.length || !g.idx.length) return null;
      var ge = geoThree(T, g, false), ma = matThree(T, chave), im; if (calque) { ma = ma.clone(); ma.polygonOffset = true; ma.polygonOffsetFactor = -4; ma.polygonOffsetUnits = -4; mats.push(ma); } im = marcar(new T.InstancedMesh(ge, ma, matrizes.length), chave); geoms.push(ge); var i;
      for (i = 0; i < matrizes.length; i++) im.setMatrixAt(i, matrizes[i]); im.instanceMatrix.needsUpdate = true; im.count = matrizes.length; grupo.add(im); meshes.push(im);
      estat.instancias += matrizes.length; estat.desenhos++; estat.triangulos += (g.idx.length / 3) * matrizes.length; return im;
    }
    function M(x, y, z, sx, sy, sz, ry) { var q = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ry || 0); return new T.Matrix4().compose(new T.Vector3(x, y, z), q, new T.Vector3(sx == null ? 1 : sx, sy == null ? 1 : sy, sz == null ? 1 : sz)); }
    /* ---- PVs: um conjunto de peças instanciadas por tipo de anel (Ø interno) */
    var porTipo = {}; arr(plano.pvs).forEach(function (p) { var k = p.dInt.toFixed(2); (porTipo[k] = porTipo[k] || []).push(p); });
    Object.keys(porTipo).forEach(function (k) {
      var lista = porTipo[k], p0 = lista[0], P = { rInt: p0.rInt, t: p0.t, hLaje: 0.15, rChamIn: 0.30, rChamOut: 0.40, hCham: 0.60, hAnel: 0.60 }, geos = geoPV(P);
      var mCorpo = [], mLaje = [], mCham = [], mFundo = [], mJunta = [], mDegrau = [];
      lista.forEach(function (p) {
        var q = instanciasPV(p, P);
        mCorpo.push(M(p.x, p.cotaFundo, p.z, 1, q.hCorpo, 1)); mLaje.push(M(p.x, q.yLaje, p.z)); mCham.push(M(p.x, q.yLajeTop, p.z, 1, q.hCham, 1)); mFundo.push(M(p.x, p.cotaFundo - P.hLaje, p.z));
        var j; for (j = 1; j <= q.juntas; j++) mJunta.push(M(p.x, p.cotaFundo + j * P.hAnel, p.z));
        for (j = 0; j < q.degraus; j++) mDegrau.push(M(p.x + (P.rInt - 0.02), p.cotaFundo + 0.35 + j * 0.30, p.z, 1, 1, 1, 0));
      });
      inst(geos.corpo, "concreto", mCorpo); inst(geos.laje, "concreto", mLaje); inst(geos.chamine, "concreto", mCham); inst(geos.fundo, "concreto_escuro", mFundo); inst(geos.junta, "concreto_escuro", mJunta); inst(geos.degrau, "ferro", mDegrau);
    });
    var F = FM();
    /* ---- tampões de ferro fundido (uma geometria da família do DNIT, instanciada) */
    var tampoes = [].concat(arr(plano.pvs).map(function (p) { return { x: p.x, y: p.cotaTampao, z: p.z }; }), arr(plano.registros).filter(function (r) { return r.tipo === "registro"; }).map(function (r) { return { x: r.x, y: r.terreno, z: r.z, esc: 0.45 }; }));
    if (tampoes.length) {
      var famPV = F && F.pocoVisita ? F.pocoVisita({ centro: [0, 0], y: 0, D: 80, nervuras: true }) : null;
      if (famPV) famPV.grupos.forEach(function (gp) { inst({ pos: gp.pos, nor: gp.nor, uv: gp.uv, idx: gp.idx }, gp.materialKey === "vazio" ? "vazio" : "ferro_fundido", tampoes.map(function (t) { return M(t.x, t.y, t.z, t.esc || 1, 1, t.esc || 1); }), true); });
      else { var gt = novoG(); cilY(gt, 0, 0.365, 0.03, 24, -0.02); inst(gt, "ferro", tampoes.map(function (t) { return M(t.x, t.y, t.z); }), true); }
    }
    /* ---- bocas de lobo: a família (guia-chapéu / grelha) + a caixa de concreto abaixo, giradas pela direção da sarjeta */
    ["BLS", "BLG"].forEach(function (tp) {
      var lista = arr(plano.bocas).filter(function (b) { return b.tipo === tp; }); if (!lista.length || !F || !F.bocaDeLobo) return;
      var bl = F.bocaDeLobo({ ponto: [0, 0], yRua: 0, tang: [1, 0], fora: [0, 1], tipo: tp, h: 1 });
      function Mb(b, dy) { var m = new T.Matrix4(); m.set(b.tang[0], 0, b.fora[0], b.x, 0, 1, 0, b.y + (dy || 0), b.tang[1], 0, b.fora[1], b.z, 0, 0, 0, 1); return m; }
      bl.grupos.forEach(function (gp) { inst({ pos: gp.pos, nor: gp.nor, uv: gp.uv, idx: gp.idx }, gp.materialKey || "concreto", lista.map(function (b) { return Mb(b, 0); }), true); });
      var cx = novoG(); caixaEixos(cx, 0, -0.5, 0.12 + 0.39 + 0.0, 1.4, 1.0, 1.18);   /* caixa: 1,00 x 0,78 interna + paredes 0,20; profundidade unitária, escalada pela cota */
            inst(cx, "concreto_escuro", lista.map(function (b) { var m = Mb(b, 0); return m.multiply(new T.Matrix4().makeTranslation(0, -0.12, 0)).multiply(new T.Matrix4().makeScale(1, Math.max(0.5, b.h), 1)); }));
    });
    /* ---- conexões (esferas) da rede de água ficam na malha mesclada; aqui nada mais */
    /* ---- raio-X: o terreno esconde o que está abaixo; ligado, as peças são desenhadas depois com a profundidade limpa (as peças continuam se escondendo entre si) */
    var limpa = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
    limpa.geometry.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); limpa.frustumCulled = false; limpa.raycast = noRay; limpa.renderOrder = 998; limpa.visible = false; limpa.userData.infLimpa = true;
    limpa.onBeforeRender = function (rr) { try { rr.clearDepth(); } catch (e) { /* sem renderer */ } };
    grupo.add(limpa); mats.push(limpa.material); geoms.push(limpa.geometry);
    function aplicarRaioX() { limpa.visible = raioX; meshes.forEach(function (me) { me.renderOrder = raioX ? 999 : 0; }); }
    aplicarRaioX();
    /* ---- cor por resultado: material com cor por vértice só nos tubos, pintada por trecho */
    var matRes = new T.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.5, metalness: 0.1, side: T.DoubleSide }); mats.push(matRes); var resultadoOn = false;
    function pintar(fn) {
      tubosM.forEach(function (o) {
        var ca = o.me.geometry.getAttribute("color"); if (!ca) return; o.ranges.forEach(function (r) { var c = fn ? fn(r.ref, r) : null, rr = 1, gg = 1, bb = 1; if (c != null) { var cc = new T.Color(c); rr = cc.r; gg = cc.g; bb = cc.b; } else return;
          var v; for (v = r.v0; v < r.v1; v++) ca.setXYZ(v, rr, gg, bb); }); ca.needsUpdate = true; o.me.material = fn ? matRes : o.matBase;
      });
    }
    return {
      ok: true, grupo: grupo, estat: estat, geo: geo, tubos: tubosM,
      raioX: function (on) { raioX = !!on; aplicarRaioX(); },
      resultado: function (fn) { resultadoOn = !!fn; pintar(fn || null); return resultadoOn; },
      resultadoLigado: function () { return resultadoOn; },
      destruir: function () { if (grupo.parent) grupo.parent.remove(grupo); geoms.forEach(function (g) { if (g && g.dispose) g.dispose(); }); mats.forEach(function (m) { if (m && m.dispose) m.dispose(); }); }
    };
  }

  /* ================================================================== API DA CENA (esgoto, drenagem, água): devolve o controlador no mesmo formato dos visualizadores de linhas */
  function ctrlBase(cena, plano, nome, opc) {
    var T = cena && cena.THREE, sc = cena && cena.scene; if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    var s = montar(T, plano, { nome: nome, raioX: opc.raioX !== false });
    sc.add(s.grupo); s.plano = plano; s.cena = cena; s.opc = opc; return s;   /* envolver() é chamado pelo visualizador, que sabe pintar o mapa dele */
  }
  function esgoto(cena, m, res, opc) { opc = opc || {}; var plano = planejarGravidade("esgoto", m, res, opc); if (!plano.ok) return plano; return ctrlBase(cena, plano, "inf-esgoto", opc); }
  function drenagem(cena, m, res, opc) { opc = opc || {}; var plano = planejarGravidade("dren", m, res, opc); if (!plano.ok) return plano; return ctrlBase(cena, plano, "inf-drenagem", opc); }
  function agua(cena, m, opc) { opc = opc || {}; var plano = planejarAgua(m, opc); if (!plano.ok) return plano; return ctrlBase(cena, plano, "inf-rede", opc); }

  /* ================================================================== TANQUE */
  /* recorte de polígono 3D por um semiespaço: dist(p) >= 0 fica (Sutherland-Hodgman, y interpolado) */
  function recorta(P, dist) {
    var o = [], i, a, b, da, db; for (i = 0; i < P.length; i++) { a = P[i]; b = P[(i + 1) % P.length]; da = dist(a); db = dist(b); if (da >= 0) o.push(a); if ((da > 0 && db < 0) || (da < 0 && db > 0)) { var f = da / (da - db); o.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)]); } }
    return o;
  }
  function fan(P, dest) { var i; for (i = 1; i + 1 < P.length; i++) dest.push([P[0], P[i], P[i + 1]]); }
  function cortaNivel(tr, h) {   /* triângulo cortado pelo plano y = h -> { abaixo, acima } */
    var abaixo = [], acima = []; fan(recorta(tr, function (p) { return h - p[1]; }), abaixo); fan(recorta(tr, function (p) { return p[1] - h; }), acima); return { abaixo: abaixo, acima: acima };
  }
  /* o que sobra do triângulo fora do retângulo (centro, eixos unitários e1 = ao longo, e2 = para fora, meias medidas h1, h2) em planta */
  function foraRetangulo(tr, R) {
    var pecas = [], poly = tr, i, defs = [
      function (p) { return ((p[0] - R.c[0]) * R.e1[0] + (p[2] - R.c[1]) * R.e1[1]) - R.h1; }, function (p) { return -((p[0] - R.c[0]) * R.e1[0] + (p[2] - R.c[1]) * R.e1[1]) - R.h1; },
      function (p) { return ((p[0] - R.c[0]) * R.e2[0] + (p[2] - R.c[1]) * R.e2[1]) - R.h2; }, function (p) { return -((p[0] - R.c[0]) * R.e2[0] + (p[2] - R.c[1]) * R.e2[1]) - R.h2; }];
    for (i = 0; i < 4; i++) { var d = defs[i], fora = recorta(poly, d); if (fora.length >= 3) fan(fora, pecas); poly = recorta(poly, function (p) { return -d(p); }); if (poly.length < 3) break; }
    return pecas;
  }
  function alturaSup(todos, x, z) {   /* y da superfície de projeto no ponto (x,z): o triângulo que contém o ponto em planta */
    var i, t, a, b, c, d = 0, u, v, w;
    for (i = 0; i < todos.length; i++) { t = todos[i]; a = t[0]; b = t[1]; c = t[2]; d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]); if (Math.abs(d) < 1e-12) continue;
      u = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / d; v = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d; w = 1 - u - v;
      if (u >= -1e-9 && v >= -1e-9 && w >= -1e-9) return u * a[1] + v * b[1] + w * c[1]; }
    return null;
  }
  function planejarTanque(res, opc) {
    opc = opc || {}; var plano = novoPlano("tanque");
    if (!res || !res.ok || !res.g) return { ok: false, motivo: "Calcule o tanque antes." };
    var g = res.g, IT = global.InfTanque || (typeof require === "function" ? (function () { try { return require("./inftanque.js"); } catch (e) { return null; } })() : null);
    if (!IT || !IT.triangulos) return { ok: false, motivo: "Motor do tanque não carregou." };
    var NA = g.NA, Zc = g.Zc, cuba = [], cubaAlta = [], dique = [], crista = [];
    arr(res.pecas).forEach(function (pc) {
      IT.triangulos(pc.poly, pc.pl).forEach(function (tr) {
        if (pc.tipo === "corte") { var c = cortaNivel(tr, NA); c.abaixo.forEach(function (q) { cuba.push(q); }); c.acima.forEach(function (q) { cubaAlta.push(q); }); }
        else { var plana = Math.abs(pc.pl.b) < 1e-9 && Math.abs(pc.pl.c) < 1e-9, c2 = cortaNivel(tr, NA); c2.abaixo.forEach(function (q) { cuba.push(q); }); c2.acima.forEach(function (q) { (plana ? crista : dique).push(q); }); }   /* o talude interno do dique também é molhado abaixo do NA */
      });
    });
    var todos = cuba.concat(cubaAlta, dique, crista), u = g.u, cx = 0, cz = 0; g.F.forEach(function (q) { cx += q[0] / g.F.length; cz += q[1] / g.F.length; });
    /* monge: no ponto mais fundo (o dreno informado ou o lado do contorno de maior s ao longo da direção do dreno), a 1,00 m do pé do talude para dentro */
    var dr = opc.dreno && fin(opc.dreno[0]) ? [opc.dreno[0], opc.dreno[1]] : null;
    if (!dr) { var melhor = -Infinity, ps = []; g.F.forEach(function (q) { var s = q[0] * u[0] + q[1] * u[1]; if (s > melhor + 1e-9) { melhor = s; ps = [q]; } else if (Math.abs(s - melhor) <= 1e-9) ps.push(q); }); dr = [0, 0]; ps.forEach(function (q) { dr[0] += q[0] / ps.length; dr[1] += q[1] / ps.length; }); }
    var dv = unit([cx - dr[0], 0, cz - dr[1]]), mg = [dr[0] + dv[0] * 1.0, dr[1] + dv[2] * 1.0], yFundoMg = g.pf.a + g.pf.b * mg[0] + g.pf.c * mg[1];
    plano.monge = { x: mg[0], z: mg[1], yFundo: yFundoMg, yTopo: Zc, rInt: 0.30, rExt: 0.42 };
    var ptIn = function (px, pz, P) { var d = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) { if (((P[i][1] > pz) !== (P[j][1] > pz)) && (px < (P[j][0] - P[i][0]) * (pz - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) d = !d; } return d; }, alcance = 0;
    while (alcance < 400 && ptIn(mg[0] + u[0] * alcance, mg[1] + u[1] * alcance, g.Cout)) alcance += 0.5;
    plano.saida = { A: [mg[0], yFundoMg - 0.10 + 0.165, mg[1]], B: [mg[0] + u[0] * (alcance + 2.0), yFundoMg - 0.10 + 0.165, mg[1] + u[1] * (alcance + 2.0)], rInt: 0.15, esp: 0.012, fonte: "Embrapa 2013 p. 129 (base da tubulação ~10 cm abaixo do fundo); Ø 0,30 m e parede: " + FONTE_INICIAL };
    /* extravasor: soleira na cota informada (ou o NA), largura informada (ou 1,00 m); a POSIÇÃO não consta nas ops: crista, face oposta ao dreno. O vão é ABERTO no dique (recorte em planta). */
    var ex = opc.ex || {}, cotaS = num(ex.cotaSoleira, NA), Lv = Math.max(0.5, num(ex.L, 1.0)), oposto = -Infinity, pe = null;
    g.C.forEach(function (q) { var s = -(q[0] * u[0] + q[1] * u[1]); if (s > oposto) { oposto = s; pe = q; } });
    var uc = unit([pe[0] - cx, 0, pe[1] - cz]), px0 = pe[0] + uc[0] * (g.crista / 2), pz0 = pe[1] + uc[2] * (g.crista / 2), e2 = [uc[0], uc[2]], e1 = [-e2[1], e2[0]], lIn = 0, lOut = 0, y;
    for (lIn = 0; lIn > -60; lIn -= 0.25) { y = alturaSup(todos, px0 + e2[0] * lIn, pz0 + e2[1] * lIn); if (y == null || y <= cotaS + 0.02) break; }
    for (lOut = 0; lOut < 80; lOut += 0.25) { y = alturaSup(todos, px0 + e2[0] * lOut, pz0 + e2[1] * lOut); if (y == null || y <= cotaS + 0.02) break; }
    var R = { c: [px0 + e2[0] * (lIn + lOut) / 2, pz0 + e2[1] * (lIn + lOut) / 2], e1: e1, e2: e2, h1: Lv / 2, h2: (lOut - lIn) / 2 };
    function abrir(lista) { var o = []; lista.forEach(function (t) { foraRetangulo(t, R).forEach(function (q) { o.push(q); }); }); return o; }
    plano.tri = { cuba: cuba, cubaAlta: abrir(cubaAlta), dique: abrir(dique), crista: abrir(crista) };
    plano.extravasor = { x: px0, z: pz0, cotaSoleira: cotaS, L: Lv, topo: Zc, dir: e2, ao: e1, lIn: lIn, lOut: lOut, informado: fin(num(ex.cotaSoleira, NaN)), retangulo: R };
    plano.extravasor.paredes = [-1, 1].map(function (sd) { var pts = [], l; for (l = lIn; l <= lOut + 1e-9; l += 0.25) { var X = px0 + e2[0] * l + e1[0] * sd * Lv / 2, Z = pz0 + e2[1] * l + e1[1] * sd * Lv / 2, yy = alturaSup(todos, px0 + e2[0] * l + e1[0] * sd * (Lv / 2 + 0.05), pz0 + e2[1] * l + e1[1] * sd * (Lv / 2 + 0.05)); pts.push([X, yy == null ? cotaS : Math.max(cotaS, yy), Z]); } return pts; });
    if (!plano.extravasor.informado) plano.avisos.push("Extravasor: cota da soleira e largura não informadas nas ops; desenhado na cota do NA com 1,00 m (valor de visualização).");
    plano.avisos.push("Posição do extravasor e do monge não constam nas ops: o monge fica no ponto do dreno e o extravasor na crista, na face oposta ao dreno.");
    plano.nivel = { NA: NA, Zc: Zc, cotaFundo: g.cotaFundo };
    return plano;
  }
  function tanque(cena, res, opc) {
    opc = opc || {}; var T = cena && cena.THREE, sc = cena && cena.scene; if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    var plano = planejarTanque(res, opc); if (!plano.ok) return plano;
    var g0 = res.g, IT = global.InfTanque, grupo = new T.Group(), geoms = [], mats = [], raioX = opc.raioX !== false, meshes = []; grupo.name = "inf-tanque";
    function malhaTris(tris, chave) {
      if (!tris.length) return null; var g = novoG(), i, k;
      tris.forEach(function (t) { var n = unit(cross(sub(t[1], t[0]), sub(t[2], t[0]))); if (n[1] < 0) { n = mul(n, -1); t = [t[0], t[2], t[1]]; } var b = g.pos.length / 3; for (k = 0; k < 3; k++) pv(g, t[k], n, t[k][0], t[k][2]); g.idx.push(b, b + 1, b + 2); });
      var ge = geoThree(T, g, false), ma = matThree(T, chave), me = marcar(new T.Mesh(ge, ma), chave); geoms.push(ge); grupo.add(me); meshes.push(me); void i; return me;
    }
    malhaTris(plano.tri.cuba, "solo_molhado"); malhaTris(plano.tri.cubaAlta, "grama_tq"); malhaTris(plano.tri.dique, "grama_tq"); malhaTris(plano.tri.crista, "cascalho");
    /* monge: torre de concreto oca da cota do fundo à da crista, com a soleira de tábuas (stoplogs) e o tubo de saída */
    var g1 = novoG(), mg = plano.monge; cilY(g1, mg.rInt, mg.rExt, mg.yTopo - mg.yFundo + 0.1, 20, 0);
    var mm = marcar(new T.Mesh(geoThree(T, g1, false), matThree(T, "concreto")), "concreto"); mm.position.set(mg.x, mg.yFundo - 0.1, mg.z); geoms.push(mm.geometry); grupo.add(mm); meshes.push(mm);
    var gl = novoG(); cilY(gl, 0, mg.rExt + 0.02, 0.05, 20, 0); var tampa = marcar(new T.Mesh(geoThree(T, gl, false), matThree(T, "ferro")), "ferro"); tampa.position.set(mg.x, mg.yTopo + 0.0, mg.z); geoms.push(tampa.geometry); grupo.add(tampa); meshes.push(tampa);
    var gs = novoG(); tuboPeca(gs, plano.saida.A, plano.saida.B, plano.saida.rInt + plano.saida.esp, plano.saida.rInt, 20); var ts = marcar(new T.Mesh(geoThree(T, gs, false), matThree(T, "pvc_ocre")), "pvc_ocre"); geoms.push(ts.geometry); grupo.add(ts); meshes.push(ts);
    /* extravasor: o vão ABERTO no dique (planejarTanque recortou os triângulos), piso de concreto na cota da soleira, paredes laterais até a superfície de projeto e a testa a jusante */
    var ev = plano.extravasor, ge = novoG(), e2 = ev.dir, e1 = ev.ao, Lh2 = ev.L / 2, y0 = ev.cotaSoleira;
    function P3(l, lat, y) { return [ev.x + e2[0] * l + e1[0] * lat, y, ev.z + e2[1] * l + e1[1] * lat]; }
    quad(ge, P3(ev.lIn, -Lh2, y0), P3(ev.lIn, Lh2, y0), P3(ev.lOut, Lh2, y0), P3(ev.lOut, -Lh2, y0));
    quad(ge, P3(ev.lIn, -Lh2, y0 - 0.30), P3(ev.lOut, -Lh2, y0 - 0.30), P3(ev.lOut, Lh2, y0 - 0.30), P3(ev.lIn, Lh2, y0 - 0.30));
    quad(ge, P3(ev.lOut, -Lh2, y0 - 0.30), P3(ev.lOut, -Lh2, y0), P3(ev.lOut, Lh2, y0), P3(ev.lOut, Lh2, y0 - 0.30));
    ev.paredes.forEach(function (pts, ip) { var k2; for (k2 = 0; k2 + 1 < pts.length; k2++) { var a = pts[k2], b = pts[k2 + 1]; quad(ge, [a[0], y0, a[2]], [b[0], y0, b[2]], [b[0], b[1] + 0.12, b[2]], [a[0], a[1] + 0.12, a[2]]); } void ip; });
    var me2 = marcar(new T.Mesh(geoThree(T, ge, false), matThree(T, "concreto")), "concreto"); geoms.push(me2.geometry); grupo.add(me2); meshes.push(me2);
    /* água: lâmina na cota do NA (o nível sobe e desce com ctrl.nivel) */
    var mW = new T.MeshStandardMaterial({ color: 0x2b86c0, side: T.DoubleSide, transparent: true, opacity: 0.72, roughness: 0.05, metalness: 0 }); mats.push(mW); var malhaA = null;
    function agua(h) {
      if (malhaA) { grupo.remove(malhaA); malhaA.geometry.dispose(); malhaA = null; }
      var R = IT.nivel(g0, h); ctrl.h = h; ctrl.vol = R.V; if (R.poly.length < 3) return; var tris = [], i;
      for (i = 1; i + 1 < R.poly.length; i++) tris.push([[R.poly[0][0], h, R.poly[0][1]], [R.poly[i][0], h, R.poly[i][1]], [R.poly[i + 1][0], h, R.poly[i + 1][1]]]);
      var gg = novoG(), k; tris.forEach(function (t) { var b = gg.pos.length / 3; for (k = 0; k < 3; k++) pv(gg, t[k], [0, 1, 0], t[k][0], t[k][2]); gg.idx.push(b, b + 1, b + 2); });
      malhaA = new T.Mesh(geoThree(T, gg, false), mW); malhaA.raycast = noRay; malhaA.renderOrder = raioX ? 1001 : 20; malhaA.userData.infSolido = true; malhaA.userData.matNome = "Água"; grupo.add(malhaA);
    }
    var limpa = new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false })); limpa.geometry.setAttribute("position", new T.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
    limpa.frustumCulled = false; limpa.raycast = noRay; limpa.renderOrder = 998; limpa.visible = false; limpa.onBeforeRender = function (rr) { try { rr.clearDepth(); } catch (e) { /* sem renderer */ } }; grupo.add(limpa); mats.push(limpa.material); geoms.push(limpa.geometry);
    function aplicar() { limpa.visible = raioX; meshes.forEach(function (me) { me.renderOrder = raioX ? 999 : 0; }); if (malhaA) malhaA.renderOrder = raioX ? 1001 : 20; }
    var ctrl = { ok: true, grupo: grupo, plano: plano, h: g0.NA, vol: res.agua && res.agua.volume };
    ctrl.nivel = function (f) { var h = g0.cotaFundo + (g0.NA - g0.cotaFundo) * Math.max(0, Math.min(1, f)); agua(Math.max(h, g0.cotaFundo + 1e-4)); aplicar(); };
    ctrl.raioX = function (on) { raioX = !!on; aplicar(); };
    ctrl.destruir = function () { if (grupo.parent) grupo.parent.remove(grupo); geoms.forEach(function (x) { if (x && x.dispose) x.dispose(); }); mats.forEach(function (x) { if (x && x.dispose) x.dispose(); }); if (malhaA && malhaA.geometry) malhaA.geometry.dispose(); };
    ctrl.estat = { malhas: meshes.length }; agua(g0.NA); aplicar(); sc.add(grupo); return ctrl;
  }

  /* ================================================================== CORTE DO TERRENO (vala, berço, reaterro e escoramento) */
  /* corteMalhas(plano, o): o = { trecho, lado (+1/-1), largura (m, profundidade lateral do bloco), estado: "aberta"|"reaterrada"|"meio", terreno(x,z), berco (m), escDe (m), tipoEscoramento, margem }
     Coordenadas locais: s ao longo do trecho (0 = PV de montante), l lateral (0 = plano do corte, + para o lado mantido), y cota. Devolve grupos por material e o resumo (vala, escoramento, camadas). */
  function corteMalhas(plano, o) {
    o = o || {}; var t = arr(plano.tubos).filter(function (q) { return String(q.id) === String(o.trecho); })[0]; if (!t) return { ok: false, motivo: "Trecho " + o.trecho + " não existe na rede." };
    var lado = o.lado === -1 ? -1 : 1, lW = num(o.largura, 5), estado = o.estado || "meio", berco = num(o.berco, 0.10), escDe = num(o.escDe, 1.25), passo = 0.5, vegH = 0.30, lat = -0.0005;
    var ax = t.A[0], az = t.A[2], dx = t.B[0] - ax, dz = t.B[2] - az, L = Math.sqrt(dx * dx + dz * dz), ex = dx / L, ez = dz / L, wx = -ez * lado, wz = ex * lado;
    function W(s, l, y) { return [ax + ex * s + wx * l, y, az + ez * s + wz * l]; }
    var pvA = arr(plano.pvs).filter(function (p) { return String(p.id) === String(t.de); })[0], pvB = arr(plano.pvs).filter(function (p) { return String(p.id) === String(t.para); })[0];
    var riA = pvA ? pvA.rInt : 0, riB = pvB ? pvB.rInt : 0, reA = pvA ? pvA.rInt + pvA.t : 0, reB = pvB ? pvB.rInt + pvB.t : 0;
    function ter(s, l) {
      if (o.terreno) { var p = W(s, l, 0), v = o.terreno(p[0], p[2]); if (fin(v)) return v; }
      var ya = pvA ? pvA.cotaTampao : (t.fundoMont != null ? t.fundoMont + t.dnInt + 1.2 : t.geratrizExtA + 1.2), yb = pvB ? pvB.cotaTampao : (t.fundoJus != null ? t.fundoJus + t.dnInt + 1.2 : t.geratrizExtB + 1.2);
      return lerp(ya, yb, Math.max(0, Math.min(1, s / L)));
    }
    var invA = t.fundoMont != null ? t.fundoMont : t.geratrizExtA + t.esp, invB = t.fundoJus != null ? t.fundoJus : t.geratrizExtB + t.esp;
    function inv(s) { return lerp(invA, invB, Math.max(0, Math.min(1, s / L))); }
    var H = t.forma === "retangular" ? t.altInt : t.dnInt, Wt = t.forma === "retangular" ? t.largInt + 2 * t.esp : t.dnExt;
    function yBase(s) { return inv(s) - t.esp; } function yTopo(s) { return inv(s) + H + t.esp; } function yF(s) { return yBase(s) - berco; }
    var VDd = VD(), avisos = [], wVala = null, dnMm = Math.round(t.dnInt * 1000), hMed = ter(L / 2, 0) - yF(L / 2);
    if (o.larguraVala > 0) wVala = o.larguraVala;
    else if (o.tipoEscoramento && VDd && VDd.largura) { var lr = VDd.largura(plano.sistema === "agua" ? "agua" : "esgoto", dnMm, hMed, o.tipoEscoramento); if (lr.ok) wVala = lr.largura; else avisos.push("Largura da vala por tabela indisponível (" + lr.motivo + "): DN externo + 0,60 m."); }
    if (!(wVala > 0)) { wVala = Wt + 0.60; if (!o.tipoEscoramento) avisos.push("Largura da vala de visualização (DN externo + 0,30 m por lado): informe o tipo de escoramento para usar a NBR 17015:2023, Anexo B."); }
    var hwT = wVala / 2, hwP = Math.max(hwT, Math.max(reA, reB) + 0.5), eA = reA + 0.5, eB = reB + 0.5, sv0 = -eA, sv1 = L + eB, m = num(o.margem, 3), s0 = sv0 - m, s1 = sv1 + m;
    var yBot = Math.min(yF(0), yF(L)) - num(o.fundoBloco, 1.0), S = {}, info = { escoramento: [], camadas: 0, reaterro: null, aberta: null };
    function hw(s) { return (s < reA + 0.5 || s > L - reB - 0.5) ? hwP : hwT; }
    function Gm(c) { return S[c] || (S[c] = novoG()); }
    function amostras(a, b) { var n = Math.max(1, Math.ceil((b - a) / passo - 1e-9)), r = [], i; for (i = 0; i <= n; i++) r.push(a + (b - a) * i / n); return r; }
    function faixaEm(c, l, sa, sb, lo, hi) { var g = Gm(c), ss = amostras(sa, sb), i; for (i = 0; i + 1 < ss.length; i++) { var a = ss[i], b = ss[i + 1], la = lo(a), lb = lo(b), ha = Math.max(hi(a), la), hb = Math.max(hi(b), lb); if (ha - la < 1e-6 && hb - lb < 1e-6) continue; quad(g, W(a, l, la), W(b, l, lb), W(b, l, hb), W(a, l, ha)); } }
    function capSolo(sa, sb, lo, hi) { var meio = function (s) { return Math.max(lo(s), hi(s) - vegH); }; faixaEm("solo", 0, sa, sb, lo, meio); faixaEm("vegetal", 0, sa, sb, meio, hi); }
    var flatBot = function () { return yBot; }, tAxis = function (s) { return ter(s, 0); };
    /* a) o plano do corte (l = 0): solo natural abaixo do fundo da vala e fora dela, com a faixa vegetal em cima */
    capSolo(s0, sv0, flatBot, tAxis); capSolo(sv1, s1, flatBot, tAxis); capSolo(sv0, sv1, flatBot, yF);
    /* b) parede da vala (lado de dentro do bloco), os degraus entre vala e cava do PV, o piso e as testas */
    var segs = amostras(sv0, sv1), i;
    for (i = 0; i + 1 < segs.length; i++) {
      var sa = segs[i], sb = segs[i + 1], h = hw((sa + sb) / 2), ta = ter(sa, h), tb = ter(sb, h), tmA = Math.max(yF(sa), ta - vegH), tmB = Math.max(yF(sb), tb - vegH);
      quad(Gm("solo"), W(sa, h, yF(sa)), W(sb, h, yF(sb)), W(sb, h, tmB), W(sa, h, tmA)); quad(Gm("vegetal"), W(sa, h, tmA), W(sb, h, tmB), W(sb, h, tb), W(sa, h, ta));
      quad(Gm("solo_molhado"), W(sa, 0, yF(sa)), W(sb, 0, yF(sb)), W(sb, h, yF(sb)), W(sa, h, yF(sa)));
      if (i > 0) { var hp = hw((segs[i - 1] + sa) / 2); if (hp !== h) { var lo2 = Math.min(h, hp), hi2 = Math.max(h, hp); quad(Gm("solo"), W(sa, lo2, yF(sa)), W(sa, hi2, yF(sa)), W(sa, hi2, ter(sa, hi2)), W(sa, lo2, ter(sa, lo2))); } }
    }
    [[sv0, hw(sv0 + 0.01)], [sv1, hw(sv1 - 0.01)]].forEach(function (e) { var s = e[0], h2 = e[1], a1 = Math.max(yF(s), ter(s, 0) - vegH), a2 = Math.max(yF(s), ter(s, h2) - vegH);
      quad(Gm("solo"), W(s, 0, yF(s)), W(s, h2, yF(s)), W(s, h2, a2), W(s, 0, a1)); quad(Gm("vegetal"), W(s, 0, a1), W(s, h2, a2), W(s, h2, ter(s, h2)), W(s, 0, ter(s, 0))); });
    /* c) as faces de fora do bloco (lado oposto e as duas pontas) e a base */
    var segsO = amostras(s0, s1);
    for (i = 0; i + 1 < segsO.length; i++) { var oa = segsO[i], ob = segsO[i + 1], tA = ter(oa, lW), tB = ter(ob, lW); quad(Gm("solo"), W(oa, lW, yBot), W(ob, lW, yBot), W(ob, lW, Math.max(yBot, tB - vegH)), W(oa, lW, Math.max(yBot, tA - vegH))); quad(Gm("vegetal"), W(oa, lW, Math.max(yBot, tA - vegH)), W(ob, lW, Math.max(yBot, tB - vegH)), W(ob, lW, tB), W(oa, lW, tA)); }
    [s0, s1].forEach(function (s) { var ls = amostras(0, lW), j; for (j = 0; j + 1 < ls.length; j++) { var l0 = ls[j], l1 = ls[j + 1], ta2 = ter(s, l0), tb2 = ter(s, l1); quad(Gm("solo"), W(s, l0, yBot), W(s, l1, yBot), W(s, l1, Math.max(yBot, tb2 - vegH)), W(s, l0, Math.max(yBot, ta2 - vegH))); quad(Gm("vegetal"), W(s, l0, Math.max(yBot, ta2 - vegH)), W(s, l1, Math.max(yBot, tb2 - vegH)), W(s, l1, tb2), W(s, l0, ta2)); } });
    quad(Gm("solo_molhado"), W(s0, 0, yBot), W(s1, 0, yBot), W(s1, lW, yBot), W(s0, lW, yBot));
    /* d) berço de areia sob o tubo (entre os PVs): do fundo da vala à base externa do tubo */
    var sb0 = pvA ? reA : 0, sb1 = pvB ? L - reB : L;
    faixaEm("areia", 0, sb0, sb1, yF, yBase); quad(Gm("areia"), W(sb0, 0, yBase(sb0)), W(sb1, 0, yBase(sb1)), W(sb1, hwT, yBase(sb1)), W(sb0, hwT, yBase(sb0)));
    /* e) estado da vala: aberta | reaterrada | meio (reaterro de 0 a L/2); camadas de 0,20 m acima do topo externo do tubo (NBR 17015:2023 4.2.10.3) */
    var sR = estado === "aberta" ? 0 : (estado === "reaterrada" ? L : L / 2);
    info.reaterro = sR > 0 ? [0, sR] : null; info.aberta = sR < L ? [sR, L] : null;
    if (sR > 0) {
      var trechos = [[sb0, Math.min(sR, sb1)]]; if (pvA) trechos.push([sv0, -reA]); if (estado === "reaterrada" && pvB) trechos.push([L + reB, sv1]);
      function piso(s) { return (s < sb0 || s > sb1) ? yF(s) : yTopo(s); }
      var yMin = Infinity, yTop = -Infinity; trechos.forEach(function (tr) { amostras(tr[0], tr[1]).forEach(function (s) { yMin = Math.min(yMin, piso(s)); yTop = Math.max(yTop, ter(s, 0)); }); });
      var nCam = Math.max(0, Math.ceil((yTop - yMin) / 0.20 - 1e-9)), q2; info.camadas = nCam; info.camadaMax = 0.20;
      for (q2 = 0; q2 < nCam; q2++) { var yk = yMin + q2 * 0.20, yk1 = yk + 0.20, cc = q2 % 2 ? "reaterro_b" : "reaterro_a"; trechos.forEach(function (tr) { faixaEm(cc, 0, tr[0], tr[1], function (s) { return Math.max(piso(s), yk); }, function (s) { return Math.max(Math.max(piso(s), yk), Math.min(ter(s, 0), yk1)); }); }); }
    }
    /* f) as paredes do tubo em corte (base e topo) e, nos PVs, o corpo, a laje, a chaminé e o fundo, com o furo da passagem do tubo */
    var tc = t.chave; function furo(sc, a, b, y0, y1, lo, hi) {   /* faixa vertical no PV com o furo entre lo e hi */
      var sA = sc + a, sB = sc + b, g = Gm("concreto"); if (lo > y0) quad(g, W(sA, lat, y0), W(sB, lat, y0), W(sB, lat, Math.min(lo, y1)), W(sA, lat, Math.min(lo, y1))); if (hi < y1) quad(g, W(sA, lat, Math.max(hi, y0)), W(sB, lat, Math.max(hi, y0)), W(sB, lat, y1), W(sA, lat, y1)); }
    function faixaPV(sc, a, b, y0, y1) { quad(Gm("concreto"), W(sc + a, lat, y0), W(sc + b, lat, y0), W(sc + b, lat, y1), W(sc + a, lat, y1)); }
    var tubA = pvA ? riA : 0, tubB = pvB ? L - riB : L;
    faixaEm(tc, lat, tubA, tubB, yBase, inv); faixaEm(tc, lat, tubA, tubB, function (s) { return inv(s) + H; }, yTopo);
    [[pvA, 0, 1], [pvB, L, -1]].forEach(function (e) {
      var p = e[0], sc = e[1], sg = e[2]; if (!p) return; var q = instanciasPV(p, { rInt: p.rInt, t: p.t, hLaje: 0.15, hCham: 0.60, hAnel: 0.60 }), ri = p.rInt, re = p.rInt + p.t, fy0 = p.cotaFundo, fy1 = q.yLaje;
      if (sg > 0) { furo(sc, -re, -ri, fy0, fy1, -1e9, 1e9); furo(sc, ri, re, fy0, fy1, yBase(0), yTopo(0)); } else { furo(sc, -re, -ri, fy0, fy1, yBase(L), yTopo(L)); furo(sc, ri, re, fy0, fy1, -1e9, 1e9); }
      faixaPV(sc, -re, re, p.cotaFundo - 0.15, p.cotaFundo); faixaPV(sc, -re, -0.30, q.yLaje, q.yLaje + 0.15); faixaPV(sc, 0.30, re, q.yLaje, q.yLaje + 0.15);
      faixaPV(sc, -0.40, -0.30, q.yLajeTop, p.cotaTampao - 0.10); faixaPV(sc, 0.30, 0.40, q.yLajeTop, p.cotaTampao - 0.10);
    });
    /* g) escoramento onde a profundidade da vala passa de 1,25 m (NBR 17015:2023 4.2.6.1) e a vala está aberta: prancha contínua na parede, duas longarinas e pontaletes (a decisão e o tipo são do projetista; aqui o desenho é o contínuo) */
    function prof(s) { return ter(s, hwT) - yF(s); }
    var ssE = amostras(Math.max(0, sR), L), runIni = null; if (sR < L) ssE.forEach(function (s, j) { var tem = prof(s) > escDe + 1e-9; if (tem && runIni == null) runIni = s; if ((!tem || j === ssE.length - 1) && runIni != null) { var fim = tem ? s : ssE[j - 1]; if (fim > runIni) info.escoramento.push({ s0: runIni, s1: fim }); runIni = null; } });
    info.escDe = escDe; info.larguraVala = wVala; info.berco = berco; info.avisos = avisos; info.profMax = 0; amostras(0, L).forEach(function (s) { info.profMax = Math.max(info.profMax, prof(s)); });
    info.cotas = { fundoValaA: yF(0), fundoValaB: yF(L), invertA: invA, invertB: invB, esp: t.esp };
    var wallL = hwT - 0.025;
    info.escoramento.forEach(function (r) {
      faixaEm("madeira", wallL, r.s0, r.s1, yF, function (s) { return ter(s, hwT); });
      [1 / 3, 2 / 3].forEach(function (fr) { faixaEm("aco", wallL - 0.002, r.s0, r.s1, function (s) { return yF(s) + prof(s) * fr - 0.07; }, function (s) { return yF(s) + prof(s) * fr + 0.07; }); });
      var nP = Math.max(1, Math.floor((r.s1 - r.s0) / 2.0)), p2; for (p2 = 0; p2 <= nP; p2++) { var s2 = r.s0 + (r.s1 - r.s0) * p2 / nP; [1 / 3, 2 / 3].forEach(function (fr) { var y2 = yF(s2) + prof(s2) * fr; tuboPeca(Gm("aco"), W(s2, 0.002, y2), W(s2, wallL - 0.01, y2), 0.06, 0.05, 10); }); }
    });
    /* h) a caixa de corte: planos (normal para dentro) e o ponto de vista */
    var nS = [ex, 0, ez], nL = [wx, 0, wz], aE = ax * ex + az * ez, aW = ax * wx + az * wz;
    info.planos = [{ n: nL, c: -aW + 0.002 }, { n: mul(nL, -1), c: aW + lW }, { n: nS, c: -aE - s0 }, { n: mul(nS, -1), c: aE + s1 }];
    info.centro = W((s0 + s1) / 2, lW / 2, (yF(L / 2) + ter(L / 2, 0)) / 2); info.alcance = Math.max(s1 - s0, 8); info.normalLado = [-wx, 0, -wz]; info.s0 = s0; info.s1 = s1; info.lW = lW; info.tubo = t.id; info.estado = estado;
    info.perfil = amostras(0, L).map(function (s) { return { s: s, terreno: ter(s, 0), fundoVala: yF(s), baseTubo: yBase(s), invert: inv(s), topoTubo: yTopo(s), profundidade: ter(s, 0) - yF(s) }; });
    var tris = 0; Object.keys(S).forEach(function (kk) { tris += S[kk].idx.length / 3; }); info.triangulos = tris;
    return { ok: true, grupos: S, info: info };
  }
  function corte(cena, plano, opc) {
    opc = opc || {}; var T = cena && cena.THREE, sc = cena && cena.scene, rr = cena && cena.renderer; if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    var cm = corteMalhas(plano, opc); if (!cm.ok) return cm;
    var grupo = new T.Group(), geoms = [], info = cm.info; grupo.name = "inf-corte";
    Object.keys(cm.grupos).forEach(function (k) {
      var g = cm.grupos[k]; if (!g.idx.length) return; var ge = geoThree(T, g, false), me = marcar(new T.Mesh(ge, matThree(T, k)), k); me.frustumCulled = false; me.userData.infCorte = true;
      me.material = me.material; geoms.push(ge); me.renderOrder = opc.raioX ? 999 : 0; grupo.add(me);
    });
    sc.add(grupo);
    var anterior = rr && rr.clippingPlanes ? rr.clippingPlanes.slice() : [], plan = [];
    if (rr) { plan = info.planos.map(function (p) { return new T.Plane(new T.Vector3(p.n[0], p.n[1], p.n[2]), p.c); }); if (opc.contexto === true) plan = [plan[0]]; rr.clippingPlanes = plan; }
    var ctrl = { ok: true, grupo: grupo, info: info, planos: plan };
    ctrl.vista = function () {   /* câmera olhando o corte pelo lado aberto, um pouco de cima */
      var cam = cena.camera, ob = cena.orbit; if (!cam || !ob) return false; var c = info.centro, d = info.alcance * 0.78, n = info.normalLado;
      ob.target.set(c[0], c[1], c[2]); cam.position.set(c[0] + n[0] * d * 0.95, c[1] + d * 0.55, c[2] + n[2] * d * 0.95); if (cam.far < d * 30) { cam.far = d * 30; cam.updateProjectionMatrix(); } ob.update(); return true;
    };
    ctrl.desligar = function () { if (grupo.parent) grupo.parent.remove(grupo); geoms.forEach(function (g) { g.dispose(); }); if (rr) rr.clippingPlanes = anterior; };
    return ctrl;
  }

  /* ================================================================== INTERFACE: botões da faixa 3D (sólido/esquemático, cor por resultado, corte do terreno) e a ação.
     U = estado da tela (U.cena = controlador, U.esquematico); px = prefixo do data-atributo da faixa. */
  function botoesHtml(px, U, op) {
    op = op || {};
    var sol = !!(U.cena && U.cena.solidos), h = "<button data-" + px + "='solido' title='Alterna entre as peças sólidas (tubo oco, poço de visita, tampão) e as linhas esquemáticas do cálculo'>Peças: " + (U.esquematico ? "esquemáticas" : "sólidas") + "</button>";
    if (sol && op.resultado !== false) h += "<button data-" + px + "='resultado' title='Pinta os tubos pelo mapa do cálculo (lâmina, tensão, velocidade, pressão); desligado, valem os materiais'>Cor por resultado: " + (U.cena.porResultado ? "sim" : "não") + "</button>";
    if (sol && op.corte !== false) h += "<button data-" + px + "='corte' title='Caixa de corte ao longo do trecho selecionado: mostra a vala, o berço, o reaterro e o escoramento'>Corte do terreno: " + (U.cena._corte ? "ligado" : "desligado") + "</button>";
    return h;
  }
  /* ctx = { religar(): recria a cena, redesenhar(): refaz a faixa, trecho(): id, terreno(): função, msg(texto) } */
  function acaoUI(a, U, ctx) {
    if (a === "solido") { U.esquematico = !U.esquematico; ctx.religar(); return true; }
    if (a === "resultado") { if (U.cena && U.cena.alternarResultado) { U.cena.alternarResultado(); ctx.redesenhar(); } return true; }
    if (a === "corte") {
      if (!U.cena || !U.cena.alternarCorte) return true;
      var r = U.cena.alternarCorte({ trecho: ctx.trecho(), terreno: ctx.terreno ? ctx.terreno() : null, estado: "meio", tipoEscoramento: ctx.tipoEscoramento ? ctx.tipoEscoramento() : null });
      if (r && r.ok === false && ctx.msg) ctx.msg(r.motivo); ctx.redesenhar(); return true;
    }
    return false;
  }
  /* o que todo controlador de sólidos ganha: cor por resultado, corte do terreno e a limpeza no destruir */
  function envolver(S, cfg) {
    S.solidos = true; S.porResultado = false; var modo = null, crit = null;
    function pintar() { if (!S.porResultado || !cfg.cor) { S.resultado(null); return; } S.resultado(function (ref, rg) { return cfg.cor(ref, modo, crit, rg); }); }
    S.alternarResultado = function (on) { S.porResultado = on == null ? !S.porResultado : !!on; pintar(); return S.porResultado; };
    S.definirModo = function (md, ct) { modo = md; crit = ct; pintar(); };
    S.alternarCorte = function (o) {
      if (S._corte) { S._corte.desligar(); S._corte = null; return { ok: true, ligado: false }; }
      var c = corte(S.cena, S.plano, o || {}); if (!c.ok) return c; S._corte = c; try { c.vista(); } catch (e) { /* sem câmera */ } return { ok: true, ligado: true };
    };
    var dest = S.destruir; S.destruir = function () { if (S._corte) { try { S._corte.desligar(); } catch (e) { /* já saiu */ } S._corte = null; } dest(); };
    return S;
  }

  var Api = { VERSAO: 1, botoesHtml: botoesHtml, acaoUI: acaoUI, envolver: envolver, FONTE_INICIAL: FONTE_INICIAL, MATERIAIS: MATERIAIS, tuboDim: tuboDim, normMaterial: normMaterial, pvDim: pvDim, planejarGravidade: planejarGravidade, planejarAgua: planejarAgua, planejarTanque: planejarTanque,
    construir: construir, conferirCotas: conferirCotas, instanciasPV: instanciasPV, geoPV: geoPV, montar: montar, esgoto: esgoto, drenagem: drenagem, agua: agua, tanque: tanque, corteMalhas: corteMalhas, corte: corte, cortaNivel: cortaNivel,
    _geo: { tuboPeca: tuboPeca, caixaOca: caixaOca, cilY: cilY, novoG: novoG, quad: quad } };
  global.InfCenaSolidos = Api;
  if (typeof module !== "undefined" && module.exports) module.exports = Api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
