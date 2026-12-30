/* =====================================================================
 * desenho2d.js — PLANTA E CORTE COMO DESENHO TÉCNICO (07/10/2026)
 *
 * Pedido do Rogério: a planta baixa como desenho técnico — corte em linha,
 * alta qualidade, opção de linha mais fina ou mais grossa, cortes A,
 * B, C, D na lateral, cota com estilo de cota, opção de tirar a cota.
 *
 * Este arquivo é o MOTOR PURO (Node-testável, sem DOM e sem three.js):
 *   entra  → os DADOS do desenho, já em coordenadas de TELA em metros
 *            (X para a direita, Y para BAIXO), vindos de BIM.vista2d:
 *            { tipo:'planta'|'corte', cortes:[{pts:[[x,y]..], fechado}],
 *              linhas:[[x1,y1,x2,y2]..], niveis:[{nome, y, cota}],
 *              marcas:[{id, letra, a:[x,y], b:[x,y], olhar:[dx,dy]}] }
 *   sai    → as COTAS (lista de objetos) e o SVG pronto.
 *
 * PENAS: espessura de tela em pixels (vector-effect: non-scaling-stroke) —
 * a linha fica nítida e com a mesma espessura em qualquer zoom.
 * Três jogos: fina / média / grossa. O que é CORTADO sai na pena
 * grossa do jogo; o que é VISTO além do corte, na fina.
 * ANOTAÇÃO (cota, marca de corte, nível, título) tem tamanho de PAPEL: mm na
 * escala da vista (1:50 → 1 mm de papel = 0,05 m) — trocar a
 * escala da vista aumenta ou diminui a anotação, não o desenho.
 * Teste: node tools/test-desenho2d.js
 * ===================================================================== */
(function (global) {
  "use strict";

  /* em px a 100% (1 mm = 3,78 px): corte 0,5 mm e o resto 0,18 mm, as penas 4 e 1 de data/penas-ra.json a 1:50 */
  var PENAS = {
    fina:   { rotulo: "Fina",   corte: 1.32, vista: 0.5, cota: 0.5, marca: 0.5 },
    media:  { rotulo: "Média",  corte: 1.89, vista: 0.68, cota: 0.68, marca: 0.68 },
    grossa: { rotulo: "Grossa", corte: 2.65, vista: 0.95, cota: 0.95, marca: 0.95 }
  };
  /* "Espessura das linhas" com os ESTILOS DE OBJETO (P6) ativos: um FATOR sobre a
     pena em mm de cada categoria — Média = o estilo exato. É a proporção do jogo
     de papel (js/prancha.js PENAS_PAPEL, corte 0,35 / 0,50 / 0,70 mm — a mesma do
     DXF e da folha; o teste confere), quase igual à de tela acima (1,6 / 2,4 / 3,4).
     Só muda a SAÍDA (px na tela e data-mm para a folha/PDF/DXF): o estilo de objeto
     gravado não muda. Antes, com P6 ativo, o controle só mexia em cota, marca e título. */
  var FATOR_PENA = { fina: 0.7, media: 1, grossa: 1.4 };
  function fatorPena(p) { return FATOR_PENA[p] || 1; }
  /* PREENCHIMENTO DO CORTE (16/11/2026): por vista (estilo.preenchimento), vale na tela, na folha/PDF e no DXF. O padrão continua "hachura" (o de sempre); as chaves antigas
     (solido, cinza, vazio) seguem valendo — só o rótulo ficou mais claro. */
  var PREENCHIMENTOS = {
    hachura: "Hachura diagonal 45°", cruzada: "Hachura cruzada", concreto: "Concreto (pontos e triângulos)", tijolo: "Tijolo",
    cinza: "Cinza sólido", preto: "Preto sólido", vazio: "Branco (vazio, só contorno)", solido: "Sólido escuro"
  };
  var PREENCH_SOLIDOS = { solido: "#3a3a3a", preto: "#111111", cinza: "#cfd3d8" };
  var PREENCH_PADROES = { hachura: "d2-hach", cruzada: "d2-hach-x", concreto: "d2-hach-c", tijolo: "d2-hach-t" };
  /* o <pattern> de cada padrão (k = metros por mm de papel). Tudo em formas simples (line, circle, polygon): a folha em PDF repete o padrão como vetor. */
  function defPreenchimento(chave, k) {
    var t = "#000000", q = function (v) { return n4(v * k); };
    if (chave === "cruzada") return '<pattern id="d2-hach-x" patternUnits="userSpaceOnUse" width="' + q(2.4) + '" height="' + q(2.4) + '" patternTransform="rotate(45)">' +
      '<line x1="0" y1="0" x2="0" y2="' + q(2.4) + '" stroke="' + t + '" stroke-width="' + q(0.16) + '"/><line x1="0" y1="0" x2="' + q(2.4) + '" y2="0" stroke="' + t + '" stroke-width="' + q(0.16) + '"/></pattern>';
    if (chave === "concreto") return '<pattern id="d2-hach-c" patternUnits="userSpaceOnUse" width="' + q(4) + '" height="' + q(4) + '">' +
      '<circle cx="' + q(0.9) + '" cy="' + q(1.1) + '" r="' + q(0.22) + '" fill="' + t + '"/><circle cx="' + q(3.1) + '" cy="' + q(3) + '" r="' + q(0.18) + '" fill="' + t + '"/>' +
      '<polygon points="' + q(2.5) + "," + q(0.5) + " " + q(3.4) + "," + q(1.5) + " " + q(1.9) + "," + q(1.6) + '" fill="none" stroke="' + t + '" stroke-width="' + q(0.14) + '"/>' +
      '<polygon points="' + q(0.6) + "," + q(2.6) + " " + q(1.5) + "," + q(2.4) + " " + q(1.1) + "," + q(3.5) + '" fill="none" stroke="' + t + '" stroke-width="' + q(0.14) + '"/></pattern>';
    if (chave === "tijolo") return '<pattern id="d2-hach-t" patternUnits="userSpaceOnUse" width="' + q(4) + '" height="' + q(2.4) + '">' +
      '<line x1="0" y1="0" x2="' + q(4) + '" y2="0" stroke="' + t + '" stroke-width="' + q(0.14) + '"/><line x1="0" y1="' + q(1.2) + '" x2="' + q(4) + '" y2="' + q(1.2) + '" stroke="' + t + '" stroke-width="' + q(0.14) + '"/>' +
      '<line x1="0" y1="0" x2="0" y2="' + q(1.2) + '" stroke="' + t + '" stroke-width="' + q(0.14) + '"/><line x1="' + q(2) + '" y1="' + q(1.2) + '" x2="' + q(2) + '" y2="' + q(2.4) + '" stroke="' + t + '" stroke-width="' + q(0.14) + '"/></pattern>';
    return "";
  }
  /* A PAREDE CORTADA NA FOLHA DA NORMA NOVA (29/12/2026, Rogério sobre as pranchas: a hachura da parede está feia, "precisa acertar a cor dessa parede, certinho").
     O que deixava feio: na parede de 15 cm a 1:50 cabem 3 mm de papel, e ali iam contorno, risco do reboco, risco do núcleo, diagonal e ponto. O reboco de 2 cm
     (0,4 mm) ficava preso entre dois riscos e virava uma tarja preta. Agora: UM contorno por fora, cinza por dentro, estrutura de concreto mais escura, e a
     diagonal fina só onde a parede tem largura no papel (1:50 ou maior). Só a folha põe `e.parede`, e só com a norma ligada: sem ele, tudo como sempre. */
  var PAREDES_FOLHA = {
    cinza:  { rotulo: "Cinza com hachura fina", alv: "#dcdcdc", risco: "#a6a6a6", conc: "#9a9a9a", alvMt: "#efefef", concMt: "#d9d9d9" },
    lisa:   { rotulo: "Cinza liso", alv: "#c9c9c9", risco: null, conc: "#858585", alvMt: "#ebebeb", concMt: "#d9d9d9" },
    preta:  { rotulo: "Preto cheio", alv: "#1c1c1c", risco: null, conc: "#1c1c1c", alvMt: "#c4c4c4", concMt: "#c4c4c4" },
    branca: { rotulo: "Branca com hachura fina", alv: "#ffffff", risco: "#5a5a5a", conc: "#a6a6a6", alvMt: "#ffffff", concMt: "#e2e2e2" }
  };
  var PF_ALV = { alvenaria: 1, bloco: 1, celular: 1 }, PF_CONC = { concreto: 1 }, PF_CAPA = { argamassa: 1, ceramica: 1 }, PF_PASSO = 1.6 /* a diagonal é textura, não desenho: com 1,1 mm e cinza escuro ela pesava tanto quanto o contorno (tools/e2e-paridade-p6.js) */, PF_RISCO = 0.13, PF_ESC_RISCO = 50, PF_ESC_CAMADA = 25;
  /* → { cor, risco } do material cortado, ou null quando a folha não pinta este (madeira, vidro, aço: seguem o estilo de objeto) */
  function paredeFolha(e, mat, meioTom) {
    var q = e && PAREDES_FOLHA[e.parede]; if (!q) return null;
    if (PF_CONC[mat]) return { cor: meioTom ? q.concMt : q.conc, risco: null };
    if (!PF_ALV[mat]) return null;
    return { cor: meioTom ? q.alvMt : q.alv, risco: !meioTom && q.risco && e.escala <= PF_ESC_RISCO ? q.risco : null };
  }
  /* a mesma conta para a CHAVE do estilo por categoria: a cor pedida para a categoria ou para a fase ganha. Na planta, a escada e a laje cortadas levam o cinza
     claro (tem nome de ambiente escrito em cima). Fonte única da folha e do DXF (js/bimdxf.js) */
  function paredeDaChave(d, e, s, ch) {
    if (!s || s.corCat || s.corPreench || evDe(e).cam) return null; if (e.corteForcado && /wall|parede/i.test(ch)) return null;
    return paredeFolha(e, s.preench, s.meioTom || (d.tipo === "planta" && !/column|pilar|wall/i.test(ch)));
  }
  function fillPF(pf) { return pf.risco ? "url(#d2-nm-alv)" : pf.cor; }
  function defsPF(e, k) {
    var pf = paredeFolha(e, "alvenaria"); if (!pf || !pf.risco) return "";
    var w = n4(PF_PASSO * k);
    return '<pattern id="d2-nm-alv" patternUnits="userSpaceOnUse" width="' + w + '" height="' + w + '" patternTransform="rotate(45)"><rect width="' + w + '" height="' + w + '" fill="' + pf.cor + '"/>' +
      '<line x1="0" y1="0" x2="0" y2="' + w + '" stroke="' + pf.risco + '" stroke-width="' + n4(PF_RISCO * k) + '" style="stroke:' + pf.risco + '"/></pattern>' +
      /* só o risco, sem fundo: a parede que passa por cima do tubo */
      '<pattern id="d2-nm-alv-s" patternUnits="userSpaceOnUse" width="' + w + '" height="' + w + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + w + '" stroke="' + pf.risco + '" stroke-width="' + n4(PF_RISCO * k) + '" style="stroke:' + pf.risco + '"/></pattern>';
  }
  /* AS PAREDES EM CAMADAS na folha: reboco, chapisco e núcleo viram um corpo só (a camada volta a aparecer no detalhe, de 1:25 para cima). A parede que não é de
     alvenaria nem de concreto (drywall, madeira) segue como sempre → { resto: [paredes de sempre], corpos: [{ id, mat, pts }], uniao: a lista para as bordas } */
  function camadasFolha(lista, e) {
    if (!e || !PAREDES_FOLHA[e.parede] || evDe(e).cam) return null;
    var o = { resto: [], corpos: [], uniao: [] };
    lista.forEach(function (w) {
      var cs = (w.itens || []).filter(function (i) { return i.k === "camada" && i.hach !== "fino"; }), mat = null;
      cs.forEach(function (i) { if (!mat && (PF_ALV[i.hach] || PF_CONC[i.hach])) mat = PF_CONC[i.hach] ? "concreto" : "alvenaria"; });
      if (!mat || !cs.every(function (i) { return PF_ALV[i.hach] || PF_CONC[i.hach] || PF_CAPA[i.hach]; })) { o.resto.push(w); o.uniao.push(w); return; }
      var junta = e.escala > PF_ESC_CAMADA;
      cs.forEach(function (i) { if (junta || !PF_CAPA[i.hach]) o.corpos.push({ id: w.id, mat: PF_CAPA[i.hach] || PF_ALV[i.hach] ? (PF_CAPA[i.hach] ? mat : "alvenaria") : "concreto", pts: i.pts }); });
      if (!junta) o.resto.push({ id: w.id, camadas: w.camadas, itens: (w.itens || []).filter(function (i) { return !(PF_ALV[i.hach] || PF_CONC[i.hach]); }) });
      o.uniao.push({ itens: cs.map(function (i) { var c = {}; Object.keys(i).forEach(function (q) { c[q] = i[q]; }); if (junta) { c.camada = "corpo"; c.hach = mat; } return c; }) });
    });
    if (e.escala > PF_ESC_CAMADA) vaosDeCanto(o);
    return o;
  }
  /* o fill do corte de UMA vista: "url(#padrão)", cor sólida ou "none" */
  function fillCorte(chave) { return PREENCH_SOLIDOS[chave] || (PREENCH_PADROES[chave] ? "url(#" + PREENCH_PADROES[chave] + ")" : "none"); }
  /* COR DAS COTAS (16/11/2026): paleta rápida; qualquer outra cor entra por "Escolher outra cor…" (escolherCor) */
  var PALETA_COTA = [["", "Padrão (preto)"], ["#111111", "Preto"], ["#d00000", "Vermelho"], ["#0b5fff", "Azul"], ["#1f8a3b", "Verde"]];
  function opcoesCor(atual) {
    var o = PALETA_COTA.map(function (q) { return { id: q[0], rotulo: q[1] }; }), a = String(atual || "").toLowerCase();
    if (a && !o.some(function (q) { return q.id === a; })) o.push({ id: a, rotulo: "Personalizada (" + a + ")" });
    return o;
  }
  function escolherCor(inicial, fn) {   /* seletor livre do navegador: <input type=color> sem tela própria */
    if (typeof document === "undefined") return false;
    var i = document.createElement("input"); i.type = "color"; i.value = /^#[0-9a-fA-F]{6}$/.test(String(inicial || "")) ? inicial : "#d00000";
    i.style.cssText = "position:fixed;left:-100px;top:-100px;opacity:0";
    i.addEventListener("change", function () { try { fn(String(i.value).toLowerCase()); } finally { if (i.parentNode) i.parentNode.removeChild(i); } });
    i.addEventListener("blur", function () { setTimeout(function () { if (i.parentNode) i.parentNode.removeChild(i); }, 400); });
    document.body.appendChild(i); i.click(); return true;
  }
  var MARCAS_COTA = { obliquo: "Traço oblíquo", seta: "Seta", ponto: "Ponto" };
  var UNIDADES = { m: "metros (3,45)", cm: "centímetros (345)", mm: "milímetros (3450)" };
  var ESCALAS = [20, 25, 50, 75, 100, 125, 200];
  /* P2-D (js/bimambienteui.js): "Esquema de cores" da vista */
  var ESQUEMAS = { nenhum: "Nenhum", nome: "Por nome", departamento: "Por departamento" };
  /* CONVENÇÃO DE REFORMA (19/10/2026): opção de ESTILO da vista; o padrão das outras plantas não muda.
     Cores e traços são os da convenção brasileira de projeto de reforma/ampliação (prefeitura):
       A CONSTRUIR  — vermelho, com hachura (e preenchimento claro);
       A DEMOLIR    — amarelo, tracejado;
       EXISTENTE A MANTER — preto / cinza.
     As pranchas de arquitetura (js/arqpranchas.js) usam esta MESMA tabela; o teste confere. */
  var CONVENCOES = { padrao: "Padrão (sem convenção de reforma)", reforma: "Reforma: construir, demolir, existente", construirDemolir: "Construir e demolir (prancha de reforma)" };
  var CONV_REFORMA = {
    novo:      { rotulo: "A CONSTRUIR", cor: "#d00000", fill: "#f6c9c9", hachura: "#d00000", tracejado: null },
    demolido:  { rotulo: "A DEMOLIR", cor: "#f0a800", fill: "#fff2b8", hachura: null, tracejado: [1.5, 1] },
    existente: { rotulo: "EXISTENTE A MANTER", cor: "#1a1a1a", fill: "#bdbdbd", hachura: null, tracejado: null }
  };

  /* PRANCHA CONSTRUIR E DEMOLIR (19/11/2026, js/bimconstruirdemolir.js — as cores e o tracejado vêm de lá, o teste confere): demolir = tracejado VERDE sem preenchimento; alvenaria nova = preenchimento
     VERMELHO; existente = cinza; piso a remover = hachura diagonal (ambiente com `hachura:"piso"`). A legenda NÃO vai embutida: é o bloco da folha (à direita, só com o que existe no modelo). */
  var CONV_CD = {
    novo:      { rotulo: "ALVENARIA NOVA", cor: "#d00000", fill: "#d00000", hachura: null, tracejado: null },
    demolido:  { rotulo: "PAREDE A DEMOLIR", cor: "#1f8a3b", fill: "none", hachura: null, tracejado: [1.5, 1] },
    existente: { rotulo: "EXISTENTE A MANTER", cor: "#6b6b6b", fill: "#bdbdbd", hachura: null, tracejado: null },
    legenda: false, pisoHachura: "#333333"
  };

  /* ESTILO DA VISTA (20/12/2026, js/bimestilovista.js) — o que cada estilo muda no DESENHO (padrão "caderno executivo", medido de um e-book de referência):
       cam  = parede só com o contorno do núcleo (0,50 mm) e as linhas das camadas (0,13 mm), preenchimento branco, hachura cinza-clara só na existente;
       etq  = etiqueta do ambiente (NOME, caixa piso|teto, H, A, nível) e triângulo do revestimento em cada face de parede;
       cota = cota vermelha #C50606, linha fina, tique inclinado, texto em cm acima da linha;
       piso = paginação de piso: peças inteiras em cinza, rodapé laranja grosso, setas de início. */
  var ESTILOS_VISTA = { arq: { cam: 1, etq: 1 }, caderno: { cam: 1, etq: 1, cota: 1 }, exec: { cam: 1, etq: 1, cota: 1 }, piso: { piso: 1 }, "corte-exec": { cota: 1 } };
  var COR_COTA_CAD = "#c50606", CINZAS_PISO = ["#d7d7d7", "#9a9a9a", "#555555"], COR_RODAPE = "#ff8000", COR_HACH_EX = "#e9e9e9";
  var PX_MM = 3.7795, PX_FINA = 0.13 * PX_MM, PX_NUCLEO = 0.5 * PX_MM;   /* 0,13 mm e 0,50 mm de papel em px de tela */
  /* MODELO DE VISTA PRONTO (js/bimvisual.js): a parede, a cota e o nome do cômodo são os DELE; do estilo da vista sobra só o que não é aparência (a paginação do piso) */
  function evDe(e) { var E = (e && ESTILOS_VISTA[e.estiloVista]) || {}; return e && e.visual ? (E.piso ? { piso: 1 } : {}) : E; }

  /* MODELOS DE VISTA PRONTOS (29/12/2026, js/bimvisual.js): `VIS` é a ficha do modelo enquanto o svg() desta vista roda; null = o desenho de sempre, byte a byte.
     ⚠ É variável do arquivo, e não campo do estilo, porque o estilo é gravado e comparado por aí; o svg() põe na entrada e tira no `finally` */
  var VIS = null, ESTREITA = 1;
  function motorVisual() {
    if (global.BimVisual) return global.BimVisual;
    if (typeof window === "undefined" && typeof require === "function") { try { return require("./bimvisual.js"); } catch (eV) { return null; } }
    return null;
  }
  function fichaVisual(e) { var B = e && e.visual ? motorVisual() : null; var V = B && B.ler ? B.ler(e.visual, e.visualTipo, e.visualTudo) : null; return V && +e.letraMin > 0 ? B.comLetra(V, +e.letraMin) : V; }   /* folha na norma: a letra do modelo já nasce com 2,5 mm */

  var RE_CONSTROI = /^(IFC(WALL|COLUMN|BEAM|SLAB|ROOF|STAIR|RAMP|RAILING|FOOTING|PILE|MEMBER|PLATE|CURTAINWALL|DOOR|WINDOW|COVERING|BUILDINGELEMENTPART)|PAREDE|PILAR|VIGA|LAJE)/i;
  function estiloPadrao() {
    return { escala: 50, pena: "media", preenchimento: "hachura", cotas: true, marcaCota: "obliquo",
             textoCota: 3, unidade: "m", casas: 2, cotaParcial: true, niveis: true, marcasCorte: true, titulo: true,
             /* P2-D: ambientes na planta — identificador (nome; número · área) e esquema de cores */
             identAmbiente: true, esquemaCores: "nenhum",
             /* CONVENÇÃO DE REFORMA (19/10/2026): "reforma" = a construir em vermelho com hachura, a demolir em amarelo tracejado, existente em preto/cinza + legenda */
             convencao: "padrao",
             /* PREENCHIMENTO DO CORTE (16/11/2026): corteForcado = a pessoa escolheu o preenchimento NESTA vista; nas vistas com estilos de objeto (P6) ele vale para a parede cortada */
             corteForcado: false,
             /* COR DAS COTAS (16/11/2026): "" = a tinta da vista; "#rrggbb" = todas as cotas da vista (tela, folha/PDF e DXF) */
             corCotas: "",
             /* NÍVEIS (16/11/2026): ids/nomes dos níveis ocultos nesta vista de corte/elevação (lista de chaves "nome|cota") */
             niveisOcultos: [] };
  }
  function normEstilo(e) {
    var p = estiloPadrao(), o = {};
    Object.keys(p).forEach(function (k) { o[k] = (e && e[k] != null) ? e[k] : p[k]; });
    if (!PENAS[o.pena]) o.pena = "media";
    if (!PREENCHIMENTOS[o.preenchimento]) o.preenchimento = "hachura";
    if (!MARCAS_COTA[o.marcaCota]) o.marcaCota = "obliquo";
    if (!UNIDADES[o.unidade]) o.unidade = "m";
    o.escala = Math.max(1, +o.escala || 50);
    o.textoCota = Math.max(1, Math.min(6, +o.textoCota || 3));
    o.casas = Math.max(0, Math.min(3, Math.round(+o.casas)));
    if (isNaN(o.casas)) o.casas = 2;
    o.cotas = !!o.cotas; o.cotaParcial = !!o.cotaParcial; o.niveis = !!o.niveis; o.marcasCorte = !!o.marcasCorte; o.titulo = !!o.titulo;
    o.identAmbiente = o.identAmbiente !== false && o.identAmbiente !== "false";
    if (!ESQUEMAS[o.esquemaCores]) o.esquemaCores = "nenhum";
    if (!CONVENCOES[o.convencao]) o.convencao = "padrao";
    /* ⚠ o padrão NÃO é gravado: estilo salvo antes da convenção (templates .optpl, vistas por obra) tem de
       normalizar igual a antes — com o campo sempre presente, os templates RA deixaram de bater consigo mesmos
       (test-bim-b6 [8], 20/10/2026). Quem lê usa `e.convencao === "reforma"` / `e.convencao || "padrao"`. */
    if (o.convencao === "padrao") delete o.convencao;
    /* LETRA MÍNIMA IMPRESSA (28/12/2026, folhas na norma nova): só a folha (js/bimfolhaui.js) põe este campo, e só com a norma ligada. Em mm de CORPO da letra.
       ⚠ Sem ele, nada muda: todo tamanho daqui para baixo passa por mmL/meiaL, que devolvem o valor de sempre. */
    if (e && +e.letraMin > 0) { o.letraMin = Math.min(6, +e.letraMin); o.textoCota = Math.max(o.textoCota, o.letraMin); }
    if (e && PAREDES_FOLHA[e.parede]) o.parede = e.parede;   /* a folha na norma nova (js/bimfolhaui.js) ou o padrão gráfico (js/bimgrafico.js) */
    if (e && e.grafico) o.grafico = 1;   /* PADRÃO GRÁFICO (js/bimgrafico.js): projeção acima do corte em cinza */
    /* mesma regra (16/11/2026): preenchimento forçado, cor das cotas e níveis ocultos só ficam gravados quando saem do padrão */
    o.corteForcado = o.corteForcado === true || o.corteForcado === "true"; if (!o.corteForcado) delete o.corteForcado;
    o.corCotas = /^#[0-9a-fA-F]{6}$/.test(String(o.corCotas || "")) ? String(o.corCotas).toLowerCase() : ""; if (!o.corCotas) delete o.corCotas;
    o.niveisOcultos = Array.isArray(o.niveisOcultos) ? o.niveisOcultos.filter(function (q) { return typeof q === "string" && q; }).slice(0, 400) : []; if (!o.niveisOcultos.length) delete o.niveisOcultos;
    /* CAIMENTO E TELHA (19/11/2026): só fica gravado quando a pessoa escolheu (true/false); sem escolha vale o automático das vistas de cobertura (js/bim2dui.js) */
    if (e && ESTILOS_VISTA[e.estiloVista]) o.estiloVista = e.estiloVista;   /* ESTILO DA VISTA: só fica gravado quando a vista tem um estilo de desenho */
    /* ⚠ estiloEscolhido (revisão Codex 21/12/2026): a vista TEM estilo gravado, mesmo que ele não mude o desenho (hidro, forro, estrutural…). Sem a marca, "sem estilo" (vista legada) e "estilo que não pinta nada" eram a mesma coisa e o aviso REPAGINAR voltava nas plantas de estilo escolhido. */
    if (e && e.estiloEscolhido === true) o.estiloEscolhido = true;
    if (e && (e.caimentoTelha === true || e.caimentoTelha === false)) o.caimentoTelha = e.caimentoTelha;
    /* BLOCOS NA PLANTA: "1" | "2" | "12"; desligado não grava nada (o estilo de quem não usa fica igual) */
    if (e && (e.blocosPlanta === "1" || e.blocosPlanta === "2" || e.blocosPlanta === "12")) o.blocosPlanta = e.blocosPlanta;
    if (e && (e.blocosCotas === true || e.blocosCotas === "sim")) o.blocosCotas = true;   /* medidas 34/39/54 nas amarrações */
    if (e && (e.blocosGraute === true || e.blocosGraute === "sim")) o.blocosGraute = true;   /* graute e ferragem sobre a fiada */
    if (e && (e.telaAmarracao === false || e.telaAmarracao === "nao")) o.telaAmarracao = false;   /* a tela de amarração nasce ligada: só o "não" fica gravado */
    if (e && (e.alvMontagem === true || e.alvMontagem === "true" || e.alvMontagem === "sim")) o.alvMontagem = true;   /* corte e elevação: a alvenaria estrutural como no caderno de montagem */
    /* MARCA DE ESQUADRIAS (19/11/2026): mesma regra — só grava quando a pessoa escolheu; sem escolha: ligada nas plantas baixas, desligada nas de cobertura e de forro (js/bim2dui.js) */
    if (e && (e.marcaEsquadrias === true || e.marcaEsquadrias === false)) o.marcaEsquadrias = e.marcaEsquadrias;
    /* HIDRO (F4): seta de escoamento (padrão ligada) e cota de fundo (padrão desligada) da planta de instalações — só ficam gravadas quando a pessoa escolheu */
    if (e && (e.setaEscoamento === true || e.setaEscoamento === false)) o.setaEscoamento = e.setaEscoamento;
    if (e && (e.cotaFundo === true || e.cotaFundo === false)) o.cotaFundo = e.cotaFundo;
    /* PLANTA ELÉTRICA "como no projeto" (18/12/2026) e as suas camadas: mesma regra — só gravadas quando a pessoa escolheu (sem escolha: tudo ligado na vista elétrica) */
    /* MODELO DE VISTA PRONTO (js/bimvisual.js): só existe quando a vista tem um. A parede do modelo entra na mesma tabela da folha: a tela, o PDF e o DXF leem de lá */
    if (e && e.visual) {
      var Bv = motorVisual();
      if (Bv && Bv.existe(e.visual)) {
        o.visual = e.visual; o.visualTipo = { planta: 1, corte: 1, elevacao: 1 }[e.visualTipo] ? e.visualTipo : "planta"; if (e.visualTudo === true) o.visualTudo = true; if (e.visualCotas === true || e.visualCotas === false) o.visualCotas = e.visualCotas;
        var Vn = Bv.ler(o.visual, o.visualTipo), chP = "visual:" + o.visual; PAREDES_FOLHA[chP] = Bv.parede(Vn); o.parede = chP; o.grafico = 1; delete o.corteForcado;
        o.corCotas = Vn.cota.cor; o.marcaCota = Vn.cota.marca; o.textoCota = Math.max(Vn.cota.texto, o.letraMin || 0); if (Vn.cota.unidade) { o.unidade = Vn.cota.unidade; o.casas = Vn.cota.casas != null ? Vn.cota.casas : o.casas; }
        /* o modelo sem cota (o humanizado) mostra as cotas e os níveis quando a pessoa pede; o modelo com cota as esconde do mesmo jeito */
        if (!(o.visualCotas != null ? o.visualCotas : Vn.cota.ver)) o.cotas = false; if (!(o.visualCotas != null ? o.visualCotas : Vn.nivel.ver)) o.niveis = false;
      }
    }
    ["eleComoProjeto", "eleEletrodutos", "eleFiacao", "eleTextos"].forEach(function (c) { if (e && (e[c] === true || e[c] === false)) o[c] = e[c]; });
    return o;
  }

  /* o corpo da letra (mm de papel) com o mínimo da folha; e o quanto a linha de base desce para a letra ficar no meio do símbolo (0,716 = altura da maiúscula) */
  function mmL(e, mm) { return e && e.letraMin > mm ? e.letraMin : mm; }
  function meiaL(e, desce, mm) { return e && e.letraMin > mm ? e.letraMin * 0.358 : desce; }

  /* ----------------------------------------------------------- números */
  function fmtNum(v, casas) {
    var s = (Math.round(v * Math.pow(10, casas)) / Math.pow(10, casas)).toFixed(casas);
    var neg = s.charAt(0) === "-"; if (neg) s = s.slice(1);
    var p = s.split("."), int = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "-" : "") + int + (p[1] ? "," + p[1] : "");
  }
  /* medida em metros → texto na unidade da cota */
  function fmtMedida(m, est) {
    var e = normEstilo(est);
    if (e.unidade === "cm") return fmtNum(m * 100, e.casas > 1 ? 0 : e.casas);
    if (e.unidade === "mm") return fmtNum(m * 1000, 0);
    return fmtNum(m, e.casas);
  }
  function fmtCota(y) { return (y > 0.0005 ? "+" : y < -0.0005 ? "" : "±") + fmtNum(Math.abs(y) < 0.0005 ? 0 : y, 2); }

  /* agrupa valores a menos de `tol` (média do grupo), ordenado */
  function agrupar(vals, tol) {
    var v = vals.slice().sort(function (a, b) { return a - b; }), out = [], grupo = [];
    v.forEach(function (x) {
      if (grupo.length && x - grupo[grupo.length - 1] > tol) { out.push(media(grupo)); grupo = []; }
      grupo.push(x);
    });
    if (grupo.length) out.push(media(grupo));
    return out;
  }
  function media(a) { var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; }

  /* caixa de tudo o que foi desenhado */
  function caixa(d) {
    var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    function p(x, y) { if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y; }
    (d.cortes || []).forEach(function (c) { (c.pts || []).forEach(function (q) { p(q[0], q[1]); }); });
    (d.linhas || []).forEach(function (l) { p(l[0], l[1]); p(l[2], l[3]); });
    /* PORTA (js/simboloporta.js): a folha aberta e o arco do giro também ocupam o papel */
    (d.portas || []).forEach(function (sp) { pontosPorta(sp).forEach(function (q) { p(q[0], q[1]); }); });
    /* ACIMA DO CORTE: a projeção da viga em balanço também ocupa o papel */
    (d.acima || []).forEach(function (it) {
      if (!it) return;
      (it.pts || []).forEach(function (q) { p(q[0], q[1]); });
      (it.segs || []).forEach(function (l) { p(l[0], l[1]); p(l[2], l[3]); });
    });
    if (b.x0 === Infinity) return null;
    return b;
  }

  /* ------------------------------------------------------------- cotas
   * As faces do que foi CORTADO viram cota em cadeia (cotar paredes) e a soma vira a cota total, na linha de fora. Na planta: em cima
   * (posições X das faces verticais) e à esquerda (posições Y das faces
   * horizontais). No corte: embaixo (largura) e à direita (alturas das faces
   * horizontais cortadas + níveis).
   * Cada cota = { eixo:'h'|'v', a, b (posições no eixo), base (onde a peça
   * está, do lado da cota), linha (onde a linha de cota passa), valor }. */
  /* `lado` (opcional) limita às peças cortadas que encostam naquele lado da
     caixa — 'cima'|'baixo'|'esq'|'dir' — até `faixa` metros para dentro: é a
     parede de FORA, a que a cota em cadeia de fachada mede (vão, pano, vão…). */
  function facesCortadas(d, eixo, lado, faixa) {
    var pos = [], cx = lado ? (caixa({ cortes: d.cortes }) || caixa(d)) : null, fx = faixa || 0.8;
    (d.cortes || []).forEach(function (c) {
      if (cx) {
        var by0 = Infinity, by1 = -Infinity, bx0 = Infinity, bx1 = -Infinity;
        (c.pts || []).forEach(function (q) { if (q[0] < bx0) bx0 = q[0]; if (q[0] > bx1) bx1 = q[0]; if (q[1] < by0) by0 = q[1]; if (q[1] > by1) by1 = q[1]; });
        if (lado === "cima" && by0 > cx.y0 + fx) return;
        if (lado === "baixo" && by1 < cx.y1 - fx) return;
        if (lado === "esq" && bx0 > cx.x0 + fx) return;
        if (lado === "dir" && bx1 < cx.x1 - fx) return;
      }
      var pts = c.pts || [], n = pts.length, lim = c.fechado ? n : n - 1;
      for (var i = 0; i < lim; i++) {
        var a = pts[i], b = pts[(i + 1) % n];
        var dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1]), L = Math.sqrt(dx * dx + dy * dy);
        if (L < 0.05) continue;
        if (eixo === "x" && dx < 0.012) pos.push((a[0] + b[0]) / 2);   /* face vertical → posição X */
        if (eixo === "y" && dy < 0.012) pos.push((a[1] + b[1]) / 2);   /* face horizontal → posição Y */
      }
    });
    return agrupar(pos, 0.015);
  }
  /* as CONSTRUÇÕES do desenho: peças cortadas cujas caixas ficam a menos de GAP_CONSTRUCAO m uma da outra formam um grupo
     (a casa e a garagem a 3 m são uma; o exemplo 40 m ao lado é outra) */
  var GAP_CONSTRUCAO = 10;
  function construcoes(cortes) {
    var bs = cortes.map(function (c) {
      var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
      (c.pts || []).forEach(function (q) { if (q[0] < b.x0) b.x0 = q[0]; if (q[0] > b.x1) b.x1 = q[0]; if (q[1] < b.y0) b.y0 = q[1]; if (q[1] > b.y1) b.y1 = q[1]; });
      return b;
    }), pai = bs.map(function (b, i) { return i; });
    function raiz(i) { while (pai[i] !== i) { pai[i] = pai[pai[i]]; i = pai[i]; } return i; }
    /* varredura por x0 crescente: parou de sobrepor em x, os seguintes (x0 maior) também não sobrepõem */
    var ord = bs.map(function (b, i) { return i; }).filter(function (i) { return bs[i].x0 !== Infinity; }).sort(function (a, b) { return bs[a].x0 - bs[b].x0; });
    for (var oi = 0; oi < ord.length; oi++) {
      var i = ord[oi];
      for (var oj = oi + 1; oj < ord.length; oj++) {
        var j = ord[oj];
        if (bs[j].x0 - GAP_CONSTRUCAO > bs[i].x1) break;
        if (bs[i].y0 - GAP_CONSTRUCAO <= bs[j].y1 && bs[j].y0 - GAP_CONSTRUCAO <= bs[i].y1) pai[raiz(j)] = raiz(i);
      }
    }
    var mapa = {}, out = [];
    cortes.forEach(function (c, i) { if (bs[i].x0 === Infinity) return; var r = raiz(i); if (!mapa[r]) { mapa[r] = []; out.push(mapa[r]); } mapa[r].push(c); });
    return out;
  }
  /* REVISOR (21/10/2026): a caixa do que está desenhado EM VOLTA de uma construção (as paredes dela + linha, porta e o que
     está acima do corte cuja caixa encosta na dela, a até meia GAP_CONSTRUCAO). Com uma construção só, a cadeia fica "por
     fora de tudo" (a caixa do desenho); com várias, a linha ficava só por fora das paredes e cruzava o beiral desenhado. */
  function caixaEmVolta(d, cg) {
    var b = { x0: cg.x0, y0: cg.y0, x1: cg.x1, y1: cg.y1 }, m = GAP_CONSTRUCAO / 2;
    function item(pts) {
      var q = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
      pts.forEach(function (p) { if (p[0] < q.x0) q.x0 = p[0]; if (p[0] > q.x1) q.x1 = p[0]; if (p[1] < q.y0) q.y0 = p[1]; if (p[1] > q.y1) q.y1 = p[1]; });
      if (q.x0 === Infinity || q.x0 > cg.x1 + m || q.x1 < cg.x0 - m || q.y0 > cg.y1 + m || q.y1 < cg.y0 - m) return;
      if (q.x0 < b.x0) b.x0 = q.x0; if (q.x1 > b.x1) b.x1 = q.x1; if (q.y0 < b.y0) b.y0 = q.y0; if (q.y1 > b.y1) b.y1 = q.y1;
    }
    (d.linhas || []).forEach(function (l) { if (l) item([[l[0], l[1]], [l[2], l[3]]]); });
    (d.portas || []).forEach(function (sp) { item(pontosPorta(sp)); });
    (d.acima || []).forEach(function (it) {
      if (!it) return;
      var ps = (it.pts || []).slice(); (it.segs || []).forEach(function (l) { ps.push([l[0], l[1]], [l[2], l[3]]); });
      item(ps);
    });
    return b;
  }
  function cotasDe(d, est, lugares) {
    var e = normEstilo(est), cx = caixa(d), out = [];
    if (!cx || !e.cotas) return out;
    if (d.detalhe) return out;   /* DETALHE: a única cota é a H, que é anotação da vista */
    /* MARCA DE PORTA/JANELA × COTA (24/12/2026): a marca (J1 + "120×100/110") fica do lado de fora da parede, no mesmo papel da
       1ª linha de cota, e o texto dela encostava na linha e no número. Onde há marca, a cadeia daquele lado nasce depois dela;
       sem marca, os 9 mm de sempre. `lugares` = lugaresEsquadrias já calculado (o svg), senão calcula aqui (o DXF usa o mesmo). */
    var mc = [], lug = lugares || (temMarcaEsq(d, e) ? lugaresEsquadrias(d.esquadrias, d.portas, e.escala / 1000, d.cortes, e) : []);
    lug.forEach(function (L, i) { var of = offRot(d.esquadrias[i] && d.esquadrias[i].off); L.caixas.forEach(function (b) { mc.push([b[0] + of.dx, b[1] + of.dz, b[2] + of.dx, b[3] + of.dz]); }); });
    /* ⚠ a cota automática mede o que foi CORTADO da construção (parede, pilar): o polígono da INSTALAÇÃO (tubo, conexão,
       caixa — apresentação de prancha, js/biminstnivel.js) não entra, senão cada bolsa vira uma cota (17/10/2026) */
    var ehInstC = function (c) { return !!(c && (c.inst || (c.k && String(c.k).indexOf("|inst:") >= 0))); };
    /* ⚠ nem a ESQUADRIA (24/12/2026): o batente cortado entrava na cadeia e o vão de 0,90 da porta saía como "0,06 · 0,78 · 0,06", três
       números encavalados no lugar da medida que a obra usa. O vão é da PAREDE: as faces dela já o medem. */
    var foraDaCota = function (c) { return ehInstC(c) || (!!c && /^IFC(DOOR|WINDOW)/i.test(String(c.ifc || c.t || ""))); };
    if ((d.cortes || []).some(foraDaCota)) { var d0 = d; d = {}; Object.keys(d0).forEach(function (kk) { d[kk] = d0[kk]; }); d.cortes = (d0.cortes || []).filter(function (c) { return !foraDaCota(c); }); }
    var k = e.escala / 1000, passo = (e.letraMin ? 10 : 7) * k, folga = 9 * k;   /* 7 mm do desenho à 1ª linha; 7 mm entre linhas (10 com a letra da norma: entre duas linhas cabem o número da 2ª fileira e o da linha seguinte) */
    var folga0 = folga;
    /* quanto as marcas avançam para fora da `base` naquele lado (a cadeia de cima e a da esquerda andam para menos). ⚠ Só até 30 mm de papel:
       a marca que está mais longe que isso é de outra construção (ou foi arrastada para longe de propósito) */
    function alemDaMarca(eixo, base, min, max) {
      var fora = 0, i0 = eixo === "h" ? 0 : 1, i1 = eixo === "h" ? 1 : 0;
      mc.forEach(function (b) { if (b[i0 + 2] < min || b[i0] > max || base - b[i1] > 30 * k) return; fora = Math.max(fora, base - b[i1]); });
      return fora;
    }
    function cadeia(eixo, posicoes, base, sentido, fila, min, max, folgaPapel) {
      folga = folga0;
      if (mc.length && sentido < 0 && folgaPapel == null) folga = Math.max(folga0, alemDaMarca(eixo, base, min, max) + 2.2 * k);
      var linha = base + sentido * ((folgaPapel != null ? folgaPapel * k : folga) + passo * fila);
      if (posicoes.length >= 3 && e.cotaParcial && posicoes.length <= 80) {
        for (var i = 0; i + 1 < posicoes.length; i++) {
          var a = posicoes[i], b = posicoes[i + 1];
          if (b - a < 0.04) continue;
          out.push({ eixo: eixo, a: a, b: b, base: base, linha: linha, valor: b - a, parcial: true });
        }
        linha = base + sentido * (folga + passo * (fila + 1));
      }
      if (max - min > 0.02) out.push({ eixo: eixo, a: min, b: max, base: base, linha: linha, valor: max - min, parcial: false });
    }
    if (d.tipo === "corte") {
      /* COTA DE ARQUITETURA (27/10/2026): a cota do corte vai do PISO ACABADO MAIS BAIXO até o topo. O que está abaixo dele
         (estaca, bloco, baldrame, sapata, tubo enterrado) não entra na cota: a cadeia de baixo fica logo abaixo do piso
         (12 mm no papel) e a vertical termina no piso. Sem nível no desenho, vale a caixa inteira como antes. */
      var yPiso = null;
      (d.niveis || []).forEach(function (n) { if (n.y >= cx.y0 - 0.01 && n.y <= cx.y1 + 0.01 && (yPiso == null || n.y > yPiso)) yPiso = n.y; });
      var yb = yPiso != null ? yPiso : cx.y1;
      var xs = [cx.x0, cx.x1], cxW = null;
      /* PADRÃO GRÁFICO (29/12/2026): a largura total passava riscando as sapatas e media até a folha da palmeira (15,64 num lote de 15,00). Mede o que foi cortado da construção e
         fica embaixo de tudo o que está desenhado. ⚠ Só quando o desenho para perto do piso: com a estaca de 6 m à mostra (corte estrutural), volta para junto do piso */
      if (e.grafico && yPiso != null && cx.y1 - yb < 2.5) cxW = caixa({ cortes: (d.cortes || []).filter(function (c) { return !/^IFC(FURNISHING|BUILDINGELEMENTPROXY|GEOGRAPHIC|SITE)/i.test(String(c.ifc || c.t || "")); }) });
      if (cxW && cxW.x1 - cxW.x0 > 1) cadeia("h", [cxW.x0, cxW.x1], cx.y1, +1, 0, cxW.x0, cxW.x1, 6);
      else cadeia("h", agrupar(xs, 0.015), yb, +1, 0, cx.x0, cx.x1, yPiso != null ? 12 : null);
      /* alturas: faces horizontais cortadas da faixa da direita (laje, piso, verga…) + os níveis */
      var ys = facesCortadas(d, "y", "dir", 1.5).filter(function (y) { return y <= yb + 0.01; });
      (d.niveis || []).forEach(function (n) { if (n.y >= cx.y0 - 0.01 && n.y <= yb + 0.01) ys.push(n.y); });
      ys = agrupar(ys.concat([cx.y0, yb]), 0.03);
      cadeia("v", ys, cx.x1, +1, 0, cx.y0, yb);
    } else {
      /* fachada de cima e lateral esquerda: a parede de fora, vão a vão */
      /* mede o que foi CORTADO (as paredes), com a linha de cota por fora de tudo.
         CONSTRUÇÕES SEPARADAS (21/10/2026): a cadeia e o total iam do canto de uma casa até outra construção 40 m ao
         lado (o contorno era o de TUDO o que está desenhado). Cada grupo de peças cortadas a menos de GAP_CONSTRUCAO
         umas das outras é uma construção e tem a cadeia no PRÓPRIO contorno; com uma só, nada muda. */
      var grupos = construcoes(d.cortes || []);
      if (grupos.length <= 1) {
        var cc = caixa({ cortes: d.cortes }) || cx;
        var px = agrupar(facesCortadas(d, "x", "cima", 0.8).concat([cc.x0, cc.x1]), 0.015);
        cadeia("h", px, cx.y0, -1, 0, cc.x0, cc.x1);
        var py = agrupar(facesCortadas(d, "y", "esq", 0.8).concat([cc.y0, cc.y1]), 0.015);
        cadeia("v", py, cx.x0, -1, 0, cc.y0, cc.y1);
      } else grupos.forEach(function (g) {
        var dg = { cortes: g }, cg = caixa(dg);
        if (!cg) return;
        var cf = caixaEmVolta(d, cg);   /* a linha por fora do que está desenhado em volta desta construção */
        /* PEÇA SOLTA (poste, pilar isolado, muro de divisa longe da casa) não é construção: a cadeia só sai no eixo em que o
           grupo tem ao menos 1 m — o muro mantém o comprimento, a espessura dele e o poste não viram cota total */
        if (cg.x1 - cg.x0 >= 1) {
          var pxg = agrupar(facesCortadas(dg, "x", "cima", 0.8).concat([cg.x0, cg.x1]), 0.015);
          cadeia("h", pxg, cf.y0, -1, 0, cg.x0, cg.x1);
        }
        if (cg.y1 - cg.y0 >= 1) {
          var pyg = agrupar(facesCortadas(dg, "y", "esq", 0.8).concat([cg.y0, cg.y1]), 0.015);
          cadeia("v", pyg, cf.x0, -1, 0, cg.y0, cg.y1);
        }
      });
    }
    return out;
  }

  /* ---------------------------------------------------------------- SVG */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function n4(v) { return Math.round(v * 10000) / 10000; }
  function caminho(pts, fecha, arcos) {
    if (!pts || pts.length < 2) return "";
    var s = "M" + n4(pts[0][0]) + " " + n4(pts[0][1]);
    if (!arcos) { for (var i = 1; i < pts.length; i++) s += "L" + n4(pts[i][0]) + " " + n4(pts[i][1]); return s + (fecha ? "Z" : ""); }
    /* CURVA: arcos[k] = { r, grande, horario, n } — as n arestas a partir do ponto k são UM arco
       (js/bimcurva.js cortePlanta): sai o comando A do SVG até o ponto k + n; quem não lê `arcos`
       (recorte, cotas) vê as cordas de 2 mm nos pontos */
    var N = pts.length, lim = fecha ? N : N - 1, k = 0;
    while (k < lim) {
      var a = arcos[k], m = a && a.n > 0 ? a.n : 1, t = (k + m) % N, q = pts[t];
      if (a && a.r > 0) s += "A" + n4(a.r) + " " + n4(a.r) + " 0 " + (a.grande ? 1 : 0) + " " + (a.horario ? 1 : 0) + " " + n4(q[0]) + " " + n4(q[1]);
      else if (!(fecha && t === 0)) s += "L" + n4(q[0]) + " " + n4(q[1]);
      k += m;
    }
    return s + (fecha ? "Z" : "");
  }
  var NS = 'vector-effect="non-scaling-stroke"';
  /* TRACEJADO NA TELA × NO PAPEL (14/10/2026). ⚠ Com vector-effect="non-scaling-stroke" o navegador aplica o
     stroke-dasharray em PIXELS de tela: o traço medido em metros de desenho (a 1:50, o eixo de 8 mm de papel =
     0,40 m) virava 0,4 px — eixo, marca de corte, nível, instalação, linha oculta saíam como pontilhado quase
     contínuo. Na TELA o traço vai em px, proporcional ao tipo de linha em mm de papel (TRACO_PX_POR_MM); o
     traço de PAPEL de sempre (mm × escala, o mesmo texto de antes) vai em data-traco, e a folha/PDF
     (js/pranchaui.js viewportSvg) o põe de volta — o papel sai igual, byte a byte. O DXF lê só a
     QUANTIDADE de valores (tracejado × traço-ponto) e usa o LTYPE dele. */
  var TRACO_PX_POR_MM = 5 / 3;
  function tracoPx(mm) {
    return (mm || []).map(function (v) { var px = Math.abs(+v || 0) * TRACO_PX_POR_MM; return Math.round(Math.max(1, px) * 1000) / 1000; }).join(" ");
  }
  /* mm = o padrão em mm de papel; papel = o texto do traço no desenho (metros), o mesmo de antes */
  function tracoAttr(mm, papel) { return ' stroke-dasharray="' + tracoPx(mm) + '" data-traco="' + papel + '"'; }
  function tracoK(mm, k) { return tracoAttr(mm, mm.map(function (v) { return n4(v * k); }).join(" ")); }
  /* TEXTO: o desenho está em METROS, e a letra de uma cota mede 0,1 m. Com
     font-size < 1 o navegador arredonda o espaço entre letras e a cota sai
     "1 5 , 2 5". Por isso a letra é desenhada em corpo 100 e ENCOLHIDA por
     transform (scale) — mesmo tamanho final, espaçamento certo. */
  function txt(x, y, h, conteudo, cls, ancora, rot, extra) {
    var s = h / 100;
    return '<text x="0" y="0" font-size="100"' + (ancora ? ' text-anchor="' + ancora + '"' : "") +
      ' transform="translate(' + n4(x) + " " + n4(y) + ")" + (rot ? " rotate(" + rot + ")" : "") + " scale(" + (ESTREITA !== 1 ? (Math.round(s * ESTREITA * 1e7) / 1e7) + " " : "") + (Math.round(s * 1e7) / 1e7) + ')" class="' + cls + '"' + (extra || "") + ">" + conteudo + "</text>";
  }

  function svgCota(c, e, pena, ocup) {
    var k = e.escala / 1000, h = e.textoCota * k, ext = 3 * k, gap = 2 * k, tk = 1.5 * k;   /* folga da peça 2 mm, passa 3 mm da linha, traço inclinado de 3 mm (2 × tk) */
    /* COR DAS COTAS (16/11/2026): o `style` do próprio traço vence a regra de classe (tela e papel) — linha de cota, chamadas, marcas e texto saem na mesma cor */
    var sS = e.corCotas ? ' style="stroke:' + e.corCotas + '"' : "", sF = e.corCotas ? ' style="fill:' + e.corCotas + '"' : "";
    var s = "", t = esc(fmtMedida(c.valor, e)), mid = (c.a + c.b) / 2, sent = c.linha >= c.base ? 1 : -1;
    /* COTAS (14/10/2026): o texto que não cabe entre as marcas (a laje de 0,12, o piso de 0,10) ficava em cima
       das marcas e do vizinho — sai para FORA, depois da maior ponta, e a linha de cota vai até ele */
    var wT = String(fmtMedida(c.valor, e)).length * h * 0.56, fora = wT + h * 0.5 > Math.abs(c.b - c.a), hi = Math.max(c.a, c.b), lo = Math.min(c.a, c.b);
    /* 26/12/2026: numa planta com muitas paredes finas isso empilhava "0,14 0,10 0,10…" numa fila para fora da casa, longe da parede de cada número. Agora o número curto sobe para uma
       2ª FILEIRA, logo depois das pontas das chamadas e no meio do próprio trecho (cabe antes da linha de cota seguinte, que fica a 7 mm); só vai para fora se a fileira já tiver um vizinho ali */
    var fileira = null;
    if (fora && ocup) {
      var ch2 = c.eixo + "|" + Math.round(c.linha * 1e4) + "|2", tm2 = ocup[ch2] || (ocup[ch2] = []), f2 = h * 0.25;
      if (!tm2.some(function (q) { return mid - wT / 2 - f2 < q[1] && mid + wT / 2 + f2 > q[0]; })) {
        tm2.push([mid - wT / 2, mid + wT / 2]); fora = false;
        fileira = sent < 0 ? -(ext + 0.4 * k) : ext + 0.4 * k + h * 0.716;   /* 0,716 = altura da maiúscula da Arial */
      }
    }
    if (fora) mid = hi + ext + h * 0.4 + wT / 2;
    /* COTAS (17/10/2026, banheiro de exemplo: "0,0207" e "0,0072"): DUAS cotas curtas vizinhas punham o número para fora
       no MESMO lugar. A linha de cota guarda os trechos de texto já postos (ocup); o número que bate num deles vai para
       o outro lado (antes da menor ponta) e, se ainda bater, anda para fora até achar lugar. */
    var solta = false, chaveL = c.eixo + "|" + Math.round(c.linha * 1e4), folgaT = h * 0.3;
    if (ocup && fileira === null) {
      var tomados = ocup[chaveL] || (ocup[chaveL] = []);
      var bate = function (m) { return tomados.some(function (q) { return m - wT / 2 - folgaT < q[1] && m + wT / 2 + folgaT > q[0]; }); };
      if (fora && bate(mid)) {
        var antes = lo - ext - h * 0.4 - wT / 2;
        if (!bate(antes)) mid = antes;
        /* ⚠ letra da norma: o número que não acha lugar dos dois lados não anda pela linha afora (no corte da casa o 0,20 da laje foi parar no piso, a 3 m dele).
           Fica no próprio trecho, na 2ª fileira, e o js/folhaletra.js o põe no vão mais perto, com chamada até o trecho */
        else if (e.letraMin) { mid = (c.a + c.b) / 2; fora = false; solta = true; fileira = sent < 0 ? -(ext + 0.4 * k) : ext + 0.4 * k + h * 0.716; }
        else { var tent = mid; for (var gi = 0; gi < 40 && bate(tent); gi++) tent += wT * 0.5 + folgaT; mid = tent; }
      }
      if (!solta) tomados.push([mid - wT / 2, mid + wT / 2]);
    }
    var sT = sF; if (e.letraMin) sT += ' data-d2-alvo="' + (c.eixo === "h" ? n4((c.a + c.b) / 2) + " " + n4(c.linha) : n4(c.linha) + " " + n4((c.a + c.b) / 2)) + '"';
    function ln(x1, y1, x2, y2, w) { return '<line x1="' + n4(x1) + '" y1="' + n4(y1) + '" x2="' + n4(x2) + '" y2="' + n4(y2) + '" stroke-width="' + w + '" ' + NS + sS + "/>"; }
    function marca(x, y, ang) {
      if (e.marcaCota === "ponto") return '<circle cx="' + n4(x) + '" cy="' + n4(y) + '" r="' + n4(0.7 * k) + '" class="d2-cota-pt"' + sF + "/>";
      if (e.marcaCota === "seta") {
        var L = 2.6 * k, W = 0.9 * k, ca = Math.cos(ang), sa = Math.sin(ang);
        var p1 = [x - ca * L - sa * W, y - sa * L + ca * W], p2 = [x - ca * L + sa * W, y - sa * L - ca * W];
        return '<path d="M' + n4(x) + " " + n4(y) + "L" + n4(p1[0]) + " " + n4(p1[1]) + "L" + n4(p2[0]) + " " + n4(p2[1]) + 'Z" class="d2-cota-pt"' + sF + "/>";
      }
      return ln(x - tk * 0.7071, y + tk * 0.7071, x + tk * 0.7071, y - tk * 0.7071, pena.marca);
    }
    if (c.eixo === "h") {
      var y = c.linha;
      s += ln(c.a, c.base + sent * gap, c.a, y + sent * ext, pena.cota) + ln(c.b, c.base + sent * gap, c.b, y + sent * ext, pena.cota);
      s += ln(c.a - (e.marcaCota === "obliquo" ? ext : 0), y, c.b + (e.marcaCota === "obliquo" ? ext : 0), y, pena.cota);
      if (fora) s += mid > hi ? ln(hi, y, mid + wT / 2, y, pena.cota) : ln(mid - wT / 2, y, lo, y, pena.cota);
      s += marca(c.a, y, Math.PI) + marca(c.b, y, 0);
      s += txt(mid, fileira === null ? y - 0.8 * k : y + fileira, h, t, "d2-cota-tx", "middle", 0, sT);
    } else {
      var x = c.linha;
      s += ln(c.base + sent * gap, c.a, x + sent * ext, c.a, pena.cota) + ln(c.base + sent * gap, c.b, x + sent * ext, c.b, pena.cota);
      s += ln(x, c.a - (e.marcaCota === "obliquo" ? ext : 0), x, c.b + (e.marcaCota === "obliquo" ? ext : 0), pena.cota);
      if (fora) s += mid > hi ? ln(x, hi, x, mid + wT / 2, pena.cota) : ln(x, mid - wT / 2, x, lo, pena.cota);
      s += marca(x, c.a, -Math.PI / 2) + marca(x, c.b, Math.PI / 2);
      s += txt(fileira === null ? x - 0.8 * k : x + fileira, mid, h, t, "d2-cota-tx", "middle", -90, sT);
    }
    return '<g class="d2-cota' + (c.parcial ? " d2-parcial" : "") + '">' + s + "</g>";
  }

  /* COTA ALINHADA do modelador (B3): a cota permanente do editor, em qualquer
     direção. c = { a:[x,y], b:[x,y], off (m, lado esquerdo de A→B na planta), valor }.
     O mesmo traço da cota da planta: chamadas, linha, marca e texto. */
  function svgCotaAlinhada(c, e, pena) {
    var dx = c.b[0] - c.a[0], dy = c.b[1] - c.a[1], L = Math.sqrt(dx * dx + dy * dy); if (!(L > 1e-6)) return "";
    var k = e.escala / 1000, h = e.textoCota * k, ux = dx / L, uy = dy / L, nx = dy / L, ny = -dx / L, off = +c.off || 0, sg = off >= 0 ? 1 : -1, tk = 2.1213 * k, gap = 2 * k, ext = 3 * k;
    var l1 = [c.a[0] + nx * off, c.a[1] + ny * off], l2 = [c.b[0] + nx * off, c.b[1] + ny * off];
    var sS = e.corCotas ? ' style="stroke:' + e.corCotas + '"' : "", sF = e.corCotas ? ' style="fill:' + e.corCotas + '"' : "";
    function ln(x1, y1, x2, y2, w) { return '<line x1="' + n4(x1) + '" y1="' + n4(y1) + '" x2="' + n4(x2) + '" y2="' + n4(y2) + '" stroke-width="' + w + '" ' + NS + sS + "/>"; }
    var s = ln(c.a[0] + nx * gap * sg, c.a[1] + ny * gap * sg, l1[0] + nx * ext * sg, l1[1] + ny * ext * sg, pena.cota) +
            ln(c.b[0] + nx * gap * sg, c.b[1] + ny * gap * sg, l2[0] + nx * ext * sg, l2[1] + ny * ext * sg, pena.cota) +
            (e.marcaCota === "obliquo" ? ln(l1[0] - ux * ext, l1[1] - uy * ext, l2[0] + ux * ext, l2[1] + uy * ext, pena.cota) : ln(l1[0], l1[1], l2[0], l2[1], pena.cota));
    /* MARCA DA COTA (01/12/2026, Rogério: "está marcado Ponto e aqui não está como ponto"): a cota feita no editor segue a
       "Marca da cota" da vista, como as outras cotas da planta — antes o risco inclinado era fixo */
    [[l1, -1], [l2, 1]].forEach(function (qq) {
      var q = qq[0], sgn = qq[1];
      if (e.marcaCota === "ponto") { s += '<circle cx="' + n4(q[0]) + '" cy="' + n4(q[1]) + '" r="' + n4(0.7 * k) + '" class="d2-cota-pt"' + sF + "/>"; return; }
      if (e.marcaCota === "seta") {
        var Ls = 2.6 * k, Ws = 0.9 * k, ax = ux * sgn, ay = uy * sgn;   /* a ponta em q, o corpo para dentro da cota */
        var p1 = [q[0] - ax * Ls - ay * Ws, q[1] - ay * Ls + ax * Ws], p2 = [q[0] - ax * Ls + ay * Ws, q[1] - ay * Ls - ax * Ws];
        s += '<path d="M' + n4(q[0]) + " " + n4(q[1]) + "L" + n4(p1[0]) + " " + n4(p1[1]) + "L" + n4(p2[0]) + " " + n4(p2[1]) + 'Z" class="d2-cota-pt"' + sF + "/>"; return;
      }
      s += ln(q[0] - (ux + nx) * tk * 0.5, q[1] - (uy + ny) * tk * 0.5, q[0] + (ux + nx) * tk * 0.5, q[1] + (uy + ny) * tk * 0.5, pena.marca);
    });
    /* texto nunca de cabeça para baixo e a vertical sempre de baixo para cima (a mesma regra da cota de anotação, angLegivel em js/bimanot.js) */
    var ang = Math.atan2(uy, ux) * 180 / Math.PI; if (ang >= 89) ang -= 180; else if (ang < -91) ang += 180;
    /* o texto do lado de CIMA da leitura (o "acima" do texto girado), nunca atravessando a linha de cota */
    var ra = ang * Math.PI / 180, upx = Math.sin(ra), upy = -Math.cos(ra);
    var mx = (l1[0] + l2[0]) / 2 + upx * 0.8 * k, my = (l1[1] + l2[1]) / 2 + upy * 0.8 * k;
    s += txt(mx, my, h, esc(fmtMedida(c.valor != null ? c.valor : L, e)), "d2-cota-tx", "middle", n4(ang), sF);
    /* data-cm: o id da cota no editor — a planta seleciona e apaga por ele (js/bimanot2dui.js) */
    return '<g class="d2-cota d2-cota-modelo"' + (c.id != null ? ' data-cm="' + esc(String(c.id)) + '"' : "") + ">" + s + "</g>";
  }

  /* as PEÇAS de um símbolo do modelo de vista (js/bimvisual.js, mm de papel) → SVG. `em(x, y)` leva a mm do símbolo para o desenho; as classes são as de sempre (o clique, o zoom e a folha
     procuram por elas) e a cor vai no `style` da peça */
  function svgPecas(L, em, k, cls) {
    cls = cls || {}; var s = "";
    function pena(w) { return ' data-mm="' + w + '" stroke-width="' + n4(w * PX_MM) + '" ' + NS; }
    function tinta(q) { return ' style="fill:' + (q.f || "none") + ";stroke:" + (q.c && q.w ? q.c : "none") + '"'; }
    L.forEach(function (q) {
      var a, b;
      if (q.l) {
        a = em(q.l[0], q.l[1]); b = em(q.l[2], q.l[3]);
        if (q.reto) { var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, mr = Math.abs(q.l[2] - q.l[0]) * k / 2; a = [mx - mr, my]; b = [mx + mr, my]; }   /* o traço que separa a letra do número da folha fica deitado, como a letra */
        s += '<line x1="' + n4(a[0]) + '" y1="' + n4(a[1]) + '" x2="' + n4(b[0]) + '" y2="' + n4(b[1]) + '"' + pena(q.w || 0.13) + (q.tr ? tracoK(q.tr, k) : "") + ' class="' + (cls.l || "d2-vs-l") + '" style="stroke:' + q.c + '"/>'; }
      else if (q.p) s += '<path d="M' + q.p.map(function (p) { a = em(p[0], p[1]); return n4(a[0]) + " " + n4(a[1]); }).join("L") + 'Z"' + (q.c && q.w ? pena(q.w) : "") + ' class="' + (cls.p || "d2-vs-p") + '"' + tinta(q) + "/>";
      else if (q.o) { a = em(q.o[0], q.o[1]); s += '<circle cx="' + n4(a[0]) + '" cy="' + n4(a[1]) + '" r="' + n4(q.o[2] * k) + '"' + (q.c && q.w ? pena(q.w) : "") + ' class="' + (cls.o || "d2-vs-o") + '"' + tinta(q) + "/>"; }
      else if (q.t != null && q.t !== "") {
        a = em(q.x, q.y);
        s += txt(a[0], a[1] + (q.meio ? q.h * 0.358 : q.acima ? -q.h * 0.22 : q.abaixo ? q.h * 0.93 : 0) * k, q.h * k, esc(q.t), (cls.t || "d2-vs-t") + (q.b ? " d2-vs-b" : ""), q.an || "start", 0, (q.b ? ' font-weight="bold"' : "") + ' style="fill:' + q.c + (q.halo ? "" : ";stroke:none") + '"');
      }
    });
    return s;
  }

  /* a bolinha do corte caía em cima da linha de cota total e tapava o número: a ponta que termina dentro da faixa das cotas anda até passar da última linha */
  function foraDasCotas(p, o, cotas, k) {
    var ho = Math.abs(p[1] - o[1]) < 0.02, i = ho ? 0 : 1; if (!ho && Math.abs(p[0] - o[0]) > 0.02) return p;   /* corte torto fica como a pessoa pôs */
    var s = p[i] > o[i] ? 1 : -1, q = p.slice(), lim = null;
    cotas.forEach(function (c) {
      if (c.eixo !== (ho ? "v" : "h") || p[1 - i] < c.a || p[1 - i] > c.b || (c.linha - o[i]) * s <= 0) return;
      if ((p[i] - c.linha) * s < -40 * k || (p[i] - c.linha) * s > 4 * k) return;
      if (lim == null || (c.linha - lim) * s > 0) lim = c.linha;
    });
    if (lim != null) q[i] = s > 0 ? Math.max(p[i], lim + 5 * k) : Math.min(p[i], lim - 5 * k);
    return q;
  }
  /* marca de corte na planta: traço-ponto além das pontas + cabeça (círculo
     com a letra) e seta para o lado que se olha, nas duas pontas */
  function svgMarcaCorte(m, e, pena, cotas) {
    var k = e.escala / 1000, R = 4 * k, a = m.a, b = m.b;
    if (e.grafico && cotas && cotas.length) { a = foraDasCotas(a, b, cotas, k); b = foraDasCotas(b, a, cotas, k); }
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
    var ox = (m.olhar && m.olhar[0]) || -uy, oy = (m.olhar && m.olhar[1]) || ux;
    if (VIS) {   /* MODELO DE VISTA PRONTO: a marca de corte é a do modelo */
      var Bs = motorVisual(), Sv = VIS.secao, sv = '<line x1="' + n4(a[0]) + '" y1="' + n4(a[1]) + '" x2="' + n4(b[0]) + '" y2="' + n4(b[1]) + '" data-mm="' + Sv.pena + '" stroke-width="' + n4(Sv.pena * PX_MM) + '" ' + NS + tracoK(Sv.traco, k) + ' class="d2-eixo" style="stroke:' + Sv.cor + '"/>';
      [[a, -1, "ini"], [b, 1, "fim"]].forEach(function (q) { sv += svgPecas(Bs.secao(VIS, m, q[2]), function (x, y) { return [q[0][0] + (ux * q[1] * x + ox * y) * k, q[0][1] + (uy * q[1] * x + oy * y) * k]; }, k, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
      return '<g class="d2-marca" data-d2-corte="' + esc(m.id) + '">' + sv + "</g>";
    }
    var s = '<line x1="' + n4(a[0]) + '" y1="' + n4(a[1]) + '" x2="' + n4(b[0]) + '" y2="' + n4(b[1]) + '" stroke-width="' + pena.marca + '" ' + NS + tracoK([8, 1.5, 1, 1.5], k) + ' class="d2-eixo"/>';
    [a, b].forEach(function (p, i) {
      var cx = p[0] - (i ? -1 : 1) * ux * R * 1.2, cy = p[1] - (i ? -1 : 1) * uy * R * 1.2;
      var tip = [cx + ox * R * 1.9, cy + oy * R * 1.9], l1 = [cx + ux * R * 0.9, cy + uy * R * 0.9], l2 = [cx - ux * R * 0.9, cy - uy * R * 0.9];
      s += '<path d="M' + n4(l1[0]) + " " + n4(l1[1]) + "L" + n4(tip[0]) + " " + n4(tip[1]) + "L" + n4(l2[0]) + " " + n4(l2[1]) + 'Z" class="d2-marca-seta"/>';
      s += '<circle cx="' + n4(cx) + '" cy="' + n4(cy) + '" r="' + n4(R) + '" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-marca-circ"/>';
      s += txt(cx, cy + meiaL(e, 1.1, 3.2) * k, mmL(e, 3.2) * k, esc(m.letra), "d2-marca-tx", "middle");
    });
    return '<g class="d2-marca" data-d2-corte="' + esc(m.id) + '">' + s + "</g>";
  }

  /* PLANTA DE COBERTURA (19/11/2026): a seta de caimento de cada água (do alto para onde a água escorre) com a inclinação em % em cima e o tipo de telha embaixo.
     lista = d.caimentos [{ centro:{x,z}, sentido:{x,z}, texto:"↓ 10%", rotulo }] em metros do desenho; a seta e o texto têm tamanho de PAPEL (mm × escala).
     Cor/fonte em atributos (não em classe): a folha e o PDF levam o desenho igual. */
  function svgCaimentos(lista, e, pena) {
    var k = e.escala / 1000, half = 6 * k, cor = "#c00000", s = "";
    lista.forEach(function (c) {
      var cx = c.centro.x, cy = c.centro.z, ux = c.sentido.x, uy = c.sentido.z;
      var x0 = cx - ux * half, y0 = cy - uy * half, x1 = cx + ux * half, y1 = cy + uy * half, hl = 2.2 * k, hw = 0.9 * k;
      var bx = x1 - ux * hl, by = y1 - uy * hl;
      s += '<line x1="' + n4(x0) + '" y1="' + n4(y0) + '" x2="' + n4(bx) + '" y2="' + n4(by) + '" stroke="' + cor + '" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-caim-l"/>';
      s += '<path d="M' + n4(x1) + " " + n4(y1) + "L" + n4(bx - uy * hw) + " " + n4(by + ux * hw) + "L" + n4(bx + uy * hw) + " " + n4(by - ux * hw) + 'Z" fill="' + cor + '" class="d2-caim-p"/>';
      var fam = ' fill="' + cor + '" font-family="Arial,Helvetica,sans-serif" font-weight="bold" stroke="#ffffff" stroke-width="' + n4(0.7 * k) + '" paint-order="stroke"';   /* halo branco: texto legível sobre as linhas da telha */
      s += txt(cx, Math.min(y0, y1) - 1.6 * k, mmL(e, 2.6) * k, esc(c.texto), "d2-caim-tx", "middle", 0, fam);
      if (c.rotulo) s += txt(cx, Math.max(y0, y1) + (e.letraMin ? 2 + e.letraMin * 0.716 : 3.4) * k, mmL(e, 2) * k, esc(c.rotulo), "d2-caim-tx", "middle", 0, fam);
    });
    return '<g class="d2-caimentos">' + s + "</g>";
  }

  /* MARCA DAS ESQUADRIAS (19/11/2026): ao lado de cada porta e janela, do lado de fora da parede, um círculo com a marca (P01, J01) e as medidas em cm embaixo
     ("80×210"; janela "120×120/110" = largura × altura / peitoril). lista = d.esquadrias [{ marca, texto, centro:{x,z}, normal:{x,z}, esp }] em metros do desenho.
     Círculo e texto têm tamanho de PAPEL (mm × escala); texto com halo branco; cor/fonte em atributos (a folha e o PDF levam o desenho igual). */
  /* ROTULO ARRASTÁVEL (19/11/2026): off = { dx, dz } em metros do desenho (guardado por vista e por elemento em js/bim2dui.js). Sem off = posição automática.
     Distante do elemento, a linha de chamada fina liga o rótulo ao ponto de origem (x0, y0). */
  function offRot(o) { return { dx: o && isFinite(o.dx) ? +o.dx : 0, dz: o && isFinite(o.dz) ? +o.dz : 0 }; }
  function chamadaRot(x0, y0, x1, y1, raio, pena, k) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    if (L < raio * 2.5) return "";
    return '<line x1="' + n4(x0) + '" y1="' + n4(y0) + '" x2="' + n4(x1 - dx / L * raio) + '" y2="' + n4(y1 - dy / L * raio) + '" stroke="#000000" stroke-width="' + pena.cota + '" ' + NS + ' class="d2-rotulo-chamada"/>';
  }
  /* ONDE CABE A MARCA (24/12/2026): o "90×215" caía em cima do arco do giro. A posição automática é a de sempre (para fora da obra); se ela bate na folha ou no
     arco de alguma porta, ou em outra marca, passa para o OUTRO lado da parede; batendo dos dois lados, anda ao longo da parede até achar lugar (duas portas
     no mesmo canto punham "90×215" em cima de "90×215"); sem lugar nenhum, fica na de sempre.
     ⚠ rótulo arrastado antes desta regra (off sem b) continua contado da posição antiga: sem isso ele pularia de lugar no projeto salvo. */
  /* meia largura do balão da marca: círculo até "P10"; a marca digitada mais comprida ("PM-12") estica o balão em vez de vazar dele */
  /* fm = quanto a letra da marca cresceu para o mínimo da folha (1 sem mínimo): balão, medida e passo crescem juntos */
  function fatorEsq(e) { return mmL(e, 2.4) / 2.4; }
  function meiaMarca(marca, k, fm) { return Math.max(2.6, String(marca || "").length * 0.72 + 0.4) * k * (fm || 1); }
  function lugarEsq(q, lado, k, des, e) {
    var nx = (q.normal ? q.normal.x : 0) * lado, nz = (q.normal ? q.normal.z : 1) * lado, fm = fatorEsq(e), r = 2.6 * k * fm, hM = mmL(e, 2.2) * k, rx = meiaMarca(q.marca, k, fm), d1 = (q.esp || 0.15) / 2 + (e && e.letraMin ? 2.6 * fm + 1 : 3.6) * k + Math.abs(nx) * (rx - r);
    var cx = q.centro.x + nx * d1 - nz * lado * (des || 0), cy = q.centro.z + nz * d1 + nx * lado * (des || 0);
    var n = String(q.texto || "").length, ty = nz < -0.3 ? cy - r - 0.9 * k : cy + r + hM + 0.4 * k, tx = cx + (Math.abs(nz) <= 0.3 ? nx * n * 0.62 * hM / 2 : 0), w = n * 0.56 * hM, f = 0.35 * k;
    var cs = [[cx - rx - f, cy - r - f, cx + rx + f, cy + r + f]];
    if (n) cs.push([tx - w / 2 - f, ty - 0.74 * hM - f, tx + w / 2 + f, ty + 0.04 * hM + f]);
    return { cx: cx, cy: cy, tx: tx, ty: ty, caixas: cs, lado: lado };
  }
  function segNaCaixa(s, b) {   /* o pedaço de reta entra na caixa? (recorte de Liang-Barsky) */
    var dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [s[0] - b[0], b[2] - s[0], s[1] - b[1], b[3] - s[1]], i, t;
    for (i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return false; continue; }
      t = Q[i] / P[i]; if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
  }
  function tracosDasPortas(portas) {
    var o = [];
    (portas || []).forEach(function (sp) {
      if (!sp) return;
      (sp.folhas || []).forEach(function (f) { for (var i = 0; i < f.length; i++) { var a = f[i], b = f[(i + 1) % f.length]; o.push([a[0], a[1], b[0], b[1]]); } });
      (sp.linhas || []).forEach(function (l) { o.push([l[0], l[1], l[2], l[3]]); });   /* a seta da porta de correr: passava por baixo do círculo da marca */
      (sp.arcos || []).forEach(function (a) {
        if (!a || !a.c || !a.de || !a.ate || !(a.r > 0)) return;
        var a0 = Math.atan2(a.de[1] - a.c[1], a.de[0] - a.c[0]), da = Math.atan2(a.ate[1] - a.c[1], a.ate[0] - a.c[0]) - a0, i, p = a.de, n;
        while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
        for (i = 1; i <= 10; i++) { n = [a.c[0] + a.r * Math.cos(a0 + da * i / 10), a.c[1] + a.r * Math.sin(a0 + da * i / 10)]; o.push([p[0], p[1], n[0], n[1]]); p = n; }
      });
    });
    return o;
  }
  var ANDA_ESQ = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];   /* [lado da parede, passos ao longo dela] */
  /* OBSTÁCULOS POR QUADRÍCULA: cada marca conferia todos os traços de todas as portas, e a planta de 1.200 vãos levava 1 s a cada redesenho (medido na revisão da
     1.2.612). Agora só olha os quadros por onde ela passa. `lado` em metros do desenho. */
  function quadricula(lado) {
    var g = {}, todos = [], grandes = [];
    function quadros(b, fn) {   /* false = caixa grande demais para a quadrícula */
      var x0 = Math.floor(b[0] / lado), x1 = Math.floor(b[2] / lado), y0 = Math.floor(b[1] / lado), y1 = Math.floor(b[3] / lado), x, y;
      if (!((x1 - x0 + 1) * (y1 - y0 + 1) <= 100)) return false;
      for (x = x0; x <= x1; x++) for (y = y0; y <= y1; y++) if (fn(x + ":" + y)) return true;
      return true;
    }
    return {
      por: function (b, o) { todos.push(o); if (!quadros(b, function (k) { (g[k] || (g[k] = [])).push(o); })) grandes.push(o); },
      algum: function (b, bate) {
        var achou = false; if (grandes.some(bate)) return true;
        return quadros(b, function (k) { achou = achou || !!(g[k] && g[k].some(bate)); return achou; }) ? achou : todos.some(bate);
      }
    };
  }
  function caixaSeg(s) { return [Math.min(s[0], s[2]), Math.min(s[1], s[3]), Math.max(s[0], s[2]), Math.max(s[1], s[3])]; }
  function lugaresEsquadrias(lista, portas, k, cortes, e) {
    var ld = Math.max(1, 12 * k), T = quadricula(ld), postas = quadricula(ld), paredes = null;
    tracosDasPortas(portas).forEach(function (s) { T.por(caixaSeg(s), s); });
    /* andando ao longo da parede a marca pode cair em cima de outra: aí o contorno cortado também é obstáculo (só se monta quando precisa) */
    function semParede(L) {
      if (!paredes) {
        paredes = quadricula(ld);
        (cortes || []).forEach(function (c) { var p = c.pts || [], i, a, b, s; for (i = 0; i < p.length; i++) { a = p[i]; b = p[(i + 1) % p.length]; if (i + 1 < p.length || c.fechado) { s = [a[0], a[1], b[0], b[1]]; paredes.por(caixaSeg(s), s); } } });
      }
      return !L.caixas.some(function (b) { return paredes.algum(b, function (s) { return segNaCaixa(s, b); }); });
    }
    function livre(L) {
      return !L.caixas.some(function (b) {
        return T.algum(b, function (s) { return segNaCaixa(s, b); }) || postas.algum(b, function (o) { return b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3]; });
      });
    }
    return lista.map(function (q) {
      var a = lugarEsq(q, 1, k, 0, e), b, i, fm = fatorEsq(e);
      if (!(q.off && !q.off.b) && !livre(a)) {
        b = lugarEsq(q, -1, k, 0, e);
        if (livre(b)) a = b;
        else for (i = 0; i < ANDA_ESQ.length; i++) { b = lugarEsq(q, ANDA_ESQ[i][0], k, ANDA_ESQ[i][1] * 4.5 * k * fm, e); if (livre(b) && semParede(b)) { a = b; break; } }
      }
      if (!q.off) a.caixas.forEach(function (b) { postas.por(b, b); });
      return a;
    });
  }
  function temMarcaEsq(d, e) { return !!(d.tipo === "planta" && d.esquadrias && d.esquadrias.length && e.marcaEsquadrias !== false); }
  function svgMarcasEsquadrias(lista, e, pena, onde) {
    var k = e.escala / 1000, fm = fatorEsq(e), r = 2.6 * k * fm, hM = mmL(e, 2.2) * k, cor = "#000000", s = "";
    lista.forEach(function (q, iq) {
      var L = onde[iq], of = offRot(q.off), cx = L.cx + of.dx, cy = L.cy + of.dz, g = "";
      if (of.dx || of.dz) g += chamadaRot(q.centro.x, q.centro.z, cx, cy, r, pena, k);   /* RÓTULO ARRASTADO: linha de chamada fina até o vão */
      var fam = ' fill="' + cor + '" font-family="Arial,Helvetica,sans-serif" stroke="#ffffff" stroke-width="' + n4(0.7 * k) + '" paint-order="stroke"';
      var rx = meiaMarca(q.marca, k, fm), pele = ' fill="#ffffff" stroke="' + cor + '" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-esq-c"/>';
      g += rx > r + 1e-9 ? '<rect x="' + n4(cx - rx) + '" y="' + n4(cy - r) + '" width="' + n4(2 * rx) + '" height="' + n4(2 * r) + '" rx="' + n4(r) + '"' + pele : '<circle cx="' + n4(cx) + '" cy="' + n4(cy) + '" r="' + n4(r) + '"' + pele;
      g += txt(cx, cy + meiaL(e, 0.85, 2.4) * k, mmL(e, 2.4) * k, esc(q.marca), "d2-esq-tx", "middle", 0, fam + ' font-weight="bold"');
      if (q.texto) {   /* sem medida: só a marca (nada de "s/ medida") */
        g += txt(L.tx + of.dx, L.ty + of.dz, hM, esc(q.texto), "d2-esq-tx", "middle", 0, fam);
      }
      s += '<g class="d2-esq-g d2-rotulo' + (e.letraMin && q.off ? " d2-parado" : "") + '" data-d2-rotulo="esq:' + esc(q.id) + '"' + (e.letraMin ? ' data-d2-vao="' + n4(q.centro.x) + " " + n4(q.centro.z) + '"' : "") + ">" + g + "</g>";
    });
    return '<g class="d2-esquadrias">' + s + "</g>";
  }

  /* EIXO da grade (B2, js/bimarq.js): traço-ponto de ponta a ponta e a bolinha
     com o nome além de cada ponta. Planta: { nome, a:[x,y], b:[x,y] }; corte:
     { nome, x } (linha vertical na altura do desenho, bolinha em cima). */
  function svgEixo(ex, cx, e, pena) {
    var k = e.escala / 1000, R = 4 * k, s = "", a = ex.a, b = ex.b, cent = [];
    if (!a) { a = [ex.x, cx.y1 + 4 * k]; b = [ex.x, cx.y0 - 4 * k]; }
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
    if (VIS) {   /* MODELO DE VISTA PRONTO: a bolha é a do modelo e, no corte, fica em cima, embaixo ou nos dois */
      var Ev = VIS.eixo, Bx = motorVisual(), pts = [], rE = Ev.r * k;
      if (ex.a) pts = [[a[0] - ux * rE, a[1] - uy * rE], [b[0] + ux * rE, b[1] + uy * rE]]; else { a = [ex.x, cx.y1 + (Ev.onde === "alto" ? 4 : 24) * k]; if (Ev.onde !== "baixo") pts.push([b[0], b[1] - rE]); if (Ev.onde !== "alto") pts.push([a[0], a[1] + rE]); }
      s = '<line x1="' + n4(a[0]) + '" y1="' + n4(a[1]) + '" x2="' + n4(b[0]) + '" y2="' + n4(b[1]) + '" data-mm="' + Ev.pena + '" stroke-width="' + n4(Ev.pena * PX_MM) + '" ' + NS + tracoK(Ev.traco, k) + ' class="d2-eixo"/>';
      pts.forEach(function (c) { s += svgPecas(Bx.eixo(VIS, ex.nome, 0, 0), function (x, y) { return [c[0] + x * k, c[1] + y * k]; }, k, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-vs-p" }); });
      return '<g class="d2-eixo-g" data-d2-eixo="' + esc(ex.id || ex.nome) + '">' + s + "</g>";
    }
    s += '<line x1="' + n4(a[0]) + '" y1="' + n4(a[1]) + '" x2="' + n4(b[0]) + '" y2="' + n4(b[1]) + '" stroke-width="' + pena.marca + '" ' + NS + tracoK([12.7, 3.175, 3.175, 3.175], k) + ' class="d2-eixo"/>';
    if (ex.a) cent = [[a[0] - ux * R, a[1] - uy * R], [b[0] + ux * R, b[1] + uy * R]]; else cent = [[b[0], b[1] - R]];
    cent.forEach(function (c) {
      s += '<circle cx="' + n4(c[0]) + '" cy="' + n4(c[1]) + '" r="' + n4(R) + '" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-marca-circ"/>';
      s += txt(c[0], c[1] + meiaL(e, 1.1, 3.2) * k, mmL(e, 3.2) * k, esc(ex.nome), "d2-marca-tx", "middle");
    });
    return '<g class="d2-eixo-g" data-d2-eixo="' + esc(ex.id || ex.nome) + '">' + s + "</g>";
  }

  /* NÍVEIS DO CORTE/ELEVAÇÃO (16/11/2026). Roteiro do defeito (print do Rogério): cada nível saía com o rótulo repetido e, com níveis próximos (Platibanda +3,20 sobre Nível +3,65,
     LAJE EXISTENTE +2,80 sobre Nível), os textos ficavam um em cima do outro. Agora: (1) um nível só aparece UMA vez (mesmo nome e cota); (2) cada vista pode ocultar níveis
     (estilo.niveisOcultos, chave "nome|cota"); (3) os rótulos nunca se sobrepõem — os que ficariam a menos de 1,3 × a altura do texto de um vizinho vão para uma coluna à
     direita, empilhados, ligados ao seu nível por uma chamada. */
  function chaveNivel(nv) { return String(nv.nome == null ? "" : nv.nome) + "|" + n4(nv.cota != null ? +nv.cota : -nv.y); }
  function niveisDaVista(d, e) {
    var vistos = {}, out = [], oc = {};
    ((e && e.niveisOcultos) || []).forEach(function (q) { oc[q] = 1; });
    (d.niveis || []).forEach(function (nv) {
      if (!nv || !isFinite(+nv.y)) return;
      var ch = chaveNivel(nv); if (vistos[ch]) return; vistos[ch] = 1;
      out.push({ chave: ch, nome: nv.nome, y: +nv.y, cota: nv.cota != null ? +nv.cota : -nv.y, oculto: !!oc[ch] });
    });
    return out.sort(function (a, b) { return a.y - b.y; });
  }
  /* posição dos rótulos: [{ by: linha de base, desloc: foi para a coluna da direita }] na ordem de cima para baixo (y crescente) */
  function layoutNiveis(L, k, e) {
    var h = mmL(e, 2.5) * k, gap = h * 1.3, d0 = L.map(function (n) { return n.y - 1.6 * k; }), by = [], desl = [];
    for (var i = 0; i < L.length; i++) by[i] = i ? Math.max(d0[i], by[i - 1] + gap) : d0[i];
    for (var j = 0; j < L.length; j++) desl[j] = Math.abs(by[j] - d0[j]) > 1e-9 || (j > 0 && d0[j] - d0[j - 1] < gap) || (j < L.length - 1 && d0[j + 1] - d0[j] < gap);
    return L.map(function (n, q) { return { by: by[q], desloc: desl[q] }; });
  }
  function svgNivel(nv, cx, e, pena, lay) {
    var k = e.escala / 1000, x = cx.x1 + 22 * k, s = "", h = mmL(e, 2.5) * k, ly = lay || { by: nv.y - 1.6 * k, desloc: false };
    s += '<line x1="' + n4(cx.x0 - 3 * k) + '" y1="' + n4(nv.y) + '" x2="' + n4(x + 12 * k) + '" y2="' + n4(nv.y) + '" stroke-width="' + pena.cota + '" ' + NS + tracoK([20, 5, 10, 5], k) + ' class="d2-nivel-l"/>';
    var t = 1.8 * k, rot = esc(nv.nome) + " " + esc(fmtCota(nv.cota != null ? nv.cota : -nv.y));
    function tri(px, py) { return '<path d="M' + n4(px) + " " + n4(py) + "L" + n4(px - t) + " " + n4(py - t * 1.4) + "L" + n4(px + t) + " " + n4(py - t * 1.4) + 'Z" class="d2-nivel-tri"/>'; }
    if (ly.desloc) {
      /* rótulo deslocado: o triângulo vai JUNTO com ele (ponta da chamada), a linha do nível termina na chamada — nenhum símbolo em cima de outro */
      var tx0 = x + 14 * k + t;
      s += '<line x1="' + n4(x + 12 * k) + '" y1="' + n4(nv.y) + '" x2="' + n4(x + 14 * k) + '" y2="' + n4(ly.by - t * 0.7) + '" stroke-width="' + pena.cota + '" ' + NS + ' class="d2-nivel-l"/>';
      s += tri(tx0, ly.by) + txt(tx0 + t + 0.8 * k, ly.by, h, rot, "d2-nivel-tx");
    } else s += tri(x, nv.y) + txt(x + 2.6 * k, ly.by, h, rot, "d2-nivel-tx");
    return '<g class="d2-nivel" data-d2-nivel="' + esc(nv.chave || chaveNivel(nv)) + '">' + s + "</g>";
  }
  /* NÍVEIS NO MODELO DE VISTA PRONTO: a linha de fora a fora, o símbolo e o rótulo do modelo, de um lado ou dos dois. `onde` = { esq, dir }: x onde começa a coluna de rótulos de cada lado.
     Os rótulos de níveis próximos se afastam por igual para cima e para baixo do lugar deles, ligados por uma chamada */
  function empilhar(ys, passo) {
    var G = ys.map(function (y) { return { c: y, n: 1 }; }), i, a, b;
    for (i = 1; i < G.length;) {
      a = G[i - 1]; b = G[i];
      if (b.c - a.c < passo * (a.n + b.n) / 2 - 1e-9) { G.splice(i - 1, 2, { c: (a.c * a.n + b.c * b.n) / (a.n + b.n), n: a.n + b.n }); i = Math.max(1, i - 1); } else i++;
    }
    var out = []; G.forEach(function (g) { for (var j = 0; j < g.n; j++) out.push(g.c + (j - (g.n - 1) / 2) * passo); }); return out;
  }
  function niveisVisual(d, e) { return niveisDaVista(d, e).filter(function (n) { return !n.oculto; }).map(function (n) { return { n: n, p: { nome: n.nome, cota: fmtCota(n.cota) } }; }); }
  function larguraNiveis(d, e) { var B = motorVisual(), w = 0; if (e.niveis && !d.detalhe) niveisVisual(d, e).forEach(function (q) { w = Math.max(w, B.nivel(VIS, q.p, "dir").larg); }); return w; }
  function svgNiveisVisual(d, e, onde) {
    var k = e.escala / 1000, B = motorVisual(), N = VIS.nivel, L = niveisVisual(d, e), s = L.map(function () { return ""; }), ref; if (!L.length) return "";
    ref = B.nivel(VIS, L[0].p, "dir");
    var by = empilhar(L.map(function (q) { return q.n.y; }), (ref.alto + ref.baixo + 0.7) * k), lados = N.lados === 2 ? ["esq", "dir"] : ["dir"], wl = ' data-mm="' + N.pena + '" stroke-width="' + n4(N.pena * PX_MM) + '" ' + NS;
    L.forEach(function (q, i) {
      s[i] += '<line x1="' + n4(onde.esq) + '" y1="' + n4(q.n.y) + '" x2="' + n4(onde.dir) + '" y2="' + n4(q.n.y) + '"' + wl + tracoK(N.traco, k) + ' class="d2-nivel-l"/>';
      lados.forEach(function (ld) {
        var sg = ld === "esq" ? -1 : 1, x = onde[ld], x1 = x + sg * 4 * k;
        s[i] += '<line x1="' + n4(x) + '" y1="' + n4(q.n.y) + '" x2="' + n4(x1) + '" y2="' + n4(by[i]) + '"' + wl + ' class="d2-nivel-l"/>' +
          svgPecas(B.nivel(VIS, q.p, ld).pecas, function (a, b) { return [x1 + a * k, by[i] + b * k]; }, k, { t: "d2-nivel-tx", p: "d2-nivel-tri", o: "d2-nivel-tri", l: "d2-nivel-l" });
      });
      s[i] = '<g class="d2-nivel" data-d2-nivel="' + esc(q.n.chave) + '">' + s[i] + "</g>";
    });
    return s.join("");
  }
  /* o CORTE CRUZADO visto dentro do corte (d.cortesCruzados, js/bim2dui.js): a linha em pé com a marca do modelo em cima e o pé embaixo */
  function svgCortesCruzados(lista, cx, e) {
    var k = e.escala / 1000, B = motorVisual(), S = VIS.secao, y0 = cx.y0 - 9 * k, y1 = cx.y1 + 3 * k;
    return lista.map(function (m) {
      var g = '<line x1="' + n4(m.x) + '" y1="' + n4(y0) + '" x2="' + n4(m.x) + '" y2="' + n4(y1) + '" data-mm="' + n4(S.pena * 0.7) + '" stroke-width="' + n4(S.pena * 0.7 * PX_MM) + '" ' + NS + tracoK(S.traco, k) + ' class="d2-eixo" style="stroke:' + S.cor + '"/>';
      [[y0, -1, "ini"], [y1, 1, "fim"]].forEach(function (q) { g += svgPecas(B.secao(VIS, m, q[2]), function (x, y) { return [m.x + m.olha * y * k, q[0] + q[1] * x * k]; }, k, { t: "d2-marca-tx", o: "d2-marca-circ", p: "d2-marca-seta", l: "d2-eixo" }); });
      return '<g class="d2-marca" data-d2-corte="' + esc(m.id) + '">' + g + "</g>";
    }).join("");
  }
  /* o nome do cômodo e o nível do piso escritos dentro do corte (d.comodosCorte: [{ nome, x0, x1, y, cota }]) */
  function svgComodosCorte(lista, e) {
    var k = e.escala / 1000, B = motorVisual();
    return '<g class="d2-ambientes">' + lista.map(function (a) {
      var P = B.pisoNoCorte(VIS, a.nome, fmtCota(a.cota)), w = 0; P.forEach(function (q) { if (q.t) w = Math.max(w, B.largura(VIS, q.t, q.h)); });
      if (w * k > a.x1 - a.x0 - 0.1) return "";   /* não cabe entre as paredes: melhor sem o nome do que por cima da parede */
      return svgPecas(P, function (x, y) { return [(a.x0 + a.x1) / 2 + x * k, a.y + y * k]; }, k, { t: "d2-amb-tx" });
    }).join("") + "</g>";
  }
  function svgNiveis(d, cx, e, pena) {
    var k = e.escala / 1000, L = niveisDaVista(d, e).filter(function (n) { return !n.oculto; }), lay = layoutNiveis(L, k, e), s = "";
    L.forEach(function (n, i) { s += svgNivel(n, cx, e, pena, lay[i]); });
    return s;
  }

  /* desenho → SVG. `extra.titulo` = nome da vista. Devolve { svg, caixa, cotas } */
  function svg(d, est, extra) {
    var antV = VIS, antE = ESTREITA, V = fichaVisual(est);
    if (!V) { VIS = null; ESTREITA = 1; try { return svgCorpo(d, est, extra); } finally { VIS = antV; ESTREITA = antE; } }
    /* MODELO DE VISTA PRONTO (js/bimvisual.js): os estilos de objeto, os símbolos e a letra são os do modelo; no fim, o que sobrou com a cor da tela leva a do modelo */
    var B = motorVisual(), x = {}, q; for (q in extra || {}) x[q] = extra[q]; if (x.p6) x.p6 = B.vestirP6(x.p6, V);
    VIS = V; ESTREITA = V.letra.estreita || 1;
    try { var r = svgCorpo(d, est, x); r.svg = B.vestirSvg(r.svg, V).replace(/^<svg /, '<svg data-d2-visual="' + V.id + '" style="--d2-papel:' + V.papel + ";--d2-tinta:" + V.tinta + ";--d2-fraco:" + V.tinta + ";--d2-meiotom:" + V.meio + ";--d2-hach:" + V.tinta + ";--d2-divisa:" + V.tinta + ";--d2-acima:" + V.meio + ";--d2-t-piso:" + V.meio + '" '); return r; }
    finally { VIS = antV; ESTREITA = antE; }
  }
  function svgCorpo(d, est, extra) {
    var e = normEstilo(est), pena = PENAS[e.pena], k = e.escala / 1000, EVs = evDe(e);
    if (VIS) { var pC = n4(VIS.cota.pena * PX_MM); pena = { rotulo: pena.rotulo, corte: pena.corte, vista: PX_FINA, cota: pC, marca: n4(Math.max(VIS.cota.pena * 1.6, 0.18) * PX_MM) }; d = dadosVisual(d, e); }
    if (EVs.cota) {   /* COTAS DO CADERNO: vermelho, linha fina, tique inclinado, texto em cm (sem unidade) acima da linha */
      e.corCotas = COR_COTA_CAD; e.unidade = "cm"; e.casas = 0; e.textoCota = mmL(e, 1.8); e.marcaCota = "obliquo";
      pena = { rotulo: pena.rotulo, corte: pena.corte, vista: pena.vista, cota: PX_FINA, marca: PX_FINA };
    }
    /* d.area: a folha em branco do projeto que ainda não tem peça (js/bim2dui.js `_vazio`, 20/10/2026) */
    var cx = caixa(d) || (d.area && d.area.x1 > d.area.x0 && d.area.y1 > d.area.y0 ? { x0: d.area.x0, y0: d.area.y0, x1: d.area.x1, y1: d.area.y1 } : null) || { x0: 0, y0: 0, x1: 1, y1: 1 };
    var lugEsq = temMarcaEsq(d, e) ? lugaresEsquadrias(d.esquadrias, d.portas, k, d.cortes, e) : [];
    var cotas = cotasDe(d, e, lugEsq);
    if (VIS && d.tipo === "corte" && d.chao && d.chao.segs && d.chao.segs.length) {   /* o solo do modelo (pontilhado ou cheio) ocupa papel: a cadeia de baixo e a bolha do eixo ficam depois dele */
      var fC = Math.max.apply(null, d.chao.segs.map(function (q) { return Math.max(q[1], q[3]); })) + (/^(pontos|cheio)$/.test(VIS.chao.modelo) ? VIS.chao.prof + 1.5 : 0) * k, dC = fC - cx.y1;
      if (dC > 0) { cotas.forEach(function (c) { if (c.eixo === "h") { c.base += dC; c.linha += dC; } }); cx.y1 = fC; }
    }
    var m = 32 * k;   /* margem de papel para cotas, níveis e marcas */
    /* a cadeia afastada pela marca da janela leva o papel junto: linha + 9 mm (o número e o traço) */
    if (lugEsq.length) cotas.forEach(function (c) { m = Math.max(m, Math.abs(c.linha - c.base) + 9 * k); });
    var conv = e.convencao === "reforma" ? CONV_REFORMA : (e.convencao === "construirDemolir" ? CONV_CD : null);
    var semLeg = !!(conv && (conv.legenda === false || (extra && extra.semLegenda))), convFill = conv ? (conv.novo.hachura ? "url(#d2-hach-n)" : conv.novo.fill) : null;
    var vb = { x: cx.x0 - m, y: cx.y0 - m, w: Math.max((cx.x1 - cx.x0) + 2 * m + (d.tipo === "corte" && e.niveis && !d.detalhe ? 88 * k : 0), conv && !semLeg ? 118 * k : 0), h: (cx.y1 - cx.y0) + 2 * m + (e.titulo ? 10 * k : 0) + (conv && !semLeg ? 22 * k : 0) };
    /* MODELO DE VISTA PRONTO: a coluna de níveis de cada lado nasce depois da última linha de cota daquele lado, e o papel cresce o que ela pede */
    var nivV = null;
    if (VIS && d.tipo === "corte") {
      var wN = larguraNiveis(d, e), eD = cx.x1 + 6 * k, eE = cx.x0 - 6 * k, bB = cx.y1; cotas.forEach(function (c) { if (c.eixo === "v") { eD = Math.max(eD, c.linha + 6 * k); eE = Math.min(eE, c.linha - 6 * k); } else bB = Math.max(bB, c.linha + 4 * k); });
      nivV = { dir: eD, esq: VIS.nivel.lados === 2 ? eE : cx.x0 - 3 * k };
      var dirV = wN ? eD + (6 + wN) * k : eD, esqV = wN && VIS.nivel.lados === 2 ? eE - (6 + wN) * k : cx.x0 - 8 * k, topV = cx.y0 - (VIS.secao.noCorte && d.cortesCruzados && d.cortesCruzados.length ? 22 : 12) * k, baiV = Math.max(bB + 4 * k, cx.y1 + (VIS.chao.modelo === "pontos" || VIS.chao.modelo === "cheio" ? VIS.chao.prof + 5 : 8) * k) + (e.titulo ? 14 * k : 0);
      vb = { x: esqV, y: topV, w: Math.max(dirV - esqV, conv && !semLeg ? 118 * k : 0), h: baiV - topV + (conv && !semLeg ? 22 * k : 0) };
    }
    /* vínculo CAD (DWG/DXF): fica FORA da caixa das cotas (cota mede o modelo),
       mas o papel cresce para ele caber inteiro */
    var cad = d.cad || [], cadPath = "", cadTx = "", norte = null;
    if (cad.length) {
      var q = { x0: vb.x, y0: vb.y, x1: vb.x + vb.w, y1: vb.y + vb.h };
      cad.forEach(function (v) {
        if (v.norte && d.tipo === "planta") { norte = v.norte; return; }   /* o norte é símbolo de papel, desenhado na coluna das legendas (svgNorte) */
        var s = v.seg || [];
        for (var i = 0; i + 3 < s.length; i += 4) {
          cadPath += "M" + n4(s[i]) + " " + n4(s[i + 1]) + "L" + n4(s[i + 2]) + " " + n4(s[i + 3]);
          if (s[i] < q.x0) q.x0 = s[i]; if (s[i] > q.x1) q.x1 = s[i]; if (s[i + 2] < q.x0) q.x0 = s[i + 2]; if (s[i + 2] > q.x1) q.x1 = s[i + 2];
          if (s[i + 1] < q.y0) q.y0 = s[i + 1]; if (s[i + 1] > q.y1) q.y1 = s[i + 1]; if (s[i + 3] < q.y0) q.y0 = s[i + 3]; if (s[i + 3] > q.y1) q.y1 = s[i + 3];
        }
        (v.tx || []).forEach(function (t) {
          /* t[3] = { ux, uy, nx, ny }: o texto acompanha a linha, do lado de fora dela, com a distância em mm de papel (rumo e distância da divisa). ⚠ Antes nascia no meio da linha e saía por cima do muro */
          var g = e.grafico && t[3], hT = mmL(e, 2.2) * k; if (!g) { cadTx += txt(t[0], t[1], hT, esc(t[2]), "d2-cad-tx"); return; }
          if (g.canto) { cadTx += txt(t[0] + g.nx * 4 * k, t[1] + g.ny * 4 * k + (g.ny > 0 ? hT * 0.72 : 0), hT, esc(t[2]), "d2-cad-tx", g.nx < 0 ? "end" : "start"); return; }
          var an = Math.atan2(g.uy, g.ux) * 180 / Math.PI; if (an > 90.001) an -= 180; if (an <= -89.999) an += 180;
          var ra = an * Math.PI / 180, bx = -Math.sin(ra), by = Math.cos(ra), lado = g.nx * bx + g.ny * by > 0 ? 1.2 * k + hT * 0.72 : -1.2 * k;   /* (bx, by) = para baixo da letra */
          cadTx += txt(t[0] + bx * lado, t[1] + by * lado, hT, esc(t[2]), "d2-cad-tx", "middle", n4(an));
        });
      });
      vb = { x: q.x0, y: q.y0, w: q.x1 - q.x0, h: q.y1 - q.y0 };
    }
    /* eixos (B2): o papel cresce para as bolinhas caberem */
    var eixos = d.eixos || [];
    if (eixos.length) {
      var qe = { x0: vb.x, y0: vb.y, x1: vb.x + vb.w, y1: vb.y + vb.h }, Re = 9 * k;
      eixos.forEach(function (ex) {
        (ex.a ? [ex.a, ex.b] : [[ex.x, cx.y0 - 4 * k - 2 * Re]].concat(VIS && VIS.eixo.onde !== "alto" ? [[ex.x, cx.y1 + 34 * k]] : [])).forEach(function (pp) {
          if (pp[0] - Re < qe.x0) qe.x0 = pp[0] - Re; if (pp[0] + Re > qe.x1) qe.x1 = pp[0] + Re;
          if (pp[1] - Re < qe.y0) qe.y0 = pp[1] - Re; if (pp[1] + Re > qe.y1) qe.y1 = pp[1] + Re;
        });
      });
      vb = { x: qe.x0, y: qe.y0, w: qe.x1 - qe.x0, h: qe.y1 - qe.y0 };
    }
    /* P2-D: a LEGENDA do esquema de cores fica à direita do desenho: o papel cresce */
    var amb = (d.tipo === "planta" && d.ambientes) ? d.ambientes : null, leg = amb && amb.legenda && (amb.legenda.itens || []).length ? amb.legenda : null, legX = 0, legY = cx.y0;
    /* NORTE (29/12/2026): a seta era um risco de 2,5 m do modelo, cinza, no mesmo canto da legenda das projeções, e as duas saíam uma por cima da outra. É o primeiro da coluna da
       direita, com tamanho de papel; as legendas descem */
    var norR = 6 * k, norX = cx.x1 + 14 * k + norR, norY = cx.y0 + 6 * k + norR;
    if (norte) {
      legY = norY + norR + 9 * k;
      var qn = { x1: Math.max(vb.x + vb.w, norX + norR + 6 * k), y1: Math.max(vb.y + vb.h, legY) };
      vb = { x: vb.x, y: vb.y, w: qn.x1 - vb.x, h: qn.y1 - vb.y };
    }
    if (leg) {
      legX = cx.x1 + 14 * k;
      var nc = Math.max(String(leg.titulo || "").length, leg.itens.reduce(function (mx, it) { return Math.max(mx, String(it.rotulo || "").length + 6); }, 0));
      var lw = mmL(e, 2.6) * k * 0.62 * nc + 4 * k, lh = 9 * k + leg.itens.length * 6 * k;
      var qx = { x0: vb.x, y0: vb.y, x1: Math.max(vb.x + vb.w, legX + lw), y1: Math.max(vb.y + vb.h, legY + lh) };
      vb = { x: qx.x0, y: qx.y0, w: qx.x1 - qx.x0, h: qx.y1 - qx.y0 };
    }
    /* PROJEÇÕES (17/12/2026): a legenda da laje superior e da cobertura, só com o que existe na vista, embaixo da
       legenda das cores (ou à direita do desenho) — o papel cresce para ela */
    var projL = (d.tipo === "planta" && !(extra && extra.semLegenda)) ? acimaProjPresentes(d.acima) : [], projX = 0, projY = 0;
    if (projL.length) {
      projX = leg ? legX : cx.x1 + 14 * k; projY = legY + (leg ? 9 * k + leg.itens.length * 6 * k + 6 * k : 0);
      var lwP = 10 * k + mmL(e, 2.4) * k * 0.62 * 27, lhP = 9 * k + projL.length * 6 * k;
      var qP = { x0: vb.x, y0: vb.y, x1: Math.max(vb.x + vb.w, projX + lwP), y1: Math.max(vb.y + vb.h, projY + lhP) };
      vb = { x: qP.x0, y: qP.y0, w: qP.x1 - qP.x0, h: qP.y1 - qP.y0 };
    }
    /* P7 (js/bimanot.js): a ANOTAÇÃO da vista (cotas por referência, texto, nuvem, linhas e regiões) — o papel cresce para ela */
    var A7 = d.anotP7 && global.BimAnotP7 ? global.BimAnotP7 : null, qa7 = A7 ? A7.caixa(d.anotP7, e) : null;
    if (qa7) { var x7 = Math.min(vb.x, qa7.x0), y7 = Math.min(vb.y, qa7.y0); vb = { x: x7, y: y7, w: Math.max(vb.x + vb.w, qa7.x1) - x7, h: Math.max(vb.y + vb.h, qa7.y1) - y7 }; }
    /* o título desce quando a cota de baixo passa por onde ele ficaria (a elevação que já nasce cotada saía com a linha da cota total riscando o nome) */
    var tyV = nivV ? vb.y + vb.h - 7 * k : cx.y1 + m * 0.62 + 6 * k;
    if (e.titulo && extra && extra.titulo && qa7 && d.tipo === "corte" && qa7.y1 > tyV - 5 * k) { tyV = qa7.y1 + 7 * k; vb = { x: vb.x, y: vb.y, w: vb.w, h: Math.max(vb.h, tyV + 8 * k - vb.y) }; }
    if (d.marcasP6 && d.marcasP6.length) vb = p6Caixa(d.marcasP6, vb, k);   /* P6: o papel cresce para as marcas de elevação */
    var blocos = (!conv && d.tipo === "planta" && d.blocos) ? svgBlocos(d.blocos, e, pena, d.blocosX) : null;
    /* na folha o título da vista é da prancha (titulo = false): a legenda da tela ganha uma linha embaixo do desenho */
    var telas = !conv && d.tipo === "planta" && d.telas && d.telas.length ? d.telas : null, telaY = null;
    if (telas && !(e.titulo && extra && extra.titulo)) { telaY = vb.y + vb.h + 3 * k; vb = { x: vb.x, y: vb.y, w: Math.max(vb.w, cx.x0 + (e.letraMin ? 8 + 27 * 0.72 * e.letraMin : 80) * k - vb.x), h: vb.h + 5 * k }; }
    if (blocos && blocos.caixa) {
      var bx = blocos.caixa, x8 = Math.min(vb.x, bx.x0 - 3 * k), y8 = Math.min(vb.y, bx.y0 - 3 * k);
      vb = { x: x8, y: y8, w: Math.max(vb.x + vb.w, bx.x1 + 3 * k) - x8, h: Math.max(vb.y + vb.h, bx.y1 + 3 * k) - y8 };
    }
    /* ALVENARIA COMO NO CADERNO DE MONTAGEM (js/alvcorte.js): a parede de frente entra DEBAIXO do corte; a cortada, por cima dele; a legenda numa faixa embaixo */
    var AlvC = !conv && d.tipo === "corte" && d.alvMontagem && d.alvMontagem.ok ? global.AlvCorte : null, alvM = AlvC ? AlvC.svg(d.alvMontagem, { k: k, px: PX_MM, ns: NS }) : null, alvL = null;
    if (alvM && !(extra && extra.semLegenda)) { alvL = AlvC.legenda(d.alvMontagem, { k: k, px: PX_MM, ns: NS, x: cx.x0, y: vb.y + vb.h + 1 * k, w: cx.x1 - cx.x0 }); vb = { x: vb.x, y: vb.y, w: Math.max(vb.w, cx.x0 + alvL.w - vb.x), h: vb.h + alvL.h + 3 * k }; }
    var p = [];
    /* P6 — GANCHO: com `extra.p6` (js/bimmodelovista.js) o corpo do desenho sai pelos
       ESTILOS DE OBJETO RA (pena em mm por categoria, padrão de linha, preenchimento por
       material, meio-tom); sem ele, o desenho de sempre */
    var p6 = extra && extra.p6 ? p6Corpo(d, e, extra.p6, alvM ? alvM.frente : "") : null;
    p.push('<svg xmlns="http://www.w3.org/2000/svg" class="d2-svg" data-d2-tipo="' + esc(d.tipo) + '" viewBox="' + n4(vb.x) + " " + n4(vb.y) + " " + n4(vb.w) + " " + n4(vb.h) + '" preserveAspectRatio="xMidYMid meet"' + (p6 ? ' data-d2-p6="1"' : "") + ">");
    p.push("<defs>" +
      '<pattern id="d2-hach" patternUnits="userSpaceOnUse" width="' + n4(1.6 * k) + '" height="' + n4(1.6 * k) + '" patternTransform="rotate(45)">' +
      '<line x1="0" y1="0" x2="0" y2="' + n4(1.6 * k) + '" stroke="#1a1a1a" stroke-width="' + n4(0.18 * k) + '"/></pattern>' +
      (EVs.cam ? '<pattern id="d2-hach-ex" patternUnits="userSpaceOnUse" width="' + n4(1.6 * k) + '" height="' + n4(1.6 * k) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + n4(1.6 * k) + '" stroke="' + COR_HACH_EX + '" stroke-width="' + n4(0.25 * k) + '"/></pattern>' : "") +
      (conv && conv.pisoHachura ? '<pattern id="d2-hach-piso" patternUnits="userSpaceOnUse" width="' + n4(2 * k) + '" height="' + n4(2 * k) + '" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="' + n4(2 * k) + '" stroke="' + conv.pisoHachura + '" stroke-width="' + n4(0.25 * k) + '"/></pattern>' : "") +
      (conv && conv.novo.hachura ? '<pattern id="d2-hach-n" patternUnits="userSpaceOnUse" width="' + n4(1.6 * k) + '" height="' + n4(1.6 * k) + '" patternTransform="rotate(45)"><rect width="' + n4(1.6 * k) + '" height="' + n4(1.6 * k) + '" fill="' + conv.novo.fill + '"/><line x1="0" y1="0" x2="0" y2="' + n4(1.6 * k) + '" stroke="' + conv.novo.hachura + '" stroke-width="' + n4(0.22 * k) + '"/></pattern>' : "") +
      (e.preenchimento === "cruzada" || e.preenchimento === "concreto" || e.preenchimento === "tijolo" ? defPreenchimento(e.preenchimento, k) : "") +
      defsPF(e, k) +
      (VIS && VIS.chao.modelo === "pontos" ? '<pattern id="d2-hach-vp" patternUnits="userSpaceOnUse" width="' + n4(1.3 * k) + '" height="' + n4(1.3 * k) + '"><circle cx="' + n4(0.33 * k) + '" cy="' + n4(0.33 * k) + '" r="' + n4(0.13 * k) + '" fill="' + VIS.chao.cor + '"/><circle cx="' + n4(0.98 * k) + '" cy="' + n4(0.98 * k) + '" r="' + n4(0.13 * k) + '" fill="' + VIS.chao.cor + '"/></pattern>' : "") +
      (p6 ? p6.defs : "") + "</defs>");
    p.push('<rect x="' + n4(vb.x) + '" y="' + n4(vb.y) + '" width="' + n4(vb.w) + '" height="' + n4(vb.h) + '" class="d2-papel"/>');
    if (VIS) { if (d.chao && d.tipo === "corte") p.push(svgChaoCorpo(d.chao, e)); if (d.fundoImg) p.push(svgFundo(d.fundoImg)); }
    /* 0) vínculo CAD — por baixo de tudo, em meio-tom */
    if (cadPath) p.push('<g class="d2-cad"><path d="' + cadPath + '" class="d2-cad-l" stroke-width="' + n4(pena.vista * 0.8) + '" ' + NS + "/>" + cadTx + "</g>");
    /* 0b) P2-D: a COR de cada ambiente (esquema de cores) — por baixo das linhas */
    if (amb) p.push(svgAmbCores(amb));
    /* 0b') PAGINAÇÃO NO MODELO (js/bimpaginacaoui.js): as peças do piso, os recortes
       destacados e o ponto de partida; a indicação do revestimento nas faces. Por baixo
       das paredes cortadas (o recorte encosta na face, nunca passa por cima dela) */
    if (amb && amb.paginacao) p.push(svgPaginacao(amb.paginacao, e, pena));
    /* 0c) ACIMA DO CORTE (14/10/2026): a projeção tracejada das peças acima do plano, por BAIXO do
       que é visto e do que é cortado (a parede cortada sob a viga ganha do tracejado) */
    if (d.tipo === "planta" && d.subj) p.push(svgSubj(d.subj));   /* SUBJACENTE (js/bimmodelovista.js, C7): outro nível por baixo, em meio-tom */
    /* onde cai cada marca de porta e janela: uma conta só, para a marca, para o texto da projeção e para a etiqueta do ambiente */
    if (d.tipo === "planta" && d.acima && d.acima.length) p.push(svgAcima(d.acima, e, pena, d.acimaRotulo, extra && extra.p6 ? extra.p6 : null, caixasDasMarcas(d.esquadrias, lugEsq)));
    if (p6) p.push(p6.corpo); else {   /* P6: 1) e 2) pelos estilos de objeto RA */
    /* 1) o que se VÊ além do corte — pena fina, por baixo */
    var lin = "", porCat = !!(extra && extra.porCategoria);
    if (porCat) {
      /* PENAS POR CATEGORIA no caminho comum (sem a prévia P6): um <path> por chave de estilo, com data-cat — o MESMO desenho; só a marca para BimFolhaUI.penasArq */
      var gLc = {}, ordLc = [];
      (d.linhas || []).forEach(function (l, i) { var kc = (d.linhasK && d.linhasK[i]) || "_"; if (!(kc in gLc)) { gLc[kc] = ""; ordLc.push(kc); } gLc[kc] += "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); });
      ordLc.forEach(function (kc) { p.push('<path d="' + gLc[kc] + '" class="d2-vista" data-cat="' + esc(kc) + '" stroke-width="' + pena.vista + '" ' + NS + "/>"); });
    } else {
      (d.linhas || []).forEach(function (l) { lin += "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); });
      if (lin) p.push('<path d="' + lin + '" class="d2-vista" stroke-width="' + pena.vista + '" ' + NS + "/>");
    }
    if (alvM && alvM.frente) p.push(alvM.frente);
    /* 2) o que é CORTADO — preenchimento + contorno na pena grossa */
    var fill = fillCorte(e.preenchimento), pfS = !conv && !e.corteForcado && !EVs.cam ? paredeFolha(e, "alvenaria") : null; if (pfS) fill = fillPF(pfS);
    var fechados = "", abertos = "", fase = {}, porCatC = {}, soCheio = "";
    (d.cortes || []).forEach(function (c) {
      if (c.fase) { var q = fase[c.fase] || (fase[c.fase] = { f: "", a: "" }); if (c.fechado) { if (c.semContorno) q.s = (q.s || "") + caminho(c.pts, true); else q.f += caminho(c.pts, true); } else q.a += caminho(c.pts, false); return; }   /* P10 */
      /* ⚠ O TRAÇO NÃO CORRE NA BORDA DO RECORTE (25/12/2026): o pedaço recortado (semContorno, js/bimmodelovista.js recortar) já traz os
         lados dele em separado; aqui ele só preenche. Fechado na pena do corte, a peça parecia terminar onde a vista termina */
      if (c.fechado && c.semContorno && !porCat) { soCheio += caminho(c.pts, true); return; }
      if (c.fechado) fechados += caminho(c.pts, true, c.arcos); else abertos += caminho(c.pts, false, c.arcos);   /* CURVA: c.arcos */
      if (porCat) { var kk = c.k || "_"; var q2 = porCatC[kk] || (porCatC[kk] = { f: "", a: "" }); if (c.fechado && c.semContorno) q2.s = (q2.s || "") + caminho(c.pts, true); else if (c.fechado) q2.f += caminho(c.pts, true, c.arcos); else q2.a += caminho(c.pts, false, c.arcos); }
    });
    /* CONVENÇÃO DE REFORMA: o que não tem fase marcada é a CONSTRUIR (a fase de agora) — vermelho com hachura; style inline vence a classe */
    var stN = conv ? ' style="stroke:' + conv.novo.cor + '"' : "";
    if (porCat) {
      Object.keys(porCatC).forEach(function (kc) {
        var q2 = porCatC[kc], dc = ' data-cat="' + esc(kc) + '"';
        if (q2.s) p.push('<path d="' + q2.s + '" fill="' + (conv ? convFill : fill) + '" fill-rule="evenodd" class="d2-corte' + (conv ? " d2-corte-novo" : "") + '"' + dc + ' stroke-opacity="0"' + stN + ' stroke-width="' + pena.corte + '" ' + NS + "/>");
        if (q2.f) p.push('<path d="' + q2.f + '" fill="' + (conv ? convFill : fill) + '" fill-rule="evenodd" class="d2-corte' + (conv ? " d2-corte-novo" : "") + '"' + dc + stN + ' stroke-width="' + pena.corte + '" ' + NS + "/>");
        if (q2.a) p.push('<path d="' + q2.a + '" fill="none" class="d2-corte' + (conv ? " d2-corte-novo" : "") + '"' + dc + stN + ' stroke-width="' + pena.corte + '" ' + NS + "/>");
      });
    } else {
      if (soCheio) p.push('<path d="' + soCheio + '" fill="' + (conv ? convFill : fill) + '" fill-rule="evenodd" class="d2-corte' + (conv ? " d2-corte-novo" : "") + '" stroke-opacity="0"' + stN + ' stroke-width="' + pena.corte + '" ' + NS + "/>");
      if (fechados) p.push('<path d="' + fechados + '" fill="' + (conv ? convFill : fill) + '" fill-rule="evenodd" class="d2-corte' + (conv ? " d2-corte-novo" : "") + '"' + stN + ' stroke-width="' + pena.corte + '" ' + NS + "/>");
      if (abertos) p.push('<path d="' + abertos + '" fill="none" class="d2-corte' + (conv ? " d2-corte-novo" : "") + '"' + stN + ' stroke-width="' + pena.corte + '" ' + NS + "/>");
    }
    }
    /* CONVENÇÃO DE REFORMA com os estilos de objeto (P6): o que é a construir é repintado em vermelho com hachura por cima do corpo */
    if (conv && p6) {
      var fN = "", aN = "", sN = "";
      /* a convenção pinta o que se CONSTRÓI (parede, pilar, laje, esquadria, telhado…): móvel, louça e equipamento novos seguem o desenho normal */
      fase = {};   /* ⚠ com os estilos de objeto o existente e o a demolir nunca chegavam ao svgFases: saíam na pena normal, sem a cor da convenção (02/12/2026) */
      (d.cortes || []).forEach(function (c) {
        var ck = extra.p6.estilos && c.k ? extra.p6.estilos[c.k] : null; if (ck && (ck.visivel === false || ck.oculto)) return;
        var constroi = RE_CONSTROI.test(String(c.t || c.ifc || "IFCWALL"));
        var soF = c.fechado && c.semContorno;   /* pedaço recortado: os lados vêm em separado */
        if (c.fase) { var qf = fase[c.fase] || (fase[c.fase] = { f: "", a: "" }); if (soF) { if (constroi) qf.s = (qf.s || "") + caminho(c.pts, true); } else if (c.fechado && constroi) qf.f += caminho(c.pts, true, c.arcos); else qf.a += caminho(c.pts, !!c.fechado, c.arcos); return; }
        if (!constroi) return; if (soF) sN += caminho(c.pts, true); else if (c.fechado) fN += caminho(c.pts, true, c.arcos); else aN += caminho(c.pts, false, c.arcos); });
      if (sN) p.push('<path d="' + sN + '" fill="' + convFill + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" stroke-opacity="0" style="stroke:' + conv.novo.cor + '" stroke-width="' + pena.corte + '" ' + NS + "/>");
      if (fN) p.push('<path d="' + fN + '" fill="' + convFill + '" fill-rule="evenodd" class="d2-corte d2-corte-novo" style="stroke:' + conv.novo.cor + '" stroke-width="' + pena.corte + '" ' + NS + "/>");
      if (aN) p.push('<path d="' + aN + '" fill="none" class="d2-corte d2-corte-novo" style="stroke:' + conv.novo.cor + '" stroke-width="' + pena.corte + '" ' + NS + "/>");
    }
    /* 2a) P10 (js/bimfases.js): GRÁFICOS DE FASE — o existente em meio-tom (cinza, preenchimento claro),
       o demolido TRACEJADO e sem preenchimento, o temporário em traço-ponto */
    p.push(svgFases(fase, d.linhasFase, pena, k, conv));
    if (conv && !semLeg) p.push(svgLegendaReforma(conv, vb, k, pena, e));
    /* 2a') PORTA (js/simboloporta.js): a folha aberta a 90° (pena média) e o arco do giro (pena fina) */
    if (d.portas && d.portas.length) p.push(svgPortas(d.portas, e, pena, extra && extra.p6 ? extra.p6 : null));
    /* 2a'') WOOD FRAME: camadas e montantes das paredes de quadro de madeira, por cima do corte (o nível de detalhe da vista decide) */
    if (!conv && d.tipo === "planta" && d.wf && d.wf.length) p.push((d.wfFundo ? '<g opacity="0.32">' : "") + svgWoodFrame(d.wf, e, pena, extra && extra.p6 && extra.p6.nivelDetalhe ? extra.p6.nivelDetalhe : "alto", extra && extra.p6 && extra.p6.penas) + (d.wfFundo ? "</g>" : ""));
    /* 2a-bis) BLOCOS NA PLANTA: por cima das camadas; a instalação (p6.cima) volta por cima dos blocos — o tubo tem de continuar legível */
    if (blocos) p.push(blocos.svg);
    if (telas) p.push(svgTelas(telas, pena) + (telaY != null ? telaLegenda(cx.x0, telaY, k, pena, e) : ""));
    if (alvM && alvM.corte) p.push(alvM.corte);
    if (alvL) p.push(alvL.svg);
    if (p6 && p6.cima) p.push('<g class="d2-p6 d2-p6-cima">' + p6.cima + "</g>");
    /* 2b) INSTALAÇÕES (B5, js/biminst.js planta): o eixo de cada trecho na cor do
       sistema (acima do corte, tracejado), prumadas, conexões e peças, e o
       rótulo (sistema, DN, inclinação). Pena da vista; a cor é o que separa. */
    if (!p6 && d.instImagens) p.push(svgInstImagens(d.instImagens, d.instClip));   /* PARIDADE: a vista da cena (Alto) */
    if (d.inst) p.push(svgInst(d.inst, k, pena, e));
    if (d.eleRef && d.eleRef.itens && d.eleRef.itens.length) p.push(svgEleRef(d.eleRef, k, e));   /* a planta elétrica como na prancha, por cima do modelo */
    if (d.detalhe) p.push(svgDetalhe(d.detalhe, k, extra && extra.p6 ? extra.p6.penas : null));   /* DETALHE: por cima do modelo, por baixo das chamadas */
    if (A7) p.push(A7.svg(d.anotP7, e, pena, "fundo"));   /* P7: região preenchida e mascaramento, por cima do modelo */
    /* 3) anotação */
    if (d.chao && d.tipo === "corte") p.push(svgChao(d.chao, e, pena));
    if (d.tipo === "corte" && e.niveis && !d.detalhe) { var sNv = nivV ? svgNiveisVisual(d, e, nivV) : svgNiveis(d, cx, e, pena); if (sNv) p.push(sNv); }
    if (VIS && d.tipo === "corte" && !d.detalhe) { if (VIS.secao.noCorte && d.cortesCruzados && d.cortesCruzados.length) p.push(svgCortesCruzados(d.cortesCruzados, cx, e)); if (VIS.ambiente.noCorte && d.comodosCorte && d.comodosCorte.length) p.push(svgComodosCorte(d.comodosCorte, e)); }
    if (d.tipo === "planta" && e.marcasCorte) (d.marcas || []).forEach(function (mc) { p.push(svgMarcaCorte(mc, e, pena, cotas)); });
    if (d.tipo === "planta" && d.caimentos && d.caimentos.length && e.caimentoTelha !== false) p.push(svgCaimentos(d.caimentos, e, pena));   /* PLANTA DE COBERTURA: seta de caimento + % + tipo de telha */
    if (lugEsq.length) p.push(svgMarcasEsquadrias(d.esquadrias, e, pena, lugEsq));   /* marca P01/J01 + medidas em cm */
    if (d.marcasP6 && d.marcasP6.length) p.push(p6Marcas(d.marcasP6, e, pena));   /* P6: elevação, chamada de detalhe, recorte */
    eixos.forEach(function (ex) { p.push(svgEixo(ex, cx, e, pena)); });
    /* P8 (junção 18/10/2026): o lugar novo do número da cota curta só com a prévia ?previa=hidro (sem BimPrevia — Node,
       testes — vale o novo); sem a prévia, o SVG do master (null = svgCota sem ocupação) */
    var semPrevia = false; try { semPrevia = !!(global.BimPrevia && typeof global.BimPrevia.hidro === "function" && !global.BimPrevia.hidro()); } catch (eP8) { semPrevia = false; }
    var ocupCota = semPrevia ? null : {};   /* os números já postos em cada linha de cota (cota curta não põe número em cima de outro) */
    /* as compridas primeiro (o número delas fica dentro e ocupa o meio); as curtas procuram lugar depois */
    /* JUNÇÃO 18/10/2026: o LUGAR do número é decidido nessa ordem, mas o SVG sai na ordem de sempre — a folha sem colisão
       fica byte a byte igual à do master (tools/test-traco-tela.js) */
    var svgCotas = new Array(cotas.length);
    cotas.map(function (c, i) { return { c: c, i: i }; }).sort(function (x, y) { return Math.abs(y.c.b - y.c.a) - Math.abs(x.c.b - x.c.a) || x.i - y.i; })
      .forEach(function (o) { svgCotas[o.i] = svgCota(o.c, e, pena, ocupCota); });
    svgCotas.forEach(function (s) { p.push(s); });
    if (d.tipo === "planta" && e.cotas) (d.cotasModelo || []).forEach(function (c) { p.push(svgCotaAlinhada(c, e, pena)); });
    /* P2-D: identificador de ambiente (nome; número · área) e a legenda do esquema de cores */
    obstEsq = EVs.etq ? lugEsq.map(function (L, i) { return { L: L, texto: d.esquadrias[i].texto }; }) : [];   /* as marcas de porta/janela (P01, J01…) também são obstáculo da etiqueta do caderno */
    if (amb) p.push(svgAmbTags(amb, e, pena, d, lugEsq));
    if (amb && EVs.etq && amb.acab && amb.acab.length) p.push(svgAcabTri(amb.acab, e, pena));   /* triângulo do revestimento em cada face de parede */
    if (norte) p.push(svgNorte(norte, norX, norY, norR, k, pena, e));
    if (leg) p.push(svgAmbLegenda(leg, legX, legY, k, pena, e));
    if (projL.length) p.push(svgProjLegenda(projL, projX, projY, k, pena, e));
    if (A7) p.push(A7.svg(d.anotP7, e, pena, "frente"));   /* P7: cotas, textos, símbolos, nuvens, linhas, componentes, legenda */
    /* P5 (js/bimanot.js): identificadores e o que as próximas partes da anotação puserem (d.anotacao) */
    if (d.tipo === "planta" && d.anotacao) {
      var AN5 = global.BimAnot || (typeof require === "function" ? (function () { try { return require("./bimanot.js"); } catch (eR) { return null; } })() : null);
      if (AN5 && AN5.svgPlanta) p.push(AN5.svgPlanta(d.anotacao, e, pena));
    }
    if (e.titulo && extra && extra.titulo && VIS) {
      var tV = motorVisual().titulo(VIS, extra.titulo, "ESC 1:" + e.escala, (cx.x1 - cx.x0) / k);
      p.push('<g class="d2-titulo">' + svgPecas(tV.pecas, function (x, y) { return [cx.x0 + x * k, tyV + y * k]; }, k, { t: "d2-tit-tx", l: "d2-tit-l" }) + (telas ? telaLegenda(cx.x0 + 20 * k, tyV + 4.6 * k, k, pena, e) : "") + "</g>");
    } else if (e.titulo && extra && extra.titulo) {
      var ty = tyV;
      p.push('<g class="d2-titulo">' + txt(cx.x0, ty, mmL(e, 3.4) * k, esc(String(extra.titulo).toUpperCase()), "d2-tit-tx") +
        '<line x1="' + n4(cx.x0) + '" y1="' + n4(ty + 1.2 * k) + '" x2="' + n4(cx.x0 + Math.max(40 * k, (cx.x1 - cx.x0) * 0.4)) + '" y2="' + n4(ty + 1.2 * k) + '" stroke-width="' + pena.corte + '" ' + NS + ' class="d2-tit-l"/>' +
        txt(cx.x0, ty + 4.6 * k, mmL(e, 2.4) * k, "ESC 1:" + e.escala, "d2-tit-esc") +
        /* na folha impressa não há dica do mouse: a cor da tela se explica ao lado da escala */
        (telas ? telaLegenda(cx.x0 + 20 * k, ty + 4.6 * k, k, pena, e) : "") + "</g>");
    }
    p.push("</svg>");
    return { svg: p.join(""), caixa: cx, vb: vb, cotas: cotas, estilo: e };
  }

  /* ---------------------------------------------------- BLOCOS NA PLANTA (js/alvplanta.js)
   * d.blocos = [{ id, f1: {fundos, blocos:[{tipo, pts, alveolos:[{pts}]}]}, f2 }]. Massa em cinza claro, alvéolo vazio, peça cortada em cor;
   * com as duas fiadas, a 2ª vai só em linha tracejada azul por cima. ⚠ As cores passam por var(--d2-papel/--d2-tinta) com o valor do
   * papel como reserva: a tela escura acompanha o tema sem CSS novo, e a folha/PDF sai preto no branco. */
  function svgBlocos(lista, e, pena, extras) {
    var AP = global.AlvPlanta;
    if (!AP && typeof require === "function") { try { AP = require("./alvplanta.js"); } catch (eA) {} }
    if (!AP) return { svg: "", caixa: null };
    var k = e.escala / 1000, x = extras || {};
    var r = AP.svgCorpo(lista, x.graute, { k: k, fina: n4(pena.vista * 0.6), pena: pena.vista, ns: NS, cotas: x.cotas, legenda: x.legenda,
      traco: function (mm) { return tracoK(mm, k); } });
    return { svg: '<g class="d2-bloco-planta">' + r.svg + "</g>", caixa: r.caixa };
  }

  /* TELA DE AMARRAÇÃO (js/alvtela.js): a faixa da tela sobre a planta comum. d.telas = [{ id, motivo, pts }]. Não pega clique: embaixo está a parede. */
  function telaLegenda(x, y, k, pena, e) {
    return '<path class="d2-tela-leg" d="M' + n4(x) + " " + n4(y - 1.7 * k) + "h" + n4(6 * k) + "v" + n4(1.6 * k) + "h" + n4(-6 * k) + 'z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + pena.vista + '" ' + NS + "/>" +
      txt(x + 7.5 * k, y, mmL(e, 2.4) * k, "TELA DE AMARRAÇÃO NA JUNTA", "d2-tit-esc");
  }
  function svgTelas(lista, pena) {
    return '<g class="d2-telas" style="pointer-events:none">' + lista.map(function (t) {
      return '<path class="d2-tela" data-tela="' + esc(t.id) + '" d="M' + t.pts.map(function (q) { return n4(q[0]) + " " + n4(q[1]); }).join("L") + 'Z" fill="#B0127B" fill-opacity="0.45" stroke="#B0127B" stroke-width="' + pena.vista + '" ' + NS + "/>";
    }).join("") + "</g>";
  }

  /* ---------------------------------------------------- WOOD FRAME (20/11/2026)
   * d.wf = [{ id, itens:[{k:"camada"|"linha"|"montante", hach, pts|a,b}], cotas:[{a,b,texto}], n:[nx,nz], metade }], tudo em coordenadas de
   * TELA (m), vindo do js/woodframequadro.js (planta). O NÍVEL DE DETALHE da vista decide o que sai (extra.p6.nivelDetalhe):
   *   alto ("Fino")  camadas com a hachura e a espessura reais + os montantes cortados (38×89 na posição exata) + a cota do espaçamento;
   *   medio          só as camadas (o quadro vira o miolo de lã);
   *   baixo          nada além do contorno da parede (o corte de sempre).
   * Na folha e no PDF sai o mesmo SVG (as hachuras são <pattern> do próprio desenho; as linhas levam data-traco em mm de papel). */
  function defsWoodFrame(k) {
    function q(v) { return n4(v * k); }
    var st = '#1a1a1a';
    return '<defs>' +
      /* OSB: fiapos curtos em várias direções */
      '<pattern id="d2-wf-osb" patternUnits="userSpaceOnUse" width="' + q(2.6) + '" height="' + q(2.6) + '"><rect width="' + q(2.6) + '" height="' + q(2.6) + '" fill="#fff"/><path d="M' + q(0.2) + ' ' + q(0.6) + 'L' + q(1.4) + ' ' + q(0.2) + 'M' + q(1.5) + ' ' + q(1.9) + 'L' + q(2.5) + ' ' + q(1.1) + 'M' + q(0.3) + ' ' + q(2.4) + 'L' + q(1.0) + ' ' + q(1.6) + '" stroke="' + st + '" stroke-width="' + q(0.16) + '" fill="none"/></pattern>' +
      /* lã: onda */
      '<pattern id="d2-wf-la" patternUnits="userSpaceOnUse" width="' + q(3) + '" height="' + q(2.4) + '"><rect width="' + q(3) + '" height="' + q(2.4) + '" fill="#fff"/><path d="M0 ' + q(1.2) + 'Q' + q(0.75) + ' ' + q(0.1) + ' ' + q(1.5) + ' ' + q(1.2) + 'T' + q(3) + ' ' + q(1.2) + '" stroke="' + st + '" stroke-width="' + q(0.14) + '" fill="none"/></pattern>' +
      /* gesso: pontos */
      '<pattern id="d2-wf-gesso" patternUnits="userSpaceOnUse" width="' + q(1.4) + '" height="' + q(1.4) + '"><rect width="' + q(1.4) + '" height="' + q(1.4) + '" fill="#fff"/><circle cx="' + q(0.35) + '" cy="' + q(0.35) + '" r="' + q(0.13) + '" fill="' + st + '"/><circle cx="' + q(1.05) + '" cy="' + q(1.05) + '" r="' + q(0.13) + '" fill="' + st + '"/></pattern>' +
      /* placa cimentícia / siding: diagonal cerrada */
      '<pattern id="d2-wf-cimenticia" patternUnits="userSpaceOnUse" width="' + q(1.1) + '" height="' + q(1.1) + '" patternTransform="rotate(45)"><rect width="' + q(1.1) + '" height="' + q(1.1) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + q(1.1) + '" stroke="' + st + '" stroke-width="' + q(0.16) + '"/></pattern>' +
      /* ripa da câmara: vertical */
      '<pattern id="d2-wf-ripa" patternUnits="userSpaceOnUse" width="' + q(1.6) + '" height="' + q(1.6) + '"><rect width="' + q(1.6) + '" height="' + q(1.6) + '" fill="#fff"/><line x1="' + q(0.4) + '" y1="0" x2="' + q(0.4) + '" y2="' + q(1.6) + '" stroke="' + st + '" stroke-width="' + q(0.14) + '"/></pattern>' +
      /* madeira cortada (montante, guia, verga): as duas diagonais */
      '<pattern id="d2-wf-madeira" patternUnits="userSpaceOnUse" width="' + q(2.2) + '" height="' + q(2.2) + '" patternTransform="rotate(45)"><rect width="' + q(2.2) + '" height="' + q(2.2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + q(2.2) + '" stroke="' + st + '" stroke-width="' + q(0.16) + '"/><line x1="0" y1="' + q(1.1) + '" x2="' + q(2.2) + '" y2="' + q(1.1) + '" stroke="' + st + '" stroke-width="' + q(0.16) + '"/></pattern>' +
      /* PAREDE EM CAMADAS (js/paredecamadas.js, 29/11/2026) — as hachuras de alvenaria e revestimento, na convenção de desenho de arquitetura:
         alvenaria (tijolo/bloco cerâmico) = diagonal a 45°; bloco de concreto = diagonal + ponto; concreto = pontos e triângulos; argamassa
         (chapisco, emboço, reboco) = pontilhado fino; revestimento cerâmico = cinza cheio; aço (perfil do drywall/steel frame) = preto cheio
         (o perfil tem 0,5–0,95 mm: na escala só existe como linha cheia); EPS = pontos esparsos; concreto celular = bolhas. */
      '<pattern id="d2-wf-alvenaria" patternUnits="userSpaceOnUse" width="' + q(1.5) + '" height="' + q(1.5) + '" patternTransform="rotate(45)"><rect width="' + q(1.5) + '" height="' + q(1.5) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + q(1.5) + '" stroke="' + st + '" stroke-width="' + q(0.14) + '"/></pattern>' +
      '<pattern id="d2-wf-bloco" patternUnits="userSpaceOnUse" width="' + q(2) + '" height="' + q(2) + '" patternTransform="rotate(45)"><rect width="' + q(2) + '" height="' + q(2) + '" fill="#fff"/><line x1="0" y1="0" x2="0" y2="' + q(2) + '" stroke="' + st + '" stroke-width="' + q(0.14) + '"/><circle cx="' + q(1) + '" cy="' + q(1) + '" r="' + q(0.12) + '" fill="' + st + '"/></pattern>' +
      '<pattern id="d2-wf-concreto" patternUnits="userSpaceOnUse" width="' + q(3) + '" height="' + q(3) + '"><rect width="' + q(3) + '" height="' + q(3) + '" fill="#fff"/><circle cx="' + q(0.5) + '" cy="' + q(0.7) + '" r="' + q(0.12) + '" fill="' + st + '"/><circle cx="' + q(2.2) + '" cy="' + q(2.4) + '" r="' + q(0.1) + '" fill="' + st + '"/><path d="M' + q(1.6) + ' ' + q(0.4) + 'L' + q(2.3) + ' ' + q(1.1) + 'L' + q(1.4) + ' ' + q(1.2) + 'Z M' + q(0.4) + ' ' + q(1.9) + 'L' + q(1.0) + ' ' + q(2.6) + 'L' + q(0.2) + ' ' + q(2.7) + 'Z" stroke="' + st + '" stroke-width="' + q(0.1) + '" fill="none"/></pattern>' +
      '<pattern id="d2-wf-argamassa" patternUnits="userSpaceOnUse" width="' + q(0.8) + '" height="' + q(0.8) + '"><rect width="' + q(0.8) + '" height="' + q(0.8) + '" fill="#fff"/><circle cx="' + q(0.2) + '" cy="' + q(0.2) + '" r="' + q(0.07) + '" fill="' + st + '"/><circle cx="' + q(0.6) + '" cy="' + q(0.6) + '" r="' + q(0.07) + '" fill="' + st + '"/></pattern>' +
      '<pattern id="d2-wf-eps" patternUnits="userSpaceOnUse" width="' + q(2.4) + '" height="' + q(2.4) + '"><rect width="' + q(2.4) + '" height="' + q(2.4) + '" fill="#fff"/><circle cx="' + q(0.6) + '" cy="' + q(0.6) + '" r="' + q(0.1) + '" fill="' + st + '"/><circle cx="' + q(1.8) + '" cy="' + q(1.8) + '" r="' + q(0.1) + '" fill="' + st + '"/></pattern>' +
      '<pattern id="d2-wf-celular" patternUnits="userSpaceOnUse" width="' + q(2) + '" height="' + q(2) + '"><rect width="' + q(2) + '" height="' + q(2) + '" fill="#fff"/><circle cx="' + q(0.6) + '" cy="' + q(0.6) + '" r="' + q(0.35) + '" stroke="' + st + '" stroke-width="' + q(0.1) + '" fill="none"/><circle cx="' + q(1.5) + '" cy="' + q(1.4) + '" r="' + q(0.25) + '" stroke="' + st + '" stroke-width="' + q(0.1) + '" fill="none"/></pattern>' +
      '</defs>';
  }
  /* CONTORNO DAS PAREDES EM CAMADAS (24/12/2026, pedido do RT da RA: "essas linhas devem ficar com visibilidade melhor… talvez uma cor mais forte"):
     cada camada saía como um polígono com o MESMO traço — reboco, chapisco e núcleo riscados iguais, e a planta virava uma mancha de linhas. Aqui as
     bordas são separadas pela posição: a que tem parede de um lado só é o CONTORNO (forte); a que tem camada dos dois lados é DIVISA (fina e clara).
     Entre duas paredes que se encostam a borda também tem material dos dois lados: nenhuma linha forte corta o encontro, e se a camada é a mesma
     dos dois lados (núcleo com núcleo, no canto ou no T) não sai linha nenhuma.
     PURO. itens = [{ pts, camada, hach, g?, soCorpo? }] em metros → { ext: [[x1,y1,x2,y2]…], int: […] }
       g = a peça: contorno dentro de contorno da MESMA peça é furo (o anel das paredes unidas de um cômodo); soCorpo = conta como parede, mas a borda
       dela não sai aqui (a parede curva é desenhada em arco por quem chama). */
  function bordasCamadas(itens) {
    var ANG = 1e-3, TOL = 4e-4, MIN = 2e-4, grupos = {}, polis = [], out = { ext: [], int: [] };
    (itens || []).forEach(function (it) {
      var P = it.pts || [], n = P.length, i, A = 0; if (n > 1 && Math.abs(P[0][0] - P[n - 1][0]) < 1e-9 && Math.abs(P[0][1] - P[n - 1][1]) < 1e-9) n--; if (n < 3) return;
      var bx = [Infinity, Infinity, -Infinity, -Infinity];
      for (i = 0; i < n; i++) { var p = P[i], q = P[(i + 1) % n]; A += p[0] * q[1] - q[0] * p[1]; bx[0] = Math.min(bx[0], p[0]); bx[1] = Math.min(bx[1], p[1]); bx[2] = Math.max(bx[2], p[0]); bx[3] = Math.max(bx[3], p[1]); }
      if (!(Math.abs(A) > 1e-9)) return; polis.push({ P: P, n: n, bx: bx, g: it.g, A: A, it: it });
    });
    var porG = {}; polis.forEach(function (G) { if (G.g != null) (porG[G.g] = porG[G.g] || []).push(G); });
    polis.forEach(function (G) {
      var P = G.P, n = G.n, A = G.A, it = G.it, i, furo = false, irmaos = G.g != null ? porG[G.g] : null; if (it.soCorpo) return;
      if (irmaos && irmaos.length > 1) {   /* um ponto logo para dentro da 1ª borda: dentro de quantos outros contornos da peça ele está? */
        var ex = P[1][0] - P[0][0], ey = P[1][1] - P[0][1], eL = Math.sqrt(ex * ex + ey * ey) || 1, si = A > 0 ? 1e-3 : -1e-3, qx = (P[0][0] + P[1][0]) / 2 - ey / eL * si, qy = (P[0][1] + P[1][1]) / 2 + ex / eL * si;
        irmaos.forEach(function (O) { if (O !== G && contem(O, qx, qy)) furo = !furo; });
      }
      if (furo) A = -A;
      for (i = 0; i < n; i++) {
        var a = P[i], b = P[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), lado = A > 0 ? 1 : -1; if (!(L > MIN)) continue;
        dx /= L; dy /= L; if (dx < -1e-6 || (Math.abs(dx) <= 1e-6 && dy < 0)) { dx = -dx; dy = -dy; lado = -lado; }
        var an = Math.atan2(dy, dx), K90 = Math.round(Math.PI / 2 / ANG), k;
        if (an < -Math.PI / 2 + ANG / 2) { dx = -dx; dy = -dy; lado = -lado; k = K90; } else k = an > Math.PI / 2 - ANG / 2 ? K90 : Math.round(an / ANG);   /* a vertical com ruído cai num grupo só */
        var ta = a[0] * dx + a[1] * dy, tb = b[0] * dx + b[1] * dy;
        (grupos[k] = grupos[k] || []).push({ o: dx * a[1] - dy * a[0], t0: Math.min(ta, tb), t1: Math.max(ta, tb), s: lado, dx: dx, dy: dy, h: String(it.camada || "") + "|" + String(it.hach || "") });
      }
    });
    /* malha de 2 m: a planta de uma casa tem milhares de camadas, e cada borda só interessa às vizinhas dela */
    var CEL = 2, malha = {};
    polis.forEach(function (G, i) { for (var u = Math.floor((G.bx[0] - 1e-3) / CEL); u <= Math.floor((G.bx[2] + 1e-3) / CEL); u++) for (var v = Math.floor((G.bx[1] - 1e-3) / CEL); v <= Math.floor((G.bx[3] + 1e-3) / CEL); v++) (malha[u + "," + v] = malha[u + "," + v] || []).push(i); });
    function vizinhas(x0, y0, x1, y1) {
      var u0 = Math.floor(x0 / CEL), u1 = Math.floor(x1 / CEL), v0 = Math.floor(y0 / CEL), v1 = Math.floor(y1 / CEL); if (u0 === u1 && v0 === v1) return malha[u0 + "," + v0] || [];
      var visto = {}, r = []; for (var u = u0; u <= u1; u++) for (var v = v0; v <= v1; v++) (malha[u + "," + v] || []).forEach(function (i) { if (!visto[i]) { visto[i] = 1; r.push(i); } }); return r;
    }
    function contem(G, x, y) {
      var b = G.bx, c = false; if (x < b[0] || x > b[2] || y < b[1] || y > b[3]) return false;
      for (var j = 0, m = G.n - 1; j < G.n; m = j++) { var p = G.P[j], q = G.P[m]; if ((p[1] > y) !== (q[1] > y) && x < (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]) + p[0]) c = !c; }
      return c;
    }
    function dentro(x, y) {
      var V = vizinhas(x, y, x, y), par = null, i, G;
      for (i = 0; i < V.length; i++) {
        G = polis[V[i]]; if (!contem(G, x, y)) continue; if (G.g == null) return true;
        par = par || {}; par[G.g] = !par[G.g];   /* a peça com furo: dentro do anel conta, dentro do furo não */
      }
      if (par) for (i in par) if (par[i]) return true;
      return false;
    }
    /* onde o contorno de OUTRA parede atravessa a borda [a, b] (parede por cima de parede, sem o corte do encontro): os pontos em que ela entra e sai */
    function travessias(G, a, b) {
      var g = G.g, X = function (t) { return -g.dy * G.o + g.dx * t; }, Y = function (t) { return g.dx * G.o + g.dy * t; }, x0 = Math.min(X(a), X(b)) - 1e-3, x1 = Math.max(X(a), X(b)) + 1e-3, y0 = Math.min(Y(a), Y(b)) - 1e-3, y1 = Math.max(Y(a), Y(b)) + 1e-3, r = [];
      vizinhas(x0, y0, x1, y1).forEach(function (iq) {
        var Q = polis[iq]; if (Q.bx[0] > x1 || Q.bx[2] < x0 || Q.bx[1] > y1 || Q.bx[3] < y0) return;
        for (var i = 0; i < Q.n; i++) {
          var p = Q.P[i], q = Q.P[(i + 1) % Q.n], dp = g.dx * p[1] - g.dy * p[0] - G.o, dq = g.dx * q[1] - g.dy * q[0] - G.o; if (!(dp > 6e-4 && dq < -6e-4) && !(dp < -6e-4 && dq > 6e-4)) continue;
          var f = dp / (dp - dq), t = (p[0] + (q[0] - p[0]) * f) * g.dx + (p[1] + (q[1] - p[1]) * f) * g.dy; if (t > a + MIN && t < b - MIN) r.push(t);
        }
      });
      return r;
    }
    function solta(alvo, G, t0, t1) { var g = G.g, x = -g.dy * G.o, y = g.dx * G.o; alvo.push([x + g.dx * t0, y + g.dy * t0, x + g.dx * t1, y + g.dy * t1]); }
    Object.keys(grupos).forEach(function (k) {
      var L = grupos[k].sort(function (a, b) { return a.o - b.o; }), i = 0;
      while (i < L.length) {
        var j = i + 1; while (j < L.length && L[j].o - L[j - 1].o <= TOL) j++;
        var C = L.slice(i, j), ts = [], o = 0; i = j; C.forEach(function (c) { ts.push(c.t0, c.t1); o += c.o; }); o /= C.length; ts.sort(function (a, b) { return a - b; });
        var ab = null, G = { g: C[0], o: o }, extra = [];
        for (var u = 0; u + 1 < ts.length; u++) if (ts[u + 1] - ts[u] > MIN) extra = extra.concat(travessias(G, ts[u], ts[u + 1]));
        if (extra.length) ts = ts.concat(extra).sort(function (a, b) { return a - b; });
        for (u = 0; u + 1 < ts.length; u++) {
          var a = ts[u], b = ts[u + 1]; if (b - a < MIN) continue;
          var m = (a + b) / 2, mais = null, menos = null; C.forEach(function (c) { if (c.t0 <= m && c.t1 >= m) { if (c.s > 0) mais = c; else menos = c; } });
          var tipo = mais && menos ? (mais.h === menos.h ? null : "int") : (mais || menos ? "ext" : null);
          if (tipo === "ext") { var px = -G.g.dy * o + G.g.dx * m, py = G.g.dx * o + G.g.dy * m, f = mais ? -6e-4 : 6e-4; if (dentro(px - G.g.dy * f, py + G.g.dx * f)) tipo = null; }   /* parede por cima de parede: a borda que cai dentro da outra não é contorno */
          if (ab && ab.tipo === tipo && a - ab.t1 < MIN) { ab.t1 = b; continue; }
          if (ab) solta(out[ab.tipo], G, ab.t0, ab.t1); ab = tipo ? { tipo: tipo, t0: a, t1: b } : null;
        }
        if (ab) solta(out[ab.tipo], G, ab.t0, ab.t1);
      }
    });
    return out;
  }
  /* AS PAREDES IMPORTADAS (IFC): o reboco costuma vir como uma parede de 2 cm encostada na de bloco, e cada uma saía com o contorno forte — duas linhas de
     0,45 mm coladas viravam uma barra, e o encontro de duas paredes saía cortado. A mesma regra das camadas: contorno só por fora, divisa fina com o
     revestimento (até 4,5 cm de espessura), nada entre paredes iguais. → { ext, int } em caminhos SVG, ou null (parede demais: o contorno de sempre) */
  var ESP_REVEST = 0.045, MAX_PAREDES = 6000;
  function bordasParedes(cs, rec, semFresta) {
    if (!cs || !cs.length || cs.length > MAX_PAREDES) return null;
    /* `rec` = a caixa do recorte da vista: o que corre em cima dela não é face de parede, é onde a vista acaba */
    function naBorda(l) {
      var E = 1e-6; function em(i, v) { return Math.abs(l[i] - v) < E && Math.abs(l[i + 2] - v) < E; }
      return em(0, rec.x0) || em(0, rec.x1) || em(1, rec.y0) || em(1, rec.y1);
    }
    var arcos = "", it = cs.map(function (c) {
      var P = c.pts || [], n = P.length, A = 0, per = 0, i, a, b; for (i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; per += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); }
      if (c.arcos) arcos += caminho(P, true, c.arcos);
      return { pts: P, camada: per > 0 && Math.abs(A) / per <= ESP_REVEST ? "revest" : "corpo", hach: "", g: c.u != null ? String(c.u) : null, soCorpo: !!c.arcos };
    }), B = bordasCamadas(it);
    if (semFresta) B.ext = fechaFrestas(B.ext);
    if (rec) { B.ext = B.ext.filter(function (l) { return !naBorda(l); }); B.int = B.int.filter(function (l) { return !naBorda(l); }); }
    function d(L) { return L.map(function (l) { return "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); }).join(""); }
    return { ext: d(B.ext) + arcos, int: d(B.int), segs: B };
  }
  /* FRESTA DE MODELO na folha da norma nova: o reboco de uma parede para a 1 mm da face da outra, e os dois lados da fresta saíam na pena grossa — um toco preto
     em cada encontro em T. Dois traços do contorno paralelos, a até 4 mm um do outro, são fresta: o trecho em que correm juntos some dos dois. PURO. */
  var FRESTA = 0.004;
  function fechaFrestas(L) {
    var gr = {}, out = [];
    L.forEach(function (l) {
      var dx = l[2] - l[0], dy = l[3] - l[1], c = Math.sqrt(dx * dx + dy * dy); if (c <= FRESTA) return; dx /= c; dy /= c; if (dx < -1e-3 || (dx <= 1e-3 && dy < 0)) { dx = -dx; dy = -dy; }   /* a vertical com ruído não pode virar de sentido */
      var k = Math.round(Math.atan2(dy, dx) / 2e-3), g = gr[k] || (gr[k] = { dx: dx, dy: dy, L: [] }), a = l[0] * g.dx + l[1] * g.dy, b = l[2] * g.dx + l[3] * g.dy;
      g.L.push({ o: g.dx * l[1] - g.dy * l[0], a: Math.min(a, b), b: Math.max(a, b), l: l, tira: [] });
    });
    Object.keys(gr).forEach(function (k) {
      var g = gr[k], S = g.L.sort(function (p, q) { return p.o - q.o; });
      S.forEach(function (p, i) { for (var j = i + 1; j < S.length && S[j].o - p.o <= FRESTA; j++) { var a = Math.max(p.a, S[j].a), b = Math.min(p.b, S[j].b); if (b - a > 1e-4) { p.tira.push([a, b]); S[j].tira.push([a, b]); } } });
      S.forEach(function (p) {
        if (!p.tira.length) { out.push(p.l); return; }
        var t = p.a; p.tira.sort(function (x, y) { return x[0] - y[0]; }).concat([[p.b, p.b]]).forEach(function (q) {
          if (q[0] - t > FRESTA) out.push([t * g.dx - p.o * g.dy, t * g.dy + p.o * g.dx, q[0] * g.dx - p.o * g.dy, q[0] * g.dy + p.o * g.dx]); t = Math.max(t, q[1]);
        });
      });
    });
    return out;
  }
  /* O BURACO DO CANTO: onde duas paredes se encontram o reboco de uma é tirado e o núcleo da outra não chega até lá — sobra um vão de 2 a 3 cm dentro da parede, que
     no papel é um borrão preto de três riscos. Vão fechado, de até VAO_CANTO de largura e 30 cm de comprimento, entra como corpo de parede. */
  var VAO_CANTO = 0.03;
  function vaosDeCanto(o) {
    var it = []; o.uniao.forEach(function (w) { (w.itens || []).forEach(function (i) { if (i.k === "camada" && i.hach !== "fino") it.push(i); }); }); if (!it.length) return;
    var S = fechaFrestas(bordasCamadas(it).ext).map(function (l) { var dx = l[2] - l[0], dy = l[3] - l[1], c = Math.sqrt(dx * dx + dy * dy); return { l: l, ux: dx / c, uy: dy / c, c: c }; }), novo = [];
    function dentro(x, y) { return o.corpos.some(function (q) { var P = q.pts, d = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; return d; }); }
    S.forEach(function (p, i) {
      if (p.c > 0.3) return;
      S.forEach(function (q, j) {
        if (i === j || (q.c <= 0.3 && j < i)) return; if (Math.abs(p.ux * q.uy - p.uy * q.ux) > 1e-2) return;
        var ox = q.l[0] - p.l[0], oy = q.l[1] - p.l[1], g = p.ux * oy - p.uy * ox; if (Math.abs(g) <= FRESTA || Math.abs(g) > VAO_CANTO) return;
        var a = ox * p.ux + oy * p.uy, b = (q.l[2] - p.l[0]) * p.ux + (q.l[3] - p.l[1]) * p.uy, t0 = Math.max(0, Math.min(a, b)), t1 = Math.min(p.c, Math.max(a, b)); if (t1 - t0 < 0.02) return;
        var nx = -p.uy * g, ny = p.ux * g, X = function (t) { return p.l[0] + p.ux * t; }, Y = function (t) { return p.l[1] + p.uy * t; }, m = (t0 + t1) / 2, pt = 0.004;
        /* vão de verdade: vazio no meio e parede logo depois das duas pontas */
        if (dentro(X(m) + nx / 2, Y(m) + ny / 2) || !dentro(X(t0 - pt) + nx / 2, Y(t0 - pt) + ny / 2) && !dentro(X(t1 + pt) + nx / 2, Y(t1 + pt) + ny / 2)) return;
        if (!dentro(X(m) - nx * 0.2, Y(m) - ny * 0.2) || !dentro(X(m) + nx * 1.2, Y(m) + ny * 1.2)) return;
        novo.push([[X(t0), Y(t0)], [X(t1), Y(t1)], [X(t1) + nx, Y(t1) + ny], [X(t0) + nx, Y(t0) + ny]]);
      });
    });
    novo.forEach(function (P) { o.corpos.push({ id: "", mat: "alvenaria", pts: P }); o.uniao.push({ itens: [{ k: "camada", camada: "corpo", hach: "alvenaria", pts: P }] }); });
  }
  /* contorno do que é cortado = pena 4; divisa de camada = pena 1, na coluna da escala da vista (data/penas-ra.json). Sem a tabela (desenho sem os estilos): os valores de 1:50 */
  var MM_CONTORNO = 0.5, MM_DIVISA = 0.18, PENA_CORTE = 4, PENA_FINA = 1;
  function svgBordas(lista, e, penas) {
    var it = [], B, s = "", mmC = penas ? p6PenaEf(penas, PENA_CORTE, e) : MM_CONTORNO, mmD = penas ? p6PenaEf(penas, PENA_FINA, e) : MM_DIVISA; lista.forEach(function (w) { (w.itens || []).forEach(function (i) { if (i.k === "camada" && i.hach !== "fino") it.push(i); }); }); if (!it.length) return "";
    B = bordasCamadas(it); if (PAREDES_FOLHA[e.parede]) B.ext = fechaFrestas(B.ext);
    var cT = VIS ? VIS.corte.contorno : "#000000"; if (VIS && VIS.inst && penas) mmC = p6PenaEf(penas, VIS.corte.pena, e);   /* a parede em camadas segue o contorno do modelo de vista como a comum; no de instalações ela é fundo, na pena dele */
    function d(L) { return L.map(function (l) { return "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); }).join(""); }
    if (B.int.length) s += '<path d="' + d(B.int) + '" fill="none" class="d2-wf-divisa" data-mm="' + mmD + '" stroke="' + cT + '" stroke-width="' + n4(mmD * 96 / 25.4) + '" ' + NS + "/>";
    if (B.ext.length) s += '<path d="' + d(B.ext) + '" fill="none" class="d2-wf-contorno" data-mm="' + mmC + '" stroke="' + cT + '" stroke-linecap="square" stroke-width="' + n4(mmC * 96 / 25.4) + '" ' + NS + "/>";
    return s;
  }
  function svgWoodFrame(lista, e, pena, nivel, penas) {
    if (!lista || !lista.length || nivel === "baixo") return "";
    var k = e.escala / 1000, alto = nivel !== "medio", cad = !!evDe(e).cam, s = '<g class="d2-wf' + (cad ? " d2-wf-cad" : "") + '" data-wf-nivel="' + (alto ? "alto" : "medio") + '">' + defsWoodFrame(k);
    var PADROES = { osb: 1, la: 1, gesso: 1, cimenticia: 1, ripa: 1, madeira: 1, alvenaria: 1, bloco: 1, concreto: 1, argamassa: 1, eps: 1, celular: 1 };
    var pfC = camadasFolha(lista, e), juntas = lista;
    if (pfC) {   /* a folha na norma nova: o corpo da parede numa cor só, por baixo do que sobrar de camada */
      var porMat = {}; pfC.corpos.forEach(function (c) { porMat[c.mat] = (porMat[c.mat] || "") + caminho(c.pts, true); });
      Object.keys(porMat).sort().forEach(function (m) { s += '<path d="' + porMat[m] + '" fill="' + fillPF(paredeFolha(e, m)) + '" class="d2-wf-corpo" data-hach="' + m + '" stroke="none"/>'; });
      lista = pfC.resto; juntas = pfC.uniao;
    }
    var CHEIOS = { imper: "#222", aco: "#111", ceramica: "#8a8a8a", solido: "#e6e6e6", vazio: "#fff" };   /* vazio = a cavidade de ar do drywall/steel frame sem lã */
    lista.forEach(function (w) {
      var g = '<g class="d2-wf-parede" data-wf="' + esc(w.id) + '"' + (w.camadas ? ' data-camadas="1"' : "") + '>';
      (w.itens || []).forEach(function (it) {
        if (it.k === "camada") {
          if (it.hach === "fino") return;   /* pintura, massa corrida: não têm espessura de desenho */
          var fill = PADROES[it.hach] ? "url(#d2-wf-" + it.hach + ")" : (CHEIOS[it.hach] || "#e6e6e6");
          if (cad) {   /* CADERNO: só linha — núcleo 0,50 mm, camadas 0,13 mm, branco; hachura cinza-clara só no núcleo da parede existente; sem cor por camada */
            var nuc = it.face === "nucleo";
            g += '<path d="' + caminho(it.pts, true) + '" fill="' + (nuc && w.existente ? "url(#d2-hach-ex)" : "#ffffff") + '" class="d2-wf-camada d2-wf-linha-camada" data-camada="' + esc(it.camada) + '" data-hach="' + esc(it.hach) + '" data-face="' + esc(it.face || "") + '" data-mm="' + (nuc ? "0.5" : "0.13") + '" stroke-width="' + n4(nuc ? PX_NUCLEO : PX_FINA) + '" ' + NS + ' style="stroke:#000000;fill:' + (nuc && w.existente ? "url(#d2-hach-ex)" : "#ffffff") + '"/>';
            return;
          }
          g += '<path d="' + caminho(it.pts, true) + '" fill="' + fill + '" class="d2-wf-camada" data-camada="' + esc(it.camada) + '" data-hach="' + esc(it.hach) + '" stroke="none"/>';
        } else if (it.k === "linha") {
          var dash = it.hach === "vapor" ? tracoK([0.35, 0.7], k) : tracoK([1.4, 0.8], k);   /* membrana: traço; barreira de vapor: ponto */
          g += '<path d="M' + n4(it.a[0]) + " " + n4(it.a[1]) + "L" + n4(it.b[0]) + " " + n4(it.b[1]) + '" fill="none" class="d2-wf-linha" data-camada="' + esc(it.camada) + '" stroke="#1a1a1a" stroke-width="' + pena.corte * 0.7 + '" ' + NS + dash + "/>";
        }
      });
      if (alto) {
        (w.itens || []).forEach(function (it) {
          if (it.k !== "montante") return;
          /* PERFIL DE AÇO (drywall/steel frame, js/paredeseca.js): o "C" do montante/guia vem como polígono fechado da chapa (0,5–0,95 mm) — preto cheio */
          if (it.aco) { g += '<path d="' + caminho(it.pts, true) + '" fill="#111" class="d2-wf-montante d2-aco" data-tipo="' + esc(it.tipo) + '" stroke="#000" stroke-width="' + pena.vista + '" ' + NS + "/>"; return; }
          g += '<path d="' + caminho(it.pts, true) + '" fill="url(#d2-wf-madeira)" class="d2-wf-montante" data-tipo="' + esc(it.tipo) + '" stroke="#000" stroke-width="' + pena.corte + '" ' + NS + "/>";
        });
        /* a cota do espaçamento entre eixos dos montantes, do lado de dentro da parede (o texto em mm: "400") */
        var tk = 1.4 * k, hT = e.letraMin ? e.textoCota * k : (e.textoCota || 2.5) * k * 0.9, off = (w.metade || 0.06) + 6 * k, nx = (w.n || [0, 1])[0], ny = (w.n || [0, 1])[1];
        (w.cotas || []).forEach(function (c) {
          var dx = c.b[0] - c.a[0], dy = c.b[1] - c.a[1], Lc = Math.sqrt(dx * dx + dy * dy); if (!(Lc > 1e-6)) return;
          if (Lc < (e.letraMin ? 7 : 5.5) * k) return;   /* a cota de papel não cabe nesta escala: não vira rabisco */
          var ux = dx / Lc, uy = dy / Lc, p1 = [c.a[0] + nx * off, c.a[1] + ny * off], p2 = [c.b[0] + nx * off, c.b[1] + ny * off];
          function ln(x1, y1, x2, y2) { return '<line x1="' + n4(x1) + '" y1="' + n4(y1) + '" x2="' + n4(x2) + '" y2="' + n4(y2) + '" stroke="' + (e.corCotas || "#1a1a1a") + '" stroke-width="' + pena.cota + '" ' + NS + "/>"; }
          var ang = Math.atan2(uy, ux) * 180 / Math.PI; if (ang >= 89) ang -= 180; else if (ang < -91) ang += 180;
          var mx = (p1[0] + p2[0]) / 2 + nx * 0.9 * k, my = (p1[1] + p2[1]) / 2 + ny * 0.9 * k;
          g += '<g class="d2-wf-cota">' + ln(c.a[0] + nx * (w.metade || 0.06) * 1.0, c.a[1] + ny * (w.metade || 0.06) * 1.0, p1[0] + nx * 1.2 * k, p1[1] + ny * 1.2 * k) +
            ln(c.b[0] + nx * (w.metade || 0.06) * 1.0, c.b[1] + ny * (w.metade || 0.06) * 1.0, p2[0] + nx * 1.2 * k, p2[1] + ny * 1.2 * k) +
            ln(p1[0], p1[1], p2[0], p2[1]) + ln(p1[0] - (ux + nx) * tk * 0.5, p1[1] - (uy + ny) * tk * 0.5, p1[0] + (ux + nx) * tk * 0.5, p1[1] + (uy + ny) * tk * 0.5) +
            ln(p2[0] - (ux + nx) * tk * 0.5, p2[1] - (uy + ny) * tk * 0.5, p2[0] + (ux + nx) * tk * 0.5, p2[1] + (uy + ny) * tk * 0.5) +
            txt(mx, my, hT, esc(c.texto), "d2-cota-tx d2-wf-cota-tx", "middle", n4(ang), e.corCotas ? ' style="fill:' + e.corCotas + '"' : "") + '</g>';
        });
      }
      s += g + "</g>";
    });
    return s + (cad ? "" : svgBordas(juntas, e, penas)) + "</g>";
  }

  /* ---------------------------------------------------- FASES (P10)
   * cortes: { status: { f: caminhos fechados, a: abertos } }; linhas: { status: [[x1,y1,x2,y2]…] } */
  /* ⚠ 14/10/2026: o traço de TELA destes (6 4 / 9 3 2 3) já era em px e fica; o de PAPEL não existia — na
     folha/PDF o "6 4" virava 6 m de traço (o viewport tira o non-scaling) e a demolição saía quase contínua. Agora o
     papel vai em data-traco (tracoAttr), pelo tipo de linha em mm: DEMOLIDO = o "demolido" do Padrão RA
     (data/estilos-objeto-ra.json, 1,5 / 1 mm, tracejado curto); TEMPORÁRIO = o traço-ponto do desenho (8 / 1,5 / 1 /
     1,5 mm, o mesmo do eixo e do LTYPE TRACO-PONTO do DXF — o Padrão RA não tem um "temporário" próprio). */
  var FASE_SVG = {
    existente: { cor: "#8a8a8a", fill: "#e4e4e4", tr: "" },
    demolido: { cor: "#3a3a3a", fill: "none", px: "6 4", mm: [1.5, 1] },
    temporario: { cor: "#3a3a3a", fill: "none", px: "9 3 2 3", mm: [8, 1.5, 1, 1.5] }
  };
  function trFase(g, k) {
    if (g.tr != null) return g.tr;
    return ' stroke-dasharray="' + g.px + '" data-traco="' + g.mm.map(function (v) { return n4(v * (k > 0 ? k : 0.05)); }).join(" ") + '"';
  }
  function svgFases(cortesF, linhasF, pena, k, conv) {
    var s = "";
    /* convenção de reforma: existente preto/cinza, demolido amarelo TRACEJADO (1,5 / 1 mm de papel), temporário igual ao demolido */
    function gDe(st) {
      if (!conv) return FASE_SVG[st] || FASE_SVG.existente;
      var c = conv[st === "temporario" ? "demolido" : st] || conv.existente;
      return c.tracejado ? { cor: c.cor, fill: c.fill, px: "6 4", mm: c.tracejado } : { cor: c.cor, fill: c.fill, tr: "" };
    }
    Object.keys(linhasF || {}).forEach(function (st) {
      var g = gDe(st), l = "";
      (linhasF[st] || []).forEach(function (q) { l += "M" + n4(q[0]) + " " + n4(q[1]) + "L" + n4(q[2]) + " " + n4(q[3]); });
      if (l) s += '<path d="' + l + '" fill="none" class="d2-fase d2-fase-' + st + '" stroke="' + g.cor + '"' + (conv ? ' style="stroke:' + g.cor + '"' : "") + trFase(g, k) + ' stroke-width="' + pena.vista + '" ' + NS + "/>";
    });
    Object.keys(cortesF || {}).forEach(function (st) {
      var g = gDe(st), q = cortesF[st], sty = conv ? ' style="stroke:' + g.cor + '"' : "";
      if (q.s && g.fill !== "none") s += '<path d="' + q.s + '" fill="' + g.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + st + '" stroke="' + g.cor + '" stroke-opacity="0"' + sty + ' stroke-width="' + pena.corte + '" ' + NS + "/>";
      if (q.f) s += '<path d="' + q.f + '" fill="' + g.fill + '" fill-rule="evenodd" class="d2-fase d2-fase-' + st + '" stroke="' + g.cor + '"' + sty + trFase(g, k) + ' stroke-width="' + pena.corte + '" ' + NS + "/>";
      if (q.a) s += '<path d="' + q.a + '" fill="none" class="d2-fase d2-fase-' + st + '" stroke="' + g.cor + '"' + sty + trFase(g, k) + ' stroke-width="' + pena.corte + '" ' + NS + "/>";
    });
    return s;
  }
  /* LEGENDA AUTOMÁTICA da convenção (embaixo do desenho, em mm de papel na escala da vista) */
  function svgLegendaReforma(conv, vb, k, pena, e) {
    var x0 = vb.x + 4 * k, y0 = vb.y + vb.h - 19 * k, g = '<g class="d2-legenda-reforma" data-d2-conv="reforma">';
    g += txt(x0, y0, mmL(e, 2.6) * k, "LEGENDA", "d2-leg-tit");
    [["novo", "A CONSTRUIR"], ["demolido", "A DEMOLIR"], ["existente", "EXISTENTE A MANTER"]].forEach(function (it, i) {
      var c = conv[it[0]], y = y0 + 3 * k + i * 5.4 * k, w = 14 * k, h = 3.6 * k;
      g += '<rect x="' + n4(x0) + '" y="' + n4(y) + '" width="' + n4(w) + '" height="' + n4(h) + '" fill="' + (it[0] === "novo" ? "url(#d2-hach-n)" : c.fill) + '" stroke="' + c.cor + '" style="stroke:' + c.cor + '"' +
        (c.tracejado ? tracoK(c.tracejado, k) : "") + ' stroke-width="' + pena.vista + '" ' + NS + ' data-d2-conv-item="' + it[0] + '"/>';
      g += txt(x0 + w + 3 * k, y + h * 0.75, mmL(e, 2.4) * k, esc(it[1]), "d2-leg-tx");
    });
    return g + "</g>";
  }

  /* ---------------------------------------------------- PORTAS
   * d.portas = [{ folhas:[[[x,y]×4]], arcos:[{ c, r, de, ate }], linhas:[[x1,y1,x2,y2]], k? }]
   * (BIM.vista2d, gerado pelo js/simboloporta.js). FOLHA na pena de marca
   * (média), ARCO e seta na pena de vista (fina, projeção) — NBR 8403. O
   * arco sai como o comando A do SVG; o sentido (sweep) vem do produto
   * vetorial (de − c) × (ate − c), então o desenho espelhado continua certo.
   * Com os estilos de objeto (P6): a pena de projeção da categoria no arco e
   * uma acima na folha. As classes levam d2-vista: o DXF (js/bimdxf.js) pula
   * este grupo e desenha a porta pelos DADOS (ARC de verdade). */
  function pontosPorta(sp) {
    var o = [];
    if (!sp) return o;
    (sp.folhas || []).forEach(function (f) { (f || []).forEach(function (q) { o.push(q); }); });
    (sp.arcos || []).forEach(function (a) {
      if (!a || !a.c || !a.de || !a.ate) return;
      o.push(a.de, a.ate);
      var mx = (a.de[0] + a.ate[0]) / 2 - a.c[0], my = (a.de[1] + a.ate[1]) / 2 - a.c[1], L = Math.sqrt(mx * mx + my * my) || 1;
      o.push([a.c[0] + mx / L * a.r, a.c[1] + my / L * a.r]);
    });
    (sp.linhas || []).forEach(function (l) { o.push([l[0], l[1]], [l[2], l[3]]); });
    (sp.detalhes || []).forEach(function (f) { (f || []).forEach(function (q) { o.push(q); }); });
    return o;
  }
  function arcoPorta(a) {
    if (!a || !(a.r > 0) || !a.c || !a.de || !a.ate) return "";
    var cr = (a.de[0] - a.c[0]) * (a.ate[1] - a.c[1]) - (a.de[1] - a.c[1]) * (a.ate[0] - a.c[0]);
    return "M" + n4(a.de[0]) + " " + n4(a.de[1]) + "A" + n4(a.r) + " " + n4(a.r) + " 0 0 " + (cr > 0 ? 1 : 0) + " " + n4(a.ate[0]) + " " + n4(a.ate[1]);
  }
  function svgPortas(lista, e, pena, p6) {
    var gr = {}, s = "";
    lista.forEach(function (sp) {
      if (!sp) return;
      var key = p6 ? (sp.k || "_") : "_", q = gr[key] || (gr[key] = { f: "", g: "", d: "" });
      (sp.folhas || []).forEach(function (f) { q.f += caminho(f, true); });
      (sp.arcos || []).forEach(function (a) { q.g += arcoPorta(a); });
      (sp.linhas || []).forEach(function (l) { q.g += "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); });
      (sp.detalhes || []).forEach(function (f) { q.d += caminho(f, true); });   /* a ferragem da folha aberta (js/esquadriareal.js) */
    });
    Object.keys(gr).sort().forEach(function (key) {
      var q = gr[key], wf = pena.marca, wg = pena.vista, aF = "", aG = "";
      if (p6) {
        var est = p6.estilos || {}, st = est[key] || est._ || { proj: 2, cor: "#000000" };
        if (st.visivel === false) return;
        var pj = Math.max(1, Math.min(16, Math.round(+st.proj) || 2)), mmG = p6PenaEf(p6.penas, pj, e), mmF = p6PenaEf(p6.penas, Math.min(16, pj + 1), e);
        wg = p6Px(mmG, p6.penas); wf = p6Px(mmF, p6.penas);
        aG = ' data-cat="' + esc(key) + '" data-mm="' + mmG + '" style="stroke:' + p6Cor(st) + '"';
        aF = ' data-cat="' + esc(key) + '" data-mm="' + mmF + '" style="stroke:' + p6Cor(st) + '"';
      }
      if (q.f) s += '<path d="' + q.f + '" fill="none" class="d2-vista d2-porta-folha"' + aF + ' stroke-width="' + wf + '" ' + NS + "/>";
      if (q.g) s += '<path d="' + q.g + '" fill="none" class="d2-vista d2-porta-giro"' + aG + ' stroke-width="' + wg + '" ' + NS + "/>";
      if (q.d) s += '<path d="' + q.d + '" fill="none" class="d2-vista d2-porta-ferragem"' + aG + ' stroke-width="' + wg + '" ' + NS + "/>";
    });
    return s ? '<g class="d2-porta">' + s + "</g>" : "";
  }

  /* ---------------------------------------------------- AMBIENTES (P2-D)
   * d.ambientes = { itens: [{ id, pts:[[x,y]], furos:[[[x,y]]], cor, token,
   *   linha1, linha2, aviso, x, y, sel }], legenda: { titulo, itens:[{rotulo, cor, token}] } }
   * (montado por js/bimambienteui.js). A cor vai em hex e, por cima, o token
   * do tema (--d2-amb-N): no papel escuro do tema escuro vale o tom escuro. */
  function fillCor(it) {
    var h = corOk(it.cor);
    return 'fill="' + h + '"' + (/^--[\w-]+$/.test(String(it.token || "")) ? ' style="fill:var(' + it.token + "," + h + ')"' : "");
  }
  function caminhoAmb(it) { var dd = caminho(it.pts, true); (it.furos || []).forEach(function (f) { dd += caminho(f, true); }); return dd; }
  function svgAmbCores(amb) {
    var s = "";
    (amb.itens || []).forEach(function (it) {
      if (it.hachura === "piso" && it.pts && it.pts.length >= 3) { s += '<path d="' + caminhoAmb(it) + '" fill="url(#d2-hach-piso)" fill-rule="evenodd" class="d2-amb-cor d2-piso-remover" data-d2-amb-cor="' + esc(it.id) + '"/>'; return; }   /* prancha Construir e Demolir: piso a remover */
      if (!it.cor || !it.pts || it.pts.length < 3) return;
      s += '<path d="' + caminhoAmb(it) + '" ' + fillCor(it) + ' fill-rule="evenodd" class="d2-amb-cor" data-d2-amb-cor="' + esc(it.id) + '"/>';
    });
    return s ? '<g class="d2-amb-cores">' + s + "</g>" : "";
  }
  /* o identificador de ambiente: o NOME em cima e "número · área" embaixo, no
     ponto do ambiente; ambiente não delimitado/redundante leva o aviso no
     lugar da área. O retângulo transparente é o alvo do clique (seleciona). */
  /* caixas ocupadas pelas etiquetas de ambiente do caderno NESTE desenho: o triângulo de acabamento (svgAcabTri) desvia delas — texto nenhum pode ficar por cima de outro */
  var etqCaixas = [], obstEsq = [];
  /* O NOME DO AMBIENTE FORA DA MARCA DA PORTA (29/12/2026, padrão gráfico): no lavabo de 1,4 m o "Lavabo 5 · 2,61 m²" caía em cima da bolinha P05A e do 80×210. O nome anda
     o mínimo que precisa, sempre dentro do próprio ambiente; sem lugar livre, fica onde estava (melhor encostado que fora do cômodo). O arrastado pela pessoa não anda.
     b = a caixa do nome no lugar de origem; meia = a meia largura do NOME (a linha da área pode encostar na parede: num lavabo de 1,4 m ela nunca caberia);
     obst(caixa, soMarcas) → bate em marca, porta ou outro nome? Segunda volta: aceita passar pelo arco da porta, nunca pela marca */
  function lugarDoNome(pts, b, meia, obst) {
    var ar, i, r, a, P = pts && pts.length > 2 ? pts : null;
    function dentro(x, y) { var c = false, u, v; for (var q = 0, w = P.length - 1; q < P.length; w = q++) { u = P[q]; v = P[w]; if ((u[1] > y) !== (v[1] > y) && x < (v[0] - u[0]) * (y - u[1]) / (v[1] - u[1]) + u[0]) c = !c; } return c; }
    function cabe(c) {
      if (!P) return true; var xm = (c[0] + c[2]) / 2; if (!dentro(xm, (c[1] + c[3]) / 2)) return false; c = [Math.max(c[0], xm - meia), c[1], Math.min(c[2], xm + meia), c[3]];
      for (var q = 0; q < P.length; q++) { var u = P[q], v = P[(q + 1) % P.length]; if (segNaCaixa([u[0], u[1], v[0], v[1]], c)) return false; }
      return true;
    }
    function em(dx, dy) { return [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy]; }
    if (!obst(b, 0)) return null;
    /* quatro voltas: 0 = livre de tudo; 1 = pode cruzar o modelo genérico (o desenho do piso cai nele); 2 = e o móvel; 3 = e o arco da porta. Marca e outro nome, nunca */
    for (var volta = 0; volta < 4; volta++) for (r = volta ? 0 : 1; r <= 22; r++) for (a = 0; a < 16; a++) {
      i = a % 2 ? (a + 1) / 2 : -a / 2; ar = -Math.PI / 2 + i * Math.PI / 8;   /* de cima para os lados */
      var dx = Math.cos(ar) * r * 0.15, dy = Math.sin(ar) * r * 0.15, c = em(dx, dy);
      if (!obst(c, volta) && cabe(c)) return [dx, dy];
    }
    return null;
  }
  var DENTRO_DO_COMODO = /^OST_(Furniture|FurnitureSystems|Casework|PlumbingFixtures|SpecialityEquipment|FoodServiceEquipment|Stairs|StairsRailing|StructuralColumns|Columns)(\||$)/, GENERICO = /^OST_GenericModel(\||$)/;
  function svgAmbTags(amb, e, pena, d, lugEsq) {
    /* no modelo de vista de elétrica o bloco do ambiente (nome, área, tomadas e VA) já é do projeto elétrico: o nome da arquitetura saía escrito por cima dele */
    if (VIS && VIS.inst && VIS.inst.disc === "eletrica" && d && d.eleRef && (d.eleRef.itens || []).some(function (i) { return i.camada === "ambientes" && i.tipo === "texto"; })) return "";
    var k = e.escala / 1000, s = "", sp = "", postos = [], marcas = null, portasQ = null, moveisQ = null, genericoQ = null;
    /* os traços do que está DENTRO do cômodo: o nome da sala caía em cima do sofá e o do lavabo em cima da bacia (29/12/2026) */
    function traco(re) {
      var q = quadricula(1), L = d.linhas || [], K = d.linhasK || [], i;
      for (i = 0; i < L.length; i++) if (re.test(K[i] || "")) q.por(caixaSeg(L[i]), L[i]);
      return q;
    }
    function obstNome(c, nivel) {
      if (!marcas) { marcas = caixasDasMarcas(d.esquadrias, lugEsq); portasQ = quadricula(1); tracosDasPortas(d.portas).forEach(function (q) { portasQ.por(caixaSeg(q), q); }); }
      function toca(o) { return c[0] < o[2] && o[0] < c[2] && c[1] < o[3] && o[1] < c[3]; }
      function cruza(q) { return segNaCaixa(q, c); }
      if (marcas.some(toca) || postos.some(toca)) return true;
      if (nivel > 2) return false;
      if (portasQ.algum(c, cruza)) return true;
      if (nivel > 1) return false;
      if (!moveisQ) moveisQ = traco(DENTRO_DO_COMODO);
      if (moveisQ.algum(c, cruza)) return true;
      if (nivel > 0) return false;
      if (!genericoQ) genericoQ = traco(GENERICO);
      return genericoQ.algum(c, cruza);
    }
    etqCaixas = [];
    /* as linhas de separação de ambiente: finas */
    (amb.separadores || []).forEach(function (l) { sp += "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); });
    if (sp) s += '<path d="' + sp + '" class="d2-amb-sep" fill="none" stroke-width="' + pena.vista + '" ' + NS + "/>";
    (amb.itens || []).forEach(function (it) {
      if (it.sel && it.pts && it.pts.length >= 3)
        s += '<path d="' + caminhoAmb(it) + '" fill="none" class="d2-amb-sel-l" stroke-width="' + n4(pena.marca * 1.6) + '" ' + NS + tracoK([3, 1.5], k) + "/>";
      if (!e.identAmbiente || !isFinite(it.x) || !isFinite(it.y)) return;
      if (evDe(e).etq && it.cod) { s += svgEtiquetaCad(it, e, pena); return; }   /* ETIQUETA DO CADERNO: nome com traço em cima, caixa piso|teto, H, A e o nível */
      var h1 = mmL(e, 3) * k, h2 = mmL(e, 2.5) * k, l1 = String(it.linha1 || ""), l2 = String(it.linha2 || "");
      /* letra da norma: o nome mais comprido que o cômodo ("Vestíbulo da suíte 2" num vestíbulo de 1,3 m) sai em duas linhas, em vez de passar por cima da parede */
      var l0 = "", h0 = 0;
      if (e.letraMin && it.pts && it.pts.length > 2 && l1.indexOf(" ") > 0) {
        var ax0 = Infinity, ax1 = -Infinity; it.pts.forEach(function (q) { ax0 = Math.min(ax0, q[0]); ax1 = Math.max(ax1, q[0]); });
        if (l1.length * h1 * 0.6 > ax1 - ax0 - 2 * k) {
          var cq = -1; l1.replace(/ /g, function (x, p) { if (cq < 0 || Math.abs(p - l1.length / 2) < Math.abs(cq - l1.length / 2)) cq = p; return x; });
          l0 = l1.slice(0, cq); l1 = l1.slice(cq + 1); h0 = h1 * 1.02;
        }
      }
      var w = Math.max(l0.length * h1 * 0.6, l1.length * h1 * 0.6, l2.length * h2 * 0.58, 8 * k);
      var of = offRot(it.off), ax = it.x + of.dx, ay = it.y + of.dz;   /* IDENTIFICADOR ARRASTADO: posição + deslocamento da vista */
      var auto = "";   /* ⚠ o quanto o lugar automático afastou o nome: sem isto o arraste (js/bim2dui.js) partia do centro do cômodo e o nome pulava ao soltar (30/12/2026) */
      if (e.grafico && !e.letraMin && d) {   /* a folha na norma tem o arranjo dela (js/folhaletra.js) */
        var cxN = [ax - w / 2, ay - h1, ax + w / 2, ay + h2 + 0.8 * k], an = of.dx || of.dz ? null : lugarDoNome(it.pts, cxN, l1.length * h1 * 0.29, obstNome);
        if (an) { auto = ' data-d2-auto="' + n4(an[0]) + " " + n4(an[1]) + '"'; ax += an[0]; ay += an[1]; cxN = [cxN[0] + an[0], cxN[1] + an[1], cxN[2] + an[0], cxN[3] + an[1]]; }
        postos.push(cxN);
      }
      if (of.dx || of.dz) s += chamadaRot(it.x, it.y, ax, ay, 6 * k, pena, k);
      s += '<g class="d2-amb-tag d2-rotulo' + (e.letraMin && (of.dx || of.dz) ? " d2-parado" : "") + (it.sel ? " d2-amb-sel" : "") + (it.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + esc(it.id) + '" data-d2-rotulo="amb:' + esc(it.id) + '"' + auto + '>' +
        '<rect x="' + n4(ax - w / 2 - k) + '" y="' + n4(ay - h1 - h0 - 1.2 * k) + '" width="' + n4(w + 2 * k) + '" height="' + n4(h1 + h0 + h2 + 3.4 * k) + '" class="d2-amb-alvo"/>' +
        (VIS ? svgPecas(motorVisual().ambiente(VIS, (l0 ? l0 + " " : "") + l1, l2, h1 / k, h2 / k), function (x, y) { return [ax + x * k, ay + y * k]; }, k, { t: "d2-amb-tx d2-amb-nome" }) + "</g>" : (l0 ? txt(ax, ay - 0.4 * k - h0, h1, esc(l0), "d2-amb-tx d2-amb-nome", "middle") : "") +
        txt(ax, ay - 0.4 * k, h1, esc(l1), "d2-amb-tx d2-amb-nome", "middle") +
        txt(ax, ay + h2 + 0.6 * k, h2, esc(l2), "d2-amb-tx d2-amb-num" + (it.aviso ? " d2-amb-av" : ""), "middle") + "</g>");
    });
    return s ? '<g class="d2-ambientes">' + s + "</g>" : "";
  }
  /* ETIQUETA DO AMBIENTE NO PADRÃO DO CADERNO (planta): NOME EM CAIXA ALTA com um traço por cima; embaixo a caixa [código do PISO | código do TETO],
     "H = 250cm" (pé-direito) e "A = 8 m²"; depois o símbolo do nível acabado (círculo em quadrantes pretos) com "0.00". it.cod = { piso, teto, h, a, nivel }
     (js/bimcodacab.js: os códigos saem das MESMAS especificações do orçamento). O retângulo transparente continua sendo o alvo do clique e do arrasto. */
  function svgEtiquetaCad(it, e, pena) {
    var k = e.escala / 1000, c = it.cod, of = offRot(it.off), ax = it.x + of.dx, ay = it.y + of.dz;
    var nome = String(it.linha1 || "").toUpperCase(), h1 = mmL(e, 2.0) * k, h2 = mmL(e, 1.8) * k, rh = (e.letraMin ? h2 * 1.45 / k : 2.6) * k, hN = mmL(e, 1.4) * k, lN = (e.letraMin ? 4 * 0.6 * e.letraMin + 3 : 11) * k, tf = 'style="fill:#111111"';
    var tH = "H = " + c.h + "cm", tA = "A = " + c.a + " m\u00b2";
    var wb = Math.max(12 * k, tH.length * h2 * 0.6 + 3 * k, tA.length * h2 * 0.6 + 3 * k), wn = nome.length * h1 * 0.62, lw = n4(PX_FINA);
    /* O BLOCO (nome + caixa + nível) tem ~2 m de altura a 1:125: centra no ponto do ambiente (antes o nome ficava no ponto e o resto descia
       por cima da parede) e, se cair em cima da marca de uma porta/janela ou de outra etiqueta, procura lugar livre ao redor (até ~1 m). */
    var bl = Math.min(-wb / 2, -wn / 2, -4 * k - 1.3 * k) - 0.4 * k, br = Math.max(wb / 2, wn / 2, -4 * k + 1.3 * k * 1.6 + lN) + 0.4 * k, bt = -h1 - 0.6 * k, bb = 1.0 * k + 3 * rh + 2.4 * k + 1.2 * k + 0.5 * k + (e.letraMin ? 1.5 * k : 0);
    function bloco(dx, dy) { return [ax + dx + bl, ay + dy + bt, ax + dx + br, ay + dy + bb]; }
    function batePt(b, cx0, cy0, rr) { var qx = Math.max(b[0], Math.min(cx0, b[2])), qy = Math.max(b[1], Math.min(cy0, b[3])); return (cx0 - qx) * (cx0 - qx) + (cy0 - qy) * (cy0 - qy) < rr * rr; }
    function bateCaixa(b, o) { return b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3]; }
    function livreBl(dx, dy) {
      var b = bloco(dx, dy), i;
      for (i = 0; i < etqCaixas.length; i++) if (bateCaixa(b, etqCaixas[i])) return false;
      for (i = 0; i < obstEsq.length; i++) {
        var q = obstEsq[i], px0 = q.L.cx, py0 = q.L.cy;
        if (batePt(b, px0, py0, 3.4 * k)) return false;
        if (q.texto && bateCaixa(b, [px0 - 5 * k, py0 - 3.6 * k, px0 + 5 * k, py0 + 6.6 * k])) return false;
      }
      return true;
    }
    var sy = -(bt + bb) / 2, sx = 0, ach = livreBl(0, sy);
    if (!ach) {
      var cand = [], g;
      for (var iy = -16; iy <= 16; iy++) for (var ix = -16; ix <= 16; ix++) cand.push([ix * 0.5 * k, sy + iy * 0.5 * k]);
      cand.sort(function (a, b) { return (a[0] * a[0] + (a[1] - sy) * (a[1] - sy)) - (b[0] * b[0] + (b[1] - sy) * (b[1] - sy)); });
      for (g = 0; g < cand.length; g++) if (livreBl(cand[g][0], cand[g][1])) { sx = cand[g][0]; sy = cand[g][1]; ach = true; break; }
    }
    ax += sx; ay += sy;
    var x0 = ax - wb / 2, ytop = ay + 1.0 * k;
    function ln(x1, y1, x2, y2) { return '<line x1="' + n4(x1) + '" y1="' + n4(y1) + '" x2="' + n4(x2) + '" y2="' + n4(y2) + '" stroke-width="' + lw + '" ' + NS + ' style="stroke:#111111"/>'; }
    var g = '<g class="d2-amb-tag d2-rotulo d2-amb-cad' + (it.sel ? " d2-amb-sel" : "") + (it.aviso ? " d2-amb-aviso" : "") + '" data-d2-amb="' + esc(it.id) + '" data-d2-rotulo="amb:' + esc(it.id) + '">' +
      '<rect x="' + n4(Math.min(x0, ax - wn / 2) - k) + '" y="' + n4(ay - h1 - 1.4 * k) + '" width="' + n4(Math.max(wb, wn) + 2 * k) + '" height="' + n4(h1 + 1.4 * k + 3 * rh + 10 * k) + '" class="d2-amb-alvo"/>';
    g += txt(ax, ay, h1, esc(nome), "d2-amb-tx d2-amb-nome", "middle", 0, tf) + ln(ax - wn / 2, ay - h1 * 0.98, ax + wn / 2, ay - h1 * 0.98);
    g += '<rect x="' + n4(x0) + '" y="' + n4(ytop) + '" width="' + n4(wb) + '" height="' + n4(3 * rh) + '" fill="none" stroke-width="' + lw + '" ' + NS + ' style="stroke:#111111"/>' +
      ln(x0, ytop + rh, x0 + wb, ytop + rh) + ln(x0, ytop + 2 * rh, x0 + wb, ytop + 2 * rh) + ln(ax, ytop, ax, ytop + rh);
    g += txt(ax - wb / 4, ytop + rh * 0.72, h2, esc(c.piso || "\u2014"), "d2-amb-tx", "middle", 0, tf) + txt(ax + wb / 4, ytop + rh * 0.72, h2, esc(c.teto || "\u2014"), "d2-amb-tx", "middle", 0, tf) +
         txt(ax, ytop + rh * 1.72, h2, esc(tH), "d2-amb-tx", "middle", 0, tf) + txt(ax, ytop + rh * 2.72, h2, esc(tA), "d2-amb-tx", "middle", 0, tf);
    var ny = ytop + 3 * rh + (e.letraMin ? 3.6 : 2.4) * k, r = 1.2 * k, nx = ax - 4 * k;
    etqCaixas.push(bloco(0, 0));   /* o símbolo do nível acabado: círculo com os quadrantes opostos pretos + traço + cota */
    g += '<g class="d2-amb-nivel"><circle cx="' + n4(nx) + '" cy="' + n4(ny) + '" r="' + n4(r) + '" fill="#ffffff" stroke-width="' + lw + '" ' + NS + ' style="stroke:#111111"/>' +
      '<path d="M' + n4(nx) + " " + n4(ny) + "L" + n4(nx + r) + " " + n4(ny) + "A" + n4(r) + " " + n4(r) + " 0 0 0 " + n4(nx) + " " + n4(ny - r) + "ZM" + n4(nx) + " " + n4(ny) + "L" + n4(nx - r) + " " + n4(ny) + "A" + n4(r) + " " + n4(r) + " 0 0 0 " + n4(nx) + " " + n4(ny + r) + 'Z" style="fill:#111111;stroke:none"/>' +
      ln(nx + r * 1.2, ny + r * 0.1, nx + r * 1.2 + lN, ny + r * 0.1) + txt(nx + r * 1.6, ny - 0.4 * k, hN, esc(c.nivel || "0.00"), "d2-amb-tx", "start", 0, tf) + "</g>";
    return g + "</g>";
  }
  /* TRIÂNGULO DO REVESTIMENTO (símbolo de acabamento de parede): ponta para BAIXO com o código dentro, encostado na face da parede, dentro do ambiente,
     girado para a parede (a base chata fica na parede, a ponta aponta para o ambiente). a = { x, y, ang (graus), cod } */
  function svgAcabTri(lista, e, pena) {
    var k = e.escala / 1000, s = "", ft = mmL(e, 1.6) / 1.6, w = 5 * k * ft, h = 4.4 * k * ft, rr = Math.max(w, h) / 2 + 0.5 * k, postos = [];
    /* DESVIO: o triângulo nasce no meio da face, mas se cair em cima da etiqueta do ambiente (ou de outro triângulo) desliza ao longo da parede,
       para um lado e para o outro, até achar lugar livre — sem sair da face (len). Sem lugar livre, fica onde nasceu. */
    function livre(px, py) {
      var i;
      for (i = 0; i < etqCaixas.length; i++) { var b = etqCaixas[i], cx = Math.max(b[0], Math.min(px, b[2])), cy = Math.max(b[1], Math.min(py, b[3])); if ((px - cx) * (px - cx) + (py - cy) * (py - cy) < rr * rr) return false; }
      for (i = 0; i < postos.length; i++) if (Math.pow(px - postos[i][0], 2) + Math.pow(py - postos[i][1], 2) < 4 * rr * rr) return false;
      return true;
    }
    lista.forEach(function (a) {
      if (!a || !isFinite(a.x) || !isFinite(a.y)) return;
      var ang = +a.ang || 0, vira = Math.abs(ang) > 90 ? 180 : 0, of = h / 2 + 0.8 * k, nx = +a.nx || 0, ny = +a.ny || 0, px = a.x + nx * of, py = a.y + ny * of;   /* encostado na face: a base chata na parede, a ponta para o ambiente */
      if (!livre(px, py)) {
        var lim = isFinite(a.len) ? Math.max(0, a.len / 2 - w / 2) : 0, passo = 0.75 * k, ok = false;
        for (var q = 1; q * passo <= lim && !ok; q++) [1, -1].some(function (sg) {
          var qx = a.x + nx * of - ny * sg * q * passo, qy = a.y + ny * of + nx * sg * q * passo;
          if (livre(qx, qy)) { px = qx; py = qy; ok = true; return true; } return false;
        });
      }
      postos.push([px, py]);
      s += '<g class="d2-acab-tri" data-cod="' + esc(a.cod) + '" transform="translate(' + n4(px) + " " + n4(py) + ") rotate(" + n4(ang) + ')">' +
        '<path d="M' + n4(-w / 2) + " " + n4(-h / 2) + "L" + n4(w / 2) + " " + n4(-h / 2) + "L0 " + n4(h / 2) + 'Z" fill="#ffffff" stroke-width="' + n4(PX_FINA) + '" ' + NS + ' style="stroke:#111111"/>' +
        txt(0, -h * 0.12, mmL(e, 1.6) * k, esc(a.cod), "d2-amb-tx", "middle", vira, 'style="fill:#111111"') + "</g>";
    });
    return s ? '<g class="d2-acab">' + s + "</g>" : "";
  }
  /* RODAPÉ DO ESTILO PISO: o contorno do ambiente menos o vão de cada porta (portas = [[x0,y0,x1,y1]] sobre a face; o rodapé não passa pela soleira).
     Cada aresta é cortada nos intervalos das portas que caem sobre ela (colineares a 2 cm). Sem portas: o contorno fechado de sempre. */
  function caminhoRodape(cont, portas) {
    var d = "", n = cont.length, area = 0, i0;
    for (i0 = 0; i0 < n; i0++) { var q0 = cont[i0], q1 = cont[(i0 + 1) % n]; area += q0[0] * q1[1] - q1[0] * q0[1]; }
    var sgn = area >= 0 ? 1 : -1, DENTRO = 0.045;   /* a parede cortada é desenhada por cima da face: o rodapé corre 4,5 cm para DENTRO do ambiente para aparecer ao lado dela */
    for (var i = 0; i < n; i++) {
      var a = cont[i], b = cont[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy); if (!(L > 1e-6)) continue;
      var ux = dx / L, uy = dy / L, cortes = [], ox = -uy * sgn * DENTRO, oy = ux * sgn * DENTRO;
      (portas || []).forEach(function (p) {
        var s0 = (p[0] - a[0]) * ux + (p[1] - a[1]) * uy, s1 = (p[2] - a[0]) * ux + (p[3] - a[1]) * uy;
        var d0 = Math.abs((p[0] - a[0]) * uy - (p[1] - a[1]) * ux), d1 = Math.abs((p[2] - a[0]) * uy - (p[3] - a[1]) * ux);
        if (d0 > 0.02 || d1 > 0.02) return;
        var lo = Math.max(0, Math.min(s0, s1)), hi = Math.min(L, Math.max(s0, s1)); if (hi - lo > 1e-4) cortes.push([lo, hi]);
      });
      cortes.sort(function (x, y) { return x[0] - y[0]; });
      var cur = 0;
      cortes.concat([[L, L]]).forEach(function (c) {
        if (c[0] - cur > 1e-4) d += "M" + n4(a[0] + ox + ux * cur) + " " + n4(a[1] + oy + uy * cur) + "L" + n4(a[0] + ox + ux * c[0]) + " " + n4(a[1] + oy + uy * c[0]);
        cur = Math.max(cur, c[1]);
      });
    }
    return d;
  }
  /* ---------------------------------------------------- PAGINAÇÃO (no ambiente)
   * d.ambientes.paginacao = {
   *   pisos:   [{ id, pecas:[{pts:[[x,y]], t:"i"|"r"|"b"}], partida:[x,y], velha, aviso:[x,y] }],
   *   paredes: [{ id, a:[x,y], b:[x,y], marcas:[[x0,y0,x1,y1]], velha }] }
   * (montado por js/bimpaginacaoui.js). Peça inteira, recorte e recorte fino
   * (bolacha) saem só como junta, SEM preenchimento (os grupos d2-pag-rec/d2-pag-bol seguem no SVG, fill none). Desatualizada: junta tracejada
   * na cor de alerta e o recado no ambiente — nunca peça fora do contorno (as peças
   * já vêm recortadas pelo contorno de agora). */
  function svgPaginacao(pg, e, pena) {
    var k = e.escala / 1000, s = "", lj = n4(pena.vista * 0.7);
    (pg.pisos || []).forEach(function (P) {
      var dI = "", dR = "", dB = "";
      (P.pecas || []).forEach(function (q) {
        if (!q || !q.pts || q.pts.length < 3) return;
        var dd = caminho(q.pts, true);
        if (q.t === "b") dB += dd; else if (q.t === "r") dR += dd; else dI += dd;
      });
      var g = '<g class="d2-pag' + (P.velha ? " d2-pag-velha" : "") + '" data-d2-pag="' + esc(P.id) + '" data-d2-pag-n="' + (P.pecas || []).length + '"><title>Duplo clique para alterar a paginação</title>';
      /* PLANTA DE PISO (estilo "Paginação de piso", caderno executivo): as peças INTEIRAS em três cinzas (#D7D7D7 · #9A9A9A · #555555, alternados),
         o rodapé em linha grossa laranja pelo contorno do ambiente e as duas setas ortogonais com o ponto de início. ⚠ Recorte e bolacha seguem SEM cor. */
      if (evDe(e).piso) {
        var ii = 0, fl = "";
        (P.pecas || []).forEach(function (q) { if (!q || !q.pts || q.pts.length < 3 || q.t === "r" || q.t === "b") return; fl += '<path d="' + caminho(q.pts, true) + '" fill="' + CINZAS_PISO[(ii * 7 + (ii >> 2) * 5) % 3] + '" stroke="none" class="d2-pag-cinza"/>'; ii++; });
        g += fl;
        if (P.contorno && P.contorno.length >= 3) g += '<path d="' + caminhoRodape(P.contorno, P.portas) + '" fill="none" class="d2-pag-rodape" data-mm="1.1" stroke-width="4.2" ' + NS + ' style="stroke:' + COR_RODAPE + '"/>';
      }
      if (dR) g += '<path d="' + dR + '" fill="none" class="d2-pag-rec"/>';
      if (dB) g += '<path d="' + dB + '" fill="none" class="d2-pag-bol"/>';
      if (dI + dR + dB) g += '<path d="' + dI + dR + dB + '" fill="none" class="d2-pag-pc" stroke-width="' + lj + '" ' + NS + (P.velha ? tracoK([1.2, 0.8], k) : "") + "/>";
      if (P.partida && isFinite(P.partida[0]) && isFinite(P.partida[1])) {
        var x = P.partida[0], y = P.partida[1], r = 1.4 * k;
        if (evDe(e).piso) {   /* as duas setas ortogonais (direita e abaixo) e o ponto */
          var La = 8 * k, ah = 1.6 * k;
          g += '<g class="d2-pag-setas"><path d="M' + n4(x) + " " + n4(y) + "L" + n4(x + La) + " " + n4(y) + "M" + n4(x + La - ah) + " " + n4(y - ah * 0.6) + "L" + n4(x + La) + " " + n4(y) + "L" + n4(x + La - ah) + " " + n4(y + ah * 0.6) +
               "M" + n4(x) + " " + n4(y) + "L" + n4(x) + " " + n4(y + La) + "M" + n4(x - ah * 0.6) + " " + n4(y + La - ah) + "L" + n4(x) + " " + n4(y + La) + "L" + n4(x + ah * 0.6) + " " + n4(y + La - ah) +
               '" fill="none" stroke-width="' + n4(PX_NUCLEO) + '" ' + NS + ' style="stroke:#111111"/><circle cx="' + n4(x) + '" cy="' + n4(y) + '" r="' + n4(0.7 * k) + '" style="fill:#111111;stroke:none"/></g>';
        }
        g += '<g class="d2-pag-part" data-d2-pag-part="1"><circle cx="' + n4(x) + '" cy="' + n4(y) + '" r="' + n4(r) + '" fill="none" stroke-width="' + n4(pena.marca || pena.vista) + '" ' + NS + "/>" +
             '<path d="M' + n4(x - 2 * r) + " " + n4(y) + "L" + n4(x + 2 * r) + " " + n4(y) + "M" + n4(x) + " " + n4(y - 2 * r) + "L" + n4(x) + " " + n4(y + 2 * r) + '" fill="none" stroke-width="' + n4(pena.vista) + '" ' + NS + "/></g>";
      }
      /* em duas linhas: numa só o recado passava por cima da parede no cômodo estreito */
      /* ⚠ 21/12/2026: o aviso "PAGINAÇÃO DESATUALIZADA" é da planta de PAGINAÇÃO DE PISO; nos outros estilos com estilo escolhido (Arquitetônica, Caderno…) não aparece
         (vista LEGADA, sem estilo gravado, segue o desenho de sempre; com estilo explícito — mesmo hidro/forro/estrutural, que não pintam nada — só a Paginação de piso leva o aviso) */
      if (P.velha && P.aviso && isFinite(P.aviso[0]) && isFinite(P.aviso[1]) && ((!e.estiloVista && !e.estiloEscolhido) || evDe(e).piso))
        g += txt(P.aviso[0], P.aviso[1] + 7.5 * k, mmL(e, 2.2) * k, esc("PAGINAÇÃO DESATUALIZADA"), "d2-pag-aviso", "middle") +
             txt(P.aviso[0], P.aviso[1] + (e.letraMin ? 12 : 10.5) * k, mmL(e, 2.2) * k, esc("— REPAGINAR"), "d2-pag-aviso", "middle");
      s += g + "</g>";
    });
    (pg.paredes || []).forEach(function (W) {
      if (!W || !W.a || !W.b) return;
      var dd = "M" + n4(W.a[0]) + " " + n4(W.a[1]) + "L" + n4(W.b[0]) + " " + n4(W.b[1]);
      (W.marcas || []).forEach(function (m) { dd += "M" + n4(m[0]) + " " + n4(m[1]) + "L" + n4(m[2]) + " " + n4(m[3]); });
      s += '<g class="d2-pag-par' + (W.velha ? " d2-pag-velha" : "") + '" data-d2-pag-par="' + esc(W.id) + '"><path d="' + dd + '" fill="none" class="d2-pag-rev" stroke-width="' + n4(pena.vista) + '" ' + NS + (W.velha ? tracoK([1.2, 0.8], k) : "") + "/></g>";
    });
    return s ? '<g class="d2-paginacao">' + s + "</g>" : "";
  }
  /* o NORTE: círculo de 12 mm de papel, seta com metade cheia, N na ponta. n = { dx, dz } para onde aponta o norte verdadeiro na planta */
  /* A LINHA DE TERRA DO CORTE (js/bimgrafico.js chao): traço grosso e, embaixo dele, grupos de três tracinhos a 45° de 2 mm de papel, a cada 9 mm. Debaixo da laje e do bloco não vai tracinho */
  /* o corpo do solo no modelo de vista pronto (pontilhado ou cheio), por baixo de tudo */
  function svgChaoCorpo(ch, e) {   /* o espelho d'água (5º campo) não é solo: a piscina aparece pintada pela foto */
    var k = e.escala / 1000, B = motorVisual(), C = VIS.chao;
    return B.chao(VIS, (ch.segs || []).filter(function (q) { return !q[4]; }).map(function (q) { return [q[0] / k, q[1] / k, q[2] / k, q[3] / k]; })).corpos.map(function (P) {
      var D = "M" + P.map(function (q) { return n4(q[0] * k) + " " + n4(q[1] * k); }).join("L") + "Z";
      return (C.fundo ? '<path d="' + D + '" fill="' + C.fundo + '" class="d2-vs-chao" style="stroke:none"/>' : "") + (C.modelo === "pontos" ? '<path d="' + D + '" fill="url(#d2-hach-vp)" class="d2-vs-chao" style="stroke:none"/>' : "");
    }).join("");
  }
  /* a foto pintada da vista (js/bimvisualfundo.js), na mesma moldura do desenho */
  function svgFundo(im) {
    return '<image class="d2-fundo-img" x="' + n4(im.x) + '" y="' + n4(im.y) + '" width="' + n4(im.w) + '" height="' + n4(im.h) + '" preserveAspectRatio="none"' + (im.chave ? ' data-im="' + esc(im.chave) + '"' : "") + ' style="pointer-events:none" href="' + im.url + '"/>';
  }
  /* o que o modelo de vista muda nos DADOS do desenho: a marca, a unidade e a letra das cotas postas pelo motor de cotas (P7) e, no modelo sem cota, a saída delas. Devolve cópia */
  function dadosVisual(d, e) {
    /* no corte, a fundação que está ATRÁS do plano e debaixo da terra sai: o modelo desenha o solo. A que o plano corta fica */
    if (d.tipo === "corte" && d.chao && d.chao.segs && d.chao.segs.length && d.linhasK && d.linhasK.length === (d.linhas || []).length) {
      var yT = Math.min.apply(null, d.chao.segs.map(function (q) { return Math.min(q[1], q[3]); })) - 0.005, d1 = {}, kd; for (kd in d) d1[kd] = d[kd]; d1.linhas = []; d1.linhasK = [];
      d.linhas.forEach(function (l, i) { if ((e.visualTipo === "elevacao" || /^OST_Structural(Foundation|Columns|Framing)\b/.test(d.linhasK[i] || "")) && l[1] > yT && l[3] > yT) return; d1.linhas.push(l); d1.linhasK.push(d.linhasK[i]); });
      if (VIS.chao.modelo === "linha") d1.cortes = (d.cortes || []).filter(function (c) { return !/^IFC(FOOTING|PILE)/i.test(String(c.ifc || c.t || "")) || !c.pts.every(function (p) { return p[1] > yT; }); });   /* sem corpo de solo, a sapata cortada ficava solta no papel */
      d = d1;
    }
    var A = d.anotP7; if (!A || !A.itens) return d;
    var o = {}, a = {}, q, C = VIS.cota, ver = e.cotas !== false || (e.visualCotas != null ? e.visualCotas : C.ver); for (q in d) o[q] = d[q]; for (q in A) a[q] = A[q];
    a.itens = A.itens.filter(function (x) { return ver || !x || !x.it || x.it.tipo !== "cota"; }).map(function (x) {
      if (!x || !x.it || x.it.tipo !== "cota" || !x.t) return x; var n = {}, t = {}, z; for (z in x) n[z] = x[z]; for (z in x.t) t[z] = x.t[z];
      if (t.marca !== "nenhuma") t.marca = C.marca; t.texto = Math.max(C.texto, e.letraMin || 0); if (C.unidade && t.unidade && /^(linear|alinhada|radial|diametro|arco)?$/.test(x.it.cota || "")) { t.unidade = C.unidade; t.casas = C.casas != null ? C.casas : t.casas; } delete t.cor; n.t = t; return n;
    });
    o.anotP7 = a; return o;
  }
  function svgChao(ch, e, pena) {
    var k = e.escala / 1000, l = "", t = "", ag = "", C = 2 * k, passo = 9 * k, tira = ch.tira || [];
    function livre(x, y) { return !tira.some(function (b) { return x + C * 0.5 > b[0] && x - C * 1.5 < b[1] && y < b[3] && y + C > b[2]; }); }
    (ch.segs || []).forEach(function (s) {
      if (s[4]) { ag += "M" + n4(s[0]) + " " + n4(s[1]) + "L" + n4(s[2]) + " " + n4(s[3]); return; }
      l += "M" + n4(s[0]) + " " + n4(s[1]) + "L" + n4(s[2]) + " " + n4(s[3]);
      var L = s[2] - s[0], n, x, y, j;
      for (n = Math.ceil(s[0] / passo); n * passo <= s[2]; n++) for (j = 0; j < 3; j++) {
        x = n * passo + j * 1.1 * k; if (x < s[0] + C || x > s[2]) continue; y = s[1] + (s[3] - s[1]) * (x - s[0]) / L;
        if (livre(x, y)) t += "M" + n4(x) + " " + n4(y) + "L" + n4(x - C) + " " + n4(y + C);
      }
    });
    ag = ag ? '<path d="' + ag + '" fill="none" class="d2-vista" data-mm="0.13" stroke-width="' + (VIS ? PX_FINA : pena.vista) + '" ' + NS + "/>" : "";
    if (VIS) return '<g class="d2-chao">' + ag + (t && VIS.chao.modelo === "tracinhos" ? '<path d="' + t + '" fill="none" class="d2-chao-t" stroke-width="' + PX_FINA + '" ' + NS + "/>" : "") + '<path d="' + l + '" fill="none" class="d2-chao-l" data-mm="' + VIS.chao.pena + '" stroke-width="' + n4(VIS.chao.pena * PX_MM) + '" ' + NS + "/></g>";
    return '<g class="d2-chao">' + ag + (t ? '<path d="' + t + '" fill="none" class="d2-chao-t" stroke-width="' + pena.vista + '" ' + NS + "/>" : "") + '<path d="' + l + '" fill="none" class="d2-chao-l" stroke-width="' + n4(pena.corte * 1.4) + '" ' + NS + "/></g>";
  }
  function svgNorte(n, x, y, R, k, pena, e) {
    var L = Math.sqrt(n.dx * n.dx + n.dz * n.dz) || 1, ux = n.dx / L, uy = n.dz / L, h = mmL(e, 3) * k;
    function pt(a, b) { return n4(x + ux * a * R - uy * b * R) + " " + n4(y + uy * a * R + ux * b * R); }
    var ponta = pt(0.9, 0), dobra = pt(-0.35, 0), pw = n4(pena.marca || pena.cota), lt = R + h * 0.95;
    return '<g class="d2-norte"><circle cx="' + n4(x) + '" cy="' + n4(y) + '" r="' + n4(R) + '" class="d2-norte-c" stroke-width="' + pw + '" ' + NS + "/>" +
      '<path d="M' + ponta + "L" + pt(-0.7, -0.5) + "L" + dobra + 'Z" class="d2-norte-p" stroke-width="' + pw + '" ' + NS + "/>" +
      '<path d="M' + ponta + "L" + pt(-0.7, 0.5) + "L" + dobra + 'Z" class="d2-norte-c" stroke-width="' + pw + '" ' + NS + "/>" +
      txt(x + ux * lt, y + uy * lt + h * 0.36, h, "N", "d2-norte-tx", "middle") + "</g>";
  }
  /* a legenda das PROJEÇÕES: amostra do traço na cor da categoria + o nome (o mesmo traço do desenho) */
  function svgProjLegenda(cats, x, y, k, pena, e) {
    var s = txt(x, y + 3 * k, mmL(e, 2.8) * k, "PROJEÇÕES", "d2-amb-leg-tit"), w = Math.round(pena.vista * 1.25 * 1000) / 1000;
    (cats || []).forEach(function (c, i) {
      var es = ACIMA_PROJ_ESTILO[c]; if (!es) return;
      var yy = y + 7 * k + i * 6 * k + 2.1 * k;
      s += '<path d="M' + n4(x) + " " + n4(yy) + "L" + n4(x + 8 * k) + " " + n4(yy) + '" fill="none" stroke="' + es.cor + '" style="stroke:' + (VIS ? VIS.meio : ACIMA_TINTA) + '" stroke-width="' + w + '" ' + NS + tracoK(es.traco, k) + ' class="d2-proj-leg-l" data-d2-proj-leg="' + c + '"/>';
      s += txt(x + 10 * k, yy + 1.2 * k, mmL(e, 2.4) * k, esc(es.rotulo), "d2-amb-leg-tx");
    });
    return '<g class="d2-proj-legenda">' + s + "</g>";
  }
  function svgAmbLegenda(leg, x, y, k, pena, e) {
    var s = txt(x, y + 3 * k, mmL(e, 2.8) * k, esc(String(leg.titulo || "").toUpperCase()), "d2-amb-leg-tit");
    leg.itens.forEach(function (it, i) {
      var yy = y + 7 * k + i * 6 * k;
      s += '<rect x="' + n4(x) + '" y="' + n4(yy) + '" width="' + n4(8 * k) + '" height="' + n4(4.2 * k) + '" ' + fillCor(it) + ' stroke-width="' + pena.cota + '" ' + NS + ' class="d2-amb-leg-cor"/>';
      s += txt(x + 10 * k, yy + 3.3 * k, mmL(e, 2.4) * k, esc(it.rotulo), "d2-amb-leg-tx");
    });
    return '<g class="d2-amb-legenda">' + s + "</g>";
  }

  function corOk(c) { return /^#[0-9a-fA-F]{3,8}$/.test(String(c || "")) ? c : "#333333"; }
  /* PARIDADE (18/10/2026): a planta ALTO das instalações é a vista ortográfica da própria cena 3D (js/biminstsombra.js):
     uma imagem sombreada por elemento, na moldura do eixo dele (rotate), por baixo das arestas em vetor. O PDF/DXF
     levam as arestas (vetor); a imagem é da tela e da folha impressa por imagem. */
  function svgInstImagens(lista, clip) {
    var s = "";
    (lista || []).forEach(function (im) {
      if (!im || !im.href) return;
      /* DISCIPLINA DA VISTA (17/11/2026): a imagem de uma peça de OUTRA disciplina (im.fundo, marcado em js/bimmodelovista.js posExtracao) sai esmaecida e em cinza — o meio-tom do raster */
      s += '<image href="' + esc(im.href) + '" x="' + n4(im.x) + '" y="' + n4(im.y) + '" width="' + n4(im.w) + '" height="' + n4(im.h) + '" preserveAspectRatio="none"' + (im.fundo ? ' opacity="0.35" style="filter:grayscale(1)" data-d2-fundo="1"' : "") +
        (Math.abs(+im.ang || 0) > 1e-6 ? ' transform="rotate(' + n4(+im.ang) + ')"' : "") + (im.u ? ' data-d2-inst-img="' + esc(im.u) + '"' : "") + "/>";
    });
    if (!s) return "";
    if (clip) {   /* o recorte da vista corta a imagem na borda (como corta o vetor) */
      var cid = "d2ic" + (++svgInstImagens.n);
      return '<defs><clipPath id="' + cid + '"><rect x="' + n4(clip[0]) + '" y="' + n4(clip[1]) + '" width="' + n4(clip[2] - clip[0]) + '" height="' + n4(clip[3] - clip[1]) + '"/></clipPath></defs>' +
        '<g class="d2-inst-img" clip-path="url(#' + cid + ')">' + s + "</g>";
    }
    return '<g class="d2-inst-img">' + s + "</g>";
  }
  svgInstImagens.n = 0;
  /* MODELO DE VISTA DE INSTALAÇÕES (js/bimvisualinst.js): { V, I } quando a vista tem um; null = a cor de sempre */
  function visInst(e) { var B = e && e.visual ? motorVisual() : null, V = B && B.existe(e.visual) ? B.ler(e.visual, e.visualTipo, e.visualTudo) : null, I = V && V.inst ? global.BimVisualInst || null : null; return I ? { V: V, I: I } : null; }
  function svgInst(ins, k, pena, e) {
    var s = '<g class="d2-inst">', vi = visInst(e);
    if (vi) { var sv = ins; ins = {}; ["linhas", "simbolos", "setas", "textos"].forEach(function (g) { ins[g] = (sv[g] || []).filter(function (x) { return x.sistema ? !vi.I.esconde(vi.V, x.sistema) : vi.V.tudo || vi.V.inst.disc !== "eletrica"; /* sem sistema = o nome das caixas do hidro */ }).map(function (x) { if (x.aviso) return x; /* ⚠ declividade abaixo da mínima: o vermelho é recado */ var c = x.sistema ? (g === "textos" ? vi.I.corRotulo : vi.I.corTubo)(vi.V, x.sistema, x.cor) : vi.V.inst.rotulo || x.cor, y; if (c === x.cor) return x; y = {}; for (var kx in x) y[kx] = x[kx]; y.cor = c; return y; }); }); }
    (ins.linhas || []).forEach(function (l) {
      var q = l.seg || [];
      s += '<line x1="' + n4(q[0]) + '" y1="' + n4(q[1]) + '" x2="' + n4(q[2]) + '" y2="' + n4(q[3]) + '" stroke="' + corOk(l.cor) + '"' + (l.fundo ? ' style="stroke:var(--d2-meiotom,#9aa0a6)" data-d2-fundo="1"' : "") + ' stroke-width="' + n4(l.chamada || l.fina ? pena.vista * 0.7 : pena.corte * 0.8) + '" ' + NS +   /* linha de chamada de rótulo e linha de referência (RP): finas */
        (l.tracejado ? tracoK([3, 1.5], k) : "") + (l.chamada ? ' data-d2-chamada="1"' : "") + ' data-d2-inst="' + esc(l.id) + '"/>';   /* JUNÇÃO 18/10/2026: a chamada se distingue do traço de instalação */
    });
    (ins.simbolos || []).forEach(function (m) {
      var cor = m.fundo ? "#9aa0a6" : corOk(m.cor), r = Math.max(+m.r || 0, 0.6 * k);   /* fundo: meio-tom da disciplina da vista */
      if (m.tipo === "caixa") s += '<rect x="' + n4(m.x - r) + '" y="' + n4(m.y - r) + '" width="' + n4(2 * r) + '" height="' + n4(2 * r) + '" fill="none" stroke="' + cor + '" stroke-width="' + pena.vista + '" ' + NS + ' data-d2-inst="' + esc(m.id) + '"/>';
      else s += '<circle cx="' + n4(m.x) + '" cy="' + n4(m.y) + '" r="' + n4(r) + '" fill="' + (m.tipo === "conexao" ? cor : "none") + '" stroke="' + cor + '" stroke-width="' + pena.vista + '" ' + NS + ' data-d2-inst="' + esc(m.id) + '"/>';
    });
    /* SETA DE ESCOAMENTO (F4, js/hidetiquetas.js): triângulo cheio na cor do sistema, no sentido em que a água corre */
    (ins.setas || []).forEach(function (m) {
      var cor = m.fundo ? "#9aa0a6" : corOk(m.cor);
      s += '<polygon points="' + (m.pts || []).map(function (q) { return n4(q[0]) + "," + n4(q[1]); }).join(" ") + '" fill="' + cor + '" stroke="' + cor + '" stroke-width="' + pena.vista + '" ' + NS + ' class="d2-seta-esc" data-d2-inst="' + esc(m.id) + '"/>';
    });
    (ins.textos || []).forEach(function (t) {
      var h = mmL(e, 1.8) * k, sc = h / 100;
      s += '<text x="0" y="0" font-size="100" text-anchor="middle" fill="' + corOk(t.cor) + '" class="d2-inst-tx" transform="translate(' + n4(t.x) + " " + n4(t.y - 0.6 * k) + ") rotate(" + n4(+t.rot || 0) + ") scale(" + n4(sc) + ')">' + esc(t.t) + "</text>";
    });
    return s + "</g>";
  }

  /* PLANTA ELÉTRICA "COMO NO PROJETO" (18/12/2026, js/eleprancharef.js plantaPrimitivas): o desenho da prancha elétrica — o arco de cada ligação, os
     símbolos, as marcas de fiação sempre horizontais, as chamadas e os rótulos — em coordenadas do modelo (x, z em metros, como a camada de instalação).
     A pena vem em mm de papel e sai em px sem escalar com o zoom (NS); o texto em corpo 100 encolhido, como o das cotas. data-d2-eleref = a camada
     (eletrodutos, simbolos, fiacao, textos, ambientes), data-d2-arco = a ligação em arco: é por eles que o e2e confere o que a vista mostra */
  function svgEleRef(er, k, e) {
    var s = '<g class="d2-eleref">', vi = visInst(e);
    function pts(l) { return (l || []).map(function (q) { return n4(q[0]) + "," + n4(q[1]); }).join(" "); }
    (er.itens || []).forEach(function (it) {
      var cam = ' data-d2-eleref="' + esc(it.camada || "") + '"' + (it.peca != null ? ' data-d2-peca="edit:' + esc(it.peca) + '"' : ""), cor = corOk(vi ? vi.I.corEle(vi.V, it.camada, it.cor) : it.cor), w = p6Px(vi ? vi.I.penaEle(vi.V, it.camada, +it.peso || 0.18) : +it.peso || 0.18);
      if (it.tipo === "linha" || it.tipo === "arco") s += "<" + (it.fechado ? "polygon" : "polyline") + ' points="' + pts(it.pts) + '" fill="none" stroke="' + cor + '" stroke-width="' + w + '" ' + NS + (it.traco && it.traco.length ? tracoK(it.traco, k) : "") + (it.tipo === "arco" ? ' data-d2-arco="1"' : "") + cam + "/>";
      else if (it.tipo === "poligono") s += '<polygon points="' + pts(it.pts) + '" fill="' + cor + '" stroke="none"' + cam + "/>";
      else if (it.tipo === "circulo" && it.c) s += '<circle cx="' + n4(it.c[0]) + '" cy="' + n4(it.c[1]) + '" r="' + n4(+it.r || 0) + '" fill="' + (it.cheio ? cor : "none") + '" stroke="' + cor + '" stroke-width="' + w + '" ' + NS + cam + "/>";
      else if (it.tipo === "texto") {
        var an = it.al === "C" ? "middle" : (it.al === "D" ? "end" : "start");
        s += '<text x="0" y="0" font-size="100" text-anchor="' + an + '" fill="' + cor + '" class="d2-eleref-tx"' + cam + ' transform="translate(' + n4(it.x) + " " + n4(it.z) + ")" + (it.rot ? " rotate(" + n4(+it.rot) + ")" : "") + " scale(" + n4((e && e.letraMin ? Math.max(+it.altura || 0.1, e.letraMin * k) : (+it.altura || 0.1)) / 100) + ')">' + esc(it.texto) + "</text>";
      }
    });
    return s + "</g>";
  }

  /* escala que cabe numa folha A1 (≈ 800 × 560 mm úteis), nunca maior que 1:50 */
  function escalaQueCabe(larguraM, alturaM) {
    var precisa = Math.max(larguraM * 1000 / 800, alturaM * 1000 / 560);
    for (var i = 0; i < ESCALAS.length; i++) if (ESCALAS[i] >= 50 && ESCALAS[i] >= precisa) return ESCALAS[i];
    return ESCALAS[ESCALAS.length - 1];
  }

  /* letra do próximo corte: A, B, … Z, AA, AB … (pula as já usadas) */
  function proximaLetra(usadas) {
    var u = {}; (usadas || []).forEach(function (x) { u[String(x).toUpperCase()] = 1; });
    for (var i = 0; i < 702; i++) {
      var s = i < 26 ? String.fromCharCode(65 + i) : String.fromCharCode(64 + Math.floor(i / 26)) + String.fromCharCode(65 + (i % 26));
      if (!u[s]) return s;
    }
    return "?";
  }

  /* =====================================================================
   * P6 — ESTILOS DE OBJETO, PENAS E PADRÕES RA (Frente A do plano do
   * BIM, seção 3.3). Só DESENHA: quem decide a categoria de
   * cada contorno/aresta, o V/G e o meio-tom é o js/bimmodelovista.js, que
   * entrega `extra.p6` = { escala, nivelDetalhe, penas (data/penas-ra.json),
   * padroes (padroesLinha), preenchimentos, estilos: { chave: { proj, corte
   * (índice da pena 1–16), cor, padrao, preench, meioTom, visivel } } } e o
   * desenho com `cortes[i].k` e `linhasK[i]` (a chave de estilo).
   * PENA: mm de PAPEL pela tabela da escala; na tela, px = mm × 96/25,4
   * (vector-effect: a linha não engorda com o zoom) e o mm vai em `data-mm`
   * para o PDF/DXF. PADRÃO de linha e PREENCHIMENTO em mm de papel → metros
   * do desenho (× escala/1000): trocar a escala muda o traço, como no papel.
   * ===================================================================== */
  var P6_PX_MM = 96 / 25.4;
  function p6ColunaEscala(penas, escala) {
    var ks = (penas && penas.escalas) || [], best = null, bd = Infinity;
    ks.forEach(function (s) { var dd = Math.abs(Math.log(s) - Math.log(escala)); if (dd < bd - 1e-12) { bd = dd; best = s; } });
    return best;
  }
  function p6PenaMm(penas, n, escala) {
    var col = p6ColunaEscala(penas, escala), t = penas && penas.tabela && penas.tabela[String(col)];
    n = Math.max(1, Math.min(16, Math.round(+n) || 1));
    return t && t[n - 1] != null ? t[n - 1] : 0.25;
  }
  /* a pena EFETIVA da vista: a do estilo de objeto × o fator de "Espessura das linhas" */
  function p6PenaEf(penas, n, e) {
    var mm = p6PenaMm(penas, n, e.escala), f = fatorPena(e.pena);
    return f === 1 ? mm : Math.round(mm * f * 10000) / 10000;
  }
  function p6Px(mm, penas) {
    var px = mm * ((penas && penas.pxPorMm) || P6_PX_MM), min = (penas && penas.pxMinimo) || 0.5;
    return Math.round(Math.max(min, px) * 1000) / 1000;
  }
  function p6Traco(padroes, id, escala) {
    var pd = padroes && padroes[id]; if (!pd || !pd.mm || !pd.mm.length) return "";
    var k = escala / 1000;
    return pd.mm.map(function (v) { return n4(Math.max(0.0001, Math.abs(+v) * k)); }).join(" ");
  }
  var P6_TINTA = "var(--d2-tinta,#111111)", P6_MEIO = "var(--d2-meiotom,#9aa0a6)";
  /* TRANSPARÊNCIA do V/G (0–100, js/bimmodelovista.js): vira o opacity do traço e do preenchimento da categoria */
  function p6Op(s) { var t = Math.round(+s.transp || 0); return t > 0 && t <= 100 ? ' opacity="' + n4(Math.max(0, 1 - t / 100)) + '"' : ""; }
  /* os cinzas ESCUROS do padrão gráfico sumiriam no papel escuro do tema: saem por variável (css/bim-revit.css clareia no escuro); folha e PDF usam o reserva */
  var P6_ESCUROS = { "#2f3338": "esq", "#3d4248": "cob", "#4a4f55": "esc", "#5f656c": "lou", "#6b7178": "piso" };
  function p6Cor(s) {
    if (s.meioTom) return s.corMeio || P6_MEIO; var c = s.cor && String(s.cor).toLowerCase(); if (!c || c === "#000000") return P6_TINTA;
    return P6_ESCUROS[c] ? "var(--d2-t-" + P6_ESCUROS[c] + "," + c + ")" : corOk(s.cor);
  }
  /* a cor de quem é CORTADO: a mesma da categoria ou, no padrão gráfico com hierarquia, a de corte (js/bimmodelovista.js estiloCategoria) */
  function corDeCorte(s) { return s && s.corCorte && !s.meioTom && s.cor === s.corBase ? s.corCorte : s && s.cor; }
  function p6CorCorte(s) { return s.meioTom ? s.corMeio || P6_MEIO : p6Cor({ cor: corDeCorte(s) }); }
  /* CLARO PRIMEIRO, PRETO POR CIMA (js/bimgrafico.js): duas peças dividem a mesma aresta e a última pintada é a que se vê */
  function p6Claridade(s) {
    if (s.meioTom) return 255; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(s.cor || ""));
    return m ? Math.round((parseInt(m[1], 16) * 299 + parseInt(m[2], 16) * 587 + parseInt(m[3], 16) * 114) / 1000) : 0;
  }
  function p6Padrao(id, pr, k, mt, corMat) {
    if (!pr || pr.tipo !== "padrao" || !(pr.w > 0) || !(pr.h > 0)) return "";
    var cor = mt ? P6_MEIO : (corMat ? corOk(corMat) : P6_TINTA), okD = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]*$/;   /* MATERIAIS: a cor do padrão do material do projeto */
    var tr = okD.test(pr.traco || "") ? pr.traco : "", ch = okD.test(pr.cheio || "") ? pr.cheio : "";
    return '<pattern id="d2p6-' + esc(id) + (mt ? "-mt" : "") + (corMat && !mt ? "-c" + esc(String(corMat).replace("#", "")) : "") + '" patternUnits="userSpaceOnUse" width="' + n4(pr.w * k) + '" height="' + n4(pr.h * k) + '"' +
      (pr.rot ? ' patternTransform="rotate(' + (+pr.rot || 0) + ')"' : "") + '><g transform="scale(' + (Math.round(k * 1e7) / 1e7) + ')">' +
      (tr ? '<path d="' + tr + '" fill="none" stroke-width="' + (+pr.espessura || 0.09) + '" style="stroke:' + cor + '"/>' : "") +
      (ch ? '<path d="' + ch + '" style="fill:' + cor + '"/>' : "") + "</g></pattern>";
  }
  /* CONCRETO do detalhe (só nele): fundo cinza-claro, pedrinhas pequenas em contorno e risquinhos, esparsos e irregulares
     (o desenho de prancha aprovado). `piso` = a faixa do acabado, com uma ou outra pedra. Medidas em mm de papel. */
  var DET_PEDRAS = "M1.2 1.9L1.8 1.5L2 2.1L1.5 2.4Z M6.7 .9L7.5 1.2L6.9 1.6Z M11.9 3.1L12.3 3.7L11.6 3.6Z M3.9 5.8L4.6 5.3L4.7 5.9Z M9.6 6.8L10.1 6.7L10.3 7.2L9.8 7.3Z M.9 8.9L1.4 9.5L.7 9.6Z M7.3 9.5L8 9.4L7.8 10Z M13.3 8.5L13.7 8.3L14 8.9L13.5 9.2Z";
  var DET_RISCOS = "M4.3 1.2L4.6 1.4 M9.3 2.3L9.4 2.7 M13.9 1.1L14.3 .9 M2.1 4.3L2.5 4.2 M7.4 4.1L7.7 4.4 M14.2 5.4L14.3 5.8 M6.3 7.3L6.7 7.2 M2.9 7.4L3.1 7.7 M12.1 6.2L12.4 6.5 M4.5 9.1L4.8 9.3 M10.8 9.8L11.2 9.7 M.6 6.1L.8 5.8 M5.4 2.9L5.5 3 M10.3 4.9L10.4 5";
  var DET_PISO = "M3.2 .6L3.8 .8L3.2 1.1Z M11.3 1.1L11.9 .8L11.9 1.4Z M7.2 1.3L7.5 1.4 M14.3 .6L14.6 .8 M.8 1.5L1.1 1.3";
  function detPadrao(id, k, w, h, pedras, riscos, semFundo) {
    return '<pattern id="' + id + '" patternUnits="userSpaceOnUse" width="' + n4(w * k) + '" height="' + n4(h * k) + '">' + (semFundo ? "" : '<rect width="' + n4(w * k) + '" height="' + n4(h * k) + '" fill="#e8e8e8"/>') +
      '<g transform="scale(' + (Math.round(k * 1e7) / 1e7) + ')"><path d="' + pedras + (riscos ? " " + riscos : "") + '" fill="none" stroke="#7d7d7d" stroke-width="0.07" style="stroke:#7d7d7d;fill:none"/></g></pattern>';
  }
  /* SUBJACENTE: o contorno cortado e as linhas do outro nível, num cinza só e sem pegar o clique */
  function svgSubj(s) {
    var L = "", C = "";
    ((s && s.linhas) || []).forEach(function (l) { L += "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]); });
    ((s && s.cortes) || []).forEach(function (c) { C += caminho(c.pts, !!c.fechado, c.arcos); });
    if (!L && !C) return "";
    return '<g class="d2-subj" opacity="0.5" style="pointer-events:none">' +
      (L ? '<path d="' + L + '" fill="none" stroke-width="0.7" ' + NS + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") +
      (C ? '<path d="' + C + '" fill="none" stroke-width="1" ' + NS + ' style="stroke:var(--d2-meiotom,#9aa0a6)"/>' : "") + "</g>";
  }
  /* DETALHE por retângulo (js/detalhecorte.js elementos): camadas da parede, piso acabado, ponta de tubo em S com meia
     elipse e a QUEBRA grossa com zigue-zague nas bordas em que a peça continua. Só existe na vista de detalhe. */
  function svgDetalhe(dt, k, penas) {
    var DC = global.DetalheCorte; if (!dt || !DC) return "";
    function wd(mm) { return ' stroke-width="' + p6Px(mm, penas) + '" ' + NS; }
    function ret(x0, x1, y0, y1, fill, mm, cls) {
      return '<rect x="' + n4(x0) + '" y="' + n4(y0) + '" width="' + n4(x1 - x0) + '" height="' + n4(y1 - y0) + '" fill="' + fill + '" class="' + cls + '"' + wd(mm) + ' style="stroke:' + P6_TINTA + '"/>';
    }
    var s = "";
    /* reboco e revestimento: brancos por cima da hachura (ela é do NÚCLEO); o núcleo só ganha as duas linhas */
    (dt.camadas || []).forEach(function (c) { s += ret(c.x0, c.x1, c.y0, c.y1, c.nucleo ? "none" : "#ffffff", 0.18, c.nucleo ? "d2-det-nucleo" : "d2-det-camada"); });
    if ((dt.faixa || []).length) s += "<defs>" + detPadrao("d2p6-det-piso", k, 15, 2.2, DET_PISO, "") + "</defs>";
    (dt.faixa || []).forEach(function (f) {
      s += '<rect x="' + n4(f.x0) + '" y="' + n4(f.y0) + '" width="' + n4(f.x1 - f.x0) + '" height="' + n4(f.y1 - f.y0) + '" fill="url(#d2p6-det-piso)" class="d2-det-piso"' + wd(0.18) + ' style="stroke:#8c8c8c"/>';
    });
    (dt.pontas || []).forEach(function (p) {
      var g = DC.pontaSVG(p), cor = corOk(p.cor);
      s += '<path d="' + g.recuo + '" fill="#ffffff" stroke="none" class="d2-det-recuo"/>' +
        '<path d="' + g.lobo + '" fill="' + cor + '" stroke="none" class="d2-det-lobo"/>' +
        '<path d="' + g.boca + '" fill="#ffffff" class="d2-det-boca"' + wd(0.25) + ' style="stroke:' + P6_TINTA + '"/>' +
        '<path d="' + g.contorno + '" fill="none" class="d2-det-s"' + wd(0.25) + ' style="stroke:' + P6_TINTA + '"/>';
    });
    (dt.quebras || []).forEach(function (q) {
      s += '<path d="' + caminho(q, false) + '" fill="none" class="d2-det-quebra" stroke-linejoin="miter"' + wd(0.5) + ' style="stroke:' + P6_TINTA + '"/>';
    });
    return '<g class="d2-detalhe" style="pointer-events:none">' + s + "</g>";
  }
  /* AS PAREDES UNIDAS da vista com estilo por categoria: chave → bordasParedes. Fonte única da tela, da folha e do DXF (js/bimdxf.js). */
  function p6Paredes(d, e) {
    var gW = {}, o = {}; if (evDe(e).cam) return o;   /* caderno: as camadas desenham as linhas por cima */
    (d.cortes || []).forEach(function (c) {
      if (!c.fechado || (e.convencao && c.fase)) return;
      var key = c.k || "_"; if (/^OST_Walls/.test(key) && key.indexOf("|inst:") < 0) (gW[key] = gW[key] || []).push(c);
    });
    /* o mesmo buraco de canto, que nas paredes unidas vem como um furo de 2 a 3 cm da peça */
    if (e && PAREDES_FOLHA[e.parede]) Object.keys(gW).forEach(function (key) {
      gW[key] = gW[key].filter(function (c) {
        if (c.pts.length > 5 || c.arcos) return true; var x = c.pts.map(function (q) { return q[0]; }), y = c.pts.map(function (q) { return q[1]; }), w = Math.max.apply(null, x) - Math.min.apply(null, x), h = Math.max.apply(null, y) - Math.min.apply(null, y);
        return Math.min(w, h) > VAO_CANTO || Math.max(w, h) > 0.3 || !gW[key].some(function (o) { return o !== c && o.u === c.u && o.pts.length > 4; });
      });
    });
    Object.keys(gW).forEach(function (key) { var b = bordasParedes(gW[key], d.p6Recorte, !!(e && PAREDES_FOLHA[e.parede])); if (b) o[key] = b; });
    return o;
  }
  /* o corpo do desenho (o que se VÊ e o que é CORTADO) agrupado por chave de estilo */
  function p6Corpo(d, e, p6, alvFrente) {
    var k = e.escala / 1000, est = p6.estilos || {}, penas = p6.penas, gL = {}, gF = {}, gA = {}, usados = {}, defs = "", gB = p6Paredes(d, e), gT = {}, gR = {}, temS = {};   /* gB: as bordas das paredes unidas · gT/temS: o traço, quando há pedaço recortado (só preenche) · gR: os lados desse pedaço */
    function st(key) { return est[key] || est._ || { proj: 2, corte: 3, cor: "#000000", padrao: "continua", preench: "vazio" }; }
    (d.linhas || []).forEach(function (l, i) {
      var key = (d.linhasK && d.linhasK[i]) || "_";
      gL[key] = (gL[key] || "") + "M" + n4(l[0]) + " " + n4(l[1]) + "L" + n4(l[2]) + " " + n4(l[3]);
    });
    (d.cortes || []).forEach(function (c) {
      if (e.convencao && c.fase) return;   /* CONVENÇÃO DE REFORMA: o existente e o a demolir saem só na cor da convenção (svgFases) */
      var key = c.k || "_";
      var ehPar = /^OST_Walls/.test(key) && key.indexOf("|inst:") < 0, cam = caminho(c.pts, !!c.fechado, c.arcos);   /* CURVA: c.arcos */
      if (c.fechado) { gF[key] = (gF[key] || "") + cam; if (c.semContorno) temS[key] = 1; else gT[key] = (gT[key] || "") + cam; }
      else if (c.doRecorte && ehPar) gR[key] = (gR[key] || "") + cam;
      else gA[key] = (gA[key] || "") + cam;
    });
    /* os lados do pedaço recortado: na parede unida eles já estão no contorno (repetidos, a divisa fina do reboco voltava a ser traço forte) */
    Object.keys(gR).forEach(function (key) { if (!gB[key]) gA[key] = (gA[key] || "") + gR[key]; });
    /* o contorno por fora e a divisa do revestimento, no lugar do traço de cada contorno */
    function bordasP6(key, mm, w, cor, op, cls, solto) {
      var b = gB[key], s = "", mmD = Math.min(mm, p6PenaEf(penas, PENA_FINA, e));
      if (b.int && !(PAREDES_FOLHA[e.parede] && e.escala > PF_ESC_CAMADA)) s += '<path d="' + b.int + '" fill="none" class="d2-p6-divisa' + cls + '" data-cat="' + esc(key) + '" data-mm="' + mmD + '" stroke-width="' + p6Px(mmD, penas) + '" ' + NS + op + ' style="stroke:' + cor + solto + '"/>';
      if (b.ext) s += '<path d="' + b.ext + '" fill="none" class="d2-p6-contorno' + cls + '" data-cat="' + esc(key) + '" data-mm="' + mm + '" stroke-linecap="square" stroke-width="' + w + '" ' + NS + op + ' style="stroke:' + cor + solto + '"/>';
      return s;
    }
    var corpo = "", corteCima = -1;   /* BLOCOS NA PLANTA: daqui para a frente é instalação e o que vai por cima dela */
    function marcaCima() { if (corteCima < 0) corteCima = corpo.length; }
    function linhaP6(key) {
      var s = st(key); if (s.visivel === false || !gL[key]) return;
      var mm = p6PenaEf(penas, s.proj, e), tr = p6Traco(p6.padroes, s.padrao, e.escala), pdT = p6.padroes && p6.padroes[s.padrao];
      corpo += '<path d="' + gL[key] + '" class="d2-vista d2-p6-l" data-cat="' + esc(key) + '" data-mm="' + mm + '" stroke-width="' + p6Px(mm, penas) + '" ' + NS +
        (tr ? tracoAttr(pdT.mm, tr) : "") + p6Op(s) + ' style="stroke:' + p6Cor(s) + '"/>';
    }
    /* NÍVEL DE DETALHE (js/biminstnivel.js): a linha UNIFILAR das instalações (chave "|inst:") sai DEPOIS do corte —
       o tubo embutido na parede aparece por cima da hachura, como na prancha hidrossanitária */
    var ehInst = function (key) { return key.indexOf("|inst:") >= 0; };
    Object.keys(gL).sort(function (a, b) { return p6Claridade(st(b)) - p6Claridade(st(a)) || (a < b ? -1 : a > b ? 1 : 0); }).forEach(function (key) { if (!ehInst(key)) linhaP6(key); });
    if (alvFrente) corpo += alvFrente;   /* a alvenaria de frente (js/alvcorte.js): por cima do que se vê, por baixo do que está cortado e da instalação */
    var chC = {}, imgFeita = !(d.instImagens && d.instImagens.length); Object.keys(gF).concat(Object.keys(gA)).forEach(function (x) { chC[x] = 1; });
    /* o corte da instalação depois do da arquitetura (o tubo embutido não some debaixo da hachura da parede) */
    /* entre os de instalação, a ORDEM da apresentação vai depois de "|inst:" (p1 tubo, p2 conexão/caixa, p3 prumada) — o
       branco da conexão cobre a ponta do tubo e a prumada fica por cima da junção */
    var sufI = function (x) { var i = x.indexOf("|inst:"); return i >= 0 ? x.slice(i + 6) : x; };
    Object.keys(chC).sort(function (a, b) { var ia = ehInst(a) ? 1 : 0, ib = ehInst(b) ? 1 : 0; if (ia !== ib) return ia - ib; var sa = sufI(a), sb = sufI(b); return sa < sb ? -1 : sa > sb ? 1 : (a < b ? -1 : a > b ? 1 : 0); }).forEach(function (key) {
      if (ehInst(key)) marcaCima();
      if (!imgFeita && ehInst(key)) { imgFeita = true; corpo += svgInstImagens(d.instImagens, d.instClip); }   /* PARIDADE: a vista da cena por baixo do vetor */
      var s = st(key); if (s.visivel === false) return;
      if (s.oculto) {   /* PARIDADE: a forma 2D antiga fica só como ALVO DO CLIQUE no Alto (a cena desenha) */
        if (gF[key]) corpo += '<path d="' + gF[key] + '" fill="#000" fill-opacity="0" stroke="none" class="d2-p6-alvo" data-cat="' + esc(key) + '"/>';
        return;
      }
      var mm = p6PenaEf(penas, s.corte, e), w = p6Px(mm, penas), cor = p6CorCorte(s);
      var pr = (p6.preenchimentos || {})[s.preench], fill = "none";
      var detConc = !!d.detalhe && s.preench === "concreto";   /* DETALHE: o concreto da prancha aprovada, com contorno cinza fino */
      if (detConc) { cor = "#8c8c8c"; mm = 0.18; w = p6Px(mm, penas); }
      /* CORES POR CATEGORIA: o preenchimento da categoria (corCat) aparece também no nível de detalhe baixo — é o que a pessoa pediu para ver */
      if ((p6.nivelDetalhe !== "baixo" || s.corCat) && pr && !(d.detalhe && s.preench === "concreto")) {   /* no detalhe o concreto é o dele (abaixo) */
        if (pr.tipo === "solido") fill = s.meioTom ? "#cfd3d8" : corOk(s.corPreench || pr.cor);   /* MATERIAIS: corPreench = a cor do padrão do material do projeto */
        else if (pr.tipo === "padrao") {
          var pid = String(s.preench) + (s.meioTom ? "-mt" : (s.corPreench ? "-c" + String(s.corPreench).replace("#", "") : ""));
          if (!usados[pid]) { usados[pid] = 1; defs += p6Padrao(s.preench, pr, k, !!s.meioTom, s.corPreench); }
          fill = "url(#d2p6-" + esc(pid) + ")";
        }
      }
      if (detConc) { if (!usados._detConc) { usados._detConc = 1; defs += detPadrao("d2p6-det-concreto", k, 15, 10.6, DET_PEDRAS, DET_RISCOS) + detPadrao("d2p6-det-concreto-s", k, 15, 10.6, DET_PEDRAS, DET_RISCOS, true); } fill = "url(#d2p6-det-concreto)"; }
      /* PAREDE DO CADERNO: o corte da parede é branco (as camadas desenham as linhas por cima); só a parede EXISTENTE (chave "|fmt", meio-tom da fase) leva a hachura cinza-clara */
      var pf = !detConc ? paredeDaChave(d, e, s, key) : null;
      if (pf) fill = fillPF(pf);
      if (evDe(e).cam && /wall|parede/i.test(key)) fill = /\|fmt/.test(key) ? "url(#d2-hach-ex)" : "#ffffff";
      /* PREENCHIMENTO DO CORTE escolhido na vista: vale para a parede cortada (as outras categorias seguem o estilo de objeto) */
      if (e.corteForcado && !evDe(e).cam && /wall|parede/i.test(key)) {
        fill = fillCorte(e.preenchimento);
        if (PREENCH_PADROES[e.preenchimento] && e.preenchimento !== "hachura" && !usados["_corte"]) { usados["_corte"] = 1; defs += defPreenchimento(e.preenchimento, k); }
      }
      if (gF[key]) corpo += '<path d="' + gF[key] + '" fill="' + fill + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + esc(key) + '" data-mm="' + mm + '" stroke-width="' + w + '" ' + NS + p6Op(s) + (gB[key] || temS[key] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + cor + '"/>' + (gB[key] ? bordasP6(key, mm, w, cor, p6Op(s), "", "") :
        (temS[key] && gT[key] ? '<path d="' + gT[key] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + esc(key) + '" data-mm="' + mm + '" stroke-width="' + w + '" ' + NS + p6Op(s) + ' style="stroke:' + cor + '"/>' : ""));
      if (gA[key]) corpo += '<path d="' + gA[key] + '" fill="none" class="d2-corte d2-p6-c" data-cat="' + esc(key) + '" data-mm="' + mm + '" stroke-width="' + w + '" ' + NS + p6Op(s) + ' style="stroke:' + cor + '"/>';
    });
    marcaCima();
    if (!imgFeita) { imgFeita = true; corpo += svgInstImagens(d.instImagens, d.instClip); }
    Object.keys(gL).sort(function (a, b) { var sa = sufI(a), sb = sufI(b); return sa < sb ? -1 : sa > sb ? 1 : 0; }).forEach(function (key) { if (ehInst(key)) linhaP6(key); });
    /* ⚠ A PAREDE PASSA POR CIMA DO TUBO (14/11/2026 — o Rogério: "o tubo ficou parecendo que está por cima da parede; a parede tem que ter
       visibilidade para enxergar o tubo, mostrar a risquinha da parede passando"). O tubo continua desenhado depois do corte (não some debaixo
       da hachura), e POR CIMA dele volta a parede cortada: o contorno inteiro e a hachura em transparência — o tubo aparece passando por baixo. */
    if (Object.keys(gF).some(ehInst)) Object.keys(gF).sort().forEach(function (key) {
      if (ehInst(key)) return; var s = st(key); if (s.visivel === false || s.oculto) return;
      var mm = p6PenaEf(penas, s.corte, e), w = p6Px(mm, penas), cor = p6CorCorte(s), pr = (p6.preenchimentos || {})[s.preench], fill = "none";
      if (d.detalhe && s.preench === "concreto") { cor = "#8c8c8c"; mm = 0.18; w = p6Px(mm, penas); }   /* o contorno do concreto continua cinza fino */
      if (p6.nivelDetalhe !== "baixo" && pr && pr.tipo === "padrao") { var pid2 = String(s.preench) + (s.meioTom ? "-mt" : (s.corPreench ? "-c" + String(s.corPreench).replace("#", "") : "")); if (usados[pid2]) fill = "url(#d2p6-" + esc(pid2) + ")"; }
      if (d.detalhe && s.preench === "concreto" && usados._detConc) fill = "url(#d2p6-det-concreto-s)";   /* sobre o tubo vai só a brita, sem o fundo cinza */
      var pf2 = !d.detalhe ? paredeDaChave(d, e, s, key) : null; if (pf2) fill = pf2.risco ? "url(#d2-nm-alv-s)" : "none";   /* ⚠ sem o fundo: no PDF a transparência vira cor cheia, e o cinza a 35% clareava a laje e tapava o tubo */
      corpo += '<path d="' + gF[key] + '" fill="' + fill + '" fill-opacity="' + (fill === "none" ? 0 : pf2 ? 1 : 0.35) + '" fill-rule="evenodd" class="d2-corte d2-p6-sobre" data-cat="' + esc(key) + '" stroke-width="' + w + '" ' + NS + (gB[key] || temS[key] ? ' stroke-opacity="0"' : "") + ' style="stroke:' + cor + ';pointer-events:none"/>' + (gB[key] ? bordasP6(key, mm, w, cor, "", " d2-p6-sobre", ";pointer-events:none") :
        (temS[key] ? '<path d="' + (gT[key] || "") + (gA[key] || "") + '" fill="none" class="d2-corte d2-p6-sobre" data-cat="' + esc(key) + '" stroke-width="' + w + '" ' + NS + ' style="stroke:' + cor + ';pointer-events:none"/>' : ""));   /* o clique passa: quem seleciona é o tubo embaixo */
    });
    /* ⚠ A LOUÇA TAMBÉM PASSA POR CIMA (14/11/2026, 1.2.308 — o Rogério: "o vaso está como se estivesse por baixo da conexão; tem que tracejar ele
       também, igual as paredes; a pia também — a projeção por cima, transparente, e o tubo sai por baixo"). A louça e o equipamento (chave de
       FUNDO, meio-tom) voltam por cima da instalação só como CONTORNO TRACEJADO fino, sem preenchimento e sem pegar o clique. */
    var ehFundo = function (key) { var s0 = st(key); return key.indexOf("|fundo:") >= 0 && !(s0 && s0.visivel === false); };   /* a chave da louça em meio-tom (js/bimmodelovista.js: "|fundo:") */
    var tracoL = "stroke-dasharray:" + n4(1.2 * e.escala / 1000 * 2) + " " + n4(0.8 * e.escala / 1000 * 2);
    var temInst = !d.detalhe && Object.keys(gF).concat(Object.keys(gL)).some(function (x) { return ehInst(x) && st(x).visivel !== false; });   /* no DETALHE a louça sai cheia: sem o tracejado por cima */
    if (temInst) Object.keys(gF).concat(Object.keys(gA)).filter(function (key, i, A) { return A.indexOf(key) === i && ehFundo(key); }).forEach(function (key) {
      var w2 = p6Px(p6PenaEf(penas, st(key).corte, e), penas);
      if (gF[key]) corpo += '<path d="' + gF[key] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + esc(key) + '" stroke-width="' + w2 + '" ' + NS + ' style="stroke:#6b7280;' + tracoL + ';pointer-events:none"/>';
      if (gA[key]) corpo += '<path d="' + gA[key] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + esc(key) + '" stroke-width="' + w2 + '" ' + NS + ' style="stroke:#6b7280;' + tracoL + ';pointer-events:none"/>';
    });
    if (temInst) Object.keys(gL).filter(ehFundo).forEach(function (key) {
      var s3 = st(key), w3 = p6Px(p6PenaEf(penas, s3.proj, e), penas);
      corpo += '<path d="' + gL[key] + '" fill="none" class="d2-p6-sobre-louca" data-cat="' + esc(key) + '" stroke-width="' + w3 + '" ' + NS + ' style="stroke:#6b7280;' + tracoL + ';pointer-events:none"/>';
    });
    var cima = "";
    /* 26/12/2026 (print do Rogério: "a parede, ela tá cortando"): a PAREDE EM CAMADAS também é pintada depois deste corpo (svgWoodFrame) e cobria o tubo
       embutido e o que atravessa. Com camada ou com bloco, a instalação volta por cima, com o contorno da parede em transparência sobre ela. */
    var temBloco = !!(d.blocos && d.blocos.length), temCamada = !!(d.wf && d.wf.length);
    var temAlv = d.tipo === "corte" && !!(d.alvMontagem && d.alvMontagem.corte && d.alvMontagem.corte.length);   /* a seção dos blocos também é pintada depois: o tubo volta por cima */
    if ((((temBloco || temCamada) && d.tipo === "planta") || temAlv) && !e.convencao) {
      cima = corpo.slice(corteCima); corpo = corpo.slice(0, corteCima);
      /* o PILAR embutido na alvenaria: a fiada não o conhece — ele volta por cima para não sumir sob os blocos */
      if (temBloco || PAREDES_FOLHA[e.parede]) Object.keys(gF).sort().forEach(function (key) {
        var s = st(key); if (ehInst(key) || s.visivel === false || s.oculto || !/column|pilar/i.test(key)) return;
        var pfP = paredeFolha(e, "concreto", s.meioTom); /* ⚠ o data-mm vem ANTES do stroke-width: é assim que o js/pranchaui.js acha a pena de papel */
        var mmP = p6PenaEf(penas, s.corte, e); if (pfP) mmP = Math.min(0.25, mmP);
        cima += '<path d="' + gF[key] + '" fill="' + (pfP && s.preench === "concreto" ? pfP.cor : "#8d8d8d") + '" fill-rule="evenodd" class="d2-corte d2-p6-c" data-cat="' + esc(key) + '" ' + (pfP ? 'data-mm="' + mmP + '" ' : "") + 'stroke-width="' + p6Px(mmP, penas) + '" ' + NS + ' style="stroke:' + p6CorCorte(s) + '"/>';
      });
    }
    return { defs: defs, corpo: '<g class="d2-p6">' + corpo + "</g>", cima: cima };
  }
  /* marcas das vistas P6 na vista-mãe: ELEVAÇÃO (círculo + seta para onde se olha),
     CHAMADA DE DETALHE (retângulo de cantos redondos + bolha com o número), CORTE
     (a marca de sempre) e a REGIÃO DE RECORTE visível. Clicar abre a vista. */
  function p6MarcaElev(m, k, pena, e) {
    var R = 4 * k, cx = +m.x, cy = +m.y, dx = +(m.dir && m.dir[0]) || 0, dy = +(m.dir && m.dir[1]) || 1, L = Math.sqrt(dx * dx + dy * dy) || 1; dx /= L; dy /= L;
    var px = -dy, py = dx, tip = [cx + dx * R * 1.75, cy + dy * R * 1.75], b1 = [cx + px * R * 0.98 + dx * R * 0.2, cy + py * R * 0.98 + dy * R * 0.2], b2 = [cx - px * R * 0.98 + dx * R * 0.2, cy - py * R * 0.98 + dy * R * 0.2];
    return '<g class="d2-p6-elev" data-d2-vista="' + esc(m.id) + '">' +
      '<path d="M' + n4(b1[0]) + " " + n4(b1[1]) + "L" + n4(tip[0]) + " " + n4(tip[1]) + "L" + n4(b2[0]) + " " + n4(b2[1]) + 'Z" class="d2-marca-seta"/>' +
      '<circle cx="' + n4(cx) + '" cy="' + n4(cy) + '" r="' + n4(R) + '" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-marca-circ"/>' +
      txt(cx, cy + meiaL(e, 1.1, 3) * k, mmL(e, 3) * k, esc(m.rotulo || ""), "d2-marca-tx", "middle") + "</g>";
  }
  function p6MarcaChamada(m, k, pena, e) {
    var x0 = Math.min(m.x0, m.x1), x1 = Math.max(m.x0, m.x1), y0 = Math.min(m.y0, m.y1), y1 = Math.max(m.y0, m.y1), r = Math.min(2.5 * k, (x1 - x0) / 4, (y1 - y0) / 4), R = (e && e.letraMin ? 5 : 3.5) * k;   /* as duas linhas (detalhe e folha) na letra da norma pedem a bolha de 10 mm */
    var bx = x1 + 7 * k, by = y0 - 7 * k, circ = m.forma === "circulo" && m.circ && m.circ.r > 0 ? m.circ : null, s = "";
    if (circ) {
      /* CHAMADA CIRCULAR: o circulo (centro e raio) e a linha de chamada saindo da borda a 45 graus ate a bolha */
      var d45 = 0.7071, ex = circ.cx + circ.r * d45, ey = circ.cy - circ.r * d45;
      bx = ex + 7 * k * d45; by = ey - 7 * k * d45;
      s += '<circle cx="' + n4(circ.cx) + '" cy="' + n4(circ.cy) + '" r="' + n4(circ.r) + '" fill="none" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-p6-chamada-l"/>' +
        '<line x1="' + n4(ex) + '" y1="' + n4(ey) + '" x2="' + n4(bx - R * d45) + '" y2="' + n4(by + R * d45) + '" stroke-width="' + pena.cota + '" ' + NS + ' class="d2-p6-chamada-l"/>';
    } else {
      s += '<rect x="' + n4(x0) + '" y="' + n4(y0) + '" width="' + n4(x1 - x0) + '" height="' + n4(y1 - y0) + '" rx="' + n4(r) + '" ry="' + n4(r) + '" fill="none" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-p6-chamada-l"/>' +
        '<line x1="' + n4(x1) + '" y1="' + n4(y0) + '" x2="' + n4(bx - R * 0.7071) + '" y2="' + n4(by + R * 0.7071) + '" stroke-width="' + pena.cota + '" ' + NS + ' class="d2-p6-chamada-l"/>';
    }
    s += '<circle cx="' + n4(bx) + '" cy="' + n4(by) + '" r="' + n4(R) + '" stroke-width="' + pena.marca + '" ' + NS + ' class="d2-marca-circ"/>';
    /* com a vista numa folha: numero do detalhe em cima, numero da folha embaixo, separados por um traco (como numa chamada de detalhe) */
    if (m.folha) {
      s += '<line x1="' + n4(bx - R) + '" y1="' + n4(by) + '" x2="' + n4(bx + R) + '" y2="' + n4(by) + '" stroke-width="' + pena.cota + '" ' + NS + ' class="d2-p6-chamada-l"/>' +
        txt(bx, by - (e && e.letraMin ? 0.8 : 0.5) * k, mmL(e, 2.2) * k, esc(m.rotulo || ""), "d2-marca-tx", "middle") + txt(bx, by + (e && e.letraMin ? 0.8 + e.letraMin * 0.716 : 2.4) * k, mmL(e, 1.8) * k, esc(m.folha), "d2-marca-tx", "middle");
    } else s += txt(bx, by + meiaL(e, 1.0, 2.8) * k, mmL(e, 2.8) * k, esc(m.rotulo || ""), "d2-marca-tx", "middle");
    return '<g class="d2-p6-chamada' + (circ ? " d2-p6-chamada-circ" : "") + '" data-d2-vista="' + esc(m.id) + '">' + s + "</g>";
  }
  function p6Marcas(lista, e, pena) {
    var k = e.escala / 1000, s = "";
    (lista || []).forEach(function (m) {
      if (!m) return;
      if (m.tipo === "elevacao") s += p6MarcaElev(m, k, pena, e);
      else if (m.tipo === "chamada") s += p6MarcaChamada(m, k, pena, e);
      else if (m.tipo === "corte" && m.a && m.b) s += svgMarcaCorte(m, e, pena).replace('data-d2-corte="', 'data-d2-vista="');
      else if (m.tipo === "recorte") s += '<rect x="' + n4(Math.min(m.x0, m.x1)) + '" y="' + n4(Math.min(m.y0, m.y1)) + '" width="' + n4(Math.abs(m.x1 - m.x0)) + '" height="' + n4(Math.abs(m.y1 - m.y0)) +
        '" fill="none" stroke-width="' + pena.cota + '" ' + NS + tracoK([4, 1.5], k) + ' class="d2-p6-recorte"/>';
    });
    return '<g class="d2-p6-marcas">' + s + "</g>";
  }
  function p6Caixa(lista, vb, k) {
    var q = { x0: vb.x, y0: vb.y, x1: vb.x + vb.w, y1: vb.y + vb.h }, M = 9 * k;
    function pt(x, y, m) { if (!isFinite(x) || !isFinite(y)) return; if (x - m < q.x0) q.x0 = x - m; if (x + m > q.x1) q.x1 = x + m; if (y - m < q.y0) q.y0 = y - m; if (y + m > q.y1) q.y1 = y + m; }
    (lista || []).forEach(function (m) {
      if (!m) return;
      if (m.tipo === "elevacao") pt(+m.x, +m.y, M);
      else if (m.tipo === "chamada") { if (m.forma === "circulo" && m.circ) pt(m.circ.cx + m.circ.r * 0.7071 + 5 * k, m.circ.cy - m.circ.r * 0.7071 - 5 * k, 5 * k); else pt(Math.max(m.x0, m.x1) + 7 * k, Math.min(m.y0, m.y1) - 7 * k, 5 * k); pt(m.x0, m.y0, 0); pt(m.x1, m.y1, 0); }
      else if (m.tipo === "corte" && m.a && m.b) { pt(m.a[0], m.a[1], M); pt(m.b[0], m.b[1], M); }
      else if (m.tipo === "recorte") { pt(m.x0, m.y0, k); pt(m.x1, m.y1, k); }
    });
    return { x: q.x0, y: q.y0, w: q.x1 - q.x0, h: q.y1 - q.y0 };
  }

  /* =====================================================================
   * ACIMA DO PLANO DE CORTE (14/10/2026) — pedido do Rogério: "quando eu
   * criar uma viga na planta baixa e ela estiver ACIMA do corte, mostra ela
   * com alguma visibilidade diferente, para a gente não ter que ficar subindo
   * para uma outra referência de nível".
   *
   * A planta é um corte horizontal: o que o plano atravessa sai CORTADO (pena
   * grossa), o que está abaixo sai VISTO (pena fina) e o que está ACIMA do
   * corte, até o topo da faixa (por padrão o nível de cima), sai em PROJEÇÃO:
   * contorno tracejado longo na pena fina, em cinza, com um rótulo discreto
   * ("V12 · fundo +2,60"). Representação:
   *   · traço: o padrão "projecao" de data/estilos-objeto-ra.json (6 / 1,5 mm
   *     de papel — a variação da linha tracejada E/F da NBR 8403 para o que
   *     está acima do corte; o traço maior que o da oculta, 3 / 1,5, é decisão
   *     RA para não confundir as duas);
   *   · pena: a de VISTA do jogo (0,18 mm no jogo médio = EST-OCULTA do Padrão
   *     RA de detalhamento, "arestas ocultas, projeções, vigas invertidas");
   *   · só PEÇA LINEAR (viga, perfil, pilar, escada, rampa, guarda-corpo; chapa
   *     e genérico só quando compridos): laje, forro e telhado do pavimento de
   *     cima não entram — a planta viraria um emaranhado tracejado;
   *   · o que atravessa o corte continua CORTADO (o pilar do pavimento).
   * Motor PURO: quem extrai a geometria é o BIM.vista2d (js/bim.js), quem
   * guarda a opção da vista é o js/bim2dui.js.
   * ===================================================================== */
  var ACIMA_TIPOS = { IFCBEAM: 1, IFCMEMBER: 1, IFCCOLUMN: 1, IFCSTAIR: 1, IFCSTAIRFLIGHT: 1, IFCRAMP: 1, IFCRAMPFLIGHT: 1, IFCRAILING: 1 };
  var ACIMA_COMPRIDOS = { IFCPLATE: 1, IFCBUILDINGELEMENTPROXY: 1, IFCELEMENTASSEMBLY: 1, "": 1 };
  var ACIMA_MODOS = { nivel: "Até o nível de cima", altura: "Até uma altura do piso" };
  var ACIMA_ROTULOS = { fundo: "Marca · fundo", topo: "Marca · topo", ambos: "Marca · fundo e topo", nenhum: "Sem rótulo" };
  /* 26/12/2026 (pedido do RT da RA: linha, cor e tracejado como nos programas de projeto): o que está acima do corte sai em PRETO, na pena 1, com o tracejado de projeção (2,38 / 1,59 mm).
     ⚠ a cor na TELA vem da tinta do tema (ACIMA_TINTA): preto fixo sumiria no fundo escuro */
  var ACIMA_TRACO_MM = [2.38, 1.59], ACIMA_TEXTO_MM = 2, ACIMA_COR = "#000000", ACIMA_TINTA = "var(--d2-tinta,#000000)", ACIMA_PENA_RA = 1;   /* pena 1 = 0,18 mm a 1:50 */
  /* na TELA o traço vai em px (tracoK: 6 / 1,5 mm → 10 / 2,5 px); no papel, 6 / 1,5 mm na escala (data-traco) */
  var ACIMA_TRACO_PX = [9, 6];
  var ACIMA_PADRAO_ALTURA = 3;   /* último nível (sem nível de cima): 3 m acima do piso */
  /* PROJEÇÃO DA LAJE E DA COBERTURA (17/12/2026) — pedido do Rogério: "sempre que tiver uma cobertura ou uma laje
     (um pedaço em balanço, ou parede de apoio por baixo) coloca a projeção; laje numa cor, cobertura em outra, e na
     legenda. No térreo quero ver a projeção do pavimento 1; no pavimento 1, a do pavimento 2 e a da cobertura."
     Antes laje e telhado ficavam de fora da faixa acima (a planta virava um emaranhado): agora entram, mas SÓ o
     contorno (as arestas projetadas da peça), cada categoria com o seu traço e a sua cor, e sem rótulo por peça —
     quem explica é a legenda da vista. Faixa: a LAJE até o nível de cima (a laje do pavimento de cima); a COBERTURA
     até 0,60 m acima do nível de cima (o telhado apoiado nele) ou sem limite no último pavimento (o telhado alto do
     galpão ainda é a cobertura do último piso). ⚠ No térreo de um sobrado, o telhado sobre o pavimento 1 NÃO entra:
     ele cobre o pavimento 1, não o térreo. */
  /* JANELA ACIMA DO CORTE (17/12/2026, pedido do Rogério): a janela de banheiro com peitoril de 1,60 m e o corte a 1,20 m
     não aparecia na planta — a parede saía cheia e o engenheiro não sabia que havia janela ali. Agora sai o contorno
     tracejado com o texto "PROJEÇÃO DA JANELA" e o item na legenda. */
  var ACIMA_PROJ = { IFCSLAB: "laje", IFCROOF: "cobertura", IFCWINDOW: "janela" };
  var ACIMA_PROJ_ESTILO = {
    laje: { cor: "#000000", traco: [2.38, 1.59], dxf: "PROJECAO", rotulo: "Projeção da laje superior" },
    /* traço-ponto com vãos de 2,5 mm: com 1,5 mm o ponto sumia e a linha parecia contínua a 1:125 (print da e2e, 17/12) */
    cobertura: { cor: "#000000", traco: [6, 2.5, 1, 2.5], dxf: "TRACO-PONTO", rotulo: "Projeção da cobertura", seta: "PROJEÇÃO DA COBERTURA" },
    /* a janela leva texto (a parede cheia não diz nada sozinha) e sempre o retângulo (caixilho, folha e vidro viravam um emaranhado) */
    janela: { cor: "#000000", traco: [2, 1.2], dxf: "PROJECAO", rotulo: "Projeção da janela", texto: "PROJEÇÃO DA JANELA", retangulo: true }
  };
  var ACIMA_COB_FOLGA = 0.6;
  function acimaProjCat(tipo) { return ACIMA_PROJ[String(tipo || "").toUpperCase()] || null; }
  /* o topo da faixa da COBERTURA (cota de mundo): nível de cima + 0,60 m; sem nível de cima = sem limite (1e6). null = desligado */
  function acimaTopoCob(cfg, nivelY, yCorte, niveis) {
    var c = acimaCfg(cfg), t = null; if (!c.on) return null;
    nivelY = +nivelY || 0;
    (niveis || []).forEach(function (n) { var y = n ? +n.y : NaN; if (isFinite(y) && y > nivelY + 0.05 && (t == null || y < t)) t = y; });
    if (t == null) return 1e6;
    t += ACIMA_COB_FOLGA;
    return t > yCorte + 0.01 ? Math.round(t * 10000) / 10000 : null;
  }
  /* as categorias de projeção presentes na lista (na ordem laje, cobertura) — é o que a legenda da vista mostra */
  function acimaProjPresentes(lista) {
    var tem = {}; (lista || []).forEach(function (it) { if (it && it.cat && ACIMA_PROJ_ESTILO[it.cat]) tem[it.cat] = 1; });
    return ["laje", "cobertura", "janela"].filter(function (k) { return tem[k]; });
  }
  function acimaCfg(c) {
    c = c || {};
    var alt = +c.altura;
    return { on: c.on !== false && c.on !== "false" && c.on !== 0,
             modo: ACIMA_MODOS[c.modo] ? c.modo : "nivel",
             altura: isFinite(alt) && alt > 0 ? Math.max(0.2, Math.min(50, Math.round(alt * 1000) / 1000)) : ACIMA_PADRAO_ALTURA,
             rotulo: ACIMA_ROTULOS[c.rotulo] ? c.rotulo : "fundo" };
  }
  /* o TOPO da faixa acima do corte, em cota de MUNDO; null = não mostra.
     niveis = [{ y }] (cota do piso de cada nível) */
  function acimaTopo(cfg, nivelY, yCorte, niveis) {
    var c = acimaCfg(cfg), t = null; if (!c.on) return null;
    nivelY = +nivelY || 0;
    if (c.modo === "altura") t = nivelY + c.altura;
    else {
      (niveis || []).forEach(function (n) { var y = n ? +n.y : NaN; if (isFinite(y) && y > nivelY + 0.05 && (t == null || y < t)) t = y; });
      if (t == null) t = nivelY + ACIMA_PADRAO_ALTURA;
    }
    return t > yCorte + 0.01 ? Math.round(t * 10000) / 10000 : null;
  }
  /* COMO a peça entra na planta (fundo/topo = cota de mundo): o mesmo critério do js/niveis.js —
     "cortado" (o plano atravessa), "abaixo" (visto), "acima" (projeção, até o topo da faixa), "fora" */
  function acimaClassificar(fundo, topo, yCorte, yTopo) {
    var tol = 0.005;
    if (fundo <= yCorte + tol && topo >= yCorte - tol) return "cortado";
    if (topo < yCorte) return "abaixo";
    if (yTopo != null && fundo < yTopo - tol) return "acima";
    return "fora";
  }
  /* entra no tracejado? tipo IFC da peça e o tamanho dela na planta (L × W, retângulo mínimo) */
  function acimaElegivel(tipo, L, W) {
    var t = String(tipo || "").toUpperCase();
    L = +L || 0; W = +W || 0;
    if (Math.max(L, W) < 0.05) return false;
    if (ACIMA_TIPOS[t]) return true;
    if (ACIMA_COMPRIDOS[t]) return t === "IFCPLATE" ? L >= 1.0 : (L >= 1.0 && L >= 3 * W);   /* chapa de ligação não; passarela sim */
    return false;
  }
  /* o TIPO pode entrar? (filtro barato antes de projetar a malha: mobiliário, luminária, laje… nem são lidos) */
  function acimaTipoPode(tipo) { var t = String(tipo || "").toUpperCase(); return !!(ACIMA_TIPOS[t] || ACIMA_COMPRIDOS[t]); }
  /* casco convexo (cadeia monótona); pontos [x, y] */
  function casco(pts) {
    var P = (pts || []).filter(function (q) { return q && isFinite(q[0]) && isFinite(q[1]); }).map(function (q) { return [q[0], q[1]]; });
    P.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var U = [];
    P.forEach(function (q) { if (!U.length || Math.abs(U[U.length - 1][0] - q[0]) > 1e-9 || Math.abs(U[U.length - 1][1] - q[1]) > 1e-9) U.push(q); });
    if (U.length < 3) return U;
    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], hi = [];
    U.forEach(function (q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 1e-12) lo.pop(); lo.push(q); });
    for (var i = U.length - 1; i >= 0; i--) { var q = U[i]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 1e-12) hi.pop(); hi.push(q); }
    lo.pop(); hi.pop();
    return lo.concat(hi);
  }
  function areaPol(pts) { var s = 0, n = (pts || []).length; for (var i = 0, j = n - 1; i < n; j = i++) s += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]); return Math.abs(s / 2); }
  /* o retângulo de menor área em volta do casco: eixo da peça (u ao longo do lado MAIOR), L, W e o centro */
  function retMin(h) {
    if (!h || !h.length) return null;
    if (h.length < 3) {
      var a0 = h[0], b0 = h[h.length - 1], dx = b0[0] - a0[0], dy = b0[1] - a0[1], L0 = Math.sqrt(dx * dx + dy * dy);
      return { cx: (a0[0] + b0[0]) / 2, cy: (a0[1] + b0[1]) / 2, ux: L0 > 1e-9 ? dx / L0 : 1, uy: L0 > 1e-9 ? dy / L0 : 0, L: L0, W: 0 };
    }
    var best = null;
    for (var i = 0; i < h.length; i++) {
      var p = h[i], q = h[(i + 1) % h.length], ex = q[0] - p[0], ey = q[1] - p[1], le = Math.sqrt(ex * ex + ey * ey);
      if (le < 1e-9) continue;
      var ux = ex / le, uy = ey / le, a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
      h.forEach(function (r) { var s = r[0] * ux + r[1] * uy, t = -r[0] * uy + r[1] * ux; if (s < a) a = s; if (s > b) b = s; if (t < c) c = t; if (t > d) d = t; });
      var A = (b - a) * (d - c);
      if (!best || A < best.A - 1e-12) best = { A: A, ux: ux, uy: uy, s: (a + b) / 2, t: (c + d) / 2, Ls: b - a, Lt: d - c };
    }
    if (!best) return null;
    var cx = best.s * best.ux - best.t * best.uy, cy = best.s * best.uy + best.t * best.ux;
    if (best.Lt > best.Ls) return { cx: cx, cy: cy, ux: -best.uy, uy: best.ux, L: best.Lt, W: best.Ls };
    return { cx: cx, cy: cy, ux: best.ux, uy: best.uy, L: best.Ls, W: best.Lt };
  }
  /* a PEÇA acima do corte para o desenho. o = { u, t (tipo IFC), pts (vértices projetados na planta),
     segs? (arestas projetadas [x1,y1,x2,y2] — contorno de peça NÃO convexa: viga curva, escada em L),
     areaBaixo? (área projetada das faces de baixo — compara com o casco), fundo, topo, marca }.
     → { u, t, pts (casco, fechado) | segs, eixo:{cx,cy,ux,uy,L,W}, fundo, topo, marca } ou null */
  function acimaPeca(o) {
    if (!o) return null;
    var h = casco(o.pts), ret = retMin(h); if (!ret) return null;
    /* o.forcar: a peça declarou que entra (a telha da cobertura do galpão — a projeção da cobertura, js/acovedacao.js) */
    var cat = o.cat && ACIMA_PROJ_ESTILO[o.cat] ? o.cat : null;
    if ((o.forcar || cat) ? Math.max(ret.L, ret.W) < 0.05 : !acimaElegivel(o.t, ret.L, ret.W)) return null;
    var it = { u: String(o.u || ""), t: String(o.t || ""), eixo: { cx: n4(ret.cx), cy: n4(ret.cy), ux: n4(ret.ux), uy: n4(ret.uy), L: n4(ret.L), W: n4(ret.W) },
               fundo: Math.round((+o.fundo || 0) * 1000) / 1000, topo: Math.round((+o.topo || 0) * 1000) / 1000, marca: String(o.marca || "").slice(0, 24) };
    if (cat) {
      /* LAJE / COBERTURA: o contorno de verdade (arestas projetadas — a laje em L, a cumeeira e o beiral), sem rótulo */
      it.cat = cat; it.marca = "";
      if (o.segs && o.segs.length && !ACIMA_PROJ_ESTILO[cat].retangulo) it.segs = o.segs.map(function (s) { return [n4(s[0]), n4(s[1]), n4(s[2]), n4(s[3])]; });
      else it.pts = h.map(function (q) { return [n4(q[0]), n4(q[1])]; });
      return it;
    }
    var aC = areaPol(h), aB = +o.areaBaixo || 0;
    /* casco muito maior que a peça (curva, L, U): vale o contorno pelas arestas */
    if (o.segs && o.segs.length && aB > 1e-6 && aC > aB * 1.15) it.segs = o.segs.map(function (s) { return [n4(s[0]), n4(s[1]), n4(s[2]), n4(s[3])]; });
    else it.pts = h.map(function (q) { return [n4(q[0]), n4(q[1])]; });
    return it;
  }
  /* ⚠ PROJEÇÃO DA COBERTURA = SÓ A DELIMITAÇÃO DO TELHADO (18/12/2026, o Rogério com o print da suíte: "poluiu a prancha
     todinha ... seria só a delimitação do telhado, com a setinha puxando o nome"). Antes cada peça do telhado (telha,
     caibro, ripa, terça, cumeeira) entrava com as arestas dela e a planta virava uma grade laranja. Agora as peças viram
     UMA mancha (os triângulos projetados pintados numa grade) e sai só a borda dessa mancha: o beiral, e os furos se
     houver (pátio). A escada da grade é desfeita pelo Douglas-Peucker com 1,5 célula de tolerância.
     tris = [x1,y1,x2,y2,x3,y3, ...] em metros de tela → [[ [x,y], ... ], ...] (laços fechados, sem repetir o 1º) */
  function contornoDeTriangulos(tris, opc) {
    opc = opc || {}; var nT = Math.floor((tris || []).length / 6); if (!nT) return [];
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, i;
    for (i = 0; i < nT * 6; i += 2) { var X = tris[i], Y = tris[i + 1]; if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
    var ext = Math.max(x1 - x0, y1 - y0); if (!(ext > 1e-6)) return [];
    var c = Math.max(+opc.celula || 0.02, ext / (+opc.maxCelulas || 1200));
    var rA = Math.max(0, Math.round((opc.abrir != null ? +opc.abrir : 0) / c)), mg = rA + 2;
    x0 -= c * mg; y0 -= c * mg; var nx = Math.ceil((x1 - x0) / c) + mg + 2, ny = Math.ceil((y1 - y0) / c) + mg + 2, G = new Uint8Array(nx * ny);
    /* pinta a célula cujo CENTRO cai no triângulo (varredura por linha de centros) */
    for (var t = 0; t < nT; t++) {
      var o = t * 6, P = [[tris[o], tris[o + 1]], [tris[o + 2], tris[o + 3]], [tris[o + 4], tris[o + 5]]];
      var tyMin = Math.min(P[0][1], P[1][1], P[2][1]), tyMax = Math.max(P[0][1], P[1][1], P[2][1]);
      var j0 = Math.max(0, Math.ceil((tyMin - y0) / c - 0.5)), j1 = Math.min(ny - 1, Math.floor((tyMax - y0) / c - 0.5));
      for (var j = j0; j <= j1; j++) {
        var yc = y0 + (j + 0.5) * c, xa = Infinity, xb = -Infinity;
        for (var e = 0; e < 3; e++) {
          var A = P[e], B = P[(e + 1) % 3];
          if ((A[1] <= yc && B[1] >= yc) || (B[1] <= yc && A[1] >= yc)) {
            if (Math.abs(B[1] - A[1]) < 1e-12) { xa = Math.min(xa, A[0], B[0]); xb = Math.max(xb, A[0], B[0]); }
            else { var xi = A[0] + (yc - A[1]) * (B[0] - A[0]) / (B[1] - A[1]); if (xi < xa) xa = xi; if (xi > xb) xb = xi; }
          }
        }
        if (xb < xa) continue;
        var i0 = Math.max(0, Math.ceil((xa - x0) / c - 0.5)), i1 = Math.min(nx - 1, Math.floor((xb - x0) / c - 0.5));
        for (var ii = i0; ii <= i1; ii++) G[j * nx + ii] = 1;
      }
    }
    /* ABERTURA (encolhe rA células e devolve): some o que é mais fino que ~2·rA — a ponta do espigão e da cumeeira que
       passa do beiral (Casa de teste, 18/12/2026: 28 lados com dentinhos nos cantos); o beiral reto volta ao mesmo lugar */
    if (rA > 0) {
      var H = new Uint8Array(nx * ny), q, a3, b3, m3, rP = rA;
      var passa = function (src, dst, horiz, eMin) {
        for (b3 = 0; b3 < ny; b3++) for (a3 = 0; a3 < nx; a3++) {
          m3 = eMin ? 1 : 0;
          for (q = -rP; q <= rP; q++) {
            var aa = horiz ? a3 + q : a3, bb = horiz ? b3 : b3 + q, v = (aa < 0 || bb < 0 || aa >= nx || bb >= ny) ? 0 : src[bb * nx + aa];
            if (eMin) { if (!v) { m3 = 0; break; } } else if (v) { m3 = 1; break; }
          }
          dst[b3 * nx + a3] = m3;
        }
      };
      /* ⚠ antes, FECHA o furinho de 1 célula (centro de célula caindo bem na divisa de dois triângulos): sem isto a erosão
         o alarga e o canto do beiral sai com um dente do tamanho da abertura */
      rP = 1; passa(G, H, true, false); passa(H, G, false, false); passa(G, H, true, true); passa(H, G, false, true);
      rP = rA;
      passa(G, H, true, true); passa(H, G, false, true);    /* erosão */
      passa(G, H, true, false); passa(H, G, false, false);  /* dilatação */
    }
    /* as arestas de célula entre cheio e vazio, orientadas com o cheio à esquerda, encadeadas em laços */
    function cheio(a, b) { return a >= 0 && b >= 0 && a < nx && b < ny && G[b * nx + a] === 1; }
    var prox = {}, chave = function (a, b) { return a + "," + b; };
    function liga(ax, ay, bx, by) { var k = chave(ax, ay); (prox[k] = prox[k] || []).push([bx, by]); }
    for (var b2 = 0; b2 < ny; b2++) for (var a2 = 0; a2 < nx; a2++) {
      if (!cheio(a2, b2)) continue;
      if (!cheio(a2, b2 - 1)) liga(a2, b2, a2 + 1, b2);
      if (!cheio(a2 + 1, b2)) liga(a2 + 1, b2, a2 + 1, b2 + 1);
      if (!cheio(a2, b2 + 1)) liga(a2 + 1, b2 + 1, a2, b2 + 1);
      if (!cheio(a2 - 1, b2)) liga(a2, b2 + 1, a2, b2);
    }
    var lacos = [], tol = c * (+opc.tolCelulas || 1.5);
    Object.keys(prox).forEach(function (k0) {
      while (prox[k0] && prox[k0].length) {
        var pIni = k0.split(",").map(Number), cur = pIni, laco = [], guarda = 0;
        do {
          laco.push([x0 + cur[0] * c, y0 + cur[1] * c]);
          var lst = prox[chave(cur[0], cur[1])]; if (!lst || !lst.length) break;
          cur = lst.pop();
        } while ((cur[0] !== pIni[0] || cur[1] !== pIni[1]) && ++guarda < 2e6);
        Object.keys(prox).forEach(function (kk) { if (prox[kk] && !prox[kk].length) delete prox[kk]; });
        if (laco.length >= 4) { var sp = dpFechado(laco, tol); if (sp.length >= 3 && Math.abs(areaPol(sp)) > c * c * 4) lacos.push(sp); }
      }
    });
    lacos.sort(function (a, b) { return Math.abs(areaPol(b)) - Math.abs(areaPol(a)); });
    return lacos;
  }
  /* Douglas-Peucker de um laço fechado: começa pelos dois pontos mais distantes */
  function dpFechado(pts, tol) {
    var n = pts.length, ia = 0, ib = 0, dm = -1, i;
    for (i = 1; i < n; i++) { var d = Math.pow(pts[i][0] - pts[0][0], 2) + Math.pow(pts[i][1] - pts[0][1], 2); if (d > dm) { dm = d; ib = i; } }
    function dp(a, b, out) {
      var A = pts[a], B = pts[b % n], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1e-12, im = -1, mx = -1;
      for (var k = a + 1; k < b; k++) { var q = pts[k % n], dd = Math.abs((q[0] - A[0]) * dy - (q[1] - A[1]) * dx) / L; if (dd > mx) { mx = dd; im = k; } }
      if (mx > tol && im > 0) { dp(a, im, out); dp(im, b, out); } else out.push(A);
    }
    var out = []; dp(ia, ib, out); dp(ib, n, out);
    return out.map(function (q) { return [n4(q[0]), n4(q[1])]; });
  }
  /* a projeção da cobertura como UM item: os laços viram segmentos (o DXF e a tela já desenham `segs`) */
  /* ⚠ MEMO DA COBERTURA (19/12/2026, noite da velocidade): a cada edição na planta o contorno do telhado era refeito (~60 ms no
     modelo real) com os MESMOS triângulos — quase toda edição (mover um tubo, apagar uma parede) não toca o telhado. A chave leva o
     comprimento, DOIS hashes 32-bit independentes de TODOS os valores (arredondados a 1e-6) + u/fundo/topo: um valor diferente em
     qualquer posição recalcula. Devolve CÓPIA profunda (quem chama empurra o item para o desenho e pode mexer). Guarda só 4. */
  var _cobMemo = [], _cobMemoStat = { acertos: 0, erros: 0 };
  function cobChave(tris, u, fundo, topo) {
    var n = tris.length, h1 = 5381, h2 = 7919, i, r;
    for (i = 0; i < n; i++) {
      r = Math.round(tris[i] * 1e6) | 0; /* |0 = módulo 2^32 (barato); 1e6 × metros cabe folgado */
      h1 = (h1 * 31 + r) | 0;
      h2 = (h2 * 1000003 + r + i) | 0;
    }
    return n + "|" + h1 + "|" + h2 + "|" + String(u) + "|" + (+fundo) + "|" + (+topo);
  }
  function trisIguais(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function acimaCobertura(tris, u, fundo, topo) {
    var ch = cobChave(tris, u, fundo, topo), k;
    /* ⚠ o hash é só o filtro rápido: a revisão cruzada (20/12/2026) reproduziu colisão — o |0 corta em 2^32, e o MESMO telhado deslocado
       4.294,967296 m em X dava a mesma chave e o contorno saía no lugar antigo. Só se devolve o guardado se os valores forem IGUAIS, um a um. */
    for (k = 0; k < _cobMemo.length; k++) if (_cobMemo[k].ch === ch && trisIguais(_cobMemo[k].t, tris)) { _cobMemoStat.acertos++; return _cobMemo[k].js === null ? null : JSON.parse(_cobMemo[k].js); }
    _cobMemoStat.erros++;
    var it = acimaCoberturaCalc(tris, u, fundo, topo);
    _cobMemo.push({ ch: ch, t: Array.prototype.slice.call(tris), js: it ? JSON.stringify(it) : null }); if (_cobMemo.length > 4) _cobMemo.shift();
    return it;
  }
  function acimaCoberturaCalc(tris, u, fundo, topo) {
    var lacos = contornoDeTriangulos(tris, { abrir: 0.10 }); if (!lacos.length) return null;
    var segs = [], pts = [];
    lacos.forEach(function (L) { for (var i = 0; i < L.length; i++) { var a = L[i], b = L[(i + 1) % L.length]; segs.push([a[0], a[1], b[0], b[1]]); pts.push(a); } });
    var it = acimaPeca({ u: u || "cobertura", t: "IFCROOF", pts: pts, segs: segs, fundo: fundo, topo: topo, cat: "cobertura" });
    if (it) it.lacos = lacos.length;
    return it;
  }
  /* a seta com o nome (LAJE/COBERTURA com `seta`): da borda mais comprida para FORA do contorno, com um patamar e o texto */
  function setaProjecao(it, es, k, h, cor, w) {
    /* ⚠ a borda de BAIXO (ou a da direita): em cima e à esquerda ficam as cotas da planta, e o nome caía em cima delas ou
       fora do recorte da vista (e2e-projecao-cobertura-telhado, 18/12/2026) */
    var sg = it.segs || [], best = null, bl = 0, bp = -1e9, cx = 0, cy = 0, n = 0;
    sg.forEach(function (q) { cx += q[0]; cy += q[1]; n++; });
    if (!n) return ""; cx /= n; cy /= n;
    var nxB = 0, nyB = 0;
    sg.forEach(function (q) {
      var L = Math.sqrt(Math.pow(q[2] - q[0], 2) + Math.pow(q[3] - q[1], 2)); if (L < 6 * k) return;
      var vx0 = -(q[3] - q[1]) / L, vy0 = (q[2] - q[0]) / L, m0x = (q[0] + q[2]) / 2, m0y = (q[1] + q[3]) / 2;
      if ((m0x - cx) * vx0 + (m0y - cy) * vy0 < 0) { vx0 = -vx0; vy0 = -vy0; }
      var nota = (vy0 > 0.5 ? 2 : vx0 > 0.5 ? 1 : 0) * 1e6 + L;   /* baixo > direita > as outras; depois a mais comprida */
      if (nota > bp) { bp = nota; best = q; bl = L; nxB = vx0; nyB = vy0; }
    });
    if (!best) return "";
    var ux = (best[2] - best[0]) / bl, uy = (best[3] - best[1]) / bl, nx = nxB, ny = nyB;
    /* o ponto da seta a 1/3 da borda (o meio costuma ter cota ou nome de ambiente) */
    var px = best[0] + (best[2] - best[0]) * 0.3, py = best[1] + (best[3] - best[1]) * 0.3;
    if (ux < 0) { ux = -ux; uy = -uy; }   /* o patamar e o texto vão para a direita do ponto */
    var d = 7 * k, qx = px + nx * d + ux * d * 0.6, qy = py + ny * d + uy * d * 0.6;
    var lado = qx >= px ? 1 : -1, wT = String(es.seta).length * h * 0.62, rx = qx + lado * (wT + 1.5 * k);
    var aL = 2.2 * k, aW = 0.8 * k, vx = px - qx, vy = py - qy, vL = Math.sqrt(vx * vx + vy * vy) || 1; vx /= vL; vy /= vL;
    var b1x = px - vx * aL - vy * aW, b1y = py - vy * aL + vx * aW, b2x = px - vx * aL + vy * aW, b2y = py - vy * aL - vx * aW;
    return '<g class="d2-acima-seta" data-d2-proj-seta="' + it.cat + '"><path d="M' + n4(px) + " " + n4(py) + "L" + n4(qx) + " " + n4(qy) + "L" + n4(rx) + " " + n4(qy) + '" fill="none" stroke="' + cor + '" stroke-width="' + (+w || 1) + '" ' + NS + "/>" +
      '<path d="M' + n4(px) + " " + n4(py) + "L" + n4(b1x) + " " + n4(b1y) + "L" + n4(b2x) + " " + n4(b2y) + 'Z" fill="' + cor + '" stroke="none"/>' +
      txt(lado > 0 ? qx + 0.8 * k : qx - 0.8 * k, qy - 0.8 * k, h, esc(es.seta), "d2-acima-tx d2-proj-seta-tx", lado > 0 ? "start" : "end", 0, ' style="fill:' + cor + '"') + "</g>";
  }
  function acimaTexto(it, modo) {
    var m = ACIMA_ROTULOS[modo] ? modo : "fundo"; if (m === "nenhum") return "";
    var p = [];
    if (it.marca) p.push(it.marca);
    if (m === "fundo" || m === "ambos") p.push("fundo " + fmtCota(+it.fundo || 0));
    if (m === "topo" || m === "ambos") p.push("topo " + fmtCota(+it.topo || 0));
    return p.join(" · ");
  }
  /* o tracejado de projeção + o rótulo; `p6` = os estilos de objeto (pena em mm no data-mm, para a folha) */
  /* a pena de PAPEL de vista de cada jogo (a mesma do js/prancha.js PENAS_PAPEL e do DXF): vai no data-mm, e a
     tela pode engrossar um pouco o cinza (o cinza fino a 0,9 px sumia na tela) sem mudar o papel */
  var ACIMA_PAPEL_MM = { fina: 0.13, media: 0.18, grossa: 0.25 };
  /* a caixa de um texto centrado em (x, linha de base y), girado de ra */
  function caixaTexto(x, y, n, h, ra) {
    var w = n * 0.62 * h / 2, c = Math.abs(Math.cos(ra)), s = Math.abs(Math.sin(ra)), mx = w * c + h * 0.45 * s, my = w * s + h * 0.45 * c, cx = x + Math.sin(ra) * h * 0.36, cy = y - Math.cos(ra) * h * 0.36;
    return [cx - mx, cy - my, cx + mx, cy + my];
  }
  /* as caixas ocupadas pelas marcas de porta e janela, já com o arrasto da pessoa */
  function caixasDasMarcas(lista, onde) {
    var o = [];
    (onde || []).forEach(function (L, i) { var f = offRot(lista[i].off); L.caixas.forEach(function (b) { o.push([b[0] + f.dx, b[1] + f.dz, b[2] + f.dx, b[3] + f.dz]); }); });
    return o;
  }
  var ACIMA_NOME_ATE = 50, ACIMA_CINZA = "#6b7178", ACIMA_CINZA_TELA = "var(--d2-t-piso,#6b7178)";   /* PADRÃO GRÁFICO: a projeção é informação de apoio, fica atrás do que existe no pavimento */
  function svgAcima(lista, e, pena, modo, p6, marcas) {
    var k = e.escala / 1000, tr = tracoK(ACIMA_TRACO_MM, k), w = pena.vista, mm = ' data-mm="' + (ACIMA_PAPEL_MM[e.pena] || 0.18) + '"';
    if (p6 && p6.penas) { var mmP = p6PenaEf(p6.penas, ACIMA_PENA_RA, e); w = p6Px(mmP, p6.penas); mm = ' data-mm="' + mmP + '"'; }
    var CR = e.grafico ? ACIMA_CINZA : ACIMA_COR, CT = e.grafico ? ACIMA_CINZA_TELA : ACIMA_TINTA;
    var s = "", tx = "", h = mmL(e, ACIMA_TEXTO_MM) * k, hS = e.letraMin ? mmL(e, 2.5) * k : h * 1.25;
    (lista || []).forEach(function (it) {
      if (!it) return;
      var dd = "";
      if (it.segs && it.segs.length) it.segs.forEach(function (q) { dd += "M" + n4(q[0]) + " " + n4(q[1]) + "L" + n4(q[2]) + " " + n4(q[3]); });
      else if (it.pts && it.pts.length >= 2) dd = caminho(it.pts, it.pts.length > 2);
      if (!dd) return;
      var es = it.cat ? ACIMA_PROJ_ESTILO[it.cat] : null, corI = es ? (e.grafico ? CR : es.cor) : (it.cor && /^#[0-9a-fA-F]{6}$/.test(it.cor) ? it.cor : (e.grafico ? CR : null));   /* LAJE/COBERTURA: cor e traço da categoria (style inline: a classe do css vence o atributo stroke) */
      s += '<path d="' + dd + '" fill="none" stroke="' + (corI || CR) + '" class="d2-acima-l' + (es ? " d2-acima-" + it.cat : "") + '" data-d2-acima="' + esc(it.u) + '"' + (es ? ' data-d2-proj="' + it.cat + '"' : "") + mm + ' stroke-width="' + w + '" ' + NS + (es ? tracoK(es.traco, k) : tr) + (corI ? ' style="stroke:' + (es || corI === CR ? CT : corI) + '"' : "") + "/>";
      if (es && es.seta && it.segs && it.lacos) { tx += setaProjecao(it, es, k, hS, CT, w); return; }   /* 2,5 mm: o nome da projeção se lê como o nome do ambiente */
      if (es && !es.texto) return;   /* laje: sem rótulo por peça (a legenda da vista explica) */
      var t = es ? es.texto : acimaTexto(it, modo), ex = it.eixo; if (!t || !ex) return;
      if (!es && (e.letraMin || e.grafico) && e.escala > ACIMA_NOME_ATE) return;   /* folha na norma nova, 1:75 e menores: a viga segue tracejada, mas o nome dela (2,5 mm) cobria os ambientes; ele fica nas plantas até 1:50 e na de formas */
      if (es && e.grafico && t.length * h * 0.56 > (+ex.L || 0) + 2 * k) return;   /* nome maior que a janela atravessava a parede do cômodo; a legenda PROJEÇÕES já diz o que é o tracejado */
      /* ao longo da peça, por baixo dela (nunca de cabeça para baixo) */
      var ang = Math.atan2(ex.uy, ex.ux) * 180 / Math.PI; if (ang > 90.001) ang -= 180; if (ang <= -89.999) ang += 180;
      var ra = ang * Math.PI / 180, ux = Math.cos(ra), uy = Math.sin(ra), nx = -uy, ny = ux, off = (+ex.W || 0) / 2 + 1.0 * k + h * 0.8;
      /* a janela alta tem a marca (J4) e o nome da projeção: caindo um em cima do outro, o nome vai para o lado de lá da parede (24/12/2026) */
      var bate = function (d1) { var b = caixaTexto(ex.cx + nx * d1, ex.cy + ny * d1, t.length, h, ra); return (marcas || []).some(function (o) { return b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3]; }); };
      if (bate(off)) { var la = -((+ex.W || 0) / 2 + 1.0 * k + h * 0.1); if (!bate(la)) off = la; }
      tx += txt(ex.cx + nx * off, ex.cy + ny * off, h, esc(t), "d2-acima-tx", "middle", Math.abs(ang) > 1e-6 ? n4(ang) : 0,
        e.letraMin ? ' data-d2-peca="' + [ex.cx, ex.cy, ex.ux, ex.uy, ex.L, ex.W].map(function (v) { return n4(+v || 0); }).join(" ") + '"' : "");   /* a peça do rótulo: a folha na norma acha o lugar dele em volta dela (js/folhaletra.js) */
    });
    if (!s) return "";
    return '<g class="d2-acima' + (e.grafico ? " d2-acima-cz" : "") + '">' + s + (tx ? '<g class="d2-acima-rot" fill="' + CR + '">' + tx + "</g>" : "") + "</g>";
  }
  var Acima = { TIPOS: ACIMA_TIPOS, MODOS: ACIMA_MODOS, ROTULOS: ACIMA_ROTULOS, TRACO_MM: ACIMA_TRACO_MM, TRACO_PX: ACIMA_TRACO_PX, TEXTO_MM: ACIMA_TEXTO_MM, PENA_RA: ACIMA_PENA_RA, COR: ACIMA_COR, PAPEL_MM: ACIMA_PAPEL_MM,
    PROJ: ACIMA_PROJ, PROJ_ESTILO: ACIMA_PROJ_ESTILO, projCat: acimaProjCat, topoCob: acimaTopoCob, projPresentes: acimaProjPresentes, svgLegenda: svgProjLegenda,
    cfg: acimaCfg, topo: acimaTopo, classificar: acimaClassificar, elegivel: acimaElegivel, tipoPode: acimaTipoPode, casco: casco, area: areaPol, retMin: retMin, peca: acimaPeca, cobertura: acimaCobertura, coberturaStat: function () { return _cobMemoStat; }, coberturaMemoLimpar: function () { _cobMemo.length = 0; _cobMemoStat.acertos = 0; _cobMemoStat.erros = 0; }, contornoDeTriangulos: contornoDeTriangulos, texto: acimaTexto, svg: svgAcima };

  var Desenho2D = {
    ESTILOS_VISTA: ESTILOS_VISTA, FASE_SVG: FASE_SVG, Acima: Acima, TRACO_PX_POR_MM: TRACO_PX_POR_MM, tracoPx: tracoPx, tracoAttr: tracoAttr, tracoK: tracoK,
    PENAS: PENAS, FATOR_PENA: FATOR_PENA, fatorPena: fatorPena, CONVENCOES: CONVENCOES, CONV_REFORMA: CONV_REFORMA, CONV_CD: CONV_CD, PREENCHIMENTOS: PREENCHIMENTOS, MARCAS_COTA: MARCAS_COTA, UNIDADES: UNIDADES, ESCALAS: ESCALAS, ESQUEMAS: ESQUEMAS,
    estiloPadrao: estiloPadrao, normEstilo: normEstilo, svgEleRef: svgEleRef,
    fmtNum: fmtNum, fmtMedida: fmtMedida, fmtCota: fmtCota, agrupar: agrupar,
    caixa: caixa, PALETA_COTA: PALETA_COTA, opcoesCor: opcoesCor, escolherCor: escolherCor, cotas: cotasDe, niveisDaVista: niveisDaVista, layoutNiveis: layoutNiveis, chaveNivel: chaveNivel, svg: svg, svgWoodFrame: svgWoodFrame, bordasCamadas: bordasCamadas, PAREDES_FOLHA: PAREDES_FOLHA, paredeFolha: paredeFolha, paredeDaChave: paredeDaChave, camadasFolha: camadasFolha, fechaFrestas: fechaFrestas, PASSO_RISCO: PF_PASSO, pontosPorta: pontosPorta, arcoPorta: arcoPorta, proximaLetra: proximaLetra, escalaQueCabe: escalaQueCabe, cotaAlinhada: svgCotaAlinhada,
    /* P6 */
    DENTRO_DO_COMODO: DENTRO_DO_COMODO,
    P6: { corDeCorte: corDeCorte, colunaEscala: p6ColunaEscala, penaMm: p6PenaMm, penaEf: p6PenaEf, px: p6Px, traco: p6Traco, corpo: p6Corpo, marcas: p6Marcas, caixa: p6Caixa, padrao: p6Padrao, paredes: p6Paredes }
  };
  global.Desenho2D = Desenho2D;
  if (typeof module !== "undefined" && module.exports) module.exports = Desenho2D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
