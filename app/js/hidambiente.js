/* =====================================================================
 * hidambiente.js — PROJETO INTELIGENTE: "LIGAR AMBIENTE" (frente 17/10/2026). Motor PURO, ES5, Node-testável.
 *
 * Pedido do Rogério: "Se tiver ralo sifonado, ele pega da pia, do chuveiro, conecta tudo nessa caixa sifonada, cria a
 * coluna de ventilação e manda tudo para a rede primária no tubo de 100".
 *
 *   HidAmbiente.ligar({ estado, avaliarFam, ops, famInst | ambiente, parametros? })
 *     → { ok, ambiente{ id, aparelhos[], piso, terreo, origemPiso }, ops[] (o LOTE: tira as esperas provisórias dos kits e o
 *         ambiente anterior; põe caixa sifonada, traçado e ventilação), avisos[], pendencias[], decisoes[], rota{…},
 *         caixaSifonada{…}, ventilacao{…}, normas[] }
 *
 * COMO LIGA (um ambiente = os aparelhos do mesmo cômodo):
 *  1. o cômodo: o AMBIENTE do BIM que contém o aparelho; sem ambiente, os aparelhos do mesmo piso a até raioAmbiente;
 *  2. CAIXA SIFONADA no melhor ponto (se o ambiente não tem): grade no piso, fora das louças, da porta e do ralo do box,
 *     afastada das paredes; custo = soma dos ramais que chegam (lavatório, ralo, tanque) + o caminho até o ramal da bacia;
 *     penalidade se ela fica mais longe da bacia que a distância máxima do desconector ao ponto ventilado (NBR 8160,
 *     es.ventilacao.distancia_maxima) — é ali, no ramal da bacia, que a ventilação entra. Corpo pela es.caixa_sifonada.dn;
 *  3. o TRAÇADO (água fria + esgoto) é o do HidRota (o mesmo motor testado do "Traçar automaticamente"): bacia direto ao
 *     destino, lavatório/ralo na caixa, caixa no ramal, junções a 45°, declividade da tabela; a válvula de descarga tem
 *     ramal exclusivo (kit) e fica fora do ramal do banheiro; o chuveiro entra pela espera lateral do kit;
 *  4. DESTINO do esgoto: o tubo de queda que existe perto; no térreo sem TQ, um PONTO DE ESPERA do ramal DN 100 fora do
 *     ambiente, do lado do limite da obra mais perto (a "linha da rede" liga depois). Água fria: a coluna que existe ou
 *     uma espera que desce do forro/laje (ponto do barrilete);
 *  5. VENTILAÇÃO: o tubo ventilador nasce NO ramal da bacia (NBR 8160, 4.3.11: no térreo, DN 100 ligado ao ramal de
 *     descarga da bacia), no ponto que deixa cada desconector (bacia e caixa sifonada) dentro da distância máxima
 *     (es.ventilacao.distancia_maxima pelo DN do ramal dele), e sobe embutido na parede mais perto até acima da
 *     cobertura (es8160.terminal_ventilacao). Sem cobertura no modelo: para no teto, com pendência.
 *
 * Tudo vai num LOTE (um Ctrl+Z desfaz); as ops levam `amb` (o ambiente) e `ambParte`, para o "religar" trocar só o que é
 * dele. ⚠ Nenhum número de norma aqui (test-hid-sem-numero-magico): distâncias, DN, declividade, terminal e o DN 100
 * do térreo vêm do HidNormas; os "hid:ok" são geometria de desenho/busca, trocáveis em parametros.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function BE() { return dep("BimEdit", "./bimedit.js"); }
  function HR() { return dep("HidRota", "./hidrota.js"); }
  /* FRENTE H4 (21/10/2026) — 2+ APARELHOS IGUAIS indo ao MESMO destino pelo ramal (2 cubas/pias → caixa de gordura; 2 tanques
     → espera da área de serviço). Com o destino logo atrás do 1º ponto, o ramal do outro chegava ao destino por baixo do 1º e o
     1º, sem trecho reto para a junção de 45°, dava a volta (ia 30 cm para o lado errado e voltava com duas curvas) ou ficava
     SEM TUBO (o 2º não entra no destino: uma entrada por ambiente). O ponto de referência do destino vai para ALÉM do ponto da
     ponta, do lado de p0, à distância de uma junção de 45° do HidRota dos dois lados (2 × (perna do desvio + 2 × distância
     mínima entre nós)): o ramal do mais a montante passa sob os outros, que entram nele com junção de 45° antes do destino.
     cs = os pontos de esgoto; p0 = a referência de antes (o 1º ponto). Um ponto só: p0 sem mudança. */
  function alemDaPonta(cs, p0, par) {
    if (!p0 || arr(cs).length < 2 || !HR() || !HR().GEO) return p0;
    var Gr = HR().GEO, cF = cs.slice().sort(function (a, b) { return d2(b, p0) - d2(a, p0); })[0], Lp = d2(cF, p0);
    if (!(Lp > EPS)) return p0;
    var u = { x: (p0.x - cF.x) / Lp, z: (p0.z - cF.z) / Lp };
    var ponta = cs.slice().sort(function (a, b) { return ((a.x - cF.x) * u.x + (a.z - cF.z) * u.z) - ((b.x - cF.x) * u.x + (b.z - cF.z) * u.z); }).pop();
    var dJ = 2 * (num(par && par.chanfro, Gr.chanfro) + 2 * num(par && par.margemNo, Gr.margemNo));
    return { x: r4(ponta.x + u.x * dJ), y: ponta.y, z: r4(ponta.z + u.z * dJ), dn: ponta.dn, alemDaPonta: true };
  }
  function HK() { return dep("HidKit", "./hidkit.js"); }
  function HI() { return dep("HidImplantacao", "./hidimplantacao.js"); }
  function NN() { return dep("HidNormas", "./hidnormas.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var CASAS = 10000;   // hid:ok 4 casas do biminst
  function r4(v) { return Math.round(v * CASAS) / CASAS; }
  function chao4(v) { return Math.floor(v * CASAS + 1e-6) / CASAS; }   // hid:ok arredondamento de 4 casas
  function teto4(v) { return Math.ceil(v * CASAS - 1e-6) / CASAS; }   // hid:ok arredondamento de 4 casas
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  var EPS = 1e-6;   // hid:ok
  var CAMADA_PAREDE = 0.0375, CAMADA_FUNDA = 0.05, COBRE_CAMADA = 0.005;   // hid:ok 3,75 cm do eixo: a camada atrás do tubo de água na parede de 15 cm (o tubo de água corre a 5 cm da face); 5 cm: a mais funda, com 5 mm até a face
  var PESO_PROFUNDIDADE = 40;   // hid:ok pesa mais que passar perto da água (30)
  var ALCANCE_RETO = 3;   // hid:ok até 3 m ao longo da parede para achar a subida sem desvio
  /* TUBO À VISTA POR POUCO (27/12/2026, casa com aquecedor): a subida ficava na face da parede, metade para fora, com a divisória a 25 cm dali cabendo o tubo inteiro. Vale 1,5 m de tubo a mais */
  var SOBRA_FACE = 0.005, PESO_FACE = 1.5;   // hid:ok 5 mm (o mesmo limite do aviso) e metros equivalentes
  var PESO_SOLTO = 40;   // hid:ok pesa mais que passar perto da água (30): trecho de ventilação correndo fora de parede, acima do piso
  /* ⚠ 21/10/2026: o ENCAIXE das conexões da subida pesa 95 na nota da escolha — abaixo da colisão com outro tubo (100, agora também a
     subida cruzando ela mesma e a que passa na caixa sifonada/ralo: o auditor achou as duas quando o encaixe passou a pesar) e da violação
     de norma (1000). O tê vertical sobe o que as peças medidas pedem quando o enchimento deixa; o que não encaixa vira PENDÊNCIA com os mm */
  var PESO_SEM_PAREDE_EM_CIMA = 5000;   // hid:ok a ventilação do térreo atravessando o cômodo de cima só quando não há outra subida
  var PESO_BATE_DURO = 100, PESO_BATE_AFAST = 30;   // hid:ok N23: pesos da escolha da subida — colisão física (100 + 100) > encaixe (95) > só o afastamento da água (30)
  var PEDACO_DESVIO = 0.5;   // hid:ok pedaço do tubo inclinado no volume de desvio (m): passo de geometria
  var EPS_ENCAIXE = 0.001, MARGEM_ENCAIXE = 0.003, PESO_ENCAIXE = 95;   // hid:ok 1 mm de tolerância no encaixe e 3 mm de sobra na escolha (a tangência real da peça difere um nada da conta); os pesos da escolha (ordem acima)
  var INF = Infinity;
  function d2(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function raio(dn) { return dn / 1000 / 2; }   /* DN em mm → raio em m */
  function d3(a, b) { var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z; return Math.sqrt(dx * dx + dy * dy + dz * dz); }

  /* ⚠ GEOMETRIA DE BUSCA/DESENHO (não é norma) — trocável em parametros, declarada quando assumida */
  var GEO_AMB = {
    raioAmbiente: 4.0,       // hid:ok aparelhos a até 4 m e no mesmo piso = o mesmo cômodo (sem ambiente do BIM)
    frenteAparelho: 0.15,    // hid:ok o ponto que "olha" o cômodo: 15 cm à frente da origem do aparelho (a do chuveiro fica na face da parede)
    passoCaixa: 0.05,        // hid:ok grade da busca da caixa sifonada
    saidaAlemDoRamal: 0.45,  // hid:ok quanto a saída do esgoto passa do ramal que corre por fora da parede: a diagonal de 45°, a junção DN 100 × 75 e a reta depois dela
    afastParede: 0.10,       // hid:ok borda da caixa sifonada até a face da parede (rodapé + argamassa)
    raioPorta: 0.60,         // hid:ok zona da porta (abertura da folha) sem caixa
    pesoBacia: 0.5,          // hid:ok peso do caminho caixa → ramal da bacia na escolha do ponto da caixa
    lateralEntradaAF: 0.20,  // hid:ok espera de água do ambiente ao lado da prumada da válvula (m)
    recuoEspera: 0.30,       // hid:ok ponto de espera do esgoto fora da obra: recuo da face externa (m) — perto da parede: a descida até a caixa da rede fica longe da tampa dela
    folgaTampaCaixa: 0.10,   // hid:ok o tubo entra na caixa de inspeção com o topo da bolsa a isto abaixo da laje da tampa (o mesmo do js/hidrede.js)
    afastQuedaCaixa: 0.30,   // hid:ok a descida do ramal que chega alto fica a isto fora da parede da caixa (nunca em cima dela)
    degrauMinimoCaixa: 0.02, // hid:ok menor degrau que se faz antes da caixa: o ramal já nasce na cota de controle (js/hidrota.js, topoEntrada); sobra menor que isto (a peça rasa da rede manda) não vira joelho
    folgaCosta: 0.03,        // hid:ok folga de montagem entre os dois tubos de aparelhos costa com costa na mesma parede (a do auditor)
    paredeAtrasMax: 0.60,    // hid:ok procura da parede atrás de um ponto de parede (raio pela normal do conector), a partir da face da louça
    corredorDesconector: 0.60, // hid:ok N23 (23/10/2026): até esta distância em planta do ponto de esgoto de OUTRO desconector do ambiente, o deitado/desvio de uma ventilação passa por cima de onde ele vai subir (a 2ª pia)
    margemVent: 0.10,        // hid:ok o ponto da ventilação fica a esta folga ANTES da distância máxima (m)
    caixasAvaliadas: 12,     // hid:ok na 1ª procura do ambiente (27/12/2026: com 3 pontos a caixa do banheiro de cima ficava atrás da bacia e o ralo do box dava 6 curvas em volta dela)
    caixasRefeitas: 3,      // hid:ok quantos pontos de caixa sifonada são TRAÇADOS de verdade para escolher (o melhor custo do HidRota vence)
    distCandidatos: 0.25,    // hid:ok entre dois pontos avaliados (senão seriam o mesmo traçado)
    passoParede: 0.05,       // hid:ok deslize do ponto de subida ao longo da parede (m)
    deslizeParede: 0.60,     // hid:ok até quanto a subida desliza na parede para fugir de outro tubo (m)
    pesoCurva: 0.30,         // hid:ok uma curva a mais "vale" 30 cm de tubo na escolha da subida
    raioDuplicado: 0.10,     // hid:ok dois aparelhos do mesmo tipo a menos de 10 cm = o mesmo aparelho posto duas vezes
    raioCaixaGordura: 15.0,  // hid:ok a caixa de gordura que o usuário pôs (dentro ou fora da casa) a até 15 m do aparelho serve a pia
    esperaGordura: 0.30,     // hid:ok o toco de espera na saída da caixa de gordura (a linha da rede pega dali)
    alturaSaidaVentilacao: 3.50   // hid:ok projeto (Rogério, 18/10/2026): a ventilação sobe até +3,50 m do piso e ali vai o terminal; editável no painel do kit — o prolongamento acima da cobertura (NBR 8160 4.3.5/4.3.6) é pendência do RT
  };
  /* ---------------------------------------------------------- O QUE O USUÁRIO JÁ PÔS (18/10/2026, caso do Rogério)
     A caixa sifonada, o ralo, a caixa de gordura e a de inspeção podem estar no modelo como PEÇA do traçado (biminst), como
     FAMÍLIA do OrçaPRO (hid-caixa-sifonada, hid-ralo, hid-caixa-gordura, hid-caixa-inspecao, colocadas pelo "Aparelho") ou como
     família da BIBLIOTECA DO ESCRITÓRIO (Tigre/Amanco, reconhecida pelo js/biminstbiblioteca.js). ⚠ Antes só a peça contava:
     a caixa posta como família era ignorada e o "ligar" punha OUTRA por cima. */
  var FAM_DISP = { "hid-caixa-sifonada": "caixa_sifonada", "hid-ralo": "ralo_seco", "hid-ralo-linear": "ralo_seco", "hid-caixa-gordura": "caixa_gordura", "hid-caixa-inspecao": "caixa_inspecao",
    /* Tigre do catálogo de esgoto (28/12/2026): o mesmo mapa de js/hidgrafo.js PECA_DA_FAMILIA. Os quatro ralos são SECOS e nunca valem como desconector */
    "hid-tg-girafacil": "caixa_sifonada", "hid-tg-ralo-conico": "ralo_seco", "hid-tg-ralo-cilindrico": "ralo_seco", "hid-tg-ralo-quadrado": "ralo_seco", "hid-tg-ralo-articulado": "ralo_seco" };
  var DISP_OK = { caixa_sifonada: 1, ralo_sifonado: 1, ralo_seco: 1, caixa_gordura: 1, caixa_inspecao: 1 };
  function tipoDisp(f) {
    if (!f) return null;
    if (FAM_DISP[f.famId]) {
      if (f.famId === "hid-ralo" || f.famId === "hid-ralo-linear") { var HF = dep("HidFamilias", "./hidfamilias.js"), fm = HF && HF.porId ? HF.porId(f.famId) : null, t = fm ? arr(fm.tipos).filter(function (x) { return x.id === f.tipoId; })[0] : null; return t && /sifon/i.test(txt(t.nome)) ? "ralo_sifonado" : "ralo_seco"; }
      return FAM_DISP[f.famId];
    }
    var HB = dep("HidBiblioteca", "./biminstbiblioteca.js"), m = null;
    try { m = HB && HB.motorDe ? HB.motorDe(f.famId, f.tipoId) : null; } catch (e) { m = null; }
    return m && DISP_OK[m] ? m : null;
  }
  /* as linhas da rede que o USUÁRIO desenhou: a "rede-auto" é a PROPOSTA do Traçar automaticamente (js/hidimplantacao.js) e fica
     no modelo depois do Aplicar — ao vivo (18/10/2026) uma proposta velha (de uma pia já apagada, 0,51 m) mandava o esgoto do
     banheiro para uma "espera" e a caixa de inspeção Tigre que o Rogério pôs ficava de fora. A linha dele manda; a proposta não. */
  function redesDoUsuario(est) { return arr(est && est.hidRedes).filter(function (r) { return !/^rede-auto/.test(String(r && r.id)); }); }
  /* as famílias-dispositivo do modelo: [{ id, tipo, f }] */
  function dispositivosFamilia(estado) {
    return arr(estado && estado.familias).map(function (f) { var t = tipoDisp(f); return t ? { id: String(f.id), tipo: t, f: f } : null; }).filter(Boolean);
  }
  /* o DN da peça do biminst equivalente à família (o corpo pelo nome do tipo: "150x185x75", "100X100XDN50") */
  function dnPecaDe(f, tipo) {
    if (tipo !== "caixa_sifonada") return BI().PECAS[tipo] ? BI().PECAS[tipo].dn : null;
    var HF = dep("HidFamilias", "./hidfamilias.js"), HB = dep("HidBiblioteca", "./biminstbiblioteca.js"), nome = "";
    var fm = HF && HF.porId ? HF.porId(f.famId) : null, t = fm ? arr(fm.tipos).filter(function (x) { return x.id === f.tipoId; })[0] : null;
    if (t) nome = txt(t.nome);
    var dm = null; try { dm = HB && HB.dim ? HB.dim(f.famId, f.tipoId) : null; } catch (e) { dm = null; }
    var mm = /(\d{2,3})\s*x\s*(\d{2,3})/i.exec(nome), corpo = dm && dm.corpo ? dm.corpo : (mm ? num(mm[1], 0) : 0);   // hid:ok o padrão do nome do catálogo ("150x185")
    return pecaCaixa(corpo || null).dn;
  }
  /* aparelhos postos DUAS vezes no mesmo lugar (o print do Rogério: duas bacias sobrepostas) — o 2º sai do traçado */
  function duplicados(fams) {
    var K = HK(), out = [];
    fams.forEach(function (f, i) {
      var tf = K.tipoDaFamilia(f.famId, f.tipoId); if (!tf) return;
      var d = fams.slice(0, i).filter(function (g) { return K.tipoDaFamilia(g.famId, g.tipoId) === tf && d2(g, f) <= GEO_AMB.raioDuplicado && Math.abs(num(g.y, 0) - num(f.y, 0)) <= GEO_AMB.raioDuplicado && !out.some(function (o) { return o.id === String(g.id); }); })[0];
      if (d) out.push({ id: String(f.id), de: String(d.id), tipo: tf });
    });
    return out;
  }
  var INF_AMB = 1e9, EPS_AMB = 1e-9;   // hid:ok infinito numérico e tolerância de ponto flutuante
  function fcmAmb(v) { return String(Math.round(v * 100)); }   // hid:ok metro → centímetro (texto)
  function geo(par, k) {
    if (par && par[k] != null && isFinite(Number(par[k]))) return Number(par[k]);
    if (GEO_AMB[k] != null) return GEO_AMB[k];
    var G = (HR() && HR().GEO) || {};
    return G[k];
  }

  /* ---------------------------------------------------------- O PAVIMENTO */
  /* os obstáculos DESTE pavimento (prédio): a parede que contém a meia altura do pé-direito, a abertura que nasce nele, o pilar
     que o atravessa, a viga entre o piso e o teto, a louça na faixa dele. ⚠ Sem isto o traçado do 2º andar batia nas paredes do
     1º (o enchimento sob o piso fica DENTRO da parede de baixo) e nas louças dos andares de cima, na mesma planta. */
  function noPavimento(obst, piso, par) {
    if (piso == null || !obst) return obst;
    var pd = geo(par, "peDireito"), meio = piso + pd / 2, o = {};
    Object.keys(obst).forEach(function (k) { o[k] = obst[k]; });
    o.paredes = arr(obst.paredes).filter(function (w) { var b = num(w.base, -INF), t = b + num(w.altura, INF); return b <= meio + EPS && t >= meio - EPS; });
    o.aberturas = arr(obst.aberturas).filter(function (a) { return num(a.y0, piso) >= piso - pd / 2 && num(a.y0, piso) < piso + pd - EPS; });
    o.pilares = arr(obst.pilares).filter(function (c) { var b = num(c.base, -INF), t = b + num(c.altura, INF); return b <= meio + EPS && t >= meio - EPS; });
    o.vigas = arr(obst.vigas).filter(function (v) { var t = num(v.topo, piso), b = t - num(v.altura, 0); return t > piso - pd / 2 && b < piso + pd + EPS; });
    o.familias = arr(obst.familias).filter(function (v) { return num(v.y1, INF) > piso - pd / 2 && num(v.y0, -INF) < piso + pd - EPS; });
    return o;
  }

  /* ---------------------------------------------------------- O CÔMODO */
  var PARTES_DE_KIT = { valvula: 1, torneira: 1 };
  /* ⚠ PRIORIDADE de 21/10/2026 (print do Rogério, a ventilação no tê): quando o tê do ramal + o joelho da ventilação não cabem sob o
     piso (o ramal raso: no projeto real 8 cm para 15 cm), o traçado APROFUNDA o esgoto do ambiente só o que falta — a faixa do esgoto
     no enchimento desce (HidRota reservaVentilacao, agora também no térreo), a declividade fica e o corpo da caixa sifonada desce com o
     prolongador (js/biminstgeo.js corpoPeca). Refaz o ambiente uma vez com a faixa nova; só fica com o refeito se ele ENCAIXA e a faixa
     se manteve (no andar, o rebaixo/a laje: o esgoto descido não pode entrar na laje — aí fica o de antes, com a pendência e o Corrigir). */
  function clonePar(e, par, reserva) {
    var par2 = {}; Object.keys(par).forEach(function (k) { par2[k] = par[k]; }); par2.reservaVentilacao = reserva; par2._reservaEncaixe = true;
    var e2 = {}; Object.keys(e).forEach(function (k) { e2[k] = e[k]; }); e2.parametros = par2;
    return e2;
  }
  function pendVent(r) { return arr(r && r.pendencias).filter(function (p) { return /^amb\.ventilacao/.test(String(p.chave || "")) && p.chave !== "amb.ventilacao_encaixe"; }).length; }
  function pendEncaixe(r) { return arr(r && r.pendencias).filter(function (p) { return p.chave === "amb.ventilacao_encaixe"; })[0] || null; }
  function batidasVent(r) { return arr(r && r.avisos).filter(function (a) { return /ventila[çc][ãa]o.*passa perto de outro tubo/.test(String(a && a.texto || "")); }).length; }
  /* o refazer do ENCAIXE (a pendência com o que falta no 1º trecho): devolve { r2 } quando o refeito encaixa, ou { reserva, r2 } */
  function aprofundarEncaixe(e, r, par) {
    var pe = arr(r && r.pendencias).filter(function (p) { return p.chave === "amb.ventilacao_encaixe" && p.acao && num(p.acao.falta0Mm, 0) > EPS_ENCAIXE * 1000 && p.acao.yTomada != null; })[0];
    if (!pe) return null;
    var a = pe.acao, falta = num(a.falta0Mm, 0) / 1000 + MARGEM_ENCAIXE;   /* o que falta no trecho do tê (o 1º da subida) */
    /* o topo do ramal na tomada desce o que falta: a faixa do esgoto termina ali (o resto do ramal sobe a montante pela declividade) */
    var reserva = r4(Math.max(num(a.reserva, 0), num(a.piso, 0) - num(a.cobrimento, 0) - (num(a.yTomada, 0) - falta + raio(num(a.dnEs, 0)))));
    if (!(reserva > num(a.reserva, 0) + EPS)) return { pe: pe, reserva: reserva, base: num(a.reserva, 0), r2: null, ok: false };
    /* MESMA TOMADA (16/11/2026, perf do modo rápido): descer o esgoto só dá altura à subida que já foi escolhida — a posição do tê não muda. O refeito procura a ventilação SÓ nessa tomada
       (a busca inteira da 2ª passada custava 1,6 s); se com ela o refeito não fecha, refaz com a busca inteira, como antes */
    var tomPrev = r && r.ventilacao && r.ventilacao.tomada ? { x: r.ventilacao.tomada.x, z: r.ventilacao.tomada.z, trecho: r.ventilacao.tomada.trecho, ramais: {} } : null;
    if (tomPrev) arr(r.ventilacao.ramais).forEach(function (q) { if (q.tomada) tomPrev.ramais[q.desconector] = q.tomada; });
    var r2 = null, ok = false;
    function refaz(prev) { var e2 = clonePar(e, par, reserva); if (prev) e2.parametros._tomadaPrev = prev; try { r2 = ligar0(e2); } catch (eR) { r2 = null; } ok = !!(r2 && r2.ok && r2.reservaEncaixe > EPS && !pendEncaixe(r2) && pendVent(r2) <= pendVent(r)); }   /* a mesma tomada que deixa um desconector sem ventilação (pendência nova) não vale: busca inteira */
    refaz(tomPrev); if (!ok && tomPrev) refaz(null);
    /* ⚠ A 2ª DESCIDA (26/12/2026, test-hid-vent-aclive [2a]): o que falta é medido na peça que ligou no ramal raso; com o esgoto mais baixo a escolha passa da junção 45° para o tê 90°,
       que pede mais altura, e o ambiente ficava com a pendência "ainda não encaixa" a poucos centímetros de encaixar. Desce mais uma vez o que o tê pede — uma só */
    var p2 = !ok && r2 && r2.ok && pendVent(r2) <= pendVent(r) ? pendEncaixe(r2) : null, a2 = p2 && p2.acao;
    if (a2 && num(a2.falta0Mm, 0) > EPS_ENCAIXE * 1000 && a2.yTomada != null) {   // hid:ok m → mm
      var mais = r4(Math.max(reserva, num(a2.piso, 0) - num(a2.cobrimento, 0) - (num(a2.yTomada, 0) - (num(a2.falta0Mm, 0) / 1000 + MARGEM_ENCAIXE) + raio(num(a2.dnEs, 0)))));   // hid:ok mm → m
      if (mais > reserva + EPS) { var r2a = r2; reserva = mais; refaz(null); if (!ok) r2 = r2 || r2a; }
    }
    return { pe: pe, reserva: reserva, base: num(a.reserva, 0), r2: r2, ok: ok };
  }
  /* ENCAIXE DAS PEÇAS (07/11/2026, prints do Rogério na 1.2.262 — js/hidencaixe.js): DEPOIS da opção escolhida (a escolha não muda), o tubo que
     chega na caixa sifonada / no ralo aponta para o centro e o desvio curto que não comporta as peças é folgado (chanfro, perna que some,
     deslizar, canto). Vale para o "Ligar ambiente", o Traçar automaticamente e o prédio (todos passam por aqui). O que não tem solução fica para o
     auditor de encaixe 3D. par._semEncaixe = o traçado de antes (controle negativo) */
  function ligarBase(e) {
    var r = ligarSemEncaixe(e), par = (e && e.parametros) || {};
    var semEnc = par._semEncaixe || (typeof process !== "undefined" && process.env && process.env.HID_SEM_ENCAIXE === "1");   /* controle negativo do test-hid-encaixe */
    if (!r || !r.ok || !arr(r.ops).length || semEnc || par._reservaEncaixe) return r;
    var HEn = dep("HidEncaixe", "./hidencaixe.js"), B = BI(), E = BE(), HG = dep("HidGeo", "./biminstgeo.js");
    if (!HEn || !B || !E || !HG) return r;
    try {
      var plano = [], ids = {}; (function ach(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") ach(o.ops); else { plano.push(o); if (o.op === "trecho") ids[String(o.id)] = 1; } }); })(r.ops);
      var est = E.aplicar(arr(e.ops).concat([{ op: "lote", id: "amb-encaixe", ops: r.ops }])), ins = est.instalacoes || {};
      var fixos = arr(ins.trechos).filter(function (t) { return !ids[String(t.id)]; }).map(function (t) { var o = {}; Object.keys(t).forEach(function (k) { o[k] = t[k]; }); o.op = "trecho"; return o; });
      var pontos = arr(B.rede(est, e.avaliarFam).conectores).map(function (k) { return { x: k.x, y: k.y, z: k.z }; });
      var rad = HEn.radial(plano, arr(ins.pecas), { fixos: fixos, pontos: pontos });
      /* o toco da borda ao centro da caixa/ralo que o radial juntou ao trecho que chega: sai do plano (um tubo só) */
      if (arr(rad.apagar).length) { var apR = {}; rad.apagar.forEach(function (id) { apR[id] = 1; }); plano = plano.filter(function (o) { return !(o.op === "trecho" && apR[String(o.id)]); }); (function tiraR(L) { for (var i = L.length - 1; i >= 0; i--) { var o = L[i]; if (!o) continue; if (o.op === "lote") tiraR(o.ops); else if (o.op === "trecho" && apR[String(o.id)]) L.splice(i, 1); } })(r.ops); }
      var fo = HEn.folgar(plano, { fixos: fixos, pontos: pontos, pecas: arr(ins.pecas), familias: arr(est.familias), avaliarFam: e.avaliarFam, BimInst: B, HidGeo: HG });
      arr(fo.novos).forEach(function (o) { r.ops.push(o); });
      if (fo.apagar.length) { var ap = {}; fo.apagar.forEach(function (id) { ap[id] = 1; }); (function tira(L) { for (var i = L.length - 1; i >= 0; i--) { var o = L[i]; if (!o) continue; if (o.op === "lote") tira(o.ops); else if (o.op === "trecho" && ap[String(o.id)]) L.splice(i, 1); } })(r.ops); }
      if (rad.ajustes.length || fo.ajustes.length) r.encaixe = { radial: rad.ajustes, folgas: fo.ajustes };
      /* o que não coube: pendência com o que é, por quê e o que fazer (afastar o tubo de queda/a peça), e o Mostrar no 3D */
      arr(fo.pendentes).forEach(function (pe) {
        var tx = pe.texto ? pe.texto : "Encaixe: o trecho " + pe.trecho + " (" + pe.sistema + ", DN " + pe.dn + ") não comporta as duas conexões — faltam " + pe.mm + " mm. Afaste o tubo de queda (ou a peça) dessa distância e trace de novo; nunca um joelho de 90° no horizontal do esgoto (NBR 8160)";
        (r.pendencias = r.pendencias || []).push({ chave: "amb.encaixe", motivo: tx, texto: tx, elementos: [pe.trecho].concat(pe.outro ? [pe.outro] : []), acao: { tipo: "ajustar", ids: [pe.trecho].concat(pe.outro ? [pe.outro] : []) } });
      });
    } catch (eEn) {
      /* a falha do ajuste nunca fica calada (revisão 08/11/2026): o traçado sai como estava, com a pendência e o motivo */
      r.encaixeErro = String(eEn && eEn.message || eEn);
      (r.pendencias = r.pendencias || []).push({ chave: "amb.encaixe", motivo: "Ajuste de encaixe não rodou (" + r.encaixeErro + "): o traçado ficou sem o ajuste das peças — confira o encaixe no 3D", texto: "Ajuste de encaixe não rodou (" + r.encaixeErro + "): o traçado ficou sem o ajuste das peças — confira o encaixe no 3D", elementos: arr(r.ops).filter(function (o) { return o && o.op === "trecho"; }).map(function (o) { return String(o.id); }) });
    }
    return r;
  }
  /* LAVATÓRIO DIRETO AO RAMAL (08/11/2026 — ESGOTO_VOLTA do lavatório na CASA-COMPLETA e das cubas da bancada de 2 cubas): o lavatório tem sifão próprio
     (NBR 8160) e pode ir direto ao ramal por junção de 45°; a caixa sifonada só vale quando o caminho por ela não dá a volta. A MESMA régua do auditor
     (tools/hid-auditar-encaixe.js, ESGOTO_VOLTA "longe"): o caminho do ponto de esgoto do lavatório até onde o tubo encontra a rede (o pé da linha, onde o
     HidRede.gerar põe a 1ª caixa de inspeção) anda mais de 2 × a distância em linha reta e mais de 1,5 m além dela. Medido no traçado FINAL, depois do ajuste de
     encaixe (a medida antes do ajuste saía 0,2 m menor, e na caixa do 1º candidato — antes da troca por uma alternativa —: 1,24 m contra os 4,5 m do auditor).
     Refaz o ambiente UMA vez com par._lavDireto = os lavatórios que voltam; fica o refeito se ele liga, não ganha pendência e não deixa lavatório voltando */
  /* o religar não pode deixar a edificação sem o tubo ventilador primário (js/hidventprimario.js refazer, revisão 22/12/2026) */
  function ligarComTvp(e) {
    /* os lugares de caixa sifonada já traçados de verdade nesta ligação: o ambiente é refeito várias vezes (encaixe, tubo de queda, espera) e só a 1ª vez paga a procura larga */
    if (e && !(e.parametros && e.parametros._csMemo)) { var e1 = {}, p1 = {}; Object.keys(e).forEach(function (k) { e1[k] = e[k]; }); Object.keys(e.parametros || {}).forEach(function (k) { p1[k] = e.parametros[k]; }); p1._csMemo = {}; e1.parametros = p1; e = e1; }
    var r = ligarTvp(e), m = e && e.parametros && e.parametros.manter, H = m ? dep("HidManter", "./hidmanter.js") : null;
    if (r && r.ok && H && H.desencontrar) r.idsNovos = H.desencontrar(r, m, e.ops);   /* a peça nova não grava por cima da que a pessoa ajustou */
    return r;
  }
  function ligarTvp(e) {
    var r = ligar(e);
    if (!r || !r.ok || !Array.isArray(r.ops) || !e) return r;
    var HVP = typeof global !== "undefined" && global.HidVentPrimario ? global.HidVentPrimario : (typeof require === "function" ? (function () { try { return require("./hidventprimario.js"); } catch (eV) { return null; } })() : null);
    if (!HVP || !HVP.refazer) return r;
    var x = null; try { x = HVP.refazer({ ops: e.ops, novas: r.ops, avaliarFam: e.avaliarFam, parametros: e.parametros }); } catch (eR) { x = { ops: [], pendencia: "ventilador primário: não consegui refazer depois do religar (" + (eR && eR.message ? eR.message : eR) + ")" }; }
    if (x.ops.length) r.ops = r.ops.concat(x.ops);
    if (x.texto || x.pendencia) { r.avisos = Array.isArray(r.avisos) ? r.avisos : []; r.avisos.push({ texto: x.pendencia || x.texto, chave: x.pendencia ? "vent.primario" : "vent.primario.refeito" }); }
    return r;
  }
  /* PACOTE 2 (22/12/2026): o cômodo refeito SOZINHO (nível automático, ações da prévia, Ligar agora, religar tudo, mover/alinhar, conferência do
     Equipar — quem chama passa e.validar) passa pelo MESMO validador do Traçar (js/hidtracoinv.js). Só conta a falha NOVA (a que não existia antes
     do religar): a casa que já tinha defeito antigo não fica travada. Falha nova → RECUSA: as ops saem vazias (o modelo fica como estava), com a
     pendência "inv.religar" nomeada para o painel. */
  /* conferirLote: o validador do Traçar sobre o modelo DEPOIS de um lote do religar (e = { estado e ops de ANTES, novas = as ops do lote, avaliarFam,
     aparelhos = os do(s) cômodo(s) refeito(s), ambientes = os resultados do ligar }). Devolve { ok, falhas (só as NOVAS), texto }. Rodar no lote
     INTEIRO (depois do _redes): no meio do lote a rede ainda aponta para o traçado velho e o esgoto parece dividir/fechar ciclo. */
  function conferirLote(e) {
    var HTI = typeof global !== "undefined" && global.HidTracoInv ? global.HidTracoInv : (typeof require === "function" ? (function () { try { return require("./hidtracoinv.js"); } catch (eT) { return null; } })() : null);
    var BEx = typeof global !== "undefined" && global.BimEdit ? global.BimEdit : null, K = HK();
    if (!HTI || !HTI.validar || !BEx || !K || !e || !e.estado) return { ok: true, falhas: [], texto: null };
    var aps = arr(e.aparelhos).map(String);
    var novos = {}; K.achatar(arr(e.novas)).forEach(function (o) { if (o && o.op === "trecho" && o.id != null) { novos[String(o.id)] = 1; novos[String(o.id) + "b"] = 1; } });
    function chave(f) { return f.chave + "|" + f.texto; }
    /* o que só o Traçar completo faz (o barrilete liga a água fria à caixa; o TVP nasce no Traçar) não é cobrado do cômodo NOVO: a falha de caixa
       conta só para o aparelho que JÁ estava ligado antes, e a do TVP só se havia DN 100 de ventilação antes (o religar o tirou) */
    var antes = {}, depois = null, erroV = null, semCaixaAntes = {}, existia = {}, tvpAntes = arr(e.estado.instalacoes && e.estado.instalacoes.trechos).some(function (t) { return t.sistema === "ventilacao" && +t.dn >= 100; }) || !!(HTI.ventiladorTerreo && HTI.ventiladorTerreo(e.estado));
    arr(e.estado.familias).forEach(function (f) { existia[String(f.id)] = 1; });
    try { HTI.validar({ estado: e.estado, avaliarFam: e.avaliarFam, ambientes: [], aparelhos: aps }).falhas.forEach(function (f) { antes[chave(f)] = 1; if (f.chave === "inv.af_sem_caixa" || f.chave === "inv.af_ponto_sem_tubo") arr(f.elementos).forEach(function (id) { semCaixaAntes[id] = 1; }); }); } catch (eA) { antes = {}; }
    function conta(f) {
      if (antes[chave(f)]) return false;
      if (f.chave === "inv.af_sem_caixa") return arr(f.elementos).some(function (id) { return existia[id] && !semCaixaAntes[id]; });
      if (f.chave === "inv.ventilador_primario") return tvpAntes;
      return true;
    }
    try { depois = HTI.validar({ estado: BEx.aplicar(arr(e.ops).concat([{ op: "lote", id: "previa-religar-inv", ops: arr(e.novas) }])), avaliarFam: e.avaliarFam, ambientes: arr(e.ambientes), aparelhos: aps, novos: novos }); } catch (eD) { erroV = eD && eD.message ? eD.message : String(eD); }
    /* a conferência que QUEBROU não é aprovação: recusa com o motivo (antes o lote passava calado) */
    if (!depois) return { ok: false, falhas: [{ chave: "inv.erro", texto: "a conferência do traçado falhou (" + (erroV || "sem resultado") + ")", elementos: aps }], texto: "Religar recusado: não consegui conferir o traçado (" + (erroV || "sem resultado") + "). O modelo ficou como estava — use Traçar no cômodo." };   // hid:
    var novas = arr(depois.falhas).filter(conta);
    /* ⚠ O QUE O CÔMODO NOVO AINDA NÃO TEM NÃO RECUSA, MAS TAMBÉM NÃO SE CALA (23/12/2026): a água sem caixa e o ventilador primário que faltam vão em `faltam` —
       antes eram descartados aqui e o "Ligar agora" dizia "Ambiente ligado" num banheiro sem água e sem DN 100. Quem chama marca INCOMPLETO. */
    var faltam = arr(depois.falhas).filter(function (f) { return !conta(f) && (f.chave === "inv.af_sem_caixa" || f.chave === "inv.ventilador_primario"); });
    if (novas.length && typeof process !== "undefined" && process.env && process.env.HID_INV_LOG) console.error("RELIGAR-RECUSA: " + novas.map(function (f) { return f.chave + " " + f.texto; }).join(" | "));
    if (!novas.length) return { ok: true, falhas: [], faltam: faltam, texto: null };
    return { ok: false, falhas: novas, faltam: faltam, texto: "Religar recusado (o cômodo ficaria incompleto): " + novas.slice(0, 3).map(function (f) { return f.texto; }).join(" · ") + (novas.length > 3 ? " · e mais " + (novas.length - 3) : "") + ". O modelo ficou como estava — corrija e religue." };   // hid:ok até 3 motivos no texto
  }
  /* A ÁGUA CONTINUA DO QUE FICOU (26/12/2026, js/hidmanter.js): com ramal de água mantido no cômodo (par.aguaNos = os nós dele), o que falta deriva dali. ⚠ Só vale se
     fechar: sem caminho a partir do ramal mantido, volta a espera própria do cômodo — derivar é melhoria, nunca motivo para o cômodo ficar sem água. */
  function ligar(e) {
    var pA = (e && e.parametros) || {}, nosA = arr(pA.aguaNos);
    if (!nosA.length) return ligar1(e);
    function com(de) { var p = {}; Object.keys(pA).forEach(function (k) { p[k] = pA[k]; }); p.aguaNos = null; p._aguaDe = de; var x = {}; Object.keys(e).forEach(function (k) { x[k] = e[k]; }); x.parametros = p; return ligar1(x); }
    function semAgua(r) { return !r || !r.ok || arr(r.pendencias).some(function (p) { return /agua_fria/.test(txt(p.chave)); }); }
    var rA = null; try { rA = com(nosA); } catch (eA) { rA = null; }
    if (!semAgua(rA)) return rA;
    var rB = com(null);
    return semAgua(rB) && rA && rA.ok && !(rB && rB.ok) ? rA : rB;
  }
  /* ⚠ A ESPERA DE ÁGUA QUE ESPREME A VENTILAÇÃO (26/12/2026, bancada de 2 cubas e área com tanque e máquina no auditor). A espera nasce a 44 cm da ponta da fileira, distância do tempo
     em que o registro ficava no ramal; ali ela caía no único trecho de parede livre, e a ventilação subia a 4–8 cm da coluna DN 50 que vai descer nela. O registro hoje fica na descida da
     espera: refaz UMA vez com ela mais perto da fileira (31 cm, o toco entre conexões continua inteiro). Só vale se a ventilação deixar de passar perto e nada piorar.
     ⚠ Espremer também é AFINAR (a área do tanque da casa, test-hid-espera-tanque [3]): com a coluna reservada na espera de sempre, o DN 50 ficava a 9,4 cm dela na ponta da
     parede — 6 mm a menos que os 10 cm — e a ventilação caía para DN 40, com redução acima do teto, na parede do outro lado. Com a espera a 31 cm o DN 50 cabe inteiro. */
  function ventEspremida(r) { return batidasVent(r) + arr(r && r.avisos).filter(function (a) { return /ventila[çc][ãa]o.*ficou em DN .*com a redu[çc][ãa]o/.test(String(a && a.texto || "")); }).length; }
  function esperaMaisPerto(r, e) {
    var par = (e && e.parametros) || {}; if (!r || !r.ok || !r.esperaNaPonta || par._esperaPerto || !ventEspremida(r)) return r;
    if (typeof process !== "undefined" && process.env && process.env.HID_SEM_ESPERA_PERTO === "1") return r;   /* controle negativo do test-hid-tracado-tocos */
    /* a mesma ponta da fileira primeiro: mais perto, a outra ponta também passa a caber na parede e pode ficar mais perto da referência, mas trocar de lado leva a descida para junto
       da ventilação do outro aparelho (na área do tanque ela perdia a subida atrás da água e ia por 1 m sob o piso até a parede oposta). A outra só quando a mesma não resolve */
    var rE = null;
    [r.esperaNaPonta, -r.esperaNaPonta].forEach(function (lado) {
      if (rE && !ventEspremida(rE)) return;
      var pE = {}; Object.keys(par).forEach(function (k) { pE[k] = par[k]; }); pE._esperaPerto = lado;
      var eE = {}; Object.keys(e).forEach(function (k) { eE[k] = e[k]; }); eE.parametros = pE;
      var rL = null; try { rL = ligarBase(eE); } catch (eEp) { rL = null; }
      if (!rL || !rL.ok || ventEspremida(rL) >= ventEspremida(rE || r) || batidasVent(rL) > batidasVent(r) || arr(rL.pendencias).length > arr(r.pendencias).length) return;
      rE = rL;
    });
    if (!rE) return r;
    (rE.decisoes = rE.decisoes || []).push({ id: "amb.espera_perto", texto: "Espera de água do ambiente mais perto dos aparelhos: na distância de sempre, a coluna que desce nela ficaria colada na ventilação ou não deixaria lugar para o DN dela." });
    return rE;
  }
  /* ⚠ LUGAR DA CAIXA QUE DEIXA VENTILAR (27/12/2026, prédio de 3 pavimentos): a caixa ficou a 50 cm do ramal da bacia, numa diagonal só, e nesse pedaço de tubo não cabia o tê da
     ventilação: os andares de cima saíam SEM ventilação, com o recado "ponha à mão". O custo do lugar não vê isso (só a ventilação traçada diz). Com a pendência, tenta os lugares
     seguintes da mesma procura e fica o primeiro que ventila sem pendência nova; nenhum serve → o de antes, com o recado */
  function caixaComVentilacao(r, e) {
    var par = (e && e.parametros) || {}, TENTA = 4;   // hid:ok quatro lugares: o tempo de refazer o cômodo
    function semVent(x) { return arr(x && x.pendencias).some(function (p) { return p.chave === "amb.ventilacao"; }); }
    if (!r || !r.ok || par.rapido || !semVent(r) || !r.caixaSifonada || !(r.caixaSifonada.avaliadas > 1)) return r;
    var fora = arr(par._csFora).slice(), x = r;
    for (var i = 0; i < TENTA; i++) {
      if (!x || !x.caixaSifonada) return r;
      fora = fora.concat([{ x: x.caixaSifonada.x, z: x.caixaSifonada.z }]);
      var pV = {}; Object.keys(par).forEach(function (k) { pV[k] = par[k]; }); pV._csFora = fora;
      var eV = {}; Object.keys(e).forEach(function (k) { eV[k] = e[k]; }); eV.parametros = pV;
      try { x = ligarBase(eV); } catch (eCv) { x = null; }
      if (x && x.ok && !semVent(x) && arr(x.pendencias).length < arr(r.pendencias).length) return x;
    }
    return r;
  }
  /* ⚠ O TUBO DE QUEDA QUE FAZ O ESGOTO DAR MEIA-VOLTA (28/12/2026, sobrado de prova girado): o TQ automático ficava no 1º lugar do shaft que ligava, e com o ralo do box entre a
     caixa sifonada e ele a saída da caixa saía para trás, contornava o ralo e voltava: 180° de curvas em 80 cm, com o joelho colado na boca. Com a volta passando de um canto
     (90°), tenta os outros lugares do shaft e fica com o de menos curvas, se ele não traz pendência, ciclo nem rede muito mais comprida; nenhum melhora → o de antes */
  function curvasDaCaixa(r) {
    var c = r && r.caixaSifonada, ts = arr(r && r.ops).filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto" && d2(o.p1, o.p2) > 0.02; }), tq = r && r.tqAuto, L = 0, giro = 0;   // hid:ok 2 cm: trecho em pé não conta curva em planta
    ts.forEach(function (o) { L += d2(o.p1, o.p2); });
    if (!c || c.x == null || !tq || tq.x == null) return { giro: -1, L: L };   /* -1 = não deu para medir */
    var p = { x: c.x, z: c.z }, dir = null, vistos = {}, dnC = 0;   /* hid:ok no 1º passo a saída (DN 50 ou mais) pode nascer na BORDA da caixa, a até 12 cm do centro (corpo de 150 mais a boca) */
    for (var n = 0; n < ts.length && d2(p, tq) > 0.03; n++) {   // hid:ok 3 cm: chegou no tubo de queda
      var sai = ts.filter(function (o) { return !vistos[o.id] && num(o.dn, 0) >= dnC && d2(o.p2, p) > 0.02 && ((!n && num(o.dn, 0) >= 50 && d2(o.p1, p) < 0.12 && d2(o.p2, p) > d2(o.p1, p)) || d2(o.p1, p) + d2(p, o.p2) - d2(o.p1, o.p2) < 0.002); }).sort(function (a, b) { return num(b.dn, 0) - num(a.dn, 0); })[0]; if (!sai) return { giro: -1, L: L };   // hid:ok 2 cm: o nó de saída; 2 mm: a junção no meio de um tubo que segue inteiro
      vistos[sai.id] = 1; dnC = num(sai.dn, 0); var h = d2(sai.p1, sai.p2), u = { x: (sai.p2.x - sai.p1.x) / h, z: (sai.p2.z - sai.p1.z) / h };
      if (dir) giro += Math.acos(Math.max(-1, Math.min(1, dir.x * u.x + dir.z * u.z))) * 180 / Math.PI;   // hid:ok graus
      dir = u; p = { x: sai.p2.x, z: sai.p2.z };
    }
    return { giro: giro, L: L };
  }
  function tqSemVolta(r, e) {
    var par = (e && e.parametros) || {}, VOLTA = 100, TENTA = 6;   // hid:ok um canto (90°) mais a folga da conta; seis lugares: o tempo de refazer o cômodo
    if (!r || !r.ok || par.rapido || par._semVoltaTq || !r.tqAuto || !(r.tqAuto.lugares > 1)) return r;
    var a = curvasDaCaixa(r), mel = r, m = a; if (!(a.giro > VOLTA)) return r;
    for (var i = 0, k = 0; i < r.tqAuto.lugares && k < TENTA; i++) {
      if (i === num(r.tqAuto.lugar, 0)) continue; k++;
      var pT = {}; Object.keys(par).forEach(function (q) { pT[q] = par[q]; }); pT._tqLugar = i; pT._semVoltaTq = true;
      var eT = {}; Object.keys(e).forEach(function (q) { eT[q] = e[q]; }); eT.parametros = pT;
      var x = null; try { x = ligarBase(eT); } catch (eX) { x = null; }
      if (!x || !x.ok || arr(x.pendencias).length > arr(r.pendencias).length) continue;
      var b = curvasDaCaixa(x); if (b.giro >= 0 && b.giro < m.giro - 1 && b.L < a.L * 1.25 + 0.3) { mel = x; m = b; }   // hid:ok 1°: conta; até um quarto a mais de tubo (e 30 cm) por menos curvas
    }
    if (mel !== r) (mel.decisoes = mel.decisoes || []).push({ id: "amb.tq_sem_volta", texto: "Tubo de queda noutro lugar do shaft: no primeiro, o esgoto da caixa sifonada dava " + Math.round(a.giro) + "° de curvas até ele; aqui dá " + Math.round(m.giro) + "°." });
    return mel;
  }
  function ligar1(e) {
    var r = ligarBase(e), par = (e && e.parametros) || {};
    /* o TQ AUTOMÁTICO no 1º lugar do shaft pode não deixar o ramal chegar (a caixa sifonada sem caminho livre até ele): como a sonda do
       HidPredio, tenta os outros lugares do shaft e fica no 1º que traça de verdade (16/12/2026, sobrado: 3 dos 4 banheiros de cima) */
    if (r && !r.ok && r.tqAuto && par._tqLugar == null) {
      for (var iT = 1; iT < r.tqAuto.lugares; iT++) {
        var parT = {}; Object.keys(par).forEach(function (k) { parT[k] = par[k]; }); parT._tqLugar = iT;
        var eT = {}; Object.keys(e).forEach(function (k) { eT[k] = e[k]; }); eT.parametros = parT;
        var rT = null; try { rT = ligar1(eT); } catch (eTq) { rT = null; }
        if (rT && rT.ok) { r = rT; break; }
      }
      if (!r.ok) return r;
    }
    /* ⚠ A CAIXA PERTO DO TQ AUTOMÁTICO (16/12/2026, BWC suíte 03 do sobrado): a caixa sifonada nasce ANTES do TQ, puxada para a bacia (a ventilação
       costuma subir do ramal dela); com o TQ no shaft do outro lado do cômodo e as paredes levando a água, a ventilação da caixa "não achou subida" e o
       deitado até o shaft não cabia no enchimento (1 m de aclive). Refaz UMA vez com a caixa puxada para o TQ (o shaft tem o lugar da coluna onde a
       ventilação sobe): fica o refeito se ele liga e a pendência da ventilação some. */
    if (r && r.ok && r.tqAuto && r.tqAuto.x != null && !par._csRef && arr(r.pendencias).some(function (p) { return p.chave === "amb.ventilacao"; })) {
      var parC = {}; Object.keys(par).forEach(function (k) { parC[k] = par[k]; }); parC._csRef = { x: r.tqAuto.x, z: r.tqAuto.z, cv: r.tqAuto.cv }; parC._tqLugar = r.tqAuto.lugar;
      var eC = {}; Object.keys(e).forEach(function (k) { eC[k] = e[k]; }); eC.parametros = parC;
      var rC = null; try { rC = ligar1(eC); } catch (eCs) { rC = null; }
      /* ⚠ e o esgoto continua ÁRVORE (16/12/2026, BWC suíte 02 do sobrado): com a caixa perto do TQ o ralo do box entrou nela por um "U" com um trecho
         de 4,4 cm, que o grafo lê dentro da conexão — "o esgoto se divide" + "tem um ciclo" (12 nós fora do cálculo). Conta só o que cada versão
         acrescenta: o resto do modelo (de outro cômodo) pesa igual nas duas. */
      var defeitosArvore = function (rx) { var E0 = BE(); if (!E0 || !rx) return 0; var A0 = null; try { A0 = arvoreEsgoto(E0.aplicar(arr(e.ops).concat([{ op: "lote", id: "prova-arvore", origem: "hidkit", ops: arr(rx.ops) }])), e.avaliarFam); } catch (eA) { A0 = null; } return A0 ? A0.divide.length + A0.nRestam : 0; };
      if (rC && rC.ok && defeitosArvore(rC) > defeitosArvore(r)) rC = null;
      if (rC && rC.ok && !arr(rC.pendencias).some(function (p) { return p.chave === "amb.ventilacao"; })) { (rC.decisoes = rC.decisoes || []).push({ id: "amb.caixa_perto_tq", texto: "Caixa sifonada puxada para o tubo de queda " + (rC.tqAuto ? "do shaft" : "") + ": perto da bacia a ventilação dela não tinha parede livre para subir (as paredes levam a água fria); perto do shaft ela sobe no lugar da coluna, ao lado do TQ." }); r = rC; }
    }
    r = tqSemVolta(r, e);
    r = caixaComVentilacao(r, e);
    r = esperaMaisPerto(r, e);
    var m = r && r.ok ? r.medidaLavatorio : null;
    if (!m || arr(par._lavDireto).length || par._reservaEncaixe) return r;
    var volta = [];
    m.lavs.forEach(function (c) {
      var Lc = caminhoPlantaEs(r.ops, c, m.Pd, m.caixa, true), Lr = Lc + d2(m.Pd, m.q), Dr = d2(c, m.q);
      /* um pouco antes da régua do auditor: ele mede até o pé da rede já ajustada e acusava 2,8 m para 1,2 m onde aqui faltavam centímetros, sem tentar o direto nem avisar */
      if (Lc > 0 && Lr > 1.8 * Dr && Lr - Dr > 1.3) volta.push({ id: c.id, ate: r4(Lr), reta: r4(Dr) });   // hid:ok a régua do ESGOTO_VOLTA
    });
    if (!volta.length) return r;
    var ids = []; volta.forEach(function (v) { if (ids.indexOf(v.id) < 0) ids.push(v.id); });
    var tx = volta.map(function (v) { return v.id + ": " + f2(v.ate) + " m contra " + f2(v.reta) + " m em linha reta"; }).join("; ");
    /* a volta que fica nunca é calada (revisão 09/11/2026, A4): o lavatório continua indo à caixa, com o motivo */
    var ficaVolta = function (motivo) { (r.avisos = r.avisos || []).push({ texto: "lavatório " + ids.join(", ") + ": o esgoto vai até a caixa sifonada e volta (" + tx + "). Tentei ligar direto ao ramal e não fechou: " + motivo, elementos: ids.slice(), acao: { tipo: "ajustar", ids: ids.slice() } }); return r; };
    /* LAVABO COM RALO (pendência 4 da 1.2.283, decisão 13/11/2026 — antes era a guarda A3, que deixava o lavatório voltando): a caixa sifonada posta no
       modelo é o ponto de lavagem do piso que o projeto quer — ela FICA, ligada ao ramal, e o lavatório vai direto (sifão próprio, NBR 8160). Sem caixa
       nem ralo no modelo, o lavabo não ganha ralo inventado (a NBR 8160 não exige ralo no lavabo): o aviso M7 diz como pôr. */
    var caixaFica = m.caixaUsuario && m.recept.every(function (q) { return ids.indexOf(String(q)) >= 0; }) ? m.caixaUsuario : null;
    var par2 = {}; Object.keys(par).forEach(function (k) { par2[k] = par[k]; }); par2._lavDireto = ids;
    var e2 = {}; Object.keys(e).forEach(function (k) { e2[k] = e[k]; }); e2.parametros = par2;
    var r2 = null; try { r2 = esperaMaisPerto(ligarBase(e2), e2); } catch (eL) { r2 = null; }   /* o lavatório direto muda o ramal e, com ele, o lugar da ventilação */
    if (!r2 || !r2.ok) return ficaVolta("sem caminho para o ramal" + (r2 && arr(r2.pendencias)[0] ? " (" + String(r2.pendencias[0].motivo || r2.pendencias[0].texto).slice(0, 120) + ")" : ""));
    if (pendenciaBarraDireto(r, r2)) return ficaVolta("ligado direto, ganharia pendência nova (" + String((arr(r2.pendencias).filter(function (p) { return !arr(r.pendencias).some(function (q) { return q.chave === p.chave; }); })[0] || arr(r2.pendencias)[0] || {}).motivo || "").slice(0, 120) + ")");
    /* e o refeito não pode continuar voltando: a conta é no traçado novo, como a do auditor */
    var aindaVolta = m.lavs.some(function (c) { if (ids.indexOf(c.id) < 0) return false; var Lc = caminhoPlantaEs(r2.ops, c, m.Pd, null, true), Lr = Lc + d2(m.Pd, m.q), Dr = d2(c, m.q); return Lc > 0 && Lr > 2 * Dr && Lr - Dr > 1.5; });   // hid:ok a régua do ESGOTO_VOLTA
    if (aindaVolta) return ficaVolta("ligado direto, o caminho ainda dá a volta");
    /* M7: sem nenhuma caixa no ambiente, o aviso diz que o piso ficou sem ponto de lavagem */
    var semCx = !r2.caixaSifonada && !arr(r2.ops).some(function x(o) { return o && (o.op === "lote" ? arr(o.ops).some(x) : (o.op === "peca" && /^(caixa_sifonada|ralo_)/.test(String(o.peca)))); });
    /* ⚠ REGRA DO RT (21/12/2026, HID-R00): área molhada com bacia SEMPRE com caixa sifonada. Ligar o lavatório direto tirava a caixa do cômodo
       (o M7 só avisava): agora, se o refeito fica sem caixa, vale o traçado com a caixa (o lavatório vai até ela, com o aviso da volta). */
    if (semCx && par.exigirCaixaSifonada !== false && (r.caixaSifonada || m.caixa)) return ficaVolta("ligado direto, o cômodo ficaria sem caixa sifonada — regra do projeto: área molhada sempre com caixa sifonada");
    /* a descida perto do fim do ramal: a junção de 45° a favor do fluxo não cabe ali e o tubo anda para trás antes de entrar. É melhor que a volta de antes, e fica dito */
    var giroD = m.lavs.filter(function (c) { if (ids.indexOf(c.id) < 0) return false; var oG = {}; caminhoPlantaEs(r2.ops, c, m.Pd, null, true, oG); return oG.giro > GIRO_VOLTA; }).map(function (c) { return c.id; });
    /* N1 da revisão 09/11/2026 (volta 2): a derivação andando para trás entra no ramal contra o fluxo (NBR 8160 4.2.5.5). Fica a volta de antes, com o motivo */
    if (giroD.length) return ficaVolta("a descida do lavatório fica perto demais do fim do ramal para a junção de 45° a favor do fluxo; ligado direto, o esgoto andaria para trás e entraria contra o fluxo. Afaste o lavatório do fim do ramal e trace de novo");
    r2.avisos.push({ texto: "lavatório " + ids.join(", ") + " ligado direto ao ramal: o esgoto dele ia até a caixa sifonada e voltava (" + tx + ") — o lavatório tem sifão próprio (NBR 8160) e entra no ramal por junção de 45°" + (semCx ? ". O ambiente ficou sem caixa sifonada e, com ela, sem ponto de lavagem de piso (grelha): se o piso precisa de ralo, ponha-o e trace de novo" : ""), elementos: ids.slice(), acao: null });
    r2.decisoes.push({ id: "amb.lavatorio_direto", texto: "Lavatório " + ids.join(", ") + " direto ao ramal (o esgoto ia até a caixa sifonada e voltava: " + tx + ")." });
    if (caixaFica) {
      var cxLig = arr(r2.ops).some(function x(o) { return o && (o.op === "lote" ? arr(o.ops).some(x) : (o.op === "trecho" && o.sistema === "esgoto" && [o.p1, o.p2].some(function (p) { return p && Math.hypot(p.x - m.caixa.x, p.z - m.caixa.z) < 0.2; }))); });   // hid:ok 20 cm: o tubo que sai da caixa (raio do corpo)
      if (!cxLig) return ficaVolta("a caixa sifonada " + caixaFica + ", posta no modelo como ralo do lavabo, ficaria sem ligação ao ramal");
      r2.avisos.push({ texto: "lavabo com ralo: a caixa sifonada " + caixaFica + " fica como ponto de lavagem do piso, ligada ao ramal; o lavatório " + ids.join(", ") + " vai direto (sifão próprio). O fecho hídrico dela é mantido pela lavagem do piso", elementos: [caixaFica], acao: null });
      r2.decisoes.push({ id: "amb.lavabo_ralo", texto: "Lavabo com ralo: caixa sifonada " + caixaFica + " mantida como ponto de lavagem do piso; lavatório " + ids.join(", ") + " direto ao ramal." });
    }
    return r2;
  }
  /* algum trecho de esgoto horizontal do lote abaixo da inclinação mínima (a mesma conta do Verificar): o refeito com a junção deslizada deixava um toco de DN 100 de 10 cm que arredonda para 0,94 % */
  function inclinacaoRuim(r) {
    var B = BI(), ruim = false; if (!B || !B.abaixoDaMinima) return false;
    (function ach(L) { arr(L).forEach(function (o) {
      if (!o) return;
      if (o.op === "lote") { ach(o.ops); return; }
      if (o.op !== "trecho" || o.sistema !== "esgoto" || !o.p1 || !o.p2) return;
      var dh = Math.sqrt(Math.pow(o.p2.x - o.p1.x, 2) + Math.pow(o.p2.z - o.p1.z, 2)); if (!(dh > 0.05) || Math.abs(o.p2.y - o.p1.y) > dh) return;   // hid:ok 5 cm: trecho deitado
      if (B.abaixoDaMinima("esgoto", num(o.dn, 0), 100 * (o.p1.y - o.p2.y) / dh)) { ruim = true; }
    }); })(r && r.ops);
    return ruim;
  }
  /* alguma ventilação do lote fica a menos que a folga de projeto (HidRota.GEO.folga) de um tubo de água do estado — ou o cruza (geratrizes externas): o refeito com a rota reservando o tê subia a ventilação na parede e a corria sob a laje por cima do ramal exclusivo da válvula de descarga (PREDIO-3P-2C-CAIXA, kp0e-bac-vd-ramal × ambp0e-bac-ve-2, folga −1,1 cm) — refeito assim não vale (11/12/2026). A medida é a do auditor/HidCriterios: o DIÂMETRO EXTERNO real do material (BimInstGeo.cotasTubo), não o DN; trecho de água do estado que o próprio lote refaz (mesmo id) fica de fora */
  function ventilacaoCruzaAgua(r, e) {
    var H = HR(), G = dep("BimInstGeo", "./biminstgeo.js"), cruza = false, ags = [], vs = [], refeitos = {}, lim = H && H.GEO ? num(H.GEO.folga, 0) : 0;
    if (!H || !H._int || !H._int.segSeg3) return false;
    function raioDe(t) { var c = null; try { c = G && G.cotasTubo ? G.cotasTubo(t.material, t.dn) : null; } catch (eC) { c = null; } return (c && c.de > 0 ? c.de / 1000 : num(t.dn, 0) / 1000) / 2; }   // hid:ok mm → m
    function ach(L, f) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") { ach(o.ops, f); return; } if (o.op === "trecho" && o.p1 && o.p2) f(o); }); }
    ach(r && r.ops, function (o) { refeitos[String(o.id)] = 1; if (o.sistema === "ventilacao") vs.push(o); else if (o.sistema === "agua_fria" || o.sistema === "agua_quente") ags.push(o); });
    arr(e && e.estado && e.estado.instalacoes && e.estado.instalacoes.trechos).forEach(function (t) { if (t && t.p1 && t.p2 && !refeitos[String(t.id)] && (t.sistema === "agua_fria" || t.sistema === "agua_quente")) ags.push(t); });
    vs.forEach(function (v) { ags.forEach(function (a) { if (!cruza && H._int.segSeg3(v.p1, v.p2, a.p1, a.p2) - raioDe(v) - raioDe(a) < lim - 1e-3) cruza = true; }); });   // hid:ok 1 mm: a folga do arredondamento das cotas (FOLGA_LIMITE do HidRota)
    return cruza;
  }
  /* a tomada da ventilação que ficou pela régua antiga (nenhum ponto do ramal comporta o tê e o refeito com a rota reservada foi recusado — pendência nova, inclinação ruim ou ventilação cruzando/colada na água) NÃO fica calada: o usuário vê o aviso (o auditor não roda no uso real) */
  function ligarSemEncaixe(e) {
    var r = ligarSemEncaixe0(e);
    if (r && r.ok && r.semTomadaQueCabe) { r.avisos = arr(r.avisos); r.avisos.push({ texto: "ventilação de " + String(r.ambiente && r.ambiente.id || "") + ": nenhum ponto do ramal de esgoto comporta o tê entre as conexões e o refeito com a rota reservada não coube — a tomada ficou pelo ponto mais próximo; confira o encaixe (conexão sobre conexão) no 3D e no Verificar", elementos: [], acao: null }); }
    return r;
  }
  function ligarSemEncaixe0(e) {
    var r = ligar0(e), par = (e && e.parametros) || {};
    if (par._reservaEncaixe) return r;
    /* O TÊ DA VENTILAÇÃO SEM LUGAR (16/11/2026, BAN-TERREO-CI / CASA-COMPLETA): nenhum ponto do ramal comporta o tê entre as conexões das pontas (as bolsas do tê, do joelho de 45° e da
       junção) — a tomada caía entre duas conexões (ENCAIXE_SOBREPOSTO). Refaz o ambiente com a rota reservando o espaço (a diagonal que chega na junção toma o trecho reto; o 1º canto
       anda para o toco da caixa caber); só vale o refeito que achou lugar para o tê sem pendência nova */
    if (r && r.ok && r.semTomadaQueCabe && par.reservaTe !== true) {
      var parT = {}; Object.keys(par).forEach(function (k) { parT[k] = par[k]; }); parT.reservaTe = true;
      var eT = {}; Object.keys(e).forEach(function (k) { eT[k] = e[k]; }); eT.parametros = parT;
      var rT = null; try { rT = ligar0(eT); } catch (eRt) { rT = null; }
      if (rT && rT.ok && !rT.semTomadaQueCabe && arr(rT.pendencias).length <= arr(r.pendencias).length && !inclinacaoRuim(rT) && !ventilacaoCruzaAgua(rT, eT)) { r = rT; e = eT; par = parT; }   /* o aprofundar do encaixe (abaixo) refaz com a mesma rota */
    }
    var A = aprofundarEncaixe(e, r, par);
    if (A && A.ok && !batidasVent(A.r2)) return A.r2;
    /* ⚠ N23 (23/10/2026, auditor COZ-2PIAS): a ventilação que só achou caminho BATENDO em outro tubo (o aviso "passa perto de outro
       tubo") num ramal raso — na cozinha de 2 pias a junção 45° da tomada corria rente ao próprio ramal até a descida da pia e a
       subida direta atravessava a descida dela. Aprofundar o esgoto do ambiente uns centímetros dá altura para o tê 90° e a subida
       vai para o lado livre da parede. Degraus de RELIGAR_DEGRAU (até RELIGAR_PASSOS); em cada um, se faltar só o encaixe do tê,
       aprofunda o que falta. Fica com o 1º que liga sem bater e sem pendência de encaixe; senão, o de antes. */
    var r1 = A && A.ok ? A.r2 : r;
    if (r1 && r1.ok && batidasVent(r1)) {
      var base = num(par.reservaVentilacao, 0);
      for (var k = 1; k <= RELIGAR_PASSOS; k++) {
        var e2 = clonePar(e, par, r4(base + k * RELIGAR_DEGRAU)), r2 = null; try { r2 = ligar0(e2); } catch (eR) { r2 = null; }
        if (!r2 || !r2.ok || batidasVent(r2)) continue;
        if (!pendEncaixe(r2)) return r2;
        var A2 = aprofundarEncaixe(e2, r2, e2.parametros);
        if (A2 && A2.ok && !batidasVent(A2.r2)) return A2.r2;
      }
    }
    if (A && A.ok) return A.r2;
    /* não coube (o rebaixo/a laje, ou ainda falta): fica o traçado de antes, com a pendência dizendo por quê e o Corrigir */
    if (A && A.pe) A.pe.motivo = A.pe.texto = A.pe.texto + " — o esgoto não pôde descer " + fcmAmb(A.reserva - A.base) + " cm no enchimento (" + (A.r2 && A.r2.reservaEncaixe > EPS ? "ainda não encaixa" : "o rebaixo/a laje não deixa") + ")";
    return r;
  }
  /* a pendência nova que barra é a de verdade; a de encaixe de poucos mm o projetista resolve: conta só quando passa de ENCAIXE_ACEITO_MM */
  function pendenciaBarraDireto(r, r2) {
    var novas = arr(r2.pendencias).filter(function (p) { var mm = /faltam (\d+) mm/.exec(String(p.motivo || p.texto || "")); return !(mm && Number(mm[1]) <= ENCAIXE_ACEITO_MM); }).length;
    return novas > arr(r.pendencias).length;
  }
  var LARGURA_DESVIO_CG = 0.50;   // hid:ok m: dois chanfros de 15 cm + 20 cm de tubo entre as curvas (as bolsas do DN 100 cabem)
  var GIRO_VOLTA = 140;   // hid:ok a meia-volta do auditor (ESGOTO_VOLTA, graus)
  /* o direto só é aceito com o encaixe completo (volta 2 da revisão de 09/11/2026): a peça sobreposta não troca a volta. Com 0 os 27 cenários do auditor saem iguais aos de 30 mm */
  var ENCAIXE_ACEITO_MM = 0;   // hid:ok nenhum milímetro de encaixe faltando no direto
  var RELIGAR_DEGRAU = 0.03, RELIGAR_PASSOS = 3;   // hid:ok degraus do aprofundamento do esgoto do ambiente (m) — a folga de montagem
  function membros(estado, avaliarFam, ops, seed, par) {
    var K = HK(), fams = arr(estado.familias), porId = {}, kitDe = {};
    fams.forEach(function (f) { porId[String(f.id)] = f; });
    K.achatar(ops).forEach(function (o) { if (o.op === "familia" && o.kit != null && PARTES_DE_KIT[o.kitParte]) kitDe[String(o.id)] = 1; });
    var cands = fams.filter(function (f) { return !kitDe[String(f.id)] && K.tipoDaFamilia(f.famId, f.tipoId); });
    var s = porId[String(seed)]; if (!s) return null;
    var amb = K._int.ambienteDe(estado, s), ps = K._int.pisoDe(estado, avaliarFam, s, null);
    /* sem ambiente do BIM: corrente de vizinhos no mesmo piso que se ENXERGAM (a reta entre eles não cruza parede) —
       sem isto a casa inteira virava um cômodo só (banheiro social, suíte e cozinha a menos de 4 m um do outro) */
    /* ⚠ PRÉDIO: só as paredes do pavimento do aparelho (as dos outros andares, na mesma planta ou não, não separam cômodo aqui) */
    var Hr = HR(), muros = Hr ? noPavimento(Hr.obstaculosDoBim(estado, null), ps.ok ? ps.y : null, par).paredes.map(function (w) { return Hr._int.retSeg(w.p1, w.p2, num(w.espessura, 0)); }).filter(Boolean) : [];
    var frente = function (f) { if (f.famId == null) return { x: num(f.x, 0), z: num(f.z, 0) }; var c = Math.cos(num(f.rotY, 0)), sn = Math.sin(num(f.rotY, 0)), o = geo(par, "frenteAparelho"); return { x: num(f.x, 0) + o * sn, z: num(f.z, 0) + o * c }; };
    var enxerga = function (a, b) { var pa = frente(a), pb = frente(b); return !muros.some(function (w) { return Hr._int.corta(w, pa, pb, 0); }); };
    var lista;
    if (amb) lista = cands.filter(function (f) { return K._int.ambienteDe(estado, f) === amb; });
    else {
      lista = [s]; var mudou = true, R = geo(par, "raioAmbiente");
      while (mudou) {
        mudou = false;
        cands.forEach(function (f) {
          if (lista.indexOf(f) >= 0) return;
          var pf = K._int.pisoDe(estado, avaliarFam, f, null);
          if (ps.ok && pf.ok && Math.abs(pf.y - ps.y) > geo(par, "margemNo")) return;
          if (lista.some(function (m) { return d2(m, f) <= R && enxerga(m, f); })) { lista.push(f); mudou = true; }
        });
      }
    }
    lista.sort(function (a, b) { return fams.indexOf(a) - fams.indexOf(b); });
    var dups = duplicados(lista), fora = {}; dups.forEach(function (d) { fora[d.id] = 1; });
    if (dups.length && !fora[String(s.id)]) lista = lista.filter(function (f) { return !fora[String(f.id)]; });
    return { id: amb ? "amb" + amb.id : "amb" + lista[0].id, bim: amb, fams: lista, piso: ps, enxerga: enxerga, duplicados: dups };
  }

  /* ---------------------------------------------------------- AS OPS DO MODELO */
  function opsAmbiente(ops, id) { return HK().achatar(ops).filter(function (o) { return o.amb === id && o.op !== "apagar" && o.op !== "desanotar"; }); }
  function apagadosDepois(ops) { var a = {}; HK().achatar(ops).forEach(function (o, i) { if ((o.op === "apagar" || o.op === "desanotar") && o.id != null) a[o.id] = i; }); return a; }
  /* o lote que limpa: as esperas provisórias dos kits dos membros e o que o "ligar" anterior pôs (acessórios primeiro) */
  function limpeza(ops, ids, ambId) {
    var lista = HK().achatar(ops), apag = apagadosDepois(ops), vivos = {}, ordem = { acessorio: 0, trecho: 1, peca: 2, familia: 3, anotar: 4, criar: 5 }, out = [];   // hid:ok ordem de remoção (anotar = a marca do furo na viga baldrame; criar = o shaft do TQ automático)
    lista.forEach(function (o, i) {
      if (o.op === "apagar" || o.op === "desanotar" || o.id == null) return;
      var meu = (o.amb === ambId && o.ambParte !== "reaproveitada") || (o.kit != null && ids.indexOf(String(o.kit)) >= 0 && o.kitParte === "espera");
      if (!meu || ordem[o.op] == null) return;
      if (apag[o.id] > i) return;
      vivos[o.id] = o.op;
    });
    /* JUNÇÃO 18/10/2026 (COLOCAÇÃO × PROJETO INTELIGENTE): o registro que o usuário INSERIU num tubo do ambiente dividiu o
       tubo (a 2ª metade nasce com outro id). Religar apagava só o tubo do ambiente: a metade e o registro ficavam soltos
       (ponta solta no Verificar). O acessório sai PRIMEIRO — o apagar dele emenda o tubo — e o tubo sai inteiro depois. */
    /* ⚠ 27/12/2026: o tubo já nasce partido pelo registro do próprio traçado (a metade é o `novoId` dele) e a pessoa pode pôr outro registro nessa METADE: ela não tem op de trecho e
       escapava — o registro e o pedaço de tubo da pessoa sobravam soltos ao traçar de novo. Segue as metades, e o que entrou por último sai primeiro (cada apagar emenda o corte dele) */
    var metade = {}, quando = {};
    lista.forEach(function (o, i) {
      if (o.op !== "acessorio" || o.id == null || o.trecho == null || apag[o.id] > i) return;
      if (!vivos[o.id] && (vivos[String(o.trecho)] === "trecho" || metade[String(o.trecho)])) vivos[o.id] = "acessorio";
      if (vivos[o.id]) { quando[o.id] = i; if (o.novoId != null) metade[String(o.novoId)] = 1; }
    });
    Object.keys(vivos).sort(function (a, b) { return ordem[vivos[a]] - ordem[vivos[b]] || (quando[b] || 0) - (quando[a] || 0); }).forEach(function (id) { out.push({ op: vivos[id] === "anotar" ? "desanotar" : "apagar", id: id, amb: ambId, ambParte: "limpar" }); });
    return out;
  }
  /* as ops de instalação VIVAS (o que o replay deixa de pé): sem as apagadas depois. ⚠ Sem isto o traçado validava contra o
     ambiente ANTERIOR (o "apagar" não é op do biminst e caía no filtro) e o religar escolhia outra estratégia */
  /* as ops VIVAS (todas, não só as de instalação): a que foi apagada depois sai. ⚠ Ao refazer o kit (o aparelho mudou) as
     ops do kit ANTIGO continuam na lista com um "apagar" depois; sem este filtro o barrilete curto partia da prumada velha
     da válvula e ficava uma ponta solta */
  function vivas(ops) {
    var lista = HK().achatar(ops), apag = {};
    lista.forEach(function (o, i) { if (o && o.op === "apagar" && o.id != null) apag[o.id] = i; });
    return lista.filter(function (o, i) { return o && o.op !== "apagar" && !(o.id != null && apag[o.id] > i); });
  }
  function soInst(ops) {
    var B = BI(), lista = HK().achatar(ops), apag = {};
    lista.forEach(function (o, i) { if (o && o.op === "apagar" && o.id != null) apag[o.id] = i; });
    return lista.filter(function (o, i) {
      if (!o || !B.ehOp(o.op)) return false;
      var alvo = o.op === "instAlterar" || o.op === "instSistema" ? o.id : o.id;
      /* 27/10/2026 (Casa 487): o registro cujo tubo (ou a metade nova dele) foi apagado depois não é mais do modelo */
      return !(apag[alvo] > i) && !(o.op === "instAlterar" && o.trecho != null && apag[o.trecho] > i) && !(o.op === "acessorio" && o.trecho != null && (apag[o.trecho] > i || (o.novoId != null && apag[o.novoId] > i)));
    });
  }

  /* ---------------------------------------------------------- NORMA */
  function Norma(ctx) {
    return {
      distVent: function (dn, uso) { var c = ctx.consulta("es.ventilacao.distancia_maxima", { dn_ramal: dn }, "distancia_m", uso); return c.ok ? { v: num(c.valor, null), fonte: c.fonte } : null; },
      uhc: function (ap, uso) {
        /* o ralo de saída lateral entra como aparelho: ralo não é linha da Tabela 3, o UHC é o do DN do bocal (40), como o ralo-peça */
        if (ap === "ralo_seco") { var cr = ctx.consulta("es.uhc_por_dn", { dn: num(String(BI().PECAS.ralo_seco.dn).split("x").pop(), 0) }, "uhc", uso); return cr.ok ? num(cr.valor, 0) : null; }
        if (ap === "ducha_higienica") return 0;   /* escoa na bacia: sem ponto de esgoto nem linha na Tabela 3 (a consulta vazia virava "não verificado" no memorial) */
        var c = ctx.consulta("es.aparelhos", { aparelho: ap }, "uhc", uso); return c.ok ? num(c.valor, 0) : null; },
      uhcDn: function (dn, uso) { var c = ctx.consulta("es.uhc_por_dn", { dn: dn }, "uhc", uso); return c.ok ? num(c.valor, 0) : null; },
      corpoCaixa: function (uhc, uso) {
        var ls = ctx.linhas("es.caixa_sifonada.dn", null, uso); if (!ls) return null;
        var l = ls.filter(function (x) { return num(x.uhc_max, -1) >= uhc - EPS; }).sort(function (a, b) { return num(a.uhc_max, 0) - num(b.uhc_max, 0); })[0];
        return l ? num(l.dn_caixa, null) : null;
      },
      regraVent: function (p, uso) { var c = ctx.consulta("es8160.ventilacao_regras", { parametro: p }, "valor", uso); return c.ok ? num(c.valor, null) : null; },
      terminal: function (p, uso) { var c = ctx.consulta("es8160.terminal_ventilacao", { parametro: p }, "valor", uso); return c.ok ? num(c.valor, null) : null; },
      dnVentRamal: function (comBacia, uhc, uso) {
        var ls = ctx.linhas("es.ventilacao.ramal", null, uso); if (!ls) return null;
        var l = ls.filter(function (x) { return num(x.com_bacia, -1) === comBacia && num(x.uhc_max, -1) >= uhc - EPS; }).sort(function (a, b) { return num(a.dn, 0) - num(b.dn, 0); })[0];
        return l ? num(l.dn, null) : null;
      }
    };
  }

  /* ---------------------------------------------------------- CAIXA SIFONADA */
  /* as peças disponíveis no biminst ("100x100x50", "150x185x75"): o primeiro corpo ≥ o da tabela */
  function pecaCaixa(corpo) {
    var P = BI().PECAS.caixa_sifonada, ds = arr(P.dns).map(function (d) { var p = String(d).split("x"); return { dn: d, corpo: num(p[0], 0), saida: num(p[p.length - 1], 0) }; })
      .sort(function (a, b) { return a.corpo - b.corpo; });
    return ds.filter(function (d) { return corpo == null || d.corpo >= corpo - EPS; })[0] || ds[ds.length - 1];
  }
  var LIVRE_CAIXA = 0.35;   // hid:ok 35 cm do centro da caixa ao ramal ou ao ralo: a bolsa da caixa, um toco de tubo e a junção de 45° DN 50
  function localCaixa(o) {
    /* o = { receptores:[{x,z,peso}], bacia:{x,z}|null, paredes, aberturas, volumes, ralos, piso, limite, area:{x0,x1,z0,z1}|poligono, rCaixa, par } */
    var par = o.par, passo = geo(par, "passoCaixa"), afast = geo(par, "afastParede") + o.rCaixa, folga = geo(par, "folga");
    var A = o.area, melhor = null, cands = 0, lista = [];
    /* ⚠ A CAIXA NA LINHA DO APARELHO (27/12/2026, lavabo de prova girado): a grade parte do canto do cômodo e só caía na linha do lavatório por sorte. A 2,5 cm dela o ramal ganhava um
       tubinho de 25 mm entre dois joelhos de 90° deitados. As linhas dos receptores entram na procura e a quase alinhada perde para a alinhada */
    function eixos(k, a0, a1) {
      var L = []; for (var g = a0; g <= a1 + EPS; g += passo) L.push(r4(g));
      o.receptores.forEach(function (r) { var v = r4(num(r[k], NaN)); if (v >= a0 && v <= a1 && !L.some(function (q) { return Math.abs(q - v) < EPS; })) L.push(v); });
      return L;
    }
    var eX = eixos("x", A.x0, A.x1), eZ = eixos("z", A.z0, A.z1);
    for (var iX = 0; iX < eX.length; iX++) for (var iZ = 0; iZ < eZ.length; iZ++) {
      var p = { x: eX[iX], z: eZ[iZ] };
      if (o.poligono && !HK()._int.ambienteDe({ ambientes: [{ calc: { contorno: o.poligono } }] }, p)) continue;
      /* ⚠ sem ambiente do BIM a área é a caixa dos aparelhos + margem e passa da parede: o ponto precisa ENXERGAR um aparelho
         do cômodo (a reta não cruza parede) — a alternativa mais barata saía do outro lado da parede dos fundos (print etapa 2) */
      if (o.dentro && !o.dentro(p)) continue;
      if (o.paredes.some(function (w) { return distSeg(p, w.p1, w.p2) - num(w.espessura, 0) / 2 < afast - EPS; })) continue;
      if (o.volumes.some(function (v) { return dentroRet(v, p, o.rCaixa + folga); })) continue;
      if (o.aberturas.some(function (a) { return a.tipo === "porta" && distSeg(p, a.p1, a.p2) < geo(par, "raioPorta"); })) continue;
      if (o.ralos.some(function (r) { return d2(p, r) < o.rCaixa + r.r + folga * 2; })) continue;
      cands++;
      var c = 0; o.receptores.forEach(function (r) { c += r.peso * d2(p, r); var q = Math.min(Math.abs(p.x - r.x), Math.abs(p.z - r.z)); if (q > 0.002 && q < 0.10) c += 0.15; });   // hid:ok de 2 mm a 10 cm fora da linha não cabem dois joelhos de 45°: 15 cm de tubo, só desempata (com 50 cm a caixa ia para o outro lado do cômodo)
      /* ⚠ o ramal da caixa corre ORTOGONAL até o ramal da bacia (junção a 45° no fim): a distância em linha reta
         enganava — a caixa a 1,06 m "em linha" ficava a 1,73 m pelo tubo e saía do alcance da ventilação */
      /* ⚠ a junção é em QUALQUER ponto do ramal da bacia até a saída, não só no pé dela (27/12/2026, casa popular): medindo só até a bacia, a caixa nascia a montante e o ralo do
         box subia o cômodo inteiro para depois voltar pelo mesmo caminho */
      var alvoB = o.bacia && o.saida ? noSegmento(p, o.bacia, o.saida) : o.bacia, db = alvoB ? Math.abs(p.x - alvoB.x) + Math.abs(p.z - alvoB.z) : 0;
      c += geo(par, "pesoBacia") * db;
      /* perto demais do ramal ou de um ralo não cabe a saída da caixa + a junção (nem a entrada do ralo): o tubo saía com 8 cm e a ponta fora da boca */
      if (o.saida && alvoB) { var falta = Math.max(0, LIVRE_CAIXA - d2(p, alvoB)); o.receptores.forEach(function (r) { falta += Math.max(0, LIVRE_CAIXA - d2(p, r)); }); c += falta * 10; }   // hid:ok peso: 10 cm de falta valem 1 m de tubo
      if (!o.bacia && o.puxa) c += geo(par, "pesoBacia") * (Math.abs(p.x - o.puxa.x) + Math.abs(p.z - o.puxa.z));
      var fora = o.limite != null && db > o.limite ? 1 : 0;
      var k0 = { x: p.x, z: p.z, custo: r4(c), fora: fora, dBacia: r4(db) };
      lista.push(k0);
      if (!melhor || fora < melhor.fora || (fora === melhor.fora && c < melhor.custo - EPS)) melhor = k0;
    }
    if (melhor) {
      melhor.candidatos = cands;
      /* os N melhores DISTANTES entre si (o traçado de cada um é avaliado de verdade e vence o mais barato) */
      lista.sort(function (a, b) { return a.fora - b.fora || a.custo - b.custo; });
      var top = [];
      lista.forEach(function (k) { if (top.length < geo(par, "caixasAvaliadas") && !top.some(function (t) { return d2(t, k) < geo(par, "distCandidatos"); })) top.push(k); });
      melhor.alternativas = top.slice(1);
    }
    return melhor;
  }
  function noSegmento(p, a, b) { var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2)) : 0; return { x: a.x + dx * t, z: a.z + dz * t }; }
  /* distância entre dois segmentos em planta (0 = cruzam) */
  function distSegs(a, b, c, d) {
    function lado(p, q, r) { return (q.x - p.x) * (r.z - p.z) - (q.z - p.z) * (r.x - p.x); }
    if (lado(a, b, c) * lado(a, b, d) < 0 && lado(c, d, a) * lado(c, d, b) < 0) return 0;
    return Math.min(distSeg(a, c, d), distSeg(b, c, d), distSeg(c, a, b), distSeg(d, a, b));
  }
  /* ⚠ O DESVIO DA SAÍDA DA CAIXA DE GORDURA CONFERE PAREDE E TUBO (23/12/2026): o contorno só olhava a entrada da própria caixa, e o lado escolhido podia passar por dentro da
     parede da cozinha ou de um tubo de esgoto na mesma cota. Conta em cada caminho as batidas: { paredes, tubos }. O último trecho chega na caixa de inspeção, onde os
     outros tubos também chegam: tubo que encosta no destino não conta. */
  function batidasDoCaminho(P, paredes, tubos, r, folga) {
    var np = {}, nt = {}, fim = P[P.length - 1];
    for (var i = 1; i < P.length; i++) {
      arr(paredes).forEach(function (w, k) { if (distSegs(P[i - 1], P[i], w.p1, w.p2) < num(w.esp, 0) / 2 + r - EPS) np[w.id != null ? w.id : k] = 1; });
      arr(tubos).forEach(function (t, k) {
        if (d2(t.p1, fim) <= num(t.capturaFim, 0) + EPS || d2(t.p2, fim) <= num(t.capturaFim, 0) + EPS) return;
        if (distSegs(P[i - 1], P[i], t.p1, t.p2) < r + num(t.r, 0) + num(folga, 0) - EPS) nt[t.id != null ? t.id : k] = 1;
      });
    }
    return { paredes: Object.keys(np), tubos: Object.keys(nt) };
  }
  function distSeg(p, a, b) { var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t)); var qx = a.x + dx * t, qz = a.z + dz * t; return Math.sqrt((p.x - qx) * (p.x - qx) + (p.z - qz) * (p.z - qz)); }
  function dentroRet(v, p, inf) { var dx = p.x - v.cx, dz = p.z - v.cz, u = dx * v.ux + dz * v.uz, w = -dx * v.uz + dz * v.ux; return Math.abs(u) <= v.hl + inf && Math.abs(w) <= v.hw + inf; }

  /* ---------------------------------------------------------- DESTINOS */
  /* prumadas que existem no modelo. ⚠ As peças geradas por kit/ambiente NÃO são prumada (a espera do tanque virava
     "tubo de queda" da cozinha e o tubo do chuveiro da suíte virava "coluna" da área de serviço) */
  /* PACOTE 2 (22/12/2026): as peças da CAIXA D'ÁGUA (tomada, respiro, extravasor, limpeza, alimentação, toco da saída — js/hidbarrilete.js) não são
     coluna de água fria: o "Ligar agora" do cômodo achava o extravasor como coluna, não chegava à cota do ramal e apagava a água fria do cômodo */
  var AUX_CAIXA = /^bar-.+-(tomada|ventilacao|extravasor|limpeza|alimentacao|saida)-\d+b?$/;
  function verticais(estado, sistema, gerados) {
    return arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === sistema && t.vertical && !AUX_CAIXA.test(String(t.id)) && !(gerados && gerados[String(t.id).replace(/b$/, "")]) && !(gerados && gerados[t.id]); })
      .map(function (t) { return { id: t.id, x: t.p1.x, z: t.p1.z, yBase: Math.min(t.p1.y, t.p2.y), yTopo: Math.max(t.p1.y, t.p2.y) }; })
      .sort(function (a, b) { return a.yBase - b.yBase; })
      /* PACOTE 2: os pedaços da MESMA coluna (cortada pelo registro: "-7" e "-7b", com o vão do corpo do registro) viram uma só — o pé dela é o do
         pedaço mais baixo (o ramal que liga pelo pé não pode cair no meio, em cima do registro) */
      .reduce(function (out, v) {
        var m = out.filter(function (u) { return Math.abs(u.x - v.x) < 1e-3 && Math.abs(u.z - v.z) < 1e-3 && v.yBase <= u.yTopo + VAO_REGISTRO; })[0];
        if (m) { m.yTopo = Math.max(m.yTopo, v.yTopo); } else out.push(v);
        return out;
      }, []);
  }
  var VAO_REGISTRO = 0.10;   // hid:ok o vão entre os dois pedaços da coluna cortada pelo registro (corpo do registro ~6 cm) + folga
  /* o limite da obra (caixa envolvente das paredes) e o lado mais perto do ponto: a espera do esgoto sai por ali */
  function esperaFora(paredes, p, par, redes, estado, pCaixa) {
    if (!paredes.length) return null;
    /* ⚠ PADRÃO (docs/hidro/PADRAO-IMPLANTACAO-ESGOTO.md): com a LINHA DA REDE, a espera sai pela face externa que leva à linha
       pelo caminho mais curto sem passar por baixo de outro cômodo (inclusive a face do corredor entre blocos) — o lado da
       caixa envolvente obrigava o ramal da área de serviço a atravessar a suíte (correção de 18/10/2026) */
    var HIe = HI(), LRe = dep("HidRede", "./hidrede.js");
    /* B2b (06/11/2026, Casa 487) — a linha da PASSAGEM LATERAL (js/hidimplantacao.js passagemLateral: a casa ocupa o lote e o coletor corre
       sob o piso até a frente). Ordem do Rogério (28/10/2026): "o banheiro do fundo NUNCA sai para o fundo". Sem face externa que chegue à
       linha sem passar sob outro cômodo, a regra de cima caía na face externa mais perto — a do quintal. Aqui o ambiente liga NA linha, no pé
       da perpendicular (onde a rede põe a caixa de inspeção da junção), deslizado ao longo dela para a caixa não encostar em parede. */
    var lat = LRe && LRe._int ? arr(redes).filter(function (r) { return r && r.lateral && arr(r.pontos).length >= 2; }) : [];
    if (lat.length) {
      var BIl = BI(), rCl = num(BIl && BIl.PECAS && BIl.PECAS.caixa_inspecao ? BIl.PECAS.caixa_inspecao.r : 0, 0), fpl = HIe && HIe.GEO_IMP ? HIe.GEO_IMP.folgaParede : 0;
      var livreP = function (q) { return !paredes.some(function (w) { return distSeg(q, w.p1, w.p2) < num(w.espessura, 0) / 2 + rCl + fpl - EPS; }); };
      var bq = null;
      /* O PÉ É O DA CAIXA SIFONADA (17/11/2026, prova no projeto real copiado): é na linha dela que o ramal do ambiente corre até a rede; o pé do 1º aparelho (a pia, atrás
         da caixa) caía na ponta da linha e o ramal entrava na caixa de inspeção virando 135° sobre o próprio coletor. Sem caixa sifonada, o 1º aparelho, como antes. */
      var pPe = pCaixa && isFinite(pCaixa.x) && isFinite(pCaixa.z) ? pCaixa : p;
      lat.forEach(function (r) { var Lh = LRe._int.linha(r.pontos), q = LRe._int.projetar(Lh, pPe); if (q && (!bq || q.d < bq.q.d - EPS)) bq = { q: q, Lh: Lh }; });
      if (bq) {
        var q0 = bq.q, achou = livreP(q0) ? q0 : null;
        for (var k = 1; !achou && k <= 30; k++) {   // hid:ok até 1,50 m de cada lado, passo de 5 cm
          [1, -1].some(function (sg) { var sv = q0.s + sg * 0.05 * k; if (sv < 0 || sv > bq.Lh.L) return false; var qq = LRe._int.noPonto(bq.Lh, sv); if (livreP(qq)) { qq.s = sv; achou = qq; return true; } return false; });   // hid:ok passo de 5 cm
        }
        var qf = achou || q0;
        /* NÃO NA PONTA DA LINHA (17/11/2026, prova no projeto real copiado): o pé de um aparelho ATRÁS do início da linha (o banheiro do fundo, a torneira da lavanderia) caía
           no ponto s = 0; a caixa de inspeção ficava ali, o ramal chegava a ela AO LONGO do eixo e o coletor saía dela pelo mesmo eixo — dois tubos colineares sobrepostos
           (o auditor lia "o esgoto se divide no nó" e "o esgoto tem um ciclo"). A espera fica a meio diâmetro da caixa + a folga da parede da ponta: o ramal entra de lado. */
        var sMin = rCl + fpl;
        if (qf.s != null && qf.s < sMin - EPS) { var qm = LRe._int.noPonto(bq.Lh, Math.min(sMin, bq.Lh.L)); qf = { x: qm.x, z: qm.z, s: Math.min(sMin, bq.Lh.L) }; }
        return { x: r4(qf.x), z: r4(qf.z), lateral: true };
      }
    }
    if (HIe && LRe && estado && arr(redes).length) {
      var cs = HIe.posicaoExterna(estado, p, { afast: geo(par, "recuoEspera"), parametros: par, todos: true }) || [], melhor = null;
      cs.forEach(function (c) {
        var dIn = Math.abs(p.x - c.pe.x) + Math.abs(p.z - c.pe.z), dR = Infinity;
        redes.forEach(function (r) { var Lh = LRe._int.linha(r.pontos), q = LRe._int.projetar(Lh, c, function (a, b) { return !HIe._int.cruzaDentro(estado, a, b, {}); }); if (q && !HIe._int.cruzaDentro(estado, c, q, {})) dR = Math.min(dR, q.d); });
        var nota = dIn * 3 + dR;   // hid:ok o tubo sob o cômodo "vale" 3× o tubo na área externa
        if (dR < Infinity && (!melhor || nota < melhor.nota - EPS)) melhor = { x: c.x, z: c.z, nota: nota };
      });
      if (melhor) return { x: r4(melhor.x), z: r4(melhor.z) };
    }
    /* B2 (05/11/2026, Casa 487) — SEM linha da rede: a espera ia para a caixa envolvente de TODAS as paredes, inclusive os muros das divisas;
       na casa que ocupa o lote de ponta a ponta ela caía FORA DO LOTE (-0,15; 0,15) e o critério implantacao.foraDoLote descartava as duas
       estratégias do banho social. Critério RA ("nada fora do lote", 28/10/2026; PADRAO-IMPLANTACAO-ESGOTO.md: a espera fica na área externa):
       com o lote no modelo, a espera vai para a face externa mais perto DENTRO do lote (HidImplantacao.posicaoExterna, que já recua para caber);
       sem face externa que caiba, a caixa envolvente recuada é trazida para dentro da divisa (nunca fora). */
    var Ld = HIe && HIe.lote ? HIe.lote(estado) : null;
    if (HIe && Ld) {
      var BIe = BI(), rCI = num(BIe && BIe.PECAS && BIe.PECAS.caixa_inspecao ? BIe.PECAS.caixa_inspecao.r : 0, 0);   /* a espera é onde a rede põe a 1ª caixa: ela tem de caber ali */
      var cs0 = HIe.posicaoExterna(estado, p, { afast: geo(par, "recuoEspera"), raio: rCI, parametros: par, todos: true }) || [];
      var m0 = cs0.slice().sort(function (a, b) { return (Math.abs(p.x - a.pe.x) + Math.abs(p.z - a.pe.z)) - (Math.abs(p.x - b.pe.x) + Math.abs(p.z - b.pe.z)); })[0];
      if (m0) return { x: r4(m0.x), z: r4(m0.z) };
    }
    var xs = [], zs = [];
    paredes.forEach(function (w) { [w.p1, w.p2].forEach(function (q) { xs.push(q.x); zs.push(q.z); }); });
    var X0 = Math.min.apply(null, xs), X1 = Math.max.apply(null, xs), Z0 = Math.min.apply(null, zs), Z1 = Math.max.apply(null, zs), e = Math.max.apply(null, paredes.map(function (w) { return num(w.espessura, 0); })) / 2, rc = geo(par, "recuoEspera") + e;
    var lados = [{ x: X0 - rc, z: p.z, d: p.x - X0 }, { x: X1 + rc, z: p.z, d: X1 - p.x }, { x: p.x, z: Z0 - rc, d: p.z - Z0 }, { x: p.x, z: Z1 + rc, d: Z1 - p.z }];
    /* com a LINHA DA REDE desenhada, a espera sai do lado que olha para ela (o ramal até a caixa fica curto) */
    var LR = dep("HidRede", "./hidrede.js");
    if (LR && arr(redes).length) lados.forEach(function (q) { q.dRede = Math.min.apply(null, redes.map(function (r) { var pj = LR._int.projetar(LR._int.linha(r.pontos), q); return pj ? pj.d : Infinity; })); });
    /* ⚠ empate na distância à linha (a rede proposta corre à mesma distância de todas as faces): vale o lado mais perto do
       ambiente — senão o ramal da suíte atravessava o banheiro vizinho por baixo até o outro lado (correção de 18/10/2026) */
    lados.sort(function (a, b) { return a.dRede != null && Math.abs(a.dRede - b.dRede) > 0.05 ? a.dRede - b.dRede : a.d - b.d; });   // hid:ok 5 cm = empate
    if (Ld) {   /* B2: a espera NUNCA fora do lote — trazida para dentro da caixa da divisa, com o mesmo recuo */
      var lx = Ld.contorno.map(function (q) { return q.x; }), lz = Ld.contorno.map(function (q) { return q.z; }), mg = geo(par, "recuoEspera");
      var cx = Math.max(Math.min.apply(null, lx) + mg, Math.min(Math.max.apply(null, lx) - mg, lados[0].x)), cz = Math.max(Math.min.apply(null, lz) + mg, Math.min(Math.max.apply(null, lz) - mg, lados[0].z));
      return { x: r4(cx), z: r4(cz) };
    }
    return { x: r4(lados[0].x), z: r4(lados[0].z) };
  }

  /* ESPERA LONGE DO TUBO ATRAVESSADO (26/12/2026, tentativa "desviar"): a saída do esgoto caía em cima da descida pluvial da fachada e nenhuma rota servia, porque o
     próprio DESTINO estava dentro do tubo. A espera anda ao longo da parede mais perto (5 em 5 cm, até 1,50 m para cada lado) até caber com a folga; só para um lugar de
     fora da edificação e dentro do lote. ⚠ Prefere o lado de FORA do grupo de aparelhos (`pts`): com a saída ENTRE a bacia e a caixa sifonada o tronco corre nos dois
     sentidos e a junção de 45° da caixa não cabe. Devolve o ponto novo ou null (já estava livre, ou não há lugar: fica o que era). */
  function esperaLivreDeTubo(pE, vols, paredes, estado, par, rE, pts) {
    var HIe = HI(); if (!pE || !arr(vols).length || !HIe || !HIe.dentro) return null;
    var fol = num(HR() && HR().GEO && HR().GEO.folga, 0);
    var w = null, wd = Infinity; arr(paredes).forEach(function (p) { var d = distSeg(pE, p.p1, p.p2); if (d < wd) { wd = d; w = p; } }); if (!w) return null;
    var tx = w.p2.x - w.p1.x, tz = w.p2.z - w.p1.z, Lw = Math.sqrt(tx * tx + tz * tz); if (!(Lw > EPS)) return null; tx /= Lw; tz /= Lw;
    function livre(q) { return !vols.some(function (v) { var dx = q.x - v.cx, dz = q.z - v.cz; return Math.abs(dx * v.ux + dz * v.uz) < v.hl + rE + fol && Math.abs(-dx * v.uz + dz * v.ux) < v.hw + rE + fol; }); }
    if (livre(pE)) return null;
    var Ld = HIe.lote ? HIe.lote(estado) : null, pende = 0; arr(pts).forEach(function (q) { pende += (pE.x - q.x) * tx + (pE.z - q.z) * tz; });
    function lado(s) {
      for (var k = 1; k <= 30; k++) {   // hid:ok até 1,50 m, passo de 5 cm
        var q = { x: r4(pE.x + tx * s * 0.05 * k), z: r4(pE.z + tz * s * 0.05 * k), k: k };   // hid:ok passo de 5 cm
        if (livre(q) && !HIe.dentro(estado, q, { parametros: par }).dentro && !HIe._int.cruzaDentro(estado, pE, q, {}) && (!Ld || HIe._int.dentroPoli(q, Ld.contorno))) return q;
      }
      return null;
    }
    var fora = lado(pende >= 0 ? 1 : -1), dentroG = lado(pende >= 0 ? -1 : 1);
    return fora && (!dentroG || fora.k <= 2 * dentroG.k + 2) ? fora : dentroG;   // hid:ok o lado de fora vale até o dobro do deslocamento (+10 cm)
  }
  /* ESPERA DEPOIS DOS APARELHOS (08/11/2026 — ESGOTO_VOLTA do tanque na CASA, CASA-AQ, CASA-CAIXA e CASA-COMPLETA): sem bacia, a espera nasce no pé da
     perpendicular do ponto de água; o tanque fica na MESMA linha dela (ou depois, no sentido da rede). O ramal do tanque só entra no tronco por junção de
     45° a favor do fluxo, a uma folga da raiz (HidRota folgaJuncao = chanfro + 2 × margemNo): sem essa folga a junção ia para o outro lado da raiz e o
     tubo do tanque andava 26 cm para trás e voltava (gancho). Aqui a espera anda ao longo da parede, no sentido em que o ramal dela segue até a linha da
     rede, até ficar uma folga DEPOIS do último tanque. `tanques` = os pontos de esgoto dos tanques; `p` = o ponto de água de onde a espera saiu (dá a
     normal da parede). Só age no caso do gancho (o tanque na linha da espera ou até 2 × folga depois dela) e só para um lugar livre (fora de ambiente, sem parede por
     dentro do caminho nem encostada, com a linha da rede ao alcance e dentro do lote). Devolve o novo ponto ou null (nada a mudar / não há lugar seguro: fica a espera de antes). */
  function esperaDepoisDosAparelhos(pE, p, tanques, redes, paredes, par, estado, outros) {
    var HIe = HI(), LRe = dep("HidRede", "./hidrede.js"), Gr = HR() && HR().GEO;
    if (!HIe || !HIe._int || !LRe || !LRe._int || !Gr || !arr(tanques).length || !arr(redes).length) return null;
    var q = null;
    arr(redes).forEach(function (r) {
      if (!r || arr(r.pontos).length < 2) return;
      var pj = LRe._int.projetar(LRe._int.linha(r.pontos), pE, function (a, b) { return !HIe._int.cruzaDentro(estado, a, b, {}); });
      if (pj && (!q || pj.d < q.d - EPS)) q = pj;
    });
    var L = q ? d2(q, pE) : 0, Ln = d2(pE, p);
    if (!(L > EPS) || !(Ln > EPS)) return null;
    var u = { x: (q.x - pE.x) / L, z: (q.z - pE.z) / L }, n = { x: (pE.x - p.x) / Ln, z: (pE.z - p.z) / Ln };
    var un = u.x * n.x + u.z * n.z, tx = u.x - un * n.x, tz = u.z - un * n.z, Lt = Math.sqrt(tx * tx + tz * tz);
    if (Lt < 0.5) {   // hid:ok o ramal da espera até a rede sai perpendicular à parede: o sentido vem do tronco do ambiente
      /* ⚠ A REDE SAI DE FRENTE (27/12/2026, área de serviço com máquina e tanque na mesma parede): o "depois" é para longe dos outros aparelhos — o tronco vem deles
         (da caixa sifonada da máquina) e corre ao longo da parede até a espera. Com a espera na linha do tanque o ramal dele andava contra o tronco e voltava (giro de 180°) */
      var os = arr(outros); if (!os.length) return null;
      var mx = 0, mz = 0; os.forEach(function (c) { mx += c.x / os.length; mz += c.z / os.length; });
      tx = -n.z; tz = n.x; var pj0 = (pE.x - mx) * tx + (pE.z - mz) * tz;
      if (Math.abs(pj0) < 0.3) return null;   // hid:ok 30 cm: os outros aparelhos na linha da espera, sem lado definido
      if (pj0 < 0) { tx = -tx; tz = -tz; } Lt = 1;
    }
    tx /= Lt; tz /= Lt;
    var folga = num(par && par.chanfro, Gr.chanfro) + 2 * num(par && par.margemNo, Gr.margemNo), falta = 0;
    arr(tanques).forEach(function (c) { falta = Math.max(falta, (c.x - pE.x) * tx + (c.z - pE.z) * tz + folga); });
    if (!(falta > EPS)) return null;
    /* ⚠ SÓ O CASO DO GANCHO: ele existe com o tanque na linha da espera ou logo depois dela (falta ≤ 2 × folga). Tanque mais longe ao longo da parede já
       entra no tronco por junção a favor do fluxo, sem gancho — e mover a espera até ele a levava longe (sala de 6 m, tanque em x = 4,2, rede em x = 4,8:
       a espera andava 4,11 m e criava volta de 265°). Nesse caso fica a espera de antes. */
    if (falta > 2 * folga + EPS) return null;
    var nova = { x: r4(pE.x + tx * falta), z: r4(pE.z + tz * falta) };
    /* o novo lugar tem de ser tão bom quanto o de esperaFora: fora de qualquer cômodo, sem parede por dentro do caminho e com a linha da rede ao alcance
       (o ramal da nova espera até a projeção dela na rede não cruza a edificação). Sem lugar livre: fica a espera de antes. */
    if (HIe.dentro(estado, nova, { parametros: par }).dentro) return null;
    if (HIe._int.cruzaDentro(estado, pE, nova, {})) return null;
    var q2 = null;
    arr(redes).forEach(function (r) {
      if (!r || arr(r.pontos).length < 2) return;
      var pj = LRe._int.projetar(LRe._int.linha(r.pontos), nova, function (a, b) { return !HIe._int.cruzaDentro(estado, a, b, {}); });
      if (pj && (!q2 || pj.d < q2.d - EPS)) q2 = pj;
    });
    if (!q2 || HIe._int.cruzaDentro(estado, nova, q2, {})) return null;
    /* folga das paredes: a espera nova fica a meia espessura + o raio da caixa de inspeção (no máximo 0,15 m) + folgaParede do eixo de qualquer parede.
       (Conta de antes desta revisão, mantida: a espera de esperaFora com a rede recua só recuoEspera da face e não tem o raio inteiro da caixa, 0,30 m.) */
    var rCI = num(BI() && BI().PECAS && BI().PECAS.caixa_inspecao ? BI().PECAS.caixa_inspecao.r : 0, 0), fp = HIe.GEO_IMP ? num(HIe.GEO_IMP.folgaParede, 0) : 0;
    if (paredes.some(function (w) { return distSeg(nova, w.p1, w.p2) < num(w.espessura, 0) / 2 + Math.min(rCI, 0.15) + fp - EPS; })) return null;   // hid:ok o raio da caixa limitado a 0,15 m: a conta de antes
    /* com o lote no modelo, a mesma regra final de posicaoExterna chamada como esperaFora a chama com a rede (sem raio): dentro da divisa e a folgaParede da borda */
    var Ld = HIe.lote ? HIe.lote(estado) : null;
    if (Ld) {
      var cL = Ld.contorno, dB = Infinity;
      for (var i = 0; i < cL.length; i++) dB = Math.min(dB, distSeg(nova, cL[i], cL[(i + 1) % cL.length]));
      if (!HIe._int.dentroPoli(nova, cL) || dB < fp - EPS) return null;
    }
    return nova;
  }

  /* o caminho em planta do esgoto que nasce em q, seguindo os tubos da opção (p1 → p2), passando pelas caixas, até o destino Pd (HidAmbiente.ligar: o ralo seco do box e o lavatório que voltam — a régua do ESGOTO_VOLTA do auditor) */
  function caminhoPlantaEs(ops, q, Pd, caixa, maisPerto, saida) {
    var ts = vivas(ops).filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto" && o.p1 && o.p2; }), L = 0, P = { x: q.x, z: q.z }, guard = 0, vistos = {};
    var perto = function (a, b, r) { return Math.hypot(a.x - b.x, a.z - b.z) <= r; };
    /* a caixa do outro lado: o tubo passa a 15 cm do destino a caminho dela e continua (a caixa posta à mão, revisão 09/11/2026). Só chegou depois de passar pela caixa; se ele nunca vai à caixa, vale a primeira passagem */
    var passouCx = false, L0 = null, chegou = function () { if (!caixa || passouCx) return true; if (L0 == null) L0 = L; return false; };
    /* o giro acumulado em planta: a régua de meia-volta do auditor (ESGOTO_VOLTA) */
    var hd = null, giro = 0, gMax = 0, passo = function (a, b) { var Lp = Math.hypot(b.x - a.x, b.z - a.z); if (Lp < 0.01 || (hd == null && saida && saida.semToco && Lp < 0.08)) return; var h = Math.atan2(b.z - a.z, b.x - a.x); if (hd != null) { var dg = h - hd; while (dg > Math.PI) dg -= 2 * Math.PI; while (dg < -Math.PI) dg += 2 * Math.PI; giro += dg; gMax = Math.max(gMax, Math.abs(giro)); } hd = h; };   // hid:ok 1 cm: o toco não tem direção; semToco: os 5 cm da saída do lavatório até a prumada DENTRO da parede não são giro (davam 180° a mais)
    while (guard++ < 200) {   // hid:ok anti-laço
      var t = ts.filter(function (u) { return !vistos[u.id] && perto(u.p1, P, 0.15); }).sort(function (a, b) { return maisPerto ? d2(a.p1, P) - d2(b.p1, P) : 0; })[0];   // hid:ok 15 cm: a saída do ralo/da caixa (raio de captura); maisPerto (a medida do lavatório, igual à do auditor): o trecho que COMEÇA mais perto (o do mictório a 12 cm não vale mais que a continuação a 7 cm). A troca do ralo do box segue com a medida dela
      if (!t) break; vistos[t.id] = 1; L += Math.hypot(t.p2.x - t.p1.x, t.p2.z - t.p1.z); passo(t.p1, t.p2); P = { x: t.p2.x, z: t.p2.z };
      var naCx = caixa && perto(P, caixa, 0.15);   // hid:ok captura da caixa
      if (perto(P, Pd, 0.35) && !naCx && chegou()) break;   // hid:ok o destino (a caixa de inspeção / o ponto)
      if (naCx) { if (saida && saida.giroCx == null) saida.giroCx = gMax * 180 / Math.PI; passouCx = true; P = { x: caixa.x, z: caixa.z }; continue; }   // hid:ok radianos para graus
      var seg = ts.filter(function (u) { if (vistos[u.id]) return false; var ax = u.p2.x - u.p1.x, az = u.p2.z - u.p1.z, L2 = ax * ax + az * az; if (!(L2 > 0)) return false; var k = ((P.x - u.p1.x) * ax + (P.z - u.p1.z) * az) / L2; return k > 0 && k < 1 && Math.hypot(u.p1.x + ax * k - P.x, u.p1.z + az * k - P.z) <= 0.02; })[0];   // hid:ok 2 cm
      if (seg) { vistos[seg.id] = 1; L += Math.hypot(seg.p2.x - P.x, seg.p2.z - P.z); passo(P, seg.p2); P = { x: seg.p2.x, z: seg.p2.z }; if (perto(P, Pd, 0.35) && chegou()) break; }   // hid:ok o destino
    }
    if (saida) saida.giro = gMax * 180 / Math.PI;
    return caixa && !passouCx && L0 != null ? L0 : L;
  }

  /* o pé da linha da rede para um ponto (onde o HidRede.gerar põe a caixa de inspeção da espera): o mesmo projetar, com a preferência pela área externa.
     Sem linha da rede desenhada: null */
  function pePeDaRede(estado, P) {
    var HIe = HI(), LRe = dep("HidRede", "./hidrede.js"), q = null;
    if (!LRe || !LRe._int) return null;
    arr(estado && estado.hidRedes).forEach(function (r) {
      if (!r || arr(r.pontos).length < 2) return;
      var aceita = HIe && HIe._int && !r.lateral ? function (a, b) { return !HIe._int.cruzaDentro(estado, a, b, {}); } : null;
      var pj = LRe._int.projetar(LRe._int.linha(r.pontos), P, aceita);
      if (pj && (!q || pj.d < q.d - EPS)) q = pj;
    });
    return q ? { x: q.x, z: q.z } : null;
  }
  /* ---------------------------------------------------------- GRAFO DO ESGOTO TRAÇADO */
  function grafoEs(trechos) {
    var nos = [], TOL = BI().TOL;
    function no(p) { for (var i = 0; i < nos.length; i++) if (d3(nos[i], p) <= TOL) return i; nos.push({ x: p.x, y: p.y, z: p.z, sai: [], entra: [] }); return nos.length - 1; }
    var E = trechos.map(function (t, i) { var a = no(t.p1), b = no(t.p2); nos[a].sai.push(i); nos[b].entra.push(i); return { t: t, a: a, b: b, L: d3(t.p1, t.p2) }; });
    /* caminho a jusante a partir de um nó: [{ e, s0 (distância acumulada no início do trecho) }] */
    function jusante(n0) { var out = [], n = n0, s = 0, guarda = 0; while (nos[n].sai.length && guarda++ < E.length + 1) { var ei = nos[n].sai[0], e = E[ei]; out.push({ e: e, s0: s }); s += e.L; n = e.b; } return out; }
    function noPerto(p, r) { var m = null, dm = INF; nos.forEach(function (q, i) { var d = d3(q, p); if (d < dm) { dm = d; m = i; } }); return dm <= r ? m : null; }
    function noEmPlanta(p, r, yMax) { var m = null, dm = INF; nos.forEach(function (q, i) { var d = d2(q, p); if (q.y <= yMax + EPS && d < dm - EPS) { dm = d; m = i; } }); return dm <= r ? m : null; }
    /* o nó da PEÇA que leva a jusante (a saída dela): dentro da captura, com tubo saindo — sem o toco interno (o "laço" que a
       árvore do esgoto não aceita), o nó mais perto do centro podia ser a ponta de uma ENTRADA, sem caminho a jusante */
    function noSaidaEm(p, r, yMax) { var m = null, dm = INF; nos.forEach(function (q, i) { var d = d2(q, p); if (q.sai.length && q.y <= yMax + EPS && d <= r + EPS && d < dm - EPS) { dm = d; m = i; } }); return m; }
    return { nos: nos, E: E, jusante: jusante, noPerto: noPerto, noEmPlanta: noEmPlanta, noSaidaEm: noSaidaEm };
  }

  /* ======================================================= LIGAR */
  function ligar0(e) {
    e = e || {};
    var estado0 = e.estado || {}, avaliarFam = e.avaliarFam, ops0 = arr(e.ops), par = e.parametros || {}, K = HK(), B = BI(), H = HR();
    var out = { ok: false, ambiente: null, ops: [], avisos: [], pendencias: [], decisoes: [], rota: null, caixaSifonada: null, ventilacao: null, normas: [], descartadas: [] };
    function pend(chave, motivo, els, acao) { out.pendencias.push({ chave: chave, motivo: motivo, texto: motivo, elementos: arr(els), acao: acao || null }); }
    function aviso(t, els, acao) { out.avisos.push({ texto: t, elementos: arr(els), acao: acao || null }); }
    /* a decisão com o mesmo id ganha o complemento (o texto-base aparece uma vez só) */
    function decide(id, extra) {
      var ja = out.decisoes.filter(function (d) { return d.id === id; })[0];
      if (ja) { if (extra) ja.texto += " " + extra; return; }
      var D = dep("HidKitDados", "./hidkitdados.js");
      out.decisoes.push({ id: id, texto: (((D && D.decisoes && D.decisoes[id]) || "") + (extra ? " " + extra : "")).replace(/^\s+/, "") });
    }
    if (!K || !B || !H || !BE()) { pend("amb.motores", "motores do traçado não carregados (HidKit, BimInst, HidRota, BimEdit)"); return out; }
    var M = membros(estado0, avaliarFam, ops0, e.famInst, par);
    if (!M || !M.fams.length) { pend("amb.aparelho", "aparelho " + e.famInst + " não está no modelo ou não é aparelho sanitário"); return out; }
    if (!M.piso.ok) { pend("amb.piso", M.piso.motivo); return out; }
    var ids = M.fams.map(function (f) { return String(f.id); }), ambId = M.id, piso = M.piso.y;
    out.ambiente = { id: ambId, aparelhos: ids, piso: piso, origemPiso: M.piso.origem, bim: M.bim ? M.bim.id : null };

    M.duplicados.forEach(function (d) { aviso("aparelho DUPLICADO: " + d.id + " está em cima de " + d.de + " (o mesmo " + d.tipo.replace(/_/g, " ") + " posto duas vezes) — ficou fora do traçado; remova a duplicada", [d.id, d.de], { tipo: "remover", ids: [d.id], texto: "Remover a duplicada (" + d.id + ")" }); });
    /* 1) o modelo LIMPO (sem as esperas dos kits nem o "ligar" anterior) */
    /* par.manter: as peças que a pessoa ajustou ou travou neste cômodo (js/hidmanter.js) — não saem na limpeza */
    var limpar = limpeza(ops0, ids, ambId).filter(function (o) { return !(par.manter && par.manter[String(o.id)]); });
    /* ⚠ O CHUVEIRO EM DOBRO AO TRAÇAR DE NOVO (29/12/2026, achado no pedido 261). Roteiro do defeito: no 1º Traçar o chuveiro "sobe reto": a espera do kit some e a subida desce até o
       ramal (kitVirado). No 2º, o ponto do chuveiro saía da 1ª op da subida (1,20 m), e não do que está no modelo (0,63 m): o ramal novo subia até 1,20 m POR CIMA da subida que já estava
       lá. Tubo em dobro no desenho e no orçamento e, com o ramal alto, ponta solta. Antes de traçar, a espera e a subida voltam a ser as do kit, e o traçado decide de novo se sobe reto:
       o 2º Traçar sai igual ao 1º. Quem a pessoa ajustou (par.manter) e a subida cuja água ficou não mudam. */
    var todasV = K.achatar(ops0), estV = null, voltou = {};   /* voltou: a subida de antes (kitVirado) não entra no roteador, que lê as ops uma a uma e a tomava por obstáculo */
     if (todasV.some(function (o) { return o && o.kitVirado && /-ch-sobe$/.test(txt(o.id)); })) ids.forEach(function (fid) {
      estV = estV || BE().aplicar(ops0.concat(limpar));
      var eh = function (o, re) { return o && o.op === "trecho" && String(o.kit) === String(fid) && o.p1 && o.p2 && re.test(txt(o.id)); }, todas = todasV;
      var sobes = todas.filter(function (o) { return eh(o, /-ch-sobe$/); }), ult = sobes[sobes.length - 1]; if (!ult || !ult.kitVirado || (par.manter && par.manter[String(ult.id)])) return;
      var sO = sobes.filter(function (o) { return !o.kitVirado; }).pop(), eO = todas.filter(function (o) { return eh(o, /-ch-espera$/) && !o.kitVirado; }).pop(); if (!sO || !eO) return;
      var trs = arr(estV.instalacoes && estV.instalacoes.trechos), vivo = trs.filter(function (t) { return String(t.id) === String(ult.id); })[0];
      if (!vivo || trs.some(function (t) { return String(t.id) === String(eO.id); })) return;
      var pe = vivo.p1.y <= vivo.p2.y ? vivo.p1 : vivo.p2, peO = sO.p1.y <= sO.p2.y ? sO.p1 : sO.p2, topo = pe === vivo.p1 ? vivo.p2 : vivo.p1;
      if (d2(pe, peO) > 0.002 || topo.y - peO.y < 0.02) return;   // hid:ok 2 mm: o aparelho não saiu do lugar; 2 cm: sobra tubo entre o pé e o registro
      if (trs.some(function (t) { return t.sistema === "agua_fria" && String(t.id).indexOf("k" + fid + "-") !== 0 && [t.p1, t.p2].some(function (q) { return d2(q, pe) <= B.TOL && Math.abs(q.y - pe.y) <= B.TOL; }); })) return;
      var nS = copia(sO), nE = copia(eO); nS.p1 = copia(peO); nS.p2 = { x: topo.x, y: topo.y, z: topo.z }; nS.dn = vivo.dn; nE.dn = vivo.dn;
      limpar.push(nS, nE); voltou[String(nS.id)] = 1;
    });
    /* 1b) REAPROVEITA a caixa sifonada / o ralo que o usuário pôs como FAMÍLIA no cômodo: vira a peça do traçado NO MESMO lugar e
       com o mesmo id (o traçado liga tubo em peça pelo cilindro de captura; a família só pelo ponto exato de cada conector).
       ⚠ ambParte "reaproveitada": o religar não a apaga (é do usuário) */
    var poli0 = M.bim && M.bim.calc ? M.bim.calc.contorno : null, reaproveitadas = [];
    /* 1a) O ESGOTO QUE O USUÁRIO JÁ LIGOU (js/hidjaligado.js, 22/12/2026): os aparelhos prontos não entram na rota do esgoto, e a caixa em que chega
       tubo dele NÃO vira peça — a peça genérica tem as bocas em outro lugar e soltava os tubos (t464, t486 e t454 no banheiro do Rogério) */
    var JL = par.esgotoLigado || null, jaAp = (JL && JL.aparelhos) || {}, jaPc = (JL && JL.pecas) || {}, caixaPronta = null, baciaPronta = null, caixaMovel = null, lateraisRalo = [];
    dispositivosFamilia(estado0).forEach(function (q) {
      if (q.tipo !== "caixa_sifonada" && q.tipo !== "ralo_sifonado" && q.tipo !== "ralo_seco") return;
      var f = q.f, dentro = poli0 ? K._int.ambienteDe({ ambientes: [{ calc: { contorno: poli0 } }] }, f) : M.fams.some(function (a) { return d2(a, f) <= geo(par, "raioAmbiente") && M.enxerga(a, f); });
      if (!dentro || Math.abs(num(f.y, 0) - piso) > geo(par, "margemNo") * 2) return;
      /* RALO DE SAÍDA LATERAL (26/12/2026): a FAMÍLIA fica — virar a peça genérica trocava o bocal de lado do produto por uma saída no centro. O conector dele entra no traçado depois da caixa
         (passo 3b), com o toco na direção do bocal (js/hidligar.js tocoLateral) */
      /* ⚠ só o ralo SECO. O SIFONADO lateral segue a regra de sempre (vira a peça do traçado) — decisão da coordenação, 26/12/2026: ligado direto no ramal ele pede ventilação própria, e passando
         pela caixa sifonada o esgoto faz fecho hídrico duplo. A ligação à mão (js/hidligar.js) sai pelo bocal de lado. */
      var LGl = dep("HidLigar", "./hidligar.js");
      if (q.tipo === "ralo_seco" && (f.famId === "hid-ralo" || f.famId === "hid-tg-ralo-quadrado") && LGl && LGl.tocoLateral && LGl.tocoLateral(estado0, avaliarFam, q.id, null, "x")) {
        if (!jaPc[q.id] && !jaAp[q.id]) lateraisRalo.push({ id: String(q.id), f: f });
        return;
      }
      if (jaPc[q.id]) {
        if (q.tipo !== "ralo_seco" && !caixaPronta) caixaPronta = { id: q.id, peca: q.tipo, sistema: "esgoto", dn: dnPecaDe(f, q.tipo), x: r4(num(f.x, 0)), y: r4(num(f.y, 0)), z: r4(num(f.z, 0)), f: f };
        return;
      }
      if (q.tipo === "ralo_sifonado" && f.famId === "hid-ralo" && LGl && LGl.tocoLateral && LGl.tocoLateral(estado0, avaliarFam, q.id, null, "x")) decide("amb.ralo_sifonado_lateral." + q.id, "Ralo sifonado " + q.id + " de saída lateral: no automático vira a peça padrão, com saída no centro (direto no ramal pediria ventilação; pela caixa sifonada, fecho duplo). Para sair pelo bocal de lado, ligue à mão.");
      limpar.push({ op: "apagar", id: q.id, amb: ambId, ambParte: "reaproveitada" });
      /* a tentativa "caixa sifonada em outro lugar" (js/hidkitui.js TENTATIVAS): a caixa do usuário sem tubo nenhum dele sai daqui e a busca do melhor ponto a repõe com o mesmo id */
      if (par.moverCaixaSifonada && q.tipo === "caixa_sifonada" && !caixaMovel) { caixaMovel = { id: q.id, x: r4(num(f.x, 0)), z: r4(num(f.z, 0)) }; return; }
      limpar.push({ op: "peca", id: q.id, peca: q.tipo, sistema: "esgoto", dn: dnPecaDe(f, q.tipo), x: r4(num(f.x, 0)), y: r4(num(f.y, 0)), z: r4(num(f.z, 0)), amb: ambId, ambParte: "reaproveitada", deFamilia: { famId: f.famId, tipoId: f.tipoId } });
      reaproveitadas.push({ id: q.id, tipo: q.tipo });
    });
    if (reaproveitadas.length) decide("amb.reaproveitada", "Aproveitou o que já estava no cômodo: " + reaproveitadas.map(function (r) { return r.tipo.replace(/_/g, " ") + " " + r.id; }).join(", ") + " (a família virou a peça do traçado no mesmo lugar, com o mesmo id).");
    out.reaproveitadas = reaproveitadas;
    var opsLimpo = ops0.concat(limpar), estado = BE().aplicar(opsLimpo);
    var ctx = NN().contexto(), NR = Norma(ctx), novas = [];
    var obstTodos = H.obstaculosDoBim(estado, avaliarFam), obst = noPavimento(obstTodos, piso, par), paredes = obst.paredes;
    /* ⚠ a pia/o tanque do kit têm a TORNEIRA (outra família) dentro do envelope deles (o envelope da pia inclui os metais):
       o tubo que chega no ponto da torneira "atravessava a pia" e a estratégia caía. O volume deles sai da busca (o esgoto
       corre no piso e a água na parede, atrás da face — nenhum dos dois passa por dentro da bancada) */
    var semVolume = {}; vivas(opsLimpo).forEach(function (o) { if (o.op === "familia" && o.kitParte === "torneira") semVolume[String(o.kit)] = 1; });
    /* o aparelho DUPLICADO (fora do traçado) também não é obstáculo: o tubo da bacia que fica atravessava a cópia dela */
    M.duplicados.forEach(function (d) { semVolume[d.id] = 1; });
    /* a peça de DESTINO posta como família (caixa sifonada, ralo, caixa de gordura, caixa de inspeção — do OrçaPRO ou da
       biblioteca do escritório) nunca é obstáculo da rota que vai até ela (ao vivo, 18/10/2026: todas as rotas "atravessavam"
       a família do escritório e o ambiente saía com 0 tubo) */
    dispositivosFamilia(estado).forEach(function (q) { semVolume[q.id] = 1; });
    obst.familias = arr(obst.familias).filter(function (v) { return !semVolume[String(v.id)]; });
    /* ADM-003 (19/12/2026, o Rogério: "desvia o ramal de água fria do banheiro de cima") — a coluna RESERVADA do barrilete (js/hidbarrilete.js,
       reservas): o prumo Q onde a espera do térreo sobe pela parede e o trecho dela na parede do térreo entram como VOLUME PROIBIDO (o mesmo da
       louça), com o raio da coluna + a folga livre. ⚠ Volume e não tubo: um tubo de água fria temporário seria lido como coluna existente
       (destino do cômodo, linha 'cols') e o ramal ligaria nele — o anel que a folga existe para impedir */
    arr(par.reservasBarrilete).forEach(function (rv, iR) {
      if (!rv || !rv.Q || !rv.E || !(num(rv.y1, 0) > num(rv.y0, 0))) return;
      var m = num(rv.r, 0) + num(rv.folga, 0), ex = rv.E.x - rv.Q.x, ez = rv.E.z - rv.Q.z, LE = Math.sqrt(ex * ex + ez * ez), id0 = "reserva-bar-" + (rv.espera || iR);
      if (!(m > 0)) return;
      obst.familias.push({ id: id0, famId: "reserva-barrilete", cx: rv.Q.x, cz: rv.Q.z, ux: 1, uz: 0, hl: m, hw: m, y0: rv.y0 - m, y1: rv.y1 });
      if (LE > EPS) obst.familias.push({ id: id0 + "-h", famId: "reserva-barrilete", cx: (rv.Q.x + rv.E.x) / 2, cz: (rv.Q.z + rv.E.z) / 2, ux: ex / LE, uz: ez / LE, hl: LE / 2 + m, hw: m, y0: rv.y0 - m, y1: rv.y0 + m });
    });
    /* DESVIAR DOS TUBOS (26/12/2026): os tubos que o traçado anterior ATRAVESSOU (js/hidtracoinv.js I7) entram como VOLUME PROIBIDO nesta tentativa. ⚠ Só os
       que cruzaram, e só na tentativa: com todo tubo do modelo proibido sempre, o ramal que precisa passar entre eles não achava caminho e o cômodo saía vazio.
       O tubo inclinado vai em pedaços de até 50 cm, senão a caixa dele fechava a altura toda. O do próprio cômodo não entra (vai ser refeito).
       A folga até o volume é a do roteador (HidRota GEO.folga), não se soma outra aqui. */
    if (arr(par.desviarTubos).length) {
      var idsDv = {}; par.desviarTubos.forEach(function (id) { idsDv[String(id)] = 1; });
      arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
        if (!t || !idsDv[String(t.id)] || !t.p1 || !t.p2 || String(t.id).indexOf(ambId + "-") === 0) return;
        var rT = raio(num(t.dn, 0)), dx = t.p2.x - t.p1.x, dy = t.p2.y - t.p1.y, dz = t.p2.z - t.p1.z, Lh = Math.sqrt(dx * dx + dz * dz), nT = Math.max(1, Math.ceil(Lh / PEDACO_DESVIO));
        for (var iT = 0; iT < nT; iT++) {
          var f0 = iT / nT, f1 = (iT + 1) / nT, yA = t.p1.y + dy * f0, yB = t.p1.y + dy * f1;
          obst.familias.push({ id: String(t.id) + "~" + iT, famId: "tubo-existente", cx: t.p1.x + dx * (f0 + f1) / 2, cz: t.p1.z + dz * (f0 + f1) / 2, ux: Lh > EPS ? dx / Lh : 1, uz: Lh > EPS ? dz / Lh : 0, hl: Lh / nT / 2 + rT, hw: rT, y0: Math.min(yA, yB) - rT, y1: Math.max(yA, yB) + rT });
        }
      });
    }
    /* ⚠ A DESCIDA DO VIZINHO DE PAREDE (27/12/2026, área gourmet): a pia do outro lado da parede ainda não tinha tubo quando o banheiro era traçado, e o ramal dele ocupava o único
       lugar por onde a descida dela passa; as duas ficavam encostadas. A saída de esgoto na parede de quem é de outro cômodo, ainda sem tubo, reserva a prumada até o enchimento */
    (function () {
      var daqui = {}, Kv = dep("HidKit", "./hidkit.js"); M.fams.concat(M.duplicados, dispositivosFamilia(estado)).forEach(function (f) { daqui[String(f.id)] = 1; }); if (!Kv || !Kv._int) return;
      var trsV = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === "esgoto" && t.p1 && t.p2; });
      arr(estado.familias).forEach(function (f) {
        if (daqui[String(f.id)] || Math.abs(num(f.y, 0) - piso) > 1) return;   // hid:ok 1 m: o mesmo pavimento
        var cs = []; try { cs = Kv._int.conectores(avaliarFam, f); } catch (eV) { return; }
        var n = { x: -Math.sin(num(f.rotY, 0)), z: -Math.cos(num(f.rotY, 0)) };   /* a normal que entra na parede */
        cs.forEach(function (c) {
          if (c.sistema !== "esgoto" || !(c.y > piso + 0.15)) return;   // hid:ok 15 cm: saída na parede (a do piso não desce por ela)
          if (trsV.some(function (t) { return String(t.id).indexOf("k" + f.id + "-") !== 0 && Math.min(t.p1.y, t.p2.y) < piso - 0.12 && d2(t.p1, t.p2) < 0.02 && d2(t.p1, c) < 0.1; })) return;   // hid:ok a descida já existe até o enchimento (12 cm abaixo do piso, a 10 cm do ponto) e o tubo já é obstáculo; a do kit para 15 cm abaixo do piso e ainda vai crescer: não conta
          var rV = raio(num(c.dn, 0) > 0 ? c.dn : 50), e = 0.05;   // hid:ok 5 cm: o quanto a descida entra na parede; ponto sem DN: o da pia e do tanque, 50
          obst.familias.push({ id: String(f.id) + "~descida", famId: "descida-vizinho", cx: c.x + n.x * e / 2, cz: c.z + n.z * e / 2, ux: n.x, uz: n.z, hl: e / 2 + rV + 0.03, hw: rV + 0.03, y0: piso - 0.5, y1: c.y });   // hid:ok 3 cm livres de montagem; 50 cm: passa do enchimento
        });
      });
    })();
    /* ⚠ a VIGA BALDRAME não entra como obstáculo do traçado em planta (no térreo a faixa do esgoto vai até o fundo e a viga
       barrava qualquer saída do ambiente): ela é tratada depois — por baixo (o traçado desce) ou atravessando (furo marcado) */
    var LRb = dep("HidRede", "./hidrede.js"), idsBald = {};
    if (LRb) LRb.baldrames(estado, par).lista.forEach(function (b) { idsBald[b.id] = 1; });
    obst.vigas = arr(obst.vigas).filter(function (v) { return !idsBald[v.id]; });
    var bases = obstTodos.paredes.map(function (w) { return num(w.base, 0); }), baseObra = bases.length ? Math.min.apply(null, bases) : piso;
    var terreo = par.terreo != null ? !!par.terreo : (piso - baseObra) < geo(par, "peDireito") / 2;
    out.ambiente.terreo = terreo;

    /* 2) aparelhos do HidRota: conectores reais, menos o que o kit resolve (válvula = ramal exclusivo; chuveiro = espera lateral) */
    var kitOps = vivas(opsLimpo).filter(function (o) { return o.kit != null && ids.indexOf(String(o.kit)) >= 0; });
    var aparelhos = [], tipos = {}, baciaEs = null, recept = [], esperaCh = {}, aparentes = [];
    /* LAVATÓRIO DIRETO AO RAMAL (08/11/2026): o ligar0 acha que o esgoto do lavatório ia à caixa sifonada e dali ao destino dando a volta (out.lavVolta) e o
       ligar refaz o ambiente com par._lavDireto = os ids — o lavatório (sifão próprio, NBR 8160) entra no ramal por junção de 45°, como o tanque */
    var lavDiretos = {}; arr(par._lavDireto).forEach(function (id) { lavDiretos[String(id)] = 1; });
    function direto(id, tipo) { return !!lavDiretos[String(id)] && !!H.SIFAO_PROPRIO && !!H.SIFAO_PROPRIO[tipo] && tipo === "lavatorio"; }
    /* ⚠ PONTO DE PAREDE LONGE DA PAREDE (20/10/2026, e2e-hid-tracar): a normal `parede` do conector supõe a louça ENCOSTADA (o
       fundo dela = a face da parede). A bacia posta a 30 cm da parede deixava o eixo "embutido" no ar, atrás dela: o ramal saía
       da parede a 1,81 m e chegava aparente por cima/atrás da louça (na planta, o ø20 sobre a bacia).
       FRENTE H1 (20/10/2026): com parede atrás (até paredeAtrasMax), o eixo embutido vai para a parede DE VERDADE — a distância
       do ponto até a face dela entra no `d` da normal, e o HidRota (normEntrada) põe a descida embutida na projeção do ponto;
       só o toco horizontal, na altura do ponto, sai da parede até ele. A espera e o registro do ambiente não mudam (o ponto
       continua o mesmo; só o eixo embutido deixa de ficar no ar). Sem parede atrás: o AVISO de antes (nunca aparente calado). */
    function pontoLonge(c, f) {
      var n = c.parede, nx = num(n.x, 0), nz = num(n.z, 0), Ln = Math.sqrt(nx * nx + nz * nz); if (!(Ln > EPS_AMB)) return null;
      nx /= Ln; nz /= Ln;
      var d0 = Math.max(0, num(n.d, 0)), melhor = null;
      arr(paredes).forEach(function (w) {
        var wx = w.p2.x - w.p1.x, wz = w.p2.z - w.p1.z, Lw = Math.sqrt(wx * wx + wz * wz); if (!(Lw > EPS_AMB)) return;
        var base = num(w.base, -INF_AMB), topo = base + num(w.altura, INF_AMB); if (c.y < base - B.TOL || c.y > topo + B.TOL) return;
        var den = nx * (-wz) + nz * wx; if (Math.abs(den) < EPS_AMB) return;   /* raio paralelo à parede */
        var qx = w.p1.x - c.x, qz = w.p1.z - c.z, t = (qx * (-wz) + qz * wx) / den, sL = (nx * qz - nz * qx) / den;
        if (sL < -EPS_AMB || sL > 1 + EPS_AMB || t < -B.TOL) return;   /* o raio passa fora do vão da parede, ou ela está à frente */
        var face = Math.max(0, t - num(w.espessura, 0) / 2 / (Math.abs(den) / Lw));
        if (melhor == null || face < melhor) melhor = face;
      });
      var gap = melhor == null ? null : melhor - d0, qual = c.sistema === "esgoto" ? "esgoto" : "água";
      if (gap != null && gap <= B.FACE_TOL) return null;
      if (gap != null && gap <= geo(par, "paredeAtrasMax")) {
        decide("amb.ponto_longe", "O ponto de " + qual + " de " + f.id + " está a " + fcmAmb(gap) + " cm da face da parede: o " + (c.sistema === "esgoto" ? "ramal de descarga sai do sifão por um toco horizontal, na altura do ponto, e desce EMBUTIDO na parede" : "ramal desce EMBUTIDO na parede até a projeção do ponto e sai por um toco horizontal, na altura do ponto, até ele") + ".");
        return { x: n.x, z: n.z, d: r4(melhor) };
      }
      aviso("o ponto de " + qual + " de " + f.id + " não encosta em parede: o " + (c.sistema === "esgoto" ? "esgoto desceria aparente atrás da louça" : "ramal sai da parede e chega aparente atrás/por cima da louça") + " — encoste o aparelho na parede (ou embuta o ponto à mão) e trace de novo", [String(f.id)], { tipo: "mover", ids: [String(f.id)] });
      return null;
    }
    /* N23 EMBUTIDO (26/10/2026 — print do Rogério: o esgoto da cuba descia APARENTE do sifão até o piso). O ponto de esgoto FORA da face
       de trás (a cuba de apoio: a saída da válvula no eixo da cuba; família do catálogo com o sifão no meio) de um aparelho de PAREDE
       (kit com saída de parede: lavatório, cuba, pia, tanque, bancada, mictório) procura a parede atrás dele pela normal da pose: o
       ramal sai do sifão na altura do ponto (a da ficha da louça), entra na parede e desce embutido. Sem parede atrás a até
       paredeAtrasMax (ilha, peça no meio do cômodo): o aviso com o Mover — nunca aparente calado. */
    var HEm = dep("HidEmbutido", "./biminstembutido.js");
    function esgotoDeParede(f, tipo) { var Kt = K.kits()[K.tipoDaFamilia(f.famId, f.tipoId)] || K.kits()[tipo]; return !!(Kt && Kt.esgoto && Kt.esgoto.tipo === "saida_parede"); }
    function pontoForaDaFace(c, f) {
      if (!HEm || !HEm.paredeAtras) return null;
      var rot = num(f.rotY, 0), n = { x: -Math.sin(rot), z: -Math.cos(rot) }, P = HEm.paredeAtras(estado, c, n, { alcance: geo(par, "paredeAtrasMax") });
      var es = c.sistema === "esgoto";
      if (!P) { aviso("o " + (es ? "esgoto" : "ponto de água") + " de " + f.id + (es ? " sai do sifão" : " fica") + " longe de parede (nenhuma a até " + fcmAmb(geo(par, "paredeAtrasMax")) + " cm atrás): " + (es ? "desceria" : "o ramal chegaria") + " aparente — encoste o aparelho na parede, faça um shaft ou marque Instalação aparente", [String(f.id)], { tipo: "mover", ids: [String(f.id)] }); return null; }
      if (es) decide("amb.esgoto_parede", "O esgoto de " + f.id + " sai do sifão a " + f2(c.y - piso) + " m do piso (ponto da ficha da louça) e entra na parede " + P.w.id + " a " + fcmAmb(P.face) + " cm atrás; desce EMBUTIDO até o ramal sob o piso.");
      else decide("amb.agua_parede", "O ponto de água de " + f.id + " (a " + f2(c.y - piso) + " m do piso) fica a " + fcmAmb(P.face) + " cm da parede " + P.w.id + ": o ramal desce EMBUTIDO nela e sai por um toco horizontal, na altura do ponto (o engate da louça).");
      return { x: P.n.x, z: P.n.z, d: P.face };
    }
    /* a parede que recebe o ponto: o tubo CABE nela (DE + cobrimento dos dois lados, a régua do alerta "Parede fina")? O eixo embutido
       fica onde cabe (prof = do ponto até o eixo); não cabe: o eixo no meio da parede + o cartão com o ENCHIMENTO/SHAFT (Corrigir) */
    function dnDoPonto(c, tipo) {
      if (num(c.dn, 0) > 0) return num(c.dn, 0);
      /* o ponto sem DN na família (pia genérica): o DN mínimo da norma para o aparelho (NBR 8160 Tabela 3 / NBR 5626) — o mesmo do traçado */
      var Nn = dep("HidNormas", "./hidnormas.js"), cx = Nn && Nn.contexto ? Nn.contexto() : null, q = null;
      try { q = cx ? (c.sistema === "esgoto" ? cx.consulta("es.aparelhos", { aparelho: tipo }, "dn_min", "embutido: " + tipo) : cx.consulta("af.aparelhos.dn_min", { aparelho: tipo }, "dn_min", "embutido: " + tipo)) : null; } catch (eN) { q = null; }
      return q && q.ok ? num(q.valor, 0) : 0;
    }
    /* ⚠ COSTA COM COSTA (28/12/2026): dois lavatórios, um de cada lado da mesma parede de 15 cm, desciam com o eixo a 5 cm da face: 1 cm entre os dois tubos DN 40, sem lugar para a bolsa do joelho.
       Com aparelho de esgoto do outro lado, no mesmo prumo, cada tubo chega mais perto da sua face, até o cobrimento, para sobrar a folga de montagem entre eles. */
    function profCosta(c, f, P, de, prof) {
      var folga = geo(par, "folgaCosta"), cob = HEm.encaixe(P.esp, de).cobrimento, u = { x: -P.n.z, z: P.n.x }, tem = arr(estado && estado.familias).some(function (g) {
        if (!g || String(g.id) === String(f.id) || Math.abs(num(g.x, 0) - c.x) > 2 || Math.abs(num(g.z, 0) - c.z) > 2) return false;   // hid:ok 2 m: só para não avaliar a casa inteira
        var ks = []; try { ks = K._int.conectores(avaliarFam, g) || []; } catch (eK) { ks = []; }
        return ks.some(function (k) {
          if (k.sistema !== "esgoto" || !esgotoDeParede(g, K.tipoDaFamilia(g.famId, g.tipoId))) return false; var dx = k.x - c.x, dz = k.z - c.z, av = dx * P.n.x + dz * P.n.z;
          return av > P.face + P.esp - 1e-3 && av < P.face + P.esp + geo(par, "paredeAtrasMax") && Math.abs(dx * u.x + dz * u.z) < de + folga && Math.abs(k.y - c.y) < 1.5;   // hid:ok 1 mm; 1,5 m: o mesmo pavimento
        });
      });
      return tem && P.esp - 2 * prof - de < folga - 1e-6 ? Math.max(Math.min(prof, (P.esp - de - folga) / 2), cob + de / 2) : prof;   // hid:ok arredondamento
    }
    var enchFeitos = {};
    function encaixar(c, parC, f, tipo) {
      if (!HEm || !parC) return parC;
      var P = HEm.paredeAtras(estado, c, parC, { alcance: num(parC.d, 0) + geo(par, "paredeAtrasMax") }); if (!P) return parC;
      var GBi = dep("HidGeo", "./biminstgeo.js"), cot = null; try { cot = GBi && GBi.cotasTubo ? GBi.cotasTubo(c.sistema === "esgoto" ? "pvc_esgoto" : "pvc_soldavel", dnDoPonto(c, tipo)) : null; } catch (eG) { cot = null; }
      var de = cot && cot.de > 0 ? cot.de / 1000 : dnDoPonto(c, tipo) / 1000, E = HEm.encaixe(P.esp, de), emb = geo(par, "embutir");
      var o = { x: parC.x, z: parC.z, d: parC.d };
      if (E.cabe && c.sistema === "esgoto") { var pC = profCosta(c, f, P, de, E.profundidade); if (pC < E.profundidade) E = { cabe: true, profundidade: pC, precisa: E.precisa, cobrimento: E.cobrimento }; }
      if (Math.abs(E.profundidade - emb) > EPS_AMB * 10) o.prof = r4(P.face + E.profundidade);   /* o eixo onde cabe (parede de 15 cm: o de sempre) */   // hid:ok 10 × a tolerância numérica
      if (!E.cabe && !enchFeitos[f.id + "|" + P.w.id]) {
        enchFeitos[f.id + "|" + P.w.id] = 1;
        /* um enchimento por aparelho e parede, pelo MAIOR DE dos pontos dele nessa parede (o esgoto e a água não pedem dois) */
        K._int.conectores(avaliarFam, f).forEach(function (k2) { if (k2.sistema !== "esgoto" && k2.sistema !== "agua_fria") return; var c2 = null; try { c2 = GBi && GBi.cotasTubo ? GBi.cotasTubo(k2.sistema === "esgoto" ? "pvc_esgoto" : "pvc_soldavel", dnDoPonto(k2, tipo)) : null; } catch (eG2) { c2 = null; } var d2e = c2 && c2.de > 0 ? c2.de / 1000 : dnDoPonto(k2, tipo) / 1000; if (d2e > de) de = d2e; });
        E = HEm.encaixe(P.esp, de);
        var sol = HEm.enchimento({ id: P.w.id, esp: P.esp }, de), av = avaliarFam(f.famId, f.tipoId, f.inst), cx = av && av.caixa, larg = cx ? num(cx.x1, 0) - num(cx.x0, 0) : 0.5;   // hid:ok 50 cm de reserva sem caixa
        var u = { x: -P.n.z, z: P.n.x }, fc = { x: c.x + P.n.x * P.face, z: c.z + P.n.z * P.face }, meia = larg / 2 + HEm.GEO.folgaEnchimento;
        var opsE = HEm.opsEnchimento("ench-" + f.id + "-" + c.cid, P.w, { x: fc.x - u.x * meia, z: fc.z - u.z * meia }, { x: fc.x + u.x * meia, z: fc.z + u.z * meia }, P.n, piso, r4(Math.max(c.y, piso) + HEm.GEO.folgaEnchimento), sol);
        /* a louça avança a espessura do enchimento (ela encosta nele, não na parede) — o próximo Traçar embute o ponto no enchimento */
        opsE.push({ op: "mover", id: String(f.id), cx: r4(num(f.x, 0) - P.n.x * sol.espessura), cz: r4(num(f.z, 0) - P.n.z * sol.espessura) });
        aviso("o tubo de " + (c.sistema === "esgoto" ? "esgoto" : "água") + " de " + f.id + " (DE " + Math.round(de * 1000) + " mm) não cabe na parede " + P.w.id + " de " + fcmAmb(P.esp) + " cm (pede " + fcmAmb(E.precisa) + " cm: o DE + " + Math.round(E.cobrimento * 1000) + " mm de argamassa de cada lado) — " +
              (sol.solucao === "shaft" ? "shaft de drywall de " + fcmAmb(sol.espessura) + " cm" : "enchimento de " + fcmAmb(sol.falta) + " cm (feito com o bloco cerâmico de " + fcmAmb(sol.espessura) + " cm)") + " na face da parede, orçado (SINAPI " + sol.sinapi.codigo + "); a louça avança " + fcmAmb(sol.espessura) + " cm. Corrigir lança e Traçar de novo embute.",
              [String(f.id), P.w.id], { tipo: "ops", ops: opsE, texto: "Lançar o " + (sol.solucao === "shaft" ? "shaft" : "enchimento") + " de " + fcmAmb(sol.espessura) + " cm (SINAPI " + sol.sinapi.codigo + ") e avançar o aparelho" });
      }
      return o;
    }
    var esperaEra = {};   /* a espera que um traçado anterior virou: onde ela estava (a área em que a caixa sifonada procura lugar nasce dos pontos; ver esperasViradas) */
    kitOps.forEach(function (o) { if (o.kitParte === "chuveiro" && /-ch-espera$/.test(txt(o.id))) { esperaCh[o.kit] = o.continua === "p2" ? o.p2 : o.p1; if (o.esperaEra) esperaEra[o.kit] = o.esperaEra; else delete esperaEra[o.kit]; } });   /* a ponta aberta (p1 desde a FRENTE B, 19/10/2026: sentido da água) */
    /* o chuveiro que já sobe reto do ramal (a espera virou parte da subida): o ponto é o pé da subida */
    kitOps.forEach(function (o) { if (o.kitParte === "chuveiro" && !esperaCh[o.kit] && o.p1 && o.p2 && /-ch-sobe$/.test(txt(o.id))) esperaCh[o.kit] = o.p1.y <= o.p2.y ? o.p1 : o.p2; });
    M.fams.forEach(function (f) {
      var tipo = K.tipoDaFamilia(f.famId, f.tipoId); if (K.aparelhoDoElemento) { var uso = K.aparelhoDoElemento(f, tipo, M.bim && M.bim.nome); tipo = uso.aparelho; if (uso.origem !== "kit" && uso.origem !== "manual") aviso("Uso do aparelho " + f.id + ": TANQUE (" + uso.origem + ") — não vai à caixa de gordura (NBR 8160: só pia de cozinha); o campo Uso do aparelho troca", [String(f.id)]); } else if (K.aparelhoNorma) tipo = K.aparelhoNorma(tipo); tipos[f.id] = tipo;   /* bancada de pedra = pia de cozinha / lavatório da norma (js/hidkit.js aparelhoNorma) */
      var cs = K._int.conectores(avaliarFam, f).filter(function (c) { return c.sistema === "esgoto" || c.sistema === "agua_fria"; });
      if (jaAp[f.id]) {
        if (/^bacia_/.test(tipo) && !baciaPronta) { var cB = cs.filter(function (c) { return c.sistema === "esgoto"; })[0]; if (cB) baciaPronta = { x: cB.x, y: cB.y, z: cB.z, id: f.id }; }
        cs = cs.filter(function (c) { return c.sistema !== "esgoto"; });
      } else if (caixaPronta && tipo === "lavatorio" && H.SIFAO_PROPRIO && H.SIFAO_PROPRIO[tipo]) lavDiretos[String(f.id)] = 1;   /* a caixa é do usuário e está ligada: o lavatório que falta vai à boca livre dela ou ao ramal */
      if (par.aguaLigada && par.aguaLigada[String(f.id)]) cs = cs.filter(function (c) { return c.sistema !== "agua_fria"; });   /* a água que a pessoa já ligou (js/hidjaligado.js agua) */
      var con = [], apar = HEm && HEm.aparente ? HEm.aparente(f) : false;
      if (apar) decide("amb.aparente", "O " + f.id + " está com Instalação aparente (área técnica/reforma): os tubos dele não se embutem e não entram no achado \"tubo aparente sem motivo\".");
      cs.forEach(function (c) {
        if (c.sistema === "agua_fria" && tipo === "bacia_valvula") return;   /* ramal exclusivo da válvula (kit) */
        if (c.sistema === "agua_fria" && tipo === "chuveiro" && esperaCh[f.id]) { var E = esperaCh[f.id]; con.push({ id: "af", sistema: "agua_fria", dn: c.dn, x: E.x, y: E.y, z: E.z }); return; }
        var parC = c.parede || null;
        /* N23 EMBUTIDO: a água fria E o esgoto vão à parede de verdade (antes só a água — o esgoto da louça longe da parede descia no ar) */
        /* APARENTE (escolha do usuário): o tubo corre na FACE da parede — o eixo à frente dela um raio + 1 cm (sobreposto, com braçadeira) */
        if (apar) { var GBa = dep("HidGeo", "./biminstgeo.js"), cta = null; try { cta = GBa && GBa.cotasTubo ? GBa.cotasTubo(c.sistema === "esgoto" ? "pvc_esgoto" : "pvc_soldavel", c.dn) : null; } catch (eA) { cta = null; }
          parC = c.parede ? { x: c.parede.x, z: c.parede.z, d: 0, prof: -r4((cta && cta.de > 0 ? cta.de / 2000 : num(c.dn, 0) / 2000) + 0.01) } : null; }   // hid:ok 1 cm de afastamento da face (braçadeira)
        else if (c.parede && (c.sistema === "agua_fria" || c.sistema === "esgoto")) parC = pontoLonge(c, f) || c.parede;
        else if (!c.parede && (c.sistema === "esgoto" || c.sistema === "agua_fria") && esgotoDeParede(f, tipo)) parC = pontoForaDaFace(c, f);
        if (parC && !apar) parC = encaixar(c, parC, f, tipo);
        if (apar) aparentes.push({ x: c.x, y: c.y, z: c.z });
        con.push({ id: c.cid || c.sistema, sistema: c.sistema, dn: c.dn, x: c.x, y: c.y, z: c.z, parede: parC });
        if (c.sistema === "esgoto" && (tipo === "bacia_valvula" || tipo === "bacia_caixa_acoplada") && !baciaEs) baciaEs = { x: c.x, y: c.y, z: c.z, id: f.id };
        /* quem descarrega na caixa sifonada: a regra do traçado (HidRota.PARA_CAIXA) — o tanque tem sifão próprio e vai ao ramal */
        if (c.sistema === "esgoto" && H.PARA_CAIXA[tipo] && !direto(f.id, tipo)) recept.push({ x: c.x, z: c.z, peso: 1, ref: f.id, aparelho: tipo });
      });
      /* torneira do kit (pia, tanque, máquina) = o ponto de água do aparelho */
      kitOps.forEach(function (o) {
        if (String(o.kit) !== String(f.id) || o.op !== "familia" || o.kitParte !== "torneira") return;
        var fiT = arr(estado.familias).filter(function (x) { return String(x.id) === String(o.id); })[0];
        /* ⚠ a torneira entra como aparelho COM O ID DELA: a conferência "tubo dentro de louça" do HidRota libera o ponto só
           para a própria família — com o id da pia, o tubo que chega na torneira "atravessava" a torneira */
        var conT = fiT ? K._int.conectores(avaliarFam, fiT).filter(function (c) { return c.sistema === "agua_fria"; }).map(function (c) { return { id: "af", sistema: "agua_fria", dn: c.dn, x: c.x, y: c.y, z: c.z, parede: c.parede || null }; }) : [];
        if (par.aguaLigada && fiT && par.aguaLigada[String(fiT.id)]) conT = [];   /* a torneira que a pessoa já ligou */
        if (conT.length) aparelhos.push({ id: String(fiT.id), aparelho: tipo, grupo: "1", conectores: conT });
      });
      if (con.length) aparelhos.push({ id: String(f.id), aparelho: tipo === "maquina_lavar_roupa" ? "maquina_lavar_roupa" : tipo, aparelhoEs: K.aparelhoEsDe ? K.aparelhoEsDe(tipo, f.inst) : null, saidaEsgoto: H.saidaEsgoto ? H.saidaEsgoto(f.inst) : "curva", grupo: "1", direto: direto(f.id, tipo), conectores: con });   /* mictório: a linha da Tabela 3 pelo Tipo_descarga */
    });
    /* peças de esgoto do ambiente (ralo do kit, caixas que já existem) */
    var poli = M.bim && M.bim.calc ? M.bim.calc.contorno : null;
    /* ⚠ o ralo do kit de um membro é do ambiente; peça solta só se está no cômodo (polígono do BIM, ou perto e À VISTA de
       um aparelho — o ralo do box da suíte, do outro lado da parede, entrava no banheiro social e travava o traçado) */
    var doKit = {}; kitOps.forEach(function (o) { if (o.op === "peca") doKit[o.id] = 1; });
    var noAmb = function (p) { return poli ? K._int.ambienteDe({ ambientes: [{ calc: { contorno: poli } }] }, p) : M.fams.some(function (f) { return d2(f, p) <= geo(par, "raioAmbiente") && M.enxerga(f, p); }); };
    var outrosKits = {}; vivas(opsLimpo).forEach(function (o) { if (o.op === "peca" && o.kit != null && ids.indexOf(String(o.kit)) < 0) outrosKits[o.id] = 1; });
    /* ⚠ a caixa de INSPEÇÃO nunca é peça do cômodo (é da rede externa; a que estava dentro vai para fora) — antes ela entrava
       no traçado como um ralo e saía um ramal DN 150 solto (print 21) */
    var pecas = arr(estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return k.sistema === "esgoto" && k.peca !== "caixa_inspecao" && (doKit[k.id] || (!outrosKits[k.id] && noAmb(k))) && (Math.abs(k.y - piso) <= geo(par, "margemNo") || (k.peca === "espera_maquina" && Math.abs(k.y - (piso - geo(par, "alturaEnchimento") / 2)) <= geo(par, "margemNo"))); });
    /* ⚠ a caixa/ralo posta como PEÇA e já ligada pelo usuário também está pronta (22/12/2026): ficando na lista, o traçado puxava dela uma 2ª saída até a caixa
       de inspeção e o esgoto se dividia (tools/test-hid-ja-ligado.js [1]) */
    pecas = pecas.filter(function (k) { if (!jaPc[String(k.id)]) return true; if (k.peca !== "ralo_seco" && !caixaPronta) caixaPronta = { id: k.id, peca: k.peca, sistema: "esgoto", dn: k.dn, x: k.x, y: k.y, z: k.z, f: null }; return false; });
    pecas.forEach(function (k) { if (k.peca === "ralo_seco") recept.push({ x: k.x, z: k.z, peso: 1, ref: k.id, aparelho: "ralo_seco" }); else if (k.peca === "espera_maquina") recept.push({ x: k.x, z: k.z, peso: 1, ref: k.id, aparelho: "maquina_lavar_roupa" }); });   /* 11/12/2026: o pé da espera da máquina é a máquina (3 UHC), não ralo seco */
    var caixa = pecas.filter(function (k) { return k.peca === "caixa_sifonada" || k.peca === "ralo_sifonado"; })[0] || null;
    lateraisRalo.forEach(function (q) { recept.push({ x: num(q.f.x, 0), z: num(q.f.z, 0), peso: 1, ref: q.id, aparelho: "ralo_seco" }); });

    /* ⚠ TANQUE E MÁQUINA NA MESMA CAIXA (27/12/2026, pedido do Rogério: "já tinha saído um tubo de ventilação, precisa desse outro?"). A área de serviço tinha dois ramais de esgoto e,
       por isso, DOIS tubos de ventilação até o telhado, a 1,60 m um do outro. A NBR 8160 (4.2.2.1 e 4.2.2.3) deixa a caixa sifonada atender o conjunto de aparelhos da unidade, até
       6 UHC no corpo de DN 100 (tanque 3 + máquina 3): sai um ramal reto para fora e uma ventilação só. Cômodo com bacia, caixa posta pela pessoa e par.tanqueNoRamal ficam como eram */
    var tanqueCx = null;
    if (!baciaEs && !caixa && !caixaPronta && par.tanqueNoRamal !== true && pecas.some(function (k) { return k.peca === "espera_maquina"; })) {
      var tqsCx = aparelhos.filter(function (a) { return a.aparelho === "tanque" && a.conectores.some(function (c) { return c.sistema === "esgoto"; }); });
      if (tqsCx.length === 1) {
        tanqueCx = tqsCx[0]; tanqueCx.naCaixa = true;
        tanqueCx.conectores.forEach(function (c) { if (c.sistema === "esgoto") recept.push({ x: c.x, z: c.z, peso: 1, ref: tanqueCx.id, aparelho: "tanque" }); });
        decide("amb.tanque_caixa", "O tanque e a máquina de lavar descarregam na mesma caixa sifonada (NBR 8160 4.2.2.3; até 6 UHC no corpo de DN 100): um ramal só para fora e uma ventilação só.");
      }
    }

    /* 3) CAIXA SIFONADA no melhor ponto */
    if (!caixa && recept.length && !caixaPronta) {
      var uhc = 0; recept.forEach(function (r) { var u = r.aparelho === "ralo_seco" ? NR.uhcDn(num(String(B.PECAS.ralo_seco.dn).split("x").pop(), 0), "caixa sifonada") : NR.uhc(r.aparelho, "caixa sifonada"); uhc += u == null ? 0 : u; });
      var corpo = NR.corpoCaixa(uhc, "caixa sifonada"), pc = pecaCaixa(corpo), rC = B.PECAS.caixa_sifonada.r;
      var lim = NR.distVent(pc.saida, "caixa sifonada: distância ao ponto ventilado");
      var vols = (B.volumesFamilias(estado, avaliarFam) || []).filter(function (v) { return v.y0 < piso + geo(par, "peDireito") && v.y1 > piso; });
      var xs = [], zs = []; aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { var q = c.sistema === "agua_fria" && esperaEra[a.id] || c; xs.push(q.x); zs.push(q.z); }); }); recept.forEach(function (r) { xs.push(r.x); zs.push(r.z); });
      var area = poli ? { x0: Math.min.apply(null, poli.map(function (q) { return q.x; })), x1: Math.max.apply(null, poli.map(function (q) { return q.x; })), z0: Math.min.apply(null, poli.map(function (q) { return q.z; })), z1: Math.max.apply(null, poli.map(function (q) { return q.z; })) }
        : { x0: Math.min.apply(null, xs) - geo(par, "margem"), x1: Math.max.apply(null, xs) + geo(par, "margem"), z0: Math.min.apply(null, zs) - geo(par, "margem"), z1: Math.max.apply(null, zs) + geo(par, "margem") };
      var ralos = pecas.filter(function (k) { return k.peca !== "caixa_sifonada"; }).map(function (k) { return { x: k.x, z: k.z, r: (B.PECAS[k.peca] || {}).r || 0 }; });
      /* a caixa puxada para o TQ automático não entra no SHAFT: o TQ e o lugar da coluna valem como peças no piso, com o recuo do shaft de raio (com o afastamento entre prumadas somado a caixa saía do cômodo e o lavatório ia direto, dando a volta de 2,6 m) */
      if (par._csRef && isFinite(par._csRef.x)) { var HPc = dep("HidPredio", "./hidpredio.js"), rS = HPc && HPc.GEO_PREDIO ? num(HPc.GEO_PREDIO.recuoShaft, 0) : 0; [par._csRef, par._csRef.cv].forEach(function (q) { if (q && isFinite(q.x)) ralos.push({ x: q.x, z: q.z, r: rS }); }); }
      /* ⚠ SEM BACIA NADA PUXAVA A CAIXA PARA A SAÍDA (27/12/2026, área de serviço): a caixa da máquina nascia do lado oposto ao tanque, o ramal dela voltava por baixo da descida
         da própria máquina e o tanque precisava de uma 2ª ventilação. O tanque (sifão próprio, vai ao ramal) puxa a caixa para o lado dele */
      var puxa = null; if (!baciaEs && !tanqueCx) aparelhos.forEach(function (a) { if (a.aparelho !== "tanque" || puxa) return; a.conectores.forEach(function (c) { if (c.sistema === "esgoto") puxa = { x: c.x, z: c.z }; }); });
      /* por onde o ramal da bacia sai (casa térrea, sem tubo de queda): a mesma espera dos destinos lá embaixo */
      var saiB = null; if (baciaEs && terreo && !(par._csRef && isFinite(par._csRef.x))) { try { saiB = esperaFora(paredes, baciaEs, par, estado.hidRedes, estado, null); } catch (eSb) { saiB = null; } }
      var L = localCaixa({ saida: saiB, puxa: puxa, receptores: recept, bacia: par._csRef && isFinite(par._csRef.x) ? par._csRef : baciaEs, paredes: paredes, aberturas: obst.aberturas, volumes: vols, ralos: ralos, area: area, poligono: poli, dentro: noAmb, rCaixa: rC, limite: lim ? lim.v - geo(par, "margemVent") : null, par: par });
      if (!L) pend("amb.caixa_sifonada", "nenhum ponto livre no piso do ambiente para a caixa sifonada (paredes, louças, porta e ralo ocupam tudo)", ids, { tipo: "inserirPeca", peca: "caixa_sifonada" });
      else {
        /* NÍVEL AUTOMÁTICO (js/hidnivel.js): a grelha da caixa no piso ACABADO naquele ponto (o rebaixo do box leva a caixa junto) */
        var HNa = dep("HidNivel", "./hidnivel.js"), yCs = HNa ? HNa.em(estado, L, piso, par).y : r4(piso);
        var cop = { op: "peca", id: caixaMovel ? caixaMovel.id : ambId + "-cs", peca: "caixa_sifonada", sistema: "esgoto", dn: pc.dn, x: L.x, y: yCs, z: L.z, amb: ambId, ambParte: caixaMovel ? "reaproveitada" : "caixa_sifonada" };   /* ⚠ a caixa MOVIDA continua sendo do usuário: com a marca do gerador, o Traçar seguinte a apagava como coisa dele (2ª revisão, 22/12/2026) */
        novas.push(cop); caixa = B.normPeca(cop);
        out.caixaSifonada = { id: cop.id, x: L.x, z: L.z, dn: pc.dn, corpo: corpo, uhc: uhc, dBacia: L.dBacia, limite: lim ? lim.v : null, candidatos: L.candidatos, receptores: recept.map(function (r) { return r.ref; }) };
        if (caixaMovel) aviso("caixa sifonada " + cop.id + " movida " + f2(d2(caixaMovel, L)) + " m para o traçado fechar — confira o lugar no piso", [cop.id], null);
        if (L.fora) aviso("caixa sifonada " + cop.id + " a " + f2(L.dBacia) + " m da bacia: mais que a distância máxima ao ponto ventilado (" + f2(lim.v) + " m, DN " + pc.saida + ") — a ventilação precisará de ramal próprio", [cop.id], { tipo: "ajustar", ids: [cop.id] });
        decide("amb.caixa_sifonada", "Caixa " + pc.dn + " em (" + f2(L.x) + "; " + f2(L.z) + "), " + f2(L.dBacia) + " m da saída da bacia" + (lim ? " (máximo ao ponto ventilado " + f2(lim.v) + " m, DN " + pc.saida + ")" : "") + "; recebe " + recept.map(function (r) { return r.ref; }).join(", ") + " (" + uhc + " UHC, corpo ≥ " + (corpo == null ? "pendente" : corpo) + ").");
      }
    }
    /* ⚠ A TENTATIVA NUNCA CUSTA A CAIXA DO USUÁRIO (revisão de 22/12/2026): a caixa dele saía do modelo e, sem ponto livre (ou só com a bacia no cômodo, que não vai à
       caixa), nada a repunha — o plano "melhorava" porque a caixa tinha sumido. Sem lugar novo, vale o plano com a caixa onde ela está. */
    if (caixaMovel && !(caixa && String(caixa.id) === caixaMovel.id)) {
      var e2 = {}, p2 = {}; Object.keys(e).forEach(function (k) { e2[k] = e[k]; }); Object.keys(par).forEach(function (k) { p2[k] = par[k]; }); p2.moverCaixaSifonada = false; e2.parametros = p2;
      return ligar0(e2);
    }
    if (!caixa && caixaPronta) out.caixaSifonada = { id: caixaPronta.id, x: caixaPronta.x, z: caixaPronta.z, dn: caixaPronta.dn, existente: true, doUsuario: true };
    /* 3b) RALO SECO DE SAÍDA LATERAL: o toco na direção do bocal e o ponto do ralo na ponta dele; dali vai à caixa sifonada (PARA_CAIXA, como o ralo de piso) */
    var LGr = lateraisRalo.length ? dep("HidLigar", "./hidligar.js") : null;
    lateraisRalo.forEach(function (q) {
      var tk = LGr.tocoLateral(estado, avaliarFam, q.id, caixa || caixaPronta || baciaEs, ambId + "-" + q.id + "-");
      if (!tk) return;
      tk.ops.forEach(function (o) { o.amb = ambId; o.ambParte = "esgoto"; novas.push(o); });
      aparelhos.push({ id: q.id, aparelho: "ralo_seco", aparelhoEs: null, saidaEsgoto: "curva", grupo: "1", direto: false,
        conectores: [{ id: "saida", sistema: "esgoto", dn: tk.dn, x: tk.fim.x, y: tk.fim.y, z: tk.fim.z, parede: null }] });
      decide("amb.ralo_lateral." + q.id, "Ralo " + q.id + " de saída lateral: o tubo sai na direção do bocal e vai à caixa sifonada. Gire o ralo para mudar o lado da saída.");
    });
    function ehCs(o) { return o.ambParte === "caixa_sifonada" || !!(caixaMovel && o.op === "peca" && String(o.id) === caixaMovel.id); }
    var temEsgoto = pecas.length > 0 || novas.some(ehCs) || aparelhos.some(function (a) { return a.conectores.some(function (c) { return c.sistema === "esgoto"; }); });
    if (caixa) out.caixaSifonada = out.caixaSifonada || { id: caixa.id, x: caixa.x, z: caixa.z, dn: caixa.dn, existente: true };

    /* 4) DESTINOS */
    var tetoA = K._int.tetoDe(estado, baciaEs || M.fams[0], piso);
    var destinos = {}, ancora = baciaEs || (aparelhos[0] && aparelhos[0].conectores[0]) || M.fams[0];
    /* FRENTE H4: sem bacia, 2+ tanques (ou outro aparelho de sifão próprio que vai ao destino pelo ramal) — a espera além do ponto
       da ponta (alemDaPonta). A pia não conta: ela vai à caixa de gordura, não à espera */
    if (!baciaEs) { var csRaiz = []; aparelhos.forEach(function (a) { if (a.aparelho !== "tanque") return; a.conectores.forEach(function (c) { if (c.sistema === "esgoto") csRaiz.push(c); }); });
      if (csRaiz.length > 1) ancora = alemDaPonta(csRaiz, csRaiz[0], par);
      else if (tanqueCx && caixa) { ancora = copia(ancora); ancora.x = caixa.x; ancora.z = caixa.z; } }   /* tudo vai à caixa: a saída é em frente a ela */
    var gerados = {}; vivas(opsLimpo).forEach(function (o) { if (o && o.id != null && (o.kit != null || o.amb != null) && o.op !== "apagar") gerados[o.id] = 1; });
    /* ⚠ PRÉDIO: no TÉRREO, o tubo de queda que desce dos andares de cima NÃO recebe o térreo (a base do TQ é zona de
       sobrepressão — critério do projetista, declarado): o térreo sai pela espera própria até a rede */
    var tqPredio = false;
    var descidasJL = (JL && JL.descidas) || {};
    var tqs = verticais(estado, "esgoto", gerados).filter(function (v) {
      /* ⚠ a DESCIDA do lavatório (0,79 m, da parede ao piso) não é tubo de queda: tomada como TQ, ganhava "ventilação primária" DN 40 subindo por dentro do vão da janela */
      if (descidasJL[String(v.id)]) return false;
      if (!(d2(v, ancora) <= geo(par, "raioAmbiente") && v.yBase < piso - EPS && v.yTopo > piso + EPS)) return false;
      if (terreo && v.yTopo > tetoA.y + geo(par, "margemVent")) { tqPredio = true; return false; }
      return true;
    }).sort(function (a, b) { return d2(a, ancora) - d2(b, ancora); });
    if (tqPredio) decide("amb.terreo_espera", "Térreo: o esgoto sai pela espera própria até a rede, não pelo pé do tubo de queda dos andares de cima (zona de sobrepressão na base do TQ — critério do projetista).");
    var esperaEs = null, peDaCaixa = null, ciUser = null, movidas = [], ciMov = {};
    /* as caixas do modelo (peças e famílias), para a caixa movida para fora não cair em cima de outra */
    function caixasDoModelo(est, menos) {
      var o = [];
      arr(est.instalacoes && est.instalacoes.pecas).forEach(function (k) { if (/^caixa_|^ralo_/.test(k.peca) && String(k.id) !== String(menos)) o.push({ x: k.x, z: k.z, r: num((B.PECAS[k.peca] || {}).r, 0) }); });
      dispositivosFamilia(est).forEach(function (q) { if (String(q.id) !== String(menos)) o.push({ x: num(q.f.x, 0), z: num(q.f.z, 0), r: num((B.PECAS[q.tipo] || {}).r, 0.15) }); });   // hid:ok raio padrão de caixa sem peça equivalente
      return o;
    }
    /* ⚠ COTA DE CONTROLE do esgoto (19/10/2026): o tubo que entra na caixa de inspeção pela parede tem o topo a `folgaTampaCaixa`
       abaixo da laje da tampa (y da caixa − tampa − folga). O motor (js/hidrota.js, destino.entradaMax(dn)) parte DESSA cota e sobe
       com a declividade do DN: o ramal inteiro já nasce na profundidade da caixa — nada de degrau nem joelho perto dela. */
    function entradaMaxCaixa(y, tipoCaixa, tampa) {
      var CIt = dep("HidCI", "./hidcigeo.js"), et = CIt && CIt.escolher ? CIt.escolher(tipoCaixa || "alvenaria", 0, tampa || "concreto") : null;
      var topo = r4(num(y, 0) - num((et && et.desenho ? et.desenho : {}).tampa_m, 0) - geo(par, "folgaTampaCaixa"));
      var tab = {}; B.MATERIAIS.pvc_esgoto.dns.forEach(function (dn) { tab[dn] = r4(topo - raio(dn)); });
      return tab;
    }
    /* idem para a espera: a 1ª caixa que a rede (js/hidrede.js) põe lá — a entrada dela, por DN (o tipo e a tampa vêm dos parâmetros
       e da linha da rede mais perto, como no HidRede.gerar).
       ⚠ (revisão 19/10/2026) a TAMPA dessa caixa não fica no piso do ambiente: a rede a põe no nível do ponto (js/hidnivel.js —
       calçada, terreno; referência = HidRede.terrenoDe). Com a entrada calculada no piso, o terreno 5 cm abaixo dele já fazia a
       rede descer 4 cm na espera (o degrau que a cota de controle tira) — tools/test-hid-esgoto-cota.js [E] */
    function entradaMaxRede(pE, piso) {
      var LRx = dep("HidRede", "./hidrede.js"), HNx = dep("HidNivel", "./hidnivel.js"), tab = {}, L0 = null, dL = Infinity;
      if (!LRx || !LRx.yMaxEntrada) return null;
      if (LRx._int) arr(estado.hidRedes).forEach(function (r) { var q = LRx._int.projetar(LRx._int.linha(arr(r.pontos)), pE); if (q && q.d < dL) { dL = q.d; L0 = r; } });
      var parT = copia(par); if (L0 && L0.cotaTerreno != null) parT.cotaTerreno = L0.cotaTerreno;
      var Tr = LRx.terrenoDe ? LRx.terrenoDe(estado, parT) : null, yT = piso;
      if (Tr && HNx && HNx.em) { var Nv = HNx.em(estado, pE, Tr.y, par); if (Nv && isFinite(Nv.y)) yT = Nv.y; }
      B.MATERIAIS.pvc_esgoto.dns.forEach(function (dn) { var y = LRx.yMaxEntrada(par, dn, yT, L0 || {}); if (isFinite(y)) tab[dn] = r4(y); });
      return Object.keys(tab).length ? tab : null;
    }
    /* ⚠ A SAÍDA DA CAIXA DE GORDURA TEM DE CABER NA CAIXA DE INSPEÇÃO (23/12/2026). A entrada da pia parava rente ao piso, a saída DN 100 (no mesmo eixo) nascia com o topo no
       nível do piso, sem cobrimento, e só entrava na inspeção pelo ALTO, por cima da laje da tampa. A entrada da gordura desce até a cota em que a saída entra pela parede. */
    function entradaMaxGordura() {
      var de = destinos.esgoto && destinos.esgoto.entradaMax; if (!terreo || !de) return null;
      var y = num(de[B.MATERIAIS.pvc_esgoto.dn], NaN), o = {}; if (!isFinite(y)) return null;
      B.MATERIAIS.pvc_esgoto.dns.forEach(function (dn) { o[dn] = y; });
      return o;
    }
    /* a caixa de inspeção do usuário (peça do traçado ou família: hid-caixa-inspecao, Tigre/Amanco do escritório) mais perto */
    function caixaInspecaoDoUsuario(est, p) {
      var Pci = B.PECAS.caixa_inspecao, R0 = geo(par, "raioCaixaGordura"), cands = [];
      arr(est.instalacoes && est.instalacoes.pecas).forEach(function (k) { if (k.peca === "caixa_inspecao" && d2(k, p) <= R0) cands.push({ id: String(k.id), x: k.x, y: k.y, z: k.z, prof: num(k.prof, Pci.prof), peca: k }); });
      dispositivosFamilia(est).forEach(function (q) {
        if (q.tipo !== "caixa_inspecao" || d2(q.f, p) > R0) return;
        var c = { id: q.id, x: r4(num(q.f.x, 0)), y: r4(num(q.f.y, 0)), z: r4(num(q.f.z, 0)), prof: Pci.prof };
        c.converter = [{ op: "apagar", id: q.id, amb: ambId, ambParte: "reaproveitada" }, { op: "peca", id: q.id, peca: "caixa_inspecao", sistema: "esgoto", dn: Pci.dn, tipoCaixa: /^t-tigre-27801056/.test(String(q.f.tipoId)) ? "tigre" : "alvenaria", x: c.x, y: c.y, z: c.z, prof: c.prof, amb: ambId, ambParte: "reaproveitada", deFamilia: { famId: q.f.famId, tipoId: q.f.tipoId } }];
        cands.push(c);
      });
      cands.sort(function (a, b) { return d2(a, p) - d2(b, p); });
      var c0 = cands[0] || null, I = HI();
      if (c0 && ciMov[c0.id]) { c0.x = ciMov[c0.id].x; c0.z = ciMov[c0.id].z; c0.movida = ciMov[c0.id]; if (c0.converter) { c0.converter[1].x = c0.x; c0.converter[1].z = c0.z; } return c0; }
      /* ⚠ PADRÃO (docs/hidro/PADRAO-IMPLANTACAO-ESGOTO.md, correção do Rogério 18/10/2026): caixa de inspeção é da ÁREA
         EXTERNA — a que está DENTRO de um ambiente (print 21: a CI 600 no banheiro) vai para fora, junto à parede externa
         mais perto do ambiente, no mesmo lote do traçado (Ctrl+Z desfaz) */
      if (c0 && I && !par.caixaInspecaoDentroOk && !jaPc[c0.id]) { /* a caixa com tubo do usuário ligado não anda: soltaria os tubos dele */   /* par.caixaInspecaoDentroOk: lote sem faixa externa — o projetista autoriza a CI dentro da edificação (tampa reforçada; premissa declarada no projeto) */
        var dIn = I.dentro(est, c0, { parametros: par });
        if (dIn.dentro) {
          /* o lugar da caixa de GORDURA (fora da parede da cozinha, atrás da pia) fica reservado: ela é que precisa estar ali */
          var evC = caixasDoModelo(est, c0.id), cPia = null;
          aparelhos.forEach(function (a) { if (a.aparelho === "pia_cozinha" && !cPia) cPia = a.conectores.filter(function (c) { return c.sistema === "esgoto"; })[0] || null; });
          var resCG = cPia ? I.posicaoExterna(est, cPia, { raio: 0.15, afast: num(par.afastamentoCaixaGordura, I.GEO_IMP.afastamentoCaixaGordura), parametros: par, evitar: evC }) : null;   // hid:ok o raio da caixa de gordura padrão (DN300) e o recuo do HidRota
          if (resCG) evC.push({ x: resCG.x, z: resCG.z, r: 0.15 });   // hid:ok idem
          var pe = I.posicaoExterna(est, p, { raio: num(Pci.r, 0), parametros: par, evitar: evC });
          if (!pe) { pend("amb.caixa_inspecao.dentro", "a caixa de inspeção " + c0.id + " está dentro de ambiente (" + dIn.motivo + ") e não achei lugar do lado de fora: mova-a para a área externa", [c0.id], { tipo: "ajustar", ids: [c0.id] }); return c0; }
          if (c0.converter) c0.converter[1].x = pe.x, c0.converter[1].z = pe.z;
          else movidas.push({ op: "mover", id: c0.id, cx: pe.x, cz: pe.z, amb: ambId, ambParte: "reaproveitada" });
          aviso("caixa de inspeção " + c0.id + " estava DENTRO de ambiente (" + dIn.motivo + "): movida para fora, " + pe.motivo + " — caixas de inspeção ficam na área externa (padrão; NBR 8160 4.2.6)", [c0.id], { tipo: "ajustar", ids: [c0.id], texto: "Mover para fora" });
          decide("amb.caixa_inspecao", "A caixa de inspeção " + c0.id + " estava dentro de ambiente: foi para fora, " + pe.motivo + ".");
          c0.x = pe.x; c0.z = pe.z; c0.movida = pe; ciMov[c0.id] = pe;
        }
      }
      return c0;
    }
    /* ⚠ TUBO DE QUEDA AUTOMÁTICO (16/12/2026, sobrado de prova do Rogério: os 4 banheiros do 1º pavimento saíram SEM esgoto nenhum — o ligar devolvia
       "ambiente fora do térreo sem tubo de queda perto" e o Traçar o projeto todo, mesmo falhando, já tinha apagado as esperas dos kits; o caderno
       saía só com a ÁGUA). Regra da casa: decidir, não devolver. Sem TQ perto, o traçado põe o TQ no SHAFT (o lugar do HidPredio: canto atrás da
       bacia), do pé abaixo do piso térreo até acima do piso deste pavimento, e o PÉ horizontal até a espera fora da obra (a linha da rede o
       recolhe numa caixa de inspeção, como o pé do prédio). DN pela Tabela 6 da NBR 8160 (UHC do ambiente, nunca menor que o maior ramal). O topo
       ganha a ventilação primária no bloco de baixo. Marca amb/ambParte "tq": refazer o ambiente apaga e refaz o mesmo. parametros.tqAutomatico
       = false devolve a pendência de antes. */
    /* o lugar da COLUNA no shaft do TQ automático (o cv do HidPredio, ao lado do TQ): a ventilação do ambiente pode subir ali dentro — ver o passo 6 */
    var tqShaftVent = null;
    function dnVentShaft() { var ds = arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }); return ds[0] || B.MATERIAIS.pvc_esgoto.dn; }
    if (!tqs.length && !terreo && par.tqAutomatico !== false) { var tqA = tqAutomatico(); if (tqA) tqs = [tqA]; }
    function tqAutomatico() {
      var HP = dep("HidPredio", "./hidpredio.js"); if (!HP || !HP._int || !HP._int.shaftCandidatos) return null;
      /* os lugares do shaft: primeiro os do HidPredio (o lado da bacia oposto à água), depois os do OUTRO lado — no BWC suíte 03 do sobrado a caixa
         sifonada ficou entre a bacia e o lavatório e o ramal dela não cruzava o da bacia até o TQ do lado de lá (16/12/2026) */
      var sc = HP._int.shaftCandidatos(estado, avaliarFam, M.fams, par), l1 = sc ? arr(sc.lista) : [], l2 = [];
      if (l1.length) [1, -1].forEach(function (sgB) { var p2 = {}; Object.keys(par).forEach(function (k) { p2[k] = par[k]; }); p2._ladoShaft = sgB; var sc2 = HP._int.shaftCandidatos(estado, avaliarFam, M.fams, p2);
        arr(sc2 && sc2.lista).forEach(function (q) { if (!l1.concat(l2).some(function (w) { return d2(w.tq, q.tq) < 0.05; })) l2.push(q); }); });   // hid:ok 5 cm: o mesmo lugar
      /* ⚠ fora do volume das louças (16/12/2026, BWC suíte 03 do sobrado): o lugar contra a parede de trás caía ATRÁS do lavatório e o shaft de drywall
         entrava onde a louça é presa. O tubo + o recuo do shaft + a folga longe da caixa de cada louça do pavimento. */
      var volsTQ = (B.volumesFamilias(estado, avaliarFam) || []).filter(function (v) { return v.y0 < piso + geo(par, "peDireito") && v.y1 > piso; }), infTQ = num(HP.GEO_PREDIO.recuoShaft, 0) + geo(par, "folga");
      var livreTQ = function (q) { return ![q.tq, q.cv].some(function (p) { return p && volsTQ.some(function (v) { return dentroRet(v, p, infTQ); }); }); };
      l1 = l1.filter(livreTQ); l2 = l2.filter(livreTQ);
      var lugares = l1.concat(l2), iL = Math.max(0, Math.floor(num(par._tqLugar, 0))), S = lugares[iL] || null;
      out.tqAuto = { lugares: lugares.length, lugar: iL, x: S ? S.tq.x : null, z: S ? S.tq.z : null, cv: S && S.cv ? { x: S.cv.x, z: S.cv.z } : null };
      if (!S) { aviso("tubo de queda automático não posto: " + ((sc && sc.erro) || "sem lugar para o shaft"), ids); return null; }
      var uhc = 0, dnMax = 0;
      M.fams.forEach(function (f) {
        var tipo = K.tipoDaFamilia(f.famId, f.tipoId), c = ctx.consulta("es.aparelhos", { aparelho: tipo }, "uhc", "tubo de queda: UHC de " + tipo); if (c && c.ok) uhc += num(c.valor, 0);
        K._int.conectores(avaliarFam, f).forEach(function (q) { if (q.sistema === "esgoto") dnMax = Math.max(dnMax, num(q.dn, 0)); });
      });
      var tb = arr(ctx.linhas("es.tubo_queda", null, "tubo de queda")), ate = function (l) { return l.pavimentos_max !== "*" && num(l.pavimentos_max, -1) >= 1; };
      var lin = tb.filter(function (l) { return ate(l) && num(l.uhc_max, -1) >= uhc && num(l.dn, 0) >= dnMax; }).sort(function (a, b) { return a.dn - b.dn; })[0];
      if (!lin) { pend("es.tubo_queda", "DN do tubo de queda automático sem linha na Tabela 6 (NBR 8160) para " + uhc + " UHC: ponha o TQ no shaft", ids, { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" }); return null; }
      var dnTQ = (B.MATERIAIS.pvc_esgoto.dns || []).filter(function (d) { return d >= lin.dn; })[0] || lin.dn, P0 = S.tq;
      var yPe = r4(baseObra - HP.GEO_PREDIO.peQueda), yTq = r4(piso + HP.GEO_PREDIO.acimaUltimoPiso);
      var E = esperaFora(noPavimento(obstTodos, baseObra, par).paredes, P0, par, estado.hidRedes, estado);
      if (!E) { pend("amb.tubo_queda", "tubo de queda automático: sem paredes no térreo para achar o lado de fora da obra (o pé do TQ não tem para onde sair) — ponha o TQ no shaft", ids, { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" }); return null; }
      var iPe = B.declMinDn("esgoto", dnTQ) / 100, Lpe = d2(P0, E), id = ambId + "-tq";
      novas.push({ op: "trecho", id: id, sistema: "esgoto", material: "pvc_esgoto", dn: dnTQ, p1: { x: r4(P0.x), y: yTq, z: r4(P0.z) }, p2: { x: r4(P0.x), y: yPe, z: r4(P0.z) }, vertical: true, amb: ambId, ambParte: "tq" });
      novas.push({ op: "trecho", id: id + "-pe", sistema: "esgoto", material: "pvc_esgoto", dn: dnTQ, p1: { x: r4(P0.x), y: yPe, z: r4(P0.z) }, p2: { x: r4(E.x), y: r4(yPe - Lpe * iPe), z: r4(E.z) }, continua: "p2", amb: ambId, ambParte: "tq" });
      /* o SHAFT modelado e orçado (o mesmo do prédio, HidPredio.fechamentoShaft): sem ele o TQ ficava APARENTE no banheiro e no cômodo de baixo
         (auditor: "tubo de esgoto ambamb7-tq corre 235 cm aparente") */
      var FS = HP._int.fechamentoShaft ? HP._int.fechamentoShaft(estado, { S: P0, atras: S.atras, pavs: [baseObra, piso], par: par, pid: id, rotulo: "Shaft do tubo de queda " + id, pts: [{ p: P0, mat: "pvc_esgoto", dn: dnTQ }].concat(S.cv ? [{ p: S.cv, mat: "pvc_esgoto", dn: dnVentShaft() }] : []),
        marca: function (o) { o.amb = ambId; o.ambParte = "tq"; return o; } }) : null;
      if (FS) FS.ops.forEach(function (o) { novas.push(o); });
      if (FS && FS.ops.length && S.cv && S.atras) tqShaftVent = { cv: S.cv, atras: S.atras };
      decide("amb.tq_auto", "Tubo de queda " + id + " DN " + dnTQ + " posto pelo traçado no shaft (" + S.onde + "): " + uhc + " UHC, Tabela 6 da NBR 8160; desce até " + f2(yPe) + " m e o pé sai a " + f2(iPe * 100) + " % até a espera fora da obra, onde a rede põe a caixa de inspeção." + (FS && FS.ops.length ? " Shaft fechado em drywall de face simples (SINAPI " + FS.sinapi[0] + ") em " + (FS.ops.length / 2) + " pavimento(s): o tubo não fica aparente." : ""));
      return { id: id, x: r4(P0.x), z: r4(P0.z), yBase: yPe, yTopo: yTq, auto: true };
    }
    /* a boca LIVRE da caixa sifonada do usuário mais perto do que falta ligar */
    var bocaLivre = null;
    if (temEsgoto && caixaPronta && !baciaEs && !pecas.length) {
      var ligB = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === "esgoto"; });
      /* a caixa-peça não tem ficha de bocas: recebe em qualquer lado — vale a cota do ramal do usuário que já entra nela */
      var chega = caixaPronta.f ? [] : arr(JL.trechos).filter(function (t) { return d2(t.p2, caixaPronta) <= B.PECAS[caixaPronta.peca].captura && Math.abs(t.p2.y - caixaPronta.y) <= geo(par, "peDireito") / 2 && d2(t.p1, caixaPronta) > d2(t.p2, caixaPronta); });   /* a altura: a caixa do andar de cima, no mesmo prumo, não é esta */
      /* sem ramal chegando ainda (só a saída ligada): a cota de chegada é a da saída que a pessoa desenhou */
      if (!caixaPronta.f && !chega.length) chega = arr(JL.trechos).filter(function (t) { return d2(t.p1, caixaPronta) <= B.PECAS[caixaPronta.peca].captura && Math.abs(t.p1.y - caixaPronta.y) <= geo(par, "peDireito") / 2; }).map(function (t) { return { p2: t.p1, dn: 40 }; });   // hid:ok DN 40 = o ramal de descarga do lavatório (NBR 8160, Tabela 3)
      bocaLivre = !caixaPronta.f ? (chega.length ? { x: chega[0].p2.x, y: chega[0].p2.y, z: chega[0].p2.z, dn: chega[0].dn } : null) : K._int.conectores(avaliarFam, caixaPronta.f).filter(function (k) { return k.sistema === "esgoto" && !/^saida/.test(String(k.cid)) && !ligB.some(function (t) { return d3(t.p1, k) <= B.TOL_CONECTOR || d3(t.p2, k) <= B.TOL_CONECTOR; }); })
        .sort(function (a, b) { return d2(a, ancora) - d2(b, ancora); })[0] || null;
    }
    if (!temEsgoto) {
      if (Object.keys(jaAp).length) decide("amb.esgoto_ligado", "O esgoto dos aparelhos deste cômodo é o que você desenhou: ficou como está.");
    } else if (bocaLivre) {
      destinos.esgoto = { tipo: "ponto", id: caixaPronta.id, conector: { x: bocaLivre.x, y: bocaLivre.y, z: bocaLivre.z, dn: num(bocaLivre.dn, 40) } };   // hid:ok DN da boca da ficha; 40 só se a família não informar
      decide("amb.boca_livre", "O esgoto que faltava vai à boca livre da caixa sifonada " + caixaPronta.id + ".");
    } else if (tqs.length) {
      destinos.esgoto = { tipo: "tubo_queda", id: tqs[0].id, x: tqs[0].x, z: tqs[0].z, yBase: tqs[0].yBase, yTopo: tqs[0].yTopo, existente: true,
        ventilado: verticais(estado, "ventilacao", gerados).some(function (v) { return d2(v, tqs[0]) <= B.TOL && v.yBase <= tqs[0].yTopo + B.TOL; }) };
      /* 15/11/2026 (auditoria do PDF real: "TQ sem ventilação primária no topo"): o tubo de queda que o usuário pôs e ninguém ventilou ganha o PROLONGAMENTO acima do topo — um trecho
         de ventilação NOVO (o TQ dele não muda) do topo do TQ até acima da cobertura (4.3.6, pelo HidNormas) com o terminal; DN = o do TQ (ventilação primária é o prolongamento dele).
         Sem cobertura no modelo o topo vem da parede/laje mais alta (ou do teto) e a PENDÊNCIA avisa. parametros.ventilacaoPrimariaTQ = false desliga. */
      if (!destinos.esgoto.ventilado && par.ventilacaoPrimariaTQ !== false) (function () {
        var tq0 = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return String(t.id) === String(tqs[0].id); })[0], dnTq = tq0 ? num(tq0.dn, 100) : 100;   // hid:ok DN do TQ do modelo; 100 só se o trecho sumiu
        var tpQ = topoVentilacao(estado, piso, tetoA, NR), idVp = ambId + "-tq-vp";
        if (!(tpQ && isFinite(tpQ.y) && tpQ.y > tqs[0].yTopo + B.TOL)) { pend("amb.tq_vp", "o tubo de queda " + tqs[0].id + " não tem ventilação primária no topo e o terminal acima da cobertura não coube (topo a " + f2(tqs[0].yTopo) + " m): prolongue até acima da cobertura (NBR 8160 4.3.6)", [tqs[0].id]); return; }
        novas.forEach(function (o) { if (o.op === "trecho" && String(o.id) === String(tqs[0].id) && !o.continua) o.continua = "p1"; });   /* o tubo de queda e o prolongamento são um tubo só: sem isto nascia uma luva entre os dois */
        novas.push({ op: "trecho", id: idVp, sistema: "ventilacao", material: "pvc_esgoto", dn: dnTq, p1: { x: r4(tqs[0].x), y: r4(tqs[0].yTopo), z: r4(tqs[0].z) }, p2: { x: r4(tqs[0].x), y: r4(tpQ.y), z: r4(tqs[0].z) }, vertical: true, tomada: tqs[0].id, continua: "p1", amb: ambId, ambParte: "ventilacao" });
        /* no tubo de queda do próprio traçado os dois nascem juntos e são um tubo só (como no prédio): com a marca de tubo dividido nas duas pontas, a rede não põe luva entre eles (js/biminst.js partidoIni) */
        if (tqs[0].auto) { novas[novas.length - 1].partidoIni = true; novas.forEach(function (o) { if (o.op === "trecho" && String(o.id) === String(tqs[0].id)) o.partidoIni = true; }); }
          /* tomada + continua no pé = o prolongamento do TQ (js/biminst.js, ventilação primária): sem as duas o topo do TQ e o pé do prolongamento ficavam como 2 pontas soltas (16/12/2026) */
        if (B.PECAS.terminal_ventilacao && arr(B.PECAS.terminal_ventilacao.dns).indexOf(String(dnTq)) >= 0) novas.push({ op: "peca", id: idVp + "-terminal", peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dnTq), x: r4(tqs[0].x), y: r4(tpQ.y), z: r4(tqs[0].z), amb: ambId, ambParte: "ventilacao" });
        else { novas[novas.length - 1].continua = "ambos"; pend("amb.ventilacao.terminal", "terminal de ventilação DN " + dnTq + " sem peça no catálogo: a ponta do prolongamento do TQ " + tqs[0].id + " ficou aberta", [idVp]); }
        aviso("tubo de queda " + tqs[0].id + " sem ventilação primária no topo: acrescentado o prolongamento DN " + dnTq + " até " + f2(tpQ.y) + " m (" + tpQ.origem + ") com o terminal — o tubo de queda do projeto não foi alterado", [tqs[0].id, idVp], null);
        if (tpQ.pend) pend(tpQ.pend.chave, tpQ.pend.motivo, [idVp]);
      })();
    } else if (terreo && !redesDoUsuario(estado).length && (ciUser = caixaInspecaoDoUsuario(estado, ancora))) {
      /* a CAIXA DE INSPEÇÃO que o usuário pôs lá fora (sem linha da rede desenhada): o ramal do ambiente vai até ELA. A família
         vira a peça do traçado (o cilindro de captura recebe tubo em qualquer cota) e a profundidade sai do traçado */
      if (ciUser.converter) { ciUser.converter.forEach(function (o) { novas.push(o); }); }
      movidas.forEach(function (o) { novas.push(o); }); movidas = [];
      obst.familias = arr(obst.familias).filter(function (v) { return String(v.id) !== ciUser.id; });   /* a família vai virar a peça: não é obstáculo */
      /* ⚠ PELO LADO DA SAÍDA NINGUÉM ENTRA (27/12/2026, casa popular): o ramal do tanque chegava na caixa por cima do coletor que sai dela, um tubo dentro do outro, contra o fluxo.
         O começo do coletor vira lugar ocupado: o ramal chega por um dos outros três lados */
      arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
        if (!t || t.sistema !== "esgoto" || !t.p1 || !t.p2) return; var a = t.p1, b = t.p2, cap = num(B.PECAS.caixa_inspecao.captura, 0);
        if (num(b.y, 0) > num(a.y, 0)) { a = t.p2; b = t.p1; }
        var Ls = d2(a, b); if (d2(a, ciUser) > cap || d2(b, ciUser) <= cap || Ls < EPS) return;
        var s0 = cap, s1 = Math.min(Ls, cap + 0.5), us = { x: (b.x - a.x) / Ls, z: (b.z - a.z) / Ls }; if (s1 - s0 < 0.05) return;   // hid:ok 50 cm: o joelho de 45° e o toco que virariam para dentro da boca de saída
        obst.familias.push({ id: ciUser.id + "~saida", famId: "saida-da-caixa", cx: r4(a.x + us.x * (s0 + s1) / 2), cz: r4(a.z + us.z * (s0 + s1) / 2), ux: us.x, uz: us.z, hl: r4((s1 - s0) / 2), hw: raio(num(t.dn, B.MATERIAIS.pvc_esgoto.dn)), y0: r4(piso - 2), y1: r4(piso) });   // hid:ok 2 m: qualquer profundidade de caixa
      });
      destinos.esgoto = { tipo: "ponto", id: ciUser.id, conector: { x: ciUser.x, y: piso, z: ciUser.z, dn: B.MATERIAIS.pvc_esgoto.dn }, cotaLivre: true, entradaMax: entradaMaxCaixa(ciUser.y, ciUser.tipoCaixa, ciUser.tampa),
        /* a profundidade da caixa dele: o motor avisa quando o tubo chega abaixo do fundo (caixa rasa) — js/hidrota.js, cota pelo fluxo */
        topo: ciUser.y, fundo: isFinite(num(ciUser.prof, NaN)) ? r4(num(ciUser.y, 0) - num(ciUser.prof, 0)) : null };
      decide("amb.caixa_inspecao", "O ramal do ambiente vai até a caixa de inspeção " + ciUser.id + " que já está no modelo.");
      out.caixaInspecaoUsuario = ciUser.id;
    } else if (terreo) {
      var pE = esperaFora(paredes, ancora, par, estado.hidRedes, estado, caixa && !baciaEs ? { x: caixa.x, z: caixa.z } : null);
      /* a caixa sifonada já está do lado de fora (tanque na varanda/quintal): a espera caía a 10 cm dela e a rede não tinha onde encaixar. O ramal vai até a linha da rede */
      if (pE && !pE.lateral && tanqueCx && caixa && d2(pE, caixa) < 0.6) {   // hid:ok 60 cm: a caixa, o joelho e a caixa de inspeção não cabem em menos
        var LRt = dep("HidRede", "./hidrede.js"), qT = null;
        if (LRt && LRt._int) arr(estado.hidRedes).forEach(function (rd) { if (!rd || arr(rd.pontos).length < 2) return; var pj = LRt._int.projetar(LRt._int.linha(rd.pontos), caixa); if (pj && (!qT || pj.d < qT.d)) qT = pj; });
        if (qT && qT.d >= 0.6) {   // hid:ok a mesma medida
          pE = { x: r4(qT.x), z: r4(qT.z), lateral: true };
          /* ⚠ A SAÍDA ACOMPANHA A CAIXA (27/12/2026, casa popular): a caixa sifonada ia para o melhor lugar 20 cm ao lado e a saída ficava no pé do lugar velho: dois joelhos para voltar */
          peDaCaixa = function (cxQ) {
            var m = null; arr(estado.hidRedes).forEach(function (rd) { if (!rd || arr(rd.pontos).length < 2) return; var pj = LRt._int.projetar(LRt._int.linha(rd.pontos), cxQ); if (pj && (!m || pj.d < m.d)) m = pj; });
            if (!m || m.d < 0.59) return null;   // hid:ok a mesma medida, com 1 cm de tolerância
            var dq = {}; Object.keys(destinos).forEach(function (k) { dq[k] = destinos[k]; });
            var eq = {}; Object.keys(destinos.esgoto).forEach(function (k) { eq[k] = destinos.esgoto[k]; });
            eq.conector = { x: r4(m.x), y: piso, z: r4(m.z), dn: destinos.esgoto.conector.dn }; eq.entradaMax = entradaMaxRede(eq.conector, piso); dq.esgoto = eq; return dq;
          };
        }
      }
      /* a saída acompanha a caixa também na parede (28/12/2026): com a caixa 25 cm ao lado, a saída ficava em frente ao lugar velho e o ramal fazia dois joelhos para achá-la */
      if (pE && !pE.lateral && tanqueCx && caixa && !peDaCaixa) peDaCaixa = function (cxQ) {
        var m = esperaFora(paredes, cxQ, par, estado.hidRedes, estado, { x: cxQ.x, z: cxQ.z });
        if (!m || m.lateral || (Math.abs(m.x - esperaEs.x) > 0.01 && Math.abs(m.z - esperaEs.z) > 0.01) || d2(m, cxQ) < 0.59) return null;   // hid:ok na mesma parede (1 cm); a mesma medida, com 1 cm de tolerância
        var dq = {}; Object.keys(destinos).forEach(function (k) { dq[k] = destinos[k]; });
        var eq = {}; Object.keys(destinos.esgoto).forEach(function (k) { eq[k] = destinos.esgoto[k]; });
        eq.conector = { x: r4(m.x), y: piso, z: r4(m.z), dn: destinos.esgoto.conector.dn }; eq.entradaMax = entradaMaxRede(eq.conector, piso); dq.esgoto = eq; return dq;
      };
      if (pE && !pE.lateral && !baciaEs && !tanqueCx) {
        var tnqs = [], outs = []; aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "esgoto") (a.aparelho === "tanque" ? tnqs : outs).push(c); }); });
        if (!outs.length && caixa) outs.push({ x: caixa.x, z: caixa.z });   /* a máquina não tem conector de esgoto (a espera é peça do kit): o tronco vem da caixa sifonada dela */
        var pE2 = tnqs.length ? esperaDepoisDosAparelhos(pE, ancora, tnqs, estado.hidRedes, paredes, par, estado, outs) : null;
        if (pE2) { decide("amb.espera_depois", "A espera do esgoto andou " + f2(d2(pE, pE2)) + " m ao longo da parede, até uma folga depois do tanque no sentido da rede: a junção de 45° do ramal do tanque no tronco precisa dessa folga a favor do fluxo."); pE = pE2; }
      }
      var pE3 = arr(par.desviarTubos).length ? esperaLivreDeTubo(pE, obst.familias.filter(function (v) { return v.famId === "tubo-existente"; }), paredes, estado, par, raio(B.MATERIAIS.pvc_esgoto.dn), (function () { var L = []; aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "esgoto") L.push(c); }); }); return L; })()) : null;
      if (pE3) { decide("amb.espera_desvio", "A saída do esgoto andou " + f2(d2(pE, pE3)) + " m ao longo da parede para não atravessar o tubo que já está ali."); pE = pE3; }
      if (!pE) { pend("amb.espera_esgoto", "sem paredes no modelo para achar o lado de fora do ambiente: informe o destino do esgoto", ids, { tipo: "destino", sistema: "esgoto" }); }
      else { esperaEs = { x: pE.x, y: piso, z: pE.z }; destinos.esgoto = { tipo: "ponto", id: ambId + "-esp-es", conector: { x: pE.x, y: piso, z: pE.z, dn: B.MATERIAIS.pvc_esgoto.dn }, cotaLivre: true,
          /* a espera é onde a rede (js/hidrede.js) põe a 1ª caixa de inspeção: o ramal já chega na cota de entrada dela, sem a descida na espera */
          entradaMax: entradaMaxRede(pE, piso) }; }
    } else pend("amb.tubo_queda", "ambiente fora do térreo sem tubo de queda perto: ponha o TQ no shaft (ou use Replicar unidade, que alinha as prumadas)", ids, { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" });
    /* a COLUNA DE VENTILAÇÃO do prédio (vertical de ventilação que passa pelo teto deste pavimento, fora do eixo de um TQ): o
       ventilador do ambiente vai até ela sob o teto, em vez de subir sozinho até a cobertura — inclusive no térreo do prédio */
    var eixosTQ = verticais(estado, "esgoto", gerados);
    var cvs = verticais(estado, "ventilacao", gerados).filter(function (v) { return d2(v, ancora) <= geo(par, "raioAmbiente") && v.yBase < tetoA.y && v.yTopo > tetoA.y && !eixosTQ.some(function (t) { return d2(t, v) <= B.TOL; }); }).sort(function (a, b) { return d2(a, ancora) - d2(b, ancora); });
    if (cvs.length && (tqs.length || tqPredio)) destinos.ventilacao = cvs[0];
    var cols = verticais(estado, "agua_fria", gerados).filter(function (v) { return d2(v, ancora) <= geo(par, "raioAmbiente"); }).sort(function (a, b) { return d2(a, ancora) - d2(b, ancora); });
    function destinoAF(E) { return { tipo: "ponto", id: ambId + "-esp-af", x: E.x, y: E.y, z: E.z, conector: { x: E.x, y: E.y, z: E.z, dn: B.MATERIAIS.pvc_soldavel.dn } }; }
    var esperaAlt = null;
    /* v3-água (06/11/2026): aquecedor no modelo = a água FRIA corre uma camada (um passo) mais funda que a quente — a espera do ambiente, os
       pontos de parede e o ramal no mesmo plano (a conta do js/hidkit.js extraAF e do reservaAQ abaixo): o ramal passa por trás das descidas
       da água quente sem o Z de 5 cm (joelho + toco + joelho) na espera e em cada ponto */
    var xAF = (function () {
      var HFa = dep("HidFamilias", "./hidfamilias.js");
      if (!HFa || !HFa.porId) return 0;
      return arr(estado.familias).some(function (f) { var F = HFa.porId(f.famId); return !!F && F.categoria === "equipamento" && arr(F.sistemas).indexOf("agua_quente") >= 0; }) ? geo(par, "passo") : 0;
    })();
    /* ⚠ A ESPERA PARA ABAIXO DA VIGA (22/12/2026). Roteiro do defeito: banheiro com viga no topo das quatro paredes (fundo a 2,50 m, teto a 2,80 m) — a
       espera nascia sob o teto, DENTRO da altura da viga; todas as rotas da água caíam em "furo em viga" e o cômodo saía sem ramal. O barrilete já
       passa pela frente da viga e entra na parede por baixo dela (js/hidbarrilete.js): a espera só precisa estar lá. A cinta não conta (o tubo passa nela). */
    function yEsperaAF(P, yTeto) {
      var rE = raio(B.MATERIAIS.pvc_soldavel.dn), y = yTeto;
      arr(obst.vigas).forEach(function (v) {
        if (!v || v.cinta || !v.p1 || !v.p2) return;
        var fundo = num(v.topo, 0) - num(v.altura, 0);
        if (fundo < y && num(v.topo, 0) > piso + geo(par, "peDireito") / 2 && fundo - geo(par, "folga") - rE > piso + 1.9 && distSeg(P, v.p1, v.p2) <= num(v.largura, 0) / 2 + rE + EPS) y = r4(fundo - geo(par, "folga") - rE);   // hid:ok 1,90 m: acima das louças, do registro e da saída da ducha não cabe mais nada
      });
      return y;
    }
    function noMantido() {
      var pts = []; aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "agua_fria") pts.push(c); }); });
      return arr(par._aguaDe).filter(function (n) { return String(n.amb) === String(ambId) && n.y > piso - geo(par, "alturaEnchimento") && n.y < tetoA.y + geo(par, "margemNo"); }).map(function (n) {
        return { n: n, d: Math.min.apply(null, pts.map(function (p) { return Math.abs(p.x - n.x) + Math.abs(num(p.y, 0) - n.y) + Math.abs(p.z - n.z); })) }; })
        .filter(function (q) { return q.d <= geo(par, "raioAmbiente"); }).sort(function (a, b) { return a.d - b.d; }).map(function (q) { return q.n; })[0] || null;
    }
    var juntar = null, temAF = aparelhos.some(function (a) { return a.conectores.some(function (c) { return c.sistema === "agua_fria"; }); }), aRG = K.altura("RG"), esperaAF = null;
    if (temAF) {
      /* o kit da válvula já sobe uma prumada própria: a espera do ambiente fica ao lado dela, na ponta da parede molhada
         oposta aos aparelhos (o ramal corre reto pela parede até todos) */
      var colKit = kitOps.filter(function (o) { return /-vd-ramal$/.test(txt(o.id)); })[0];
      /* A ÁGUA CONTINUA DO QUE FICOU (26/12/2026, js/hidmanter.js): o ramal que a pessoa ajustou está vivo e falta água em outro ponto do cômodo → ele deriva do nó
         mais perto do ramal mantido. Antes nascia uma 2ª espera no teto e a descida nova atravessava o ramal que ficou. */
      var noM = noMantido();
      if (noM) {
        destinos.agua_fria = { tipo: "ponto", id: noM.id, conector: { x: noM.x, y: noM.y, z: noM.z, dn: noM.dn }, existente: true, doRamal: true, semRegistro: noM.registro };
        decide("amb.agua", "O ramal novo deriva do tubo " + noM.id + ", que ficou como você deixou.");
      }
      else if (cols.length && !(colKit && cols[0].id === colKit.id)) destinos.agua_fria = { tipo: "coluna", id: cols[0].id, x: cols[0].x, z: cols[0].z, yBase: cols[0].yBase, yTopo: cols[0].yTopo, existente: true };
      else {
        var base = colKit ? { x: colKit.p1.x, z: colKit.p1.z } : null, nW = null, baseEixo = null;
        if (!base) { var comPar = aparelhos.filter(function (a) { return a.conectores.some(function (c) { return c.sistema === "agua_fria" && c.parede; }); }), a0 = comPar[0];
          /* a tentativa "subida da água por outra parede": a referência passa ao 1º aparelho preso em parede de outra direção */
          if (par.trocarParedeAgua && a0) { var pr0 = a0.conectores.filter(function (c) { return c.sistema === "agua_fria" && c.parede; })[0].parede; a0 = comPar.filter(function (a) { var q0 = a.conectores.filter(function (c) { return c.sistema === "agua_fria" && c.parede; })[0].parede; return Math.abs(q0.x - pr0.x) + Math.abs(q0.z - pr0.z) > 0.5; })[0] || a0; }   // hid:ok normais de paredes diferentes
          var c0 = a0 ? a0.conectores.filter(function (c) { return c.sistema === "agua_fria" && c.parede; })[0] : null; if (c0) { nW = c0.parede; var eW = geo(par, "embutir") + xAF + Math.max(0, num(c0.parede.d, 0)); base = { x: r4(c0.x + c0.parede.x * eW), z: r4(c0.z + c0.parede.z * eW) };
          /* o EIXO da parede atrás do ponto (a alternativa da espera desce nele: FRENTE H1, ver abaixo) — a busca da parede pela FACE */
          var dF0 = Math.max(0, num(c0.parede.d, 0)), wF0 = K._int.paredeDe(estado, { x: c0.x + c0.parede.x * dF0, z: c0.z + c0.parede.z * dF0 }, null);
          if (wF0) { var eA0 = dF0 + wF0.esp / 2; baseEixo = { x: r4(c0.x + c0.parede.x * eA0), z: r4(c0.z + c0.parede.z * eA0) }; } } }   /* o mesmo eixo embutido do HidRota (normEntrada: embutir + d) — com a louça longe da parede, a parede DE VERDADE */
        else { var cb = K._int.conectores(avaliarFam, M.fams.filter(function (f) { return String(f.id) === String(colKit.kit); })[0] || M.fams[0]).filter(function (c) { return c.parede; })[0]; nW = cb ? cb.parede : null; }
        if (base && nW) {
          /* ⚠ a espera do ambiente fica na PONTA da fileira de pontos, nunca entre eles: entre dois pontos o 2º não acha
             derivação (o tronco perto do registro é proibido de receber derivação) e a estratégia "parede" caía — a área de
             serviço (tanque e máquina) ficava sem traçado. Afastamento = registro + folgas do traçado; do lado da válvula
             quando há (a prumada dela fica fora do ramal), e nunca em cima dela. */
          var tg = { x: -nW.z, z: nW.x }, ts = [], tV = colKit ? 0 : null;
          aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "agua_fria") ts.push((c.x - base.x) * tg.x + (c.z - base.z) * tg.z); }); });
          var gap = geo(par, "distanciaRegistro") + B.ACESSORIO_PADRAO / 2 + geo(par, "margemNo") * 2 + geo(par, "passo"), lat = geo(par, "lateralEntradaAF");
          /* v3-água (06/11/2026): sem a prumada da válvula, a espera ao lado da referência faz tê + toco + tê — o toco com no mínimo 30 cm (o auditor reprova < 30 cm entre conexões; TRACAR-E2E, referência no meio da fileira) */
          if (!colKit) lat = Math.max(lat, 0.31);   // hid:ok 31 cm: acima do limite de 30 cm do toco entre conexões
          var tMin = ts.length ? Math.min.apply(null, ts) : 0, tMax = ts.length ? Math.max.apply(null, ts) : 0;
          var gapP = par._esperaPerto ? Math.min(gap, Math.max(lat, 0.31)) : gap;   // hid:ok 31 cm: acima do limite de 30 cm do toco entre conexões
          /* ⚠ DOIS BANHEIROS DE COSTAS (27/12/2026, suíte): as duas descidas caíam no mesmo ponto da parede, uma de cada lado, a 5 cm. A coluna DN 50 de uma batia na da outra e o
             barrilete não ligava NENHUMA: seis pontos sem água. A descida do 2º ambiente que cairia em cima da do vizinho anda 30 cm (cabem as duas colunas, os registros e os tês) */
          var vizAF = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) {
            return t.sistema === "agua_fria" && t.continua && t.p1 && t.p2 && !t.kit && !/-af-v$/.test(String(t.id)) && String(t.id).indexOf(ambId + "-") !== 0 && Math.abs(t.p1.x - t.p2.x) + Math.abs(t.p1.z - t.p2.z) < 1e-3 && Math.max(t.p1.y, t.p2.y) > piso + 1.5 && Math.max(t.p1.y, t.p2.y) < piso + geo(par, "peDireito") + 1;   // hid:ok 1 mm: vertical; entre 1,5 m do piso e 1 m acima do forro: a espera deste pavimento. A espera solta do kit (…-af-v) sai quando o ambiente dela é traçado: não conta
          });
          function juntoDeViz(tc) { var qx = base.x + tg.x * tc, qz = base.z + tg.z * tc; return vizAF.some(function (t) { return Math.hypot(t.p1.x - qx, t.p1.z - qz) < 0.15 - EPS; }); }   // hid:ok 15 cm: duas colunas DN 50 com os registros lado a lado
          function noVao(ax) { return arr(obst.aberturas).some(function (a) { return a && a.p1 && a.p2 && distSeg(ax, a.p1, a.p2) < num(a.espessura, 0) / 2 + geo(par, "afastParede") + geo(par, "embutir"); }); }
          var cands = [{ t: tMin - gapP, lado: -1 }, { t: tMax + gapP, lado: 1 }];
          if (vizAF.length && cands.some(function (c) { return juntoDeViz(c.t); })) cands = cands.concat(cands.map(function (c) { return { t: c.t + c.lado * 0.30, lado: c.lado }; })).filter(function (c) { return !juntoDeViz(c.t); });   // hid:ok 30 cm: o limite do toco entre conexões
          cands = cands.filter(function (c) {
            if (par._esperaPerto && c.lado !== par._esperaPerto) return false;
            var ax = { x: base.x + tg.x * c.t, z: base.z + tg.z * c.t }, face = { x: ax.x - nW.x * geo(par, "embutir"), z: ax.z - nW.z * geo(par, "embutir") }, w = K._int.paredeDe(estado, face, null);
            if (!w) return false;
            var wu = { x: w.p2.x - w.p1.x, z: w.p2.z - w.p1.z }, Lw = Math.sqrt(wu.x * wu.x + wu.z * wu.z), tw = ((face.x - w.p1.x) * wu.x + (face.z - w.p1.z) * wu.z) / Lw;
            /* ⚠ 27/12/2026 (dois banheiros de costas): no canto a parede achada era a EXTERNA, perpendicular à fileira, e a conta do canto passava: a descida e o registro do 2º chuveiro
               ficavam dentro da parede externa, fora do box */
            if (Math.abs(wu.x * tg.x + wu.z * tg.z) / Lw < 0.99) return false;   // hid:ok a parede da fileira (cosseno ~ 1)
            var mg = geo(par, "afastParede") + w.esp / 2 + (colKit ? lat : 0);   /* longe da ponta da parede (canto); com válvula, cabe o barrilete curto */
            if (tw < mg || tw > Lw - mg) return false;
            /* ⚠ (15/11/2026, Casa 487) nunca no VÃO de porta/janela: a ponta da fileira do banheiro do fundo caía na porta da lavanderia vizinha
               (a mesma parede continua) e a água fria ficava "sem caminho livre" — a zona da abertura é proibida para o tubo */
            if (noVao(ax)) return false;   // amb:esperaForaDoVao
            if (tV != null && Math.abs(c.t - tV) < geo(par, "afastamento") * 2) return false;   /* não em cima da prumada da válvula */
            return true;
          }).sort(function (a, b) { return tV != null ? Math.abs(a.t - tV) - Math.abs(b.t - tV) : Math.abs(a.t) - Math.abs(b.t); });
          var tE0, tAlt = null;
          if (cands.length) { tE0 = cands[0].t; if (gap > lat + EPS) Object.defineProperty(out, "esperaNaPonta", { value: cands[0].lado, configurable: true }); }
          else {
            /* sem lugar na ponta: ao lado da referência, do lado dos aparelhos (o traçado avisa se não fechar) */
            var cm = ts.length ? ts.reduce(function (a, b) { return a + b; }, 0) / ts.length : 0;
            if (cm < 0) tg = { x: -tg.x, z: -tg.z };
            /* FRENTE H1 (20/10/2026): a ALTERNATIVA longe o bastante da referência para o REGISTRO e a faixa sem derivação depois
               dele caberem ANTES dela (o `gap` da ponta da fileira + um passo da grade + a distância entre nós). Com a `lat` o
               registro cai na projeção do ponto de referência: com o eixo embutido da bacia girada na parede de verdade, o ramal
               dela contornava o registro e CRUZAVA o tronco ("registro sem tubo" — a tentativa anterior, planta em L). A `lat`
               continua a 1ª (a CASA fecha com ela); o traçado (5) troca para a alternativa só se a da `lat` cruzar a si mesma. */
            tE0 = lat;
            /* B3 (06/11/2026, R-C9: o registro vai na descida da entrada, o pé dela é o tê — js/hidrota.js regDesc): a referência na PONTA
               da fileira e abaixo do ramal — a espera desce NO EIXO dela e segue reta até o ponto (o tê do pé tem a descida como passagem
               e o ramal como derivação). Antes ficava a lateralEntradaAF (20 cm) ao lado: tê + toco de 20 cm + joelho (TE_TOCO_JOELHO). */
            var naPonta = !colKit && c0 && ts.length > 1 && (Math.abs(tMin) < 1e-3 || Math.abs(tMax) < 1e-3) && aRG.ok && num(c0.y, 0) < piso + aRG.valor - geo(par, "margemNo");   // hid:ok 1 mm: a referência é a ponta
            if (naPonta) tE0 = 0;
            /* ⚠ JANELA EM CIMA DO LAVATÓRIO (27/12/2026): sem lugar na ponta, a descida ficava ao lado da referência, dentro do vão da janela, e o cômodo saía sem ramal nem ventilação.
               Com a janela ali, ela anda pela mesma parede até o primeiro lugar livre do vão, a 31 cm ou mais de cada ponto (o limite do toco entre conexões); o ramal passa sob o peitoril */
            if (!colKit && noVao({ x: base.x + tg.x * tE0, z: base.z + tg.z * tE0 })) {
              var tVs = ts.map(function (t) { return cm < 0 ? -t : t; }), livreV = null;
              for (var kV = 1; kV * geo(par, "chanfro") <= 4 && livreV == null; kV++) [1, -1].forEach(function (sV) {   // hid:ok 4 m ao longo da parede do cômodo
                if (livreV != null) return; var tL = r4(sV * kV * geo(par, "chanfro")), axL = { x: base.x + tg.x * tL, z: base.z + tg.z * tL };
                if (noVao(axL) || tVs.some(function (t) { return Math.abs(t - tL) < lat - EPS; })) return;
                var wL = K._int.paredeDe(estado, { x: axL.x - nW.x * geo(par, "embutir"), z: axL.z - nW.z * geo(par, "embutir") }, null); if (!wL) return;
                var uL = { x: wL.p2.x - wL.p1.x, z: wL.p2.z - wL.p1.z }, LL = Math.sqrt(uL.x * uL.x + uL.z * uL.z), pL = ((axL.x - wL.p1.x) * uL.x + (axL.z - wL.p1.z) * uL.z) / LL, mL = geo(par, "afastParede") + wL.esp / 2;
                if (pL >= mL && pL <= LL - mL) livreV = tL;
              });
              if (livreV != null) { tE0 = livreV; naPonta = true; }
            }
            var gq = gap + geo(par, "passo") + geo(par, "margemNo"), qG = { x: base.x + tg.x * gq - nW.x * geo(par, "embutir"), z: base.z + tg.z * gq - nW.z * geo(par, "embutir") }, wG = colKit ? null : K._int.paredeDe(estado, qG, null);
            if (wG) {
              var wgu = { x: wG.p2.x - wG.p1.x, z: wG.p2.z - wG.p1.z }, Lg = Math.sqrt(wgu.x * wgu.x + wgu.z * wgu.z), tG = ((qG.x - wG.p1.x) * wgu.x + (qG.z - wG.p1.z) * wgu.z) / Lg, mgG = geo(par, "afastParede") + wG.esp / 2;
              if (tG >= mgG && tG <= Lg - mgG) tAlt = gq;
            }
            if (!naPonta) aviso("a espera de água do ambiente não coube na ponta da fileira de pontos: ficou ao lado da referência — confira o traçado", ids, { tipo: "destino", sistema: "agua_fria" });
          }
          /* ⚠ NA LINHA DA CAIXA D'ÁGUA (28/12/2026, suíte): a descida do cômodo caía a 9 cm da linha da tomada da caixa, e o barrilete terminava em joelho, 9 cm de tubo e joelho: as duas
             conexões DN 50 nem cabem. A descida corre dentro da parede e pode andar: vai para a linha da tomada ou, sem lugar nela, para longe o bastante para a perna se montar.
             ⚠ Só de poucos centímetros e com as mesmas regras de sempre: a 31 cm de cada ponto, fora do vão, na mesma parede e longe da descida do vizinho */
          if (!colKit && tE0 !== 0) {
            var HBt = dep("HidBarrilete", "./hidbarrilete.js"), curtoB = HBt && HBt.tocoCurto ? HBt.tocoCurto() : 0, tE1 = tE0;
            var pertoT = (HBt && HBt.tomadas ? HBt.tomadas(estado, avaliarFam) : []).map(function (q) { return (q.x - base.x) * tg.x + (q.z - base.z) * tg.z; }).filter(function (t) { return Math.abs(t - tE0) > 0.002 && Math.abs(t - tE0) < curtoB - EPS; })[0];   // hid:ok 2 mm: já está na linha
            if (pertoT != null) {
              var tsG = []; aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "agua_fria") tsG.push((c.x - base.x) * tg.x + (c.z - base.z) * tg.z); }); });
              var alvoT = [pertoT, pertoT + curtoB, pertoT - curtoB].filter(function (t) {
                var ax = { x: base.x + tg.x * t, z: base.z + tg.z * t }, w = K._int.paredeDe(estado, { x: ax.x - nW.x * geo(par, "embutir"), z: ax.z - nW.z * geo(par, "embutir") }, null); if (!w || noVao(ax) || juntoDeViz(t)) return false;
                if (tsG.some(function (p) { return Math.abs(p - t) < 0.31 - EPS || (p - tE0) * (p - t) < 0; })) return false;   // hid:ok 31 cm: acima do limite de 30 cm do toco entre conexões
                var wu = { x: w.p2.x - w.p1.x, z: w.p2.z - w.p1.z }, Lw = Math.sqrt(wu.x * wu.x + wu.z * wu.z), tw = ((ax.x - w.p1.x) * wu.x + (ax.z - w.p1.z) * wu.z) / Lw, mg = geo(par, "afastParede") + w.esp / 2;
                return Math.abs(wu.x * tg.x + wu.z * tg.z) / Lw > 0.99 && tw >= mg && tw <= Lw - mg;   // hid:ok a parede da fileira (cosseno ~ 1)
              }).sort(function (a, b) { return (a === pertoT ? 0 : 1) - (b === pertoT ? 0 : 1) || Math.abs(a - tE0) - Math.abs(b - tE0); })[0];
              if (alvoT != null) tE1 = r4(alvoT);
            }
            if (tE1 !== tE0) { decide("amb.agua.linha_caixa", "A descida de água do cômodo andou " + fcmAmb(Math.abs(tE1 - tE0)) + " cm na parede para ficar " + (tE1 === r4(pertoT) ? "na linha" : "afastada") + " da saída da caixa d'água, sem trecho curto entre conexões."); tE0 = tE1; }
          }
          /* ⚠ A DESCIDA EM CIMA DO ELETRODUTO (pedido 261, 29/12/2026). Roteiro do defeito: o eletroduto do chuveiro corre dentro da mesma parede, 2,5 cm ao lado da descida; a coluna
             do barrilete esbarrava nele e o banheiro inteiro ficava sem água ("desça à mão"). A tentativa "desviar" só mudava o ramal, nunca a descida. Agora, na tentativa que traz os
             tubos do choque (desviarTubos), a descida anda pela parede até o primeiro lugar livre deles, com as regras de sempre: longe do canto, fora do vão e da descida do vizinho */
          var volsD = arr(par.desviarTubos).length ? obst.familias.filter(function (v) { return v.famId === "tubo-existente" && v.y1 > piso + (aRG.ok ? aRG.valor : 0); }) : [];
          if (!colKit && volsD.length) {
            var rD = raio(50) + num(HR() && HR().GEO && HR().GEO.folga, 0) + 0.01;   // hid:ok DN 50 = o mínimo da coluna (decisão da RA) e 1 cm de sobra para a régua do barrilete
            var livreD = function (t) { var q = { x: base.x + tg.x * t, z: base.z + tg.z * t }; return !volsD.some(function (v) { var dx = q.x - v.cx, dz = q.z - v.cz; return Math.abs(dx * v.ux + dz * v.uz) < v.hl + rD && Math.abs(-dx * v.uz + dz * v.ux) < v.hw + rD; }); };
            if (!livreD(tE0)) {
              var tsD = []; aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "agua_fria") tsD.push((c.x - base.x) * tg.x + (c.z - base.z) * tg.z); }); });
              var achD = null, serveD = function (t) {
                var ax = { x: base.x + tg.x * t, z: base.z + tg.z * t }, w = K._int.paredeDe(estado, { x: ax.x - nW.x * geo(par, "embutir"), z: ax.z - nW.z * geo(par, "embutir") }, null); if (!w || !livreD(t) || noVao(ax) || juntoDeViz(t)) return false;
                if (tsD.some(function (p) { return Math.abs(p - t) < 0.31 - EPS; })) return false;   // hid:ok 31 cm: acima do limite de 30 cm do toco entre conexões
                var wu = { x: w.p2.x - w.p1.x, z: w.p2.z - w.p1.z }, Lw = Math.sqrt(wu.x * wu.x + wu.z * wu.z), tw = ((ax.x - w.p1.x) * wu.x + (ax.z - w.p1.z) * wu.z) / Lw, mg = geo(par, "afastParede") + w.esp / 2;
                return Math.abs(wu.x * tg.x + wu.z * tg.z) / Lw > 0.99 && tw >= mg && tw <= Lw - mg;   // hid:ok a parede da fileira (cosseno ~ 1)
              };
              for (var kD = 1; kD <= 80 && achD == null; kD++) [1, -1].forEach(function (sD) { var t = r4(tE0 + sD * kD * 0.05); if (achD == null && serveD(t)) achD = t; });   // hid:ok até 4 m ao longo da parede do cômodo, passo de 5 cm
              if (achD != null) { decide("amb.agua.desvio", "A descida de água do cômodo andou " + fcmAmb(Math.abs(achD - tE0)) + " cm na parede para não encostar no tubo que já estava ali."); tE0 = achD; if (tAlt != null && !livreD(tAlt)) tAlt = null; }
            }
          }
          /* ⚠ 26/12/2026 (TOCO_ENTRE_CONEXOES de 5 cm no auditor, BAN-COZINHA-AQ e CASA-AQ): com aquecedor o ramal corre um passo mais fundo na parede (xAF), mas a espera
             ao lado da prumada da válvula ficava no plano dela: a descida chegava 5 cm à frente do ramal e fazia joelho, 5 cm, joelho. A espera nasce no plano do ramal */
          var fdE = colKit ? xAF : 0;
          var pE0 = { x: r4(base.x + tg.x * tE0 + nW.x * fdE), z: r4(base.z + tg.z * tE0 + nW.z * fdE) }, tE = K._int.tetoDe(estado, { x: r4(pE0.x - nW.x * geo(par, "embutir")), z: r4(pE0.z - nW.z * geo(par, "embutir")) }, piso);
          esperaAF = { x: pE0.x, y: colKit ? r4(Math.max(colKit.p1.y, colKit.p2.y)) : yEsperaAF(pE0, r4(tE.y - geo(par, "folga"))), z: pE0.z };
          /* a prumada exclusiva da válvula (NBR 5626, 6.10.4.1) termina em espera PRÓPRIA, separada da do consumo do banheiro
             (N23, 26/10/2026: antes se juntavam num tê — ver o "-afb" mais abaixo) */
          if (colKit) juntar = { de: { x: colKit.p1.x, y: esperaAF.y, z: colKit.p1.z }, tg: tg, dn: Math.max(num(colKit.dn, 0), B.MATERIAIS.pvc_soldavel.dn) };
          tetoA = tE;
          destinos.agua_fria = destinoAF(esperaAF);
          if (tAlt != null) {
            var bA = baseEixo || base, pA = { x: r4(bA.x + tg.x * tAlt), z: r4(bA.z + tg.z * tAlt) }, tEA = K._int.tetoDe(estado, { x: r4(pA.x - nW.x * geo(par, "embutir")), z: r4(pA.z - nW.z * geo(par, "embutir")) }, piso);
            if (Math.abs(tEA.y - tE.y) < EPS) esperaAlt = { x: pA.x, y: esperaAF.y, z: pA.z };   /* o mesmo teto: a mesma altura de espera */
          }
          decide("amb.agua", "Espera do ambiente em " + f2(esperaAF.y) + " m (" + tetoA.origem + "), ramal a " + (aRG.ok ? f2(aRG.valor) : "?") + " m do piso.");
        } else pend("amb.agua", "sem parede atrás dos pontos de água para embutir a entrada do ramal: indique a coluna de água fria", ids, { tipo: "destino", sistema: "agua_fria" });
      }
    }

    /* 5) TRAÇADO (HidRota) */
    var parR = { terreo: terreo, prefixo: ambId + "-", peDireito: r4(tetoA.y - piso), estrategias: terreo ? ["parede", "piso"] : ["parede", "piso", "forro"] };
    if (aRG.ok) parR.alturaRamalAF = aRG.valor;
    if (xAF > 0) parR.embutirExtraAF = xAF;   /* os pontos de parede de água fria no mesmo plano fundo (js/hidrota.js, normEntrada) */
    /* B3 (06/11/2026, R-AQ4): aquecedor no modelo (equipamento com água quente; a mesma conta do js/hidkitui.js temFonteAQ) = a água quente
       vai ser traçada DEPOIS pelo eixo embutido dos pontos de parede (a 1ª camada do js/hidaqtraco.js): o ramal de água fria deixa esse
       prumo livre (js/hidrota.js, entrada.reservaAQ) */
    var reservaAQ = [];
    (function () {
      var HFq = dep("HidFamilias", "./hidfamilias.js"), emb = geo(par, "embutir");
      if (!HFq || !HFq.porId || !arr(estado.familias).some(function (f) { var F = HFq.porId(f.famId); return !!F && F.categoria === "equipamento" && arr(F.sistemas).indexOf("agua_quente") >= 0; })) return;
      M.fams.forEach(function (f) { K._int.conectores(avaliarFam, f).forEach(function (c) {
        if (c.sistema !== "agua_quente" || !c.parede) return;
        var nx = num(c.parede.x, 0), nz = num(c.parede.z, 0), L = Math.sqrt(nx * nx + nz * nz); if (!(L > EPS)) return;
        var e = emb + Math.max(0, num(c.parede.d, 0));
        reservaAQ.push({ x: r4(c.x + nx / L * e), y: c.y, z: r4(c.z + nz / L * e), dn: c.dn });
      }); });
    })();
    Object.keys(par).forEach(function (k) { if (HR().GEO[k] != null && par[k] != null) parR[k] = par[k]; });
    if (par.rapido) parR.rapido = true;
    if (par.reservaTe === true) parR.reservaTe = true;   /* o refazer da tomada da ventilação (ligarSemEncaixe): a rota reserva o espaço do tê */
    /* o traçado do ambiente com uma caixa sifonada (a escolhida ou uma alternativa) e destinos dados */
    /* ⚠ a espera do kit que este traçado vira entra na rota JÁ VIRADA (test-hid-predio [8]): a malha da busca nasce dos tubos do modelo, e com a espera ainda no lugar velho o esgoto do
       banheiro saía 1,7 cm diferente quando a pessoa mandava traçar de novo sem ter mudado nada */
    var esperasViradas = {};
    /* soEsgoto = a estratégia: só o esgoto, numa estratégia só. É a conta curta que ordena os lugares da caixa sifonada (a água quase não muda com ela) */
    function rotearCom(cxP, dest, soEsgoto) {
      var opsModelo = soInst(opsLimpo).filter(function (o) { return !(o.kitVirado && voltou[String(o.id)]); }).map(function (o) { return o.op === "trecho" && esperasViradas[o.id] || o; }).concat(novas.filter(function (o) { return o.op === "peca" && o.ambParte !== "caixa_sifonada"; })).concat(cxP && cxP._op ? [cxP._op] : []);
      var pecasRota = pecas.map(function (k) { return { id: k.id, peca: k.peca, sistema: "esgoto", dn: k.dn, x: k.x, y: k.y, z: k.z, grupo: "1" }; });
      if (cxP && !pecas.some(function (k) { return k.id === cxP.id; })) pecasRota.push({ id: cxP.id, peca: cxP.peca, sistema: "esgoto", dn: cxP.dn, x: cxP.x, y: cxP.y, z: cxP.z, grupo: "1" });
      var en = { aparelhos: aparelhos, pecas: pecasRota, caixasGordura: cgsRota, entradaMaxCG: entradaMaxGordura(), obstaculos: obst, destinos: dest, grupos: [{ id: "1", piso: piso }], piso: piso, parametros: parR, opsModelo: opsModelo, reservaAQ: reservaAQ };
      if (soEsgoto) {
        var parE = {}; Object.keys(parR).forEach(function (k) { parE[k] = parR[k]; }); parE.estrategias = [soEsgoto]; en.parametros = parE; en.reservaAQ = [];
        en.aparelhos = aparelhos.map(function (a) { var a2 = {}; Object.keys(a).forEach(function (k) { a2[k] = a[k]; }); a2.conectores = arr(a.conectores).filter(function (c) { return c.sistema === "esgoto"; }); return a2; }).filter(function (a) { return a.conectores.length; });
        try { return H.propor(en); } catch (eS) { return null; }
      }
      try { return H.propor(en); } catch (eR) { pend("amb.rota", "o traçado falhou: " + (eR && eR.message ? eR.message : eR), ids); return null; }
    }
    /* FRENTE H1 (20/10/2026): a ÁGUA do traçado cruza a si mesma? Dois trechos horizontais de água na mesma cota (a soma dos
       raios) que se atravessam em planta pelo MEIO dos dois (fora das pontas: ali é tê/joelho) — tubo atravessando tubo, sem
       conexão. 0 = ok, 1 = cruza, 2 = sem opção. */
    function autoCruzaAF(ops) {
      var ts = arr(ops).filter(function (o) { return o.op === "trecho" && o.sistema === "agua_fria" && o.p1 && o.p2 && Math.abs(o.p1.y - o.p2.y) < EPS; });
      for (var i = 0; i < ts.length; i++) for (var j = i + 1; j < ts.length; j++) {
        var a = ts[i], b = ts[j], rr = raio(a.dn) + raio(b.dn); if (Math.abs(a.p1.y - b.p1.y) >= rr) continue;
        var ux = a.p2.x - a.p1.x, uz = a.p2.z - a.p1.z, vx = b.p2.x - b.p1.x, vz = b.p2.z - b.p1.z, den = ux * vz - uz * vx, La = Math.sqrt(ux * ux + uz * uz), Lb = Math.sqrt(vx * vx + vz * vz);
        if (Math.abs(den) < EPS || !(La > B.TOL) || !(Lb > B.TOL)) continue;   /* paralelos (encostar é a regra do afastamento) */
        var wx = b.p1.x - a.p1.x, wz = b.p1.z - a.p1.z, t = (wx * vz - wz * vx) / den, u = (wx * uz - wz * ux) / den;
        if (t * La > B.TOL && (1 - t) * La > B.TOL && u * Lb > B.TOL && (1 - u) * Lb > B.TOL) return true;
      }
      return false;
    }
    /* a água desta opção × o esgoto que já está no modelo (e o esgoto dela × a água que já está): o HidCriterios só com esses tubos,
       no escopo dos da opção (o cruzamento entre dois tubos existentes não é desta rota) */
    function aguaSobEsgotoExistente(opsO) {
      var Hc = dep("HidCriterios", "./hidcriterios.js"); if (!Hc || !Hc.auditar) return [];
      var LIQ_E = { esgoto: 1, pluvial: 1, dreno: 1 }, AG_E = { agua_fria: 1, agua_quente: 1 };
      var novosT = arr(opsO).filter(function (o) { return o.op === "trecho" && (LIQ_E[o.sistema] || AG_E[o.sistema]); });
      var exist = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return (LIQ_E[t.sistema] || AG_E[t.sistema]) && String(t.id).indexOf(ambId + "-") !== 0; });
      if (!novosT.length || !exist.length) return [];
      var temA = novosT.some(function (t) { return AG_E[t.sistema]; }) || exist.some(function (t) { return AG_E[t.sistema]; });
      if (!temA) return [];
      function tt(t) { return { id: String(t.id), sistema: t.sistema, dn: t.dn, material: t.material, p1: t.p1, p2: t.p2 }; }
      var A = null;
      try { A = Hc.auditar({ trechos: novosT.map(tt).concat(exist.map(tt)), escopo: novosT.map(function (t) { return String(t.id); }), piso: piso, obstaculos: { lajes: arr(obstTodos && obstTodos.lajes) } }); }   /* todas as lajes do modelo (não só as do pavimento): a isenção "laje entre os dois" (revisão 20/10) */ catch (eC) { return []; }
      return arr(A && A.apontamentos).filter(function (a) { return a.regra === "interferencia.aguaSobEsgoto"; });
    }
    /* FRENTE H3: os tubos de água da opção que ATRAVESSAM (folga entre geratrizes < 0) um tubo de água que já está no modelo sem se
       ligar a ele (nenhuma ponta de um no outro) — [id novo, id existente] */
    function atravessaAgua(opsO) {
      var AG = { agua_fria: 1, agua_quente: 1 }, out0 = [];
      var exist = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return AG[t.sistema] && String(t.id).indexOf(ambId + "-") !== 0; });
      function liga(a, b) { return [a.p1, a.p2].some(function (p) { return H._int.segSeg3(p, p, b.p1, b.p2) <= B.TOL; }) || [b.p1, b.p2].some(function (p) { return H._int.segSeg3(p, p, a.p1, a.p2) <= B.TOL; }); }
      arr(opsO).forEach(function (n) {
        if (n.op !== "trecho" || !AG[n.sistema] || !n.p1 || !n.p2) return;
        exist.forEach(function (e) { if (e.sistema === n.sistema && !liga(n, e) && H._int.segSeg3(n.p1, n.p2, e.p1, e.p2) - raio(num(n.dn, 0)) - raio(num(e.dn, 0)) < -EPS) out0.push([String(n.id), String(e.id)]); });
      });
      return out0;
    }
    /* o mesmo com o ESGOTO (26/12/2026): quantas vezes o ramal da opção passa por dentro de um tubo de esgoto que já está no modelo — a descida da máquina de
       lavar vem com o kit, e a rota só conhece os tubos dela mesma. */
    function atravessaEsgoto(opsO) {
      var n0 = 0, exist = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === "esgoto" && String(t.id).indexOf(ambId + "-") !== 0; });
      function liga(a, b) { return [a.p1, a.p2].some(function (p) { return H._int.segSeg3(p, p, b.p1, b.p2) <= B.TOL; }) || [b.p1, b.p2].some(function (p) { return H._int.segSeg3(p, p, a.p1, a.p2) <= B.TOL; }); }
      arr(opsO).forEach(function (n) {
        if (n.op !== "trecho" || n.sistema !== "esgoto" || !n.p1 || !n.p2) return;
        exist.forEach(function (e) { if (!liga(n, e) && H._int.segSeg3(n.p1, n.p2, e.p1, e.p2) - raio(num(n.dn, 0)) - raio(num(e.dn, 0)) < -EPS) n0++; });
      });
      return n0;
    }
    /* v3-água (06/11/2026): o ramal de água do ambiente que passa POR TRÁS da subida do registro do chuveiro (o desvio no fundo da parede, a 5 cm
       dela, que a atravessaAgua não acusa): vira o Z de 5 cm (joelho + toco + joelho) na espera. `pe` = o pé da subida; o ramal horizontal acima
       dele, passando a menos de 7,5 cm (planta) pelo MEIO do trecho. O mesmo remédio do H3 abaixo: a espera vira para o lado de onde vem a água. */
    function passaPorTras(opsO, pe) {
      var achou = false;
      arr(opsO).forEach(function (n) {
        if (achou || n.op !== "trecho" || n.sistema !== "agua_fria" || !n.p1 || !n.p2 || Math.abs(n.p1.y - n.p2.y) > EPS_AMB || n.p1.y < pe.y - 0.05) return;   // hid:ok tolerância geométrica (5 cm) da cota do trecho em relação ao piso do ambiente
        var ux = n.p2.x - n.p1.x, uz = n.p2.z - n.p1.z, L = Math.sqrt(ux * ux + uz * uz); if (!(L > EPS_AMB)) return;
        var t = ((pe.x - n.p1.x) * ux + (pe.z - n.p1.z) * uz) / L;   /* distância do começo até o pé da perpendicular */
        if (t <= 0.02 || L - t <= 0.02) return;   // hid:ok tolerância geométrica (2 cm) para o ponto de derivação não cair na ponta do trecho
        if (Math.sqrt(Math.pow(pe.x - (n.p1.x + ux / L * t), 2) + Math.pow(pe.z - (n.p1.z + uz / L * t), 2)) <= 0.075) achou = true;   // hid:ok 7,5 cm: metade do passo da grade + folga
      });
      return achou;
    }
    /* FRENTE H3 (20/10/2026, decidido pela coordenação — BACKLOG #79): o ramal de água do ambiente que cruza, na MESMA parede, um tubo
       de água que já está no modelo (o ramal exclusivo da válvula de descarga que desce da coluna do prédio) com menos que a folga
       entre tubos (HidRota.GEO.folga, critério de projeto) entre as geratrizes EXTERNAS: no trecho do cruzamento o ramal vai MAIS
       FUNDO na parede (desvio por trás: duas curvas de 45° para entrar e duas para voltar), o que falta para a folga. Só se couber: o cobrimento
       (HidRota.GEO.cobrimento) até a outra face da parede. Não cabe ou há registro no trecho: fica como está (o auditor acusa). */
    /* REVISOR H3: os trechos DEITADOS de esgoto da opção cujo fundo externo fica abaixo do topo da laje estrutural que está sob eles
       (a laje do rebaixo: topo entre piso − alturaEnchimento e o piso) — [{ id, cm }] */
    function caimentoDoAmbiente() {
      var HC = dep("HidCaimento", "./hidcaimento.js"), Bi = BI(), LRc = dep("HidRede", "./hidrede.js"), CIc = dep("HidCI", "./hidcigeo.js"), G = H.GEO; if (!HC) return null;
      var g = function (k) { return par[k] != null && isFinite(Number(par[k])) ? Number(par[k]) : num(G[k], 0); }, dE = destinos.esgoto, Pd = dE ? dE.conector || dE : null, pts = [], tronco = 0;
      var NOME = { bacia_caixa_acoplada: "bacia", bacia_valvula: "bacia", chuveiro: "ralo do box", chuveiro_eletrico: "ralo do box", ralo_seco: "ralo do box", ralo_sifonado: "ralo", espera_maquina: "máquina de lavar", lavatorio: "lavatório", pia_cozinha: "pia da cozinha", mictorio: "mictório", bide: "bidê", maquina_lavar_roupa: "máquina de lavar", maquina_lavar_louca: "lava-louças", bidet: "bidê" };
      function ponto(ref, tipo, c, dn, direto, ap) {
        tronco = Math.max(tronco, dn); pts.push({ ref: ref, ap: ap, nome: NOME[tipo] || String(tipo || "ponto").replace(/_/g, " "), x: num(c.x, 0), y: c.y, z: num(c.z, 0), dn: dn, naCaixa: !!(caixa && (H.PARA_CAIXA[tipo] || (tanqueCx && ap === String(tanqueCx.id))) && !(direto && H.SIFAO_PROPRIO[tipo])) });
      }
      aparelhos.forEach(function (a) { a.conectores.forEach(function (c) {
        if (c.sistema !== "esgoto") return; var q = NN().consulta("es.aparelhos", { aparelho: a.aparelhoEs || a.aparelho }, "dn_min"), dn = q && q.ok ? num(q.valor, 0) : 0;
        ponto(a.id + ":" + c.id, a.aparelho, c, dn > 0 ? dn : num(c.dn, Bi.MATERIAIS.pvc_esgoto.dn), !!a.direto, String(a.id)); }); });
      pecas.forEach(function (k) { if (caixa && k.id === caixa.id) return; var ds = String(k.dn || Bi.PECAS[k.peca].dn).split("x"); ponto(String(k.id), k.peca, { x: k.x, y: k.y, z: k.z }, num(ds[ds.length - 1], 0) || Bi.MATERIAIS.pvc_esgoto.dn, false, String(k.id)); });
      var cxS = caixa ? { id: String(caixa.id), x: num(caixa.x, 0), z: num(caixa.z, 0), dn: (function () { var ds = String(caixa.dn || Bi.PECAS.caixa_sifonada.dn).split("x"); return num(ds[ds.length - 1], 0); })() } : null;
      if (cxS) tronco = Math.max(tronco, cxS.dn);
      var vigas = [], modo = par.baldrameModo || (arr(estado.hidRedes)[0] || {}).baldrame || "por_baixo", fg = LRc ? num(par.folgaBaldrame, LRc.GEO_REDE.folgaBaldrame) : 0;
      if (terreo && LRc && modo === "por_baixo") vigas = LRc.baldrames(estado, par).lista;
      function cruza(a, b, dn, lista) { return LRc.cruzamentos({ x: a.x, y: 0, z: a.z }, { x: b.x, y: 0, z: b.z }, raio(dn), lista).filter(function (q) { return q.atravessa; }); }
      var andar = terreo ? [] : arr(obstTodos.vigas).map(function (v) { var b = H._int.retSeg(v.p1, v.p2, num(v.largura, 0)); if (b) { b.id = v.id; b.y1 = num(v.topo, 0); b.y0 = b.y1 - num(v.altura, 0); } return b; }).filter(Boolean);
      var lajes = terreo ? [] : arr(obstTodos.lajes).filter(function (l) { return num(l.espessura, 0) > H._int.LAJE_MIN && l.topo <= piso + EPS && l.topo > piso - g("alturaEnchimento") - EPS && pts.some(function (p) { return p.x >= Math.min(l.x0, l.x1) - EPS && p.x <= Math.max(l.x0, l.x1) + EPS && p.z >= Math.min(l.z0, l.z1) - EPS && p.z <= Math.max(l.z0, l.z1) + EPS; }); }).sort(function (a, b) { return a.topo - b.topo; });
      var daEspera = dE && esperaEs && String(dE.id) === ambId + "-esp-es", nmD = !dE ? null : dE.tipo === "tubo_queda" ? "o tubo de queda " + dE.id : daEspera ? "a saída para a rede" : ciUser && String(dE.id) === String(ciUser.id) ? "a caixa de inspeção " + dE.id : "a caixa " + dE.id;
      /* sem ambiente desenhado o código interno não diz nada a ninguém: o cômodo é chamado pelo que tem nele */
      var quem = pts.map(function (p) { return p.nome; }).filter(function (n, i, L) { return L.indexOf(n) === i; }).slice(0, 3).join(", ");   // hid:ok até 3 aparelhos no nome
      var rC = HC.conferir({ amb: ambId, nome: M.bim && M.bim.nome ? M.bim.nome : quem ? "Ambiente com " + quem : "Ambiente " + ambId, terreo: terreo, piso: piso, pontos: pts, caixa: cxS, dnTronco: tronco,
        destino: Pd && isFinite(num(Pd.x, NaN)) ? { id: daEspera ? null : String(dE.id), nome: nmD, x: num(Pd.x, 0), z: num(Pd.z, 0), yBase: dE.tipo === "tubo_queda" ? dE.yBase : null, fundo: dE.fundo != null ? dE.fundo : null, topo: dE.topo != null ? dE.topo : null } : null,
        viga: vigas.length ? function (a, b, dn) { var q = cruza(a, b, dn, vigas).sort(function (x, y) { return x.b.yBase - y.b.yBase; })[0]; return q ? { id: q.b.id, yMax: q.b.yBase - fg - raio(dn), t: q.faixa[0] } : null; } : null,
        cruzaViga: andar.length && LRc ? function (a, b, dn, y) { return cruza(a, b, dn, andar.filter(function (v) { return v.y0 < y + raio(dn) && v.y1 > y - raio(dn); })).map(function (q) { return String(q.b.id); }); } : null,
        laje: lajes[0] ? { id: String(lajes[0].id), topo: num(lajes[0].topo, 0) } : null, decl: function (dn) { return Math.max(Bi.declMinDn("esgoto", dn), num(par.declividade, 0)); }, raio: raio, dns: Bi.MATERIAIS.pvc_esgoto.dns,
        cobrimento: g("cobrimento"), quedaMin: g("quedaMin"), alturaEnchimento: g("alturaEnchimento"), margem: g("margemNo"), profMax: CIc && CIc.normaPV ? CIc.normaPV().profMax : null });
      rC.piso = piso; rC.aparelhos = ids; return rC;
    }
    /* contaSob = o tubo por baixo da laje também conta (é o que o filtro da faixa da ventilação quer: a faixa não pode mandar o esgoto para o forro) */
    function esgotoNaLaje(opsO, contaSob) {
      var Ls = arr(obstTodos && obstTodos.lajes).filter(function (l) { var tp = num(l.topo, NaN); return num(l.espessura, 0) > H._int.LAJE_MIN && tp <= piso + EPS && tp > piso - geo(par, "alturaEnchimento") - EPS; }), out0 = [];
      if (!Ls.length) return out0;
      arr(opsO).forEach(function (o) {
        if (o.op !== "trecho" || o.sistema !== "esgoto" || !o.p1 || !o.p2) return;
        var Lh = d2(o.p1, o.p2); if (!(Lh > EPS) || Math.abs(o.p1.y - o.p2.y) >= Lh) return;   /* só o deitado (a descida no shaft não) */
        var rr = deExt(o) / 2, pior = 0, quais = [];
        [o.p1, o.p2, { x: (o.p1.x + o.p2.x) / 2, y: (o.p1.y + o.p2.y) / 2, z: (o.p1.z + o.p2.z) / 2 }].forEach(function (p) {
          Ls.forEach(function (l) {
            if (!(p.x >= Math.min(l.x0, l.x1) - EPS && p.x <= Math.max(l.x0, l.x1) + EPS && p.z >= Math.min(l.z0, l.z1) - EPS && p.z <= Math.max(l.z0, l.z1) + EPS)) return;
            if (!contaSob && p.y + rr <= num(l.topo, 0) - num(l.espessura, 0) + EPS) return;   /* por baixo da laje, no forro: não está dentro dela */
            var entra = num(l.topo, 0) - (p.y - rr); if (entra > EPS && quais.indexOf(String(l.id)) < 0) quais.push(String(l.id)); pior = Math.max(pior, entra);
          });
        });
        if (pior > EPS) out0.push({ id: String(o.id), cm: r4(pior * 100), lajes: quais });
      });
      return out0;
    }
    function deExt(t) { var Gm = dep("BimInstGeo", "./biminstgeo.js"); try { var c = Gm && Gm.cotasTubo ? Gm.cotasTubo(t.material, t.dn) : null; if (c && c.de > 0) return c.de / 1000; } catch (e0) {} return num(t.dn, 0) / 1000; }
    /* B3 (06/11/2026): o HidRota já vê a água fria do modelo como obstáculo (js/hidrota.js tubosAgua) e passa POR TRÁS do ramal da
       válvula na própria rota — o desvioAtras (abaixo) não acha mais cruzamento. A DECISÃO continua declarada: o ramal do ambiente que
       corre na parede, no eixo mais fundo que o da descida existente que ele cruza em planta (a menos da folga + raios + 2 cm dela). */
    function desvioAtrasDoMotor() {
      if (out.decisoes.some(function (d) { return d.id === "amb.desvio_atras"; })) return;
      var folga = geo(par, "folga"), exist = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === "agua_fria" && String(t.id).indexOf(ambId + "-") !== 0 && d2(t.p1, t.p2) <= EPS; });
      novas.some(function (n) {
        if (n.op !== "trecho" || n.sistema !== "agua_fria" || n.amb !== ambId || Math.abs(n.p1.y - n.p2.y) > EPS) return false;
        var e = exist.filter(function (t) { var y0 = Math.min(t.p1.y, t.p2.y), y1 = Math.max(t.p1.y, t.p2.y); if (n.p1.y < y0 - B.ACESSORIO_PADRAO || n.p1.y > y1 + B.ACESSORIO_PADRAO) return false;   /* o registro da válvula divide a descida (ramal / ramalb) */ var dd = distSeg(t.p1, n.p1, n.p2) - deExt(t) / 2 - deExt(n) / 2; return dd >= folga - EPS && dd < folga + 0.02; })[0];   // hid:ok 2 cm: o desvio justo da folga
        if (!e) return false;
        var w = paredes.filter(function (pw) { return distSeg(n.p1, pw.p1, pw.p2) <= num(pw.espessura, 0) / 2 + EPS && distSeg(e.p1, pw.p1, pw.p2) <= num(pw.espessura, 0) / 2 + EPS; })[0];
        if (!w) return false;
        decide("amb.desvio_atras", "O ramal " + n.id + " passa mais fundo na parede " + (w.id || "") + " no cruzamento com " + e.id + ", a " + fcmAmb(folga) + " cm dele entre geratrizes (folga entre tubos, critério de projeto), com o cobrimento até a outra face (o traçado contorna o tubo que já está na parede).");
        return true;
      });
    }
    function desvioAtras() {
      /* ⚠ 27/12/2026: aqui o tubo existente é vertical e o ramal é deitado, então é sempre cruzamento a 90°: vale a folga de cruzamento do roteador (2,5 cm), e não a de tubos
         lado a lado (3 cm). Exigir 3 cm fazia o ramal da pia ganhar quatro curvas de 45° para andar 3 mm. */
      var folga = Math.min(geo(par, "folga"), num(H._int.FOLGA_CRUZA, geo(par, "folga"))), cob = geo(par, "cobrimento"), MN = geo(par, "margemNo");
      var exist = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === "agua_fria" && String(t.id).indexOf(ambId + "-") !== 0 && d2(t.p1, t.p2) <= EPS; });   /* verticais */
      if (!exist.length) return;
      var comAc = {}; novas.forEach(function (o) { if (o.op === "acessorio" && o.trecho != null) comAc[String(o.trecho)] = 1; });
      for (var i = 0; i < novas.length; i++) {
        var n = novas[i];
        if (n.op !== "trecho" || n.sistema !== "agua_fria" || n.amb !== ambId || comAc[String(n.id)] || Math.abs(n.p1.y - n.p2.y) > EPS) continue;
        var L = d2(n.p1, n.p2); if (!(L > EPS)) continue;
        var u = { x: (n.p2.x - n.p1.x) / L, z: (n.p2.z - n.p1.z) / L }, nn = { x: -u.z, z: u.x };
        var e = exist.filter(function (t) {
          if ([n.p1, n.p2].some(function (p) { return d2(p, t.p1) <= B.TOL; })) return false;   /* ligado */
          var s = (t.p1.x - n.p1.x) * u.x + (t.p1.z - n.p1.z) * u.z; if (s <= MN || s >= L - MN) return false;
          var dd = H._int.segSeg3(n.p1, n.p2, t.p1, t.p2) - deExt(t) / 2 - deExt(n) / 2;   /* a folga em 3D (a ponta do tubo existente perto do ramal também conta) */
          return dd < folga - EPS;
        })[0];
        if (!e) continue;
        var s0 = (e.p1.x - n.p1.x) * u.x + (e.p1.z - n.p1.z) * u.z, off = (e.p1.x - n.p1.x) * nn.x + (e.p1.z - n.p1.z) * nn.z;
        var need = deExt(e) / 2 + deExt(n) / 2 + folga, delta = r4(need - Math.abs(off)), sg = off >= 0 ? -1 : 1;   /* afasta para o lado oposto ao do tubo existente */
        var w = paredes.filter(function (pw) { return distSeg(n.p1, pw.p1, pw.p2) <= num(pw.espessura, 0) / 2 + EPS && distSeg(n.p2, pw.p1, pw.p2) <= num(pw.espessura, 0) / 2 + EPS; })[0];
        if (!w) continue;
        var Pd = { x: n.p1.x + nn.x * sg * delta, z: n.p1.z + nn.z * sg * delta };
        if (distSeg(Pd, w.p1, w.p2) + deExt(n) / 2 + cob > num(w.espessura, 0) / 2 + EPS) { aviso("o ramal " + n.id + " cruza " + e.id + " a menos da folga e não cabe mais fundo na parede " + (w.id || "") + ": ajuste à mão", [n.id, e.id], { tipo: "ajustar", ids: [n.id, e.id] }); continue; }
        var a1 = s0 - need - delta, b1 = s0 + need + delta;   /* as curvas de 45° andam delta ao longo do ramal */
        if (!(delta > EPS)) continue;
        if (a1 <= MN || b1 >= L - MN) continue;
        var pt = function (s, k) { return { x: r4(n.p1.x + u.x * s + nn.x * sg * k), y: n.p1.y, z: r4(n.p1.z + u.z * s + nn.z * sg * k) }; };
        var A = pt(a1, 0), A2 = pt(a1 + delta, delta), B2 = pt(b1 - delta, delta), B0 = pt(b1, 0), P2 = n.p2;
        var base = copia(n); delete base.continua;
        var pecas = [[n.p1, A, ""], [A, A2, "-d1"], [A2, B2, "-d"], [B2, B0, "-d2"], [B0, P2, "-dc"]].map(function (q) { var o = copia(base); o.id = n.id + q[2]; o.p1 = { x: q[0].x, y: q[0].y, z: q[0].z }; o.p2 = { x: q[1].x, y: q[1].y, z: q[1].z }; return o; });
        if (n.continua === "p1") pecas[0].continua = "p1"; else if (n.continua === "p2") pecas[pecas.length - 1].continua = "p2"; else if (n.continua === "ambos") { pecas[0].continua = "p1"; pecas[pecas.length - 1].continua = "p2"; }
        novas.splice.apply(novas, [i, 1].concat(pecas)); i += pecas.length - 1;
        decide("amb.desvio_atras", "O ramal " + n.id + " passa " + fcmAmb(delta) + " cm mais fundo na parede " + (w.id || "") + " no cruzamento com " + e.id + " (quatro curvas de 45°: duas para entrar, duas para voltar), para ficar a " + fcmAmb(folga) + " cm dele entre geratrizes (folga entre tubos, critério de projeto), com o cobrimento até a outra face.");
      }
    }
    /* V12 (item A, 12/12/2026): o PLANO EMBUTIDO do ramal manda. A espera nasce no eixo do ponto de referência; o ramal, por trás da subida do chuveiro ou uma camada
       mais fundo (água quente), corre noutro plano e o roteador ligava os dois com um toco perpendicular de até `embutir` (tê/joelho + toco = TOCO_ENTRE_CONEXOES). Aqui
       lê-se o plano que o roteador de fato usou: a descida da espera + o toco horizontal no pé dela → { x, z } do outro fim do toco (o plano do ramal) ou null. */
    function jogDaEspera(ops, E) {
      var tr = []; (function ach(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") ach(o.ops); else if (o.op === "trecho" && o.sistema === "agua_fria" && o.p1 && o.p2) tr.push(o); }); })(ops);
      var topo = E, guarda = tr.length + 1;
      function aqui(p, q) { return d2(p, q) <= EPS && Math.abs(num(p.y, 0) - num(q.y, 0)) <= geo(par, "margemNo"); }
      var pe = null, y0 = E.y;
      for (var g0 = 0; g0 < guarda; g0++) {
        var v = tr.filter(function (o) { return [o.p1, o.p2].some(function (p) { return aqui(p, { x: topo.x, y: y0, z: topo.z }); }) && d2(o.p1, o.p2) <= EPS; })[0];
        if (!v) break;
        var cima = aqui(v.p1, { x: topo.x, y: y0, z: topo.z }) ? v.p1 : v.p2, baixo = cima === v.p1 ? v.p2 : v.p1;
        if (!(num(baixo.y, 0) < num(cima.y, 0))) break;
        y0 = num(baixo.y, 0); pe = baixo; tr.splice(tr.indexOf(v), 1);
      }
      if (!pe) return null;
      var h = tr.filter(function (o) { return d2(o.p1, o.p2) > EPS && d2(o.p1, o.p2) <= geo(par, "embutir") * 2 + EPS && [o.p1, o.p2].some(function (p) { return aqui(p, pe); }); })[0];   // hid:ok o toco do plano: até duas camadas embutidas
      if (!h) return null;
      var fim = aqui(h.p1, pe) ? h.p2 : h.p1;
      var outro = tr.filter(function (o) { return o !== h && [o.p1, o.p2].some(function (p) { return aqui(p, fim); }); })[0];
      if (!outro) return null;   /* sem continuação no plano novo: não é desvio de plano (é o toco do ponto) */
      return { x: r4(fim.x), z: r4(fim.z) };
    }
    /* o ponto E é alcançado por uma descida cujo topo se liga ao ramal por um toco (até duas camadas embutidas)? → { x, z } do outro fim do toco (o plano do ramal) ou null */
    function planoDaChegada(ops, E) {
      var tr = arr(ops).filter(function (o) { return o.op === "trecho" && o.sistema === "agua_fria" && o.p1 && o.p2; }), mn = geo(par, "margemNo");
      function em(p, q) { return d2(p, q) <= EPS && Math.abs(num(p.y, 0) - num(q.y, 0)) <= mn; }
      var v = tr.filter(function (o) { return d2(o.p1, o.p2) <= EPS && (em(o.p1, E) || em(o.p2, E)); })[0]; if (!v) return null;
      var topo = em(v.p1, E) ? v.p2 : v.p1, h = tr.filter(function (o) { return d2(o.p1, o.p2) > EPS && d2(o.p1, o.p2) <= geo(par, "embutir") * 2 + EPS && (em(o.p1, topo) || em(o.p2, topo)); });   // hid:ok o toco da troca de camada: até duas camadas embutidas
      if (h.length !== 1 || tr.some(function (o) { return o !== v && o !== h[0] && (em(o.p1, topo) || em(o.p2, topo)); })) return null;   /* outro tubo nasce ali: não é só troca de camada */
      var fim = em(h[0].p1, topo) ? h[0].p2 : h[0].p1;
      return tr.some(function (o) { return o !== h[0] && (em(o.p1, fim) || em(o.p2, fim)); }) ? { x: r4(fim.x), z: r4(fim.z) } : null;
    }
    function notaAF(Rx) { return !Rx || !Rx.opcoes.length ? 2 : (autoCruzaAF(Rx.opcoes[0].ops) ? 1 : 0); }
    var csOp = novas.filter(ehCs)[0] || null;
    if (caixa && csOp) caixa._op = csOp;
    /* a CAIXA DE GORDURA que o usuário pôs (família do OrçaPRO ou do escritório; dentro ou fora da casa — fora é o normal): a pia
       liga NELA (o HidRota não propõe outra). A entrada é o conector dela mais perto da pia. */
    var pias = aparelhos.filter(function (a) { return a.aparelho === "pia_cozinha"; }), cgsRota = [], cgUsadas = {};
    if (pias.length) {
      var pE = null; pias.forEach(function (pa) { pa.conectores.forEach(function (c) { if (c.sistema === "esgoto" && !pE) pE = c; }); });
      /* ⚠ a caixa de gordura que o traçado de OUTRO ambiente pôs não é "do usuário" (16/12/2026, sobrado: a cozinha reaproveitava a da cozinha externa
         e a ENTERRAVA 19 cm para o ramal dela — os dois tubos da cozinha externa ficavam soltos acima dos conectores). Só a sem dono ou a deste ambiente */
      var donoFam = {}; vivas(opsLimpo).forEach(function (o) { if (o && o.op === "familia" && o.id != null && o.amb != null) donoFam[String(o.id)] = String(o.amb); });
      if (pE) dispositivosFamilia(estado).filter(function (q) { return q.tipo === "caixa_gordura" && d2(q.f, pE) <= geo(par, "raioCaixaGordura") && !(donoFam[String(q.id)] && donoFam[String(q.id)] !== String(ambId)); })
        .sort(function (a, b) { return d2(a.f, pE) - d2(b.f, pE); }).slice(0, 1).forEach(function (q) {
          var Ig = HI(), dCg = Ig ? Ig.dentro(estado, q.f, { parametros: par }) : { dentro: false };
          if (dCg.dentro) {
            /* ⚠ PADRÃO: a caixa de gordura fica do LADO DE FORA da parede da cozinha, perto da pia (print 21: ao lado da pia,
               dentro da cozinha). Vai para fora e GIRA: a ENTRADA (câmara receptora) para a pia, a SAÍDA (depois do septo)
               do lado oposto, para a rede */
            var avG = BI().volumesFamilias({ familias: [q.f] }, avaliarFam)[0], rG = avG ? Math.max(avG.hl, avG.hw) : 0.15;   // hid:ok raio padrão se a família não tiver volume
            var evG = caixasDoModelo(estado, q.id); Object.keys(ciMov).forEach(function (k) { evG.push({ x: ciMov[k].x, z: ciMov[k].z, r: num(B.PECAS.caixa_inspecao.r, 0) }); });
            var peG = Ig.posicaoExterna(estado, pE, { raio: rG, afast: Math.max(rG + 0.1, num(par.afastamentoCaixaGordura, Ig.GEO_IMP.afastamentoCaixaGordura)), parametros: par, evitar: evG });   // hid:ok o recuo da caixa de gordura do HidRota
            if (!peG) { pend("amb.caixa_gordura.dentro", "a caixa de gordura " + q.id + " está dentro de ambiente (" + dCg.motivo + ") e não achei lugar do lado de fora da parede da cozinha: mova-a", [q.id], { tipo: "ajustar", ids: [q.id] }); return; }
            var fM = copia(q.f); fM.x = peG.x; fM.z = peG.z;
            var melhorR = null;
            [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(function (rt) { fM.rotY = rt; var e1 = K._int.conectores(avaliarFam, fM).filter(function (c) { return c.sistema === "esgoto" && c.cid === "entrada"; })[0]; if (e1 && (!melhorR || d2(e1, peG.pe) < melhorR.d - EPS)) melhorR = { rt: rt, d: d2(e1, peG.pe) }; });
            fM.rotY = r4(melhorR ? melhorR.rt : num(q.f.rotY, 0));
            novas.push({ op: "mover", id: q.id, cx: peG.x, cz: peG.z, amb: ambId, ambParte: "reaproveitada" });
            if (Math.abs(fM.rotY - num(q.f.rotY, 0)) > EPS) novas.push({ op: "instancia", id: q.id, rotY: fM.rotY, amb: ambId, ambParte: "reaproveitada" });
            obst.familias = arr(obst.familias).filter(function (v) { return String(v.id) !== String(q.id); });
            aviso("caixa de gordura " + q.id + " estava DENTRO de ambiente (" + dCg.motivo + "): movida para fora da parede da cozinha, " + peG.motivo + ", com a entrada virada para a pia e a saída do lado oposto (padrão; NBR 8160 5.1.5)", [q.id], { tipo: "ajustar", ids: [q.id], texto: "Mover para fora" });
            q.f = fM;
          } else {
            /* ⚠ 23/12/2026 — A CAIXA JÁ ESTÁ FORA, MAS DE LADO PARA A PIA (TRACAR-E2E): com a entrada a 90° o ramal entrava por um toco de 14 cm entre dois
               joelhos (as bolsas se sobrepõem) e a saída dava a volta na caixa (270°) até a caixa de inspeção. GIRA no lugar, como já faz quando a move: a
               entrada de frente para a pia. Só sem tubo do projetista ligado nela e com espaço para o giro. */
            var csG = K._int.conectores(avaliarFam, q.f).filter(function (c) { return c.sistema === "esgoto"; }), e0 = csG.filter(function (c) { return c.cid === "entrada"; })[0];
            var volG = BI().volumesFamilias({ familias: [q.f] }, avaliarFam)[0], raioG = volG ? Math.max(volG.hl, volG.hw) : csG.reduce(function (m, c) { return Math.max(m, d2(c, q.f)); }, 0.15) + 0.05;   // hid:ok a caixa enterrada não dá volume: vale a boca mais longe do centro + 5 cm
            var ligada = arr(estado.instalacoes && estado.instalacoes.trechos).some(function (t) { return t.amb == null && t.sistema === "esgoto" && csG.some(function (c) { return [t.p1, t.p2].some(function (p) { return d2(p, c) <= 0.05 && Math.abs(p.y - c.y) <= 0.05; }); }); });   // hid:ok 5 cm = a ponta do tubo no ponto da caixa
            if (e0 && !ligada && d2(q.f, pE) >= raioG + 0.25) {   // hid:ok parede (15 cm) + 10 cm livres para girar
              var fG = copia(q.f), giro = null;
              [1, 2, 3].forEach(function (k) { fG.rotY = num(q.f.rotY, 0) + k * Math.PI / 2; var e2 = K._int.conectores(avaliarFam, fG).filter(function (c) { return c.sistema === "esgoto" && c.cid === "entrada"; })[0], dG = e2 ? d2(e2, pE) : Infinity; if (dG < (giro ? giro.d : d2(e0, pE)) - 0.05) giro = { d: dG, rt: fG.rotY }; });   // hid:ok 5 cm: ganho mínimo que justifica girar
              if (giro) {
                fG.rotY = r4(Math.atan2(Math.sin(giro.rt), Math.cos(giro.rt)));
                novas.push({ op: "instancia", id: q.id, rotY: fG.rotY, amb: ambId, ambParte: "reaproveitada" });
                aviso("caixa de gordura " + q.id + " estava de lado para a pia: girada no lugar, com a entrada virada para a pia e a saída do lado oposto (Ctrl+Z desfaz)", [q.id]);
                q.f = fG;
              }
            }
          }
          var cs = K._int.conectores(avaliarFam, q.f).filter(function (c) { return c.sistema === "esgoto"; });
          var ent = cs.filter(function (c) { return c.cid === "entrada"; })[0] || cs.slice().sort(function (a, b) { return d2(a, pE) - d2(b, pE); })[0];
          if (!ent) { aviso("a caixa de gordura " + q.id + " não tem ponto de entrada de esgoto na família: a pia não liga nela", [q.id], { tipo: "ajustar", ids: [q.id] }); return; }
          /* ⚠ COM TUBO DO PROJETISTA NA BOCA A CAIXA NÃO MUDA DE COTA (revisão de 23/12/2026): descer o corpo soltava o tubo desenhado à mão. O ramal da
             pia é que chega na cota dela; se não chegar, o traçado diz. */
          var presa = arr(estado.instalacoes && estado.instalacoes.trechos).some(function (t) { return t.amb == null && t.kit == null && t.rede == null && t.sistema === "esgoto" && cs.some(function (c) { return [t.p1, t.p2].some(function (p) { return d2(p, c) <= 0.05 && Math.abs(p.y - c.y) <= 0.05; }); }); });   // hid:ok 5 cm = a ponta do tubo no ponto da caixa
          cgsRota.push({ id: q.id, grupo: "1", cotaLivre: !presa, conectores: [{ id: "entrada", sistema: "esgoto", dn: ent.dn, x: ent.x, y: ent.y, z: ent.z }] });
          cgUsadas[q.id] = { f: q.f, entrada: ent, cs: cs };
          decide("amb.caixa_gordura", "A pia liga na caixa de gordura " + q.id + " que já está no modelo" + (poli && !K._int.ambienteDe({ ambientes: [{ calc: { contorno: poli } }] }, q.f) ? " (fora do cômodo, como deve ser)" : "") + ".");
        });
    }
    /* sem caixa de gordura no modelo: a proposta do HidRota vai ao LUGAR DO PADRÃO — fora da parede da cozinha, perto da pia
       (antes: o lado da caixa envolvente da obra, que podia cair longe da cozinha) */
    if (pias.length && !cgsRota.length && HI() && !(par.areaTecnica)) {
      var pP = null; pias.forEach(function (pa) { pa.conectores.forEach(function (c) { if (c.sistema === "esgoto" && !pP) pP = c; }); });
      /* FRENTE H4: 2+ pontos de pia (2 cubas da bancada, 2 pias lado a lado) — a caixa além do ponto da ponta (alemDaPonta) */
      var csPia = []; pias.forEach(function (pa) { pa.conectores.forEach(function (c) { if (c.sistema === "esgoto") csPia.push(c); }); });
      pP = alemDaPonta(csPia, pP, par);
      var peP = pP ? HI().posicaoExterna(estado, pP, { raio: 0.15, afast: num(par.afastamentoCaixaGordura, HI().GEO_IMP.afastamentoCaixaGordura), parametros: par }) : null;   // hid:ok o raio da caixa de gordura padrão (DN300) e o recuo do HidRota
      if (peP) { parR.areaTecnica = { x: peP.x, z: peP.z, auto: true };   /* auto: lugar do padrão, não do projetista — a rota pode andar os centímetros até a linha do tubo (js/hidrota.js DEGRAU_CG) */ decide("amb.caixa_gordura", "Caixa de gordura proposta do lado de fora da parede da cozinha, " + peP.motivo + "."); }
    } else if (pias.length && !cgsRota.length && par.areaTecnica && isFinite(num(par.areaTecnica.x, NaN)) && isFinite(num(par.areaTecnica.z, NaN))) {   /* F6 (Casa 487): o projetista MANDA onde fica a caixa de gordura (parametros.areaTecnica {x,z}) — lote sem faixa externa; antes o parâmetro era ignorado e a caixa caía fora da divisa */
      parR.areaTecnica = { x: num(par.areaTecnica.x, 0), z: num(par.areaTecnica.z, 0) }; decide("amb.caixa_gordura", "Caixa de gordura no ponto indicado pelo projetista (parametros.areaTecnica).");
    }
    var R = null, esperaCG = false;
    /* FRENTE H3 (20/10/2026): no ANDAR do prédio (rebaixo; a ventilação vai à coluna do shaft) o esgoto corria colado ao piso e a
       ventilação da caixa sifonada atravessava o ramal DN 100 da bacia por DENTRO (folga −4,6 cm entre geratrizes): não há como
       passar por cima dele sob o piso. O esgoto do ambiente desce no rebaixo a faixa da ventilação (o diâmetro externo do ramal
       de ventilação da Tabela 8 + a folga entre tubos + o cobrimento), e o deitado da ventilação passa por cima do ramal, sempre
       subindo. Não coube (rebaixo raso): o traçado de antes, e a interferência aparece no Verificar/auditor. */
    var reservaV = 0;
    if (par._reservaEncaixe && num(parR.reservaVentilacao, 0) > 0) reservaV = parR.reservaVentilacao;   /* o refazer do encaixe (ligar): a faixa vem pronta */
    if (!terreo && destinos.ventilacao && destinos.esgoto && parR.reservaVentilacao == null) {
      var uV = 0; aparelhos.forEach(function (a) { var u = NR.uhc(a.aparelho, "ventilação"); uV += u == null ? 0 : u; });
      if (out.caixaSifonada && out.caixaSifonada.uhc) uV = Math.max(uV, out.caixaSifonada.uhc);
      var dnV0 = NR.dnVentRamal(baciaEs ? 1 : 0, uV, "ventilação: ramal " + (baciaEs ? "com" : "sem") + " bacia (Tabela 8)");
      if (dnV0 != null) { reservaV = r4(2 * raio(HRcomercial("ventilacao", dnV0)) + geo(par, "folga") + geo(par, "cobrimento")); parR.reservaVentilacao = reservaV; }
    }
    /* O CAIMENTO CABE? (26/12/2026, js/hidcaimento.js): a conta sai antes da rota, com as mesmas medidas dela. par.soCaimento = só a conta (o "Conferir o caimento",
       que responde sem traçar). A conta que falha não derruba o traçado: fica dito que ela não rodou. */
    try { out.caimento = caimentoDoAmbiente(); } catch (eCa) { out.caimento = null; aviso("Não consegui conferir o caimento deste cômodo antes do traçado (" + (eCa && eCa.message ? eCa.message : eCa) + ").", ids, null); }
    if (par.soCaimento) return out;
    /* o ponto de saída do esgoto afastado mais `anda` metros da parede de fora, com os destinos dele (null = não há fora, ou encostaria em outra parede) */
    function saidaParaFora(anda) {
      var w = null, dw = Infinity; paredes.forEach(function (q) { var d = distSeg(esperaEs, q.p1, q.p2); if (d < dw) { dw = d; w = q; } }); if (!w) return null;
      var L = d2(w.p1, w.p2); if (!(L > 0)) return null;
      var nx = -(w.p2.z - w.p1.z) / L, nz = (w.p2.x - w.p1.x) / L, s0 = (esperaEs.x - w.p1.x) * nx + (esperaEs.z - w.p1.z) * nz; if (s0 < 0) { nx = -nx; nz = -nz; s0 = -s0; }
      if (!(s0 > num(w.espessura, 0) / 2)) return null;   /* espera dentro da parede (saída lateral): não há "fora" */
      if (typeof anda === "function") { anda = anda(w, nx, nz, s0); if (!(anda > 0)) return null; }
      var e2 = { x: r4(esperaEs.x + nx * anda), y: esperaEs.y, z: r4(esperaEs.z + nz * anda) };
      if (paredes.some(function (q) { return distSeg(e2, q.p1, q.p2) < num(q.espessura, 0) / 2 + dw - num(w.espessura, 0) / 2 - EPS; })) return null;   /* encostaria em outra parede */
      var LdS = HI() && HI().lote ? HI().lote(estado) : null;
      if (LdS && !K._int.ambienteDe({ ambientes: [{ calc: { contorno: LdS.contorno } }] }, e2)) return null;   /* fora do lote, nunca */
      var dS = copia(destinos); dS.esgoto = copia(destinos.esgoto); dS.esgoto.conector = copia(destinos.esgoto.conector);
      dS.esgoto.conector.x = e2.x; dS.esgoto.conector.z = e2.z; dS.esgoto.entradaMax = entradaMaxRede(e2, piso);
      return { destinos: dS, espera: e2, anda: anda };
    }
    var raloTrocado = null;   /* o ralo do box que virou sifonado (direto ao ramal): as peças de antes e as de depois */
    if (destinos.esgoto || destinos.agua_fria) {
      R = rotearCom(caixa, destinos);
      /* a descida reservada do vizinho de parede não pode deixar este cômodo sem tubo: sem caminho com ela, o traçado sai como antes e o Verificar aponta o encontro */
      if (!(R && R.opcoes && R.opcoes.length) && obst.familias.some(function (v) { return v.famId === "descida-vizinho"; })) { obst.familias = obst.familias.filter(function (v) { return v.famId !== "descida-vizinho"; }); R = rotearCom(caixa, destinos); }
      if (reservaV && !(R && R.opcoes && R.opcoes.length)) { delete parR.reservaVentilacao; reservaV = 0; R = rotearCom(caixa, destinos); }
      /* RALO QUE VOLTA (rodadas 7 e 8 — o "U" do print 6): o ralo seco do box que vai à caixa sifonada e dali o esgoto VOLTA para trás até o destino
         (o caminho de verdade, nos tubos da opção: ralo → caixa → ramal → destino, mais de 2 × a linha reta e 1,5 m além dela — a régua do auditor,
         ESGOTO_VOLTA). O ralo do KIT vira RALO SIFONADO (desconector próprio, NBR 8160) e vai direto ao ramal por junção de 45°. A troca vale
         sempre que o traçado refeito com o ralo sifonado fecha (sem opção, fica o ralo seco de antes); o custo dos dois traçados NÃO decide nada —
         só entra no texto da decisão (amb.ralo_sifonado), para o projetista ver o que mudou */
      (function () {
        var dE = destinos.esgoto; if (!caixa || !dE || !(R && R.opcoes && R.opcoes.length)) return;
        var Pd = dE.conector || dE; if (!isFinite(num(Pd.x, NaN))) return;
        /* o caminho em planta do esgoto que nasce em q, seguindo os tubos da opção (p1 → p2), passando pelas caixas, até o destino */
        function caminho(ops, q) { return caminhoPlantaEs(ops, q, Pd, caixa); }
        var volta = function (Rr) { return pecas.filter(function (k) { if (k.peca !== "ralo_seco" || !doKit[k.id]) return false; var D = d2(k, Pd), Lc = caminho(Rr.opcoes[0].ops, k); return Lc > 2 * D && Lc - D > 1.5; }); };   // hid:ok a régua do ESGOTO_VOLTA
        var vR = volta(R); if (!vR.length) return;
        var Lantes = vR.map(function (k) { return caminho(R.opcoes[0].ops, k); });
        var antes = pecas.slice();
        pecas = pecas.map(function (k) { if (vR.indexOf(k) < 0) return k; var c = {}; Object.keys(k).forEach(function (q) { c[q] = k[q]; }); c.peca = "ralo_sifonado"; c.dn = B.PECAS.ralo_sifonado.dn; return c; });
        var Rs = rotearCom(caixa, destinos);
        /* ⚠ 27/12/2026 (banheiro de 2 lavatórios): com a caixa no 1º lugar o ralo sifonado podia não ter caminho, e a troca era esquecida para TODOS os outros lugares da caixa: sobrava o
           esgoto do lavatório indo e voltando. Sem caminho aqui, a troca fica guardada e cada lugar é medido dos dois jeitos (medirCs) */
        var fechaRs = !!(Rs && Rs.opcoes && Rs.opcoes.length);
        /* ⚠ A SAÍDA MAIS PARA FORA (28/12/2026, o mesmo banheiro com a bacia encostada na parede de fora): a saída nasce a 45 cm da parede e, entre a bacia e ela, não sobra tubo para a junção da caixa E a
           do ralo. O tronco segue reto até a caixa de inspeção de qualquer jeito: a saída anda nesse rumo até as duas caberem */
        if (!fechaRs && esperaEs && !esperaEs.lateral && terreo && String(dE.id) === ambId + "-esp-es") [0.35, 0.7].some(function (anda) {   // hid:ok uma e duas junções DN 100 × 50 a mais
          var sF = saidaParaFora(anda); if (!sF) return false;
          var Rf = rotearCom(caixa, sF.destinos); if (!(Rf && Rf.opcoes && Rf.opcoes.length)) return false;
          Rs = Rf; fechaRs = true; destinos = sF.destinos; esperaEs = sF.espera;
          decide("amb.espera_alem_do_ramal", "A saída do esgoto andou " + f2(anda) + " m para fora: a caixa sifonada e o ralo do box entram no tronco, cada um na sua junção de 45°.");
          return true;
        });
        raloTrocado = { antes: antes, depois: pecas, ids: vR.map(function (k) { return String(k.id); }) };
        var c0 = R.opcoes[0].custo; if (fechaRs) R = Rs; else pecas = antes;
        vR.forEach(function (k, ik) {
          var o0 = kitOps.filter(function (o) { return o.op === "peca" && String(o.id) === String(k.id); })[0]; if (!o0) return;
          var oN = {}; Object.keys(o0).forEach(function (q) { oN[q] = o0[q]; }); oN.peca = "ralo_sifonado"; oN.dn = B.PECAS.ralo_sifonado.dn; novas.push(oN);
          aviso("ralo seco do box " + k.id + " trocado por RALO SIFONADO: evita o caminho de " + f2(Lantes[ik]) + " m até a caixa sifonada e de volta ao destino (a " + f2(d2(k, Pd)) + " m) — o ralo sifonado tem fecho hídrico próprio (NBR 8160) e entra direto no ramal", [k.id], null);
        });
        decide("amb.ralo_sifonado", "Ralo " + vR.map(function (k) { return k.id; }).join(", ") + " vira RALO SIFONADO e vai direto ao ramal (o esgoto ia até a caixa sifonada e voltava: " + vR.map(function (k, ik) { return f2(Lantes[ik]) + " m contra " + f2(d2(k, Pd)) + " m em linha reta"; }).join("; ") + ")" + (fechaRs ? "; custo do traçado " + f2(Rs.opcoes[0].custo) + " contra " + f2(c0) + " m equivalentes." : "."));
      })();
      /* REVISOR H3 (20/10/2026): a faixa do esgoto no enchimento vai até piso − alturaEnchimento (HidRota.GEO, 0,30 m) sem olhar a
         LAJE do rebaixo — com a reserva, num rebaixo de 20 cm o ramal DN 100 entrava 3,5 cm na laje e, num de 15 cm, 8,5 cm (furo
         de laje sem aviso; sem a reserva o mesmo esgoto cabia). Opção com esgoto deitado abaixo do topo da laje que o apoia: a
         reserva sai (o traçado de antes) com AVISO — a ventilação volta a cruzar o ramal e o Verificar/auditor acusa. */
      var naLaje = [];
      if (reservaV && R && R.opcoes && R.opcoes.length) R.opcoes = R.opcoes.filter(function (o) { var q = esgotoNaLaje(o.ops, true); if (q.length && !naLaje.length) naLaje = q; return !q.length; });
      if (reservaV && R && R.opcoes && !R.opcoes.length && naLaje.length) {
        delete parR.reservaVentilacao; reservaV = 0; R = rotearCom(caixa, destinos);
        aviso("rebaixo raso: o esgoto descido para a ventilação passar por cima do ramal da bacia entraria na laje (" + naLaje.map(function (x) { return x.id + " " + fcmAmb(x.cm / 100) + " cm"; }).join(", ") + ") — ficou o traçado sem a faixa da ventilação; aumente o rebaixo da laje do banheiro ou leve a ventilação pela parede", naLaje.map(function (x) { return x.id; }), { tipo: "ajustar", ids: naLaje.map(function (x) { return x.id; }) });
      }
      /* A LAJE DE VERDADE (26/12/2026): a rota supõe o enchimento do padrão (HidRota.GEO, 0,30 m) e não olha a laje. Num rebaixo de 12 cm o ramal DN 100
         saía 2 cm DENTRO da laje, a 6 cm entrava 8 cm, sem aviso nenhum, e o cartão dizia que o caimento cabia. Com esgoto deitado dentro da laje, a rota
         sai de novo com a altura que existe: ou fecha em cima da laje, ou passa por baixo dela, no forro. ⚠ Se nenhuma das duas fechar, fica o traçado de
         antes (nunca pior que era) com o ponto a corrigir nomeado. O DN e o caimento não mudam. */
      if (!terreo && R && R.opcoes && R.opcoes.length) (function () {
        var q = esgotoNaLaje(R.opcoes[0].ops); if (!q.length) return;
        var topoL = -Infinity; arr(obstTodos.lajes).forEach(function (l) { if (q.some(function (x) { return x.lajes.indexOf(String(l.id)) >= 0; })) topoL = Math.max(topoL, num(l.topo, 0)); });
        var tinha = parR.alturaEnchimento, tinhaV = parR.reservaVentilacao; parR.alturaEnchimento = Math.max(B.TOL, r4(piso - topoL));
        var Rl = rotearCom(caixa, destinos), serve = function (Rr) { return !!(Rr && Rr.opcoes && Rr.opcoes.length && !esgotoNaLaje(Rr.opcoes[0].ops).length); };
        if (!serve(Rl) && tinhaV != null) { delete parR.reservaVentilacao; Rl = rotearCom(caixa, destinos); }
        if (serve(Rl)) {
          var sob = Rl.opcoes[0].estrategia === "forro"; R = Rl; if (parR.reservaVentilacao == null) reservaV = 0;
          decide("amb.laje", "A laje " + q[0].lajes[0] + " está " + f2(piso - topoL) + " m abaixo do piso: o esgoto " + (sob ? "não cabe com caimento em cima dela e passa por baixo, no forro do andar de baixo." : "foi traçado dentro dessa altura."));
          return;
        }
        if (tinha == null) delete parR.alturaEnchimento; else parR.alturaEnchimento = tinha; if (tinhaV != null) parR.reservaVentilacao = tinhaV;
        var pior = q.reduce(function (m, x) { return x.cm > m.cm ? x : m; }, q[0]);
        pend("amb.laje", "o esgoto entra " + fcmAmb(pior.cm / 100) + " cm na laje " + pior.lajes[0] + " (o rebaixo é de " + fcmAmb(piso - topoL) + " cm) e não achei caminho por baixo dela: aumente o rebaixo, aproxime o tubo de queda ou libere o forro do andar de baixo", q.map(function (x) { return x.id; }).concat(pior.lajes));
      })();
      /* FRENTE H3 (20/10/2026, decidido pela coordenação — BACKLOG #78): a espera do kit do CHUVEIRO sai para um lado da subida do
         registro; o ramal que chega do OUTRO lado passava por dentro da subida (e2e-hid-tracar, −2 cm). A espera VIRA para o lado de
         onde vem a água (o espelho pela subida) e o ramal segue na parede, chegando ao registro sem atravessar a subida. A troca é
         op do KIT (as marcas kit/kitParte dele, sem a do ambiente: refazer o ambiente não apaga o tubo do kit) */
      if (R && R.opcoes && R.opcoes.length) {
        var virados = [], atrav0 = atravessaAgua(R.opcoes[0].ops);
        M.fams.forEach(function (f) {
          if (tipos[f.id] !== "chuveiro" || !esperaCh[f.id]) return;
          var opE = kitOps.filter(function (o) { return o.op === "trecho" && String(o.kit) === String(f.id) && /-ch-espera$/.test(txt(o.id)); })[0];
          if (!opE) return;
          var pref = txt(opE.id).replace(/-espera$/, "-");   /* os tubos do kit do chuveiro: <kit>-ch-* */
          var aberta = opE.continua === "p2" ? "p2" : "p1", pe = aberta === "p1" ? opE.p2 : opE.p1, E0 = opE[aberta];
          if (!atrav0.some(function (x) { return String(x[1]).indexOf(pref) === 0; }) && !passaPorTras(R.opcoes[0].ops, pe)) return;
          var E1 = { x: r4(2 * pe.x - E0.x), y: E0.y, z: r4(2 * pe.z - E0.z) };
          var ap = aparelhos.filter(function (a) { return String(a.id) === String(f.id); })[0], cAF = ap ? ap.conectores.filter(function (c) { return c.sistema === "agua_fria"; })[0] : null;
          if (!cAF) return;
          var guarda = { x: cAF.x, z: cAF.z };
          cAF.x = E1.x; cAF.z = E1.z;
          virados.push({ f: f, opE: opE, aberta: aberta, E1: E1, cAF: cAF, guarda: guarda, pe: pe });
        });
        if (virados.length) {
          var Rv = rotearCom(caixa, destinos);
          if (Rv && Rv.opcoes && Rv.opcoes.length && !atravessaAgua(Rv.opcoes[0].ops).length && !virados.some(function (v) { return passaPorTras(Rv.opcoes[0].ops, v.pe); })) {
            R = Rv;
            virados.forEach(function (v) {
              var nv = copia(v.opE); nv[v.aberta] = { x: v.E1.x, y: v.E1.y, z: v.E1.z }; delete nv.amb; delete nv.ambParte; nv.kitVirado = true; nv.esperaEra = v.opE.esperaEra || v.guarda;
              novas.push(nv); esperaCh[v.f.id] = v.E1;
              decide("amb.espera_chuveiro", "A espera do kit do chuveiro " + v.f.id + " virou para o lado de onde vem a água: o ramal chega ao registro pela parede sem atravessar a subida dele.");
            });
          } else virados.forEach(function (v) { v.cAF.x = v.guarda.x; v.cAF.z = v.guarda.z; });   /* não resolveu: volta como estava (o aviso abaixo) */
        }
      }
      out.reservaEncaixe = par._reservaEncaixe ? reservaV : 0;
      if (reservaV && par._reservaEncaixe) aviso("o esgoto do ambiente desceu " + fcmAmb(reservaV) + " cm no enchimento para o tê do ramal + o joelho da ventilação encaixarem: a rede e a caixa de inspeção ficam mais fundas. Levar a subida da ventilação para outra parede pode evitar", ids, { tipo: "ajustar", ids: ids });
      if (reservaV && par._reservaEncaixe) decide("amb.ventilacao.encaixe_ramal", "O esgoto do ambiente corre " + fcmAmb(reservaV) + " cm abaixo do topo do enchimento para o tê do ramal + o joelho da ventilação encaixarem (as peças medidas), com a mesma declividade; o corpo da caixa sifonada desce com o prolongador até a cota do tubo.");
      else if (reservaV) decide("amb.reserva_ventilacao", "Andar com rebaixo: o esgoto do ambiente corre " + fcmAmb(reservaV) + " cm mais baixo no enchimento (o diâmetro do ramal de ventilação + a folga entre tubos + o cobrimento), para a ventilação passar POR CIMA do ramal da bacia, sempre subindo, sem atravessá-lo.");
      /* FRENTE H1 (20/10/2026): a espera "ao lado da referência" cuja água CRUZA a si mesma (dois tubos do ramal na mesma cota se
         atravessando, sem conexão: o ramal da bacia girada contornando o registro) vai para a alternativa longe da referência —
         só se ela fechar melhor (com opção e sem cruzar) */
      if (esperaAlt && notaAF(R) > 0) {
        var dAlt = copia(destinos); dAlt.agua_fria = destinoAF(esperaAlt);
        var RA = rotearCom(caixa, dAlt);
        if (notaAF(RA) < notaAF(R)) { R = RA; destinos = dAlt; esperaAF = esperaAlt; decide("amb.agua", "Espera afastada da referência, em (" + f2(esperaAlt.x) + "; " + f2(esperaAlt.z) + "), para o registro caber antes do 1º ponto (ao lado dela o ramal cruzava o próprio tronco)."); }
      }
      if (R && R.opcoes && R.opcoes.length && esperaAF && destinos.agua_fria && !juntar) {   /* com a prumada da válvula (juntar) a espera é amarrada à dela: o ramal exclusivo chega ortogonal nela */
        var jogE = jogDaEspera(R.opcoes[0].ops, esperaAF);
        if (jogE) {
          var dJ = copia(destinos), eJ = { x: jogE.x, y: esperaAF.y, z: jogE.z }; dJ.agua_fria = destinoAF(eJ);
          var RJ = rotearCom(caixa, dJ);
          if (RJ && RJ.opcoes && RJ.opcoes.length && notaAF(RJ) <= notaAF(R) && !jogDaEspera(RJ.opcoes[0].ops, eJ)) { R = RJ; destinos = dJ; esperaAF = eJ; decide("amb.agua_plano", "A espera do ambiente desceu para o plano embutido do ramal (" + f2(eJ.x) + "; " + f2(eJ.z) + "): sem o toco de desvio de plano entre a espera e o ramal."); }
        }
      }
      /* ⚠ A SAÍDA DO ESGOTO ANDA PARA FORA QUANDO UM RAMAL VOLTA PARA ENTRAR (27/12/2026, lavabo com mictório da casa completa). O ramal DN 75 não cabe embutido e corre por fora da
         parede, a 20 cm da espera; a junção não cabia nesses 20 cm, e ele voltava em "S" para dentro (dois joelhos de 45° e a junção), com as duas últimas peças uma dentro da outra.
         Com a espera mais para fora, ele segue reto e entra por uma junção de 45° a favor do fluxo. Só vale se o traçado refeito custar menos. */
      if (esperaEs && destinos.esgoto && String(destinos.esgoto.id) === ambId + "-esp-es" && R && R.opcoes && R.opcoes.length) (function () {
        var sF = saidaParaFora(function (w, nx, nz, s0) {
        var fora = 0; arr(R.opcoes[0].ops).forEach(function (o) {
          if (!o || o.op !== "trecho" || o.sistema !== "esgoto" || !o.p1 || !o.p2 || d2(o.p1, o.p2) < 0.05) return;   // hid:ok trecho deitado
          var s1 = (o.p1.x - w.p1.x) * nx + (o.p1.z - w.p1.z) * nz, s2 = (o.p2.x - w.p1.x) * nx + (o.p2.z - w.p1.z) * nz;
          if (s1 > num(w.espessura, 0) / 2 && s1 - s2 > 0.05) fora = Math.max(fora, s1);   // hid:ok o esgoto, já do lado de fora, anda de volta para a casa: é o S
        });
          return fora ? r4(fora + geo(par, "saidaAlemDoRamal") - s0) : 0;
        }); if (!sF) return;
        var anda = sF.anda, e2 = sF.espera, dS = sF.destinos;
        var RS = rotearCom(caixa, dS);
        if (RS && RS.opcoes && RS.opcoes.length && RS.opcoes[0].custo < R.opcoes[0].custo - EPS && arr(RS.opcoes[0].pendencias).length <= arr(R.opcoes[0].pendencias).length) {
          R = RS; destinos = dS; esperaEs = e2;
          decide("amb.espera_alem_do_ramal", "A saída do esgoto andou " + f2(anda) + " m para fora: o ramal que corre por fora da parede entra nela reto, por uma junção de 45°, sem voltar em S.");
        }
      })();
      /* ⚠ O CHUVEIRO SOBE RETO DO RAMAL (27/12/2026, pedido 210 do Rogério: "você coloca um monte de joelho"). O kit deixa a espera 10 cm ao lado da subida, na altura do registro, para
         o ramal ALTO descer até ela. Com o ramal baixo o tubo subia ao lado, dobrava, andava 10 cm e dobrava de novo para entrar no registro: dois joelhos a mais em todo chuveiro. Quando
         o ramal chega por baixo, a espera passa a ser o pé da própria subida, na altura do ramal: a derivação nasce no prumo do registro e sobe num tubo só. */
      function subirReto(revisao) {
        if (!R || !R.opcoes) return;
        var retos = [], semRota = !R.opcoes.length, yBaixo = null;
        /* ⚠ e quando NADA fechou (27/12/2026, janela entre o lavatório e o chuveiro): a espera 10 cm ao lado caía no vão da janela e o banheiro inteiro ficava sem água, esgoto e ventilação.
           No prumo da subida ela sai do vão: tenta com o ramal na altura do ponto do lavatório */
        if (semRota) aparelhos.forEach(function (a) { if (a.aparelho !== "chuveiro") arr(a.conectores).forEach(function (c) { if (c.sistema === "agua_fria" && c.parede && c.y > piso + 0.4 && (yBaixo == null || c.y < yBaixo)) yBaixo = c.y; }); });   // hid:ok 40 cm: o ponto do lavatório, do tanque ou da pia (o da bacia fica embaixo do ramal)
        M.fams.forEach(function (f) {
          if (tipos[f.id] !== "chuveiro" || !esperaCh[f.id]) return;
          var opE = kitOps.concat(novas).filter(function (o) { return o.op === "trecho" && String(o.kit) === String(f.id) && /-ch-espera$/.test(txt(o.id)); }).pop(); if (!opE) return;
          var aberta = opE.continua === "p2" ? "p2" : "p1", pe = aberta === "p1" ? opE.p2 : opE.p1, E0 = opE[aberta]; if (d2(E0, pe) < 0.02 && !(revisao && opE.kitVirado)) return;   // hid:ok 2 cm: já está no prumo
          var yR = semRota && yBaixo != null && yBaixo < E0.y - 0.15 ? yBaixo : null; if (!semRota) R.opcoes[0].ops.forEach(function (o) {   // hid:ok 15 cm: a mesma régua de baixo
            if (!o || o.op !== "trecho" || o.sistema !== "agua_fria" || !o.p1 || !o.p2 || d2(o.p1, o.p2) > 0.005) return;   // hid:ok 5 mm: vertical
            var a = d2(o.p1, E0) <= B.TOL && Math.abs(o.p1.y - E0.y) <= B.TOL ? o.p2 : (d2(o.p2, E0) <= B.TOL && Math.abs(o.p2.y - E0.y) <= B.TOL ? o.p1 : null);
            if (a && a.y < (revisao && opE.kitVirado ? pe.y : E0.y) - 0.15) yR = a.y;   // hid:ok 15 cm: menos que isso não há descida para tirar
          });
          if (yR == null) return;
          var ap = aparelhos.filter(function (a) { return String(a.id) === String(f.id); })[0], cAF = ap ? ap.conectores.filter(function (c) { return c.sistema === "agua_fria"; })[0] : null; if (!cAF) return;
          var nv = copia(opE); nv[aberta] = { x: pe.x, y: r4(yR), z: pe.z }; delete nv.amb; delete nv.ambParte; nv.kitVirado = true; nv.esperaEra = opE.esperaEra || { x: E0.x, z: E0.z };
          /* a subida já gravada no modelo (kit de antes) entra no plano junto: só assim o ajuste de encaixe une as duas num tubo só; separadas ficava uma luva no meio (projetos reais de 18/10) */
          var sobeK = kitOps.concat(novas).filter(function (o) { return o.op === "trecho" && String(o.kit) === String(f.id) && /-ch-sobe$/.test(txt(o.id)); }).pop();
          retos.push({ f: f, nv: nv, sobe: sobeK && !novas.some(function (o) { return o.id === sobeK.id; }) ? sobeK : null, E1: nv[aberta], cAF: cAF, guarda: { x: cAF.x, y: cAF.y, z: cAF.z } });
        });
        if (!retos.length) return;
        retos.forEach(function (v) { v.cAF.x = v.E1.x; v.cAF.y = v.E1.y; v.cAF.z = v.E1.z; esperasViradas[v.nv.id] = v.nv; });
        var Rr = rotearCom(caixa, destinos), okR = Rr && Rr.opcoes && Rr.opcoes.length && !atravessaAgua(Rr.opcoes[0].ops).length && (semRota || (notaAF(Rr) <= notaAF(R) && Rr.opcoes[0].custo < R.opcoes[0].custo - EPS));
        if (!okR) { retos.forEach(function (v) { v.cAF.x = v.guarda.x; v.cAF.y = v.guarda.y; v.cAF.z = v.guarda.z; delete esperasViradas[v.nv.id]; }); return; }
        R = Rr;
        retos.forEach(function (v) {
          novas = novas.filter(function (o) { return o.id !== v.nv.id; }); novas.push(v.nv); esperaCh[v.f.id] = v.E1;
          if (v.sobe) { var vivo = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return String(t.id) === String(v.sobe.id); })[0], sK = copia(v.sobe); if (vivo) { sK.p1 = copia(vivo.p1); sK.p2 = copia(vivo.p2); sK.kitVirado = true; novas.push(sK); } }
          decide("amb.espera_chuveiro", "O chuveiro " + v.f.id + " sobe reto do ramal pelo registro, sem os dois joelhos da espera lateral.");
        });
      }
      subirReto(false);
      /* ⚠ A ESPERA DO CHUVEIRO NO PLANO DO RAMAL (26/12/2026, o mínimo de conexões). No prédio o ramal passa por trás da prumada da válvula, 6,7 cm mais fundo na parede, e a espera do kit
         do chuveiro nascia na camada da frente: tê ou joelho, toco de 6,7 cm e outro joelho só para trocar de camada (TOCO_ENTRE_CONEXOES em todo banheiro). A espera sai do pé da subida
         para TRÁS, até o plano do ramal, em vez de sair para o lado: a descida nasce direto do ramal. Só se as duas peças couberem nessa distância e a rota nova não atravessar nada. */
      if (R && R.opcoes && R.opcoes.length) (function () {
        var troca = [], HE = dep("HidEncaixe", "./hidencaixe.js"), HGe = dep("HidGeo", "./biminstgeo.js");
        M.fams.forEach(function (f) {
          if (tipos[f.id] !== "chuveiro" || !esperaCh[f.id]) return;
          var doKit = kitOps.concat(novas).filter(function (o) { return o.op === "trecho" && String(o.kit) === String(f.id); }), opE = doKit.filter(function (o) { return /-ch-espera$/.test(txt(o.id)); }).pop(); if (!opE) return;
          var aberta = opE.continua === "p2" ? "p2" : "p1", pe = aberta === "p1" ? opE.p2 : opE.p1, E0 = opE[aberta], F = planoDaChegada(R.opcoes[0].ops, E0); if (!F) return;
          var dx = F.x - E0.x, dz = F.z - E0.z, lx = E0.x - pe.x, lz = E0.z - pe.z, L = d2(E0, pe), D = d2(F, E0);
          if (!(L > EPS) || Math.abs(dx * lx + dz * lz) > 0.02 * L * D) return;   // hid:ok cos ≈ 0: o toco é perpendicular à espera (a troca de camada na parede)
          var ap = aparelhos.filter(function (a) { return String(a.id) === String(f.id); })[0], cAF = ap ? ap.conectores.filter(function (c) { return c.sistema === "agua_fria"; })[0] : null; if (!cAF) return;
          var nv = copia(opE); nv[aberta] = { x: r4(pe.x + dx), y: E0.y, z: r4(pe.z + dz) }; delete nv.amb; delete nv.ambParte; nv.kitVirado = true; nv.esperaEra = opE.esperaEra || { x: E0.x, z: E0.z };
          var sobe = doKit.filter(function (o) { return /-ch-sobe$/.test(txt(o.id)); }).pop(), q = nv[aberta], falta = null;
          try { falta = HE && sobe ? HE.deficits([nv, sobe, { op: "trecho", id: "desce", sistema: "agua_fria", material: nv.material, dn: nv.dn, p1: { x: q.x, y: q.y + 1, z: q.z }, p2: q }], { BimInst: B, HidGeo: HGe }) : null; } catch (eF) { falta = null; }
          if (!falta || falta[nv.id] > 0) return;   /* os dois joelhos não cabem nessa distância: fica a espera ao lado */
          troca.push({ f: f, nv: nv, E1: q, cAF: cAF, guarda: { x: cAF.x, z: cAF.z } });
        });
        if (!troca.length) return;
        troca.forEach(function (v) { v.cAF.x = v.E1.x; v.cAF.z = v.E1.z; esperasViradas[v.nv.id] = v.nv; });
        var Rp = rotearCom(caixa, destinos), okP = Rp && Rp.opcoes && Rp.opcoes.length && !atravessaAgua(Rp.opcoes[0].ops).length && notaAF(Rp) <= notaAF(R) && !troca.some(function (v) { return planoDaChegada(Rp.opcoes[0].ops, v.E1); });
        if (!okP) { troca.forEach(function (v) { v.cAF.x = v.guarda.x; v.cAF.z = v.guarda.z; delete esperasViradas[v.nv.id]; }); return; }
        R = Rp;
        troca.forEach(function (v) {
          novas = novas.filter(function (o) { return o.id !== v.nv.id; }); novas.push(v.nv); esperaCh[v.f.id] = v.E1;
          decide("amb.espera_chuveiro", "A espera do kit do chuveiro " + v.f.id + " sai para trás, até o plano em que o ramal corre na parede: a descida nasce direto do ramal, sem toco para trocar de camada.");
        });
      })();
      /* ⚠ a caixa sifonada nasce no ponto de MENOR TRAÇADO REAL entre os melhores candidatos: a soma das distâncias
         enganava — o ralo do box dava a volta pela frente da caixa (print do banheiro da etapa 1) */
      /* ⚠ AS ALTERNATIVAS TAMBÉM QUANDO A 1ª CAIXA NÃO FECHA (16/12/2026, BWC suíte 03 do sobrado): a 1ª caixa ficou espremida entre a bacia e o
         lavatório e o ramal dela não tinha caminho livre até o tubo de queda; as alternativas só eram avaliadas com a 1ª fechando, e o ambiente
         saía SEM esgoto (só o ramal do lavatório no caderno) com outros lugares livres a poucos cm. Sem traçado, vence a 1ª alternativa que fecha. */
      var alts = csOp && R && typeof L !== "undefined" && L && L.alternativas ? L.alternativas : [];
      /* o caminho da caixa pelo tubo até o ramal da bacia (onde a ventilação entra): dentro do limite da 8160 vale mais que
         qualquer economia de tubo (senão a caixa ganha ramal de ventilação próprio) */
      var limCS = out.caixaSifonada && out.caixaSifonada.limite != null ? out.caixaSifonada.limite - geo(par, "margemVent") : null;
      function alcance(Rx, cxP) {
        if (!baciaEs || limCS == null || !Rx || !Rx.opcoes.length) return 0;
        var trs = Rx.opcoes[0].ops.filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto"; }), G = grafoEs(trs);
        var nb = G.noEmPlanta(baciaEs, B.TOL_CONECTOR, baciaEs.y), nc = G.noSaidaEm(cxP, B.PECAS[cxP.peca].captura, cxP.y); if (nb == null || nc == null) return 1;
        var caminhoB = {}; G.jusante(nb).forEach(function (c) { caminhoB[c.e.a] = 1; caminhoB[c.e.b] = 1; });
        var Lc = 0, ok = false; G.jusante(nc).some(function (c) { if (caminhoB[c.e.a]) { ok = true; return true; } Lc += c.e.L; return false; });
        return ok && Lc <= limCS + EPS ? 0 : 1;
      }
      /* o custo do lugar = o da rota + o da curva colada na boca da caixa (o tubo que sai dela já dobrando: na peça de verdade o joelho não entra ali) */
      function custoCs(Rx, cxP) {
        if (!Rx || !Rx.opcoes.length) return Infinity;
        var rBoca = num((B.PECAS[cxP.peca] || {}).captura, 0) + 0.05, n = 0;   // hid:ok 5 cm além da captura: a régua do auditor (joelho na boca)
        Rx.opcoes[0].ops.forEach(function (o) {
          if (o.op !== "trecho" || o.sistema !== "esgoto") return; var a = d2(o.p1, cxP) <= 0.01, b = d2(o.p2, cxP) <= 0.01; if (a === b) return;   // hid:ok 1 cm: a ponta no centro da caixa
          var L = d2(o.p1, o.p2); if (L > EPS && L < rBoca) n++;
        });
        /* ⚠ sem desconto para a caixa perto do tubo de queda (27/12/2026): ela pede ventilação igual (NBR 8160 4.3.1 a 4.3.4; a dispensa do 4.3.18 é só da bacia em ramal exclusivo) */
        return Rx.opcoes[0].custo + (n + voltasEs(Rx, cxP)) * 3;   // hid:ok uma curva na boca, ou um aparelho que vai e volta, vale 3 m de tubo
      }
      /* ⚠ O QUE VAI E VOLTA (27/12/2026, área gourmet): a caixa do lado de lá da bacia economizava 2 m de tubo e o esgoto do lavatório passava 1,5 m do ponto de saída e voltava. Conta os ralos
         e os lavatórios que andam mais do que o dobro da linha reta e 1,5 m além dela, até onde o ramal sai do cômodo (a régua do auditor, ESGOTO_VOLTA) */
      function voltasEs(Rx, cxP) {
        var dE = destinos.esgoto, Pd = dE && (dE.conector || dE); if (!Pd || !isFinite(num(Pd.x, NaN))) return 0;
        var ps = pecas.filter(function (k) { return k.peca === "ralo_seco"; });
        /* o tanque que divide a caixa com a máquina também conta (28/12/2026, área de serviço com aquecedor): a caixa ia para junto da máquina, 30 cm depois da saída, e ele andava 2,3 m para 0,8 m */
        aparelhos.forEach(function (a) { if (a.aparelho === "lavatorio" || a === tanqueCx) arr(a.conectores).forEach(function (c) { if (c.sistema === "esgoto") ps.push(c); }); });
        /* e a própria caixa que sai por um lado e gira até voltar para o outro (28/12/2026, banheiro de cima do sobrado: 180° em 80 cm de tubo) */
        var sCx = {}; caminhoPlantaEs(Rx.opcoes[0].ops, cxP, Pd, null, true, sCx);
        return (num(sCx.giro, 0) > 140 ? 1 : 0) +   // hid:ok 140°: a régua de meia-volta do auditor
          ps.filter(function (q) { var D = d2(q, Pd), Lc = caminhoPlantaEs(Rx.opcoes[0].ops, q, Pd, cxP, true); return Lc > 1.8 * D && Lc - D > 1.3; }).length;   // hid:ok um pouco antes da régua do ESGOTO_VOLTA: o auditor mede depois do ajuste das peças
      }
      /* ⚠ OS DOIS JEITOS DO RALO (27/12/2026, banheiro de 2 lavatórios): com o ralo do box já trocado por sifonado (direto ao ramal), os outros lugares da caixa eram medidos só assim, o ramal curto
         não comportava as duas junções e NENHUM fechava: ficava o 1º lugar, com a volta. Cada lugar é medido também com o ralo passando pela caixa; vale o de menor custo */
      function medirCs(cxS, dest, est) {
        if (!raloTrocado) return { R: rotearCom(cxS, dest, est), seco: false };
        var g = pecas;
        pecas = raloTrocado.depois; var a = rotearCom(cxS, dest, est), ca = custoCs(a, cxS), fa = alcance(a, cxS);
        pecas = raloTrocado.antes; var b = rotearCom(cxS, dest, est), cb = custoCs(b, cxS), fb = alcance(b, cxS); pecas = g;
        if (!b || !b.opcoes.length) return { R: a, seco: false, custo: ca };
        if (!a || !a.opcoes.length) return { R: b, seco: true, custo: cb };
        return fb < fa || (fb === fa && cb < ca - EPS) ? { R: b, seco: true, custo: cb } : { R: a, seco: false, custo: ca };
      }
      /* o lugar que já foi traçado e deixou a ventilação sem subida (ligar1) só volta se nenhum outro fechar */
      var csFora = arr(par._csFora); function jaFalhou(k) { return csFora.some(function (g) { return d2(g, k) < B.TOL; }); }
      var foraR = alcance(R, caixa) + (jaFalhou(caixa) ? 9 : 0);   // hid:ok 9: atrás de qualquer outro lugar
      /* refazendo o ambiente: só os melhores lugares da procura larga (e os que seguem livres) */
      var memoCs = par._csMemo || null, chaveCs = (par._csRef ? "tq" : "b") + "|" + (par._tqLugar || 0), achadasCs = [];
      if (alts.length && par.rapido) alts = alts.slice(0, geo(par, "caixasRefeitas"));
      else if (alts.length) {
        if (!memoCs || !memoCs[chaveCs]) {
          var estCs = R.opcoes.length ? R.opcoes[0].estrategia : (terreo ? "piso" : "forro");
          achadasCs = alts.map(function (k) {
            var opS = copia(csOp); opS.x = k.x; opS.z = k.z; var cxS = B.normPeca(opS); cxS._op = opS; var mS = medirCs(cxS, peDaCaixa && peDaCaixa(cxS) || destinos, estCs), RS = mS.R;
            return { x: k.x, z: k.z, dBacia: k.dBacia, fora: RS && RS.opcoes.length ? alcance(RS, cxS) : 2, custo: mS.custo != null ? mS.custo : custoCs(RS, cxS) };   // hid:ok 2 = sem traçado: o último da fila
          }).sort(function (a, b) { return a.fora - b.fora || a.custo - b.custo; });
          if (memoCs) memoCs[chaveCs] = achadasCs;
          alts = achadasCs.filter(function (k) { return !jaFalhou(k); }).slice(0, geo(par, "caixasRefeitas"));
        } else { var guardadas = memoCs[chaveCs]; alts = guardadas.filter(function (g) { return alts.some(function (k) { return d2(g, k) < B.TOL; }); }).concat(alts).filter(function (k, i, T) { if (jaFalhou(k)) return false; for (var iq = 0; iq < i; iq++) if (d2(T[iq], k) < B.TOL) return false; return true; }).slice(0, geo(par, "caixasRefeitas")); }
      }
      var custoR = caixa ? custoCs(R, caixa) : Infinity, trocouCs = false;
      alts.forEach(function (k) {
        var op2 = copia(csOp); op2.x = k.x; op2.z = k.z; if (HNa) op2.y = HNa.em(estado, k, piso, par).y;
        var cx2 = B.normPeca(op2); cx2._op = op2;
        var dest2 = peDaCaixa && peDaCaixa(cx2) || destinos, m2 = medirCs(cx2, dest2), R2 = m2.R, c2 = m2.custo != null ? m2.custo : custoCs(R2, cx2), fora2 = alcance(R2, cx2) + (jaFalhou(cx2) ? 9 : 0);   // hid:ok 9: a mesma marca
        if (R2 && R2.opcoes.length && (!R.opcoes.length || fora2 < foraR || (fora2 === foraR && c2 < custoR - EPS))) {
          foraR = fora2; custoR = c2; trocouCs = true;
          if (raloTrocado) pecas = m2.seco ? raloTrocado.antes : raloTrocado.depois;
          R = R2; caixa = cx2; csOp.x = k.x; csOp.z = k.z;
          if (dest2 !== destinos) { destinos.esgoto = dest2.esgoto; esperaEs = { x: dest2.esgoto.conector.x, y: piso, z: dest2.esgoto.conector.z }; }
          out.caixaSifonada.x = k.x; out.caixaSifonada.z = k.z; out.caixaSifonada.dBacia = k.dBacia;
          out.decisoes.forEach(function (d) { if (d.id === "amb.caixa_sifonada") d.texto = d.texto.replace(/em \([^)]*\), [0-9,]+ m da saída/, "em (" + f2(k.x) + "; " + f2(k.z) + "), " + f2(k.dBacia) + " m da saída"); });   // hid:ok texto (regex de reescrita da decisão)
        }
      });
      if (csOp) out.caixaSifonada.avaliadas = 1 + alts.length;
      /* ⚠ com a caixa em outro lugar o ramal pode passar em outra altura: o pé da subida do chuveiro acompanha. Sem isto a subida ia até o ramal ANTIGO, no piso, e o novo descia por dentro dela */
      if (trocouCs) subirReto(true);
      /* o ralo voltou a passar pela caixa: a troca por sifonado sai do lote, com o aviso e a decisão dela */
      if (raloTrocado && pecas === raloTrocado.antes) {
        novas = novas.filter(function (o) { return !(o.op === "peca" && o.peca === "ralo_sifonado" && raloTrocado.ids.indexOf(String(o.id)) >= 0); });
        out.decisoes = out.decisoes.filter(function (d) { return d.id !== "amb.ralo_sifonado"; });
        out.avisos = out.avisos.filter(function (a) { return !/trocado por RALO SIFONADO/.test(String(a.texto || a)); });
      }
      /* RALO QUE CONTORNA A CAIXA (23/12/2026, prédio com a máquina de lavar no banheiro): a máquina e o lavatório tomavam as bocas de frente e o ralo do box dava
         meia-volta no fundo da caixa para entrar por trás (o caminho todo é curto, a régua de comprimento acima não pega). O ralo e o vizinho passam a chegar num
         RAMAL SÓ, por junção de 45° antes da caixa: uma boca só, sem a volta. Entre as uniões que fecham sem volta vale a de menor custo do roteador: parar na primeira
         (ralo + lavatório) deixava no andar de cima o ramal atravessando a descida da máquina. Sem nenhuma, fica o traçado de antes. */
      (function () {
        var dE = destinos.esgoto; if (!caixa || !dE || !(R && R.opcoes && R.opcoes.length)) return;
        var Pd = dE.conector || dE; if (!isFinite(num(Pd.x, NaN))) return;
        function contorna(Rr, cx) { return pecas.filter(function (k) { if (k.peca !== "ralo_seco" || !doKit[k.id]) return false; var s = {}; caminhoPlantaEs(Rr.opcoes[0].ops, k, Pd, cx, false, s); return num(s.giroCx, 0) > 140; }); }   // hid:ok 140°: a régua de meia-volta do auditor (ESGOTO_VOLTA)
        /* a união não pode trocar de vítima: lavatório e máquina também sem meia-volta */
        function vizinhoVolta(Rr, cx) {
          var ps = pecas.filter(function (k) { return k.peca === "espera_maquina"; });
          aparelhos.forEach(function (a) { if (a.aparelho === "lavatorio") arr(a.conectores).forEach(function (c) { if (c.sistema === "esgoto") ps.push(c); }); });
          return ps.some(function (q) { var s = { semToco: true }; caminhoPlantaEs(Rr.opcoes[0].ops, q, Pd, cx, true, s); return num(s.giroCx, 0) > 140; });   // hid:ok 140°: a mesma régua
        }
        var cR = contorna(R, caixa); if (cR.length !== 1) return;
        var ralo = cR[0], lavs = aparelhos.filter(function (a) { return a.aparelho === "lavatorio"; }).map(function (a) { return String(a.id); }), maqs = pecas.filter(function (k) { return k.peca === "espera_maquina"; }).map(function (k) { return String(k.id); });
        /* por último os três num ramal só (com a máquina no meio do caminho, unir dois deixava o terceiro dando a volta); o DN do ramal comum sai da soma de UHC */
        var grupos = [lavs.map(function (q) { return [q]; }), maqs.map(function (q) { return [q]; }), lavs.length === 1 && maqs.length === 1 ? [[lavs[0], maqs[0]]] : []];
        var lugares = [{ cx: caixa, k: null }], fora0 = alcance(R, caixa), melhorU = null;
        alts.forEach(function (k) { if (d2(k, caixa) <= EPS) return; var op2 = copia(csOp); op2.x = k.x; op2.z = k.z; if (HNa) op2.y = HNa.em(estado, k, piso, par).y; var cx2 = B.normPeca(op2); cx2._op = op2; lugares.push({ cx: cx2, k: k }); });
        grupos.forEach(function (gr) {
          gr.forEach(function (idV) {
            lugares.forEach(function (lg) {
              parR.unirNaCaixa = [String(ralo.id)].concat(idV);
              var Ru = rotearCom(lg.cx, destinos); delete parR.unirNaCaixa;
              if (!(Ru && Ru.opcoes && Ru.opcoes.length) || contorna(Ru, lg.cx).length || vizinhoVolta(Ru, lg.cx) || alcance(Ru, lg.cx) > fora0) return;
              var nA = atravessaEsgoto(Ru.opcoes[0].ops);   /* primeiro sem passar por dentro da descida da máquina; entre as iguais, a de menor custo */
              if (!melhorU || nA < melhorU.nA || (nA === melhorU.nA && Ru.opcoes[0].custo < melhorU.R.opcoes[0].custo - EPS)) melhorU = { R: Ru, lg: lg, idV: idV, nA: nA };
            });
          });
        });
        if (!melhorU) return;
        R = melhorU.R; parR.unirNaCaixa = [String(ralo.id)].concat(melhorU.idV);
        if (melhorU.lg.k) { caixa = melhorU.lg.cx; csOp.x = melhorU.lg.k.x; csOp.z = melhorU.lg.k.z; out.caixaSifonada.x = csOp.x; out.caixaSifonada.z = csOp.z; out.caixaSifonada.dBacia = melhorU.lg.k.dBacia; }
        decide("amb.ralo_unido", "O ralo do box " + ralo.id + " e " + melhorU.idV.join(" e ") + " chegam à caixa sifonada num ramal só, por junção de 45°: sozinho, o ralo dava a volta na caixa para entrar por trás.");
      })();
      /* VIGA BALDRAME no caminho do ramal que sai do ambiente (térreo): por baixo = o ambiente inteiro desce a diferença
         (a raiz do traçado fica mais funda e as descidas dos aparelhos crescem); atravessar = furo marcado */
      var LR = dep("HidRede", "./hidrede.js"), modoB = par.baldrameModo || (arr(estado.hidRedes)[0] || {}).baldrame || "por_baixo";
      if (LR && R && R.opcoes.length && esperaEs) {
        var BL = LR.baldrames(estado, par), cruz = [];
        R.opcoes[0].ops.forEach(function (o) { if (o.op === "trecho" && o.sistema === "esgoto") LR.cruzamentos(o.p1, o.p2, raio(o.dn), BL.lista).forEach(function (q) { q.trecho = o; cruz.push(q); }); });
        /* só o que ATRAVESSA a viga se resolve descendo; o que corre dentro da faixa dela (a descida embutida na parede, o
           trecho sob a parede) vai como aviso para o estrutural, abaixo do topo da viga */
        var dentroF = cruz.filter(function (q) { return !q.atravessa && Math.min(q.trecho.p1.y, q.trecho.p2.y) - raio(q.trecho.dn) < q.b.yTopo - EPS; });
        cruz = cruz.filter(function (q) { return q.atravessa; });
        if (dentroF.length) aviso("tubo de esgoto dentro da faixa da viga baldrame " + uniqB(dentroF) + " (" + dentroF.map(function (q) { return q.trecho.id; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).length + " trecho(s): descida embutida ou trecho sob a parede abaixo do topo da viga) — verificar com o projeto estrutural", dentroF.map(function (q) { return q.b.id; }), { tipo: "ajustar" });
        out.baldrame = { origem: BL.origem, modo: modoB, cruzamentos: cruz.length, dentroDaFaixa: dentroF.length };
        if (cruz.length && modoB === "por_baixo") {
          var folgaB = LR.GEO_REDE.folgaBaldrame, falta = Math.max.apply(null, cruz.map(function (q) { return q.y + raio(q.trecho.dn) + folgaB - q.b.yBase; }));
          if (falta > EPS) {
            var raiz = null; R.opcoes[0].ops.forEach(function (o) { if (o.op === "trecho" && o.sistema === "esgoto") ["p1", "p2"].forEach(function (kk) { if (d2(o[kk], esperaEs) <= B.TOL) raiz = o[kk].y; }); });
            if (raiz != null) {
              var dest2 = copia(destinos); dest2.esgoto = { tipo: "ponto", id: destinos.esgoto.id, conector: { x: esperaEs.x, y: chao4(raiz - falta), z: esperaEs.z, dn: destinos.esgoto.conector.dn } };
              var R3 = rotearCom(caixa, dest2);
              if (R3 && R3.opcoes.length) { R = R3; destinos = dest2; decide("amb.baldrame", "O ramal que sai do ambiente cruza a viga baldrame " + uniqB(cruz) + ": o traçado desceu " + f2(falta) + " m para passar POR BAIXO com " + f2(folgaB) + " m de folga (padrão)."); }
              else pend("amb.baldrame", "o ramal cruza a viga baldrame " + uniqB(cruz) + " e não coube descer " + f2(falta) + " m — use 'atravessar com tubo-camisa' ou mova a espera", ids, { tipo: "parametro", campo: "baldrameModo", valor: "atravessar" });
            }
          }
        } else if (cruz.length && modoB === "atravessar") {
          var nF = 0;
          cruz.forEach(function (q) {
            novas.push({ op: "anotar", id: ambId + "-furo" + (++nF), x: q.ponto.x, y: r4(q.b.yTopo + LR.GEO_REDE.folgaBaldrame), z: q.ponto.z, texto: "Furo em viga baldrame " + q.b.id + ": tubo DN " + q.trecho.dn + " com tubo-camisa — verificar com o projeto estrutural", amb: ambId, ambParte: "furo" });
            aviso("furo em viga: verificar com o projeto estrutural — o ramal DN " + q.trecho.dn + " atravessa a viga " + q.b.id + " com tubo-camisa", [q.b.id], { tipo: "parametro", campo: "baldrameModo", valor: "por_baixo" });
          });
          decide("amb.baldrame", "O ramal ATRAVESSA a viga baldrame " + uniqB(cruz) + " com tubo-camisa; furo marcado para o projeto estrutural.");
        }
      }
    }
    /* ⚠ TRAÇADO PARCIAL (15/11/2026, Casa 487: o banheiro do fundo e a lavanderia SEM NENHUM tubo): depois de TODAS as tentativas acima
       (reserva da ventilação, ralo sifonado, espera alternativa…), sem opção inteira o traçado refaz pedindo o parcial — a falha do esgoto
       (ou da água) vira pendência e o resto do ambiente sai (js/hidrota.js rota:parcial). Só no fim: no meio, a opção parcial tomava o lugar
       das tentativas que fecham o ambiente inteiro (o prédio do test-hid-predio-interferencia perdia a ventilação). */
    /* só no TÉRREO: no andar do prédio a falta de opção é tratada acima (esgoto na laje, reserva da ventilação) e o parcial passava o esgoto pela laje */
    if (R && !R.opcoes.length && terreo) {   // amb:parcial
      parR.tracadoParcial = true; var Rp = rotearCom(caixa, destinos); delete parR.tracadoParcial;
      if (Rp && Rp.opcoes.length) { R = Rp; aviso("traçado PARCIAL do ambiente: " + arr(Rp.pendencias).filter(function (p) { return /^rota\.parcial\./.test(p.chave); }).map(function (p) { return p.motivo; }).join(" · "), ids, null); }
    }
    /* ⚠ A CAIXA DO USUÁRIO JÁ LIGADA e a pendência "sem caixa sifonada" (22/12/2026). Se o que faltava foi à boca livre dela, a frase é falsa e sai. Se NÃO foi (a bacia
       também estava por ligar e o cômodo tem um destino só), o lavatório caiu direto no ramal da bacia: isso não é pronto — vai nomeado, como coisa a corrigir. */
    function foraDaCaixa(p) {
      if (!caixaPronta || p.chave !== "rota.caixa_sifonada") return false;
      if (!bocaLivre) semACaixa(arr(p.elementos));
      return true;
    }
    function semACaixa(quais) {
      pend("amb.caixa_sifonada", "o esgoto de " + (quais.join(", ") || "um aparelho") + " foi direto ao ramal da bacia, e não à sua caixa sifonada " + caixaPronta.id + ". Ligue esse aparelho à caixa com o Tubo de esgoto e trace de novo", quais.concat([caixaPronta.id]), null);
    }
    if (R) {
      if (R.opcoes.length && caixaPronta && !bocaLivre && Object.keys(lavDiretos).length) semACaixa(Object.keys(lavDiretos));
      out.normas = R.normas || [];
      out.descartadas = R.descartadas || [];
      if (!R.opcoes.length) {
        R.descartadas.forEach(function (d) { pend("amb.rota." + d.estrategia, d.nome + ": " + d.motivo, d.elementos, d.acao); });
        if (!R.descartadas.length) R.pendencias.forEach(function (p) { if (!foraDaCaixa(p)) pend(p.chave, p.motivo || p.texto, p.elementos, p.acao); });
      } else {
        /* "Traçar automaticamente" (18/10/2026): o Tab da prévia troca a opção do traçado (parametros.opcaoRota; a 1ª = a mais barata) */
        var iOp = Math.max(0, Math.min(R.opcoes.length - 1, Math.floor(num(par.opcaoRota, 0)))), op = R.opcoes[iOp];
        /* FRENTE H1 (20/10/2026, R-C7/A14 do PADROES-PROJETO-RA): a ÁGUA ACIMA DO ESGOTO também contra o que JÁ está no modelo (o
           ramal do cômodo vizinho, a rede): o HidRota só confere a própria rota. A opção cuja água passa por baixo de um esgoto
           existente (ou cujo esgoto passa por cima de uma água existente) dá lugar à próxima que não passa (o desvio é outra
           estratégia); sem nenhuma, a escolhida fica com o AVISO de onde cruza e por quanto. A regra e a folga são as do
           HidCriterios (interferencia.aguaSobEsgoto, af2020.cruzamento_esgoto). */
        var cruzEx = function (o) { return aguaSobEsgotoExistente(o.ops); };
        var cx0 = cruzEx(op);
        if (cx0.length && par.opcaoRota == null) {
          for (var iO = 0; iO < R.opcoes.length; iO++) if (iO !== iOp && !cruzEx(R.opcoes[iO]).length) { decide("amb.cruzamento", "A opção " + op.nome + " passava a água por baixo do esgoto que já está no modelo (" + cx0.length + " cruzamento(s)): ficou a " + R.opcoes[iO].nome + "."); iOp = iO; op = R.opcoes[iO]; cx0 = []; break; }
        }
        /* FRENTE H3 (20/10/2026): a água desta opção ATRAVESSANDO a água que já está no modelo (o sub-ramal do kit do aparelho: o
           ramal do chuveiro corria na cota do ramal e passava por dentro da subida do registro — e2e-hid-tracar, −2 cm) — tubo dentro
           de tubo, sem conexão: o AVISO com os ids. ⚠ A troca automática de opção (a única livre era o ramal pelo PISO, nota 85) muda o
           desenho do cliente: fica para decisão do projetista (espera do kit do lado da água, ou o ramal por trás do registro) */
        /* LAVATÓRIO QUE VOLTA (08/11/2026): guarda o que o ligar precisa para medir o traçado FINAL (depois do ajuste de encaixe, como o auditor) —
           os pontos de esgoto dos lavatórios que descarregam na caixa sifonada, a caixa, o destino e o pé da linha da rede (onde o HidRede.gerar
           põe a caixa de inspeção da espera). Não enumerável: não sai no JSON do resultado */
        if (!arr(par._lavDireto).length && caixa && destinos.esgoto) {
          var dEl = destinos.esgoto, Pdl = dEl.conector || dEl, lavs = [];
          /* o destino que é a própria caixa de inspeção (ou de gordura) já é o fim da régua (o auditor para nela); a ESPERA segue até o pé da linha da rede */
          /* M6: no "Ligar ambiente" sem linha da rede desenhada, a régua vai até a espera */
          var qRede = !isFinite(num(Pdl.x, NaN)) ? null : ((esperaEs && pePeDaRede(estado, Pdl)) || { x: Pdl.x, z: Pdl.z });
          if (qRede) aparelhos.forEach(function (a) { if (a.aparelho === "lavatorio") a.conectores.filter(function (c) { return c.sistema === "esgoto"; }).forEach(function (c) { lavs.push({ id: String(a.id), x: c.x, z: c.z }); }); });
          var doModelo = pecas.some(function (k) { return String(k.id) === String(caixa.id) && !doKit[k.id]; });
          if (lavs.length) Object.defineProperty(out, "medidaLavatorio", { value: { lavs: lavs, Pd: { x: Pdl.x, z: Pdl.z }, caixa: { x: caixa.x, z: caixa.z }, q: qRede, caixaUsuario: doModelo ? caixa.id : null, recept: recept.map(function (q) { return q.ref; }) }, enumerable: false, configurable: true });
        }
        var atrav0 = atravessaAgua(op.ops);
        atrav0.forEach(function (x) { aviso("a água do traçado atravessa o tubo " + x[1] + " (" + x[0] + "): passe o ramal por trás do registro (mais fundo na parede), vire a espera do kit para o lado da água ou use a opção pelo piso", x.slice(), { tipo: "ajustar", ids: x.slice() }); });
        cx0.forEach(function (a) { aviso("água por baixo do esgoto existente: " + a.texto + " Nenhuma opção do traçado evita — passe a água por cima (parede ou forro) ou aprofunde o esgoto", a.ids, { tipo: "ajustar", ids: a.ids.slice() }); });
        out.rota = { estrategia: op.estrategia, nome: op.nome, comprimento: op.comprimento, conexoes: op.conexoes, justificativa: op.justificativa, custo: op.custo, opcoes: R.opcoes.length, indice: iOp, nomes: R.opcoes.map(function (o) { return o.nome; }) };
        /* ⚠ ESGOTO É ÁRVORE: o toco que o traçado deixa com as DUAS pontas dentro da captura da mesma peça (ralo, caixa sifonada)
           é a própria saída da peça — no grafo as duas pontas viram o MESMO nó (laço): o esgoto "se dividia" ali e fechava um ciclo
           (casa demo: o ralo do box da suíte, a caixa da área de serviço — revisão da frente das pranchas, 18/10/2026). O toco sai;
           o trecho seguinte começa dentro da captura e continua ligado à peça. */
        var hubs = arr(estado.instalacoes && estado.instalacoes.pecas).map(function (k) { return k.hub; }).filter(Boolean);
        op.ops.concat(novas).forEach(function (o) { if (o.op === "peca") { var kk = B.normPeca(o); if (kk && kk.hub) hubs.push(kk.hub); } });
        var noHub = function (p, h) { return d2(p, h) <= h.r + EPS && p.y <= h.yTop + EPS && p.y >= h.yBot - EPS; };
        var tocoNaPeca = function (o) { return o.op === "trecho" && o.sistema === "esgoto" && hubs.some(function (h) { return noHub(o.p1, h) && noHub(o.p2, h); }); };
        op.ops.forEach(function (o) { if (tocoNaPeca(o)) return; var c = copia(o); c.amb = ambId; c.ambParte = "rota"; novas.push(c); });
        /* N23 EMBUTIDO: a INSTALAÇÃO APARENTE escolhida no aparelho — os tubos que saem do ponto dele, e os que seguem ligados acima do
           piso (a descida até o piso), levam a marca `aparente` (o auditor não acusa: foi escolha do usuário) */
        if (aparentes.length) {
          var tolA = 0.02, marcadas = [], perto = function (p, q) { return Math.abs(p.x - q.x) <= tolA && Math.abs(p.y - q.y) <= tolA && Math.abs(p.z - q.z) <= tolA; };   // hid:ok 2 cm
          var trs = novas.filter(function (o) { return o.op === "trecho" && o.ambParte === "rota"; }), mudou = true;
          trs.forEach(function (o) { if (aparentes.some(function (q) { return perto(o.p1, q) || perto(o.p2, q); })) { o.aparente = true; marcadas.push(o); } });
          while (mudou) { mudou = false; trs.forEach(function (o) { if (o.aparente || Math.max(o.p1.y, o.p2.y) < piso - EPS || !(Math.abs(o.p2.y - o.p1.y) >= 0.95 * Math.sqrt(Math.pow(o.p2.x - o.p1.x, 2) + Math.pow(o.p2.y - o.p1.y, 2) + Math.pow(o.p2.z - o.p1.z, 2)) || Math.sqrt(Math.pow(o.p2.x - o.p1.x, 2) + Math.pow(o.p2.y - o.p1.y, 2) + Math.pow(o.p2.z - o.p1.z, 2)) <= 0.30)) return; if (marcadas.some(function (m) { return m.sistema === o.sistema && (perto(m.p1, o.p1) || perto(m.p1, o.p2) || perto(m.p2, o.p1) || perto(m.p2, o.p2)); })) { o.aparente = true; marcadas.push(o); mudou = true; } }); }   // hid:ok |Δy| ≥ 0,95 L = vertical   // hid:ok o vertical ou o toco de até 30 cm que liga na descida aparente
        }
        desvioAtras();
        desvioAtrasDoMotor();
        /* a SAÍDA da caixa de gordura (a do usuário ou a proposta pelo traçado): um toco de espera com declividade, que a linha
           da rede pega ("continua"). Sem ele a saída ficava solta e a pia não chegava à rede */
        /* a caixa de gordura do usuário DESCE até a cota que o traçado deu na entrada dela (instancia y): ele marcou o lugar */
        Object.keys(cgUsadas).forEach(function (id) {
          var cg = cgUsadas[id], yT = null;
          op.ops.forEach(function (o) { if (o.op === "trecho" && o.sistema === "esgoto") ["p1", "p2"].forEach(function (k) { if (d2(o[k], cg.entrada) <= B.TOL && (yT == null || o[k].y < yT)) yT = o[k].y; }); });
          if (yT == null) return;
          var dy = r4(yT - cg.entrada.y);
          if (Math.abs(dy) > EPS) {
            /* com prolongador, a tampa fica onde o usuário pôs e só o corpo desce (23/12/2026) */
            var fP = copia(cg.f), pro = r4(num((cg.f.inst || {}).Prolongador, 0) - dy); fP.inst = copia(cg.f.inst || {}); fP.inst.Prolongador = pro;
            var eP = pro >= 0 ? K._int.conectores(avaliarFam, fP).filter(function (c) { return c.cid === cg.entrada.cid; })[0] : null, temPro = !!eP && Math.abs(eP.y - yT) <= 0.001;   // hid:ok 1 mm
            if (temPro) novas.push({ op: "instancia", id: id, inst: { Prolongador: pro }, amb: ambId, ambParte: "reaproveitada" });
            else novas.push({ op: "instancia", id: id, y: r4(num(cg.f.y, 0) + dy), amb: ambId, ambParte: "reaproveitada" });
            cg.cs = cg.cs.map(function (c) { var c2 = copia(c); c2.y = r4(c.y + dy); return c2; }); cg.entrada = { x: cg.entrada.x, y: r4(cg.entrada.y + dy), z: cg.entrada.z, cid: cg.entrada.cid, dn: cg.entrada.dn };
            decide("amb.caixa_gordura", "A caixa " + id + (temPro ? " ficou com prolongador de " + f2(pro) + " m" : " foi enterrada " + f2(-dy) + " m") + " para a entrada ficar na cota do ramal da pia.");
          }
        });
        var cgsAqui = Object.keys(cgUsadas).map(function (id) { return cgUsadas[id]; });
        op.ops.forEach(function (o) { if (o.op === "familia" && o.famId === "hid-caixa-gordura") cgsAqui.push({ f: o, cs: K._int.conectores(avaliarFam, o).filter(function (c) { return c.sistema === "esgoto"; }) }); });
        cgsAqui.forEach(function (cg, ic) {
          var sai = cg.cs.filter(function (c) { return c.cid === "saida"; })[0] || cg.cs.filter(function (c) { return !(cg.entrada && c.cid === cg.entrada.cid); }).sort(function (a, b) { return num(b.dn, 0) - num(a.dn, 0) || a.y - b.y; })[0];
          if (!sai) return;
          var vx = sai.x - num(cg.f.x, 0), vz = sai.z - num(cg.f.z, 0), Lv = Math.sqrt(vx * vx + vz * vz) || 1, Le = geo(par, "esperaGordura"), dnS = num(sai.dn, 0) || 100;   // hid:ok DN 100 só se a família não disser
          /* ⚠ o toco de espera não entra na parede do bloco vizinho (corredor estreito entre blocos): encurta até a ponta ficar
             na área externa, com a folga da parede */
          var HIg = HI(), wsG = HIg ? HIg._int.paredes(estado) : [];
          while (HIg && Le > geo(par, "margemNo") && wsG.some(function (w) { var pp = { x: sai.x + vx / Lv * Le, z: sai.z + vz / Lv * Le }; return distSeg(pp, w.p1, w.p2) < w.esp / 2 + raio(dnS) + geo(par, "folga") - EPS; })) Le = r4(Le - 0.05);   // hid:ok passo de 5 cm
          /* com a LINHA DA REDE: o toco para antes da caixa de inspeção que a rede põe no pé dele (a ponta fora da caixa, com
             folga) — senão entrava na caixa e voltava (ciclo) */
          var LRg = dep("HidRede", "./hidrede.js");
          if (LRg && arr(estado.hidRedes).length) {
            var dLin = Infinity; arr(estado.hidRedes).forEach(function (r) { var q = LRg._int.projetar(LRg._int.linha(r.pontos), sai); if (q) dLin = Math.min(dLin, q.d); });
            /* a ponta fora da PAREDE da caixa de 0,60 m (o corpo + a parede de alvenaria/concreto da composição) */
            var CIt = dep("HidCI", "./hidcigeo.js"), eT = CIt && CIt.escolher ? CIt.escolher(par.tipoCaixa || "alvenaria", 0, par.tampa || "concreto") : null;
            var meioT = eT ? (eT.forma === "prismatica" ? Math.max(eT.lado, eT.lado2 || eT.lado) / 2 : eT.diam / 2) + num((eT.desenho || {}).parede_m, 0) : num(B.PECAS.caixa_inspecao.r, 0);
            if (dLin < Infinity) Le = r4(Math.max(geo(par, "margemNo"), Math.min(Le, dLin - meioT - geo(par, "folga"))));
          }
          var iS = B.declMinDn("esgoto", dnS) / 100, p2 = { x: r4(sai.x + vx / Lv * Le), y: chao4(sai.y - Le * iS), z: r4(sai.z + vz / Lv * Le) };
          var ciG = !redesDoUsuario(estado).length ? caixaInspecaoDoUsuario(estado, sai) : null;
          if (ciG) {
            /* SAÍDA → a caixa de inspeção do usuário: em L (primeiro no eixo mais longo), com a declividade mínima do DN */
            if (ciG.converter && !novas.some(function (o) { return o.op === "peca" && o.id === ciG.id; })) ciG.converter.forEach(function (o) { novas.push(o); });
            var a0 = { x: r4(sai.x), y: r4(sai.y), z: r4(sai.z) };
            /* ⚠ PADRÃO: da saída da caixa de gordura até a caixa de inspeção PELA ÁREA EXTERNA (reto, em L com o canto do lado
               de fora, ou contornando pelo corredor) — antes era um L qualquer, que podia atravessar a casa (print 21) */
            /* as direções em que os tubos do ambiente já chegam na caixa (o ramal do banheiro): a gordura entra por outro lado */
            var ocup = []; op.ops.concat(novas).concat(arr(estado.instalacoes && estado.instalacoes.trechos).map(function (t) { return { op: "trecho", sistema: t.sistema, p1: t.p1, p2: t.p2 }; })).forEach(function (o) { if (o.op === "trecho" && o.sistema === "esgoto" && d2(o.p2, ciG) <= B.PECAS.caixa_inspecao.captura + EPS) { var ux = o.p2.x - o.p1.x, uz = o.p2.z - o.p1.z, Lu = Math.sqrt(ux * ux + uz * uz); if (Lu > EPS) ocup.push({ x: ux / Lu, z: uz / Lu }); } });
            var cam = HI() ? HI().caminhoExterno(estado, a0, ciG, { parametros: par, ocupadas: ocup }) : null;
            if (!cam) { var dxg = ciG.x - a0.x, dzg = ciG.z - a0.z; cam = [a0, Math.abs(dxg) >= Math.abs(dzg) ? { x: ciG.x, z: a0.z } : { x: a0.x, z: ciG.z }, ciG]; }
            /* PACOTE 2 (22/12/2026, test-hid-af-louca n21): com a caixa de inspeção ATRÁS da caixa de gordura (do lado da entrada), o caminho reto
               da saída voltava por cima da própria caixa e do ramal da pia que entra nela — tubo dentro de tubo, e o esgoto "se dividia" no
               validador. Aí a saída sai reta pelo lado dela, desvia para o lado onde não chega tubo do cômodo e só então vai para a caixa */
            var entG = cg.entrada || cg.cs.filter(function (c) { return c !== sai; })[0] || null;
            var cruzaEnt = function (P) { if (!entG) return false; for (var kq = 1; kq < P.length; kq++) { var A0 = P[kq - 1], A1 = P[kq], ex = A1.x - A0.x, ez = A1.z - A0.z, L2 = ex * ex + ez * ez; if (!(L2 > 0)) continue; var u = ((entG.x - A0.x) * ex + (entG.z - A0.z) * ez) / L2; if (u > 0 && u < 1 && Math.hypot(entG.x - A0.x - ex * u, entG.z - A0.z - ez * u) < raio(dnS) + raio(num(entG.dn, dnS)) + geo(par, "folga")) return true; } return false; };
            if (cruzaEnt(cam)) {
              var ux0 = vx / Lv, uz0 = vz / Lv, mS = Math.max(geo(par, "margemNo") * 2, raio(dnS) * 4), dC = Math.hypot(sai.x - num(cg.f.x, 0), sai.z - num(cg.f.z, 0)) + raio(dnS) + geo(par, "folga");
              /* ⚠ LARGURA PARA AS DUAS CURVAS DE 45° (23/12/2026, TRACAR-E2E): com 28 cm de desvio o chanfro comia a perna inteira e sobrava um joelho de 90° deitado (a NBR 8160 pede até 45°) */
              dC = Math.max(dC, LARGURA_DESVIO_CG); mS = Math.max(mS, LARGURA_DESVIO_CG / 2);
              var tubosCom = op.ops.concat(novas).filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto" && o.p1 && o.p2; });
              /* os tubos na faixa de altura da saída (o que passa bem acima ou bem abaixo não atrapalha); os que tocam a própria caixa de gordura ficam de fora */
              var tubosAlt = tubosCom.concat(arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema !== "eletrica" && t.p1 && t.p2; })).filter(function (t) {
                var rr = raio(num(t.dn, dnS)) + raio(dnS) + geo(par, "folga"), yA = Math.min(t.p1.y, t.p2.y), yB = Math.max(t.p1.y, t.p2.y);
                return yB > a0.y - rr && yA < a0.y + rr && !(entG && [t.p1, t.p2].some(function (q) { return d2(q, entG) <= B.TOL; })) && ![t.p1, t.p2].some(function (q) { return d2(q, sai) <= B.TOL; });
              }).map(function (t) { return { id: t.id, p1: t.p1, p2: t.p2, r: raio(num(t.dn, dnS)), capturaFim: B.PECAS.caixa_inspecao.captura }; });
              var cands = []; [0, 1, 2, 3, 4].forEach(function (q) { [1, -1].forEach(function (sg) { cands.push({ sg: sg, d: r4(dC + q * 0.15) }); }); });   // hid:ok com o lado ocupado, tenta mais afastado de 15 em 15 cm (até 60 cm)
              var lados = cands.map(function (cd) {
                var sg = cd.sg, dC = cd.d;
                var a1 = { x: r4(a0.x + ux0 * mS), z: r4(a0.z + uz0 * mS) }, a2 = { x: r4(a1.x - uz0 * sg * dC), z: r4(a1.z + ux0 * sg * dC) };
                var a3 = Math.abs(ux0) > Math.abs(uz0) ? { x: r4(ciG.x), z: a2.z } : { x: a2.x, z: r4(ciG.z) };
                var Pc = [a0, a1, a2, a3, ciG], perto = tubosCom.filter(function (t) { return [t.p1, t.p2].some(function (q) { return (q.x - a0.x) * (-uz0 * sg) + (q.z - a0.z) * (ux0 * sg) > EPS && Math.hypot(q.x - a0.x, q.z - a0.z) < dC * 3; }); }).length;
                var bt = batidasDoCaminho(Pc, wsG, tubosAlt, raio(dnS), geo(par, "folga"));
                return { P: Pc, ruim: cruzaEnt(Pc) ? 1 : 0, bat: bt, nb: bt.paredes.length + bt.tubos.length, perto: perto, d: dC };
              }).sort(function (l1, l2) { return l1.ruim - l2.ruim || l1.nb - l2.nb || l1.d - l2.d || l1.perto - l2.perto; });
              if (!lados[0].ruim) { cam = lados[0].P.filter(function (q, i, L) { return i === 0 || d2(q, L[i - 1]) > 0.01; }); decide("amb.caixa_gordura", "A saída da caixa de gordura " + (cg.f.id || "") + " contorna a própria caixa (a caixa de inspeção fica do lado da entrada): sai reta, desvia " + f2(lados[0].d) + " m e segue para a caixa " + ciG.id + ".");
                if (lados[0].nb) aviso("a saída da caixa de gordura " + (cg.f.id || "") + " não tem caminho livre até a caixa " + ciG.id + ": passa por " + [lados[0].bat.paredes.length ? "parede " + lados[0].bat.paredes.join(", ") : "", lados[0].bat.tubos.length ? "tubo " + lados[0].bat.tubos.join(", ") : ""].filter(Boolean).join(" e ") + ". Mova uma das caixas ou vire a caixa de gordura", [cg.f.id, ciG.id].concat(lados[0].bat.tubos), { tipo: "ajustar", ids: [cg.f.id] });
              }   // hid:ok 1 cm
            }
            var yC = a0.y, prev = a0, nS = 0;
            for (var kc = 1; kc < cam.length; kc++) {
              var Lc = d2(prev, cam[kc]); if (!(Lc > geo(par, "margemNo"))) continue;
              yC = chao4(yC - Lc * iS);
              var qn = { x: r4(cam[kc].x), y: yC, z: r4(cam[kc].z) };
              novas.push({ op: "trecho", id: ambId + "-cgs" + (ic + 1) + (nS ? String.fromCharCode(97 + nS) : ""), sistema: "esgoto", material: "pvc_esgoto", dn: dnS, p1: { x: r4(prev.x), y: r4(prev.y != null ? prev.y : yC), z: r4(prev.z) }, p2: qn, amb: ambId, ambParte: "gordura_saida" });   // hid:ok letras dos trechos seguintes (b, c, ...)
              prev = qn; nS++;
            }
            decide("amb.caixa_gordura", "Saída da caixa de gordura até a caixa de inspeção " + ciG.id + " (DN " + dnS + ").");
          } else {
            novas.push({ op: "trecho", id: ambId + "-cgs" + (ic + 1), sistema: "esgoto", material: "pvc_esgoto", dn: dnS, p1: { x: r4(sai.x), y: r4(sai.y), z: r4(sai.z) }, p2: p2, continua: "p2", amb: ambId, ambParte: "gordura_saida" });
            decide("amb.caixa_gordura", "Saída da caixa de gordura em espera DN " + dnS + " para a linha da rede.");
            esperaCG = true;
          }
        });
        /* as pontas que são ESPERA (fora do ambiente / no teto): "continua" — não são desconexão */
        [esperaEs ? { p: destinos.esgoto.conector, s: "esgoto" } : null, esperaAF ? { p: esperaAF, s: "agua_fria" } : null].forEach(function (w) {
          if (!w) return;
          novas.forEach(function (o) { if (o.op !== "trecho" || o.sistema !== w.s) return; ["p1", "p2"].forEach(function (k) { if (d2(o[k], w.p) <= B.TOL && (w.s !== "agua_fria" || Math.abs(o[k].y - w.p.y) <= B.TOL)) o.continua = o.continua && o.continua !== k ? "ambos" : k; }); });
        });
        op.pendencias.forEach(function (p) { if (foraDaCaixa(p)) return; if (p.chave !== "rota.coluna_ventilacao") pend(p.chave, p.motivo || p.texto, p.elementos, p.acao); });
        /* (revisão frente A, 20/10/2026) os avisos da COTA PELO FLUXO do traçado (a partida abaixo do cobrimento mínimo; a queda antes
           da caixa) chegam ao usuário — antes só as pendências passavam e o "avisa quantos cm" ficava calado no Traçar automaticamente */
        arr(op.problemas).forEach(function (a) { if (a && a.chave === "rota.cota_fluxo") aviso(a.texto, a.elementos, a.acao); });
        if (juntar && esperaAF) {
          /* N23 (defeito de 26/10/2026, 1.2.184): a válvula de descarga tem alimentação EXCLUSIVA desde a caixa (NBR 5626; prática
             Fortlev/Tigre) — a descarga não pode derrubar a pressão do chuveiro. Antes a prumada dela e o tronco do banheiro se
             juntavam num tê sob a laje (uma espera única, DN 50): o barrilete mandava o banheiro inteiro pela coluna "exclusiva".
             Agora são DUAS esperas, cada uma com o seu ramal: a do consumo (o tronco do banheiro, que termina no toco "-afc") e a da válvula
             (este "-afb", marcado `valvula`, que o barrilete leva à 2ª saída). Ficam afastadas: a da válvula só sai até a lateral da
             prumada (no máximo meia distância do vão), sem passar pelo topo do tronco do consumo. */
          /* os tocos correm ao longo da parede (a espera pode estar num plano mais fundo que a prumada: pela reta entre as duas eles sairiam tortos) */
          var pj = (esperaAF.x - juntar.de.x) * juntar.tg.x + (esperaAF.z - juntar.de.z) * juntar.tg.z, dj = Math.abs(pj) || 1, uj = { x: juntar.tg.x * (pj < 0 ? -1 : 1), z: juntar.tg.z * (pj < 0 ? -1 : 1) };
          /* a espera do CONSUMO continua onde sempre ficou (a lateral além do topo do tronco: as outras esperas do pavimento foram
             afastadas dela) — um toco com o DN do tronco; a da VÁLVULA fica do lado da prumada dela, no sentido da água */
          var troncoC = novas.filter(function (o) { return o.op === "trecho" && o.sistema === "agua_fria" && o.continua && ["p1", "p2"].some(function (k) { return d3(o[k], esperaAF) <= B.TOL; }); })[0];
          if (troncoC) {
            ["p1", "p2"].forEach(function (k) { if (d3(troncoC[k], esperaAF) <= B.TOL) { troncoC.continua = troncoC.continua === "ambos" ? (k === "p1" ? "p2" : "p1") : (troncoC.continua === k ? "" : troncoC.continua); if (!troncoC.continua) delete troncoC.continua; } });
            var fimC = { x: r4(esperaAF.x + uj.x * geo(par, "lateralEntradaAF")), y: esperaAF.y, z: r4(esperaAF.z + uj.z * geo(par, "lateralEntradaAF")) };
            novas.push({ op: "trecho", id: ambId + "-afc", sistema: "agua_fria", material: troncoC.material, dn: troncoC.dn, p1: fimC, p2: { x: esperaAF.x, y: esperaAF.y, z: esperaAF.z }, continua: "p1", amb: ambId, ambParte: "espera_agua" });
          }
          var fimCx = troncoC ? fimC : esperaAF;
          var lj = Math.min(geo(par, "lateralEntradaAF") / 2, dj / 2);
          /* ⚠ B4 (06/11/2026, R-E2 / BimInst.esperaPermitida, CONTINUA_ESCONDE_PONTA no lavabo da CASA-COMPLETA): a espera da válvula saía
             da prumada na direção da do consumo e terminava a 14 cm dela, no prolongamento — para o verificador é um tubo que devia encostar
             e não encostou (BimInst.PERTO_ESPERA), ponta solta escondida. Ela fica além dessa distância (mais curta, no mesmo sentido: o
             barrilete chega como antes); se não sobrar perna (prumadas coladas), sai para o lado oposto. */
          var pertoE = num(B.PERTO_ESPERA, 0), sentidoV = 1;
          if (pertoE > 0 && dj - lj < pertoE + geo(par, "margemNo") / 2) { lj = r4(dj - pertoE - geo(par, "margemNo") / 2); if (lj < geo(par, "margemNo") / 2) { lj = r4(geo(par, "lateralEntradaAF") / 2); sentidoV = -1; } }
          /* ENCAIXE (07/11/2026, auditor de encaixe 3D): a espera da válvula é o trecho entre o joelho do topo da prumada e o joelho da coluna do
             barrilete — tem de comportar os dois joelhos com as bolsas (DN 50: 10 cm não cabiam, as peças se sobrepunham). Mínimo = 2 × o
             avanço do joelho + uma bolsa + 5 mm de corte (js/biminstgeo.js cotasConexao) */
          var HGa = dep("HidGeo", "./biminstgeo.js"), cja = null; try { cja = HGa && HGa.cotasConexao ? HGa.cotasConexao("pvc_soldavel", "joelho90", juntar.dn) : null; } catch (eJa) { cja = null; }
          var minAF = cja && cja.z > 0 ? r4((2 * cja.z + num(cja.pb, 0)) / 1000 + 0.005) : 0;   // hid:ok mm → m; 5 mm de corte
          if (lj < minAF) { lj = minAF; if (sentidoV === 1 && pertoE > 0 && dj - lj < pertoE + geo(par, "margemNo") / 2) sentidoV = -1; }
          var fimV = { x: r4(juntar.de.x + sentidoV * uj.x * lj), y: esperaAF.y, z: r4(juntar.de.z + sentidoV * uj.z * lj) };
          /* no sentido da água — da espera da válvula (p1, a ponta aberta) para a prumada dela (p2) */
          novas.push({ op: "trecho", id: ambId + "-afb", sistema: "agua_fria", material: "pvc_soldavel", dn: juntar.dn, p1: fimV, p2: juntar.de, continua: "p1", valvula: true, amb: ambId, ambParte: "espera_agua" });
          decide("amb.agua", "Duas esperas de água fria sob a laje: a do consumo em (" + f2(fimCx.x) + "; " + f2(fimCx.z) + ") e a EXCLUSIVA da válvula de descarga em (" + f2(fimV.x) + "; " + f2(fimV.z) + ") — cada uma com o seu ramal até a caixa.");
        }
        /* a PROFUNDIDADE da caixa de inspeção do usuário: o tubo mais fundo que chega nela + folga (a peça é refeita no lote) */
        var ciIds = {}; novas.concat(op.ops).forEach(function (o) { if (o.op === "peca" && o.peca === "caixa_inspecao" && o.ambParte === "reaproveitada") ciIds[o.id] = o; });
        if (ciUser && ciUser.peca && !ciIds[ciUser.id]) ciIds[ciUser.id] = { op: "peca", id: ciUser.id, peca: "caixa_inspecao", sistema: "esgoto", dn: ciUser.peca.dn, tipoCaixa: ciUser.peca.tipoCaixa, tampa: ciUser.peca.tampa, nome: ciUser.peca.nome, x: ciUser.x, y: ciUser.y, z: ciUser.z, prof: ciUser.prof, existente: true };
        Object.keys(ciIds).forEach(function (id) {
          var ci = ciIds[id], yMin = null;
          /* ⚠ o tubo ENTRA PELA PAREDE da caixa, abaixo da laje da tampa com folga (impl-07: o ramal do banheiro chegava rente à
             tampa, com a bolsa na borda de cima): o que chega alto desce ANTES da caixa — curva no terreno, fora da parede — e
             entra deitado, com a declividade, até o centro */
          var CIa = dep("HidCI", "./hidcigeo.js"), escA = CIa && CIa.escolher ? CIa.escolher(ci.tipoCaixa || "alvenaria", 0, ci.tampa || "concreto") : null, dsA = escA && escA.desenho ? escA.desenho : {};
          var lajeA = num(dsA.tampa_m, 0), meioA = escA ? (escA.forma === "prismatica" ? Math.max(escA.lado, escA.lado2 || escA.lado) / 2 : escA.diam / 2) + num(dsA.parede_m, 0) : num(B.PECAS.caixa_inspecao.r, 0);
          novas.slice().forEach(function (o) {
            if (o.op !== "trecho" || o.sistema !== "esgoto" || d2(o.p2, ci) > B.PECAS.caixa_inspecao.captura) return;
            var rO = raio(num(o.dn, 0)), yMaxE = r4(num(ci.y, 0) - lajeA - geo(par, "folgaTampaCaixa") - rO), Lh = d2(o.p1, o.p2);
            if (o.p2.y <= yMaxE + geo(par, "degrauMinimoCaixa") || !(Lh > EPS) || Math.abs(o.p2.y - o.p1.y) > Lh) return;
            var u = { x: (o.p2.x - o.p1.x) / Lh, z: (o.p2.z - o.p1.z) / Lh }, dQ = Math.min(Lh, meioA + geo(par, "afastQuedaCaixa")), iQ = B.declMinDn("esgoto", num(o.dn, 0)) / 100;
            var Q = { x: r4(o.p2.x - u.x * dQ), z: r4(o.p2.z - u.z * dQ) }, yQ = r4(o.p1.y + (o.p2.y - o.p1.y) * (Lh - dQ) / Lh), yQ2 = chao4(Math.min(yQ, yMaxE + iQ * dQ)), fim = { x: o.p2.x, y: chao4(yQ2 - iQ * dQ), z: o.p2.z }, cont = o.continua;
            if (dQ < Lh - geo(par, "margemNo")) { o.p2 = { x: Q.x, y: yQ, z: Q.z }; delete o.continua; novas.push({ op: "trecho", id: o.id + "-q", sistema: "esgoto", material: o.material, dn: o.dn, p1: { x: Q.x, y: yQ, z: Q.z }, p2: { x: Q.x, y: yQ2, z: Q.z }, amb: ambId, ambParte: o.ambParte }); }
            else { Q = { x: o.p1.x, z: o.p1.z }; yQ2 = chao4(Math.min(o.p1.y, yMaxE + iQ * Lh)); fim.y = chao4(yQ2 - iQ * Lh); o.op = "nada"; novas.push({ op: "trecho", id: o.id + "-q", sistema: "esgoto", material: o.material, dn: o.dn, p1: { x: o.p1.x, y: o.p1.y, z: o.p1.z }, p2: { x: Q.x, y: yQ2, z: Q.z }, amb: ambId, ambParte: o.ambParte }); }
            var tH = { op: "trecho", id: o.id + "-e", sistema: "esgoto", material: o.material, dn: o.dn, p1: { x: Q.x, y: yQ2, z: Q.z }, p2: fim, amb: ambId, ambParte: o.ambParte }; if (cont) tH.continua = cont; novas.push(tH);
            decide("amb.caixa_inspecao", "O ramal " + o.id + " desce " + f2(yQ - yQ2) + " m antes da caixa " + id + " e entra pela parede dela, abaixo da tampa.");
          });
          for (var iN = novas.length - 1; iN >= 0; iN--) if (novas[iN].op === "nada") novas.splice(iN, 1);
          novas.concat(op.ops).forEach(function (o) { if (o.op === "trecho" && o.sistema === "esgoto") ["p1", "p2"].forEach(function (k) { if (d2(o[k], ci) <= B.PECAS.caixa_inspecao.captura && (yMin == null || o[k].y < yMin)) yMin = o[k].y; }); });
          if (yMin == null) return;
          var pf = teto4(Math.max(num(ci.prof, B.PECAS.caixa_inspecao.prof), ci.y - yMin + geo(par, "folga") * 2));
          if (Math.abs(pf - num(ci.prof, 0)) <= EPS) return;
          if (ci.existente) { novas.push({ op: "apagar", id: id, amb: ambId, ambParte: "reaproveitada" }); var nv = copia(ci); delete nv.existente; nv.prof = pf; nv.amb = ambId; nv.ambParte = "reaproveitada"; novas.push(nv); }
          else ci.prof = pf;
          decide("amb.caixa_inspecao", "Caixa de inspeção " + id + " com " + f2(pf) + " m de profundidade (o tubo mais fundo que chega nela).");
        });
        if (esperaEs) decide("amb.espera_esgoto", "Espera em (" + f2(esperaEs.x) + "; " + f2(esperaEs.z) + ").");
        else if (esperaCG) decide("amb.espera_esgoto", "Espera na saída da caixa de gordura.");
        var dnR = Math.max.apply(null, [0].concat(op.ops.filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto"; }).map(function (o) { return o.dn; })));
        decide("amb.ramal_esgoto", "Traçado: " + op.nome + " (" + R.opcoes.length + " opção(ões) avaliadas); ramal de esgoto até DN " + dnR + ".");
        /* 6) VENTILAÇÃO */
        /* ⚠ A VENTILAÇÃO SOBE NO SHAFT DO TQ AUTOMÁTICO (16/12/2026, BWC suíte 03 do sobrado: as quatro paredes levavam a água fria e a ventilação da caixa sifonada
           "não achou subida"; o ambiente saía sem ventilação e o dimensionamento reprovava o desconector). O shaft foi alargado para o lugar da coluna (cv) e,
           SÓ nesta etapa, vale como parede: o eixo passa pelo cv, de trás para a frente (o cv no meio, longe das pontas o afastamento de parede), com a espessura do afastamento entre prumadas (o TQ fica fora dela). */
        var parShaft = null;
        if (tqShaftVent) { var HPv = dep("HidPredio", "./hidpredio.js"), aV = HPv && HPv.GEO_PREDIO ? num(HPv.GEO_PREDIO.afastPrumadas, 0) : 0, rcV = HPv && HPv.GEO_PREDIO ? num(HPv.GEO_PREDIO.recuoShaft, 0) : 0, cvV = tqShaftVent.cv, atV = tqShaftVent.atras, lb = Math.sqrt(atV.x * atV.x + atV.z * atV.z) || 1;
          if (aV > 0 && rcV > 0) { var hlV = rcV + geo(par, "afastParede"); parShaft = { id: ambId + "-tq-shaft", p1: { x: r4(cvV.x + atV.x / lb * hlV), z: r4(cvV.z + atV.z / lb * hlV) }, p2: { x: r4(cvV.x - atV.x / lb * hlV), z: r4(cvV.z - atV.z / lb * hlV) }, espessura: aV, base: piso, altura: geo(par, "peDireito"), shaft: true, shaftCv: { x: cvV.x, z: cvV.z } }; paredes.push(parShaft); } }
        /* com a caixa puxada para o TQ automático (2ª passada do ligar), o TQ com o prolongamento primário É o ponto ventilado: o desconector fica a menos
           do limite da NBR 8160 dele (a 2ª passada só existe porque a ventilação própria não tinha parede para subir) — o dimensionamento confere a distância */
        var ventTQ = !!(par._csRef && tqs.length && tqs[0].auto && novas.some(function (o) { return o.op === "trecho" && o.sistema === "ventilacao" && o.tomada === tqs[0].id; }));
        if (ventTQ) decide("amb.ventilacao_tq", "Desconectores ventilados pelo prolongamento do tubo de queda " + tqs[0].id + " (ventilação primária, NBR 8160): a caixa sifonada fica perto do TQ, dentro da distância máxima da tabela, e as paredes do cômodo levam a água fria (sem lugar para a subida de um ramal de ventilação próprio).");
        else if (!(destinos.esgoto && destinos.esgoto.ventilado) || destinos.ventilacao) {
          /* ⚠ A VENTILAÇÃO QUE FURA A VIGA SOBE POR FORA (22/12/2026). Roteiro do defeito: banheiro com viga no topo das quatro paredes — subindo embutida,
             a ventilação DN 50 atravessava a viga de cima a baixo em qualquer uma delas. 2ª tentativa: a tomada no trecho do ramal que já saiu da casa e a
             subida encostada na fachada, como o tubo ventilador primário. Só fica se não fura viga nem cria pendência; senão, volta a 1ª. */
          var foto = function () { return { n: novas.slice(), p: out.pendencias.slice(), a: out.avisos.slice(), d: out.decisoes.map(copia), v: out.ventilacao }; };
          var volta = function (f) { novas.length = 0; f.n.forEach(function (o) { novas.push(o); }); out.pendencias = f.p; out.avisos = f.a; out.decisoes = f.d; out.ventilacao = f.v; };
          var antesV = foto(); ventilar();
          var fora = terreo && !tqShaftVent && !destinos.ventilacao && ventFuraViga(novas) ? fachadasDaVentilacao() : [];
          if (fora.length) {
            var com1 = foto(), pn1 = out.pendencias.length, guardadas = paredes.slice();
            volta({ n: antesV.n.map(copia), p: antesV.p.slice(), a: antesV.a.slice(), d: antesV.d.map(copia), v: antesV.v });
            paredes.length = 0; fora.forEach(function (w) { paredes.push(w); });
            try { ventilar(); } finally { paredes.length = 0; guardadas.forEach(function (w) { paredes.push(w); }); }
            var temV = novas.some(function (o) { return o.op === "trecho" && o.sistema === "ventilacao" && o.ambParte === "ventilacao"; });
            if (!temV || ventFuraViga(novas) || out.pendencias.length > pn1) volta(com1);
            else {
              novas.forEach(function (o) { if (o.op === "trecho" && o.sistema === "ventilacao" && o.ambParte === "ventilacao" && Math.max(o.p1.y, o.p2.y) > piso) o.aparente = true; });
              decide("amb.ventilacao_fachada", "A ventilação sobe por fora, encostada na fachada: por dentro ela atravessaria a viga (ou o baldrame) da parede na vertical.");
              aviso("ventilação do cômodo pela fachada (tubo aparente, com braçadeiras): por dentro da parede ela furaria a viga ou o baldrame de cima a baixo", ids, null);
            }
          }
        }
        if (parShaft) { var iPs = paredes.indexOf(parShaft); if (iPs >= 0) paredes.splice(iPs, 1); }   /* prédio: TQ com ventilador primário E coluna de ventilação — o ramal da unidade vai à coluna (ventilação secundária) */
      }
    } else if (!aparelhos.length && (caixaPronta || baciaPronta)) ventilar();   /* água e esgoto já ligados pela pessoa: falta só a ventilação deles */
    ctx.pendencias().forEach(function (p) { pend(p.chave, p.motivo, ids); });
    ctx.normas().forEach(function (f) { if (!out.normas.some(function (g) { return g.chave === f.chave; })) out.normas.push(f); });
    if (novas.length) { try { var gA = garantirArvore(ops0.concat(limpar), novas, avaliarFam); gA.avisos.forEach(function (t) { aviso(t, ids, null); }); } catch (eA) { aviso("garantia de árvore do esgoto falhou: " + (eA && eA.message ? eA.message : eA), ids, null); } }
    out.ops = limpar.concat(novas);
    /* ⚠ os avisos são os do MODELO REAL depois do lote (o que o modelador acusa e antes não acusava) — a validação
       interna do HidRota usa famílias sintéticas e acusava "ponto sem tubo" em ponto que no modelo está ligado */
    if (novas.length) {
      try {
        var antes = {}, V0 = B.verificar(estado0, avaliarFam), V1 = B.verificar(BE().aplicar(ops0.concat(out.ops)), avaliarFam);
        V0.itens.forEach(function (i) { antes[i.texto] = (antes[i.texto] || 0) + 1; });
        V1.itens.forEach(function (i) { if (antes[i.texto]) { antes[i.texto]--; return; } aviso("[" + i.rotuloTipo + "] " + i.texto, arr(i.ids), arr(i.ids).length ? { tipo: "ajustar", ids: arr(i.ids).slice() } : null); });
        out.verificacao = { antes: V0.itens.length, depois: V1.itens.length };
      } catch (eV) { aviso("verificação do modelo depois do lote falhou: " + (eV && eV.message ? eV.message : eV), ids, null); }
    }
    /* nada a traçar porque a pessoa já deixou tudo ligado (js/hidmanter.js, js/hidjaligado.js) é cômodo pronto, não "sem rota" */
    out.nadaFalta = !novas.length && !aparelhos.length && !out.pendencias.length && !!(par.manter || par.aguaLigada || Object.keys(jaAp).length);
    out.ok = (!!novas.length || out.nadaFalta) && !out.pendencias.some(function (p) { return /^amb\.rota/.test(p.chave); });
    return out;

    /* a subida da ventilação corta alguma viga de cima a baixo? (a régua do js/hidcriterios.js estrutura.viga; a cinta não conta).
       ⚠ com o BALDRAME junto (obstTodos: `obst` já saiu sem ele): no banheiro do defeito as vigas são baldrames, e a ventilação que sai do piso para dentro da
       parede atravessa o baldrame na vertical — o cartão dizia PROIBIDO e a 2ª tentativa nem rodava */
    function ventFuraViga(L) {
      return arr(L).some(function (o) {
        if (o.op !== "trecho" || o.sistema !== "ventilacao" || !(Math.abs(o.p1.y - o.p2.y) > d2(o.p1, o.p2))) return false;
        return arr(obstTodos.vigas).some(function (v) { return v && !v.cinta && v.p1 && v.p2 && Math.min(o.p1.y, o.p2.y) < num(v.topo, 0) - EPS && Math.max(o.p1.y, o.p2.y) > num(v.topo, 0) - num(v.altura, 0) + EPS && distSeg(o.p1, v.p1, v.p2) < num(v.largura, 0) / 2 + raio(num(o.dn, 0)); });
      });
    }
    /* os lugares na fachada: onde o ramal de esgoto, já do lado de fora, passa no prumo do tubo encostado na parede. Valem como parede só na subida */
    function fachadasDaVentilacao() {
      var I = HI(), L = [], rV = raio(50), afF = rV + 0.02;   // hid:ok DN 50 = o ramal de ventilação do banheiro; 2 cm da face (braçadeira)
      if (!I || !I.dentro) return L;
      var trE = novas.filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto"; }).concat(caixaPronta || baciaPronta ? arr(JL.trechos) : []);
      paredes.forEach(function (w) {
        var dx = w.p2.x - w.p1.x, dz = w.p2.z - w.p1.z, Lw = Math.sqrt(dx * dx + dz * dz); if (!(Lw > EPS)) return;
        var u = { x: dx / Lw, z: dz / Lw };
        [1, -1].forEach(function (s) {
          var n = { x: -u.z * s, z: u.x * s }, of = num(w.espessura, 0) / 2 + afF;
          trE.forEach(function (t) {
            var a = (t.p1.x - w.p1.x) * n.x + (t.p1.z - w.p1.z) * n.z, b = (t.p2.x - w.p1.x) * n.x + (t.p2.z - w.p1.z) * n.z; if (Math.abs(b - a) < EPS || Math.abs(t.p1.y - t.p2.y) > d2(t.p1, t.p2)) return;
            var f = (of - a) / (b - a); if (f <= 0 || f >= 1) return;
            var X = { x: r4(t.p1.x + (t.p2.x - t.p1.x) * f), y: piso, z: r4(t.p1.z + (t.p2.z - t.p1.z) * f) }, tw = (X.x - w.p1.x) * u.x + (X.z - w.p1.z) * u.z;
            if (tw < 0 || tw > Lw || I.dentro(estado, X, { parametros: par }).dentro) return;
            /* nunca na frente da janela ou da porta (revisão de 22/12/2026): o tubo aparente de fora a fora do vão */
            if (arr(obstTodos.aberturas).some(function (ab) {   /* as de cima também: o tubo sobe até a cobertura e passa na frente da janela do outro andar */
              if (!ab || !ab.p1 || !ab.p2 || num(ab.y1, piso + 1) <= piso || Math.abs((ab.p1.x - w.p1.x) * n.x + (ab.p1.z - w.p1.z) * n.z) > num(w.espessura, 0)) return false;
              var a1 = (ab.p1.x - w.p1.x) * u.x + (ab.p1.z - w.p1.z) * u.z, a2 = (ab.p2.x - w.p1.x) * u.x + (ab.p2.z - w.p1.z) * u.z;
              return tw > Math.min(a1, a2) - afF && tw < Math.max(a1, a2) + afF;
            })) return;
            var hl = geo(par, "afastParede") * 2;
            L.push({ id: ambId + "-fachada" + L.length, p1: { x: r4(X.x - u.x * hl), z: r4(X.z - u.z * hl) }, p2: { x: r4(X.x + u.x * hl), z: r4(X.z + u.z * hl) }, espessura: r4(2 * afF), base: w.base, altura: w.altura, shaftCv: { x: X.x, z: X.z } });
          });
        });
      });
      return L;
    }

    /* ---------------- VENTILAÇÃO (correção do Rogério, 18/10/2026 — prints 18/19: o "Traçar automaticamente" punha um DN 100
       solto no cômodo, fora da parede). Agora:
         · DN pela norma: ramal de ventilação pela Tabela 8 (grupo com/sem bacia × UHC) e coluna pela Tabela 2 (DN do ramal
           de esgoto × UHC × comprimento) — banheiro residencial = DN 50; nunca o DN 100 fixo;
         · TOMADA no ramal de esgoto que sai da CAIXA SIFONADA, ANTES da junção com o DN 100 da bacia, a no máximo a distância
           da Tabela 1 e no mínimo 2 × DN do desconector (4.3.16 b 4), ligada ACIMA do eixo por tê 90° (4.3.16 b 1), com o
           trecho inicial em aclive (4.3.13 / 4.3.16 b 2);
         · entra na parede mais perto e sobe EMBUTIDA NO EIXO DA PAREDE até a altura de saída (parâmetro, padrão +3,50 m do
           piso), onde vai o TERMINAL DE VENTILAÇÃO do produto; viga no caminho = rasgo marcado + aviso; o prolongamento
           acima da cobertura (4.3.5/4.3.6) fica como pendência para o RT. */
    function ventilar() {
      /* o ramal do usuário também é ventilado: os tubos dele entram no grafo no sentido da água (a tomada é um tê no ramal dele) */
      if (par.ventMantida && par.ventMantida[ambId]) { 
        out.ventMantida = par.ventMantida[ambId]; decide("amb.ventilacao.mantida", "A ventilação deste ambiente foi ajustada à mão e ficou como estava.");
        var novoEs = novas.filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto"; }).map(function (o) { return o.id; });
        if (novoEs.length) pend("amb.ventilacao", "a ventilação que você ajustou à mão ficou como estava e o esgoto novo não foi ligado nela. Confira se ela atende também o aparelho novo", novoEs.slice(0, 1));
        return;
      }
      var trJL = {}, trs = novas.filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto"; });
      if (caixaPronta || baciaPronta) { arr(JL.trechos).forEach(function (t) { trJL[String(t.id)] = 1; trs.push(t); }); caixa = caixa || caixaPronta; baciaEs = baciaEs || baciaPronta; }
      if (!trs.length) return;
      var G = grafoEs(trs), desc = [], dCx = null, dBa = null;
      /* DESCONECTORES (NBR 8160: todo desconector ventilado): a caixa/ralo sifonado; a bacia; o aparelho com sifão próprio
         que NÃO descarrega na caixa (pia → caixa de gordura, tanque, mictório) — o que descarrega na caixa é protegido por ela */
      if (caixa) { var noC = G.noSaidaEm(caixa, B.PECAS[caixa.peca].captura, caixa.y);
        /* a caixa do CATÁLOGO: a saída dela fica fora do cilindro de captura da peça genérica (13 cm × 12 cm) — vale o ponto de saída da ficha */
        if (noC == null && caixa === caixaPronta && caixaPronta.f) { var sCx = K._int.conectores(avaliarFam, caixaPronta.f).filter(function (k) { return /^saida/.test(String(k.cid)); })[0]; if (sCx) noC = G.noPerto(sCx, B.TOL_CONECTOR); }
        if (noC != null) dCx = { ref: caixa.id, no: noC, dn: null, saida: num(String(caixa.dn).split("x").pop(), null), caixa: true }; }
      if (baciaEs) { var noB = G.noEmPlanta(baciaEs, B.TOL_CONECTOR, baciaEs.y); if (noB != null) dBa = { ref: baciaEs.id, no: noB, dn: null, bacia: true }; else pend("amb.ventilacao", "o ramal da bacia não foi achado no traçado (ventilação não posta)", [baciaEs.id]); }
      /* ⚠ a tomada sai do ramal da CAIXA SIFONADA (o 1º da lista); sem caixa, do ramal da bacia */
      if (dCx) desc.push(dCx);
      if (dBa) desc.push(dBa);
      var SIFAO = { pia_cozinha: 1, tanque: 1, mictorio: 1 };
      /* ⚠ FRENTE H4 (21/10/2026): a BANCADA DE 2 CUBAS é UM aparelho com DOIS pontos de esgoto (um sifão por cuba): com a mesma
         ref para os dois, o ramal de ventilação da 2ª cuba procurava a tomada no caminho da 1ª (desc.filter(ref)[0]) e nascia em
         cima da ventilação dela (dois tubos no mesmo eixo, colados na descida da cuba). Cada sifão é um desconector: ref própria
         (aparelho:ponto) e `el` = o aparelho, para os ids dos avisos. */
      aparelhos.forEach(function (a) {
        if (a.naCaixa) return;   /* o tanque que descarrega na caixa sifonada: o ramal dele fica antes do desconector que é ventilado (a caixa) */
        if (!SIFAO[a.aparelho] && !(a.direto && a.aparelho === "lavatorio")) return;   /* o lavatório mandado direto ao ramal (par._lavDireto) é desconector próprio: a ventilação confere a distância dele */
        var csE = a.conectores.filter(function (c) { return c.sistema === "esgoto"; });
        csE.forEach(function (c) { var n0 = G.noPerto({ x: c.x, y: c.y, z: c.z }, B.TOL_CONECTOR); if (n0 != null) desc.push({ ref: csE.length > 1 ? a.id + ":" + c.id : a.id, el: a.id, no: n0, dn: null, pt: { x: c.x, z: c.z }, direto: !!a.direto }); });
      });
      if (!desc.length) return;
      /* sem a caixa sifonada (o lavatório foi direto e ninguém mais ia a ela), a tomada principal sai do ramal do outro desconector de sifão próprio (o mictório): o ponto serve a ele e à
         bacia. Saindo do ramal da bacia, o DN 100 pedia o esgoto mais fundo para o tê encaixar e o outro ainda ganhava um ramal próprio */
      if (!dCx && dBa && arr(par._lavDireto).length) { var iS = -1; desc.forEach(function (q, iq) { if (iS < 0 && q !== dBa && !q.direto) iS = iq; }); if (iS > 0) { var qS = desc.splice(iS, 1)[0]; desc.unshift(qS); } }
      /* ⚠ a distância máxima vale pelo DN do ramal de descarga do desconector; o da caixa é a SAÍDA dela (o traçado pode
         sair maior e o dimensionamento reduzir — vale o menor, o lado seguro) */
      desc.forEach(function (q) {
        var j = G.jusante(q.no); q.cam = j; q.dn = j.length ? j[0].e.t.dn : null; if (q.saida) q.dn = q.dn ? Math.min(q.dn, q.saida) : q.saida;
        q.sNo = {}; j.forEach(function (c) { q.sNo[c.e.a] = c.s0; }); if (j.length) q.sNo[j[j.length - 1].e.b] = j[j.length - 1].s0 + j[j.length - 1].e.L;
        var lv = q.dn ? NR.distVent(q.dn, "ventilação de " + q.ref) : null; q.limite = lv ? lv.v : null; q.fonte = lv ? lv.fonte : null;
        if (q.limite == null) pend("es.ventilacao.distancia_maxima", "distância máxima de " + q.ref + " ao ponto ventilado sem tabela (DN " + q.dn + ")", [q.ref]);
      });
      var fatorDn = NR.regraVent("desconector_dist_min_fator_dn", "ventilação: distância mínima da ligação ao desconector (4.3.16 b 4)");
      if (fatorDn == null) pend("es8160.ventilacao_regras", "distância mínima da ligação da ventilação ao desconector (2 × DN, 4.3.16 b 4) sem tabela: não verificada", ids);
      var w0 = geo(par, "margemVent"), passo = geo(par, "passo"), hubsV = pecas.concat(caixa ? [caixa] : []);
      /* pontos candidatos no HORIZONTAL do caminho de q0 (o vertical da bacia não serve), com as distâncias de todos. Com a
         caixa sifonada E a bacia: só no ramal da caixa ANTES da junção (o trecho comum já é o DN 100 da bacia) */
      /* TOMADA SEM CONEXÃO SOBRE CONEXÃO (16/11/2026, BAN-TERREO-CI): o tê da tomada precisa de tubo reto dos dois lados — as bolsas do tê e da conexão da ponta do tubo
         (joelho 45°, junção, luva) mais o toco: sobre uma diagonal de 21 cm entre o joelho e a junção o tê saía do corpo de uma delas (ENCAIXE_SOBREPOSTO). A régua é a do
         auditor de encaixe (tê: face da bolsa + face da conexão vizinha + 2 bolsas − 2 mm), com a face da vizinha pela MAIOR (a junção da linha, a derivação do DN maior),
         lado seguro. Devolve a distância mínima (m) do tê a cada ponta do tubo; null sem a geometria do produto (motor isolado) */
      var HGte = dep("HidGeo", "./biminstgeo.js"), _minTe = {};
      /* face (m) da conexão da ponta do tubo + a do tê + as 2 bolsas − 2 mm, por DN e tipo de ponta: "saida" = o tubo sai de um joelho de 45° (a luva na ponta), "chega" = chega num joelho de 45° (pela bolsa),
         "no" = chega/sai de uma junção/tê (a maior derivação do DN dela e a do DN dobrado: lado seguro). null sem a geometria do produto (motor isolado) */
      function minTe(dn, ponta) {
        var k = Math.round(dn) + ponta; if (_minTe[k] !== undefined) return _minTe[k];
        var v = null;
        try {
          var d = Math.round(dn), fT = HGte.faceProduto("pvc_esgoto", "te", d, "bolsa"), cl = HGte.cotasConexao("pvc_esgoto", "luva", d), pb = num(cl && (cl.pb2 || cl.pb), 0) / 1000, fV = null;
          if (ponta === "no") [Math.min(100, d * 2), d].forEach(function (dd) { var f = HGte.faceProduto("pvc_esgoto", "juncao", dd, "derivacao"); if (f > 0 && (fV == null || f > fV)) fV = f; });
          else if (ponta === "fim") fV = 0.0001;   // hid:ok o fim do trecho do ambiente: nenhuma conexão ali (a rede segue reta) — só o tê e as bolsas
          else fV = HGte.faceProduto("pvc_esgoto", "joelho45", d, ponta === "saida" ? "luva" : "bolsa", 45);
          if (fT > 0 && fV > 0 && pb > 0) v = r4(fT + fV + 2 * pb - 0.002);   // hid:ok 2 mm de bolsa: a mesma régua do auditor (hidencaixe FOLGA_BOLSA)
        } catch (eM) { v = null; }
        return (_minTe[k] = v);
      }
      /* o tê cabe entre as conexões das duas pontas do tubo t (p1 → p2 é o sentido do escoamento). ultimo: o último trecho do caminho até a rede — a ponta de jusante é onde a rede externa continua em linha reta (ainda sem conexão) */
      var _mgTe = {};
      function margensTe(t, ultimo) {
        if (!HGte || !HGte.faceProduto) return null;
        var kM = t.id + "|" + t.p1.x + "," + t.p1.y + "," + t.p1.z + "|" + t.p2.x + "," + t.p2.y + "," + t.p2.z + "|" + trs.length + "|" + (ultimo ? 1 : 0); if (_mgTe[kM] !== undefined) return _mgTe[kM];
        return (_mgTe[kM] = margensTe0(t, ultimo));
      }
      function margensTe0(t, ultimo) {
        function nVizinhos(E) { var n = 0; trs.forEach(function (u) { if (u !== t && u.sistema === "esgoto" && u.p1 && u.p2 && (d3(u.p1, E) <= B.TOL || d3(u.p2, E) <= B.TOL)) n++; }); return n; }
        var dn = num(t.dn, 0), m1 = minTe(dn, nVizinhos(t.p1) >= 2 ? "no" : "saida"), m2 = minTe(dn, ultimo ? "fim" : (nVizinhos(t.p2) >= 2 ? "no" : "chega"));
        return m1 == null || m2 == null ? null : [m1, m2];
      }
      function teCabe(t, P, ultimo) { var m = margensTe(t, ultimo); return !m || (d3(P, t.p1) >= m[0] - EPS && d3(P, t.p2) >= m[1] - EPS); }
      function candidatos(q0, comCamadas, modo) {
        var cs = [], comum = {}; modo = modo || {};
        if (q0.caixa && dBa && !modo.comum) dBa.cam.forEach(function (cq) { comum[cq.e.a + ">" + cq.e.b] = 1; });
        var sMin = fatorDn != null && q0.dn ? fatorDn * q0.dn / 1000 : 0;
        q0.cam.forEach(function (c, ic) {
          var t = c.e.t, Lh = d2(t.p1, t.p2); if (!(Lh > passo * 2) || Math.abs(t.p1.y - t.p2.y) > Lh) return;
          if (comum[c.e.a + ">" + c.e.b]) return;
          /* além da grade, os pontos em que o ramal passa sob uma parede com o tubo da ventilação inteiro na espessura: as camadas ao lado do eixo (atrás do tubo de água) e o próprio eixo */
          var ss = [], dnV0c = 40;   // hid:ok o menor ramal de ventilação (DN 40): a conta da camada na espessura
          for (var s0g = passo; s0g < c.e.L - passo + EPS; s0g += passo) ss.push(s0g);
          if (comCamadas && !arr(reservaAQ).length) paredes.forEach(function (pw) {
            var dxw = pw.p2.x - pw.p1.x, dzw = pw.p2.z - pw.p1.z, Lw = Math.sqrt(dxw * dxw + dzw * dzw); if (!(Lw > EPS)) return;
            var nx = -dzw / Lw, nz = dxw / Lw, d1 = (t.p1.x - pw.p1.x) * nx + (t.p1.z - pw.p1.z) * nz, d2n = (t.p2.x - pw.p1.x) * nx + (t.p2.z - pw.p1.z) * nz; if (Math.abs(d1 - d2n) < EPS) return;
            var cam = num(pw.espessura, 0) / 2 - raio(dnV0c) - COBRE_CAMADA;
            [0, CAMADA_PAREDE, -CAMADA_PAREDE, CAMADA_FUNDA, -CAMADA_FUNDA].forEach(function (of) {
              if (Math.abs(of) > cam + EPS) return;
              var f0 = (of - d1) / (d2n - d1); if (f0 <= 0 || f0 >= 1) return;
              var sw = r4(f0 * c.e.L), Xw = t.p1.x + (t.p2.x - t.p1.x) * f0, Zw = t.p1.z + (t.p2.z - t.p1.z) * f0, tw = (Xw - pw.p1.x) * dxw / Lw + (Zw - pw.p1.z) * dzw / Lw;
              if (tw < 0 || tw > Lw || sw < passo - EPS || sw > c.e.L - passo + EPS) return;
              if (ss.every(function (x) { return Math.abs(x - sw) > 0.005; })) ss.push(sw);   // hid:ok 5 mm: o mesmo ponto
            });
          });
          /* a faixa estreita em que o tê cabe (entre as faces das duas pontas) quase nunca cai na grade: o centro dela também é candidato */
          if (modo.te) { var mT = margensTe(t, ic === q0.cam.length - 1); if (mT && c.e.L - mT[0] - mT[1] >= -EPS) { var sCt = r4(mT[0] + (c.e.L - mT[0] - mT[1]) / 2); if (!ss.some(function (x) { return x >= mT[0] - EPS && c.e.L - x >= mT[1] - EPS; })) ss.push(sCt); } }   /* só quando a grade não tem nenhum ponto onde o tê cabe */
          ss.sort(function (a, b) { return a - b; });
          ss.forEach(function (s) {
            if (c.s0 + s < sMin - EPS) return;   /* 4.3.16 b 4: no mínimo 2 × DN do desconector */
            var f = s / c.e.L, P = { x: r4(t.p1.x + (t.p2.x - t.p1.x) * f), y: r4(t.p1.y + (t.p2.y - t.p1.y) * f), z: r4(t.p1.z + (t.p2.z - t.p1.z) * f) }, viol = 0, dists = [];
            /* ⚠ o ponto da ventilação nunca DENTRO do cilindro de captura de uma peça (o ralo sifonado posto à mão perto do ramal):
               a ponta do ventilador "terminava no ralo" e o Verificar acusava sistemas misturados (caso do Rogério, 18/10/2026) */
            if (hubsV.some(function (k) { return d2(P, k) <= num((B.PECAS[k.peca] || {}).captura, 0) + raio(num(t.dn, 0)) + geo(par, "folga"); })) return;
            if (modo.te && !teCabe(t, P, ic === q0.cam.length - 1)) return;   /* o tê não cabe entre as conexões das duas pontas do tubo */
            /* ⚠ a tomada COLADA na ponta do trecho (16/12/2026, sobrado: o centro da faixa do tê caiu a 4 mm do nó es-6/es-7): a ventilação ficava fora do nó, solta,
               e o Verificar acusava "continua que não é espera permitida" — o tê precisa de tubo reto dos dois lados, nunca no vértice */
            if (d3(P, t.p1) < 0.02 || d3(P, t.p2) < 0.02) return;   // hid:ok 2 cm: menos que isso é o próprio nó
            var sP = c.s0 + s;
            /* a tomada longe das conexões do ramal (a junção com o DN 100 da bacia, as curvas): o tê precisa do tubo reto */
            if (trs.some(function (u) {
              if (u === t) return false;
              var liga = d3(u.p1, t.p1) <= B.TOL || d3(u.p1, t.p2) <= B.TOL || d3(u.p2, t.p1) <= B.TOL || d3(u.p2, t.p2) <= B.TOL;   /* a conexão do nó: encosta, sem folga */
              return H._int.segSeg3(P, P, u.p1, u.p2) < raio(num(u.dn, 0)) + raio(num(t.dn, 0)) + (liga ? 0 : geo(par, "folga")) - EPS;
            })) return;
            desc.forEach(function (q) {
              var ach = null; q.cam.forEach(function (cq) { if (cq.e === c.e) ach = cq.s0 + s; });
              /* o desconector de OUTRO ramo (a bacia): desce até a junção e sobe o ramo da caixa até a tomada */
              if (ach == null) for (var k = ic; k < q0.cam.length; k++) { var nb = q0.cam[k].e.b; if (q.sNo[nb] != null) { ach = q.sNo[nb] + (q0.cam[k].s0 + q0.cam[k].e.L - sP); break; } }
              var ok = ach != null && (q.limite == null || ach <= q.limite - w0 + EPS);
              if (!ok) viol++;
              dists.push({ ref: q.ref, el: q.el || q.ref, L: ach == null ? null : r4(ach), limite: q.limite, dn: q.dn, ok: ok });
            });
            var dq = dists.filter(function (d) { return d.ref === q0.ref; })[0];
            /* o sentido do escoamento no ramal (p1 → p2) em planta: a junção 45° da ventilação sai para MONTANTE (a favor do fluxo) */
            var fxL = d2(t.p1, t.p2) || 1;
            if (dq && dq.ok) cs.push({ P: P, viol: viol, dists: dists, s: sP, dnEs: num(t.dn, 0), trecho: t.id, ref: q0.ref, fluxo: { x: (t.p2.x - t.p1.x) / fxL, z: (t.p2.z - t.p1.z) / fxL } });
          });
        });
        return cs;
      }
      /* as camadas da parede também na tomada principal: sem elas a coluna fazia um L sob o piso, os dois joelhos não cabiam e o esgoto do ambiente descia até 17 cm (revisão 09/11/2026: caixa de inspeção maior, +25 % no orçamento) */
      /* 1º só onde o tê cabe; sem lugar no ramal, a tomada vai ao coletor DN 100 (a junção de redução, dentro da distância máxima ao desconector); só sem nenhum dos dois volta a régua antiga (o auditor avisa) */
      /* ⚠ a régua do tê (modo te) é a do TÊ no térreo; no ANDAR a derivação é a junção 45° + joelho (a rota reservada do rebaixo) e o auditor já aprova a tomada da grade: a faixa "onde o tê cabe" empurrava a tomada para perto da caixa sifonada e a junção 45°, que inclina para montante, fechava a ventilação dentro da captura dela (PREDIO-3P-1C, 11/12/2026) */
      var cands = candidatos(desc[0], true, terreo ? { te: true } : null);
      if (terreo && !cands.length && desc[0].caixa && dBa) cands = candidatos(desc[0], true, { te: true, comum: true });
      if (!cands.length) { cands = candidatos(desc[0], true); if (cands.length && terreo) out.semTomadaQueCabe = true; }
      /* ⚠ A TOMADA DENTRO DA CAIXA DE INSPEÇÃO (27/12/2026, casa popular girada): no térreo a ponta do ramal é onde a rede põe a caixa; o tê no fim do ramal ficava no corpo dela e a
         ventilação do tanque terminava na caixa. Havendo ponto fora do corpo, só ele vale */
      if (terreo && cands.length && desc[0].cam.length) {
        var fimR = desc[0].cam[desc[0].cam.length - 1].e.t.p2, rCorpo = num(B.PECAS.caixa_inspecao.r, 0) + geo(par, "folga");
        var foraCx = cands.filter(function (c) { return d2(c.P, fimR) >= rCorpo + raio(c.dnEs) - EPS; });
        if (foraCx.length) cands = foraCx;
      }
      if (par._tomadaPrev && cands.length) { var cPrev = cands.filter(function (c) { return String(c.trecho) === String(par._tomadaPrev.trecho) && Math.abs(c.P.x - par._tomadaPrev.x) <= 0.02 && Math.abs(c.P.z - par._tomadaPrev.z) <= 0.02; }); if (cPrev.length) cands = cPrev; }   /* o refazer do encaixe: a mesma tomada (aprofundarEncaixe) */   /* sem lugar para o tê: o ligarSemEncaixe refaz o ambiente reservando o espaço na rota */
      /* ⚠ 26/12/2026 (casa do exemplo, pia da cozinha): com o ramal fundo a descida inteira já gasta quase toda a distância da norma e não sobra ponto no deitado. Antes o motor desistia
         aqui mesmo, sem tentar a DESCIDA do aparelho (junção de 45°, NBR 8160 4.3.16 a), que ele já sabe fazer (ventDescidaReserva). Só desiste quem não tem descida própria: a caixa e a bacia */
      var semDeitado = !cands.length;
      if (semDeitado && (desc[0].caixa || desc[0].bacia || !desc[0].pt)) { pend("amb.ventilacao", "nenhum ponto horizontal do ramal de " + desc[0].ref + (desc[0].caixa && dBa ? " (antes da junção com o ramal da bacia)" : "") + " dentro da distância máxima da NBR 8160 (e a pelo menos 2 × DN do desconector) para ligar a ventilação", [desc[0].el || desc[0].ref]); return; }
      /* DN do RAMAL DE VENTILAÇÃO: Tabela 8 pelo grupo ventilado (com bacia = o banheiro tem bacia) e a soma das UHC */
      var temBacia = !!dBa, uT = 0;
      aparelhos.forEach(function (a) { var u = NR.uhc(a.aparelho, "ventilação"); uT += u == null ? 0 : u; });
      if (out.caixaSifonada && out.caixaSifonada.uhc) uT = Math.max(uT, out.caixaSifonada.uhc);
      var dnV = NR.dnVentRamal(temBacia ? 1 : 0, uT, "ventilação: ramal " + (temBacia ? "com" : "sem") + " bacia (Tabela 8)");
      if (dnV == null) { pend("es.ventilacao.ramal", "DN do ramal de ventilação sem linha na Tabela 8 (" + (temBacia ? "com" : "sem") + " bacia, " + uT + " UHC)", ids); return; }
      dnV = HRcomercial("ventilacao", dnV);
      var acl = NR.regraVent("aclive_min_pct", "ventilação: aclive");
      if (acl == null) pend("es8160.ventilacao_regras", "aclive mínimo da ventilação horizontal sem tabela: o trecho deitado saiu sem aclive", ids);
      var ac = acl == null ? 0 : acl / 100;
      /* FRENTE H1 (20/10/2026, R-B5/B6 do PADROES-PROJETO-RA): sem espaço vertical sob o piso para a derivação inteira acima do
         ramal (o tê sobe menos que o ideal), a ventilação liga em ÂNGULO MENOR — só por junção 45° — e o TRECHO INICIAL (o deitado
         até a parede) vai com o aclive da tabela (NBR 8160 4.3.16 b-2); o restante (desvio, sob o teto) segue o aclive mínimo */
      var acl2 = NR.regraVent("aclive_inicial_angulo_menor_pct", "ventilação: aclive do trecho inicial ligado em ângulo menor (4.3.16 b 2)");
      if (acl2 == null) pend("es8160.ventilacao_regras", "aclive do trecho inicial da ventilação ligada em ângulo menor (4.3.16 b 2) sem tabela: o trecho inicial saiu com o aclive mínimo", ids);
      var acIni = acl2 == null ? ac : Math.max(ac, acl2 / 100), angMenor = false;
      var outros = novas.filter(function (o) { return o.op === "trecho" && o.sistema !== "esgoto"; }).concat(arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema !== "esgoto"; }));
      /* CASA-CAIXA (pendência 3 da 1.2.283, 13/11/2026): com caixa d'água no modelo, a COLUNA do barrilete (js/hidbarrilete.js) desce exatamente
         na prumada da ESPERA de água fria do ambiente, que ainda não existe quando a ventilação é traçada — a ventilação passava a 6–9 cm dela.
         O prolongamento vertical da espera até o teto entra como obstáculo de água (o mesmo afastamento de 10 cm), e a coluna depois desce livre.
         ⚠ 26/12/2026 (COZ-2PIAS, AS-2TANQUES, CASA-AQ, BANCADA-COZ-2C-AQ no auditor): a reserva só valia com a caixa JÁ no modelo. Sem ela, o próprio Traçar põe
         a caixa no mesmo lote, depois dos cômodos, e a coluna DN 50 descia a 4–9 cm da ventilação. Espera aberta no alto é lugar de coluna: a reserva vale sempre.
         E no banheiro com válvula de descarga a espera fica num toco ao lado da prumada, mas a coluna cai no TOPO dela (js/hidbarrilete.js recolherTocos) */
      var topoDeEspera = {}; outros.forEach(function (t) { if (t.op === "trecho" && t.ambParte === "espera_agua" && t.p1 && t.p2) { var pT = t.continua === "p1" ? t.p2 : t.p1; topoDeEspera[r4(pT.x) + "|" + r4(pT.y) + "|" + r4(pT.z)] = 1; } });
      outros = outros.concat(outros.filter(function (t) {
        if (t.sistema !== "agua_fria" || !t.p1 || !t.p2 || Math.abs(t.p1.x - t.p2.x) + Math.abs(t.p1.z - t.p2.z) >= 1e-3) return false;   // hid:ok tolerância de desenho / DN de reserva (geometria, não norma)
        var pA = t.p1.y >= t.p2.y ? t.p1 : t.p2; return !!t.continua || !!topoDeEspera[r4(pA.x) + "|" + r4(pA.y) + "|" + r4(pA.z)];
      }).map(function (t) {
        var top = t.p1.y >= t.p2.y ? t.p1 : t.p2, yTeto = piso + Math.max(geo(par, "peDireito"), geo(par, "alturaSaidaVentilacao"));   /* até onde a ventilação sobe: a coluna vem do barrilete, acima do forro */
        /* a coluna que vai descer ali tem o DN mínimo de coluna do barrilete (DN 50), não o DN 25 da espera: o obstáculo é do tamanho dela */
        var HBc = dep("HidBarrilete", "./hidbarrilete.js"), dnCol = Math.max(num(t.dn, 0), num(HBc && HBc.GEO_BAR && HBc.GEO_BAR.dnMinColuna, 0));
        return { op: "trecho", id: String(t.id) + ":prumada-coluna", sistema: "agua_fria", dn: dnCol, p1: { x: top.x, y: top.y, z: top.z }, p2: { x: top.x, y: yTeto, z: top.z }, virtual: true };
      }).filter(function (v) { return v.p2.y > v.p1.y + EPS; }));
      /* ⚠ A SAÍDA E A ENTRADA DA CAIXA D'ÁGUA (27/12/2026, área gourmet): a ventilação subia bem na frente do furo de saída, o barrilete não tinha por onde sair e NENHUM ponto recebia
         água. O lugar da tomada (o toco com o registro e a descida até o forro) e o da boia entram como água, antes de escolher por onde a ventilação sobe */
      try {
        var HBs = dep("HidBarrilete", "./hidbarrilete.js"), dnS = num(HBs.GEO_BAR.dnMinColuna, 50);
        /* ⚠ só no pavimento logo ABAIXO da caixa: no prédio a reserva descia do reservatório até o teto do 1º andar, por dentro do shaft, e a ventilação de todos os andares
           ficava sem nenhum caminho livre (escolhia atravessar a prumada de água) */
        var HTr = dep("HidTracoInv", "./hidtracoinv.js"), pisosR = HTr && HTr.pisos ? arr(HTr.pisos(estado)) : [];
        var pisoSob = function (y) { return pisosR.filter(function (q) { return q < y - geo(par, "peDireito") / 2; }).reduce(function (a, q) { return Math.max(a, q); }, piso); };   // hid:ok meio pé-direito: pavimento abaixo da caixa
        /* com a coluna de água já no modelo (prédio), o barrilete chega no TOPO dela: abaixo disso não desce tubo nenhum da caixa */
        var topoCol = arr(estado.instalacoes && estado.instalacoes.trechos).reduce(function (a, t) {
          return t.sistema === "agua_fria" && t.p1 && t.p2 && String(t.id).indexOf(ambId + "-") !== 0 && d2(t.p1, t.p2) <= 0.01 && Math.abs(t.p1.y - t.p2.y) > geo(par, "peDireito") ? Math.max(a, t.p1.y, t.p2.y) : a;   // hid:ok 1 cm: tubo em pé (RAIO_VERT só ganha valor mais abaixo nesta função)
        }, piso);
        HBs.caixas(estado, e.avaliarFam).forEach(function (cx) {
          [cx.S, cx.E].forEach(function (k, i) {
            if (!k) return; var ux = k.x - cx.c.x, uz = k.z - cx.c.z, Lu = Math.sqrt(ux * ux + uz * uz); if (Lu < EPS) return;
            var A = { x: r4(k.x + ux / Lu * HBs.GEO_BAR.tocoSaida), y: k.y, z: r4(k.z + uz / Lu * HBs.GEO_BAR.tocoSaida) };
            outros.push({ op: "trecho", id: cx.id + ":reserva-" + i, sistema: "agua_fria", dn: dnS, virtual: true, p1: { x: k.x, y: k.y, z: k.z }, p2: A });
            outros.push({ op: "trecho", id: cx.id + ":reserva-v" + i, sistema: "agua_fria", dn: dnS, virtual: true, p1: { x: A.x, y: Math.min(k.y - EPS, r4(Math.max(pisoSob(k.y) + geo(par, "peDireito"), topoCol))), z: A.z }, p2: { x: A.x, y: r4(Math.max(k.y, num(cx.yt, k.y)) + HBs.GEO_BAR.ventAcima), z: A.z } });
          });
        });
      } catch (eCx) { /* sem o motor do barrilete: a conferência do barrilete avisa */ }
      var mat = "pvc_esgoto", pr = ambId + "-ve-", nV = 0;
      /* a ALTURA DE SAÍDA da ventilação (projeto, editável no painel do kit): onde fica o terminal */
      var hSaida = geo(par, "alturaSaidaVentilacao"), ySaida = r4(piso + hSaida);
      /* ⚠ 27/12/2026: com a cobertura no modelo mais alta que a altura de saída, o tubo já sobe até passar dela (NBR 8160 4.3.6). Antes o cartão só mandava aumentar a altura, e um
         segundo ventilador DN 100 nascia na fachada para cumprir o que este podia cumprir. Só na casa térrea: no sobrado o tubo do térreo atravessaria o andar de cima */
      if (terreo && !destinos.ventilacao) { var HTv = dep("HidTracoInv", "./hidtracoinv.js"), tpS = topoVentilacao(estado, piso, tetoA, NR); if (!tpS.pend && tpS.y > ySaida + EPS && HTv && HTv.pisos && HTv.pisos(estado).length <= 1) { ySaida = r4(tpS.y); hSaida = r4(ySaida - piso); } }
      /* ⚠ SOBRADO (27/12/2026): a ventilação do térreo parava 3,50 m acima do piso, com o terminal DENTRO do quarto de cima. Com outro pavimento no modelo ela sobe até passar do topo da
         obra e só por parede que continua no andar de cima (a de fora quase sempre continua); onde não há piso em cima (só cobertura) o lugar é livre. Sem nenhuma parede assim, o aviso diz */
      var andaresCima = [];
      if (terreo && !destinos.ventilacao) { var HTs = dep("HidTracoInv", "./hidtracoinv.js"), tpA = topoVentilacao(estado, piso, tetoA, NR); if (HTs && HTs.pisos && !tpA.continua && tpA.y > ySaida + EPS) { andaresCima = HTs.pisos(estado).filter(function (y) { return y > piso + geo(par, "peDireito") / 2; }).map(function (y) { return { y: y, paredes: noPavimento(obstTodos, y, par).paredes }; }); if (andaresCima.length) { ySaida = r4(tpA.y); hSaida = r4(ySaida - piso); } } }   // hid:ok meio pé-direito: outro pavimento
      /* a caixa d'água sobre o banheiro: a subida para o telhado não atravessa o reservatório nem os tubos dele (3 cm livres) */
      var reservAlto = arr(B.volumesFamilias(estado, avaliarFam)).filter(function (v) { return /caixa-dagua|reservatorio/.test(String(v.famId)) && v.y1 > piso + geo(par, "peDireito") / 2; });   // hid:ok acima da meia altura do cômodo
      function furaReservatorio(segsX, r) { return reservAlto.some(function (v) { return segsX.some(function (sg) { return d2(sg.a, sg.b) <= RAIO_VERT && Math.max(sg.a.y, sg.b.y) > v.y0 && Math.min(sg.a.y, sg.b.y) < v.y1 && dentroRet(v, sg.a, r + 0.03); }); }); }   // hid:ok 3 cm livres de montagem
      /* perf 30/12/2026: o contorno do andar de cima e a resposta de cada ponto são os mesmos em todas as tentativas */
      var _solto = {}, _contorno = null;
      function soltoEmCima(q, r) {
        var kS = q.x + "," + q.z + "," + r; if (kS in _solto) return _solto[kS];
        _contorno = _contorno || andaresCima.map(function (A) {
          var c = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
          A.paredes.forEach(function (w) { var h = num(w.espessura, 0) / 2; [w.p1, w.p2].forEach(function (p) { c.x0 = Math.min(c.x0, p.x - h); c.x1 = Math.max(c.x1, p.x + h); c.z0 = Math.min(c.z0, p.z - h); c.z1 = Math.max(c.z1, p.z + h); }); });
          return c;
        });
        return (_solto[kS] = andaresCima.some(function (A, iA) {
          var c = _contorno[iA]; if (!A.paredes.length || A.paredes.some(function (w) { return distSeg(q, w.p1, w.p2) + r <= num(w.espessura, 0) / 2 + EPS; })) return false;
          return q.x > c.x0 - r && q.x < c.x1 + r && q.z > c.z0 - r && q.z < c.z1 + r;   /* fora do contorno do andar de cima: ali é só cobertura */
        }));
      }
      /* FRENTE H3 (20/10/2026): o esgoto que JÁ está no modelo (o tubo de queda do shaft) também é obstáculo — o deitado passava a 0,3 cm
         do TQ entre ele e a coluna de ventilação. O esgoto do próprio ambiente (refeito agora) fica de fora */
      var esExist = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema === "esgoto" && String(t.id).indexOf(ambId + "-") !== 0 && !trJL[String(t.id)]; });
      /* 21/10/2026: a subida que cruza ELA MESMA (dois trechos não vizinhos mais perto que o diâmetro + a folga) ou que passa pelo cilindro
         de captura de uma caixa sifonada/ralo (o tubo de ventilação "terminando" na caixa) também bate — sem isto a escolha que pondera o
         encaixe caía nessas posições (auditor: cozinha de 2 pias e a casa) */
      var cachePcs = { n: -1, v: null };   /* as caixas sifonadas/ralos do ambiente (só mudam quando entra peça nova) */
      function bateProprio(segs, r) {
        for (var i = 0; i < segs.length; i++) for (var j = i + 2; j < segs.length; j++) if (H._int.segSeg3(segs[i].a, segs[i].b, segs[j].a, segs[j].b) - 2 * r < geo(par, "folga") - EPS) return true;
        var pcs = cachePcs.n === novas.length && cachePcs.v ? cachePcs.v : (cachePcs.n = novas.length, cachePcs.v = novas.filter(function (o) { return o.op === "peca" && /^(caixa_sifonada|ralo_)/.test(String(o.peca)); }).concat(arr(estado.instalacoes && estado.instalacoes.pecas).filter(function (k) { return /^(caixa_sifonada|ralo_)/.test(String(k.peca)); })));
        return pcs.some(function (k) { var Pk = B.PECAS[k.peca] || {}, R0 = num(Pk.captura, 0) + r, y0 = num(k.y, 0) - num(Pk.prof, 0), y1 = num(k.y, 0); return segs.some(function (sg) { return H._int.segSeg3(sg.a, sg.b, { x: k.x, y: Math.min(Math.max(sg.a.y, y0), y1), z: k.z }, { x: k.x, y: Math.min(Math.max(sg.b.y, y0), y1), z: k.z }) < R0 && Math.min(sg.a.y, sg.b.y) <= y1 && Math.max(sg.a.y, sg.b.y) >= y0; }); });
      }
      /* ⚠ N23 (23/10/2026, auditor COZ-2PIAS): a ventilação de UM desconector não corre (deitado/desvio na parede) por cima do lugar
         onde OUTRO desconector do ambiente vai precisar subir o ramal de ventilação PRÓPRIO dele (o que está longe da tomada escolhida:
         c.dists com ok falso). Na cozinha de 2 pias, com o ramal aprofundado para o tê encaixar, o desvio da 1ª pia corria 1,35 m na
         parede por cima da 2ª; a subida da 2ª, depois, só tinha caminho ATRAVESSANDO esse deitado (−4 cm entre geratrizes) e colada
         na água fria. Conta como colisão na escolha e o desvio que cai em cima dele é recusado. */
      /* quanto a ventilação corre SOLTA, deitada acima do piso e fora da espessura de qualquer parede */
      function soltoNoAr(segsX) {
        return segsX.reduce(function (acum, sg) {
          var L = d2(sg.a, sg.b); if (!(L > EPS) || Math.min(sg.a.y, sg.b.y) <= piso + EPS) return acum;
          /* cinco pontos do trecho: o eixo dentro da espessura de uma parede */
          var fora = 0; [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (f) { var q = { x: sg.a.x + (sg.b.x - sg.a.x) * f, z: sg.a.z + (sg.b.z - sg.a.z) * f }; if (!paredes.some(function (w) { return distSeg(q, w.p1, w.p2) <= num(w.espessura, 0) / 2 + EPS; })) fora++; });
          return acum + L * fora / 5;
        }, 0);
      }
      function bloqueia(segsX, r, c) {
        var outrosD = desc.filter(function (q) { return q.pt && c && q.ref !== c.ref && arr(c.dists).some(function (d) { return d.ref === q.ref && !d.ok; }); });
        if (!outrosD.length) return false;
        var cor = geo(par, "corredorDesconector"), fo = geo(par, "folga");
        return segsX.some(function (sg) {
          var L = d2(sg.a, sg.b); if (!(L > EPS) || Math.abs(sg.a.y - sg.b.y) > L) return false;   /* só o que CORRE (o vertical sobe no lugar dele) */
          var ux = (sg.b.x - sg.a.x) / L, uz = (sg.b.z - sg.a.z) / L;
          return outrosD.some(function (q) {
            var dx = q.pt.x - sg.a.x, dz = q.pt.z - sg.a.z, tq = dx * ux + dz * uz, nq = Math.abs(-dx * uz + dz * ux), m = r * 2 + fo;
            return tq > -m && tq < L + m && nq <= cor;
          });
        });
      }
      /* N23 (23/10/2026): a colisão FÍSICA (geratrizes a menos da folga de montagem, qualquer sistema) pesa mais que a falta só do
         AFASTAMENTO de 10 cm da água fria (critério de projeto) e que o encaixe das peças: na cozinha de 2 pias a subida a 9,8 cm da
         prumada de água perdia para a que ATRAVESSAVA a descida da pia (as duas contavam "bate" igual e o encaixe desempatava) */
      /* colisão física com tubo de outro sistema (água, gás, piscina): a distância entre os eixos menor que a soma dos raios */
      /* CRITÉRIO DE PROJETISTA: a ventilação não passa no vão, na verga nem na contraverga de porta ou janela (js/hidcriterios.js caixasAbertura). Vale para todo caminho de subida */
      function cortaAbertura(sg, rr) {
        var Hc = dep("HidCriterios", "./hidcriterios.js"); if (!Hc || !Hc.caixasAbertura) return false;
        return arr(obst.aberturas).some(function (a) { return Hc.caixasAbertura(a, par).some(function (z) { return sg.some(function (s) { return !!Hc._int.recorte(z.caixa, s.a, s.b, rr, rr); }); }); });
      }
      function atravessaOutro(segs, r) { return outros.some(function (t2) { if (t2.sistema === "ventilacao" || t2.sistema === "esgoto" || !t2.p1 || !t2.p2) return false; return segs.some(function (sg) { return H._int.segSeg3(sg.a, sg.b, t2.p1, t2.p2) < r + raio(num(t2.dn, 0)) - EPS; }); }); }
      function bateDuro(segs, r, exceto, tomada) { var a0 = par.afastamento; par.afastamento = geo(par, "folga"); try { return bateEm(segs, r, exceto, tomada); } finally { if (a0 === undefined) delete par.afastamento; else par.afastamento = a0; } }
      /* perf 15/11/2026: a folga mínima entre os eixos dos dois segmentos nunca é menor que a distância entre as caixas envolventes — se ela já passa do limite, a conta exata (segSeg3) dá "não bate" */
      function longeCaixa(a, b, p, q, lim) {
        return (Math.min(a.x, b.x) - Math.max(p.x, q.x) > lim) || (Math.min(p.x, q.x) - Math.max(a.x, b.x) > lim) ||
          (Math.min(a.z, b.z) - Math.max(p.z, q.z) > lim) || (Math.min(p.z, q.z) - Math.max(a.z, b.z) > lim) ||
          (Math.min(a.y, b.y) - Math.max(p.y, q.y) > lim) || (Math.min(p.y, q.y) - Math.max(a.y, b.y) > lim);
      }
      /* perf 15/11/2026: o resultado de UM segmento contra todos os tubos só depende do segmento e do contexto (raio, afastamento/folga, exceções, tomada, tubos existentes):
         os candidatos da subida repetem os mesmos segmentos (o trecho do tê, o deitado, a ligação até a coluna) dezenas de milhares de vezes. Memória por chamada de ventilar(). */
      var _bateMemo = {}, _bateN = 0, _ctxUlt = null, _cruzaK = "";
      function bateSegUm(sg, i, r, exceto, tomada, memo, afastB, folgaB) {
        var k = (tomada || i > 0 ? 1 : 0) + "#" + sg.a.x + "," + sg.a.y + "," + sg.a.z + "," + sg.b.x + "," + sg.b.y + "," + sg.b.z;
        var h = memo[k]; if (h !== undefined) return h;
        var sx0 = Math.min(sg.a.x, sg.b.x), sx1 = Math.max(sg.a.x, sg.b.x), sy0 = Math.min(sg.a.y, sg.b.y), sy1 = Math.max(sg.a.y, sg.b.y), sz0 = Math.min(sg.a.z, sg.b.z), sz1 = Math.max(sg.a.z, sg.b.z);
        function fora(t, lim) { var p = t.p1, q = t.p2; return (sx0 - Math.max(p.x, q.x) > lim) || (Math.min(p.x, q.x) - sx1 > lim) || (sz0 - Math.max(p.z, q.z) > lim) || (Math.min(p.z, q.z) - sz1 > lim) || (sy0 - Math.max(p.y, q.y) > lim) || (Math.min(p.y, q.y) - sy1 > lim); }
        var res = false, j, lista1 = _lista1(), limMax = Math.max(afastB, folgaB) + r + 0.3, g1 = limMax <= GRADE_LIM ? _grade(1, lista1) : null, g2 = limMax <= GRADE_LIM ? _grade(2, trs) : null;
        var ix1 = g1 ? _acha(g1, sx0 - limMax, sx1 + limMax, sz0 - limMax, sz1 + limMax) : null, ix2 = g2 ? _acha(g2, sx0 - limMax, sx1 + limMax, sz0 - limMax, sz1 + limMax) : null;
        for (var jj = 0, n1 = ix1 ? ix1.length : lista1.length; jj < n1 && !res; jj++) {
          j = ix1 ? ix1[jj] : jj;
          var t = lista1[j], rtB = raio(num(t.dn, 0)), thrB = (t.sistema === "agua_fria" ? afastB : folgaB) - EPS, limB = thrB + r + rtB + 1e-9;
          if (fora(t, limB)) continue;
          /* FRENTE H3 (20/10/2026): a COLUNA de destino só é isenta no trecho que CHEGA nela (a junção); antes era isenta em todos e o
             deitado sob o piso passava rente à coluna de ventilação (folga −2,1 cm), e o último trecho parava a 3 cm do eixo dela */
          var exc = exceto && exceto.some(function (x) { return x === t || (x && x.id != null && x.id === t.id); });
          /* o trecho que entra na coluna: a junção. ⚠ FRENTE H4 (21/10/2026): só o que CHEGA de fora dela — o vertical do desvio que
             subia NO EIXO da coluna (a ventilação da 2ª pia/tanque) também "terminava nela" em planta e corria 1,6 m dentro dela */
          if (exc && d2(sg.b, t.p1) <= B.TOL && d2(sg.a, t.p1) > rtB + r - EPS) continue;
          if (exc && (d3(sg.b, t.p1) <= B.TOL || d3(sg.b, t.p2) <= B.TOL) && sg.b.y <= Math.min(t.p1.y, t.p2.y) + rtB + 0.2 + EPS) continue;   // hid:ok a subida que acaba no pé da coluna: o nó dela e o desvio de 45° que chega ali (20 cm)
          if (H._int.segSeg3(sg.a, sg.b, t.p1, t.p2) - r - rtB < thrB) res = true;
        }
        for (var jj2 = 0, n2 = ix2 ? ix2.length : trs.length; jj2 < n2 && !res; jj2++) {
          j = ix2 ? ix2[jj2] : jj2;
          var t2 = trs[j];
          if (tomada && (t2.id === tomada.trecho || (tomada.col && tomada.col[t2.id]))) continue;
          if (!tomada && i === 0) continue;   /* sem tomada o 1º segmento (o do tê) fica de fora */
          var rtC = raio(num(t2.dn, 0)), thrC = folgaB - EPS, limC = thrC + r + rtC + 1e-9;
          if (fora(t2, limC)) continue;
          /* a ZONA DO TÊ: o começo do trecho que sai de cima da tomada fica sobre as conexões do ramal — conta a partir dali */
          var a = sg.a;
          if (tomada && d2(sg.a, tomada.P) <= EPS) { var Ls = d3(sg.a, sg.b); if (Ls <= tomada.zona + EPS) continue; var f = tomada.zona / Ls; a = { x: sg.a.x + (sg.b.x - sg.a.x) * f, y: sg.a.y + (sg.b.y - sg.a.y) * f, z: sg.a.z + (sg.b.z - sg.a.z) * f }; }
          if (H._int.segSeg3(a, sg.b, t2.p1, t2.p2) - r - rtC < thrC) res = true;
        }
        if (++_bateN > 400000) { _bateMemo = {}; _bateN = 0; }
        memo[k] = res; return res;
      }
      /* grade em planta (células de 0,5 m): só os tubos perto da caixa do segmento são conferidos (a lista inteira era varrida a cada segmento) */
      var GRADE_LIM = 0.45, GRADE_C = 0.5, _grades = {};
      function _grade(qual, lista) {
        var g = _grades[qual], n = lista.length;
        if (g && g.n === n && g.lista === lista) return g;
        g = { n: n, lista: lista, cel: {}, sel: {}, carimbo: 0, marca: new Array(n) };
        for (var i = 0; i < n; i++) {
          var t = lista[i], p = t.p1, q = t.p2; if (!p || !q) { (g.cel.solto = g.cel.solto || []).push(i); continue; }
          var ax = Math.floor((Math.min(p.x, q.x) - GRADE_LIM) / GRADE_C), bx = Math.floor((Math.max(p.x, q.x) + GRADE_LIM) / GRADE_C), az = Math.floor((Math.min(p.z, q.z) - GRADE_LIM) / GRADE_C), bz = Math.floor((Math.max(p.z, q.z) + GRADE_LIM) / GRADE_C);
          for (var x = ax; x <= bx; x++) for (var z = az; z <= bz; z++) { var k = x + "," + z; (g.cel[k] = g.cel[k] || []).push(i); }
        }
        _grades[qual] = g; return g;
      }
      function _acha(g, x0, x1, z0, z1) {
        var out = [], c = ++g.carimbo, ax = Math.floor(x0 / GRADE_C), bx = Math.floor(x1 / GRADE_C), az = Math.floor(z0 / GRADE_C), bz = Math.floor(z1 / GRADE_C), i, l;
        if (g.cel.solto) for (i = 0; i < g.cel.solto.length; i++) { out.push(g.cel.solto[i]); g.marca[g.cel.solto[i]] = c; }
        for (var x = ax; x <= bx; x++) for (var z = az; z <= bz; z++) { l = g.cel[x + "," + z]; if (l) for (i = 0; i < l.length; i++) if (g.marca[l[i]] !== c) { g.marca[l[i]] = c; out.push(l[i]); } }
        return out;
      }
      var _l1 = null, _l1n = -1;
      function _lista1() { var n = novas.length; if (!_l1 || _l1n !== n) { _l1 = outros.concat(esExist).concat(novas.filter(function (o) { return o.op === "trecho" && o.sistema === "ventilacao"; })); _l1n = n; } return _l1; }
      function bateEm(segs, r, exceto, tomada) {
        var afastB = geo(par, "afastamento"), folgaB = geo(par, "folga"), i, ca = _ctxUlt;
        if (ca && ca.r === r && ca.exceto === exceto && ca.tomada === tomada && ca.a === afastB && ca.f === folgaB && ca.nv === novas.length && ca.tr === trs.length && ca.ou === outros.length && ca.es === esExist.length && ca.exLen === (exceto ? exceto.length : 0) && ca.cz === _cruzaK && ca.m === _bateMemo[ca.k]) {
          for (i = 0; i < segs.length; i++) if (bateSegUm(segs[i], i, r, exceto, tomada, ca.m, afastB, folgaB)) return true;
          return false;
        }
        /* a chave do contexto: tudo o que, fora o segmento, muda a resposta */
        var exK = "";
        if (exceto) { for (i = 0; i < exceto.length; i++) { var x = exceto[i]; if (!x || x.id == null) { exK = null; break; } exK += x.id + ","; } }
        var toK = "";
        if (tomada) toK = tomada.trecho + "|" + tomada.P.x + "," + tomada.P.y + "," + tomada.P.z + "|" + tomada.zona + "|" + (tomada.col ? Object.keys(tomada.col).join(",") : "");
        if (exK === null) {   /* exceção sem id: sem memória (a conta direta) */
          var salva = _bateMemo; _bateMemo = {}; _bateN = 0;
          try { var mSem = {}; for (i = 0; i < segs.length; i++) if (bateSegUm(segs[i], i, r, exceto, tomada, mSem, afastB, folgaB)) return true; return false; } finally { _bateMemo = salva; }
        }
        var ctxK = r + "|" + afastB + "|" + folgaB + "|" + exK + "|" + toK + "|" + novas.length + "|" + trs.length + "|" + outros.length + "|" + esExist.length + _cruzaK;
        var memo = _bateMemo[ctxK] || (_bateMemo[ctxK] = {});
        _ctxUlt = { r: r, exceto: exceto, tomada: tomada, a: afastB, f: folgaB, nv: novas.length, tr: trs.length, ou: outros.length, es: esExist.length, exLen: exceto ? exceto.length : 0, cz: _cruzaK, k: ctxK, m: memo };
        for (i = 0; i < segs.length; i++) if (bateSegUm(segs[i], i, r, exceto, tomada, memo, afastB, folgaB)) return true;
        return false;
      }
      /* a subida: do ponto no ramal (sob o piso) sobe o tê ACIMA DO EIXO, corre com aclive até o EIXO da parede mais perto e
         sobe embutida. ⚠ Antes ia à face da parede (embutir 5 cm) e, sem parede perto, o DN 100 ficava solto no cômodo */
      var _pmCache = {};   /* perf 15/11/2026: conta pura (mesmo r e rCol = mesma perna); era refeita (geometria 3D do nó) no laço mais interno da subida */
      function pernaMinima(r, rCol) {
        var kPm = r + "|" + (rCol || 0); if (_pmCache.hasOwnProperty(kPm)) return _pmCache[kPm];
        return (_pmCache[kPm] = pernaMinima0(r, rCol));
      }
      function pernaMinima0(r, rCol) {
        var HGp = dep("HidGeo", "./biminstgeo.js"); if (!HGp || !HGp.facesNo) return null;
        var dn = Math.round(r * 2000), dnF = rCol ? Math.max(dn, Math.round(rCol * 2000)) : dn;   // hid:ok DN em mm
        var a = HGp.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dn }, [{ d: [0, -1, 0], chega: true, dn: dn }, { d: [1, 0, 0], chega: false, dn: dn }])[1], b = HGp.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dnF }, [{ d: [-1, 0, 0], chega: true, dn: dnF }, { d: [0, 1, 0], chega: false, dn: dnF }])[0];
        if (a == null || b == null) return null;
        var cL = null; try { cL = HGp.cotasConexao("pvc_esgoto", "luva", dn); } catch (e) { cL = null; }
        return a + b + 2 * (cL ? (cL.pb2 || cL.pb || 0) / 1000 : 0);
      }
      function subida(c, r, yAte, alvo, rColuna) {
        var best = null, soLivre = null, passoDes = null, passoP = geo(par, "passoParede"), nP = Math.round(geo(par, "deslizeParede") / passoP), nPmax = nP * 2;
        /* ⚠ o tê fica ACIMA DO EIXO do ramal (4.3.16 b 1): a derivação sobe o que o enchimento sob o piso deixa — o ideal é o
           tubo da ventilação inteiro acima do ramal; o mínimo, o eixo dela na geratriz de cima do ramal */
        var hIdeal = raio(c.dnEs) + r + geo(par, "folga"), hMin = raio(c.dnEs);
        /* ⚠ 2ª PRIORIDADE de 21/10/2026 (print do Rogério): o JOELHO que vem depois do tê não pode ficar mais perto do centro do tê do que
           a face da derivação + a face do joelho (as peças MEDIDAS, js/biminstgeo.js alcanceDerivacao) — com 8 cm de subida o joelho
           entrava no tê e a ponta da ventilação não entrava em bolsa nenhuma. O tê sobe isso; na junção 45° o comprimento no eixo da
           derivação (subida × √2). Sem o perfil medido: como antes */
        var HGg = dep("HidGeo", "./biminstgeo.js"), dnV0 = r * 2 * 1000;
        /* A DERIVAÇÃO DE REDUÇÃO É JUNÇÃO (30/11/2026; regra do Rogério de 17/11/2026, js/biminst.js: "tê de redução proibido no esgoto" — a derivação de DN menor que a
           linha é a JUNÇÃO DE REDUÇÃO 45° do catálogo): a ventilação DN 50 que sai do ramal DN 75/100 nasce numa junção, não num tê. O planejador contava o TÊ (face 9,5 cm)
           e a rede montava a junção (13,1 cm): na CASA-COMPLETA a subida de 17 cm "cabia" aqui e o auditor reprovava (VENT_CONEXOES_SOBREPOSTAS, 20,2 cm). Com a redução, o
           caminho é o da peça real — junção 45° + joelho 45° de volta ao deitado — e o encaixe mede as faces da junção. A ROTA fica a de sempre (a subida no lugar do tê; trocar pelo caminho da junção 45° movia a coluna e a ventilação
           DN 40 do mictório corria 1,85 m aparente): só a ALTURA e o encaixe passam a contar a peça real — o que faltar, o aprofundar do ramal resolve */
        var BIr = BI(), reduzJ = num(c.dnEs, 0) > dnV0 + 0.5 && !!(BIr && BIr.conexaoNoCatalogo && BIr.conexaoNoCatalogo("pvc_esgoto", "juncao_reducao", String(num(c.dnEs, 0)) + "x" + String(Math.round(dnV0))));   // hid:ok meio mm: DN diferente
        var hGeoTe = HGg && HGg.facesNo ? (function () { var a = HGg.facesNo({ tipo: reduzJ ? "juncao" : "te", material: "pvc_esgoto", dn: c.dnEs }, [{ d: [1, 0, 0], passante: true, dn: c.dnEs }, { d: [0, 1, 0], chega: false, dn: dnV0 }])[1], b = HGg.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dnV0 }, [{ d: [0, -1, 0], chega: true, dn: dnV0 }, { d: [1, 0, 0], chega: false, dn: dnV0 }])[0]; return a != null && b != null ? a + b : null; })() : null;
        /* o ENCAIXE de cada trecho da subida entre as duas conexões dele (as peças medidas): face da peça do começo + face da do fim
           ≤ comprimento — o tê/junção do ramal (derivação), os joelhos (o tubo que chega entra na perna de bolsa; o que sai, na de luva;
           a tangência do ângulo real) e o tê da coluna de ventilação no fim. Devolve o quanto falta (m) no pior trecho (0 = encaixa) */
        var memoFaces = {}, ondeE = { i: 0 }, dnProxV = HRcomercial("ventilacao", dnV0 + 1);
        /* o passo mínimo do DESVIO na parede: o joelho do tubo + o do DN seguinte (a coluna pode subir maior) */
        var LJdes = HGg && HGg.facesNo && dnProxV ? (function () { var a = HGg.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dnV0 }, [{ d: [0, -1, 0], chega: true, dn: dnV0 }, { d: [1, 0, 0], chega: false, dn: dnV0 }])[1], b = HGg.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dnProxV }, [{ d: [-1, 0, 0], chega: true, dn: dnProxV }, { d: [0, 1, 0], chega: false, dn: dnProxV }])[0]; return a != null && b != null ? a + b + MARGEM_ENCAIXE : null; })() : null;
        /* a perna da JUNÇÃO 45° no plano dela: o joelho 45° que volta ao horizontal + o joelho 90° que vira para a parede */
        var LJ45 = HGg && HGg.facesNo ? (function () { var a = HGg.facesNo({ tipo: "joelho45", material: "pvc_esgoto", dn: dnV0 }, [{ d: [Math.SQRT1_2, -Math.SQRT1_2, 0], chega: true, dn: dnV0 }, { d: [-1, 0, 0], chega: false, dn: dnV0 }])[1], b = HGg.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dnV0 }, [{ d: [1, 0, 0], chega: true, dn: dnV0 }, { d: [0, 0, 1], chega: false, dn: dnV0 }])[0]; return a != null && b != null ? a + b + MARGEM_ENCAIXE : null; })() : null;
        /* a subida mínima da JUNÇÃO 45° para a derivação + o joelho 45° encaixarem (m, na vertical: o comprimento no eixo ÷ √2) */
        var hJ45 = HGg && HGg.facesNo ? (function () { var s2 = Math.SQRT1_2, a = HGg.facesNo({ tipo: "juncao", material: "pvc_esgoto", dn: c.dnEs }, [{ d: [1, 0, 0], passante: true, dn: c.dnEs }, { d: [-s2, s2, 0], chega: false, dn: dnV0 }])[1], b = HGg.facesNo({ tipo: "joelho45", material: "pvc_esgoto", dn: dnV0 }, [{ d: [s2, -s2, 0], chega: true, dn: dnV0 }, { d: [-1, 0, 0], chega: false, dn: dnV0 }])[0]; return a != null && b != null ? (a + b) * s2 + MARGEM_ENCAIXE : null; })() : null;
        var LJ90 = HGg && HGg.facesNo ? (function () { var f = HGg.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: dnV0 }, [{ d: [0, -1, 0], chega: true, dn: dnV0 }, { d: [1, 0, 0], chega: false, dn: dnV0 }]); return f[0] != null && f[1] != null ? f[0] + f[1] + MARGEM_ENCAIXE : null; })() : null;   /* a perna mínima entre dois joelhos (m) */   /* ondeE.i: o trecho da subida onde falta mais (0 = o do tê/junção do ramal) */
        function facesM(cx, ramos) { var k = JSON.stringify([cx, ramos.map(function (q) { return [Math.round(q.d[0] * 1e3), Math.round(q.d[1] * 1e3), Math.round(q.d[2] * 1e3), q.chega, q.passante, q.dn]; })]); if (!memoFaces[k]) memoFaces[k] = HGg.facesNo(cx, ramos); return memoFaces[k]; }   // hid:ok 1e3 = chave da direção com 3 casas
        function encaixeFalta(sg, j45, dnFim) {
          if (!HGg || !HGg.facesNo) return 0;
          var L = [], D = [];
          sg.forEach(function (q) { var dx = q.b.x - q.a.x, dy = q.b.y - q.a.y, dz = q.b.z - q.a.z, Lq = Math.sqrt(dx * dx + dy * dy + dz * dz); if (Lq > EPS) { L.push(Lq); D.push([dx / Lq, dy / Lq, dz / Lq]); } });
          if (!L.length) return 0;
          function ang(i) { var a = D[i], b = D[i + 1], cs = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])); return Math.acos(cs) * 180 / Math.PI; }   // hid:ok radianos → graus
          var ANG_MIN = 1, ANG_45 = 67.5, fIni = [], fFim = [];   // hid:ok abaixo de 1° os trechos seguem retos (sem conexão); até 67,5° o joelho de 45°
          /* a peça do ramal (a MESMA conta do 3D: HidGeo.facesNo) — o ramal na horizontal pelo fluxo, a derivação na direção do 1º trecho */
          var fl = c.fluxo ? [c.fluxo.x, 0, c.fluxo.z] : [1, 0, 0];
          fIni[0] = facesM({ tipo: j45 || reduzJ ? "juncao" : "te", material: "pvc_esgoto", dn: c.dnEs }, [{ d: fl, passante: true, dn: c.dnEs }, { d: D[0], chega: false, dn: dnV0 }])[1];
          for (var i = 0; i + 1 < L.length; i++) {
            var g = ang(i); if (g <= ANG_MIN) { fFim[i] = 0; fIni[i + 1] = 0; continue; }
            /* o joelho antes do ÚLTIMO trecho sem coluna de destino (o terminal): o último trecho é a coluna, de DN que pode ser maior
               (Tabela 2) — o joelho é o dela (conta pelo DN seguinte: a casa tinha 10 cm entre o joelho DN 40 e o DN 50, 110 mm de peças) */
            var dnJ = !dnFim && i + 1 === L.length - 1 && dnProxV ? dnProxV : dnV0, fj0 = dnJ !== dnV0 ? facesM({ tipo: g <= ANG_45 ? "joelho45" : "joelho90", material: "pvc_esgoto", dn: dnJ }, [{ d: [-D[i][0], -D[i][1], -D[i][2]], chega: true, dn: dnJ }, { d: D[i + 1], chega: false, dn: dnJ }]) : null;
            var fj = facesM({ tipo: g <= ANG_45 ? "joelho45" : "joelho90", material: "pvc_esgoto", dn: dnV0 }, [{ d: [-D[i][0], -D[i][1], -D[i][2]], chega: true, dn: dnV0 }, { d: D[i + 1], chega: false, dn: dnV0 }]);
            if (fj0) fj = [Math.max(num(fj[0], 0), num(fj0[0], 0)), Math.max(num(fj[1], 0), num(fj0[1], 0))];
            fFim[i] = fj[0]; fIni[i + 1] = fj[1];
          }
          var k = L.length - 1;
          fFim[k] = dnFim ? facesM({ tipo: "te", material: "pvc_esgoto", dn: dnFim }, [{ d: [0, 1, 0], passante: true, dn: dnFim }, { d: [-D[k][0], -D[k][1], -D[k][2]], chega: true, dn: dnV0 }])[1] : 0;
          var pior = 0; ondeE.i = 0; ondeE.f0 = 0;
          for (var m = 0; m < L.length; m++) { var fm = num(fIni[m], 0) + num(fFim[m], 0) - L[m]; if (m === 0) ondeE.f0 = fm; if (fm > pior) { pior = fm; ondeE.i = m; } }
          return pior;
        }
        function varrer() { paredes.forEach(function (w) {
          if (num(w.espessura, 0) < 2 * r + EPS) return;   /* o tubo não cabe dentro da parede */
          /* o shaft do TQ automático sobe num lugar só: a coluna (cv) — o deitado vai da tomada até ela sob o piso */
          var q0 = w.shaftCv ? { x: w.shaftCv.x, z: w.shaftCv.z } : projParede(c.P, w, num(w.espessura, 0) / 2); if (!q0) return;   /* embutir = meia espessura → o EIXO da parede */
          /* a tomada já está SOB a parede (o ramal corre por baixo dela): sobe ali mesmo, sem trecho deitado. ⚠ Só com o tubo INTEIRO na espessura (08/11/2026, a ventilação do tanque da casa: a
             7,5 cm do eixo de uma parede de 15 cm ela subia na face, metade do tubo para fora, 4,3 m assim) */
          /* com aquecedor no modelo a água quente desce na camada funda (js/hidaqtraco.js R-AQ4), depois da ventilação: as camadas ficam para ela e a tomada segue a regra de antes, com pendência quando sobra fora da parede */
          var sobParede = arr(reservaAQ).length ? d2(c.P, q0) < geo(par, "margemNo") : d2(c.P, q0) + Math.max(r, num(rColuna, 0)) + (!CV && r >= raio(50) - EPS ? COBRE_MIN_V50 : 0) <= num(w.espessura, 0) / 2 + EPS;   /* A1: o DN 50 com a face coberta (3 mm; test-hid-esgoto-direto [3u]) */
          if (sobParede) q0 = { x: c.P.x, z: c.P.z };
          var dx = w.p2.x - w.p1.x, dz = w.p2.z - w.p1.z, Lw = Math.sqrt(dx * dx + dz * dz), u = { x: dx / Lw, z: dz / Lw };
          /* ⚠ o ponto na parede DESLIZA ao longo dela (em L): o ramal da bacia corre perpendicular à parede e a subida no
             mesmo eixo batia na prumada da válvula */
          /* ⚠ E O PRUMO DA COLUNA (27/12/2026, prédio com válvula): de 20 em 20 cm a subida parava a 3 cm do prumo e a chegada na coluna virava uma perna de 3 cm, que nenhuma peça comporta.
             O último passo (nP + 1) é o lugar exato em frente à coluna */
          var kCol = !w.shaftCv && alvo && alvo.col ? ((alvo.col.p1.x - q0.x) * u.x + (alvo.col.p1.z - q0.z) * u.z) / passoP : NaN;
          for (var k = -nP; k <= nP + 1; k++) {
            if (k > nP && !(Math.abs(kCol) <= nP)) continue;
            if (w.shaftCv && k !== 0 && !(w.emL && Math.abs(k) === 1)) continue;
            var kP = w.shaftCv ? 0 : k > nP ? kCol : k, q = { x: r4(q0.x + u.x * kP * passoP), z: r4(q0.z + u.z * kP * passoP) }, tq = (q.x - w.p1.x) * u.x + (q.z - w.p1.z) * u.z;
            if (tq < geo(par, "afastParede") || tq > Lw - geo(par, "afastParede")) continue;
            /* FRENTE H3 (20/10/2026): DUAS alturas do deitado sob o piso — a do tê no ideal (modoH 0) e a MAIS ALTA que o enchimento
               deixa (modoH 1, "por cima"): o deitado que cruza outro tubo de esgoto (o ramal DN 100 da bacia, no andar do prédio)
               passa por cima dele, sempre subindo; a escolha fica com a que não bate (a nota pesa a colisão) */
            for (var modoH = 0; modoH < 2; modoH++) {
            /* já sob a parede, deslizar é correr dentro dela, sem canto: afasta a subida do joelho do aparelho e da água fria */
            var canto = k === 0 || sobParede ? null : w.shaftCv ? (k > 0 ? { x: c.P.x, z: q.z } : { x: q.x, z: c.P.z }) : { x: r4(c.P.x + (q.x - q0.x)), z: r4(c.P.z + (q.z - q0.z)) };
            var L1 = canto ? d2(c.P, canto) : 0, L2 = d2(canto || c.P, q), Lh = L1 + L2;
            /* PRIORIDADE 21/10/2026 (encaixe): a perna do L mais curta que os dois joelhos dela (a luva de um + a bolsa do outro, as
               peças medidas) não se monta — no andar do prédio saíam 10 cm entre dois joelhos DN 50 (164 mm de peças). Essa posição sai
               da escolha (fica o deslize maior ou a subida sem canto; reto em diagonal passava rente ao esgoto do tanque) */
            if (canto && LJ90 != null && (L1 < LJ90 || L2 < LJ90)) continue;
            var hTopo = piso - geo(par, "cobrimento") - r - Lh * ac - c.P.y;   /* o mais alto que o deitado vai, com o aclive, sob o piso */
            /* só no ANDAR (rebaixo com o esgoto descido pela reserva): no térreo o desvio dentro da parede segue sendo a escolha */
            if (modoH === 1 && (terreo || !(Lh > EPS && hTopo > hIdeal + EPS))) continue;
            /* subindo direto (a tomada já sob a parede) não há trecho deitado: o tê sobe dentro da parede */
            var hTe = Lh <= EPS ? hIdeal : (modoH === 1 ? hTopo : Math.min(hIdeal, hTopo)), acT = ac;
            /* o tê vertical sobe o que as peças medidas pedem (a face da derivação + a do joelho), quando o enchimento sob o piso deixa;
               se não deixa, a escolha fica como antes e o encaixe pesa (e vira pendência quando nenhuma posição encaixa) */
            if (Lh > EPS && hGeoTe != null && hTe >= hIdeal - EPS && hTe < hGeoTe + MARGEM_ENCAIXE && hGeoTe + MARGEM_ENCAIXE <= hTopo + EPS) hTe = hGeoTe + MARGEM_ENCAIXE;
            /* o tê não sobe o ideal: ligação em ângulo menor (junção 45°) e o trecho inicial no aclive dela (4.3.16 b 2) */
            var semIni = false;
            if (Lh > EPS && hTe < hIdeal - EPS) {
              var hTe2 = Math.min(hIdeal, piso - geo(par, "cobrimento") - r - Lh * acIni - c.P.y);
              /* ⚠ não coube com o aclive da 4.3.16 b 2 (o rebaixo do andar, test-hid-predio): fica o aclive mínimo, com AVISO — melhor
                 que o ambiente sem ventilação; a escolha prefere a posição em que o aclive da tabela cabe */
              if (hTe2 >= hMin - EPS) { acT = acIni; hTe = hTe2; } else semIni = acIni > ac + EPS;
            }
            if (hTe < hMin - EPS) continue;   /* o trecho deitado sob o piso precisa caber no enchimento, com o tê acima do eixo */
            var T = { x: c.P.x, y: chao4(c.P.y + hTe), z: c.P.z }, j45 = false, T2 = null;
            /* 21/10/2026: na junção 45° o JOELHO 45° volta ao horizontal no MESMO plano da derivação (ao longo do ramal) e o deitado corre
               Lc até o próximo joelho — as faces medidas das duas peças; antes o deitado virava direto no fim da derivação (~90°) e o joelho
               entrava na junção */
            var Lc = 0;
            /* FRENTE H1 (20/10/2026, revisão): em ÂNGULO MENOR a peça é a JUNÇÃO 45° — a derivação sai a 45° ao longo do ramal, para
               montante (o braço da junção a favor do fluxo), subindo o hTe; o deitado começa no fim dela. Antes a tomada dizia
               "juncao45" e o modelo desenhava a subida vertical (o 3D e o orçamento contavam o tê): memorial × modelo divergiam */
            /* PRIORIDADE 21/10/2026 (encaixe): no ANDAR, o tê + o joelho que não cabem no rebaixo (o esgoto não pode descer: a laje) vão
               para a JUNÇÃO 45° + joelho 45° (4.3.16 b 2), subindo o que essas peças pedem — nunca peças sobrepostas no 3D. No térreo o
               ligar aprofunda o esgoto e o tê encaixa */
            var forca45 = (!terreo && Lh > EPS && hGeoTe != null && hJ45 != null && hGeoTe + MARGEM_ENCAIXE > hTopo + EPS && hTe >= hIdeal - EPS);
            if (Lh > EPS && (hTe < hIdeal - EPS || forca45) && c.fluxo) {
              var alvoJ = forca45 ? Math.max(hIdeal, hJ45) : hIdeal;
              /* o joelho 45° volta ao horizontal NO PLANO da junção e o deitado corre Lc ao longo do ramal até o joelho que vira para a
                 parede (antes Lc = 0: o deitado virava direto no fim da derivação, ~90°, e o joelho entrava na junção) */
              Lc = LJ45 != null ? LJ45 : 0;
              for (var it45 = 0; it45 < 2; it45++) {   /* o deitado depende do fim da junção, que depende do hTe: duas passadas bastam */
                var Tp = { x: c.P.x - c.fluxo.x * (hTe + Lc), z: c.P.z - c.fluxo.z * (hTe + Lc) }, sU = (q.x - Tp.x) * u.x + (q.z - Tp.z) * u.z;
                var c2 = { x: r4(Tp.x + u.x * sU), z: r4(Tp.z + u.z * sU) }, L1j = d2(Tp, c2), L2j = d2(c2, q);
                var hJ = Math.min(alvoJ, piso - geo(par, "cobrimento") - r - (Lc + L1j + L2j) * acT - c.P.y);
                if (hJ < hMin - EPS) { hTe = -1; break; }
                hTe = hJ; canto = L1j > EPS && L2j > EPS ? c2 : null; L1 = canto ? L1j : 0; L2 = canto ? L2j : L1j + L2j; Lh = L1j + L2j;
              }
              if (hTe < hMin - EPS) continue;
              T = { x: r4(c.P.x - c.fluxo.x * hTe), y: chao4(c.P.y + hTe), z: r4(c.P.z - c.fluxo.z * hTe) }; j45 = true;
              if (Lc > EPS) T2 = { x: r4(T.x - c.fluxo.x * Lc), y: teto4(T.y + Lc * acT), z: r4(T.z - c.fluxo.z * Lc) };
              if (canto && LJ90 != null && (L1 < LJ90 || L2 < LJ90)) continue;   /* a perna curta do L (os joelhos não cabem): fora da escolha */
            }
            var T0 = T2 || T;   /* o começo do deitado */
            var yC = canto ? teto4(T0.y + L1 * acT) : T0.y, yW = Lh > geo(par, "margemNo") ? teto4(T0.y + Lh * acT) : T0.y;
            if (Lh > EPS && yW > piso - geo(par, "cobrimento") - r + EPS) continue;
            if (obst.aberturas.some(function (a) { return a.tipo === "porta" && distSeg(q, a.p1, a.p2) < geo(par, "raioPorta"); })) continue;
            /* A2 (revisão 09/11/2026): a perna deitada entre o joelho do tê e o da coluna comporta os dois joelhos (o da coluna no DN dela) e as bolsas: 10 cm de DN 50 não se monta */
            if (Lh > EPS && !canto && pernaMinima(r, rColuna) != null && d2(T0, q) < pernaMinima(r, rColuna) - EPS) continue;
            /* correndo dentro da parede, não passa colado na descida do próprio aparelho (a zona do tê não vale aqui: o tubo vai embora) */
            if (Lh > EPS && ((sobParede && k !== 0) || alvo || rColuna) && trs.some(function (u) { return u.id !== c.trecho && H._int.segSeg3(T0, canto ? { x: canto.x, y: yC, z: canto.z } : { x: q.x, y: yW, z: q.z }, u.p1, u.p2) - r - raio(num(u.dn, 0)) < geo(par, "folga") - EPS; })) continue;
            var top = { x: q.x, y: yAte(q), z: q.z }, segs = [{ a: c.P, b: T }];
            if (T2) segs.push({ a: T, b: T2 });
            if (Lh <= EPS) { segs = [{ a: c.P, b: top }]; yW = c.P.y; }   /* o tê sobe direto: a derivação É a coluna */
            else {
              if (canto) segs.push({ a: T0, b: { x: canto.x, y: yC, z: canto.z } });
              if (d2(canto || T0, q) > EPS) segs.push({ a: canto ? { x: canto.x, y: yC, z: canto.z } : T0, b: { x: q.x, y: yW, z: q.z } });
              segs.push({ a: { x: q.x, y: canto && d2(canto, q) <= EPS ? yC : yW, z: q.z }, b: top });
            }
            /* CORTE DURO (NBR 8160 4.3, 11/12/2026): a ventilação nasce no ramal a jusante do desconector e NUNCA termina nele. A junção 45° do andar inclina a derivação para MONTANTE (hTe + Lc ao longo do ramal): o começo do deitado (T, T2), o canto e a subida não podem tocar a captura de caixa sifonada/ralo — a posição que toca sai da escolha (não é só peso na nota) */
            if (segs.some(function (sg) { return [sg.a, sg.b].some(function (pv) { return hubsV.some(function (k) { return d2(pv, k) <= num((B.PECAS[k.peca] || {}).captura, 0) + r + geo(par, "folga"); }); }); })) continue;
            var extra = alvo ? alvo(top) : null; if (alvo && !extra) continue;
            /* a chegada na coluna: cada perna comporta o joelho e o tê, e o caminho até lá não passa por dentro da própria coluna (ela é exceção só na chegada) */
            if (extra && extra.L > EPS && alvo.col) {
              var pMc = pernaMinima(r, raio(num(alvo.col.dn, r * 2000))); if (pMc != null && extra.segs.some(function (sg) { return d2(sg.a, sg.b) < pMc - EPS; })) continue;   // hid:ok raio m → DN mm
              if (segs.some(function (sg) { return H._int.segSeg3(sg.a, sg.b, alvo.col.p1, alvo.col.p2) < r + raio(num(alvo.col.dn, r * 2000)) + geo(par, "folga") - EPS; })) continue;   // hid:ok raio m → DN mm
            }
            /* perf 15/11/2026: a nota final só SOBE a partir daqui (colisões, desvio, encaixe, solto no ar somam; nada subtrai): se o piso dela (os termos já conhecidos) já não vence a melhor,
               a posição não muda a escolha e as conferências caras (abertura, colisão com cada tubo, desvio na parede) são puladas — o resultado é o mesmo */
            if (best && c.viol * 1000 + Lh + (canto ? geo(par, "pesoCurva") : 0) + (extra ? extra.L : 0) + c.s * 0.01 + (semIni ? 100 : 0) - 1e-9 >= best.nota - EPS) continue;
            /* CRITÉRIO DE PROJETISTA (js/hidcriterios.js, 18/10/2026): a subida não passa no vão, na verga nem na contraverga de
               porta ou janela (o e2e do critério achou a ventilação subindo no meio da janela da parede hidráulica) */
            if (cortaAbertura(segs.concat(extra ? extra.segs : []), r)) continue;
            var tomada = { trecho: c.trecho, P: c.P, zona: raio(c.dnEs) + 2 * r + geo(par, "folga") };
            var todas = segs.concat(extra ? extra.segs : []), bate = bateEm(todas, r, extra ? extra.exceto : null, tomada) || bateProprio(todas, r) || (!!rColuna && bateEm(segs.slice(-1), rColuna, null, tomada)), desvio = 0;
            /* ⚠ a subida no eixo da parede MOLHADA cruza o barrilete/as prumadas de água da mesma parede (o banheiro do teste:
               a ventilação atravessava o barrilete sob a laje): DESVIO dentro da parede — sobe, corre no eixo (com aclive) por
               baixo do tubo que cruzaria e volta a subir onde a parede está livre */
            if (bate) {
              var vert = segs[segs.length - 1], niveis = [], passoD = passoDes || geo(par, "passoParede"), nD = passoDes ? Math.round(geo(par, "deslizeParede") * 2 / passoDes) : Math.ceil(Lw / passoD);   /* o desvio corre a parede inteira no passo normal; no deslize fino, de 1 em 1 cm até 2 × o deslize */   /* o desvio corre a parede inteira, se preciso */
              outros.forEach(function (t) {
                var fx = t.sistema === "agua_fria" ? geo(par, "afastamento") : geo(par, "folga");
                if (distSeg(t.p1, w.p1, w.p2) > num(w.espessura, 0) + fx && distSeg(t.p2, w.p1, w.p2) > num(w.espessura, 0) + fx) return;
                var yl = chao4(Math.min(t.p1.y, t.p2.y) - r - raio(num(t.dn, 0)) - fx - nD * passoD * ac);   /* o aclive do desvio sobe até isto */
                if (yl > vert.a.y + geo(par, "margemNo") * 2 && yl < vert.b.y && niveis.indexOf(yl) < 0) niveis.push(yl);
              });
              niveis.sort(function (x1, x2) { return x2 - x1; });
              var achou = null;
              /* ⚠ perf 30/12/2026 (pedido 290: um banheiro prendia a tela 45 s): "bate" é um OU entre os trechos, e no desvio só mudam os três últimos. O que é igual em toda tentativa (o tê, o deitado até a
                 parede) e a perna de baixo de cada altura são conferidos UMA vez; se batem, nenhum desvio daquele lugar serve. O resultado é o mesmo (medido com tools/medir-hid-tracar-casa.js: plano idêntico) */
              var fixosD = segs.slice(0, -1), memoD = {}, exOk = function (ex) { return !ex || ex.every(function (x) { return x && x.id != null; }); };
              var fixoBate = function (qual, sgs, ex) { if (!exOk(ex)) return bateEm(sgs, r, ex, tomada); var kD = qual + "|" + (ex ? ex.map(function (x) { return x.id; }).join(",") : ""); return kD in memoD ? memoD[kD] : (memoD[kD] = bateEm(sgs, r, ex, tomada)); };
              if (!(!alvo && fixoBate("fixo", fixosD, null))) niveis.some(function (yD) {
                if (!alvo && fixoBate(yD, [{ a: vert.a, b: { x: q.x, y: yD, z: q.z } }], null)) return false;
                for (var jd = 1; jd <= nD && !achou; jd++) for (var sd = -1; sd <= 1 && !achou; sd += 2) {
                  if (LJdes != null && jd * passoD < LJdes) continue;   /* o desvio mais curto que os dois joelhos dele não se monta */
                  var dxD = sd * jd * passoD, q2 = { x: r4(q.x + u.x * dxD), z: r4(q.z + u.z * dxD) }, t2 = (q2.x - w.p1.x) * u.x + (q2.z - w.p1.z) * u.z;
                  if (t2 < geo(par, "afastParede") || t2 > Lw - geo(par, "afastParede")) continue;
                  if (andaresCima.length && soltoEmCima(q2, r)) continue;
                  var yD2 = teto4(yD + Math.abs(dxD) * ac), pD = { x: q.x, y: yD, z: q.z }, pD2 = { x: q2.x, y: yD2, z: q2.z };
                  var top2 = { x: q2.x, y: yAte(q2), z: q2.z }, segsD = segs.slice(0, -1).concat([{ a: vert.a, b: pD }, { a: pD, b: pD2 }, { a: pD2, b: top2 }]);
                  var extra2 = alvo ? alvo(top2) : null; if (alvo && !extra2) continue;
                  var exD = extra2 ? extra2.exceto : null;
                  if (top2.y > yD2 + geo(par, "margemNo") && !fixoBate("fixo", fixosD, exD) && !fixoBate(yD, [segsD[segsD.length - 3]], exD) && !bateEm(segsD.slice(-2).concat(extra2 ? extra2.segs : []), r, exD, tomada) && !(rColuna && bateEm(segsD.slice(-1), rColuna, null, tomada)) && !cortaAbertura(segsD.concat(extra2 ? extra2.segs : []), r) && !bloqueia(segsD.concat(extra2 ? extra2.segs : []), r, c)) achou = { segs: segsD, L: Math.abs(dxD), top: top2, extra: extra2 };
                }
                return !!achou;
              });
              if (achou) { segs = achou.segs; top = achou.top; extra = achou.extra; bate = false; desvio = achou.L; }
            }
            /* o encaixe só é medido quando a posição ainda pode ganhar (a nota sem ele já perde → pula: o prédio ficava 4× mais lento) */
            /* REVISÃO H6 (21/10/2026) + autor 0eeb5895: o encaixe e a subida cruzando ela mesma são medidos na rota FINAL — com o DESVIO na
               parede, os trechos dele (antes o caminho de antes do desvio: a área de serviço de 2 tanques declarava 5 mm e o 3D sobrepunha
               27 e 34 mm); o tê da chegada com o DN da COLUNA (ateColuna leva o dn) */
            var segsF = desvio ? segs.concat(extra ? extra.segs : []) : todas;   /* com o desvio na parede, a rota nova (o bateEm do desvio não confere a própria subida) */
            var duro = bate && bateDuro(segsF, r, extra ? extra.exceto : null, tomada);
            if (soLivre && (bate || w !== soLivre)) continue;
            var tapa = bloqueia(segsF, r, c), semCima = andaresCima.length > 0 && soltoEmCima(top, r), noRes = reservAlto.length > 0 && furaReservatorio(segsF, r);
            var nota = (noRes ? PESO_SEM_PAREDE_EM_CIMA / 2 : 0) + (semCima ? PESO_SEM_PAREDE_EM_CIMA : 0) + c.viol * 1000 + (duro ? PESO_BATE_DURO : 0) + (bate || (desvio && bateProprio(segsF, r)) || tapa ? ((bate && !duro) || (soLivre && !(desvio && bateProprio(segsF, r))) ? PESO_BATE_AFAST : 100) : 0) + Lh + (canto ? geo(par, "pesoCurva") : 0) + (desvio ? desvio + geo(par, "pesoCurva") * 2 : 0) + (extra ? extra.L : 0) + c.s * 0.01 + (semIni ? 100 : 0) + (!CV && soltoNoAr(segsF) > geo(par, "margemNo") ? PESO_SOLTO : 0) + (!CV && distSeg(q, w.p1, w.p2) + r > num(w.espessura, 0) / 2 + SOBRA_FACE ? PESO_FACE : 0);   // hid:ok pesos da escolha: norma, colisão, comprimento (sem o aclive inicial da tabela pesa como a colisão)
            var faltaE = best && nota >= best.nota - EPS ? 0 : encaixeFalta(segsF, j45, alvo ? (extra && extra.dn > 0 ? extra.dn : (CV ? num(CV.dn, dnV0) : dnV0)) : null) + MARGEM_ENCAIXE;
            var faltaOnde = ondeE.i, falta0 = ondeE.f0;
            if (faltaE > EPS_ENCAIXE) nota += PESO_ENCAIXE;
            /* o que não encaixa no trecho do tê faz o esgoto do ambiente descer (aprofundarEncaixe): rede e caixa de inspeção mais fundas, +25 % no orçamento na revisão de 09/11/2026. Pesa mais que passar perto da água */
            if (falta0 > EPS_ENCAIXE) nota += PESO_PROFUNDIDADE;
            if (!best || nota < best.nota - EPS) best = { c: c, q: q, canto: canto, yC: yC, yW: yW, Lh: Lh, top: top, bate: bate, nota: nota, extra: extra, segs: segs, w: w, semCima: semCima, hTe: r4(T.y - c.P.y), soAgua: bate && !duro && tapa, desvio: desvio, angMenor: j45, faltaEncaixe: faltaE, faltaOnde: faltaOnde, falta0: falta0, aclive: acT, semIni: semIni, porCima: modoH === 1 };
            }
          }
        }); }
        varrer();
        /* ⚠ SUBIR RETO, MESMO MAIS ADIANTE (27/12/2026): a subida que faz o desvio dentro da parede (sobe um palmo, corre 1 m, sobe de novo) tem dois joelhos a mais que a que corre sob o
           piso até o ponto livre e sobe de uma vez. O deslize só ia até 60 cm e a posição reta, a 1,60 m, nem era olhada: agora a parede inteira entra na escolha (o peso decide) */
        if (best && best.desvio && !par.rapido) { var nP0 = nP; nP = Math.max(nP, Math.round(ALCANCE_RETO / passoP)); varrer(); nP = nP0; }
        /* N23 (23/10/2026, auditor COZ-2PIAS): nenhuma posição sem colisão no deslize normal (a 1ª pia entre a prumada da água e a
           descida da pia: a 60 cm a subida passava a 9,75 cm da água — o afastamento é 10 cm) → procura de novo até o DOBRO do deslize
           (o que fecha sem bater vence; o que ainda bate fica como antes, com o aviso) */
        /* modo rápido (16/11/2026): sem a 2ª passada de deslize dobrado nem a do desvio de 1 cm — o resultado das posições boas é o mesmo; o difícil fica com o aviso/pendência de sempre */
        if ((!best || best.bate) && nP < nPmax && !par.rapido) { nP = nPmax; varrer(); }
        /* A1 (decisão do Rogério, 13/11/2026: "a parede sempre comporta o DN 50 — o conflito é de POSIÇÃO"): a ventilação DN 50 depois da caixa que ainda
           bate (a 10 cm da água, 3 cm de outro esgoto) ou não encaixa as conexões DN 50 procura de novo com o DESVIO dentro da parede de 1 em 1 cm (o tanque da casa:
           a 25 cm a subida DN 50 ficava a 9,6 cm da prumada de água; a 26 cm, 10,4 cm — o passo de 5 cm pulava a posição livre). A régua é a do próprio varrer (bateEm: afastamento da água e folga de montagem; encaixeFalta: as faces medidas das peças DN 50) — uma só para todo caminho */
        if (best && !CV && !par.rapido && r >= raio(50) - EPS && (best.bate || best.faltaEncaixe - MARGEM_ENCAIXE > EPS_ENCAIXE)) {   // hid:ok DN do terminal de ventilação
          passoDes = par.rapido ? 0.05 : 0.01; nP = nPmax; varrer();   // hid:ok 1 cm (passo do deslize fino da subida dentro da parede, pelo desvio)
        }
        /* ⚠ 26/12/2026 (bancada de 2 cubas): a escolhida passa perto da água E corre sobre o lugar da subida de outro sifão. Quem faz as duas coisas paga só o peso da água (30) e ganhava
           da posição ao lado que faz uma só (100): a ventilação ficava a 4 cm da coluna com 12 cm livres a um palmo. Procura de novo, na MESMA parede, só entre as que não tocam no afastamento da água (noutra parede a
           subida do outro sifão perde o tubo em que ela se ligava e ganha terminal próprio na cobertura) */
        if (best && best.soAgua) {
          var bAgua = best; best = null; soLivre = bAgua.w; varrer(); soLivre = null;
          if (!best || best.nota >= bAgua.nota + PESO_BATE_AFAST) best = bAgua;
        }
        return best;
      }
      /* A1: o caminho DN 50 só vale LIMPO — a mesma régua para a subida, o ramal até a coluna e a individual: 10 cm livres da água e 3 cm de outro esgoto
         (bateEm, com a zona do tê), sem cruzar outro tubo nem a si mesmo, as conexões DN 50 medidas encaixando (encaixeFalta: pernas ≥ faces das peças) e
         o aclive (a subida já sai no mínimo da tabela). O que não passa fica no DN da Tabela 8, como antes (nunca um caminho pior para forçar o DN 50) */
      var COBRE_MIN_V50 = 0.003;   // hid:ok 3 mm de cobertura da face (a régua do test-hid-esgoto-direto [3u])
      /* M1 da revisão (14/11/2026): a tomada na DESCIDA em DN 50 passa pela mesma régua — limpo50 + as pernas entre as conexões DN 50 (o desvio na parede
         e a perna até a coluna ≥ pernaMinima do DN 50; ventNaDescida não mede o encaixe). HID_PERNA50_EXTRA (m) é o controle negativo do teste */
      function limpoDesc(b, dn) {
        if (!b || b.bate || num(b.c && b.c.dnEs, 0) < dn - EPS || !limpo50(b)) return false;
        var pm = pernaMinima(raio(dn)); if (pm == null) return true;
        pm += (typeof process !== "undefined" && process.env && Number(process.env.HID_PERNA50_EXTRA)) || 0;
        var todas = b.segs.concat(b.extra && b.extra.segs ? b.extra.segs : []);
        return todas.every(function (sg, k) { return k === todas.length - 1 || d3(sg.a, sg.b) >= pm - EPS; });   /* a derivação da junção também: junção + joelho DN 50 */
      }
      function limpo50(b) {
        if (!b || !b.segs || b.bate || b.semIni || b.semCima) return false;
        /* nem o tê do ramal + o joelho sob o piso faltando: aceitar isso fazia o refazer do encaixe descer o esgoto do ambiente, e o ramal mais fundo alinhava
           com a rede externa (luva a mais) e a subida em outra parede tomava o caminho da água quente (auditor, CASA/CASA-AQ, 14/11/2026) */
        if (b.faltaEncaixe - MARGEM_ENCAIXE > EPS_ENCAIXE) return false;
        var todas = b.segs.concat(b.extra && b.extra.segs ? b.extra.segs : []);
        return !atravessaOutro(todas, raio(50)) && !bateProprio(todas, raio(50));   // hid:ok DN do terminal de ventilação
      }
      var melhor = null, CV = destinos.ventilacao || null, coluna = null;
      var cobertos = {}, RAIO_VERT = 0.01, CAMADA_VENT = CAMADA_PAREDE, PERNA_DESVIO_VENT = 0.13;   // hid:ok 1 cm em planta: o trecho é vertical; 13 cm: os dois joelhos e as bolsas do DN 40 (o trecho vertical do desvio)
      var DESLIZES_VENT = [0]; for (var iDz = 1; iDz <= (par.rapido ? 5 : 15); iDz++) { DESLIZES_VENT.push(iDz / 10); DESLIZES_VENT.push(-iDz / 10); }   // hid:ok de 10 em 10 cm, até 1,50 m
      var HGv = dep("HidGeo", "./biminstgeo.js"), _vigasV = null, PESO_FURA_VIGA = 60;   // hid:ok pesa mais que o comprimento e menos que deixar um sifão sem ventilar (100)
      /* C1 (revisão 09/11/2026, cozinha da Casa 487, parede de 11,5 cm): sem nenhuma subida a partir do ramal, a tomada vai à DESCIDA de um aparelho de sifão próprio, por junção de 45° (NBR 8160 4.3.16 a), em vez de deixar o ambiente sem ventilação (4.3.11).
         Vale para a coluna do prédio (col) ou até a altura de saída. Os desconectores que essa tomada não atende seguem pelo caminho normal dos ramais */
      function cortarNoTeto(b) {
        if (!b.segs.length) return false;
        var ult = b.segs[b.segs.length - 1], yC = r4(tetoA.y); if (!(yC > ult.a.y + geo(par, "margemNo") && yC < ult.b.y - geo(par, "margemNo"))) return false;
        b.segs.pop(); var m = { x: ult.a.x, y: yC, z: ult.a.z }; b.segs.push({ a: ult.a, b: m }); b.segs.push({ a: m, b: ult.b });
        return true;
      }
      function pendDeitado() { pend("amb.ventilacao", "nenhum ponto horizontal do ramal de " + desc[0].ref + " dentro da distância máxima da NBR 8160 (e a pelo menos 2 × DN do desconector) para ligar a ventilação, e na descida do aparelho ela também não tem por onde subir dentro da parede", [desc[0].el || desc[0].ref]); }
      function ventDescidaReserva(col, yTopo, soVer) {
        var achou = null;
        desc.some(function (q) {
          if (q.caixa || q.bacia || !q.pt) return false;
          var dnTt = arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }).filter(function (x) { return x >= dnV - EPS; })[0];
          var b = ventNaDescida(q, dnV, col ? yTopo : ySaida, col, col ? null : dnTt);
          if (!b) return false;
          desc.forEach(function (q2) { if (!b.c.dists.some(function (d) { return d.ref === q2.ref; })) b.c.dists.push({ ref: q2.ref, el: q2.el || q2.ref, L: null, limite: q2.limite, dn: q2.dn, ok: false }); });
          b.reserva = q.ref; achou = b; return true;
        });
        if (achou && !soVer) decide("amb.ventilacao.na_descida", "Ventilação de " + achou.reserva + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a): o ramal não tem por onde subir dentro de uma parede.");
        return achou;
      }
      /* rota do topo de uma subida até a coluna: em L sob o teto, subindo o aclive na direção dela (o ramal de ventilação) */
      function ateColuna(col) {
        var f = function (top) {
          /* ⚠ OS DOIS "L" (27/12/2026, prédio com aquecedor por unidade): só existia o que anda em x primeiro, e no shaft ele passava por DENTRO da prumada de água, que fica entre a
             chegada e a coluna. Fica o primeiro que não atravessa nenhum tubo de outro sistema; sem nenhum livre, o de sempre (a nota da subida já pesa a batida). */
          if (d2(top, col.p1) <= B.TOL && Math.abs(top.y - col.p1.y) <= B.TOL) return { segs: [], L: 0, fim: { x: col.p1.x, y: col.p1.y, z: col.p1.z }, exceto: [col].concat(noPeDaColuna(col)), dn: null };
          var A = emL(col, top, true); if (!A || !atravessaOutro(A.segs, raio(dnV))) return A;
          var B2 = emL(col, top, false); return B2 && !atravessaOutro(B2.segs, raio(dnV)) ? B2 : A;
        };
        f.col = col; return f;
      }
      /* a ventilação que já chega no pé da coluna (o desvio que vem do tubo de queda): a subida termina no mesmo nó, não é batida */
      function noPeDaColuna(col) { return outros.filter(function (t) { return t.sistema === "ventilacao" && t.p1 && t.p2 && [t.p1, t.p2].some(function (p) { return d3(p, col.p1) <= B.TOL; }); }); }
      function emL(col, top, xAntes) {
          var C = { x: col.p1.x, z: col.p1.z }, L1 = Math.abs(xAntes ? C.x - top.x : C.z - top.z), L2 = Math.abs(xAntes ? C.z - top.z : C.x - top.x);
          var mid = { x: xAntes ? C.x : top.x, y: teto4(top.y + L1 * ac), z: xAntes ? top.z : C.z }, fim = { x: C.x, y: teto4(mid.y + L2 * ac), z: C.z };   /* F6: teto4 (para cima) — com r4 o aclive saía 0,9985 % (< 1 % mínimo) e reprovava o 4.3.9 */
          if (fim.y > col.p2.y - geo(par, "margemNo") || fim.y < col.p1.y + geo(par, "margemNo")) return null;
          var segs = []; if (L1 > EPS) segs.push({ a: top, b: mid }); if (L2 > EPS) segs.push({ a: L1 > EPS ? mid : top, b: fim });
          return { segs: segs, L: L1 + L2, fim: fim, exceto: [col], dn: col.dn != null ? num(col.dn, 0) : null };   /* o DN da coluna: o tê da chegada (o encaixe) */
      }
      var yJunta = null, minTransb = null;
      /* nenhuma posição encaixou as conexões (o rebaixo/enchimento não tem altura para o tê + o joelho): a melhor fica, com a pendência */
      /* REVISÃO H6: onde falta diz o texto — no 1º trecho (o tê/junção do ramal + o joelho, sob o piso) ou mais adiante (os joelhos do
         desvio / do caminho até a coluna e o tê da coluna, perto do teto); antes o texto dizia "sob o piso" para os dois */
      function encaixePend(m) {
        if (!(m && m.faltaEncaixe - MARGEM_ENCAIXE > EPS_ENCAIXE)) return;
        var mmE = Math.round((m.faltaEncaixe - MARGEM_ENCAIXE) * 1000), noRamal = !m.faltaOnde;
        pend("amb.ventilacao_encaixe", "a ventilação de " + desc[0].ref + " (ambiente " + ambId + "): faltam " + mmE + " mm entre as conexões — " + (noRamal ? "sem altura sob o piso para o tê/junção do ramal + o joelho da ventilação" : "sem comprimento entre os joelhos do caminho até a coluna e o tê da coluna") + " (as peças se sobrepõem no 3D): " + (noRamal ? "aprofunde o ramal/rebaixo ou suba a ventilação direto na parede" : "afaste a subida da coluna (ou ligue direto nela) à mão"), ids, { tipo: "ajustar", ids: ids, ambiente: ambId, faltaMm: mmE, noRamal: noRamal, falta0Mm: Math.round(num(m.falta0, 0) * 1000), yTomada: m.c && m.c.P ? m.c.P.y : null, dnEs: m.c ? m.c.dnEs : null, piso: piso, cobrimento: geo(par, "cobrimento"), reserva: num(parR.reservaVentilacao, 0) });
      }
      /* o DESVIO na parede (a subida anda um passo ao lado para passar fora do tubo que cruza o eixo) vai à decisão do memorial */
      function desvioDec(m) { if (m && m.desvio > EPS) decide("amb.ventilacao.desvio", "A subida da ventilação de " + desc[0].ref + " anda " + fcmAmb(m.desvio) + " cm ao lado na parede para passar fora do tubo que cruza o eixo dela (sem atravessá-lo)."); }
      if (CV) {
        /* PRÉDIO: o ventilador do ambiente sobe embutido e corre sob o teto até a COLUNA DE VENTILAÇÃO (junção = tê), acima do
           nível de transbordamento do aparelho mais alto + o mínimo da tabela (fonte secundária) */
        coluna = { id: CV.id, p1: { x: CV.x, y: CV.yBase, z: CV.z }, p2: { x: CV.x, y: CV.yTopo, z: CV.z } };
        var yTopoV = r4(tetoA.y - geo(par, "margemNo") * 2 - raio(dnV));
        /* ⚠ SUBIR DEBAIXO DA COLUNA (27/12/2026, térreo do prédio): a coluna nasce a 1,80 m, acima do tubo de queda, e o lugar embaixo dela no shaft está livre. Subindo ali a ventilação
           entra reto no pé da coluna, sem trecho no teto; pela parede do shaft ela atravessava o ramal de água, que corre deitado nela, e no teto a prumada. */
        var parCv = null;
        if (terreo && CV.yBase > piso + geo(par, "margemNo") && !paredes.some(function (w) { return w.shaftCv; })) {
          var hCv = geo(par, "afastParede") + geo(par, "margemNo"); parCv = { id: ambId + "-pe-cv", p1: { x: r4(CV.x - hCv), z: CV.z }, p2: { x: r4(CV.x + hCv), z: CV.z }, espessura: 2 * raio(dnV) + 2 * geo(par, "folga"), base: piso, altura: geo(par, "peDireito"), shaft: true, shaftCv: { x: CV.x, z: CV.z }, emL: true };   /* emL: o deitado também chega em L, pelos dois lados */
          paredes.push(parCv);
        }
        cands.forEach(function (c) { var b = subida(c, raio(dnV), function (qq) { return parCv && d2(qq, CV) <= B.TOL ? CV.yBase : chao4(yTopoV - (Math.abs(qq.x - CV.x) + Math.abs(qq.z - CV.z)) * ac); }, ateColuna(coluna)); if (b && (!melhor || b.nota < melhor.nota - EPS)) melhor = b; });
        if (parCv) paredes.splice(paredes.indexOf(parCv), 1);
        if (!melhor) melhor = ventDescidaReserva(coluna, yTopoV);
        if (!melhor && semDeitado) { pendDeitado(); return; }
        if (!melhor) { pend("amb.ventilacao", "sem caminho livre do ramal de " + desc[0].ref + " até a coluna de ventilação " + CV.id + " — ponha à mão", ids, { tipo: "ajustar", ids: [CV.id] }); return; }
        yJunta = melhor.extra.fim.y;
        encaixePend(melhor); desvioDec(melhor);
      } else {
        /* PIA → CAIXA SIFONADA (pendência 1 da 1.2.283, decisão 13/11/2026): a pia sai em DN 40 até a caixa, a saída da caixa é DN 50 e a ventilação que
           sobe até o terminal próprio é DN 50 do começo ao fim — o terminal do catálogo começa no DN 50 e o dimensionamento (js/hides.js, Tabela 8 pelo grupo
           que chega à junção) também pede DN 50. Antes subia em DN 40 com a redução 50 × 40 acima do teto, sem motivo. A redução só fica onde há motivo: o
           DN 50 não cabe inteiro na parede (a busca abaixo não acha subida com o raio dele) e o DN do ramal volta, com a redução no teto (M2 da revisão 09/11). */
        var dnsT0 = arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }), dnT0 = dnsT0.filter(function (d) { return d >= dnV - EPS; })[0], dnV0r = dnV;
        /* A1 (decisão do Rogério, 13/11/2026): a pia/tanque sai em DN 40 até a caixa, a saída da caixa é DN 50 e a ventilação tomada depois dela é DN 50
           SEMPRE — nunca DN 40 com redução. O caminho é procurado JÁ com o raio e as conexões do DN 50 (subida: afastamento da água, folga de outro esgoto,
           faces medidas das peças DN 50, aclive), e não adaptado depois: adaptar o caminho do DN 40 abria defeito em outro cenário (ramo claude/hid-clique) */
        var m50n = null;
        if (dnT0 != null && dnT0 > dnV + EPS) cands.forEach(function (c) {
          if (num(c.dnEs, 0) < dnT0 - EPS) return;   /* a tomada no tubo DN 50 (a saída da caixa, o ramal da bacia): o tê DN 50 × 50 — no braço DN 40 do aparelho a ventilação segue a Tabela 8 */
          var b = subida(c, raio(dnT0), function () { return ySaida; }); if (limpo50(b) && (!m50n || b.nota < m50n.nota - EPS)) m50n = b;
        });
        /* sem subida limpa do ramal (a tomada sob a parede, colada na descida do próprio aparelho, e o enchimento sem altura para o deitado DN 50): a tomada
           vai à DESCIDA do aparelho por junção de 45° (NBR 8160 4.3.16 a), deslizando dentro da parede — no DN 50 inteiro e só limpa */
        if (!m50n && dnT0 != null && dnT0 > dnV + EPS) desc.some(function (q) {
          if (q.caixa || q.bacia || !q.pt) return false;
          if (!arr(q.cam).some(function (cq) { return num(cq.e.t.dn, 0) >= dnT0 - EPS; })) return false;   /* a descida DN 50 (o tê da junção no mesmo DN) */
          var dnV1 = dnV; dnV = dnT0; var b = null; try { b = ventNaDescida(q, dnT0, ySaida, null, dnT0); } finally { dnV = dnV1; }
          if (!limpoDesc(b, dnT0)) return false;
          desc.forEach(function (q2) { if (!b.c.dists.some(function (d) { return d.ref === q2.ref; })) b.c.dists.push({ ref: q2.ref, el: q2.el || q2.ref, L: null, limite: q2.limite, dn: q2.dn, ok: false }); });
          b.reserva = q.ref; m50n = b; return true;
        });
        if (m50n && m50n.reserva) decide("amb.ventilacao.na_descida", "Ventilação de " + m50n.reserva + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), em DN " + dnT0 + " inteiro: do ramal a subida DN " + dnT0 + " não tem posição livre (3 cm do esgoto, 10 cm da água) nesta parede.");
        if (m50n) { melhor = m50n; dnV = dnT0; decide("amb.ventilacao.dn_terminal", "Ventilação de " + (m50n.reserva || desc[0].ref) + " em DN " + dnT0 + " da tomada ao terminal (decisão de projeto 13/11/2026: depois da caixa sifonada a ventilação é DN " + dnT0 + " sempre; a Tabela 8 dava o mínimo DN " + dnV0r + "): caminho escolhido já com o tubo e as conexões DN " + dnT0 + ", sem redução no teto."); }
        else cands.forEach(function (c) { var b = subida(c, raio(dnV), function () { return ySaida; }); if (b && (!melhor || b.nota < melhor.nota - EPS)) melhor = b; });
        /* o MESMO caminho (escolhido com o DN da Tabela 8, que já desvia da água) vai inteiro no DN do terminal se o tubo maior não chega mais perto da água
           do que o afastamento da casa (10 cm livres) — ou, se o caminho já estava abaixo disso, não piora além da diferença de raio */
        /* serve50(b): o caminho b comporta o DN do terminal inteiro? */
        var serve50 = function (b) {
          if (!b || !b.segs || !b.segs.length) return false;
          var aguaV = outros.filter(function (t) { return /^agua/.test(String(t.sistema)) && t.p1 && t.p2; });
          var folgaAgua = function (r) { var m = Infinity; b.segs.forEach(function (sg) { aguaV.forEach(function (t) { m = Math.min(m, H._int.segSeg3(sg.a, sg.b, t.p1, t.p2) - r - raio(num(t.dn, 0))); }); }); return m; };
          var AFAST = 0.10, MONT_V = 0.03, f40 = folgaAgua(raio(dnV)), f50 = folgaAgua(raio(dnT0));   // hid:ok afastamento água × esgoto/ventilação (10 cm) e 3 cm livres de montagem (os do auditor)
          /* as peças do DN maior cabem (perna ≥ 20 cm entre duas conexões: as faces DN 50 medidas, 16,4 cm, + a ponta na bolsa) e não cola em outro esgoto */
          var pernasOk = b.segs.every(function (sg, k) { return k === b.segs.length - 1 || d3(sg.a, sg.b) >= 0.20 - EPS; });   // hid:ok 20 cm (catálogo DN 50; PERNA_DESVIO_VENT é do DN 40)
          var esgV = novas.filter(function (o) { return o.op === "trecho" && o.sistema === "esgoto" && String(o.id) !== String(b.c && b.c.trecho); }).concat(esExist);
          var folgaEs = Infinity; b.segs.forEach(function (sg, k) { esgV.forEach(function (t) { if (!t.p1 || !t.p2) return; if (k === 0 && (d3(sg.a, t.p1) < 0.01 || d3(sg.a, t.p2) < 0.01)) return; folgaEs = Math.min(folgaEs, H._int.segSeg3(sg.a, sg.b, t.p1, t.p2) - raio(dnT0) - raio(num(t.dn, 0))); }); });   // hid:ok 1 cm: o tubo onde a tomada encosta
          return pernasOk && folgaEs >= MONT_V - EPS && !b.bate && (f50 >= AFAST - EPS || (f40 < AFAST - EPS && f50 >= f40 - (raio(dnT0) - raio(dnV)) - EPS && f50 > 2 * EPS));
        };
        if (melhor && dnT0 != null && dnT0 > dnV + EPS) {
          var m50 = serve50(melhor) ? melhor : null;
          /* o caminho do DN da tabela não comporta o DN 50: procura um caminho próprio com o raio dele, que passe nas mesmas réguas */
          if (!m50) cands.forEach(function (c) { var b = subida(c, raio(dnT0), function () { return ySaida; }); if (b && serve50(b) && (!m50 || b.nota < m50.nota - EPS)) m50 = b; });
          if (!m50) aviso("a ventilação de " + desc[0].ref + " ficou em DN " + dnV0r + " na parede, com a redução " + dnT0 + " × " + dnV0r + " acima do teto: o DN " + dnT0 + " (o do terminal e o que o dimensionamento pede) não cabe nessa parede com 10 cm livres da água, 3 cm de outro esgoto e as pernas das conexões. Para DN " + dnT0 + " inteiro, afaste a descida da água/esgoto ou engrosse a parede", ids, { tipo: "ajustar", ids: ids });
          if (m50) { melhor = m50; dnV = dnT0; decide("amb.ventilacao.dn_terminal", "Ventilação de " + desc[0].ref + " em DN " + dnT0 + " da tomada ao terminal (o terminal começa no DN " + dnT0 + "; a Tabela 8 dava DN " + dnV0r + "): sem a redução " + dnT0 + " × " + dnV0r + " no teto."); }
        }
        if (!melhor) melhor = ventDescidaReserva(null);
        /* ⚠ VENTILAÇÃO PASSEANDO SOB O PISO (27/12/2026, área gourmet): sem lugar na parede da pia, o tubo corria 4,6 m por baixo do contrapiso até a parede do outro lado e subia lá. Passou
           de 1,50 m deitado e a descida do próprio aparelho comporta a junção de 45° (NBR 8160 4.3.16 a): sobe ali mesmo, na parede dele */
        else if (num(melhor.Lh, 0) > 1.5) {   // hid:ok 1,50 m de tubo deitado
          var mDp = ventDescidaReserva(null, null, true);
          if (mDp && !(mDp.semCima && !melhor.semCima) && !(mDp.bate && atravessaOutro(mDp.segs, raio(dnV)))) { decide("amb.ventilacao.na_descida", "Ventilação de " + mDp.reserva + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a): pelo ramal ela correria " + f2(melhor.Lh) + " m sob o piso até outra parede."); melhor = mDp; }
        }
        if (!melhor && semDeitado) { pendDeitado(); return; }
        if (!melhor) { pend("amb.ventilacao", "a ventilação de " + desc[0].ref + " não achou subida: nenhuma parede comporta o tubo inteiro na espessura (a parede fina ou a água correndo nela) nem pelo ramal nem pela descida do aparelho — suba à mão, num shaft ou numa parede mais grossa", ids); return; }
        /* sem coluna de ventilação (o térreo com terminal próprio): o ponto em que este ramal deixa de ser ramal é o topo dele */
        yJunta = melhor.top.y;
        encaixePend(melhor); desvioDec(melhor);
      }
      /* a água quente tomou a camada funda: a subida ficou fora da espessura da parede. Fica à vista: é decisão do projeto (parede mais grossa ou shaft) */
      if (arr(reservaAQ).length && melhor && melhor.w && melhor.q && distSeg(melhor.q, melhor.w.p1, melhor.w.p2) + raio(dnV) > num(melhor.w.espessura, 0) / 2 + 0.005) aviso("a subida da ventilação fica na face da parede " + melhor.w.id + ", com parte do tubo para fora: com aquecedor no modelo a camada funda da parede é da água quente. Engrosse a parede ou leve a ventilação para um shaft", ids, { tipo: "ajustar", ids: [melhor.w.id] });
      /* ⚠ TRANS (NBR 8160 4.3.14 c e 4.3.16 b; R-B6 do PADROES-PROJETO-RA — frente A, 19/10/2026, D-07): antes de se ligar a
         outro ventilador (a coluna) — ou, sem coluna, antes de virar o tubo que vai ao terminal — o ramal eleva-se acima do topo do
         aparelho mais alto + o mínimo da tabela. Antes a conferência só rodava com a coluna existente: no térreo ficava sem conferir */
      var cT = ctx.consulta("es.declividades_minimas", { regra: "Ramal de ventilação liga-se à coluna acima do nível de transbordamento dos aparelhos" }, "valor", "ventilação: ligação à coluna acima do transbordamento");
      var RECEP = { bacia_valvula: 1, bacia_caixa_acoplada: 1, lavatorio: 1, pia_cozinha: 1, tanque: 1, mictorio: 1, bebedouro: 1 }, idsR = {};
      M.fams.forEach(function (f) { if (RECEP[tipos[f.id]]) idsR[String(f.id)] = 1; });
      var topoAp = null; arr(B.volumesFamilias(estado, avaliarFam)).forEach(function (v) { if (idsR[String(v.id)] && (topoAp == null || v.y1 > topoAp)) topoAp = v.y1; });
      if (!cT.ok) pend("es.declividades_minimas", "altura mínima da ligação do ramal de ventilação acima do transbordamento sem tabela", ids);
      else if (topoAp != null) { minTransb = r4(topoAp + num(cT.valor, 0)); if (yJunta < minTransb - EPS) pend("amb.ventilacao.transbordamento", (CV ? "a ligação na coluna de ventilação" : "o topo da ventilação (sem coluna, até o terminal)") + " ficou a " + f2(yJunta) + " m, abaixo do topo do aparelho mais alto + " + f2(num(cT.valor, 0)) + " m (" + f2(minTransb) + " m)", ids, CV ? { tipo: "ajustar", ids: [CV.id] } : { tipo: "parametro", campo: "alturaSaidaVentilacao", sugerido: r4(minTransb - piso) }); }
      /* a TOMADA: tê 90° (a derivação sobe do eixo) — a ponta que entra no ramal de esgoto é a junção esgoto × ventilação:
         "continua" diz que ela segue na peça de junção (o tê entra no nó do esgoto: js/biminst.js) */
      function emitir(b, dn, parte, dnUlt) {
        var vt = null, ini = null;
        b.segs.forEach(function (sg, i) {
          var a = ini || sg.a;
          if (i > 0 && d3(a, sg.b) <= geo(par, "margemNo") / 2 && i < b.segs.length - 1) { ini = a; return; }
          ini = null;
          vt = { op: "trecho", id: pr + (++nV), sistema: "ventilacao", material: mat, dn: i === b.segs.length - 1 && dnUlt ? dnUlt : dn, p1: { x: r4(a.x), y: r4(a.y), z: r4(a.z) }, p2: { x: r4(sg.b.x), y: r4(sg.b.y), z: r4(sg.b.z) }, amb: ambId, ambParte: parte };
          /* a tomada diz EM QUAL tubo de esgoto ela liga (js/biminst.js só faz o tê nele — D-07: antes qualquer esgoto que
             encostasse na ponta "continua" virava tê) */
          if (i === 0) { vt.continua = "p1"; if (b.c && b.c.trecho != null) vt.tomada = String(b.c.trecho); }
          novas.push(vt);
        });
        return vt;
      }
      /* as VIGAS que a subida atravessa: rasgo/escarificação marcado no modelo + aviso (o estrutural decide) */
      function rasgos(b, dn) {
        var out0 = [], x0 = b.q, y0 = Math.min(b.yW, b.top.y), y1 = Math.max(b.yW, b.top.y);
        arr(obstTodos.vigas).filter(function (v) { return !idsBald[v.id]; }).forEach(function (v) {
          var vt = num(v.topo, NaN), vb = vt - num(v.altura, 0); if (!isFinite(vt)) return;
          if (vt < y0 + EPS || vb > y1 - EPS) return;
          /* CINTA não é bloqueio (decisão do Rogério, 06/11/2026): a ventilação até o DN-limite sobe EMBUTIDA na cinta, sem rasgo nem aviso */
          if (v.cinta && HR() && HR().cintaPassa && HR().cintaPassa(dn, par)) return;
          if (distSeg(x0, v.p1, v.p2) > num(v.largura, 0) / 2 + raio(dn) + EPS) return;
          var nR = out0.length + 1, id = pr + "rasgo" + nR;
          novas.push({ op: "anotar", id: id, x: r4(x0.x), y: r4((vt + vb) / 2), z: r4(x0.z), texto: "Escarificar/rasgo na viga " + v.id + " para o DN " + dn + " da ventilação — verificar com o projeto estrutural", amb: ambId, ambParte: "ventilacao" });
          out0.push({ viga: v.id, id: id, y: r4((vt + vb) / 2) });
        });
        return out0;
      }
      var Ltot = 0, dnCol = dnV, tab2 = null, dnEsgG = 0, rasg = [], subiuTerm = false;
      if (CV) {
        /* a subida + o trecho sob o teto até a coluna; a ponta na coluna é uma junção (tê) — "continua" na peça de junção */
        var subV = emitir(melhor, dnV, "ventilacao"), ultV = null;
        melhor.extra.segs.forEach(function (sg) { ultV = { op: "trecho", id: pr + (++nV), sistema: "ventilacao", material: mat, dn: dnV, p1: { x: r4(sg.a.x), y: r4(sg.a.y), z: r4(sg.a.z) }, p2: { x: r4(sg.b.x), y: r4(sg.b.y), z: r4(sg.b.z) }, amb: ambId, ambParte: "ventilacao" }; novas.push(ultV); });
        (ultV || subV).continua = (ultV || subV).continua === "p1" ? "ambos" : "p2";
        if (melhor.bate) aviso("a ventilação do ambiente até a coluna " + CV.id + " passa perto de outro tubo: confira", [subV.id], { tipo: "ajustar", ids: [subV.id] });
        rasg = rasgos(melhor, dnV);
        out.ventilacao = { dn: dnV, dnRamal: dnV, dnColuna: dnV, contato: melhor.c.P, tomada: { x: melhor.c.P.x, y: melhor.c.P.y, z: melhor.c.P.z, trecho: melhor.c.trecho, s: r4(melhor.c.s), ligacao: melhor.angMenor ? "juncao45" : "te90", acliveInicialPct: r4(melhor.aclive * 100) }, coluna: CV.id, colunaExistente: true, juncao: r4(yJunta), minTransbordamento: minTransb, topo: r4(yJunta), topoOrigem: "coluna de ventilação " + CV.id, desconectores: melhor.c.dists, ramais: [], rasgos: rasg };
      } else {
        /* COLUNA (o vertical até o terminal): Tabela 2 — DN do ramal de esgoto ventilado (o do grupo: o maior entre a
           tomada e a bacia, lado seguro), UHC do grupo e o comprimento da tomada ao terminal */
        melhor.segs.forEach(function (sg) { Ltot += d3(sg.a, sg.b); });
        dnEsgG = Math.max(num(melhor.c.dnEs, 0), dBa ? num(dBa.dn, 0) : 0);
        var tbCv = ctx.linhas("es.coluna_ventilacao", null, "ventilação: coluna (Tabela 2)");
        var achaTab2 = function (dnE) {
          var linV = arr(tbCv).filter(function (l) { return num(l.dn_tubo_queda_ou_ramal_esgoto_mm, 0) === dnE && num(l.uhc, -1) >= uT; }).sort(function (a, b) { return a.uhc - b.uhc; })[0];
          if (linV) [40, 50, 75, 100, 150, 200, 250, 300].some(function (d) { var v = linV["ventilador_dn" + d + "_m"]; if (v != null && num(v, -1) >= Ltot) { tab2 = { dn: d, Lmax: num(v, 0), uhc: num(linV.uhc, 0) }; return true; } return false; });   // hid:ok colunas da Tabela 2 (DN do ventilador)
        };
        achaTab2(dnEsgG);
        /* a tomada no braço de um aparelho (DN 40) com a UHC do grupo inteiro não tem linha: quem leva essa UHC é o ramal do grupo (M3 da revisão 09/11/2026, 2 tanques: 12 UHC) */
        if (!tab2) { var dnGrupo = 0; desc.forEach(function (qG) { arr(qG.cam).forEach(function (cG) { dnGrupo = Math.max(dnGrupo, num(cG.e.t.dn, 0)); }); }); if (dnGrupo > dnEsgG) { dnEsgG = dnGrupo; achaTab2(dnEsgG); } }
        if (!tab2) pend("es.coluna_ventilacao", "DN da coluna de ventilação sem linha na Tabela 2 (ramal de esgoto DN " + dnEsgG + ", " + uT + " UHC, " + f2(Ltot) + " m): ficou o DN do ramal de ventilação", ids);
        else dnCol = HRcomercial("ventilacao", Math.max(dnV, tab2.dn));
        /* o TERMINAL do catálogo começa no DN 50 (ficha de esgoto série normal): a coluna DN 40 sobe no menor DN que tem
           terminal (lado seguro, com a redução no pé) — nunca um terminal inventado */
        var dnsT = arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }), dnTerm = dnsT.filter(function (d) { return d >= dnCol - EPS; })[0];
        if (dnTerm != null && dnTerm > dnCol + EPS) { dnCol = dnTerm; subiuTerm = true; }
        /* ⚠ 21/12/2026 (decisão técnica, opção a): o tubo ventilador PRIMÁRIO DN 100 da edificação térrea NÃO sobe nesta coluna — DN 100 embutido na
           parede de 15 cm não cabia e ficava a 8 cm da água fria. Ele nasce no coletor/subcoletor do lado de fora (NBR 8160 4.3.11) e sobe encostado à
           fachada: js/hidventprimario.js, chamado no fim do Traçar (js/hidkitui.js). Esta coluna segue no DN da Tabela 2. */
        /* a coluna só sobe no DN do terminal porque o catálogo não tem terminal menor: dentro da parede ela segue no DN do ramal e a redução fica acima do teto. No DN 50 ela ficava rente à face, a 9,8 cm da água, e o dimensionamento já pedia DN 40 (revisão 09/11/2026) */
        var cortaCol = subiuTerm && cortarNoTeto(melhor);
        var colT = emitir(melhor, dnV, "ventilacao", dnCol), colB = null;
        if (cortaCol) novas.forEach(function (o) { if (o.op === "trecho" && o.sistema === "ventilacao" && o.ambParte === "ventilacao" && d3(o.p2, colT.p1) <= B.TOL) colB = o; });
        coluna = cortaCol && colB ? { id: colB.id, dn: colB.dn, op: "trecho", p1: colB.p1, p2: colT.p2 } : colT;
        if (melhor.semCima) aviso("a ventilação " + coluna.id + " sobe até o telhado e atravessa um cômodo do andar de cima fora de parede: nenhuma parede daqui continua em cima. Preveja um shaft ou mude a parede da subida", [coluna.id], { tipo: "ajustar", ids: [coluna.id] });
        if (melhor.bate) aviso("a subida da ventilação " + coluna.id + " passa perto de outro tubo: confira", [coluna.id], { tipo: "ajustar", ids: [coluna.id] });
        rasg = rasgos(melhor, dnCol);
        if (rasg.length) aviso("a ventilação " + coluna.id + " sobe embutida e atravessa a(s) viga(s) " + rasg.map(function (x) { return x.viga; }).join(", ") + ": escarificar/rasgo para o DN " + dnCol + " — verificar com o projeto estrutural", [coluna.id].concat(rasg.map(function (x) { return x.id; })), { tipo: "ajustar", ids: [coluna.id] });
        /* o TERMINAL DE VENTILAÇÃO no topo (a peça do produto: js/hidventgeo.js) */
        var idTerm = pr + "terminal";
        if (B.PECAS.terminal_ventilacao && arr(B.PECAS.terminal_ventilacao.dns).indexOf(String(dnCol)) >= 0) novas.push({ op: "peca", id: idTerm, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dnCol), x: r4(coluna.p2.x), y: r4(coluna.p2.y), z: r4(coluna.p2.z), amb: ambId, ambParte: "ventilacao" });
        else { idTerm = null; coluna.continua = coluna.continua ? "ambos" : "p2"; pend("amb.ventilacao.terminal", "terminal de ventilação DN " + dnCol + " sem peça no catálogo: a ponta ficou aberta", [coluna.id]); }
        /* o prolongamento acima da cobertura é do RT (4.3.5 / 4.3.6): a altura de saída é de projeto */
        var tCob = NR.terminal("acima_cobertura_min", "ventilação: terminal acima do telhado (4.3.6)"), tLaje = NR.terminal("acima_laje_uso_min", "ventilação: terminal acima de laje utilizada (4.3.6)"), tJan = NR.terminal("afastamento_janela_min", "ventilação: afastamento de janelas (4.3.5)"), tVer = NR.terminal("acima_verga_alternativa", "ventilação: acima da verga (4.3.5)");
        if (tCob == null || tLaje == null || tJan == null) pend("es8160.terminal_ventilacao", "alturas do terminal acima da cobertura (NBR 8160 4.3.5/4.3.6) sem tabela", [coluna.id]);
        else pend("amb.ventilacao.terminal", "Terminal da ventilação a " + f2(hSaida) + " m do piso (altura de saída do projeto, editável): prolongar acima da cobertura conforme NBR 8160 4.3.5/4.3.6 — " + f2(tCob) + " m acima do telhado, " + f2(tLaje) + " m acima de laje utilizada, " + f2(tJan) + " m de janelas e portas" + (tVer != null ? " (ou " + f2(tVer) + " m acima da verga)" : "") + " — o RT confere na obra", [coluna.id].concat(idTerm ? [idTerm] : []), { tipo: "parametro", campo: "alturaSaidaVentilacao" });
        var tpC = topoVentilacao(estado, piso, tetoA, NR);
        if (!tpC.pend && tpC.y > coluna.p2.y + EPS) aviso("a cobertura do modelo pede o terminal a " + f2(tpC.y) + " m (" + tpC.origem + "): a altura de saída da ventilação (" + f2(hSaida) + " m do piso) fica abaixo — aumente-a", [coluna.id], { tipo: "parametro", campo: "alturaSaidaVentilacao" });
        /* 4.3.11 (térreo): pelo menos UM ventilador prolongado acima da cobertura, sem DN mínimo no texto. 4.3.12 (dispensar o prolongamento dos
           outros tubos de queda): aí sim um ventilador primário DN 100. O DN 100 no térreo é prática da RA (conferido no texto em 27/12/2026) */
        var dn100 = NR.regraVent("ventilador_predio_terreo_dn", "ventilação: ventilador primário da edificação (4.3.12 e prática RA)");
        var temV100 = dn100 != null && novas.concat(arr(estado.instalacoes && estado.instalacoes.trechos)).some(function (t) { return (t.op == null || t.op === "trecho") && t.sistema === "ventilacao" && num(t.dn, 0) >= dn100; });
        /* 15/11/2026 (decisão do coordenador): a ventilação É traçada (coluna + terminal acima da cobertura, DN pela Tabela 8/2 — regra do RT de 18/10) e deixa de ser pendência; o DN 100 do 4.3.11 vira AVISO informativo (nunca força o DN da tabela) */
        if (dn100 != null && !temV100 && !terreo) aviso("ventilador da edificação: a NBR 8160 (4.3.11) pede pelo menos um tubo ventilador, sem fixar o diâmetro; a prática da RA é um primário DN " + dn100 + " (ligado ao ramal de uma bacia, à caixa de inspeção ou ao coletor, e prolongado acima da cobertura). A coluna de ventilação deste ambiente (DN " + dnCol + ", Tabela 8/2) já sobe até o terminal acima da cobertura; confirme com o RT se ela atende como primário ou se entra um DN " + dn100 + " à parte", ids);
        out.ventilacao = { dn: dnV, dnRamal: dnV, dnColuna: dnCol, tabela2: tab2, comprimento: r4(Ltot), minTransbordamento: minTransb, contato: melhor.c.P, tomada: { x: melhor.c.P.x, y: melhor.c.P.y, z: melhor.c.P.z, trecho: melhor.c.trecho, s: r4(melhor.c.s), ligacao: melhor.angMenor ? "juncao45" : "te90", acliveInicialPct: r4(melhor.aclive * 100), sMin: fatorDn != null && desc[0].dn ? r4(fatorDn * desc[0].dn / 1000) : null, limite: desc[0].limite, desconector: desc[0].ref },
                           coluna: coluna.id, parede: melhor.w ? melhor.w.id : null, topo: r4(coluna.p2.y), alturaSaida: hSaida, topoOrigem: "altura de saída da ventilação (" + f2(hSaida) + " m do piso, parâmetro)", terminal: idTerm, desconectores: melhor.c.dists, ramais: [], rasgos: rasg };
      }
      /* RAMAL DE VENTILAÇÃO para o desconector que ficou longe do ponto ventilado: sobe na parede perto dele e corre
         sob o teto, com aclive, até a coluna (junção no meio dela = tê) */
      /* O LAVATÓRIO DIRETO AO RAMAL (08/11/2026): o sifão fica a meio metro do piso e o ponto ventilado do ramal, longe (DN 40: 1,00 m pela descida inteira). A ventilação liga NA DESCIDA
         por junção de 45° (NBR 8160 4.3.16 a: em tubo vertical, junção a 45°), subindo inclinada e depois reta, embutida na mesma parede, até a coluna. A mais a jusante que atende vence:
         serve também à outra cuba do par (a união fica acima dela) */
      function hVert(dnEs, dnVt, u) {
        var s2 = Math.SQRT1_2, a = HGv && HGv.facesNo ? HGv.facesNo({ tipo: "juncao", material: "pvc_esgoto", dn: dnEs }, [{ d: [0, 1, 0], passante: true, dn: dnEs }, { d: [u.x * s2, s2, u.z * s2], chega: false, dn: dnVt }])[1] : null, b = HGv && HGv.facesNo ? HGv.facesNo({ tipo: "joelho45", material: "pvc_esgoto", dn: dnVt }, [{ d: [-u.x * s2, -s2, -u.z * s2], chega: true, dn: dnVt }, { d: [0, 1, 0], chega: false, dn: dnVt }])[0] : null;
        return a != null && b != null ? teto4((a + b + MARGEM_ENCAIXE) * s2) : null;
      }
      /* col = a coluna (o ramal entra nela); sem col, a ventilação individual: sobe até a altura de saída, com o terminal próprio */
      function furaViga(segsX, r) {
        if (!_vigasV) _vigasV = arr(obstTodos.vigas).filter(function (v) { return !idsBald[v.id] && isFinite(num(v.topo, NaN)) && !(v.cinta && HR() && HR().cintaPassa && HR().cintaPassa(Math.round(r * 2000), par)); });   // hid:ok raio em m → DN em mm
        var n = 0; _vigasV.forEach(function (v) {
          var vt = num(v.topo, 0), vb = vt - num(v.altura, 0);
          if (segsX.some(function (sg) { return d2(sg.a, sg.b) <= RAIO_VERT && Math.max(sg.a.y, sg.b.y) > vb + EPS && Math.min(sg.a.y, sg.b.y) < vt - EPS && distSeg(sg.a, v.p1, v.p2) <= num(v.largura, 0) / 2 + r + EPS; })) n++;
        });
        return n;
      }
      /* ⚠ A PRIMEIRA SUBIDA RECUA NA PAREDE (27/12/2026, bancada de duas cubas): com a prumada de água entre as duas ventilações, o ramal que liga a segunda na primeira só passa atrás da
         água na camada funda, e a primeira estava no eixo: faltava perna para os dois joelhos e nascia um segundo furo no telhado. A subida inteira (tubos no mesmo prumo, a perna que chega
         nela pela normal da parede e o terminal) vai para a camada funda; só fica se a segunda liga nela, senão volta para o lugar */
      function recuarColuna(tenta, serve) {
        var w = melhor.w; if (!w || !coluna) return null;
        var Lw = d2(w.p1, w.p2), n = { x: -(w.p2.z - w.p1.z) / Lw, z: (w.p2.x - w.p1.x) / Lw }, O = { x: coluna.p1.x, z: coluna.p1.z }, s0 = (O.x - w.p1.x) * n.x + (O.z - w.p1.z) * n.z;
        var pts = [], pode = true, meus = [];
        novas.forEach(function (o) {
          if (o.op === "peca") { if (d2(o, O) <= B.TOL && o.peca === "terminal_ventilacao") pts.push(o); return; }
          if (o.op !== "trecho" || o.sistema !== "ventilacao") return;
          var a = d2(o.p1, O) <= B.TOL, b = d2(o.p2, O) <= B.TOL; if (!a && !b) return;
          meus.push(o);
          if (a) pts.push(o.p1); if (b) pts.push(o.p2);
          if (a !== b) { var L = d2(o.p1, o.p2), sn = Math.abs((o.p2.x - o.p1.x) * n.x + (o.p2.z - o.p1.z) * n.z); if (L < EPS || sn < L - B.TOL) pode = false; }   /* a perna que corre ao longo da parede entortaria */
        });
        if (!pode || !pts.length) return null;
        function anda(d) { pts.forEach(function (p) { p.x = r4(p.x + n.x * d); p.z = r4(p.z + n.z * d); }); }
        /* ⚠ O RECUO TAMBÉM GUARDA OS 10 CM DA ÁGUA (28/12/2026, casa com a prumada da caixa ao lado do banheiro): a subida era escolhida longe da água e o recuo, que só olhava a folga de
           montagem, a trazia 4 cm para perto: 7,8 cm da prumada. Correndo junto valem os 10 cm; cruzando, os 3 cm de cruzaLivre. */
        function semLivre(o, t2) {
          var d = H._int.segSeg3(o.p1, o.p2, t2.p1, t2.p2) - raio(num(o.dn, 0)) - raio(num(t2.dn, 0));
          if (d < geo(par, "folga") - EPS) return true;
          if (!/^agua/.test(String(t2.sistema || "")) || cruzaLivre({ a: o.p1, b: o.p2 }, t2, d)) return false;
          return d < geo(par, "afastamento") - EPS;
        }
        var res = null;
        var fundo = r4(num(w.espessura, 0) / 2 - raio(dnV) - COBRE_CAMADA);   /* o mais fundo que o DN da subida cabe na parede (DN 50 na de 15 cm: 4,5 cm do eixo) */
        [fundo, -fundo, CAMADA_PAREDE, -CAMADA_PAREDE].some(function (alvo) {
          if (fundo < CAMADA_PAREDE - EPS) return false;
          var antes = pts.map(function (p) { return { x: p.x, z: p.z }; });
          anda(alvo - s0);
          var pM = pernaMinima(raio(dnV)), curta = pM != null && meus.some(function (o) { var L = d2(o.p1, o.p2); return L > RAIO_VERT && L < pM - EPS; });
          var toca = curta || outros.some(function (t2) { return t2.p1 && t2.p2 && t2.sistema !== "ventilacao" && meus.some(function (o) { return o.id !== coluna.id && d2(o.p1, o.p2) > RAIO_VERT ? false : semLivre(o, t2); }); });
          _bateMemo = {}; _bateN = 0; _ctxUlt = null;   /* a memória das batidas é do lugar antigo */
          var b = toca ? null : tenta();
          if (serve(b)) { res = b; return true; }
          pts.forEach(function (p, i) { p.x = antes[i].x; p.z = antes[i].z; });
          _bateMemo = {}; _bateN = 0; _ctxUlt = null;
          return false;
        });
        return res;
      }
      /* ⚠ CRUZAR NÃO É CORRER JUNTO (27/12/2026): os 10 cm são de tubos em paralelo (js/hidcriterios.js interferencia.afastamento); a ventilação que cruza a água fria com 3 cm livres não
         conta como encostada. Sem isto a subida escolhia andar 90 cm colada na prumada de água, porque a nota das duas era igual */
      function cruzaLivre(sg, t2, f) {
        var L1 = d3(sg.a, sg.b), L2 = d3(t2.p1, t2.p2); if (L1 < EPS || L2 < EPS) return false;
        return f >= 0.03 - EPS && Math.abs((sg.b.x - sg.a.x) * (t2.p2.x - t2.p1.x) + (sg.b.y - sg.a.y) * (t2.p2.y - t2.p1.y) + (sg.b.z - sg.a.z) * (t2.p2.z - t2.p1.z)) / (L1 * L2) < Math.SQRT1_2;   // hid:ok 3 cm: a folga de montagem do auditor
      }
      function bateSemCruzar(segs, r, exceto, tomada) {
        var foraC = {}, n = 0;
        outros.forEach(function (t2) {
          if (t2.sistema !== "agua_fria" || !t2.p1 || !t2.p2 || t2.id == null) return;
          var so = false; if (d3(t2.p1, t2.p2) < EPS) return;
          var ok = segs.every(function (sg) {
            var f = H._int.segSeg3(sg.a, sg.b, t2.p1, t2.p2) - r - raio(num(t2.dn, 0)); if (f >= geo(par, "afastamento") - EPS) return true;
            if (d3(sg.a, sg.b) < EPS) return true;
            so = true;
            return cruzaLivre(sg, t2, f);
          });
          if (so && ok) { foraC[t2.id] = 1; n++; }
        });
        if (!n) return true;
        var o0 = outros; outros = outros.filter(function (t2) { return !foraC[t2.id]; }); _cruzaK = "|x" + Object.keys(foraC).sort().join(",");
        try { return bateEm(segs, r, exceto, tomada); } finally { outros = o0; _cruzaK = ""; }
      }
      function ventNaDescida(q, dnR, yTopo, col, dnFimV) {
        var melhorV = null;
        /* perf 16/11/2026 (modo rápido, destinos do usuário): só as 3 descidas mais perto do desconector */
        (par.rapido ? q.cam.slice().sort(function (x, y) { return x.s0 - y.s0; }).slice(0, 3) : q.cam).forEach(function (c) {
          var t = c.e.t, dh = d2(t.p1, t.p2); if (dh > RAIO_VERT || !(t.p1.y > t.p2.y)) return;
          var w = paredes.filter(function (pw) { return distSeg(t.p1, pw.p1, pw.p2) + raio(dnR) <= num(pw.espessura, 0) / 2 + EPS && num(pw.espessura, 0) >= 2 * raio(dnR); })[0]; if (!w) return;
          var Lw = d2(w.p1, w.p2), u0 = { x: (w.p2.x - w.p1.x) / Lw, z: (w.p2.z - w.p1.z) / Lw }, fundo = t.p2.y + geo(par, "chanfro");
          /* a subida pode correr no eixo da parede ou numa das camadas ao lado dele (passa atrás do tubo de água da parede): a derivação da junção gira em volta do tubo vertical */
          /* a descida do aparelho pode ter dois trechos no mesmo prumo (a união do par de cubas): a junção da ventilação sai dela, não bate nela */
          var mesmaDescida = {}; trs.forEach(function (u) { if (d2(u.p1, u.p2) <= RAIO_VERT && d2(u.p1, t.p1) <= RAIO_VERT) mesmaDescida[u.id] = 1; });
          var nW = { x: -u0.z, z: u0.x }, s0n = (t.p1.x - w.p1.x) * nW.x + (t.p1.z - w.p1.z) * nW.z, cam0 = num(w.espessura, 0) / 2 - raio(dnR) - COBRE_CAMADA, cams = [0];
          [CAMADA_VENT, -CAMADA_VENT, CAMADA_FUNDA, -CAMADA_FUNDA].forEach(function (cv) { if (Math.abs(cv) <= cam0 + EPS) cams.push(cv); });
          /* ⚠ PAREDE DIVIDIDA COM O VIZINHO (27/12/2026, pia de um lado e tanque do outro): no eixo da parede de 15 cm a ventilação DN 50 encostava no ramal de água do aparelho do outro
             lado. Com louça atrás, ela sobe na metade da parede do próprio aparelho (a mesma camada da descida dele) */
          var ladoV = s0n > EPS ? 1 : (s0n < -EPS ? -1 : 0), vizAtras = !!ladoV && arr(estado.familias).some(function (f) {
            if (!f || ids.indexOf(String(f.id)) >= 0 || String(f.famId).indexOf("hid-") !== 0 || Math.abs(num(f.y, 0) - piso) > 2) return false;   // hid:ok 2 m: o mesmo pavimento
            var nf = ((f.x - w.p1.x) * nW.x + (f.z - w.p1.z) * nW.z) * ladoV, tf = (f.x - w.p1.x) * u0.x + (f.z - w.p1.z) * u0.z;
            return nf < 0 && -nf <= num(w.espessura, 0) / 2 + 0.6 && tf > 0 && tf < Lw;   // hid:ok 60 cm: a louça encostada na outra face
          });
          if (vizAtras && Math.abs(s0n) <= cam0 + EPS && cams.indexOf(r4(s0n)) < 0) cams.push(r4(s0n));
          /* a camada da própria coluna: o ramal chega reto nela, sem perna curta atravessada na parede */
          if (col) { var camC = r4((col.p1.x - w.p1.x) * nW.x + (col.p1.z - w.p1.z) * nW.z); if (Math.abs(camC) <= cam0 + EPS && !cams.some(function (cv) { return Math.abs(cv - camC) < EPS; })) cams.push(camC); }
          for (var ys = chao4(t.p1.y - passo); ys >= fundo - EPS; ys = chao4(ys - passo)) [1, -1].forEach(function (sd) { cams.forEach(function (cam) { (par.rapido ? [0, 0.06] : [0, 0.03, 0.06, 0.09]).forEach(function (aH) {   // hid:ok a derivação mais longa, até afastar a subida do toco do ponto (cm)
            var sq = c.s0 + (t.p1.y - ys), lim = q.limite == null ? null : q.limite - w0, sMin = fatorDn != null && q.dn ? fatorDn * q.dn / 1000 : 0;
            if (lim != null && sq > lim + EPS) return;
            if (sq < sMin - EPS) return;
            var h = hVert(num(t.dn, 0), Math.round(dnR), { x: u0.x * sd, z: u0.z * sd }); if (h == null || ys + h >= ySaida) return;
            h = r4(h + aH);
            var dN = cam - s0n; if (Math.abs(dN) >= h) return;
            var dT = sd * Math.sqrt(h * h - dN * dN), u = { x: (u0.x * dT + nW.x * dN) / h, z: (u0.z * dT + nW.z * dN) / h };
            var T = { x: t.p1.x, y: ys, z: t.p1.z }, Eb = { x: r4(T.x + u.x * h), y: teto4(ys + h), z: r4(T.z + u.z * h) }, tE = (Eb.x - w.p1.x) * u0.x + (Eb.z - w.p1.z) * u0.z;
            if (tE < geo(par, "afastParede") || tE > Lw - geo(par, "afastParede")) return;
            /* o deitado corre sob o tubo de água da parede, se couber: acima do transbordamento (4.3.14 c) e, na falta, até o teto */
            var alturas = [], yMinT = minTransb != null ? minTransb : yTopo;
            if (col) for (var yA = yMinT; yA < yTopo - EPS; yA = r4(yA + geo(par, "chanfro"))) alturas.push(yA);
            alturas.push(yTopo);
            /* e, para não passar atrás do tubo de água (a 3 cm, abaixo do afastamento de projeto), a subida pode andar dentro da parede, baixa, até onde a água não corre */
            alturas.forEach(function (yAlvo) { DESLIZES_VENT.forEach(function (off) {
              if (off && pernaMinima(raio(dnR)) != null && Math.abs(off) < pernaMinima(raio(dnR)) - EPS) return;   /* o desvio deitado comporta os dois joelhos e as bolsas */
              var Q = { x: r4(Eb.x + u0.x * off), z: r4(Eb.z + u0.z * off) };
              if (off) { var tQ = (Q.x - w.p1.x) * u0.x + (Q.z - w.p1.z) * u0.z; if (tQ < geo(par, "afastParede") || tQ > Lw - geo(par, "afastParede")) return; }
              var yD = off ? teto4(Eb.y + (!CV && dnR > 40 + EPS ? Math.max(PERNA_DESVIO_VENT, pernaMinima(raio(dnR)) || 0) : PERNA_DESVIO_VENT)) : Eb.y, yD2 = off ? teto4(yD + Math.abs(off) * ac) : Eb.y;
              var top = { x: Q.x, y: teto4(yAlvo), z: Q.z }; if (top.y <= yD2 + geo(par, "margemNo")) return;
              var extra = col ? ateColuna(col)(top) : { segs: [], L: 0, exceto: [] }; if (!extra) return;
              /* a perna deitada até a coluna, entre o joelho e o tê: na camada ao lado da coluna (7,5 cm) as peças se sobrepunham (lavatório do lavabo a 30 cm) */
              var pMinV = col ? pernaMinima(raio(dnR), raio(num(col.dn, dnR))) : null;
              if (pMinV != null && extra.segs.some(function (sg) { return d2(sg.a, sg.b) < pMinV - EPS; })) return;
              var segs = off ? [{ a: T, b: Eb }, { a: Eb, b: { x: Eb.x, y: yD, z: Eb.z } }, { a: { x: Eb.x, y: yD, z: Eb.z }, b: { x: Q.x, y: yD2, z: Q.z } }, { a: { x: Q.x, y: yD2, z: Q.z }, b: top }] : [{ a: T, b: Eb }, { a: Eb, b: top }];
              /* individual: dentro da parede o tubo segue no DN do ramal; a redução para o DN do terminal fica acima do teto, fora da parede (rente à face ela não cabe: M2 da revisão 09/11/2026) */
              if (!col && dnFimV > dnR + EPS && tetoA.y > segs[segs.length - 1].a.y + geo(par, "margemNo") && tetoA.y < top.y - geo(par, "margemNo")) { var ult = segs.pop(), yCorte = r4(tetoA.y); segs.push({ a: ult.a, b: { x: ult.a.x, y: yCorte, z: ult.a.z } }); segs.push({ a: { x: ult.a.x, y: yCorte, z: ult.a.z }, b: ult.b }); }
              /* perf 15/11/2026: a nota só sobe com a colisão (+PESO_BATE_AFAST ou descarte): sem ela já não vence a melhor, pula as conferências caras */
              if (melhorV) { var atende0 = 0; desc.forEach(function (q2) { var cq = q2.cam.filter(function (x) { return x.e === c.e; })[0]; if (!cq) return; var L20 = cq.s0 + (t.p1.y - ys); if (q2.limite == null || L20 <= q2.limite + EPS) atende0++; });
                if (-atende0 * 100 + extra.L + Math.abs(off) + (off ? geo(par, "pesoCurva") * 2 : 0) + (top.y - Eb.y) * 0.01 + sq * 0.01 - 1e-9 >= melhorV.nota - EPS) return; }
              var todas = segs.concat(extra.segs), tom = { trecho: t.id, col: mesmaDescida, P: T, zona: raio(num(t.dn, 0)) + 2 * raio(dnR) + geo(par, "folga") };
              /* ⚠ PORTA E JANELA TAMBÉM AQUI (23/12/2026, banheiro com janela na parede hidráulica): só a subida pelo ramal conferia o vão; a tomada na descida do lavatório subia no
                 meio da janela (critério 10/100). Sem lugar fora do vão, devolve nada e quem chama tenta os outros caminhos ou diz a pendência */
              if (cortaAbertura(todas, raio(dnR))) return;
              if (bateProprio(todas, raio(dnR)) || bateDuro(todas, raio(dnR), extra.exceto, tom)) return;
              var pertoDaDescida = bateEm(todas, raio(dnR), extra.exceto, tom);
              if (pertoDaDescida && col) pertoDaDescida = bateSemCruzar(todas, raio(dnR), extra.exceto, tom);
              var perto = pertoDaDescida || (!col && dnFimV > 0 && bateEm(segs.slice(-1), raio(dnFimV), null, tom));
              /* quem mais esta tomada atende (a outra cuba do par): o limite da norma, sem a margem de projeto de quem escolhe a tomada; uma ventilação só vale mais que os centímetros da margem */
              var dists = [], atende = 0;
              desc.forEach(function (q2) { var cq = q2.cam.filter(function (x) { return x.e === c.e; })[0]; if (!cq) return; var L2 = cq.s0 + (t.p1.y - ys), ok2 = q2.limite == null || L2 <= q2.limite + EPS; if (ok2) atende++; dists.push({ ref: q2.ref, el: q2.el || q2.ref, L: r4(L2), limite: q2.limite, dn: q2.dn, ok: ok2 }); });
              /* sem saída (a parede de 15 cm com a água correndo nela), o mais longe da água que der */
              var fAgua = !perto ? 0 : outros.reduce(function (mn, t2) { if (t2.sistema !== "agua_fria") return mn; return todas.reduce(function (m2, sg) { var fA = H._int.segSeg3(sg.a, sg.b, t2.p1, t2.p2) - raio(dnR) - raio(num(t2.dn, 0)); return cruzaLivre(sg, t2, fA) ? m2 : Math.min(m2, fA); }, mn); }, geo(par, "afastamento"));
              /* a peça do telhado ou a viga que passa em cima desta parede: subir por outra camada (ou ao lado) em vez de furá-la de cima a baixo (26/12/2026; a cinta não conta) */
              var semCimaD = andaresCima.length > 0 && !col && soltoEmCima(top, raio(dnR)), noResD = reservAlto.length > 0 && furaReservatorio(todas, raio(dnR));
              var nota = (noResD ? PESO_SEM_PAREDE_EM_CIMA / 2 : 0) + (semCimaD ? PESO_SEM_PAREDE_EM_CIMA : 0) + (vizAtras ? Math.max(0, 0.02 - cam * ladoV) * 100 : 0) + furaViga(segs, raio(dnR)) * PESO_FURA_VIGA - atende * 100 + (perto ? PESO_BATE_AFAST + (geo(par, "afastamento") - fAgua) * 100 : 0) + extra.L + Math.abs(off) + (off ? geo(par, "pesoCurva") * 2 : 0) + (top.y - Eb.y) * 0.01 + sq * 0.01;   // hid:ok pesos da escolha: atender os dois sifões, sem encostar na água, depois o comprimento
              if (!melhorV || nota < melhorV.nota - EPS) melhorV = { c: { P: T, trecho: t.id, dnEs: num(t.dn, 0), ref: q.ref, dists: dists, s: sq }, q: { x: Q.x, z: Q.z }, canto: null, yC: Eb.y, yW: Eb.y, Lh: 0, top: top, bate: perto, livreAgua: fAgua, nota: nota, extra: extra, segs: segs, w: w, semCima: semCimaD, hTe: r4(Eb.y - ys), desvio: Math.abs(off), angMenor: true, faltaEncaixe: 0, faltaOnde: 0, falta0: 0, aclive: ac };
            }); });
          }); }); });
        });
        return melhorV;
      }
      /* ⚠ 26/12/2026 (casa do exemplo, tanque ao lado da espera da máquina): o ÚLTIMO recurso antes de "ponha à mão". O deitado sob o piso esbarrava na espera da máquina e o motor
         desistia; pela descida do próprio aparelho (junção de 45°, NBR 8160 4.3.16 a) a ventilação sobe dentro da parede. Só entra onde antes sobrava pendência: até a coluna e, sem ela,
         com o terminal próprio. Atravessou a água (colisão física, não só perto) → não vale, a pendência fica */
      function ultimaDescida(q, d, dnR) {
        if (!q || q.caixa || q.bacia || !q.pt || dnR == null) return false;
        /* a perna até a coluna só vale dentro da parede: a coluna de outra parede levava o tubo pelo meio do cômodo, a um metro do piso */
        function vale(b) { return !!b && soltoNoAr(b.segs.concat(b.extra ? b.extra.segs : [])) <= geo(par, "margemNo") && !(b.bate && atravessaOutro(b.segs.concat(b.extra ? b.extra.segs : []), raio(dnR))); }
        var bU = coluna ? ventNaDescida(q, dnR, r4(Math.min(tetoA.y, coluna.p2.y) - geo(par, "margemNo") * 2 - raio(dnCol)), coluna) : null, idTu = null, dnTu = null;
        if (!vale(bU) || bU.bate) {
          dnTu = CV ? null : arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }).filter(function (x) { return x >= dnR - EPS; })[0];
          var bI = dnTu != null ? ventNaDescida(q, dnR, ySaida, null, dnTu) : null;
          if (vale(bI) && (!vale(bU) || !bI.bate)) { bU = bI; idTu = pr + "terminal" + (out.ventilacao.ramais.length + 2); } else if (!vale(bU)) return false;
        }
        var colU = emitir(bU, dnR, "ventilacao_ramal", idTu ? dnTu : null), fimU = colU.p2;
        if (idTu) novas.push({ op: "peca", id: idTu, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dnTu), x: r4(fimU.x), y: r4(fimU.y), z: r4(fimU.z), amb: ambId, ambParte: "ventilacao_ramal" });
        else bU.extra.segs.forEach(function (sg) { novas.push({ op: "trecho", id: pr + (++nV), sistema: "ventilacao", material: mat, dn: dnR, p1: { x: r4(sg.a.x), y: r4(sg.a.y), z: r4(sg.a.z) }, p2: { x: r4(sg.b.x), y: r4(sg.b.y), z: r4(sg.b.z) }, amb: ambId, ambParte: "ventilacao_ramal" }); fimU = sg.b; });
        var dU = bU.c.dists.filter(function (x) { return x.ref === d.ref; })[0], rU = { desconector: d.ref, dn: dnR, L: dU.L, limite: dU.limite, naDescida: true };
        if (idTu) { rU.dnTerminal = dnTu; rU.terminal = idTu; rU.individual = true; } else { rU.juncao = { x: r4(fimU.x), y: r4(fimU.y), z: r4(fimU.z) }; rU.tomada = { x: bU.c.P.x, z: bU.c.P.z, trecho: bU.c.trecho }; }
        out.ventilacao.ramais.push(rU); d.ramal = { dn: dnR, L: dU.L, individual: !!idTu };
        if (bU.bate) aviso("a ventilação de " + d.ref + " passa perto de outro tubo: confira", [d.el || d.ref], { tipo: "ajustar", ids: [d.el || d.ref] });
        decide("amb.ventilacao.na_descida", "Ventilação de " + d.ref + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), a " + f2(dU.L) + " m do sifão (máximo " + f2(dU.limite) + " m, DN " + dU.dn + "): sob o piso não havia caminho livre; sobe embutida na parede " + (idTu ? "até " + f2(hSaida) + " m do piso, com o terminal próprio." : "até a coluna."));
        return true;
      }
      melhor.c.dists.filter(function (d) { return !d.ok; }).forEach(function (d) {
        if (cobertos[d.ref]) { d.ramal = cobertos[d.ref]; return; }
        var q = desc.filter(function (x) { return x.ref === d.ref; })[0], cs = q ? candidatos(q, true) : [];
        if (par._tomadaPrev && par._tomadaPrev.ramais && par._tomadaPrev.ramais[d.ref]) { var tpR = par._tomadaPrev.ramais[d.ref], csP = cs.filter(function (c) { return String(c.trecho) === String(tpR.trecho) && Math.abs(c.P.x - tpR.x) <= 0.02 && Math.abs(c.P.z - tpR.z) <= 0.02; }); if (csP.length) cs = csP; }   /* o refazer do encaixe: o mesmo ponto do ramal de ventilação deste desconector */
        if (q && q.direto) {
          var dnRv = NR.dnVentRamal(0, 0, "ventilação: ramal de " + d.ref); dnRv = dnRv == null ? null : HRcomercial("ventilacao", dnRv);
          /* A1 (decisão do Rogério, 13/11/2026): no térreo, com a coluna DN 50 e a descida DN 50 (a união das cubas), a ventilação dela também é DN 50 inteira —
             só se o caminho DN 50 passa limpo (3 cm do esgoto, 10 cm da água); senão a Tabela 8, como antes */
          if (dnRv != null && !CV && num(dnV, 0) >= 50 && dnCol > dnRv + EPS && coluna && arr(q.cam).some(function (cq) { return num(cq.e.t.dn, 0) >= dnCol - EPS; })) {   // hid:ok DN do terminal de ventilação
            var yTq = r4(Math.min(tetoA.y, coluna.p2.y) - geo(par, "margemNo") * 2 - raio(dnCol)), bQ = ventNaDescida(q, dnCol, yTq, coluna);
            if (!limpoDesc(bQ, dnCol)) { bQ = ventNaDescida(q, dnCol, ySaida, null, dnCol); if (limpoDesc(bQ, dnCol)) bQ.individual50 = true; else bQ = null; }
            if (bQ) dnRv = dnCol;
          }
          var bV = bQ && !bQ.individual50 ? bQ : (dnRv != null && coluna && !(bQ && bQ.individual50) ? ventNaDescida(q, dnRv, r4(Math.min(tetoA.y, coluna.p2.y) - geo(par, "margemNo") * 2 - raio(dnCol)), coluna) : null);
          /* o ramal até a coluna não passa dentro da parede (o tubo da válvula da bacia): ventilação individual, subindo reta (NBR 8160: todo desconector ventilado) */
          var dnsTv = arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }), dnTv = dnRv == null ? null : dnsTv.filter(function (x) { return x >= dnRv - EPS; })[0];
          /* ⚠ UM FURO NO TELHADO SÓ (27/12/2026, pedido 210 do Rogério: a segunda ventilação desnecessária; bancada de duas cubas). Com o ramal de água baixo, a prumada dela fica entre as duas
             ventilações, e o ramal que ia de uma à outra passa a 3,8 cm dela: contava como encostado e nascia uma segunda subida até a cobertura. Cruzar a água com 3 cm livres é montagem comum */
          var cruzaBem = function (b) { return !!b && (!b.bate || num(b.livreAgua, 0) >= 0.03 - EPS); };   // hid:ok 3 cm livres: a folga de montagem do auditor
          if (!bQ && !cruzaBem(bV) && dnRv != null && coluna && !CV) {
            var bRec = recuarColuna(function () { return ventNaDescida(q, dnRv, r4(Math.min(tetoA.y, coluna.p2.y) - geo(par, "margemNo") * 2 - raio(dnCol)), coluna); }, cruzaBem);
            if (bRec) bV = bRec;
          }
          var cruzaOk = !!bV && !!bV.bate && cruzaBem(bV);
          if ((!bV || (bV.bate && !cruzaOk)) && dnRv != null && dnTv != null && !CV) {
            var bVi = bQ && bQ.individual50 ? bQ : ventNaDescida(q, dnRv, ySaida, null, dnTv);
            /* com ramal possível só encostando na água, a individual vale se passa limpa */
            if (bVi && (!bV || !bVi.bate)) {
              var colVi = emitir(bVi, dnRv, "ventilacao_ramal", dnTv), idTv = pr + "terminal" + (out.ventilacao.ramais.length + 2);
              novas.push({ op: "peca", id: idTv, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dnTv), x: r4(colVi.p2.x), y: r4(colVi.p2.y), z: r4(colVi.p2.z), amb: ambId, ambParte: "ventilacao_ramal" });
              var dVi = bVi.c.dists.filter(function (x) { return x.ref === d.ref; })[0];
              out.ventilacao.ramais.push({ desconector: d.ref, dn: dnRv, dnTerminal: dnTv, L: dVi.L, limite: dVi.limite, terminal: idTv, individual: true, naDescida: true });
              d.ramal = { dn: dnRv, L: dVi.L, individual: true };
              bVi.c.dists.forEach(function (x) { if (x.ok && x.ref !== d.ref) cobertos[x.ref] = { dn: dnRv, L: x.L, individual: true }; });
              if (bVi.bate) aviso("a ventilação individual de " + d.ref + " passa perto de outro tubo: confira", [d.el || d.ref], { tipo: "ajustar", ids: [d.el || d.ref] });
              decide("amb.ventilacao.individual", "Ventilação individual de " + bVi.c.dists.filter(function (x) { return x.ok; }).map(function (x) { return x.ref; }).join(", ") + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), a " + f2(dVi.L) + " m do sifão (máximo " + f2(dVi.limite) + " m, DN " + dVi.dn + "): o ramal até a coluna não cabe na parede; sobe embutido até " + f2(hSaida) + " m do piso, com o terminal próprio.");
              return;
            }
          }
          if (bV) {
            var subV2 = emitir(bV, dnRv, "ventilacao_ramal"), ultV2 = subV2.p2; bV.extra.segs.forEach(function (sg) { novas.push({ op: "trecho", id: pr + (++nV), sistema: "ventilacao", material: mat, dn: dnRv, p1: { x: r4(sg.a.x), y: r4(sg.a.y), z: r4(sg.a.z) }, p2: { x: r4(sg.b.x), y: r4(sg.b.y), z: r4(sg.b.z) }, amb: ambId, ambParte: "ventilacao_ramal" }); ultV2 = sg.b; });
            var dV = bV.c.dists.filter(function (x) { return x.ref === d.ref; })[0];
            out.ventilacao.ramais.push({ desconector: d.ref, dn: dnRv, L: dV.L, limite: dV.limite, naDescida: true, juncao: { x: r4(ultV2.x), y: r4(ultV2.y), z: r4(ultV2.z) }, tomada: { x: bV.c.P.x, z: bV.c.P.z, trecho: bV.c.trecho } });
            d.ramal = { dn: dnRv, L: dV.L };
            bV.c.dists.forEach(function (x) { if (x.ok && x.ref !== d.ref) cobertos[x.ref] = { dn: dnRv, L: x.L }; });
            if (bV.bate && !cruzaOk) aviso("o ramal de ventilação de " + d.ref + " passa perto de outro tubo: confira", [d.el || d.ref], { tipo: "ajustar", ids: [d.el || d.ref] });
            decide("amb.ventilacao.na_descida", "Ventilação de " + bV.c.dists.filter(function (x) { return x.ok; }).map(function (x) { return x.ref; }).join(", ") + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), a " + f2(dV.L) + " m do sifão (máximo " + f2(dV.limite) + " m, DN " + dV.dn + "), embutida na parede até a coluna.");
            return;
          }
        }
        var uq = out.caixaSifonada && out.caixaSifonada.id === d.ref ? num(out.caixaSifonada.uhc, 0) : 0, dnR = NR.dnVentRamal(0, uq, "ventilação: ramal de " + d.ref);
        if (dnR != null && !cs.length && ultimaDescida(q, d, HRcomercial("ventilacao", dnR))) return;
        if (dnR == null || !cs.length) { pend("amb.ventilacao." + d.ref, d.ref + (d.L == null ? " não passa pelo ponto da ventilação" : " a " + f2(d.L) + " m do ponto ventilado (máximo " + f2(d.limite) + " m, DN " + d.dn + ")") + " e não coube um ramal de ventilação próprio: ponha à mão", [d.el || d.ref], { tipo: "ajustar", ids: [d.el || d.ref] }); return; }
        dnR = HRcomercial("ventilacao", dnR);
        /* o ramal corre sob o teto e entra na coluna ABAIXO do topo dela (a junção precisa de coluna dos dois lados) */
        var yTopoR = r4(Math.min(tetoA.y, coluna.p2.y) - geo(par, "margemNo") * 2 - raio(dnCol)), bR = null;
        /* A1 (decisão do Rogério, 13/11/2026): no térreo, com a coluna já DN 50, o ramal tomado num tubo DN 50 (depois da caixa) também é DN 50 — até a coluna
           ou, sem caminho limpo até ela, individual até o terminal. Só com o caminho LIMPO (limpo50); senão segue a Tabela 8, como antes */
        if (!CV && num(dnV, 0) >= 50 && dnCol > dnR + EPS) {   // hid:ok DN do terminal de ventilação
          var bR50 = null, bT50 = null, cs50 = cs.filter(function (c) { return num(c.dnEs, 0) >= dnCol - EPS; });
          cs50.forEach(function (c) { var b = subida(c, raio(dnCol), function (qq) { return chao4(yTopoR - (Math.abs(qq.x - coluna.p1.x) + Math.abs(qq.z - coluna.p1.z)) * ac); }, ateColuna(coluna)); if (limpo50(b) && soltoNoAr(b.segs.concat(b.extra ? b.extra.segs : [])) <= geo(par, "margemNo") && (!bR50 || b.nota < bR50.nota - EPS)) bR50 = b; });
          if (!bR50) cs50.forEach(function (c) { var b = subida(c, raio(dnCol), function () { return ySaida; }, null, raio(dnCol)); if (limpo50(b) && (!bT50 || b.nota < bT50.nota - EPS)) bT50 = b; });
          /* sem subida limpa do ramal: na DESCIDA do aparelho (junção de 45°, NBR 8160 4.3.16 a), DN 50 inteiro — até a coluna ou individual */
          if (!bR50 && !bT50 && q && q.pt && !q.caixa && !q.bacia && arr(q.cam).some(function (cq) { return num(cq.e.t.dn, 0) >= dnCol - EPS; })) {
            var bD = ventNaDescida(q, dnCol, yTopoR, coluna);
            if (limpoDesc(bD, dnCol)) bR50 = bD;
            else { bD = ventNaDescida(q, dnCol, ySaida, null, dnCol); if (limpoDesc(bD, dnCol)) bT50 = bD; }
          }
          if (bR50) { bR = bR50; dnR = dnCol; }
          else if (bT50) {
            var colR5 = emitir(bT50, dnCol, "ventilacao_ramal", dnCol), idT5 = pr + "terminal" + (out.ventilacao.ramais.length + 2);
            novas.push({ op: "peca", id: idT5, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dnCol), x: r4(colR5.p2.x), y: r4(colR5.p2.y), z: r4(colR5.p2.z), amb: ambId, ambParte: "ventilacao_ramal" });
            var dT5 = bT50.c.dists.filter(function (x) { return x.ref === d.ref; })[0];
            out.ventilacao.ramais.push({ desconector: d.ref, dn: dnCol, dnTerminal: dnCol, L: dT5.L, limite: dT5.limite, terminal: idT5, individual: true });
            d.ramal = { dn: dnCol, L: dT5.L, individual: true };
            decide("amb.ventilacao.individual", "Ventilação individual de " + d.ref + " em DN " + dnCol + " inteira até o terminal (decisão de projeto 13/11/2026: depois da caixa, DN " + dnCol + "; sem redução no teto): o ramal até a coluna não tem caminho limpo; sobe embutido até " + f2(hSaida) + " m do piso (NBR 8160, desconector ventilado a " + f2(dT5.L) + " m).");
            return;
          }
        }
        if (!bR) cs.forEach(function (c) {
          var b = subida(c, raio(dnR), function (qq) { return chao4(yTopoR - (Math.abs(qq.x - coluna.p1.x) + Math.abs(qq.z - coluna.p1.z)) * ac); }, ateColuna(coluna));
          if (b && (!bR || b.nota < bR.nota - EPS)) bR = b;
        });
        /* ⚠ FRENTE H4 (21/10/2026): 2 pias/cubas na mesma parede — o ramal de água fria corre a parede inteira na altura do ramal e
           a descida da alimentação fica entre as pias e a coluna: o ramal de ventilação da pia de longe só chegava à coluna
           ATRAVESSANDO a água (a subida passava por dentro do ramal de água fria, "0 cm"; o deitado sob o teto cruzava a descida
           da alimentação). Sem coluna de ventilação do prédio (o térreo, com terminal próprio), o desconector que não chega na
           coluna sem bater ganha VENTILAÇÃO INDIVIDUAL: sobe (com o desvio dentro da parede, se preciso) até a altura de saída e
           termina no terminal de ventilação do catálogo (NBR 8160: todo desconector ventilado; o terminal fica acima da
           cobertura, conferido pelo RT como o da coluna). A ligação na coluna segue a preferida quando não bate. */
        /* … e o ramal que só chega correndo solto no ar (fora de parede, acima do piso) também não é o preferido: a individual sobe reta na parede */
        if ((!bR || bR.bate || soltoNoAr(bR.segs.concat(bR.extra ? bR.extra.segs : [])) > geo(par, "margemNo")) && !CV) {
          var bT = null;
          var dnsTr = arr(B.PECAS.terminal_ventilacao && B.PECAS.terminal_ventilacao.dns).map(Number).sort(function (a, b) { return a - b; }), dnTr = dnsTr.filter(function (x) { return x >= dnR - EPS; })[0];
          /* a coluna sobe no DN do terminal: a folga da água conta com o DN dela */
          cs.forEach(function (c) { var b = subida(c, raio(dnR), function () { return ySaida; }, null, dnTr != null ? raio(dnTr) : null); if (b && !b.bate && (!bT || b.nota < bT.nota - EPS)) bT = b; });
          if (bT && dnTr != null) {
            if (dnTr > dnR + EPS) cortarNoTeto(bT);
            var colR = emitir(bT, dnR, "ventilacao_ramal", dnTr), idTr = pr + "terminal" + (out.ventilacao.ramais.length + 2); encaixePend(bT);
            novas.push({ op: "peca", id: idTr, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dnTr), x: r4(colR.p2.x), y: r4(colR.p2.y), z: r4(colR.p2.z), amb: ambId, ambParte: "ventilacao_ramal" });
            var dT = bT.c.dists.filter(function (x) { return x.ref === d.ref; })[0];
            out.ventilacao.ramais.push({ desconector: d.ref, dn: dnR, dnTerminal: dnTr, L: dT.L, limite: dT.limite, terminal: idTr, individual: true });
            d.ramal = { dn: dnR, L: dT.L, individual: true };
            decide("amb.ventilacao.individual", "Ventilação individual de " + d.ref + " (DN " + dnR + ", terminal DN " + dnTr + "): o ramal até a coluna atravessaria a água fria da parede; sobe embutido até " + f2(hSaida) + " m do piso com o terminal de ventilação próprio (NBR 8160, desconector ventilado a " + f2(dT.L) + " m).");
            return;
          }
        }
        /* N2 da revisão 09/11/2026 (volta 2): o "perto" que é colisão física com a água (o tubo da válvula da bacia, o ramal DN 20) não vale: sem caminho limpo, fica a pendência (e o lavatório direto volta para a caixa) */
        if (bR && bR.bate && atravessaOutro(bR.segs.concat(bR.extra ? bR.extra.segs : []), raio(dnR))) bR = null;
        if (!bR && ultimaDescida(q, d, dnR)) return;
        if (!bR) { pend("amb.ventilacao." + d.ref, "ramal de ventilação de " + d.ref + ": sem caminho livre até a coluna — ponha à mão", [d.el || d.ref], { tipo: "ajustar", ids: [d.el || d.ref] }); return; }
        var sub = emitir(bR, dnR, "ventilacao_ramal"), ult = sub.p2; encaixePend(bR);
        bR.extra.segs.forEach(function (sg) { novas.push({ op: "trecho", id: pr + (++nV), sistema: "ventilacao", material: mat, dn: dnR, p1: { x: r4(sg.a.x), y: r4(sg.a.y), z: r4(sg.a.z) }, p2: { x: r4(sg.b.x), y: r4(sg.b.y), z: r4(sg.b.z) }, amb: ambId, ambParte: "ventilacao_ramal" }); ult = sg.b; });
        var dR = bR.c.dists.filter(function (x) { return x.ref === d.ref; })[0];
        out.ventilacao.ramais.push({ desconector: d.ref, dn: dnR, L: dR.L, limite: dR.limite, juncao: { x: r4(ult.x), y: r4(ult.y), z: r4(ult.z) }, tomada: { x: bR.c.P.x, z: bR.c.P.z, trecho: bR.c.trecho } });
        d.ramal = { dn: dnR, L: dR.L };
        if (bR.bate) aviso("o ramal de ventilação de " + d.ref + " passa perto de outro tubo: confira", [d.el || d.ref], { tipo: "ajustar", ids: [d.el || d.ref] });
      });
      if (melhor.semIni) aviso("ventilação ligada em ângulo menor (junção 45°) com o trecho inicial no aclive mínimo de " + f2(ac * 100) + " %: o enchimento sob o piso não deixa o aclive de " + f2(acIni * 100) + " % da NBR 8160 4.3.16 b 2 — aumente o rebaixo/enchimento ou leve a tomada para perto da parede", ids, { tipo: "parametro", campo: "alturaEnchimento" });
      var cx0 = melhor.c, sMin0 = fatorDn != null && desc[0].dn ? fatorDn * desc[0].dn / 1000 : null;
      decide("amb.ventilacao", "Ventilação DN " + dnV + " pela Tabela 8 da NBR 8160 (ramal de ventilação, grupo " + (temBacia ? "com" : "sem") + " bacia, " + uT + " UHC)" +
        (CV ? "" : "; coluna DN " + dnCol + (tab2 ? " pela Tabela 2 (ramal de esgoto DN " + dnEsgG + ", " + uT + " UHC ≤ " + tab2.uhc + ", " + f2(Ltot) + " m ≤ " + f2(tab2.Lmax) + " m para DN " + tab2.dn + ")" : " (Tabela 2 sem linha: pendente)") + (subiuTerm ? ", no menor DN que tem terminal de ventilação no catálogo" : "")) +
        ". Tomada no ramal de " + desc[0].ref + (desc[0].caixa && dBa ? " (caixa sifonada), antes da junção com o ramal da bacia," : "") + " a " + f2(cx0.s) + " m do desconector" + (sMin0 != null ? " (mínimo 2 × DN = " + f2(sMin0) + " m, 4.3.16 b 4" : " (") + (desc[0].limite != null ? "; máximo " + f2(desc[0].limite) + " m pela Tabela 1, DN " + desc[0].dn + ")" : ")") +
        (melhor.angMenor ? ", por junção 45° (sem espaço vertical sob o piso para a derivação a 90° com o tubo acima do ramal: ângulo menor, 4.3.16 b 2) e trecho inicial em aclive de " + f2(melhor.aclive * 100) + " %" + (acl2 == null ? " (o da 4.3.16 b 2 pendente)" : (melhor.semIni ? " (o de " + f2(acIni * 100) + " % da 4.3.16 b 2 não coube no enchimento: aviso)" : "")) + ", o restante a " + (acl == null ? "— (pendente)" : f2(acl) + " %")
                         : ", por tê 90° acima do eixo e trecho inicial em aclive de " + (acl == null ? "— (pendente)" : f2(acl) + " %")) +
        (CV ? ", subindo embutida no eixo da parede e correndo sob o teto até a coluna de ventilação " + CV.id + " (junção a " + f2(yJunta) + " m" + (minTransb != null ? "; mínimo " + f2(minTransb) + " m = topo do aparelho mais alto + a altura da tabela, fonte secundária" : "") + ")"
            : ", subindo embutida no eixo da parede até " + f2(hSaida) + " m do piso (altura de saída do projeto) com o terminal de ventilação DN " + dnCol + (rasg.length ? "; rasgo na(s) viga(s) " + rasg.map(function (x) { return x.viga; }).join(", ") + " a verificar com o projeto estrutural" : "")) + "; " +
        melhor.c.dists.map(function (d) { return d.ok ? d.ref + " a " + f2(d.L) + " m do ponto ventilado (máx. " + f2(d.limite) + " m, DN " + d.dn + ")" : d.ref + (d.ramal ? " com ramal de ventilação DN " + d.ramal.dn + " a " + f2(d.ramal.L) + " m dele" : " SEM ventilação (pendente)"); }).join("; ") + ".");
    }
  }
  function uniqB(cruz) { var o = []; cruz.forEach(function (q) { if (o.indexOf(q.b.id) < 0) o.push(q.b.id); }); return o.join(", "); }
  function HRcomercial(sis, dn) { var ds = (BI().MATERIAIS[BI().SISTEMAS[sis].material] || {}).dns || []; var ok = ds.filter(function (d) { return d >= dn - EPS; }); return ok.length ? ok[0] : dn; }
  /* ponto no eixo embutido da parede mais perto: projeção na face do lado do ponto + embutir para dentro */
  function projParede(p, w, emb) {
    var a = w.p1, b = w.p2, dx = b.x - a.x, dz = b.z - a.z, L = Math.sqrt(dx * dx + dz * dz); if (!(L > EPS)) return null;
    var ux = dx / L, uz = dz / L, t = (p.x - a.x) * ux + (p.z - a.z) * uz; if (t < 0 || t > L) return null;
    var nx = -uz, nz = ux, lado = (p.x - a.x) * nx + (p.z - a.z) * nz, s = lado >= 0 ? 1 : -1, off = num(w.espessura, 0) / 2 - emb;
    /* o ponto está dentro da parede: só serve para o EIXO (a ventilação que sai do ramal que corre sob a parede sobe ali mesmo) */
    if (Math.abs(lado) < num(w.espessura, 0) / 2 && emb < num(w.espessura, 0) / 2 - EPS) return null;
    return { x: r4(a.x + ux * t + nx * s * off), z: r4(a.z + uz * t + nz * s * off) };
  }
  /* até onde sobe o ventilador: cobertura do modelo + terminal da 8160; sem cobertura, para no teto e pende */
  /* ACLIVE DA VENTILAÇÃO GARANTIDO NO FIM DO TRAÇADO (17/11/2026, prova no projeto real copiado: "ventilação horizontal com 0,97% (mínimo 1%)"): a cota do fim do deitado é
     calculada sobre o comprimento previsto e, depois do ambiente, uma etapa do traçado desloca a ponta do tubo em 4 cm no plano (a tomada acompanha o ramal de esgoto) — o trecho saía mais
     comprido que o da conta e com 0,9686 % < o mínimo da NBR 8160 (4.3.9). Sobre as ops FINAIS do lote, o trecho horizontal de ventilação que sobe para p2 e ficou abaixo do mínimo sobe p2
     (arredondando PARA CIMA, 4 casas) e leva junto o que nasce nessa ponta (o trecho seguinte e o terminal). O mínimo vem do HidNormas (es8160.ventilacao_regras.aclive_min_pct); sem a
     tabela, nada é mexido. Devolve quantos trechos subiu. */
  function garantirAcliveVent(ops, aclPct, opc) {
    opc = opc || {};
    if (aclPct == null) { var N0 = NN(); try { var c0 = N0 && N0.contexto ? N0.contexto().consulta("es8160.ventilacao_regras", { parametro: "aclive_min_pct" }, "valor", "ventilação: aclive mínimo (garantia no fim do traçado)") : null; aclPct = c0 && c0.ok ? num(c0.valor, null) : null; } catch (e0) { aclPct = null; } }
    if (aclPct == null || !isFinite(Number(aclPct))) return 0;
    var ac = Number(aclPct) / 100, n = 0, TOLP = 1e-4, todos = arr(ops), noModelo = arr(opc.estado && opc.estado.instalacoes && opc.estado.instalacoes.trechos), pend = arr(opc.pendencias) === opc.pendencias ? opc.pendencias : [], recusados = {};   // hid:ok tolerância de ponta coincidente (0,1 mm)
    function igual(a, b) { return Math.abs(a.x - b.x) < TOLP && Math.abs(a.z - b.z) < TOLP && Math.abs(a.y - b.y) < TOLP; }
    /* quem toca a ponta: trechos/peças das ops e trechos que já estavam no modelo. Só mexe se TUDO que toca for ventilação do traçado (ops); do usuário (modelo) ou de outro sistema → pendência */
    function tocam(o, ponto) {
      var r = { vent: [], estranho: [] };
      todos.forEach(function (q) {
        if (!q || q === o) return;
        if (q.op === "trecho" && q.p1 && q.p2) { var t1 = igual(q.p1, ponto), t2 = igual(q.p2, ponto); if (t1 || t2) (q.sistema === "ventilacao" ? r.vent : r.estranho).push({ q: q, p1: t1, p2: t2 }); }
        if (q.op === "peca" && igual(q, ponto)) (q.sistema === "ventilacao" ? r.vent : r.estranho).push({ q: q, peca: true });
      });
      noModelo.forEach(function (t) { if (t && t.p1 && t.p2 && (igual(t.p1, ponto) || igual(t.p2, ponto)) && t.sistema) r.estranho.push({ q: t, modelo: true }); });
      return r;
    }
    for (var volta = 0, mudou = true; mudou && volta < 10; volta++) {   // hid:ok guarda: no máximo 10 passadas (a subida de uma ponta pode reduzir o aclive do trecho seguinte)
      mudou = false;
      todos.forEach(function (o) {
        if (!(o && o.op === "trecho" && o.sistema === "ventilacao" && o.p1 && o.p2) || recusados[o.id]) return;
        var dx = o.p2.x - o.p1.x, dz = o.p2.z - o.p1.z, L = Math.sqrt(dx * dx + dz * dz);
        if (L < 0.05 || o.p2.y - o.p1.y <= TOLP) return;   // hid:ok vertical (L ~ 0), plano ou descendo: não é o deitado em aclive deste traçado
        var preciso = teto4(o.p1.y + L * ac + 1e-9);   // hid:ok margem numérica
        if (o.p2.y >= preciso - 1e-9) return;
        var antigo = { x: o.p2.x, y: o.p2.y, z: o.p2.z }, tc = tocam(o, antigo);
        if (tc.estranho.length) { recusados[o.id] = 1; pend.push({ chave: "ta.aclive_ventilacao", texto: "a ventilação " + o.id + " ficou com aclive abaixo do mínimo da NBR 8160 (4.3.9), mas a ponta toca " + tc.estranho.map(function (x) { return String(x.q.id) + (x.modelo ? " (do modelo)" : ""); }).join(", ") + ": não mexi — suba a ponta à mão", elementos: [o.id] }); return; }
        o.p2.y = preciso; n++; mudou = true;
        tc.vent.forEach(function (x) { if (x.peca) x.q.y = preciso; else { if (x.p1) x.q.p1.y = preciso; if (x.p2) x.q.p2.y = preciso; } });
      });
    }
    return n;
  }
  /* ⚠ ESGOTO É ÁRVORE (15/11/2026, auditoria do PDF real: "o esgoto se divide no nó (2 saídas)" e "o esgoto tem um ciclo"). A MESMA regra de sentido do HidES (trecho vertical: do alto para
     baixo; horizontal: p1 → p2): cada nó tem UMA saída a jusante e a rede não fecha anel. arvoreEsgoto() só mede; garantirArvore() corrige SÓ o que o TRAÇADO criou (`novas`), nunca o trecho
     do usuário: (a) 2ª saída num nó com um trecho novo que SOBE (p2 acima de p1 = desenhado ao contrário) → o trecho novo é invertido e entra como afluente; (b) anel → sai o trecho novo
     que fecha o anel (o último criado); cada correção vira aviso. Sem correção possível o aviso do HidES continua dizendo. */
  function arvoreEsgoto(estado, avaliarFam) {
    var B = BI(), Gr = dep("HidGrafo", "./hidgrafo.js"); if (!B || !Gr) return null;
    var G = Gr.montar(B.rede(estado, avaliarFam), estado, ["esgoto"]), sai = {}, ent = {}, de = {}, para = {};
    G.ordemN.forEach(function (id) { sai[id] = []; ent[id] = []; });
    G.ordemA.forEach(function (eid) {
      var e = G.arestas[eid], a = e.a, b = e.b;
      if (e.vertical) { if (G.nos[e.a].y < G.nos[e.b].y) { a = e.b; b = e.a; } }
      de[eid] = a; para[eid] = b; sai[a].push(eid); ent[b].push(eid);
    });
    var grau = {}, fila = [], topo = 0;
    G.ordemN.forEach(function (id) { grau[id] = ent[id].length; if (!grau[id]) fila.push(id); });
    while (fila.length) { var n0 = fila.shift(); topo++; sai[n0].forEach(function (eid) { if (--grau[para[eid]] === 0) fila.push(para[eid]); }); }
    var restam = {}; G.ordemN.forEach(function (id) { if (grau[id] > 0) restam[id] = 1; });
    return { G: G, sai: sai, de: de, para: para, divide: G.ordemN.filter(function (id) { return sai[id].length > 1; }), restam: restam, nRestam: G.ordemN.length - topo, ok: G.ordemN.length === topo && !G.ordemN.some(function (id) { return sai[id].length > 1; }) };
  }
  function garantirArvore(opsBase, novas, avaliarFam) {
    var out = { avisos: [], invertidos: [], removidos: [] }, B = BI(), E = BE(); if (!B || !E) return out;
    var ehNovo = function (o) { return o && o.op === "trecho" && o.sistema === "esgoto" && o.ambParte === "rota"; };
    for (var volta = 0; volta < 6; volta++) {   // hid:ok guarda: no máximo 6 correções por traçado
      var A; try { A = arvoreEsgoto(E.aplicar(opsBase.concat(novas)), avaliarFam); } catch (e) { A = null; }
      if (!A || A.ok) break;
      var ids = {}; novas.forEach(function (o) { if (ehNovo(o)) ids[String(o.id)] = o; });
      var feito = false;
      A.divide.forEach(function (n) {
        if (feito) return;
        A.sai[n].forEach(function (eid) {
          if (feito) return;
          var ar = A.G.arestas[eid], op = ids[String(ar.trecho).replace(/b$/, "")];
          if (!op || ar.vertical || !(op.p2.y > op.p1.y + 1e-4)) return;   // hid:ok só o trecho NOVO, horizontal, desenhado subindo (ao contrário)
          var t = op.p1; op.p1 = op.p2; op.p2 = t; if (op.continua === "p1") op.continua = "p2"; else if (op.continua === "p2") op.continua = "p1";
          out.invertidos.push(String(op.id)); out.avisos.push("esgoto: o nó " + n + " tinha duas saídas; o trecho " + op.id + " (do traçado) estava desenhado ao contrário e foi invertido — agora entra como afluente"); feito = true;
        });
      });
      if (feito) continue;
      if (A.nRestam > 0) {
        var cand = null;
        for (var i = novas.length - 1; i >= 0 && !cand; i--) {
          var o = novas[i]; if (!ehNovo(o)) continue;
          var ed = A.G.ordemA.filter(function (eid) { return String(A.G.arestas[eid].trecho).replace(/b$/, "") === String(o.id); });
          if (ed.length && ed.some(function (eid) { return A.restam[A.de[eid]] && A.restam[A.para[eid]]; })) cand = i;
        }
        if (cand != null) { var rm = novas.splice(cand, 1)[0]; out.removidos.push(String(rm.id)); out.avisos.push("esgoto: o trecho " + rm.id + " (do traçado) fechava um ANEL na rede (o esgoto tem de ser árvore) e foi retirado — confira a ligação desse ponto"); continue; }
      }
      break;
    }
    return out;
  }
  function topoVentilacao(estado, piso, teto, NR) {
    var cobs = arr(estado.coberturas), tels = arr(estado.telhados), y = null, origem = "";
    cobs.forEach(function (cb) { arr(cb.planos).forEach(function (p) { var yt = num(p.cy, NaN) + num(p.espessura, 0) / 2; if (isFinite(yt) && (y == null || yt > y)) { y = yt; origem = "cobertura " + cb.id; } }); });
    tels.forEach(function (t) { var yt = num(t.cumeeira, num(t.topo, NaN)); if (isFinite(yt) && (y == null || yt > y)) { y = yt; origem = "telhado " + t.id; } });
    if (y != null && y > piso) {
      var ac = NR.terminal("acima_cobertura_min", "ventilação: terminal acima da cobertura");
      if (ac == null) return { y: y, origem: origem + " (terminal pendente)", pend: { chave: "es8160.terminal_ventilacao", motivo: "altura do terminal acima da cobertura sem tabela" } };
      return { y: y + ac, origem: origem + " + " + f2(ac) + " m (NBR 8160, 4.3.6)" };
    }
    /* sem cobertura/telhado no modelo: o terminal fica o mínimo da 8160 acima do TOPO MAIS ALTO da obra (parede ou laje) — a
       pendência continua: o telhado real pode passar disso */
    var topos = arr(estado.caixas).filter(function (c) { return c && (c.tipo === "parede" || c.tipo === "laje"); }).map(function (c) { return c.cy + num(c.altura, 0) / 2; });
    var ac2 = NR.terminal("acima_cobertura_min", "ventilação: terminal acima da cobertura");
    if (topos.length && ac2 != null) {
      var yMax = Math.max.apply(null, topos);
      return { y: r4(yMax + ac2), origem: "topo da parede/laje mais alta (" + f2(yMax) + " m) + " + f2(ac2) + " m (NBR 8160, 4.3.6)", pend: { chave: "amb.cobertura", motivo: "o modelo não tem cobertura/telhado: o terminal da ventilação ficou " + f2(ac2) + " m acima do topo da parede/laje mais alta (" + f2(yMax) + " m) — confira com o telhado real (NBR 8160, 4.3.6)" } };
    }
    return { y: teto.y, origem: teto.origem, continua: true, pend: { chave: "amb.cobertura", motivo: "o modelo não tem cobertura/telhado sobre o ambiente: o ventilador parou no teto (" + f2(teto.y) + " m) — prolongue até acima da cobertura (NBR 8160, 4.3.6)" } };
  }

  var HidAmbiente = { VERSAO: 1, GEO_AMB: GEO_AMB, garantirAcliveVent: garantirAcliveVent, ligar: ligarComTvp, caimento: function (e) { var p = {}, q = {}; Object.keys((e && e.parametros) || {}).forEach(function (k) { p[k] = e.parametros[k]; }); p.soCaimento = true; Object.keys(e || {}).forEach(function (k) { q[k] = e[k]; }); q.parametros = p; return ligar0(q).caimento || null; }, conferirLote: conferirLote, membros: membros, duplicados: duplicados, tipoDisp: tipoDisp, dispositivosFamilia: dispositivosFamilia, _int: { batidasDoCaminho: batidasDoCaminho, arvoreEsgoto: arvoreEsgoto, garantirArvore: garantirArvore, pendenciaBarraDireto: pendenciaBarraDireto, vivas: vivas, localCaixa: localCaixa, pecaCaixa: pecaCaixa, esperaFora: esperaFora, esperaDepoisDosAparelhos: esperaDepoisDosAparelhos, grafoEs: grafoEs, projParede: projParede, limpeza: limpeza, noPavimento: noPavimento, topoVentilacao: topoVentilacao, verticais: verticais } };
  global.HidAmbiente = HidAmbiente;
  if (typeof module !== "undefined" && module.exports) module.exports = HidAmbiente;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
