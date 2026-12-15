/* =====================================================================
 * hidselrede.js — SELECIONAR A REDE do hidrossanitário modelado (F1 da noite de 01/12/2026). Motor PURO, ES5, Node-testável.
 * Global: HidSelRede.
 *
 * POR QUE. O tubo clicado era só ele: para pegar o ramal inteiro, ou a rede inteira, a pessoa clicava tubo por tubo (Ctrl+clique) —
 * e a troca de DN, de material ou de sistema em lote dependia disso. Plugins de mercado (BIM9_Connect, BIM-IT Pipe) têm "selecionar
 * por DN / por sistema". Aqui: TRECHO (do tubo até a próxima ramificação), SISTEMA (a rede conectada, o motor já existia em
 * BimInst.sistemas), POR DN, o ciclo do Tab (tubo → trecho → sistema → tubo) e a TROCA DE SISTEMA da seleção num lote só.
 *
 * O QUE CADA FUNÇÃO FAZ (nenhuma mexe no estado: a tela seleciona/aplica o que elas devolvem):
 *   trechoDe(estado, avaliarFam, idTubo, R?)    o tubo + todos os tubos e conexões encadeados DOS DOIS LADOS até: ramificação (nó com 3+ tubos:
 *                                               tê/junção/cruzeta, ou ponta de outro tubo caindo no meio dele), peça (caixa, ralo), aparelho,
 *                                               acessório (registro, válvula) ou ponta solta. Joelho, luva, curva e redução NÃO param.
 *                                               → { ok, ids, uids, conexoes, paradas[{tipo,x,y,z,trecho,alvo}], n, metros, sistema }
 *   sistemaDe(estado, avaliarFam, idTubo, R?)   a rede conectada do mesmo sistema (BimInst.sistemas): tubos, acessórios, peças, conexões.
 *   planoContexto(estado, avaliarFam, idTubo, itens)  quem fica NORMAL, em MEIO-TOM ou OCULTO no "Isolar sistema" com contexto (ver o bloco abaixo).
 *   porDn(estado, avaliarFam, idTubo, o)        todos os tubos do MESMO sistema-tipo e MESMO DN; o.escopo "vista" (+ o.visiveis = {uid:1}) ou "projeto".
 *   tuboDoElemento(estado, avaliarFam, uid)     o tubo de uma conexão, peça ou registro clicado (para selecionar trecho/sistema a partir dele).
 *   proximoNivelTab(atual)                      "tubo" → "trecho" → "sistema" → "tubo".
 *   tabPasso(estado, avaliarFam, sel, lembrado) o próximo passo do Tab para a seleção (1 tubo, ou o resultado do último Tab); pula o nível
 *                                               que daria a MESMA seleção. null = o Tab não é daqui.
 *   podeTab(ctx)                                o Tab só vale com NENHUMA ferramenta armada (traço, arraste do joelho, Ligar A→B, linha de ref.).
 *   trocarSistema(estado, avaliarFam, ids, destino, o)
 *                                               as ops (instAlterar sistema/material) num LOTE só + o que a prévia diz: material que muda,
 *                                               DN fora da lista, tubo deitado abaixo da declividade mínima do destino gravitacional
 *                                               (BimInst.declMinDn; NÃO muda a geometria), "o resto da rede continua <sistema>" (o.redeInteira
 *                                               troca a rede toda).
 * ⚠ Nenhum valor de norma aqui: a declividade mínima é do BimInst (declMinDn / abaixoDaMinima).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)
  function txt(v) { return v == null ? "" : String(v); }
  function d3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
  function uidDe(id) { return "edit:" + id; }
  function idDe(uid) { return txt(uid).replace(/^edit:/, ""); }

  var TOL = 0.021;       // hid:ok o mesmo raio de "mesmo nó" do BimInst (2 cm) + folga numérica
  var CELULA = 0.05;     // hid:ok célula da grade de busca (maior que TOL)
  var NIVEIS = ["tubo", "trecho", "sistema"];
  /* quem troca com quem: água entre si; esgoto, pluvial e ventilação entre si (o engano comum de quem desenha) */
  var GRUPOS_TROCA = [["agua_fria", "agua_quente"], ["esgoto", "pluvial", "ventilacao"]];

  /* ================================================================ ÍNDICE (pontas por célula + ligações por ponta) */
  var memo = { R: null, ix: null };
  function chave(p) { return Math.floor(p.x / CELULA) + "," + Math.floor(p.y / CELULA) + "," + Math.floor(p.z / CELULA); }
  function indice(R) {
    if (memo.R === R && memo.ix) return memo.ix;
    var ix = { porId: {}, grade: {}, ligEnd: {}, trechos: arr(R && R.trechos) };
    ix.trechos.forEach(function (t) {
      ix.porId[t.id] = t;
      [t.p1, t.p2].forEach(function (p, lado) { var k = chave(p); (ix.grade[k] = ix.grade[k] || []).push({ t: t, lado: lado, p: p }); });
    });
    var rl = ((BI() || {}).TOL_CONECTOR || 0.03) + 0.005;   // hid:ok a ligação mora no ponto do conector (até TOL_CONECTOR do nó)
    arr(R && R.ligacoes).forEach(function (l) {
      var t = ix.porId[l.trecho]; if (!t || !isFinite(num(l.x, NaN))) return;
      var d1 = d3(l, t.p1), d2 = d3(l, t.p2), lado = d1 <= d2 ? 0 : 1;
      if (Math.min(d1, d2) > rl) return;
      var k = t.id + ":" + lado; (ix.ligEnd[k] = ix.ligEnd[k] || []).push(l);
    });
    memo = { R: R, ix: ix };
    return ix;
  }
  /* as pontas dos OUTROS tubos do mesmo sistema que tocam o ponto P */
  function pontasPerto(ix, P, t) {
    var out = [], cx = Math.floor(P.x / CELULA), cy = Math.floor(P.y / CELULA), cz = Math.floor(P.z / CELULA);
    for (var i = -1; i <= 1; i++) for (var j = -1; j <= 1; j++) for (var k = -1; k <= 1; k++) {
      var l = ix.grade[(cx + i) + "," + (cy + j) + "," + (cz + k)]; if (!l) continue;
      l.forEach(function (e) { if (e.t.id !== t.id && e.t.sistema === t.sistema && d3(e.p, P) <= TOL) out.push(e); });
    }
    return out;
  }
  /* o tubo (do mesmo sistema) que passa por P no MEIO dele: P cai no interior do segmento (o tê já feito pelo motor) */
  function noInterior(P, a, b) {
    var ab = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, L2 = ab.x * ab.x + ab.y * ab.y + ab.z * ab.z; if (!(L2 > 0)) return null;
    var u = ((P.x - a.x) * ab.x + (P.y - a.y) * ab.y + (P.z - a.z) * ab.z) / L2, L = Math.sqrt(L2);
    if (u * L <= TOL || (1 - u) * L <= TOL) return null;
    return d3({ x: a.x + ab.x * u, y: a.y + ab.y * u, z: a.z + ab.z * u }, P);
  }
  function passantesEm(ix, P, t) {
    return ix.trechos.filter(function (o) { if (o.id === t.id || o.sistema !== t.sistema) return false; var d = noInterior(P, o.p1, o.p2); return d != null && d <= TOL; });
  }
  /* o que há na ponta `lado` do tubo t: { tipo: "continua", proximo } | { tipo: "ramificacao" | "peca" | "aparelho" | "acessorio" | "ponta", alvo } */
  function noDe(ix, t, lado) {
    var P = lado ? t.p2 : t.p1, lg = arr(ix.ligEnd[t.id + ":" + lado]);
    for (var i = 0; i < lg.length; i++) {
      var l = lg[i];
      if (l.tipo === "peca") return { tipo: "peca", alvo: l.alvo };
      if (l.tipo === "acessorio") return { tipo: "acessorio", alvo: l.alvo };
      if (l.tipo === "aparelho") return { tipo: "aparelho", alvo: l.famInst != null ? l.famInst : l.alvo };
    }
    var outros = pontasPerto(ix, P, t), ids = {};
    outros.forEach(function (e) { ids[e.t.id] = e; });
    var lista = Object.keys(ids), pas = passantesEm(ix, P, t);
    if (pas.length || lista.length >= 2) return { tipo: "ramificacao", alvo: lista.concat(pas.map(function (o) { return o.id; })) };
    if (lista.length === 1) return { tipo: "continua", proximo: lista[0] };
    return { tipo: "ponta" };
  }

  /* ================================================================ TRECHO */
  function conexoesDe(R, conj) {
    return arr(R && R.conexoes).filter(function (c) { var r = arr(c.ramos); return r.length && r.every(function (id) { return conj[id]; }); }).map(function (c) { return c.id; });
  }
  function rotaNomeSistema(t) { var I = BI(), S = I && I.SISTEMAS ? I.SISTEMAS[t.sistema] : null; return S ? S.nome : txt(t.sistema); }
  function trechoDe(estado, avaliarFam, idTubo, R0) {
    var I = BI(); if (!I) return null;
    var R = R0 || I.rede(estado, avaliarFam), ix = indice(R), t0 = ix.porId[idDe(idTubo)];
    if (!t0) return null;
    var vistos = {}, fila = [t0.id], ids = [], paradas = [], metros = 0;
    vistos[t0.id] = 1;
    while (fila.length) {
      var id = fila.shift(), t = ix.porId[id]; ids.push(id); metros += num(t.comprimento, 0);
      [0, 1].forEach(function (lado) {
        var no = noDe(ix, t, lado), P = lado ? t.p2 : t.p1;
        if (no.tipo === "continua") { if (!vistos[no.proximo]) { vistos[no.proximo] = 1; fila.push(no.proximo); } return; }
        paradas.push({ tipo: no.tipo, trecho: t.id, lado: lado, x: r4(P.x), y: r4(P.y), z: r4(P.z), alvo: no.alvo });
      });
    }
    var conj = {}; ids.forEach(function (i) { conj[i] = 1; });
    var cx = conexoesDe(R, conj);
    return { ok: true, ids: ids, conexoes: cx, uids: ids.concat(cx).map(uidDe), paradas: paradas, n: ids.length, metros: r4(metros), sistema: t0.sistema, nomeSistema: rotaNomeSistema(t0) };
  }

  /* ================================================================ SISTEMA */
  function sistemaDe(estado, avaliarFam, idTubo, R0) {
    var I = BI(); if (!I) return null;
    var R = R0 || I.rede(estado, avaliarFam), S = I.sistemas(estado, avaliarFam, R), c = S.de(idDe(idTubo));
    if (!c) return null;
    var conj = {}; c.trechos.forEach(function (i) { conj[i] = 1; });
    var cx = conexoesDe(R, conj);
    return { ok: true, ids: c.trechos.slice(), acessorios: c.acessorios.slice(), pecas: c.pecas.slice(), conexoes: cx,
             uids: c.trechos.concat(c.acessorios, c.pecas, cx).map(uidDe), n: c.trechos.length, metros: r4(c.metros), sistema: c.sistema, codigo: c.codigo, nome: c.nome };
  }

  /* ================================================================ O TUBO DE UM ELEMENTO
   * clicou na conexão, na caixa ou no registro: qual é o tubo (e, por ele, o trecho e o sistema)? o uid de um trecho vale ele mesmo */
  function tuboDoElemento(estado, avaliarFam, uid, R0) {
    var I = BI(), id = idDe(uid), ins = (estado && estado.instalacoes) || {}; if (!I) return null;
    if (arr(ins.trechos).some(function (t) { return String(t.id) === id; })) return id;
    var a = arr(ins.acessorios).filter(function (x) { return String(x.id) === id; })[0];
    if (a) return a.trecho != null ? String(a.trecho) : (a.novoId != null ? String(a.novoId) : null);
    var R = R0 || I.rede(estado, avaliarFam), c = arr(R.conexoes).filter(function (x) { return String(x.id) === id; })[0];
    if (c && arr(c.ramos).length) return String(c.ramos[0]);
    var l = arr(R.ligacoes).filter(function (x) { return x.tipo === "peca" && String(x.alvo) === id; })[0];
    return l ? String(l.trecho) : null;
  }

  /* ================================================================ POR DN */
  function porDn(estado, avaliarFam, idTubo, o) {
    o = o || {};
    var ts = arr(estado && estado.instalacoes && estado.instalacoes.trechos), t0 = ts.filter(function (t) { return String(t.id) === idDe(idTubo); })[0];
    if (!t0) return null;
    var vis = o.escopo === "vista" ? (o.visiveis || {}) : null, ids = [], metros = 0;
    ts.forEach(function (t) {
      if (t.sistema !== t0.sistema || num(t.dn, 0) !== num(t0.dn, 0)) return;
      if (vis && !vis[uidDe(t.id)]) return;
      ids.push(t.id); metros += num(t.comprimento, 0);
    });
    return { ok: true, ids: ids, uids: ids.map(uidDe), n: ids.length, metros: r4(metros), sistema: t0.sistema, nomeSistema: rotaNomeSistema(t0), dn: num(t0.dn, 0), escopo: vis ? "vista" : "projeto" };
  }

  /* ================================================================ TAB */
  function proximoNivelTab(atual) { var i = NIVEIS.indexOf(atual); return NIVEIS[(i < 0 ? 0 : i + 1) % NIVEIS.length]; }
  /* o Tab só é nosso com nenhuma ferramenta armada — ctx: { armada, ligacao, linhaRef, arrasto, tracando, campo } (a tela monta) */
  function podeTab(ctx) {
    ctx = ctx || {};
    return !(ctx.armada || ctx.ligacao || ctx.linhaRef || ctx.arrasto || ctx.tracando || ctx.campo);
  }
  function mesmoConjunto(a, b) {
    var x = arr(a).map(txt).sort().join("|"), y = arr(b).map(txt).sort().join("|");
    return x === y;
  }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  function fmtM(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function textoNivel(nivel, r) {
    if (nivel === "trecho") return "Trecho: " + plural(r.n, "tubo", "tubos") + ", " + fmtM(r.metros) + " m";
    if (nivel === "sistema") return "Sistema " + r.codigo + ": " + plural(r.n, "tubo", "tubos") + ", " + fmtM(r.metros) + " m";
    return "Tubo selecionado";
  }
  /* TAB PASSO A PASSO (15/12/2026, pedido do Rogério): cada Tab acrescenta o PRÓXIMO tubo em cada ponta aberta da seleção — atravessa
     joelho, curva e luva (nó de 2 tubos); no tê/junção segue o tubo em LINHA RETA com o que chega (até 10°), senão para ali. Para apagar
     uma linha inteira apertando Tab até onde precisa. frente = [{ id, ponta }] (a ponta ABERTA de cada lado); hist = seleções anteriores
     (Shift+Tab volta um passo). → { ids, frente } ou null (não cresce mais). */
  function vizinhosNaPonta(ts, t, P) {
    return ts.filter(function (u) { return u !== t && (d3(u.p1, P) <= TOL || d3(u.p2, P) <= TOL); });
  }
  function direcao(t, deP) { var o = d3(t.p1, deP) <= TOL ? t.p2 : t.p1, q = d3(t.p1, deP) <= TOL ? t.p1 : t.p2, L = d3(o, q) || 1; return { x: (o.x - q.x) / L, y: (o.y - q.y) / L, z: (o.z - q.z) / L }; }
  function crescerLinha(estado, ids, frente) {
    var ts = arr(estado && estado.instalacoes && estado.instalacoes.trechos), porId = {}, tem = {}, nova = [], add = [];
    ts.forEach(function (t) { porId[String(t.id)] = t; });
    arr(ids).forEach(function (i) { tem[String(i)] = 1; });
    arr(frente).forEach(function (f) {
      var t = porId[String(f.id)]; if (!t) return;
      var P = t[f.ponta], viz = vizinhosNaPonta(ts, t, P).filter(function (u) { return !tem[String(u.id)]; });
      var prox = null;
      if (viz.length === 1 && vizinhosNaPonta(ts, t, P).length === 1) prox = viz[0];
      else if (viz.length) {
        var dIn = direcao(t, P); dIn = { x: -dIn.x, y: -dIn.y, z: -dIn.z };   /* para onde a linha seguia, saindo da ponta */
        viz.forEach(function (u) { var d = direcao(u, P), c = d.x * dIn.x + d.y * dIn.y + d.z * dIn.z; if (c > 0.985 && (!prox || c > prox.c)) prox = { u: u, c: c }; });   // hid:ok cos 10°
        prox = prox ? prox.u : null;
      }
      if (!prox) return;
      tem[String(prox.id)] = 1; add.push(String(prox.id));
      nova.push({ id: String(prox.id), ponta: d3(prox.p1, P) <= TOL ? "p2" : "p1" });
    });
    if (!add.length) return null;
    return { ids: arr(ids).map(String).concat(add), frente: nova, novos: add.length };
  }

  /* sel = uids selecionados; lembrado = { nivel, origem, uids } do último Tab (a tela guarda). → { nivel, origem, uids, texto, r } ou null */
  function tabPasso(estado, avaliarFam, sel, lembrado, R0, voltar) {
    var I = BI(); if (!I) return null;
    sel = arr(sel).map(txt);
    var origem = null, atual = "tubo", ts = arr(estado && estado.instalacoes && estado.instalacoes.trechos);
    var ehTrecho = function (u) { return ts.some(function (t) { return uidDe(t.id) === u; }); };
    if (lembrado && lembrado.uids && mesmoConjunto(sel, lembrado.uids)) { origem = lembrado.origem; atual = lembrado.nivel; }
    else if (sel.length === 1 && ehTrecho(sel[0])) { origem = idDe(sel[0]); atual = "tubo"; lembrado = null; }
    else return null;
    /* Shift+Tab: volta a seleção do passo anterior */
    if (voltar) {
      var h = lembrado && arr(lembrado.hist); if (!h || !h.length) return null;
      var ant = h[h.length - 1];
      return { nivel: ant.nivel, origem: origem, uids: ant.uids.slice(), frente: ant.frente, hist: h.slice(0, -1), texto: "Um passo atrás: " + plural(ant.uids.length, "tubo", "tubos"), igual: false };
    }
    /* PASSO A PASSO: do tubo (ou de um passo) cresce um tubo em cada ponta; quando não cresce mais, segue o ciclo (sistema → tubo) */
    if (atual === "tubo" || atual === "passo") {
      var t0 = ts.filter(function (t) { return String(t.id) === String(origem); })[0];
      var frente = atual === "passo" && lembrado && lembrado.frente ? lembrado.frente : (t0 ? [{ id: String(t0.id), ponta: "p1" }, { id: String(t0.id), ponta: "p2" }] : []);
      var g = crescerLinha(estado, sel.map(idDe), frente);
      if (g) {
        var hist = (lembrado && atual === "passo" ? arr(lembrado.hist) : []).concat([{ nivel: atual, uids: sel.slice(), frente: frente }]);
        return { nivel: "passo", origem: origem, uids: g.ids.map(uidDe), frente: g.frente, hist: hist,
          texto: "Linha: " + plural(g.ids.length, "tubo", "tubos") + " (+" + g.novos + "). Tab segue, Shift+Tab volta, Delete apaga", igual: false };
      }
      atual = "trecho";   /* a linha acabou: o próximo do ciclo é o sistema */
    }
    var R = R0 || I.rede(estado, avaliarFam), n = atual, i;
    for (i = 0; i < NIVEIS.length; i++) {
      n = proximoNivelTab(n);
      var r = n === "tubo" ? { ok: true, ids: [origem], uids: [uidDe(origem)], n: 1, metros: 0 } : (n === "trecho" ? trechoDe(estado, avaliarFam, origem, R) : sistemaDe(estado, avaliarFam, origem, R));
      if (!r) return null;
      /* o nível que daria a MESMA seleção de agora não adianta apertar: pula (a menos que seja o "tubo", que fecha o ciclo) */
      if (n !== "tubo" && mesmoConjunto(r.uids, sel)) continue;
      if (n === "tubo" && mesmoConjunto(r.uids, sel)) return { nivel: "tubo", origem: origem, uids: sel.slice(), texto: "Só este tubo: o trecho e o sistema são o mesmo tubo.", r: r, igual: true };
      return { nivel: n, origem: origem, uids: r.uids.slice(), texto: textoNivel(n, r), r: r, igual: false };
    }
    return null;
  }

  /* ================================================================ APAGAR TUBO SEM LEVAR A CONEXÃO (15/12/2026, pedido do Rogério)
     A conexão (joelho, tê, junção, luva…) não é gravada: a rede a deduz do encontro dos tubos (BimInst.rede). Apagar um dos tubos
     de um joelho fazia o joelho sumir junto. Agora: na ponta do tubo apagado que encosta numa conexão que CONTINUA ligada a outro
     tubo que fica, nasce um TOCO de 3 cm (dentro da bolsa) na mesma direção — a conexão fica, com a boca livre. O toco é > TOL do
     nó (2,1 cm), senão as duas pontas dele virariam o mesmo nó. Apagar o próprio toco (≤ TOCO_MAX) leva a conexão: é como se tira. */
  var TOCO = 0.03, TOCO_MAX = 0.05;   // hid:ok 3 cm cabe na bolsa das conexões de PVC (encaixe ≥ 1,6 cm + folga do nó)
  function opsApagarTubos(estado, avaliarFam, ids) {
    var I = BI(), ts = arr(estado && estado.instalacoes && estado.instalacoes.trechos), porId = {}, apaga = {}, ops = [], nTocos = 0;
    ts.forEach(function (t) { porId[String(t.id)] = t; });
    arr(ids).forEach(function (u) { var id = idDe(u); if (porId[id]) apaga[id] = 1; });
    var R = null; try { R = I ? I.rede(estado, avaliarFam) : null; } catch (e) { R = null; }
    var cx = arr(R && R.conexoes);
    Object.keys(apaga).forEach(function (id) {
      var t = porId[id], L = d3(t.p1, t.p2);
      ops.push({ op: "apagar", id: id });
      if (!(L > TOCO_MAX)) return;
      [["p1", "p2"], ["p2", "p1"]].forEach(function (par) {
        var P = t[par[0]], Q = t[par[1]];
        var fica = cx.some(function (c) {
          if (!c || arr(c.ramos).indexOf(t.id) < 0 && arr(c.ramos).map(String).indexOf(id) < 0) return false;
          if (!isFinite(num(c.x, NaN)) || d3({ x: c.x, y: c.y, z: c.z }, P) > 0.15) return false;   // hid:ok a conexão desta ponta (o nó fica a poucos cm da ponta)
          return arr(c.ramos).map(String).some(function (r) { return r !== id && porId[r] && !apaga[r]; });
        });
        if (!fica) return;
        var k = TOCO / L, toco = {};
        Object.keys(t).forEach(function (c) { if (["id", "p1", "p2", "comprimento", "comprimentoH", "desnivel", "inclinacao", "avisos"].indexOf(c) < 0) toco[c] = t[c]; });
        toco.op = "trecho"; toco.id = id + "-toco" + (par[0] === "p1" ? "1" : "2");
        var Pn = { x: r4(P.x), y: Math.round(P.y * 1e6) / 1e6, z: r4(P.z) }, Qn = { x: r4(P.x + (Q.x - P.x) * k), y: Math.round((P.y + (Q.y - P.y) * k) * 1e6) / 1e6, z: r4(P.z + (Q.z - P.z) * k) };
        /* o sentido do toco é o do tubo (p1 → p2): esgoto continua descendo para o mesmo lado */
        if (par[0] === "p1") { toco.p1 = Pn; toco.p2 = Qn; } else { toco.p1 = Qn; toco.p2 = Pn; }
        ops.push(toco); nTocos++;
      });
    });
    return { ops: ops, tocos: nTocos };
  }

  /* APAGAR A CONEXÃO (15/12/2026, pedido do Rogério, com print de um tê solto que "não apaga de jeito nenhum"): a conexão não é gravada — o
     'apagar' do id dela não fazia nada, e ela continuava nascendo dos tocos. Agora: cada tubo da conexão com ≤ TOCO_MAX (o toco) é apagado; o
     tubo comprido RECUA 3 cm (TOCO) na ponta que está no nó — sai da distância de "mesmo nó" (2,1 cm) e fica com a ponta livre. A conexão some.
     → { ops, conexoes } (só os ids que são conexões da rede; o resto da seleção segue o caminho de sempre) */
  function opsApagarConexoes(estado, avaliarFam, ids) {
    var I = BI(), ts = arr(estado && estado.instalacoes && estado.instalacoes.trechos), porId = {}, ops = [], feitos = {}, nC = 0, idsCx = [];
    ts.forEach(function (t) { porId[String(t.id)] = t; });
    var R = null; try { R = I ? I.rede(estado, avaliarFam) : null; } catch (e) { R = null; }
    var cxs = arr(R && R.conexoes), alvo = {}; arr(ids).forEach(function (u) { alvo[idDe(u)] = 1; });
    var novo = {};   /* o trecho recuado (um tubo pode recuar nas DUAS pontas, se as duas conexões foram selecionadas) */
    cxs.forEach(function (c) {
      if (!c || !alvo[String(c.id)] || !isFinite(num(c.x, NaN))) return;
      nC++; idsCx.push(String(c.id)); var N = { x: c.x, y: c.y, z: c.z };
      arr(c.ramos).map(String).forEach(function (rid) {
        var t = porId[rid]; if (!t || feitos[rid] === "apagar") return;
        var L = d3(t.p1, t.p2);
        if (!(L > TOCO_MAX)) { feitos[rid] = "apagar"; delete novo[rid]; return; }
        var n = novo[rid] || JSON.parse(JSON.stringify(t)), e = d3(n.p1, N) <= d3(n.p2, N) ? "p1" : "p2", o = e === "p1" ? "p2" : "p1";
        if (d3(n[e], N) > 0.15) return;   // hid:ok a ponta deste tubo não está nesta conexão
        var Lk = d3(n.p1, n.p2), k = TOCO / Lk, P = n[e], Q = n[o];
        n[e] = { x: r4(P.x + (Q.x - P.x) * k), y: Math.round((P.y + (Q.y - P.y) * k) * 1e6) / 1e6, z: r4(P.z + (Q.z - P.z) * k) };
        novo[rid] = n; feitos[rid] = "recua";
      });
    });
    Object.keys(feitos).forEach(function (rid) {
      if (feitos[rid] === "apagar") { ops.push({ op: "apagar", id: rid }); return; }
      var n = novo[rid], o = { op: "trecho" };
      Object.keys(n).forEach(function (k) { if (["comprimento", "comprimentoH", "desnivel", "inclinacao", "avisos"].indexOf(k) < 0) o[k] = n[k]; });
      ops.push(o);
    });
    return { ops: ops, conexoes: nC, ids: idsCx };
  }

  /* ================================================================ AJUSTAR A CAIXA AO TUBO (15/12/2026, pedido do Rogério)
     Seleção = 1 caixa (família de caixa com prolongador — gordura/inspeção Tigre, sifonada — ou peça caixa do traçado) + 1 tubo. O TUBO não
     mexe: a ponta dele mais perto da caixa dá a cota; a boca da caixa mais perto dessa ponta (em planta) tem de ficar nessa cota. A caixa
     DESCE pelo prolongador (o topo, tampa/grelha, fica no piso). Tubo acima da boca: não sobe a caixa acima do catálogo (prolongador 0) e avisa.
     → { ok, ops, texto } ou { ok:false, erro } */
  function ajustarCaixaAoTubo(estado, avaliarFam, uids) {
    var ids = arr(uids).map(idDe), ts = arr(estado && estado.instalacoes && estado.instalacoes.trechos), fams = arr(estado && estado.familias), pks = arr(estado && estado.instalacoes && estado.instalacoes.pecas);
    var tubo = ts.filter(function (t) { return ids.indexOf(String(t.id)) >= 0; }), fam = fams.filter(function (f) { return f && ids.indexOf(String(f.id)) >= 0 && /caixa|ralo/.test(String(f.famId)); }),
        pk = pks.filter(function (k) { return ids.indexOf(String(k.id)) >= 0 && /^caixa|^ralo/.test(String(k.peca)); });
    if (tubo.length !== 1 || fam.length + pk.length !== 1) return { ok: false, erro: "Selecione UMA caixa e UM tubo (Ctrl+clique) e aperte AJ: a caixa desce até a boca ficar na cota do tubo." };
    var t = tubo[0], cx = fam[0] || pk[0], C = { x: num(cx.x, 0), z: num(cx.z, 0) };
    var P = Math.hypot(t.p1.x - C.x, t.p1.z - C.z) <= Math.hypot(t.p2.x - C.x, t.p2.z - C.z) ? t.p1 : t.p2;
    function bocasFam(inst) {
      var av = null; try { av = avaliarFam(cx.famId, cx.tipoId, inst); } catch (e) { av = null; }
      var co = Math.cos(num(cx.rotY, 0)), si = Math.sin(num(cx.rotY, 0));
      return arr(av && av.conectores).filter(function (k) { return k.sistema === t.sistema || !k.sistema; }).map(function (k) {
        return { id: k.id, x: C.x + k.x * co + k.z * si, y: num(cx.y, 0) + k.y, z: C.z - k.x * si + k.z * co };
      });
    }
    function maisPerto(bs) { var m = null; bs.forEach(function (b) { var d = Math.hypot(b.x - P.x, b.z - P.z); if (!m || d < m.d) m = { b: b, d: d }; }); return m && m.b; }
    if (fam.length) {
      var inst0 = JSON.parse(JSON.stringify(cx.inst || {})), pl0 = num(inst0.Prolongador, 0), b0 = maisPerto(bocasFam(inst0));
      if (!b0) return { ok: false, erro: "A caixa não tem boca de " + t.sistema + "." };
      /* a família tem prolongador que DESCE as bocas? (gordura/inspeção só no tipo Tigre) — prova pelo próprio motor */
      var iT = JSON.parse(JSON.stringify(inst0)); iT.Prolongador = pl0 + 0.1;
      var bT = bocasFam(iT).filter(function (b) { return b.id === b0.id; })[0];
      if (!bT || Math.abs((b0.y - bT.y) - 0.1) > 1e-4) return { ok: false, erro: "Este tipo de caixa não tem prolongador desenhado (use o tipo Tigre da ficha ou a caixa sifonada)." };
      var pl = Math.round((pl0 + (b0.y - P.y)) * 1000) / 1000, aviso = "";
      if (pl < 0) { aviso = " O tubo está " + Math.round(-pl * 100) + " cm ACIMA da boca no catálogo: a caixa ficou sem prolongador — suba a boca pelo tubo ou rebaixe o piso."; pl = 0; }
      if (Math.abs(pl - pl0) < 0.0005) return { ok: true, ops: [], texto: "A boca " + b0.id + " já está na cota do tubo." + aviso };
      var o = { op: "instancia", id: cx.id, inst: { Prolongador: pl } };
      return { ok: true, ops: [o], texto: "Caixa ajustada ao tubo: boca " + b0.id + " na cota " + P.y.toFixed(3) + " m, prolongador " + Math.round(pl * 100) + " cm." + aviso };
    }
    /* peça caixa do traçado: o rebaixo (js/hidligar.js opsRebaixo — o mesmo da ligação) */
    var HB = dep("HidBocas", "./hidbocas.js"), HL = dep("HidLigar", "./hidligar.js");
    if (!HB || !HB.bocas || !HL || !HL.opsRebaixo) return { ok: false, erro: "Motor das bocas indisponível." };
    var bp = null; try { bp = maisPerto(arr(HB.bocas(estado, cx)).filter(function (b) { return isFinite(num(b.y, NaN)); })); } catch (eB) { bp = null; }
    if (!bp) return { ok: false, erro: "A caixa não tem boca para ajustar." };
    var dd = Math.round((bp.y - P.y) * 1000) / 1000;
    if (dd < -0.0005) return { ok: false, erro: "O tubo está " + Math.round(-dd * 100) + " cm ACIMA da boca da caixa: a caixa não sobe (a grelha está no piso)." };
    if (dd < 0.0005) return { ok: true, ops: [], texto: "A boca já está na cota do tubo." };
    var r = HL.opsRebaixo(estado, avaliarFam, cx, dd); if (!r || r.erro) return { ok: false, erro: "Não deu para descer a caixa: " + ((r && r.erro) || "sem motor") };
    return { ok: true, ops: r.ops, texto: "Caixa ajustada ao tubo: desceu " + Math.round(dd * 100) + " cm (prolongador)." };
  }

  /* ================================================================ TROCAR SISTEMA */
  function grupoDe(sis) { for (var i = 0; i < GRUPOS_TROCA.length; i++) if (GRUPOS_TROCA[i].indexOf(sis) >= 0) return GRUPOS_TROCA[i]; return null; }
  function destinosPara(sis) { var g = grupoDe(sis); return g ? g.filter(function (s) { return s !== sis; }) : []; }
  function nomeSis(s) { var I = BI(), S = I && I.SISTEMAS ? I.SISTEMAS[s] : null; return S ? S.nome : txt(s); }
  function nomeMat(m) { var I = BI(), M = I && I.MATERIAIS ? I.MATERIAIS[m] : null; return M ? M.nome : txt(m); }
  /* a seleção (ids de tubos, com ou sem "edit:") → as ops da troca. o: { redeInteira, id } */
  function trocarSistema(estado, avaliarFam, ids, destino, o) {
    o = o || {};
    var I = BI(); if (!I || !I.SISTEMAS[destino]) return { ok: false, erro: "Sistema de destino desconhecido." };
    var R = I.rede(estado, avaliarFam), ix = indice(R), sel = {}, lista = [];
    arr(ids).forEach(function (u) { var id = idDe(u); if (ix.porId[id] && !sel[id]) { sel[id] = 1; lista.push(id); } });
    if (!lista.length) return { ok: false, erro: "Selecione ao menos um tubo para trocar o sistema." };
    /* o resto da rede: tubos dos sistemas conectados que a seleção tocou e não pegou */
    var S = I.sistemas(estado, avaliarFam, R), parcial = null, vistosC = {}, resto = [];
    lista.forEach(function (id) { var c = S.de(id); if (!c || vistosC[c.codigo + "|" + c.sistema + "|" + c.trechos[0]]) return; vistosC[c.codigo + "|" + c.sistema + "|" + c.trechos[0]] = 1; c.trechos.forEach(function (x) { if (!sel[x]) resto.push({ id: x, de: c.sistema, nome: c.nome, codigo: c.codigo }); }); });
    if (resto.length) parcial = { n: resto.length, resto: resto.map(function (r) { return r.id; }), nomeSistema: nomeSis(ix.porId[lista[0]].sistema), rede: resto[0].codigo,
      texto: "o resto da rede (" + plural(resto.length, "tubo", "tubos") + ") continua " + nomeSis(ix.porId[lista[0]].sistema) + "." };
    var alvos = lista.slice();
    if (o.redeInteira && resto.length) { resto.forEach(function (r) { if (!sel[r.id]) { sel[r.id] = 1; alvos.push(r.id); } }); }
    /* só troca o que o grupo aceita; o resto é dito */
    var ops = [], recusados = [], iguais = 0, matMud = {}, dnFora = [], decl = [], gravit = !!I.SISTEMAS[destino].gravidade;
    alvos.forEach(function (id) {
      var t = ix.porId[id];
      if (t.sistema === destino) { iguais++; return; }
      if (destinosPara(t.sistema).indexOf(destino) < 0) { recusados.push({ id: id, de: t.sistema }); return; }
      var S2 = I.SISTEMAS[destino], mat = S2.materiais.indexOf(t.material) >= 0 ? t.material : S2.material, M = I.MATERIAIS[mat];
      var op = { op: "instAlterar", id: id, sistema: destino };
      if (mat !== t.material) { op.material = mat; var k = t.material + ">" + mat; matMud[k] = matMud[k] || { de: t.material, para: mat, n: 0 }; matMud[k].n++; }
      ops.push(op);
      if (M && arr(M.dns).length && num(t.dn, 0) > 0 && M.dns.indexOf(num(t.dn, 0)) < 0) dnFora.push({ id: id, dn: t.dn, material: mat });
      if (gravit && !t.vertical) {
        var dh = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2));
        if (dh > 0.005) {   // hid:ok tubo deitado (o vertical não tem declividade)
          var incl = (t.p1.y - t.p2.y) / dh * 100, min = I.declMinDn(destino, num(t.dn, 100));   // hid:ok % (a mesma unidade do BimInst)
          if (I.abaixoDaMinima(destino, num(t.dn, 100), incl)) decl.push({ id: id, dn: t.dn, inclinacao: r4(incl), minima: min, sobe: incl < 0 });
        }
      }
    });
    if (!ops.length) return { ok: false, erro: recusados.length ? "O sistema " + nomeSis(destino) + " não troca com " + nomeSis(recusados[0].de) + " (só água com água; esgoto, pluvial e ventilação entre si)." : "Os tubos selecionados já são " + nomeSis(destino) + ".", recusados: recusados, iguais: iguais, parcial: parcial };
    var avisos = [];
    if (parcial && !o.redeInteira) avisos.push("Só parte da rede: " + parcial.texto);
    Object.keys(matMud).forEach(function (k) { var m = matMud[k]; avisos.push(plural(m.n, "tubo muda", "tubos mudam") + " de material: " + nomeMat(m.de) + " → " + nomeMat(m.para) + " (o material de " + nomeMat(m.de) + " não serve em " + nomeSis(destino).toLowerCase() + ")."); });
    if (dnFora.length) avisos.push(plural(dnFora.length, "tubo fica", "tubos ficam") + " com DN fora da lista comercial do material novo (" + dnFora.slice(0, 4).map(function (x) { return x.id + " DN " + x.dn; }).join(", ") + (dnFora.length > 4 ? "…" : "") + ").");   // hid:ok quantos itens o aviso lista / base 36 do id (formatação, não é norma)
    if (decl.length) avisos.push("Declividade: " + plural(decl.length, "tubo deitado está", "tubos deitados estão") + " abaixo da mínima de " + nomeSis(destino).toLowerCase() + " (" + decl.slice(0, 5).map(function (x) { return x.id + " " + String(x.inclinacao).replace(".", ",") + "% < " + String(x.minima).replace(".", ",") + "%" + (x.sobe ? " (sobe contra o escoamento)" : ""); }).join("; ") + (decl.length > 5 ? "…" : "") + "). A geometria não muda: ajuste depois (Inclinação).");   // hid:ok quantos itens o aviso lista / base 36 do id (formatação, não é norma)
    if (recusados.length) avisos.push(plural(recusados.length, "tubo ficou", "tubos ficaram") + " como estava (" + nomeSis(recusados[0].de) + " não troca com " + nomeSis(destino) + ").");
    var lote = { op: "lote", id: o.id || ("tsis" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5)), origem: "trocar-sistema", pedido: "Trocar sistema para " + nomeSis(destino) + " (" + ops.length + (ops.length === 1 ? " tubo" : " tubos") + ")", ops: ops };   // hid:ok quantos itens o aviso lista / base 36 do id (formatação, não é norma)
    return { ok: true, ops: ops, lote: lote, n: ops.length, destino: destino, nomeDestino: nomeSis(destino), parcial: parcial, redeInteira: !!o.redeInteira, avisos: avisos,
             declividade: { n: decl.length, ids: decl.map(function (x) { return x.id; }), itens: decl }, materiais: Object.keys(matMud).map(function (k) { return matMud[k]; }), dnForaDaLista: dnFora, recusados: recusados };
  }

  /* ================================================================ ISOLAR SISTEMA COM CONTEXTO (02/12/2026, rodada 2 do Hidro)
   * "Isolar sistema" escondia também parede, piso, porta e louça: a pessoa perdia a referência de onde o tubo passa. Agora a arquitetura fica de
   * fundo em MEIO-TOM. Quem fica em cada papel (a regra pura; a tela só aplica):
   *   NORMAIS  os tubos, conexões, caixas e registros do sistema (sistemaDe) + as louças/aparelhos LIGADOS a ele: com ligação a um tubo da rede ou com
   *            ponto livre do MESMO sistema (a que ainda falta ligar também aparece);
   *   OCULTOS  as OUTRAS instalações: tubo, conexão, caixa e registro de outro sistema/rede, aparelho só elétrico/ar/frigorígeno, e a instalação
   *            do IFC importado (tubo, duto, eletrocalha, luminária, tomada…);
   *   MEIO-TOM todo o resto: paredes, pisos, lajes, portas, janelas, forros, escadas, ambientes e a louça NÃO ligada a este sistema.
   * itens = [{ uid, cat }] (cat = classe IFC maiúscula, o que BimSelInst.itens devolve). Não mexe no estado.
   * → { ok, normais[uid], meiotom[uid], ocultos[uid], ligados[uid], sistema, codigo } */
  var GRUPOS_OUTRA_INST = { eletrica: 1, ar: 1, frigorigeno: 1 };
  var CATS_INST_IFC = { IFCPIPESEGMENT: 1, IFCPIPEFITTING: 1, IFCDUCTSEGMENT: 1, IFCDUCTFITTING: 1, IFCCABLECARRIERSEGMENT: 1, IFCCABLECARRIERFITTING: 1,
    IFCFLOWSEGMENT: 1, IFCFLOWFITTING: 1, IFCFLOWCONTROLLER: 1, IFCVALVE: 1, IFCLIGHTFIXTURE: 1, IFCOUTLET: 1, IFCSWITCHINGDEVICE: 1, IFCELECTRICAPPLIANCE: 1,
    IFCDISTRIBUTIONELEMENT: 1, IFCDISTRIBUTIONFLOWELEMENT: 1, IFCCABLESEGMENT: 1, IFCCABLEFITTING: 1 };
  function planoContexto(estado, avaliarFam, idTubo, itens, o) {
    o = o || {};
    var I = BI(); if (!I) return null;
    var R = o.R || I.rede(estado, avaliarFam), s = o.sistema || sistemaDe(estado, avaliarFam, idTubo, R);
    if (!s) return null;
    var normal = {}, inst = {}, redeIds = {}, fam = {}, livres = {};
    s.uids.forEach(function (u) { normal[u] = 1; });
    s.ids.forEach(function (i) { redeIds[i] = 1; });
    [R.trechos, R.conexoes, R.pecas, R.acessorios].forEach(function (l) { arr(l).forEach(function (x) { if (x && x.id != null) inst[uidDe(x.id)] = 1; }); });
    arr(R.conectoresLivres).forEach(function (c) { if (c && c.id != null) livres[c.id] = 1; });
    function F(u) { return fam[u] || (fam[u] = { meu: false, hidro: false, outra: false }); }
    arr(R.conectores).forEach(function (c) {
      if (!c || c.famInst == null) return;
      var u = uidDe(c.famInst); if (inst[u]) return;
      var g = (I.SISTEMAS && I.SISTEMAS[c.sistema] ? I.SISTEMAS[c.sistema].grupo : "") || "", f = F(u);
      if (c.sistema === s.sistema && livres[c.id]) f.meu = true;
      else if (GRUPOS_OUTRA_INST[g]) f.outra = true;
      else f.hidro = true;
    });
    arr(R.ligacoes).forEach(function (l) {
      if (!l || l.tipo !== "aparelho" || l.famInst == null) return;
      var u = uidDe(l.famInst); if (inst[u]) return;
      if (redeIds[l.trecho]) F(u).meu = true;
    });
    var out = { ok: true, normais: [], meiotom: [], ocultos: [], ligados: [], sistema: s.sistema, codigo: s.codigo }, vistos = {};
    function poe(lista, u) { if (vistos[u]) return; vistos[u] = 1; lista.push(u); }
    s.uids.forEach(function (u) { poe(out.normais, u); });
    Object.keys(fam).forEach(function (u) { if (fam[u].meu) { poe(out.normais, u); out.ligados.push(u); } });
    arr(itens).forEach(function (it) {
      if (!it || it.uid == null) return;
      var u = String(it.uid); if (vistos[u]) return;
      if (inst[u]) { poe(out.ocultos, u); return; }
      var f = fam[u];
      if (f) { poe(f.outra && !f.hidro ? out.ocultos : out.meiotom, u); return; }
      if (CATS_INST_IFC[String(it.cat || "").toUpperCase()]) { poe(out.ocultos, u); return; }
      poe(out.meiotom, u);
    });
    return out;
  }

  /* A REDE GUARDADA pela versão da edição: o Tab recalculava BimInst.rede do projeto inteiro a cada aperto. A chave é o objeto do estado do editor (novo a cada
     refazer do modelo), o nº de ops e a função de avaliar famílias; edição qualquer invalida na hora. `montagens` conta as montagens (a prova do teste). */
  var redeG = null, stats = { montagens: 0 };
  function redeGuardada(estado, avaliarFam, nOps) {
    var I = BI(); if (!I || !estado) return null;
    if (redeG && redeG.estado === estado && redeG.aval === avaliarFam && redeG.n === nOps) return redeG.R;
    var R = I.rede(estado, avaliarFam); stats.montagens++;
    redeG = { estado: estado, aval: avaliarFam, n: nOps, R: R }; return R;
  }
  function esquecerRede() { redeG = null; }

  var HidSelRede = {
    VERSAO: 2, redeGuardada: redeGuardada, esquecerRede: esquecerRede, stats: stats, NIVEIS: NIVEIS, GRUPOS_TROCA: GRUPOS_TROCA,
    trechoDe: trechoDe, sistemaDe: sistemaDe, opsApagarTubos: opsApagarTubos, opsApagarConexoes: opsApagarConexoes, ajustarCaixaAoTubo: ajustarCaixaAoTubo, TOCO: TOCO, planoContexto: planoContexto, porDn: porDn, tuboDoElemento: tuboDoElemento, proximoNivelTab: proximoNivelTab, podeTab: podeTab, tabPasso: tabPasso,
    trocarSistema: trocarSistema, destinosPara: destinosPara, textoNivel: textoNivel, mesmoConjunto: mesmoConjunto, _indice: indice
  };
  global.HidSelRede = HidSelRede;
  if (typeof module !== "undefined" && module.exports) module.exports = HidSelRede;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
