/* =====================================================================
 * arqvista.js — A VISTA REAL DO MODELO DENTRO DA PRANCHA DE ARQUITETURA (ES5)
 *
 * Por que existe (29/12/2026, pedido do Rogério: "as pranchas de arquitetura estão com cara de programa simples"):
 * a prancha gerada desenhava a casa por conta própria — retângulo no lugar da poltrona, vão de porta com dois traços,
 * corte e fachada de caixas — enquanto a tela, ao lado, mostrava a MESMA casa com o caixilho, a bacia e a escada de
 * verdade. Agora a planta, o corte e a fachada da folha são a vista do modelo; a prancha continua dona do que é dela
 * (cotas, nomes, etiquetas, níveis, títulos e carimbo).
 *
 *   ArqVista.provedor()                 → { planta(q), corte(q) } lendo o modelo aberto, ou null (sem tela: Node, teste)
 *       planta({ y, corte, abaixo, den, so, semAcima })     y = cota de mundo do piso; so = RegExp de categorias
 *       corte({ ax, az, bx, bz, prof, elevacao, den })      a linha a→b, olhando para a ESQUERDA de quem vai de a para b
 *   ArqVista.achatar(svg)               → { caminhos: [...], caixa: [x0, y0, x1, y1] }     (PURO: só lê o SVG)
 *   ArqVista.recortar(vista, [x0,y0,x1,y1])                                                (PURO)
 *   ArqVista.desenhar(D, vista, P, k)   põe no Desenho D; P(x, y) → [X, Y] mm de papel, k = mm de papel por metro
 *
 * ⚠ A folha só aceita coordenada ABSOLUTA em mm, sem transform: o arranjo (js/arqdiagrama.js deslocarBloco) muda o
 *   desenho de lugar reescrevendo números, e o DXF (js/arqcad.js partesPath) só lê path com M, L e Z. Por isso a curva
 *   vira segmento aqui, e o caminho de uma parte só sai como <polyline>/<polygon>.
 * Teste: tools/test-arqvista.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function n3(v) { return String(Math.round(v * 1000) / 1000); }

  /* ------------------------------------------------------------ O SVG DA VISTA → CAMINHOS (metros) */
  /* a camada (DXF e PDF) pela categoria da peça e por ser corte ou vista */
  function camada(cat, corte, classe) {
    if (/d2-acima/.test(classe)) return "ARQ-PROJECAO";
    if (/d2-chao/.test(classe)) return "ARQ-TERRENO";
    if (/Topography|Site|Toposolid/i.test(cat)) return corte ? "ARQ-TERRENO" : "ARQ-VISTA";
    if (/Doors|Windows|Curtain|Mullion|Panels/i.test(cat)) return "ARQ-VAO";
    if (/Plumbing|SpecialityEquipment/i.test(cat)) return "ARQ-LOUCA";
    if (/Furniture|Casework|Planting|Entourage|GenericModel|Lighting|Appliance|Mechanical|Electrical/i.test(cat)) return "ARQ-MOVEL";
    return corte ? "ARQ-PAREDE" : "ARQ-VISTA";
  }
  function atributos(s) { var o = {}; s.replace(/([\w:-]+)="([^"]*)"/g, function (m, k, v) { o[k] = v; return ""; }); return o; }
  /* a cor de verdade: style="stroke:var(--d2-tinta,#111111)" → #111111 (na folha não há a variável da tela) */
  function corDe(a, prop) {
    var m = new RegExp("(?:^|;)\\s*" + prop + "\\s*:\\s*([^;]+)").exec(txt(a.style)), v = m ? m[1] : a[prop];
    if (v == null) return null;
    var f = /var\(\s*--[\w-]+\s*,\s*([^)]+)\)/.exec(v); v = (f ? f[1] : v).trim();
    if (/^url\(/.test(v)) return "url";
    return v;
  }
  /* arco do SVG (rx ry rot grande sentido x y) em segmentos: porta que abre, bacia, cuba */
  function arco(p0, rx, ry, rot, gr, se, p1) {
    rx = Math.abs(rx); ry = Math.abs(ry);
    if (!(rx > 1e-9) || !(ry > 1e-9) || (p0[0] === p1[0] && p0[1] === p1[1])) return [p1];
    var f = rot * Math.PI / 180, c = Math.cos(f), s = Math.sin(f), dx = (p0[0] - p1[0]) / 2, dy = (p0[1] - p1[1]) / 2;
    var x1 = c * dx + s * dy, y1 = -s * dx + c * dy, L = x1 * x1 / (rx * rx) + y1 * y1 / (ry * ry);
    if (L > 1) { rx *= Math.sqrt(L); ry *= Math.sqrt(L); }
    var nu = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1, de = rx * rx * y1 * y1 + ry * ry * x1 * x1, q = (gr === se ? -1 : 1) * Math.sqrt(Math.max(0, nu / de));
    var cx1 = q * rx * y1 / ry, cy1 = -q * ry * x1 / rx, cx = c * cx1 - s * cy1 + (p0[0] + p1[0]) / 2, cy = s * cx1 + c * cy1 + (p0[1] + p1[1]) / 2;
    var a0 = Math.atan2((y1 - cy1) / ry, (x1 - cx1) / rx), a1 = Math.atan2((-y1 - cy1) / ry, (-x1 - cx1) / rx), da = a1 - a0;
    if (se && da < 0) da += 2 * Math.PI; if (!se && da > 0) da -= 2 * Math.PI;
    var k = Math.max(3, Math.ceil(Math.abs(da) / (Math.PI / 18))), out = [], i, t;
    for (i = 1; i < k; i++) { t = a0 + da * i / k; out.push([cx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, cy + rx * Math.cos(t) * s + ry * Math.sin(t) * c]); }
    out.push(p1); return out;
  }
  /* o "d" do path em partes [{ p: [[x, y], …], f: fechada }]; os trechos soltos que se encostam viram uma linha só.
     Comando desconhecido → null (o desenho não inventa: a peça fica de fora e quem chama sabe) */
  function partes(d) {
    var out = [], cur = null, p = [0, 0], ini = [0, 0], t = txt(d).match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g) || [], i = 0, cmd = "", bom = true;
    function num() { var v = parseFloat(t[i++]); if (!isFinite(v)) bom = false; return v; }
    function solta() { if (cur && cur.p.length > 1) out.push(cur); cur = null; }
    function vai(x, y) {
      if (!cur) cur = { p: [p], f: false };
      if (Math.abs(x - p[0]) > 1e-7 || Math.abs(y - p[1]) > 1e-7) cur.p.push([x, y]);
      p = [x, y];
    }
    while (i < t.length && bom) {
      if (/[a-zA-Z]/.test(t[i])) cmd = t[i++]; else if (!cmd) return null;
      var re = cmd === cmd.toLowerCase(), C = cmd.toUpperCase(), x, y;
      if (C === "Z") { if (cur) { cur.f = true; solta(); } p = ini.slice(); cmd = ""; continue; }
      if (C === "M") {
        x = num() + (re ? p[0] : 0); y = num() + (re ? p[1] : 0);
        /* "M a L b M b L c": o mesmo traço cortado em pedaços continua sendo um traço (metade do tamanho do arquivo e canto fechado na ponta) */
        if (!(cur && Math.abs(x - p[0]) < 1e-7 && Math.abs(y - p[1]) < 1e-7)) { solta(); p = [x, y]; ini = [x, y]; }
        cmd = re ? "l" : "L"; continue;
      }
      if (C === "L") { x = num() + (re ? p[0] : 0); y = num() + (re ? p[1] : 0); vai(x, y); }
      else if (C === "H") { x = num() + (re ? p[0] : 0); vai(x, p[1]); }
      else if (C === "V") { y = num() + (re ? p[1] : 0); vai(p[0], y); }
      else if (C === "A") {
        var rx = num(), ry = num(), rot = num(), gr = num(), se = num(); x = num() + (re ? p[0] : 0); y = num() + (re ? p[1] : 0);
        arco(p, rx, ry, rot, gr, se, [x, y]).forEach(function (q) { vai(q[0], q[1]); });
      } else return null;
    }
    solta();
    return bom ? out : null;
  }
  /* trama por imagem de fundo (concreto, solo, madeira) não atravessa para a folha: vira o cinza da convenção */
  var CINZA_TRAMA = "#c9c9c9";
  function achatar(svg) {
    var re = /<(\/?)(g|defs|path|pattern|text|clipPath)\b([^>]*?)(\/?)>/g, m, pilha = [], cam = [], cx = [Infinity, Infinity, -Infinity, -Infinity], fora = 0;
    function pula() { for (var i = 0; i < pilha.length; i++) if (pilha[i]) return true; return false; }
    while ((m = re.exec(txt(svg)))) {
      var tag = m[2], at;
      if (tag !== "path") {
        if (m[1]) pilha.pop();
        else if (!m[4]) pilha.push(tag !== "g" || /d2-acima-rot|d2-proj-legenda|d2-amb|d2-cota|d2-nivel|d2-tit|d2-marca|d2-norte/.test(m[3]));
        continue;
      }
      if (pula()) continue;
      at = atributos(m[3]);
      var P = partes(at.d); if (!P) { fora++; continue; }
      P = P.filter(function (q) { return q.p.length > 1; }); if (!P.length) continue;
      var cls = txt(at["class"]), cat = txt(at["data-cat"]), corte = /d2-corte|d2-p6-contorno/.test(cls), st = corDe(at, "stroke"), fi = corDe(at, "fill");
      if (st == null) st = "#111111"; if (st === "none" || at["stroke-opacity"] === "0") st = null;
      if (fi === "url") fi = CINZA_TRAMA;
      /* ⚠ path sem fill sai PRETO no SVG: na vista (linha) o normal é não ter o atributo, e quem o desenha é a classe */
      if (fi == null || fi === "none") fi = null;
      if (!st && !fi) continue;
      P.forEach(function (q) { q.p.forEach(function (v) { if (v[0] < cx[0]) cx[0] = v[0]; if (v[1] < cx[1]) cx[1] = v[1]; if (v[0] > cx[2]) cx[2] = v[0]; if (v[1] > cx[3]) cx[3] = v[1]; }); });
      var tr = txt(at["data-traco"]).trim().split(/[\s,]+/).map(Number);
      cam.push({ cam: camada(cat, corte, cls), cat: cat, corte: corte, mm: +at["data-mm"] || 0.13, cor: st, fill: fi, traco: tr.length >= 2 && tr[0] > 0 && tr[1] > 0 ? tr : null, partes: P });
      if (/d2-vs-chao/.test(cls)) { var ch = cam[cam.length - 1]; ch.cam = "ARQ-TERRENO"; ch.solo = true; if (/url\(/.test(txt(at.fill))) { ch.fill = null; ch.pontos = true; } }   /* o solo do modelo de vista pronto: a mancha e o pontilhado */
    }
    return { caminhos: cam, caixa: cam.length ? cx : null, descartados: fora };
  }

  /* ------------------------------------------------------------ RECORTE PELA JANELA DO DESENHO */
  function cortaSeg(a, b, w) {   /* Liang-Barsky */
    var t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1], p = [-dx, dx, -dy, dy], q = [a[0] - w[0], w[2] - a[0], a[1] - w[1], w[3] - a[1]];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-12) { if (q[i] < 0) return null; continue; }
      var r = q[i] / p[i]; if (p[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  function cortaPol(P, w) {   /* Sutherland-Hodgman, uma borda de cada vez */
    [[0, w[0], 1], [0, w[2], -1], [1, w[1], 1], [1, w[3], -1]].forEach(function (b) {
      var e = b[0], lim = b[1], s = b[2], out = [], i;
      for (i = 0; i < P.length; i++) {
        var A = P[i], B = P[(i + 1) % P.length], da = (A[e] - lim) * s, db = (B[e] - lim) * s;
        if (da >= 0) out.push(A);
        if ((da >= 0) !== (db >= 0)) { var t = da / (da - db); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
      }
      P = out;
    });
    return P;
  }
  /* o que acompanha a vista de um passo ao outro: o modelo de vista pronto, a foto pintada e a janela que a folha mostra */
  function leva(de, para, w) { if (de && de.visual) { para.visual = de.visual; para.fundo = de.fundo; para.janela = w || de.janela; } return para; }
  function recortar(vista, w) {
    if (!vista) return null;
    var out = [];
    vista.caminhos.forEach(function (c) {
      var dentro = c.partes.every(function (q) { return q.p.every(function (v) { return v[0] >= w[0] && v[0] <= w[2] && v[1] >= w[1] && v[1] <= w[3]; }); });
      if (dentro) { out.push(c); return; }
      function copia(partesN, cor, fill) { if (partesN.length) out.push({ cam: c.cam, cat: c.cat, corte: c.corte, mm: c.mm, cor: cor, fill: fill, traco: c.traco, partes: partesN, solo: c.solo, pontos: c.pontos }); }
      /* o preenchimento é cortado como área e o traço como linha: cortar o traço como área poria uma linha na borda da janela que não existe no modelo */
      if (c.fill || c.pontos) { var A = []; c.partes.forEach(function (q) { var r = cortaPol(q.p, w); if (r.length > 2) A.push({ p: r, f: true }); }); copia(A, null, c.fill); }
      if (c.cor) {
        var L = [];
        c.partes.forEach(function (q) {
          var at = null, i, N = q.p.length;
          for (i = 0; i + 1 < N + (q.f ? 1 : 0); i++) {
            var s = cortaSeg(q.p[i], q.p[(i + 1) % N], w);
            if (!s) { at = null; continue; }
            if (at && Math.abs(at.p[at.p.length - 1][0] - s[0][0]) < 1e-7 && Math.abs(at.p[at.p.length - 1][1] - s[0][1]) < 1e-7) at.p.push(s[1]);
            else { at = { p: s, f: false }; L.push(at); }
          }
        });
        copia(L.filter(function (q) { return q.p.length > 1; }), c.cor, null);
      }
    });
    return leva(vista, { caminhos: out, caixa: vista.caixa, descartados: vista.descartados }, w);
  }

  /* fica só com as partes que passam em `f(parte, caminho)` */
  function filtrar(vista, f) {
    if (!vista) return null;
    var out = [];
    vista.caminhos.forEach(function (c) {
      var P = c.partes.filter(function (q) { return f(q, c); }); if (!P.length) return;
      if (P.length === c.partes.length) { out.push(c); return; }
      out.push({ cam: c.cam, cat: c.cat, corte: c.corte, mm: c.mm, cor: c.cor, fill: c.fill, traco: c.traco, partes: P, solo: c.solo, pontos: c.pontos });
    });
    return leva(vista, { caminhos: out, caixa: vista.caixa, descartados: vista.descartados });
  }
  function caixaParte(q) { var b = [Infinity, Infinity, -Infinity, -Infinity]; q.p.forEach(function (v) { if (v[0] < b[0]) b[0] = v[0]; if (v[1] < b[1]) b[1] = v[1]; if (v[0] > b[2]) b[2] = v[0]; if (v[1] > b[3]) b[3] = v[1]; }); return b; }
  /* A PROJEÇÃO QUE ABRAÇA A PAREDE sai: o rufo e a pingadeira do muro (e a viga em cima da parede) davam um tracejado de cada lado da parede cortada, a 2 cm dela.
     No papel são duas linhas grudadas na de corte, e quem lê acha que o muro é duplo. Só sai o trecho que corre INTEIRO a menos de `tol` de uma face cortada. */
  function semProjecaoColada(vista, tol) {
    tol = tol || 0.07;
    var faces = [];
    vista.caminhos.forEach(function (c) {
      if (c.cam !== "ARQ-PAREDE") return;
      c.partes.forEach(function (q) { var N = q.p.length, i; for (i = 0; i + 1 < N + (q.f ? 1 : 0); i++) { var a = q.p[i], b = q.p[(i + 1) % N]; if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) > 0.02) faces.push([a, b]); } });
    });
    if (!faces.length) return vista;
    function perto(p) {
      for (var i = 0; i < faces.length; i++) {
        var a = faces[i][0], b = faces[i][1];
        if (p[0] < Math.min(a[0], b[0]) - tol || p[0] > Math.max(a[0], b[0]) + tol || p[1] < Math.min(a[1], b[1]) - tol || p[1] > Math.max(a[1], b[1]) + tol) continue;
        var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L2)), ex = p[0] - a[0] - t * dx, ey = p[1] - a[1] - t * dy;
        if (ex * ex + ey * ey <= tol * tol) return true;
      }
      return false;
    }
    var out = [];
    vista.caminhos.forEach(function (c) {
      if (c.cam !== "ARQ-PROJECAO" || c.fill) { out.push(c); return; }
      var P = [];
      c.partes.forEach(function (q) {
        /* trecho a trecho: a linha da laje acompanha a parede num pedaço e no outro mostra o balanço, e o balanço é o que interessa */
        var N = q.p.length, at = null, i, k;
        for (i = 0; i + 1 < N + (q.f ? 1 : 0); i++) {
          var a = q.p[i], b = q.p[(i + 1) % N], L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), m = Math.max(1, Math.ceil(L / 0.15)), ant = a, colAnt = perto(a);
          for (k = 1; k <= m; k++) {
            var p = [a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m], col = perto(p);
            if (col && colAnt) at = null;
            else if (at) { if (k > 1) at.p[at.p.length - 1] = p; else at.p.push(p); }
            else { at = { p: [ant, p], f: false }; P.push(at); }
            ant = p; colAnt = col;
          }
        }
      });
      P = P.filter(function (q) { var b = caixaParte(q); return b[2] - b[0] + b[3] - b[1] > 0.12; });
      if (P.length) out.push({ cam: c.cam, cat: c.cat, corte: c.corte, mm: c.mm, cor: c.cor, fill: null, traco: c.traco, partes: P });
    });
    return leva(vista, { caminhos: out, caixa: vista.caixa, descartados: vista.descartados });
  }

  /* ------------------------------------------------------------ A VISTA NO PAPEL */
  /* o = { apoio: true } → a planta de fundo do forro e da paginação: mesma casa, traço mais leve, para o assunto da folha ficar na frente */
  /* A FOLHAGEM REPETIDA: a cerca viva vista de frente são dezenas de milhares de folhas uma atrás da outra, todas no mesmo lugar do papel. A folha de fachadas ficava com 50 mil
     traços (DXF de 20 MB, lento de abrir em qualquer programa) para mostrar uma mancha. Aqui o traço só entra quando pinta papel que ainda estava branco: do mais comprido para o
     mais curto, pelo menos um terço dele em casas de 0,2 mm sem tinta. `T` é a memória de UM desenho */
  var CASA_TINTA = 0.2;
  function pintaAlgo(T, u) {
    var i, j, a = null, novas = [], tot = 0;
    for (i = 0; i < u.length; i++) {
      var z = u[i].split(" "), b = [+z[0], +z[1]];
      if (a) { var L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), q = Math.max(1, Math.ceil(L / CASA_TINTA)); for (j = 0; j <= q; j++) { var c = Math.round((a[0] + (b[0] - a[0]) * j / q) / CASA_TINTA) + "," + Math.round((a[1] + (b[1] - a[1]) * j / q) / CASA_TINTA); tot++; if (!T[c]) novas.push(c); } }
      a = b;
    }
    if (!tot || novas.length / tot < 0.34) return false;
    novas.forEach(function (c2) { T[c2] = 1; }); return true;
  }
  /* NA FACHADA a "peça genérica" pode ser da casa (moldura da sacada, brise, ripado, guarda-corpo) ou do jardim (palmeira, cerca viva), e o modelo não diz qual. Quem separa é a forma:
     reta deitada de 0,80 m ou em pé de 1,30 m para cima é construção; folha é curta e torta, e o caule da cerca viva tem menos de 1 m. Com tudo na tinta do jardim o volume da frente da casa sumia; com tudo na da casa, a cerca viva gritava */
  function separarCasa(caminhos) {
    var out = [];
    caminhos.forEach(function (c) {
      if (!/GenericModel|Railing/i.test(c.cat) || c.corte || !c.cor || c.fill) { out.push(c); return; }
      var casa = [], resto = [];
      c.partes.forEach(function (pt) {
        var m = 0, i, N = pt.p.length;
        for (i = 0; i < N - 1; i++) { var dx = Math.abs(pt.p[i + 1][0] - pt.p[i][0]), dy = Math.abs(pt.p[i + 1][1] - pt.p[i][1]); if (dy < 0.005) m = Math.max(m, dx / 0.8); else if (dx < 0.005) m = Math.max(m, dy / 1.3); }
        (m >= 1 ? casa : resto).push(pt);
      });
      function copia(P, extra) { var q = {}, k; for (k in c) if (Object.prototype.hasOwnProperty.call(c, k)) q[k] = c[k]; q.partes = P; q.daCasa = extra; return q; }
      if (resto.length) out.push(copia(resto, false)); if (casa.length) out.push(copia(casa, true));
    });
    return out;
  }
  function comprimento(u) { var s = 0, a = null; u.forEach(function (t) { var z = t.split(" "), b = [+z[0], +z[1]]; if (a) s += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); a = b; }); return s; }
  /* O CHÃO PONTILHADO do modelo de vista pronto: pontos de 0,26 mm a cada 1,3 mm dentro da mancha, num traço só (o CAD e o PDF recebem linha, não trama) */
  function pontilhado(L, cor) {
    var s = "", passo = 1.3;
    L.forEach(function (pol) {
      var y0 = Infinity, y1 = -Infinity, y, j = 0; pol.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      for (y = y0 + 0.5; y < y1; y += passo, j++) {
        var xs = [], i, x; for (i = 0; i < pol.length; i++) { var a = pol[i], b = pol[(i + 1) % pol.length]; if ((a[1] > y) !== (b[1] > y)) xs.push(a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); }
        xs.sort(function (p, q) { return p - q; });
        for (i = 0; i + 1 < xs.length; i += 2) for (x = Math.ceil((xs[i] + 0.2) / passo) * passo + (j % 2 ? 0.65 : 0); x < xs[i + 1] - 0.2; x += passo) s += "M" + n3(x) + " " + n3(y) + "L" + n3(x + 0.02) + " " + n3(y);   /* ⚠ só M e L: é o que o arranjo das folhas sabe mudar de lugar */
      }
    });
    return s ? '<path d="' + s + '" fill="none" stroke="' + cor + '" stroke-width="0.26" stroke-linecap="round" data-cam="ARQ-TERRENO" data-vs="1"/>' : "";
  }
  /* a foto pintada por baixo das linhas (js/bimvisualfundo.js), só do pedaço que a folha mostra */
  function porFundo(D, vista, P) {
    if (!vista.fundo) return; var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, w = vista.janela;
    vista.caminhos.forEach(function (c) { c.partes.forEach(function (q) { var b = caixaParte(q); x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); }); });
    if (w) { x0 = Math.max(x0, w[0]); y0 = Math.max(y0, w[1]); x1 = Math.min(x1, w[2]); y1 = Math.min(y1, w[3]); }
    if (!(x1 - x0 > 0.05 && y1 - y0 > 0.05)) return;
    var f = vista.fundo({ x0: x0, y0: y0, x1: x1, y1: y1 }); if (!f) return;
    var a = P(f.x, f.y), b = P(f.x + f.w, f.y + f.h);
    D.add('<image' + (f.chave ? ' data-im="' + f.chave + '"' : "") + ' x="' + n3(Math.min(a[0], b[0])) + '" y="' + n3(Math.min(a[1], b[1])) + '" width="' + n3(Math.abs(b[0] - a[0])) + '" height="' + n3(Math.abs(b[1] - a[1])) + '" preserveAspectRatio="none" href="' + f.url + '"/>');
  }
  function desenhar(D, vista, P, k, o) {
    if (!vista) return 0;
    o = o || {}; var tinta = {}, VV = o.humanizada ? null : vista.visual;   /* VV = o modelo de vista pronto: as cores e as penas já vieram dele, aqui não se troca nenhuma */
    if (VV && !o.apoio) porFundo(D, vista, P);
    var q = 0, oc = o.livre === false ? null : (global.ArqDesenho || (typeof require === "function" ? require("./arqdesenho.js") : null)); oc = oc && oc.ocupar;
    (o.fachada && !VV ? separarCasa(vista.caminhos) : vista.caminhos).forEach(function (c) {
      var mm = c.mm, cor = c.cor, fill = c.fill;
      /* fachada: o contorno da construção na frente, o caixilho no meio e a planta do jardim atrás — sem isso as três têm a mesma força e a vista fica chapada */
      var solto = c.cam === "ARQ-MOVEL" || c.cam === "ARQ-LOUCA";
      if (c.daCasa) { solto = false; if (cor) cor = "#50565c"; }
      if (VV) {
        if (c.cam === "ARQ-PROJECAO" && cor) cor = VV.meio;   /* a projeção vem com a cor na classe, e a classe não atravessa: em papel escuro ela sumia */
        if (o.apoio) { mm = Math.min(mm, c.corte ? 0.25 : 0.1); cor = cor ? VV.meio : null; if (fill || c.solo) fill = c.corte && !c.solo ? VV.papel : null; if (!cor && !fill) return; }
      } else {
      if (o.fachada) mm = solto ? 0.07 : (/Walls|Roofs|Framing|Columns/i.test(c.cat) ? (k > 10.5 ? 0.25 : 0.18) : (c.cam === "ARQ-VAO" ? 0.15 : 0.13));
      if (o.fachada && solto && cor) cor = "#9aa1a8";
      /* corte: o mobiliário e a palmeira do fundo atrás do que foi cortado */
      if (o.fundo && solto && !c.corte) { mm = 0.09; if (cor) cor = "#80868d"; }
      /* de cima: a construção manda, o jardim acompanha */
      if (o.deCima) { mm = solto ? 0.09 : (/Walls|Roofs|Framing|Columns/i.test(c.cat) ? 0.25 : 0.13); if (solto && cor) cor = "#8d949b"; }
      /* sobre a planta colorida: só o traço, fino, porque a cor já está embaixo; a planta do jardim já tem a copa pintada */
      if (o.humanizada) { fill = null; mm = 0.1; if (!cor) return; cor = c.cam === "ARQ-VAO" ? "#2b2b2b" : "#4d5157"; }
      if (o.apoio) { mm = Math.min(mm, c.corte ? 0.25 : 0.13); if (cor) cor = c.corte ? "#4a4f55" : "#8d949b"; if (fill && !/^#f+$/i.test(fill)) fill = "#e9e9e9"; }
      }
      var at = ' fill="' + (fill || "none") + '"' + (fill && c.partes.length > 1 ? ' fill-rule="evenodd"' : "") +
        (cor ? ' stroke="' + cor + '" stroke-width="' + n3(mm) + '" stroke-linejoin="miter" stroke-miterlimit="4"' + (c.traco ? ' stroke-dasharray="' + n3(Math.max(1, Math.min(3, c.traco[0] * k))) + " " + n3(Math.max(0.7, Math.min(2, c.traco[1] * k))) + '"' : "") : ' stroke="none"') + ' data-cam="' + c.cam + '"' + (VV ? ' data-vs="1"' : "");
      var L = [];
      c.partes.forEach(function (pt) {
        /* no papel, ponto a menos de 0,02 mm do anterior não se vê: a peça curva do catálogo tem centenas deles */
        var u = [], ult = null, i, N = pt.p.length, tol = solto && (o.fachada || o.fundo) ? 0.12 : 0.02;   /* a folhagem vista de frente tem milhares de traços: 0,12 mm é menos que a pena */
        if (tol > 0.1) { var eb = caixaParte(pt); if ((eb[2] - eb[0]) * k < 0.3 && (eb[3] - eb[1]) * k < 0.3) return; }
        for (i = 0; i < N; i++) { var z = P(pt.p[i][0], pt.p[i][1]); if (ult && i < N - 1 && Math.abs(z[0] - ult[0]) < tol && Math.abs(z[1] - ult[1]) < tol) continue; u.push(n3(z[0]) + " " + n3(z[1])); ult = z; }
        if (u.length > 1 && !(u.length === 2 && u[0] === u[1])) L.push({ u: u, f: pt.f });
      });
      if (solto && (o.fachada || o.fundo) && !fill && !c.corte && L.length > 1) {
        L.forEach(function (s) { s.L = comprimento(s.u); }); L.sort(function (a, b) { return b.L - a.L; });
        L = L.filter(function (s) { return pintaAlgo(tinta, s.u); });
      }
      if (!L.length) return;
      if (c.pontos) { if (!o.apoio) D.add(pontilhado(L.map(function (s) { return s.u.map(function (z) { z = z.split(" "); return [+z[0], +z[1]]; }); }), VV ? VV.chao.cor : "#8a8a8a")); return; }
      /* o que o texto da folha tem de desviar: tudo, menos a junta do piso (régua do deck, placa do calçamento), que o texto cobre sem prejuízo */
      if (oc && !c.solo && !/Floors|Topography|Site/i.test(c.cat)) L.forEach(function (s) {
        var a = null, i2, N2 = s.u.length;
        for (i2 = 0; i2 < N2 + (s.f ? 1 : 0); i2++) { var z2 = s.u[i2 % N2].split(" "), b2 = [+z2[0], +z2[1]]; if (a) oc(D, a[0], a[1], b2[0], b2[1]); a = b2; }
      });
      if (L.length === 1) D.add("<" + (L[0].f ? "polygon" : "polyline") + ' points="' + L[0].u.map(function (s) { return s.replace(" ", ","); }).join(" ") + '"' + at + "/>");
      else D.add('<path d="' + L.map(function (s) { return "M" + s.u.join("L") + (s.f ? "Z" : ""); }).join("") + '"' + at + "/>");
      q++;
    });
    return q;
  }

  /* ------------------------------------------------------------ O PROVEDOR (navegador: lê o modelo aberto) */
  var ID = "d2v-arq-vista-prancha", TUBO = /^IFC(PIPE|DUCT|CABLE|VALVE|FLOWFITTING|FLOWSEGMENT|FLOWCONTROLLER)/i;
  /* `visual` = { id, cotas } do projeto (js/bimmodelovista.js visualDe) ou nada; `guardar(url, pxW, pxH)` = quem gera a folha guarda a foto e devolve a chave dela (o PDF busca por ela) */
  function provedor(visual) {
    var P2 = global.Bim2D, D2 = global.Desenho2D, V3 = global.BIM, M = global.BimModeloVista, F = global.BimFolhaUI;
    if (!P2 || !D2 || !D2.svg || !V3 || !V3.vista2d || !M || !M.ativo || !M.ativo() || !F || !F.semTuboDados) return null;
    var brutos = {}, prontos = {}, fotos = {}, BVi = global.BimVisual, idV = visual && BVi && BVi.existe(visual.id) ? visual.id : null, prov;
    /* a vista de trabalho: uma vista de arquitetura LIMPA, com a faixa pedida, que existe só durante a extração.
       ⚠ não usa as vistas da pessoa: a planta que ela recortou, girou de disciplina ou escondeu peça sairia recortada na prancha, calada. */
    function extrair(q) {
      var ch = JSON.stringify([q.tipo, q.y, q.corte, q.abaixo, q.semAcima, q.ax, q.az, q.bx, q.bz, q.prof, q.elevacao, q.ocultar ? Object.keys(q.ocultar) : null]);
      if (brutos[ch]) return brutos[ch];
      var E = M.estado(), tipo = q.tipo === "planta" ? "planta" : (q.elevacao ? "elevacao" : "corte"), antes = E.vistas[ID], r = null;
      var v = M.normVista ? M.normVista(M.vistaPadrao(tipo)) : M.vistaPadrao(tipo); v.id = ID; v.disciplina = "arquitetura"; v.discExp = true; v.nivelDetalhe = "medio"; v.escala = q.den || 50;
      E.vistas[ID] = v;
      try {
        var ext = M.defExtracao(ID), def, yc = q.y + q.corte;
        if (q.tipo === "planta") {
          def = { tipo: "planta", yCorte: yc, yFundo: q.y - (q.abaixo > 0 ? q.abaixo : 0.05) };
          if (!q.semAcima) { var dF = { id: ID, tipo: "planta", nome: "", nivel: { id: "", nome: "", y: q.y }, altura: q.corte, abaixo: 0.05 }; def.acimaTopo = P2.acimaTopo(dF, yc); def.acimaTopoCob = P2.acimaTopoCob(dF, yc); }
        } else def = { tipo: "corte", ax: q.ax, az: q.az, bx: q.bx, bz: q.bz, inv: false, prof: q.prof > 0 ? q.prof : null, elevacao: !!q.elevacao };
        Object.keys(ext).forEach(function (k) { def[k] = ext[k]; });
        def.disciplina = "arquitetura";
        /* ⚠ tubo e eletroduto não aparecem na folha de arquitetura: a foto sombreada de cada conexão (js/biminstsombra.js) levava de 6 a 26 s por vista para ser jogada fora */
        def.nivelInst = "baixo"; def.instSombra = false;
        /* ⚠ o tubo não basta não ser DESENHADO: ele continuava tapando o que está atrás, e o ripado da torre da caixa d'água saía com falhas brancas no lugar do barrilete.
           q.ocultar = { id: 1 }: o que quem chama não quer ver (a planta do 1º pavimento, a palmeira do quintal) */
        var oc0 = def.p6Ocultar, fora = q.ocultar || {};
        def.p6Ocultar = function (ud) { ud = ud || {}; return TUBO.test(txt(ud.tipo)) || (ud.expressID != null && !!fora[txt(ud.expressID).replace(/^CAPA-/, "")]) || (typeof oc0 === "function" ? oc0(ud) : false); };
        var b = V3.vista2d(def);
        if (b && b.ok) { r = M.posExtracao(ID, b, null); r = { b: r, p6: M.extraSvg(ID, r, { titulo: "" }).p6, oculta: def.p6Ocultar }; }
      } finally { if (antes) E.vistas[ID] = antes; else delete E.vistas[ID]; }
      return (brutos[ch] = r);
    }
    function vista(q) {
      var ch = JSON.stringify([q.tipo, q.y, q.corte, q.abaixo, q.semAcima, q.ax, q.az, q.bx, q.bz, q.prof, q.elevacao, q.den, q.ocultar ? Object.keys(q.ocultar) : null]);
      if (!prontos[ch]) {
        var x = extrair(q); if (!x || !x.b) return null;
        var b = x.b, an = F.semTuboDados({ tipo: b.tipo, cortes: b.cortes, linhas: b.linhas, linhasK: b.linhasK, linhasIfc: b.linhasIfc, portas: b.portas, acima: b.acima, chao: b.chao }, true);
        var ex = { titulo: "", porCategoria: true, p6: F._semFita ? F._semFita(x.p6, ID, true) : x.p6 }; an.p6Estilos = ex.p6 && ex.p6.estilos;
        var est = { escala: q.den || 50, cotas: false, niveis: false, titulo: false, marcasCorte: false, identAmbiente: false, parede: "cinza", grafico: 1 };
        if (idV) { est.visual = idV; est.visualTipo = q.tipo === "planta" ? "planta" : q.elevacao ? "elevacao" : "corte"; est.visualCotas = false; }
        var s = D2.svg(an, est, ex);
        prontos[ch] = achatar(s && s.svg);
        if (idV) { prontos[ch].visual = BVi.ler(idV, est.visualTipo); if (prontos[ch].visual.fundo) prontos[ch].fundo = fotografa(x, prontos[ch].visual, q, ch); }
      }
      var p = prontos[ch]; if (!p.caminhos.length) return null;
      if (!q.so) return p;
      return leva(p, { caminhos: p.caminhos.filter(function (c) { return q.so.test(c.cat); }), caixa: p.caixa, descartados: p.descartados });
    }
    /* A FOTO PINTADA da vista, na resolução do papel. Tirada só quando a vista vai para a folha, uma vez por janela. ⚠ some na foto a mesma peça que some no desenho (o tubo, o que a planta pediu para não ver) */
    function fotografa(x, V, q, ch) {
      return function (jan) {
        var b = x.b, c2 = ch + JSON.stringify(jan), op, r; if (fotos[c2] !== undefined) return fotos[c2]; fotos[c2] = null; if (!b.quadro || !V3.fundoVista) return null;
        op = { jpeg: true, escala: q.den || 50, papel: V.papel, oculta: function (ud) { return !!(x.oculta && x.oculta(ud)); } };
        if (b.chao && b.chao.segs && b.chao.segs.length) op.chaoY = b.quadro.O[1] - Math.max.apply(null, b.chao.segs.map(function (s) { return Math.max(s[1], s[3]); }));
        else if (q.elevacao && P2._chaoFachada && P2._chaoFachada() != null) op.chaoY = P2._chaoFachada();
        op.aguaCortada = !!(b.chao && b.chao.segs && b.chao.segs.some(function (s) { return s[4]; }));
        try { r = V3.fundoVista(b.quadro, jan, V.fundo, op); } catch (eF) { r = null; }
        if (r && r.ok) { r.chave = prov.guardar ? prov.guardar(r.url, r.px[0], r.px[1]) : null; fotos[c2] = r; }
        return fotos[c2];
      };
    }
    prov = {
      visual: idV ? { id: idV, cotas: visual.cotas } : null,
      semModelo: function () { return idV ? provedor(null) : prov; },   /* a mesma casa no desenho de sempre: é nela que o jogo escolhe o papel */
      planta: function (q) { return vista({ tipo: "planta", y: +q.y || 0, corte: q.corte > 0 ? q.corte : 1.2, abaixo: q.abaixo, semAcima: !!q.semAcima, den: q.den, so: q.so, ocultar: q.ocultar }); },
      corte: function (q) { return vista({ tipo: "corte", ax: q.ax, az: q.az, bx: q.bx, bz: q.bz, prof: q.prof, elevacao: !!q.elevacao, den: q.den, so: q.so }); }
    };
    return prov;
  }

  var ArqVista = { provedor: provedor, achatar: achatar, partes: partes, recortar: recortar, filtrar: filtrar, caixaParte: caixaParte, semProjecaoColada: semProjecaoColada, desenhar: desenhar, camada: camada };
  global.ArqVista = ArqVista;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqVista;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
