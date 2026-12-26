/* =====================================================================
 * hidtransformar.js — COPIAR / ESPELHAR / GIRAR / MATRIZ / MOVER LEVANDO OS TUBOS (F2 da noite de 01/12/2026). Motor PURO, ES5, Node-testável.
 * Global: HidTransformar. A fiação é do js/bimprecisao.js (opTransformarInst / opMatrizInst) e do js/bimprecisaoui.js.
 *
 * POR QUE. Os comandos MV, CO, MM, RO e AR do js/bimprecisao.js só enxergavam parede, laje, família... O tubo, a caixa, a peça e o registro
 * modelados à mão (js/biminst.js: ops "trecho", "peca", "acessorio") ficavam onde estavam: o projetista desenhava o banheiro, copiava a
 * louça para o outro banheiro e os tubos não vinham. Aqui a seleção inteira (louças + tubos + peças + registros) anda junta, num lote só.
 *
 *   opsTransformar(estado, ids, T, modo, o)   T = { tipo:"mover"|"girar"|"espelhar", ... } (a mesma do BimPrecisao); modo "copiar" | "mover".
 *                                             → { ok, ops, avisos, mapaIds, resumo, soltas, rede:{antes,depois,igual}, itens }
 *   opsMatriz(estado, ids, cfg, o)            os passos da matriz linear/polar (BimPrecisao.passosMatriz), cada um uma cópia; ids únicos.
 *   idsInstalacao(estado, ids)                dos ids dados, os que são trecho, peça ou acessório (aceita "edit:t1").
 *   segmentos(estado, ids, T, o)              a prévia: segmentos em planta [a, b] dos tubos transformados (e uma cruz por peça).
 *
 * REGRAS (não se quebram):
 *   · COPIAR cria trechos/peças/acessórios NOVOS com id novo ("t3-c1": o mesmo prefixo e um sufixo "-cN" que o gerador de ids da tela — "t5",
 *     "k2" — nunca produz, para os dois nunca colidirem). As ligações DENTRO da seleção são refeitas (a rede as deduz pela geometria: ponta
 *     que coincidia continua coincidindo; o registro no meio do tubo aponta para os trechos NOVOS; a tomada da ventilação aponta para o
 *     esgoto novo). Ligação para FORA da seleção não se copia: a ponta da cópia fica solta e o aviso conta quantas.
 *   · MOVER / GIRAR / ESPELHAR sem original mexem nos mesmos ids (op "trecho"/"peca" com o mesmo id substitui; o registro sai e volta por
 *     apagar + acessorio, que emenda e parte o tubo de novo).
 *   · A cota (y) NÃO muda (só se o.dy vier): a declividade do esgoto, o sentido do escoamento e BimInst.declMinDn ficam como estavam.
 *     Espelhar só reflete a planta; os ângulos entre os tubos (45°, 90°) não mudam.
 *   · GIRAR só em múltiplos de 45° para instalação: outro ângulo deixa tubos e registros de fora, com aviso.
 *   · Depois de montar as ops o motor CONFERE: a rede (BimInst.rede) da cópia tem as MESMAS conexões da seleção original (tipos, luvas,
 *     pontas livres) — se não tem, o aviso diz qual a diferença (ex.: louça sem espelho próprio cujo conector não cai no tubo espelhado).
 * Nenhum valor de norma aqui.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function PR() { return dep("BimPrecisao", "./bimprecisao.js"); }
  function HP() { return dep("HidPavimentos", "./hidpavimentos.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok o biminst grava x e z com 4 casas (0,1 mm)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }       // hid:ok e a cota com 6
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function tirarId(id) { return String(id == null ? "" : id).replace(/^edit:/, ""); }

  var EPS = 1e-6;            // hid:ok tolerância numérica de comparação de ângulo
  var PASSO_TUBO = 45;       // hid:ok o tubo só aceita giro em múltiplos de 45° (45° e 90°: regra de projeto do OrçaPRO)
  var LIMITE_IDS = 10000;    // hid:ok laço de segurança do gerador de ids
  var MEIA_CRUZ = 0.06;      // hid:ok meia-largura (m) da cruz que representa uma peça na prévia
  var DERIVADOS = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos", "aplicacaoAuto"];   // o biminst recalcula
  var CAMPOS_PONTA = ["continua", "juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim"];
  var CAMPOS_PECA = ["peca", "sistema", "material", "dn", "rotY", "saidaGirada", "rebaixo", "capacidade", "alturaPiso", "aplicacao", "prof", "tipoCaixa", "tampa", "nome", "comentarios", "faseCriada", "faseDemolida", "nivelId"];   /* nivelId: copiar/espelhar/mover mantêm o pavimento da origem */
  /* o valor que LIMPA cada campo de ponta no instAlterar do biminst */
  var LIMPA_PONTA = { continua: "", pecaIni: "", pecaFim: "", juntaIni: null, juntaFim: null, partidoIni: false, partidoFim: false };

  function recusa(motivo) { return { ok: false, motivo: motivo, erro: motivo, ops: [], avisos: [], mapaIds: {}, resumo: "", soltas: 0, itens: { trechos: 0, pecas: 0, acessorios: 0 } }; }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  /* ------------------------------------------------------------ a transformação em si */
  function motorT(T, dy) {
    var Pc = PR(), zero = Pc.ponto({ x: 0, z: 0 }, T);
    return {
      pt: function (p) { var q = Pc.ponto({ x: p.x, z: p.z }, T); return { x: r4(q.x), y: r6(num(p.y, 0) + dy), z: r4(q.z) }; },
      /* só a parte linear (direção): sem a translação */
      vec: function (v) { var q = Pc.ponto({ x: v.x, z: v.z }, T); return { x: r6(q.x - zero.x), y: num(v.y, 0), z: r6(q.z - zero.z) }; },
      ang: function (r) { return Pc.angulo(r, T); },
      espelha: T.tipo === "espelhar"
    };
  }
  function multiploDoPasso(graus) { var m = ((graus % PASSO_TUBO) + PASSO_TUBO) % PASSO_TUBO; return m < EPS || PASSO_TUBO - m < EPS; }

  /* ------------------------------------------------------------ a seleção de instalações */
  function mapaPor(lista) { var m = {}; arr(lista).forEach(function (x) { if (x && x.id != null) m[String(x.id)] = x; }); return m; }
  function insDe(estado) { return (estado && estado.instalacoes) || {}; }
  /* o registro (acessório) que ainda divide o tubo onde o biminst o pôs: as duas metades existem e encostam nas duas faces (a mesma conta do apagar,
     que só nesse caso emenda o tubo) */
  function intacto(a, porT) {
    var B = BI(), t = porT[String(a.trecho)], nv = porT[String(a.novoId)];
    if (a.trecho == null || a.novoId == null || !t || !nv || !a.a || !a.b) return false;
    return d3(t.p2, a.a) <= B.TOL && d3(nv.p1, a.b) <= B.TOL;
  }
  function idsInstalacao(estado, ids) {
    var ins = insDe(estado), want = {}, out = [];
    arr(ids).forEach(function (id) { want[tirarId(id)] = 1; });
    arr(ins.trechos).forEach(function (t) { if (want[String(t.id)]) out.push(String(t.id)); });
    arr(ins.pecas).forEach(function (k) { if (want[String(k.id)]) out.push(String(k.id)); });
    arr(ins.acessorios).forEach(function (a) { if (want[String(a.id)]) out.push(String(a.id)); });
    return out;
  }
  function colher(estado, ids) {
    var ins = insDe(estado), want = {}, porT = mapaPor(ins.trechos);
    arr(ids).forEach(function (id) { want[tirarId(id)] = 1; });
    var sel = { trechos: [], pecas: [], acessorios: [], porT: porT };
    sel.trechos = arr(ins.trechos).filter(function (t) { return want[String(t.id)]; });
    sel.pecas = arr(ins.pecas).filter(function (k) { return want[String(k.id)]; });
    /* o registro vai junto quando está selecionado OU quando os dois tubos que ele divide estão (selecionar o tubo é selecionar o que está nele) */
    sel.acessorios = arr(ins.acessorios).filter(function (a) { return want[String(a.id)] || (intacto(a, porT) && want[String(a.trecho)] && want[String(a.novoId)]); });
    sel.familias = arr(estado && estado.familias).filter(function (f) { return f && want[String(f.id)] && !f.host; });
    return sel;
  }
  function total(sel) { return sel.trechos.length + sel.pecas.length + sel.acessorios.length; }

  /* ------------------------------------------------------------ ids novos */
  function usadosDe(estado, extra) {
    var u = extra || {}, ins = insDe(estado);
    arr(ins.trechos).forEach(function (t) { u[String(t.id)] = 1; });
    arr(ins.pecas).forEach(function (k) { u[String(k.id)] = 1; });
    arr(ins.acessorios).forEach(function (a) { u[String(a.id)] = 1; });
    arr(estado && estado.familias).forEach(function (f) { if (f && f.id != null) u[String(f.id)] = 1; });
    arr(estado && estado.caixas).forEach(function (c) { if (c && c.id != null) u[String(c.id)] = 1; });
    return u;
  }
  /* o id da cópia: BimInst.idLivre (a raiz sem o sufixo -cN; nenhum id de trecho, etiqueta, nome de prumada ou de sistema, nem o do histórico em `ops`) */
  function gerarId(usados, base, estado, ops) {
    var raiz = String(base).replace(/(-c\d+)+$/, ""), B = BI();
    if (B && B.idLivre) return B.idLivre(estado || null, raiz, { sufixo: "-c", usados: usados, ops: ops });
    for (var i = 1; i < LIMITE_IDS; i++) { var id = raiz + "-c" + i; if (!usados[id]) { usados[id] = 1; return id; } }
    var f = raiz + "-c" + Date.now().toString(36); usados[f] = 1; return f;   // hid:ok base 36 do sufixo de segurança
  }

  /* ------------------------------------------------------------ as ops */
  /* a op completa do trecho (todos os campos gravados, sem os derivados) com os pontos dados; sem os passantes (o tubo mudou de lugar: não passa
     mais no furo daquela laje — o auditor lança de novo) e, na cópia, sem o nome (CI-01 repetido não pode) */
  function opTrecho(t, id, p1, p2, tr, copia, mapa) {
    var o = { op: "trecho" };
    Object.keys(t).forEach(function (k) { if (DERIVADOS.indexOf(k) < 0 && t[k] !== undefined) o[k] = cp(t[k]); });
    o.id = id; o.p1 = p1; o.p2 = p2;
    if (t.aplicacaoAuto) delete o.aplicacao;
    delete o.passantes;
    if (o.transpLado) { var v = tr.vec({ x: o.transpLado.x, y: o.transpLado.y || 0, z: o.transpLado.z }); o.transpLado = { x: v.x, z: v.z }; if (v.y) o.transpLado.y = v.y; }
    if (copia) {
      delete o.nome;
      if (o.tomada != null) { if (mapa[String(o.tomada)]) o.tomada = mapa[String(o.tomada)]; else { delete o.tomada; } }   // a tomada aponta para o esgoto NOVO; sem ele, não aponta para ninguém
    }
    return o;
  }
  function opPeca(k, id, tr, copia) {
    var o = { op: "peca", id: id }, p = tr.pt({ x: k.x, y: k.y, z: k.z });
    CAMPOS_PECA.forEach(function (c) { if (k[c] !== undefined) o[c] = cp(k[c]); });
    o.x = p.x; o.y = p.y; o.z = p.z; o.rotY = r6(tr.ang(num(k.rotY, 0)));
    if (copia) delete o.nome;
    return o;
  }
  function giroDe(a, tr) { var g = num(a.giro, 0); return tr.espelha && g ? ((360 - g) % 360 + 360) % 360 : g; }   // hid:ok volta inteira em graus (o giro do volante é em graus)
  function opAcessorio(a, id, tr, ligacao) {
    var c = tr.pt(a.centro), o = { op: "acessorio", id: id, famId: a.famId, tipoId: a.tipoId, comprimento: a.comprimento, x: c.x, y: c.y, z: c.z };
    if (a.produto != null && a.produto !== "") o.produto = a.produto;
    var g = giroDe(a, tr); if (g) o.giro = g;
    if (ligacao) { o.trecho = ligacao.trecho; o.novoId = ligacao.novoId; }
    else { var d = tr.vec(a.dir); o.dir = { x: r6(d.x), y: r6(d.y), z: r6(d.z) }; o.sistema = a.sistema; o.material = a.material; o.dn = a.dn; }
    return o;
  }

  /* ------------------------------------------------------------ simulação e conferência */
  /* o estado de instalações depois das ops (trecho / peca / acessorio / apagar / instAlterar), sem refazer o projeto */
  function aplicar(B, base, ops) {
    var st = B.novoEstado(), ins = base || {};
    arr(ins.trechos).forEach(function (t) { st.trechos[t.id] = cp(t); st.ordemT.push(t.id); });
    arr(ins.pecas).forEach(function (k) { st.pecas[k.id] = cp(k); st.ordemP.push(k.id); });
    arr(ins.acessorios).forEach(function (a) { st.acessorios[a.id] = cp(a); st.ordemAc.push(a.id); });
    for (var i = 0; i < ops.length; i++) if (!B.aplicarOp(st, ops[i])) return { falhou: i, op: ops[i] };
    var f = B.fechar(st);
    return { instalacoes: f };
  }
  function resumoRede(B, estado, aval) {
    var R = B.rede(estado, aval || null), tipos = {}, n = 0;
    /* a luva da JUNTA (juntaDe) é da conexão, não do nó: fora da conta (a mesma do HidEditar) */
    arr(R.conexoes).forEach(function (c) { if (c.juntaDe != null) return; tipos[c.tipo] = (tipos[c.tipo] || 0) + 1; n++; });
    return { n: n, luvas: arr(R.luvasQto).length, livres: arr(R.pontasLivres).length,
             tipos: Object.keys(tipos).sort().map(function (k) { return k + ":" + tipos[k]; }).join(",") };
  }
  function igualRede(a, b) { return a.n === b.n && a.luvas === b.luvas && a.livres === b.livres && a.tipos === b.tipos; }
  function difConexoes(d) { return plural(Math.abs(d), "conexão", "conexões") + (d > 0 ? " a mais" : " a menos"); }
  function txtRede(r) { return r.n + " conexões" + (r.tipos ? " (" + r.tipos + ")" : "") + ", " + plural(r.livres, "ponta livre", "pontas livres"); }

  function distSeg(p, a, b) {
    var vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z, L2 = vx * vx + vy * vy + vz * vz;
    if (L2 < EPS * EPS) return d3(p, a);
    var t = ((p.x - a.x) * vx + (p.y - a.y) * vy + (p.z - a.z) * vz) / L2; t = Math.max(0, Math.min(1, t));
    return d3(p, { x: a.x + vx * t, y: a.y + vy * t, z: a.z + vz * t });
  }
  /* quantas ligações a seleção tinha com o que NÃO foi selecionado (tubo, registro, peça, conector de louça) */
  function contarFora(estado, sel, aval) {
    var B = BI(), ins = insDe(estado), dentroT = mapaPor(sel.trechos), dentroK = mapaPor(sel.pecas), dentroA = mapaPor(sel.acessorios), dentroF = mapaPor(sel.familias);
    var foraT = arr(ins.trechos).filter(function (t) { return !dentroT[String(t.id)]; });
    var foraK = arr(ins.pecas).filter(function (k) { return !dentroK[String(k.id)] && k.hub; });
    var pontosFora = [];
    arr(ins.acessorios).forEach(function (a) { if (!dentroA[String(a.id)]) arr(a.conectores).forEach(function (c) { pontosFora.push(c); }); });
    var conF = []; try { conF = arr(B.conectoresDoEstado(estado, aval)).filter(function (k) { return !dentroF[String(k.famInst)]; }); } catch (e) { conF = []; }
    function naPeca(p, k) { var h = k.hub; return Math.sqrt(Math.pow(p.x - h.x, 2) + Math.pow(p.z - h.z, 2)) <= h.r + B.TOL && p.y <= h.yTop + B.TOL && p.y >= h.yBot - B.TOL; }
    var pontas = 0, pecas = 0;
    sel.trechos.forEach(function (t) {
      [t.p1, t.p2].forEach(function (p) {
        var toca = foraT.some(function (q) { return d3(q.p1, p) <= B.TOL || d3(q.p2, p) <= B.TOL || distSeg(p, q.p1, q.p2) <= B.TOL; }) ||
                   conF.some(function (k) { return d3(k, p) <= B.TOL_CONECTOR; }) || pontosFora.some(function (k) { return d3(k, p) <= B.TOL; }) ||
                   foraK.some(function (k) { return naPeca(p, k); });
        if (toca) pontas++;
      });
    });
    sel.pecas.forEach(function (k) {
      if (!k.hub) return;
      foraT.forEach(function (q) { if ([q.p1, q.p2].some(function (p) { return naPeca(p, k); })) pecas++; });
    });
    return { pontas: pontas, pecas: pecas };
  }

  /* os nomes das louças em que uma ponta de tubo estava no conector de agua fria (ou quente) e, depois da transformação, esta ponta cai no conector
     do OUTRO sistema de agua da mesma louça (o conector do mesmo sistema nao cai mais nela) */
  function trocaAfAq(B, sel, famAntes, famDepois, tr, aval) {
    var nomes = [], AGUA = { agua_fria: 1, agua_quente: 1 };
    famAntes.forEach(function (f, i) {
      var conA = [], conD = [];
      try { conA = arr(B.conectoresDoEstado({ familias: [f] }, aval)); conD = arr(B.conectoresDoEstado({ familias: [famDepois[i]] }, aval)); } catch (e) { return; }
      var trocou = false;
      sel.trechos.forEach(function (t) {
        [t.p1, t.p2].forEach(function (p) {
          conA.forEach(function (c) {
            if (!AGUA[c.sistema] || d3(c, p) > B.TOL_CONECTOR) return;
            var q = tr.pt(p), mesmo = false, outro = false;
            conD.forEach(function (k) {
              if (d3(k, q) > B.TOL_CONECTOR) return;
              if (k.sistema === c.sistema) mesmo = true; else if (AGUA[k.sistema]) outro = true;
            });
            if (!mesmo && outro) trocou = true;
          });
        });
      });
      if (trocou) nomes.push({ i: i, nome: String(f.nome || f.famId || f.id) });
    });
    return nomes;
  }

  /* ------------------------------------------------------------ ESPELHO: a fria e a quente trocam de lado (rodada 2 do Hidro, 02/12/2026)
   * Na louça real a água quente fica SEMPRE do mesmo lado (a louça espelhada é a mesma peça, não um espelho dela), mas o tubo reflete puro: a ponta que estava no
   * conector de água fria cai no de água quente e vice-versa. A rede não liga tubo de um sistema no conector de outro, então o tubo ficava solto e o aviso mandava
   * religar à mão. Agora o caso SIMPLES se corrige sozinho: o último trecho de AF e o de AQ que chegam na louça TROCAM DE CONECTOR (a ponta de cada um vai para o
   * conector certo) e, se os dois se cruzam em planta, um ganha o DESVIO DE PROFUNDIDADE do HidEditar (por cima/por baixo, só pressão) para não se atravessarem no
   * mesmo plano. O que exigiria peça a mais além do desvio (último trecho não reto no ângulo certo, mais de um tubo no conector, conector sem tubo, ponta com outras
   * ligações…) fica como estava: AVISO, nada é mexido. Cada correção é CONFERIDA (rede igual à da seleção original + os joelhos do desvio, nenhum conector livre e,
   * quando o HidConflito está carregado, nenhum conflito novo de pilar/viga/louça); se não passar, volta e vira aviso. Só vale para o espelho gravado com T.v = 2
   * (o das louças com a frente certa): a op antiga sem T.v não muda. */
  var ANG_PASSO_AFAQ = 45;       // hid:ok os tubos só giram em 45° e 90° (a mesma regra de todo o Hidro)
  var TOL_ANG_AFAQ = 1;          // hid:ok graus de folga do ângulo
  var ALTURA_IGUAL = 0.001;      // hid:ok 1 mm: tubo "na horizontal" e conectores na mesma altura
  var MIN_TRECHO_AFAQ = 0.05;    // hid:ok o trecho refeito tem pelo menos 5 cm
  var FOLGA_DN_DESVIO = 0.02;    // hid:ok afastamento do desvio = maior DN + 2 cm (decisão técnica do Rogério/sessão principal)
  function HE() { return dep("HidEditar", "./hideditar.js"); }
  function HCF() { return dep("HidConflito", "./hidconflito.js"); }
  function distSeg3(p, a, b) {
    var vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z, L2 = vx * vx + vy * vy + vz * vz;
    if (L2 < EPS * EPS) return d3(p, a);
    var t = ((p.x - a.x) * vx + (p.y - a.y) * vy + (p.z - a.z) * vz) / L2; t = Math.max(0, Math.min(1, t));
    return d3(p, { x: a.x + vx * t, y: a.y + vy * t, z: a.z + vz * t });
  }
  function ladoOutro(l) { return l === "p1" ? "p2" : "p1"; }
  function trechosDe(estado) { return arr(insDe(estado).trechos); }
  /* a rede de antes com os joelhos de 45° e as curvas de transposição do cruzamento da fria e da quente somados */
  function somarPecas(r, joelhos, curvas) {
    if (!r || !(joelhos || curvas)) return r;
    var m = {}; String(r.tipos || "").split(",").forEach(function (p) { if (!p) return; var k = p.split(":"); m[k[0]] = Number(k[1]); });
    if (joelhos) m.joelho45 = (m.joelho45 || 0) + joelhos;
    if (curvas) m.curva_transposicao = (m.curva_transposicao || 0) + curvas;
    return { n: r.n + (joelhos || 0) + (curvas || 0), luvas: r.luvas, livres: r.livres, tipos: Object.keys(m).sort().map(function (k) { return k + ":" + m[k]; }).join(",") };
  }
  /* planta: onde os segmentos a1→a2 e b1→b2 se cruzam (ou se sobrepõem, se em linha). → null | { x, z, ang (graus entre eles), sobre (m, sobreposição), s (m de a1 até o ponto) } */
  function cruzaPlanta(a1, a2, b1, b2) {
    var d1x = a2.x - a1.x, d1z = a2.z - a1.z, d2x = b2.x - b1.x, d2z = b2.z - b1.z, L1 = Math.sqrt(d1x * d1x + d1z * d1z), L2 = Math.sqrt(d2x * d2x + d2z * d2z);
    if (!(L1 > EPS) || !(L2 > EPS)) return null;
    var den = d1x * d2z - d1z * d2x, sen = Math.abs(den) / (L1 * L2), wx = b1.x - a1.x, wz = b1.z - a1.z;
    if (sen > 0.02) {   // hid:ok seno de ~1°: abaixo disso os dois são paralelos
      var t = (wx * d2z - wz * d2x) / den, u = (wx * d1z - wz * d1x) / den;
      if (t >= -1e-9 && t <= 1 + 1e-9 && u >= -1e-9 && u <= 1 + 1e-9) return { x: a1.x + d1x * t, z: a1.z + d1z * t, ang: Math.asin(Math.min(1, sen)) * 180 / Math.PI, sobre: 0, s: t * L1 };   // hid:ok tolerância numérica e rad → graus
      return null;
    }
    if (Math.abs(wx * d1z - wz * d1x) / L1 > 0.01) return null;   // hid:ok paralelos a mais de 1 cm: não se tocam
    var s1 = (wx * d1x + wz * d1z) / L1, s2 = s1 + (d2x * d1x + d2z * d1z) / L1, lo = Math.max(0, Math.min(s1, s2)), hi = Math.min(L1, Math.max(s1, s2));
    if (hi - lo <= 0.01) return null;   // hid:ok
    var sm = (lo + hi) / 2; return { x: a1.x + d1x / L1 * sm, z: a1.z + d1z / L1 * sm, ang: 0, sobre: hi - lo, s: sm };
  }
  /* o estado completo (o projeto + as ops de agora + as louças já transformadas) */
  function estadoFinal(B, estado, ops, famDepois, copia, sel) {
    var dep2 = aplicar(B, insDe(estado), ops); if (dep2.falhou != null) return null;
    var ids = {}; sel.familias.forEach(function (f) { ids[String(f.id)] = 1; });
    var est2 = {}; Object.keys(estado || {}).forEach(function (k) { est2[k] = estado[k]; });
    est2.instalacoes = dep2.instalacoes;
    est2.familias = arr(estado && estado.familias).filter(function (f) { return copia || !ids[String(f && f.id)]; }).concat(arr(famDepois));
    return est2;
  }
  /* conflitos (pilar, viga, louça) dos trechos `ids` no estado: chaves "tipo|obstáculo". null = não deu para conferir */
  function chavesConflito(estado, aval, ids, obstaculos) {
    var HC = HCF(); if (!HC || !HC.contexto || !HC.trecho) return null;
    var ctx = null; try { ctx = HC.contexto(estado, aval, obstaculos ? { obstaculos: obstaculos } : {}); } catch (e) { ctx = null; }
    if (!ctx) return null;
    var por = mapaPor(insDe(estado).trechos), out = {};
    ids.forEach(function (id) { var t = por[String(id)]; if (!t) return; arr(HC.trecho(ctx, t)).forEach(function (c) { out[c.tipo + "|" + c.obstaculo] = c.texto; }); });
    return out;
  }
  /* a menor distância entre dois segmentos 3D (Ericson) */
  function distSegSeg3(p1, q1, p2, q2) {
    function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
    function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
    function cl(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    var d1 = sub(q1, p1), d2 = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r), s, t;
    if (a <= EPS * EPS && e <= EPS * EPS) return d3(p1, p2);
    if (a <= EPS * EPS) { s = 0; t = cl(f / e); }
    else {
      var cc = dot(d1, r);
      if (e <= EPS * EPS) { t = 0; s = cl(-cc / a); }
      else {
        var b = dot(d1, d2), den = a * e - b * b;
        s = den > EPS * EPS ? cl((b * f - cc * e) / den) : 0;
        t = (b * s + f) / e;
        if (t < 0) { t = 0; s = cl(-cc / a); } else if (t > 1) { t = 1; s = cl((b - cc) / a); }
      }
    }
    return d3({ x: p1.x + d1.x * s, y: p1.y + d1.y * s, z: p1.z + d1.z * s }, { x: p2.x + d2.x * t, y: p2.y + d2.y * t, z: p2.z + d2.z * t });
  }
  /* os pedaços de um tubo refeito: pts = a poligonal da ponta de LIGAÇÃO até a ponta de longe; `lcon` = o lado (p1/p2) do tubo original que estava na ligação.
     O pedaço que fica na ponta de longe herda as marcas dela (junta, peça em linha, partido); o id original fica no 1º pedaço (o resto vem do idLivre). */
  function pedacosDe(c, t, lcon, pts, FS, usados, idxCurva) {
    var B = c.B, E = c.E, lista = lcon === "p1" ? pts.slice() : pts.slice().reverse(), ops = [], ids = [], k;
    var campos = ["juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim", "continua"];
    for (k = 0; k + 1 < lista.length; k++) {
      var o = E._int.opCompleta(t, lista[k], lista[k + 1]);
      campos.forEach(function (n) { delete o[n]; });
      var primeiro = k === 0, ultimo = k + 2 === lista.length;
      if (primeiro) { ["juntaIni", "pecaIni", "partidoIni"].forEach(function (n) { if (t[n] != null && t[n] !== "" && t[n] !== false) o[n] = cp(t[n]); }); }
      if (ultimo) { ["juntaFim", "pecaFim", "partidoFim"].forEach(function (n) { if (t[n] != null && t[n] !== "" && t[n] !== false) o[n] = cp(t[n]); }); }
      /* o id ORIGINAL fica no pedaço da ponta de LONGE (a que não é a da louça), como o `partir` do HidEditar: o registro e o nome de prumada que apontam para o tubo seguem encostados nele (revisão R2, achado 4) */
      o.id = ultimo ? t.id : (B.idLivre ? B.idLivre(FS, t.id, { sufixo: "-e", usados: usados, ops: c.hist }) : t.id + "-e" + k);
      usados[o.id] = 1; ops.push(o); ids.push(o.id);
    }
    /* a CURVA DE TRANSPOSIÇÃO é a peça em linha do nó `idxCurva` da poligonal: o pedaço de MONTANTE (que acaba nele) leva pecaFim; o tubo cruzado passa pelo vão do arco */
    if (idxCurva != null) { var io = lcon === "p1" ? idxCurva : pts.length - 1 - idxCurva; if (io >= 1 && io <= ops.length) ops[io - 1].pecaFim = "curva_transposicao"; }
    return { ops: ops, ids: ids };
  }
  /* QUEM TRANSPÕE: a curva de transposição (js/biminsttransp.js) vai no tubo que passa por cima do outro. Tenta primeiro a QUENTE sobre a fria e depois a FRIA sobre a quente; a regra
     da peça (HidTransp.avaliar: água fria, PVC soldável, DN 20/25/32, DE do cruzado ≤ 20 mm, 90°, mesma cota, reta livre de cada lado) decide. A folga de nó da reta livre é a do
     biminst (BimInst.TOL, 2 cm), não a margem de 8 cm do Traçar: com os pontos a 20 cm a diagonal de 45° tem 28 cm e a peça (A = 6,8 cm no DN 20) cabe com 7 cm de sobra de cada lado.
     → { ok, t, outro, motivo } (motivo = o da última recusa, em PT-BR) */
  function escolherTransp(B, cands, cos, folgaNo) {
    var HT = dep("HidTransp", "./biminsttransp.js"), motivos = [];
    if (!HT) return { ok: false, motivo: "a regra da curva de transposição não carregou" };
    for (var i = 0; i < cands.length; i++) {
      var cd = cands[i], av = HT.avaliar({ sistema: cd.t.sistema, material: cd.t.material, dn: cd.t.dn, cruzadoSistema: cd.outro.sistema, cruzadoDn: Math.round(cd.deOutro * 1000), horizontal: true, cos: cos, dy: 0, retaAntes: cd.antes, retaDepois: cd.depois, margem: folgaNo });
      if (av.ok) return { ok: true, t: cd.t, outro: cd.outro, motivo: null };
      motivos.push(av.motivo);
    }
    return { ok: false, motivo: motivos[motivos.length - 1] || "sem regra" };
  }
  /* tenta corrigir UMA louça. c = { B, E, estado, ops (de agora), famDepois, copia, sel, aval, idsT (ids dos tubos transformados), rAntes, joelhos, obstaculos, hist }.
     DOIS jeitos, nesta ordem: (1) DIRETO — cada último trecho vai reto para o outro ponto (só vale se sai a 45°/90° do que era) e um ganha o desvio de profundidade;
     (2) EM DEGRAU — o caso comum (pontos a 10–20 cm, o direto sairia a ~22°): os dois últimos trechos chegam paralelos à parede e trocam de faixa por diagonais de 45°, uma
     SOBRE a outra (a quente sobe com 45° para passar por cima da fria e desce com 45° antes do ponto). Peças: quente 6 joelhos de 45° (2 do desvio de subida + 2 do de descida
     + 2 da diagonal) e fria 2 (a diagonal) = 8 joelhos de 45°; nenhuma outra. Cada peça é exigida: sem a subida os dois tubos se tocam no cruzamento, sem a descida a quente
     não chega no ponto, sem a diagonal da fria ela não chega no ponto dela.
     → { ok, ops (as ACRESCENTADAS), joelhos, desvios, desvio:{ id, modo, afastamento, tipo }, pecas } | { ok:false, motivo } */
  function corrigirUma(c, i) {
    var B = c.B, E = c.E, fd = c.famDepois[i], falha = function (m) { return { ok: false, motivo: m }; };
    var con = []; try { con = arr(B.conectoresDoEstado({ familias: [fd] }, c.aval)); } catch (e) { return falha("não deu para ler os pontos de ligação da louça"); }
    var cAF = con.filter(function (k) { return k.sistema === "agua_fria"; }), cAQ = con.filter(function (k) { return k.sistema === "agua_quente"; });
    if (cAF.length !== 1 || cAQ.length !== 1) return falha("a louça não tem exatamente um ponto de água fria e um de água quente");
    cAF = cAF[0]; cAQ = cAQ[0];
    if (Math.abs(cAF.y - cAQ.y) > ALTURA_IGUAL) return falha("os pontos de água fria e quente estão em alturas diferentes");
    var FS = estadoFinal(B, c.estado, c.ops, c.famDepois, c.copia, c.sel); if (!FS) return falha("o estado depois do espelho não fechou");
    var tubos = trechosDe(FS), tol = B.TOL_CONECTOR;
    function tocam(k) { return tubos.filter(function (t) { return d3(t.p1, k) <= tol || d3(t.p2, k) <= tol || distSeg3(k, t.p1, t.p2) <= tol; }); }
    var noAF = tocam(cAF), noAQ = tocam(cAQ);
    if (noAF.length !== 1 || noAQ.length !== 1) return falha("há mais de um tubo (ou nenhum) chegando num dos pontos da louça");
    var tq = noAF[0], tf = noAQ[0];
    if (tq.sistema !== "agua_quente" || tf.sistema !== "agua_fria") return falha("os tubos que chegam não são um de água fria e um de água quente");
    if (!c.idsT[String(tq.id)] || !c.idsT[String(tf.id)]) return falha("um dos tubos que chegam não faz parte da seleção");
    var lq = d3(tq.p1, cAF) <= tol ? "p1" : (d3(tq.p2, cAF) <= tol ? "p2" : null), lf = d3(tf.p1, cAQ) <= tol ? "p1" : (d3(tf.p2, cAQ) <= tol ? "p2" : null);
    if (!lq || !lf) return falha("um dos tubos passa pelo ponto da louça em vez de acabar nele");
    if (!(Math.abs(tq.p1.y - tq.p2.y) <= ALTURA_IGUAL && Math.abs(tf.p1.y - tf.p2.y) <= ALTURA_IGUAL)) return falha("o último trecho não é horizontal");
    var Fq = tq[ladoOutro(lq)], Ff = tf[ladoOutro(lf)];
    var Nq = { x: r4(cAQ.x), y: r6(num(tq[lq].y, cAQ.y)), z: r4(cAQ.z) }, Nf = { x: r4(cAF.x), y: r6(num(tf[lf].y, cAF.y)), z: r4(cAF.z) };
    var maxDn = Math.max(num(tq.dn, 0), num(tf.dn, 0)), HR = dep("HidRota", "./hidrota.js"), MN = num(HR && HR.GEO && HR.GEO.margemNo, 0.08), deQ = E._int.deTubo(tq), deF = E._int.deTubo(tf);   // hid:ok 8 cm: reserva da margem de nó do HidRota quando ele não está carregado
    function cmx(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa
    function giro(F, velho, novo) {
      var vx = velho.x - F.x, vz = velho.z - F.z, wx = novo.x - F.x, wz = novo.z - F.z, lv = Math.sqrt(vx * vx + vz * vz), lw = Math.sqrt(wx * wx + wz * wz);
      if (!(lv > EPS) || lw < MIN_TRECHO_AFAQ) return null;
      var ang = Math.acos(Math.max(-1, Math.min(1, (vx * wx + vz * wz) / (lv * lw)))) * 180 / Math.PI, r = ang % ANG_PASSO_AFAQ;   // hid:ok rad → graus
      return { ang: ang, ok: ang <= 90 + TOL_ANG_AFAQ && Math.min(r, ANG_PASSO_AFAQ - r) <= TOL_ANG_AFAQ };   // hid:ok ângulo reto: o maior ângulo agudo entre dois tubos
    }
    var nao = function (m, aplicavel) { return { ok: false, motivo: m, aplicavel: !!aplicavel }; };

    /* ---------- (1) DIRETO */
    function planoDireto() {
      var gq = giro(Fq, tq[lq], Nq), gf = giro(Ff, tf[lf], Nf);
      if (!gq || !gf) return nao("o trecho refeito ficaria curto demais");
      if (!gq.ok || !gf.ok) return nao("o último trecho refeito ficaria a " + Math.round(Math.max(gq.ang, gf.ang)) + "° do que era (só 45° e 90°)");
      var ops = [];
      var q2p1 = lq === "p1" ? Nq : { x: tq.p1.x, y: tq.p1.y, z: tq.p1.z }, q2p2 = lq === "p2" ? Nq : { x: tq.p2.x, y: tq.p2.y, z: tq.p2.z };
      var f2p1 = lf === "p1" ? Nf : { x: tf.p1.x, y: tf.p1.y, z: tf.p1.z }, f2p2 = lf === "p2" ? Nf : { x: tf.p2.x, y: tf.p2.y, z: tf.p2.z };
      ops.push(E._int.opCompleta(tq, q2p1, q2p2), E._int.opCompleta(tf, f2p1, f2p2));
      var cru = cruzaPlanta(Fq, Nq, Ff, Nf), desvio = null, nDes = 0, gQ = [tq.id], gF = [tf.id], motivoTransp = null;
      if (cru && cru.sobre === 0) {
        /* o cruzamento a 90° das duas diagonais: UMA curva de transposição no tubo que passa por cima, em vez do desvio de 4 joelhos */
        var Xp = { x: r4(cru.x), z: r4(cru.z) }, cosc = Math.abs(Math.cos(cru.ang * Math.PI / 180));   // hid:ok graus → rad
        var dQ1 = hzd(Xp, Fq), dQ2 = hzd(Xp, Nq), dF1 = hzd(Xp, Ff), dF2 = hzd(Xp, Nf);
        var et = escolherTransp(B, [{ t: tq, outro: tf, deOutro: deF, antes: dQ1, depois: dQ2 }, { t: tf, outro: tq, deOutro: deQ, antes: dF1, depois: dF2 }], cosc, B.TOL);
        if (et.ok) {
          var usT = usadosDe(c.estado, {}); trechosDe(FS).forEach(function (t) { usT[String(t.id)] = 1; });
          var ehQ = et.t === tq, tc = et.t, lc = ehQ ? lq : lf, Nc = ehQ ? Nq : Nf, Fc = ehQ ? Fq : Ff, Xc = { x: Xp.x, y: Nc.y, z: Xp.z };
          /* o tubo com registro não é refeito (o registro parte o tubo em dois ids fixos): recusa como o degrau */
          var acT = arr(c.estado && c.estado.instalacoes && c.estado.instalacoes.acessorios).concat(arr(FS.instalacoes && FS.instalacoes.acessorios));
          if (acT.some(function (q) { return String(q.trecho) === String(tc.id) || (q.novoId != null && String(q.novoId) === String(tc.id)); })) return nao("o tubo " + tc.id + " faz parte de um registro: a curva de transposição não o refaz", true);
          var pc = pedacosDe(c, tc, lc, [Nc, Xc, { x: Fc.x, y: Fc.y, z: Fc.z }], FS, usT, 1), outroT = ehQ ? tf : tq;
          var oO = ehQ ? ops[1] : ops[0];
          var opsT = [oO].concat(pc.ops), gT = pc.ids, gO = [outroT.id];
          return { ok: true, ops: opsT, ids: gT.concat(gO), gQ: ehQ ? gT : gO, gF: ehQ ? gO : gT, joelhos: 0, curvas: 1, desvios: 0, desvio: { id: tc.id, tipo: "transposicao", qual: tc.sistema }, pecas: { curva_transposicao: 1 } };
        }
        motivoTransp = et.motivo;
      }
      if (cru) {
        var S1 = E._int.estadoCom(FS, ops); if (!S1) return nao("o editor recusaria a troca de conector", true);
        var a = Math.max(maxDn / 1000 + FOLGA_DN_DESVIO, MN, (deQ + deF) / 2 + 0.01);   // hid:ok maior DN + 2 cm, no mínimo a margem entre nós e a folga entre os dois tubos
        var sen = Math.max(0.2, Math.sin(cru.ang * Math.PI / 180)), cand = [{ t: tq, modo: "cima", outro: deF }, { t: tf, modo: "baixo", outro: deQ }], achou = null, motivos = [];   // hid:ok piso do seno (cruzamento rasante) e graus → rad
        cand.forEach(function (cd) {
          if (achou) return;
          var cc = Math.max(E.COMP_DESLOCADO, cd.outro / sen + cru.sobre + 2 * a);
          var r = E.desvio(S1, cd.t.id, { ponto: { x: cru.x, z: cru.z } }, { modo: cd.modo, afastamento: a, comprimento: cc, avaliarFam: c.aval, auditor: false, ops: c.hist });
          if (!r.ok) { motivos.push(r.motivo); return; }
          /* a parte deslocada tem de COBRIR o cruzamento (o desvio pode ter sido empurrado para dentro) */
          var t1 = porIdOps(S1, cd.t.id), Lh = hzd(t1.p1, t1.p2), dx = (t1.p2.x - t1.p1.x) / Lh, dz = (t1.p2.z - t1.p1.z) / Lh, sc = (cru.x - t1.p1.x) * dx + (cru.z - t1.p1.z) * dz;
          var s2 = (r.pontos[2].x - t1.p1.x) * dx + (r.pontos[2].z - t1.p1.z) * dz, s3 = (r.pontos[3].x - t1.p1.x) * dx + (r.pontos[3].z - t1.p1.z) * dz, meio = cd.outro / sen / 2 + cru.sobre / 2;   // hid:ok índice do 4º ponto do desvio
          if (sc < s2 + meio - 1e-6 || sc > s3 - meio + 1e-6) { motivos.push("a parte deslocada do desvio não cobriria o cruzamento"); return; }   // hid:ok micrômetro: tolerância numérica
          achou = { r: r, cd: cd, a: a };
        });
        if (!achou) return nao("os dois tubos se cruzam no mesmo plano e o desvio de profundidade não coube (" + (motivos[0] || "sem espaço") + ")", true);
        ops = ops.concat(achou.r.ops); nDes = 1; desvio = { id: achou.cd.t.id, modo: achou.cd.modo, afastamento: achou.a, tipo: "direto", motivoTransp: motivoTransp };
        if (achou.cd.t === tq) gQ = achou.r.ids.slice(); else gF = achou.r.ids.slice();
      }
      return { ok: true, ops: ops, ids: gQ.concat(gF), gQ: gQ, gF: gF, joelhos: 4 * nDes, curvas: 0, desvios: nDes, desvio: desvio, pecas: { joelho45: 4 * nDes } };   // hid:ok contagem: 4 joelhos por desvio
    }

    /* ---------- (2) EM DEGRAU */
    function planoDegrau() {
      var vqx = Fq.x - cAF.x, vqz = Fq.z - cAF.z, vfx = Ff.x - cAQ.x, vfz = Ff.z - cAQ.z, Lq = Math.sqrt(vqx * vqx + vqz * vqz), Lf = Math.sqrt(vfx * vfx + vfz * vfz);
      if (!(Lq > EPS) || !(Lf > EPS)) return nao("o último trecho é curto demais");
      var v = { x: vqx / Lq, z: vqz / Lq };
      if ((vfx * v.x + vfz * v.z) / Lf < 0.9999) return nao("os dois últimos trechos não chegam paralelos à parede");   // hid:ok ~0,8°
      var dx = cAQ.x - cAF.x, dz = cAQ.z - cAF.z, dv = dx * v.x + dz * v.z;
      if (Math.abs(dv) > 0.01) return nao("os pontos de água fria e quente não estão alinhados em linha com a parede");   // hid:ok 1 cm
      var ux = dx - dv * v.x, uz = dz - dv * v.z, s = Math.sqrt(ux * ux + uz * uz);
      if (s < MIN_TRECHO_AFAQ) return nao("os pontos de água fria e quente estão colados");
      var u = { x: ux / s, z: uz / s };
      if (s < (deQ + deF) / 2 + 0.01) return nao("os dois pontos ficam perto demais para os tubos passarem lado a lado");   // hid:ok folga de 1 cm entre os dois tubos
      var ac = arr(c.estado && c.estado.instalacoes && c.estado.instalacoes.acessorios).concat(arr(FS.instalacoes && FS.instalacoes.acessorios));
      if (ac.some(function (q) { return [tq.id, tf.id].some(function (id) { return String(q.trecho) === String(id) || (q.novoId != null && String(q.novoId) === String(id)); }); })) return nao("um dos tubos faz parte de um registro: o cruzamento em degrau não o refaz", true);
      if (tq.continua || tf.continua) return nao("um dos tubos é uma espera (continua fora do modelo)", true);
      var y0 = Nq.y, usados = usadosDe(c.estado, {}); trechosDe(FS).forEach(function (t) { usados[String(t.id)] = 1; });
      function Pn(w, lam, y) { return { x: r4(cAF.x + w * v.x + lam * u.x), y: r6(y), z: r4(cAF.z + w * v.z + lam * u.z) }; }
      /* (2a) COM a curva de transposição: as duas diagonais de 45° cruzam a 90° na mesma cota; 4 joelhos de 45° + 1 curva = 5 peças */
      var mT = MN, needT = mT + s + MN, meia = s * Math.SQRT2 / 2;
      var et = escolherTransp(B, [{ t: tq, outro: tf, deOutro: deF, antes: meia, depois: meia }, { t: tf, outro: tq, deOutro: deQ, antes: meia, depois: meia }], 0, B.TOL);
      if (et.ok && Lq >= needT - 1e-6 && Lf >= needT - 1e-6) {   // hid:ok micrômetro: tolerância numérica
        var Xd = Pn(mT + s / 2, s / 2, y0), ehQ = et.t === tq;
        var ptsQt = [Nq, Pn(mT, s, y0), ehQ ? Xd : null, Pn(mT + s, 0, y0), { x: Fq.x, y: Fq.y, z: Fq.z }].filter(function (q) { return q; });
        var ptsFt = [Nf, Pn(mT, 0, y0), ehQ ? null : Xd, Pn(mT + s, s, y0), { x: Ff.x, y: Ff.y, z: Ff.z }].filter(function (q) { return q; });
        var pqT = pedacosDe(c, tq, lq, ptsQt, FS, usados, ehQ ? 2 : null), pfT = pedacosDe(c, tf, lf, ptsFt, FS, usados, ehQ ? null : 2);
        return { ok: true, ops: pqT.ops.concat(pfT.ops), ids: pqT.ids.concat(pfT.ids), gQ: pqT.ids, gF: pfT.ids, joelhos: 4, curvas: 1, desvios: 0, desvio: { id: et.t.id, tipo: "degrau-transposicao", qual: et.t.sistema }, pecas: { joelho45: 4, curva_transposicao: 1 } };   // hid:ok contagem: 4 joelhos do degrau com curva
      }
      var motivoTransp = et.ok ? "o último trecho é curto para a curva de transposição (precisa de " + cmx(needT) + " cm)" : et.motivo;
      /* (2b) RESERVA — sem a curva (nenhum dos dois lados a admite): a quente sobe 45° e passa por cima; 8 joelhos de 45° */
      var a = Math.max(maxDn / 1000 + FOLGA_DN_DESVIO, MN / Math.SQRT2, (deQ + deF) / 2 + 0.01), f = MN, m = MN, wd = m + a + f, wq6 = wd + s + f + a, needQ = wq6 + MN, needF = wd + s + MN;   // hid:ok 1 cm de folga entre as paredes dos dois tubos
      if (Lq < needQ - 1e-6 || Lf < needF - 1e-6) return nao("o último trecho é curto para o cruzamento em degrau (a quente tem " + cmx(Lq) + " cm e precisa de " + cmx(needQ) + " cm; a fria tem " + cmx(Lf) + " cm e precisa de " + cmx(needF) + " cm)", true);   // hid:ok micrômetro: tolerância numérica
      var alt = y0 + a, P = Pn;
      var ptsQ = [Nq, P(m, s, y0), P(m + a, s, alt), P(wd, s, alt), P(wd + s, 0, alt), P(wd + s + f, 0, alt), P(wq6, 0, y0), { x: Fq.x, y: Fq.y, z: Fq.z }];
      var ptsF = [Nf, P(wd, 0, y0), P(wd + s, s, y0), { x: Ff.x, y: Ff.y, z: Ff.z }];
      var pq = pedacosDe(c, tq, lq, ptsQ, FS, usados), pf = pedacosDe(c, tf, lf, ptsF, FS, usados);
      return { ok: true, ops: pq.ops.concat(pf.ops), ids: pq.ids.concat(pf.ids), gQ: pq.ids, gF: pf.ids, joelhos: 8, curvas: 0, desvios: 1, desvio: { id: tq.id, modo: "cima", afastamento: a, tipo: "degrau", motivoTransp: motivoTransp }, pecas: { joelho45: 8 } };   // hid:ok contagem: 8 joelhos do degrau duplo
    }

    /* ---------- a conferência (a mesma para os dois jeitos) */
    function validar(pl) {
      var ops = pl.ops, ids = pl.ids, opsTodas = c.ops.concat(ops), FS2 = estadoFinal(B, c.estado, opsTodas, c.famDepois, c.copia, c.sel); if (!FS2) return falha("o estado depois da correção não fechou");
      var simC = aplicar(B, c.simBase, opsTodas); if (simC.falhou != null) return falha("o motor das instalações recusou a correção");
      var rDep = resumoRede(B, { instalacoes: simC.instalacoes, familias: c.famDepois }, c.aval), esp = somarPecas(c.rAntes, c.joelhos + pl.joelhos, c.curvas + pl.curvas);
      /* conexões, luvas e tipos iguais aos de antes (+ os joelhos de 45° do cruzamento). As pontas livres ficam de fora da conta: as de OUTRA louça ainda por corrigir contariam aqui */
      if (esp && !(esp.n === rDep.n && esp.luvas === rDep.luvas && esp.tipos === rDep.tipos)) return falha("a rede ficaria diferente da original (" + txtRede(rDep) + " em vez de " + txtRede(esp) + ")");
      var R = B.rede({ instalacoes: simC.instalacoes, familias: c.famDepois }, c.aval);
      if (arr(R.conectoresLivres).some(function (k) { return d3(k, cAF) <= tol || d3(k, cAQ) <= tol; })) return falha("um dos pontos da louça continuaria sem tubo");
      if (arr(R.pontasLivres).some(function (k) { return d3(k, Nq) <= tol * 2 || d3(k, Nf) <= tol * 2; })) return falha("uma das pontas refeitas ficaria solta");
      /* a fria e a quente não podem se tocar: a menor distância entre os eixos dos pedaços de uma e da outra ≥ a soma dos raios */
      var por = mapaPor(insDe(FS2).trechos), menor = Infinity, nosCurva = [];
      /* ... EXCETO no nó da curva de transposição: ali o tubo cruzado passa pelo vão do arco (a peça existe para isso) — só vale se a peça está gravada no tubo */
      trechosDe(FS2).forEach(function (t) { if (t.pecaFim === "curva_transposicao") nosCurva.push(t.p2); if (t.pecaIni === "curva_transposicao") nosCurva.push(t.p1); });
      pl.gQ.forEach(function (x) { pl.gF.forEach(function (y) {
        var p = por[String(x)], q = por[String(y)]; if (!p || !q) return;
        if (nosCurva.some(function (N) { return distSeg3(N, p.p1, p.p2) <= B.TOL && distSeg3(N, q.p1, q.p2) <= B.TOL; })) return;
        menor = Math.min(menor, distSegSeg3(p.p1, p.p2, q.p1, q.p2)); }); });
      if (menor < (deQ + deF) / 2 - 1e-6) return falha("os dois tubos se tocam no cruzamento (" + cmx(menor) + " cm entre os eixos)");   // hid:ok micrômetro: tolerância numérica
      var antes = chavesConflito(FS, c.aval, [tq.id, tf.id], c.obstaculos), depois = chavesConflito(FS2, c.aval, ids, c.obstaculos), novos = [];
      if (antes && depois) Object.keys(depois).forEach(function (k) { if (!(k in antes)) novos.push(depois[k]); });
      if (novos.length) return falha("a correção " + novos[0]);
      return { ok: true, ops: ops, joelhos: pl.joelhos, curvas: pl.curvas, desvios: pl.desvios, desvio: pl.desvio, pecas: pl.pecas, ids: ids, conflitosConferidos: !!(antes && depois) };
    }
    var motivos = [], aplicavel = null;
    var planos = [planoDireto, planoDegrau];
    for (var k = 0; k < planos.length; k++) {
      var pl = planos[k](), v;
      if (!pl.ok) { motivos.push(pl.motivo); if (pl.aplicavel && aplicavel == null) aplicavel = pl.motivo; continue; }
      v = validar(pl); if (v.ok) return v;
      motivos.push(v.motivo); if (aplicavel == null) aplicavel = v.motivo;
    }
    return falha(aplicavel || motivos[0] || "sem espaço para corrigir");
  }
  function porIdOps(estado, id) { return mapaPor(insDe(estado).trechos)[String(id)]; }
  function hzd(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }
  /* percorre as louças que trocaram de lado: corrige as simples (T.v = 2), o resto fica pendente. → { corrigidas:[{nome, desvio}], pendentes:[{nome, motivo}], ops, nDesvios } */
  function corrigirAfAq(c, trocadas) {
    var out = { corrigidas: [], pendentes: [], ops: [], nDesvios: 0, joelhos: 0, curvas: 0 };
    trocadas.forEach(function (tc) {
      if (!c.podeCorrigir) { out.pendentes.push({ nome: tc.nome, motivo: "o espelho gravado antes de 02/12/2026 (sem T.v = 2) não é refeito" }); return; }
      if (!c.E || !c.E._int) { out.pendentes.push({ nome: tc.nome, motivo: "o motor de edição de tubos não está carregado" }); return; }
      var cc = {}; Object.keys(c).forEach(function (k) { cc[k] = c[k]; }); cc.ops = c.ops.concat(out.ops); cc.joelhos = out.joelhos; cc.curvas = out.curvas;
      var r; try { r = corrigirUma(cc, tc.i); } catch (e) { r = { ok: false, motivo: "erro ao corrigir (" + (e && e.message ? e.message : e) + ")" }; }
      if (r.ok) { out.corrigidas.push({ nome: tc.nome, desvio: r.desvio, pecas: r.pecas, conflitosConferidos: r.conflitosConferidos }); out.ops = out.ops.concat(r.ops); out.nDesvios += r.desvios; out.joelhos += r.joelhos; out.curvas += r.curvas; }
      else out.pendentes.push({ nome: tc.nome, motivo: r.motivo });
    });
    return out;
  }


  /* ------------------------------------------------------------ o motor */
  function opsTransformar(estado, ids, T, modo, o) {
    o = o || {};
    var B = BI(), Pc = PR();
    if (!B || !Pc) return recusa("O motor das instalações ou o de precisão não carregou.");
    if (!Pc.validaT(T)) return recusa("Transformação inválida.");
    var copia = modo === "copiar", dy = num(o.dy, 0), tr = motorT(T, dy), avisos = [], aval = o.avaliarFam || null;
    var sel = colher(estado, ids);

    /* GIRAR: o tubo só gira em múltiplos de 45° */
    if (T.tipo === "girar" && !multiploDoPasso(num(T.graus, 0))) {
      var nTub = sel.trechos.length + sel.acessorios.length;
      if (nTub) avisos.push("Ângulo de tubo só 45° ou 90°: " + plural(nTub, "tubo/registro ficou", "tubos/registros ficaram") + " de fora do giro de " + String(r4(T.graus)).replace(".", ",") + "°.");
      sel.trechos = []; sel.acessorios = [];
    }
    if (!total(sel)) return { ok: true, vazio: true, ops: [], avisos: avisos, mapaIds: {}, resumo: "", soltas: 0, itens: { trechos: 0, pecas: 0, acessorios: 0 } };

    var usados = usadosDe(estado, o.usados || {}), mapa = {}, ops = [], porT = sel.porT;
    var emPar = {}, pares = [], avulsos = [];
    sel.acessorios.forEach(function (a) {
      var t = porT[String(a.trecho)], nv = porT[String(a.novoId)], dois = t && nv && sel.trechos.indexOf(t) >= 0 && sel.trechos.indexOf(nv) >= 0;
      if (dois && intacto(a, porT)) { pares.push({ a: a, t: t, nv: nv }); emPar[String(t.id)] = 1; emPar[String(nv.id)] = 1; }
      else avulsos.push(a);
    });

    /* 1) os ids novos (a tomada da ventilação precisa saber o id do esgoto novo antes) */
    if (copia) {
      sel.trechos.forEach(function (t) { mapa[String(t.id)] = gerarId(usados, t.id, estado, o.ops); });
      sel.pecas.forEach(function (k) { mapa[String(k.id)] = gerarId(usados, k.id, estado, o.ops); });
      sel.acessorios.forEach(function (a) { mapa[String(a.id)] = gerarId(usados, a.id, estado, o.ops); });
    } else {
      [].concat(sel.trechos, sel.pecas, sel.acessorios).forEach(function (x) { mapa[String(x.id)] = String(x.id); });
    }

    /* o registro de um tubo que NÃO foi todo selecionado: copiar = registro solto (aviso); mover = fica onde está (aviso) */
    var movem = avulsos.filter(function (a) { return copia || !intacto(a, porT); });
    if (!copia) {
      var parados = avulsos.filter(function (a) { return intacto(a, porT); });
      parados.forEach(function (a) { avisos.push("O registro " + a.id + " não andou: selecione também os dois tubos que ele divide."); });
      sel.acessorios = sel.acessorios.filter(function (a) { return parados.indexOf(a) < 0; });
    }
    if (copia) avulsos.filter(function (a) { return intacto(a, porT); }).forEach(function (a) { avisos.push("O registro " + a.id + " foi copiado sem o tubo (os dois tubos que ele divide não estavam na seleção): fica solto."); });

    /* 2) mover: o registro intacto sai (apagar emenda o tubo) antes dos tubos serem substituídos; o não-intacto também sai e volta solto */
    if (!copia) {
      pares.forEach(function (p) { ops.push({ op: "apagar", id: p.a.id }); });
      movem.forEach(function (a) { ops.push({ op: "apagar", id: a.id }); });
    }
    /* 3) os tubos */
    sel.trechos.forEach(function (t) {
      if (emPar[String(t.id)]) return;
      ops.push(opTrecho(t, mapa[String(t.id)], tr.pt(t.p1), tr.pt(t.p2), tr, copia, mapa));
    });
    var fusoes = [];   // os tubos emendados de cada registro intacto (o tubo inteiro, que o acessorio parte de novo)
    pares.forEach(function (p) {
      var inteiro = opTrecho(p.t, mapa[String(p.t.id)], tr.pt(p.t.p1), tr.pt(p.nv.p2), tr, copia, mapa);
      /* a ponta final do tubo inteiro é a ponta final da 2ª metade */
      ["juntaFim", "pecaFim", "partidoFim"].forEach(function (c) { if (p.nv[c] !== undefined) inteiro[c] = cp(p.nv[c]); else delete inteiro[c]; });
      delete inteiro.continua;
      var ct = p.t.continua, cn = p.nv.continua, c1 = ct === "p1" || ct === "ambos", c2 = cn === "p2" || cn === "ambos";
      if (c1 || c2) inteiro.continua = c1 && c2 ? "ambos" : (c1 ? "p1" : "p2");
      ops.push(inteiro); fusoes.push(p);
    });
    /* 4) as peças */
    sel.pecas.forEach(function (k) { ops.push(opPeca(k, mapa[String(k.id)], tr, copia)); });
    /* 5) os registros: nos pares, o acessorio parte o tubo inteiro nos MESMOS dois ids; os outros voltam soltos */
    pares.forEach(function (p) { ops.push(opAcessorio(p.a, mapa[String(p.a.id)], tr, { trecho: mapa[String(p.t.id)], novoId: mapa[String(p.nv.id)] })); });
    movem.forEach(function (a) { ops.push(opAcessorio(a, mapa[String(a.id)], tr, null)); });

    /* 5b) O PAVIMENTO DA PEÇA (rodada 3, A5/A6): subir/descer (dy) ou copiar na vertical tira a peça do pavimento marcado se a nova cota sai da faixa dele — a marca cai (campo removido);
       se continua dentro, fica. Sem a lista de níveis não dá para afirmar: a marca cai (o pavimento volta a sair da cota). A cópia para pavimento (js/hidpavimentos.js) regrava o destino depois. */
    if (dy !== 0) {   // hid:ok zero = sem deslocamento vertical
      var HPv = HP(), nvs = o.niveis || null;
      if (!nvs) { try { nvs = global.BimEdit && global.BimEdit.niveisAtuais ? global.BimEdit.niveisAtuais() : null; } catch (eNv) { nvs = null; } }
      ops.forEach(function (op) {
        if (!op || op.nivelId == null || op.nivelId === "") return;
        var ys = op.op === "trecho" && op.p1 && op.p2 ? [op.p1.y, op.p2.y] : (op.op === "peca" ? [op.y] : null);
        if (ys && !(HPv && HPv.marcaVale && HPv.marcaVale(op.nivelId, ys, nvs))) delete op.nivelId;
      });
    }

    /* 6) o estado depois: só a seleção (mover) ou só as cópias (copiar) — para conferir a rede e acertar as pontas dos tubos partidos */
    var antesIns = { trechos: sel.trechos.map(cp), pecas: sel.pecas.map(cp), acessorios: sel.acessorios.map(cp) };
    var simBase = copia ? {} : antesIns, sim = aplicar(B, simBase, ops);
    if (sim.falhou != null) return recusa("O motor das instalações recusou a operação " + (sim.falhou + 1) + " (" + sim.op.op + " " + (sim.op.id != null ? sim.op.id : "") + "): nada foi alterado.");
    var simT = mapaPor(sim.instalacoes.trechos), patches = [];
    pares.forEach(function (p) {
      [[p.t, "t"], [p.nv, "nv"]].forEach(function (par) {
        var orig = par[0], feito = simT[mapa[String(orig.id)]]; if (!feito) return;
        var patch = { op: "instAlterar", id: mapa[String(orig.id)] }, muda = false;
        CAMPOS_PONTA.forEach(function (c) {
          var lado = /Ini$/.test(c) ? "ini" : (/Fim$/.test(c) ? "fim" : "ambos");
          /* só o fim da 1ª metade e o início da 2ª nascem trocados pelo corte; o resto já veio certo */
          if (par[1] === "t" ? lado === "ini" : lado === "fim") return;
          var q = orig[c], f = feito[c];
          if (JSON.stringify(q) === JSON.stringify(f)) return;
          patch[c] = q === undefined ? LIMPA_PONTA[c] : cp(q); muda = true;
        });
        if (muda) patches.push(patch);
      });
    });
    if (patches.length) {
      patches.forEach(function (pt) { ops.push(pt); });
      sim = aplicar(B, simBase, ops);
      if (sim.falhou != null) return recusa("O motor das instalações recusou o ajuste das pontas do registro: nada foi alterado.");
    }

    /* 7) a conferência da rede: a cópia (ou a seleção movida) tem as MESMAS conexões da seleção original */
    var famAntes = sel.familias.map(cp), famDepois = sel.familias.map(function (f) {
      var c = Pc.transformarEl("familia", f, T); c.y = r6(num(f.y, 0) + dy); if (copia) c.id = String(f.id) + "~c"; return c;
    });
    var rAntes = null, rDepois = null, igual = true, afaq = null;
    try { rAntes = resumoRede(B, { instalacoes: antesIns, familias: famAntes }, aval); } catch (eA) { rAntes = null; }

    /* 7a) a louça real NAO e espelhada (a quente fica sempre do mesmo lado dela), mas o tubo reflete puro: a ponta que estava no conector de agua fria
       cai, depois do espelho, no conector de agua QUENTE da louça (e vice-versa). A rede nao liga tubo de um sistema no conector de outro. O caso simples se
       corrige SOZINHO (as ligações trocam de conector; onde se cruzam, um tubo passa por cima do outro com o desvio do HidEditar); o resto vira aviso */
    if (tr.espelha && sel.trechos.length && rAntes) {
      var trocadas = trocaAfAq(B, sel, famAntes, famDepois, tr, aval);
      if (trocadas.length) {
        var idsT = {}; ops.forEach(function (op) { if (op.op === "trecho") idsT[String(op.id)] = 1; if (op.op === "acessorio" && op.novoId != null) idsT[String(op.novoId)] = 1; });
        afaq = corrigirAfAq({ B: B, E: HE(), estado: estado, ops: ops, famDepois: famDepois, copia: copia, sel: sel, aval: aval, idsT: idsT, rAntes: rAntes, simBase: simBase,
                              obstaculos: o.obstaculos, hist: o.ops, podeCorrigir: T.v === 2 }, trocadas);
        if (afaq.ops.length) { ops = ops.concat(afaq.ops); sim = aplicar(B, simBase, ops); }
      }
    }
    try {
      var rEsp = afaq && (afaq.joelhos || afaq.curvas) ? somarPecas(rAntes, afaq.joelhos, afaq.curvas) : rAntes;
      rDepois = resumoRede(B, { instalacoes: sim.instalacoes, familias: famDepois }, aval);
      igual = igualRede(rEsp, rDepois);
      if (rEsp && !igual) avisos.push("A " + (copia ? "cópia" : "seleção movida") + " não ficou com as mesmas conexões da original (antes: " + txtRede(rEsp) + "; depois: " + txtRede(rDepois) + "): confira os tubos ligados às louças e às peças.");
    } catch (eR) { rAntes = rDepois = null; }
    if (afaq) {
      var nc = afaq.corrigidas.length, np = afaq.pendentes.length, nomesP = [];
      avisos.push("No espelho a água fria e a quente trocam de lado: " + (nc ? plural(nc, "louça corrigida", "louças corrigidas") + " sozinha" + (nc > 1 ? "s" : "") + " (cada tubo foi para o ponto certo)" : "nenhuma louça foi corrigida sozinha") + "; " + (np ? (np === 1 ? "1 ficou para conferir" : np + " ficaram para conferir") : "nenhuma ficou para conferir") + ".");
      afaq.corrigidas.forEach(function (c) {
        var d = c.desvio; if (!d) return;
        var cm1 = function (v) { return String(Math.round(v * 1000) / 10).replace(".", ","); };   // hid:ok m → cm com 1 casa
        if (d.tipo === "transposicao") avisos.push("Em " + c.nome + " a fria e a quente se cruzam na parede: o tubo de " + (d.qual === "agua_fria" ? "água fria" : "água quente") + " leva UMA curva de transposição no cruzamento (o outro passa pelo vão do arco): 1 peça, nenhum desvio.");
        else if (d.tipo === "degrau-transposicao") avisos.push("Em " + c.nome + " a fria e a quente se cruzam na parede (pontos muito juntos: cruzamento em degrau, só 45° e 90°): 4 joelhos de 45° + UMA curva de transposição no tubo de " + (d.qual === "agua_fria" ? "água fria" : "água quente") + " = 5 peças.");
        else avisos.push("Em " + c.nome + " a fria e a quente se cruzam na parede" + (d.tipo === "degrau" ? " (pontos muito juntos: cruzamento em degrau, só 45° e 90°, " + c.pecas.joelho45 + " joelhos de 45° — a quente tem 6, a fria 2)" : "") + ": o tubo de " + (d.modo === "cima" ? "água quente passa por cima" : "água fria passa por baixo") + " do outro, " + (d.tipo === "degrau" ? "com " : "num desvio de ") + cm1(d.afastamento) + " cm" + (d.tipo === "degrau" ? " de subida" : "") + (d.motivoTransp ? "; a curva de transposição não serve: " + String(d.motivoTransp).replace(/\.$/, "") : "") + ".");
      });
      afaq.pendentes.forEach(function (p) {
        if (nomesP.indexOf(p.nome) >= 0) return; nomesP.push(p.nome);
        avisos.push("No espelho a louça não é espelhada: a água fria e a quente de " + p.nome + " trocam de lado — religue com Ligar A→B (" + p.motivo + ").");
      });
    }

    /* 8) o que ficou solto */
    var fora = contarFora(estado, sel, aval), soltas = fora.pontas + (copia ? 0 : fora.pecas);
    if (soltas) avisos.push(copia ? plural(soltas, "ponta ficou solta na cópia", "pontas ficaram soltas na cópia") + ": ligue com Ligar A→B."
                                  : plural(soltas, "ligação com o que ficou parado foi cortada", "ligações com o que ficou parado foram cortadas") + ": ligue com Ligar A→B.");

    /* 9) a cópia não pode ter criado ligação com o que JÁ estava no desenho (pontas coincidentes: cópia em cima do original, ou encostada no vizinho) */
    var tudo = null;
    if (copia && !o.semTudo) {
      tudo = conferirTudo(estado, ops, "cópia", aval, famDepois);
      if (rAntes && tudo && tudo.depois.n !== tudo.antes.n + rAntes.n + (afaq ? afaq.joelhos + afaq.curvas : 0)) avisos.push("A cópia encosta no que já estava no desenho: a rede ficou com " + difConexoes(tudo.depois.n - tudo.antes.n - rAntes.n - (afaq ? afaq.joelhos + afaq.curvas : 0)) + " do que o esperado — confira se ela não caiu em cima de outro tubo.");
    }

    var itens = { trechos: sel.trechos.length, pecas: sel.pecas.length, acessorios: sel.acessorios.length }, partes = [];
    if (itens.trechos) partes.push(plural(itens.trechos, "tubo", "tubos"));
    if (itens.pecas) partes.push(plural(itens.pecas, "peça", "peças"));
    if (itens.acessorios) partes.push(plural(itens.acessorios, "registro", "registros"));
    return { ok: true, ops: ops, avisos: avisos, mapaIds: copia ? mapa : {}, resumo: partes.join(", "), soltas: soltas, itens: itens,
             rede: rAntes ? { antes: rAntes, depois: rDepois, igual: igual } : null, tudo: tudo, extraN: afaq ? afaq.joelhos + afaq.curvas : 0,
             afaq: afaq ? { corrigidas: afaq.corrigidas.map(function (c) { return c.nome; }), pendentes: afaq.pendentes.map(function (p) { return p.nome; }), motivos: afaq.pendentes.map(function (p) { return p.motivo; }), desvios: afaq.nDesvios, joelhos: afaq.joelhos, curvas: afaq.curvas, pecas: afaq.corrigidas.map(function (c) { return c.pecas; }) } : null, usados: usados, estadoDepois: { instalacoes: sim.instalacoes, familias: famDepois } };
  }

  /* o conjunto inteiro depois das ops: a cópia não pode ter criado ligação com o que já estava no desenho */
  function conferirTudo(estado, ops, rotulo, aval, fam) {
    var B = BI(); if (!B || !ops.length) return null;
    try {
      var ins = insDe(estado), antes = resumoRede(B, estado, aval), depois = aplicar(B, ins, ops);
      if (depois.falhou != null) return null;
      var est2 = {}; Object.keys(estado || {}).forEach(function (k) { est2[k] = estado[k]; });
      est2.instalacoes = depois.instalacoes; est2.familias = arr(estado && estado.familias).concat(arr(fam));
      var dep2 = resumoRede(B, est2, aval);
      return { antes: antes, depois: dep2, rotulo: rotulo };
    } catch (e) { return null; }
  }

  function opsMatriz(estado, ids, cfg, o) {
    o = o || {};
    var Pc = PR(); if (!Pc || !Pc.passosMatriz) return recusa("O motor de precisão não carregou.");
    var Ts = Pc.passosMatriz(cfg || {}), usados = usadosDe(estado, o.usados || {}), ops = [], mapas = [], avisos = [], itens = null, soltas = 0, fams = [], igual = true, vazio = true, resumo = "", somaN = 0;
    for (var i = 0; i < Ts.length; i++) {
      var r = opsTransformar(estado, ids, Ts[i], "copiar", { avaliarFam: o.avaliarFam, usados: usados, dy: num(o.dy, 0) * (i + 1), semTudo: true, ops: o.ops });
      if (!r.ok) return r;
      if (r.vazio && !r.ops.length) { r.avisos.forEach(function (a) { if (avisos.indexOf(a) < 0) avisos.push(a); }); continue; }
      vazio = false; itens = r.itens; resumo = r.resumo; soltas = r.soltas;
      r.ops.forEach(function (p) { ops.push(p); }); mapas.push(r.mapaIds);
      if (r.rede && !r.rede.igual) igual = false;
      if (r.rede) somaN += r.rede.antes.n + (r.extraN || 0);
      r.avisos.forEach(function (a) { if (avisos.indexOf(a) < 0) avisos.push(a); });
      if (r.estadoDepois) arr(r.estadoDepois.familias).forEach(function (f) { fams.push(f); });
    }
    if (vazio) return { ok: true, vazio: true, ops: [], avisos: avisos, mapaIds: [], resumo: "", soltas: 0, itens: { trechos: 0, pecas: 0, acessorios: 0 } };
    var tudo = conferirTudo(estado, ops, "matriz", o.avaliarFam || null, fams);
    if (tudo && tudo.depois.n !== tudo.antes.n + somaN) avisos.push("A matriz encosta no que já estava no desenho: a rede ficou com " + difConexoes(tudo.depois.n - tudo.antes.n - somaN) + " do que o esperado — confira se alguma cópia não caiu em cima de outro tubo.");
    return { ok: true, ops: ops, avisos: avisos, mapaIds: mapas, resumo: resumo, soltas: soltas, itens: itens, passos: Ts.length, igual: igual, tudo: tudo, usados: usados };
  }

  /* a prévia: os tubos transformados em planta (e uma cruz por peça) */
  function segmentos(estado, ids, T, o) {
    var Pc = PR(); if (!Pc || !Pc.validaT(T)) return [];
    o = o || {};
    var sel = colher(estado, ids), tr = motorT(T, 0), out = [];
    if (T.tipo === "girar" && !multiploDoPasso(num(T.graus, 0))) { sel.trechos = []; sel.acessorios = []; }
    sel.trechos.forEach(function (t) { var a = tr.pt(t.p1), b = tr.pt(t.p2); out.push([{ x: a.x, z: a.z }, { x: b.x, z: b.z }]); });
    sel.pecas.forEach(function (k) {
      var c = tr.pt({ x: k.x, y: k.y, z: k.z });
      out.push([{ x: c.x - MEIA_CRUZ, z: c.z }, { x: c.x + MEIA_CRUZ, z: c.z }], [{ x: c.x, z: c.z - MEIA_CRUZ }, { x: c.x, z: c.z + MEIA_CRUZ }]);
    });
    return out;
  }

  var HidTransformar = {
    VERSAO: 1, opsTransformar: opsTransformar, opsMatriz: opsMatriz, idsInstalacao: idsInstalacao, segmentos: segmentos,
    _int: { colher: colher, gerarId: gerarId, intacto: intacto, aplicar: aplicar, resumoRede: resumoRede, contarFora: contarFora, conferirTudo: conferirTudo, multiploDoPasso: multiploDoPasso, motorT: motorT }
  };
  global.HidTransformar = HidTransformar;
  if (typeof module !== "undefined" && module.exports) module.exports = HidTransformar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
