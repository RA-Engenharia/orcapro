/* =====================================================================
 * hidisometrico.js — ISOMÉTRICO (30°) do hidrossanitário (motor PURO, ES5,
 * Node-testável, sem DOM). Fase 1: água fria + esgoto (+ ventilação do
 * esgoto).
 *
 *   HidIsometrico.gerar(resultado, modelo, opcoes) → { ok, desenhos, avisos }
 *
 *   resultado = HidDimensionar.calcular(...)  (docs/hidro/CONTRATO.md)
 *   modelo    = { estado, avaliarFam }        (o mesmo de entrada.modelo)
 *   opcoes    = { sistemas: ["agua_fria","esgoto"],
 *                 pavimentos: [{ nome, cota }]  (cota do piso, m — altura do
 *                                                ponto = cota do ponto − piso),
 *                 ambientes: [{ id, nome, x0, x1, z0, z1 }]  (opcional: um
 *                     desenho por ambiente molhado; sem isto, um desenho por
 *                     trecho CONECTADO da rede),
 *                 area: { w, h }  (mm de papel; escolhe o fator do desenho),
 *                 mmPorM  (fator fixo; ignora area),
 *                 cotas: true, colunaMinima_m,
 *                 nomeAparelho(famInst) → sigla, nomePeca(id) → rótulo (opcionais: o nome do ponto na folha) }
 *
 * O desenho NÃO tem escala (isométrico: o comprimento real vai na cota, em
 * cm). Sai em PRIMITIVAS VETORIAIS em mm de papel, y para baixo:
 *   linhas   [{ x1, y1, x2, y2, camada, tipo, trecho }]
 *   textos   [{ s, x, y, h, al, camada, tipo, trecho, box }]  y = linha de base
 *   simbolos [{ tipo, x, y, r, ang, camada, id, box }]
 *   caixas   [{ s, p }]  (os mesmos cantos que js/acopranchas.js sobreposicoes lê)
 * O js/hidpranchas.js transforma isto em SVG da folha (e daí PDF/DWG pelos
 * mesmos caminhos do js/prancha.js).
 *
 * Em cada trecho: rótulo de DN (+ vazão na água fria, + declividade no
 * esgoto), cota do comprimento em cm; nos pontos de utilização a altura
 * em relação ao piso; registros com sigla e DN; coluna de AF (AF-1…) e tubo
 * de queda (TQ-1…) em balão; sentido de escoamento do esgoto em seta.
 * Os rótulos passam por um algoritmo de AFASTAMENTO (candidatos em anéis ao
 * redor do trecho, com chamada quando se afastam) e por uma VERIFICAÇÃO
 * (HidIsometrico.verificar) que reprova sobreposição de caixas de texto.
 *
 * ⚠ Nada de valor de norma aqui: só geometria de desenho (bloco K abaixo).
 *   Todo DN/vazão/declividade vem do RESULTADO; faltou → o texto diz
 *   "DN a confirmar", nunca um número inventado.
 * Teste: node tools/test-hid-isometrico.js
 * ===================================================================== */
(function (global) {
  "use strict";

  /* hid:fisica-inicio — GEOMETRIA DE DESENHO (projeção isométrica, alturas de letra e folgas em mm de papel).
     Não é valor de norma: é o padrão visual de docs/hidro/PADRAO-PRANCHA-HIDRO.md. */
  var K = {
    eps: 1e-9,
    cos: Math.sqrt(3) / 2, sen: 1 / 2,                    /* eixos a 30° da horizontal */
    fatores: [200, 160, 130, 100, 80, 60, 50, 40, 30, 25, 20, 15, 12, 10],   /* mm de papel por metro do modelo (sem escala; maior primeiro). 13/11/2026: 200/160/130 — o banheiro de 3 m parava em 100 mm/m e ocupava 1/3 da A1 (desenho no canto); o maior que couber enche a folha */
    fatorPadrao: 30,
    fatoresGeral: [200, 160, 130, 100, 80, 60, 50, 40, 30, 25, 20, 18, 16, 14, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3],   /* o isométrico GERAL (a rede inteira num desenho) desce mais: num lote de 30 m a casa toda não cabe a 10 mm/m */
    geral: { folga: 0.12, tol: 0.05, rNo: 0.55, rPonto: 0.8, rColuna: 5.2, hColuna: 2.4, tocoMin_m: 0.3, curtoMin_m: 0.8, compNome_m: 0.8, setaMin_m: 1.2, passos: 36, comodosRotulados: 2 },   /* folga/tol: a mesma caixa do caderno (js/hidcaderno.js dadosAmbiente); tocoMin_m: pedaço menor que isto só leva rótulo quando muda o DN; passos: lados do círculo da caixa d'água */
    ancoras: [0.5, 0.35, 0.65, 0.2, 0.8],                 /* posições (fração do trecho) onde o rótulo tenta ficar, em ordem de preferência */
    contAmb_m: 1,                                         /* até onde o tubo que sai da caixa do cômodo ainda é o isométrico DELE (critério de apresentação RA, não é norma) */
    ancorasCurtas: [0.5, 0.3, 0.7], meio: 0.5, arrPos: 0.4,
    h: 2.5, hPeq: 2.1,                                    /* altura de letra: rótulos e anotações menores (padrão RA: cota/nota 2,5) */
    larg: 0.72,                                           /* largura de letra por altura, reserva se o medidor da casa não carregar */
    entreLinhas: 1.3,                                     /* hid:ok passo entre as linhas de um rótulo de várias linhas, em alturas de letra */
    caixaAlt: 0.94,                                       /* altura da caixa do texto, em alturas de letra */
    base: 0.76,                                           /* linha de base dentro da caixa */
    folga: 0.5, tolSobre: 0.15,                           /* distância mínima entre caixas / tolerância da verificação */
    d0: 0.9, dPasso: 1.6, aneis: 30,                      /* anéis de afastamento: primeira distância, passo, quantidade */
    pAnel: 6, pCruz: 14, pDist: 0.1, pCruzSujo: 40, d0Cota: 0.8,   /* número da cota a 0,8 mm da linha (padrão RA: encosta, não cruza) */                      /* custos do candidato: por anel, por linha cortada, por mm */
    mascara: 0.4,                                         /* hid:ok folga (mm) da interrupção da chamada em volta do texto que ela atravessa */
    pChamadaTexto: 4,                                     /* hid:ok peso da chamada que cruza texto (× pCruz): ~9 anéis — afasta um pouco, sem jogar o rótulo para longe do ponto */
    coladoPonto: 3,                                       /* hid:ok texto a menos disto (mm) do ponto conta como "colado" nele (a chamada do ponto pode passar junto) */
    chamadaMin: 4,                                        /* a partir desta distância o rótulo ganha chamada */
    margem: 8,
    cotaOff: 4.2, cotaExt: 1.2, cotaTique: 1.1, cotaMin: 0.15, cotaJunta: 2.5, cotaPasso: 3.5, cotaParalela: 0.1,   /* linha de cota: afastamento, prolongamento, traço oblíquo, trecho mínimo (m); duas linhas de cota a menos de cotaJunta (mm) se confundem e a nova se afasta cotaPasso */
    arrComp: 2.6, arrLarg: 0.9,                           /* seta de sentido */
    arrMinM: 0.5, arrEspaco: 25,                          /* 15/11/2026 (Rogério: setas coladas, poluindo): UMA seta por trecho, só em trecho de ao menos 0,5 m, e no mínimo 25 mm de papel entre duas setas */
    rJoelho: 0.7, rTe: 1.0, rPonto: 1.1, rBalaoMin: 3.2,
    regC: 2.4, regL: 1.5,                                 /* registro: comprimento e meia-largura da "gravata" */
    caixaL: 3.2,                                          /* ralo/caixa: lado do quadrado */
    colunaRealMin_m: 1.5,                                 /* coluna de verdade (parte do barrilete/caixa): desce ≥ isto; o resto é sub-ramal (SR-n) */
    colunaMin_m: 1.0,                                     /* vertical de AF acima disto é coluna */
    quebraMin_m: 1.2, quebraDesenho_m: 0.6, quebraTam: 1.6, /* ventilação vertical com ponta livre acima disto sai INTERROMPIDA (cota com o comprimento real) */
    tolNo_m: 0.05,                                        /* ponta de ventilação que toca o esgoto */
    tolPiso_m: 0.05,
    penas: { AF: 0.35, AQ: 0.35, ES: 0.5, VE: 0.25, AP: 0.35, IN: 0.35, IND: 0.35, cota: 0.13, simbolo: 0.25, chamada: 0.13 }
  };
  /* hid:fisica-fim */

  var SIGLA_SISTEMA = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", incendio: "IN", industrial: "IND", gas: "GAS" };
  var NOME_SISTEMA = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO", ventilacao: "VENTILAÇÃO", pluvial: "ÁGUAS PLUVIAIS", incendio: "INCÊNDIO", industrial: "FLUIDO INDUSTRIAL", gas: "GÁS (GLP)" };
  var SIGLA_ACESSORIO = { registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" };

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function br(v, c) {
    if (v == null || !isFinite(v)) return "-";
    var s = (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c);   // hid:ok formatação decimal
    return s.replace(".", ",");
  }
  function sinal(v, c) { var s = br(Math.abs(v), c); return (v > 0 ? "+" : (v < 0 ? "-" : "")) + s; }

  /* largura do texto: o medidor da casa (RomanS/Arial, o MAIOR dos dois) quando carrega */
  var _lt = null;
  function largTexto(s, h) {
    if (_lt === null) { var A = dep("AcoPranchas", "./acopranchas.js"); _lt = (A && A.largTexto) ? A.largTexto : false; }
    s = String(s == null ? "" : s);
    return _lt ? _lt(s, h) : s.length * h * K.larg;
  }

  /* ------------------------------------------------------------ projeção */
  /* a seta só vale em trecho de ao menos arrMinM (m reais) e a K.arrEspaco (mm de papel) das já postas em S */
  function setaLivre(S, x, y, esp) {
    var e = esp == null ? K.arrEspaco : esp;
    for (var i = 0; i < S.length; i++) if (S[i].tipo === "seta" && Math.sqrt((S[i].x - x) * (S[i].x - x) + (S[i].y - y) * (S[i].y - y)) < e) return false;
    return true;
  }
  function setaPermitida(t, S, x, y) {
    if (t && t.p1 && t.p2) { var dx = t.p2.x - t.p1.x, dy = t.p2.y - t.p1.y, dz = t.p2.z - t.p1.z; if (Math.sqrt(dx * dx + dy * dy + dz * dz) < K.arrMinM) return false; }
    return setaLivre(S, x, y);
  }
  function proj(p, k) { return [(p.x - p.z) * K.cos * k, ((p.x + p.z) * K.sen - p.y) * k]; }
  function dist3(a, b) { var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z; return Math.sqrt(dx * dx + dy * dy + dz * dz); }

  /* hid:fisica-inicio — diagramação (geometria de desenho em mm, índices de caixa/ponto): nenhum valor de norma; DN, vazão e declividade vêm sempre do RESULTADO */
  /* ------------------------------------------------------------ geometria 2D */
  function boxTexto(cx, top, w, h) { return [cx - w / 2, top, cx + w / 2, top + h * K.caixaAlt]; }
  function cruza(a, b, g) { g = g || 0; return a[0] < b[2] + g && a[2] > b[0] - g && a[1] < b[3] + g && a[3] > b[1] - g; }
  /* segmento × caixa (Liang-Barsky) */
  /* o intervalo [ta, tb] (0..1) do segmento que fica DENTRO da caixa (Liang-Barsky), ou null */
  function trechoNaCaixa(s, b) {
    var dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, p = [-dx, dx, -dy, dy], q = [s[0] - b[0], b[2] - s[0], s[1] - b[1], b[3] - s[1]];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return null; continue; }
      var r = q[i] / p[i]; if (p[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return t1 > t0 ? [t0, t1] : null;
  }
  function naCaixaP(p, b) { return p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3]; }
  function segNaCaixa(s, b) {
    if (Math.max(s[0], s[2]) < b[0] || Math.min(s[0], s[2]) > b[2] || Math.max(s[1], s[3]) < b[1] || Math.min(s[1], s[3]) > b[3]) return false;
    var dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, p = [-dx, dx, -dy, dy], q = [s[0] - b[0], b[2] - s[0], s[1] - b[1], b[3] - s[1]];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-12) { if (q[i] < 0) return false; continue; }
      var t = q[i] / p[i];
      if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
  }

  /* ------------------------------------------------------------ união (componentes) */
  function Uniao(n) { this.p = []; for (var i = 0; i < n; i++) this.p.push(i); }
  Uniao.prototype.f = function (a) { while (this.p[a] !== a) { this.p[a] = this.p[this.p[a]]; a = this.p[a]; } return a; };
  Uniao.prototype.u = function (a, b) { a = this.f(a); b = this.f(b); if (a !== b) this.p[b] = a; };

  /* hid:fisica-fim */
  /* ------------------------------------------------------------ resultado → mapas por trecho */
  function indicesResultado(res) {
    var ix = { agua_fria: {}, agua_quente: {}, pluvial: {}, incendio: {}, industrial: {}, gas: {}, esgoto: {}, ventilacao: {}, tq: {}, tqNome: {} };
    var S = (res && res.sistemas) || {};
    arr(S.agua_fria && S.agua_fria.trechos).forEach(function (t) {
      var o = ix.agua_fria[t.id];
      if (!o) ix.agua_fria[t.id] = { dn: t.dn, dnModelo: t.dnModelo, vazao_ls: t.vazao_ls, status: t.status, pressaoMontante_kpa: t.pressaoMontante_kpa, pressaoJusante_kpa: t.pressaoJusante_kpa, pDe: t.pDe };
      else { if (t.dn > o.dn) o.dn = t.dn; if (t.vazao_ls > o.vazao_ls) o.vazao_ls = t.vazao_ls; }
    });
    /* CÁLCULO NO ISOMÉTRICO: pressão disponível em cada ponto de utilização (Pju = a do ponto no resultado; Pm = a de montante do trecho que chega nele).
       Só entra o que o resultado TEM (número nulo = sem rótulo). Chave = famInst do ponto. */
    ix.pontoAF = {};
    arr(S.agua_fria && S.agua_fria.pontos).forEach(function (pt) {
      if (pt.famInst == null || pt.pressaoDinamica_kpa == null) return;
      var pm = null;
      arr(S.agua_fria.trechos).forEach(function (t) { if (pm == null && t.para === pt.no && t.pressaoMontante_kpa != null) pm = t.pressaoMontante_kpa; });
      ix.pontoAF[pt.famInst] = { pj_kpa: pt.pressaoDinamica_kpa, pm_kpa: pm };
    });
    arr(S.esgoto && S.esgoto.trechos).forEach(function (t) {
      var o = ix.esgoto[t.id];
      if (!o) ix.esgoto[t.id] = { dn: t.dn, dnModelo: t.dnModelo, classe: t.classe, declividade_pct: t.declividade_pct, declividadeMin_pct: t.declividadeMin_pct, status: t.status, uhc: t.uhc };
      else { if (t.dn > o.dn) o.dn = t.dn; if (o.declividade_pct == null && t.declividade_pct != null) o.declividade_pct = t.declividade_pct; if (t.uhc != null && (o.uhc == null || t.uhc > o.uhc)) o.uhc = t.uhc; }
    });
    /* fase 2 e F3: água quente (como a fria), pluvial (como o esgoto: declividade) e incêndio (trechos da rede de hidrantes) */
    arr(S.agua_quente && S.agua_quente.trechos).forEach(function (t) {
      var o = ix.agua_quente[t.id];
      if (!o) ix.agua_quente[t.id] = { dn: t.dn, dnModelo: t.dnModelo, vazao_ls: t.vazao_ls, status: t.status, pressaoMontante_kpa: t.pressaoMontante_kpa, pressaoJusante_kpa: t.pressaoJusante_kpa, pDe: t.pDe };
      else if (t.dn > o.dn) o.dn = t.dn;
    });
    arr(S.pluvial && S.pluvial.trechos).forEach(function (t) {
      var o = ix.pluvial[t.id];
      if (!o) ix.pluvial[t.id] = { dn: t.dn, dnModelo: t.dnModelo, classe: t.classe, declividade_pct: t.declividade_pct, declividadeMin_pct: t.declividadeMin_pct, status: t.status };
      else if (t.dn > o.dn) o.dn = t.dn;
    });
    arr(S.industrial && S.industrial.trechos).forEach(function (t) { ix.industrial[t.id] = { dn: t.dn, dnModelo: t.dnModelo, serie: t.serie, status: t.status }; });
    arr(S.gas && S.gas.trechos).forEach(function (t) { ix.gas[t.id] = { dn: t.dn, dnModelo: t.dnModelo, serie: t.serie, status: t.status }; });   /* F3 gás */
    arr(S.incendio && S.incendio.hidrantes && S.incendio.hidrantes.trechos).forEach(function (t) { ix.incendio[t.id] = { dn: t.dn, dnModelo: t.dnModelo, vazao_lpm: t.vazao_lpm, status: t.status }; });
    arr(S.esgoto && S.esgoto.ventilacao).forEach(function (v) { ix.ventilacao[v.id] = { dn: v.dn, dnModelo: v.dnModelo, tipo: v.tipo, status: v.status }; });
    arr(S.esgoto && S.esgoto.tubosQueda).forEach(function (q, i) {
      var nome = "TQ-" + (i + 1);
      arr(q.trechos).forEach(function (id) { ix.tq[id] = nome; });
    });
    return ix;
  }

  /* ------------------------------------------------------------ pavimento / altura do ponto */
  function alturaPiso(y, pavs) {
    var melhor = null;
    arr(pavs).forEach(function (p) { if (p.cota <= y + K.tolPiso_m && (melhor == null || p.cota > melhor.cota)) melhor = p; });
    if (!melhor) arr(pavs).forEach(function (p) { if (melhor == null || p.cota < melhor.cota) melhor = p; });
    return melhor ? y - melhor.cota : y;
  }

  /* ------------------------------------------------------------ colunas de AF (vertical encadeado) */
  /* F4 da noite de 01/12/2026: a regra (cadeia vertical, coluna AF-n x sub-ramal SR-n) mora no js/hidprumadas.js — o NOME da prumada é um só em todo o sistema
     (planta da tela, isométrico, esquema vertical, prancha). O resultado é o mesmo de sempre. */
  function colunasAF(trechosAF, minimo) {
    var HP = dep("HidPrumadas", "./hidprumadas.js");
    return HP.colunasAF(trechosAF, minimo, K);
  }

  /* ------------------------------------------------------------ gerar */
  function gerar(resultado, modelo, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], BI = dep("BimInst", "./biminst.js");
    if (!BI || !modelo || !modelo.estado) return { ok: false, desenhos: [], avisos: ["Isométrico: faltou o modelo (estado + avaliarFam) ou o motor de instalações (js/biminst.js)."] };
    var rede = BI.rede(modelo.estado, modelo.avaliarFam);
    var ix = indicesResultado(resultado);
    var sistemas = arr(opcoes.sistemas).length ? opcoes.sistemas : ["agua_fria", "esgoto"];
    var pavs = arr(opcoes.pavimentos).filter(function (p) { return p && isFinite(+p.cota); }).map(function (p) { return { nome: String(p.nome || ""), cota: +p.cota }; });
    if (!pavs.length) { pavs = [{ nome: "piso", cota: 0 }]; avisos.push("Pavimentos não informados: a altura dos pontos é medida a partir da cota 0 do modelo."); }
    var trechosTodos = arr(rede.trechos);
    var colunas = colunasAF(trechosTodos.filter(function (t) { return t.sistema === "agua_fria"; }), num(opcoes.colunaMinima_m, K.colunaMin_m));
    try { var HPn = dep("HidPrumadas", "./hidprumadas.js"); if (HPn && HPn.aplicarNomes) HPn.aplicarNomes(modelo.estado, colunas, ix); } catch (eN) { /* sem o nome do usuário: os automáticos */ }
    if (arr(opcoes.geral).length) { var ger = gerarGeral(rede, ix, colunas, pavs, opcoes, avisos); return { ok: ger.length > 0, desenhos: ger, avisos: avisos }; }
    var desenhos = [];
    sistemas.forEach(function (sis) {
      var trs = trechosTodos.filter(function (t) { return t.sistema === sis || (sis === "esgoto" && t.sistema === "ventilacao"); });
      if (!trs.length) { avisos.push("Isométrico: não há trechos de " + (NOME_SISTEMA[sis] || sis).toLowerCase() + " no modelo."); return; }
      agrupar(trs, rede, opcoes).forEach(function (g, gi) {
        var d = desenhar(sis, g, gi, rede, ix, colunas, pavs, opcoes, avisos);
        if (d) desenhos.push(d);
      });
    });
    return { ok: desenhos.length > 0, desenhos: desenhos, avisos: avisos };
  }

  /* ------------------------------------------------------------ ISOMÉTRICO GERAL POR SISTEMA
   * ⚠ UMA REDE, UM DESENHO (25/12/2026, casa de referência): com o caderno (um isométrico por ambiente) o que corria FORA dos cômodos saía em desenhos soltos, um por sistema ("ÁGUA FRIA -
   * FORA DOS AMBIENTES", "ESGOTO - FORA DOS AMBIENTES"…): a rede aparecia picada, com buracos onde entrava nos banheiros, o DN repetido a cada pedaço entre duas conexões e nada dizendo
   * onde ficava o resto. Aqui sai a rede INTEIRA do conjunto, cada sistema na cor dele. No cômodo que já tem a folha dele o tubo segue sem rótulo, com o contorno do piso e a chamada
   * "VER FOLHA nn"; fora dele, UM rótulo por corrida de mesmo DN, o nome do que sai da caixa d'água (alimentação, extravasor, limpeza, respiro) e o balão só nas colunas de verdade.
   * opcoes.geral = [{ id, nome, sistemas }]; opcoes.cobertos = [{ id, nome, x0, x1, z0, z1, piso, base, topo, pts?, sistemas? }]; opcoes.reservatorios = [{ id, nome, x, y, z, diametro, altura, volume }] */
  var KG_ = { fatorPeca: 14, perdaPlanta: 0.75 };   // hid:ok mm/m a partir de onde a peça real é desenhada (js/hiddetreal.js ISO.kMin) e o quanto a planta de fundo pode reduzir a rede
  /* o segmento aparado na janela [x0, y0, x1, y1]; null = fora */
  function apara(l, b) {
    var t0 = 0, t1 = 1, dx = l.x2 - l.x1, dy = l.y2 - l.y1, fora = false;
    [[-dx, l.x1 - b[0]], [dx, b[2] - l.x1], [-dy, l.y1 - b[1]], [dy, b[3] - l.y1]].forEach(function (q) { if (!q[0]) { if (q[1] < 0) fora = true; return; } var r = q[1] / q[0]; if (q[0] < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); });
    if (fora || t1 - t0 < 1e-6) return null; var o = {}, k; for (k in l) o[k] = l[k];
    o.x1 = l.x1 + dx * t0; o.y1 = l.y1 + dy * t0; o.x2 = l.x1 + dx * t1; o.y2 = l.y1 + dy * t1; return o;
  }
  function gerarGeral(rede, ix, colunas, pavs, opcoes, avisos) {
    var out = [];
    arr(opcoes.geral).forEach(function (def) {
      var trs = arr(rede.trechos).filter(function (t) { return def.sistemas.indexOf(t.sistema) >= 0 && t.p1 && t.p2; });
      if (!trs.length) return;
      var area = opcoes.area && opcoes.area.w > 0 && opcoes.area.h > 0 ? opcoes.area : null, fat = opcoes.mmPorM > 0 ? [opcoes.mmPorM] : (area ? K.fatoresGeral : [K.fatorPadrao]), d = null, i;
      function acha(op) { d = null; for (i = 0; i < fat.length; i++) {
        if (area && i < fat.length - 1) {
          var pp = pontos_(trs).map(function (p) { return proj(p, fat[i]); }), xs = pp.map(function (p) { return p[0]; }), ys = pp.map(function (p) { return p[1]; });
          if (Math.max.apply(null, xs) - Math.min.apply(null, xs) + 2 * K.margem > area.w || Math.max.apply(null, ys) - Math.min.apply(null, ys) + 2 * K.margem > area.h) continue;
        }
        d = montarGeral(def, trs, rede, ix, colunas, pavs, op, fat[i]);
        d.coube = !area || (d.w <= area.w && d.h <= area.h);
        if (d.coube) break;
      } return d; }
      d = acha(opcoes);
      /* ⚠ A PLANTA DE FUNDO NÃO ENCOLHE A REDE (29/12/2026, casa de exemplo): com a casa inteira no desenho o fator caía abaixo de 14 mm/m, e o esgoto que saía com o tubo e a caixa de verdade
         voltava a linha simples (js/hiddetreal.js ISO.kMin). A rede sozinha diz o tamanho; a planta sai aparada na janela que sobra */
      if (area && arr(opcoes.planta).length) {
        var cheio = d, semP = {}, q0, sozinha, piso; for (q0 in opcoes) semP[q0] = opcoes[q0]; semP.planta = []; sozinha = acha(semP);
        piso = sozinha && sozinha.coube ? Math.max(KG_.fatorPeca, sozinha.mmPorM * KG_.perdaPlanta) : 0; d = cheio;
        if (piso && sozinha.mmPorM >= piso && !(cheio.coube && cheio.mmPorM >= piso)) {
          var bons = fat.filter(function (f) { return f >= piso && f <= sozinha.mmPorM; }), corta = {}, j, x; for (q0 in opcoes) corta[q0] = opcoes[q0]; corta.plantaEm = area;
          for (j = bons.length - 1; j >= 0; j--) { x = montarGeral(def, trs, rede, ix, colunas, pavs, corta, bons[j]); x.coube = x.w <= area.w && x.h <= area.h; if (x.coube) { d = x; break; } }
        }
      }
      if (d && !d.coube) d.avisos.push("O isométrico geral de " + def.nome.toLowerCase() + " não coube na área da folha nem no menor fator (" + d.mmPorM + " mm/m).");
      if (d) out.push(d);
    });
    void avisos;
    return out;
  }
  /* os DN e a inclinação que a folha escreve: os do resultado; sem cálculo, o DN do modelo */
  function dnDoTrecho(t, ix) { var inf = ix[t.sistema] ? ix[t.sistema][t.id] : null; return inf && inf.dn != null ? inf.dn : t.dn; }
  /* ⚠ só pede correção quando a diferença APARECE no número escrito (a mesma regra da planta, js/hidpranchas.js): 0,998 % saía "i ≥ 1,0% (modelo 1,0%: corrigir)", e o rótulo de 60 mm ainda
     impedia os dois isométricos gerais de dividirem a folha A3 (27/12/2026) */
  function abaixoDaMinima(inf) { return !!inf && inf.declividade_pct != null && inf.declividadeMin_pct != null && inf.declividadeMin_pct > inf.declividade_pct && br(inf.declividadeMin_pct, 1) !== br(inf.declividade_pct, 1); }
  function incDoTrecho(t, ix) {
    var inf = ix[t.sistema] ? ix[t.sistema][t.id] : null; if (t.sistema !== "esgoto" || t.vertical || !inf || inf.declividade_pct == null) return "";
    /* a mesma regra do isométrico do ambiente: declividade abaixo da mínima não vira instrução */
    if (abaixoDaMinima(inf)) return "i ≥ " + br(inf.declividadeMin_pct, 1) + "% (modelo " + br(inf.declividade_pct, 1) + "%: corrigir)";
    return "i=" + br(inf.declividade_pct, 1) + "%";
  }
  var NOME_PARTE = { alimentacao: "ALIMENTAÇÃO", extravasor: "EXTRAVASOR", limpeza: "LIMPEZA", respiro: "RESPIRO", ventilacao: "RESPIRO", barrilete: "BARRILETE" };
  /* corridas = trechos ligados ponta a ponta, do mesmo sistema, DN, inclinação e função, todos em pé ou todos deitados */
  function corridas(trs, chave) {
    var U = new Uniao(trs.length), ch = trs.map(chave), i, j, comp = {}, ord = [];
    function toca(a, b) { return dist3(a.p1, b.p1) <= K.tolNo_m || dist3(a.p1, b.p2) <= K.tolNo_m || dist3(a.p2, b.p1) <= K.tolNo_m || dist3(a.p2, b.p2) <= K.tolNo_m; }
    for (i = 0; i < trs.length; i++) for (j = i + 1; j < trs.length; j++) if (ch[i] === ch[j] && U.f(i) !== U.f(j) && toca(trs[i], trs[j])) U.u(i, j);
    trs.forEach(function (t, k) { var r = U.f(k); if (!comp[r]) { comp[r] = { trechos: [], L: 0, maior: null, Lm: -1 }; ord.push(r); } var L = dist3(t.p1, t.p2), q = comp[r]; q.trechos.push(t); q.L += L; if (L > q.Lm) { q.Lm = L; q.maior = t; } });
    return ord.map(function (r) { return comp[r]; });
  }
  function montarGeral(def, trs, rede, ix, colunas, pavs, opcoes, k) {
    var KG = K.geral, L = [], T = [], S = [], pend = [], seg = [], avisos = [], ids = {}, porId = {}, cob = {}, usados = {}, HP = dep("HidPrumadas", "./hidprumadas.js"), rotulados = [];
    var cobs = arr(opcoes.cobertos).filter(function (q) { return !arr(q.sistemas).length || def.sistemas.some(function (s) { return q.sistemas.indexOf(s) >= 0 || (s === "ventilacao" && q.sistemas.indexOf("esgoto") >= 0); }); });
    function parte(t) { return HP && HP.parteDaCaixa ? HP.parteDaCaixa(t) : ""; }
    /* ⚠ a MESMA régua de js/hidcaderno.js dadosAmbiente (o meio do tubo dentro da caixa do cômodo e da faixa de altura dele): o que não sai na folha do cômodo tem de levar rótulo aqui */
    function dentro(x, y, z) {
      var a = null; cobs.forEach(function (q) { if (!a && x >= q.x0 - KG.folga && x <= q.x1 + KG.folga && z >= q.z0 - KG.folga && z <= q.z1 + KG.folga && y >= q.base - KG.tol && y < q.topo) a = q; }); return a;
    }
    trs.forEach(function (t) {
      ids[t.id] = 1; porId[t.id] = t;
      var q = /^rede-pred-/.test(String(t.id)) && dist3(t.p1, t.p2) > 2.5 ? null : dentro((t.p1.x + t.p2.x) / 2, (t.p1.y + t.p2.y) / 2, (t.p1.z + t.p2.z) / 2);   // hid:ok o coletor predial comprido não é do cômodo (a mesma regra do caderno)
      if (q) { cob[t.id] = q; usados[q.id] = q; }
    });
    /* 0) ⚠ OS RISCOS DA PLANTA BAIXA NO PISO (29/12/2026, o Rogério, folhas 10 e 11: "ficou muito bonito, porém precisa ter os riscos da planta baixa, para a gente entender certinho"). Sem eles
       o tubo corria no branco e não se sabia por onde. opcoes.planta = [{ piso, linhas: [[[x, z], [x, z]]…], ambientes: [{ nome, x, z }] }], já com a quina fechada e o vão aberto (js/hidparedes.js).
       São fundo: entram na moldura do desenho, mas não empurram rótulo nenhum; o nome do cômodo que não tem folha própria só sai onde há lugar */
    arr(opcoes.planta).forEach(function (q, iq) {
      arr(q.linhas).forEach(function (sg) { var a = proj({ x: sg[0][0], y: q.piso, z: sg[0][1] }, k), b = proj({ x: sg[1][0], y: q.piso, z: sg[1][1] }, k); L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: "HID-CONTEXTO", tipo: "planta", trecho: "planta-" + iq, pena: K.penas.cota }); });
    });
    var nomesPlanta = []; arr(opcoes.planta).forEach(function (q) { arr(q.ambientes).forEach(function (a) { nomesPlanta.push({ nome: String(a.nome || "").toUpperCase(), p: proj({ x: a.x, y: q.piso, z: a.z }, k) }); }); });
    /* 1) o piso dos cômodos com folha própria, em cinza, e a chamada para a folha */
    Object.keys(usados).forEach(function (id) {
      var q = usados[id], pts = arr(q.pts).length >= 3 ? q.pts : [[q.x0, q.z0], [q.x1, q.z0], [q.x1, q.z1], [q.x0, q.z1]], pp = pts.map(function (p) { return proj({ x: p[0], y: q.piso, z: p[1] }, k); }), cx = 0, cy = 0;   // hid:ok polígono tem 3+ vértices
      pp.forEach(function (a, i) { var b = pp[(i + 1) % pp.length]; L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: "HID-CONTEXTO", tipo: "contorno", trecho: "piso-" + id, pena: K.penas.cota }); cx += a[0] / pp.length; cy += a[1] / pp.length; });
      var nome = String(q.nome || "").toUpperCase(), ver = "VER FOLHA ~0";
      pend.push({ s: nome, linhas: [nome, ver], folhaDe: id, h: K.hPeq, tipo: "chamadaFolha", camada: "HID-TEXTO", trecho: "piso-" + id, anchors: [[cx, cy]].concat(pp), prio: 2, evitaTexto: true });
    });
    /* ⚠ COM POUCOS CÔMODOS O ISOMÉTRICO GERAL TAMBÉM NOMEIA (28/12/2026, o Rogério no HID-03 de um banheiro: "DN nos ramais e nomes das louças e dos registros"). Numa casa com vários
       cômodos fica como estava: o detalhe é da folha do cômodo, e aqui viraria um amontoado. */
    var detalha = Object.keys(usados).length <= KG.comodosRotulados;
    /* 2) a caixa d'água: o cilindro no lugar e no tamanho dela (topo inteiro, fundo só a metade da frente) */
    if (def.sistemas.indexOf("agua_fria") >= 0) arr(opcoes.reservatorios).forEach(function (q) {
      if (![q.x, q.y, q.z].every(function (v) { return isFinite(v) && v != null; })) return;
      var R = num(q.diametro, 0) / 2, H = num(q.altura, 0), nome = [q.nome, q.volume > 0 ? br(q.volume, 0) + " L" : ""].filter(Boolean).join("  "), topo = proj({ x: q.x, y: q.y + H, z: q.z }, k), i;
      function em(g, y) { return proj({ x: q.x + R * Math.cos(g), y: y, z: q.z + R * Math.sin(g) }, k); }
      function risco(a, b) { L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: "HID-SIMBOLO", tipo: "reservatorio", trecho: "cx-" + q.id, pena: K.penas.simbolo }); seg.push([a[0], a[1], b[0], b[1]]); }
      if (R > 0 && H > 0) {
        var g0 = -Math.PI / 4, dg = 2 * Math.PI / KG.passos;   // hid:ok ângulo de desenho (45°)
        for (i = 0; i < KG.passos; i++) { risco(em(g0 + i * dg, q.y + H), em(g0 + (i + 1) * dg, q.y + H)); if (i < KG.passos / 2) risco(em(g0 + i * dg, q.y), em(g0 + (i + 1) * dg, q.y)); }
        [g0, g0 + Math.PI].forEach(function (g) { risco(em(g, q.y), em(g, q.y + H)); });
      }
      pend.push({ s: nome, h: K.h, tipo: "coluna", camada: "HID-TEXTO", trecho: "cx-" + q.id, anchors: [topo, em(0, q.y + H), em(Math.PI, q.y + H)], prio: 1, d0: R > 0 ? R * k * K.sen + 1 : K.d0 });
      pend.push({ s: "FUNDO NA COTA " + sinal(q.y, 2) + " m", h: K.hPeq, tipo: "nivel", camada: "HID-TEXTO", trecho: "cx-" + q.id, anchors: [em(Math.PI * 0.75, q.y), em(-Math.PI / 4, q.y)], prio: 1 });   // hid:ok posição do rótulo no desenho
    });
    /* 2b) o hidrômetro pelo nome, no eixo do medidor (29/12/2026, pedido 256: a peça estava na folha e nada dizia o que era) */
    if (def.sistemas.indexOf("agua_fria") >= 0) arr(opcoes.medidores).forEach(function (q) {
      pend.push({ s: String(q.nome || "HIDRÔMETRO"), h: K.hPeq, tipo: "nivel", camada: "HID-TEXTO", trecho: "hm-" + q.id, anchors: [proj(q, k)], prio: 1 });
    });
    /* 3) os tubos, cada sistema na camada (cor) dele */
    trs.forEach(function (t) {
      var a = proj(t.p1, k), b = proj(t.p2, k), sg = SIGLA_SISTEMA[t.sistema] || "AF";
      L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: "HID-" + sg + "-TUBO", tipo: "tubo", trecho: t.id, pena: K.penas[sg] || K.penas.AF, sistema: t.sistema });
      seg.push([a[0], a[1], b[0], b[1]]);
    });
    function eixo(t, f) { return proj({ x: t.p1.x + (t.p2.x - t.p1.x) * f, y: t.p1.y + (t.p2.y - t.p1.y) * f, z: t.p1.z + (t.p2.z - t.p1.z) * f }, k); }
    /* 4) o ponto na DERIVAÇÃO (três ou mais ramos): na projeção, dois tubos que se cruzam sem ligação ficam sem o ponto */
    arr(rede.conexoes).forEach(function (c) {
      var r = arr(c.ramos).filter(function (id) { return ids[id]; }); if (r.length < 3) return;   // hid:ok derivação = 3 ramos
      var p = proj(c, k); S.push({ tipo: "no", x: p[0], y: p[1], r: KG.rNo, camada: "HID-SIMBOLO", box: [p[0] - KG.rNo, p[1] - KG.rNo, p[0] + KG.rNo, p[1] + KG.rNo], id: c.id, naLinha: true });
    });
    var comRegistro = {};   /* trecho → DN escrito no rótulo do registro que está nele */
    arr(rede.acessorios).forEach(function (a) {
      var t = porId[a.trecho] || porId[a.novoId]; if (!t || !a.centro) return;
      var c = gravata(a, k, L, S);
      if (!detalha && (cob[t.id] || dentro(a.centro.x, a.centro.y, a.centro.z))) return;
      pend.push({ s: (SIGLA_ACESSORIO[a.acessorio] || "RG") + " DN " + a.dn, h: K.hPeq, tipo: "registro", camada: "HID-TEXTO", trecho: a.id, anchors: [c], prio: 1 });
      [a.trecho, a.novoId].forEach(function (id) { if (id != null) comRegistro[id] = a.dn; });
    });
    /* 5) pontos de utilização e caixas: o símbolo sempre; o nome e a altura só do que não está numa folha de cômodo */
    var ja = {}, daCaixa = {}; arr(opcoes.reservatorios).forEach(function (q) { daCaixa[String(q.id)] = 1; });
    arr(rede.ligacoes).forEach(function (l) {
      var t = porId[l.trecho]; if (!t || l.tipo === "acessorio" || ja[l.alvo] || daCaixa[String(l.famInst)]) return; ja[l.alvo] = 1;
      var p = proj(l, k), cx = l.tipo === "peca", r = cx ? K.caixaL / 2 : KG.rPonto, nm = null;
      S.push({ tipo: cx ? "caixa" : "ponto", x: p[0], y: p[1], r: r, camada: "HID-SIMBOLO", box: [p[0] - r, p[1] - r, p[0] + r, p[1] + r], id: l.alvo });
      /* 27/12/2026: o terminal da ventilação sai rotulado mesmo quando a coluna é de um cômodo com folha própria: lá ela sai INTERROMPIDA e a altura do topo não aparecia em folha nenhuma */
      var term = /terminal/i.test(String(l.alvo || ""));
      var daFolha = !term && !!(cob[t.id] || dentro(l.x, l.y, l.z));
      if (daFolha && !detalha) return;
      try { nm = cx ? (typeof opcoes.nomePeca === "function" ? opcoes.nomePeca(l.alvo) : null) : (typeof opcoes.nomeAparelho === "function" ? opcoes.nomeAparelho(l.famInst) : null); } catch (e) { nm = null; }
      if (term) nm = nm || (ix.prum && ix.prum[t.id]) || "TV";
      if (nm) pend.push({ s: daFolha ? nm : nm + "  " + sinal(alturaPiso(l.y, pavs), 2) + " m", h: K.hPeq, tipo: "altura", camada: "HID-TEXTO", trecho: l.trecho, anchors: [p], prio: 0 });   /* sem nome do padrão: só o ponto (nunca o id interno do modelo) */
    });
    /* 6) sentido do escoamento do esgoto */
    trs.forEach(function (t) {
      if (t.sistema !== "esgoto" || t.vertical || cob[t.id] || dist3(t.p1, t.p2) < KG.setaMin_m) return;
      var a = proj(t.p1, k), b = proj(t.p2, k), dx = b[0] - a[0], dy = b[1] - a[1], Ld = Math.sqrt(dx * dx + dy * dy), cx = a[0] + dx * K.arrPos, cy = a[1] + dy * K.arrPos;
      if (Ld < 2 * K.arrComp || !setaLivre(S, cx, cy)) return;
      var ux = dx / Ld, uy = dy / Ld, m = K.arrComp / 2, nx = -uy * K.arrLarg, ny = ux * K.arrLarg;
      S.push({ tipo: "seta", x: cx, y: cy, r: m, ang: Math.atan2(dy, dx), camada: "HID-SIMBOLO", pts: [[cx + ux * m, cy + uy * m], [cx - ux * m + nx, cy - uy * m + ny], [cx - ux * m - nx, cy - uy * m - ny]], id: t.id, box: [cx - m, cy - m, cx + m, cy + m], naLinha: true });
    });
    /* 7) o balão das colunas de verdade (AF-n) e dos tubos de queda (TQ-n), com o DN embaixo do nome; o sub-ramal (SR-n) já está na folha do cômodo */
    var col = {}, nomeDoTubo = {};
    trs.forEach(function (t) {
      var nome = t.sistema === "agua_fria" && colunas[t.id] && colunas[t.id].coluna ? colunas[t.id].nome : (t.sistema === "esgoto" && ix.tq[t.id] ? ix.tq[t.id] : (t.vertical && ix.prum && ix.prum[t.id] ? ix.prum[t.id] : null));
      if (!nome || !t.vertical) return;
      if ((t.sistema === "ventilacao" || t.sistema === "agua_quente") && cob[t.id]) return;   /* a coluna de ventilação e a de água quente que não saem do cômodo já estão na folha dele */
      var q = col[nome] = col[nome] || { nome: nome, dn: 0, maior: null, Lm: 0, L: 0, sis: t.sistema }, Lt = dist3(t.p1, t.p2); q.dn = Math.max(q.dn, num(dnDoTrecho(t, ix), 0)); q.L += Lt; if (Lt > q.Lm) { q.Lm = Lt; q.maior = t; } nomeDoTubo[t.id] = nome;
    });
    Object.keys(col).forEach(function (nm) {
      var q = col[nm]; if (q.L < K.colunaMin_m) return;
      var fx = ix.faixas && ix.faixas[q.maior.id], HPf = dep("HidPrumadas", "./hidprumadas.js");   /* a coluna que muda de DN diz os dois, de cima para baixo */
      pend.push({ s: nm, sub: fx && HPf ? "ø" + HPf.textoFaixas(fx) : q.dn > 0 ? "ø" + q.dn : "", h: KG.hColuna, tipo: "coluna", camada: "HID-TEXTO", trecho: q.maior.id, anchors: K.ancoras.map(function (f) { return eixo(q.maior, f); }), prio: 1, rBox: KG.rColuna, d0: K.d0 + 1, chamadaMin: 0 });
    });
    /* 8) um rótulo por corrida; o toco entre duas peças só leva rótulo quando o DN dele não aparece ao lado */
    var fora = trs.filter(function (t) { return !cob[t.id]; });
    function chave(t) { return [t.sistema, dnDoTrecho(t, ix), t.vertical ? "v" : "h", incDoTrecho(t, ix), NOME_PARTE[parte(t)] || "", t.vertical ? nomeDoTubo[t.id] || "" : ""].join("|"); }
    var cs = corridas(detalha ? trs : fora, chave);
    function vizinhaComDn(c, min) { return cs.some(function (o) { return o !== c && o.L >= min && o.maior.sistema === c.maior.sistema && dnDoTrecho(o.maior, ix) === dnDoTrecho(c.maior, ix) && o.trechos.some(function (a) { return c.trechos.some(function (b) { return dist3(a.p1, b.p1) <= K.tolNo_m || dist3(a.p1, b.p2) <= K.tolNo_m || dist3(a.p2, b.p1) <= K.tolNo_m || dist3(a.p2, b.p2) <= K.tolNo_m; }); }); }); }
    cs.forEach(function (c) {
      var t = c.maior, dn = dnDoTrecho(t, ix), inf = ix[t.sistema] ? ix[t.sistema][t.id] : null, nomeC = nomeDoTubo[t.id], np = NOME_PARTE[parte(t)];
      c.trechos.forEach(function (q) { var i2 = ix[q.sistema] ? ix[q.sistema][q.id] : null; if (i2 && i2.dnModelo != null && i2.dn != null && i2.dn !== i2.dnModelo) avisos.push("Trecho " + q.id + ": DN calculado " + i2.dn + " difere do DN do modelo " + i2.dnModelo + " (desenhado o calculado)."); });
      if (inf == null && dn == null) avisos.push("Trecho " + t.id + ": sem DN no cálculo nem no modelo.");
      if (nomeC && col[nomeC] && col[nomeC].L >= K.colunaMin_m && col[nomeC].dn === dn) return;   /* o DN da coluna está no balão dela */
      if (c.L < KG.tocoMin_m && vizinhaComDn(c, KG.tocoMin_m)) return;
      /* ⚠ 26/12/2026: junto da caixa d'água e do barrilete o mesmo "DN 50" saía quatro, cinco vezes empilhado. O pedaço curto não repete o DN que já está escrito ao lado: no rótulo do
         registro que está nele, ou no rótulo da corrida vizinha comprida (essa SEMPRE leva o rótulo: duas curtas nunca se calam uma pela outra) */
      if (c.L < KG.curtoMin_m && dn != null && (vizinhaComDn(c, KG.curtoMin_m) || c.trechos.some(function (q) { return comRegistro[q.id] === dn; }))) return;
      var s = (np && c.L >= KG.compNome_m ? np + "  " : "") + (dn == null ? "DN a confirmar" : "DN " + dn) + (incDoTrecho(t, ix) ? "  " + incDoTrecho(t, ix) : "");
      pend.push({ s: s, h: K.hPeq, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: K.ancoras.map(function (f) { return eixo(t, f); }), prio: 3, comprimento: c.Lm });   // hid:ok prioridade do rótulo no desenho
      rotulados.push(t.id);
    });
    afastar(pend, S, L, T, seg, avisos);
    /* o nome do cômodo que não tem folha própria, em cima do piso dele: por último e só em lugar livre (nome de fundo não disputa com o rótulo do tubo) */
    var temNome = {}; Object.keys(usados).forEach(function (id) { temNome[String(usados[id].nome || "").toUpperCase()] = 1; });
    nomesPlanta.forEach(function (q) {
      if (!q.nome || temNome[q.nome]) return; var hw = largTexto(q.nome, K.hPeq) / 2, hh = K.hPeq / 2, ok = null;
      [0, 1, -1, 2, -2, 3, -3].some(function (i) { return [0, 1, -1, 2, -2].some(function (j) {
        var x = q.p[0] + j * hw * 0.8, y = q.p[1] + i * hh * 3, b = [x - hw - 0.4, y - hh - 0.4, x + hw + 0.4, y + hh + 0.4];
        if (T.some(function (t) { return cruza(t.box, b, 0); }) || S.some(function (s0) { return cruza(s0.box, b, 0); }) || seg.some(function (sg) { return segNaCaixa(sg, b); })) return false;
        ok = { x: x, y: y, b: b }; return true;
      }); });
      if (ok) { temNome[q.nome] = 1; T.push({ x: ok.x, y: ok.y + hh * 0.7, s: q.nome, h: K.hPeq, al: "C", box: ok.b, camada: "HID-TEXTO", tipo: "ambiente", trecho: "planta", cor: "#8a8f95" }); }
    });
    if (opcoes.plantaEm) {   /* a planta aparada no espaço que a rede e os rótulos deixam livre na área */
      var dePl = function (l) { return l.tipo === "planta"; }, B = [Infinity, Infinity, -Infinity, -Infinity], inc = function (x, y) { B = [Math.min(B[0], x), Math.min(B[1], y), Math.max(B[2], x), Math.max(B[3], y)]; };
      L.forEach(function (l) { if (!dePl(l)) { inc(l.x1, l.y1); inc(l.x2, l.y2); } }); S.concat(T.filter(function (t) { return t.tipo !== "ambiente"; })).forEach(function (q) { if (q.box) { inc(q.box[0], q.box[1]); inc(q.box[2], q.box[3]); } });
      var gx = Math.max(0, (opcoes.plantaEm.w - 2 * K.margem - (B[2] - B[0])) / 2 - 0.5), gy = Math.max(0, (opcoes.plantaEm.h - 2 * K.margem - (B[3] - B[1])) / 2 - 0.5), J = [B[0] - gx, B[1] - gy, B[2] + gx, B[3] + gy];   // hid:ok meio milímetro de folga no arredondamento
      L = L.map(function (l) { return dePl(l) ? apara(l, J) : l; }).filter(function (l) { return l; });
      T = T.filter(function (t) { return t.tipo !== "ambiente" || (t.box[0] >= J[0] && t.box[2] <= J[2] && t.box[1] >= J[1] && t.box[3] <= J[3]); });
    }
    var m0 = enquadrar(L, S, T);
    return { id: def.id, titulo: "ISOMÉTRICO GERAL - " + def.nome, sistema: def.sistemas[0], sistemas: def.sistemas.slice(), geral: true, grupo: "GERAL", escalaTexto: "SEM ESCALA", mmPorM: k, w: m0.w, h: m0.h, linhas: L, textos: T, simbolos: S,
             caixas: T.map(function (t) { return { s: t.s, p: [[t.box[0], t.box[1]], [t.box[2], t.box[1]], [t.box[2], t.box[3]], [t.box[0], t.box[3]]] }; }), avisos: avisos, trechos: trs.map(function (t) { return t.id; }), trechosRotulados: rotulados,   // hid:ok cantos da caixa do texto (índices)
             cobertos: Object.keys(usados), foraM: fora.reduce(function (s0, t) { return s0 + dist3(t.p1, t.p2); }, 0), coube: true };   /* foraM: os metros que nenhuma folha de cômodo mostra */
  }

  /* trechos do sistema → grupos (ambiente informado, ou componente conectado) */
  function agrupar(trs, rede, opcoes) {
    var amb = arr(opcoes.ambientes);
    if (amb.length) {
      var porAmb = {}, ordem = [], sem = [];
      /* 27/11/2026 (caderno HID-R00 do Rogério: o ISOMÉTRICO DA SERVIÇO, no térreo, trazia a caixa d'água e os registros dela a +15 m, que ficam em cima da
         lavanderia em planta — a folha saía com um vazio enorme). O tubo é do ambiente do SEU pavimento (o mais alto com cota até a altura média dele, com a
         faixa de 0,6 m abaixo do piso); ambiente sem pavimento conhecido continua só pela planta, como antes. */
      /* só os níveis que TÊM ambiente (pavCota): o nível de referência (laje, platibanda, calha — test-hid-pranchas-limpeza) não separa o tubo do cômodo */
      var temAmb = {}; amb.forEach(function (q) { if (q.pavCota != null) temAmb[r2(num(q.pavCota, 0))] = 1; });
      var pvsI = arr(opcoes.pavimentos).map(function (p) { return num(p.cota, null); }).filter(function (v) { return v != null && temAmb[r2(v)]; }).sort(function (a, b) { return a - b; });
      function pavDoTrecho(t) { var ym = (t.p1.y + t.p2.y) / 2, c = null; pvsI.forEach(function (v) { if (ym >= v - 0.6) c = v; }); return c; }   // hid:ok 0,6 m: a faixa de corte abaixo do piso (a mesma das pranchas)
      trs.forEach(function (t) {
        var mx = (t.p1.x + t.p2.x) / 2, mz = (t.p1.z + t.p2.z) / 2, a = null, pT = pvsI.length ? pavDoTrecho(t) : null;
        amb.forEach(function (q) { if (!a && mx >= q.x0 - K.eps && mx <= q.x1 + K.eps && mz >= q.z0 - K.eps && mz <= q.z1 + K.eps && (q.pavCota == null || pT == null || Math.abs(num(q.pavCota, 0) - pT) < 0.01)) a = q; });
        if (!a) { sem.push(t); return; }
        if (!porAmb[a.id]) { porAmb[a.id] = { nome: a.nome || a.id, trechos: [], amb: a }; ordem.push(a.id); }
        porAmb[a.id].trechos.push(t);
      });
      /* ⚠ 28/12/2026 (casa de referência, HID-03: o quadro "ESGOTO - FORA DOS AMBIENTES" era quatro pedaços de 30 cm soltos): o que acaba de sair pela parede é CONTINUAÇÃO do cômodo. O
         trecho sem cômodo que encosta num cômodo (direto ou por outro que já foi para ele) e não se afasta mais que K.contAmb_m da caixa dele vai para o isométrico dele. */
      var levou = sem.length > 0, ganhou = {};
      function junto(a, b) { return dist3(a.p1, b.p1) <= K.tolNo_m || dist3(a.p1, b.p2) <= K.tolNo_m || dist3(a.p2, b.p1) <= K.tolNo_m || dist3(a.p2, b.p2) <= K.tolNo_m; }
      function perto(t, q) { return [t.p1, t.p2].every(function (p) { return p.x >= q.x0 - K.contAmb_m && p.x <= q.x1 + K.contAmb_m && p.z >= q.z0 - K.contAmb_m && p.z <= q.z1 + K.contAmb_m; }); }
      function levar(t) {
        var dest = null;
        ordem.forEach(function (id) { var g = porAmb[id]; if (!dest && perto(t, g.amb) && g.trechos.some(function (u) { return junto(t, u); })) dest = id; });
        if (dest == null) return true;
        porAmb[dest].trechos.push(t); ganhou[dest] = 1; levou = true; return false;
      }
      while (levou) { levou = false; sem = sem.filter(levar); }
      Object.keys(ganhou).forEach(function (id) { porAmb[id].trechos.sort(function (a, b) { return trs.indexOf(a) - trs.indexOf(b); }); });   /* a ordem da rede: numeração e rótulos não mudam de lugar */
      var out = ordem.map(function (id) { return porAmb[id]; });
      /* o que sobrou fora e é curto demais para se ler não vira quadro — só quando quem pede garante que a planta mostra esse tubo (opcoes.foraMin_m) */
      var mFora = sem.reduce(function (m, t) { return m + dist3(t.p1, t.p2); }, 0);
      if (sem.length && !opcoes.semFora && !(mFora < num(opcoes.foraMin_m, 0))) out.push({ nome: "Fora dos ambientes", trechos: sem });   /* semFora: quem pede já desenha o resto no isométrico geral */
      return out;
    }
    var idx = {}; trs.forEach(function (t, i) { idx[t.id] = i; });
    var U = new Uniao(trs.length);
    function liga(ids) { var pri = null; arr(ids).forEach(function (id) { if (idx[id] == null) return; if (pri == null) pri = idx[id]; else U.u(pri, idx[id]); }); }
    arr(rede.conexoes).forEach(function (c) { liga(c.ramos); });
    var porPeca = {}; arr(rede.ligacoes).forEach(function (l) { if (l.tipo === "peca") (porPeca[l.alvo] = porPeca[l.alvo] || []).push(l.trecho); });
    Object.keys(porPeca).forEach(function (k) { liga(porPeca[k]); });
    arr(rede.acessorios).forEach(function (a) { liga([a.trecho, a.novoId]); });
    /* ventilação toca o esgoto numa ponta: junta ao mesmo desenho */
    trs.forEach(function (v, i) {
      if (v.sistema !== "ventilacao") return;
      trs.forEach(function (e, j) {
        if (e.sistema === "ventilacao") return;
        [v.p1, v.p2].forEach(function (a) { [e.p1, e.p2].forEach(function (b) { if (dist3(a, b) <= K.tolNo_m) U.u(i, j); }); });
      });
    });
    var comp = {}, ord = [];
    trs.forEach(function (t, i) { var r = U.f(i); if (!comp[r]) { comp[r] = []; ord.push(r); } comp[r].push(t); });
    var gr = ord.map(function (r) { return { nome: "", trechos: comp[r] }; });
    gr.sort(function (a, b) { return b.trechos.length - a.trechos.length; });
    gr.forEach(function (g, i) { g.nome = "Conjunto " + (i + 1); });
    return gr;
  }

  /* hid:fisica-inicio — diagramação (geometria de desenho em mm, índices de caixa/ponto): nenhum valor de norma; DN, vazão e declividade vêm sempre do RESULTADO */
  /* ------------------------------------------------------------ AFASTAMENTO dos rótulos
   * pendentes: [{ s, h, tipo, camada, trecho, anchors:[[x,y]…], prio, balao?, d0? }]; S/L/T recebem símbolos
   * (balões), linhas (chamadas) e textos; seg = segmentos do desenho (custo de cruzamento). Cada rótulo tenta
   * caixas em anéis crescentes ao redor de cada âncora e fica com a de menor custo que não toca texto nem símbolo. */
  function afastar(pendentes, S, L, T, seg, avisos, lim) {
  /* ⚠ lim = {x0,y0,x1,y1} (opcional): a caixa da VISTA. Sem ele o rótulo podia ser posto fora dela (17/12/2026, caderno em A3: o rótulo do ponto mais
     desfavorável, ~120 mm, saía da célula do isométrico e passava por cima da tabela de tubos e das notas). Fora da vista conta como lugar ocupado. */
  function fora(b) { return !!lim && (b[0] < lim.x0 || b[1] < lim.y0 || b[2] > lim.x1 || b[3] > lim.y1); }
  var ocupados = [];   /* caixas de texto já postas */
  /* ⚠ LINHA DE CHAMADA NÃO ATRAVESSA TEXTO (17/12/2026, caderno em A3): a chamada do "PONTO MAIS DESFAVORÁVEL" subia até a válvula cortando o
     "Pm 16,16 mca / Pju 16,76 mca" posto antes. O candidato cuja chamada cruza um texto já posto — ou cuja caixa cai sobre uma chamada já desenhada —
     custa como rótulo sobre tubo: só fica ali se não houver lugar limpo. */
  var lideres = [];
  /* o texto COLADO no ponto de partida ("VD +1,14" encostado na válvula) não conta: toda chamada que sai dali passa junto dele */
  function colado(b, an) { var dx = Math.max(b[0] - an[0], 0, an[0] - b[2]), dy = Math.max(b[1] - an[1], 0, an[1] - b[3]); return dx * dx + dy * dy < K.coladoPonto * K.coladoPonto; }
  function chamadaSuja(it, an, box, d) {
    var n = 0, j;
    for (j = 0; j < lideres.length; j++) if (!colado(box, [lideres[j][0], lideres[j][1]]) && segNaCaixa(lideres[j], box)) n++;
    if (d > (it.chamadaMin != null ? it.chamadaMin : K.chamadaMin) || it.balao) {
      var ex = Math.max(box[0], Math.min(an[0], box[2])), ey = Math.max(box[1], Math.min(an[1], box[3])), sg = [an[0], an[1], ex, ey];
      for (j = 0; j < ocupados.length; j++) if (!colado(ocupados[j], an) && segNaCaixa(sg, ocupados[j])) n++;
      for (j = 0; j < cotasA.length; j++) if (!naCaixaP(an, cotasA[j]) && segNaCaixa(sg, cotasA[j])) n++;
    }
    return n;
  }
  var obstaculos = S.map(function (s) { return s.box; });
  var cotasA = S.filter(function (q) { return q.cota && q.box; }).map(function (q) { return q.box; });
  /* ⚠ O RESPIRO ENTRE TEXTOS DO MESMO PONTO É PREFERÊNCIA, NÃO PROIBIÇÃO (28/12/2026, js de teste f5 "denso"): proibindo, 60 rótulos no mesmo ponto ficavam sem lugar
     e a busca varria todos os anéis (192 mil leituras viravam 2 milhões). Só encarece o candidato colado, e só num ponto com poucos textos (DIST.respiroAte): num nó
     abarrotado espalhar rouba o lugar de quem vem depois. A colisão de verdade continua sendo a folga comum. */
  function noPonto(a, b) { return Math.abs(a[0] - b[0]) <= DIST.mesmoNo && Math.abs(a[1] - b[1]) <= DIST.mesmoNo; }
  function poucosNoPonto(an) { var n = 0; for (var k = 0; k < pendentes.length; k++) if (pendentes[k].anchors.some(function (q) { return noPonto(q, an); })) n++; return n <= DIST.respiroAte; }
  function semRespiro(box, an) { for (var k = 0; k < ocupados.length; k++) { var b = ocupados[k]; if (b.an && noPonto(b.an, an) && cruza(box, b, DIST.folgaPonto)) return true; } return false; }
  var semLugar = [], perdidos = [];   /* os avisos saem UM por folha (agregados), não um por rótulo */
  /* o candidato com MENOS sobreposição (a contagem inteira de choques): só roda quando nenhum lugar livre existe */
  function menosSobreposto(it, hw, hh, dIni) {
    var best = null;
    for (var ring = 0; ring < K.aneis; ring++) {
      var d = dIni + ring * K.dPasso;
      for (var ai = 0; ai < it.anchors.length; ai++) {
        var an = it.anchors[ai];
        for (var di = 0; di < dirs.length; di++) {
          var u = dirs[di], cx = an[0] + u[0] * (hw + d), cy = an[1] + u[1] * (hh + d), box = [cx - hw, cy - hh, cx + hw, cy + hh], nOc = 0, j;
          for (j = 0; j < ocupados.length; j++) if (cruza(box, ocupados[j], K.folga)) nOc++;
          for (j = 0; j < obstaculos.length; j++) if (cruza(box, obstaculos[j], K.folga / 2)) nOc++;
          if (fora(box)) nOc += 3;
          var fb = nOc * 1000 + ring * K.pAnel + Math.sqrt((cx - an[0]) * (cx - an[0]) + (cy - an[1]) * (cy - an[1])) * K.pDist;
          if (!best || fb < best.custo) best = { custo: fb, box: box, cx: cx, cy: cy, an: an, ring: ring, livre: false, d: d };
        }
      }
    }
    return best;
  }
  pendentes.sort(function (a, b) { return a.prio - b.prio || (b.comprimento || 0) - (a.comprimento || 0); });
  var dirs = [[0, -1], [0, 1], [1, 0], [-1, 0], [1, -1], [-1, -1], [1, 1], [-1, 1]];
  pendentes.forEach(function (it) {
    /* it.linhas (opcional): o rótulo em várias linhas (nó crítico numa vista estreita); a caixa é a da linha mais larga e cresce na altura */
    var w = it.linhas ? Math.max.apply(null, it.linhas.map(function (l0) { return largTexto(l0, it.h); })) : largTexto(it.s, it.h), hb = it.h * K.caixaAlt + (it.linhas ? (it.linhas.length - 1) * it.h * K.entreLinhas : 0), hw, hh, r0 = 0;
    /* it.padX/padY: folga da MOLDURA que quem chama desenha em volta do texto (chamada em caixa): sem reservá-la, a moldura encostava no balão vizinho */
    if (it.balao) { var rb = Math.max(K.rBalaoMin, w / 2 + 0.8); hw = rb; hh = rb; } else if (it.rBox > 0) { hw = it.rBox; hh = it.rBox; } else { hw = w / 2 + (it.padX || 0); hh = hb / 2 + (it.padY || 0); }   /* R02: rBox = raio do círculo desenhado em volta do texto (balão de código) — a caixa reservada é o CÍRCULO, nunca só o texto */
    var melhor = null, dIni = it.d0 != null ? it.d0 : K.d0;
    for (var ring = 0; ring < K.aneis && !(melhor && melhor.livre && ring > melhor.ring + 1); ring++) {
      var d = dIni + ring * K.dPasso;
      for (var ai = 0; ai < it.anchors.length; ai++) {
        var an = it.anchors[ai], respira = poucosNoPonto(an);
        for (var di = 0; di < dirs.length; di++) {
          var u = dirs[di], cx = an[0] + u[0] * (hw + d), cy = an[1] + u[1] * (hh + d), box = [cx - hw, cy - hh, cx + hw, cy + hh];
          /* a colisão PARA NO 1º CHOQUE (revisão de 01/12/2026: contar todas as colisões de cada candidato deixou as pranchas lentas; a contagem só importa quando nenhum lugar é livre) */
          var ocupado = fora(box), j;
          for (j = 0; j < ocupados.length && !ocupado; j++) if (cruza(box, ocupados[j], K.folga)) ocupado = true;
          for (j = 0; j < obstaculos.length && !ocupado; j++) if (cruza(box, obstaculos[j], K.folga / 2)) ocupado = true;
          if (ocupado) continue;
          var cr = 0; for (j = 0; j < seg.length; j++) if (segNaCaixa(seg[j], box)) cr++;
          /* 27/12/2026 (caderno A3: "chamadas tracejadas que não chegam a lugar nenhum"): valia só para o rótulo do nó crítico; nos demais a chamada passava por baixo do balão vizinho, era interrompida
             (abaixo) e sobravam riscos de 1 mm soltos ao lado do texto. Vale para todos: a chamada que não cruza ninguém sai inteira */
          var crCh = it.evitaTexto === false ? 0 : chamadaSuja(it, an, box, d);
          /* GERAR PRANCHAS (18/10/2026): rótulo sobre TUBO ou sobre COTA só se não houver lugar limpo em nenhum anel —
             antes o custo de cruzar (pCruz) empatava com 2 anéis de afastamento e o texto ficava em cima da linha de cota */
          var custo = ring * K.pAnel + cr * K.pCruz * K.pCruzSujo + crCh * K.pCruz * K.pChamadaTexto + Math.sqrt((cx - an[0]) * (cx - an[0]) + (cy - an[1]) * (cy - an[1])) * K.pDist + ai * 0.5 + (respira && semRespiro(box, an) ? K.pAnel * DIST.aneisRespiro : 0);
          if (!melhor || custo < melhor.custo) melhor = { custo: custo, box: box, cx: cx, cy: cy, an: an, ring: ring, livre: cr === 0 && crCh === 0, d: d };
        }
      }
    }
    /* F5 (01/12/2026): sem lugar livre em nenhum anel o rótulo NÃO some: fica no candidato com MENOS sobreposição (depois o mais perto do tubo). Só aqui se conta. */
    if (!melhor) { melhor = menosSobreposto(it, hw, hh, dIni); if (melhor) semLugar.push("\"" + it.s + "\" (" + it.trecho + ")"); }
    if (!melhor) { perdidos.push("\"" + it.s + "\" (" + it.trecho + ")"); return; }
    melhor.box.an = melhor.an; ocupados.push(melhor.box); obstaculos.push(melhor.box);
    var tx = melhor.cx, tyb = melhor.box[1] + (it.balao ? (melhor.box[3] - melhor.box[1]) / 2 - it.h * K.caixaAlt / 2 : it.padY || 0) + it.h * K.base;
    if (it.rBox > 0 && !it.balao) tyb = melhor.cy + 0.37 * it.h;   /* texto centrado no círculo (o desenho do círculo usa y - 0,37 h) */
    if (it.balao) {
      var rb2 = (melhor.box[2] - melhor.box[0]) / 2;
      S.push({ tipo: "balao", x: melhor.cx, y: melhor.cy, r: rb2, camada: "HID-SIMBOLO", box: melhor.box, id: it.s, trecho: it.trecho, desenhado: true });
    }
    var tbox = it.balao ? [tx - w / 2, tyb - it.h * K.base, tx + w / 2, tyb - it.h * K.base + hb] : melhor.box;
    T.push({ s: it.s, x: tx, y: tyb, h: it.h, al: "C", camada: it.camada, tipo: it.tipo, trecho: it.trecho, pts: it.pts, box: tbox, sub: it.sub, rBox: it.rBox, an: it.rBox > 0 ? melhor.an : undefined, alvo: melhor.an, linhas: it.linhas, folhaDe: it.folhaDe });   /* sub/rBox: o balão de coluna da planta (nome / øDN no círculo) */
    if (melhor.d > (it.chamadaMin != null ? it.chamadaMin : K.chamadaMin) || it.balao) {
      /* chamada: do ponto do tubo até a borda mais próxima da caixa */
      var ex = Math.max(melhor.box[0], Math.min(melhor.an[0], melhor.box[2])), ey = Math.max(melhor.box[1], Math.min(melhor.an[1], melhor.box[3]));
      lideres.push([melhor.an[0], melhor.an[1], ex, ey]);
      L.push({ x1: melhor.an[0], y1: melhor.an[1], x2: ex, y2: ey, camada: "HID-COTA", tipo: "chamada", rot: it.tipo, trecho: it.trecho, pena: K.penas.chamada, _dono: melhor.box });
    }
  });
  /* ⚠ A CHAMADA PASSA POR TRÁS DO TEXTO (17/12/2026, caderno em A3): quando não há lugar limpo, a chamada do "PONTO MAIS DESFAVORÁVEL" ainda cruzava o
     "Pm 16,16 mca / Pju 16,76 mca" e o "VD +1,14" — o traço riscava as letras. Como o texto de fundo opaco da referência, a linha é interrompida onde passa
     por baixo de um texto (com K.mascara mm de folga); o pedaço que sobra continua ligando o ponto ao rótulo. */
  for (var iL = L.length - 1; iL >= 0; iL--) {
    var lc = L[iL]; if (!lc || lc.tipo !== "chamada" || !lc._dono) continue;
    var dono = lc._dono; delete lc._dono;
    var cortes = [];
    T.forEach(function (tx) {
      var b = tx.box; if (!b || b === dono || (b[0] >= dono[0] - 1e-6 && b[1] >= dono[1] - 1e-6 && b[2] <= dono[2] + 1e-6 && b[3] <= dono[3] + 1e-6)) return;   /* a fila de balões do mesmo nó: todos são o dono */
      var m = K.mascara, iv = trechoNaCaixa([lc.x1, lc.y1, lc.x2, lc.y2], [b[0] - m, b[1] - m, b[2] + m, b[3] + m]); if (iv) cortes.push(iv);
    });
    if (!cortes.length) continue;
    cortes.sort(function (a, b) { return a[0] - b[0]; });
    var livres = [], t0 = 0; cortes.forEach(function (cv) { if (cv[0] > t0) livres.push([t0, cv[0]]); t0 = Math.max(t0, cv[1]); }); if (t0 < 1) livres.push([t0, 1]);
    var cmp = Math.sqrt((lc.x2 - lc.x1) * (lc.x2 - lc.x1) + (lc.y2 - lc.y1) * (lc.y2 - lc.y1));
    /* o pedaço que não sai da peça e tem menos de 1,2 mm é um risco solto no papel: não sai (27/12/2026) */
    var pedacos = livres.filter(function (q) { return (q[1] - q[0]) * cmp > (q[0] > 0 ? 1.2 : 0.3); }).map(   // hid:ok mm de papel
      function (q) { var o = {}; for (var kk in lc) o[kk] = lc[kk]; o.x1 = lc.x1 + (lc.x2 - lc.x1) * q[0]; o.y1 = lc.y1 + (lc.y2 - lc.y1) * q[0]; o.x2 = lc.x1 + (lc.x2 - lc.x1) * q[1]; o.y2 = lc.y1 + (lc.y2 - lc.y1) * q[1]; o.mascarada = true; o.semSeta = q[0] > 0; return o; });   /* a seta encosta na peça: só o pedaço que sai dela leva a ponta (saía uma seta em cada pedaço, apontando para o nada) */
    Array.prototype.splice.apply(L, [iL, 1].concat(pedacos));
  }
  var lista = function (l) { return l.slice(0, 5).join(", ") + (l.length > 5 ? " e mais " + (l.length - 5) : ""); };   // hid:ok até 5 nomes no aviso
  if (semLugar.length) avisos.push(semLugar.length + (semLugar.length === 1 ? " rótulo ficou" : " rótulos ficaram") + " sem lugar livre (no melhor lugar possível): " + lista(semLugar) + ".");
  if (perdidos.length) avisos.push(perdidos.length + (perdidos.length === 1 ? " rótulo ficou" : " rótulos ficaram") + " sem lugar livre e de fora do desenho: " + lista(perdidos) + ".");
  }

  /* ------------------------------------------------------------ DISTRIBUIÇÃO dos rótulos do isométrico do cômodo
   * ⚠ POR QUE NÃO O afastar() (27/12/2026, HID-02 do banheiro): ele põe um rótulo por vez, na ordem de prioridade, e quem chega depois fica com o que sobrou. Em volta da
     AF-1 (tê + dois joelhos + registro em 6 mm de papel) os balões F3/F6/F5 e o "AF ø40" se amontoavam sem dizer de que peça eram, as chamadas passavam por baixo do vizinho
     e saíam cortadas (riscos soltos) e o "DC +0,50" caía em cima da bacia, porque a louça não era obstáculo.
     Aqui os lugares possíveis de cada rótulo são medidos antes e o conjunto é resolvido junto: chamada inteira, que não cruza texto nem outra chamada; caixa fora do tubo, da
     conexão e, se der, da louça. Várias ordens são tentadas, sempre as mesmas (a folha sai igual toda vez), e fica a de menor custo somado.
     o = { lim: {x0,y0,x1,y1}, louca: [[x1,y1,x2,y2]…] linhas de contexto que o texto só cobre em último caso }.
     Balões de peças no MESMO nó (tê + bucha + bucha encaixados: o ponto é um só) saem em fila, com UMA chamada: três chamadas para o mesmo ponto só se atropelavam.
     Recebe e preenche as MESMAS listas do afastar(); devolve os pendentes que não couberam (quem chama os entrega ao afastar(), que nunca deixa rótulo sumir). */
  var DIST = { dirs: 24, rPasso: 1.5, rMax: 46, folga: 0.7, ordens: 24, cel: 0.8, pTubo: 60, pLouca: 16, pChTubo: 2.2, pChPeca: 5, pDiag: 1.5, pAnc: 0.6, pPilha: 3, semLugar: 900, max: 90, maxCand: 360, mesmoNo: 1.4, folgaPonto: 1.8, aneisRespiro: 3, respiroAte: 4, pChCota: 14,
    recuo: 0.5 };   /* recuo: entre a ponta da chamada e a letra. ⚠ entra na caixa medida: fora dela, o texto alinhado passava 0,5 mm e "ES ø50" encostava no tubo (folha A0 dos isométricos) */
  function distribuir(pendentes, S, L, T, seg, o) {
    var lim = o && o.lim, grade = {}, C = DIST.cel, obst = S.map(function (q) { return q.box; }).filter(Boolean), i0;
    if (pendentes.length > DIST.max) return pendentes;
    /* a louça vira uma grade de células: a malha dela tem milhares de linhas, e testar linha a linha contra cada lugar possível custaria segundos */
    arr(o && o.louca).forEach(function (q) { var n = Math.max(1, Math.ceil(Math.max(Math.abs(q[2] - q[0]), Math.abs(q[3] - q[1])) / C * 2)); for (var i = 0; i <= n; i++) grade[Math.floor((q[0] + (q[2] - q[0]) * i / n) / C) + "," + Math.floor((q[1] + (q[3] - q[1]) * i / n) / C)] = 1; });
    function naLouca(b) { var n = 0, t = 0; for (var x = Math.floor(b[0] / C); x <= Math.floor(b[2] / C); x++) for (var y = Math.floor(b[1] / C); y <= Math.floor(b[3] / C); y++) { t++; if (grade[x + "," + y]) n++; } return t ? n / t : 0; }
    function cruzam(p, q) {
      function sd(a0, b0, c0, d0, x, y) { return (c0 - a0) * (y - b0) - (d0 - b0) * (x - a0); }
      return sd(p[0], p[1], p[2], p[3], q[0], q[1]) * sd(p[0], p[1], p[2], p[3], q[2], q[3]) < 0 && sd(q[0], q[1], q[2], q[3], p[0], p[1]) * sd(q[0], q[1], q[2], q[3], p[2], p[3]) < 0;
    }
    function infla(b, g) { return [b[0] - g, b[1] - g, b[2] + g, b[3] + g]; }
    /* os balões do mesmo nó viram um item só (na ordem do número) */
    var filas = [], blocos = [];
    pendentes.forEach(function (it) {
      if (it.tipo !== "codigo" || !(it.rBox > 0) || it.anchors.length !== 1) { blocos.push([it]); return; }
      var an = it.anchors[0], f = filas.filter(function (g) { var a0 = g[0].anchors[0]; return g.length < 5 && Math.sqrt((a0[0] - an[0]) * (a0[0] - an[0]) + (a0[1] - an[1]) * (a0[1] - an[1])) <= DIST.mesmoNo; })[0];
      if (f) f.push(it); else { f = [it]; filas.push(f); blocos.push(f); }
    });
    function numBalao(s0) { var m0 = String(s0).match(/\d+/); return m0 ? +m0[0] : 0; }   /* "E3 x2" é o item 3, não o 32 */
    filas.forEach(function (g) { g.sort(function (p, q) { return numBalao(p.s) - numBalao(q.s); }); });
    var duros = S.filter(function (q) { return q.tipo === "tag-coluna" && q.box; }).map(function (q) { return q.box; });   /* a chamada não passa por cima do balão da coluna */
    var cotasB = S.filter(function (q) { return q.cota && q.box; }).map(function (q) { return q.box; });
    var its = blocos.map(function (g) {
      var it = g[0], w = (it.linhas ? Math.max.apply(null, it.linhas.map(function (l0) { return largTexto(l0, it.h); })) : largTexto(it.s, it.h)) + 2 * DIST.recuo, hb = it.h * K.caixaAlt + (it.linhas ? (it.linhas.length - 1) * it.h * K.entreLinhas : 0), R = it.rBox > 0 ? Math.max.apply(null, g.map(function (q) { return q.rBox; })) : 0, SR = it.rBox > 0 ? g.reduce(function (s0, q) { return s0 + q.rBox; }, 0) : 0, cands = [], d0 = it.d0 != null ? it.d0 : K.d0, cMin = it.chamadaMin != null ? it.chamadaMin : K.chamadaMin;
      for (var r = d0; r <= DIST.rMax && cands.length < DIST.maxCand; r += DIST.rPasso) (g.length > 1 ? [0, 1] : [0]).forEach(function (pilha) { it.anchors.forEach(function (an, ai) {   // eslint-disable-line no-loop-func
        /* ⚠ A FILA DE BALÕES ENCOSTA PELO RAIO DE CADA UM (28/12/2026): com o raio do maior para todos, o balão menor ("E9" ao lado de "E3 x2") ficava solto no ar, como se não tivesse chamada */
        var hw = R ? (pilha ? R : SR) : w / 2, hh = R ? (pilha ? SR : R) : hb / 2;
        for (var k = 0; k < DIST.dirs; k++) {
          var ang = k / DIST.dirs * 2 * Math.PI, dx = Math.cos(ang), dy = Math.sin(ang), cx, cy, px = an[0] + dx * r, py = an[1] + dy * r;
          if (R) { var sx0 = dx < -0.01 ? -1 : 1, sy0 = dy < -0.01 ? -1 : 1, rE = g[(pilha ? sy0 : sx0) < 0 ? g.length - 1 : 0].rBox; cx = px + dx * rE + (pilha ? 0 : sx0 * (SR - rE)); cy = py + dy * rE + (pilha ? sy0 * (SR - rE) : 0); }   /* a chamada chega ao balão da ponta */
          else { cx = px + (Math.abs(dx) < 0.3 ? 0 : (dx > 0 ? hw : -hw)); cy = py + (Math.abs(dx) < 0.3 ? (dy > 0 ? hh : -hh) : 0); }   /* a chamada chega pela ponta do texto (ou pelo meio dele, quando vem de cima ou de baixo) */
          var b = [cx - hw, cy - hh, cx + hw, cy + hh];
          if (lim && (b[0] < lim.x0 || b[1] < lim.y0 || b[2] > lim.x1 || b[3] > lim.y1)) continue;
          var ruim = false, j; for (j = 0; j < obst.length && !ruim; j++) if (cruza(b, obst[j], K.folga / 2)) ruim = true;
          if (ruim) continue;
          var custo = r + ai * DIST.pAnc + (Math.abs(dx) < 0.05 || Math.abs(dy) < 0.05 ? 0 : DIST.pDiag) + (pilha ? DIST.pPilha : 0), nT = 0;
          for (j = 0; j < seg.length; j++) if (segNaCaixa(seg[j], b)) { nT++; break; }
          if (nT) continue;   /* em cima do tubo, nunca: quem só tem esse lugar vai para o afastar() */
          var com = r > cMin, ch = null;
          if (com) {
            ch = [an[0], an[1], px, py];
            for (j = 0; j < duros.length && !ruim; j++) if (segNaCaixa(ch, duros[j])) ruim = true;
            if (ruim) continue;
            for (j = 0; j < seg.length; j++) if (cruzam(ch, seg[j])) custo += DIST.pChTubo;
            for (j = 0; j < obst.length; j++) if (!(an[0] > obst[j][0] - 0.3 && an[0] < obst[j][2] + 0.3 && an[1] > obst[j][1] - 0.3 && an[1] < obst[j][3] + 0.3) && segNaCaixa(ch, obst[j])) custo += DIST.pChPeca;
            for (j = 0; j < cotasB.length; j++) if (!naCaixaP(an, cotasB[j]) && segNaCaixa(ch, cotasB[j])) custo += DIST.pChCota;   /* a chamada não risca a cota de altura */
          }
          cands.push({ c: custo, b: b, ch: ch, an: an, cx: cx, cy: cy, r: r, lado: R || Math.abs(dx) < 0.3 ? 0 : dx > 0 ? 1 : -1, pilha: pilha });
        }
      }); });
      cands.sort(function (p, q) { return p.c - q.c; }); cands = cands.slice(0, DIST.maxCand);
      cands.forEach(function (q) { var f = naLouca(q.b); if (f > 0) q.c += DIST.pLouca * (0.4 + f); }); cands.sort(function (p, q) { return p.c - q.c; });   /* a louça só é medida nos melhores: a grade custa mais que o resto */
      return { g: g, SR: SR, cands: cands };
    });
    function mesmoPonto(a0, b0) { return Math.abs(a0[0] - b0[0]) <= DIST.mesmoNo && Math.abs(a0[1] - b0[1]) <= DIST.mesmoNo; }
    function briga(p, q, respiro) {   /* dois rótulos não convivem: caixa sobre caixa, chamada sobre caixa, chamada cruzando chamada */
      /* os textos do MESMO ponto (altura, pressão, nó crítico do chuveiro) precisam de respiro: com a folga comum saíam colados, lendo como um só */
      if (cruza(p.b, q.b, respiro && mesmoPonto(p.an, q.an) ? DIST.folgaPonto : DIST.folga)) return true;
      if (p.ch && segNaCaixa(p.ch, infla(q.b, 0.4))) return true;
      if (q.ch && segNaCaixa(q.ch, infla(p.b, 0.4))) return true;
      return !!(p.ch && q.ch && cruzam(p.ch, q.ch));
    }
    function procura(i, pos, respiro) { var cs = its[i].cands; for (var j = 0; j < cs.length; j++) { var ok = true; for (var k = 0; k < pos.length && ok; k++) if (k !== i && pos[k] && briga(cs[j], pos[k], respiro)) ok = false; if (ok) return cs[j]; } return null; }
    function escolhe(i, pos) { return procura(i, pos, true) || procura(i, pos, false); }   /* o respiro primeiro; sem lugar com ele, a folga comum */
    function soma(pos) { return pos.reduce(function (s, q, i) { return s + (q ? q.c : DIST.semLugar); }, 0); }
    var sem = 7; function ale(n) { sem = (sem * 16807) % 2147483647; return sem % n; }   /* sorteio com semente fixa: a mesma folha sai sempre igual */
    function tenta(ordem) {
      var pos = its.map(function () { return null; }), v, antes; ordem.forEach(function (i) { pos[i] = escolhe(i, pos); });
      /* quem ficou sem lugar toma o de menor prejuízo e despeja quem estava nele, que procura outro (com teto de trocas: dois rótulos não ficam se empurrando para sempre) */
      var fila = ordem.filter(function (i) { return !pos[i]; }), troca = 0;
      while (fila.length && troca++ < 40) {
        var i = fila.shift(), e0 = escolhe(i, pos), cs = its[i].cands, best = null; if (e0) { pos[i] = e0; continue; }
        for (var j = 0; j < cs.length && j < 150; j++) { var quem = []; for (var k = 0; k < pos.length; k++) if (k !== i && pos[k] && briga(cs[j], pos[k])) quem.push(k); var cc = cs[j].c + quem.length * 14 + (troca > 1 ? ale(7) : 0); if (!best || cc < best.c) best = { c: cc, q: cs[j], quem: quem }; }
        if (!best) continue;
        best.quem.forEach(function (z) { pos[z] = null; fila.push(z); }); pos[i] = best.q;   // eslint-disable-line no-loop-func
      }
      for (v = 0; v < 3; v++) { antes = soma(pos); ordem.forEach(function (i) { var g = pos[i]; pos[i] = null; var e = escolhe(i, pos); pos[i] = e && (!g || e.c <= g.c) ? e : g; }); if (antes - soma(pos) < 1e-6) break; }   /* repassa: o lugar bom que um vizinho liberou */
      return { pos: pos, c: soma(pos) };
    }
    var ord = its.map(function (q, i) { return i; });
    /* a primeira ordem é a de quem tem menos escolha (o nó apertado) */
    ord.sort(function (p, q) { return (its[q].cands[0] ? its[q].cands[Math.min(5, its[q].cands.length - 1)].c : 1e9) - (its[p].cands[0] ? its[p].cands[Math.min(5, its[p].cands.length - 1)].c : 1e9) || p - q; });
    var melhor = tenta(ord);
    var piso = its.reduce(function (s, q) { return s + (q.cands[0] ? q.cands[0].c : DIST.semLugar); }, 0);   /* cada um no seu melhor lugar: menos que isto não existe */
    for (i0 = 0; i0 < DIST.ordens && its.length > 1 && melhor.c > piso * 1.08; i0++) { var od = ord.slice(); for (var a0 = od.length - 1; a0 > 0; a0--) { var b0 = ale(a0 + 1), t0 = od[a0]; od[a0] = od[b0]; od[b0] = t0; } var R1 = tenta(od); if (R1.c < melhor.c - 1e-6) melhor = R1; }
    var sobra = [];
    its.forEach(function (q, i) {
      var m = melhor.pos[i], n = q.g.length; if (!m) { sobra = sobra.concat(q.g); return; }
      var ac = -q.SR;
      q.g.forEach(function (it, j) {   /* na fila, o número cresce da esquerda para a direita e de cima para baixo */
        var rj = it.rBox || 0, off = n < 2 ? 0 : ac + rj, x = m.cx + (m.pilha ? 0 : off), y = m.cy + (m.pilha ? off : 0), bx = n < 2 ? m.b : [x - rj, y - rj, x + rj, y + rj]; ac += 2 * rj;
        if (!(it.rBox > 0)) bx.an = m.an;
        S.push({ tipo: "obst", x: x, y: y, r: 0, camada: "HID-SIMBOLO", box: bx, id: "rot-" + it.trecho + "-" + i, desenhado: true });
        T.push({ s: it.s, x: m.lado ? (m.lado > 0 ? bx[0] + DIST.recuo : bx[2] - DIST.recuo) : x, y: it.rBox > 0 ? y + 0.37 * it.h : bx[1] + it.h * K.base, h: it.h, al: m.lado > 0 ? "E" : m.lado < 0 ? "D" : "C", camada: it.camada, tipo: it.tipo, trecho: it.trecho, pts: it.pts, box: bx, sub: it.sub, rBox: it.rBox, an: it.rBox > 0 ? m.an : undefined, alvo: m.an, linhas: it.linhas, folhaDe: it.folhaDe, fixo: true });   /* fixo: o lugar já é o do conjunto resolvido; movido depois, a chamada dele ficava para trás */
      });
      if (m.ch) L.push({ x1: m.ch[0], y1: m.ch[1], x2: m.ch[2], y2: m.ch[3], camada: "HID-COTA", tipo: "chamada", rot: q.g[0].tipo, trecho: q.g[0].trecho, pena: K.penas.chamada, _dono: m.b });   /* _dono: se o afastar() ainda puser um texto por cima, a chamada passa por trás dele */
    });
    return sobra;
  }

  /* 13/11/2026: a COLUNA DE VENTILAÇÃO em vários pedaços (tubo + "terminal" até +3,50 m) não era interrompida — a quebra
     só olhava um trecho com a ponta de cima livre, e o de baixo tinha o terminal encostado. O isométrico do banheiro ficava
     com 0,5 m de altura de papel e caía para 100 mm/m, desenho pequeno no canto da A1. Os pedaços verticais de ventilação
     no mesmo prumo, emendados, viram UM trecho (o de baixo, estendido até o topo) para a quebra decidir sobre a coluna. */
  function colunaVentUnica(tr) {
    var tol = K.tolNo_m, usados = {}, out = [];
    function vv(t) { return t && t.sistema === "ventilacao" && t.vertical; }
    function lo(t) { return t.p1.y <= t.p2.y ? t.p1 : t.p2; }
    function hi(t) { return t.p1.y <= t.p2.y ? t.p2 : t.p1; }
    tr.forEach(function (t, i) {
      if (usados[i]) return;
      if (!vv(t)) { out.push(t); return; }
      var a = lo(t), b = hi(t), achou = true;
      while (achou) {
        achou = false;
        for (var j = 0; j < tr.length; j++) {
          if (j === i || usados[j] || !vv(tr[j])) continue;
          var u = tr[j];
          if (Math.abs(u.p1.x - a.x) > tol || Math.abs(u.p1.z - a.z) > tol) continue;
          if (dist3(lo(u), b) <= tol) { b = hi(u); usados[j] = 1; achou = true; }
          else if (dist3(hi(u), a) <= tol) { a = lo(u); usados[j] = 1; achou = true; }
        }
      }
      if (a === lo(t) && b === hi(t)) { out.push(t); return; }
      var c = {}; for (var k in t) if (Object.prototype.hasOwnProperty.call(t, k)) c[k] = t[k];
      c.p1 = a; c.p2 = b; out.push(c);
    });
    return out;
  }
  /* ------------------------------------------------------------ desenhar um grupo */
  /* GERAR PRANCHAS (18/10/2026): o ventilador que sobe 3 m até a cobertura achatava o isométrico do banheiro (o fator era
     escolhido pela altura dele). A coluna de ventilação com a ponta de cima LIVRE sai INTERROMPIDA (símbolo de quebra);
     a cota mostra o comprimento REAL (t.quebra). */
  function comQuebra(g) {
    var tr = colunaVentUnica(g.trechos), out = tr.map(function (t) {
      if (t.sistema !== "ventilacao" || !t.vertical) return t;
      var L = Math.abs(t.p2.y - t.p1.y); if (!(L > K.quebraMin_m)) return t;
      var alto = t.p2.y > t.p1.y ? "p2" : "p1", baixo = alto === "p2" ? "p1" : "p2", pa = t[alto];
      var livre = !tr.some(function (u) { return u !== t && (dist3(u.p1, pa) <= K.tolNo_m || dist3(u.p2, pa) <= K.tolNo_m); });
      if (!livre) return t;
      var c = {}; for (var k in t) if (Object.prototype.hasOwnProperty.call(t, k)) c[k] = t[k];
      c[alto] = { x: pa.x, y: t[baixo].y + K.quebraDesenho_m * (pa.y > t[baixo].y ? 1 : -1), z: pa.z };
      c.quebra = L;
      return c;
    });
    return { nome: g.nome, trechos: out };
  }
  function desenhar(sis, g, gi, rede, ix, colunas, pavs, opcoes, avisosGlobais) {
    var avisos = [];
    g = comQuebra(g);
    var ids = {}; g.trechos.forEach(function (t) { ids[t.id] = 1; });
    var pontos = [];   /* extremos para o ajuste de escala */
    g.trechos.forEach(function (t) { pontos.push(t.p1, t.p2); });
    var area = opcoes.area && opcoes.area.w > 0 && opcoes.area.h > 0 ? opcoes.area : null;
    var fatores = opcoes.mmPorM > 0 ? [opcoes.mmPorM] : (area ? K.fatores : [K.fatorPadrao]);
    var d = null, tentativa;
    for (tentativa = 0; tentativa < fatores.length; tentativa++) {
      var k = fatores[tentativa];
      /* só tenta o fator se a geometria pura cabe (senão pula direto para o menor) */
      if (area) {
        var pp = pontos.map(function (p) { return proj(p, k); }), xs = pp.map(function (p) { return p[0]; }), ys = pp.map(function (p) { return p[1]; });
        var gw = Math.max.apply(null, xs) - Math.min.apply(null, xs) + 2 * K.margem, gh = Math.max.apply(null, ys) - Math.min.apply(null, ys) + 2 * K.margem;
        if ((gw > area.w || gh > area.h) && tentativa < fatores.length - 1) continue;
      }
      d = montar(sis, g, gi, rede, ix, colunas, pavs, opcoes, k);
      if (!area || (d.w <= area.w && d.h <= area.h)) { d.coube = true; break; }
      d.coube = false;
    }
    if (d && !d.coube) d.avisos.push("O isométrico não coube na área da folha nem no menor fator (" + d.mmPorM + " mm/m): dividir por ambiente (opcoes.ambientes).");
    return d;
  }

  /* o registro em "gravata": dois triângulos opostos pelo vértice, no eixo do tubo. Devolve o centro no papel */
  function gravata(a, k, L, S) {
    var c = proj(a.centro, k), pa = proj(a.a, k), pb = proj(a.b, k), dx = pb[0] - pa[0], dy = pb[1] - pa[1], Ld = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / Ld, uy = dy / Ld, nx = -uy, ny = ux;
    var h = K.regC / 2, w = K.regL;
    var A = [c[0] - ux * h + nx * w, c[1] - uy * h + ny * w], B = [c[0] - ux * h - nx * w, c[1] - uy * h - ny * w], C = [c[0] + ux * h + nx * w, c[1] + uy * h + ny * w], D = [c[0] + ux * h - nx * w, c[1] + uy * h - ny * w];
    [[A, B], [B, C], [C, D], [D, A]].forEach(function (s2) { L.push({ x1: s2[0][0], y1: s2[0][1], x2: s2[1][0], y2: s2[1][1], camada: "HID-SIMBOLO", tipo: "registro", trecho: a.id, pena: K.penas.simbolo }); });
    var r = Math.max(h, w);
    S.push({ tipo: "registro", x: c[0], y: c[1], r: r, camada: "HID-SIMBOLO", box: [c[0] - r, c[1] - r, c[0] + r, c[1] + r], id: a.id, desenhado: true });
    return c;
  }
  /* a origem do desenho no canto, com a margem. Devolve { w, h } */
  function enquadrar(L, S, T) {
    var xs = [], ys = [];
    L.forEach(function (l) { xs.push(l.x1, l.x2); ys.push(l.y1, l.y2); });
    S.forEach(function (s) { xs.push(s.box[0], s.box[2]); ys.push(s.box[1], s.box[3]); });
    T.forEach(function (t) { xs.push(t.box[0], t.box[2]); ys.push(t.box[1], t.box[3]); });
    var x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), dx0 = K.margem - x0, dy0 = K.margem - y0;
    L.forEach(function (l) { l.x1 += dx0; l.x2 += dx0; l.y1 += dy0; l.y2 += dy0; });
    S.forEach(function (s) { s.x += dx0; s.y += dy0; s.box = [s.box[0] + dx0, s.box[1] + dy0, s.box[2] + dx0, s.box[3] + dy0]; if (s.pts) s.pts = s.pts.map(function (p) { return [p[0] + dx0, p[1] + dy0]; }); });
    /* ⚠ o ponto que o rótulo aponta anda junto (27/12/2026): só o texto era deslocado, e o posicionador do fim da folha puxava o balão "TV-3 ø100" para 45 mm do tubo dele */
    T.forEach(function (t) { t.x += dx0; t.y += dy0; ["an", "alvo"].forEach(function (kk) { if (t[kk]) t[kk] = [t[kk][0] + dx0, t[kk][1] + dy0]; }); t.box = [t.box[0] + dx0, t.box[1] + dy0, t.box[2] + dx0, t.box[3] + dy0]; });
    return { w: r2(Math.max.apply(null, xs) + dx0 + K.margem), h: r2(Math.max.apply(null, ys) + dy0 + K.margem) };
  }
  function montar(sis, g, gi, rede, ix, colunas, pavs, opcoes, k) {
    var sg = SIGLA_SISTEMA[sis] || "XX", avisos = [], L = [], T = [], S = [], pendentes = [];
    var ids = {}; g.trechos.forEach(function (t) { ids[t.id] = 1; });
    function camadaTubo(t) { return "HID-" + (SIGLA_SISTEMA[t.sistema] || sg) + "-TUBO"; }
    function pena(t) { return K.penas[SIGLA_SISTEMA[t.sistema] || sg] || K.penas.AF; }
    function infoDe(t) { return ix[t.sistema] ? ix[t.sistema][t.id] : null; }

    /* 1) tubos */
    var seg = [], P = {};
    g.trechos.forEach(function (t) {
      var a = proj(t.p1, k), b = proj(t.p2, k);
      P[t.id] = { a: a, b: b, t: t };
      L.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1], camada: camadaTubo(t), tipo: "tubo", trecho: t.id, pena: pena(t), sistema: t.sistema });
      seg.push([a[0], a[1], b[0], b[1]]);
    });

    /* o símbolo de quebra (dois traços em "Z") no meio da ventilação interrompida */
    g.trechos.forEach(function (t) {
      if (!t.quebra) return;
      var pr = P[t.id], mx = (pr.a[0] + pr.b[0]) / 2, my = (pr.a[1] + pr.b[1]) / 2, q = K.quebraTam;
      L.push({ x1: mx - q, y1: my + q * 0.4, x2: mx + q, y2: my - q * 0.4, camada: "HID-SIMBOLO", tipo: "quebra", trecho: t.id, pena: K.penas.simbolo });
      L.push({ x1: mx - q, y1: my + q * 0.4 + q * 0.6, x2: mx + q, y2: my - q * 0.4 + q * 0.6, camada: "HID-SIMBOLO", tipo: "quebra", trecho: t.id, pena: K.penas.simbolo });
    });
    /* 2) símbolos: conexões, registros, pontos, peças */
    arr(rede.conexoes).forEach(function (c) {
      if (!arr(c.ramos).some(function (id) { return ids[id]; })) return;
      var tr = null; c.ramos.forEach(function (id) { if (ids[id] && !tr) tr = P[id].t; });
      if (!tr || (tr.sistema !== sis && !(sis === "esgoto" && tr.sistema === "ventilacao"))) return;
      var p = proj(c, k), tipo = c.tipo === "te" ? "te" : (/^joelho/.test(c.tipo) ? "joelho" : (c.tipo === "reducao" ? "reducao" : (c.tipo === "curva_transposicao" ? "transposicao" : "conexao")));   /* 15/11/2026: a curva de transposição tem símbolo próprio (arco sobre o tubo) */
      if (tipo === "reducao" || tipo === "conexao") return;
      var r = tipo === "te" ? K.rTe : K.rJoelho;
      S.push({ tipo: tipo, x: p[0], y: p[1], r: r, camada: "HID-SIMBOLO", box: [p[0] - r, p[1] - r, p[0] + r, p[1] + r], id: c.id });
    });
    arr(rede.acessorios).forEach(function (a) {
      if (!(ids[a.trecho] || ids[a.novoId])) return;
      var c = gravata(a, k, L, S);
      var sigla = SIGLA_ACESSORIO[a.acessorio] || "RG";
      pendentes.push({ s: sigla + " DN " + a.dn, h: K.hPeq, tipo: "registro", camada: "HID-TEXTO", trecho: a.id, anchors: [c], prio: 1 });
    });
    var jaLig = {}, quebrados = {};
    g.trechos.forEach(function (t) { if (t.quebra) { var yd = Math.max(t.p1.y, t.p2.y); quebrados[t.id] = { yDesenho: yd, yReal: Math.min(t.p1.y, t.p2.y) + t.quebra }; } });
    arr(rede.ligacoes).forEach(function (l) {
      if (!ids[l.trecho]) return;
      if (jaLig[l.alvo] || l.tipo === "acessorio") return;   /* a peça (caixa sifonada) recebe vários trechos: um símbolo e um rótulo só */
      jaLig[l.alvo] = 1;
      /* 13/11/2026: a peça na ponta de uma ventilação INTERROMPIDA (o terminal a +3,50 m) ia para a altura real e esticava o
         desenho (isométrico pequeno no canto da A1): vai para a ponta desenhada; a altura escrita continua a real */
      var tq = quebrados[l.trecho], lp = l;
      if (tq && Math.abs(l.y - tq.yReal) < 0.05) lp = { x: l.x, y: tq.yDesenho, z: l.z };
      var p = proj(lp, k), alt = alturaPiso(l.y, pavs), nome = l.famInst || l.alvo;
      /* GERAR PRANCHAS: o nome do ponto na folha é a SIGLA do aparelho (BS, LV, CH…) e o da peça é o rótulo do padrão ("CS 100x100x50mm"), nunca o id interno */
      var nm2 = l.tipo === "peca" ? (typeof opcoes.nomePeca === "function" ? opcoes.nomePeca(l.alvo) : null) : (typeof opcoes.nomeAparelho === "function" ? opcoes.nomeAparelho(l.famInst) : null);
      if (nm2) nome = nm2;
      /* nunca o id interno na folha ("ambbac-ve-terminal"): sem nome do padrão, o rótulo pelo que a peça é */
      else if (/terminal/i.test(String(l.alvo || ""))) nome = "TV (terminal de ventilação)";
      else if (l.tipo === "peca" && /[-_]/.test(String(nome))) nome = "Peça";
      else if (l.tipo !== "peca" && /[-_]/.test(String(nome))) nome = "";   /* aparelho sem sigla: só a altura (nunca o id interno do modelo) */
      if (l.tipo === "peca") {
        var q = K.caixaL / 2;
        S.push({ tipo: "caixa", x: p[0], y: p[1], r: q, camada: "HID-SIMBOLO", box: [p[0] - q, p[1] - q, p[0] + q, p[1] + q], id: l.alvo });
        pendentes.push({ s: nome + "  " + sinal(alt, 2) + " m", h: K.hPeq, tipo: "altura", camada: "HID-TEXTO", trecho: l.trecho, anchors: [p], prio: 0 });
      } else {
        S.push({ tipo: "ponto", x: p[0], y: p[1], r: K.rPonto, camada: "HID-SIMBOLO", box: [p[0] - K.rPonto, p[1] - K.rPonto, p[0] + K.rPonto, p[1] + K.rPonto], id: l.alvo });
        pendentes.push({ s: (nome ? nome + "  " : "") + sinal(alt, 2) + " m", h: K.hPeq, tipo: "altura", camada: "HID-TEXTO", trecho: l.trecho, anchors: [p], prio: 0 });
      }
    });

    /* 3) sentido de escoamento (esgoto e ventilação não; só o esgoto) */
    if (sis === "esgoto") g.trechos.forEach(function (t) {
      if (t.sistema !== "esgoto") return;
      var pr = P[t.id], dx = pr.b[0] - pr.a[0], dy = pr.b[1] - pr.a[1], Ld = Math.sqrt(dx * dx + dy * dy);
      if (Ld < 2 * K.arrComp || !setaPermitida(t, S, pr.a[0] + dx * K.arrPos, pr.a[1] + dy * K.arrPos)) return;
      var ux = dx / Ld, uy = dy / Ld, cx = pr.a[0] + dx * K.arrPos, cy = pr.a[1] + dy * K.arrPos, tx = cx + ux * K.arrComp / 2, ty = cy + uy * K.arrComp / 2, bx = cx - ux * K.arrComp / 2, by = cy - uy * K.arrComp / 2;
      var nx = -uy * K.arrLarg, ny = ux * K.arrLarg;
      S.push({ tipo: "seta", x: cx, y: cy, r: K.arrComp / 2, ang: Math.atan2(dy, dx), camada: "HID-SIMBOLO", pts: [[tx, ty], [bx + nx, by + ny], [bx - nx, by - ny]], id: t.id, box: [cx - K.arrComp / 2, cy - K.arrComp / 2, cx + K.arrComp / 2, cy + K.arrComp / 2], naLinha: true });
    });

    /* 4) rótulos de DN e cotas por trecho */
    var cx0 = 0, cy0 = 0;
    pontos_(g.trechos).forEach(function (p) { var q = proj(p, k); cx0 += q[0]; cy0 += q[1]; });
    var npt = pontos_(g.trechos).length; cx0 /= npt; cy0 /= npt;
    g.trechos.forEach(function (t) {
      var pr = P[t.id], inf = infoDe(t), partes = [];
      var dn = inf && inf.dn != null ? inf.dn : null;
      /* ⚠ revisão F7 A4: trecho sem DN calculado (ou pendente) NUNCA sai como DN limpo — o
         cabeçalho promete "(sem cálculo)" e a nota da prancha diz que os DN são os do cálculo */
      var semCalc = dn == null || (inf && inf.status === "pendente");
      /* F8 (28/10/2026): o trecho com DN definido mostra SÓ o DN; só sem DN nenhum sai "DN a confirmar". Nunca "(sem cálculo)" no desenho do cliente. */
      if (dn == null) { dn = t.dn; avisos.push("Trecho " + t.id + ": sem resultado de cálculo; DN do modelo no desenho" + (dn == null ? " (DN a confirmar)." : ".")); }
      partes.push(dn == null ? "DN a confirmar" : "DN " + dn);
      void semCalc;
      if (t.sistema === "agua_fria" && inf && inf.vazao_ls != null) partes.push(br(inf.vazao_ls, 2) + " L/s");
      /* revisão F7 M7: declividade abaixo da mínima não vira instrução — o rótulo mostra a mínima */
      if (t.sistema === "esgoto" && !t.vertical && inf && inf.declividade_pct != null) {
        if (abaixoDaMinima(inf)) partes.push("i ≥ " + br(inf.declividadeMin_pct, 1) + "% (modelo " + br(inf.declividade_pct, 1) + "%: corrigir)");
        else partes.push("i=" + br(inf.declividade_pct, 1) + "%");
      }
      if (inf && inf.dnModelo != null && inf.dn != null && inf.dn !== inf.dnModelo) avisos.push("Trecho " + t.id + ": DN calculado " + inf.dn + " difere do DN do modelo " + inf.dnModelo + " (desenhado o calculado).");
      var anchors = K.ancoras.map(function (f) { return [pr.a[0] + (pr.b[0] - pr.a[0]) * f, pr.a[1] + (pr.b[1] - pr.a[1]) * f]; });
      pendentes.push({ s: partes.join("  "), h: K.h, tipo: "dn", camada: "HID-TEXTO", trecho: t.id, anchors: anchors, prio: 3, comprimento: dist3(t.p1, t.p2), semCalculo: semCalc });
      /* cota do comprimento (cm) */
      var Lm = t.quebra || dist3(t.p1, t.p2);
      if (opcoes.cotas !== false && Lm >= K.cotaMin) {
        var dx = pr.b[0] - pr.a[0], dy = pr.b[1] - pr.a[1], Ld = Math.sqrt(dx * dx + dy * dy);
        if (Ld > 1e-6) {
          var ux = dx / Ld, uy = dy / Ld, nx = -uy, ny = ux;
          /* lado da cota: o que tem menos tubo perto; empate = para fora do desenho */
          function contaLado(sgn) {
            var mx = (pr.a[0] + pr.b[0]) * K.meio + nx * sgn * K.cotaOff, my = (pr.a[1] + pr.b[1]) * K.meio + ny * sgn * K.cotaOff, bx = [mx - Ld / 2, my - Ld / 2, mx + Ld / 2, my + Ld / 2], c = 0;
            seg.forEach(function (s2) { if (segNaCaixa(s2, bx)) c++; });
            var fora = (mx - cx0) * nx * sgn + (my - cy0) * ny * sgn;
            return c * 1000 - fora;
          }
          var sd = contaLado(1) <= contaLado(-1) ? 1 : -1, off = K.cotaOff * sd;
          var a2 = [pr.a[0] + nx * off, pr.a[1] + ny * off], b2 = [pr.b[0] + nx * off, pr.b[1] + ny * off];
          /* ⚠ 28/12/2026 (A3, esgoto de um banheiro): o tubo de ventilação corre junto do de esgoto e as duas cotas saíam uma por cima da outra ("40" e "43" numa linha dupla). A nova vai um passo para fora. */
          var vezes = 0;
          function sobreOutra() {
            return L.some(function (q) {
              if (q.tipo !== "cota") return false;
              var dqx = q.x2 - q.x1, dqy = q.y2 - q.y1, lq = Math.sqrt(dqx * dqx + dqy * dqy) || 1, vx = dqx / lq, vy = dqy / lq;
              if (Math.abs(vx * uy - vy * ux) > K.cotaParalela) return false;
              var mx = (a2[0] + b2[0]) * K.meio - q.x1, my = (a2[1] + b2[1]) * K.meio - q.y1, ao = mx * vx + my * vy;
              return Math.abs(mx * vy - my * vx) < K.cotaJunta && ao > -Ld * K.meio && ao < lq + Ld * K.meio;
            });
          }
          while (vezes++ < 2 && sobreOutra()) { off += K.cotaPasso * sd; a2 = [pr.a[0] + nx * off, pr.a[1] + ny * off]; b2 = [pr.b[0] + nx * off, pr.b[1] + ny * off]; }   // hid:ok dois passos bastam: ventilação e esgoto
          L.push({ x1: a2[0], y1: a2[1], x2: b2[0], y2: b2[1], camada: "HID-COTA", tipo: "cota", trecho: t.id, pena: K.penas.cota });
          [[pr.a, a2], [pr.b, b2]].forEach(function (e) {
            var ex = e[1][0] - e[0][0], ey = e[1][1] - e[0][1], el = Math.sqrt(ex * ex + ey * ey) || 1;
            L.push({ x1: e[0][0] + ex / el * K.cotaExt, y1: e[0][1] + ey / el * K.cotaExt, x2: e[1][0] + ex / el * K.cotaExt, y2: e[1][1] + ey / el * K.cotaExt, camada: "HID-COTA", tipo: "cota-ext", trecho: t.id, pena: K.penas.cota });
            seg.push([e[0][0] + ex / el * K.cotaExt, e[0][1] + ey / el * K.cotaExt, e[1][0] + ex / el * K.cotaExt, e[1][1] + ey / el * K.cotaExt]);   /* a linha de chamada da cota também é obstáculo do rótulo */
          });
          [a2, b2].forEach(function (e) {
            /* traço oblíquo (padrão RA de cota) */
            var tx = (ux + nx) / Math.SQRT2, ty = (uy + ny) / Math.SQRT2;
            L.push({ x1: e[0] - tx * K.cotaTique, y1: e[1] - ty * K.cotaTique, x2: e[0] + tx * K.cotaTique, y2: e[1] + ty * K.cotaTique, camada: "HID-COTA", tipo: "cota-tique", trecho: t.id, pena: K.penas.simbolo });
          });
          var ancC = K.ancorasCurtas.map(function (f) { return [a2[0] + (b2[0] - a2[0]) * f, a2[1] + (b2[1] - a2[1]) * f]; });
          pendentes.push({ s: String(Math.round(Lm * 100)), h: K.hPeq, tipo: "cota", camada: "HID-COTA", trecho: t.id, anchors: ancC, prio: 4, d0: K.d0Cota });
          seg.push([a2[0], a2[1], b2[0], b2[1]]);
        }
      }
    });

    /* 5) balões: coluna de AF e tubo de queda */
    var jaBalao = {};
    g.trechos.forEach(function (t) {
      var nome = null, ref = null;
      if (t.sistema === "agua_fria" && colunas[t.id]) { nome = colunas[t.id].nome; ref = nome; }
      else if (t.sistema === "esgoto" && ix.tq[t.id]) { nome = ix.tq[t.id]; ref = nome; }
      if (!nome || jaBalao[ref]) return;
      /* o balão vai no trecho mais longo da cadeia */
      var melhor = t; g.trechos.forEach(function (u) { var mesmo = (u.sistema === "agua_fria" && colunas[u.id] && colunas[u.id].nome === nome) || (u.sistema === "esgoto" && ix.tq[u.id] === nome); if (mesmo && dist3(u.p1, u.p2) > dist3(melhor.p1, melhor.p2)) melhor = u; });
      jaBalao[ref] = 1;
      var pr = P[melhor.id], an = K.ancorasCurtas.map(function (f) { return [pr.a[0] + (pr.b[0] - pr.a[0]) * f, pr.a[1] + (pr.b[1] - pr.a[1]) * f]; });
      pendentes.push({ s: nome, h: K.h, tipo: nome.charAt(0) === "T" ? "tq" : "coluna", camada: "HID-TEXTO", trecho: melhor.id, anchors: an, prio: 2, balao: true, d0: 2.5 });
    });

    /* 6) AFASTAMENTO dos rótulos */
    afastar(pendentes, S, L, T, seg, avisos);

    /* 7) enquadrar: origem no canto, margem */
    var m0 = enquadrar(L, S, T), w = m0.w, h = m0.h;
    var caixas = T.map(function (t) { return { s: t.s, p: [[t.box[0], t.box[1]], [t.box[2], t.box[1]], [t.box[2], t.box[3]], [t.box[0], t.box[3]]] }; });
    var titulo = "ISOMÉTRICO - " + (NOME_SISTEMA[sis] || sis) + (g.nome ? " - " + g.nome.toUpperCase() : "");
    return { id: "iso-" + sg.toLowerCase() + "-" + (gi + 1), titulo: titulo, sistema: sis, grupo: g.nome, escalaTexto: "SEM ESCALA", mmPorM: k, w: r2(w), h: r2(h),
             linhas: L, textos: T, simbolos: S, caixas: caixas, avisos: avisos, trechos: g.trechos.map(function (t) { return t.id; }), coube: true };
  }
  function pontos_(trs) { var o = []; trs.forEach(function (t) { o.push(t.p1, t.p2); }); return o; }
  
  /* hid:fisica-fim */
  /* hid:fisica-inicio — diagramação (geometria de desenho em mm, índices de caixa/ponto): nenhum valor de norma; DN, vazão e declividade vêm sempre do RESULTADO */
  /* ------------------------------------------------------------ verificação */
  /* devolve { ok, semDN, sobrepostos, invalidos }: o que reprova a emissão */
  function verificar(d) {
    var semDN = [], sob = [], inv = [], i, j;
    arr(d.trechosRotulados || d.trechos).forEach(function (id) {   /* no isométrico geral o rótulo é um por corrida: a lista dos que têm de ter DN vem no desenho */
      if (!arr(d.textos).some(function (t) { return t.trecho === id && t.tipo === "dn" && /(^|  )DN \d/.test(t.s); })) semDN.push(id);
    });
    var T = arr(d.textos);
    for (i = 0; i < T.length; i++) for (j = i + 1; j < T.length; j++) if (cruza(T[i].box, T[j].box, -K.tolSobre)) sob.push([T[i].s, T[j].s]);
    arr(d.simbolos).forEach(function (s) {
      T.forEach(function (t) { if (s.tipo === "balao" && s.id === t.s && s.trecho === t.trecho) return; if (s.naLinha) return; if (cruza(t.box, s.box, -K.tolSobre)) sob.push([t.s, "símbolo " + s.tipo]); });
    });
    if (/NaN|undefined|Infinity/.test(JSON.stringify([d.linhas, d.textos, d.simbolos, d.w, d.h]))) inv.push("valor inválido (NaN/undefined/Infinity) nas primitivas");
    return { ok: !semDN.length && !sob.length && !inv.length, semDN: semDN, sobrepostos: sob, invalidos: inv };
  }

  /* hid:fisica-fim */
  var HidIsometrico = { VERSAO: 1, colunasAF: colunasAF, K: K, gerar: gerar, agrupar: agrupar, corridas: corridas, verificar: verificar, afastar: afastar, distribuir: distribuir, DIST: DIST, proj: proj, setaLivre: setaLivre, setaPermitida: setaPermitida, largTexto: largTexto, indicesResultado: indicesResultado,
                        SIGLA_SISTEMA: SIGLA_SISTEMA, NOME_SISTEMA: NOME_SISTEMA };
  global.HidIsometrico = HidIsometrico;
  if (typeof module !== "undefined" && module.exports) module.exports = HidIsometrico;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
