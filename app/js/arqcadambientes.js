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
    return AIm.analisar(cI, a2);
  }
  /* a grade da página: 1:25 em 2 x 2 se as 4 paredes couberem; senão 1:25 em UMA coluna (2 vistas por página); senão a menor escala (2 x 2) em que cabem */
  function celula(A, cols, nv) { var rows = Math.ceil(nv / cols); return { cols: cols, rows: rows, cw: (A.w - 8) / cols, ch: (A.h - K.hCabecalho - 6) / rows }; }
  function cabe(vistas, den, cel) {
    var AIm = AI()._int, k = 1000 / den, j;
    for (j = 0; j < vistas.length; j++) { var md = AIm.medirVista(vistas[j], k); if (md.w > cel.cw - 2 || md.h > cel.ch - 3) return false; }
    return true;
  }
  function modoDoAmbiente(vistas, A) {
    if (cabe(vistas, 25, celula(A, 2, Math.min(4, vistas.length)))) return { cols: 2, por: 4, den: 25 };
    if (cabe(vistas, 25, celula(A, 1, 2))) return { cols: 1, por: 2, den: 25 };
    var cel = celula(A, 2, Math.min(4, vistas.length)), i;
    for (i = 0; i < K.escalas.length; i++) if (cabe(vistas, K.escalas[i], cel)) return { cols: 2, por: 4, den: K.escalas[i] };
    return { cols: 2, por: 4, den: K.escalas[K.escalas.length - 1] };
  }
  function planejarVistas(c, A0) {
    var pgs = [], A = A0 || c.A;
    arr(c.dados.ambientes).forEach(function (amb) {
      if (amb.status === "demolido" || arr(amb.pts).length < 3) return;
      var an = analiseDe(c, amb);
      if (!an || !an.vistas.length) return;
      var vs = an.vistas, md = modoDoAmbiente(vs, A), partes = Math.ceil(vs.length / md.por), i;
      for (i = 0; i < partes; i++) pgs.push({ id: "vistas-int-" + amb.id + (partes > 1 ? "-" + (i + 1) : ""), amb: amb, nome: maiusc(amb.nome), an: an, vistas: vs.slice(i * md.por, (i + 1) * md.por), parte: i + 1, partes: partes, cols: md.cols, den: md.den });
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
    D.texto(x + w / 2, yb + h + h * 0.78 + 0.4, "H = " + Math.round(num(amb.pe, 0) * 100) + "cm   A = " + br(num(amb.area, 0), 1).replace(",0", "") + " m²", T.tabela, { al: "C" });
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
  function desenharVistas(c, D, p) {
    var A = c.A, T = D.E.T, AIm = AI()._int, d = DS(), cod = codigosDe(c.dados), amb = p.amb;
    var et = etiqueta(D, A.x + 4, A.y + 2, amb, cod), xL = A.x + 4 + Math.max(et.w, 46) + 14, yL = A.y + 2, wL = A.x + A.w - xL - 4;
    /* a legenda de pintura (amostra de cor) e o quadro de revestimentos */
    var tw = Math.min(wL, 150), tx = xL;
    D.texto(tx, yL + T.tabelaCab * 0.8, (p.pag ? "LEGENDA REVESTIMENTO PAREDE" : "LEGENDA PINTURA PAREDE"), T.tabelaCab, { peso: 0.2 });
    var yy = yL + T.tabelaCab * 1.5 + 1.4, esp = amb.parede ? maiusc(amb.parede) : "", cd = cod.de(amb.parede), pag = p.pag || null;
    D.fundo(tx, yy, 9, 5, "#f2f2f2"); D.ret(tx, yy, 9, 5, "ARQ-TABELA"); D.linha(tx, yy + 5, tx + 9, yy, "ARQ-FINA");
    if (pag) {
      D.texto(tx + 11, yy + 2, cd + "  " + esp + "  -  PEÇA " + pag.a + " x " + pag.b + " cm", T.tabela);
      D.texto(tx + 11, yy + 5.2, "JUNTA / COR / MARCA / REF.: informe (o modelo só traz o texto do acabamento)", T.tabela * 0.9, { cor: VERMELHO });
    } else if (esp) {
      D.texto(tx + 11, yy + 2, cd + "  " + esp, T.tabela);
      D.texto(tx + 11, yy + 5.2, "COR / MARCA / REF.: informe (o modelo só traz o texto do acabamento)", T.tabela * 0.9, { cor: VERMELHO });
    } else D.texto(tx + 11, yy + 3.4, "ACABAMENTO DE PAREDE: informe", T.tabela, { cor: VERMELHO });
    /* o quadro de revestimentos: o código, a especificação e a área líquida das faces desta página */
    var area = 0; p.vistas.forEach(function (v) { area += areaFace(v); });
    var Lq = esp ? [[cd, esp, br(area, 2)]] : [[{ t: "informe", cor: VERMELHO }, "", br(area, 2)]];
    if (pag) QD().tabela(D, tx, yy + 12.5, Math.min(tw, 150), "QUADRO DE PAGINAÇÃO DE PAREDE", [{ t: "CÓDIGO", f: 0.9, al: "E" }, { t: "ESPECIFICAÇÃO", f: 3, al: "E" }, { t: ["PEÇA", "cm"], f: 1, al: "C" }, { t: ["ÁREA", "m²"], f: 0.9, al: "D" }, { t: ["PEÇAS", "(sem perda)"], f: 1.2, al: "D" }], [[cd, esp, pag.a + " x " + pag.b, br(area, 2), String(Math.ceil(area / (pag.a * pag.b / 10000) - 1e-9))]]);
    if (pag) AP().quebrar("OBS.: ADICIONAR PERCENTUAL DE PERDA NA SOMA DA COMPRA DE MATERIAL. PAGINAÇÃO COM JUNTAS AMARRADAS EM 1/2 PEÇA, LADO MAIOR NA HORIZONTAL, 1ª PEÇA INTEIRA NO PISO, NO CANTO ESQUERDO DA VISTA: CONFERIR NA OBRA.", T.nota, Math.max(40, A.x + A.w - tx - 158)).forEach(function (ln, j) { D.texto(tx + 156, yy + 18 + j * T.nota * 1.4, ln, T.nota); });
    else QD().tabela(D, tx, yy + 12.5, Math.min(tw, 130), "QUADRO DE REVESTIMENTOS", [{ t: "CÓDIGO", f: 1, al: "E" }, { t: "ESPECIFICAÇÃO", f: 3.4, al: "E" }, { t: ["ÁREA", "m²"], f: 1, al: "D" }], Lq);
    /* a grade das vistas, na MESMA escala */
    var top = A.y + K.hCabecalho + 6, cols = Math.min(p.cols || 2, p.vistas.length), rows = Math.ceil(p.vistas.length / cols), cw = (A.w - 8) / cols, ch = (A.y + A.h - top) / rows, den = p.den || escolherEscala(p.vistas, cw - 2, ch - 3), k = 1000 / den;
    var semTri = 0;
    p.vistas.forEach(function (v, i) {
      v.prefixoTitulo = p.nome; if (pag) v.sufixoTitulo = "PAGINAÇÃO";
      var iVista0 = D.s.length;   /* onde a vista começa no desenho: a malha de peças entra ANTES, por baixo dos vãos e dos móveis */
      var col = i % cols, lin = Math.floor(i / cols), md = AIm.medirVista(v, k), xc = A.x + 4 + col * cw, yc = top + lin * ch;
      var X0 = xc + md.nt.wE + md.cotaW, res = AIm.desenharVista(c, v, X0, yc, md, i + 1, p.an), Ytop = res.Ypiso - v.H * k;
      colocarNivel(D, X0, res.Ypiso, v.L * k, amb);
      if (pag) paginarFace(D, X0, Ytop, res.Ypiso, v, k, pag, iVista0);
      if (cd && !colocarTriangulo(D, X0, Ytop, res.Ypiso, v.L * k, cd)) { semTri++; c.avisos.push("Página " + (c.def && c.def.numero) + ": sem lugar livre para o triângulo de revestimento da vista " + v.letra + " de " + p.nome + "."); }
    });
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
      pgs.push({ id: "pag-parede-" + pv.id.replace(/^vistas-int-/, ""), amb: pv.amb, nome: pv.nome, an: pv.an, vistas: pv.vistas, parte: pv.parte, partes: pv.partes, cols: pv.cols, den: pv.den, pag: pc });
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
  var RE_MOLHADA = /banheir|\bwc\b|lavabo|su[ií]te|cozinha|lavander|[áa]rea de servi[cç]o|a\.? ?servi[cç]o/i;
  var GRUPOS = [["LOUÇAS", "LC"], ["METAIS", "MT"], ["RALOS", "RL"], ["MARMORARIA", "MM"], ["VIDROS E ESPELHOS", "VD"], ["ELETRODOMÉSTICOS", "ED"]];
  function cmTxt(m) { return m == null || !isFinite(m) ? "" : String(Math.round(m * 1000) / 10).replace(".", ","); }
  function val(m, k) { var v = m.valores ? m.valores[k] : null; return v == null || v === "" ? null : v; }
  function dimTxt(m, a, b, c3) { var p = [a, b, c3].map(function (k) { return k ? val(m, k) : null; }).filter(function (v) { return typeof v === "number"; }); return p.length ? p.map(cmTxt).join(" x ") + " cm" : ""; }
  /* as linhas de quadro de UM móvel/família: [{ g: grupo, nome, espec, qtd }] — nada que a família não traga */
  function linhasDoMovel(m) {
    var t = semAcento(txt(m.famId) + " " + txt(m.nome)).toLowerCase(), L = [], inf = { t: "informe", cor: VERMELHO }, nome = maiusc(m.nome);
    function mat(k) { var v = val(m, k); return v == null ? "" : maiusc(v); }
    if (/bancada|tampo/.test(t) && !/espelho$/.test(t)) {
      var tm = mat("Material_tampo") || mat("Tampo"), dm = dimTxt(m, "Comprimento", "Profundidade");
      L.push({ g: "MARMORARIA", nome: "BANCADA", espec: tm ? ("TAMPO " + tm + (dm ? ", " + dm : "")) : inf, qtd: 1 });
      var cubas = val(m, "Cubas"); if (typeof cubas === "number" ? cubas > 0 : val(m, "Com_cuba") === true) L.push({ g: "LOUÇAS", nome: "CUBA", espec: (mat("Cuba") ? mat("Cuba") + " - " : "") + (typeof cubas === "number" ? "DE APOIO" : "EMBUTIDA NA BANCADA"), qtd: typeof cubas === "number" ? cubas : 1 });
      if (val(m, "Com_espelho") === true) L.push({ g: "VIDROS E ESPELHOS", nome: "ESPELHO", espec: "H = " + cmTxt(val(m, "Altura_espelho")) + " cm" + (typeof val(m, "Base_espelho") === "number" ? ", BASE A " + cmTxt(val(m, "Base_espelho")) + " cm" : ""), qtd: 1 });
    } else if (/box/.test(t)) {
      var es = val(m, "Esp_vidro"), dd = dimTxt(m, "Largura", "Profundidade", "Altura");
      L.push({ g: "VIDROS E ESPELHOS", nome: "BOX DE VIDRO", espec: [maiusc(val(m, "Modelo") || ""), val(m, "Porta") ? "PORTA DE " + maiusc(val(m, "Porta")) : "", dd, typeof es === "number" ? "VIDRO " + Math.round(es * 1000) + " mm" : "", mat("Perfil") ? "PERFIL " + mat("Perfil") : ""].filter(Boolean).join(", ") || inf, qtd: 1 });
    } else if (/chuveiro|ducha|torneira|misturador|registro/.test(t)) {
      var al = val(m, "Altura_ponto");
      L.push({ g: "METAIS", nome: nome, espec: [typeof al === "number" ? "PONTO A " + cmTxt(al) + " cm DO PISO" : "", mat("Material")].filter(Boolean).join(", ") || inf, qtd: 1 });
    } else if (/bacia|vaso|lavat|tanque|bide|mict|\bpia\b|cuba/.test(t) || txt(m.categoria) === "loucas") {
      L.push({ g: "LOUÇAS", nome: nome, espec: mat("Material") || inf, qtd: 1 });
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
    arr(c.dados.moveis).forEach(function (m) { if (m.status === "demolido" || !AIm.movelNoAmbiente(m, amb)) return; linhasDoMovel(m).forEach(somar); });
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
      if (amb.status === "demolido" || arr(amb.pts).length < 3 || !RE_MOLHADA.test(txt(amb.nome))) return;
      var an = analiseDe(c, amb); if (!an || !an.vistas.length) return;
      pgs.push({ id: "molhada-" + amb.id, amb: amb, nome: maiusc(amb.nome), an: an, quadros: quadrosDoAmbiente(c, amb, pontos) });
    });
    return pgs;
  }
  /* a folha de área molhada. F = o utilitário de fotos do caderno (F.temFoto, caixaModelo, argsIso, fotoDe); pagVistas = nº da folha das vistas internas do ambiente */
  function desenharMolhada(c, D, p, F, pagVistas) {
    var A = c.A, T = D.E.T, d = DS(), AIm = AI()._int, amb = p.amb, wL = Math.round(A.w * 0.5), res = { escala: "SEM ESCALA" }, avisos = c.avisos;
    /* PLANTA (esquerda): o recorte do ambiente com os marcadores das vistas A..D */
    var A0 = c.A; c.A = { x: A.x, y: A.y, w: wL - 4, h: Math.round(A.h * 0.72) };
    /* 1:20 quando o ambiente cabe (a folha de área molhada é de detalhe); senão o motor escolhe (1:25, 1:50…) */
    var bbA = amb.bbox || GEO().bbox(amb.pts), jan = AIm.JANELA_M || 0.5, w20 = (bbA[2] - bbA[0] + 2 * jan) * 50 + 16, h20 = (bbA[3] - bbA[1] + 2 * jan) * 50 + 16 + 18 + 22, esc0 = c.escForcada;
    var w25 = (bbA[2] - bbA[0] + 2 * jan) * 40 + 16, h25 = (bbA[3] - bbA[1] + 2 * jan) * 40 + 16 + 18 + 22;
    if (w20 <= c.A.w && h20 <= c.A.h) c.escForcada = 20; else if (w25 <= c.A.w && h25 <= c.A.h) c.escForcada = 25;
    c.metrosBarra = 2;
    try { res = AIm.desenharPlanta(c, p.an, function () { return pagVistas ? (String(pagVistas).length < 2 ? "0" + pagVistas : String(pagVistas)) : "--"; }, function () { return "--"; }); } finally { c.A = A0; c.escForcada = esc0; c.metrosBarra = 0; }
    (res.avisos || []).forEach(function (a) { avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): " + a); });
    /* IMAGEM ESQUEMÁTICA 3D (direita, em cima) */
    var xR = A.x + wL + 4, wR = A.w - wL - 8, yI = A.y + 2, hI = Math.round(A.h * 0.36);
    var hT = d.titulo(D, xR, yI, "IMAGEM ESQUEMÁTICA - " + p.nome, "SEM ESCALA", 2), yi = yI + hT + 2, hF = hI - hT - 2, foto = null;
    if (F && F.temFoto) {
      var bb = amb.bbox || GEO().bbox(amb.pts), b = { x0: bb[0] - 0.3, z0: bb[1] - 0.3, x1: bb[2] + 0.3, z1: bb[3] + 0.3, y0: amb.base - 0.05, y1: amb.base + num(amb.pe, 2.6) };
      foto = F.fotoDe("molhada-" + amb.id, F.argsIso(b, 45));
    }
    if (foto) {
      var wm = Math.min(wR, hF * foto.w / foto.h), hm = wm * foto.h / foto.w;
      D.add('<image data-im="' + foto.key + '" x="' + n(xR) + '" y="' + n(yi) + '" width="' + n(wm) + '" height="' + n(hm) + '" preserveAspectRatio="none" href="' + foto.href + '"/>'); D.ret(xR, yi, wm, hm, "ARQ-FINA");
    } else {
      D.ret(xR, yi, wR, hF, "ARQ-FINA");
      D.texto(xR + wR / 2, yi + hF / 2 - 1, "IMAGEM 3D DO AMBIENTE: ABRA O MODELO NO BIM PARA GERAR", T.nota, { al: "C", cor: VERMELHO });
      D.texto(xR + wR / 2, yi + hF / 2 + 3, "(A FOTO SAI DA PRÓPRIA CENA 3D; NADA É DESENHADO POR FORA)", T.nota * 0.9, { al: "C", cor: VERMELHO });
      avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): a imagem esquemática 3D não saiu — o 3D do BIM não está aberto.");
    }
    /* QUADROS (direita, embaixo): só os que têm item; o grupo sem item não ganha quadro */
    var y = yI + hI + 4, QDm = QD(), tot = 0;
    GRUPOS.forEach(function (g) {
      var it = p.quadros[g[0]]; if (!it.length) return; tot += it.length;
      var linhas = it.map(function (q) { var base = q.nome + (typeof q.espec === "string" && q.espec ? " - " + q.espec : ""); return [q.item, (q.qtd < 10 ? "0" : "") + q.qtd, typeof q.espec === "string" ? base : { t: q.nome + " - informe", cor: VERMELHO }, maiusc(amb.nome)]; });
      y = quadroQuebra(D, xR, y, wR, g[0], linhas) + 3;
    });
    if (!tot) { D.texto(xR, y + T.nota, "O modelo não traz louças, metais, ralos, marmoraria, vidros ou eletrodomésticos neste ambiente.", T.nota, { cor: VERMELHO }); y += T.nota * 2; }
    if (y > A.y + A.h) avisos.push("Página " + (c.def && c.def.numero) + " (" + p.nome + "): os quadros passam da folha.");
    /* NOTAS (esquerda, embaixo) */
    var xN = A.x + 4, yN = A.y + Math.round(A.h * 0.77) + 6, notas = ["VISTAS INTERNAS A, B, C E D: " + (pagVistas ? "FOLHA " + (String(pagVistas).length < 2 ? "0" + pagVistas : String(pagVistas)) + " DO CADERNO" : "ver a folha de vistas internas") + " (cada marcador da planta leva o número da folha).",
      "DET. INSTALAÇÕES: pontos de água, esgoto e ralos conforme os projetos hidrossanitário e elétrico; conferir alturas no local antes de assentar o revestimento.",
      "Quantidades dos quadros lidas das famílias do modelo; o que a família não traz está em vermelho: informar antes de emitir.",
      "Acrescentar o percentual de perda na soma da compra do material."];
    D.texto(xN, yN, "NOTAS", T.tabelaCab, { peso: 0.2 }); yN += T.tabelaCab * 1.5;
    notas.forEach(function (t0, i) { AP().quebrar((i + 1) + "- " + t0, T.nota, wL - 10).forEach(function (ln) { if (yN < A.y + A.h - 1) { D.texto(xN, yN + T.nota * 0.8, ln, T.nota); yN += T.nota * 1.4; } }); });
    return { escala: res.escala || "1:25", itens: tot };
  }

  var ArqCadAmbientes = { VERSAO: 1, K: K, planejarVistas: planejarVistas, desenharVistas: desenharVistas, codigosDe: codigosDe, etiqueta: etiqueta, areaFace: areaFace, analiseDe: analiseDe, escolherEscala: escolherEscala, nivelTxt: nivelTxt, planejarPaginacao: planejarPaginacao, pecaDe: pecaDe, paginarFace: paginarFace, planejarMolhadas: planejarMolhadas, desenharMolhada: desenharMolhada, quadrosDoAmbiente: quadrosDoAmbiente, linhasDoMovel: linhasDoMovel, RE_MOLHADA: RE_MOLHADA, GRUPOS: GRUPOS };
  global.ArqCadAmbientes = ArqCadAmbientes;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadAmbientes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
