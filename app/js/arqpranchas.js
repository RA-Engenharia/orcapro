/* =====================================================================
 * arqpranchas.js — GERADOR AUTOMÁTICO DE PRANCHAS DE ARQUITETURA (reforma / ampliação residencial,
 * padrão prefeitura + executivo). Motor PURO, ES5, sem DOM, Node-testável.
 *
 *   ArqPranchas.gerar({ estado, ops?, avaliarFam }, opcoes) → { ok, folhas: [{ id, tipo, rotulo, numero, titulo, formato, escala, svg, caixasTexto? }],
 *       formato, indices, lista, avisos, verificacao: { total, textoTexto, textoLinha, foraJanela, porFolha } }
 *   ArqPranchas.exportar(r, "pdf" | "svg" | "dxf")     PDF vetorial (js/svgpdf.js), SVG por folha, DXF com carimbo (js/bimdxf.js)
 *   ArqPranchas.configPadrao() / normalizarConfig(c)   a configuração da tela "Gerar pranchas de arquitetura"
 *
 * A SÉRIE (numeração contínua na ordem; o código é o prefixo + nn, ex.: ARQ-01):
 *   01 Situação e implantação · 02 Planta existente · 03 Planta de demolir / construir · 04 Planta proposta (layout)
 *   05 Planta de cobertura · 06 Planta de forro · 07 Cortes AA e BB · 08 Fachadas · 09 Paginação de piso
 *   10 Quadros (esquadrias, acabamentos, lista de folhas)  [+ 11 Planta humanizada, para o cliente]
 *   Plantas com mais de um pavimento saem uma folha por pavimento.
 *
 * ARRANJO (27/10/2026, js/arqdiagrama.js): `arranjo: "auto"` (padrão) trata cada desenho como um BLOCO (planta, corte, fachada, quadro, lista…) e o MOTOR DE DIAGRAMAÇÃO os distribui nas
 *   folhas para ter o menos de folhas e o menos de branco; as folhas deixam de ser "uma por conteúdo" (ARQ-01 = situação, ARQ-02 = existente…) e ganham o título do que trazem.
 *   Formato AUTO: A3, A2, A1 e A0 são testados e fica o de MENOS folhas entre os que chegam a 55 % de ocupação média; `formato: "A1"` fixa e o motor só empacota.
 *   `fixos: { idDoBloco: { folha, x, y } }` são os blocos que o usuário fixou (o resto é re-empacotado em volta); `arranjo: "serie"` volta à série antiga (uma folha por conteúdo).
 *   `r.diagrama` traz o arranjo (blocos por folha, ocupação, candidatos de formato) e o `layout` que se grava por obra. A série INT (interiores) continua por ambiente e por disciplina:
 *   ver o comentário de ArqInteriores.montarBlocos.
 * ESCALA E FOLHA: planta em 1:50 sempre que couber, senão 1:75, 1:100; situação 1:200–1:500; o formato (A2, A1, A0)
 *   é o menor em que a planta, os cortes e as fachadas cabem — `formato: "A1"` fixa. Carimbo RA padrão (js/prancha.js).
 * ÍNDICES: js/arqindices.js (taxa de ocupação, permeabilidade, coeficiente de aproveitamento × limites do município).
 * NADA É INVENTADO: o que o modelo não traz (nome da rua, material da esquadria, limite do município, piso do ambiente)
 *   sai como "informe" em VERMELHO e vira aviso; dimensão de vão sem família avaliada sai "conferir medida".
 * SOBREPOSIÇÃO: toda folha passa pela conferência de js/arqdesenho.js (texto × texto, texto × linha, texto fora da janela);
 *   `verificacao.total` tem de ser 0 — o teste reprova senão.
 * Teste: tools/ (pranchas de arquitetura) · e2e: e2e: tools/ (pranchas de arquitetura)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function ES() { return dep("ArqEstilo", "./arqestilo.js"); }
  function MD() { return dep("ArqModelo", "./arqmodelo.js"); }
  function IX() { return dep("ArqIndices", "./arqindices.js"); }
  function PL() { return dep("ArqPlantas", "./arqplantas.js"); }
  function CT() { return dep("ArqCortes", "./arqcortes.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function INT() { return dep("ArqInteriores", "./arqinteriores.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function DET() { return dep("ArqDetalhes", "./arqdetalhes.js"); }
  function FS() { return dep("BimFases", "./bimfases.js"); }
  function BE() { return dep("BimEdit", "./bimedit.js"); }
  function PDF() { return dep("SvgPdf", "./svgpdf.js"); }
  function DXF() { return dep("BimDxf", "./bimdxf.js"); }
  function DG() { return dep("ArqDiagrama", "./arqdiagrama.js"); }
  function EX() { return dep("ArqExecutiva", "./arqexecutiva.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  function FONTE() { return ES() ? ES().FONTE.css : "Verdana, Arial, sans-serif"; }   /* lida na hora: o padrão gráfico troca a letra só durante a geração */
  /* Verdana, com reserva DejaVu Sans / Arial (padrão arquitetura_interiores); o carimbo RA leva a fonte dele */
  var VERMELHO = "#c00000";

  var CONJUNTOS = ["situacao", "existente", "demolir", "layout", "cobertura", "forro", "cortes", "fachadas", "piso", "quadros", "humanizada", "renders"];
  var ROTULO_CONJUNTO = { situacao: "Situação e implantação (índices, recuos, norte)", existente: "Planta existente (cotada)", demolir: "Planta de demolir / construir (convenção de reforma)",
    layout: "Planta proposta / layout (cotas, ambientes, esquadrias)", cobertura: "Planta de cobertura", forro: "Planta de forro", cortes: "Cortes AA e BB", fachadas: "Fachadas",
    piso: "Paginação de piso", quadros: "Quadros: esquadrias, acabamentos e lista de folhas", humanizada: "Planta humanizada (apresentação ao cliente)", renders: "Renders: fotos do modelo 3D (planta e perspectivas), no fim do caderno", executiva: "Folha executiva de cortes (dois cortes completos, perspectivado e 3D, detalhe 1:25, quadros e legenda)" };
  var TITULO = { situacao: "SITUAÇÃO E IMPLANTAÇÃO", existente: "PLANTA EXISTENTE", demolir: "PLANTA DE DEMOLIR E CONSTRUIR", layout: "PLANTA BAIXA PROPOSTA - LAYOUT", cobertura: "PLANTA DE COBERTURA",
    forro: "PLANTA DE FORRO", cortes: "CORTES AA E BB", fachadas: "FACHADAS", piso: "PAGINAÇÃO DE PISO", quadros: "QUADRO DE ESQUADRIAS E ACABAMENTOS", humanizada: "PLANTA HUMANIZADA", renders: "IMAGENS DO MODELO 3D (RENDERS)",
    esquadrias: "PLANTA-BAIXA DE ESQUADRIAS", executiva: "CORTES, DETALHE, CORTE PERSPECTIVADO E 3D, QUADROS E LEGENDA" };
  var FORMATOS_OK = ["AUTO", "A0", "A1", "A2", "A3"];

  function configPadrao() {
    var cj = {}; CONJUNTOS.forEach(function (k) { cj[k] = true; });
    cj.capa = true;   /* a CAPA com o índice do caderno vem LIGADA no padrão da tela (normalizarConfig({}) a deixa desligada: só sai quando pedida, como as esquadrias) */
    return { jogo: "executivo", formato: "AUTO", arranjo: "auto", fixos: {}, formatosFolha: {}, escala: "auto", prefixo: "ARQ", revisao: "R00", descricaoRevisao: "EMISSÃO INICIAL - PROJETO EXECUTIVO", conjuntos: cj, interiores: { ativo: false, ambientes: null, prefixo: "INT", formato: "AUTO" },
      municipio: "", limites: { nome: "", ocupacaoMax: null, permeavelMin: null, aproveitamentoMax: null, conferir: false }, rua: "", cotasInternas: true, beiralNaProjecao: false, fatores: { deckVazado: 1 } };
  }
  function normalizarConfig(c) {
    var p = configPadrao(), o = c || {}, r = {};
    r.jogo = { legal: "legal", bombeiro: "bombeiro", acessibilidade: "acessibilidade", escadas: "escadas" }[txt(o.jogo).toLowerCase()] || "executivo";   /* 15/11/2026: "legal" = o jogo da prefeitura, separado do executivo (ver JOGO_LEGAL) */
    r.formato = FORMATOS_OK.indexOf(txt(o.formato).toUpperCase()) >= 0 ? txt(o.formato).toUpperCase() : p.formato;
    r.arranjo = txt(o.arranjo).toLowerCase() === "serie" ? "serie" : "auto";
    r.fixos = {}; Object.keys(o.fixos && typeof o.fixos === "object" ? o.fixos : {}).forEach(function (k) { var f = o.fixos[k]; if (f && isFinite(+f.folha) && isFinite(+f.x) && isFinite(+f.y)) r.fixos[k] = { folha: Math.max(1, Math.round(+f.folha)), x: +f.x, y: +f.y }; });
    r.arranjoFormato = FORMATOS_OK.indexOf(txt(o.arranjoFormato).toUpperCase()) > 0 ? txt(o.arranjoFormato).toUpperCase() : null;
    /* FORMATO POR FOLHA (editor de folhas): { "2": "A1" } = a folha de número 2 sai em A1 (a série de arquitetura toda segue o arranjoFormato; só esta folha muda) */
    r.formatosFolha = {}; Object.keys(o.formatosFolha && typeof o.formatosFolha === "object" ? o.formatosFolha : {}).forEach(function (k) { var f = txt(o.formatosFolha[k]).toUpperCase(); if (/^[1-9][0-9]{0,1}$/.test(k) && ["A0", "A1", "A2", "A3", "A4"].indexOf(f) >= 0) r.formatosFolha[k] = f; });
    r.escala = o.escala === "auto" || o.escala == null ? "auto" : (isFinite(+o.escala) && +o.escala > 0 ? +o.escala : "auto");
    r.prefixo = (txt(o.prefixo).trim() || p.prefixo).toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12) || p.prefixo;
    r.revisao = (txt(o.revisao).trim() || p.revisao).toUpperCase();
    r.descricaoRevisao = txt(o.descricaoRevisao).trim() || p.descricaoRevisao;
    r.conjuntos = {}; CONJUNTOS.forEach(function (k) { r.conjuntos[k] = !o.conjuntos || o.conjuntos[k] !== false; });
    /* R01 (manual p.18): a planta-baixa de ESQUADRIAS (limpa, só paredes, vãos, siglas e medidas) é um conjunto À PARTE da série: só sai quando pedida (esquadrias: true) */
    r.conjuntos.esquadrias = !!(o.conjuntos && o.conjuntos.esquadrias === true);
    /* F1: a CAPA com o índice de folhas (ARQ-00, antes da série) também só sai quando pedida (capa: true); a tela e o padrão a pedem */
    r.conjuntos.capa = !!(o.conjuntos && o.conjuntos.capa === true);
    /* a FOLHA EXECUTIVA DE CORTES (js/arqexecutiva.js: dois cortes completos, perspectivado e 3D, detalhe 1:25, quadros e legenda) também é opt-in: só sai quando pedida (executiva: true), depois da série */
    r.conjuntos.executiva = !!(o.conjuntos && o.conjuntos.executiva === true);
    /* CADERNO DE INTERIORES (js/arqinteriores.js): fora da série padrão; `ambientes` = ids escolhidos (null = os que têm mobiliário ou marcenaria) */
    var oi = o.interiores && typeof o.interiores === "object" ? o.interiores : {};
    var fl = {}; Object.keys(oi.folhas && typeof oi.folhas === "object" ? oi.folhas : {}).forEach(function (kf) { fl[kf] = !!oi.folhas[kf]; });
    r.interiores = { ativo: oi.ativo === true, ambientes: Array.isArray(oi.ambientes) ? oi.ambientes.map(String) : null, folhas: fl, prefixo: (txt(oi.prefixo).trim() || "INT").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12) || "INT",
      formato: ["AUTO", "A3", "A2", "A1", "A0"].indexOf(txt(oi.formato).toUpperCase()) >= 0 ? txt(oi.formato).toUpperCase() : "AUTO" };
    r.municipio = txt(o.municipio).trim();
    var L = o.limites && typeof o.limites === "object" ? o.limites : {};
    r.limites = { nome: txt(L.nome), ocupacaoMax: L.ocupacaoMax != null && L.ocupacaoMax !== "" && isFinite(+L.ocupacaoMax) ? +L.ocupacaoMax : null, permeavelMin: L.permeavelMin != null && L.permeavelMin !== "" && isFinite(+L.permeavelMin) ? +L.permeavelMin : null,
      aproveitamentoMax: L.aproveitamentoMax != null && L.aproveitamentoMax !== "" && isFinite(+L.aproveitamentoMax) ? +L.aproveitamentoMax : null, conferir: !!L.conferir };
    r.rua = txt(o.rua).trim(); r.cotasInternas = o.cotasInternas !== false; r.beiralNaProjecao = !!o.beiralNaProjecao;
    /* PREFEITURA (js/legalmun.js): só existe na configuração quando a pessoa escolheu um município; sem ela o jogo legal é o de sempre, com o carimbo RA */
    if (o.legal && typeof o.legal === "object") { var LMn = dep("LegalMun", "./legalmun.js"); r.legal = LMn ? LMn.normalizar(o.legal) : o.legal; }
    if (o.bombeiro && typeof o.bombeiro === "object") { var PSn = dep("Pscip", "./pscip.js"); r.bombeiro = PSn ? PSn.normalizar(o.bombeiro) : o.bombeiro; }   /* os campos das folhas do Corpo de Bombeiros (js/pscip.js) */
    if (o.acessibilidade && typeof o.acessibilidade === "object") { var AFn = dep("AcsFolhas", "./acsfolhas.js"); r.acessibilidade = AFn ? AFn.normalizar(o.acessibilidade) : o.acessibilidade; }   /* e os das folhas de acessibilidade (js/acsfolhas.js) */
    if (o.escadas && typeof o.escadas === "object") { var EFn = dep("EscFolhas", "./escfolhas.js"); r.escadas = EFn ? EFn.normalizar(o.escadas) : o.escadas; }   /* e os das escadas e rampas (js/escfolhas.js) */
    r.fatores = { deckVazado: o.fatores && isFinite(+o.fatores.deckVazado) ? +o.fatores.deckVazado : 1 };
    return r;
  }

  /* ------------------------------------------------------------ O JOGO LEGAL (15/11/2026, etapa 3)
     Dois jogos saem do mesmo gerador: o EXECUTIVO (tudo o que já existia: layout, forro, piso, esquadrias, humanizada…) e o LEGAL, o conjunto que se protocola:
     situação/localização (com o quadro de áreas e os índices), planta de demolir/construir (só sai em reforma), planta proposta, cortes e fachadas, todos com o carimbo RA.
     Só regra técnica: o que o jogo leva é decidido AQUI, numa lista; a tela e o modelo não escolhem o conteúdo do jogo legal. O prefixo padrão ARQ vira LEG para as folhas
     do legal não terem o mesmo código das do executivo (os arquivos PE_<CLIENTE>_<PRANCHA>_RXX não podem colidir). */
  var JOGO_LEGAL = ["situacao", "demolir", "layout", "cortes", "fachadas"];
  function aplicarJogo(cfg) {
    if (!cfg || cfg.jogo !== "legal") return cfg;
    var o = {}; Object.keys(cfg).forEach(function (k) { o[k] = cfg[k]; });
    o.conjuntos = {}; CONJUNTOS.forEach(function (k) { o.conjuntos[k] = JOGO_LEGAL.indexOf(k) >= 0 && cfg.conjuntos[k] !== false; });
    o.conjuntos.esquadrias = false; o.conjuntos.capa = false;
    o.interiores = { ativo: false, ambientes: null, folhas: {}, prefixo: cfg.interiores ? cfg.interiores.prefixo : "INT", formato: "AUTO" };
    if (o.prefixo === "ARQ") o.prefixo = "LEG";
    return o;
  }
  var TITULO_JOGO = { legal: "Arquitetura - projeto legal", executivo: "Arquitetura - projeto executivo" };

  /* ------------------------------------------------------------ NOME DOS ARQUIVOS: PE_<CLIENTE>_<PRANCHA>_RXX
     CLIENTE = o do cadastro da obra (proprietário), em MAIÚSCULAS, sem acento, espaço vira hífen; PRANCHA = o código da folha (ARQ-03); RXX = a revisão da obra (R00 se não houver). */
  function semAcento(t) { var s = txt(t); return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; }
  function slugNome(t, padrao) { var s = semAcento(t).toUpperCase().replace(/\s+/g, "-").replace(/[^A-Z0-9-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, ""); return s || padrao; }
  function revisaoXX(rev) { var m = /(\d+)/.exec(txt(rev)); return "R" + (m ? dois(Math.min(99, +m[1])) : "00"); }
  function nomeArquivo(cliente, prancha, revisao) { return "PE_" + slugNome(cliente, "CLIENTE") + "_" + slugNome(prancha, "PRANCHA") + "_" + revisaoXX(revisao); }

  /* ------------------------------------------------------------ AS SITUAÇÕES ANTES / DEPOIS (os ambientes dependem das paredes que sobram) */
  function idsPorStatus(estado, dados) {
    var B = FS(), out = { novo: {}, demolido: {} };
    if (!B) return out;
    var lista = B.lista(estado), fase = dados.fase;
    B.pecas(estado, { categoriaFam: MD().categoriaFam }).forEach(function (p) {
      var st = B.statusDe(p.el, fase, lista); if (st === "novo") out.novo[p.id] = 1; else if (st === "demolido") out.demolido[p.id] = 1;
    });
    arr(estado.telhados).concat(arr(estado.forros)).forEach(function (t) { if (t && t.id != null) { var st = B.statusDe(t, fase, lista); if (st === "novo") out.novo[String(t.id)] = 1; else if (st === "demolido") out.demolido[String(t.id)] = 1; } });
    return out;
  }
  /* refaz o estado sem as peças `fora` (ids): as peças que dependem delas (vãos hospedados) saem junto */
  function estadoSem(modelo, fora, opcoes) {
    var E = BE(); if (!E || !arr(modelo.ops).length) return null;
    var ops = arr(modelo.ops).filter(function (o) {
      if (!o) return false;
      if (o.id != null && fora[String(o.id)] && o.op !== "ambiente" && o.op !== "ajustarAmbiente") return false;
      if (o.host && o.host.id != null && fora[String(o.host.id)]) return false;
      return true;
    });
    try { return E.aplicar(ops, opcoes); } catch (e) { return null; }
  }
  function situacoes(modelo, dados, op, avisos) {
    var Md = MD(), ids = idsPorStatus(modelo.estado, dados), antes = null, depois = null, estDepois = modelo.estado;
    if (Object.keys(ids.demolido).length || Object.keys(ids.novo).length) {
      var eD = estadoSem(modelo, ids.demolido), eA = estadoSem(modelo, ids.novo);
      if (eD) { depois = Md.extrair({ estado: eD, avaliarFam: modelo.avaliarFam, codigosEsq: dados.codigosEsq }, op); estDepois = eD; }
      if (eA) antes = Md.extrair({ estado: eA, avaliarFam: modelo.avaliarFam, codigosEsq: dados.codigosEsq }, op);
      if (!eD || !eA) avisos.push("Sem a lista de operações do modelo (ops): os ambientes das plantas existente e proposta saem do modelo inteiro, sem refazer o contorno pelas paredes que ficam.");
    }
    return { antes: antes || dados, depois: depois || dados, estadoDepois: estDepois };
  }

  /* ------------------------------------------------------------ FORMATO E ESCALA */
  var ESC_PLANTA = [50, 75, 100, 125, 150];
  function caixaPlano(dados, semMuros) {
    var g = GEO(), xs = [], zs = [];
    function add(P) { arr(P).forEach(function (p) { xs.push(p[0]); zs.push(p[1]); }); }
    dados.paredes.forEach(function (w) { if (!(semMuros && w.muro)) add(w.pts); }); /* R01: os muros de divisa também entram no quadro da planta (a planta vai de uma divisa à outra); com semMuros (15/11/2026) o recorte é só a edificação + a margem das cotas: o muro e o terreno ficam na situação e nas fachadas */ dados.pilares.forEach(function (w) { add(w.pts); }); dados.lajes.forEach(function (l) { add(l.pts); });
    dados.telhados.forEach(function (t) { add(t.pBeiral || t.pts); });
    if (!xs.length) return dados.caixa;
    void g;
    return [Math.min.apply(null, xs), Math.min.apply(null, zs), Math.max.apply(null, xs), Math.max.apply(null, zs)];
  }
  function cabePlanta(geo, cx, esc, extraH) {
    var d = DS(), k = 1000 / esc, a = geo.area, mg = d.K.margemCotas;
    return (cx[2] - cx[0]) * k + 2 * mg + 12 <= a.w && (cx[3] - cx[1]) * k + 2 * mg + 16 + 34 + (extraH || 0) <= a.h;
  }
  function cabeFachadas(geo, dados, esc) {
    var k = 1000 / esc, a = geo.area, w = dados.caixa[2] - dados.caixa[0] + 1.8, h = 0;
    dados.paredes.forEach(function (x) { h = Math.max(h, x.topo); }); dados.telhados.forEach(function (t) { h = Math.max(h, t.cotaCumeeira); });
    return w * k + 44 <= a.w / 2 - 4 && (h + 0.3) * k + 32 <= a.h / 2 - 2;
  }
  /* serie = a série antiga (uma folha por conteúdo): sobrando área na folha, a planta CRESCE até 1:25 (antes ficava em 1:50 ocupando 1/3 da A1) */
  function escolherFormatoEscala(dados, cfg, avisos, serie) {
    var P = PR(), cx = caixaPlano(dados), fmts = cfg.formato === "AUTO" ? ["A2", "A1", "A0"] : [cfg.formato], escs = cfg.escala === "auto" ? ESC_PLANTA : [cfg.escala];
    var melhor = null;
    for (var ie = 0; ie < escs.length && !melhor; ie++) for (var i = 0; i < fmts.length && !melhor; i++) {
      var geo = P.geometria(fmts[i], "paisagem", "RA");
      if (cabePlanta(geo, cx, escs[ie]) && (cfg.formato !== "AUTO" || cabeFachadas(geo, dados, Math.max(escs[ie], 75)))) melhor = { formato: fmts[i], escala: escs[ie], caixa: cx };
    }
    if (!melhor) {
      var f = fmts[fmts.length - 1], e = escs[escs.length - 1];
      melhor = { formato: f, escala: e, caixa: cx, estourou: true };
      avisos.push("A planta não cabe em " + f + " nem em 1:" + e + ": use a folha maior ou reduza a escala (a planta sai cortada pela moldura).");
    } else if (cfg.formato === "AUTO" && cfg.escala === "auto" && melhor.escala !== 50) avisos.push("A planta saiu em 1:" + melhor.escala + " (1:50 não cabe em " + melhor.formato + "): use A0 para 1:50.");
    /* até 1:25 (15/11/2026): sem o muro de divisa e o terreno na caixa (o recorte é a edificação + a margem das cotas), com o quadro de áreas SOB a planta ou AO LADO dela (coluna lateral)
       quando falta altura. Se com o muro (R01) a planta já cabe nessa escala, ele continua na planta; senão ele e a cadeia do lote ficam na situação e nas fachadas (aviso). */
    if (serie && cfg.escala === "auto" && !melhor.estourou && melhor.escala === 50) {
      var g25 = P.geometria(melhor.formato, "paisagem", "RA"), nA = arr(dados.ambientes).length, mg = DS().K.margemCotas, ce = caixaPlano(dados, true);
      var abaixo = cabePlanta(g25, ce, 25, 40 + (nA + 2) * 5.5), aoLado = cabePlanta(g25, ce, 25, 0) && (ce[2] - ce[0]) * 40 + 2 * mg + 12 + 140 <= g25.area.w;
      if (abaixo || aoLado) {
        melhor.escala = 25;
        if (!cabePlanta(g25, cx, 25, 40 + (nA + 2) * 5.5)) { melhor.caixa = ce; melhor.semMuros = true; avisos.push("Plantas em 1:25: o muro de divisa e a cadeia do lote não cabem nessa escala e ficam na planta de situação e nas fachadas."); }
      }
    }
    return melhor;
  }
  function escolherEscalaSituacao(idx, geo) {
    var l = idx.terreno && idx.terreno.contorno ? GEO().bbox(idx.terreno.contorno) : null, a = geo.area, wQ = Math.min(176, Math.max(140, a.w * 0.34)), esc = [100, 125, 150, 200, 250, 300, 400, 500, 750, 1000];
    if (!l) return 200;
    for (var i = 0; i < esc.length; i++) { var k = 1000 / esc[i]; if ((l[2] - l[0]) * k + 70 <= a.w - wQ - 10 && (l[3] - l[1]) * k + 100 <= a.h) return esc[i]; }
    return esc[esc.length - 1];
  }

  /* ------------------------------------------------------------ NOTAS E LEGENDAS DA COLUNA */
  /* o QUADRO DE LEGENDAS do padrão (js/arqestilo.js): DEMOLIR e CONSTRUIR PAREDE, mais o existente que fica (a planta tem parede cinza) */
  function legendaFases() {
    var C = DS().conv();
    return [{ t: C.demolido.rotulo, fill: C.demolido.fill, tracejado: C.demolido.tracejado }, { t: C.novo.rotulo, fill: C.novo.fill }, { t: C.existente.rotulo, fill: C.existente.fill }];
  }
  var NOTAS_GERAIS = [
    "Cotas, níveis e áreas em metros / metros quadrados. Níveis referidos ao piso acabado do térreo (±0,00).",
    "Prevalecem as cotas sobre o desenho. Conferir no local todas as medidas existentes antes de executar.",
    "Representação conforme a NBR 6492 (projetos de arquitetura); simbologia da RA Engenharia."
  ];
  /* a unidade da cota é a do modelo de vista pronto, quando há um: a nota que diz "metros" com a cota em milímetros manda construir errado */
  function notasGerais() {
    var u = ES() && ES().visual && ES().visual.cota.ver ? { mm: "milímetros", cm: "centímetros" }[ES().visual.cota.unidade] : null; if (!u) return NOTAS_GERAIS;
    return ["Cotas em " + u + "; níveis e áreas em metros / metros quadrados. Níveis referidos ao piso acabado do térreo (±0,00)."].concat(NOTAS_GERAIS.slice(1));
  }
  /* a folha do arranjo traz vários conteúdos: as notas são a união das de cada um (símbolos e legendas iguais saem uma vez; legenda de nome repetido ganha o tipo), as notas gerais uma vez */
  var ROT_CURTO = { situacao: "SITUAÇÃO", cobertura: "COBERTURA", forro: "FORRO", piso: "PISO", layout: "LAYOUT", existente: "EXISTENTE", demolir: "DEMOLIR/CONSTRUIR" };
  function blocosNotas(c, def) {
    if (!(def.tipos && def.tipos.length)) return blocosNotas1(c, def);
    var defs = def.defs && def.defs.length ? def.defs : def.tipos.map(function (t) { return { id: def.id, tipo: t, numero: def.numero }; }), lista = [], gerais = null, pend = [], vistos = {};
    defs.forEach(function (dd) {
      blocosNotas1(c, dd).forEach(function (b) {
        if (b.titulo === "NOTAS GERAIS") { gerais = b; return; }
        if (b.titulo === "PENDÊNCIAS") { pend = pend.concat(b.itens); return; }
        var ch = (b.titulo || "#quadro") + "|" + JSON.stringify(b.itens || b.quadro);
        if (vistos[ch]) return; vistos[ch] = 1;
        b._tipo = dd.tipo; lista.push(b);
      });
    });
    var porTit = {}; lista.forEach(function (b) { if (b.titulo) porTit[b.titulo] = (porTit[b.titulo] || 0) + 1; });
    lista.forEach(function (b) { if (b.titulo && porTit[b.titulo] > 1) b.titulo = b.titulo + " - " + (ROT_CURTO[b._tipo] || txt(b._tipo).toUpperCase()); });
    if (gerais) lista.push(gerais);
    var ps = {}, pu = []; pend.forEach(function (it) { var t = it && typeof it === "object" ? it.t : it; if (!ps[t]) { ps[t] = 1; pu.push(it); } });
    if (pu.length) lista.push({ titulo: "PENDÊNCIAS", itens: pu.slice(0, 8) });
    return lista;
  }
  /* LEGENDA DE CADA ELEMENTO (F1, 14/11/2026 — o padrão do Rogério: "legenda de cada elemento"): a coluna de notas explica só o que o modelo TEM na planta
     (nada de símbolo de elemento que não existe na obra) e só o que a planta desenha: o texto descreve o desenho, não inventa norma nem material. */
  function legendaElementos(c, tipo) {
    var d = c.dados, L = [], vivo = function (x) { return tipo === "existente" ? (x.status === "existente" || x.status === "demolido") : (tipo === "demolir" ? true : x.status !== "demolido"); };
    var pa = arr(d.paredes).filter(vivo), muros = pa.filter(function (w) { return w.muro; }), par = pa.filter(function (w) { return !w.muro; });
    if (par.length) L.push(tipo === "demolir" ? "Parede: a cor diz a fase (quadro de legendas acima); contorno preto." : (ES() && ES().visual ? "Parede cortada: na cor do modelo de vista, com contorno; encontros fechados (emendados)." : "Parede cortada: poché cinza com contorno preto; encontros fechados (emendados)."));
    if (muros.length) L.push((ES() && ES().visual ? "Muro de divisa: na cor da parede cortada, com o rótulo MURO H= (altura do modelo)." : "Muro de divisa: poché cinza, com o rótulo MURO H= (altura do modelo)."));
    if (arr(d.pilares).filter(vivo).length) L.push("Pilar: quadrado ou retângulo cheio na seção do modelo.");
    var vp = arr(d.vaos).filter(vivo), np = vp.filter(function (v) { return v.tipo === "porta"; }).length, nj = vp.filter(function (v) { return v.tipo === "janela"; }).length;
    if (np) L.push("Porta (P01, P02…): vão aberto na parede, folha a 90° e arco do giro; a mão e o lado vêm da família.");
    if (nj) L.push("Janela (J01, J02…): vão aberto na parede com os traços do caixilho.");
    if (tipo === "layout" && arr(d.moveis).filter(vivo).length) L.push(ES() && ES().grafico ? "Linha fina cinza: mobiliário e louças do modelo." : "Linha fina cinza: mobiliário e louças pela pegada do modelo.");
    if (tipo === "layout" && c.vista) L.push("Linha tracejada: projeção do que está acima do corte (laje, viga, beiral).");
    if (tipo === "layout" && arr(d.telhados).some(function (t) { return t.status !== "demolido" && arr(t.pBeiral).length >= 3; })) L.push("Linha tracejada: projeção do beiral.");
    if (tipo === "layout" && arr(c.cortes).length) L.push((ES() && ES().visual ? "Círculo com ponta cheia: marca do plano de corte e do sentido em que se olha." : "Círculo com seta: marca do plano de corte e do sentido em que se olha."));
    if (arr(((tipo === "existente" ? c.antes : c.depois) || d).ambientes).length) L.push("Nome e área (m²) de cada ambiente; nível do piso acabado em m.");
    return L;
  }
  function blocosNotas1(c, def) {
    var B = [];
    if (def.tipo === "demolir") B.push({ quadro: { itens: legendaFases() } });
    if (def.tipo === "layout" || def.tipo === "existente" || def.tipo === "demolir") { var le = legendaElementos(c, def.tipo); if (le.length) B.push({ titulo: "LEGENDA DOS ELEMENTOS", itens: le }); }
    if (def.tipo === "layout" || def.tipo === "existente" || def.tipo === "demolir") B.push({ titulo: "SÍMBOLOS", itens: ["P01, P02… portas e J01, J02… janelas" + (c.numeroDe("quadros") === "(não gerada)" ? "." : ": ver o quadro de esquadrias (folha " + c.numeroDe("quadros") + ")."), "AA e BB: planos de corte" + (c.numeroDe("cortes") === "(não gerada)" ? "." : " (folha " + c.numeroDe("cortes") + ").")] });
    var GR = !!(ES() && ES().grafico);
    if (def.tipo === "cobertura" && GR && !arr(c.dados.telhados).some(function (t) { return t.status !== "demolido"; })) B.push({ titulo: "LEGENDA", itens: ["Cobertura vista de cima: lajes, platibandas e marquises do modelo.", "Nível: face de cima da laje."].concat(arr(c.dados.calhas).length ? ["Retângulo tracejado junto à platibanda: calha embutida. Círculo cheio: descida pluvial."] : []) });
    else if (def.tipo === "cobertura") B.push({ titulo: "LEGENDA", itens: ["Linha grossa: cumeeira. Linha média: espigão e rincão. Tracejado: beiral e projeção das paredes.", "Seta e %: sentido e inclinação do caimento de cada água."].concat(arr(c.dados.calhas).length ? ["Retângulo tracejado junto à platibanda: calha embutida. Círculo cheio: descida pluvial. Quadrado: buzinote e ladrão da área técnica (laje descoberta com caimento de 1 % para eles)."] : []) });
    if (def.tipo === "forro" && GR && !arr(c.depois.forros).length) B.push({ titulo: "LEGENDA", itens: ["Círculo com cruz: luminária de teto.", "PD: pé-direito, do piso acabado ao forro.", "Tipo de forro: o acabamento de teto de cada ambiente."] });
    else if (def.tipo === "forro") B.push({ titulo: "LEGENDA", itens: ["Círculo com cruz: luminária de teto.", "Linha tracejada interna: sanca (recuo de 15 cm do contorno do forro).", "Nível: face de baixo do forro acabado."] });
    if (def.tipo === "piso") B.push({ titulo: "LEGENDA", itens: [GR ? "Linha clara: peça inteira. Linha escura: peça cortada." : "Linha cheia: peça inteira. Linha vermelha: peça cortada.", "Quantidade com reserva de 10 % (receita da paginação do ambiente)."] });
    if (def.tipo === "situacao") B.push({ titulo: "LEGENDA", itens: ["Linha traço-ponto: divisa do lote.", "Hachura verde: área permeável (solo natural).", GR ? "Edificação e jardim vistos de cima." : "Cobertura vista de cima, edificação tracejada por baixo."] });
    if (def.tipo === "int-planta") B.push({ titulo: "SÍMBOLOS", itens: ["Marcador de vista: a letra é a vista e PR nn é a folha onde ela está.", "Linha tracejada: armário aéreo em projeção.", "Cotas de posição: da parede até a marcenaria, a partir do canto."] });
    if (def.tipo === "int-vistas") B.push({ titulo: "NOTAS DE MATERIAL", itens: ["Cada nota sai dos parâmetros de material da família do móvel.", "Texto em vermelho: dado que o modelo não traz; informar antes de emitir."] });
    if (def.tipo === "int-cortes") B.push({ titulo: "CORTES 1:20", itens: ["Seção da peça no plano do marcador de corte; a parede fica ao fundo.", "Cotas verticais: todas as alturas internas. Horizontais: profundidade e espessuras.", "Espessura de chapa: a da família; vermelho = informar."] });
    if (def.tipo === "int-ele-planta" || def.tipo === "int-ele-vistas") B.push({ titulo: "ELÉTRICO", itens: ["Pontos do modelo (tomadas, interruptores e caixas); altura do piso ao centro da caixa.", "Cotas de posição de eixo a eixo. Vistas: cota de altura de cada ponto."] });
    if (def.tipo === "int-luz") B.push({ titulo: "LUMINOTÉCNICO", itens: ["Luminárias, fitas e interruptores do modelo em vermelho.", "A letra junto do ponto é o circuito ou o comando; cotas de eixo a eixo."] });
    if (def.tipo === "int-pedras") B.push({ titulo: "PEDRAS", itens: ["Bancadas de pedra do modelo; o material sai da família (vermelho = informar)."] });
    if (def.tipo === "int-imagens") B.push({ titulo: "IMAGENS", itens: ["Espaço reservado para os renders do ambiente."] });
    if (def.tipo === "cond" && DET() && DET().NOTAS[def.sub]) { B.push({ titulo: "DETALHE", itens: DET().NOTAS[def.sub] }); B.push({ titulo: "LEGENDA", itens: DET().NOTAS.comum }); }   /* sacada, casa do gás, lareira, churrasqueira (js/arqdetalhes.js) */
    if (def.tipo === "cortes" && c.usouPerfil) B.push({ titulo: "TERRENO", itens: ["Hachura: solo. A linha do terreno é o perfil do topossólido do modelo (talude), tirado ao longo da linha de cada corte."] });
    if (def.tipo === "executiva") B.push({ titulo: "LEGENDA", itens: ["Cortes AA e BB tirados do modelo: laje, viga e pilar de concreto cortados em vermelho; terreno hachurado.", "Chamada com linha: só para o que o modelo tem e o plano de corte atravessa.", "Cotas verticais encadeadas: piso, peitoril, verga, forro, laje, platibanda e cobertura.", "Detalhe 1:25: recorte de um dos cortes, marcado no corte pelo círculo número / folha.", "Quadros: as quantidades são as do modelo e do orçamento."] });
    if (def.tipo === "renders") B.push({ titulo: "IMAGENS DO MODELO", itens: ["Fotos da própria cena 3D da obra (câmera ortográfica): perspectivas isométricas. Nada é desenhado por fora do modelo.", "Mostra o modelo como está no 3D, com todas as fases visíveis; não substitui as pranchas executivas."] });
    if (def.tipo === "humanizada") B.push({ titulo: "APRESENTAÇÃO", itens: ["Planta ilustrativa para apresentação ao cliente; não substitui as pranchas executivas."] });
    B.push({ titulo: "NOTAS GERAIS", numerar: true, itens: notasGerais() });
    var pend = arr(c.avisosFolha[def.id]).concat(def.tipo === "situacao" ? arr(c.idx.avisos) : []);
    /* ⚠ no padrão gráfico a pendência fica na janela (o aviso já está em r.avisos): a folha que vai para a obra não carrega recado para quem projeta */
    if (pend.length && !(ES() && ES().grafico)) B.push({ titulo: "PENDÊNCIAS", itens: pend.slice(0, 8).map(function (t) { return { t: t, cor: VERMELHO }; }) });
    return B;
  }

  /* ------------------------------------------------------------ UMA FOLHA: moldura, notas, carimbo */
  function montarFolha(c, def, D, res, pr, fl, rotulo, geo, E) {
    var F = DS().novo(E, false), W = geo.papel.w, H = geo.papel.h, M = geo.moldura, A = AP();
    F.ret(M.x, M.y, M.w, M.h, "ARQ-MOLDURA");
    var coube = DS().colunaNotas(F, geo, blocosNotas(c, def));
    if (!coube) c.avisos.push(def.numero + ": as notas não cabem na coluna com a letra mínima do padrão: conferir.");
    var EV = ES(), Vf = EV && EV.visual, vest = function (s) { return Vf ? EV._motorVisual().vestirFolha(s, Vf) : s; }, antesCarimbo = Vf ? vest(F.s.join("")) : null; if (Vf) F.s = [];   /* o modelo de vista pronto veste a folha inteira, menos o carimbo, que é sempre o da casa */
    A.carimbo(F, pr, fl, geo, c.empObj, c.op.logo || null, def.carimboFolha || (rotulo + "/" + dois(c.total)));   /* interiores: "NN/MM" do ambiente */
    var numero = def.numero || (c.prefixo + "-" + rotulo);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + FONTE() + '" data-folha="' + def.id + '" data-numero="' + esc(numero) + '">' +
      "<title>" + esc(numero + " - " + def.titulo + " - " + c.rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="' + (Vf ? Vf.papel : "#fff") + '"/>' +
      '<g data-corpo="1">' + vest(D.svg()) + '</g><g data-folha-moldura="1">' + (antesCarimbo || "") + F.svg() + "</g></svg>";
  }

  /* ------------------------------------------------------------ GERAR */
  /* ------------------------------------------------------------ A FOTO DO MODELO (renders)
     F1 (14/11/2026): o hidro desenha planta e perspectiva como FOTO do modelo (BIM.fotoIso, câmera ortográfica), nunca por fora. A arquitetura segue a mesma
     régua: a folha de renders pede a foto à cena 3D do BIM (opcoes.foto3d = BIM.fotoIso). SEM o 3D aberto (Node, teste) a folha NÃO sai e o aviso diz por quê:
     não se desenha um render "de mentira". As fotos ficam em cache durante UMA geração (o arranjo desenha a série em cada formato candidato). */
  var FOTO3D = null, IMAGENS = null, FOTOS = null;
  var VISTAS_ISO = [{ id: "iso1", az: 45, nome: "PERSPECTIVA ISOMÉTRICA 1" }, { id: "iso2", az: 135, nome: "PERSPECTIVA ISOMÉTRICA 2" }, { id: "iso3", az: 225, nome: "PERSPECTIVA ISOMÉTRICA 3" }, { id: "iso4", az: 315, nome: "PERSPECTIVA ISOMÉTRICA 4" }];
  var K_FOTO = { planta: false, corte: 1.5, abaixo: 0.25, largPx: 2000, margem: 0.03, mmIso: 400, elev: Math.atan(1 / Math.sqrt(2)) };
  var MOTIVO_SEM_FOTO = "as imagens saem da própria cena 3D do BIM (BIM.fotoIso) e o 3D não está aberto; nada é desenhado por fora.";
  /* semEntorno (folha executiva): a caixa é só a EDIFICAÇÃO (sem o muro de divisa, a vegetação e o terreno de fora): a foto de corte nunca mostra o entorno */
  function caixaModelo(dados, semEntorno) {
    var cx = caixaPlano(dados, !!semEntorno), y0 = 0, y1 = 3;
    arr(dados.paredes).forEach(function (w) { y0 = Math.min(y0, num(w.base, 0)); y1 = Math.max(y1, num(w.topo, 0)); });
    arr(dados.telhados).forEach(function (t) { y1 = Math.max(y1, num(t.cotaCumeeira, 0)); });
    return { x0: cx[0] - 0.5, z0: cx[1] - 0.5, x1: cx[2] + 0.5, z1: cx[3] + 0.5, y0: y0 - 0.1, y1: y1 + 0.3 };
  }
  /* a câmera isométrica: V = para quem olha, R = direita da tela, U = cima da tela (u = R·p e v = −U·p em metros, o papel do BIM.fotoIso) */
  function argsIso(b, az) {
    var A = az * Math.PI / 180, E = K_FOTO.elev, cE = Math.cos(E), sE = Math.sin(E), sA = Math.sin(A), cA = Math.cos(A);
    var V = [cE * sA, sE, cE * cA], R = [cA, 0, -sA], U = [-sE * sA, cE, -sE * cA], us = [], vs = [];
    [b.x0, b.x1].forEach(function (x) { [b.y0, b.y1].forEach(function (y) { [b.z0, b.z1].forEach(function (z) { us.push(R[0] * x + R[1] * y + R[2] * z); vs.push(-(U[0] * x + U[1] * y + U[2] * z)); }); }); });
    var u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), v0 = Math.min.apply(null, vs), v1 = Math.max.apply(null, vs), mg = Math.max(u1 - u0, v1 - v0) * K_FOTO.margem;
    u0 -= mg; u1 += mg; v0 -= mg; v1 += mg;
    var T = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2];
    return { R: R, U: U, V: V, T: T, uT: R[0] * T[0] + R[1] * T[1] + R[2] * T[2], vT: -(U[0] * T[0] + U[1] * T[1] + U[2] * T[2]), u0: u0, u1: u1, v0: v0, v1: v1, largura: K_FOTO.largPx,
      min: [b.x0, b.y0, b.z0], max: [b.x1, b.y1, b.z1], instalacoes: false, razao: (u1 - u0) / (v1 - v0) };
  }
  /* a planta: a vista de CIMA do modelo cortada a 1,50 m do piso do pavimento (a cobertura e o forro saem; as paredes aparecem inteiras) */
  function argsPlanta(b, cota) {
    var T = [(b.x0 + b.x1) / 2, cota + 0.6, (b.z0 + b.z1) / 2];
    return { R: [1, 0, 0], U: [0, 0, -1], V: [0, 1, 0], T: T, uT: T[0], vT: T[2], u0: b.x0, u1: b.x1, v0: b.z0, v1: b.z1, largura: K_FOTO.largPx,
      min: [b.x0, cota - K_FOTO.abaixo, b.z0], max: [b.x1, cota + K_FOTO.corte, b.z1], instalacoes: false, razao: (b.x1 - b.x0) / (b.z1 - b.z0) };
  }
  function binario(url) { var b64 = String(url).replace(/^data:image\/jpeg;base64,/, ""); return typeof atob === "function" ? atob(b64) : (typeof Buffer !== "undefined" ? Buffer.from(b64, "base64").toString("binary") : null); }
  function fotoDe(chave, args) {
    if (!FOTO3D) return null;
    if (FOTOS && FOTOS[chave] !== undefined) return FOTOS[chave];
    var r = null, out = null;
    try { r = FOTO3D(args); } catch (e) { r = null; }
    if (r && r.ok && r.url) {
      var bin = binario(r.url);
      if (bin) { IMAGENS = IMAGENS || {}; var key = "f" + (Object.keys(IMAGENS).length + 1); IMAGENS[key] = { jpeg: bin, pxW: r.w, pxH: r.h }; out = { key: key, href: r.url, w: r.w, h: r.h }; }
    }
    if (FOTOS) FOTOS[chave] = out;
    return out;
  }
  function desenharRenders(c, def) {
    var D = c.D, A = c.A, d = DS(), sub = c.bloco || function (nome, fn) { return fn(); }, b = caixaModelo(c.dados), pavs = arr(c.dados.pavimentos), seq = 0;
    function quadro(nome, escala, foto, wmm) {
      var x = A.x + 4, y = A.y + 4, hmm = wmm * foto.h / foto.w, hT = d.titulo(D, x, y, nome, escala, ++seq), yi = y + hT + 1;
      D.add('<image data-im="' + foto.key + '" x="' + n(x) + '" y="' + n(yi) + '" width="' + n(wmm) + '" height="' + n(hmm) + '" preserveAspectRatio="none" href="' + foto.href + '"/>');
      D.ret(x, yi, wmm, hmm, "ARQ-FINA");
    }
    /* ⚠ a foto de CIMA do modelo (planta cortada a 1,50 m) sai quase branca: paredes e piso claros sobre fundo branco, sem o contraste do hidro (que pinta o sistema da folha). Fica DESLIGADA até o BIM.fotoIso ganhar o foco da arquitetura (parede em meio-tom, piso em cor): pendência da F1 */
    (K_FOTO.planta ? pavs : []).forEach(function (pv, ip) {
      sub("planta-" + ip, function () {
        var cota = num(pv.cota, 0), ar = argsPlanta(b, cota), foto = fotoDe("planta-" + ip, ar), nome = "PLANTA DO MODELO" + (pavs.length > 1 ? " - " + txt(pv.nome).toUpperCase() : "") + " (CORTE A 1,50 M)";
        if (!foto) { c.avisos.push("Folha " + def.titulo + ": a foto da planta de " + txt(pv.nome) + " não saiu (o 3D do BIM não respondeu)."); return null; }
        var k = c.plano.k, wmm = (b.x1 - b.x0) * k, hmm = (b.z1 - b.z0) * k, maxW = A.w - 8, maxH = A.h - 24, f = Math.min(1, maxW / wmm, maxH / hmm), esc = f >= 0.999 ? "ESC 1:" + c.plano.escala : "SEM ESCALA";
        quadro(nome, esc, foto, wmm * f);
        return null;
      }, "PLANTA DO MODELO");
    });
    VISTAS_ISO.forEach(function (v) {
      sub(v.id, function () {
        var ar = argsIso(b, v.az), foto = fotoDe(v.id, ar);
        if (!foto) { c.avisos.push("Folha " + def.titulo + ": a foto da " + v.nome.toLowerCase() + " não saiu (o 3D do BIM não respondeu)."); return null; }
        var wmm = Math.min(K_FOTO.mmIso, A.w / 2 - 8, (A.h / 2 - 16) * ar.razao);
        quadro(v.nome, "SEM ESCALA", foto, wmm);
        return null;
      }, v.nome);
    });
    return { escala: "SEM ESCALA" };
  }

  function gerar(modelo, opcoes) {
    var op = opcoes || {}, r;
    if (txt(op.jogo).toLowerCase() === "legal" && op.legal && op.legal.prefeitura) { var LMg = dep("LegalMun", "./legalmun.js"); if (LMg) return LMg.gerar(modelo, opcoes); }   /* a folha da prefeitura tem selo, escalas e arranjo próprios */
    if (txt(op.jogo).toLowerCase() === "bombeiro") { var PS = dep("Pscip", "./pscip.js"); if (PS) return PS.gerar(modelo, opcoes); }   /* as do Corpo de Bombeiros também (js/pscip.js) */
    if (txt(op.jogo).toLowerCase() === "acessibilidade") { var AF = dep("AcsFolhas", "./acsfolhas.js"); if (AF) return AF.gerar(modelo, opcoes); }   /* e as de acessibilidade (js/acsfolhas.js) */
    if (txt(op.jogo).toLowerCase() === "escadas") { var EFo = dep("EscFolhas", "./escfolhas.js"); if (EFo) return EFo.gerar(modelo, opcoes); }   /* e as de escadas e rampas (js/escfolhas.js) */
    FOTO3D = typeof op.foto3d === "function" ? op.foto3d : null; IMAGENS = {}; FOTOS = {};
    if (QD()) QD().faltas = 0;
    /* MODELO DE VISTA PRONTO (js/bimvisual.js): o que vale no projeto vem junto com a vista do modelo (js/arqvista.js provedor) */
    var BVg = op.grafico && op.vista && op.vista.visual ? dep("BimVisual", "./bimvisual.js") : null, qV = op.vista && op.vista.visual, ESg = ES(), visAntes = null, comV = !!(BVg && qV && BVg.existe(qV.id) && ESg);
    if (comV) {
      op.vista.guardar = function (url, w, h) { var bin = binario(url), key; if (!bin) return null; key = "f" + (Object.keys(IMAGENS).length + 1); IMAGENS[key] = { jpeg: bin, pxW: w, pxH: h }; return key; };
      visAntes = ESg.ligarVisual({ planta: BVg.comCotas(BVg.ler(qV.id, "planta"), qV.cotas, 2.5), corte: BVg.comCotas(BVg.ler(qV.id, "corte"), qV.cotas, 2.5) });
    }
    var grafAntes = DS() ? DS().ligarGrafico(!!op.grafico) : false;   /* PADRÃO GRÁFICO: ligado por quem gera da tela (js/arqpranchasui.js opcoesDe); sem a opção, a folha é a de sempre */
    try {
      r = gerar0(modelo, opcoes);
      if (r.ok && aplicarJogo(normalizarConfig(opcoes)).conjuntos.executiva) r = juntarExecutiva(r, modelo, opcoes);
      if (r.ok && op.grafico && QD() && QD().faltas) r.avisos.push("Há campos dos quadros sem dado no modelo (material, rodapé, forro ou limite do município): saem com um traço na folha até serem preenchidos.");
      r.imagensPorChave = IMAGENS; r.jogo = normalizarConfig(opcoes).jogo; r.cliente = txt(op.proprietario || op.contratante);
    }
    finally { FOTO3D = null; IMAGENS = null; FOTOS = null; if (DS()) DS().ligarGrafico(grafAntes); if (comV) ESg.ligarVisual(visAntes); }
    return r;
  }
  function gerar0(modelo, opcoes) {
    var cfg = aplicarJogo(normalizarConfig(opcoes)), op = opcoes || {}, avisos = [], P = PR(), Md = MD();
    if (!modelo || !modelo.estado) return { ok: false, folhas: [], avisos: ["Modelo vazio: não há o que apresentar."] };
    if (!P || !P.carimboRA || !AP() || !DS() || !Md || !IX() || !PL() || !CT() || !QD()) return { ok: false, folhas: [], avisos: ["Os motores das pranchas de arquitetura não carregaram (js/arq*.js, js/prancha.js, js/acopranchas.js)."] };
    var dados = Md.extrair(modelo, { pavimentos: op.pavimentos, fase: op.fase });
    dados.avisos.forEach(function (a) { avisos.push(a); });
    if (!dados.paredes.length) return { ok: false, folhas: [], avisos: avisos.concat(["O modelo não tem paredes na fase de agora: não há planta para gerar."]) };
    var sit = situacoes(modelo, dados, { pavimentos: op.pavimentos, fase: op.fase }, avisos);
    /* ÍNDICES: os ambientes que valem são os da situação de DEPOIS (e os demolidos da de antes) */
    var dadosIx = {}; Object.keys(dados).forEach(function (k) { dadosIx[k] = dados[k]; });
    dadosIx.ambientes = arr(sit.depois.ambientes).concat(arr(sit.antes.ambientes).filter(function (a) { return a.status === "demolido"; }));
    var lim = IX().limitesDe(cfg.limites && (cfg.limites.ocupacaoMax != null || cfg.limites.permeavelMin != null || cfg.limites.aproveitamentoMax != null) ? cfg.limites : (cfg.municipio || {}));
    var idx = IX().calcular(dadosIx, { limites: lim, contornoLote: op.contornoLote, areaTerreno: op.areaTerreno, permeaveis: op.permeaveis, fatores: cfg.fatores, beiralNaProjecao: cfg.beiralNaProjecao, frente: op.frente });
    idx.avisos.forEach(function (a) { avisos.push(a); });
    if (cfg.arranjo !== "serie" && DG()) return gerarEmBlocos(modelo, op, cfg, dados, sit, idx, avisos);   /* o arranjo (js/arqdiagrama.js); "serie" = uma folha por conteúdo, como antes */
    var fe = escolherFormatoEscala(dados, cfg, avisos, true), geo = P.geometria(fe.formato, "paisagem", "RA");
    var E = DS().estilo(op.padrao);
    var codigo = cfg.prefixo, rev = cfg.revisao, data = txt(op.data).trim() || hoje();
    var emp = op.empresa, empObj = emp && typeof emp === "object" ? emp : null;

    /* contexto comum das folhas */
    var c = { E: E, geo: geo, A: geo.area, dados: dados, antes: sit.antes, depois: sit.depois, estadoDepois: sit.estadoDepois, idx: idx, op: { rua: cfg.rua, logo: op.logo, estiloCorte: op.estiloCorte, passeio: op.passeio, ruaMeia: op.ruaMeia, coresFachada: op.coresFachada, situacao: op.situacao, baldrame: op.baldrame }, cfg: cfg, vista: op.vista || null, avisos: avisos, avisosFolha: {},
      plano: { k: 1000 / fe.escala, escala: fe.escala, caixa: fe.caixa, semMuros: !!fe.semMuros }, escalaSit: escolherEscalaSituacao(idx, geo), cortes: CT().escolherCortes(dados, sit.depois, op.cortes), prefixo: codigo, rev: rev, empObj: empObj, total: 0, formatoNome: fe.formato, numeroDe: function () { return "?"; } };

    /* a lista de folhas */
    var defs = [], pavs = dados.pavimentos, cj = cfg.conjuntos;
    function add(tipo, pav) {
      var multi = pavs.length > 1 && pav != null, id = tipo + (multi ? "-p" + (pav + 1) : "");
      defs.push({ id: id, tipo: tipo, pav: pav, titulo: TITULO[tipo] + (multi ? " - " + txt(pavs[pav].nome).toUpperCase() : "") });
    }
    CONJUNTOS.forEach(function (tipo) {
      if (!cj[tipo]) return;
      if (tipo === "existente" || tipo === "demolir" || tipo === "layout" || tipo === "forro" || tipo === "piso" || tipo === "humanizada") { for (var i = 0; i < pavs.length; i++) add(tipo, i); }
      else add(tipo, null);
    });
    if (cj.esquadrias) for (var ie0 = 0; ie0 < pavs.length; ie0++) add("esquadrias", ie0);   /* R01: a planta de esquadrias (opt-in) vai depois da série */
    defs = defs.filter(function (d0) { if (d0.tipo === "renders" && !FOTO3D) { avisos.push("Folha " + d0.titulo + ": não gerada — " + MOTIVO_SEM_FOTO); return false; } return true; });
    defs = defs.filter(function (d0) { var vz = conteudoVazio({ dados: dados, depois: sit.depois }, d0); if (vz) avisos.push("Folha " + d0.titulo + ": não gerada — " + vz); return !vz; });   /* só sai folha com conteúdo */
    if (!defs.length && !cfg.interiores.ativo) return { ok: false, folhas: [], avisos: avisos.concat(["Nenhuma folha marcada para gerar."]) };
    defs.forEach(function (d, i) { d.rotulo = dois(i + 1); d.numero = codigo + "-" + d.rotulo; });
    c.total = defs.length;
    c.numeroDe = function (tipo) { for (var i = 0; i < defs.length; i++) if (defs[i].tipo === tipo) return codigo + "-" + defs[i].rotulo; return "(não gerada)"; };

    /* CADERNO DE INTERIORES (opcional, folhas A3 depois da série): INT-01… com a planta de móveis e as vistas de cada ambiente */
    var itensInt = [], geoI = null;  /* montado ANTES do desenho da série: a lista de folhas do quadro (ARQ-10) leva as INT */
    if (cfg.interiores && cfg.interiores.ativo) {
      if (!INT()) avisos.push("O motor do caderno de interiores (js/arqinteriores.js) não carregou.");
      else {
        geoI = P.geometria("A3", "paisagem", "RA"); c.depurar = op.depurar;
        try { var ri = INT().montar(c, cfg.interiores, geoI, E); itensInt = ri.itens; ri.avisos.forEach(function (a) { avisos.push(a); }); }
        catch (eI) { avisos.push("Caderno de interiores: " + (eI && eI.message ? eI.message : String(eI))); }
      }
    }
    c.intItens = itensInt;

    /* desenha cada folha (os quadros por último: a lista de folhas leva as escalas) */
    var Pl = PL(), Ct = CT(), Qd = QD(), feitas = {}, ordemDes = defs.filter(function (d) { return d.tipo !== "quadros"; }).concat(defs.filter(function (d) { return d.tipo === "quadros"; }));
    ordemDes.forEach(function (def) {
      var D = DS().novo(E, op.depurar === false ? false : true), res = {}, cc = c;
      cc.D = D; cc.def = def; cc.avisos = avisos;
      var nAv = avisos.length;
      try {
        if (def.tipo === "esquadrias") res = Pl.planta(cc, { modo: "layout", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: false, completo: false, esquadrias: true });
        else if (def.tipo === "situacao") res = desenharSituacao(cc, def);
        else if (def.tipo === "existente") res = Pl.planta(cc, { modo: "existente", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: c.cfg.cotasInternas, completo: false });
        else if (def.tipo === "demolir") res = Pl.planta(cc, { modo: "demolir", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: c.cfg.cotasInternas, completo: false });
        else if (def.tipo === "layout") res = desenharLayout(cc, def);
        else if (def.tipo === "cobertura") res = Pl.cobertura(cc);
        else if (def.tipo === "forro") res = desenharForro(cc, def);
        else if (def.tipo === "cortes") res = Ct.cortes(cc);
        else if (def.tipo === "fachadas") res = Ct.fachadas(cc);
        else if (def.tipo === "piso") res = Pl.paginacao(cc);
        else if (def.tipo === "quadros") res = desenharQuadros(cc, def, defs, feitas);
        else if (def.tipo === "humanizada") res = Pl.humanizada(cc);
        else if (def.tipo === "renders") res = desenharRenders(cc, def);
      } catch (e) {
        avisos.push("Folha " + def.numero + " (" + def.titulo + "): " + (e && e.message ? e.message : String(e)));
        D.texto(cc.A.x + 10, cc.A.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", E.T.titulo, { cor: VERMELHO });
      }
      c.avisosFolha[def.id] = avisos.slice(nAv).filter(function (a) { return a.indexOf(def.numero) === 0 || /^ARQ-\d\d|^Folha|^ARQ-/.test(a) || a.indexOf("Humanizada") === 0; });
      feitas[def.id] = { D: D, escala: (res && res.escala) || "INDICADA", res: res };
    });

    var emp0 = empObj ? "" : txt(emp), revNum = rev.replace(/^R/i, "") || "00";
    var pr = P.normalizar({ id: "arqpranchas", nome: TITULO_JOGO[cfg.jogo] || TITULO_JOGO.executivo, formato: fe.formato, orientacao: "paisagem", origem: "arquitetura",
      carimbo: { modelo: "RA", empresa: emp0, responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra), proprietario: txt(op.proprietario),
                 contratante: txt(op.contratante), local: txt(op.local), codigo: codigo, data: data, revisoes: [[revNum, cfg.descricaoRevisao, data]] },
      folhas: defs.map(function (d, i) { return { id: d.id, n: i + 1, conteudo: d.titulo, escala: feitas[d.id].escala, numero: codigo + " " + rev }; }) });
    var verificacao = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, porFolha: [] };
    var A = geo.area, janela = [A.x - 1, A.y - 1, A.x + A.w + 1, A.y + A.h + 1];
    var folhas = defs.map(function (def, i) {
      var f = feitas[def.id], conf = DS().conferir(f.D, janela);
      verificacao.textoTexto += conf.textoTexto.length; verificacao.textoLinha += conf.textoLinha.length; verificacao.foraJanela += conf.foraJanela.length; verificacao.total += conf.total;
      verificacao.porFolha.push({ numero: def.numero, textoTexto: conf.textoTexto, textoLinha: conf.textoLinha, foraJanela: conf.foraJanela });
      var svg = montarFolha(c, def, f.D, f.res, pr, pr.folhas[i], def.rotulo, geo, E);
      var o = { id: def.id, tipo: def.tipo, rotulo: def.rotulo, numero: def.numero, titulo: def.titulo, formato: fe.formato, escala: f.escala, svg: svg };
      if (op.depurar) o.caixasTexto = f.D.caixas;
      return o;
    });
    if (itensInt.length) {
      var codI = cfg.interiores.prefixo, cI = {}; Object.keys(c).forEach(function (k) { cI[k] = c[k]; }); cI.geo = geoI; cI.A = geoI.area; cI.prefixo = codI; cI.total = itensInt.length; cI.avisosFolha = {};
      var prI = P.normalizar({ id: "arqinteriores", nome: "Arquitetura - caderno de interiores", formato: "A3", orientacao: "paisagem", origem: "arquitetura",
        carimbo: { modelo: "RA", empresa: emp0, responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra), proprietario: txt(op.proprietario),
                   contratante: txt(op.contratante), local: txt(op.local), codigo: codI, data: data, revisoes: [[revNum, cfg.descricaoRevisao, data]] },
        folhas: itensInt.map(function (it, i) { return { id: it.def.id, n: i + 1, conteudo: it.def.titulo, escala: it.escala, numero: codI + " " + rev }; }) });
      var AI = geoI.area, janI = [AI.x - 1, AI.y - 1, AI.x + AI.w + 1, AI.y + AI.h + 1];
      itensInt.forEach(function (it, i) {
        var conf = DS().conferir(it.D, janI);
        verificacao.textoTexto += conf.textoTexto.length; verificacao.textoLinha += conf.textoLinha.length; verificacao.foraJanela += conf.foraJanela.length; verificacao.total += conf.total;
        verificacao.porFolha.push({ numero: it.def.numero, textoTexto: conf.textoTexto, textoLinha: conf.textoLinha, foraJanela: conf.foraJanela, detalhe: conf.detalhe || [] });
        cI.avisosFolha[it.def.id] = avisos.filter(function (a) { return a.indexOf(it.def.numero) === 0; });
        var svgI = montarFolha(cI, it.def, it.D, it.res, prI, prI.folhas[i], it.def.rotulo, geoI, E);
        var oI = { id: it.def.id, tipo: it.def.tipo, rotulo: it.def.rotulo, numero: it.def.numero, titulo: it.def.titulo, formato: "A3", escala: it.escala, svg: svgI, ambienteId: it.def.ambienteId, carimboFolha: it.def.carimboFolha };
        if (op.depurar) oI.caixasTexto = it.D.caixas;
        folhas.push(oI);
      });
    }
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    var lista = folhas.map(function (f) { return { numero: f.numero, titulo: f.titulo, formato: f.formato, escala: f.escala }; });
    return { ok: true, folhas: folhas, formato: fe.formato, escalaPlanta: fe.escala, indices: idx, lista: lista, avisos: avisos, verificacao: verificacao, prefixo: codigo, revisao: rev };
  }

  /* ================================================================ A FOLHA EXECUTIVA DE CORTES (js/arqexecutiva.js)
     Uma folha A1 (A0 se não couber): cortes AA e BB completos, perspectivado e 3D, detalhe 1:25, quadros e legenda. Vem DEPOIS da série (opt-in: conjuntos.executiva) ou sozinha
     (ArqPranchas.gerarExecutiva). Desenha no contexto do caderno (paraCaderno) com a geometria do formato; o resto (carimbo RA, notas, moldura) é o das outras folhas. */
  function executiva0(modelo, opcoes, ext) {
    var op = opcoes || {}, cfg = aplicarJogo(normalizarConfig(opcoes)), P = PR(), Ex = EX(), avisos = [];
    if (!Ex || !P) return { ok: false, folhas: [], avisos: ["O motor da folha executiva (js/arqexecutiva.js) não carregou."] };
    var e = ext || {}, codigo = cfg.prefixo, numero = e.numero || (codigo + "-01"), rotulo = numero.replace(/^.*-/, ""), data = txt(op.data).trim() || hoje(), rev = cfg.revisao, revNum = rev.replace(/^R/i, "") || "00";
    var emp = op.empresa, empObj = emp && typeof emp === "object" ? emp : null, emp0 = empObj ? "" : txt(emp), total = e.total || 1;
    var fmts = cfg.formato === "AUTO" ? ["A1", "A0"] : [cfg.formato], res = null, motivos = [];
    for (var i = 0; i < fmts.length && !res; i++) {
      var geo = P.geometria(fmts[i], "paisagem", "RA"), fmt = fmts[i];
      var o = paraCaderno(modelo, opcoes, geo, function (c, F) {
        var m = Ex.montar(c, F, geo, { numeroFolha: numero });
        if (!m.ok) return { ok: false, motivo: m.motivo };
        var def = { id: "executiva", tipo: "executiva", titulo: TITULO.executiva, numero: numero, rotulo: rotulo, carimboFolha: rotulo + "/" + dois(total) };
        c.total = total; c.prefixo = codigo; c.formatoNome = fmt;
        m.avisos.forEach(function (a) { c.avisos.push(a); });
        c.avisosFolha[def.id] = m.avisos.slice();
        var escTxt = "1:" + m.escCorte + (m.detalhe ? " / 1:25" : "");
        var pr = P.normalizar({ id: "arqexecutiva", nome: TITULO_JOGO[cfg.jogo] || TITULO_JOGO.executivo, formato: fmt, orientacao: "paisagem", origem: "arquitetura",
          carimbo: { modelo: "RA", empresa: emp0, responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra), proprietario: txt(op.proprietario),
                     contratante: txt(op.contratante), local: txt(op.local), codigo: codigo, data: data, revisoes: [[revNum, cfg.descricaoRevisao, data]] },
          folhas: [{ id: def.id, n: 1, conteudo: def.titulo, escala: escTxt, numero: codigo + " " + rev }] });
        var svg = montarFolha(c, def, m.D, {}, pr, pr.folhas[0], rotulo, geo, c.E);
        return { ok: true, m: m, svg: svg, def: def, escala: escTxt, idx: c.idx };
      });
      if (o.ok && o.svg) res = { o: o, fmt: fmt }; else motivos.push(fmt + ": " + txt(o.motivo || (o.avisos && o.avisos[0]) || "não coube"));
    }
    if (!res) return { ok: false, folhas: [], avisos: avisos.concat(["Folha executiva de cortes: não gerada — " + motivos.join(" | ")]) };
    var o2 = res.o, m = o2.m, A = P.geometria(res.fmt, "paisagem", "RA").area, f = { id: "executiva", tipo: "executiva", rotulo: rotulo, numero: numero, titulo: TITULO.executiva, formato: res.fmt, escala: o2.escala, svg: o2.svg, blocos: Object.keys(m.escalas).concat(m.colocados.map(function (q) { return q.id; })).filter(function (x, k, L) { return L.indexOf(x) === k; }) };
    if (op.depurar) f.caixasTexto = m.D.caixas;
    var conf = m.conferencia, cb = m.blocos, ver = { total: conf.total + cb.total, textoTexto: conf.textoTexto.length, textoLinha: conf.textoLinha.length, foraJanela: conf.foraJanela.length, blocosSobrepostos: cb.sobrepostos.length, blocosCortados: cb.cortados.length, blocosPerto: cb.pertoDemais.length,
      porFolha: [{ numero: numero, textoTexto: conf.textoTexto, textoLinha: conf.textoLinha, foraJanela: conf.foraJanela, detalhe: conf.detalhe || [], blocos: cb }] };
    void A;
    return { ok: true, folhas: [f], formato: res.fmt, indices: o2.idx, lista: [{ numero: numero, titulo: f.titulo, formato: res.fmt, escala: o2.escala }], avisos: o2.avisos || [], verificacao: ver, prefixo: codigo, revisao: rev,
      executiva: { fatos: m.fatos, quantitativos: m.quantitativos, chamadas: m.chamadas, chamadasDetalhe: m.chamadasDetalhe, leaders: m.leaders, leadersDetalhe: m.leadersDetalhe, ocupacao: m.ocupacao, moveisVista: m.moveisVista, aberturas: m.aberturas, tagsPos: m.tagsPos, desenho: m.D, colocados: m.colocados.map(function (q) { return { id: q.id, x: q.x, y: q.y, w: q.w, h: q.h }; }), tags: m.tags, detalhe: m.detalhe, pend3d: m.pend3d, escCorte: m.escCorte, escalas: m.escalas, cortes: m.cortes.map(function (ct) { return { letra: ct.letra, eixo: ct.eixo, coord: ct.coord }; }), tabelas: m.tabelasIds } };
  }
  /* o próximo número de folha do prefixo (as folhas de outro prefixo, como INT-nn do caderno de interiores, não contam); o prefixo entra escapado no RegExp */
  function escRe(t) { return txt(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function proximoNumero(folhas, cod) {
    var re = new RegExp("^" + escRe(cod) + "-(\\d+)$"), maior = 0;
    arr(folhas).forEach(function (f) { var mm = re.exec(txt(f && f.numero)); if (mm) maior = Math.max(maior, +mm[1]); });
    return maior + 1;
  }
  /* depois da série: a folha executiva leva o próximo número; a numeração das outras folhas não muda */
  function juntarExecutiva(r, modelo, opcoes) {
    var cod = r.prefixo, n = proximoNumero(r.folhas, cod), e = executiva0(modelo, opcoes, { numero: cod + "-" + dois(n), total: n });
    (e.avisos || []).forEach(function (a) { r.avisos.push(a); });
    if (!e.ok) return r;
    e.folhas.forEach(function (f) { r.folhas.push(f); });
    e.lista.forEach(function (q) { r.lista.push(q); });
    r.verificacao.total += e.verificacao.total; r.verificacao.textoTexto += e.verificacao.textoTexto; r.verificacao.textoLinha += e.verificacao.textoLinha; r.verificacao.foraJanela += e.verificacao.foraJanela;
    ["blocosSobrepostos", "blocosCortados", "blocosPerto"].forEach(function (k) { if (r.verificacao[k] != null) r.verificacao[k] += e.verificacao[k]; });
    e.verificacao.porFolha.forEach(function (p) { r.verificacao.porFolha.push(p); });
    r.executiva = e.executiva;
    return r;
  }
  /* a folha executiva SOZINHA (mesma assinatura de gerar): { ok, folhas: [uma], avisos, verificacao, executiva: { fatos, quantitativos, chamadas, tags, detalhe… } } */
  function gerarExecutiva(modelo, opcoes, ext) {
    var op = opcoes || {}, r, e = ext || (op.numeroFolha ? { numero: txt(op.numeroFolha) } : null);   /* ext = { numero, total }: o código da folha vem de quem chama; é o mesmo no carimbo e na chamada do detalhe */
    FOTO3D = typeof op.foto3d === "function" ? op.foto3d : null; IMAGENS = {}; FOTOS = {};
    try {
      if (!modelo || !modelo.estado) return { ok: false, folhas: [], avisos: ["Modelo vazio: não há o que apresentar."] };
      r = executiva0(modelo, opcoes, e); r.imagensPorChave = IMAGENS; r.jogo = normalizarConfig(opcoes).jogo; r.cliente = txt(op.proprietario || op.contratante);
    } finally { FOTO3D = null; IMAGENS = null; FOTOS = null; }
    return r;
  }

  /* ================================================================ CADERNO EXECUTIVO (js/arqcaderno.js, 15/11/2026)
     O caderno é um documento A3 de uma página por assunto; ele NÃO redesenha: pede aqui o contexto de desenho (dados do modelo, índices, situações, escala) numa ÁREA PRÓPRIA
     (a área útil da página do caderno, não a da prancha) e chama os mesmos desenhos das pranchas (desenharDef, desenharSituacao, desenharRenders…).
     `geo` = { area:{x,y,w,h}, coluna:{…}, carimbo:{…} } (a mesma forma de P.geometria); `fn(c, F)` roda com as fotos do 3D ligadas e devolve o que o caderno monta. */
  var ESC_CADERNO = [50, 75, 100, 125, 150, 200, 250, 300];
  function paraCaderno(modelo, opcoes, geo, fn) {
    var op = opcoes || {}, cfg = normalizarConfig(opcoes), avisos = [], Md = MD(), P = PR(), out, herda = IMAGENS !== null;   /* herda: já dentro de um gerar() (a folha executiva depois da série): o 3D e as fotos são os dele */
    if (!herda) { FOTO3D = typeof op.foto3d === "function" ? op.foto3d : null; IMAGENS = {}; FOTOS = {}; }
    try {
      if (!modelo || !modelo.estado) return { ok: false, avisos: ["Modelo vazio: não há o que apresentar."] };
      if (!P || !AP() || !DS() || !Md || !IX() || !PL() || !CT() || !QD()) return { ok: false, avisos: ["Os motores das pranchas de arquitetura não carregaram (js/arq*.js)."] };
      var dados = Md.extrair(modelo, { pavimentos: op.pavimentos, fase: op.fase });
      dados.avisos.forEach(function (a) { avisos.push(a); });
      if (!dados.paredes.length) return { ok: false, avisos: avisos.concat(["O modelo não tem paredes na fase de agora: não há planta para gerar."]) };
      var sit = situacoes(modelo, dados, { pavimentos: op.pavimentos, fase: op.fase }, avisos);
      var dadosIx = {}; Object.keys(dados).forEach(function (k) { dadosIx[k] = dados[k]; });
      dadosIx.ambientes = arr(sit.depois.ambientes).concat(arr(sit.antes.ambientes).filter(function (a) { return a.status === "demolido"; }));
      var lim = IX().limitesDe(cfg.limites && (cfg.limites.ocupacaoMax != null || cfg.limites.permeavelMin != null || cfg.limites.aproveitamentoMax != null) ? cfg.limites : (cfg.municipio || {}));
      var idx = IX().calcular(dadosIx, { limites: lim, contornoLote: op.contornoLote, areaTerreno: op.areaTerreno, permeaveis: op.permeaveis, fatores: cfg.fatores, beiralNaProjecao: cfg.beiralNaProjecao, frente: op.frente });
      idx.avisos.forEach(function (a) { avisos.push(a); });
      var cx = caixaPlano(dados), escP = null;
      for (var ie = 0; ie < ESC_CADERNO.length && !escP; ie++) if (cabePlanta({ area: geo.area }, cx, ESC_CADERNO[ie])) escP = ESC_CADERNO[ie];
      if (!escP) { escP = ESC_CADERNO[ESC_CADERNO.length - 1]; avisos.push("A planta não cabe na página do caderno nem em 1:" + escP + ": confira o contorno do modelo."); }
      var E = DS().estilo(op.padrao), emp = op.empresa, empObj = emp && typeof emp === "object" ? emp : null, numMap = {};
      var c = { E: E, geo: geo, A: geo.area, dados: dados, antes: sit.antes, depois: sit.depois, estadoDepois: sit.estadoDepois, idx: idx, op: { rua: cfg.rua, logo: op.logo, estiloCorte: op.estiloCorte, passeio: op.passeio, ruaMeia: op.ruaMeia, coresFachada: op.coresFachada, situacao: op.situacao, baldrame: op.baldrame }, cfg: cfg, vista: ES() && ES().grafico ? op.vista || null : null, avisos: avisos, avisosFolha: {},
        plano: { k: 1000 / escP, escala: escP, caixa: cx }, escalaSit: escolherEscalaSituacao(idx, geo), cortes: CT().escolherCortes(dados, sit.depois, op.cortes), prefixo: "CAD", rev: cfg.revisao, empObj: empObj, total: 0, formatoNome: "A3",
        numeroDe: function (tipo) { return numMap[tipo] || "(não gerada)"; }, depurar: op.depurar };
      var F = { numMap: numMap, desenharDef: function (def) { return desenharDef(c, def, []); }, desenharSituacao: desenharSituacao, desenharRenders: desenharRenders, blocosNotas: blocosNotas, aviso: VERMELHO, hoje: hoje, MOTIVO_SEM_FOTO: MOTIVO_SEM_FOTO, caixaModelo: caixaModelo, fotoDe: fotoDe, argsIso: argsIso, argsPlanta: argsPlanta, VISTAS_ISO: VISTAS_ISO, K_FOTO: K_FOTO, temFoto: !!FOTO3D };
      out = fn(c, F) || {};
      out.imagensPorChave = IMAGENS; out.avisos = avisos; out.ok = out.ok !== false;
      return out;
    } finally { if (!herda) { FOTO3D = null; IMAGENS = null; FOTOS = null; } }
  }

  /* ================================================================ O ARRANJO: blocos → folhas (js/arqdiagrama.js) */
  var GRUPO_TIPO = { situacao: "situacao", existente: "reforma", demolir: "reforma", layout: "projeto", cortes: "projeto", fachadas: "projeto", cobertura: "complementar", forro: "complementar", piso: "complementar", quadros: "quadros", humanizada: "humanizada", esquadrias: "projeto", renders: "renders" };
  var AVISO_FIXO = { "01": "situacao", "05": "cobertura", "06": "forro", "07": "cortes", "08": "fachadas", "09": "piso" };   /* os avisos dos desenhos citam "ARQ-05"… da série antiga: no arranjo vira o número da folha onde o conteúdo caiu */
  var LINHAS_LISTA = 30;
  function listaDefs(cfg, pavs) {
    var defs = [], cj = cfg.conjuntos;
    function add(tipo, pav) {
      var multi = pavs.length > 1 && pav != null, id = tipo + (multi ? "-p" + (pav + 1) : "");
      defs.push({ id: id, tipo: tipo, pav: pav, titulo: TITULO[tipo] + (multi ? " - " + txt(pavs[pav].nome).toUpperCase() : "") });
    }
    CONJUNTOS.forEach(function (tipo) {
      if (!cj[tipo]) return;
      if (tipo === "existente" || tipo === "demolir" || tipo === "layout" || tipo === "forro" || tipo === "piso" || tipo === "humanizada") { for (var i = 0; i < pavs.length; i++) add(tipo, i); }
      else add(tipo, null);
    });
    if (cj.esquadrias) for (var ie = 0; ie < pavs.length; ie++) add("esquadrias", ie);
    return defs;
  }
  function desenharDef(c, def, defs) {
    var Pl = PL(), Ct = CT(), cc = c;
    if (def.tipo === "situacao") return desenharSituacao(cc, def);
    if (def.tipo === "existente") return Pl.planta(cc, { modo: "existente", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: cc.cfg.cotasInternas, completo: false });
    if (def.tipo === "demolir") return Pl.planta(cc, { modo: "demolir", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: cc.cfg.cotasInternas, completo: false });
    if (def.tipo === "layout") return desenharLayout(cc, def);
    if (def.tipo === "esquadrias") return Pl.planta(cc, { modo: "layout", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: false, completo: false, esquadrias: true });
    if (def.tipo === "cobertura") return Pl.cobertura(cc);
    if (def.tipo === "forro") return desenharForro(cc, def);
    if (def.tipo === "cortes") return Ct.cortes(cc);
    if (def.tipo === "fachadas") return Ct.fachadas(cc);
    if (def.tipo === "piso") return Pl.paginacao(cc);
    if (def.tipo === "quadros") return desenharQuadros(cc, def, defs, {});
    if (def.tipo === "humanizada") return Pl.humanizada(cc);
    if (def.tipo === "renders") return desenharRenders(cc, def);
    return {};
  }
  var ZERO = { s: 0, sg: 0, tb: 0, cx: 0 };
  /* a planta existente sem nada existente, a de demolir/construir sem demolição (nem existente + novo juntos) não têm o que mostrar: devolve o motivo, ou "" */
  function conteudoVazio(c, def) {
    if (def.tipo === "renders") return FOTO3D ? "" : MOTIVO_SEM_FOTO;
    /* SÉRIE SEM FOLHA VAZIA (15/11/2026): a folha de um pavimento só sai se ele tem o que mostrar (parede e, para forro/piso/humanizada, ambiente). Roteiro do defeito: a série
       gerava layout/forro/piso/humanizada de TODO pavimento, e o desenho usava sempre o térreo (pav 0) — o Superior saía repetido ou vazio (ARQ-09 = 10, 13 = 14, 16 = 17). */
    if (def.pav != null && /^(layout|forro|piso|humanizada|esquadrias)$/.test(def.tipo)) {
      var dd = c.dados, pvv = function (x) { return x.pav === def.pav; }, ambs = arr(c.depois && c.depois.ambientes).filter(pvv);
      var temParede = arr(dd.paredes).some(function (w) { return !w.muro && pvv(w) && w.status !== "demolido"; });
      if (!temParede) return "o pavimento não tem parede nesta fase.";
      if (def.tipo === "forro" && !(arr(c.depois && c.depois.forros).some(function (f) { return f.status !== "demolido" && (f.pav == null ? def.pav === 0 : f.pav === def.pav); }) || ambs.length)) return "o pavimento não tem ambiente nem forro.";
      if ((def.tipo === "piso" || def.tipo === "humanizada") && !ambs.length) return "o pavimento não tem ambiente delimitado.";
    }
    if (def.tipo !== "existente" && def.tipo !== "demolir") return "";
    var d = c.dados, pv = function (x) { return def.pav == null || x.pav === def.pav; };
    var els = arr(d.paredes).filter(function (w) { return !w.muro && pv(w); }).concat(arr(d.pilares).filter(pv)).concat(arr(d.lajes).filter(pv));
    function tem(st) { return els.some(function (e) { return e.status === st; }); }
    if (def.tipo === "existente") return tem("existente") || tem("demolido") ? "" : "o modelo não tem nada existente (obra nova).";
    return tem("demolido") || (tem("existente") && tem("novo")) ? "" : (tem("existente") ? "o modelo só tem elementos existentes: não há demolição nem construção nova (a planta existente já mostra o levantamento)." : "o modelo não tem demolição nem reforma (tudo é a construir).");
  }
  /* desenha todos os conteúdos para o formato `fmt` e devolve os BLOCOS (cada um rígido, na escala dele). av = os avisos desta rodada */
  function renderarBlocos(ctx, fmt, fe, av) {
    var G = DG(), c = ctx.novoC(fmt, fe, av), defs = ctx.defs.map(function (d) { var o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; }); return o; }), blocos = [];
    var ordemDes = defs.filter(function (d) { return d.tipo !== "quadros"; }).concat(defs.filter(function (d) { return d.tipo === "quadros"; }));
    ordemDes.forEach(function (def) {
      var vazio = conteudoVazio(c, def);
      if (vazio) { av.push("Folha " + def.titulo + ": não gerada — " + vazio); def.vazio = true; return; }   /* sem o que desenhar, o bloco não entra (nem título, nem norte, nem lista) */
      var D = DS().novo(ctx.E, true), res = {}, subs = [], nAv = av.length;
      c.D = D; c.def = def;
      c.bloco = function (nome, fn, titulo) { var b = G.capturar(D, fn); b.sub = nome; b.tituloBloco = titulo || def.titulo; subs.push(b); return b.res; };
      try { res = desenharDef(c, def, ctx.defs) || {}; }
      catch (e) { av.push("Folha " + def.titulo + ": " + (e && e.message ? e.message : String(e))); D.texto(c.A.x + 10, c.A.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", ctx.E.T.titulo, { cor: VERMELHO }); }
      c.bloco = null;
      var caps = subs.slice();
      if (subs.length) { var rest = G.resto(D, subs.map(function (b) { return b.faixa; })); if (rest.box) { rest.sub = "resto"; rest.tituloBloco = def.titulo; caps.push(rest); } }
      else { var todo = G.recorte(D, ZERO, G.marca(D)); todo.sub = ""; todo.tituloBloco = def.titulo; caps.push(todo); }
      def.avisos = av.slice(nAv).filter(function (a) { return /^ARQ-\d\d|^Folha|^ARQ-|^Humanizada/.test(a); });
      def.idx = ordemDes.indexOf(def);
      caps.forEach(function (cap, si) {
        if (!cap.box) return;
        var tabela = /^(quadro|esquadrias|acabamentos|lista)/.test(cap.sub || "");
        blocos.push({ id: def.id + (cap.sub ? ":" + cap.sub : ""), defId: def.id, tipo: def.tipo, titulo: def.titulo, tituloBloco: cap.tituloBloco, escala: tabela ? "SEM ESCALA" : txt(res && res.escala) || "INDICADA", grupo: GRUPO_TIPO[def.tipo] || def.id,
          ordem: ctx.defs.map(function (d) { return d.id; }).indexOf(def.id) * 10 + si, w: cap.box[2] - cap.box[0], h: cap.box[3] - cap.box[1], bloco: cap, fixo: ctx.fixos[def.id + (cap.sub ? ":" + cap.sub : "")] || null });
      });
    });
    return { c: c, blocos: blocos, defs: defs };
  }
  /* a lista de folhas: linhas = [[numero, titulo, formato, escala]…] repartidas em blocos de até LINHAS_LISTA linhas */
  function blocosLista(ctx, c, linhas) {
    var G = DG(), Qd = QD(), A = c.A, out = [], n = Math.max(1, Math.ceil(linhas.length / LINHAS_LISTA)), cols = [{ t: "FOLHA", f: 1.2, al: "E" }, { t: "TÍTULO", f: 6.4, al: "E" }, { t: "FORMATO", f: 1.2 }, { t: "ESCALA", f: 1.4 }];
    for (var k = 0; k < n; k++) {
      var D = DS().novo(ctx.E, true), parte = linhas.slice(k * LINHAS_LISTA, (k + 1) * LINHAS_LISTA), cap = G.capturar(D, function () { return Qd.tabela(D, A.x + 4, A.y + 2, Math.min(A.w - 8, 330), "LISTA DE FOLHAS" + (n > 1 ? " (" + (k + 1) + "/" + n + ")" : ""), cols, parte); });
      if (!cap.box) continue;
      out.push({ id: "quadros:lista-" + (k + 1), defId: "lista", tipo: "lista", titulo: "LISTA DE FOLHAS", tituloBloco: "LISTA DE FOLHAS", escala: "SEM ESCALA", grupo: "quadros", ordem: 9999 + k, w: cap.box[2] - cap.box[0], h: cap.box[3] - cap.box[1], bloco: cap, fixo: ctx.fixos["quadros:lista-" + (k + 1)] || null });
    }
    return out;
  }
  function escalaDe(bl) {
    var u = [], so = true;
    bl.forEach(function (b) { var e = txt(b.escala); if (e && e !== "SEM ESCALA" && u.indexOf(e) < 0) { u.push(e); so = false; } });
    return so ? "SEM ESCALA" : u.join(" / ");
  }
  /* o título da folha: o que ela traz, na ordem da série (conteúdo inteiro → o título do conteúdo; só parte dele → o título do bloco) */
  /* "PLANTA DE FORRO - TÉRREO" e "PLANTA DE FORRO - 1º PAVIMENTO" na mesma folha viram "PLANTA DE FORRO - TÉRREO E 1º PAVIMENTO": o carimbo repetia o nome inteiro e a letra encolhia */
  function juntarPavimentos(partes) {
    var ord = [], por = {};
    partes.forEach(function (t) { var i = t.lastIndexOf(" - "), base = i > 0 ? t.slice(0, i) : t, fim = i > 0 ? t.slice(i + 3) : ""; if (!por[base]) { por[base] = []; ord.push(base); } if (fim) por[base].push(fim); });
    return ord.map(function (b) { var f = por[b]; return !f.length ? b : b + " - " + (f.length > 1 ? f.slice(0, -1).join(", ") + " E " + f[f.length - 1] : f[0]); });
  }
  function tituloDaFolha(bl, todos) {
    var partes = [], porDef = {};
    todos.forEach(function (b) { (porDef[b.defId] = porDef[b.defId] || []).push(b.id); });
    var vistos = {}, ord = bl.slice().sort(function (a, b) { return a.ordem - b.ordem; });
    ord.forEach(function (b) {
      var irmaos = porDef[b.defId] || [], todosAqui = irmaos.every(function (id) { return ord.some(function (q) { return q.id === id; }); });
      var t = todosAqui ? b.titulo : b.tituloBloco;
      if (t && !vistos[t]) { vistos[t] = 1; partes.push(t); }
    });
    if (DS().S.grafico) partes = juntarPavimentos(partes);
    var s = partes.join(" / ");
    while (s.length > 96 && partes.length > 2) { partes.pop(); s = partes.join(" / ") + " E OUTROS"; }
    return s;
  }

  /* UMA FOLHA, UM ASSUNTO (padrão gráfico, 29/12/2026). O arranjo por ocupação punha o forro do 1º pavimento ao lado do piso do térreo, a planta humanizada sozinha e um corte no meio das
     esquadrias: papel aproveitado e jogo desorganizado. Aqui os dois pavimentos do mesmo desenho saem lado a lado, os cortes juntos e as fachadas juntas. Dois assuntos seguidos só dividem a folha
     quando os dois inteiros cabem nela (a casa pequena não vira oito folhas quase vazias). Põe `tema` nos blocos; o arranjo respeita (js/arqdiagrama.js). */
  var TEMA_TIPO = { situacao: "implantacao", cobertura: "implantacao", existente: "reforma", demolir: "reforma", layout: "layout", esquadrias: "esquadrias", forro: "forro", piso: "piso", cortes: "cortes", fachadas: "fachadas", quadros: "quadros", lista: "quadros", humanizada: "humanizada", renders: "renders" };
  var ORDEM_TEMA = ["implantacao", "reforma", "layout", "cortes", "fachadas", "esquadrias", "piso", "forro", "quadros", "humanizada", "renders"];   /* a sequência em que se lê o jogo: o lote, as plantas, os cortes, as fachadas e depois o acabamento */
  function temasDosBlocos(G, blocos, area) {
    var L = [], por = {}, atual = null;
    blocos.slice().sort(function (a, b) { return a.ordem - b.ordem; }).forEach(function (b) { var t = TEMA_TIPO[b.tipo] || b.tipo; if (!por[t]) { por[t] = { t: t, b: [] }; L.push(por[t]); } por[t].b.push(b); });
    function folhas(bs) { return G.empacotar(bs.map(function (b) { return { id: b.id, w: b.w, h: b.h, grupo: b.grupo, ordem: b.ordem }; }), area); }
    function pos(t) { var p = ORDEM_TEMA.indexOf(t); return p < 0 ? 99 : p; }
    L.sort(function (a, b) { return pos(a.t) - pos(b.t); });
    var n = 0; L.forEach(function (g) { g.b.forEach(function (b) { b.ordem = ++n; }); });
    L.forEach(function (g) {
      if (atual && g.t !== "renders") { var u = atual.b.concat(g.b), r = folhas(u); if (r.folhas.length === 1 && !r.naoCabe.length) { atual.b = u; g.b.forEach(function (b) { b.tema = atual.t; }); return; } }
      atual = g; g.b.forEach(function (b) { b.tema = g.t; });
    });
    return blocos;
  }
  /* OS RENDERS FICAM NO FIM (F1): as fotos nunca entram nos vazios das folhas da série (a perspectiva solta na folha da situação): empacotam à parte e as folhas delas vêm depois */
  function empac(G, blocos, area, opcoes) {
    var rend = arr(blocos).filter(function (b) { return b.tipo === "renders"; }), norm = arr(blocos).filter(function (b) { return b.tipo !== "renders"; });
    if (!rend.length || !norm.length) return G.empacotar(blocos, area, opcoes);
    var a = G.empacotar(norm, area, opcoes), b = G.empacotar(rend, area, opcoes), folhas = a.folhas.concat(b.folhas);
    return { folhas: folhas, naoCabe: a.naoCabe.concat(b.naoCabe), avisos: a.avisos.concat(b.avisos), area: a.area || b.area, ocupacaoMedia: folhas.length ? folhas.reduce(function (t, f) { return t + f.ocupacao; }, 0) / folhas.length : 0 };
  }
  /* ------------------------------------------------------------ A CAPA (F1): folha ARQ-00 com os dados da obra e o ÍNDICE de todas as folhas do caderno
     Como no hidcaderno: o que a capa mostra sai do cadastro (carimbo) e da lista de folhas gerada; dado que falta aparece "informe" em vermelho (nunca inventado). */
  function desenharCapa(c, D, op, cfg, linhas, data) {
    var A = c.A, T = D.E.T, Qd = QD(), x0 = A.x + 6, y = A.y + 14, wTot = A.w - 12;
    function campo(rot, val) {
      D.texto(x0, y, rot, T.tabelaCab, { peso: 0.2 });
      var v = txt(val).trim();
      D.texto(x0 + 42, y, v || "informe", T.tabela * 1.15, v ? {} : { cor: VERMELHO });
      y += T.tabela * 2.1;
    }
    D.texto(x0, y + 6, "PROJETO EXECUTIVO DE ARQUITETURA", T.titulo * 2.2, { peso: 0.5 }); y += 20;
    D.texto(x0, y, txt(cfg.descricaoRevisao).toUpperCase() + " - REVISÃO " + cfg.revisao, T.tabela * 1.2, {}); y += 12;
    D.linha(x0, y - 6, x0 + Math.min(wTot, 330), y - 6, "ARQ-HACHURA"); y += 4;
    var emp = op.empresa && typeof op.empresa === "object" ? op.empresa : null;
    campo("OBRA", op.obra); campo("PROPRIETÁRIO", op.proprietario); campo("LOCAL", op.local);
    campo("EMPRESA", emp ? emp.nome : op.empresa); campo("RESPONSÁVEL TÉCNICO", [txt(op.responsavel), txt(op.registro)].join(" ").trim()); campo("DATA", data);
    y += 6;
    /* o índice, em colunas de até LINHAS_LISTA linhas lado a lado (cabe de uma A3 a uma A0 sem estourar a área) */
    var cols = [{ t: "FOLHA", f: 1.2, al: "E" }, { t: "TÍTULO", f: 6.4, al: "E" }, { t: "FORMATO", f: 1.2 }, { t: "ESCALA", f: 1.4 }], nCol = Math.max(1, Math.ceil(linhas.length / LINHAS_LISTA)), wCol = Math.min(330, (wTot - (nCol - 1) * 6) / nCol), xx = x0, yy = y, maxH = 0;
    for (var k = 0; k < nCol; k++) {
      var parte = linhas.slice(k * LINHAS_LISTA, (k + 1) * LINHAS_LISTA);
      var t = Qd.tabela(D, xx, yy, wCol, "ÍNDICE DE FOLHAS" + (nCol > 1 ? " (" + (k + 1) + "/" + nCol + ")" : ""), cols, parte);
      maxH = Math.max(maxH, t.h); xx += wCol + 6;
    }
    return { escala: "SEM ESCALA", altura: yy + maxH - A.y, colunas: nCol };
  }

  function gerarEmBlocos(modelo, op, cfg, dados, sit, idx, avisos) {
    var P = PR(), G = DG(), E = DS().estilo(op.padrao), codigo = cfg.prefixo, rev = cfg.revisao, data = txt(op.data).trim() || hoje(), emp = op.empresa, empObj = emp && typeof emp === "object" ? emp : null, emp0 = empObj ? "" : txt(emp), revNum = rev.replace(/^R/i, "") || "00";
    var defs = listaDefs(cfg, dados.pavimentos);
    if (!defs.length && !cfg.interiores.ativo) return { ok: false, folhas: [], avisos: avisos.concat(["Nenhuma folha marcada para gerar."]) };
    var fixos = cfg.fixos || {}, numMap = {}, formatosFolha = cfg.formatosFolha || {};
    var OPC = { areas: {} };   /* as áreas úteis das folhas cujo formato o usuário trocou (js/arqdiagrama.js: opcoes.areas) */
    Object.keys(formatosFolha).forEach(function (k) { var gF = P.geometria(formatosFolha[k], "paisagem", "RA"); OPC.areas[k] = { w: gF.area.w, h: gF.area.h }; });
    var ctx = { E: E, defs: defs, fixos: fixos };
    ctx.novoC = function (fmt, fe, av) {
      var geo = P.geometria(fmt, "paisagem", "RA");
      return { E: E, geo: geo, A: geo.area, dados: dados, antes: sit.antes, depois: sit.depois, estadoDepois: sit.estadoDepois, idx: idx, op: { rua: cfg.rua, logo: op.logo, estiloCorte: op.estiloCorte, passeio: op.passeio, ruaMeia: op.ruaMeia, coresFachada: op.coresFachada, situacao: op.situacao, baldrame: op.baldrame }, cfg: cfg, vista: op.vista || null, avisos: av, avisosFolha: {},
        plano: { k: 1000 / fe.escala, escala: fe.escala, caixa: fe.caixa }, escalaSit: escolherEscalaSituacao(idx, geo), cortes: CT().escolherCortes(dados, sit.depois, op.cortes), prefixo: codigo, rev: rev, empObj: empObj, total: 0, formatoNome: fmt,
        numeroDe: function (tipo) { return numMap[tipo] || "(não gerada)"; }, emBlocos: true, depurar: op.depurar,
        temTipo: function (tipo) { return defs.some(function (q) { return q.tipo === tipo; }); } };   /* no arranjo o NÚMERO da folha só existe depois de tudo desenhado; saber se ela vai existir, dá para saber antes */
    };

    /* ---- caderno de interiores (A3 por padrão): primeiro, porque a lista de folhas do quadro leva as folhas INT */
    var diagCandI = [];
    var itensInt = [], blocosInt = [], geoI = null, fmtI = cfg.interiores.formato === "AUTO" ? "A3" : (cfg.interiores.formato || "A3");
    if (cfg.interiores && cfg.interiores.ativo) {
      var INTm = INT();
      if (!INTm || !INTm.montarBlocos) avisos.push("O motor do caderno de interiores (js/arqinteriores.js) não carregou.");
      else {
        /* formato do caderno: AUTO testa A3 e A2 (a área útil da A3 é 249 x 271 mm: não cabem dois desenhos 1:25 lado a lado) e fica com o de menos folhas
           entre os que passam de 30 % de ocupação média; um formato só para o caderno inteiro */
        var fmtsI = cfg.interiores.formato === "AUTO" ? ["A3", "A2"] : [fmtI], melhorI = null;
        fmtsI.forEach(function (fm) {
          var gI = P.geometria(fm, "paisagem", "RA"), avI = [], cInt = ctx.novoC(fm, { escala: 50, caixa: dados.caixa }, avI), ri = null;
          try { ri = INTm.montarBlocos(cInt, cfg.interiores, gI, E, { fixos: fixos }); } catch (eI) { avisos.push("Caderno de interiores: " + (eI && eI.message ? eI.message : String(eI))); return; }
          var AI0 = gI.area, med = ri.itens.length ? ri.itens.reduce(function (s0, it) { var u = 0; it.blocos.forEach(function (b) { u += b.w * b.h; }); return s0 + u / (AI0.w * AI0.h); }, 0) / ri.itens.length : 0;
          var cand = { fm: fm, g: gI, ri: ri, n: ri.itens.length, med: med, ok: med >= 0.30 };
          if (!melhorI || (cand.ok && !melhorI.ok) || (cand.ok === melhorI.ok && (cand.n < melhorI.n || (cand.n === melhorI.n && cand.med > melhorI.med)))) melhorI = cand;
          diagCandI.push({ formato: fm, folhas: cand.n, ocupacaoMedia: med });
        });
        if (melhorI) { fmtI = melhorI.fm; geoI = melhorI.g; itensInt = melhorI.ri.itens; blocosInt = melhorI.ri.blocos; melhorI.ri.avisos.forEach(function (a) { avisos.push(a); }); }
      }
    }
    var linhasInt = itensInt.map(function (it) { return [it.def.numero, it.def.titulo, fmtI, it.escala]; });

    /* ---- a série ARQ: cada formato candidato desenha tudo, empacota e é avaliado */
    var cands = [], rodadas = {}, resultado = null, escolha = null;
    if (defs.length) {
      var AUTO = cfg.formato === "AUTO", formatos = AUTO ? ["A3", "A2", "A1", "A0"] : [cfg.formato];
      if (AUTO && cfg.arranjoFormato && (Object.keys(formatosFolha).length || Object.keys(fixos).some(function (k) { return !/^int:/.test(k); }))) formatos = [cfg.arranjoFormato];
      var ultimo = null;
      var avaliarFormatos = function (lista) { lista.forEach(function (fmt) {
        var av = [], fe = escolherFormatoEscala(dados, { formato: fmt, escala: cfg.escala }, av), ok = !fe.estourou && (!AUTO || fe.escala <= 100);
        if (AUTO && !ok && formatos.length > 1 && fmt !== formatos[formatos.length - 1]) { cands.push({ formato: fmt, res: { folhas: [], naoCabe: ["escala"], ocupacaoMedia: 0 }, ok: false }); return; }
        var rr = renderarBlocos(ctx, fmt, fe, av), geo = rr.c.geo, areaC = { w: geo.area.w, h: geo.area.h }, res = empac(G, rr.blocos, areaC, OPC);
        /* a lista de folhas também ocupa lugar: entra na avaliação do formato (uma linha por folha estimada, mais as do caderno INT) */
        var falsas = []; for (var qf = 0; qf < res.folhas.length; qf++) falsas.push(["ARQ-00", "TÍTULO DA FOLHA", fmt, "1:50"]);
        res = empac(G, rr.blocos.concat(blocosLista(ctx, rr.c, falsas.concat(linhasInt))), areaC, OPC);
        rodadas[fmt] = { rr: rr, fe: fe, av: av, geo: geo, ok: ok };
        cands.push({ formato: fmt, res: res, ok: ok });
        ultimo = fmt;
      }); };
      /* ⚠ MODELO DE VISTA PRONTO NÃO TROCA O PAPEL: a etiqueta de nível e a cota do modelo mudam a largura do desenho em milímetros, e isso bastava para o jogo passar de A1 em 1:75 para A0 em 1:50
         só porque a pessoa trocou o visual. O formato é escolhido no desenho de sempre (que não pinta foto, e por isso sai mais rápido) e só o escolhido é desenhado no modelo */
      var vMod = op.vista && op.vista.visual && op.vista.semModelo && ES() && ES().visual && formatos.length > 1 ? op.vista : null;
      if (vMod) {
        var eraV = ES().ligarVisual(null);
        try { op.vista = vMod.semModelo(); avaliarFormatos(formatos); } finally { op.vista = vMod; ES().ligarVisual(eraV); }
        escolha = G.escolherFormato(cands.filter(function (c0) { return rodadas[c0.formato]; }));
        if (escolha.formato) {
          var semCaber = 0; cands.forEach(function (c0) { if (c0.formato === escolha.formato) semCaber = c0.res.naoCabe.length; });
          avaliarFormatos([escolha.formato]);
          if (cands[cands.length - 1].res.naoCabe.length > semCaber) { cands = []; rodadas = {}; avaliarFormatos(formatos); }   /* no modelo não coube: aí sim escolhe de novo */
          else escolha.motivo += " (sem o modelo de vista)";
        }
      } else avaliarFormatos(formatos);
      if (!vMod || !cands.length || !/sem o modelo/.test(escolha.motivo || "")) escolha = G.escolherFormato(cands.filter(function (c0) { return rodadas[c0.formato]; }));
      if (!escolha.formato) escolha = { formato: ultimo, candidatos: [], motivo: "único formato" };
    }

    var fmt = escolha ? escolha.formato : null, sel = fmt ? rodadas[fmt] : null, folhas = [], verificacao = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: 0, blocosCortados: 0, blocosPerto: 0, porFolha: [] };
    var diag = { arranjo: "auto", formato: fmt, motivo: escolha ? escolha.motivo : "", candidatos: escolha ? escolha.candidatos : [], meta: G.META, folhas: [], interiores: { formato: fmtI, candidatos: diagCandI, grupos: [], ocupacaoMedia: 0 } };
    var c = null, pack = null, blocosFinais = [], sheets = [], pr = null;
    if (sel) {
      var rr2 = sel.rr, geo2 = sel.geo, areaWH = { w: geo2.area.w, h: geo2.area.h }, porTema = !!op.grafico && cfg.arranjo !== "serie";
      var tema = function (bs) { return porTema ? temasDosBlocos(G, bs, areaWH) : bs; };   /* o FORMATO já foi escolhido sem o tema: a folha mais vazia de um jogo organizado não pode trocar A1 por A3 */
      c = rr2.c;
      /* a lista de folhas: o tamanho dela depende de quantas folhas saem, e quantas folhas saem dependem do tamanho dela: itera até fechar */
      var base = empac(G, tema(rr2.blocos), areaWH, OPC), nL = base.folhas.length, cL = null;
      function linhasFalsas(n) { var L = []; for (var i = 0; i < n; i++) L.push(["ARQ-00", "TÍTULO DA FOLHA", fmt, "1:50"]); return L.concat(linhasInt); }
      var maximo = 0;
      for (var it = 0; it < 6; it++) {
        var lb0 = blocosLista(ctx, c, linhasFalsas(nL));
        pack = empac(G, tema(rr2.blocos.concat(lb0)), areaWH, OPC);
        maximo = Math.max(maximo, pack.folhas.length);
        if (pack.folhas.length === nL) break;
        nL = it > 3 ? maximo : pack.folhas.length;
      }
      var nLinhas = nL, porId = {}; rr2.blocos.forEach(function (b) { porId[b.id] = b; });
      /* o mapa tipo → número da folha (as notas e os avisos citam) */
      var seqF = pack.folhas;
      function numF(i) { return codigo + "-" + dois(i + 1); }
      seqF.forEach(function (f, i) { f.itens.forEach(function (q) { var b = porId[q.id]; if (b && !numMap[b.tipo] && (b.tipo !== "quadros" || /:esquadrias$/.test(b.id))) numMap[b.tipo] = numF(i); }); });
      /* as linhas reais da lista (a partir da folha onde cada bloco caiu) e os blocos finais */
      var linhasReais = [];
      var tmpBl = seqF.map(function (f) { return f.itens.map(function (q) { return porId[q.id] || { id: q.id, defId: "lista", tipo: "lista", titulo: "LISTA DE FOLHAS", tituloBloco: "LISTA DE FOLHAS", escala: "SEM ESCALA", ordem: 9999 }; }); });
      tmpBl.forEach(function (bl, i) { linhasReais.push([numF(i), tituloDaFolha(bl, rr2.blocos.concat([{ id: "quadros:lista-1", defId: "lista", titulo: "LISTA DE FOLHAS", tituloBloco: "LISTA DE FOLHAS", ordem: 9999 }])), formatosFolha[String(i + 1)] || fmt, escalaDe(bl)]); });
      while (linhasReais.length < nLinhas) linhasReais.push(["", "", "", ""]);
      var lb = blocosLista(ctx, c, linhasReais.concat(linhasInt));
      lb.forEach(function (b) { porId[b.id] = b; });
      var ok2 = lb.every(function (b) { var q = null; seqF.forEach(function (f) { f.itens.forEach(function (it2) { if (it2.id === b.id) q = it2; }); }); return q && Math.abs(q.w - b.w) < 0.05 && Math.abs(q.h - b.h) < 0.05; });
      if (!ok2) pack = empac(G, tema(rr2.blocos.concat(lb)), areaWH, OPC);   /* o tamanho real saiu diferente do suposto: re-empacota com o real */
      blocosFinais = rr2.blocos.concat(lb);
      var porId2 = {}; blocosFinais.forEach(function (b) { porId2[b.id] = b; });
      numMap = {}; pack.folhas.forEach(function (f, i) { f.itens.forEach(function (q) { var b = porId2[q.id]; if (b && !numMap[b.tipo] && (b.tipo !== "quadros" || /:esquadrias$/.test(b.id))) numMap[b.tipo] = numF(i); }); });
      c.total = pack.folhas.length;
      function mkPr(fF) { return P.normalizar({ id: "arqpranchas", nome: TITULO_JOGO[cfg.jogo] || TITULO_JOGO.executivo, formato: fF, orientacao: "paisagem", origem: "arquitetura",
        carimbo: { modelo: "RA", empresa: emp0, responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra), proprietario: txt(op.proprietario),
                   contratante: txt(op.contratante), local: txt(op.local), codigo: codigo, data: data, revisoes: [[revNum, cfg.descricaoRevisao, data]] },
        folhas: pack.folhas.map(function (f, i) { var bl = f.itens.map(function (q) { return porId2[q.id]; }).filter(Boolean); return { id: "folha-" + dois(i + 1), n: i + 1, conteudo: tituloDaFolha(bl, blocosFinais), escala: escalaDe(bl), numero: codigo + " " + rev }; }) }); }
      pr = mkPr(fmt);
      var mapaBl = {}, prPorFmt = {}, geoPorFmt = {};
      var mapaEsc = {}; blocosFinais.forEach(function (b) { mapaBl[b.id] = b.bloco; mapaEsc[b.id] = b.escala; });
      pack.folhas.forEach(function (f, i) {
        /* ⚠ FORMATO POR FOLHA: a folha leva a geometria (moldura, carimbo, área útil) e o carimbo do PRÓPRIO formato; os blocos ficam onde o arranjo ou o usuário os pôs */
        var fmtF = formatosFolha[String(i + 1)] || fmt;
        if (!geoPorFmt[fmtF]) { geoPorFmt[fmtF] = P.geometria(fmtF, "paisagem", "RA"); prPorFmt[fmtF] = fmtF === fmt ? pr : mkPr(fmtF); }
        var geoF = geoPorFmt[fmtF], prF = prPorFmt[fmtF], A = geoF.area, janela = [A.x - 1, A.y - 1, A.x + A.w + 1, A.y + A.h + 1];
        var bl = f.itens.map(function (q) { return porId2[q.id]; }).filter(Boolean), rot = dois(i + 1), D = DS().novo(E, true), cp = G.compor(D, f, mapaBl, A, { escalas: mapaEsc, soDesenhos: !!(ES() && ES().grafico) });
        var conf = DS().conferir(D, janela), cb = G.conferir(cp.colocados, A);
        verificacao.textoTexto += conf.textoTexto.length; verificacao.textoLinha += conf.textoLinha.length; verificacao.foraJanela += conf.foraJanela.length;
        verificacao.blocosSobrepostos += cb.sobrepostos.length; verificacao.blocosCortados += cb.cortados.length; verificacao.blocosPerto += cb.pertoDemais.length;
        verificacao.total += conf.total + cb.total;
        verificacao.porFolha.push({ numero: numF(i), textoTexto: conf.textoTexto, textoLinha: conf.textoLinha, foraJanela: conf.foraJanela, detalhe: conf.detalhe || [], blocos: cb });
        var tipos = [], defsF = [], avF = [], vistosD = {};
        bl.slice().sort(function (a, b) { return a.ordem - b.ordem; }).forEach(function (b) {
          if (tipos.indexOf(b.tipo) < 0) tipos.push(b.tipo);
          if (!vistosD[b.defId]) { vistosD[b.defId] = 1; var dd = null; rr2.defs.forEach(function (x) { if (x.id === b.defId) dd = x; }); if (dd) { defsF.push({ id: dd.id, tipo: dd.tipo, numero: numF(i) }); avF = avF.concat(dd.avisos || []); } }
        });
        if (!defsF.length) defsF.push({ id: "lista", tipo: "lista", numero: numF(i) });
        var defS = { id: "folha-" + rot, tipo: "arranjo", tipos: tipos, defs: defsF, titulo: tituloDaFolha(bl, blocosFinais), rotulo: rot, numero: numF(i) };
        defsF.forEach(function (dd) { var def0 = null; rr2.defs.forEach(function (x) { if (x.id === dd.id) def0 = x; }); c.avisosFolha[dd.id] = def0 ? (def0.avisos || []).map(function (a) { return a.replace(/^ARQ-(\d\d)(?=:)/, function (m, nn) { return numMap[AVISO_FIXO[nn]] || m; }); }) : []; });
        var svg = montarFolha(c, defS, D, {}, prF, prF.folhas[i], rot, geoF, E);
        var o = { id: defS.id, tipo: "arranjo", tipos: tipos, rotulo: rot, numero: defS.numero, titulo: defS.titulo, formato: fmtF, escala: escalaDe(bl), svg: svg, blocos: bl.map(function (b) { return b.id; }), ocupacao: f.ocupacao };
        if (op.depurar) o.caixasTexto = D.caixas;
        folhas.push(o);
        diag.folhas.push({ numero: defS.numero, formato: fmtF, area: { w: A.w, h: A.h }, ocupacao: f.ocupacao, blocos: f.itens.map(function (q) { var b = porId2[q.id] || {}; return { id: q.id, tipo: b.tipo, titulo: b.tituloBloco || b.titulo, x: q.x, y: q.y, w: q.w, h: q.h, fixo: !!q.fixo, grupo: b.grupo }; }) });
      });
      /* ---- a CAPA (ARQ-00): primeira do caderno, com o índice de TODAS as folhas (série, renders e caderno de interiores) */
      if (cfg.conjuntos.capa) {
        var linhasSerie = pack.folhas.map(function (f, i) { var blC = f.itens.map(function (q) { return porId2[q.id]; }).filter(Boolean); return [numF(i), tituloDaFolha(blC, blocosFinais), formatosFolha[String(i + 1)] || fmt, escalaDe(blC)]; });
        var linhasCapa = [[codigo + "-00", "CAPA E ÍNDICE DE FOLHAS", fmt, "SEM ESCALA"]].concat(linhasSerie).concat(linhasInt);
        var geoC = geoPorFmt[fmt] || geo2, prC = prPorFmt[fmt] || pr, Dc = DS().novo(E, true), defC = { id: "capa", tipo: "capa", titulo: "CAPA E ÍNDICE DE FOLHAS", rotulo: "00", numero: codigo + "-00", carimboFolha: "00/" + dois(pack.folhas.length) };
        var resC = null;
        try { resC = desenharCapa({ A: geoC.area, E: E }, Dc, op, cfg, linhasCapa, data); }
        catch (eCp) { avisos.push("Capa: " + (eCp && eCp.message ? eCp.message : String(eCp))); Dc.texto(geoC.area.x + 10, geoC.area.y + 20, "ERRO AO DESENHAR A CAPA - ver avisos", E.T.titulo, { cor: VERMELHO }); }
        var confC = DS().conferir(Dc, [geoC.area.x - 1, geoC.area.y - 1, geoC.area.x + geoC.area.w + 1, geoC.area.y + geoC.area.h + 1]);
        verificacao.textoTexto += confC.textoTexto.length; verificacao.textoLinha += confC.textoLinha.length; verificacao.foraJanela += confC.foraJanela.length; verificacao.total += confC.total;
        verificacao.porFolha.unshift({ numero: defC.numero, textoTexto: confC.textoTexto, textoLinha: confC.textoLinha, foraJanela: confC.foraJanela, blocos: { sobrepostos: [], pertoDemais: [], cortados: [], total: 0 } });
        var cC = {}; Object.keys(c).forEach(function (k) { cC[k] = c[k]; }); cC.avisosFolha = {}; cC.total = pack.folhas.length;
        var prCap = P.normalizar({ id: "arqcapa", nome: "Arquitetura - capa", formato: fmt, orientacao: "paisagem", origem: "arquitetura",
          carimbo: { modelo: "RA", empresa: emp0, responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra), proprietario: txt(op.proprietario), contratante: txt(op.contratante), local: txt(op.local), codigo: codigo, data: data, revisoes: [[revNum, cfg.descricaoRevisao, data]] },
          folhas: [{ id: "capa", n: 0, conteudo: defC.titulo, escala: "SEM ESCALA", numero: codigo + " " + rev }] });
        void prC;
        var svgC = montarFolha(cC, defC, Dc, {}, prCap, prCap.folhas[0], "00", geoC, E);
        var oC = { id: "capa", tipo: "capa", tipos: ["capa"], rotulo: "00", numero: defC.numero, titulo: defC.titulo, formato: fmt, escala: "SEM ESCALA", svg: svgC, blocos: [], ocupacao: resC ? Math.min(1, resC.altura / geoC.area.h) : 0 };
        if (op.depurar) oC.caixasTexto = Dc.caixas;
        folhas.unshift(oC);
      }
      diag.ocupacaoMedia = pack.folhas.reduce(function (s, f) { return s + f.ocupacao; }, 0) / (pack.folhas.length || 1);
      diag.layout = G.layoutDe(pack, { formato: fmt });
      diag.area = { w: areaWH.w, h: areaWH.h }; diag.formatosFolha = formatosFolha;
      diag.blocos = blocosFinais.map(function (b) { return { id: b.id, tipo: b.tipo, titulo: b.tituloBloco || b.titulo, w: b.w, h: b.h, grupo: b.grupo, ordem: b.ordem }; });
      diag.naoCabe = pack.naoCabe;
      sel.av.forEach(function (a) { avisos.push(a.replace(/^ARQ-(\d\d)(?=:)/, function (m, nn) { return numMap[AVISO_FIXO[nn]] || m; })); });
      pack.avisos.forEach(function (a) { avisos.push("Arranjo: " + a); });
      pack.naoCabe.forEach(function (id) { avisos.push("Arranjo: o bloco " + id + " não cabe na folha " + fmt + " na escala escolhida: use um formato maior."); });
    }

    /* ---- as folhas do caderno de interiores (já empacotadas por ambiente e disciplina) */
    if (itensInt.length) {
      var codI = cfg.interiores.prefixo, cI = ctx.novoC(fmtI, { escala: 50, caixa: dados.caixa }, avisos); cI.geo = geoI; cI.A = geoI.area; cI.prefixo = codI; cI.total = itensInt.length; cI.avisosFolha = {};
      var prI = P.normalizar({ id: "arqinteriores", nome: "Arquitetura - caderno de interiores", formato: fmtI, orientacao: "paisagem", origem: "arquitetura",
        carimbo: { modelo: "RA", empresa: emp0, responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra), proprietario: txt(op.proprietario),
                   contratante: txt(op.contratante), local: txt(op.local), codigo: codI, data: data, revisoes: [[revNum, cfg.descricaoRevisao, data]] },
        folhas: itensInt.map(function (it, i) { return { id: it.def.id, n: i + 1, conteudo: it.def.titulo, escala: it.escala, numero: codI + " " + rev }; }) });
      var AI = geoI.area, janI = [AI.x - 1, AI.y - 1, AI.x + AI.w + 1, AI.y + AI.h + 1];
      itensInt.forEach(function (it, i) {
        var conf = DS().conferir(it.D, janI), cb2 = it.conf || { sobrepostos: [], pertoDemais: [], cortados: [], total: 0 };
        verificacao.textoTexto += conf.textoTexto.length; verificacao.textoLinha += conf.textoLinha.length; verificacao.foraJanela += conf.foraJanela.length;
        verificacao.blocosSobrepostos += cb2.sobrepostos.length; verificacao.blocosCortados += cb2.cortados.length; verificacao.blocosPerto += cb2.pertoDemais.length; verificacao.total += conf.total + cb2.total;
        verificacao.porFolha.push({ numero: it.def.numero, textoTexto: conf.textoTexto, textoLinha: conf.textoLinha, foraJanela: conf.foraJanela, detalhe: conf.detalhe || [], blocos: cb2 });
        cI.avisosFolha[it.def.id] = avisos.filter(function (a) { return a.indexOf(it.def.numero) === 0; });
        var svgI = montarFolha(cI, it.def, it.D, it.res, prI, prI.folhas[i], it.def.rotulo, geoI, E);
        var oI = { id: it.def.id, tipo: it.def.tipo, tipos: it.def.tipos, rotulo: it.def.rotulo, numero: it.def.numero, titulo: it.def.titulo, formato: fmtI, escala: it.escala, svg: svgI, ambienteId: it.def.ambienteId, carimboFolha: it.def.carimboFolha, blocos: it.def.blocos };
        if (op.depurar) oI.caixasTexto = it.D.caixas;
        folhas.push(oI);
      });
      var gr = {};
      blocosInt.forEach(function (g) { var o2 = (gr[g.grupo] = gr[g.grupo] || { grupo: g.grupo, folhas: [], blocos: g.blocos.map(function (b) { return { id: b.id, w: b.w, h: b.h, grupo: b.grupo, ordem: b.ordem, tipo: b.tipo }; }) }); o2.folhas.push({ numero: g.folha, k: g.k, ocupacao: (g.res.folhas.filter(function (f) { return f.itens.some(function (q) { return g.blocos.some(function (b) { return b.id === q.id; }); }); })[0] || { ocupacao: 0 }).ocupacao }); });
      diag.interiores.grupos = Object.keys(gr).map(function (k) { return gr[k]; });
      diag.interiores.folhas = itensInt.map(function (it) { var A3 = geoI.area, u = 0; it.blocos.forEach(function (b) { u += b.w * b.h; }); return { numero: it.def.numero, ocupacao: u / (A3.w * A3.h), blocos: it.def.blocos }; });
      diag.interiores.ocupacaoMedia = diag.interiores.folhas.length ? diag.interiores.folhas.reduce(function (s, f) { return s + f.ocupacao; }, 0) / diag.interiores.folhas.length : 0;
    }
    if (!folhas.length) return { ok: false, folhas: [], avisos: avisos.concat(["Nenhuma folha gerada."]) };
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    var lista = folhas.map(function (f) { return { numero: f.numero, titulo: f.titulo, formato: f.formato, escala: f.escala }; });
    return { ok: true, folhas: folhas, formato: fmt || fmtI, escalaPlanta: sel ? sel.fe.escala : null, indices: idx, lista: lista, avisos: avisos, verificacao: verificacao, prefixo: codigo, revisao: rev, diagrama: diag };
  }

  /* ------------------------------------------------------------ AS FOLHAS QUE TÊM MAIS QUE O DESENHO */
  function desenharSituacao(c, def) {
    var Pl = PL(), Qd = QD(), D = c.D, A = c.A, sub = c.bloco || function (nome, fn) { return fn(); }, r = sub("desenho", function () { return Pl.situacao(c); });
    var wQ = Math.min(176, Math.max(140, A.w * 0.34)), x = A.x + A.w - wQ - 2, y = A.y + 14;
    sub("quadros", function () {
    var t1 = Qd.quadroAreas(D, x, y, wQ - 2, c.idx); y += t1.h + 8;
    var t2 = Qd.quadroIndices(D, x, y, wQ - 2, c.idx); y += t2.h + 6;
    var C = c.idx.limites;
    /* no padrão gráfico o recado dos limites já está nos avisos do ArqIndices e na janela: não vai para o papel */
    if (ES() && ES().grafico) { if (C && C.conferir) { var avL = "ARQ-01: os limites do município são de EXEMPLO (" + txt(C.nome) + "): conferir na lei e no zoneamento do lote."; if (arr(c.avisos).indexOf(avL) < 0) c.avisos.push(avL); } }
    else if (C && C.conferir) { var ls = AP().quebrar("Limites de EXEMPLO (" + txt(C.nome) + "): CONFERIR NA LEI e no zoneamento do lote.", D.E.T.nota * 0.9, wQ - 4); ls.forEach(function (s) { D.texto(x, y + D.E.T.nota * 0.8, s, D.E.T.nota * 0.9, { cor: VERMELHO }); y += D.E.T.nota * 1.4; }); y += 3; }
    else if (!(C && (C.ocupacaoMax != null || C.permeavelMin != null || C.aproveitamentoMax != null))) { D.texto(x, y + D.E.T.nota * 0.8, "Limites do município: informe (taxa de ocupação, permeabilidade).", D.E.T.nota * 0.9, { cor: VERMELHO }); y += D.E.T.nota * 1.6 + 3; }
    var t3 = Qd.quadroRecuos(D, x, y, wQ - 2, c.idx);
    });
    return r;
  }
  function desenharLayout(c, def) {
    var Pl = PL(), Qd = QD(), D = c.D, A = c.A, pl = c.plano;
    var legalBl = c.emBlocos && c.cfg.jogo === "legal" && typeof c.bloco === "function";
    var plantaL = function () { return Pl.planta(c, { modo: "layout", pav: def.pav, titulo: def.titulo, cotas: true, cotasInt: c.cfg.cotasInternas, completo: true, cortes: true }); };
    var r = legalBl ? c.bloco("planta", plantaL) : plantaL();
    /* JOGO LEGAL: o quadro de áreas por ambiente é um bloco da própria folha da planta (o arranjo o põe ao lado ou sob a planta); o de esquadrias não é do jogo legal */
    if (legalBl) {
      var ambsG = arr(c.depois.ambientes).filter(function (a) { return a.status !== "demolido" && (def.pav == null || a.pav === def.pav); }), pavNome = def.pav != null && arr(c.dados.pavimentos).length > 1 ? " - " + txt(c.dados.pavimentos[def.pav].nome).toUpperCase() : "";
      if (ambsG.length && Qd.quadroAreasAmbientes) c.bloco("quadro-areas", function () { Qd.quadroAreasAmbientes(D, A.x + 4, A.y + 4, 128, ambsG, "QUADRO DE ÁREAS" + pavNome); }, "QUADRO DE ÁREAS" + pavNome);
      else c.avisos.push(def.numero + ": o modelo não tem ambiente delimitado neste pavimento: o quadro de áreas por ambiente não saiu (o total está na folha de situação).");
      return r;
    }
    /* o quadro de esquadrias compacto sob a planta, se couber; senão a nota remete ao ARQ de quadros */
    var yT = r.y + 14, esq = arr(c.dados.esquadrias).length, hl = Math.max(4.4, D.E.T.tabela * 1.85), hT = (esq + 1) * hl + D.E.T.tabelaCab * 2 + 4;
    /* QUADRO DE ÁREAS POR AMBIENTE na folha do layout (série): área do modelo + total do pavimento, à esquerda do quadro de esquadrias; sem lugar, avisa (nunca sobrepõe) */
    if (!c.emBlocos && Qd.quadroAreasAmbientes) {
      var ambsL = arr(c.depois.ambientes).filter(function (a) { return a.status !== "demolido" && (def.pav == null || a.pav === def.pav); }), hQ = (ambsL.length + 2) * hl + D.E.T.tabelaCab * 2 + 6, yQ = yT + 22;
      if (ambsL.length && yQ + hQ <= A.y + A.h - 2 && A.w > 200) Qd.quadroAreasAmbientes(D, A.x + 4, yQ, 128, ambsL, "QUADRO DE ÁREAS" + (def.pav != null && arr(c.dados.pavimentos).length > 1 ? " - " + txt(c.dados.pavimentos[def.pav].nome).toUpperCase() : ""));
      else if (ambsL.length && r.M && A.w > 200) {   /* sem altura sob a planta: o quadro vai AO LADO dela (coluna lateral da área de desenho) */
        var xL = r.M.ox + r.M.larg + DS().K.margemCotas + 6;
        if (xL + 128 <= A.x + A.w - 2 && A.y + 16 + hQ <= A.y + A.h - 2) Qd.quadroAreasAmbientes(D, xL, A.y + 16, 128, ambsL, "QUADRO DE ÁREAS" + (def.pav != null && arr(c.dados.pavimentos).length > 1 ? " - " + txt(c.dados.pavimentos[def.pav].nome).toUpperCase() : ""));
        else c.avisos.push(def.numero + ": o quadro de áreas por ambiente não coube na folha (use formato maior).");
      }
      else if (ambsL.length) c.avisos.push(def.numero + ": o quadro de áreas por ambiente não coube sob a planta (use escala menor ou formato maior).");
    }
    if (c.emBlocos) { /* no arranjo o quadro de esquadrias é um bloco próprio (folha dos quadros) */ }
    else if (c.cfg && c.cfg.jogo === "legal") { /* JOGO LEGAL em série: o quadro de esquadrias não é do jogo (nem tentativa, nem aviso de "não coube") */ }
    else if (esq && yT + hT <= A.y + A.h - 2 && A.w > 200) Qd.quadroEsquadrias(D, A.x + 140, yT - 8, Math.min(A.w - 144, 330), c.dados.esquadrias);
    else if (esq) c.avisos.push(def.numero + ": o quadro de esquadrias não coube sob a planta; está na folha " + c.numeroDe("quadros") + ".");
    void pl;
    return r;
  }
  function desenharForro(c, def) {
    var Pl = PL(), Qd = QD(), D = c.D, A = c.A, sub = c.bloco || function (nome, fn) { return fn(); }, r = sub("planta", function () { return Pl.forro(c, def && def.porPavimento ? { porPavimento: true, pav: def.pav } : null); });
    var yT = r.M.oy + r.M.alt + DS().K.margemCotas + 12, ambs = arr(c.depois.ambientes), n = r.forros.length, hl = Math.max(4.4, D.E.T.tabela * 1.85);
    if (yT + (n + 2) * hl + 14 <= A.y + A.h - 2) sub("quadro", function () { Qd.quadroForros(D, A.x + 130, yT - 8, Math.min(A.w - 134, 220), r.forros, ambs, (r.luminarias || arr(c.dados.luminarias).filter(function (l) { return l.status !== "demolido"; })).length); });
    return r;
  }
  function desenharQuadros(c, def, defs, feitas) {
    var Qd = QD(), D = c.D, A = c.A, T = D.E.T, y = A.y + 4, w = A.w - 8;
    if (c.emBlocos) {   /* no arranjo cada quadro é um bloco (a lista de folhas é montada depois, com a folha onde cada bloco caiu); cada tabela leva o próprio título */
      c.bloco("esquadrias", function () { Qd.quadroEsquadrias(D, A.x + 4, A.y + 4, Math.min(w, 330), c.dados.esquadrias); });
      c.bloco("acabamentos", function () { Qd.quadroAcabamentos(D, A.x + 4, A.y + A.h / 2, Math.min(w, 300), c.depois.ambientes); });
      /* F1: o detalhe (elevação) de cada tipo, bloco próprio. Casa com muitas esquadrias (a casa de referência, 2 pavimentos: 1,2 m de detalhe) passava da
         área útil e o bloco saía CORTADO da folha: o detalhe é repartido em blocos que cabem na área útil ("detalhes", "detalhes-2"…); a casa pequena segue com um bloco só */
      var lstD = arr(c.dados.esquadrias), hMaxD = A.h - 8, gruposD = [], atualD = [];
      lstD.forEach(function (q) {
        var prova = atualD.concat([q]);
        if (atualD.length && Qd.detalheEsquadrias(D, A.x + 4, A.y + 4, Math.min(w, 330), prova, { medir: true }).h > hMaxD) { gruposD.push(atualD); atualD = [q]; } else atualD = prova;
      });
      if (atualD.length) gruposD.push(atualD);
      gruposD.forEach(function (gD, iD) { c.bloco(iD ? "detalhes-" + (iD + 1) : "detalhes", function () { Qd.detalheEsquadrias(D, A.x + 4, A.y + 4, Math.min(w, 330), gD, iD ? { continuacao: true } : null); }, DS().S.grafico ? "DETALHE DAS ESQUADRIAS" : undefined); });
      return { escala: "SEM ESCALA" };
    }
    DS().titulo(D, A.x + 4, A.y + 2, def.titulo, "SEM ESCALA", 1); y += 14;
    var t1 = Qd.quadroEsquadrias(D, A.x + 4, y, w, c.dados.esquadrias); y += t1.h + 10;
    var t2 = Qd.quadroAcabamentos(D, A.x + 4, y, w, c.depois.ambientes); y += t2.h + 10;
    var hDet = arr(c.dados.esquadrias).length ? Qd.detalheEsquadrias(D, A.x + 4, y, Math.min(w, 330), c.dados.esquadrias, { medir: true }).h : 0;
    if (hDet && y + hDet + 12 + (arr(defs).length + 3) * Math.max(4.4, T.tabela * 1.85) <= A.y + A.h - 2) { y += Qd.detalheEsquadrias(D, A.x + 4, y, Math.min(w, 330), c.dados.esquadrias).h + 10; }   /* F1: só quando cabe sem tirar a lista de folhas */
    else if (hDet) c.avisos.push(def.numero + ": o detalhe das esquadrias não coube nesta folha (use o arranjo automático).");
    /* lista de folhas */
    var linhas = defs.map(function (d) { return [d.numero, d.titulo, c.formatoNome, (feitas[d.id] && feitas[d.id].escala) || "SEM ESCALA"]; });
    arr(c.intItens).forEach(function (it) { linhas.push([it.def.numero, it.def.titulo, "A3", it.escala]); });   /* as folhas do caderno de interiores (A3) */
    var cols = [{ t: "FOLHA", f: 1.2, al: "E" }, { t: "TÍTULO", f: 6, al: "E" }, { t: "FORMATO", f: 1.2 }, { t: "ESCALA", f: 1.2 }];
    Qd.tabela(D, A.x + 4, y, Math.min(w, 300), "LISTA DE FOLHAS", cols, linhas);
    void T;
    return { escala: "SEM ESCALA" };
  }

  /* ------------------------------------------------------------ EXPORTAÇÃO */
  var ACI = [[1, "#ff0000"], [2, "#ffff00"], [3, "#00ff00"], [4, "#00ffff"], [5, "#0000ff"], [6, "#ff00ff"], [7, "#000000"], [8, "#808080"], [9, "#c0c0c0"], [30, "#ff7f00"]];
  function aciDe(hex) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(txt(hex)); if (!m) return 7;
    var r = parseInt(m[1], 16), g = parseInt(m[2], 16), b = parseInt(m[3], 16), best = 7, bd = Infinity;
    ACI.forEach(function (a) { var q = /^#(..)(..)(..)$/.exec(a[1]), d = Math.pow(r - parseInt(q[1], 16), 2) + Math.pow(g - parseInt(q[2], 16), 2) + Math.pow(b - parseInt(q[3], 16), 2); if (d < bd) { bd = d; best = a[0]; } });
    return best;
  }
  function atributos(s) { var o = {}, re = /([\w:-]+)="([^"]*)"/g, m; while ((m = re.exec(s))) o[m[1]] = m[2]; return o; }
  function desesc(s) { return txt(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
  var CAM_MET = { "MET-COTA": "ARQ-COTA", "MET-FINA": "ARQ-FINA", "MET-TABELA": "ARQ-TABELA", "MET-TITULO": "ARQ-TITULO", "MET-HACHURA": "ARQ-HACHURA", "MET-EIXO": "ARQ-EIXO" };
  function paraDxf(r) {
    var X = DXF(); if (!X || !r || !r.ok || !r.folhas.length) return null;
    var doc = X.novoDoc({ unidade: "mm" }), E = DS().estilo(), gap = 50;
    doc.escala = 1;
    function camada(cam, folha, a) {
      var nome = CAM_MET[cam] || txt(cam), cm = E.camadas[txt(cam)] || {}, st = a.stroke && a.stroke !== "none" ? a.stroke : a.fill;
      if (folha) nome = /MOLDURA/.test(nome) ? "FOLHA-MOLDURA" : "FOLHA-CARIMBO";
      else if (!/^(ARQ|ACS|INC)-/.test(nome)) nome = "ARQ-SIMBOLO";
      doc.especificar(nome, cm.mm || +a["stroke-width"] || 0.18, (a["stroke-dasharray"] || cm.dash) ? "TRACEJADO" : null, aciDe(cm.cor || st || "#000"));
      return doc.camada(nome);
    }
    var x0 = 0;
    r.folhas.forEach(function (f) {
      var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(f.svg) || [], W = +vb[1] || 0, Hp = +vb[2] || 0, corte = f.svg.indexOf('<g data-folha-moldura="1">');
      function Pp(x, y) { return [x0 + (+x), Hp - (+y)]; }
      var re = /<(line|polygon|polyline|rect|circle|text|path)\b([^>]*?)(\/?)>([^<]*)/g, m;
      while ((m = re.exec(f.svg))) {
        var tag = m[1], a = atributos(m[2]), fill = a.fill, st = a.stroke && a.stroke !== "none" ? a.stroke : null, folha = corte >= 0 && m.index > corte, cam = a["data-cam"];
        if (tag === "line" && st) { var p1 = Pp(a.x1, a.y1), p2 = Pp(a.x2, a.y2); doc.linha(camada(cam, folha, a), p1[0], p1[1], p2[0], p2[1]); }
        else if (tag === "path") {   /* a peça real em vista: várias partes num path só (js/arqcad.js → partesPath) */
          var AC = dep("ArqCad", "./arqcad.js"), pp = AC && AC.partesPath ? AC.partesPath(a.d) : null; if (!pp) continue; pp = pp.map(function (L) { return L.map(function (q) { return Pp(q[0], q[1]); }); });
          if (fill && fill !== "none" && !/^#f+$/i.test(fill)) doc.hachura(doc.camada("ARQ-FUNDO-CHEIO", 0.13, null, aciDe(fill)), pp, 1, true); if (st) pp.forEach(function (L) { doc.poli(camada(cam, folha, a), L, false); });
        }
        else if (tag === "polygon" || tag === "polyline") {
          var pts = txt(a.points).trim().split(/\s+/).map(function (q) { var v = q.split(","); return Pp(v[0], v[1]); });
          if (tag === "polygon" && fill && fill !== "none" && pts.length > 2 && !/^#f+$/i.test(fill)) doc.hachura(doc.camada((folha ? "FOLHA" : "ARQ-FUNDO") + "-CHEIO", 0.13, null, aciDe(fill)), [pts], 1, true);
          if (st) doc.poli(camada(cam, folha, a), pts, tag === "polygon");
        } else if (tag === "rect") {
          var x = +a.x, y = +a.y, w = +a.width, h = +a.height, q4 = [Pp(x, y), Pp(x + w, y), Pp(x + w, y + h), Pp(x, y + h)];
          if (st) doc.poli(camada(cam, folha, a), q4, true);
          else if (fill && fill !== "none" && !/^#f+$/i.test(fill)) doc.hachura(doc.camada((folha ? "FOLHA" : "ARQ-FUNDO") + "-CHEIO", 0.13, null, aciDe(fill)), [q4], 1, true);
        } else if (tag === "circle") {
          var pc = Pp(a.cx, a.cy); if (st) doc.circulo(camada(cam, folha, a), pc[0], pc[1], +a.r);
        } else if (tag === "text" && m[3] !== "/") {
          var s = desesc(m[4]); if (!s.trim()) continue;
          var pt = Pp(a.x, a.y), rt = /rotate\(([-\d.eE]+)/.exec(a.transform || ""), al = a["text-anchor"], fs = +a["font-size"], ang = rt ? -(+rt[1]) : 0;
          var red = a.fill && a.fill !== "#000" && a.fill !== "none";
          var cT = doc.camada(folha ? (red ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : (red ? "ARQ-TEXTO-PEND" : "ARQ-TEXTO"), 0.18, null, red ? aciDe(a.fill) : 7);
          if (al === "end") { var wl = AP().largTexto(s, fs), ra = ang * Math.PI / 180; pt = [pt[0] - wl * Math.cos(ra), pt[1] - wl * Math.sin(ra)]; }
          doc.texto(cT, pt[0], pt[1], fs * 0.7, s, ang, al === "middle");
        }
      }
      x0 += W + gap;
    });
    return X.escrever(doc);
  }
  function nomeJogo(r) { return { legal: "JOGO-LEGAL", bombeiro: "JOGO-BOMBEIRO", acessibilidade: "JOGO-ACESSIBILIDADE", escadas: "JOGO-ESCADAS" }[r && r.jogo] || "JOGO-EXECUTIVO"; }
  function exportar(r, formato) {
    if (!r || !r.ok) return null;
    if (formato === "svg") return r.folhas.map(function (f) { return { nome: f.numero + " " + f.titulo + ".svg", svg: f.svg }; });
    if (formato === "pdf") { var S = PDF(); return S ? S.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: r.tituloPdf || "Projeto de arquitetura", imagensPorChave: r.imagensPorChave || {} }) : null; }
    if (formato === "dxf") return paraDxf(r);
    if (formato === "cad") { var CD = dep("ArqCad", "./arqcad.js"); return CD ? CD.zip(r, { dxfNome: nomeArquivo(r.cliente, nomeJogo(r), r.revisao) + ".dxf" }) : null; }   /* ZIP: DXF único (model em escala real + um layout por folha) + CTB + LEIA-ME (js/arqcad.js) */
    return null;
  }

  /* UM PDF POR FOLHA e o ZIP delas, com o nome PE_<CLIENTE>_<PRANCHA>_RXX (o PDF único continua em exportar(r, "pdf")). Sem `cliente` no resultado, vem de opcoes.cliente. */
  function arquivosPorFolha(r, opcoes) {
    var S = PDF(), o = opcoes || {}; if (!r || !r.ok || !S) return [];
    var cli = txt(o.cliente || r.cliente), rev = o.revisao || r.revisao, usados = {};
    return r.folhas.map(function (f) {
      var base = nomeArquivo(cli, f.numero, rev), k = base, i = 1;
      while (usados[k]) { i++; k = base + "-" + i; }   /* nunca dois arquivos com o mesmo nome (a mesma folha de dois pavimentos não existe, mas a garantia fica) */
      usados[k] = 1;
      return { nome: k + ".pdf", numero: f.numero, titulo: f.titulo, dados: S.pdf([f.svg], { titulo: f.numero + " - " + f.titulo, imagensPorChave: r.imagensPorChave || {} }) };
    });
  }
  function zipDasFolhas(r, opcoes) {
    var B = dep("BimBcf", "./bimbcf.js"), L = arquivosPorFolha(r, opcoes); if (!B || !B.zipEscrever || !L.length) return null;
    var o = {}; L.forEach(function (a) { o[a.nome] = a.dados; });
    return B.zipEscrever(o);
  }

  /* os ambientes que a tela do caderno de interiores oferece = os MESMOS que o gerador usa (situação de DEPOIS). ⚠ Antes a tela listava os do modelo inteiro e o gerador
     usava os de depois: ambiente unido por demolição aparecia marcado e não gerava nada, sem aviso. Devolve { lista, avisos }. */
  function ambientesInteriores(modelo, op) {
    var Md = MD(), I = INT(), av = [];
    if (!Md || !I || !modelo || !modelo.estado) return { lista: [], avisos: [] };
    var o = op || {}, dados = Md.extrair(modelo, { pavimentos: o.pavimentos, fase: o.fase }), sit = situacoes(modelo, dados, { pavimentos: o.pavimentos, fase: o.fase }, av);
    return { lista: I.listarAmbientes(dados, sit.depois), avisos: av };
  }

  var ArqPranchas = { VERSAO: 1, gerar: gerar, gerarExecutiva: gerarExecutiva, proximoNumero: proximoNumero, nomeArquivo: nomeArquivo, nomeJogo: nomeJogo, arquivosPorFolha: arquivosPorFolha, zipDasFolhas: zipDasFolhas, JOGO_LEGAL: JOGO_LEGAL, aplicarJogo: aplicarJogo, ambientesInteriores: ambientesInteriores, exportar: exportar, configPadrao: configPadrao, normalizarConfig: normalizarConfig, paraDxf: paraDxf, CONJUNTOS: CONJUNTOS, ROTULO_CONJUNTO: ROTULO_CONJUNTO, FORMATOS: FORMATOS_OK,
    _cad: paraCaderno,
    _int: { K_FOTO: K_FOTO, argsPlanta: argsPlanta, argsIso: argsIso, situacoes: situacoes, estadoSem: estadoSem, idsPorStatus: idsPorStatus, escolherFormatoEscala: escolherFormatoEscala, caixaPlano: caixaPlano, blocosNotas: blocosNotas, temasDosBlocos: temasDosBlocos, juntarPavimentos: juntarPavimentos } };
  global.ArqPranchas = ArqPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
