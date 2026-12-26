/* =====================================================================
 * bimtuboarraste.js — O TUBO DE VERDADE ENQUANTO SE ARRASTA (25/12/2026). Global: BimTuboArraste. ES5.
 *
 * PEDIDO (25/12/2026): "quando a gente estiver movimentando o tubo, quando eu estiver puxando o mouse, ele estiver mostrando já o desenho do
 * tubo... ele fica mostrando só a quantidade, mas ele não mostra. É só depois que você puxa que ele mostra."
 *
 * ⚠ O DEFEITO: a prévia do arraste (js/biminstarr.js → BIM.editarPreviaInst) só existia na cena 3D. Na PLANTA e no CORTE, arrastando ou esticando
 * um tubo, a tela mostrava apenas o rótulo com a distância; o tubo só aparecia depois de soltar. Este módulo desenha o RESULTADO do arraste por
 * cima da vista ativa (planta, corte ou 3D), com a largura do diâmetro externo, a cor do sistema, os nós onde nascem as conexões e o
 * comprimento/DN/caimento junto do cursor. Também serve à ponta puxada do Aparar/Estender (js/hidcantoui.js) e à alça "+".
 *
 *   PURO (Node, tools/test-bimtuboarraste.js):
 *     quadro(estado, ops, o)          → { tubos:[{ id, p1, p2, dn, sistema, material, de, cor, L, Lh, decl, vertical, novo, L0 }], nos:[{x,y,z,de,cor}], marcas }
 *     translado(estado, ids, d, pt)   → as ops "ingênuas" do arraste (o que se desenha quando o motor RECUSA: a pessoa vê onde estava tentando pôr)
 *     medida(t)                       → "DN 50 · 2,35 m (+0,30) · caimento 2 %"
 *   TELA: desenhar(quadro, { erro }) / limpar() — um SVG só, recortado na vista ativa, que não recebe o mouse.
 * ===================================================================== */
(function (global) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var TOL = 0.02;   /* hid:ok duas pontas no mesmo lugar (m), o mesmo da prévia do traço (js/bimtuboprevia.js TOL_PT) */
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok 0,1 mm
  function cp(p) { return { x: num(p.x, 0), y: num(p.y, 0), z: num(p.z, 0) }; }
  function d3(a, b) { return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2) + Math.pow(b.z - a.z, 2)); }
  function dH(a, b) { return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.z - a.z, 2)); }
  function br(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  function trechosDe(estado) { return arr(estado && estado.instalacoes && estado.instalacoes.trechos); }

  /* a cor é UMA pergunta só (tela e prancha): js/bimcoreshid.js quando carregado; senão a do sistema */
  function corDe(t, sistemas) {
    var C = dep("HidCores", "./bimcoreshid.js"); if (C && C.doTrecho) return C.doTrecho(t);
    var S = sistemas && sistemas[t.sistema]; return (S && S.cor) || "#2d6a9c";
  }

  function descrever(t, o) {
    var I = o.BimInst || dep("BimInst", "./biminst.js"), TP = o.previa || dep("BimTuboPrevia", "./bimtuboprevia.js");
    var sistemas = (I && I.SISTEMAS) || {}, materiais = (I && I.MATERIAIS) || {};
    var p1 = cp(t.p1), p2 = cp(t.p2), L = d3(p1, p2), Lh = dH(p1, p2);
    var de = TP && TP.deTubo ? TP.deTubo(t, o.geo || dep("HidGeo", "./biminstgeo.js"), materiais) : Math.max(0.01, num(t.dn, 20) / 1000);   // hid:ok DN em mm → m
    var vertical = Lh <= TOL, S = sistemas[t.sistema] || {};
    /* caimento: só quem escoa por gravidade (ou quem de fato ficou inclinado); positivo = desce de p1 para p2 (o sentido do escoamento) */
    var decl = null;
    if (!vertical && (S.gravidade || Math.abs(p1.y - p2.y) > 0.001)) decl = (p1.y - p2.y) / Lh * 100;   // hid:ok % ; 1 mm
    return { id: t.id, sistema: t.sistema, dn: t.dn, material: t.material, p1: p1, p2: p2, L: L, Lh: Lh, de: de, cor: corDe(t, sistemas), vertical: vertical, decl: decl, gravidade: !!S.gravidade };
  }

  /* o RESULTADO das ops de um arraste: os tubos que mudam (ou nascem), os nós em que se encontram e as peças que andam */
  function quadro(estado, ops, o) {
    o = o || {};
    var antes = {}, mudou = {}, apagado = {}, tubos = [], marcas = [];
    trechosDe(estado).forEach(function (t) { antes[t.id] = t; });
    arr(ops).forEach(function (op) {
      if (!op) return;
      if (op.op === "trecho" && op.p1 && op.p2) { mudou[op.id] = op; delete apagado[op.id]; }
      else if (op.op === "apagar") arr(op.ids || [op.id]).forEach(function (i) { apagado[i] = 1; delete mudou[i]; });
      else if ((op.op === "mover" || op.op === "peca") && isFinite(Number(op.cx != null ? op.cx : op.x))) marcas.push({ id: op.id, x: num(op.cx != null ? op.cx : op.x, 0), y: num(op.y, 0), z: num(op.cz != null ? op.cz : op.z, 0) });
    });
    Object.keys(mudou).forEach(function (id) {
      var v = antes[id], n = mudou[id], t = descrever({ id: id, sistema: n.sistema || (v && v.sistema), dn: n.dn != null ? n.dn : (v && v.dn), material: n.material || (v && v.material), larg: n.larg, p1: n.p1, p2: n.p2 }, o);
      t.novo = !v; t.L0 = v ? d3(v.p1, v.p2) : null;
      /* tubo que a op só reescreve igual (o motor devolve o trecho inteiro) não é desenhado: senão a prévia pinta a rede toda */
      if (v && d3(v.p1, t.p1) < 0.001 && d3(v.p2, t.p2) < 0.001 && num(v.dn, 0) === num(t.dn, 0)) return;   // hid:ok 1 mm
      tubos.push(t);
    });
    var parados = trechosDe(estado).filter(function (t) { return !mudou[t.id] && !apagado[t.id]; });
    var nos = [], visto = {};
    tubos.forEach(function (t) {
      [t.p1, t.p2].forEach(function (p) {
        var k = t.sistema + "|" + Math.round(p.x * 50) + "," + Math.round(p.y * 50) + "," + Math.round(p.z * 50); if (visto[k]) return;   // hid:ok célula de 2 cm
        var liga = tubos.concat(parados).some(function (u) { return u.id !== t.id && u.sistema === t.sistema && u.p1 && u.p2 && (d3(u.p1, p) <= TOL || d3(u.p2, p) <= TOL || noMeio(u, p)); });
        if (liga) { visto[k] = 1; nos.push({ x: p.x, y: p.y, z: p.z, de: t.de, cor: t.cor }); }
      });
    });
    return { tubos: tubos, nos: nos, marcas: marcas };
  }
  function noMeio(u, p) {
    var vx = u.p2.x - u.p1.x, vy = u.p2.y - u.p1.y, vz = u.p2.z - u.p1.z, L2 = vx * vx + vy * vy + vz * vz; if (L2 <= TOL * TOL) return false;
    var k = ((p.x - u.p1.x) * vx + (p.y - u.p1.y) * vy + (p.z - u.p1.z) * vz) / L2; if (k <= 0 || k >= 1) return false;
    return d3({ x: u.p1.x + vx * k, y: u.p1.y + vy * k, z: u.p1.z + vz * k }, p) <= TOL;
  }

  /* o arraste cru dos tubos escolhidos (só para DESENHAR quando o motor recusa): nada daqui é gravado */
  function translado(estado, ids, d, ponta) {
    var q = {}; arr(ids).forEach(function (i) { q[String(i).replace(/^edit:/, "")] = 1; });
    function mais(p) { return { x: r4(p.x + num(d.x, 0)), y: r4(p.y + num(d.y, 0)), z: r4(p.z + num(d.z, 0)) }; }
    return trechosDe(estado).filter(function (t) { return q[t.id]; }).map(function (t) {
      return { op: "trecho", id: t.id, sistema: t.sistema, dn: t.dn, material: t.material, p1: ponta && ponta !== "p1" ? cp(t.p1) : mais(t.p1), p2: ponta && ponta !== "p2" ? cp(t.p2) : mais(t.p2) };
    });
  }

  function medida(t) {
    if (!t) return "";
    var s = "DN " + t.dn + " · " + br(t.L, 2) + " m";
    if (t.L0 != null && Math.abs(t.L - t.L0) >= 0.005) s += " (" + (t.L > t.L0 ? "+" : "−") + br(Math.abs(t.L - t.L0), 2) + ")";   // hid:ok meio cm
    if (t.vertical) s += " · vertical";
    else if (t.decl != null) {
      if (Math.abs(t.decl) < 0.05) s += t.gravidade ? " · sem caimento" : "";   // hid:ok
      else s += t.decl > 0 || !t.gravidade ? " · caimento " + br(Math.abs(t.decl), 1) + " %" : " · SOBE " + br(Math.abs(t.decl), 1) + " % contra o escoamento";
    }
    return s;
  }

  /* ---------------------------------------------------------------- a tela */
  function vistaAtiva() { return typeof document === "undefined" ? null : document.querySelector('.bim-tela[data-ativa="1"]'); }
  function projetor() { var K = global.BimInstCon; return K && K._projetor ? K._projetor() : null; }
  function escuro(hex) {
    var m = /^#([0-9a-f]{6})$/i.exec(String(hex || "")); if (!m) return "#123";
    var n = parseInt(m[1], 16), f = 0.55; return "rgb(" + Math.round((n >> 16) * f) + "," + Math.round(((n >> 8) & 255) * f) + "," + Math.round((n & 255) * f) + ")";   // hid:ok contorno 45 % mais escuro
  }
  /* quantos pixels vale 1 m em volta de p: o maior dos três eixos (na planta e no corte um deles é de topo e mede zero) */
  function pxPorM(pr, p, q) {
    var m = 0;
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (v) {
      var a = pr({ x: p.x + v[0], y: p.y + v[1], z: p.z + v[2] }); if (a && q) m = Math.max(m, Math.sqrt(Math.pow(a.x - q.x, 2) + Math.pow(a.y - q.y, 2)));
    });
    return m;
  }
  var _el = null, _seq = 0, _ultimo = null;
  function camada() {
    if (_el && _el.parentNode) return _el;
    _el = document.createElementNS(NS, "svg"); _el.setAttribute("class", "bim-tubo-arraste"); _el.setAttribute("aria-hidden", "true");
    _el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:38;pointer-events:none;display:none"; document.body.appendChild(_el);
    return _el;
  }
  function cria(pai, tag, at, txt) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (txt != null) e.textContent = txt; pai.appendChild(e); return e; }

  function limpar() { _ultimo = null; if (!_el) return; _el.style.display = "none"; while (_el.firstChild) _el.removeChild(_el.firstChild); }

  /* desenha o quadro por cima da vista ativa. o.erro = o motor recusou (tracejado vermelho no contorno); o.pr/o.vista para os testes */
  function desenhar(q, o) {
    o = o || {};
    if (typeof document === "undefined") return 0;
    var pr = o.pr || projetor(), vista = o.vista || vistaAtiva();
    if (!q || !pr || !vista || !(q.tubos.length || q.marcas.length)) { limpar(); return 0; }
    var el = camada(); while (el.firstChild) el.removeChild(el.firstChild);
    var R = vista.getBoundingClientRect(), idc = "bta-clip-" + (++_seq);
    var cl = cria(cria(el, "defs", {}), "clipPath", { id: idc }); cria(cl, "rect", { x: R.left, y: R.top, width: R.width, height: R.height });
    var g = cria(el, "g", { "clip-path": "url(#" + idc + ")" }), n = 0, medidas = [];
    q.tubos.forEach(function (t) {
      var a = pr(t.p1), b = pr(t.p2); if (!a || !b || a.atras || b.atras) return;
      var m = { x: (t.p1.x + t.p2.x) / 2, y: (t.p1.y + t.p2.y) / 2, z: (t.p1.z + t.p2.z) / 2 }, w = Math.max(3, t.de * pxPorM(pr, m, pr(m)));   // hid:ok 3 px: o tubo nunca some no zoom longe
      var borda = o.erro ? "#c62828" : escuro(t.cor), comum = { "data-trecho": t.id, "data-de": t.de, "data-comp": r4(t.L), "data-cor": t.cor, "data-largura": r4(w) };
      function com(extra) { var at = {}; Object.keys(comum).forEach(function (k) { at[k] = comum[k]; }); Object.keys(extra).forEach(function (k) { at[k] = extra[k]; }); return at; }
      if (Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2)) < w / 2) {   /* de topo (a descida vista na planta): o anel do tubo */
        cria(g, "circle", com({ cx: a.x, cy: a.y, r: Math.max(3, w / 2), fill: t.cor, "fill-opacity": 0.75, stroke: borda, "stroke-width": 2, "class": "bta-tubo bta-topo" }));   // hid:ok px
      } else {
        var lin = { x1: a.x, y1: a.y, x2: b.x, y2: b.y, "stroke-linecap": "butt" };
        var c1 = { stroke: borda, "stroke-width": w + 2.5, "class": "bta-borda" }; if (o.erro) c1["stroke-dasharray"] = "8 5";   // hid:ok px
        Object.keys(lin).forEach(function (k) { c1[k] = lin[k]; }); cria(g, "line", c1);
        var c2 = com({ stroke: t.cor, "stroke-width": w, "stroke-opacity": o.erro ? 0.5 : 0.92, "class": "bta-tubo" }); Object.keys(lin).forEach(function (k) { c2[k] = lin[k]; }); cria(g, "line", c2);
        if (w >= 7) { var c3 = { stroke: "#fff", "stroke-width": w * 0.22, "stroke-opacity": 0.55, "class": "bta-brilho" }; Object.keys(lin).forEach(function (k) { c3[k] = lin[k]; }); cria(g, "line", c3); }   // hid:ok volume do tubo
      }
      n++; medidas.push({ id: t.id, texto: medida(t) });
    });
    q.nos.forEach(function (k) {
      var p = pr(k); if (!p || p.atras) return; var w = Math.max(4, k.de * pxPorM(pr, k, p));   // hid:ok px
      cria(g, "circle", { cx: p.x, cy: p.y, r: w * 0.66, fill: k.cor, stroke: o.erro ? "#c62828" : escuro(k.cor), "stroke-width": 1.5, "class": "bta-no" });   // hid:ok bolsa ~1,3 × DE
    });
    q.marcas.forEach(function (k) {
      var p = pr(k); if (!p || p.atras) return;
      cria(g, "circle", { cx: p.x, cy: p.y, r: 8, fill: "rgba(56,189,248,.35)", stroke: "#0b5d80", "stroke-width": 1.5, "class": "bta-peca" }); n++;   // hid:ok px
    });
    el.style.display = n ? "" : "none";
    _ultimo = { tubos: n, medidas: medidas, erro: !!o.erro };
    return n;
  }

  var API = { quadro: quadro, translado: translado, medida: medida, desenhar: desenhar, limpar: limpar, ultimo: function () { return _ultimo; }, TOL: TOL };
  global.BimTuboArraste = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
