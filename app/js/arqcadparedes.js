/* =====================================================================
 * arqcadparedes.js — DETALHAMENTO DE PAREDES do caderno executivo (20/12/2026).
 * Motor PURO, ES5, sem DOM, Node-testável. Chamado por js/arqcaderno.js (página "paredes-det"); o desenho usa as primitivas de js/arqdesenho.js.
 *
 *   ArqCadParedes.tipos(modelo, dados)          os TIPOS de parede em uso no modelo: [{ codigo "W1", id, rotulo, camadas, espessura, paredes, onde[], comprimento }]
 *   ArqCadParedes.semCamadas(modelo, dados)     quantas paredes vivas NÃO têm tipo com camadas (não entram: nada é inventado)
 *   ArqCadParedes.planejar(tipos, hDisp)        reparte os tipos em páginas, cada uma com os blocos + o quadro que cabem na altura
 *   ArqCadParedes.desenhar(c, D, lista, parte, partes)   desenha a página (um bloco por tipo + quadro TIPO | CAMADAS | ESPESSURA TOTAL | ONDE)
 *   ArqCadParedes.rotuloCamada(k)               "EMBOÇO — ARGAMASSA CAL CIMENTO AREIA — 25 mm"
 *   ArqCadParedes.codigoPorParede(modelo, dados)  { idDaParede: "W1" }  (o losango "material de parede" da planta liga a planta ao detalhe)
 *
 * DE ONDE SAI CADA COISA (nada é digitado): as camadas e as espessuras são a FOTO do tipo que a parede leva (js/bimarq.js tipoParede ← js/alvtipos.js); a hachura da
 * camada é a mesma regra do js/paredecamadas.js (hachDe); os ambientes ("ONDE") são os que tocam as duas faces da parede (ponto em polígono, dos dois lados do eixo).
 * O traço da argamassa (1:2:8…) o catálogo NÃO traz: a chamada diz o material como o tipo o chama; não se escreve traço que o modelo não informa.
 * Camada de 0 mm (pintura) é película: sai como linha e a chamada diz "PELÍCULA". Camada fina demais para a escala ganha espessura GRÁFICA mínima (1 mm de papel)
 * para poder ser vista; a COTA e a chamada sempre dizem a espessura REAL, e a nota do desenho avisa.
 * Teste: tools/test-arq-cadparedes.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function PC() { return dep("ParedeCamadas", "./paredecamadas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var VERMELHO_COTA = "#C50606";   /* a cota vermelha da referência (SPEC-CADERNO-EXECUTIVO) */
  var K = {
    comprimentoMm: 92,       /* o trecho de parede mostrado (mm de papel) */
    minGraficoMm: 1.0,       /* espessura gráfica mínima de uma camada (mm de papel) */
    passoTexto: 3.4,         /* distância mínima entre duas chamadas (mm) */
    escalas: [5, 10, 20],    /* 1:5; cai para 1:10 e 1:20 se não couber */
    hMaxStrip: 74,           /* altura máxima do corte desenhado (mm) */
    topo: 13, base: 7        /* folga do bloco: título em cima; faces e nota embaixo */
  };

  /* ------------------------------------------------------------ nomes */
  function maiusc(s) { return txt(s).toUpperCase(); }
  function nomeMaterial(m) { return maiusc(txt(m).replace(/_/g, " ").trim()); }
  function mm(e) { var v = Math.round(num(e, 0) * 10000) / 10; return (v % 1 === 0 ? String(v) : br(v, 1)) + " mm"; }
  function rotuloCamada(k) {
    var rot = maiusc(k.rotulo || k.id), mat = nomeMaterial(k.material);
    var partes = [rot];
    if (mat && mat !== rot && rot.indexOf(mat) < 0) partes.push(mat);
    partes.push(num(k.e, 0) > 0 ? mm(k.e) : "PELÍCULA");
    return partes.join(" — ");
  }
  /* o nome do tipo no quadro: tira o prefixo "Vedação ·" não; fica como o catálogo escreve */
  function nomeTipo(tp) { return maiusc(tp.rotulo || tp.id || "PAREDE"); }

  /* ------------------------------------------------------------ os tipos em uso */
  function assinatura(tp) {
    return txt(tp.id) + "|" + arr(tp.camadas).map(function (k) { return txt(k.id) + ":" + num(k.e, 0) + ":" + txt(k.face) + ":" + txt(k.material); }).join(",");
  }
  function caixaDe(modelo, id) {
    var r = null; arr(modelo && modelo.estado && modelo.estado.caixas).forEach(function (c) { if (!r && c && String(c.id) === String(id)) r = c; });
    return r;
  }
  function pavDeY(pavs, y) { var i = 0, k; for (k = 0; k < pavs.length; k++) if (y >= num(pavs[k].cota, 0) - 0.3) i = k; return i; }
  /* os ambientes que tocam as faces da parede: pontos a 0,10 m de cada face, ao longo do eixo */
  function ambientesDaParede(w, dados) {
    var G = GEO(), pavs = arr(dados.pavimentos), pav = pavDeY(pavs, num(w.base, 0)), L = num(w.comprimento, 0), t = num(w.espessura, 0), a = num(w.rotY, 0), co = Math.cos(a), si = Math.sin(a);
    var nomes = [], ladosSem = 0, lados = [-1, 1];
    lados.forEach(function (sd) {
      var achou = 0, i;
      for (i = 0; i < 5; i++) {
        var u = (i - 2) * L * 0.35 / 2 * 1, ww = sd * (t / 2 + 0.1), p = [num(w.cx, 0) + u * co + ww * si, num(w.cz, 0) - u * si + ww * co];
        arr(dados.ambientes).forEach(function (am) {
          if (am.status === "demolido" || am.pav !== pav || !arr(am.pts).length) return;
          if (G.pontoEmPol([p[0], p[1]], am.pts)) { var nm = maiusc(am.nome); if (nomes.indexOf(nm) < 0) nomes.push(nm); achou++; }
        });
      }
      if (!achou) ladosSem++;
    });
    return { nomes: nomes, externa: ladosSem > 0 };
  }
  function tipos(modelo, dados) {
    var porSig = {}, lista = [], d = dados || {};
    arr(d.paredes).forEach(function (w) {
      if (w.status === "demolido") return;
      var cx = caixaDe(modelo, w.id), tp = cx && cx.tipoParede && typeof cx.tipoParede === "object" ? cx.tipoParede : null;
      if (!tp || tp.wf || arr(tp.camadas).length < 2) return;
      var soma = 0; arr(tp.camadas).forEach(function (k) { soma += Math.max(0, num(k.e, 0)); });
      if (!(soma > 0.005)) return;
      var sg = assinatura(tp), it = porSig[sg];
      if (!it) { it = porSig[sg] = { id: txt(tp.id), rotulo: txt(tp.rotulo), camadas: arr(tp.camadas).map(function (k) { return { id: txt(k.id), rotulo: txt(k.rotulo), face: txt(k.face), e: num(k.e, 0), material: txt(k.material), hach: k.hach, mat3d: k.mat3d }; }), espessura: soma, paredes: [], onde: [], comprimento: 0, externa: false, muros: 0 }; lista.push(it); }
      it.paredes.push(String(w.id)); it.comprimento += num(w.comprimento, 0); if (w.muro) it.muros++;
      var am = ambientesDaParede(w, d); am.nomes.forEach(function (nm) { if (it.onde.indexOf(nm) < 0) it.onde.push(nm); }); if (am.externa) it.externa = true;
    });
    lista.forEach(function (it, i) { it.codigo = "W" + (i + 1); it.espessuraTotal = it.espessura; });
    return lista;
  }
  function semCamadas(modelo, dados) {
    var c = 0; arr(dados && dados.paredes).forEach(function (w) {
      if (w.status === "demolido") return;
      var cx = caixaDe(modelo, w.id), tp = cx && cx.tipoParede && typeof cx.tipoParede === "object" ? cx.tipoParede : null;
      if (!tp || tp.wf || arr(tp.camadas).length < 2) c++;
    });
    return c;
  }
  function codigoPorParede(modelo, dados) {
    var r = {}; tipos(modelo, dados).forEach(function (t) { t.paredes.forEach(function (id) { r[id] = t.codigo; }); });
    return r;
  }
  /* o texto da coluna ONDE: ambientes nominados; "EXTERNA" quando uma das faces não toca ambiente algum */
  function ondeTxt(t) {
    var L = t.onde.slice(); if (t.externa) L.push(t.muros && t.muros === t.paredes.length ? "MURO / DIVISA" : "FACE EXTERNA");
    return L.length ? L.join(", ") : "-";
  }

  /* ------------------------------------------------------------ geometria gráfica do corte */
  /* a escala: a primeira da lista em que o corte cabe */
  function layoutCorte(t, esc) {
    var k = 1000 / esc, y = 0, cam = [];
    t.camadas.forEach(function (c) {
      var real = Math.max(0, num(c.e, 0)) * k, vis = real <= 0 ? 0.5 : Math.max(real, K.minGraficoMm);
      cam.push({ k: c, y0: y, y1: y + vis, h: vis, real: real, inflada: real < K.minGraficoMm });
      y += vis;
    });
    return { k: k, esc: esc, camadas: cam, h: y, inflou: cam.some(function (q) { return q.inflada; }) };
  }
  function escolher(t) {
    var i, lo = null;
    for (i = 0; i < K.escalas.length; i++) { lo = layoutCorte(t, K.escalas[i]); if (lo.h <= K.hMaxStrip) return lo; }
    return lo;
  }
  function alturaBloco(t) {
    var lo = escolher(t), nCham = t.camadas.length;
    return { lo: lo, h: K.topo + Math.max(lo.h, nCham * K.passoTexto) + K.base + 2 };
  }
  /* quadro: linhas com quebra; altura calculada */
  function colunasQuadro(w) { var f = [0.06, 0.2, 0.38, 0.1, 0.26], x = 0; return f.map(function (q) { var o = { x: x, w: w * q }; x += w * q; return o; }); }
  function linhasQuadro(D, t, w) {
    var T = D.E.T, cols = colunasQuadro(w), ap = AP(), h = T.tabela;
    var nomeCam = t.camadas.filter(function (c) { return num(c.e, 0) > 0; }).map(function (c) { return maiusc(c.rotulo || c.id) + " " + mm(c.e); }).join("; ");
    var cel = [[t.codigo], ap.quebrar(nomeTipo(t), h, cols[1].w - 3), ap.quebrar(nomeCam, h, cols[2].w - 3), [br(t.espessura * 100, 1) + " cm"], ap.quebrar(ondeTxt(t), h, cols[4].w - 3)];
    var nl = 1; cel.forEach(function (c) { nl = Math.max(nl, c.length); });
    return { cel: cel, nl: nl, h: nl * h * 1.35 + 2.2 };
  }
  function alturaQuadro(D, lista, w) {
    var T = D.E.T, hh = T.tabelaCab * 1.5 + 1.2 + 6, tot = hh; lista.forEach(function (t) { tot += linhasQuadro(D, t, w).h; });
    return tot + 3;
  }

  /* ------------------------------------------------------------ planejar as páginas */
  function planejar(tipoLista, hDisp, D) {
    var pgs = [], cur = [], hq = 0;
    var Dm = D || DS().novo(DS().estilo(), false), W = 280;
    tipoLista.forEach(function (t) {
      var hb = alturaBloco(t).h, hqNovo = alturaQuadro(Dm, cur.concat([t]), W);
      var usado = 0; cur.forEach(function (q) { usado += alturaBloco(q).h; });
      if (cur.length && usado + hb + hqNovo + 12 + 22 > hDisp) { pgs.push(cur); cur = []; }
      cur.push(t);
    });
    if (cur.length) pgs.push(cur);
    void hq;
    return pgs;
  }

  /* ------------------------------------------------------------ hachura por material (a regra de js/paredecamadas.js hachDe) */
  var HACH = {
    alvenaria: [{ a: 45, p: 1.5 }], bloco: [{ a: 45, p: 2.0 }, { a: 135, p: 2.0 }], concreto: [{ a: 45, p: 1.1 }, { a: 135, p: 3.4 }], argamassa: [{ pts: 1.5 }],
    gesso: [{ a: 45, p: 0.9 }], ceramica: [{ a: 0, p: 1.3 }, { a: 90, p: 1.3 }], la: [{ a: 60, p: 1.1 }, { a: 120, p: 1.1 }], eps: [{ a: 45, p: 2.6 }], celular: [{ pts: 1.1 }],
    cimenticia: [{ a: 90, p: 1.2 }], osb: [{ a: 20, p: 1.4 }], ripa: [{ a: 90, p: 1.8 }], membrana: [], imper: [], fino: [], solido: []
  };
  function hachDeCamada(k) { var P = PC(); return P ? P.hachDe(k) : "solido"; }

  /* a camada: fundo branco, hachura, contorno */
  function desenharCamada(D, G, x0, x1, q, nucleo) {
    var y0 = q.y0, y1 = q.y1, h = y1 - y0, k = q.k, hach = hachDeCamada(k), spec = HACH[hach] || [];
    D.add('<rect x="' + n(x0) + '" y="' + n(y0) + '" width="' + n(x1 - x0) + '" height="' + n(h) + '" fill="' + (hach === "fino" || !spec.length ? "#f3f3f3" : "#fff") + '" stroke="none" data-cam="ARQ-HACHURA"/>');
    if (h >= 1.7) {
      var P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
      spec.forEach(function (s) {
        if (s.pts) {
          var gx, gy, r = Math.max(0.1, s.pts * 0.09);
          for (gy = y0 + s.pts / 2; gy < y1 - 0.2; gy += s.pts) for (gx = x0 + s.pts / 2 + ((Math.round((gy - y0) / s.pts) % 2) ? s.pts / 2 : 0); gx < x1 - 0.3; gx += s.pts) D.add('<circle cx="' + n(gx) + '" cy="' + n(gy) + '" r="' + n(r) + '" fill="#8a8a8a" stroke="none" data-cam="ARQ-HACHURA"/>');
        } else G.hachuraLinhas(P, s.p, s.a).forEach(function (sg) { D.linha(sg[0], sg[1], sg[2], sg[3], "ARQ-HACHURA"); });
      });
    }
    /* contorno: o núcleo em traço grosso (parede cortada), os acabamentos em traço fino */
    D.linha(x0, y0, x1, y0, nucleo ? "ARQ-PAREDE" : "ARQ-FINA"); D.linha(x0, y1, x1, y1, nucleo ? "ARQ-PAREDE" : "ARQ-FINA");
    if (nucleo) { D.linha(x0, y0, x0, y1, "ARQ-PAREDE"); D.linha(x1, y0, x1, y1, "ARQ-PAREDE"); }
  }

  /* o tique inclinado da cota (traço, não seta) */
  function tique(D, x, y) { D.linha(x - 0.9, y + 0.9, x + 0.9, y - 0.9, "MET-COTA"); }

  /* posições das chamadas: uma por camada, em ordem, sem se tocar */
  function espalhar(ymid, passo) {
    var ys = ymid.slice(), i;
    for (i = 1; i < ys.length; i++) if (ys[i] < ys[i - 1] + passo) ys[i] = ys[i - 1] + passo;
    var d = 0; for (i = 0; i < ys.length; i++) d += ys[i] - ymid[i]; d = ys.length ? d / ys.length : 0;
    return ys.map(function (v) { return v - d; });
  }

  /* ------------------------------------------------------------ um bloco (um tipo de parede) */
  function bloco(c, D, x, y, wDisp, t, info, numero) {
    var d = DS(), G = GEO(), T = D.E.T, lo = info.lo, A = c.A;
    var esc = "1:" + lo.esc, hT = d.titulo(D, x, y, t.codigo + " - " + nomeTipo(t), esc, numero);
    var sx0 = x + 40, sx1 = sx0 + K.comprimentoMm, sy0 = y + K.topo + Math.max(0, (Math.max(lo.h, t.camadas.length * K.passoTexto) - lo.h) / 2);
    /* o corte: camadas empilhadas, a de fora em cima */
    var cam = lo.camadas.map(function (q) { return { k: q.k, y0: sy0 + q.y0, y1: sy0 + q.y1, h: q.h, real: q.real, inflada: q.inflada }; });
    cam.forEach(function (q) { desenharCamada(D, G, sx0, sx1, q, q.k.face === "nucleo"); });
    /* as faces (rótulos acima e abaixo do corte) */
    D.texto(sx0, sy0 - 1.6, "FACE DE FORA", T.nota, { cor: "#444" });
    D.texto(sx0, sy0 + lo.h + T.nota + 1.2, "FACE DE DENTRO", T.nota, { cor: "#444" });
    /* chamadas à direita: ponto na camada, linha fina, texto em caixa alta */
    var ymid = cam.map(function (q) { return (q.y0 + q.y1) / 2; }), yt = espalhar(ymid, K.passoTexto), xd = sx1 - 5, xv = sx1 + 9, xt = sx1 + 12;
    cam.forEach(function (q, i) {
      D.add('<circle cx="' + n(xd) + '" cy="' + n(ymid[i]) + '" r="0.45" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
      D.linha(xd, ymid[i], xv, yt[i], "ARQ-FINA"); D.linha(xv, yt[i], xt - 0.6, yt[i], "ARQ-FINA");
      D.texto(xt, yt[i] + T.nota * 0.36, rotuloCamada(q.k), T.nota, { cor: "#000" });
    });
    /* cotas vermelhas, duas cadeias: a da ESPESSURA TOTAL junto do corte e a de CADA CAMADA mais afastada; os valores das camadas saem em fileira à esquerda,
       ligados por um fio fino (as camadas finas não têm lugar para o número ao lado do segmento). ⚠ A linha de chamada do total NÃO atravessa nenhum número:
       o número do total só vai para uma altura a mais de 1,8 mm de qualquer fronteira de camada, e os das camadas ficam à esquerda da cadeia externa. */
    var xt1 = sx0 - 5.5, xc = sx0 - 17, xtx = xc - 4.2, yc = espalhar(ymid, K.passoTexto), yTop = cam[0].y0, yBot = cam[cam.length - 1].y1;
    D.linha(xc, yTop, xc, yBot, "MET-COTA");
    D.linha(sx0 - 0.6, yTop, xc - 1.8, yTop, "MET-COTA"); tique(D, xc, yTop);
    cam.forEach(function (q, i) {
      /* PELÍCULA (0 mm, a pintura) NÃO tem cota: o e-book de referência só a nomeia na chamada; "0" na cadeia de cotas mentia que a camada tinha medida de projeto */
      if (!(num(q.k.e, 0) > 0)) return;
      D.linha(sx0 - 0.6, q.y1, xc - 1.8, q.y1, "MET-COTA"); tique(D, xc, q.y1);
      var v = br(q.k.e * 100, 1).replace(/,0$/, "");
      D.linha(xc, (q.y0 + q.y1) / 2, xtx + 1.2, yc[i], "MET-COTA");
      D.texto(xtx, yc[i] + T.nota * 0.36, v, T.nota, { al: "D", cor: VERMELHO_COTA });
    });
    /* o LOSANGO do tipo (W1/W2...) ao lado do título do bloco: é o mesmo losango que a planta traz na parede, então quem lê a planta acha o detalhe */
    (function () {
      var lh = 3.1, lx = x + 24 + (t.codigo + " - " + nomeTipo(t)).length * 3.5 + 12, ly = y + lh + 0.6;   /* logo depois do texto do título (≈2,75 mm por letra no corpo do título) */
      D.add('<polygon points="' + n(lx) + "," + n(ly - lh) + " " + n(lx + lh) + "," + n(ly) + " " + n(lx) + "," + n(ly + lh) + " " + n(lx - lh) + "," + n(ly) + '" fill="#fff"' + DS().atr(D, "ARQ-SIMBOLO", 1) + "/>");
      D.texto(lx, ly, t.codigo, 1.9, { al: "C", meio: true });
    })();
    D.linha(xt1, yTop, xt1, yBot, "MET-COTA"); tique(D, xt1, yTop); tique(D, xt1, yBot);
    var vt = br(t.espessura * 100, 1).replace(/,0$/, ""), fr = [0.5, 0.35, 0.65, 0.2, 0.8, 0.1, 0.9], yv = null, jf, hh = yBot - yTop;
    for (jf = 0; jf < fr.length && yv === null; jf++) {
      var yy = yTop + hh * fr[jf], livre = true; cam.forEach(function (q) { if (Math.abs(q.y1 - yy) < 1.9 || Math.abs(q.y0 - yy) < 1.9) livre = false; });
      if (livre) yv = yy;
    }
    if (yv === null) yv = yTop + hh / 2;
    D.texto(xt1 - 0.9, yv + T.nota * 0.36, vt, T.nota, { al: "D", cor: VERMELHO_COTA, peso: 0.2 });
    void A; void hT;
    return { h: info.h, inflou: lo.inflou, escala: lo.esc };
  }

  /* ------------------------------------------------------------ o quadro */
  function quadro(c, D, x, y, w, lista) {
    var T = D.E.T, cols = colunasQuadro(w), hCab = 6, yy = y, QDt = ["TIPO", "NOME DO TIPO", "CAMADAS (DE FORA PARA DENTRO, MAIS DE 0 mm)", "ESPESSURA TOTAL", "ONDE (AMBIENTES)"];
    D.texto(x, yy + T.tabelaCab * 0.8, "QUADRO DE TIPOS DE PAREDE", T.tabelaCab, { peso: 0.2 }); yy += T.tabelaCab * 1.5 + 1.2;
    cols.forEach(function (cl, i) { D.fundo(x + cl.x, yy, cl.w, hCab, "#ececec"); D.texto(x + cl.x + cl.w / 2, yy + hCab / 2, QDt[i], T.tabelaCab * 0.74, { al: "C", meio: true }); });
    D.ret(x, yy, w, hCab, "ARQ-TABELA"); yy += hCab;
    var yq0 = yy;
    lista.forEach(function (t) {
      var r = linhasQuadro(D, t, w);
      r.cel.forEach(function (ls, i) { ls.forEach(function (ln, j) { D.texto(x + cols[i].x + 1.5, yy + 1.4 + T.tabela * 0.85 + j * T.tabela * 1.35, ln, T.tabela, { peso: i === 0 ? 0.25 : undefined }); }); });
      yy += r.h; D.linha(x, yy, x + w, yy, "ARQ-TABELA");
    });
    cols.forEach(function (cl) { D.linha(x + cl.x, yq0 - hCab, x + cl.x, yy, "ARQ-TABELA"); });
    D.linha(x + w, yq0 - hCab, x + w, yy, "ARQ-TABELA");
    return yy;
  }

  /* ------------------------------------------------------------ a página */
  function desenhar(c, D, lista, parte, partes) {
    var nBloco = 1, A = c.A, T = D.E.T, x = A.x + 4, y = A.y + 2, wQ = Math.min(A.w - 8, 280), inflou = false, esc = {};
    lista.forEach(function (t) {
      var info = alturaBloco(t), r = bloco(c, D, x, y, A.w - 8, t, info, nBloco++); y += info.h; if (r.inflou) inflou = true; esc["1:" + r.escala] = 1;
    });
    var notas = ["Cada corte é um trecho de parede visto em planta: a camada de fora em cima, a de dentro embaixo. Hachura pelo material da camada. Cotas em centímetros.",
      inflou ? "Camadas mais finas que 1 mm de papel na escala são desenhadas com 1 mm para poderem ser vistas: a cota e a chamada dizem a espessura REAL." : "",
      "Película (0 mm) é a pintura: sem espessura de projeto. O traço da argamassa não é informado pelo modelo: conferir na especificação."].filter(Boolean);
    /* ⚠ o quadro sobe o que as notas e o TÍTULO da folha (escrito embaixo pelo gerador, ~7 mm + folga) precisam: antes o quadro ia colado no pé da folha, as notas saíam pela metade e o título
       caía em cima das linhas do quadro (sobreposição texto × texto nas folhas de paredes com um tipo só). */
    var hNotas = 0; notas.forEach(function (t0) { hNotas += AP().quebrar(t0, T.nota, A.w - 12).length * T.nota * 1.4; });
    var yQ = Math.max(y + 4, A.y + A.h - alturaQuadro(D, lista, wQ) - hNotas - 3 - 12);
    var yf = quadro(c, D, x, yQ, wQ, lista), yN = yf + 3;
    notas.forEach(function (t0) { AP().quebrar(t0, T.nota, A.w - 12).forEach(function (ln) { if (yN < A.y + A.h - 0.5) { D.texto(x, yN + T.nota * 0.8, ln, T.nota); yN += T.nota * 1.4; } }); });
    void parte; void partes;
    return { escala: Object.keys(esc).sort().join(" / ").replace(/1:/g, "1:"), y: yN };
  }

  /* LOSANGOS DE TIPO DE PAREDE na planta do caderno (20/12/2026, spec "losango W1/W2/W3"): um losango com o código do tipo (o mesmo do DETALHAMENTO DE PAREDES) encostado
     numa parede de cada tipo do pavimento, no primeiro lugar LIVRE (testa a parede mais longa do tipo, vários pontos do eixo e os dois lados). M = o mapa da planta (M.P(x, z) -> folha).
     Sem lugar livre não põe e devolve o código na lista `semLugar` (nunca sobrepõe). Devolve { postos: [{ codigo, x, y, parede }], semLugar: [codigo] }. */
  function losangos(D, M, modelo, dados, pav) {
    var out = { postos: [], semLugar: [] }, d = dados || {}, pavs = arr(d.pavimentos);
    if (!D || !M || typeof M.P !== "function") return out;
    var ts = tipos(modelo, d), T = D.E.T, h = 3.1, fr = [0.5, 0.3, 0.7, 0.15, 0.85, 0.4, 0.6, 0.1, 0.9, 0.22, 0.78], ocup = [];
    function hit(x, y) { return ocup.some(function (o) { return Math.abs(o[0] - x) < 2 * h + 1 && Math.abs(o[1] - y) < 2 * h + 1; }); }
    ts.forEach(function (t) {
      var ws = arr(d.paredes).filter(function (w) { return t.paredes.indexOf(String(w.id)) >= 0 && w.status !== "demolido" && pavDeY(pavs, num(w.base, 0)) === pav; });
      ws.sort(function (a1, b1) { return num(b1.comprimento, 0) - num(a1.comprimento, 0); });
      var feito = false;
      ws.forEach(function (w) {
        if (feito) return;
        var L = num(w.comprimento, 0), a1 = num(w.rotY, 0), co = Math.cos(a1), si = Math.sin(a1), cx = num(w.cx, 0), cz = num(w.cz, 0), tw = num(w.espessura, 0.15);
        fr.forEach(function (f) {
          if (feito) return;
          var u = (f - 0.5) * L, px = cx + u * co, pz = cz - u * si, nx = si, nz = co, c0 = M.P(px, pz), c1 = M.P(px + nx, pz + nz);
          var dx = c1[0] - c0[0], dy = c1[1] - c0[1], ln = Math.sqrt(dx * dx + dy * dy);
          if (!(ln > 0)) return;
          var ux = dx / ln, uy = dy / ln, off = tw / 2 * ln + h + 1.6;
          [1, -1].forEach(function (sd) {
            if (feito) return;
            var x = c0[0] + ux * off * sd, y = c0[1] + uy * off * sd;
            if (hit(x, y) || !D.livre([x - h - 0.6, y - h - 0.6, x + h + 0.6, y + h + 0.6], 0.2)) return;
            D.add('<polygon points="' + n(x) + "," + n(y - h) + " " + n(x + h) + "," + n(y) + " " + n(x) + "," + n(y + h) + " " + n(x - h) + "," + n(y) + '" fill="#ffffff" stroke="#000" stroke-width="0.25" data-cam="ARQ-SIMBOLO"/>');
            D.texto(x, y + T.nota * 0.33, t.codigo, T.nota * 0.8, { al: "C", meio: true });
            ocup.push([x, y]); out.postos.push({ codigo: t.codigo, x: x, y: y, parede: String(w.id) }); feito = true;
          });
        });
      });
      if (!feito) out.semLugar.push(t.codigo);
    });
    return out;
  }
  var ArqCadParedes = { VERSAO: 1, K: K, tipos: tipos, semCamadas: semCamadas, codigoPorParede: codigoPorParede, losangos: losangos, planejar: planejar, desenhar: desenhar, rotuloCamada: rotuloCamada, alturaBloco: alturaBloco, ondeTxt: ondeTxt, _layoutCorte: layoutCorte };
  global.ArqCadParedes = ArqCadParedes;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadParedes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
