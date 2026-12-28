/* =====================================================================
 * elepranchasdet.js: as folhas de DETALHE da elétrica (28/12/2026). ES5. Global: ElePranchasDet.
 *   C) DETALHES DE MONTAGEM: a peça REAL do modelo (malha da família em projeção, js/hidpecareal.js), só o que o projeto usa,
 *      com a altura de montagem lida do modelo;
 *   D) PERFIL LONGITUDINAL da linha elétrica enterrada (ficha do js/eleenterrada.js), planta do caminho e quadros;
 *   E) DETALHE DA VALA em corte e a sequência de execução.
 * Sem linha enterrada no modelo (nem riscada) não sai folha D nem E. Nada aqui altera o modelo.
 *
 * ⚠ COTA DE VALA SEMPRE COM VALOR E FONTE: obra é lugar de executar, não de decidir. A NBR 5410 não dá berço nem largura de vala: os dois
 *   saem como CRITÉRIO RA (0,05 m e 0,40 m), escritos assim na folha, nunca atribuídos a norma ou fabricante.
 *   Fontes: NBR 5410:2004 6.2.11.6 (cópia de consulta NÃO licenciada); Kanaflex, Manual Técnico KanaLex, 15ª ed. (11/2013),
 *   itens 3.16, 4.1, 4.2 e 4.4; CEMIG ND-5.1 (03/2026), Desenho 49 nota 1 e 5.1.5.1.9 a .12 (ramal da concessionária).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EN() { return dep("EleEnterrada", "./eleenterrada.js"); }
  function PV() { return dep("HidPecaReal", "./hidpecareal.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function br(v, d) { return Number(v).toFixed(d == null ? 2 : d).replace(".", ","); }
  function n3(v) { return Math.round(v * 1000) / 1000; }
  function objs(o) { if (Array.isArray(o)) return o; var out = [], k; for (k in o || {}) out.push(o[k]); return out; }
  var VERM = "#c00000", TXT = "#111111", CINZA = "#5b6470", PRETO = "#000000";
  var COR = { solo: "#ece5d8", soloTraco: "#9b8f7a", reaterro: "#f6f1e6", areia: "#f4e7b8", areiaPonto: "#a58d3d", concreto: "#d9dbde", concretoTraco: "#6d7278", duto: "#2b2b2b", fita: "#d8a800", parede: "#e3e3e3", tubo: "#2f7fb5", tuboCor: "#d3e8f6" };
  var ESC_PERFIL = [20, 25, 40, 50, 75, 100, 125, 150, 200, 250], ESC_PLANTA = [25, 40, 50, 75, 100, 125, 150, 200, 250, 500];
  var H = 2.5, HT = 3.6;

  /* ------------------------------------------------------------- traço e texto (os traços entram no mapa de ocupação do Desenho) */
  function ln(D, x1, y1, x2, y2, mm, cor, dash, mudo) { if (!mudo) D.traco([[x1, y1], [x2, y2]]); D.add('<line x1="' + n3(x1) + '" y1="' + n3(y1) + '" x2="' + n3(x2) + '" y2="' + n3(y2) + '" stroke="' + (cor || PRETO) + '" stroke-width="' + n3(mm || 0.18) + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : "") + ' data-cam="ELE-SIMBOLO"/>'); }
  function poli(D, P, fill, stroke, mm, mudo) { if (!mudo && stroke) D.traco(P, true); D.add('<polygon points="' + P.map(function (p) { return n3(p[0]) + "," + n3(p[1]); }).join(" ") + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + n3(mm || 0.18) + '" stroke-linejoin="round"' : ' stroke="none"') + ' data-cam="ELE-SIMBOLO"/>'); }
  function ret(x, y, w, h) { return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; }
  function T(D, x, y, s, h, o) { o = o || {}; h = Math.max(2.0, h || H); o.attr = (o.attr || "") + ' data-cam="' + (o.cor === VERM ? "ELE-PEND" : "ELE-TEXTO") + '"'; return D.texto(x, y, s, h, o); }
  function larg(s, h) { var A = AP(); return A ? A.largTexto(s, Math.max(2.0, h || H)) : txt(s).length * (h || H) * 0.55; }
  function quebra(s, h, w) { var p = txt(s).split(/\s+/), L = [], a = ""; p.forEach(function (q) { var t = a ? a + " " + q : q; if (a && larg(t, h) > w) { L.push(a); a = q; } else a = t; }); if (a) L.push(a); return L; }
  function para(D, x, y, w, s, h, o) { quebra(s, h, w).forEach(function (l, i) { T(D, x, y + h + i * h * 1.45, l, h, i ? { cor: o && o.cor } : { cor: o && o.cor, peso: o && o.peso }); }); return y + quebra(s, h, w).length * h * 1.45; }
  function tituloVista(D, x, y, s, esc) { T(D, x, y + HT, s, HT, { peso: 0.2 }); var w = larg(s, HT); ln(D, x, y + HT + 1.4, x + w, y + HT + 1.4, 0.45); if (esc) T(D, x, y + HT + 5.2, esc, H, { cor: CINZA }); return y + HT + 6; }
  /* cota: linha 0,13 e traço oblíquo 2,1 × 0,25 */
  function tique(D, x, y) { ln(D, x - 0.74, y + 0.74, x + 0.74, y - 0.74, 0.25, PRETO, null, true); }
  function cotaH(D, x1, x2, y, s, deY, cor) {
    ln(D, x1 - 1, y, x2 + 1, y, 0.13, PRETO);
    [x1, x2].forEach(function (x) { tique(D, x, y); if (fin(deY)) ln(D, x, deY + (y > deY ? 1 : -1), x, y + (y > deY ? 1.2 : -1.2), 0.13, PRETO, null, true); });
    var w = larg(s, H); if (w + 1 <= x2 - x1) T(D, (x1 + x2) / 2, y - 0.8, s, H, { al: "C", cor: cor }); else T(D, x2 + 1.6, y - 0.8, s, H, { cor: cor });
  }
  function cotaV(D, y1, y2, x, s, deX, cor) {
    ln(D, x, y1 - 1, x, y2 + 1, 0.13, PRETO);
    [y1, y2].forEach(function (y) { tique(D, x, y); if (fin(deX)) ln(D, deX + (x > deX ? 1 : -1), y, x + (x > deX ? 1.2 : -1.2), y, 0.13, PRETO, null, true); });
    var w = larg(s, H); if (w + 1 <= Math.abs(y2 - y1)) T(D, x - 0.8, (y1 + y2) / 2, s, H, { al: "C", rot: -90, cor: cor }); else T(D, x - 1.6, (y1 + y2) / 2 + 0.8, s, H, { al: "D", cor: cor });
  }
  /* RÓTULO que procura lugar livre em volta do ponto, com chamada fina: nenhum texto sobre texto nem sobre traço */
  function rotulo(D, area, ax, ay, linhas, o) {
    o = o || {}; var h = o.h || H, ls = linhas.map(function (l) { return typeof l === "string" ? { t: l } : l; }), w = Math.max.apply(null, ls.map(function (l) { return larg(l.t, h); })), a = ls.length * h * 1.4;
    var angs = o.angs || [-90, -60, -120, -30, -150, 0, 180, 45, 135, 90], r, i, q = null;
    for (r = o.rMin || 3; r <= (o.rMax || 60) && !q; r += 2) for (i = 0; i < angs.length && !q; i++) {
      var an = angs[i] * Math.PI / 180, px = ax + Math.cos(an) * r, py = ay + Math.sin(an) * r, cs = Math.cos(an), x0 = cs > 0.3 ? px + 0.8 : cs < -0.3 ? px - 0.8 - w : px - w / 2, y0 = Math.sin(an) < -0.3 ? py - a : Math.sin(an) > 0.3 ? py : py - a / 2;
      if (x0 < area[0] || x0 + w > area[2] || y0 < area[1] || y0 + a > area[3]) continue;
      if (!D.livreQ(ret(x0 - 0.4, y0 - 0.3, w + 0.8, a + 0.6), 0.3)) continue;
      q = { x: x0, y: y0, px: px, py: py, w: w, a: a };
    }
    if (!q) return false;
    var lx = Math.max(q.x, Math.min(ax, q.x + q.w)), ly = ay < q.y ? q.y - 0.2 : ay > q.y + q.a ? q.y + q.a + 0.2 : q.y + q.a / 2;
    if (Math.sqrt((lx - ax) * (lx - ax) + (ly - ay) * (ly - ay)) > 2.2) { ln(D, ax, ay, lx, ly, 0.13, o.cor || PRETO); D.ponto(ax, ay, 0.45, o.cor || PRETO); }
    ls.forEach(function (l, k) { T(D, q.x, q.y + h * 0.95 + k * h * 1.4, l.t, h, { cor: l.cor || o.cor }); });
    return true;
  }
  /* quadro simples; linhas vermelhas pela função verm(i). Devolve o y de baixo */
  function tabela(D, x, y, w, titulo, cab, linhas, verm) {
    var h = H, lh = h * 2.05, pedida = cab.map(function (c, i) { return linhas.reduce(function (m, l) { return Math.max(m, larg(txt(l[i]), h)); }, larg(c, h)) + 2.6; }), so = pedida.reduce(function (a, b) { return a + b; }, 0), xs = [x];
    var f = so > w ? w / so : 1; pedida.forEach(function (v) { xs.push(xs[xs.length - 1] + v * f + (so > w ? 0 : (w - so) / cab.length)); });
    if (titulo) { T(D, x, y + h * 1.25, titulo, h * 1.15, { peso: 0.2 }); y += h * 1.9; }
    poli(D, ret(x, y, w, lh), "#eef1f4", null, 0, true);
    var n = linhas.length + 1, i, j; for (j = 0; j <= n; j++) ln(D, x, y + j * lh, x + w, y + j * lh, 0.13, "#8a9097");
    for (i = 0; i < xs.length; i++) ln(D, xs[i], y, xs[i], y + n * lh, 0.13, "#8a9097");
    [cab].concat(linhas).forEach(function (l, k) {
      var cor = k && verm && verm(k - 1) ? VERM : undefined;
      l.forEach(function (t, c) { var s = txt(t), lim = xs[c + 1] - xs[c] - 1.2; while (s.length > 2 && larg(s, h) > lim) s = s.slice(0, -2).replace(/[ ,.+]*$/, "") + "…"; T(D, (xs[c] + xs[c + 1]) / 2, y + (k + 0.68) * lh, s, h, { al: "C", cor: cor }); });
    });
    return y + n * lh;
  }

  /* ================================================================ C) DETALHES DE MONTAGEM */
  var PECA_FAM = { caixa_4x2: "ele-caixa-4x2", caixa_4x4: "ele-caixa-4x4", caixa_octogonal: "ele-caixa-octogonal" };
  function cotaPav(A, y) { var m = 0, achou = false; arr(A && A.leitura && A.leitura.pavimentos).forEach(function (p) { if (fin(p.cota) && p.cota <= y + 0.05 && (!achou || p.cota > m)) { m = p.cota; achou = true; } }); return m; }
  function peDireito(A) { var a = arr(A && A.leitura && A.leitura.ambientes)[0]; return a && fin(a.pe) ? a.pe : null; }
  /* TODAS as formas da família viram malha, com a convenção do 3D (js/bim.js): caixa e cilindro com y na base. ⚠ O daFamilia do
     HidPecaReal só lê malha pronta: a tomada, o interruptor e a luminária são paramétricos (caixa, cilindro, extrusão) e sumiam da folha */
  function orelhas(c) {
    var id = c.map(function (q, i) { return i; }), a = 0, i, tri = [], g = 0;
    for (i = 0; i < c.length; i++) { var p = c[i], q = c[(i + 1) % c.length]; a += p[0] * q[1] - q[0] * p[1]; }
    if (a < 0) id.reverse();
    function area(p0, p1, p2) { return (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p2[0] - p0[0]) * (p1[1] - p0[1]); }
    while (id.length > 3 && g++ < 600) {
      var achou = false;
      for (i = 0; i < id.length && !achou; i++) {
        var i0 = id[(i + id.length - 1) % id.length], i1 = id[i], i2 = id[(i + 1) % id.length];
        if (area(c[i0], c[i1], c[i2]) <= 1e-12) continue;
        var dentroOutro = id.some(function (k) { return k !== i0 && k !== i1 && k !== i2 && area(c[i0], c[i1], c[k]) > 1e-12 && area(c[i1], c[i2], c[k]) > 1e-12 && area(c[i2], c[i0], c[k]) > 1e-12; });   // eslint-disable-line no-loop-func
        if (!dentroOutro) { tri.push([i0, i1, i2]); id.splice(i, 1); achou = true; }
      }
      if (!achou) id.splice(0, 1);
    }
    if (id.length === 3) tri.push([id[0], id[1], id[2]]);
    return tri;
  }
  function extrudado(pts, alt, ponto, extra) {
    var n = pts.length, pos = [], idx = [], i; for (i = 0; i < n; i++) pos.push.apply(pos, ponto(pts[i], 0)); for (i = 0; i < n; i++) pos.push.apply(pos, ponto(pts[i], alt));
    orelhas(pts).forEach(function (t) { idx.push(t[0], t[2], t[1], n + t[0], n + t[1], n + t[2]); });
    for (i = 0; i < n; i++) { var j = (i + 1) % n; idx.push(i, j, n + j, i, n + j, n + i); }
    var m = { pos: pos, idx: idx }; for (var k in extra) m[k] = extra[k]; return m;
  }
  /* a cor do MATERIAL que a família declara: a do catálogo elétrico (EleFamilias), a da biblioteca e, para os nomes genéricos, a mesma do 3D */
  var COR_MAT = { "plástico": "#dfe1e3", "plástico branco": "#efefeb", "plástico preto": "#232427", "plástico cinza din": "#d8d8d8", "metal": "#8a8f96", "metal branco": "#e9e9e6", "metal preto": "#1f2023", "metal cromado": "#cfd3d8",
    "aço galvanizado": "#aab0b4", "aço galvanizado estampado": "#b9bec4", "alumínio": "#c9ced6", "alumínio branco": "#f2f2ef", "cinza escuro": "#5a5f66", "borracha": "#1a1a1a", "borracha preta": "#1a1a1a", "acrílico": "#e4eef2", "acrílico translúcido": "#e4eef2",
    "latão borne": "#d6b044", "cobre": "#b87333", "isolação azul": "#1f5fb4", "isolação verde-amarela": "#4fa02a", "pvc amarelo caixa": "#f2c500", "manípulo preto": "#141414" };
  function corMaterial(nome) {
    var n = txt(nome).toLowerCase(), E = global.EleFamilias && global.EleFamilias.MATERIAIS_COR, Mo = global.FamiliasMob && global.FamiliasMob.CORES;
    return COR_MAT[n] || (E && E[n]) || (Mo && Mo[n]) || "#c8ccd1";
  }
  function malhas(av) {
    var out = [];
    arr(av && av.solidos).forEach(function (s, ns) {
      if (/^gravação/.test(txt(s.material))) return;
      var x = +s.x || 0, y = +s.y || 0, z = +s.z || 0, c = Math.cos((+s.rot || 0) * Math.PI / 180), sn = Math.sin((+s.rot || 0) * Math.PI / 180), extra = { id: (s.id || "s") + "-" + ns, material: s.material, cor: s.cor || corMaterial(s.material) };
      function gira(qx, qy, qz) { return [x + qx * c + qz * sn, y + qy, z - qx * sn + qz * c]; }
      if (s.forma === "malha" && s.v && s.f) { var pos = s.v.slice(); for (var i = 0; i < pos.length; i += 3) { pos[i] += x; pos[i + 1] += y; pos[i + 2] += z; } extra.pos = pos; extra.idx = s.f; var PR = PV(); if (s.lod && PR && PR.separaChapas) out.push.apply(out, PR.separaChapas(extra, s.esc)); else out.push(extra); }   /* peça feita da foto: a gravação sai do corpo (js/hidpecareal.js) */
      else if (s.forma === "caixa") out.push(extrudado([[-s.dx / 2, -s.dz / 2], [s.dx / 2, -s.dz / 2], [s.dx / 2, s.dz / 2], [-s.dx / 2, s.dz / 2]], s.dy, function (q, h) { return gira(q[0], h, q[1]); }, extra));
      else if (s.forma === "cilindro") {
        var P = [], k; for (k = 0; k < 28; k++) P.push([s.raio * Math.cos(k * Math.PI / 14), s.raio * Math.sin(k * Math.PI / 14)]);
        out.push(extrudado(P, s.altura, function (q, h) { return s.eixo === "x" ? [x + h, y + q[0], z + q[1]] : s.eixo === "z" ? [x + q[0], y + q[1], z + h] : [x + q[0], y + h, z + q[1]]; }, extra));
      } else if (arr(s.contorno).length >= 3) out.push(extrudado(s.contorno, +s.altura || 0.001, function (q, h) { return s.plano === "frente" ? gira(q[0], q[1], h) : gira(q[0], h, q[1]); }, extra));
    });
    return out;
  }
  function limites(M) { var b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; M.forEach(function (m) { for (var i = 0; i < m.pos.length; i += 3) for (var j = 0; j < 3; j++) { b[j] = Math.min(b[j], m.pos[i + j]); b[3 + j] = Math.max(b[3 + j], m.pos[i + j]); } }); return b; }
  function nomeFam(famId, tipoId) {
    var F = global.FamiliasRA, d = F && (F.obter(famId) || F.obter(famId, true)), t = d && arr(d.tipos).filter(function (x) { return x.id === tipoId; })[0];
    return { nome: d ? txt(d.nome) : famId, tipo: t ? txt(t.nome) : "" };
  }
  /* o que o projeto usa: UMA célula por peça (família + tipo + forma); as alturas dela vão numa tabela na própria célula. Antes a mesma
     tomada saía três vezes, uma por altura, e cada célula ficava pequena demais para ler */
  function itensDoProjeto(estado, A, av) {
    var P = PV(), por = {}, lista = [];
    function por_(famId, tipoId, inst, yBase, origem, extra) {
      var m; try { var a = av(famId, tipoId, inst || {}); m = a && malhas(a); } catch (e) { m = null; }
      if (!m || !m.length) return false;
      var b = limites(m), piso = cotaPav(A, yBase + (b[1] + b[4]) / 2), ym = yBase + (b[1] + b[4]) / 2 - piso;
      var nProprio = m.length; if (extra) m = m.concat(extra);
      var kind = /quadro/.test(famId) ? "quadro" : ym < -0.02 ? "solo" : (/octogonal/.test(famId) || (b[4] - b[1]) < Math.min(b[3] - b[0], b[5] - b[2]) * 0.6) && ym > 1.8 ? "teto" : "parede";
      var chave = [famId, txt(tipoId), kind, Math.round((b[3] - b[0]) * 1e4), Math.round((b[4] - b[1]) * 1e4), Math.round((b[5] - b[2]) * 1e4), nProprio].join("|");   /* em 0,1 mm: a mesma caixa em outra altura difere só no último bit da conta */
      var it = por[chave];
      if (!it) { it = por[chave] = { famId: famId, tipoId: tipoId, m: m, b: b, kind: kind, n: 0, nCaixa: 0, origem: origem, alturas: [] }; lista.push(it); }
      else if (extra && !it.nCaixa) { it.m = m; it.b = b; }   /* a célula mostra o conjunto com a caixa, quando alguma peça tem */
      it.n++; if (extra) it.nCaixa++;
      var passo = Math.round(ym * 20), g = it.alturas.filter(function (x) { return x.passo === passo; })[0];
      if (!g) { g = { passo: passo, h: ym, yIni: yBase + b[1] - piso, yFim: yBase + b[4] - piso, n: 0 }; it.alturas.push(g); it.alturas.sort(function (p, q) { return p.passo - q.passo; }); }
      g.n++; return true;
    }
    var pecas = arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (p) { return PECA_FAM[p.peca] && fin(p.y); }), usada = {};
    function caixaDaPeca(p) {
      var alt = fin(p.alturaPiso) ? p.alturaPiso : p.y - cotaPav(A, p.y), oct = p.peca === "caixa_octogonal", fam = PECA_FAM[p.peca], inst = oct ? {} : { Altura_montagem: alt }, m = null;
      try { m = malhas(av(fam, "", inst)); } catch (e) { m = null; }
      return { fam: fam, inst: inst, y: oct ? p.y - 2.63 : p.y - alt, m: m };
    }
    /* HASTE E CAIXA DE INSPEÇÃO NO MESMO PONTO viram um detalhe só (28/12/2026): separadas, a haste de 3 m saía minúscula e o grampo,
       que é o que a obra precisa ver, não aparecia */
    var fams = objs(estado && estado.familias), casada = {};
    fams.forEach(function (h) {
      if (!h || !/^ele-haste/.test(txt(h.famId)) || !fin(h.x) || !fin(h.z)) return;
      var cx = fams.filter(function (c) { return c && /^ele-caixa-aterramento/.test(txt(c.famId)) && !casada[c.id] && Math.abs(c.x - h.x) <= 0.15 && Math.abs(c.z - h.z) <= 0.15; })[0];
      if (!cx) return;
      var chave = ["aterr", txt(h.tipoId), txt(cx.tipoId), JSON.stringify(h.inst || {}), JSON.stringify(cx.inst || {})].join("|"), it = por[chave];
      if (!it) {
        var par = aterramento(av, h, cx); if (!par) return;
        it = por[chave] = { famId: h.famId, tipoId: h.tipoId, m: par.m, b: limites(par.m), kind: "aterr", n: 0, nCaixa: 0, origem: "familia", alturas: [{ h: 0, n: 0 }], aterr: par }; lista.push(it);
      }
      it.n++; it.alturas[0].n++; casada[h.id] = 1; casada[cx.id] = 1;
    });
    fams.forEach(function (f) {
      if (f && casada[f.id]) return;
      if (!f || !/^(ele-quadro|ra-quadro|ra-tomada|ra-interruptor|ra-luminaria|ele-lum|ele-caixa|ele-haste|ele-aterr)/.test(txt(f.famId))) return;
      var yB = fin(f.y) ? f.y : 0, extra = null;
      /* a caixa de embutir que está atrás desta peça (a mesma posição em planta e na altura) */
      if (/^ra-(tomada|interruptor)/.test(f.famId) && fin(f.x) && fin(f.z)) {
        var hF = f.inst && fin(+f.inst.Altura_montagem) ? +f.inst.Altura_montagem : null;
        pecas.some(function (p) {
          if (usada[p.id] || Math.abs(p.x - f.x) > 0.12 || Math.abs(p.z - f.z) > 0.12 || (hF != null && Math.abs(p.y - yB - hF) > 0.15)) return false;
          var cx = caixaDaPeca(p); if (!cx.m || !cx.m.length) return false;
          usada[p.id] = 1; var lf = limites(cx.m); extra = cx.m.map(function (mm) { return PV().move(mm, 0, cx.y - yB, -lf[5]); }); return true;
        });
      }
      por_(f.famId, f.tipoId, f.inst, yB, "familia", extra);
    });
    pecas.forEach(function (p) { if (usada[p.id]) return; var cx = caixaDaPeca(p); por_(cx.fam, "", cx.inst, cx.y, "peca"); });
    var ordem = { quadro: 0, parede: 1, teto: 2, solo: 3, aterr: 4 };
    return lista.sort(function (a, b) { return ordem[a.kind] - ordem[b.kind] || (a.famId < b.famId ? -1 : a.famId > b.famId ? 1 : a.alturas[0].h - b.alturas[0].h); });
  }
  /* a haste com a caixa de inspeção em volta: as duas peças do modelo, com a tampa tirada (para ver o grampo) e a haste encurtada SÓ NO
     DESENHO (o comprimento real vai na cota). Devolve as malhas com o topo do piso em y = 0 e as medidas */
  function aterramento(av, h, c) {
    var vh, vc, mh, mc, ih = {}, ic = {}, k;
    for (k in h.inst || {}) ih[k] = h.inst[k]; for (k in c.inst || {}) ic[k] = c.inst[k];
    try { vh = av(h.famId, h.tipoId, ih); vc = av(c.famId, c.tipoId, ic); } catch (e) { return null; }
    if (!vh || !vc || !vh.valores || !vc.valores) return null;
    var V = vh.valores, W = vc.valores, comp = +V.Comprimento, topo = +V.Topo_abaixo, curto = Math.min(comp, 0.55);
    var i2 = {}; for (k in ih) i2[k] = ih[k]; var t2 = {}; for (k in ih.$tipo || {}) t2[k] = ih.$tipo[k]; t2.Comprimento = curto; i2.$tipo = t2;
    var c2 = {}; for (k in ic) c2[k] = ic[k]; c2.Com_tampa = false;
    try { mh = malhas(av(h.famId, h.tipoId, i2)); mc = malhas(av(c.famId, c.tipoId, c2)); } catch (e2) { return null; }
    if (!mh.length || !mc.length) return null;
    var P = PV(), ah = +V.Altura_montagem || 0, ac = +W.Altura_montagem || 0;
    mh = mh.map(function (m) { var o = P.move(m, 0, -ah, 0); o.inteiro = true; return o; });
    mc = mc.map(function (m) { return P.move(m, 0, -ac, 0); });
    var nh = nomeFam(h.famId, h.tipoId), nc = nomeFam(c.famId, c.tipoId);
    return { m: mc.concat(mh), caixa: mc, haste: mh, d: +W.Diametro, hc: +W.Altura, par: +W.Parede || 0, eixo: +W.Eixo_bocas || 0, comp: comp, curto: curto, topo: topo, yg: +V.Grampo_abaixo || 0, grampo: V.Com_grampo !== false && V.Com_grampo !== 0, bitola: txt(V.Bitola), nomeHaste: nh.tipo, nomeCaixa: nc.tipo };
  }
  function corteAterramento(D, it, x, y, w, h, avisos) {
    var P = PV(), a = it.aterr, fundo = a.topo + a.curto + 0.1, meia = a.d / 2 + a.par + 0.16, ES = [4, 5, 7.5, 10, 12.5, 15, 20], q = 0;
    while (q < ES.length - 1 && (fundo * 1000 / ES[q] > h - 30 || 2 * meia * 1000 / ES[q] + 52 > w)) q++;
    var E = ES[q], k = 1000 / E, xc = x + Math.max(meia * k + 12, w * 0.36), yt = y + 14 + Math.max(0, (h - 30 - fundo * k) / 2);
    function X(u) { return xc + u * k; } function Y(v) { return yt - v * k; }
    poli(D, ret(X(-meia), yt, 2 * meia * k, fundo * k), COR.solo, null, 0, true);
    poli(D, ret(X(-a.d / 2), yt, a.d * k, a.hc * k), "#ffffff", null, 0, true);
    var J = P.janelaDe(it.m, { eixo: "z" }, 0.002), v = P.vista(it.m, { eixo: "z", k: k, px: 8, janela: J, corte: 0 });
    P.desenhar(D, v, X(J.u0), Y(J.v1), { camada: "ELE-SIMBOLO" });
    ln(D, X(-meia - 0.04), yt, X(-a.d / 2 - a.par), yt, 0.5); ln(D, X(a.d / 2 + a.par), yt, X(meia + 0.04), yt, 0.5);
    T(D, X(-meia), yt - 1.6, "piso acabado", H, { cor: CINZA });
    var yb = -(a.topo + a.curto);
    if (a.curto < a.comp - 1e-6) { var yq = Y(yb) - 0.12 * k; poli(D, ret(X(-0.03), yq, 0.06 * k, 2.2), COR.solo, null, 0, true); [0, 2.2].forEach(function (d0) { ln(D, X(-0.035), yq + d0 + 0.8, X(-0.01), yq + d0 - 0.6, 0.25); ln(D, X(-0.01), yq + d0 - 0.6, X(0.012), yq + d0 + 0.6, 0.25); ln(D, X(0.012), yq + d0 + 0.6, X(0.035), yq + d0 - 0.8, 0.25); }); }
    /* cotas: caixa à direita, haste à esquerda, diâmetro embaixo */
    var xd = X(meia) + 7, xe = X(-meia) - 7;
    cotaV(D, yt, Y(-a.hc), xd, br(a.hc), X(a.d / 2 + a.par));
    cotaV(D, yt, Y(-a.topo), xe, br(a.topo), X(-a.d / 2));
    cotaV(D, Y(-a.topo), Y(yb), xe, br(a.comp), X(-0.02));
    cotaH(D, X(-a.d / 2), X(a.d / 2), Y(-fundo) + 6, "Ø " + br(a.d), Y(-fundo));
    /* rótulos em coluna à direita, cada um com a sua chamada: procurando lugar livre, o do grampo e o da haste não apareciam. O 1º fica acima do
       número da cota da caixa e os outros abaixo dele, para a chamada não riscar a medida */
    var xr = xd + 4, wr = x + w - xr - 2;
    [[X(a.d / 2), Y(-a.hc * 0.25), "caixa de inspeção"], a.grampo ? [X(0.012), Y(-a.topo - a.yg), "grampo olhal, " + br(a.yg) + " abaixo do topo da haste"] : null,
      [X(0.008), Y(-(a.hc + a.curto + a.topo) / 2), "haste " + a.bitola + " x " + br(a.comp) + " m" + (a.curto < a.comp - 1e-6 ? " (interrompida no desenho)" : "")]].filter(Boolean).forEach(function (l, i) {
      var yl = i ? yt + a.hc * k + 3 + (i - 1) * 14 : yt + 4, ls = quebra(l[2], H, wr);
      ln(D, l[0], l[1], xr - 1, yl - 0.9, 0.13, PRETO); D.ponto(l[0], l[1], 0.45, PRETO);
      ls.forEach(function (t, j) { T(D, xr, yl + j * H * 1.4, t, H); });
    });
    legenda(D, x, y + h - 3, w, "CORTE NO SOLO 1 : " + br(E, E % 1 ? 1 : 0) + " (haste e caixa do modelo)");
  }
  function celulaAterr(D, it, x, y, w, h, avisos) {
    var a = it.aterr;
    ln(D, x, y, x + w, y, 0.13, "#9aa0a6"); ln(D, x, y, x, y + h, 0.13, "#9aa0a6");
    var yy = y + 1.5; quebra("ATERRAMENTO - HASTE, GRAMPO E CAIXA DE INSPEÇÃO", 3.2, w - 6).forEach(function (l) { T(D, x + 3, yy + 3.2, l, 3.2, { peso: 0.2 }); yy += 4.6; });
    quebra([a.nomeHaste, a.nomeCaixa, it.n + " un."].filter(Boolean).join("  ·  "), H, w - 6).forEach(function (l) { T(D, x + 3, yy + H, l, H, { cor: CINZA }); yy += H * 1.45; });
    var topo = yy + 2, alt = y + h - 3 - topo, deitada = w >= h * 1.15, w1 = deitada ? w * 0.4 : w, h1 = deitada ? alt : alt * 0.38;
    perspectiva(D, { m: it.m, kind: "parede" }, x + 1, topo, w1 - 2, h1 - 8); legenda(D, x + 1, topo + h1 - 4, w1 - 2, "CAIXA ABERTA COM A HASTE E O GRAMPO");
    if (deitada) corteAterramento(D, it, x + w1, topo, w - w1 - 2, alt, avisos); else corteAterramento(D, it, x + 1, topo + h1, w - 2, alt - h1, avisos);
  }

  function escala(lista, wm, hm, W, Hh) { for (var i = 0; i < lista.length; i++) if (wm * 1000 / lista[i] <= W && hm * 1000 / lista[i] <= Hh) return lista[i]; return null; }
  function legenda(D, x, y, w, s) { quebra(s, H, w).forEach(function (l, i) { T(D, x + w / 2, y + i * H * 1.4, l, H, { al: "C", cor: CINZA }); }); }
  /* a PEÇA como ela é: a malha da família do modelo, na cor do material dela, com a sombra de contato e a sombra projetada no papel */
  function perspectiva(D, it, x, y, w, h) {
    var P = PV(), teto = it.kind === "teto", base = P.axono(Math.PI / 5.4, teto ? Math.PI / 5.2 : Math.PI / 8);
    /* a peça de teto vai VIRADA para cima: a luz da folha vem do alto e a face de baixo, que é a que se vê na obra, saía cinza-escura */
    var ms = it.m.map(function (m) { return teto ? viraParaCima(m) : P.move(m, 0, 0, 0); }); if (P.sombrear) P.sombrear(ms);
    var J = P.janelaDe(ms, { base: base }, 0.004), k = Math.min((w - 6) / (J.u1 - J.u0), (h - 6) / (J.v1 - J.v0));
    var v = P.vista(ms, { base: base, k: k, px: 8, janela: J }), x0 = x + (w - v.w) / 2, y0 = y + (h - v.h) / 2;
    /* sombra projetada: a silhueta deslocada, em dois cinzas claros (a peça branca não se perde no papel branco) */
    [[2.6, 3.0, "#eef0f2"], [1.4, 1.6, "#e0e3e7"]].forEach(function (s) { P.desenhar(D, { cheios: v.cheios.map(function (c) { return { cor: s[2], d: c.d }; }), linhas: [], cortes: [], w: v.w, h: v.h }, x0 + s[0], y0 + s[1], { camada: "ELE-SIMBOLO" }); });
    P.desenhar(D, v, x0, y0, { camada: "ELE-SIMBOLO" });
  }
  function viraParaCima(m) {
    var o = PV().move(m, 0, 0, 0), i; for (i = 1; i < o.pos.length; i += 3) o.pos[i] = -o.pos[i];
    o.idx = m.idx.slice(); for (i = 0; i < o.idx.length; i += 3) { var t = o.idx[i + 1]; o.idx[i + 1] = o.idx[i + 2]; o.idx[i + 2] = t; }
    return o;
  }
  /* vista de frente (parede e quadro) ou de baixo (teto), com a largura e a altura da peça */
  function frente(D, it, x, y, w, h, nome, avisos) {
    var P = PV(), teto = it.kind === "teto", base = teto ? { u: [1, 0, 0], v: [0, 0, -1], d: [0, -1, 0] } : null;
    var J = P.janelaDe(it.m, base ? { base: base } : { eixo: "z" }, 0.004), eF = escala([1, 2, 2.5, 4, 5, 10, 20, 25, 40, 50], J.u1 - J.u0, J.v1 - J.v0, w - 16, h - 18);
    if (!eF) { avisos.push("Detalhe " + nome + ": a vista de frente não coube na célula."); return; }
    var ms = it.m.map(function (m) { return P.move(m, 0, 0, 0); }); if (P.sombrear) P.sombrear(ms);
    var o2 = { k: 1000 / eF, px: 8, janela: J }; if (base) o2.base = base; else o2.eixo = "z";
    var v = P.vista(ms, o2), x0 = x + (w - v.w) / 2 + 2.5, y0 = y + (h - 16 - v.h) / 2 + 2;
    P.desenhar(D, v, x0, y0, { camada: "ELE-SIMBOLO" });
    cotaH(D, x0, x0 + v.w, y0 + v.h + 4.5, br(J.u1 - J.u0 - 0.008), y0 + v.h);
    cotaV(D, y0, y0 + v.h, x0 - 4, br(J.v1 - J.v0 - 0.008), x0);
    legenda(D, x, y + h - 3, w, (teto ? "VISTA DE BAIXO " : "VISTA DE FRENTE ") + "1 : " + br(eF, eF % 1 ? 1 : 0));
  }
  /* corte na parede, do piso acabado até a peça mais alta: a mesma peça em cada altura em que o projeto a usa */
  function corteParede(D, it, x, y, w, h, nome, avisos) {
    var P = PV(), b = it.b, alts = it.alturas, J2 = P.janelaDe(it.m, { eixo: "-x" }, 0.002);
    var uMin = Math.min(J2.u0, -0.12), uMax = Math.max(J2.u1, 0.02) + 0.05, vTop = alts[alts.length - 1].yFim + 0.12, passoC = 6.5, cotas = alts.length * passoC + 3;
    var eS = escala([7.5, 10, 12.5, 15, 20, 25, 40, 50], uMax - uMin, vTop + 0.02, w - cotas - 8, h - 10);
    if (!eS) { avisos.push("Detalhe " + nome + ": o corte não coube na célula."); return; }
    var kS = 1000 / eS, yP = y + (h - 6 - vTop * kS) / 2 + vTop * kS, xW = x + Math.max(2, (w - (uMax - uMin) * kS - cotas) / 2), X = function (u) { return xW + (u - uMin) * kS; }, Y = function (v0) { return yP - v0 * kS; };
    var espP = 0.12, par = ret(X(-espP), Y(vTop), espP * kS, vTop * kS); poli(D, par, COR.parede, "#8a9097", 0.25);
    var t; for (t = 2.4; t < par[2][1] - par[0][1] + espP * kS; t += 2.4) { var ya = par[0][1] + t, a1 = Math.min(ya, par[2][1]), b1 = par[0][0] + Math.max(0, ya - par[2][1]), a2 = Math.max(par[0][1], ya - espP * kS), b2 = par[1][0] - Math.max(0, par[0][1] - (ya - espP * kS)); if (b2 > b1 + 0.3) ln(D, b1, a1, b2, a2, 0.13, "#8a9097", null, true); }
    ln(D, X(uMin) - 1, yP, X(uMax) + cotas, yP, 0.45, PRETO); T(D, X(uMin), yP + 3, "piso acabado", H, { cor: CINZA });
    alts.forEach(function (g, i) {
      var mp = it.m.map(function (m) { return P.move(m, 0, g.yIni - b[1], 0); }); if (P.sombrear) P.sombrear(mp);
      var J4 = P.janelaDe(mp, { eixo: "-x" }, 0.002), v4 = P.vista(mp, { eixo: "-x", k: kS, px: 8, janela: J4 });
      P.desenhar(D, v4, X(J4.u0), Y(J4.v1), { camada: "ELE-SIMBOLO" });
      /* uma linha de cota por altura, sempre a partir do piso: a mais baixa fica junto da parede */
      var xc = X(uMax) + 3 + i * passoC; ln(D, X(J2.u1) + 0.6, Y(g.h), xc + 1.2, Y(g.h), 0.13, PRETO);
      cotaV(D, Y(g.h), yP, xc, (g.h * kS > larg("h = " + br(g.h), H) + 2 ? "h = " : "") + br(g.h), null);   /* cota curta leva só o número: o texto deitado caía em cima da parede */
    });
    legenda(D, x, y + h - 1, w, "CORTE NA PAREDE 1 : " + br(eS, eS % 1 ? 1 : 0));
  }
  /* a peça ENTERRADA (caixa de passagem no solo, haste de aterramento): terra natural, a linha do piso e a profundidade do topo e do fundo.
     Só existe quando a peça está no modelo */
  function corteSolo(D, it, x, y, w, h, nome, avisos) {
    var P = PV(), b = it.b, g = it.alturas[0], J = P.janelaDe(it.m, { eixo: "z" }, 0.002), prof = -g.yIni, larguraM = (J.u1 - J.u0) + 0.5;
    var eS = escala([5, 7.5, 10, 12.5, 15, 20, 25, 40, 50, 75, 100], larguraM, prof + 0.3, w - 24, h - 22);
    if (!eS) { avisos.push("Detalhe " + nome + ": o corte no solo não coube na célula."); return; }
    var k = 1000 / eS, yP = y + 8 + Math.max(0, (h - 22 - (prof + 0.3) * k) / 2), W = larguraM * k, x0 = x + (w - W) / 2 + 6;
    textura(D, x0, yP, W, (prof + 0.3) * k, "solo", 71);
    var ms = it.m.map(function (m) { return P.move(m, 0, g.yIni - b[1], 0); }); if (P.sombrear) P.sombrear(ms);
    var J2 = P.janelaDe(ms, { eixo: "z" }, 0.002), v = P.vista(ms, { eixo: "z", k: k, px: 8, janela: J2 }), xv = x0 + (W - v.w) / 2;
    P.desenhar(D, v, xv, yP - J2.v1 * k, { camada: "ELE-SIMBOLO" });
    ln(D, x0 - 8, yP, x0 + W + 2, yP, 0.5, PRETO); T(D, x0 + W, yP - 1.5, "piso acabado", H, { al: "D", cor: CINZA });
    cotaV(D, yP, yP - g.yIni * k, x0 - 3, br(prof), x0);
    if (-g.yFim > 0.03) cotaV(D, yP, yP - g.yFim * k, x0 - 9, br(-g.yFim), x0);
    legenda(D, x, y + h - 3, w, "CORTE NO SOLO 1 : " + br(eS, eS % 1 ? 1 : 0));
  }
  function corteLaje(D, it, x, y, w, h, A, nome, avisos) {
    var P = PV(), b = it.b, peD = peDireito(A), lajeH = 0.10, J3 = P.janelaDe(it.m, { eixo: "x" }, 0.004);
    var eT = escala([1, 2, 2.5, 4, 5, 10, 20, 25], (J3.u1 - J3.u0) + 0.16, (b[4] - b[1]) + lajeH + 0.02, w - 8, h - 18);
    if (!eT) { avisos.push("Detalhe " + nome + ": o corte não coube na célula."); return; }
    var k = 1000 / eT, ms = it.m.map(function (m) { return P.move(m, 0, 0, 0); }); if (P.sombrear) P.sombrear(ms);
    var v3 = P.vista(ms, { eixo: "x", k: k, px: 8, janela: J3 }), cx = x + w / 2, yL = y + (h - 16 - v3.h - lajeH * k) / 2 + lajeH * k, x3 = cx - v3.w / 2;
    var laje = ret(cx - v3.w / 2 - 0.08 * k, yL - lajeH * k, v3.w + 0.16 * k, lajeH * k); poli(D, laje, COR.parede, "#8a9097", 0.25);
    var i; for (i = 1; i * 2.4 < v3.w + 0.16 * k + lajeH * k; i++) { var sx = laje[0][0] + i * 2.4, x1 = Math.min(sx, laje[1][0]), y1 = yL - lajeH * k + Math.max(0, sx - laje[1][0]), x2 = Math.max(laje[0][0], sx - lajeH * k), y2 = yL - Math.max(0, laje[0][0] - (sx - lajeH * k)); if (x1 > x2 + 0.3) ln(D, x1, y1, x2, y2, 0.13, "#8a9097", null, true); }
    P.desenhar(D, v3, x3, yL + 0.1, { camada: "ELE-SIMBOLO" });
    T(D, cx, yL + v3.h + 7, peD != null ? "no teto (pé-direito " + br(peD) + " m)" : "no teto", H, { al: "C" });
    legenda(D, x, y + h - 3, w, "CORTE NA LAJE 1 : " + br(eT, eT % 1 ? 1 : 0));
  }
  function tabelaAlturas(D, it, x, y, w) {
    var solo = it.kind === "solo", linhas = it.alturas.map(function (g) { return [it.kind === "teto" ? "no teto" : br(solo ? -g.h : g.h) + " m", String(g.n)]; });
    if (it.alturas.length > 1) linhas.push(["total", String(it.n)]);
    var wT = Math.min(w - 6, 74);
    return tabela(D, x + (w - wT) / 2, y, wT, "", [solo ? "PROF. DO EIXO" : "ALTURA DO EIXO", "QUANTIDADE"], linhas);
  }
  function celula(D, it, x, y, w, h, A, avisos) {
    if (it.kind === "aterr") { celulaAterr(D, it, x, y, w, h, avisos); return; }
    var N = nomeFam(it.famId, it.tipoId);
    var tit = N.nome.replace(/\s*\(.*?\)\s*$/, "").toUpperCase(), cx = !it.nCaixa ? "" : it.nCaixa === it.n ? "com caixa de embutir" : it.nCaixa + " com caixa de embutir";
    var sub = [N.tipo, it.n + " un.", cx].filter(Boolean).join("  ·  ");
    ln(D, x, y, x + w, y, 0.13, "#9aa0a6"); ln(D, x, y, x, y + h, 0.13, "#9aa0a6");
    var yy = y + 1.5; quebra(tit, 3.2, w - 6).forEach(function (l) { T(D, x + 3, yy + 3.2, l, 3.2, { peso: 0.2 }); yy += 4.6; });
    quebra(sub, H, w - 6).forEach(function (l) { T(D, x + 3, yy + H, l, H, { cor: CINZA }); yy += H * 1.45; });
    var topo = yy + 2, alt = y + h - 3 - topo, altTab = (it.alturas.length + (it.alturas.length > 1 ? 2 : 1)) * H * 2.05 + 4;
    var rot = it.kind === "teto" ? "PERSPECTIVA DA PEÇA (FACE DE BAIXO PARA CIMA)" : "PERSPECTIVA DA PEÇA DO MODELO";
    var noCorte = function (cxx, cy, cw, ch) { if (it.kind === "teto") corteLaje(D, it, cxx, cy, cw, ch, A, N.nome, avisos); else if (it.kind === "solo") corteSolo(D, it, cxx, cy, cw, ch, N.nome, avisos); else corteParede(D, it, cxx, cy, cw, ch, N.nome, avisos); };
    if (w >= h * 1.15) {
      /* célula deitada: peça, vista de frente com a tabela embaixo, corte */
      var w1 = w * 0.38, w2 = w * 0.28, w3 = w - w1 - w2;
      perspectiva(D, it, x + 1, topo, w1 - 1, alt - 6); legenda(D, x + 1, y + h - 4, w1 - 1, rot);
      frente(D, it, x + w1, topo, w2, alt - altTab, N.nome, avisos); tabelaAlturas(D, it, x + w1, topo + alt - altTab + 3, w2);
      noCorte(x + w1 + w2, topo, w3 - 2, alt - 1);
    } else {
      /* célula em pé: peça e vista de frente em cima; corte e tabela embaixo */
      var h1 = alt * 0.5, h2 = alt - h1, wa = w * 0.56;
      perspectiva(D, it, x + 1, topo, wa - 1, h1 - 7); legenda(D, x + 1, topo + h1 - 2, wa - 1, rot);
      frente(D, it, x + wa, topo, w - wa - 1, h1, N.nome, avisos);
      noCorte(x + 1, topo + h1 + 2, wa - 1, h2 - 3);
      tabelaAlturas(D, it, x + wa, topo + h1 + (h2 - altTab) / 2 + 2, w - wa - 1);
    }
  }
  /* a grade da folha: cada célula com pelo menos 165 x 130 mm; o que passar vai para a folha seguinte */
  function porFolha(ar) { return Math.max(1, Math.floor(ar.w / 165) * Math.floor(ar.h / 130)); }
  function folhaDetalhes(f, itens, ar, PQ, avisos) {
    var D = f.D, n = itens.length, cols = 1, rows = 1, c, melhor = 0;
    /* a grade que dá a maior célula útil (proporção 1,25 : 1): a folha fica cheia sem peça espremida */
    for (c = 1; c <= n; c++) { var r = Math.ceil(n / c), s = Math.min(ar.w / c / 1.25, ar.h / r); if (s > melhor) { melhor = s; cols = c; rows = r; } }
    var ch = ar.h / rows, i = 0, l, j;
    for (l = 0; l < rows; l++) {
      var m = Math.floor(n / rows) + (l < n % rows ? 1 : 0), cw = ar.w / Math.max(m, 1);
      for (j = 0; j < m; j++, i++) celula(D, itens[i], ar.x + j * cw, ar.y + l * ch, cw, ch, PQ._A, avisos);
    }
    ln(D, ar.x, ar.y + rows * ch, ar.x + ar.w, ar.y + rows * ch, 0.13, "#9aa0a6");
  }

  /* ================================================================ D) PERFIL LONGITUDINAL */
  function corte(R, maxM) {
    var L = R.comprimento_m; if (L <= maxM + 1e-6) return [[0, L]];
    var marcos = R.caixas.map(function (c) { return c.s; }).concat(R.trechos.map(function (t) { return t.s1; })).sort(function (a, b) { return a - b; }), out = [], n = Math.ceil((L - 1e-6) / maxM), a = 0, r;
    /* os pedaços saem do mesmo tamanho (cada linha da folha fica cheia); a emenda cai num marco se houver um perto, e nunca colada numa caixa:
       o pedaço seguinte saía com 0,22 m e os textos um sobre o outro */
    for (r = n; r > 1; r--) {
      var alvo = a + (L - a) / r, lo = L - (r - 1) * maxM, hi = a + maxM, b = null;
      marcos.forEach(function (m) { if (m >= lo - 1e-6 && m <= hi + 1e-6 && Math.abs(m - alvo) <= maxM * 0.1 && (b == null || Math.abs(m - alvo) < Math.abs(b - alvo))) b = m; });
      if (b == null) { b = Math.min(hi, Math.max(lo, alvo)); R.caixas.forEach(function (c) { if (Math.abs(c.s - b) < 1.2) { var v = c.s - 1.2 >= lo ? c.s - 1.2 : c.s + 1.2; if (v >= lo && v <= hi) b = v; } }); }
      out.push([a, b]); a = b;
    }
    out.push([a, L]); return out;
  }
  function faixaY(R) {
    var ter = R.terreno, bot = ter - 0.9;
    R.trechos.forEach(function (t) { bot = Math.min(bot, Math.min(t.y0, t.y1) - t.r - 0.12); });
    R.caixas.forEach(function (c) { bot = Math.min(bot, c.fundo - (c.brita || 0) - 0.14); });
    return { top: ter, bot: bot, sobe: 0.25 };
  }
  function matCurto(t) { return txt(t.materialNome); }
  /* um pedaço [a, b] do perfil; x0 = começo do desenho, yT = linha do terreno */
  function desenhaPerfil(D, R, a, b, x0, yT, kv, area, avisos) {
    var F = faixaY(R), ter = R.terreno, X = function (s) { return x0 + (s - a) * kv; }, Y = function (y) { return yT + (ter - y) * kv; }, yB = Y(F.bot), bx = 0.25 * kv;
    var trs = R.trechos.filter(function (t) { return t.s1 >= a - 1e-6 && t.s0 <= b + 1e-6; }), cxs = R.caixas.filter(function (c) { return c.s >= a - 1e-6 && c.s <= b + 1e-6; });
    cxs.forEach(function (c) { bx = Math.max(bx, Math.max(c.largura, c.britaLado || 0) / 2 * kv + 7); });
    /* solo */
    var xE = X(a) - bx, xD = X(b) + bx; poli(D, ret(xE, yT, xD - xE, yB - yT), COR.solo, null, 0, true);
    var s, hy = yB - yT; for (s = xE; s < xD + hy; s += 3.2) { var u1 = Math.min(s, xD), v1 = yT + Math.max(0, s - xD), u2 = Math.max(xE, s - hy), v2 = yB - Math.max(0, xE - (s - hy)); if (u1 > u2 + 0.3) ln(D, u1, v1, u2, v2, 0.09, COR.soloTraco, null, true); }
    /* vala: reaterro, areia e fita, trecho a trecho */
    var pernas = [];
    trs.forEach(function (t) {
      var s0 = Math.max(a, t.s0), s1 = Math.min(b, t.s1); if (t.s1 - t.s0 < 1e-6) return; if (s1 - s0 < 1e-6) return;
      function yEm(sx) { return t.y0 + (t.y1 - t.y0) * (sx - t.s0) / (t.s1 - t.s0); }
      var ya = yEm(s0), yb = yEm(s1), ea = t.r + 0.05;
      poli(D, [[X(s0), yT], [X(s1), yT], [X(s1), Y(yb + ea)], [X(s0), Y(ya + ea)]], COR.reaterro, null, 0, true);
      poli(D, [[X(s0), Y(ya + ea)], [X(s1), Y(yb + ea)], [X(s1), Y(yb - ea)], [X(s0), Y(ya - ea)]], COR.areia, null, 0, true);
      pernas.push({ t: t, s0: s0, s1: s1, ya: ya, yb: yb });
    });
    /* caixas cortadas */
    cxs.forEach(function (c) {
      /* a caixa de família leva a parede e a camada de brita dos parâmetros dela; a de PVC só a parede fina do corpo */
      var w = Math.max(c.largura * kv, 6), e = c.familia ? Math.max((c.parede || 0) * kv, 0.8) : Math.max(0.07 * kv, 1.2), x = X(c.s), yt = Y(Math.min(c.tampa, ter)), yf = Y(c.fundo);
      if (c.brita) { var wb = Math.max(c.britaLado * kv, w + 2 * e); poli(D, ret(x - wb / 2, yf, wb, c.brita * kv), "#cfcac0", COR.concretoTraco, 0.18); }
      poli(D, ret(x - w / 2 - e, yt, w + 2 * e, yf - yt + (c.familia ? 0 : e)), COR.concreto, COR.concretoTraco, 0.25);
      poli(D, ret(x - w / 2, yt + 1.2, w, yf - yt - 1.2), "#ffffff", COR.concretoTraco, 0.25);
      poli(D, ret(x - w / 2 - e, yt - 0.4, w + 2 * e, 1.6), "#565b61", PRETO, 0.18);
    });
    /* eletroduto */
    pernas.forEach(function (p) {
      var t = p.t, e = Math.max(t.dn / 1000 * kv, 1.0) / 2, cor = t.sit === "raso" ? VERM : COR.duto;
      var x1 = X(p.s0), x2 = X(p.s1), y1 = Y(p.ya), y2 = Y(p.yb), dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * e, ny = dx / L * e;
      poli(D, [[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]], t.sit === "raso" ? "#f6d5d5" : "#ffffff", cor, 0.35);
      /* fita de advertência: ~20 cm abaixo do solo (KanaLex 4.4), nunca a menos de 10 cm da linha (NBR 5410 6.2.11.6.6) */
      var yf0 = Math.min(ter - 0.05, Math.max(ter - 0.20, p.ya + t.r + 0.10)), yf1 = Math.min(ter - 0.05, Math.max(ter - 0.20, p.yb + t.r + 0.10));
      ln(D, x1, Y(yf0), x2, Y(yf1), 0.6, COR.fita, "4 1.6");
      p.yf = (yf0 + yf1) / 2;
    });
    /* subidas e descidas (trecho em pé) */
    trs.forEach(function (t) {
      if (t.s1 - t.s0 > 1e-6 || t.s0 < a - 1e-6 || t.s0 > b + 1e-6) return;
      var x = X(t.s0), e = Math.max(t.dn / 1000 * kv, 1.0) / 2, lo = Math.min(t.y0, t.y1), hi = Math.min(Math.max(t.y0, t.y1), ter + F.sobe);
      poli(D, ret(x - e, Y(hi), 2 * e, Y(lo) - Y(hi)), "#ffffff", COR.duto, 0.35);
      ln(D, x - e - 1.2, Y(hi) + 1.2, x + e + 1.2, Y(hi) - 1.2, 0.25, PRETO);
    });
    /* terreno */
    ln(D, xE, yT, xD, yT, 0.5, PRETO);
    /* cruzamentos: a seção do tubo que passa */
    R.cruz.forEach(function (c) {
      if (c.s < a - 1e-6 || c.s > b + 1e-6) return;
      var x = X(c.s), y = Y(c.y), r = Math.max(c.r * kv, 1.1), P = [], i; for (i = 0; i < 20; i++) P.push([x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]);
      poli(D, P, c.ok ? COR.tuboCor : "#f6d5d5", c.ok ? COR.tubo : VERM, 0.35);
    });
    /* profundidade: uma cota por trecho deitado, do solo ao topo do eletroduto */
    pernas.forEach(function (p) {
      if (p.t.prof == null || X(p.s1) - X(p.s0) < 14) return;
      /* raso: a cota vai na ponta mais rasa (é o número que reprova); atendendo, a um terço do trecho */
      var f = p.t.sit === "raso" ? (p.yb > p.ya ? 1 - 7 / (X(p.s1) - X(p.s0)) : 7 / (X(p.s1) - X(p.s0))) : 0.3;
      var sm = p.s0 + (p.s1 - p.s0) * f, ym = p.ya + (p.yb - p.ya) * f, prof = ter - ym - p.t.r;
      cotaV(D, yT, Y(ym + p.t.r), X(sm), br(prof) + (p.t.sit === "raso" ? " (mín. " + br(p.t.exig) + ")" : ""), null, p.t.sit === "raso" ? VERM : undefined);
    });
    /* quebra do desenho */
    [a > 1e-6 ? xE : null, b < R.comprimento_m - 1e-6 ? xD : null].forEach(function (x) { if (x == null) return; var m = (yT + yB) / 2; ln(D, x, yT - 3, x, m - 2, 0.25); ln(D, x, m - 2, x - 1.6, m - 0.6, 0.25); ln(D, x - 1.6, m - 0.6, x + 1.6, m + 0.6, 0.25); ln(D, x + 1.6, m + 0.6, x, m + 2, 0.25); ln(D, x, m + 2, x, yB + 3, 0.25); });
    /* distâncias entre os marcos (caixas e pontas de trecho) */
    var ms = [a, b].concat(cxs.map(function (c) { return c.s; }), trs.map(function (t) { return t.s0; }), trs.map(function (t) { return t.s1; })).filter(function (v) { return v >= a - 1e-6 && v <= b + 1e-6; }).sort(function (p, q) { return p - q; }), marcos = [];
    ms.forEach(function (v) { if (!marcos.length || v - marcos[marcos.length - 1] > 0.15) marcos.push(v); });
    var yC = yB + 6, i; for (i = 0; i + 1 < marcos.length; i++) cotaH(D, X(marcos[i]), X(marcos[i + 1]), yC, br(marcos[i + 1] - marcos[i]), yB);
    T(D, xE - 1.5, yT + H * 0.35, br(ter), H, { al: "D" }); T(D, xE - 1.5, yT - 3.2, "solo", H, { al: "D", cor: CINZA });
    marcos.forEach(function (m) {
      var y = null; pernas.forEach(function (p) { if (y == null && m >= p.s0 - 1e-6 && m <= p.s1 + 1e-6) y = p.ya + (p.yb - p.ya) * (p.s1 - p.s0 > 0 ? (m - p.s0) / (p.s1 - p.s0) : 0); });
      if (y != null) T(D, X(m), yC + 4.6, "eixo " + br(y), H, { al: m <= a + 1e-6 ? "E" : m >= b - 1e-6 ? "D" : "C", cor: CINZA });
    });
    /* rótulos (acima do solo; o que não couber vai para o quadro) */
    var faltou = [];
    cxs.forEach(function (c) { if (!rotulo(D, area, X(c.s), Y(Math.min(c.tampa, ter)) - 0.8, [c.nome, "prof. " + br(c.tampa - c.fundo) + " m"], { rMin: 4, angs: [-90, -70, -110, -50, -130] })) faltou.push(c.nome); });
    pernas.forEach(function (p) {
      var t = p.t, sm = p.s0 + (p.s1 - p.s0) * 0.62, ym = p.ya + (p.yb - p.ya) * 0.62;
      var ls = [t.nome + "  DN " + t.dn + " " + matCurto(t)];
      var cs = arr(t.circTxt); if (cs.length) { quebra(cs.join("; "), H, Math.max(46, X(p.s1) - X(p.s0) - 4)).slice(0, 3).forEach(function (q) { ls.push(q); }); } else ls.push("sem circuito no modelo");
      if (!rotulo(D, area, X(sm), Y(ym) - 0.6, ls, { rMin: (ter - ym) * kv + 4, angs: [-90, -80, -100, -65, -115, -45, -135] })) faltou.push(t.nome);
    });
    trs.forEach(function (t) { if (t.s1 - t.s0 > 1e-6 || t.s0 < a - 1e-6 || t.s0 > b + 1e-6) return; var hi = Math.min(Math.max(t.y0, t.y1), ter + F.sobe); rotulo(D, area, X(t.s0), Y(hi), [t.s0 <= 0.01 ? "sobe (origem)" : "sobe"], { rMin: 3, angs: [-90, -30, -150, 0, 180, -60, -120] }); });
    R.cruz.forEach(function (c) {
      if (c.s < a - 1e-6 || c.s > b + 1e-6) return;
      var t = c.nome + (c.dn && c.dn !== "-" ? " DN " + c.dn : "") + ": " + br(c.dist) + " m" + (c.ok ? "" : " (mín. 0,20)");
      if (!rotulo(D, area, X(c.s), Y(c.y) + Math.max(c.r * kv, 1.1), [t], { rMin: 3, angs: [90, 60, 120, 30, 150, 0, 180], cor: c.ok ? undefined : VERM, rMax: 40 })) faltou.push(t);
    });
    if (pernas.length) rotulo(D, area, X(pernas[0].s0 + (pernas[0].s1 - pernas[0].s0) * 0.85), Y(pernas[0].yf), ["fita de advertência"], { rMin: 4, angs: [-90, -60, -120, -30, -150] });
    if (faltou.length) avisos.push("Perfil " + R.nome + ": sem lugar no desenho para " + faltou.join(", ") + " (os dados estão nos quadros).");
    return yC + 7;
  }
  /* a planta do caminho: paredes, eletroduto, caixas, quadro e os tubos que cruzam */
  function planta(D, R, PQ, estado, area, avisos) {
    var xs = R.vertices.map(function (v) { return v.x; }), zs = R.vertices.map(function (v) { return v.z; });
    var x0 = Math.min.apply(null, xs) - 0.6, x1 = Math.max.apply(null, xs) + 0.6, z0 = Math.min.apply(null, zs) - 0.6, z1 = Math.max.apply(null, zs) + 0.6;
    var paredes = arr(PQ._A && PQ._A.leitura && PQ._A.leitura.paredes);
    /* a casa inteira entra quando está perto do caminho: sem ela a planta não diz onde a linha passa */
    var casa = null; paredes.forEach(function (w) { arr(w.pts).forEach(function (p) { if (!casa) casa = [p[0], p[1], p[0], p[1]]; casa[0] = Math.min(casa[0], p[0]); casa[1] = Math.min(casa[1], p[1]); casa[2] = Math.max(casa[2], p[0]); casa[3] = Math.max(casa[3], p[1]); }); });
    if (casa && casa[0] < x1 + 6 && casa[2] > x0 - 6 && casa[1] < z1 + 6 && casa[3] > z0 - 6) { x0 = Math.min(x0, casa[0] - 0.5); z0 = Math.min(z0, casa[1] - 0.5); x1 = Math.max(x1, casa[2] + 0.5); z1 = Math.max(z1, casa[3] + 0.5); }
    var W = area[2] - area[0], Hh = area[3] - area[1] - 14, E = escala(ESC_PLANTA, x1 - x0, z1 - z0, W - 4, Hh);
    if (!E) { avisos.push("Planta do caminho " + R.nome + ": não coube."); return; }
    var k = 1000 / E, ox = area[0] + (W - (x1 - x0) * k) / 2 - x0 * k, oz = area[1] + 14 + (Hh - (z1 - z0) * k) / 2 - z0 * k, X = function (x) { return ox + x * k; }, Z = function (z) { return oz + z * k; };
    tituloVista(D, area[0], area[1], "PLANTA DO CAMINHO - " + R.nome, "1 : " + E);
    var janela = [area[0], area[1] + 13, area[2], area[3]];
    paredes.forEach(function (w) { poli(D, arr(w.pts).map(function (p) { return [X(p[0]), Z(p[1])]; }), COR.parede, "#6d7278", 0.18); });
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (!t || t.sistema === "eletrica" || !t.p1 || !t.p2) return; if (Math.max(t.p1.x, t.p2.x) < x0 || Math.min(t.p1.x, t.p2.x) > x1 || Math.max(t.p1.z, t.p2.z) < z0 || Math.min(t.p1.z, t.p2.z) > z1) return;
      if (!R.cruz.some(function (c) { return c.id === t.id; })) return;
      ln(D, X(t.p1.x), Z(t.p1.z), X(t.p2.x), Z(t.p2.z), Math.max(0.35, (+t.dn || 25) / 1000 * k), COR.tubo, "3 1.2");
    });
    var i; for (i = 1; i < R.vertices.length; i++) { var a = R.vertices[i - 1], b = R.vertices[i]; ln(D, X(a.x), Z(a.z), X(b.x), Z(b.z), 0.8, COR.duto); }
    R.caixas.forEach(function (c) { var l = Math.max(c.largura * k, 3); poli(D, ret(X(c.x) - l / 2, Z(c.z) - l / 2, l, l), "#ffffff", PRETO, 0.35); });
    var qd = objs(estado && estado.familias).filter(function (f) { return f && /quadro/i.test(txt(f.famId)) && fin(f.x) && f.x >= x0 && f.x <= x1 && f.z >= z0 && f.z <= z1; });
    qd.forEach(function (f) { poli(D, ret(X(f.x) - 2.5, Z(f.z) - 1.2, 5, 2.4), PRETO, PRETO, 0.25); });
    R.caixas.forEach(function (c) { rotulo(D, janela, X(c.x), Z(c.z), [c.nome], { rMin: 3.5 }); });
    qd.forEach(function (f) { rotulo(D, janela, X(f.x), Z(f.z), ["quadro"], { rMin: 3.5 }); });
    R.trechos.forEach(function (t) { if (t.s1 - t.s0 < 1e-6) return; var mx = (X(t.x0) + X(t.x1)) / 2, mz = (Z(t.z0) + Z(t.z1)) / 2; rotulo(D, janela, mx, mz, [t.nome + "  DN " + t.dn + "  " + br(t.comp_m) + " m"], { rMin: 3 }); });
    R.cruz.forEach(function (c) { var t = arr(estado.instalacoes.trechos).filter(function (q) { return q.id === c.id; })[0]; if (!t) return; var i2 = 0, s = c.s; for (i2 = 1; i2 < R.vertices.length; i2++) if (R.vertices[i2].s >= s - 1e-6) break; var a = R.vertices[i2 - 1], b = R.vertices[Math.min(i2, R.vertices.length - 1)], f = b.s > a.s ? (s - a.s) / (b.s - a.s) : 0; rotulo(D, janela, X(a.x + (b.x - a.x) * f), Z(a.z + (b.z - a.z) * f), [c.nome + (c.dn && c.dn !== "-" ? " DN " + c.dn : "")], { rMin: 3, cor: c.ok ? undefined : VERM }); });
  }
  /* no desenho o trecho se chama T1, T2...: o id do modelo não diz nada a quem está na obra */
  function nomeia(R, s) { R.trechos.slice().sort(function (a, b) { return String(b.id).length - String(a.id).length; }).forEach(function (t) { s = s.split("Eletroduto " + t.id + " ").join("Trecho " + t.nome + " "); }); return s; }
  function quadros(D, R, x, y, w, yMax, avisos) {
    if (R.caixas.length) y = tabela(D, x, y, w, "CAIXAS DE PASSAGEM", ["CAIXA", "DIST. (m)", "TAMPA (m)", "PROF. (m)", "FUNDO (m)"], R.caixas.map(function (c) { return [c.nome, br(c.s), br(c.tampa), br(c.tampa - c.fundo), br(c.fundo)]; })) + 4;
    var deit = R.trechos.filter(function (t) { return t.s1 - t.s0 > 1e-6; });
    y = tabela(D, x, y, w, "TRECHOS DO ELETRODUTO", ["TRECHO", "DN", "ELETRODUTO", "L (m)", "PROF. (m)", "MÍN. (m)"], deit.map(function (t) { return [t.nome, t.dn, t.materialNome, br(t.comp_m), t.prof == null ? "-" : br(t.prof), br(t.exig)]; }), function (i) { return deit[i].sit === "raso"; }) + 4;
    var cs = arr(R.circuitos);
    if (cs.length) y = tabela(D, x, y, w, "CIRCUITOS NA LINHA", ["CIRC.", "DESCRIÇÃO", "SEÇÃO (mm²)", "CONDUTORES"], cs.map(function (c) { return [c.id, c.nome, c.secao == null ? "-" : String(c.secao).replace(".", ",") + (c.alim && c.pe != null && c.pe !== c.secao ? " (PE " + String(c.pe).replace(".", ",") + ")" : ""), c.trechos.join(", ")]; })) + 4;
    else { T(D, x, y + H * 1.25, "CIRCUITOS NA LINHA", H * 1.15, { peso: 0.2 }); y = para(D, x, y + H * 1.9, w, "Nenhum circuito do modelo passa por este eletroduto (conferir a alimentação).", H) + 4; }
    var v = arr(R.violacoes);
    if (v.length) {
      T(D, x, y + H * 1.25, "NÃO ATENDE (" + v.length + ")", H * 1.15, { peso: 0.2, cor: VERM }); y += H * 2;
      var i; for (i = 0; i < v.length; i++) { var t = (i + 1) + ". " + nomeia(R, v[i].texto) + " - " + v[i].norma + "."; if (y + quebra(t, H, w).length * H * 1.45 > yMax - 4) { T(D, x, y + H, "... e mais " + (v.length - i) + " item(ns): ver os avisos.", H, { cor: VERM }); y += 4; break; } y = para(D, x, y, w, t, H, { cor: VERM }) + 1; }
    }
    if (y > yMax) avisos.push("Perfil " + R.nome + ": os quadros passaram da área.");
    return y;
  }
  function folhaPerfil(f, R, ar, PQ, estado, avisos) {
    var D = f.D, wQ = Math.min(230, ar.w * 0.34), F = faixaY(R);
    /* a maior escala (a mesma nos dois eixos) cujos pedaços cabem na metade de baixo; comprido, o perfil continua na linha de baixo */
    var E = null, partes = null, hLinha = 0, i;
    for (i = 0; i < ESC_PERFIL.length && !E; i++) { var k = 1000 / ESC_PERFIL[i], maxM = (ar.w - 16) / k - 0.5, P = corte(R, maxM), hl = (F.top - F.bot) * k + 34 + 22; if (P.length <= 3 && P.length * hl <= ar.h * 0.6) { E = ESC_PERFIL[i]; partes = P; hLinha = hl; } }
    if (!E) { avisos.push("Perfil " + R.nome + ": caminho comprido demais para uma folha."); return false; }
    var kv = 1000 / E, hPerf = partes.length * hLinha + 12, yPerf = ar.y + ar.h - hPerf;
    planta(D, R, PQ, estado, [ar.x + 3, ar.y + 3, ar.x + ar.w - wQ - 8, yPerf - 4], avisos);
    ln(D, ar.x + ar.w - wQ - 4, ar.y, ar.x + ar.w - wQ - 4, yPerf - 2, 0.13, "#9aa0a6");
    quadros(D, R, ar.x + ar.w - wQ, ar.y + 3, wQ - 3, yPerf - 4, avisos);
    ln(D, ar.x, yPerf - 2, ar.x + ar.w, yPerf - 2, 0.13, "#9aa0a6");
    tituloVista(D, ar.x + 3, yPerf, "PERFIL LONGITUDINAL" + (R.proposta ? " - PROPOSTA" : "") + " - " + R.nome, "1 : " + E + " (horizontal e vertical)");
    partes.forEach(function (p, j) {
      var w = (p[1] - p[0] + 0.5) * kv, x0 = ar.x + 9 + (ar.w - 9 - w) / 2 + 0.25 * kv,   /* 9 mm à esquerda para a cota do solo */ yT = yPerf + 12 + j * hLinha + 34;
      desenhaPerfil(D, R, p[0], p[1], x0, yT, kv, [ar.x + 2, yT - 36, ar.x + ar.w - 2, yT + (F.top - F.bot) * kv + 20], avisos);
    });
    f.escala = "1:" + E; return true;
  }

  /* ================================================================ E) VALA */
  function dutosJuntos(fichas) {
    var L = []; fichas.forEach(function (R) { R.trechos.forEach(function (t) { if (t.s1 - t.s0 > 1e-6) L.push(t); }); });
    var melhor = L.length ? [L[0]] : [];
    L.forEach(function (a) {
      var g = [a], mx = (a.x0 + a.x1) / 2, mz = (a.z0 + a.z1) / 2, dx = a.x1 - a.x0, dz = a.z1 - a.z0, la = Math.sqrt(dx * dx + dz * dz) || 1;
      L.forEach(function (b) { if (b === a || b.id === a.id) return; var ex = b.x1 - b.x0, ez = b.z1 - b.z0, lb = Math.sqrt(ex * ex + ez * ez) || 1; if (Math.abs((dx * ex + dz * ez) / la / lb) < 0.98) return; var t = Math.max(0, Math.min(1, ((mx - b.x0) * ex + (mz - b.z0) * ez) / (lb * lb))); if (Math.sqrt(Math.pow(mx - b.x0 - ex * t, 2) + Math.pow(mz - b.z0 - ez * t, 2)) <= 0.4) g.push(b); });
      if (g.length > melhor.length) melhor = g;
    });
    return melhor.slice(0, 4);
  }
  /* TEXTURA de material no corte (areia, reaterro e terra natural). Sorteio com semente fixa: a folha sai igual a cada geração */
  function textura(D, x, y, w, h, tipo, semente) {
    var s = semente || 7; function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    var T2 = { areia: ["#efd995", 4.2], reaterro: ["#dcc7a0", 11], solo: ["#c2a882", 16] }[tipo], n = Math.min(2600, Math.round(w * h / T2[1])), i, j, px, py, a, q, P;
    if (w <= 0 || h <= 0) return;
    poli(D, ret(x, y, w, h), T2[0], null, 0, true);
    for (i = 0; i < n; i++) {
      px = x + 1.6 + r() * Math.max(0, w - 3.2); py = y + 1.6 + r() * Math.max(0, h - 3.2);
      if (tipo === "areia") { D.ponto(px, py, 0.16 + r() * 0.26, r() < 0.45 ? "#ad872f" : r() < 0.6 ? "#cfae52" : "#fff1bf"); continue; }
      if (r() < (tipo === "solo" ? 0.2 : 0.55)) {   /* torrão ou pedrisco: polígono irregular */
        q = (tipo === "solo" ? 0.8 : 0.45) + r() * (tipo === "solo" ? 0.7 : 0.75); P = [];
        for (j = 0; j < 5; j++) { a = j * 1.2566 + r() * 0.7; P.push([px + q * (0.6 + r() * 0.5) * Math.cos(a), py + q * (0.45 + r() * 0.4) * Math.sin(a)]); }
        poli(D, P, tipo === "solo" ? (r() < 0.5 ? "#96805f" : "#a89272") : (r() < 0.5 ? "#b79b70" : "#c7ae85"), null, 0, true);
      } else if (tipo === "solo") { ln(D, px - 1.1, py + 1.1, px + 1.1, py - 1.1, 0.13, "#7d6345", null, true); }
      else D.ponto(px, py, 0.14 + r() * 0.18, "#8f744c");
    }
  }
  /* eletroduto corrugado cortado, com três cabos unipolares (capa escura, cobre no meio) */
  var COR_CABO = { F: "#c62828", N: "#4fa3e0", PE: "#2e9e45", R: "#2a2a2a" };
  /* o duto cortado com os condutores que o modelo puxa nele (diâmetro externo do cabo do catálogo, js/eletabelas.js). Eles assentam no
     fundo; quando não cabem na escala, encolhem juntos. Duto sem circuito sai vazio: três cabos de enfeite diriam o que ninguém calculou */
  function eletrodutoCortado(D, xc, yc, r, conds, k) {
    function circ(cx, cy, rr) { var P = [], a; for (a = 0; a < 32; a++) P.push([cx + rr * Math.cos(a * Math.PI / 16), cy + rr * Math.sin(a * Math.PI / 16)]); return P; }
    poli(D, circ(xc, yc, r), "#3a3d41", PRETO, 0.25); poli(D, circ(xc, yc, r * 0.8), "#f7f7f5", "#55595e", 0.18);
    var T = dep("EleTabelas", "./eletabelas.js"), dm = (T && T.DIAMETRO_CABO && T.DIAMETRO_CABO.mm) || {}, cabos = [], ri = r * 0.8 - 0.15, f = 1, postos = null;
    arr(conds).forEach(function (c) { for (var i = 0; i < c.n; i++) cabos.push({ fn: c.fn, d: (dm[c.s] || dm[2.5] || 3.4) / 1000 * k }); });
    cabos.sort(function (a, b) { return b.d - a.d; });
    while (cabos.length && !postos && f > 0.2) {
      var P = [], ok = cabos.every(function (c) {
        var rc = c.d * f / 2, lim = ri - rc, melhor = null, passo = Math.max(0.12, ri / 24), px, py;
        for (py = lim; py >= -lim && !melhor; py -= passo) for (px = 0; px <= lim; px += passo) {
          var cand = [px, -px].filter(function (u) { return u * u + py * py <= lim * lim && P.every(function (q) { return Math.hypot(q.x - u, q.y - py) >= q.r + rc - 0.02; }); });
          if (cand.length) { melhor = { x: cand[0], y: py, r: rc, fn: c.fn }; break; }
        }
        if (melhor) P.push(melhor); return !!melhor;
      });
      if (ok) postos = P; else f *= 0.9;
    }
    arr(postos).forEach(function (c) { poli(D, circ(xc + c.x, yc + c.y, c.r), COR_CABO[c.fn] || "#2a2a2a", PRETO, 0.13, true); D.ponto(xc + c.x, yc + c.y, c.r * 0.45, "#c77a3a"); });
  }
  function condutoresDe(t) { return arr(t.circ).reduce(function (s, c) { return s.concat(arr(c.conds)); }, []); }
  /* "3 fases 35 mm², neutro 35 mm², terra 16 mm²" */
  function textoCondutores(c) {
    return arr(c.conds).filter(function (q) { return q.n; }).map(function (q) { var nm = { F: q.n > 1 ? q.n + " fases" : "fase", N: "neutro", PE: "terra", R: "retorno" }[q.fn]; return nm + (q.s != null ? " " + String(q.s).replace(".", ",") + " mm²" : ""); }).join(", ");
  }
  /* a vala cortada, em escala. o.xl = parede esquerda no papel; o.chamadas = largura da coluna de textos à direita (0 = sem) */
  function corteVala(D, x, y, dutos, prof, titulo, E, o) {
    var k = 1000 / E, rMax = Math.max.apply(null, dutos.map(function (t) { return t.r; })), berco = 0.05, lv = larguraVala(dutos);
    var xl = o.xl, xr = xl + lv * k, cx = (xl + xr) / 2, yS = y + 26, Y = function (p) { return yS + p * k; };
    var fundo = prof + 2 * rMax + berco, b = 13, i;
    T(D, x, y + HT, titulo, HT, { peso: 0.2 }); ln(D, x, y + HT + 1.4, x + larg(titulo, HT), y + HT + 1.4, 0.45); T(D, x, y + HT + 5.4, "CORTE 1 : " + br(E, E % 1 ? 1 : 0), H, { cor: CINZA });
    /* terra natural dos lados e do fundo; reaterro, areia e berço dentro da vala */
    textura(D, xl - b, yS, b, Y(fundo) - yS, "solo", 11); textura(D, xr, yS, b, Y(fundo) - yS, "solo", 23); textura(D, xl - b, Y(fundo), xr - xl + 2 * b, 11, "solo", 37);
    var yAreia = prof - 0.03;
    textura(D, xl, yS, xr - xl, Y(yAreia) - yS, "reaterro", 41);
    textura(D, xl, Y(yAreia), xr - xl, Y(fundo) - Y(yAreia), "areia", 53);
    var j; for (j = yAreia - 0.2; j > 0.05; j -= 0.2) ln(D, xl, Y(j), xr, Y(j), 0.18, "#9c8462", "2.4 1.4", true);
    ln(D, xl, Y(yAreia), xr, Y(yAreia), 0.18, "#ad872f", null, true);
    ln(D, xl - b, yS, xl, yS, 0.6); ln(D, xr, yS, xr + b, yS, 0.6); ln(D, xl, yS, xr, yS, 0.25, PRETO, "3 1.2"); ln(D, xl, yS, xl, Y(fundo), 0.4); ln(D, xr, yS, xr, Y(fundo), 0.4); ln(D, xl, Y(fundo), xr, Y(fundo), 0.4);
    /* eletrodutos */
    var tot = dutos.reduce(function (s, t) { return s + 2 * t.r; }, 0) + 0.03 * (dutos.length - 1), u = -tot / 2;
    dutos.forEach(function (t) { eletrodutoCortado(D, cx + (u + t.r) * k, Y(prof + t.r), Math.max(t.r * k, 2), condutoresDe(t), k); u += 2 * t.r + 0.03; });
    ln(D, xl, Y(prof + 2 * rMax), xr, Y(prof + 2 * rMax), 0.18, "#ad872f", "1.6 1", true);   /* o topo do berço */
    /* fita: 150 mm de largura, centrada sobre a linha (CEMIG ND-5.1 Des. 49) */
    var yf = Math.min(0.20, prof - 0.10), lf = Math.min(0.15, lv - 0.02) * k;
    poli(D, ret(cx - lf / 2, Y(yf) - 0.8, lf, 1.6), "#f5c800", PRETO, 0.18);
    /* cotas */
    cotaV(D, yS, Y(prof), xl - b - 13, br(prof) + " mín.", xl - b);
    cotaV(D, yS, Y(yf), xl - b - 4, br(yf), xl - b);
    cotaV(D, Y(yf), Y(prof), xl - b - 4, br(prof - yf), null);
    cotaV(D, Y(yAreia), Y(prof), xl - 4, "0,03", null);
    cotaV(D, Y(prof + 2 * rMax), Y(fundo), xl - 4, br(berco), null);
    cotaH(D, xl, xr, Y(fundo) + 18, "largura " + br(lv) + " (critério RA)", Y(fundo) + 11);
    if (!o.chamadas) return Y(fundo) + 22;
    /* chamadas à direita, na ordem da altura */
    var its = [
      { y: Y(yf / 2), x: xr - 6, t: "Reaterro sem pedras nem entulho, em camadas de no máximo 0,20 m, compactadas (KanaLex 4.4). Recompor o piso." },
      { y: Y(yf), x: cx + lf / 2 - 1, t: "Fita de advertência plástica amarela, CUIDADO - CABO ELÉTRICO em vermelho, 100 a 150 mm de largura (CEMIG ND-5.1 Des. 49; KanaLex 3.16). Mínimo 0,10 m acima da linha." },
      { y: (Y(yf) + Y(yAreia)) / 2, x: xr - 6, t: "Reaterro compactado" },
      { y: Y(yAreia) + 2.5, x: xr - 6, t: "Areia ou terra limpa compactada à mão em volta do eletroduto, recobrimento mínimo 0,03 m (KanaLex 4.2 e 4.4)." },
      { y: Y(prof + rMax), x: cx + tot / 2 * k - 1, t: textoDutos(dutos) },
      { y: Y(fundo - berco / 3), x: xr - 6, t: "Fundo plano, sem pedras. Berço de areia de " + br(berco) + " m sob o eletroduto (critério RA)." }
    ];
    var xt = xr + b + 9, wt = o.chamadas, yy = yS - 4;
    its.forEach(function (it) {
      var L = quebra(it.t, H, wt), a = L.length * H * 1.45, yt = Math.max(yy, it.y - a / 2);
      ln(D, it.x, it.y, xt - 6, yt + H * 0.7, 0.13); ln(D, xt - 6, yt + H * 0.7, xt - 1, yt + H * 0.7, 0.13); D.ponto(it.x, it.y, 0.55, PRETO);
      L.forEach(function (l, q) { T(D, xt, yt + H + q * H * 1.45, l, H); });
      yy = yt + a + 3;
    });
    return Math.max(yy, Y(fundo) + 22);
  }
  function textoDutos(dutos) {
    var un = function (l) { return l.filter(function (v, i, a) { return v && a.indexOf(v) === i; }); };
    var al = null; dutos.forEach(function (t) { arr(t.circ).forEach(function (c) { if (c.alim) al = c; }); });
    return dutos.length + (dutos.length > 1 ? " eletrodutos " : " eletroduto ") + un(dutos.map(function (t) { return "DN " + t.dn; })).join(" e ") + " (" + un(dutos.map(function (t) { return t.materialNome; })).join(" e ") + ")" +
      (al ? ". Alimentador do QGBT: " + textoCondutores(al) : "") + ". Só cabo unipolar ou multipolar (NBR 5410 6.2.11.6.1).";
  }
  function larguraVala(dutos) { return Math.max(0.40, dutos.reduce(function (s, t) { return s + 2 * t.r + 0.06; }, 0.1)); }
  var SEQUENCIA = [
    "Locar o caminho na obra e escavar a vala até a profundidade do perfil; fundo plano, sem pedras nem entulho (NBR 5410 6.2.11.6.2).",
    "Havendo água no fundo, lançar brita recoberta com areia para drenar (KanaLex 4.1). Lançar o berço e compactar.",
    "Executar as caixas de passagem com tampa e fundo que drene; o eletroduto desce levemente para as caixas (a CEMIG ND-5.1 5.1.5.1.9 pede 0,5 % no ramal dela).",
    "Assentar o eletroduto, deixar o fio-guia, ligar às caixas e vedar as entradas. Manter 0,20 m de outras linhas elétricas e de tubulações (NBR 5410 6.2.11.6.4 e 6.2.11.6.5).",
    "Envolver o eletroduto com areia ou terra limpa compactada à mão (KanaLex 4.2 e 4.4).",
    "Reaterrar em camadas de até 0,20 m, compactando, e colocar a fita de advertência a cerca de 0,20 m do solo, em toda a extensão (NBR 5410 6.2.11.6.6; KanaLex 4.4).",
    "Terminar o reaterro e recompor o piso; na via ou passeio, o acabamento tem pelo menos 0,20 m (CEMIG ND-5.1 5.1.5.1.12).",
    "Puxar os cabos unipolares ou multipolares depois das caixas prontas; emenda só dentro de caixa (NBR 5410 6.2.11.1.9)."
  ];
  /* a caixa de passagem do modelo, cortada: medidas do modelo, o eletroduto chegando na cota dele */
  function detalheCaixa(D, x, y, w, h, fichas) {
    var c = null, R = null; fichas.forEach(function (F) { F.caixas.forEach(function (q) { if (!c && q.solo) { c = q; R = F; } }); });
    fichas.forEach(function (F) { if (!c && F.caixas.length) { c = F.caixas[0]; R = F; } });
    T(D, x, y + HT, "CAIXA DE PASSAGEM", HT, { peso: 0.2 }); ln(D, x, y + HT + 1.4, x + larg("CAIXA DE PASSAGEM", HT), y + HT + 1.4, 0.45);
    if (c && c.familia) { detalheCaixaPeca(D, x, y, w, h, c, R); return; }
    if (!c) { para(D, x, y + HT + 6, w, "Não há caixa enterrada no modelo nesta linha.", H); return; }
    var alt = c.tampa - c.fundo, ES = [5, 7.5, 10, 15, 20, 25, 30, 40, 50], q9 = 0; while (q9 < ES.length - 1 && (alt * 1000 / ES[q9] > h - 85 || (c.largura + 0.14) * 1000 / ES[q9] + 58 > w)) q9++; var E = ES[q9];
    var k = 1000 / E, W = c.largura * k, Hc = alt * k, e = 0.07 * k, xc = x + w / 2 - 6, yt = y + 34, xl = xc - W / 2, xr = xc + W / 2;
    T(D, x, y + HT + 5.4, "CORTE 1 : " + br(E, E % 1 ? 1 : 0) + "  ·  " + c.nome, H, { cor: CINZA });
    poli(D, ret(xl - e - 14, yt, W + 2 * e + 28, Hc + e + 8), COR.solo, null, 0, true);
    poli(D, ret(xl - e, yt, W + 2 * e, Hc + e), COR.concreto, COR.concretoTraco, 0.25);
    poli(D, ret(xl, yt + 2, W, Hc - 2), "#ffffff", COR.concretoTraco, 0.25);
    poli(D, ret(xl - e, yt - 1, W + 2 * e, 3), "#565b61", PRETO, 0.18);
    ln(D, xl - e - 14, yt, xl - e, yt, 0.5); ln(D, xr + e, yt, xr + e + 14, yt, 0.5);
    /* os eletrodutos que chegam na caixa, na cota do modelo */
    var chega = []; R.trechos.forEach(function (t) { if (t.s1 - t.s0 < 1e-6) return; if (Math.abs(t.s1 - c.s) < 0.3) chega.push({ y: t.y1, t: t, lado: -1 }); else if (Math.abs(t.s0 - c.s) < 0.3) chega.push({ y: t.y0, t: t, lado: 1 }); });
    var yDn = null; chega.forEach(function (q) { var yy = yt + (c.tampa - q.y) * k, d = Math.max(q.t.dn / 1000 * k, 2), xa = q.lado < 0 ? xl - e - 14 : xr, xb = q.lado < 0 ? xl : xr + e + 14; poli(D, ret(xa, yy - d / 2, xb - xa, d), "#ffffff", COR.duto, 0.35); yDn = { y: yy, t: q.t, q: q }; });
    cotaV(D, yt, yt + Hc, xl - e - 18, br(alt), xl - e);
    cotaH(D, xl, xr, yt + Hc + e + 13, br(c.largura) + " (interna)", yt + Hc);
    var area = [x, y + 16, x + w, y + h];
    rotulo(D, area, xc + W * 0.3, yt, ["tampa"], { rMin: 5, angs: [-60, -40, -90, -120] });
    if (yDn) { cotaV(D, yt, yDn.y, xr + e + 18, br(c.tampa - yDn.q.y), xr + e); rotulo(D, area, xr + e + 8, yDn.y, ["eletroduto DN " + yDn.t.dn], { rMin: 6, angs: [70, 90, 110, 50] }); }
    rotulo(D, area, xc, yt + Hc - 1, ["fundo com dreno"], { rMin: 7, angs: [-90, -60, -120] });
    var nota = "Medidas da peça do modelo (" + c.nomePeca + "). Parede e tampa esquemáticas: conferir o modelo da caixa." + (/inspecao/.test(c.peca) ? " O modelo usa a caixa de inspeção do hidrossanitário como caixa de passagem elétrica: conferir." : "");
    para(D, x, yt + Hc + e + 18, w - 4, nota, H);
  }
  /* A PEÇA DO MODELO CORTADA (caixa de família): parede, tampa, brita e eletroduto entrando, todas as medidas dos parâmetros dela.
     O piso fica em yt; as cotas são medidas a partir dele */
  function detalheCaixaPeca(D, x, y, w, h, c, R) {
    var P = PV(), a = c.aval, am = Number(a.valores.Altura_montagem) || 0;
    if (!P || !P.vista) { para(D, x, y + HT + 6, w, "O motor do desenho da peça não carregou: gere as pranchas de novo.", H); return; }
    var ms = malhas(a).map(function (m) { return P.move(m, 0, -am, 0); }), eixo = c.bocas.direita || c.bocas.esquerda ? "z" : "x", J = P.janelaDe(ms, { eixo: eixo }, 0.002);
    var alt = -J.v0, lb = Math.max(J.u1 - J.u0, c.britaLado && !c.derivada ? 0 : c.britaLado), ES = [5, 7.5, 10, 12.5, 15, 20, 25, 30, 40], q = 0;
    /* a maior escala que cabe e o conjunto no meio da altura livre: antes sobrava uma faixa vazia embaixo e dos lados */
    while (q < ES.length - 1 && (alt * 1000 / ES[q] > h - 80 || (lb + 0.16) * 1000 / ES[q] + 30 > w)) q++;
    var E = ES[q], k = 1000 / E, xc = x + w / 2, yt = y + 32 + Math.max(0, (h - 80 - alt * k) / 2);
    function X(u) { return xc + u * k; }
    function Y(v) { return yt - v * k; }
    var fundo = c.fundo - c.tampa, base = fundo - (c.brita || 0), meia = lb / 2 + 0.08;
    T(D, x, y + HT + 5.4, "CORTE 1 : " + br(E, E % 1 ? 1 : 0) + "  ·  " + (c.nome || c.nomePeca), H, { cor: CINZA });
    /* o solo em volta e o vão da caixa em branco; a peça vai por cima, cortada no plano do eixo */
    poli(D, ret(X(-meia), yt, 2 * meia * k, (-base + 0.06) * k), COR.solo, null, 0, true);
    poli(D, ret(X(-c.largura / 2), Y(-c.tampaEsp), c.largura * k, (-c.tampaEsp - fundo) * k), "#ffffff", null, 0, true);
    var v = P.vista(ms, { eixo: eixo, k: k, px: 8, janela: J, corte: 0 });
    P.desenhar(D, v, X(J.u0), Y(J.v1), { camada: "ELE-SIMBOLO" });
    ln(D, X(-meia - 0.04), yt, X(-c.externa / 2), yt, 0.5); ln(D, X(c.externa / 2), yt, X(meia + 0.04), yt, 0.5);
    /* o eletroduto entrando em cada boca visível, na altura do eixo dos parâmetros; o DN é o da linha que chega */
    var dn = null; arr(R && R.trechos).forEach(function (t) { if (dn == null && (Math.abs(t.s1 - c.s) < 0.6 || Math.abs(t.s0 - c.s) < 0.6)) dn = t.dn; });
    var d = Math.max((dn || Number(c.familia.inst.Entrada_DN) || 50) / 1000 * k, 2), ye = Y(-c.eixo), lados = eixo === "z" ? [c.bocas.direita ? 1 : 0, c.bocas.esquerda ? -1 : 0] : [c.bocas.frente ? 1 : 0, c.bocas.fundos ? -1 : 0];
    lados.forEach(function (s) { if (!s) return; var x0 = X(s * c.externa / 2), x1 = X(s * meia); poli(D, ret(Math.min(x0, x1), ye - d / 2, Math.abs(x1 - x0), d), "#ffffff", COR.duto, 0.35); });
    /* cotas: tampa, altura interna e brita à direita; eixo à esquerda; larguras embaixo */
    var xd = X(meia) + 8, xe = X(-meia) - 7;
    cotaV(D, yt, Y(-c.tampaEsp), xd, br(c.tampaEsp), X(c.externa / 2));
    cotaV(D, Y(-c.tampaEsp), Y(fundo), xd, br(-c.tampaEsp - fundo), X(c.externa / 2));
    if (c.brita) cotaV(D, Y(fundo), Y(base), xd, br(c.brita), X(c.britaLado / 2));
    cotaV(D, yt, ye, xe, br(c.eixo), X(-c.externa / 2));
    var yc = Y(base) + 9;
    cotaH(D, X(-c.largura / 2), X(c.largura / 2), yc, br(c.largura) + (c.derivada ? " (interna)" : " (Ø)"), Y(base));
    if (c.derivada) cotaH(D, X(-c.externa / 2), X(c.externa / 2), yc + 6, br(c.externa) + " (externa)", null);
    var area = [x, y + 14, x + w, yc + 12];
    rotulo(D, area, X(c.largura * 0.3), yt, ["tampa"], { rMin: 5, angs: [-70, -110, -50, -130] });
    if (c.brita) rotulo(D, area, X(c.britaLado * 0.3), Y(fundo - c.brita / 2), ["brita"], { rMin: 8, angs: [20, 45, 0, 160] });
    if (c.parede) rotulo(D, area, X(-c.largura / 2 - c.parede / 2), Y(fundo + 0.06), ["parede " + br(c.parede)], { rMin: 8, angs: [160, 180, 140, 20] });
    /* em duas linhas, sobre o trecho de eletroduto fora da parede: numa linha só o "DN" caía em cima da caixa */
    var sd = lados[0] || lados[1]; if (sd) ["eletroduto", dn ? "DN " + dn : ""].forEach(function (t0, i) { if (t0) T(D, X(sd * c.externa / 2) + sd * 1.5, ye - d / 2 - 5 + i * H * 1.4, t0, H, { al: sd > 0 ? "E" : "D" }); });
    var nota = "Peça do modelo cortada (" + c.nomePeca + "); medidas dos parâmetros dela. " + (c.derivada ? "Parede, tampa e camada de brita são derivadas dos coeficientes da composição SINAPI, não são medidas de catálogo." : "Medidas da ficha do produto.");
    para(D, x, yc + (c.derivada ? 14 : 9), w - 4, nota, H);
  }
  /* o detalhe para a folha dos quadros, quando há caixa enterrada no modelo e não há folha de perfil (que já o traz) */
  function caixaDoModelo(estado, A, avaliarFam) {
    var En = EN(); if (!En || !estado) return null;
    if (En.fichas(estado, { A: A, avaliarFam: avaliarFam }).tem) return null;   /* com linha enterrada a caixa sai na folha da vala */
    var ter = En._int.terrenoDe(A, null), l = En._int.caixasDoChao(estado, ter, avaliarFam).filter(function (c) { return c.solo; });
    var c = l.filter(function (q) { return q.familia; })[0] || l[0]; if (!c) return null;
    var o = {}, k; for (k in c) o[k] = c[k]; o.s = 0; o.nome = o.nome || o.nomePeca; return { caixas: [o], trechos: [], terreno: ter };
  }

  /* a travessia de veículos em escala (a mesma na horizontal e na vertical). A largura da via e a rampa são ilustrativas: a folha diz */
  function detalheTravessia(D, x, y, w, h) {
    var via = 2.0, ext = 0.50, rampa = 0.60, margem = 0.30, tot = via + 2 * (ext + rampa + margem);
    var E = escala([10, 12.5, 15, 20, 25, 33.3], tot, 1.25, w - 2, h - 30) || 33.3, k = 1000 / E, x0 = x + (w - tot * k) / 2, X = function (u) { return x0 + u * k; }, ys = y + 24, Y = function (p) { return ys + p * k; };
    T(D, x, y + HT, "TRAVESSIA DE VEÍCULOS", HT, { peso: 0.2 }); ln(D, x, y + HT + 1.4, x + larg("TRAVESSIA DE VEÍCULOS", HT), y + HT + 1.4, 0.45); T(D, x, y + HT + 5.4, "PERFIL 1 : " + br(E, E % 1 ? 1 : 0) + "  ·  largura da via e rampa ilustrativas", H, { cor: CINZA });
    var u0 = margem, u1 = margem + rampa, u2 = u1 + ext, u3 = u2 + via, u4 = u3 + ext, u5 = u4 + rampa;
    textura(D, X(0), ys, tot * k, 1.18 * k, "solo", 61);
    /* a vala reaterrada: areia em volta da linha */
    var faixa = 0.08, linha = [[X(0), Y(0.70)], [X(u0), Y(0.70)], [X(u1), Y(1.00)], [X(u4), Y(1.00)], [X(u5), Y(0.70)], [X(tot), Y(0.70)]];
    poli(D, linha.map(function (p) { return [p[0], p[1] - faixa * k / 2]; }).concat(linha.slice().reverse().map(function (p) { return [p[0], p[1] + faixa * k / 2]; })), "#efd995", "#ad872f", 0.18, true);
    for (var i = 0; i + 1 < linha.length; i++) ln(D, linha[i][0], linha[i][1], linha[i + 1][0], linha[i + 1][1], 1.2, "#2b2d30");
    /* a fita acompanha a linha, a 0,50 m acima dela */
    for (i = 0; i + 1 < linha.length; i++) ln(D, linha[i][0], linha[i][1] - 0.50 * k, linha[i + 1][0], linha[i + 1][1] - 0.50 * k, 0.9, "#f5c800", "4 1.4", true);
    poli(D, ret(X(u2), ys - 4, via * k, 4), "#6f757c", PRETO, 0.25); ln(D, X(0), ys, X(u2), ys, 0.6); ln(D, X(u3), ys, X(tot), ys, 0.6);
    T(D, X((u2 + u3) / 2), ys - 5.4, "via de veículos", H, { al: "C" });
    cotaH(D, X(u1), X(u2), Y(1.18) + 6, "0,50", Y(1.00)); cotaH(D, X(u3), X(u4), Y(1.18) + 6, "0,50", Y(1.00));
    cotaV(D, ys, Y(0.70), X(margem * 0.45), "0,70", null); /* a fita passa na metade da cota de 1,00: o texto desce para o meio do vao entre a fita e a linha */
    var xc = X((u2 + u3) / 2); ln(D, xc, ys - 1, xc, Y(1.00) + 1, 0.13, PRETO); tique(D, xc, ys); tique(D, xc, Y(1.00)); T(D, xc - 0.8, Y(0.74), "1,00", H, { al: "C", rot: -90 });
    T(D, x, Y(1.18) + 14, "1,00 m sob a via e mais 0,50 m para cada lado (NBR 5410 6.2.11.6.3). Fita em toda a extensão.", H);
    return Y(1.18) + 17;
  }
  /* a fita em escala, um trecho com o texto repetido como vem no rolo */
  function detalheFita(D, x, y, w) {
    var E = 5, k = 1000 / E, lf = 0.15 * k, comp = Math.min(1.60, (w - 24) / k), x0 = x + 16, x1 = x0 + comp * k, yt = y + 17, VF = "#b3261e";
    T(D, x, y + HT, "FITA DE ADVERTÊNCIA", HT, { peso: 0.2 }); ln(D, x, y + HT + 1.4, x + larg("FITA DE ADVERTÊNCIA", HT), y + HT + 1.4, 0.45); T(D, x, y + HT + 5.4, "VISTA 1 : " + E + "  ·  trecho", H, { cor: CINZA });
    /* as duas pontas em serrilha: a fita continua */
    var P = [[x0, yt]], i; P.push([x1, yt]); for (i = 1; i <= 6; i++) P.push([x1 + (i % 2 ? 2.2 : 0), yt + lf * i / 6]); P.push([x0, yt + lf]); for (i = 5; i >= 1; i--) P.push([x0 - (i % 2 ? 2.2 : 0), yt + lf * i / 6]);
    poli(D, P, "#f7cf1d", "#6b5a08", 0.25);
    ln(D, x0, yt + 3, x1, yt + 3, 0.6, VF, null, true); ln(D, x0, yt + lf - 3, x1, yt + lf - 3, 0.6, VF, null, true);
    var txtF = "CUIDADO - CABO ELÉTRICO", hF = 6, lt = larg(txtF, hF), n = Math.max(1, Math.floor((x1 - x0) / (lt + 14))), passo = (x1 - x0) / n;
    while (n === 1 && lt > x1 - x0 - 6 && hF > 2.5) { hF -= 0.25; lt = larg(txtF, hF); }
    for (i = 0; i < n; i++) T(D, x0 + passo * (i + 0.5), yt + lf / 2 + hF * 0.36, txtF, hF, { al: "C", peso: 0.3, cor: VF });
    cotaV(D, yt, yt + lf, x0 - 8, "0,15", x0 - 2.4);
    return para(D, x, yt + lf + 3, w, "Plástica, fundo amarelo e dizeres em vermelho (CEMIG ND-5.1 Des. 49, nota 1: PVC, 150 mm). A fita do fabricante de eletroduto tem 100 mm (KanaLex 3.16). Ao longo de toda a linha, uma por linha de eletroduto (NBR 5410 6.2.11.6.6).", H);
  }
  /* a vala é o desenho principal; embaixo dela a travessia e a fita; à direita a sequência, as cotas e a caixa de passagem */
  function folhaVala(f, fichas, ar, avisos) {
    var D = f.D, dutos = dutosJuntos(fichas); if (!dutos.length) return false;
    var wS = Math.min(228, ar.w * 0.36), wL = ar.w - wS, lv = larguraVala(dutos), rMax = Math.max.apply(null, dutos.map(function (t) { return t.r; }));
    /* a maior escala em que as duas valas e os textos cabem lado a lado */
    var E = escala([4, 5, 7.5, 10], 2 * lv, 1.00 + 2 * rMax + 0.05, wL - 200, ar.h - 250) || 10, k = 1000 / E, y = ar.y + 4;
    var xl1 = ar.x + 36, chamadas = Math.min(120, wL - 2 * lv * k - 36 - 22 - 38 - 14), xl2 = xl1 + lv * k + 22 + chamadas + 38;
    var y1 = corteVala(D, ar.x + 4, y, dutos, 0.70, "VALA EM TERRENO NORMAL", E, { xl: xl1, chamadas: chamadas });
    var y2 = corteVala(D, xl2 - 32, y, dutos, 1.00, "VALA EM TRAVESSIA DE VEÍCULOS", E, { xl: xl2, chamadas: 0 });
    var yb = Math.max(y1, y2) + 5, fim = ar.y + ar.h, hFita = 66;
    ln(D, ar.x, yb - 3, ar.x + wL, yb - 3, 0.13, "#9aa0a6");
    if (fim - yb - hFita < 70) avisos.push("Detalhe da vala: o perfil da travessia não coube.");
    else detalheTravessia(D, ar.x + 4, yb, wL - 8, fim - yb - hFita);
    ln(D, ar.x, fim - hFita - 3, ar.x + wL, fim - hFita - 3, 0.13, "#9aa0a6");
    detalheFita(D, ar.x + 4, fim - hFita, wL - 8);
    var x = ar.x + wL + 4, w = wS - 8;
    ln(D, x - 4, ar.y, x - 4, ar.y + ar.h, 0.13, "#9aa0a6");
    y = ar.y + 4;
    T(D, x, y + HT, "SEQUÊNCIA DE EXECUÇÃO", HT, { peso: 0.2 }); ln(D, x, y + HT + 1.4, x + larg("SEQUÊNCIA DE EXECUÇÃO", HT), y + HT + 1.4, 0.45); y += HT + 7;
    var hs = 3.2; SEQUENCIA.forEach(function (s, i) { T(D, x, y + hs, (i + 1) + ".", hs, { peso: 0.2 }); y = para(D, x + 8, y, w - 8, s, hs) + 3.5; });
    y += 4;
    y = tabela(D, x, y, w, "COTAS E FONTES", ["COTA", "VALOR", "FONTE"], [
      ["Profundidade, terreno normal", "0,70 m mín.", "NBR 5410 6.2.11.6.3"], ["Profundidade, veículos", "1,00 m mín.", "NBR 5410 6.2.11.6.3"],
      ["Fita acima da linha", "0,10 m mín.", "NBR 5410 6.2.11.6.6"], ["Fita abaixo do solo", "0,20 m", "KanaLex 4.4"],
      ["Areia em volta", "0,03 m mín.", "KanaLex 4.2 e 4.4"], ["Camadas do reaterro", "0,20 m máx.", "KanaLex 4.4"],
      ["Entre linhas", "0,20 m mín.", "NBR 5410 6.2.11.6.4/5"], ["Berço de areia", "0,05 m", "critério RA"], ["Largura da vala", br(lv) + " m", "critério RA"]]);
    y = para(D, x, y + 3, w, "KanaLex: Kanaflex, Manual Técnico KanaLex, 15ª ed. (11/2013), itens 3.16, 4.1, 4.2 e 4.4 (manual do duto PEAD; para outro eletroduto, seguir o fabricante). Profundidades do solo ao topo do eletroduto. Reduzir a profundidade com eletroduto que suporte as cargas é decisão do responsável técnico (NBR 5410 6.2.11.6.3).", H);
    if (fim - y < 140) avisos.push("Detalhe da vala: o corte da caixa de passagem não coube.");
    else { ln(D, x - 4, y + 3, x - 4 + wS, y + 3, 0.13, "#9aa0a6"); detalheCaixa(D, x, y + 7, w, fim - y - 7, fichas); }
    f.escala = "INDICADA"; return true;
  }

  /* a coluna da direita destas folhas: as notas da folha */
  function coluna(f, linhas, col, car) {
    var D = f.D, x = col.x + 2, w = col.w - 4, y = col.y + 2;
    poli(D, ret(x, y, w, 6), "#bdbdbd", PRETO, 0.25); T(D, x + 2, y + 4.4, "NOTAS", 2.6, { peso: 0.2 }); y += 9;
    linhas.forEach(function (s) { if (y > car.y - 14) return; T(D, x + 1.5, y + H, "*", H); y = para(D, x + 4.5, y, w - 6, s, H) + 1.8; });
  }
  var NOTAS_DET = ["Peças desenhadas com a família usada no modelo, em projeção; medidas em metros.", "Alturas do piso acabado ao centro da peça, como está no modelo: conferir com o arquitetônico antes de chumbar a caixa.", "Só aparece a peça que o projeto usa; a quantidade é a do modelo."];
  var NOTAS_ENT = ["Linha enterrada: só cabos unipolares ou multipolares (NBR 5410 6.2.11.6.1).", "Profundidade mínima de 0,70 m; 1,00 m em travessia de veículos, com 0,50 m de cada lado (6.2.11.6.3).", "Afastamento mínimo de 0,20 m de outra linha elétrica ou de tubulação (6.2.11.6.4 e .5).", "Fita de advertência em toda a extensão, no mínimo 0,10 m acima da linha (6.2.11.6.6).",
    "Entre caixas: no máximo 30 m em área externa, menos 3 m por curva de 90° (6.2.11.1.6 b); até 3 curvas (6.2.11.1.7).", "Critério: enterrado é o eletroduto com o eixo mais de 5 cm abaixo do piso térreo; a profundidade é medida até o topo dele.", "Vermelho: não atende. Gerar a prancha não altera o modelo."];

  /* ================================================================ IMPLANTAÇÃO (28/12/2026): o terreno visto de cima, em escala menor que a da planta
   * Só sai quando há o que mostrar fora da casa: linha enterrada ou padrão de entrada no modelo. A planta baixa não desenha o ramal
   * (ele saía só no perfil), e quem vai abrir a vala precisa ver a casa, o padrão, as caixas, a haste, o quadro e o norte juntos. */
  var PADRAO_RE = /^ele-.*(padrao|poste|medi)/i, ESC_IMPL = [50, 75, 100, 125, 150, 200, 250, 500, 1000];
  var NOTAS_IMPL = ["Posições do padrão, das caixas, da haste e do quadro como estão no modelo: conferir no terreno antes de abrir a vala.",
    "Profundidade medida até o topo do eletroduto. Seção, fita e caixas: ver o perfil e o detalhe da vala.",
    "Padrão de entrada e medição conforme a norma da concessionária local: conferir com ela antes de executar."];
  function pecasImplantacao(estado) {
    var P = { padrao: [], haste: [], caixaAterr: [], quadro: [] };
    objs(estado && estado.familias).forEach(function (f) {
      if (!f || !fin(f.x) || !fin(f.z)) return; var id = txt(f.famId);
      if (PADRAO_RE.test(id)) P.padrao.push(f); else if (/aterramento/i.test(id) && /caixa/i.test(id)) P.caixaAterr.push(f);
      else if (/haste/i.test(id)) P.haste.push(f); else if (/quadro/i.test(id)) P.quadro.push(f);
    });
    return P;
  }
  /* o PADRÃO visto de cima, pelo contorno real da família (poste, caixas, caixa do passeio e o duto até a boca de saída), e a haste que ele
     já traz. ⚠ Desenhado só como um quadradinho na origem, a linha enterrada começava solta a 1,5 m dele e a folha negava a haste que existe */
  function doPadrao(estado, av, p) {
    var out = { linhas: [], haste: null, v: null }, H = dep("HidPranchas", "./hidpranchas.js"), I = H && H._int, r = null;
    if (typeof av !== "function") return out;
    try { r = av(p.famId, p.tipoId, p.inst || {}); } catch (e) { r = null; } if (!r || !r.ok) return out;
    out.v = r.valores || null;
    if (I && I.linhasLoucas) { try { out.linhas = I.linhasLoucas(estado, av, [0, 1, 0], function (g) { return g === p; }); } catch (e2) { out.linhas = []; } }
    var ms = malhas(r).filter(function (m) { return /haste/i.test(txt(m.material)); });
    if (ms.length && out.v && out.v.Com_aterramento) {
      var b = limites(ms), lx = (b[0] + b[3]) / 2, lz = (b[2] + b[5]) / 2, c = Math.cos(+p.rotY || 0), s = Math.sin(+p.rotY || 0);
      out.haste = { x: p.x + lx * c + lz * s, z: p.z - lx * s + lz * c, doPadrao: true };
    }
    return out;
  }
  function folhaImplantacao(f, fichas, pecas, PQ, estado, ar, escPlanta, avisos) {
    var D = f.D, wQ = Math.min(210, ar.w * 0.32), pts = [], cxs = [], vis = {};
    var paredes = arr(PQ._A && PQ._A.leitura && PQ._A.leitura.paredes).filter(function (w) { return !w.pav; });
    paredes.forEach(function (w) { arr(w.pts).forEach(function (p) { pts.push(p); }); });
    fichas.forEach(function (R) {
      R.vertices.forEach(function (v) { pts.push([v.x, v.z]); });
      R.caixas.forEach(function (c) { var k0 = c.x.toFixed(2) + "|" + c.z.toFixed(2); if (vis[k0]) return; vis[k0] = 1; cxs.push(c); pts.push([c.x, c.z]); });
    });
    ["padrao", "haste", "caixaAterr", "quadro"].forEach(function (k) { pecas[k].forEach(function (p) { pts.push([p.x, p.z]); }); });
    var padroes = pecas.padrao.map(function (p) { var d = doPadrao(estado, PQ._aval, p); d.p = p; d.linhas.forEach(function (sg) { pts.push([sg[0][0], sg[0][2]], [sg[1][0], sg[1][2]]); }); return d; });
    if (!pts.length) return false;
    var xs = pts.map(function (p) { return p[0]; }), zs = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs) - 1, x1 = Math.max.apply(null, xs) + 1, z0 = Math.min.apply(null, zs) - 1, z1 = Math.max.apply(null, zs) + 1;
    var W = ar.w - wQ - 12, Hh = ar.h - 30, menores = ESC_IMPL.filter(function (e) { return !fin(escPlanta) || e > escPlanta; });
    var E = escala(menores, x1 - x0, z1 - z0, W, Hh);
    if (!E) { avisos.push("Planta de implantação: não coube nem na menor escala."); return false; }
    var k = 1000 / E, ox = ar.x + 6 + (W - (x1 - x0) * k) / 2 - x0 * k, oz = ar.y + 24 + (Hh - (z1 - z0) * k) / 2 - z0 * k;
    var X = function (x) { return ox + x * k; }, Z = function (z) { return oz + z * k; }, janela = [ar.x + 3, ar.y + 22, ar.x + ar.w - wQ - 6, ar.y + ar.h - 2];
    tituloVista(D, ar.x + 3, ar.y + 3, "PLANTA DE IMPLANTAÇÃO - LINHAS ENTERRADAS E ENTRADA DE ENERGIA", "1 : " + E);
    var Rf = dep("ElePranchaRef", "./eleprancharef.js");
    if (Rf && Rf._norteEscala) Rf._norteEscala(D, ar.x + ar.w - wQ - 74, ar.y + 12, k, Rf._anguloNorteDe(estado));
    paredes.forEach(function (w) { poli(D, arr(w.pts).map(function (p) { return [X(p[0]), Z(p[1])]; }), COR.parede, "#6d7278", 0.18); });
    var rot = [];
    fichas.forEach(function (R) {
      var i; for (i = 1; i < R.vertices.length; i++) { var a = R.vertices[i - 1], b = R.vertices[i]; ln(D, X(a.x), Z(a.z), X(b.x), Z(b.z), 0.7, COR.duto, "3 1.4"); }
      R.trechos.forEach(function (t) { if (t.s1 - t.s0 > 1e-6) rot.push({ x: (X(t.x0) + X(t.x1)) / 2, z: (Z(t.z0) + Z(t.z1)) / 2, ls: [t.nome + "  DN " + t.dn + "  " + br(t.comp_m) + " m", t.prof == null ? "" : "prof. " + br(t.prof) + " m"].filter(function (s) { return s; }) }); });
    });
    cxs.forEach(function (c) { var l = Math.max(c.largura * k, 2.6); poli(D, ret(X(c.x) - l / 2, Z(c.z) - l / 2, l, l), "#ffffff", PRETO, 0.35); rot.unshift({ x: X(c.x), z: Z(c.z), ls: [c.nome, "prof. " + br(c.tampa - c.fundo) + " m"] }); });
    padroes.forEach(function (d) {
      var p = d.p, segs = d.linhas.length && Rf && Rf._contorno ? Rf._contorno(d.linhas, k) : [], nome = ["padrão de entrada"];
      if (d.v && d.v.Faixa && d.v.Disjuntor_A) nome.push("faixa " + d.v.Faixa + ", " + d.v.Disjuntor_A + " A");
      if (segs.length) segs.forEach(function (g) { ln(D, X(g[0]), Z(g[1]), X(g[2]), Z(g[3]), 0.18, PRETO); });
      else poli(D, ret(X(p.x) - 2.4, Z(p.z) - 2.4, 4.8, 4.8), PRETO, PRETO, 0.25);   /* sem a geometria da família, só a posição */
      rot.unshift({ x: X(p.x), z: Z(p.z), ls: nome });
      if (d.haste) { D.ponto(X(d.haste.x), Z(d.haste.z), 1.1, PRETO); rot.unshift({ x: X(d.haste.x), z: Z(d.haste.z), ls: ["haste de aterramento (do padrão)"] }); }
    });
    pecas.quadro.forEach(function (p) { poli(D, ret(X(p.x) - 2.4, Z(p.z) - 1, 4.8, 2), PRETO, PRETO, 0.25); rot.unshift({ x: X(p.x), z: Z(p.z), ls: ["quadro"] }); });
    pecas.haste.forEach(function (p) { D.ponto(X(p.x), Z(p.z), 1.1, PRETO); rot.unshift({ x: X(p.x), z: Z(p.z), ls: ["haste de aterramento"] }); });
    pecas.caixaAterr.forEach(function (p) { poli(D, ret(X(p.x) - 1.6, Z(p.z) - 1.6, 3.2, 3.2), "#ffffff", PRETO, 0.35); rot.unshift({ x: X(p.x), z: Z(p.z), ls: ["caixa do aterramento"] }); });
    var semLugar = 0; rot.forEach(function (r) { if (!rotulo(D, janela, r.x, r.z, r.ls, { rMin: 4 })) semLugar++; });
    if (semLugar) avisos.push("Planta de implantação: " + semLugar + " rótulo(s) sem lugar livre (os comprimentos estão no quadro).");
    /* quadro dos trechos */
    ln(D, ar.x + ar.w - wQ - 2, ar.y, ar.x + ar.w - wQ - 2, ar.y + ar.h, 0.13, "#9aa0a6");
    var linhas = [], total = 0;
    fichas.forEach(function (R) { R.trechos.forEach(function (t) { if (t.s1 - t.s0 <= 1e-6) return; total += t.comp_m; linhas.push([t.nome, R.nome, t.dn, br(t.comp_m), t.prof == null ? "-" : br(t.prof)]); }); });
    var y = ar.y + 3, xq = ar.x + ar.w - wQ + 2;
    if (linhas.length) { linhas.push(["TOTAL", "", "", br(total), ""]); y = tabela(D, xq, y, wQ - 5, "TRECHOS ENTERRADOS (EM PLANTA)", ["TRECHO", "LINHA", "DN", "L (m)", "PROF. (m)"], linhas) + 4; }
    /* o que falta é pendência de PROJETO (vermelho), resolvida antes de emitir: a folha não manda a obra decidir */
    var falta = [], hastes = pecas.haste.length + padroes.filter(function (d) { return d.haste; }).length;
    if (!pecas.padrao.length) falta.push("Padrão de entrada não está no modelo: incluir o padrão antes de emitir para a obra.");
    if (!hastes) falta.push("Haste de aterramento não está no modelo: posicionar antes de emitir para a obra.");
    padroes.forEach(function (d) {
      var pede = d.v && !d.v.Hastes_no_modelo ? +d.v.Hastes || 0 : 0;
      if (hastes && pede > hastes) falta.push("A faixa " + d.v.Faixa + " do padrão pede " + pede + " hastes e o modelo posiciona " + hastes + ": posicionar " + (pede - hastes > 1 ? "as outras" : "a outra") + " antes de emitir para a obra.");
    });
    falta.forEach(function (s) { y = para(D, xq, y, wQ - 5, s, H, { cor: VERM }) + 3; if (avisos.indexOf(s) < 0) avisos.push(s); });
    f.escala = "1:" + E; return true;
  }

  /* a porta de entrada: chamada pelo js/eleprancharef.js. H2 = { nova, ar, col, car, avisos, opcoes, escPlanta } */
  function folhas(PQ, H2) {
    var o = (H2 && H2.opcoes) || {}, estado = o.estado || (PQ && PQ._estado), av = o.avaliarFam, avisos = H2.avisos, out = { detalhes: 0, perfis: 0, vala: 0, implantacao: 0 };
    if (!PQ || !estado) return out;
    var A = PQ._A || null;
    function nova(id, tit) { var f = H2.nova(id, tit); f.fechada = true; f.semColuna = true; return f; }
    /* C: detalhes com a peça do modelo */
    if (PV()) {
      if (!av) { var B = global.BIM; if (B && B.familiaAvaliar) av = function (fa, t, i) { return B.familiaAvaliar(fa, t, i); }; }
      if (!av) avisos.push("Detalhes de montagem: sem o avaliador de famílias, a folha não saiu.");
      else {
        var itens = itensDoProjeto(estado, A, av), por = porFolha(H2.ar), i;
        for (i = 0; i < itens.length; i += por) {
          var fd = nova("detalhes-eletrica" + (i ? "-" + (i / por + 1) : ""), "DETALHES DE MONTAGEM - PEÇAS DO MODELO");
          folhaDetalhes(fd, itens.slice(i, i + por), H2.ar, PQ, avisos); coluna(fd, NOTAS_DET, H2.col, H2.car); out.detalhes++;
        }
        out.itens = itens;
      }
    } else avisos.push("Detalhes de montagem: os motores dos detalhes ainda não carregaram; gere as pranchas de novo.");
    /* D e E: só com linha enterrada no modelo ou riscada */
    var En = EN(); if (!En) return out;
    var F = En.fichas(estado, { A: A, avaliarFam: PQ._aval });
    out.fichas = F.fichas;
    var pecas = pecasImplantacao(estado);
    if (F.tem || pecas.padrao.length) {
      var fi = nova("implantacao-eletrica", "PLANTA DE IMPLANTAÇÃO - ENTRADA DE ENERGIA");
      if (folhaImplantacao(fi, F.tem ? F.fichas : [], pecas, PQ, estado, H2.ar, H2.escPlanta, avisos)) { coluna(fi, NOTAS_IMPL, H2.col, H2.car); out.implantacao = 1; }
    }
    if (!F.tem) return out;
    F.fichas.forEach(function (R, k) {
      var f = nova("perfil-enterrado-" + (k + 1), "PERFIL LONGITUDINAL - " + R.nome);
      if (folhaPerfil(f, R, H2.ar, PQ, estado, avisos)) { coluna(f, NOTAS_ENT, H2.col, H2.car); out.perfis++; }
    });
    var fv = nova("vala-eletrica", "DETALHE DA VALA - LINHA ELÉTRICA ENTERRADA");
    if (folhaVala(fv, F.fichas, H2.ar, avisos)) { coluna(fv, NOTAS_ENT, H2.col, H2.car); out.vala = 1; }
    /* o que não atende vai também para os avisos da geração */
    arr(F.analise && F.analise.avisos).forEach(function (v) { if (avisos.indexOf(v.texto) < 0) avisos.push(v.texto); });
    F.fichas.forEach(function (R) { arr(R.violacoes).forEach(function (v) { var t = R.nome + ": " + nomeia(R, v.texto) + " (" + v.norma + ")."; if (avisos.indexOf(t) < 0) avisos.push(t); }); });
    return out;
  }

  /* a vista do perfil na tela (duplo clique na linha riscada, js/hidperfilui.js): o MESMO desenho da folha, sem carimbo — tela e prancha não se contradizem */
  function perfilDesenho(estado, refId, A) {
    var En = EN(), P = dep("Prancha", "./prancha.js"), Rf = dep("ElePranchaRef", "./eleprancharef.js"), AcP = AP(); if (!En || !P || !Rf || !AcP || !estado) return null;
    var l = En.linhas(estado).filter(function (x) { return x.id === refId; })[0]; if (!l) return null;
    var R = En.montar(estado, l, { A: A }), avisos = []; if (!R) return { folhas: [], avisos: ["O caminho é curto demais para um perfil."], resumo: "" };
    var geo = P.geometria("A1", "paisagem", "RA"), ar = geo.area, D = new AcP.Desenho(Rf._estilo(), []), f = { id: "perfil-" + refId, D: D };
    if (!folhaPerfil(f, R, ar, { _A: A || null }, estado, avisos)) return { folhas: [], avisos: avisos, resumo: En.resumo(R) };
    var W = geo.papel.w, Hp = geo.papel.h;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n3(W) + 'mm" height="' + n3(Hp) + 'mm" viewBox="0 0 ' + n3(W) + " " + n3(Hp) + '" font-family="Arial, Helvetica, sans-serif"><rect x="0" y="0" width="' + n3(W) + '" height="' + n3(Hp) + '" fill="#fff"/>' + D.svg() + "</svg>";
    return { folhas: [{ id: f.id, svg: svg, areaDes: { x: ar.x, y: ar.y, w: ar.w, h: ar.h } }], avisos: avisos, resumo: En.resumo(R) };
  }

  var ElePranchasDet = { VERSAO: 1, folhas: folhas, detalheCaixa: detalheCaixa, caixaDoModelo: caixaDoModelo, perfilDesenho: perfilDesenho, itensDoProjeto: itensDoProjeto, SEQUENCIA: SEQUENCIA };
  global.ElePranchasDet = ElePranchasDet;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePranchasDet;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
