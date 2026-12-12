/* =====================================================================
 * inflotepranchas.js — PRANCHAS DO LOTEAMENTO (INF-5, NativBIM Infra). Motor PURO (ES5, Node-testável).
 * Mesmo caminho das pranchas da terraplenagem e do eixo (js/infterrapranchas.js, js/infeixopranchas.js): o desenho do js/acopranchas.js (penas, letra RomanS),
 * o carimbo RA do js/prancha.js INTOCADO e a saída em SVG por folha (o PDF vetorial é do js/svgpdf.js).
 *
 *   InfLotePranchas.gerar(R, opcoes) → { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   R = InfLote.calcular(...)   opcoes: escala (0 = automática), obra, proprietario, local, codigo, revisao, data, responsavel, registro, empresa, logo, maxQuadras (40)
 *
 * FOLHAS (A1 paisagem):
 *   01  PLANTA GERAL — gleba, restrições hachuradas (APP, faixa, declividade), ruas com nome e eixo, quadras numeradas, lotes (número e cota da frente quando CABEM na escala),
 *       lotes abaixo do mínimo em vermelho, quadro de áreas com a comparação do município, legenda, norte e escala gráfica.
 *   02… PLANTA DA QUADRA — uma por quadra, na maior escala em que ela cabe: cada lote com número, área e a cota de cada lado que dá para a rua.
 *   última(s) QUADRO DE LOTES — todos os lotes (quadra, lote, área, frente, esquina, situação).
 * Texto que não cabe NÃO é desenhado e a folha avisa ("cotas omitidas: ver quadro de lotes") — nenhum texto nasce sobre outro (o teste confere as caixas).
 * Teste: node tools/test-inflotepranchas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function GR() { return dep("InfLoteRegiao", "./infloteregiao.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return (k < 10 ? "0" : "") + k; }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", ESCALAS = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 7500, 10000, 15000, 20000];

  function caixaDe(R) {
    var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    R.gleba.anel.p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); });

    return { x0: x0, z0: z0, x1: x1, z1: z1 };
  }
  function escolher(cx, w, h, pedida) {
    if (pedida > 0) return pedida;
    var k;
    for (k = 0; k < ESCALAS.length; k++) if ((cx.x1 - cx.x0) * 1000 / ESCALAS[k] <= w && (cx.z1 - cx.z0) * 1000 / ESCALAS[k] <= h) return ESCALAS[k];
    return ESCALAS[ESCALAS.length - 1];
  }
  /* hachura: linhas a `ang` graus, passo mm, recortadas pelo anel (par-ímpar) — coordenadas de PAPEL */
  function hachurar(D, aneis, passo, ang, cam, clip) {
    var a = ang * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), u0 = Infinity, u1 = -Infinity;
    function rot(p) { return [p[0] * c + p[1] * s, -p[0] * s + p[1] * c]; }
    function volta(q) { return [q[0] * c - q[1] * s, q[0] * s + q[1] * c]; }
    var R = aneis.map(function (an) { return an.map(rot); });
    R.forEach(function (an) { an.forEach(function (q) { u1 = Math.max(u1, q[1]); u0 = Math.min(u0, q[1]); }); });
    var y, cnt = 0;
    for (y = Math.ceil(u0 / passo) * passo; y <= u1 && cnt < 4000; y += passo, cnt++) {
      var xs = [];
      R.forEach(function (an) { var m = an.length, i; for (i = 0; i < m; i++) { var p = an[i], q = an[(i + 1) % m]; if ((p[1] <= y) !== (q[1] <= y)) xs.push(p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } });
      xs.sort(function (p, q) { return p - q; });
      for (var i = 0; i + 1 < xs.length; i += 2) { var A = volta([xs[i], y]), B = volta([xs[i + 1], y]); if (Math.abs(B[0] - A[0]) + Math.abs(B[1] - A[1]) > 0.4) D.linha(A[0], A[1], B[0], B[1], cam || "MET-HACHURA"); }
    }
  }

  function legendaRotulos(R) {
    var l = [["MET-PRINCIPAL", "Divisa da gleba"], ["MET-SECUNDARIO", "Quadra e lote"], ["MET-EIXO", "Eixo da rua"], ["MET-OCULTA", "Restrição (leito, domínio, APP, faixa, declividade)"], ["MET-PEND", "Lote abaixo do mínimo"]];
    return l;
  }

  /* ------------------------------------------------------------------ PLANTA GERAL */
  function folhaGeral(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, R = c.R, area = geo.area, A_ = c.A_, G = c.G, op = c.opcoes;
    var lateral = 192, jw = area.w - lateral - 6, jh = area.h - 22, jx = area.x + 2, jy = area.y + 20;
    var cx = caixaDe(R), esc0 = escolher(cx, jw - 12, jh - 12, op.escala), k = 1000 / esc0;
    var ox = jx + jw / 2 - (cx.x0 + cx.x1) / 2 * k, oz = jy + jh / 2 - (cx.z0 + cx.z1) / 2 * k;
    function P(q) { return [ox + q[0] * k, oz + q[1] * k]; }
    var caixaJ = [jx, jy, jx + jw, jy + jh];
    D.texto(area.x + 4, area.y + 8, "PLANTA GERAL DO LOTEAMENTO " + txt(R.def.nome).toUpperCase(), T.titulo, { peso: 0.3 });
    D.texto(area.x + 4, area.y + 14, "ESCALA 1:" + esc0 + "   —   ÁREA DA GLEBA " + fm(R.gleba.area, 2) + " m²   —   " + R.quadras.length + " QUADRAS   —   " + R.lotes.length + " LOTES", T.escala);
    D.ret(jx, jy, jw, jh, "MET-TABELA");
    /* lotes abaixo do mínimo: preenchimento claro */
    R.lotes.filter(function (l) { return !l.ok; }).forEach(function (l) { D.cheio(l.anel.p.map(P), "#f6d4d4"); });
    /* restrições */
    ["leito", "dominio", "app", "faixa", "decl"].forEach(function (kk, i) {
      var reg = arr(R.regioes[kk]).filter(function (a) { return a.p.length >= 3; });
      if (!reg.length) return;
      hachurar(D, reg.map(function (a) { return a.p.map(P); }), kk === "leito" ? 1.1 : (kk === "dominio" ? 1.9 : (kk === "app" ? 1.6 : (kk === "faixa" ? 2.2 : 2.8))), kk === "leito" ? 90 : (kk === "app" ? 45 : (kk === "faixa" || kk === "dominio" ? -45 : 0)), "MET-HACHURA");
      reg.forEach(function (a) { D.poli(a.p.map(P), "MET-OCULTA", true); });
    });
    /* remanescente */
    var rest = arr(R.regioes.resto).filter(function (a) { return a.p.length >= 3; });
    if (rest.length) hachurar(D, rest.map(function (a) { return a.p.map(P); }), 3.2, 45, "MET-HACHURA");
    /* quadras e lotes */
    R.quadras.forEach(function (b) { b.regiao.forEach(function (a) { D.poli(a.p.map(P), "MET-PRINCIPAL", true); }); });
    R.lotes.forEach(function (l) { D.poli(l.anel.p.map(P), l.ok ? "MET-SECUNDARIO" : "MET-PEND", true); });
    /* ruas: eixo e nome */
    R.ruas.forEach(function (r) { D.poli(r.pts.map(P), "MET-EIXO", false); });
    /* divisa por cima */
    D.poli(R.gleba.anel.p.map(P), "MET-PRINCIPAL", true, ' stroke-width="0.7"');
    /* áreas públicas desenhadas: rótulo */
    arr(R.publicas).forEach(function (pb) {
      pb.regiao.filter(function (a) { return G.areaPts(a.p) > 0; }).forEach(function (a) {
        var ce = P(G.centroide(a.p)), t = pb.tipo === "verde" ? "ÁREA VERDE" : "INSTITUCIONAL";
        D.poli(a.p.map(P), "MET-PRINCIPAL", true);
        if (A_.largTexto(t, T.nota) < 0.9 * Math.sqrt(Math.max(1, G.areaPts(a.p)) * k * k)) c.rotulos.push(D.textoLivre(ce, t, T.nota, [ce[0] - 30, ce[1] - 12, ce[0] + 30, ce[1] + 12], { passo: 0.6 }));
      });
    });
    /* números de quadra (e de lote, se couber) */
    var minLote = Math.min.apply(null, R.lotes.map(function (l) { var b = G.caixa([l.anel]); return Math.min(b.x1 - b.x0, b.z1 - b.z0); }).concat([1e9])) * k;
    var hLote = Math.max(T.minimo, T.nota * 0.8), caboLote = R.lotes.length && minLote >= A_.largTexto("00", hLote) + 1.2;
    R.quadras.forEach(function (b) {
      var ce = P(b.centro), t = "QUADRA " + dois(b.num), h = T.marca;
      var cab = Math.sqrt(b.area) * k > A_.largTexto(t, h) + 4;
      if (cab && !caboLote) c.rotulos.push(D.textoLivre(ce, t, h, [ce[0] - 40, ce[1] - 15, ce[0] + 40, ce[1] + 15], { passo: 0.8 }));
      else if (!caboLote) { var tq = "Q" + dois(b.num); if (A_.largTexto(tq, T.nota) < Math.sqrt(b.area) * k) c.rotulos.push(D.textoLivre(ce, tq, T.nota, [ce[0] - 12, ce[1] - 6, ce[0] + 12, ce[1] + 6], { passo: 0.5 })); }
    });
    if (caboLote) {
      R.lotes.forEach(function (l) { var ce = P(G.centroide(l.anel.p)); D.texto(ce[0], ce[1], dois(l.num), hLote, { al: "C", meio: true, cor: l.ok ? null : VERMELHO }); });
      c.avisos.push("Planta geral: números dos lotes na escala 1:" + esc0 + "; nomes de quadra na planta de cada quadra.");
    } else c.avisos.push("Planta geral na escala 1:" + esc0 + ": os lotes são pequenos demais para o número — ver as folhas de cada quadra e o quadro de lotes.");
    /* cotas das frentes, se couberem (rua com pelo menos 8 mm de largura no papel e lote mais largo que o texto) */
    var ruaMin = Math.min.apply(null, R.ruas.map(function (r) { return r.largura; }).concat([1e9])) * k, nCotas = 0, omit = 0;
    R.lotes.forEach(function (l) {
      var cad = c.IL.cadeiasDeFrente(l.anel, "via", 20).filter(function (q) { return q.comp >= 1; }).sort(function (a, b) { return b.comp - a.comp; })[0];
      if (!cad) return;
      var t = fm(cad.comp, 2), h = Math.max(T.minimo, T.nota * 0.8);
      if (ruaMin >= 12 && cad.comp * k >= A_.largTexto(t, h) + 1) {
        var a0 = cad.pts[0], a1 = cad.pts[cad.pts.length - 1], mx = (a0[0] + a1[0]) / 2, mz = (a0[1] + a1[1]) / 2, dx = a1[0] - a0[0], dz = a1[1] - a0[1], L = Math.sqrt(dx * dx + dz * dz) || 1;
        var nx = dz / L, nz = -dx / L, p = P([mx, mz]), q = [p[0] + nx * 2.4, p[1] + nz * 2.4], ang = Math.atan2(dz, dx) * 180 / Math.PI;
        if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
        D.texto(q[0], q[1], t, h, { al: "C", meio: true, rot: ang }); nCotas++;
      } else omit++;
    });
    if (omit) c.avisos.push("Planta geral: " + omit + " cota(s) de frente omitidas (não cabem na escala 1:" + esc0 + "): ver as folhas das quadras e o quadro de lotes.");
    /* nome das ruas */
    R.ruas.forEach(function (r) {
      var pts = r.pts.map(P), melhor = 0, bi = 0, i;
      for (i = 0; i + 1 < pts.length; i++) { var dd = Math.sqrt(Math.pow(pts[i + 1][0] - pts[i][0], 2) + Math.pow(pts[i + 1][1] - pts[i][1], 2)); if (dd > melhor) { melhor = dd; bi = i; } }
      var tn = txt(r.nome).toUpperCase(), h = T.nota;
      if (melhor < A_.largTexto(tn, h) + 6 || r.largura * k < h * 1.4) { c.avisos.push("Planta geral: nome da rua \"" + r.nome + "\" omitido (rua curta ou estreita demais nesta escala)."); return; }
      var p0 = pts[bi], p1 = pts[bi + 1], ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      var mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
      D.texto(mx, my - 0.9, tn, h, { al: "C", meio: true, rot: ang });
    });
    /* norte e escala gráfica */
    var nxp = jx + jw - 16, nyp = jy + 18, th = (+R.norte || 0) * Math.PI / 180, vx = -Math.sin(th), vy = -Math.cos(th);
    D.linha(nxp - vx * 8, nyp - vy * 8, nxp + vx * 10, nyp + vy * 10, "MET-PRINCIPAL"); D.cheio([[nxp + vx * 10, nyp + vy * 10], [nxp + vx * 4 - vy * 2, nyp + vy * 4 + vx * 2], [nxp + vx * 4 + vy * 2, nyp + vy * 4 - vx * 2]], "#000");
    D.texto(nxp + vx * 14, nyp + vy * 14, "N", T.marca, { al: "C", meio: true });
    var barra = Math.max(1, Math.round(60 / k / 10) * 10) || 10, bx = jx + 6, by = jy + jh - 8;
    D.linha(bx, by, bx + barra * k, by, "MET-PRINCIPAL"); D.linha(bx, by - 1.2, bx, by + 1.2, "MET-PRINCIPAL"); D.linha(bx + barra * k, by - 1.2, bx + barra * k, by + 1.2, "MET-PRINCIPAL");
    D.texto(bx + barra * k / 2, by - 3, barra + " m", T.nota, { al: "C", meio: true });
    /* ---- coluna da direita: quadro de áreas, comparação e legenda ---- */
    var qx = area.x + area.w - lateral + 2, qy = jy, Q = R.quadro;
    D.texto(qx, qy + 3.4, "QUADRO DE ÁREAS", T.quadro * 0.55, { peso: 0.3 });
    var linhas = Q.linhas.map(function (l) { return [{ t: l.nome.replace(/ \(\d+\)$/, "") + (l.id === "lotes" ? " (" + R.lotes.length + ")" : "") }, fm(l.area, 2), fm(l.pctGleba, 2)]; });
    linhas.push({ total: [{ t: "SOMA DAS PARCELAS" }, fm(Q.soma, 2), fm(100 * Q.soma / Q.linhas[0].area, 2)] });
    var tb = D.tabela(qx, qy + 6, [{ t: "DESCRIÇÃO", w: 98, al: "E" }, { t: ["ÁREA", "(m²)"], w: 50, al: "D" }, { t: ["%", "GLEBA"], w: 36, al: "D" }], linhas, { fs: T.tabela * 0.82, fsc: T.tabelaCab * 0.8, hl: 5.2 });
    var yy = qy + 6 + tb.h + 5;
    D.texto(qx, yy, Q.fecha ? "O QUADRO FECHA COM A GLEBA (dif. " + fm(Q.erro, 4) + " m²)" : "O QUADRO NÃO FECHA: dif. " + fm(Q.erro, 4) + " m²", T.nota * 0.9, { cor: Q.fecha ? null : VERMELHO }); yy += 5;
    D.texto(qx, yy, "ÁREA LOTEÁVEL: " + fm(Q.areaLoteavel, 2) + " m²", T.nota * 0.9); yy += 6;
    D.texto(qx, yy, "PARÂMETROS DO MUNICÍPIO", T.nota * 0.95, { peso: 0.3 }); yy += 4.4;
    Q.comparacao.forEach(function (cp) {
      var t = cp.ok === null ? cp.nome + ": informe" : (cp.ok ? cp.nome + ": atende" : cp.nome + ": NÃO ATENDE");
      var tq = A_.quebrar(t, T.nota * 0.85, lateral - 6);
      tq.forEach(function (ln) { D.texto(qx, yy, ln, T.nota * 0.85, { cor: cp.ok === false ? VERMELHO : null }); yy += 3.6; });
    });
    yy += 3; D.texto(qx, yy, "LEGENDA", T.nota * 0.95, { peso: 0.3 }); yy += 5;
    legendaRotulos(R).forEach(function (lg) { D.linha(qx, yy - 1, qx + 12, yy - 1, lg[0]); D.texto(qx + 15, yy, lg[1], T.nota * 0.85); yy += 4.4; });
    D.linha(qx, yy - 2.4, qx + 12, yy + 0.4, "MET-HACHURA"); D.linha(qx, yy - 0.4, qx + 12, yy + 2.4, "MET-HACHURA"); D.texto(qx + 15, yy + 1, "Remanescente de quadra", T.nota * 0.85); yy += 5.4;
    return { escala: "1:" + esc0 };
  }

  /* ------------------------------------------------------------------ PLANTA DE UMA QUADRA */
  function folhaQuadra(c) {
    var D = c.D, T = c.E.T, geo = c.geo, R = c.R, b = c.quadra, area = geo.area, A_ = c.A_, G = c.G, IL = c.IL;
    var jx = area.x + 2, jy = area.y + 20, jw = area.w - 4, jh = area.h - 24;
    var bb = G.caixa([b.anel]), fund = bb.x1 - bb.x0, alt = bb.z1 - bb.z0;
    var cx = { x0: bb.x0 - 12, x1: bb.x1 + 12, z0: bb.z0 - 12, z1: bb.z1 + 12 }, esc0 = escolher(cx, jw - 20, jh - 20, 0), k = 1000 / esc0;
    var ox = jx + jw / 2 - (bb.x0 + bb.x1) / 2 * k, oz = jy + jh / 2 - (bb.z0 + bb.z1) / 2 * k;
    function P(q) { return [ox + q[0] * k, oz + q[1] * k]; }
    D.texto(area.x + 4, area.y + 8, "PLANTA DA QUADRA " + dois(b.num) + " — " + txt(R.def.nome).toUpperCase(), T.titulo, { peso: 0.3 });
    D.texto(area.x + 4, area.y + 14, "ESCALA 1:" + esc0 + "   —   ÁREA DA QUADRA " + fm(b.area, 2) + " m²   —   " + b.lotes.length + " LOTES   —   REMANESCENTE " + fm(b.areaResto, 2) + " m²", T.escala);
    D.ret(jx, jy, jw, jh, "MET-TABELA");
    b.lotes.filter(function (l) { return !l.ok; }).forEach(function (l) { D.cheio(l.anel.p.map(P), "#f6d4d4"); });
    var rest = b.resto.filter(function (a) { return a.p.length >= 3; });
    if (rest.length) hachurar(D, rest.map(function (a) { return a.p.map(P); }), 3.2, 45, "MET-HACHURA");
    b.regiao.forEach(function (a) { D.poli(a.p.map(P), "MET-PRINCIPAL", true); });
    b.lotes.forEach(function (l) { D.poli(l.anel.p.map(P), l.ok ? "MET-SECUNDARIO" : "MET-PEND", true); });
    var h = Math.max(T.minimo, T.nota * 0.85), omit = 0;
    b.lotes.forEach(function (l) {
      var ce = P(G.centroide(l.anel.p)), bl = G.caixa([l.anel]), wl = (bl.x1 - bl.x0) * k, hl = (bl.z1 - bl.z0) * k;
      var tN = dois(l.num), tA = fm(l.area, 2) + " m²";
      if (wl >= A_.largTexto(tN, h) + 1 && hl >= h * 2.6) {
        D.texto(ce[0], ce[1] - h * 0.5, tN, h * 1.15, { al: "C", meio: true, cor: l.ok ? null : VERMELHO });
        if (wl >= A_.largTexto(tA, h * 0.85) + 1) D.texto(ce[0], ce[1] + h * 0.85, tA, h * 0.85, { al: "C", meio: true, cor: l.ok ? null : VERMELHO });
        else omit++;
      } else omit++;
      /* a cota de cada lado de frente (rótulo "via"), dentro do lote, junto ao lado, paralela a ele */
      l.anel.p.forEach(function (q, i) {
        if (l.anel.t[i] !== "via") return;
        var q2 = l.anel.p[(i + 1) % l.anel.p.length], dx = q2[0] - q[0], dz = q2[1] - q[1], L = Math.sqrt(dx * dx + dz * dz); if (L < 1) return;
        var t = fm(L, 2), hh = h * 0.9;
        if (L * k < A_.largTexto(t, hh) + 1) { omit++; return; }
        var mid = P([(q[0] + q2[0]) / 2, (q[1] + q2[1]) / 2]), nx = -dz / L, nz = dx / L, ang = Math.atan2(dz, dx) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
        D.texto(mid[0] + nx * (hh * 0.9), mid[1] + nz * (hh * 0.9), t, hh, { al: "C", meio: true, rot: ang });
      });
    });
    if (omit) c.avisos.push("Quadra " + dois(b.num) + ": " + omit + " texto(s) omitidos por não caberem na escala 1:" + esc0 + " — ver o quadro de lotes.");
    /* ruas que a cercam: o nome na rua mais próxima do lado maior */
    var cadf = []; b.regiao.forEach(function (a) { IL.cadeiasDeFrente(a, "via", 20).forEach(function (q) { if (q.comp >= 1) cadf.push(q); }); });
    cadf.sort(function (p, q) { return q.comp - p.comp; });
    cadf.slice(0, 4).forEach(function (cd) {
      var a0 = cd.pts[0], a1 = cd.pts[cd.pts.length - 1], dx = a1[0] - a0[0], dz = a1[1] - a0[1], L = Math.sqrt(dx * dx + dz * dz) || 1, mid = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2];
      var nome = "", dm = Infinity; R.ruas.forEach(function (r) { var dd = G.distPolilinha(mid[0], mid[1], r.pts) - r.largura / 2; if (dd < dm) { dm = dd; nome = r.nome; } });
      var nx = dz / L, nz = -dx / L, p = P(mid), q = [p[0] + nx * 5, p[1] + nz * 5], ang = Math.atan2(dz, dx) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
      var tn = txt(nome).toUpperCase(); if (tn && cd.comp * k > A_.largTexto(tn, T.nota) + 4) D.texto(q[0], q[1], tn, T.nota, { al: "C", meio: true, rot: ang });
    });
    var th = (+R.norte || 0) * Math.PI / 180, vx = -Math.sin(th), vy = -Math.cos(th), nxp = jx + jw - 14, nyp = jy + 16;
    D.linha(nxp - vx * 7, nyp - vy * 7, nxp + vx * 9, nyp + vy * 9, "MET-PRINCIPAL"); D.cheio([[nxp + vx * 9, nyp + vy * 9], [nxp + vx * 3 - vy * 2, nyp + vy * 3 + vx * 2], [nxp + vx * 3 + vy * 2, nyp + vy * 3 - vx * 2]], "#000");
    D.texto(nxp + vx * 13, nyp + vy * 13, "N", T.marca, { al: "C", meio: true });
    return { escala: "1:" + esc0 };
  }

  /* ------------------------------------------------------------------ QUADRO DE LOTES */
  function folhaQuadro(c, pg, np, lotes) {
    var D = c.D, T = c.E.T, geo = c.geo, area = geo.area, R = c.R;
    D.texto(area.x + 4, area.y + 8, "QUADRO DE LOTES" + (np > 1 ? " — " + pg + "/" + np : ""), T.titulo, { peso: 0.3 });
    D.texto(area.x + 4, area.y + 14, "TOTAL: " + R.lotes.length + " LOTES — ÁREA DOS LOTES " + fm(R.quadro.linhas.filter(function (l) { return l.id === "lotes"; })[0].area, 2) + " m² — MÍNIMOS: " + fm(R.minimos.area, 2) + " m² E " + fm(R.minimos.frente, 2) + " m DE FRENTE (" + (R.minimos.fonteArea === "mínimo do município" ? "MUNICÍPIO" : "LEI 6.766, ART. 4º, II") + ")", T.escala);
    var cols = [{ t: "LOTE", w: 26, al: "E" }, { t: ["ÁREA", "(m²)"], w: 24, al: "D" }, { t: ["FRENTE", "(m)"], w: 20, al: "D" }, { t: "ESQ.", w: 12 }, { t: "SITUAÇÃO", w: 120, al: "E" }];
    var W = 26 + 24 + 20 + 12 + 120, gap = 6, nBl = Math.max(1, Math.floor((area.w - 4 + gap) / (W + gap))), porBl = Math.max(1, Math.floor((area.h - 36) / 5.2) - 3), i, bl;
    for (bl = 0; bl < nBl; bl++) {
      var fat = lotes.slice(bl * porBl, (bl + 1) * porBl); if (!fat.length) break;
      var lin = fat.map(function (l) { return [{ t: l.id, cor: l.ok ? null : VERMELHO }, fm(l.area, 2), fm(l.frente, 2), l.esquina ? "S" : "", { t: l.ok ? "atende" : l.motivos.join("; ").slice(0, 70), cor: l.ok ? null : VERMELHO }]; });
      D.tabela(area.x + 2 + bl * (W + gap), area.y + 20, cols, lin, { fs: T.tabela * 0.8, fsc: T.tabelaCab * 0.8, hl: 5.2 });
    }
    return { escala: "—" };
  }

  /* ------------------------------------------------------------------ NOTAS */
  function blocosNotas(R, avisos, escG) {
    var pend = [];
    arr(R.pendencias).concat(arr(R.avisos), arr(avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    var Q = R.quadro;
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Gleba, restrições, ruas, quadras e lotes calculados em planta; coordenadas em metros do modelo (x leste, z sul). Azimutes a partir do norte" + (R.norte ? " verdadeiro (norte do projeto + " + fm(R.norte, 4) + " graus)" : " do projeto") + ".",
        "APP de curso d'água: Lei 12.651/2012, art. 4º, I (30, 50, 100, 200 ou 500 m, conforme a largura do curso, medidos da borda da calha). Faixa de rodovia e de ferrovia: Lei 6.766/1979, art. 4º, III e III-A. Declividade igual ou superior a 30 %: Lei 6.766/1979, art. 3º, parágrafo único, III.",
        "Lote mínimo de " + fm(R.minimos.area, 0) + " m² e frente mínima de " + fm(R.minimos.frente, 0) + " m (" + (R.minimos.fonteArea === "mínimo do município" || R.minimos.fonteFrente === "mínimo do município" ? "mínimo do município quando maior que o federal" : "Lei 6.766/1979, art. 4º, II") + "). Percentuais de áreas públicas, recuos e índices: parâmetros do município; o que não foi informado consta no quadro como \"informe\".",
        "Quadro de áreas conta cada metro quadrado uma vez, na ordem: leito, faixa de domínio, APP, faixa não edificável, declividade, viário, áreas públicas, lotes, remanescente.",
        "Esquinas em ângulo vivo (raio de esquina na ferramenta de Vias). Lotes abaixo do mínimo estão em vermelho.",
        "Todas as dimensões em metros; áreas em metros quadrados." ] },
      { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendências registradas."] }
    ];
  }

  /* ------------------------------------------------------------------ GERAR */
  function gerar(R, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR(), G = GR(), IL = dep("InfLote", "./inflote.js");
    if (!A_ || !Pr || !Pr.carimboRA || !G || !IL) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou do loteamento não carregado."] };
    if (!R || !R.ok) return { ok: false, folhas: [], avisos: [(R && R.motivo) || "Sem loteamento calculado: não há pranchas."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var maxQ = opcoes.maxQuadras > 0 ? opcoes.maxQuadras : 40, quadras = R.quadras.filter(function (b) { return b.lotes.length || b.area > 1; });
    if (quadras.length > maxQ) { avisos.push("São " + quadras.length + " quadras: só as " + maxQ + " primeiras ganharam folha própria (limite por jogo); as demais estão na planta geral e no quadro de lotes."); quadras = quadras.slice(0, maxQ); }
    var defs = [{ id: "geral", titulo: "PLANTA GERAL DO LOTEAMENTO", fn: function (c) { return folhaGeral(c); } }];
    quadras.forEach(function (b) { defs.push({ id: "q" + dois(b.num), titulo: "PLANTA DA QUADRA " + dois(b.num), fn: function (c) { c.quadra = b; return folhaQuadra(c); } }); });
    var nl = R.lotes.length, porFolha = 3 * Math.max(1, Math.floor((geo.area.h - 36) / 5.2) - 3), np = Math.max(1, Math.ceil(nl / porFolha));
    if (nl) for (var pg = 0; pg < np; pg++) (function (pg2) { defs.push({ id: "lotes" + (pg2 + 1), titulo: "QUADRO DE LOTES", fn: function (c) { return folhaQuadro(c, pg2 + 1, np, R.lotes.slice(pg2 * porFolha, (pg2 + 1) * porFolha)); } }); })(pg);
    var codigo = txt(opcoes.codigo).trim() || "LOT", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var D = new Desenho(E, null), c = { D: D, E: E, geo: geo, R: R, opcoes: opcoes, A_: A_, G: G, IL: IL, avisos: avisos, rotulos: [] }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), 3, { cor: VERMELHO }); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = blocosNotas(R, avisos);
    var pr = Pr.normalizar({ id: "loteamento", nome: "Loteamento - planta geral, quadras e lotes", formato: formato, orientacao: "paisagem", origem: "loteamento",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO LOTEAMENTO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-LOT-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }

  var InfLotePranchas = { VERSAO: 1, gerar: gerar, hachurar: hachurar, escolher: escolher };
  global.InfLotePranchas = InfLotePranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLotePranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
