/* =====================================================================
 * bimvisual.js — MODELOS DE VISTA PRONTOS (o "jeito" do desenho: papel, linha, parede cortada, cor, vidro, piso, sombra, cota, símbolo
 * de corte, de nível, de eixo, nome de ambiente, chão, título e o 3D). ES5 puro. Motor em Node: node tools/test-bimvisual.js
 *
 * O PEDIDO (Rogério, 29/12/2026, com duas imagens): "vou mandando sempre os estilos que eu vou gostando e você vai implementando como
 * template… quando a gente selecionar esse modelo de vista, ele vai alterar o 3D, a planta baixa… se eu gerar uma prancha, ele vai gerar
 * com esse modelo"; "até o modelo das linhas, das cotas, da cor que sai a parede, a textura do vidro, do piso, tudo… até o símbolo de
 * corte, de nível. Sempre vai seguir o modelo que eu te passar".
 *
 * COMO SE ACRESCENTA UM MODELO: um objeto em MODELOS, com `de` apontando para o mais parecido e só o que muda. Nenhum outro arquivo muda:
 * a lista, a miniatura, a planta, o corte, a fachada, o 3D e a folha leem daqui. tools/test-bimvisual.js reprova ficha com campo errado.
 *
 * ⚠ SEM MODELO ESCOLHIDO NADA MUDA: `ler("")` devolve null e quem desenha segue pelo caminho de sempre, byte a byte.
 * ⚠ O ESTILO DA VISTA (js/bimestilovista.js: arquitetônica, forro, hidro…) diz O QUE aparece; este aqui diz COM QUE CARA. Um não troca o outro.
 * ⚠ Medidas em mm de PAPEL e cor em #rrggbb. "T" = a tinta do modelo, "P" = o papel. Os símbolos saem como peças simples (linha, polígono,
 *   círculo, texto) para a tela (js/desenho2d.js) e a folha de arquitetura (js/arqvista.js) desenharem os MESMOS.
 * ===================================================================== */
(function (global) {
  "use strict";

  function obj(x) { return x && typeof x === "object" && !Array.isArray(x) ? x : {}; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function hex(c) { return /^#[0-9a-f]{6}$/i.test(String(c || "")); }
  function INST() { if (global.BimVisualInst) return global.BimVisualInst; if (typeof require === "function") { try { return require("./bimvisualinst.js"); } catch (e) { return null; } } return null; }
  /* junta o filho por cima do pai, campo a campo; null no filho apaga o do pai */
  function juntar(a, b) {
    var o = {}, k; a = obj(a); b = obj(b);
    for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) o[k] = a[k];
    for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) {
      if (b[k] === undefined) continue;
      o[k] = b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) ? juntar(o[k], b[k]) : b[k];
    }
    return o;
  }

  /* ------------------------------------------------------------ AS FICHAS
     papel, tinta, meio (a tinta do que é de fundo)
     letra   { estreita: 0..1 (letra condensada), maiuscula }
     corte   { alv, risco, conc, contorno, pena, penaFina, cats: { categoria: cor }, outros: cor }  — o que o plano corta. pena = 1 a 16 (data/penas-ra.json)
     linhas  { cor, pena, cats: { categoria: cor } }                                               — o que se vê além do corte
     fundo   a pintura por baixo das linhas (js/bimvisualfundo.js) ou null: { cor, textura, paleta, manter, satura, clareia, tom, sombra, vidro, agua, luz, neblina, esconde }
     cota    { ver, cor, marca, texto, unidade, casas, pena }     ver: false = o modelo não mostra cota (a pessoa pode ligar em "Mostrar cotas e níveis")
     nivel   { ver, simbolo: triangulo | alvo | bola, lados: 1 | 2, linhas: 1 | 2, sigla, cor, corLinha, texto, traco, pena }
     secao   { simbolo: seta | triangulo | quadrante | disco, r, pena, traco, pe, noCorte, cor }     — a marca de corte na planta (e, com noCorte, o corte cruzado dentro do corte)
     eixo    { forma: circulo | hexagono | duplo, onde: alto | baixo | dois, r, traco, pena, cor }
     ambiente{ modelo: simples | caixa, cor, noCorte }            — nome do cômodo; noCorte = nome e nível do piso escritos no corte
     chao    { modelo: tracinhos | pontos | linha | cheio, prof, cor, fundo, pena, onda }
     titulo  { modelo: linha | barra | bolha, cor }
     tres    o 3D: { estilo: linha | sombreado | textura, fundo, sombra, arestas, facesClaras }
     inst    só nos modelos de hidrossanitário e de elétrica: js/bimvisualinst.js explica os campos. O modelo geral não tem
     porTipo { planta: {…}, corte: {…}, elevacao: {…} }           — o que é só de um desenho */
  var BASE = {
    papel: "#ffffff", tinta: "#111111", meio: "#9aa0a6",
    letra: { estreita: 1, maiuscula: false },
    corte: { alv: "#dcdcdc", risco: null, conc: "#9a9a9a", contorno: "T", pena: 4, penaFina: 2, cats: {}, outros: null },
    linhas: { cor: null, pena: null, cats: {} },
    fundo: null,
    cota: { ver: true, cor: "T", marca: "obliquo", texto: 2.5, pena: 0.13 },
    nivel: { ver: true, simbolo: "triangulo", lados: 1, linhas: 1, sigla: "", cor: "T", corLinha: null, texto: 2.5, traco: [20, 5, 10, 5], pena: 0.13 },
    secao: { simbolo: "seta", r: 4, pena: 0.18, traco: [8, 1.5, 1, 1.5], pe: 0, noCorte: false, cor: "T" },
    eixo: { forma: "circulo", onde: "alto", r: 4, traco: [12.7, 3.175, 3.175, 3.175], pena: 0.13, cor: "T" },
    ambiente: { modelo: "simples", cor: "T", noCorte: false, tarja: false },
    chao: { modelo: "tracinhos", prof: 10, cor: "T", fundo: null, pena: 0.7, onda: false },
    titulo: { modelo: "linha", cor: "T" },
    inst: null,   /* MODELO DE INSTALAÇÕES (js/bimvisualinst.js): a disciplina, a cor, a pena e o traço de cada sistema, e o cinza da casa por trás */
    tres: { estilo: "sombreado", fundo: null, sombra: 0, arestas: false, facesClaras: false, linha: null, cores: null, satura: null, clareia: null, foco: null },   /* linha = cor do traço; cores = { face, vidro, telhado... } por grupo de peça ("material" = a cor da peça), só no estilo "linha"; satura e clareia amaciam o "material"; foco = { op, cor, linha, opLinha, cores } a casa translúcida e a cor dos tubos no modelo de instalações */
    porTipo: {}
  };

  var VERDE = "#5f7f3a", MADEIRA = "#8a5a3a";
  var MODELOS = {
    /* a 1ª imagem dele, o corte de cima de cada par: fundo cinza-claro, cor do material, vidro azulado, sombra de sol macia, nenhuma cota */
    "humanizado": {
      nome: "Humanizado", para: "Apresentação ao cliente", resumo: "Cor e textura dos materiais, vidro azulado e sombra de sol, em fundo cinza-claro. Sem cotas.",
      papel: "#efefef", tinta: "#2b2b2b", meio: "#a8a8a8",
      corte: { alv: "#f6f6f4", risco: null, conc: "#d5d5d2", contorno: "#2b2b2b", pena: 3, penaFina: 1, outros: "#e3e1dc", cats: { OST_Roofs: MADEIRA, OST_StructuralFraming: "#d5d5d2", OST_Floors: "#cfcfcb" } },
      linhas: { cor: "#77736c", pena: 1, cats: { OST_Walls: "#8d8982", OST_Windows: "#4c4a46", OST_Doors: "#6a665f", OST_GenericModel: "#98948c", OST_Planting: VERDE } },
      fundo: { cor: "material", textura: true, satura: 0.94, clareia: 0.1, tom: { planta: { satura: 0.62, clareia: 0.3 }, terreno: { satura: 0.62, clareia: 0.3 } }, sombra: 0.24, vidro: { cor: "#c3dadd", op: 0.42 }, agua: { cor: "#7f9cad", op: 0.85 }, luz: { lado: "dir", alto: 1.15, frente: 2, abre: 1 } },
      cota: { ver: false, cor: "#c0392b", texto: 2 }, nivel: { ver: false, cor: "#6b6b6b", corLinha: "#b9b9b9", simbolo: "bola", texto: 2 },
      secao: { simbolo: "disco", r: 3.6, cor: "#2b2b2b" }, eixo: { cor: "#8a8a8a", r: 3.6 },
      chao: { modelo: "linha", cor: "#3a3a3a", pena: 0.6 }, titulo: { modelo: "simples", cor: "#4a4a4a" }, ambiente: { cor: "#2b2b2b", tarja: true },
      tres: { estilo: "textura", fundo: "#efefef", sombra: 0.5, arestas: true },
      porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } } }
    },
    /* a 1ª imagem, o corte de baixo de cada par: o mesmo corte em linha finíssima, paredes brancas, madeira só no telhado, cotas vermelhas miúdas em pé */
    "executivo-leve": {
      nome: "Executivo Leve", para: "Projeto executivo de arquitetura", resumo: "Linha fina cinza, paredes brancas, vidro claro e cotas vermelhas pequenas. Níveis empilhados à direita.",
      papel: "#efefef", tinta: "#3a3a3a", meio: "#b9b9b9",
      corte: { alv: "#ffffff", risco: null, conc: "#e6e6e6", contorno: "#3a3a3a", pena: 3, penaFina: 1, outros: "#ffffff", cats: { OST_Roofs: MADEIRA, OST_Floors: "#dedede" } },
      linhas: { cor: "#a9a9a9", pena: 1, cats: { OST_Windows: "#7f8c8f", OST_Doors: "#8f8f8f", OST_Roofs: "#7a5136", OST_StructuralFraming: "#8f8f8f" } },
      fundo: { cor: "#ffffff", textura: false, sombra: 0, paleta: { madeira: "#d9c4ae", telhado: "#b98b66" }, vidro: { cor: "#dbe7e6", op: 0.75 }, agua: { cor: "#d3dfe4", op: 0.9 } },
      cota: { cor: "#d4322c", marca: "obliquo", texto: 1.8, unidade: "m", casas: 2, pena: 0.1 },
      nivel: { simbolo: "alvo", lados: 1, linhas: 2, cor: "#2b2b2b", corLinha: "#bdbdbd", texto: 1.8, traco: [3, 1.5], pena: 0.1 },
      secao: { simbolo: "quadrante", r: 3.6, pena: 0.13, traco: [5, 1.5, 1, 1.5], cor: "#2b2b2b" }, eixo: { cor: "#9a9a9a", r: 3.4, traco: [6, 1.5, 1, 1.5], pena: 0.1 },
      ambiente: { modelo: "simples", cor: "#3a3a3a", noCorte: true },
      chao: { modelo: "linha", cor: "#3a3a3a", pena: 0.5 }, titulo: { modelo: "simples", cor: "#4a4a4a" },
      tres: { estilo: "linha", fundo: "#efefef", arestas: true, facesClaras: true, linha: "#8c8c8c", cores: { face: "#ffffff", telhado: "#b98b66", madeira: "#d9c4ae", vidro: "#dbe7e6", agua: "#d3dfe4", terreno: "#f4f4f2", planta: "#b6c4a8", metal: "#c4c4c4" } },
      porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } }, planta: { fundo: { paleta: { terreno: "#f4f4f2", planta: "#e6ebe1" } } } }
    },
    /* a 2ª imagem dele: papel branco, corte em cinza médio com contorno preto, sombra cinza chapada nas paredes do fundo, chão pontilhado com a borda ondulada,
       eixos embaixo com a cadeia de cotas em ponto, nível dos dois lados com a sigla embaixo da linha, marca de corte em círculo com triângulo preto */
    "tecnico-cinza": {
      nome: "Técnico em Cinza", para: "Engenheiros e projeto técnico", resumo: "Corte em cinza com contorno preto, sombra cinza, chão pontilhado, eixos embaixo e níveis dos dois lados.",
      papel: "#ffffff", tinta: "#111111", meio: "#a3a3a3", letra: { estreita: 0.84, maiuscula: true },
      corte: { alv: "#8c8c8c", risco: null, conc: "#8c8c8c", contorno: "#111111", pena: 4, penaFina: 2, outros: "#8c8c8c", cats: { OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
      linhas: { cor: "#8f8f8f", pena: 1, cats: { OST_Walls: "#6f6f6f", OST_Stairs: "#6f6f6f", OST_Doors: "#6f6f6f", OST_Windows: "#6f6f6f", OST_Furniture: "#b3b3b3", OST_GenericModel: "#a8a8a8" } },
      fundo: { cor: "#ffffff", textura: false, sombra: 0.22, vidro: { cor: "#f1f3f4", op: 0.5 }, agua: { cor: "#e6eaec", op: 0.9 }, luz: { lado: "esq", alto: 1, frente: 2.4, abre: 1 } },
      cota: { cor: "#111111", marca: "ponto", texto: 2.2, unidade: "mm", casas: 0, pena: 0.1 },
      nivel: { simbolo: "alvo", lados: 2, linhas: 2, sigla: "NV", cor: "#111111", corLinha: "#8a8a8a", texto: 2.2, traco: [2.4, 1.2], pena: 0.13 },
      secao: { simbolo: "triangulo", r: 4, pena: 0.5, traco: [3.2, 1.6], pe: 4, noCorte: true, cor: "#111111" },
      eixo: { forma: "hexagono", onde: "baixo", r: 3.8, traco: [5, 1.2, 0.8, 1.2], pena: 0.13, cor: "#444444" },
      ambiente: { modelo: "caixa", cor: "#111111", noCorte: true },
      chao: { modelo: "pontos", prof: 11, cor: "#8a8a8a", fundo: "#f1f1f1", pena: 0.35, onda: true }, titulo: { modelo: "bolha", cor: "#111111" },
      tres: { estilo: "linha", fundo: "#ffffff", sombra: 0.35, arestas: true, facesClaras: true, linha: "#1c1c1c", cores: { face: "#ececec", piso: "#b5b5b5", telhado: "#9c9c9c", estrutura: "#9c9c9c", madeira: "#b0b0b0", esquadria: "#cfcfcf", metal: "#6e6e6e", vidro: "#d3dadd", agua: "#dfe4e6", terreno: "#e4e4e4", planta: "#b4b4b4", movel: "#e0e0e0", louca: "#f4f4f4" } },
      porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } } }
    },
    /* o corte de concurso: massa preta cheia, sombra suave, nada mais em cor */
    "massa-preta": {
      de: "tecnico-cinza", nome: "Massa Preta", para: "Concurso e portfólio", resumo: "Tudo o que é cortado em preto cheio, sombra leve e linha fina. Leitura forte de longe.",
      letra: { estreita: 1, maiuscula: true },
      corte: { alv: "#161616", conc: "#161616", outros: "#161616", contorno: "#111111", pena: 3, cats: { OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
      linhas: { cor: "#9c9c9c", cats: { OST_Walls: "#7c7c7c", OST_Furniture: "#a8a8a8" } },
      fundo: { sombra: 0.15, luz: { lado: "esq", alto: 1, frente: 2 } },
      cota: { marca: "obliquo", unidade: "m", casas: 2, texto: 2 },
      nivel: { simbolo: "triangulo", lados: 1, linhas: 1, sigla: "", texto: 2.2, corLinha: "#9c9c9c", traco: [6, 1.5, 1, 1.5] },
      secao: { simbolo: "disco", r: 3.8, pena: 0.25, traco: [8, 1.5, 1, 1.5], pe: 0, noCorte: false },
      eixo: { forma: "circulo", onde: "alto", cor: "#777777" }, ambiente: { modelo: "simples", noCorte: false },
      chao: { modelo: "cheio", prof: 8, cor: "#161616", fundo: "#161616", pena: 0.5, onda: false }, titulo: { modelo: "simples" },
      tres: { linha: "#6a6a6a", cores: { face: "#ffffff", piso: "#2a2a2a", telhado: "#1c1c1c", estrutura: "#1c1c1c", madeira: "#3a3a3a", esquadria: "#ffffff", metal: "#1c1c1c", vidro: "#c9d0d3", agua: "#8d9498", terreno: "#dcdcdc", planta: "#b9b9b9", movel: "#f3f3f3", louca: "#ffffff" } }
    },
    /* cores claras e chapadas, sem textura: a prancha de estudo preliminar */
    "pastel": {
      de: "humanizado", nome: "Pastel", para: "Estudo preliminar", resumo: "Cores claras e lisas, sem textura, sombra suave e cotas discretas.",
      papel: "#fbf8f3", tinta: "#4a4641", meio: "#bdb6ab",
      corte: { alv: "#5b5650", conc: "#5b5650", outros: "#8a837a", contorno: "#4a4641", pena: 3, cats: { OST_Roofs: "#a9745a", OST_Floors: "#5b5650", OST_StructuralFraming: "#5b5650", OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
      linhas: { cor: "#a39b90", cats: { OST_Walls: "#a39b90", OST_Windows: "#7d766d", OST_Doors: "#8e877d", OST_GenericModel: "#b9b2a7" } },
      fundo: { cor: "material", textura: false, satura: 0.55, clareia: 0.42, sombra: 0.13, vidro: { cor: "#cfe3e6", op: 0.6 }, agua: { cor: "#bcd9e0", op: 0.95 }, paleta: { terreno: "#dfe5cd", planta: "#b8c9a0", parede: "#f3ece2" } },
      cota: { ver: true, cor: "#9a7b5f", marca: "ponto", texto: 2 }, nivel: { ver: true, simbolo: "bola", cor: "#7d766d", corLinha: "#d5cdc1", texto: 2, traco: [3, 1.5] },
      secao: { cor: "#a9745a" }, eixo: { cor: "#a39b90" }, chao: { modelo: "cheio", prof: 7, cor: "#cdc3b4", fundo: "#e6dfd3", pena: 0.35, onda: true }, titulo: { cor: "#4a4641" }, ambiente: { cor: "#4a4641" },
      tres: { estilo: "linha", fundo: "#fbf8f3", sombra: 0.35, arestas: true, facesClaras: true, linha: "#a39b90", satura: 0.55, clareia: 0.3, cores: { face: "material", parede: "#f0e8dc", terreno: "#d3c9b8", planta: "#a9bd90", vidro: "#c6dde1", agua: "#a9cdd6", metal: "#8a837a" } }
    },
    /* preto no branco, sem pintura: o que vai para o carimbo da prefeitura e para a obra */
    "engenharia": {
      nome: "Engenharia", para: "Obra, prefeitura e cópia em preto", resumo: "Só preto no branco: parede com hachura, linhas fortes, cotas em centímetro. Copia bem em qualquer impressora.",
      corte: { alv: "#ffffff", risco: "#444444", conc: "#bfbfbf", contorno: "#000000", pena: 5, penaFina: 2, cats: {} },
      linhas: { cor: "#111111", pena: 1, cats: { OST_Furniture: "#6f6f6f", OST_GenericModel: "#6f6f6f" } },
      cota: { cor: "#000000", marca: "obliquo", texto: 2.5, unidade: "cm", casas: 0, pena: 0.18 },
      nivel: { simbolo: "triangulo", linhas: 1, texto: 2.5, cor: "#000000", traco: [8, 2, 2, 2] },
      secao: { simbolo: "quadrante", r: 4.5, pena: 0.35, traco: [8, 1.5, 1, 1.5], pe: 3 }, eixo: { forma: "circulo", r: 4.5, pena: 0.18 },
      letra: { maiuscula: true }, ambiente: { modelo: "simples" }, chao: { modelo: "tracinhos", pena: 0.7 }, titulo: { modelo: "linha" },
      tres: { estilo: "linha", fundo: "#ffffff", arestas: true, facesClaras: true }
    },
    /* a cópia azul: linha clara em papel azul */
    "planta-azul": {
      nome: "Planta Azul", para: "Apresentação e decoração", resumo: "Linhas claras sobre papel azul, como a cópia heliográfica antiga.",
      papel: "#1f4e87", tinta: "#ffffff", meio: "#8fb0d6", inverte: true, letra: { estreita: 0.9, maiuscula: true },
      corte: { alv: "#dbe8f7", conc: "#ffffff", outros: "#dbe8f7", contorno: "#ffffff", pena: 3, penaFina: 1, cats: { OST_Windows: "#1f4e87", OST_Doors: "#1f4e87", OST_Furniture: "#1f4e87" } },
      linhas: { cor: "#a9c5e6", pena: 1, cats: { OST_Walls: "#c7daf0", OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#7ea3cf", OST_GenericModel: "#7ea3cf" } },
      cota: { cor: "#ffffff", marca: "seta", texto: 2.2, pena: 0.13 },
      nivel: { simbolo: "triangulo", cor: "#ffffff", corLinha: "#8fb0d6", texto: 2.2 }, secao: { simbolo: "disco", cor: "#ffffff" }, eixo: { forma: "duplo", cor: "#c7daf0" },
      chao: { modelo: "tracinhos", cor: "#ffffff", pena: 0.5 }, titulo: { modelo: "barra" },
      tres: { estilo: "linha", fundo: "#1f4e87", arestas: true, facesClaras: true, linha: "#ffffff", cores: { face: "#2b5f9d", piso: "#25568f", telhado: "#3a70b0", vidro: "#7fb0e2", agua: "#4f8bc9", terreno: "#1f4e87" } }
    },
    /* tudo em branco e cinza; cor só na madeira, no verde e na água */
    "madeira-e-verde": {
      de: "humanizado", nome: "Madeira e Verde", para: "Interiores e paisagismo", resumo: "Tudo branco e cinza, com cor só na madeira, nas plantas e na água.",
      papel: "#ffffff", tinta: "#222222",
      corte: { alv: "#3b3b3b", conc: "#3b3b3b", outros: "#6e6e6e", contorno: "#222222", cats: { OST_Roofs: "#3b3b3b", OST_Floors: "#3b3b3b", OST_StructuralFraming: "#3b3b3b", OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
      linhas: { cor: "#9b9b9b", cats: { OST_Walls: "#9b9b9b", OST_Windows: "#6c6c6c", OST_Doors: "#7c7c7c", OST_GenericModel: "#ababab" } },
      fundo: { cor: "#fafafa", textura: { madeira: 1, planta: 1, terreno: 1 }, manter: { madeira: 1, planta: 1, terreno: 1 }, satura: 0.8, clareia: 0.12, sombra: 0.18, vidro: { cor: "#e3ecee", op: 0.5 }, agua: { cor: "#9fc3cc", op: 0.9 } },
      cota: { ver: true, cor: "#555555", marca: "ponto", texto: 2 }, nivel: { ver: true, cor: "#555555", corLinha: "#c9c9c9", simbolo: "bola", texto: 2, traco: [3, 1.5] },
      secao: { cor: "#222222" }, chao: { modelo: "cheio", prof: 7, cor: "#8f8f8f", fundo: "#e4e4e4", pena: 0.4, onda: false },
      tres: { estilo: "linha", fundo: "#ffffff", sombra: 0.4, arestas: true, facesClaras: true, linha: "#7a7a7a", cores: { face: "#fafafa", madeira: "material", planta: "material", terreno: "#e4e1da", piso: "#d9d9d9", estrutura: "#d9d9d9", metal: "#3b3b3b", vidro: "#dfeaec", agua: "#9fc3cc" } }
    },
    /* o desenho a lápis: papel de esboço, parede riscada na diagonal, tudo em grafite */
    "grafite": {
      de: "humanizado", nome: "Grafite", para: "Estudo e conversa com o cliente", resumo: "Como desenho a lápis: papel creme, parede riscada na diagonal e sombra leve de grafite.",
      papel: "#f8f4ea", tinta: "#3b3835", meio: "#c2bbae",
      corte: { alv: "#d6cfc1", risco: "#5a554e", conc: "#8d877c", outros: "#b9b2a5", contorno: "#3b3835", pena: 3, penaFina: 1, cats: { OST_Roofs: "#8d877c", OST_Floors: "#8d877c", OST_StructuralFraming: "#8d877c", OST_Windows: "#f8f4ea", OST_Doors: "#f8f4ea", OST_Furniture: "#f8f4ea" } },
      linhas: { cor: "#8b857b", cats: { OST_Walls: "#77716a", OST_Windows: "#6b665f", OST_Doors: "#77716a", OST_Furniture: "#a19a8e", OST_GenericModel: "#a19a8e", OST_Planting: "#8f968a" } },
      fundo: { cor: "#fbf8f0", textura: false, sombra: 0.17, vidro: { cor: "#e2e3de", op: 0.6 }, agua: { cor: "#d5d9d6", op: 0.9 }, paleta: { madeira: "#e6dfd0", telhado: "#d3cbbb", terreno: "#efeadd", planta: "#e9e5d8", piso: "#f3eee2" } },
      cota: { ver: true, cor: "#6b665f", marca: "obliquo", texto: 2, pena: 0.1 }, nivel: { ver: true, simbolo: "triangulo", cor: "#3b3835", corLinha: "#b3ab9d", texto: 2, traco: [4, 1.5] },
      secao: { simbolo: "seta", r: 3.8, cor: "#3b3835" }, eixo: { cor: "#8b857b", r: 3.6, traco: [6, 1.5, 1, 1.5] },
      chao: { modelo: "tracinhos", cor: "#3b3835", pena: 0.6 }, titulo: { modelo: "linha", cor: "#3b3835" }, ambiente: { cor: "#3b3835" },
      tres: { estilo: "linha", fundo: "#f8f4ea", sombra: 0.35, arestas: true, facesClaras: true, linha: "#6b665f", cores: { face: "#faf6ec", piso: "#e6dfd0", telhado: "#c4bbaa", estrutura: "#d9d2c3", madeira: "#d3cab7", vidro: "#d5d8d3", agua: "#cbd1ce", metal: "#8d877c", terreno: "#ebe5d6", planta: "#c3c8b6" } }
    },
    /* a gravura antiga: papel envelhecido e tinta marrom, a madeira e a telha um tom acima */
    "sepia": {
      de: "humanizado", nome: "Sépia", para: "Restauro, casa de campo e quadro de parede", resumo: "Papel envelhecido e tinta marrom, com sombra quente. Tudo em tons de terra.",
      papel: "#f0e2c8", tinta: "#4a2c17", meio: "#c9b08d",
      corte: { alv: "#6b4226", risco: null, conc: "#4a2c17", outros: "#8a5e3b", contorno: "#3a210f", pena: 3, penaFina: 1, cats: { OST_Roofs: "#8a4b2a", OST_Floors: "#4a2c17", OST_StructuralFraming: "#4a2c17", OST_Windows: "#f0e2c8", OST_Doors: "#f0e2c8", OST_Furniture: "#f0e2c8" } },
      linhas: { cor: "#9a7650", cats: { OST_Walls: "#8a6440", OST_Windows: "#6b4226", OST_Doors: "#7d5534", OST_Furniture: "#ad8a63", OST_GenericModel: "#ad8a63", OST_Planting: "#8f8450" } },
      fundo: { cor: "#f6ebd5", textura: false, sombra: 0.2, vidro: { cor: "#d9cfb0", op: 0.6 }, agua: { cor: "#b9bd9f", op: 0.9 }, paleta: { madeira: "#d2a878", telhado: "#c07f55", terreno: "#dfcda6", planta: "#cdbb8a", piso: "#ecdbb9" } },
      cota: { ver: true, cor: "#7d4a24", marca: "ponto", texto: 2, pena: 0.1 }, nivel: { ver: true, simbolo: "alvo", cor: "#4a2c17", corLinha: "#b9986e", texto: 2, traco: [4, 1.5, 1, 1.5] },
      secao: { simbolo: "disco", cor: "#4a2c17" }, eixo: { forma: "duplo", cor: "#8a6440", r: 3.8 },
      chao: { modelo: "cheio", prof: 7, cor: "#6b4226", fundo: "#d0b083", pena: 0.45, onda: true }, titulo: { modelo: "linha", cor: "#4a2c17" }, ambiente: { cor: "#4a2c17" },
      tres: { estilo: "linha", fundo: "#f0e2c8", sombra: 0.4, arestas: true, facesClaras: true, linha: "#7d5534", cores: { face: "#f3e6cc", parede: "#f3e6cc", piso: "#dcc59b", telhado: "#b5714a", estrutura: "#cbb58c", madeira: "#b98a5c", esquadria: "#8a5e3b", metal: "#7d5534", vidro: "#cfc7a6", agua: "#a9b397", terreno: "#cbb688", planta: "#a39d64", movel: "#e6d3ae" } }
    },
    /* o cortado em vermelho-tijolo, o resto em linha preta fina no papel branco: lê de longe onde há parede */
    "corte-vermelho": {
      de: "massa-preta", nome: "Corte Vermelho", para: "Concurso, reforma e publicação", resumo: "Tudo o que é cortado em vermelho-tijolo cheio, o resto em linha preta fina no papel branco.",
      tinta: "#1b1b1b",
      corte: { alv: "#b63a26", conc: "#b63a26", outros: "#b63a26", contorno: "#8f2a1a", pena: 3, cats: { OST_Windows: "#ffffff", OST_Doors: "#ffffff", OST_Furniture: "#ffffff" } },
      linhas: { cor: "#4d4d4d", cats: { OST_Walls: "#3a3a3a", OST_Windows: "#2a2a2a", OST_Doors: "#3a3a3a", OST_Furniture: "#8a8a8a", OST_GenericModel: "#8a8a8a", OST_Planting: "#9a9a9a" } },
      fundo: { sombra: 0, vidro: { cor: "#eef1f2", op: 0.6 }, paleta: { piso: "#ffffff" } },
      cota: { cor: "#4d4d4d", marca: "ponto", texto: 2 }, nivel: { simbolo: "bola", cor: "#b63a26", corLinha: "#b5b5b5", texto: 2 },
      secao: { simbolo: "disco", cor: "#b63a26" }, eixo: { cor: "#777777" }, chao: { modelo: "cheio", prof: 5, cor: "#b63a26", fundo: "#e9c6bd", pena: 0.6, onda: false }, titulo: { modelo: "linha", cor: "#1b1b1b" }, ambiente: { cor: "#1b1b1b" },
      tres: { linha: "#2e2e2e", sombra: 0.25, cores: { face: "#ffffff", piso: "#f3f3f3", telhado: "#c4513c", estrutura: "#ebebeb", madeira: "#b63a26", esquadria: "#ffffff", metal: "#4d4d4d", vidro: "#dbe3e6", agua: "#cfd9dd", terreno: "#efefef", planta: "#d9d9d9", movel: "#f6f6f6", louca: "#ffffff" } }
    },
    /* papel escuro, linha clara e a luz acesa por dentro das janelas */
    "noturno": {
      nome: "Noturno", para: "Apresentação em tela e redes sociais", resumo: "Papel azul-escuro, linhas claras e o vidro aceso em amarelo, como a casa à noite.",
      papel: "#151b26", tinta: "#f1ede3", meio: "#5f6c80", inverte: true,
      corte: { alv: "#e4dfd2", risco: null, conc: "#c9c3b4", outros: "#a9a596", contorno: "#f7f4ec", pena: 3, penaFina: 1, cats: { OST_Windows: "#151b26", OST_Doors: "#151b26", OST_Furniture: "#151b26" } },
      linhas: { cor: "#7f8da3", pena: 1, cats: { OST_Walls: "#9aa7ba", OST_Windows: "#f0c46a", OST_Doors: "#b8a37a", OST_Furniture: "#6c7a90", OST_GenericModel: "#6c7a90", OST_Planting: "#6f8f78" } },
      fundo: { cor: "#212a39", textura: false, sombra: 0.14, vidro: { cor: "#f4b94a", op: 0.85 }, agua: { cor: "#2f6f8f", op: 0.95 }, paleta: { madeira: "#4a3d31", telhado: "#2b3546", terreno: "#1a2420", planta: "#2c4436", piso: "#26303f" }, luz: { lado: "dir", alto: 1.1, frente: 2, abre: 1 } },
      cota: { cor: "#f0c46a", marca: "ponto", texto: 2.2, pena: 0.13 }, nivel: { simbolo: "bola", cor: "#f1ede3", corLinha: "#4a566a", texto: 2.2, traco: [3, 1.5] },
      secao: { simbolo: "disco", cor: "#f0c46a" }, eixo: { forma: "circulo", cor: "#8b98ac", r: 3.8 }, ambiente: { cor: "#f1ede3" },
      chao: { modelo: "cheio", prof: 7, cor: "#8b98ac", fundo: "#0e131b", pena: 0.4, onda: false }, titulo: { modelo: "simples", cor: "#f1ede3" },
      tres: { estilo: "linha", fundo: "#151b26", arestas: true, facesClaras: true, linha: "#8b98ac", cores: { face: "#323d50", piso: "#28323f", telhado: "#262f3d", estrutura: "#3a465a", madeira: "#5a4836", esquadria: "#1d2532", metal: "#4a566a", vidro: "#ffc95e", agua: "#2f7a9c", terreno: "#1b2521", planta: "#355241", movel: "#3a465a", louca: "#5a6679" } },
      porTipo: { corte: { fundo: { esconde: { terreno: 1 } } }, elevacao: { fundo: { esconde: { terreno: 1 } } } }
    },
    /* a maquete de papel: branco sobre branco, só a sombra desenha */
    "maquete-branca": {
      de: "humanizado", nome: "Maquete Branca", para: "Volume, fachada e concurso", resumo: "Tudo branco, como maquete de papel: quem desenha é a sombra. Linha cinza bem clara.",
      papel: "#ffffff", tinta: "#5a5a5a", meio: "#d5d5d5",
      corte: { alv: "#ffffff", risco: null, conc: "#ffffff", outros: "#ffffff", contorno: "#6f6f6f", pena: 4, penaFina: 1, cats: { OST_Roofs: "#ffffff", OST_Floors: "#ffffff", OST_StructuralFraming: "#ffffff" } },
      linhas: { cor: "#c9c9c9", cats: { OST_Walls: "#c2c2c2", OST_Windows: "#b0b0b0", OST_Doors: "#bcbcbc", OST_GenericModel: "#d2d2d2", OST_Planting: "#d8d8d8" } },
      fundo: { cor: "#fdfdfd", textura: false, sombra: 0.13, vidro: { cor: "#f0f3f4", op: 0.45 }, agua: { cor: "#e8ecee", op: 0.95 }, paleta: { piso: "#f6f6f6", terreno: "#f1f1f1", planta: "#f1f1f1" } },
      cota: { ver: true, cor: "#9a9a9a", marca: "ponto", texto: 2, pena: 0.1 }, nivel: { ver: true, simbolo: "bola", cor: "#8a8a8a", corLinha: "#d9d9d9", texto: 2, traco: [3, 1.5] },
      secao: { cor: "#8a8a8a" }, eixo: { cor: "#b0b0b0" }, chao: { modelo: "cheio", prof: 8, cor: "#b9b9b9", fundo: "#eeeeee", pena: 0.35, onda: false }, titulo: { modelo: "simples", cor: "#6a6a6a" }, ambiente: { cor: "#6a6a6a" },
      tres: { estilo: "linha", fundo: "#dadada", sombra: 0.6, arestas: true, facesClaras: true, linha: "#bcbcbc", cores: { face: "#e6e6e6", vidro: "#cfd6d9", agua: "#d3dbde", planta: "#d6d6d6", terreno: "#dedede" } }
    },

    /* ------------------------------------------------ HIDROSSANITÁRIO
       a casa vira um cinza-azulado claro e o tubo salta na cor da função dele, a mesma da legenda "cores x tipos de sistema" */
    "hidro-colorido": {
      nome: "Hidro Colorido", para: "Projeto hidrossanitário", resumo: "A casa em azul-acinzentado bem claro e cada sistema forte na sua cor: fria azul, quente vermelha, esgoto verde.",
      papel: "#ffffff", tinta: "#1f3140", meio: "#b3c1cd",
      inst: { disc: "hidraulica", pena: 5, penaSimbolo: 2, esconde: { eletrica: 1, frigorigeno: 1 }, sis: {}, arq: { parede: "#d9e3eb", contorno: "#9db0c0", linha: "#c0cdd8" }, moldura: "#0b4f8a" },
      corte: { alv: "#c3d2de", risco: null, conc: "#aebfcd", outros: "#e3eaf0", contorno: "#8ea3b5", pena: 2, penaFina: 1, cats: {} },
      linhas: { cor: "#a9b8c5", pena: 1, cats: { OST_Walls: "#93a6b6", OST_Furniture: "#c3ced8", OST_GenericModel: "#c3ced8" } },
      cota: { cor: "#4b6478", marca: "obliquo", texto: 2.2, pena: 0.1 }, nivel: { simbolo: "alvo", cor: "#0b4f8a", corLinha: "#b3c1cd", texto: 2.2, traco: [4, 1.5] },
      secao: { simbolo: "disco", cor: "#0b4f8a" }, eixo: { cor: "#7f95a8", r: 3.8 }, ambiente: { cor: "#4b6478" },
      chao: { modelo: "cheio", prof: 7, cor: "#8ea3b5", fundo: "#eef3f7", pena: 0.4, onda: true }, titulo: { modelo: "linha", cor: "#0b4f8a" },
      tres: { estilo: "linha", fundo: "#ffffff", arestas: true, facesClaras: true, linha: "#5c7387", cores: { face: "#eef3f7", vidro: "#dbe8f2", louca: "#ffffff" }, foco: { op: 0.035, cor: "#c3d8e8", linha: "#4f7698", opLinha: 0.17 } }
    },
    /* para copiar em preto: a função se lê pelo tom, pela pena e pelo traço, nunca só pela cor */
    "hidro-tecnico": {
      de: "hidro-colorido", nome: "Hidro Técnico", para: "Obra, prefeitura e cópia em preto", resumo: "Sem cor: fria em linha cheia, quente tracejada, esgoto na linha mais grossa, ventilação em traço curto. A casa fica em cinza fino.",
      tinta: "#111111", meio: "#bdbdbd", letra: { maiuscula: true },
      inst: { pena: 3, conexao: "#d0d0d0", rotulo: "#333333", chamada: "#111111", moldura: "#111111", arq: { parede: "#dedede", contorno: "#a6a6a6", linha: "#c8c8c8" },
        sis: { af: { cor: "#151515" }, abastecimento: { cor: "#7a7a7a" }, extravasor: { cor: "#5c5c5c" }, bombeamento: { cor: "#3a3a3a" }, descarga: { cor: "#4a4a4a" }, aq: { cor: "#6e6e6e", traco: [2.4, 1], padrao: "projecao" },
          es: { cor: "#262626", pena: 2 }, gordura: { cor: "#565656", pena: 2 }, ve: { cor: "#a2a2a2", traco: [1.4, 0.9], padrao: "projecao" }, ap: { cor: "#8c8c8c", padrao: "corte" }, reuso: { cor: "#9a9a9a", padrao: "oculta" },
          irrigacao: { cor: "#666666", padrao: "oculta" }, gas: { cor: "#b0b0b0", padrao: "eixo" }, dreno: { cor: "#bcbcbc", padrao: "oculta" } } },
      corte: { alv: "#cfcfcf", conc: "#b5b5b5", outros: "#e6e6e6", contorno: "#8f8f8f" }, linhas: { cor: "#b0b0b0", cats: { OST_Walls: "#9a9a9a", OST_Furniture: "#c9c9c9", OST_GenericModel: "#c9c9c9" } },
      cota: { cor: "#333333" }, nivel: { simbolo: "triangulo", cor: "#111111", corLinha: "#b5b5b5" }, secao: { simbolo: "quadrante", cor: "#111111" }, eixo: { cor: "#777777" }, ambiente: { cor: "#444444" },
      chao: { modelo: "tracinhos", cor: "#777777", fundo: null }, titulo: { modelo: "linha", cor: "#111111" },
      tres: { linha: "#5a5a5a", cores: { face: "#f2f2f2", vidro: "#e4e4e4", louca: "#ffffff" }, foco: { op: 0.035, cor: "#d6d6d6", linha: "#6a6a6a", opLinha: 0.16,
        cores: { af: "#1f1f1f", aq: "#7a7a7a", es: "#333333", ve: "#b5b5b5", ap: "#9a9a9a", gas: "#c4c4c4", dreno: "#cfcfcf", tubo: "#6a6a6a" } } }
    },

    /* ------------------------------------------------ ELÉTRICA
       a casa num bege claro e cada papel numa cor: luz âmbar, tomada azul, comando verde, eletroduto laranja, quadro vermelho */
    "eletrica-colorida": {
      nome: "Elétrica Colorida", para: "Projeto elétrico", resumo: "A casa em bege claro, luz âmbar, tomada azul, interruptor verde e eletroduto laranja. Cada coisa se acha pela cor.",
      papel: "#ffffff", tinta: "#33302b", meio: "#c9c0b2",
      inst: { disc: "eletrica", pena: 3, penaSimbolo: 2, mmEletroduto: 0.35, sis: {}, esconde: { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1, pluvial: 1, gas: 1, reuso: 1, dreno: 1, frigorigeno: 1, incendio: 1 }, arq: { parede: "#ece5d8", contorno: "#b9ab94", linha: "#d5cbba" }, moldura: "#a63c06",
        ele: { luz: "#c77700", tom: "#1259b5", int: "#1c7c34", qd: "#b3261e", eletroduto: "#d9541e", fase: "#c62828", neutro: "#1e63c4", terra: "#1f8a3b", retorno: "#1f2328" } },
      corte: { alv: "#ded3c0", risco: null, conc: "#cbbda5", outros: "#f0eadf", contorno: "#a99a82", pena: 2, penaFina: 1, cats: {} },
      linhas: { cor: "#bfb3a0", pena: 1, cats: { OST_Walls: "#ab9d86", OST_Furniture: "#d6ccbc", OST_GenericModel: "#d6ccbc" } },
      cota: { cor: "#6d6252", marca: "obliquo", texto: 2.2, pena: 0.1 }, nivel: { simbolo: "alvo", cor: "#a63c06", corLinha: "#cfc5b4", texto: 2.2, traco: [4, 1.5] },
      secao: { simbolo: "disco", cor: "#a63c06" }, eixo: { cor: "#9c8f7a", r: 3.8 }, ambiente: { cor: "#6d6252" },
      chao: { modelo: "cheio", prof: 7, cor: "#a99a82", fundo: "#f6f1e8", pena: 0.4, onda: true }, titulo: { modelo: "linha", cor: "#a63c06" },
      tres: { estilo: "linha", fundo: "#ffffff", arestas: true, facesClaras: true, linha: "#7d705c", cores: { face: "#f6f1e8", vidro: "#f0e9db", louca: "#ffffff", metal: "#c77700" }, foco: { op: 0.035, cor: "#e9dcc0", linha: "#8a744e", opLinha: 0.17, cores: { eletroduto: "#e2571f", quadro: "#b3261e" } } }
    },
    /* o papel se lê pelo símbolo, que já é um para cada peça: tudo em preto sobre a casa em cinza fino */
    "eletrica-tecnica": {
      de: "eletrica-colorida", nome: "Elétrica Técnica", para: "Obra, concessionária e cópia em preto", resumo: "Sem cor: símbolos, eletrodutos e fiação em preto forte sobre a casa em cinza fino. Lê bem em qualquer impressora.",
      tinta: "#111111", meio: "#bdbdbd", letra: { maiuscula: true },
      inst: { mmEletroduto: 0.4, moldura: "#111111", arq: { parede: "#dedede", contorno: "#a6a6a6", linha: "#cdcdcd" }, ele: { luz: "#111111", tom: "#111111", int: "#111111", qd: "#111111", eletroduto: "#2b2b2b", fase: "#111111", neutro: "#808080", terra: "#4d4d4d", retorno: "#111111" } },
      corte: { alv: "#cfcfcf", conc: "#b5b5b5", outros: "#e6e6e6", contorno: "#8f8f8f" }, linhas: { cor: "#b0b0b0", cats: { OST_Walls: "#9a9a9a", OST_Furniture: "#cfcfcf", OST_GenericModel: "#cfcfcf" } },
      cota: { cor: "#333333" }, nivel: { simbolo: "triangulo", cor: "#111111", corLinha: "#b5b5b5" }, secao: { simbolo: "quadrante", cor: "#111111" }, eixo: { cor: "#777777" }, ambiente: { cor: "#444444" },
      chao: { modelo: "tracinhos", cor: "#777777", fundo: null }, titulo: { modelo: "linha", cor: "#111111" },
      tres: { linha: "#5a5a5a", cores: { face: "#f2f2f2", vidro: "#e4e4e4", louca: "#ffffff", metal: "#3a3a3a" }, foco: { op: 0.035, cor: "#d6d6d6", linha: "#6a6a6a", opLinha: 0.16, cores: { eletroduto: "#1f1f1f", quadro: "#000000" } } }
    }
  };

  /* ------------------------------------------------------------ LEITURA */
  var pronto = {};
  function existe(id) { return !!(id && Object.prototype.hasOwnProperty.call(MODELOS, id)); }
  function resolver(id, prof) {
    var m = MODELOS[id]; if (!m) return null;
    return juntar(m.de && prof < 6 ? resolver(m.de, prof + 1) : BASE, m);
  }
  /* a ficha pronta de um modelo para um tipo de desenho ("planta" | "corte" | "elevacao" | "3d"); null = sem modelo (desenho de sempre) */
  /* `tudo`: a caixa "Destacar" da Coordenação está em uso naquela vista (js/bimmodelovista.js realceNaTela). ⚠ Lá ninguém some: o Hidro Colorido escondia o eletroduto, e destacar a Elétrica
     por cima dele mostrava uma planta vazia. Só na tela: a folha nunca pede */
  function ler(id, tipo, tudo) {
    if (!existe(id)) return null;
    var ch = id + "|" + (tipo || "") + (tudo === true ? "|tudo" : ""), f = pronto[ch]; if (f) return f;
    f = resolver(id, 0); if (tipo && f.porTipo && f.porTipo[tipo]) f = juntar(f, f.porTipo[tipo]);
    f.id = id; f.tipo = tipo || "";
    function tinta(o) { Object.keys(o).forEach(function (k) { if (o[k] === "T") o[k] = f.tinta; else if (o[k] === "P") o[k] = f.papel; else if (k !== "porTipo" && o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) tinta(o[k]); }); }
    tinta(f); if (f.fundo && !Object.keys(f.fundo).length) f.fundo = null;
    if (f.inst && f.tres.foco) f.tres.foco.disc = f.inst.disc === "hidraulica" ? "hidrossanitario" : f.inst.disc;   /* o nome da disciplina no foco do 3D (js/bimfoco.js) */
    if (tudo === true) { f.tudo = true; if (f.inst) delete f.inst.esconde; }
    return (pronto[ch] = f);
  }
  /* as fichas na ordem em que aparecem para a pessoa: [{ id, nome, para, resumo }]; a primeira é "sem modelo" */
  function lista() {
    return [{ id: "", nome: "Padrão", para: "O desenho de sempre", resumo: "Sem modelo de vista pronto: cada vista com a escolha dela.", disc: "" }].concat(Object.keys(MODELOS).map(function (id) { var m = ler(id); return { id: id, nome: m.nome, para: m.para, resumo: m.resumo, disc: m.inst ? m.inst.disc : "" }; }));
  }
  function nome(id) { return existe(id) ? MODELOS[id].nome : "Padrão"; }
  /* a disciplina do modelo de instalações: "hidraulica" | "eletrica"; "" = modelo geral (arquitetura e apresentação) */
  function disciplina(id) { var V = existe(id) ? ler(id) : null; return V && V.inst ? V.inst.disc : ""; }
  var SECOES = [{ disc: "", rotulo: "Arquitetura e apresentação" }, { disc: "hidraulica", rotulo: "Hidrossanitário" }, { disc: "eletrica", rotulo: "Elétrica" }];

  /* o que está errado numa ficha (o teste passa todas por aqui): campo que não existe, cor torta, símbolo desconhecido */
  var OPCOES = { "cota.marca": ["obliquo", "ponto", "seta"], "cota.unidade": ["m", "cm", "mm"], "nivel.simbolo": ["triangulo", "alvo", "bola"], "secao.simbolo": ["seta", "triangulo", "quadrante", "disco"],
    "eixo.forma": ["circulo", "hexagono", "duplo"], "eixo.onde": ["alto", "baixo", "dois"], "ambiente.modelo": ["simples", "caixa"], "chao.modelo": ["tracinhos", "pontos", "linha", "cheio"],
    "titulo.modelo": ["linha", "barra", "bolha", "simples"], "tres.estilo": ["linha", "sombreado", "textura"] };
  var FUNDO = { cor: 1, textura: 1, paleta: 1, manter: 1, satura: 1, clareia: 1, tom: 1, sombra: 1, vidro: 1, agua: 1, luz: 1, neblina: 1, esconde: 1 };
  function conferir(m) {
    var er = [], livres = { de: 1, nome: 1, para: 1, resumo: 1, inverte: 1, fundo: 1, porTipo: 1, inst: 1 };
    if (!m.nome) er.push("sem nome"); if (!m.resumo) er.push("sem resumo"); if (m.de && !MODELOS[m.de]) er.push("de: " + m.de + " não existe");
    function cor(c, onde) { if (c != null && c !== "T" && c !== "P" && !hex(c)) er.push(onde + ": cor " + c); }
    Object.keys(m).forEach(function (k) {
      if (livres[k]) return; if (!(k in BASE)) { er.push("campo desconhecido: " + k); return; }
      if (typeof BASE[k] === "string") { cor(m[k], k); return; }
      Object.keys(m[k]).forEach(function (q) {
        var ch = k + "." + q, v = m[k][q]; if (!(q in BASE[k]) && !OPCOES[ch] && ch !== "cota.casas") { er.push("campo desconhecido: " + ch); return; }
        if (OPCOES[ch] && v != null && OPCOES[ch].indexOf(v) < 0) er.push(ch + ": " + v);
        if (/^(cor|corLinha|alv|conc|risco|contorno|outros|linha)$/.test(q) || q === "fundo") cor(v, ch);
        if (ch === "tres.cores") Object.keys(obj(v)).forEach(function (g) { if (v[g] !== "material") cor(v[g], ch + "." + g); });
        if (q === "cats") Object.keys(v).forEach(function (c) { cor(v[c], ch + "." + c); });
      });
    });
    if (m.inst && INST()) er = er.concat(INST().conferir(m.de && existe(m.de) ? juntar(resolver(m.de, 0).inst, m.inst) : m.inst));   /* a ficha que parte de outra só traz o que muda */
    var fo = obj(m.tres).foco; if (fo) { cor(fo.cor, "tres.foco.cor"); cor(fo.linha, "tres.foco.linha"); Object.keys(obj(fo.cores)).forEach(function (g) { cor(fo.cores[g], "tres.foco.cores." + g); }); }
    var f = m.fundo; if (f) { Object.keys(f).forEach(function (q) { if (!FUNDO[q]) er.push("campo desconhecido: fundo." + q); }); if (f.cor && f.cor !== "material") cor(f.cor, "fundo.cor"); Object.keys(obj(f.paleta)).forEach(function (g) { cor(f.paleta[g], "fundo.paleta." + g); }); }
    return er;
  }

  /* ------------------------------------------------------------ PARA O DESENHO (js/desenho2d.js) */
  /* a parede cortada do modelo, no formato de Desenho2D.PAREDES_FOLHA (a mesma conta serve a tela, a folha e o DXF) */
  function parede(V) { var c = V.corte; return { rotulo: V.nome, alv: c.alv, risco: c.risco || null, conc: c.conc, alvMt: V.inverte ? V.papel : clarear(c.alv, 0.55), concMt: V.inverte ? V.papel : clarear(c.conc, 0.55) }; }
  function canais(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function clarear(c, q) { return "#" + canais(c).map(function (v) { return ("0" + Math.round(v + (255 - v) * q).toString(16)).slice(-2); }).join(""); }
  function claridade(c) { if (!hex(c)) return 0; var v = canais(c); return (v[0] * 299 + v[1] * 587 + v[2] * 114) / 1000; }
  /* a cor que não é do modelo (sistema de tubo, planta do CAD): no papel escuro, a tinta escura vira clara para não sumir */
  function noPapel(V, c) { return V.inverte && hex(c) && claridade(c) < 110 ? V.tinta : c; }

  /* os estilos por categoria com a cara do modelo; devolve CÓPIA. ⚠ Tubo, eletroduto e revelação ("|inst:", "|rev") mantêm a cor do sistema: ela é informação, não enfeite.
     ⚠ A cor que a pessoa pôs à mão naquela categoria (Visibilidade/Gráficos, `corMao`) ganha do modelo */
  var PESADAS = /^OST_(Walls|Columns|StructuralColumns|StructuralFraming|Floors|Roofs|StructuralFoundation|Stairs|Ramps)/;
  function vestirP6(p6, V) {
    if (!p6 || !V) return p6;
    var o = {}, k, pre; for (k in p6) if (Object.prototype.hasOwnProperty.call(p6, k)) o[k] = p6[k];
    pre = {}; for (k in obj(p6.preenchimentos)) pre[k] = p6.preenchimentos[k]; pre.visualCheio = { nome: "Cor do modelo de vista", tipo: "solido", cor: "#ffffff" }; o.preenchimentos = pre;
    o.estilos = {};
    Object.keys(obj(p6.estilos)).forEach(function (ch) {
      var s = p6.estilos[ch], n = {}, cat = ch.split("|")[0], L = V.linhas, C = V.corte, q; for (q in s) n[q] = s[q];
      o.estilos[ch] = n;
      if (/\|(inst:|rev)/.test(ch)) { n.cor = noPapel(V, n.cor); if (V.inst && INST() && ch.indexOf("|rev") < 0) INST().vestirChave(ch, s, n, V); return; }
      if (s.meioTom) { n.corMeio = V.meio; return; }
      if (!s.corMao) {
        n.cor = L.cats[cat] || L.cor || noPapel(V, s.cor);
        n.corCorte = C.contorno; n.corBase = n.cor;
      }
      if (L.pena) n.proj = L.pena;
      if (PESADAS.test(cat)) n.corte = C.pena; else if (C.penaFina) n.corte = Math.min(s.corte || 2, C.penaFina);
      if (!s.corPreench && !s.corCat) {
        var f = C.cats[cat] || (/^(alvenaria|bloco|celular|concreto)$/.test(String(s.preench)) ? null : C.outros);
        if (f) { n.preench = "visualCheio"; n.corPreench = f; }
      }
    });
    return o;
  }
  /* classe do SVG → estilo na própria peça: vale na tela clara, na escura, na folha e no PDF, que não têm o mesmo CSS */
  function classes(V) {
    var T = V.tinta, P = V.papel, m = {};
    function p(ns, st) { ns.split(" ").forEach(function (n) { m[n] = st; }); }
    p("d2-papel", "fill:" + P); p("d2-vista d2-p6-l", "stroke:" + (V.linhas.cor || T)); p("d2-corte d2-p6-c", "stroke:" + V.corte.contorno);
    p("d2-eixo", "stroke:" + V.eixo.cor); p("d2-tit-l", "stroke:" + V.titulo.cor); p("d2-tit-tx d2-tit-esc", "fill:" + V.titulo.cor);
    p("d2-nivel-l", "stroke:" + (V.nivel.corLinha || V.nivel.cor)); p("d2-nivel-tx", "fill:" + V.nivel.cor + ";stroke:" + P); p("d2-nivel-tri", "fill:" + V.nivel.cor);
    p("d2-marca-circ d2-norte-c", "fill:" + P + ";stroke:" + V.secao.cor); p("d2-marca-seta", "fill:" + V.secao.cor); p("d2-marca-tx d2-norte-tx", "fill:" + V.secao.cor); p("d2-norte-p", "fill:" + V.secao.cor + ";stroke:" + V.secao.cor);
    p("d2-chao-l d2-chao-t", "stroke:" + V.chao.cor); p("d2-cota-pt", "fill:" + V.cota.cor); p("d2-cota-tx", "fill:" + V.cota.cor);
    p("d2-amb-tx", "fill:" + V.ambiente.cor + ";stroke:" + P); p("d2-amb-leg-tit d2-amb-leg-tx", "fill:" + T); p("d2-amb-sep d2-amb-leg-cor", "stroke:" + V.meio);
    p("d2-acima-l", "stroke:" + V.meio); p("d2-acima-tx", "fill:" + V.meio); p("d2-p6-chamada-l d2-p6-recorte", "stroke:" + V.secao.cor);
    p("d2-esq-c", "fill:" + P + ";stroke:" + T); p("d2-esq-tx", "fill:" + T + ";stroke:" + P); p("d2-ident-tx d2-ident-pt", "fill:" + T); p("d2-ident-moldura", "fill:" + P + ";stroke:" + T); p("d2-ident-ch", "stroke:" + T);
    p("a7-l a7-marca a7-hach a7-nuvem-l a7-trava a7-borda", "stroke:" + T); p("a7-tx", "fill:" + T + ";stroke:" + P); p("a7-cheio a7-hach-p a7-solido", "fill:" + T); p("a7-fundo a7-mascara", "fill:" + P);
    return m;
  }
  /* põe o estilo nas peças de um SVG já pronto. O que a peça já diz no `style` dela (a cor da cota, do sistema) fica */
  function vestirSvg(svg, V) {
    var M = classes(V);
    return String(svg).replace(/<(path|line|circle|rect|text|polygon|polyline|ellipse)\b([^>]*?)(\/?)>/g, function (tudo, tag, at, fim) {
      var c = /\sclass="([^"]*)"/.exec(at); if (!c) return tudo;
      var st = "", ja = /\sstyle="([^"]*)"/.exec(at), tem = ja ? ja[1] : "";
      c[1].split(/\s+/).forEach(function (n) {
        if (!Object.prototype.hasOwnProperty.call(M, n)) return;
        M[n].split(";").forEach(function (d) { var p = d.split(":")[0]; if (new RegExp("(^|;)\\s*" + p + "\\s*:").test(tem + ";" + st)) return; st += (st ? ";" : "") + d; });
      });
      if (!st) return tudo;
      return ja ? "<" + tag + at.replace(ja[0], ' style="' + tem + (/;\s*$/.test(tem) || !tem ? "" : ";") + st + '"') + fim + ">" : "<" + tag + at + ' style="' + st + '"' + fim + ">";
    });
  }

  /* ------------------------------------------------------------ SÍMBOLOS (mm de papel, y para baixo, a origem no ponto de inserção)
     peças: { l:[x0,y0,x1,y1], w, c, tr:[mm] } · { p:[[x,y]…], f, c, w } · { o:[x,y,r], f, c, w } · { t:"texto", x, y, h, an:"start|middle|end", c, b } */
  function setor(x, y, r, a0, a1) { var L = [[x, y]], n = 10, i, a; for (i = 0; i <= n; i++) { a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; L.push([x + r * Math.cos(a), y + r * Math.sin(a)]); } return L; }
  function caixaAlta(V, s) { s = String(s == null ? "" : s); return V.letra.maiuscula ? s.toUpperCase() : s; }
  function larg(V, s, h) { return String(s).length * h * 0.56 * (V.letra.estreita || 1); }
  /* o alvo do nível: círculo com dois quadrantes cheios */
  function alvo(V, x, y, r, w, cor) { return [{ o: [x, y, r], f: V.papel, c: cor, w: w }, { p: setor(x, y, r, 0, -90), f: cor }, { p: setor(x, y, r, 180, 90), f: cor }, { l: [x - r * 1.5, y, x + r * 1.5, y], w: w, c: cor }, { l: [x, y - r * 1.5, x, y + r * 1.5], w: w, c: cor }]; }
  /* NÍVEL no corte e na fachada. n = { nome, cota: "+3,40" }, lado "dir" | "esq"; a origem é a ponta da linha do nível, do lado do rótulo.
     → { pecas, alto: mm que o rótulo ocupa para cima, baixo: idem para baixo, larg } */
  function nivel(V, n, lado) {
    var N = V.nivel, h = N.texto, s = lado === "esq" ? -1 : 1, an = s > 0 ? "start" : "end", cor = N.cor, w = N.pena, L = [], r = h * 0.42, nm = caixaAlta(V, n.nome), ct = (N.sigla ? N.sigla + " " : "") + n.cota, duas = N.linhas === 2;
    var lt = duas ? Math.max(larg(V, nm, h), larg(V, ct, h)) : larg(V, nm + " " + ct, h), x0 = 2.4;
    if (N.simbolo === "alvo") { L = L.concat(alvo(V, s * r * 1.5, 0, r, w, cor)); x0 = r * 3 + 1.4; }
    else if (N.simbolo === "bola") { L.push({ o: [s * r, 0, r], f: cor, c: cor, w: w }); x0 = r * 2 + 1.4; }
    else { L.push({ p: [[s * h * 0.6, 0], [s * h * 0.6 - h * 0.62, -h * 0.9], [s * h * 0.6 + h * 0.62, -h * 0.9]], f: cor }); x0 = h * 0.6 + h * 0.62 + 1; }
    if (duas) {
      L.push({ l: [s * x0 * 0.4, 0, s * (x0 + lt), 0], w: w, c: cor });
      L.push({ t: nm, x: s * x0, y: -0.7, h: h, an: an, c: cor }); L.push({ t: ct, x: s * x0, y: h * 0.716 + 0.8, h: h, an: an, c: cor });
    } else L.push({ t: nm + " " + ct, x: s * x0, y: -0.8, h: h, an: an, c: cor });
    return { pecas: L, alto: h * 0.75 + 0.9, baixo: duas ? h * 0.75 + 1 : 0.4, larg: x0 + lt };
  }
  /* MARCA DE CORTE. Base local: x = ao longo da linha, para FORA; y = para onde se olha. A origem é a ponta da linha.
     m = { letra, folha }, ponta "ini" | "fim" (o modelo com `pe` só põe a cabeça na primeira e um pé na outra) */
  function secao(V, m, ponta) {
    /* na folha com letra mínima a bolha com o número da folha guarda DUAS letras de 2,5 mm: com o raio do modelo uma caía em cima da outra */
    var S = V.secao, lm = m.folha && V.letraMin ? V.letraMin : 0, R = Math.max(S.r, lm * 1.35), cor = S.cor, w = Math.min(0.25, S.pena), L = [], x = R, hT = R * 0.86, t = String(m.letra || ""), txt = { t: t, x: x, y: 0, meio: true, h: hT, an: "middle", c: cor, b: true };
    if (S.pe && ponta === "fim") return [{ l: [0, 0, 0, S.pe], w: S.pena * 2, c: cor }];
    if (S.simbolo === "triangulo") {
      /* o círculo encaixado num triângulo preto que aponta para onde se olha */
      L.push({ p: [[x - R * 1.42, 0.12 * R], [x + R * 1.42, 0.12 * R], [x, R * 1.62]], f: cor }); L.push({ o: [x, 0, R], f: V.papel, c: cor, w: w });
      if (m.folha) { L.push({ l: [x - R, 0, x + R, 0], w: w, c: cor, reto: true }); txt.meio = false; txt.acima = true; txt.h = Math.max(R * 0.62, lm); L.push(txt); L.push({ t: String(m.folha), x: x, y: 0, abaixo: true, h: Math.max(R * 0.46, lm), an: "middle", c: cor }); } else L.push(txt);
    } else if (S.simbolo === "quadrante") {
      /* círculo com a metade do lado que se olha cheia e a letra ao lado */
      L.push({ o: [x, 0, R], f: V.papel, c: cor, w: w }); L.push({ p: setor(x, 0, R, 0, 180), f: cor }); L.push({ t: t, x: x, y: -R * 0.5, meio: true, h: hT * 0.8, an: "middle", c: cor, b: true });
      L.push({ p: [[x - R * 0.55, R * 0.98], [x + R * 0.55, R * 0.98], [x, R * 1.7]], f: cor });
    } else if (S.simbolo === "disco") {
      /* disco cheio, letra na cor do papel, e a ponta do olhar */
      L.push({ p: [[x - R * 0.8, R * 0.6], [x + R * 0.8, R * 0.6], [x, R * 1.7]], f: cor }); L.push({ o: [x, 0, R], f: cor, c: cor, w: w }); txt.c = V.papel; L.push(txt);
    } else {
      L.push({ p: [[x - R * 0.9, 0], [x + R * 0.9, 0], [x, R * 1.9]], f: cor }); L.push({ o: [x, 0, R], f: V.papel, c: cor, w: w }); L.push(txt);
    }
    return L;
  }
  /* BOLHA DE EIXO, com o centro em (x, y) */
  function eixo(V, nomeE, x, y) {
    var E = V.eixo, R = E.r, L = [], i, P = [];
    if (E.forma === "hexagono") { for (i = 0; i < 6; i++) P.push([x + R * 1.12 * Math.cos(Math.PI / 3 * i), y + R * 1.12 * Math.sin(Math.PI / 3 * i)]); L.push({ p: P, f: V.papel, c: E.cor, w: E.pena }); L.push({ o: [x, y, R * 0.8], f: null, c: E.cor, w: E.pena }); }
    else { L.push({ o: [x, y, R], f: V.papel, c: E.cor, w: Math.max(0.18, E.pena) }); if (E.forma === "duplo") L.push({ o: [x, y, R * 0.8], f: null, c: E.cor, w: E.pena }); }
    L.push({ t: String(nomeE), x: x, y: y, meio: true, h: R * 0.82, an: "middle", c: E.cor, b: true }); return L;
  }
  /* NOME DO CÔMODO na planta (origem no meio): modelo "caixa" = nome e, embaixo, a área numa caixinha; tarja = papel atrás do nome (o piso com textura engole a letra) */
  function ambiente(V, l1, l2, h1, h2) {
    var c = V.ambiente.cor, n = caixaAlta(V, l1), w = larg(V, l2, h2) / 2 + 0.9, L = [{ t: n, x: 0, y: -0.7, h: h1, an: "middle", c: c, b: true, halo: true }];
    if (V.ambiente.tarja) { var wt = Math.max(larg(V, n, h1) * 1.06, larg(V, l2 || "", h2)) / 2 + 1; L.unshift({ p: [[-wt, -h1 * 0.72 - 1.5], [wt, -h1 * 0.72 - 1.5], [wt, l2 ? h2 * 0.72 + 1.9 : 0.6], [-wt, l2 ? h2 * 0.72 + 1.9 : 0.6]], f: V.papel }); }
    if (!l2) return L;
    if (V.ambiente.modelo === "caixa") L.push({ p: [[-w, 0.3], [w, 0.3], [w, 0.3 + h2 * 0.716 + 1.4], [-w, 0.3 + h2 * 0.716 + 1.4]], f: V.papel, c: c, w: 0.13 });
    L.push({ t: String(l2), x: 0, y: 0.3 + 0.7 + h2 * 0.716, h: h2, an: "middle", c: c, halo: V.ambiente.modelo !== "caixa" }); return L;
  }
  /* NOME E NÍVEL DO PISO DENTRO DO CORTE (origem no piso acabado, no meio do cômodo) */
  /* A LETRA MÍNIMA DO PAPEL: a folha na norma sobe toda letra para 2,5 mm DEPOIS de desenhar (js/folhaletra.js piso). ⚠ O símbolo precisa já nascer com ela: subindo só a letra, o nome do
     cômodo caía em cima do nível do piso e "1º PAVIMENTO" saía cortado na borda da vista */
  function comLetra(V, min) { var o = comCotas(V, null, min); o.letraMin = min; if (min > o.cota.texto) o.cota.texto = min; return o; }
  function maior(L, f, h) {
    return L.map(function (q) {
      var o = {}, k; for (k in q) o[k] = q[k];
      if (q.p) o.p = q.p.map(function (p) { return [p[0] * f, p[1] * f]; }); if (q.l) o.l = q.l.map(function (v) { return v * f; }); if (q.o) o.o = q.o.map(function (v) { return v * f; });
      if (q.t != null) { o.x = q.x * f; o.y = q.y * f; o.h = h; } return o;
    });
  }
  function pisoNoCorte(V, nm, cota) {
    if (V.letraMin > 1.8) return maior(pisoNoCorte(comLetra(V, 0), nm, cota), V.letraMin / 1.8, V.letraMin);
    /* ⚠ com a tarja do papel atrás: o nome cai em cima do móvel e da esquadria do fundo, e só o halo não bastava para ler */
    var c = V.ambiente.cor, h = 2, n = caixaAlta(V, nm), ct = "PISO " + cota, w = larg(V, ct, h * 0.9) / 2 + 0.8, L = [], atras = V.fundo && hex(V.fundo.cor) ? V.fundo.cor : V.papel;
    if (V.ambiente.modelo === "caixa") {
      L.push({ p: [[0, 0], [-1, -1.5], [1, -1.5]], f: c }); L.push({ p: [[-w, -1.5], [w, -1.5], [w, -4.2], [-w, -4.2]], f: V.papel, c: c, w: 0.13 }); L.push({ t: ct, x: 0, y: -2.15, h: h * 0.9, an: "middle", c: c });
      var wn = Math.max(w, larg(V, n, h * 1.1) / 2 + 0.7); L.unshift({ p: [[-wn, -4.2], [wn, -4.2], [wn, -7.1], [-wn, -7.1]], f: atras });
      L.push({ t: n, x: 0, y: -4.95, h: h * 1.05, an: "middle", c: c, b: true });
    } else { var wt = larg(V, n, h) / 2 + 0.7; L.push({ p: [[-wt, -0.9], [wt, -0.9], [wt, -6.6], [-wt, -6.6]], f: atras }); L.push({ t: n, x: 0, y: -4.4, h: h * 0.95, an: "middle", c: c, halo: true }); L.push({ t: cota, x: 0, y: -1.6, h: h * 0.85, an: "middle", c: c, halo: true }); }
    return L;
  }
  /* TÍTULO da vista (origem no canto de baixo à esquerda do desenho). wV = largura do desenho em mm */
  function titulo(V, nm, esc, wV) {
    var c = V.titulo.cor, h = 3.4, n = String(nm).toUpperCase(), lt = larg(V, n, h) * 1.12, L = [], W = Math.max(40, Math.min(wV * 0.4, 120), lt + 4);
    if (V.titulo.modelo === "bolha") { L.push({ o: [3.6, -0.6, 3.6], f: V.papel, c: c, w: 0.25 }); L.push({ l: [0, -0.6, 7.2, -0.6], w: 0.18, c: c }); L.push({ l: [7.2, -0.6, 7.2 + W, -0.6], w: 0.5, c: c }); L.push({ t: n, x: 9.2, y: -1.8, h: h, an: "start", c: c, b: true }); L.push({ t: esc, x: 9.2, y: 2.6, h: 2.2, an: "start", c: c }); return { pecas: L, numero: { x: 3.6, y: -1.4 } }; }
    if (V.titulo.modelo === "barra") { L.push({ p: [[0, -h * 1.15], [W, -h * 1.15], [W, h * 0.55], [0, h * 0.55]], f: c }); L.push({ t: n, x: 2, y: 0, h: h, an: "start", c: V.papel, b: true }); L.push({ t: esc, x: 0, y: h * 0.55 + 3.2, h: 2.2, an: "start", c: c }); return { pecas: L }; }
    L.push({ t: n, x: 0, y: 0, h: h, an: "start", c: c, b: true });
    if (V.titulo.modelo === "linha") L.push({ l: [0, 1.2, W, 1.2], w: 0.5, c: c });
    L.push({ t: esc, x: 0, y: V.titulo.modelo === "linha" ? 4.6 : 3.4, h: 2.2, an: "start", c: c }); return { pecas: L };
  }
  /* o CHÃO do corte: segs = [[x0,y0,x1,y1]] em mm (linha de terra) → { corpo: [polígono em mm], linha } ou só a linha. `onda` = a borda de baixo ondulada, como solo que continua */
  function chao(V, segs) {
    var C = V.chao, G = [], L; if (C.modelo !== "pontos" && C.modelo !== "cheio") return { corpos: [] };
    L = segs.slice().sort(function (a, b) { return a[0] - b[0]; });
    L.forEach(function (s) { var g = G[G.length - 1], u = g && g[g.length - 1]; if (u && Math.abs(u[2] - s[0]) < 0.8) g.push(s); else G.push([s]); });
    return { corpos: G.map(function (g) {
      var P = [], x0 = g[0][0], x1 = g[g.length - 1][2], base = -Infinity, x, n = Math.max(2, Math.ceil((x1 - x0) / 2)), i;
      g.forEach(function (s) { P.push([s[0], s[1]], [s[2], s[3]]); base = Math.max(base, s[1], s[3]); });
      for (i = n; i >= 0; i--) { x = x0 + (x1 - x0) * i / n; P.push([x, base + C.prof + (C.onda ? 1.9 * Math.sin(x / 11) + 1.1 * Math.sin(x / 4.7 + 1.3) : 0)]); }
      return P;
    }) };
  }

  /* ------------------------------------------------------------ A MINIATURA (um cortezinho desenhado com a própria ficha: modelo novo já nasce com a dele) */
  /* a instalação no cortezinho: a caixa d'água, a fria, a quente e o esgoto; ou a luz, o comando, a tomada e o quadro */
  function miniInst(V, disc) {
    var I = V ? V.inst : null, S = obj(I && I.sis), E = obj(I && I.ele), T = obj((global.HidCores || {}).TABELA), w = I ? 1.9 : 1.2;
    function c(k, d) { return obj(S[k]).cor || T[k] || d; }
    function l(d, cor, g, tr) { return '<path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="' + g + '" stroke-linejoin="round"' + (tr ? ' stroke-dasharray="' + tr + '"' : "") + "/>"; }
    if (disc === "hidraulica") return '<rect x="66" y="9" width="18" height="11" fill="none" stroke="' + c("af", "#0080FF") + '" stroke-width="1.2"/>' + l("M75 20V31H34V50M75 31H86V46", c("af", "#0080FF"), w) + l("M71 20V35H38V50", c("aq", "#FF0000"), w * 0.9, obj(S.aq).traco ? "3 1.4" : "") + l("M44 55V67H116", c("es", "#008000"), w * 1.7) + l("M52 67V8", c("ve", "#808080"), w * 0.7, obj(S.ve).traco ? "2 1.3" : "");
    var ed = E.eletroduto || "#1f2328", lz = E.luz || "#1d9db3", tm = E.tom || "#1479b8";
    return l("M43 32Q60 24 78 32M78 32Q92 36 91 46M43 32Q32 38 31 46", ed, w) + [43, 78].map(function (x) { return '<circle cx="' + x + '" cy="32" r="4" fill="' + (V ? V.papel : "#ffffff") + '" stroke="' + lz + '" stroke-width="1.4"/>' + l("M" + (x - 4) + " 32H" + (x + 4), lz, 0.9); }).join("") +
      '<path d="M88 52V46H94V52Z" fill="' + (E.qd || "#222222") + '"/><circle cx="31" cy="49" r="2.6" fill="' + (E.int || "#14903e") + '"/><path d="M66 60L70 53L74 60Z" fill="' + tm + '"/><path d="M80 60L84 53L88 60Z" fill="none" stroke="' + tm + '" stroke-width="1.2"/>';
  }
  function miniatura(id, disc) {
    var V = ler(id, "corte"), W = 132, H = 84; if (V && V.inst) disc = V.inst.disc;
    if (disc) return miniBase(V, W, H).replace("</svg>", miniInst(V, disc) + "</svg>");
    return miniBase(V, W, H);
  }
  function miniBase(V, W, H) {
    if (!V) return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true"><rect width="132" height="84" fill="#ffffff"/><path d="M22 60V26H98V60M60 26V60M12 60H120" fill="none" stroke="#111" stroke-width="2.4"/><path d="M34 60V42H46V60M72 38H88V50H72Z" fill="none" stroke="#2f3338" stroke-width=".8"/></svg>';
    var F = V.fundo || {}, C = V.corte, P = obj(F.paleta), mt = F.cor === "material", s = "", som = num(F.sombra, 0), par = mt ? P.parede || "#e9e2d6" : hex(F.cor) ? F.cor : "none", co = V.cota.cor, mad = mt || obj(F.manter).madeira ? "#b5835a" : P.madeira || par;
    function r(x, y, w, h, f, st, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (f || "none") + '"' + (st ? ' stroke="' + st + '" stroke-width="' + sw + '"' : "") + "/>"; }
    s += r(0, 0, W, H, V.papel);
    if (V.chao.modelo === "pontos" || V.chao.modelo === "cheio") s += '<path d="M10 62H122V72Q108 76 94 72T66 72T38 72T10 72Z" fill="' + (V.chao.fundo || "none") + '"/>';
    if (V.chao.modelo === "pontos") { var x, y; for (y = 64; y < 71; y += 2.4) for (x = 12; x < 121; x += 2.6) s += '<circle cx="' + x + '" cy="' + y + '" r=".45" fill="' + V.chao.cor + '"/>'; }
    if (V.fundo) { s += r(24, 26, 74, 36, par); s += r(36, 42, 11, 20, mad); if (som) s += '<path d="M24 26H98V34H36L24 46ZM60 34H72L60 46Z" fill="#000" fill-opacity="' + som + '"/>'; s += r(74, 38, 16, 13, (V.fundo.vidro || {}).cor || "#dfe9ea"); s += r(66, 55, 24, 7, mt ? "#7d95b5" : par); }
    if (mt || obj(F.manter).planta) s += '<path d="M112 62V44" stroke="#7a5b3c" stroke-width="2"/><circle cx="112" cy="38" r="9" fill="' + (P.planta || "#7f9d5a") + '"/>';
    s += '<path d="M36 62V42H47V62M74 38H90V51H74ZM82 38V51M66 62V55H90V62" fill="none" stroke="' + (V.linhas.cor || "#555") + '" stroke-width=".7"/>';
    s += '<path d="M20 22H102V27H98V62H94V27H62V62H58V27H28V62H24V27H20Z" fill="' + C.alv + '" stroke="' + C.contorno + '" stroke-width="' + (0.4 + C.pena * 0.18) + '"/>';
    s += r(16, 62, 90, 3, C.conc, C.contorno, 0.4 + C.pena * 0.18);
    s += '<path d="M6 62H126" stroke="' + V.chao.cor + '" stroke-width="' + Math.max(0.8, V.chao.pena * 1.8) + '"/>';
    if (V.cota.ver && !V.inst) s += '<path d="M24 13H98M24 10V16M60 10V16M98 10V16" stroke="' + co + '" stroke-width=".7"/>' + [24, 60, 98].map(function (q) { return V.cota.marca === "ponto" ? '<circle cx="' + q + '" cy="13" r="1.4" fill="' + co + '"/>' : '<path d="M' + (q - 2) + " 15L" + (q + 2) + ' 11" stroke="' + co + '" stroke-width="1"/>'; }).join("");
    if (V.nivel.ver) s += '<path d="M104 26H124" stroke="' + (V.nivel.corLinha || V.nivel.cor) + '" stroke-width=".7" stroke-dasharray="3 1.5"/>' + (V.nivel.simbolo === "triangulo" ? '<path d="M118 26L115 21.5H121Z" fill="' + V.nivel.cor + '"/>' : '<circle cx="118" cy="26" r="2.4" fill="' + (V.nivel.simbolo === "bola" ? V.nivel.cor : V.papel) + '" stroke="' + V.nivel.cor + '" stroke-width=".7"/>');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true">' + s + "</svg>";
  }

  /* ============================================================ A FOLHA (mm de papel)
     As peças dos símbolos em SVG de coordenada absoluta: `em(x, y)` leva a peça ao papel. `o` = { cam: camada do CAD, texto(x, y, s, h, op): quem escreve o texto (a folha de arquitetura registra o lugar dele) } */
  function n3(v) { return Math.round(v * 1000) / 1000; }
  function escT(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function svgMm(L, em, o) {
    o = o || {}; var s = "", cam = o.cam ? ' data-cam="' + o.cam + '"' : "", VS = ' data-vs="1"';
    L.forEach(function (q) {
      var a, b;
      if (q.l) {
        a = em(q.l[0], q.l[1]); b = em(q.l[2], q.l[3]);
        if (q.reto) { var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, mr = Math.abs(q.l[2] - q.l[0]) / 2; a = [mx - mr, my]; b = [mx + mr, my]; }
        s += '<line x1="' + n3(a[0]) + '" y1="' + n3(a[1]) + '" x2="' + n3(b[0]) + '" y2="' + n3(b[1]) + '" fill="none" stroke="' + q.c + '" stroke-width="' + (q.w || 0.13) + '"' + (q.tr ? ' stroke-dasharray="' + q.tr.join(" ") + '"' : "") + cam + VS + "/>";
      } else if (q.p) s += '<polygon points="' + q.p.map(function (p) { a = em(p[0], p[1]); return n3(a[0]) + "," + n3(a[1]); }).join(" ") + '" fill="' + (q.f || "none") + '" stroke="' + (q.c && q.w ? q.c + '" stroke-width="' + q.w : "none") + '"' + cam + VS + "/>";
      else if (q.o) { a = em(q.o[0], q.o[1]); s += '<circle cx="' + n3(a[0]) + '" cy="' + n3(a[1]) + '" r="' + n3(q.o[2]) + '" fill="' + (q.f || "none") + '" stroke="' + (q.c && q.w ? q.c + '" stroke-width="' + q.w : "none") + '"' + cam + VS + "/>"; }
      else if (q.t != null && q.t !== "") {
        a = em(q.x, q.y); var y = a[1] + (q.meio ? q.h * 0.358 : q.acima ? -q.h * 0.22 : q.abaixo ? q.h * 0.93 : 0), an = q.an || "start";
        if (o.texto) o.texto(a[0], y, String(q.t), q.h, { an: an, cor: q.c, negrito: !!q.b, papel: q.papel });
        else s += '<text x="' + n3(a[0]) + '" y="' + n3(y) + '" font-size="' + n3(q.h) + '"' + (an !== "start" ? ' text-anchor="' + an + '"' : "") + (q.b ? ' font-weight="bold"' : "") + ' fill="' + q.c + '"' + (q.papel || "") + cam + VS + ">" + escT(q.t) + "</text>";
      }
    });
    return s;
  }
  /* a tinta do modelo na folha: preto vira a tinta, branco vira o papel e o cinza fica no meio dos dois, na mesma força. Cor de verdade (vermelho da demolição, azul da água) é informação e fica;
     no papel escuro a cor escura clareia para não sumir */
  function tintaFolha(V, c) {
    if (/^#[0-9a-f]{3}$/i.test(c)) c = "#" + c.substr(1).replace(/./g, "$&$&"); if (!hex(c)) return c;
    var v = canais(c), mx = Math.max(v[0], v[1], v[2]), mn = Math.min(v[0], v[1], v[2]), a, b, t;
    if (mx - mn > 26) return V.inverte && claridade(c) < 130 ? "#" + v.map(function (q) { return ("0" + Math.round(q + (255 - q) * 0.6).toString(16)).slice(-2); }).join("") : c;
    a = canais(V.tinta); b = canais(V.papel); t = claridade(c) / 255;
    return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(a[i] + (b[i] - a[i]) * t).toString(16)).slice(-2); }).join("");
  }
  /* o que é da cota, do nível, da marca de corte… sai na cor que o modelo dá a cada um */
  function corDaCamada(V, cam) {
    if (/^(MET-COTA|ARQ-COTA-MARCA)$/.test(cam)) return V.cota.cor;
    if (cam === "ARQ-CORTE") return V.secao.cor; if (cam === "ARQ-NIVEL") return V.nivel.corLinha || V.nivel.cor;
    if (cam === "ARQ-EIXO") return V.eixo.cor; if (cam === "ARQ-TITULO" || cam === "MET-TITULO") return V.titulo.cor;
    if (cam === "ARQ-TERRENO") return V.chao.cor; return null;
  }
  /* veste um pedaço de folha já desenhado. ⚠ O que tem data-vs já saiu na cor do modelo (a vista do modelo, os símbolos): passar de novo mudaria a cor duas vezes */
  function vestirFolha(svg, V) {
    var memo = {};
    function t(c) { return memo[c] || (memo[c] = tintaFolha(V, c)); }
    return String(svg).replace(/<(line|polyline|polygon|path|rect|circle|ellipse|text|g|tspan)\b([^>]*)>/g, function (tudo, tag, at) {
      if (at.indexOf('data-vs="1"') >= 0) return tudo;
      var m = /data-cam="([^"]*)"/.exec(at), cc = m ? corDaCamada(V, m[1]) : null;
      at = at.replace(/\b(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, function (_, k, c) { return k + '="' + (cc && k === "stroke" ? cc : t(c)) + '"'; });
      if (!/\bfill="/.test(at) && (tag === "text" || ((tag === "polygon" || tag === "path" || tag === "circle" || tag === "rect") && !/\bstyle="/.test(at)))) at = ' fill="' + V.tinta + '"' + at;
      return "<" + tag + at + ">";
    });
  }
  /* o mesmo, para a folha montada à mão na TELA, que é HTML: a cor mora no style="…". A cor do texto que ninguém escreveu também muda (senão ficava o preto da página). O que está em
     <image>/<img> não tem cor para trocar */
  function vestirHtml(html, V) {
    var h = vestirFolha(html, V).replace(/\bstyle="([^"]*)"/g, function (_, s) { return 'style="' + s.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g, function (c) { return tintaFolha(V, c); }) + '"'; });
    return h.replace(/^(<div\b[^>]*?\bstyle=")/, "$1color:" + V.tinta + ";");
  }
  /* O TÍTULO DA VISTA na folha: o mesmo jeito do modelo, com o número do desenho. Origem no canto de cima à esquerda; ocupa até 10 mm de altura. t = { num, nome, esc, hNome, hEsc, papelBranco, larg(texto, corpo) = quem mede a letra } */
  function tituloFolha(V, t) {
    var P = V.papel, c = V.titulo.cor, h = t.hNome || 3.53, hE = t.hEsc || 2.47, nm = String(t.nome || "").toUpperCase(), L = [], w, x = 10, lt, m = V.titulo.modelo;
    if (t.papelBranco) { c = claridade(P) < 128 ? P : c; P = "#ffffff"; }   /* folha branca com a vista em papel escuro: o título é escrito na folha, na cor do papel da vista */
    var xs = (t.larg ? t.larg(String(t.num == null ? "" : t.num), h) : larg(V, t.num, h) * 1.2) + 2.6;
    lt = t.larg ? t.larg(nm, h) : larg(V, nm, h) * 1.12; w = Math.max(34, lt + 6);
    function num(o) { return { t: String(t.num == null ? "" : t.num), x: o.x, y: o.y, h: o.h || h, an: o.an || "middle", c: o.c || c, b: true, meio: o.meio, papel: ' data-pv-num="1"' }; }
    function nome(o) { return { t: nm, x: o.x, y: o.y, h: h, an: "start", c: o.c || c, b: true, papel: ' data-pv-nome="1"' }; }
    function esc(o) { return { t: String(t.esc || ""), x: o.x, y: o.y, h: hE, an: "start", c: c, papel: ' data-pv-escala="1"' }; }
    if (m === "bolha") {
      L.push({ o: [4, 4, 3.8], f: P, c: c, w: 0.25 }, { l: [0.2, 4, 7.8, 4], w: 0.18, c: c }, { l: [7.8, 4, x + w, 4], w: 0.5, c: c }, num({ x: 4, y: 3.1, h: 2.6 }), nome({ x: x, y: 2.9 }), esc({ x: x, y: 4 + hE * 0.72 + 1.2 }));
    } else if (m === "barra") {
      L.push({ p: [[0, 0], [x + w, 0], [x + w, h * 0.72 + 2.2], [0, h * 0.72 + 2.2]], f: c }, num({ x: 4, y: h * 0.72 + 1.1, c: P }), nome({ x: x, y: h * 0.72 + 1.1, c: P }), esc({ x: 0, y: h * 0.72 + 2.2 + hE * 0.72 + 1.3 }));
    } else if (m === "simples") {
      L.push(num({ x: 0, y: h * 0.72 + 1.2, an: "start" }), nome({ x: xs, y: h * 0.72 + 1.2 }), esc({ x: xs, y: h * 0.72 + 1.2 + hE * 0.72 + 1.5 })); w -= 6;
    } else L.push({ o: [4, 4, 3.8], f: null, c: c, w: 0.25 }, num({ x: 4, y: 4, meio: true, h: 3.4 }), nome({ x: x, y: 3.4 }), { l: [x, 4.5, x + w, 4.5], w: 0.5, c: c }, esc({ x: x, y: 4.5 + hE * 0.72 + 1.2 }));
    return { pecas: L, w: x + w, h: 10 };
  }
  /* a ficha como a folha usa: cotas e níveis ligados ou desligados pela pessoa ("Mostrar cotas e níveis") e a letra do nível com o mínimo do papel */
  function comCotas(V, ver, letraMin) {
    if (!V) return V; var o = {}, k, q = ver === true || ver === false ? { ver: ver } : {}; for (k in V) o[k] = V[k];
    o.cota = juntar(V.cota, q); o.nivel = juntar(V.nivel, q); if (letraMin > o.nivel.texto) o.nivel.texto = letraMin; return o;
  }

  var BimVisual = {
    svgMm: svgMm, tintaFolha: tintaFolha, vestirFolha: vestirFolha, vestirHtml: vestirHtml, tituloFolha: tituloFolha, comCotas: comCotas, comLetra: comLetra,
    MODELOS: MODELOS, BASE: BASE, OPCOES: OPCOES, existe: existe, ler: ler, lista: lista, nome: nome, disciplina: disciplina, SECOES: SECOES, conferir: conferir, parede: parede, vestirP6: vestirP6, classes: classes, vestirSvg: vestirSvg, noPapel: noPapel,
    nivel: nivel, secao: secao, eixo: eixo, ambiente: ambiente, pisoNoCorte: pisoNoCorte, titulo: titulo, chao: chao, caixaAlta: caixaAlta, largura: larg, miniatura: miniatura, claridade: claridade,
    _esquecer: function () { pronto = {}; }
  };
  global.BimVisual = BimVisual;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVisual;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
