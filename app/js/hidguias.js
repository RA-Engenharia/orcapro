/* =====================================================================
 * hidguias.js — ALINHAMENTO COM LINHA-GUIA no traçado à mão (25/12/2026). Global: HidGuias. ES5, motor puro + o desenho da guia.
 *
 * PEDIDO (25/12/2026): "se eu estiver puxando, ele entender que eu quero alinhar com tudo que está embaixo, alguma referência ali, eixo de parede e
 * tal... nossa ideia é deixar mais eficiente possível, mais intuitivo." Vale ao TRAÇAR e ao PUXAR; o encaixe é por PROXIMIDADE EM PIXELS; segurar Alt
 * suspende.
 *
 * ⚠ O QUE JÁ EXISTIA e continua: o pontinho azul da boca (js/hidselecaoui.js), o agarrar do tubo sob o cursor, o prolongamento do tubo do mesmo
 * sistema (js/biminstconectar.js) e o encaixe PARALELO do arraste (js/biminstarr.js). Faltava alinhar com o que está AO LADO ou EMBAIXO: o eixo de
 * outro tubo (qualquer sistema), a coluna, a boca da louça, a caixa, o eixo e a face da parede, o eixo da grade — e ver contra o quê.
 *
 *   referencias(estado, o)     → { linhas:[{ a, b, tipo, prio, rotulo, anc }], cotas:[{ y, rotulo, anc }] }  (o.conectores = BimInst.conectoresDoEstado)
 *   encaixar(cur, refs, o)     → { p:{x,z}, guias:[{ a, b, tipo, rotulo }] } | null    o = { tol (m), de, dir, fora:[ids] }
 *                                com de+dir (traço travado em ângulo, ponta puxada no eixo) o ponto NUNCA sai da direção: é o cruzamento dela com a guia
 *   cota(y, refs, tol)         → { y, rotulo, anc } | null    (corte: a mesma altura de outro tubo ou de uma boca)
 *   desenhar(guias, y) / limpar()  — as linhas tracejadas por cima da vista ativa (planta, corte, 3D)
 * ===================================================================== */
(function (global) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var ALC_EIXO = 6, ALC_PONTO = 12, ALC_PAREDE = 0.4;   // hid:ok alcance (m) das linhas de referência: quanto além do tubo, do ponto e da parede a guia ainda vale
  var PRIO = { boca: 0, caixa: 0, tubo: 1, coluna: 1, ponta: 2, eixoParede: 2, face: 3, eixo: 4 };
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok 0,1 mm
  function hd(a, b) { return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.z - a.z, 2)); }

  var SIS = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", gas: "gás", incendio: "incêndio", dreno: "dreno", piscina: "piscina" };
  function nomeTubo(t) { return "tubo " + (SIS[t.sistema] || t.sistema) + " DN " + t.dn; }

  function referencias(estado, o) {
    o = o || {};
    var L = [], C = [], visto = {}, ins = (estado && estado.instalacoes) || {}, fora = {};
    arr(o.fora).forEach(function (i) { fora[String(i).replace(/^edit:/, "")] = 1; });
    function linha(a, b, tipo, rotulo, anc) {
      if (hd(a, b) < 1e-6) return;
      var k = tipo + "|" + [a.x, a.z, b.x, b.z].map(function (v) { return Math.round(v * 500); }).join(",");   // hid:ok 2 mm: duas peças na mesma reta dão uma guia só
      if (visto[k]) return; visto[k] = 1;
      L.push({ a: { x: r4(a.x), z: r4(a.z) }, b: { x: r4(b.x), z: r4(b.z) }, tipo: tipo, prio: PRIO[tipo], rotulo: rotulo, anc: anc ? { x: anc.x, y: anc.y, z: anc.z } : null });
    }
    function ponto(p, tipo, rotulo) {
      linha({ x: p.x, z: p.z - ALC_PONTO }, { x: p.x, z: p.z + ALC_PONTO }, tipo, rotulo, p);
      linha({ x: p.x - ALC_PONTO, z: p.z }, { x: p.x + ALC_PONTO, z: p.z }, tipo, rotulo, p);
      if (isFinite(p.y)) C.push({ y: r4(p.y), rotulo: rotulo, anc: { x: p.x, y: p.y, z: p.z }, prio: PRIO[tipo], inst: p.famInst != null ? p.famInst : null });
    }
    arr(o.conectores).forEach(function (k) { if (!fora[k.famInst]) ponto(k, "boca", "na boca " + (k.nome ? "“" + k.nome + "”" : "da peça")); });
    arr(ins.pecas).forEach(function (p) { if (!fora[p.id] && isFinite(Number(p.x))) ponto(p, "caixa", "na caixa/ralo"); });
    arr(ins.trechos).forEach(function (t) {
      if (fora[t.id] || !t.p1 || !t.p2) return;
      var Lh = hd(t.p1, t.p2);
      if (Lh <= 0.02) { ponto({ x: t.p1.x, y: Math.max(t.p1.y, t.p2.y), z: t.p1.z }, "coluna", "na coluna do " + nomeTubo(t)); return; }   // hid:ok 2 cm: tubo em pé
      var ux = (t.p2.x - t.p1.x) / Lh, uz = (t.p2.z - t.p1.z) / Lh;
      linha({ x: t.p1.x - ux * ALC_EIXO, z: t.p1.z - uz * ALC_EIXO }, { x: t.p2.x + ux * ALC_EIXO, z: t.p2.z + uz * ALC_EIXO }, "tubo", "no eixo do " + nomeTubo(t), { x: t.p1.x, y: t.p1.y, z: t.p1.z });
      [t.p1, t.p2].forEach(function (p) { ponto(p, "ponta", "na ponta do " + nomeTubo(t)); });
    });
    var meia = num(o.de, 0.05) / 2;   // hid:ok raio do tubo que encosta na face (padrão 2,5 cm)
    arr(estado && estado.caixas).forEach(function (c) {
      if (c.tipo !== "parede" || !(c.comprimento > 0) || fora[c.id]) return;
      var co = Math.cos(c.rotY || 0), si = Math.sin(c.rotY || 0), ux = co, uz = -si, nx = -uz, nz = ux, h = c.comprimento / 2 + ALC_PAREDE, e = (c.espessura || 0) / 2;
      function lin(off, tipo, rotulo) { linha({ x: c.cx - ux * h + nx * off, z: c.cz - uz * h + nz * off }, { x: c.cx + ux * h + nx * off, z: c.cz + uz * h + nz * off }, tipo, rotulo, { x: c.cx + nx * off, y: null, z: c.cz + nz * off }); }
      lin(0, "eixoParede", "no eixo da parede");
      lin(e + meia, "face", "encostado na face da parede"); lin(-(e + meia), "face", "encostado na face da parede");
    });
    arr(estado && estado.eixos).forEach(function (x) { linha({ x: x.x0, z: x.z0 }, { x: x.x1, z: x.z1 }, "eixo", "no eixo " + x.nome, { x: x.x0, y: null, z: x.z0 }); });
    return { linhas: L, cotas: C };
  }

  /* pé da perpendicular de p sobre a reta de l; u = posição ao longo do segmento (0..1) */
  function pe(l, p) {
    var dx = l.b.x - l.a.x, dz = l.b.z - l.a.z, L2 = dx * dx + dz * dz, u = ((p.x - l.a.x) * dx + (p.z - l.a.z) * dz) / L2;
    var q = { x: l.a.x + dx * u, z: l.a.z + dz * u };
    return { x: q.x, z: q.z, u: u, d: hd(p, q) };
  }
  /* cruzamento da reta (o + t·v) com o segmento l → { x, z, t } | null (paralelas ou fora do alcance) */
  function cruza(o, v, l) {
    var dx = l.b.x - l.a.x, dz = l.b.z - l.a.z, den = v.x * dz - v.z * dx; if (Math.abs(den) < 1e-9) return null;
    var t = ((l.a.x - o.x) * dz - (l.a.z - o.z) * dx) / den, u = ((l.a.x - o.x) * v.z - (l.a.z - o.z) * v.x) / den;
    if (u < -0.001 || u > 1.001) return null;
    return { x: o.x + v.x * t, z: o.z + v.z * t, t: t };
  }
  function guia(l, p) {
    var a = l.anc ? { x: l.anc.x, y: l.anc.y, z: l.anc.z } : { x: l.a.x, y: null, z: l.a.z };
    return { a: a, b: { x: r4(p.x), z: r4(p.z) }, tipo: l.tipo, rotulo: l.rotulo };
  }

  function encaixar(cur, refs, o) {
    o = o || {};
    var tol = num(o.tol, 0.1), L = (refs && refs.linhas) || [], best = null;
    if (!(tol > 0)) return null;
    if (o.de && o.dir) {
      var dl = Math.sqrt(o.dir.x * o.dir.x + o.dir.z * o.dir.z); if (!(dl > 1e-9)) return null;
      var v = { x: o.dir.x / dl, z: o.dir.z / dl };
      L.forEach(function (l) {
        var q = cruza(o.de, v, l); if (!q || q.t < 0.02) return;   // hid:ok 2 cm: a própria origem não é alinhamento
        var d = hd(q, cur); if (d > tol) return;
        var s = d + l.prio * tol * 0.2; if (!best || s < best.s) best = { s: s, p: q, l: l };   // hid:ok prioridade: a boca ganha da face a 1/5 da tolerância
      });
      return best ? { p: { x: r4(best.p.x), z: r4(best.p.z) }, guias: [guia(best.l, best.p)] } : null;
    }
    var cands = [];
    L.forEach(function (l) { var f = pe(l, cur); if (f.u < -0.001 || f.u > 1.001 || f.d > tol) return; cands.push({ s: f.d + l.prio * tol * 0.2, p: f, l: l }); });   // hid:ok
    if (!cands.length) return null;
    cands.sort(function (a, b) { return a.s - b.s; });
    var c1 = cands[0], p = { x: c1.p.x, z: c1.p.z }, gs = [];
    var dx1 = c1.l.b.x - c1.l.a.x, dz1 = c1.l.b.z - c1.l.a.z, n1 = Math.sqrt(dx1 * dx1 + dz1 * dz1);
    for (var i = 1; i < cands.length; i++) {   /* segunda guia cruzando: o ponto fica no canto das duas */
      var l2 = cands[i].l, dx2 = l2.b.x - l2.a.x, dz2 = l2.b.z - l2.a.z, n2 = Math.sqrt(dx2 * dx2 + dz2 * dz2);
      if (Math.abs(dx1 * dz2 - dz1 * dx2) / (n1 * n2) < 0.42) continue;   // hid:ok seno de 25°: quase paralelas não fecham canto
      var q2 = cruza(c1.l.a, { x: dx1 / n1, z: dz1 / n1 }, l2); if (!q2 || hd(q2, cur) > tol * 1.6) continue;   // hid:ok o canto pode ficar até 1,6 × a tolerância
      p = { x: q2.x, z: q2.z }; gs.push(guia(l2, p)); break;
    }
    gs.unshift(guia(c1.l, p));
    return { p: { x: r4(p.x), z: r4(p.z) }, guias: gs };
  }

  function cota(y, refs, tol) {
    var best = null;
    arr(refs && refs.cotas).forEach(function (c) { var d = Math.abs(c.y - y); if (d > tol) return; var s = d + c.prio * tol * 0.2; if (!best || s < best.s) best = { s: s, c: c }; });   // hid:ok
    return best ? { y: best.c.y, rotulo: "na altura " + best.c.rotulo.replace(/^na |^encostado na /, "da ").replace(/^no /, "do "), anc: best.c.anc } : null;
  }

  /* ---------------------------------------------------------------- a tela */
  var _el = null, _raf = null, _g = null;
  function camada() {
    if (_el && _el.parentNode) return _el;
    _el = document.createElementNS(NS, "svg"); _el.setAttribute("class", "hid-guias"); _el.setAttribute("aria-hidden", "true");
    _el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:40;pointer-events:none;display:none"; document.body.appendChild(_el);
    return _el;
  }
  function cria(pai, tag, at, txt) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (txt != null) e.textContent = txt; pai.appendChild(e); return e; }
  function limpar() { _g = null; if (_raf) { cancelAnimationFrame(_raf); _raf = null; } if (!_el) return; _el.style.display = "none"; while (_el.firstChild) _el.removeChild(_el.firstChild); }
  function pintar() {
    if (!_g) return;
    var K = global.BimInstCon, pr = K && K._projetor ? K._projetor() : null, vista = document.querySelector('.bim-tela[data-ativa="1"]');
    var el = camada(); while (el.firstChild) el.removeChild(el.firstChild);
    if (!pr || !vista) { el.style.display = "none"; return; }
    var R = vista.getBoundingClientRect(), y = _g.y, n = 0;
    _g.guias.forEach(function (g, i) {
      var a = pr({ x: g.a.x, y: g.a.y == null ? y : g.a.y, z: g.a.z }), b = pr({ x: g.b.x, y: g.b.y == null ? y : g.b.y, z: g.b.z });
      if (!a || !b || a.atras || b.atras) return;
      var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy);
      /* a guia passa um pouco além do ponto: é a reta que se está seguindo, não só o segmento */
      var ex = L > 1 ? dx / L * 40 : 0, ey = L > 1 ? dy / L * 40 : 0;   // hid:ok 40 px de sobra
      cria(el, "line", { x1: a.x, y1: a.y, x2: b.x + ex, y2: b.y + ey, stroke: "#d6007e", "stroke-width": 1.2, "stroke-dasharray": "7 4", "class": "hg-linha", "data-tipo": g.tipo });   // hid:ok px
      if (L > 6) cria(el, "rect", { x: a.x - 3.5, y: a.y - 3.5, width: 7, height: 7, fill: "none", stroke: "#d6007e", "stroke-width": 1.5, "class": "hg-ref" });   // hid:ok px
      cria(el, "circle", { cx: b.x, cy: b.y, r: 4, fill: "none", stroke: "#d6007e", "stroke-width": 1.5, "class": "hg-ponto" });   // hid:ok px
      var tx = Math.max(R.left + 4, Math.min(R.right - 200, b.x + 12)), ty = Math.max(R.top + 14, Math.min(R.bottom - 6, b.y - 12 - i * 16));   // hid:ok px: o nome não sai da vista
      cria(el, "text", { x: tx, y: ty, fill: "#a3005f", stroke: "#fff", "stroke-width": 3.5, "paint-order": "stroke", "font-size": 12, "font-weight": 600, "font-family": "sans-serif", "class": "hg-nome" }, "alinhado " + g.rotulo);   // hid:ok px
      n++;
    });
    el.style.display = n ? "" : "none";
  }
  /* guias = as do encaixar(); y = a cota em que se desenha (3D); ficam na tela até limpar(), o próximo desenhar() ou vivo() dizer que o traço acabou */
  function desenhar(guias, y, vivo) {
    if (typeof document === "undefined") return;
    if (!guias || !guias.length) { limpar(); return; }
    _g = { guias: guias, y: num(y, 0), vivo: vivo || null }; pintar();
    if (!_raf && typeof requestAnimationFrame === "function") { var passo = function () { _raf = null; if (!_g) return; if (_g.vivo && !_g.vivo()) { limpar(); return; } pintar(); _raf = requestAnimationFrame(passo); }; _raf = requestAnimationFrame(passo); }
  }

  /* ALT SEGURADO suspende o encaixe: a prévia do 3D não recebe o evento do mouse, então a tecla é lembrada aqui */
  var _alt = false;
  if (typeof window !== "undefined" && window.addEventListener) {
    window.addEventListener("keydown", function (e) { if (e.key === "Alt") _alt = true; }, true);
    window.addEventListener("keyup", function (e) { if (e.key === "Alt") _alt = false; }, true);
    window.addEventListener("blur", function () { _alt = false; });
  }
  function suspenso(ev) { return !!(_alt || (ev && ev.altKey)); }

  var API = { suspenso: suspenso, referencias: referencias, encaixar: encaixar, cota: cota, desenhar: desenhar, limpar: limpar, atual: function () { return _g; }, PRIO: PRIO };
  global.HidGuias = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
