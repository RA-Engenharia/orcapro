/* =====================================================================
 * hidtranspauto.js (HidTranspAuto) — a CURVA DE TRANSPOSIÇÃO que entra sozinha no cruzamento de dois tubos de água, e o Espaço que a troca de tubo e de lado. ES5, puro. 26/12/2026.
 *
 * Pedido do Rogério (161): "toda vez que a gente passar com um tubo que ele vai sobrepor em cima do outro, vai ter interferência, ele já lança essa curva de transposição automático (…)
 * eu apertar no espaço, aí ele já pula para o outro tubo. E se eu apertar espaço de novo, ele meio que coloca ela para cima ou para baixo".
 *
 *   auto(estado, aval, ops, criados, o)   as ops da curva em cada cruzamento dos tubos `criados` com os que já existem → { ops, postas:[{P, novo, outro, i, rotulo}], recusas:[{novo, outro, motivo}], estado }
 *   ciclo(estado, aval, ops, P, o)        tira a curva que está em P e a põe na posição seguinte → { ok, ops, P, i, rotulo, novo, outro } · o.primeiro = o tubo que estava sendo desenhado
 *   curvaEm(estado, P)                    os dois trechos emendados pela curva que está em P
 * As posições, na ordem do Espaço: 0 = no tubo novo, para cima · 1 = no outro, para cima · 2 = no outro, para baixo · 3 = no novo, para baixo (na parede, um lado e o outro). A que não cabe é pulada.
 * O QUE CABE é do js/biminsttransp.js; quem põe a peça é o js/biminstcolocar.js. Aqui só se escolhe onde.
 * ===================================================================== */
(function (global) {
  "use strict";
  var FAM = "cx:curva_transposicao", PECA = "curva_transposicao";
  /* folga da peça até o nó vizinho no traço à mão: a peça inteira mais 4 cm (as bolsas dos dois não se encostam). O Traçar usa a dele, maior. */
  var MARGEM = 0.04, LIMITE = 40, TOL_P = 0.03;   // hid:ok folga de montagem, trava de repetição e tolerância de geometria (m)
  function dep(g, a) { if (global[g]) return global[g]; if (typeof require === "function") { try { return require(a); } catch (e) { return null; } } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function trechos(e) { return arr(e && e.instalacoes && e.instalacoes.trechos); }
  function trecho(e, id) { return trechos(e).filter(function (t) { return String(t.id) === String(id); })[0] || null; }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function agua(t) { return !!t && (t.sistema === "agua_fria" || t.sistema === "agua_quente"); }
  function simular(e, ops) { return dep("HidSelecao", "./hidselecao.js").simular(e, ops); }

  /* a posição i (0 a 3) → em que tubo e para que lado */
  function posicao(i, novo, outro) { i = ((i % 4) + 4) % 4; return { i: i, no: i === 1 || i === 2 ? outro : novo, por: i === 1 || i === 2 ? novo : outro, lado: i < 2 ? 1 : -1, qual: i === 1 || i === 2 ? "outro" : "novo" }; }
  function rotuloLado(dir) { return dir && Math.abs(dir.y) > 0.5 ? (dir.y > 0 ? "para cima" : "para baixo") : "para o lado"; }   // hid:ok cosseno com a vertical
  function por(e, aval, ops, p) {
    var C = dep("BimInstColocar", "./biminstcolocar.js"), HT = dep("HidTransp", "./biminsttransp.js"), t = trecho(e, p.no), x = trecho(e, p.por);
    if (!C || !HT || !t || !x) return { ok: false, motivo: "o tubo não está mais no modelo." };
    var r = C.inserir(e, aval, ops, { trecho: t.id }, { famId: FAM, outro: x.id, lado: p.lado, margem: MARGEM });
    if (!r.ok) return r;
    var v = HT.par(trechos(e), t, x, { lado: p.lado, margem: MARGEM });
    r.rotulo = (p.qual === "outro" ? "no outro tubo, " : "no tubo novo, ") + rotuloLado(v.dir);
    return r;
  }

  function auto(estado, aval, ops, criados, o) {
    o = o || {}; var HT = dep("HidTransp", "./biminsttransp.js"), out = { ops: [], postas: [], recusas: [], estado: estado };
    if (!HT || !arr(criados).length) return out;
    var pre = arr(o.antes), novos = arr(criados).map(function (c) { return String(c.id); }), fora = {}; novos.concat(arr(o.traco).map(String)).forEach(function (id) { fora[id] = 1; });
    /* barato primeiro: sem tubo de água novo não há o que conferir (o estado simulado custa) */
    if (!arr(criados).some(function (c) { return agua(c); })) return out;
    var e = simular(estado, pre.concat(criados)), hist = arr(ops).concat(pre, criados), fila = novos.slice(), n = 0, recusado = {};
    while (fila.length && n++ < LIMITE) {
      var id = fila.shift(), t = trecho(e, id); if (!agua(t)) continue;
      var alvo = trechos(e).map(function (x) { var c = !fora[String(x.id)] && agua(x) ? HT.cruzamento3(t, x) : null; return c && c.toca && !recusado[id + "|" + x.id] ? { x: x, c: c } : null; }).filter(Boolean).sort(function (a, b) { return a.c.sa - b.c.sa; })[0];
      if (!alvo) continue;
      var feita = null, motivo = null;
      for (var i = 0; i < 4 && !feita; i++) { var p = posicao(i, id, alvo.x.id), r = por(e, aval, hist, p); if (r.ok) feita = { r: r, p: p }; else if (!motivo) motivo = r.motivo; }
      if (!feita) { recusado[id + "|" + alvo.x.id] = 1; out.recusas.push({ novo: id, outro: String(alvo.x.id), motivo: motivo }); fila.unshift(id); continue; }
      var lote = feita.r.op.ops; out.ops = out.ops.concat(lote); hist = hist.concat(lote); e = simular(e, lote);
      out.postas.push({ P: feita.r.q, novo: id, outro: String(alvo.x.id), i: feita.p.i, rotulo: feita.r.rotulo });
      /* o tubo partido pela peça continua na conferência: os dois pedaços podem cruzar mais tubos */
      if (feita.p.qual === "novo") { fora[feita.r.novoTrecho] = 1; fila.unshift(id, feita.r.novoTrecho); } else fila.unshift(id);
    }
    out.estado = e; return out;
  }

  function curvaEm(estado, P) {
    var a = null, la = null;
    trechos(estado).forEach(function (t) { ["p1", "p2"].forEach(function (k) { if (!a && t[k === "p1" ? "pecaIni" : "pecaFim"] === PECA && d3(t[k], P) <= TOL_P) { a = t; la = k; } }); });
    if (!a) return null;
    var b = trechos(estado).filter(function (t) { return t.id !== a.id && t.sistema === a.sistema && (d3(t.p1, a[la]) <= TOL_P || d3(t.p2, a[la]) <= TOL_P); })[0];
    return b ? { a: a, la: la, b: b, P: a[la] } : null;
  }

  /* tira a curva e emenda o tubo: as mesmas travas do Unir, num modelo sem a marca da peça e sem o tubo que passa sob o arco (ele não é ramal deste nó) */
  function desfazer(estado, aval, ops, k, cruzados) {
    var HE = dep("HidEditar", "./hideditar.js"), C = dep("BimInstColocar", "./biminstcolocar.js"); if (!HE || !HE.unir) return { ok: false, motivo: "O motor de unir tubos não carregou." };
    var tira = {}; cruzados.forEach(function (id) { tira[id] = 1; });
    var e = {}; Object.keys(estado).forEach(function (q) { e[q] = estado[q]; }); e.instalacoes = {}; Object.keys(estado.instalacoes).forEach(function (q) { e.instalacoes[q] = estado.instalacoes[q]; });
    e.instalacoes.trechos = trechos(estado).filter(function (t) { return !tira[t.id]; }).map(function (t) {
      if (t.id !== k.a.id) return t; var c = cp(t); delete c[k.la === "p1" ? "pecaIni" : "pecaFim"]; if (k.la === "p2") delete c.transpLado; return c;
    });
    var r = HE.unir(e, k.a.id, k.b.id, { avaliarFam: aval }); if (!r.ok) return { ok: false, motivo: r.motivo || r.erro || "os dois lados da curva não se unem." };
    var lista = cp(r.ops || (r.op && r.op.ops) || (r.op ? [r.op] : [])), m = C.marcasDe(ops, r.idMantido);
    lista.forEach(function (o) { if (o.op !== "trecho" || String(o.id) !== String(r.idMantido)) return; Object.keys(m).forEach(function (q) { if (o[q] === undefined && !/^(peca(Ini|Fim)|transpLado|junta(Ini|Fim)|passantes)$/.test(q)) o[q] = m[q]; }); });
    return { ok: true, ops: lista, id: String(r.idMantido) };
  }

  function ciclo(estado, aval, ops, P, o) {
    o = o || {}; var HT = dep("HidTransp", "./biminsttransp.js"), k = curvaEm(estado, P); if (!k || !HT) return { ok: false, motivo: "Não há curva de transposição neste ponto." };
    /* o tubo que passa sob o arco: o que cruza o eixo emendado perto do nó */
    var A = k.a[k.la === "p1" ? "p2" : "p1"], Bp = d3(k.b.p1, k.P) <= d3(k.b.p2, k.P) ? k.b.p2 : k.b.p1, eixo = { id: "eixo", p1: A, p2: Bp, sistema: k.a.sistema, material: k.a.material, dn: k.a.dn };
    var passa = trechos(estado).filter(function (t) { if (t.id === k.a.id || t.id === k.b.id || !agua(t)) return false; var c = HT.cruzamento3(eixo, t); return !!c && c.toca && d3(c.P, k.P) <= TOL_P; });
    if (!passa.length) return { ok: false, motivo: "Não há outro tubo passando sob esta curva." };
    var sob = String(passa[0].id), un = desfazer(estado, aval, ops, k, passa.map(function (t) { return t.id; })); if (!un.ok) return un;
    var e = simular(estado, un.ops), hist = arr(ops).concat(un.ops), t = trecho(e, un.id), c0 = HT.cruzamento3(t, trecho(e, sob));
    if (!c0) return { ok: false, motivo: "Não há outro tubo passando sob esta curva." };
    /* em que posição ela está agora, contada a partir do tubo que a pessoa desenhava (sem essa memória, o tubo que tem a curva) */
    var naqui = !(o.primeiro != null && String(o.primeiro) === sob), l = k.a.transpLado, lado = l ? (l.x * c0.n.x + (l.y || 0) * c0.n.y + l.z * c0.n.z < 0 ? -1 : 1) : 1, i = naqui ? (lado > 0 ? 0 : 3) : (lado > 0 ? 1 : 2);
    var novo = naqui ? un.id : sob, outro = naqui ? sob : un.id, motivo = null;
    for (var n = 1; n < 4; n++) {
      var p = posicao(i + n, novo, outro), r = por(e, aval, hist, p);
      if (!r.ok) { motivo = motivo || r.motivo; continue; }
      return { ok: true, ops: un.ops.concat(r.op.ops), P: r.q, i: p.i, rotulo: r.rotulo, novo: novo, outro: outro };
    }
    return { ok: false, motivo: "A curva só cabe onde está. " + (motivo || "") };
  }

  var HidTranspAuto = { VERSAO: 1, FAM: FAM, MARGEM: MARGEM, auto: auto, ciclo: ciclo, curvaEm: curvaEm, _int: { posicao: posicao, desfazer: desfazer } };
  global.HidTranspAuto = HidTranspAuto;
  if (typeof module !== "undefined" && module.exports) module.exports = HidTranspAuto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
