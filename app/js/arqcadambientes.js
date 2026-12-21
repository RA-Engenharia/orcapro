/* =====================================================================
 * arqcadambientes.js — VISTAS INTERNAS POR AMBIENTE e ÁREAS MOLHADAS do caderno executivo (20/12/2026). Motor PURO, ES5, sem DOM, Node-testável.
 * Chamado por js/arqcaderno.js. REAPROVEITA o motor de elevação interna que já existe (js/arqinteriores.js: analisar + medirVista + desenharVista): a parede
 * cortada dos lados, o piso e o teto, os vãos, o rodapé, as peças encostadas, as cotas de altura em cadeia e o pé-direito vêm de lá; aqui entram o que o caderno
 * executivo pede por cima: as QUATRO paredes de cada ambiente (com ou sem móvel), a mesma escala nas vistas da folha, o triângulo de revestimento com o código,
 * a etiqueta do ambiente, a legenda de pintura (com a amostra de cor) e o quadro de revestimentos.
 *
 *   ArqCadAmbientes.planejarVistas(c)               [{ id, amb, nome, an, vistas, parte, partes }]  (4 vistas por página; só ambiente com pé-direito)
 *   ArqCadAmbientes.desenharVistas(c, D, p)         desenha a página; devolve { escala, den, etiqueta, codigos, quadro }
 *   ArqCadAmbientes.codigosDe(dados)                { chaveDoTexto: código } — PT1, CR1… ⚠ unificar com js/bimcodacab.js (motor de códigos de acabamento da outra frente)
 *   ArqCadAmbientes.areasMolhadas(...)              a folha de área molhada (planta, 3D, quadros, notas) — ver a seção própria abaixo
 *
 * NADA É INVENTADO: a cor da tinta o modelo não traz (o ambiente tem só o TEXTO do acabamento): a amostra sai com "COR: informe" em vermelho. O código do
 * acabamento (PT1, CR1…) é só uma chave de leitura numerada por texto de acabamento igual; quando o motor de códigos da outra frente chegar, ele o substitui.
 * Teste: tools/test-arq-cadambientes.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function AI() { return dep("ArqInteriores", "./arqinteriores.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function semAcento(t) { var s = txt(t); return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s; }
  function maiusc(s) { return txt(s).toUpperCase(); }
  var VERMELHO = "#c00000", VERMELHO_COTA = "#C50606";
  var K = { escalas: [25, 30, 40, 50, 60, 75, 100], porPagina: 4, hCabecalho: 38 };

  /* ------------------------------------------------------------ códigos de acabamento (local e pequeno: unificar com js/bimcodacab.js) */
  function familiaCodigo(t) {
    var s = semAcento(t).toLowerCase();
    if (/pintur|tinta|latex|acril|massa/.test(s)) return "PT";
    if (/ceram|porcelan|azulej|pastilha|revestiment/.test(s)) return "CR";
    if (/madeira|laminad|vinilic|piso/.test(s)) return "PI";
    if (/gesso|forro|pvc/.test(s)) return "FR";
    return "AC";
  }
  /* o código de cada TEXTO de acabamento igual no modelo inteiro: PT1, PT2… numerados na ordem em que aparecem (parede, piso, forro) */
  function codigosDe(dados) {
    var cont = {}, mapa = {}, ordem = [];
    function reg(t) {
      var k = semAcento(t).trim().toLowerCase(); if (!k) return;
      if (mapa[k]) return;
      var f = familiaCodigo(t); cont[f] = (cont[f] || 0) + 1; mapa[k] = f + cont[f]; ordem.push({ chave: k, codigo: mapa[k], texto: maiusc(t).trim() });
    }
    arr(dados && dados.ambientes).forEach(function (a) { if (a.status !== "demolido") { reg(a.parede); reg(a.piso); reg(a.forro); } });
    return { mapa: mapa, lista: ordem, de: function (t) { return mapa[semAcento(t).trim().toLowerCase()] || ""; } };
  }

  /* ------------------------------------------------------------ os ambientes com vista */
  function analiseDe(c, amb) {
    var AIm = AI(); if (!AIm) return null;
    var cI = {}; Object.keys(c).forEach(function (k) { cI[k] = c[k]; });
    var a2 = {}; Object.keys(amb).forEach(function (k) { a2[k] = amb[k]; }); a2.todasParedes = true;
    var an = AIm.analisar(cI, a2), AIx = AIm._int;
    /* vista do caderno executivo (referência p13): título EMBAIXO e humanizada (cor da tinta pelo TEXTO do acabamento, material das peças, louça, porta com sentido, caixilho, cotas de altura dos dois lados) */
    var rAlt = AIx.rodapeAltura(amb), rTxt = txt(amb.rodape).trim().replace(/^rodap[eé]\s*/i, "").replace(/\s*h\s*=?\s*\d+(?:[.,]\d+)?\s*cm/i, "").trim();
    arr(an && an.vistas).forEach(function (v) {
      v.tituloEmbaixo = true;
      v.humano = { corParede: AIx.corDeTexto(amb.parede), rodapeTxt: rAlt > 0.01 ? "RODAPÉ" + (rTxt ? " " + rTxt : "") + " H = " + Math.round(rAlt * 100) + " cm" : "" };
    });
    return an;
  }
  /* a grade da página: 1:25 em 2 x 2 se as 4 paredes couberem; senão 1:25 em UMA coluna (2 vistas por página); senão a menor escala (2 x 2) em que cabem */
  function celula(A, cols, rows, hCab) { return { cols: cols, rows: rows, cw: (A.w - 8) / cols, ch: (A.h - (hCab || K.hCabecalho) - 6) / rows }; }
  function cabe(vistas, den, cel) {
    var AIm = AI()._int, k = 1000 / den, j;
    for (j = 0; j < vistas.length; j++) { var md = AIm.medirVista(vistas[j], k); if (md.w > cel.cw - 2 || md.h > cel.ch - 3) return false; }
    return true;
  }
  /* a MAIOR escala em que as vistas cabem com 2 ou mais por folha (4 = 2 x 2; 2 = lado a lado ou uma sobre a outra); só se nem 2 por folha couber em escala nenhuma, vai UMA vista por folha.
     Em cada escala, tenta o arranjo de mais vistas por folha primeiro. (Referência p13/p31: 1:25; o pé-direito de 2,80 m a 1:25 não deixa duas fileiras no A3, daí o lado a lado.) */
  var MODOS = [[2, 2], [2, 1], [1, 2]];
  function modoDoAmbiente(vistas, A, hCab) {
    var i, j;
    for (i = 0; i < K.escalas.length; i++) for (j = 0; j < MODOS.length; j++) {
      var m = MODOS[j];
      if (cabe(vistas, K.escalas[i], celula(A, m[0], m[1], hCab))) return { cols: m[0], rows: m[1], por: m[0] * m[1], den: K.escalas[i] };
    }
    for (i = 0; i < K.escalas.length; i++) if (cabe(vistas, K.escalas[i], celula(A, 1, 1, hCab))) return { cols: 1, rows: 1, por: 1, den: K.escalas[i] };
    return { cols: 2, rows: 2, por: 4, den: K.escalas[K.escalas.length - 1] };
  }
  /* ⚠ ESCALA DAS VISTAS (rodada de acabamento 21/12/2026): um banho estreito saía em 1:40 empilhado, com a folha sobrando, porque a grade era de CÉLULAS IGUAIS (a vista mais larga, p. ex. 2,8 m,
     não cabia na metade da folha a 1:25). Agora cada vista ocupa a LARGURA QUE TEM (medirVista) e as vistas se arrumam em fileiras (lado a lado; fileira nova se sobra altura), sempre da MAIOR escala em
     que toda vista cabe e a série fecha em 2 vistas por folha em média; só desce de escala se não couber. Comparam-se dois jeitos de arrumar (na ordem das letras e do mais largo para o menor) e fica
     o que gasta menos folhas — a ordem do 2º jeito pode trocar as letras de página, a numeração da vista continua a do ambiente. */
  var GAP_VISTAS = 4;
  function cabeNaFolha(pg, m, W, H) {
    var n = 0, r, y = 0;
    for (r = 0; r < pg.linhas.length; r++) n += pg.linhas[r].it.length;
    if (n >= 4) return -1;
    /* ⚠ volta 2 do Codex, item 8: acrescentar a vista numa fileira que cresce empurra as fileiras de BAIXO; o teste é a altura TOTAL da página com o acréscimo (antes só somava até a fileira testada) */
    function alturaCom(rr0, h0) { var t = 0, q; for (q = 0; q < pg.linhas.length; q++) t += (q ? GAP_VISTAS : 0) + (q === rr0 ? h0 : pg.linhas[q].h); return t; }
    for (r = 0; r < pg.linhas.length; r++) {
      var L = pg.linhas[r]; y += (r ? GAP_VISTAS : 0) + L.h;
      if (L.w + GAP_VISTAS + m.w <= W && alturaCom(r, Math.max(L.h, m.h)) <= H) return r;
    }
    return y + GAP_VISTAS + m.h <= H ? pg.linhas.length : -1;
  }
  function poeNaFolha(pg, i, m, r) {
    if (r === pg.linhas.length) pg.linhas.push({ it: [], w: 0, h: 0 });
    var L = pg.linhas[r]; L.w += (L.it.length ? GAP_VISTAS : 0) + m.w; L.h = Math.max(L.h, m.h); L.it.push(i);
  }
  function empacotarEm(ms, ordem, W, H) {
    var pgs = [];
    ordem.forEach(function (i) {
      var m = ms[i], k, r = -1, p;
      if (ordem.ordenado) { p = pgs[pgs.length - 1]; if (p) r = cabeNaFolha(p, m, W, H); if (r < 0) { p = null; } }
      else for (k = 0; k < pgs.length && r < 0; k++) { r = cabeNaFolha(pgs[k], m, W, H); if (r >= 0) p = pgs[k]; }
      if (r < 0 || !p) { p = { linhas: [] }; pgs.push(p); r = 0; }
      poeNaFolha(p, i, m, r);
    });
    return pgs;
  }
  function empacotarVistas(vistas, A, hCab) {
    var AIm = AI()._int, W = A.w - 8, H = A.y + A.h - (A.y + hCab + 6), n = vistas.length, i, j, fb = null;
    for (i = 0; i < K.escalas.length; i++) {
      var k = 1000 / K.escalas[i], ms = vistas.map(function (v) { return AIm.medirVista(v, k); });
      if (!ms.every(function (m) { return m.w <= W - 2 && m.h <= H - 3; })) continue;
      var seq = []; for (j = 0; j < n; j++) seq.push(j);
      var oA = seq.slice(); oA.ordenado = true;
      var oB = seq.slice().sort(function (a, b) { return ms[b].w - ms[a].w || a - b; });
      var pA = empacotarEm(ms, oA, W, H), pB = empacotarEm(ms, oB, W, H), pgs = pB.length < pA.length ? pB : pA;
      var res = { den: K.escalas[i], pgs: pgs.map(function (p) { var it = []; p.linhas.forEach(function (L) { L.it.sort(function (a, b) { return a - b; }); }); p.linhas.forEach(function (L) { it = it.concat(L.it); }); return { linhas: p.linhas.map(function (L) { return L.it.slice(); }), idx: it, min: Math.min.apply(null, it) }; }) };
      res.pgs.sort(function (a, b) { return a.min - b.min; });
      if (res.pgs.length <= Math.ceil(n / 2)) return res;
      if (!fb) fb = res;
    }
    return fb;
  }
  function planejarVistas(c, A0) {
    var pgs = [], A = A0 || c.A;
    arr(c.dados.ambientes).forEach(function (amb) {
      if (amb.status === "demolido" || arr(amb.pts).length < 3) return;
      var an = analiseDe(c, amb);
      if (!an || !an.vistas.length) return;
      /* ÁREA MOLHADA: a folha das vistas leva o DET. INSTALAÇÕES (pontos AF/AQ/ES e a altura de cada louça, dos conectores da família) — só na 1ª parte */
      var det = ehMolhada(c, amb) ? detInstalacoes(c, amb) : null, hCab = det && det.linhas.length ? Math.max(K.hCabecalho, det.h + 8) : K.hCabecalho;
      var vs = an.vistas, ep = empacotarVistas(vs, A, hCab), md = modoDoAmbiente(vs, A, hCab), partes = ep ? ep.pgs.length : Math.ceil(vs.length / md.por), i;
      if (!ep) { for (i = 0; i < partes; i++) pgs.push({ id: "vistas-int-" + amb.id + (partes > 1 ? "-" + (i + 1) : ""), amb: amb, nome: maiusc(amb.nome), an: an, vistas: vs.slice(i * md.por, (i + 1) * md.por), parte: i + 1, partes: partes, cols: md.cols, rows: md.rows, den: md.den, por: md.por, hCab: hCab, det: i === 0 ? det : null, molhada: !!det }); return; }
      ep.pgs.forEach(function (pg, q) {
        var pos = {}; pg.idx.forEach(function (o, t) { pos[o] = t; });
        pgs.push({ id: "vistas-int-" + amb.id + (partes > 1 ? "-" + (q + 1) : ""), amb: amb, nome: maiusc(amb.nome), an: an, vistas: pg.idx.map(function (o) { return vs[o]; }), nums: pg.idx.map(function (o) { return o + 1; }),
          arranjo: pg.linhas.map(function (L) { return L.map(function (o) { return pos[o]; }); }), parte: q + 1, partes: partes, cols: Math.max.apply(null, pg.linhas.map(function (L) { return L.length; })), rows: pg.linhas.length, den: ep.den, por: pg.idx.length, hCab: hCab, det: q === 0 ? det : null, molhada: !!det });
      });
    });
    return pgs;
  }

  /* ------------------------------------------------------------ etiqueta do ambiente (nome com traço por cima; caixa [piso | teto], H, A; nível) */
  function nivelTxt(z) { return (z > 0.0005 ? "+" : (z < -0.0005 ? "-" : "±")) + br(Math.abs(z), 2); }
  function etiqueta(D, x, y, amb, cod) {
    var T = D.E.T, d = DS(), nome = maiusc(amb.nome), wN = d.largTexto(nome, T.tabelaCab * 1.05), w = Math.max(wN + 2, 46), h = T.tabela * 1.35;
    D.linha(x, y, x + w, y, "ARQ-FINA");
    D.texto(x + w / 2, y + T.tabelaCab * 1.2, nome, T.tabelaCab * 1.05, { al: "C" });
    var yb = y + T.tabelaCab * 1.2 + 2.2, cp = cod.de(amb.piso) || "-", ct = cod.de(amb.forro) || "-";
    D.ret(x, yb, w, h * 2 + 1.2, "ARQ-TABELA"); D.linha(x + w / 2, yb, x + w / 2, yb + h, "ARQ-TABELA"); D.linha(x, yb + h, x + w, yb + h, "ARQ-TABELA");
    D.texto(x + w / 4, yb + h * 0.74, cp, T.tabela, { al: "C" }); D.texto(x + 3 * w / 4, yb + h * 0.74, ct, T.tabela, { al: "C" });
    D.texto(x + w / 2, yb + h + h * 0.78 + 0.4, "H = " + Math.round(num(amb.pe, 0) * 100) + "cm   A = " + br(num(amb.area, 0), 2) + " m²", T.tabela, { al: "C" });
    /* nível acabado em planta: círculo com os quadrantes pretos e o valor */
    var yc = yb + h * 2 + 1.2 + 5.6, r = 2.2;
    D.circ(x + w / 2 - 6, yc, r, "ARQ-SIMBOLO");
    D.add('<path d="M ' + n(x + w / 2 - 6) + "," + n(yc) + " L " + n(x + w / 2 - 6 + r) + "," + n(yc) + " A " + n(r) + " " + n(r) + " 0 0 1 " + n(x + w / 2 - 6) + "," + n(yc + r) + ' Z" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
    D.add('<path d="M ' + n(x + w / 2 - 6) + "," + n(yc) + " L " + n(x + w / 2 - 6 - r) + "," + n(yc) + " A " + n(r) + " " + n(r) + " 0 0 1 " + n(x + w / 2 - 6) + "," + n(yc - r) + ' Z" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
    D.texto(x + w / 2 - 2.6, yc + T.tabela * 0.36, nivelTxt(num(amb.base, 0)), T.tabela);
    return { w: w, h: (yc + r) - y };
  }

  /* ------------------------------------------------------------ triângulo de revestimento: ponta para BAIXO, código dentro */
  function triangulo(D, x, y, codigo) {
    var T = D.E.T, r = 4.2;
    D.poli([[x - r, y], [x + r, y], [x, y + r * 1.5]], "ARQ-LIDER", true);   /* camada LIDER: o código dentro do triângulo não conta como texto sobre linha */
    D.texto(x, y + r * 0.74, codigo, T.nota * 0.8, { al: "C" });
  }
  function colocarTriangulo(D, X0, Ytop, Ypiso, Lmm, codigo) {
    var fr = [0.5, 0.35, 0.65, 0.2, 0.8, 0.12, 0.88], ys = [0.2, 0.35, 0.5], i, j, r = 4.6;
    for (j = 0; j < ys.length; j++) for (i = 0; i < fr.length; i++) {
      var x = X0 + Lmm * fr[i], y = Ytop + (Ypiso - Ytop) * ys[j];
      if (D.livre([x - r - 0.3, y - 0.4, x + r + 0.3, y + r * 1.5 + 0.8], 0.2)) { triangulo(D, x, y, codigo); return true; }
    }
    /* parede cheia de móvel e cota (o Quarto, vista A: 15/11/2026 o triângulo não saía): varredura fina da face inteira antes de desistir */
    for (j = 0; j < 14; j++) for (i = 0; i < 24; i++) {
      var x2 = X0 + Lmm * (0.04 + 0.92 * i / 23), y2 = Ytop + (Ypiso - Ytop) * (0.06 + 0.78 * j / 13);
      if (D.livre([x2 - r - 0.3, y2 - 0.4, x2 + r + 0.3, y2 + r * 1.5 + 0.8], 0.2)) { triangulo(D, x2, y2, codigo); return true; }
    }
    return false;
  }

  /* nível acabado em vista: triângulo cheio sobre a linha do piso e o valor ("±0,00" = o piso acabado do ambiente) */
  function colocarNivel(D, X0, Ypiso, Lmm, amb) {
    var T = D.E.T, fr = [0.5, 0.25, 0.75, 0.1, 0.9, 0.38, 0.62], i, w = 15, h = 3.4, t = nivelTxt(num(amb.base, 0));
    for (i = 0; i < fr.length; i++) {
      var x = X0 + Lmm * fr[i] - w / 2, y = Ypiso - 3.6;
      if (x < X0 + 1 || x + w > X0 + Lmm - 1) continue;
      if (D.livre([x - 0.3, y - 0.6, x + w + 0.3, Ypiso - 0.8], 0.2)) {
        D.cheio([[x + 1.6, y + 0.4], [x + 3.4, y + 0.4], [x + 2.5, Ypiso - 0.1]], "#000");
        D.texto(x + 4.4, Ypiso - 1.6, t, T.nota * 0.9);
        return true;
      }
    }
    return false;
  }

  /* área líquida da face de uma vista (largura × pé-direito − vãos) */
  function areaFace(v) {
    var a = v.L * v.H; arr(v.vaos).forEach(function (o) { a -= (o.u1 - o.u0) * (Math.min(o.y1, v.H) - Math.max(o.y0, 0)); });
    return Math.max(0, a);
  }

  /* ------------------------------------------------------------ a página de vistas internas */
  function escolherEscala(vistas, cw, ch) {
    var AIm = AI()._int, i, j;
    for (i = 0; i < K.escalas.length; i++) {
      var k = 1000 / K.escalas[i], cabe = true;
      for (j = 0; j < vistas.length; j++) { var md = AIm.medirVista(vistas[j], k); if (md.w > cw || md.h > ch) { cabe = false; break; } }
      if (cabe) return K.escalas[i];
    }
    return K.escalas[K.escalas.length - 1];
  }
  /* a etiqueta do ambiente DENTRO da vista (referência p13): nome e "A = 5,05 m²" num canto livre da parede, em cima do piso */
  function colocarEtiquetaVista(D, X0, Ypiso, Lmm, amb, Hmm) {
    var T = D.E.T, d = DS(), nome = maiusc(amb.nome), ar = "A = " + br(num(amb.area, 0), 2) + " m²", w = Math.max(d.largTexto(nome, T.nota * 1.1), d.largTexto(ar, T.nota)) + 2, h = T.nota * 1.1 + T.nota * 1.4 + 1.4;
    var fr = [0.5, 0.3, 0.7, 0.15, 0.85, 0.4, 0.6, 0.22, 0.78], ys = [5.2, 9, 14, 20, 28, 38], i, j;
    for (j = 0; j < ys.length; j++) for (i = 0; i < fr.length; i++) {
      var xc = X0 + Lmm * fr[i], x = xc - w / 2, yb = Ypiso - ys[j];
      if (x < X0 + 1 || x + w > X0 + Lmm - 1 || yb - h < Ypiso - Hmm + 4) continue;
      if (D.livre([x - 0.4, yb - h - 0.4, x + w + 0.4, yb + 0.6], 0.2)) {
        D.linha(x, yb - h, x + w, yb - h, "ARQ-FINA");
        D.texto(xc, yb - T.nota * 1.5 - 0.2, nome, T.nota * 1.1, { al: "C" }); D.texto(xc, yb - 0.2, ar, T.nota, { al: "C" });
        return true;
      }
    }
    return false;
  }
  function desenharDet(D, x, y, w, det) {
    var T = D.E.T, QDm = QD();
    var linhas = det.linhas.map(function (L) { return [L.nome, L.af, L.aq, L.es]; });
    return QDm.tabela(D, x, y, w, "DET. INSTALAÇÕES", [{ t: "LOUÇA / PONTO", f: 3.2, al: "E" }, { t: ["ÁGUA FRIA", "AF (cm)"], f: 1, al: "C" }, { t: ["ÁGUA QUENTE", "AQ (cm)"], f: 1, al: "C" }, { t: ["ESGOTO", "ES (cm)"], f: 1, al: "C" }], linhas);
  }
  function desenharVistas(c, D, p) {
    var A = c.A, T = D.E.T, AIm = AI()._int, d = DS(), cod = codigosDe(c.dados), amb = p.amb;
    var et = etiqueta(D, A.x + 4, A.y + 2, amb, cod), xL = A.x + 4 + Math.max(et.w, 46) + 14, yL = A.y + 2, wL = A.x + A.w - xL - 4;
    /* a legenda de pintura (amostra de cor) e o quadro de revestimentos */
    var tw = Math.min(wL, 150), tx = xL;
    D.texto(tx, yL + T.tabelaCab * 0.8, (p.pag ? "LEGENDA REVESTIMENTO PAREDE" : "LEGENDA PINTURA PAREDE"), T.tabelaCab, { peso: 0.2 });
    var yy = yL + T.tabelaCab * 1.5 + 1.4, esp = amb.parede ? maiusc(amb.parede) : "", cd = cod.de(amb.parede), pag = p.pag || null, corTinta = AIm.corDeTexto(amb.parede);
    /* a amostra leva a cor da tinta (do TEXTO do acabamento); sem cor nomeada, cinza-claro e "informe" */
    D.fundo(tx, yy, 9, 5, corTinta || "#f2f2f2"); D.ret(tx, yy, 9, 5, "ARQ-TABELA"); if (!corTinta) D.linha(tx, yy + 5, tx + 9, yy, "ARQ-FINA");
    if (pag) {
      D.texto(tx + 11, yy + 2, cd + "  " + esp + "  -  PEÇA " + pag.a + " x " + pag.b + " cm", T.tabela);
      D.texto(tx + 11, yy + 5.2, "JUNTA / COR / MARCA / REF.: informe (o modelo só traz o texto do acabamento)", T.tabela * 0.9, { cor: VERMELHO });
    } else if (esp) {
      D.texto(tx + 11, yy + 2, cd + "  " + esp, T.tabela);
      D.texto(tx + 11, yy + 5.2, (corTinta ? "" : "COR / ") + "MARCA / REF.: informe (o modelo só traz o texto do acabamento)", T.tabela * 0.9, { cor: VERMELHO });
    } else D.texto(tx + 11, yy + 3.4, "ACABAMENTO DE PAREDE: informe", T.tabela, { cor: VERMELHO });
    /* o quadro de revestimentos: o código, a especificação e a área líquida das faces desta página */
    /* ⚠ o quadro é do AMBIENTE (é o que se compra): a área líquida de TODAS as faces, repetida em cada folha em que o ambiente se divide — somar só as faces da folha dava 2 quadros de 63 peças para 125 */
    var area = 0; arr(p.an && p.an.vistas ? p.an.vistas : p.vistas).forEach(function (v) { area += areaFace(v); });
    var Lq = esp ? [[cd, esp, br(area, 2)]] : [[{ t: "informe", cor: VERMELHO }, "", br(area, 2)]];
    if (pag) QD().tabela(D, tx, yy + 12.5, Math.min(tw, 150), "QUADRO DE PAGINAÇÃO DE PAREDE", [{ t: "CÓDIGO", f: 0.9, al: "E" }, { t: "ESPECIFICAÇÃO", f: 3, al: "E" }, { t: ["PEÇA", "cm"], f: 1, al: "C" }, { t: ["ÁREA", "m²"], f: 0.9, al: "D" }, { t: ["PEÇAS", "(sem perda)"], f: 1.2, al: "D" }], [[cd, esp, pag.a + " x " + pag.b, br(area, 2), String(Math.ceil(area / (pag.a * pag.b / 10000) - 1e-9))]]);
    if (pag) AP().quebrar("OBS.: ADICIONAR PERCENTUAL DE PERDA NA SOMA DA COMPRA DE MATERIAL. PAGINAÇÃO COM JUNTAS AMARRADAS EM 1/2 PEÇA, LADO MAIOR NA HORIZONTAL, 1ª PEÇA INTEIRA NO PISO, NO CANTO ESQUERDO DA VISTA: CONFERIR NA OBRA.", T.nota, Math.max(40, A.x + A.w - tx - 158)).forEach(function (ln, j) { D.texto(tx + 156, yy + 18 + j * T.nota * 1.4, ln, T.nota); });
    else QD().tabela(D, tx, yy + 12.5, Math.min(tw, 130), "QUADRO DE REVESTIMENTOS", [{ t: "CÓDIGO", f: 1, al: "E" }, { t: "ESPECIFICAÇÃO", f: 3.4, al: "E" }, { t: ["ÁREA", "m²"], f: 1, al: "D" }], Lq);
    /* DET. INSTALAÇÕES (área molhada): à direita do quadro de revestimentos */
    if (p.det && p.det.linhas.length) {
      var xDet = tx + Math.min(tw, 150) + 12, wDet = Math.min(150, A.x + A.w - xDet - 4);
      if (wDet >= 80) desenharDet(D, xDet, yL, wDet, p.det); else c.avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): sem largura para o DET. INSTALAÇÕES.");
    }
    /* a grade das vistas, na MESMA escala */
    var top = A.y + (p.hCab || K.hCabecalho) + 6, posV = null;
    if (p.arranjo) {   /* fileiras de largura variável (ver empacotarVistas): a posição de cada vista sai da medida dela */
      posV = []; var yAc = top;
      p.arranjo.forEach(function (fl) {
        var xAc = A.x + 4, hFl = 0;
        fl.forEach(function (ix) { var mm = AIm.medirVista(p.vistas[ix], 1000 / p.den); posV[ix] = { x: xAc, y: yAc }; xAc += mm.w + GAP_VISTAS; hFl = Math.max(hFl, mm.h); });
        yAc += hFl + GAP_VISTAS;
      });
    }
    var cols = Math.min(p.cols || 2, p.vistas.length), rows = Math.max(p.rows || 1, Math.ceil(p.vistas.length / cols)), cw = (A.w - 8) / cols, ch = (A.y + A.h - top) / rows, den = p.den || escolherEscala(p.vistas, cw - 2, ch - 3), k = 1000 / den;
    var semTri = 0, porPg = p.por || p.vistas.length;
    p.vistas.forEach(function (v, i) {
      v.prefixoTitulo = p.nome; if (pag) v.sufixoTitulo = "PAGINAÇÃO";
      var nV = p.nums ? p.nums[i] : i + 1 + ((p.parte || 1) - 1) * porPg;
      v.tituloVista = "VISTA " + (nV < 10 ? "0" : "") + nV + " - " + p.nome + (pag ? " - PAGINAÇÃO" : "");
      var iVista0 = D.s.length;   /* onde a vista começa no desenho: a malha de peças entra ANTES, por baixo dos vãos e dos móveis */
      var col = i % cols, lin = Math.floor(i / cols), md = AIm.medirVista(v, k), xc = posV ? posV[i].x : A.x + 4 + col * cw, yc = posV ? posV[i].y : top + lin * ch;
      var X0 = xc + md.nt.wE + md.cotaW, res = AIm.desenharVista(c, v, X0, yc, md, i + 1, p.an), Ytop = res.Ypiso - v.H * k;
      colocarNivel(D, X0, res.Ypiso, v.L * k, amb);
      colocarEtiquetaVista(D, X0, res.Ypiso, v.L * k, amb, v.H * k);
      if (pag) paginarFace(D, X0, Ytop, res.Ypiso, v, k, pag, iVista0);
      if (cd && !colocarTriangulo(D, X0, Ytop, res.Ypiso, v.L * k, cd)) { semTri++; c.avisos.push("Página " + (c.def && c.def.numero) + ": sem lugar livre para o triângulo de revestimento da vista " + v.letra + " de " + p.nome + "."); }
    });
    if (p.vistas.some(function (v) { return v.vaos.some(function (o) { return o.tipo === "porta" && !/correr/i.test(txt(o.famId) + " " + txt(o.nome)); }); })) c.avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): o sentido de abertura das portas (V tracejado) está com a dobradiça à esquerda: o modelo não traz o lado, conferir.");
    void d; void semTri; void GEO;
    return { escala: "1:" + den, den: den, etiqueta: et, codigos: cod.lista, quadro: { codigo: cd, area: area } };
  }

  /* ================================================================ PAGINAÇÃO DE PAREDE
   * As vistas internas dos ambientes com revestimento CERÂMICO de parede, com a malha de peças desenhada por baixo dos vãos e dos móveis, o início da
   * paginação (duas setas ortogonais + ponto, primeira peça em destaque) e o quadro CÓDIGO | ESPECIFICAÇÃO | PEÇA | ÁREA | PEÇAS.
   * ⚠ Nada inventado: a medida da peça é a que está no TEXTO do acabamento do ambiente ("Cerâmica 30x60"); sem medida, o ambiente NÃO ganha folha e entra
   * como pendência. A junta e a marca o modelo não traz: "informe" em vermelho. Convenção de desenho (não é dado do modelo): lado maior na horizontal,
   * juntas amarradas em 1/2 peça, 1ª peça inteira no piso, no canto esquerdo da vista — dita nas notas da folha. */
  var RE_CERAMICA = /cer[aâ]mic|porcelanat|azulej|pastilha|revestiment/i;
  function pecaDe(t) {
    t = semAcento(txt(t)); var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/i.exec(t);
    if (!m || !RE_CERAMICA.test(t)) return null;
    var a = Number(m[1]), b = Number(m[2]); if (!(a >= 5 && b >= 5)) return null;
    return { a: Math.max(a, b), b: Math.min(a, b) };   /* a = lado maior (horizontal), b = lado menor (altura da fiada), em cm */
  }
  function planejarPaginacao(c, A0) {
    var pgs = [];
    planejarVistas(c, A0).forEach(function (pv) {
      var tx = txt(pv.amb.parede); if (!RE_CERAMICA.test(semAcento(tx))) return;
      var pc = pecaDe(tx);
      if (!pc) { c.avisos.push("Paginação de parede de " + pv.nome + ": o modelo não traz a medida da peça (\"" + tx + "\"): informe (ex.: 30x60)."); return; }
      pgs.push({ id: "pag-parede-" + pv.id.replace(/^vistas-int-/, ""), amb: pv.amb, nome: pv.nome, an: pv.an, vistas: pv.vistas, nums: pv.nums, arranjo: pv.arranjo, parte: pv.parte, partes: pv.partes, cols: pv.cols, rows: pv.rows, den: pv.den, por: pv.por, hCab: pv.hCab, pag: pc });
    });
    return pgs;
  }
  function seta(D, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
    D.linha(x1, y1, x2, y2, "ARQ-SIMBOLO");
    D.cheio([[x2, y2], [x2 - ux * 2 - uy * 0.8, y2 - uy * 2 + ux * 0.8], [x2 - ux * 2 + uy * 0.8, y2 - uy * 2 - ux * 0.8]], "#000");
  }
  /* a malha da face (x0, Ytop..Ypiso, v.L x v.H em escala k): inserida em D.s na posição i0 (antes da vista) */
  function paginarFace(D, X0, Ytop, Ypiso, v, k, pag, i0) {
    var T = D.E.T, pw = pag.a / 100 * k, ph = pag.b / 100 * k, W = v.L * k, H = Ypiso - Ytop, n0 = D.s.length, r, m, nrows;
    if (!(pw > 1.2 && ph > 1.2)) return;
    nrows = Math.ceil(H / ph - 1e-9);
    for (r = 0; r < nrows; r++) {
      var yb = Ypiso - r * ph, yt = Math.max(Ytop, yb - ph), off = (r % 2) * pw / 2;
      if (r > 0) D.linha(X0, yb, X0 + W, yb, "ARQ-HACHURA", ' data-pag="1"');
      for (m = (off > 0 ? -1 : 0); X0 + off + m * pw < X0 + W - 0.05; m++) { var x = X0 + off + m * pw; if (x > X0 + 0.05) D.linha(x, yt, x, yb, "ARQ-HACHURA", ' data-pag="1"'); }
    }
    var novos = D.s.splice(n0); D.s.splice.apply(D.s, [i0, 0].concat(novos));
    /* a 1ª peça (inteira, no piso, no canto esquerdo) em destaque + as duas setas ortogonais e o ponto do início */
    var w1 = Math.min(pw, W), x1 = X0, y1 = Ypiso - ph;
    D.fundo(x1, y1, w1, ph, "#c8c8c8"); D.ret(x1, y1, w1, ph, "ARQ-PAREDE");
    D.add('<circle cx="' + n(x1 + 1.4) + '" cy="' + n(Ypiso - 1.4) + '" r="0.8" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
    seta(D, x1 + 1.4, Ypiso - 1.4, x1 + Math.min(9, w1 - 1.5), Ypiso - 1.4); seta(D, x1 + 1.4, Ypiso - 1.4, x1 + 1.4, Ypiso - Math.min(9, ph - 1.5));
    D.texto(x1 + w1 / 2, y1 + ph / 2 + 0.8, pag.a + " x " + pag.b, T.nota * 0.85, { al: "C", cor: VERMELHO });
    var lb = "INÍCIO DA PAGINAÇÃO", wl = DS().largTexto(lb, T.nota), yy;
    for (yy = y1 - 3; yy > Ytop + 6; yy -= 3.6) if (D.livre([X0 + 1.5, yy - 3.2, X0 + 3 + wl + 0.6, yy + 1], 0.2)) { D.texto(X0 + 3, yy, lb, T.nota); break; }
  }

  /* ================================================================ ÁREAS MOLHADAS
   * Banheiro, lavabo, suíte, cozinha, lavanderia e área de serviço: UMA folha por ambiente com a planta (1:25 do motor de interiores, com os marcadores das vistas A..D),
   * a imagem esquemática 3D (a foto da cena 3D do BIM, a mesma do caderno: sem o 3D aberto a folha diz isso e NÃO desenha por fora), os quadros LOUÇAS, METAIS, RALOS,
   * MARMORARIA, VIDROS E ESPELHOS e ELETRODOMÉSTICOS lidos das famílias e das peças de instalação do modelo, e as notas. As 4 vistas internas ficam na folha de vistas
   * do mesmo ambiente (a nota diz qual). O que a família não traz sai "informe" em vermelho. */
  /* ⚠ "Banho social" não casava ("banheir" não está em "banho"): o BANHO SOCIAL tinha louças e não gerava folha (caderno da 1.2.592). Além do nome, vale a LOUÇA no ambiente. */
  /* ⚠ revisão Codex 21/12, item 5: (a) "BWC" (a sigla de banheiro com suíte) não casava `\bwc\b` e o ambiente sem mobiliário era descartado; (b) "Suíte master" sem louça virava área molhada;
     (c) `\bbox\b` na lista de louças aceitava a CAMA BOX como indício de banheiro. Agora: o nome INEQUÍVOCO (BWC, WC, lavabo, banheiro, banho, sanitário/toalete, lavanderia, cozinha,
     área de serviço) basta; o nome AMBÍGUO (suíte, copa, tanque) e o ambiente sem nome de banheiro só contam com LOUÇA SANITÁRIA dentro: a categoria da família (bacia, lavatório, chuveiro, box de
     banho…) ou um CONECTOR HIDRÁULICO dela (água fria/quente ou esgoto, pelos conectores da família, o mesmo que o mapa hidráulico lê; pia e bebedouro não valem). */
  var RE_MOLHADA = /banheir|banho|\bb?wc\b|lavabo|sanit[aá]rio|toalete|cozinha|lavander|[áa]rea de servi[cç]o|a\.? ?servi[cç]o/i;
  var RE_LOUCA_FAM = /bacia|vaso.?sanit[aá]ri|sanit[aá]rio|lavat[oó]rio|chuveiro|ducha|ra-banho-box|box.?(de )?(vidro|banho|chuveiro)|mict[oó]rio|bid[eê]/i;   /* "vaso" sozinho NÃO (vaso de flores); tanque e cuba só com conector hidráulico da família (volta 2, item 5) */
  var RE_NAO_SANIT = /\bpia\b|cozinha|bebedouro/i;
  var RE_PONTO_AGUA = /bacia|vaso|lavat[oó]rio|chuveiro|ducha|mict[oó]rio|bid[eê]|tanque|torneira|\bpia\b|cuba|bancada|lavadora|m[aá]quina de lavar/i;
  var RE_MAQ_LAVAR = /lavadora|m[aá]quina de lavar|lava.?(e )?seca/i;   /* eletrodoméstico: tem conector, mas não faz do ambiente (garagem, depósito) uma área molhada */
  /* a família do móvel tem conector de água ou esgoto? (lista de conectores da família; sem o motor ou sem avaliador de família: não afirma) */
  function temConectorHidr(c, m) {
    var M = c.modelo, BI = dep("BimInst", "./biminst.js") || dep("BIMInst", "./biminst.js");
    if (!M || !BI || !BI.conectoresDe || typeof M.avaliarFam !== "function") return false;
    var fi = arr(M.estado && M.estado.familias).filter(function (f) { return String(f.id) === String(m.id); })[0];
    if (!fi) return false;
    try { var av = M.avaliarFam(fi.famId, fi.tipoId, fi.inst); return arr(av ? BI.conectoresDe(av, fi) : []).some(function (k) { return k && (k.sistema === "agua_fria" || k.sistema === "agua_quente" || k.sistema === "esgoto"); }); } catch (e) { return false; }
  }
  /* o móvel/louça está DENTRO do ambiente? Além do critério do caderno de interiores (categoria de móvel de vista), vale a louça/metal das famílias hidráulicas do RA (famId "hid-…", categoria "generico"):
     um BANHO com bacia, lavatório, chuveiro e ducha e o quadro LOUÇAS E METAIS saía vazio (só os ralos). Centro do contorno dentro do ambiente, mesmo pavimento. */
  function movelDentro(AIm, m, amb) {
    if (AIm.movelNoAmbiente(m, amb)) return true;
    if (!m || m.status === "demolido" || !/^hid-/.test(txt(m.famId)) || arr(m.pts).length < 3) return false;
    if (m.pav != null && amb.pav != null && m.pav !== amb.pav) return false;
    return GEO().pontoEmPol(GEO().centroide(m.pts), amb.pts);
  }
  function ehMolhada(c, amb) {
    if (RE_MOLHADA.test(txt(amb.nome))) return true;
    var AIm = AI() && AI()._int; if (!AIm) return false;
    return arr(c.dados.moveis).some(function (m) {
      if (m.status === "demolido" || !movelDentro(AIm, m, amb)) return false;
      var t = semAcento(txt(m.famId) + " " + txt(m.nome));
      return RE_LOUCA_FAM.test(t) || (!RE_NAO_SANIT.test(t) && RE_PONTO_AGUA.test(t) && !RE_MAQ_LAVAR.test(t) && temConectorHidr(c, m));
    });
  }
  /* DET. INSTALAÇÕES: para cada louça do ambiente, a altura (cm, do piso acabado) dos pontos de ÁGUA FRIA, ÁGUA QUENTE e ESGOTO que a FAMÍLIA declara em seus conectores
     (js/biminst.js conectoresDe, o mesmo que o traçado hidráulico lê). Família sem conector do sistema: "-" (não tem ponto); louça sem NENHUM conector: "informe" em vermelho. Nada é inventado. */
  function detInstalacoes(c, amb) {
    var M = c.modelo, BI = dep("BimInst", "./biminst.js"), AIm = AI() && AI()._int, out = { linhas: [], h: 0, ok: false };
    if (!M || !BI || !BI.conectoresDe || typeof M.avaliarFam !== "function" || !AIm) return out;
    var fams = arr(M.estado && M.estado.familias), porId = {}; fams.forEach(function (f) { porId[String(f.id)] = f; });
    arr(c.dados.moveis).forEach(function (m) {
      if (m.status === "demolido" || !AIm.movelNoAmbiente(m, amb) || !RE_PONTO_AGUA.test(semAcento(txt(m.famId) + " " + txt(m.nome))) || /marm|marmoraria/.test(semAcento(txt(m.famId)))) return;
      var fi = porId[String(m.id)], av = null, cs = [];
      try { av = fi ? M.avaliarFam(fi.famId, fi.tipoId, fi.inst) : null; cs = av ? BI.conectoresDe(av, fi) : []; } catch (e) { cs = []; }
      var h = { agua_fria: null, agua_quente: null, esgoto: null };
      cs.forEach(function (k) { if (k.sistema in h && isFinite(k.y)) { var v = Math.round((k.y - num(amb.base, 0)) * 100); if (h[k.sistema] == null) h[k.sistema] = v; } });
      var inf = { t: "informe", cor: VERMELHO }, sem = !cs.length;
      function cel(v) { return sem ? inf : (v == null ? "-" : String(v)); }
      out.linhas.push({ nome: maiusc(m.nome), af: cel(h.agua_fria), aq: cel(h.agua_quente), es: cel(h.esgoto) });
    });
    if (out.linhas.length) { out.ok = true; out.h = 6 + 8 + out.linhas.length * 4.6; }
    return out;
  }
  var GRUPOS = [["LOUÇAS", "LC"], ["METAIS", "MT"], ["RALOS", "RL"], ["MARMORARIA", "MM"], ["VIDROS E ESPELHOS", "VD"], ["ELETRODOMÉSTICOS", "ED"]];
  function cmTxt(m) { return m == null || !isFinite(m) ? "" : String(Math.round(m * 1000) / 10).replace(".", ","); }
  function val(m, k) { var v = m.valores ? m.valores[k] : null; return v == null || v === "" ? null : v; }
  function dimTxt(m, a, b, c3) { var p = [a, b, c3].map(function (k) { return k ? val(m, k) : null; }).filter(function (v) { return typeof v === "number"; }); return p.length ? p.map(cmTxt).join(" x ") + " cm" : ""; }
  /* as linhas de quadro de UM móvel/família: [{ g: grupo, nome, espec, qtd }] — nada que a família não traga */
  /* louça/metal vindo das famílias do catálogo: "FABRICANTE, COD. 54361/54510, MATERIAL" (só o que a família traz; nada inventado) */
  function especFabricante(m) {
    var f = val(m, "Fabricante"), cod = val(m, "Codigo"), mt = val(m, "Material");
    return [f ? maiusc(f) : "", cod ? "COD. " + maiusc(cod) : "", mt ? maiusc(mt) : ""].filter(Boolean).join(", ");
  }
  function linhasDoMovel(m) {
    var t = semAcento(txt(m.famId) + " " + txt(m.nome)).toLowerCase(), L = [], inf = { t: "informe", cor: VERMELHO }, nome = maiusc(m.nome);
    function mat(k) { var v = val(m, k); return v == null ? "" : maiusc(v); }
    if (/bancada|tampo/.test(t)) {
      var tm = mat("Material_tampo") || mat("Tampo"), dm = dimTxt(m, "Comprimento", "Profundidade");
      L.push({ g: "MARMORARIA", nome: "BANCADA", espec: tm ? ("TAMPO " + tm + (dm ? ", " + dm : "")) : inf, qtd: 1 });
      var cubas = val(m, "Cubas"); if (typeof cubas === "number" ? cubas > 0 : val(m, "Com_cuba") === true) L.push({ g: "LOUÇAS", nome: "CUBA", espec: (mat("Cuba") ? mat("Cuba") + " - " : "") + (typeof cubas === "number" ? "DE APOIO" : "EMBUTIDA NA BANCADA"), qtd: typeof cubas === "number" ? cubas : 1 });
      if (val(m, "Com_espelho") === true) L.push({ g: "VIDROS E ESPELHOS", nome: "ESPELHO", espec: "H = " + cmTxt(val(m, "Altura_espelho")) + " cm" + (typeof val(m, "Base_espelho") === "number" ? ", BASE A " + cmTxt(val(m, "Base_espelho")) + " cm" : ""), qtd: 1 });
    } else if (/box/.test(t)) {
      var es = val(m, "Esp_vidro"), dd = dimTxt(m, "Largura", "Profundidade", "Altura");
      L.push({ g: "VIDROS E ESPELHOS", nome: "BOX DE VIDRO", espec: [maiusc(val(m, "Modelo") || ""), val(m, "Porta") ? "PORTA DE " + maiusc(val(m, "Porta")) : "", dd, typeof es === "number" ? "VIDRO " + Math.round(es * 1000) + " mm" : "", mat("Perfil") ? "PERFIL " + mat("Perfil") : ""].filter(Boolean).join(", ") || inf, qtd: 1 });
    } else if (/chuveiro|ducha|torneira|misturador|registro/.test(t)) {
      var al = val(m, "Altura_ponto");
      L.push({ g: "METAIS", nome: nome, espec: [typeof al === "number" ? "PONTO A " + cmTxt(al) + " cm DO PISO" : "", val(m, "Fabricante") || val(m, "Codigo") ? especFabricante(m) : mat("Material")].filter(Boolean).join(", ") || inf, qtd: 1 });
    } else if (/bacia|vaso|lavat|tanque|bide|mict|\bpia\b|cuba/.test(t) || txt(m.categoria) === "loucas") {
      L.push({ g: "LOUÇAS", nome: nome, espec: especFabricante(m) || inf, qtd: 1 });
    } else if (/geladeira|lavadora|lava e seca|fogao|cooktop|forno|coifa|micro|lava-lou|torre quente/.test(t)) {
      var d3 = dimTxt(m, "Largura", "Profundidade", "Altura") || dimTxt(m, "Comprimento", "Profundidade", "Altura");
      L.push({ g: "ELETRODOMÉSTICOS", nome: nome, espec: d3 ? d3 : inf, qtd: 1 });
    }
    return L;
  }
  function quadrosDoAmbiente(c, amb, pontos) {
    var AIm = AI()._int, G = GEO(), porGrupo = {}, out = {};
    GRUPOS.forEach(function (g) { porGrupo[g[0]] = {}; out[g[0]] = []; });
    function somar(l) { var chave = l.nome + "|" + (typeof l.espec === "string" ? l.espec : "?"); var o = porGrupo[l.g]; if (!o[chave]) o[chave] = { nome: l.nome, espec: l.espec, qtd: 0 }; o[chave].qtd += l.qtd; }
    arr(c.dados.moveis).forEach(function (m) { if (m.status === "demolido" || !movelDentro(AIm, m, amb)) return; linhasDoMovel(m).forEach(somar); });
    arr(pontos).forEach(function (q) {
      if (q.pav !== amb.pav || !/ralo|caixa sifonada/i.test(txt(q.rotulo)) || !G.pontoEmPol([q.x, q.z], amb.pts)) return;
      somar({ g: "RALOS", nome: maiusc(q.rotulo), espec: txt(q.detalhe) ? maiusc(q.detalhe) : { t: "informe", cor: VERMELHO }, qtd: 1 });
    });
    GRUPOS.forEach(function (g, gi) {
      var i = 0; Object.keys(porGrupo[g[0]]).forEach(function (k) { var o = porGrupo[g[0]][k]; i++; out[g[0]].push({ item: g[1] + i, qtd: o.qtd, nome: o.nome, espec: o.espec }); });
      void gi;
    });
    return out;
  }
  /* quadro ITEM | QTD | ESPECIFICAÇÃO | AMBIENTE com a especificação em quantas linhas precisar (o D.tabela só encolhe o texto) */
  function quadroQuebra(D, x, y, w, titulo, linhas) {
    var T = D.E.T, f = [0.62, 0.55, 5.2, 1.5], tot = 0, i; f.forEach(function (q) { tot += q; });
    var cw = f.map(function (q) { return q / tot * w; }), cx = [0], hh = T.tabela, yy = y;
    for (i = 0; i < cw.length; i++) cx.push(cx[i] + cw[i]);
    D.texto(x, yy + T.tabelaCab * 0.8, titulo, T.tabelaCab, { peso: 0.2 }); yy += T.tabelaCab * 1.5 + 1.2;
    var hCab = 5.2, cab = ["ITEM", "QTD", "ESPECIFICAÇÃO", "AMBIENTE"], y0 = yy;
    cab.forEach(function (t, j) { D.fundo(x + cx[j], yy, cw[j], hCab, "#ececec"); D.texto(x + cx[j] + cw[j] / 2, yy + hCab / 2, t, T.tabelaCab * 0.8, { al: "C", meio: true }); });
    D.ret(x, yy, w, hCab, "ARQ-TABELA"); yy += hCab;
    linhas.forEach(function (L) {
      var cel = L.map(function (v, j) { var t = v && typeof v === "object" ? v.t : txt(v); return { ls: j >= 2 ? AP().quebrar(t, hh, cw[j] - 2.5) : [t], cor: v && typeof v === "object" ? v.cor : null }; });
      var nl = 1; cel.forEach(function (q) { nl = Math.max(nl, q.ls.length); });
      var hl = nl * hh * 1.35 + 2;
      cel.forEach(function (q, j) { q.ls.forEach(function (ln, k) { D.texto(x + cx[j] + (j < 2 ? cw[j] / 2 : 1.3), yy + 1.2 + hh * 0.85 + k * hh * 1.35, ln, hh, { al: j < 2 ? "C" : undefined, cor: q.cor }); }); });
      yy += hl; D.linha(x, yy, x + w, yy, "ARQ-TABELA");
    });
    for (i = 0; i <= cw.length; i++) D.linha(x + cx[i], y0, x + cx[i], yy, "ARQ-TABELA");
    return yy;
  }
  function planejarMolhadas(c, pontos) {
    var pgs = [];
    arr(c.dados.ambientes).forEach(function (amb) {
      if (amb.status === "demolido" || arr(amb.pts).length < 3 || !ehMolhada(c, amb)) return;
      var an = analiseDe(c, amb); if (!an || !an.vistas.length) return;
      pgs.push({ id: "molhada-" + amb.id, amb: amb, nome: maiusc(amb.nome), an: an, quadros: quadrosDoAmbiente(c, amb, pontos), tituloPag: "DETALHE - " + maiusc(amb.nome) + " - PLANTA E ESPECIFICAÇÕES" });
    });
    return pgs;
  }
  /* a folha de área molhada. F = o utilitário de fotos do caderno (F.temFoto, caixaModelo, argsIso, fotoDe); pagVistas = nº da folha das vistas internas do ambiente */
  /* "A E D: FOLHA 05; B E C: FOLHA 06" (as letras agrupadas pela folha, na ordem das letras); sem mapa, o texto de sempre */
  function notaFolhas(mapa, unico, f2) {
    if (!mapa) return "A, B, C E D: " + (unico ? "FOLHA " + f2(unico) + " DO CADERNO" : "ver a folha de vistas internas");
    var por = {}, ordem = [], letras = Object.keys(mapa).sort();
    letras.forEach(function (l) { var f = f2(mapa[l]); if (!por[f]) { por[f] = []; ordem.push(f); } por[f].push(l); });
    if (!ordem.length) return "A, B, C E D: ver a folha de vistas internas";
    return ordem.map(function (f) { var ls = por[f]; return (ls.length > 1 ? ls.slice(0, -1).join(", ") + " E " + ls[ls.length - 1] : ls[0]) + ": FOLHA " + f; }).join("; ") + " DO CADERNO";
  }
  function desenharMolhada(c, D, p, F, pagVistas) {
    var A = c.A, T = D.E.T, d = DS(), AIm = AI()._int, amb = p.amb, wL = Math.round(A.w * 0.5), res = { escala: "SEM ESCALA" }, avisos = c.avisos;
    /* PLANTA (esquerda): o recorte do ambiente com os marcadores das vistas A..D */
    var A0 = c.A; c.A = { x: A.x, y: A.y, w: wL - 4, h: Math.round(A.h * 0.72) };
    /* 1:20 quando o ambiente cabe (a folha de área molhada é de detalhe); senão o motor escolhe (1:25, 1:50…) */
    var bbA = amb.bbox || GEO().bbox(amb.pts), jan = AIm.JANELA_M || 0.5, w20 = (bbA[2] - bbA[0] + 2 * jan) * 50 + 16, h20 = (bbA[3] - bbA[1] + 2 * jan) * 50 + 16 + 18 + 22, esc0 = c.escForcada;
    var w25 = (bbA[2] - bbA[0] + 2 * jan) * 40 + 16, h25 = (bbA[3] - bbA[1] + 2 * jan) * 40 + 16 + 18 + 22;
    if (w20 <= c.A.w && h20 <= c.A.h) c.escForcada = 20; else if (w25 <= c.A.w && h25 <= c.A.h) c.escForcada = 25;
    else {   /* ⚠ rodada de acabamento 21/12/2026: um banho alongado (exemplo sintético: 1,8 x 2,8 m) não cabe em 1:25 na área da planta e o motor caía em 1:50/1:75, com o desenho minúsculo e os marcadores das vistas (22 mm) tomando o ambiente. Tenta 1:30 e 1:40 antes. */
      [30, 40].forEach(function (den) { var kk = 1000 / den; if (!c.escForcada && (bbA[2] - bbA[0] + 2 * jan) * kk + 16 <= c.A.w && (bbA[3] - bbA[1] + 2 * jan) * kk + 16 + 18 + 22 <= c.A.h) c.escForcada = den; });
    }
    c.metrosBarra = 2; c.tituloPlanta = "PLANTA BAIXA - " + p.nome; c.loucasNaPlanta = true; c.marcadoresDepois = !c.molhadaAntes;   /* a tentativa ímpar do caderno (c.molhadaAntes) inverte a ordem: nos ambientes apertados os marcadores primeiro */
    /* ⚠ revisão Codex 21/12, item 6: cada marcador aponta para a folha que contém AQUELA vista. pagVistas pode ser o mapa { letra: nº da folha } (o caderno monta pelo plano) ou, por compatibilidade, um nº único */
    var mapaFolhas = pagVistas && typeof pagVistas === "object" ? pagVistas : null;
    function f2(n0) { return n0 ? (String(n0).length < 2 ? "0" + n0 : String(n0)) : "--"; }
    try { res = AIm.desenharPlanta(c, p.an, function (v) { return mapaFolhas ? f2(mapaFolhas[v && v.letra]) : f2(pagVistas); }, function () { return "--"; }); } finally { c.A = A0; c.escForcada = esc0; c.metrosBarra = 0; c.tituloPlanta = null; c.loucasNaPlanta = false; c.marcadoresDepois = false; }
    (res.avisos || []).forEach(function (a) { avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): " + a); });
    /* IMAGEM ESQUEMÁTICA 3D (direita, em cima): só sai com a foto da cena 3D do BIM; sem ela NÃO se desenha caixa vermelha na folha (a pendência vai ao check-list pelos avisos) e os quadros sobem */
    var xR = A.x + wL + 4, wR = A.w - wL - 8, yI = A.y + 2, hI = Math.round(A.h * 0.36), foto = null, y = yI;
    if (F && F.temFoto) {
      var bb = amb.bbox || GEO().bbox(amb.pts), b = { x0: bb[0] - 0.3, z0: bb[1] - 0.3, x1: bb[2] + 0.3, z1: bb[3] + 0.3, y0: amb.base - 0.05, y1: amb.base + num(amb.pe, 2.6) };
      foto = F.fotoDe("molhada-" + amb.id, F.argsIso(b, 45));
    }
    if (foto) {
      var hF = hI - 12, wm = Math.min(wR, hF * foto.w / foto.h), hm = wm * foto.h / foto.w;
      D.add('<image data-im="' + foto.key + '" x="' + n(xR) + '" y="' + n(yI) + '" width="' + n(wm) + '" height="' + n(hm) + '" preserveAspectRatio="none" href="' + foto.href + '"/>'); D.ret(xR, yI, wm, hm, "ARQ-FINA");
      tituloAbaixoComum(D, xR, yI + hm + 2, "IMAGEM ESQUEMÁTICA - " + p.nome, "SEM ESCALA");
      y = yI + hm + 2 + 12;
    } else avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): a imagem esquemática 3D não saiu — o 3D do BIM não está aberto.");
    /* QUADROS (direita): só os que têm item; o grupo sem item não ganha quadro */
    var QDm = QD(), tot = 0;
    GRUPOS.forEach(function (g) {
      var it = p.quadros[g[0]]; if (!it.length) return; tot += it.length;
      var linhas = it.map(function (q) { var base = q.nome + (typeof q.espec === "string" && q.espec ? " - " + q.espec : ""); return [q.item, (q.qtd < 10 ? "0" : "") + q.qtd, typeof q.espec === "string" ? base : { t: q.nome + " - informe", cor: VERMELHO }, maiusc(amb.nome)]; });
      y = quadroQuebra(D, xR, y, wR, g[0], linhas) + 3;
    });
    if (!tot) avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): o modelo não traz louças, metais, ralos, marmoraria, vidros ou eletrodomésticos neste ambiente.");
    if (y > A.y + A.h) avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): os quadros passam da folha.");
    /* NOTAS (esquerda, embaixo) */
    var xN = A.x + 4, yN = A.y + Math.round(A.h * 0.77) + 6, notas = ["VISTAS INTERNAS " + notaFolhas(mapaFolhas, pagVistas, f2) + " (cada marcador da planta leva o número da folha).",
      "DET. INSTALAÇÕES: pontos de água, esgoto e ralos conforme os projetos hidrossanitário e elétrico; conferir alturas no local antes de assentar o revestimento.",
      "Quantidades dos quadros lidas das famílias do modelo; o que a família não traz está em vermelho: informar antes de emitir.",
      "Acrescentar o percentual de perda na soma da compra do material."];
    D.texto(xN, yN, "NOTAS", T.tabelaCab, { peso: 0.2 }); yN += T.tabelaCab * 1.5;
    notas.forEach(function (t0, i) { AP().quebrar((i + 1) + "- " + t0, T.nota, wL - 10).forEach(function (ln) { if (yN < A.y + A.h - 1) { D.texto(xN, yN + T.nota * 0.8, ln, T.nota); yN += T.nota * 1.4; } }); });
    return { escala: res.escala || "1:25", itens: tot };
  }

  /* o título embaixo, comum às folhas do caderno executivo (vistas, cortes, fachadas, esquadrias, marmoraria, marcenaria): mesmo desenho da vista humanizada */
  function tituloAbaixoComum(D, x, yBase, nome, escala) { var AIm = AI(); return AIm && AIm._int && AIm._int.tituloAbaixo ? AIm._int.tituloAbaixo(D, x, yBase, nome, escala) : 0; }
  var ArqCadAmbientes = { VERSAO: 1, _empacote: { cabeNaFolha: cabeNaFolha, empacotarEm: empacotarEm }, K: K, planejarVistas: planejarVistas, desenharVistas: desenharVistas, codigosDe: codigosDe, etiqueta: etiqueta, areaFace: areaFace, analiseDe: analiseDe, escolherEscala: escolherEscala, nivelTxt: nivelTxt, planejarPaginacao: planejarPaginacao, pecaDe: pecaDe, paginarFace: paginarFace, planejarMolhadas: planejarMolhadas, ehMolhada: ehMolhada, detInstalacoes: detInstalacoes, tituloAbaixo: tituloAbaixoComum, desenharMolhada: desenharMolhada, quadrosDoAmbiente: quadrosDoAmbiente, linhasDoMovel: linhasDoMovel, RE_MOLHADA: RE_MOLHADA, GRUPOS: GRUPOS };
  global.ArqCadAmbientes = ArqCadAmbientes;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadAmbientes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
