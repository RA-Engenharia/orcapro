/* =====================================================================
 * folhanorma.js — A FOLHA NAS NORMAS NOVAS (motor puro, sem tela)
 *
 * Margens, dobras, malha, marcas, carimbo de 180 mm e a assinatura do
 * NativBIM. Os números estão no js/folhanormadados.js, com fonte e nível.
 *
 * COMO LIGA: o conjunto de folhas ganha o campo `norma` (js/prancha.js). SEM
 * ele, ou com `ativa:false`, nada aqui roda e a folha sai como sempre saiu.
 * ⚠ É isso que faz o projeto antigo abrir idêntico. Não ligar por padrão ao
 *   normalizar um registro: quem ligou foi a pessoa, ou o projeto nasceu agora.
 *
 * UMA LISTA SÓ PARA AS TRÊS SAÍDAS: `elementos()` devolve linhas e textos em mm
 * de papel (y para baixo), e a tela, o PDF e o DXF desenham a MESMA lista.
 * Desenhar a marca de dobra em cada saída foi como o carimbo já saiu diferente
 * no DXF uma vez.
 *
 *   dobras(papel, perfil)                     painéis e posições das dobras
 *   geometria({ papel, modelo, margens, norma })
 *   elementos(pr, folha, geo, o)              { linhas, textos, qr, guia, avisos }
 *   carimboCompacto(o)                        o carimbo de 180 × 84 do A3 e do A4
 *   conferir(geo)                             a conferência automática
 *   dobrada(papel, perfil)                    o que fica na face depois de dobrar
 *   svg(el, o) · miniatura(geo) · svgDobrada(...)
 * ===================================================================== */
(function (global) {
  'use strict';
  function D() { return global.FolhaNormaDados || (typeof require === 'function' ? require('./folhanormadados.js') : null); }
  function txt(v) { return v == null ? '' : String(v); }
  function num(v, d) { var n = +v; return v !== null && v !== '' && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function soma(l) { return l.reduce(function (s, v) { return s + v; }, 0); }

  /* ------------------------------------------------------------ o registro */
  var LIGA = ['dobra', 'centro', 'malha', 'corte', 'escala'];
  function padrao(tipo) { return normalizar({ tipo: tipo, ativa: true }); }
  /* lista branca: só o que o motor conhece. null = a prancha não usa a norma nova (registro antigo) */
  /* o jeito da parede cortada (as cores moram em js/desenho2d.js, PAREDES_FOLHA; o primeiro é o padrão) */
  var PAREDES = ['cinza', 'lisa', 'preta', 'branca'];
  function normalizar(n) {
    if (!n || typeof n !== 'object') return null;
    var d = D(), o = { v: txt(n.v) || d.versao, ativa: n.ativa !== false, tipo: d.tipos[n.tipo] ? n.tipo : 'executivo', perfil: n.perfil === 'A' || n.perfil === 'B' ? n.perfil : d.dobra.padrao };
    LIGA.forEach(function (k) { o[k] = n[k] !== false; });
    if (n.guia === true) o.guia = true;
    if (PAREDES.indexOf(n.parede) > 0) o.parede = n.parede;   /* ausente = "cinza", o padrão: o registro de quem não mexeu fica igual */
    if (n.assinatura === true || n.assinatura === false) o.assinatura = n.assinatura;   /* ausente = o padrão do tipo da folha */
    var q = n.qr || {}, dest = d.qr.destinos[q.destino] ? q.destino : (q.destino === '' ? '' : 'site');
    o.qr = { destino: dest };
    if (/^https:\/\/[^\s"<>]{4,300}$/.test(txt(q.url))) o.qr.url = txt(q.url);   /* só o modelo 3D: o endereço da placa publicada */
    return o;
  }
  /* projeto novo nasce na norma nova. ⚠ Obra que já tem folha montada no padrão de antes continua nele: um conjunto novo no meio do projeto sairia com
     outra margem e outro carimbo. As folhas geradas (imagem inteira) não contam: o quadro delas é o do próprio gerador */
  function paraConjuntoNovo(regs) {
    var antigo = (regs || []).some(function (r) { return r && !r.norma && (r.folhas || []).some(function (f) { return f && !f.imagemInteira && (f.blocos || []).length; }); });
    return antigo ? null : padrao();
  }
  function ativa(pr) { var n = pr && pr.norma ? normalizar(pr.norma) : null; return n && n.ativa ? n : null; }
  /* a conta que tirou os créditos do produto dos documentos (⚙ Empresa) é conta de marca própria: a assinatura nasce desligada */
  function marcaPropria() { try { var E = global.Empresa; return !!(E && E.docsCfg && E.docsCfg().creditos === false); } catch (e) { return false; } }
  /* ⚠ BLOQUEADA ganha de tudo, inclusive de `assinatura:true` gravado antes de a folha virar PSCIP */
  function assinaturaLigada(n, propria) {
    var t = D().tipos[n.tipo]; if (t.assinatura === 'bloqueada') return false;
    if (n.assinatura === true || n.assinatura === false) return n.assinatura;
    return t.assinatura === 'ligada' && !propria;
  }

  /* ------------------------------------------------------------- as dobras */
  /* painéis da largura w, da esquerda para a direita.
     A conta que manda: dobrada em sanfona a partir da direita, a borda esquerda tem de parar a 210 mm da direita, com a
     furação para fora. Daí sai tudo: os pares de painéis iguais se anulam e o resto vai em dois painéis iguais. */
  function paineis(w, perfil) {
    var d = D().dobra, p = d.perfis[perfil] || d.perfis[d.padrao], P = p.painel;
    if (w <= d.encadernado + 20) return [w];
    if (w < d.encadernado + 2 * p.ultimo) {   /* folha estreita (A3): três painéis, ou dois quando não cabe */
      var resto = w - p.ultimo, meio = (resto - p.dif) / 2;
      return meio >= d.painelMinimo ? [meio + p.dif, meio, p.ultimo] : [resto, p.ultimo];
    }
    var pares = Math.floor((w - d.encadernado) / (2 * P)), sobra = w - d.encadernado - pares * 2 * P, out = [d.encadernado], i;
    if (sobra > 0 && sobra / 2 < d.painelMinimo) {
      /* a sobra viraria dois painéis de poucos milímetros (A2 no perfil A: 7 mm). O último par se divide em quatro:
         é de onde vêm os 121 · 96 · 96 · 96 · 185 da NBR 13142 */
      var w2 = w - (pares - 1) * 2 * P, e = (w2 - d.encadernado) / 2;
      out = [w2 - P - e - e / 2, e / 2, e / 2, e / 2, P];
      for (i = 0; i < pares - 1; i++) out.push(P, P);
      return out.map(r2);
    }
    if (sobra > 0) out.push(sobra / 2, sobra / 2);
    for (i = 0; i < pares; i++) out.push(P, P);
    return out;
  }
  /* alturas, de baixo para cima: 297 de cada vez. Sobrando menos de 10 mm (o 1 mm do A0 em pé) o último fica com ele */
  function alturas(h) {
    var H = D().dobra.altura, out = [], r = h;
    while (r > H + D().dobra.folgaTopo) { out.push(H); r = r2(r - H); }
    out.push(r); return out;
  }
  function dobras(papel, perfil) {
    var hz = paineis(papel.w, perfil), vt = alturas(papel.h), xs = [], ys = [], a = 0, i, d = D().dobra, tri = null;
    for (i = 0; i < hz.length - 1; i++) { a += hz[i]; xs.push(r2(a)); }
    for (i = 0, a = 0; i < vt.length - 1; i++) { a += vt[i]; ys.push(r2(papel.h - a)); }   /* y de cima para baixo, como o papel */
    /* dobra triangular do canto de cima à esquerda: tira a folha de cima da furação. Só existe quando há dobra na altura */
    if (ys.length && hz.length > 1) tri = { x: Math.min(d.triangulo, r2(hz[0] / 2)), y: r2(papel.h - d.altura) };
    return { perfil: perfil, horizontais: hz, verticais: vt, xs: xs, ys: ys, triangular: tri, somaH: r2(soma(hz)), somaV: r2(soma(vt)) };
  }
  /* A FOLHA DOBRADA: a sanfona da direita para a esquerda, com o painel do carimbo por cima. Devolve as faixas do papel que
     ficam à vista na face A4 (x da folha → x da face) */
  function dobrada(papel, perfil) {
    var b = dobras(papel, perfil), hz = b.horizontais, cam = [], x = 0, sent = -1, dir = papel.w, i;
    for (i = hz.length - 1; i >= 0; i--) {   /* cada painel: de onde a onde fica depois de dobrado (0 = borda direita da face) */
      var a0 = x, a1 = x + sent * hz[i];
      cam.push({ de: Math.min(a0, a1), ate: Math.max(a0, a1), folhaX: r2(dir - hz[i]), w: hz[i], frente: sent < 0 });
      x = a1; sent = -sent; dir -= hz[i];
    }
    var esq = Math.min.apply(null, cam.map(function (c) { return c.de; })), larg = r2(-esq), alt = b.verticais[0], faixas = [], vista = 0;
    cam.forEach(function (c) {   /* a primeira camada tapa as outras; o que sobra para a esquerda é o que aparece */
      if (c.de >= vista - 1e-6) return;
      var ate = Math.min(c.ate, vista), w = r2(ate - c.de);
      faixas.push({ x: r2(c.de - esq), w: w, folhaX: c.frente ? c.folhaX : r2(c.folhaX + c.w - w), frente: c.frente, painel: c.w });
      vista = c.de;
    });
    return { w: larg, h: alt, faixas: faixas, topo: r2(papel.h - alt), encaderna: Math.abs(cam[cam.length - 1].de - esq) < 0.01 && cam[cam.length - 1].frente };
  }

  /* ----------------------------------------------------------- a geometria */
  function compacta(papel) { return Math.min(papel.w, papel.h) < D().legenda.compactaAbaixoDe; }
  function tipoQr(n) { return !!(D().tipos[n.tipo].qr && n.qr.destino); }
  function decorar(geo, n) {
    var p = geo.papel, q = D().quadro;
    geo.letraNotas = Math.round(D().textos.minimo / ALT * 72 / 25.4 * 10) / 10;   /* corpo, em pontos, da maiúscula de 2,5 mm */
    geo.norma = n; geo.linhaQuadro = Math.min(p.w, p.h) >= q.grandeDesde ? q.grande : q.outros;
    return geo;
  }
  /* o = { papel, modelo: 'RA'|'simples', margens: {esquerda, demais}, norma } */
  function geometria(o) {
    var d = D(), p = o.papel, n = o.norma, mg = o.margens || {}, me = num(mg.esquerda, d.margens.esquerda), m = num(mg.demais, d.margens.demais);
    var M = { x: me, y: m, w: r2(p.w - me - m), h: r2(p.h - 2 * m) }, L = d.legenda, peq = compacta(p);
    /* papel personalizado mais estreito que a legenda: ela encolhe inteira, e a conferência acusa */
    var k = M.w < L.largura ? M.w / L.largura : 1;
    var H = peq ? L.alturaCompacta : o.modelo === 'RA' ? L.alturaCheia : Math.round(Math.min(150, Math.max(L.alturaCompacta, p.h * 0.25)));
    var W = r2(L.largura * k), car = { x: r2(p.w - m - W), y: r2(p.h - m - H * k), w: W, h: r2(H * k), k: k };
    var g = { papel: p, colW: W, modelo: o.modelo === 'RA' ? 'RA' : 'simples', moldura: M, carimbo: car, compacto: peq && o.modelo === 'RA' };
    /* coluna à direita ou carimbo no pé: na folha deitada, o que deixar a MAIOR área de desenho (o A3 vai para o pé; o alongado baixo fica com a coluna) */
    var aCol = { x: me + 3, y: m + 3, w: r2(M.w - W - 6), h: r2(M.h - 6) }, aPe = { x: me + 3, y: m + 3, w: r2(M.w - 6), h: r2(M.h - car.h - 6) };
    var coluna = p.w > p.h && (!peq || aCol.w * aCol.h >= aPe.w * aPe.h), T = d.qr;
    if (coluna) {
      g.area = aCol; g.coluna = { x: car.x, y: m, w: W, h: M.h };
      if (tipoQr(n)) { g.qr = { x: r2(car.x + 4), y: r2(car.y - T.tamanho - 4), tam: T.tamanho, faixaY: r2(car.y - T.tamanho - 8) }; g.coluna.h = r2(M.h - T.tamanho - 8); }
    } else {
      g.semColuna = true; g.area = aPe; g.coluna = { x: car.x, y: car.y, w: W, h: car.h };
      /* ⚠ sem coluna, as notas do conjunto SUMIRIAM da folha: vão para a faixa à esquerda do carimbo */
      var lv = r2(car.x - me);
      if (lv >= 60) g.notas = { x: me, y: car.y, w: lv, h: car.h };
      if (tipoQr(n)) {
        if (g.compacto) g.qr = { x: r2(car.x + (L.largura - T.compacto - 2) * k), y: r2(car.y + (H - 74) * k), tam: r2(T.compacto * k), noCarimbo: true };
        else if (lv >= T.tamanho + 8) { g.qr = { x: r2(car.x - T.tamanho - 4), y: r2(car.y + car.h - T.tamanho - 8), tam: T.tamanho, faixaX: r2(car.x - T.tamanho - 8) }; if (g.notas) g.notas.w = r2(lv - T.tamanho - 8); }
      }
    }
    return decorar(g, n);
  }

  /* -------------------------------------------------------------- o QR code */
  function libQr() { try { if (typeof qrcode !== 'undefined') return qrcode; } catch (e) {} return global.qrcode || (typeof window === 'undefined' && typeof require === 'function' ? (function () { try { return require('./vendor/qrcode.min.js'); } catch (e) { return null; } })() : null); }
  function endereco(n, empresa) {
    var E = empresa || {}, q = n.qr || {}, s;
    if (q.destino === 'modelo3d') return txt(q.url);
    if (q.destino === 'whatsapp') { s = txt(E.whatsapp).replace(/\D+/g, ''); if (s.length < 10) return ''; return 'https://wa.me/' + (s.length <= 11 ? '55' + s : s); }
    s = txt(E.site).trim(); if (!s) return '';
    return /^https?:\/\//i.test(s) ? s : 'https://' + s;
  }
  /* → { x, y, tam, url, rotulo, n, faixas:[{x,y,w}] } em módulos, ou null: campo vazio no cadastro não imprime */
  function qrDaFolha(geo, empresa) {
    if (!geo || !geo.qr || !geo.norma) return null;
    var url = endereco(geo.norma, empresa), lib = url ? libQr() : null; if (!lib) return null;
    var q; try { q = lib(0, 'M'); q.addData(url); q.make(); } catch (e) { return null; }
    var N = q.getModuleCount(), fx = [], y, x, ini;
    for (y = 0; y < N; y++) for (x = 0, ini = -1; x <= N; x++) { var esc0 = x < N && q.isDark(y, x); if (esc0 && ini < 0) ini = x; if (!esc0 && ini >= 0) { fx.push({ x: ini, y: y, w: x - ini }); ini = -1; } }
    return { x: geo.qr.x, y: geo.qr.y, tam: geo.qr.tam, url: url, rotulo: D().qr.destinos[geo.norma.qr.destino], noCarimbo: !!geo.qr.noCarimbo, n: N, faixas: fx };
  }

  /* --------------------------------------------------- o que vai na margem */
  function letra(i) {   /* A…Z sem I e O; depois do Z vem AA, AB… */
    var L = 'ABCDEFGHJKLMNPQRSTUVWXYZ', s = ''; i++;
    while (i > 0) { var r = (i - 1) % L.length; s = L.charAt(r) + s; i = Math.floor((i - 1) / L.length); }
    return s;
  }
  function larg(s, h, ng) { var P = global.Prancha; return P && P.largTexto ? P.largTexto(s, h, ng) : txt(s).length * h * 0.85; }
  /* os trechos livres de uma margem horizontal (as marcas de dobra cortam a faixa de fora) */
  function trechos(geo, obst, folga) {
    var ini = 13, fim = geo.papel.w - 13, L = [ini - folga].concat(obst.slice().sort(function (a, b) { return a - b; }), [fim + folga]), out = [], i;
    for (i = 0; i + 1 < L.length; i++) { var a = L[i] + folga, b = L[i + 1] - folga; if (b > a) out.push([a, b]); }
    return out;
  }
  function obstaculos(geo, n, topo) {
    if (!n.dobra) return [];
    var b = dobras(geo.papel, n.perfil), o = b.xs.slice();
    if (topo && b.triangular) o.push(b.triangular.x, b.triangular.x - 5);
    return o;
  }
  function nomeDoFormato(p) { var F = { '841x1189': 'A0', '594x841': 'A1', '420x594': 'A2', '297x420': 'A3', '210x297': 'A4' }; return F[Math.min(p.w, p.h) + 'x' + Math.max(p.w, p.h)] || p.w + ' × ' + p.h; }
  var ESC_LARG = 116;   /* 100 mm da escala + o rótulo */
  function lugarEscala(geo, n) {
    var c = geo.papel.w / 2, mel = null;
    trechos(geo, obstaculos(geo, n, true), 3).forEach(function (t) {
      if (t[1] - t[0] < ESC_LARG) return;
      var x = Math.max(t[0], Math.min(t[1] - ESC_LARG, c - ESC_LARG / 2)), dist = Math.abs(x + ESC_LARG / 2 - c);
      if (!mel || dist < mel.dist - 1e-6) mel = { x: r2(x), dist: dist };
    });
    return mel;
  }
  /* um lugar livre na margem de cima, na faixa de fora: os links do PDF interativo ("Índice de folhas", "Camadas") iam em
     cima dos números da malha. `depois` = não começar antes deste x. Sem lugar, volta -1 e o link não sai
     (no A4 os modos de camada caíam em cima da escala de 100 mm; eles continuam na página do índice) */
  function vagaTopo(geo, largura, depois) {
    var n = geo.norma, e = n.escala ? lugarEscala(geo, n) : null, ob = obstaculos(geo, n, true), ini = num(depois, 13), i, t = trechos(geo, ob, 3), x;
    for (i = 0; i < t.length; i++) {
      x = Math.max(t[i][0], ini);
      if (e && x < e.x + ESC_LARG + 3 && x + largura > e.x - 3) x = e.x + ESC_LARG + 3;
      if (x + largura <= t[i][1]) return r2(x);
    }
    return -1;
  }
  function assinaturaTexto(geo, o) {
    var a = D().assinatura, at = o && o.assinatura || a, partes = [a.texto, txt(at.site), txt(at.instagram)].filter(function (s) { return !!s; }), n = geo.norma;
    var t = trechos(geo, obstaculos(geo, n, false), 3).map(function (q) { return [Math.max(q[0], geo.moldura.x), Math.min(q[1], geo.papel.w - 40)]; });
    while (partes.length) {   /* não cabe inteira: sai o Instagram, depois o site; a letra nunca desce de 2,5 mm */
      var s = partes.join(' · '), w = larg(s, a.altura), i;
      for (i = 0; i < t.length; i++) if (t[i][1] - t[i][0] >= w) return { s: s, x: r2(t[i][0]), w: r2(w) };
      partes.pop();
    }
    return null;
  }

  /* o = { empresa, marcaPropria, assinatura: { site, instagram } (testes e amostras) } */
  function elementos(pr, folha, geo, o) {
    o = o || {};
    var n = geo && geo.norma, d = D(), R = { linhas: [], textos: [], qr: null, guia: [], avisos: [] }; if (!n) return R;
    var P = geo.papel, M = geo.moldura, dir = r2(M.x + M.w), base = r2(M.y + M.h), fm = d.faixaMalha, b = dobras(P, n.perfil), cx = P.w / 2, cy = P.h / 2;
    function ln(x1, y1, x2, y2, e, c, tr) { if (Math.abs(x1 - x2) + Math.abs(y1 - y2) > 0.05) R.linhas.push({ x1: r2(x1), y1: r2(y1), x2: r2(x2), y2: r2(y2), e: e, c: c, tr: tr || null }); }
    function tx(s, x, y, h, al, c, cor) { R.textos.push({ s: s, x: r2(x), y: r2(y), h: h, al: al || 'E', c: c, cor: cor || '#111' }); }

    /* DOBRA: só entre a borda do papel e o quadro. No mesmo lugar da marca de centro (A1: 297 é o meio dos 594) a dobra fica
       com a metade de fora e o centro com a de dentro, senão o traço grosso esconde a dobra */
    if (n.dobra) {
      var e0 = d.dobra.pena, tr = d.dobra.tracejado, C = 'FOLHA-DOBRA';
      b.xs.forEach(function (x) { var f = n.centro && Math.abs(x - cx) < 0.6 ? fm : 0; ln(x, 0, x, M.y - f, e0, C, tr); ln(x, base + f, x, P.h, e0, C, tr); });
      b.ys.forEach(function (y) { var f = n.centro && Math.abs(y - cy) < 0.6 ? fm : 0; ln(0, y, M.x - f, y, e0, C, tr); ln(dir + f, y, P.w, y, e0, C, tr); });
      if (b.triangular) {   /* a diagonal só aparece nos dois pedaços dela que caem na margem */
        var t = b.triangular, H = t.y, xEm = function (y) { return t.x * (1 - y / H); }, yEm = function (x) { return H * (1 - x / t.x); };
        if (M.y > 0) ln(t.x, 0, xEm(M.y), M.y, e0, C, tr);
        if (M.x > 0 && M.x < t.x) ln(M.x, yEm(M.x), 0, H, e0, C, tr);
      }
      if (n.guia) {
        b.xs.forEach(function (x) { R.guia.push({ x1: x, y1: 0, x2: x, y2: P.h }); });
        b.ys.forEach(function (y) { R.guia.push({ x1: 0, y1: y, x2: P.w, y2: y }); });
        if (b.triangular) R.guia.push({ x1: b.triangular.x, y1: 0, x2: 0, y2: b.triangular.y });
      }
    }
    /* CENTRO: começa na malha e entra 10 mm no quadro, menos onde há carimbo, notas ou coluna */
    if (n.centro) {
      var ce = d.centro.pena, de = d.centro.dentro, c0 = geo.carimbo, col = geo.semColuna ? null : geo.coluna;
      var dentroX = function (x, y) { return (x > c0.x - 1 && y > c0.y - 1) || (col && x > col.x - 1) || (geo.semColuna && geo.notas && y > c0.y - 1); };
      ln(cx, M.y - fm, cx, M.y + (dentroX(cx, M.y) ? 0 : de), ce, 'FOLHA-CENTRO');
      ln(cx, base - (dentroX(cx, base - 1) ? 0 : de), cx, base + fm, ce, 'FOLHA-CENTRO');
      ln(M.x - fm, cy, M.x + (dentroX(M.x, cy) ? 0 : de), cy, ce, 'FOLHA-CENTRO');
      ln(dir - (dentroX(dir - 1, cy) ? 0 : de), cy, dir + fm, cy, ce, 'FOLHA-CENTRO');
    }
    /* MALHA: campos de 50 mm a partir do centro; o campo da ponta fica com o que sobrar */
    if (n.malha && M.y >= fm && M.x >= fm) {
      var cp = d.malha.campo, hT = d.malha.texto, mt = 3,   /* o meio da letra a 3 mm do quadro: a 2,5 o M encostava no traço de 1 mm do A1 */
         em = d.malha.pena, nx = 2 * Math.max(1, Math.round(cx / cp)), ny = 2 * Math.max(1, Math.round(cy / cp)), a4 = Math.max(P.w, P.h) <= 297 && Math.min(P.w, P.h) <= 210;
      var lim = function (c, k, i, a, z) { return i === 0 ? a : i === k ? z : c + (i - k / 2) * cp; };
      var fuga = function (v, meia, dob) { var q = v; if (n.dobra) dob.forEach(function (f) { if (Math.abs(q - f) < meia + 1) q = q <= f ? f - meia - 1 : f + meia + 1; }); return q; };
      var i, a, z, v;
      for (i = 0; i < nx; i++) {
        a = lim(cx, nx, i, M.x, dir); z = lim(cx, nx, i + 1, M.x, dir);
        if (i && !(n.centro && i === nx / 2)) { ln(a, M.y - fm, a, M.y, em, 'FOLHA-MALHA'); if (!a4) ln(a, base, a, base + fm, em, 'FOLHA-MALHA'); }
        if (z - a < 6) continue;
        v = fuga((a + z) / 2, larg(String(i + 1), hT) / 2, b.xs);
        tx(String(i + 1), v, M.y - mt + hT / 2, hT, 'C', 'FOLHA-MALHA'); if (!a4) tx(String(i + 1), v, base + mt + hT / 2, hT, 'C', 'FOLHA-MALHA');
      }
      for (i = 0; i < ny; i++) {
        a = lim(cy, ny, i, M.y, base); z = lim(cy, ny, i + 1, M.y, base);
        if (i && !(n.centro && i === ny / 2)) { ln(dir, a, dir + fm, a, em, 'FOLHA-MALHA'); if (!a4) ln(M.x - fm, a, M.x, a, em, 'FOLHA-MALHA'); }
        if (z - a < 6) continue;
        v = fuga((a + z) / 2, hT / 2, b.ys) + hT / 2;
        tx(letra(i), dir + mt, v, hT, 'C', 'FOLHA-MALHA'); if (!a4) tx(letra(i), M.x - mt, v, hT, 'C', 'FOLHA-MALHA');
      }
      if (P.h - base >= 9) { var idF = nomeDoFormato(P), hI = d.identificacao.texto; tx(idF, P.w - 13 - larg(idF, hI), P.h - 1.7, hI, 'E', 'FOLHA-MALHA'); }   /* o formato no canto de baixo, à direita */
    }
    if (n.corte) {
      var lc = d.corte.lado, ec = d.corte.pena, m0 = ec / 2;
      [[0, 0, 1, 1], [P.w, 0, -1, 1], [0, P.h, 1, -1], [P.w, P.h, -1, -1]].forEach(function (q) { ln(q[0], q[1] + q[3] * m0, q[0] + q[2] * lc, q[1] + q[3] * m0, ec, 'FOLHA-CORTE'); ln(q[0] + q[2] * m0, q[1], q[0] + q[2] * m0, q[1] + q[3] * lc / 2, ec, 'FOLHA-CORTE'); });
    }
    if (n.escala && M.y >= 9) {
      var le = lugarEscala(geo, n), yb = M.y - fm - 1.2, ee = d.escala.pena, s1;
      if (!le) R.avisos.push('A escala de referência de 100 mm não cabe entre as dobras desta folha.');
      else {
        ln(le.x, yb, le.x + d.escala.comprimento, yb, ee, 'FOLHA-ESCALA');
        for (s1 = 0; s1 <= d.escala.comprimento; s1 += d.escala.passo) ln(le.x + s1, yb, le.x + s1, yb - (s1 % 50 ? 1.4 : 2.4), ee, 'FOLHA-ESCALA');
        tx('100 mm', le.x + d.escala.comprimento + 1.8, yb, 2.5, 'E', 'FOLHA-ESCALA');
        R.escala = { x: le.x, y: yb, w: d.escala.comprimento };
      }
    }
    /* ASSINATURA: na faixa de fora da margem de baixo, entre duas marcas de dobra */
    if (P.h - base >= 9 && assinaturaLigada(n, o.marcaPropria !== undefined ? o.marcaPropria : marcaPropria())) {
      var as = assinaturaTexto(geo, o);
      if (as) { tx(as.s, as.x, P.h - 1.7, d.assinatura.altura, 'E', 'FOLHA-ASSINATURA', d.assinatura.cor); R.assinatura = as; }
      else R.avisos.push('A assinatura não cabe na margem desta folha.');
    }
    R.qr = qrDaFolha(geo, o.empresa);
    if (R.qr && !R.qr.noCarimbo) {
      if (geo.qr.faixaY !== undefined) { ln(geo.coluna.x, geo.qr.faixaY, dir, geo.qr.faixaY, 0.35, 'FOLHA-QR'); tx(R.qr.rotulo, R.qr.x + R.qr.tam + 4, R.qr.y + 8, 3.5, 'E', 'FOLHA-QR'); tx('Aponte a câmera do celular', R.qr.x + R.qr.tam + 4, R.qr.y + 13, 2.5, 'E', 'FOLHA-QR'); }
      else tx({ site: 'SITE', whatsapp: 'WHATSAPP', modelo3d: 'MODELO 3D' }[n.qr.destino], R.qr.x + R.qr.tam / 2, R.qr.y + R.qr.tam + 4.5, 2.5, 'C', 'FOLHA-QR');
    }
    /* a linha da coluna para 2 mm antes do carimbo (ou da faixa do QR): fecha o pedaço que falta */
    if (!geo.semColuna && geo.coluna && !geo.modeloConta) ln(geo.coluna.x, (geo.qr ? geo.qr.faixaY : geo.carimbo.y) - 2, geo.coluna.x, geo.carimbo.y, 0.35, 'FOLHA-COLUNA');
    return R;
  }

  /* a "tinta" dos dois carimbos da norma: mm do carimbo, y de baixo para cima. ⚠ nenhum texto sai abaixo do mínimo: o que não
     cabe é CORTADO com "…" e vai para `cortados`, que o painel da folha mostra. Encolher até caber é o que imprimia letra de 1,4 mm */
  function tinta(o, H0) {
    var car = o.car, k = car.k || 1, W0 = D().legenda.largura, MIN = D().textos.minimo;
    var out = { x: car.x, y: car.y, w: car.w, h: car.h, k: k, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], cortados: [], dados: o.d };
    function X(x) { return r2(x * k); }
    function Yt(y) { return r2((H0 - y) * k); }
    function ln(x1, y1, x2, y2, c) { out.linhas.push({ x1: X(x1), y1: Yt(y1), x2: X(x2), y2: Yt(y2), camada: c || 'RA-CARIMBO-LINHA' }); }
    function tx(s, x, y, h, q) {
      q = q || {}; s = txt(s); if (!s && !q.param) return;
      var hh = h, w = q.wmax || 0;
      if (w && o.largTexto(s, hh, q.negrito) > w) { hh = Math.max(MIN, o.cabe(s, h, w, q.negrito)); if (o.largTexto(s, hh, q.negrito) > w) { out.cortados.push(q.campo || s); while (s.length > 1 && o.largTexto(s + '…', hh, q.negrito) > w) s = s.slice(0, -1); s = s.replace(/\s+$/, '') + '…'; } }
      out.textos.push({ s: s, x: X(x), y: Yt(y), h: r2(hh * k), al: q.al || 'E', camada: q.camada || 'RA-CARIMBO-TEXTO', negrito: !!q.negrito, destaque: !!q.destaque, param: q.param || '', campo: q.campo || '' });
    }
    function rot(s, x, y) { tx(s, x, y, MIN, { camada: 'RA-CARIMBO-ROTULO', campo: 'rotulo' }); }
    function zona(c, x0, y0, x1, y1) { out.zonas.push({ campo: c, x: X(x0), y: Yt(y1), w: X(x1 - x0), h: X(y1 - y0) }); }
    out.retangulos.push({ x: 0, y: 0, w: X(W0), h: X(H0), camada: 'RA-CARIMBO-MOLDURA' });
    return { out: out, X: X, Yt: Yt, ln: ln, tx: tx, rot: rot, zona: zona };
  }

  /* o carimbo CHEIO na norma (A2 para cima): os mesmos campos do gabarito 180 × 115, com toda letra a 2,5 mm ou mais. No de 115
   * havia letra de 1,4 a 2,2 mm; para caber, a altura foi para legenda.alturaCheia e a largura continua 180. As contas de cada
   * faixa são de baixo para cima e somam a altura: 12 + 12 + 28 + 25 + 29 + 9 + 22 = 137. */
  function carimboCheio(o) {
    var H0 = D().legenda.alturaCheia, q0 = tinta(o, H0), out = q0.out, X = q0.X, Yt = q0.Yt, ln = q0.ln, tx = q0.tx, rot = q0.rot, zona = q0.zona, d = o.d, W0 = D().legenda.largura, MIN = D().textos.minimo, MD = 'RA-CARIMBO-MOLDURA', RT = 'RA-CARIMBO-ROTULO';
    var med = function (s) { return o.largTexto(s, MIN); };
    /* 0–12: DATA | ESCALA | CÓDIGO DO DESENHO | FOLHA */
    [32, 64, 140].forEach(function (x) { ln(x, 0, x, 12); }); ln(0, 12, W0, 12, MD);
    [['DATA', 0, 32, d.data, 'SHEET_ISSUE_DATE', 'data', 3], ['ESCALA', 32, 64, d.escala, 'SHEET_SCALE', 'escala', 3], ['CÓDIGO DO DESENHO', 64, 140, d.codigo, 'SHEET_NUMBER', 'codigo', 3], ['FOLHA', 140, W0, d.folha, '', 'folha', 4.5]].forEach(function (q) {
      rot(q[0], q[1] + 1.2, 8.3); tx(q[3], (q[1] + q[2]) / 2 + (q[5] === 'folha' ? 3 : 0), q[5] === 'folha' ? 1.8 : 2.2, q[6], { al: 'C', wmax: q[2] - q[1] - (q[5] === 'folha' ? 8 : 2), param: q[4], campo: q[5] });
    });
    zona('data', 0, 0, 32, 7.5); zona('codigo', 64, 0, 140, 7.5);
    /* 12–24: CONTEÚDO DA PRANCHA */
    ln(0, 24, W0, 24, MD); rot('CONTEÚDO DA PRANCHA', 1.2, 20.3); tx(d.conteudo, 90, 14, 4, { al: 'C', wmax: 176, param: 'SHEET_NAME', campo: 'conteudo' }); zona('conteudo', 0, 12, W0, 19.5);
    /* 24–52: LOCAL e OBRA (até duas linhas: endereço comprido cortado não serve) e PROPRIETÁRIO */
    ln(0, 34.5, W0, 34.5); ln(0, 41.5, W0, 41.5); ln(0, 52, W0, 52, MD);
    rot('LOCAL', 1.2, 28); rot('PROPRIETÁRIO', 1.2, 36.7); rot('OBRA', 1.2, 45.5);
    var XV = 32, WV = W0 - XV - 2;
    [['local', 24], ['obra', 41.5]].forEach(function (q) {
      var v = txt(d[q[0]]);
      if (o.largTexto(v, 3) <= WV) tx(v, XV, q[1] + 3.8, 3, { wmax: WV, campo: q[0] });
      else linhasDe(v, WV, med, 2).forEach(function (s, j, L) { tx(s, XV, L.length > 1 ? q[1] + 6.1 - j * 4.1 : q[1] + 4, MIN, { wmax: WV, campo: q[0] }); });
    });
    tx(d.proprietario, XV, 36.5, 3, { wmax: WV, campo: 'proprietario' });
    zona('local', 30, 24, W0, 34.5); zona('proprietario', 30, 34.5, W0, 41.5); zona('obra', 30, 41.5, W0, 52);
    /* 52–77: assinaturas, com 11 mm livres para assinar. ⚠ nome e registro em linhas separadas, como no compacto */
    ln(90, 52, 90, 77); ln(0, 77, W0, 77); rot('RESPONSÁVEL TÉCNICO', 1.2, 73.3); rot('CONTRATANTE / PROPRIETÁRIO', 91.2, 73.3);
    ln(6, 61.3, 84, 61.3, RT); ln(96, 61.3, 174, 61.3, RT);
    var temReg = d.responsavel && d.registro;
    tx(temReg ? o.nomeRt : d.rt, 45, 57.5, MIN, { al: 'C', wmax: 87, campo: 'rt' }); if (temReg) tx(d.registro, 45, 53.6, MIN, { al: 'C', wmax: 87, campo: 'rt-registro' });
    linhasDe(d.contratante, 87, med, 2).forEach(function (s, j) { tx(s, 135, 57.5 - j * 3.9, MIN, { al: 'C', wmax: 87, campo: 'contratante' }); }); zona('contratante', 90, 52, W0, 61);
    /* 77–106: logo(s) e dados da empresa: nome e até cinco linhas; com três logos o e-mail e o telefone vão em linhas separadas */
    ln(0, 106, W0, 106);
    var nl = Math.max(0, Math.min(3, Math.round(num(o.logos, 0)))), xi = 4, i;
    for (i = 0; i < nl; i++) out.logos.push({ x: X(4 + i * 33.58), y: Yt(104), w: X(30.58), h: X(25) });
    if (nl) { xi = 4 + nl * 30.58 + (nl - 1) * 3 + 5; ln(xi - 2.5, 80, xi - 2.5, 103, 'RA-CARIMBO-DESTAQUE'); }
    var wd = W0 - xi - 2, L = [];
    tx(d.empresa ? d.empresa.toUpperCase() : '', xi, 99.2, 4.5, { camada: 'RA-CARIMBO-DESTAQUE', negrito: true, destaque: true, wmax: wd, campo: 'empresa' });
    if (d.cnpj) L.push(['CNPJ ' + d.cnpj, 'cnpj']);
    linhasDe(d.endereco, wd, med, 2).forEach(function (s) { L.push([s, 'endereco']); });
    (med(txt(d.contato)) <= wd ? [txt(d.contato)] : txt(d.contato).split(/\s*\|\s*/)).forEach(function (s) { if (s) L.push([s, 'contato']); });
    var passo = L.length > 3 ? 4.1 : 5; L.slice(0, 5).forEach(function (q, j) { tx(q[0], xi, (L.length > 3 ? 94.5 : 93) - j * passo, MIN, { wmax: wd, campo: q[1] }); });
    /* 106–115: o aviso de propriedade em duas linhas, em caixa baixa (em caixa alta não cabe a 2,5 mm) */
    ln(0, 115, W0, 115);
    linhasDe(avisoBaixo(d), 176, med, 2).forEach(function (s, j, A) { tx(s, 90, A.length > 1 ? 111.3 - j * 3.9 : 109.3, MIN, { al: 'C', camada: RT, wmax: 177, campo: 'aviso' }); });
    /* 115–137: revisões, cabeçalho e três linhas de 5,5 */
    [120.5, 126, 131.5].forEach(function (y) { ln(0, y, W0, y); });
    var COLS = [[0, 'REV'], [11, 'DESCRIÇÃO'], [117, 'DATA'], [138, 'EXEC'], [151, 'VER'], [164, 'APROV']], lim = COLS.map(function (q) { return q[0]; }).concat([W0]);
    COLS.forEach(function (q, j) { if (j) ln(q[0], 115, q[0], H0); tx(q[1], (q[0] + lim[j + 1]) / 2, 133, MIN, { al: 'C', camada: RT, negrito: true, campo: 'rotulo' }); });
    [127.5, 122, 116.5].forEach(function (y, j) {
      var r = d.revisoes[j]; if (!r) return;
      function pm(b) { return r.atual ? b : ''; }
      /* nome inteiro não cabe na coluna de 13 mm: entram as iniciais, como se rubrica a tabela */
      function quem(s, w) { s = txt(s); return o.largTexto(s, MIN) <= w ? s : iniciais(s); }
      tx(r.rev, 5.5, y, MIN, { al: 'C', wmax: 10, campo: 'rev' });
      tx(r.desc, 12.5, y, MIN, { wmax: 103.5, campo: 'rev-desc' });
      tx(r.data, 127.5, y, MIN, { al: 'C', wmax: 20, campo: 'rev-data' });
      tx(quem(r.exec, 12), 144.5, y, MIN, { al: 'C', wmax: 12, param: pm('SHEET_DRAWN_BY'), campo: 'rev-exec' });
      tx(quem(r.ver, 12), 157.5, y, MIN, { al: 'C', wmax: 12, param: pm('SHEET_CHECKED_BY'), campo: 'rev-ver' });
      tx(quem(r.aprov, 15), 172, y, MIN, { al: 'C', wmax: 15, param: pm('SHEET_APPROVED_BY'), campo: 'rev-aprov' });
    });
    return out;
  }
  function carimbo(o) { return o.compacto ? carimboCompacto(o) : carimboCheio(o); }
  function iniciais(s) { return txt(s).split(/\s+/).filter(function (p) { return p && !/^(da|de|do|das|dos|e)$/i.test(p); }).map(function (p) { return p.charAt(0).toUpperCase(); }).join('').slice(0, 4); }
  /* quebra em até `max` linhas; o que sobra vai todo na última, que o tx() corta com "…" e avisa */
  function linhasDe(s, w, med, max) { var L = txt(s) ? quebrar(s, w, med) : []; return L.length <= max ? L : L.slice(0, max - 1).concat([L.slice(max - 1).join(' ')]); }

  /* ----------------------------------------------- o carimbo compacto 180 × 84
   * As mesmas primitivas do carimboRA (js/prancha.js), com os mesmos `campo` e `param`: o editor clica, a tela, o PDF e o DXF
   * desenham sem saber qual dos dois é. Nenhum texto abaixo de 2,5 mm: o que não cabe é CORTADO com "…" e avisado em
   * `cortados`, em vez de encolher até ninguém ler. A tabela de revisões não cabe: fica a revisão atual.
   * o = { d: dadosCarimbo, car, logos, cabe, largTexto, campos: {art, fase, disciplina}, qr } */
  function carimboCompacto(o) {
    var q0 = tinta(o, D().legenda.alturaCompacta), out = q0.out, X = q0.X, Yt = q0.Yt, ln = q0.ln, tx = q0.tx, rot = q0.rot, zona = q0.zona, d = o.d, W0 = D().legenda.largura, MIN = D().textos.minimo, LT = 'RA-CARIMBO-LINHA', MD = 'RA-CARIMBO-MOLDURA', cp = o.campos || {};
    out.compacto = true;
    /* 0–10: DATA | ESCALA | CÓDIGO DO DESENHO | REV. | FOLHA */
    [30, 60, 124, 144].forEach(function (x) { ln(x, 0, x, 10); }); ln(0, 10, W0, 10, MD);
    var rv = d.revisoes[d.revisoes.length - 1] || {};
    [['DATA', 0, 30, d.data, 'SHEET_ISSUE_DATE', 'data'], ['ESCALA', 30, 60, d.escala, 'SHEET_SCALE', 'escala'], ['CÓDIGO DO DESENHO', 60, 124, d.codigo, 'SHEET_NUMBER', 'codigo'], ['REV.', 124, 144, rv.rev, '', 'rev'], ['FOLHA', 144, 180, d.folha, '', 'folha']].forEach(function (q) {
      rot(q[0], q[1] + 1.2, 6.3); tx(q[3], (q[1] + q[2]) / 2, 1.5, 3, { al: 'C', wmax: q[2] - q[1] - 2, param: q[4], campo: q[5], negrito: q[5] === 'folha' });
    });
    zona('data', 0, 0, 30, 6); zona('codigo', 60, 0, 124, 6);
    /* 10–20: CONTEÚDO */
    ln(0, 20, W0, 20, MD); rot('CONTEÚDO DA PRANCHA', 1.2, 16.3); tx(d.conteudo, 90, 11.6, 3.5, { al: 'C', wmax: 176, param: 'SHEET_NAME', campo: 'conteudo', negrito: true }); zona('conteudo', 0, 10, W0, 16);
    /* 20–25: DISCIPLINA | FASE | ART/RRT · 25–40: LOCAL, PROPRIETÁRIO, OBRA */
    [[0, 'DISCIPLINA', 24, 78, cp.disciplina], [80, 'FASE', 91.5, 118, cp.fase], [120, 'ART/RRT', 137, 178.5, cp.art]].forEach(function (q) { if (q[0]) ln(q[0], 20, q[0], 25); rot(q[1], q[0] + 1.2, 21.2); tx(q[4], q[2], 21.2, MIN, { wmax: q[3] - q[2], campo: 'livre' }); });
    [25, 30, 35, 40].forEach(function (y) { ln(0, y, W0, y, y === 40 ? MD : LT); });
    [['LOCAL', 25, 'local'], ['PROPRIETÁRIO', 30, 'proprietario'], ['OBRA', 35, 'obra']].forEach(function (q) { rot(q[0], 1.2, q[1] + 1.2); tx(d[q[2]], 29, q[1] + 1.2, MIN, { wmax: 149, campo: q[2] }); zona(q[2], 27, q[1], W0, q[1] + 5); });
    /* 40–57: assinaturas. ⚠ nome e registro em linhas separadas: numa linha só, o nome comprido cortava o número do CREA */
    ln(90, 40, 90, 57); ln(0, 57, W0, 57); rot('RESPONSÁVEL TÉCNICO', 1.2, 53.6); rot('CONTRATANTE / PROPRIETÁRIO', 91.2, 53.6);
    ln(6, 48.2, 84, 48.2, 'RA-CARIMBO-ROTULO'); ln(96, 48.2, 174, 48.2, 'RA-CARIMBO-ROTULO');
    var temReg = d.responsavel && d.registro;
    tx(temReg ? o.nomeRt : d.rt, 45, 44.6, MIN, { al: 'C', wmax: 87, campo: 'rt' }); if (temReg) tx(d.registro, 45, 41.1, MIN, { al: 'C', wmax: 87, campo: 'rt-registro' });
    tx(d.contratante, 135, 44.6, MIN, { al: 'C', wmax: 87, campo: 'contratante' }); zona('contratante', 90, 40, W0, 48);
    /* 57–76: logo(s), empresa e QR (com 2 mm de branco em volta: sem ele o celular não lê) */
    ln(0, 76, W0, 76);
    var nl = Math.max(0, Math.min(3, Math.round(num(o.logos, 0)))), lw = nl > 1 ? 19 : 24, xi = 3, i, fim = o.qr ? W0 - D().qr.compacto - 5 : W0 - 1.5;
    for (i = 0; i < nl; i++) out.logos.push({ x: X(2.5 + i * (lw + 2)), y: Yt(74), w: X(lw), h: X(15) });
    if (nl) { xi = 2.5 + nl * (lw + 2) + 2.5; ln(xi - 2.2, 59, xi - 2.2, 74, 'RA-CARIMBO-DESTAQUE'); }
    tx(d.empresa ? d.empresa.toUpperCase() : '', xi, 70, 3.5, { camada: 'RA-CARIMBO-DESTAQUE', negrito: true, destaque: true, wmax: fim - xi, campo: 'empresa' });
    tx([d.cnpj ? 'CNPJ ' + d.cnpj : '', d.contato].filter(function (s) { return !!s; }).join('   |   '), xi, 65, MIN, { wmax: fim - xi, campo: 'contato' });
    tx(d.endereco, xi, 60.5, MIN, { wmax: fim - xi, campo: 'endereco' });
    /* 76–84: o aviso de propriedade, o mesmo do carimbo cheio, em caixa baixa e duas linhas (em caixa alta não cabe a 2,5 mm) */
    var av = avisoBaixo(d), l = quebrar(av, 176, function (s) { return o.largTexto(s, MIN); });
    l.slice(0, 2).forEach(function (s, j) { tx(s + (j === 1 && l.length > 2 ? '…' : ''), 90, l.length > 1 ? 80.7 - j * 3.7 : 78.8, MIN, { al: 'C', camada: 'RA-CARIMBO-ROTULO', wmax: 177, campo: 'aviso' }); });
    return out;
  }
  function avisoBaixo(d) { return 'As informações deste documento são propriedade ' + (d.empresa ? 'da ' + d.empresa : 'do autor do projeto') + ' e do contratante; é proibida a utilização fora da finalidade desta obra.'; }
  function quebrar(s, w, med) { var L = [], a = ''; txt(s).split(' ').forEach(function (p) { var t = a ? a + ' ' + p : p; if (a && med(t) > w) { L.push(a); a = p; } else a = t; }); if (a) L.push(a); return L; }

  /* ------------------------------------------------ a conferência automática */
  function conferir(geo) {
    var n = geo.norma, d = D(), P = geo.papel, M = geo.moldura, C = geo.carimbo, L = [], b;
    if (!n) return { ok: true, itens: [] };
    function it(id, ok, t) { L.push({ id: id, ok: !!ok, texto: t }); }
    function br(v) { return String(r2(v)).replace('.', ','); }
    it('margens', M.x === d.margens.esquerda && M.y === d.margens.demais && r2(P.w - M.x - M.w) === d.margens.demais, 'Margens: ' + br(M.x) + ' mm à esquerda e ' + br(M.y) + ' nas outras' + (M.x === d.margens.esquerda && M.y === d.margens.demais ? '' : ' (a norma pede ' + d.margens.esquerda + ' e ' + d.margens.demais + ')'));
    if (!geo.modeloConta) it('legenda', r2(C.w) === d.legenda.largura, 'Carimbo com ' + br(C.w) + ' mm de largura' + (r2(C.w) === d.legenda.largura ? '' : ' (a norma pede ' + d.legenda.largura + ')'));
    if (geo.modelo === 'simples') it('letras', false, 'O carimbo Simples tem letras menores que 2,5 mm. Use o carimbo RA nesta folha');
    if (!n.dobra) return { ok: L.every(function (q) { return q.ok; }), itens: L };
    b = dobras(P, n.perfil);
    it('soma', b.somaH === r2(P.w) && b.somaV === r2(P.h), 'Painéis: ' + b.horizontais.map(br).join(' + ') + ' = ' + br(b.somaH) + ' mm; altura ' + b.verticais.map(br).join(' + ') + ' = ' + br(b.somaV) + ' mm');
    var corta = b.xs.filter(function (x) { return x > C.x + 0.01 && x < C.x + C.w - 0.01; }), cortaY = b.ys.filter(function (y) { return y > C.y + 0.01 && y < C.y + C.h - 0.01; });
    it('carimbo', !corta.length && !cortaY.length, corta.length || cortaY.length ? 'A dobra corta o carimbo a ' + br(corta.length ? corta[corta.length - 1] - C.x : cortaY[0] - C.y) + ' mm da borda dele. Use o perfil recomendado.' : 'Nenhuma dobra passa por dentro do carimbo');
    var f = dobrada(P, n.perfil);
    it('face', f.w <= d.dobra.encadernado + 0.01 && f.h <= d.dobra.altura + d.dobra.folgaTopo, 'Dobrada fica com ' + br(f.w) + ' × ' + br(f.h) + ' mm');
    var fr = f.faixas[0]; it('carimboNaFace', C.x >= fr.folhaX - 0.01 && C.y >= f.topo - 0.01, C.x >= fr.folhaX - 0.01 && C.y >= f.topo - 0.01 ? 'O carimbo fica inteiro na face' : 'O carimbo não fica inteiro na face');
    return { ok: L.every(function (q) { return q.ok; }), itens: L };
  }

  /* -------------------------------------------------------------- desenhar */
  var ALT = 0.716;   /* altura da maiúscula ÷ corpo, a mesma do carimbo (Prancha.ALT_MAIUSCULA) */
  function svg(el, o) {
    o = o || {}; var s = [];
    el.linhas.forEach(function (l) { s.push('<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="#111" stroke-width="' + l.e + '"' + (l.tr ? ' stroke-dasharray="' + l.tr.join(' ') + '"' : '') + '/>'); });
    el.textos.forEach(function (t) { s.push('<text x="' + t.x + '" y="' + t.y + '" font-size="' + (Math.round(t.h / ALT * 1000) / 1000) + '" text-anchor="' + (t.al === 'C' ? 'middle' : 'start') + '" fill="' + t.cor + '">' + esc(t.s) + '</text>'); });
    if (el.qr && !el.qr.noCarimbo) s.push(svgQr(el.qr));   /* o do carimbo compacto é desenhado depois do carimbo */
    /* a guia inteira é da TELA: nunca vai para o PDF nem para o DXF */
    if (o.editor) el.guia.forEach(function (l) { s.push('<line data-pv-guia="1" x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="#1a6cb5" stroke-opacity="0.55" stroke-width="0.35" stroke-dasharray="6 3"/>'); });
    return s.join('');
  }
  function svgQr(q) {
    var u = q.tam / q.n, r3 = function (v) { return Math.round(v * 1000) / 1000; };
    return '<rect x="' + r3(q.x) + '" y="' + r3(q.y) + '" width="' + r3(q.tam) + '" height="' + r3(q.tam) + '" fill="#fff"/>' + q.faixas.map(function (f) { return '<rect x="' + r3(q.x + f.x * u) + '" y="' + r3(q.y + f.y * u) + '" width="' + r3(f.w * u) + '" height="' + r3(u * 1.02) + '" fill="#000"/>'; }).join('');
  }
  /* o QR como "raster" de retângulos: é o formato que o DXF já sabe gravar em SOLIDs (js/bimdxf.js rasterDxf) */
  function rasterQr(q) { return { ok: true, w: q.n, h: q.n, retangulos: q.faixas.map(function (f) { return { x: f.x, y: f.y, w: f.w, h: 1, rgb: 0 }; }) }; }

  /* MINIATURA do painel de propriedades: papel, quadro, carimbo e as dobras inteiras com a medida de cada painel */
  function miniatura(geo) {
    var n = geo.norma, P = geo.papel, M = geo.moldura, C = geo.carimbo, b = dobras(P, n.perfil), pad = P.w * 0.03, fs = Math.max(P.w, P.h) * 0.026, topo = n.dobra ? fs * 1.6 : 0, s = [], a = 0, e = Math.max(P.w, P.h) / 420;
    s.push('<rect x="0" y="0" width="' + P.w + '" height="' + P.h + '" fill="#fff" stroke="#8a97a6" stroke-width="' + r2(e) + '"/>');
    s.push('<rect x="' + M.x + '" y="' + M.y + '" width="' + M.w + '" height="' + M.h + '" fill="none" stroke="#111" stroke-width="' + r2(e * 1.6) + '"/>');
    if (!geo.semColuna) s.push('<line x1="' + geo.coluna.x + '" y1="' + M.y + '" x2="' + geo.coluna.x + '" y2="' + C.y + '" stroke="#111" stroke-width="' + r2(e) + '"/>');
    s.push('<rect data-fn-carimbo="1" x="' + C.x + '" y="' + C.y + '" width="' + C.w + '" height="' + C.h + '" fill="#cfe0ef" stroke="#00406A" stroke-width="' + r2(e * 1.2) + '"/><text x="' + r2(C.x + C.w / 2) + '" y="' + r2(C.y + C.h / 2 + fs * 0.4) + '" font-size="' + r2(fs) + '" text-anchor="middle" fill="#00406A">carimbo</text>');
    if (n.dobra) {
      b.xs.forEach(function (x) { s.push('<line data-fn-dobra="x" x1="' + x + '" y1="0" x2="' + x + '" y2="' + P.h + '" stroke="#1a6cb5" stroke-width="' + r2(e) + '" stroke-dasharray="' + r2(e * 6) + ' ' + r2(e * 3) + '"/>'); });
      b.ys.forEach(function (y) { s.push('<line data-fn-dobra="y" x1="0" y1="' + y + '" x2="' + P.w + '" y2="' + y + '" stroke="#1a6cb5" stroke-width="' + r2(e) + '" stroke-dasharray="' + r2(e * 6) + ' ' + r2(e * 3) + '"/>'); });
      if (b.triangular) s.push('<line x1="' + b.triangular.x + '" y1="0" x2="0" y2="' + b.triangular.y + '" stroke="#1a6cb5" stroke-width="' + r2(e) + '" stroke-dasharray="' + r2(e * 3) + ' ' + r2(e * 2) + '"/>');
      b.horizontais.forEach(function (w) { s.push('<text x="' + r2(a + w / 2) + '" y="' + r2(-fs * 0.45) + '" font-size="' + r2(fs) + '" text-anchor="middle" fill="#1a6cb5">' + String(r2(w)).replace('.', ',') + '</text>'); a += w; });
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" data-fn-mini="1" viewBox="' + r2(-pad) + ' ' + r2(-pad - topo) + ' ' + r2(P.w + 2 * pad) + ' ' + r2(P.h + 2 * pad + topo) + '" style="display:block;width:100%;max-height:190px;letter-spacing:normal;font-family:Arial,Helvetica,sans-serif">' + s.join('') + '</svg>';
  }
  /* a FACE da folha dobrada, recortada do desenho de verdade. `folhaSvg` = o miolo do SVG da folha (js/folhapdf.js), em mm */
  function svgDobrada(papel, perfil, folhaSvg, idp) {
    var f = dobrada(papel, perfil), id = idp || 'fnd', s = '<rect x="0" y="0" width="' + f.w + '" height="' + f.h + '" fill="#fff"/>', defs = '';
    f.faixas.slice().reverse().forEach(function (q, i) {
      if (q.frente) { defs += '<clipPath id="' + id + i + '"><rect x="' + q.x + '" y="0" width="' + q.w + '" height="' + f.h + '"/></clipPath>'; s += '<g clip-path="url(#' + id + i + ')"><g transform="translate(' + r2(q.x - q.folhaX) + ' ' + r2(-f.topo) + ')">' + folhaSvg + '</g></g>'; }
      if (q.x > 0) s += '<line x1="' + q.x + '" y1="0" x2="' + q.x + '" y2="' + f.h + '" stroke="#8a97a6" stroke-width="0.5"/>';
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" data-fn-face="1" viewBox="-3 -3 ' + r2(f.w + 6) + ' ' + r2(f.h + 6) + '" style="display:block;width:100%;letter-spacing:normal;font-family:Arial,Helvetica,sans-serif"><defs>' + defs + '</defs>' + s + '<rect x="0" y="0" width="' + f.w + '" height="' + f.h + '" fill="none" stroke="#5b6774" stroke-width="0.6"/></svg>';
  }

  /* as penas do modelo (1 a 16) na série da norma nova: só para obra cujas folhas usam a norma (js/bimmodelovista.js) */
  function penasNaNorma(penas) {
    if (!penas || !penas.norma || !penas.norma.tabela) return penas;
    var o = {}; Object.keys(penas).forEach(function (k) { o[k] = penas[k]; }); o.tabela = penas.norma.tabela; o.fonte = penas.norma.fonte; return o;
  }
  /* leva UM conjunto para a norma nova. Puro: não altera o que recebe. Blocos ficam onde estão e só o que passaria da borda é puxado
     para dentro, como na troca de papel. → { pr, fora:[{folha, titulo}], mudou } */
  function atualizar(pr0, tipo) {
    var PR = global.Prancha || (typeof require === 'function' ? require('./prancha.js') : null), pr = PR.normalizar(pr0), fora = [];
    if (ativa(pr)) return { pr: pr, fora: fora, mudou: false };   /* idempotente: a segunda vez não mexe em nada */
    var n = pr.norma ? normalizar(pr.norma) : padrao(tipo); n.ativa = true; pr.norma = n; delete pr.margens;
    pr.folhas.forEach(function (f) { if (!f.imagemInteira) PR.encaixarBlocos(f, PR.geometriaDe(pr, f).area).forEach(function (x) { fora.push({ folha: f.n, titulo: x.titulo }); }); });
    return { pr: pr, fora: fora, mudou: true };
  }

  var FolhaNorma = { dados: D, padrao: padrao, normalizar: normalizar, ativa: ativa, paraConjuntoNovo: paraConjuntoNovo, assinaturaLigada: assinaturaLigada, marcaPropria: marcaPropria, paineis: paineis, alturas: alturas, dobras: dobras, dobrada: dobrada,
    geometria: geometria, decorar: decorar, elementos: elementos, endereco: endereco, qrDaFolha: qrDaFolha, carimbo: carimbo, conferir: conferir, letra: letra, vagaTopo: vagaTopo,
    svg: svg, svgQr: svgQr, rasterQr: rasterQr, miniatura: miniatura, svgDobrada: svgDobrada, penasNaNorma: penasNaNorma, atualizar: atualizar, LIGA: LIGA };
  global.FolhaNorma = FolhaNorma;
  if (typeof module !== 'undefined' && module.exports) module.exports = FolhaNorma;
})(typeof window !== 'undefined' ? window : this);
