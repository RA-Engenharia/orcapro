/* =====================================================================
 * bimmodelovista.js — A VISTA COMO OBJETO (prévia
 * `?previa=modelador`). Fase P6 do plano do BIM, Frente B
 * (seção 3.4) + a ligação dos estilos de objeto RA (Frente A, seção 3.3) e o
 * ramo das vistas no Navegador (Frente D).
 *
 * VISTA = { id, tipo: planta|forro|estrutural|corte|elevacao|desenho|chamada,
 *   nome, nivelId, escala, nivelDetalhe: baixo|medio|alto, disciplina,
 *   estiloVisual: linhasOcultas|aramado, faixa: {sup, corte, inf, prof}
 *   (relativa ao nível, só nas plantas), recorte: {ativo, visivel, x0,y0,x1,y1}
 *   (coordenadas do desenho), vg: {OST_x: {visivel, meioTom, penaProj,
 *   penaCorte, cor, padrao}}, filtros: {conjuntoId: {visivel, meioTom, cor}},
 *   modeloId, linha (corte/elevação), paiId + ret (chamada), linhas2d (desenho) }
 * MODELO DE VISTA = { id, nome, tipoVista, ra, campos: {escala: true, …},
 *   valores: {…} }. A vista LIGADA ao modelo herda os campos que ele controla
 *   (travados nas Propriedades); "Aplicar
 *   propriedades do modelo" copia uma vez e não liga.
 *
 * GRAVADO por obra em `orcapro:bim:vistas:<obra>`: só PARÂMETROS (o desenho é
 * refeito do modelo) e SEM LISTA DENTRO DE LISTA (a nuvem recusa — memória
 * "lista dentro de lista"): vistas, modelos, vg, filtros e linhas de desenho
 * são MAPAS por id.
 *
 * ESTILOS RA: data/estilos-objeto-ra.json (categoria → pena de projeção/corte,
 * cor, padrão de linha, preenchimento) e data/penas-ra.json (penas 1–16 em mm
 * por escala). Os valores são da RA (Padrão RA de detalhamento); o inventário
 * de parâmetros só dá os nomes. tools/test-estilos-ra.js confere os dois.
 *
 * PURO × TELA: o objeto vista, o modelo, o V/G, a classificação das linhas por
 * categoria, o recorte e o nome único são puros (tools/test-bimmodelovista.js).
 * A tela (fita, Propriedades, diálogos, Navegador) só chama o puro. Sem a
 * prévia, `ativo()` é falso e o desenho 2D de hoje não muda.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  /* Object.assign em ES5 (o motor roda no Node do gate e em navegador velho) */
  function assign(alvo) { for (var i = 1; i < arguments.length; i++) { var s = arguments[i]; if (s && typeof s === "object") for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) alvo[k] = s[k]; } return alvo; }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function D2() { return dep("Desenho2D", "./desenho2d.js"); }
  function P2() { return global.Bim2D || null; }
  function NAV() { return dep("BimNavegador", "./bimnavegador.js"); }
  function MOT() { return dep("BimVistasMotor", "./bimvistasmotor.js"); }
  function V3() { return dep("BimVG3D", "./bimvg3d.js"); }
  function BVis() { return dep("BimVisual", "./bimvisual.js"); }
  /* a escolha do MODELO DE VISTA PRONTO do projeto; null = nenhuma (o desenho de sempre): { id, geral, hidraulica, eletrica, cotas: "sim" | "nao" }
     id = o último escolhido: manda no 3D e na vista de Coordenação. Cada DISCIPLINA guarda o seu (hidraulica, eletrica), e `geral` o de arquitetura: escolher o da elétrica não pode
     tirar o do hidro nem deixar a planta de arquitetura cinza. ⚠ Só `geral` diferente de `id` é gravado: projeto que só tem o modelo geral fica { id }, como antes */
  function normVisual(q) {
    q = obj(q); var B = BVis(), o = {}, d; if (!B) return null;
    if (B.existe(q.id)) o.id = q.id; d = o.id ? B.disciplina(o.id) : "";
    ["hidraulica", "eletrica"].forEach(function (k) { if (B.existe(q[k]) && B.disciplina(q[k]) === k) o[k] = q[k]; });
    if (d) o[d] = o.id; if ((d || !o.id) && B.existe(q.geral) && !B.disciplina(q.geral)) { if (d) o.geral = q.geral; else o.id = q.geral; }
    if (!Object.keys(o).length) return null;
    if (q.cotas === "sim" || q.cotas === "nao") o.cotas = q.cotas; return o;
  }
  function VD() { return dep("BimVistasDisc", "./bimvistasdisc.js"); }   /* PLANTAS POR DISCIPLINA (02/12/2026) */
  function EV() { return dep("BimEstiloVista", "./bimestilovista.js"); }   /* ESTILO DA VISTA (20/12/2026) */
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, tipo) { try { if (global.UI && global.UI.toast) global.UI.toast(t, tipo || "info"); } catch (e) {} }
  function escH(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var CHAVE = "orcapro:bim:vistas:";
  var TIPOS = { planta: "Planta de piso", forro: "Planta de forro", estrutural: "Planta estrutural", corte: "Corte", elevacao: "Elevação", desenho: "Vista de desenho", chamada: "Vista de detalhe" };
  var PLANTAS = { planta: 1, forro: 1, estrutural: 1 };
  var NIVEIS_DETALHE = { baixo: "Baixo", medio: "Médio", alto: "Alto" };
  var DISCIPLINAS = { arquitetura: "Arquitetura", estrutural: "Estrutural", mecanica: "Mecânica", eletrica: "Elétrica", hidraulica: "Hidráulica", coordenacao: "Coordenação" };
  var ESTILOS_VISUAIS = { linhasOcultas: "Linhas ocultas", aramado: "Aramado" };
  var ESCALAS = [5, 10, 20, 25, 50, 75, 100, 125, 200, 500];
  /* os campos que um MODELO DE VISTA controla — nome PT-BR do parâmetro */
  var CAMPOS = {
    escala: { nome: "Escala da vista" },
    nivelDetalhe: { nome: "Nível de detalhe" },
    disciplina: { nome: "Disciplina" },
    estiloVisual: { nome: "Estilo visual" },
    faixa: { nome: "Faixa da vista", so: PLANTAS },
    vg: { nome: "Sobreposições V/G modelo" },
    filtros: { nome: "Filtros de sobreposição V/G" },
    /* C3/C6 (01/12/2026): a aba Anotação do V/G, a Fase e o Filtro de fase também são do modelo de vista (o parâmetro
       que o modelo inclui fica cinza na vista) */
    anot: { nome: "Anotação (V/G)" },
    fase: { nome: "Fase" },
    filtroFase: { nome: "Filtro de fase" },
    convencao: { nome: "Convenção de reforma", so: PLANTAS }   /* CONSTRUIR E DEMOLIR: a convenção vem do modelo de vista (js/bimvistasdisc.js) */
  };
  /* as categorias de anotação da aba Anotação do V/G (só o que foi DESLIGADO fica gravado: { cotas: false }) */
  var ANOT_CATS = { cotas: "Cotas", textos: "Textos e notas-chave", etiquetas: "Etiquetas (identificadores)", niveis: "Níveis", eixos: "Eixos" };
  /* a faixa da vista (4 planos, relativos ao nível): Superior, Plano de corte,
     Inferior e Nível de profundidade. Planta: 1,20 é o corte de hoje do OrçaPRO */
  var FAIXA_PADRAO = {
    planta: { sup: 2.3, corte: 1.2, inf: 0, prof: -0.05 },
    estrutural: { sup: 2.3, corte: 1.2, inf: 0, prof: -0.05 },
    forro: { sup: 4.0, corte: 2.3, inf: 0, prof: 0 }
  };
  var ROT_FAIXA = { sup: "Superior", corte: "Plano de corte", inf: "Inferior", prof: "Nível de profundidade" };

  /* MODELOS DE VISTA RA — valores da RA (Padrão RA de detalhamento: fôrma/planta 1:50,
     detalhe 1:10–1:25), nomes de mercado para os 10 modelos */
  var OCULTA_ESTRUTURAL = { OST_Furniture: { visivel: false }, OST_FurnitureSystems: { visivel: false }, OST_Doors: { visivel: false }, OST_Windows: { visivel: false },
    OST_PlumbingFixtures: { visivel: false }, OST_PipeCurves: { visivel: false }, OST_PipeFitting: { visivel: false }, OST_PipeAccessory: { visivel: false },
    OST_LightingFixtures: { visivel: false }, OST_ElectricalFixtures: { visivel: false }, OST_Rooms: { visivel: false }, OST_Ceilings: { visivel: false },
    OST_Casework: { visivel: false }, OST_Roofs: { visivel: false }, OST_Walls: { meioTom: true } };
  /* decisão RA: o modelo de PLANTA ARQUITETÔNICA trava escala, detalhe e faixa, mas NÃO o
     V/G — cada planta (layout, pontos, acabamento) esconde o que precisa sem largar o
     modelo. Os de forro e estrutural travam o V/G: é para isso que eles existem. */
  var MODELOS_RA = {
    "ra-planta-arq": { id: "ra-planta-arq", nome: "Planta Arquitetônica RA", tipoVista: "planta", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true },
      valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", faixa: clone(FAIXA_PADRAO.planta), vg: {}, filtros: {} } },
    "ra-planta-cobertura": { id: "ra-planta-cobertura", nome: "Planta de Cobertura RA", tipoVista: "planta", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true },
      valores: { escala: 100, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", faixa: { sup: 40, corte: 39, inf: 0, prof: 0 }, vg: {}, filtros: {} } },
    "ra-planta-forro": { id: "ra-planta-forro", nome: "Planta de Forro Refletido RA", tipoVista: "forro", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true, vg: true, filtros: true },
      valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", faixa: clone(FAIXA_PADRAO.forro),
        vg: { OST_Furniture: { visivel: false }, OST_PlumbingFixtures: { visivel: false }, OST_Rooms: { visivel: false } }, filtros: {} } },
    "ra-planta-estrutural": { id: "ra-planta-estrutural", nome: "Planta Estrutural RA (fôrma)", tipoVista: "estrutural", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true, vg: true, filtros: true },
      valores: { escala: 50, nivelDetalhe: "medio", disciplina: "estrutural", estiloVisual: "linhasOcultas", faixa: clone(FAIXA_PADRAO.estrutural), vg: clone(OCULTA_ESTRUTURAL), filtros: {} } },
    "ra-planta-fundacao": { id: "ra-planta-fundacao", nome: "Planta de Fundação RA", tipoVista: "estrutural", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, faixa: true, vg: true, filtros: true },
      valores: { escala: 50, nivelDetalhe: "medio", disciplina: "estrutural", estiloVisual: "linhasOcultas", faixa: { sup: 1.0, corte: 0.1, inf: -3.0, prof: -3.0 }, vg: clone(OCULTA_ESTRUTURAL), filtros: {} } },
    "ra-elevacao": { id: "ra-elevacao", nome: "Elevação RA", tipoVista: "elevacao", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, vg: true, filtros: true },
      valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", vg: {}, filtros: {} } },
    "ra-corte": { id: "ra-corte", nome: "Corte RA", tipoVista: "corte", ra: true,
      campos: { escala: true, nivelDetalhe: true, disciplina: true, estiloVisual: true, vg: true, filtros: true },
      valores: { escala: 50, nivelDetalhe: "medio", disciplina: "arquitetura", estiloVisual: "linhasOcultas", vg: {}, filtros: {} } },
    "ra-detalhe": { id: "ra-detalhe", nome: "Detalhe RA", tipoVista: "chamada", ra: true,
      campos: { nivelDetalhe: true, estiloVisual: true },   /* a ESCALA é de cada detalhe (1:20 de início; 1:10, 1:5… à escolha do usuário) — o modelo não a trava (16/11/2026) */
      valores: { escala: 20, nivelDetalhe: "alto", estiloVisual: "linhasOcultas" } },
    "ra-desenho": { id: "ra-desenho", nome: "Vista de Desenho RA", tipoVista: "desenho", ra: true,
      campos: { escala: true, nivelDetalhe: true },
      valores: { escala: 10, nivelDetalhe: "alto" } }
  };

  /* os modelos das PLANTAS POR DISCIPLINA (js/bimvistasdisc.js) */
  (function () { var D = VD(); if (!D) return; var m = D.modelos(); Object.keys(m).forEach(function (k) { MODELOS_RA[k] = m[k]; }); })();
  /* os modelos dos ESTILOS DA VISTA que não são kit (caderno, projeto executivo e os cortes por disciplina) — js/bimestilovista.js */
  (function () { var E = EV(); if (!E) return; var m = E.modelos(); Object.keys(m).forEach(function (k) { if (!MODELOS_RA[k]) MODELOS_RA[k] = m[k]; }); })();

  /* --------------------------------------------- dados RA (JSON) */
  var DADOS = { estilos: null, penas: null, carregando: false, erro: "" };
  var RESERVA_PENAS = { escalas: [50], tabela: { "50": [0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2, 2.8, 4, 5, 6, 7, 8, 9, 9] }, pxPorMm: 3.7795, pxMinimo: 0.5 };
  var RESERVA_ESTILOS = { categorias: {}, padroesLinha: { continua: { nome: "Contínua", mm: [] } }, preenchimentos: { vazio: { nome: "Sem preenchimento", tipo: "vazio" } }, meioTom: { cor: "#808080" } };
  /* AS PENAS MUDARAM DE ESPESSURA na 1.2.625 (26/12/2026). Quem tinha escolhido "pena 6" (0,5 mm) à mão numa vista, num modelo de vista, num filtro ou num estilo de objeto continua com 0,5 mm:
     aqui o NÚMERO guardado troca pelo da pena nova de mesma espessura (a lista é a `antiga` de data/penas-ra.json; tools/test-bimmodelovista.js confere uma com a outra). ⚠ A lista fica no código
     porque o JSON chega depois, por fetch, e o estado é lido antes. `v` do estado diz se já passou: converter duas vezes afinaria a linha a cada abertura */
  var PENA_ANTIGA = [1, 1, 1, 2, 3, 4, 5, 5, 6, 6, 7, 7, 8, 8, 8, 9], PENAS_V = 2;
  function penaNova(q) {
    if (!q || typeof q !== "object") return q;
    var o = assign({}, q);
    ["penaProj", "penaCorte"].forEach(function (k) { var p = Math.round(num(o[k], 0)); if (p >= 1 && p <= 16) o[k] = PENA_ANTIGA[p - 1]; });
    return o;
  }
  function mapaPenaNova(m) { var o = {}; Object.keys(obj(m)).forEach(function (k) { o[k] = penaNova(m[k]); }); return o; }
  /* a chave de um alvo do estado ("vistas" | "modelos" | "estilosObj") com as penas renumeradas; devolve cópia, nunca mexe no que recebeu */
  function chaveComPenaNova(alvo, x) {
    if (!x || typeof x !== "object") return x;
    if (alvo === "estilosObj") return penaNova(x);
    var o = assign({}, x), val;
    if (alvo === "vistas") { if (o.vg) o.vg = mapaPenaNova(o.vg); if (o.filtros) o.filtros = mapaPenaNova(o.filtros); }
    if (alvo === "modelos" && o.valores) { val = o.valores = assign({}, o.valores); if (val.vg) val.vg = mapaPenaNova(val.vg); if (val.filtros) val.filtros = mapaPenaNova(val.filtros); }
    return o;
  }

  var BimModeloVista = {
    /* a linha solta da vista de desenho guarda o número da pena de antes da 1.2.625: a renumeração acontece só ao desenhar, então não há o que converter (nem converter duas vezes) no arquivo */
    penaDaLinha: function (p) { p = Math.round(num(p, 3)); return p >= 1 && p <= 16 ? PENA_ANTIGA[p - 1] : 1; },
    CHAVE: CHAVE, TIPOS: TIPOS, NIVEIS_DETALHE: NIVEIS_DETALHE, DISCIPLINAS: DISCIPLINAS, ESTILOS_VISUAIS: ESTILOS_VISUAIS,
    ESCALAS: ESCALAS, ANOT_CATS: ANOT_CATS, CAMPOS: CAMPOS, FAIXA_PADRAO: FAIXA_PADRAO, MODELOS_RA: MODELOS_RA,

    /* ============================================================ DADOS */
    usarDados: function (estilos, penas) {
      DADOS.crus = estilos || null; DADOS.penas = penas || null; this._idx = null;
      /* PADRÃO GRÁFICO (js/bimgrafico.js): a cor por importância, ou tudo preto quando este aparelho voltou ao desenho de antes */
      DADOS.estilos = global.BimGrafico ? global.BimGrafico.estilos(DADOS.crus) : DADOS.crus;
      return !!(estilos && penas);
    },
    /* troca o padrão gráfico ("hierarquia" | "preto") e redesenha as vistas abertas */
    padraoGrafico: function (m) {
      var G = global.BimGrafico; if (!G) return "preto"; if (!m || m === G.modo()) return G.modo();
      G.modo(m); this.usarDados(DADOS.crus, DADOS.penas); this._redesenharAbertas(true); return m;
    },
    dados: function () { return { estilos: DADOS.estilos || RESERVA_ESTILOS, penas: DADOS.penas || RESERVA_PENAS, prontos: !!(DADOS.estilos && DADOS.penas) }; },
    /* Node: require; navegador: fetch dos dois JSON (uma vez); depois redesenha as vistas abertas */
    carregarDados: function (pronto) {
      var self = this;
      if (DADOS.estilos && DADOS.penas) { if (pronto) pronto(true); return true; }
      if (typeof window === "undefined" && typeof require === "function") {
        try { this.usarDados(require("../data/estilos-objeto-ra.json"), require("../data/penas-ra.json")); if (pronto) pronto(true); return true; } catch (e) { return false; }
      }
      if (DADOS.carregando || typeof fetch !== "function") return false;
      DADOS.carregando = true;
      Promise.all(["data/estilos-objeto-ra.json", "data/penas-ra.json"].map(function (u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(u + " " + r.status); return r.json(); }); }))
        .then(function (L) { DADOS.carregando = false; self.usarDados(L[0], L[1]); if (pronto) pronto(true); self._redesenharAbertas(true); })
        .catch(function (e) { DADOS.carregando = false; DADOS.erro = String(e && e.message || e); if (pronto) pronto(false); });
      return false;
    },

    /* ============================================================ PURO */
    vistaPadrao: function (tipo) {
      if (!TIPOS[tipo]) tipo = "planta";
      return {
        tipo: tipo, nome: "", nivelId: null,
        escala: tipo === "chamada" ? 20 : tipo === "desenho" ? 10 : 50,
        nivelDetalhe: tipo === "chamada" || tipo === "desenho" ? "alto" : "medio",
        disciplina: tipo === "estrutural" ? "estrutural" : "arquitetura",
        estiloVisual: "linhasOcultas",
        faixa: PLANTAS[tipo] ? clone(FAIXA_PADRAO[tipo]) : null,
        recorte: { ativo: false, visivel: false, x0: 0, y0: 0, x1: 0, y1: 0 },
        vg: {}, filtros: {}, modeloId: null, anot: {}, fase: null, filtroFase: null
      };
    },
    normFaixa: function (f, tipo) {
      var p = FAIXA_PADRAO[tipo] || FAIXA_PADRAO.planta, o = {};
      ["sup", "corte", "inf", "prof"].forEach(function (k) { o[k] = r4(num(f && f[k], p[k])); });
      return o;
    },
    /* a ordem: Superior ≥ Plano de corte ≥ Inferior ≥ Nível de profundidade
       (no forro refletido só vale Superior ≥ Plano de corte) */
    validarFaixa: function (f, tipo) {
      var o = this.normFaixa(f, tipo);
      if (o.sup < o.corte) return { ok: false, erro: "O plano Superior tem de ficar acima do Plano de corte." };
      if (tipo !== "forro") {
        if (o.corte < o.inf) return { ok: false, erro: "O Plano de corte tem de ficar acima do Inferior." };
        if (o.inf < o.prof) return { ok: false, erro: "O Nível de profundidade não pode ficar acima do Inferior." };
      }
      return { ok: true, faixa: o };
    },
    normVista: function (v) {
      v = obj(v);
      var tipo = TIPOS[v.tipo] ? v.tipo : "planta", p = this.vistaPadrao(tipo), o = {};
      o.id = txt(v.id); o.tipo = tipo; o.nome = txt(v.nome).slice(0, 120);
      o.nivelId = v.nivelId == null ? null : txt(v.nivelId);
      o.escala = Math.max(1, Math.round(num(v.escala, p.escala)));
      o.nivelDetalhe = NIVEIS_DETALHE[v.nivelDetalhe] ? v.nivelDetalhe : p.nivelDetalhe;
      o.disciplina = DISCIPLINAS[v.disciplina] ? v.disciplina : p.disciplina;
      if (v.discExp === true) o.discExp = true;
      if ({ estudo: 1, legal: 1, executivo: 1, todas: 1 }[v.etapaProj]) o.etapaProj = v.etapaProj;   /* ETAPA DO PROJETO (js/bimnavegador.js): sem o campo = automática pelo tipo */   /* a pessoa escolheu a disciplina desta vista (campo ou fita); sem isso ela segue a fita */
      o.estiloVisual = ESTILOS_VISUAIS[v.estiloVisual] ? v.estiloVisual : p.estiloVisual;
      o.faixa = PLANTAS[tipo] ? (v.faixa ? this.normFaixa(v.faixa, tipo) : null) : null;
      var rc = obj(v.recorte);
      o.recorte = { ativo: !!rc.ativo, visivel: !!rc.visivel, x0: num(rc.x0, 0), y0: num(rc.y0, 0), x1: num(rc.x1, 0), y1: num(rc.y1, 0) };
      o.vg = {}; Object.keys(obj(v.vg)).forEach(function (k) { var ov = BimModeloVista.normOv(v.vg[k]); if (ov) o.vg[k] = ov; });
      o.filtros = {}; Object.keys(obj(v.filtros)).forEach(function (k) { var ov = BimModeloVista.normOv(v.filtros[k]); if (ov) o.filtros[k] = ov; });
      o.anot = {}; Object.keys(ANOT_CATS).forEach(function (k) { if (obj(v.anot)[k] === false) o.anot[k] = false; });
      o.fase = v.fase ? txt(v.fase).slice(0, 60) : null; o.filtroFase = v.filtroFase ? txt(v.filtroFase).slice(0, 30) : null;
      if (v.convencao === "reforma" || v.convencao === "construirDemolir") o.convencao = v.convencao;
      if (v.depId) o.depId = txt(v.depId);   /* DEPENDENTE (C1): segue a vista-mãe (V/G, escala, recorte, anotações) */
      if (v.subj && v.subj.nivelId != null && v.subj.nivelId !== "") o.subj = { nivelId: txt(v.subj.nivelId) };   /* SUBJACENTE (C7) */
      o.modeloId = v.modeloId ? txt(v.modeloId) : null;
      if (/^[a-z][a-z-]{1,23}$/.test(txt(v.estilo))) o.estilo = txt(v.estilo);   /* ESTILO DA VISTA (js/bimestilovista.js) */
      if (v.linha) { var l = obj(v.linha); o.linha = { ax: num(l.ax, 0), az: num(l.az, 0), bx: num(l.bx, 1), bz: num(l.bz, 0), inv: !!l.inv, prof: Math.max(0, num(l.prof, 0)) }; }
      if (v.marca) o.marca = txt(v.marca).slice(0, 8);
      if (v.visual === "nenhum" || (v.visual && BVis() && BVis().existe(v.visual))) o.visual = txt(v.visual);   /* MODELO DE VISTA PRONTO só desta vista (js/bimvisual.js); sem o campo, vale o do projeto */
      if (v.interior) o.interior = true;
      if (v.alvParede) o.alvParede = txt(v.alvParede).slice(0, 80);   /* a elevação de montagem de UMA parede estrutural (js/bim2dui.js elevacaoParede) */
      /* DETALHE por retângulo (js/detalhecorte.js): é um corte com marca própria. detFrente = quanto da tubulação à frente do plano
         aparece; detPiso/detAcabado = o piso medido na criação (o desenho não pode depender de reachar a laje) */
      if (v.detalhe === true && tipo === "corte") { o.detalhe = true; o.detFrente = Math.max(0, num(v.detFrente, 0)); o.detPiso = num(v.detPiso, 0); if (v.detAcabado === true) o.detAcabado = true;
        if (v.detRet && isFinite(+v.detRet.x0) && isFinite(+v.detRet.z1)) o.detRet = { x0: +v.detRet.x0, z0: +v.detRet.z0, x1: +v.detRet.x1, z1: +v.detRet.z1 };
        /* ISOMÉTRICO do mesmo retângulo: a câmera e a caixa do que aparece (js/detalhecorte.js planejarIso) */
        var q = v.iso;
        /* ISOMÉTRICO PARAMÉTRICO (js/detalheiso.js): guarda só o que a pessoa escolheu (giro, inclinação, sistemas, paredes, corte, grupos e o que mexeu); câmera e caixa
           saem do modelo a cada desenho. ⚠ NENHUMA LISTA aqui dentro (sistemas em texto "agua_fria+esgoto"): a op do Desfazer é uma lista, a nuvem recusa lista
           dentro de lista e opValida jogava a op fora — a vista ficava sem Ctrl+Z e o Ctrl+Z seguinte desfazia a tubulação */
        if (q && q.param) {
          var DIn = global.DetalheIso; o.iso = { param: 1, sx: num(q.sx, 1), sz: num(q.sz, 1) };
          if (DIn) { var na = DIn.normAjustes(q); Object.keys(na).forEach(function (k) { o.iso[k] = na[k]; }); o.iso.sis = DIn.idDe(na.sis); }
          else ["giro", "incl", "sis", "par", "corte", "grupos", "aj"].forEach(function (k) { if (q[k] !== undefined) o.iso[k] = q[k]; });
        } else if (q && q.V && q.R && q.U && q.min && q.max) o.iso = { sx: num(q.sx, 1), sz: num(q.sz, 1), V: q.V.slice(0, 3).map(Number), R: q.R.slice(0, 3).map(Number), U: q.U.slice(0, 3).map(Number), min: q.min.slice(0, 3).map(Number), max: q.max.slice(0, 3).map(Number), paredes: (q.paredes || []).slice(0, 40).map(String) };   /* vista antiga: fica como foi salva */
      }
      if (v.ponto && isFinite(+v.ponto.x) && isFinite(+v.ponto.z)) o.ponto = { x: +v.ponto.x, z: +v.ponto.z };
      if (v.paiId) o.paiId = txt(v.paiId);
      if (v.ret) { var r = obj(v.ret); o.ret = { x0: num(r.x0, 0), y0: num(r.y0, 0), x1: num(r.x1, 1), y1: num(r.y1, 1) }; }
      if (v.numero) o.numero = txt(v.numero).slice(0, 8);
      /* CHAMADA NAS PRANCHAS DO HIDRO (16/12/2026): os sistemas que o detalhe mostra ("quero mostrar só esgoto"); vazio = todos. Só ids conhecidos (js/hidpranchas.js ambienteQuer) */
      if (Array.isArray(v.hidSistemas)) { var hs = v.hidSistemas.filter(function (s) { return /^(agua_fria|agua_quente|esgoto|pluvial|gas|industrial)$/.test(txt(s)); }); if (hs.length) o.hidSistemas = hs; }
      /* CHAMADA CIRCULAR (16/11/2026): a região é um círculo (centro e raio, em m); `ret` guarda a caixa dele — o recorte continua o da caixa */
      if (v.forma === "circulo" && v.circ && isFinite(+v.circ.cx) && isFinite(+v.circ.cy) && +v.circ.r > 0) { o.forma = "circulo"; o.circ = { cx: +v.circ.cx, cy: +v.circ.cy, r: +v.circ.r }; }
      /* a elevação que o GERADOR DE PRANCHAS pôs (pvAuto) e a face dela: ele a reposiciona quando a caixa da edificação muda; a feita à mão não */
      if (v.pvAuto) { o.pvAuto = true; if (/^(norte|sul|leste|oeste)$/.test(txt(v.pvDir))) o.pvDir = txt(v.pvDir); }
      if (v.linhas2d) { o.linhas2d = {}; Object.keys(obj(v.linhas2d)).forEach(function (k) { var q = obj(v.linhas2d[k]); if ([q.x1, q.y1, q.x2, q.y2].every(function (x) { return isFinite(+x); })) o.linhas2d[k] = { x1: +q.x1, y1: +q.y1, x2: +q.x2, y2: +q.y2, pena: Math.max(1, Math.min(16, Math.round(num(q.pena, 3)))) }; }); }
      return o;
    },
    /* sobreposição de V/G (categoria ou filtro): só o que foi mexido */
    normOv: function (ov) {
      ov = obj(ov); var o = {}, n = 0;
      if (ov.visivel === false || ov.visivel === true) { o.visivel = ov.visivel; n++; }
      if (ov.meioTom === true || ov.meioTom === false) { o.meioTom = ov.meioTom; n++; }
      ["penaProj", "penaCorte"].forEach(function (k) { var p = Math.round(num(ov[k], 0)); if (p >= 1 && p <= 16) { o[k] = p; n++; } });
      if (/^#[0-9a-fA-F]{6}$/.test(txt(ov.cor))) { o.cor = ov.cor; n++; }
      /* o padrão de linha pode ser do projeto (js/bimanot.js: "pad-…", com hífen e número) */
      if (/^[A-Za-z][A-Za-z0-9_-]{1,39}$/.test(txt(ov.padrao))) { o.padrao = ov.padrao; n++; }
      /* C3: preenchimento do CORTE e da SUPERFÍCIE (padrão do data/estilos-objeto-ra.json + cor), transparência 0–100 */
      ["pcPad", "psPad"].forEach(function (k) { if (/^[a-z][a-z0-9_-]{1,29}$/.test(txt(ov[k]))) { o[k] = ov[k]; n++; } });
      ["pcCor", "psCor"].forEach(function (k) { if (/^#[0-9a-fA-F]{6}$/.test(txt(ov[k]))) { o[k] = ov[k]; n++; } });
      if (ov.transp != null && ov.transp !== "") { var tp = Math.round(num(ov.transp, 0)); if (tp >= 1 && tp <= 100) { o.transp = tp; n++; } }
      return n ? o : null;
    },
    /* ESTILO DE OBJETO do projeto (C5): só o que foi mexido sobre o estilo RA — pena de projeção e de corte (1–16), cor, padrão de linha, preenchimento do corte */
    normEstiloObj: function (q) {
      q = obj(q); var o = {}, n = 0;
      ["penaProj", "penaCorte"].forEach(function (k) { var p = Math.round(num(q[k], 0)); if (p >= 1 && p <= 16) { o[k] = p; n++; } });
      if (/^#[0-9a-fA-F]{6}$/.test(txt(q.cor))) { o.cor = q.cor; n++; }
      if (/^[A-Za-z][A-Za-z0-9_-]{1,39}$/.test(txt(q.padraoLinha))) { o.padraoLinha = q.padraoLinha; n++; }
      if (/^[a-z][a-z0-9_-]{1,29}$/.test(txt(q.preenchimento))) { o.preenchimento = q.preenchimento; n++; }
      if (/^#[0-9a-fA-F]{6}$/.test(txt(q.corPreench))) { o.corPreench = q.corPreench; n++; }
      return n ? o : null;
    },
    normModelo: function (m) {
      m = obj(m); var self = this, tipo = TIPOS[m.tipoVista] ? m.tipoVista : "planta";
      var o = { id: txt(m.id), nome: txt(m.nome).slice(0, 80) || "Modelo de vista", tipoVista: tipo, ra: !!m.ra, campos: {}, valores: {} };
      var base = this.normVista(assign({ tipo: tipo }, obj(m.valores), { faixa: obj(m.valores).faixa || (PLANTAS[tipo] ? FAIXA_PADRAO[tipo] : null) }));
      Object.keys(CAMPOS).forEach(function (c) {
        if (!obj(m.campos)[c]) return;
        if (CAMPOS[c].so && !CAMPOS[c].so[tipo]) return;
        if (c === "convencao" && !base[c]) return;   /* sem convenção não há o que travar */
        o.campos[c] = true; o.valores[c] = clone(base[c]);
      });
      return o;
    },
    /* os modelos que valem para um tipo de vista (os RA + os do usuário) */
    modelos: function (estado, tipo) {
      var L = Object.keys(MODELOS_RA).map(function (k) { return MODELOS_RA[k]; });
      var us = obj(estado && estado.modelos);
      Object.keys(us).forEach(function (k) { L.push(us[k]); });
      return L.filter(function (m) { return !tipo || m.tipoVista === tipo || (PLANTAS[tipo] && PLANTAS[m.tipoVista]) || (tipo === "elevacao" && m.tipoVista === "corte") || (tipo === "corte" && m.tipoVista === "elevacao"); });
    },
    modelo: function (estado, id) {
      if (!id) return null;
      if (MODELOS_RA[id]) return MODELOS_RA[id];
      return obj(estado && estado.modelos)[id] || null;
    },
    /* o que VALE na vista: os campos do modelo ligado mandam (travados) */
    efetivo: function (v, estado, _prof) {
      var o = clone(v), m = this.modelo(estado, v && v.modeloId), trav = {};
      if (m) Object.keys(m.campos).forEach(function (c) {
        if (!m.campos[c] || m.valores[c] === undefined) return;
        if (c === "faixa" && !PLANTAS[o.tipo]) return;
        o[c] = clone(m.valores[c]); trav[c] = m.nome;
      });
      /* DISCIPLINA SEGUE A FITA (16/11/2026): a vista em que ninguém escolheu a disciplina (sem discExp) vale a do seletor da fita — com a fita em
         Coordenação (padrão) o desenho é o de sempre; abrir uma planta não troca a fita. Só no navegador (precisa da fita e do motor do foco). */
      if (!trav.disciplina && o.discExp !== true && global.BimFoco && global.BimDisciplinas && global.BimDisciplinas.atual) {
        try { o.disciplina = global.BimFoco.paraVista(global.BimFoco.daFita(global.BimDisciplinas.atual())); } catch (eDf) { /* fica a gravada */ }
      }
      /* MODELO DE VISTA PRONTO (js/bimvisual.js): na vista de Coordenação que ninguém escolheu (só segue a fita), o modelo é desenho de arquitetura, sem tubo nem eletroduto por cima
         — ou da disciplina dele, no modelo de hidrossanitário ou de elétrica. A vista de cada disciplina, e a fita numa disciplina, continuam mostrando a instalação dela */
      if (!trav.disciplina && o.discExp !== true && o.disciplina === "coordenacao" && !o.detalhe) {
        var vz = (v && v.visual) || obj(obj(estado && estado.visual).obra).id; if (vz && vz !== "nenhum" && BVis() && BVis().existe(vz)) { o.disciplina = BVis().disciplina(vz) || "arquitetura"; o.discExp = true; }
      }
      /* DEPENDENTE (C1): a vista "Dependente de X" segue a mãe em tudo o que é gráfico — V/G, escala, detalhe, faixa, fase, anotações e o RECORTE.
         Só o nome, o tipo e a identidade ficam dela. A mãe vale já resolvida (com o modelo de vista dela); dependente de dependente não existe. */
      if (v && v.depId && !_prof) {
        var pai = obj(estado && estado.vistas)[v.depId];
        if (pai && pai.id !== v.id && !pai.depId) {
          var ep = this.efetivo(pai, estado, 1);
          ["escala", "nivelDetalhe", "disciplina", "estiloVisual", "faixa", "vg", "filtros", "anot", "fase", "filtroFase", "convencao", "recorte", "subj"].forEach(function (c) {
            if (c === "faixa" && !PLANTAS[o.tipo]) return;
            o[c] = clone(ep[c]); trav[c] = "Dependente de " + txt(pai.nome);
          });
          o.depDe = txt(pai.nome);
          /* ⚠ o ESTILO DA VISTA também vem da mãe (revisão 20/12/2026): o seletor da barra de status troca o estilo da mãe e anuncia a troca; a dependente não podia continuar
             com o desenho anterior. Mãe sem estilo gravado → a dependente também fica sem (desenho anterior). */
          if (ep.estilo) { o.estilo = ep.estilo; o.modeloId = ep.modeloId; } else delete o.estilo;
          /* ⚠ o PLANO de desenho também vem da mãe (revisão 20/12/2026, volta 2): trocar o estilo da mãe de planta para FORRO ou ESTRUTURAL muda o tipo dela (BimEstiloVista.aplicar);
             a dependente (tipo "planta") ficava com o tipo antigo e a leitura do estilo devolvia null. Só entre vistas de planta (planta, forro, estrutural); corte e elevação não mudam de tipo. */
          if (PLANTAS[o.tipo] && PLANTAS[ep.tipo] && o.tipo !== ep.tipo) o.tipo = ep.tipo;
        }
      }
      /* ARQUITETURA PURA (21/12/2026): Arquitetônica, Paginação de piso, Caderno e Construir/demolir não mostram hidro, elétrica nem clima (o V/G gravado não decide) */
      try { var EvA = EV(), vgA = EvA && EvA.vgSoArquitetura ? EvA.vgSoArquitetura(o) : null; if (vgA) o.vg = assign({}, obj(o.vg), vgA); } catch (eVa) { /* sem o filtro: o desenho de sempre */ }
      o.objProj = obj(estado && estado.estilosObj);   /* os ESTILOS DE OBJETO do projeto (C5), por categoria e subcategoria */
      o.travados = trav;
      return o;
    },
    /* "Aplicar propriedades do modelo à vista": copia UMA VEZ, não liga */
    aplicarModelo: function (v, m) {
      if (!v || !m) return v;
      Object.keys(m.campos).forEach(function (c) {
        if (!m.campos[c]) return;
        if (c === "faixa" && !PLANTAS[v.tipo]) return;
        v[c] = clone(m.valores[c]);
        if (c === "disciplina") v.discExp = true;   /* a disciplina copiada é escolha da vista: não volta a seguir a fita */
      });
      return v;
    },
    vincularModelo: function (v, modeloId) { if (v) v.modeloId = modeloId || null; return v; },
    /* "Criar modelo de vista da vista atual" */
    modeloDaVista: function (v, nome, id) {
      var campos = {}, valores = {};
      Object.keys(CAMPOS).forEach(function (c) {
        if (CAMPOS[c].so && !CAMPOS[c].so[v.tipo]) return;
        if ((c === "fase" || c === "filtroFase" || c === "convencao") && !v[c]) return;   /* vista sem fase própria segue o aparelho: o modelo não inventa uma */
        campos[c] = true; valores[c] = clone(v[c]);
      });
      if (PLANTAS[v.tipo] && !valores.faixa) valores.faixa = clone(FAIXA_PADRAO[v.tipo]);
      return this.normModelo({ id: id, nome: nome, tipoVista: v.tipo, campos: campos, valores: valores });
    },

    /* --------------------------------------------- categorias e estilos */
    _indiceIfc: function (estilos) {
      if (this._idx && this._idx.de === estilos) return this._idx.mapa;
      var mapa = {}, cats = obj(estilos && estilos.categorias);
      Object.keys(cats).forEach(function (id) { arr(cats[id].ifc).forEach(function (t) { if (!mapa[t]) mapa[t] = id; }); });
      this._idx = { de: estilos, mapa: mapa };
      return mapa;
    },
    /* tipo IFC da malha (userData.tipo) → categoria (código OST_*) */
    categoriaDe: function (tipoIfc, estilos) {
      var t = txt(tipoIfc).toUpperCase(), m = this._indiceIfc(estilos);
      return m[t] || (t === "IFCWALLSTANDARDCASE" ? m.IFCWALL : null) || "OST_GenericModel";
    },
    /* estilo final de uma categoria nesta vista: estilo RA ← V/G da vista ← filtro */
    estiloCategoria: function (catId, ef, estilos, ovFiltro) {
      var c = obj(obj(estilos && estilos.categorias)[catId]), ov = obj(obj(ef && ef.vg)[catId]), f = obj(ovFiltro), ob = obj(obj(ef && ef.objProj)[catId]);
      /* ESTILO DE OBJETO DO PROJETO (C5) vale quando a vista não sobrepõe: RA ← projeto ← V/G da vista (ou do modelo) ← filtro */
      var s = { proj: ob.penaProj || c.penaProj || 2, corte: ob.penaCorte || c.penaCorte || 3, cor: ob.cor || c.cor || "#000000", padrao: ob.padraoLinha || c.padraoLinha || "continua",
                preench: ob.preenchimento || c.preenchimento || "vazio", meioTom: !!c.meioTom, visivel: true };
      if (ob.corPreench) s.corPreench = ob.corPreench;
      if (ov.pcPad) s.preench = ov.pcPad; if (ov.pcCor) s.corPreench = ov.pcCor;
      if (ov.psPad) s.preenchSup = ov.psPad; if (ov.psCor) s.corPreenchSup = ov.psCor;
      if (ov.transp) s.transp = ov.transp;
      if (ov.visivel === false) s.visivel = false;
      if (ov.meioTom != null) s.meioTom = !!ov.meioTom;
      if (ov.penaProj) s.proj = ov.penaProj; if (ov.penaCorte) s.corte = ov.penaCorte;
      if (ov.cor) s.cor = ov.cor; if (ov.padrao) s.padrao = ov.padrao;
      if (f.visivel === false) s.visivel = false;
      if (f.meioTom != null) s.meioTom = !!f.meioTom;
      if (f.penaProj) s.proj = f.penaProj; if (f.penaCorte) s.corte = f.penaCorte;
      if (f.cor) s.cor = f.cor; if (f.padrao) s.padrao = f.padrao;
      if (ov.cor || f.cor) s.corMao = 1;   /* cor posta à mão nesta vista: o modelo de vista pronto (js/bimvisual.js vestirP6) não a troca */
      /* CORTADO EM PRETO: só enquanto a cor é a do padrão. ⚠ `corBase` acompanha: quem troca `cor` depois daqui (sistema da tubulação, revelar ocultos, cores por
         categoria) deixa as duas diferentes, e o desenho ignora o corCorte sozinho (js/desenho2d.js p6CorCorte) */
      if (c.corCorte && s.cor === c.cor) { if (global.BimGrafico) s.cor = global.BimGrafico.corDaVista(catId, ef && ef.tipo, s.cor); s.corCorte = c.corCorte; s.corBase = s.cor; }
      return s;
    },
    /* DISCIPLINA DA VISTA: (tipo IFC, uid) → true se a peça é de OUTRA disciplina que a da vista (meio-tom e sem clique). null = a vista não filtra
       (Coordenação). A disciplina GRAVADA na peça (BIM.elementos) só desempata o que a classe IFC não decide (js/bimfoco.js). */
    /* COORDENAÇÃO COM DESTAQUE (29/12/2026): a disciplina que a pessoa pediu para destacar NA TELA desta vista (js/bimfocoui.js, caixa "Destacar"), no
       vocabulário do campo da vista ("coordenacao" = nenhuma, tudo em tom normal); null = o desenho é o da própria vista.
       ⚠ É SÓ TELA: não passa pelo `efetivo` (que também vira modelo de vista gravado) e a folha desenha dentro de `semRealce` — documento não muda
       porque alguém quis enxergar melhor. */
    realceNaTela: function (id, mesmoNaFolha) {
      if (this._semRealce && !mesmoNaFolha) return null;
      try { var U = global.BimFocoUI; return U && U.realceDaVista ? U.realceDaVista(id) : null; } catch (e) { return null; }
    },
    /* a planta de arquitetura já NASCE escondendo tubo e eletroduto (o V/G do kit/estilo é copiado para a vista): destacar o Hidrossanitário nela e não ver
       tubo nenhum seria recurso morto. Com destaque na tela, volta à vista o que o ESTILO DE FÁBRICA esconde da disciplina destacada ("nenhuma" = de todas).
       ⚠ O que a pessoa escondeu à mão (categoria que o estilo não esconde) continua escondido: foi escolha dela. Devolve cópia — o V/G gravado não muda. */
    DISC_CAT: [[/Pipe|Plumbing|Sprinkler/, "hidraulica"], [/Conduit|Cable|Electrical|Lighting|DataDevices|Communication/, "eletrica"], [/Duct|Mechanical/, "mecanica"], [/Structural|Rebar|Foundation/, "estrutural"]],
    discDaCategoria: function (cat) { for (var i = 0; i < this.DISC_CAT.length; i++) if (this.DISC_CAT[i][0].test(txt(cat))) return this.DISC_CAT[i][1]; return "arquitetura"; },
    _efTela: function (ef) {
      var rl = ef && ef.id ? this.realceNaTela(ef.id) : null, self = this;
      if (!rl) return ef;
      var Ev = EV(), id = Ev && Ev.estiloDe ? Ev.estiloDe(ef) : null, fab = id && Ev.estilo ? obj((Ev.estilo(id) || {}).vg) : {}, so = Ev && Ev.vgSoArquitetura ? obj(Ev.vgSoArquitetura(ef)) : {}, trav = !!(ef.travados && ef.travados.vg);
      var deFab = function (c) { return trav || obj(fab[c]).visivel === false || obj(so[c]).visivel === false; };
      var vg = {}, mudou = false;
      Object.keys(obj(ef.vg)).forEach(function (c) {
        var o = ef.vg[c]; vg[c] = o;
        if (o && o.visivel === false && deFab(c) && (rl === "coordenacao" || self.discDaCategoria(c) === rl)) { var n = {}; Object.keys(o).forEach(function (k) { if (k !== "visivel") n[k] = o[k]; }); vg[c] = n; mudou = true; }
      });
      if (!mudou) return ef;
      var r = {}; Object.keys(ef).forEach(function (k) { r[k] = ef[k]; }); r.vg = vg; return r;
    },
    semRealce: function (fn) { this._semRealce = (this._semRealce || 0) + 1; try { return fn(); } finally { this._semRealce--; } },
    _fundoDeDisciplina: function (ef, regra) {
      var rl = ef && ef.id ? this.realceNaTela(ef.id) : null;
      var F = global.BimFoco, vd = rl || (ef && ef.disciplina), fn = typeof regra === "function" ? regra : F && F[regra || "fundoNaVista"];
      if (rl && regra === "ocultaNaVista") return null;   /* no destaque ninguém some: só vai para o meio-tom */
      if (ef && ef.detalhe && !rl && (regra || "fundoNaVista") === "fundoNaVista") return null;   /* DETALHE: parede, piso e louça fazem parte do desenho, sem meio-tom */
      if (!F || !fn || !vd || F.daVista(vd) === "coordenacao") return null;
      if (regra === "ocultaNaVista" && !(F.OCULTA_EM && F.OCULTA_EM[F.daVista(vd)])) return null;   /* a vista não esconde nada: custo zero */
      var idx = null;
      function indice() {
        if (idx) return idx;
        idx = {};
        try { arr(global.BIM && global.BIM.elementos).forEach(function (e) { if (e && e.uid != null && e.disciplina) idx[e.uid] = e.disciplina; }); } catch (e1) { idx = {}; }
        return idx;
      }
      return function (t, u) { return fn(vd, t, u != null ? indice()[u] : ""); };
    },
    /* DISCIPLINA QUE SOME (29/11/2026, js/bimfoco.js OCULTA_EM): (tipo IFC, uid) → true se a peça SAI do desenho desta vista (vista Hidráulica: a elétrica).
       null = a vista não esconde nada. */
    _ocultaDeDisciplina: function (ef) {
      /* PADRÃO GRÁFICO: na vista de ARQUITETURA a tubulação e a elétrica não se desenham (js/bimgrafico.js foraDaArquitetura) */
      return this._fundoDeDisciplina(ef, this._foraDaArq(ef, ef && ef.id ? this.realceNaTela(ef.id) : null) || "ocultaNaVista");
    },
    /* PADRÃO GRÁFICO × DESTACAR: a planta de arquitetura não desenha tubo nem eletroduto, mas quem pede na caixa "Destacar" (Coordenação) uma instalação, ou "Nenhuma",
       quer vê-los ali. Só o destaque de Arquitetura e o de Estrutura deixam a planta como ela é. `rl` = o destaque na tela; a folha nunca tem (semRealce) */
    _foraDaArq: function (ef, rl) {
      var G = global.BimGrafico, F = global.BimFoco;
      return !G || !F || !G.foraDaArquitetura || (rl && rl !== "arquitetura" && rl !== "estrutural") ? null : G.foraDaArquitetura(ef, F);
    },
    /* o que SAI do desenho (V/G): função sobre o userData da malha (tipo, mid, expressID) */
    ocultador: function (ef, estilos, filtroDe) {
      var self = this, vg = obj(ef && ef.vg), fl = obj(ef && ef.filtros), cache = {};
      return function (ud) {
        ud = ud || {};
        var t = txt(ud.tipo), cat = cache[t] || (cache[t] = self.categoriaDe(t, estilos));
        if (obj(vg[cat]).visivel === false) return true;
        if (filtroDe) {
          var uid = ud.expressID != null ? txt(ud.mid) + ":" + ud.expressID : "", f = uid ? filtroDe(uid) : null;
          if (f && obj(fl[f]).visivel === false) return true;
        }
        return false;
      };
    },
    /* MATERIAIS — GANCHO: uid da peça ("edit:<id>") → { id, preench, cor } do padrão de
       corte do material do projeto (js/bimmateriaisui.js grava aqui; null = o da categoria) */
    materialDe: null,
    /* O ESTADO TEMPORÁRIO (Isolar com contexto em meio-tom |ctx, Revelar ocultos |rev) é só da TELA: folha, PDF e exportação classificam com `semTemporario`, que o ignora
       (revisão R2, achado 6: a folha gerada com o Isolar ligado saía com a arquitetura em meio-tom e sem as outras instalações). */
    _semTemp: 0,
    _convForcada: false,   /* a FOLHA na convenção de reforma (js/bimfolhaui.js desenho) */
    /* ⚠ 02/12/2026 (rodada 3 do Hidro): tirar só a COR do meio-tom não bastava — a vista 2D pula a malha escondida, então a folha com o Isolar/Ocultar ligado saía SEM as
       peças escondidas. Durante a extração as peças que SÓ o ocultar temporário escondeu acendem (BIM.selOcSuspender, js/bim.js) e voltam no `finally`. */
    semTemporario: function (fn) {
      var volta = null; try { var b = global.BIM; volta = b && b.selOcSuspender ? b.selOcSuspender() : null; } catch (eSo) { volta = null; }
      this._semTemp++;
      try { return fn(); } finally { this._semTemp--; if (volta) { try { volta(); } catch (eV) { /* a tela se refaz no próximo redesenho */ } } }
    },
    temporarioAtivo: function () {
      var SI = global.BimSelInst; if (!SI) return false;
      try { return !!((SI.meioTom && SI.meioTom().length) || (SI.revelando && SI.revelando()) || (SI.ocultos && SI.ocultos().length)); } catch (e) { return false; }
    },
    /* põe a CHAVE de estilo em cada contorno (`k`) e aresta (`linhasK`) e devolve
       o mapa de estilos para o js/desenho2d.js (P6.corpo) */
    classificar: function (dados, ef, estilos, filtroDe) {
      /* CONSTRUIR E DEMOLIR: na convenção de reforma todas as fases aparecem, e a cor é a da convenção (a cena já vem com a fase de cada peça) — sem o meio-tom e o "some" da fase da vista */
      var self = this, est = {}, cache = {}, matDe = typeof this.materialDe === "function" ? this.materialDe : null, discDe = this._fundoDeDisciplina(ef), discOc = this._ocultaDeDisciplina(ef), faseDe = this._convForcada || (ef && ef.convencao) ? null : this._faseDe(ef);
      /* REVELAR OCULTOS (C2): o que está oculto/isolado temporariamente aparece em magenta, numa chave própria */
      var semT = this._semTemp > 0;   /* folha/PDF/exportação: sem o estado temporário da tela */
      var revDe = null; try { revDe = !semT && global.BimSelInst && global.BimSelInst.revelando && global.BimSelInst.revelando() ? global.BimSelInst.ocultosMapa() : null; } catch (eRv) { revDe = null; }
      /* ISOLAR SISTEMA COM CONTEXTO (02/12/2026, js/bimselinst.js isolarComContexto): a arquitetura que fica de fundo sai em MEIO-TOM, em chave própria (|ctx) */
      var ctxDe = null; try { ctxDe = !semT && global.BimSelInst && global.BimSelInst.meioTomMapa ? global.BimSelInst.meioTomMapa() : null; if (ctxDe && !Object.keys(ctxDe).length) ctxDe = null; } catch (eCx) { ctxDe = null; }
      /* FLUIDEZ (29/11/2026, medido na Casa 487: ~560 ms por redesenho da planta): a chave de uma linha só depende do TIPO, da PEÇA (uid)
         e da chave de instalação — e as ~200 mil arestas de uma planta Alto são de umas mil peças. Cada aresta refazia filtro, disciplina
         e material da mesma peça; agora a 1ª aresta da peça calcula e as outras leem o resultado (a mesma chave, o mesmo estilo). */
      var memo = {};
      /* PADRÃO GRÁFICO: na vista de arquitetura o pilar, a viga e a louça são do desenho (preto e cinza próprios), não fundo de outra disciplina */
      var rlC = ef && ef.id ? this.realceNaTela(ef.id) : null, arqV = rlC !== "estrutural" && !!this._foraDaArq(ef, rlC); if (arqV) discDe = null;
      function chave(ud) {
        var ins0 = ud && ud.inst && ud.inst.k ? ud.inst : null;
        var mk = ud ? txt(ud.t) + "\u0001" + (ud.u == null ? "" : ud.u) + "\u0001" + (ins0 ? (ins0.fundo ? "f:" : "i:") + ins0.k : "") : "\u0002";
        var mv = memo[mk]; if (mv !== undefined) return mv;
        return (memo[mk] = chave0(ud));
      }
      function chave0(ud) {
        ud = ud || {};
        var t = txt(ud.t), cat = cache[t] || (cache[t] = self.categoriaDe(t, estilos)), f = filtroDe && ud.u ? filtroDe(ud.u) : null;
        /* DISCIPLINA DA VISTA (16/11/2026): a peça de OUTRA disciplina sai em meio-tom (hidro sobre arquitetura em cinza, e vice-versa) */
        /* ⚠ o eletroduto lançado aqui é gravado com o tipo de tubo: no DESTAQUE quem diz a disciplina dele é o sistema, senão destacar a Elétrica clareava o próprio eletroduto */
        var td = rlC && ud.inst && /(^|:)eletrica(:|$)/.test(txt(ud.inst.k)) ? "IFCCABLECARRIERSEGMENT" : t, fd = discDe ? discDe(td, ud.u) : false;
        /* DISCIPLINA QUE SOME (29/11/2026): na vista Hidráulica o eletroduto, a tomada e o quadro SAEM do desenho (chave própria, invisível) */
        var dOc = discOc ? discOc(t, ud.u) : false; if (dOc) fd = false;
        /* a categoria que JÁ sai em meio-tom (V/G, filtro, modelo estrutural) não ganha chave nova: o desenho é o mesmo de antes */
        if (fd && self.estiloCategoria(cat, ef, estilos, f ? obj(ef.filtros)[f] : null).meioTom) fd = false;
        /* MATERIAIS (js/bimmateriais.js estiloCorte): o padrão de corte do material do projeto da peça */
        var mt = null; if (matDe && ud.u) { try { mt = matDe(ud.u); } catch (eM) { mt = null; } }
        /* NÍVEL DE DETALHE (js/biminstnivel.js): a linha UNIFILAR das instalações leva a pena, a cor e o tipo de linha do
           SISTEMA (água fria azul 0,35; esgoto marrom 0,50; ventilação tracejada) — a convenção da prancha hidrossanitária.
           O V/G da categoria continua mandando no visível e no meio-tom. */
        var ins = ud.inst && ud.inst.k ? ud.inst : null;
        /* apresentação de prancha: "fundo" (louça em meio-tom) sai ANTES dos cortes; o polígono preenchido leva preench/corPreench */
        /* FASE DA VISTA (C6): o gráfico da fase (novo normal · existente em meio-tom · demolido tracejado e esmaecido · fora do filtro some) */
        var fg = faseDe && ud.u != null ? faseDe(ud.u) : null, fk = "";
        if (fg) fk = !fg.visivel ? "|fhide" : fg.meioTom ? "|fmt" : (fg.linha && fg.linha !== "continua") || fg.opacidade < 1 ? "|fdem" : "";
        if (revDe && ud.u != null && revDe[ud.u]) fk = "|rev";
        else if (ctxDe && ud.u != null && ctxDe[ud.u] && fk !== "|fhide") fk = "|ctx";   /* a peça oculta pela FASE continua oculta: o meio-tom do isolar não a traz de volta */
        var k = cat + (f ? "|" + f : "") + (dOc ? "|doculto" : fd ? "|dfundo" : "") + (mt ? "|mat:" + mt.id : "") + fk + (ins ? (ins.fundo ? "|fundo:" : "|inst:") + ins.k : "");
        if (!est[k]) {
          est[k] = self.estiloCategoria(cat, ef, estilos, f ? obj(ef.filtros)[f] : null);
          if (mt && mt.preench) { est[k].preench = mt.preench; if (mt.cor) est[k].corPreench = mt.cor; }
          if (ins) {
            if (ins.pena) est[k].proj = est[k].corte = ins.pena; if (ins.cor) est[k].cor = ins.cor; if (ins.padrao) est[k].padrao = ins.padrao;
            if (ins.meioTom && !arqV && !(ef && ef.detalhe)) est[k].meioTom = true;
            if (ins.oculto) est[k].oculto = true;   /* PARIDADE: alvo de clique sem tinta (o Alto desenha pela vista da cena) */
            if (ins.preench) { est[k].preench = ins.preench; if (ins.corPreench) est[k].corPreench = ins.corPreench; }
          }
          if (fk === "|rev") { est[k].cor = "#c2185b"; est[k].meioTom = false; est[k].visivel = true; est[k].padrao = "continua"; est[k].proj = Math.max(est[k].proj, 5); est[k].corte = Math.max(est[k].corte, 6); }
          else if (fk === "|ctx") est[k].meioTom = true;
          else if (fk === "|fhide") est[k].visivel = false;
          else if (fk === "|fmt") est[k].meioTom = true;
          else if (fk === "|fdem") { est[k].padrao = "demolido"; est[k].transp = Math.max(1, Math.min(95, Math.round((1 - (fg.opacidade || 1)) * 100))); }
          if (fd) est[k].meioTom = true;   /* depois de tudo: nem a cor do sistema nem a do material furam o meio-tom da disciplina de fundo */
          if (dOc) est[k].visivel = false;   /* idem: a disciplina que some nesta vista não volta por estilo de sistema nem de material */
        }
        return k;
      }
      arr(dados && dados.cortes).forEach(function (c) { c.k = chave({ t: c.t, u: c.u, inst: c.inst }); });   /* NÍVEL: o corte da peça de instalação na cor do sistema */
      var lk = [], lud = arr(dados && dados.linhasUd); arr(dados && dados.linhas).forEach(function (l, i) { var u = lud[i]; lk.push(chave(u ? { t: u.t, u: u.u, inst: u.inst } : null)); });
      if (dados) dados.linhasK = lk;
      arr(dados && dados.portas).forEach(function (p) { if (p) p.k = chave({ t: p.t || "IFCDOOR", u: p.u }); });   /* PORTA: o símbolo na pena da categoria Portas */
      if (!est._) est._ = this.estiloCategoria("OST_GenericModel", ef, estilos, null);
      return est;
    },
    /* o pacote que o js/desenho2d.js desenha (extra.p6) */
    pacoteDesenho: function (ef, estilosChave, dadosRA) {
      var d = dadosRA || this.dados(), pad = d.estilos.padroesLinha;
      /* PADRÕES DE LINHA DO PROJETO (frente A, op anot2dPadrao, js/bimanot.js): o V/G e o estilo de objeto escolhem entre os da RA e os do projeto — o
         desenho precisa do traço (mm de papel) dos dois, senão o padrão do projeto saía contínuo */
      try {
        var A7 = global.BimAnotP7, Bm = global.BIM, st = Bm && Bm.editarEstado ? Bm.editarEstado() : null;
        if (A7 && A7.padroesLinha && st && st.estado) {
          pad = assign({}, pad);
          A7.padroesLinha(st.estado).forEach(function (p) { if (p && p.id && !pad[p.id]) pad[p.id] = { nome: p.nome, mm: arr(p.mm).slice() }; });
        }
      } catch (eP) { /* sem os do projeto: só os da RA */ }
      /* NORMA NOVA DA FOLHA: na obra cujas folhas estão nela, as penas saem na série da NBR 16861:2020. Aqui, e não na folha, porque a tela, o PDF e o DXF
         leem a espessura deste pacote */
      var FNm = global.FolhaNorma, UFn = global.BimFolhaUI, penas = FNm && UFn && UFn.normaDaObra && UFn.normaDaObra() ? FNm.penasNaNorma(d.penas) : d.penas;
      return { escala: ef.escala, nivelDetalhe: ef.nivelDetalhe, penas: penas, padroes: pad, preenchimentos: d.estilos.preenchimentos, estilos: estilosChave || {} };
    },
    /* FASE POR VISTA (C6): a fase e o filtro de fase GUARDADOS NA VISTA (js/bimfases.js). null = a vista segue o aparelho (como era) */
    _faseDe: function (ef) {
      var BF = global.BimFases, Bm = global.BIM;
      if (!ef || !ef.fase || !BF || !BF.graficosModelo) return null;
      var st = null; try { st = Bm && Bm.editarEstado ? Bm.editarEstado().estado : null; } catch (e) { st = null; }
      if (!st) return null;
      var deps = {}; try { if (global.BimP10UI && global.BimP10UI.deps) deps = global.BimP10UI.deps(); } catch (e2) { deps = {}; }
      var gm = null; try { gm = BF.graficosModelo(st, ef.fase, ef.filtroFase || "tudo", deps); } catch (e3) { gm = null; }
      if (!gm || !gm.porId) return null;
      return function (u) { var g = gm.porId[String(u == null ? "" : u).replace(/^edit:/, "")]; return g || null; };
    },
    /* DEPOIS DE EXTRAIR a anotação da vista (js/bim2dui.js): a aba Anotação do V/G desliga eixos, cotas, textos, níveis e etiquetas SÓ desta vista */
    posAnotacao: function (id, out) {
      if (!out) return out;
      var v = null; try { v = this.estado().vistas[id]; } catch (e) { v = null; }
      if (!v) return out;
      var efA = this.efetivo(v, this.estado()), an = obj(efA.anot), Ev = EV(), comEstilo = !!(Ev && txt(efA.estilo));
      /* ⚠ ESTILO DA VISTA SÓ QUANDO A PESSOA ESCOLHEU (revisão 20/12/2026): vista sem estilo gravado desenha como sempre (sem paginação filtrada, sem triângulo de acabamento) —
         o estilo "padrão" que o BimEstiloVista.estiloDe devolve para a planta (arq) mudava o desenho de projetos antigos ao abrir. */
      /* ⚠ A PAGINAÇÃO DE PISO só aparece onde o estilo da vista (ou o V/G dela) manda: Arquitetônica, Paginação de piso e Caderno executivo; no resto "polui o projeto" */
      if (comEstilo && out.ambientes && out.ambientes.paginacao && !Ev.paginacaoVisivel(efA)) delete out.ambientes.paginacao;
      if (comEstilo && out.ambientes && out.ambientes.acab && !Ev.paraDesenho(efA)) delete out.ambientes.acab;
      /* ARQUITETURA PURA (21/12/2026): sem instalação (seta de escoamento, CF, ø, TQ), sem projeto elétrico e sem a imagem das peças de instalação */
      if (comEstilo && Ev.soArquitetura && Ev.soArquitetura(efA)) {
        /* COORDENAÇÃO COM DESTAQUE (29/12/2026): a instalação da disciplina destacada volta à tela (na folha a planta segue pura) */
        var rlP = this.realceNaTela(id), fica = function (sis) { sis = txt(sis); return rlP === "coordenacao" || (sis === "eletrica" ? "eletrica" : (sis === "ar" || sis === "frigorigeno" || sis === "dreno" ? "mecanica" : "hidraulica")) === rlP; };
        if (!rlP || rlP === "arquitetura" || rlP === "estrutural") { delete out.inst; delete out.instImagens; }
        else {
          if (out.inst) out.inst = assign({}, out.inst, { linhas: arr(out.inst.linhas).filter(function (l) { return l && fica(l.sistema); }), simbolos: arr(out.inst.simbolos).filter(function (l) { return l && fica(l.sistema); }) });
          if (rlP !== "coordenacao" && out.instImagens) out.instImagens = out.instImagens.filter(function (im) { return !(im && im.fundo); });
        }
        if (rlP !== "eletrica") delete out.eleRef;
      }
      /* DETALHE: o que explica o desenho são as chamadas e a cota H (anotações da própria vista); eixo, nível, cota automática e
         etiqueta do modelo só atravessariam o desenho */
      if (efA.detalhe) { out.eixos = []; out.cotasModelo = []; out.niveis = []; out.anotacao = null; delete out.ambientes; }
      if (an.eixos === false) out.eixos = [];
      if (an.etiquetas === false) out.anotacao = null;
      if (an.cotas === false) out.cotasModelo = [];
      if (an.niveis === false && Array.isArray(out.niveis)) out.niveis = [];
      var a7 = out.anotP7;
      if (a7 && Array.isArray(a7.itens)) {
        a7.itens = a7.itens.filter(function (x) {
          var t = x && x.it && x.it.tipo;
          if (an.cotas === false && t === "cota") return false;
          if (an.textos === false && (t === "texto" || t === "notaChave")) return false;
          if (an.niveis === false && t === "nivelCota") return false;
          return true;
        });
      }
      return out;
    },

    /* --------------------------------------------- recorte (região de recorte) */
    /* corta o desenho na caixa {x0,y0,x1,y1}: arestas por Liang-Barsky; contorno
       cortado por Sutherland-Hodgman — o PREENCHIMENTO fica fechado (semContorno)
       e o traço só nas arestas que NÃO estão na borda do recorte */
    recortar: function (dados, cx) {
      if (!dados || !cx) return dados;
      var x0 = Math.min(cx.x0, cx.x1), x1 = Math.max(cx.x0, cx.x1), y0 = Math.min(cx.y0, cx.y1), y1 = Math.max(cx.y0, cx.y1);
      if (!(x1 - x0 > 1e-6) || !(y1 - y0 > 1e-6)) return dados;
      /* ⚠ AS LISTAS VIZINHAS ANDAM JUNTAS (25/12/2026). `linhasIfc` ficava com o tamanho de antes: na vista recortada o tipo de
         cada linha era o de OUTRA, e no DXF o tubo caía na camada da parede, da viga e do pilar */
      var linhas = [], viz = ["linhasK", "linhasUd", "linhasIfc", "linhasCor"].filter(function (k) { return Array.isArray(dados[k]); }), lv = {}, cortes = [];
      viz.forEach(function (k) { lv[k] = []; });
      arr(dados.linhas).forEach(function (l, i) {
        var r = BimModeloVista._clipSeg(l[0], l[1], l[2], l[3], x0, y0, x1, y1); if (!r) return;
        linhas.push(r); viz.forEach(function (k) { lv[k].push(dados[k][i]); });
      });
      /* ⚠ O PEDAÇO LEVA TUDO O QUE A PEÇA DIZIA (25/12/2026): só iam a chave, o tipo e o id. Sem a FASE, a parede existente ou a
         demolir que cruza a borda saía como parede NOVA (vermelha, na convenção de reforma); sem a categoria, ia para a camada
         genérica do DXF; sem as `partes`, a etiqueta da outra parede da união sumia. Só o arco não vai: ele aponta para vértices
         que o recorte mudou. `doRecorte` = o traço que sobrou de um contorno fechado (Desenho2D: a parede unida não o repete) */
      function pedaco(c, pts, fechado, marca) {
        var o = {}; Object.keys(c).forEach(function (k) { if (k !== "arcos") o[k] = c[k]; });
        o.pts = pts; o.fechado = fechado; if (marca) o[marca] = true;
        return o;
      }
      var E = 1e-7;
      function naBorda(a, b) {
        return (Math.abs(a[0] - x0) < E && Math.abs(b[0] - x0) < E) || (Math.abs(a[0] - x1) < E && Math.abs(b[0] - x1) < E) ||
               (Math.abs(a[1] - y0) < E && Math.abs(b[1] - y0) < E) || (Math.abs(a[1] - y1) < E && Math.abs(b[1] - y1) < E);
      }
      arr(dados.cortes).forEach(function (c) {
        var pts = arr(c.pts);
        if (!c.fechado) {
          for (var i = 0; i + 1 < pts.length; i++) {
            var r = BimModeloVista._clipSeg(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], x0, y0, x1, y1);
            if (r) cortes.push(pedaco(c, [[r[0], r[1]], [r[2], r[3]]], false));
          }
          return;
        }
        var poly = BimModeloVista._clipPoly(pts, x0, y0, x1, y1);
        if (poly.length < 3) return;
        var dentro = pts.every(function (q) { return q[0] >= x0 - E && q[0] <= x1 + E && q[1] >= y0 - E && q[1] <= y1 + E; });
        if (dentro) { cortes.push(c); return; }
        cortes.push(pedaco(c, poly, true, "semContorno"));
        var tr = null;
        for (var j = 0; j < poly.length; j++) {
          var a = poly[j], b = poly[(j + 1) % poly.length];
          if (naBorda(a, b)) { if (tr) { cortes.push(pedaco(c, tr, false, "doRecorte")); tr = null; } continue; }
          if (!tr) tr = [a.slice()];
          tr.push(b.slice());
        }
        if (tr) cortes.push(pedaco(c, tr, false, "doRecorte"));
      });
      var out = {}; Object.keys(dados).forEach(function (k) { out[k] = dados[k]; });
      out.linhas = linhas; out.cortes = cortes;
      /* PARIDADE: a vista da cena das instalações (imagens por elemento) — só as que tocam o recorte, cortadas na borda */
      if (dados.instImagens) {
        out.instImagens = arr(dados.instImagens).filter(function (im) {
          var a = (+im.ang || 0) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), bx = [Infinity, Infinity, -Infinity, -Infinity];
          [[im.x, im.y], [im.x + im.w, im.y], [im.x, im.y + im.h], [im.x + im.w, im.y + im.h]].forEach(function (q) { var X = q[0] * ca - q[1] * sa, Y = q[0] * sa + q[1] * ca; bx[0] = Math.min(bx[0], X); bx[1] = Math.min(bx[1], Y); bx[2] = Math.max(bx[2], X); bx[3] = Math.max(bx[3], Y); });
          return bx[2] >= x0 && bx[0] <= x1 && bx[3] >= y0 && bx[1] <= y1;
        });
        out.instClip = [x0, y0, x1, y1];
      }
      /* ACIMA DO CORTE (js/desenho2d.js Acima): a projeção tracejada também fica só dentro do recorte */
      if (dados.acima) out.acima = arr(dados.acima).map(function (it) {
        if (!it) return null;
        var o = {}; Object.keys(it).forEach(function (k) { o[k] = it[k]; });
        if (it.segs) {
          o.segs = arr(it.segs).map(function (q) { return BimModeloVista._clipSeg(q[0], q[1], q[2], q[3], x0, y0, x1, y1); }).filter(Boolean);
          return o.segs.length ? o : null;
        }
        var pts = arr(it.pts); if (pts.length < 3) return null;
        o.pts = BimModeloVista._clipPoly(pts, x0, y0, x1, y1);
        if (o.pts.length < 3) return null;
        if (o.eixo && !(o.eixo.cx >= x0 && o.eixo.cx <= x1 && o.eixo.cy >= y0 && o.eixo.cy <= y1)) o.eixo = null;   /* rótulo fora do recorte: sai */
        return o;
      }).filter(Boolean);
      viz.forEach(function (k) { out[k] = lv[k]; });
      /* PORTA: o símbolo fica inteiro ou sai inteiro — fica a porta cuja dobradiça (centro do arco) está no recorte */
      if (dados.portas) out.portas = arr(dados.portas).filter(function (p) {
        var q = p && p.arcos && p.arcos[0] ? p.arcos[0].c : (p && p.folhas && p.folhas[0] ? p.folhas[0][0] : null);
        return !!q && q[0] >= x0 - E && q[0] <= x1 + E && q[1] >= y0 - E && q[1] <= y1 + E;
      });
      return out;
    },
    _clipSeg: function (ax, ay, bx, by, x0, y0, x1, y1) {
      var t0 = 0, t1 = 1, dx = bx - ax, dy = by - ay, p = [-dx, dx, -dy, dy], q = [ax - x0, x1 - ax, ay - y0, y1 - ay];
      for (var i = 0; i < 4; i++) {
        if (Math.abs(p[i]) < 1e-15) { if (q[i] < 0) return null; continue; }
        var t = q[i] / p[i];
        if (p[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
      }
      if (t1 - t0 < 1e-12) return null;
      return [ax + dx * t0, ay + dy * t0, ax + dx * t1, ay + dy * t1];
    },
    _clipPoly: function (pts, x0, y0, x1, y1) {
      var lados = [
        { dentro: function (p) { return p[0] >= x0; }, cruza: function (a, b) { var t = (x0 - a[0]) / (b[0] - a[0]); return [x0, a[1] + (b[1] - a[1]) * t]; } },
        { dentro: function (p) { return p[0] <= x1; }, cruza: function (a, b) { var t = (x1 - a[0]) / (b[0] - a[0]); return [x1, a[1] + (b[1] - a[1]) * t]; } },
        { dentro: function (p) { return p[1] >= y0; }, cruza: function (a, b) { var t = (y0 - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, y0]; } },
        { dentro: function (p) { return p[1] <= y1; }, cruza: function (a, b) { var t = (y1 - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, y1]; } }
      ];
      var out = pts.map(function (q) { return [q[0], q[1]]; });
      lados.forEach(function (L) {
        var ent = out; out = [];
        for (var i = 0; i < ent.length; i++) {
          var a = ent[(i - 1 + ent.length) % ent.length], b = ent[i];
          if (L.dentro(b)) { if (!L.dentro(a)) out.push(L.cruza(a, b)); out.push(b); }
          else if (L.dentro(a)) out.push(L.cruza(a, b));
        }
      });
      return out;
    },
    /* distância de um ponto ao primeiro contorno CORTADO numa direção (eixo da tela) —
       a elevação interior acha a parede de frente e as laterais com isto */
    raioAteCorte: function (cortes, p, dir) {
      var best = Infinity, dx = dir[0], dy = dir[1];
      arr(cortes).forEach(function (c) {
        var q = arr(c.pts), n = q.length, lim = c.fechado ? n : n - 1;
        for (var i = 0; i < lim; i++) {
          var a = q[i], b = q[(i + 1) % n], ex = b[0] - a[0], ey = b[1] - a[1], den = dx * ey - dy * ex;
          if (Math.abs(den) < 1e-12) continue;
          var t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den, s = ((a[0] - p[0]) * dy - (a[1] - p[1]) * dx) / den;
          if (t > 1e-6 && s >= -1e-9 && s <= 1 + 1e-9 && t < best) best = t;
        }
      });
      return best;
    },

    /* --------------------------------------------- nomes */
    nomeUnico: function (estado, nome, excetoId, extras) {
      var usados = {};
      Object.keys(obj(estado && estado.vistas)).forEach(function (k) { if (k !== excetoId) usados[txt(estado.vistas[k].nome).toLowerCase()] = 1; });
      arr(extras).forEach(function (n) { usados[txt(n).toLowerCase()] = 1; });
      var base = txt(nome).trim() || "Vista", n = base, i = 1;
      while (usados[n.toLowerCase()]) n = base + " " + (++i);
      return n;
    },
    /* renomear: nome repetido entre vistas é recusado */
    renomear: function (estado, id, nome, extras) {
      var v = obj(estado && estado.vistas)[id], n = txt(nome).trim();
      if (!v) return { ok: false, erro: "Vista não encontrada." };
      if (!n) return { ok: false, erro: "O nome da vista não pode ficar vazio." };
      if (n.length > 120) n = n.slice(0, 120);
      var lc = n.toLowerCase(), rep = Object.keys(estado.vistas).some(function (k) { return k !== id && txt(estado.vistas[k].nome).toLowerCase() === lc; }) ||
        arr(extras).some(function (x) { return txt(x).toLowerCase() === lc; });
      if (rep) return { ok: false, erro: "Já existe uma vista chamada “" + n + "”. Os nomes das vistas não se repetem." };
      v.nome = n;
      return { ok: true, nome: n };
    },
    /* duplicar: mesmo tipo e parâmetros, nome "… Cópia 1" */
    duplicar: function (estado, origem, novoId, extras) {
      var o = this.normVista(clone(origem));
      o.id = novoId;
      var base = txt(origem.nome) || TIPOS[o.tipo], n = 1, nome = base + " Cópia " + n;
      var usados = {}; Object.keys(obj(estado.vistas)).forEach(function (k) { usados[txt(estado.vistas[k].nome).toLowerCase()] = 1; });
      arr(extras).forEach(function (x) { usados[txt(x).toLowerCase()] = 1; });
      while (usados[nome.toLowerCase()]) nome = base + " Cópia " + (++n);
      o.nome = nome;
      if (o.tipo === "corte") o.marca = null;
      return o;
    },
    novoId: function () { return "d2v-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36); },

    /* --------------------------------------------- PLANTA DE QUALQUER NÍVEL (puro)
       Vista › Criar › Planta… e o clique direito num nível: o TIPO escolhe o
       tipo de vista e o modelo de vista RA que vem marcado (dá para trocar ou
       tirar). A fundação é uma planta estrutural com o modelo de fundação. */
    TIPOS_PLANTA: [
      { id: "planta", rotulo: "Planta de piso", tipo: "planta", modelo: "ra-planta-arq", nome: "Planta de piso" },
      { id: "estrutural", rotulo: "Planta estrutural (fôrma)", tipo: "estrutural", modelo: "ra-planta-estrutural", nome: "Planta estrutural" },
      { id: "forro", rotulo: "Planta de forro", tipo: "forro", modelo: "ra-planta-forro", nome: "Planta de forro" },
      { id: "fundacao", rotulo: "Planta de fundação", tipo: "estrutural", modelo: "ra-planta-fundacao", nome: "Planta de fundação" },
      /* PLANTA DE COBERTURA (Telhado paramétrico): a planta do nível mais alto olhando o telhado de cima — a faixa vai pelo topo do modelo */
      { id: "cobertura", rotulo: "Planta de cobertura", tipo: "planta", modelo: "ra-planta-cobertura", nome: "Planta de cobertura" }
    ].concat((VD() ? VD().KITS : []).filter(function (k) { return k.tipo === "planta"; }).map(function (k) { return { id: k.id, rotulo: k.nome, tipo: "planta", modelo: k.modelo, nome: k.nome }; })),   /* PLANTAS POR DISCIPLINA */
    MARCA_NIVEL: "{nível}",
    tipoPlanta: function (id) { return this.TIPOS_PLANTA.filter(function (t) { return t.id === id; })[0] || null; },
    /* o tipo da lista que uma vista é (a fundação se reconhece pelo modelo) */
    tipoPlantaDe: function (v) {
      v = obj(v);
      if (v.tipo === "estrutural" && v.modeloId === "ra-planta-fundacao") return "fundacao";
      if (v.tipo === "planta" && v.modeloId === "ra-planta-cobertura") return "cobertura";
      if (v.tipo === "planta" && v.modeloId && VD()) { var kd = VD().kitDaVista("", v); if (kd) return kd; }
      return PLANTAS[v.tipo] ? v.tipo : null;
    },
    nomePlanta: function (molde, nivelNome) {
      var m = txt(molde).trim() || "Planta";
      return m.indexOf(this.MARCA_NIVEL) >= 0 ? m.split(this.MARCA_NIVEL).join(txt(nivelNome)) : m;
    },
    /* o que o diálogo vai criar: uma vista por nível marcado, nome sem repetir
       ("(2)", "(3)"…) e a vista IGUAL que já existe (mesmo tipo, nível e modelo)
       apontada — o diálogo avisa, não recusa.
       p = { niveis: [{id, nome}], nivelIds: [...], tipoId, modeloId (""/null =
       nenhum; undefined = o RA do tipo), escala, nome (molde com {nível}) } */
    planejarPlantas: function (estado, p, extras) {
      p = obj(p);
      var self = this, tp = this.tipoPlanta(p.tipoId);
      if (!tp) return { ok: false, erro: "Escolha o tipo de planta." };
      var marcados = {}; arr(p.nivelIds).forEach(function (i) { marcados[String(i)] = 1; });
      var NV = arr(p.niveis).filter(function (n) { return n && marcados[String(n.id)]; });
      if (!NV.length) return { ok: false, erro: "Marque pelo menos um nível." };
      var modeloId = p.modeloId === undefined ? tp.modelo : (p.modeloId ? txt(p.modeloId) : null);
      if (modeloId && !this.modelo(estado, modeloId)) return { ok: false, erro: "Modelo de vista não encontrado." };
      var mo = modeloId ? this.modelo(estado, modeloId) : null;
      var escala = Math.max(1, Math.round(num(p.escala, 50)));
      if (mo && mo.campos && mo.campos.escala && mo.valores && mo.valores.escala) escala = mo.valores.escala;
      var usados = {};
      Object.keys(obj(estado && estado.vistas)).forEach(function (k) { usados[txt(estado.vistas[k].nome).toLowerCase()] = 1; });
      arr(extras).forEach(function (n) { usados[txt(n).toLowerCase()] = 1; });
      var molde = txt(p.nome).trim() || (tp.nome + " — " + this.MARCA_NIVEL);
      var itens = NV.map(function (n) {
        var base = self.nomePlanta(molde, n.nome).slice(0, 110), nome = base, k = 1;
        while (usados[nome.toLowerCase()]) nome = base + " (" + (++k) + ")";
        usados[nome.toLowerCase()] = 1;
        var igual = null;
        Object.keys(obj(estado && estado.vistas)).forEach(function (q) {
          var w = estado.vistas[q];
          if (!igual && w && w.tipo === tp.tipo && String(w.nivelId) === String(n.id) && (w.modeloId || null) === modeloId) igual = w.nome;
        });
        return { nivelId: String(n.id), nivelNome: n.nome, tipo: tp.tipo, tipoId: tp.id, modeloId: modeloId, escala: escala, nome: nome, repetida: nome !== base, igual: igual };
      });
      return { ok: true, itens: itens, tipo: tp, modeloId: modeloId, escala: escala };
    },
    /* Propriedades › Tipo de vista. O modelo RA do tipo antigo vira o do novo
       (modelo do usuário ou <Nenhum> ficam); a faixa volta ao padrão só quando
       passa de/para forro (o forro olha para cima: os planos são outros); o
       nome automático ("Planta de piso — X") acompanha. */
    trocarTipoPlanta: function (estado, id, tipoId, extras) {
      var v = obj(estado && estado.vistas)[id], tp = this.tipoPlanta(tipoId);
      if (!v || !PLANTAS[v.tipo]) return { ok: false, erro: "Só as plantas trocam de tipo." };
      if (!tp) return { ok: false, erro: "Tipo de planta desconhecido." };
      var antigo = this.tipoPlanta(this.tipoPlantaDe(v));
      if (antigo && antigo.id === tp.id) return { ok: true, msg: "A vista já é " + tp.rotulo + "." };
      if ((v.tipo === "forro") !== (tp.tipo === "forro")) v.faixa = clone(FAIXA_PADRAO[tp.tipo]);
      if (v.modeloId && antigo && v.modeloId === antigo.modelo) v.modeloId = tp.modelo;
      else if (tp.id === "fundacao" || (VD() && tp.tipo === "planta" && VD().kit(tp.id))) v.modeloId = tp.modelo;   /* a fundação É o modelo de fundação; a planta de uma disciplina É o modelo dela */
      v.tipo = tp.tipo; delete v.convencao;
      v.disciplina = tp.tipo === "estrutural" ? "estrutural" : "arquitetura";
      /* o nome automático de QUALQUER tipo de planta ("Planta de fundação — X") troca o prefixo */
      var auto = this.TIPOS_PLANTA.concat([{ nome: "Planta baixa" }]).filter(function (t) { return txt(v.nome).indexOf(t.nome + " — ") === 0; })[0];
      if (auto) {
        var novo = tp.nome + txt(v.nome).slice(auto.nome.length), r = this.renomear(estado, id, novo, extras);
        if (!r.ok) this.renomear(estado, id, this.nomeUnico(estado, novo, id, extras), extras);
      }
      return { ok: true, msg: "A vista agora é " + tp.rotulo + (v.modeloId ? ", com o modelo de vista “" + ((this.modelo(estado, v.modeloId) || {}).nome || v.modeloId) + "”" : "") + "." };
    },
    /* Propriedades › Nível associado: a planta passa a cortar outro nível (o nome automático acompanha) */
    trocarNivelPlanta: function (estado, id, nivelId, niveis, extras) {
      var v = obj(estado && estado.vistas)[id];
      if (!v || !PLANTAS[v.tipo]) return { ok: false, erro: "Só as plantas têm nível associado." };
      var L = arr(niveis), novo = L.filter(function (n) { return String(n.id) === String(nivelId); })[0];
      if (!novo) return { ok: false, erro: "Nível não encontrado." };
      var velho = L.filter(function (n) { return String(n.id) === String(v.nivelId); })[0];
      v.nivelId = String(novo.id);
      var suf = velho ? " — " + velho.nome : null, nm = txt(v.nome);
      if (suf && nm.length > suf.length && nm.slice(-suf.length) === suf) {
        var alvo = nm.slice(0, -suf.length) + " — " + novo.nome, r = this.renomear(estado, id, alvo, extras);
        if (!r.ok) this.renomear(estado, id, this.nomeUnico(estado, alvo, id, extras), extras);
      }
      return { ok: true, msg: "A planta agora corta o " + novo.nome + "." };
    },

    /* --------------------------------------------- Navegador (puro) */
    /* itens = [{ id, tipo, nome, disciplina, nivel, interior }] → nós por organização */
    GRUPOS: [
      { id: "g-plantas", tipos: { planta: 1 }, rotulo: "Plantas de piso", icone: "planta" },
      { id: "g-arquitetura", kit: "arquitetura", tipos: {}, rotulo: "Plantas de arquitetura", icone: "planta" },
      { id: "g-cd", kit: "cd", tipos: {}, rotulo: "Plantas de construir e demolir", icone: "construirDemolir" },
      { id: "g-forros", tipos: { forro: 1 }, rotulo: "Plantas de forro", icone: "planta" },
      { id: "g-estruturais", tipos: { estrutural: 1 }, rotulo: "Plantas estruturais", icone: "estrutura" },
      { id: "g-metalica", kit: "metalica", tipos: {}, rotulo: "Plantas de estrutura metálica", icone: "guindaste" },
      { id: "g-madeira", kit: "madeira", tipos: {}, rotulo: "Plantas de estrutura de madeira", icone: "estrutura" },
      { id: "g-hidro", kit: "hidro", tipos: {}, rotulo: "Plantas hidrossanitárias", icone: "link" },
      { id: "g-eletrica", kit: "eletrica", tipos: {}, rotulo: "Plantas elétricas", icone: "vento" },
      { id: "g-clima", kit: "clima", tipos: {}, rotulo: "Plantas de climatização", icone: "vento" },
      { id: "g-elevacoes", tipos: { elevacao: 1 }, so: "exterior", rotulo: "Elevações (Elevação da construção)", icone: "casa" },
      { id: "g-elevacoes-int", tipos: { elevacao: 1 }, so: "interior", rotulo: "Elevações (Elevação interior)", icone: "casa" },
      { id: "g-cortes", tipos: { corte: 1 }, rotulo: "Cortes (Corte da construção)", icone: "corte" },
      { id: "g-detalhes", tipos: { chamada: 1 }, rotulo: "Vistas de detalhe (Detalhe)", icone: "alvo" },
      { id: "g-desenhos", tipos: { desenho: 1 }, rotulo: "Vistas de desenho (Detalhe)", icone: "regua" }
    ],
    arvoreVistas: function (itens, org) {
      var self = this;
      function cmp(a, b) { try { return txt(a.nome).localeCompare(txt(b.nome), "pt-BR", { numeric: true, sensitivity: "base" }); } catch (e) { return a.nome < b.nome ? -1 : 1; } }
      function ponto(it) { var Dc = global.BimDisciplinas; return Dc && Dc.pontoVista ? Dc.pontoVista(it) : ""; }
      function folha(it) {
        var no = { id: "d2:" + it.id, rotulo: it.nome, icone: it.icone || "planta", vistaId: it.id }, pt = ponto(it);
        if (pt) no.disc = pt;   /* o ponto de cor da disciplina, o mesmo da aba da fita */
        if (it.tipo === "planta" || it.tipo === "corte") no.arrastar = it.id;   /* P8: planta e corte vão para a folha arrastando (js/bimfolhaui.js) */
        if (it.nivelId != null && PLANTAS[it.tipo]) no.nivelId = it.nivelId;   /* S8: o clique direito da planta (copiar o nível, criar planta) */
        return no;
      }
      function grupos(lista, prefixo) {
        var out = [];
        self.GRUPOS.forEach(function (g) {
          /* PLANTAS POR DISCIPLINA: a planta de um kit vai para o grupo dele (forro e estrutural ficam no grupo do tipo) */
          var fs = lista.filter(function (it) { if (it.detalhe) return g.id === "g-detalhes"; return (it.kit && it.tipo === "planta" ? g.kit === it.kit : !g.kit && g.tipos[it.tipo]) && (!g.so || (g.so === "interior") === !!it.interior); }).sort(cmp);
          if (!fs.length) return;
          var filhos;
          if (org === "nivel" && (g.kit || g.tipos.planta || g.tipos.forro || g.tipos.estrutural)) {
            var porN = {}, ordemN = [];
            fs.forEach(function (it) { var n = it.nivel || "Sem nível"; if (!porN[n]) { porN[n] = []; ordemN.push(n); } porN[n].push(it); });
            filhos = ordemN.map(function (n) { return { id: prefixo + g.id + ":" + n, rotulo: n, icone: "niveis", n: porN[n].length, filhos: porN[n].map(folha) }; });
          } else filhos = fs.map(folha);
          var nog = { id: prefixo + g.id, rotulo: g.rotulo, icone: g.icone, n: fs.length, filhos: filhos };
          var pg = ponto(fs[0]); if (pg && fs.every(function (it) { return ponto(it) === pg; })) nog.disc = pg;
          if (g.kit || (fs.length && fs.every(function (it) { return it.auto; }))) nog.aberto = false;   /* as que o sistema pôs entram recolhidas: o Navegador não vira uma lista sem fim */
          out.push(nog);
        });
        return out;
      }
      if (org === "disciplina") {
        var porD = {}, ordem = [];
        itens.forEach(function (it) { var d = DISCIPLINAS[it.disciplina] ? it.disciplina : "arquitetura"; if (!porD[d]) { porD[d] = []; ordem.push(d); } porD[d].push(it); });
        ordem.sort(function (a, b) { return Object.keys(DISCIPLINAS).indexOf(a) - Object.keys(DISCIPLINAS).indexOf(b); });
        return ordem.map(function (d) { return { id: "disc:" + d, rotulo: DISCIPLINAS[d], icone: "pasta", disc: ponto({ disciplina: d }), n: porD[d].length, filhos: grupos(porD[d], d + ":") }; });
      }
      return grupos(itens, "");
    },

    /* ============================================================ ESTADO (por obra) */
    _obra: "geral", _local: null, _normDe: null, _G: null,
    configurar: function (cfg) {
      cfg = cfg || {};
      if (cfg.obraKey && String(cfg.obraKey) !== this._obra) { this._obra = String(cfg.obraKey); this._local = null; }
      if (cfg.G) this._G = cfg.G;
      if (typeof cfg.conjuntos === "function") this._conjuntos = cfg.conjuntos;
      if (typeof cfg.elementos === "function") this._elementos = cfg.elementos;
    },
    _chave: function () { return CHAVE + this._obra; },
    /* O estado mora DENTRO do estado das vistas 2D (Bim2D.estado().p6, chave
       `orcapro:bim:desenho2d:<obra>`): vai junto no arquivo da obra (.opbim) e no
       template sem mexer em quem salva. Sem o Bim2D (teste puro), chave própria. */
    _norm: function (e) {
      e = obj(e);
      if (!(num(e.v, 0) >= PENAS_V)) {
        e = assign({}, e);
        ["vistas", "modelos", "estilosObj"].forEach(function (a) { var m = {}; Object.keys(obj(e[a])).forEach(function (k) { m[k] = chaveComPenaNova(a, e[a][k]); }); e[a] = m; });
      }
      var o = { v: PENAS_V, vistas: {}, modelos: {}, estilosObj: {}, vg3d: {}, seq: obj(e.seq) }, self = this;
      /* V/G DA VISTA 3D (js/bimvg3d.js): só a da {3D} principal ("3d") fica gravada — o id de uma aba 3D ("v1") não é estável entre sessões */
      try { var v3 = V3(), e3 = v3 ? v3.normEntrada(obj(e.vg3d)["3d"]) : null; if (e3) o.vg3d["3d"] = e3; } catch (eV3) { /* sem o motor: nada a guardar */ }
      var vis = normVisual(obj(e.visual).obra); if (vis) o.visual = { obra: vis };   /* MODELO DE VISTA PRONTO do projeto (js/bimvisual.js) */
      Object.keys(obj(e.estilosObj)).forEach(function (k) { var q = self.normEstiloObj(e.estilosObj[k]); if (q && /^[A-Za-z0-9_]+(\/[^\/]{1,60})?$/.test(k)) o.estilosObj[k] = q; });
      Object.keys(obj(e.vistas)).forEach(function (k) { o.vistas[k] = self.normVista(assign({}, e.vistas[k], { id: k })); });
      Object.keys(obj(e.modelos)).forEach(function (k) { if (!MODELOS_RA[k]) o.modelos[k] = self.normModelo(assign({}, e.modelos[k], { id: k })); });
      var Dv = VD(); if (Dv) { o.auto = Dv.normAuto(e.auto); Dv.ligarGravar(o); }   /* PLANTAS POR DISCIPLINA: o que se grava sai sem as automáticas que ninguém mexeu */
      return o;
    },
    /* PLANTAS POR DISCIPLINA (js/bimvistasdisc.js): põe no estado as vistas automáticas dos níveis DECLARADOS da obra. Chamado ao ler o estado e a cada
       montagem do Navegador (nível criado, renomeado ou apagado). Não grava nada e não marca o projeto como alterado. */
    _completando: false,
    completarAuto: function (p6) {
      var D = VD(), P = P2(); if (!D || !P || this._completando || !this.ativo()) return null;
      var L = []; try { L = P._cfg && P._cfg.niveis ? arr(P._cfg.niveis()) : []; } catch (e) { L = []; }
      if (!L.length) return null;
      var self = this, p = p6 || this.estado(), raiz = P.estado();
      this._completando = true;
      try {
        return D.completar(p, L, function (v) { return self.normVista(v); }, {
          escalaDe: function (nid) { var id = D.idNativa(nid), v = p.vistas[id], s = obj(raiz && raiz.estilos)[id]; return (v && v.escala) || (s && s.escala) || 0; },
          nomes: L.map(function (n) { return "Planta baixa — " + n.nome; })
        });
      } catch (eC) { return null; } finally { this._completando = false; }
    },
    estado: function () {
      var P = P2(), raiz;
      if (P && P.estado) raiz = P.estado();
      else {
        if (!this._local) { var e = null; try { e = JSON.parse((global.localStorage && global.localStorage.getItem(this._chave())) || "null"); } catch (x) { e = null; } this._local = { p6: e }; }
        raiz = this._local;
      }
      if (!raiz.p6 || raiz.p6 !== this._normDe) { raiz.p6 = this._norm(raiz.p6); this._normDe = raiz.p6; this.completarAuto(raiz.p6); }
      return raiz.p6;
    },
    gravar: function () {
      var P = P2();
      if (P && P._gravar) { this.estado(); P._gravar(); return true; }
      try { if (global.localStorage) global.localStorage.setItem(this._chave(), JSON.stringify(this.estado())); return true; }
      catch (x) { toast("Não consegui guardar as vistas neste aparelho (armazenamento cheio).", "erro"); return false; }
    },
    /* a vista-objeto de um id do Bim2D: as nativas (d2p-/d2c-) ganham o objeto na 1ª vez */
    vistaObj: function (id, d) {
      var e = this.estado(), v = e.vistas[id];
      if (v) return v;
      if (!/^d2[pc]-/.test(txt(id))) return null;
      var tipo = /^d2p-/.test(id) ? "planta" : "corte", P = P2(), st = null;
      try { st = P && P.estado ? P.estado().estilos[id] : null; } catch (e1) { st = null; }
      v = this.normVista(assign(this.vistaPadrao(tipo), { id: id, nome: "", nivelId: d && d.nivel ? d.nivel.id : null, faixa: null }, st && st.escala ? { escala: st.escala } : {}));
      e.vistas[id] = v;
      return v;
    },
    _nomesNativos: function () {
      var P = P2(), out = [];
      try { if (P) { P.niveis().forEach(function (n) { out.push("Planta baixa — " + n.nome); }); P.cortes().forEach(function (c) { out.push("Corte " + c.letra); }); } } catch (e) {}
      return out;
    },

    /* ============================================================ TELA */
    ativo: function () { try { return !!(global.BimPrevia && global.BimPrevia.modelador() && D2() && P2()); } catch (e) { return false; } },

    /* --- ganchos do js/bim2dui.js ----------------------------------- */
    /* Bim2D.def: o nome dado pelo usuário vale (renomear) */
    nomear: function (id, d) {
      if (!d) return d;
      var v = this.estado().vistas[id];
      if (v && v.nome) d.nome = v.nome;
      return d;
    },
    /* Bim2D.estilo: escala da vista (ou do modelo ligado) manda no desenho */
    sobreporEstilo: function (id, e) {
      var v = this.estado().vistas[id], Ev = EV();
      /* ⚠ a planta nativa que ninguém abriu como objeto (e a vista sem estilo gravado) mantém o desenho ANTERIOR, sem camadas e sem a etiqueta nova, até a pessoa escolher um
         estilo no seletor da barra de status (revisão 20/12/2026: antes recebia "arq" na hora e o desenho de projetos antigos mudava). */
      if (!v) return e;
      var ef = this.efetivo(v, this.estado());
      e.escala = ef.escala;
      if (Ev) { var sv = txt(ef.estilo) ? Ev.paraDesenho(ef) : ""; if (sv) e.estiloVista = sv; else delete e.estiloVista; if (txt(ef.estilo)) e.estiloEscolhido = true; else delete e.estiloEscolhido; }   /* ESTILO DA VISTA: cota vermelha, parede só com linha de camada, etiqueta do ambiente, paginação em cinza (js/desenho2d.js ESTILOS_VISTA) */
      if (ef.convencao && PLANTAS[v.tipo]) { e.convencao = ef.convencao; delete e.corCotas; /* cota vermelha em cima de parede a construir (vermelha) não se lê: a cota volta à tinta da vista */ }   /* CONSTRUIR E DEMOLIR: a convenção da vista (ou do modelo ligado) */
      if (v.tipo === "desenho") { e.cotas = false; e.niveis = false; e.marcasCorte = false; }
      if (obj(ef.anot).cotas === false) e.cotas = false;
      if (obj(ef.anot).niveis === false) e.niveis = false;
      return e;
    },
    /* ============================================================ MODELO DE VISTA PRONTO (29/12/2026, js/bimvisual.js)
       Uma escolha para o PROJETO vale na planta, no corte, na fachada, no 3D e na folha; uma vista pode ter a dela (v.visual) ou nenhuma ("nenhum"). A dependente segue a mãe.
       Diz só a CARA do desenho: escala, disciplina, V/G e o que aparece continuam sendo os da vista. */
    /* o que vale na vista: { id, cotas: true | false | undefined } ou null. Sem id = o do projeto (o 3D) */
    visualDe: function (id, soProjeto) {
      var e = this.estado(), ob = obj(obj(e.visual).obra), v = id != null ? e.vistas[id] : null, q, d;
      if (v && v.depId && e.vistas[v.depId]) v = e.vistas[v.depId];
      q = v && !soProjeto && v.visual; if (q) return this._visualOk(q, ob);   /* soProjeto: o que ela teria sem a escolha própria */
      d = v ? this._discEscolhida(v, e) : "";   /* "" = Coordenação, ou a vista que segue a fita: vale o último escolhido, como no 3D. ⚠ Não pergunta à fita: o PDF não pode mudar porque a fita mudou */
      return d && d !== "coordenacao" ? this.visualDaDisciplina(d) : this._visualOk(ob.id, ob);
    },
    _visualOk: function (q, ob) { var B = BVis(); return q && q !== "nenhum" && B && B.existe(q) ? { id: q, cotas: ob.cotas === "sim" ? true : ob.cotas === "nao" ? false : undefined } : null; },
    /* o modelo de uma disciplina no projeto: o dela, senão o geral. O de instalação nunca serve a outra disciplina */
    visualDaDisciplina: function (d) {
      var ob = obj(obj(this.estado().visual).obra), B = BVis(), geral = B && ob.id && !B.disciplina(ob.id) ? ob.id : ob.geral;
      return this._visualOk(ob[d === "hidraulica" || d === "eletrica" ? d : ""] || geral, ob);
    },
    /* a disciplina que alguém ESCOLHEU para a vista (nas Propriedades ou pelo modelo de vista ligado); "" = ninguém */
    _discEscolhida: function (v, e) { var m = v.modeloId ? this.modelo(e, v.modeloId) : null; if (m && obj(m.campos).disciplina && obj(m.valores).disciplina) return m.valores.disciplina; return v.discExp === true ? txt(v.disciplina) : ""; },
    /* Bim2D.estilo: por último, em cima do que a vista já resolveu. ⚠ Devolve CÓPIA e só põe três campos: quem os troca por cor, cota e parede é o js/desenho2d.js normEstilo, e a gravação os tira */
    vestirVisual: function (id, est) {
      var q = this.visualDe(id), v = this.estado().vistas[id], tp = v ? v.tipo : /^d2[ce]-/.test(txt(id)) ? "corte" : "planta";
      /* o DETALHE (js/detalhecorte.js) fica no padrão dele: é a prancha de execução do hidro, com cor de sistema e camada de parede próprias; a vista de desenho é o que a pessoa riscou */
      if (!q || tp === "desenho" || (v && v.detalhe)) return est;
      var o = assign({}, est); delete o.visualTudo; o.visual = q.id; o.visualTipo = tp === "elevacao" || /^d2e-/.test(txt(id)) ? "elevacao" : tp === "corte" ? "corte" : "planta"; if (q.cotas !== undefined) o.visualCotas = q.cotas; if (this.realceNaTela(id)) o.visualTudo = true;   /* ⚠ apagado acima antes: o estilo guardado com o destaque ligado não pode levar isso à folha */
      return o;
    },
    /* escolher: idVista null = o projeto inteiro (e as vistas que tinham um modelo só delas voltam a seguir o projeto); modelo "" = nenhum.
       disc = "hidraulica" | "eletrica" | "geral" com modelo "": tira só o modelo daquela parte (a instalação volta a usar o da arquitetura) */
    escolherVisual: function (modelo, idVista, disc) {
      var B = BVis(), e = this.estado(), self = this, nomeM = B ? B.nome(modelo) : ""; if (!B || (modelo && !B.existe(modelo))) return false;
      if (idVista) {
        var P = P2(), v = this.vistaObj(idVista, P && P.def ? P.def(idVista) : null); if (!v) return false;
        if (v.depId && e.vistas[v.depId]) { idVista = v.depId; v = e.vistas[idVista]; }
        this.mutar("Modelo de vista: " + nomeM, [{ a: "vistas", k: idVista }], function () { var ob = obj(obj(e.visual).obra); if (modelo && modelo !== ob.id) v.visual = modelo; else if (!modelo && ob.id) v.visual = "nenhum"; else delete v.visual; });
      } else {
        var dN = modelo ? B.disciplina(modelo) : disc && disc !== "geral" ? disc : "", com = Object.keys(e.vistas).filter(function (k) { var de; if (!e.vistas[k].visual) return false; if (!dN) return true; de = self._discEscolhida(e.vistas[k], e); return !de || de === "coordenacao" || de === dN; }).slice(0, 190);   /* o modelo da elétrica não mexe na vista de arquitetura que tem o dela */
        this.mutar("Modelo de vista: " + nomeM, [{ a: "visual", k: "obra" }].concat(com.map(function (k) { return { a: "vistas", k: k }; })), function () {
          if (!e.visual) e.visual = {};
          var ant = obj(e.visual.obra), geral = ant.id && !B.disciplina(ant.id) ? ant.id : ant.geral, q = modelo || disc ? { id: modelo, geral: geral, hidraulica: ant.hidraulica, eletrica: ant.eletrica, cotas: ant.cotas } : {}, n;
          if (!modelo && disc) { delete q[disc]; q.id = ant.id && (B.disciplina(ant.id) || "geral") !== disc ? ant.id : q.geral || ""; }
          n = normVisual(q); if (n) e.visual.obra = n; else delete e.visual.obra;
          com.forEach(function (k) { delete e.vistas[k].visual; });
        });
      }
      if (modelo) try { if (global.BimFocoUI && global.BimFocoUI.modeloEscolhido) global.BimFocoUI.modeloEscolhido(); } catch (eRl) { /* sem a caixa "Destacar" */ }
      var dM = modelo ? B.disciplina(modelo) : disc && disc !== "geral" ? disc : "";
      this._visualMudou(); status("Modelo de vista: " + nomeM + (idVista ? " (só nesta vista)" : dM ? " no 3D, na coordenação, nas vistas e nas folhas de " + (dM === "eletrica" ? "elétrica" : "hidrossanitário") : " no projeto inteiro") + ". Folha já gerada em imagem muda quando for gerada de novo. Ctrl+Z desfaz."); return true;
    },
    /* mostrar ou esconder cotas e níveis no modelo escolhido ("" = como o modelo pede) */
    cotasVisual: function (v) {
      var e = this.estado(); if (!obj(e.visual).obra) return false;
      this.mutar("Cotas e níveis do modelo de vista", [{ a: "visual", k: "obra" }], function () { var n = assign({}, e.visual.obra); if (v === "sim" || v === "nao") n.cotas = v; else delete n.cotas; e.visual.obra = n; });
      this._visualMudou(); return true;
    },
    _visualMudou: function () { try { if (global.BimFocoUI && global.BimFocoUI._pintarCaixa) global.BimFocoUI._pintarCaixa(); } catch (eCx) { /* sem a caixa "Destacar" */ } this._redesenharAbertas(true); try { if (global.BimVisualUI && global.BimVisualUI.aplicar3d) global.BimVisualUI.aplicar3d(); } catch (e3) { /* sem o 3D: a planta já mudou */ } try { if (global.BimFolhaUI && global.BimFolhaUI.visualMudou) global.BimFolhaUI.visualMudou(); } catch (e4) { /* sem folha aberta */ } },
    /* função de filtro (V/G por filtro): uid → id do conjunto que manda nele */
    _filtroDe: function (ef) {
      var ids = Object.keys(obj(ef.filtros)); if (!ids.length || (!this._conjuntos && !global.BimInstPadrao)) return null;
      var mapa = {}, conj = [];
      try { conj = this._conjuntos ? arr(this._conjuntos()) : []; } catch (e) { conj = []; }
      /* PADRÃO DE APRESENTAÇÃO DE INSTALAÇÕES (js/biminstpadrao.js): os filtros por sistema que os modelos de vista de
         instalações citam são conjuntos de busca do padrão (regra = dado), somados aos da obra */
      try { if (global.BimInstPadrao && global.BimInstPadrao.conjuntos) conj = conj.concat(global.BimInstPadrao.conjuntos()); } catch (eP) { /* sem padrão */ }
      var els = []; try { els = this._elementos ? arr(this._elementos()) : []; } catch (e2) { els = []; }
      var BS = global.BimSet;
      ids.forEach(function (fid) {
        var c = conj.filter(function (x) { return x && x.id === fid; })[0]; if (!c || !BS || !BS.resolver) return;
        var r = null; try { r = BS.resolver(c, els); } catch (e3) { r = null; }
        var ch = {}; arr(r && r.chaves).forEach(function (k) { ch[k] = 1; });
        els.forEach(function (el) { if (el && ch[el.chave] && el.uid && !mapa[el.uid]) mapa[el.uid] = fid; });
      });
      return function (uid) { return mapa[uid] || null; };
    },
    /* o que o BIM.vista2d recebe a mais nesta vista (V/G, etiqueta, estilo visual) */
    defExtracao: function (id) {
      var v = this.estado().vistas[id] || this.vistaPadrao(/^d2c-/.test(txt(id)) ? "corte" : "planta");
      var ef = this._efTela(this.efetivo(v, this.estado())), D = this.dados();
      /* nivelInst: o NÍVEL DE DETALHE da vista vale para as instalações (js/biminstnivel.js: Baixo/Médio = unifilar) */
      return { p6Tag: true, p6Ocultar: this.ocultador(ef, D.estilos, this._filtroDe(ef)), p6Aramado: ef.estiloVisual === "aramado", nivelInst: ef.nivelDetalhe, escalaInst: ef.escala };
    },
    /* A VISTA QUE NINGUÉM ABRIU ainda não tem registro. ⚠ Com um modelo de vista pronto na obra ela também é desenho de arquitetura: o Corte A posto direto na folha saía com o eletroduto e o
       tubo por cima, e o Corte B, que já tinha sido aberto, saía limpo.
       ⚠ Sem modelo ela segue a FITA, como a que tem registro: a planta aberta pela 1ª vez em Coordenação era desenhada como de arquitetura e nascia SEM os tubos, até o próximo redesenho */
    _semRegistro: function (id) {
      var e = this.estado(), vz = obj(obj(e.visual).obra).id;
      if (!vz || !BVis() || !BVis().existe(vz)) return this.efetivo(this.vistaPadrao("planta"), e);
      return this.efetivo(this.vistaPadrao(/^d2c-/.test(txt(id)) ? "corte" : "planta"), e);
    },
    /* DISCIPLINA DA VISTA NA FOLHA (17/11/2026): a disciplina que a pessoa ESCOLHEU para a vista (campo das Propriedades, fita ou modelo de vista) e que não é Coordenação;
       "" = a vista é de Coordenação (ou segue a fita, que a folha não lê: um PDF não pode mudar porque a fita mudou). É o que decide se a folha sai com o meio-tom das
       outras disciplinas MESMO sem a prévia P6 (js/bimfolhaui.js desenho). Coordenação = o desenho de sempre, byte a byte. */
    disciplinaDaFolha: function (id) {
      var F = global.BimFoco; if (!F || !F.daVista) return "";
      var v = null; try { v = this.estado().vistas[id] || null; } catch (e0) { v = null; }
      var ef = v ? this.efetivo(v, this.estado()) : this._semRegistro(id), exp = ef.discExp === true || !!(ef.travados && ef.travados.disciplina);
      if (!exp || !ef.disciplina || F.daVista(ef.disciplina) === "coordenacao") return "";
      return ef.disciplina;
    },
    /* INSTALAÇÕES NO MEIO-TOM (17/11/2026): o traço de tubo/eletroduto (dados.inst.linhas, camada de instalação do Bim2D) é da disciplina do SISTEMA que o gerou
       (elétrica → eletrica; ar, frigorígeno e dreno → climatizacao; o resto, água/esgoto/pluvial/incêndio → hidrossanitario). Devolve fn(sistema) → true quando
       esse traço é de OUTRA disciplina que a da vista; null = a vista não filtra (Coordenação): nada é marcado e o desenho é o de sempre.
       `soExplicita`: a folha só vale a disciplina ESCOLHIDA (a tela segue a fita, como o resto do desenho). */
    fundoDeSistema: function (id, soExplicita, regra) {
      var F = global.BimFoco; if (!F || !F.fundoNaVista) return null;
      var v = null; try { v = this.estado().vistas[id] || null; } catch (e0) { v = null; }
      var ef = v ? this.efetivo(v, this.estado()) : this._semRegistro(id);
      if (soExplicita && !(ef.discExp === true || (ef.travados && ef.travados.disciplina))) return null;
      var rl = soExplicita ? null : this.realceNaTela(id);
      var vd = rl || ef.disciplina; if (!vd || F.daVista(vd) === "coordenacao") return null;
      if (ef.detalhe && !rl && (regra || "fundoNaVista") === "fundoNaVista") return null;
      if (regra === "ocultaNaVista" && this._foraDaArq(ef, rl)) return function () { return true; };   /* vista de arquitetura: nenhum traço de instalação */
      if (rl && regra === "ocultaNaVista") return null;
      var fn = F[regra || "fundoNaVista"]; if (!fn) return null;
      if (regra === "ocultaNaVista" && !(F.OCULTA_EM && F.OCULTA_EM[F.daVista(vd)])) return null;
      return function (sis) {
        var s = txt(sis), disc = s === "eletrica" ? "eletrica" : (s === "ar" || s === "frigorigeno" || s === "dreno" ? "climatizacao" : "hidrossanitario");
        return fn(vd, "", disc);
      };
    },
    /* INSTALAÇÃO DE FUNDO na tela (js/bimgrafico.js): a vista de Coordenação que segue a fita */
    instLeve: function (id) {
      var F = global.BimFoco, G = global.BimGrafico; if (!F || !F.daVista || !G || this.realceNaTela(id)) return false;   /* com a caixa "Destacar" em uso é ela que diz o que fica claro */
      var v = null; try { v = this.estado().vistas[id] || null; } catch (e0) { v = null; }
      return G.instLeve(this.efetivo(v || this.vistaPadrao("planta"), this.estado()), F.daVista);
    },
    /* DISCIPLINA QUE SOME NA CAMADA DE INSTALAÇÃO (29/11/2026): fn(sistema) → true quando o traço/símbolo/rótulo desse sistema SAI do desenho desta vista
       (vista Hidráulica: eletroduto, caixa elétrica, "S a" do interruptor e "C14·a" do circuito). null = nada sai. `soExplicita` como no fundoDeSistema. */
    ocultaDeSistema: function (id, soExplicita) { return this.fundoDeSistema(id, soExplicita, "ocultaNaVista"); },
    /* depois de extrair: classifica por categoria e aplica a região de recorte */
    posExtracao: function (id, r, recorteExtra) {
      if (!r || !r.ok) return r;
      var v = this.estado().vistas[id], ef = v ? this._efTela(this.efetivo(v, this.estado())) : this._semRegistro(id), D = this.dados();
      r.p6Estilos = this.classificar(r, ef, D.estilos, this._filtroDe(ef));
      /* NÍVEL DE DETALHE ALTO (17/11/2026): a imagem da cena das instalações (instImagens) é raster, não passa pelo meio-tom das chaves: a de uma peça de OUTRA disciplina
         que a da vista leva `fundo` e sai esmaecida (js/desenho2d.js svgInstImagens). Vista de Coordenação: nada muda. */
      try {
        var dFund = this._fundoDeDisciplina(ef), dOcI = dFund ? this._ocultaDeDisciplina(ef) : null;
        if (dFund && arr(r.instImagens).length) {
          var tipoDe = {};
          arr(r.linhasUd).forEach(function (ud, i) { if (ud && ud.u != null && !tipoDe[ud.u]) tipoDe[ud.u] = txt(ud.t || (r.linhasIfc && r.linhasIfc[i])); });
          arr(r.cortes).forEach(function (c) { if (c && c.u != null && !tipoDe[c.u]) tipoDe[c.u] = txt(c.t || c.ifc); });
          r.instImagens = r.instImagens.map(function (im) {
            if (!im || im.u == null) return im;
            var fd = dFund(tipoDe[im.u] || "IFCPIPESEGMENT", im.u); if (!fd) return im;
            var o = {}; Object.keys(im).forEach(function (k) { o[k] = im[k]; }); o.fundo = true;
            /* DISCIPLINA QUE SOME: a imagem fica marcada `discOc` (o js/bim2dui.js _anotar tira do desenho; a folha sem disciplina escolhida mantém, em meio-tom) */
            if (dOcI && dOcI(tipoDe[im.u] || "IFCPIPESEGMENT", im.u)) o.discOc = true;
            return o;
          });
        }
      } catch (eIm) { /* sem marca: a imagem sai como sempre */ }
      /* SUBJACENTE (C7): o desenho de OUTRO nível por baixo da planta, em meio-tom (Propriedades › Subjacente) */
      if (ef.subj && ef.subj.nivelId != null && PLANTAS[ef.tipo] && String(ef.subj.nivelId) !== String(ef.nivelId)) { var sj = this._subjacente(ef.subj.nivelId); if (sj) r.subj = sj; }
      var cx = recorteExtra || (ef.recorte && ef.recorte.ativo && Math.abs(ef.recorte.x1 - ef.recorte.x0) > 0.01 && Math.abs(ef.recorte.y1 - ef.recorte.y0) > 0.01 ? ef.recorte : null);
      /* PADRÃO GRÁFICO: corte e fachada param logo abaixo da construção (js/bimgrafico.js fimDoSolo). A vista com recorte da pessoa segue o recorte dela */
      /* ⚠ a vista que nunca foi configurada não tem registro no estado e `ef` é a PLANTA padrão: o tipo vem da definição da vista, senão o corte aberto pela primeira vez vinha com o solo todo */
      var tpS = ef.tipo; if (!v) try { tpS = (P2().def(id) || ef).tipo; } catch (eTp) {}
      var yS = !cx && global.BimGrafico && !ef.detalhe && !ef.iso ? global.BimGrafico.fimDoSolo(r, tpS, ef.disciplina) : null;
      /* o chão do corte: medido no solo inteiro, antes de qualquer recorte (a borda do recorte não é linha de terra) */
      if (tpS === "corte" && global.BimGrafico && !ef.detalhe && ef.disciplina !== "estrutural") r = this._chaoDoCorte(r, cx);
      if (yS != null) { var rs = this.recortar(r, { x0: -1e5, y0: -1e5, x1: 1e5, y1: yS }); rs.p6Estilos = r.p6Estilos; r = rs; }
      if (cx) { var rr = this.recortar(r, cx); rr.p6Estilos = r.p6Estilos; rr.p6Recorte = { x0: cx.x0, y0: cx.y0, x1: cx.x1, y1: cx.y1 }; return rr; }
      return r;
    },
    _chaoDoCorte: function (r, cx) {
      var G = global.BimGrafico, ch = G.chao(r); if (!ch) return r;
      var o = {}, viz = ["linhasK", "linhasUd", "linhasIfc", "linhasCor"].filter(function (k) { return Array.isArray(r[k]); });
      Object.keys(r).forEach(function (k) { o[k] = r[k]; });
      o.linhas = []; viz.forEach(function (k) { o[k] = []; });
      arr(r.linhas).forEach(function (l, i) {
        if (r.linhasIfc && G.enterrada(l, r.linhasIfc[i], ch)) return;
        o.linhas.push(l); viz.forEach(function (k) { o[k].push(r[k][i]); });
      });
      o.cortes = arr(r.cortes).filter(function (c) { return ch.terra.indexOf(c) < 0; });
      var segs = ch.segs;
      if (cx) segs = segs.map(function (s) { return BimModeloVista._clipSeg(s[0], s[1], s[2], s[3], Math.min(cx.x0, cx.x1), Math.min(cx.y0, cx.y1), Math.max(cx.x0, cx.x1), Math.max(cx.y0, cx.y1)); }).filter(Boolean);
      o.chao = segs.length ? { segs: segs, tira: ch.tira } : null;
      return o;
    },
    /* o contorno e as linhas da planta de outro nível (extração própria, guardada até o modelo mudar) */
    _subjCache: {},
    _subjacente: function (nivelId) {
      var P = P2(), Bm = global.BIM; if (!P || !Bm || !Bm.vista2d) return null;
      var ger = P._ger || 0, c = this._subjCache[nivelId];
      if (c && c.ger === ger) return c.s;
      var s = null;
      try {
        var dn = P.def(P.idPlanta(nivelId));
        if (dn && dn.nivel) {
          var rr = Bm.vista2d({ tipo: "planta", yCorte: dn.nivel.y + dn.altura, yFundo: dn.nivel.y - dn.abaixo });
          /* ⚠ o nível em detalhe Alto tem >100 mil arestas (medido na Casa exemplo): como camada de fundo basta o contorno cortado (as paredes); as arestas só entram quando são poucas */
          if (rr && rr.ok) s = { nivelId: String(nivelId), linhas: arr(rr.linhas).length <= 6000 ? arr(rr.linhas) : [], cortes: arr(rr.cortes).map(function (q) { return { pts: q.pts, fechado: !!q.fechado, arcos: q.arcos }; }) };
        }
      } catch (e) { s = null; }
      this._subjCache[nivelId] = { ger: ger, s: s };
      return s;
    },
    /* Bim2D.redesenhar: o pacote `extra.p6` (só com os dados RA carregados) */
    extraSvg: function (id, dados, ex) {
      var v = this.estado().vistas[id], D = this.dados();
      if (!D.prontos) { this.carregarDados(); return ex; }
      var ef = v ? this._efTela(this.efetivo(v, this.estado())) : this._semRegistro(id);
      ex.p6 = this.pacoteDesenho(ef, (dados && dados.p6Estilos) || {}, D);
      return ex;
    },

    /* --- Propriedades (estende as do Bim2D) ---------------------------- */
    estenderProps: function (id, d, out) {
      if (!out || !d) return out;
      var self = this, est = this.estado(), v = this.vistaObj(id, d); if (!v) return out;
      var ef = this.efetivo(v, est), T = ef.travados || {};
      function trav(c) { return T[c] ? "controlado pelo modelo de vista “" + T[c] + "”" : ""; }
      function op(o) { return Object.keys(o).map(function (k) { return { id: k, rotulo: o[k] }; }); }
      var secs = out.secoes || [];
      var graf = secs.filter(function (s) { return s.nome === "Gráficos"; })[0];
      if (graf) {
        graf.params = graf.params.filter(function (p) { return p.id !== "padraodet"; });
        graf.params.forEach(function (p) {
          if (p.id === "convencao" && T.convencao) { p.leitura = true; p.valor = (D2() && D2().CONVENCOES[ef.convencao]) || ef.convencao; p.motivo = trav("convencao"); return; }
          if (p.id !== "escala") return;
          p.valor = String(ef.escala);
          p.opcoes = ESCALAS.map(function (s) { return { id: String(s), rotulo: "1:" + s }; });
          if (T.escala) { p.leitura = true; p.valor = "1:" + ef.escala; p.motivo = trav("escala"); }
        });
        var extra = [
          T.nivelDetalhe ? { id: "p6:nd", rotulo: "Nível de detalhe", leitura: true, valor: NIVEIS_DETALHE[ef.nivelDetalhe], motivo: trav("nivelDetalhe") }
                         : { id: "p6:nd", rotulo: "Nível de detalhe", tipo: "lista", valor: ef.nivelDetalhe, opcoes: op(NIVEIS_DETALHE) },
          T.disciplina ? { id: "p6:disc", rotulo: "Disciplina", leitura: true, valor: DISCIPLINAS[ef.disciplina], motivo: trav("disciplina") }
                       : { id: "p6:disc", rotulo: "Disciplina", tipo: "lista", valor: ef.disciplina, opcoes: op(DISCIPLINAS) },
          T.estiloVisual ? { id: "p6:ev", rotulo: "Estilo visual", leitura: true, valor: ESTILOS_VISUAIS[ef.estiloVisual], motivo: trav("estiloVisual") }
                         : { id: "p6:ev", rotulo: "Estilo visual", tipo: "lista", valor: ef.estiloVisual, opcoes: op(ESTILOS_VISUAIS) },
          (NAV() && NAV().ETAPAS_VISTA ? { id: "p6:etapa", rotulo: "Etapa do projeto", tipo: "lista", valor: v.etapaProj || "auto", opcoes: op(NAV().ETAPAS_VISTA),
            dica: "Em qual etapa esta vista aparece no Navegador (filtro Etapa). Automática: plantas de piso em todas; cortes, fachadas e planta de cobertura no legal e no executivo; o resto no executivo." } : null),
          { id: "p6:vg", rotulo: "Visibilidade/Sobreposição de gráficos", tipo: "botao", rotuloBotao: T.vg ? "Ver… (do modelo)" : "Editar…", fn: function () { self.abrirVG(id); } }
        ];
        graf.params = extra.filter(Boolean).concat(graf.params);
      }
      /* Extensões: a faixa da vista com os 4 planos (plantas) e a região de recorte */
      var ext = secs.filter(function (s) { return /^Extensões/.test(s.nome); })[0];
      if (ext && PLANTAS[v.tipo] !== undefined && d.tipo === "planta" && d.p6 !== "chamada") {
        var f = ef.faixa || this.normFaixa({ corte: d.altura, inf: -d.abaixo, prof: -d.abaixo, sup: 2.3 }, v.tipo);
        ext.nome = "Extensões (faixa da vista)";
        ext.params = ["sup", "corte", "inf", "prof"].map(function (k) {
          return T.faixa ? { id: "p6:faixa:" + k, rotulo: ROT_FAIXA[k], unidade: "m", leitura: true, valor: String(f[k]).replace(".", ","), motivo: trav("faixa") }
                         : { id: "p6:faixa:" + k, rotulo: ROT_FAIXA[k], unidade: "m", tipo: "numero", passo: 0.05, valor: f[k] };
        });
      }
      if (ext && d.p6 === "elevacao") ext.params = ext.params.filter(function (p) { return p.id !== "inv"; });
      if (ext && d.p6 === "chamada") {   /* a chamada segue a faixa/linha da vista-mãe */
        var pai = P2() && d.pai ? P2().def(d.pai) : null;
        ext.nome = "Extensões";
        ext.params = [{ id: "p6:pai", rotulo: "Vista-mãe", leitura: true, valor: pai ? pai.nome : "—" }];
      }
      var rc = ef.recorte || {}, rec = [
        { id: "p6:rec:ativo", rotulo: "Recortar vista", tipo: "sim-nao", valor: !!rc.ativo },
        { id: "p6:rec:visivel", rotulo: "Região de recorte visível", tipo: "sim-nao", valor: !!rc.visivel }
      ];
      if (rc.ativo) ["x0", "y0", "x1", "y1"].forEach(function (k) { rec.push({ id: "p6:rec:" + k, rotulo: "Recorte " + k.toUpperCase(), unidade: "m", tipo: "numero", passo: 0.1, valor: r4(rc[k]) }); });
      rec.push({ id: "p6:rec:desenhar", rotulo: "Região", tipo: "botao", rotuloBotao: "Desenhar região de recorte", fn: function () { self.armarPick(id, "recorte"); } });
      if (d.p6 !== "chamada") secs.push({ nome: "Região de recorte", params: rec });
      /* Fundo da planta: satélite Esri georreferenciado + transparência (js/infmapaplantaui.js) */
      if (global.InfMapaPlantaUI) { var pmp = global.InfMapaPlantaUI.paramsProps(id); if (pmp.length) secs.push({ nome: "Fundo (mapa)", params: pmp }); }
      /* FASE POR VISTA (C6): a fase e o filtro de fase moram na VISTA (o aparelho é só o padrão da vista nova) */
      var BFp = global.BimFases, P10p = global.BimP10UI, stp = null;
      try { stp = global.BIM && global.BIM.editarEstado ? global.BIM.editarEstado().estado : null; } catch (eSt) { stp = null; }
      if (BFp && stp && d.p6 !== "chamada") {
        var lf = BFp.lista(stp), ap = null; try { ap = P10p && P10p.vista ? { fase: P10p.fase(stp), filtro: P10p.vista().filtro } : null; } catch (eAp) { ap = null; }
        secs.push({ nome: "Fases", params: [
          T.fase ? { id: "p6:fase", rotulo: "Fase", leitura: true, valor: ef.fase || "(do aparelho)", motivo: trav("fase") }
                 : { id: "p6:fase", rotulo: "Fase", tipo: "lista", valor: ef.fase || "", opcoes: [{ id: "", rotulo: "<Do aparelho" + (ap && ap.fase ? ": " + ap.fase : "") + ">" }].concat(lf.map(function (f) { return { id: f, rotulo: f }; })) },
          T.filtroFase ? { id: "p6:filtrofase", rotulo: "Filtro de fase", leitura: true, valor: ef.filtroFase ? BFp.filtro(ef.filtroFase).nome : "(do aparelho)", motivo: trav("filtroFase") }
                       : { id: "p6:filtrofase", rotulo: "Filtro de fase", tipo: "lista", valor: ef.filtroFase || "", opcoes: [{ id: "", rotulo: "<Do aparelho>" }].concat(BFp.FILTROS.map(function (f) { return { id: f.id, rotulo: f.nome }; })) }
        ] });
      }
      /* SUBJACENTE (C7): outro nível visto por baixo da planta, em meio-tom */
      if (PLANTAS[v.tipo] && d.p6 !== "chamada") {
        var NVs = []; try { NVs = P2() ? P2().niveis() : []; } catch (eNs) { NVs = []; }
        secs.push({ nome: "Subjacente", params: [ T.subj ? { id: "p6:subj", rotulo: "Subjacente", leitura: true, valor: "(do modelo ou da mãe)", motivo: trav("subj") }
          : { id: "p6:subj", rotulo: "Nível subjacente", tipo: "lista", valor: ef.subj ? String(ef.subj.nivelId) : "", opcoes: [{ id: "", rotulo: "<Nenhum>" }].concat(NVs.filter(function (n) { return String(n.id) !== String(v.nivelId); }).map(function (n) { return { id: String(n.id), rotulo: n.nome }; })) } ] });
      }
      /* Identidade: nome editável, modelo de vista, duplicar, excluir */
      var ide = secs.filter(function (s) { return s.nome === "Identidade"; })[0];
      if (ide) {
        var mods = this.modelos(est, v.tipo);
        ide.params = ide.params.filter(function (p) { return p.id !== "nome" && !(v.tipo !== "planta" && v.tipo !== "corte" && p.id === "excluir") && !(/^d2v-/.test(id) && p.id === "excluir"); });
        ide.params.unshift(
          { id: "p6:nome", rotulo: "Nome da vista", tipo: "texto", valor: d.nome },
          { id: "p6:modelo", rotulo: "Modelo de vista", tipo: "lista", valor: v.modeloId || "", opcoes: [{ id: "", rotulo: "<Nenhum>" }].concat(mods.map(function (m) { return { id: m.id, rotulo: m.nome }; })) },
          { id: "p6:modelos", rotulo: "Modelos de vista", tipo: "botao", rotuloBotao: "Gerenciar modelos de vista…", fn: function () { self.abrirModelos(id); } },
          BVis() && !v.detalhe ? { id: "p6:visual", rotulo: "Modelo pronto", tipo: "lista", valor: v.visual || "", opcoes: [{ id: "", rotulo: "Do projeto (" + BVis().nome((self.visualDe(id, true) || {}).id) + ")" }, { id: "nenhum", rotulo: "Nenhum nesta vista" }].concat(BVis().lista().slice(1).map(function (o) { return { id: o.id, rotulo: o.nome }; })) } : null,
          { id: "p6:duplicar", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar vista", fn: function () { self.duplicarVista(id, "so"); } },
          { id: "p6:duplicar-det", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar com detalhes", fn: function () { self.duplicarVista(id, "detalhes"); } },
          { id: "p6:duplicar-dep", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar como dependente", fn: function () { self.duplicarVista(id, "dependente"); } }
        );
        ide.params = ide.params.filter(function (p) { return !!p; });
        if (v.depId) ide.params.unshift({ id: "p6:dep", rotulo: "Vista dependente", leitura: true, valor: "Dependente de " + (ef.depDe || "—"), motivo: "segue o V/G, a escala, o recorte e as anotações da vista-mãe" });
        /* S8: a planta criada de um nível troca de TIPO (piso ↔ estrutural ↔ forro ↔ fundação) e de nível */
        if (PLANTAS[v.tipo] && d.p6 !== "chamada") {
          var NVp = []; try { NVp = P2() ? P2().niveis() : []; } catch (eN) { NVp = []; }
          if (/^d2v-/.test(id)) {
            ide.params.splice(1, 0,
              { id: "p6:tipo", rotulo: "Tipo de vista", tipo: "lista", valor: this.tipoPlantaDe(v) || v.tipo, opcoes: this.TIPOS_PLANTA.map(function (t) { return { id: t.id, rotulo: t.rotulo }; }) },
              { id: "p6:nivel", rotulo: "Nível associado", tipo: "lista", valor: v.nivelId != null ? String(v.nivelId) : "", opcoes: NVp.map(function (n) { return { id: String(n.id), rotulo: n.nome }; }) });
          } else if (d.nivel) {
            ide.params.splice(1, 0,
              { id: "p6:tipo", rotulo: "Tipo de vista", leitura: true, valor: "Planta de piso (a planta do nível)", motivo: "a planta do nível é fixa; para outro tipo, Vista › Criar › Planta… (ou Duplicar vista e trocar o tipo na cópia)" },
              { id: "p6:nivel", rotulo: "Nível associado", leitura: true, valor: d.nivel.nome });
          }
        }
        if (/^d2v-/.test(id)) ide.params.push({ id: "p6:excluir", rotulo: "Vista", tipo: "botao", rotuloBotao: "Excluir esta vista", fn: function () { self.pedirExclusao(id); } });
      }
      /* ISOMÉTRICO PARAMÉTRICO: giro, sistemas, paredes e corte vêm primeiro; o quadro sai do modelo, então as seções de recorte e
         de linha de corte não valem nele */
      if (v.iso && v.iso.param && global.DetalheIsoUI) {
        out.secoes = global.DetalheIsoUI.secoes(id, v).concat(secs.filter(function (s) { return !/^(Extensões|Região de recorte)/.test(s.nome); }));
      }
      out.titulo = d.nome;
      return out;
    },
    /* Propriedades da vista de DESENHO (não tem modelo: escala, detalhe, linhas) */
    propsDesenho: function (id, d) {
      var self = this, v = this.vistaObj(id, d), ef = this.efetivo(v, this.estado()), T = ef.travados || {};
      var n = Object.keys(obj(v.linhas2d)).length;
      var secoes = [
        { nome: "Gráficos", params: [
          T.escala ? { id: "escala", rotulo: "Escala", leitura: true, valor: "1:" + ef.escala }
                   : { id: "escala", rotulo: "Escala", tipo: "lista", valor: String(ef.escala), opcoes: ESCALAS.map(function (s) { return { id: String(s), rotulo: "1:" + s }; }) },
          { id: "p6:nd", rotulo: "Nível de detalhe", tipo: "lista", valor: ef.nivelDetalhe, opcoes: Object.keys(NIVEIS_DETALHE).map(function (k) { return { id: k, rotulo: NIVEIS_DETALHE[k] }; }) }
        ] },
        { nome: "Linhas de detalhe", params: [
          { id: "p6:linhas", rotulo: "Linhas", leitura: true, valor: n + (n === 1 ? " linha" : " linhas") },
          { id: "p6:desenhar", rotulo: "Linha", tipo: "botao", rotuloBotao: "Desenhar linhas (2 cliques)", fn: function () { self.armarPick(id, "linha"); } },
          { id: "p6:limpar", rotulo: "Limpar", tipo: "botao", rotuloBotao: "Apagar todas as linhas", fn: function () { v.linhas2d = {}; self.gravar(); self._redesenhar(id, true); self._repintarProps(); } }
        ] },
        { nome: "Identidade", params: [
          { id: "p6:nome", rotulo: "Nome da vista", tipo: "texto", valor: d.nome },
          { id: "p6:modelo", rotulo: "Modelo de vista", tipo: "lista", valor: v.modeloId || "", opcoes: [{ id: "", rotulo: "<Nenhum>" }].concat(this.modelos(this.estado(), "desenho").map(function (m) { return { id: m.id, rotulo: m.nome }; })) },
          { id: "p6:duplicar", rotulo: "Vista", tipo: "botao", rotuloBotao: "Duplicar vista", fn: function () { self.duplicarVista(id); } },
          { id: "p6:excluir", rotulo: "Vista", tipo: "botao", rotuloBotao: "Excluir esta vista", fn: function () { self.pedirExclusao(id); } }
        ] }
      ];
      var P = P2();
      return { daVista: true, semEditarTipo: true, titulo: d.nome, icone: "regua", secoes: secoes,
               onMudar: function (pid, valor) { if (P) P._mudar(id, pid, valor); return P ? P.props(id) : null; } };
    },
    /* Bim2D._mudar: devolve true quando a mudança é da P6 (e já foi aplicada) */
    mudar: function (id, pid, valor) {
      var self = this;
      /* o isométrico paramétrico refaz quadro e nome junto com a mudança (js/detalheisoui.js), num Ctrl+Z só */
      if (/^iso:/.test(String(pid)) && global.DetalheIsoUI) { global.DetalheIsoUI.prop(id, pid, valor); return true; }
      /* DESFAZER: toda mudança de Propriedades da vista vira UMA op (Ctrl+Z devolve a vista como estava) */
      return this.mutar("Propriedades da vista", [{ a: "vistas", k: id }], function () { return self._mudar0(id, pid, valor); });
    },
    _mudar0: function (id, pid, valor) {
      var P = P2(), d = P ? P.def(id) : null; if (!d) return false;
      if (/^p6:mapa/.test(pid) && global.InfMapaPlantaUI) return global.InfMapaPlantaUI.mudarProp(id, pid, valor);
      var est = this.estado(), v = this.vistaObj(id, d); if (!v) return false;
      var ef = this.efetivo(v, est), T = ef.travados || {};
      function bloqueado(c) { if (!T[c]) return false; toast("Este parâmetro é controlado pelo modelo de vista “" + T[c] + "”. Tire o modelo (Modelo de vista: <Nenhum>) para mudar só nesta vista.", "aviso"); return true; }
      var m;
      if (pid === "escala") { if (bloqueado("escala")) return true; v.escala = Math.max(1, Math.round(num(valor, v.escala))); this.gravar(); this._redesenhar(id, false); return true; }
      /* NÍVEL DE DETALHE: muda a EXTRAÇÃO (as instalações saem em unifilar, js/biminstnivel.js) — refaz o desenho, não só o
         traço; a folha que mostra esta vista desenha de novo (js/bimfolhaui.js guarda o desenho por vista) */
      if (pid === "p6:nd") {
        if (bloqueado("nivelDetalhe")) return true; if (NIVEIS_DETALHE[valor]) v.nivelDetalhe = valor; this.gravar(); this._redesenhar(id, true);
        try { if (global.BimFolhaUI && global.BimFolhaUI._desenhos) { var DF = global.BimFolhaUI._desenhos; Object.keys(DF).forEach(function (k) { if (k === id || k.indexOf(id + "@") === 0 || k.indexOf(id + "#") === 0) delete DF[k]; }); } } catch (eF) {}
        try { if (global.BimInstUI && global.BimInstUI._pintarBotaoNivel) global.BimInstUI._pintarBotaoNivel(); } catch (eB) {}
        return true;
      }
      if (pid === "p6:etapa") {   /* ETAPA DO PROJETO: só muda onde a vista aparece no Navegador */
        if (valor && valor !== "auto" && { estudo: 1, legal: 1, executivo: 1, todas: 1 }[valor]) v.etapaProj = valor; else delete v.etapaProj;
        this.gravar(); this._arvore();
        return true;
      }
      if (pid === "p6:disc") {
        if (bloqueado("disciplina")) return true;
        if (DISCIPLINAS[valor]) { v.disciplina = valor; v.discExp = true; }
        this.gravar(); this._arvore();
        /* DISCIPLINA DA VISTA (16/11/2026): refaz o desenho (as outras disciplinas em meio-tom, sem clique), a folha que mostra a vista e a fita/foco do 3D */
        this._redesenhar(id, true);
        try { if (global.BimFolhaUI && global.BimFolhaUI._desenhos) { var DD = global.BimFolhaUI._desenhos; Object.keys(DD).forEach(function (k) { if (k === id || k.indexOf(id + "@") === 0 || k.indexOf(id + "#") === 0) delete DD[k]; }); } } catch (eFD) {}
        try { if (global.BimFocoUI && global.BimFocoUI.vistaMudou) global.BimFocoUI.vistaMudou(id); } catch (eFU) {}
        return true;
      }
      if (pid === "convencao") { if (bloqueado("convencao")) return true; delete v.convencao; return false; }   /* a convenção volta a ser a do estilo da vista (js/bim2dui.js prop) */
      if (pid === "p6:fase") { if (bloqueado("fase")) return true; v.fase = valor ? txt(valor) : null; if (!valor) v.filtroFase = v.filtroFase || null; this.gravar(); this._redesenhar(id, true); this._repintarProps(); return true; }
      if (pid === "p6:filtrofase") { if (bloqueado("filtroFase")) return true; v.filtroFase = valor ? txt(valor) : null; this.gravar(); this._redesenhar(id, true); return true; }
      if (pid === "p6:subj") { if (bloqueado("subj")) return true; v.subj = valor ? { nivelId: txt(valor) } : undefined; if (!valor) delete v.subj; this.gravar(); this._redesenhar(id, true); return true; }
      if (pid === "p6:ev") { if (bloqueado("estiloVisual")) return true; if (ESTILOS_VISUAIS[valor]) v.estiloVisual = valor; this.gravar(); this._redesenhar(id, true); return true; }
      if (pid === "p6:visual") {   /* "" = segue o projeto; "nenhum" = o desenho de sempre só nesta vista */
        this.mutar("Modelo de vista só nesta vista", [{ a: "vistas", k: id }], function () { if (valor) v.visual = txt(valor); else delete v.visual; });
        this._redesenhar(id, true); this._repintarProps(); return true;
      }
      if (pid === "p6:modelo") {
        var mo = this.modelo(est, valor);
        this.vincularModelo(v, mo ? mo.id : null); this.gravar(); this._redesenhar(id, true);
        status(mo ? "Modelo de vista “" + mo.nome + "” ligado: os parâmetros dele ficam travados nesta vista." : "Vista sem modelo de vista: os parâmetros voltam a ser desta vista.");
        return true;
      }
      if ((pid === "p6:tipo" || pid === "p6:nivel") && /^d2v-/.test(id) && PLANTAS[v.tipo]) {
        var tr = pid === "p6:tipo" ? this.trocarTipoPlanta(est, id, valor, this._nomesNativos()) : this.trocarNivelPlanta(est, id, valor, P.niveis(), this._nomesNativos());
        if (!tr.ok) { toast(tr.erro, "aviso"); return true; }
        this.gravar(); this._renomearAba(id, v.nome); this._redesenhar(id, true); this._arvore(); this._repintarProps();
        status(tr.msg);
        return true;
      }
      if (pid === "p6:nome") {
        var r = this.renomear(est, id, valor, this._nomesNativos().filter(function (n) { return n !== d.nome; }));
        if (!r.ok) { toast(r.erro, "aviso"); return true; }
        this.gravar(); this._renomearAba(id, r.nome); this._redesenhar(id, false); return true;
      }
      if ((m = /^p6:faixa:(sup|corte|inf|prof)$/.exec(pid))) {
        if (bloqueado("faixa")) return true;
        var f = clone(ef.faixa || this.normFaixa({ corte: d.altura, inf: -d.abaixo, prof: -d.abaixo, sup: 2.3 }, v.tipo));
        f[m[1]] = num(valor, f[m[1]]);
        var vf = this.validarFaixa(f, v.tipo);
        if (!vf.ok) { toast(vf.erro, "aviso"); return true; }
        v.faixa = vf.faixa; this.gravar(); this._redesenhar(id, true); return true;
      }
      if ((m = /^p6:rec:(ativo|visivel|x0|y0|x1|y1)$/.exec(pid))) {
        var rc = v.recorte || (v.recorte = { ativo: false, visivel: false, x0: 0, y0: 0, x1: 0, y1: 0 });
        if (m[1] === "ativo" || m[1] === "visivel") rc[m[1]] = !!valor; else rc[m[1]] = num(valor, rc[m[1]]);
        if (m[1] === "ativo" && rc.ativo && !(Math.abs(rc.x1 - rc.x0) > 0.01 && Math.abs(rc.y1 - rc.y0) > 0.01)) {
          var c = P._cache[id], cx = c && c.dados && D2() ? D2().caixa(c.dados) : null;
          if (cx) { var mg = 0.5; rc.x0 = r4(cx.x0 - mg); rc.y0 = r4(cx.y0 - mg); rc.x1 = r4(cx.x1 + mg); rc.y1 = r4(cx.y1 + mg); }
        }
        this.gravar(); this._redesenhar(id, true); return true;
      }
      /* parâmetros do Bim2D que, nas vistas P6, moram no objeto da vista */
      if (/^d2v-/.test(id)) {
        if ((pid === "prof" || pid === "inv") && v.linha) { v.linha[pid] = pid === "inv" ? !!valor : Math.max(0, num(valor, 0)); this.gravar(); this._redesenhar(id, true); this._redesenharPlantas(); return true; }
        if (pid === "altura" || pid === "abaixo") {
          var f2 = clone(ef.faixa || FAIXA_PADRAO[v.tipo] || FAIXA_PADRAO.planta);
          if (pid === "altura") f2.corte = num(valor, f2.corte); else { f2.inf = -Math.abs(num(valor, 0)); f2.prof = f2.inf; }
          v.faixa = this.normFaixa(f2, v.tipo); this.gravar(); this._redesenhar(id, true); return true;
        }
      }
      return false;
    },

    /* --- criar, duplicar, excluir ------------------------------------- */
    criar: function (tipo, campos) {
      var e = this.estado(), id = this.novoId(), v = this.normVista(assign(this.vistaPadrao(tipo), obj(campos), { id: id, tipo: tipo }));
      /* o modelo RA do tipo vem LIGADO (modelo aplicado às vistas novas) */
      if (!v.modeloId) { var mr = { forro: "ra-planta-forro", estrutural: "ra-planta-estrutural", elevacao: "ra-elevacao", chamada: "ra-detalhe", desenho: "ra-desenho" }[tipo]; if (mr && campos && campos.semModelo !== true) v.modeloId = mr; }
      v.nome = this.nomeUnico(e, v.nome || TIPOS[tipo], id, this._nomesNativos());
      /* FASE POR VISTA (C6): o que era do aparelho (js/bimp10ui.js) vira o PADRÃO da vista nova — depois ela tem a dela */
      if (!v.fase && !(campos && campos.semFase)) {
        try {
          var P10 = global.BimP10UI, BFz = global.BimFases;
          if (P10 && P10.ativo && P10.ativo() && BFz && P10.vista) { var vp = P10.vista(), ls = BFz.lista(P10.estado()); if (ls && ls.length > 1) { v.fase = P10.fase(P10.estado()) || null; v.filtroFase = vp.filtro || "tudo"; } }
        } catch (eFz) { /* sem fase própria: segue o aparelho */ }
      }
      this.mutar("Criar vista", [{ a: "vistas", k: id }], function () { e.vistas[id] = v; });
      return v;
    },
    /* DETALHE por retângulo: o próximo número livre — "Detalhe N" não pode bater com o de uma chamada de detalhe (ou outra vista) */
    proximoDetalhe: function () {
      var usados = {}, vs = this.estado().vistas, n = 1;
      Object.keys(vs).forEach(function (k) { usados[txt(vs[k].nome).toLowerCase()] = 1; if (vs[k].detalhe && vs[k].numero) usados["detalhe " + vs[k].numero] = 1; });
      while (usados["detalhe " + n]) n++;
      return n;
    },
    /* a vista do detalhe e as anotações dela NUM PASSO SÓ: o lote leva a vista junto (vistaMuda), então um Ctrl+Z desfaz tudo.
       opsDe(vista) → ops de anotação. */
    criarDetalhe: function (campos, opsDe) {
      var e = this.estado(), id = this.novoId(), v = this.normVista(assign(this.vistaPadrao("corte"), obj(campos), { id: id, tipo: "corte" })), antes = this._snap("vistas", id);
      e.vistas[id] = v;
      this.gravar();
      var muda = [{ a: "vistas", k: id, antes: antes, depois: this._snap("vistas", id) }], ops = arr(opsDe ? opsDe(v) : []), b = global.BIM, foi = false;
      if (ops.length && b && b.b2Op) { try { foi = !!b.b2Op({ op: "lote", id: "det-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), ops: ops, vistaMuda: muda }); } catch (eL) { foi = false; } }
      if (!foi) this._empurrarOp("Detalhe", muda);
      return v;
    },

    /* VÁRIAS vistas de detalhe de uma vez ("uma vista para cada sistema"), num passo só de desfazer */
    criarDetalhes: function (lista) {
      var self = this, e = this.estado(), ids = [], campos = arr(lista);
      campos.forEach(function () { var id = self.novoId(); while (ids.indexOf(id) >= 0 || e.vistas[id]) id = id + "x"; ids.push(id); });
      this.mutar(campos.length > 1 ? "Detalhes isométricos" : "Detalhe isométrico", ids.map(function (id) { return { a: "vistas", k: id }; }), function () {
        campos.forEach(function (c, i) { e.vistas[ids[i]] = self.normVista(assign(self.vistaPadrao("corte"), obj(c), { id: ids[i], tipo: "corte" })); });
      });
      return ids.map(function (id) { return e.vistas[id]; }).filter(function (v) { return !!v; });
    },

    /* DUPLICAR em 3 modos (C1, js/bimvistasmotor.js): "so" = só a vista · "detalhes" = com as anotações 2D · "dependente" = segue a mãe (rótulo "Dependente de X") */
    duplicarVista: function (id, modo) {
      modo = modo || "so";
      var P = P2(), d = P ? P.def(id) : null; if (!d) return null;
      var self = this, MT = MOT(), e = this.estado(), v = this.vistaObj(id, d), o = clone(v);
      if (/^d2p-/.test(id)) { o.tipo = "planta"; o.nivelId = d.nivel.id; if (!o.faixa) o.faixa = this.normFaixa({ corte: d.altura, inf: -d.abaixo, prof: -d.abaixo, sup: 2.3 }, "planta"); }
      if (/^d2c-/.test(id)) { o.tipo = "corte"; o.linha = { ax: d.corte.ax, az: d.corte.az, bx: d.corte.bx, bz: d.corte.bz, inv: !!d.corte.inv, prof: d.corte.prof || 0 }; }
      o.nome = d.nome; o.id = id;
      var anot = [];
      if (modo === "detalhes") { try { var st = global.BIM && global.BIM.editarEstado ? global.BIM.editarEstado().estado : null, A7 = global.BimAnotP7; if (st && A7 && A7.itensDaVista) anot = A7.itensDaVista(st, id).filter(function (x) { return !x.chaveIso; }); } catch (eA) { anot = []; } }   /* as automáticas do isométrico a vista nova refaz sozinha */
      var seq = 0, base = Date.now().toString(36);
      var r;
      if (MT) r = MT.duplicar(e, o, modo, this.novoId(), { extras: this._nomesNativos(), anotacoes: anot, novoIdAnot: function (i) { return "an-" + base + "-" + (++seq) + "-" + i; } });
      else { var nv0 = this.duplicar(e, o, this.novoId(), this._nomesNativos()); r = { ok: true, vista: nv0, opsAnot: [] }; }
      if (!r.ok) { toast(r.erro, "aviso"); return null; }
      var nv = r.vista;
      if (nv.tipo === "corte" && P && D2()) nv.marca = this.proximaLetraCorte();
      if (nv.detalhe) { var nd = this.proximoDetalhe(); nv.nome = "Detalhe " + nd + (nv.iso ? " - Isométrico" : ""); nv.numero = String(nd); nv.marca = "D" + nd; }
      /* o dependente de uma planta/corte NATIVO: a mãe precisa existir no estado com o que a identifica (nível, faixa, linha) */
      var chaves = [{ a: "vistas", k: nv.id }]; if (modo === "dependente") chaves.push({ a: "vistas", k: nv.depId });
      /* as anotações copiadas entram ANTES da vista: o 1º Ctrl+Z tira a vista (o que se vê); o 2º, as cópias */
      if (r.opsAnot && r.opsAnot.length && global.BIM && global.BIM.b2Op) { try { global.BIM.b2Op({ op: "lote", id: "dup-" + base, ops: r.opsAnot }); } catch (eL) {} }
      this.mutar(MT && MT.MODOS_DUP[modo] || "Duplicar vista", chaves, function () {
        if (modo === "dependente" && e.vistas[nv.depId] && !e.vistas[nv.depId].faixa && PLANTAS[nv.tipo]) e.vistas[nv.depId].faixa = o.faixa || null;
        e.vistas[nv.id] = nv;
      });
      this._arvore();
      if (P) P.abrir(nv.id);
      var txtModo = { so: "com os mesmos parâmetros e V/G próprio", detalhes: "com os mesmos parâmetros e " + (r.opsAnot ? r.opsAnot.length : 0) + " anotação(ões) 2D copiada(s)", dependente: "dependente de “" + (o.nome || "") + "”: segue o V/G, a escala, o recorte e as anotações da mãe" }[modo];
      status("Vista duplicada: “" + nv.nome + "”, " + txtModo + ".");
      return nv;
    },
    /* a vista cuja anotação esta usa (a dependente usa a da mãe) — js/bimanot.js */
    raizAnotacao: function (id) { try { var MT = MOT(), Dr = VD(), r0 = MT ? MT.raizAnotacao(this.estado(), id) : id, ra = Dr && Dr.ehAuto(r0) ? Dr.raizAnotacao(r0, this.estado().vistas[r0]) : null; return ra || r0; } catch (e) { return id; } },
    /* RENOMEAR (C1): o Navegador (menu e F2) e as Propriedades; nome repetido é recusado */
    renomearVista: function (id, nome) {
      var P = P2(), d = P ? P.def(id) : null; if (!d) return { ok: false, erro: "Vista não encontrada." };
      var v = this.vistaObj(id, d); if (!v) return { ok: false, erro: "Vista não encontrada." };
      var r = { ok: false }, self = this, est = this.estado();
      this.mutar("Renomear vista", [{ a: "vistas", k: id }], function () {
        r = self.renomear(est, id, nome, self._nomesNativos().filter(function (n) { return n !== d.nome; }));
        return r.ok ? true : false;
      });
      if (!r.ok) return r;
      this._renomearAba(id, r.nome); this._redesenhar(id, false); this._arvore(); this._repintarProps();
      return r;
    },
    proximaLetraCorte: function () {
      var P = P2(), usadas = [];
      try { usadas = P.cortes().map(function (c) { return c.letra; }); } catch (e) { usadas = []; }
      var vs = this.estado().vistas; Object.keys(vs).forEach(function (k) { if (vs[k].tipo === "corte" && vs[k].marca && !vs[k].detalhe) usadas.push(vs[k].marca); });
      return D2().proximaLetra(usadas);
    },
    excluir: function (id) {
      var e = this.estado(); if (!e.vistas[id]) return false;
      var MT = MOT(), ids = MT ? MT.idsDaExclusao(e, id) : [id];
      this.mutar("Excluir vista", ids.map(function (k) { return { a: "vistas", k: k }; }), function () { ids.forEach(function (k) { delete e.vistas[k]; if (VD()) VD().marcarFora(e, k, true); }); });   /* a planta automática excluída não volta */
      this.gravar();
      return true;
    },
    /* o contexto das regras de exclusão: a aba na frente e as plantas de piso de cada nível (nativas e criadas) */
    _ctxExclusao: function (id) {
      var G = this._G, ativa = null; try { ativa = G && G._bimVxEst ? G._bimVxEst().ativa : null; } catch (e) { ativa = null; }
      var plantas = this.itensVistas().filter(function (it) { return it.tipo === "planta"; }).map(function (it) { return { id: it.id, nivelId: it.nivelId, tipo: it.tipo }; });
      return { nativa: /^d2[pc]-/.test(txt(id)), ativa: ativa, plantas: plantas };
    },
    pedirExclusao: function (id) {
      var self = this, est = this.estado(), v = est.vistas[id], MT = MOT();
      var chk = MT ? MT.podeExcluir(est, id, this._ctxExclusao(id)) : { ok: !!v };
      var nome = v ? v.nome : id;
      var fim = function () {
        var ids = MT ? MT.idsDaExclusao(est, id) : [id];
        try { ids.forEach(function (k) { if (self._G && self._G._bimVxAchar && self._G._bimVxAchar(k)) self._G._bimVxFechar(k); }); } catch (e) {}
        self.excluir(id); self._arvore(); self._redesenharPlantas(); toast("“" + nome + "” excluída.", "ok");
        try { if (global.BimVistasUI && global.BimVistasUI.aoMudar) global.BimVistasUI.aoMudar(); } catch (eU) {}
      };
      if (!chk.ok) {
        if (chk.codigo === "ativa" && global.UI && global.UI.modal) {
          global.UI.modal("Excluir a vista “" + escH(nome) + "”?", "<p>" + escH(chk.motivo) + "</p><p>Posso trocar para o {3D} e excluir em seguida.</p>", [
            { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
            { texto: "Trocar para o {3D} e excluir", classe: "danger", onClick: function () { global.UI.fecharModal(); try { self._G._bimVxAtivar("3d"); } catch (e) {} fim(); } }
          ]);
          return false;
        }
        toast(chk.motivo || "Esta vista não pode ser excluída.", "aviso"); return false;
      }
      var ids = chk.ids || [id], extra = ids.length - 1;
      if (!global.UI || !global.UI.modal) { fim(); return true; }
      global.UI.modal("Excluir a vista “" + escH(nome) + "”?", "<p>A vista e a marca dela saem" + (extra ? " — junto com " + extra + (extra === 1 ? " vista dependente ou de detalhe dela" : " vistas dependentes ou de detalhe dela") : "") + ". O modelo não muda. Ctrl+Z devolve.</p>", [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Excluir vista", classe: "danger", onClick: function () { global.UI.fecharModal(); fim(); } }
      ]);
      return true;
    },

    /* --- V/G (Visibilidade/Sobreposição de gráficos) --------------------- */
    definirVG: function (id, catId, ov) {
      var P = P2(), d = P ? P.def(id) : null, v = this.vistaObj(id, d); if (!v) return false;
      var ef = this.efetivo(v, this.estado());
      if (ef.travados && ef.travados.vg) return false;
      this.mutar("V/G da vista", [{ a: "vistas", k: id }], function () {
        var atual = obj(v.vg[catId]), novo = BimModeloVista.normOv(assign({}, atual, obj(ov)));
        if (novo) v.vg[catId] = novo; else delete v.vg[catId];
      });
      this._redesenhar(id, true);
      return true;
    },
    /* "Redefinir" de uma linha do V/G: a categoria volta ao estilo de objeto (RA/projeto) */
    redefinirVG: function (id, catId) {
      var P = P2(), d = P ? P.def(id) : null, v = this.vistaObj(id, d); if (!v) return false;
      var ef = this.efetivo(v, this.estado()); if (ef.travados && ef.travados.vg) return false;
      this.mutar("Redefinir V/G", [{ a: "vistas", k: id }], function () { delete v.vg[catId]; });
      this._redesenhar(id, true); return true;
    },
    definirAnot: function (id, cat, visivel) {
      var P = P2(), d = P ? P.def(id) : null, v = this.vistaObj(id, d); if (!v || !ANOT_CATS[cat]) return false;
      var ef = this.efetivo(v, this.estado()); if (ef.travados && ef.travados.anot) return false;
      this.mutar("V/G · Anotação", [{ a: "vistas", k: id }], function () { v.anot = v.anot || {}; if (visivel === false) v.anot[cat] = false; else delete v.anot[cat]; });
      this._redesenhar(id, true); return true;
    },
    definirFiltro: function (id, conjId, ov) {
      var P = P2(), d = P ? P.def(id) : null, v = this.vistaObj(id, d); if (!v) return false;
      var ef = this.efetivo(v, this.estado());
      if (ef.travados && ef.travados.filtros) return false;
      var novo = ov === null ? null : this.normOv(assign({}, obj(v.filtros[conjId]), obj(ov)));
      this.mutar("Filtro da vista", [{ a: "vistas", k: id }], function () { if (novo) v.filtros[conjId] = novo; else delete v.filtros[conjId]; });
      this._redesenhar(id, true);
      return true;
    },
    /* as categorias que o diálogo mostra: as das peças abertas primeiro, depois as do OrçaPRO */
    categoriasVG: function (todas) {
      var D = this.dados(), cats = obj(D.estilos.categorias), self = this, presentes = {};
      try { arr(this._elementos ? this._elementos() : []).forEach(function (el) { presentes[self.categoriaDe(el && el.tipo, D.estilos)] = 1; }); } catch (e) {}
      return Object.keys(cats).filter(function (k) { return todas || presentes[k] || arr(cats[k].ifc).length; })
        .map(function (k) { return { id: k, nome: cats[k].nome, presente: !!presentes[k], estilo: cats[k] }; })
        .sort(function (a, b) { return (b.presente - a.presente) || a.nome.localeCompare(b.nome, "pt-BR"); });
    },
    abrirVG: function (id) {
      if (global.BimVistasUI && global.BimVistasUI.abrirVG) return global.BimVistasUI.abrirVG(id);
      var self = this, P = P2(), d = P ? P.def(id) : null, v = this.vistaObj(id, d); if (!v || !global.UI || !global.UI.modal) return false;
      var ef = this.efetivo(v, this.estado()), trav = !!(ef.travados && ef.travados.vg), D = this.dados(), todas = !!this._vgTodas;
      var penas = '<option value="">Padrão</option>'; for (var i = 1; i <= 16; i++) penas += '<option value="' + i + '">' + i + "</option>";
      var pads = '<option value="">Padrão</option>' + Object.keys(obj(D.estilos.padroesLinha)).map(function (k) { return '<option value="' + k + '">' + escH(D.estilos.padroesLinha[k].nome) + "</option>"; }).join("");
      function sel(html, val) { return html.replace('value="' + val + '"', 'value="' + val + '" selected'); }
      var linhas = this.categoriasVG(todas).map(function (c) {
        var ov = obj(ef.vg[c.id]), vis = ov.visivel !== false, mt = ov.meioTom != null ? ov.meioTom : !!c.estilo.meioTom, dis = trav ? " disabled" : "";
        return '<tr data-vg-linha="' + c.id + '"><td>' + escH(c.nome) + (c.presente ? "" : ' <span class="muted">(sem peça)</span>') + "</td>" +
          '<td style="text-align:center"><input type="checkbox" data-vg-cat="' + c.id + '" data-vg="visivel"' + (vis ? " checked" : "") + dis + "></td>" +
          '<td style="text-align:center"><input type="checkbox" data-vg-cat="' + c.id + '" data-vg="meioTom"' + (mt ? " checked" : "") + dis + "></td>" +
          '<td><select data-vg-cat="' + c.id + '" data-vg="penaProj"' + dis + ">" + sel(penas, ov.penaProj || "") + "</select> <span class=\"muted\">(" + c.estilo.penaProj + ")</span></td>" +
          '<td><select data-vg-cat="' + c.id + '" data-vg="penaCorte"' + dis + ">" + sel(penas, ov.penaCorte || "") + "</select> <span class=\"muted\">(" + c.estilo.penaCorte + ")</span></td>" +
          '<td><select data-vg-cat="' + c.id + '" data-vg="padrao"' + dis + ">" + sel(pads, ov.padrao || "") + "</select></td></tr>";
      }).join("");
      var conj = []; try { conj = this._conjuntos ? arr(this._conjuntos()) : []; } catch (e) { conj = []; }
      var filtros = conj.length ? conj.map(function (c) {
        var ov = obj(ef.filtros[c.id]), dis = trav || (ef.travados && ef.travados.filtros) ? " disabled" : "";
        return '<tr><td>' + escH(c.nome) + '</td><td style="text-align:center"><input type="checkbox" data-vg-filtro="' + escH(c.id) + '" data-vg="usar"' + (ef.filtros[c.id] ? " checked" : "") + dis + '></td>' +
          '<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + escH(c.id) + '" data-vg="visivel"' + (ov.visivel !== false ? " checked" : "") + dis + '></td>' +
          '<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + escH(c.id) + '" data-vg="meioTom"' + (ov.meioTom ? " checked" : "") + dis + '></td>' +
          '<td><input type="color" data-vg-filtro="' + escH(c.id) + '" data-vg="cor" value="' + (ov.cor || c.cor || "#2563eb") + '"' + dis + "></td></tr>";
      }).join("") : '<tr><td colspan="5" class="muted">Nenhum conjunto de seleção nesta obra (Vista › Conjuntos). Filtro de vista usa um conjunto como regra.</td></tr>';
      var h = '<p class="muted" style="margin:0 0 8px">Vale <b>só para esta vista</b> (' + escH(d.nome) + "). Pena: índice da tabela RA (1 a 16, mm por escala); entre parênteses, a do estilo de objeto RA." +
        (trav ? " <b>Controlado pelo modelo de vista “" + escH(ef.travados.vg) + "”</b>: tire o modelo para mudar só aqui." : "") + "</p>" +
        '<div style="max-height:46vh;overflow:auto"><table class="tbl" data-vg-tabela="categorias" style="width:100%;font-size:12px"><thead><tr><th>Categoria do modelo</th><th>Visível</th><th>Meio-tom</th><th>Pena projeção</th><th>Pena corte</th><th>Padrão de linha</th></tr></thead><tbody>' + linhas + "</tbody></table></div>" +
        '<label style="display:flex;gap:6px;align-items:center;margin:6px 0 10px;font-size:12px"><input type="checkbox" data-vg-todas' + (todas ? " checked" : "") + "> Mostrar todas as categorias (137)</label>" +
        '<h4 style="margin:6px 0">Filtros</h4><table class="tbl" data-vg-tabela="filtros" style="width:100%;font-size:12px"><thead><tr><th>Conjunto</th><th>Usar</th><th>Visível</th><th>Meio-tom</th><th>Cor</th></tr></thead><tbody>' + filtros + "</tbody></table>";
      var bg = global.UI.modal("Visibilidade/Sobreposição de gráficos — " + escH(d.nome), h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () { var box = document.querySelector("#modal-body") || document; if (!trav) self._lerVG(id, box); global.UI.fecharModal(); status("V/G desta vista aplicado."); } }
      ]);
      try {
        var t = (bg && bg.querySelector ? bg : document).querySelector("[data-vg-todas]");
        if (t) t.onchange = function () { self._vgTodas = this.checked; global.UI.fecharModal(); self.abrirVG(id); };
      } catch (e2) {}
      return true;
    },
    _lerVG: function (id, box) {
      var self = this, P = P2(), d = P ? P.def(id) : null, v = this.vistaObj(id, d); if (!v) return;
      var cats = {}, D = this.dados();
      [].forEach.call(box.querySelectorAll("[data-vg-cat]"), function (el) {
        var c = el.getAttribute("data-vg-cat"), k = el.getAttribute("data-vg"), o = cats[c] || (cats[c] = {});
        o[k] = el.type === "checkbox" ? el.checked : el.value;
      });
      Object.keys(cats).forEach(function (c) {
        var base = obj(obj(D.estilos.categorias)[c]), o = cats[c], ov = {};
        if (o.visivel === false) ov.visivel = false;
        if (o.meioTom !== undefined && !!o.meioTom !== !!base.meioTom) ov.meioTom = !!o.meioTom;
        if (o.penaProj) ov.penaProj = +o.penaProj; if (o.penaCorte) ov.penaCorte = +o.penaCorte; if (o.padrao) ov.padrao = o.padrao;
        var n = self.normOv(ov); if (n) v.vg[c] = n; else delete v.vg[c];
      });
      var fl = {};
      [].forEach.call(box.querySelectorAll("[data-vg-filtro]"), function (el) {
        var f = el.getAttribute("data-vg-filtro"), k = el.getAttribute("data-vg"), o = fl[f] || (fl[f] = {});
        o[k] = el.type === "checkbox" ? el.checked : el.value;
      });
      Object.keys(fl).forEach(function (f) {
        if (!fl[f].usar) { delete v.filtros[f]; return; }
        v.filtros[f] = self.normOv({ visivel: fl[f].visivel !== false, meioTom: !!fl[f].meioTom, cor: fl[f].cor }) || { visivel: true };
      });
      this.gravar();
      this._redesenhar(id, true);
    },

    /* --- V/G NA VISTA 3D (js/bimvg3d.js) ------------------------------------
       A {3D} ("3d") e cada aba 3D têm o seu V/G: visível, meio-tom, cor da superfície e transparência por categoria. Mora em estado.vg3d[id]
       ({ vg, modeloId }); toda mudança é UMA op "vistaAjuste" (Ctrl+Z/Ctrl+Y); aplicar3d leva o V/G efetivo à cena (BIM.vgVista3d). */
    ehVista3d: function (id) {
      if (!id || id === "3d") return true;
      var P = P2(), G = this._G, v = null;
      if (P && P.ehVista2d && P.ehVista2d(id)) return false;
      try { v = G && G._bimVxAchar ? G._bimVxAchar(id) : null; } catch (e) { v = null; }
      return !!v && v.tipo !== "folha" && v.tipo !== "2d" && v.tipo !== "delim";
    },
    /* o V/G que VALE (modelo de vista ligado manda e trava; senão o da vista) → { vg, trav } */
    vg3dEfetivo: function (id) { var V = V3(); return V ? V.efetivo(this.estado(), id, this) : { vg: {}, trav: "" }; },
    definirVG3d: function (id, vg, rotulo) {
      var V = V3(); if (!V) return false;
      var self = this, est = this.estado(); if (!est.vg3d) est.vg3d = {};
      if (this.vg3dEfetivo(id).trav) return false;   /* travado pelo modelo de vista: tire o modelo para mudar só aqui */
      this.mutar(rotulo || "V/G da vista 3D", [{ a: "vg3d", k: id }], function () {
        var atual = obj(est.vg3d[id]), novo = V.normEntrada({ vg: vg, modeloId: atual.modeloId });
        if (novo) est.vg3d[id] = novo; else delete est.vg3d[id];
      });
      return this.aplicar3d(id);
    },
    /* liga um modelo de vista (com o campo V/G) à vista 3D; "" tira. A tela ainda não oferece o botão (os modelos de vista não têm tipo 3D): é o gancho da mescla */
    definirModelo3d: function (id, modeloId) {
      var V = V3(), est = this.estado(); if (!V) return false;
      if (modeloId && !this.modelo(est, modeloId)) return false;
      if (!est.vg3d) est.vg3d = {};
      this.mutar("Modelo de vista da vista 3D", [{ a: "vg3d", k: id }], function () {
        var atual = obj(est.vg3d[id]), novo = V.normEntrada({ vg: atual.vg, modeloId: modeloId || "" });
        if (novo) est.vg3d[id] = novo; else delete est.vg3d[id];
      });
      return this.aplicar3d(id);
    },
    /* leva o V/G efetivo da vista 3D à cena. Os dados RA (estilos de objeto) classificam por classe IFC: sem eles, reaplica quando chegarem. */
    aplicar3d: function (id) {
      var b = global.BIM; if (!b || !b.vgVista3d) return false;
      var D = this.dados();
      if (!D.prontos) this.carregarDados(function (ok) { try { if (ok && b.vgVista3dReaplicar) b.vgVista3dReaplicar(); } catch (eR) {} });
      var r = b.vgVista3d(id || "3d", this.vg3dEfetivo(id || "3d").vg);
      return !!(r && r.ok);
    },
    /* o modelo entrou/mudou: a {3D} volta ao V/G que a obra guardou */
    reaplicar3d: function () {
      var e = this.estado(), b = global.BIM;
      var tem = !!(e.vg3d && e.vg3d["3d"]), ligado = !!(b && b.vgVista3dOn && b.vgVista3dOn());
      /* nada guardado e nada ligado (o caso de quase todo evento): custo zero. Guardado → aplica; ligado de outra obra → limpa. */
      if (!tem && !ligado) return false;
      return this.aplicar3d("3d");
    },

    /* --- modelos de vista (diálogo) ------------------------------------ */
    abrirModelos: function (id) {
      if (global.BimVistasUI && global.BimVistasUI.abrirModelos) return global.BimVistasUI.abrirModelos(id);
      var self = this, est = this.estado(), P = P2(), d = id && P ? P.def(id) : null, v = d ? this.vistaObj(id, d) : null;
      if (!global.UI || !global.UI.modal) return false;
      var L = this.modelos(est, null);
      var linhas = L.map(function (m) {
        var campos = Object.keys(m.campos).filter(function (c) { return m.campos[c]; }).map(function (c) { return CAMPOS[c].nome; }).join(", ");
        var vals = [m.valores.escala ? "1:" + m.valores.escala : "", m.valores.nivelDetalhe ? NIVEIS_DETALHE[m.valores.nivelDetalhe] : ""].filter(Boolean).join(" · ");
        var serve = v && self.modelos(est, v.tipo).some(function (x) { return x.id === m.id; });
        return '<tr><td><b>' + escH(m.nome) + "</b>" + (m.ra ? ' <span class="muted">(RA)</span>' : "") + '<br><span class="muted" style="font-size:11px">' + escH(TIPOS[m.tipoVista]) + " · " + escH(vals) + "</span></td>" +
          '<td style="font-size:11px">' + escH(campos) + "</td><td style=\"white-space:nowrap\">" +
          (serve ? '<button class="btn btn-sm" data-mv-ligar="' + escH(m.id) + '">Ligar à vista</button> <button class="btn btn-sm" data-mv-aplicar="' + escH(m.id) + '">Aplicar uma vez</button>' : '<span class="muted" style="font-size:11px">outro tipo de vista</span>') +
          (m.ra ? "" : ' <button class="btn btn-sm" data-mv-excluir="' + escH(m.id) + '">Excluir</button>') + "</td></tr>";
      }).join("");
      var h = '<p class="muted" style="margin:0 0 8px"><b>Ligar</b> = os parâmetros do modelo ficam travados na vista (o "Modelo de vista"). <b>Aplicar uma vez</b> = copia e solta (o "Aplicar propriedades do modelo"). Os modelos RA seguem o Padrão RA de detalhamento.</p>' +
        '<div style="max-height:50vh;overflow:auto"><table class="tbl" style="width:100%;font-size:12px"><thead><tr><th>Modelo</th><th>Controla</th><th></th></tr></thead><tbody>' + linhas + "</tbody></table></div>";
      var botoes = [{ texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } }];
      if (v) botoes.push({ texto: "Criar modelo desta vista…", onClick: function () {
        var nome = global.prompt ? global.prompt("Nome do modelo de vista:", d.nome + " (modelo)") : d.nome + " (modelo)";
        if (!nome) return;
        var m = self.modeloDaVista(self.efetivo(v, est), nome, "mv-" + Date.now().toString(36));
        est.modelos[m.id] = m; self.gravar(); global.UI.fecharModal(); self.abrirModelos(id);
        toast("Modelo de vista “" + m.nome + "” criado a partir desta vista.", "ok");
      } });
      var bg = global.UI.modal("Modelos de vista", h, botoes);
      var raiz = bg && bg.querySelector ? bg : document;
      [].forEach.call(raiz.querySelectorAll("[data-mv-ligar],[data-mv-aplicar],[data-mv-excluir]"), function (b) {
        b.onclick = function () {
          var mid = b.getAttribute("data-mv-ligar") || b.getAttribute("data-mv-aplicar") || b.getAttribute("data-mv-excluir"), m = self.modelo(est, mid);
          if (b.hasAttribute("data-mv-excluir")) {
            delete est.modelos[mid];
            Object.keys(est.vistas).forEach(function (k) { if (est.vistas[k].modeloId === mid) est.vistas[k].modeloId = null; });
            self.gravar(); global.UI.fecharModal(); self.abrirModelos(id); return;
          }
          if (!m || !v) return;
          if (b.hasAttribute("data-mv-ligar")) self.vincularModelo(v, m.id); else { self.aplicarModelo(v, m); }
          self.gravar(); global.UI.fecharModal(); self._redesenhar(id, true); self._repintarProps();
          status(b.hasAttribute("data-mv-ligar") ? "Modelo “" + m.nome + "” ligado a " + d.nome + "." : "Propriedades de “" + m.nome + "” aplicadas a " + d.nome + " (sem ligar).");
        };
      });
      return true;
    },
    /* Gerenciar › Estilos de objeto (leitura da tabela RA) */
    abrirEstilos: function () {
      if (global.BimVistasUI && global.BimVistasUI.abrirEstilos) return global.BimVistasUI.abrirEstilos();
      if (!global.UI || !global.UI.modal) return false;
      var D = this.dados(), cats = obj(D.estilos.categorias), mm = function (n) { var P = D2() && D2().P6; return P ? String(P.penaMm(D.penas, n, 50)).replace(".", ",") : ""; };
      var linhas = Object.keys(cats).map(function (k) {
        var c = cats[k];
        return "<tr><td>" + escH(c.nome) + "</td><td>" + c.penaProj + ' <span class="muted">(' + mm(c.penaProj) + " mm)</span></td><td>" + c.penaCorte + ' <span class="muted">(' + mm(c.penaCorte) + " mm)</span></td><td>" +
          escH(obj(obj(D.estilos.padroesLinha)[c.padraoLinha]).nome || c.padraoLinha) + "</td><td>" + escH(obj(obj(D.estilos.preenchimentos)[c.preenchimento]).nome || "") + "</td></tr>";
      }).join("");
      var penas = (D.penas.escalas || []).map(function (s) { return "<tr><td>1:" + s + "</td>" + arr(D.penas.tabela[String(s)]).map(function (x) { return "<td>" + String(x).replace(".", ",") + "</td>"; }).join("") + "</tr>"; }).join("");
      var cab = ""; for (var i = 1; i <= 16; i++) cab += "<th>" + i + "</th>";
      global.UI.modal("Estilos de objeto RA", '<p class="muted" style="margin:0 0 8px">Padrão RA de detalhamento (NBR 6492 e NBR 16861:2020): pena de projeção e de corte por categoria (mm a 1:50 entre parênteses). Vale em todas as vistas; a Visibilidade/Sobreposição de cada vista muda só nela.</p>' +
        '<div style="max-height:36vh;overflow:auto"><table class="tbl" style="width:100%;font-size:12px"><thead><tr><th>Categoria</th><th>Projeção</th><th>Corte</th><th>Padrão de linha</th><th>Preenchimento</th></tr></thead><tbody>' + linhas + "</tbody></table></div>" +
        '<h4 style="margin:10px 0 4px">Penas (mm de papel)</h4><div style="overflow:auto"><table class="tbl" style="font-size:11px"><thead><tr><th>Escala</th>' + cab + "</tr></thead><tbody>" + penas + "</tbody></table></div>",
        [{ texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } }]);
      return true;
    },
    abrirOrganizacao: function () {
      var self = this, N = NAV(); if (!N || !global.UI || !global.UI.modal) return false;
      var at = N.organizacao(), Dk = VD(), est = this.estado(), aut = Dk && this.ativo() ? (est.auto || (est.auto = Dk.normAuto(null))) : null;
      var hAuto = !aut ? "" : '<fieldset style="border:1px solid var(--linha,#ccc);border-radius:6px;padding:8px 10px;margin-top:12px"><legend><b>Plantas automáticas de cada nível</b></legend><p class="muted" style="margin:0 0 6px;font-size:11.5px">Nascem com o nível, já configuradas. Desmarque as que este projeto não usa.</p>' +
        Dk.KITS.map(function (k) { return '<label style="display:flex;gap:8px;align-items:center;padding:3px 0"><input type="checkbox" data-vd-kit="' + k.id + '"' + (aut.desl[k.id] ? "" : " checked") + "> " + escH(k.grupo) + "</label>"; }).join("") +
        (Object.keys(aut.fora).length ? '<label style="display:flex;gap:8px;align-items:center;padding:6px 0 0"><input type="checkbox" data-vd-voltar> Trazer de volta as ' + Object.keys(aut.fora).length + " que foram excluídas</label>" : "") + "</fieldset>";
      var h = '<p class="muted" style="margin:0 0 10px">Organização do navegador: agrupa as vistas do Navegador de projeto. Fica guardado neste aparelho.</p>' +
        Object.keys(N.ORGANIZACOES).map(function (k) { return '<label style="display:flex;gap:8px;align-items:center;padding:5px 0"><input type="radio" name="p6-org" value="' + k + '"' + (k === at ? " checked" : "") + "> " + escH(N.ORGANIZACOES[k]) + "</label>"; }).join("") + hAuto;
      global.UI.modal("Organização do navegador", h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () { var r = document.querySelector('input[name="p6-org"]:checked');
          if (aut) { [].forEach.call(document.querySelectorAll("[data-vd-kit]"), function (c) { var k = c.getAttribute("data-vd-kit"); if (c.checked) delete aut.desl[k]; else aut.desl[k] = 1; }); var vt = document.querySelector("[data-vd-voltar]"); if (vt && vt.checked) aut.fora = {}; self.gravar(); self.completarAuto(est); }
          global.UI.fecharModal(); if (r) { N.definirOrganizacao(r.value); self._arvore(); status("Navegador organizado: " + N.ORGANIZACOES[r.value] + "."); } } }
      ]);
      return true;
    },

    /* --- clique na vista 2D (ferramentas P6: recorte, chamada, linha de desenho, elevação interior) */
    _pick: null,
    armarPick: function (id, modo) {
      var P = P2(); if (!P || !P._cache[id] || !P._cache[id].el) { toast("Abra a vista primeiro.", "aviso"); return false; }
      this._pick = { id: id, modo: modo, pts: [] };
      P._cache[id].el.setAttribute("data-d2-pick", "1");
      var dica = { recorte: "Região de recorte: clique dois cantos.", chamada: "Chamada de detalhe: clique dois cantos da região.", "chamada-circulo": "Chamada circular: clique o CENTRO e depois um ponto da borda do círculo.", linha: "Linha de detalhe: clique o início e o fim (Esc encerra).", interior: "Elevação interior: clique dentro do cômodo, perto da parede que quer ver.", detalhe: "Detalhe: marque o retângulo (dois cantos, ou aperte, arraste e solte)." }[modo];
      status(dica + " Esc cancela.");
      var self = this;
      if (!this._esc && typeof document !== "undefined") {
        this._esc = function (ev) { if (ev.key === "Escape" && self._pick) { self.cancelarPick(); ev.stopPropagation(); } };
        document.addEventListener("keydown", this._esc, true);
      }
      return true;
    },
    cancelarPick: function () {
      var P = P2(), pk = this._pick; if (!pk) return;
      try { if (P && P._cache[pk.id] && P._cache[pk.id].el) P._cache[pk.id].el.removeAttribute("data-d2-pick"); } catch (e) {}
      this._pick = null;
      if (pk.modo === "detalhe") {
        try { var svD = P._cache[pk.id].el.querySelector(".d2-det-pick"); if (svD) svD.parentNode.removeChild(svD); } catch (e3) {}
        this._barraDetalhe(false);
      }
      status("Ferramenta encerrada.");
    },
    /* gancho no pointerdown do Bim2D: true = o clique era da P6 */
    clique2d: function (id, ev, pt) {
      var pk = this._pick; if (!pk || pk.id !== id || !pt || (ev && ev.button !== 0)) return false;
      pk.pts.push(pt);
      var P = P2();
      if (pk.modo === "detalhe") return this._cliqueDetalhe(id, ev);
      if (pk.modo === "interior") { this.cancelarPick(); if (P && P.criarElevacaoInterior) P.criarElevacaoInterior(id, pt); return true; }
      if (pk.pts.length < 2) { status("Agora o segundo ponto."); return true; }
      var a = pk.pts[0], b = pk.pts[1];
      if (pk.modo === "linha") {
        var v = this.estado().vistas[id];
        if (v) { v.linhas2d = v.linhas2d || {}; v.linhas2d["l" + Date.now().toString(36) + Math.floor(Math.random() * 1e3)] = { x1: r4(a[0]), y1: r4(a[1]), x2: r4(b[0]), y2: r4(b[1]), pena: 3 }; this.gravar(); this._redesenhar(id, true); this._repintarProps(); }
        pk.pts = [b]; status("Linha gravada. Próximo ponto (Esc encerra)."); return true;
      }
      this.cancelarPick();
      if (pk.modo === "chamada-circulo") {   /* centro + ponto da borda -> circulo; o recorte e a caixa dele */
        var rcc = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2));
        if (rcc < 0.05) { toast("Círculo pequeno demais: clique a borda mais longe do centro.", "aviso"); return true; }
        if (P && P.criarChamada) P.criarChamada(id, { x0: r4(a[0] - rcc), y0: r4(a[1] - rcc), x1: r4(a[0] + rcc), y1: r4(a[1] + rcc) }, { forma: "circulo", circ: { cx: r4(a[0]), cy: r4(a[1]), r: r4(rcc) } });
        return true;
      }
      if (Math.abs(b[0] - a[0]) < 0.1 || Math.abs(b[1] - a[1]) < 0.1) { toast("Região pequena demais: clique dois cantos mais afastados.", "aviso"); return true; }
      if (pk.modo === "recorte") {
        var vv = this.vistaObj(id, P.def(id));
        vv.recorte = { ativo: true, visivel: true, x0: r4(Math.min(a[0], b[0])), y0: r4(Math.min(a[1], b[1])), x1: r4(Math.max(a[0], b[0])), y1: r4(Math.max(a[1], b[1])) };
        this.gravar(); this._redesenhar(id, true); this._repintarProps(); status("Região de recorte definida."); return true;
      }
      if (pk.modo === "chamada" && P && P.criarChamada) P.criarChamada(id, { x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]) });
      return true;
    },

    /* --- DETALHE por retângulo (js/detalhecorte.js) ------------------------ */
    /* o último uso, lembrado enquanto o programa está aberto */
    _det: { tipo: "corte", olhar: "auto", escala: "auto" },
    armarDetalhe: function () {
      var P = P2(), g = this._G, st = g && g._bimVxEst ? g._bimVxEst() : null, a = st && P && P.ehVista2d(st.ativa) ? st.ativa : null, d = a ? P.def(a) : null;
      if (!d || d.tipo !== "planta") {   /* sem planta na frente: abre a planta de trabalho antes */
        var pid = g && g._d2PlantaPadrao ? g._d2PlantaPadrao() : null;
        if (!pid) { toast("Abra um modelo primeiro.", "aviso"); return false; }
        g._d2Abrir(pid, (P.def(pid) || {}).nome || "Planta baixa"); a = pid;
      }
      try { if (global.BIM && global.BIM.editarArmar) global.BIM.editarArmar(null); } catch (e) {}
      this.cancelarPick();
      if (!this.armarPick(a, "detalhe")) return false;
      try { var I = global.BimInst, b = global.BIM; this._pick.R = I && b && b.editarEstado ? I.rede(b.editarEstado().estado, b.familiaAvaliar) : null; } catch (eR) { this._pick.R = null; }
      this._barraDetalhe(true);
      return true;
    },
    _barraDetalhe: function (on) {
      var B = global.BimBarraOpcoes, self = this, c = this._det;
      if (!B || !B.externa) return;
      if (!on) { B.externa(null); return; }
      var campos = [
        { id: "tipo", rotulo: "Detalhe em", valor: c.tipo, dica: "Corte: vista em corte com chamadas e cota H. Planta: a chamada de detalhe (entra na numeração das pranchas).",
          opcoes: [{ id: "corte", rotulo: "Corte" }, { id: "iso", rotulo: "Isométrico" }, { id: "planta", rotulo: "Planta" }] },
        { id: "olhar", rotulo: "Olhar", valor: c.olhar, dica: "Para onde o corte olha, na planta.",
          opcoes: [{ id: "auto", rotulo: "Automático" }, { id: "cima", rotulo: "\u2191" }, { id: "baixo", rotulo: "\u2193" }, { id: "esq", rotulo: "\u2190" }, { id: "dir", rotulo: "\u2192" }] },
        { id: "escala", rotulo: "Escala", valor: c.escala, dica: "Automática: a maior em que o desenho cabe em 180 \u00D7 150 mm.",
          opcoes: [{ id: "auto", rotulo: "Automática" }, { id: "5", rotulo: "1:5" }, { id: "10", rotulo: "1:10" }, { id: "20", rotulo: "1:20" }, { id: "25", rotulo: "1:25" }] }
      ];
      if (c.tipo === "iso" && global.DetalheIso) campos.splice(1, 0, { id: "sistemas", rotulo: "Sistemas", valor: c.sistemas || "", dica: "O que o isométrico mostra. \"Uma vista para cada\" cria uma por sistema que existir na região.",
        opcoes: global.DetalheIso.OPCOES.concat([{ id: "cada", rotulo: "Uma vista para cada" }]) });
      B.externa({ rotulo: "Detalhe", campos: campos, mudar: function (k, v) { c[k] = v; if (k === "tipo") self._barraDetalhe(true); self._mostrarDetalhe(); } });
    },
    /* 1º canto guardado; o 2º cria */
    _cliqueDetalhe: function (id, ev) {
      var pk = this._pick, P = P2(), c = this._det;
      if (ev) pk.tela = { x: ev.clientX, y: ev.clientY };
      if (pk.pts.length < 2) { status("Agora o canto oposto (ou arraste e solte)."); return true; }
      var a = pk.pts[0], b = pk.pts[1], ret = { x0: r4(Math.min(a[0], b[0])), z0: r4(Math.min(a[1], b[1])), x1: r4(Math.max(a[0], b[0])), z1: r4(Math.max(a[1], b[1])) };
      if (ret.x1 - ret.x0 < 0.1 || ret.z1 - ret.z0 < 0.1) { pk.pts.pop(); toast("Região pequena demais: marque o canto oposto mais longe.", "aviso"); return true; }
      this.cancelarPick();
      if (c.tipo === "planta") { if (P && P.criarChamada) P.criarChamada(id, { x0: ret.x0, y0: ret.z0, x1: ret.x1, y1: ret.z1 }); return true; }
      if (P && P.criarDetalheArea) P.criarDetalheArea(id, ret, { tipo: c.tipo, olhar: c.olhar, escala: c.escala === "auto" ? null : c.escala, sistemas: c.sistemas || "" });
      return true;
    },
    /* o retângulo AO VIVO: acompanha o mouse e, em corte, já mostra a linha e a seta do olhar */
    mover2d: function (id, ev, pt) {
      var pk = this._pick; if (!pk || pk.modo !== "detalhe" || pk.id !== id || !pt) return;
      pk.ult = pt; this._mostrarDetalhe();
    },
    /* apertar, arrastar e soltar também vale: soltou longe de onde apertou = 2º canto */
    solta2d: function (id, ev, pt) {
      var pk = this._pick; if (!pk || pk.modo !== "detalhe" || pk.id !== id || !pt || !ev || ev.button !== 0 || pk.pts.length !== 1 || !pk.tela) return false;
      if (Math.abs(ev.clientX - pk.tela.x) + Math.abs(ev.clientY - pk.tela.y) < 10) return false;
      pk.pts.push(pt); return this._cliqueDetalhe(id, null);
    },
    _mostrarDetalhe: function () {
      var pk = this._pick, P = P2(), DC = global.DetalheCorte;
      if (!pk || pk.modo !== "detalhe" || !pk.pts.length || !pk.ult || !P || !DC) return;
      var c = P._cache[pk.id]; if (!c || !c.svg || typeof document === "undefined") return;
      var a = pk.pts[0], b = pk.ult, NSV = "http://www.w3.org/2000/svg", g = c.svg.querySelector(".d2-det-pick");
      if (!g) { g = document.createElementNS(NSV, "g"); g.setAttribute("class", "d2-det-pick"); g.setAttribute("style", "pointer-events:none"); c.svg.appendChild(g); }
      var x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), z0 = Math.min(a[1], b[1]), z1 = Math.max(a[1], b[1]);
      var h = '<rect x="' + x0 + '" y="' + z0 + '" width="' + (x1 - x0) + '" height="' + (z1 - z0) + '" style="fill:var(--d2-sel,#1c6fd6);fill-opacity:.08;stroke:var(--d2-sel,#1c6fd6);stroke-width:1.5;stroke-dasharray:6 4" vector-effect="non-scaling-stroke"/>';
      if (this._det.tipo === "corte" && x1 - x0 > 0.05 && z1 - z0 > 0.05) {
        var L = DC.linhaDoRet(pk.R, { x0: x0, z0: z0, x1: x1, z1: z1 }, this._det.olhar), l = L.linha, m = null;
        try { m = c.svg.getScreenCTM(); } catch (eM) { m = null; }
        var u = m && m.a ? 1 / Math.abs(m.a) : 0.01;   /* 1 px na unidade do desenho */
        var dx = L.olhar === "dir" ? 1 : L.olhar === "esq" ? -1 : 0, dz = L.olhar === "baixo" ? 1 : L.olhar === "cima" ? -1 : 0;
        h += '<line x1="' + l.ax + '" y1="' + l.az + '" x2="' + l.bx + '" y2="' + l.bz + '" style="stroke:var(--d2-sel,#1c6fd6);stroke-width:2.5" vector-effect="non-scaling-stroke" class="d2-det-linha"/>';
        [[l.ax, l.az], [l.bx, l.bz]].forEach(function (q) {
          var tx = q[0] + dx * 16 * u, tz = q[1] + dz * 16 * u, nx = -dz * 6 * u, nz = dx * 6 * u;
          h += '<path d="M' + tx + " " + tz + "L" + (q[0] + nx) + " " + (q[1] + nz) + "L" + (q[0] - nx) + " " + (q[1] - nz) + 'Z" class="d2-det-seta" data-olhar="' + L.olhar + '" style="fill:var(--d2-sel,#1c6fd6)"/>';
        });
      }
      g.innerHTML = h;
    },

    /* --- fita (prévia do modelador) --------------------------------------- */
    registrar: function (reg, G) {
      this._G = G || this._G;
      if (!this.ativo() || !global.BimRibbon) return false;
      var self = this, R = global.BimRibbon;
      this.carregarDados();
      R.acrescentar("vista", "Vista", "Criar", [
        { id: "planta-nova", rotulo: "Planta…", icone: "planta", grande: true, dica: "Planta de QUALQUER nível: escolha o(s) nível(is), o tipo (piso, estrutural/fôrma, forro, fundação), o modelo de vista RA, a escala e o nome. Uma vista por nível, sem trocar o Nível atual." },
        { id: "elevacao-vista", rotulo: "Elevação", icone: "casa", grande: true, dica: "Elevação da construção (Norte, Sul, Leste, Oeste): a marca fica na planta, a vista abre numa aba e entra no Navegador › Elevações." },
        { id: "elevacao-interior", rotulo: "Elevação\ninterior", icone: "casa", dica: "Clique dentro do cômodo, perto da parede: a elevação interior olha para ela, recortada pelas paredes do cômodo." },
        { id: "planta-forro", rotulo: "Planta\nde forro", icone: "planta", dica: "Planta de forro refletido do nível de trabalho: corte a 2,30 m olhando para CIMA, desenhada como a planta (o forro, as vigas e a laje acima)." },
        { id: "planta-estrutural", rotulo: "Planta\nestrutural", icone: "estrutura", dica: "Planta estrutural (fôrma) do nível de trabalho, com o modelo de vista Planta Estrutural RA: sem mobiliário, portas e instalações; paredes em meio-tom." },
        { id: "chamada-detalhe", rotulo: "Chamada de\ndetalhe", icone: "alvo", dica: "Desenhe um retângulo na planta ou no corte: a região vira uma vista de detalhe em escala maior (1:20), com a marca na vista-mãe (bolha com o número e, quando a vista está numa folha, o número da folha). Na vista de detalhe, Anotar › texto, nota-chave, linha de detalhe e cota." },
        { id: "chamada-circular", rotulo: "Chamada\ncircular", icone: "alvo", dica: "Chamada de detalhe em CÍRCULO: clique o centro e um ponto da borda. Mesma vista de detalhe (escala própria, anotações, folha), com a marca redonda na vista-mãe." },
        { id: "vista-desenho", rotulo: "Vista de\ndesenho", icone: "regua", dica: "Vista de desenho: um papel em branco em escala, para detalhe típico com linhas de detalhe (sem o modelo)." },
        { id: "duplicar-vista", rotulo: "Duplicar\nvista", icone: "copiar", dica: "Duplica a vista 2D ativa com os mesmos parâmetros e V/G próprio." }
      ]);
      R.acrescentar("vista", "Vista", "Gráficos", [
        { id: "modelos-vista", rotulo: "Modelos\nde vista", icone: "camadas", dica: "Modelos de vista RA (planta arquitetônica, forro, estrutural, fundação, elevação, corte, detalhe, desenho): ligar à vista trava os parâmetros." },
        { id: "visual-pronto", rotulo: "Modelos\nprontos", icone: "pincel", dica: "Modelos de vista prontos, com miniatura: Humanizado, Executivo Leve, Técnico em Cinza e outros. Muda a planta, o corte, a fachada, o 3D e a folha." },
        { id: "vg-vista", rotulo: "Visibilidade/\nGráficos", icone: "olho", dica: "Visibilidade/Sobreposição de gráficos (VV): mostrar, meio-tom, pena e padrão por categoria e por filtro — só nesta vista." },
        { id: "estilos-objeto", rotulo: "Estilos de\nobjeto", icone: "pincel", dica: "Estilos de objeto RA: a pena de projeção e de corte de cada categoria, o padrão de linha e o preenchimento por material (Padrão RA de detalhamento)." },
        { id: "navegador-org", rotulo: "Organizar\nnavegador", icone: "lista", dica: "Organização do navegador: vistas por tipo, por disciplina ou por nível." }
      ]);
      function ativa2d() {
        var g = self._G, st = g && g._bimVxEst ? g._bimVxEst() : null, P = P2();
        return st && P && P.ehVista2d(st.ativa) ? st.ativa : null;
      }
      function plantaTrabalho() {
        var a = ativa2d(), P = P2(), d = a && P ? P.def(a) : null;
        if (d && d.tipo === "planta" && d.nivel) return d.nivel;
        try { var pid = self._G && self._G._d2PlantaPadrao ? self._G._d2PlantaPadrao() : null, dp = pid ? P.def(pid) : null; return dp ? dp.nivel : null; } catch (e) { return null; }
      }
      reg["planta-nova"] = function () { self.abrirCriarPlanta({}); return true; };
      reg["elevacao-vista"] = function () { self.escolherElevacao(); return true; };
      reg["elevacao-interior"] = function () {
        var a = ativa2d(), P = P2(), d = a ? P.def(a) : null;
        if (!d || d.tipo !== "planta") { var pid = self._G && self._G._d2PlantaPadrao ? self._G._d2PlantaPadrao() : null; if (!pid) { toast("Abra um modelo primeiro.", "aviso"); return true; } self._G._d2Abrir(pid, (P.def(pid) || {}).nome || "Planta baixa"); a = pid; }
        self.armarPick(a, "interior"); return true;
      };
      reg["planta-forro"] = function () { var nv = plantaTrabalho(); if (!nv) { toast("Abra um modelo primeiro: a planta de forro é cortada dele.", "aviso"); return true; } P2().criarPlantaP6("forro", nv); return true; };
      reg["planta-estrutural"] = function () { var nv = plantaTrabalho(); if (!nv) { toast("Abra um modelo primeiro.", "aviso"); return true; } P2().criarPlantaP6("estrutural", nv); return true; };
      reg["chamada-detalhe"] = function () {
        var a = ativa2d(), P = P2(), d = a ? P.def(a) : null;
        if (!d || d.tipo === "desenho") { toast("Abra uma planta, corte ou elevação 2D e use a Chamada de detalhe nela.", "aviso"); return true; }
        self.armarPick(a, "chamada"); return true;
      };
      /* ⚠ 17/12/2026 (o Rogério, prancha de referência: "um botão para selecionar uma área e criar o detalhe"): o MESMO comando da Chamada de detalhe, na fita
         da Hidráulica — a chamada vira detalhe da prancha hidrossanitária (na ordem do número, com os sistemas escolhidos no Gerar pranchas). */
      try { R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-detalhe", rotulo: "Detalhe", icone: "alvo", dica: "Desenhe um retângulo na planta em volta do trecho: sai o detalhe em corte, com chamadas e cota H. Na barra de opções, \"Planta\" faz a chamada de detalhe numerada das pranchas (no Gerar pranchas você escolhe os sistemas de cada uma)." }]); } catch (eHd) { /* fita sem a aba: segue */ }
      try { var BDd = global.BimDisciplinas; if (BDd && BDd.declarar) BDd.declarar(["hid-detalhe"], "hidraulica"); } catch (eBd) { /* sem disciplinas */ }
      /* DETALHE por retângulo (js/detalhecorte.js): o mesmo comando na aba Hidrossanitário e na aba Detalhar */
      try { R.acrescentar("vista", "Vista", "Criar", [{ id: "detalhe-area", rotulo: "Detalhe por\nretângulo", icone: "alvo", dica: "Desenhe um retângulo na planta: sai o detalhe em corte, com a parede, o piso, a tubulação inteira, as chamadas e a cota H. Vai para o Navegador e você arrasta para a folha." }]); } catch (eDa) {}
      reg["detalhe-area"] = function () { self.armarDetalhe(); return true; };
      reg["hid-detalhe"] = function () { self.armarDetalhe(); return true; };
      reg["chamada-circular"] = function () {
        var a = ativa2d(), P = P2(), d = a ? P.def(a) : null;
        if (!d || d.tipo === "desenho") { toast("Abra uma planta, corte ou elevação 2D e use a Chamada circular nela.", "aviso"); return true; }
        self.armarPick(a, "chamada-circulo"); return true;
      };
      reg["vista-desenho"] = function () { P2().criarDesenhoP6(); return true; };
      reg["duplicar-vista"] = function () { var a = ativa2d(); if (!a) { toast("Ative uma vista 2D (planta, corte, elevação) para duplicar.", "aviso"); return true; } self.duplicarVista(a); return true; };
      reg["modelos-vista"] = function () { self.abrirModelos(ativa2d()); return true; };
      reg["visual-pronto"] = function () { if (global.BimVisualUI) global.BimVisualUI.abrir(); return true; };
      reg["vg-vista"] = function () {
        var a = ativa2d();
        if (!a) {
          /* V/G NA VISTA 3D: a {3D} e as abas 3D também têm (visível, meio-tom, cor, transparência) */
          var g = self._G, st = g && g._bimVxEst ? g._bimVxEst() : null, a3 = st && st.ativa ? st.ativa : "3d";
          if (self.ehVista3d(a3)) { self.abrirVG(a3); return true; }
          toast("A Visibilidade/Gráficos vale nas vistas 2D (planta, corte, elevação) e na vista 3D: abra uma delas.", "aviso"); return true;
        }
        self.abrirVG(a); return true;
      };
      reg["estilos-objeto"] = function () { self.abrirEstilos(); return true; };
      reg["navegador-org"] = function () { self.abrirOrganizacao(); return true; };
      /* ⚠ VV é um COMANDO da fita (abre o diálogo), não uma ferramenta do editor: em `ATALHOS` o editor ligado "armava" a ferramenta
         fantasma "vg-vista" (cursor de mira, nada acontecia) e engolia a tecla. Em `ATALHOS_CMD` ele chama BimShell.executar("vg-vista"). */
      try { var PV = global.BimPrecisao; if (PV && !(PV.ATALHOS && PV.ATALHOS.VV)) { PV.ATALHOS_CMD = PV.ATALHOS_CMD || {}; if (!PV.ATALHOS_CMD.VV) PV.ATALHOS_CMD.VV = "vg-vista"; } } catch (eA) {}
      this._registrarRamos();
      return true;
    },
    escolherElevacao: function () {
      var P = P2(); if (!P || !global.UI || !global.UI.modal) return false;
      var rot = { norte: "Norte", sul: "Sul", leste: "Leste", oeste: "Oeste" };
      function criar(lista) { global.UI.fecharModal(); var ult = null; lista.forEach(function (dir) { ult = P.criarElevacao(dir, { abrir: false }) || ult; }); if (ult) P.abrir(ult.id); }
      global.UI.modal("Elevação", '<p class="muted" style="margin:0">A marca fica fora do modelo, olhando para ele; a vista abre numa aba e entra em Navegador › Elevações. Norte = para cima na planta.</p>',
        [{ texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } }].concat(Object.keys(rot).map(function (k) { return { texto: rot[k], onClick: function () { criar([k]); } }; }))
          .concat([{ texto: "As quatro", classe: "primary", onClick: function () { criar(["norte", "leste", "oeste", "sul"]); } }]));
      return true;
    },

    /* --- PLANTA… (Vista › Criar, + Criar vista, clique direito num nível) ----
       opts = { nivelIds?: [...] (os marcados ao abrir), tipoId? }. Sem nível
       marcado no opts, vem marcado o Nível atual. Cria sem trocar o Nível atual. */
    abrirCriarPlanta: function (opts) {
      opts = opts || {};
      var self = this, P = P2(), UIx = global.UI;
      if (!P || !UIx || !UIx.modal) return false;
      var NV = []; try { NV = P.niveis(); } catch (e) { NV = []; }
      if (!NV.length) { toast("Esta obra ainda não tem níveis: crie os níveis (Arquitetura › Referência › Níveis) e volte aqui.", "aviso"); return false; }
      var marc = {}; arr(opts.nivelIds).forEach(function (i) { marc[String(i)] = 1; });
      if (!Object.keys(marc).length) {
        var at = null; try { at = global.BimArqUI && global.BimArqUI.nivelAtivo ? global.BimArqUI.nivelAtivo() : null; } catch (e2) { at = null; }
        marc[String(at ? at.id : NV[0].id)] = 1;
      }
      var tp0 = this.tipoPlanta(opts.tipoId) || this.TIPOS_PLANTA[0];
      var st = this._plDlg = { nomeMexido: false };
      var h = '<div class="pl6" style="display:grid;grid-template-columns:auto 1fr;gap:8px 12px;align-items:start;font-size:12.5px">' +
        '<b style="padding-top:2px">Nível(is)</b><div data-pl6="niveis" style="max-height:170px;overflow:auto;border:1px solid var(--borda,#ccc);border-radius:6px;padding:4px 8px">' +
        NV.slice().sort(function (a, b) { return (+b.y || 0) - (+a.y || 0); }).map(function (n) {
          return '<label style="display:flex;gap:6px;align-items:center;padding:3px 0"><input type="checkbox" data-pl6-niv="' + escH(n.id) + '"' + (marc[String(n.id)] ? " checked" : "") + "> " +
            escH(n.nome) + ' <span class="muted">' + ((+n.y || 0) >= 0 ? "+" : "") + (+n.y || 0).toFixed(2).replace(".", ",") + " m</span></label>";
        }).join("") + "</div>" +
        '<label for="pl6-tipo"><b>Tipo</b></label><select id="pl6-tipo" data-pl6="tipo">' +
        this.TIPOS_PLANTA.map(function (t) { return '<option value="' + t.id + '"' + (t.id === tp0.id ? " selected" : "") + ">" + escH(t.rotulo) + "</option>"; }).join("") + "</select>" +
        '<label for="pl6-modelo"><b>Modelo de vista</b></label><select id="pl6-modelo" data-pl6="modelo"></select>' +
        '<label for="pl6-escala"><b>Escala</b></label><div><select id="pl6-escala" data-pl6="escala">' + ESCALAS.map(function (s) { return '<option value="' + s + '"' + (s === 50 ? " selected" : "") + ">1:" + s + "</option>"; }).join("") + "</select>" +
        ' <span class="muted" data-pl6="escala-nota" style="font-size:11px"></span></div>' +
        '<label for="pl6-nome"><b>Nome</b></label><div><input id="pl6-nome" data-pl6="nome" type="text" style="width:100%" value="' + escH(tp0.nome + " — " + this.MARCA_NIVEL) + '">' +
        '<div class="muted" style="font-size:10.5px;margin-top:2px">' + escH(this.MARCA_NIVEL) + " vira o nome de cada nível marcado.</div></div>" +
        "</div>" +
        '<div data-pl6="previa" class="bim-aviso bim-aviso-info" style="margin-top:10px;font-size:12px"></div>' +
        '<p class="muted" style="margin:8px 0 0;font-size:11px">Uma vista por nível marcado, sem trocar o Nível atual. A vista abre numa aba e entra no Navegador no grupo do tipo; depois, em Propriedades, dá para trocar o tipo, o modelo de vista, a faixa da vista e o nome.</p>';
      UIx.modal("Planta", h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); } },
        { texto: "Criar", classe: "primary", onClick: function () { self._plCriarDoDialogo(); } }
      ]);
      var box = document.querySelector("#modal-bg .modal"); if (!box) return true;
      var q = function (k) { return box.querySelector('[data-pl6="' + k + '"]'); };
      q("tipo").onchange = function () { self._plTipoMudou(box, true); };
      q("modelo").onchange = function () { self._plTipoMudou(box, false); };
      q("escala").onchange = function () { self._plPrevia(box); };
      q("nome").oninput = function () { st.nomeMexido = true; self._plPrevia(box); };
      box.querySelectorAll("[data-pl6-niv]").forEach(function (c) { c.onchange = function () { self._plPrevia(box); }; });
      this._plTipoMudou(box, true);
      return true;
    },
    _plLer: function (box) {
      var q = function (k) { return box.querySelector('[data-pl6="' + k + '"]'); }, P = P2(), NV = [];
      try { NV = P.niveis(); } catch (e) { NV = []; }
      var ids = []; box.querySelectorAll("[data-pl6-niv]").forEach(function (c) { if (c.checked) ids.push(c.getAttribute("data-pl6-niv")); });
      return { niveis: NV.map(function (n) { return { id: n.id, nome: n.nome }; }), nivelIds: ids, tipoId: q("tipo").value, modeloId: q("modelo").value || null, escala: q("escala").value, nome: q("nome").value };
    },
    /* trocou o tipo: o modelo RA do tipo vem marcado e o nome acompanha (se não foi mexido) */
    _plTipoMudou: function (box, doTipo) {
      var self = this, est = this.estado(), q = function (k) { return box.querySelector('[data-pl6="' + k + '"]'); };
      var tp = this.tipoPlanta(q("tipo").value) || this.TIPOS_PLANTA[0];
      if (doTipo) {
        var mods = this.modelos(est, tp.tipo);
        q("modelo").innerHTML = '<option value="">&lt;Nenhum&gt;</option>' + mods.map(function (m) { return '<option value="' + escH(m.id) + '"' + (m.id === tp.modelo ? " selected" : "") + ">" + escH(m.nome) + "</option>"; }).join("");
        if (!this._plDlg || !this._plDlg.nomeMexido) q("nome").value = tp.nome + " — " + this.MARCA_NIVEL;
      }
      var mo = this.modelo(est, q("modelo").value), trava = !!(mo && mo.campos && mo.campos.escala && mo.valores && mo.valores.escala);
      if (trava) q("escala").value = String(mo.valores.escala);
      q("escala").disabled = trava;
      q("escala-nota").textContent = trava ? "controlada pelo modelo de vista (escolha <Nenhum> para outra)" : "";
      this._plPrevia(box);
    },
    _plPrevia: function (box) {
      var pv = box.querySelector('[data-pl6="previa"]'); if (!pv) return null;
      var r = this.planejarPlantas(this.estado(), this._plLer(box), this._nomesNativos());
      if (!r.ok) { pv.className = "bim-aviso bim-aviso-alerta"; pv.textContent = r.erro; return r; }
      pv.className = "bim-aviso bim-aviso-info";
      pv.innerHTML = "<b>Vai criar " + r.itens.length + (r.itens.length === 1 ? " vista" : " vistas") + ":</b> " + r.itens.map(function (it) {
        return escH(it.nome) + (it.igual ? ' <span style="color:var(--amarelo)">(já existe uma igual: “' + escH(it.igual) + "”)</span>" : "");
      }).join("; ");
      return r;
    },
    _plCriarDoDialogo: function () {
      var box = document.querySelector("#modal-bg .modal"); if (!box) return null;
      var r = this.planejarPlantas(this.estado(), this._plLer(box), this._nomesNativos());
      if (!r.ok) { toast(r.erro, "aviso"); return null; }
      if (global.UI && global.UI.fecharModal) global.UI.fecharModal();
      return this.criarPlantas(r.itens);
    },
    /* cria as vistas planejadas, abre cada uma numa aba (a última fica na frente) e avisa as repetidas */
    criarPlantas: function (itens) {
      var self = this, P = P2(); if (!P) return [];
      var feitas = arr(itens).map(function (it) {
        return self.criar(it.tipo, { nome: it.nome, nivelId: it.nivelId, modeloId: it.modeloId || null, semModelo: !it.modeloId, escala: it.escala });
      });
      if (!feitas.length) return feitas;
      try { Object.keys(P._cache || {}).forEach(function (k) { var dd = P.def(k); if (dd && dd.tipo !== "desenho") P.redesenhar(k, false); }); } catch (eR) {}
      try { P._avisarMudou(); } catch (eM) {}
      feitas.forEach(function (v) { try { P.abrir(v.id); } catch (eA) {} });
      var rep = arr(itens).filter(function (it) { return it.repetida || it.igual; });
      var msg = (feitas.length === 1 ? "“" + feitas[0].nome + "” criada" : feitas.length + " plantas criadas (" + feitas.map(function (v) { return v.nome; }).join("; ") + ")") + ": está no Navegador › Vistas.";
      toast(msg, "ok"); status(msg);
      if (rep.length) toast("Já existia vista com o mesmo nome ou igual: " + rep.map(function (it) { return "“" + it.nome + "”" + (it.igual ? " (igual a “" + it.igual + "”)" : ""); }).join("; ") + ". As novas ficaram com (2), (3)…", "aviso");
      return feitas;
    },

    /* --- Navegador: o ramo "Vistas" (registro de ramos) ---- */
    _registrarRamos: function () {
      var N = NAV(), self = this; if (!N || this._ramosOk) return;
      this._ramosOk = true;
      N.registrar({ id: "vistas", montar: function (ctx) { return self.ativo() ? self.ramoVistas(ctx) : null; } });
      N.registrar({ id: "legendas", depois: "vistas", montar: function () {
        return self.ativo() ? { id: "legendas", rotulo: "Legendas", icone: "lista", aberto: false, filhos: [{ id: "leg:vazio", rotulo: "Nenhuma — chegam com a anotação (P7); use uma vista de desenho", icone: "regua", fn: function () { var P = P2(); if (P) P.criarDesenhoP6(); } }] } : null;
      } });
      N.registrar({ id: "fam", montar: function () { return self.ativo() ? self.ramoFamilias() : null; } });
      N.registrar({ id: "grupos", depois: "fam", montar: function () {
        return self.ativo() ? { id: "grupos", rotulo: "Grupos", icone: "camadas", aberto: false, filhos: [{ id: "grp:vazio", rotulo: "Nenhum — grupos chegam na P10; conjuntos de seleção em Vista › Conjuntos", icone: "camadas", acao: "conjuntos" }] } : null;
      } });
    },
    /* itens de vista 2D desta obra (nativas + P6), com o que a organização usa */
    itensVistas: function () {
      var r0 = this._itensVistas0();
      var est = this.estado();
      r0.forEach(function (it) { var v = est && est.vistas ? est.vistas[it.id] : null; if (!v) return; if (v.modeloId) it.modeloId = v.modeloId; if (v.etapaProj) it.etapa = v.etapaProj; });   /* ETAPA DO PROJETO */
      return r0;
    },
    _itensVistas0: function () {
      var P = P2(), est = this.estado(), out = [], self = this; if (!P) return out;
      this.completarAuto(est);   /* nível criado, renomeado ou apagado desde a última vez */
      var Dv = VD(), BPv = global.BimPrevia, lic = {}, NV = []; try { NV = P.niveis(); } catch (e) { NV = []; }
      function mostraKit(kid) {
        if (obj(est.auto && est.auto.desl)[kid]) return false;
        if (lic[kid] == null) { try { lic[kid] = !BPv || !BPv.disciplina || !!BPv.disciplina(Dv.kit(kid).disc); } catch (eL) { lic[kid] = true; } }
        return lic[kid];
      }
      NV.forEach(function (n) { var id = P.idPlanta(n.id), v = est.vistas[id]; out.push({ id: id, tipo: "planta", nome: (v && v.nome) || "Planta baixa — " + n.nome, disciplina: v ? v.disciplina : "arquitetura", nivel: n.nome, nivelId: n.id, icone: "planta" }); });
      var CS = []; try { CS = P.cortes(); } catch (e2) { CS = []; }
      CS.forEach(function (c) { var id = P.idCorte(c.id), v = est.vistas[id]; out.push({ id: id, tipo: "corte", nome: (v && v.nome) || "Corte " + c.letra, disciplina: v ? v.disciplina : "arquitetura", icone: "corte" }); });
      Object.keys(est.vistas).forEach(function (k) {
        if (!/^d2v-/.test(k)) return;
        var v = est.vistas[k], nv = NV.filter(function (n) { return String(n.id) === String(v.nivelId); })[0];
        if (Dv && Dv.ehAuto(k) && (!nv || !mostraKit(Dv.kitDoId(k)))) return;   /* automática que o usuário mexeu, de um nível que saiu: fica guardada, sem aparecer */
        out.push({ id: k, kit: Dv ? Dv.kitDaVista(k, v) : null, auto: !!(Dv && Dv.ehAuto(k)), tipo: v.tipo, nome: v.nome, disciplina: self.efetivo(v, est).disciplina, nivel: nv ? nv.nome : "", nivelId: nv ? nv.id : null, interior: !!v.interior, detalhe: !!v.detalhe,
                   icone: { forro: "planta", estrutural: "estrutura", elevacao: "casa", corte: "corte", chamada: "alvo", desenho: "regua" }[v.tipo] || "planta" });
      });
      return out;
    },
    ramoVistas: function (ctx) {
      var self = this, G = (ctx && ctx.G) || this._G, N = NAV(), org = N ? N.organizacao() : "tipo";
      var itV = this.itensVistas(), etp = N && N.etapa ? N.etapa() : "todas";
      if (etp !== "todas" && N.filtrarEtapa) itV = N.filtrarEtapa(itV, etp);   /* ETAPA DO PROJETO: só as vistas da etapa escolhida */
      var nos = this.arvoreVistas(itV, org);
      (function ligar(L) { L.forEach(function (n) {
        if (n.vistaId) {
          var vid = n.vistaId, nm = n.rotulo; n.fn = function () { if (G && G._d2Abrir) G._d2Abrir(vid, nm); };
          /* planta (de piso, forro, estrutural): o clique direito copia o nível dela para cima ou cria outra planta dele */
          if (n.nivelId != null && G && G._nivMenu) n.menu = G._nivMenu(n.nivelId).concat([{ id: "vista-duplicar", rotulo: "Duplicar esta vista", fn: function () { self.duplicarVista(vid); } }]);
          /* C1: o menu da vista no Navegador (Abrir, Renomear/F2, Duplicar nos 3 modos, Aplicar modelo de vista…, Excluir) */
          if (global.BimVistasUI && global.BimVistasUI.menuVista) n.menu = global.BimVistasUI.menuVista(vid, nm, n.menu);
        }
        if (n.filhos) ligar(n.filhos);
      }); })(nos);
      /* as ações de criar, dentro do grupo de cada tipo (e um grupo "Criar vista" com todas) */
      var criar = { id: "p6:criar", rotulo: "+ Criar vista", icone: "mais", aberto: false, filhos: [
        { id: "p6:c:planta", rotulo: "+ Planta… (nível, tipo, modelo)", icone: "planta", fn: function () { self.abrirCriarPlanta({}); } },
        { id: "p6:c:elev", rotulo: "+ Elevação (N, S, L, O)", icone: "casa", fn: function () { self.escolherElevacao(); } },
        { id: "p6:c:forro", rotulo: "+ Planta de forro", icone: "planta", fn: function () { try { global.BimShell.executar("planta-forro"); } catch (e) {} } },
        { id: "p6:c:estr", rotulo: "+ Planta estrutural", icone: "estrutura", fn: function () { try { global.BimShell.executar("planta-estrutural"); } catch (e) {} } },
        { id: "p6:c:corte", rotulo: "+ Corte (traçar na planta)", icone: "corte", fn: function () { try { global.BimShell.executar("corte-2d"); } catch (e) {} } },
        { id: "p6:c:des", rotulo: "+ Vista de desenho", icone: "regua", fn: function () { var P = P2(); if (P) P.criarDesenhoP6(); } }
      ] };
      var v3d = { id: "v3d", rotulo: "Vistas 3D", icone: "cubo", filhos: arr(ctx && ctx.v3d) };
      var filhos = nos.concat([v3d]);
      if (ctx && ctx.pontosDeVista) filhos.push(ctx.pontosDeVista);
      filhos.push(criar);
      return { id: "vistas", rotulo: "Vistas (" + (N ? N.ORGANIZACOES[org] : "todas") + ")", icone: "planta", filhos: filhos };
    },
    ramoFamilias: function () {
      var lista = [], porCat = {}, ordem = [];
      try { var FR = global.FamiliasRA; lista = FR && FR.lista ? arr(FR.listaMenu ? FR.listaMenu() : FR.lista()) : []; } catch (e) { lista = []; }
      var F = global.Familia, nomes = (F && F.CATEGORIAS) || {};
      lista.forEach(function (f) { var c = f.categoria || "generico"; if (!porCat[c]) { porCat[c] = []; ordem.push(c); } porCat[c].push(f); });
      var filhos = ordem.sort().map(function (c) {
        var rot = typeof nomes[c] === "string" ? nomes[c] : (nomes[c] && nomes[c].rotulo) || (c.charAt(0).toUpperCase() + c.slice(1));
        return { id: "famc:" + c, rotulo: rot, icone: "familia", n: porCat[c].length, aberto: false,
                 filhos: porCat[c].map(function (f) { return { id: "fam:" + f.id, rotulo: f.nome, icone: "familia", acao: "familias-param" }; }) };
      });
      if (!filhos.length) return { id: "fam", rotulo: "Famílias", icone: "tabela", acao: "familias" };
      filhos.push({ id: "fam:bib", rotulo: "Abrir a biblioteca de famílias…", icone: "familia", acao: "familias-param" });
      return { id: "fam", rotulo: "Famílias", icone: "tabela", aberto: false, filhos: filhos };
    },

    /* --- utilidades da tela ---------------------------------------------- */
    _redesenhar: function (id, recalcular) { var P = P2(); if (!P || !P._cache[id]) return; try { if (recalcular) P.atualizar(id); else P.redesenhar(id, false); } catch (e) {} },
    _redesenharAbertas: function (recalcular) { var P = P2(), self = this; if (!P) return; Object.keys(P._cache || {}).forEach(function (k) { self._redesenhar(k, recalcular); }); },
    _redesenharPlantas: function () { var P = P2(); if (!P) return; Object.keys(P._cache || {}).forEach(function (k) { var d = P.def(k); if (d && d.tipo === "planta") { try { P.redesenhar(k, false); } catch (e) {} } }); },
    /* ESTILO DA VISTA (20/12/2026): troca modelo de vista, disciplina, V/G e o jeito de desenhar da vista ABERTA, num passo, com redesenho
       imediato. Grava na vista (UMA op "vistaAjuste": Ctrl+Z volta). Devolve true quando a vista mudou. */
    mudarEstilo: function (id, estiloId) {
      var E = EV(), P = P2(), d = P && P.def ? P.def(id) : null; if (!E || !d) return false;
      var v = this.vistaObj(id, d); if (!v || !E.estilo(estiloId)) return false;
      var mudou = false, self = this;
      this.mutar("Estilo da vista", [{ a: "vistas", k: id }], function () { mudou = E.aplicar(v, estiloId, { faixaPadrao: FAIXA_PADRAO }); if (!mudou) return false; });
      if (!mudou) return false;
      this._redesenhar(id, true); this._arvore(); this._repintarProps();
      try { if (global.BimVistasUI && global.BimVistasUI.aoMudar) global.BimVistasUI.aoMudar(); } catch (eU) {}
      status("Estilo da vista: " + E.estilo(estiloId).rotulo + ". Ctrl+Z desfaz.");
      return true;
    },
    _arvore: function () { try { if (this._G && this._G._nivArvore) this._G._nivArvore(); } catch (e) {} },
    _repintarProps: function () { try { if (global.BimShell && global.BimShell.repintarVista) global.BimShell.repintarVista(); } catch (e) {} },
    _renomearAba: function (id, nome) {
      var G = this._G; if (!G) return;
      try {
        var v = G._bimVxAchar && G._bimVxAchar(id); if (v) v.nome = nome;
        var t = G._bimVxTela && G._bimVxTela(id), r = t ? t.querySelector(".bim-tela-rot") : null; if (r) r.textContent = nome;
        if (G._bimVxDocs) G._bimVxDocs();
      } catch (e) {}
      this._arvore();
    },

    /* ============================================================ DESFAZER (01/12/2026, frente C)
       Toda mudança de vista (V/G, modelo de vista, estilo de objeto, criar, duplicar, excluir, renomear…) vira UMA op do editor — "vistaAjuste" —
       com o ANTES e o DEPOIS só do que mudou (mapas vistas/modelos/estilosObj, chave → objeto | null). Ctrl+Z e Ctrl+Y voltam e refazem na mesma
       pilha do modelo (intercalados com as ops de anotação). A op NÃO muda a geometria: o editor não reconstrói a cena por ela (js/bim.js). */
    OP: "vistaAjuste",
    ehOp: function (n) { return n === "vistaAjuste"; },
    /* a forma da op (sem lista dentro de lista: a nuvem recusa) */
    opValida: function (o) {
      if (!o || o.op !== "vistaAjuste" || o.id == null || !Array.isArray(o.muda) || !o.muda.length || o.muda.length > 200) return false;
      var ALVOS = { vistas: 1, modelos: 1, estilosObj: 1, vg3d: 1, visual: 1 };
      return o.muda.every(function (m) {
        return !!m && typeof m === "object" && ALVOS[m.a] === 1 && typeof m.k === "string" && m.k.length > 0 && m.k.length < 120 &&
          (m.antes == null || (typeof m.antes === "object" && !Array.isArray(m.antes))) && (m.depois == null || (typeof m.depois === "object" && !Array.isArray(m.depois))) &&
          !listaEmLista(m.antes) && !listaEmLista(m.depois);
      });
    },
    _snap: function (alvo, chave) { var m = obj(this.estado()[alvo]); return m[chave] != null ? clone(m[chave]) : null; },
    /* mutar(rótulo, chaves, fn): roda fn (que mexe nas chaves dadas), compara ANTES × DEPOIS e, se mudou, grava e empurra a op. O que fn devolve passa
       adiante; fn devolver false = "não era comigo" (nada vira op). */
    mutar: function (rotulo, chaves, fn) {
      var self = this, L = arr(chaves), antes = L.map(function (c) { return self._snap(c.a, c.k); });
      var ret = fn();
      if (ret === false) return ret;
      var muda = [];
      L.forEach(function (c, i) {
        var dep = self._snap(c.a, c.k);
        if (JSON.stringify(antes[i]) !== JSON.stringify(dep)) muda.push({ a: c.a, k: c.k, pv: PENAS_V, antes: antes[i], depois: dep });   /* pv: em que numeração de penas a op foi escrita */
      });
      if (!muda.length) return ret === undefined ? true : ret;
      this.gravar();
      this._empurrarOp(rotulo, muda);
      try { if (global.BimVistasUI && global.BimVistasUI.aoMudar) global.BimVistasUI.aoMudar(); } catch (eU) {}   /* a barra de baixo repinta (escala, recorte) */
      return ret === undefined ? true : ret;
    },
    _empurrarOp: function (rotulo, muda) {
      var b = global.BIM; if (!b || !b.b2Op) return false;
      var o = { op: "vistaAjuste", id: "va-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), rotulo: txt(rotulo).slice(0, 80), muda: muda };
      try { return !!b.b2Op(o); } catch (e) { return false; }
    },
    /* Ctrl+Z / Ctrl+Y: devolve o "antes" (ou refaz o "depois") de cada chave e redesenha */
    restaurar: function (muda, sentido) {
      var e = this.estado(), self = this, abertas = false, nomes = [], sumiram = [], v3 = [], vis = false;
      arr(muda).forEach(function (m) {
        if (m.a === "vg3d" && !e.vg3d) e.vg3d = {};
        if (m.a === "visual") { if (!e.visual) e.visual = {}; vis = true; }
        var mapa = e[m.a]; if (!mapa) return;
        var val = m[sentido === "antes" ? "antes" : "depois"];
        if (val && !(num(m.pv, 0) >= PENAS_V)) val = chaveComPenaNova(m.a, val);   /* op gravada antes da 1.2.625, desfeita agora */
        if (m.a === "vistas" && VD()) VD().marcarFora(e, m.k, val == null);   /* desfazer/refazer a exclusão de uma planta automática */
        if (val == null) { delete mapa[m.k]; if (m.a === "vistas") sumiram.push(m.k); }
        else {
          mapa[m.k] = m.a === "vistas" ? self.normVista(assign({}, val, { id: m.k })) : m.a === "modelos" ? self.normModelo(assign({}, val, { id: m.k })) : m.a === "vg3d" ? V3().normEntrada(val) : m.a === "visual" ? normVisual(val) : self.normEstiloObj(val);
          if ((m.a === "vg3d" || m.a === "visual") && !mapa[m.k]) delete mapa[m.k];
          if (m.a === "vistas") nomes.push(m.k);
        }
        /* V/G da vista 3D: não redesenha plantas — devolve/refaz a sobreposição na cena */
        if (m.a === "vg3d") v3.push(m.k);
        else if (m.a === "visual") return;   /* o modelo de vista pronto: planta, corte, folha e 3D, logo abaixo */
        else if (m.a !== "vistas") abertas = true;
      });
      this.gravar();
      v3.forEach(function (k) { try { self.aplicar3d(k); } catch (eA3) {} });
      if (vis) this._visualMudou();
      var P = P2();
      /* a vista que o Ctrl+Z fez sumir não pode ficar com a aba aberta mostrando um desenho de vista que não existe mais */
      sumiram.forEach(function (k) { try { var G = self._G; if (G && G._bimVxAchar && G._bimVxAchar(k)) G._bimVxFechar(k); } catch (eF) {} });
      if (abertas) this._redesenharAbertas(true);
      else arr(muda).forEach(function (m) { if (m.a === "vistas") self._redesenhar(m.k, true); });
      nomes.forEach(function (k) { try { var v = e.vistas[k]; if (v && v.nome) self._renomearAba(k, v.nome); } catch (eR) {} });
      this._arvore(); this._repintarProps();
      try { if (global.BimVistasUI && global.BimVistasUI.aoMudar) global.BimVistasUI.aoMudar(); } catch (eU) {}
      return true;
    }
  };

  /* ⚠ a op "vistaAjuste" no replay do editor: não faz nada no modelo (o estado das vistas mora à parte, por obra) — ela só existe para o Ctrl+Z/Ctrl+Y */
  function listaEmLista(o) {
    if (Array.isArray(o)) return true;
    if (o && typeof o === "object") { for (var k in o) { if (listaEmLista(o[k])) return true; } }
    return false;
  }
  (function registrarOp() {
    var BE = global.BimEdit; if (!BE && typeof require === "function") { try { BE = require("./bimedit.js"); } catch (e) { BE = null; } }
    if (!BE || !BE.estender) return;
    BE.estender({ nome: "vistaAjuste",
      aplicar: function (o) { return !!(o && o.op === "vistaAjuste"); },
      valida: function (o) { return o && o.op === "vistaAjuste" ? BimModeloVista.opValida(o) : undefined; } });
  })();

  global.BimModeloVista = BimModeloVista;
  if (typeof module !== "undefined" && module.exports) module.exports = BimModeloVista;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
