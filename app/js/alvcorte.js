/* =====================================================================
 * alvcorte.js — A ALVENARIA ESTRUTURAL NO CORTE E NA ELEVAÇÃO, COMO SAI NO CADERNO DE MONTAGEM (27/12/2026, pedido do Rogério:
 *   "sempre que tiver paredes estruturais, mostrar nos cortes a opção de ver como sai no caderno de montagem, em corte ou elevação").
 *   Motor PURO: recebe o que o caderno já montou (js/alvcaderno.js montar) + o plano da vista (js/bimvistaplano.js quadro) e devolve as formas
 *   em coordenadas da VISTA (m; x = ao longo do plano, y = −cota). Nada é paginado nem calculado aqui: corte, elevação e caderno saem da mesma conta.
 *     PAREDE DE FRENTE ... os blocos na cor de cada peça, canaletas, vergas com graute e ferro, pontos de graute, boca de visita;
 *     PAREDE CORTADA ..... a seção dos blocos empilhados (casca e furo de verdade, js/alvunidades.js geometria), o graute e as barras;
 *     PAREDE DE LADO ou ENVIESADA, sem corte: fica o desenho normal da vista.
 * ⚠ O que está NA FRENTE esconde (parede, laje, viga, pilar): os blocos são recortados pelo retângulo da peça da frente. Sem isso a elevação
 *   mostrava os blocos da parede de trás por cima da fachada.
 * ⚠ A cor é transparente: a esquadria, a cota e a louça que a vista já desenha continuam legíveis.
 * Teste: node tools/test-alvcorte.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function U() { return dep("AlvUnidades", "./alvunidades.js"); }
  function PL() { return dep("AlvPlanta", "./alvplanta.js"); }
  function VP() { return dep("BimVistaPlano", "./bimvistaplano.js"); }
  function CD() { return dep("AlvCaderno", "./alvcaderno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* ------------------------------------------------------- retângulos [x0, y0, x1, y1] */
  /* r menos o retângulo o → até 4 pedaços */
  function menosUm(r, o) {
    var x0 = Math.max(r[0], o[0]), y0 = Math.max(r[1], o[1]), x1 = Math.min(r[2], o[2]), y1 = Math.min(r[3], o[3]);
    if (x1 - x0 < 1e-4 || y1 - y0 < 1e-4) return [r];
    var s = [];
    if (y0 - r[1] > 1e-4) s.push([r[0], r[1], r[2], y0]);
    if (r[3] - y1 > 1e-4) s.push([r[0], y1, r[2], r[3]]);
    if (x0 - r[0] > 1e-4) s.push([r[0], y0, x0, y1]);
    if (r[2] - x1 > 1e-4) s.push([x1, y0, r[2], y1]);
    return s;
  }
  function menos(r, os) { var L = [r]; arr(os).forEach(function (o) { var n = []; L.forEach(function (q) { n = n.concat(menosUm(q, o)); }); L = n; }); return L; }
  /* a caixa da peça na vista, só a parte que está DENTRO dela (à frente do plano) → { r, dmin } ou null */
  function sombra(c, q) {
    var V = VP(), P = V.pontos3d ? V.pontos3d(c) : [], x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, d0 = 1e9, n = P.length, i, j;
    function por(p) { var v = V.daVista(q, p), d = V.profundidade(q, p); if (d < -1e-6) return; x0 = Math.min(x0, v[0]); x1 = Math.max(x1, v[0]); y0 = Math.min(y0, v[1]); y1 = Math.max(y1, v[1]); d0 = Math.min(d0, d); }
    for (i = 0; i < n; i++) por(P[i]);
    /* a peça que atravessa o plano: os pontos em que as arestas o cruzam também contam */
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
      var a = V.profundidade(q, P[i]), b = V.profundidade(q, P[j]); if (a * b >= 0) continue; var t = a / (a - b);
      por({ x: P[i].x + (P[j].x - P[i].x) * t, y: P[i].y + (P[j].y - P[i].y) * t, z: P[i].z + (P[j].z - P[i].z) * t });
    }
    return x1 - x0 > 1e-4 && y1 - y0 > 1e-4 ? { r: [x0, y0, x1, y1], dmin: Math.max(0, d0) } : null;
  }

  /* ------------------------------------------------------------------ o que cada parede é nesta vista */
  function situar(w, q) {
    var V = VP(), f = w.f, c = w.c, ux = f.co, uz = -f.si, base = num(c.cy, 0) - num(c.altura, 0) / 2, wn = nucleo(c);
    var ur = ux * q.r[0] + uz * q.r[1], un = ux * q.n[0] + uz * q.n[1], cx = f.cx + wn * f.si, cz = f.cz + wn * f.co, C = { x: cx, y: base, z: cz };
    var o = { w: w, base: base, ur: ur, un: un, x: V.daVista(q, C)[0], d: V.profundidade(q, C) };
    if (Math.abs(ur) > 0.985) {
      o.face = o.d - w.l / 2; o.tipo = o.d + w.l / 2 > 0.005 && (q.prof == null || o.face < q.prof) ? "frente" : "fora";
      return o;
    }
    if (Math.abs(un) > 0.3) {
      var u = -o.d / un, s = u + f.L / 2, PT = CD().extremos(w);   /* onde o plano corta o eixo da parede */
      /* na ponta a parede ainda tem meia espessura (o canto) */
      if (s > PT.a - 1e-6 && s < PT.b + 1e-6) { o.tipo = "corte"; o.s = s; o.xc = o.x + u * ur; return o; }
    }
    o.tipo = "fora"; return o;
  }
  /* o meio do núcleo estrutural quando a parede tem camadas de revestimento */
  function nucleo(c) { var P = dep("ParedeCamadas", "./paredecamadas.js"); try { if (P && P.ehCamadas(c)) { var L = P.layout(c), k = L.camadas[L.nucleo]; if (k) return (k.w0 + k.w1) / 2 * L.sgn; } } catch (e) {} return 0; }

  /* ------------------------------------------------------------------ PAREDE DE FRENTE */
  function deFrente(o, d, p, tapa) {
    var C = CD(), w = o.w, pg = w.pag, L = pg.L, H = pg.H, J = pg.junta || 0.01, out = [], sg = o.ur > 0 ? 1 : -1, x0 = o.x - sg * L / 2;
    function X(s) { return x0 + sg * s; } function Y(v) { return -(o.base + v); }
    function ret(k, a, b, y, z, ex) { var r = [Math.min(X(a), X(b)), Y(z), Math.max(X(a), X(b)), Y(y)]; var L2 = menos(r, tapa); L2.forEach(function (q) { var it = { k: k, r: q.map(r4) }; if (L2.length > 1 || q[0] !== r[0] || q[2] !== r[2] || q[1] !== r[1] || q[3] !== r[3]) it.parcial = true; Object.keys(ex || {}).forEach(function (n) { it[n] = ex[n]; }); out.push(it); }); }
    /* a barra: some no trecho tapado */
    function ferro(a, y, b, z, pena, cl) { var X0 = X(a), X1 = X(b), v = Math.abs(X1 - X0) < 1e-6, e = 0.0005, r = [Math.min(X0, X1) - (v ? e : 0), Math.min(Y(y), Y(z)) - (v ? 0 : e), Math.max(X0, X1) + (v ? e : 0), Math.max(Y(y), Y(z)) + (v ? 0 : e)]; menos(r, tapa).forEach(function (q) { out.push({ k: "ferro", cl: cl || "", pena: pena, a: v ? [r4(X0), r4(q[1])] : [r4(q[0]), r4(Y(y))], b: v ? [r4(X0), r4(q[3])] : [r4(q[2]), r4(Y(y))] }); }); }
    var tl = { ini: w.entrada.ini, fim: w.entrada.fim }, vaos = arr(w.entrada.vaos), PT = C.extremos(w);
    pg.fiadas.forEach(function (f) {
      /* onde a outra parede entra na amarração, a fiada mostra o bloco dela em cinza */
      arr(w.entrada.interrupcoes).forEach(function (q) { if (q.paridade == null || f.k % 2 === q.paridade) ret("outra", q.x0 + J, q.x1 - J, f.y, f.y + f.a); });
      var a = 1e9, z = -1e9; pg.pecas.forEach(function (b) { if (Math.abs(b.y - f.y) < 0.02) { a = Math.min(a, b.x); z = Math.max(z, b.x + b.c); } }); if (z < a) return;
      if (tl.ini && tl.ini.tipo && tl.ini.tipo !== "livre" && a > PT.a + J + 0.03 && a < PT.a + 1.5 * PT.ti) ret("outra", PT.a, a - J, f.y, f.y + f.a);
      if (tl.fim && tl.fim.tipo && tl.fim.tipo !== "livre" && z < PT.b - J - 0.03 && z > PT.b - 1.5 * PT.tf) ret("outra", z + J, PT.b, f.y, f.y + f.a);
    });
    pg.pecas.forEach(function (b) { ret("peca", b.x, b.x + b.c, b.y, b.y + b.a, { t: C.tipoPeca(b), c: b.c }); });
    arr(pg.vergas).forEach(function (v) {
      var rv = v.tipo === "verga" ? C.vergaDe(d, p, w, v) : null, conc = v.modo === "concreto", nf = rv && rv.fiadas > 1 && !conc ? rv.fiadas : 0, tp = nf ? Math.min(H, v.y0 + 0.2 * nf) : v.y1;
      if (conc) {   /* viga de concreto: o concreto, as barras de baixo e de cima e os estribos do cálculo */
        ret("viga", v.x0, v.x1, v.y0, v.y1); var vi = rv && rv.viga, eb = vi && vi.posicoes.filter(function (q) { return q.tipo === "estribo"; })[0], ce = 0.03; if (!vi) return;
        ferro(v.x0 + ce, v.y0 + ce + 0.012, v.x1 - ce, v.y0 + ce + 0.012, 0.5, "verga"); ferro(v.x0 + ce, v.y1 - ce - 0.01, v.x1 - ce, v.y1 - ce - 0.01, 0.35, "verga"); for (var ie = 0; eb && ie < eb.zonas[0].n; ie++) { var xe = v.x0 + ce + (v.x1 - v.x0 - 2 * ce) * ie / (eb.zonas[0].n - 1); ferro(xe, v.y0 + ce, xe, v.y1 - ce, 0.18, "estribo"); }
        return;
      }
      if (nf) ret("graute", v.x0, v.x1, v.y0, tp, { verga: 1 });
      if (v.modo !== "canaleta") ret("verga", v.x0, v.x1, v.y0, v.y1);
      ferro(v.x0 + 0.02, v.y0 + 0.05, v.x1 - 0.02, v.y0 + 0.05, 0.35, "verga");
      if (rv && rv.estribo) for (var se = v.x0 + 0.05; se < v.x1 - 0.03; se += rv.estribo.s) ferro(se, v.y0 + 0.03, se, tp - 0.03, 0.18, "estribo");
    });
    var topo = pg.pecas.filter(function (b) { return b.cinta; })[0]; if (topo) ferro(PT.a + 0.03, topo.y + 0.05, PT.b - 0.03, topo.y + 0.05, 0.35, "cinta");
    arr(w.pts).forEach(function (q) {
      if (vaos.some(function (v) { return q.s > v.x0 && q.s < v.x1; })) return;
      var sf = !!(q.q && q.q.semFerro); ret("graute", q.s - 0.055, q.s + 0.055, 0, sf ? Math.min(H, q.q.ate) : H); if (!sf) ferro(q.s, 0.02, q.s, H - 0.05, 0.5, "vertical"); ret("visita", q.s - 0.0375, q.s + 0.0375, 0.03, 0.13);
    });
    /* tela de amarração na junta (js/alvtela.js) */
    arr(w.telas).forEach(function (t) { t.ys.forEach(function (v) { ret("tela", t.s0, t.s1, v - 0.006, v + 0.006); }); });
    /* o nome no meio de um pano cheio: fora do vão e só se nada tapa o ponto */
    function livre(x, y) { return !tapa.some(function (t) { return x > t[0] && x < t[2] && y > t[1] && y < t[3]; }); }
    vaos.forEach(function (v, iv) {
      var vg = arr(pg.vergas).filter(function (g) { return g.vao === iv && g.tipo === "verga"; })[0]; if (!vg) return; var r = C.vergaDe(d, p, w, vg), x = X((v.x0 + v.x1) / 2), y = Y((v.y0 + v.y1) / 2);
      if (livre(x, y)) out.push({ k: "texto", cl: "verga", x: r4(x), y: r4(y), larg: v.x1 - v.x0, t: vg.modo === "concreto" ? "VIGA DE CONCRETO" + (r && r.ok ? " " + r.barras.texto.replace("φ", "Ø") : ": NÃO PASSA") : r && !r.ok ? "VERGA NÃO PASSA" : "VERGA " + (r && r.barras ? r.barras.texto.replace("φ", "Ø") : "CONSTRUTIVA") + (r && r.fiadas > 1 ? ", " + r.fiadas + " FIADAS" : "") });
    });
    var ps = [0]; vaos.slice().sort(function (a, b) { return a.x0 - b.x0; }).forEach(function (v) { ps.push(v.x0, v.x1); }); ps.push(L); var me = null;
    for (var i = 0; i < ps.length; i += 2) if (!me || ps[i + 1] - ps[i] > me[1] - me[0]) me = [ps[i], ps[i + 1]];
    if (me && livre(X((me[0] + me[1]) / 2), Y(H / 2))) out.push({ k: "texto", cl: "nome", x: r4(X((me[0] + me[1]) / 2)), y: r4(Y(H / 2)), larg: me[1] - me[0], t: w.nome });
    pg.fiadas.forEach(function (f) { var x = Math.min(X(PT.a), X(PT.b)), y = Y(f.y + f.a / 2); if (livre(x, y)) out.push({ k: "fiada", x: r4(x), y: r4(y), a: f.a, n: f.k + 1 }); });
    return out;
  }

  /* ------------------------------------------------------------------ PAREDE CORTADA */
  function cortada(o, d, p) {
    var C = CD(), UN = U(), w = o.w, pg = w.pag, L = pg.L, PT = C.extremos(w), s = Math.max(PT.a + 0.03, Math.min(PT.b - 0.03, o.s)), out = [], esp = 1 / Math.abs(o.un), J = pg.junta || 0.01;
    /* o lado z da peça (perpendicular à parede) no x da vista */
    var zx = o.q.r[0] * w.f.si + o.q.r[1] * w.f.co >= 0 ? 1 : -1;
    function ret(k, z0, z1, y0, y1, ex) { var a = o.xc + zx * z0 * esp, b = o.xc + zx * z1 * esp, it = { k: k, corte: true, r: [r4(Math.min(a, b)), r4(-(o.base + y1)), r4(Math.max(a, b)), r4(-(o.base + y0))] }; Object.keys(ex || {}).forEach(function (n) { it[n] = ex[n]; }); out.push(it); }
    function bola(z, y, cl) { out.push({ k: "bola", cl: cl, x: r4(o.xc + zx * z * esp), y: r4(-(o.base + y)) }); }
    var vao = arr(w.entrada.vaos).filter(function (v) { return s > v.x0 && s < v.x1; }), pt = arr(w.pts).filter(function (q) { return Math.abs(q.s - s) < 0.075; })[0];
    if (vao.length) pt = null;
    pg.fiadas.forEach(function (f) {
      var ym = f.y + f.a / 2; if (vao.some(function (v) { return ym > v.y0 && ym < v.y1; }) && !pg.pecas.some(function (b) { return Math.abs(b.y - f.y) < 0.02 && s > b.x - J && s < b.x + b.c + J; })) return;
      ret("fundo", -w.l / 2, w.l / 2, Math.max(0, f.y - J), f.y + f.a);
      var b = null; pg.pecas.forEach(function (q) { if (Math.abs(q.y - f.y) < 0.02 && s >= q.x - J / 2 - 1e-6 && s <= q.x + q.c + J / 2 + 1e-6 && !b) b = q; });
      if (!b) { ret("outra", -w.l / 2, w.l / 2, f.y, f.y + f.a); return; }   /* aqui passa o bloco da outra parede */
      /* a linha do corte que cai na junta em pé ou num septo mostraria a fiada maciça: anda até o meio do furo mais perto, como se desenha */
      var g = UN.geometria(b.u, { c: b.c, a: b.a, inv: !!b.inv }), t = C.tipoPeca(b), xl = Math.max(0.001, Math.min(b.c - 0.001, s - b.x)), can = g && g.furos.filter(function (h) { return h.canal; })[0], lado = b.lado === -1 ? -1 : 1;
      if (!g) { ret("massa", -w.l / 2, w.l / 2, f.y, f.y + f.a, { t: t, c: b.c }); return; }
      var vert = g.furos.filter(function (h) { return h.eixo === "y" && !h.oculto; });
      if (vert.length) { var fu = null, md = 1e9; vert.forEach(function (h) { var e = xl < h.x ? h.x - xl : (xl > h.x + h.w ? xl - h.x - h.w : 0); if (e < md) { md = e; fu = h; } }); if (md > 0 && md < 0.08) xl = fu.x + fu.w / 2; }
      g.caixas.forEach(function (q) { if (xl < q.x - 1e-6 || xl > q.x + q.w + 1e-6) return; var z0 = lado * q.z, z1 = lado * (q.z + q.d); ret("massa", Math.min(z0, z1), Math.max(z0, z1), b.y + q.y, b.y + q.y + q.h, { t: t, c: b.c }); });
      if (can) { var a0 = lado * can.z, a1 = lado * (can.z + can.d); ret("graute", Math.min(a0, a1), Math.max(a0, a1), b.y + can.y, b.y + can.y + can.h); }
      else if (pt) vert.forEach(function (h) { if (xl > h.x && xl < h.x + h.w) if (!(pt.q && pt.q.semFerro && b.y > pt.q.ate - 0.05)) ret("graute", h.z, h.z + h.d, Math.max(0, b.y - J), b.y + b.a); });
    });
    arr(pg.vergas).forEach(function (v) {
      if (s < v.x0 || s > v.x1) return; var rv = v.tipo === "verga" ? C.vergaDe(d, p, w, v) : null, n = rv && rv.barras ? rv.barras.n : 2, e = w.l / 2 - 0.045, i;
      if (v.modo === "concreto") {
        ret("viga", -w.l / 2, w.l / 2, v.y0, v.y1); if (!rv || !rv.viga) return; var ez = w.l / 2 - 0.042, y0v = v.y0 + 0.042, y1v = v.y1 - 0.042; ret("estriboC", -w.l / 2 + 0.03, w.l / 2 - 0.03, v.y0 + 0.03, v.y1 - 0.03);
        for (i = 0; i < n; i++) bola(n > 1 ? -ez + 2 * ez * i / (n - 1) : 0, y0v, "verga"); bola(-ez, y1v, "cinta"); bola(ez, y1v, "cinta"); return;
      }
      if (v.modo !== "canaleta") ret("verga", -w.l / 2, w.l / 2, v.y0, v.y1);
      /* a viga de mais de uma fiada: os furos das fiadas de cima também levam graute */
      if (rv && rv.fiadas > 1) ret("graute", -w.l / 2 + 0.025, w.l / 2 - 0.025, v.y1, Math.min(pg.H, v.y0 + 0.2 * rv.fiadas), { verga: 1 });
      for (i = 0; i < n; i++) bola(n > 1 ? -e + 2 * e * i / (n - 1) : 0, v.y0 + 0.05, "verga");
    });
    pg.pecas.filter(function (b) { return b.cinta && s >= b.x - J && s <= b.x + b.c + J; }).slice(0, 1).forEach(function (b) { var e = w.l / 2 - 0.045; bola(-e, b.y + 0.05, "cinta"); bola(e, b.y + 0.05, "cinta"); });
    if (pt && !(pt.q && pt.q.semFerro)) out.push({ k: "ferro", cl: "vertical", corte: true, pena: 0.5, a: [r4(o.xc), r4(-(o.base + 0.02))], b: [r4(o.xc), r4(-(o.base + pg.H - 0.05))] });
    out.push({ k: "texto", cl: "nome", corte: true, x: r4(o.xc), y: r4(-(o.base + pg.H / 2)), larg: w.l, t: w.nome, deitado: true });
    return out;
  }

  /* ================================================================ MONTAR
     d = AlvCaderno.montar(...) · q = BimVistaPlano.quadro(def) · o = { caixas: todas as do modelo, recorte: [x0,y0,x1,y1] }
     → { ok, frente: [formas], corte: [formas], paredes: [{ id, nome, tipo }] } */
  function montar(d, q, o) {
    o = o || {}; var out = { ok: false, frente: [], corte: [], paredes: [], tipos: {} }; if (!d || !d.pavs || !q || q.tipo !== "corte" || !CD() || !VP() || !U()) return out;
    var S = [], eu = {};
    d.pavs.forEach(function (p) { p.paredes.forEach(function (w) { if (o.oculta && o.oculta(w.id)) return; var a = situar(w, q); a.p = p; a.q = q; if (a.tipo !== "fora") S.push(a); eu[w.id] = 1; }); });
    /* quem pode tapar: parede (toda, com o vão: pelo vão se vê a esquadria, não o bloco de trás), laje, viga e pilar */
    var T = arr(o.caixas).filter(function (c) { return c && /^(parede|laje|viga|pilar)$/.test(c.tipo) && !c.arco && !(o.oculta && o.oculta(c.id)); }).map(function (c) { var s = sombra(c, q); return s ? { id: String(c.id), r: s.r, dmin: s.dmin, par: c.tipo === "parede" } : null; }).filter(Boolean);
    S.filter(function (a) { return a.tipo === "frente"; }).sort(function (a, b) { return b.d - a.d; }).forEach(function (a) {
      var tapa = T.filter(function (t) { return t.id !== String(a.w.id) && t.dmin < Math.max(0, a.face) - 0.03; }).map(function (t) { return t.r; });
      var L = recortar(deFrente(a, d, a.p, tapa), o.recorte); if (!L.some(function (i) { return i.k === "peca"; })) return;
      out.frente.push({ id: a.w.id, nome: a.w.nome, itens: L }); out.paredes.push({ id: a.w.id, nome: a.w.nome, tipo: "frente" });
    });
    S.filter(function (a) { return a.tipo === "corte"; }).forEach(function (a) {
      var L = recortar(cortada(a, d, a.p), o.recorte); if (!L.some(function (i) { return i.k !== "texto"; })) return;
      out.corte.push({ id: a.w.id, nome: a.w.nome, itens: L }); out.paredes.push({ id: a.w.id, nome: a.w.nome, tipo: "corte" });
    });
    out.frente.concat(out.corte).forEach(function (g) { g.itens.forEach(function (i) { if (i.t && (i.k === "peca" || i.k === "massa")) out.tipos[i.t] = Math.max(out.tipos[i.t] || 0, i.c || 0); }); });
    out.ok = out.paredes.length > 0; return out;
  }
  /* a região de recorte da vista: nada sai dela */
  function recortar(L, R) {
    if (!R) return L; var o = [];
    L.forEach(function (i) {
      if (i.r) { var r = [Math.max(i.r[0], R[0]), Math.max(i.r[1], R[1]), Math.min(i.r[2], R[2]), Math.min(i.r[3], R[3])]; if (r[2] - r[0] > 1e-4 && r[3] - r[1] > 1e-4) { if (r.join() !== i.r.join()) i.parcial = true; i.r = r; o.push(i); } return; }
      if (i.b) { var a = [Math.max(R[0], Math.min(R[2], i.a[0])), Math.max(R[1], Math.min(R[3], i.a[1]))], b = [Math.max(R[0], Math.min(R[2], i.b[0])), Math.max(R[1], Math.min(R[3], i.b[1]))]; if ((Math.abs(a[0] - b[0]) > 1e-4 || Math.abs(a[1] - b[1]) > 1e-4) && (i.a[0] !== i.b[0] || (i.a[0] >= R[0] && i.a[0] <= R[2])) && (i.a[1] !== i.b[1] || (i.a[1] >= R[1] && i.a[1] <= R[3]))) { i.a = a; i.b = b; o.push(i); } return; }
      if (i.x >= R[0] && i.x <= R[2] && i.y >= R[1] && i.y <= R[3]) o.push(i);
    });
    return o;
  }

  /* ================================================================ SVG
     e = { k: metros por mm de papel, px: px de tela por mm de pena, ns } → { frente, corte } (o corte vai por cima do corte da vista) */
  function svg(m, e) {
    var k = e.k, ns = e.ns || "", CO = PL().CORES, PX = e.px || 3.7795;
    function n(v) { return Math.round(v * 100000) / 100000; }
    function pn(mm) { return n(mm * PX); }
    function cam(r) { return "M" + n(r[0]) + " " + n(r[1]) + "H" + n(r[2]) + "V" + n(r[3]) + "H" + n(r[0]) + "Z"; }
    var TINTA = "stroke:var(--d2-tinta,#111111)";
    function texto(x, y, t, mm, cor, ex) { return '<text x="' + n(x) + '" y="' + n(y) + '" font-size="' + n(mm * k) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + cor + '" paint-order="stroke" stroke="#ffffff" stroke-width="' + n(0.7 * k) + '" style="stroke:var(--d2-papel,#ffffff)' + (cor === "#111111" ? ";fill:var(--d2-tinta,#111111)" : "") + '"' + (ex || "") + ">" + esc(t) + "</text>"; }
    function grupo(g, corte) {
      var F = {}, ord = [], cima = "", fer = {};
      function por(ch, at, p) { if (!F[ch]) { F[ch] = { at: at, d: "" }; ord.push(ch); } F[ch].d += p; }
      g.itens.forEach(function (i) {
        if (i.k === "fundo") por("0fundo", 'fill="#ffffff" stroke="none" style="fill:var(--d2-papel,#ffffff)"', cam(i.r));
        else if (i.k === "outra") por("1outra", 'fill="#c9c9c9" fill-opacity="0.7" stroke="#111111" stroke-width="' + pn(0.13) + '" ' + ns + ' style="' + TINTA + '"', cam(i.r));
        else if (i.k === "peca" || i.k === "massa") {
          var c = CO[i.t] || CO.inteiro; por("2" + i.t, 'data-tipo="' + esc(i.t) + '" fill="' + c.cor + '" fill-opacity="' + (corte ? Math.max(0.6, c.op) : c.op) + '" stroke="#111111" stroke-width="' + pn(corte ? 0.2 : 0.18) + '" ' + ns + ' style="' + TINTA + '"', cam(i.r));
          if (!corte && c.marca && !i.parcial) { var r = i.r; por("3marca", 'fill="none" stroke="#111111" stroke-width="' + pn(0.13) + '" ' + ns + ' style="' + TINTA + '"', (c.marca !== "\\" ? "M" + n(r[0]) + " " + n(r[3]) + "L" + n(r[2]) + " " + n(r[1]) : "") + (c.marca !== "/" ? "M" + n(r[0]) + " " + n(r[1]) + "L" + n(r[2]) + " " + n(r[3]) : "")); }
        }
        else if (i.k === "verga") por("4verga", 'fill="#0fa3a3" fill-opacity="0.35" stroke="#111111" stroke-width="' + pn(0.25) + '" ' + ns + ' style="' + TINTA + '"', cam(i.r));
        else if (i.k === "viga") por("4viga", 'fill="#9aa3ad" fill-opacity="' + (corte ? 0.85 : 0.6) + '" stroke="#111111" stroke-width="' + pn(corte ? 0.35 : 0.25) + '" ' + ns + ' style="' + TINTA + '"', cam(i.r));
        else if (i.k === "estriboC") por("8estribo", 'fill="none" stroke="#d42a20" stroke-width="' + pn(0.25) + '" ' + ns, cam(i.r));
        else if (i.k === "graute") por("5graute", 'fill="#4a4a4a" fill-opacity="' + (corte ? 0.72 : 0.32) + '" stroke="#4a4a4a" stroke-width="' + pn(0.13) + '" ' + ns, cam(i.r));
        else if (i.k === "tela") por("7tela", 'fill="#B0127B" stroke="#B0127B" stroke-width="' + pn(0.25) + '" ' + ns, cam(i.r));
        else if (i.k === "visita") por("6visita", 'fill="#f07d00" fill-opacity="0.9" stroke="#111111" stroke-width="' + pn(0.18) + '" ' + ns + ' style="' + TINTA + '"', cam(i.r));
        else if (i.k === "ferro") { fer[i.pena] = (fer[i.pena] || "") + "M" + n(i.a[0]) + " " + n(i.a[1]) + "L" + n(i.b[0]) + " " + n(i.b[1]); }
        else if (i.k === "bola") cima += '<circle class="d2-alv-barra" cx="' + n(i.x) + '" cy="' + n(i.y) + '" r="' + n(Math.max(0.005, 0.45 * k)) + '" fill="#d42a20"/>';
        else if (i.k === "fiada") { if (i.a / k < 2.7) return; var R = 1.65 * k, x = i.x - 2.6 * k, im = i.n % 2 === 1; cima += '<circle class="d2-alv-fiada" cx="' + n(x) + '" cy="' + n(i.y) + '" r="' + n(R) + '" fill="' + (im ? "#14233B" : "#ffffff") + '" stroke="#14233B" stroke-width="' + pn(0.13) + '" ' + ns + '/><text x="' + n(x) + '" y="' + n(i.y + 0.72 * k) + '" font-size="' + n(2 * k) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + (im ? "#ffffff" : "#14233B") + '">' + i.n + "</text>"; }
        else if (i.k === "texto") {
          if (i.deitado) { cima += texto(i.x, i.y, i.t, 2.2, "#111111", ' font-weight="bold" transform="rotate(-90 ' + n(i.x) + " " + n(i.y) + ')" dy="' + n(0.8 * k) + '"'); return; }
          var mm = i.cl === "nome" ? 3.2 : 1.9, ls = i.t.split(", "); if (Math.max.apply(null, ls.map(function (t) { return t.length; })) * mm * 0.6 * k > i.larg) return;   /* não cabe: não sai por cima do vizinho */
          ls.forEach(function (t, q) { cima += texto(i.x, i.y + ((i.cl === "nome" ? 1.1 : 0.7) + (q - (ls.length - 1) / 2) * mm * 1.3) * k, t, mm, i.cl === "nome" ? "#111111" : "#d42a20", i.cl === "nome" ? ' font-weight="bold"' : ""); });
        }
      });
      var s = ""; ord.sort().forEach(function (ch) { s += '<path class="d2-alv-' + (ch.charAt(0) === "2" ? "peca" : ch.slice(1)) + '" d="' + F[ch].d + '" ' + F[ch].at + "/>"; });
      Object.keys(fer).forEach(function (p) { s += '<path class="d2-alv-ferro" d="' + fer[p] + '" fill="none" stroke="#d42a20" stroke-width="' + pn(+p) + '" ' + ns + "/>"; });
      return '<g class="d2-alv-parede" data-alv="' + esc(g.id) + '" data-alv-tipo="' + (corte ? "corte" : "frente") + '">' + s + cima + "</g>";
    }
    function junto(L, c) { return L.length ? '<g class="d2-alv-montagem" style="pointer-events:none">' + L.map(function (g) { return grupo(g, c); }).join("") + "</g>" : ""; }
    return { frente: junto(m.frente, false), corte: junto(m.corte, true) };
  }

  /* a legenda do caderno numa faixa embaixo do desenho: só o que aparece · o = { k, px, ns, x, y, w } → { svg, h, w } */
  function legenda(m, o) {
    var k = o.k, ns = o.ns || "", PX = o.px || 3.7795, P = PL(), x = 0, y = 0, W = Math.max(o.w, 60 * k), s = "", L = [], tem = {}, larg = 0;
    m.frente.concat(m.corte).forEach(function (g) { g.itens.forEach(function (i) { tem[i.k] = 1; }); });
    P.ORDEM.forEach(function (t) { if (m.tipos[t]) L.push({ t: P.nomePeca(t, m.tipos[t]), c: P.CORES[t].cor, o: P.CORES[t].op, m: P.CORES[t].marca }); });
    if (tem.viga) L.push({ t: "Viga de concreto", c: "#9aa3ad", o: 0.75 });
    if (tem.graute) L.push({ t: "Graute", c: "#4a4a4a", o: 0.5 }); if (tem.ferro || tem.bola) L.push({ t: "Ferro", l: 1 });
    if (tem.visita) L.push({ t: "Boca de visita", c: "#f07d00", o: 0.9 }); if (tem.tela) L.push({ t: "Tela de amarração", c: "#B0127B", o: 1 }); if (tem.outra) L.push({ t: "Bloco da outra parede", c: "#c9c9c9", o: 0.7 });
    function n(v) { return Math.round(v * 100000) / 100000; }
    L.forEach(function (i) {
      var w = (8 + i.t.length * 2.3 * 0.56 + 5) * k; if (x > 0 && x + w > W) { x = 0; y += 5 * k; } var a = o.x + x, b = o.y + y;
      if (i.l) s += '<path d="M' + n(a) + " " + n(b + 1.5 * k) + "h" + n(6 * k) + '" stroke="#d42a20" stroke-width="' + n(0.5 * PX) + '" ' + ns + "/>";
      else s += '<rect x="' + n(a) + '" y="' + n(b) + '" width="' + n(6 * k) + '" height="' + n(3 * k) + '" fill="' + i.c + '" fill-opacity="' + i.o + '" stroke="#111111" stroke-width="' + n(0.18 * PX) + '" ' + ns + ' style="stroke:var(--d2-tinta,#111111)"/>' +
        (i.m ? '<path d="' + (i.m !== "\\" ? "M" + n(a) + " " + n(b + 3 * k) + "L" + n(a + 6 * k) + " " + n(b) : "") + (i.m !== "/" ? "M" + n(a) + " " + n(b) + "L" + n(a + 6 * k) + " " + n(b + 3 * k) : "") + '" stroke="#111111" stroke-width="' + n(0.13 * PX) + '" ' + ns + ' style="stroke:var(--d2-tinta,#111111)"/>' : "");
      s += '<text x="' + n(a + 7.5 * k) + '" y="' + n(b + 2.3 * k) + '" font-size="' + n(2.3 * k) + '" font-family="Arial, Helvetica, sans-serif" fill="#111111" style="fill:var(--d2-tinta,#111111)">' + esc(i.t) + "</text>";
      x += w; larg = Math.max(larg, x);
    });
    return { svg: L.length ? '<g class="d2-alv-legenda">' + s + "</g>" : "", h: L.length ? y + 5 * k : 0, w: larg };
  }
  /* há parede estrutural de frente ou cortada nesta vista? (só a posição: não pagina nada) */
  function tem(caixas, q, oculta) {
    if (!q || q.tipo !== "corte") return false;
    return arr(caixas).some(function (c) {
      if (!c || c.tipo !== "parede" || c.arco || !(c.graute && c.graute.ativo) || (oculta && oculta(c.id))) return false; var a = num(c.rotY, 0);
      return situar({ c: c, l: num(c.espessura, 0.14), f: { cx: num(c.cx, 0), cz: num(c.cz, 0), co: Math.cos(a), si: Math.sin(a), L: num(c.comprimento, 0) } }, q).tipo !== "fora";
    });
  }

  /* ================================================================ A ELEVAÇÃO DE UMA PAREDE: a linha da vista e o recorte
     O plano fica a 1 cm da face, do lado com menos paredes encostadas (na parede de fora, a fachada): do outro lado as transversais tapariam blocos. */
  function linhaDaParede(c, caixas) {
    var a = num(c.rotY, 0), co = Math.cos(a), si = Math.sin(a), L = num(c.comprimento, 0), t = num(c.espessura, 0.14), H = num(c.altura, 0), m = 0.6, conta = { "1": 0, "-1": 0 };
    arr(caixas).forEach(function (q) {
      if (!q || q.tipo !== "parede" || q.id === c.id || Math.abs(num(q.cy, 0) - num(c.cy, 0)) > H / 2) return;
      var b = num(q.rotY, 0), h = num(q.comprimento, 0) / 2, dx = Math.cos(b) * h, dz = -Math.sin(b) * h;
      [[q.cx - dx, q.cz - dz], [q.cx + dx, q.cz + dz]].forEach(function (p) { var x = p[0] - c.cx, z = p[1] - c.cz, u = x * co - z * si, w = x * si + z * co; if (Math.abs(u) < L / 2 + t && Math.abs(w) > t) conta[w > 0 ? "1" : "-1"] += 1; });
    });
    var l = conta["1"] <= conta["-1"] ? 1 : -1, of = l * (t / 2 + 0.01), h2 = L / 2 + m;
    /* quem olha vê a parede com o começo dela à esquerda quando olha do lado w+; do outro lado, espelhada */
    var A = [c.cx - h2 * co * l + of * si, c.cz + h2 * si * l + of * co], B = [c.cx + h2 * co * l + of * si, c.cz - h2 * si * l + of * co], b0 = num(c.cy, 0) - H / 2;
    return { linha: { ax: r4(A[0]), az: r4(A[1]), bx: r4(B[0]), bz: r4(B[1]), inv: false, prof: r4(t + 0.03) }, recorte: { ativo: true, visivel: false, x0: 0, y0: r4(-(b0 + H + 0.35)), x1: r4(2 * h2), y1: r4(-(b0 - 0.35)) }, lado: l };
  }

  var AlvCorte = { montar: montar, svg: svg, legenda: legenda, tem: tem, linhaDaParede: linhaDaParede, _menos: menos, _situar: situar };
  global.AlvCorte = AlvCorte;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvCorte;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
