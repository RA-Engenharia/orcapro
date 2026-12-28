/* =====================================================================
 * ifclinear.js — PEÇAS E PISTAS POSICIONADAS PELO EIXO DA VIA (IFC 4.3)
 *
 * O QUE ESTE ARQUIVO RESOLVE
 * Em obra linear o IFC não diz "a placa está em x, y, z". Diz "a placa está
 * a 250 m do começo do eixo, 3 m à esquerda" (IfcLinearPlacement), e a pista
 * é um perfil varrido ao longo dele (IfcSectionedSolidHorizontal). O leitor
 * do visualizador (web-ifc 0.0.44) não calcula nenhuma das duas coisas: a
 * peça aparecia a centenas de metros do lugar, sem erro nenhum.
 *
 * COMO
 * Antes de o leitor abrir o arquivo, este motor faz a conta do eixo e
 * reescreve, NUMA CÓPIA, só o que ele não entende:
 *   IfcLinearPlacement          → IfcLocalPlacement (mesmo número de linha)
 *   IfcSectionedSolidHorizontal → IfcFacetedBrep    (mesmo número de linha)
 *   IfcFixedReferenceSweptAreaSolid sobre o eixo → IfcFacetedBrep (idem)
 * Os números das linhas e os GlobalIds não mudam: seleção, propriedades e
 * BCF continuam casando com o arquivo original, que não é tocado.
 *
 * ⚠ O QUE NÃO SABE CALCULAR FICA COMO ESTAVA, E É CONTADO. Espiral que não
 * seja a clotoide, curva afastada (IfcOffsetCurveByDistances) e perfil com
 * arco não são chutados: a tela avisa quantos itens podem estar fora do
 * lugar. Superelevação (cant) da ferrovia não é aplicada, e o aviso diz.
 *
 * Quando o arquivo traz CartesianPosition (a posição pronta que a norma
 * permite gravar junto), ela é usada como está: é a conta de quem projetou.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ---------------------------------------------------------------
   * o arquivo STEP: índice de linhas e leitura dos argumentos
   * ------------------------------------------------------------- */
  /* passada barata por TODO arquivo aberto: só quem tem uma dessas classes paga o índice. IfcCurveSegment só existe em
     eixo de via: com ele no arquivo pode haver sólido varrido pelo eixo que o leitor não desenha, e isso precisa ser dito */
  function temEixo(b) {
    var alvos = ["IFCLINEARPLACEMENT", "IFCSECTIONEDSOLIDHORIZONTAL", "IFCCURVESEGMENT"], i = b.indexOf(73), t, k;   /* 73 = 'I' */
    while (i >= 0) {
      if (b[i + 1] === 70 && b[i + 2] === 67 && (b[i + 3] === 76 || b[i + 3] === 83 || b[i + 3] === 67)) {
        for (t = 0; t < 3; t++) {
          for (k = 3; k < alvos[t].length && b[i + k] === alvos[t].charCodeAt(k); k++) {}
          if (k === alvos[t].length) return true;
        }
      }
      i = b.indexOf(73, i + 1);
    }
    return false;
  }

  /* Cada instrução "#n=TIPO(...);" vira {a: início, z: depois do ';'}. O ';' dentro de texto não encerra
     a instrução (nome de peça com ponto e vírgula partia a linha no meio), e comentário é pulado. */
  function indexar(b) {
    var mapa = new Map(), i = 0, n = b.length, max = 0, fimDados = -1;
    while (i < n) {
      var c = b[i];
      if (c === 32 || c === 10 || c === 13 || c === 9) { i++; continue; }
      if (c === 47 && b[i + 1] === 42) { i += 2; while (i < n && !(b[i] === 42 && b[i + 1] === 47)) i++; i += 2; continue; }
      var ini = i, asp = false;
      while (i < n) {
        var d = b[i];
        if (d === 39) asp = !asp;
        else if (!asp && d === 59) { i++; break; }
        else if (!asp && d === 47 && b[i + 1] === 42) { i += 2; while (i < n && !(b[i] === 42 && b[i + 1] === 47)) i++; i++; }
        i++;
      }
      if (b[ini] === 35) {
        var j = ini + 1, id = 0;
        while (b[j] >= 48 && b[j] <= 57) { id = id * 10 + (b[j] - 48); j++; }
        if (id) { mapa.set(id, { a: ini, z: i }); if (id > max) max = id; }
      } else if (b[ini] === 69 && b[ini + 1] === 78 && b[ini + 2] === 68 && b[ini + 3] === 83) {
        if (mapa.size) fimDados = ini;               /* ENDSEC depois da primeira linha de dados = fim do DATA */
      }
    }
    return { mapa: mapa, max: max, fimDados: fimDados };
  }

  function textoDe(b, a, z) {
    var s = "", i;
    for (i = a; i < z; i += 8192) s += String.fromCharCode.apply(null, b.subarray(i, Math.min(z, i + 8192)));
    return s;
  }

  function lerArgs(s) {
    var i = 0;
    function branco() { while (i < s.length && " \r\n\t".indexOf(s.charAt(i)) >= 0) i++; }
    function valor() {
      branco();
      var c = s.charAt(i), r, ini;
      if (c === "(") {
        i++; r = []; branco();
        if (s.charAt(i) === ")") { i++; return r; }
        while (i < s.length) { r.push(valor()); branco(); if (s.charAt(i++) !== ",") break; }
        return r;
      }
      if (c === "'") {
        i++; r = "";
        while (i < s.length) {
          if (s.charAt(i) === "'") { if (s.charAt(i + 1) === "'") { r += "'"; i += 2; continue; } i++; break; }
          r += s.charAt(i++);
        }
        return r;
      }
      if (c === "#") { ini = ++i; while (/[0-9]/.test(s.charAt(i))) i++; return { r: +s.slice(ini, i) }; }
      if (c === "$" || c === "*") { i++; return null; }
      if (c === ".") { ini = i; i = s.indexOf(".", i + 1) + 1; return s.slice(ini, i); }
      if (/[A-Za-z]/.test(c)) { ini = i; while (/[A-Za-z0-9_]/.test(s.charAt(i))) i++; var t = s.slice(ini, i).toUpperCase(); var v = valor(); return { t: t, v: v.length === 1 ? v[0] : v }; }
      ini = i; while (i < s.length && "+-.eE0123456789".indexOf(s.charAt(i)) >= 0) i++;
      if (i === ini) { i++; return null; }
      return parseFloat(s.slice(ini, i));
    }
    return valor();
  }

  function leitor(b, idx) {
    var cache = new Map();
    function ent(ref) {
      var id = ref && typeof ref === "object" ? ref.r : ref;
      if (!id) return null;
      if (cache.has(id)) return cache.get(id);
      var l = idx.mapa.get(id), e = null;
      if (l) {
        var s = textoDe(b, l.a, l.z), ig = s.indexOf("="), p = s.indexOf("(", ig);
        if (ig > 0 && p > 0) e = { id: id, tipo: s.slice(ig + 1, p).trim().toUpperCase(), a: lerArgs(s.slice(p)) };
      }
      cache.set(id, e);
      return e;
    }
    return ent;
  }

  function num(v, pad) { if (v && typeof v === "object") v = v.v; return typeof v === "number" && isFinite(v) ? v : (pad === undefined ? NaN : pad); }

  /* ---------------------------------------------------------------
   * vetores e quadratura
   * ------------------------------------------------------------- */
  function soma(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function esc(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function unit(a) { var m = Math.sqrt(esc(a, a)); return m > 1e-12 ? [a[0] / m, a[1] / m, a[2] / m] : null; }

  var GX = [-0.9602898564975363, -0.7966664774136267, -0.525532409916329, -0.1834346424956498, 0.1834346424956498, 0.525532409916329, 0.7966664774136267, 0.9602898564975363];
  var GW = [0.1012285362903763, 0.2223810344533745, 0.3137066458778873, 0.362683783378362, 0.362683783378362, 0.3137066458778873, 0.2223810344533745, 0.1012285362903763];
  function integrar(f, a, b, partes) {
    var s = 0, h = (b - a) / partes, i, k;
    for (i = 0; i < partes; i++) {
      var m = a + h * (i + 0.5), r = h / 2;
      for (k = 0; k < 8; k++) s += GW[k] * r * f(m + r * GX[k]);
    }
    return s;
  }

  /* ---------------------------------------------------------------
   * pontos, direções e eixos do arquivo
   * ------------------------------------------------------------- */
  function ponto(ent, ref) { var e = ent(ref); if (!e || e.tipo !== "IFCCARTESIANPOINT") return null; var c = e.a[0]; return [num(c[0], 0), num(c[1], 0), num(c[2], 0)]; }
  function direcao(ent, ref) { var e = ent(ref); if (!e || e.tipo !== "IFCDIRECTION") return null; var c = e.a[0]; return unit([num(c[0], 0), num(c[1], 0), num(c[2], 0)]); }
  /* IfcAxis2Placement2D (location, refDirection) ou 3D (location, axis, refDirection) → origem e ângulo no plano */
  function eixo2D(ent, ref) {
    var e = ent(ref); if (!e) return null;
    var o = ponto(ent, e.a[0]); if (!o) return null;
    var x = direcao(ent, e.tipo === "IFCAXIS2PLACEMENT3D" ? e.a[2] : e.a[1]) || [1, 0, 0];
    return { x: o[0], y: o[1], ang: Math.atan2(x[1], x[0]) };
  }

  /* ---------------------------------------------------------------
   * CURVA-MÃE: ponto e rumo em função do comprimento s percorrido nela
   * ------------------------------------------------------------- */
  function curvaMae(ent, ref, anguloEmRad) {
    var e = ent(ref); if (!e) return null;
    if (e.tipo === "IFCLINE") {
      var p = ponto(ent, e.a[0]), v = ent(e.a[1]), d = v && direcao(ent, v.a[0]);
      if (!p || !d) return null;
      var rumo = Math.atan2(d[1], d[0]), mag = num(v.a[1], 1);
      return { porParametro: function (u) { return u * mag; }, em: function (s) { return [p[0] + d[0] * s, p[1] + d[1] * s, rumo]; } };
    }
    if (e.tipo === "IFCCIRCLE") {
      var c = eixo2D(ent, e.a[0]), R = num(e.a[1]);
      if (!c || !(R > 0)) return null;
      return { porParametro: function (u) { return u * anguloEmRad * R; }, em: function (s) { var f = c.ang + s / R; return [c.x + R * Math.cos(f), c.y + R * Math.sin(f), f + Math.PI / 2]; } };
    }
    if (e.tipo === "IFCCLOTHOID") {
      var o = eixo2D(ent, e.a[0]), A = num(e.a[1]);
      if (!o || !A) return null;
      var k = 1 / (A * Math.abs(A)), th = function (t) { return k * t * t / 2; };
      return {
        porParametro: null,
        em: function (s) {
          var partes = 1 + Math.floor(Math.abs(th(s)) / 0.5) + Math.floor(Math.abs(s / A));
          var px = integrar(function (t) { return Math.cos(th(t)); }, 0, s, partes), py = integrar(function (t) { return Math.sin(th(t)); }, 0, s, partes);
          var ca = Math.cos(o.ang), sa = Math.sin(o.ang);
          return [o.x + px * ca - py * sa, o.y + px * sa + py * ca, o.ang + th(s)];
        }
      };
    }
    if (e.tipo === "IFCPOLYNOMIALCURVE") {
      var q = eixo2D(ent, e.a[0]) || { x: 0, y: 0, ang: 0 }, cx = e.a[1] || [0], cy = e.a[2] || [0];
      var pol = function (cf, t) { var s = 0, i; for (i = cf.length - 1; i >= 0; i--) s = s * t + num(cf[i], 0); return s; };
      var der = function (cf, t) { var s = 0, i; for (i = cf.length - 1; i >= 1; i--) s = s * t + i * num(cf[i], 0); return s; };
      var vel = function (t) { var a = der(cx, t), b = der(cy, t); return Math.sqrt(a * a + b * b); };
      return {
        porParametro: null,
        em: function (s) {          /* s é comprimento de arco; o polinômio anda em t: acha o t por Newton */
          var t = s / (vel(0) || 1), i;
          for (i = 0; i < 30; i++) {
            var erro = integrar(vel, 0, t, 4) - s;
            if (Math.abs(erro) < 1e-9 * (1 + Math.abs(s))) break;
            t -= erro / (vel(t) || 1);
          }
          var x = pol(cx, t), y = pol(cy, t), ca = Math.cos(q.ang), sa = Math.sin(q.ang);
          return [q.x + x * ca - y * sa, q.y + x * sa + y * ca, q.ang + Math.atan2(der(cy, t), der(cx, t))];
        }
      };
    }
    return null;          /* outras espirais: não se chuta */
  }

  /* IfcCurveSegment: o trecho [SegmentStart, SegmentStart+SegmentLength] da curva-mãe, levado (sem deformar)
     para começar na Placement. Comprimento negativo = percorrido ao contrário, e o rumo vira 180°. */
  function trecho(ent, seg, anguloEmRad) {
    var e = ent(seg); if (!e || e.tipo !== "IFCCURVESEGMENT") return null;
    var pl = eixo2D(ent, e.a[1]), mae = curvaMae(ent, e.a[4], anguloEmRad);
    if (!pl || !mae) return null;
    function medida(v) {
      if (v && v.t === "IFCPARAMETERVALUE") return mae.porParametro ? mae.porParametro(num(v)) : NaN;
      return num(v);
    }
    var s0 = medida(e.a[2]), L = medida(e.a[3]);
    if (!isFinite(s0) || !isFinite(L)) return null;
    var sentido = L < 0 ? -1 : 1, base = mae.em(s0), giro = pl.ang - (base[2] + (sentido < 0 ? Math.PI : 0));
    var ca = Math.cos(giro), sa = Math.sin(giro);
    return {
      comp: Math.abs(L), x0: pl.x,
      em: function (u) {
        var p = mae.em(s0 + sentido * u), dx = p[0] - base[0], dy = p[1] - base[1];
        return [pl.x + dx * ca - dy * sa, pl.y + dx * sa + dy * ca, p[2] + (sentido < 0 ? Math.PI : 0) + giro];
      }
    };
  }

  /* ---------------------------------------------------------------
   * EIXO: dada a distância ao longo dele → ponto, rumo (planta) e rampa
   * ------------------------------------------------------------- */
  function planta(ent, ref, angRad) {
    var e = ent(ref); if (!e || (e.tipo !== "IFCCOMPOSITECURVE" && e.tipo !== "IFCGRADIENTCURVE")) return null;
    var segs = [], acum = 0, i, lista = e.a[0] || [];
    for (i = 0; i < lista.length; i++) {
      var t = trecho(ent, lista[i], angRad); if (!t) return null;
      if (t.comp > 1e-9) { t.ini = acum; acum += t.comp; segs.push(t); }
    }
    if (!segs.length) return null;
    em.comp = acum;
    return em;
    function em(s) {
      var k = 0; while (k < segs.length - 1 && s > segs[k].ini + segs[k].comp) k++;
      var p = segs[k].em(s - segs[k].ini);
      return { x: p[0], y: p[1], z: 0, rumo: p[2], rampa: 0 };
    }
  }

  function perfil(ent, e, angRad) {       /* IfcGradientCurve: trechos no plano (distância, cota) */
    var segs = [], i, lista = e.a[0] || [];
    for (i = 0; i < lista.length; i++) {
      var t = trecho(ent, lista[i], angRad); if (!t) return null;
      if (t.comp > 1e-9) segs.push(t);
    }
    if (!segs.length) return null;
    segs.sort(function (a, b) { return a.x0 - b.x0; });
    return function (d) {
      var k = 0; while (k < segs.length - 1 && d >= segs[k + 1].x0) k++;
      var sg = segs[k], lo = 0, hi = sg.comp, i, p;
      for (i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (sg.em(m)[0] < d) lo = m; else hi = m; }
      p = sg.em((lo + hi) / 2);
      var rampa = Math.tan(p[2]);
      return { z: p[1] + rampa * (d - p[0]), rampa: rampa };      /* fora do perfil: segue na última rampa */
    };
  }

  function poligonal(pts) {
    var acum = [0], i;
    for (i = 1; i < pts.length; i++) { var v = soma(pts[i], pts[i - 1], -1); acum.push(acum[i - 1] + Math.sqrt(esc(v, v))); }
    return function (s) {
      var k = 1; while (k < pts.length - 1 && s > acum[k]) k++;
      var a = pts[k - 1], v = soma(pts[k], a, -1), c = acum[k] - acum[k - 1], t = c > 0 ? (s - acum[k - 1]) / c : 0;
      var h = Math.sqrt(v[0] * v[0] + v[1] * v[1]);
      return { x: a[0] + v[0] * t, y: a[1] + v[1] * t, z: a[2] + v[2] * t, rumo: Math.atan2(v[1], v[0]), rampa: h > 0 ? v[2] / h : 0 };
    };
  }

  function curvaDoEixo(ent, ref, angRad, avisos) {
    var e = ent(ref); if (!e) return null;
    if (e.tipo === "IFCSEGMENTEDREFERENCECURVE") {       /* ferrovia com superelevação: usa o eixo de base */
      avisos.cant = true;
      return curvaDoEixo(ent, e.a[2], angRad, avisos);
    }
    if (e.tipo === "IFCGRADIENTCURVE") {
      var h = planta(ent, e.a[2], angRad), v = perfil(ent, e, angRad);
      if (!h || !v) return null;
      var em = function (s) { var p = h(s), z = v(s); p.z = z.z; p.rampa = z.rampa; return p; };
      em.comp = h.comp;
      return em;
    }
    if (e.tipo === "IFCCOMPOSITECURVE") return planta(ent, ref, angRad);
    if (e.tipo === "IFCPOLYLINE") {
      var pts = (e.a[0] || []).map(function (r) { return ponto(ent, r); });
      return pts.length > 1 && pts.every(Boolean) ? poligonal(pts) : null;
    }
    if (e.tipo === "IFCINDEXEDPOLYCURVE") {
      if (e.a[1] && JSON.stringify(e.a[1]).indexOf("IFCARCINDEX") >= 0) return null;
      var l = ent(e.a[0]), cs = l && l.a[0];
      return cs && cs.length > 1 ? poligonal(cs.map(function (c) { return [num(c[0], 0), num(c[1], 0), num(c[2], 0)]; })) : null;
    }
    return null;
  }

  /* Ponto a `s` do começo, com afastamentos. Lateral positivo = à ESQUERDA de quem segue o eixo. */
  function quadro(curva, s, lat, vert, lon) {
    var p = curva(s), c = Math.cos(p.rumo), sn = Math.sin(p.rumo);
    var x = unit([c, sn, p.rampa]), y = [-sn, c, 0], z = unit(cruz(x, y));
    var o = [p.x, p.y, p.z];
    /* ⚠ o afastamento VERTICAL da norma é perpendicular à rampa, no plano vertical do eixo — não é o Z do mundo */
    o = soma(o, y, lat || 0); o = soma(o, z, vert || 0); o = soma(o, x, lon || 0);
    return { o: o, x: x, y: y, z: z };
  }

  /* IfcAxis2PlacementLinear(Location=IfcPointByDistanceExpression, Axis, RefDirection) */
  function posicaoLinear(ctx, ref) {
    var ent = ctx.ent, a2 = ent(ref); if (!a2 || a2.tipo !== "IFCAXIS2PLACEMENTLINEAR") return null;
    var pde = ent(a2.a[0]); if (!pde || pde.tipo !== "IFCPOINTBYDISTANCEEXPRESSION") return null;
    var s = num(pde.a[0]);
    if (!isFinite(s) || (pde.a[0] && pde.a[0].t === "IFCPARAMETERVALUE")) return null;
    var curva = daCurva(ctx, pde.a[4]); if (!curva) return null;
    var q = quadro(curva, s, num(pde.a[1], 0), num(pde.a[2], 0), num(pde.a[3], 0));
    var eixoZ = direcao(ent, a2.a[1]), refX = direcao(ent, a2.a[2]);
    if (eixoZ || refX) {
      q.z = eixoZ || q.z;
      var x = refX || q.x;
      q.x = unit(soma(x, q.z, -esc(x, q.z))) || q.x;
      q.y = cruz(q.z, q.x);
    }
    q.s = s;
    return q;
  }

  /* ---------------------------------------------------------------
   * pista varrida: perfis nas estacas → sólido de faces planas
   * ------------------------------------------------------------- */
  function contorno(ent, ref) {
    var e = ent(ref); if (!e) return null;
    if (e.tipo === "IFCRECTANGLEPROFILEDEF") {
      var p = e.a[2] ? eixo2D(ent, e.a[2]) : null, hx = num(e.a[3]) / 2, hy = num(e.a[4]) / 2;
      p = p || { x: 0, y: 0, ang: 0 };
      var c = Math.cos(p.ang), s = Math.sin(p.ang);
      return [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(function (q) { return [p.x + q[0] * c - q[1] * s, p.y + q[0] * s + q[1] * c]; });
    }
    if (e.tipo === "IFCDERIVEDPROFILEDEF") {          /* perfil-base girado, deslocado, espelhado ou em escala */
      var mae = contorno(ent, e.a[2]), op = ent(e.a[3]);
      if (!mae || !op || op.tipo !== "IFCCARTESIANTRANSFORMATIONOPERATOR2D") return null;
      var o = ponto(ent, op.a[2]), a1 = op.a[0] ? direcao(ent, op.a[0]) : null, a2 = op.a[1] ? direcao(ent, op.a[1]) : null, esc2 = num(op.a[3], 1);
      a1 = a1 || (a2 ? [a2[1], -a2[0]] : [1, 0]);
      var sinal = a2 && a1[0] * a2[1] - a1[1] * a2[0] < 0 ? -1 : 1;
      return o && mae.map(function (q) { return [o[0] + esc2 * (a1[0] * q[0] - sinal * a1[1] * q[1]), o[1] + esc2 * (a1[1] * q[0] + sinal * a1[0] * q[1])]; });
    }
    if (e.tipo !== "IFCARBITRARYCLOSEDPROFILEDEF") return null;
    var cur = ent(e.a[2]), pts = null;
    if (cur && cur.tipo === "IFCPOLYLINE") pts = (cur.a[0] || []).map(function (r) { var q = ponto(ent, r); return q && [q[0], q[1]]; });
    if (cur && cur.tipo === "IFCINDEXEDPOLYCURVE" && !(cur.a[1] && JSON.stringify(cur.a[1]).indexOf("IFCARCINDEX") >= 0)) {
      var l = ent(cur.a[0]);
      pts = l && (l.a[0] || []).map(function (q) { return [num(q[0], 0), num(q[1], 0)]; });
    }
    if (!pts || !pts.every(Boolean)) return null;
    var u = pts[pts.length - 1];
    if (pts.length > 1 && Math.abs(pts[0][0] - u[0]) < 1e-9 && Math.abs(pts[0][1] - u[1]) < 1e-9) pts.pop();
    return pts.length > 2 ? pts : null;
  }

  /* IfcSectionedSolidHorizontal(Directrix, CrossSections, CrossSectionPositions). O X do perfil cresce para a
     ESQUERDA do eixo e o Y para cima. Entre duas estacas os vértices variam em linha reta, e o eixo é
     amostrado a cada 3° de giro (ou 25 passos por trecho, o que for maior) para a curva sair redonda. */
  function varrido(ctx, e) {
    var ent = ctx.ent, perfis = (e.a[1] || []).map(function (r) { return contorno(ent, r); });
    var pos = (e.a[2] || []).map(function (r) {
      var a2 = ent(r), pde = a2 && ent(a2.a[0]);
      return pde && pde.tipo === "IFCPOINTBYDISTANCEEXPRESSION" ? { s: num(pde.a[0]), lat: num(pde.a[1], 0), vert: num(pde.a[2], 0) } : null;
    });
    return varrer(ctx, e.a[0], perfis, pos);
  }

  /* IfcFixedReferenceSweptAreaSolid(SweptArea, Position, Directrix, StartParam, EndParam, FixedReference): perfil único ao
     longo do eixo. Só com a referência apontando para CIMA: o X do perfil é a referência levada para o plano da seção, e o
     Y sai para a DIREITA de quem segue o eixo. Outra referência, ou posição própria, não é chutada. */
  function varridoFixo(ctx, e) {
    var ent = ctx.ent, c = contorno(ent, e.a[0]), ref = direcao(ent, e.a[5]), pos = e.a[1] && ent(e.a[1]);
    if (!c || !ref || Math.abs(ref[2] - 1) > 1e-9) return null;
    if (pos) {
      var o = ponto(ent, pos.a[0]), z = pos.a[1] ? direcao(ent, pos.a[1]) : [0, 0, 1], x = pos.a[2] ? direcao(ent, pos.a[2]) : [1, 0, 0];
      if (!o || !z || !x || Math.abs(o[0]) + Math.abs(o[1]) + Math.abs(o[2]) > 1e-9 || Math.abs(z[2] - 1) > 1e-9 || Math.abs(x[0] - 1) > 1e-9) return null;
    }
    var curva = daCurva(ctx, e.a[2]); if (!curva) return null;
    function param(v, padrao) { return v === null || v === undefined ? padrao : (v.t === "IFCPARAMETERVALUE" ? NaN : num(v)); }
    var s0 = param(e.a[3], 0), s1 = param(e.a[4], curva.comp);
    if (!isFinite(s0) || !isFinite(s1)) return null;
    var p = c.map(function (q) { return [-q[1], q[0]]; });
    return varrer(ctx, e.a[2], [p, p], [{ s: s0, lat: 0, vert: 0 }, { s: s1, lat: 0, vert: 0 }]);
  }

  function daCurva(ctx, ref) {
    var id = ref && ref.r;
    if (!ctx.curvas.has(id)) ctx.curvas.set(id, curvaDoEixo(ctx.ent, ref, ctx.angRad, ctx.avisos));
    return ctx.curvas.get(id);
  }

  function varrer(ctx, refCurva, perfis, pos) {
    if (perfis.length < 2 || perfis.length !== pos.length || !perfis.every(Boolean) || !pos.every(Boolean)) return null;
    var n = perfis[0].length;
    if (!perfis.every(function (p) { return p.length === n; })) return null;
    var curva = daCurva(ctx, refCurva); if (!curva) return null;
    var aneis = [], i, k, j;
    for (i = 0; i < pos.length - 1; i++) {
      var a = pos[i], b = pos[i + 1];
      if (!(b.s > a.s)) return null;
      var giro = 0, antes = curva(a.s).rumo;
      for (k = 1; k <= 8; k++) { var agora = curva(a.s + (b.s - a.s) * k / 8).rumo, dif = Math.atan2(Math.sin(agora - antes), Math.cos(agora - antes)); giro += Math.abs(dif); antes = agora; }
      var passos = Math.min(400, Math.max(25, Math.ceil(giro / (Math.PI / 60))));
      for (k = i ? 1 : 0; k <= passos; k++) {
        var t = k / passos, q = quadro(curva, a.s + (b.s - a.s) * t, a.lat + (b.lat - a.lat) * t, a.vert + (b.vert - a.vert) * t, 0);
        var anel = [];
        for (j = 0; j < n; j++) {
          var px = perfis[i][j][0] + (perfis[i + 1][j][0] - perfis[i][j][0]) * t, py = perfis[i][j][1] + (perfis[i + 1][j][1] - perfis[i][j][1]) * t;
          anel.push(soma(soma(q.o, q.y, px), q.z, py));
        }
        aneis.push(anel);
      }
    }
    /* o contorno precisa ser anti-horário para as faces olharem para fora */
    var area = 0;
    for (j = 0; j < n; j++) { var p1 = perfis[0][j], p2 = perfis[0][(j + 1) % n]; area += p1[0] * p2[1] - p2[0] * p1[1]; }
    return { aneis: aneis, horario: area < 0 };
  }

  /* ---------------------------------------------------------------
   * escrita
   * ------------------------------------------------------------- */
  function real(x) {
    if (Math.abs(x) < 1e-12) return "0.";
    var s = String(+x.toPrecision(15)), e = "";
    var k = s.indexOf("e");
    if (k >= 0) { e = "E" + s.slice(k + 1); s = s.slice(0, k); }
    return (s.indexOf(".") < 0 ? s + "." : s) + e;
  }

  /* sólidos varridos por uma diretriz, e em que argumento ela está */
  var VARRIDOS = { IFCFIXEDREFERENCESWEPTAREASOLID: 2, IFCDIRECTRIXDERIVEDREFERENCESWEPTAREASOLID: 2, IFCSURFACECURVESWEPTAREASOLID: 2,
    IFCSWEPTDISKSOLID: 0, IFCSWEPTDISKSOLIDPOLYGONAL: 0, IFCSECTIONEDSURFACE: 0 };

  /* dados: Uint8Array do arquivo. Devolve {dados, posicoes, solidos, pendentes, cant}: `dados` é o MESMO objeto
     quando não há nada a calcular (todo arquivo de edificação passa direto). */
  function resolver(dados) {
    var saida = { dados: dados, posicoes: 0, solidos: 0, pendentes: 0, cant: false };
    var b = dados instanceof Uint8Array ? dados : new Uint8Array(dados);
    if (!temEixo(b)) return saida;
    var idx = indexar(b), ent = leitor(b, idx), prox = idx.max, novas = [], trocas = [], trocados = {};
    if (idx.fimDados < 0) return saida;

    var alvos = [], varridos = [], representacoes = [], unidades = [];
    idx.mapa.forEach(function (l, id) {
      var cab = textoDe(b, l.a, Math.min(l.z, l.a + 80)).toUpperCase(), t = /=\s*([A-Z0-9_]+)\s*\(/.exec(cab);
      if (!t) return;
      if (t[1] === "IFCLINEARPLACEMENT" || t[1] === "IFCSECTIONEDSOLIDHORIZONTAL") alvos.push(id);
      else if (VARRIDOS[t[1]] !== undefined) varridos.push(id);
      else if (t[1] === "IFCSHAPEREPRESENTATION") representacoes.push(id);
      else if (t[1] === "IFCCONVERSIONBASEDUNIT") unidades.push(id);
    });
    /* sólido varrido por OUTRA diretriz (poligonal, arco) é assunto do leitor; pelo eixo da via, é daqui */
    varridos.forEach(function (id) {
      var e = ent(id), c = e && e.a[VARRIDOS[e.tipo]] && ent(e.a[VARRIDOS[e.tipo]]);
      if (c && (/^IFC(GRADIENT|SEGMENTEDREFERENCE)CURVE$/.test(c.tipo) || (c.tipo === "IFCCOMPOSITECURVE" && c.a[0] && c.a[0][0] && (ent(c.a[0][0]) || {}).tipo === "IFCCURVESEGMENT"))) alvos.push(id);
    });
    var angRad = 1;
    unidades.forEach(function (id) { var u = ent(id); if (u && u.a[1] === ".PLANEANGLEUNIT.") angRad = Math.PI / 180; });
    var ctx = { ent: ent, curvas: new Map(), angRad: angRad, avisos: saida };

    function nova(txt) { var id = ++prox; novas.push("#" + id + "=" + txt + ";\n"); return "#" + id; }
    function pt(p) { return nova("IFCCARTESIANPOINT((" + real(p[0]) + "," + real(p[1]) + "," + real(p[2]) + "))"); }
    function dir(d) { return nova("IFCDIRECTION((" + real(d[0]) + "," + real(d[1]) + "," + real(d[2]) + "))"); }
    function trocar(id, txt) { var l = idx.mapa.get(id); trocas.push({ a: l.a, z: l.z, txt: "#" + id + "=" + txt + ";" }); trocados[id] = true; }

    alvos.forEach(function (id) {
      var e = ent(id); if (!e) return;
      try {
        if (e.tipo === "IFCLINEARPLACEMENT") {
          /* IFC4X3: (PlacementRelTo, RelativePlacement, CartesianPosition) */
          var rel = e.a[0] && e.a[0].r ? "#" + e.a[0].r : "$", eixo;
          if (e.a[2] && e.a[2].r && ent(e.a[2])) eixo = "#" + e.a[2].r;
          else {
            var q = posicaoLinear(ctx, e.a[1]);
            if (!q) { saida.pendentes++; return; }
            eixo = nova("IFCAXIS2PLACEMENT3D(" + pt(q.o) + "," + dir(q.z) + "," + dir(q.x) + ")");
          }
          trocar(id, "IFCLOCALPLACEMENT(" + rel + "," + eixo + ")");
          saida.posicoes++;
        } else {
          var v = e.tipo === "IFCSECTIONEDSOLIDHORIZONTAL" ? varrido(ctx, e) : (e.tipo === "IFCFIXEDREFERENCESWEPTAREASOLID" ? varridoFixo(ctx, e) : null);
          if (!v) { saida.pendentes++; return; }
          var ids = v.aneis.map(function (anel) { return anel.map(pt); }), faces = [], i, j, n = ids[0].length;
          var face = function (laco) {
            if (v.horario) laco = laco.slice().reverse();
            faces.push(nova("IFCFACE((" + nova("IFCFACEOUTERBOUND(" + nova("IFCPOLYLOOP((" + laco.join(",") + "))") + ",.T.)") + "))"));
          };
          face(ids[0].slice().reverse());
          face(ids[ids.length - 1]);
          for (i = 0; i < ids.length - 1; i++) {
            for (j = 0; j < n; j++) {
              var k = (j + 1) % n;        /* em dois triângulos: na curva com rampa o quadrilátero não é plano */
              face([ids[i][j], ids[i][k], ids[i + 1][k]]);
              face([ids[i][j], ids[i + 1][k], ids[i + 1][j]]);
            }
          }
          trocar(id, "IFCFACETEDBREP(" + nova("IFCCLOSEDSHELL((" + faces.join(",") + "))") + ")");
          saida.solidos++;
        }
      } catch (erro) { saida.pendentes++; }
    });
    if (!trocas.length) return saida;

    /* a representação que dizia "AdvancedSweptSolid" passa a guardar um Brep */
    representacoes.forEach(function (id) {
      var r = ent(id); if (!r) return;
      var itens = r.a[3] || [];
      if (!itens.length || !itens.every(function (i) { var x = i && ent(i); return x && trocados[x.id]; })) return;
      var l = idx.mapa.get(id), s = textoDe(b, l.a, l.z);
      trocas.push({ a: l.a, z: l.z, txt: s.replace(/'AdvancedSweptSolid'|'SweptSolid'|'SolidModel'/, "'Brep'") });
    });

    trocas.push({ a: idx.fimDados, z: idx.fimDados, txt: novas.join("") });
    trocas.sort(function (x, y) { return x.a - y.a; });
    var pedacos = [], tam = 0, ant = 0;
    trocas.forEach(function (t) {
      var bytes = new Uint8Array(t.txt.length), i;
      for (i = 0; i < t.txt.length; i++) bytes[i] = t.txt.charCodeAt(i) & 255;
      var antes = b.subarray(ant, t.a);
      pedacos.push(antes, bytes); tam += antes.length + bytes.length; ant = t.z;
    });
    var resto = b.subarray(ant); pedacos.push(resto); tam += resto.length;
    var novo = new Uint8Array(tam), pos = 0;
    pedacos.forEach(function (p) { novo.set(p, pos); pos += p.length; });
    saida.dados = novo;
    return saida;
  }

  /* o que a tela diz depois de abrir: só quando sobrou algo sem conta */
  function aviso(r) {
    if (!r) return "";
    var partes = [];
    if (r.pendentes) partes.push("Este IFC 4.3 tem " + r.pendentes + (r.pendentes > 1 ? " itens posicionados" : " item posicionado") +
      " ao longo do eixo da via que o visualizador não sabe calcular: " + (r.pendentes > 1 ? "eles podem" : "ele pode") +
      " aparecer fora do lugar ou com a forma errada. Não meça nem confira interferência " + (r.pendentes > 1 ? "neles." : "nele."));
    if (r.cant) partes.push("A superelevação da ferrovia não é aplicada: a inclinação lateral e até alguns centímetros de altura das peças do eixo ficam diferentes do projeto.");
    return partes.join(" ");
  }

  var IfcLinear = { resolver: resolver, aviso: aviso, curvaDoEixo: curvaDoEixo, indexar: indexar, leitor: leitor };
  global.IfcLinear = IfcLinear;
  if (typeof module !== "undefined" && module.exports) module.exports = IfcLinear;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
