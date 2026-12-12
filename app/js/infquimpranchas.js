/* =====================================================================
 * infquimpranchas.js — PRANCHAS A1 DA QUÍMICA E DO SEDIMENTO (INF-H3, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho da iluminação (js/infilumpranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha (o PDF vetorial é do js/svgpdf.js). Texto nenhum nasce sobre outro.
 *   InfQuimPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { quim (InfQuim.finalizar), grade{x0,z0,dx,nx,nz,ativo}, classes[], poluentes[], diasSecos, lsMetodo, musle{ativo,a,b,SDR,unidadeK}, chuva{totalMm,picoMmh}, superficie, tFimMin }
 * FOLHAS (A1 paisagem): 1 MAPAS (acúmulo inicial do poluente e erosão da MUSLE; sem MUSLE, a massa lavada); 2 POLUTOGRAMA e SEDIMENTOGRAMA (concentração e carga no exutório, sedimentograma, curva M(V) da
 * primeira chuva); 3 QUADRO (usos do solo com parâmetros e fonte, balanço, MUSLE por sub-bacia, pendências).
 * ⚠ Os valores dos parâmetros são os INFORMADOS; fonte ausente sai "FONTE NAO INFORMADA" em vermelho. A folha diz que a paridade da MUSLE com exemplo publicado NAO foi feita.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "-"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 7500, 10000];
  var CORES_ACUM = ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309"], CORES_EROS = ["#fee2e2", "#fecaca", "#fca5a5", "#f87171", "#dc2626", "#7f1d1d"];
  function faixas(vmax, cores) { var passo = vmax / cores.length, f = []; for (var i = 0; i < cores.length; i++) f.push({ a: i * passo, b: (i + 1) * passo, cor: cores[i] }); return f; }
  function corDe(F, v) { var i; for (i = 0; i < F.length; i++) if (v < F[i].b - 1e-12 || i === F.length - 1) return F[i].cor; return F[F.length - 1].cor; }
  function bonito(v) { if (!(v > 0)) return 1; var e = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), m = v / e; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * e; }

  /* mapa de uma grade: blocos agregados (média) para o SVG não ter 100 mil polígonos */
  function mapaGrade(D, T, g, campo, cx, cy, cw, ch, cores, rot, unid, vmaxFixo) {
    var nx = g.nx, nz = g.nz, bl = Math.max(1, Math.ceil(Math.max(nx, nz) / 70)), bx = Math.ceil(nx / bl), bz = Math.ceil(nz / bl), vals = [], i, j, a, b, vmax = 0;
    var W = nx * g.dx, H = nz * g.dx, esc0 = SER[SER.length - 1], k;
    for (k = 0; k < SER.length; k++) if (W * 1000 / SER[k] <= cw - 6 && H * 1000 / SER[k] <= ch - 6) { esc0 = SER[k]; break; }
    var kk = 1000 / esc0, ox = cx + (cw - W * kk) / 2, oy = cy + (ch - H * kk) / 2, blocos = [];
    for (j = 0; j < bz; j++) for (i = 0; i < bx; i++) {
      var s = 0, c = 0, nat = 0;
      for (b = j * bl; b < Math.min(nz, (j + 1) * bl); b++) for (a = i * bl; a < Math.min(nx, (i + 1) * bl); a++) { var q = b * nx + a; if (g.ativo[q]) { s += campo[q]; nat++; } c++; }
      if (!nat) continue; var v = s / nat; if (v > vmax) vmax = v; blocos.push({ i: i, j: j, v: v });
    }
    if (vmaxFixo > 0) vmax = vmaxFixo; if (!(vmax > 0)) vmax = 1;
    var F = faixas(vmax, cores);
    D.ret(cx, cy, cw, ch, "MET-TABELA");
    blocos.forEach(function (bk) {
      var x1 = ox + bk.i * bl * g.dx * kk, y1 = oy + bk.j * bl * g.dx * kk, x2 = Math.min(ox + W * kk, x1 + bl * g.dx * kk), y2 = Math.min(oy + H * kk, y1 + bl * g.dx * kk);
      D.cheio([[x1, y1], [x2, y1], [x2, y2], [x1, y2]], corDe(F, bk.v), ' shape-rendering="crispEdges"');
    });
    D.ret(ox, oy, W * kk, H * kk, "MET-PRINCIPAL");
    D.texto(cx, cy - 3, rot, T.nota, { peso: 0.2 });
    var ly = cy + ch + 6, lx = cx;
    D.texto(lx, ly + 3, unid + ":", T.nota * 0.85, {}); lx += 6 + 2.4 * (unid.length + 1);
    F.forEach(function (f) { D.cheio([[lx, ly], [lx + 10, ly], [lx + 10, ly + 4], [lx, ly + 4]], f.cor); D.ret(lx, ly, 10, 4, "MET-FINA"); D.texto(lx + 11, ly + 3, fm(f.a, vmax < 10 ? 2 : 1) + "-" + fm(f.b, vmax < 10 ? 2 : 1), T.nota * 0.72, {}); lx += 11 + 2.2 * (fm(f.a, 2).length + fm(f.b, 2).length + 1) + 3; });
    D.texto(cx + cw, cy - 3, "ESCALA 1:" + esc0, T.nota * 0.85, { al: "D" });
    return { esc: esc0, vmax: vmax };
  }

  /* gráfico de linhas: séries [{x[], y[], rot, cam}] */
  function grafico(D, T, cx, cy, cw, ch, titulo, ux, uy, series, opt) {
    opt = opt || {}; var xmax = 0, ymax = 0, i, k;
    series.forEach(function (s) { s.x.forEach(function (v) { if (v > xmax) xmax = v; }); s.y.forEach(function (v) { if (v > ymax) ymax = v; }); });
    if (opt.xmax) xmax = opt.xmax; if (opt.ymax) ymax = opt.ymax; xmax = xmax > 0 ? xmax : 1; ymax = opt.ymax ? opt.ymax : bonito(ymax * 1.08);
    var gx = cx + 22, gw = cw - 26, gy = cy + 8, gh = ch - 22;
    D.texto(cx, cy, titulo, T.nota, { peso: 0.2 }); D.texto(cx + cw, cy, uy, T.nota * 0.8, { al: "D" });
    D.ret(gx, gy, gw, gh, "MET-PRINCIPAL");
    for (k = 0; k <= 4; k++) {
      var yy = gy + gh - k / 4 * gh, xx = gx + k / 4 * gw;
      if (k > 0 && k < 4) D.linha(gx, yy, gx + gw, yy, "MET-FINA", ' stroke-dasharray="1 2"');
      D.texto(gx - 1.5, yy + 1.2, fm(ymax * k / 4, ymax < 10 ? 2 : (ymax < 100 ? 1 : 0)), T.nota * 0.7, { al: "D" });
      D.texto(xx, gy + gh + 5, fm(xmax * k / 4 * (opt.fx || 1), opt.cx == null ? 0 : opt.cx), T.nota * 0.7, { al: "C" });
    }
    D.texto(gx + gw, gy + gh + 10, ux, T.nota * 0.75, { al: "D" });
    series.forEach(function (s) {
      var pts = []; for (i = 0; i < s.x.length; i++) pts.push([gx + s.x[i] / xmax * gw, gy + gh - Math.min(1, s.y[i] / ymax) * gh]);
      if (pts.length > 1) D.poli(pts, s.cam || "MET-PRINCIPAL", false);
    });
    if (opt.diagonal) D.linha(gx, gy + gh, gx + gw, gy, "MET-OCULTA");
    var lx = gx + 2, ly = gy + 4;
    series.forEach(function (s, ix) { if (!s.rot) return; D.linha(lx, ly + 0.3, lx + 7, ly + 0.3, s.cam || "MET-PRINCIPAL"); var w = D.texto(lx + 9, ly + 1.2, s.rot, T.nota * 0.72, {}); lx += 9 + w + 5; if (lx > gx + gw - 40) { lx = gx + 2; ly += 4.5; } });
  }
  var CAMS = ["MET-PRINCIPAL", "MET-EIXO", "MET-SECUNDARIO", "MET-OCULTA"];

  function folhaMapas(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, d = c.d, Q = d.quim, g = d.grade, P = arr(d.poluentes), ip = Math.max(0, Math.min(P.length - 1, d.poluenteMapa || 0)), lw = (area.w - 12) / 2, id = txt(P[ip].id).toUpperCase();
    D.texto(area.x + 4, area.y + 8, "MAPAS DE ACUMULO E DO SEDIMENTO DA MUSLE REPARTIDO - " + txt(d.superficie).toUpperCase(), T.titulo, { peso: 0.3 });
    var ph = (area.h - 20 - 30 - 2 * 22) / 2, x1 = area.x + 4, x2 = area.x + 8 + lw, y1 = area.y + 22, y2 = y1 + ph + 22, sed = Q.sedimento, e1, e4;
    e1 = mapaGrade(D, T, g, Q.mapas.acumuloInicial[ip], x1, y1, lw, ph, CORES_ACUM, "ACUMULO INICIAL DE " + id + " (" + fm(d.diasSecos, 1) + " DIAS SECOS)", "KG/HA");
    mapaGrade(D, T, g, Q.mapas.lavado[ip], x2, y1, lw, ph, CORES_ACUM, "MASSA DE " + id + " LAVADA NO EVENTO", "KG/HA");
    if (sed) { mapaGrade(D, T, g, sed.erosao, x1, y2, lw, ph, CORES_EROS, "SEDIMENTO DA MUSLE REPARTIDO NAS CELULAS", "T/HA"); mapaGrade(D, T, g, sed.ls, x2, y2, lw, ph, CORES_EROS, "FATOR LS DA SUPERFICIE (" + (d.lsMetodo === "moore-burch" ? "MOORE E BURCH" : "DESMET E GOVERS") + ")", "ADIM."); }
    else { mapaGrade(D, T, g, Q.mapas.acumuloFinal[ip], x1, y2, lw, ph, CORES_ACUM, "ACUMULO FINAL DE " + id + " (APOS O EVENTO)", "KG/HA"); D.texto(x2, y2 + 12, "MUSLE NAO CALCULADA NESTE CENARIO", T.nota, { cor: VERMELHO }); }
    var T0 = Q.totais[ip], yb = area.y + area.h - 12;
    D.texto(area.x + 4, yb, "CHUVA " + fm(d.chuva && d.chuva.totalMm, 1) + " MM - " + txt(P[ip].id) + ": LAVADO " + fm(T0.lavado, 2) + " KG, EXUTORIO " + fm(T0.exportado, 2) + " KG, BOCAS " + fm(T0.sumidouros, 2) + " KG" + (sed ? " - SEDIMENTO (MUSLE) " + fm(sed.total, 2) + " T NO EVENTO" : ""), T.nota * 0.85, {});
    D.texto(area.x + 4, yb + 6, "AS CORES SAO MEDIAS POR BLOCO DE CELULAS - PARAMETROS INFORMADOS PELO PROJETISTA, SEM VALOR TIPICO EMBUTIDO", T.nota * 0.8, {});
    return { escala: "1:" + e1.esc };
  }

  function folhaGraficos(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, d = c.d, Q = d.quim, P = arr(d.poluentes), S = Q.serie, w2 = (area.w - 12) / 2, h2 = (area.h - 62) / 2, ix = [], k0;
    for (k0 = 0; k0 < S.t.length; k0++) if (S.Q[k0] > 1e-9) ix.push(k0);   /* só onde há água saindo: sem vazão a concentração não existe */
    function so(v) { return ix.map(function (k) { return v[k]; }); }
    var tmin = so(S.t).map(function (v) { return v / 60; }), tmax = S.t[S.t.length - 1] / 60;
    D.texto(area.x + 4, area.y + 8, "POLUTOGRAMA E SEDIMENTOGRAMA NO EXUTORIO", T.titulo, { peso: 0.3 });
    var xa = area.x + 4, xb = area.x + 8 + w2, ya = area.y + 22, yb = ya + h2 + 18;
    grafico(D, T, xa, ya, w2, h2, "CONCENTRACAO NO EXUTORIO (SO ONDE HA VAZAO)", "TEMPO (MIN)", "MG/L", P.map(function (p, i) { return { x: tmin, y: so(S.conc[i]), rot: p.id, cam: CAMS[i % CAMS.length] }; }), { xmax: tmax });
    grafico(D, T, xb, ya, w2, h2, "CARGA NO EXUTORIO", "TEMPO (MIN)", "G/S", P.map(function (p, i) { return { x: S.t.map(function (v) { return v / 60; }), y: S.carga[i].map(function (v) { return v * 1000; }), rot: p.id, cam: CAMS[i % CAMS.length] }; }), { xmax: tmax });
    var sed = Q.sedimento;
    if (sed) grafico(D, T, xa, yb, w2, h2, "SEDIMENTOGRAMA (MUSLE DISTRIBUIDA COMO A VAZAO DE SAIDA)", "TEMPO (MIN)", "T/H", [{ x: S.t.map(function (v) { return v / 60; }), y: sed.sedimentograma.tph, rot: "SEDIMENTO", cam: "MET-PRINCIPAL" }], { xmax: tmax });
    else { D.texto(xa, yb, "SEDIMENTOGRAMA", T.nota, { peso: 0.2 }); D.texto(xa + 4, yb + 12, "MUSLE NAO CALCULADA NESTE CENARIO", T.nota, { cor: VERMELHO }); }
    var curvas = Q.primeiraChuva.map(function (f, i) { return { x: f.curva.map(function (p) { return p[0]; }), y: f.curva.map(function (p) { return p[1]; }), rot: P[i].id + (f.ff30 != null ? " (30% VOL = " + fm(f.ff30 * 100, 0) + "% CARGA)" : ""), cam: CAMS[i % CAMS.length] }; });
    grafico(D, T, xb, yb, w2, h2, "PRIMEIRA CHUVA: CARGA ACUMULADA X VOLUME ACUMULADO", "VOLUME (FRACAO)", "CARGA (FRACAO)", curvas, { xmax: 1, ymax: 1, diagonal: true, cx: 1 });
    D.texto(area.x + 4, area.y + area.h - 6, "TRACEJADO = LINHA 1:1 (CARGA PROPORCIONAL AO VOLUME); CURVA ACIMA DELA = PRIMEIRA CHUVA MAIS CARREGADA", T.nota * 0.8, {});
    return { escala: "-" };
  }

  function folhaQuadro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, d = c.d, Q = d.quim, P = arr(d.poluentes), y = area.y + 10;
    D.texto(area.x + 4, y, "QUADRO DA QUIMICA E DO SEDIMENTO - " + txt(d.superficie).toUpperCase(), T.titulo, { peso: 0.3 }); y += 8;
    var lin = [];
    arr(d.classes).forEach(function (cl) { P.forEach(function (p) { var q = cl.poluentes ? cl.poluentes[p.id] : undefined; if (q === null) { lin.push([cl.nome.toUpperCase(), p.id, "NAO GERA", "-", "-", "DECLARADO"]); return; } if (!q) { lin.push([cl.nome.toUpperCase(), p.id, "PENDENTE", "-", "-", "FONTE NAO INFORMADA"]); return; }
      lin.push([cl.nome.toUpperCase(), p.id, ({ pot: "POTENCIA", exp: "EXPONENCIAL", sat: "SATURACAO" })[q.tipo] || "-", "BMAX " + fm(q.Bmax, 2) + " KG/HA KB " + fm(q.KB, 3) + (q.tipo === "pot" ? " NB " + fm(q.NB, 2) : ""), "C1 " + fm(q.C1, 4) + " C2 " + fm(q.C2, 2), txt(q.fonte).trim() ? txt(q.fonte).toUpperCase().slice(0, 60) : "FONTE NAO INFORMADA"]); }); });
    D.tabela(area.x + 4, y, [{ t: "USO DO SOLO", w: 85 }, { t: "POLUENTE", w: 37 }, { t: "ACUMULO", w: 48 }, { t: "PARAMETROS DE ACUMULO", w: 136 }, { t: "LAVAGEM", w: 65 }, { t: "FONTE", w: 187 }], lin.slice(0, 14), { fs: T.nota * 1.15, fsc: T.nota * 1.15, hl: 7.5 }); y += 8 + Math.min(lin.length, 14) * 7.5 + 10;
    var bl = Q.totais.map(function (t, i) { var ff = Q.primeiraChuva[i] ? Q.primeiraChuva[i].ff30 : null; return [t.id, fm(t.M0, 2), fm(t.adicionado, 2), fm(t.lavado, 2), fm(t.exportado, 2), fm(t.sumidouros, 2), fm(t.naAgua, 2), fm(t.restante, 2), ff == null ? "-" : fm(ff * 100, 0) + " %"]; });
    D.tabela(area.x + 4, y, [{ t: "POLUENTE", w: 41 }, { t: "INICIAL KG", w: 41 }, { t: "ACUMULADO KG", w: 48 }, { t: "LAVADO KG", w: 41 }, { t: "EXUTORIO KG", w: 48 }, { t: "BOCAS KG", w: 41 }, { t: "NA AGUA KG", w: 44 }, { t: "RESTANTE KG", w: 48 }, { t: "1A CHUVA (30% VOL)", w: 68 }], bl, { fs: T.nota * 1.15, fsc: T.nota * 1.15, hl: 7.5 }); y += 8 + bl.length * 7.5 + 10;
    var sed = Q.sedimento;
    if (sed) { var sl = sed.subbacias.map(function (s) { return [s.nome.toUpperCase(), fm(s.areaHa, 3), fm(s.Q, 1), fm(s.qp, 4), fm(s.KLSCP, 5), fm(s.sed, 3)]; }); sl.push(["TOTAL (SDR " + fm(sed.SDR, 2) + ")", "-", "-", "-", "-", fm(sed.total, 3)]);
      D.tabela(area.x + 4, y, [{ t: "SUB-BACIA", w: 102 }, { t: "AREA (HA)", w: 48 }, { t: "Q (M3)", w: 51 }, { t: "QP (M3/S)", w: 51 }, { t: "K.LS.C.P MEDIO", w: 68 }, { t: "SEDIMENTO (T)", w: 61 }], sl.slice(0, 10), { fs: T.nota * 1.15, fsc: T.nota * 1.15, hl: 7.5 }); y += 8 + Math.min(sl.length, 10) * 7.5 + 10; }
    D.texto(area.x + 4, y, "PENDENCIAS", T.nota * 1.3, { peso: 0.2 }); y += 8;
    var seen = {}; arr(d.pendencias).forEach(function (m) { if (seen[m]) return; seen[m] = 1; if (y < area.y + area.h - 6) { D.texto(area.x + 6, y, ("- " + m).toUpperCase().slice(0, 190), T.nota * 1.05, { cor: VERMELHO }); y += 6.5; } });
    return { escala: "-" };
  }

  function notas(d, c) {
    var pend = []; arr(d.pendencias).concat(arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Acumulo e lavagem pelo modelo do SWMM 5 (Reference Manual Vol. III, EPA/600/R-16/093): B = Bmax(1-exp(-KB.t)) ou potencia ou saturacao (p. 49-50); lavagem w = C1.q^C2.B (p. 64).",
        "q da lavagem = vazao que SAI da celula / area (mm/h), como o escoamento do SWMM (p. 71); inclui a agua de montante. Abaixo de 0,0254 mm/h nao lava; sem agua saindo e sem chuva excedente a celula acumula (p. 54).",
        "Transporte com a agua da simulacao de chuva (INF-H1): concentracao = massa / (lamina x area), contra-vento; sai pelas bordas livres e pelas bocas de lobo.",
        "Erosao pela MUSLE (Williams, 1975): sed = 11,8.(Q.qp)^0,56.K.LS.C.P (Q em m3, qp em m3/s, sed em t, K AMERICANO em t.acre.h/(100 acre.pe.tonf.pol); K em SI dividido por 0,1317) por sub-bacia e por evento; qp = pico na saida com uma so sub-bacia, pico gerado (tende a superestimar) com varias; o mapa mostra o total REPARTIDO nas celulas, nao a erosao bruta; LS (rampa limitada a 333 m) por " + (d.lsMetodo === "moore-burch" ? "Moore e Burch (1986)" : "Desmet e Govers (1996) com S de McCool") + " (Winchell e Jackson, 2008, p. 106-107).",
        "Nenhum valor tipico e embutido: acumulo, lavagem, K, C e P sao os informados pelo projetista, com a fonte que ele digitou.",
        "Paridade com SWMM (Burdoin p. 64; Figura 4-2 p. 67) e conferida em tools/test-infquim.js. A paridade da MUSLE com exemplo publicado NAO foi feita.",
        "O sedimento nao e transportado celula a celula: chega ao exutorio distribuido como a vazao de saida; a galeria nao tem qualidade (so a carga captada nas bocas)." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
    if (!d || !d.quim || !d.quim.ok || !d.grade || !arr(d.poluentes).length) return { ok: false, folhas: [], avisos: ["Sem resultado de qualidade da agua: rode a simulacao antes de gerar as pranchas."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var defs = [{ id: "mapas", titulo: "MAPAS DE ACUMULO E EROSAO", fn: folhaMapas }, { id: "graficos", titulo: "POLUTOGRAMA E SEDIMENTOGRAMA", fn: folhaGraficos }, { id: "quadro", titulo: "QUADRO DA QUIMICA E DO SEDIMENTO", fn: folhaQuadro }];
    var codigo = txt(opcoes.codigo).trim() || "QUIM", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var Dz = new Desenho(E, null), c = { D: Dz, E: E, geo: geo, d: d, avisos: avisos, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); Dz.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: Dz, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "quim", nome: "Quimica e sedimento", formato: formato, orientacao: "paisagem", origem: "quim",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSAO INICIAL - QUIMICA E SEDIMENTO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-QUI-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfQuimPranchas = { VERSAO: 1, gerar: gerar };
  global.InfQuimPranchas = InfQuimPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfQuimPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
