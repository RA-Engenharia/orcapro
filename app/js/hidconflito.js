/* =====================================================================
 * hidconflito.js — AVISO DE CONFLITO ENQUANTO SE DESENHA O TUBO (motor puro, ES5, Node-testável; 01/12/2026, noite do fluxo à mão, frente F6). Global: HidConflito.
 *
 * POR QUE. O Verificar sistemas só acusa o pilar, a viga ou a louça DEPOIS do tubo desenhado. Quem desenha à mão quer saber NA HORA: a prévia do trecho
 * em curso fica vermelha e diz o conflito (a ideia dos plugins de compatibilização ao vivo). NÃO bloqueia o clique — quem desenha decide; só avisa.
 *
 * COMO. Reusa o auditor de projetista (HidCriterios.auditar) para UM trecho só — as mesmas regras do Verificar sistemas, a mesma geometria, a mesma
 * folga de pilar e a mesma zona de viga — e filtra as regras que importam ao vivo (estrutura.pilar, estrutura.viga, interferencia.louca). Mais a conta
 * do esgoto (sobe contra o escoamento / abaixo da declividade mínima do DN). Custo baixo: o CONTEXTO (obstáculos da vista: pilares, vigas e volumes
 * das louças) é montado UMA vez e guardado; a cada movimento só roda o trecho em curso.
 *
 *   contexto(estado, avaliarFam, o)   { E } com os obstáculos (o.obstaculos / o.aparelhos substituem a leitura do estado — usado nos testes); leitura LEVE do estado
 *   contextoGuardado(edit, avaliarFam) o mesmo, guardado até a edição mudar (edit = { estado, ops }); stats.montagens conta as montagens
 *   trecho(ctx, t)                    [{ tipo: "pilar"|"viga"|"louca", obstaculo, texto }] do trecho t = { sistema, dn, material, p1, p2 }
 *   sentido(t, o)                     [{ tipo: "sobe"|"declividade", texto }] — só sistema de gravidade; o.sobe = o traço vai de jusante para montante
 *   avaliar(ctx, t, o)                { conflitos, texto, tipos } — os dois juntos
 *   entreTubos(estado, o)             (26/12/2026) os pares de tubos NÃO LIGADOS que se atravessam no modelo: [{ a, b, folga, x, y, z }] — o.novos = só os
 *                                     pares com tubo do lote novo. É a conferência do fim do traçado automático (js/hidtracoinv.js, I7)
 *
 * Nenhum valor de norma aqui: a folga, a zona de furo e a declividade mínima vêm do HidCriterios e do biminst/HidNormas.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HC() { return dep("HidCriterios", "./hidcriterios.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function pct(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }   // hid:ok % com 2 casas
  function cm(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa
  function hz(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }

  var REGRAS = { "estrutura.pilar": "pilar", "estrutura.viga": "viga", "interferencia.louca": "louca" };
  var ID_TRACO = "__traco";

  /* o contexto: tudo o que NÃO muda enquanto o tubo é desenhado. o.obstaculos = { pilares, vigas, familias } (o formato do HidRota.obstaculosDoBim) */
  function contexto(estado, avaliarFam, o) {
    o = o || {}; var H = HC(); if (!H || !H.auditar) return null;
    var E = null;
    if (o.obstaculos) E = { obstaculos: o.obstaculos, aparelhos: arr(o.aparelhos), caixas: [], pecas: [], ambientes: [], parametros: o.parametros || {} };
    else if (H.doEstado) {
      try { E = H.doEstado(estado, avaliarFam, { parametros: o.parametros || {}, leve: true }); } catch (e) { E = null; }
    }
    if (!E) return null;
    var O = E.obstaculos || {};
    /* só o que as regras ao vivo leem: pilar, viga e volume de louça. O resto (parede, abertura, laje, divisa…) não roda — o custo é de UM trecho */
    var reduzido = { pilares: arr(O.pilares), vigas: arr(O.vigas), familias: arr(O.familias) };
    return { E: { trechos: [], obstaculos: reduzido, aparelhos: arr(E.aparelhos), caixas: [], pecas: [], ambientes: [], parametros: E.parametros || {}, piso: E.piso },
      n: { pilares: reduzido.pilares.length, vigas: reduzido.vigas.length, familias: reduzido.familias.length } };
  }

  /* O CONTEXTO GUARDADO, invalidado pela VERSÃO da edição (sem relógio): a chave é o estado do editor (um objeto novo a cada refazer do modelo), o tamanho da
     lista de ops e a última op (desfazer/refazer/lote novo mudam um dos três). Sem edição, 100 movimentos do mouse montam o contexto UMA vez; mover um pilar
     (ou qualquer edição) invalida na hora e a próxima leitura monta de novo. `montagens` conta as montagens (a prova do teste). */
  var guardado = null, stats = { montagens: 0 };
  function chaveDe(edit) { var ops = edit && Array.isArray(edit.ops) ? edit.ops : [], n = ops.length; return { est: edit ? edit.estado : null, n: n, ult: n ? ops[n - 1] : null }; }
  function mesmaChave(a, b) { return !!(a && b && a.est === b.est && a.n === b.n && a.ult === b.ult); }
  function contextoGuardado(edit, avaliarFam, o) {
    var k = chaveDe(edit); if (!k.est) return null;
    if (guardado && mesmaChave(guardado.chave, k)) return guardado.cx;
    var cx = null; try { cx = contexto(k.est, avaliarFam, o); } catch (e) { cx = null; }
    stats.montagens++; guardado = { chave: k, cx: cx }; return cx;
  }
  function esquecerContexto() { guardado = null; }

  function nomeObstaculo(ctx, tipo, id) {
    if (tipo !== "louca") return String(id);
    var f = arr(ctx.E.obstaculos.familias).filter(function (v) { return String(v.id) === String(id); })[0];
    return String(id) + (f && f.famId ? " (" + f.famId + ")" : "");
  }

  /* os conflitos de um trecho com a estrutura e as louças */
  function trecho(ctx, t) {
    if (!ctx || !ctx.E || !t || !t.p1 || !t.p2) return [];
    if (!(ctx.n.pilares || ctx.n.vigas || ctx.n.familias)) return [];
    var H = HC(); if (!H) return [];
    var E = {}; Object.keys(ctx.E).forEach(function (k) { E[k] = ctx.E[k]; });
    E.trechos = [{ id: ID_TRACO, sistema: t.sistema, dn: t.dn, material: t.material, p1: t.p1, p2: t.p2 }];
    var out = [];
    try {
      arr((H.auditar(E) || {}).apontamentos).forEach(function (a) {
        var tipo = REGRAS[a.regra]; if (!tipo) return;
        var nome = nomeObstaculo(ctx, tipo, a.obstaculo);
        var texto = tipo === "pilar" ? "atravessa o pilar " + nome + " (ou passa colado nele)" : (tipo === "viga" ? "fura a viga " + nome + " (furo em viga é do estrutural)" : "passa por dentro da louça/equipamento " + nome);
        out.push({ tipo: tipo, obstaculo: a.obstaculo, texto: texto, regra: a.regra, ponto: a.ponto });
      });
    } catch (e) { return []; }
    return out;
  }

  /* o esgoto/pluvial: sobe contra o escoamento ou fica abaixo da declividade mínima do DN. t = { sistema, dn, p1, p2 }; o.sobe: o traço vai de jusante
     para montante (o escoamento é de p2 para p1) */
  function sentido(t, o) {
    o = o || {}; var B = BI(); if (!B || !t || !t.p1 || !t.p2) return [];
    var S = B.SISTEMAS[t.sistema]; if (!S || !S.gravidade) return [];
    var Lh = hz(t.p1, t.p2); if (!(Lh > 0.0005)) {   // hid:ok meio milímetro: tubo vertical em planta
      var dyV = t.p2.y - t.p1.y, subV = o.sobe ? dyV < -1e-6 : dyV > 1e-6;   // hid:ok micrômetro
      return subV ? [{ tipo: "sobe", texto: "o " + S.nome.toLowerCase() + " SOBE contra o escoamento (" + cm(Math.abs(dyV)) + " cm)" }] : [];
    }
    var yMont = o.sobe ? t.p2.y : t.p1.y, yJus = o.sobe ? t.p1.y : t.p2.y, queda = yMont - yJus;
    if (queda < -1e-6) return [{ tipo: "sobe", texto: "o " + S.nome.toLowerCase() + " SOBE contra o escoamento (" + cm(-queda) + " cm em " + cm(Lh) + " cm): tem de descer no sentido da saída" }];   // hid:ok micrômetro
    var incl = queda / Lh * 100;   // hid:ok fração → %
    if (B.abaixoDaMinima && B.abaixoDaMinima(t.sistema, num(t.dn, 100), incl)) {
      var im = B.declMinDn ? B.declMinDn(t.sistema, num(t.dn, 100)) : B.inclinacaoMinima(t.sistema, num(t.dn, 100));
      return [{ tipo: "declividade", texto: "a declividade fica em " + pct(incl) + " %, abaixo da mínima de " + pct(im) + " % do DN " + num(t.dn, 100) }];
    }
    return [];
  }

  /* os dois juntos, com o texto da prévia: "⚠ atravessa o pilar P1; passa por dentro da louça L2" */
  function avaliar(ctx, t, o) {
    var conflitos = sentido(t, o).concat(ctx ? trecho(ctx, t) : []), tipos = {};
    conflitos.forEach(function (c) { tipos[c.tipo] = true; });
    return { conflitos: conflitos, tipos: Object.keys(tipos), texto: conflitos.length ? "⚠ " + conflitos.map(function (c) { return c.texto; }).join("; ") : "" };
  }

  /* TUBO QUE ATRAVESSA TUBO (26/12/2026). POR QUE: cada etapa do Traçar desvia do que existe quando ELA roda; o que vem depois (DN aumentado pelo cálculo, ajuste de
     encaixe, ventilador primário, rede externa) podia terminar em cima de um tubo já posto e o cartão dizia "Pronto". Aqui o resultado inteiro é medido: a
     distância entre os eixos menos os dois raios < 0 = um tubo dentro do outro. ⚠ Tubos LIGADOS não contam: pela ponta, pela ponta no meio do outro (tê) ou
     por um toco dentro do corpo da mesma conexão (até 2 × a soma dos raios — a régua do auditor do projeto, tools/hid-auditar-projeto.js zonaConexao). */
  var ZONA_CONEXAO = 2, ENCOSTO = 0.001, CORPO_PECA = 0.45;   // hid:ok geometria: o corpo da conexão em soma de raios; 1 mm de arredondamento; 45 cm = dentro da caixa de 0,60 m em que os dois chegam
  function seg3(p1, q1, p2, q2) { var H = dep("HidCriterios", "./hidcriterios.js"); return H._int.segSeg3(p1, q1, p2, q2); }
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function ligaveis(a, b) { return a.sistema === b.sistema || (/^(esgoto|ventilacao)$/.test(a.sistema) && /^(esgoto|ventilacao)$/.test(b.sistema)); }
  function entreTubos(estado, o) {
    o = o || {}; var B = BI(), H = HC(), out = []; if (!B || !H || !H._int || !H._int.segSeg3) return null;
    var TOL = num(B.TOL, 0.02), T = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t && t.p1 && t.p2 && num(t.dn, 0) > 0 && !/^ele/.test(String(t.sistema)); });   // hid:ok tolerância de nó de reserva
    var S = T.map(function (t) { var r = num(t.dn, 0) / 2000; return { t: t, r: r, x0: Math.min(t.p1.x, t.p2.x) - r, x1: Math.max(t.p1.x, t.p2.x) + r, y0: Math.min(t.p1.y, t.p2.y) - r, y1: Math.max(t.p1.y, t.p2.y) + r, z0: Math.min(t.p1.z, t.p2.z) - r, z1: Math.max(t.p1.z, t.p2.z) + r, viz: null }; });   // hid:ok DN mm → raio m
    function ehNovo(id) { id = String(id); return !o.novos || !!o.novos[id] || !!o.novos[id.replace(/(#\d+|b)$/, "")]; }
    S.sort(function (a, b) { return a.x0 - b.x0; });
    /* os dois tubos que chegam na MESMA caixa (inspeção, sifonada, areia, ralo) se encontram dentro dela: não é choque. Sem avaliarFam, só as peças do modelo */
    var naPeca = {}, R = null; try { R = o.rede || (B.rede ? B.rede(estado, o.avaliarFam) : null); } catch (eR) { R = null; }
    arr(R && R.ligacoes).forEach(function (l) { if (l && l.trecho != null && (l.tipo === "peca" || l.famInst != null)) (naPeca[String(l.trecho)] = naPeca[String(l.trecho)] || []).push({ k: String(l.famInst != null ? l.famInst : l.alvo), x: l.x, y: l.y, z: l.z }); });
    function mesmaPeca(a, b, q) { return arr(naPeca[String(a.t.id)]).some(function (u) { return arr(naPeca[String(b.t.id)]).some(function (v) { return u.k === v.k && d3(u, q) <= CORPO_PECA && d3(v, q) <= CORPO_PECA; }); }); }
    function ponto(a, b) { var m = null, md = Infinity; [a.p1, a.p2].forEach(function (p) { var d = seg3(p, p, b.p1, b.p2); if (d < md) { md = d; m = p; } }); [b.p1, b.p2].forEach(function (p) { var d = seg3(p, p, a.p1, a.p2); if (d < md) { md = d; m = p; } }); return md <= TOL ? m : null; }
    function perto(s) { return S.filter(function (q) { return q !== s && q.x0 <= s.x1 + TOL && q.x1 >= s.x0 - TOL && q.y0 <= s.y1 + TOL && q.y1 >= s.y0 - TOL && q.z0 <= s.z1 + TOL && q.z1 >= s.z0 - TOL; }); }
    function vizinhos(s) { if (!s.viz) { s.viz = []; perto(s).forEach(function (q) { if (!ligaveis(s.t, q.t)) return; var p = ponto(s.t, q.t); if (p) s.viz.push({ s: q, p: p }); }); } return s.viz; }
    function ligados(a, b) {   /* caminho de a até b passando só por toco dentro do corpo da conexão */
      var vis = [a], fila = vizinhos(a).map(function (e) { return { s: e.s, p: e.p, d: 0 }; }), lim = ZONA_CONEXAO * (a.r + b.r) + ENCOSTO;
      while (fila.length) { var q = fila.shift(); if (q.s === b) return true; if (vis.indexOf(q.s) >= 0) continue; vis.push(q.s); vizinhos(q.s).forEach(function (e) { var d = q.d + d3(q.p, e.p); if (d <= lim) fila.push({ s: e.s, p: e.p, d: d }); }); }
      return false;
    }
    S.forEach(function (a, i) {
      for (var j = i + 1; j < S.length && S[j].x0 <= a.x1; j++) {
        var b = S[j]; if (b.y0 > a.y1 || b.y1 < a.y0 || b.z0 > a.z1 || b.z1 < a.z0) continue;
        if (!ehNovo(a.t.id) && !ehNovo(b.t.id)) continue;
        var f = seg3(a.t.p1, a.t.p2, b.t.p1, b.t.p2) - a.r - b.r; if (f >= -ENCOSTO || ligados(a, b)) continue;
        /* o ponto do choque: o do tubo novo mais perto do outro (passo de 1/40 do trecho: é para mostrar no 3D, não para calcular) */
        var nv = ehNovo(a.t.id) ? a : b, ou = nv === a ? b : a, best = null, bd = Infinity;
        for (var k = 0; k <= 40; k++) { var s = k / 40, p = { x: nv.t.p1.x + (nv.t.p2.x - nv.t.p1.x) * s, y: nv.t.p1.y + (nv.t.p2.y - nv.t.p1.y) * s, z: nv.t.p1.z + (nv.t.p2.z - nv.t.p1.z) * s }, d = seg3(p, p, ou.t.p1, ou.t.p2); if (d < bd) { bd = d; best = p; } }   // hid:ok amostras do trecho
        if (mesmaPeca(a, b, best)) continue;
        out.push({ a: nv.t, b: ou.t, folga: f, x: best.x, y: best.y, z: best.z });
      }
    });
    return out;
  }

  var HidConflito = { VERSAO: 3, entreTubos: entreTubos, contexto: contexto, contextoGuardado: contextoGuardado, esquecerContexto: esquecerContexto, stats: stats, trecho: trecho, sentido: sentido, avaliar: avaliar, REGRAS: REGRAS };   // hid:ok número da versão do módulo
  global.HidConflito = HidConflito;
  if (typeof module !== "undefined" && module.exports) module.exports = HidConflito;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
