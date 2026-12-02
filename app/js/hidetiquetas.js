/* =====================================================================
 * hidetiquetas.js — ETIQUETAS DE TUBO E PRUMADA, SETA DE ESCOAMENTO E COTA DE FUNDO na planta (F4 da noite de 01/12/2026).
 * Motor PURO, ES5, Node-testável. Global: HidEtiquetas.
 *
 * POR QUE. O rótulo do tubo era um texto automático solto (biminst.js planta): não se movia, não se apagava e não se escolhia o que dizer.
 * Plugins de etiquetagem de tubulação (etiquetar a vista inteira, só o que falta, arrumar as que já existem) mostram o caminho: a etiqueta
 * é uma ANOTAÇÃO da vista, presa ao tubo. Aqui ela é o IDENTIFICADOR do js/bimanot.js (P5) com categoria nova — "tubo" e "prumada" —,
 * então seleciona, arrasta e apaga como as etiquetas de porta/janela, num lote só e com Ctrl+Z (ops identificar / identificarAjustar).
 *
 * O QUE ESTE MOTOR FAZ (não mexe no estado: devolve as ops e os desenhos)
 *   alvosDaVista(estado, vista, o)       os tubos (horizontais, ≥ o.compMin) e as prumadas que a vista mostra, com a geometria de planta
 *   textoItem(estado, alvo, param, o)    o texto da etiqueta: "tubo:dn" (rótulo do PADRÃO de apresentação: sistema + DN; esgoto/pluvial com i=),
 *                                        "tubo:dnmat" (o mesmo + o material), "prumada:nome" (nome + DN)
 *   posicao(p, k, texto)                 onde a etiqueta nasce (a âncora é o MEIO do trecho: se o tubo mover, ela vai junto) + dx,dy do usuário
 *   etiquetar(estado, vista, modo, o)    "todos" | "faltam" | "arrumar": as ops num LOTE (identificar + identificarAjustar). O arrumador testa
 *                                        candidatos ao longo do tubo, dos dois lados, e recusa caixa sobre outra etiqueta, texto ou parede.
 *   etiquetados(estado, vistaId, raiz)   {idDoTubo:1} dos tubos que JÁ têm etiqueta na vista — o rótulo automático some deles
 *   setasEscoamento(estado, vista, o)    a seta de sentido do esgoto/pluvial na planta da TELA (as mesmas constantes e regras da prancha:
 *                                        HidIsometrico.K arrPos/arrComp/arrLarg/arrMinM/arrEspaco), orientada a favor do escoamento (para baixo)
 *   cotasFundo(estado, vista, o)         "CF -0,45" nas pontas do esgoto/pluvial deitado, relativo ao piso do nível
 * Decisões: a cota de fundo é a geratriz inferior EXTERNA (eixo − DE/2) menos a cota do piso do nível; o texto da etiqueta de tubo é o do padrão
 * (BimInstPadrao.rotuloTrecho) e, sem o padrão, "ES Ø100 i=1%". Nenhum valor de norma aqui.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — daqui até o marcador de fim, todo número é DESENHO da anotação (mm de papel, tolerância de geometria, formatação de texto): nenhum valor de norma */
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function br(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var K = {
    compMin_m: 0.6,           /* hid:ok o mesmo corte do rótulo automático (biminst.js planta): tubo menor que isto não leva etiqueta */
    hTexto_mm: 2.5,           /* hid:ok altura da letra no papel (padrão RA: texto 2,5) — a do identificador (bimanot.js svgIdentificadores) */
    larguraLetra: 0.62,       /* hid:ok largura de letra por altura (a mesma do svgIdentificadores) */
    pad_mm: 2, padV_mm: 1.6,  /* hid:ok folga da caixa em volta do texto (a mesma do svgIdentificadores) */
    folgaTubo_mm: 0.8,        /* hid:ok respiro entre a caixa e a borda do tubo */
    folga_mm: 0.5,            /* hid:ok respiro mínimo entre duas caixas */
    fracs: [0.5, 0.35, 0.65, 0.22, 0.78, 0.1, 0.9],   /* hid:ok posições (fração do trecho) que o arrumador tenta, na ordem */
    cfPos: 0.0,
    arrPos: 0.4, arrComp: 2.6, arrLarg: 0.9, arrMinM: 0.5, arrEspaco: 25   /* hid:ok o mesmo de HidIsometrico.K (usado se o isométrico não carregou) */
  };
  var P_DN = "tubo:dn", P_DNMAT = "tubo:dnmat", P_PRUM = "prumada:nome";
  function ehParamInst(p) { return /^(tubo|prumada):/.test(txt(p)); }

  /* ------------------------------------------------------------ texto */
  function nomeMaterial(B, t) { var M = B && B.MATERIAIS && B.MATERIAIS[t.material]; return M && M.nome ? String(M.nome).replace(/\s*\(.*\)\s*$/, "") : ""; }
  function textoTubo(t, o) {
    o = o || {}; var B = BI(), S = B && B.SISTEMAS && B.SISTEMAS[t.sistema], rot = null;
    var PD = dep("BimInstPadrao", "./biminstpadrao.js");
    var incl = S && S.gravidade && t.inclinacao != null ? t.inclinacao : null;
    if (PD && PD.pronto && PD.pronto() && PD.rotuloTrecho) { try { rot = PD.rotuloTrecho({ sistema: t.sistema, dn: t.dn, inclinacao: incl }); } catch (e) { rot = null; } }
    if (!rot) { rot = (S ? S.abrev : "") + " Ø" + t.dn; if (incl != null) rot += " i=" + String(Math.round(incl * 100) / 100).replace(".", ",") + "%"; rot = rot.trim(); }
    if (o.material) { var m = nomeMaterial(B, t); if (m) rot += " · " + m; }
    return rot;
  }
  function trechoPorId(estado, id) { var L = arr(estado && estado.instalacoes && estado.instalacoes.trechos); for (var i = 0; i < L.length; i++) if (L[i] && String(L[i].id) === String(id)) return L[i]; return null; }
  function textoItem(estado, alvo, param, o) {
    param = txt(param);
    if (param === P_DN || param === P_DNMAT) { var t = trechoPorId(estado, alvo); return t ? textoTubo(t, { material: param === P_DNMAT }) : "?"; }
    if (param === P_PRUM) {
      var HP = dep("HidPrumadas", "./hidprumadas.js"); if (!HP) return "?";
      var p = HP.nomear(estado, null, {}).de(alvo); if (!p) return "?";
      return p.nome + (p.dn ? " Ø" + p.dn : "");
    }
    return null;
  }

  /* ------------------------------------------------------------ a vista: o que ela mostra */
  function larguraTubo(B, t) { var M = B && B.MATERIAIS && B.MATERIAIS[t.material] || {}; return M.secao === "retangular" ? num(t.larg, 0) : num(t.diametro, 0); }
  /* vista = { yFundo, yCorte, yTopo } (os mesmos limites do BimInst.planta); o = { compMin, prumadas:true } */
  function alvosDaVista(estado, vista, o) {
    o = o || {}; vista = vista || {};
    var B = BI(), y0 = num(vista.yFundo, -Infinity), yc = num(vista.yCorte, Infinity), y1 = num(vista.yTopo, yc + 3), cm = o.compMin != null ? o.compMin : K.compMin_m;
    var tubos = [], prum = [];
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (!t || !t.p1 || !t.p2 || t.vertical) return;
      var lo = Math.min(t.p1.y, t.p2.y), hi = Math.max(t.p1.y, t.p2.y);
      if (hi < y0 - 1e-6 || lo > y1 + 1e-6) return;
      var Lh = num(t.comprimentoH, Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2)));
      if (Lh < cm - 1e-9 || Lh < 1e-6) return;
      var dx = (t.p2.x - t.p1.x) / Lh, dz = (t.p2.z - t.p1.z) / Lh;
      tubos.push({ id: String(t.id), cat: "tubo", x: (t.p1.x + t.p2.x) / 2, y: (t.p1.z + t.p2.z) / 2, ux: dx, uy: dz, meia: Math.max(larguraTubo(B, t), 0.02) / 2, L: Lh, sistema: t.sistema, dn: t.dn, t: t });
    });
    if (o.prumadas !== false) {
      var HP = dep("HidPrumadas", "./hidprumadas.js");
      if (HP) HP.nomear(estado, null, {}).lista.forEach(function (p) {
        if (p.ymax < y0 - 1e-6 || p.ymin > y1 + 1e-6) return;
        prum.push({ id: String(p.chave), cat: "prumada", x: p.x, y: p.z, ux: 1, uy: 0, r: Math.max(num(p.dn, 20) / 2000, 0.025) + 0.02, sistema: p.sistema, dn: p.dn, nome: p.nome, p: p });
      });
    }
    return { tubos: tubos, prumadas: prum };
  }

  /* ------------------------------------------------------------ posição */
  function tamanhoCaixa(texto, k) {
    var h = K.hTexto_mm * k, w = Math.max(txt(texto).length * h * K.larguraLetra, h * 1.2);
    return { w: w, h: h, bw: w + 2 * K.pad_mm * k, bh: h + 2 * K.padV_mm * k };   /* bw/bh = a caixa (retângulo de clique) do svgIdentificadores */
  }
  function normalDe(p) {
    var nx = -p.uy, ny = p.ux;
    if (ny > 1e-9 || (Math.abs(ny) <= 1e-9 && nx < 0)) { nx = -nx; ny = -ny; }   /* para cima na tela (y de planta = z, cresce para baixo); no vertical, para a direita */
    return { x: nx, y: ny };
  }
  /* centro da etiqueta para um candidato (fração f ao longo do tubo, lado ±1) */
  function centro(p, k, texto, f, lado) {
    var c = tamanhoCaixa(texto, k), n = normalDe(p), hx = c.bw / 2, hy = c.bh / 2;
    var pad = Math.abs(n.x) * hx + Math.abs(n.y) * hy + K.folgaTubo_mm * k;
    var along = p.L * ((f == null ? 0.5 : f) - 0.5), s = (lado == null ? 1 : lado) * (p.meia + pad);
    return { x: p.x + p.ux * along + n.x * s, y: p.y + p.uy * along + n.y * s };
  }
  /* o lugar AUTOMÁTICO da etiqueta (dx,dy = 0): { x, y, ancora } — igual ao posicao() do bimanot.js */
  function posicao(p, k, texto) {
    if (p.cat === "prumada") return { x: p.x + p.r + 1.5 * k, y: p.y - p.r - 1.5 * k, ancora: "start" };
    var c = centro(p, k, texto, 0.5, 1); return { x: c.x, y: c.y, ancora: "middle" };
  }
  /* a caixa [x0,y0,x1,y1] de uma etiqueta já posta (x,y,ancora do posicao + dx,dy) */
  function caixaDe(x, y, ancora, texto, k) {
    var c = tamanhoCaixa(texto, k), cx = ancora === "start" ? x + c.w / 2 : x;
    return [cx - c.bw / 2, y - c.bh / 2, cx + c.bw / 2, y + c.bh / 2];
  }
  function cruzaCaixas(a, b, g) { return a[0] < b[2] + g && a[2] > b[0] - g && a[1] < b[3] + g && a[3] > b[1] - g; }
  /* segmento × caixa (Liang-Barsky) */
  function segNaCaixa(s, b) {
    var dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [s[0] - b[0], b[2] - s[0], s[1] - b[1], b[3] - s[1]];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return false; continue; }
      var r = Q[i] / P[i];
      if (P[i] < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
    return true;
  }

  /* ------------------------------------------------------------ o que a vista já tem */
  function identsDaVista(estado, vistaId, raiz) {
    return arr(estado && estado.identificadores).filter(function (x) { return x && ehParamInst(x.param) && (x.vista === vistaId || (raiz && x.vista === raiz)); });
  }
  function etiquetados(estado, vistaId, raiz) {
    var m = {}; identsDaVista(estado, vistaId, raiz).forEach(function (x) { m[String(x.alvo)] = 1; }); return m;
  }
  /* a prumada de hoje (item de alvosDaVista ou da planta, com .p.ids) que a etiqueta `x` aponta: o trecho-alvo OU qualquer id da cadeia gravada com ela (E, revisão de
     01/12/2026: a etiqueta da prumada não pode morrer porque o trecho de que ela partiu foi apagado ou unido). `itens` = lista ou mapa de itens. null se nenhuma. */
  function prumadaDaCadeia(itens, x) {
    var set = {}; set[String(x.alvo)] = 1; arr(x.cadeia).forEach(function (c) { set[String(c)] = 1; });
    var lista = Array.isArray(itens) ? itens : Object.keys(itens || {}).map(function (k) { return itens[k]; });
    for (var i = 0; i < lista.length; i++) {
      var p = lista[i]; if (!p || p.cat !== "prumada" || !p.p) continue;
      if (arr(p.p.ids).some(function (id) { return set[String(id)]; })) return p;
    }
    return null;
  }

  /* ------------------------------------------------------------ ETIQUETAR A VISTA
   * modo "todos"   toda tubo do filtro leva etiqueta (as que já existem são refeitas com o conteúdo escolhido) e vai para um lugar livre;
   * modo "faltam"  só os tubos do filtro SEM etiqueta; as que existem ficam onde estão (e são obstáculo);
   * modo "arrumar" as etiquetas de tubo que já existem são reposicionadas para não se sobreporem (o filtro não vale: arruma todas).
   * vista = { id, k (m por mm de papel), yFundo, yCorte, yTopo }; o = { sistemas[], dnMin, compMin, material, prumadas, obstaculos: [caixas], raiz }
   * → { ok, motivo?, ops[], n, novas, movidas, sobrepostas } */
  function etiquetar(estado, vista, modo, o) {
    o = o || {}; vista = vista || {};
    var k = num(vista.k, 0.05), vid = String(vista.id || "");
    if (!/^d2p-[\w\-]{1,80}$/.test(vid)) return { ok: false, motivo: "Abra uma planta: a etiqueta é da vista.", ops: [], n: 0, novas: 0, movidas: 0, sobrepostas: 0 };
    if (["todos", "faltam", "arrumar"].indexOf(modo) < 0) return { ok: false, motivo: "Modo desconhecido.", ops: [], n: 0, novas: 0, movidas: 0, sobrepostas: 0 };
    var param = o.param || (o.material ? P_DNMAT : P_DN);
    var visao = alvosDaVista(estado, vista, { compMin: modo === "arrumar" ? 0 : (o.compMin != null ? o.compMin : K.compMin_m), prumadas: true });
    var todosAlvos = visao.tubos.concat(visao.prumadas), porId = {}; todosAlvos.forEach(function (p) { porId[p.cat + ":" + p.id] = p; });
    var existentes = identsDaVista(estado, vid, o.raiz), exPorAlvo = {};
    /* a etiqueta de prumada vale para a prumada de HOJE (a cadeia), mesmo que o trecho-alvo dela tenha mudado */
    function alvoAtual(x) { if (!/^prumada:/.test(x.param)) return String(x.alvo); var q = prumadaDaCadeia(visao.prumadas, x); return q ? String(q.id) : String(x.alvo); }
    existentes.forEach(function (x) { exPorAlvo[alvoAtual(x)] = x; });
    var dnMin = num(o.dnMin, 0), sis = arr(o.sistemas).length ? o.sistemas : null;
    function passa(p) { return (!sis || sis.indexOf(p.sistema) >= 0) && num(p.dn, 0) >= dnMin; }
    var escolhidos = [];
    if (modo === "arrumar") {
      existentes.forEach(function (x) { var p = porId[(/^prumada:/.test(x.param) ? "prumada" : "tubo") + ":" + alvoAtual(x)]; if (p && escolhidos.indexOf(p) < 0) escolhidos.push(p); });
    } else {
      visao.tubos.forEach(function (p) { if (passa(p) && (modo === "todos" || !exPorAlvo[p.id])) escolhidos.push(p); });
      if (o.prumadas) visao.prumadas.forEach(function (p) { if (passa(p) && (modo === "todos" || !exPorAlvo[p.id])) escolhidos.push(p); });
    }
    if (!escolhidos.length) return { ok: false, motivo: modo === "arrumar" ? "Esta planta não tem etiqueta de tubo para arrumar." : (modo === "faltam" ? "Nada a etiquetar: os tubos desta planta (dentro do filtro) já têm etiqueta." : "Nenhum tubo desta planta passa pelo filtro."), ops: [], n: 0, novas: 0, movidas: 0, sobrepostas: 0 };
    var sel = {}; escolhidos.forEach(function (p) { sel[p.cat + ":" + p.id] = 1; });
    function parametroDe(p) { return p.cat === "prumada" ? P_PRUM : (modo === "arrumar" && exPorAlvo[p.id] ? exPorAlvo[p.id].param : param); }
    function textoDoItem(p) {
      if (p.cat === "prumada") return p.nome + (p.dn ? " Ø" + p.dn : "");
      var pm = parametroDe(p); return textoTubo(p.t, { material: pm === P_DNMAT });
    }
    /* obstáculos FIXOS: as etiquetas de tubo que NÃO serão mexidas, as de outras categorias (o chamador manda as caixas em o.obstaculos) e o que mais vier */
    var fixos = arr(o.obstaculos).map(function (b) { return b.slice(); });
    existentes.forEach(function (x) {
      var cat = /^prumada:/.test(x.param) ? "prumada" : "tubo", p = porId[cat + ":" + alvoAtual(x)]; if (!p || sel[cat + ":" + p.id]) return;
      var tx = textoItem(estado, x.alvo, x.param) || "?", a = posicao(p, k, tx); fixos.push(caixaDe(a.x + num(x.dx, 0), a.y + num(x.dy, 0), a.ancora, tx, k));
    });
    var segs = visao.tubos.map(function (p) { return { id: p.id, s: [p.x - p.ux * p.L / 2, p.y - p.uy * p.L / 2, p.x + p.ux * p.L / 2, p.y + p.uy * p.L / 2] }; });
    var postos = [], ordem = escolhidos.slice().sort(function (a, b) { return (b.L || 0) - (a.L || 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
    var g = K.folga_mm * k, escolha = {}, sobrepostas = 0;
    ordem.forEach(function (p) {
      var tx = textoDoItem(p), auto = posicao(p, k, tx), melhor = null;
      if (p.cat === "prumada") {
        var cx0 = caixaDe(auto.x, auto.y, auto.ancora, tx, k), rej0 = 0;
        fixos.concat(postos).forEach(function (b) { if (cruzaCaixas(cx0, b, g)) rej0++; });
        escolha[p.cat + ":" + p.id] = { dx: 0, dy: 0, caixa: cx0 }; postos.push(cx0); if (rej0) sobrepostas++; return;
      }
      var cand = 0;
      K.fracs.forEach(function (f) {
        [1, -1].forEach(function (lado) {
          var c = centro(p, k, tx, f, lado), cx = caixaDe(c.x, c.y, "middle", tx, k), rej = 0, pen = 0;
          fixos.forEach(function (b) { if (cruzaCaixas(cx, b, g)) rej++; });
          postos.forEach(function (b) { if (cruzaCaixas(cx, b, g)) rej++; });
          segs.forEach(function (sg) { if (sg.id !== p.id && segNaCaixa(sg.s, cx)) pen++; });
          var nota = rej * 1000 + pen * 10 + cand++;
          if (!melhor || nota < melhor.nota) melhor = { nota: nota, c: c, caixa: cx, rej: rej };
        });
      });
      if (melhor.rej) sobrepostas++;
      escolha[p.cat + ":" + p.id] = { dx: r4(melhor.c.x - auto.x), dy: r4(melhor.c.y - auto.y), caixa: melhor.caixa }; postos.push(melhor.caixa);
    });
    var ops = [], alvos = {}, nAlvos = 0, cadeias = {}, nCad = 0, velhos = {}, nVelhos = 0, aj = {}, nAj = 0, novas = 0, movidas = 0;
    escolhidos.forEach(function (p) {
      var ex = exPorAlvo[p.id], trocouAlvo = !!(ex && String(ex.alvo) !== String(p.id));
      if (modo !== "arrumar") { alvos[p.id] = parametroDe(p); nAlvos++; if (!ex) novas++; }
      if (p.cat === "prumada" && p.p && arr(p.p.ids).length) { cadeias[p.id] = arr(p.p.ids).map(String); nCad++; }   /* a etiqueta da prumada guarda a cadeia */
      /* a etiqueta velha da prumada (alvo que mudou) é substituída pela nova no alvo de hoje; a posição que o usuário deu vai junto */
      if (trocouAlvo && modo !== "arrumar") { var k = String(ex.vista); (velhos[k] = velhos[k] || {})[String(ex.alvo)] = 1; nVelhos++; }
      var e = escolha[p.cat + ":" + p.id];
      var mudou = ex ? (trocouAlvo ? true : (Math.abs(num(ex.dx, 0) - e.dx) > 1e-6 || Math.abs(num(ex.dy, 0) - e.dy) > 1e-6)) : (Math.abs(e.dx) > 1e-6 || Math.abs(e.dy) > 1e-6);
      if (trocouAlvo && modo !== "arrumar") { e = { dx: num(ex.dx, 0), dy: num(ex.dy, 0) }; }
      if (mudou) { aj[(modo === "arrumar" && ex) ? String(ex.alvo) : p.id] = { dx: e.dx, dy: e.dy }; nAj++; movidas++; }
    });
    if (nVelhos) Object.keys(velhos).forEach(function (v) { ops.push({ op: "desidentificar", vista: v, alvos: velhos[v] }); });
    if (nAlvos) { var opId = { op: "identificar", vista: vid, alvos: alvos }; if (nCad) opId.cadeias = cadeias; ops.push(opId); }
    if (nAj) ops.push({ op: "identificarAjustar", vista: vid, alvos: aj });
    if (!ops.length) return { ok: false, motivo: "As etiquetas já estão arrumadas.", ops: [], n: escolhidos.length, novas: 0, movidas: 0, sobrepostas: sobrepostas };
    return { ok: true, ops: ops, n: escolhidos.length, novas: novas, movidas: movidas, sobrepostas: sobrepostas };
  }

  /* ------------------------------------------------------------ SETA DE ESCOAMENTO na planta da tela */
  function constSeta() {
    var HI = dep("HidIsometrico", "./hidisometrico.js"), KI = HI && HI.K ? HI.K : K;
    return { pos: num(KI.arrPos, K.arrPos), comp: num(KI.arrComp, K.arrComp), larg: num(KI.arrLarg, K.arrLarg), minM: num(KI.arrMinM, K.arrMinM), esp: num(KI.arrEspaco, K.arrEspaco) };
  }
  /* → [{ id, sistema, pts:[[x,z]×3], x, y }] em METROS de planta. vista.k = m por mm de papel. Uma seta por trecho de ≥ arrMinM, a ≥ arrEspaco mm (de papel) de outra. */
  function setasEscoamento(estado, vista, o) {
    o = o || {}; vista = vista || {};
    var k = num(vista.k, 0.05), C = constSeta(), out = [], B = BI();
    var alvos = alvosDaVista(estado, vista, { compMin: 0, prumadas: false }).tubos.filter(function (p) { return p.sistema === "esgoto" || p.sistema === "pluvial"; });
    alvos.sort(function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; });
    void B;
    alvos.forEach(function (p) {
      var t = p.t, Ld = p.L / k;   /* comprimento em mm de papel */
      if (Ld < 2 * C.comp) return;
      var dist3 = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.y - t.p1.y, 2) + Math.pow(t.p2.z - t.p1.z, 2)); if (dist3 < C.minM) return;
      /* a favor do escoamento: da ponta mais ALTA para a mais baixa (trecho nivelado: de p1 para p2) */
      var a = t.p1, b = t.p2; if (t.p2.y > t.p1.y + 1e-6) { a = t.p2; b = t.p1; }
      var dx = b.x - a.x, dz = b.z - a.z, L = Math.sqrt(dx * dx + dz * dz); if (L < 1e-9) return;
      var ux = dx / L, uz = dz / L, cx = a.x + dx * C.pos, cz = a.z + dz * C.pos, h2 = C.comp * k / 2, nx = -uz * C.larg * k, nz = ux * C.larg * k;
      var livre = true; out.forEach(function (s) { if (Math.sqrt((s.x - cx) * (s.x - cx) + (s.y - cz) * (s.y - cz)) < C.esp * k) livre = false; });
      if (!livre) return;
      out.push({ id: p.id, sistema: p.sistema, x: r4(cx), y: r4(cz), pts: [[r4(cx + ux * h2), r4(cz + uz * h2)], [r4(cx - ux * h2 + nx), r4(cz - uz * h2 + nz)], [r4(cx - ux * h2 - nx), r4(cz - uz * h2 - nz)]] });
    });
    return out;
  }

  /* ------------------------------------------------------------ COTA DE FUNDO nas pontas do esgoto/pluvial deitado */
  /* o.piso = a cota (y) do piso do nível. → [{ id, sistema, x, y, t:"CF -0,45", cf }] ; uma por ponta livre (ou nó em que a cota de fundo muda) */
  function cotasFundo(estado, vista, o) {
    o = o || {}; vista = vista || {};
    var piso = num(o.piso, num(vista.piso, 0)), nos = {}, ordem = [];
    function chave(p, sis) { return sis + "|" + Math.round(p.x / 0.05) + "|" + Math.round(p.z / 0.05); }
    var B = BI();
    alvosDaVista(estado, vista, { compMin: 0, prumadas: false }).tubos.forEach(function (p) {
      if (p.sistema !== "esgoto" && p.sistema !== "pluvial") return;
      var t = p.t, de = Math.max(larguraTubo(B, t), 0);
      [t.p1, t.p2].forEach(function (q) {
        var kk = chave(q, p.sistema), cf = q.y - de / 2 - piso;
        if (!nos[kk]) { nos[kk] = { id: p.id, sistema: p.sistema, x: q.x, z: q.z, n: 0, cfs: [], dns: [], incs: [] }; ordem.push(kk); }
        nos[kk].n++; nos[kk].cfs.push(cf); nos[kk].dns.push(num(t.dn, 0)); nos[kk].incs.push(num(t.inclinacao, 0));
      });
    });
    var out = [];
    ordem.forEach(function (kk) {
      var n = nos[kk], mn = Math.min.apply(null, n.cfs), mx = Math.max.apply(null, n.cfs);
      /* nó de passagem com a mesma cota de fundo: sem etiqueta (só ponta livre ou degrau). Pranchas (F5): o.mudancas = também onde o DN ou a declividade muda, o.caixas = [{x,z}] sempre nas caixas */
      var mudou = o.mudancas && n.n > 1 && (Math.max.apply(null, n.dns) - Math.min.apply(null, n.dns) > 1e-9 || Math.max.apply(null, n.incs) - Math.min.apply(null, n.incs) > num(o.tolInc, 1e-6));
      var cx0 = arr(o.caixas).some(function (c0) { return Math.abs(num(c0.x, 1e9) - n.x) < 0.1 && Math.abs(num(c0.z, 1e9) - n.z) < 0.1; });
      if (n.n > 1 && mx - mn < 0.005 && !mudou && !cx0) return;
      var cf = Math.round(mn * 100) / 100, sinal = cf > 0 ? "+" : (cf < 0 ? "-" : "");
      var q = { id: n.id, sistema: n.sistema, x: r4(n.x), y: r4(n.z), cf: cf, t: "CF " + sinal + br(Math.abs(cf), 2), caixa: cx0 };
      /* pranchas (F5): o.deduplicar = m — a mesma cota repetida a menos disto de outra já posta não se repete (a caixa sempre fica) */
      if (o.deduplicar && !cx0 && out.some(function (z) { return z.t === q.t && Math.sqrt((z.x - q.x) * (z.x - q.x) + (z.y - q.y) * (z.y - q.y)) < o.deduplicar; })) return;
      out.push(q);
    });
    return out;
  }

  /* hid:geometria-fim */
  var HidEtiquetas = { VERSAO: 1, K: K, PARAMS: { dn: P_DN, dnmat: P_DNMAT, prumada: P_PRUM }, ehParamInst: ehParamInst,
    textoTubo: textoTubo, textoItem: textoItem, alvosDaVista: alvosDaVista, tamanhoCaixa: tamanhoCaixa, posicao: posicao, caixaDe: caixaDe, centro: centro,
    etiquetar: etiquetar, etiquetados: etiquetados, prumadaDaCadeia: prumadaDaCadeia, identsDaVista: identsDaVista, setasEscoamento: setasEscoamento, cotasFundo: cotasFundo, cruzaCaixas: cruzaCaixas, segNaCaixa: segNaCaixa };
  global.HidEtiquetas = HidEtiquetas;
  if (typeof module !== "undefined" && module.exports) module.exports = HidEtiquetas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
