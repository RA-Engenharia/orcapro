/* =====================================================================
 * concedita.js — os FERROS ESCOLHIDOS PELA PESSOA nas vigas e nos pilares do último Calcular. Motor PURO (ES5).
 *
 * A pessoa fixa quantas barras, a bitola, o estribo e a pele; o mesmo motor do Calcular confere com ELES
 * (ConcViga.dimensionarTramo / ConcPilar.dimensionarPilar com opc.fixo) e o mesmo detalhamento desenha (ConcDetalhe).
 * Por isso folha, 3D, tabela de aço e memorial mudam juntos, sem segunda conta.
 *
 * ⚠ Só vale o que ATENDE: ferro que não passa não é gravado; e se um novo cálculo (mais carga, outra seção) fizer um
 *   ferro gravado deixar de atender, ele NÃO é aplicado: volta o automático e a lista diz qual e por quê.
 *
 *   ConcEdita.listar(pac) → [{ ref, tipo, rotulo }]
 *   ConcEdita.conferir(pac, ref, fixo) → { ok, atende, res, det, auto: { res, det }, verificacoes, motivo }
 *   ConcEdita.aplicar(pac, dados) → { pac, aplicados: [], ignorados: [{ rotulo, motivo }] }
 *   ConcEdita.otimizar(pac, ref) → { ok, opcoes: [{ id, nome, fixo, kg, bitolas, nPos, nBarras }] }  (automático + até 3 prontas)
 *   ConcEdita.ler(storage, obra) / gravar(storage, obra, dados) / definir(dados, pac, ref, fixo | null)
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { return global[nome] || (typeof require === "function" ? require(arq) : null); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function CP() { return dep("ConcPilar", "./concpilar.js"); }
  function DT() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function copia(o) { var c = {}, k; for (k in o || {}) c[k] = o[k]; return c; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }

  function barraDoModelo(pac, id) { return arr(pac.an && pac.an.modelo && pac.an.modelo.barras).filter(function (b) { return b.id === id; })[0] || {}; }

  /* cada tramo de viga e cada lance de pilar do cálculo, na ordem do resultado */
  function pecas(pac) {
    var out = [];
    if (!pac || !pac.an) return out;
    var mp = (pac.an.modelo && pac.an.modelo.pecas) || {};
    arr(pac.dv && pac.dv.vigas).forEach(function (v) {
      arr(v.tramos).forEach(function (t, i) {
        if (!t.ok || !t.e || !t.entrada) return;
        var pv = (mp.vigas || {})[barraDoModelo(pac, t.id).peca] || {}, marca = v.marca || pv.marca || t.id, en = t.entrada;
        out.push({ ref: "v:" + t.id, tipo: "viga", v: v, t: t, i: i, sig: [Math.round(en.bw), Math.round(en.h), Math.round(en.L)].join("x"),
          rotulo: "Viga " + marca + (v.tramos.length > 1 ? ", tramo " + (i + 1) : "") + " (" + fmt(en.bw, 0) + " × " + fmt(en.h, 0) + ", L = " + fmt(en.L / 100, 2) + " m)" });
      });
    });
    arr(pac.dp && pac.dp.pilares).forEach(function (q, i) {
      if (!q.ok || !q.e || !q.secao) return;
      var L = q.lance && q.lance.L != null ? q.lance.L : barraDoModelo(pac, q.id).L;
      out.push({ ref: "p:" + q.id, tipo: "pilar", q: q, i: i, sig: [Math.round(q.secao.hx), Math.round(q.secao.hy), Math.round((L || 0) * 100)].join("x"),
        rotulo: "Pilar " + (q.marca || q.id) + (q.lance ? ", de " + fmt(q.lance.base, 2) + " a " + fmt(q.lance.topo, 2) + " m" : "") + " (" + fmt(q.secao.hx, 0) + " × " + fmt(q.secao.hy, 0) + ")" });
    });
    return out;
  }
  function achar(pac, ref) { return pecas(pac).filter(function (p) { return p.ref === ref; })[0] || null; }
  function listar(pac) { return pecas(pac).map(function (p) { return { ref: p.ref, tipo: p.tipo, rotulo: p.rotulo }; }); }

  /* o mesmo motor do Calcular, com os mesmos dados de entrada, e o fixo por cima */
  function redimensionar(p, fixo, fatias) {
    if (p.tipo === "viga") return VG().dimensionarTramo(p.t.e, { fixo: fixo });
    var opc = copia(p.q.opcUsada); opc.fixo = fixo; delete opc.fatiado; if (fatias) opc.fatias = fatias;
    var novo = CP().dimensionarPilar(p.q.e, opc);
    ["lance", "marca"].forEach(function (k) { if (p.q[k] !== undefined) novo[k] = p.q[k]; });
    return novo;
  }
  function detalhar(pac, p, res) {
    var caa = pac.projeto && pac.projeto.caa, det;
    if (p.tipo === "viga") { det = DT().detalharDeAnalise(pac.an, { vigas: [{ id: p.v.id, marca: p.v.marca, tramos: [res] }] }, { pilares: [] }, [], { caa: caa }); return det.vigas[0] || null; }
    det = DT().detalharDeAnalise(pac.an, { vigas: [] }, { pilares: [res] }, [], { caa: caa }); return det.pilares[0] || null;
  }
  function verificacoesDe(p, res) {
    var l = p.tipo === "viga" ? arr(res.verificacoes) : arr(res.verificacoesFixo);
    return l.map(function (v) { return { nome: v.nome, valor: v.valor }; });
  }
  /* ⚠ o que só o detalhamento descobre (a barra de cima não ancora na largura do apoio). O automático pode já vir com essa
   * falha; o ferro da pessoa não pode criá-la nem piorá-la: a bitola maior precisa de mais apoio e passava calada */
  function falhasDoDet(det, autoDet) {
    return arr(det && det.falhas).filter(function (f) { return !arr(autoDet && autoDet.falhas).some(function (a) { return a.nome === f.nome && a.valor >= f.valor - 1e-9; }); });
  }
  function atendeDe(res) { return !!(res && res.ok !== false && res.atende !== false); }

  function conferir(pac, ref, fixo) {
    var p = achar(pac, ref);
    if (!p) return { ok: false, motivo: "Essa peça não está no último Calcular. Calcule a estrutura de novo." };
    var res = redimensionar(p, fixo), det = res.ok === false ? null : detalhar(pac, p, res);
    var autoRes = p.tipo === "viga" ? p.t : p.q, autoDet = detalhar(pac, p, autoRes);
    if (res.ok === false) return { ok: false, motivo: res.motivo || "O motor não fechou com esses ferros.", peca: p, auto: { res: autoRes, det: autoDet } };
    /* o que o motor já reprovou com o mesmo nome não entra de novo */
    var vs = verificacoesDe(p, res), fd = falhasDoDet(det, autoDet).filter(function (f) { return !vs.some(function (v) { return v.nome === f.nome; }); });
    return { ok: true, peca: p, res: res, det: det, atende: atendeDe(res) && !!det && det.ok && !fd.length, verificacoes: vs.concat(fd), avisosDet: arr(det && det.falhas).map(function (f) { return f.nome + " = " + fmt(f.valor, 2) + " (> 1)" + (fd.indexOf(f) < 0 ? ": já é assim no automático; alargue o apoio ou use bitola menor." : "."); }), auto: { res: autoRes, det: autoDet } };
  }

  /* ------------------------------------------------------------ opções prontas
   * Busca simples e conferida: para cada bitola principal, o MENOR número de barras que o motor aprova em cada posição e o
   * MAIOR espaçamento de estribo; monta as combinações, confere cada uma inteira e mede no detalhamento. Daí saem três
   * escolhas com critério claro. ⚠ Nada entra na lista sem passar no mesmo motor do Calcular. */
  var BITOLAS_L = [8, 10, 12.5, 16, 20], PASSOS = [30, 25, 22.5, 20, 17.5, 15, 12.5, 10, 7.5];
  function medir(fixo, det) {
    var bit = [], barras = 0;
    det.posicoes.forEach(function (p) { if (bit.indexOf(p.phi) < 0) bit.push(p.phi); barras += p.qtd || 0; });
    return { fixo: fixo, kg: det.tabela.totalKg, bitolas: bit.sort(function (a, b) { return a - b; }), nPos: det.posicoes.length, nBarras: barras };
  }
  function ordem(chaves) { return function (a, b) { for (var i = 0; i < chaves.length; i++) { var x = chaves[i](a), y = chaves[i](b); if (Math.abs(x - y) > 1e-6) return x - y; } return 0; }; }
  function kgDe(o) { return o.kg; }
  function nBit(o) { return o.bitolas.length; }
  function nPos(o) { return o.nPos; }
  function nBar(o) { return o.nBarras; }
  /* cada opção só aparece se ENTREGA o que o nome diz em relação ao automático */
  var CRITERIOS = [
    ["economica", "Menos aço", [kgDe, nBit, nPos], function (o, a) { return o.kg < a.kg - 0.05; }],
    ["bitolas", "Poucas bitolas", [nBit, kgDe, nPos], function (o, a) { return nBit(o) < nBit(a) || (nBit(o) === nBit(a) && o.kg < a.kg - 0.05); }],
    ["facil", "Mais fácil de armar", [nPos, nBar, kgDe], function (o, a) { return o.nPos < a.nPos || (o.nPos === a.nPos && o.nBarras < a.nBarras); }]];
  function igual(a, b) { return Math.abs(a.kg - b.kg) < 0.005 && a.nPos === b.nPos && a.nBarras === b.nBarras && a.bitolas.join() === b.bitolas.join(); }
  /* ⚠ "poucas bitolas" ou "fácil" não podem custar muito mais aço que o automático: acima de 15 % a opção não presta */
  function escolher(auto, todas) {
    var cands = todas.filter(function (o) { return o.kg <= 1.15 * auto.kg + 0.05; });
    var out = [{ id: "auto", nome: "Automático", fixo: null, kg: auto.kg, bitolas: auto.bitolas, nPos: auto.nPos, nBarras: auto.nBarras }];
    CRITERIOS.forEach(function (c) {
      var l = cands.filter(function (o) { return c[3](o, auto); }).sort(ordem(c[2])), i;
      for (i = 0; i < l.length; i++) {
        if (out.some(function (o) { return igual(o, l[i]); })) continue;
        var o = copia(l[i]); o.id = c[0]; o.nome = c[1]; out.push(o); return;
      }
    });
    return out;
  }
  /* viga (e baldrame): passa(fixo) → o motor aprova?; avaliar(fixo) → medida (ou null); topo = grupos de barra em cima,
   * cada um uma lista (na viga, um apoio por grupo; no baldrame, os dois juntos, porque a tela tem um campo só) */
  function buscarViga(passa, avaliar, topo) {
    var estribos = [], cands = [];
    function menorN(grupos, phi) {
      for (var n = 2; n <= 5; n++) {   /* mais que 5 barras numa posição é ferro demais para o armador: passa para a bitola de cima */ var f = {}; grupos.forEach(function (g) { f[g] = { n: n, phi: phi }; }); if (passa(f)) return n; }
      return 0;
    }
    function maiorS(phi, sPontas) {
      for (var i = 0; i < PASSOS.length; i++) { var e = { phi: phi, s: PASSOS[i] }; if (sPontas) { if (PASSOS[i] < sPontas) return 0; e.sPontas = sPontas; } if (passa({ estribo: e })) return PASSOS[i]; }
      return 0;
    }
    [5, 6.3, 8].forEach(function (phiT) {
      if (estribos.length >= 4) return;   /* φ 8 só quando 5 e 6,3 não fecham */
      var su = maiorS(phiT); if (!su) return;
      estribos.push({ phi: phiT, s: su });
      var sm = maiorS(phiT, su);
      estribos.push(sm > su ? { phi: phiT, s: sm, sPontas: su, zonas: true } : { phi: phiT, s: su, repetido: true });
    });
    BITOLAS_L.forEach(function (phi) {
      var base = {}, n = menorN(["positivo"], phi); if (!n) return;
      base.positivo = { n: n, phi: phi };
      for (var t = 0; t < topo.length; t++) { var nt = menorN(topo[t], phi); if (!nt) return; topo[t].forEach(function (g) { base[g] = { n: nt, phi: phi }; }); }
      estribos.forEach(function (es) {
        if (es.repetido) return;
        /* porta-estribo: a mais fina que amarra (nas pontas variadas) ou a mesma bitola das outras (menos bitolas) */
        var fina = Math.max(es.phi > 6.3 ? 8 : 6.3, 6.3);
        (phi === fina ? [fina] : [fina, phi]).forEach(function (porta) {
          if (porta < es.phi) return;
          var f = copia(base); f.porta = { n: 2, phi: porta }; f.estribo = { phi: es.phi, s: es.s }; if (es.sPontas) f.estribo.sPontas = es.sPontas;
          var m = avaliar(f); if (m) cands.push(m);
        });
      });
    });
    return cands;
  }
  function buscarPilar(p, passa, avaliar) {
    var cands = [], asAuto = (p.q.armadura && p.q.armadura.AsEf) || 0;
    [10, 12.5, 16, 20].forEach(function (phi) {
      var melhor = null, combos = [], nx, ny, i, a1 = Math.PI * phi * phi / 400;
      for (nx = 0; nx <= 3; nx++) for (ny = 0; ny <= 3; ny++) {
        var as = (4 + 2 * (nx + ny)) * a1;
        /* muito abaixo do aço que o automático pôs não passa: nem tenta (cada conferência de pilar custa caro) */
        if (as >= 0.5 * asAuto && as <= 2 * asAuto + 4 * a1) combos.push({ nx: nx, ny: ny, phi: phi });
      }
      combos.sort(function (a, b) { return (a.nx + a.ny) - (b.nx + b.ny) || Math.abs(a.nx - a.ny) - Math.abs(b.nx - b.ny); });
      for (i = 0; i < combos.length && !melhor; i++) if (passa(combos[i])) melhor = combos[i];
      if (!melhor) return;
      /* estribo: o maior espaçamento do item 18.4.3 (20 cm, menor lado, 12 φ); o motor confirma */
      var teto = Math.min(20, p.q.secao.hx, p.q.secao.hy, 1.2 * phi), s = PASSOS.filter(function (x) { return x <= teto + 1e-9; })[0];
      if (!s) return;
      [5, 6.3].forEach(function (phiT) { var f = copia(melhor); f.phiT = phiT; f.s = s; var m = avaliar(f); if (m) cands.push(m); });
    });
    return cands;
  }
  function otimizar(pac, ref) {
    var p = achar(pac, ref);
    if (!p) return { ok: false, motivo: "Essa peça não está no último Calcular. Calcule a estrutura de novo." };
    var autoRes = p.tipo === "viga" ? p.t : p.q, autoDet = detalhar(pac, p, autoRes);
    if (!atendeDe(autoRes) || !autoDet || !autoDet.ok) return { ok: false, motivo: "Essa peça não atende nem no automático: mude a seção e calcule de novo." };
    /* o pilar integra a seção em menos fatias na busca (o resultado é o mesmo na terceira casa e a conta cai a um quarto);
     * quem escolhe uma opção passa pelo Calcular, que confere com a precisão normal */
    function passa(f) { return atendeDe(redimensionar(p, f, 24)); }
    function avaliar(f) { var r = redimensionar(p, f, 60); if (!atendeDe(r)) return null; var d = detalhar(pac, p, r); return d && d.ok && !falhasDoDet(d, autoDet).length ? medir(f, d) : null; }
    var cands;
    if (p.tipo === "viga") { var tr = p.t.trechos, topo = []; if (tr.negEsq && tr.negEsq.barras) topo.push(["negEsq"]); if (tr.negDir && tr.negDir.barras) topo.push(["negDir"]); cands = buscarViga(passa, avaliar, topo); }
    else cands = buscarPilar(p, passa, avaliar);
    return { ok: true, opcoes: escolher(medir(null, autoDet), cands) };
  }
  function rotuloOpcao(o) {
    return o.nome + ": " + fmt(o.kg, 1) + " kg, bitolas " + o.bitolas.map(function (b) { return fmt(b, b % 1 ? 1 : 0); }).join(" e ") + ", " + o.nPos + " posições";
  }

  /* ------------------------------------------------------------ guardar e aplicar */
  function obraAtual() { var G = global.Gestao; return String((G && G._bimSel) || "geral"); }
  function chave(obra) { return "orcapro:conc:ferros:" + (obra || "geral"); }
  function vazio() { return { v: 1, pecas: {} }; }
  function ler(st, obra) {
    try { var d = JSON.parse((st && st.getItem(chave(obra))) || "null"); return d && d.v === 1 && d.pecas && typeof d.pecas === "object" ? d : vazio(); } catch (e) { return vazio(); }
  }
  function gravar(st, obra, dados) { try { st.setItem(chave(obra), JSON.stringify(dados)); return true; } catch (e) { return false; } }
  /* fixo = null volta a peça ao automático */
  function definir(dados, pac, ref, fixo) {
    var d = dados || vazio(), p = achar(pac, ref);
    if (!fixo) delete d.pecas[ref]; else if (p) d.pecas[ref] = { sig: p.sig, fixo: fixo };
    return d;
  }

  function aplicar(pac, dados) {
    var out = { pac: pac, aplicados: [], ignorados: [] }, m = dados && dados.pecas;
    if (!pac || !m || !Object.keys(m).length) return out;
    var vigas = arr(pac.dv && pac.dv.vigas).slice(), pilares = arr(pac.dp && pac.dp.pilares).slice(), lista = pecas(pac);
    Object.keys(m).forEach(function (ref) {
      var p = lista.filter(function (x) { return x.ref === ref; })[0], g = m[ref];
      if (!p) { out.ignorados.push({ ref: ref, rotulo: ref, motivo: "a peça não está mais no cálculo" }); return; }
      if (g.sig !== p.sig) { out.ignorados.push({ ref: ref, rotulo: p.rotulo, motivo: "a seção ou o vão mudou desde a escolha" }); return; }
      var res = redimensionar(p, g.fixo);
      if (!atendeDe(res)) { out.ignorados.push({ ref: ref, rotulo: p.rotulo, motivo: res.ok === false ? res.motivo : "com o cálculo atual esses ferros não atendem" + (res.governa && typeof res.governa === "string" ? " (" + res.governa + ")" : "") }); return; }
      var fd = p.tipo === "viga" ? falhasDoDet(detalhar(pac, p, res), detalhar(pac, p, p.t)) : [];
      if (fd.length) { out.ignorados.push({ ref: ref, rotulo: p.rotulo, motivo: "com o cálculo atual esses ferros não atendem (" + fd[0].nome + ")" }); return; }
      if (p.tipo === "viga") {
        var i = vigas.indexOf(p.v); if (i < 0) i = vigas.map(function (v) { return v.id; }).indexOf(p.v.id);
        var nv = copia(vigas[i]); nv.tramos = arr(nv.tramos).slice(); nv.tramos[p.i] = res;
        nv.aproveitamento = Math.max.apply(null, nv.tramos.map(function (t) { return t.aproveitamento || 0; }));
        nv.atende = nv.ok !== false && nv.aproveitamento <= 1 + 1e-9; vigas[i] = nv;
      } else pilares[p.i] = res;
      out.aplicados.push({ ref: ref, rotulo: p.rotulo });
    });
    if (out.aplicados.length) {
      var novo = copia(pac);
      if (pac.dv) { novo.dv = copia(pac.dv); novo.dv.vigas = vigas; }
      if (pac.dp) { novo.dp = copia(pac.dp); novo.dp.pilares = pilares; }
      delete novo.det;
      out.pac = novo;
    }
    return out;
  }

  var ConcEdita = { otimizar: otimizar, buscarViga: buscarViga, escolher: escolher, medir: medir, rotuloOpcao: rotuloOpcao, achar: achar, obraAtual: obraAtual, listar: listar, conferir: conferir, aplicar: aplicar, ler: ler, gravar: gravar, definir: definir, chave: chave };
  global.ConcEdita = ConcEdita;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcEdita;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
