/* =====================================================================
 * alvtela.js — TELA DE AMARRAÇÃO DA ALVENARIA (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026): "se em algum ponto pedir tela de amarração, mostra no projeto".
 *
 * Onde o bloco não consegue entrelaçar, a ligação é por tela na junta de assentamento. Os casos:
 *   vedacao   parede de vedação encosta na estrutural: nunca amarra por bloco (js/alvenaria.js tipoDeAmarracao);
 *   altura    as duas paredes têm blocos de alturas diferentes: as fiadas não casam;
 *   direcao   terceira parede no mesmo encontro: a peça de amarração já está tomada pelas outras duas;
 *   prumo     junta em cima de junta dentro do pano, que a medida da parede não deixou desfazer.
 * Antes, a vedação saía entrelaçada na estrutural, com 34 e 54 onde não podia haver.
 *
 * Medidas: 40 cm dentro da junta da parede que chega (Thomaz et al., 2009, citado em UFSC, 2019, item 4.3.2.4) e o resto da peça de
 * 50 cm (SINAPI) na outra parede. Junta sim, junta não, a partir da terceira (idem, Quadro 4-28). Malha 15 × 15 mm, fio de 1,20 a
 * 1,70 mm, larguras da tabela SINAPI (insumos 34550, 34557, 34558, 34547 e 34548). ⚠ Onde há tela o cálculo NÃO soma uma parede como
 * aba da outra: quem desmarcar isso faz a parede "resistir" ao vento com uma aba que não existe.
 *
 * Teste: node tools/test-alvtela.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r4(v) { return Math.round(v * 10000) / 10000; }

  var DENTRO = 0.40, FORA = 0.10;   /* m: na junta da parede que chega; na outra parede (ou dobrada na face dela) */
  /* largura da tela (m) → insumo SINAPI, unidade metro, peça de 50 cm */
  var LARGURAS = [{ l: 0.06, cod: "34550" }, { l: 0.075, cod: "34557" }, { l: 0.105, cod: "34558" }, { l: 0.12, cod: "34547" }, { l: 0.175, cod: "34548" }];
  /* a do prumo precisa de 40 cm para cada lado: não há peça pronta, corta do rolo (m²) */
  var ROLO = { cod: "37411", malha: "25 x 25 mm", fio: "1,24 mm" }, PECA = { malha: "15 x 15 mm", fio: "1,20 a 1,70 mm" };
  var MOTIVO = {
    vedacao: "vedação encosta na estrutural",
    altura: "blocos de alturas diferentes: as fiadas não casam",
    direcao: "terceira parede no mesmo encontro",
    prumo: "junta em cima de junta"
  };

  /* a maior largura que deixa pelo menos 5 mm de massa de cada lado do bloco */
  function largura(l) { var o = LARGURAS[0]; LARGURAS.forEach(function (q) { if (q.l <= l - 0.01 + 1e-9) o = q; }); return o; }

  function membros(li) { return [li.w ? { w: li.w, corpo: true } : null, li.a ? { w: li.a.w, r: li.a } : null, li.b ? { w: li.b.w, r: li.b } : null].filter(Boolean); }

  /* Marca nos nós do paginador (AlvPaginador.nos) os que não amarram por bloco.
     info(id) → { est: parede estrutural?, a: altura da peça (m), y0, H: pé e altura da parede }. Sem nenhuma estrutural, nada muda.
     nó.tela = { motivo, dom } : dom = a linha que passa inteira; as outras chegam na face dela. nó.telaExtra = as linhas a mais. */
  function marcar(ns, info) {
    arr(ns).forEach(function (n) {
      var L2 = n.linhas.slice(0, 2), ms = []; L2.forEach(function (li, i) { membros(li).forEach(function (m) { m.i = i; m.f = info(m.w.id) || {}; ms.push(m); }); });
      var est = ms.filter(function (m) { return m.f.est; }).length; if (!est) return;
      var misto = est < ms.length, alt = !misto && ms.some(function (m) { return Math.abs(num(m.f.a, 0) - num(ms[0].f.a, 0)) > 0.002; });
      if (misto || alt) {
        var dom = 0;
        if (n.tipo !== "C") {
          var nota = function (li) { var m = membros(li), e = m.filter(function (q) { return (info(q.w.id) || {}).est; }).length; return (li.tipo === "corpo" ? 4 : 0) + (e === m.length ? 2 : e ? 1 : 0) + (li.tipo === "par" ? 0.5 : 0); };
          dom = nota(n.linhas[1]) > nota(n.linhas[0]) ? 1 : 0;
        }
        n.tela = { motivo: misto ? "vedacao" : "altura", dom: dom };
      }
      if (n.linhas.length > 2) n.telaExtra = "direcao";
    });
    return ns;
  }

  /* A tela de um encontro na entrada da parede que chega. s = eixo do encontro, medido do começo da parede; sent = para onde ela segue
     (+1/−1); meia = meia largura da outra parede. emLinha: continuação, metade para cada lado. */
  function noEncontro(o) {
    var face = o.s + o.sent * o.meia, lg = largura(Math.min(num(o.l, 0.14), num(o.l2, 0.14)));
    var a = o.emLinha ? o.s - DENTRO : face - o.sent * FORA, b = o.emLinha ? o.s + DENTRO : face + o.sent * DENTRO;
    return { motivo: o.motivo, x0: r4(Math.min(a, b)), x1: r4(Math.max(a, b)), face: r4(o.emLinha ? o.s : face), sent: o.sent, larg: lg.l, cod: o.emLinha ? ROLO.cod : lg.cod, rolo: !!o.emLinha, dobra: !o.emLinha && !!o.dobra, com: o.com, ate: o.ate == null ? null : o.ate, desde: o.desde == null ? 0 : o.desde, semY: arr(o.semY) };
  }

  /* As telas de uma parede já paginada: uma por junta, a partir da terceira, junta sim, junta não.
     p = { L, H, junta, l, fiadas, telas (as dos encontros), vaos, juntasPrumo: [{ fiada, x }] } */
  function daParede(p) {
    var out = [], fs = arr(p.fiadas), j = num(p.junta, 0.01), L = num(p.L, 0);
    function vao(x0, x1, y) { return arr(p.vaos).some(function (v) { return y > num(v.y0, 0) - 0.005 && y < num(v.y1, 0) + 0.005 && Math.min(x1, num(v.x1, 0)) - Math.max(x0, num(v.x0, 0)) > 0.02; }); }
    arr(p.telas).forEach(function (t) {
      var ini = t.rolo ? t.x0 : (t.sent > 0 ? t.face : Math.max(0, t.x0)), fim = t.rolo ? t.x1 : (t.sent > 0 ? Math.min(L, t.x1) : t.face);
      for (var k = 1; k < fs.length - 1; k += 2) {   /* a junta em cima da 2ª, 4ª, 6ª fiada = 3ª, 5ª, 7ª junta; em cima da última é a cinta ou o aperto */
        var y = fs[k].y + fs[k].a + j / 2; if (y < t.desde + 0.02 || (t.ate != null && y > t.ate - 0.05) || vao(ini, fim, y) || arr(t.semY).some(function (v) { return y > v.y0 - 0.005 && y < v.y1 + 0.005; })) continue;
        out.push({ motivo: t.motivo, x0: t.x0, x1: t.x1, y: r4(y), junta: k + 2, larg: t.larg, cod: t.cod, rolo: t.rolo, dobra: t.dobra, face: t.face, sent: t.sent, com: t.com });
      }
    });
    /* junta a prumo: as fiadas seguidas com a junta no mesmo lugar */
    var col = [];
    arr(p.juntasPrumo).slice().sort(function (a, b) { return a.fiada - b.fiada; }).forEach(function (q) {
      var c = col.filter(function (o) { return Math.abs(o.x - q.x) < 0.02 && q.fiada - o.f[o.f.length - 1] === 1; })[0]; if (c) c.f.push(q.fiada); else col.push({ x: q.x, f: [q.fiada] });
    });
    var lg = largura(num(p.l, 0.14)), rol = lg.l;
    col.forEach(function (c) {
      for (var i = 0; i < c.f.length; i += 2) { var f = fs[c.f[i] - 1]; if (!f) continue; var y = f.y - j / 2; if (vao(c.x - 0.02, c.x + 0.02, y)) continue;
        out.push({ motivo: "prumo", x0: r4(Math.max(0, c.x - DENTRO)), x1: r4(Math.min(L, c.x + DENTRO)), y: r4(y), junta: c.f[i], larg: rol, cod: ROLO.cod, rolo: true, dobra: false, face: r4(c.x), sent: 1, com: null }); }
    });
    return out;
  }

  /* resumo para quadro, aviso e orçamento: [{ cod, rolo, larg, comp, n, m, m2 }] */
  function resumo(telas) {
    var m = {}, o = [];
    arr(telas).forEach(function (t) { var c = t.rolo ? 2 * DENTRO : DENTRO + FORA, k = t.cod + "|" + t.larg; if (!m[k]) { m[k] = { cod: t.cod, rolo: t.rolo, larg: t.larg, comp: c, n: 0, m: 0, m2: 0 }; o.push(m[k]); } m[k].n++; m[k].m = r4(m[k].m + c); m[k].m2 = r4(m[k].m2 + c * t.larg); });
    return o.sort(function (a, b) { return a.larg - b.larg || (a.rolo ? 1 : -1); });
  }
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }
  function nome(r) { return "Tela soldada galvanizada " + cm(r.comp) + " x " + cm(r.larg) + " cm, malha " + (r.rolo ? ROLO.malha : PECA.malha); }

  var AlvTela = { DENTRO: DENTRO, FORA: FORA, LARGURAS: LARGURAS, ROLO: ROLO, PECA: PECA, MOTIVO: MOTIVO, largura: largura, marcar: marcar, noEncontro: noEncontro, daParede: daParede, resumo: resumo, nome: nome };
  global.AlvTela = AlvTela;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvTela;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
