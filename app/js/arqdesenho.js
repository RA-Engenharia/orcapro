/* =====================================================================
 * arqdesenho.js — PRIMITIVAS DE DESENHO DAS PRANCHAS DE ARQUITETURA
 * (motor PURO, ES5, sem DOM). Mesmo desenho da casa (js/acopranchas.js Desenho: letra, cota em
 * cadeia, tabela, carimbo RA do js/prancha.js) mais o que a arquitetura precisa: planta com
 * paredes em poché, vãos, mobiliário, cotas externas/internas, rótulos de ambiente que procuram
 * lugar livre, marcas de corte, norte, escala gráfica e a CONFERÊNCIA DE SOBREPOSIÇÃO.
 *
 * Tudo em mm de papel (y para baixo). O mapa leva metros da cena (x, z) ao papel:
 *   var M = ArqDesenho.mapa(caixa [x0, z0, x1, z1], ox, oy, k)   k = mm de papel por metro (1:50 → 20)
 *   M.P(x, z) → [X, Y] · M.L(m) → mm
 *
 * CONFERÊNCIA (regra da RA, memória "pranchas sem sobreposição"): `conferir(D, janela)` lista
 *   · texto × texto            (caixas orientadas, folga 0,15 mm)
 *   · texto × linha de desenho (parede, vão, cota, mobiliário, divisa, telhado, corte, nível…) — hachura,
 *                              paginação, tabela e a linha-guia do próprio rótulo não contam
 *   · texto fora da janela     (texto cortado pela moldura)
 * Teste: tools/ (pranchas de arquitetura)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function ES() { return dep("ArqEstilo", "./arqestilo.js"); }
  function BP() { return dep("BimPlanta", "./bimplanta.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }

  /* O ESTILO (penas, cores, textos, cotas) vem de js/arqestilo.js = chave `arquitetura_interiores` do Padrão RA (v2.13). Aqui não há número de estilo solto:
     o que a chave não cobre (terreno, telhado, humanizada) fica com a pena da casa, dito em cada linha. */
  var S = ES();
  if (!S) throw new Error("js/arqestilo.js não carregou (vem antes de js/arqdesenho.js)");
  /* CONVENÇÃO DE REFORMA DAS PRANCHAS: demolir amarelo e construir vermelho, parede cortada com preenchimento chapado (padrão, chave `cores`) */
  function conv() { return S.CONVENCAO; }

  var PN = S.PENAS, PA = S.PENAS_ARQ, HX = S.hex;   /* PA = as penas do pedido (js/arqestilo.js): nenhum número de pena/cor dessas categorias mora neste arquivo */
  var K = {
    pena: { corte: PA.parede_cortada.mm, vista: PA.vista.mm, fina: PN.marcenaria_em_vista, cota: PN.linha_de_cota, hachura: PN.hachura, titulo: PN.sublinhado_titulo, moldura: PN.moldura_da_folha,
            movel: PN.mobiliario_em_planta, leader: PN.leader_de_nota, luminaria: PN.simbolo_luminotecnico,
            /* sem papel no padrão de interiores: pena da casa */
            divisa: 0.35, tabela: 0.25, telhado: 0.25, cumeeira: 0.5 },
    hLetra: { rotulo: S.TEXTOS.legenda, rotuloMenor: 2.2, vao: S.TEXTOS.legenda, nota: S.TEXTOS.nota_de_material },
    passoHachura: 1.6, topoPlanta: 16 /* mm reservados no alto da planta para o título (o caderno ligado a leva para 4: o título vai embaixo) */, margemCotas: 44 /* R01: 28 → 44 mm: cabem as cadeias até as divisas (recuos e lote inteiro) */,
    cinzaLouca: S.CORES.preto, cinzaMovel: S.CORES.preto, pocheEscuro: HX(PA.parede_cortada.poche) /* R01: o manual de referência (pág. GRAFICAÇÃO): parede cinza escuro RGB 138 com contorno preto 0,35 */, pocheCinza: "#bdbdbd",
    tracoEixo: PA.chamada.traco, tracoOculta: S.TRACEJADO
  };
  /* as penas e os cinzas saem do js/arqestilo.js; quando ele muda de padrão (ES.ligarGrafico), as gavetas do K acompanham NO LUGAR (há módulo que guardou a referência).
     margemCotas, topoPlanta e as alturas de letra são de quem gera (o caderno mexe nelas) e não entram aqui */
  function lerPenas() {
    var p = K.pena, g = !!S.grafico;
    p.corte = PA.parede_cortada.mm; p.vista = PA.vista.mm; p.fina = PN.marcenaria_em_vista; p.cota = PN.linha_de_cota; p.hachura = PN.hachura; p.titulo = PN.sublinhado_titulo; p.moldura = PN.moldura_da_folha;
    p.movel = PN.mobiliario_em_planta; p.leader = PN.leader_de_nota; p.luminaria = PN.simbolo_luminotecnico;
    K.cinzaLouca = g ? "#5f656c" : S.CORES.preto; K.cinzaMovel = g ? "#7d838a" : S.CORES.preto; K.pocheEscuro = HX(PA.parede_cortada.poche); K.tracoEixo = PA.chamada.traco;
  }
  /* liga/desliga o padrão gráfico no estilo e aqui; devolve o estado de antes */
  function ligarGrafico(on) { var era = S.ligarGrafico(on); lerPenas(); return era; }

  /* ------------------------------------------------------------ ESTILO (camadas ARQ-* sobre o estilo da casa) */
  function estilo(padrao) {
    var A = AP(), E = A.estilo(padrao), C = conv(), PRETO = S.CORES.preto, cEx = C.existente.cor, GR = !!S.grafico;
    function cam(nome, mm, cor, dash) { E.camadas[nome] = { mm: mm, dash: dash || null, cor: cor || PRETO }; }
    /* parede cortada: contorno 0,30 preto por cima do preenchimento (cor da convenção) */
    cam("ARQ-PAREDE", K.pena.corte, PRETO); cam("ARQ-PAREDE-EXISTENTE", K.pena.corte, cEx);
    cam("ARQ-PAREDE-NOVO", K.pena.corte, PRETO); cam("ARQ-PAREDE-DEMOLIDO", K.pena.corte, PRETO, C.demolido.tracejado);   /* o que sai: amarelo (fill) e contorno TRACEJADO */
    /* esquadria: batente 0,30 (bancada_e_batente), folha 0,09, arco de giro em cabelo; novo em vermelho, demolido tracejado, existente na cor do existente */
    cam("ARQ-BATENTE", PN.bancada_e_batente, PRETO); cam("ARQ-BATENTE-EXISTENTE", PN.bancada_e_batente, cEx); cam("ARQ-BATENTE-NOVO", PN.bancada_e_batente, C.novo.cor); cam("ARQ-BATENTE-DEMOLIDO", PN.bancada_e_batente, PRETO, S.TRACEJADO);
    cam("ARQ-VAO", K.pena.vista, PRETO); cam("ARQ-VAO-EXISTENTE", K.pena.vista, cEx); cam("ARQ-VAO-NOVO", K.pena.vista, C.novo.cor); cam("ARQ-VAO-DEMOLIDO", K.pena.vista, PRETO, S.TRACEJADO);
    cam("ARQ-ARCO", K.pena.cota, PRETO); cam("ARQ-ARCO-NOVO", K.pena.cota, C.novo.cor); cam("ARQ-ARCO-DEMOLIDO", K.pena.cota, PRETO, S.TRACEJADO);
    cam("ARQ-MOVEL", K.pena.movel, K.cinzaMovel); cam("ARQ-LOUCA", K.pena.movel, K.cinzaLouca);
    cam("ARQ-HACHURA", K.pena.hachura, "#9a9a9a"); cam("ARQ-HACHURA-NOVO", K.pena.hachura, C.novo.cor); cam("ARQ-HACHURA-EXISTENTE", K.pena.hachura, "#666");
    cam("ARQ-DIVISA", K.pena.divisa, PRETO, K.tracoEixo); cam("ARQ-EIXO", K.pena.cota, PRETO, K.tracoEixo); cam("ARQ-OCULTA", PA.vista.mm, PRETO, K.tracoOculta);
    cam("ARQ-TELHADO", K.pena.telhado, PRETO); cam("ARQ-CUMEEIRA", K.pena.cumeeira, PRETO); cam("ARQ-ESPIGAO", 0.35, PRETO); cam("ARQ-BEIRAL", PA.vista.mm, PRETO, K.tracoOculta);
    cam("ARQ-CORTE", PA.chamada.mm, HX(PA.chamada.cor), PA.chamada.traco); cam("ARQ-NIVEL", K.pena.fina, PRETO); cam("ARQ-CONTEXTO", K.pena.cota, "#8a8a8a"); cam("ARQ-FINA", K.pena.fina, PRETO);
    cam("ARQ-PISO", PA.revestimento.mm, HX(PA.revestimento.cor)); cam("ARQ-PISO-RECORTE", PA.revestimento.mm, GR ? "#3a3f45" : "#c00000"); cam("ARQ-LIDER", K.pena.leader, PRETO); cam("ARQ-SIMBOLO", K.pena.fina, PRETO);
    cam("ARQ-FORRO", PA.forro.mm, HX(PA.forro.cor)); cam("ARQ-FORRO-HACHURA", K.pena.hachura, HX(PA.forro.hachura)); cam("ARQ-HACHURA-PAREDE", K.pena.hachura, HX(PA.parede_cortada.hachura)); cam("ARQ-FORRO-DET", K.pena.fina, "#444"); cam("ARQ-LUMINARIA", K.pena.luminaria, S.CORES.luminotecnico); cam("ARQ-SANCA", K.pena.cota, PRETO, K.tracoOculta);
    cam("ARQ-HACHURA-PERM", K.pena.hachura, "#3c7a2a"); cam("ARQ-TERRENO", 0.35, "#5a4a3a"); cam("ARQ-MURO", 0.35, PRETO); cam("ARQ-PERMEAVEL", K.pena.fina, "#3c7a2a");
    cam("ARQ-HUM", 0.18, "#555"); cam("ARQ-HUM-PISO", 0.09, "#c9c2b2"); cam("ARQ-HUM-MADEIRA", 0.09, "#9c7446"); cam("ARQ-HUM-AGUA", 0.09, "#3f9fd1"); cam("ARQ-TABELA", K.pena.tabela, PRETO); cam("ARQ-MOLDURA", K.pena.moldura, PRETO);
    cam("ARQ-QUADRO", PN.moldura_interna, PRETO); cam("ARQ-QUADRO-DIV", PN.linha_de_cota, PRETO);
    /* PADRÃO GRÁFICO: a vista real do modelo (js/arqvista.js), a parede de apoio com contorno (forro, paginação e cobertura saíam com a parede num cinza sem borda) e o que era marrom ou verde sem precisar */
    if (GR) {
      cam("ARQ-VISTA", 0.13, "#2b2b2b"); cam("ARQ-PROJECAO", 0.13, "#6b7178", S.TRACEJADO); cam("ARQ-APOIO", 0.25, "#4a4f55"); cam("ARQ-TITULO", PN.sublinhado_titulo, PRETO); cam("ARQ-COTA-MARCA", PN.marca_de_cota, PRETO);
      cam("ARQ-TERRENO", 0.5, PRETO); cam("ARQ-SIMBOLO", 0.18, PRETO); cam("ARQ-BEIRAL", 0.13, "#4a4f55", K.tracoOculta); cam("ARQ-ARCO", 0.13, "#4a4f55");
      cam("ARQ-PAREDE-VAO", 0.25, PRETO); cam("ARQ-REFLEXO", 0.09, "#9aa0a6"); cam("ARQ-ABERTURA", 0.13, "#6b7178", S.TRACEJADO);
    }
    E.camadas["MET-MOLDURA"] = E.camadas["ARQ-MOLDURA"]; E.camadas["MET-TABELA"] = E.camadas["ARQ-TABELA"];
    /* o que o desenho herda do estilo da casa e o padrão de interiores define: a cota (linha e marca em cabelo), o sublinhado do título, o traço fino */
    E.camadas["MET-COTA"] = { mm: K.pena.cota, dash: null, cor: PRETO }; E.camadas["MET-TITULO"] = { mm: K.pena.titulo, dash: null, cor: PRETO }; E.camadas["MET-FINA"] = { mm: K.pena.fina, dash: null, cor: PRETO };
    return E;
  }

  /* ------------------------------------------------------------ O DESENHO (AcoPranchas.Desenho + marcas para a conferência) */
  var CAM_SEM_OBSTACULO = /^(ARQ-HACHURA|ARQ-FORRO-HACHURA|ARQ-PISO|ARQ-TABELA|MET-TABELA|ARQ-MOLDURA|MET-MOLDURA|ARQ-LIDER|ARQ-HUM|MET-TITULO|ARQ-QUADRO)/;
  function novo(E, depurar) {
    var A = AP(), caixas = depurar === false ? null : [], D = new A.Desenho(E, caixas);
    D.sgc = []; D._cam = null; D.K = K; D.fundoCam = {};
    S.aplicar(D);   /* texto em Verdana, cota com ponto + cruz, nota de material (js/arqestilo.js) */
    var oLinha = D.linha, oTraco = D.traco, oEst = D.estilo;
    D.traco = function (lista, fechado) {
      var n0 = this.sg.length; oTraco.call(this, lista, fechado);
      for (var i = n0; i < this.sg.length; i++) this.sgc[i] = this._cam || "ARQ-SIMBOLO";
    };
    D.linha = function (x1, y1, x2, y2, cam, extra) {
      var n0 = this.sg.length; this._cam = cam; oLinha.call(this, x1, y1, x2, y2, cam, extra); this._cam = null;
      for (var i = n0; i < this.sg.length; i++) this.sgc[i] = cam || "ARQ-SIMBOLO";
    };
    [["poli", 1], ["ret", 4], ["circ", 3], ["cheio", -1]].forEach(function (par) {
      var o = D[par[0]];
      D[par[0]] = function () {
        var cam = par[1] >= 0 ? arguments[par[1]] : "ARQ-SIMBOLO"; this._cam = cam;
        var r = o.apply(this, arguments); this._cam = null; return r;
      };
    });
    /* ⚠ 25/10/2026: o estilo de base (js/acopranchas.js) JÁ põe data-cam nas camadas MET-* (as cotas da arquitetura usam MET-COTA):
       somar o nosso repetia o atributo e o SVG da folha ficava INVÁLIDO ("Attribute data-cam redefined") — o navegador parava de
       desenhar a folha na primeira cota (projeto exemplo, ARQ-02). Só põe quando a base não pôs. */
    D.estilo = function (cam, extra) { var s = oEst.call(this, cam, extra); return / data-cam="/.test(s) ? s : s + ' data-cam="' + esc(cam || "") + '"'; };
    /* "livre" olha só os traços que são obstáculo de verdade: hachura, paginação e a mancha de grama não impedem o texto */
    ["livre", "livreQ"].forEach(function (nome) {
      var o = D[nome];
      D[nome] = function () {
        if (this._ocup && nome === "livre" && !semTracoReal(this, arguments[0], arguments[1])) return false;
        if (this._obstN !== this.sg.length) {
          var keep = [], i; for (i = 0; i < this.sg.length; i++) if (!CAM_SEM_OBSTACULO.test(this.sgc[i] || "")) keep.push(this.sg[i]);
          this._obst = keep; this._obstN = this.sg.length;
        }
        var todos = this.sg; this.sg = this._obst;
        try { return o.apply(this, arguments); } finally { this.sg = todos; }
      };
    });
    return D;
  }
  /* A MALHA DE OCUPAÇÃO (29/12/2026): a vista real do modelo tem dezenas de milhares de segmentos; pôr cada um em D.sg deixaria a procura de lugar livre lenta demais. Em vez disso
     cada trecho marca as casas de 0,6 mm por onde passa, e o texto só entra em caixa sem casa marcada. Sem isto o nome do quarto caía em cima da cama de verdade: o obstáculo
     era a caixa do móvel no esquema, que é menor ou está em outro lugar. */
  var CEL = 0.6;
  function ocupar(D, x1, y1, x2, y2) {
    var o = D._ocup || (D._ocup = {}), L = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)), q = Math.max(1, Math.ceil(L / (CEL * 0.5))), i;
    for (i = 0; i <= q; i++) o[Math.floor((y1 + (y2 - y1) * i / q) / CEL) * 8192 + Math.floor((x1 + (x2 - x1) * i / q) / CEL)] = 1;
  }
  function semTracoReal(D, b, g) {
    var o = D._ocup, f = Math.min(0.3, g == null ? 0.3 : g), x0 = Math.floor((b[0] - f) / CEL), x1 = Math.floor((b[2] + f) / CEL), y1 = Math.floor((b[3] + f) / CEL), x, y;
    for (y = Math.floor((b[1] - f) / CEL); y <= y1; y++) for (x = x0; x <= x1; x++) if (o[y * 8192 + x]) return false;
    return true;
  }
  /* roda `fn` sem pôr tinta: só ficam os OBSTÁCULOS que ela registra. É assim que a folha com a vista real do modelo (js/arqvista.js) continua com o nome e a cota desviando
     do móvel e da parede: quem sabe onde eles estão são as rotinas de sempre, e o traço delas sairia por cima do de verdade */
  function calado(D, fn) { var s = D.s; D.s = []; try { return fn(); } finally { D.s = s; } }
  /* atributos de contorno por camada, com fator (a passada larga do poché) */
  function atr(D, cam, fator) {
    var c = D.E.camadas[cam] || D.E.camadas["ARQ-SIMBOLO"] || {};
    return ' stroke="' + (c.cor || "#000") + '" stroke-width="' + n((c.mm || 0.18) * (fator || 1)) + '"' + (c.dash ? ' stroke-dasharray="' + c.dash + '"' : "") + ' stroke-linejoin="miter" data-cam="' + esc(cam) + '"';
  }
  function pts(L) { return L.map(function (p) { return n(p[0]) + "," + n(p[1]); }).join(" "); }
  /* polígono preenchido SEM registrar contorno (fundo de cor) */
  function fundoPol(D, L, fill, cam) { D.add('<polygon points="' + pts(L) + '" fill="' + fill + '" stroke="none"' + (cam ? ' data-cam="' + esc(cam) + '"' : "") + "/>"); }

  /* ------------------------------------------------------------ MAPA metros → papel */
  function mapa(caixa, ox, oy, k) {
    var x0 = caixa[0], z0 = caixa[1];
    return {
      k: k, ox: ox, oy: oy, caixa: caixa,
      P: function (x, z) { return [ox + (x - x0) * k, oy + (z - z0) * k]; },
      Pp: function (p) { return [ox + (p[0] - x0) * k, oy + (p[1] - z0) * k]; },
      L: function (m) { return m * k; },
      larg: (caixa[2] - caixa[0]) * k, alt: (caixa[3] - caixa[1]) * k
    };
  }
  function polyPapel(M, ptsM) { return ptsM.map(function (p) { return M.Pp(p); }); }

  /* ------------------------------------------------------------ TÍTULO DE DESENHO ("01 PLANTA BAIXA" / ESCALA 1/50) — ver ArqEstilo.titulo.
     escala: "ESC 1:50" | "1:50" | "SEM ESCALA"; numero: o do desenho na folha (01, 02…). Devolve a altura que o título ocupa. */
  function titulo(D, x, y, nome, escala, numero) { return S.titulo(D, x, y, numero == null ? "01" : numero, nome, escala); }

  /* ------------------------------------------------------------ TEXTO: números e blocos */
  function br(v, c) {
    if (v == null || !isFinite(v)) return "-";
    return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",");
  }
  /* o número de uma COTA (metros): o formato do padrão (".79", "1.52"), trocável em ArqEstilo.formatoNumero; `cm1` é o nome antigo (centímetros) e hoje dá o mesmo */
  function cotaTxt(vm) { return S.numeroCota(vm); }
  function nivelTxt(z) { return (z > 0.0005 ? "+" : (z < -0.0005 ? "-" : "±")) + br(Math.abs(z), 2); }
  function largTexto(s, h) { return S.largTexto(s, h); }
  /* bloco de linhas de texto centrado no lugar livre mais perto de pref (D.procura): devolve o centro ou null */
  function rotuloBloco(D, pref, linhas, area, o) {
    o = o || {};
    var hs = o.alturas || [], hLin = o.h || 2.4, entre = 1.3, tent = [];
    var jogos = arr(o.jogos).length ? o.jogos : [linhas];
    /* o.poli (papel): o bloco inteiro fica DENTRO do ambiente. A caixa que envolve um corredor em L passa pela escada e pelo quarto ao lado, e o nome caía em cima da parede */
    var livre0 = D.livre;
    if (o.poli) D.livre = function (b, g) {
      var G = GEO(), xm = (b[0] + b[2]) / 2;
      return [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]], [xm, b[1]], [xm, b[3]]].every(function (q) { return G.pontoEmPol(q, o.poli); }) && livre0.call(D, b, g);
    };
    for (var j = 0; j < jogos.length; j++) {
      var L = jogos[j].filter(function (x) { return !!(x && (x.t || typeof x === "string")); }).map(function (x) { return typeof x === "string" ? { t: x } : x; });
      if (!L.length) continue;
      (o.fatores || [1, 0.9, 0.8]).forEach(function (f) {
        var h = hLin * f, w = 0; L.forEach(function (x) { w = Math.max(w, largTexto(x.t, x.h ? x.h * f : h) * (S.grafico && x.h ? 1.08 : 1)); });
        var H = L.length * h * entre + 0.6;
        var c = D.procura([pref[0], pref[1]], w + 1.2, H, area, { folga: 0.5, passo: 0.8 });
        if (c && !tent.length) tent = [c, L, h, H];
      });
      if (tent.length) break;
    }
    D.livre = livre0;
    if (!tent.length) return null;
    var c2 = tent[0], L2 = tent[1], h2 = tent[2], H2 = tent[3], y = c2[1] - H2 / 2 + 0.3;
    if (o.fundo || (S.visual && S.visual.ambiente.tarja && arr(o.jogos).length)) {   /* tarja: no modelo com textura o nome do cômodo ganha um fundo do papel */
      var wb = 0; L2.forEach(function (x) { wb = Math.max(wb, largTexto(x.t, x.h ? x.h * (h2 / hLin) : h2)); });
      D.add('<rect x="' + n(c2[0] - wb / 2 - 0.8) + '" y="' + n(c2[1] - H2 / 2) + '" width="' + n(wb + 1.6) + '" height="' + n(H2) + '" fill="#fff" stroke="none" data-cam="ARQ-HUM"/>');
      if (S.grafico) (D.mascaras = D.mascaras || []).push([c2[0] - wb / 2 - 0.8, c2[1] - H2 / 2, c2[0] + wb / 2 + 0.8, c2[1] + H2 / 2]);   /* o que passa por baixo do fundo branco não aparece: não é texto em cima de linha */
    }
    L2.forEach(function (x) {
      var hh = x.h ? x.h * (h2 / hLin) : h2;
      D.texto(c2[0], y + hh * 0.76 + 0.1, x.t, hh, { al: "C", cor: x.cor, peso: x.peso, negrito: !!(S.grafico && x.h) });   /* a linha com altura própria é o nome do ambiente */
      y += h2 * entre;
    });
    return c2;
  }

  /* ------------------------------------------------------------ PAREDES, VÃOS, MOBILIÁRIO */
  function ordemFase(s) { return s === "existente" ? 0 : (s === "demolido" ? 1 : 2); }
  /* modo: "existente" (levantamento: existente e a demolir como estão), "demolir" (convenção de reforma),
     "layout" (proposta: poché preto), "fantasma" (planta de apoio em cinza fino), "humanizada" */
  function estiloParede(modo, status) {
    var C = conv();
    if (modo === "demolir") {
      if (status === "novo") return { cam: "ARQ-PAREDE-NOVO", fill: C.novo.fill, hach: null, fator: 2 };
      if (status === "demolido") return { cam: "ARQ-PAREDE-DEMOLIDO", fill: C.demolido.fill, hach: null, fator: 2 };
      return { cam: "ARQ-PAREDE-EXISTENTE", fill: C.existente.fill, hach: null, fator: 2 };
    }
    if (modo === "fantasma") return S.grafico ? { cam: "ARQ-APOIO", fill: "#e9e9e9", hach: null, fator: 2 } : { cam: "ARQ-CONTEXTO", fill: "#ececec", hach: null, fator: 1 };
    if (modo === "humanizada") return { cam: "ARQ-HUM", fill: "#3a3a3a", hach: null, fator: 1 };
    return { cam: "ARQ-PAREDE", fill: K.pocheEscuro, hach: S.grafico ? null : "ARQ-HACHURA-PAREDE", fator: 2 };
  }
  /* ENCONTROS FECHADOS (R01, 29/10/2026 — pedido do Rogério na Casa 487: "os encontros das paredes precisam estar fechadinhos").
     Cada parede chega aqui como um retângulo eixo ± meia espessura; no canto em L as duas terminam no cruzamento dos EIXOS e
     sobra o DENTE do canto de fora (meia × meia espessura); no T que ficou 1–7 cm curto sobra uma fresta. Aqui cada ponta é
     estendida (nunca encolhida) até onde a outra parede a cobre: L → até a face de fora da outra; T → até o eixo da outra
     (fica dentro dela). Só estende quando o cruzamento dos eixos está a no máximo meia espessura da outra + 5 cm da ponta
     (a mesma régua do BimUniao.encontroL). Não mexe em paralelas (< 10°). Devolve cópias com `pts` novos. */
  function emendarParedes(paredes) {
    var G = GEO(), L = arr(paredes), TOL = 0.05;
    function eixo(w) { var c = Math.cos(num(w.rotY, 0)), s = -Math.sin(num(w.rotY, 0)); return { c: [num(w.cx, 0), num(w.cz, 0)], u: [c, s], h: num(w.comprimento, 0) / 2, t: num(w.espessura, 0) }; }
    var E = L.map(eixo), ext = L.map(function () { return [0, 0]; });
    L.forEach(function (w, i) {
      var a = E[i];
      if (!(a.h > 0)) return;
      [-1, 1].forEach(function (sg, k) {
        var P = [a.c[0] + sg * a.u[0] * a.h, a.c[1] + sg * a.u[1] * a.h], melhor = 0;
        E.forEach(function (b, j) {
          if (j === i || !(b.h > 0)) return;
          var cr = a.u[0] * b.u[1] - a.u[1] * b.u[0], s = Math.abs(cr);
          if (s < 0.17) return;
          var rx = b.c[0] - P[0], ry = b.c[1] - P[1];
          var lam = (rx * b.u[1] - ry * b.u[0]) / cr * sg;        /* da ponta de `a` até o cruzamento, para fora (+) ou para dentro (−) */
          var mu = (rx * a.u[1] - ry * a.u[0]) / cr;               /* posição do cruzamento ao longo de `b`, a partir do centro dela */
          var X = [P[0] + sg * a.u[0] * lam, P[1] + sg * a.u[1] * lam], m = (X[0] - b.c[0]) * b.u[0] + (X[1] - b.c[1]) * b.u[1];
          void mu;
          if (Math.abs(lam) > b.t / 2 / s + TOL) return;           /* a ponta não chega a encostar na faixa da outra */
          if (Math.abs(m) > b.h + a.t / 2 / s + TOL) return;      /* o cruzamento cai fora do comprimento da outra */
          var canto = Math.abs(m) >= b.h - a.t / 2 / s - TOL;      /* o cruzamento está na ponta da outra: canto em L */
          var alvo = lam + (canto ? b.t / 2 / s : 0);
          if (alvo > melhor) melhor = alvo;
        });
        ext[i][k] = melhor;
      });
    });
    return L.map(function (w, i) {
      var e0 = ext[i][0], e1 = ext[i][1];
      if (!(e0 > 1e-4 || e1 > 1e-4)) return w;
      var a = E[i], o = {}; Object.keys(w).forEach(function (k) { o[k] = w[k]; });
      var comp = 2 * a.h + e0 + e1, dc = (e1 - e0) / 2;
      o.pts = G.retCaixa(a.c[0] + a.u[0] * dc, a.c[1] + a.u[1] * dc, comp, a.t, num(w.rotY, 0));
      o.emendada = true;
      return o;
    });
  }
  /* as paredes em poché: contorno largo + miolo (a passada 2 apaga a metade de dentro do contorno e as emendas) */
  /* A PAREDE ABRE NO VÃO (15/11/2026). Roteiro do defeito: o vão era só uma máscara BRANCA desenhada POR CIMA da parede inteira (vaosPlanta → fundoPol "#fff"). No SVG da tela parecia aberto, mas no
     DXF/DWG a máscara vira um polígono sem preenchimento e a parede (contorno, poché/HATCH) passava contínua pelo vão, com a folha e o arco por cima. Agora a geometria da parede é RECORTADA nos vãos
     ANTES de desenhar: cada parede com vão vira trechos (retângulos entre os vãos), cada trecho com o contorno fechado (as ombreiras) e a hachura própria; sem máscara. A parede de `emendarParedes`
     é sempre um retângulo (retCaixa): eixo = o 1º lado, espessura = o 2º. O vão só corta a parede do seu id (v.parede) e que ele toque (a distância lateral ao eixo cabe na espessura). */
  function cortarParedesNosVaos(paredes, vaos, cortados) {   /* cortados (opcional): recebe os vãos que de fato abriram a SUA parede (só esses dispensam a máscara) */
    var G = GEO(), por = {}, out = [];
    arr(vaos).forEach(function (v) { if (v && v.parede != null && num(v.largura, 0) > 0) (por[v.parede] = por[v.parede] || []).push(v); });
    /* retângulos dos vãos no plano (a parede dona do vão dá o eixo e a espessura): uma OUTRA parede cuja ponta entra nesse retângulo (T de parede que morre no vão) também é aparada na ponta */
    var retVaos = [], porId = {};
    arr(paredes).forEach(function (w) { if (w && w.id != null) porId[w.id] = w; });
    arr(vaos).forEach(function (v) {
      var W0 = v && porId[v.parede], Q = W0 && W0.pts; if (!Q || Q.length !== 4 || !(num(v.largura, 0) > 0)) return;
      var fx = [Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]], fy = [Q[2][0] - Q[1][0], Q[2][1] - Q[1][1]], fl = Math.sqrt(fx[0] * fx[0] + fx[1] * fx[1]), ft = Math.sqrt(fy[0] * fy[0] + fy[1] * fy[1]);
      if (!(fl > 0.05) || !(ft > 0.01)) return;
      var ux = fx[0] / fl, uz = fx[1] / fl, nx = fy[0] / ft, nz = fy[1] / ft, h = num(v.largura, 0) / 2, hv = ft / 2, cx = num(v.x, 0), cz = num(v.z, 0);
      retVaos.push({ id: v.parede, c: [[cx - ux * h - nx * hv, cz - uz * h - nz * hv], [cx + ux * h - nx * hv, cz + uz * h - nz * hv], [cx + ux * h + nx * hv, cz + uz * h + nz * hv], [cx - ux * h + nx * hv, cz - uz * h + nz * hv]] });
    });
    arr(paredes).forEach(function (w) {
      var vs = por[w.id], P = w.pts;
      if (!P || P.length !== 4 || (!vs && !retVaos.length)) { out.push(w); return; }
      vs = vs || [];
      var ex = [P[1][0] - P[0][0], P[1][1] - P[0][1]], ey = [P[2][0] - P[1][0], P[2][1] - P[1][1]], Lw = Math.sqrt(ex[0] * ex[0] + ex[1] * ex[1]), t = Math.sqrt(ey[0] * ey[0] + ey[1] * ey[1]);
      if (!(Lw > 0.05) || !(t > 0.01)) { out.push(w); return; }
      var u = [ex[0] / Lw, ex[1] / Lw], nv = [ey[0] / t, ey[1] / t], c = [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2], cortes = [];
      vs.forEach(function (v) {
        var rx = num(v.x, 0) - c[0], rz = num(v.z, 0) - c[1], s0 = rx * u[0] + rz * u[1], lat = rx * nv[0] + rz * nv[1];
        if (Math.abs(lat) > t / 2 + 0.05) return;
        var h = num(v.largura, 0) / 2, a = Math.max(-Lw / 2, s0 - h), b = Math.min(Lw / 2, s0 + h);
        if (b - a > 0.001) { cortes.push([a, b]); if (cortados && cortados.indexOf(v) < 0) cortados.push(v); }
      });
      retVaos.forEach(function (rv) {
        if (rv.id === w.id) return;
        var smin = 1e9, smax = -1e9, lmin = 1e9, lmax = -1e9;
        rv.c.forEach(function (p) { var rx = p[0] - c[0], rz = p[1] - c[1], s1 = rx * u[0] + rz * u[1], l1 = rx * nv[0] + rz * nv[1]; smin = Math.min(smin, s1); smax = Math.max(smax, s1); lmin = Math.min(lmin, l1); lmax = Math.max(lmax, l1); });
        if (lmax < -t / 2 + 0.001 || lmin > t / 2 - 0.001) return;     /* não toca a espessura desta parede */
        if (smax < -Lw / 2 + 0.001 || smin > Lw / 2 - 0.001) return;   /* fora do comprimento */
        var a = Math.max(-Lw / 2, smin - 0.004), b = Math.min(Lw / 2, smax + 0.004);
        if (a <= -Lw / 2 + 0.002 || b >= Lw / 2 - 0.002) { if (b - a > 0.001 && b - a < Lw - 0.05) cortes.push([a, b]); }   /* só ponta */
      });
      if (!cortes.length) { out.push(w); return; }
      cortes.sort(function (p, q) { return p[0] - q[0]; });
      var rotY = Math.atan2(-u[1], u[0]), cur = -Lw / 2;
      function trecho(s1, s2) {
        if (s2 - s1 <= 0.001) return;
        var m = (s1 + s2) / 2, o = {}; Object.keys(w).forEach(function (k) { o[k] = w[k]; });
        o.pts = G.retCaixa(c[0] + u[0] * m, c[1] + u[1] * m, s2 - s1, t, rotY); o.cortadaNosVaos = true;
        out.push(o);
      }
      cortes.forEach(function (q) { if (q[0] > cur) trecho(cur, q[0]); if (q[1] > cur) cur = q[1]; });
      trecho(cur, Lw / 2);
    });
    return out;
  }
  /* ⚠ PAREDE DO CADERNO EXECUTIVO (a referência, 21/12/2026): preenchimento BRANCO; só o CONTORNO e as LINHAS DAS CAMADAS. Núcleo (bloco/tijolo): contorno preto grosso de 0,50; cada
     camada de acabamento: linha preta fina de 0,13, paralela à face; hachura diagonal #E9E9E9 a 45° SÓ na parede existente; parede nova sem hachura. Só vale com S.paredeCaderno
     (ligado só durante a geração do caderno) e nos modos "layout"/"existente": o modo "demolir" segue COLORIDO (construir vermelho, demolir amarelo tracejado, existente cinza).
     Como sai: 1) um halo preto sob a união das peças (polígono com traço de 2 x a pena: o contorno externo da UNIÃO, sem a linha de encontro entre duas peças); 2) as peças
     em branco por cima; 3) a hachura da existente; 4) as linhas das camadas (interfaces entre camadas, paralelas ao eixo; o núcleo grosso). Parede SEM camadas no modelo: o halo é a pena
     do núcleo (0,50) — nada de camada é inventado. */
  var PENA_NUCLEO = 0.5, PENA_CAMADA = 0.13, COR_HACH_CAD = "#E9E9E9";
  function paredesPlantaCaderno(D, M, paredes, vaos) {
    var G = GEO(), L = emendarParedes(paredes), halos = [], brancos = [], hach = [], linhas = [];
    if (vaos && ArqDesenho.cortarVaos !== false) { D._vaosCortados = D._vaosCortados || []; L = cortarParedesNosVaos(L, vaos, D._vaosCortados); }
    L.forEach(function (w) {
      var P = polyPapel(M, w.pts), cam = arr(w.camadas), tem = cam.length >= 2, ptsS = pts(P);
      D._cam = "ARQ-PAREDE"; D.traco(P, true); D._cam = null;
      halos.push('<polygon points="' + ptsS + '" fill="#000" stroke="#000" stroke-width="' + n2((tem ? PENA_CAMADA : PENA_NUCLEO) * 2) + '" stroke-linejoin="miter" data-w="' + esc(w.id) + '"/>');
      brancos.push('<polygon points="' + ptsS + '" fill="#fff" stroke="none"/>');
      if (w.status === "existente" || w.status == null) hach.push(P);
      if (tem) {
        /* as interfaces entre camadas, de w = -T/2 (face "fora") a +T/2 ("dentro"), escaladas à espessura REAL da peça; o núcleo (face "nucleo") fecha com a pena grossa */
        var soma = 0, i, acum = 0, ws = [], nuc = [], u = [Math.cos(num(w.rotY, 0)), -Math.sin(num(w.rotY, 0))], nv = [Math.sin(num(w.rotY, 0)), Math.cos(num(w.rotY, 0))], sg = w.invFaces ? -1 : 1;
        cam.forEach(function (k) { soma += Math.max(0, num(k.e, 0)); });
        if (soma > 0.001) {
          var T = num(w.espessura, soma), c0 = [0, 0], ext = [1e9, -1e9];
          w.pts.forEach(function (q) { c0[0] += q[0] / w.pts.length; c0[1] += q[1] / w.pts.length; });
          w.pts.forEach(function (q) { var s = (q[0] - c0[0]) * u[0] + (q[1] - c0[1]) * u[1]; ext[0] = Math.min(ext[0], s); ext[1] = Math.max(ext[1], s); });
          for (i = 0; i + 1 < cam.length; i++) { acum += Math.max(0, num(cam[i].e, 0)); ws.push({ w: (-soma / 2 + acum) / soma * T * sg, grosso: cam[i].face === "nucleo" || cam[i + 1].face === "nucleo" }); }
          ws.forEach(function (it) {
            var a = M.P(c0[0] + u[0] * ext[0] + nv[0] * it.w, c0[1] + u[1] * ext[0] + nv[1] * it.w), b = M.P(c0[0] + u[0] * ext[1] + nv[0] * it.w, c0[1] + u[1] * ext[1] + nv[1] * it.w);
            linhas.push({ a: a, b: b, mm: it.grosso ? PENA_NUCLEO : PENA_CAMADA });
          });
        }
      }
    });
    halos.forEach(function (s) { D.add(s); });
    brancos.forEach(function (s) { D.add(s); });
    hach.forEach(function (P) { G.hachuraLinhas(P, K.passoHachura, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA-CAD"); }); });
    linhas.forEach(function (q) { D.add('<line x1="' + n2(q.a[0]) + '" y1="' + n2(q.a[1]) + '" x2="' + n2(q.b[0]) + '" y2="' + n2(q.b[1]) + '" stroke="#000" stroke-width="' + n2(q.mm) + '" data-cam="ARQ-PAREDE"/>'); });
  }
  function n2(v) { return String(Math.round(v * 1000) / 1000); }
  function paredesPlanta(D, M, paredes, modo, vaos) {
    if (S.paredeCaderno && (modo === "layout" || modo === "existente")) return paredesPlantaCaderno(D, M, paredes, vaos);
    var grupos = {};
    paredes = emendarParedes(paredes);
    if (vaos && ArqDesenho.cortarVaos !== false) { D._vaosCortados = D._vaosCortados || []; paredes = cortarParedesNosVaos(paredes, vaos, D._vaosCortados); }   /* a lista é POR VÃO: parede oblíqua/recortada (≠ 4 pontos) não é cortada e o vão dela mantém a máscara */
    paredes.forEach(function (w) { (grupos[w.status] = grupos[w.status] || []).push(w); });
    Object.keys(grupos).sort(function (a, b) { return ordemFase(a) - ordemFase(b); }).forEach(function (st) {
      var es = estiloParede(modo, st), G = GEO(), L = grupos[st];
      L.forEach(function (w) {
        var P = polyPapel(M, w.pts);
        D._cam = es.cam; D.traco(P, true); D._cam = null;
        D.add('<polygon points="' + pts(P) + '" fill="' + es.fill + '"' + atr(D, es.cam, es.fator) + ' data-w="' + esc(w.id) + '"/>');
      });
      if (es.fator > 1) L.forEach(function (w) { fundoPol(D, polyPapel(M, w.pts), es.fill); });
      if (es.hach && typeof D.linha === "function") L.forEach(function (w) {
        var P = polyPapel(M, w.pts);
        G.hachuraLinhas(P, K.passoHachura, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], es.hach); });
      });
    });
  }
  /* "MURO H=2,90 m" ao longo de cada muro de divisa (o manual: "MURO H=1,50m"), do lado de fora do eixo quando houver lugar livre */
  function rotulosMuros(D, M, muros) {
    var fmt = function (v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); };
    arr(muros).forEach(function (w) {
      if (!(w.comprimento > 2)) return;
      var c = Math.cos(num(w.rotY, 0)), s = -Math.sin(num(w.rotY, 0)), h = w.comprimento / 2;
      var a = M.P(w.cx - c * h, w.cz - s * h), b = M.P(w.cx + c * h, w.cz + s * h), m = M.P(w.cx, w.cz);
      var ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
      if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      var rad = ang * Math.PI / 180, nx = -Math.sin(rad), ny = Math.cos(rad), tx = "MURO H=" + fmt(w.altura) + " m", ok = false;
      var wt = largTexto(tx, 1.8);
      [0.5, 0.3, 0.7, 0.15, 0.85].forEach(function (f) {
        [1, -1].forEach(function (sg) {
          if (ok) return;
          var off = (w.espessura * M.k) / 2 + 1.6, px = a[0] + (b[0] - a[0]) * f + nx * off * sg, py = a[1] + (b[1] - a[1]) * f + ny * off * sg;
          var cr = D.caixaTexto ? null : null; void cr;
          var hx = Math.abs(Math.cos(rad)) * wt / 2 + Math.abs(Math.sin(rad)) * 1.4, hy = Math.abs(Math.sin(rad)) * wt / 2 + Math.abs(Math.cos(rad)) * 1.4;
          if (D.livre([px - hx, py - hy, px + hx, py + hy], 0.3)) { D.texto(px, py, tx, 1.8, { al: "C", rot: ang, meio: true }); ok = true; }
        });
      });
    });
  }
  function pilaresPlanta(D, M, pilares, modo) {
    var C = conv();
    pilares.forEach(function (p) {
      var P = polyPapel(M, p.pts), cam = modo === "demolir" ? (p.status === "novo" ? "ARQ-PAREDE-NOVO" : (p.status === "demolido" ? "ARQ-PAREDE-DEMOLIDO" : "ARQ-PAREDE-EXISTENTE")) : "ARQ-PAREDE";
      var fill = modo === "demolir" ? (p.status === "novo" ? C.novo.fill : (p.status === "demolido" ? C.demolido.fill : C.existente.fill)) : (modo === "humanizada" && S.grafico ? "#3a3a3a" : K.pocheEscuro);
      D._cam = cam; D.traco(P, true); D._cam = null;
      D.add('<polygon points="' + pts(P) + '" fill="' + fill + '"' + atr(D, cam, 1) + "/>");
    });
  }
  function camVao(modo, status, base) {
    if (modo !== "demolir") return base;
    return base + (status === "novo" ? "-NOVO" : (status === "demolido" ? "-DEMOLIDO" : "-EXISTENTE"));
  }
  /* o vão: abre a parede (fundo branco), batentes, folha e arco (porta de giro), duas folhas (correr) ou três traços (janela) */
  function vaosPlanta(D, M, vaos, paredesPorId, modo) {
    vaos.forEach(function (v) {
      var w = paredesPorId[v.parede]; if (!w) return;
      var th = num(v.rotY, w.rotY), cs = Math.cos(th), sn = Math.sin(th), u = [cs, -sn], nv = [sn, cs], h = v.largura / 2, e2 = w.espessura / 2 + 0.003;
      function Q(a, b) { return M.P(v.x + u[0] * a + nv[0] * b, v.z + u[1] * a + nv[1] * b); }
      var gap = [Q(-h, -e2), Q(h, -e2), Q(h, e2), Q(-h, e2)];
      if (!(D._vaosCortados && D._vaosCortados.indexOf(v) >= 0)) fundoPol(D, gap, "#fff");   /* só o vão que abriu a parede dispensa a máscara; o que não foi cortado mantém */
      var camB = camVao(modo, v.status, "ARQ-VAO"), camA = v.status === "novo" && modo === "demolir" ? "ARQ-ARCO-NOVO" : (v.status === "demolido" && modo === "demolir" ? "ARQ-ARCO-DEMOLIDO" : "ARQ-ARCO");
      var camJ = camVao(modo, v.status, "ARQ-BATENTE");   /* o batente em pena de bancada/batente; a folha e as linhas da janela em pena de esquadria */
      D.linha(Q(-h, -e2)[0], Q(-h, -e2)[1], Q(-h, e2)[0], Q(-h, e2)[1], camJ); D.linha(Q(h, -e2)[0], Q(h, -e2)[1], Q(h, e2)[0], Q(h, e2)[1], camJ);
      var corre = /correr/i.test(v.famId);
      if (v.tipo === "janela") {
        [-e2 / 3, e2 / 3].forEach(function (b) { var a1 = Q(-h, b), a2 = Q(h, b); D.linha(a1[0], a1[1], a2[0], a2[1], camB); });
        var m1 = Q(-h, -e2), m2 = Q(h, -e2); D.linha(m1[0], m1[1], m2[0], m2[1], camB); var m3 = Q(-h, e2), m4 = Q(h, e2); D.linha(m3[0], m3[1], m4[0], m4[1], camB);
      } else if (corre) {
        var q1 = Q(-h, -e2 / 3), q2 = Q(0, -e2 / 3), q3 = Q(0, e2 / 3), q4 = Q(h, e2 / 3);
        D.linha(q1[0], q1[1], q2[0], q2[1], camB); D.linha(q3[0], q3[1], q4[0], q4[1], camB);
        var s1 = Q(-h, e2), s2 = Q(h, e2); D.linha(s1[0], s1[1], s2[0], s2[1], camB);
      } else {
        /* o lado e a mão da família (js/familiasra.js, o mesmo do 3D e do js/simboloporta.js): Abre_para_fora → a folha abre
           para +z local (a normal nv); Mao_direita → a dobradiça em +x local. Até 25/10/2026 o arco saía do lado −z e sempre
           com a dobradiça em −x: na prancha as portas dos quartos abriam para a circulação e a de entrada para a rua, ao
           contrário do modelo */
        var lado = v.abreFora ? 1 : -1, sH = v.maoDireita ? 1 : -1, H = Q(sH * h, 0), tip = Q(sH * h, lado * v.largura);
        D.linha(H[0], H[1], tip[0], tip[1], camB);   /* a folha aberta a 90° */
        var arc = [];
        for (var i = 0; i <= 14; i++) { var t = i / 14 * Math.PI / 2, pa = Q(sH * (h - v.largura * Math.sin(t)), lado * v.largura * Math.cos(t)); arc.push(pa); }
        D.poli(arc, camA, false);
      }
    });
  }
  /* mobiliário e louças: a pegada de cada sólido, em traço fino cinza */
  function moveisPlanta(D, M, moveis, o) {
    o = o || {};
    moveis.forEach(function (m) {
      var cam = m.categoria === "loucas" ? "ARQ-LOUCA" : "ARQ-MOVEL", cs = Math.cos(m.rotY), sn = Math.sin(m.rotY);
      function W(u, v) { return M.P(m.x + u * cs + v * sn, m.z - u * sn + v * cs); }
      var nSol = 0;
      arr(m.solidos).forEach(function (s) {
        if (s.forma === "caixa" && s.dx > 0 && s.dz > 0 && (s.y == null || s.y < 1.2)) {
          var a = [W(s.x - s.dx / 2, s.z - s.dz / 2), W(s.x + s.dx / 2, s.z - s.dz / 2), W(s.x + s.dx / 2, s.z + s.dz / 2), W(s.x - s.dx / 2, s.z + s.dz / 2)];
          if (o.cheio) fundoPol(D, a, o.cheio(m, s) || "#eee");
          D.poli(a, cam, true); nSol++;
        } else if (s.forma === "cilindro" && s.eixo === "y") {
          var c = W(s.x, s.z); if (o.cheio) D.add('<circle cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="' + n(s.raio * M.k) + '" fill="' + (o.cheio(m, s) || "#eee") + '" stroke="none"/>');
          D.circ(c[0], c[1], s.raio * M.k, cam); nSol++;
        }
      });
      if (!nSol && m.simbolo && (arr(m.simbolo.copa).length || m.simbolo.faixa)) {
        /* planta de paisagismo: o símbolo de copa (círculos de projeção) ou a faixa de forração no lugar da caixa que envolve a peça inteira */
        arr(m.simbolo.copa).forEach(function (cp) { var q = W(cp.x, cp.z); D.circ(q[0], q[1], Math.max(0.8, cp.r * M.k), cam); });
        arr(m.simbolo.tronco).forEach(function (tr) { var q = W(tr.x, tr.z); D.circ(q[0], q[1], Math.max(0.3, tr.r * M.k), cam); });
        if (m.simbolo.faixa) { var fa = m.simbolo.faixa, hw = (fa.larg || 1) / 2, hp = (fa.prof || 1) / 2; D.poli([W(fa.x - hw, fa.z - hp), W(fa.x + hw, fa.z - hp), W(fa.x + hw, fa.z + hp), W(fa.x - hw, fa.z + hp)], cam, true); }
        nSol++;
      }
      if (!nSol) D.poli(polyPapel(M, m.pts), cam, true);
    });
  }

  /* ------------------------------------------------------------ COTAS (padrão `cota`: marca em ponto + cruz, texto a 1,04 mm da linha, número ".79") */
  function unicos(vs, tol) {
    var v = vs.slice().sort(function (a, b) { return a - b; }), out = [];
    v.forEach(function (x) { if (!out.length || x - out[out.length - 1] > tol) out.push(x); });
    return out;
  }
  function ortogonal(w) { var a = Math.abs(Math.sin(w.rotY)); return a < 0.02 || a > 0.98; }
  /* tira os pontos que ficariam a menos de 2,6 mm do anterior no papel (a cota de uma parede de 15 cm em 1:100 não tem lugar para o número) */
  function podar(P, k) {
    var out = [P[0]], min = 2.6 / k;
    for (var i = 1; i < P.length; i++) { if (P[i] - out[out.length - 1] >= min || i === P.length - 1) { if (P[i] - out[out.length - 1] < min && out.length > 1) out.pop(); out.push(P[i]); } }
    return out;
  }
  /* o denominador da escala do mapa (1:50 → 50): dele vêm a altura do texto e o afastamento entre cadeias */
  function escDe(M) { return Math.round(1000 / M.k); }
  function escalaCota(D, den) { D.escCota = den > 0 ? den : 50; return D.escCota; }
  function tabelaParedes(paredes) { var m = {}; paredes.forEach(function (w) { m[w.id] = w; }); return m; }
  /* COTAS EXTERNAS DA PRANCHA = a regra do BIM (js/bimplanta.js ladosPlanta), só da EDIFICAÇÃO: por lado, os cantos de fora + as faces das paredes
     internas que chegam à fachada, e o total por fora; muro, divisa e parede solta no terreno ficam de fora (paredesDaEdificacao, com os ambientes
     em o.ambientes). A CADEIA DE VÃOS da fachada (as esquadrias da parede de fora) fica mais perto da parede; só a mais próxima leva linha de chamada
     (curta); as outras flutuam, só com as marcas (como no caderno de referência). Parede fora de esquadro não entra (como no BIM). */
  function cotasExternas(D, M, paredes, vaos, o) {
    o = o || {};
    var G = GEO(), B = BP(), W = paredes.filter(ortogonal);
    if (!W.length || !B || !B.ladosPlanta) return 0;
    var den = escalaCota(D, escDe(M)), a1 = S.afastamento1(), entre = S.entreCadeias(den), pid = tabelaParedes(paredes), qtd = 0, tol = 0.05;
    var aabb = W.map(function (w) { var b = G.bbox(w.pts); return { minx: b[0], minz: b[1], maxx: b[2], maxz: b[3], w: w }; }), lista = aabb;
    var amb = arr(o.ambientes).filter(function (a) { return a && arr(a.pts).length >= 3; }).map(function (a) { return { pts: a.pts.map(function (p) { return { x: p[0], z: p[1] }; }) }; });
    if (amb.length && B.paredesDaEdificacao) { var ed = B.paredesDaEdificacao(aabb, amb, 0.3); if (ed.paredes.length) lista = ed.paredes; }
    var LD = B.ladosPlanta(lista, {}), SG = { topo: 1, base: -1, esq: 1, dir: -1 };
    ["topo", "base", "esq", "dir"].forEach(function (lado) {
      var C = LD[lado]; if (!C || !C.ticks || C.ticks.length < 2) return;
      var face = LD.faces[lado], horiz = lado === "topo" || lado === "base", sg = SG[lado], U = C.ticks.slice(), u0 = U[0], u1 = U[U.length - 1], vs = [], cadeias = [];
      arr(vaos).forEach(function (v) {
        var w = pid[v.parede]; if (!w || (Math.abs(Math.sin(w.rotY)) < 0.02) !== horiz) return;
        var b = G.bbox(w.pts), coord = horiz ? (lado === "topo" ? b[1] : b[3]) : (lado === "esq" ? b[0] : b[2]), c = horiz ? v.x : v.z;
        if (Math.abs(coord - face) > tol) return;
        vs.push(c - v.largura / 2, c + v.largura / 2);
      });
      var uv = unicos([u0, u1].concat(vs.filter(function (x) { return x > u0 + 0.02 && x < u1 - 0.02; })), 0.04);
      if (vs.length && uv.length > 2) cadeias.push(uv);
      if (U.length > 2) cadeias.push(U);
      cadeias.push([u0, u1]);
      var of = a1 * sg;
      cadeias.forEach(function (P0, i) {
        var P = podar(P0, M.k); if (P.length < 2) return;
        var pp, vals = [];
        if (horiz) { pp = P.map(function (u) { return M.P(u, face); }); for (var a = 0; a + 1 < P.length; a++) vals.push(cotaTxt(P[a + 1] - P[a])); }
        else { P = P.slice().reverse(); pp = P.map(function (u) { return M.P(face, u); }); for (var b2 = 0; b2 + 1 < P.length; b2++) vals.push(cotaTxt(P[b2] - P[b2 + 1])); }   /* de baixo para cima: o número da cota vertical se lê de baixo para cima */
        var r = D.cadeia(pp, of, vals, { offs: [of + sg * 4.5, of + sg * 7], semExt: i > 0, desde: pp.map(function () { return S.COTA.linha_de_chamada.do_objeto_mm; }) });
        of = (typeof r === "number" ? r : of) + sg * entre; qtd++;
      });
      (D._cotaLado = D._cotaLado || {})[lado] = { of: of, face: face };   /* onde a próxima cadeia (as das divisas) começa */
    });
    return qtd;
  }
  /* R01 — COTAS ATÉ AS DIVISAS (manual p.9: "cotas de todos os ambientes, passando de uma extremidade a outra do terreno"): depois das cadeias da edificação,
     uma cadeia do lote à edificação e de volta ao lote (os recuos) e outra com o lote inteiro, em cada lado. lote e edif = [x0, z0, x1, z1]. */
  function cotasDivisas(D, M, lote, edif) {
    var L = D._cotaLado; if (!L || !lote || !edif) return 0;
    var den = escalaCota(D, escDe(M)), entre = S.entreCadeias(den), qtd = 0;
    [["topo", 1, true], ["base", -1, true], ["esq", 1, false], ["dir", -1, false]].forEach(function (q) {
      var lado = q[0], sg = q[1], horiz = q[2], I = L[lado]; if (!I) return;
      var a0 = horiz ? 0 : 1, a1 = horiz ? 2 : 3, ps = [lote[a0], edif[a0], edif[a1], lote[a1]].sort(function (x, y) { return x - y; }), of = S.afastamento1() * sg, faceL0;
      /* a cadeia fica FORA do lote (a divisa/muro é a referência), como no manual */
      var faceL = lado === "topo" ? lote[1] : (lado === "base" ? lote[3] : (lado === "esq" ? lote[0] : lote[2])), cx = M.caixa;
      /* só quando a divisa/muro faz parte do quadro da planta (a margem de cotas fica junto dela); sem muro a cadeia cairia longe do desenho */
      /* se a edificação encosta na divisa, as cadeias do lote continuam DEPOIS das dela (não se cruzam) */
      if (Math.abs(faceL - I.face) < 1.0) of = I.of;
      else {   /* recuo maior que 1 m (a casa de referência: 1,40 m na lateral): as cadeias da edificação passam da divisa — a do lote começa DEPOIS da
                  última delas (o número da cadeia de dentro caía em cima da linha da cadeia do lote, 04/12/2026) */
        var dOut = (lado === "topo" || lado === "esq" ? I.face - faceL : faceL - I.face) * M.k, prec = Math.abs(I.of) - dOut;
        if (prec > Math.abs(of)) of = sg * prec;
      }
      if (Math.abs(faceL - (lado === "topo" ? cx[1] : (lado === "base" ? cx[3] : (lado === "esq" ? cx[0] : cx[2])))) > 0.3) return;
      if (lote[a0] < (horiz ? cx[0] : cx[1]) - 0.3 || lote[a1] > (horiz ? cx[2] : cx[3]) + 0.3) return;   /* o lote inteiro tem de caber no quadro da planta */
      var cads = [unicos(ps, 0.04), [lote[a0], lote[a1]]];
      cads.forEach(function (P0, i) {
        var P = podar(P0, M.k); if (P.length < 2) return;
        var fp = horiz ? M.P(0, faceL)[1] : M.P(faceL, 0)[0], disp = lado === "topo" ? fp - (M.oy - K.margemCotas) : (lado === "base" ? (M.oy + M.alt + K.margemCotas) - fp : (lado === "esq" ? fp - (M.ox - K.margemCotas) : (M.ox + M.larg + K.margemCotas) - fp));
        if (Math.abs(of) + 9 > disp) return;   /* sem lugar na margem da folha: a cadeia não entra (nada sai da moldura nem passa por cima do título) */
        var pp, vals = [];
        if (horiz) { pp = P.map(function (u) { return M.P(u, faceL); }); for (var a = 0; a + 1 < P.length; a++) vals.push(cotaTxt(P[a + 1] - P[a])); }
        else { P = P.slice().reverse(); pp = P.map(function (u) { return M.P(faceL, u); }); for (var b2 = 0; b2 + 1 < P.length; b2++) vals.push(cotaTxt(P[b2] - P[b2 + 1])); }
        var r = D.cadeia(pp, of, vals, { offs: [of + sg * 4.5, of + sg * 7], semExt: i > 0, desde: pp.map(function () { return S.COTA.linha_de_chamada.do_objeto_mm; }) });
        of = (typeof r === "number" ? r : of) + sg * entre; qtd++;
      });
    });
    return qtd;
  }
  /* R01 — símbolo de NÍVEL do piso em cada ambiente (manual p.9: ▼ +0,50) e X do PÉ-DIREITO DUPLO (manual p.10: "marcação de X quando há pé-direito duplo") */
  function niveisAmbientes(D, M, ambientes, o) {
    o = o || {}; var sem = [], G = GEO();
    arr(ambientes).forEach(function (a) {
      if (!a || arr(a.pts).length < 3) return;
      var P = a.pts.map(function (p) { return M.P(p[0], p[1]); }), bb = G.bbox(P), cen = G.centroide(P);
      if (num(a.pe, 0) >= (o.peDuplo || 3.6)) {
        var m = 1.2; D.linha(bb[0] + m, bb[1] + m, bb[2] - m, bb[3] - m, "ARQ-FINA"); D.linha(bb[2] - m, bb[1] + m, bb[0] + m, bb[3] - m, "ARQ-FINA");
      }
      var t = nivelTxt(num(a.base, 0)), w = largTexto(t, 2.2) + 4, pos = [[0, 7], [0, -7], [10, 0], [-10, 0], [0, 12], [0, -12]], ok = false;
      for (var i = 0; i < pos.length && !ok; i++) {
        var x = cen[0] + pos[i][0], y = cen[1] + pos[i][1];
        if (!G.pontoEmPol([x, y], P)) continue;
        if (D.livre([x - 4, y - 5, x + w + 8, y + 3], 0.3)) { D.nivel(x, y, t, 1); ok = true; }
      }
      if (!ok && S.grafico) {
        var pn = D.procura([cen[0] + w / 2, cen[1] + 7], w + 12, 8, [bb[0] + 0.5, bb[1] + 0.5, bb[2] - 0.5, bb[3] - 0.5], { folga: 0.3, passo: 1 });
        if (pn && [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(function (q) { return G.pontoEmPol([pn[0] + q[0] * (w + 12) / 2, pn[1] + q[1] * 4], P); })) { D.nivel(pn[0] - (w + 12) / 2 + 4, pn[1] + 1, t, 1); ok = true; }
      }
      /* R02 — último recurso (diagramar como o manual): o nível entra mesmo sem vão livre, sobre fundo branco, no ponto mais perto do centro que
         esteja DENTRO do ambiente e não pise em outro texto; só não entra se nem assim houver lugar (ambiente minúsculo) */
      if (!ok && o.forcar !== false) {
        var best = null, bd = 1e9;
        for (var gx = -14; gx <= 14 && !ok; gx += 2) for (var gy = -14; gy <= 14; gy += 2) {
          var x2 = cen[0] + gx, y2 = cen[1] + gy, cx2 = [x2 - 4, y2 - 5, x2 + w + 8, y2 + 3];
          if (!G.pontoEmPol([x2, y2], P) || !G.pontoEmPol([x2 + w + 6, y2], P) || !G.pontoEmPol([x2, y2 - 4], P)) continue;
          if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, cx2, 0.1); })) continue;
          var dd = gx * gx + gy * gy; if (dd < bd) { bd = dd; best = [x2, y2, cx2]; }
        }
        if (best) { mascara(D, best[2]); D.nivel(best[0], best[1], t, 1); ok = true; }
      }
      if (!ok) sem.push(a.nome);
    });
    return sem;
  }
  /* R02 — MÁSCARA: retângulo branco por trás de um texto que ficou sobre traço de desenho (o manual faz isso). Registra a caixa para o conferir() não contar como defeito. */
  function mascara(D, b) {
    D.add('<rect x="' + n(b[0]) + '" y="' + n(b[1]) + '" width="' + n(b[2] - b[0]) + '" height="' + n(b[3] - b[1]) + '" fill="#fff" stroke="none"/>');
    (D.mascaras = D.mascaras || []).push(b);
  }
  /* R02 — rótulo de uma linha no lugar livre mais perto de `pt` (e dentro de `poli`, se vier); sem lugar livre entra sobre FUNDO BRANCO onde não pise em outro texto.
     devolve true/false (false = nem assim coube). */
  function rotuloLivre(D, pt, texto, h, poli) {
    var G = GEO(), w = largTexto(texto, h), tentativas = [], gx, gy;
    for (gx = -30; gx <= 30; gx += 3) for (gy = -30; gy <= 30; gy += 3) tentativas.push([gx, gy, gx * gx + gy * gy]);
    tentativas.sort(function (a, b) { return a[2] - b[2]; });
    function caixa(t) { var x = pt[0] + t[0], y = pt[1] + t[1]; return [x - w / 2 - 0.4, y - h * 0.9, x + w / 2 + 0.4, y + h * 0.3]; }
    function dentro(b) { return !poli || (G.pontoEmPol([b[0], b[1]], poli) && G.pontoEmPol([b[2], b[1]], poli) && G.pontoEmPol([b[0], b[3]], poli) && G.pontoEmPol([b[2], b[3]], poli)); }
    var i, b;
    for (i = 0; i < tentativas.length; i++) { b = caixa(tentativas[i]); if (dentro(b) && D.livre(b, 0.2)) { D.texto(pt[0] + tentativas[i][0], pt[1] + tentativas[i][1], texto, h, { al: "C" }); return true; } }
    for (i = 0; i < tentativas.length; i++) {
      b = caixa(tentativas[i]); if (!dentro(b) || arr(D.tb).some(function (tb) { return cruzaCaixa(tb, b, 0.1); })) continue;
      mascara(D, b);
      D.texto(pt[0] + tentativas[i][0], pt[1] + tentativas[i][1], texto, h, { al: "C" }); return true;
    }
    return false;
  }
  /* duas caixas [x0, y0, x1, y1] se tocam (folga g) */
  function cruzaCaixa(a, b, g) { return a[0] < b[2] + g && a[2] > b[0] - g && a[1] < b[3] + g && a[3] > b[1] - g; }
  /* COTAS INTERNAS: em todo ambiente, DENTRO, o vão livre face a face (o do BIM: BimPlanta.cotasInternas mede de verdade e desvia de móvel e louça; vale
     para o ortogonal em L/T). A linha é flutuante (só as marcas); se o número não couber no lugar escolhido, a linha anda dentro do ambiente retangular
     até achar lugar livre. o.moveis = o que está no chão (obstáculo); o.semLugar (lista) recebe os ambientes que ficaram sem cota e o.cruza os que só acharam lugar com a linha por cima de móvel. */
  /* A COTA DE DENTRO no padrão gráfico: a linha anda de 10 em 10 cm (também no ambiente recortado, desde que ali ele tenha a MESMA largura) e o número anda ao longo dela; o número fica
     sempre DENTRO do ambiente. ⚠ antes ele entrava com fundo branco onde desse, e no banho pequeno isso apagava um pedaço da parede (29/12/2026). null = não cabe, e a folha sai sem ela */
  function cotaNoAmbiente(D, M, pts, c, q) {
    var G = GEO(), horiz = c.tipo === "larg", P = pts.map(function (p) { return M.Pp(p); }), desl = [0], j, i, s, melhor = null, segundo = null, terceiro = null;
    for (j = 1; j <= 40; j++) desl.push(0.1 * j, -0.1 * j);
    function em(t, f) { return G.pontoEmPol(horiz ? [t, f] : [f, t], pts); }
    function mesma(f) { if (em(c.a - 0.03, f) || em(c.b + 0.03, f)) return false; for (var n1 = 0; n1 <= 8; n1++) if (!em(c.a + 0.03 + (c.b - c.a - 0.06) * n1 / 8, f)) return false; return true; }
    function dentro(b) { var xm = (b[0] + b[2]) / 2, ym = (b[1] + b[3]) / 2; return [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]], [xm, b[1]], [xm, b[3]], [b[0], ym], [b[2], ym]].every(function (p) { return G.pontoEmPol(p, P); }); }
    for (i = 0; i < desl.length && !melhor; i++) {
      var f = c.fixo + desl[i]; if (f < q.lo + q.margem - 1e-6 || f > q.hi - q.margem + 1e-6 || !mesma(f)) continue;
      var A0 = horiz ? M.P(c.a, f) : M.P(f, c.b), A1 = horiz ? M.P(c.b, f) : M.P(f, c.a), folga = (hip(A1[0] - A0[0], A1[1] - A0[1]) - q.tw) / 2 - 1, tira = horiz ? [A0[0] + 0.6, A0[1] - 0.3, A1[0] - 0.6, A0[1] + 0.3] : [A0[0] - 0.3, A1[1] + 0.6, A0[0] + 0.3, A0[1] - 0.6];
      if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, tira, 0.1); }) || q.feitas.some(function (g) { return cruzaCaixa(tira, g.box, 0.2); })) continue;
      var limpa = D.livre(tira, 0.05);
      if (!limpa && segundo) continue;
      for (s = 0; s <= Math.max(0, folga); s += 1.5) {
        var achou = [s, -s].some(function (d) {
          var mx = (A0[0] + A1[0]) / 2 + (horiz ? d : 0), my = (A0[1] + A1[1]) / 2 - (horiz ? 0 : d), box = horiz ? [mx - q.tw / 2 - 0.3, my - q.sobe - q.h * 0.76 - 0.2, mx + q.tw / 2 + 0.3, my + 0.5] : [mx - q.lado - q.h * 0.76 - 0.2, my - q.tw / 2 - 0.3, mx + 0.5, my + q.tw / 2 + 0.3];
          if (!dentro(box) || q.feitas.some(function (g) { return cruzaCaixa(g.tira, box, 0.2); })) return false;
          var r = { A0: A0, A1: A1, box: box, tira: tira, desl: d, limpa: limpa };
          if (!D.livre(box, 0.2)) { if (!terceiro && !arr(D.tb).some(function (tb) { return cruzaCaixa(tb, box, 0.1); })) { terceiro = r; terceiro.mascara = true; } return false; }
          if (limpa) melhor = r; else segundo = r;
          return true;
        });
        if (achou) break;
      }
    }
    return melhor || segundo || terceiro;
  }
  function cotasInternas(D, M, ambientes, o) {
    o = o || {};
    var G = GEO(), B = BP(), q = 0;
    if (!B || !B.cotasInternas) return 0;
    var den = escalaCota(D, escDe(M)), h = S.alturaCota(den), sobe = S.COTA.texto_acima_da_linha_mm, k = M.k, lado = S.COTA.texto_ao_lado_vertical_mm;
    var margem = Math.max(0.25, (h * 0.76 + sobe + 0.8) / k);
    var obst = arr(o.moveis).map(function (m) { var b = G.bbox(m.pts); return b ? { minx: b[0], minz: b[1], maxx: b[2], maxz: b[3] } : null; }).filter(function (x) { return !!x; });
    arr(ambientes).forEach(function (a) {
      var pts = arr(a.pts); if (pts.length < 3) return;
      var R = B.cotasInternas([{ nome: a.nome, pts: pts.map(function (p) { return { x: p[0], z: p[1] }; }) }], { obstaculos: obst, margem: margem });
      var bb = a.bbox || G.bbox(pts), retang = !!bb && Math.abs(G.areaPol(pts) - (bb[2] - bb[0]) * (bb[3] - bb[1])) < 0.05, feitas = 0;
      var feitasAmb = [];   /* decide as duas cotas do ambiente ANTES de desenhar (uma não conta como obstáculo da outra: cruzam-se no vão) */
      /* R02: ambiente aberto/sem parede dos quatro lados (garagem coberta): o BIM não acha face a face; se o contorno é quase um retângulo, a cota é a do próprio contorno (largura e altura) */
      var lista = R.cotas;
      if (!arr(lista).length && o.forcar !== false && bb && Math.abs(G.areaPol(pts) - (bb[2] - bb[0]) * (bb[3] - bb[1])) < 0.12 * (bb[2] - bb[0]) * (bb[3] - bb[1])) {
        var cxm = (bb[0] + bb[2]) / 2, czm = (bb[1] + bb[3]) / 2;
        lista = [{ tipo: "larg", a: bb[0], b: bb[2], fixo: czm, v: bb[2] - bb[0] }, { tipo: "alt", a: bb[1], b: bb[3], fixo: cxm, v: bb[3] - bb[1] }];
      }
      lista.forEach(function (c) {
        var val = cotaTxt(c.v), tw = S.largTexto(val, h), horiz = c.tipo === "larg", lo = horiz ? bb[1] : bb[0], hi = horiz ? bb[3] : bb[2], melhor = null, segundo = null;
        if (tw + 1.0 > c.v * k) return;
        if (S.grafico) { var cg = cotaNoAmbiente(D, M, pts, c, { tw: tw, h: h, sobe: sobe, lado: lado, lo: lo, hi: hi, margem: margem, feitas: feitasAmb }); if (cg) feitasAmb.push({ c: cg, val: val, cruza: !cg.limpa, box: cg.box, tira: cg.tira }); return; }
        /* a linha do BIM primeiro; depois, no ambiente retangular, as paralelas de 5 em 5 cm, da mais perto para a mais longe */
        var desl = [0]; if (retang) { for (var j = 1; j <= 60; j++) desl.push(0.05 * j, -0.05 * j); }
        for (var i = 0; i < desl.length && !melhor; i++) {
          var f = c.fixo + desl[i]; if (f < lo + margem - 1e-6 || f > hi - margem + 1e-6) continue;
          var A0 = horiz ? M.P(c.a, f) : M.P(f, c.b), A1 = horiz ? M.P(c.b, f) : M.P(f, c.a), mid = [(A0[0] + A1[0]) / 2, (A0[1] + A1[1]) / 2], box, tira;
          if (horiz) { box = [mid[0] - tw / 2 - 0.3, A0[1] - sobe - h * 0.76 - 0.2, mid[0] + tw / 2 + 0.3, A0[1] + 0.5]; tira = [A0[0] + 0.6, A0[1] - 0.3, A1[0] - 0.6, A0[1] + 0.3]; }
          else { box = [A0[0] - lado - h * 0.76 - 0.2, mid[1] - tw / 2 - 0.3, A0[0] + 0.5, mid[1] + tw / 2 + 0.3]; tira = [A0[0] - 0.3, A1[1] + 0.6, A0[0] + 0.3, A0[1] - 0.6]; }
          if (!D.livre(box, 0.2)) continue;
          /* a linha da cota nunca atravessa um texto já escrito (rótulo, marcador, número de outra cota): com `segundo` ela só cruza traço de móvel */
          if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, tira, 0.1); })) continue;
          /* a outra cota do mesmo ambiente (ainda não desenhada): nem o número de uma sobre a linha da outra */
          var choca = feitasAmb.some(function (f) { return cruzaCaixa(f.tira, box, 0.2) || cruzaCaixa(tira, f.box, 0.2); });
          if (choca) continue;
          var cand = { A0: A0, A1: A1, box: box, tira: tira };
          if (D.livre(tira, 0.05)) melhor = cand; else if (!segundo) segundo = cand;   /* segundo: o número livre, mas a linha cruza móvel */
        }
        /* R02 — último recurso: o número entra sobre FUNDO BRANCO por cima de linha de móvel (como o manual faz), desde que não pise em outro texto
           e a linha esteja DENTRO do ambiente (vale também para ambiente em L/T, onde só a linha do BIM era tentada) */
        if (!melhor && !segundo && o.forcar !== false) {
          var dl2 = [0]; for (var j2 = 1; j2 <= 80; j2++) dl2.push(0.05 * j2, -0.05 * j2);
          for (var i2 = 0; i2 < dl2.length && !segundo; i2++) {
            var f2 = c.fixo + dl2[i2];
            var B0 = horiz ? [c.a, f2] : [f2, c.b], B1 = horiz ? [c.b, f2] : [f2, c.a];
            if (!G.pontoEmPol([(B0[0] + B1[0]) / 2, (B0[1] + B1[1]) / 2], pts) || !G.pontoEmPol([B0[0] * 0.75 + B1[0] * 0.25, B0[1] * 0.75 + B1[1] * 0.25], pts) || !G.pontoEmPol([B0[0] * 0.25 + B1[0] * 0.75, B0[1] * 0.25 + B1[1] * 0.75], pts)) continue;
            var A0b = M.P(B0[0], B0[1]), A1b = M.P(B1[0], B1[1]), mid2 = [(A0b[0] + A1b[0]) / 2, (A0b[1] + A1b[1]) / 2], box2, tira2;
            if (horiz) { box2 = [mid2[0] - tw / 2 - 0.3, A0b[1] - sobe - h * 0.76 - 0.2, mid2[0] + tw / 2 + 0.3, A0b[1] + 0.5]; tira2 = [A0b[0] + 0.6, A0b[1] - 0.3, A1b[0] - 0.6, A0b[1] + 0.3]; }
            else { box2 = [A0b[0] - lado - h * 0.76 - 0.2, mid2[1] - tw / 2 - 0.3, A0b[0] + 0.5, mid2[1] + tw / 2 + 0.3]; tira2 = [A0b[0] - 0.3, A1b[1] + 0.6, A0b[0] + 0.3, A0b[1] - 0.6]; }
            if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, box2, 0.1) || cruzaCaixa(tb, tira2, 0.1); })) continue;
            if (feitasAmb.some(function (f) { return cruzaCaixa(f.tira, box2, 0.2) || cruzaCaixa(tira2, f.box, 0.2); })) continue;
            segundo = { A0: A0b, A1: A1b, box: box2, tira: tira2, mascara: true };
          }
        }
        var esc1 = melhor || segundo;
        if (!esc1) return;
        feitasAmb.push({ c: esc1, val: val, cruza: !melhor, box: esc1.box, tira: esc1.tira });
      });
      feitasAmb.forEach(function (f) {
        if (f.c.mascara) mascara(D, f.box);
        D.cota(f.c.A0[0], f.c.A0[1], f.c.A1[0], f.c.A1[1], 0, f.val, { desde: [false, false], semExt: true, txDesl: f.c.desl }); q++; feitas++;
        if (f.cruza && o.cruza && o.cruza.indexOf(a.nome) < 0) o.cruza.push(a.nome);
      });
      if (!feitas && o.semLugar) o.semLugar.push(a.nome);
    });
    return q;
  }
  /* ⚠ O NOME QUE NÃO CABE VAI PARA FORA, COM UMA GUIA (25/12/2026, casa de referência; a regra da prancha elétrica, js/elepranchas.js nomeComGuia, agora também no fundo do hidro). Roteiro do
     defeito: banho de 6 m² na 1:100, com louça, tubo e rótulo de DN; o nome não tinha lugar livre e saía sobre fundo branco em cima do tubo. Como no desenho feito à mão: o nome fica no
     lugar livre mais perto e uma linha fina termina num ponto cheio DENTRO do ambiente. Dentro de OUTRO cômodo só se não houver lugar fora de todos.
     gu = { area: [x0, y0, x1, y1] (papel: o bloco da vista), tubo: camada que a guia evita cruzar }. A guia fica em D._guias (quem vem depois desvia dela). */
  function nomeComGuia(D, M, a, ambientes, nome, h, gu) {
    var G = GEO(), A = AP(), P = arr(a.pts).map(function (p) { return M.Pp(p); }), b0 = P.length > 2 ? G.bbox(P) : null, pf = M.P(a.cx, a.cz), w = largTexto(nome, h) + 1, hB = h * 1.25, alc = 55, alvos = [], cand = [], melhor = null, bc = 1e18, x, y, i;
    if (!b0) return false;
    var ar = gu.area || [b0[0] - alc, b0[1] - alc, b0[2] + alc, b0[3] + alc], jan = [Math.min(b0[0], pf[0] - alc), Math.min(b0[1], pf[1] - alc), Math.max(b0[2], pf[0] + alc), Math.max(b0[3], pf[1] + alc)];
    var tb = arr(D.tb).filter(function (t) { return cruzaCaixa(t, jan, 0); }), sg = [], tubo = [];
    arr(D.sg).forEach(function (q, k) { if (Math.max(q[0], q[2]) < jan[0] || Math.min(q[0], q[2]) > jan[2] || Math.max(q[1], q[3]) < jan[1] || Math.min(q[1], q[3]) > jan[3]) return; (arr(D.sgc)[k] === gu.tubo ? tubo : sg).push(q); });
    function semTraco(L, b) { for (var k = 0; k < L.length; k++) if (A.dentroCaixa(L[k], b)) return false; return true; }
    function folga(b, f) { return [b[0] - f, b[1] - f, b[2] + f, b[3] + f]; }
    function semTexto(b, f) { return !tb.some(function (t) { return cruzaCaixa(t, b, f); }); }
    function cruzam(p, q, s) { var d = (q[0] - p[0]) * (s[3] - s[1]) - (q[1] - p[1]) * (s[2] - s[0]), u, v; if (Math.abs(d) < 1e-12) return false; u = ((s[0] - p[0]) * (s[3] - s[1]) - (s[1] - p[1]) * (s[2] - s[0])) / d; v = ((s[0] - p[0]) * (q[1] - p[1]) - (s[1] - p[1]) * (q[0] - p[0])) / d; return u >= 0 && u <= 1 && v >= 0 && v <= 1; }
    function borda(p) { var m = 1e9; P.forEach(function (q, k) { var r = P[(k + 1) % P.length], dx = r[0] - q[0], dy = r[1] - q[1], L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((p[0] - q[0]) * dx + (p[1] - q[1]) * dy) / L2)) : 0; m = Math.min(m, Math.hypot(p[0] - q[0] - t * dx, p[1] - q[1] - t * dy)); }); return m; }
    /* ⚠ ANTES DA GUIA, DENTRO MESMO SOBRE A LOUÇA (25/12/2026, casa de referência: LAVABO, LAVANDERIA e DEPÓSITO jogados para fora na planta de esgoto): a louça e o móvel são fundo cinza e o
       nome pode passar por cima deles, com máscara; texto, tubo e parede continuam proibidos. A letra encolhe até 1,8 mm. */
    var pc = null, miolo = P.length > 2 ? G.bbox(P) : null, hs = [h, h * 0.9, Math.max(1.8, h * 0.82)], iH;
    for (iH = 0; iH < hs.length && !pc; iH++) {
      var wH = largTexto(nome, hs[iH]) + 0.4, aH = hs[iH] * 1.1;
      for (y = miolo[1] + aH / 2; y <= miolo[3] - aH / 2; y += 0.6) for (x = miolo[0] + wH / 2; x <= miolo[2] - wH / 2; x += 0.6) {
        var bi = [x - wH / 2, y - aH / 2, x + wH / 2, y + aH / 2];
        if (pc && Math.hypot(x - pf[0], y - pf[1]) >= pc.d) continue;
        if (![[bi[0], bi[1]], [bi[2], bi[1]], [bi[0], bi[3]], [bi[2], bi[3]]].every(function (q) { return G.pontoEmPol(q, P); })) continue;
        if (!semTexto(bi, 0.4) || !semTraco(tubo, folga(bi, 0.4)) || naArea(M, gu.paredes, bi)) continue;
        pc = { x: x, y: y, d: Math.hypot(x - pf[0], y - pf[1]), h: hs[iH], b: bi };
      }
    }
    if (pc) { if (!semTraco(sg, pc.b)) mascara(D, [pc.b[0] - 0.1, pc.b[1] - 0.1, pc.b[2] + 0.1, pc.b[3] + 0.1]); D.texto(pc.x, pc.y + pc.h * 0.36, nome, pc.h, { al: "C" }); return true; }
    /* onde a guia termina: dentro do ambiente, longe da parede, fora de texto e de tubo (sobre a louça só se não houver piso livre) */
    [true, false].forEach(function (limpo) {
      if (alvos.length) return;
      for (y = b0[1] + 0.8; y < b0[3]; y += 1.1) for (x = b0[0] + 0.8; x < b0[2]; x += 1.1) {
        var bA = [x - 0.6, y - 0.6, x + 0.6, y + 0.6];
        if (G.pontoEmPol([x, y], P) && borda([x, y]) >= 0.9 && semTexto(bA, 0.2) && semTraco(tubo, bA) && (!limpo || semTraco(sg, bA))) alvos.push([x, y]);
      }
    });
    if (!alvos.length) return false;
    var outros = arr(ambientes).filter(function (q) { return q !== a && arr(q.pts).length > 2; }).map(function (q) { return q.pts.map(function (p) { return M.Pp(p); }); });
    for (y = Math.max(ar[1], pf[1] - alc) + hB / 2; y <= Math.min(ar[3], pf[1] + alc) - hB / 2; y += 1.5) for (x = Math.max(ar[0], pf[0] - alc) + w / 2; x <= Math.min(ar[2], pf[0] + alc) - w / 2; x += 1.5) cand.push([x, y, Math.hypot(x - pf[0], y - pf[1])]);
    cand.sort(function (p, q) { return p[2] - q[2]; });
    var raio = alvos.reduce(function (m, q) { return Math.max(m, Math.hypot(q[0] - pf[0], q[1] - pf[1])); }, 0);
    function busca(nMiras, nLugares) {
    for (i = 0; i < cand.length && nLugares > 0 && cand[i][2] - raio - w / 2 - 1 <= bc; i++) {   /* daí em diante nem a guia mais curta ganharia */
      var c = cand[i], b = [c[0] - w / 2, c[1] - hB / 2, c[0] + w / 2, c[1] + hB / 2];
      if (!semTexto(b, 0.6) || !semTraco(tubo, folga(b, 0.5)) || !semTraco(sg, folga(b, 0.5)) || naArea(M, gu.paredes, b)) continue;
      nLugares--;
      var noOutro = outros.some(function (O) { return G.pontoEmPol([c[0], c[1]], O) || G.pontoEmPol([b[0], c[1]], O) || G.pontoEmPol([b[2], c[1]], O); }) ? 30 : 0;
      [[b[0] - 0.7, c[1]], [b[2] + 0.7, c[1]], [c[0], b[1] - 0.5], [c[0], b[3] + 0.5]].forEach(function (de, is) {
        alvos.map(function (q) { return { q: q, d: Math.hypot(q[0] - de[0], q[1] - de[1]) + noOutro + (is > 1 ? 1.5 : 0) }; }).sort(function (p, q) { return p.d - q.d; }).slice(0, nMiras).forEach(function (t) {
          if (t.d >= bc) return;
          if (tb.some(function (bT) { return !!A.dentroCaixa([de[0], de[1], t.q[0], t.q[1]], [bT[0] - 0.3, bT[1] - 0.3, bT[2] + 0.3, bT[3] + 0.3]); })) return;
          var custo = t.d + 6 * tubo.filter(function (s) { return cruzam(de, t.q, s); }).length + 0.3 * Math.min(12, sg.filter(function (s) { return cruzam(de, t.q, s); }).length);
          if (custo < bc) { bc = custo; melhor = { c: c, de: de, ate: t.q }; }
        });
      });
    }
    }
    busca(5, Infinity);
    /* ⚠ SEGUNDA VOLTA (25/12/2026): num banho cheio de rótulo as 5 miras mais perto tinham todas um texto no caminho da guia, e "BANHO DA SUÍTE 3" ficou sem nome na planta de esgoto com meio cômodo
       de piso livre do outro lado. Antes de desistir, os lugares mais perto tentam também as outras miras. */
    if (!melhor) busca(60, 600);
    if (!melhor) return false;
    var pt = []; for (i = 0; i < 8; i++) pt.push([melhor.ate[0] + 0.45 * Math.cos(i * Math.PI / 4), melhor.ate[1] + 0.45 * Math.sin(i * Math.PI / 4)]);
    D.linha(melhor.de[0], melhor.de[1], melhor.ate[0], melhor.ate[1], "ARQ-LIDER"); D.cheio(pt, "#000", ' data-cam="ARQ-LIDER"');
    D.texto(melhor.c[0], melhor.c[1] - hB / 2 + h * 0.98, nome, h, { al: "C" });
    (D._guias = D._guias || []).push([melhor.de[0], melhor.de[1], melhor.ate[0], melhor.ate[1]]);
    return true;
  }
  /* o nome em duas linhas, no espaço mais perto do meio: "BANHO DA / SUÍTE 3"; null quando é uma palavra só */
  function emDuas(t) {
    var m = t.length / 2, b = -1, i; for (i = 0; i < t.length; i++) if (t.charAt(i) === " " && (b < 0 || Math.abs(i - m) < Math.abs(b - m))) b = i;
    return b > 0 ? [t.slice(0, b), t.slice(b + 1)] : null;
  }
  /* roda `fn` como se só houvesse texto na folha: é a última tentativa do nome, que entra sobre fundo branco por cima do desenho */
  function soTextos(D, fn) {   /* ⚠ a linha de cota e a de nível continuam valendo: o fundo branco apagaria um pedaço delas */
    var oc = D._ocup, a = D.sg, b = D.sgc; D._ocup = null; D.sg = []; D.sgc = []; D._obstN = -1;
    a.forEach(function (s, i) { if (/COTA|NIVEL/.test(b[i] || "")) { D.sg.push(s); D.sgc.push(b[i]); } });
    try { return fn(); } finally { D._ocup = oc; D.sg = a; D.sgc = b; D._obstN = -1; }
  }
  /* o rótulo de UM ambiente no padrão gráfico, igual em toda planta (layout, forro, paginação): dentro do contorno, com o nome em uma ou em duas linhas;
     sem canto livre, sobre fundo branco por cima do móvel ou da luminária (nunca da parede nem de outro texto), que é como se faz à mão num banho pequeno.
     ⚠ o forro e a paginação chamavam o rotuloBloco direto e deixavam o banho e o vestíbulo SEM NOME na folha (29/12/2026). Devolve o centro ou null */
  function rotuloNoAmbiente(D, M, a, jogos, o) {
    o = o || {};
    var c = M.P(a.cx, a.cz), b = a.bbox || GEO().bbox(a.pts), P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]);
    var area = [P0[0] + 0.5, P0[1] + 0.5, P1[0] - 0.5, P1[1] - 0.5], poli = arr(a.pts).length > 2 ? a.pts.map(function (p) { return M.Pp(p); }) : null, todos = [];
    jogos.forEach(function (j) {
      var L = j.filter(function (x) { return !!x; }), par = L.length && L[0].h ? emDuas(L[0].t) : null;
      todos.push(L); if (par) todos.push([{ t: par[0], h: L[0].h, cor: L[0].cor }, { t: par[1], h: L[0].h, cor: L[0].cor }].concat(L.slice(1)));
    });
    var cc = rotuloBloco(D, c, null, area, { jogos: todos, h: 2.4, poli: poli, fundo: o.fundo });
    if (cc || !poli) return cc;
    var oc = D._ocup, sg0 = D.sg, sgc0 = D.sgc, sgA = [], sgcA = [];
    sg0.forEach(function (s, i) { if (/ARCO|PAREDE/.test(sgc0[i] || "")) { sgA.push(s); sgcA.push(sgc0[i]); } });   /* 1ª volta: por cima do móvel, mas fora do giro da porta; 2ª: onde couber */
    D._ocup = null; D.sg = sgA; D.sgc = sgcA; D._obstN = -1;
    try {
      cc = rotuloBloco(D, c, null, area, { jogos: todos, h: 2.4, poli: poli, fundo: true, fatores: [1, 0.9, 0.8, 0.7, 0.62] });
      if (!cc) { D.sg = []; D.sgc = []; D._obstN = -1; cc = rotuloBloco(D, c, null, area, { jogos: todos, h: 2.4, poli: poli, fundo: true, fatores: [1, 0.9, 0.8, 0.7] }); }
    } finally { D._ocup = oc; D.sg = sg0; D.sgc = sgc0; D._obstN = -1; }
    return cc;
  }
  /* rótulos de ambiente: nome, área, piso, pé-direito — no lugar livre mais perto do centro. o.guia = a saída do nome que não cabe dentro (nomeComGuia) */
  function rotulosAmbientes(D, M, ambientes, o) {
    o = o || {};
    var semLugar = [];
    ambientes.forEach(function (a) {
      var c = M.P(a.cx, a.cz), b = a.bbox || GEO().bbox(a.pts), P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]);
      var area = [P0[0] + 0.5, P0[1] + 0.5, P1[0] - 0.5, P1[1] - 0.5];
      var nome = { t: txt(a.nome).toUpperCase(), h: K.hLetra.rotulo }, ar = { t: "A = " + br(a.area, 2) + " m²" }, piso = { t: "Piso: " + a.piso }, pe = { t: "PD = " + br(a.pe, 2) + " m" };
      var jogos = [];
      /* no padrão gráfico o piso fica no quadro de acabamentos: a linha comprida é que não deixava o nome achar lugar entre os móveis */
      if (o.completo) jogos.push([nome, ar, a.piso && !S.grafico ? piso : null, pe]);
      jogos.push([nome, ar]);
      jogos.push([nome]);
      jogos = jogos.map(function (j) { return j.filter(function (x) { return !!x; }); });
      var cc = S.grafico ? rotuloNoAmbiente(D, M, a, jogos) : rotuloBloco(D, c, null, area, { jogos: jogos, h: 2.4 });
      /* R02: sem lugar livre para o bloco inteiro, o NOME entra sobre máscara dentro do ambiente (a área e o piso estão no quadro de acabamentos) */
      if (!cc && o.guia) cc = nomeComGuia(D, M, a, ambientes, txt(a.nome).toUpperCase(), 2.2, o.guia);
      if (!cc && o.forcar !== false) cc = rotuloLivre(D, c, txt(a.nome).toUpperCase(), 2.4, arr(a.pts).map(function (p) { return M.Pp(p); }));
      if (!cc) semLugar.push(a.nome);
    });
    return semLugar;
  }
  /* a caixa do texto (papel) pisa em algum destes contornos (metros)? Amostra a caixa de 1 em 1 mm: a parede de 15 cm a 1:50 tem 3 mm e passaria entre os cantos.
     `inteira`: pergunta se a caixa INTEIRA cabe dentro de um deles (o texto dentro do ambiente) */
  function naArea(M, areas, b, inteira) {
    var G = GEO();
    return arr(areas).some(function (a) {
      var ps = arr(a && a.pts); if (ps.length < 3) return false;
      var P = ps.map(function (p) { return M.Pp(p); }), bb = G.bbox(P); if (!bb || !cruzaCaixa(bb, b, 0)) return false;
      for (var y = b[1]; y <= b[3] + 1e-6; y += (b[3] - b[1]) / 2) for (var x = b[0]; x <= b[2] + 1e-6; x += 1) if (G.pontoEmPol([x, y], P) !== !!inteira) return !inteira;
      return !!inteira;
    });
  }
  /* a etiqueta com a medida ao lado de um vão de parede EM PÉ: dentro do ambiente quando há lugar (do lado de fora estão as linhas de cota), nunca sobre parede ou texto.
     Cada lugar tem um preço: afastar-se do vão custa pouco, sair do ambiente custa mais e cortar um traço (o fundo branco) custa caro. Do mais barato para o mais caro,
     para no primeiro que não tem como ser melhorado: numa planta cheia, medir todos os lugares custava caro. */
  function etiquetaEmPe(D, M, v, w, wt, h, nv, paredesPorId, o) {
    var P = M.P(v.x, v.z), sinal = M.P(v.x + nv[0], v.z + nv[1])[0] < P[0] ? -1 : 1, meia = w.espessura / 2 * M.k + wt / 2 + 1.1, tMax = Math.max(num(v.largura, 1) * M.k / 2 + h * 2.7, h * 4);
    var paredes = Object.keys(paredesPorId).map(function (id) { return paredesPorId[id]; }), L = [], melhor = null, s, g, t, q, i;
    for (s = 1; s >= -1; s -= 2) for (g = 0; g <= 20; g += 2.5) for (t = 0; t <= tMax + 1e-6; t += h * 0.9) for (q = t ? -1 : 1; q <= 1; q += 2) {
      var c = [P[0] + sinal * s * (meia + g), P[1] + q * t], b = [c[0] - wt / 2, c[1] - h * 0.5, c[0] + wt / 2, c[1] + h * 0.5];
      L.push({ c: c, b: b, preco: (naArea(M, o.ambientes, b, true) ? 0 : 1.5) + g * 0.3 + t * 0.1 + (s < 0 ? 0.05 : 0) });
    }
    L.sort(function (x, y) { return x.preco - y.preco; });
    for (i = 0; i < L.length && !(melhor && L[i].preco >= melhor.total); i++) {
      var l = L[i];
      if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, l.b, 0.1); }) || naArea(M, paredes, l.b)) continue;
      var corta = D.livre(l.b, 0.25) ? 0 : arr(D._obst).filter(function (sg) { return !!AP().dentroCaixa(sg, l.b); }).length || 1;
      if (corta && o.forcar === false) continue;
      if (!melhor || l.preco + corta * 8 < melhor.total) melhor = { total: l.preco + corta * 8, c: l.c, b: l.b, corta: corta };
    }
    if (!melhor) return false;
    if (melhor.corta) mascara(D, [melhor.b[0] - 0.2, melhor.b[1] - 0.1, melhor.b[2] + 0.2, melhor.b[3] + 0.1]);
    D.texto(melhor.c[0], melhor.c[1], v.cod, h, { al: "C", meio: true });
    return true;
  }
  /* etiquetas P01 / J01 junto de cada vão, do lado de fora da parede se houver lugar livre */
  /* A ETIQUETA DO PADRÃO GRÁFICO: só o código, dentro de uma plaquinha, encostada no vão. A largura e a altura estão no quadro de esquadrias; repetidas em cada vão
     ("P05A 0,80x2,10") elas se encavalavam no corredor com quatro portas. Do lado para onde a porta NÃO abre primeiro; a plaquinha tem fundo branco, então no aperto ela
     pode ficar sobre a linha de um móvel, nunca sobre outro texto nem sobre outra parede. */
  function etiquetasPlaca(D, M, vaos, paredesPorId) {
    var h = 1.8, alt = 3.2, sem = [], paredes = Object.keys(paredesPorId).map(function (id) { return paredesPorId[id]; });
    vaos.forEach(function (v) {
      var w = paredesPorId[v.parede]; if (!w || !v.cod) return;
      var th = num(v.rotY, w.rotY), nv = [Math.sin(th), Math.cos(th)], u = [Math.cos(th), -Math.sin(th)], wt = Math.max(5.2, largTexto(v.cod, h) + 2), c0 = M.P(v.x, v.z);
      var lado = v.tipo === "porta" && !/correr/i.test(txt(v.famId)) && v.abreFora ? -1 : 1, emPe = Math.abs(nv[0]) > 0.7, meia = w.espessura / 2 * M.k + (emPe ? wt : alt) / 2 + 0.9, L = [], ok = null, passo;
      [0, 1.6, 3.2, 5.2, 7.5].forEach(function (g) { [1, -1].forEach(function (s) { [0, 1, -1, 2, -2, 3, -3].forEach(function (t) {
        L.push({ g: meia + g, s: s, t: t * (emPe ? alt : wt) * 0.6, p: g + Math.abs(t) * 1.1 + (s > 0 ? 0 : 0.8) });
      }); }); });
      L.sort(function (a, b) { return a.p - b.p; });
      for (passo = 0; passo < 2 && !ok; passo++) for (var i = 0; i < L.length && !ok; i++) {
        var q = L[i], x = c0[0] + nv[0] * lado * q.s * q.g + u[0] * q.t, y = c0[1] + nv[1] * lado * q.s * q.g + u[1] * q.t, b = [x - wt / 2, y - alt / 2, x + wt / 2, y + alt / 2];
        if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, b, 0.3); }) || naArea(M, paredes, b)) continue;
        if (!passo && !D.livre(b, 0.2)) continue;
        ok = [x, y, b];
      }
      if (!ok) { sem.push(v.cod); return; }
      var r = alt / 2;
      D.add('<rect x="' + n(ok[2][0]) + '" y="' + n(ok[2][1]) + '" width="' + n(wt) + '" height="' + n(alt) + '" rx="' + n(r) + '" ry="' + n(r) + '" fill="#fff" stroke="' + S.CORES.preto + '" stroke-width="0.13" data-cam="ARQ-SIMBOLO"/>');
      D.texto(ok[0], ok[1], v.cod, h, { al: "C", meio: true });
    });
    return sem;
  }
  function etiquetasVaos(D, M, vaos, paredesPorId, o) {
    if (o && o.placa) return etiquetasPlaca(D, M, vaos, paredesPorId);
    var h = K.hLetra.vao, semLugar = [], med = !!(o && o.medidas);
    vaos.forEach(function (v) {
      var w = paredesPorId[v.parede]; if (!w) return;
      /* R01 (planta de esquadrias, manual p.18): a sigla leva a medida ao lado, "J3  1,50 x 1,20 / 1,10" (largura x altura / peitoril); a da porta é a da folha, como no quadro */
      var cod0 = v.cod; if (med) { var f2 = function (z) { return (Math.round(z * 100) / 100).toFixed(2).replace(".", ","); }; var v2 = {}; Object.keys(v).forEach(function (kk) { v2[kk] = v[kk]; }); var mf = v.folha || v; v2.cod = v.cod + " " + f2(mf.largura) + "x" + f2(mf.altura) + (v.tipo === "janela" ? "/" + f2(v.peitoril) : ""); v = v2; } void cod0;
      var th = num(v.rotY, w.rotY), nv = [Math.sin(th), Math.cos(th)], d = w.espessura / 2 + (h * 0.9 + 1.3) / M.k, wt = largTexto(v.cod, h);
      var cands = [1, -1, 2, -2].concat(med ? [3, -3, 4, -4] : []).map(function (s) { var fk = Math.abs(s) === 2 ? 1.9 : (Math.abs(s) === 3 ? 3.0 : (Math.abs(s) === 4 ? 4.2 : 1)); return M.P(v.x + nv[0] * d * fk * (s > 0 ? 1 : -1), v.z + nv[1] * d * fk * (s > 0 ? 1 : -1)); });
      /* ⚠ o texto é sempre deitado: na parede EM PÉ quem encosta nela é a metade da LARGURA dele (uns 14 mm com a medida ao lado), e não a altura da letra. Com a distância
         da parede deitada, "J01 1,00x1,00/1,10" passava por cima da parede e o fundo branco abria um buraco no desenho (24/12/2026, folha do layout) */
      if (med && Math.abs(M.P(v.x + nv[0], v.z + nv[1])[0] - M.P(v.x, v.z)[0]) / M.k > 0.7) { if (!etiquetaEmPe(D, M, v, w, wt, h, nv, paredesPorId, o)) semLugar.push(v.cod); return; }
      var ok = false;
      for (var i = 0; i < cands.length && !ok; i++) {
        var c = cands[i];
        if (D.livre([c[0] - wt / 2, c[1] - h * 0.5, c[0] + wt / 2, c[1] + h * 0.5], 0.25)) { D.texto(c[0], c[1], v.cod, h, { al: "C", meio: true }); ok = true; }
      }
      /* R02 — último recurso: a sigla entra sobre fundo branco no ponto mais perto do vão (do lado de fora, depois dentro) que não pise em outro texto */
      if (!ok && !(o && o.forcar === false)) {
        var ord = [1, -1, 1.5, -1.5, 2.2, -2.2, 3, -3], tan = [0, 1, -1, 2, -2], oj = [];
        ord.forEach(function (q) { tan.forEach(function (tt) { oj.push([q, tt]); }); });
        for (var j = 0; j < oj.length && !ok; j++) {
          var c2 = M.P(v.x + nv[0] * d * oj[j][0] + Math.cos(th) * wt / M.k * 0.55 * oj[j][1], v.z + nv[1] * d * oj[j][0] - Math.sin(th) * wt / M.k * 0.55 * oj[j][1]), bx2 = [c2[0] - wt / 2, c2[1] - h * 0.5, c2[0] + wt / 2, c2[1] + h * 0.5];
          if (arr(D.tb).some(function (tb) { return cruzaCaixa(tb, bx2, 0.1); })) continue;
          mascara(D, [bx2[0] - 0.2, bx2[1] - 0.1, bx2[2] + 0.2, bx2[3] + 0.1]);
          D.texto(c2[0], c2[1], v.cod, h, { al: "C", meio: true }); ok = true;
        }
      }
      if (!ok) semLugar.push(v.cod);
    });
    return semLugar;
  }

  /* ------------------------------------------------------------ NORTE, ESCALA GRÁFICA, MARCAS DE CORTE */
  function norte(D, cx, cy, anguloNorte, r) {
    r = r || 7;
    var a = (anguloNorte || 0) * Math.PI / 180, ux = -Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux;
    D.circ(cx, cy, r, "ARQ-SIMBOLO");
    D.cheio([[cx + ux * r * 1.35, cy + uy * r * 1.35], [cx + nx * r * 0.38, cy + ny * r * 0.38], [cx - nx * r * 0.38, cy - ny * r * 0.38]], "#000");
    D.linha(cx - ux * r, cy - uy * r, cx + ux * r * 0.2, cy + uy * r * 0.2, "ARQ-SIMBOLO");
    D.texto(cx + ux * r * 1.35 + ux * 1.0, cy + uy * r * 1.35 + uy * 1.0 + (uy < -0.5 ? -0.8 : 0.9), "N", 3.4, { al: "C", meio: true });
  }
  function escalaGrafica(D, x, y, k, metros) {
    /* barra de `metros` m em 5 trechos, alternando preto e branco */
    var seg = metros / 5, h = 1.6;
    for (var i = 0; i < 5; i++) {
      var x0 = x + i * seg * k;
      D.ret(x0, y, seg * k, h, "ARQ-SIMBOLO");
      if (i % 2 === 0) D.add('<rect x="' + n(x0) + '" y="' + n(y) + '" width="' + n(seg * k) + '" height="' + n(h) + '" fill="#000" stroke="none"/>');
      D.texto(x0, y - 0.9, br(i * seg, seg % 1 ? 1 : 0), 2.1, { al: "C" });
    }
    D.texto(x + metros * k, y - 0.9, br(metros, 0) + " m", 2.1, { al: "C" });
  }
  /* linha comprida (corte, nível) que se INTERROMPE onde já há texto, como na prancha feita à mão: o número da cota embaixo da linha AA não se lia. Só reta horizontal ou vertical;
     fora do padrão gráfico é a linha de sempre */
  function linhaVazada(D, x1, y1, x2, y2, cam) {
    if (S.visual && cam === "ARQ-EIXO" && !(S.visualCorte || S.visual).nivel.ver) return;   /* as linhas de nível do corte: o modelo de vista sem nível não as mostra */
    var hz = Math.abs(y1 - y2) < 0.01, vt = Math.abs(x1 - x2) < 0.01, f = 0.7, vs = [];
    if (!S.grafico || !(hz || vt)) { D.linha(x1, y1, x2, y2, cam); return; }
    var i = hz ? 0 : 1, fixo = hz ? y1 : x1, a = hz ? x1 : y1, b = hz ? x2 : y2, s = a <= b ? 1 : -1, de = Math.min(a, b), ate = Math.max(a, b);
    arr(D.tb).forEach(function (t) { if (t[1 - i] - 0.2 < fixo && t[3 - i] + 0.2 > fixo && t[i + 2] + f > de && t[i] - f < ate) vs.push([t[i] - f, t[i + 2] + f]); });
    vs.sort(function (p, q) { return p[0] - q[0]; });
    var at = de, tr = [];
    vs.forEach(function (v) { if (v[0] > at) tr.push([at, v[0]]); at = Math.max(at, v[1]); });
    if (at < ate) tr.push([at, ate]);
    if (s < 0) tr = tr.reverse().map(function (t) { return [t[1], t[0]]; });
    if (S.visual && (cam === "ARQ-EIXO" || cam === "ARQ-CORTE")) {   /* o nível e o corte cruzado no traço do modelo de vista */
      var Vl = S.visualCorte || S.visual, q = cam === "ARQ-EIXO" ? { w: Vl.nivel.pena, c: Vl.nivel.corLinha || Vl.nivel.cor, tr: Vl.nivel.traco } : { w: Vl.secao.pena * 0.7, c: Vl.secao.cor, tr: Vl.secao.traco };
      tr.forEach(function (t) { var p = hz ? [t[0], fixo, t[1], fixo] : [fixo, t[0], fixo, t[1]]; D._cam = cam; D.traco([[p[0], p[1]], [p[2], p[3]]], false); D._cam = null; D.add(S._motorVisual().svgMm([{ l: p, w: q.w, c: q.c, tr: q.tr }], function (x, y) { return [x, y]; }, { cam: cam })); });
      return;
    }
    tr.forEach(function (t) { if (hz) D.linha(t[0], fixo, t[1], fixo, cam); else D.linha(fixo, t[0], fixo, t[1], cam); });
  }
  /* marca de corte: linha traço-ponto através da planta, espessura nas pontas, letra e seta do lado que se olha */
  /* a linha do corte de a até b (já estendida), as setas e a letra em cada ponta; a letra procura lugar livre ao longo da linha prolongada */
  function marcaCorte(D, a, b, letra, olhar) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = hip(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * olhar, ny = ux * olhar;
    if (S.visual) {   /* MODELO DE VISTA PRONTO: linha, símbolo e pé da marca de corte são os do modelo (js/bimvisual.js secao) */
      var Sv = S.visual.secao, Bv = S._motorVisual(); D._cam = "ARQ-CORTE"; D.traco([a, b], false); D._cam = null;
      D.add(Bv.svgMm([{ l: [0, 0, 1, 0], w: Sv.pena, c: Sv.cor, tr: Sv.traco }], function (t) { return t ? b : a; }, { cam: "ARQ-CORTE" }));   /* inteira: a linha do corte passa por cima do desenho */
      [[a, -1, "ini"], [b, 1, "fim"]].forEach(function (q) {
        var p = q[0], s = q[1], rr = Sv.r, cs = [0, 6, 10, 14, 18], i, dd = 0, ach = false;
        for (i = 0; i < cs.length && !ach; i++) { var xc = p[0] + s * ux * (cs[i] + rr) + nx * rr * 0.3, yc = p[1] + s * uy * (cs[i] + rr) + ny * rr * 0.3; if (D.livre([xc - rr * 1.3, yc - rr * 1.3, xc + rr * 1.3, yc + rr * 1.3], 0.2)) { ach = true; dd = cs[i]; } }
        if (dd) D.add(Bv.svgMm([{ l: [0, 0, 1, 0], w: Sv.pena, c: Sv.cor }], function (t) { return [p[0] + s * ux * dd * t, p[1] + s * uy * dd * t]; }, { cam: "ARQ-CORTE" }));
        D.mascaras = D.mascaras || []; var mx = p[0] + s * ux * (dd + rr), my = p[1] + s * uy * (dd + rr); D.mascaras.push([mx - rr, my - rr, mx + rr, my + rr]);
        D.pecas(Bv.secao(S.visual, { letra: letra }, q[2]), function (x, y) { return [p[0] + s * ux * (dd + x) + nx * y, p[1] + s * uy * (dd + x) + ny * y]; }, "ARQ-SIMBOLO");
      });
      return;
    }
    linhaVazada(D, a[0], a[1], b[0], b[1], "ARQ-CORTE");
    /* R02 — SÍMBOLO DO MANUAL (p.11): na ponta da linha, um CÍRCULO com a letra repetida (AA / BB) e a SETA CHEIA do lado que se olha;
       o prolongamento da linha liga a ponta ao círculo. O círculo procura lugar livre ao longo do prolongamento. */
    [a, b].forEach(function (p, i) {
      var sx = i === 0 ? -ux : ux, sy = i === 0 ? -uy : uy;   /* sentido para fora da planta, ao longo da linha */
      D.linha(p[0], p[1], p[0] + nx * 4, p[1] + ny * 4, "ARQ-PAREDE");   /* o traço grosso da ponta (lado que se olha) */
      var h = 2.6, w = largTexto(letra + letra, h), r = Math.max(3.4, w / 2 + 0.9), ok = false, ds = [r + 6, r + 10, r + 14, r + 18], cx = 0, cy = 0, q;
      for (q = 0; q < ds.length && !ok; q++) {
        cx = p[0] + sx * ds[q]; cy = p[1] + sy * ds[q];
        if (D.livre([cx - r - 0.5, cy - r - 0.5, cx + r + 0.5, cy + r + 0.5], 0.3)) ok = true;
      }
      if (!ok) { cx = p[0] + sx * ds[0]; cy = p[1] + sy * ds[0]; }
      D.linha(p[0], p[1], cx - sx * r, cy - sy * r, "ARQ-CORTE");
      D.add('<circle cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + n(r) + '" fill="#fff" stroke="none"/>');
      if (S.grafico) (D.mascaras = D.mascaras || []).push([cx - r, cy - r, cx + r, cy + r]);   /* a bolinha tem fundo branco: a folha da planta do jardim atrás dela não aparece */
      D.circ(cx, cy, r, "ARQ-SIMBOLO");
      D.texto(cx, cy + h * 0.36, letra + letra, h, { al: "C" });
      /* a seta cheia encostada no círculo, apontando para o lado que se olha */
      var bx = cx + nx * (r + 0.2), by = cy + ny * (r + 0.2), tx = cx + nx * (r + 3.6), ty = cy + ny * (r + 3.6), hw = 1.5;
      D.cheio([[tx, ty], [bx - ny * hw, by + nx * hw], [bx + ny * hw, by - nx * hw]], "#000", ' data-cam="ARQ-SIMBOLO"');   /* por `cheio`, que registra o contorno: solto no papel, a etiqueta da janela caía em cima da seta */
    });
  }
  /* a linha de corte de uma folha: a primeira coordenada candidata em que a linha (com as pontas) não cruza nenhum texto já escrito */
  function escolherLinhaCorte(D, M, ct, ext) {
    var cands = arr(ct.cands).length ? ct.cands : [ct.coord], pick = cands[0];
    for (var i = 0; i < cands.length; i++) {
      var q0 = ct.pu0 != null ? ct.pu0 : ct.u0, q1 = ct.pu1 != null ? ct.pu1 : ct.u1, c0 = cands[i], a = ct.eixo === "x" ? M.P(q0 - ext, c0) : M.P(c0, q0 - ext), b = ct.eixo === "x" ? M.P(q1 + ext, c0) : M.P(c0, q1 + ext);
      var ux = (b[0] - a[0]), uy = (b[1] - a[1]), L = hip(ux, uy), nx = uy / L, ny = -ux / L;
      /* as pontas inclinadas de 6 mm e o ponto da letra também não podem cair em texto */
      if (!D.cortaTexto(a[0], a[1], b[0], b[1]) && !D.cortaTexto(a[0], a[1], a[0] + nx * 22, a[1] + ny * 22) && !D.cortaTexto(b[0], b[1], b[0] + nx * 22, b[1] + ny * 22)) { pick = c0; break; }
    }
    return pick;
  }

  /* ------------------------------------------------------------ COLUNA DE NOTAS, MOLDURA, CARIMBO */
  /* a coluna de notas (padrão `fonte` + `legendas`): Verdana em MAIÚSCULAS (títulos, legendas e notas); `quadro` é o QUADRO DE LEGENDAS do demolir/construir
     (b.quadro = { itens: [{ t, fill }] }), que traz o título espaçado, as amostras e a OBS. */
  function colunaNotas(D, g, blocos) {
    var col = g.coluna, car = g.carimbo, x0 = col.x + 4, wmax = col.w - 7, yMax = car.y - 3, yMin = col.y + 4, T = D.E.T, hBase = S.TEXTOS.legenda;
    var tent = [hBase, hBase * 0.92, hBase * 0.84, hBase * 0.76, hBase * 0.68].filter(function (hh) { return hh >= T.minimo - 1e-9; }), esc0 = null, coube = true;
    if (tent[tent.length - 1] > T.minimo + 1e-9) tent.push(T.minimo);
    var hq = S.TEXTOS.legenda_titulo, Lg = S.LEGENDAS.demolir_construir;
    function itemTxt(it) { return S.maiusc((it && typeof it === "object") ? it.t : it); }
    function medir(h) {
      var tot = 0;
      blocos.forEach(function (b) {
        if (b.quadro) { tot += Lg.linha_titulo + arr(b.quadro.itens).length * Lg.linha + Lg.obs_abaixo + hBase * 0.76 + 0.8 + 3.5; return; }
        tot += hq * 0.76 + hq * 0.55 + 1.5;
        arr(b.itens).forEach(function (it, i) {
          var pre = b.numerar ? (i + 1) + "- " : "- ", rec = S.largTexto(pre, h);
          tot += S.quebrar(itemTxt(it), h, wmax - rec).length * h * 1.42 + 0.7;
        });
        tot += 3.5;
      });
      return tot;
    }
    for (var i = 0; i < tent.length; i++) { if (medir(tent[i]) <= yMax - yMin) { esc0 = tent[i]; break; } }
    if (!esc0) { esc0 = tent[tent.length - 1]; coube = false; }
    var h = esc0, y = yMax - medir(h);
    D.linha(col.x, col.y, col.x, car.y, "ARQ-MOLDURA");
    blocos.forEach(function (b) {
      if (b.quadro) {
        var r = S.quadroLegendas(D, x0, y, Math.min(Lg.largura, wmax), b.quadro.itens, {});
        y += r.h + 3.5; return;
      }
      D.texto(x0, y + hq * 0.76, S.maiusc(b.titulo), hq);
      y += hq * 0.76 + hq * 0.55 + 1.5;
      arr(b.itens).forEach(function (it, i) {
        var o = (it && typeof it === "object") ? it : { t: txt(it) }, pre = b.numerar ? (i + 1) + "- " : "- ", rec = S.largTexto(pre, h);
        var ls = S.quebrar(S.maiusc(o.t), h, wmax - rec);
        D.texto(x0, y + h * 0.76, pre, h, { cor: o.cor });
        ls.forEach(function (s) { D.texto(x0 + rec, y + h * 0.76, s, h, { cor: o.cor }); y += h * 1.42; });
        y += 0.7;
      });
      y += 3.5;
    });
    return coube;
  }

  /* ------------------------------------------------------------ CONFERÊNCIA DE SOBREPOSIÇÃO */
  function quadCorta(G, sg, q) {
    var a = [sg[0], sg[1]], b = [sg[2], sg[3]];
    if (G.pontoEmPol(a, q) || G.pontoEmPol(b, q)) return true;
    for (var i = 0; i < 4; i++) if (G.interSegSeg(a, b, q[i], q[(i + 1) % 4])) return true;
    return false;
  }
  function bb(q) { var xs = q.map(function (p) { return p[0]; }), ys = q.map(function (p) { return p[1]; }); return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)]; }
  /* encolhe a caixa do texto 0,1 mm: o contorno do ofício de letra não é matéria do desenho */
  function encolher(q, f) {
    var c = [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4];
    return q.map(function (p) { var dx = p[0] - c[0], dy = p[1] - c[1], L = hip(dx, dy) || 1; return [p[0] - dx / L * f, p[1] - dy / L * f]; });
  }
  function conferir(D, janela, ignorar) {
    var G = GEO(), A = AP(), out = { textoTexto: [], textoLinha: [], foraJanela: [], n: { textos: arr(D.caixas).length, segmentos: D.sg.length } };
    var cx = arr(D.caixas), ig = ignorar || null;
    out.textoTexto = A.sobreposicoes(cx, 0.15).map(function (p) { return p[0] + " × " + p[1]; });
    var obst = [];
    D.sg.forEach(function (s, i) { var cam = D.sgc[i] || "ARQ-SIMBOLO"; if (!CAM_SEM_OBSTACULO.test(cam)) obst.push({ s: s, cam: cam }); });
    cx.forEach(function (t) {
      var q = encolher(t.p, 0.12), b = bb(q);
      if (arr(D.mascaras).some(function (m) { var cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2; return cx >= m[0] - 0.6 && cx <= m[2] + 0.6 && cy >= m[1] - 0.6 && cy <= m[3] + 0.6; })) { if (janela && (b[0] < janela[0] - 0.01 || b[1] < janela[1] - 0.01 || b[2] > janela[2] + 0.01 || b[3] > janela[3] + 0.01)) out.foraJanela.push(t.s); return; }   /* R02: texto sobre máscara branca de propósito */
      for (var i = 0; i < obst.length; i++) {
        var o = obst[i], s = o.s;
        if (Math.max(s[0], s[2]) < b[0] || Math.min(s[0], s[2]) > b[2] || Math.max(s[1], s[3]) < b[1] || Math.min(s[1], s[3]) > b[3]) continue;
        if (quadCorta(G, s, q)) { if (!ig || !ig(t, o)) { out.textoLinha.push(t.s + " × " + o.cam); (out.detalhe = out.detalhe || []).push({ t: t.s, cam: o.cam, seg: o.s, box: b }); } break; }
      }
      if (janela && (b[0] < janela[0] - 0.01 || b[1] < janela[1] - 0.01 || b[2] > janela[2] + 0.01 || b[3] > janela[3] + 0.01)) out.foraJanela.push(t.s);
    });
    out.total = out.textoTexto.length + out.textoLinha.length + out.foraJanela.length;
    return out;
  }

  var ArqDesenho = { K: K, ligarGrafico: ligarGrafico, calado: calado, ocupar: ocupar, estilo: estilo, novo: novo, atr: atr, pts: pts, fundoPol: fundoPol, mapa: mapa, polyPapel: polyPapel, br: br, cotaTxt: cotaTxt, cm1: cotaTxt, escalaCota: escalaCota, titulo: titulo, nivelTxt: nivelTxt, esc: esc, n: n,
    rotuloBloco: rotuloBloco, rotuloNoAmbiente: rotuloNoAmbiente, soTextos: soTextos, paredesPlanta: paredesPlanta, cortarParedesNosVaos: cortarParedesNosVaos, cortarVaos: true, cotasDivisas: cotasDivisas, niveisAmbientes: niveisAmbientes, rotuloLivre: rotuloLivre, mascara: mascara, emendarParedes: emendarParedes, rotulosMuros: rotulosMuros, pilaresPlanta: pilaresPlanta, vaosPlanta: vaosPlanta, moveisPlanta: moveisPlanta, cotasExternas: cotasExternas, cotasInternas: cotasInternas,
    rotulosAmbientes: rotulosAmbientes, etiquetasVaos: etiquetasVaos, norte: norte, escalaGrafica: escalaGrafica, marcaCorte: marcaCorte, linhaVazada: linhaVazada, escolherLinhaCorte: escolherLinhaCorte, colunaNotas: colunaNotas, conferir: conferir,
    estiloParede: estiloParede, conv: conv, S: S, CAM_SEM_OBSTACULO: CAM_SEM_OBSTACULO, largTexto: largTexto };
  global.ArqDesenho = ArqDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
