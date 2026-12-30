/* =====================================================================
 * hidligado.js (HidLigado) — MEXER NUMA PEÇA LEVA O QUE ESTÁ LIGADO NELA (pedido 276, 30/12/2026). Motor PURO, ES5, Node-testável.
 *
 * O pedido do Rogério: "sempre nenhum tubo para ficar desconectado a uma conexão… essas conexões já têm que estar grudadas, parametrizadas com a outra. Na
 * hora que apertar no comando, ela tem que puxar a conexão e o que está conectado nela. Senão ele vai puxar só uma conexão ou só um tubo."
 *
 * Medido antes (inventário no navegador, pontas soltas antes → depois): MV na bacia 0 → 2, no lavatório 0 → 2, na caixa 0 → 2, num tubo 0 → 2 ou 3; Elevar 0 → 2;
 * girar 90° 0 → 1 ou 2; altura nas Propriedades 0 → 2; setas na louça 0 → 2. Só o arraste do tubo e o Alinhar levavam a rede.
 *
 * A LIGAÇÃO NÃO É GRAVADA, e continua assim: o BimInst.rede a deduz a cada leitura (ponta que coincide com ponta, com o meio de outro tubo, com a boca de uma
 * família ou com o corpo de uma caixa). Por isso a obra antiga já abre com a ligação, sem gravar nada e sem mudar geometria; é o mesmo princípio do
 * js/bimvinculos.js. O que faltava era LER essa ligação antes do comando e cumpri-la depois. É o que este arquivo faz, num ponto só (o editOp do js/bim.js):
 *
 *   acompanhar({ estado, ops, op, avaliar, kitLigado }) → null (nada a acompanhar) | { op, avisos, texto, ajustados, andaram }
 *     op volta como UM lote: o comando da pessoa + o ajuste da rede. Um Ctrl+Z desfaz tudo. O comando da pessoa nunca é impedido nem alterado.
 *
 * COMO AS REGRAS SE MEXEM:
 *  · Na planta quem resolve é o HidSeguirParede (o mesmo motor da parede puxada): o tubo estica no próprio eixo; de lado, anda inteiro até achar um tubo
 *    atravessado; a caixa de inspeção/gordura na outra ponta acompanha, para o eixo continuar na boca. Sem saída, nasce um desvio de 45° (esgoto) ou 90° (água).
 *  · A caixa que acompanha não entra na casa, não encosta na parede nem em outra caixa, e a FIXADA não anda: aí ela fica e quem se ajusta é o tubo.
 *  · Na altura (nivelar, aqui): o tubo deitado sobe ou desce inteiro, com o caimento dele; o primeiro tubo em pé absorve; a caixa recebe na altura nova, com
 *    mais profundidade se precisar. Louça e espera que segue fora do modelo não andam: a conta para e o aviso diz por quê.
 *  · DN e caimento de tubo desenhado não mudam. Se as duas pontas são fixas e o caimento teria de mudar, a rede não acompanha: a ponta fica marcada e o recado diz por quê.
 *  · Quem já fecha a rede sozinho não passa por aqui: o Traçar, o kit do projeto inteligente, o arraste do tubo, a caixa que liga (js/hidligacaixa.js).
 *  · Elétrica fica fora: a caixa da tomada é do js/elemanual.js e o eletroduto é flexível.
 * Nenhum valor de norma aqui. Teste: node tools/test-hid-ligado.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function AR() { return dep("BimInstArr", "./biminstarr.js"); }
  function H90() { return dep("HidCaixa90", "./hidcaixa90.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }   // hid:ok arredondamento (0,1 mm)
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function hz(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function outra(k) { return k === "p1" ? "p2" : "p1"; }
  function cm(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm, 1 casa
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  /* ⚠ GEOMETRIA DE DESENHO (não é norma) */
  var GEO = {
    andou: 0.0005,     // hid:ok 0,5 mm: abaixo disso a peça não andou
    jaFoi: 0.01,       // hid:ok 1 cm: outro motor já levou a ponta (a diferença é a do caimento dele)
    vertical: 0.02,    // hid:ok 2 cm em planta: tubo em pé (a mesma régua do bimapoiar)
    minimo: 0.05,      // hid:ok 5 cm: o tubo em pé que absorve não fica menor que isto (a mesma régua do bimapoiar)
    folgaTampa: 0.005  // hid:ok 5 mm: tolerância na comparação da folga da caixa com a parede
  };
  /* os lotes que chegam aqui; os outros (Traçar, kit, arraste do tubo, trocar por caixa…) já saem com a rede fechada */
  var ORIGENS = { "": 1, modificar: 1, elevar: 1, "arrastar-y": 1, setas: 1, girar90: 1, trava: 1, apoiar: 1 };
  var MARCAS = ["kit", "kitParte", "amb", "rede", "predio"];
  var CAIXA_FAM = /^hid-caixa-(inspecao|gordura|areia)/;

  function hidra(sis) { return !!sis && sis !== "eletrica" && sis !== "bandeja"; }
  function folhas(op, L) { L = L || []; if (op && op.op === "lote") arr(op.ops).forEach(function (q) { folhas(q, L); }); else if (op) L.push(op); return L; }
  function idsDaOp(q) { var L = arr(q.ids).map(txt); if (q.id != null) L.push(txt(q.id)); return L; }

  /* a leitura barata, sem refazer o modelo: esta op mexe em peça que tem boca, em caixa ou em tubo? */
  function interessa(o) {
    var op = o.op, ins = o.estado && o.estado.instalacoes; if (!op || !ins || !arr(ins.trechos).length) return false;
    if (op.op === "lote" && !ORIGENS[txt(op.origem)]) return false;
    var L = folhas(op), F = {}, K = {}, T = {}, sim = false;
    if (L.some(function (q) { return MARCAS.some(function (m) { return q[m] != null; }); })) return false;
    arr(o.estado.familias).forEach(function (f) { if (f && f.famId) F[txt(f.id)] = f; });
    arr(ins.pecas).forEach(function (k) { K[txt(k.id)] = k; }); arr(ins.trechos).forEach(function (t) { T[txt(t.id)] = t; });
    L.forEach(function (q) {
      if (sim || q.copia || q.op === "apagar") return;
      if (!/^(mover|transformar|elevar|instancia|familia|peca|trecho|instAlterar)$/.test(txt(q.op))) return;
      sim = idsDaOp(q).some(function (id) {
        if (T[id]) return hidra(T[id].sistema) && (q.op !== "instAlterar" || q.dy != null || q.p1 != null || q.p2 != null);
        if (K[id]) return hidra(K[id].sistema);
        var f = F[id]; if (!f) return false;
        var av = null; try { av = o.avaliar(f.famId, f.tipoId, f.inst || {}); } catch (e) { av = null; }
        return !!av && arr(av.conectores).some(function (c) { return hidra(c.sistema); });
      });
    });
    return sim;
  }

  /* ================================================================ O QUE ANDOU, e quanto andou cada boca */
  function bocas(estado, avaliar) { var m = {}; arr(BI().conectoresDoEstado(estado, avaliar)).forEach(function (c) { m[txt(c.id)] = c; }); return m; }
  function porId(L) { var m = {}; arr(L).forEach(function (q) { if (q && q.id != null) m[txt(q.id)] = q; }); return m; }
  function mudouFam(a, b) {
    return Math.abs(num(a.x, 0) - num(b.x, 0)) > 1e-6 || Math.abs(num(a.y, 0) - num(b.y, 0)) > 1e-6 || Math.abs(num(a.z, 0) - num(b.z, 0)) > 1e-6 ||   // hid:ok zero numérico
      Math.abs(Math.sin((num(a.rotY, 0) - num(b.rotY, 0)) / 2)) > 1e-6 || a.tipoId !== b.tipoId || a.famId !== b.famId || JSON.stringify(a.inst || {}) !== JSON.stringify(b.inst || {});   // hid:ok zero numérico e meio ângulo
  }
  function leitura(e0, e1, avaliar, R0, pular) {
    var i0 = e0.instalacoes || {}, i1 = e1.instalacoes || {}, F0 = porId(e0.familias), F1 = porId(e1.familias), K0 = porId(i0.pecas), K1 = porId(i1.pecas), T0 = porId(i0.trechos), T1 = porId(i1.trechos);
    var r = { D: {}, familias: {}, pecas: {}, trechos: {}, falta: false, R0: R0, T0: T0, T1: T1, F0: F0, F1: F1, K1: K1, perdidas: [] }, B0 = null, B1 = null;
    function por(t, k, d) { r.D[t.id + "|" + k] = { t: t, k: k, d: d }; }
    /* a ponta que está ligada em alguma coisa: o tubo só anda de lado (ao longo do eixo quem manda é o que ele liga) */
    var presa = {}; arr(R0.ligacoes).forEach(function (l) { var t = T0[txt(l.trecho)]; if (t) presa[t.id + "|" + (d3(t.p1, l) <= d3(t.p2, l) ? "p1" : "p2")] = 1; });
    function ligada(t, k) {
      if (presa[t.id + "|" + k]) return true; var tol = BI().TOL, INT = AR()._interior;
      return arr(i0.trechos).some(function (v) { return v.id !== t.id && (v.sistema === t.sistema || (v.sistema === "ventilacao" && t.sistema === "esgoto") || (v.sistema === "esgoto" && t.sistema === "ventilacao")) && !vaiJunto(t, v) && (d3(v.p1, t[k]) <= tol || d3(v.p2, t[k]) <= tol || INT(t[k], v.p1, v.p2, tol) != null); });
    }
    function anda(id, k) { var a = T0[id], b = T1[id]; return { x: b[k].x - a[k].x, y: b[k].y - a[k].y, z: b[k].z - a[k].z }; }
    function vaiJunto(t, v) { return !!T1[v.id] && Math.max(d3(anda(v.id, "p1"), anda(t.id, "p1")), d3(anda(v.id, "p2"), anda(t.id, "p2"))) <= GEO.andou; }
    Object.keys(F0).forEach(function (id) { if (F1[id] && !pular[id] && mudouFam(F0[id], F1[id])) r.familias[id] = F1[id]; });
    Object.keys(K0).forEach(function (id) { var a = K0[id], b = K1[id]; if (b && hidra(a.sistema) && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) > 1e-6) r.pecas[id] = b; });   // hid:ok zero numérico
    /* os tubos que o próprio comando moveu (Mover, Girar, Espelhar com a seleção) */
    Object.keys(T0).forEach(function (id) {
      var a = T0[id], b = T1[id]; if (!b || !hidra(a.sistema)) return;
      var q = ["p1", "p2"].map(function (k) { return { x: b[k].x - a[k].x, y: b[k].y - a[k].y, z: b[k].z - a[k].z }; });
      if (Math.max(d3(a.p1, b.p1), d3(a.p2, b.p2)) <= GEO.andou) return;
      r.trechos[id] = 1;
      var La = hz(a.p1, a.p2), u = La > GEO.vertical && d3(q[0], q[1]) <= GEO.andou ? { x: (a.p2.x - a.p1.x) / La, z: (a.p2.z - a.p1.z) / La } : null;
      ["p1", "p2"].forEach(function (k, i) { var d = q[i], s; if (u && ligada(a, k)) { s = d.x * u.x + d.z * u.z; if (Math.abs(s) > GEO.andou) r.soEixo = Math.abs(d.x * u.z - d.z * u.x) <= GEO.andou ? id : r.soEixo; d = { x: d.x - s * u.x, y: d.y, z: d.z - s * u.z }; } por(a, k, d); });
    });
    /* as bocas das peças que andaram, pela ligação de ANTES */
    arr(R0.ligacoes).forEach(function (l) {
      var t = T0[txt(l.trecho)], d = null, id, c0, c1; if (!t || !hidra(t.sistema) || !T1[txt(l.trecho)]) return;
      var k = d3(t.p1, l) <= d3(t.p2, l) ? "p1" : "p2";
      if (l.famInst != null) {
        id = txt(l.famInst); if (!r.familias[id]) return;
        if (!B0) { B0 = bocas(e0, avaliar); B1 = bocas(e1, avaliar); }
        c0 = B0[txt(l.alvo)]; c1 = B1[txt(l.alvo)]; if (!c0) return;
        /* girar a caixa de bocas em cruz: outra boca dela caiu no mesmo lugar, e o tubo continua ligado sem mexer em nada */
        var ficou = Object.keys(B1).filter(function (b) { return txt(B1[b].famInst) === id && B1[b].sistema === c0.sistema && hz(B1[b], c0) <= GEO.jaFoi && Math.abs(B1[b].y - c0.y) <= GEO.jaFoi; })[0];
        if (ficou && (!c1 || d3(c1, c0) > GEO.jaFoi)) d = { x: 0, y: 0, z: 0 };
        else if (c1) d = { x: c1.x - c0.x, y: c1.y - c0.y, z: c1.z - c0.z };
        if (ficou && d && !d.x && !d.z && B1[ficou].papel && c0.papel && B1[ficou].papel !== c0.papel) r.papel = { trecho: t.id, familia: id, de: c0.papel, para: B1[ficou].papel };
        if (d) { /* a boca foi achada */ }
        else { r.perdidas.push({ trecho: t.id, familia: id }); return; }
      } else if (l.tipo === "peca") {
        id = txt(l.alvo); if (!r.pecas[id]) return;
        d = { x: K1[id].x - K0[id].x, y: K1[id].y - K0[id].y, z: K1[id].z - K0[id].z };
      } else return;
      var foi = r.D[t.id + "|" + k], q0 = foi ? foi.d : { x: 0, y: 0, z: 0 }, dif = d3(q0, d);
      if (dif > (foi ? GEO.jaFoi : GEO.andou)) { r.falta = true; if (r.trechos[t.id]) r.boca = r.boca || {}; }
      if (!foi || dif > GEO.jaFoi) por(t, k, d);
    });
    return r;
  }
  /* tubo movido pelo comando: a vizinhança dele ficou para trás? (ponta solta que não havia, ou ponta que saiu da boca) */
  function soltasDe(estado, avaliar, R) { var c = {}; arr(BI().conectividade(estado, avaliar, R).soltas).forEach(function (s) { c[txt(s.trecho)] = (c[txt(s.trecho)] || 0) + 1; }); return c; }
  function novasSoltas(a, b) { return Object.keys(b).filter(function (id) { return b[id] > (a[id] || 0); }); }

  /* ================================================================ NA PLANTA */
  /* a casa, o terreno e as caixas do modelo parado: num arraste só o deslocamento muda (casa exemplo: 12 ms a cada movimento). A rede guardada (BimInstArr._redeDe) é a mesma
     enquanto o modelo for o mesmo, e é ela que diz se vale */
  var _casa = null;
  function casaDe(estado, avaliar, R0) {
    if (_casa && R0 && _casa.R0 === R0 && _casa.caixas === estado.caixas && _casa.paredes === estado.paredes && _casa.ambientes === estado.ambientes) return _casa.W;
    var W = null; try { W = H90()._int.oficina({ estado: estado, avaliarFam: avaliar, ops: [] }, {}); } catch (e) { W = null; }
    _casa = { R0: R0, caixas: estado.caixas, paredes: estado.paredes, ambientes: estado.ambientes, W: W }; return W;
  }
  function caixasQueAndam(estado, L, W) {
    var m = {}, F = porId(estado.familias), b = W && W.b; if (!H90()) return m;
    arr(b && b.caixas).forEach(function (c) {
      var id = txt(c.id); if (L.familias[id] || L.pecas[id] || !/^(CI|CG|CP)$/.test(txt(c.tipo))) return;
      if (c.fonte === "familia" ? !F[id] || F[id].fixo || !CAIXA_FAM.test(txt(F[id].famId)) : false) return;
      m[id] = { peca: c.fonte !== "familia", tipo: c.tipo, nome: c.nome || id, d: null };
    });
    return m;
  }
  function semLugar(W, id, d) {   /* a caixa que acompanhou entraria na casa, na parede ou em cima de outra? Só conta o que ela ainda não fazia onde estava */
    var H = H90(); if (!H || !W) return null;
    try {
      var c = W.b.caixas.filter(function (q) { return txt(q.id) === id; })[0]; if (!c) return null;
      var k = W.peca(id), tp = c.tipo === "CG" ? "CG" : (k ? k.tipoCaixa || "alvenaria" : "tigre");
      var a = H._int.semLugar(W, { x: c.x, z: c.z }, id, tp), b = H._int.semLugar(W, { x: c.x + d.x, z: c.z + d.z }, id, tp); if (!b) return null;
      if (a && a.dentro === b.dentro && a.parede === b.parede && num(b.falta, 0) <= num(a.falta, 0) + GEO.folgaTampa && (a.caixa ? !!b.caixa && b.d >= a.d - GEO.folgaTampa : !b.caixa)) return null;
      return b.motivo;
    } catch (e) { return null; }
  }
  /* o tubo que o comando empurrou e a conta deixou onde estava (só andava no próprio eixo, preso nas duas pontas): volta ao lugar */
  function devolver(L, ops) {
    ops = arr(ops).filter(function (q) { var t = q.op === "trecho" ? L.T0[q.id] : null; return !t || L.trechos[q.id] || d3(t.p1, q.p1) + d3(t.p2, q.p2) > 1e-6; });   // hid:ok zero numérico: o tubo que a conta releu e não mudou não entra no lote (e não conta como ajustado)
    var tem = {}; arr(ops).forEach(function (q) { if (q.op === "trecho") tem[q.id] = 1; });
    return Object.keys(L.trechos).filter(function (id) { return !tem[id]; }).map(function (id) { var t = L.T0[id]; return AR()._opTrecho(BI(), t, t.p1, t.p2); }).concat(ops);
  }
  function naPlanta(e0, L, avaliar, avisos) {
    var S = dep("HidSeguirParede", "./hidseguirparede.js"); if (!S) return { erro: "o motor da rede (js/hidseguirparede.js) não carregou" };
    var chaves = Object.keys(L.D), maior = { x: 0, z: 0 };
    chaves.forEach(function (c) { var d = L.D[c].d; if (Math.abs(d.x) + Math.abs(d.z) > Math.abs(maior.x) + Math.abs(maior.z)) maior = d; });
    if (Math.abs(maior.x) + Math.abs(maior.z) <= GEO.andou) return { ops: devolver(L, []), andaram: {} };
    var casa = casaDe(e0, avaliar, L.R0), moveis = caixasQueAndam(e0, L, casa), famNova = {}, pecaNova = {}, pr = { familias: Object.keys(L.familias), pecas: Object.keys(L.pecas), trechos: Object.keys(L.trechos), vazio: false };
    /* a peça confere a rede já no lugar novo em planta; a altura é da outra conta (nivelar) */
    Object.keys(L.familias).forEach(function (id) { var f = copia(L.familias[id]); f.y = L.F0[id].y; famNova[id] = f; });
    Object.keys(L.pecas).forEach(function (id) { pecaNova[id] = L.pecas[id]; });
    var LG = { famNova: famNova, pecaNova: pecaNova, moveis: moveis, aprofunda: {}, desloc: null };
    Object.keys(moveis).forEach(function (id) { if (moveis[id].peca) LG.aprofunda[id] = 1; });
    if (L.puxa) LG.puxa = function (n) { return n.pontas.some(function (p) { return p.t.id + "|" + p.k === L.puxa; }); };
    LG.doTubo = function (t, k) { var q = L.D[t.id + "|" + k]; return q ? { x: q.d.x, z: q.d.z } : { x: 0, z: 0 }; };
    LG.desloc = function (n) {
      for (var i = 0; i < n.pontas.length; i++) {
        var q = L.D[n.pontas[i].t.id + "|" + n.pontas[i].k]; if (q) return { x: q.d.x, z: q.d.z };
      }
      /* o tubo com registro no meio entra na conta como um só: a ponta de lá é a da outra metade */
      for (var j = 0; j < chaves.length; j++) { var w = L.D[chaves[j]]; if (d3(w.t[w.k], n.P) <= BI().TOL && n.sis[w.t.sistema]) return { x: w.d.x, z: w.d.z }; }
      return { x: 0, z: 0 };
    };
    var r = null, presas = [];
    for (var volta = 0; volta < 12; volta++) {   // hid:ok no máximo uma volta por caixa recusada
      LG.perto = false; r = S.seguir(e0, avaliar, [], { x: maior.x, z: maior.z }, { presos: pr, ligado: LG });
      if (!r.ok || r.pernas > 1) {   /* levar a linha de água inteira de lado deixou desvio em cada ramal dela: um só, junto da peça, é menos conexão */
        Object.keys(moveis).forEach(function (id) { moveis[id].d = null; }); LG.perto = true;
        var r2 = S.seguir(e0, avaliar, [], { x: maior.x, z: maior.z }, { presos: pr, ligado: LG });
        if (r2.ok && (!r.ok || r2.pernas < r.pernas)) r = r2;
      }
      if (!r.ok) break;
      var ruim = null, onde = null;
      [r.andaram.familias, r.andaram.pecas].forEach(function (g) { Object.keys(g || {}).forEach(function (id) { if (ruim) return; var m = semLugar(casa, id, g[id]); if (m) { ruim = id; onde = m; } }); });
      if (!ruim) break;
      presas.push("a caixa " + moveis[ruim].nome + " ficou no lugar (" + onde + ")"); delete moveis[ruim];
    }
    if (!r.ok) return { erro: r.erro };
    presas.forEach(function (t) { avisos.push(t); });
    arr(r.avisos).forEach(function (t) { if (!/^nasce/.test(t)) avisos.push(t); });
    var andaram = {}; [r.andaram.familias, r.andaram.pecas].forEach(function (g) { Object.keys(g || {}).forEach(function (id) { andaram[id] = { d: g[id], nome: moveis[id] ? moveis[id].nome : id }; }); });
    return { ops: devolver(L, r.ops), andaram: andaram, pernas: r.pernas, novas: arr(r.novas), prof: r.prof || {}, curtos: r.curtos, estado1: r.estado1 };
  }

  /* ================================================================ NA ALTURA
   * alvos = [{ t, k, dy }] no estado `e` (a peça já na cota nova, o tubo ainda na velha). O tubo deitado anda inteiro; o tubo em pé absorve. */
  function nivelar(e, avaliar, alvos, prontas) {
    var I = BI(), R = I.rede(e, avaliar), ins = e.instalacoes || {}, TS = arr(ins.trechos).filter(function (t) { return hidra(t.sistema); }), T = porId(TS), K = porId(ins.pecas), F = porId(e.familias);
    var G = {}, erro = null, fila = [], ops = [], prof = {}, famDy = {}, acDy = {}, L = {}, tol = Math.max(I.TOL, 0.01), INT = AR()._interior;   // hid:ok 1 cm: a régua de "mesmo ponto"
    TS.forEach(function (t) { G[t.id] = { p1: null, p2: null }; });
    arr(R.ligacoes).forEach(function (l) { var t = T[txt(l.trecho)]; if (!t) return; L[t.id + "|" + (d3(t.p1, l) <= d3(t.p2, l) ? "p1" : "p2")] = l; });
    var cont = {}; arr(R.continuacoes).forEach(function (c) { if (T[txt(c.trecho)]) cont[c.trecho + "|" + c.ponta] = 1; });
    var origem = {}; alvos.forEach(function (a) { origem[a.t.id + "|" + a.k] = 1; });
    function vert(t) { return hz(t.p1, t.p2) <= GEO.vertical; }
    function irmaos(a, b) { return a === b || (a === "ventilacao" && b === "esgoto") || (a === "esgoto" && b === "ventilacao"); }
    function falha(m) { if (!erro) erro = m; }
    /* a ponta k do tubo t muda dy */
    function mexe(t, k, dy) {
      if (erro) return; var g = G[t.id];
      if (g[k] != null) { if (Math.abs(g[k] - dy) > 1e-3) falha("o tubo " + t.id + " teria de ficar em duas alturas"); return; }   // hid:ok 1 mm
      g[k] = dy;
      if (vert(t)) {
        var o = outra(k), dist0 = t[k].y - t[o].y, dist1 = dist0 + dy - (g[o] || 0), min = Math.min(GEO.minimo, Math.abs(dist0) * 0.5);   // hid:ok o que já nasceu curto pode ficar com metade
        if (dist1 * dist0 > 0 && Math.abs(dist1) >= min) return;   /* absorveu: a outra ponta fica */
        if (g[o] == null) { g[o] = dy; vai(t, o, dy); }
        return;
      }
      var q = outra(k); if (g[q] == null) { g[q] = dy; vai(t, q, dy); } else if (Math.abs(g[q] - dy) > 1e-3) falha("o tubo " + t.id + " teria de ficar em duas alturas");   // hid:ok 1 mm
      /* o ramal que chega no meio dele vai junto */
      TS.forEach(function (v) { if (v === t || !irmaos(v.sistema, t.sistema)) return; ["p1", "p2"].forEach(function (kv) { if (INT(v[kv], t.p1, t.p2, tol) != null) { mexe(v, kv, dy); } }); });
    }
    /* a ponta k do tubo t andou: o que está nela? */
    function vai(t, k, dy) {
      if (erro) return; var c = t.id + "|" + k, l = L[c], P = t[k], y1 = P.y + dy;
      if (origem[c]) return;
      if (l && l.tipo === "peca") {
        var pc = K[txt(l.alvo)]; if (!pc || !pc.hub) return;
        if (prontas[pc.id]) { falha("o tubo " + t.id + " liga duas bocas que andaram diferente"); return; }
        if (y1 > pc.hub.yTop + 1e-6) { falha("o tubo " + t.id + " passaria da tampa da caixa " + (pc.nome || pc.id)); return; }   // hid:ok zero numérico
        if (y1 < pc.hub.yBot - 1e-6) {   // hid:ok zero numérico
          if (pc.prof == null || pc.fixo) { falha("o tubo " + t.id + " chegaria abaixo da peça " + (pc.nome || pc.id)); return; }
          prof[pc.id] = Math.max(prof[pc.id] || 0, pc.hub.yBot - y1);
        }
        if (k === "p2") TS.forEach(function (u) {   /* o que sai da caixa não pode ficar acima do que chega */
          var lu = L[u.id + "|p1"]; if (!lu || lu.tipo !== "peca" || txt(lu.alvo) !== txt(pc.id) || vert(u)) return;
          var yu = u.p1.y + (G[u.id].p1 || 0); if (yu > y1 + 1e-4 && u.p1.y <= P.y + 1e-3) mexe(u, "p1", r4(y1 - u.p1.y));   // hid:ok 0,1 mm e 1 mm
        });
        return;
      }
      if (l && l.famInst != null) {
        var f = F[txt(l.famInst)]; if (!f) return;
        if (prontas[f.id]) { falha("o tubo " + t.id + " liga duas bocas que andaram diferente"); return; }
        if (!CAIXA_FAM.test(txt(f.famId))) { falha("o tubo " + t.id + " chega na " + (txt(l.nome) || "boca") + " de " + f.id + ", que não muda de altura"); return; }
        if (f.fixo) { falha("a caixa " + (f.nome || f.id) + " está fixada"); return; }
        if (famDy[f.id] != null) return;
        famDy[f.id] = dy;
        Object.keys(L).forEach(function (cl) { var lf = L[cl], i = cl.lastIndexOf("|"), u = T[cl.slice(0, i)], ku = cl.slice(i + 1); if (lf.famInst == null || txt(lf.famInst) !== txt(f.id) || !u || cl === c) return; mexe(u, ku, dy); });
        return;
      }
      if (cont[c]) { falha("o tubo " + t.id + " continua fora do modelo numa cota fixa"); return; }
      no(P, t, dy);
    }
    function no(P, t, dy) {
      arr(ins.acessorios).forEach(function (a) {   /* o registro com uma face aqui anda junto, e a outra metade do tubo também */
        if (!a || acDy[a.id] != null || !a.a || !a.b || (d3(a.a, P) > tol && d3(a.b, P) > tol)) return;
        acDy[a.id] = dy; [a.a, a.b].forEach(function (q) { if (d3(q, P) > tol) no(q, t, dy); });
      });
      TS.forEach(function (v) {
        if (v === t || !irmaos(v.sistema, t.sistema)) return;
        var kv = d3(v.p1, P) <= tol ? "p1" : (d3(v.p2, P) <= tol ? "p2" : null);
        if (kv) { mexe(v, kv, dy); return; }
        if (INT(P, v.p1, v.p2, tol) == null) return;   /* a ponta mora no meio de outro tubo */
        if (vert(v)) { var a = Math.min(v.p1.y, v.p2.y), b = Math.max(v.p1.y, v.p2.y); if (P.y + dy < a + GEO.vertical || P.y + dy > b - GEO.vertical) falha("a ligação sairia do tubo em pé " + v.id); return; }
        mexe(v, "p1", dy);
      });
    }
    alvos.forEach(function (a) { mexe(a.t, a.k, a.dy); });
    if (erro) return { erro: erro };
    var A = AR();
    Object.keys(G).forEach(function (id) { var g = G[id], t = T[id]; if (!g.p1 && !g.p2) return; ops.push(A._opTrecho(I, t, { x: t.p1.x, y: t.p1.y + (g.p1 || 0), z: t.p1.z }, { x: t.p2.x, y: t.p2.y + (g.p2 || 0), z: t.p2.z })); });
    Object.keys(acDy).forEach(function (id) { ops.push({ op: "instAlterar", id: id, dy: acDy[id] }); });
    Object.keys(prof).forEach(function (id) { ops.push({ op: "instAlterar", id: id, prof: r4(num(K[id].prof, 0) + prof[id]) }); });
    Object.keys(famDy).forEach(function (id) { ops.push({ op: "elevar", ids: [id], dy: r4(famDy[id]) }); });
    return { ops: ops, prof: prof, famDy: famDy };
  }

  /* ================================================================ O PONTO ÚNICO */
  function comKit(o) {   /* a louça com kit do projeto inteligente ligado: o kit se refaz sozinho no lugar novo (js/hidkitui.js); mexer no tubo dele contaria como edição à mão */
    var m = {}, K = o.kitLigado ? dep("HidKit", "./hidkit.js") : null; if (!K || !K.kitsDoModelo) return m;
    try { var ks = K.kitsDoModelo(o.ops); Object.keys(ks).forEach(function (id) { if (arr(ks[id].vivos).length) m[id] = 1; }); } catch (e) {}
    return m;
  }
  function acompanhar(o) {
    var BE = dep("BimEdit", "./bimedit.js"), I = BI(); if (!o || !BE || !I || !AR() || typeof o.avaliar !== "function" || !interessa(o)) return null;
    var pular = comKit(o), mexe = {}; folhas(o.op).forEach(function (q) { idsDaOp(q).forEach(function (id) { mexe[id] = 1; }); });
    if (Object.keys(mexe).length && Object.keys(mexe).every(function (id) { return pular[id]; })) return null;
    function aplicar(ops) { return BE.aplicar(copia(arr(o.ops).concat(ops))); }
    var e0 = o.estado, e1; try { e1 = aplicar([o.op]); } catch (x) { return null; }
    var R0 = I.rede(e0, o.avaliar), L = leitura(e0, e1, o.avaliar, R0, pular), s0 = null, R1 = null;
    if (!L.falta) {
      if (!Object.keys(L.trechos).length) return null;
      R1 = I.rede(e1, o.avaliar); s0 = soltasDe(e0, o.avaliar, R0); if (!novasSoltas(s0, soltasDe(e1, o.avaliar, R1)).length) return null;
    }
    if (!s0) s0 = soltasDe(e0, o.avaliar, R0);
    var avisos = [], P = naPlanta(e0, L, o.avaliar, avisos), extra = [];
    if (P.erro) return desiste(o, P.erro);
    extra = extra.concat(P.ops);
    /* a altura: só as bocas que mudaram de cota */
    var cotas = Object.keys(L.D).filter(function (c) { return Math.abs(L.D[c].d.y) > GEO.andou; }), N = null;
    if (cotas.length) {
      var eH = aplicar([lote(o, extra)]), alvos = [], TH = arr(eH.instalacoes && eH.instalacoes.trechos), visto = {}, prontas = {};
      Object.keys(L.familias).forEach(function (id) { prontas[id] = 1; }); Object.keys(L.pecas).forEach(function (id) { prontas[id] = 1; });
      cotas.forEach(function (c) {
        var q = L.D[c], alvo = { x: q.t[q.k].x + q.d.x, y: q.t[q.k].y, z: q.t[q.k].z + q.d.z };
        TH.forEach(function (t) { if (t.sistema !== q.t.sistema) return; ["p1", "p2"].forEach(function (k) { if (visto[t.id + "|" + k] || d3(t[k], alvo) > 2e-3) return; visto[t.id + "|" + k] = 1; alvos.push({ t: t, k: k, dy: r4(q.d.y) }); }); });   // hid:ok 2 mm: a mesma ponta depois do arredondamento
      });
      if (alvos.length) { N = nivelar(eH, o.avaliar, alvos, prontas); if (N.erro) return desiste(o, N.erro); extra = extra.concat(N.ops); }
    }
    if (!extra.length) return null;
    var op = lote(o, extra), e2; try { e2 = aplicar([op]); } catch (x2) { return desiste(o, "a rede não fechou"); }
    var ruins = novasSoltas(s0, soltasDe(e2, o.avaliar, null)); if (ruins.length) return desiste(o, "a ponta do tubo " + ruins[0] + " não fecharia");
    var tubos = extra.filter(function (q) { return q.op === "trecho" && !L.trechos[q.id] && L.T0[q.id]; }).length, partes = [], and = P.andaram || {};
    if (tubos) partes.push(plural(tubos, "tubo ajustado", "tubos ajustados"));
    Object.keys(and).forEach(function (id) { partes.push("a caixa " + and[id].nome + " andou " + cm(Math.sqrt(and[id].d.x * and[id].d.x + and[id].d.z * and[id].d.z)) + " cm junto"); });
    if (P.pernas) partes.push(P.pernas === 1 ? "nasceu um desvio curto para o eixo continuar na boca" : "nasceram " + P.pernas + " desvios curtos para os eixos continuarem nas bocas");
    var pf = {}; [P.prof, N && N.prof].forEach(function (m) { Object.keys(m || {}).forEach(function (id) { pf[id] = Math.max(pf[id] || 0, m[id]); }); });
    Object.keys(pf).forEach(function (id) { partes.push("a caixa " + ((L.K1[id] || {}).nome || id) + " ficou " + cm(pf[id]) + " cm mais funda"); });
    if (L.papel) avisos.push("o tubo " + L.papel.trecho + " estava na " + rot(L.papel.de) + " de " + L.papel.familia + " e agora está na " + rot(L.papel.para) + ": confira o sentido");
    if (L.soEixo) avisos.push("ao longo do próprio eixo o tubo " + L.soEixo + " não anda: ele está ligado (arraste a ponta ou a peça)");
    L.perdidas.forEach(function (p) { avisos.push("o tipo novo de " + p.familia + " não tem a boca do tubo " + p.trecho + ": confira"); });
    var t = "A rede acompanhou: " + (partes.join("; ") || "ligada") + "." + (avisos.length ? " " + frase(avisos.join(". ")) : "") + " Ctrl+Z desfaz tudo.";
    return { op: op, avisos: [t], texto: t, ajustados: tubos, andaram: and, pernas: P.pernas || 0, ok: true };
  }
  /* A PONTA SOLTA VAI ATÉ A BOCA e a rede ligada no tubo acompanha (js/hidpontas.js, "Ligar pontas soltas"): a mesma conta, sem peça movida.
     o = { estado, ops, avaliar } · destino {x,y,z} · famDestino = a família dona da boca (não anda) → { ok, ops, texto, avisos } | { ok:false, motivo } */
  function puxarPonta(o, idTubo, k, destino, famDestino) {
    var BE = dep("BimEdit", "./bimedit.js"), e0 = o.estado, T = porId(e0 && e0.instalacoes && e0.instalacoes.trechos), t = T[txt(idTubo)]; if (!BE || !t || !AR()) return { ok: false, motivo: "não achei o tubo" };
    var d = { x: destino.x - t[k].x, y: destino.y - t[k].y, z: destino.z - t[k].z }, avisos = [], L = { D: {}, familias: {}, pecas: {}, trechos: {}, T0: T, F0: porId(e0.familias), K1: porId(e0.instalacoes.pecas), perdidas: [] }, extra = [], N = null, prontas = {};
    L.D[t.id + "|" + k] = { t: t, k: k, d: d }; L.puxa = t.id + "|" + k; if (famDestino) prontas[famDestino] = 1;
    var P = naPlanta(e0, L, o.avaliar, avisos); if (P.erro) return { ok: false, motivo: P.erro }; extra = P.ops;
    if (Math.abs(d.y) > GEO.andou) {
      var eH = BE.aplicar(copia(arr(o.ops).concat([{ op: "lote", id: "puxa", ops: extra }]))), alvo = { x: destino.x, y: t[k].y, z: destino.z }, al = [];
      arr(eH.instalacoes.trechos).forEach(function (u) { if (u.sistema !== t.sistema) return; ["p1", "p2"].forEach(function (q) { if (d3(u[q], alvo) <= 2e-3) al.push({ t: u, k: q, dy: r4(d.y) }); }); });   // hid:ok 2 mm: a mesma ponta depois do arredondamento
      if (!al.length) return { ok: false, motivo: "a ponta não chegou na boca" };
      N = nivelar(eH, o.avaliar, al, prontas); if (N.erro) return { ok: false, motivo: N.erro }; extra = extra.concat(N.ops);
    }
    var n = extra.filter(function (q) { return q.op === "trecho" && T[q.id] && txt(q.id) !== txt(t.id); }).length, tx = "o tubo " + t.id + " andou " + cm(Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z)) + " cm até a boca" + (n ? " e levou " + plural(n, "tubo", "tubos") : "");
    Object.keys(P.andaram || {}).forEach(function (id) { tx += "; a caixa " + P.andaram[id].nome + " andou junto"; });
    if (P.pernas) tx += P.pernas === 1 ? "; nasceu um desvio curto" : "; nasceram " + P.pernas + " desvios curtos";
    return { ok: true, ops: extra, texto: tx, avisos: avisos };
  }
  function rot(p) { return p === "saida" ? "saída" : (p === "entrada" ? "entrada" : p); }
  /* A CAIXA ARRASTADA NA TELA (BimInstArr.arrastar): a mesma conta, sem refazer o modelo a cada movimento do mouse. → o resultado no formato do arrastar, ou null (só caixa, e só
     quando algum tubo dela chega de lado; ao longo do tubo vale a conta de lá) */
  function arrastarCaixa(estado, avaliar, alvos, d) {
    var ids = arr(alvos).map(function (a) { return txt(a).replace(/^edit:/, ""); }), I = BI(), ins = estado && estado.instalacoes, F = porId(estado && estado.familias), K = porId(ins && ins.pecas); if (!ids.length || !ins || !AR()) return null;
    if (!ids.every(function (id) { return (F[id] && CAIXA_FAM.test(txt(F[id].famId))) || (K[id] && K[id].peca === "caixa_inspecao"); })) return null;
    var R0 = AR()._redeDe(estado, avaliar), T = porId(ins.trechos), D = Math.sqrt(d.x * d.x + d.z * d.z), lado = arr(R0.ligacoes).some(function (l) {
      var t = T[txt(l.trecho)]; if (!t || ids.indexOf(txt(l.famInst != null ? l.famInst : l.alvo)) < 0) return false; var L = hz(t.p1, t.p2);
      return L > GEO.vertical && Math.abs(d.x * (t.p2.z - t.p1.z) - d.z * (t.p2.x - t.p1.x)) / L > 0.01 * D + GEO.andou;   // hid:ok ~0,6°: a mesma régua de "paralelo" do arraste
    }); if (!lado) return null;
    var e1 = {}, i1 = {}; Object.keys(estado).forEach(function (k) { e1[k] = estado[k]; }); Object.keys(ins).forEach(function (k) { i1[k] = ins[k]; }); e1.instalacoes = i1;
    e1.familias = arr(estado.familias).map(function (f) { if (!f || ids.indexOf(txt(f.id)) < 0) return f; var g = {}; Object.keys(f).forEach(function (k) { g[k] = f[k]; }); g.x = r4(num(f.x, 0) + d.x); g.z = r4(num(f.z, 0) + d.z); return g; });
    i1.pecas = arr(ins.pecas).map(function (k) { if (ids.indexOf(txt(k.id)) < 0) return k; var q = AR()._opPeca(k, k.y); q.x = r4(k.x + d.x); q.z = r4(k.z + d.z); return I.normPeca(q) || k; });
    var L = leitura(estado, e1, avaliar, R0, {}), av = [], P = naPlanta(estado, L, avaliar, av); if (P.erro || !P.estado1) return null;
    var minhas = ids.map(function (id) { var q = F[id] || K[id]; return { op: "mover", id: id, cx: r4(q.x + d.x), cz: r4(q.z + d.z) }; });
    Object.keys(P.andaram).forEach(function (id) { av.push("a caixa " + P.andaram[id].nome + " anda junto"); });
    if (P.pernas) av.push(P.pernas === 1 ? "nasce um desvio curto" : "nascem " + P.pernas + " desvios curtos");
    var nomes = P.ops.filter(function (q) { return q.op === "trecho"; }).map(function (q) { return q.id; });
    return { ok: true, erro: "", ops: minhas.concat(P.ops), avisos: av, conflitos: [], corrigir: [], confirmar: false, curtos: arr(P.curtos), quebras: [], trocas: [], angulos: [], mudaram: nomes.filter(function (id) { return !!T[id]; }), pontes: nomes.filter(function (id) { return !T[id]; }), d: { x: r4(d.x), y: 0, z: r4(d.z) }, modo: "manter", estado1: P.estado1, ligado: true };
  }
  /* O TUBO QUE O ARRASTE RECUSOU ("a ponta está presa no aparelho", "está alinhado com…"; js/biminstarr.js): antes a pessoa só lia a recusa, e o Mover, no mesmo tubo, já
     levava a rede. Aqui é a conta do Mover: o tubo anda paralelo, a rede acompanha e nenhum ângulo vizinho muda. → no formato do arrastar, ou null (fica a recusa de lá) */
  function arrastarTubo(estado, avaliar, alvos, d) {
    var ids = arr(alvos).map(function (a) { return txt(a).replace(/^edit:/, ""); }), I = BI(), ins = estado && estado.instalacoes, T = porId(ins && ins.trechos); if (!ids.length || !ins || !AR() || Math.abs(d.y) > GEO.andou) return null;
    if (!ids.every(function (id) { return T[id] && hidra(T[id].sistema); })) return null;
    var e1 = {}, i1 = {}; Object.keys(estado).forEach(function (k) { e1[k] = estado[k]; }); Object.keys(ins).forEach(function (k) { i1[k] = ins[k]; }); e1.instalacoes = i1;
    i1.trechos = arr(ins.trechos).map(function (t) { if (ids.indexOf(txt(t.id)) < 0) return t; var u = {}; Object.keys(t).forEach(function (k) { u[k] = t[k]; }); ["p1", "p2"].forEach(function (k) { u[k] = { x: r4(t[k].x + d.x), y: t[k].y, z: r4(t[k].z + d.z) }; }); return u; });
    var R0 = AR()._redeDe(estado, avaliar); if (arr(R0.continuacoes).some(function (c) { return ids.indexOf(txt(c.trecho)) >= 0; })) return null;   /* a espera que segue fora do modelo não sai do lugar pelo arraste (a mesma regra do biminstarr) */
    var L = leitura(estado, e1, avaliar, R0, {}), av = [], P = naPlanta(estado, L, avaliar, av); if (P.erro || !P.estado1) return null;
    var foi = {}; P.ops.forEach(function (q) { if (q.op === "trecho") foi[q.id] = q; });
    if (!ids.every(function (id) { var q = foi[id]; return q && Math.max(hz(q.p1, T[id].p1), hz(q.p2, T[id].p2)) > GEO.andou; })) return null;   /* voltou para o lugar: não há como levar */
    if (novasSoltas(soltasDe(estado, avaliar, R0), soltasDe(P.estado1, avaliar, null)).length) return null;
    var minhas = Object.keys(P.andaram).map(function (id) { av.push("a caixa " + P.andaram[id].nome + " anda junto"); return id; });
    if (P.pernas) av.push(P.pernas === 1 ? "nasce um desvio curto" : "nascem " + P.pernas + " desvios curtos");
    var nomes = Object.keys(foi);
    return { ok: true, erro: "", ops: P.ops, avisos: av, conflitos: [], corrigir: [], confirmar: false, curtos: arr(P.curtos), quebras: [], trocas: [], angulos: [], mudaram: nomes.filter(function (id) { return !!T[id]; }), pontes: nomes.filter(function (id) { return !T[id]; }), caixas: minhas, d: { x: r4(d.x), y: 0, z: r4(d.z) }, modo: "manter", estado1: P.estado1, ligado: true };
  }
  function frase(t) { return t.charAt(0).toUpperCase() + t.slice(1) + "."; }
  function lote(o, extra) {
    if (!extra.length) return o.op;
    if (o.op.op === "lote") { var l = {}; Object.keys(o.op).forEach(function (k) { l[k] = o.op[k]; }); l.ops = arr(o.op.ops).concat(extra); return l; }
    return { op: "lote", id: "ligado-" + txt(o.op.id || arr(o.op.ids)[0]) + "-" + arr(o.ops).length, origem: "modificar", pedido: "Mover com o que está ligado", ops: [o.op].concat(extra) };
  }
  /* não deu: o comando da pessoa entra assim mesmo, e o recado diz o que ficou solto e por quê (a marca na ponta e o "Ligar pontas soltas" resolvem) */
  function desiste(o, motivo) { var t = "A rede ligada não acompanhou: " + txt(motivo).replace(/\.$/, "") + ". Há ponta solta (marcada no desenho): Ctrl+Z desfaz, ou use Ligar pontas soltas."; return { op: o.op, avisos: [t], texto: t, ajustados: 0, andaram: {}, pernas: 0, ok: false, motivo: motivo }; }

  var HidLigado = { VERSAO: 1, GEO: GEO, acompanhar: acompanhar, arrastarCaixa: arrastarCaixa, arrastarTubo: arrastarTubo, puxarPonta: puxarPonta, ultimo: null, _int: { interessa: interessa, leitura: leitura, nivelar: nivelar, naPlanta: naPlanta, soltasDe: soltasDe, novasSoltas: novasSoltas } };
  global.HidLigado = HidLigado;
  if (typeof module !== "undefined" && module.exports) module.exports = HidLigado;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
