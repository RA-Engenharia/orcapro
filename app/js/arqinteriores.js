/* =====================================================================
 * arqinteriores.js — CADERNO DE INTERIORES POR AMBIENTE (fase 2a): planta de móveis + vistas
 * (motor PURO, ES5, sem DOM, Node-testável; no molde do js/arqpranchas.js). O estilo (penas, fonte, cota, marcador de vista,
 * nota de material, título) vem de js/arqestilo.js = chave `arquitetura_interiores` do Padrão RA; o carimbo é o RA e não passa por aqui.
 *
 *   ArqInteriores.listarAmbientes(dados, depois?)      → [{ id, nome, pav, nMoveis, nMarcenaria, padrao }]   o que a tela oferece (padrão = tem mobiliário/marcenaria)
 *   ArqInteriores.montar(c, cfgInt, geo, E)            → { itens: [{ def, D, escala, res }], avisos[] }      desenha as folhas (c = o contexto de js/arqpranchas.js)
 *   ArqInteriores.analisar(c, amb)                     → { amb, moveis, vistas[] }                           a leitura (paredes com móvel encostado, peças em elevação)
 *   ArqInteriores.linhasNota(m)                        → [{ t, cor? }]                                        o texto da nota de material de um móvel
 *
 * A SÉRIE POR AMBIENTE (folhas A3, 1:25 se couber, senão 1:50; numeração global INT-nn, carimbo "NN/MM" por ambiente):
 *   01 MÓVEIS - PLANTA BAIXA: recorte do ambiente (paredes cortadas, vãos, móveis e marcenaria em pegada), cotas internas, cotas de posição
 *      da marcenaria e UM MARCADOR DE VISTA (letra + "PR nn") por parede que tem móvel ou marcenaria encostada;
 *   02.. MÓVEIS - VISTAS a 1:25, até 2 por folha: a ELEVAÇÃO INTERNA da parede (plano paralelo à parede, de dentro do ambiente, do piso ao teto):
 *      parede cortada dos lados, piso e teto (0,30), vãos, rodapé (se o ambiente traz a altura), peças em vista (0,09), cadeias de cota horizontal
 *      (posições) e vertical (alturas), e NOTAS DE MATERIAL em colunas à esquerda e à direita, uma por móvel.
 * DE ONDE SAEM AS NOTAS: dos parâmetros de MATERIAL da família do móvel (Corpo, Frente, Tampo, Rack, Painel, Puxador… — tipoDado "material" em
 *   js/familiasmob.js, js/familiasmobcoz.js e js/familiasplanejado.js) já avaliados no tipo/instância; Fabricante/Marca/Ferragem/Cor só se a família ou
 *   a instância os trouxer (hoje nenhuma traz). O que falta sai "informe" em VERMELHO (regra do sistema: nunca inventar).
 * RODAPÉ só se o ambiente informa a altura no texto do acabamento de rodapé ("10 cm"); parede de topo/lateral só com a espessura da parede achada.
 * FASE 2b (js/arqintextras.js, ligadas e desligadas por tipo em cfg.interiores.folhas): MÓVEIS - CORTES 1:20 (marcador tipo B na planta), ELÉTRICO (planta e vistas com a altura dos pontos),
 *   LUMINOTÉCNICO (planta + detalhe 1:10 da sanca, se o forro tem), PEDRAS (folha geral, 1ª do caderno) e 00 IMAGENS ILUSTRATIVAS (só se marcada). O PR do marcador é o NN do carimbo da folha da vista/corte.
 * Teste: tools/test-arqinteriores.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function ES() { return dep("ArqEstilo", "./arqestilo.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  var VERMELHO = "#c00000";
  var VIVO = { existente: 1, novo: 1 };
  /* o que dispara uma vista e o que entra nela quando está encostado */
  var CATS_GATILHO = { mobiliario: 1, cozinha: 1, banho: 1, planejado: 1 };
  var CATS_VISTA = { mobiliario: 1, cozinha: 1, banho: 1, planejado: 1, loucas: 1 };
  var COL_MAX_MM = 46;             /* largura máxima de uma nota de material (mm de papel) */
  var ENCOSTA_M = 0.10;            /* a pegada do móvel está a até 10 cm do plano da parede */
  var LADO_VAZIO_M = 0.4;          /* parede menor que isso não leva vista */
  var JANELA_M = 0.45;             /* o recorte da planta: o ambiente + a espessura da parede em volta */
  var GANCHOS = { cortes_1_20: "js/arqintextras.js", eletrico: "js/arqintextras.js", luminotecnico: "js/arqintextras.js", pedras: "js/arqintextras.js", imagens: "js/arqintextras.js" };   /* fase 2b */

  /* ------------------------------------------------------------ LEITURA: móveis do ambiente */
  function dentro(P, p) { return GEO().pontoEmPol(p, P); }
  function ehMarcenaria(m) {
    return /^(cozinha|banho|planejado)$/.test(txt(m.categoria)) || /^ra-plan-|^ra-coz-|^ra-banho-bancada/.test(txt(m.famId)) || !!m.temEstado;
  }
  function movelNoAmbiente(m, a) {
    if (!m || !VIVO[m.status] || !CATS_VISTA[txt(m.categoria)] || arr(m.pts).length < 3) return false;
    if (m.pav != null && a.pav != null && m.pav !== a.pav) return false;
    return dentro(a.pts, GEO().centroide(m.pts));
  }
  function movelGatilho(m) { return !!CATS_GATILHO[txt(m.categoria)]; }
  /* louça e metal das famílias hidráulicas do RA ("hid-…", categoria "generico", menos a caixa d'água da cobertura): entram nas VISTAS das paredes (silhueta na posição e altura do modelo). Ficam de fora da
     planta e do gatilho do caderno de interiores: não mudam as folhas que já existiam (21/12/2026: as paredes do banho saíam vazias). */
  function louçaHid(m, a) {
    if (!m || !VIVO[m.status] || !/^hid-/.test(txt(m.famId)) || txt(m.famId) === "hid-caixa-dagua" || arr(m.pts).length < 3) return false;
    if (m.pav != null && a.pav != null && m.pav !== a.pav) return false;
    return dentro(a.pts, GEO().centroide(m.pts));
  }

  function listarAmbientes(dados, depois) {
    var base = arr((depois || dados).ambientes);
    return base.filter(function (a) { return a && VIVO[a.status]; }).map(function (a) {
      var ms = arr(dados.moveis).filter(function (m) { return movelNoAmbiente(m, a) && movelGatilho(m); });
      return { id: a.id, nome: a.nome, pav: a.pav, nMoveis: ms.length, nMarcenaria: ms.filter(ehMarcenaria).length, padrao: ms.length > 0 };
    });
  }

  /* QUAIS ambientes entram no caderno. ⚠ Os ambientes valem os da situação de DEPOIS (c.depois): numa reforma a parede demolida UNE dois cômodos e o id de um deles
     some. Antes o id marcado que não existia mais era descartado SEM AVISO e o caderno saía sem aquele ambiente (ou vazio). Agora todo id marcado que não gera
     folha diz o porquê, e lista vazia marcada ("nenhum") não vira o padrão escondido. */
  function escolherAmbientes(c, cfgInt, avisos) {
    var amis = arr((c.depois || c.dados).ambientes).filter(function (a) { return a && VIVO[a.status]; });
    var explicita = cfgInt && Array.isArray(cfgInt.ambientes), sel = explicita ? cfgInt.ambientes.map(String) : null;
    if (explicita && !sel.length) { avisos.push("Caderno de interiores: o caderno está ligado mas nenhum ambiente está marcado. Marque ao menos um ambiente na lista."); return []; }
    var escolhidos = amis.filter(function (a) {
      if (sel) return sel.indexOf(String(a.id)) >= 0;
      return arr(c.dados.moveis).some(function (m) { return movelNoAmbiente(m, a) && movelGatilho(m); });
    });
    if (!sel) arr(c.dados.ambientes).forEach(function (a0) {   /* sem lista do usuário: o ambiente que TEM móvel no modelo mas sumiu na situação proposta também é avisado */
      if (!a0 || !VIVO[a0.status] || amis.some(function (a) { return String(a.id) === String(a0.id); })) return;
      if (arr(c.dados.moveis).some(function (m) { return movelNoAmbiente(m, a0) && movelGatilho(m); })) avisos.push("Caderno de interiores: o ambiente \"" + txt(a0.nome) + "\" (" + a0.id + ") tem mobiliário, mas não existe na situação proposta (foi demolido ou unido a outro cômodo pela reforma): não gerei folha dele; o mobiliário entra no ambiente que o absorveu.");
    });
    if (sel) sel.forEach(function (id) {
      if (amis.some(function (a) { return String(a.id) === id; })) return;
      var ant = null; arr(c.dados.ambientes).forEach(function (a) { if (a && String(a.id) === id) ant = a; });
      avisos.push("Caderno de interiores: o ambiente " + (ant ? '"' + txt(ant.nome) + '" ' : "") + "(" + id + ") não existe na situação proposta (foi demolido ou unido a outro cômodo pela reforma): não gerei folha dele. Marque o ambiente que o substitui.");
    });
    if (!escolhidos.length) avisos.push(sel ? "Caderno de interiores: nenhum dos ambientes marcados existe na situação proposta." : "Caderno de interiores: nenhum ambiente com mobiliário ou marcenaria no modelo. Marque os ambientes na lista (sem móvel sai a planta e as vistas das paredes, com aviso).");
    return escolhidos;
  }

  /* ------------------------------------------------------------ CONTORNO DO AMBIENTE → PAREDES (arestas) */
  function limpar(P0) {
    var P = arr(P0).map(function (p) { return [p[0], p[1]]; });
    if (P.length > 1 && hip(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 1e-6) P.pop();
    var mudou = true;
    while (mudou && P.length > 3) {
      mudou = false;
      for (var i = 0; i < P.length; i++) {
        var a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length];
        var ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1], lu = hip(ux, uz), lv = hip(vx, vz);
        if (lu < 1e-6 || lv < 1e-6 || (Math.abs(ux * vz - uz * vx) / (lu * lv) < 1e-4 && ux * vx + uz * vz > 0)) { P.splice(i, 1); mudou = true; break; }
      }
    }
    return P;
  }
  function arestas(pts) {
    var P = limpar(pts), n = P.length, out = [], G = GEO();
    for (var i = 0; i < n; i++) {
      var A = P[i], B = P[(i + 1) % n], L = hip(B[0] - A[0], B[1] - A[1]);
      if (L < 1e-6) continue;
      var e = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n1 = [-e[1], e[0]], mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      var nIn = dentro(P, [mid[0] + n1[0] * 0.05, mid[1] + n1[1] * 0.05]) ? n1 : [-n1[0], -n1[1]];
      var d = [-nIn[0], -nIn[1]];             /* de quem olha: para a parede */
      var r = [-d[1], d[0]];                  /* a direita de quem olha */
      var ub = (B[0] - A[0]) * r[0] + (B[1] - A[1]) * r[1];
      out.push({ i: i, A: A, B: B, L: L, e: e, nIn: nIn, d: d, r: r, uMin: Math.min(0, ub), n: n });
    }
    void G;
    return out;
  }
  /* funde arestas consecutivas colineares já foi feito em limpar(); aqui só liga a anterior e a próxima */
  function ligar(E) { E.forEach(function (x, i) { x.ant = E[(i + E.length - 1) % E.length]; x.prox = E[(i + 1) % E.length]; }); return E; }
  /* a coordenada de elevação (u, a partir do canto esquerdo de quem olha) e a profundidade (0 = face da parede; negativa = dentro do ambiente) */
  function Ue(ed, p) { return (p[0] - ed.A[0]) * ed.r[0] + (p[1] - ed.A[1]) * ed.r[1] - ed.uMin; }
  function Dep(ed, p) { return (p[0] - ed.A[0]) * ed.d[0] + (p[1] - ed.A[1]) * ed.d[1]; }

  /* espessura da parede que fecha o canto: a parede (na planta) que contém o ponto logo atrás da aresta vizinha */
  function espessuraLado(c, ed, fim) {
    var canto, adj, sent;
    var r_igual_e = Math.abs(ed.r[0] - ed.e[0]) + Math.abs(ed.r[1] - ed.e[1]) < 1e-6;
    /* fim = 0: o canto da esquerda de quem olha (U = 0); 1: o da direita (U = L) */
    var cantoA = (fim === 0) === r_igual_e;
    canto = cantoA ? ed.A : ed.B; adj = cantoA ? ed.ant : ed.prox; sent = cantoA ? 1 : -1;
    if (!adj) return null;
    var p = [canto[0] + adj.d[0] * 0.02 + adj.e[0] * sent * 0.05, canto[1] + adj.d[1] * 0.02 + adj.e[1] * sent * 0.05], t = null;
    arr(c.dados.paredes).forEach(function (w) { if (t == null && VIVO[w.status] && !w.muro && dentro(w.pts, p)) t = w.espessura; });
    return t;
  }

  /* ------------------------------------------------------------ ELEVAÇÃO: as peças de um móvel no plano da parede */
  function mundo(m, x, z) {
    var cs = Math.cos(num(m.rotY, 0)), sn = Math.sin(num(m.rotY, 0));
    return [m.x + x * cs + z * sn, m.z - x * sn + z * cs];
  }
  var RE_TAMPO = /(quartzo|granito|marmore|mármore|pedra|tampo)/i;
  function pecasEmVista(m, ed, base) {
    var fonte = arr(m.pecas).slice();
    if (!fonte.length && m.caixaLocal) fonte = [{ x0: m.caixaLocal.x0, x1: m.caixaLocal.x1, y0: m.caixaLocal.y0, y1: m.caixaLocal.y1, z0: m.caixaLocal.z0, z1: m.caixaLocal.z1, mat: "" }];
    var out = [];
    fonte.forEach(function (q) {
      var us = [], deps = [];
      [q.x0, q.x1].forEach(function (x) { [q.z0, q.z1].forEach(function (z) { var w = mundo(m, x, z); us.push(Ue(ed, w)); deps.push(Dep(ed, w)); }); });
      var y0 = m.y + q.y0 - base, y1 = m.y + q.y1 - base;
      out.push({ u0: Math.min.apply(null, us), u1: Math.max.apply(null, us), y0: y0, y1: y1, s0: -Math.max.apply(null, deps), s1: -Math.min.apply(null, deps), dep: (Math.min.apply(null, deps) + Math.max.apply(null, deps)) / 2, mat: q.mat, tampo: RE_TAMPO.test(txt(q.mat)) && (y1 - y0) < 0.25 });
    });
    return out;
  }

  /* ------------------------------------------------------------ ANÁLISE DE UM AMBIENTE */
  function pe(c, amb) {
    if (amb.pe > 1.5) return { v: amb.pe, de: "ambiente" };
    var h = 0; arr(c.dados.paredes).forEach(function (w) { if (VIVO[w.status] && !w.muro && w.pav === amb.pav) h = Math.max(h, w.altura); });
    return h > 1.5 ? { v: h, de: "parede" } : { v: 0, de: "" };
  }
  function rodapeAltura(amb) {
    var s = txt(amb.rodape), m = /(\d+(?:[.,]\d+)?)\s*cm/i.exec(s);
    if (m) return num(m[1].replace(",", "."), 0) / 100;
    m = /(\d+[.,]\d+)\s*m\b/i.exec(s);
    return m ? num(m[1].replace(",", "."), 0) : 0;
  }
  function espessuraAtras(c, ed) {
    var mid = [(ed.A[0] + ed.B[0]) / 2 + ed.d[0] * 0.03, (ed.A[1] + ed.B[1]) / 2 + ed.d[1] * 0.03], t = null;
    arr(c.dados.paredes).forEach(function (w) { if (t == null && VIVO[w.status] && !w.muro && dentro(w.pts, mid)) t = w.espessura; });
    return t;
  }
  function pertoDoAmbiente(P, p, tol) {
    if (dentro(P, p)) return true;
    var G = GEO(), m = Infinity;
    for (var i = 0; i < P.length; i++) m = Math.min(m, G.distPontoSeg(p, P[i], P[(i + 1) % P.length]));
    return m <= tol;
  }
  function analisar(c, amb) {
    var d = c.dados, moveis = arr(d.moveis).filter(function (m) { return movelNoAmbiente(m, amb); }), avisos = [];
    var moveisV = moveis.concat(arr(d.moveis).filter(function (m) { return louçaHid(m, amb) && moveis.indexOf(m) < 0; }));   /* só as vistas leem esta lista */
    var P = pe(c, amb);
    if (!P.v) avisos.push("sem pé-direito conhecido (ambiente sem forro e parede sem altura): vistas não geradas");
    var E = ligar(arestas(amb.pts)).filter(function (x) { return x.L >= LADO_VAZIO_M; });
    var ele = arr(d.eletricos).filter(function (e) { return VIVO[e.status] && e.pav === amb.pav && pertoDoAmbiente(amb.pts, [e.x, e.z], 0.15); });
    var luzes = arr(d.luminarias).filter(function (l) { return VIVO[l.status] && l.pav === amb.pav && dentro(amb.pts, [l.x, l.z]); });
    /* cada ponto elétrico vai para a parede (aresta) a que está encostado: a de menor distância à face de dentro, dentro da faixa da espessura */
    var arestaDe = {};
    ele.forEach(function (e) {
      var melhor = null;
      E.forEach(function (ed, i) {
        var dp = Dep(ed, [e.x, e.z]), u = Ue(ed, [e.x, e.z]);
        if (dp < -0.06 || dp > 0.45 || u < -0.05 || u > ed.L + 0.05) return;
        var dist = Math.abs(Math.max(0, dp));
        if (!melhor || dist < melhor.dist) melhor = { i: i, dist: dist };
      });
      if (melhor) arestaDe[e.id] = melhor.i;
    });
    /* PONTOS HIDRÁULICOS DA LOUÇA (caderno executivo): os conectores (água fria, água quente, esgoto) das louças do ambiente, na altura do modelo, para a elevação da parede onde estão */
    var hidrosAmb = [];
    if (amb.todasParedes) {
      var Iconx = null; try { Iconx = dep("BimInst", "./biminst.js") || dep("BIMInst", "./biminst.js"); } catch (eI) { Iconx = null; }
      var idsLouca = {}; arr(d.moveis).forEach(function (m) { if (movelNoAmbiente(m, amb) || louçaHid(m, amb)) idsLouca[String(m.id)] = 1; });   /* móvel/louça com conector de água ou esgoto */
      if (Iconx && Iconx.conectoresDoEstado && c.estadoDepois && typeof c.avaliarFam === "function" && Object.keys(idsLouca).length) {
        var consH = []; try { consH = Iconx.conectoresDoEstado(c.estadoDepois, c.avaliarFam) || []; } catch (eC) { consH = []; }
        consH.forEach(function (k) { if (idsLouca[String(k.famInst)] && /^(agua_fria|agua_quente|esgoto)$/.test(txt(k.sistema)) && isFinite(k.x) && isFinite(k.z) && isFinite(k.y)) hidrosAmb.push({ sis: k.sistema, x: k.x, z: k.z, alt: k.y - amb.base, id: k.id }); });
      }
    }
    var arestaHid = {};
    hidrosAmb.forEach(function (h) {
      var melhor = null;
      E.forEach(function (ed, i) {
        var dp = Dep(ed, [h.x, h.z]), u = Ue(ed, [h.x, h.z]);
        if (dp < -0.06 || dp > 0.45 || u < -0.05 || u > ed.L + 0.05) return;
        var dist = Math.abs(Math.max(0, dp));
        if (!melhor || dist < melhor.dist) melhor = { i: i, dist: dist };
      });
      if (melhor) arestaHid[h.id] = melhor.i;
    });
    function montaVista(ed, i, modo) {
      var itens = [];
      moveisV.forEach(function (m) {
        var ds = m.pts.map(function (p) { return (p[0] - ed.A[0]) * ed.nIn[0] + (p[1] - ed.A[1]) * ed.nIn[1]; });
        var perto = ds.filter(function (v) { return v <= ENCOSTA_M; }).length;
        if (perto < 2 || Math.min.apply(null, ds) < -0.2) return;
        var us = m.pts.map(function (p) { return Ue(ed, p); }), u0 = Math.max(0, Math.min.apply(null, us)), u1 = Math.min(ed.L, Math.max.apply(null, us));
        if (u1 - u0 < 0.05) return;
        var pecas = pecasEmVista(m, ed, amb.base).map(function (q) { q.u0 = Math.max(0, q.u0); q.u1 = Math.min(ed.L, q.u1); return q; }).filter(function (q) { return q.u1 - q.u0 > 0.004 && q.y1 - q.y0 > 0.004; });
        if (!pecas.length) return;
        var y0 = Math.min.apply(null, pecas.map(function (q) { return q.y0; })), y1 = Math.max.apply(null, pecas.map(function (q) { return q.y1; }));
        itens.push({ m: m, u0: u0, u1: u1, y0: Math.max(0, y0), y1: y1, pecas: pecas, marc: ehMarcenaria(m), gatilho: movelGatilho(m), louca: moveis.indexOf(m) < 0, prof: Math.max.apply(null, ds) });   /* a frente do móvel: até onde ele avança no ambiente */
      });
      var pontos = [];
      ele.forEach(function (e) { if (arestaDe[e.id] === i) pontos.push({ e: e, u: Math.max(0, Math.min(ed.L, Ue(ed, [e.x, e.z]))), alt: e.alt }); });
      pontos.sort(function (a, b) { return a.u - b.u; });
      var vaos = [];
      arr(d.vaos).forEach(function (v) {
        if (!VIVO[v.status] || v.pav !== amb.pav) return;
        var w = null; arr(d.paredes).forEach(function (x) { if (x.id === v.parede) w = x; });
        var t = w ? w.espessura : 0.15, dp = Dep(ed, [v.x, v.z]), u = Ue(ed, [v.x, v.z]);
        if (dp < -0.05 || dp > t + 0.05 || u < -0.01 || u > ed.L + 0.01) return;
        var a0 = Math.max(0, u - v.largura / 2), a1 = Math.min(ed.L, u + v.largura / 2);
        if (a1 - a0 < 0.05) return;
        vaos.push({ u0: a0, u1: a1, y0: v.peitoril, y1: v.peitoril + v.altura, tipo: v.tipo, cod: v.cod, nome: v.nome, famId: v.famId });
      });
      var hidros = []; hidrosAmb.forEach(function (h) { if (arestaHid[h.id] === i) hidros.push({ sis: h.sis, u: Math.max(0, Math.min(ed.L, Ue(ed, [h.x, h.z]))), alt: h.alt }); });
      return { ed: ed, L: ed.L, itens: itens, pontos: pontos, hidros: hidros, comPontos: !!amb.todasParedes && modo === "mov", vaos: vaos, base: amb.base, H: P.v, tEsq: espessuraLado(c, ed, 0), tDir: espessuraLado(c, ed, 1), tFundo: espessuraAtras(c, ed), rodape: rodapeAltura(amb), ang: Math.atan2(ed.d[0], -ed.d[1]), modo: modo };
    }
    function ordenar(lista) {
      lista.forEach(function (v) { var a = v.ang < -1e-9 ? v.ang + 2 * Math.PI : v.ang; v.ordem = a; });
      lista.sort(function (p, q) { return p.ordem - q.ordem; });
      lista.forEach(function (v, i) { v.letra = String.fromCharCode(65 + (i % 26)); });
      return lista;
    }
    var vistas = [], vistasEle = [];
    E.forEach(function (ed, i) {
      var v = montaVista(ed, i, "mov");
      if (v.itens.some(function (it) { return it.gatilho; })) {
        v.itens.forEach(function (it) { if (it.y1 > P.v + 0.01) avisos.push("a peça " + it.m.nome + " (" + r3(it.y1) + " m) passa do pé-direito (" + r3(P.v) + " m) na vista da parede de " + r3(ed.L) + " m: conferir"); });
        vistas.push(v);
      }
      if (arestaDe && ele.some(function (e) { return arestaDe[e.id] === i; })) vistasEle.push(montaVista(ed, i, "ele"));
    });
    /* ⚠ AMBIENTE SEM MOBILIÁRIO (ou sem móvel encostado em parede): o caderno NUNCA sai mudo. Gera a planta e a vista de TODAS as paredes (vãos, pé-direito,
       cotas), sem peça, e AVISA. Antes saía só a planta, e quando a lista do usuário (checkbox marcado) tinha ambiente sem móvel parecia que o caderno não gerava. */
    var semMobiliario = false;
    /* amb.todasParedes (caderno executivo, js/arqcadambientes.js): as vistas internas por ambiente pedem TODAS as paredes, com ou sem móvel encostado */
    if ((!vistas.length || amb.todasParedes) && P.v) {
      var tinhaVista = vistas.length; vistas = [];
      E.forEach(function (ed, i) { vistas.push(montaVista(ed, i, "mov")); });
      semMobiliario = !tinhaVista && vistas.length > 0;
      if (semMobiliario) avisos.push(moveis.some(movelGatilho) ? "nenhum móvel está encostado em parede (a 10 cm do plano): as vistas das paredes saíram só com vãos e cotas, sem mobiliário" : "sem mobiliário no modelo neste ambiente: a planta e as vistas das paredes saíram só com vãos e cotas (modele o mobiliário para detalhar)");
    }
    ordenar(vistas); ordenar(vistasEle);
    /* os cortes 1:20: um por módulo de marcenaria encostado com profundidade relevante (a partir de 30 cm); as letras seguem as das vistas */
    var cortes = [];
    vistas.forEach(function (v) {
      /* o plano de corte atravessa tudo o que está na mesma posição da parede (a base e o aéreo da cozinha entram no MESMO corte) */
      var grupos = [];
      v.itens.slice().sort(function (a, b) { return a.u0 - b.u0; }).forEach(function (it) {
        if (!(it.marc && it.gatilho && it.prof >= 0.30)) return;
        var g = null; grupos.forEach(function (q) { if (!g && Math.min(q.u1, it.u1) - Math.max(q.u0, it.u0) > 0.10) g = q; });
        if (g) { g.its.push(it); g.u0 = Math.max(g.u0, it.u0); g.u1 = Math.min(g.u1, it.u1); } else grupos.push({ its: [it], u0: it.u0, u1: it.u1 });
      });
      grupos.forEach(function (g) {
        var prim = g.its.slice().sort(function (a, b) { return b.prof - a.prof; })[0];
        cortes.push({ v: v, it: prim, its: g.its, u: (g.u0 + g.u1) / 2, uMin: g.u0, uMax: g.u1 });
      });
    });
    cortes.forEach(function (ct, i) { ct.letra = String.fromCharCode(65 + ((vistas.length + i) % 26)); });
    /* as alturas dos pontos elétricos usadas no ambiente (cada uma tem uma linha na legenda e um símbolo) */
    var alts = [], semAlt = false;
    ele.forEach(function (e) { if (e.alt == null) semAlt = true; else if (alts.indexOf(Math.round(e.alt * 100) / 100) < 0) alts.push(Math.round(e.alt * 100) / 100); });
    alts.sort(function (a, b) { return a - b; });
    return { amb: amb, semMobiliario: semMobiliario, moveis: moveis, loucas: moveisV.filter(function (m) { return moveis.indexOf(m) < 0; }), vistas: P.v ? vistas : [], vistasEle: P.v ? vistasEle : [], cortes: P.v ? cortes : [], eletricos: ele, luzes: luzes, alturasEle: alts, semAltura: semAlt, pe: P, avisos: avisos };
  }

  var CAMPOS_OUTROS = { fabricante: /^(fabricante|marca)$/i, ferragem: /^(ferragem|dobradica|dobradiça|corredica|corrediça|puxador)$/i, cor: /^cor$/i };
  function valorDe(m, rx) {
    var ks = Object.keys(m.valores || {}).concat(Object.keys(m.inst || {})), achou = "";
    ks.forEach(function (k) { if (!achou && rx.test(k)) { var v = (m.inst && m.inst[k] != null && txt(m.inst[k]) !== "") ? m.inst[k] : (m.valores || {})[k]; if (txt(v).trim() !== "" && typeof v !== "boolean") achou = txt(v).trim(); } });
    return achou;
  }
  function linhasNota(m) {
    var nome = txt(m.nome).replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim(), ls = [{ t: nome }], tem = false, falta = [];
    arr(m.parMat).forEach(function (k) {
      var v = txt((m.inst && m.inst[k] != null && txt(m.inst[k]) !== "") ? m.inst[k] : (m.valores || {})[k]).trim();
      if (!v) return;
      if (CAMPOS_OUTROS.ferragem.test(k)) return;
      tem = true; ls.push({ t: k.replace(/_/g, " ") + ": " + v });
    });
    if (!tem) ls.push({ t: "material: informe", cor: VERMELHO });
    var fab = valorDe(m, CAMPOS_OUTROS.fabricante), fer = valorDe(m, CAMPOS_OUTROS.ferragem), cor = valorDe(m, CAMPOS_OUTROS.cor);
    if (cor) ls.push({ t: "cor: " + cor });
    if (fab) ls.push({ t: "fabricante: " + fab }); else falta.push("fabricante");
    if (fer) ls.push({ t: "ferragem: " + fer }); else falta.push("ferragem");
    if (falta.length) ls.push({ t: falta.join(" e ") + ": informe", cor: VERMELHO });
    return ls;
  }
  /* quebra cada linha na coluna (a continuação leva a mesma cor) */
  function quebrarNota(ls, h) {
    var S = ES(), out = [];
    ls.forEach(function (l) { S.quebrar(S.maiusc(l.t), h, COL_MAX_MM).forEach(function (s) { out.push({ t: s, cor: l.cor }); }); });
    return out;
  }

  /* ------------------------------------------------------------ MEDIDAS E COLOCAÇÃO DAS NOTAS DA VISTA (em mm acima do piso) */
  function blocoNota(n) { var N = ES().NOTA_MATERIAL; return { cima: N.baseline_acima_da_linha_mm + (n - 1) * N.entrelinha_mm + 0.727 * ES().TEXTOS.nota_de_material + 0.4, baixo: 0.5 }; }
  function colocarNotas(v, k) {
    var S = ES(), h = S.TEXTOS.nota_de_material, itens = v.itens.slice().sort(function (a, b) { return (a.u0 + a.u1) - (b.u0 + b.u1); }), H = v.H * k, mid = v.L * k / 2;
    var cols = { E: [], D: [] }, notas = [], semLugar = [], rod = null;
    /* vista humanizada: a chamada do RODAPÉ ("RODAPÉ ... H = 15 cm") ocupa a coluna da direita na altura dele; as notas dos móveis desviam */
    if (v.humano && v.humano.rodapeTxt && v.rodape > 0.01 && v.rodape < v.H) {
      var tRod = S.maiusc(v.humano.rodapeTxt); rod = { t: tRod, y: v.rodape * k / 2, w: S.largTexto(tRod, h) };
      cols.D.push({ y: rod.y, cima: h * 0.8 + 0.6, baixo: 0.6 });
    }
    itens.forEach(function (it) {
      var ls = quebrarNota(linhasNota(it.m), h), w = 0, bl = blocoNota(ls.length);
      ls.forEach(function (l) { w = Math.max(w, S.largTexto(l.t, h)); });
      var yLo = it.y0 * k, yHi = Math.min(it.y1, v.H) * k, pref = ((it.u0 + it.u1) / 2) * k <= mid ? ["E", "D"] : ["D", "E"], feito = null;
      for (var si = 0; si < 2 && !feito; si++) {
        var lado = pref[si], ocup = cols[lado], ys = [];
        var centro = (yLo + yHi) / 2;
        for (var d = 0; d <= (yHi - yLo) / 2 + 0.01; d += 0.5) { ys.push(centro + d); if (d > 0) ys.push(centro - d); }
        for (var q = 0; q < ys.length && !feito; q++) {
          var y = ys[q];
          if (y < yLo + 1 || y > yHi - 1 || y - bl.baixo < -1.5 || y + bl.cima > H + 2.5) continue;
          /* a seta precisa cair em cima de uma peça deste móvel (a mais perto da coluna) */
          var cobre = it.pecas.filter(function (p) { return p.y0 * k <= y && p.y1 * k >= y; });
          if (!cobre.length) continue;
          if (ocup.some(function (o) { return !(y + bl.cima + 1.2 < o.y - o.baixo || y - bl.baixo - 1.2 > o.y + o.cima); })) continue;
          var larg = cobre.filter(function (p) { return (p.u1 - p.u0) * k >= 4; }), lista = larg.length ? larg : cobre;
          var alvo = lado === "E" ? lista.reduce(function (a, b) { return a.u0 <= b.u0 ? a : b; }) : lista.reduce(function (a, b) { return a.u1 >= b.u1 ? a : b; });
          var px = lado === "E" ? alvo.u0 * k + Math.min(1.0, (alvo.u1 - alvo.u0) * k / 2) : alvo.u1 * k - Math.min(1.0, (alvo.u1 - alvo.u0) * k / 2);
          feito = { it: it, ls: ls, w: w, lado: lado, y: y, cima: bl.cima, baixo: bl.baixo, px: px };
          ocup.push({ y: y, cima: bl.cima, baixo: bl.baixo });
        }
      }
      if (feito) notas.push(feito); else semLugar.push(it.m.nome);
    });
    var wE = 0, wD = 0; notas.forEach(function (n) { if (n.lado === "E") wE = Math.max(wE, n.w); else wD = Math.max(wD, n.w); });
    if (rod) wD = Math.max(wD, rod.w);
    return { notas: notas, semLugar: semLugar, wE: wE ? wE + 3 : 0, wD: wD ? wD + 3 : 0, rodape: rod };
  }

  /* ------------------------------------------------------------ TAMANHO DE UMA VISTA NA FOLHA (mm) */
  function medirVista(v, k) {
    var S = ES(), tE = (v.tEsq || 0) * k, tD = (v.tDir || 0) * k, nt = v.modo === "ele" ? { notas: [], semLugar: [], wE: 0, wD: 0 } : colocarNotas(v, k), entre = S.entreCadeias(Math.round(1000 / k));
    var cotaW = tE + S.afastamento1() + entre + 5;
    /* caderno executivo (referência p13): título EMBAIXO do desenho (v.tituloEmbaixo) e, na vista humanizada (v.humano), a cadeia de alturas também no lado direito + a coluna das chamadas com ponto */
    var topo = v.tituloEmbaixo ? 3 : 14, baixo = v.tituloEmbaixo ? 12 : 0, wR = v.humano ? tD + S.afastamento1() + 7 : 0, wCh = v.humano ? (v.humano.wChamada || 0) : 0;
    var w = nt.wE + cotaW + v.L * k + tD + 4 + nt.wD + 2 + wR + wCh, h = topo + v.H * k + 2 + S.afastamento1() + entre + 5 + baixo;
    return { w: w, h: h, k: k, nt: nt, tE: tE, tD: tD, cotaW: cotaW, entre: entre, topo: topo, baixo: baixo, wR: wR, wCh: wCh };
  }

  /* ------------------------------------------------------------ DESENHO DA VISTA */
  function niveisVerticais(v, k) {
    var ys = [0, v.H];
    if (v.rodape > 0.01 && v.rodape < v.H) ys.push(v.rodape);
    v.itens.forEach(function (it) { ys.push(it.y0, Math.min(it.y1, v.H)); var ap = it.m.valores && it.m.valores.Altura; if (it.y0 < 0.02 && typeof ap === "number" && ap > 0.2 && ap < it.y1 - 0.01) ys.push(ap); });   /* a altura da bancada/base: o parâmetro Altura da família (do piso ao topo do tampo), não um número nosso */
    ys = ys.filter(function (y) { return y >= -1e-6 && y <= v.H + 1e-6; }).sort(function (a, b) { return a - b; });
    var out = [], minimo = 2.6 / k;
    ys.forEach(function (y) { if (!out.length || y - out[out.length - 1] >= minimo) out.push(y); else if (y === v.H) { out.pop(); out.push(y); } });
    if (out[0] > 1e-6) out.unshift(0);
    return out;
  }
  function niveisHorizontais(v, k) {
    var us = [0, v.L];
    v.itens.forEach(function (it) { if (it.marc || it.gatilho) us.push(it.u0, it.u1); });
    us = us.filter(function (u) { return u >= -1e-6 && u <= v.L + 1e-6; }).sort(function (a, b) { return a - b; });
    var out = [], minimo = 2.6 / k;
    us.forEach(function (u) { if (!out.length || u - out[out.length - 1] >= minimo) out.push(u); else if (u === v.L) { out.pop(); out.push(u); } });
    return out;
  }
  /* ------------------------------------------------------------ SÍMBOLO DO PONTO ELÉTRICO (triângulo; uma variante por altura) */
  function simboloPonto(D, x, y, variante, cam, t) {
    var S = ES(); t = t || 1.6;
    var P = [[x - t, y + t * 0.75], [x + t, y + t * 0.75], [x, y - t]];
    if (variante === 1) D.cheio(P, cam === "ARQ-LUMINARIA" ? S.CORES.luminotecnico : S.CORES.preto);
    else D.poli(P, cam || "ARQ-SIMBOLO", true);
    if (variante === 2) D.circ(x, y + t * 0.1, 0.35, cam || "ARQ-SIMBOLO");
    if (variante === 3) D.linha(x - t * 0.55, y + t * 0.1, x + t * 0.55, y + t * 0.1, cam || "ARQ-SIMBOLO");
  }
  var COR_HID = { agua_fria: "#1F6FD0", agua_quente: "#D61B0A", esgoto: "#8A8A8A" }, SIGLA_HID = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES" };
  function pontosDaParede(c, D, v, XP, YP) {
    var d = DS(), lista = [], semLugar = 0;
    arr(v.pontos).forEach(function (p) {
      if (p.alt == null || !isFinite(p.alt) || p.alt > v.H) return;
      simboloPonto(D, XP(p.u), YP(p.alt), 0, "ARQ-SIMBOLO", 1.4);
      lista.push({ x: XP(p.u), y: YP(p.alt), t: (p.e.tipo === "interruptor" ? "INT " : (p.e.tipo === "tomada" ? "TOM " : "PTO ")) + Math.round(p.alt * 100) });
    });
    var foraArea = 0;
    arr(v.hidros).forEach(function (h) {
      if (!isFinite(h.alt)) return;
      /* ⚠ volta 2 do Codex, item 6: a altura do conector é a do MODELO, com sinal (esgoto abaixo do piso = "ES -12", não "ES 0"). Ponto fora da área desenhada (abaixo do piso ou acima do pé-direito)
         não some nem vira 0: o símbolo fica na borda mais próxima, o rótulo diz "(FORA)" e a pendência vai ao check-list. */
      var fora = h.alt < -0.005 || h.alt > v.H + 0.01;
      if (fora) foraArea++;
      var x = XP(h.u), y = YP(Math.min(v.H, Math.max(0, h.alt)));
      D.circ(x, y, 1.2, "ARQ-SIMBOLO"); D.ponto(x, y, 0.6, COR_HID[h.sis]);
      lista.push({ x: x, y: y, t: SIGLA_HID[h.sis] + " " + Math.round(h.alt * 100) + (fora ? " (FORA)" : "") });
    });
    if (foraArea && c.avisos) c.avisos.push("Página " + (c.def && c.def.numero) + ": " + foraArea + " ponto(s) de água/esgoto fora da área desenhada da vista (abaixo do piso ou acima do pé-direito); o rótulo traz a altura real do modelo com sinal.");
    lista.forEach(function (q) {
      var w = d.largTexto(q.t, 1.7) + 0.6, hh = 1.7 * 1.2, cands = [[2.2, 0.6], [-2.2 - w, 0.6], [2.2, -2.6], [-2.2 - w, -2.6], [-w / 2, -3.4], [-w / 2, 5.2], [2.2, 3.4], [-2.2 - w, 3.4]], i, ok = false;
      for (i = 0; i < cands.length && !ok; i++) {
        var bx = [q.x + cands[i][0], q.y + cands[i][1] - hh * 0.8, q.x + cands[i][0] + w, q.y + cands[i][1] + hh * 0.3];
        if (D.livre(bx, 0.25)) { D.texto(q.x + cands[i][0], q.y + cands[i][1], q.t, 1.7, { cor: "#333" }); ok = true; }
      }
      if (!ok) semLugar++;
    });
    if (semLugar && c.avisos) c.avisos.push("Página " + (c.def && c.def.numero) + ": " + semLugar + " ponto(s) da parede sem lugar livre para o rótulo (altura em cm do piso).");
  }
  function varianteAltura(an, alt) { if (alt == null) return 0; var i = an.alturasEle.indexOf(Math.round(alt * 100) / 100); return i < 0 ? 0 : i % 4; }

  /* ------------------------------------------------------------ VISTA HUMANIZADA (caderno executivo, referência p13): cor, material, louça, porta com sentido, janela com caixilho
     Tudo sai do modelo: a COR da tinta só se o texto do acabamento a nomeia (sem nome: cinza-claro e "informe" na legenda); o preenchimento das peças vem do material da família. */
  var COR_NOMES = [[/cinza\s*(chumbo|grafite|escuro)|grafite|chumbo/, "#8f8f8f"], [/cinza/, "#c9c9c9"], [/branc|gelo|neve/, "#f4f4f1"], [/bege|areia|palha|creme/, "#e7dcc0"], [/amarel/, "#f1e29b"], [/azul/, "#bcd3e8"], [/verde|oliva/, "#c4dcbc"],
    [/\bros(a|ada|ado)\b|\bsalm/, "#edc8cc"], [/\bmarsala\b|\bvinho\b|\bbordo\b/, "#b86a6a"], [/\bterracota\b|\bterra\b|\bbarro\b|\btelha/, "#cf9373"], [/preto/, "#4a4a4a"], [/madeira|amadeirad|freij|carvalho|nogueira|ipe|cumaru/, "#c9a071"], [/laranja/, "#f0b27a"], [/lil|roxo|violet/, "#cdbde0"]];
  function semAc(t) { var s2 = txt(t); return (s2.normalize ? s2.normalize("NFD").replace(/[̀-ͯ]/g, "") : s2).toLowerCase(); }
  function corDeTexto(t) {
    var s2 = semAc(t), i; if (!s2) return null;
    for (i = 0; i < COR_NOMES.length; i++) if (COR_NOMES[i][0].test(s2)) return COR_NOMES[i][1];
    return null;
  }
  var MAT_COR = [[/vidro|espelho|cristal/, "#dbe9f4"], [/quartz|granit|marmor|pedra|silestone|dekton|tampo/, "#c3c3c3"], [/inox|aco|alumin|metal|cromad|latao/, "#c3c9cd"], [/preto|black|grafite/, "#5d5d5d"], [/madeira|mdf|freij|carvalho|nogueira|amadeir|compensad|laminad|ipe|cumaru|rustic/, "#cfa77a"],
    [/branc|laca|porcelan|louca|ceram/, "#f7f7f5"], [/cinza/, "#d2d2d2"], [/tecido|estofad|couro|linho/, "#d9cfc3"]];
  function corMat(mat) {
    var s2 = semAc(mat), i; if (!s2) return null;
    for (i = 0; i < MAT_COR.length; i++) if (MAT_COR[i][0].test(s2)) return MAT_COR[i][1];
    return null;
  }
  /* chamada do caderno executivo: traço fino com PONTO preto no objeto (não seta) e o texto alinhado ao fim da linha */
  function notaPonto(D, px, py, xt, linhas, h) {
    var S = ES(), N = S.NOTA_MATERIAL, esq = xt < px, ls = arr(linhas).map(function (l) { return (l && typeof l === "object") ? { t: S.maiusc(l.t), cor: l.cor } : { t: S.maiusc(l) }; }).filter(function (l) { return !!l.t; });
    h = h || S.TEXTOS.nota_de_material; if (!ls.length) return null;
    D.linha(xt, py, px, py, "ARQ-LIDER");
    D.add('<circle cx="' + r3(px) + '" cy="' + r3(py) + '" r="0.55" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
    var y = py - N.baseline_acima_da_linha_mm;
    for (var i = ls.length - 1; i >= 0; i--) { D.texto(xt, y, ls[i].t, h, { al: esq ? "E" : "D", cor: ls[i].cor }); y -= N.entrelinha_mm; }
    return { h: ls.length * N.entrelinha_mm };
  }
  /* título EMBAIXO, alinhado à esquerda, normal (não negrito): "VISTA 01 - BANHO SOCIAL" e, na linha de baixo, "ESCALA 1 : 25" menor (referência p13, p09) */
  function tituloAbaixo(D, x, yBase, nome, escala) {
    var S = ES(), tN = 3.5, tE = 1.9;
    D.texto(x, yBase + tN * 0.8, S.maiusc(nome), tN);
    if (escala) D.texto(x, yBase + tN * 0.8 + tE * 1.5 + 0.8, escala === "SEM ESCALA" ? "SEM ESCALA" : "ESCALA " + String(escala).replace(/^1:\s*/, "1 : "), tE);
    return tN * 0.8 + tE * 1.5 + 2.6;
  }
  function simboloLouca(D, it, XP, YP, k) {
    var t = semAc(txt(it.m.famId) + " " + txt(it.m.nome)), x0 = XP(it.u0), x1 = XP(it.u1), yb = YP(it.y0), yt = YP(Math.min(it.y1, it.y1)), w = x1 - x0, h = yb - yt, E = D.estilo("ARQ-FINA");
    if (w < 3 || h < 3) return;
    if (/bacia|vaso/.test(t)) {          /* caixa acoplada atrás (retângulo alto) + tampa/assento à frente */
      D.ret(x0 + w * 0.18, yt + h * 0.02, w * 0.64, h * 0.42, "ARQ-FINA");
      D.add('<path d="M ' + r3(x0 + w * 0.12) + "," + r3(yt + h * 0.52) + " L " + r3(x1 - w * 0.12) + "," + r3(yt + h * 0.52) + " Q " + r3(x1 - w * 0.12) + "," + r3(yb - h * 0.04) + " " + r3(x0 + w * 0.5) + "," + r3(yb - h * 0.04) + " Q " + r3(x0 + w * 0.12) + "," + r3(yb - h * 0.04) + " " + r3(x0 + w * 0.12) + "," + r3(yt + h * 0.52) + ' Z" fill="none"' + E + "/>");
    } else if (/lavat|cuba|pia\b/.test(t) && !/bancada/.test(t)) {   /* bojo em arco e coluna */
      D.add('<path d="M ' + r3(x0) + "," + r3(yt + h * 0.3) + " Q " + r3(x0 + w * 0.5) + "," + r3(yb - h * 0.2) + " " + r3(x1) + "," + r3(yt + h * 0.3) + '" fill="none"' + E + "/>");
      D.linha(x0, yt + h * 0.3, x1, yt + h * 0.3, "ARQ-FINA");
    } else if (/chuveiro|ducha/.test(t)) {   /* haste e cabeça */
      D.linha(x0 + w * 0.5, yt + h * 0.05, x0 + w * 0.5, yt + h * 0.55, "ARQ-FINA"); D.circ(x0 + w * 0.5, yt + h * 0.62, Math.min(w, h) * 0.28, "ARQ-FINA");
    }
  }
  /* a porta de giro em elevação: o V tracejado (o vértice é a dobradiça; o modelo NÃO traz o lado, então o vértice vai à esquerda e a folha pede conferência) */
  function simboloPorta(D, P, o) {
    var ins = Math.min(0.9, (P[1][0] - P[0][0]) / 7), x0 = P[0][0] + ins, x1 = P[1][0] - ins, yt = P[0][1] + ins, yb = P[3][1] - ins;
    if (x1 - x0 < 2 || yb - yt < 4) return;
    D.ret(x0, yt, x1 - x0, yb - yt, "ARQ-FINA");
    if (/correr/.test(semAc(txt(o.famId) + " " + txt(o.nome)))) { var xm = (x0 + x1) / 2; D.linha(xm, yt, xm, yb, "ARQ-FINA"); return; }
    D.linha(x0, (yt + yb) / 2, x1, yt, "ARQ-OCULTA"); D.linha(x0, (yt + yb) / 2, x1, yb, "ARQ-OCULTA");
    D.linha(x1 - 2.4, (yt + yb) / 2 - 1.5, x1 - 2.4, (yt + yb) / 2 + 1.5, "ARQ-BATENTE");   /* a maçaneta, do lado oposto à dobradiça */
  }
  function simboloJanela(D, P, o) {
    var ins = Math.min(0.9, (P[1][0] - P[0][0]) / 8, (P[3][1] - P[0][1]) / 8), x0 = P[0][0] + ins, x1 = P[1][0] - ins, yt = P[0][1] + ins, yb = P[3][1] - ins;
    if (x1 - x0 < 1.5 || yb - yt < 1.5) return;
    D.ret(x0, yt, x1 - x0, yb - yt, "ARQ-FINA");
    var t = semAc(txt(o.famId) + " " + txt(o.nome));
    if (/correr/.test(t)) D.linha((x0 + x1) / 2, yt, (x0 + x1) / 2, yb, "ARQ-FINA"); else D.linha(x0, (yt + yb) / 2, x1, (yt + yb) / 2, "ARQ-FINA");
  }

  /* ------------------------------------------------------------ DESENHO DA VISTA (modo "mov": móveis e notas; modo "ele": pontos elétricos e alturas) */
  function desenharVista(c, v, X0, Y0, med, num2, an) {
    var D = c.D, d = DS(), S = ES(), G = GEO(), k = med.k, den = Math.round(1000 / k), ele = v.modo === "ele", hum = v.humano || null, topo = med.topo != null ? med.topo : 14;
    d.escalaCota(D, den);
    var Ypiso = Y0 + topo + v.H * k, Ytop = Ypiso - v.H * k, L = v.L;
    function XP(u) { return X0 + u * k; }
    function YP(y) { return Ypiso - y * k; }
    if (!v.tituloEmbaixo) S.titulo(D, X0 - med.cotaW - med.nt.wE, Y0, num2, (v.prefixoTitulo ? v.prefixoTitulo + " - " : "") + (ele ? "ELÉTRICO - VISTA " : "VISTA ") + v.letra + (v.sufixoTitulo ? " " + v.sufixoTitulo : ""), "1:" + den);   /* prefixoTitulo: o caderno executivo põe o nome do ambiente no título */
    function parede(xa, xb) {
      var P = [[xa, Ytop], [xb, Ytop], [xb, Ypiso], [xa, Ypiso]];
      d.fundoPol(D, P, "#bdbdbd"); G.hachuraLinhas(P, 1.6, 45).forEach(function (s) { D.linha(s[0], s[1], s[2], s[3], "ARQ-HACHURA"); });
      D.poli(P, "ARQ-PAREDE", true);
    }
    /* a face da parede com a COR da tinta (humanizada) por baixo de tudo */
    if (hum && !ele) d.fundoPol(D, [[XP(0), Ytop], [XP(L), Ytop], [XP(L), Ypiso], [XP(0), Ypiso]], hum.corParede || "#ececec");
    if (v.tEsq) parede(X0 - med.tE, X0);
    if (v.tDir) parede(XP(L), XP(L) + med.tD);
    var xa = X0 - med.tE, xb = XP(L) + med.tD;
    D.linha(xa, Ypiso, xb, Ypiso, "ARQ-PAREDE"); D.linha(xa, Ytop, xb, Ytop, "ARQ-PAREDE");
    if (!v.tEsq) D.linha(X0, Ytop, X0, Ypiso, "ARQ-PAREDE");
    if (!v.tDir) D.linha(XP(L), Ytop, XP(L), Ypiso, "ARQ-PAREDE");
    v.vaos.forEach(function (o) {
      var P = [[XP(o.u0), YP(Math.min(o.y1, v.H))], [XP(o.u1), YP(Math.min(o.y1, v.H))], [XP(o.u1), YP(Math.max(o.y0, 0))], [XP(o.u0), YP(Math.max(o.y0, 0))]];
      d.fundoPol(D, P, hum && !ele ? (o.tipo === "janela" ? "#e4eef6" : "#f7f5f0") : "#fff"); D.poli(P, "ARQ-VAO", true);
      if (hum && !ele) { if (o.tipo === "janela") simboloJanela(D, P, o); else if (o.tipo === "porta") simboloPorta(D, P, o); }
      else if (o.tipo === "janela") D.linha(P[0][0], (P[0][1] + P[3][1]) / 2, P[1][0], (P[0][1] + P[3][1]) / 2, "ARQ-ARCO");
    });
    if (v.rodape > 0.01 && v.rodape < v.H) {
      var cortes = [0]; v.vaos.filter(function (o) { return o.tipo === "porta" && o.y0 < 0.02; }).sort(function (a, b) { return a.u0 - b.u0; }).forEach(function (o) { cortes.push(o.u0, o.u1); }); cortes.push(L);
      for (var ic = 0; ic + 1 < cortes.length; ic += 2) if (cortes[ic + 1] - cortes[ic] > 0.01) {
        if (hum && !ele) d.fundoPol(D, [[XP(cortes[ic]), YP(v.rodape)], [XP(cortes[ic + 1]), YP(v.rodape)], [XP(cortes[ic + 1]), YP(0)], [XP(cortes[ic]), YP(0)]], "#d6d6d6");
        D.linha(XP(cortes[ic]), YP(v.rodape), XP(cortes[ic + 1]), YP(v.rodape), "ARQ-FINA");
      }
    }
    var todas = [];
    v.itens.forEach(function (it) { it.pecas.forEach(function (q) { todas.push(q); }); });
    todas.sort(function (a, b) { return b.dep - a.dep; });
    todas.forEach(function (q) {
      var u0 = Math.max(0, q.u0), u1 = Math.min(L, q.u1), y0 = Math.max(0, q.y0), y1 = Math.min(v.H, q.y1);
      if (u1 <= u0 || y1 <= y0) return;
      if ((u1 - u0) * k < 0.35 && (y1 - y0) * k < 0.35) return;
      var P = [[XP(u0), YP(y1)], [XP(u1), YP(y1)], [XP(u1), YP(y0)], [XP(u0), YP(y0)]];
      d.fundoPol(D, P, hum && !ele ? (corMat(q.mat) || (q.tampo ? "#c3c3c3" : "#f3f1ec")) : "#fff"); D.poli(P, ele ? "ARQ-CONTEXTO" : (q.tampo ? "ARQ-BATENTE" : "ARQ-FINA"), true);
    });
    if (hum && !ele) v.itens.forEach(function (it) { simboloLouca(D, it, XP, YP, k); });
    /* elétrico: o ponto na altura certa (centro da caixa), com o guia até a régua de alturas */
    var semAlt = [];
    if (ele) v.pontos.forEach(function (p) {
      if (p.alt == null) { semAlt.push(p.e.nome); return; }
      D.linha(X0, YP(p.alt), XP(p.u), YP(p.alt), "ARQ-HACHURA");
      simboloPonto(D, XP(p.u), YP(p.alt), varianteAltura(an, p.alt), "ARQ-SIMBOLO", 1.6);
    });
    /* PONTOS NA PAREDE (caderno executivo): tomada e interruptor (do modelo elétrico) e os pontos de água fria, água quente e esgoto das louças, na posição e na altura do modelo, cada um com rótulo curto */
    /* cotas verticais */
    var ny = ele ? niveisEleV(v, k) : niveisVerticais(v, k), a1 = S.afastamento1(), off1 = med.tE + a1;
    if (ny.length >= 2) {
      var Pv = ny.map(function (y) { return [X0, YP(y)]; }), vv = []; for (var i = 0; i + 1 < ny.length; i++) vv.push(d.cotaTxt(ny[i + 1] - ny[i]));
      D.cadeia(Pv, off1, vv, { offs: [off1 + 3, off1 + 6] });
      if (ny.length > 2) D.cadeia([[X0, YP(0)], [X0, YP(v.H)]], off1 + med.entre, [d.cotaTxt(v.H)], { semExt: true, offs: [off1 + med.entre + 3] });
      /* humanizada: a mesma cadeia de alturas também à DIREITA (referência p13: cotas de altura dos dois lados) */
      if (hum) {
        var offR = -(med.tD + a1), PvR = ny.map(function (y) { return [XP(L), YP(y)]; });
        D.cadeia(PvR, offR, vv, { offs: [offR - 3, offR - 6] });
      }
    }
    /* cota horizontal: com UM trecho só (a parcial é igual à total) sai só a total — antes saía duas vezes o mesmo número */
    var nu = ele ? niveisEleH(v, k) : niveisHorizontais(v, k);
    if (nu.length >= 2) {
      var ofh = -a1;
      if (nu.length === 2) D.cadeia([[XP(0), Ypiso], [XP(L), Ypiso]], ofh, [d.cotaTxt(L)], { semExt: true, offs: [ofh - 3] });
      else {
        var Ph = nu.map(function (u) { return [XP(u), Ypiso]; }), vh = []; for (var j = 0; j + 1 < nu.length; j++) vh.push(d.cotaTxt(nu[j + 1] - nu[j]));
        D.cadeia(Ph, ofh, vh, { offs: [ofh - 3, ofh - 6] });
        D.cadeia([[XP(0), Ypiso], [XP(L), Ypiso]], ofh - med.entre, [d.cotaTxt(L)], { semExt: true, offs: [ofh - med.entre - 3] });
      }
    }
    /* ⚠ os pontos entram DEPOIS das cotas: o rótulo do ponto no piso ("ES 0") caía em cima da cota horizontal, que só existia depois (a conferência acusava texto × MET-COTA) */
    if (!ele && v.comPontos) pontosDaParede(c, D, v, XP, YP);
    var xtE = X0 - med.cotaW - med.nt.wE, xtD = XP(L) + med.tD + 4 + (med.wR || 0) + med.nt.wD;
    med.nt.notas.forEach(function (n) {
      if (hum && !ele) notaPonto(D, X0 + n.px, Ypiso - n.y, n.lado === "E" ? xtE : xtD, n.ls);
      else S.notaMaterial(D, X0 + n.px, Ypiso - n.y, n.lado === "E" ? xtE : xtD, n.ls);
    });
    /* a chamada do rodapé: ponto na faixa do rodapé, texto na coluna da direita */
    if (hum && !ele && med.nt.rodape) notaPonto(D, XP(L) - 1.6, Ypiso - med.nt.rodape.y, xtD, [med.nt.rodape.t]);
    if (v.tituloEmbaixo) {
      var yT = Ypiso + 2 + a1 + med.entre + 5, xT = X0 - med.tE;
      tituloAbaixo(D, xT, yT, (v.tituloVista || "VISTA " + v.letra), "1:" + den);
    }
    return { Ypiso: Ypiso, semLugar: med.nt.semLugar, semAlt: semAlt };
  }
  function niveisEleV(v, k) {
    var ys = [0, v.H]; v.pontos.forEach(function (p) { if (p.alt != null && p.alt > 0 && p.alt < v.H) ys.push(p.alt); });
    ys.sort(function (a, b) { return a - b; });
    var out = [], minimo = 2.6 / k; ys.forEach(function (y) { if (!out.length || y - out[out.length - 1] >= minimo) out.push(y); else if (y === v.H) { out.pop(); out.push(y); } });
    return out;
  }
  function niveisEleH(v, k) {
    var us = [0, v.L]; v.pontos.forEach(function (p) { us.push(p.u); });
    us.sort(function (a, b) { return a - b; });
    var out = [], minimo = 2.6 / k; us.forEach(function (u) { if (!out.length || u - out[out.length - 1] >= minimo) out.push(u); else if (u === v.L) { out.pop(); out.push(u); } });
    return out;
  }

  /* ------------------------------------------------------------ PLANTA: a base (título, paredes cortadas, vãos), marcadores e cadeias de posição */
  function clipSemiplano(P, f) {
    var out = [];
    for (var i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], fa = f(a), fb = f(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { var t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  }
  function recortarRet(P, W) {
    var q = P;
    [function (p) { return p[0] - W[0]; }, function (p) { return W[2] - p[0]; }, function (p) { return p[1] - W[1]; }, function (p) { return W[3] - p[1]; }].forEach(function (f) { if (q.length >= 3) q = clipSemiplano(q, f); });
    return q.length >= 3 ? q : null;
  }
  function escolherEscalaPlanta(A, caixa, opt) {
    opt = opt || {};
    var esc = [25, 50, 75, 100], w = caixa[2] - caixa[0], h = caixa[3] - caixa[1];
    for (var i = 0; i < esc.length; i++) { var k = 1000 / esc[i]; if (w * k + 16 + (opt.esq || 0) <= A.w && h * k + 16 + 18 + 22 + (opt.topo || 0) + (opt.baixo || 0) <= A.h) return { escala: esc[i], k: k }; }
    return { escala: 100, k: 10, estourou: true };
  }
  function quadOrient(ctr, u, v, hu, vMenos, vMais) {
    function P(a, b) { return [ctr[0] + u[0] * a + v[0] * b, ctr[1] + u[1] * a + v[1] * b]; }
    return [P(-hu, -vMenos), P(hu, -vMenos), P(hu, vMais), P(-hu, vMais)];
  }
  /* o recorte do ambiente na folha: o título, as paredes e pilares cortados, os vãos. opt = { numero, nome, topo, esq, baixo } (mm reservados em volta) */
  function baseDaPlanta(c, an, opt) {
    var D = c.D, d = DS(), S = ES(), G = GEO(), A = c.A, amb = an.amb, dados = c.dados, avisos = [];
    var bb = amb.bbox || G.bbox(amb.pts), W = [bb[0] - JANELA_M, bb[1] - JANELA_M, bb[2] + JANELA_M, bb[3] + JANELA_M];
    var es = escolherEscalaPlanta(A, W, opt), k = es.k;
    if (c.escForcada) { es = { escala: c.escForcada, k: 1000 / c.escForcada }; k = es.k; }   /* retentativa do arranjo: a planta sem lugar livre para cotas e marcadores sobe de escala (mais folga no papel) */
    if (es.estourou) avisos.push("o ambiente não cabe em 1:75 na folha A3: usei 1:100");
    var ox = A.x + 8 + (opt.esq || 0) + (A.w - 16 - (opt.esq || 0) - (W[2] - W[0]) * k) / 2, oy = A.y + 18 + (opt.topo || 0), M = d.mapa(W, ox, oy, k);
    d.escalaCota(D, es.escala);
    /* caderno executivo (c.tituloPlanta): "PLANTA BAIXA - NOME / ESCALA 1 : 25" EMBAIXO do desenho, à esquerda, sem o número grande */
    if (c.tituloPlanta) tituloAbaixo(D, A.x + 4, Math.min(A.y + A.h - 11, oy + (W[3] - W[1]) * k + 34), c.tituloPlanta, "1:" + es.escala); else S.titulo(D, A.x + 4, A.y + 2, opt.numero || "01", opt.nome, "1:" + es.escala);
    var inter = function (pts) { var b = G.bbox(pts); return !(b[2] < W[0] || b[0] > W[2] || b[3] < W[1] || b[1] > W[3]); };
    var paredes = [], pilares = [], porId = {};
    arr(dados.paredes).forEach(function (w) {
      if (!VIVO[w.status] || w.muro || w.pav !== amb.pav || !inter(w.pts)) return;
      porId[w.id] = w; var q = recortarRet(w.pts, W);
      if (q) paredes.push({ id: w.id, pts: q, status: w.status, espessura: w.espessura, rotY: w.rotY });
    });
    arr(dados.pilares).forEach(function (p) { if (!VIVO[p.status] || p.pav !== amb.pav || !inter(p.pts)) return; var q = recortarRet(p.pts, W); if (q) pilares.push({ id: p.id, pts: q, status: p.status }); });
    var vaos = arr(dados.vaos).filter(function (v) { return VIVO[v.status] && porId[v.parede] && v.x >= W[0] && v.x <= W[2] && v.z >= W[1] && v.z <= W[3]; });
    d.paredesPlanta(D, M, paredes, "layout", vaos); d.pilaresPlanta(D, M, pilares, "layout");
    d.vaosPlanta(D, M, vaos, porId, "layout");
    return { M: M, k: k, es: es, W: W, avisos: avisos, porId: porId };
  }
  /* a cadeia de cotas ao longo de uma parede: us = posições (m, de 0 a L) já ordenadas; afMm = distância da parede até a linha de cota (para dentro do ambiente) */
  function cadeiaParede(c, M, k, v, us, afMm) {
    var D = c.D, d = DS(), ed = v.ed, ut = [];
    us.slice().sort(function (a, b) { return a - b; }).forEach(function (u) { if (!ut.length || u - ut[ut.length - 1] >= 2.6 / k) ut.push(u); else if (u === v.L) { ut.pop(); ut.push(u); } });
    if (ut.length < 3) return false;
    var pp = ut.map(function (u) { return M.P(ed.A[0] + ed.r[0] * (u + ed.uMin), ed.A[1] + ed.r[1] * (u + ed.uMin)); }), vals = [];
    for (var i = 0; i + 1 < ut.length; i++) vals.push(d.cotaTxt(ut[i + 1] - ut[i]));
    var ux = pp[pp.length - 1][0] - pp[0][0], uz = pp[pp.length - 1][1] - pp[0][1], Ln = hip(ux, uz) || 1, nx = uz / Ln, nz = -ux / Ln, sg = (nx * -ed.d[0] + nz * -ed.d[1]) > 0 ? 1 : -1;
    /* a linha de cota e as de chamada não podem passar por cima de um texto já escrito (a cota da outra parede, o rótulo), e os NÚMEROS da cadeia não podem cair
       sobre traço (marcador de vista/corte, outra cota): o afastamento anda, para fora, até achar lugar. 1ª rodada: exigente (linhas + textos); 2ª: só texto. */
    var ux1 = ux / Ln, uz1 = uz / Ln, hN = d.S.alturaCota(D.escCota || 25), bN = hN * 0.76 + 3.2;
    var ex0 = c.cadeiaExtra || 0, cands = [], of = null;
    for (var q0 = 0; q0 < 28; q0++) cands.push(afMm + ex0 + q0 * 4.5);
    cands.push(afMm - 3);
    
    function textoLivre(o2) {
      for (var i2 = 0; i2 + 1 < pp.length; i2++) {
        var mx = (pp[i2][0] + pp[i2 + 1][0]) / 2 + nx * o2, mz = (pp[i2][1] + pp[i2 + 1][1]) / 2 + nz * o2, hw = d.largTexto(vals[i2], hN) / 2 + 0.6;
        var q = [[mx - ux1 * hw - nx * bN, mz - uz1 * hw - nz * bN], [mx + ux1 * hw - nx * bN, mz + uz1 * hw - nz * bN], [mx + ux1 * hw + nx * bN, mz + uz1 * hw + nz * bN], [mx - ux1 * hw + nx * bN, mz - uz1 * hw + nz * bN]];
        if (!D.livreQ(q, 0.1)) return false;
      }
      return true;
    }
    for (var rodada = 0; rodada < 2 && of == null; rodada++) {
      for (var ci = 0; ci < cands.length; ci++) {
        var o2 = sg * cands[ci], livre = true;
        [0, 4.5, 9].forEach(function (ex) { var o4 = o2 + sg * ex; pp.forEach(function (p) { if (livre && D.cortaTexto(p[0], p[1], p[0] + nx * o4, p[1] + nz * o4)) livre = false; }); });   /* as chamadas de cada ponto até a linha e as duas fileiras */
        [0, 4.5, 9].forEach(function (ex) { var o3 = o2 + sg * ex; if (livre && D.cortaTexto(pp[0][0] + nx * o3 - ux1 * 9, pp[0][1] + nz * o3 - uz1 * 9, pp[pp.length - 1][0] + nx * o3 + ux1 * 9, pp[pp.length - 1][1] + nz * o3 + uz1 * 9)) livre = false; });   /* a linha de cota e as duas fileiras de chamada */
        if (livre && rodada === 0 && !textoLivre(o2)) livre = false;
        if (livre) { of = o2; break; }
      }
    }
    /* sem lugar do lado de dentro (um texto no caminho de toda chamada): a cadeia vai para FORA, do outro lado da parede, com as chamadas — nunca por cima */
    for (var qf = 0; qf < 14 && of == null; qf++) {
      var o5 = -sg * (4 + qf * 4.5), livre5 = true;
      [0, 4.5, 9].forEach(function (ex) {
        var o6 = o5 - sg * ex; pp.forEach(function (p) { if (livre5 && D.cortaTexto(p[0], p[1], p[0] + nx * o6, p[1] + nz * o6)) livre5 = false; });
        if (livre5 && D.cortaTexto(pp[0][0] + nx * o6 - ux1 * 9, pp[0][1] + nz * o6 - uz1 * 9, pp[pp.length - 1][0] + nx * o6 + ux1 * 9, pp[pp.length - 1][1] + nz * o6 + uz1 * 9)) livre5 = false;
      });
      if (livre5 && textoLivre(o5)) of = o5;
    }
    var fora = of != null && of * sg < 0;
    if (of == null) of = sg * afMm;
    var sgo = of * sg < 0 ? -sg : sg;
    D.cadeia(pp, of, vals, { offs: [of + sgo * 4.5, of + sgo * 9] });
    return true;
  }
  function marcadorA(c, ctx, v, pr, avisos) {
    var D = c.D, S = ES(), amb = ctx.amb, M = ctx.M, k = ctx.k, ed = v.ed;
    var itMov = v.itens.filter(function (it) { return !it.louca; });   /* a louça hidráulica só aparece na vista: o marcador da planta segue a regra de antes (a planta não a desenha) */
    var us = (itMov.length ? itMov.map(function (it) { return (it.u0 + it.u1) / 2; }) : v.pontos.map(function (p) { return p.u; })), umid = us.length ? us.reduce(function (a, b) { return a + b; }, 0) / us.length : v.L / 2;   /* ⚠ vista sem peça nem ponto (ambiente sem mobiliário): o meio da parede; antes 0/0 = NaN no desenho */
    var ang = (Math.atan2(ed.d[0], -ed.d[1]) * 180) / Math.PI, achou = null, med = null;
    /* 1ª rodada: a caixa livre é a do marcador inteiro (a barra tem 22 mm, com o PR nn abaixo); 2ª: só o corpo (15 mm) quando o ambiente é apertado */
    [{ hu: 11.5 / k, ap: 8.5 / k, tr: 9 / k }, { hu: 7.5 / k, ap: 7.9 / k, tr: 7.2 / k }, { hu: 7.5 / k, ap: 7.9 / k, tr: 7.2 / k, solto: true }].forEach(function (md) { if (achou) return; med = md; busca(); });
    function busca() {
    var profA = Math.max.apply(null, [0].concat(itMov.map(function (it) { return it.prof; }))) * k;
    for (var s = Math.max(11, profA + 10); s <= profA + 120 && !achou; s += 2) {
      for (var dl = 0; dl <= (v.L * k) / 2 && !achou; dl += 3) {
        [1, -1].forEach(function (sg2) {
          if (achou) return;
          var sd = s / k, u = umid + sg2 * dl / k;
          if (!med.solto && (u < med.hu || u > v.L - med.hu)) return;
          var cm = [ed.A[0] + ed.r[0] * (u + ed.uMin) + ed.nIn[0] * sd, ed.A[1] + ed.r[1] * (u + ed.uMin) + ed.nIn[1] * sd];
          var Q = quadOrient(cm, ed.r, ed.nIn, med.hu, med.ap, med.tr);
          if (!(med.solto ? dentro(amb.pts, cm) : Q.every(function (p) { return dentro(amb.pts, p); }))) return;   /* 3ª rodada: só o ponto do marcador precisa estar no ambiente (parede curta) */
          var QP = Q.map(function (p) { return M.P(p[0], p[1]); });
          if (D.livreQ([QP[0], QP[1], QP[2], QP[3]], 0.5)) achou = cm;
        });
      }
    }
    }
    if (!achou) { avisos.push("sem lugar livre para o marcador da vista " + v.letra); achou = [ed.A[0] + ed.r[0] * (umid + ed.uMin) + ed.nIn[0] * 0.5, ed.A[1] + ed.r[1] * (umid + ed.uMin) + ed.nIn[1] * 0.5]; }
    var pm = M.P(achou[0], achou[1]);
    S.marcadorVista(D, pm[0], pm[1], v.letra, pr, ang, "A");
  }
  /* marcador de CORTE (tipo B): triângulo pequeno fora da peça e a barra longa atravessando a peça, de frente para a parede (a parede fica à direita de quem olha) */
  function marcadorB(c, ctx, ct, pr, avisos) {
    var D = c.D, S = ES(), M = ctx.M, k = ctx.k, v = ct.v, ed = v.ed, it = ct.it, B = S.MARCADOR_VISTA.B;
    var dv = [-ed.r[0], -ed.r[1]], ang = (Math.atan2(dv[0], -dv[1]) * 180) / Math.PI, uax = ed.d;   /* o eixo u do marcador aponta para a parede */
    var profMm = Math.max.apply(null, (ct.its || [it]).map(function (q) { return q.prof; })) * k, hu = 5 / k, achou = null, barra = B.barra[1];
    var cands = []; for (var q = 0; q <= 40; q++) { var du = (q % 2 ? 1 : -1) * Math.ceil(q / 2) * 0.05; cands.push(ct.u + du); }
    var folgas = [6.3, 6.5, 6.7, 6.9, 7.1, 7.3, 7.6, 11, 14, 18, 22];
    for (var i = 0; i < cands.length * folgas.length && !achou; i++) {
      var u = cands[Math.floor(i / folgas.length)], fg = folgas[i % folgas.length]; if (u < (ct.uMin != null ? ct.uMin : it.u0) + 0.04 || u > (ct.uMax != null ? ct.uMax : it.u1) - 0.04) continue;
      var sc = (profMm + fg) / k, pc = [ed.A[0] + ed.r[0] * (u + ed.uMin) + ed.nIn[0] * sc, ed.A[1] + ed.r[1] * (u + ed.uMin) + ed.nIn[1] * sc];
      /* a caixa do triângulo (u de -5 a 5, v de -5,25 a 0,5) e a do "PR nn" (u de 4 a 16, v de 4,5 a 8,5), em mm do marcador */
      function caixa(u0, u1, v0, v1) {
        function P(a, b) { var x = pc[0] + (uax[0] * a + dv[0] * -b) / k, z = pc[1] + (uax[1] * a + dv[1] * -b) / k; return M.P(x, z); }
        return [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
      }
      if (D.livreQ(caixa(-6, 6, -6, 1), 0.15)) {
        var prvs = [8, -9.5, 12, -13.5, 16, -17.5], prv = null;   /* o "PR nn" ao lado do triângulo: v positivo = lado de trás, negativo = depois do ápice */
        prvs.forEach(function (pv) { if (prv == null && D.livreQ(caixa(-5.5, 5.5, pv - 1.5, pv + 1.5), 0.15)) prv = pv; });
        if (prv != null) achou = { pc: pc, u: u, barra: barra, prv: prv };
      }
    }
    if (!achou) { avisos.push("sem lugar livre para o marcador do corte " + ct.letra); var sc2 = (profMm + 6.7) / k; achou = { pc: [ed.A[0] + ed.r[0] * (ct.u + ed.uMin) + ed.nIn[0] * sc2, ed.A[1] + ed.r[1] * (ct.u + ed.uMin) + ed.nIn[1] * sc2], u: ct.u }; }
    var pm = M.P(achou.pc[0], achou.pc[1]);
    S.marcadorVista(D, pm[0], pm[1], ct.letra, null, ang, "B", { barra: barra });
    /* o "PR nn" fica ao lado do triângulo, fora da peça (no meio da barra ele cairia sobre a pegada do móvel) */
    D.texto(pm[0] + ed.r[0] * (achou.prv != null ? achou.prv : 8), pm[1] + ed.r[1] * (achou.prv != null ? achou.prv : 8), "PR " + pr, S.TEXTOS.marcador_prancha, { al: "C", meio: true, rot: ang });
    void B; void hu;
    ct.uMarc = achou.u;
  }
  function baixoDaTinta(D) {
    var m = -Infinity; D.sg.forEach(function (g) { m = Math.max(m, g[1], g[3]); }); D.tb.forEach(function (t) { m = Math.max(m, t[3]); });
    return m;
  }
  function desenharPlanta(c, an, numPR, numPRcorte) {
    var D = c.D, d = DS(), S = ES(), amb = an.amb, avisos = [];
    var ctx = baseDaPlanta(c, an, { numero: "01", nome: "MÓVEIS - PLANTA BAIXA" });
    ctx.amb = amb; var M = ctx.M, k = ctx.k; avisos = avisos.concat(ctx.avisos);
    an.moveis.forEach(function (m) {
      var P = d.polyPapel(M, m.pts), aereo = (m.h0 - amb.base) >= 1.2, cam = aereo ? "ARQ-OCULTA" : (ehMarcenaria(m) ? "ARQ-FINA" : (m.categoria === "loucas" ? "ARQ-LOUCA" : "ARQ-MOVEL"));
      D.poli(P, cam, true);
    });
    /* ⚠ a louça e o metal das famílias hid- (bacia, lavatório, chuveiro, ducha) só entram na planta da folha de ÁREA MOLHADA do caderno executivo (c.loucasNaPlanta, 402): a planta do detalhe do banho saía
       só com as paredes (21/12/2026). Nas outras séries a planta segue como era. */
    if (c.loucasNaPlanta) arr(an.loucas).forEach(function (m) { D.poli(d.polyPapel(M, m.pts), "ARQ-FINA", true); });
    /* ordem: marcadores de corte (precisam do lugar livre), cotas de posição da marcenaria (mais afastadas onde há corte), marcadores de vista, cotas internas
       (a linha delas não cruza texto) e o rótulo do ambiente */
    var semLugar = [], cruza = [];
    var cortesFolha = arr(an.cortes).filter(function (ct) { return ct._folha != null; });   /* só há marcador de corte se a folha dos cortes existe */
    cortesFolha.forEach(function (ct) { marcadorB(c, ctx, ct, numPRcorte(ct), avisos); });
    an.vistas.forEach(function (v) {
      var itens = v.itens.filter(function (it) { return it.marc; });
      if (!itens.length) return;
      var us = [0, v.L]; itens.forEach(function (it) { us.push(it.u0, it.u1); });
      var smax = Math.max.apply(null, itens.map(function (it) { return it.prof; })), temCorte = cortesFolha.some(function (ct) { return ct.v === v; });
      cadeiaParede(c, M, k, v, us, smax * k + (temCorte ? 17 : S.afastamento1()));
    });
    /* ⚠ c.marcadoresDepois (402): os marcadores PR nn das vistas entram DEPOIS das cotas internas e do nome do ambiente. Antes eles escolhiam o lugar livre primeiro e as cotas e o nome, que não olham
       o marcador, passavam por cima ("PR 200" encavalado na cota e no nome do banho). Depois, o marcador procura o lugar livre já com as cotas e o nome desenhados. */
    if (!c.marcadoresDepois) an.vistas.forEach(function (v) { marcadorA(c, ctx, v, numPR(v), avisos); });
    d.cotasInternas(D, M, [amb], { moveis: an.moveis.filter(function (m) { return (m.h0 - amb.base) < 1.2; }), semLugar: semLugar, cruza: cruza });
    if (semLugar.length) avisos.push("sem lugar livre para a cota interna de " + semLugar.join(", "));
    var sl = d.rotulosAmbientes(D, M, [amb], { completo: false });
    if (sl.length) avisos.push("sem lugar livre para o rótulo de " + sl.join(", "));
    if (c.marcadoresDepois) an.vistas.forEach(function (v) { marcadorA(c, ctx, v, numPR(v), avisos); });
    var yb = Math.max(M.oy + M.alt + 10, baixoDaTinta(D) + 5);   /* a escala gráfica e o norte ficam abaixo de tudo (as cotas da marcenaria descem além da planta) */
    d.escalaGrafica(D, c.A.x + 6, yb + 4, k, c.metrosBarra || (k * 5 >= 12 ? 5 : 10));
    var xNorte = c.A.x + (c.metrosBarra ? 6 + c.metrosBarra * k + 14 : 82);
    if (c.tituloPlanta) xNorte = Math.max(xNorte, c.A.x + 4 + DS().largTexto(ES().maiusc(c.tituloPlanta), 3.5) + 4 + 6);   /* o norte não cai em cima do título "PLANTA BAIXA - NOME" (folha 402) */
    d.norte(D, xNorte, yb + 2, c.dados.terreno ? c.dados.terreno.norte : 0, 6);
    return { escala: "1:" + ctx.es.escala, avisos: avisos, M: M };
  }

  /* ------------------------------------------------------------ MONTAR A SÉRIE */
  function nomeFolha(amb) { return txt(amb.nome).toUpperCase(); }
  function tituloLetras(letras) { return letras.length === 1 ? "(VISTA " + letras[0] + ")" : "(" + letras.map(function (l) { return "VISTA " + l; }).join(" E ") + ")"; }
  function empacotar(A, vistas, avisos, nomeAmb) {
    var folhas = [], atual = null;
    vistas.forEach(function (v) {
      var med = medirVista(v, 40);
      if (med.w > A.w - 2 || med.h > A.h) {
        var m2 = medirVista(v, 20);
        avisos.push(nomeAmb + ": a vista " + v.letra + " não cabe em 1:25 na folha A3 (parede de " + r3(v.L) + " m): saiu em 1:50, divergente do padrão");
        med = m2;
      }
      v._med = med;
      var cabe = false;
      if (atual && atual.length < 2) {
        var h1 = atual.reduce(function (s, x) { return s + x._med.h; }, 0) + med.h + 4, lado = atual.reduce(function (s, x) { return s + x._med.w; }, 0) + med.w + 6;
        if (h1 <= A.h) { atual.modo = "pilha"; cabe = true; }
        else if (lado <= A.w && Math.max(med.h, atual[0]._med.h) <= A.h) { atual.modo = "lado"; cabe = true; }
      }
      if (cabe) atual.push(v); else { atual = [v]; atual.modo = "pilha"; folhas.push(atual); }
    });
    return folhas;
  }
  /* as opções de folha do caderno (cada tipo liga e desliga na tela); o que não é dito vale o padrão */
  var FOLHAS_PADRAO = { planta: true, vistas: true, cortes: true, eletrico: true, luminotecnico: true, pedras: true, imagens: false };
  function flagsDe(cfgInt) {
    var f = {}, o = (cfgInt && cfgInt.folhas) || {};
    Object.keys(FOLHAS_PADRAO).forEach(function (k) { f[k] = o[k] === undefined ? FOLHAS_PADRAO[k] : !!o[k]; });
    return f;
  }
  function X() { return dep("ArqIntExtras", "./arqintextras.js"); }
  function novoCtx(c, cI, E, def) { var Dn = DS().novo(E, c.depurar === false ? false : true), cc = {}; Object.keys(cI).forEach(function (k) { cc[k] = cI[k]; }); cc.D = Dn; cc.def = def; return cc; }

  function montar(c, cfgInt, geoI, E) {
    var d = DS(), itens = [], avisos = [], FL = flagsDe(cfgInt), Xt = X();
    var escolhidos = escolherAmbientes(c, cfgInt, avisos);
    if (!escolhidos.length) return { itens: itens, avisos: avisos };
    var prefixo = txt(cfgInt && cfgInt.prefixo) || "INT", seq = 0, A = geoI.area;
    var cI = {}; Object.keys(c).forEach(function (k) { cI[k] = c[k]; });
    cI.geo = geoI; cI.A = A;
    function novoDef(tipo, id, titulo, amb, carimbo) { seq++; var rot = dois(seq); return { id: id, tipo: tipo, pav: amb ? amb.pav : null, titulo: titulo, rotulo: rot, numero: prefixo + "-" + rot, carimboFolha: carimbo, ambienteId: amb ? amb.id : null }; }
    function poe(def, Dn, escala, res) { itens.push({ def: def, D: Dn, escala: escala || "INDICADA", res: res || {} }); }
    function erro(def, Dn, e) { avisos.push(def.numero + ": " + (e && e.message ? e.message : String(e))); Dn.texto(A.x + 10, A.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", E.T.titulo, { cor: VERMELHO }); }

    /* ---- folha geral das PEDRAS (a primeira da série INT) */
    if (FL.pedras && Xt) {
      var defPd = novoDef("int-pedras", "int-pedras", "PEDRAS - BANCADAS, SOLEIRAS E PEITORIS", null, "01/01");
      var cPd = novoCtx(c, cI, E, defPd), rPd = null;
      try { rPd = Xt.pedras(cPd, defPd); } catch (ePd) { erro(defPd, cPd.D, ePd); }
      if (rPd && rPd.vazia) { seq--; avisos.push("Caderno de interiores: nenhuma bancada ou peça de pedra no modelo: a folha de pedras não foi gerada."); }
      else { arr(rPd && rPd.avisos).forEach(function (a) { avisos.push(defPd.numero + ": " + a); }); poe(defPd, cPd.D, rPd && rPd.escala, rPd); }
    }

    /* ---- 1ª passada por ambiente: a análise e a lista de folhas (os "PR nn" dos marcadores precisam do NN das folhas das vistas e dos cortes) */
    var planos = escolhidos.map(function (amb) {
      var an = analisar(cI, amb), nome = nomeFolha(amb), lista = [], nn = 0;
      an.avisos.forEach(function (a) { avisos.push(nome + ": " + a); });
      var folhasV = FL.vistas ? empacotar(A, an.vistas, avisos, nome) : [];
      var folhasC = FL.cortes && Xt ? Xt.empacotarCortes(A, an.cortes, avisos, nome) : [];
      var folhasEV = FL.eletrico && Xt ? empacotar(A, an.vistasEle, avisos, nome + " (elétrico)") : [];
      var temEle = FL.eletrico && Xt && an.eletricos.length > 0, temLuz = FL.luminotecnico && Xt && an.luzes.length > 0;
      if (FL.planta) lista.push({ t: "planta" });
      folhasV.forEach(function (g) { lista.push({ t: "vistas", g: g }); });
      folhasC.forEach(function (g) { lista.push({ t: "cortes", g: g }); });
      if (temEle) lista.push({ t: "ele-planta" });
      if (temEle) folhasEV.forEach(function (g) { lista.push({ t: "ele-vistas", g: g }); });
      if (temLuz) lista.push({ t: "luz" });
      lista.forEach(function (s) { s.nn = ++nn; });
      var nTot = lista.length + (FL.imagens ? 0 : 0);
      lista.forEach(function (s) {
        if (s.t === "vistas") s.g.forEach(function (v) { v._folha = s.nn; });
        if (s.t === "cortes") s.g.forEach(function (ct) { ct._folha = s.nn; });
        if (s.t === "ele-vistas") s.g.forEach(function (v) { v._folha = s.nn; });
      });
      if (FL.eletrico && Xt && !an.eletricos.length) avisos.push(nome + ": o modelo não tem ponto elétrico (tomada, interruptor ou caixa) neste ambiente: folhas de elétrico não geradas.");
      if (FL.luminotecnico && Xt && !an.luzes.length) avisos.push(nome + ": o modelo não tem luminária neste ambiente: folha de luminotécnico não gerada.");
      if (FL.cortes && Xt && !an.cortes.length && an.vistas.length) avisos.push(nome + ": nenhum módulo de marcenaria com profundidade a partir de 30 cm: sem cortes.");
      return { amb: amb, an: an, lista: lista, nTot: nTot, nome: nome };
    });
    planos.forEach(function (pl) {
      var amb = pl.amb, an = pl.an, nome = pl.nome, nTot = pl.nTot;
      /* ---- 00 IMAGENS ILUSTRATIVAS (só se o usuário marcou) */
      if (FL.imagens && Xt) {
        var defI = novoDef("int-imagens", "int-" + amb.id + "-imagens", nome + " - 00 IMAGENS ILUSTRATIVAS", amb, "00/" + dois(nTot));
        var cI2 = novoCtx(c, cI, E, defI), rI = {};
        try { rI = Xt.imagens(cI2, defI, amb, cfgInt && cfgInt.renders); } catch (eI) { erro(defI, cI2.D, eI); }
        poe(defI, cI2.D, "SEM ESCALA", rI);
      }
      pl.lista.forEach(function (s) {
        var carimbo = dois(s.nn) + "/" + dois(nTot);
        if (s.t === "planta") {
          var defP = novoDef("int-planta", "int-" + amb.id + "-planta", nome + " - MÓVEIS - PLANTA BAIXA", amb, carimbo), cc = novoCtx(c, cI, E, defP), res = {};
          try { res = desenharPlanta(cc, an, function (v) { return dois(v._folha); }, function (ct) { return dois(ct._folha || 0); }); }
          catch (e) { erro(defP, cc.D, e); }
          arr(res.avisos).forEach(function (a) { avisos.push(defP.numero + ": " + a); });
          if (!an.vistas.length && !an.avisos.length) avisos.push(defP.numero + ": " + nome + " não tem móvel nem marcenaria encostada em parede: só a planta de móveis foi gerada.");
          poe(defP, cc.D, res.escala, res);
        } else if (s.t === "vistas" || s.t === "ele-vistas") {
          var ele = s.t === "ele-vistas", letras = s.g.map(function (v) { return v.letra; });
          var defV = novoDef(s.t === "vistas" ? "int-vistas" : "int-ele-vistas", "int-" + amb.id + "-" + s.t + "-" + s.nn, nome + (ele ? " - ELÉTRICO " : " ") + tituloLetras(letras), amb, carimbo);
          var cv = novoCtx(c, cI, E, defV), semLug = [], semAlt = [], escs = [];
          try {
            var x = A.x + 4, y = A.y + 2;
            s.g.forEach(function (v, vi) {
              var med = v._med, X0 = (s.g.modo === "lado" ? x : A.x + 4) + med.nt.wE + med.cotaW;
              var r = desenharVista(cv, v, X0, y, med, dois(vi + 1), an); semLug = semLug.concat(r.semLugar); semAlt = semAlt.concat(r.semAlt); escs.push("1:" + Math.round(1000 / med.k));
              if (s.g.modo === "lado") x += med.w + 6; else y += med.h + 4;
            });
          } catch (e2) { erro(defV, cv.D, e2); }
          if (semLug.length) avisos.push(defV.numero + ": sem lugar livre para a nota de material de " + semLug.join(", "));
          if (semAlt.length) avisos.push(defV.numero + ": ponto elétrico sem altura de montagem no modelo (" + semAlt.join(", ") + "): não cotado na vista");
          poe(defV, cv.D, escs.length && escs.every(function (e) { return e === escs[0]; }) ? escs[0] : escs.join(" / "), { vistas: letras });
        } else if (s.t === "cortes") {
          var letrasC = s.g.map(function (ct) { return ct.letra; });
          var defC = novoDef("int-cortes", "int-" + amb.id + "-cortes-" + s.nn, nome + " - MÓVEIS - CORTES " + letrasC.join(" E "), amb, carimbo), cC = novoCtx(c, cI, E, defC), rC = {};
          try { rC = Xt.desenharCortes(cC, s.g, an, I()); } catch (e3) { erro(defC, cC.D, e3); }
          arr(rC.avisos).forEach(function (a) { avisos.push(defC.numero + ": " + a); });
          poe(defC, cC.D, rC.escala, { cortes: letrasC });
        } else if (s.t === "ele-planta") {
          var defE = novoDef("int-ele-planta", "int-" + amb.id + "-ele-planta", nome + " - ELÉTRICO - PLANTA BAIXA", amb, carimbo), cE = novoCtx(c, cI, E, defE), rE = {};
          try { rE = Xt.eletricoPlanta(cE, an, function (v) { return dois(v._folha); }, I()); } catch (e4) { erro(defE, cE.D, e4); }
          arr(rE.avisos).forEach(function (a) { avisos.push(defE.numero + ": " + a); });
          poe(defE, cE.D, rE.escala, rE);
        } else if (s.t === "luz") {
          var defL = novoDef("int-luz", "int-" + amb.id + "-luz", nome + " - LUMINOTÉCNICO - PLANTA BAIXA", amb, carimbo), cL = novoCtx(c, cI, E, defL), rL = {};
          try { rL = Xt.luminotecnico(cL, an, I()); } catch (e5) { erro(defL, cL.D, e5); }
          arr(rL.avisos).forEach(function (a) { avisos.push(defL.numero + ": " + a); });
          poe(defL, cL.D, rL.escala, rL);
        }
      });
    });
    return { itens: itens, avisos: avisos };
  }

  /* ------------------------------------------------------------ MONTAR EM BLOCOS (js/arqdiagrama.js)
     O QUE ESCOLHI PARA O CADERNO DE INTERIORES (27/10/2026): continua uma série de folhas POR AMBIENTE e por DISCIPLINA — as folhas de um ambiente
     não dividem papel com as de outro, e móveis, elétrico e luminotécnico não se misturam — de modo que o "NN/MM" do carimbo e o "PR nn" dos marcadores
     continuam valendo (NN = a folha do ambiente onde a vista caiu). Dentro de cada ambiente e disciplina os desenhos (planta, cada vista, cada corte)
     são BLOCOS e o motor os distribui no menos de folhas do formato (A3 por padrão): uma vista de parede curta já não ocupa uma folha sozinha.
     O título de cada folha diz o que ela traz ("SALA - MÓVEIS - PLANTA BAIXA, VISTAS A E B"). */
  function listaE(letras, sing, plur) { if (!letras.length) return ""; return letras.length === 1 ? sing + " " + letras[0] : plur + " " + letras.slice(0, -1).join(", ") + " E " + letras[letras.length - 1]; }
  function medirVistas(A, vistas, avisos, nomeAmb) {
    vistas.forEach(function (v) {
      var med = medirVista(v, 40);
      if (med.w > A.w - 2 || med.h > A.h) {
        var m2 = medirVista(v, 20);
        avisos.push(nomeAmb + ": a vista " + v.letra + " não cabe em 1:25 na folha A3 (parede de " + r3(v.L) + " m): saiu em 1:50, divergente do padrão");
        med = m2;
      }
      v._med = med;
    });
  }
  function montarBlocos(c, cfgInt, geoI, E, o) {
    o = o || {};
    var DG = dep("ArqDiagrama", "./arqdiagrama.js"), d = DS(), avisos = [], FL = flagsDe(cfgInt), Xt = X(), fixos = o.fixos || {};
    var escolhidos = escolherAmbientes(c, cfgInt, avisos);
    if (!DG) return { itens: [], avisos: ["O motor de diagramação (js/arqdiagrama.js) não carregou."], blocos: [] };
    if (!escolhidos.length) return { itens: [], avisos: avisos, blocos: [] };
    var prefixo = txt(cfgInt && cfgInt.prefixo) || "INT", A = geoI.area, areaWH = { w: A.w, h: A.h };
    var cI = {}; Object.keys(c).forEach(function (k) { cI[k] = c[k]; }); cI.geo = geoI; cI.A = A;
    var depurar = c.depurar === false ? false : true;
    function novoCtx2(def) { var cc = {}; Object.keys(cI).forEach(function (k) { cc[k] = cI[k]; }); cc.D = d.novo(E, depurar); cc.def = def; return cc; }
    var ordemGlobal = 0, mensagens = [];   /* mensagens: avisos que levam o número da folha, que só existe depois de empacotar */
    /* cria um bloco: id estável, grupo = ambiente|disciplina (a folha é desse grupo), desenho capturado */
    function criar(grupo, id, tipo, fn) {
      var cc = novoCtx2({ tipo: tipo }), res = null, cap = null;
      try { cap = DG.capturar(cc.D, function () { res = fn(cc); return res; }); }
      catch (e) {
        mensagens.push({ blocoId: id, t: e && e.message ? e.message : String(e) });
        cc.D.texto(A.x + 10, A.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", E.T.titulo, { cor: VERMELHO });
        cap = DG.recorte(cc.D, { s: 0, sg: 0, tb: 0, cx: 0 }, DG.marca(cc.D));
      }
      if (!cap.box) return null;
      return { id: id, grupo: grupo, ordem: ordemGlobal++, w: cap.box[2] - cap.box[0], h: cap.box[3] - cap.box[1], bloco: cap, D: cc.D, tipo: tipo, escala: (res && res.escala) || "INDICADA", res: res || {}, fixo: fixos[id] || null };
    }

    /* o PR nn provisório da 1ª passada leva o dígito MAIS LARGO da fonte (o número final tem de caber onde o provisório coube) */
    var provisorio = 0; (function () { var w = -1; for (var dg = 0; dg < 10; dg++) { var ww = ES().largTexto("PR " + dg + dg, 3); if (ww > w) { w = ww; provisorio = dg * 10 + dg; } } })();
    /* ---- as peças de cada ambiente */
    var planos = escolhidos.map(function (amb) {
      var an = analisar(cI, amb), nome = nomeFolha(amb);
      an.avisos.forEach(function (a) { avisos.push(nome + ": " + a); });
      var vistas = FL.vistas ? an.vistas : [], cortes = FL.cortes && Xt ? an.cortes : [], vistasEle = FL.eletrico && Xt ? an.vistasEle : [];
      medirVistas(A, vistas, avisos, nome);
      if (FL.cortes && Xt) Xt.empacotarCortes(A, an.cortes, avisos, nome);
      medirVistas(A, vistasEle, avisos, nome + " (elétrico)");
      var temEle = FL.eletrico && Xt && an.eletricos.length > 0, temLuz = FL.luminotecnico && Xt && an.luzes.length > 0;
      vistas.concat(cortes).concat(vistasEle).forEach(function (x) { x._folha = provisorio; });
      if (FL.eletrico && Xt && !an.eletricos.length) avisos.push(nome + ": o modelo não tem ponto elétrico (tomada, interruptor ou caixa) neste ambiente: folhas de elétrico não geradas.");
      if (FL.luminotecnico && Xt && !an.luzes.length) avisos.push(nome + ": o modelo não tem luminária neste ambiente: folha de luminotécnico não gerada.");
      if (FL.cortes && Xt && !an.cortes.length && an.vistas.length) avisos.push(nome + ": nenhum módulo de marcenaria com profundidade a partir de 30 cm: sem cortes.");
      return { amb: amb, an: an, nome: nome, vistas: vistas, cortes: cortes, vistasEle: vistasEle, temEle: temEle, temLuz: temLuz, blocos: { mov: [], ele: [], luz: [] } };
    });
    var numPR = function (v) { return dois(v._folha); }, numPRc = function (ct) { return dois(ct._folha || 0); };
    /* a planta sai em 1:25; se nada deste ambiente sobrepõe nada, fica; senão tenta 1:20, 1:15, 1:10 (a mesma planta com mais folga no papel) e fica a primeira sem sobreposição */
    function semSobreposicao(b) { if (!b) return 0; var r = d.conferir(b.D, [A.x - 1, A.y - 1, A.x + A.w + 1, A.y + A.h + 1]); return r.textoTexto.length + r.textoLinha.length + r.foraJanela.length + (b.w > A.w - 4 || b.h > A.h - 4 ? 99 : 0); }
    function retentar(grupo, id, tipo, desenho, nome) {
      var melhor = null, mp = Infinity, escs = [null, 20, 15, 12, 10], extras = [0, 12];
      for (var i = 0; i < escs.length && mp > 0; i++) {
        for (var j = 0; j < extras.length && mp > 0; j++) {
          var e = escs[i], ex = extras[j], b = criar(grupo, id, tipo, function (cc) { cc.escForcada = e; cc.cadeiaExtra = ex; return desenho(cc); }), p = semSobreposicao(b); if (process.env.DBGP_X) console.log('TENT', id, e, ex, p, b && b.w.toFixed(0), b && b.h.toFixed(0));
          if (b && p < mp) { melhor = b; mp = p; melhor.escalaAjustada = e; }
        }
      }
      if (melhor && melhor.escalaAjustada) avisos.push(nome + ": a planta saiu em 1:" + melhor.escalaAjustada + " (em 1:25 não havia lugar livre para todas as cotas e marcadores)");
      return melhor;
    }
    function blocoPlanta(pl) { return retentar(pl.amb.id + "|mov", "int:" + pl.amb.id + ":planta", "int-planta", function (cc) { return desenharPlanta(cc, pl.an, numPR, numPRc); }, pl.nome); }
    function blocoElePlanta(pl) { return retentar(pl.amb.id + "|ele", "int:" + pl.amb.id + ":ele-planta", "int-ele-planta", function (cc) { return Xt.eletricoPlanta(cc, pl.an, numPR, I()); }, pl.nome + " (elétrico)"); }
    function desenhoVista(pl, v) {
      return function (cc) {
        var med = v._med, r = desenharVista(cc, v, A.x + 4 + med.nt.wE + med.cotaW, A.y + 2, med, "01", pl.an);
        return { escala: "1:" + Math.round(1000 / med.k), semLugar: r.semLugar, semAlt: r.semAlt };
      };
    }
    /* 1ª passada: tudo, com "PR 00" provisório */
    planos.forEach(function (pl) {
      var amb = pl.amb, b;
      if (FL.planta) { b = blocoPlanta(pl); if (b) pl.blocos.mov.push(b); }
      pl.vistas.forEach(function (v) { b = criar(amb.id + "|mov", "int:" + amb.id + ":vista-" + v.letra, "int-vistas", desenhoVista(pl, v)); if (b) { b.vista = v; pl.blocos.mov.push(b); } });
      pl.cortes.forEach(function (ct) { b = criar(amb.id + "|mov", "int:" + amb.id + ":corte-" + ct.letra, "int-cortes", function (cc) { return Xt.desenharCortes(cc, [ct], pl.an, I()); }); if (b) { b.corte = ct; pl.blocos.mov.push(b); } });
      if (pl.temEle) { b = blocoElePlanta(pl); if (b) pl.blocos.ele.push(b); }
      pl.vistasEle.forEach(function (v) { b = criar(amb.id + "|ele", "int:" + amb.id + ":ele-vista-" + v.letra, "int-ele-vistas", desenhoVista(pl, v)); if (b) { b.vista = v; pl.blocos.ele.push(b); } });
      if (pl.temLuz) { b = criar(amb.id + "|luz", "int:" + amb.id + ":luz", "int-luz", function (cc) { return Xt.luminotecnico(cc, pl.an, I()); }); if (b) pl.blocos.luz.push(b); }
    });

    /* ---- empacotar cada (ambiente, disciplina); depois os "PR nn" (a folha do ambiente onde a vista/corte caiu) e a 2ª passada das plantas */
    function empacotarGrupo(lista) {
      return DG.empacotar(lista.map(function (b) { return { id: b.id, w: b.w, h: b.h, grupo: b.grupo, ordem: b.ordem, fixo: b.fixo }; }), areaWH);
    }
    function numerar(pl) {
      pl.res = {}; pl.porId = {}; pl.sheets = [];
      ["mov", "ele", "luz"].forEach(function (disc) {
        var lista = pl.blocos[disc]; if (!lista.length) return;
        lista.forEach(function (b) { pl.porId[b.id] = b; });
        var res = empacotarGrupo(lista); pl.res[disc] = res;
        res.folhas.forEach(function (f, k) { pl.sheets.push({ disc: disc, k: k + 1, folha: f, blocos: f.itens.map(function (q) { return pl.porId[q.id]; }) }); });
      });
      pl.sheets.forEach(function (s, i) { s.nn = i + 1; s.blocos.forEach(function (b) { if (b.vista) b.vista._folha = s.nn; if (b.corte) b.corte._folha = s.nn; }); });
    }
    planos.forEach(function (pl) {
      numerar(pl);
      for (var volta = 0; volta < 3; volta++) {
        var mudou = false;
        ["mov", "ele"].forEach(function (disc) {
          var id = "int:" + pl.amb.id + (disc === "mov" ? ":planta" : ":ele-planta"), ip = pl.blocos[disc].map(function (b) { return b.id; }).indexOf(id);
          if (ip < 0) return;
          var antigo = pl.blocos[disc][ip], novo = disc === "mov" ? blocoPlanta(pl) : blocoElePlanta(pl);
          if (!novo) return;
          if (Math.abs(novo.w - antigo.w) > 0.05 || Math.abs(novo.h - antigo.h) > 0.05) mudou = true;
          novo.ordem = antigo.ordem; pl.blocos[disc][ip] = novo;
        });
        numerar(pl);
        if (!mudou) break;
      }
    });

    /* ---- as folhas: pedras (geral), depois por ambiente (imagens 00, móveis, elétrico, luminotécnico) */
    var itens = [], seq = 0, blocosMeta = [];
    function item(def, bl, cm, escala, res) { itens.push({ def: def, D: cm.D, escala: escala || "INDICADA", res: res || {}, blocos: bl, colocados: cm.col, conf: cm.conf }); }
    function novaFolha(tipo, tipos, titulo, amb, carimbo, ids) { seq++; var rot = dois(seq); return { id: tipo + "-" + (amb ? amb.id : "geral") + "-" + rot, tipo: tipo, tipos: tipos, pav: amb ? amb.pav : null, titulo: titulo, rotulo: rot, numero: prefixo + "-" + rot, carimboFolha: carimbo, ambienteId: amb ? amb.id : null, blocos: ids || [] }; }
    function compor(folhaPack, lista) {
      var mapa = {}; lista.forEach(function (b) { mapa[b.id] = b.bloco; });
      var D = d.novo(E, depurar), cp = DG.compor(D, folhaPack, mapa, A);
      return { D: D, col: cp.colocados, conf: DG.conferir(cp.colocados, A) };
    }
    function escalasDe(bl) { var u = []; bl.forEach(function (b) { var e = txt(b.escala); if (e && u.indexOf(e) < 0) u.push(e); }); return u.length ? u.join(" / ") : "INDICADA"; }
    function mensagensDe(bl, folha) { mensagens.forEach(function (m) { if (bl.some(function (b) { return b.id === m.blocoId; })) avisos.push(folha.numero + ": " + m.t); }); }

    if (FL.pedras && Xt) {
      var bP = criar("pedras", "int:pedras", "int-pedras", function (cc) { return Xt.pedras(cc, { tipo: "int-pedras" }); });
      if (bP && bP.res && bP.res.vazia) avisos.push("Caderno de interiores: nenhuma bancada ou peça de pedra no modelo: a folha de pedras não foi gerada.");
      else if (bP) {
        var rp = DG.empacotar([{ id: bP.id, w: bP.w, h: bP.h, ordem: 0, fixo: bP.fixo }], areaWH);
        var defP = novaFolha("int-pedras", ["int-pedras"], "PEDRAS - BANCADAS, SOLEIRAS E PEITORIS", null, "01/01", [bP.id]), cmP = compor(rp.folhas[0], [bP]);
        arr(bP.res.avisos).forEach(function (a) { avisos.push(defP.numero + ": " + a); });
        item(defP, [bP], cmP, bP.res.escala, bP.res); blocosMeta.push({ folha: defP.numero, grupo: "pedras", res: rp, blocos: [bP] });
      }
    }
    planos.forEach(function (pl) {
      var amb = pl.amb, nome = pl.nome, nTot = pl.sheets.length;
      if (FL.imagens && Xt) {
        var bI = criar(amb.id + "|img", "int:" + amb.id + ":imagens", "int-imagens", function (cc) { return Xt.imagens(cc, { tipo: "int-imagens" }, amb, cfgInt && cfgInt.renders) || {}; });
        if (bI) {
          var rI = DG.empacotar([{ id: bI.id, w: bI.w, h: bI.h, ordem: 0, fixo: bI.fixo }], areaWH), defI = novaFolha("int-imagens", ["int-imagens"], nome + " - 00 IMAGENS ILUSTRATIVAS", amb, "00/" + dois(nTot), [bI.id]);
          item(defI, [bI], compor(rI.folhas[0], [bI]), "SEM ESCALA", bI.res); blocosMeta.push({ folha: defI.numero, grupo: amb.id + "|img", res: rI, blocos: [bI] });
        }
      }
      pl.sheets.forEach(function (s) {
        var bl = s.blocos, ids = bl.map(function (b) { return b.id; }), tipos = [], partes = [], letras = [], letrasC = [], titulo;
        bl.forEach(function (b) { if (tipos.indexOf(b.tipo) < 0) tipos.push(b.tipo); if (b.vista) letras.push(b.vista.letra); if (b.corte) letrasC.push(b.corte.letra); });
        if (s.disc === "mov") {
          if (ids.indexOf("int:" + amb.id + ":planta") >= 0) partes.push("PLANTA BAIXA");
          if (letras.length) partes.push(listaE(letras, "VISTA", "VISTAS")); if (letrasC.length) partes.push(listaE(letrasC, "CORTE", "CORTES"));
          titulo = nome + " - MÓVEIS - " + partes.join(", ");
        } else if (s.disc === "ele") {
          if (ids.indexOf("int:" + amb.id + ":ele-planta") >= 0) partes.push("PLANTA BAIXA");
          if (letras.length) partes.push(listaE(letras, "VISTA", "VISTAS"));
          titulo = nome + " - ELÉTRICO - " + partes.join(", ");
        } else titulo = nome + " - LUMINOTÉCNICO - PLANTA BAIXA";
        var def = novaFolha(tipos[0], tipos, titulo, amb, dois(s.nn) + "/" + dois(nTot), ids);
        mensagensDe(bl, def);
        bl.forEach(function (b) {
          arr(b.res && b.res.avisos).forEach(function (a) { avisos.push(def.numero + ": " + a); });
          if (b.res && arr(b.res.semLugar).length && b.vista) avisos.push(def.numero + ": sem lugar livre para a nota de material de " + b.res.semLugar.join(", "));
          if (b.res && arr(b.res.semAlt).length) avisos.push(def.numero + ": ponto elétrico sem altura de montagem no modelo (" + b.res.semAlt.join(", ") + "): não cotado na vista");
        });
        if (s.disc === "mov" && !letras.length && !letrasC.length && !pl.an.vistas.length && !pl.an.avisos.length) avisos.push(def.numero + ": " + nome + " não tem móvel nem marcenaria encostada em parede: só a planta de móveis foi gerada.");
        item(def, bl, compor(s.folha, bl), escalasDe(bl), { blocos: ids });
        blocosMeta.push({ folha: def.numero, grupo: amb.id + "|" + s.disc, res: pl.res[s.disc], blocos: bl, k: s.k });
      });
    });
    return { itens: itens, avisos: avisos, blocos: blocosMeta };
  }

  function I() { return ArqInteriores._int; }
  var ArqInteriores = { VERSAO: 2, listarAmbientes: listarAmbientes, montar: montar, montarBlocos: montarBlocos, analisar: analisar, linhasNota: linhasNota, ehMarcenaria: ehMarcenaria, GANCHOS: GANCHOS, FOLHAS_PADRAO: FOLHAS_PADRAO, flagsDe: flagsDe,
    _int: { arestas: arestas, limpar: limpar, recortarRet: recortarRet, colocarNotas: colocarNotas, medirVista: medirVista, empacotar: empacotar, quebrarNota: quebrarNota, rodapeAltura: rodapeAltura, niveisVerticais: niveisVerticais, niveisHorizontais: niveisHorizontais,
      desenharVista: desenharVista, corDeTexto: corDeTexto, corMat: corMat, notaPonto: notaPonto, tituloAbaixo: tituloAbaixo, desenharPlanta: desenharPlanta, marcadorA: marcadorA, baseDaPlanta: baseDaPlanta, cadeiaParede: cadeiaParede, simboloPonto: simboloPonto, varianteAltura: varianteAltura, quadOrient: quadOrient, RE_TAMPO: RE_TAMPO, ehNotaPedra: null, movelNoAmbiente: movelNoAmbiente,
      Ue: Ue, Dep: Dep, JANELA_M: JANELA_M, VERMELHO: VERMELHO, VIVO: VIVO, dentro: dentro, dois: dois, r3: r3, txt: txt, arr: arr, num: num, hip: hip } };
  global.ArqInteriores = ArqInteriores;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqInteriores;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
