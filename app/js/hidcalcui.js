/* =====================================================================
 * hidcalcui.js — a TELA do dimensionamento hidrossanitário (fase 1, F6)
 *
 * Painel "Dimensionar hidrossanitário" dentro da aba Instalações do BIM
 * (js/biminstui.js chama HidCalcUI.montar(corpo) ao desenhar o painel; SÓ com a
 * prévia ?previa=hidro — BimPrevia.hidro(), decisão do gerente de 17/10/2026 até o
 * Rogério decidir produto e preço; este arquivo faz parte do grupo "hidro" do
 * index.html, que só baixa ao abrir o painel com a prévia ligada, ver js/carregar.js). O cálculo é dos motores puros (HidDimensionar
 * e filhos, contrato em docs/hidro/CONTRATO.md): aqui só se monta a ENTRADA a
 * partir do modelo do BIM, se mostra o RESULTADO e se chamam o memorial, as
 * planilhas e as pranchas PELO NOME (HidMemorial.gerar, HidPlanilhas.escrever,
 * HidPranchas.gerar/exportar). Módulo ausente → o botão diz "módulo não
 * carregado" na própria tela (nunca falha calada).
 *
 *   a) Programa: uso, porte e alimentação já preenchidos (zero configuração)
 *      e o quadro "aparelhos mínimos × existentes no modelo" com a fonte;
 *   b) Dimensionar → resultado em tabelas, ponto mais desfavorável, avisos e
 *      pendências (Corrigir / Mostrar no 3D) e as cores no 3D por verificação;
 *   c) Aplicar diâmetros → ops instAlterar num LOTE (um Ctrl+Z desfaz tudo);
 *   d) Memorial (HTML imprimível), Planilhas (.xlsx), Pranchas (PDF);
 *   e) Biblioteca: as famílias hid-* (HidFamilias) com filtro por fabricante
 *      e por tipo, para colocar no modelo.
 *
 * ⚠ Pendência nunca aparece como "atendido": "não verificado: falta X".
 * ⚠ Nenhum valor de norma aqui (test-hid-sem-numero-magico varre este arquivo):
 *   só valores INICIAIS de porte da obra, editáveis, marcados hid:ok.
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = typeof document !== "undefined" ? document : null;

  function B() { return global.BIM; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = parseFloat(String(v).replace(",", ".")); return v !== null && v !== "" && isFinite(n) ? n : d; }
  function fmt(n, c) {
    if (n == null || !isFinite(n)) return "—";
    var U = global.Util; if (U && U.fmtNum) return U.fmtNum(n, c == null ? 2 : c);
    var f = Math.pow(10, c == null ? 2 : c); return String(Math.round(n * f) / f).replace(".", ",");   // hid:ok potência de 10 para arredondar casas
  }
  function toast(t, k) { try { if (global.UI && UI.toast) UI.toast(t, k || "info"); } catch (e) {} }
  function rotulo(s) { s = String(s == null ? "" : s).replace(/_/g, " "); return s.charAt(0).toUpperCase() + s.slice(1); }
  function dep(nome) { return global[nome] || null; }

  /* valores INICIAIS do porte da obra (não são norma: o RT confirma). Linha única, marcada. */
  var INICIAL = { pavimentos: 1, area_m2: 100, dormitorios: 3, unidades: 1, funcionarios: 10, trabalhadores: 10, trabalhadores_turno: 10, alunos: 50, leitos: 10, hospedados: 10, hospedes: 10, refeicoes: 50, lugares: 50, vagas: 10 };   // hid:ok porte inicial editável
  var PADRAO_GERAL = INICIAL.unidades;
  var ROTULOS = { area_m2: "Área construída (m²)", dormitorios: "Dormitórios", unidades: "Unidades", funcionarios: "Funcionários", trabalhadores: "Trabalhadores", trabalhadores_turno: "Trabalhadores por turno",
    alunos: "Alunos", leitos: "Leitos", hospedados: "Hospedados", hospedes: "Hóspedes", refeicoes: "Refeições por dia", lugares: "Lugares", vagas: "Vagas" };
  var CASAS_Q = 3, LIMITE_LISTA = 40;   // hid:ok casas decimais da vazão e tamanho da lista na tela (apresentação)
  var CHAVE_LS = "orcapro:hid:entrada";   /* ⚠ a gravação ANTIGA (uma só por computador): só se lê; cada obra grava em CHAVE_LS + ":" + obra — ver ENTRADAS POR OBRA */
  var CORES = { ok: "#2e9e5b", aviso: "#e0a100", falha: "#d33a2c" };   // verde / âmbar / vermelho: ok, não verificado, reprovado
  var FAMILIA_DO_GRUPO = { bacia: "hid-bacia-caixa-acoplada", lavatorio: "hid-lavatorio-coluna", chuveiro: "hid-chuveiro", pia: "hid-pia-cozinha", tanque: "hid-tanque-lavar", mictorio: "hid-mictorio" };
  var RESERVATORIOS = { "ra-caixa-dagua": 1, "hid-caixa-dagua": 1, "hid-reservatorio-tanque": 1 };

  /* ------------------------------------------------------------------ estado da tela */
  var E = {
    uso: null, valores: {}, populacao: "",
    alim: { tipo: null, nivelAgua: "", nivelAguaMax: "", pressao_kpa: "", ponto: "", conector: "" },
    rec: { ligado: false, nivelSuccao: "", nivelChegada: "", cotaBomba: "", trechosSuccao: "", trechosRecalque: "" },
    /* V12: opções da água fria e do esgoto que o motor já lê (opcoes.golpe.<aparelho>.tempoFechamento_s e opcoes.descargasQuentes) e não tinham campo na tela */
    opcAF: { tempoBacia: "", tempoMictorio: "", maquinaAquecimento: false },
    rota: { sel: null, dest: {}, piso: "", params: {}, terreo: false, atravessarViga: false, res: null, opsNaProposta: null, aplicada: null, previaI: null, previa: null, sug: false, idsAplicados: [], avisosInclinacao: null },
    /* água quente / pluvial / incêndio: padrões preenchidos ("zero configuração"); o RT confere e edita */
    aq: { ligado: false, tipo: "passagem", energia: "gas", aquecedor: "", coletor: "", tempoRecuperacao: "", volume: "", perda: "", limitador: true, limitadorConfirmado: false, isolamento: false },
    ap: { ligado: false, cidade: "", situacao: "cobertura", intensidade: "", fonteIntensidade: "", areaCobertura: "" },
    inc: { ligado: false, ocupacao: "", area: "", altura: "", carga: "", construidaAte2005: false, nivelMax: "", extintorCap: "", ch: { risco: "", metodo: "calculo", k: "", peDireito: "", defletor: "", obstrucoes: "", areaSistema: "" }, d2: {}, confirmacoes: [], cfItem: "", cfJust: "", cfResp: "" },
    tr: { ligado: false, tipo: "fossa", padrao: "", tMedia: "", tMesFrio: "", limpezaAnos: "", ensaios: "", percMedia: "", camadas: "", lencol: "", vazao: "", ox: "", oy: "", oz: "" },
    ind: { ligado: false, fluido: "ar", estado: "saturado", temperatura: "", pressao: "", material: "aco_carbono", servico: "" },
    tpl: { id: "", antes: null, mudancas: [], decisoes: [], nome: "", avisos: [] }, clima: null, hidTemplate: null,
    destinosAP: {},   // área → calha escolhida pelo "Corrigir" do aviso de área sem destino
    resultado: null, opsNoCalculo: null, modeloNoCalculo: null, msg: null, memorialHtml: null, memorial: null,
    lib: { fab: "", fam: "", busca: "" }, _raiz: null, _indice: null,
    /* CÁLCULO VIVO (js/hidcalcvivo.js, 15/11/2026): a análise do último cálculo, o liga/desliga do "Calcular sozinho" e os <details> abertos pelo usuário */
    vivo: null, vivoPontas: {}, auto: true, ui: { det: {} }, _autoChave: null, _autoQuieto: 0, _autoTimer: null, _autoOcupado: false, _autoUltimo: 0, _pintouPressao: false
  };
  var CHAVE_AUTO = "orcapro:hid:auto";   /* "0" = desligado; ausente = ligado (padrão) */
  function lerAuto() { try { E.auto = global.localStorage.getItem(CHAVE_AUTO) !== "0"; } catch (e) {} }
  function salvarAuto() { try { global.localStorage.setItem(CHAVE_AUTO, E.auto ? "1" : "0"); } catch (e) {} }

  /* ⚠ ENTRADAS DO CÁLCULO POR OBRA (25/12/2026). Roteiro do defeito: a gravação era UMA por computador. Quem calculava a obra A com a água a 8,95 m e abria a
     obra B, de caixa a 5,40 m, recebia na B os 8,95 m, os moradores, a cidade da chuva e o aquecedor da A: a pressão da B saía 35 kPa acima da real, sem aviso
     nenhum — e ia assim para o memorial e as pranchas. Agora cada obra guarda as suas. A gravação antiga fica parada: a obra que já existia quando esta versão
     chegou ao computador parte dela (é o que ela mostrava antes); obra criada depois nasce com os valores iniciais. */
  var CHAVE_DESDE = CHAVE_LS + ":desde";
  var GRUPOS_ENTRADA = ["alim", "rec", "aq", "ap", "inc", "tr", "ind", "opcAF"];
  function entradasDaObra() { var o = { uso: E.uso, valores: E.valores, populacao: E.populacao }; GRUPOS_ENTRADA.forEach(function (g) { o[g] = E[g]; }); return o; }
  var INICIO_ENTRADA = JSON.stringify(entradasDaObra()), INICIO_ROTA = JSON.stringify(E.rota), INICIO_TPL = JSON.stringify(E.tpl);
  var obraNaTela = null;   /* de qual obra são as entradas que estão em E (null: ainda não li nenhuma) */
  function obraAberta() { var g = global.Gestao; return String((g && g._bimSel) || "geral"); }
  function chaveDaObra(ob) { return CHAVE_LS + ":" + ob; }
  /* o dia em que esta versão chegou ao computador (gravado na 1ª carga do módulo): é ele que separa a obra antiga, que parte da gravação antiga, da nova */
  function desde() {
    var d = null;
    try { d = global.localStorage.getItem(CHAVE_DESDE); if (!d) { d = new Date().toISOString(); global.localStorage.setItem(CHAVE_DESDE, d); } } catch (e) {}
    return d;
  }
  function obraAntiga(ob) {
    if (ob === "geral") return true;
    var o = null, d = desde();
    try { o = global.Store && global.Auth ? Store.obter(Auth.empresaId(), "obras", ob) : null; } catch (e) { o = null; }
    return !o || !o.criadoEm || !d || String(o.criadoEm) < String(d);
  }
  function salvarLS() { try { global.localStorage.setItem(chaveDaObra(obraNaTela || obraAberta()), JSON.stringify(entradasDaObra())); } catch (e) {} }
  function lerLS(ob) {
    try {
      var t = global.localStorage.getItem(chaveDaObra(ob)); if (!t && obraAntiga(ob)) t = global.localStorage.getItem(CHAVE_LS);
      var o = JSON.parse(t || "null"); if (!o) return;
      if (o.uso) E.uso = o.uso; if (o.valores) E.valores = o.valores; if (o.populacao != null) E.populacao = o.populacao;
      GRUPOS_ENTRADA.forEach(function (g) { if (o[g]) Object.keys(o[g]).forEach(function (k) { E[g][k] = o[g][k]; }); });
    } catch (e) {}
  }
  /* trocou a obra: as entradas, o resultado, a proposta do Traçar e as cores do cálculo da anterior não valem para esta */
  function zerarDaObra() {
    var p = JSON.parse(INICIO_ENTRADA); Object.keys(p).forEach(function (k) { E[k] = p[k]; });
    E.rota = JSON.parse(INICIO_ROTA); E.tpl = JSON.parse(INICIO_TPL); E.clima = null; E.hidTemplate = null; E.destinosAP = {};
    E.resultado = null; E.conf = null; E.opsNoCalculo = null; E.chave = null; E.modeloNoCalculo = null; E.vivo = null; E.vivoPontas = {};
    E.memorialHtml = null; E.memorial = null; E.msg = null; E.afConfirmado = null; E.dnAceito = null; E._autoFeito = null;
    if (global.BimInstUI && global.BimInstUI._corVerif) global.BimInstUI._corVerif = null;
  }
  /* só leitura: as entradas salvas da obra aberta, sem escolher padrão nenhum. Todo caminho do cálculo passa por aqui antes de ler E */
  function carregarPrefs() {
    var ob = obraAberta(), primeira = obraNaTela === null;
    if (ob === obraNaTela) return;
    if (!primeira) zerarDaObra();
    obraNaTela = ob; lerLS(ob);
    if (primeira) lerAuto();
  }

  /* ------------------------------------------------------------------ o modelo do BIM */
  function modelo() {
    var b = B(); if (!b || !b.editarEstado) return null;
    var est = b.editarEstado(); if (!est || !est.estado) return null;
    return { estado: est.estado, ops: est.ops, avaliarFam: function (f, t, i) { return b.familiaAvaliar(f, t, i); } };
  }
  function pavimentos() {
    var out = [];
    try {
      var L = global.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : null;
      arr(L).forEach(function (n) { if (n && isFinite(n.elevacao) && !/terreno|funda|sondag|cobertura|telhado/i.test(n.nome || "")) out.push({ nome: n.nome || "Nível", cota: n.elevacao }); });
    } catch (e) {}
    return out;
  }
  function usos() {
    var NR = dep("HidNormas"), v = {}, out = [];
    if (!NR) return out;
    ["programa.consumo_per_capita", "programa.populacao", "programa.aparelhos_minimos"].forEach(function (k) {
      try { arr(NR.linhas(k)).forEach(function (l) { if (l.uso && l.uso !== "*" && !v[l.uso]) { v[l.uso] = 1; out.push(l.uso); } }); } catch (e) {}
    });
    return out;
  }
  function basesDoUso(uso) {
    var NR = dep("HidNormas"), v = {}, out = [];
    if (!NR || !uso) return out;
    ["programa.populacao", "programa.consumo_per_capita", "programa.aparelhos_minimos"].forEach(function (k) {
      try { arr(NR.linhas(k, { uso: uso })).forEach(function (l) { var b = l.base; if (b && b !== "pessoa" && b !== "populacao" && !v[b]) { v[b] = 1; out.push(b); } }); } catch (e) {}
    });
    return out;
  }
  function rotuloBase(b) { return ROTULOS[b] || rotulo(String(b).replace(/\./g, " – ")); }
  function valorBase(b) { if (E.valores[b] != null && E.valores[b] !== "") return E.valores[b]; return INICIAL[b] != null ? INICIAL[b] : PADRAO_GERAL; }

  function reservatorios(m) {
    var out = [];
    if (!m) return out;
    arr(m.estado.familias).forEach(function (f) { if (RESERVATORIOS[f.famId]) out.push({ id: f.id, famId: f.famId, conector: f.id + ":saida" }); });
    return out;
  }
  /* NÍVEL D'ÁGUA FORA DA CAIXA (25/12/2026): a água não pode estar acima nem abaixo do corpo da caixa. O nível informado que não cabe em nenhuma caixa do modelo
     (a caixa mudou de altura depois, ou o número veio de outra obra) não entra na conta: vale o mais desfavorável, e o aviso diz os dois números. Devolve a faixa
     da caixa mais perto (null: cabe, não há nível informado ou o modelo não tem caixa para conferir) */
  var FOLGA_NIVEL_M = 0.02;   // hid:ok folga de digitação do nível (2 cm)
  function foraDaCaixa(m, nivel) {
    if (nivel == null || !m || typeof m.avaliarFam !== "function") return null;
    var faixas = [], cabe = false;
    arr(m.estado && m.estado.familias).forEach(function (f) {
      if (!f || !RESERVATORIOS[f.famId]) return;
      var av = null, h, y; try { av = m.avaliarFam(f.famId, f.tipoId, f.inst); } catch (e) { av = null; }
      h = av && av.valores ? num(av.valores.Altura, null) : null; y = num(f.inst && f.inst.y != null ? f.inst.y : f.y, null);
      if (h == null || y == null) { cabe = true; return; }   /* caixa sem altura na ficha: não há como conferir */
      if (nivel >= y - FOLGA_NIVEL_M && nivel <= y + h + FOLGA_NIVEL_M) cabe = true;
      faixas.push({ id: f.id, y0: y, y1: y + h, dist: nivel < y ? y - nivel : nivel - y - h });
    });
    if (cabe || !faixas.length) return null;
    return faixas.sort(function (a, b) { return a.dist - b.dist; })[0];
  }
  function textoFora(qual, nivel, fx) { return "nível d'água " + qual + " informado (" + fmt(nivel, 2) + " m) fora da caixa d'água do modelo (de " + fmt(fx.y0, 2) + " a " + fmt(fx.y1, 2) + " m)"; }
  function pontasAF(m) {
    var out = [], BI = dep("BimInst");
    if (!m || !BI) return out;
    try {
      /* PROJETO INTELIGENTE: a ESPERA do barrilete (ponta que "continua", js/hidambiente.js) também é ponto de alimentação; a
         descida da válvula (descarga, js/hidkit.js) não entra */
      var est = m.estado, HKp = dep("HidKit"); if (HKp) { try { var bP = B(); est = HKp.paraCalculo(m.estado, bP && bP.editarOps ? bP.editarOps() : []); } catch (eP) { est = m.estado; } }
      var R = BI.rede(est, m.avaliarFam), sis = {};
      R.trechos.forEach(function (t) { sis[t.id] = t.sistema; });
      R.pontasLivres.forEach(function (p) { if (sis[p.trecho] === "agua_fria") out.push({ rot: "trecho " + p.trecho + " (" + fmt(p.x, 2) + "; " + fmt(p.y, 2) + "; " + fmt(p.z, 2) + ")", ponto: { x: p.x, y: p.y, z: p.z } }); });
      arr(R.continuacoes).forEach(function (p) { if (sis[p.trecho] === "agua_fria") out.push({ rot: "espera " + p.trecho + " (" + fmt(p.x, 2) + "; " + fmt(p.y, 2) + "; " + fmt(p.z, 2) + ")", ponto: { x: p.x, y: p.y, z: p.z } }); });
    } catch (e) {}
    return out;
  }
  function garantirUso() {
    carregarPrefs();
    var us = usos();
    if (!E.uso || us.indexOf(E.uso) < 0) E.uso = us.indexOf("residencial_unifamiliar") >= 0 ? "residencial_unifamiliar" : (us[0] || null);
    if (E.valores.pavimentos == null || E.valores.pavimentos === "") { var pv = pavimentos().length; E.valores.pavimentos = pv > 0 ? pv : INICIAL.pavimentos; }
  }
  function garantirPadroes(m) {
    garantirUso();
    /* ⚠ HID-R00 (21/12/2026): o tipo escolhido SOZINHO (sem caixa no modelo → rede pública) ficava grudado depois que a caixa d'água entrou no modelo —
       o cálculo seguia pedindo "pressão disponível da rede pública" com a caixa ali. O automático acompanha o modelo; o que a pessoa escolheu, fica. */
    /* migração (revisão item 5): alimentação gravada ANTES desta regra (sem tipoAuto) como "rede_publica" com caixa d'água no modelo — era o tipo
       automático grudado; segue o modelo e o aviso diz o que mudou (a pessoa volta para rede pública no painel, e aí fica) */
    if (E.alim.tipoAuto === undefined && E.alim.tipo === "rede_publica" && reservatorios(m).length) { E.alim.tipoAuto = true; E.alim.avisoMigracao = "Origem da água: estava \"rede pública\" (gravada antes da caixa d'água entrar no modelo); com a caixa no modelo passou a ser o reservatório. Se a água vem mesmo direto da rede, escolha \"Rede pública\" no painel."; }
    if (!E.alim.tipo || E.alim.tipoAuto) { E.alim.tipo = reservatorios(m).length ? "reservatorio" : "rede_publica"; E.alim.tipoAuto = true; }
    padroesSistemas();
  }

  /* ------------------------------------------------------------------ a ENTRADA do cálculo */
  function programaEntrada() {
    var p = { uso: E.uso, pavimentos: num(E.valores.pavimentos, INICIAL.pavimentos) };
    basesDoUso(E.uso).forEach(function (b) {
      var partes = b.split("."), alvo = p, k;
      for (k = 0; k < partes.length - 1; k++) { alvo[partes[k]] = alvo[partes[k]] && typeof alvo[partes[k]] === "object" ? alvo[partes[k]] : {}; alvo = alvo[partes[k]]; }
      alvo[partes[partes.length - 1]] = num(valorBase(b), null);
    });
    if (num(E.populacao, null) != null) p.populacao = num(E.populacao, null);
    return p;
  }
  function ids(txt) { return String(txt || "").split(/[\s,;]+/).filter(Boolean); }
  /* V12 — o golpe de aríete e a descarga quente da máquina de lavar na tela. PURA (testável sem navegador): do estado dos campos + o modelo → o pedaço de `opcoes`.
     · tempo de fechamento (s) por aparelho de fechamento rápido: VAZIO = nada é enviado e o motor segue como sempre (atende por premissa da NBR 15857 / informativo, com o aviso que já existe);
       valor ≤ 0 ou ilegível também não é enviado (nunca um tempo suposto);
     · "com aquecimento" da máquina de lavar roupa: padrão NÃO; sim → as esperas de máquina do modelo entram em opcoes.descargasQuentes (a regra de tubo/descarga quente é do hides.js) */
  var GOLPE_CAMPOS = [{ campo: "tempoBacia", aparelho: "bacia_valvula", rot: "Válvula de descarga (bacia) — tempo de fechamento (s)" }, { campo: "tempoMictorio", aparelho: "mictorio_valvula", rot: "Mictório com válvula — tempo de fechamento (s)" }];
  function opcoesAF(estado, S) {
    S = S || E.opcAF; var o = {};
    GOLPE_CAMPOS.forEach(function (g) {
      var t = num(S[g.campo], null);
      if (t != null && t > 0) { o.golpe = o.golpe || {}; o.golpe[g.aparelho] = { tempoFechamento_s: t }; }
    });
    if (S.maquinaAquecimento === true) {
      var ids = arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return k && k.peca === "espera_maquina"; }).map(function (k) { return k.id; });
      if (ids.length) o.descargasQuentes = ids;
    }
    return o;
  }
  function htmlOpcoesAF(m) {
    var a = E.opcAF, h = '<div data-hid="opc-af" style="margin-top:8px"><b>Golpe de aríete e máquina de lavar</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
    GOLPE_CAMPOS.forEach(function (g) { h += campo(g.rot, "af:" + g.campo, a[g.campo], ' placeholder="vazio = por premissa"'); });
    h += "</div>" + '<p class="muted" style="font-size:11.5px;margin:2px 0">Tempo do fabricante da válvula. Vazio: o cálculo segue como antes (a bacia atende por premissa da NBR 15857, com o aviso; o mictório fica informativo).</p>';
    var nM = arr(m && m.estado && m.estado.instalacoes && m.estado.instalacoes.pecas).filter(function (k) { return k && k.peca === "espera_maquina"; }).length;
    h += caixa("af:maquinaAquecimento", "Máquina de lavar roupa com aquecimento (descarga quente)", a.maquinaAquecimento) +
      '<p class="muted" style="font-size:11.5px;margin:2px 0">' + (nM ? "Padrão: não (as máquinas comuns descarregam água fria). Marcado, o ramal de esgoto da espera (" + nM + " no modelo) é conferido para descarga quente (série reforçada, NBR 5688)." : "Nenhuma espera de máquina de lavar no modelo.") + "</p></div>";
    return h;
  }
  var PRESSAO_REDE_PREMISSA_KPA = 100;   // hid:ok ABNT NBR 12218:2017 5.3.1 — pressão dinâmica mínima na rede pública (premissa nomeada, conferida no PDF da biblioteca da RA)
  function entrada(m) {
    var al = { tipo: E.alim.tipo === "rede_publica" ? "rede_publica" : "reservatorio" };
    if (al.tipo === "rede_publica") {
      al.pressao_kpa = num(E.alim.pressao_kpa, null);
      /* sem a pressão informada o cálculo não trava: roda com a premissa NOMEADA (NBR 12218:2017 5.3.1, pressão dinâmica mínima na rede de
         distribuição) e o memorial/aviso diz que é premissa a confirmar com a concessionária (HID-R00, 21/12/2026) */
      if (al.pressao_kpa == null && !E.alim.tipoAuto) { al.pressaoPremissa_kpa = PRESSAO_REDE_PREMISSA_KPA; al.pressaoPremissaFonte = "pressão dinâmica mínima da rede de distribuição, ABNT NBR 12218:2017 5.3.1"; }
      var pt = pontasAF(m).filter(function (x) { return x.rot === E.alim.ponto; })[0] || pontasAF(m)[0];
      if (pt) al.ponto = pt.ponto;
    } else {
      var nMin = num(E.alim.nivelAgua, null), nMax = num(E.alim.nivelAguaMax, null), fMin = foraDaCaixa(m, nMin), fMax = foraDaCaixa(m, nMax);
      if (nMin != null && !fMin) al.nivelAgua = nMin;
      if (nMax != null && !fMax) al.nivelAguaMax = nMax;
      if (fMin) al.motivoSemNivel = textoFora("mínimo", nMin, fMin) + ": não entrou na conta; considerado na cota da saída do reservatório (o mais desfavorável)";
      if (fMax) al.motivoSemNivelMax = textoFora("máximo", nMax, fMax) + ": não entrou na conta; considerado o topo da caixa";
      var rs = reservatorios(m);
      if (rs.length > 1 && E.alim.conector) al.conector = E.alim.conector;
    }
    var en = { modelo: { estado: m.estado, avaliarFam: m.avaliarFam }, alimentacao: al, programa: programaEntrada(), pavimentos: pavimentos(), opcoes: opcoesAF(m.estado) };
    if (E.rec.ligado) {
      en.recalque = { nivelSuccao: num(E.rec.nivelSuccao, null), nivelChegada: num(E.rec.nivelChegada, null), cotaBomba: num(E.rec.cotaBomba, null),
                      trechosSuccao: ids(E.rec.trechosSuccao), trechosRecalque: ids(E.rec.trechosRecalque) };
    }
    var ct = entradaTR(), cd = entradaIND(m);
    if (ct) en.tratamento = ct;
    if (cd) en.industrial = cd;
    /* PROJETO INTELIGENTE (js/hidkit.js): a válvula de descarga e a torneira da pia/tanque são o PONTO do aparelho; a descida
       da válvula é descarga (fora da rede pressurizada); as decisões automáticas vão ao memorial */
    var HK = dep("HidKit"), HKU = dep("HidKitUI"), opsK = null;
    if (HK) { try { var bK = B(); opsK = m.opsK || (bK && bK.editarOps ? bK.editarOps() : null); } catch (eK) { opsK = null; } }   /* m.opsK: o Traçar calcula SOBRE o lote ainda não gravado (js/hiddncoerente.js) */
    if (HK && opsK) {
      en.modelo.estado = HK.paraCalculo(m.estado, opsK);
      en.modelo.estadoBruto = m.estado;   /* N23: o modelo inteiro (a entrada e o extravasor da caixa, fora da rede do cálculo) — separação atmosférica medida */
      var fz = HK.aparelhosForcados(opsK); if (Object.keys(fz).length) en.aparelhos = fz;
      var tv = HK.travados(opsK); if (tv.length) en.opcoes.travados = arr(en.opcoes.travados).concat(tv);
      if (HKU && HKU.decisoes) en.decisoesAutomaticas = HKU.decisoes(m.estado, m.avaliarFam, opsK);
    }
    /* PROJETO COM MEMORIAL DE CÁLCULO (18/10/2026): peça "só desenho" vira aviso com Corrigir e pendência do memorial */
    var HBm = dep("HidBiblioteca"); if (HBm && HBm.memorialDoProjeto) en.memorial = !!HBm.memorialDoProjeto();
    var cq = entradaAQ(m), cp = entradaAP(m), ci = entradaINC(m);
    if (cq) en.aguaQuente = cq;
    if (cp) en.pluvial = cp;
    if (ci) en.incendio = ci;
    return en;
  }

  /* quadro "aparelhos mínimos × existentes": o programa sozinho, sem rodar a rede */
  function quadro(m) {
    var PG = dep("HidPrograma"), NR = dep("HidNormas"), AF = dep("HidAF");
    if (!PG || !NR || !AF || !m || !E.uso) return null;
    var noModelo = {};
    arr(m.estado.familias).forEach(function (f) { var g = AF.grupoDaFamilia(f.famId); if (g) noModelo[g] = (noModelo[g] || 0) + 1; });
    try { return PG.calcular(programaEntrada(), NR.contexto(), noModelo); } catch (e) { return null; }
  }

  /* ------------------------------------------------------------------ cores no 3D */
  function corDoStatus(s) { return s === "ok" ? CORES.ok : (s === "reprovado" ? CORES.falha : CORES.aviso); }
  var PESO = { ok: 0, pendente: 1, reprovado: 2 };   // hid:ok ordem de gravidade para escolher a pior cor
  /* O pior estado de cada TRECHO: o do próprio trecho, o das verificações cujo alvo é ele ou o aparelho/peça ligado a ele
     (o desconector "bac" pinta o ramal de descarga da bacia) e o dos avisos de erro (reprovado) e de aviso (não verificado). */
  function estadosPorTrecho(R, m) {
    var pior = {}, alvoParaTrechos = {}, BI = dep("BimInst");
    function sobe(id, st) { if (id == null) return; if (pior[id] == null || PESO[st] > PESO[pior[id]]) pior[id] = st; }
    if (m && BI) { try { BI.rede(m.estado, m.avaliarFam).ligacoes.forEach(function (l) { [l.famInst, l.alvo].forEach(function (k) { if (k != null) (alvoParaTrechos[k] = alvoParaTrechos[k] || []).push(l.trecho); }); }); } catch (e) {} }
    function paraTrechos(id, st) { sobe(id, st); arr(alvoParaTrechos[id]).forEach(function (t) { sobe(t, st); }); }
    ["agua_fria", "esgoto"].forEach(function (s) { arr(R && R.sistemas && R.sistemas[s] && R.sistemas[s].trechos).forEach(function (t) { sobe(t.id, t.status || "pendente"); }); });
    arr(R && R.verificacoes).forEach(function (v) { if (v.status !== "ok") paraTrechos(v.alvo, v.status === "recomendacao" ? "pendente" : v.status); });
    arr(R && R.avisos).forEach(function (a) { if (a.gravidade === "info") return; arr(a.elementos).forEach(function (id) { paraTrechos(id, a.gravidade === "erro" ? "reprovado" : "pendente"); }); });
    return pior;
  }
  function aplicarCores(R) {
    var mapa = {}, U = global.BimInstUI;
    if (R) { var pior = estadosPorTrecho(R, modelo()); Object.keys(pior).forEach(function (id) { mapa[id] = corDoStatus(pior[id]); }); }
    if (U) { U._corVerif = R ? mapa : null; try { var b = B(); if (b && b.editarReconstruir) b.editarReconstruir(); } catch (e) {} }
    return mapa;
  }

  /* ------------------------------------------------------------------ ações */
  /* J1: ASSINATURA do modelo no instante do cálculo (hash do que o cálculo lê). Modelo diferente → saídas e Aplicar BLOQUEADOS. */
  function hashTxt(t) { var h = 5381, i; for (i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return String(h) + ":" + t.length; }   // hid:ok hash djb2 (identificação, não norma)
  function assinatura(m) {
    if (!m || !m.estado) return "";
    var est = m.estado;
    var o = { i: est.instalacoes, f: arr(est.familias).map(function (f) { return [f.id, f.famId, f.tipoId, f.x, f.y, f.z, f.rotY, f.inst]; }),
              a: arr(est.ambientes).map(function (a) { return [a.id, a.calc && a.calc.area, a.calc && a.calc.base, a.calc && a.calc.contorno]; }), t: est.telhados, c: est.coberturas };
    try { return hashTxt(JSON.stringify(o)); } catch (e) { return String(m.ops); }
  }
  /* a VERSÃO do que se calcula (22/12/2026, revisão do Codex): o modelo, a obra aberta e as entradas do cálculo (alimentação, pressão, programa…).
     É ela que amarra o resultado, o aceite "gerar com os diâmetros do desenho" e a confirmação da água fria */
  function chaveCalculo(m) {
    m = m || modelo(); if (!m) return "";
    var ent = "";
    try { var en = entrada(m), o = {}; Object.keys(en).forEach(function (k) { if (k !== "modelo") o[k] = en[k]; }); ent = hashTxt(JSON.stringify(o)); } catch (e) { ent = "?"; }
    return assinatura(m) + "|" + String((global.Gestao && global.Gestao._bimSel) || "") + "|" + ent;
  }
  function modeloMudou() { var m = modelo(); return !!(E.resultado && m && E.opsNoCalculo != null && assinatura(m) !== E.opsNoCalculo); }
  function bloqueadoPorModelo() {
    if (!modeloMudou()) return false;
    E.msg = { k: "aviso", t: "O modelo mudou desde o cálculo — Dimensionar de novo. Memorial, planilhas, pranchas, manual e Aplicar ficam bloqueados até lá." };
    redesenhar();
    return true;
  }

  /* ---------------------------------------------------------------- CÁLCULO VIVO (js/hidcalcvivo.js, 15/11/2026)
     Pedido do Rogério: "os cálculos rodam sozinhos, mostram montante/jusante, o resultado no 3D com a pressão (passou = verde, não passou =
     vermelho), onde perde pressão e a solução". A análise sai do MESMO resultado do dimensionar(); aqui só a fiação. */
  function simularOps(ops, comDnDoDesenho) {   /* o cálculo COM as ops, sem gravar no modelo (o ganho de uma solução de DN) */
    var m = modelo(), HD = dep("HidDimensionar"), BE = dep("BimEdit"), b = B(); if (!m || !HD || !BE || !b || !b.editarOps) return null;
    try {
      /* ⚠ 26/12/2026: editarEstado().ops é a QUANTIDADE de operações, não a lista — a conta estourava aqui, calada, e o ganho nunca aparecia na tela */
      var todas = b.editarOps().concat([{ op: "lote", id: "previa-viva", ops: JSON.parse(JSON.stringify(ops)) }]), m2 = { estado: BE.aplicar(todas), ops: m.ops, opsK: todas, avaliarFam: m.avaliarFam };
      if (!comDnDoDesenho) return HD.calcular(entrada(m2));
      var msg = E.msg, r = conferir(m2); E.msg = msg; return r;
    } catch (e) { return null; }
  }
  function achadosPonta(A, m) {   /* a peça solta que tem Corrigir automático (HidCorrigir: levar a ponta até o ponto/tubo mais perto) */
    var out = {}, HC = global.HidCorrigir;
    if (!HC || !A || !arr(A.soltas).length || !m) return out;
    try {
      HC.achados({ estado: m.estado, avaliarFam: m.avaliarFam, ops: m.ops }).forEach(function (a) {
        if (a.tipo === "ponta" && a.correcao) arr(a.ids).forEach(function (id) { if (!out[id]) out[id] = a; });
      });
    } catch (e) {}
    return out;
  }
  function analisarVivo(R, m) {
    var V = dep("HidCalcVivo"); if (!V || !R) return null;
    var af = R.sistemas && R.sistemas.agua_fria, vz = 0, rs = reservatorios(m);
    arr(af && af.trechos).forEach(function (t) { var q = num(t.vazao_ls, 0); if (q > vz) vz = q; });   /* a vazão de projeto na saída da caixa = a do trecho de maior vazão (o tronco) */
    var A = null;
    try { A = V.analisar(R, m.estado, m.avaliarFam, { simular: simularOps, sug: { caixa: { id: rs.length ? rs[0].id : null }, vazao_ls: vz > 0 ? vz : null } }); } catch (e) { A = null; }
    E.vivoPontas = achadosPonta(A, m);
    return A;
  }
  /* o resultado no 3D: a pressão (verde passou / amarelo raspando / vermelho não passou) por cima das cores de verificação; nunca sobre uma prévia aberta */
  function pintarPressao(statusCores) {
    var HK = dep("HidKitUI"), A = E.vivo; if (!HK || !HK.mostrarPressao || !A || !A.mapa) return false;
    if (HK._plano || HK._pressaoPrevia) return false;
    if (dep("HidVistaCalcUI") && dep("HidVistaCalcUI").ligada) return false;   /* vista de cálculo ligada: as cores são do DESENHO; o painel pintaria o dimensionamento livre por cima */
    var cores = {}; Object.keys(statusCores || {}).forEach(function (k) { cores[k] = statusCores[k]; });
    /* a pressão manda nos trechos de ÁGUA FRIA e nos pontos; o esgoto/ventilação/pluvial ligado ao mesmo aparelho (o ramal da bacia) mantém a cor da verificação */
    var idsAF = {}; arr(A.trechosAF).forEach(function (t) { idsAF[String(t.id)] = 1; });
    Object.keys(A.mapa.cores || {}).forEach(function (k) { if (cores[k] == null || idsAF[k] || !statusCores[k]) cores[k] = A.mapa.cores[k]; });
    HK.mostrarPressao({ cores: cores, pontos: A.mapa.pontos, contagem: A.mapa.contagem, sugestoes: [] });
    E._pintouPressao = true; return true;
  }
  function painelNaTela() { return !!(E._raiz && doc && doc.body && doc.body.contains(E._raiz)); }
  function dimensionar(auto) {
    var leitura = auto === "leitura";   /* emissão de documento: só calcula — não marca o projeto, não grava preferência, não troca a mensagem */
    auto = auto === true || leitura;   /* chamado pelo vigia do "Calcular sozinho": não mexe no projeto (memorial, mensagem) */
    var m = modelo(), HD = dep("HidDimensionar");
    if (!HD) { if (!auto) { E.msg = { k: "erro", t: "Dimensionamento: módulo não carregado (js/hiddimensionar.js)." }; redesenhar(); } return null; }
    if (!m) { if (!auto) { E.msg = { k: "erro", t: "Abra o BIM para dimensionar." }; redesenhar(); } return null; }
    var R = null;
    /* ⚠ 27/12/2026: o MESMO uso da passada do Traçar (entradaDoEstado). Só com carregarPrefs(), quem gerava documento sem ter aberto o painel calculava com uso
       vazio: o lavatório virava "uso geral" (2 UHC em vez de 1) e o ramal desenhado em DN 40 era cobrado como DN 50. ⚠ Só uso e pavimentos: a alimentação da
       água NÃO se decide aqui (garantirPadroes gravaria "rede pública" sozinha e a água fria ficaria sem cálculo; test-hid-dn-coerente [4] e [7]) */
    garantirUso();
    if (!auto) { try { var HBd = dep("HidBiblioteca"); if (HBd && HBd.marcarDimensionado) HBd.marcarDimensionado(); } catch (eM) {} }   /* o projeto passa a "ter dimensionamento": o memorial liga por padrão */
    try { R = HD.calcular(entrada(m)); } catch (e) { E.msg = { k: "erro", t: "O cálculo falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    E.resultado = R; E.conf = null; E.opsNoCalculo = assinatura(m); E.chave = chaveCalculo(m); if (!auto) E.msg = null; E.memorialHtml = null;
    E.vivo = E.semPintura && !painelNaTela() ? null : analisarVivo(R, m);   /* a vista de cálculo faz a análise dela, com o DN do desenho */
    if (!E.semPintura) pintarPressao(aplicarCores(R));
    if (!leitura) salvarLS();
    redesenhar();
    return R;
  }
  /* CORRIGIR uma peça solta: o Corrigir automático do HidCorrigir ("levar a ponta até o ponto/tubo mais perto"), com a mesma recusa de correção que piora o modelo */
  function corrigirSolta(trecho) {
    var HC = global.HidCorrigir, m = modelo(), b = B(), ach = E.vivoPontas[String(trecho)];
    /* a caixa d'água do projeto antigo leva o barrilete junto: sempre com a prévia (js/hidkitui.js religarCaixa) */
    if (ach && ach.correcao && ach.correcao.tipo === "caixaReligar" && dep("HidKitUI") && dep("HidKitUI").religarCaixa) { dep("HidKitUI").religarCaixa(ach.correcao.caixa); return true; }
    if (!HC || !m || !b || !b.editarLote || !ach) { E.msg = { k: "aviso", t: "Esta ponta não tem correção automática: ligue-a no 3D." }; redesenhar(); return false; }
    var r = HC.propor({ estado: m.estado, avaliarFam: m.avaliarFam, ops: m.ops }, ach);
    if (!r || !r.ok || !arr(r.ops).length) { E.msg = { k: "aviso", t: "Ponta do trecho " + trecho + ": " + (r && r.motivo ? r.motivo : "sem correção automática") + "." }; redesenhar(); return false; }
    var ok = b.editarLote({ op: "lote", id: "hid-solta-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(r.ops)) });
    E.msg = ok ? { k: "ok", t: "Ponta ligada: " + (r.texto || trecho) + ". Ctrl+Z desfaz." } : { k: "erro", t: "O editor recusou a correção da ponta." };
    if (ok) { dimensionar(); return true; }
    redesenhar(); return false;
  }
  /* CALCULAR SOZINHO: um vigia leve (a cada 0,75 s, só enquanto o painel está na tela) olha a "chave" barata do modelo (nº de operações + a última).
     Mudou → espera sossegar (2 batidas = 1,5 s sem mexer) → dimensiona UMA vez e pinta a pressão no 3D. Nunca com uma prévia aberta (HidKitUI._plano),
     nunca em cima de outro cálculo, nunca sem água fria no modelo e nunca com o modelo igual ao do último cálculo — o cálculo só pinta, não grava
     nada no modelo, então não há como ele alimentar a si mesmo. */
  var AUTO_PASSO_MS = 750, AUTO_QUIETO = 2;   // hid:ok debounce do cálculo sozinho: 2 × 0,75 s = 1,5 s (decisão do pedido, 15/11/2026)
  function chaveModelo() {
    var b = B(); try { var o = b && b.editarOps ? b.editarOps() : null; if (!o) return null; var u = o[o.length - 1]; return o.length + ":" + (u && (u.id != null ? u.id : "")) + ":" + (u && u.op); } catch (e) { return null; }
  }
  function temAguaFria(m) { return !!m && arr(m.estado && m.estado.instalacoes && m.estado.instalacoes.trechos).some(function (t) { return t && t.sistema === "agua_fria"; }); }
  function autoTick() {
    var raiz = E._raiz;
    if (!raiz || !doc || !doc.body || !doc.body.contains(raiz)) { pararAuto(); return false; }
    if (!E.auto || E._autoOcupado) return false;
    var HK = dep("HidKitUI"); if (HK && (HK._plano || HK._pressaoPrevia)) return false;
    var k = chaveModelo(); if (k == null) return false;
    if (k !== E._autoChave) { E._autoChave = k; E._autoQuieto = 0; return false; }
    if (E._autoQuieto < AUTO_QUIETO) { E._autoQuieto++; if (E._autoQuieto < AUTO_QUIETO) return false; }
    if (k === E._autoFeito) return false;
    var m = modelo();
    if (!temAguaFria(m) || (E.resultado && E.vivo && !modeloMudou())) { E._autoFeito = k; return false; }
    E._autoOcupado = true;
    try { dimensionar(true); } catch (e) {} finally { E._autoOcupado = false; E._autoFeito = chaveModelo(); }
    return true;
  }
  function iniciarAuto() { if (E._autoTimer || typeof global.setInterval !== "function") return; E._autoTimer = global.setInterval(autoTick, AUTO_PASSO_MS); }
  function pararAuto() { if (E._autoTimer && typeof global.clearInterval === "function") global.clearInterval(E._autoTimer); E._autoTimer = null; }

  var semAlimUlt = false;   /* a última entradaDoEstado decidiu a alimentação sem caixa nem escolha do usuário */
  /* TROCAR DN DE TUBO JÁ DESENHADO SÓ COM O SIM DE QUEM DESENHOU (22/12/2026, regra do Rogério — ver a CONFERÊNCIA abaixo): quantos e quais mudam */
  function trocasDeDn(ops) {
    var m = modelo(), porId = {}, out = [];
    ["pecas", "acessorios", "trechos"].forEach(function (k) { arr(m && m.estado && m.estado.instalacoes && m.estado.instalacoes[k]).forEach(function (t) { if (t && t.id != null) porId[String(t.id)] = t; }); });
    arr(ops).forEach(function (o) { var t = o && o.op === "instAlterar" && o.dn != null ? porId[String(o.id)] : null; if (t && Number(t.dn) !== Number(o.dn)) out.push({ id: String(o.id), de: Number(t.dn), para: Number(o.dn) }); });
    return out;
  }
  function confirmarTrocas(l, quem) {
    if (!l.length) return true;
    var txtL = l.slice(0, 15).map(function (x) { return x.id + ": DN " + x.de + " para DN " + x.para; }).join("\n");   // hid:ok quantas linhas cabem na confirmação (formatação)
    return !!HidCalcUI.perguntar(quem + " vai trocar o DN de " + l.length + " trecho(s) já desenhado(s):\n\n" + txtL + (l.length > 15 ? "\n… (+" + (l.length - 15) + ")" : "") + "\n\nContinuar? (Ctrl+Z desfaz)");   // hid:ok idem
  }
  function aplicarOps(ops, rotuloMsg, soDn, jaConfirmado) {
    var b = B();
    if (!b || !b.editarLote) { E.msg = { k: "erro", t: "O editor do BIM não está disponível para aplicar." }; redesenhar(); return false; }
    if (bloqueadoPorModelo()) return false;
    /* tela do hidro: diâmetros + as peças do incêndio (hidrantes, extintores, chuveiros). Fluxo da TRAVA (soDn): SÓ instAlterar com dn — peças e troca de material ficam para o Aplicar da tela do hidro */
    ops = arr(ops).filter(function (o) { return o && o.id != null && (soDn ? (o.op === "instAlterar" && o.dn != null) : (o.op === "instAlterar" || o.op === "peca")); });
    if (!ops.length) { E.msg = { k: "info", t: "Nada a aplicar: os diâmetros do modelo já são os calculados." }; redesenhar(); return false; }
    if (!jaConfirmado && !confirmarTrocas(trocasDeDn(ops), rotuloMsg || "Aplicar diâmetros")) { E.msg = { k: "info", t: "Nada foi alterado no desenho." }; redesenhar(); return false; }
    var ok = b.editarLote({ op: "lote", id: "hid-dn-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(ops)) });   // um lote = uma entrada de desfazer
    if (!ok) { E.msg = { k: "erro", t: "O editor recusou as alterações." }; redesenhar(); return false; }
    E.msg = { k: "ok", t: (rotuloMsg || "Diâmetros aplicados") + ": " + ops.length + " operação(ões). Ctrl+Z desfaz tudo de uma vez." };
    dimensionar();
    return true;
  }
  function aplicar() { return aplicarOps(E.resultado ? E.resultado.ops : [], "Diâmetros aplicados no modelo"); }
  /* F2 (Casa 487, 27/10/2026) — PLUVIAL ATÉ A RUA e NOMES DAS CAIXAS. O pluvial parte das descidas que o "Rufos, calhas e descidas" deixou
     (condutores do modelo): embute na parede ou faz shaft de drywall por fora, põe caixas CP e ralos, leva à rua e dimensiona depois pelo
     "Dimensionar"/"Corrigir sozinho". As caixas do esgoto/gordura/pluvial recebem CI-01…, CG-01…, CP-01… de montante para jusante. Um lote cada. */
  function pluvialAteARua() {
    var HP = dep("HidPluvial"), b = B(), m = modelo();
    if (!HP || !b || !b.editarLote || !m) { E.msg = { k: "erro", t: "O pluvial até a rua não está disponível (motor ou editor do BIM não carregou)." }; redesenhar(); return null; }
    var r;
    try { r = HP.planejar(m.estado, { avaliarFam: m.avaliarFam, parametros: {} }); } catch (e) { E.msg = { k: "erro", t: "O pluvial falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    if (!r.ops.length) { E.msg = { k: "aviso", t: "Pluvial: nada a traçar. " + r.pendencias.slice(0, 2).map(function (p) { return p.motivo; }).join(" · ") }; redesenhar(); return r; }
    var ok = b.editarLote({ op: "lote", id: "hid-pluvial-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(r.ops)) });
    E.pluvial = r;
    E.msg = ok ? { k: r.pendencias.length ? "aviso" : "ok", t: "Pluvial até a rua: " + r.descidas.length + " descida(s) (" + r.descidas.filter(function (d) { return d.via === "embutido"; }).length + " embutida(s), " + r.descidas.filter(function (d) { return d.via === "shaft"; }).length + " em shaft), " + r.caixas.length + " caixa(s) CP, " + r.ralos.length + " ralo(s). Pendências: " + r.pendencias.length + ". Ctrl+Z desfaz tudo." } : { k: "erro", t: "O editor recusou o pluvial." };
    redesenhar();
    return r;
  }
  function nomearCaixas() {
    var HC = dep("HidCaixas"), b = B(), m = modelo();
    if (!HC || !b || !b.editarLote || !m) { E.msg = { k: "erro", t: "Os nomes das caixas não estão disponíveis (motor ou editor do BIM não carregou)." }; redesenhar(); return null; }
    var r = HC.nomear(m.estado, {});
    if (!r.ops.length) { E.msg = { k: "info", t: "As caixas já estão nomeadas na ordem de montante para jusante (" + r.lista.length + ")." }; redesenhar(); return r; }
    var ok = b.editarLote({ op: "lote", id: "hid-nomes-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(r.ops)) });
    E.msg = ok ? { k: "ok", t: "Caixas nomeadas de montante para jusante: " + r.lista.map(function (c) { return c.nome; }).join(", ") + ". Para renomear, edite o nome na caixa (Propriedades)." } : { k: "erro", t: "O editor recusou os nomes." };
    redesenhar();
    return r;
  }
  /* F2 (Casa 487): LIGAR AS CAIXAS EM ORDEM — CI-n liga em CI-n+1 e a última leva a espera da saída para a rua (lado da frente: HidPluvial.ruaDe). */
  function ligarCaixas() {
    var HC = dep("HidCaixas"), HP = dep("HidPluvial"), b = B(), m = modelo();
    if (!HC || !HP || !b || !b.editarLote || !m) { E.msg = { k: "erro", t: "Ligar as caixas não está disponível (motor ou editor do BIM não carregou)." }; redesenhar(); return null; }
    var rua = null;
    try { var cx = HP._int.contexto(m.estado, { avaliarFam: m.avaliarFam, parametros: {} }); var cs = HC.listar(m.estado); rua = HP._int.ruaDe(cx, cs.length ? cs : [{ x: 0, z: 0 }]); } catch (e) { rua = null; }
    var r = HC.cadeia(m.estado, { rua: rua, parametros: {} });
    if (!r.ops.length) { E.msg = { k: "info", t: "Nada a ligar: as caixas de inspeção já estão ligadas em ordem (ou há menos de duas). " + r.pendencias.map(function (p) { return p.motivo; }).join(" · ") }; redesenhar(); return r; }
    var ok = b.editarLote({ op: "lote", id: "hid-cadeia-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(r.ops)) });
    E.msg = ok ? { k: "aviso", t: "Caixas ligadas em ordem (CI-n → CI-n+1): " + r.ligacoes.filter(function (l) { return !l.existente; }).length + " trecho(s) novo(s). " + r.pendencias.map(function (p) { return p.motivo; }).join(" · ") } : { k: "erro", t: "O editor recusou a ligação das caixas." };
    redesenhar();
    return r;
  }
  /* F2 (Casa 487, 27/10/2026) — CORRIGIR SOZINHO: o dimensionamento roda, os DN do cálculo entram no modelo, roda de novo (máx. 3 voltas), o
     Corrigir automático de inclinação/bitola é aplicado e, se o maior DN não bastar, a 2ª linha paralela. O que sobra vira pendência com o motivo.
     Um lote por passo (cada Ctrl+Z desfaz um passo). O motor é o js/hidautocorrige.js (puro, testado). */
  function autoCorrigir() {
    var AC = dep("HidAutoCorrigir"), b = B();
    if (!AC || !b || !b.editarLote) { E.msg = { k: "erro", t: "A autocorreção não está disponível (motor ou editor do BIM não carregou)." }; redesenhar(); return null; }
    var n = 0, aprovado = {};
    function ctxCorr() { var m = modelo(); return m ? { estado: m.estado, avaliarFam: m.avaliarFam, ops: m.ops } : null; }
    var io = {
      calcular: function () { return dimensionar(); },
      aplicarOps: function (ops, rot) {
        if (!arr(ops).length) return false;
        var novas = trocasDeDn(ops).filter(function (x) { return !aprovado[x.id + ":" + x.para]; });
        if (!confirmarTrocas(novas, "Corrigir sozinho")) return false;
        novas.forEach(function (x) { aprovado[x.id + ":" + x.para] = 1; });
        var ok = b.editarLote({ op: "lote", id: "hid-auto-" + String(new Date().getTime()) + "-" + (++n), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(ops)) });
        return !!ok;
      },
      achados: function () { var c = ctxCorr(), HC = global.HidCorrigir; return c && HC ? HC.achados(c) : []; },
      propor: function (a) { var c = ctxCorr(), HC = global.HidCorrigir; return c && HC ? HC.propor(c, a) : { ok: false, motivo: "sem o corretor" }; },
      trecho: function (id) { var m = modelo(); return m ? arr(m.estado.instalacoes && m.estado.instalacoes.trechos).filter(function (t) { return String(t.id) === String(id); })[0] || null : null; },
      livre: function () { return true; }
    };
    var out;
    try { out = AC.rodar(io, {}); } catch (e) { E.msg = { k: "erro", t: "A autocorreção falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    E.autoCorrecao = out;
    E.msg = { k: out.ok ? "ok" : "aviso", t: "Corrigir sozinho: " + out.relatorio.join(" ") + (out.pendencias.length ? " Pendências: " + out.pendencias.slice(0, 3).map(function (p) { return p.motivo; }).join(" · ") + (out.pendencias.length > 3 ? " (+" + (out.pendencias.length - 3) + ")" : "") : "") };   // hid:ok quantas pendências cabem na mensagem (formatação)
    redesenhar();
    return out;
  }

  function baixar(nome, dados, mime) {
    /* teste de 1 hora (js/testemodulo.js): entregável em teste sai com a marca; módulo vencido não sai */
    if (global.TesteModulo && TesteModulo.marcarArquivo) { var wT = TesteModulo.marcarArquivo(nome, dados, mime, "modela:hidraulica"); if (!wT) return false; nome = wT.nome; dados = wT.dados; }
    if (!doc) return false;
    try { var bl = new Blob([dados], { type: mime }), u = URL.createObjectURL(bl), a = doc.createElement("a"); a.href = u; a.download = nome; doc.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); return true; } catch (e) { return false; }   // hid:ok 5 s até soltar a URL do arquivo
  }
  function dadosEmpresa() {
    var d = {}, logo = null, o = null;
    try { if (global.Empresa && Empresa.dados) d = Empresa.dados() || {}; if (global.Empresa && Empresa.logo) logo = Empresa.logo(); } catch (e) {}
    try { var g = global.Gestao; if (g && g._bimSel && global.Store && global.Auth) o = Store.obter(Auth.empresaId(), "obras", g._bimSel); } catch (e2) {}
    return { d: d, logo: logo, obra: o || {} };
  }
  /* GERAR DOCUMENTO NUNCA ALTERA O DESENHO (22/12/2026, regra do Rogério: "os diâmetros e o traçado foi feito manual e o sistema está alterando,
     não se faz isso"). Roteiro do defeito (1.2.602): banheiro desenhado à mão; o "Gerar pranchas" abriu "Recalcular e aplicar diâmetros e gerar" e o
     clique trocou o ramal do chuveiro de DN 40 para 100, um dos lavatórios de 40 para 100 e a saída da caixa sifonada de 50 para 100.
     Regra: falta cálculo ou o modelo mudou → o sistema calcula SOZINHO em CONFERÊNCIA (todo trecho e acessório travado no DN do desenho: nenhuma
     op no modelo, e memorial = prancha = quantitativo). Trecho abaixo do exigido → a lista aparece e a pessoa escolhe; "Gerar com os diâmetros do
     desenho" registra "DN adotado pelo projetista" nos documentos. Substitui a trava #87 que só liberava aplicando o cálculo no desenho. */
  /* o modelo tem rede com diâmetro que sai nos documentos? (água, esgoto, ventilação, pluvial, industrial ou incêndio) — a trava só vale para quem tem */
  function temHidro(estado) { return arr(estado && estado.instalacoes && estado.instalacoes.trechos).some(function (t) { return t && (t.sistema === "agua_fria" || t.sistema === "agua_quente" || t.sistema === "esgoto" || t.sistema === "ventilacao" || t.sistema === "pluvial" || t.sistema === "industrial" || t.sistema === "incendio"); }); }
  /* motivo: "semCalculo" (o cálculo não rodou), "abaixoDoExigido" (DN do desenho menor que o exigido e ainda não aceito), "aguaFriaSemCalculo" */
  function travaDn() {
    var HD = dep("HidDnCoerente"), m = modelo(), vazio = { bloqueia: false, pendentes: [], texto: "", motivo: null };
    if (!m || !temHidro(m.estado)) return vazio;
    if (!HD || !dep("HidDimensionar")) return { bloqueia: true, pendentes: [], motivo: "semCalculo", texto: "A conferência dos diâmetros não está carregada: nada foi emitido. Recarregue a página e tente de novo." };
    var R = resultadoDocumentos();
    if (!R) return { bloqueia: true, pendentes: [], motivo: "semCalculo", texto: (E.msg && E.msg.t) || "O cálculo do hidrossanitário não rodou: abra Instalações › Hidro e use Dimensionar." };
    var p = arr(R.dnAdotado);
    if (p.length && !(E.dnAceito != null && E.dnAceito === chaveAceite(p))) return { bloqueia: true, pendentes: p, motivo: "abaixoDoExigido", texto: HD.textoAbaixo(p) };
    /* ÁGUA FRIA SEM CÁLCULO (sem caixa nem rede pública informada…): o DN é o do desenho; sai só com a confirmação explícita do RT, e o documento leva a ressalva */
    var sem = HD.afSemCalculo(R, m.estado, travadosDoModelo());
    if (sem.length) {
      if (E.afConfirmado != null && E.afConfirmado === E.chave) return { bloqueia: false, pendentes: p, motivo: null, texto: "", ressalva: RESSALVA_AF, afSemCalculo: sem.length };
      return { bloqueia: true, pendentes: p, motivo: "aguaFriaSemCalculo", afSemCalculo: sem.length, confirmavel: true, texto: "A água fria não foi dimensionada (" + sem.length + " trecho(s) sem cálculo): " + motivoAguaFria(m) + ". Os documentos e o orçamento sairiam com o DN do desenho, sem cálculo. Informe a alimentação na tela do hidrossanitário e dimensione, ou confirme a emissão por conta do RT." };
    }
    return { bloqueia: false, pendentes: p, texto: "", motivo: null };
  }
  /* o resultado que os DOCUMENTOS usam: o cálculo com o DN do desenho (conferência). E.resultado (a tela e o "Aplicar") continua o cálculo livre. */
  function resultadoDocumentos() {
    var m = modelo(); if (!m || !dep("HidDimensionar")) return E.resultado || null;
    carregarPrefs();   /* as preferências salvas (uso, alimentação…) valem na emissão mesmo sem o painel ter sido aberto */
    if (!E.resultado || modeloMudou() || (E.chave != null && E.chave !== chaveCalculo(m))) { var msg = E.msg; if (!dimensionar("leitura")) return null; E.msg = msg; }
    if (!temHidro(m.estado)) return E.resultado;   /* nada de hidro desenhado: não há DN a preservar */
    if (!E.conf) E.conf = conferir(m);
    return E.conf;
  }
  /* VISTA DE CÁLCULO (js/hidvistacalcui.js, 26/12/2026): o resultado do que está DESENHADO (DN travado no do desenho). Não pinta, não grava, não troca a mensagem do painel. */
  function calculoDoDesenho() {
    var m = modelo(); if (!m || !dep("HidDimensionar") || !temHidro(m.estado)) return null;
    var msg = E.msg;
    garantirPadroes(m);
    if (!E.resultado || modeloMudou() || E.chave !== chaveCalculo(m)) { E.semPintura = true; try { dimensionar("leitura"); } finally { E.semPintura = false; } }
    if (E.resultado && !E.conf) E.conf = conferir(m);
    var erro = E.msg && E.msg !== msg && E.msg.k === "erro" ? E.msg.t : null; E.msg = msg;
    return { resultado: E.resultado && E.conf ? E.conf : null, livre: E.resultado, estado: m.estado, avaliarFam: m.avaliarFam, chave: E.chave, erro: erro };
  }
  /* as saídas para o que não passou, com o ganho medido sobre o DESENHO: o cálculo da obra com cada troca aplicada numa cópia */
  function solucoesDoDesenho(c) {
    var V = dep("HidCalcVivo"); if (!V || !c || !c.resultado) return null;
    var R = {}, rs = reservatorios({ estado: c.estado }), vz = 0;
    Object.keys(c.resultado).forEach(function (k) { R[k] = c.resultado[k]; });
    R.ops = arr(c.livre && c.livre.ops);   /* os DN maiores vêm do cálculo livre; a folga de hoje, do desenho */
    arr(R.sistemas && R.sistemas.agua_fria && R.sistemas.agua_fria.trechos).forEach(function (t) { vz = Math.max(vz, num(t.vazao_ls, 0)); });
    var A = null; try { A = V.analisar(R, c.estado, c.avaliarFam, { simular: function (ops) { return simularOps(ops, true); }, sug: { caixa: { id: rs.length ? rs[0].id : null }, vazao_ls: vz > 0 ? vz : null } }); } catch (e) { A = null; }
    /* "todos os diâmetros" é a primeira saída da lista e fica de fora do teto de simulações do motor: o ganho dela sempre é medido */
    arr(A && A.solucoes).forEach(function (s) {
      if (s.tipo !== "dn" || s.trecho || s.ganho_kpa != null || !A.pontoCritico) return;
      var r2 = simularOps(s.ops, true), c2 = r2 && r2.sistemas && r2.sistemas.agua_fria && r2.sistemas.agua_fria.pontoCritico;
      if (c2 && num(c2.folga_kpa, null) != null && num(A.pontoCritico.folga_kpa, null) != null) s.ganho_kpa = num(c2.folga_kpa, 0) - num(A.pontoCritico.folga_kpa, 0);
    });
    return A ? { lista: A.solucoes, critico: A.pontoCritico, caixa: rs.length ? rs[0] : null } : null;
  }
  function conferir(m) {
    var HD = dep("HidDimensionar"), DC = dep("HidDnCoerente"), trav = {}, doKit = {}, R;
    travadosDoModelo().forEach(function (id) { doKit[String(id)] = 1; });
    ["trechos", "acessorios", "pecas"].forEach(function (k) { arr(m.estado.instalacoes && m.estado.instalacoes[k]).forEach(function (t) { if (t && t.id != null) trav[String(t.id)] = 1; }); });
    function travarRede(cfg) { if (cfg && cfg.rede && arr(cfg.rede.trechos).length) cfg.rede.trechos = cfg.rede.trechos.map(function (t) { var o = {}; Object.keys(t).forEach(function (k) { o[k] = t[k]; }); o.travado = true; return o; }); }
    try {
      var en = entrada(m);
      en.opcoes = en.opcoes || {};
      en.opcoes.travados = arr(en.opcoes.travados).concat(Object.keys(trav));
      en.opcoes.conferencia = true;
      travarRede(en.industrial); travarRede(en.incendio);
      R = HD.calcular(en);
    } catch (e) { E.msg = { k: "erro", t: "O cálculo falhou: " + (e && e.message ? e.message : e) }; return null; }
    R.conferencia = true;
    R.dnAdotado = DC && DC.abaixo ? DC.abaixo(E.resultado, R, m.estado) : [];
    R.dnAdotadoTexto = R.dnAdotado.map(textoAdotado);   /* vai às NOTAS GERAIS das pranchas */
    /* o "travado" da conferência é interno: o documento só chama de travado o que o kit travou */
    Object.keys(R.sistemas || {}).forEach(function (s) {
      var S = R.sistemas[s]; if (!S) return;
      arr(S.trechos).concat(arr(S.ventilacao)).forEach(function (t) { if (t && t.travado && !doKit[String(t.id)]) t.travado = false; });
    });
    /* a divergência vai escrita, sem o jargão do motor ("trecho travado … destravar") */
    var ids = {}; R.dnAdotado.forEach(function (x) { ids[x.id] = 1; });
    R.avisos = arr(R.avisos).filter(function (a) { return !(/travado/.test(String(a.texto)) && arr(a.elementos).some(function (i) { return ids[String(i)]; })); })
      .concat(R.dnAdotado.map(function (x, i) { return { id: "dn-adotado-" + i, sistema: x.sistema, gravidade: "erro", texto: textoAdotado(x), elementos: [x.id], corrigir: null }; }));
    return R;
  }
  function textoAdotado(x) { return "DN adotado pelo projetista: trecho " + x.id + " (" + x.sistemaNome + ") com DN " + x.desenhado + ", menor que o DN " + x.exigido + " exigido pelo cálculo (" + x.motivo + ")."; }
  /* o aceite vale para ESTA versão do cálculo E ESTA lista (trecho, DN desenhado, DN exigido): mudou qualquer um, a lista volta */
  function chaveAceite(l) { return chaveCalculo() + "|" + JSON.stringify(arr(l).map(function (x) { return [x.id, x.desenhado, x.exigido]; })); }
  function listaAtual() { var R = resultadoDocumentos(); return arr(R && R.dnAdotado); }
  function aceitarDn(visto) { if (!resultadoDocumentos()) return false; var k = chaveAceite(listaAtual()); if (visto != null && visto !== k) return false; E.dnAceito = k; return true; }
  function notasDn() { return arr(E.conf && E.conf.dnAdotado).map(textoAdotado); }
  var RESSALVA_AF = "Água fria: diâmetros adotados pelo RT, sem dimensionamento.";
  function travadosDoModelo() { var HK = dep("HidKit"); try { var b = B(); return HK && b && b.editarOps ? HK.travados(b.editarOps()) : []; } catch (e) { return []; } }
  function motivoAguaFria(m) {
    var rs = reservatorios(m).length;
    if (!rs && !E.alim.tipo) return "sem caixa d'água nem rede pública informada";

    var A = E.resultado && E.resultado.sistemas && E.resultado.sistemas.agua_fria, p0 = arr(A && A.pendencias)[0];
    return p0 ? String(p0.motivo || p0.texto || p0.chave || "").slice(0, 160) : "o cálculo da água fria não rodou (confira a alimentação)";   // hid:ok corte de texto da mensagem (160 caracteres), formatação
  }
  /* a confirmação do RT vale para o cálculo atual; mexeu no modelo e recalculou → pede de novo */
  function confirmarAguaFriaSemCalculo() { if (!E.resultado) return false; E.afConfirmado = E.chave; return true; }
  /* a ressalva visível nos documentos (memorial, descritivo, manual): água fria sem cálculo emitida pelo RT e DN adotado menor que o exigido */
  function comRessalva(html) {
    var tv = travaDn(), dn = notasDn(); if ((!tv.ressalva && !dn.length) || typeof html !== "string") return html;
    var caixa = "";
    if (tv.ressalva) caixa += '<div data-hid="ressalva-af" style="border:2px solid #b45309;background:#fff7ed;color:#7c2d12;padding:8px 12px;margin:10px 0;font:600 13px sans-serif">RESSALVA: ' + tv.ressalva + " Emissão confirmada pelo responsável técnico; " + tv.afSemCalculo + " trecho(s) de água fria sem dimensionamento.</div>";
    if (dn.length) caixa += '<div data-hid="ressalva-dn" style="border:2px solid #b45309;background:#fff7ed;color:#7c2d12;padding:8px 12px;margin:10px 0;font:600 13px sans-serif">DN ADOTADO PELO PROJETISTA (menor que o exigido pelo cálculo):<ul>' + dn.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
    return /<body[^>]*>/i.test(html) ? html.replace(/<body[^>]*>/i, function (x) { return x + caixa; }) : caixa + html;
  }
  function ressalvaAF() {
    var tv = travaDn(), dn = notasDn(), out = [];
    if (tv.ressalva) out.push(tv.ressalva + " Emissão confirmada pelo RT (" + tv.afSemCalculo + " trecho(s) sem dimensionamento).");
    if (dn.length) out.push(dn.join(" "));
    return out.length ? out.join(" ") : null;
  }
  /* a coluna "DN desenhado = DN calculado" da planilha de quantitativo (js/hiddncoerente.js): Sim só com linha de cálculo; Não / Não calculado / Travado */
  function conferenciaDn(m) {
    var HD = dep("HidDnCoerente"), HK = dep("HidKit"), tv = [];
    try { var b = B(); if (HK && b && b.editarOps) tv = HK.travados(b.editarOps()); } catch (e0) { tv = []; }
    try { return HD && E.resultado && m ? HD.conferenciaPorGrupo(E.resultado, m.estado, tv) : null; } catch (e) { return null; }
  }
  function exigeResultado() {
    var tv = travaDn();   /* sem cálculo ou com o modelo mexido, o travaDn calcula em conferência (nada muda no desenho) */
    if (tv.bloqueia) { E.msg = { k: "aviso", t: tv.texto, aceitarDn: tv.motivo === "abaixoDoExigido", confirmarAf: tv.motivo === "aguaFriaSemCalculo", chave: tv.motivo === "abaixoDoExigido" ? chaveAceite(tv.pendentes) : chaveCalculo() }; redesenhar(); return false; }
    if (!resultadoDocumentos()) { E.msg = { k: "aviso", t: "Dimensione primeiro: sem resultado não há o que apresentar." }; redesenhar(); return false; }
    return true;
  }
  /* ---------------------------------------------------------------- LISTA DE MATERIAL (frente PEÇA COMPLETA, 17/10/2026)
     "Na lista de material sair o ícone da peça": cada linha do quantitativo do modelo com a ficha técnica (js/hidpecas.js),
     o ícone renderizado (img/hid-pecas, tools/gerar-hid-icones.js), o código do fabricante, a composição SINAPI da
     aplicação com preço e data-base e o total. Memorial, planilha e manual recebem a MESMA lista e os ícones em data URL. */
  function listaMaterialDoModelo(m) {
    var PC = dep("HidPecas"), BI = dep("BimInst"); if (!PC || !BI || !m) return null;
    try { return PC.listaMaterial(BI.qto(m.estado, m.avaliarFam), arr(m.estado.familias)); } catch (e) { return null; }
  }
  /* tamanhos dos ícones (px): documento (memorial/manual) e planilha/tela — os arquivos de img/hid-pecas */
  var ICONE_TELA = 256, ICONE_DOC = 512;   // hid:ok tamanho de imagem, não norma
  function dinheiro(v) { return typeof v === "number" && isFinite(v) ? "R$ " + fmt(v, 2) : "—"; }
  function htmlListaMaterial(m) {
    var PC = dep("HidPecas"), L = listaMaterialDoModelo(m);
    if (!PC || !L || !L.length) return "";
    var tot = L.reduce(function (a, x) { return a + (typeof x.total === "number" ? x.total : 0); }, 0), semPreco = L.filter(function (x) { return !x.preco || typeof x.preco.valor !== "number"; }).length;
    var h = '<details open data-hid="lista-material" style="margin:10px 0 6px"><summary style="cursor:pointer;font-weight:600;font-size:13px">Lista de material — ' + L.length + " peça(s) · " + dinheiro(tot) + (semPreco ? " · " + semPreco + " sem preço" : "") + "</summary>";
    /* linhas em CARTÃO de catálogo (a gaveta tem ~430 px): ícone | descrição com fabricante e SINAPI | quantidade e total */
    h += '<table class="tbl hid-lista" data-hid="tab-lista"><thead><tr><th>Peça</th><th>Descrição · fabricante · SINAPI</th><th class="n">Qtd · total</th></tr></thead><tbody>';
    L.forEach(function (x) {
      var src = x.icone ? PC.icone({ icone: x.icone }, PC.TAMANHOS[0]) : null, pr = x.preco || {};
      var sin = pr.codigo ? '<span title="' + esc(pr.descricao || "") + '">SINAPI ' + esc(pr.codigo) + "</span>" + (pr.data ? " (" + esc(PC.dataTxt(pr.data)) + ")" : "") + " · " + dinheiro(pr.valor) + "/" + esc(x.unidade || "un")
        : (pr.estimativa ? '<span title="' + esc(pr.criterio || "") + '">sem composição · estimativa ' + dinheiro(pr.valor) + "</span>" : '<span class="hid-pend" title="' + esc(pr.criterio || pr.fonteNecessaria || "") + '">SINAPI pendente</span>');
      h += "<tr><td class=\"hid-ico\">" + (src ? '<img data-hid-ico="' + esc(x.icone) + '" src="' + esc(src) + '" alt="' + esc(x.descricao) + '">' : '<span class="muted">—</span>') + "</td>" +
        "<td><div class=\"hid-nome\">" + esc(x.descricao) + "</div>" + (x.produto ? '<div class="hid-sub">' + esc(x.produto) + "</div>" : "") +
        '<div class="hid-sub">' + (arr(x.fabricante).length ? esc(arr(x.fabricante).slice(0, 2).join(" · ")) + " — " : "") + sin + (x.norma ? " — " + esc(x.norma) : "") + "</div></td>" +
        '<td class="n"><b>' + (typeof x.quantidade === "number" ? fmt(x.quantidade, x.unidade === "m" ? 2 : 0) + " " + esc(x.unidade) : "—") + '</b><div class="hid-sub">' + dinheiro(x.total) + "</div></td></tr>";
    });
    h += "</tbody></table><p class=\"muted\" style=\"font-size:11.5px;margin:2px 0\">Ícone = a geometria da própria peça. Preço: composição SINAPI da aplicação (data-base entre parênteses); estimativa = sem composição própria, pelo mais alto. A mesma lista vai ao memorial, à planilha e ao manual.</p></details>";
    return h;
  }
  /* os ícones em data URL (memorial, planilha e manual saem com a imagem dentro); carrega uma vez e guarda */
  function comIcones(tam, fn) {
    var PC = dep("HidPecas"), L = listaMaterialDoModelo(modelo()) || [];
    if (!PC || !PC.carregarIcones) { fn(); return; }
    var nomes = L.map(function (x) { return x.icone; }).concat(PC.doResultado(E.resultado || {}).map(function (u) { return u.icone; }));
    PC.carregarIcones(nomes, tam).then(function () { fn(); }, function () { fn(); });
  }
  /* CRITÉRIO DE PROJETISTA no memorial: a nota e os apontamentos do modelo (js/hidcriterios.js) */
  function criteriosDoModelo() {
    var Hc = dep("HidCriterios"), m = modelo(); if (!Hc || !m) return null;
    try { var A = Hc.auditar(Hc.doEstado(m.estado, m.avaliarFam)); return A.trechos ? A : null; } catch (e) { return null; }
  }
  /* V12F: os apontamentos de ALERTA do critério de projetista (ex.: ventilação colada na água) entram na lista de avisos da tela COM a ação recomendada, como já saem no memorial.
     Pura: recebe o resultado do HidCriterios.auditar. A ação vira nota de texto no cartão (sem botão: não há ops), nunca um "Corrigir" que não corrige. */
  function problemasCriterio(A) {
    var out = [];
    arr(A && A.apontamentos).forEach(function (q, i) {
      if (!q || q.gravidade !== "alerta") return;
      var ac = q.corrigir && q.corrigir.texto ? String(q.corrigir.texto) : "";
      out.push({ tipo: "criterio-" + (q.regra || i), titulo: (q.titulo ? q.titulo + ": " : "") + (q.texto || ""), gravidade: "aviso", pecas: arr(q.ids),
        solucoes: ac ? [{ id: "cr" + i, texto: "Ação recomendada: " + ac, pecas: [], temOps: false, ops: [] }] : [] });
    });
    return out;
  }
  function memorial() {
    E.portaTrava = false;
    if (!exigeResultado()) { E.portaTrava = portaDaTrava(function () { comIcones(ICONE_DOC, memorial); }, "gerar o memorial"); return null; }   /* a porta da trava (14/12/2026): ver portaDaTrava */
    var M = dep("HidMemorial");
    if (!M || !M.gerar) { E.msg = { k: "erro", t: "Memorial: módulo não carregado (js/hidmemorial.js)." }; redesenhar(); return null; }
    var em = dadosEmpresa(), g;
    try { g = M.gerar(resultadoDocumentos(), { obra: { nome: em.obra.nome || "", endereco: em.obra.local || "", cliente: em.obra.clienteNome || "" }, responsavel: { nome: em.d.responsavel || "", titulo: em.d.titulo || "", crea: em.d.crea || "" }, nomesAmbientes: nomesAmbientes(),
                                    empresa: { nome: em.d.nome || "", cnpj: em.d.cnpj || "", logoDataUrl: em.logo || "" }, documento: { revisao: "R00", data: new Date() },
                                    materiais: listaMaterialDoModelo(modelo()) || [], icones: dep("HidPecas") ? HidPecas.iconesEmCache(ICONE_DOC) : {}, criterios: criteriosDoModelo() }); }
    catch (e) { E.msg = { k: "erro", t: "O memorial falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    if (!g || !g.ok) { E.msg = { k: "erro", t: "Memorial: " + ((g && g.motivo) || "não foi possível gerar") }; redesenhar(); return null; }
    g.html = comRessalva(g.html);
    E.memorialHtml = g.html; E.memorial = { titulo: g.titulo, secoes: g.secoes.length, tabelas: g.tabelas, divergencias: arr(g.avisos).length };
    /* teste de 1 hora (js/testemodulo.js, revisão R7): o documento da janela nova leva a marca; vencido não abre */
    if (global.TesteModulo && TesteModulo.marcarHtml) { var hT = TesteModulo.marcarHtml(g.html, "modela:hidraulica"); if (hT == null) { redesenhar(); return null; } g.html = hT; }
    var aberto = null;
    try { var bl = new Blob([g.html], { type: "text/html;charset=utf-8" }); aberto = global.open ? global.open(URL.createObjectURL(bl), "_blank") : null; } catch (e2) { aberto = null; }
    if (!aberto) baixar("memorial-hidrossanitario.html", g.html, "text/html;charset=utf-8");
    E.msg = { k: arr(g.avisos).length ? "aviso" : "ok", t: "Memorial gerado (" + g.secoes.length + " seções, " + g.tabelas + " tabelas)" + (arr(g.avisos).length ? " com " + arr(g.avisos).length + " divergência(s) interna(s): conferir" : "") + (aberto ? ". Aberto em outra janela: imprima ou salve em PDF." : ". Baixado como HTML: abra e imprima.") };
    redesenhar();
    return g;
  }
  function planilhas() {
    E.portaTrava = false;
    if (!exigeResultado()) { E.portaTrava = portaDaTrava(function () { comIcones(ICONE_TELA, planilhas); }, "gerar as planilhas"); return false; }
    var P = dep("HidPlanilhas"), X = typeof ExcelOrc !== "undefined" ? ExcelOrc : dep("ExcelOrc"), m = modelo(), BI = dep("BimInst");   /* o global do gerador de planilhas é ExcelOrc (js/excel.js) */
    if (!P || !P.escrever) { E.msg = { k: "erro", t: "Planilhas: módulo não carregado (js/hidplanilhas.js)." }; redesenhar(); return false; }
    if (!X || !X.ensureExcelJS) { E.msg = { k: "erro", t: "O gerador de planilha (ExcelJS) não está disponível." }; redesenhar(); return false; }
    X.ensureExcelJS(function () {
      /* UMA versão por arquivo: o modelo, o cálculo e o quantitativo são lidos juntos, depois da espera (e a trava confere de novo) */
      if (!exigeResultado()) { portaDaTrava(planilhas, "gerar as planilhas"); return; }
      var PCx = dep("HidPecas"), qto = null; m = modelo();
      try { qto = m && BI ? BI.qto(m.estado, m.avaliarFam) : null; } catch (e) { qto = null; }
      /* 28/12/2026 (241): a capa da planilha saía "[ENDEREÇO] [RESPONSÁVEL TÉCNICO]" com os dados já cadastrados, e o preço era o da ficha (06/2026) com o orçamento em outra data-base */
      var em = dadosEmpresa(), OM = dep("OrcModeloUI"), comBase = OM && OM.precosSinapi ? OM.precosSinapi().then(function (f) { return f; }, function () { return null; }) : Promise.resolve(null);
      var resP = resultadoDocumentos(), confP = conferenciaDn(m), ressP = ressalvaAF(), listaP = listaMaterialDoModelo(m) || [];   /* lidos ANTES da espera da base: tudo do mesmo desenho */
      comBase.then(function (preco) { return P.escrever(resP, qto, { conferenciaDn: confP, ressalva: ressP, nomesAmbientes: nomesAmbientes(), ExcelJS: global.ExcelJS, materiais: PCx && PCx.comPrecos ? PCx.comPrecos(listaP, preco) : listaP,
        obra: { nome: em.obra.nome || "", endereco: em.obra.local || "", cidade: em.obra.cidade || "" }, responsavel: { nome: em.d.responsavel || "", crea: em.d.crea || "" }, documento: { revisao: "R00" }, familias: m ? arr(m.estado.familias) : [], icones: PCx ? PCx.iconesEmCache(PCx.TAMANHOS[0]) : {} }); }).then(function (buf) {
        baixar("dimensionamento-hidrossanitario.xlsx", buf, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        E.msg = { k: "ok", t: "Planilhas geradas (dimensionamento-hidrossanitario.xlsx)." }; redesenhar();
      }, function (er) { E.msg = { k: "erro", t: "As planilhas falharam: " + (er && er.message ? er.message : er) }; redesenhar(); });
    });
    return true;
  }
  /* ⚠ TODA TRAVA PRECISA DE PORTA (14/12/2026): os avisos da tela moram no painel do hidro, que pode nem estar aberto — a porta é uma janela.
     22/12/2026: a janela NÃO recalcula nem aplica nada sozinha. Lista o que está abaixo do exigido; o principal gera com o desenho como está;
     "Trocar para os calculados" só troca o que a pessoa MARCAR (tudo desmarcado), num lote só (um Ctrl+Z). → false sem janela */
  function portaDaTrava(seguir, oQue) {
    var U = global.UI, tv = travaDn();
    if (!tv.bloqueia || !U || !U.modal) return false;
    var bts = [{ texto: "Cancelar", classe: "ghost", onClick: function () { U.fecharModal(); } }], h;
    function segue() { if (!portaDaTrava(seguir, oQue)) seguir(); }
    /* o que a pessoa VIU: o clique só vale para isto; se o modelo, a obra ou uma entrada mudaram com a janela aberta, a janela volta atualizada */
    var visto = tv.motivo === "abaixoDoExigido" ? chaveAceite(tv.pendentes) : chaveCalculo();
    function mudou() { toast("O cálculo mudou com a janela aberta: confira a lista de novo.", "aviso"); segue(); }
    if (tv.motivo === "abaixoDoExigido") {
      bts.push({ texto: "Trocar para os calculados", classe: "ghost", onClick: function () { U.fecharModal(); portaDeTroca(tv.pendentes, seguir, oQue, visto); } });
      bts.push({ texto: "Gerar com os diâmetros do desenho", classe: "primary", onClick: function () { U.fecharModal(); if (aceitarDn(visto)) segue(); else mudou(); } });
      h = '<p style="font-size:13px" data-hid="trava-dn">' + esc(tv.texto) + "</p>" + tabelaDn(tv.pendentes, false) +
        '<p style="font-size:12.5px;color:var(--text-dim,#666)">Gerando com o desenho, o documento registra "DN adotado pelo projetista" e a diferença.</p>';
    } else {
      if (tv.confirmavel) bts.push({ texto: "Emitir com diâmetros de água fria NÃO calculados — responsabilidade do RT", classe: "ghost", onClick: function () {
        U.fecharModal();
        if (visto !== chaveCalculo()) { mudou(); return; }
        /* ⚠ a ressalva da água fria vai no memorial, no manual e nas planilhas (comRessalva); as FOLHAS não a leem — o recado não pode prometer o contrário */
        if (confirmarAguaFriaSemCalculo()) { toast("Emissão confirmada pelo RT: a água fria sai com o DN do desenho, sem dimensionamento. A ressalva vai no memorial, no manual e nas planilhas.", "aviso"); segue(); }
      } });
      h = '<p style="font-size:13px" data-hid="trava-dn">' + esc(tv.texto) + "</p>" +
        '<p style="font-size:12.5px;color:var(--text-dim,#666)">' + esc(tv.confirmavel ? "Informe a alimentação (caixa d'água ou rede pública com a pressão) no painel do hidrossanitário e dimensione, ou confirme a emissão por conta do RT." : "Para " + oQue + " é preciso o cálculo.") + "</p>";
    }
    U.modal("Diâmetros do hidrossanitário", h, bts);
    return true;
  }
  function tabelaDn(l, marcar) {
    return '<div style="max-height:320px;overflow:auto"><table class="tbl" data-hid="dn-lista" style="font-size:12px"><thead><tr>' + (marcar ? "<th></th>" : "") + "<th>Trecho</th><th>Sistema</th><th>DN do desenho</th><th>DN exigido</th><th>Motivo do cálculo</th></tr></thead><tbody>" +
      l.map(function (x) { return "<tr>" + (marcar ? '<td><input type="checkbox" data-hid-troca="' + esc(x.id) + '"></td>' : "") + "<td>" + esc(x.id) + "</td><td>" + esc(x.sistemaNome) + "</td><td>" + x.desenhado + "</td><td><b>" + x.exigido + "</b></td><td>" + esc(x.motivo) + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }
  /* troca SÓ os marcados, num lote (um Ctrl+Z desfaz) */
  function trocarMarcados(ids) {
    var R = resultadoDocumentos(), q = {}; arr(ids).forEach(function (i) { q[String(i)] = 1; });
    var ops = arr(R && R.dnAdotado).filter(function (x) { return q[x.id]; }).map(function (x) { return { op: "instAlterar", id: x.id, dn: x.exigido }; });
    return ops.length ? aplicarOps(ops, "Diâmetros trocados", true, true) : false;
  }
  function portaDeTroca(lista, seguir, oQue, visto) {
    var U = global.UI;
    if (visto == null || visto !== chaveAceite(listaAtual())) { toast("O cálculo mudou com a janela aberta: confira a lista de novo.", "aviso"); if (!portaDaTrava(seguir, oQue)) seguir(); return; }
    U.modal("Trocar para os calculados", '<p style="font-size:13px">Marque os trechos que você quer trocar. Os não marcados ficam como foram desenhados.</p>' + tabelaDn(lista, true), [
      { texto: "Voltar", classe: "ghost", onClick: function () { U.fecharModal(); portaDaTrava(seguir, oQue); } },
      { texto: "Trocar os marcados", classe: "primary", onClick: function () {
        var ids = [], els = doc && doc.querySelectorAll ? doc.querySelectorAll("[data-hid-troca]") : [], i;
        for (i = 0; i < els.length; i++) if (els[i].checked) ids.push(els[i].getAttribute("data-hid-troca"));
        U.fecharModal();
        if (visto !== chaveAceite(listaAtual())) { toast("O cálculo mudou com a janela aberta: nada foi trocado. Confira a lista de novo.", "aviso"); if (!portaDaTrava(seguir, oQue)) seguir(); return; }
        if (!trocarMarcados(ids)) { toast(ids.length ? ((E.msg && E.msg.t) || "Não consegui trocar os diâmetros.") : "Nenhum trecho marcado: nada mudou.", "aviso"); portaDaTrava(seguir, oQue); return; }
        toast("Diâmetros trocados em " + ids.length + " trecho(s). Ctrl+Z desfaz.", "ok");
        if (!portaDaTrava(seguir, oQue)) seguir();
      } }
    ]);
  }
  function pranchas() {
    E.portaTrava = false;
    if (!exigeResultado()) { E.portaTrava = portaDaTrava(pranchas, "gerar as pranchas"); return false; }
    /* GERAR PRANCHAS (18/10/2026): a tela de configuração memorizada por obra (js/hidpranchasui.js); sem ela, o jogo padrão */
    var HPU = dep("HidPranchasUI");
    if (HPU && HPU.abrir && global.UI && global.UI.modal) {
      var emU = dadosEmpresa(), mU = modelo();
      return HPU.abrir({ resultado: resultadoDocumentos(), modelo: { estado: mU.estado, avaliarFam: mU.avaliarFam }, pavimentos: pavimentos(), empresa: emU.d || {}, obra: emU.obra || {}, logo: emU.logo || null,
                         obraKey: String((global.Gestao && global.Gestao._bimSel) || "geral"), obraId: String((global.Gestao && global.Gestao._bimSel) || "") });
    }
    var P = dep("HidPranchas"), m = modelo();
    if (!P || !P.gerar) { E.msg = { k: "erro", t: "Pranchas: módulo não carregado (js/hidpranchas.js)." }; redesenhar(); return false; }
    var em = dadosEmpresa(), r, pdf;
    try {
      r = P.gerar(resultadoDocumentos(), { estado: m.estado, avaliarFam: m.avaliarFam }, { pavimentos: pavimentos(), empresa: em.d && em.d.nome ? em.d : "", responsavel: em.d.responsavel || "", registro: em.d.crea || "", tituloProfissional: em.d.titulo || "",
                                                                                    obra: em.obra.nome || "", proprietario: em.obra.clienteNome || "", contratante: em.obra.clienteNome || "", local: em.obra.local || "", logo: em.logo || null });
      pdf = r && r.ok ? P.exportar(r, "pdf") : null;
    } catch (e) { E.msg = { k: "erro", t: "As pranchas falharam: " + (e && e.message ? e.message : e) }; redesenhar(); return false; }
    if (!r || !r.ok) { E.msg = { k: "erro", t: "Pranchas: " + arr(r && r.avisos).join(" ") }; redesenhar(); return false; }
    if (!pdf) { E.msg = { k: "erro", t: "Pranchas geradas, mas o conversor para PDF (js/svgpdf.js) não está disponível." }; redesenhar(); return false; }
    baixar("projeto-hidrossanitario.pdf", pdf, "application/pdf");
    E.msg = { k: arr(r.avisos).length ? "aviso" : "ok", t: "Pranchas geradas: " + r.folhas.length + " folha(s) em PDF" + (arr(r.avisos).length ? " — " + arr(r.avisos).length + " aviso(s) da emissão: conferir" : "") + "." };
    redesenhar();
    return true;
  }

  /* ------------------------------------------------------------------ TRAÇADO INTELIGENTE (js/hidrota.js) */
  var ROTA_GEO = ["alturaEnchimento", "alturaRamalAF", "peDireito"];
  var ROTA_ROT = { alturaEnchimento: "Enchimento do piso (m)", alturaRamalAF: "Ramal de água na parede (m)", peDireito: "Pé-direito (m)" };
  var ROTA_SIS = { esgoto: "Esgoto (tubo de queda)", ventilacao: "Ventilação (coluna)", agua_fria: "Água fria (coluna)" };
  function verticais(m, sistema) {
    var out = [], BI = dep("BimInst");
    if (!m || !BI) return out;
    try {
      BI.rede(m.estado, m.avaliarFam).trechos.forEach(function (t) {
        if (t.sistema !== sistema || Math.abs(t.p1.x - t.p2.x) > BI.TOL || Math.abs(t.p1.z - t.p2.z) > BI.TOL || Math.abs(t.p1.y - t.p2.y) <= BI.TOL) return;
        out.push({ id: t.id, x: t.p1.x, z: t.p1.z, yBase: Math.min(t.p1.y, t.p2.y), yTopo: Math.max(t.p1.y, t.p2.y) });
      });
    } catch (e) {}
    return out;
  }
  function aparelhosRota(m) {
    var HR = dep("HidRota"), out = { aparelhos: [], pecas: [] };
    if (!HR || !m) return out;
    try { var en = HR.entradaDoModelo(m.estado, m.avaliarFam, {}); out.aparelhos = en.aparelhos; out.pecas = en.pecas; } catch (e) {}
    return out;
  }
  function selecionados(lista) { return lista.filter(function (a) { return !E.rota.sel || E.rota.sel[a.id] !== false; }); }
  function destinoDe(m, sis) {
    var c = verticais(m, sis), ach = c.filter(function (x) { return x.id === E.rota.dest[sis]; })[0] || c[0];
    if (!ach) return null;
    return { tipo: sis === "esgoto" ? "tubo_queda" : "coluna", id: ach.id, x: ach.x, z: ach.z, yBase: ach.yBase, yTopo: ach.yTopo, existente: true };
  }
  function pisoPadrao(m, ap) {
    var ys = [], ids = {};
    ap.forEach(function (a) { ids[a.id] = 1; });
    arr(m && m.estado.familias).forEach(function (f) { if (ids[f.id] && isFinite(f.y)) ys.push(f.y); });
    return ys.length ? Math.min.apply(null, ys) : 0;
  }
  function opsDoModelo() {
    var BI = dep("BimInst"), b = B(), ops = [];
    try { ops = b && b.editarOps ? b.editarOps() : []; if (global.BimEdit && BimEdit.achatar) ops = BimEdit.achatar(ops); } catch (e) {}
    return arr(ops).filter(function (o) { return o && BI && BI.ehOp && BI.ehOp(o.op); });
  }
  function entradaRota(m) {
    var HR = dep("HidRota"), a = aparelhosRota(m), sel = selecionados(a.aparelhos.concat(a.pecas)), ids = sel.map(function (x) { return x.id; }), grupoDe = {};
    ids.forEach(function (i) { grupoDe[i] = "1"; });
    var piso = num(E.rota.piso, null); if (piso == null) piso = pisoPadrao(m, a.aparelhos);
    var par = { terreo: !!E.rota.terreo, atravessarViga: !!E.rota.atravessarViga };
    Object.keys(E.rota.params).forEach(function (k) { var v = num(E.rota.params[k], null); if (v != null) par[k] = v; });   // os campos da tela + os que o "Corrigir" preenche
    var dest = {}; ["esgoto", "ventilacao", "agua_fria"].forEach(function (s) { var d = destinoDe(m, s); if (d) dest[s] = d; });
    var en = HR.entradaDoModelo(m.estado, m.avaliarFam, { so: ids, grupoDe: grupoDe, grupos: [{ id: "1", piso: piso }], destinos: dest, piso: piso, parametros: par, opsModelo: opsDoModelo() });
    en.pecas = en.pecas.filter(function (p) { return ids.indexOf(p.id) >= 0; });
    return en;
  }
  function propor() {
    var m = modelo(), HR = dep("HidRota");
    if (!HR) { E.msg = { k: "erro", t: "Traçado automático: módulo não carregado (js/hidrota.js)." }; redesenhar(); return null; }
    if (!m) { E.msg = { k: "erro", t: "Abra o BIM para traçar." }; redesenhar(); return null; }
    var res = null;
    try { res = HR.propor(entradaRota(m)); } catch (e) { E.msg = { k: "erro", t: "O traçado falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    previaRota(null);
    E.rota.res = res; E.rota.opsNaProposta = m.ops; E.rota.aplicada = null; E.rota.sug = false; E.msg = null;
    redesenhar();
    return res;
  }
  function previaRota(i) {
    var b = B(), op = i == null || !E.rota.res ? null : E.rota.res.opcoes[i], novo = op ? i : null;
    if (E.rota.previaI === novo) return;
    E.rota.previaI = novo;
    try { E.rota.previa = b && b.editarPreviaInst ? b.editarPreviaInst(op ? op.ops : null) : null; } catch (e) { E.rota.previa = null; }
  }
  function aplicarRota(i) {
    var b = B(), m = modelo(), op = E.rota.res && E.rota.res.opcoes[i];
    if (!op || !b || !b.editarLote || !m) return false;
    if (m.ops !== E.rota.opsNaProposta) { E.msg = { k: "aviso", t: "O modelo mudou depois da proposta: proponha de novo antes de aplicar." }; redesenhar(); return false; }
    previaRota(null);
    var ok = b.editarLote({ op: "lote", id: "hid-rota-" + String(new Date().getTime()), origem: "hidrota", ops: JSON.parse(JSON.stringify(op.ops)) });
    if (!ok) { E.msg = { k: "erro", t: "O editor recusou o traçado." }; redesenhar(); return false; }
    var m2 = modelo(), inc = 0, BI = dep("BimInst");
    try { inc = BI.verificar(m2.estado, m2.avaliarFam).itens.filter(function (x) { return x.tipo === "inclinacao"; }).length; } catch (e) {}
    E.rota.aplicada = i; E.rota.opsNaProposta = m2.ops; E.rota.sug = true; E.rota.avisosInclinacao = inc;
    E.rota.idsAplicados = op.ops.map(function (o) { return o.id; }).filter(function (x) { return x != null; });
    E.resultado = null; E.opsNoCalculo = null; aplicarCores(null);
    E.msg = { k: inc ? "aviso" : "ok", t: "Traçado aplicado: " + op.nome + " (" + op.ops.length + " operações, uma entrada de desfazer). O modelador acusa " + inc + " aviso(s) de inclinação. Próximo passo: Dimensionar." };
    redesenhar();
    return true;
  }
  function usarSelecao(modo) {
    var b = B(), m = modelo(); if (!b || !b.selecao || !m) return false;
    var uids = arr(b.selecao().uids).map(function (u) { return String(u).replace(/^edit:/, ""); });
    if (modo === "aparelhos") {
      var tudo = aparelhosRota(m), todos = tudo.aparelhos.concat(tudo.pecas);
      var ok = todos.filter(function (a) { return uids.indexOf(a.id) >= 0; });
      if (!ok.length) { E.msg = { k: "aviso", t: "Nenhum aparelho do modelo está selecionado no 3D." }; redesenhar(); return false; }
      E.rota.sel = {}; todos.forEach(function (a) { E.rota.sel[a.id] = uids.indexOf(a.id) >= 0; });
      E.msg = { k: "info", t: ok.length + " aparelho(s) escolhido(s) pela seleção do 3D." };
    } else {
      var achou = false;
      ["esgoto", "ventilacao", "agua_fria"].forEach(function (s) { verticais(m, s).forEach(function (c) { if (uids.indexOf(c.id) >= 0) { E.rota.dest[s] = c.id; achou = true; } }); });
      E.msg = achou ? { k: "info", t: "Destino escolhido pela seleção do 3D." } : { k: "aviso", t: "Selecione no 3D um tubo vertical (tubo de queda ou coluna)." };
    }
    redesenhar();
    return true;
  }
  function htmlRota(m) {
    var HR = dep("HidRota"), h = '<div data-hid="rota" style="margin-top:12px;border-top:1px solid rgba(127,127,127,.25);padding-top:8px"><b>Traçado por opções (avançado)</b>';
    if (!HR) return h + '<p class="muted" style="font-size:12px">Traçado automático: módulo não carregado (js/hidrota.js).</p></div>';
    var a = aparelhosRota(m), lista = a.aparelhos.concat(a.pecas);
    h += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">Escolha os aparelhos do ambiente e para onde o esgoto, a ventilação e a água vão. O sistema propõe até três traçados (parede, piso, forro) e mostra por que cada um.</p>';
    if (!lista.length) return h + '<p class="muted" style="font-size:12px">Nenhum aparelho com ponto de ligação no modelo: coloque bacia, lavatório, chuveiro etc. (biblioteca abaixo).</p></div>';
    h += '<div data-hid="rota-aparelhos" style="display:flex;gap:10px;flex-wrap:wrap;font-size:12px;margin:4px 0">' + lista.map(function (x) {
      var on = !E.rota.sel || E.rota.sel[x.id] !== false;
      return '<label style="display:flex;align-items:center;gap:4px"><input type="checkbox" data-hid-campo="rota:sel:' + esc(x.id) + '"' + (on ? " checked" : "") + "> " + esc(rotulo(x.aparelho || x.peca || x.id)) + ' <span class="muted">(' + esc(x.id) + ")</span></label>";
    }).join("") + '<button class="btn sm ghost" data-hid="rota-sel-3d" title="Usa os aparelhos que estão selecionados no 3D">Usar seleção do 3D</button></div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
    ["esgoto", "ventilacao", "agua_fria"].forEach(function (s) {
      var c = verticais(m, s), sel = destinoDe(m, s);
      h += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>' + esc(ROTA_SIS[s]) + '</span><select class="inp" data-hid-campo="rota:dest:' + s + '">' +
        (c.length ? c.map(function (x) { return '<option value="' + esc(x.id) + '"' + (sel && sel.id === x.id ? " selected" : "") + ">" + esc(x.id + " (" + fmt(x.x, 2) + "; " + fmt(x.z, 2) + ")") + "</option>"; }).join("") : '<option value="">nenhum no modelo</option>') + "</select></label>";
    });
    h += '<button class="btn sm ghost" data-hid="rota-dest-3d" style="align-self:flex-end" title="Usa o tubo vertical selecionado no 3D">Usar seleção do 3D</button></div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + campo("Piso acabado (cota, m)", "rota:piso", E.rota.piso !== "" ? E.rota.piso : fmt(pisoPadrao(m, a.aparelhos), 2));
    ROTA_GEO.forEach(function (k) { h += campo(ROTA_ROT[k], "rota:geo:" + k, E.rota.params[k] != null && E.rota.params[k] !== "" ? E.rota.params[k] : fmt(HR.GEO[k], 2)); });
    h += '<label style="font-size:12px;display:flex;align-items:center;gap:4px"><input type="checkbox" data-hid-campo="rota:terreo"' + (E.rota.terreo ? " checked" : "") + "> Térreo (sobre o solo)</label>" +
      '<label style="font-size:12px;display:flex;align-items:center;gap:4px"><input type="checkbox" data-hid-campo="rota:viga"' + (E.rota.atravessarViga ? " checked" : "") + "> Permitir furo em viga</label></div>";
    h += '<button class="btn sm primary" data-hid="rota-propor">Propor traçados</button>';
    var R = E.rota.res; if (!R) return h + "</div>";
    var obs = m && E.rota.opsNaProposta != null && m.ops !== E.rota.opsNaProposta;
    if (obs) h += '<div data-hid="rota-obsoleta" style="border:1px solid ' + CORES.aviso + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>O modelo mudou depois da proposta.</b> Proponha de novo antes de aplicar.</div>';
    if (R.fixture) h += '<div style="border:1px solid ' + CORES.falha + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>TABELAS DE TESTE — NÃO É NORMA.</b></div>';
    if (!R.opcoes.length) h += '<p data-hid="rota-sem" style="font-size:12px;margin:6px 0"><b>Nenhum traçado fechou.</b> Veja abaixo o motivo de cada estratégia.</p>';
    R.opcoes.forEach(function (o, i) {
      var aplicada = E.rota.aplicada === i;
      h += '<div data-rota-op="' + i + '" data-hid="rota-opcao" style="border:1px solid rgba(127,127,127,.4);border-radius:10px;padding:8px 10px;margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>Opção ' + o.ordem + " — " + esc(o.nome) + "</b><span>" +
        '<button class="btn sm" data-hid="rota-previa" data-i="' + i + '" title="Mostra esta opção no 3D (também aparece ao passar o mouse sobre o cartão)">Ver no 3D</button> ' +
        '<button class="btn sm primary" data-hid="rota-aplicar" data-i="' + i + '"' + (obs || E.rota.aplicada != null ? " disabled" : "") + ">" + (aplicada ? "Aplicada" : "Aplicar esta opção") + "</button></span></div>" +
        '<p style="font-size:12px;margin:4px 0">' + fmt(o.comprimento, 2) + " m de tubo · " + o.conexoes + " conexões · custo relativo " + fmt(o.custoRelativo, 2) + (o.ordem === 1 ? " (a mais barata)" : "") + " · travessias: " + o.travessias.parede + " parede, " + o.travessias.laje + " laje, " + o.travessias.viga + " viga</p>" +
        '<details style="font-size:12px"><summary style="cursor:pointer">Por que esta opção</summary><ul style="margin:4px 0;padding-left:18px">' + arr(o.justificativa).map(function (j) { return "<li>" + esc(j) + "</li>"; }).join("") + "</ul></details>";
      var fonteAv = arr(o.problemas).length ? o.problemas : arr(o.avisos).map(function (t) { return { texto: t, elementos: [] }; });
      var probs = fonteAv.map(function (pb, k) {
        var ac = pb.acao && pb.acao.tipo ? pb.acao : null, pcs = arr(pb.elementos).length ? arr(pb.elementos) : (aplicada ? arr(E.rota.idsAplicados) : []);
        return { tipo: "rota" + i + "-" + k, titulo: pb.texto || String(pb), gravidade: "aviso", pecas: pcs,
                 solucoes: ac ? [{ id: "r" + i + "_" + k, texto: rotuloAcaoRota(ac) }] : [{ id: "n" + k, texto: "confira o ponto indicado e ajuste à mão, ou escolha outra opção" }] };
      });
      if (probs.length && dep("ProblemaCard")) h += ProblemaCard.lista(probs, { titulo: "Avisos desta opção (" + probs.length + ")", prefixoIndice: "r" + i + "_", acoes: function (sol) { return /^r\d+_\d+$/.test(String(sol.id)) ? sol.texto : false; }, gravidade: "aviso" });
      if (arr(o.pendencias).length) h += '<ul style="font-size:12px;margin:4px 0;padding-left:18px">' + o.pendencias.map(function (p) { return "<li><b>não verificado: falta " + esc(p.chave) + "</b> — " + esc(p.motivo) + "</li>"; }).join("") + "</ul>";
      h += "</div>";
    });
    if (arr(R.descartadas).length) h += '<div data-hid="rota-descartadas" style="font-size:12px;margin:6px 0"><b>Estratégias descartadas</b><ul style="margin:4px 0;padding-left:18px">' + R.descartadas.map(function (d) { return "<li><b>" + esc(d.nome) + ":</b> " + esc(d.motivo) + "</li>"; }).join("") + "</ul>" +
      (dep("ProblemaCard") ? ProblemaCard.lista(R.descartadas.map(function (d, k) { return { tipo: "descartada" + k, titulo: d.nome + ": " + d.motivo, gravidade: "aviso", pecas: arr(d.elementos), solucoes: d.acao && d.acao.tipo ? [{ id: "d" + k, texto: rotuloAcaoRota(d.acao) }] : [] }; }).filter(function (pb) { return pb.pecas.length || pb.solucoes.length; }),
        { titulo: "Estratégias descartadas: o que fazer", prefixoIndice: "d", acoes: function (sol) { return /^d\d+$/.test(String(sol.id)) ? sol.texto : false; }, gravidade: "aviso" }) : "") + "</div>";
    var geral = arr(R.pendencias).filter(function (p) { return !/^rota\.estrategia\./.test(p.chave); });
    if (geral.length) h += '<div data-hid="rota-pend" style="font-size:12px;margin:6px 0"><b>Não verificado (' + geral.length + ')</b><ul style="margin:4px 0;padding-left:18px">' + geral.slice(0, LIMITE_LISTA).map(function (p) { return "<li>falta " + esc(p.chave) + " — " + esc(p.motivo) + "</li>"; }).join("") + "</ul></div>";
    if (E.rota.sug) h += '<p style="font-size:12px;margin:6px 0">Traçado aplicado. <button class="btn sm primary" data-hid="dimensionar">Dimensionar agora</button></p>';
    return h + "</div>";
  }

  /* ------------------------------------------------------------------ biblioteca (famílias hid-*) */
  function indiceBiblioteca() {
    if (E._indice) return E._indice;
    var F = dep("HidFamilias"), out = { itens: [], fabricantes: [], familias: [] }, fv = {};
    if (!F) return out;
    try {
      F.todas().forEach(function (f) {
        out.familias.push({ id: f.id, nome: f.nome });
        arr(f.tipos).forEach(function (t) {
          if (t.oculta || t.legado) return;   /* caixas/ralos sem forma modelada ou sem cota (js/hidfamilias.js ocultar) e tipos legados saem da lista: fica só o correto */
          var fab = String((t.valores && t.valores.Fabricante) || "");
          out.itens.push({ fam: f.id, famNome: f.nome, tipo: t.id, nome: t.nome, fab: fab, conferir: !!(t.valores && t.valores.A_conferir) });
          if (fab && !fv[fab]) { fv[fab] = 1; out.fabricantes.push(fab); }
        });
      });
      out.fabricantes.sort();
    } catch (e) {}
    E._indice = out;
    return out;
  }
  function colocar(famId, tipoId) {
    var UI_ = global.FamiliaUI, f = UI_ && UI_.obter ? UI_.obter(famId) : null;
    if (!f) { E.msg = { k: "erro", t: "A biblioteca de famílias não tem " + famId + " (js/familiaui.js)." }; redesenhar(); return false; }
    if (tipoId && arr(f.tipos).length && !arr(f.tipos).some(function (t) { return t.id === tipoId; })) { E.msg = { k: "erro", t: "O tipo escolhido não existe mais na família " + f.nome + ": nada foi colocado (o motor não troca o modelo por outro em silêncio)." }; redesenhar(); return false; }   /* 15/11/2026: sem troca silenciosa pelo 1º tipo */
    UI_.colocar(f, tipoId);
    E.msg = { k: "info", t: "Clique no modelo para colocar: " + f.nome + "." };
    redesenhar();
    return true;
  }

  /* ------------------------------------------------------------------ HTML */
  var ST = { ok: "atende", reprovado: "não atende", pendente: "não verificado", nao_aplicavel: "não se aplica", recomendacao: "acima do recomendado" };
  function pilula(s) {
    var tom = s === "ok" ? "ok" : (s === "reprovado" ? "erro" : "alerta");
    return global.Modulo && Modulo.pilula ? Modulo.pilula(ST[s] || s, tom) : '<span style="font-weight:600;color:' + corDoStatus(s) + '">' + esc(ST[s] || s) + "</span>";
  }
  function campo(rot, nome, valor, extra) {
    return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:120px;flex:1"><span>' + esc(rot) + '</span><input class="inp" data-hid-campo="' + esc(nome) + '" value="' + esc(valor) + '" inputmode="decimal"' + (extra || "") + "></label>";
  }
  function htmlPrograma(m) {
    var us = usos(), h = '<div data-hid="programa"><b>Programa de necessidades</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
    h += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Uso da edificação</span><select class="inp" data-hid-campo="uso">' +
      us.map(function (u) { return '<option value="' + esc(u) + '"' + (u === E.uso ? " selected" : "") + ">" + esc(rotulo(u)) + "</option>"; }).join("") + "</select></label>";
    h += campo("Pavimentos", "v:pavimentos", E.valores.pavimentos);
    basesDoUso(E.uso).forEach(function (b) { h += campo(rotuloBase(b), "v:" + b, valorBase(b)); });
    h += campo("População (se já definida)", "populacao", E.populacao, ' placeholder="calculada pela norma"');
    h += "</div>";
    h += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">Valores iniciais de porte: confirme os da sua obra. A população e as quantidades vêm das tabelas de norma; o que não está nelas aparece como pendência.</p>';
    var q = quadro(m);
    if (!q) return h + '<p class="muted" style="font-size:12px">Quadro de aparelhos indisponível (motores do programa não carregados).</p></div>';
    if (q.populacao && q.populacao.valor != null) h += '<p style="font-size:12px;margin:4px 0">População: <b>' + fmt(q.populacao.valor, 0) + "</b>" + (q.consumoDiario && q.consumoDiario.L != null ? " · consumo diário: <b>" + fmt(q.consumoDiario.L, 0) + " L</b>" : "") +
      (q.reservacao && q.reservacao.minimo_L != null ? " · reservação mínima: <b>" + fmt(q.reservacao.minimo_L, 0) + " L</b>" : "") + "</p>";
    else h += '<p style="font-size:12px;margin:4px 0">População: <b>não verificado</b> — ' + esc(arr(q.populacao && q.populacao.passos).join(" ") || "informe a população ou complete o porte") + "</p>";
    h += '<table class="tbl" data-hid="quadro" style="font-size:12px;margin:4px 0 8px"><thead><tr><th>Aparelho</th><th>Exigido</th><th>No modelo</th><th>Situação</th><th>Fonte</th><th></th></tr></thead><tbody>';
    if (!arr(q.aparelhosMinimos).length) h += '<tr><td colspan="6" class="muted">Sem aparelhos mínimos tabelados para este uso: não verificado.</td></tr>';
    arr(q.aparelhosMinimos).forEach(function (a, i) {
      var g = dep("HidPrograma") ? HidPrograma.grupo(a.aparelho) : a.aparelho, fonte = a.fonte && (a.fonte.doc || a.fonte.norma) ? (a.fonte.doc || a.fonte.norma) + (a.fonte.pagina ? ", p. " + a.fonte.pagina : "") : "sem fonte";
      var bt = a.falta > 0 && FAMILIA_DO_GRUPO[g] ? '<button class="btn sm" data-hid="colocar-grupo" data-grupo="' + esc(g) + '" title="' + esc("Arma a colocação de " + a.falta + " " + rotulo(a.aparelho).toLowerCase()) + '">Corrigir: colocar</button>' : "";
      h += "<tr><td>" + esc(rotulo(a.aparelho)) + '</td><td title="' + esc(a.regra) + '">' + (a.exigido == null ? "—" : a.exigido) + "</td><td>" + a.noModelo + "</td><td>" +
        (a.exigido == null ? pilula("pendente") : (a.falta > 0 ? '<span style="color:' + CORES.falha + ';font-weight:600">faltam ' + a.falta + "</span>" : pilula("ok"))) + '</td><td style="font-size:11px">' + esc(fonte) + "</td><td>" + bt + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }
  function htmlAlimentacao(m) {
    var rs = reservatorios(m), pt = pontasAF(m), h = '<div data-hid="alimentacao"><b>Alimentação</b><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">';
    h += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Origem da água</span><select class="inp" data-hid-campo="alim:tipo">' +
      '<option value="reservatorio"' + (E.alim.tipo === "reservatorio" ? " selected" : "") + ">Reservatório (superior, por gravidade)</option>" +
      '<option value="rede_publica"' + (E.alim.tipo === "rede_publica" ? " selected" : "") + ">Rede pública (com pressão)</option></select></label>";
    if (E.alim.tipo === "rede_publica") {
      h += campo("Pressão disponível (kPa)", "alim:pressao_kpa", E.alim.pressao_kpa, ' placeholder="informe"');
      h += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Ponto de entrada (ponta de tubo de água fria)</span><select class="inp" data-hid-campo="alim:ponto">' +
        (pt.length ? pt.map(function (p) { return '<option value="' + esc(p.rot) + '"' + (p.rot === E.alim.ponto ? " selected" : "") + ">" + esc(p.rot) + "</option>"; }).join("") : '<option value="">nenhuma ponta livre no modelo</option>') + "</select></label>";
    } else {
      h += campo("Nível d'água mínimo (m)", "alim:nivelAgua", E.alim.nivelAgua, ' placeholder="cota da saída (conservador)"') + campo("Nível d'água máximo (m)", "alim:nivelAguaMax", E.alim.nivelAguaMax, ' placeholder="caixa cheia (opcional)"');
      [["mínimo", num(E.alim.nivelAgua, null)], ["máximo", num(E.alim.nivelAguaMax, null)]].forEach(function (x) {
        var fx = foraDaCaixa(m, x[1]); if (!fx) return;
        h += '<span data-hid="nivel-fora" style="flex-basis:100%;font-size:12px;color:' + CORES.falha + '">O nível ' + x[0] + " (" + fmt(x[1], 2) + " m) não entra na conta: a caixa vai de " + fmt(fx.y0, 2) + " a " + fmt(fx.y1, 2) + " m.</span>";
      });
      if (rs.length > 1) h += '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:200px;flex:2"><span>Reservatório que alimenta</span><select class="inp" data-hid-campo="alim:conector">' +
        rs.map(function (r) { return '<option value="' + esc(r.conector) + '"' + (r.conector === E.alim.conector ? " selected" : "") + ">" + esc(r.id + " (" + r.famId + ")") + "</option>"; }).join("") + "</select></label>";
      else if (!rs.length) h += '<span class="muted" style="font-size:12px;align-self:center">Nenhum reservatório no modelo: coloque uma caixa-d\'água (biblioteca abaixo) ou use a rede pública.</span>';
    }
    h += "</div>";
    h += '<label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-hid-campo="rec:ligado"' + (E.rec.ligado ? " checked" : "") + "> Reservatório inferior + recalque (bomba)</label>";
    if (E.rec.ligado) {
      h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + campo("Nível mínimo da sucção (m)", "rec:nivelSuccao", E.rec.nivelSuccao) + campo("Nível de chegada (m)", "rec:nivelChegada", E.rec.nivelChegada) + campo("Cota da bomba (m)", "rec:cotaBomba", E.rec.cotaBomba) +
        campo("Trechos da sucção (ids)", "rec:trechosSuccao", E.rec.trechosSuccao) + campo("Trechos do recalque (ids)", "rec:trechosRecalque", E.rec.trechosRecalque) + "</div>" +
        '<p class="muted" style="font-size:11.5px;margin:2px 0">Sem curva de bomba cadastrada, a escolha da bomba fica como "não verificado: falta a curva".</p>';
    }
    return h + "</div>" + htmlOpcoesAF(m);
  }
  /* ------------------------------------------------------------------ ÁGUA QUENTE, PLUVIAL E INCÊNDIO (entrada e resultado) */
  var IDF_SO = {};   /* cidades que só têm a equação IDF (fora da Tabela 5): o rótulo do select diz */
  function cidadesPluvial() {
    var NR = dep("HidNormas"), v = {}, out = [];
    try { arr(NR.linhas("ap.intensidade.localidade")).forEach(function (l) { if (l.localidade && !v[l.localidade]) { v[l.localidade] = 1; out.push(l.localidade); } }); } catch (e) {}
    /* cidades com equação IDF própria (tabela ap.idf) que não estão na Tabela 5: a escolha na tela leva ao ramo "idf" do hidap */
    try { arr(NR.linhas("ap.idf")).forEach(function (l) { if (l.localidade && !v[l.localidade]) { v[l.localidade] = 1; out.push(l.localidade); IDF_SO[l.localidade] = 1; } }); } catch (e) {}
    return out;
  }
  function ocupacoes() {
    var NR = dep("HidNormas"), out = [];
    try { arr(NR.linhas("in.it01.classificacao_ocupacao")).forEach(function (l) { if (l.divisao) out.push({ divisao: l.divisao, rot: l.divisao + " — " + l.descricao + " (grupo " + l.grupo + ")" }); }); } catch (e) {}
    return out;
  }
  function ficha(it) { return it && it.dados && it.dados.fichaTecnicaComoImpressa ? it.dados.fichaTecnicaComoImpressa : (it && it.dados) || {}; }
  function primeiroNumero(txt) { var m = String(txt == null ? "" : txt).replace(",", ".").match(/-?\d+(\.\d+)?/); return m ? Number(m[0]) : null; }
  function valorDaFicha(it, re) { var f = ficha(it), k = Object.keys(f).filter(function (x) { return re.test(x); })[0]; return k ? primeiroNumero(f[k]) : null; }
  function equipamentos(tipo) {
    var C = dep("HidCatalogo"), out = [];
    try { arr(C.itens({ tipo: tipo })).forEach(function (it) { out.push(it); }); } catch (e) {}
    return out;
  }
  function fonteDoItem(it) { var f = it && it.fonte || {}; return (f.arquivo || f.json || "catálogo") + (f.pagina ? ", p. " + f.pagina : ""); }
  /* áreas de cobertura lidas do MODELO (projeção horizontal): telhado por perímetro (contorno) e cobertura de 1/2 águas (x0..x1 × z0..z1) */
  function areasCobertura(m) {
    var out = [], est = m && m.estado || {};
    function poligono(P) { var a = 0, i, n = P.length; for (i = 0; i < n; i++) { var p = P[i], q = P[(i + 1) % n]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }   // hid:ok área pela fórmula do laço (geometria)
    arr(est.telhados).forEach(function (t) {
      var P = arr(t && t.contorno).map(function (q) { return Array.isArray(q) ? [Number(q[0]), Number(q[1])] : [Number(q && q.x), Number(q && q.z)]; });
      if (P.length >= 3 && P.every(function (q) { return isFinite(q[0]) && isFinite(q[1]); })) out.push({ id: String(t.id), area_m2: poligono(P), origem: "telhado" });   // hid:ok mínimo de 3 vértices (geometria)
    });
    arr(est.coberturas).forEach(function (c) {
      if (!c) return;
      var a = Math.abs((Number(c.x1) - Number(c.x0)) * (Number(c.z1) - Number(c.z0)));
      if (isFinite(a) && a > 0) out.push({ id: String(c.id), area_m2: a, origem: "cobertura" });
    });
    return out;
  }
  function alturaDoModelo() { var ps = pavimentos(); if (ps.length < 2) return null; var c = ps.map(function (p) { return p.cota; }); return Math.max.apply(null, c) - Math.min.apply(null, c); }

  /* ---------------------------------------------------------------- O AQUECEDOR QUE ESTÁ NO MODELO (25/12/2026)
     ⚠ Roteiro do defeito: o painel nascia com a água quente DESLIGADA e nunca dizia ao motor em que aparelho a água fria vira quente (aguaQuente.alimentacao). Com o boiler desenhado e
     ligado nas duas redes, a entrada dele ficava sem vazão nem peso, a falta subia pelo barrilete e TODAS as pressões da casa saíam "pendente" — o quadro de pressões da prancha
     vinha sem um número e o isométrico escrevia "P - kPa". O motor já sabia resolver (js/hiddimensionar.js, pontosExtra); faltava contar a ele o que o desenho mostra.
     Enquanto a pessoa não mexe no painel, vale o aquecedor do modelo; mexeu em qualquer campo, valem os dela (E.aq.auto = false) — e o painel tem a volta ("Seguir o aquecedor do modelo").
     Painel gravado antes desta regra com a água quente LIGADA é escolha da pessoa: fica como está. */
  function aquecedoresDoModelo(m) {
    var T = dep("HidAQTraco"); if (!T || !T.aquecedores || !m || !m.estado) return [];
    var L; try { L = arr(T.aquecedores(m.estado, m.avaliarFam)); } catch (e) { return []; }
    if (L.length < 2) return L;
    /* mais de um: o que tem tubo na saída de água quente vem primeiro (é a rede dele que o cálculo resolve) */
    var livre = {}, BI = dep("BimInst");
    try { arr(BI.rede(m.estado, m.avaliarFam).conectoresLivres).forEach(function (k) { if (k.sistema === "agua_quente") livre[String(k.famInst)] = 1; }); } catch (e2) {}
    return L.filter(function (A) { return !livre[String(A.f.id)]; }).concat(L.filter(function (A) { return livre[String(A.f.id)]; }));
  }
  function aqSegueModelo() { return E.aq.auto === undefined ? !E.aq.ligado : !!E.aq.auto; }
  /* a configuração que VALE agora. Não grava nada: o estado da tela segue sendo o que a pessoa escolheu */
  function aqVigente(m) {
    var a = {}, L = aquecedoresDoModelo(m); Object.keys(E.aq).forEach(function (k) { a[k] = E.aq[k]; });
    a.modelo = L; a.auto = aqSegueModelo(); if (!a.auto) return a;
    a.ligado = L.length > 0; if (!L.length) return a;
    var A = L[0], iguais = L.filter(function (x) { return !!x.acumulacao === !!A.acumulacao; }), vol = 0, pot = 0, semPot = false;
    a.tipo = A.acumulacao ? "acumulacao" : "passagem"; a.energia = A.gas ? "gas" : "eletrico"; a.tempoRecuperacao = "";
    a.aquecedor = A.acumulacao ? "" : String(A.f.tipoId || "").replace(/^t-/, "");
    iguais.forEach(function (x) { var v = x.valores || {}, p = num(v.Potencia_kW, null) != null ? num(v.Potencia_kW, 0) : num(v.Potencia_W, 0) / 1000; vol += num(v.Volume_L, 0); if (p > 0) pot += p; else semPot = true; });   // hid:ok W → kW
    a.volume = A.acumulacao && vol > 0 ? vol : ""; a.potencia_kW = A.acumulacao && !semPot ? pot : null;
    return a;
  }
  /* mexeu num campo: o que estava na tela (lido do modelo) vira o ponto de partida dela */
  function aqDaPessoa(m) {
    if (!aqSegueModelo()) { E.aq.auto = false; return; }
    var a = aqVigente(m); ["ligado", "tipo", "energia", "aquecedor", "coletor", "tempoRecuperacao", "volume"].forEach(function (k) { E.aq[k] = a[k]; }); E.aq.auto = false;
  }
  function textoAquecedor(A) {
    var v = A.valores || {}, p = num(v.Potencia_kW, null) != null ? num(v.Potencia_kW, 0) : num(v.Potencia_W, 0) / 1000;   // hid:ok W → kW
    return A.nome + (v.Fabricante ? " " + v.Fabricante : "") + (v.Codigo ? " " + v.Codigo : "") + (num(v.Volume_L, 0) > 0 ? ", " + fmt(v.Volume_L, 0) + " L" : "") + (p > 0 ? ", " + fmt(p, 1) + " kW" : "");
  }
  /* a ficha do aquecedor de passagem: cada fabricante escreve a vazão e a pressão mínima com um nome */
  function fichaAquecedor(it) {
    function v(rs) { var i, x; for (i = 0; i < rs.length; i++) { x = valorDaFicha(it, rs[i]); if (x != null) return x; } return null; }
    var q = v([/Vazão de água/i, /^vazaoDeltaT20_Lmin$/]), p = v([/Pressão de água.*mínima/i, /^pressaoMinimaAcionamento_mca$/, /^pressaoMin_mca$/]), o = { nome: it.codigo, vazao_l_min: q, fonte: fonteDoItem(it) };
    if (p != null) o.pressaoMin_kpa = p * 9.80665;   // hid:ok mca → kPa (g = 9,80665 m/s², física)
    return o;
  }
  function aquecedoresCatalogo(energia) { return equipamentos(energia === "eletrico" ? "aquecedor_eletrico_passagem" : "aquecedor_gas_passagem"); }

  function isolamentoDoModelo(m) {
    var ts = arr(m && m.estado && m.estado.instalacoes && m.estado.instalacoes.trechos).filter(function (t) { return t && t.sistema === "agua_quente"; });
    return { total: ts.length, falta: ts.filter(function (t) { return t.isolamento !== true; }).map(function (t) { return String(t.id); }) };
  }
  function entradaAQ(m) {
    var a = aqVigente(m || modelo()); if (!a.ligado) return null;
    var cfg = { uso: E.uso, aquecimento: { tipo: a.tipo, energia: a.tipo === "solar" ? "solar" : a.energia } }, it;
    if (num(a.tempoRecuperacao, null) != null) cfg.aquecimento.tempoRecuperacao_h = num(a.tempoRecuperacao, null);
    else if (a.tipo === "acumulacao" && num(a.potencia_kW, 0) > 0) cfg.aquecimento.potencia_kW = num(a.potencia_kW, 0);
    if (num(a.volume, null) != null) cfg.aquecimento.volumeAdotado_L = num(a.volume, null);
    if (a.auto && a.volume) cfg.aquecimento.fonteVolume = "o aquecedor do modelo: " + textoAquecedor(a.modelo[0]) + (a.modelo.length > 1 ? " e mais " + (a.modelo.length - 1) : "");
    if (a.tipo === "passagem" && a.aquecedor) {
      it = aquecedoresCatalogo(a.energia).filter(function (x) { return x.id === a.aquecedor; })[0];
      if (it) cfg.aquecedor = fichaAquecedor(it);
    }
    if (a.tipo === "passagem" && num(a.perda, null) != null) { cfg.aquecedor = cfg.aquecedor || {}; cfg.aquecedor.perda_kpa = num(a.perda, null); }
    /* de onde a rede de água quente parte e quem consome a água fria: é o que o desenho mostra, com o painel automático ou não */
    if (a.modelo.length) {
      var fontes = a.modelo.map(function (A) { return { conector: String(A.aq.id), entradaAF: String(A.f.id) }; });
      cfg.alimentacao = fontes[0]; if (fontes.length > 1) cfg.alimentacao.outros = fontes.slice(1);
    }
    if (a.tipo === "solar" && a.coletor) {
      it = equipamentos("coletor_solar").filter(function (x) { return x.id === a.coletor; })[0];
      if (it) { var ar = valorDaFicha(it, /Área externa/i); if (ar != null) cfg.aquecimento.coletorArea_m2 = ar; }
    }
    /* limitador de 45 °C nos pontos de banho e lavatório (NBR 5626:2020 6.10.4.3). ⚠ Três estados, nunca "nasce previsto": a caixa nascia marcada em toda obra e
       a verificação saía "atende" sozinha (revisão 1.2.613, item 1). Só a marcação da pessoa (limitadorConfirmado) vale como previsto; desmarcar é "não tem"
       (reprova); sem escolha é "a confirmar". Gravação antiga com limitador: true era o padrão da tela, não escolha — por isso o campo novo. */
    if (a.limitador !== false) {
      if (a.limitadorConfirmado === true) { cfg.limitador45 = true; cfg.fonteLimitador45 = "confirmado no projeto (misturador termostático ou válvula limitadora)"; }
      else cfg.limitador45AConfirmar = true;
    }
    /* isolamento: o tubo do modelo GUARDA se é isolado (o traçado automático marca, e o orçamento cobra o isolante). O cálculo dizia "o modelo não informa" — informava. */
    var iq = isolamentoDoModelo(m || modelo());
    if (a.isolamento === true) { cfg.isolamento = true; cfg.fonteIsolamento = "declarado no painel"; }
    else if (iq.total && !iq.falta.length) { cfg.isolamento = true; cfg.fonteIsolamento = "lido do modelo (" + iq.total + " trechos)"; }
    else if (iq.falta.length) cfg.isolamentoFalta = iq.falta;
    return cfg;
  }
  function entradaAP(m) {
    var a = E.ap; if (!a.ligado) return null;
    var cfg = { situacao: a.situacao }, ar = areasCobertura(m);
    if (a.cidade && a.cidade !== "__outra") { cfg.cidade = a.cidade; var av = avisoCidade(); if (av) cfg.avisoCidade = av; }
    if (num(a.intensidade, null) != null) { cfg.intensidade_mm_h = num(a.intensidade, null); if (a.fonteIntensidade) cfg.fonteIntensidade = a.fonteIntensidade; }
    if (ar.length) cfg.areas = ar.map(function (x) { return { id: x.id, area_m2: x.area_m2 }; });
    else if (num(a.areaCobertura, null) != null) cfg.areas = [{ id: "cobertura", area_m2: num(a.areaCobertura, null) }];
    arr(cfg.areas).forEach(function (x) { if (E.destinosAP[x.id]) x.destino = { calha: E.destinosAP[x.id] }; });   // escolha feita pelo "Corrigir" (acao.tipo "destino")
    return cfg;
  }
  /* pavimentos do modelo para marcar a isenção D.2; modelo sem níveis: um pavimento único, sem cota */
  function pavsD2() { var p = pavimentos(); return p.length ? p : [{ nome: "Pavimento único" }]; }
  /* J2: hidrantes e extintores que o MODELO já tem (peças do biminst e famílias hid-hidrante-abrigo / hid-extintor), por pavimento (cota).
     O motor verifica a cobertura dos existentes e só propõe o que falta; depois de Aplicar, recalcular não repropõe os mesmos.
     Chuveiros modelados (peça chuveiro_automatico e família hid-sprinkler) vão em pavimentos[].chuveiros. */
  function pecasExistentes(m, pavs) {
    var est = m && m.estado || {}, lista = [], out = {};
    arr(est.instalacoes && est.instalacoes.pecas).forEach(function (p) { if (p && (p.peca === "hidrante_abrigo" || p.peca === "extintor" || p.peca === "chuveiro_automatico")) lista.push({ id: String(p.id), tipo: p.peca === "extintor" ? "ext" : (p.peca === "chuveiro_automatico" ? "chu" : "hid"), x: Number(p.x), y: Number(p.y), z: Number(p.z) }); });
    arr(est.familias).forEach(function (f) { if (f && (f.famId === "hid-hidrante-abrigo" || f.famId === "hid-extintor" || f.famId === "hid-sprinkler")) lista.push({ id: String(f.id), tipo: f.famId === "hid-extintor" ? "ext" : (f.famId === "hid-sprinkler" ? "chu" : "hid"), x: Number(f.x), y: Number(f.y), z: Number(f.z) }); });
    var ord = arr(pavs).slice().sort(function (a, b) { return (a.cota == null ? 0 : a.cota) - (b.cota == null ? 0 : b.cota); });
    lista.forEach(function (q) {
      if (!isFinite(q.x) || !isFinite(q.z)) return;
      var nome = null;
      if (ord.length === 1 || !isFinite(q.y)) nome = ord[0] && ord[0].nome;
      else ord.forEach(function (p, i) { var lim = i + 1 < ord.length ? ord[i + 1].cota : Infinity; if (q.y >= p.cota - 0.05 && q.y < lim - 0.05) nome = p.nome; });   // hid:ok tolerância de nível de 5 cm (geometria)
      if (nome == null) return;
      var o = out[nome] = out[nome] || { hidrantes: [], extintores: [], chuveiros: [] };
      (q.tipo === "ext" ? o.extintores : (q.tipo === "chu" ? o.chuveiros : o.hidrantes)).push({ id: q.id, x: q.x, z: q.z });
    });
    return out;
  }

  /* chuveiros automáticos (NBR 10897:2020, CONTRATO-INCENDIO §2): só vai o que o RT preencheu; sem risco o motor sugere pela Tabela A.1 (premissa) */
  function chuveirosEntrada(a) {
    var c = a.ch || {}, q = {};
    if (c.risco) q.risco = c.risco;
    if (c.metodo) q.metodo = c.metodo;
    if (num(c.k, null) != null) q.k = num(c.k, null);
    if (num(c.peDireito, null) != null) q.peDireito_m = num(c.peDireito, null);
    if (num(c.defletor, null) != null) q.defletorTeto_mm = num(c.defletor, null);
    if (num(c.areaSistema, null) != null) q.areaSistema_m2 = num(c.areaSistema, null);
    var ob = String(c.obstrucoes || "").split(/\n+/).map(function (l, i) { var p = l.split(";"); return { id: "o" + (i + 1), tipo: String(p[0] || "").trim(), a_mm: num(p[1], null), b_mm: num(p[2], null) }; }).filter(function (o) { return o.tipo && o.a_mm != null; });
    if (ob.length) q.obstrucoes = ob;
    var pre = Object.keys(q).filter(function (k) { return k !== "metodo" || q.metodo !== "calculo"; });   // o método padrão sozinho = nada preenchido
    return pre.length ? q : null;
  }
  function entradaINC(m) {
    var a = E.inc; if (!a.ligado) return null;
    var cfg = { ocupacao: a.ocupacao, area_m2: num(a.area, null), altura_m: num(a.altura, null), construidaAte2005: !!a.construidaAte2005 };
    if (num(a.carga, null) != null) cfg.cargaIncendio_MJm2 = num(a.carga, null);
    var pv = pavimentos(); if (pv.length) cfg.nPavimentos = pv.length;
    /* nível máximo da reserva (IT 17 5.8.8): o informado aqui ou, sendo a mesma caixa, o nível máximo da água fria */
    var nm = num(a.nivelMax, null); if (nm == null) nm = num(E.alim.nivelAguaMax, null);
    if (nm != null) cfg.rede = { origem: { nivelMax_m: nm } };
    if (a.extintorCap) cfg.extintor = { capacidade: a.extintorCap };
    var pol = poligonosPorNivel(m), ex0 = pecasExistentes(m, pavsD2());
    var d2 = pavsD2().map(function (p, i) {
      var o = { nome: p.nome, isencaoD2: !!a.d2[i] }; if (p.cota != null) o.cota = p.cota;
      if (ex0[p.nome]) { if (ex0[p.nome].hidrantes.length) o.hidrantes = ex0[p.nome].hidrantes; if (ex0[p.nome].extintores.length) o.extintores = ex0[p.nome].extintores; if (ex0[p.nome].chuveiros.length) o.chuveiros = ex0[p.nome].chuveiros; }
      if (num(a.ch.peDireito, null) != null) o.peDireito_m = num(a.ch.peDireito, null);
      if (pol[p.nome]) { o.poligono = pol[p.nome].poligono; if (arr(pol[p.nome].acessos).length) o.acessos = pol[p.nome].acessos; }
      return o;
    });
    if (d2.some(function (p) { return p.isencaoD2 || p.poligono || p.hidrantes || p.extintores || p.chuveiros || p.peDireito_m != null; })) cfg.pavimentos = d2;
    var chq = chuveirosEntrada(a); if (chq) cfg.chuveiros = chq;
    if (arr(a.confirmacoes).length) cfg.confirmacoesRT = JSON.parse(JSON.stringify(a.confirmacoes));
    return cfg;
  }
  /* A CIDADE DA CHUVA (25/12/2026): a da obra, quando está nas tabelas. Antes toda obra começava em Barbacena/MG, calada — a calha de uma obra em Goiás saía com a
     chuva de Barbacena e nada dizia isso. Sem a cidade da obra na tabela, começa por uma do mesmo estado (ou Barbacena) e o aviso manda conferir. */
  function semAcento(s) { s = String(s == null ? "" : s).trim().toLowerCase(); return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s; }
  function cidadeDaObra() {
    var o = dadosEmpresa().obra || {}, c = String(o.cidade || "").trim(), uf = String(o.uf || "").trim().toUpperCase(), ml;
    if (!c) { ml = /^\s*([^\/,]+?)\s*(?:\/|,| - )\s*([A-Za-z]{2})\s*$/.exec(String(o.local || "")); if (ml) { c = ml[1]; uf = ml[2].toUpperCase(); } }
    return c ? c + (uf ? "/" + uf : "") : "";
  }
  function cidadeInicial(cs) {
    var co = cidadeDaObra(), alvo = semAcento(co), uf = (/\/([A-Z]{2})$/.exec(co) || [])[1];
    var igual = co ? cs.filter(function (c) { return semAcento(c) === alvo; })[0] : null;
    if (igual) return igual;
    var bq = cs.indexOf("Barbacena/MG") >= 0 ? "Barbacena/MG" : (cs[0] || "__outra");   // a tabela de intensidades cresceu: a cidade da obra da RA (MG) é o padrão
    return uf && uf !== "MG" ? (cs.filter(function (c) { return c.slice(-3) === "/" + uf; })[0] || bq) : bq;   // hid:ok 3 caracteres do fim do código ("/UF"), só texto
  }
  /* o que dizer quando a chuva da conta não é a da cidade da obra e ninguém escolheu isso (a escolha da pessoa no campo vale sem recado) */
  function avisoCidade() {
    if (E.ap.cidadeAuto !== true || !E.ap.cidade || E.ap.cidade === "__outra") return "";
    var co = cidadeDaObra();
    if (co && semAcento(co) === semAcento(E.ap.cidade)) return "";
    return (co ? co + " não está nas tabelas de chuva" : "a obra não tem cidade no cadastro") + ": a conta usou a chuva de " + E.ap.cidade + ". Escolha a cidade de referência no campo Cidade ou informe a intensidade com a fonte";
  }
  /* padrões ao abrir ("zero configuração"): a cidade da obra, a divisão A-2, área do programa e altura do modelo */
  function padroesSistemas() {
    var cs = cidadesPluvial(), os = ocupacoes();
    /* a Barbacena posta sozinha antes desta regra, com o pluvial nunca ligado (ninguém a escolheu), segue a regra nova */
    if (!E.ap.cidade || (E.ap.cidadeAuto === undefined && !E.ap.ligado && E.ap.cidade === "Barbacena/MG")) { E.ap.cidade = cidadeInicial(cs); E.ap.cidadeAuto = true; }
    if (!E.inc.ocupacao) E.inc.ocupacao = (os.filter(function (o) { return o.divisao === "A-2"; })[0] || os[0] || {}).divisao || "";
    if (E.inc.area === "") E.inc.area = E.valores.area_m2 != null ? E.valores.area_m2 : INICIAL.area_m2;
    if (E.inc.altura === "") { var h = alturaDoModelo(); if (h != null && h > 0) E.inc.altura = Math.round(h * 100) / 100; }   // hid:ok arredondamento a 2 casas
  }
  function selectOpc(nome, rot, valor, opcoes) {
    return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>' + esc(rot) + '</span><select class="inp" data-hid-campo="' + esc(nome) + '">' +
      opcoes.map(function (o) { return '<option value="' + esc(o.v) + '"' + (String(o.v) === String(valor) ? " selected" : "") + ">" + esc(o.t) + "</option>"; }).join("") + "</select></label>";
  }
  function caixa(nome, rot, ligado) { return '<label style="font-size:12px;display:flex;align-items:center;gap:6px;margin:4px 0"><input type="checkbox" data-hid-campo="' + nome + '"' + (ligado ? " checked" : "") + "> <b>" + esc(rot) + "</b></label>"; }

  function htmlAguaQuente(m) {
    var a = aqVigente(m || modelo()), h = '<div data-hid="aq">' + caixa("aq:ligado", "Água quente", a.ligado), nM = a.modelo.length;
    if (nM) {
      h += a.auto ? '<p class="muted" data-hid="aq-modelo" style="font-size:11.5px;margin:2px 0">Lido do modelo: ' + esc(textoAquecedor(a.modelo[0])) + (nM > 1 ? " (e mais " + (nM - 1) + ")" : "") + ". Mude qualquer campo para usar os seus valores.</p>"
                  : caixa("aq:auto", "Seguir o aquecedor do modelo", false) + '<p class="muted" data-hid="aq-modelo" style="font-size:11.5px;margin:2px 0">No modelo: ' + esc(textoAquecedor(a.modelo[0])) + (nM > 1 ? " (e mais " + (nM - 1) + ")" : "") +
                    (a.ligado ? ". O cálculo usa os valores que você informou." : ". Com a água quente desligada a entrada do aquecedor fica sem consumo, e as pressões da água fria saem pendentes.") + "</p>";
    }
    if (!a.ligado) return h + "</div>";
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
      selectOpc("aq:tipo", "Tipo de aquecimento", a.tipo, [{ v: "passagem", t: "Passagem (aquecedor instantâneo)" }, { v: "acumulacao", t: "Acumulação (reservatório térmico)" }, { v: "solar", t: "Solar (coletores)" }]);
    if (a.tipo !== "solar") h += selectOpc("aq:energia", "Energia", a.energia, [{ v: "gas", t: "Gás" }, { v: "eletrico", t: "Elétrico" }]);
    if (a.tipo === "passagem") {
      var eq = aquecedoresCatalogo(a.energia);
      h += selectOpc("aq:aquecedor", "Aquecedor do catálogo", a.aquecedor, [{ v: "", t: eq.length ? "— escolha (sem escolha: não verificado) —" : "catálogo sem aquecedores" }].concat(eq.map(function (it) { return { v: it.id, t: it.codigo + (it.fabricante ? " (" + it.fabricante + ")" : "") }; }))) +
        campo("Perda de carga no aquecedor (kPa)", "aq:perda", a.perda, ' placeholder="do catálogo do fabricante"');   /* sem ela a rede de água quente fica sem pressão: o motor cobrava e a tela não tinha onde informar */
    } else if (a.tipo === "solar") {
      var co = equipamentos("coletor_solar");
      h += selectOpc("aq:coletor", "Coletor solar do catálogo", a.coletor, [{ v: "", t: co.length ? "— escolha (sem escolha: não verificado) —" : "catálogo sem coletores" }].concat(co.map(function (it) { return { v: it.id, t: it.codigo + (it.fabricante ? " (" + it.fabricante + ")" : "") }; })));
    } else h += campo("Tempo de recuperação (h)", "aq:tempoRecuperacao", a.tempoRecuperacao, num(a.potencia_kW, 0) > 0 ? ' placeholder="calculado pela potência do aquecedor"' : ' placeholder="informe"') + campo("Volume adotado (L)", "aq:volume", a.volume, ' placeholder="opcional: o menor comercial que atende"');
    h += "</div>" + caixa("aq:limitador", "Misturador termostático nos pontos de banho e lavatório (limita a 45 °C)", a.limitador !== false && a.limitadorConfirmado === true);
    if (a.limitador !== false && a.limitadorConfirmado !== true) h += '<p class="muted" data-hid="aq-lim45-nota" style="font-size:11.5px;margin:2px 0">Sem marcar, o limitador sai como item a confirmar. Marque quando a peça estiver prevista.</p>';
    var iq = isolamentoDoModelo(m || modelo());
    h += iq.total && !iq.falta.length ? '<p class="muted" data-hid="aq-isol" style="font-size:11.5px;margin:2px 0">Isolamento térmico: marcado em todos os ' + iq.total + " trechos de água quente do modelo.</p>"
      : caixa("aq:isolamento", "Isolamento térmico em toda a rede de água quente", a.isolamento === true) + (iq.falta.length ? '<p class="muted" data-hid="aq-isol" style="font-size:11.5px;margin:2px 0">No modelo, ' + iq.falta.length + " de " + iq.total + " trechos estão sem isolamento.</p>" : "");
    return h + "</div>";
  }
  function htmlPluvial(m) {
    var a = E.ap, h = '<div data-hid="ap">' + caixa("ap:ligado", "Águas pluviais", a.ligado);
    if (!a.ligado) return h + "</div>";
    var cs = cidadesPluvial(), ar = areasCobertura(m), tot = ar.reduce(function (s, x) { return s + x.area_m2; }, 0);
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
      selectOpc("ap:cidade", "Cidade (tabela de intensidades)", a.cidade, cs.map(function (c) { return { v: c, t: IDF_SO[c] ? c + " (equação IDF)" : c }; }).concat([{ v: "__outra", t: "Outra cidade (informar a intensidade)" }])) +
      selectOpc("ap:situacao", "Situação (período de retorno)", a.situacao, [{ v: "cobertura", t: "Cobertura / terraço" }, { v: "pavimentada", t: "Área pavimentada" }, { v: "sem_extravasamento", t: "Sem extravasamento" }]);
    var avC = avisoCidade(); if (avC) h += '<span data-hid="ap-cidade-aviso" style="flex-basis:100%;font-size:12px;color:' + CORES.falha + '">' + esc(avC.charAt(0).toUpperCase() + avC.slice(1)) + ".</span>";
    if (a.cidade === "__outra") h += campo("Intensidade informada pelo projetista (mm/h)", "ap:intensidade", a.intensidade, ' placeholder="informe"') + campo("Fonte da intensidade", "ap:fonteIntensidade", a.fonteIntensidade, ' placeholder="ex.: estudo, posto, ano"');
    h += (ar.length ? '<span class="muted" data-hid="ap-areas" style="font-size:12px;align-self:center;flex:2">Áreas lidas do modelo: ' + ar.length + " (" + fmt(tot, 1) + " m² em projeção horizontal)</span>" : campo("Área de cobertura (m²)", "ap:areaCobertura", a.areaCobertura, ' placeholder="sem telhado no modelo: informe"')) + "</div>";
    return h + "</div>";
  }
  /* COMPONENTE "Confirmações do RT" (item, justificativa, responsável): o mesmo no incêndio e na climatização.
     st = { confirmacoes: [], cfItem, cfJust, cfResp }; a = os atributos de cada tela (data-hid-* ou data-clim-*) e as sugestões de item. */
  function htmlConfirmacoes(st, a) {
    var id = "cf-sug-" + String(a.pre).replace(/\W/g, "");
    return '<div ' + a.raiz + ' style="font-size:12px;margin:6px 0"><b>Confirmações do RT</b> (item, justificativa, responsável — vão ao memorial)' +
      arr(st.confirmacoes).map(function (c, i) { return '<div ' + a.item + ' style="margin:2px 0">• ' + esc(c.item) + " — " + esc(c.justificativa) + " (" + esc(c.responsavel) + ') <button class="btn sm ghost" ' + a.del + ' data-i="' + i + '">remover</button></div>'; }).join("") +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:4px 0"><label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:120px;flex:1"><span>Item confirmado</span><input class="inp" ' + a.campo + '="' + a.pre + 'cfItem" value="' + esc(st.cfItem) + '" list="' + id + '"></label>' +
      '<datalist id="' + id + '">' + arr(a.sugestoes).map(function (x) { return '<option value="' + esc(x) + '">'; }).join("") + "</datalist>" +
      campoAttr("Justificativa", a.campo, a.pre + "cfJust", st.cfJust) + campoAttr("Responsável", a.campo, a.pre + "cfResp", st.cfResp) +
      '<button class="btn sm" ' + a.add + ' style="align-self:flex-end">Adicionar confirmação</button></div></div>';
  }
  function campoAttr(rot, attr, nome, valor) { return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:120px;flex:1"><span>' + esc(rot) + '</span><input class="inp" ' + attr + '="' + esc(nome) + '" value="' + esc(valor) + '"></label>'; }
  /* devolve o texto do erro (item, justificativa e responsável são obrigatórios) ou null quando adicionou */
  function confAdicionar(st) {
    if (!String(st.cfItem).trim() || !String(st.cfJust).trim() || !String(st.cfResp).trim()) return "Confirmação do RT: informe o item, a justificativa e o responsável.";
    st.confirmacoes.push({ item: String(st.cfItem).trim(), justificativa: String(st.cfJust).trim(), responsavel: String(st.cfResp).trim() }); st.cfItem = st.cfJust = st.cfResp = "";
    return null;
  }

  function htmlChuveiros(a) {
    var c = a.ch, R = E.resultado && E.resultado.sistemas && E.resultado.sistemas.incendio, ch = R && R.chuveiros, sug = ch && ch.risco && !c.risco;
    var exist = 0;
    var pol = pecasExistentes(modelo(), pavsD2()); Object.keys(pol).forEach(function (k) { exist += arr(pol[k].chuveiros).length; });
    var h = '<details data-hid="inc-chuv"' + (sug || ch ? " open" : "") + ' style="margin:6px 0"><summary style="cursor:pointer;font-size:12.5px"><b>Chuveiros automáticos (NBR 10897:2020)</b></summary><div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
      selectOpc("inc:ch:risco", "Classe de risco (vazio: sugestão do motor pela Tabela A.1)", c.risco, [{ v: "", t: "— sugestão do motor (Tabela A.1) —" }, { v: "leve", t: "leve" }, { v: "ordinario_1", t: "ordinário 1" }, { v: "ordinario_2", t: "ordinário 2" }, { v: "extra_1", t: "extra 1" }, { v: "extra_2", t: "extra 2" }]) +
      selectOpc("inc:ch:metodo", "Método", c.metodo, [{ v: "calculo", t: "por cálculo hidráulico" }, { v: "tabela", t: "por tabela (9.5)" }]) +
      campo("Fator K do chuveiro", "inc:ch:k", c.k, ' placeholder="catálogo do chuveiro"') + campo("Pé-direito (m)", "inc:ch:peDireito", c.peDireito, ' placeholder="informe"') +
      campo("Distância do defletor ao teto (mm)", "inc:ch:defletor", c.defletor, ' placeholder="informe"') + campo("Área do sistema (m²)", "inc:ch:areaSistema", c.areaSistema, ' placeholder="informe"') + "</div>" +
      taArea("Obstruções (tipo ; a em mm ; b em mm, uma por linha — ex.: lateral ; 300 ; 200)", "inc:ch:obstrucoes", c.obstrucoes, "lateral ; 300 ; 200") +
      '<p class="muted" style="font-size:12px;margin:4px 0">Chuveiros modelados lidos do modelo: ' + exist + ' (peça chuveiro_automatico e família hid-sprinkler). A rede e os ramais do cálculo hidráulico saem "não verificado: falta a rede" até serem informados.</p>';
    if (sug) h += '<p data-hid="inc-risco-sug" style="font-size:12px;margin:4px 0">O motor sugeriu o risco <b>' + esc(rotulo(ch.risco)) + '</b> (Tabela A.1). <button class="btn sm" data-hid="inc-risco-conf">Confirmar este risco</button></p>';
    return h + "</details>";
  }
  function htmlIncendio() {
    var a = E.inc, h = '<div data-hid="inc">' + caixa("inc:ligado", "Incêndio (ITs do CBMMG)", a.ligado);
    if (!a.ligado) return h + "</div>";
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
      selectOpc("inc:ocupacao", "Ocupação (Decreto 47.998/2020)", a.ocupacao, ocupacoes().map(function (o) { return { v: o.divisao, t: o.rot }; })) +
      campo("Área total (m²)", "inc:area", a.area) + campo("Altura (m)", "inc:altura", a.altura, ' placeholder="informe"') + campo("Carga de incêndio (MJ/m²)", "inc:carga", a.carga, ' placeholder="só se a tabela pedir"') + "</div>" +
      '<label style="font-size:12px;display:flex;align-items:center;gap:6px"><input type="checkbox" data-hid-campo="inc:construidaAte2005"' + (a.construidaAte2005 ? " checked" : "") + "> Construída até 01/07/2005</label>";
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + campo("Nível máximo da reserva (m)", "inc:nivelMax", a.nivelMax, ' placeholder="vazio: o nível máximo da água fria (mesma caixa)"') +
      campo("Capacidade do extintor especificado", "inc:extintorCap", a.extintorCap, ' placeholder="ex.: 2-A:20-B:C (do catálogo)"') + "</div>";
    var pvs = pavsD2();
    if (pvs.length) h += '<div data-hid="inc-d2" style="font-size:12px;margin:4px 0"><b>Isenção D.2 da IT 17</b> (pavimento duplex, triplex, mezanino, sobreloja): ' + pvs.map(function (p, i) {
      return '<label style="margin-right:10px"><input type="checkbox" data-hid-campo="inc:d2:' + i + '"' + (a.d2[i] ? " checked" : "") + "> " + esc(p.nome) + "</label>"; }).join("") + "</div>";
    h += htmlChuveiros(a);
    var polM = poligonosPorNivel(modelo()), semPiso = pavimentos().length ? pavimentos().filter(function (p) { return !polM[p.nome]; }) : [{ nome: "o pavimento (o modelo não tem níveis)" }];
    h += semPiso.length ? '<p data-hid="inc-sempiso" style="font-size:12px;margin:4px 0;color:' + CORES.aviso + '"><b>não verificado: falta o piso de ' + semPiso.map(function (p) { return esc(p.nome); }).join(", ") + '</b> — a cobertura dos hidrantes precisa do contorno: desenhar o piso (ou os ambientes) do pavimento no modelo.</p>'
      : (pavimentos().length ? '<p class="muted" data-hid="inc-comPiso" style="font-size:12px;margin:4px 0">Contorno e acessos dos pavimentos lidos do modelo.</p>' : "");
    h += htmlConfirmacoes(a, { raiz: 'data-hid="inc-conf"', item: 'data-hid="inc-conf-item"', add: 'data-hid="inc-conf-add"', del: 'data-hid="inc-conf-del"', campo: "data-hid-campo", pre: "inc:", sugestoes: [] });
    return h + "</div>";
  }
  function htmlSistemas(m) { return '<div data-hid="sistemas"><b>Água quente, pluvial e incêndio</b>' + htmlAguaQuente(m) + htmlPluvial(m) + htmlIncendio() + "</div>"; }

  /* resultado dos três sistemas: situação, números principais e "não verificado: falta X" por pendência */
  function pendLista(ps) {
    ps = arr(ps); if (!ps.length) return "";
    return '<ul style="font-size:12px;margin:2px 0 8px;padding-left:18px">' + ps.slice(0, LIMITE_LISTA).map(function (p) { return "<li><b>não verificado: falta " + esc(p.chave) + "</b> — " + esc(p.motivo) + "</li>"; }).join("") + "</ul>";
  }
  function pendDe(R, prefixos) {
    function casa(t) { return prefixos.some(function (x) { return String(t).indexOf(x) === 0; }); }
    return arr(R.pendencias).filter(function (p) { return casa(p.chave) || arr(p.usadoEm).some(casa); });
  }
  function chuveirosResumo(inc) {
    var ch = inc && inc.chuveiros; if (!ch || ch.exigido !== true) return ch && ch.exigido === false ? '<p data-hid="res-chuv" style="font-size:12px;margin:2px 0 6px">Chuveiros automáticos: não exigidos.</p>' : "";
    var d = ch.demanda || {};
    return '<p data-hid="res-chuv" style="font-size:12px;margin:2px 0 6px"><b>Chuveiros (NBR 10897:2020)</b> ' + pilula(ch.status === "calculado" ? "ok" : (ch.status || "pendente")) + " risco " + esc(rotulo(ch.risco || "não verificado")) + " · densidade " + (ch.densidade != null ? fmt(ch.densidade, 1) + " mm/min" : "não verificado") +
      " × área " + (ch.areaOperacao_m2 != null ? fmt(ch.areaOperacao_m2, 0) + " m²" : "não verificado") + " · " + (ch.nChuveirosArea != null ? ch.nChuveirosArea + " chuveiro(s) na área" : "") + " · K " + (ch.k != null ? ch.k : "não verificado") +
      " · reserva dos chuveiros " + (inc.reserva && inc.reserva.chuveiros_m3 != null ? fmt(inc.reserva.chuveiros_m3, 2) + " m³" : "não verificado") + (d.duracao_min != null ? " (" + d.duracao_min + " min)" : "") + (ch.hidraulico ? "" : " · cálculo hidráulico: não verificado: falta a rede") + "</p>";
  }
  function htmlResultadoSistemas(R) {
    var h = "", aq = R.sistemas && R.sistemas.agua_quente, ap = R.sistemas && R.sistemas.pluvial, inc = R.sistemas && R.sistemas.incendio, x;
    if (aq) {
      x = aq.aquecimento || {};
      h += '<div data-hid="res-aq"><b>Água quente</b> ' + pilula(aq.status === "vazio" ? "pendente" : aq.status) + '<p style="font-size:12px;margin:2px 0 6px">' +
        (aq.consumo && aq.consumo.volumeNecessario_L != null ? "volume necessário " + fmt(aq.consumo.volumeNecessario_L, 0) + " L · " : "") + "aquecimento " + esc(x.tipo || E.aq.tipo) +
        (x.potencia_kW != null ? " · " + fmt(x.potencia_kW, 1) + " kW" : "") + (x.nAquecedores != null ? " · " + x.nAquecedores + " aquecedor(es)" : "") + (x.nColetores != null ? " · " + x.nColetores + " coletor(es)" : "") + " · " + arr(aq.trechos).length + " trecho(s) de rede</p>" +
        arr(aq.avisos).filter(function (z) { return /limitador de 45 °C a confirmar/.test(z.texto || ""); }).map(function (z) { return '<p data-hid="aq-lim45" style="font-size:12px;margin:2px 0 6px"><b>A confirmar:</b> ' + esc(z.texto) + ". " + esc((z.corrigir && z.corrigir.texto) || "") + ".</p>"; }).join("") +   // hid:ok só o texto do aviso
        pendLista(pendDe(R, ["aq.", "entrada.aguaQuente", "água quente", "catalogo."])) + "</div>";
    }
    if (ap) {
      var it = ap.intensidade || {};
      h += '<div data-hid="res-ap"><b>Pluvial</b> ' + pilula(ap.status === "vazio" ? "pendente" : ap.status) + '<p style="font-size:12px;margin:2px 0 6px">' +
        (it.valor_mm_h != null ? "intensidade " + fmt(it.valor_mm_h, 0) + " mm/h (" + esc(it.origem || "") + (it.periodo_anos ? ", T = " + it.periodo_anos + " anos" : "") + ")" : "não verificado: falta a intensidade pluviométrica") +
        " · " + arr(ap.areas).length + " área(s) · " + arr(ap.trechos).length + " condutor(es)</p>" + pendLista(pendDe(R, ["ap.", "ch.", "entrada.pluvial", "pluvial"])) + "</div>";
    }
    if (inc) {
      var en = inc.enquadramento || {}, rs = inc.resumo || {}, hd = inc.hidrantes || {}, rv = inc.reserva || {};
      var exig = ["extintores", "hidrantes_mangotinhos", "chuveiros_automaticos"].map(function (k) { var me = (en.medidas || {})[k]; return rotulo(k) + ": " + (!me ? "—" : me.exigido === true ? "exigido" : me.exigido === false ? "não exigido" : "não verificado"); });
      h += '<div data-hid="res-inc"><b>Incêndio</b> ' + pilula(inc.status === "vazio" ? "pendente" : inc.status) + '<p style="font-size:12px;margin:2px 0 4px">' + esc(en.divisao || "") + (en.descricao ? " — " + esc(en.descricao) : "") + " · " + exig.map(esc).join(" · ") + "</p>" +
        '<p style="font-size:12px;margin:2px 0 6px">hidrantes: ' + (rs.hidrantes != null ? rs.hidrantes : "—") + " · extintores: " + (rs.extintores != null ? rs.extintores : "—") + " · chuveiros: " + (rs.chuveiros != null ? rs.chuveiros : "—") +
        " · reserva técnica de incêndio: " + (rv.total_L != null ? fmt(rv.total_L, 0) + " L" : "não verificado: falta a reserva") + (hd.bomba && hd.bomba.AMT_m != null ? " · AMT da bomba " + fmt(hd.bomba.AMT_m, 1) + " m" : "") + "</p>" +
        chuveirosResumo(inc) + pendLista(arr(inc.pendencias)) + "</div>";
    }
    return h;
  }

  /* "Corrigir" dos avisos do TRAÇADO (hidrota problemas[].acao): parametro → preenche o campo sugerido e propõe de novo;
     permitirFuroViga → marca e propõe de novo; qualquer outra (ajustar, peca, ponto, selecionar…) → seleciona as peças no 3D.
     Propor não altera o modelo: nada é aplicado em silêncio. */
  function rotuloAcaoRota(a) {
    if (a.tipo === "parametro") return "usar " + (a.campo || "o valor") + " = " + (a.sugerido != null ? a.sugerido : "o sugerido") + " e propor de novo";
    if (a.tipo === "permitirFuroViga") return "permitir furo em viga e propor de novo";
    return "selecionar a peça para ajustar";
  }
  function corrigirRota(a, elementos) {
    if (!a || !a.tipo) return false;
    if (a.tipo === "parametro" && a.campo) {
      if (a.sugerido == null) { E.msg = { k: "aviso", t: "Sem valor sugerido para " + a.campo + ": preencha o campo à mão." }; redesenhar(); return false; }
      E.rota.params[a.campo] = a.sugerido;
      propor();
      return true;
    }
    if (a.tipo === "permitirFuroViga") { E.rota.atravessarViga = true; propor(); return true; }
    var ids = arr(a.ids).length ? a.ids : arr(elementos);
    if (dep("ProblemaCard") && ids.length) ProblemaCard.mostrarNo3D(ids);
    return true;
  }

  /* ------------------------------------------------------------------ TRATAMENTO e FLUIDOS INDUSTRIAIS (tela) */
  function servicosInd() {
    var NR = dep("HidNormas"), v = {}, out = [];
    try { arr(NR.linhas("ind.velocidade.recomendada")).forEach(function (l) { if (l.servico && !v[l.servico]) { v[l.servico] = 1; out.push(l.servico); } }); } catch (e) {}
    return out;
  }
  /* "a ; b" por linha (vírgula decimal aceita) → [[a, b]] só com pares numéricos */
  function linhasPares(txt) {
    return String(txt == null ? "" : txt).split(/\n+/).map(function (l) { return l.split(/[;\t]/).map(function (x) { return num(x, null); }); }).filter(function (q) { return q.length >= 2 && q[0] != null && q[1] != null; });   // hid:ok par = 2 colunas
  }
  function entradaTR() {
    var a = E.tr; if (!a.ligado) return null;
    var cfg = { tipo: a.tipo };
    if (a.tipo === "eta") { if (num(a.vazao, null) != null) cfg.vazao_Ls = num(a.vazao, null); return cfg; }
    if (a.padrao) cfg.padrao = a.padrao;
    if (a.tipo === "ete") { if (num(a.tMedia, null) != null) cfg.temperatura_C = num(a.tMedia, null); return cfg; }
    if (num(a.limpezaAnos, null) != null) cfg.limpeza_anos = num(a.limpezaAnos, null);
    if (num(a.tMedia, null) != null || num(a.tMesFrio, null) != null) cfg.clima = { tMedia_C: num(a.tMedia, null), tMesFrio_C: num(a.tMesFrio, null) };
    /* ENSAIO DE PERCOLAÇÃO (NBR 17076:2024, Anexo N): leituras por cava (intervalo ; rebaixamento), ou a taxa média da área, ou o K médio por camadas */
    var inf = {}, ens = linhasPares(a.ensaios).map(function (q) { return { intervalo_min: q[0], rebaixamento_m: q[1] }; }), cam = linhasPares(a.camadas).map(function (q) { return { K_min_m: q[0], H_m: q[1] }; });
    if (ens.length) inf.ensaios = ens;
    if (num(a.percMedia, null) != null) inf.percolacao_min_m = num(a.percMedia, null);
    if (cam.length) inf.camadas = cam;
    if (Object.keys(inf).length) cfg.infiltracao = inf;
    if (num(a.lencol, null) != null) cfg.lencol = { profundidade_m: num(a.lencol, null) };
    return cfg;
  }
  /* rede industrial lida do modelo: trechos do sistema industrial; origem = ponta que ninguém alimenta; consumidores = pontas livres */
  function redeInd(m) {
    var BI = dep("BimInst"), R = null, nos = {}, chaves = {}, n = 0, trechos = [], de = {}, para = {};
    try { R = BI.rede(m.estado, m.avaliarFam); } catch (e) { return null; }
    function no(p) {
      var k = [Math.round(p.x * 50), Math.round(p.y * 50), Math.round(p.z * 50)].join("/");   // hid:ok mesma ponta a 2 cm (geometria do biminst)
      if (!chaves[k]) { chaves[k] = "N" + (n++); nos[chaves[k]] = { cota: p.y, x: p.x, y: p.y, z: p.z }; }
      return chaves[k];
    }
    arr(R.trechos).forEach(function (t) {
      if (t.sistema !== "industrial") return;
      var a = no(t.p1), b = no(t.p2); de[a] = (de[a] || 0) + 1; para[b] = (para[b] || 0) + 1;
      trechos.push({ id: t.id, de: a, para: b, comprimento_m: t.comprimento, dn: t.dn });
    });
    if (!trechos.length) return null;
    var origem = Object.keys(nos).filter(function (k) { return de[k] && !para[k]; })[0] || trechos[0].de;
    var cons = Object.keys(nos).filter(function (k) { return k !== origem && !de[k]; }).map(function (k) { return { id: "C-" + k, no: k }; });
    return { origem: origem, nos: nos, trechos: trechos, consumidores: cons };
  }
  function entradaIND(m) {
    var a = E.ind; if (!a.ligado) return null;
    var cfg = { fluido: { tipo: a.fluido }, material: a.material };
    if (a.fluido === "vapor") cfg.fluido.estado = a.estado;
    if (num(a.temperatura, null) != null) cfg.fluido.temperatura_C = num(a.temperatura, null);
    if (num(a.pressao, null) != null) cfg.fluido.pressao_kPa = num(a.pressao, null);
    if (a.servico) cfg.servico = a.servico;
    var rd = redeInd(m); if (rd) cfg.rede = rd;
    return cfg;
  }
  function taArea(rot, nome, valor, ph) { return '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:220px;flex:2"><span>' + esc(rot) + '</span><textarea class="inp" rows="3" data-hid-campo="' + esc(nome) + '" placeholder="' + esc(ph) + '">' + esc(valor) + "</textarea></label>"; }
  function htmlTratamento() {
    var a = E.tr, h = '<div data-hid="tr">' + caixa("tr:ligado", "Tratamento (fossa, ETE ou ETA)", a.ligado);
    if (!a.ligado) return h + "</div>";
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
      selectOpc("tr:tipo", "Tipo", a.tipo, [{ v: "fossa", t: "Fossa séptica + filtro anaeróbio + sumidouro/vala" }, { v: "ete", t: "ETE (UASB)" }, { v: "eta", t: "ETA (floculador, decantador, filtros)" }]);
    if (a.tipo === "eta") h += campo("Vazão de projeto (L/s)", "tr:vazao", a.vazao, ' placeholder="informe"');
    else {
      h += selectOpc("tr:padrao", "Padrão da residência", a.padrao, [{ v: "", t: "não informado (lado seguro)" }, { v: "alto", t: "alto" }, { v: "medio", t: "médio" }, { v: "baixo", t: "baixo" }]);
      h += campo("Temperatura média (°C)", "tr:tMedia", a.tMedia, ' placeholder="informe"');
      if (a.tipo === "fossa") h += campo("Temperatura do mês mais frio (°C) — K do tanque e T do filtro (Tabela D.1)", "tr:tMesFrio", a.tMesFrio, ' placeholder="informe"') + campo("Intervalo de limpeza (anos)", "tr:limpezaAnos", a.limpezaAnos) +
        taArea("Ensaio de percolação — leituras por cava (intervalo em min ; rebaixamento em m, uma por linha; mínimo 3) — NBR 17076, Anexo N", "tr:ensaios", a.ensaios, "ex.: 30 ; 0,05") +
        campo("ou taxa média de percolação da área (min/m)", "tr:percMedia", a.percMedia, ' placeholder="média das cavas"') + taArea("ou K médio por camadas (K em min/m ; espessura H em m, uma por linha)", "tr:camadas", a.camadas, "ex.: 40 ; 1,5") + campo("Lençol freático (m)", "tr:lencol", a.lencol, ' placeholder="profundidade"');
    }
    h += "</div>";
    if (a.tipo !== "eta") h += '<p class="muted" style="font-size:12px;margin:2px 0">A população vem do programa de necessidades (acima).</p>';
    if (a.tipo === "fossa") h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' + campo("Origem x (m)", "tr:ox", a.ox) + campo("Origem y — geratriz da chegada (m)", "tr:oy", a.oy) + campo("Origem z (m)", "tr:oz", a.oz) + "</div>";
    return h + "</div>";
  }
  function htmlIndustrial() {
    var a = E.ind, h = '<div data-hid="ind">' + caixa("ind:ligado", "Fluido industrial (ar comprimido, vapor, óleo, gás, água)", a.ligado);
    if (!a.ligado) return h + "</div>";
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0">' +
      selectOpc("ind:fluido", "Fluido", a.fluido, [{ v: "ar", t: "Ar comprimido" }, { v: "vapor", t: "Vapor" }, { v: "agua", t: "Água" }, { v: "oleo", t: "Óleo térmico" }, { v: "gn", t: "Gás natural" }, { v: "glp", t: "GLP" }, { v: "gas_ideal", t: "Outro gás (ideal)" }]);
    if (a.fluido === "vapor") h += selectOpc("ind:estado", "Estado", a.estado, [{ v: "saturado", t: "saturado" }, { v: "superaquecido", t: "superaquecido" }]);
    h += campo("Temperatura (°C)", "ind:temperatura", a.temperatura, ' placeholder="informe"') + campo("Pressão manométrica na origem (kPa)", "ind:pressao", a.pressao, ' placeholder="informe"') +
      selectOpc("ind:material", "Material", a.material, [{ v: "aco_carbono", t: "Aço carbono" }, { v: "inox", t: "Aço inox" }, { v: "cobre", t: "Cobre" }, { v: "pead", t: "PEAD" }]) +
      selectOpc("ind:servico", "Serviço (velocidade recomendada)", a.servico, [{ v: "", t: "— escolha (sem escolha: não verificado) —" }].concat(servicosInd().map(function (s) { return { v: s, t: rotulo(s) }; }))) + "</div>";
    return h + '<p class="muted" style="font-size:12px;margin:2px 0">A rede é lida dos trechos do sistema "Fluidos industriais" do modelo; consumidores = pontas livres (informe vazão e pressão para fechar).</p></div>';
  }
  function htmlSistemas2() { return '<div data-hid="sistemas2">' + htmlTratamento() + htmlIndustrial() + "</div>"; }

  /* ação trocarTipo (vem do motor): botão que muda o tipo de tratamento (ex.: fossa → ETE) e dimensiona de novo */
  function acaoTrocarTipo(tr) {
    var achou = null;
    arr(tr && tr.avisos).concat(arr(tr && tr.problemas)).forEach(function (a) { var c = a && (a.corrigir && a.corrigir.acao || a.acao); if (!achou && c && c.tipo === "trocarTipo") achou = c; });
    if (!achou && tr && tr.status === "nao_aplicavel" && tr.sistema === "tratamento") achou = { tipo: "trocarTipo", para: "ete" };   // fora do escopo da 17076 → ETE
    return achou;
  }
  function trocarTipoHtml(tr) {
    var c = acaoTrocarTipo(tr); if (!c) return "";
    return '<p style="margin:2px 0 6px"><button class="btn sm primary" data-hid="tr-trocar" data-para="' + esc(c.para || "ete") + '">Corrigir: trocar o tipo para ' + esc(String(c.para || "ete").toUpperCase()) + " e dimensionar de novo</button></p>";
  }
  function trocarTipo(para) { E.tr.tipo = para === "eta" || para === "fossa" ? para : "ete"; salvarLS(); return dimensionar(); }
  function resultadoTR(R) {
    var tr = R.sistemas && R.sistemas.tratamento, ind = R.sistemas && R.sistemas.industrial, h = "";
    if (tr) {
      var un = arr(tr.unidades), cn = tr.contribuicao || {};
      h += '<div data-hid="res-tr"><b>Tratamento</b> ' + pilula(tr.status) + '<p style="font-size:12px;margin:2px 0 6px">' + (cn.Qd_L != null ? "contribuição " + fmt(cn.Qd_L, 0) + " L/dia" : "não verificado: falta a contribuição") + " · " + un.length + " unidade(s)" +
        (tr.linhasParalelas > 1 ? " · " + tr.linhasParalelas + " linhas em paralelo" : "") + (un.length ? ": " + un.map(function (u) { return esc(u.id); }).join(", ") : "") + "</p>" + (tr.status === "nao_aplicavel" ? '<p data-hid="tr-fora" style="font-size:12px;margin:2px 0 6px;color:' + CORES.aviso + '"><b>Fora do escopo da NBR 17076</b> (vazão ou carga orgânica acima do limite do sistema): a fossa não se aplica.</p>' : "") +
        arr(tr.avisos).filter(function (x) { return /regi[ãa]o arenosa/i.test(x.texto || ""); }).map(function (x) { return '<p data-hid="tr-arenosa" style="font-size:12px;margin:2px 0 6px">' + esc(x.texto) + "</p>"; }).join("") +
        trocarTipoHtml(tr) + pendLista(arr(tr.pendencias)) +
        (tr.sistema === "tratamento" ? '<button class="btn sm" data-hid="tr-aplicar" title="Põe tanques, filtro e disposição no modelo com as ligações; Ctrl+Z desfaz tudo de uma vez">Aplicar tanques no modelo</button>' : "") + "</div>";
    }
    if (ind) {
      h += '<div data-hid="res-ind"><b>Fluido industrial</b> ' + pilula(ind.status) + '<p style="font-size:12px;margin:2px 0 6px">' + esc(ind.metodo || "método não verificado") + " · " + arr(ind.trechos).length + " trecho(s) · " + arr(ind.consumidores).length + " consumidor(es)" +
        (ind.aplicavel ? "" : " · o modelo desta instalação não aceita o sistema industrial") + "</p>" + pendLista(arr(ind.pendencias)) + "</div>";
    }
    return h;
  }
  function aplicarTratamento() {
    var b = B(), HT = dep("HidTanques"), tr = E.resultado && E.resultado.sistemas.tratamento;
    if (!tr || tr.sistema !== "tratamento") { E.msg = { k: "aviso", t: "Dimensione o tratamento primeiro." }; redesenhar(); return false; }
    if (bloqueadoPorModelo()) return false;
    if (!HT || !b || !b.editarLote) { E.msg = { k: "erro", t: "O editor do BIM ou o módulo de tanques (js/hidtanques.js) não está disponível." }; redesenhar(); return false; }
    var un = arr(tr.unidades), p0 = un[0] && un[0].param || {}, dsp = tr.disposicao || {};
    var o = { x: num(E.tr.ox, 0), y: num(E.tr.oy, 0), z: num(E.tr.oz, 0) };
    var r = HT.opsConjunto(un, { origem: o, dn: p0.DN_entrada, espacamento_m: dsp.espacamento_m, prefixo: "trat" });
    if (!arr(r.ops).length) { E.msg = { k: "aviso", t: "Nenhuma unidade com dimensões para pôr no modelo (não verificado)." + (arr(r.avisos)[0] ? " " + r.avisos[0].texto : "") }; redesenhar(); return false; }
    var ok = b.editarLote({ op: "lote", id: "hid-trat-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(r.ops)) });
    if (!ok) { E.msg = { k: "erro", t: "O editor recusou as unidades do tratamento." }; redesenhar(); return false; }
    E.msg = { k: arr(r.pendencias).length ? "aviso" : "ok", t: "Tratamento aplicado: " + r.ops.length + " operação(ões) (unidades e ligações). Ctrl+Z desfaz tudo de uma vez." + (arr(r.pendencias).length ? " Atenção: " + r.pendencias[0].motivo : "") };
    redesenhar();
    return true;
  }

  /* ------------------------------------------------------------------ TEMPLATES POR USO e MANUAL (rodada 3) */
  var CAMPOS_TPL = ["uso", "aq", "ap", "inc", "tr", "ind", "clima", "hidTemplate"];
  function instantaneo() { var o = {}; CAMPOS_TPL.forEach(function (k) { o[k] = JSON.parse(JSON.stringify(E[k] === undefined ? null : E[k])); }); return o; }
  function restaurar(o) {
    CAMPOS_TPL.forEach(function (k) {
      if (o[k] === null || o[k] === undefined) { if (k === "clima" || k === "hidTemplate") E[k] = null; return; }
      if (typeof o[k] === "object" && !Array.isArray(o[k]) && E[k] && typeof E[k] === "object") { Object.keys(o[k]).forEach(function (c) { E[k][c] = o[k][c]; }); } else E[k] = o[k];
    });
  }
  /* aplica o template ao ESTADO DA TELA (nunca ao porte, população, alimentação nem recalque — o dado da obra vale mais); guarda o antes para desfazer */
  function aplicarTemplate() {
    var HT = dep("HidTemplates");
    if (!HT || !HT.aplicar) { E.msg = { k: "erro", t: "Templates: módulo não carregado (js/hidtemplates.js)." }; redesenhar(); return null; }
    if (!E.tpl.id) { E.msg = { k: "aviso", t: "Escolha o template por uso." }; redesenhar(); return null; }
    var antes = instantaneo(), r = null;
    try { r = HT.aplicar(JSON.parse(JSON.stringify(antes)), E.tpl.id); } catch (e) { E.msg = { k: "erro", t: "O template falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    if (!r || !r.ok) { E.msg = { k: "erro", t: "Template: " + arr(r && r.erros).join("; ") }; redesenhar(); return null; }
    restaurar(r.estado);
    E.tpl.antes = antes; E.tpl.mudancas = arr(r.mudancas); E.tpl.decisoes = arr(r.decisoes); E.tpl.nome = r.nome; E.tpl.avisos = arr(r.avisos);
    E.resultado = null; E.opsNoCalculo = null; aplicarCores(null); salvarLS();
    E.msg = { k: "ok", t: "Template \"" + r.nome + "\" aplicado: " + E.tpl.mudancas.length + " campo(s) mudaram; as decisões abaixo são do RT. Dimensione de novo." };
    redesenhar();
    return r;
  }
  function desfazerTemplate() {
    if (!E.tpl.antes) return false;
    restaurar(E.tpl.antes); E.tpl.antes = null; E.tpl.mudancas = []; E.tpl.decisoes = []; E.resultado = null; E.opsNoCalculo = null; aplicarCores(null); salvarLS();
    E.msg = { k: "ok", t: "Template desfeito: a tela voltou ao estado de antes." }; redesenhar();
    return true;
  }
  function baixarTemplate() {
    var HT = dep("HidTemplates");
    if (!HT || !HT.paraOptpl) { E.msg = { k: "erro", t: "Templates: módulo não carregado (js/hidtemplates.js)." }; redesenhar(); return false; }
    if (!E.tpl.id) { E.msg = { k: "aviso", t: "Escolha o template por uso." }; redesenhar(); return false; }
    var txtOptpl = null;
    try { txtOptpl = HT.paraOptpl(E.tpl.id); } catch (e) { txtOptpl = null; }
    if (!txtOptpl) { E.msg = { k: "erro", t: "Não consegui gerar o .optpl deste template." }; redesenhar(); return false; }
    baixar("template-" + E.tpl.id + ".optpl", txtOptpl, "application/json;charset=utf-8");
    E.msg = { k: "ok", t: "Template baixado: template-" + E.tpl.id + ".optpl (famílias, sistemas, opções e padrão de prancha do uso)." }; redesenhar();
    return true;
  }
  function htmlTemplates() {
    var HT = dep("HidTemplates"), lista = [], h = '<div data-hid="templates"><b>Template por uso</b>';
    try { lista = HT && HT.lista ? arr(HT.lista()) : []; } catch (e) { lista = []; }
    if (!lista.length) return h + '<p class="muted" style="font-size:12px;margin:4px 0">Templates indisponíveis (js/hidtemplates.js).</p></div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0;align-items:flex-end">' +
      selectOpc("tpl:id", "Uso da edificação", E.tpl.id, [{ v: "", t: "— escolha o uso —" }].concat(lista.map(function (x) { return { v: x.id, t: x.nome }; }))) +
      '<button class="btn sm primary" data-hid="tpl-aplicar">Aplicar template</button><button class="btn sm" data-hid="tpl-baixar" title="Baixa o template do uso como arquivo .optpl">Baixar template (.optpl)</button>' +
      (E.tpl.antes ? '<button class="btn sm ghost" data-hid="tpl-desfazer">Desfazer template</button>' : "") + "</div>";
    var sel = lista.filter(function (x) { return x.id === E.tpl.id; })[0];
    if (sel && sel.descricao) h += '<p class="muted" style="font-size:12px;margin:2px 0">' + esc(sel.descricao) + "</p>";
    if (arr(E.tpl.mudancas).length) h += '<details data-hid="tpl-mudancas" style="font-size:12px;margin:4px 0"><summary>O que o template mudou (' + E.tpl.mudancas.length + ')</summary><ul style="margin:4px 0;padding-left:18px">' +
      E.tpl.mudancas.map(function (m) { return "<li>" + esc(m.campo) + ": " + esc(JSON.stringify(m.de)) + " → <b>" + esc(JSON.stringify(m.para)) + "</b></li>"; }).join("") + "</ul></details>";
    if (arr(E.tpl.decisoes).length) h += '<div data-hid="tpl-decisoes" style="font-size:12px;margin:4px 0;border:1px solid ' + CORES.aviso + ';border-radius:8px;padding:6px 10px"><b>Decisões que o RT confirma</b><ul style="margin:4px 0;padding-left:18px">' +
      E.tpl.decisoes.map(function (d) { return "<li>" + esc(typeof d === "string" ? d : (d.texto || d.item || JSON.stringify(d))) + "</li>"; }).join("") + "</ul></div>";
    return h + "</div>";
  }
  /* { id do ambiente: nome do cômodo } para os documentos ("Banheiro", não "ambamb1") */
  function nomesAmbientes() { var m = modelo(), o = {}; arr(m && m.estado && m.estado.ambientes).forEach(function (a) { if (a && a.id && a.nome) o[a.id] = a.nome; }); return o; }
  /* J17: o material mais usado de cada sistema no modelo (o manual monta com o material do projeto, não o padrão do biminst) */
  function materiaisDoModelo() {
    var m = modelo(), cont = {}, out = {};
    arr(m && m.estado && m.estado.instalacoes && m.estado.instalacoes.trechos).forEach(function (t) { var k = t.sistema + "|" + t.material; cont[k] = (cont[k] || 0) + 1; });
    Object.keys(cont).forEach(function (k) { var s = k.split("|")[0], mt = k.split("|")[1]; if (!out[s] || cont[k] > cont[s + "|" + out[s]]) out[s] = mt; });
    return out;
  }
  /* o manual diz como montar e como usar cada peça da obra: esses textos são do grupo "hidficha", que só baixa quando pedem. Sem internet o manual sai sem eles e avisa */
  function comInstrucoes(fn) {
    var K = dep("Carregar");
    if (dep("HidManualPecas") || !K || !K.grupo || !K.temGrupo || !K.temGrupo("hidficha")) { fn(); return; }
    K.grupo("hidficha").then(fn, fn);
  }
  function manual() {
    E.portaTrava = false;
    if (!exigeResultado()) { E.portaTrava = portaDaTrava(function () { comInstrucoes(function () { comIcones(ICONE_DOC, manual); }); }, "gerar o manual"); return null; }
    var M = dep("HidManual");
    if (!M || !M.gerar) { E.msg = { k: "erro", t: "Manual: módulo não carregado (js/hidmanual.js)." }; redesenhar(); return null; }
    var em = dadosEmpresa(), g, comClima = !!(global.ClimCalcUI && ClimCalcUI.estado && ClimCalcUI.estado.resultado);
    try { g = M.gerar(resultadoDocumentos(), { obra: { nome: em.obra.nome || "", endereco: em.obra.local || "", cidade: em.obra.cidade || "" }, documento: { revisao: "R00", data: new Date() },
                                     responsavel: { nome: em.d.responsavel || "", crea: em.d.crea || "" }, materiais: materiaisDoModelo(), clima: comClima,
                                     pecas: listaMaterialDoModelo(modelo()) || [], icones: dep("HidPecas") ? HidPecas.iconesEmCache(ICONE_DOC) : {} }); }
    catch (e) { E.msg = { k: "erro", t: "O manual falhou: " + (e && e.message ? e.message : e) }; redesenhar(); return null; }
    if (!g || !g.ok || !g.html) { E.msg = { k: "erro", t: "Manual: " + arr(g && g.avisos).join(" ") }; redesenhar(); return null; }
    E.manualHtml = g.html; E.manual = { pendencias: arr(g.pendencias).length, avisos: arr(g.avisos).length };
    /* teste de 1 hora (js/testemodulo.js, revisão R7): o documento da janela nova leva a marca; vencido não abre */
    if (global.TesteModulo && TesteModulo.marcarHtml) { var hT = TesteModulo.marcarHtml(g.html, "modela:hidraulica"); if (hT == null) { redesenhar(); return null; } g.html = hT; }
    var aberto = null;
    try { var bl = new Blob([g.html], { type: "text/html;charset=utf-8" }); aberto = global.open ? global.open(URL.createObjectURL(bl), "_blank") : null; } catch (e2) { aberto = null; }
    if (!aberto) baixar("manual-execucao-e-uso.html", g.html, "text/html;charset=utf-8");
    E.msg = { k: E.manual.pendencias || E.manual.avisos ? "aviso" : "ok", t: "Manual de execução e uso gerado: " + E.manual.pendencias + " pendência(s) (fonte ou página não localizada) e " + E.manual.avisos + " aviso(s)" + (aberto ? ". Aberto em outra janela." : ". Baixado como HTML.") };
    redesenhar();
    return g;
  }

  /* ------------------------------------------------------------------ POLÍGONO DOS PAVIMENTOS para o incêndio */
  /* Do modelo, por nível: o contorno dos ambientes (calc.contorno) e as portas das paredes externas (acessos). Os ambientes do nível
     são UNIDOS no contorno externo (L, U, T; pátio interno fechado entra como parte do pavimento). Ambiente diagonal ou peças sem
     contato → sem polígono: fica a pendência "desenhar o piso do pavimento". Nada é inventado. */
  function ptXZ(q) { return Array.isArray(q) ? { x: Number(q[0]), z: Number(q[1]) } : { x: Number(q && q.x), z: Number(q && q.z) }; }
  /* UNIÃO de ambientes → contorno externo do pavimento. Os ambientes de uma edificação são ortogonais: as coordenadas x e z de todos os
     vértices formam uma grade; cada célula da grade está dentro se o centro dela cai em algum ambiente; as arestas entre célula dentro e
     célula fora são o contorno. Vale para L, U, T e pátio interno (vazio fechado = furo, que fica FORA do contorno e é descartado: o pátio
     aberto para fora já é o U). Ambiente não ortogonal (diagonal) → null (continua a pendência, nada é inventado). */
  function uniaoPoligonos(lista) {
    var polis = arr(lista).map(function (c) { return arr(c).map(ptXZ); }).filter(function (P) { return P.length >= 3 && P.every(function (q) { return isFinite(q.x) && isFinite(q.z); }); });   // hid:ok polígono = 3 vértices ou mais
    if (!polis.length) return null;
    var tol = 1e-6, xs = [], zs = [];   // hid:ok tolerância numérica de coordenada (geometria)
    function add(v, l) { for (var i = 0; i < l.length; i++) if (Math.abs(l[i] - v) < tol) return; l.push(v); }
    for (var a = 0; a < polis.length; a++) {
      var P = polis[a];
      for (var k = 0; k < P.length; k++) {
        var q = P[k], r = P[(k + 1) % P.length];
        if (Math.abs(q.x - r.x) > tol && Math.abs(q.z - r.z) > tol) return null;   // aresta diagonal
        add(q.x, xs); add(q.z, zs);
      }
    }
    xs.sort(function (u, v) { return u - v; }); zs.sort(function (u, v) { return u - v; });
    function dentro(P, x, z) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { if ((P[i].z > z) !== (P[j].z > z) && x < (P[j].x - P[i].x) * (z - P[i].z) / (P[j].z - P[i].z) + P[i].x) c = !c; } return c; }
    var nx = xs.length - 1, nz = zs.length - 1, cel = [], i, j;
    for (i = 0; i < nx; i++) { cel[i] = []; for (j = 0; j < nz; j++) { var cx = (xs[i] + xs[i + 1]) / 2, cz = (zs[j] + zs[j + 1]) / 2; cel[i][j] = polis.some(function (P) { return dentro(P, cx, cz); }); } }
    function c(i2, j2) { return i2 >= 0 && j2 >= 0 && i2 < nx && j2 < nz && cel[i2][j2]; }
    /* furos: células fora que não alcançam a borda da grade */
    var fora = [], pilha = [];
    for (i = 0; i < nx; i++) { fora[i] = []; for (j = 0; j < nz; j++) fora[i][j] = false; }
    function semear(i2, j2) { if (i2 >= 0 && j2 >= 0 && i2 < nx && j2 < nz && !cel[i2][j2] && !fora[i2][j2]) { fora[i2][j2] = true; pilha.push([i2, j2]); } }
    for (i = 0; i < nx; i++) { semear(i, 0); semear(i, nz - 1); }
    for (j = 0; j < nz; j++) { semear(0, j); semear(nx - 1, j); }
    while (pilha.length) { var t = pilha.pop(); semear(t[0] + 1, t[1]); semear(t[0] - 1, t[1]); semear(t[0], t[1] + 1); semear(t[0], t[1] - 1); }
    var furos = 0;
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) if (!cel[i][j] && !fora[i][j]) { furos++; cel[i][j] = true; }   // pátio interno fechado: tratado como parte do pavimento
    /* arestas do contorno, orientadas com o interior à esquerda, depois encadeadas */
    var seg = {}, ini = [];
    function ponto(i2, j2) { return i2 + "," + j2; }
    function aresta(a1, b1, a2, b2) { var k = ponto(a1, b1); (seg[k] = seg[k] || []).push([a2, b2]); ini.push(k); }
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) {
      if (!cel[i][j]) continue;
      if (!c(i, j - 1)) aresta(i, j, i + 1, j);
      if (!c(i + 1, j)) aresta(i + 1, j, i + 1, j + 1);
      if (!c(i, j + 1)) aresta(i + 1, j + 1, i, j + 1);
      if (!c(i - 1, j)) aresta(i, j + 1, i, j);
    }
    if (!ini.length) return null;
    var cont = [], atual = ini[0].split(",").map(Number), inicio = atual.slice(), guarda = 0;
    do {
      cont.push(atual);
      var prox = (seg[ponto(atual[0], atual[1])] || []).shift();
      if (!prox) return null;
      atual = prox; guarda++;
    } while ((atual[0] !== inicio[0] || atual[1] !== inicio[1]) && guarda < 100000);   // hid:ok guarda contra laço (grade pequena)
    if (Object.keys(seg).some(function (k2) { return seg[k2].length; })) return { poligono: null, partes: 2, furos: furos };   // duas peças separadas (ou toque em canto): sem contorno único
    /* tira vértices colineares */
    var pts = cont.map(function (q) { return { x: xs[q[0]], z: zs[q[1]] }; }), lim = [];
    for (i = 0; i < pts.length; i++) {
      var an = pts[(i + pts.length - 1) % pts.length], pr = pts[(i + 1) % pts.length], at = pts[i];
      if (Math.abs((at.x - an.x) * (pr.z - at.z) - (at.z - an.z) * (pr.x - at.x)) > tol) lim.push(at);
    }
    return { poligono: lim, partes: 1, furos: furos };
  }

  function poligonosPorNivel(m) {
    var out = {}, est = m && m.estado || {}, ps = pavimentos().slice().sort(function (a, b) { return a.cota - b.cota; }), ambs = arr(est.ambientes).filter(function (a) { return a && a.calc && arr(a.calc.contorno).length >= 3 && isFinite(a.calc.area); });   // hid:ok polígono = 3 vértices ou mais
    ps.forEach(function (p, i) {
      var lim = i + 1 < ps.length ? ps[i + 1].cota : Infinity;
      var as = ambs.filter(function (a) { var b = isFinite(a.calc.base) ? Number(a.calc.base) : 0; return b >= p.cota - 0.05 && b < lim - 0.05; });   // hid:ok tolerância de 5 cm no nível (geometria)
      if (!as.length) return;
      var usoParede = {};
      as.forEach(function (a) {
        arr(a.calc.lados).forEach(function (l) { if (l.fonte && l.fonte.tipo === "parede") { (usoParede[l.fonte.id] = usoParede[l.fonte.id] || {})[a.id] = 1; } });
      });
      var un = uniaoPoligonos(as.map(function (a) { return a.calc.contorno; }));
      if (un && un.poligono) out[p.nome] = { poligono: un.poligono, cota: p.cota, nivelIdx: i, usoParede: usoParede, lim: lim, furos: un.furos };
    });
    /* acessos: portas hospedadas em parede de um só ambiente (externa), no nível do pavimento */
    arr(est.familias).forEach(function (f) {
      if (!f || !/porta/i.test(f.famId || "") || !f.host || f.host.id == null) return;
      Object.keys(out).forEach(function (nome) {
        var o = out[nome], ext = Object.keys(o.usoParede[f.host.id] || {}).length === 1;
        if (ext && isFinite(f.y) && f.y >= o.cota - 0.05 && f.y < o.lim - 0.05 && isFinite(f.x) && isFinite(f.z)) (o.acessos = o.acessos || []).push({ x: Number(f.x), z: Number(f.z) });   // hid:ok mesma tolerância de nível
      });
    });
    return out;
  }

  function problemas(R) {
    var out = [];
    arr(R && R.avisos).forEach(function (a, i) {
      if (a.gravidade === "info") return;
      if (/^peca-sem-calculo-/.test(String(a.id || ""))) return;   /* esses aparecem no bloco "Peças sem cálculo", calculado do modelo de agora (não do resultado velho) */
      var c = a.corrigir, tem = !!(c && arr(c.ops).length);
      var ac = c && c.acao, sol = c && c.texto ? [{ id: "c" + i, texto: c.texto, pecas: [], temOps: tem, ops: c.ops }] : [];
      /* acao.tipo "destino" (pluvial): uma solução por calha candidata da área sem destino */
      if (ac && ac.tipo === "destino" && arr(ac.calhas).length) sol = arr(ac.calhas).map(function (ch, k) { return { id: "dc" + i + "_" + k, texto: "ligar a área " + ac.area + " à calha " + ch, pecas: [], temOps: true, ops: [] }; });
      /* PRESSURIZAÇÃO (js/hidpressaoui.js): pressão insuficiente → opções (a)–(d) com custo e consequência */
      var PZU = dep("HidPressaoUI"), pzTxt = "";
      if (c && arr(c.opcoes).length && PZU) { sol = PZU.solucoes(c, i); pzTxt = PZU.texto(c); }
      out.push({ tipo: a.id || ("hd" + i), titulo: a.texto, texto: pzTxt || undefined, gravidade: a.gravidade === "erro" ? "erro" : "aviso", pecas: arr(a.elementos), solucoes: sol });
    });
    return out;
  }
  /* ---------------------------------------------------------------- PROJETO COM MEMORIAL × PEÇA "SÓ DESENHO" (18/10/2026)
     Pedido do Rogério: "Nos projetos com memorial de cálculo vou usar só as que estão parametrizadas." O interruptor é por projeto
     (padrão: ligado quando o projeto tem dimensionamento). Ligado, a peça do escritório sem tipo do motor (js/biminstbiblioteca.js) aparece
     aqui na hora, sem esperar o Dimensionar, com Corrigir: MAPEAR (a ação que a tela de Famílias já tem) ou TROCAR pela equivalente do OrçaPRO,
     na mesma posição e com as ligações (HidBiblioteca.opsTrocar). */
  function semCalculoDoModelo(m) {
    var HB = dep("HidBiblioteca"); if (!HB || !m || !HB.memorialDoProjeto || !HB.memorialDoProjeto()) return [];
    try { return HB.pecasSemCalculo(m.estado); } catch (e) { return []; }
  }
  function htmlMemorial(m) {
    var HB = dep("HidBiblioteca"); if (!HB || !HB.memorialDoProjeto || !m) return "";
    var on = HB.memorialDoProjeto();
    var h = '<label data-hid="memorial-sw" style="display:flex;gap:6px;align-items:center;font-size:12px;margin:6px 0" title="Ligado: a lista de peças abre só com o que entra no cálculo e peça sem cálculo vira aviso. Fica gravado neste projeto.">' +
      '<input type="checkbox" data-hid-campo="memorial"' + (on ? " checked" : "") + "> <b>Projeto com memorial de cálculo</b></label>";
    var L = semCalculoDoModelo(m);
    if (L.length && dep("ProblemaCard")) {
      var probs = L.map(function (p) {
        return { tipo: "peca-sem-calculo", titulo: "Peça sem cálculo: mapear ou trocar pela equivalente OrçaPRO — " + p.nome + " (" + p.id + ")", texto: p.motivo, gravidade: "aviso", pecas: [p.id],
                 solucoes: [{ id: "sc:" + p.id + ":m", texto: "mapear a peça para um tipo do motor", temOps: true },
                            { id: "sc:" + p.id + ":t", texto: p.equivalente ? "trocar pela peça equivalente do OrçaPRO (" + p.equivalente.nome + ")" : "trocar por uma peça equivalente do OrçaPRO", temOps: true }] };
      });
      h += '<div data-hid="sem-calculo">' + ProblemaCard.lista(probs, { titulo: "Peças sem cálculo (" + L.length + ")", prefixoIndice: "sc", acoes: function (s) { return s.temOps ? s.texto : false; }, gravidade: "aviso" }) + "</div>";
    }
    return h;
  }
  function escolherNaLista(titulo, opcoes, padrao, aoEscolher) {
    if (!(global.UI && UI.modal)) return false;
    var corpo = '<p style="font-size:12px;margin:0 0 6px">Escolha uma opção e confirme.</p><select class="inp" data-hid-escolha style="width:100%">' +
      opcoes.map(function (o) { return '<option value="' + esc(o.v) + '"' + (o.v === padrao ? " selected" : "") + ">" + esc(o.t) + "</option>"; }).join("") + "</select>";
    UI.modal(titulo, corpo, [
      { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
      { texto: "Confirmar", classe: "primary", onClick: function () { var s = doc && doc.querySelector("select[data-hid-escolha]"), v = s ? s.value : ""; UI.fecharModal(); if (v) aoEscolher(v); } }
    ]);
    return true;
  }
  /* modo "m" = mapear · "t" = trocar pela equivalente */
  function corrigirSemCalculo(instId, modo) {
    var m = modelo(), HB = dep("HidBiblioteca"), b = B(); if (!m || !HB) return false;
    var p = arr(semCalculoDoModelo(m)).filter(function (x) { return String(x.id) === String(instId); })[0]; if (!p) { redesenhar(); return false; }
    if (modo === "m") {
      var ops = Object.keys(HB.MOTORES).filter(function (k) { return k !== "generica"; }).map(function (k) { return { v: k, t: HB.MOTORES[k].rotulo }; });
      return escolherNaLista('Mapear "' + p.nome + '" para…', ops, p.equivalente ? p.equivalente.motor : "", function (motor) {
        var fam = global.FamiliaUI && FamiliaUI.obter ? FamiliaUI.obter(p.famId) : null;
        if (fam && FamiliaUI.mapearEscritorio(fam, motor)) { E.msg = { k: "ok", t: '"' + p.nome + '" agora é ' + HB.MOTORES[motor].rotulo + " e entra no cálculo. Dimensione de novo." }; }
        else E.msg = { k: "erro", t: "Não consegui gravar o mapeamento da família." };
        redesenhar();
      });
    }
    function trocar(destino) {
      var r = HB.opsTrocar(m.estado, m.avaliarFam, p.id, destino);
      if (!r.ok) { E.msg = { k: "erro", t: r.erro }; redesenhar(); return; }
      var ok = b && b.editarLote ? b.editarLote({ op: "lote", id: "hid-troca-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(r.ops)) }) : false;
      E.msg = ok ? { k: r.perdidas ? "aviso" : "ok", t: "Peça trocada pela equivalente do OrçaPRO, na mesma posição. " + r.avisos.join("; ") + ". Ctrl+Z desfaz." } : { k: "erro", t: "O editor recusou a troca." };
      redesenhar();
    }
    if (p.equivalente) { trocar({ famId: p.equivalente.famId, tipoId: p.equivalente.tipoId }); return true; }
    /* sem equivalente certo: a pessoa escolhe entre as peças do OrçaPRO da mesma categoria (as que entram no cálculo) */
    var BT = global.BimInstTipos, cand = BT && BT.catalogo ? BT.catalogo(p.cat).filter(function (t) { return t.origemFam === "orcapro" && t.famId && t.origem === "familia" && t.calculo && t.calculo.entra; }) : [];
    var vistos = {}; cand = cand.filter(function (t) { if (vistos[t.famId]) return false; vistos[t.famId] = 1; return true; });   /* uma opção por família (o tipo da peça se ajusta depois, no seletor) */
    if (!cand.length) { E.msg = { k: "aviso", t: "Não há peça do OrçaPRO equivalente a esta na lista. Use Mapear." }; redesenhar(); return false; }
    return escolherNaLista('Trocar "' + p.nome + '" por…', cand.map(function (t) { return { v: t.id, t: t.familia }; }), cand[0].id, function (id) {
      var t = cand.filter(function (x) { return x.id === id; })[0]; if (t) trocar({ famId: t.famId, tipoId: t.tipoId });
    });
  }
  function htmlResultado(m) {
    var R = E.resultado; if (!R) return '<p class="muted" style="font-size:12px">Clique em <b>Dimensionar</b> para calcular a água fria, o esgoto e (se ligado) o recalque com o modelo atual.</p>';
    var h = "", obsoleto = !!(m && E.opsNoCalculo != null && assinatura(m) !== E.opsNoCalculo), rs = R.resumo || {};
    if (obsoleto) h += '<div data-hid="obsoleto" style="border:1px solid ' + CORES.aviso + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>O modelo mudou depois do cálculo.</b> Os números abaixo não valem mais: dimensione de novo. As cores no 3D foram retiradas.</div>';
    if (R.fixture) h += '<div style="border:1px solid ' + CORES.falha + ';border-radius:8px;padding:6px 10px;margin:6px 0;font-size:12px"><b>TABELAS DE TESTE — NÃO É NORMA.</b> Este resultado não pode ir a memorial.</div>';
    var estado = R.ok ? "ok" : (rs.reprovadas || rs.erros ? "reprovado" : "pendente");
    h += '<p data-hid="situacao" style="font-size:13px;margin:6px 0">Situação: ' + pilula(estado) + " · " + (rs.trechosAF || 0) + " trecho(s) de água fria, " + (rs.trechosES || 0) + " de esgoto · " + (rs.alterados || 0) + " diâmetro(s) a alterar · " +
      (rs.reprovadas || 0) + " reprovada(s) · " + (rs.pendentes || 0) + " não verificada(s)</p>";
    var af = R.sistemas && R.sistemas.agua_fria, es = R.sistemas && R.sistemas.esgoto;
    if (af && arr(af.trechos).length) {
      h += "<b>Água fria</b> " + pilula(af.status === "vazio" ? "pendente" : af.status);
      h += '<table class="tbl" data-hid="tab-af" style="font-size:12px;margin:4px 0 8px"><thead><tr><th>Trecho</th><th>DN modelo</th><th>DN calc.</th><th>Q (L/s)</th><th>V (m/s)</th><th>Perda (m)</th><th>P montante (kPa)</th><th>P jusante (kPa)</th><th>Situação</th></tr></thead><tbody>';
      var corTr = {}; arr(E.vivo && E.vivo.trechosAF).forEach(function (x) { if (x.cor) corTr[x.id] = x.cor; });
      af.trechos.forEach(function (t) { h += "<tr><td>" + esc(t.id) + "</td><td>" + (t.dnModelo == null ? "—" : t.dnModelo) + "</td><td><b>" + (t.dn == null ? "—" : t.dn) + "</b></td><td>" + fmt(t.vazao_ls, CASAS_Q) + "</td><td>" + fmt(t.velocidade_ms, 2) + "</td><td>" + fmt(t.perda_m, CASAS_Q) + "</td><td>" + fmt(t.pressaoMontante_kpa, 1) + "</td><td>" + fmt(t.pressaoJusante_kpa, 1) + "</td><td>" + bolaPressao(corTr[String(t.id)]) + pilula(t.status) + "</td></tr>"; });
      h += "</tbody></table>";
      if (af.pontoCritico) h += '<p data-hid="critico" style="font-size:12px;margin:2px 0 8px">Ponto mais desfavorável: <b>' + esc(rotulo(af.pontoCritico.aparelho || af.pontoCritico.famInst || af.pontoCritico.no)) + "</b> (" + esc(af.pontoCritico.famInst || "") + "), folga de pressão " + fmt(af.pontoCritico.folga_kpa, 1) + " kPa.</p>";
    }
    if (es && arr(es.trechos).length) {
      h += "<b>Esgoto</b> " + pilula(es.status === "vazio" ? "pendente" : es.status);
      h += '<table class="tbl" data-hid="tab-es" style="font-size:12px;margin:4px 0 8px"><thead><tr><th>Trecho</th><th>Classe</th><th>DN modelo</th><th>DN calc.</th><th>UHC</th><th>Declividade (%)</th><th>Situação</th></tr></thead><tbody>';
      es.trechos.forEach(function (t) { h += "<tr><td>" + esc(t.id) + "</td><td>" + esc(rotulo(t.classe)) + "</td><td>" + (t.dnModelo == null ? "—" : t.dnModelo) + "</td><td><b>" + (t.dn == null ? "—" : t.dn) + "</b></td><td>" + (t.uhc == null ? "não verificado" : fmt(t.uhc, 0)) + "</td><td>" + fmt(t.declividade_pct, 2) + "</td><td>" + pilula(t.status) + "</td></tr>"; });
      h += "</tbody></table>";
    }
    if (R.recalque) {
      var rc = R.recalque;
      h += "<b>Recalque</b> " + pilula(rc.status === "vazio" ? "pendente" : rc.status) + '<p style="font-size:12px;margin:2px 0 8px">' + (rc.AMT_m != null ? "AMT " + fmt(rc.AMT_m, 2) + " m · vazão " + fmt(rc.vazao_m3h, 2) + " m³/h" : "não verificado: faltam dados do recalque") +
        (rc.NPSHd_m != null ? " · NPSH disponível " + fmt(rc.NPSHd_m, 2) + " m" : "") + "</p>";
    }
    h += htmlResultadoSistemas(R) + resultadoTR(R);
    var probs = problemas(R).concat(problemasCriterio(criteriosDoModelo()));   /* V12F: alertas de critério (ventilação etc.) com a ação recomendada */
    if (probs.length && dep("ProblemaCard")) {
      h += '<div data-hid="problemas">' + ProblemaCard.lista(probs, { titulo: "Avisos e correções (" + probs.length + ")", prefixoIndice: "", acoes: function (s) { return s.temOps ? s.texto : false; }, gravidade: "aviso" }) + "</div>";
    }
    if (arr(R.pendencias).length) {
      h += '<div data-hid="pendencias" style="font-size:12px;margin:8px 0"><b>Não verificado: falta informação (' + R.pendencias.length + ")</b><ul style=\"margin:4px 0;padding-left:18px\">" +
        R.pendencias.slice(0, LIMITE_LISTA).map(function (p) { return "<li><b>não verificado: falta " + esc(p.chave) + "</b> — " + esc(p.motivo) + (arr(p.usadoEm).length ? " <span class=\"muted\">(" + esc(arr(p.usadoEm).join("; ")) + ")</span>" : "") + "</li>"; }).join("") + "</ul></div>";
    }
    return h;
  }
  /* ------------------------------------------------------------------ cartão "Resultado do cálculo" (cálculo vivo) */
  var COR_SIT = { verde: "#2e9e5b", amarelo: "#e0a100", vermelho: "#d33a2c", "sem-calculo": "#8a8f98" };   // hid:ok as cores da pressão (hidpressaocores.js HEX)
  var TXT_SIT = { verde: "Passou", amarelo: "Atenção", vermelho: "Não passou", "sem-calculo": "Sem cálculo" };
  function bolaPressao(cor) { return cor && COR_SIT[cor] ? '<span aria-hidden="true" title="pressão: ' + esc(cor) + '" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + COR_SIT[cor] + ';margin-right:5px;vertical-align:middle"></span>' : ""; }
  function det(nome, titulo, corpo, abertoPadrao, extra) {
    var ab = E.ui.det[nome] != null ? !!E.ui.det[nome] : !!abertoPadrao;
    return '<details data-det="' + nome + '"' + (ab ? " open" : "") + ' style="margin:8px 0;' + (extra || "") + '"><summary style="cursor:pointer;font-weight:600;font-size:12.5px">' + esc(titulo) + "</summary>" + corpo + "</details>";
  }
  function mostrarBt(ids) { return ids && ids.length ? '<button type="button" class="btn ghost sm" data-pc-acao="mostrar" data-pc-pecas="' + esc(ids.join(",")) + '" title="Seleciona e enquadra no 3D">Mostrar</button>' : ""; }
  function htmlVivo(m) {
    var R = E.resultado, A = E.vivo, obsoleto = !!(R && m && E.opsNoCalculo != null && assinatura(m) !== E.opsNoCalculo);
    var sit = A ? A.situacao : "sem-calculo", cor = COR_SIT[sit] || COR_SIT["sem-calculo"];
    var h = '<div data-hid="vivo" data-sit="' + sit + '" style="border:1px solid ' + cor + ';border-left:6px solid ' + cor + ';border-radius:10px;padding:8px 10px;margin:8px 0">';
    h += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:13.5px">Resultado do cálculo</b>' +
      '<label data-hid="vivo-auto" style="display:flex;align-items:center;gap:5px;font-size:11.5px" title="Ligado: a água fria é dimensionada sozinha quando o modelo muda (1,5 s depois de você parar de mexer) e as cores de pressão vão ao 3D. Fica gravado neste navegador."><input type="checkbox" data-hid-campo="vivo:auto"' + (E.auto ? " checked" : "") + "> Calcular sozinho</label></div>";
    if (!R || !A) {
      h += '<p class="muted" data-hid="vivo-vazio" style="font-size:12px;margin:6px 0">' + (E.auto ? "O cálculo roda sozinho assim que houver água fria no modelo. Para calcular agora, clique em <b>Dimensionar</b>." : "Clique em <b>Dimensionar</b> para calcular (o cálculo automático está desligado).") + "</p></div>";
      return h;
    }
    var cnt = A.mapa && A.mapa.contagem || {};
    h += '<p data-hid="vivo-situacao" style="font-size:13px;margin:6px 0"><span aria-hidden="true" style="display:inline-block;width:11px;height:11px;border-radius:50%;background:' + cor + ';margin-right:6px;vertical-align:middle"></span><b>' + TXT_SIT[sit] + "</b>" +
      (A.motivos.length ? " — " + esc(A.motivos.join(" · ")) : (sit === "verde" ? " — todos os pontos de água fria têm a pressão exigida" : "")) + "</p>";
    if (obsoleto) h += '<p data-hid="vivo-obsoleto" style="font-size:12px;margin:4px 0;color:' + CORES.aviso + '"><b>O modelo mudou depois do cálculo.</b> ' + (E.auto ? "Recalculando sozinho…" : "Clique em Dimensionar.") + "</p>";
    h += '<p style="font-size:12px;margin:4px 0">Pontos: ' + ["verde", "amarelo", "vermelho"].map(function (k) { return bolaPressao(k) + (cnt[k] || 0) + " " + k; }).join(" · ") + (cnt.pendente ? " · " + cnt.pendente + " pendente(s)" : "") + "</p>";
    var pc = A.pontoCritico;
    if (pc) h += '<p data-hid="vivo-critico" style="font-size:12px;margin:4px 0">Ponto crítico: <b>' + esc(rotulo(pc.aparelho || pc.famInst)) + "</b> (" + esc(pc.famInst || "") + ") — " + bolaPressao(pc.cor) + "pressão " + fmt(pc.pdin, 1) + " kPa, mínima " + fmt(pc.pmin, 1) + " kPa, folga " + fmt(pc.folga_kpa, 1) + " kPa " + mostrarBt([pc.famInst]) + "</p>";
    var PCd = dep("ProblemaCard");
    if (A.soltas.length && PCd) {
      var probsS = A.soltas.slice(0, LIMITE_LISTA).map(function (sl) {
        var ach = E.vivoPontas[String(sl.trecho)];
        return { tipo: "vivo-solta", titulo: "Peça solta: " + (sl.motivo || "ponta solta") + " — trecho " + sl.trecho + (sl.sistema ? " (" + rotulo(sl.sistema) + ")" : ""), gravidade: "aviso", pecas: [String(sl.trecho)],
                 solucoes: ach ? [{ id: "sl:" + sl.trecho, texto: ach.correcao && ach.correcao.texto || "levar a ponta até o ponto/tubo mais perto", temOps: true }] : [{ id: "sl-x:" + sl.trecho, texto: "ligue a ponta ao tubo ou à peça mais perto (ou marque a espera, se for permitida)", temOps: false }] };
      });
      h += '<div data-hid="vivo-soltas">' + PCd.lista(probsS, { titulo: "Peças e pontas soltas (" + A.soltas.length + ")", prefixoIndice: "vs", acoes: function (sol) { return sol.temOps ? sol.texto : false; }, gravidade: "aviso" }) + "</div>";
    }
    if (A.ondePerde.length) {
      var itens = A.ondePerde.map(function (it) {
        return "<li>" + bolaPressao(it.dominante === "localizada" ? "amarelo" : null) + esc(it.texto) + " " + mostrarBt([it.trecho]) + "</li>";
      }).join("");
      var conx = A.perdaPorConexao.length ? '<p class="muted" style="font-size:11.5px;margin:2px 0">No projeto todo, por conexão: ' + A.perdaPorConexao.slice(0, 5).map(function (c) { return c.n + "× " + esc(rotulo(c.tipo)) + " " + fmt(c.perda_kpa, 1) + " kPa"; }).join(" · ") + ".</p>" : "";   // hid:ok até 5 tipos na linha (tela)
      h += det("vivo-perde", "Onde perde pressão (" + A.ondePerde.length + " trecho(s) que mais perdem)", '<ol data-hid="vivo-perde" style="font-size:12px;margin:4px 0;padding-left:20px">' + itens + "</ol>" + conx, sit !== "verde");
    }
    if (A.solucoes.length && PCd) {
      var probsC = A.solucoes.map(function (so) {
        var rot = { dn: "Aumentar o diâmetro", curva: "Trocar joelho por curva", vrp: "Pressão alta", subir: "Subir a caixa", pressurizador: "Pressurizador" }[so.tipo] || "Solução";
        var ganho = so.ganho_kpa != null ? " — ganho de cerca de " + fmt(so.ganho_kpa, 1) + " kPa no ponto crítico (recalculado)" : (so.tipo === "dn" ? " — o ganho exato aparece ao aplicar" : "");
        return { tipo: "vivo-sol-" + so.tipo, titulo: rot + ganho, texto: so.texto, gravidade: "aviso", pecas: so.trecho ? [String(so.trecho)] : arr(so.elementos).map(String), _so: so,
                 solucoes: so.ops && so.ops.length ? [{ id: "vv", texto: so.tipo === "dn" ? (so.trecho ? "aumentar o DN do trecho " + so.trecho : "aplicar todos os diâmetros calculados") : (so.tipo === "curva" ? "trocar " + so.n + " joelho(s) por curva longa" : "aplicar"), temOps: true }] : [] };
      });
      h += '<div data-hid="vivo-solucoes">' + PCd.lista(probsC, { titulo: "Soluções (" + A.solucoes.length + ")", prefixoIndice: "vv", acoes: function (sol) { return sol.temOps ? sol.texto : false; }, gravidade: "aviso" }) + "</div>";
    }
    return h + "</div>";
  }
  function htmlBiblioteca() {
    var ix = indiceBiblioteca(), h = '<div data-hid="biblioteca"><b>Famílias hidrossanitárias</b>';
    if (!ix.itens.length) return h + '<p class="muted" style="font-size:12px">Famílias hidrossanitárias: módulo não carregado (js/hidfamilias.js).</p></div>';
    var L = ix.itens.filter(function (i) {
      return (!E.lib.fab || i.fab === E.lib.fab) && (!E.lib.fam || i.fam === E.lib.fam) && (!E.lib.busca || (i.nome + " " + i.fab).toLowerCase().indexOf(E.lib.busca.toLowerCase()) >= 0);
    });
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>Tipo</span><select class="inp" data-hid-campo="lib:fam"><option value="">todos (' + ix.familias.length + ")</option>" +
      ix.familias.map(function (f) { return '<option value="' + esc(f.id) + '"' + (f.id === E.lib.fam ? " selected" : "") + ">" + esc(f.nome) + "</option>"; }).join("") + "</select></label>" +
      '<label style="display:flex;flex-direction:column;gap:2px;font-size:12px;min-width:150px;flex:1"><span>Fabricante</span><select class="inp" data-hid-campo="lib:fab"><option value="">todos</option>' +
      ix.fabricantes.map(function (f) { return '<option value="' + esc(f) + '"' + (f === E.lib.fab ? " selected" : "") + ">" + esc(f) + "</option>"; }).join("") + "</select></label>" +
      campo("Buscar", "lib:busca", E.lib.busca) + "</div>";
    var MAX = (E.lib.fam || E.lib.fab || E.lib.busca) ? 80 : 30;   // hid:ok quantas linhas a lista mostra de uma vez (tela); com filtro (família, fabricante ou busca) cabem as caixas e ralos de todas as marcas
    h += '<p class="muted" style="font-size:11.5px;margin:2px 0">' + L.length + " tipo(s)" + (L.length > MAX ? " (mostrando os " + MAX + " primeiros: refine pelo filtro)" : "") + '. Cotas marcadas "a conferir" vêm do catálogo do fabricante; confira antes de emitir.</p>';
    /* QUALIDADE VISUAL 3 (17/10/2026): a forma 3D é desenho RA sobre as cotas do catálogo (nenhum objeto de fabricante
       é embutido: docs/hidro/PESQUISA-OBJETOS-BIM.md). O caminho para o objeto OFICIAL é o do próprio usuário. */
    h += '<p class="muted" data-hid-oficial style="font-size:11.5px;margin:2px 0">Forma 3D desenhada pelo OrçaPRO com as medidas do catálogo. Para usar o objeto oficial do fabricante: baixe-o no site dele e importe em <b>Biblioteca de famílias › Importar família</b> (arquivo .opfam convertido pelo plugin do OrçaPRO a partir do .rfa; o .rfa direto entra com os tipos e uma caixa até ser convertido) ou arraste o arquivo no 3D. A peça importada liga os tubos pelos conectores, mas ainda não conta como aparelho no cálculo (pesos e UHC): para dimensionar, use a família do OrçaPRO.</p>';
    h += '<table class="tbl" data-hid="lib-tab" style="font-size:12px"><tbody>' + L.slice(0, MAX).map(function (i) {
      return "<tr><td>" + esc(i.famNome) + "</td><td>" + esc(i.nome) + "</td><td>" + esc(i.fab) + (i.conferir ? ' <span class="muted">(a conferir)</span>' : "") + '</td><td><button class="btn sm" data-hid="colocar" data-fam="' + esc(i.fam) + '" data-tipo="' + esc(i.tipo) + '">Colocar</button></td></tr>';
    }).join("") + "</tbody></table></div>";
    return h;
  }
  function htmlTudo(m) {
    var h = '<details open data-hid="raiz" style="margin-top:14px;border-top:1px solid rgba(127,127,127,.35);padding-top:8px"><summary style="cursor:pointer;font-weight:600;font-size:13.5px">Dimensionar hidrossanitário</summary>';
    if (!m) return h + '<p class="muted">Abra o BIM para dimensionar.</p></details>';
    if (dep("HidKitUI") && dep("HidKitUI").htmlTopo) h += dep("HidKitUI").htmlTopo();   /* TRAÇAR AUTOMATICAMENTE: o botão principal, no topo */
    h += htmlMemorial(m);
    h += htmlVivo(m);   /* o resultado do cálculo: situação, ponto crítico, peças soltas, onde perde, soluções */
    if (E.msg) h += '<div data-hid="msg" data-k="' + esc(E.msg.k) + '" style="border:1px solid ' + (E.msg.k === "erro" ? CORES.falha : (E.msg.k === "aviso" ? CORES.aviso : CORES.ok)) + ';border-radius:8px;padding:6px 10px;margin:8px 0;font-size:12px">' + esc(E.msg.t) + (E.msg.aceitarDn ? ' <button type="button" class="btn sm primary" data-hid="aceitar-dn">Gerar com os diâmetros do desenho</button> <button type="button" class="btn sm" data-hid="ver-dn">Ver os trechos</button>' : "") + (E.msg.confirmarAf ? ' <button type="button" class="btn sm" data-hid="confirmar-af">Emitir com diâmetros de água fria NÃO calculados — responsabilidade do RT</button>' : "") + "</div>";
    var tem = !!E.resultado, nops = tem ? arr(E.resultado.ops).length : 0;
    /* grupo principal: o que se usa o tempo todo. O resto (o que é de vez em quando) fica em "Mais ações". */
    h += '<div data-hid="acoes-principais" style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0"><button class="btn sm primary" data-hid="dimensionar" title="Calcula agora (o cálculo também roda sozinho quando o modelo muda)">Dimensionar</button>' +
      '<button class="btn sm primary" data-hid="autocorrigir" title="Corrigir tudo: dimensiona, põe no modelo os diâmetros que o cálculo pede, refaz o cálculo (até 3 voltas), aplica o Corrigir automático de inclinação e bitola e, se o maior DN não bastar, acrescenta uma 2ª linha. O que sobra fica como pendência com o motivo.">Corrigir tudo</button>' +
      '<button class="btn sm primary" data-hid="documentos"' + (tem ? "" : " disabled") + ' title="Memorial de cálculo único, memorial descritivo, manual de execução e uso, planilhas e pranchas — PDF, Word e HTML, num clique">Gerar documentos</button></div>';
    h += det("mais-acoes", "Mais ações", '<div data-hid="acoes-mais" style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0">' +
      '<button class="btn sm" data-hid="aplicar"' + (nops ? "" : " disabled") + ' title="Troca os diâmetros do modelo pelos calculados e põe as peças de incêndio propostas; Ctrl+Z desfaz tudo de uma vez">Aplicar diâmetros no modelo' + (nops ? " (" + nops + ")" : "") + "</button>" +
      '<button class="btn sm" data-hid="pluvial-rua" title="Leva a água da chuva até a rua: descida embutida na parede (ou shaft de drywall por fora), caixas CP, ralos nas áreas externas e na piscina, saída na divisa. Parte dos condutores deixados pelo Rufos, calhas e descidas. Ctrl+Z desfaz tudo.">Pluvial até a rua</button>' +
      '<button class="btn sm" data-hid="ligar-caixas" title="Liga as caixas de inspeção em ordem de montante para jusante (CI-01 → CI-02 → …) pelo lado de fora, com a declividade mínima, e leva a última à saída para a rua.">Ligar caixas</button>' +
      '<button class="btn sm" data-hid="nomear-caixas" title="Dá nome às caixas de inspeção, gordura e pluvial (CI-01, CG-01, CP-01…) de montante para jusante; o nome que você escreveu fica.">Nomear caixas</button>' +
      '<button class="btn sm" data-hid="memorial"' + (tem ? "" : " disabled") + '>Memorial</button><button class="btn sm" data-hid="manual"' + (tem ? "" : " disabled") + ' title="Manual de execução e uso, com fonte e página; o que não tem fonte sai PENDENTE">Manual</button><button class="btn sm" data-hid="planilhas"' + (tem ? "" : " disabled") + '>Planilhas (.xlsx)</button><button class="btn sm" data-hid="pranchas"' + (tem ? "" : " disabled") + ' title="Gerar pranchas: plantas, cortes, isométricos, perspectivas 3D, esquema, detalhes e quadro (PDF, DXF e abas de folha)">Gerar pranchas</button>' +
      (tem ? '<button class="btn sm ghost" data-hid="limpar" title="Tira as cores do 3D e o resultado">Limpar</button>' : "") + "</div>", false);
    h += htmlResultado(m) + htmlListaMaterial(m);
    /* as ENTRADAS do projeto (o que o usuário informa) ficam recolhidas: o resultado vem primeiro */
    h += det("dados-projeto", "Dados do projeto", htmlTemplates() + htmlPrograma(m) + htmlAlimentacao(m) + htmlSistemas(m) + htmlSistemas2() + (dep("HidKitUI") ? dep("HidKitUI").html(m) : "") + (dep("HidPiscinaUI") ? dep("HidPiscinaUI").html(m) : "") + htmlRota(m) + htmlBiblioteca(), false,
      "border-top:1px solid rgba(127,127,127,.25);padding-top:6px");
    return h + "</details>";
  }

  /* ------------------------------------------------------------------ montagem e eventos */
  /* tabela.tbl do app tem cabeçalho "sticky" com folga grande: dentro da gaveta ele grudava no meio da tabela e a 1ª linha
     aparecia ACIMA do cabeçalho. Aqui o cabeçalho é estático, a tabela cabe na gaveta e rola na horizontal se precisar. */
  function css() {
    if (!doc || !doc.head || doc.getElementById("hid-css")) return;
    var st = doc.createElement("style"); st.id = "hid-css";
    st.textContent = "#hid-calc table.tbl{width:100%;border-collapse:collapse} #hid-calc table.tbl th{position:static;padding:6px 8px;background:var(--surface-2);border-radius:0}" +
      "#hid-calc table.tbl td{padding:5px 8px;vertical-align:top} #hid-calc .hid-rola{overflow-x:auto;margin:4px 0 8px}" +
      "#hid-calc table.hid-lista{font-size:12px} #hid-calc table.hid-lista td{vertical-align:middle;padding:4px 6px} #hid-calc table.hid-lista th.n,#hid-calc table.hid-lista td.n{text-align:right;white-space:nowrap}" +
      "#hid-calc td.hid-ico{width:58px;padding:3px;background:#fff;border:1px solid rgba(127,127,127,.18);border-radius:8px} #hid-calc td.hid-ico img{width:52px;height:52px;object-fit:contain;display:block}" +
      "#hid-calc .pc-acoes button{white-space:normal;text-align:left;height:auto;line-height:1.3;max-width:100%} #hid-calc .pc-tit{margin:4px 0} " +
      "#hid-calc .hid-nome{font-weight:600;line-height:1.25} #hid-calc .hid-sub{font-size:11px;opacity:.75;line-height:1.3;margin-top:1px} #hid-calc .hid-pend{color:var(--amarelo,#b45309)}";
    doc.head.appendChild(st);
  }
  function redesenhar() { if (E._raiz && E._raiz.parentNode) desenhar(E._raiz); }
  function desenhar(raiz) {
    var m = modelo();
    css();
    garantirPadroes(m);
    if (E.resultado && m && E.opsNoCalculo != null && assinatura(m) !== E.opsNoCalculo && !E.obsoletoAvisado) { E.obsoletoAvisado = true; aplicarCores(null); if (E._pintouPressao && dep("HidKitUI") && dep("HidKitUI").mostrarPressao && !dep("HidKitUI")._pressaoPrevia && !(dep("HidVistaCalcUI") && dep("HidVistaCalcUI").ligada)) { dep("HidKitUI").mostrarPressao(null); E._pintouPressao = false; } }
    if (E.resultado && m && assinatura(m) === E.opsNoCalculo) E.obsoletoAvisado = false;
    raiz.innerHTML = htmlTudo(m).replace(/(<table class="tbl")/g, '<div class="hid-rola">$1').replace(/<\/table>/g, "</table></div>");
    if (dep("ProblemaCard")) {
      ProblemaCard.ligar(raiz, {
        corrigir: function (solId, k) {
          var msc = /^sc:(.+):([mt])$/.exec(String(solId));
          if (msc) { corrigirSemCalculo(msc[1], msc[2]); return; }
          var mr = /^r(\d+)_(\d+)$/.exec(String(solId)), md = /^d(\d+)$/.exec(String(solId));
          if (mr) { var op = E.rota.res && E.rota.res.opcoes[Number(mr[1])], pr = op && arr(op.problemas)[Number(mr[2])]; if (pr) corrigirRota(pr.acao, pr.elementos); return; }
          if (md) { var ds = E.rota.res && E.rota.res.descartadas[Number(md[1])]; if (ds) corrigirRota(ds.acao, ds.elementos); return; }
          if (/^vv$/.test(String(solId))) { var so = E.vivo && E.vivo.solucoes[Number(String(k).replace(/^vv/, ""))]; if (so && arr(so.ops).length) aplicarOps(so.ops, "Solução aplicada"); return; }
          var msl = /^sl:(.+)$/.exec(String(solId));
          if (msl) { corrigirSolta(msl[1]); return; }
          var mpz = /^pz(\d+)_(\d+)$/.exec(String(solId));
          if (mpz && dep("HidPressaoUI")) { dep("HidPressaoUI").aplicar(Number(mpz[1]), Number(mpz[2])); return; }
          var md2 = /^dc(\d+)_(\d+)$/.exec(String(solId));
          if (md2) { var ad = E.resultado && E.resultado.avisos[Number(md2[1])], ac2 = ad && ad.corrigir && ad.corrigir.acao; if (ac2 && ac2.tipo === "destino") { E.destinosAP[ac2.area] = ac2.calhas[Number(md2[2])]; dimensionar(); } return; }
          var i = Number(String(solId).replace(/^c/, "")), a = E.resultado && E.resultado.avisos[i];
          if (a && a.corrigir && arr(a.corrigir.ops).length) aplicarOps(a.corrigir.ops, "Correção aplicada");
        }
      });
    }
  }
  /* o clique vale para a lista EXIBIDA: mudou o modelo, a obra ou uma entrada → mostra a lista de agora */
  function listaMudou() { toast("O cálculo mudou desde que a lista apareceu: confira de novo.", "aviso"); if (exigeResultado()) { E.msg = null; redesenhar(); } }
  function ligar(raiz) {
    raiz.onclick = function (ev) {
      var bt = ev.target && ev.target.closest ? ev.target.closest("[data-hid]") : null; if (!bt || bt.disabled) return;
      carregarPrefs();   /* a obra pode ter mudado com o painel aberto: o clique vale para a obra de agora */
      var a = bt.getAttribute("data-hid");
      if (/^kit-/.test(a) && dep("HidKitUI")) { dep("HidKitUI").clique(a, bt); return; }   /* PROJETO INTELIGENTE (js/hidkitui.js) */
      if (/^pisc-/.test(a) && dep("HidPiscinaUI")) { dep("HidPiscinaUI").clique(a, bt); return; }   /* PISCINA (js/hidpiscinaui.js) */
      if (a === "dimensionar") dimensionar();
      else if (a === "autocorrigir") autoCorrigir();
      else if (a === "pluvial-rua") pluvialAteARua();
      else if (a === "nomear-caixas") nomearCaixas();
      else if (a === "ligar-caixas") ligarCaixas();
      else if (a === "aplicar") aplicar();
      else if (a === "aceitar-dn") { if (!E.msg || E.msg.chave == null || !aceitarDn(E.msg.chave)) listaMudou(); else { E.msg = { k: "aviso", t: "Aceito: os documentos saem com o DN do desenho e registram \"DN adotado pelo projetista\". Gere de novo." }; redesenhar(); } }
      else if (a === "ver-dn") portaDaTrava(function () {}, "gerar o documento");
      else if (a === "confirmar-af") { if (!E.msg || E.msg.chave !== chaveCalculo()) listaMudou(); else if (confirmarAguaFriaSemCalculo()) { E.msg = { k: "aviso", t: "Emissão com água fria sem dimensionamento confirmada pelo RT: os documentos levam a ressalva. Gere de novo." }; redesenhar(); } }
      else if (a === "tr-aplicar") aplicarTratamento();
      else if (a === "tr-trocar") trocarTipo(bt.getAttribute("data-para"));
      else if (a === "inc-risco-conf") { var rk = E.resultado && E.resultado.sistemas.incendio && E.resultado.sistemas.incendio.chuveiros; if (rk && rk.risco) { E.inc.ch.risco = rk.risco; salvarLS(); E.msg = { k: "ok", t: "Risco confirmado: " + rotulo(rk.risco) + ". Dimensione de novo." }; redesenhar(); } }
      else if (a === "tpl-aplicar") aplicarTemplate();
      else if (a === "tpl-baixar") baixarTemplate();
      else if (a === "tpl-desfazer") desfazerTemplate();
      else if (a === "manual") comInstrucoes(function () { comIcones(ICONE_DOC, manual); });
      else if (a === "inc-conf-add") {
        var er = confAdicionar(E.inc);
        if (er) { E.msg = { k: "aviso", t: er }; redesenhar(); return; }
        E.msg = null; salvarLS(); redesenhar();
      }
      else if (a === "inc-conf-del") { E.inc.confirmacoes.splice(Number(bt.getAttribute("data-i")), 1); salvarLS(); redesenhar(); }
      else if (a === "documentos") { if (!exigeResultado()) { portaDaTrava(function () { if (dep("HidDocumentosUI")) dep("HidDocumentosUI").abrir(); }, "gerar os documentos"); return; } if (dep("HidDocumentosUI")) dep("HidDocumentosUI").abrir(); else { E.msg = { k: "erro", t: "Gerar documentos: módulo não carregado (js/hiddocumentosui.js)." }; redesenhar(); } }
      else if (a === "memorial") comIcones(ICONE_DOC, memorial);
      else if (a === "planilhas") comIcones(ICONE_TELA, planilhas);
      else if (a === "pranchas") pranchas();
      else if (a === "limpar") { E.resultado = null; E.opsNoCalculo = null; E.msg = null; aplicarCores(null); redesenhar(); }
      else if (a === "rota-propor") propor();
      else if (a === "rota-aplicar") aplicarRota(Number(bt.getAttribute("data-i")));
      else if (a === "rota-previa") { E.rota.previaI = null; previaRota(Number(bt.getAttribute("data-i"))); }
      else if (a === "rota-sel-3d") usarSelecao("aparelhos");
      else if (a === "rota-dest-3d") usarSelecao("destino");
      else if (a === "colocar") colocar(bt.getAttribute("data-fam"), bt.getAttribute("data-tipo"));
      else if (a === "colocar-grupo") {
        var fid = FAMILIA_DO_GRUPO[bt.getAttribute("data-grupo")], F = dep("HidFamilias"), f = F && fid ? F.porId(fid) : null;
        if (f && f.tipos.length) colocar(fid, f.tipos[0].id); else { E.msg = { k: "erro", t: "Família para colocar não encontrada (js/hidfamilias.js)." }; redesenhar(); }
      }
    };
    if (raiz.addEventListener) raiz.addEventListener("toggle", function (ev) { var d = ev.target; if (d && d.getAttribute && d.getAttribute("data-det")) E.ui.det[d.getAttribute("data-det")] = !!d.open; }, true);   /* lembra o que o usuário abriu/fechou */
    raiz.onmouseover = function (ev) { var c = ev.target && ev.target.closest ? ev.target.closest("[data-rota-op]") : null; if (c) previaRota(Number(c.getAttribute("data-rota-op"))); };
    raiz.onmouseout = function (ev) { var rel = ev.relatedTarget; if (!rel || !rel.closest || !rel.closest("[data-rota-op]")) previaRota(null); };
    raiz.onchange = function (ev) {
      var el = ev.target, n = el && el.getAttribute ? el.getAttribute("data-hid-campo") : null; if (!n) return;
      var v = el.type === "checkbox" ? el.checked : el.value;
      carregarPrefs();   /* idem: o valor digitado entra na obra aberta, nunca na anterior */
      if (n.indexOf("kit:") === 0 && dep("HidKitUI")) { dep("HidKitUI").campo(n, v); return; }   /* PROJETO INTELIGENTE (js/hidkitui.js) */
      if (n.indexOf("pisc:") === 0 && dep("HidPiscinaUI")) { dep("HidPiscinaUI").campo(n, v); redesenhar(); return; }   /* PISCINA (js/hidpiscinaui.js) */
      if (n === "vivo:auto") { E.auto = !!v; salvarAuto(); E._autoFeito = null; redesenhar(); return; }
      if (n === "memorial") { var HBi = dep("HidBiblioteca"); if (HBi && HBi.definirMemorial) HBi.definirMemorial(null, !!v); redesenhar(); return; }
      if (n === "uso") E.uso = v;
      else if (n === "populacao") E.populacao = v;
      else if (n.indexOf("v:") === 0) E.valores[n.slice(2)] = v;
      else if (n.indexOf("alim:") === 0) { E.alim[n.split(":")[1]] = v; if (n === "alim:tipo") E.alim.tipoAuto = false; }   /* a escolha da pessoa deixa de seguir o modelo */
      else if (n.indexOf("rec:") === 0) E.rec[n.split(":")[1]] = v;
      else if (n.indexOf("af:") === 0) E.opcAF[n.split(":")[1]] = v;
      else if (n === "tpl:id") { E.tpl.id = v; salvarLS(); redesenhar(); return; }
      else if (n === "aq:auto") E.aq.auto = !!v;
      else if (n === "aq:limitador" || n === "aq:isolamento") { E.aq[n.split(":")[1]] = !!v; if (n === "aq:limitador") E.aq.limitadorConfirmado = !!v; }   /* não são dados do aquecedor: marcar aqui não desliga o "seguir o aquecedor do modelo" */
      else if (n.indexOf("aq:") === 0) { aqDaPessoa(modelo()); E.aq[n.split(":")[1]] = v; }
      else if (n.indexOf("ap:") === 0) { E.ap[n.split(":")[1]] = v; if (n === "ap:cidade") E.ap.cidadeAuto = false; }   /* a cidade que a pessoa escolheu vale sem recado */
      else if (n.indexOf("inc:ch:") === 0) E.inc.ch[n.split(":")[2]] = v;
      else if (n.indexOf("inc:d2:") === 0) E.inc.d2[n.split(":")[2]] = !!v;
      else if (n.indexOf("inc:") === 0) E.inc[n.split(":")[1]] = v;
      else if (n.indexOf("tr:") === 0) E.tr[n.split(":")[1]] = v;
      else if (n.indexOf("ind:") === 0) E.ind[n.split(":")[1]] = v;
      else if (n.indexOf("lib:") === 0) E.lib[n.split(":")[1]] = v;
      else if (n.indexOf("rota:sel:") === 0) { if (!E.rota.sel) { var m0 = modelo(), a0 = aparelhosRota(m0); E.rota.sel = {}; a0.aparelhos.concat(a0.pecas).forEach(function (x) { E.rota.sel[x.id] = true; }); } E.rota.sel[n.split(":").slice(2).join(":")] = !!v; return; }
      else if (n.indexOf("rota:dest:") === 0) { E.rota.dest[n.split(":")[2]] = v; return; }
      else if (n.indexOf("rota:geo:") === 0) { E.rota.params[n.split(":")[2]] = v; return; }
      else if (n === "rota:piso") { E.rota.piso = v; return; }
      else if (n === "rota:terreo") { E.rota.terreo = !!v; return; }
      else if (n === "rota:viga") { E.rota.atravessarViga = !!v; return; }
      salvarLS();
      if (n === "uso" || n === "alim:tipo" || n === "rec:ligado" || /^(aq|ap|inc|tr|ind):(ligado|tipo|cidade|fluido|auto|energia)$/.test(n) || (n.indexOf("aq:") === 0 && aquecedoresDoModelo(modelo()).length) || n.indexOf("lib:") === 0) redesenhar();
      /* o nível fora da caixa: o recado aparece (e some) na hora em que se digita, não só no próximo Dimensionar */
      else if (/^alim:nivelAgua/.test(n) && (foraDaCaixa(modelo(), num(v, null)) || raiz.querySelector('[data-hid="nivel-fora"]'))) redesenhar();
      else { var q = raiz.querySelector('[data-hid="quadro"]'); if (q) redesenhar(); }
    };
  }

  var HidCalcUI = {
    VERSAO: 1, opcoesAF: opcoesAF, problemasCriterio: problemasCriterio, GOLPE_CAMPOS: GOLPE_CAMPOS, autoCorrigir: autoCorrigir, pluvialAteARua: pluvialAteARua, nomearCaixas: nomearCaixas, ligarCaixas: ligarCaixas,
    /* o js/biminstui.js chama isto ao desenhar o painel Instalações (corpo = #bim-inst-corpo) */
    montar: function (corpo) {
      if (!corpo || !doc) return false;
      var raiz = doc.createElement("div"); raiz.id = "hid-calc"; corpo.appendChild(raiz);
      E._raiz = raiz; ligar(raiz); desenhar(raiz);
      E._autoChave = null; E._autoQuieto = 0; E._autoFeito = null; iniciarAuto();
      return true;
    },
    travaDn: travaDn, resultadoDocumentos: resultadoDocumentos, chaveCalculo: chaveCalculo, aceitarDn: aceitarDn, trocarMarcados: trocarMarcados, porta: portaDaTrava, notasDn: notasDn,
    perguntar: function (t) { return typeof global.confirm === "function" ? global.confirm(t) : true; }, confirmarAguaFriaSemCalculo: confirmarAguaFriaSemCalculo, comRessalva: comRessalva, ressalvaAF: ressalvaAF, semAlimentacaoUltima: function () { return semAlimUlt; }, avisoAlimentacao: function () { return E.alim.avisoMigracao || null; }, conferenciaDn: conferenciaDn, modeloMudou: modeloMudou,
    aquecedoresDoModelo: aquecedoresDoModelo, aqVigente: aqVigente, aqDaPessoa: aqDaPessoa, entradaAQ: entradaAQ, fichaAquecedor: fichaAquecedor,
    calculoDoDesenho: calculoDoDesenho, solucoesDoDesenho: solucoesDoDesenho, simularOps: simularOps,
    dimensionar: dimensionar, vivo: function () { return E.vivo; }, autoTick: function () { return autoTick(); }, aplicar: aplicar, memorial: memorial, planilhas: planilhas, pranchas: pranchas, redesenhar: redesenhar,
    /* a tela "Gerar documentos" (js/hiddocumentosui.js) monta a entrada com o que esta tela já sabe */
    dadosEmpresa: dadosEmpresa, pavimentos: pavimentos, materiaisProjeto: materiaisDoModelo, modeloAtual: function () { return modelo(); },
    listaMaterial: function () { return listaMaterialDoModelo(modelo()); }, comIcones: comIcones,
    /* FRENTE H8: o programa de necessidades (uso e porte) para o volume da caixa d'água proposta pelo Traçar (js/hidbarrilete.js) */
    programa: function () { carregarPrefs(); return E.uso ? programaEntrada() : null; },
    entrada: function () { var m = modelo(); if (m) garantirPadroes(m); return m ? entrada(m) : null; },
    /* a entrada do cálculo sobre um estado que ainda NÃO está no editor (o Traçar + o lote): opsK = todas as ops, com o lote */
    /* ⚠ NUNCA muda a tela nem grava nada: os padrões (uso, alimentação…) são decididos sobre o estado COM o lote (se o lote cria a caixa, a
       alimentação é o reservatório) e DESFEITOS no fim — a alimentação "rede pública" gravada por aqui deixava a água fria sem cálculo para sempre */
    entradaDoEstado: function (estado, opsK) {
      var m = modelo(); if (!m) return null;
      carregarPrefs();
      semAlimUlt = !E.alim.tipo && !reservatorios({ estado: estado, opsK: opsK }).length;
      var s0 = { uso: E.uso, pav: E.valores.pavimentos, alim: E.alim.tipo, cid: E.ap.cidade, cida: E.ap.cidadeAuto, oc: E.inc.ocupacao, ar: E.inc.area, al: E.inc.altura };
      try {
        var mc = { estado: estado, ops: m.ops, opsK: opsK, avaliarFam: m.avaliarFam };
        garantirPadroes(mc);
        return entrada(mc);
      } finally { E.uso = s0.uso; E.valores.pavimentos = s0.pav; E.alim.tipo = s0.alim; E.ap.cidade = s0.cid; E.ap.cidadeAuto = s0.cida; E.inc.ocupacao = s0.oc; E.inc.area = s0.ar; E.inc.altura = s0.al; }
    },
    /* A OBRA QUE CHEGA PRONTA (a casa de referência) traz as entradas do cálculo dela no arquivo — nível da caixa, moradores, cidade da chuva: gravam como as da
       obra (nunca nas de outra) e, sendo ela a obra aberta, já valem na tela. O que o arquivo não traz fica no valor inicial */
    definirEntradas: function (obraId, dados) {
      var ob = String(obraId || "geral"), p = JSON.parse(INICIO_ENTRADA);
      Object.keys(dados || {}).forEach(function (k) {
        if (!(k in p) || dados[k] == null) return;
        if (p[k] && typeof p[k] === "object") Object.keys(dados[k]).forEach(function (c) { p[k][c] = dados[k][c]; }); else p[k] = dados[k];
      });
      try { global.localStorage.setItem(chaveDaObra(ob), JSON.stringify(p)); } catch (e) {}   /* sem gravação (cota cheia): valem ao menos nesta sessão */
      if (obraAberta() === ob) { if (obraNaTela === null) lerAuto(); zerarDaObra(); Object.keys(p).forEach(function (k) { E[k] = p[k]; }); obraNaTela = ob; }
      return p;
    },
    carregarPrefs: carregarPrefs, avisoCidade: avisoCidade, foraDaCaixa: function (n) { return foraDaCaixa(modelo(), n); }, obraDasEntradas: function () { return obraNaTela; },
    cidadesPluvial: cidadesPluvial, propor: propor, aplicarRota: aplicarRota, corrigirRota: corrigirRota, areasCobertura: areasCobertura, htmlConfirmacoes: htmlConfirmacoes, confAdicionar: confAdicionar, uniaoPoligonos: uniaoPoligonos, aplicarTratamento: aplicarTratamento, redeInd: redeInd, aplicarTemplate: aplicarTemplate, trocarTipo: trocarTipo, acaoTrocarTipo: acaoTrocarTipo, desfazerTemplate: desfazerTemplate, baixarTemplate: baixarTemplate, manual: manual, poligonosPorNivel: poligonosPorNivel, assinatura: assinatura, modeloMudou: modeloMudou, pecasExistentes: pecasExistentes, problemas: problemas, aplicarCores: aplicarCores, indiceBiblioteca: indiceBiblioteca
  };
  /* ⚠ quem lê o estado de fora (a prancha, a ficha da peça, Propriedades, a folha) recebe o da OBRA ABERTA: sem isto, calcular a obra A, abrir a B e gerar as
     folhas dela pelo navegador, sem passar pela tela do cálculo, levava para a B o resultado da A */
  Object.defineProperty(HidCalcUI, "estado", { enumerable: true, get: function () { carregarPrefs(); return E; } });
  desde();   /* a data em que esta versão chegou ao computador: tem de existir antes de a pessoa criar a próxima obra */
  global.HidCalcUI = HidCalcUI;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCalcUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
