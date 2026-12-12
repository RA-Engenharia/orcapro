/* =====================================================================
 * infsinalpranchas.js — PRANCHAS DA SINALIZAÇÃO VIÁRIA (INF-12, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho do bueiro (js/infbueiropranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha (o PDF vetorial é do js/svgpdf.js). Texto nenhum nasce sobre outro.
 *   InfSinalPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { sinal: resultado de InfSinal.resolver (com .op, .A, .elementos, .textos, .placas, .quadro, .quadroPlacas, .tachas, .lombadas, .faixasElevadas) }
 * FOLHAS (A1 paisagem): 1..k PLANTA DA SINALIZAÇÃO HORIZONTAL (a pista cinza, as marcas amarelas e brancas na posição, PARE, setas, FTP, LRE, placas; trechos de até ~300 m por folha, no máximo 6);
 * PLACAS (quadro de placas com o pictograma vetorial simples na cor do código, dimensão, quantidade e fonte); QUADRO (pintura por tipo em m², m e un, tachas, lombadas, faixas elevadas, pendências).
 * ⚠ As medidas são as do MBST do CONTRAN (vol. I, II, IV e VI) com a página no quadro; o que o manual não dá (área do estêncil do PARE) sai como PENDENTE.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "-"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000], ASFALTO = "#8a8f98", MAX_PLANTAS = 8, TRECHO_M = 200;
  function bbox(pts) { var b = [Infinity, Infinity, -Infinity, -Infinity]; pts.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }); return b; }
  function enquadrar(pts, cx, cy, cw, ch, margem) {
    var b = bbox(pts), W = Math.max(b[2] - b[0], 1), H = Math.max(b[3] - b[1], 1), esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= cw - 2 * margem && H * 1000 / SER[i] <= ch - 2 * margem) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, ox = cx + (cw - W * k) / 2, oy = cy + (ch - H * k) / 2;
    return { esc: esc0, k: k, P: function (x, z) { return [ox + (x - b[0]) * k, oy + (z - b[1]) * k]; } };
  }
  function pista(A, sp, a, b) {
    var X = EX(), L = [], R = [], passo = Math.max(2, (b - a) / 100), s;
    for (s = a; s <= b + 1e-9; s += passo) { var ss = Math.min(s, b), e = X.coordenada(A, ss, -sp.E), d = X.coordenada(A, ss, sp.D); L.push([e.x, e.z]); R.push([d.x, d.z]); }
    return { E: L, D: R, poly: L.concat(R.slice().reverse()) };
  }
  /* pictograma vetorial SIMPLES do código: forma e cor do MBST, sem a arte do manual; (cx,cy) = centro em mm, t = tamanho em mm */
  function pictograma(D, p, cx, cy, t, semTexto) {
    var forma = p.forma, i, pts = [];
    if (forma === "octogonal") { for (i = 0; i < 8; i++) pts.push([cx + t / 2 * Math.cos(Math.PI / 8 + i * Math.PI / 4) / Math.cos(Math.PI / 8), cy + t / 2 * Math.sin(Math.PI / 8 + i * Math.PI / 4) / Math.cos(Math.PI / 8)]); D.cheio(pts, p.cor); D.poli(pts, "MET-PRINCIPAL", true); if (!semTexto) D.texto(cx, cy, "PARE", t * 0.22, { al: "C", meio: true, cor: "#ffffff", peso: 0 }); }
    else if (forma === "triangular") { pts = [[cx - t / 2, cy - t * 0.42], [cx + t / 2, cy - t * 0.42], [cx, cy + t * 0.46]]; D.cheio(pts, "#ffffff"); D.poli(pts, "MET-PRINCIPAL", true); var q = [[cx - t * 0.36, cy - t * 0.32], [cx + t * 0.36, cy - t * 0.32], [cx, cy + t * 0.30]]; D.poli(q, "MET-PRINCIPAL", true); }
    else if (forma === "circular") { D.circ(cx, cy, t / 2, "MET-PRINCIPAL"); D.cheio((function () { var c = []; for (i = 0; i < 24; i++) c.push([cx + t / 2 * Math.cos(i * Math.PI / 12), cy + t / 2 * Math.sin(i * Math.PI / 12)]); return c; })(), p.cor === "#ffffff" ? "#ffffff" : p.cor); D.circ(cx, cy, t / 2, "MET-PRINCIPAL"); D.circ(cx, cy, t * 0.42, "MET-PRINCIPAL"); if (!semTexto) D.texto(cx, cy, p.valor != null ? String(p.valor) : (p.cod === "R-19" ? "" : "P"), t * 0.3, { al: "C", meio: true, peso: 0 }); }
    else { pts = [[cx, cy - t / 2], [cx + t / 2, cy], [cx, cy + t / 2], [cx - t / 2, cy]]; D.cheio(pts, p.cor); D.poli(pts, "MET-PRINCIPAL", true); }
  }

  /* ---------------- PLANTA DA SINALIZAÇÃO HORIZONTAL (um trecho) ---------------- */
  function folhaPlanta(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, r = c.d.sinal, A = r.A, sp = r.semiPista, X = EX(), a = c.trecho[0], b = c.trecho[1], i;
    D.texto(area.x + 4, area.y + 8, "PLANTA DA SINALIZACAO HORIZONTAL E VERTICAL - ESTACAS " + fm(a, 0) + " A " + fm(b, 0) + " M - " + txt(r.nome).toUpperCase(), T.titulo, { peso: 0.3 });
    var pst = pista(A, sp, a, b), pts = pst.poly.slice();
    var els = r.elementos.filter(function (e) { return e.s1 >= a - 1e-9 && e.s0 <= b + 1e-9; });
    /* o enquadramento é o do TRECHO (a pista); a marca que passa do trecho é cortada pela moldura (clipPath) */
    var bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8, bh = area.h - 16 - 30, en = enquadrar(pts, bx0, by0, bw, bh, 8);
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    var id = "clip" + c.indice;
    D.add('<clipPath id="' + id + '"><rect x="' + n(bx0) + '" y="' + n(by0) + '" width="' + n(bw) + '" height="' + n(bh) + '"/></clipPath><g clip-path="url(#' + id + ')">');
    D.cheio(pst.poly.map(function (p) { return en.P(p[0], p[1]); }), ASFALTO);
    els.forEach(function (e) { D.cheio(e.pts.map(function (p) { return en.P(p[0], p[1]); }), e.cor); });
    D.poli(pst.E.map(function (p) { return en.P(p[0], p[1]); }), "MET-PRINCIPAL", false); D.poli(pst.D.map(function (p) { return en.P(p[0], p[1]); }), "MET-PRINCIPAL", false);
    D.add("</g>");
    var area4 = [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1];
    /* estacas a cada 50 m */
    for (i = Math.ceil(a / 50) * 50; i <= b + 1e-9; i += 50) { var q = X.coordenada(A, i, -sp.E - 2), pq = en.P(q.x, q.z); D.textoLivre([pq[0], pq[1]], fm(i, 0), T.nota * 0.75, area4, { passo: 0.5 }); }
    r.placas.filter(function (p) { return p.s >= a && p.s <= b; }).forEach(function (p) {
      var pq = en.P(p.x, p.z), t = Math.max(3.5, p.dim * en.k); pictograma(D, p, pq[0], pq[1], t, true); D.tb.push([pq[0] - t / 2, pq[1] - t / 2, pq[0] + t / 2, pq[1] + t / 2]);
      D.textoLivre([pq[0] + t / 2 + 2, pq[1] + t / 2 + 3], p.cod + (p.valor != null ? " " + p.valor : "") + " (" + fm(p.dim, 2) + " M)", T.nota * 0.75, area4, { passo: 0.5 });
    });
    /* a legenda PARE: letras brancas na faixa, com o topo para onde o motorista anda e a linha de base para a direita dele (MBST Vol. IV, item 8.3); a altura é a do manual */
    r.textos.filter(function (t) { return t.s >= a && t.s <= b; }).forEach(function (t) {
      var pq = en.P(t.x, t.z), u = X.dirDe(t.az), ux = t.sentido * u[0], uy = t.sentido * u[1], rot = Math.atan2(ux, -uy) * 180 / Math.PI;
      D.texto(pq[0], pq[1], "PARE", Math.max(1.6, t.h * en.k / 0.76), { al: "C", meio: true, rot: rot, cor: "#ffffff", peso: 0 });
      D.textoLivre([pq[0] + (t.sentido > 0 ? -6 : 6), pq[1] - 7], "PARE (LEGENDA " + fm(t.h, 2) + " M)", T.nota * 0.75, area4, { passo: 0.5 });
    });
    r.lombadas.filter(function (l) { return l.s >= a && l.s <= b; }).forEach(function (l) { var q2 = X.coordenada(A, l.s, sp.D + 1.5), pq = en.P(q2.x, q2.z); D.textoLivre([pq[0], pq[1]], "ONDULACAO TIPO " + l.tipo, T.nota * 0.75, area4, { passo: 0.5 }); });
    r.faixasElevadas.filter(function (l) { return l.s >= a && l.s <= b; }).forEach(function (l) { var q2 = X.coordenada(A, l.s, sp.D + 1.5), pq = en.P(q2.x, q2.z); D.textoLivre([pq[0], pq[1]], "FAIXA ELEVADA", T.nota * 0.75, area4, { passo: 0.5 }); });
    var ly = by0 + bh + 6;
    D.texto(bx0, ly, "ESCALA 1:" + en.esc + " - COTAS EM METROS - CINZA = PISTA - AMARELO = LFO E ONDULACAO - BRANCO = LBO, LRE, FTP, SETAS E PARE (MBST CONTRAN VOL. IV E VI)", T.nota * 0.9, {});
    D.texto(bx0, ly + 7, "PICTOGRAMAS VETORIAIS SIMPLES NA FORMA E COR DO CODIGO CONTRAN (VOL. I E II); NAO SAO A ARTE OFICIAL DO MANUAL", T.nota * 0.9, {});
    return { escala: "1:" + en.esc };
  }

  /* ---------------- PLACAS ---------------- */
  function folhaPlacas(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, r = c.d.sinal, y = area.y + 10;
    D.texto(area.x + 4, y, "SINALIZACAO VERTICAL - QUADRO DE PLACAS - " + txt(r.nome).toUpperCase(), T.titulo, { peso: 0.3 }); y += 10;
    var cab = ["", "CODIGO", "NOME", "FORMA", "DIMENSAO (m)", "CRITERIO", "QTD", "AREA (m2)", "FONTE"], xs = [0, 30, 56, 118, 150, 180, 214, 230, 252], i;
    cab.forEach(function (t, k) { D.texto(area.x + 4 + xs[k], y, t, T.nota * 0.8, { peso: 0.2 }); }); y += 3; D.linha(area.x + 4, y, area.x + 4 + 330, y, "MET-TABELA"); y += 4;
    if (!r.quadroPlacas.length) { D.texto(area.x + 6, y + 6, "NENHUMA PLACA INFORMADA: ESCOLHA OS CODIGOS E AS ESTACAS NA JANELA DA SINALIZACAO.", T.nota, { cor: VERMELHO }); return { escala: "-" }; }
    r.quadroPlacas.forEach(function (q) {
      if (y > area.y + area.h - 34) return;
      pictograma(D, { forma: q.forma, cor: (r.placas.filter(function (p) { return p.cod === q.cod; })[0] || {}).cor || "#ffd100", cod: q.cod, valor: q.valor }, area.x + 4 + 12, y + 10, 16);
      var fonte = txt(q.fonte).toUpperCase().slice(0, 60);
      [[1, q.cod + (q.valor != null ? " (" + q.valor + ")" : "")], [2, txt(q.nome).toUpperCase()], [3, txt(q.forma).toUpperCase()], [4, fm(q.dim, 2)], [5, txt(q.criterio).toUpperCase()], [6, String(q.qtd)], [7, fm(q.area * q.qtd, 3)], [8, fonte]].forEach(function (cc) { D.texto(area.x + 4 + xs[cc[0]], y + 11, cc[1], T.nota * 0.78, {}); });
      y += 24; D.linha(area.x + 4, y - 2, area.x + 4 + 330, y - 2, "MET-FINA");
    });
    D.texto(area.x + 4, area.y + area.h - 18, "DIMENSAO = LADO (OCTOGONAL, TRIANGULAR, QUADRADA NA DIAGONAL) OU DIAMETRO (CIRCULAR), POR TIPO DE VIA (MBST VOL. I E II). ALTURA LIVRE 2,0 A 2,5 M E AFASTAMENTO LATERAL >= 0,30 M EM TRECHO RETO (VOL. I).", T.nota * 0.8, {});
    D.texto(area.x + 4, area.y + area.h - 11, "PICTOGRAMA SIMPLES NA FORMA E COR DO CODIGO: NAO E A ARTE OFICIAL DO MANUAL.", T.nota * 0.8, {});
    return { escala: "-" };
  }

  /* ---------------- QUADRO ---------------- */
  function folhaQuadro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, r = c.d.sinal, o = r.op, y = area.y + 10;
    D.texto(area.x + 4, y, "QUADRO DA SINALIZACAO - " + txt(r.nome).toUpperCase(), T.titulo, { peso: 0.3 }); y += 8;
    var q = r.quadro.map(function (e) { return [txt(e.tipo).toUpperCase(), txt(e.cor).toUpperCase(), e.un === "m" ? "m" : "un", fm(e.qtd, 2), fm(e.m2, 3), txt(e.fonte).toUpperCase().slice(0, 70)]; });
    if (q.length) { D.tabela(area.x + 4, y, [{ t: "MARCA", w: 110 }, { t: "COR", w: 22 }, { t: "UN.", w: 12 }, { t: "QTD", w: 24 }, { t: "TINTA (m2)", w: 26 }, { t: "FONTE (MBST)", w: 170 }], q.slice(0, 16), { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5 }); y += 6 + Math.min(q.length, 16) * 5 + 4; }
    else { D.texto(area.x + 4, y + 4, "SEM MARCAS CALCULADAS: ESCOLHA A MARCA DE EIXO POR TRECHO E AS INTERSECOES.", T.nota, { cor: VERMELHO }); y += 12; }
    var tot = r.quadro.reduce(function (s, e) { return s + e.m2; }, 0);
    D.texto(area.x + 4, y + 3, "TOTAL DE TINTA: " + fm(tot, 3) + " M2 (AREA GEOMETRICA, SEM PERDAS)", T.nota * 0.9, {}); y += 10;
    var tl = r.tachas.map(function (t) { return [txt(t.onde).toUpperCase().slice(0, 70), txt(t.cor).toUpperCase(), String(t.qtd)]; });
    if (tl.length) { D.tabela(area.x + 4, y, [{ t: "TACHAS", w: 170 }, { t: "COR", w: 30 }, { t: "QTD", w: 24 }], tl.slice(0, 8), { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5 }); y += 6 + Math.min(tl.length, 8) * 5 + 4; }
    var dl = r.lombadas.map(function (l) { return ["ONDULACAO TIPO " + l.tipo + " NA ESTACA " + fm(l.s, 1), "C " + fm(l.C, 2) + " M, H " + fm(l.Hmin, 2) + " A " + fm(l.Hmax, 2) + " M, V MAX " + l.vMax + " KM/H", fm(l.area, 2) + " M2 / TINTA " + fm(l.tintaAmarela, 2) + " M2"]; }).concat(r.faixasElevadas.map(function (f) { return f.ok ? ["FAIXA ELEVADA NA ESTACA " + fm(f.s, 1), "L1 " + fm(f.L1, 2) + " M, RAMPA " + fm(f.rampa, 1) + " %, H " + fm(f.H, 2) + " M", "PLATAFORMA " + fm(f.plataforma_m2, 2) + " M2, RAMPAS " + fm(f.rampas_m2, 2) + " M2, " + f.triangulos + " TRIANGULOS"] : ["FAIXA ELEVADA NA ESTACA " + fm(f.s, 1), "PENDENTE: INFORMAR L1, RAMPA E H", "-"]; }));
    if (dl.length) { D.tabela(area.x + 4, y, [{ t: "DISPOSITIVO", w: 80 }, { t: "DADOS (VOL. VI)", w: 130 }, { t: "AREAS", w: 100 }], dl.slice(0, 8), { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5 }); y += 6 + Math.min(dl.length, 8) * 5 + 4; }
    D.texto(area.x + 4, y + 3, "PENDENCIAS E AVISOS NA COLUNA DE NOTAS (DIREITA)", T.nota * 0.85, {});
    return { escala: "-" };
  }

  function notas(d, c) {
    var r = d.sinal, pend = [];
    arr(r.pendencias).concat(arr(c.avisos)).concat(arr(r.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Medidas da sinalizacao horizontal do Manual Brasileiro de Sinalizacao de Transito (MBST), Vol. IV (CONTRAN), com a pagina no quadro; ondulacoes e faixa elevada do Vol. VI; placas dos Vol. I e II.",
        "Marca de eixo (LFO-1, LFO-2 ou LFO-3) escolhida pelo projetista por trecho; largura das linhas pela velocidade regulamentada informada.",
        "Quantidades de pintura por area geometrica, sem perdas nem sobreposicao; a area de tinta da legenda PARE depende do estencil do fornecedor.",
        "Resolucao CONTRAN 973/2022 (Regulamento de Sinalizacao Viaria): anexos I e IV alterados pelas Res. 986/2022 e 1.012/2024, conteudo NAO conferido.",
        "Nenhum codigo SINAPI e escolhido: as linhas vao ao orcamento como PENDENTES." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
    if (!d || !d.sinal || !d.sinal.ok || !d.sinal.op || !d.sinal.A) return { ok: false, folhas: [], avisos: ["Sem sinalizacao resolvida: informe o eixo e as marcas antes de gerar as pranchas."] };
    var r = d.sinal, s0 = fin(r.op.s0) ? r.op.s0 : r.A.def.estacaInicial, s1 = fin(r.op.s1) ? r.op.s1 : r.A.sFim, trechos = [], a;
    for (a = s0; a < s1 - 1e-9 && trechos.length < MAX_PLANTAS; a += TRECHO_M) trechos.push([a, Math.min(s1, a + TRECHO_M)]);
    if (a < s1 - 1e-9) avisos.push("O eixo tem mais de " + MAX_PLANTAS * TRECHO_M + " m: so os primeiros " + MAX_PLANTAS + " trechos de " + TRECHO_M + " m foram desenhados em planta.");
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var defs = trechos.map(function (t, i) { return { id: "planta" + (i + 1), titulo: "PLANTA DA SINALIZACAO " + (i + 1) + "/" + trechos.length, fn: folhaPlanta, trecho: t, indice: i }; });
    defs.push({ id: "placas", titulo: "QUADRO DE PLACAS", fn: folhaPlacas }, { id: "quadro", titulo: "QUADRO DA SINALIZACAO", fn: folhaQuadro });
    var codigo = txt(opcoes.codigo).trim() || "SINAL", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var Dz = new Desenho(E, null), c = { D: Dz, E: E, geo: geo, d: d, avisos: avisos, opcoes: opcoes, trecho: df.trecho, indice: df.indice }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); Dz.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: Dz, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "sinal", nome: "Sinalizacao viaria", formato: formato, orientacao: "paisagem", origem: "sinal",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSAO INICIAL - SINALIZACAO VIARIA", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-SIN-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfSinalPranchas = { VERSAO: 1, gerar: gerar, pictograma: pictograma };
  global.InfSinalPranchas = InfSinalPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfSinalPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
