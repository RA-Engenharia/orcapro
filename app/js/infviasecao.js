/* =====================================================================
 * infviasecao.js — SEÇÃO-TIPO PARAMÉTRICA DA VIA (INF-4, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *
 * A seção-tipo é um DADO (op `infSecaoTipo`), editável em formulário. Lista de objetos, nunca lista dentro de lista:
 *   { id, nome, fonte, espelhar (bool: o lado esquerdo é o espelho do direito), lado: [elemento…] (do eixo para fora, lado DIREITO),
 *     ladoE: [elemento…] (só se espelhar = false), camadas: [camada…] (pavimento da pista e da sarjeta),
 *     camadasCalcada: [camada…], fonteCamadas }
 *   elemento = { tipo, nome, largura (m), caimento (%), material (slug de textura), … }
 *     tipo "faixa" | "acostamento" | "estacionamento" — PISTA: segue a queda do eixo (abaulamento e SUPERELEVAÇÃO vindos de
 *        InfEixoSecao.secaoNoEixo); com `caimento` informado, usa o valor próprio (estacionamento com queda diferente);
 *     "ciclovia" — queda própria (padrão 2 %);
 *     "sarjeta" — largura e queda (%, cai PARA FORA, em direção ao meio-fio);
 *     "meio_fio" — { altura (face exposta, m), topo, base, raio (boleado do canto, m), embutido (m abaixo da sarjeta), sentido "sobe"|"desce",
 *        modelo "guia_comum" | "MFC-01" | "MFC-03" (medidas de catálogo, fonte no registro) } — ao "subir" vai ao nível do passeio; ao "descer" (canteiro
 *        central) vai da cota do canteiro à da pista;
 *     "calcada" — { faixaServico, faixaLivre, faixaAcesso (m), caimento (%, cai PARA A RUA) } (NBR 9050: três faixas, passeio ≤ 3 %);
 *     "canteiro" — { largura (meia largura se o eixo está no canteiro) }; fica no nível do eixo.
 *   camada = { id, nome, material, espessura (m), excesso (m além da borda de cada lado, padrão 0) }.
 *
 * GEOMETRIA (perfil(secao, sc)): sc = InfEixoSecao.secaoNoEixo (cota do eixo, queda iE/iD de cada lado já com superelevação, superlargura).
 *   O perfil nasce do eixo (off 0, cota do eixo) e vai para fora, elemento a elemento; cada trecho tem (off0, y0, off1, y1). A superlargura (lado de
 *   dentro da curva) entra na ÚLTIMA faixa de pista do lado. O que não é pista (sarjeta, passeio) tem queda própria.
 *   A FORMAÇÃO (fundo das camadas) = superfície − Σ espessuras (vertical; a diferença para a espessura normal ao greide é cos θ, θ ≤ ~12 %): é o "projeto" da
 *   terraplenagem do corredor. Passeio: camadasCalcada; meio-fio: embutido; canteiro: sem camada.
 * Cada trecho carrega a faixa de offsets [off0, off1] para as ÁREAS e os MOMENTOS (∫ off dA) que o corredor usa na correção de curvatura.
 *
 * VALORES INICIAIS vêm de BIBLIOTECA (editável). O que tem fonte lida leva a fonte e a página; o que não tem leva "valor inicial de catálogo comum — confirmar com
 * o padrão da prefeitura" e entra nas pendências da seção. Nada de "padrão de norma" inventado.
 * Teste: node tools/test-infviasecao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }

  var TIPOS = { faixa: "pista", acostamento: "pista", estacionamento: "pista", ciclovia: "ciclo", sarjeta: "sarjeta", meio_fio: "meio_fio", calcada: "calcada", canteiro: "canteiro" };
  var ROTULO = { faixa: "Faixa de rolamento", acostamento: "Acostamento", estacionamento: "Estacionamento", ciclovia: "Ciclovia", sarjeta: "Sarjeta", meio_fio: "Meio-fio", calcada: "Calçada", canteiro: "Canteiro central" };
  var MAT_PADRAO = { pista: "asfalto", ciclo: "asfalto", sarjeta: "concreto_liso_claro", meio_fio: "concreto_liso_claro", calcada: "concreto_natural_greige", canteiro: "grama" };
  var FONTE_INICIAL = "valor inicial de catálogo comum — confirmar com o padrão da prefeitura";

  /* ------------------------------------------------------------------ MODELOS DE MEIO-FIO (catálogo) */
  /* MFC-01 e MFC-03: DNIT IPR-736 (Álbum de projetos-tipo de dispositivos de drenagem, 5ª ed., 2018), desenho 1.10, PDF p. 36. Altura exposta = altura total cotada − cotas
     inferiores do desenho (30 − 10 − 5 = 15; 25 − 10 − 2 = 13): LEITURA DO DESENHO, a confirmar. Face inclinada: topo `topo` e base `base`. "guia_comum": face vertical,
     15 cm (a mesma altura de guia-chapéu do desenho 5.1 do IPR-736, p. 67) — medidas de topo/raio valor inicial de catálogo comum. */
  var MODELOS_MEIO_FIO = {
    guia_comum: { rotulo: "Guia comum (face vertical)", altura: 0.15, topo: 0.12, base: 0.12, raio: 0.02, embutido: 0.10, fonte: "altura 0,15 m: IPR-736 desenho 5.1, PDF p. 67 (guia-chapéu); topo, base e raio: " + FONTE_INICIAL },
    "MFC-01": { rotulo: "MFC-01 (DNIT, face inclinada)", altura: 0.15, topo: 0.06, base: 0.15, raio: 0.05, embutido: 0.10, fonte: "DNIT IPR-736 (5ª ed., 2018), desenho 1.10 (MFC-01), PDF p. 36; altura exposta lida do desenho (30 − 10 − 5)" },
    "MFC-03": { rotulo: "MFC-03 (DNIT, face inclinada)", altura: 0.13, topo: 0.07, base: 0.12, raio: 0.03, embutido: 0.10, fonte: "DNIT IPR-736 (5ª ed., 2018), desenho 1.10 (MFC-03), PDF p. 36; altura exposta lida do desenho (25 − 10 − 2)" }
  };

  /* ------------------------------------------------------------------ ENTRADA */
  function normCamada(c, i) {
    c = c || {};
    return { id: txt(c.id) || ("c" + (i + 1)), nome: txt(c.nome) || ("Camada " + (i + 1)), material: txt(c.material), espessura: Math.max(0, num(c.espessura, 0)), excesso: Math.max(0, num(c.excesso, 0)) };
  }
  function normElemento(e, i) {
    e = e || {};
    var tipo = TIPOS[e.tipo] ? e.tipo : "faixa", cls = TIPOS[tipo], o = { tipo: tipo, nome: txt(e.nome) || ROTULO[tipo], material: txt(e.material) || MAT_PADRAO[cls] };
    if (tipo === "meio_fio") {
      var m = MODELOS_MEIO_FIO[e.modelo] || null, b = m || MODELOS_MEIO_FIO.guia_comum;
      o.modelo = m ? e.modelo : "personalizado"; o.sentido = e.sentido === "desce" ? "desce" : "sobe";
      o.altura = Math.max(0.01, num(e.altura, b.altura)); o.topo = Math.max(0.01, num(e.topo, b.topo)); o.base = Math.max(o.topo, num(e.base, b.base)); o.raio = Math.max(0, Math.min(num(e.raio, b.raio), o.altura * 0.9, o.topo * 0.9));
      o.embutido = Math.max(0, num(e.embutido, b.embutido)); o.largura = o.base - 0;
      o.rebaixo = e.rebaixo ? clone(e.rebaixo) : undefined;
      if (o.rebaixo === undefined) delete o.rebaixo;
      return o;
    }
    if (tipo === "calcada") {
      o.faixaServico = Math.max(0, num(e.faixaServico, 0.70)); o.faixaLivre = Math.max(0, num(e.faixaLivre, 1.50)); o.faixaAcesso = Math.max(0, num(e.faixaAcesso, 0));
      o.largura = o.faixaServico + o.faixaLivre + o.faixaAcesso; o.caimento = num(e.caimento, 2);
      return o;
    }
    o.largura = Math.max(0, num(e.largura, tipo === "canteiro" ? 1.5 : (tipo === "sarjeta" ? 0.40 : 3.0)));
    if (tipo === "sarjeta") o.caimento = num(e.caimento, 5);
    else if (tipo === "ciclovia") o.caimento = num(e.caimento, 2);
    else if (e.caimento != null && e.caimento !== "") o.caimento = num(e.caimento, 2);   /* pista: sem valor = segue o do eixo */
    return o;
  }
  /* SINALIZAÇÃO HORIZONTAL (pintura sobre a pista): linha central (tracejada, contínua ou dupla), linhas de bordo e o desgaste das trilhas de roda (só visual).
     Traço de 4,00 m e intervalo de 6,00 m, largura 0,10 m (central) e 0,10 m (bordo): valor inicial — conferir com o Manual Brasileiro de Sinalização de Trânsito (CONTRAN),
     Volume IV, antes de emitir a prancha de sinalização. */
  var SINAL_PADRAO = { central: "tracejada", bordas: false, desgaste: true, traco: 4.0, vao: 6.0, largura: 0.10 };
  function normSinal(s) {
    s = s || {}; var o = {};
    o.central = s.central === "continua" || s.central === "dupla" || s.central === "nenhuma" ? s.central : (s.central === false ? "nenhuma" : SINAL_PADRAO.central);
    o.bordas = s.bordas == null ? SINAL_PADRAO.bordas : !!s.bordas; o.desgaste = s.desgaste == null ? SINAL_PADRAO.desgaste : !!s.desgaste;
    o.traco = Math.max(0.5, Math.min(20, num(s.traco, SINAL_PADRAO.traco))); o.vao = Math.max(0.5, Math.min(30, num(s.vao, SINAL_PADRAO.vao))); o.largura = Math.max(0.05, Math.min(0.5, num(s.largura, SINAL_PADRAO.largura)));
    return o;
  }
  function normalizar(def) {
    def = def || {};
    var esp = def.espelhar !== false && def.espelhar !== 0;
    var o = { id: txt(def.id), nome: txt(def.nome) || "Seção-tipo", fonte: txt(def.fonte), espelhar: esp, lado: arr(def.lado).map(normElemento),
      camadas: arr(def.camadas).map(normCamada), camadasCalcada: arr(def.camadasCalcada).map(normCamada), fonteCamadas: txt(def.fonteCamadas) };
    o.ladoE = esp ? o.lado.map(clone) : arr(def.ladoE).map(normElemento);
    o.sinalizacao = normSinal(def.sinalizacao);
    return o;
  }

  /* ------------------------------------------------------------------ BIBLIOTECA INICIAL (editável) */
  var CAM_LOCAL = [{ id: "rev", nome: "Revestimento", material: "CBUQ", espessura: 0.05 }, { id: "base", nome: "Base", material: "brita graduada", espessura: 0.15 }, { id: "sub", nome: "Sub-base", material: "macadame/solo-brita", espessura: 0.15 }, { id: "ref", nome: "Reforço do subleito", material: "solo selecionado", espessura: 0.20 }];
  var CAM_CALC = [{ id: "pis", nome: "Piso de concreto", material: "concreto", espessura: 0.07 }, { id: "las", nome: "Lastro", material: "brita", espessura: 0.05 }];
  var CAM_FONTE = "espessuras iniciais " + FONTE_INICIAL + " — dimensionar o pavimento (INF-9: método do DNER/CBR) antes de orçar";
  var BIBLIOTECA = {
    rua_local: {
      id: "rua_local", nome: "Rua local (2 faixas, sarjeta, guia e calçadas)", espelhar: true,
      fonte: "faixa 3,00 m: IPR-740 (travessias urbanas), p. 309 (mínimo em áreas restritas, 6,00 m de meio-fio a meio-fio); sarjeta ≥ 0,30 m: IPR-740, Tabela 70, p. 308; calçada: NBR 9050:2020 6.12.3, p. 74 (serviço ≥ 0,70 m recomendado, livre ≥ 1,20 m, caimento ≤ 3 %); caimento da pista, largura da sarjeta e queda: " + FONTE_INICIAL,
      lado: [{ tipo: "faixa", nome: "Faixa de rolamento", largura: 3.0 }, { tipo: "sarjeta", largura: 0.30, caimento: 8 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "sobe" }, { tipo: "calcada", faixaServico: 0.70, faixaLivre: 1.50, faixaAcesso: 0, caimento: 2 }],
      camadas: CAM_LOCAL, camadasCalcada: CAM_CALC, fonteCamadas: CAM_FONTE
    },
    coletora: {
      id: "coletora", nome: "Via coletora (2 faixas + estacionamento, calçadas largas)", espelhar: true,
      fonte: "faixa 3,30 m: IPR-740, Tabela 70, p. 308 (mínimo de via arterial 50-60 km/h, usado como valor inicial); estacionamento 2,20 m, sarjeta 0,40 m e demais medidas: " + FONTE_INICIAL,
      lado: [{ tipo: "faixa", largura: 3.30 }, { tipo: "estacionamento", largura: 2.20 }, { tipo: "sarjeta", largura: 0.40, caimento: 8 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "sobe" }, { tipo: "calcada", faixaServico: 0.90, faixaLivre: 1.80, faixaAcesso: 0, caimento: 2 }],
      camadas: CAM_LOCAL, camadasCalcada: CAM_CALC, fonteCamadas: CAM_FONTE, sinalizacao: { central: "tracejada", bordas: true }
    },
    avenida_canteiro: {
      id: "avenida_canteiro", nome: "Avenida com canteiro central (2 + 2 faixas)", espelhar: true,
      fonte: "faixas 3,50 m: IPR-740, Tabela 70, p. 308 (desejável, arterial 50-60 km/h); sarjeta ≥ 0,30 m: idem; calçada: NBR 9050:2020 6.12.3, p. 74; largura do canteiro e demais: " + FONTE_INICIAL,
      lado: [{ tipo: "canteiro", largura: 1.50 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "desce" }, { tipo: "faixa", largura: 3.50 }, { tipo: "faixa", largura: 3.50 }, { tipo: "sarjeta", largura: 0.50, caimento: 8 }, { tipo: "meio_fio", modelo: "guia_comum", sentido: "sobe" }, { tipo: "calcada", faixaServico: 0.90, faixaLivre: 2.10, faixaAcesso: 0, caimento: 2 }],
      camadas: CAM_LOCAL, camadasCalcada: CAM_CALC, fonteCamadas: CAM_FONTE, sinalizacao: { central: "nenhuma", bordas: true }
    }
  };
  function biblioteca() { var o = {}; Object.keys(BIBLIOTECA).forEach(function (k) { o[k] = normalizar(BIBLIOTECA[k]); }); return o; }

  /* ------------------------------------------------------------------ CLASSIFICAÇÃO E VALIDAÇÃO */
  function classe(e) { return TIPOS[e.tipo]; }
  /* largura de PISTA de um lado (o que a InfEixoSecao precisa como larguraE/larguraD: do eixo à borda da pista, incluindo canteiro, curbs e sarjeta
     que ficam entre o eixo e a última faixa — o giro é em torno do eixo) */
  function larguraPista(lado) {
    var s = 0, ultimaPista = -1, i;
    for (i = 0; i < lado.length; i++) if (classe(lado[i]) === "pista") ultimaPista = i;
    if (ultimaPista < 0) return 0;
    for (i = 0; i <= ultimaPista; i++) s += lado[i].tipo === "meio_fio" ? (lado[i].sentido === "desce" ? lado[i].base - lado[i].topo : 0) : lado[i].largura;
    return s;
  }
  function larguraLado(lado) {
    var s = 0; lado.forEach(function (e) { s += e.tipo === "meio_fio" ? (e.sentido === "desce" ? e.base - e.topo : e.base) : e.largura; }); return s;
  }
  /* a definição da seção simples que o InfEixoSecao.criarVia espera (larguras do eixo à borda da PISTA, caimento normal, superelevação por curva) */
  function secaoParaVia(tipo, extra) {
    var T = normalizar(tipo), cn = null, i;
    for (i = 0; i < T.lado.length && cn == null; i++) if (classe(T.lado[i]) === "pista" && T.lado[i].caimento != null) cn = T.lado[i].caimento;
    var def = { larguraE: larguraPista(T.ladoE), larguraD: larguraPista(T.lado), caimento: cn == null ? (extra && extra.caimento != null ? extra.caimento : 2) : cn };
    if (extra) { if (extra.super) def.super = extra.super; if (extra.superelevMax != null) def.superelevMax = extra.superelevMax; if (extra.fonte) def.fonte = extra.fonte; }
    return def;
  }
  function validar(tipo) {
    var T = normalizar(tipo), av = [], pend = [];
    function lado(L, rot) {
      var pistas = 0, i;
      L.forEach(function (e, k) {
        if (classe(e) === "pista") pistas++;
        if (e.tipo === "calcada") {
          if (e.faixaLivre < 1.20 - 1e-9) av.push(rot + ": faixa livre da calçada " + fmt(e.faixaLivre, 2) + " m, abaixo do mínimo de 1,20 m (NBR 9050:2020 6.12.3, p. 74).");
          if (e.caimento > 3 + 1e-9) av.push(rot + ": caimento do passeio " + fmt(e.caimento, 1) + " %, acima de 3 % (NBR 9050:2020 6.12.1, p. 74).");
          if (e.faixaAcesso > 0 && e.largura <= 2.00 + 1e-9) av.push(rot + ": faixa de acesso só é possível em calçada com largura superior a 2,00 m (NBR 9050:2020 6.12.3 c, p. 74); a calçada tem " + fmt(e.largura, 2) + " m.");
          if (e.faixaServico > 0 && e.faixaServico < 0.70 - 1e-9) av.push(rot + ": faixa de serviço " + fmt(e.faixaServico, 2) + " m, abaixo dos 0,70 m recomendados (NBR 9050:2020 6.12.3 a, p. 74).");
        }
        if (e.tipo === "sarjeta" && e.largura < 0.30 - 1e-9) av.push(rot + ": sarjeta " + fmt(e.largura, 2) + " m, abaixo de 0,30 m (IPR-740, Tabela 70, p. 308).");
        if (e.tipo === "faixa" && e.largura < 3.0 - 1e-9) av.push(rot + ": faixa de rolamento " + fmt(e.largura, 2) + " m, abaixo de 3,00 m (IPR-740, p. 308-309).");
        if (e.tipo === "meio_fio" && e.modelo === "personalizado") pend.push(rot + ": meio-fio com medidas próprias — informar a fonte (padrão da prefeitura).");
      });
      if (!pistas) av.push(rot + ": sem faixa de rolamento.");
    }
    lado(T.lado, "Lado direito"); if (!T.espelhar) lado(T.ladoE, "Lado esquerdo");
    if (!T.camadas.length) pend.push("Camadas do pavimento não informadas: sem volume por camada.");
    else {
      if (T.camadas.some(function (c) { return !(c.espessura > 0); })) pend.push("Há camada sem espessura.");
      if (T.fonteCamadas) pend.push("Camadas: " + T.fonteCamadas);
      else pend.push("Camadas do pavimento sem fonte — informar o dimensionamento (INF-9).");
    }
    if (T.sinalizacao && (T.sinalizacao.central !== "nenhuma" || T.sinalizacao.bordas)) pend.push("Sinalização horizontal: traço de " + T.sinalizacao.traco + " m, vão de " + T.sinalizacao.vao + " m e largura de " + T.sinalizacao.largura + " m são valores iniciais de desenho — conferir com o Manual de Sinalização Horizontal do CONTRAN antes de emitir o projeto.");
    if (/catálogo comum/.test(T.fonte)) pend.push("Medidas da seção com " + FONTE_INICIAL + ".");
    return { avisos: av, pendencias: pend };
  }

  /* ------------------------------------------------------------------ PERFIL (a seção desenhada) */
  /* trecho: { lado (-1 E, +1 D), el, tipo, cls, nome, material, off0, y0, off1, y1, yf0, yf1 (formação), esp (Σ espessuras), degrau }
     off = afastamento ASSINADO (+ à direita). Os trechos de meio-fio são polilinhas (n pontos). */
  function arcoCanto(px, py, cx, cy, qx, qy, n) {   /* Bézier quadrática do canto boleado */
    var out = [], i; for (i = 0; i <= n; i++) { var t = i / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; out.push([a * px + b * cx + c * qx, a * py + b * cy + c * qy]); } return out;
  }
  function ladoPerfil(el, iQ, extraSL, lado, camadas, camadasCalc, opts) {
    var off = 0, y = 0, trechos = [], pistaIdx = -1, k, sumC = 0, sumK = 0, mal = [];
    camadas.forEach(function (c) { sumC += c.espessura; }); camadasCalc.forEach(function (c) { sumK += c.espessura; });
    for (k = 0; k < el.length; k++) if (classe(el[k]) === "pista") pistaIdx = k;
    var yRef = 0;   /* cota da superfície do pavimento no ponto de partida da pista (canteiro: a pista começa mais baixa) */
    el.forEach(function (e, ix) {
      var c = classe(e), T0 = { lado: lado, el: ix, tipo: e.tipo, cls: c, nome: e.nome, material: e.material };
      if (e.tipo === "meio_fio") {
        var pts = [], b = e.base, t = e.topo, h = e.altura, r = e.raio, s = e.sentido === "desce" ? -1 : 1;
        if (s > 0) {
          /* face inclinada (rua): do pé (off, y) ao topo (off + b − t, y + h); costas verticais em off + b */
          var x1 = b - t, ang = Math.atan2(x1, h), cs = Math.cos(ang), sn = Math.sin(ang);
          pts.push([0, 0]);
          if (r > 1e-6 && h > r * 1.2) { var q = arcoCanto(x1 - sn * r, h - cs * r, x1, h, x1 + r, h, 4); q.forEach(function (p) { pts.push(p); }); }
          else pts.push([x1, h]);
          pts.push([b, h]);
          T0.degrau = true; T0.altura = h; T0.raio = r; T0.sub = pts.map(function (p) { return [r4(p[0]), r4(p[1])]; });
          T0.off0 = off; T0.y0 = y; T0.off1 = off + b; T0.y1 = y + h; T0.base = b; T0.topo = t; T0.embutido = e.embutido; T0.yf0 = y - e.embutido; T0.yf1 = y - e.embutido; T0.esp = 0;
          off += b; y += h;
        } else {
          /* canteiro → pista: a face desce de (off, y) a (off + b − t, y − h) */
          var x2 = b - t;
          pts.push([0, 0]); if (r > 1e-6 && h > r * 1.2) { var q2 = arcoCanto(-r, 0, 0, 0, x2 * r / h, -r, 3); q2.forEach(function (p) { pts.push(p); }); } pts.push([x2, -h]);
          T0.degrau = true; T0.altura = h; T0.sub = pts.map(function (p) { return [r4(p[0]), r4(p[1])]; });
          T0.off0 = off; T0.y0 = y; T0.off1 = off + x2; T0.y1 = y - h; T0.base = b; T0.topo = t; T0.embutido = e.embutido; T0.yf0 = y - h - e.embutido; T0.yf1 = y - h - e.embutido; T0.esp = 0;
          off += x2; y -= h;
        }
        T0.sinal = s; trechos.push(T0); return;
      }
      if (e.tipo === "calcada") {
        var segs = [["servico", e.faixaServico], ["livre", e.faixaLivre], ["acesso", e.faixaAcesso]], dy = e.caimento / 100;
        segs.forEach(function (sg) {
          if (!(sg[1] > 1e-9)) return;
          var Tq = { lado: lado, el: ix, tipo: "calcada", cls: "calcada", nome: "Calçada — faixa " + (sg[0] === "servico" ? "de serviço" : (sg[0] === "livre" ? "livre" : "de acesso")), faixa: sg[0], material: e.material, off0: off, y0: y, off1: off + sg[1], y1: y + dy * sg[1], esp: sumK };
          Tq.yf0 = Tq.y0 - sumK; Tq.yf1 = Tq.y1 - sumK; trechos.push(Tq); off += sg[1]; y += dy * sg[1];
        });
        return;
      }
      var w = e.largura, i1, esp = c === "pista" || c === "sarjeta" ? sumC : 0;
      if (c === "pista") { i1 = e.caimento != null && e.caimento !== undefined ? e.caimento / 100 : iQ; if (ix === pistaIdx) w += extraSL; }
      else if (c === "sarjeta") i1 = e.caimento / 100;
      else if (c === "ciclo") { i1 = e.caimento / 100; esp = sumC; }
      else i1 = 0;   /* canteiro: plano */
      T0.off0 = off; T0.y0 = y; T0.off1 = off + w; T0.y1 = y - i1 * w; T0.esp = esp; T0.yf0 = T0.y0 - esp; T0.yf1 = T0.y1 - esp; T0.i = i1;
      if (c === "pista" || c === "sarjeta" || c === "ciclo") { T0.camadas = true; }
      trechos.push(T0); off += w; y -= i1 * w;
    });
    return trechos;
  }

  /* perfil(secao, sc, opts) — o perfil completo. sc = InfEixoSecao.secaoNoEixo. */
  function perfil(tipoIn, sc, opts) {
    opts = opts || {};
    var T = tipoIn && tipoIn.ladoE ? tipoIn : normalizar(tipoIn);
    var iE = fin(sc.iE) ? sc.iE : 0.02, iD = fin(sc.iD) ? sc.iD : 0.02, y0 = fin(sc.cotaEixo) ? sc.cotaEixo : 0;
    var baseE = larguraPista(T.ladoE), baseD = larguraPista(T.lado);
    var slE = Math.max(0, (sc.larguraE != null ? sc.larguraE : baseE) - (opts.larguraPistaE != null ? opts.larguraPistaE : baseE));
    var slD = Math.max(0, (sc.larguraD != null ? sc.larguraD : baseD) - (opts.larguraPistaD != null ? opts.larguraPistaD : baseD));
    var tD = ladoPerfil(T.lado, iD, slD, 1, T.camadas, T.camadasCalcada, opts), tE = ladoPerfil(T.ladoE, iE, slE, -1, T.camadas, T.camadasCalcada, opts);
    function aplicar(ts, lado) {
      ts.forEach(function (t) {
        var o0 = t.off0, o1 = t.off1, yy0 = t.y0, yy1 = t.y1, f0 = t.yf0, f1 = t.yf1;
        if (t.sub) t.sub = t.sub.map(function (p) { return [lado * (o0 + p[0]), y0 + yy0 + p[1]]; });
        if (lado > 0) { t.off0 = o0; t.off1 = o1; t.y0 = y0 + yy0; t.y1 = y0 + yy1; t.yf0 = y0 + f0; t.yf1 = y0 + f1; }
        else { t.off0 = -o1; t.off1 = -o0; t.y0 = y0 + yy1; t.y1 = y0 + yy0; t.yf0 = y0 + f1; t.yf1 = y0 + f0; }
        t.larg = Math.abs(o1 - o0);
      });
      return ts;
    }
    aplicar(tD, 1); aplicar(tE, -1);
    /* ordem crescente de off: os de E invertidos, depois os de D */
    var trechos = tE.slice().reverse().concat(tD);
    var offE = tE.length ? tE[tE.length - 1].off0 : 0, offD = tD.length ? tD[tD.length - 1].off1 : 0;
    /* pontos da superfície (para desenhar e malhar), em ordem crescente de off */
    var pts = [];
    function empurra(off, y, t, k) { pts.push({ off: off, y: y, el: t.el, lado: t.lado, tipo: t.tipo, cls: t.cls, nome: t.nome, material: t.material, k: k }); }
    trechos.forEach(function (t) {
      if (t.sub) { (t.lado > 0 ? t.sub : t.sub.slice().reverse()).forEach(function (p, i) { empurra(p[0], p[1], t, i); }); }
      else { empurra(t.off0, t.y0, t, 0); empurra(t.off1, t.y1, t, 1); }
    });
    var lin = []; pts.forEach(function (p) { var u = lin[lin.length - 1]; if (u && Math.abs(u.off - p.off) < 1e-9 && Math.abs(u.y - p.y) < 1e-9) return; lin.push(p); });
    var P = { ok: true, sc: sc, trechos: trechos, pontos: lin, offE: offE, offD: offD, larguraTotal: offD - offE, yEixo: y0 };
    P.formacao = formacao(trechos);
    return P;
  }

  /* a linha da FORMAÇÃO (fundo das camadas), em ordem crescente de off: polilinha com degraus (dois pontos com o mesmo off) */
  function formacao(trechos) {
    var f = [];
    trechos.forEach(function (t) { f.push({ off: t.off0, y: t.yf0, el: t.el }); f.push({ off: t.off1, y: t.yf1, el: t.el }); });
    var out = []; f.forEach(function (p) { var u = out[out.length - 1]; if (u && Math.abs(u.off - p.off) < 1e-12 && Math.abs(u.y - p.y) < 1e-12) return; out.push(p); });
    return out;
  }
  /* o sinal da formação em `off` (para o corredor): interpolação linear, degrau → o valor do ramo da direita */
  function yFormacao(P, off) {
    var f = P.formacao, i;
    if (off <= f[0].off) return f[0].y;
    for (i = 0; i + 1 < f.length; i++) { var a = f[i], b = f[i + 1]; if (off >= a.off - 1e-12 && off <= b.off + 1e-12) { if (b.off - a.off < 1e-12) continue; return a.y + (b.y - a.y) * (off - a.off) / (b.off - a.off); } }
    return f[f.length - 1].y;
  }

  /* ------------------------------------------------------------------ ÁREAS DA SEÇÃO */
  /* para cada tipo de superfície, a área horizontal por m de comprimento e o momento (∫ off dA, m²) da faixa; e a área de camada (espessura × largura) por camada */
  function medidasSecao(tipoIn, P) {
    var T = tipoIn && tipoIn.ladoE ? tipoIn : normalizar(tipoIn);
    var R = { revestimento: { A: 0, M: 0 }, calcada: { A: 0, M: 0 }, sarjeta: { A: 0, M: 0 }, canteiro: { A: 0, M: 0 }, ciclo: { A: 0, M: 0 }, meio_fio: { C: 0, M: 0 }, camadas: {}, camadasCalcada: {}, concretoMeioFio: { A: 0, M: 0 } };
    function acc(o, a, b) { var w = b - a; o.A += w; o.M += (b * b - a * a) / 2; }
    P.trechos.forEach(function (t) {
      var a = Math.min(t.off0, t.off1), b = Math.max(t.off0, t.off1);
      if (t.cls === "pista") acc(R.revestimento, a, b);
      else if (t.cls === "calcada") acc(R.calcada, a, b);
      else if (t.cls === "sarjeta") acc(R.sarjeta, a, b);
      else if (t.cls === "canteiro") acc(R.canteiro, a, b);
      else if (t.cls === "ciclo") acc(R.ciclo, a, b);
      else if (t.cls === "meio_fio") {
        /* comprimento: o meio-fio é uma linha na face (off do pé da face); a seção de concreto (área, m²): trapézio + parte embutida */
        var offFace = t.sinal > 0 ? a : b, ar = (t.base + t.topo) / 2 * t.altura + t.base * t.embutido, cx = t.sinal > 0 ? a + t.base / 2 : a + (t.base - t.topo) / 2 - t.topo / 2;
        R.meio_fio.C += 1; R.meio_fio.M += offFace; R.concretoMeioFio.A += ar; R.concretoMeioFio.M += ar * cx;
        (R.meio_fio.faces = R.meio_fio.faces || []).push({ lado: t.lado, off: offFace, sentido: t.sinal });
      }
    });
    /* camadas do pavimento: a largura das faixas de pista + sarjeta (+ ciclovia) com `excesso` de cada lado nas extremidades externas */
    var cam = [], i;
    T.camadas.forEach(function (c) {
      var A = 0, M = 0;
      P.trechos.forEach(function (t) { if (!t.camadas) return; var a = Math.min(t.off0, t.off1), b = Math.max(t.off0, t.off1); A += (b - a); M += (b * b - a * a) / 2; });
      /* excesso: nos dois bordos externos da pista/sarjeta, c.excesso de largura extra para cada lado */
      var ex = c.excesso;
      if (ex > 0) { var pe = P.trechos.filter(function (t) { return t.camadas; }); if (pe.length) { var ae = Math.min.apply(null, pe.map(function (t) { return t.off0; })), be = Math.max.apply(null, pe.map(function (t) { return t.off1; })); A += 2 * ex; M += (ae * ae - (ae - ex) * (ae - ex)) / 2 + ((be + ex) * (be + ex) - be * be) / 2; } }
      R.camadas[c.id] = { A: A * c.espessura, M: M * c.espessura, espessura: c.espessura, material: c.material, nome: c.nome };
    });
    T.camadasCalcada.forEach(function (c) {
      R.camadasCalcada[c.id] = { A: R.calcada.A * c.espessura, M: R.calcada.M * c.espessura, espessura: c.espessura, material: c.material, nome: c.nome };
    });
    return R;
  }

  /* ------------------------------------------------------------------ OP */
  function opSecaoTipo(def) {
    var T = normalizar(def); if (!def || !def.id) return null;
    var o = { op: "infSecaoTipo", id: String(def.id), nome: T.nome.slice(0, 80), fonte: T.fonte.slice(0, 600), espelhar: T.espelhar, lado: T.lado, camadas: T.camadas, camadasCalcada: T.camadasCalcada, fonteCamadas: T.fonteCamadas.slice(0, 400), sinalizacao: T.sinalizacao };
    if (!T.espelhar) o.ladoE = T.ladoE;
    return o;
  }
  function tiposDasOps(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infSecaoTipo" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infSecaoTipoApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (k) { return k !== String(o.alvo); }); }
    });
    return ordem.filter(function (k) { return !!M[k]; }).map(function (k) { return normalizar(M[k]); });
  }

  var InfViaSecao = { VERSAO: 2, SINAL_PADRAO: SINAL_PADRAO, normSinal: normSinal, TIPOS: TIPOS, ROTULO: ROTULO, MODELOS_MEIO_FIO: MODELOS_MEIO_FIO, FONTE_INICIAL: FONTE_INICIAL, normalizar: normalizar, biblioteca: biblioteca, validar: validar, larguraPista: larguraPista, larguraLado: larguraLado,
    secaoParaVia: secaoParaVia, perfil: perfil, yFormacao: yFormacao, medidasSecao: medidasSecao, opSecaoTipo: opSecaoTipo, tiposDasOps: tiposDasOps, clone: clone };
  global.InfViaSecao = InfViaSecao;
  if (typeof module !== "undefined" && module.exports) module.exports = InfViaSecao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
