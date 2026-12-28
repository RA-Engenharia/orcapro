/* =====================================================================
 * rvisometrico.js — o ISOMÉTRICO DETALHADO no link (celular, tablet, RA). Motor puro: sem DOM, sem THREE.
 *
 * Pedido do dono (26/12/2026): na obra, a rede tem que aparecer como no isométrico, com a etiqueta de cada tubo
 * (DN e caimento), o comprimento cotado, o nome de cada conexão e a altura das pontas em relação ao piso.
 *
 * ⚠ Nada aqui calcula engenharia: o DN e o caimento são os do modelo (o mesmo texto da etiqueta da planta,
 * js/hidetiquetas.js), a conexão é a que a rede do computador resolveu (js/biminst.js rede) e o resto é medida.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function br(v, c) { return v.toFixed(c).replace(".", ","); }
  /* medidas de DESENHO (metros): o que é curto demais não leva texto, e a linha de cota fica afastada do tubo */
  var K = { minTag: 0.25, minCota: 0.25, afasta: 0.14, minAltura: 0.1, tol: 0.02 };

  function dist(a, b) { var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z; return Math.sqrt(dx * dx + dy * dy + dz * dz); }
  function v3(p) { return [p.x, p.y, p.z]; }
  function meio(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; }
  function pisoDe(y, niveis) {
    var c = null;
    arr(niveis).forEach(function (n) { var k = Number(n && n.cota); if (isFinite(k) && k <= y + 0.05 && (c === null || k > c)) c = k; });
    return c === null ? 0 : c;
  }
  function textoTubo(estado, t) {
    var E = dep("HidEtiquetas", "./hidetiquetas.js"), s = null;
    if (E && E.textoItem) { try { s = E.textoItem(estado, t.id, "tubo:dn", {}); } catch (e) { s = null; } }
    if (!s || s === "?") s = t.dn != null ? "Ø" + t.dn : "DN a confirmar";
    return s;
  }

  /* opcoes: { avaliarFam, niveis:[{nome,cota}], sisFora:{agua_fria:true…} }
     devolve { tags:[{p, txt, tipo:'tubo'|'peca'|'altura', sis, prio}], cotas:[{a, b, de, ate, p, txt, sis}] } em metros do modelo;
     a-b é a linha de cota e de/ate são os pontos medidos (as linhas de chamada) */
  function montar(estado, opcoes) {
    var o = opcoes || {}, tags = [], cotas = [], fora = o.sisFora || {};
    var BI = dep("BimInst", "./biminst.js"), inst = (estado && estado.instalacoes) || {};
    var trechos = arr(inst.trechos).filter(function (t) { return t && t.p1 && t.p2 && !fora[t.sistema]; });
    if (!trechos.length) return { tags: tags, cotas: cotas };

    trechos.forEach(function (t) {
      var L = dist(t.p1, t.p2); if (L < K.minTag) return;
      var a = v3(t.p1), b = v3(t.p2), m = meio(a, b);
      tags.push({ p: m, txt: textoTubo(estado, t), tipo: "tubo", sis: t.sistema, prio: 3 + L });
      if (L < K.minCota) return;
      /* tubo deitado: a cota desce; tubo em pé: a cota vai para o lado — assim ela nunca fica dentro do próprio tubo */
      var empe = Math.abs(t.p2.y - t.p1.y) > 0.8 * L, d = empe ? [K.afasta, 0, 0] : [0, -K.afasta, 0];
      var ca = [a[0] + d[0], a[1] + d[1], a[2] + d[2]], cb = [b[0] + d[0], b[1] + d[1], b[2] + d[2]];
      cotas.push({ a: ca, b: cb, de: a, ate: b, p: meio(ca, cb), txt: br(L, 2) + " m", sis: t.sistema });
    });

    var rede = null;
    if (BI && BI.rede) { try { rede = BI.rede(estado, o.avaliarFam || function () { return null; }); } catch (e) { rede = null; } }
    arr(rede && rede.conexoes).forEach(function (c) {
      if (!c || c.soQto || fora[c.sistema] || !isFinite(+c.x)) return;
      var dn = c.dn ? " Ø" + c.dn + (c.dn2 ? " × " + c.dn2 : "") : "";
      tags.push({ p: [+c.x, +c.y, +c.z], txt: String(c.nome || c.tipo || "Conexão") + dn, tipo: "peca", sis: c.sistema, prio: 2 });
    });
    arr(rede && rede.acessorios).forEach(function (a) {
      var A = BI.ACESSORIOS && BI.ACESSORIOS[a.acessorio], p = a.centro;
      if (!A || !p || fora[a.sistema]) return;
      tags.push({ p: v3(p), txt: A.nome + (a.dn ? " Ø" + a.dn : ""), tipo: "peca", sis: a.sistema, prio: 2.5 });
    });
    arr(inst.pecas).forEach(function (pc) {
      var P = BI && BI.PECAS && BI.PECAS[pc.peca], p = pc.p || pc;
      if (!P || !isFinite(+p.x) || !isFinite(+p.z) || (pc.sistema && fora[pc.sistema])) return;
      tags.push({ p: [+p.x, num(p.y, 0), +p.z], txt: P.nome, tipo: "peca", sis: pc.sistema || "", prio: 2.2 });
    });

    /* altura das pontas: a ponta que só um tubo usa é onde a louça, o registro ou a espera se ligam */
    var pontas = [], vistas = [];
    trechos.forEach(function (t) { pontas.push({ p: t.p1, t: t }, { p: t.p2, t: t }); });
    pontas.forEach(function (q, i) {
      var s = q.t.sistema;
      if (s !== "agua_fria" && s !== "agua_quente" && s !== "esgoto") return;
      var usada = pontas.some(function (r, j) { return j !== i && dist(r.p, q.p) <= K.tol; });
      if (usada) return;
      var piso = pisoDe(q.p.y, o.niveis), h = q.p.y - piso;
      if (h < K.minAltura) return;
      if (vistas.some(function (v) { return dist(v, q.p) <= 0.1; })) return;
      vistas.push(q.p);
      var topo = v3(q.p), pe = [q.p.x, piso, q.p.z], txt = "h = " + Math.round(h * 100) + " cm";
      tags.push({ p: topo, txt: txt, tipo: "altura", sis: s, prio: 1.5 });
      cotas.push({ a: pe, b: topo, de: pe, ate: topo, p: meio(pe, topo), txt: "", sis: s });
    });
    return { tags: tags, cotas: cotas };
  }

  var RvIsometrico = { montar: montar, K: K };
  global.RvIsometrico = RvIsometrico;
  if (typeof module !== "undefined" && module.exports) module.exports = RvIsometrico;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
