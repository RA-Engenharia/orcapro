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
  var CAMPOS_PECA = ["peca", "sistema", "material", "dn", "rotY", "saidaGirada", "rebaixo", "capacidade", "alturaPiso", "aplicacao", "prof", "tipoCaixa", "tampa", "nome", "comentarios", "faseCriada", "faseDemolida"];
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
    if (o.transpLado) { var v = tr.vec({ x: o.transpLado.x, y: 0, z: o.transpLado.z }); o.transpLado = { x: v.x, z: v.z }; }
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
      if (trocou) { var n = String(f.nome || f.famId || f.id); if (nomes.indexOf(n) < 0) nomes.push(n); }
    });
    return nomes;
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
    var rAntes = null, rDepois = null, igual = true;
    try {
      rAntes = resumoRede(B, { instalacoes: antesIns, familias: famAntes }, aval);
      rDepois = resumoRede(B, { instalacoes: sim.instalacoes, familias: famDepois }, aval);
      igual = igualRede(rAntes, rDepois);
    } catch (eR) { rAntes = rDepois = null; }
    if (rAntes && !igual) avisos.push("A " + (copia ? "cópia" : "seleção movida") + " não ficou com as mesmas conexões da original (antes: " + txtRede(rAntes) + "; depois: " + txtRede(rDepois) + "): confira os tubos ligados às louças e às peças.");

    /* 7b) a louça real NAO e espelhada (a quente fica sempre do mesmo lado dela), mas o tubo reflete puro: a ponta que estava no conector de agua fria
       cai, depois do espelho, no conector de agua QUENTE da louça (e vice-versa). A rede nao liga tubo de um sistema no conector de outro, entao o tubo
       fica solto: um aviso por louça diz o que fazer */
    if (tr.espelha && sel.trechos.length) {
      var trocadas = trocaAfAq(B, sel, famAntes, famDepois, tr, aval);
      trocadas.forEach(function (n) { avisos.push("No espelho a louça não é espelhada: a água fria e a quente de " + n + " trocam de lado — religue com Ligar A→B."); });
    }

    /* 8) o que ficou solto */
    var fora = contarFora(estado, sel, aval), soltas = fora.pontas + (copia ? 0 : fora.pecas);
    if (soltas) avisos.push(copia ? plural(soltas, "ponta ficou solta na cópia", "pontas ficaram soltas na cópia") + ": ligue com Ligar A→B."
                                  : plural(soltas, "ligação com o que ficou parado foi cortada", "ligações com o que ficou parado foram cortadas") + ": ligue com Ligar A→B.");

    /* 9) a cópia não pode ter criado ligação com o que JÁ estava no desenho (pontas coincidentes: cópia em cima do original, ou encostada no vizinho) */
    var tudo = null;
    if (copia && !o.semTudo) {
      tudo = conferirTudo(estado, ops, "cópia", aval, famDepois);
      if (rAntes && tudo && tudo.depois.n !== tudo.antes.n + rAntes.n) avisos.push("A cópia encosta no que já estava no desenho: a rede ficou com " + difConexoes(tudo.depois.n - tudo.antes.n - rAntes.n) + " do que o esperado — confira se ela não caiu em cima de outro tubo.");
    }

    var itens = { trechos: sel.trechos.length, pecas: sel.pecas.length, acessorios: sel.acessorios.length }, partes = [];
    if (itens.trechos) partes.push(plural(itens.trechos, "tubo", "tubos"));
    if (itens.pecas) partes.push(plural(itens.pecas, "peça", "peças"));
    if (itens.acessorios) partes.push(plural(itens.acessorios, "registro", "registros"));
    return { ok: true, ops: ops, avisos: avisos, mapaIds: copia ? mapa : {}, resumo: partes.join(", "), soltas: soltas, itens: itens,
             rede: rAntes ? { antes: rAntes, depois: rDepois, igual: igual } : null, tudo: tudo, usados: usados, estadoDepois: { instalacoes: sim.instalacoes, familias: famDepois } };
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
      if (r.rede) somaN += r.rede.antes.n;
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
