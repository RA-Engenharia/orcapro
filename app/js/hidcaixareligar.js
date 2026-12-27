/* =====================================================================
 * hidcaixareligar.js — RELIGAR A CAIXA D'ÁGUA DO PROJETO ANTIGO (26/12/2026) — motor puro, js/HidCaixaReligar.
 *
 * O DEFEITO. Em 11/12/2026 a saída da caixa d'água passou da borda (raio + 2,6 cm) para a ponta do toco desenhado (raio + 19 cm). O projeto salvo antes disso
 * abre com o barrilete no lugar antigo e o ponto da caixa no novo: "ponta solta do trecho bar-caixa1-saida-1", a 16 cm, dentro da caixa. O extravasor e a
 * limpeza ficaram do lado errado porque a caixa antiga não guardava onde estava cada furo (parâmetros Ang_ e Y_, de 27/10/2026).
 *
 * O QUE FAZ. Só PROPÕE: a tela mostra a prévia, Enter grava num lote e um Ctrl+Z desfaz. ⚠ Nunca roda sozinho — o desenho salvo é da pessoa.
 *  - SAÍDA (e entrada): a ponta vai até o ponto novo e a parte do barrilete presa a ela anda junto, na mesma direção e distância; o tubo que corre nessa direção
 *    só encurta ou estica. Nenhum DN muda e nada é apagado (a peça embutida no tubo — registro — é regravada no lugar novo).
 *  - EXTRAVASOR e LIMPEZA: na caixa antiga o tubo fica onde está; quem se ajusta é o FURO da caixa (Ad_/Ang_/Y_ da instância), que é o que o Traçar grava hoje.
 *    Na caixa que já guarda o furo (foi ela que mudou de lugar) é o tubo que vai atrás, como na saída.
 *  - O que não dá para andar (tubo inclinado em planta, preso noutro aparelho, sem comprimento, bateria noutro tubo) volta em `restam`, com o motivo.
 *
 * API
 *   analisar({ estado, avaliarFam })             [{ caixa, saidas: [{ porta, trecho, ponta, de, para, dist }], furos: [{ porta, trecho, de }] }] — só caixa com algo fora
 *   propor({ estado, avaliarFam, ops }, caixaId) { ok, ops, texto, textos, mudados, apagados, restam: [{ porta, motivo }], motivo }
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok 4 casas do biminst
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa no texto
  var EPS = 1e-6;   // hid:ok
  var GEO = {
    alcance: 0.35,      // hid:ok m: até onde a ponta de um tubo desenhado à mão conta como a desta porta (o ponto andou 16,4 cm)
    alcanceMarca: 2,    // hid:ok m: o tubo com a marca da porta (barParte) conta até o outro lado da caixa
    tuboMin: 0.05,      // hid:ok m: o tubo que encurta fica com pelo menos isto (entre as duas conexões)
    reto: 0.98,         // hid:ok cosseno: o tubo corre na direção do movimento (aceita o caimento do barrilete)
    cruzado: 0.1,       // hid:ok cosseno: o tubo é perpendicular ao movimento
    furoAltura: 0.01,   // hid:ok m: até aqui o furo da caixa pode acompanhar o tubo sem mudar de altura
    furoFora: 0.05      // hid:ok m: a ponta do extravasor/limpeza está na face da caixa (mais ou menos isto)
  };
  var FAMILIA = /^(ra-caixa-dagua|hid-caixa-dagua|hid-reservatorio-tanque|hid-cisterna)$/;
  /* porta da família → a parte do barrilete (js/hidbarrilete.js barParte) e o trecho do id */
  var PORTAS = { saida: { parte: "saida", nome: "saída" }, entrada: { parte: "alimentacao", nome: "entrada" }, extravasor: { parte: "extravasor", nome: "extravasor", furo: true }, limpeza: { parte: "limpeza", nome: "limpeza", furo: true } };

  function trechosDe(est) { return arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.p1 && t.p2; }); }
  function achatar(ops) { var out = []; (function v(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") v(o.ops); else out.push(o); }); })(ops); return out; }

  /* as bocas das peças em linha (registro, união): a ponta do tubo que encosta numa delas é da peça, não da caixa */
  function bocas(est, avaliarFam) { var R = null; try { R = BI().rede(est, avaliarFam); } catch (e) { R = null; } return arr(R && R.acessorios).reduce(function (L, a) { return L.concat(arr(a.conectores)); }, []); }

  function analisar(e) {
    var B = BI(), est = e && e.estado, out = []; if (!B || !est) return out;
    var TOL = num(B.TOL, 0.02), T = trechosDe(est).filter(function (t) { return t.sistema === "agua_fria"; });   // hid:ok tolerância de nó de reserva
    if (!T.length) return out;
    var cons = B.conectoresDoEstado(est, e.avaliarFam).concat(bocas(est, e.avaliarFam));
    arr(est.familias).forEach(function (f) {
      if (!f || !FAMILIA.test(String(f.famId))) return;
      var id = String(f.id), R = { caixa: id, saidas: [], furos: [] }, meus = cons.filter(function (k) { return String(k.famInst) === id; });
      var S = meus.filter(function (k) { return B.cidDoPonto(k.id) === "saida"; })[0], raioS = S ? Math.hypot(S.x - num(f.x, 0), S.z - num(f.z, 0)) : 0;
      Object.keys(PORTAS).forEach(function (porta) {
        var C = meus.filter(function (k) { return B.cidDoPonto(k.id) === porta; })[0], P = PORTAS[porta]; if (!C) return;
        var pre = "bar-" + id + "-" + P.parte + "-", melhor = null;
        /* já tem tubo no ponto. ⚠ A ponta conta para a peça MAIS PERTO dela: no projeto antigo a boca do registro ficou a 1,6 cm do ponto novo da caixa e, só pela tolerância, a caixa parecia ligada */
        if (T.some(function (t) { return ["p1", "p2"].some(function (q) { var d = d3(t[q], C); return d <= TOL && !cons.some(function (k) { return k !== C && d3(k, t[q]) < d - EPS; }); }); })) return;
        T.forEach(function (t) {
          var marcado = String(t.id).indexOf(pre) === 0;
          ["p1", "p2"].forEach(function (q) {
            var p = t[q], d = d3(p, C); if (d > (marcado ? GEO.alcanceMarca : GEO.alcance)) return;
            /* desenhado à mão: só a ponta que entrou no corpo da caixa (ou na faixa entre a borda e o ponto novo) */
            if (!marcado && (P.furo || Math.hypot(p.x - num(f.x, 0), p.z - num(f.z, 0)) > raioS + TOL || Math.abs(p.y - C.y) > TOL)) return;
            if (T.some(function (u) { return u !== t && (d3(u.p1, p) <= TOL || d3(u.p2, p) <= TOL); })) return;   /* emendada noutro tubo: não é a ponta */
            if (cons.some(function (k) { return d3(k, p) <= TOL; })) return;   /* já é o ponto de outra peça (registro, aparelho) */
            var dA = Math.hypot(p.x - num(f.x, 0), p.z - num(f.z, 0)), dB = Math.hypot(t[q === "p1" ? "p2" : "p1"].x - num(f.x, 0), t[q === "p1" ? "p2" : "p1"].z - num(f.z, 0));
            if (P.furo && dA > dB + EPS) return;   /* a ponta de fora do extravasor/limpeza é a saída livre, não o furo */
            if (!melhor || d < melhor.dist) melhor = { porta: porta, trecho: String(t.id), ponta: q, de: { x: p.x, y: p.y, z: p.z }, para: { x: C.x, y: C.y, z: C.z }, dist: d };
          });
        });
        if (melhor) (P.furo ? R.furos : R.saidas).push(melhor);
      });
      if (R.saidas.length || R.furos.length) out.push(R);
    });
    return out;
  }

  /* a parte da rede presa à ponta N anda o vetor `V`. `T` = { id: { p1, p2 } } (cópia; é alterada). Devolve { ok, motivo, mudou, pecas } */
  function andar(T, ordem, N, V, lig, TOL, descidaLivre) {
    var D = Math.sqrt(V.x * V.x + V.y * V.y + V.z * V.z), mexe = {}, vistoT = {}, pecas = {}, fila = [], motivo = null;
    function chave(id, q) { return id + "|" + q; }
    function pontasEm(p) { var L = []; ordem.forEach(function (id) { ["p1", "p2"].forEach(function (q) { if (d3(T[id][q], p) <= TOL) L.push({ id: id, q: q }); }); }); return L; }
    function outra(q) { return q === "p1" ? "p2" : "p1"; }
    function ao(t) { var L = d3(t.p1, t.p2); return L > EPS ? Math.abs((t.p2.x - t.p1.x) * V.x + (t.p2.y - t.p1.y) * V.y + (t.p2.z - t.p1.z) * V.z) / (L * D) : 0; }   /* cosseno entre o tubo e o movimento */
    function por(id, q, cabeca) { var k = chave(id, q); if (mexe[k]) return; mexe[k] = 1; fila.push({ id: id, q: q, cabeca: cabeca }); }
    pontasEm(N).forEach(function (a) { por(a.id, a.q, true); });
    while (fila.length && !motivo) {
      var a = fila.shift(), t = T[a.id], p = t[a.q];
      /* tudo que está neste nó anda junto */
      var junto = pontasEm(p); junto.forEach(function (b) { por(b.id, b.q, a.cabeca && junto.length <= 2); });
      arr(lig[chave(a.id, a.q)]).forEach(function (l) {
        if (l.preso) { motivo = "o tubo " + a.id + " está preso em " + l.peca; return; }
        pecas[l.peca] = 1; l.outras.forEach(function (b) { por(b.id, b.q, a.cabeca); });
      });
      if (motivo || vistoT[a.id]) continue; vistoT[a.id] = 1;
      var L = d3(t.p1, t.p2); if (!(L > EPS)) { por(a.id, outra(a.q), a.cabeca); continue; }
      var c = ao(t), temTe = ordem.some(function (id) { return id !== a.id && ["p1", "p2"].some(function (q) { return noMeio(T[id][q], t, TOL); }); });
      if (c >= GEO.reto && !a.cabeca) {
        if (temTe) { motivo = "há um tê no meio do tubo " + a.id; continue; }
        /* a descida livre do extravasor/limpeza (15 cm) não tem o que encurtar: a ponta de baixo não prende em nada e anda junto */
        var oq = outra(a.q), dm = (t[a.q].x - t[oq].x) * V.x + (t[a.q].y - t[oq].y) * V.y + (t[a.q].z - t[oq].z) * V.z;
        if (descidaLivre && dm < 0 && L - D < GEO.tuboMin && pontasEm(t[oq]).length === 1 && !arr(lig[chave(a.id, oq)]).length) por(a.id, oq, false);
        continue;   /* corre na direção do movimento: só encurta ou estica */
      }
      if (c > GEO.cruzado && c < GEO.reto) { motivo = "o tubo " + a.id + " está em ângulo com a saída da caixa"; continue; }
      por(a.id, outra(a.q), a.cabeca && c >= GEO.reto);
      if (temTe) ordem.forEach(function (id) { if (id !== a.id) ["p1", "p2"].forEach(function (q) { if (noMeio(T[id][q], t, TOL)) por(id, q, false); }); });
    }
    if (motivo) return { ok: false, motivo: motivo };
    /* a ponta que anda e estava NO MEIO de um tubo parado (tê) só pode andar ao longo dele */
    var ruim = null;
    Object.keys(mexe).forEach(function (k) {
      var i = k.lastIndexOf("|"), id = k.slice(0, i), q = k.slice(i + 1), p = T[id][q];
      ordem.forEach(function (o) { if (ruim || o === id || mexe[chave(o, "p1")] || mexe[chave(o, "p2")]) return; if (noMeio(p, T[o], TOL)) { if (ao(T[o]) < GEO.reto) ruim = "o tubo " + id + " nasce num tê do tubo " + o + ", que não anda"; } });
    });
    if (ruim) return { ok: false, motivo: ruim };
    var mudou = {};
    Object.keys(mexe).forEach(function (k) { var i = k.lastIndexOf("|"), id = k.slice(0, i), q = k.slice(i + 1); if (!mudou[id]) mudou[id] = { p1: T[id].p1, p2: T[id].p2 }; T[id][q] = { x: r4(T[id][q].x + V.x), y: r4(T[id][q].y + V.y), z: r4(T[id][q].z + V.z) }; });
    var curto = null;
    Object.keys(mudou).forEach(function (id) {
      var A = mudou[id], a0 = d3(A.p1, A.p2), t2 = T[id], b0 = d3(t2.p1, t2.p2), dot = (A.p2.x - A.p1.x) * (t2.p2.x - t2.p1.x) + (A.p2.y - A.p1.y) * (t2.p2.y - t2.p1.y) + (A.p2.z - A.p1.z) * (t2.p2.z - t2.p1.z);
      if (b0 < a0 - EPS && (dot <= 0 || b0 < GEO.tuboMin)) curto = "o tubo " + id + " não tem comprimento para encurtar " + cm(D) + " cm";
    });
    return curto ? { ok: false, motivo: curto } : { ok: true, mudou: Object.keys(mudou), pecas: Object.keys(pecas) };
  }
  function noMeio(p, t, TOL) {
    var vx = t.p2.x - t.p1.x, vy = t.p2.y - t.p1.y, vz = t.p2.z - t.p1.z, L2 = vx * vx + vy * vy + vz * vz; if (!(L2 > EPS)) return false;
    var s = ((p.x - t.p1.x) * vx + (p.y - t.p1.y) * vy + (p.z - t.p1.z) * vz) / L2, L = Math.sqrt(L2); if (s * L <= TOL || (1 - s) * L <= TOL) return false;
    return d3(p, { x: t.p1.x + vx * s, y: t.p1.y + vy * s, z: t.p1.z + vz * s }) <= TOL;
  }

  function propor(e, caixaId) {
    var B = BI(), est = e && e.estado, A = analisar(e).filter(function (x) { return x.caixa === String(caixaId); })[0], TOL = num(B && B.TOL, 0.02);   // hid:ok tolerância de nó de reserva
    if (!B || !est) return { ok: false, motivo: "sem o modelo" };
    if (!A) return { ok: false, motivo: "a caixa " + caixaId + " está ligada: nada a consertar" };
    var f = arr(est.familias).filter(function (x) { return String(x.id) === A.caixa; })[0], T = {}, orig = {}, ordem = [], ops = [], textos = [], restam = [], mudados = {}, pecasM = {};
    trechosDe(est).forEach(function (t) { if (t.sistema !== "agua_fria") return; var id = String(t.id); T[id] = { p1: t.p1, p2: t.p2 }; orig[id] = t; ordem.push(id); });
    /* as ligações por peça: a peça em linha (registro) anda junto; o ponto de aparelho ou de outra caixa prende */
    var lig = {}, porPeca = {}, acess = {}; achatar(e.ops).forEach(function (o) { if (o.op === "acessorio") acess[String(o.id)] = o; else if (o.op === "apagar") delete acess[String(o.id)]; });
    var R = null; try { R = B.rede(est, e.avaliarFam); } catch (eR) { R = null; }
    arr(R && R.ligacoes).forEach(function (l) {
      var t = T[String(l.trecho)]; if (!t || l.famInst == null) return;
      if (String(l.famInst) === A.caixa && A.saidas.some(function (s) { return s.porta === B.cidDoPonto(l.alvo); })) return;   /* a ligação que o ponto novo "achou" por estar perto do registro não é ligação */
      var q = d3(t.p1, l) <= d3(t.p2, l) ? "p1" : "p2"; if (d3(t[q], l) > TOL) return;   /* pegou pelo meio do tubo: não prende a ponta */
      (porPeca[String(l.famInst)] = porPeca[String(l.famInst)] || []).push({ id: String(l.trecho), q: q });
    });
    Object.keys(porPeca).forEach(function (p) {
      var L = porPeca[p]; L.forEach(function (a) { (lig[a.id + "|" + a.q] = lig[a.id + "|" + a.q] || []).push({ peca: p, preso: !acess[p], outras: L.filter(function (b) { return b !== a; }) }); });
    });
    /* a peça em linha que o verificador não ligou nas duas bocas (a ponta solta fica dentro da caixa): as bocas pelo lugar dela */
    Object.keys(acess).forEach(function (p) {
      var o = acess[p], m = num(o.comprimento, 0) / 2 + TOL, bocas = []; ordem.forEach(function (id) { if (id !== String(o.trecho) && id !== String(o.novoId)) return; ["p1", "p2"].forEach(function (q) { if (d3(T[id][q], { x: num(o.x, 0), y: num(o.y, 0), z: num(o.z, 0) }) <= m) bocas.push({ id: id, q: q }); }); });
      bocas.forEach(function (a) { var k = a.id + "|" + a.q; lig[k] = arr(lig[k]).filter(function (l) { return l.peca !== p; }); lig[k].push({ peca: p, preso: false, outras: bocas.filter(function (b) { return b !== a; }) }); });
    });

    /* A CAIXA QUE MUDOU DE LUGAR (26/12/2026: a caixa desceu e o barrilete ficou). A caixa que já guarda onde está o furo (Y_ na instância) não é a
       antiga: quem saiu do lugar foi ela, e o tubo é que vai atrás. ⚠ Levar o furo até o tubo deixava a limpeza 15 cm acima do fundo (a caixa não esvazia) e o
       extravasor acima da entrada. O furo só acompanha o tubo quando a altura dele não muda. */
    var peloTubo = [], peloFuro = [];
    A.furos.forEach(function (s) { (f && f.inst && f.inst["Y_" + s.porta] != null ? peloTubo : peloFuro).push(s); });

    /* 1) SAÍDA e ENTRADA (e o furo de lugar guardado): a ponta e o que está preso a ela andam */
    A.saidas.concat(peloTubo).forEach(function (s) {
      var foto = {}; ordem.forEach(function (id) { foto[id] = { p1: T[id].p1, p2: T[id].p2 }; });
      function voltar() { ordem.forEach(function (id) { T[id] = foto[id]; }); }
      function tentar(passos) {
        var o = { ruim: null, mud: {}, pcs: {} }, N = { x: s.de.x, y: s.de.y, z: s.de.z };
        passos.forEach(function (V) {
          if (o.ruim) return; var r = andar(T, ordem, N, V, lig, TOL, !!PORTAS[s.porta].furo); if (!r.ok) { o.ruim = r.motivo; return; }
          N = { x: N.x + V.x, y: N.y + V.y, z: N.z + V.z }; r.mudou.forEach(function (id) { o.mud[id] = 1; }); r.pecas.forEach(function (p) { var q = o.pcs[p] = o.pcs[p] || { x: 0, y: 0, z: 0 }; q.x += V.x; q.y += V.y; q.z += V.z; });
        });
        if (o.ruim) voltar(); return o;
      }
      /* primeiro na direção da saída (vale com a casa girada na planta); não fechou, um eixo de cada vez */
      var dV = { x: s.para.x - s.de.x, y: s.para.y - s.de.y, z: s.para.z - s.de.z }, eixos = ["x", "z", "y"].filter(function (ax) { return Math.abs(dV[ax]) > 1e-4; });   // hid:ok 0,1 mm: nada a mover neste eixo
      var X = tentar([dV]); if (X.ruim && eixos.length > 1) { var X2 = tentar(eixos.map(function (ax) { var v = { x: 0, y: 0, z: 0 }; v[ax] = dV[ax]; return v; })); if (!X2.ruim) X = X2; }
      var ruim = X.ruim, mud = X.mud, pcs = X.pcs;
      /* não pode ficar um tubo dentro do outro */
      if (!ruim) {
        var HCf = dep("HidConflito", "./hidconflito.js");
        if (HCf && HCf.entreTubos) {
          var est2 = { instalacoes: { trechos: arr(est.instalacoes.trechos).map(function (t) { var n = T[String(t.id)]; if (!n || !mud[String(t.id)]) return t; var c = {}; Object.keys(t).forEach(function (k) { c[k] = t[k]; }); c.p1 = n.p1; c.p2 = n.p2; return c; }) } };
          var ch = HCf.entreTubos(est2, { novos: mud, rede: { ligacoes: [] } }) || [], antes = HCf.entreTubos(est, { novos: mud, rede: { ligacoes: [] } }) || [];
          var novo = ch.filter(function (c) { return !antes.some(function (a) { return String(a.a.id) + String(a.b.id) === String(c.a.id) + String(c.b.id); }); })[0];
          if (novo) ruim = "o tubo " + novo.a.id + " entraria no tubo " + novo.b.id;
        }
      }
      if (ruim) { voltar(); if (PORTAS[s.porta].furo && Math.abs(dV.y) <= GEO.furoAltura) { peloFuro.push(s); return; } restam.push({ porta: s.porta, motivo: ruim }); return; }
      Object.keys(mud).forEach(function (id) { mudados[id] = 1; }); Object.keys(pcs).forEach(function (p) { pecasM[p] = pcs[p]; });
      textos.push((s.porta === "extravasor" ? "o " : "a ") + PORTAS[s.porta].nome + " da caixa " + A.caixa + ": a ponta de " + s.trecho + " anda " + cm(s.dist) + " cm até o ponto da caixa, com " + (Object.keys(mud).length - 1) + " tubo(s) preso(s) a ela; nenhum DN muda");
    });
    /* as ops: o tubo com a peça em linha volta inteiro e a peça é regravada nele (é o que o editor sabe refazer) */
    var feito = {};
    function opT(id, p1, p2) {
      var HCr = dep("HidCriterios", "./hidcriterios.js"), HK = HCr && HCr.corrigir, o = HK && HK._int && HK._int.opTrecho ? HK._int.opTrecho(orig[id], p1, p2, { ops: e.ops }) : B.opDoTrecho(orig[id]);
      o.p1 = { x: r4(p1.x), y: r4(p1.y), z: r4(p1.z) }; o.p2 = { x: r4(p2.x), y: r4(p2.y), z: r4(p2.z) }; return o;
    }
    Object.keys(pecasM).forEach(function (p) {
      var a = acess[p], t1 = a && T[String(a.trecho)], t2 = a && T[String(a.novoId)]; if (!a || !t1 || !t2) return;
      var d = pecasM[p], n = {}; Object.keys(a).forEach(function (k) { n[k] = a[k]; }); ["x", "y", "z"].forEach(function (ax) { n[ax] = r4(num(a[ax], 0) + d[ax]); });
      ops.push({ op: "apagar", id: String(a.novoId) }, { op: "apagar", id: String(p) }, opT(String(a.trecho), t1.p1, t2.p2), n); feito[String(a.trecho)] = 1; feito[String(a.novoId)] = 1;
    });
    Object.keys(mudados).forEach(function (id) { if (!feito[id]) ops.push(opT(id, T[id].p1, T[id].p2)); });

    /* 2) EXTRAVASOR e LIMPEZA: o furo da caixa acompanha o tubo */
    var inst = {}, nomes = [];
    if (peloFuro.length && f) {
      var av = null; try { av = e.avaliarFam(f.famId, f.tipoId, f.inst || {}); } catch (eA) { av = null; }
      var V = (av && av.valores) || {}, yB = num(f.inst && f.inst.y != null ? f.inst.y : f.y, 0), rot = num(f.rotY, 0), Rx = Math.max(num(V.Diametro, 0), num(V.Diametro_corpo, 0)) / 2;
      peloFuro.forEach(function (s) {
        var K = s.porta === "extravasor" ? "extravasor" : "limpeza", t = orig[s.trecho], dx = s.de.x - num(f.x, 0), dz = s.de.z - num(f.z, 0), Rt = Math.hypot(dx, dz);
        if (V["Ad_" + K] === undefined) { restam.push({ porta: s.porta, motivo: "esta família de caixa não guarda a posição do furo" }); return; }
        if (!(Rx > 0) || Math.abs(Rt - Rx) > GEO.furoFora + num(t.dn, 0) / 2000) { restam.push({ porta: s.porta, motivo: "a ponta de " + s.trecho + " está a " + cm(Math.abs(Rt - Rx)) + " cm da parede da caixa" }); return; }   // hid:ok DN mm → raio m
        var ang = Math.atan2(-dz, dx) - rot; while (ang > Math.PI) ang -= 2 * Math.PI; while (ang <= -Math.PI) ang += 2 * Math.PI;
        inst["Ad_" + K] = num(t.dn, 0); inst["Ang_" + K] = r4(ang); inst["Y_" + K] = r4(s.de.y - yB); nomes.push(PORTAS[s.porta].nome + " DN " + t.dn);
      });
      if (nomes.length) { ops.push({ op: "instancia", id: A.caixa, inst: inst }); mudados[A.caixa] = 1; textos.push("o furo da caixa " + A.caixa + " passa para onde o tubo já está (" + nomes.join(" e ") + "): nenhum tubo se move"); }
    }
    var apag = ops.filter(function (o) { return o.op === "apagar"; }).map(function (o) { return String(o.id); }), voltam = {}; ops.forEach(function (o) { if (o.op === "acessorio") { voltam[String(o.id)] = 1; voltam[String(o.novoId)] = 1; } });
    apag = apag.filter(function (id) { return !voltam[id]; });
    if (!ops.length) return { ok: false, restam: restam, motivo: restam.map(function (r) { return PORTAS[r.porta].nome + ": " + r.motivo; }).join("; ") + ". Use Montar barrilete para refazer as ligações desta caixa (mostra a prévia antes)." };
    return { ok: true, ops: ops, texto: "caixa " + A.caixa + " religada: " + textos.join("; "), textos: textos, mudados: Object.keys(mudados), apagados: apag, restam: restam, analise: A };
  }

  var HidCaixaReligar = { VERSAO: 1, GEO: GEO, PORTAS: PORTAS, analisar: analisar, propor: propor };
  global.HidCaixaReligar = HidCaixaReligar;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCaixaReligar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
