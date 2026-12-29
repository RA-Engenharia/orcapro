/* =====================================================================
 * hidquadro.js — QUADRO DE MATERIAIS DAS PRANCHAS EM CARTÕES (motor PURO, ES5). 23/12/2026.
 *
 * O RT da RA sobre a tabela antiga: "está feia… vai colocar as imagens reais que você pegou do catálogo e vai colocar
 * mais arrumado, mais padronizado". A tabela tinha uma linha por bitola, com o ícone de 5 mm repetido em cada uma.
 * Aqui cada PEÇA é um cartão: a foto do catálogo grande, o nome, o material e, ao lado, uma linha por bitola com
 * item, bitola, código de referência e quantidade. Os cartões ficam em grade (mesma largura, mesma altura na fileira).
 *
 *   partes(linha)              descrição → { nome, sub, bitola, ordem }
 *   agrupar(linhas)            linhas do quadro → [{ sis, cartoes:[{ nome, sub, icone, linhas:[…] }] }]
 *   paginar(linhas, area, F)   → { paginas:[{ cols, faixas, cartoes, notas }], nCol, larg:{total}, M }
 *   desenhar(D, pg, x, y, F)   desenha uma página já montada
 *   F = { larg(texto, altura), texto(D,x,y,s,h,o) opcional, letra, nomeSis:{}, imagem(D,nome,x,y,lado), vetor(D,ic,sis,x,y,w,h), corSis(sis) }
 *
 * ⚠ A NUMERAÇÃO DO ITEM é a posição da linha na lista (js/hidpranchas.js linhasQuadro): os balões do isométrico citam esse
 *   número (js/hidpranchasanalista.js numeracaoConexoes). Agrupar em cartão não reordena: a lista já chega na ordem dos cartões
 *   (ordenar() é usada lá e aqui), por isso o item 01 é sempre a primeira linha do primeiro cartão.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dois(k) { return k < 10 ? "0" + k : String(k); }   // hid:ok número do item com dois dígitos
  function br(v, c) { if (typeof v !== "number" || !isFinite(v)) return "-"; var p = Math.pow(10, c); return (Math.round(v * p) / p).toFixed(c).replace(".", ","); }   // hid:ok formatação decimal
  /* medidas do cartão em mm de papel (apresentação RA, não é norma); `niveis` = quanto encolhe para caber em menos folhas (a LETRA nunca encolhe) */
  /* hid:fisica-inicio — APRESENTAÇÃO, não física: medidas do cartão no papel e nomes de material */
  var K = { foto: 20, pad: 2, vaoUn: 1, gap: 4, gapSis: 6, faixa: 7.5, cab: 4.4, linha: 4.7, nome: 1.22, largMax: 112, maxLinhas: 7, niveis: [1, 0.9, 0.8, 0.74], minNota: 5, corBorda: "#c5cad3", corSub: "#5b6472", corItem: "#6b7280", corTit: "#111827" };
  var MATERIAIS = [[/\s*—?\s*PVC esgoto série normal/i, "PVC esgoto série normal"], [/\s*—?\s*PVC série reforçada/i, "PVC série reforçada"], [/\s*—?\s*PVC soldável marrom/i, "PVC soldável marrom"], [/\s*—?\s*PVC soldável/i, "PVC soldável"], [/\s*—?\s*PVC roscável/i, "PVC roscável"],
    [/\s*—?\s*\bCPVC\b/i, "CPVC (água quente)"], [/\s*—?\s*\bPPR\b/i, "PPR (água quente)"], [/\s*—?\s*cobre rígido/i, "Cobre rígido"], [/,?\s*latão roscável,?/i, "Latão roscável"], [/\s*PVC ocre para coletor enterrado \(NBR 7362, junta elástica\)/i, "PVC ocre, junta elástica (NBR 7362)"]];
  /* hid:fisica-fim */

  function num(s) { var m = /\d+(?:[.,]\d+)?/.exec(txt(s)); return m ? Number(m[0].replace(",", ".")) : 0; }
  /* o corte do nome no "(" deixa o ")" sozinho: "tijolo maciço) (Ø 0,60 m, tampa)" → "tijolo maciço, Ø 0,60 m, tampa" */
  function semParenteseSolto(s) {
    var i = s.indexOf(")"), a = s.indexOf("("); if (i < 0 || (a >= 0 && a < i)) return s;
    var r = s.slice(i + 1).replace(/^\s*(?:—\s*)?/, "").replace(/^\(([^()]*)\)$/, "$1");
    return s.slice(0, i) + (r ? ", " + r : "");
  }
  /* ⚠ 28/12/2026: o nome do produto vinha da primeira linha da ficha do fabricante e o cartão dizia "LAVATÓRIO PEQUENO COM". Nome que acaba em preposição
     busca a continuação na MESMA ficha do catálogo (nada é escrito de cabeça), e caixa alta vira frase */
  function nomeProduto(prod, fab, cod) {
    var s = txt(prod).replace(/\s+/g, " ").trim();
    if (/\s(com|de|da|do|e|para|em)$/i.test(s)) {
      var CT = global.HidCatalogo || (typeof require === "function" ? require("./hidcatalogo.js") : null), it = CT && CT.porCodigo ? CT.porCodigo(fab, cod) : null;
      var seg = txt(it && it.descricao).split("|").map(function (x) { return x.replace(/\s+/g, " ").trim(); });
      if (seg[0] === s && seg[1] && seg[1] === seg[1].toUpperCase()) s += " " + seg[1];
    }
    /* o código da peça repetido dentro do nome ("…SAÍDA DUAL 54361 BACIA PARA CAIXA") já está na coluna CÓDIGO: o nome termina antes dele */
    var cs = txt(cod).split("/"), ws = s.split(" "), k = -1; ws.forEach(function (w, i) { if (k < 0 && cs.indexOf(w) >= 0) k = i; });
    if (k > 0) s = ws.slice(0, k).join(" "); else if (k === 0) s = ws.slice(1).join(" ");
    if (s && s === s.toUpperCase()) s = s.split(" ").map(function (w) { return /\d|^(PVC|CPVC|PPR|ABS|DN|LED|PCD)\W?$/.test(w) || (w.length < 3 && !/^(DE|DA|DO|E|EM|OU)$/.test(w)) ? w : w.toLowerCase(); }).join(" ").replace(/^./, function (c) { return c.toUpperCase(); });   // hid:ok tamanho e modelo ("GG", "Q 41", "CB") ficam como na ficha
    return s;
  }
  /* a ficha repete o código de cada peça do conjunto ("58004/58201/58201/58201"): cada um sai uma vez */
  function semRepetido(cod) { return txt(cod).split("/").filter(function (x, i, a) { return a.indexOf(x) === i; }).join("/"); }
  function partes(l) {
    var d = txt(l && l.descricao).replace(/\s+/g, " ").trim(), bit = "", m, extra = "";
    if ((m = /\s*\((SINAPI [^)]*)\)\s*$/.exec(d))) { extra = m[1].replace(/\s*-\s*junção.*$/i, ""); d = d.slice(0, m.index); }
    if ((m = /,?\s*(DE \d+|[\d\/ ]+")\s*\(tubo DE (\d+)\)$/.exec(d))) { bit = /^DE/.test(m[1]) ? m[1] : m[1].trim() + " (DE " + m[2] + ")"; d = d.slice(0, m.index); }
    else if ((m = /\s(DE|DN)\s(\d+(?:\s?[x×]\s?[\d\/ ."¼½¾]+)*)(?:\s?mm)?(?=$|\s—|\s*\()/.exec(d))) { bit = m[1] + " " + m[2].replace(/\s*[x×]\s*/g, " × ").trim(); d = d.slice(0, m.index) + d.slice(m.index + m[0].length); }
    else if ((m = /\s(\d+(?:\s?[x×]\s?[\d\/ ."¼½¾]+)+)(?:\s?mm)?(?=$|\s—|\s*\()/.exec(d))) { bit = m[1].replace(/\s*[x×]\s*/g, " × ").trim(); d = d.slice(0, m.index) + d.slice(m.index + m[0].length); }
    var sub = "";
    for (var i = 0; i < MATERIAIS.length && !sub; i++) { var mt = MATERIAIS[i][0].exec(d); if (mt && !/ de$/i.test(d.slice(0, mt.index))) { sub = MATERIAIS[i][1]; d = d.slice(0, mt.index) + " " + d.slice(mt.index + mt[0].length); } }   /* "válvula de PVC": o material faz parte do nome */
    d = d.replace(/\s+/g, " ").replace(/\s+,/g, ",").replace(/^[\s,—-]+|[\s,—-]+$/g, "");
    if ((m = /^(.{12,}?)(?: — |, (?=[a-zà-ú])| \()(.+)$/.exec(d))) { d = m[1]; sub = (sub ? sub + ", " : "") + semParenteseSolto(m[2]); }   // hid:ok nome curto não se parte
    var mat = txt(l && l.material).replace(/ \(marrom\)/, " marrom"), fab = txt(l && l.produtoFabricante), prod = nomeProduto(l && l.produto, fab, l && l.produtoCodigo);
    if (!sub && prod) sub = fab && prod.toLowerCase().indexOf(fab.toLowerCase()) < 0 ? fab + ", " + prod : prod;
    if (!sub && mat && d.indexOf(mat) < 0) sub = mat;
    return { nome: d || txt(l && l.descricao), sub: sub, bitola: bit, extra: extra };
  }
  function ordemBitola(b) { var p = txt(b).replace(/^D[EN]\s/, "").split("×"); var de = /\(DE (\d+)\)/.exec(b); return [de ? Number(de[1]) : num(p[0]), p.length > 1 ? num(p[1]) : 0]; }
  function classe(ic) { return /^tubo-/.test(ic) ? 0 : /^cx-/.test(ic) ? 1 : /^ac-/.test(ic) ? 2 : /^pc-/.test(ic) ? 3 : 4; }   // hid:ok ordem das classes na lista
  function chave(l) { var p = partes(l); return p.nome + "|" + p.sub; }
  /* a ordem da lista: sistema, tubo → conexão → registro → caixa → aparelho, nome da peça e BITOLA em número (20, 25, 110; a ordem alfabética dava 110, 20, 25) */
  function ordenar(linhas, SO) {
    var L = arr(linhas).map(function (l, i) { var p = partes(l); return { l: l, i: i, s: SO.indexOf(l.sistema), c: classe(txt(l.icone)), k: p.nome + "|" + p.sub, b: ordemBitola(p.bitola) }; });
    L.sort(function (a, b) { return (a.s < 0 ? SO.length : a.s) - (b.s < 0 ? SO.length : b.s) || a.c - b.c || (a.k < b.k ? -1 : a.k > b.k ? 1 : 0) || a.b[0] - b.b[0] || a.b[1] - b.b[1] || a.i - b.i; });
    return L.map(function (x) { return x.l; });
  }
  function agrupar(linhas) {
    var out = [], g = null, ct = null, k0 = null;
    arr(linhas).forEach(function (l, i) {
      if (l.grupo) return;
      if (!g || g.sis !== l.sistema) { g = { sis: l.sistema, cartoes: [] }; out.push(g); ct = null; k0 = null; }
      var p = partes(l), k = chave(l);
      if (!ct || k !== k0 || ct.linhas.length >= K.maxLinhas) { ct = { nome: p.nome, sub: p.sub, icone: txt(l.icone), sis: l.sistema, cont: !!ct && k === k0, linhas: [] }; g.cartoes.push(ct); k0 = k; }
      ct.linhas.push({ item: i + 1, bitola: p.bitola, extra: p.extra, codigo: semRepetido(l.produtoCodigo) || (l.catalogo && l.catalogo.codigo ? txt(l.catalogo.codigo) : p.extra), qtd: br(l.quantidade, l.unidade === "m" ? 2 : 0), un: txt(l.unidade) || "un", ln: l });
      if (l.catalogo && l.catalogo.fabricante) ct.fab = l.catalogo.fabricante;
    });
    /* a figura do cartão é a da MAIORIA das bitolas (o joelho 90 DN 40 tem produto próprio e emprestava a foto dele aos outros) */
    out.forEach(function (g2) { g2.cartoes.forEach(function (c) { var n = {}, m = ""; c.linhas.forEach(function (l) { var ic = txt(l.ln.icone); n[ic] = (n[ic] || 0) + 1; if (!m || n[ic] > n[m]) m = ic; }); c.icone = m; }); });
    return out;
  }
  /* colunas da tabelinha do cartão: a MESMA largura em todos os cartões da prancha (é o que alinha o quadro) */
  function medidas(gs, F, e) {
    var h = F.letra, M = { h: h, hn: h * K.nome, foto: K.foto * e, lin: Math.max(K.linha * Math.max(e, K.niveis[1]), h * 1.6), e: e, item: 0, bit: F.larg("BITOLA", h), cod: F.larg("CÓDIGO", h), qtd: F.larg("QUANT.", h), num: 0, un: 0 };   // hid:ok altura mínima da linha pela letra
    gs.forEach(function (g) { g.cartoes.forEach(function (c) { c.linhas.forEach(function (l) {
      M.item = Math.max(M.item, F.larg(dois(l.item), h)); M.bit = Math.max(M.bit, F.larg(l.bitola, h)); M.cod = Math.max(M.cod, F.larg(l.codigo, h)); M.un = Math.max(M.un, F.larg(l.un, h)); M.num = Math.max(M.num, F.larg(l.qtd, h));
    }); }); });
    M.qtd = Math.max(M.qtd, M.num + M.un + K.vaoUn); M.item = Math.max(M.item, F.larg("IT.", h)); var folga = K.pad * 1.5 * e;   // hid:ok respiro entre as colunas
    M.tab = M.item + M.bit + M.cod + M.qtd + 3 * folga; M.folga = folga; M.pad = K.pad * e; M.min = M.pad * 3 + M.foto + M.tab;   // hid:ok três vãos entre as quatro colunas e três margens
    return M;
  }
  function quebrar(s, h, w, F) {
    var ps = txt(s).split(" "), out = [], at = "";
    ps.forEach(function (p) { var t = at ? at + " " + p : p; if (at && F.larg(t, h) > w) { out.push(at); at = p; } else at = t; });
    if (at) out.push(at);
    return out;
  }
  function altura(c, M, F, wC) {
    var wT = wC - M.pad * 3 - M.foto;   // hid:ok margem, foto, margem, texto, margem
    c.tit = quebrar(c.nome + (c.cont ? " (cont.)" : ""), M.hn, wT, F).slice(0, 2); c.subL = c.sub ? quebrar(c.sub, M.h, wT, F).slice(0, 3 /* hid:ok até três linhas */) : [];
    var txtH = c.tit.length * M.hn * 1.3 + c.subL.length * M.h * 1.35;   // hid:ok entrelinha
    c.hTxt = txtH; return Math.max(M.foto + 2 * M.pad, K.pad * 1.6 + txtH + c.linhas.length * M.lin + K.pad * 0.8);   // hid:ok margens do cartão
  }
  function montar(linhas, area, F, e, nColF) {
    var gs = agrupar(linhas), M = medidas(gs, F, e), gap = K.gap * e, nCol = Math.max(1, Math.floor((area.w + gap) / (M.min + gap)));
    if (nColF) nCol = Math.min(nColF, nCol);
    var wC = Math.max(M.min, Math.min(K.largMax, (area.w - (nCol - 1) * gap) / nCol)), total = nCol * wC + (nCol - 1) * gap, pags = [], pg = null, y = 0, hNota = K.minNota * 2;
    function nova() { pg = { cols: [[]], faixas: [], cartoes: [] }; pags.push(pg); y = 0; }
    nova();
    gs.forEach(function (g) {
      var fil = []; for (var i = 0; i < g.cartoes.length; i += nCol) { var f = g.cartoes.slice(i, i + nCol), hF = 0; f.forEach(function (c) { hF = Math.max(hF, altura(c, M, F, wC)); }); fil.push({ f: f, h: hF }); }
      var nPc = 0, met = 0, temFaixa = false; g.cartoes.forEach(function (c) { c.linhas.forEach(function (l) { if (l.un === "m") met += l.ln.quantidade; else nPc += l.ln.quantidade; }); });
      fil.forEach(function (r, k) {
        var pede = r.h + (temFaixa ? 0 : K.faixa + K.cab + (pg.cartoes.length ? K.gapSis : 0));
        if (y + pede > area.h - hNota && pg.cartoes.length) { nova(); temFaixa = false; }
        if (!temFaixa) { if (pg.cartoes.length) y += K.gapSis; pg.faixas.push({ y: y, sis: g.sis, cont: k > 0, pecas: nPc, metros: met, n: Math.min(nCol, g.cartoes.length) }); y += K.faixa + K.cab; temFaixa = true; }
        r.f.forEach(function (c, j) { pg.cartoes.push({ x: j * (wC + gap), y: y, w: wC, h: r.h, c: c }); c.linhas.forEach(function (l) { pg.cols[0].push(l.ln); }); });
        y += r.h + gap; pg.fim = y - gap;
      });
    });
    return { paginas: pags, nCol: nCol, wC: wC, gap: gap, larg: { total: total }, M: M, linha: M.lin, letra: M.h, cartoes: true };
  }
  /* encolhe a foto e a linha (nunca a letra) só quando isso tira uma folha */
  function paginar(linhas, area, F, nCol) {
    var melhor = null;
    for (var i = 0; i < K.niveis.length; i++) { var r = montar(linhas, area, F, K.niveis[i], nCol); if (!melhor || r.paginas.length < melhor.paginas.length) melhor = r; if (r.paginas.length <= 1) break; }
    return melhor;
  }
  /* para dividir a folha com outra vista: a MENOR largura em que tudo cabe numa página */
  function menorLargura(linhas, area, F) {
    var gs = agrupar(linhas);
    for (var i = 0; i < K.niveis.length; i++) {
      var e = K.niveis[i], M = medidas(gs, F, e), gap = K.gap * e;
      for (var n = 1; n * (M.min + gap) - gap <= area.w; n++) { var r = montar(linhas, { w: n * (M.min + gap) - gap + 0.01, h: area.h }, F, e, n); if (r.paginas.length === 1) return r; }   // hid:ok folga de arredondamento
    }
    return null;
  }
  function desenhar(D, r, pg, x0, y0, F) {
    function T(x, y, s, h2, o) { if (F.texto) F.texto(D, x, y, s, h2, o); else D.texto(x, y, s, h2, o); }
    var M = r.M, h = M.h, fabs = {}, wC = r.wC;
    function cols(xc) { var a = xc + M.pad * 2 + M.foto, xq = xc + wC - M.pad, livre = wC - M.min; return { it: a, bit: a + M.item + M.folga, cod: a + M.item + M.bit + 2 * M.folga + livre * 0.5, qtd: xq, xt: a }; }   // hid:ok a sobra do cartão vai para antes do código
    pg.faixas.forEach(function (f) {
      var y = y0 + f.y, cor = F.corSis(f.sis);
      D.fundo(x0, y, 2.4, K.faixa - 1.6, cor);   // hid:ok marca de cor do sistema (mm)
      T(x0 + 5, y + (K.faixa - 1.6) / 2 + h * 0.5, (F.nomeSis[f.sis] || txt(f.sis).toUpperCase()) + (f.cont ? " (continuação)" : ""), h * 1.35, { peso: 0.3, cor: K.corTit });   // hid:ok título da faixa
      var t = [f.pecas ? br(f.pecas, 0) + (f.pecas === 1 ? " peça" : " peças") : "", f.metros ? br(f.metros, 2) + " m de tubo" : ""].filter(Boolean).join("  |  ");
      T(x0 + r.larg.total, y + (K.faixa - 1.6) / 2 + h * 0.4, t, h, { al: "D", cor: K.corSub });   // hid:ok linha de base
      D.fundo(x0, y + K.faixa - 1.4, r.larg.total, 0.5, cor);   // hid:ok fio do sistema (mm)
      for (var j = 0; j < f.n; j++) {
        var c = cols(x0 + j * (wC + r.gap)), yc = y + K.faixa + h * 0.95;   // hid:ok linha de base
        [["IT.", c.it, "E"], ["BITOLA", c.bit, "E"], ["CÓDIGO", c.cod, "E"], ["QUANT.", c.qtd, "D"]].forEach(function (q) { T(q[1], yc, q[0], h, { al: q[2], cor: K.corItem }); });
      }
    });
    pg.cartoes.forEach(function (q) {
      var x = x0 + q.x, y = y0 + q.y, c = q.c, k = cols(x), yl;
      moldura(D, x, y, q.w, q.h, K.corBorda);
      var xf = x + M.pad, yf = y + (q.h - M.foto) / 2;
      if (!F.imagem(D, c.icone, xf, yf, M.foto)) F.vetor(D, c.icone, c.sis, xf, yf + M.foto * 0.2, M.foto, M.foto * 0.6);   // hid:ok figura vetorial centrada
      if (c.fab) fabs[c.fab] = 1;
      yl = y + K.pad * 0.7; c.tit.forEach(function (t) { yl += M.hn * 1.3; T(k.xt, yl - M.hn * 0.2, t, M.hn, { peso: 0.26, cor: K.corTit }); });   // hid:ok entrelinha
      c.subL.forEach(function (t) { yl += h * 1.35; T(k.xt, yl - h * 0.2, t, h, { cor: K.corSub }); });   // hid:ok entrelinha
      yl += K.pad * 0.7;   // hid:ok respiro
      c.linhas.forEach(function (l) {
        fio(D, k.xt, yl, x + q.w - M.pad, K.corBorda);
        var yb = yl + M.lin / 2 + h * 0.36;   // hid:ok linha de base
        T(k.it, yb, dois(l.item), h, { cor: K.corItem }); T(k.bit, yb, l.bitola, h, { cor: K.corTit });
        T(k.cod, yb, l.codigo, h, { cor: K.corSub }); T(k.qtd - M.un - K.vaoUn, yb, l.qtd, h, { al: "D", peso: 0.26, cor: K.corTit }); T(k.qtd - M.un, yb, l.un, h, { cor: K.corSub });   /* ⚠ número e unidade em textos separados: "12,80 m" sozinho é o balão de cota da tela para o auditor da folha (BALAO_UI) e reprovava a prancha */   // hid:ok peso do traço (mm)
        yl += M.lin;
      });
    });
    var fs = Object.keys(fabs).sort();
    /* 24/12/2026: na largura do quadro (em A4 a linha única entrava no carimbo) */
    if (fs.length) quebrar("Fotos e códigos de referência: fichas técnicas " + fs.join(", ") + ". Aceito produto equivalente que atenda à mesma norma.", h, r.larg.total, F).forEach(function (t, i) { T(x0, y0 + pg.fim + K.minNota + i * h * 1.35, t, h, { cor: K.corSub }); });   // hid:ok entrelinha
    return { fim: pg.fim };
  }
  function fio(D, x1, y, x2, cor) { D.fundo(x1, y, x2 - x1, 0.12, cor); }   // hid:ok fio de 0,12 mm
  function moldura(D, x, y, w, h, cor) { var e = 0.18; D.fundo(x, y, w, e, cor); D.fundo(x, y + h - e, w, e, cor); D.fundo(x, y, e, h, cor); D.fundo(x + w - e, y, e, h, cor); }   // hid:ok fio de 0,18 mm

  var API = { K: K, partes: partes, ordenar: ordenar, agrupar: agrupar, paginar: paginar, menorLargura: menorLargura, desenhar: desenhar };
  global.HidQuadro = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
