/* =====================================================================
 * bimplantamodelar.js — MODELAR NA PLANTA BAIXA (prévia do modelador,
 * 09/10/2026).
 *
 * Pedido do Rogério: "a maioria dos projetistas modelam na planta baixa, na
 * vista de piso, olhando de cima e com a vista travada para não ficar mexendo
 * com a modelagem 3D. Depois que a modelagem está pronta, aqui e acolá usa
 * comandos no 3D. Mas parede, janela, cota, tudo é pela planta. Hoje, quando
 * eu coloco na planta baixa, não pega as ferramentas. Precisa pegar."
 *
 * COMO FUNCIONA
 *   A planta é o desenho vetorial (SVG) da aba de vista (js/bim2dui.js): a
 *   coordenada do desenho É a do mundo (x do desenho = x, y do desenho = z).
 *   Com uma ferramenta do editor armada (parede, porta/janela, laje, forro,
 *   pilar, viga, escada, rampa, guarda-corpo, eixo…), o clique na planta:
 *     1) acha o ponto com os SNAPS do js/bimprecisao.js (ponto final, meio,
 *        interseção, perpendicular, extensão, grade) sobre o que foi
 *        modelado E sobre as linhas do próprio desenho (o IFC importado);
 *     2) aplica o ORTOGONAL e os INCREMENTOS DE ÂNGULO da barra de opções
 *        (js/bimbarraopcoes.js) — o snap de ponto ganha da trava;
 *     3) entrega o ponto ao editor de sempre (BIM.planta2d().clique → a mesma
 *        editClique do 3D, as mesmas ops, o mesmo Ctrl+Z).
 *   O que nasce aparece na hora no 3D; a planta se refaz pelo modelo (o
 *   gancho P2-D já re-extrai as plantas abertas a cada op).
 *   Cota, texto e linhas continuam sendo da P7 (js/bimanot2dui.js), e
 *   Ambiente/Separador da P2-D (js/bimambienteui.js) — elas já moram na planta.
 *
 * AS FORMAS (grupo "Desenhar" da barra)
 *   O CONTRATO com a outra frente é o js/bimdesenho.js:
 *     BimDesenho.ferramentas(alvo) → [{id, rotulo, icone, dica, pontos: n | "livre"}]
 *     BimDesenho.gerar(id, pontos, opcoes) / .previa(id, parciais, cursor, opcoes)
 *       → {segmentos: [{tipo:"reta", a, b} | {tipo:"arco", a, b, m}], fechado}
 *   Aqui se coletam os cliques (com snaps e ângulo), desenha-se a prévia (na
 *   planta e no 3D) e, no fim, as peças nascem dos segmentos numa op só
 *   (lote): um Ctrl+Z desfaz a forma inteira. Enquanto o js/bimdesenho.js não
 *   chega, vale o DUBLÊ abaixo (só "linha" e "retângulo"), atrás do mesmo
 *   contrato — ⚠ O REAL ENTRA EM `desenho()`.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function P(x, z) { return { x: x, z: z }; }
  function dist(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function fmt(v, c) { return (Math.round(v * Math.pow(10, c == null ? 2 : c)) / Math.pow(10, c == null ? 2 : c)).toFixed(c == null ? 2 : c).replace(".", ","); }
  var TAU = Math.PI * 2;

  /* =================================================================
   * PURO — geometria das formas (Node-testável)
   * ================================================================= */
  /* círculo pelos três pontos (null se alinhados) */
  function circulo3(a, m, b) {
    var ax = a.x, az = a.z, bx = m.x, bz = m.z, cx = b.x, cz = b.z;
    var d = 2 * (ax * (bz - cz) + bx * (cz - az) + cx * (az - bz));
    if (Math.abs(d) < 1e-12) return null;
    var a2 = ax * ax + az * az, b2 = bx * bx + bz * bz, c2 = cx * cx + cz * cz;
    var ux = (a2 * (bz - cz) + b2 * (cz - az) + c2 * (az - bz)) / d, uz = (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d;
    return { c: P(ux, uz), r: dist(P(ux, uz), a) };
  }
  function normT(t) { while (t < 0) t += TAU; while (t >= TAU) t -= TAU; return t; }
  /* o arco a → m → b em pontos (passo em graus); pontas exatas */
  function amostrarArco(a, m, b, passoGraus) {
    var C = circulo3(a, m, b); if (!C) return [P(a.x, a.z), P(b.x, b.z)];
    var t0 = Math.atan2(a.z - C.c.z, a.x - C.c.x), tm = Math.atan2(m.z - C.c.z, m.x - C.c.x), t1 = Math.atan2(b.z - C.c.z, b.x - C.c.x);
    var d1 = normT(t1 - t0), dm = normT(tm - t0), varre = dm <= d1 ? d1 : d1 - TAU;
    if (Math.abs(d1) < 1e-12) varre = dm > 0 ? TAU : -TAU;   /* círculo fechado (a = b) */
    var n = Math.max(2, Math.ceil(Math.abs(varre) / ((passoGraus > 0 ? passoGraus : 10) * Math.PI / 180))), out = [];
    for (var i = 0; i <= n; i++) { var t = t0 + varre * i / n; out.push(P(C.c.x + C.r * Math.cos(t), C.c.z + C.r * Math.sin(t))); }
    out[0] = P(a.x, a.z); out[n] = P(b.x, b.z);
    return out;
  }
  /* segmentos → polilinha (arcos em pontos); sem o ponto repetido da emenda */
  function amostrar(segs, passoGraus) {
    var out = [];
    function por(p) { if (!out.length || dist(out[out.length - 1], p) > 1e-6) out.push(P(p.x, p.z)); }
    (segs || []).forEach(function (s) {
      if (!s || !s.a || !s.b) return;
      if (s.tipo === "arco" && s.m) amostrarArco(s.a, s.m, s.b, passoGraus).forEach(por);
      else { por(s.a); por(s.b); }
    });
    return out;
  }
  /* arcos viram cordas (viga e eixo são retos) */
  function emRetas(segs, passoGraus) {
    var out = [];
    (segs || []).forEach(function (s) {
      if (!s || !s.a || !s.b) return;
      if (s.tipo === "arco" && s.m) { var q = amostrarArco(s.a, s.m, s.b, passoGraus); for (var i = 1; i < q.length; i++) out.push({ tipo: "reta", a: q[i - 1], b: q[i] }); }
      else out.push({ tipo: "reta", a: P(s.a.x, s.a.z), b: P(s.b.x, s.b.z) });
    });
    return out;
  }
  function retasDe(pts, fechado) {
    var out = [];
    for (var i = 0; i + 1 < pts.length; i++) if (dist(pts[i], pts[i + 1]) > 1e-6) out.push({ tipo: "reta", a: pts[i], b: pts[i + 1] });
    if (fechado && pts.length >= 3 && dist(pts[pts.length - 1], pts[0]) > 1e-6) out.push({ tipo: "reta", a: pts[pts.length - 1], b: pts[0] });
    return out;
  }
  /* DESLOCAMENTO da polilinha: cada lado anda `d` para a ESQUERDA de quem desenha (olhando a
     planta), e os cantos se encontram na meia-esquadria (o canto fecha, sem fresta nem sobra) */
  function deslocar(pts, fechado, d) {
    var n = pts.length; if (n < 2 || !fin(d) || Math.abs(d) < 1e-12) return pts.map(function (p) { return P(p.x, p.z); });
    var L = [];   /* linhas deslocadas: ponto + direção */
    var m = fechado ? n : n - 1;
    for (var i = 0; i < m; i++) {
      var a = pts[i], b = pts[(i + 1) % n], len = dist(a, b); if (len < 1e-9) { L.push(null); continue; }
      var ux = (b.x - a.x) / len, uz = (b.z - a.z) / len, nx = uz, nz = -ux;   /* esquerda na tela (y da planta = z) */
      L.push({ o: P(a.x + nx * d, a.z + nz * d), u: P(ux, uz), f: P(b.x + nx * d, b.z + nz * d) });
    }
    function cruza(l1, l2) {
      if (!l1 || !l2) return null;
      var den = l1.u.x * l2.u.z - l1.u.z * l2.u.x; if (Math.abs(den) < 1e-9) return null;
      var rx = l2.o.x - l1.o.x, rz = l2.o.z - l1.o.z, t = (rx * l2.u.z - rz * l2.u.x) / den;
      return P(l1.o.x + l1.u.x * t, l1.o.z + l1.u.z * t);
    }
    var out = [];
    for (var k = 0; k < n; k++) {
      var ant = fechado ? L[(k - 1 + m) % m] : (k > 0 ? L[k - 1] : null), pro = (fechado || k < m) ? L[k % m] : null;
      var q = (ant && pro) ? cruza(ant, pro) : null;
      if (!q) q = pro ? P(pro.o.x, pro.o.z) : (ant ? P(ant.f.x, ant.f.z) : P(pts[k].x, pts[k].z));
      out.push(P(r6(q.x), r6(q.z)));
    }
    return out;
  }
  /* CONCORDÂNCIA (raio) nos cantos da polilinha: o canto vira um arco tangente aos dois lados.
     Canto que não cabe o raio (lado curto demais) fica vivo — e é contado em `semRaio`. */
  function concordar(pts, fechado, raio) {
    var n = pts.length, segs = [], semRaio = 0;
    if (n < 2 || !(raio > 0)) return { segmentos: retasDe(pts, fechado), semRaio: 0 };
    var cantos = [];   /* por vértice: { t1, t2, m } ou null */
    for (var i = 0; i < n; i++) {
      var temAnt = fechado || i > 0, temPro = fechado || i < n - 1;
      if (!temAnt || !temPro) { cantos.push(null); continue; }
      var c = pts[i], a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
      var la = dist(a, c), lb = dist(b, c); if (la < 1e-9 || lb < 1e-9) { cantos.push(null); continue; }
      var u1 = P((a.x - c.x) / la, (a.z - c.z) / la), u2 = P((b.x - c.x) / lb, (b.z - c.z) / lb);
      var cosF = Math.max(-1, Math.min(1, u1.x * u2.x + u1.z * u2.z)), phi = Math.acos(cosF);
      if (phi < 1e-3 || Math.PI - phi < 1e-3) { cantos.push(null); continue; }   /* reto (sem canto) ou volta */
      var t = raio / Math.tan(phi / 2);
      /* cabe? cada lado é dividido entre os dois cantos dele: no máximo metade */
      if (t > la / 2 + 1e-9 || t > lb / 2 + 1e-9) { cantos.push(null); semRaio++; continue; }
      var bx = u1.x + u2.x, bz = u1.z + u2.z, bl = Math.sqrt(bx * bx + bz * bz); bx /= bl; bz /= bl;
      var h = raio / Math.sin(phi / 2), C = P(c.x + bx * h, c.z + bz * h);
      cantos.push({ t1: P(r6(c.x + u1.x * t), r6(c.z + u1.z * t)), t2: P(r6(c.x + u2.x * t), r6(c.z + u2.z * t)), m: P(r6(C.x - bx * raio), r6(C.z - bz * raio)) });
    }
    var m = fechado ? n : n - 1;
    for (var k = 0; k < m; k++) {
      var i0 = k, i1 = (k + 1) % n;
      var ini = cantos[i0] ? cantos[i0].t2 : pts[i0], fim = cantos[i1] ? cantos[i1].t1 : pts[i1];
      if (dist(ini, fim) > 1e-6) segs.push({ tipo: "reta", a: P(ini.x, ini.z), b: P(fim.x, fim.z) });
      if (cantos[i1] && (fechado || i1 < n - 1)) segs.push({ tipo: "arco", a: cantos[i1].t1, b: cantos[i1].t2, m: cantos[i1].m });
    }
    return { segmentos: segs, semRaio: semRaio };
  }
  /* a polilinha de uma lista de segmentos RETOS encadeados (null se tem arco ou se não emenda) */
  function polilinha(segs) {
    var pts = [];
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i]; if (s.tipo === "arco") return null;
      if (!pts.length) pts.push(P(s.a.x, s.a.z));
      else if (dist(pts[pts.length - 1], s.a) > 1e-6) return null;
      pts.push(P(s.b.x, s.b.z));
    }
    return pts;
  }
  /* TELHADO PARAMÉTRICO — "Selecionar linhas": as linhas clicadas (qualquer ordem e sentido) viram UM contorno fechado. Encadeia pelo ponto mais perto
     (até 1 m) e fecha cada canto pelo cruzamento das duas retas — face de parede que ficou curta ou passou do canto dá o canto certo. Menos de 3 linhas,
     linhas que não se emendam ou paralelas no canto → null (nada é criado e a tela diz por quê). Só trechos retos. */
  function contornoDeLinhas(segs) {
    var L = (segs || []).filter(function (s) { return s && s.tipo !== "arco" && s.a && s.b && dist(s.a, s.b) > 1e-6; });
    if (L.length < 3) return null;
    var usado = L.map(function () { return false; }), ord = [{ a: L[0].a, b: L[0].b }], i, k;
    usado[0] = true;
    for (i = 1; i < L.length; i++) {
      var fim = ord[ord.length - 1].b, mel = -1, inv = false, dm = 1.0;
      for (k = 0; k < L.length; k++) {
        if (usado[k]) continue;
        var da = dist(fim, L[k].a), db = dist(fim, L[k].b);
        if (da < dm) { dm = da; mel = k; inv = false; }
        if (db < dm) { dm = db; mel = k; inv = true; }
      }
      if (mel < 0) return null;
      usado[mel] = true; ord.push(inv ? { a: L[mel].b, b: L[mel].a } : { a: L[mel].a, b: L[mel].b });
    }
    if (dist(ord[ord.length - 1].b, ord[0].a) >= 1.0) return null;
    var pts = [], n = ord.length;
    for (i = 0; i < n; i++) {
      var s1 = ord[(i - 1 + n) % n], s2 = ord[i];
      var u1x = s1.b.x - s1.a.x, u1z = s1.b.z - s1.a.z, u2x = s2.b.x - s2.a.x, u2z = s2.b.z - s2.a.z, den = u1x * u2z - u1z * u2x;
      if (Math.abs(den) < 1e-9 * Math.sqrt((u1x * u1x + u1z * u1z) * (u2x * u2x + u2z * u2z))) return null;
      var t = ((s2.a.x - s1.a.x) * u2z - (s2.a.z - s1.a.z) * u2x) / den;
      pts.push(P(r6(s1.a.x + u1x * t), r6(s1.a.z + u1z * t)));
    }
    var area = 0; for (i = 0; i < n; i++) { var p0 = pts[i], p1 = pts[(i + 1) % n]; area += p0.x * p1.z - p1.x * p0.z; }
    return Math.abs(area) / 2 > 0.01 ? pts : null;
  }
  function pontoEmPoligono(p, pol) {
    var dentro = false;
    for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) {
      var a = pol[i], b = pol[j];
      if (((a.z > p.z) !== (b.z > p.z)) && (p.x < (b.x - a.x) * (p.z - a.z) / ((b.z - a.z) || 1e-12) + a.x)) dentro = !dentro;
    }
    return dentro;
  }
  function areaPol(pol) { var s = 0; for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) s += (pol[j].x + pol[i].x) * (pol[j].z - pol[i].z); return Math.abs(s / 2); }
  function distSeg(p, a, b) {
    var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2)) : 0;
    return dist(p, P(a.x + dx * t, a.z + dz * t));
  }
  /* tira os pontos do meio de trechos retos (a triangulação do corte deixa vértice no meio da face) */
  function simplificar(pts) {
    if (pts.length < 3) return pts;
    var out = [pts[0]];
    for (var i = 1; i < pts.length - 1; i++) {
      var a = out[out.length - 1], b = pts[i], c = pts[i + 1];
      var cr = (b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x), l = dist(a, c);
      if (l > 1e-9 && Math.abs(cr) / l < 2e-4) continue;
      out.push(b);
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  /* =================================================================
   * DUBLÊ do js/bimdesenho.js — o MESMO contrato, só "linha" e "retângulo".
   * ⚠ Some sozinho quando o real carrega (ver desenho()).
   * ================================================================= */
  var DUBLE = {
    dubl: true,
    ferramentas: function (alvo) {
      var L = [{ id: "linha", rotulo: "Linha", icone: "linha", dica: "Clique ponto a ponto.", pontos: "livre" }];
      if (alvo !== "eixo" && alvo !== "guarda") L.push({ id: "retangulo", rotulo: "Retângulo", icone: "retangulo", dica: "Dois cantos opostos.", pontos: 2 });
      return L;
    },
    gerar: function (id, pts, o) {
      pts = (pts || []).filter(function (p) { return p && fin(p.x) && fin(p.z); });
      if (id === "retangulo") {
        if (pts.length < 2) return { segmentos: [], fechado: true };
        var a = pts[0], c = pts[1];
        if (Math.abs(c.x - a.x) < 1e-6 || Math.abs(c.z - a.z) < 1e-6) return { segmentos: [], fechado: true };
        return { segmentos: retasDe([P(a.x, a.z), P(c.x, a.z), P(c.x, c.z), P(a.x, c.z)], true), fechado: true };
      }
      return { segmentos: retasDe(pts, false), fechado: false };
    },
    previa: function (id, pts, cur, o) { return this.gerar(id, (pts || []).concat(cur ? [cur] : []), o); }
  };

  /* =================================================================
   * A TELA
   * ================================================================= */
  function previaModelador() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function B() { return global.BIM || null; }
  function BB() { return global.BimBarraOpcoes || null; }
  function Pr() { return global.BimPrecisao || null; }
  function D2() { return global.Bim2D || null; }
  function Pr3() { var b = B(); try { return b && b.precisao ? b.precisao() : null; } catch (e) { return null; } }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  var NS = "http://www.w3.org/2000/svg";
  /* ferramentas que aceitam forma (as lineares e as de contorno) */
  var FORMA_SUBS = { parede: 1, viga: 1, laje: 1, furo: 1, forro: 1, guarda: 1, eixo: 1 };
  var CONTORNO = { laje: 1, furo: 1, forro: 1 };
  /* o parâmetro de instância que vira a folha (porta de giro da biblioteca RA) */
  var VIRAR_PARAM = ["Abre_para_fora", "Virar", "Inverter", "Espelhar"];

  var st = { ciclo: {}, id: null, cur: null, forma: null, geo: null, gk1: null, gk2: null, dig: null, tMov: 0, ultEv: null, texto: "" };

  var BimPlantaModelar = {
    /* puro (testes) */
    circulo3: circulo3, amostrarArco: amostrarArco, amostrar: amostrar, emRetas: emRetas, retasDe: retasDe, deslocar: deslocar, concordar: concordar,
    polilinha: polilinha, contornoDeLinhas: contornoDeLinhas, pontoEmPoligono: pontoEmPoligono, simplificar: simplificar, DUBLE: DUBLE,

    /* ⚠ CONTRATO: o js/bimdesenho.js real entra AQUI; sem ele, o dublê */
    desenho: function () { var D = global.BimDesenho; return (D && typeof D.ferramentas === "function" && typeof D.gerar === "function") ? D : DUBLE; },
    alvoForma: function (sub) { return sub; },
    _conjuntoTelhado: function () { try { var P3 = global.BimP3UI; return !!(P3 && P3.cfg && P3.cfg("telhado").conjunto === true); } catch (e) { return false; } },
    /* as ferramentas que desenham por forma (as lineares e as de contorno); o forro automático é um clique */
    aceitaForma: function (sub) {
      /* TELHADO PARAMÉTRICO: só o modo conjunto oferece as formas (Selecionar linhas, retângulo, polígono…); o telhado de sempre fica com a barra de sempre */
      if (!FORMA_SUBS[sub] && !(sub === "telhado" && this._conjuntoTelhado())) return false;
      try { if (global.BimContornoUI && global.BimContornoUI.modoNovo(sub)) return false; } catch (e0) {}   /* CONTORNO LIVRE: escolher paredes / edificação não desenham forma */
      if (sub === "forro") { try { if (global.BimForroUI && global.BimForroUI.cfg().modo !== "contorno") return false; } catch (e) {} }
      return true;
    },
    ativo: function () { return previaModelador() && !!this.api(); },
    api: function () { var b = B(); try { return b && b.planta2d ? b.planta2d() : null; } catch (e) { return null; } },
    /* a ferramenta do editor armada — Ambiente/Separador são da P2-D, que já trabalha na planta */
    ferramenta: function () {
      var a = this.api(); if (!a) return null;
      var t = a.traco(); if (!t.on || !t.sub) return null;
      try { if (global.BimAmbienteUI && global.BimAmbienteUI.ferramenta && global.BimAmbienteUI.ferramenta()) return null; } catch (e) {}
      return t.sub;
    },
    _def: function (id) { var P2 = D2(); var d = P2 && P2.def ? P2.def(id) : null; return d && d.tipo === "planta" && d.nivel ? d : null; },
    _vistaAtiva: function () { try { return global.Gestao && global.Gestao._bimVxEst ? global.Gestao._bimVxEst().ativa : null; } catch (e) { return null; } },
    /* a planta está na frente com uma ferramenta armada (o duplo clique é ponto, não "enquadrar") */
    ocupado: function () {
      var a = this._vistaAtiva(); if (!(this.ativo() && a)) return false;
      if (this._def(a)) return !!this.ferramenta();
      return !!(this.ferramenta() && global.BimVistaModelar && global.BimVistaModelar.ocupado(a, this.ferramenta()));   /* corte/elevação com a ferramenta armada: duplo clique também é ponto */
    },
    _escala: function (id) {
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null;
      var m = c && c.svg && c.svg.getScreenCTM ? c.svg.getScreenCTM() : null;
      return m && m.a > 0 ? m.a : 100;   /* px por metro */
    },
    _tol: function (id, px) { return Math.max(0.005, (px || 12) / this._escala(id)); },

    /* ------------------------------------------------ geometria de snap */
    _geo: function (id) {
      var b = B(), est = null; try { est = b && b.editarEstado ? b.editarEstado().estado : null; } catch (e) { est = null; }
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null, dados = c ? c.dados : null;
      /* METÁLICA (js/metalcriarui.js): com pilar, viga, diagonal, terça ou chapa armados, os EIXOS da
         grade também encaixam — o cruzamento de dois eixos é o ponto do pilar na planta de locação */
      var sub0 = this.ferramenta(), comEixos = (BB() && BB().snapLigado && BB().TIPOS_SNAP && BB().TIPOS_SNAP.indexOf("eixos") >= 0) ? !!(sub0 && BB().snapLigado("eixos")) : !!(sub0 && ((global.MetalCriarUI && global.MetalCriarUI.querEixos && global.MetalCriarUI.querEixos(sub0)) ||
        (global.MetalProntasUI && global.MetalProntasUI.querEixos && global.MetalProntasUI.querEixos(sub0)) ||   /* e as PEÇAS PRONTAS (js/metalprontasui.js) */
        (BB() && BB().querEixos && BB().querEixos(sub0)) ||   /* e a FUNDAÇÃO e o PILAR de concreto (14/10/2026, js/bimbarraopcoes.js) */
        (BB() && BB().snapLigado && BB().snapLigado("eixos"))));   /* e TODA ferramenta com "Eixos da grade" marcado no menu do Snap */
      if (st.geo && st.gk1 === est && st.gk2 === dados && st.geo.id === id && st.gk3 === comEixos) return st.geo;
      var R = Pr(), g = R ? R.geometria(est || {}, { avaliar: b && b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null, eixos: comEixos }) : { els: [], segs: [], pontos: [] };
      var segs = g.segs.slice(), pontos = g.pontos.slice();
      this._juntarDesenho(dados, segs, pontos);
      st.geo = { id: id, els: g.els, segs: segs, pontos: pontos, circs: g.circs || [] }; st.gk1 = est; st.gk2 = dados; st.gk3 = comEixos;   /* circs: pilar redondo, parede curva (quadrante, tangente) */
      return st.geo;
    },
    /* as linhas do DESENHO (corte e vista): o IFC importado também agarra — a parede nova nasce sobre a planta do projeto.
       Serve a planta e o corte/elevação (js/bimvistamodelar.js): as coordenadas do desenho são as do snap */
    _juntarDesenho: function (dados, segs, pontos) {
      var n = 0, MAX = 4000;
      function seg(a, q) {
        if (n >= MAX || dist(a, q) < 1e-4) return;
        n++; var id2 = "d" + n;
        segs.push({ a: a, b: q, id: id2, k: "desenho" });
        pontos.push({ p: a, tipo: "fim", id: id2 }, { p: q, tipo: "fim", id: id2 }, { p: P((a.x + q.x) / 2, (a.z + q.z) / 2), tipo: "meio", id: id2 });
      }
      if (!dados) return;
      (dados.cortes || []).forEach(function (pl) {
        if (!Array.isArray(pl)) return;
        var q = simplificar(pl.filter(function (x) { return x && fin(x[0]) && fin(x[1]); }).map(function (x) { return P(x[0], x[1]); }));
        for (var i = 0; i + 1 < q.length; i++) seg(q[i], q[i + 1]);
      });
      (dados.linhas || []).forEach(function (l) { if (l && fin(l[0]) && fin(l[1]) && fin(l[2]) && fin(l[3])) seg(P(l[0], l[1]), P(l[2], l[3])); });
    },
    /* a peça do editor sob o ponto (pegada); porta/janela só aceita parede */
    _alvo: function (id, sub, raw) {
      var g = this._geo(id), tol = this._tol(id, 8), soParede = sub === "familia" && this._familiaHospedada(), best = null, bestA = Infinity;
      g.els.forEach(function (el) {
        if (soParede && el.tipo !== "parede") return;
        if (el.cantos && el.cantos.length >= 3 && pontoEmPoligono(raw, el.cantos)) { var a = areaPol(el.cantos); if (a < bestA) { bestA = a; best = el.id; } }
      });
      if (best != null) return best;
      var dm = tol;
      g.els.forEach(function (el) {
        if (soParede && el.tipo !== "parede") return;
        (el.segs || []).forEach(function (s) { var d = distSeg(raw, s.a, s.b); if (d < dm) { dm = d; best = el.id; } });
      });
      return best;
    },
    _familiaHospedada: function () {
      var a = this.api(), t = a ? a.traco() : null, fs = t && t.famSel, b = B();
      if (!fs || !b) return false;
      try {
        var lst = global.FamiliaUI && global.FamiliaUI.biblioteca ? global.FamiliaUI.biblioteca() : [];
        var f = lst.filter(function (x) { return x.id === fs.famId; })[0];
        if (f) return f.hospedagem === "parede";
        var av = b.familiaAvaliar(fs.famId, fs.tipoId, fs.inst || {}); return !!(av && av.abertura);
      } catch (e) { return false; }
    },

    /* --------------------------------------------- o ponto (snap + ângulo) */
    _base: function (sub) {
      var F = st.forma;
      if (F && F.sub === sub && F.pts.length) { var u = F.pts[F.pts.length - 1]; return { snap: u, ang: F.f.pontos === "livre" ? u : null }; }
      var b = B(), pz = b && b.precisao ? b.precisao() : null;
      if (pz && pz.ferramenta && pz.ferramenta()) { var q = pz.basePlanta ? pz.basePlanta() : null; return { snap: q, ang: q }; }
      /* T4: o telhado por linha/corte trava e cota a partir do último ponto dele (js/bimp3ui.js) */
      if (sub === "telhado" && global.BimP3UI && global.BimP3UI._m3d && global.BimP3UI._m3d.base) { var bT = global.BimP3UI._m3d.base(); if (bT) return { snap: bT, ang: bT }; }
      var a = this.api(), t = a ? a.traco() : null;
      /* laje/furo por retângulo: o 2º ponto é o canto oposto — a diagonal não trava em ângulo */
      var diagonal = (sub === "laje" || sub === "furo") && t && t.lajeModo === "retangulo" && t.pts.length === 1;
      if (t && t.p1) return { snap: t.p1, ang: BB() && BB().ehTraco(sub) && !diagonal ? t.p1 : null };
      return { snap: null, ang: null };
    },
    _ponto: function (id, ev, p, sub) {
      var cur = P(p[0], p[1]), R = Pr(), Bo = BB(), cfg = Bo ? Bo.cfg(sub) : null, base = this._base(sub), tol = this._tol(id, 12);
      var sn = null, lista = [], cic = null;
      /* PORTA E JANELA: o lugar é na parede (vaoEm), não nos encaixes gerais da planta — o prolongamento de uma parede qualquer puxava o clique para fora
         do que a prévia mostrava, e a guia e o nome dele ficavam por cima da porta */
      if (sub === "familia" && this._familiaHospedada()) {
        var wv = this._alvo(id, "familia", cur), v0 = wv != null ? this.vaoEm(this._paredeDe(wv), cur, 1 / this._escala(id)) : null;
        return { p: v0 && v0.pose ? P(v0.pose.x, v0.pose.z) : cur, raw: cur, sn: null, tol: tol, base: null, graus: null, dist: 0, travado: false, lista: [], tabIdx: 0, tabN: 0, vao: v0 };
      }
      if (R && cfg && cfg.snap) {
        var T = {}; (R.TIPOS || []).forEach(function (t) { T[t] = !cfg.tipos || cfg.tipos[t] !== false; }); T.grade = !!cfg.grade && T.grade;
        lista = R.snapTodos(cur, this._geo(id), { tol: tol, tipos: T, ref: base.snap, grade: cfg.grade ? cfg.passo : 0, prefereCentro: !!(R.CENTRO_SUB && R.CENTRO_SUB[sub]) });   /* fundação e pilar: cruzamento de eixos e centro primeiro */
        /* TAB: dois pontos concorrem no mesmo lugar — o Tab percorre a lista (o escolhido vale para o marcador E para o clique) */
        cic = R.escolherCiclo(st.ciclo, lista, ev && isFinite(ev.clientX) ? { x: ev.clientX, y: ev.clientY } : null, false);
        sn = cic.sn;
      }
      var q = sn ? P(sn.p.x, sn.p.z) : cur, forte = !!(sn && R && (R.forteParaTrava ? R.forteParaTrava(sub, sn, (this._geo(id) || {}).els, R.CLASSE) : (R.CLASSE[sn.sub || sn.tipo] <= 1 || sn.tipo === "paralelo" || sn.tipo === "rastreamento"))), aj = null;   /* ⚠ no TUBO a projeção da louça não trava o giro (bimprecisao forteParaTrava) */   /* o paralelo e a guia do rastreamento mandam na direção (não a trava) */
      if (base.ang && Bo && !forte) {
        /* o ponto da GRADE não entra na trava: projetar o nó da grade na direção travada dá um
           comprimento quebrado (2,97 m). Trava o CURSOR e o comprimento anda no passo da grade.
           Extensão/próximo são alinhamento de verdade: esses entram como estão. */
        var daGrade = !sn || sn.tipo === "grade";
        aj = Bo.ajustarPontoCom(base.ang, daGrade ? cur : q, cfg, !!(ev && ev.shiftKey));
        if (aj.travado) {
          if (daGrade && cfg.snap && cfg.grade) aj = Bo.arredondar(base.ang, aj, cfg.passo);
          q = aj.p;
          sn = (daGrade && sn) ? { p: q, tipo: "grade" } : (sn && dist(q, sn.p) <= 1e-6 ? sn : null);
        }
      }
      /* LINHA-GUIA do tubo (25/12/2026, js/hidguias.js): alinha com o que está ao lado e embaixo; em cima de um alvo de ligação o clique é dele */
      if (sub === "inst" && global.BimInstUI && global.BimInstUI.alinharPonto) {
        var U0 = global.BimInstUI, noAlvo = !!(U0.alvoEm && U0.alvoEm(cur)) || !!(global.HidSelecaoUI && global.HidSelecaoUI.encaixeDoClique && global.HidSelecaoUI.encaixeDoClique(U0.cfg && U0.cfg.sistema));
        if (noAlvo) { if (global.HidGuias) global.HidGuias.limpar(); }
        else { var al = U0.alinharPonto(base.ang || null, q, ev, { desenhar: true }); if (al) { q = P(al.p.x, al.p.z); if (sn && dist(q, sn.p) > 1e-6) sn = null; } }
      }
      var ref = base.ang || base.snap;
      return { p: q, raw: cur, sn: sn, tol: tol, base: ref, graus: ref && dist(ref, q) > 1e-9 && Bo ? Bo.grausDe(ref, q) : null, dist: ref ? dist(ref, q) : 0, travado: !!(aj && aj.travado),
               lista: lista, tabIdx: cic ? cic.idx : 0, tabN: cic ? cic.n : 0 };
    },
    /* a planta clicada é o nível em que a peça nasce */
    _nivelDaPlanta: function (d) {
      var U = global.BimArqUI; if (!U || !U.ativo || !U.ativo() || !d || !d.nivel) return;
      try {
        var L = U.niveis() || [], real = L.some(function (n) { return String(n.id) === String(d.nivel.id); });
        if (real && String((U.cfg() || {}).nivelId) !== String(d.nivel.id)) {
          U.cfg().nivelId = d.nivel.id; U.enviar();
          if (BB() && BB().pintar) BB().pintar();
          status("Nível atual: " + d.nivel.nome + " (a planta aberta).");
        } else if (U.garantirContexto) U.garantirContexto();   /* S8: mesma cota, outra vista (piso × estrutural): a regra do topo da viga muda */
      } catch (e) {}
    },

    /* ------------------------------------------------ o forma de desenho */
    modoForma: function (sub) {
      var Bo = BB(); if (!this.aceitaForma(sub) || !Bo) return null;
      var f = Bo.formaAtual(sub); if (!f) return null;
      /* TELHADO PARAMÉTRICO: com o contorno já desenhado esperando a aresta da queda, o clique é da queda (o caminho de sempre), não de outra forma */
      if (sub === "telhado") { try { var m3q = global.BimP3UI && global.BimP3UI._m3d; if (m3q && m3q.quedaPendente && m3q.quedaPendente()) return null; } catch (eq) {} }
      if (f.id === "linha") {
        /* linha: o traço de sempre (cada clique, uma peça; Ctrl+Z desfaz uma). Parede com
           deslocamento ou raio coleta a polilinha toda e cria no Enter, com os cantos certos */
        var c = Bo.cfg(sub);
        if (sub === "parede" && (Math.abs(c.desloc) > 1e-9 || c.raio > 1e-9)) return { id: "linha", rotulo: f.rotulo, pontos: "livre", composta: true };
        return null;
      }
      return f;
    },
    _opcoesForma: function (sub) { var c = BB() ? BB().cfg(sub) : {}; return { alvo: sub, lados: c.lados, raio: c.raio, desloc: c.desloc }; },
    /* um ponto da forma (planta ou 3D) */
    _formaPonto: function (sub, f, p, raw, id) {
      var F = st.forma;
      if (!F || F.sub !== sub || F.f.id !== f.id) { this._formaLimpar(); F = st.forma = { sub: sub, f: f, pts: [], picks: [] }; }
      if (f.id === "selecionarLinhas") {
        var g = id ? this._geo(id) : null, best = null, dm = id ? this._tol(id, 10) : 0.2;
        (g ? g.segs : []).forEach(function (s) { var d = distSeg(raw, s.a, s.b); if (d < dm) { dm = d; best = s; } });
        if (!best) { status("Selecionar linhas: clique perto de uma linha (parede, eixo ou linha do desenho). Enter cria."); return; }
        F.picks.push({ tipo: "reta", a: P(best.a.x, best.a.z), b: P(best.b.x, best.b.z) });
        status(F.picks.length + " linha(s) — clique outra ou Enter para criar.");
        return;
      }
      var tolF = id ? this._tol(id, 10) : 0.15;
      if (f.pontos === "livre" && F.pts.length >= 3 && dist(p, F.pts[0]) <= tolF) { this._formaConcluir(true); return; }
      F.pts.push(P(p.x, p.z));
      if (typeof f.pontos === "number" && F.pts.length >= f.pontos) { this._formaConcluir(false); return; }
      status(this._formaDica(F));
    },
    _formaDica: function (F) {
      if (!F) return "";
      if (F.f.pontos === "livre") return F.f.rotulo + ": " + F.pts.length + " ponto(s) — Enter termina; clique no 1º ponto fecha; Esc cancela.";
      return F.f.rotulo + ": ponto " + (F.pts.length + 1) + " de " + F.f.pontos + (F.f.dica ? " (" + F.f.dica + ")" : "") + ". Esc cancela.";
    },
    _formaLimpar: function () {
      st.forma = null;
      var a = this.api(); if (a && a.previa3d) a.previa3d(null);
      if (st.id) this._desenhar(st.id);
    },
    /* Enter / último ponto / clique no 1º ponto: gera os segmentos e cria as peças */
    _formaConcluir: function (fechar) {
      var F = st.forma; if (!F) return false;
      var D = this.desenho(), o = this._opcoesForma(F.sub), g = null;
      if (F.f.id === "selecionarLinhas") g = { segmentos: F.picks.slice(), fechado: false };
      else if (F.f.composta) g = { segmentos: retasDe(F.pts, fechar), fechado: !!fechar };
      else { try { g = D.gerar(F.f.id, F.pts.slice(), o); } catch (e) { g = null; } }
      this._formaLimpar();
      if (!g || !g.segmentos || !g.segmentos.length) { status("A forma não gerou nenhum trecho: confira os pontos."); return false; }
      if (fechar && !g.fechado && g.segmentos.length >= 2) {
        var s0 = g.segmentos[0], sN = g.segmentos[g.segmentos.length - 1];
        if (dist(sN.b, s0.a) > 1e-6) g.segmentos.push({ tipo: "reta", a: P(sN.b.x, sN.b.z), b: P(s0.a.x, s0.a.z) });
        g.fechado = true;
      }
      return this._criar(F.sub, g);
    },
    _criar: function (sub, g) {
      var a = this.api(); if (!a) return false;
      var segs = g.segmentos.filter(function (s) { return s && s.a && s.b && fin(s.a.x) && fin(s.a.z) && fin(s.b.x) && fin(s.b.z); }), fechado = !!g.fechado, nota = "";
      /* TELHADO PARAMÉTRICO: o contorno das linhas/forma vai para a ferramenta de Telhado, que pergunta a aresta da queda (js/bimp3ui.js criarPorContorno) */
      if (sub === "telhado") {
        var pl0 = polilinha(segs), ct = null;
        if (pl0 && pl0.length > 2 && fechado) { if (dist(pl0[0], pl0[pl0.length - 1]) < 1e-6) pl0.pop(); ct = pl0; }
        if (!ct) ct = contornoDeLinhas(segs);
        var m3 = global.BimP3UI && global.BimP3UI._m3d;
        if (!ct || ct.length < 3) { status("Telhado: as linhas não fecham um contorno. Escolha 3 ou mais linhas que se emendam (cada ponta a menos de 1 m da próxima) e tecle Enter."); return false; }
        if (!m3 || !m3.criarPorContorno) { status("Telhado: a ferramenta não está pronta para receber o contorno."); return false; }
        return !!m3.criarPorContorno(ct, {});
      }
      if (CONTORNO[sub] || sub === "guarda") {
        var pts = amostrar(segs, 10);
        if (fechado && pts.length > 2 && dist(pts[0], pts[pts.length - 1]) < 1e-6) pts.pop();
        var ok = a.contorno(pts);
        this._status(); return ok;
      }
      if (sub === "parede") {
        var c = BB() ? BB().cfg("parede") : { desloc: 0, raio: 0 }, pl = polilinha(segs);
        if (pl && fechado && pl.length > 2 && dist(pl[0], pl[pl.length - 1]) < 1e-6) pl.pop();
        if (Math.abs(c.desloc) > 1e-9) {
          if (pl) { pl = deslocar(pl, fechado, c.desloc); segs = retasDe(pl, fechado); }
          else nota = " (o deslocamento vale para traço reto; com arco a parede fica na linha clicada)";
        }
        if (c.raio > 1e-9 && pl) { var cc = concordar(pl, fechado, c.raio); segs = cc.segmentos; if (cc.semRaio) nota += " — " + cc.semRaio + " canto(s) sem espaço para o raio de " + fmt(c.raio) + " m ficaram vivos"; }
      } else segs = emRetas(segs, 10);   /* viga e eixo: retos */
      var r = a.criarSegmentos(sub, segs);
      if (r && r.ok) status((BB() ? BB().rotulo(sub) : sub) + ": " + r.n + " peça(s) criada(s) de uma vez (Ctrl+Z desfaz a forma inteira)" + nota + ".");
      else status("Nada foi criado: os trechos ficaram curtos demais.");
      return !!(r && r.ok);
    },

    /* ------------------------------------------------ cliques e movimento na planta */
    clique2d: function (id, ev, p) {
      if (!this.ativo() || !p || (ev && ev.button !== 0)) return false;
      var sub = this.ferramenta(); if (!sub) return false;
      /* TUBO NO CORTE (17/10/2026, js/biminstui.js cliqueCorte): no corte e na elevação o tubo se desenha também —
         subida, descida, inclinado e mudança de cota no plano do corte */
      if (sub === "inst" && global.BimInstUI && global.BimInstUI.cliqueCorte && global.BimInstUI.cliqueCorte(id, ev, p)) return true;
      /* T6 (js/bimp3ui.js BimTelhadoCorte): o telhado "Por corte" se desenha DENTRO da vista de corte/elevação (perfil beiral → cumeeira, começo e fim) */
      if (sub === "telhado" && global.BimTelhadoCorte && global.BimTelhadoCorte.cliqueCorte && global.BimTelhadoCorte.cliqueCorte(id, ev, p)) return true;
      var d = this._def(id);
      /* CORTE e ELEVAÇÃO (23/10/2026, js/bimvistamodelar.js): parede, pilar, viga, porta, janela e componente se modelam no plano da vista */
      if (!d) return !!(global.BimVistaModelar && global.BimVistaModelar.clique(id, ev, p, sub));
      /* as setas da porta: virar a folha da peça já colocada */
      var seta = ev && ev.target && ev.target.closest ? ev.target.closest("[data-pm-virar]") : null;
      if (seta) { this._virarColocada(seta.getAttribute("data-pm-virar")); return true; }
      this._nivelDaPlanta(d);
      st.id = id;
      var r = this._ponto(id, ev, p, sub);
      if (r.vao && !r.vao.c.ok) { st.cur = r; this._desenhar(id); status(r.vao.c.erro + " Nada foi colocado."); return true; }
      /* TUBO: perto de um ponto de ligação (louça, caixa, tubo) vale o ponto CRU — o snap e a trava da planta o
         levariam para longe do alvo; a ferramenta de tubo trava e agarra por conta própria (js/biminstui.js) */
      if (sub === "inst" && r.raw && global.BimInstUI && global.BimInstUI.alvoEm && global.BimInstUI.alvoEm(r.raw)) r.p = r.raw;
      this._fecharDig();
      /* TUBO JÁ (29/11/2026): a prévia do trecho que este clique cria fica na planta até o desenho novo chegar (js/bim2dui.js fixarJa) —
         sem isso o tubo sumia da tela por ~1 s (refazer as instalações + extrair a planta) e só depois aparecia */
      var fixo = null, opsAntes = null;
      if (sub === "inst") {
        try { var c0 = D2() && D2()._cache ? D2()._cache[id] : null, tp = c0 && c0.svg ? c0.svg.querySelector("g.pm-tubo-prev") : null;
          if (tp && tp.style.display !== "none") { fixo = tp.cloneNode(true); fixo.setAttribute("class", "pm-tubo-fixo"); fixo.removeAttribute("data-pm-tubo-prev"); var lo = B() && B().editarOps ? B().editarOps() : null; opsAntes = lo ? [lo.length, lo[lo.length - 1]] : null; } } catch (eF) { fixo = null; }
      }
      this._aplicarPonto(id, sub, r.p, r.raw, { shift: !!(ev && ev.shiftKey), ctrl: !!(ev && (ev.ctrlKey || ev.metaKey)), alt: !!(ev && ev.altKey) }, r.tol);
      if (fixo && opsAntes) { try { var lo2 = B().editarOps(); if (lo2.length > opsAntes[0]) D2().fixarJa(id, fixo); } catch (eF2) {} }
      st.ciclo = {};   /* o clique mexeu na geometria: o Tab recomeça do 1º candidato */
      st.cur = this._ponto(id, ev, p, sub); this._desenhar(id);
      return true;
    },
    _aplicarPonto: function (id, sub, q, raw, mods, tol) {
      var a = this.api(); if (!a) return;
      var f = this.modoForma(sub);
      if (f) { this._formaPonto(sub, f, q, raw, id); this._desenhar(id); return; }
      var b = B(), pz = b && b.precisao ? b.precisao() : null;
      /* o ponto CRU e a tolerância da escala da planta vão junto: o Alinhar procura a LINHA perto do clique, não o ponto do snap */
      if (pz && pz.ferramenta && pz.ferramenta() && pz.cliquePlanta) { mods.raw = raw; mods.tol = tol; pz.cliquePlanta(q, this._alvo(id, sub, raw), mods); this._status(); return; }
      var t = a.traco();
      /* clique no 1º ponto fecha o contorno (laje, forro, furo) — com a escala DA PLANTA */
      if (CONTORNO[sub] && t.pts.length >= 3 && dist(q, t.pts[0]) <= (tol || 0.1)) { a.fechar(); this._status(); return; }
      a.clique(q, { alvoId: this._alvo(id, sub, raw), shift: mods.shift, ctrl: mods.ctrl });
      this._status();
    },
    _status: function () {
      var a = this.api(); if (!a) return;
      var h = String(a.traco().dica || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
      if (h) status(h);
    },
    mover2d: function (id, ev, p) {
      var self = this;
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null; if (!c || !c.el) return;
      var sub = this.ativo() ? this.ferramenta() : null;
      /* FLUIDEZ: TUBO NO CORTE — a prévia elástica do traço (js/biminstui.js moverCorte) */
      if (sub === "inst" && !this._def(id) && global.BimInstUI && global.BimInstUI.moverCorte && global.BimInstUI.moverCorte(id, ev, p)) return;
      if (sub === "telhado" && !this._def(id) && global.BimTelhadoCorte && global.BimTelhadoCorte.moverCorte && global.BimTelhadoCorte.moverCorte(id, ev, p)) return;   /* T6: o elástico do perfil no corte */
      if (sub && !this._def(id) && global.BimVistaModelar && global.BimVistaModelar.mover(id, ev, p, sub)) return;   /* corte/elevação */
      if (!sub || !this._def(id)) { if (c.el.hasAttribute("data-pm-ferr")) { c.el.removeAttribute("data-pm-ferr"); this._limparCamada(id); } return; }
      c.el.setAttribute("data-pm-ferr", sub);
      if (!p) return;
      st.ultEv = { x: ev.clientX, y: ev.clientY, shift: !!ev.shiftKey };
      /* TUBO (inst): a prévia segue o mouse a cada QUADRO (requestAnimationFrame), não por relógio — o último movimento ganha, sem fila */
      if (sub === "inst" && typeof requestAnimationFrame === "function") {
        st.pend = { id: id, ev: ev, p: p, sub: sub };
        if (!st.raf) st.raf = requestAnimationFrame(function () {
          st.raf = 0; var pd = st.pend; st.pend = null; if (!pd || !self.ferramenta()) return;
          var t0 = performance.now();
          st.id = pd.id; st.cur = self._ponto(pd.id, pd.ev, pd.p, pd.sub);
          /* O ÍMÃ (js/hidsugestao.js): a sugestão segue o cursor — do cache é barato; a rota nova só sai com o mouse parado (BimInstUI.SUG_ESPERA) */
          try { if (st.cur && st.cur.p && global.BimInstUI && global.BimInstUI.sugestaoMover) global.BimInstUI.sugestaoMover({ x: st.cur.p.x, z: st.cur.p.z }); } catch (eSg) {}
          self._desenhar(pd.id);
          st.medidas = st.medidas || []; st.medidas.push(performance.now() - t0); if (st.medidas.length > 400) st.medidas.shift();
        });
        return;
      }
      var agora = Date.now(); if (agora - st.tMov < 25) return; st.tMov = agora;
      st.id = id; st.cur = this._ponto(id, ev, p, sub);
      this._desenhar(id);
    },
    /* ⚠ depois do quadro: o Bim2D.atualizar devolve o zoom (viewBox) DEPOIS de redesenhar, e a escala
       medida antes punha as setas da porta longe da parede — elas pulavam no primeiro movimento */
    aposDesenhar: function (id) { var self = this; if (st.id === id && this.ferramenta()) setTimeout(function () { if (st.id === id && self.ferramenta()) self._desenhar(id); }, 0); },
    /* ------------------------------------------------ PRÉVIA REAL DO TUBO NA PLANTA (16/11/2026, js/bimtuboprevia.js)
       Um polígono (a faixa do tubo, com a largura do DE em metros — na escala da planta) e dois encaixes de conexão são criados UMA vez
       por vista (g.pm-tubo-prev) e só têm os atributos trocados a cada quadro. A cor é a do sistema; a pena, o contorno fino da planta. */
    /* gancho de teste: a última prévia do tubo (largura, cor, conexões) e quantas vezes o nó SVG foi criado */
    tuboPrev: function () { return st.tuboPrev || null; },
    tempos: function () { return (st.medidas || []).slice(); },
    /* O ÍMÃ: a BimInstUI pede o redesenho quando a sugestão muda (rota nova calculada com o mouse parado, ou limpa) */
    /* ⚠ NUNCA DESENHAR A PLANTA DUAS VEZES NO MESMO QUADRO (20/12/2026, medido na e2e-hid-ima): o _desenhar refaz a camada inteira
       (~37 ms na planta do banheiro com o PC carregado; 641 ms numa rodada) e o ímã pedia um a mais a cada troca de destino, por cima do
       desenho do próprio movimento. Agora o pedido vai ao próximo quadro e CAI se, até lá, a planta já foi desenhada (o movimento
       seguinte desenha a sugestão junto). Com o mouse parado (a rota que chegou pelo temporizador), desenha uma vez no próximo quadro. */
    /* ⚠ O PEDIDO MAIS NOVO VALE (20/12/2026, e2e-hid-ima [h], água): o quadro já agendado guardava o nº do desenho da hora em que FOI agendado e o
       pedido seguinte voltava cedo ("já tem quadro"). Roteiro medido: pedido (n=284) → o movimento desenha (n=285, ainda sem a rota) → a rota chega
       pelo temporizador e pede de novo → caía por já haver quadro → o quadro vê 284 ≠ 285 e não desenha → a rota calculada NUNCA aparecia. */
    redesenharSugestao: function () {
      if (!(st.id && this.ferramenta())) return;
      this._sugPedido = this._nDesenho || 0;
      if (this._sugRaf) return;
      var self = this;
      var f = function () { self._sugRaf = 0; if ((self._nDesenho || 0) !== self._sugPedido) return; if (st.id && self.ferramenta()) self._desenhar(st.id); };
      this._sugRaf = (typeof requestAnimationFrame === "function") ? requestAnimationFrame(f) : setTimeout(f, 16);
    },
    /* a rota sugerida TRACEJADA na planta: os trechos horizontais na cor do sistema, a ventilação em verde, as subidas/descidas como anel */
    _sugestaoPlanta: function (g, u) {
      var U = global.BimInstUI, segs = U && U.sugestaoSegs ? U.sugestaoSegs() : [], I = global.BimInst;
      if (!segs || !segs.length) return 0;
      var n = 0;
      segs.forEach(function (q) {
        var cor = q.sistema === "ventilacao" ? "#2e7d32" : ((I && I.SISTEMAS && I.SISTEMAS[q.sistema] && I.SISTEMAS[q.sistema].cor) || "#b0413e");
        var e;
        if (q.vertical) {
          e = document.createElementNS(NS, "circle"); e.setAttribute("cx", r6(q.a.x)); e.setAttribute("cy", r6(q.a.z)); e.setAttribute("r", r6(5 * u));   // hid:ok 5 px: anel da subida
        } else {
          e = document.createElementNS(NS, "line"); e.setAttribute("x1", r6(q.a.x)); e.setAttribute("y1", r6(q.a.z)); e.setAttribute("x2", r6(q.b.x)); e.setAttribute("y2", r6(q.b.z));
        }
        e.setAttribute("class", "pm-sugestao"); e.setAttribute("data-sistema", q.sistema || ""); e.setAttribute("vector-effect", "non-scaling-stroke");
        e.style.stroke = cor; g.appendChild(e); n++;
      });
      return n;
    },
    _tuboLimpar: function (c) { var tg = c && c.svg ? c.svg.querySelector("g.pm-tubo-prev") : null; if (tg && tg.parentNode) tg.parentNode.removeChild(tg); },
    _tuboCfg: function () {
      var U = global.BimInstUI, cfg = U && U.cfg; if (!cfg || ["tubo", "eletroduto", "eletrocalha", "duto"].indexOf(cfg.ferramenta) < 0) return null;
      return global.BimTuboPrevia && global.BimInst ? cfg : null;
    },
    _tuboPlanta: function (id, c, g, p1, p2) {
      var cfg = this._tuboCfg(), TP = global.BimTuboPrevia; if (!cfg || !TP || !p1 || !p2) { this._tuboLimpar(c); return; }
      var b = B(), est = null; try { est = b.editarEstado().estado; } catch (e) { est = null; }
      var I = global.BimInst, trs = ((est && est.instalacoes && est.instalacoes.trechos) || []);
      var pr = TP.preparar(cfg, trs, { x: p1.x, z: p1.z }, { x: p2.x, z: p2.z }, global.HidGeo, I.MATERIAIS, I.SISTEMAS);
      if (!(pr.faixa.L > 1e-6)) { this._tuboLimpar(c); return false; }
      var tg = c.svg.querySelector("g.pm-tubo-prev"), u = 1 / this._escala(id), fresco = false;
      if (!tg) {
        fresco = true; tg = document.createElementNS(NS, "g"); tg.setAttribute("class", "pm-tubo-prev"); tg.setAttribute("pointer-events", "none"); tg.setAttribute("data-pm-tubo-prev", "1");
        var pg = document.createElementNS(NS, "polygon"); pg.setAttribute("class", "pm-tubo-faixa"); pg.setAttribute("vector-effect", "non-scaling-stroke"); tg.appendChild(pg);
        for (var k = 0; k < 2; k++) {
          var cx = document.createElementNS(NS, "g"); cx.setAttribute("class", "pm-tubo-cx"); cx.style.display = "none";
          var bar = document.createElementNS(NS, "line"), dsc = document.createElementNS(NS, "circle");
          [bar, dsc].forEach(function (e2) { e2.setAttribute("vector-effect", "non-scaling-stroke"); cx.appendChild(e2); });
          bar.setAttribute("class", "pm-tubo-barra"); dsc.setAttribute("class", "pm-tubo-disco"); tg.appendChild(cx);
        }
        st.tuboCriados = (st.tuboCriados || 0) + 1;
      }
      if (tg.parentNode !== c.svg) c.svg.insertBefore(tg, g && g.parentNode === c.svg ? g : null);
      var poly = tg.firstChild, pts = pr.faixa.pts, cor = pr.cor;
      poly.setAttribute("points", r6(pts[0].x) + "," + r6(pts[0].z) + " " + r6(pts[1].x) + "," + r6(pts[1].z) + " " + r6(pts[2].x) + "," + r6(pts[2].z) + " " + r6(pts[3].x) + "," + r6(pts[3].z));
      poly.style.fill = cor; poly.style.fillOpacity = "0.55"; poly.style.stroke = cor; poly.style.strokeWidth = "0.9";
      poly.setAttribute("data-de", String(pr.de)); poly.setAttribute("data-comp", String(r6(pr.faixa.L)));
      var slots = tg.querySelectorAll("g.pm-tubo-cx"), i;
      for (i = 0; i < slots.length; i++) {
        var cn = pr.conexoes[i], sl = slots[i];
        if (!cn) { sl.style.display = "none"; continue; }
        var sy = cn.simbolo, bar2 = sl.firstChild, dsc2 = sl.lastChild;
        sl.style.display = ""; sl.setAttribute("data-conexao", cn.tipo); sl.setAttribute("data-simbolo", sy.chave); sl.setAttribute("data-graus", String(cn.graus));
        dsc2.setAttribute("cx", r6(cn.x)); dsc2.setAttribute("cy", r6(cn.z)); dsc2.setAttribute("r", r6(sy.raio));
        dsc2.style.fill = cn.tipo === "te" ? "var(--d2-papel, #fff)" : cor; dsc2.style.fillOpacity = cn.tipo === "te" ? "0.9" : "0.9"; dsc2.style.stroke = cor; dsc2.style.strokeWidth = "1.2";
        if (cn.tipo === "te" && cn.hx != null) {
          var hl = Math.sqrt(cn.hx * cn.hx + cn.hz * cn.hz) || 1, ux = cn.hx / hl * sy.barra / 2, uz = cn.hz / hl * sy.barra / 2;
          bar2.setAttribute("x1", r6(cn.x - ux)); bar2.setAttribute("y1", r6(cn.z - uz)); bar2.setAttribute("x2", r6(cn.x + ux)); bar2.setAttribute("y2", r6(cn.z + uz));
          bar2.style.stroke = cor; bar2.style.strokeWidth = "3"; bar2.style.display = "";
        } else bar2.style.display = "none";
      }
      st.tuboPrev = { de: pr.de, comp: pr.faixa.L, cor: cor, conexoes: pr.conexoes.map(function (x) { return { tipo: x.tipo, graus: x.graus }; }), criados: st.tuboCriados || 0, fresco: fresco };
      return true;
    },
    _limparCamada: function (id) {
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null; if (!c) return;
      var g = c.svg ? c.svg.querySelector("g.pm-cam") : null; if (g) g.parentNode.removeChild(g);
      this._tuboLimpar(c);
      var rt = c.tela ? c.tela.querySelector(".pm-rot") : null; if (rt) rt.style.display = "none";
      var rs = c.tela ? c.tela.querySelector(".pm-snaprot") : null; if (rs) rs.style.display = "none";
    },

    /* ------------------------------------------------ o desenho da prévia (SVG) */
    _desenhar: function (id) {
      if (global.FerramaoGeral) global.FerramaoGeral.aviso("vista");   /* FERRAMENTA NA MÃO: o ponto do ímã sai DEPOIS do movimento do mouse; sem este aviso a ferramenta parava no ponto anterior */
      this._nDesenho = (this._nDesenho || 0) + 1;   /* o redesenharSugestao adiado confere: já desenhou neste meio-tempo → não repete */
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null; if (!c || !c.svg) return;
      var sub = this.ferramenta(); if (!sub) { this._limparCamada(id); return; }
      var g = c.svg.querySelector("g.pm-cam");
      if (!g) { g = document.createElementNS(NS, "g"); g.setAttribute("class", "pm-cam"); g.setAttribute("pointer-events", "none"); }
      if (g.parentNode !== c.svg || c.svg.lastChild !== g) c.svg.appendChild(g);
      while (g.firstChild) g.removeChild(g.firstChild);
      var a = this.api(), t = a ? a.traco() : null, r = st.cur, u = 1 / this._escala(id);
      function el(tag, at) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); e.setAttribute("vector-effect", "non-scaling-stroke"); g.appendChild(e); return e; }
      function caminho(pts, cls, fechar) { if (!pts || pts.length < 2) return null; var dd = ""; pts.forEach(function (q, i) { dd += (i ? "L" : "M") + r6(q.x) + " " + r6(q.z); }); if (fechar) dd += "Z"; return el("path", { d: dd, "class": cls }); }
      var F = st.forma;
      if (F && F.sub === sub) {
        var segsF = [];
        if (F.f.id === "selecionarLinhas") segsF = F.picks.slice();
        else {
          var gp = null;
          try { gp = F.f.composta ? { segmentos: retasDe(F.pts.concat(r ? [r.p] : []), false) } : this.desenho().previa(F.f.id, F.pts.slice(), r ? r.p : null, this._opcoesForma(sub)); } catch (e) { gp = null; }
          segsF = gp && gp.segmentos ? gp.segmentos : [];
        }
        caminho(amostrar(segsF, 6), "pm-forma");
        F.pts.forEach(function (q) { el("circle", { cx: r6(q.x), cy: r6(q.z), r: r6(3 * u), "class": "pm-vert" }); });
      } else if (t && t.p1 && r && BB() && BB().ehTraco(sub) && !CONTORNO[sub] && sub !== "guarda") {
        if (sub === "parede" && dist(t.p1, r.p) > 1e-6) {
          var dx = r.p.x - t.p1.x, dz = r.p.z - t.p1.z, L = Math.sqrt(dx * dx + dz * dz), h = (t.esp || 0.15) / 2, nx = dz / L * h, nz = -dx / L * h;
          /* a faixa é o CORPO da parede: com a linha de localização fora do eixo, ele anda para o lado
             (a mesma conta do BimArq.marcarParede: centro − w·(sen r, cos r)) */
          var w = t.b2 ? this._wLinhaLoc(t.esp) : 0, ro = Math.atan2(-dz, dx), ox = -w * Math.sin(ro), oz = -w * Math.cos(ro);
          caminho([P(t.p1.x + nx + ox, t.p1.z + nz + oz), P(r.p.x + nx + ox, r.p.z + nz + oz), P(r.p.x - nx + ox, r.p.z - nz + oz), P(t.p1.x - nx + ox, t.p1.z - nz + oz)], "pm-faixa", true);
          /* o NÚCLEO dentro da faixa e a linha por onde a parede é puxada (24/12/2026): sem eles não se vê se o traço está no meio, na
             face interna ou na externa — é o que o Espaço troca (js/bimbarrasnaps.js) */
          var nu = t.b2 ? this._faixaNucleo(t.esp) : null;
          if (nu) {
            var linhaW = function (q, wn) { return P(q.x + (wn - w) * Math.sin(ro), q.z + (wn - w) * Math.cos(ro)); };
            caminho([linhaW(t.p1, nu[0]), linhaW(r.p, nu[0]), linhaW(r.p, nu[1]), linhaW(t.p1, nu[1])], "pm-nucleo", true);
            caminho([t.p1, r.p], "pm-puxa");
          }
          /* BLOCO ESTRUTURAL: a 1ª fiada dentro da faixa, com o 34 e o 54 onde a parede encontra as outras (js/alvprevia.js) */
          var pv = this._previaBlocos(t, r.p);
          if (pv) pv.blocos.forEach(function (b) {
            var C = global.AlvPlanta.CORES[b.tipo] || global.AlvPlanta.CORES.inteiro;
            function p2(l) { return l.map(function (q) { return P(q[0], q[1]); }); }
            var e1 = caminho(p2(b.pts), "pm-bloco", true); if (e1) { e1.style.fill = C.cor; e1.style.fillOpacity = C.op; e1.style.stroke = "currentColor"; e1.style.strokeWidth = "1"; }
            b.alveolos.forEach(function (f) { var e2 = caminho(p2(f.pts), "pm-bloco-furo", true); if (e2) { e2.style.fill = "none"; e2.style.stroke = "currentColor"; e2.style.strokeWidth = "0.6"; } });
          });
        }
        /* H1 (19/12/2026, o Rogério: "aparecer o TUBO e não linha"): com a prévia real do tubo desenhada, a linha elástica fina sai —
           ela ficava por cima da faixa do tubo e era o que se via. Sem prévia de tubo (outra ferramenta, comprimento zero), volta a linha. */
        var comTubo = sub === "inst" ? this._tuboPlanta(id, c, g, t.p1, r.p) : false;   /* PRÉVIA REAL DO TUBO (js/bimtuboprevia.js): largura do DE, cor do sistema, joelho/tê previstos */
        if (!comTubo) caminho([t.p1, r.p], "pm-elastico");
        if (sub === "inst") this._sugestaoPlanta(g, u);
      }
      /* LINHA DE REFERÊNCIA e PERFIL LONGITUDINAL (28/12/2026): o que já foi riscado fica na planta até o Enter. Só o pedaço do cursor aparecia, e quem riscava 3 ou 4 pontos perdia o caminho de vista */
      var rfC = sub === "inst" && global.BimInstUI && global.BimInstUI._ref; if (rfC && rfC.pts && rfC.pts.length) {
        var cRf = (global.BimInstUI.cfg && global.BimInstUI.cfg.perfil && global.BimInst && global.BimInst.COR_PERFIL) || "", eRf = caminho(rfC.pts, "pm-elastico"); if (eRf && cRf) eRf.style.stroke = cRf; if (eRf) eRf.setAttribute("data-pm-ref", "1");
        rfC.pts.forEach(function (q) { var v = el("circle", { cx: r6(q.x), cy: r6(q.z), r: r6(3 * u), "class": "pm-vert" }); if (cRf) v.style.stroke = cRf; });
      }
      if (t && t.pts && t.pts.length && (CONTORNO[sub] || sub === "guarda")) {
        caminho(t.pts.concat(r ? [r.p] : []), "pm-elastico");
        if (CONTORNO[sub] && r && t.pts.length >= 2) caminho([r.p, t.pts[0]], "pm-fecho");
        t.pts.forEach(function (q) { el("circle", { cx: r6(q.x), cy: r6(q.z), r: r6(3 * u), "class": "pm-vert" }); });
      }
      /* METÁLICA › PEÇAS PRONTAS (frente S6, 14/10/2026 — js/metalprontasui.js): a prévia da peça pronta também na PLANTA
         (escada por linha com o painel vermelho/verde, piso e guarda-corpo por contorno/retângulo) */
      if (sub === "met-pronta-colocar" && r && global.MetalProntasUI && global.MetalProntasUI.previaPlanta) {
        var lpP = null; try { lpP = global.MetalProntasUI.previaPlanta(r.p.x, r.p.z); } catch (eP) { lpP = null; }
        if (lpP) lpP.segs.forEach(function (sg) { var ep = caminho([P(sg[0], sg[1]), P(sg[2], sg[3])], sg[4]); if (ep && lpP.falta) ep.style.stroke = "var(--vermelho)"; });
      }
      /* T4 — TELHADO (js/bimp3ui.js): o contorno do telhado que vai nascer, a linha do perfil e as SETAS do caimento */
      if (sub === "telhado" && global.BimP3UI && global.BimP3UI._m3d && global.BimP3UI._m3d.previaPlanta) {
        var lpT = []; try { lpT = global.BimP3UI._m3d.previaPlanta(r ? r.p : null) || []; } catch (eT) { lpT = []; }
        lpT.forEach(function (l) { caminho(l.pts, l.cls, l.fechar); });
      }
      if (sub === "cob-descida" && global.BimDescidaUI) {   /* POSICIONAR DESCIDA: calhas, descidas e a ligação até o cursor */
        var lpD = []; try { lpD = global.BimDescidaUI.previaPlanta(r ? r.p : null) || []; } catch (eD) { lpD = []; }
        lpD.forEach(function (l) { caminho(l.pts, l.cls, l.fechar); });
      }
      if (global.BimSubFerr) global.BimSubFerr.previaPlanta(sub, r ? r.p : null).forEach(function (l) { caminho(l.pts, l.cls, l.fechar); });
      /* porta/janela: a parede sob o cursor e o vão que vai abrir */
      if (sub === "familia" && r && this._familiaHospedada()) this._desenharVao(id, caminho, r, t, el, u);
      if (sub === "familia") this._desenharSetas(id, g, u);
      /* o snap: marcador + guias */
      /* ÍMÃ DA PAREDE (29/12/2026, js/biminstcolocar.js): com a peça pregada na parede, o encaixe geral ("Grade", "Prolongamento") não manda nada — sem marcador, guia nem nome */
      var CO = global.BimInstColocar, ima = !!(CO && CO.tela && CO.tela.engatado && CO.tela.engatado());
      if (!ima && r && r.sn && r.sn.tipo) {
        (r.sn.guias || []).forEach(function (gu) { caminho([gu.a, gu.b], "pm-guia"); });
        this._marcador(el, r.sn.tipo, r.p, 6 * u, g);
      }
      if (r && !r.vao) { el("line", { x1: r6(r.p.x - 9 * u), y1: r6(r.p.z), x2: r6(r.p.x + 9 * u), y2: r6(r.p.z), "class": "pm-mira" }); el("line", { x1: r6(r.p.x), y1: r6(r.p.z - 9 * u), x2: r6(r.p.x), y2: r6(r.p.z + 9 * u), "class": "pm-mira" }); }
      if (!(sub === "inst" && t && t.p1 && r && this._tuboCfg())) this._tuboLimpar(c);   /* sem traço em curso: a prévia do tubo sai */
      this._rotulo(id, ima ? null : r);
      this._rotuloSnap(id, ima ? null : r);
    },
    /* o núcleo da parede da ferramenta: [w da face externa, w da face interna], medidos do meio da espessura; null = parede sem camadas */
    _faixaNucleo: function (esp) {
      var A = global.BimArq, U = global.BimArqUI; if (!A || !A.wLinhaLoc) return null;
      var tp = null; try { tp = U && U.tipoParede ? U.tipoParede() : null; } catch (e) { tp = null; }
      if (!tp || !tp.camadas) return null;
      var c = { espessura: tp.espessura > 0 ? tp.espessura : esp, tipoParede: tp }, a = A.wLinhaLoc(c, 4), b = A.wLinhaLoc(c, 5);
      return fin(a) && fin(b) && b - a > 1e-6 ? [a, b] : null;
    },
    /* o deslocamento (w) da linha de localização escolhida na barra, para a prévia da parede */
    _wLinhaLoc: function (esp) {
      var A = global.BimArq, U = global.BimArqUI, Bo = BB(); if (!A || !A.linhaLocDe || !A.wLinhaLoc || !Bo) return 0;
      var ll = A.linhaLocDe(Bo.cfg("parede").linhaLoc); if (!ll) return 0;
      var tp = null; try { tp = U && U.tipoParede ? U.tipoParede() : null; } catch (e) { tp = null; }
      var w = A.wLinhaLoc({ espessura: tp && tp.espessura > 0 ? tp.espessura : esp, tipoParede: tp }, ll);
      return fin(w) ? w : 0;
    },
    /* O MARCADOR de cada tipo de snap (23/10/2026): o MESMO símbolo da barra de baixo e do 3D (BimPrecisao.GLIFO), no tamanho
       de tela de sempre — ponta, meio, interseção, perpendicular, paralelo, centro, eixo, prolongamento, próximo… cada um com o seu
       desenho. O nome vem junto, ao lado do cursor (_rotuloSnap). `g` = o grupo de SVG onde entra. */
    _marcador: function (el, tipo, p, s, g) {
      var x = r6(p.x), z = r6(p.z), k = "pm-snap pm-snap-" + tipo, R = Pr(), gl = R && R.GLIFO ? R.GLIFO[tipo] : null;
      if (gl && g && g.ownerDocument) {
        var m = document.createElementNS(NS, "g");
        m.setAttribute("class", k + " pm-snap-glifo"); m.setAttribute("data-pm-snap", tipo);
        m.setAttribute("transform", "translate(" + r6(x - s) + " " + r6(z - s) + ") scale(" + r6(2 * s / 16) + ")");
        m.innerHTML = gl;
        Array.prototype.forEach.call(m.querySelectorAll("*"), function (e2) { e2.setAttribute("vector-effect", "non-scaling-stroke"); });
        g.appendChild(m);
        return;
      }
      el("rect", { x: r6(p.x - s), y: r6(p.z - s), width: r6(2 * s), height: r6(2 * s), "class": k });
    },
    /* o NOME do encaixe junto ao cursor (tooltip): "Ponto final", a cota quando a peça tem, e o Tab quando há mais de um candidato */
    _textoSnap: function (r) {
      if (r && r.vao) return this.vaoTexto(r.vao);
      if (!r || !r.sn || !r.sn.tipo) return "";
      var R = Pr(), nome = (R && R.ROTULO && R.ROTULO[r.sn.sub || r.sn.tipo]) || r.sn.tipo;
      if (r.sn.tipo === "extensao") nome = "prolongamento";
      nome = nome.charAt(0).toUpperCase() + nome.slice(1);
      var t = nome + (r.sn.y != null && isFinite(r.sn.y) ? " · cota " + fmt(r.sn.y) + " m" : "");
      if (r.tabN > 1) t += " · Tab " + (r.tabIdx + 1) + "/" + r.tabN;
      return t;
    },
    _rotuloSnap: function (id, r, pos) {
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null; if (!c || !c.tela) return;
      var el = c.tela.querySelector(".pm-snaprot");
      var txt = this._textoSnap(r);
      /* "Mostrar nome do encaixe" desligado no menu do Snap: só o símbolo no ponto (o Tab segue valendo) */
      try { if (global.BimBarraSnaps && global.BimBarraSnaps.mostrarNome && !global.BimBarraSnaps.mostrarNome()) txt = ""; } catch (eN) {}
      if (!txt) { if (el) el.style.display = "none"; return; }
      if (!el) { el = document.createElement("div"); el.className = "pm-snaprot"; el.setAttribute("aria-live", "off"); el.setAttribute("data-pm", "snaprot"); c.tela.appendChild(el); }
      el.textContent = txt; el.setAttribute("data-tipo", r.sn ? r.sn.tipo : "vao"); el.classList.toggle("pm-erro", !!(r.vao && !r.vao.c.ok));
      var rc = c.tela.getBoundingClientRect(), e = pos || st.ultEv, cx = r.vao && r.vao.c.ok ? this._caixaDaPeca(c.svg) : null;
      el.style.display = "";
      if (cx) { el.style.left = (cx.x1 - rc.left + 10) + "px"; el.style.top = ((cx.y0 + cx.y1) / 2 - rc.top - 11) + "px"; }   /* ao lado da peça: no cursor ele cobria o arco e a cota */
      else if (e) { el.style.left = (e.x - rc.left + 16) + "px"; el.style.top = (e.y - rc.top + 36) + "px"; }
    },
    /* a folha e o arco da prévia (na planta) ou a peça de frente (no corte), em pontos da tela; null = sem folha (a janela) */
    _caixaDaPeca: function (svg) {
      var L = svg ? svg.querySelectorAll(".pm-cam [data-pm-frente], .pm-cam .pm-esq-arco, .pm-cam .pm-esq-folha") : [], o = null;
      Array.prototype.forEach.call(L, function (x) {
        var b = x.getBoundingClientRect(); if (!(b.width + b.height > 0)) return;
        o = o ? { x1: Math.max(o.x1, b.right), y0: Math.min(o.y0, b.top), y1: Math.max(o.y1, b.bottom) } : { x1: b.right, y0: b.top, y1: b.bottom };
      });
      return o;
    },
    _paredeDe: function (id) {
      var b = B(), est = null; try { est = b.editarEstado().estado; } catch (e) { return null; }
      return ((est && est.caixas) || []).filter(function (c) { return c.id === id && c.tipo === "parede"; })[0] || null;
    },
    /* a família da ferramenta (a definição inteira: o símbolo da porta lê o nome e os sólidos) */
    _familiaDef: function (famId) {
      try { var l = global.FamiliaUI && global.FamiliaUI.biblioteca ? global.FamiliaUI.biblioteca() : []; for (var i = 0; i < l.length; i++) if (l[i].id === famId) return l[i]; } catch (e) {}
      return null;
    },
    /* a porta ou janela armada, na parede w perto de p: a peça avaliada na espessura da parede e o LUGAR em que o clique a põe (js/bimvaoarr.js
       colocar). Serve à planta, ao corte e à elevação (js/bimvistamodelar.js) e ao 3D (js/bim.js). null = nada armado ou peça sem vão.
       ⚠ A espessura da parede entra na avaliação (js/bimedit.js faz o mesmo ao hospedar): sem ela o batente da prévia saía com 15 cm em qualquer parede. */
    vaoEm: function (w, p, mPorPx) {
      var b = B(), a = this.api(), t = a ? a.traco() : null, fs = t && t.famSel, VA = global.BimVaoArr, BE = global.BimEdit; if (!w || !p || !b || !fs || !BE) return null;
      var inst = {}, av = null, est = null, Bo = BB(), cf = Bo ? Bo.cfg("familia") : null; Object.keys(fs.inst || {}).forEach(function (k) { inst[k] = fs.inst[k]; });
      inst.Espessura_parede = w.espessura;
      try { av = b.familiaAvaliar(fs.famId, fs.tipoId, inst); est = b.editarEstado().estado; } catch (e) { return null; }
      if (!av || !av.abertura || !(av.abertura.largura > 0)) return null;
      var c = VA && VA.colocar ? VA.colocar(est, function (f, tp, i) { return b.familiaAvaliar(f, tp, i); }, { famId: fs.famId, tipoId: fs.tipoId, inst: inst }, w, p,
        { tol: 8 * (mPorPx || 0), passo: VA.passoDaTela(mPorPx), modos: VA.modos ? VA.modos() : null, livre: !!(cf && cf.snap === false) }) : null;
      if (!c) {   /* parede curva: o ponto do mouse, preso ao comprimento dela */
        var meia = w.comprimento / 2 - av.abertura.largura / 2;
        c = { ok: meia > 0, motivo: meia > 0 ? "" : "naoCabe", erro: meia > 0 ? "" : "A parede é mais curta que o vão de " + fmt(av.abertura.largura) + " m.", t: meia > 0 ? Math.round(Math.max(-meia, Math.min(meia, BE.tNaParede(w, p))) * 1000) / 1000 : 0, esq: null, dir: null, meio: false };
      }
      return { w: w, fam: this._familiaDef(fs.famId), av: av, inst: inst, c: c, pose: BE.posicaoHospedada(w, c.t), k: this._chaveArmada() };
    },
    _chaveArmada: function () { var a = this.api(), t = a ? a.traco() : null; return t && t.famSel ? JSON.stringify(t.famSel) : ""; },
    /* o que o rótulo do cursor diz da porta: por que não cabe; ou o meio do trecho e a posição em que o Espaço está */
    vaoTexto: function (v) {
      if (!v) return ""; if (!v.c.ok) return v.c.erro;
      var VI = global.VaoInverter, ps = VI && VI.posicao && v.fam ? VI.posicao(v.fam, v.av, v.inst) : null, t = [];
      if (v.c.meio) t.push("Meio do trecho");
      if (ps) t.push("Posição " + ps.n + " de " + ps.de + " · Espaço troca");
      return t.join(" · ");
    },
    /* PORTA E JANELA ANTES DO CLIQUE (24/12/2026, js/vaoprevia.js): a peça como ela vai ficar na planta, na posição que o Espaço escolheu, e o que
       sobra de cada lado do vão */
    _desenharVao: function (id, caminho, r, t, el, u) {
      var w = this._paredeDe(this._alvo(id, "familia", r.raw)), V = global.VaoPrevia, v = r.vao;
      if (!v || v.k !== this._chaveArmada()) v = r.vao = this.vaoEm(w, r.raw, u);   /* o Espaço e a barra trocam a peça com o mouse parado */
      st.vao = null; if (!w) return;
      var co = Math.cos(w.rotY), si = Math.sin(w.rotY), hL = w.comprimento / 2, hE = w.espessura / 2;
      function mundo(lx, lz) { return P(w.cx + lx * co + lz * si, w.cz - lx * si + lz * co); }
      if (!w.arco) caminho([mundo(-hL, -hE), mundo(hL, -hE), mundo(hL, hE), mundo(-hL, hE)], "pm-hospede", true);
      if (!v || !v.pose || !V) return;
      var d = V.caminhos(V.planta(v.fam, v.av, v.inst, v.pose)), erro = v.c.ok ? "" : " pm-choque"; if (!d) return;
      st.vao = { parede: w.id, t: v.c.t, esq: v.c.esq, dir: v.c.dir, meio: !!v.c.meio, choque: !v.c.ok };
      el("path", { d: d.vao, "class": "pm-vao pm-vao-peca" + erro });
      el("path", { d: d.ombreiras, "class": "pm-ombreira" + erro });
      [["linha", "pm-esq-linha"], ["vidro", "pm-esq-vidro"], ["corte", "pm-esq-corte"], ["arco", "pm-esq-arco"], ["folha", "pm-esq-folha"], ["ferragem", "pm-esq-ferragem"]].forEach(function (k) {
        if (d[k[0]]) el("path", { d: d[k[0]], "class": k[1] + erro });
      });
      if (v.c.ok && !w.arco) this._cotasVao(el, u, mundo, w, v);
    },
    /* o que sobra de parede de cada lado do vão: a cota fica do lado contrário ao da folha, para não cair em cima do arco */
    _cotasVao: function (el, u, mundo, w, v) {
      var VI = global.VaoInverter, ps = VI && VI.posicao && v.fam ? VI.posicao(v.fam, v.av, v.inst) : null, lado = ps && ps.fora ? -1 : 1, z = lado * (w.espessura / 2 + 16 * u), tq = 4 * u;
      function cota(xa, xb) {
        var d = xb - xa; if (!(d > 0.004)) return;
        var a = mundo(xa, z), b = mundo(xb, z), a1 = mundo(xa, z - tq), a2 = mundo(xa, z + tq), b1 = mundo(xb, z - tq), b2 = mundo(xb, z + tq), m = mundo((xa + xb) / 2, z + lado * 9 * u);
        el("path", { d: "M" + r6(a.x) + " " + r6(a.z) + "L" + r6(b.x) + " " + r6(b.z) + "M" + r6(a1.x) + " " + r6(a1.z) + "L" + r6(a2.x) + " " + r6(a2.z) + "M" + r6(b1.x) + " " + r6(b1.z) + "L" + r6(b2.x) + " " + r6(b2.z), "class": "pm-vcota" });
        var g = -(w.rotY || 0) * 180 / Math.PI; g = ((g % 180) + 180) % 180; if (g > 90 + 1e-6) g -= 180;   /* o texto nunca fica de cabeça para baixo */
        var tx = el("text", { x: r6(m.x), y: r6(m.z), "font-size": r6(11 * u), "text-anchor": "middle", "dominant-baseline": "central", transform: "rotate(" + r6(g) + " " + r6(m.x) + " " + r6(m.z) + ")", "class": "pm-vcota-tx", style: "stroke-width:" + r6(3 * u) });
        tx.textContent = fmt(d);
      }
      if (v.c.esq != null) cota(v.c.x0 - v.c.esq, v.c.x0);
      if (v.c.dir != null) cota(v.c.x1, v.c.x1 + v.c.dir);
    },
    /* as SETAS de virar das portas já colocadas (com a ferramenta de porta armada) */
    /* a seta de virar fica do lado CONTRÁRIO ao da etiqueta da esquadria (24/12/2026): ela saía sempre do mesmo lado e cobria o "90×215".
       A etiqueta foge do arco do giro (js/desenho2d.js lugaresEsquadrias), então a seta cai do lado em que a folha abre. Etiqueta desligada
       na vista: o lado da folha, que é o mesmo lugar */
    _ladoDaSeta: function (svg, f, nx, nz, fora) {
      var c = svg && svg.querySelector ? svg.querySelector('[data-d2-rotulo="esq:' + f.id + '"] circle') : null;
      if (c) { var s = (+c.getAttribute("cx") - f.x) * nx + (+c.getAttribute("cy") - f.z) * nz; if (isFinite(s) && Math.abs(s) > 1e-6) return s > 0 ? -1 : 1; }
      return fora ? 1 : -1;
    },
    _desenharSetas: function (id, g, u) {
      var b = B(), est = null; try { est = b.editarEstado().estado; } catch (e) { return; }
      var self = this, svg = g.ownerSVGElement;
      ((est && est.familias) || []).forEach(function (f) {
        if (!f.host) return;
        var pv = self._paramVirar(f.famId, f.tipoId, f.inst); if (!pv) return;
        var w = self._paredeDe(f.host.id); if (!w) return;
        var co = Math.cos(w.rotY), si = Math.sin(w.rotY), d = (w.espessura / 2 + 14 * u) * self._ladoDaSeta(svg, f, si, co, pv.valor), nx = si, nz = co;
        var x = f.x + nx * d, z = f.z + nz * d, s = 6 * u;
        var gr = document.createElementNS(NS, "g"); gr.setAttribute("class", "pm-seta"); gr.setAttribute("data-pm-virar", f.id); gr.setAttribute("pointer-events", "all");
        var tt = document.createElementNS(NS, "title"); tt.textContent = "Virar o lado da folha"; gr.appendChild(tt);
        var bg = document.createElementNS(NS, "circle"); bg.setAttribute("cx", r6(x)); bg.setAttribute("cy", r6(z)); bg.setAttribute("r", r6(9 * u)); bg.setAttribute("class", "pm-seta-fundo"); gr.appendChild(bg);
        var pa = document.createElementNS(NS, "path"); pa.setAttribute("vector-effect", "non-scaling-stroke");
        pa.setAttribute("d", "M" + r6(x - nx * s) + " " + r6(z - nz * s) + "L" + r6(x + nx * s) + " " + r6(z + nz * s) +
          "M" + r6(x + nx * s - co * s * 0.6 - nx * s * 0.5) + " " + r6(z + nz * s + si * s * 0.6 - nz * s * 0.5) + "L" + r6(x + nx * s) + " " + r6(z + nz * s) + "L" + r6(x + nx * s + co * s * 0.6 - nx * s * 0.5) + " " + r6(z + nz * s - si * s * 0.6 - nz * s * 0.5) +
          "M" + r6(x - nx * s - co * s * 0.6 + nx * s * 0.5) + " " + r6(z - nz * s + si * s * 0.6 + nz * s * 0.5) + "L" + r6(x - nx * s) + " " + r6(z - nz * s) + "L" + r6(x - nx * s + co * s * 0.6 + nx * s * 0.5) + " " + r6(z - nz * s - si * s * 0.6 + nz * s * 0.5));
        gr.appendChild(pa); g.appendChild(gr);
      });
      g.setAttribute("pointer-events", "none");
    },
    _paramVirar: function (famId, tipoId, inst) {
      var b = B(), av = null; try { av = b ? b.familiaAvaliar(famId, tipoId, inst || {}) : null; } catch (e) { av = null; }
      if (!av || !av.valores) return null;
      for (var i = 0; i < VIRAR_PARAM.length; i++) if (Object.prototype.hasOwnProperty.call(av.valores, VIRAR_PARAM[i])) return { nome: VIRAR_PARAM[i], valor: !!(inst && inst[VIRAR_PARAM[i]] != null ? inst[VIRAR_PARAM[i]] : av.valores[VIRAR_PARAM[i]]) };
      return null;
    },
    _virarColocada: function (fid) {
      var b = B(), est = null; try { est = b.editarEstado().estado; } catch (e) { return false; }
      var f = ((est && est.familias) || []).filter(function (x) { return x.id === fid; })[0]; if (!f) return false;
      var pv = this._paramVirar(f.famId, f.tipoId, f.inst); if (!pv) return false;
      var o = {}; o[pv.nome] = !pv.valor;
      var ok = b.instanciaAlterar && b.instanciaAlterar(fid, { inst: o });
      status(ok ? "Folha virada (" + (o[pv.nome] ? "abre para fora" : "abre para dentro") + "). Ctrl+Z desfaz." : "Não consegui virar a folha.");
      return !!ok;
    },
    /* o lado da folha da PRÓXIMA porta (barra de opções e barra de espaço) */
    familiaVira: function () {
      var a = this.api(), t = a ? a.traco() : null, fs = t && t.famSel; if (!fs) return null;
      return this._paramVirar(fs.famId, fs.tipoId, fs.inst);
    },
    /* A POSIÇÃO da próxima porta ou janela (js/vaoinverter.js): { n: 1 a 4, de, inst: o que gravar para ir à próxima } ou null */
    familiaPosicao: function () {
      var a = this.api(), t = a ? a.traco() : null, fs = t && t.famSel, VI = global.VaoInverter, b = B(); if (!fs || !VI || !VI.posicao || !b) return null;
      var fam = this._familiaDef(fs.famId), av = null; if (!fam) return null;
      try { av = b.familiaAvaliar(fs.famId, fs.tipoId, fs.inst || {}); } catch (e) { av = null; }
      return av ? VI.posicao(fam, av, fs.inst || {}) : null;
    },
    /* grava lado e mão na próxima peça, na barra e nas prévias (a planta redesenha com o mouse parado; o 3D, js/bimprecisaoui.js repetir) */
    familiaPor: function (o) {
      var a = this.api(); if (!a || !o) return null;
      a.famInst(o);
      if (BB()) { if (o.Abre_para_fora != null) BB().mudar("familia", "virar", !!o.Abre_para_fora); if (o.Mao_direita != null) BB().mudar("familia", "mao", !!o.Mao_direita); BB().pintar(); }
      if (st.id) this._desenhar(st.id);
      try { if (Pr3() && Pr3().repetir) Pr3().repetir(); } catch (e) {}
      try { if (global.BimVistaModelar && global.BimVistaModelar.repetir) global.BimVistaModelar.repetir(); } catch (e2) {}
      return this.familiaPosicao();
    },
    /* O ESPAÇO: a próxima das quatro posições (24/12/2026). false = a peça não tem lado nem mão (o Espaço segue para quem o usava) */
    familiaProxima: function () {
      var p = this.familiaPosicao(); if (!p) return false;
      p = this.familiaPor(p.inst);
      if (p) status(this.familiaTexto(p));
      return true;
    },
    familiaTexto: function (p) {
      p = p || this.familiaPosicao(); if (!p) return "";
      var t = []; if (p.fora != null) t.push(p.fora ? "abre para fora" : "abre para dentro"); if (p.mao != null) t.push(p.mao ? "do outro lado" : "deste lado");
      return "Posição " + p.n + " de " + p.de + ": " + t.join(", ") + ". Espaço troca.";
    },
    familiaVirar: function (v) {
      var a = this.api(), pv = this.familiaVira(); if (!a || !pv) return null;
      var o = {}; o[pv.nome] = v == null ? !pv.valor : !!v;
      a.famInst(o);
      if (BB()) BB().mudar("familia", "virar", o[pv.nome]);
      if (st.id) this._desenhar(st.id);
      return o[pv.nome];
    },
    textoAnotar: function (tx) {
      st.texto = String(tx || "");
      /* o pino "Anotar" lê o texto do campo do painel antigo (escondido): a barra escreve nele */
      var a = this.api(); if (a && a.anotarTexto) a.anotarTexto(st.texto);
    },

    /* ------------------------------------------------ rótulo e digitar (DOM sobre a planta) */
    _rotulo: function (id, r) {
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[id] : null; if (!c || !c.tela) return;
      var el = c.tela.querySelector(".pm-rot");
      if (!el) { el = document.createElement("div"); el.className = "pm-rot"; el.setAttribute("aria-live", "off"); c.tela.appendChild(el); }
      if (!r || !r.base || !(r.dist > 1e-6) || st.dig) { el.style.display = "none"; return; }
      el.textContent = fmt(r.dist) + " m · " + (BB() ? BB().fmtAng(r.graus) : fmt(r.graus, 1) + "°") + (r.travado ? "" : " (livre)") + this._rotuloParede();
      var rc = c.tela.getBoundingClientRect(), e = st.ultEv;
      el.style.display = "";
      /* perto da borda direita o recado do módulo saía cortado: aí ele passa para a esquerda do cursor */
      if (e) { var xr = e.x - rc.left + 16, lr = el.offsetWidth; el.style.left = (xr + lr > rc.width - 4 ? Math.max(4, xr - 32 - lr) : xr) + "px"; el.style.top = (e.y - rc.top + 14) + "px"; }
    },
    /* os blocos da parede que o clique vai criar; null quando ela não é de bloco estrutural */
    _previaBlocos: function (t, p) {
      var a = this.api(), V = global.AlvPrevia, BA = global.BimArq, b = global.BIM; if (!a || !a.caixaParede || !V || !BA || !global.AlvPlanta) return null;
      try {
        var ee = b && b.editarEstado ? b.editarEstado() : null;
        return V.calcular(a.caixaParede(t.p1, p), ee && ee.estado ? ee.estado.caixas : [], { encadeado: t.chain, frameDe: BA.frameDe, aMundo: BA.aMundo });
      } catch (e) { return null; }
    },
    /* por onde a parede está sendo puxada, ao lado do comprimento ("· pela face interna do núcleo") */
    _rotuloParede: function () {
      var a = this.api(), t = a ? a.traco() : null, A = global.BimArq, Bo = BB();
      if (this.ferramenta() !== "parede" || !t || !t.b2 || !A || !A.linhaLocCurto || !Bo) return "";
      var pv = t.p1 && st.cur ? this._previaBlocos(t, st.cur.p) : null;
      return " · " + A.linhaLocCurto(Bo.cfg("parede").linhaLoc) + (pv ? " · " + pv.texto : "");
    },
    _abrirDig: function (ch) {
      var id = st.id, P2 = D2(), c = id && P2 && P2._cache ? P2._cache[id] : null; if (!c || !c.tela) return false;
      var sub = this.ferramenta(), base = sub ? this._base(sub) : null; if (!base || !(base.ang || base.snap)) return false;
      var box = c.tela.querySelector(".pm-dig");
      if (!box) {
        box = document.createElement("div"); box.className = "pm-dig"; box.setAttribute("data-pm", "digita");
        box.innerHTML = '<label>Comprimento <input data-pm="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
          '<label>Ângulo <input data-pm="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus"></label>';
        c.tela.appendChild(box);
        var self = this;
        box.addEventListener("keydown", function (e) {
          e.stopPropagation();
          if (e.key === "Tab") { e.preventDefault(); var a = box.querySelector('[data-pm="comp"]'), b2 = box.querySelector('[data-pm="ang"]'); (document.activeElement === a ? b2 : a).focus(); return; }
          if (e.key === "Enter") { e.preventDefault(); self._confirmarDig(); return; }
          if (e.key === "Escape") { e.preventDefault(); self._fecharDig(); }
        });
      }
      var rc = c.tela.getBoundingClientRect(), e2 = st.ultEv;
      if (e2) { box.style.left = (e2.x - rc.left + 16) + "px"; box.style.top = (e2.y - rc.top + 14) + "px"; }
      box.style.display = "flex";
      var inp = box.querySelector('[data-pm="comp"]'); inp.value = ch || ""; box.querySelector('[data-pm="ang"]').value = "";
      st.dig = { id: id }; inp.focus();
      var rt = c.tela.querySelector(".pm-rot"); if (rt) rt.style.display = "none";
      return true;
    },
    _fecharDig: function () {
      if (!st.dig) return;
      var P2 = D2(), c = P2 && P2._cache ? P2._cache[st.dig.id] : null;
      var box = c && c.tela ? c.tela.querySelector(".pm-dig") : null;
      if (box) { box.style.display = "none"; if (box.contains(document.activeElement)) document.activeElement.blur(); }
      st.dig = null;
    },
    /* Enter na caixa: o ponto sai do comprimento e do ângulo digitados (vazio = o do cursor) */
    _confirmarDig: function () {
      var id = st.dig && st.dig.id, P2 = D2(), c = id && P2 ? P2._cache[id] : null; if (!c) return false;
      var box = c.tela.querySelector(".pm-dig"), R = Pr(), sub = this.ferramenta(); if (!box || !R || !sub) return false;
      var base = this._base(sub), b0 = base.ang || base.snap; if (!b0) { this._fecharDig(); return false; }
      var tc = box.querySelector('[data-pm="comp"]').value, ta = box.querySelector('[data-pm="ang"]').value;
      var cur = st.cur, d = tc.trim() ? R.lerNumero(tc) : (cur ? cur.dist : null), g = ta.trim() ? R.lerAngulo(ta) : (cur && cur.graus != null ? cur.graus : 0);
      if (d == null || !(d > 0.005)) { status("Comprimento inválido — use metros (2,50) ou 250 cm."); return false; }
      if (ta.trim() && g == null) { status("Ângulo inválido — use graus (30 ou −45)."); return false; }
      var q = R.pontoPor(b0, d, g);
      this._fecharDig();
      this._aplicarPonto(id, sub, P(r6(q.x), r6(q.z)), q, {}, 0);
      st.cur = null; this._desenhar(id);
      return true;
    },

    /* O Tab: o cursor está sobre a vista que desenhou o último ponto e há mais de um candidato → avança o ciclo e redesenha */
    _tab: function () {
      /* cota, tubo e telhado têm o Tab deles (encaixe da cota, ligação A → B, perfil do telhado): aqui não se mexe */
      var subT = this.ferramenta(); if (!subT || /^(cota|inst|telhado)/.test(subT)) return false;
      var vmT = global.BimVistaModelar, ativaT = this._vistaAtiva();
      if (vmT && vmT.tab && ativaT && !this._def(ativaT)) return vmT.tab();   /* corte/elevação na frente: o ciclo é o dela */
      var id = st.id, P2 = D2(), c = id && P2 && P2._cache ? P2._cache[id] : null, R = Pr(), e = st.ultEv;
      if (!c || !c.el || !R || !st.cur || !st.cur.lista || st.cur.lista.length < 2 || !e) return false;
      try { var alvo = document.elementFromPoint(e.x, e.y); if (!alvo || !c.el.contains(alvo)) return false; } catch (eT) { return false; }
      var cic = R.escolherCiclo(st.ciclo, st.cur.lista, { x: e.x, y: e.y }, true);
      var sub = this.ferramenta(); if (!cic || !sub) return false;
      st.cur.sn = cic.sn; st.cur.tabIdx = cic.idx; st.cur.tabN = cic.n;
      this._aposTabPlanta(id, sub);   /* o ponto do cursor passa a ser o do candidato escolhido (a trava de ângulo volta a valer sobre ele, como em _ponto) */
      return true;
    },
    _aposTabPlanta: function (id, sub) {
      var r = st.cur; if (!r || !r.sn) return;
      var Bo = BB(), base = this._base(sub), cfg = Bo ? Bo.cfg(sub) : null, q = P(r.sn.p.x, r.sn.p.z), R = Pr();
      var forte = !!(R && R.CLASSE[r.sn.sub || r.sn.tipo] <= 1);
      if (base.ang && Bo && !forte && cfg) { var aj = Bo.ajustarPontoCom(base.ang, q, cfg, !!(st.ultEv && st.ultEv.shift)); if (aj.travado) q = aj.p; }
      r.p = q; var ref = base.ang || base.snap;
      r.graus = ref && dist(ref, q) > 1e-9 && Bo ? Bo.grausDe(ref, q) : null; r.dist = ref ? dist(ref, q) : 0;
      this._desenhar(id);
    },

    /* ------------------------------------------------ teclado */
    /* ⚠ stopImmediatePropagation, não só stopPropagation: o desenho de precisão (js/bimprecisaoui.js)
       também ouve o teclado no DOCUMENTO, na captura — stopPropagation não para ouvintes do mesmo nó,
       e o Esc que aqui só encerra o traço lá desarmava a ferramenta (achado pela e2e-bim-planta) */
    _tecla: function (ev) {
      var self = BimPlantaModelar;
      if (!self.ativo()) return;
      var alvo = ev.target || {}, campo = /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName || "") || alvo.isContentEditable;
      if (campo) return;
      var sub = self.ferramenta(), F = st.forma;
      if (!sub) { if (F) self._formaLimpar(); return; }
      var naPlanta = !!self._def(self._vistaAtiva());
      /* TAB (23/10/2026): dois encaixes concorrem no cursor (canto × nível, ponta × eixo): o Tab passa para o próximo da lista.
         Sem mais de um candidato, o Tab segue o caminho de sempre (foco) */
      if (ev.key === "Tab" && !ev.ctrlKey && !ev.altKey && !ev.metaKey && !ev.shiftKey && self._tab()) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
      if (ev.key === "Escape" && !naPlanta && global.BimVistaModelar && global.BimVistaModelar.esc()) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }   /* corte/elevação: o traço em andamento */
      if (ev.key === "Escape") {
        /* 1º Esc encerra o que está em andamento; o 2º sai da ferramenta (segue para a casca) */
        if (F && (F.pts.length || F.picks.length)) { self._formaLimpar(); status("Forma cancelada — clique o 1º ponto de novo, ou Esc para sair."); ev.preventDefault(); ev.stopImmediatePropagation(); return; }
        if (naPlanta) {
          var t = self.api().traco();
          var p3p = sub === "telhado" && global.BimP3UI && global.BimP3UI._m3d && global.BimP3UI._m3d.pendentes ? global.BimP3UI._m3d.pendentes() : 0;   /* T4: o telhado pela metade */
          var dsP = sub === "cob-descida" && global.BimDescidaUI && global.BimDescidaUI.pendente();   /* POSICIONAR DESCIDA: a descida já escolhida */
          if (t.p1 || t.pts.length || t.vol.length || p3p || dsP) { self.api().cancelar(); st.cur = null; if (st.id) self._desenhar(st.id); status("Traço encerrado — clique o início do próximo, ou Esc para sair da ferramenta."); ev.preventDefault(); ev.stopImmediatePropagation(); return; }
        }
        return;
      }
      if (ev.key === "Enter" && F && F.sub === sub && (F.pts.length >= 2 || F.picks.length)) { self._formaConcluir(false); ev.preventDefault(); ev.stopImmediatePropagation(); return; }
      /* o Espaço vale na planta, no corte e na elevação (no 3D quem ouve é o js/bim.js, que cai na mesma função) */
      if (ev.key === " " && sub === "familia" && !ev.ctrlKey && !ev.altKey && !ev.metaKey && (naPlanta || (global.BimVistaModelar && global.BimVistaModelar.naFrente())) && self.familiaProxima()) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
      if (!naPlanta) return;
      if (ev.key === " " && sub === "familia" && self.familiaVira()) { var v = self.familiaVirar(); status("A folha abre para " + (v ? "fora" : "dentro") + " (espaço vira de novo)."); if (BB()) BB().pintar(); ev.preventDefault(); ev.stopImmediatePropagation(); return; }
      if (!ev.ctrlKey && !ev.metaKey && !ev.altKey && /^[0-9.,-]$/.test(ev.key)) {
        var b0 = self._base(sub);
        if ((b0.ang || b0.snap) && self._abrirDig(ev.key)) { ev.preventDefault(); ev.stopImmediatePropagation(); }
      }
    },

    /* ------------------------------------------------ 3D: a forma também vale lá */
    /* há contorno começado (pontos ou linhas escolhidas)? — o visto da fita só sai da ferramenta quando não sobra nada (js/bimbarraopcoes.js) */
    formaPendente: function () { return !!(st.forma && ((st.forma.pts && st.forma.pts.length) || (st.forma.picks && st.forma.picks.length))); },
    cliqueForma: function (sub, p, e) {
      if (!this.ativo() || (e && e._planta)) return false;
      var f = this.modoForma(sub); if (!f) return false;
      var F = st.forma, q = P(p.x, p.z);
      if (F && F.sub === sub && F.pts.length && f.pontos === "livre" && BB()) { var aj = BB().ajustarPonto(sub, F.pts[F.pts.length - 1], q, !!(e && e.shiftKey)); q = aj.p; }
      this._formaPonto(sub, f, q, q, null);
      this.moverForma3d();
      return true;
    },
    moverForma3d: function () {
      var F = st.forma, a = this.api(); if (!F || !a || !a.previa3d) return;
      var b = B(), pz = b && b.precisao ? b.precisao() : null, ul = null;
      try { ul = pz && pz.estado ? pz.estado().ultimo : null; } catch (e) { ul = null; }
      var cur = ul && ul.p ? P(ul.p.x, ul.p.z) : null, gp = null;
      if (cur && F.pts.length && F.f.pontos === "livre" && BB()) cur = BB().ajustarPonto(F.sub, F.pts[F.pts.length - 1], cur, false).p;
      try { gp = F.f.composta ? { segmentos: retasDe(F.pts.concat(cur ? [cur] : []), false) } : this.desenho().previa(F.f.id, F.pts.slice(), cur, this._opcoesForma(F.sub)); } catch (e2) { gp = null; }
      a.previa3d(gp && gp.segmentos ? [amostrar(gp.segmentos, 6)] : null);
    },

    /* ------------------------------------------------ eventos da barra e da ferramenta */
    aoSub: function (sub) {
      if (st.forma && st.forma.sub !== sub) this._formaLimpar();
      this._fecharDig();
      if (sub === "familia" && BB()) {
        var c = BB().cfg("familia"), pv = this.familiaVira(), a = this.api(); if (pv && pv.valor !== !!c.virar) { var o = {}; o[pv.nome] = !!c.virar; if (a) a.famInst(o); }
        var ps = this.familiaPosicao(); if (a && ps && ps.mao != null && ps.mao !== !!c.mao) a.famInst({ Mao_direita: !!c.mao });   /* o lado da dobradiça que a pessoa usou por último */
      }
      if (sub !== "familia") st.vao = null;
      var P2 = D2(); if (P2 && P2._cache) Object.keys(P2._cache).forEach(function (k) { var cc = P2._cache[k]; if (!sub && cc && cc.el) { cc.el.removeAttribute("data-pm-ferr"); BimPlantaModelar._limparCamada(k); } });
    },
    aoMudarBarra: function (sub, campo) {
      if (campo === "forma" || campo === "desloc" || campo === "raio" || campo === "lados") { if (st.forma) this._formaLimpar(); }
      if (st.id) this._desenhar(st.id);
    },
    /* o ponto que o ímã da planta segura agora, na medida do desenho (js/ferramaogeral.js, a cada quadro: por isso não é o estado() inteiro) */
    cursorVivo: function () { var r = st.cur; return r && r.p ? { id: st.id, x: r.p.x, y: r.p.z, ima: !!(r.sn && r.sn.tipo) } : null; },
    /* para o e2e e o suporte */
    estado: function () {
      var F = st.forma;
      return { ativo: this.ativo(), ferramenta: this.ferramenta(), ocupado: this.ocupado(), forma: F ? { sub: F.sub, id: F.f.id, pts: F.pts.length, picks: F.picks.length } : null,
               cursor: st.cur ? { p: st.cur.p, snap: st.cur.sn ? st.cur.sn.tipo : null, graus: st.cur.graus, dist: st.cur.dist, travado: st.cur.travado, tabN: st.cur.tabN || 0, tabIdx: st.cur.tabIdx || 0, y: st.cur.sn && st.cur.sn.y != null ? st.cur.sn.y : null } : null,
               vao: st.vao || null, digitando: !!st.dig, dubl: !!this.desenho().dubl };
    }
  };

  if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", BimPlantaModelar._tecla, true);

  global.BimPlantaModelar = BimPlantaModelar;
  if (typeof module !== "undefined" && module.exports) module.exports = BimPlantaModelar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
