/* =====================================================================
 * alvteladet.js — FOLHA "TELA DE AMARRAÇÃO" DO CADERNO DE MONTAGEM (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026): "se em algum ponto pedir tela de amarração, mostra no projeto". Onde vai tela sai de js/alvtela.js;
 * aqui entram a lista por encontro (dados) e os detalhes: planta e elevação do encontro, tela dobrada e tela em junta a prumo.
 * A folha só existe quando há tela.
 *
 * Teste: node tools/test-alvtela.js e node tools/test-alvcaderno.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function cm(m) { return String(Math.round(m * 1000) / 10).replace(".", ","); }
  var COR = "#B0127B", BLO = "#9a9a9a", VED = "#c77b4e", MASSA = "#d9d6cf";
  function T() { return dep("AlvTela", "./alvtela.js"); }

  /* As telas de um pavimento, por encontro. ws = paredes do caderno (estruturais, com pag, f, l, nome); outras = as demais paginadas
     { id, f, l, pag, nome }. Numera T1, T2… na ordem da planta e põe em cada parede do caderno o que a elevação mostra (w.telas). */
  function dados(ws, outras) {
    var todas = arr(ws).concat(arr(outras)), por = {}, out = []; todas.forEach(function (w) { por[w.id] = w; w.telas = []; });
    todas.forEach(function (w) {
      var g = {};
      arr(w.pag && w.pag.telas).forEach(function (t) { var k = t.motivo + "|" + t.face + "|" + t.sent; if (!g[k]) { g[k] = { parede: w.id, nome: w.nome, com: t.com, nomeCom: por[t.com] ? por[t.com].nome : "", motivo: t.motivo, larg: t.larg, cod: t.cod, rolo: t.rolo, dobra: t.dobra, x0: t.x0, x1: t.x1, face: t.face, sent: t.sent, juntas: [], ys: [] }; out.push(g[k]); } g[k].juntas.push(t.junta); g[k].ys.push(t.y); });
    });
    out.forEach(function (t) {
      var w = por[t.parede], f = w.f; function P(s, z) { var u = s - f.L / 2; return [f.cx + u * f.co + z * f.si, f.cz - u * f.si + z * f.co]; }
      t.pts = [P(t.x0, -t.larg / 2), P(t.x1, -t.larg / 2), P(t.x1, t.larg / 2), P(t.x0, t.larg / 2)]; t.centro = P((t.x0 + t.x1) / 2, 0); t.ponto = P(t.face, 0); t.dir = [t.sent * f.co, -t.sent * f.si]; t.meia = w.l / 2; t.parPts = [P(t.sent > 0 ? t.face : 0, -w.l / 2), P(t.sent > 0 ? f.L : t.face, -w.l / 2), P(t.sent > 0 ? f.L : t.face, w.l / 2), P(t.sent > 0 ? t.face : 0, w.l / 2)];
    });
    out.sort(function (a, b) { return Math.round((a.ponto[1] - b.ponto[1]) * 2) || a.ponto[0] - b.ponto[0]; });
    out.forEach(function (t, i) {
      t.n = "T" + (i + 1); var w = por[t.parede], c = por[t.com];
      w.telas.push({ n: t.n, s0: t.x0, s1: t.x1, ys: t.ys });
      if (c && !t.rolo) { var dx = t.ponto[0] - c.f.cx, dz = t.ponto[1] - c.f.cz, s = dx * c.f.co - dz * c.f.si + c.f.L / 2, dy = (w.f.y0 || 0) - (c.f.y0 || 0); c.telas.push({ n: t.n, s0: s - t.larg / 2, s1: s + t.larg / 2, ys: t.ys.map(function (y) { return y + dy; }), topo: true }); }
    });
    return out;
  }

  /* c = contexto do caderno; H = ajudantes dele { caixa, poli, ferro } */
  function folha(c, H) {
    var D = c.D, A = dep("AcoPranchas", "./acopranchas.js"), TE = T(), ar = c.geo.area, L = []; c.d.pavs.forEach(function (p) { arr(p.telas).forEach(function (t) { L.push({ p: p, t: t }); }); });
    A.tituloVista(D, ar.x + 4, ar.y + 2, "TELA DE AMARRAÇÃO", "MEDIDAS EM CENTÍMETROS");
    var esc5 = 2, y0 = ar.y + 18, cw = (ar.w - 10) / 3, ch = ar.h * 0.52, enc = L.filter(function (q) { return !q.t.rolo; })[0], ref = enc || L[0], lv = ref.t.meia * 200;
    var wCom = null; c.d.pavs.forEach(function (p) { p.paredes.forEach(function (w) { if (!wCom && enc && (w.id === enc.t.com || w.id === enc.t.parede)) wCom = w; }); }); var le = wCom ? wCom.l * 100 : 14, tl = ref.t.larg * 100, codP = "SINAPI " + ref.t.cod;
    function quadro(i, tit) { var x = ar.x + 2 + i * (cw + 3); D.ret(x, y0, cw, ch, "MET-FINA"); D.texto(x + 5, y0 + 8, tit, 3, { peso: 0.2 }); return x; }
    function malha(x, y, w, h, passo) { var i; H.poli(D, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], COR, 0.10, 0.35, COR); for (i = passo; i < w - 0.2; i += passo) H.ferro(D, x + i, y, x + i, y + h, 0.13, COR); for (i = passo; i < h - 0.2; i += passo) H.ferro(D, x, y + i, x + w, y + i, 0.13, COR); }
    function notas(x, ls) { var alt = 0; ls.forEach(function (t) { alt += A.quebrar(t, 2.5, cw - 10).length * 3.6 + 0.8; }); var yy = y0 + ch - 3 - alt; ls.forEach(function (t) { yy += D.textos(x + 5, yy, [t], 2.5, { wmax: cw - 10 }) + 0.8; }); }

    /* 1. planta do encontro, 1:5 */
    var k = Math.min(esc5, (cw - 78) / 62), x = quadro(0, "1. ENCONTRO EM PLANTA"), ox = x + 34, oy = y0 + ch * 0.42, i;
    H.caixa(D, ox, oy - 26 * k, le * k, (52 + lv) * k, BLO, 0.4, 0.35); for (i = -1; i < 2; i += 2) D.linha(ox, oy + lv * k / 2 + i * 20 * k, ox + le * k, oy + lv * k / 2 + i * 20 * k, "MET-FINA");
    H.caixa(D, ox + le * k, oy, 1 * k, lv * k, MASSA, 1, 0.13); H.caixa(D, ox + (le + 1) * k, oy, 42 * k, lv * k, VED, 0.4, 0.35); D.linha(ox + (le + 20) * k, oy, ox + (le + 20) * k, oy + lv * k, "MET-FINA");
    malha(ox + (le - 10) * k, oy + (lv - tl) / 2 * k, 50 * k, tl * k, 1.5 * k);
    D.cota(ox + (le - 10) * k, oy + lv * k, ox + le * k, oy + lv * k, -9, "10"); D.cota(ox + le * k, oy + lv * k, ox + (le + 40) * k, oy + lv * k, -9, "40"); D.cota(ox + (le + 43) * k, oy + (lv - tl) / 2 * k, ox + (le + 43) * k, oy + (lv + tl) / 2 * k, -6, cm(tl / 100));
    D.chamada(ox + le * k / 2, oy - 18 * k, ox + le * k + 16, oy - 22 * k, ["PAREDE QUE PASSA INTEIRA", "BLOCO DE " + cm(le / 100)], { h: 2.5, dir: 1 }); D.chamada(ox + (le + 30) * k, oy + 0.8 * k, ox + (le + 30) * k + 6, oy - 8 * k, ["PAREDE QUE CHEGA", "BLOCO DE " + cm(lv / 100)], { h: 2.5, dir: 1 }); D.chamada(ox + (le + 12) * k, oy + (lv + tl) / 2 * k - 0.6, ox + (le + 12) * k, oy + lv * k + 24, ["TELA 50 x " + cm(tl / 100) + ", MALHA " + TE.PECA.malha.toUpperCase(), "FIO " + TE.PECA.fio.toUpperCase() + " (" + codP + ")"], { h: 2.5, dir: 1 });
    notas(x, ["A tela fica deitada dentro da massa, com 40 cm na parede que chega e 10 cm na outra. Não aparece em nenhuma das faces.", "Encher de massa a junta em pé entre as duas paredes.", "Quem passa inteira sobe primeiro ou junto; nenhum bloco entra na outra parede.", "Onde a tela cruza um furo com graute, abrir a malha: o ferro e o graute têm de passar."]);

    /* 2. elevação do encontro, 1:10 */
    x = quadro(1, "2. ENCONTRO DE FRENTE: EM QUAIS JUNTAS"); k = Math.min(4 / 3, (ch - 62) / 172, (cw - 88) / 79); ox = x + 26; oy = y0 + ch - 36; var hf = 20, nf = 8, f, q;
    H.caixa(D, ox - 4, oy, (le + 57) * k + 5, 4, "#777777", 1, 0.25);
    for (f = 0; f < nf; f++) { H.caixa(D, ox, oy - (f * hf + 20) * k, le * k, 19 * k, BLO, 0.4, 0.18); for (q = 0; q < 4; q++) { var a0 = q * 20 - (f % 2 ? 10 : 0), a = Math.max(0, a0), b = Math.min(56, a0 + 19); if (b - a > 2) H.caixa(D, ox + (le + 1 + a) * k, oy - (f * hf + 20) * k, (b - a) * k, 19 * k, VED, 0.4, 0.18); } D.texto(ox - 4.5, oy - (f * hf + 10) * k, String(f + 1), 2.5, { al: "C", meio: true }); }
    for (f = 2; f < nf; f += 2) { var yy = oy - (f * hf + 0.5) * k; H.ferro(D, ox + (le - 10) * k, yy, ox + (le + 40) * k, yy, 0.7, COR); D.texto(ox + (le + 60) * k + 2, yy, (f + 1) + "ª JUNTA: TELA", 2.5, { meio: true, cor: COR }); }
    D.texto(ox + (le + 60) * k + 2, oy - 0.5 * k, "1ª JUNTA: ASSENTAMENTO", 2.5, { meio: true });
    notas(x, ["Junta sim, junta não, a partir da terceira. Onde há porta ou janela encostada, a junta que cai no vão fica sem tela.", "Em cima da última fiada não vai tela: ali é a cinta, ou o aperto da vedação."]);

    /* 3. casos: dobrada na face; a prumo */
    x = quadro(2, "3. QUANDO A TELA NÃO ATRAVESSA"); k = Math.min(2, (cw - 86) / 50); ox = x + 14; oy = y0 + 20;
    H.caixa(D, ox, oy, le * k, 30 * k, BLO, 0.4, 0.35); H.caixa(D, ox + le * k, oy, k, 30 * k, MASSA, 1, 0.13); H.caixa(D, ox + (le + 1) * k, oy, 34 * k, 9 * k, VED, 0.4, 0.25); H.caixa(D, ox + (le + 1) * k, oy + 10 * k, 34 * k, 19 * k, VED, 0.4, 0.25);
    H.ferro(D, ox + le * k + 0.5, oy + 9.5 * k, ox + (le + 35) * k, oy + 9.5 * k, 0.7, COR); H.ferro(D, ox + le * k + 0.5, oy + 9.5 * k, ox + le * k + 0.5, oy + 19.5 * k, 0.7, COR); H.ferro(D, ox + (le - 2.7) * k, oy + 11.5 * k, ox + (le + 0.6) * k, oy + 11.5 * k, 1, "#111111");
    D.cota(ox, oy + 9.5 * k, ox, oy + 19.5 * k, 6, "10"); D.chamada(ox + le * k, oy + 11.5 * k, ox + (le + 37) * k, oy + 8 * k, ["PINO COM ARRUELA,", "JUNTO DA DOBRA"], { h: 2.5, dir: 1 }); D.chamada(ox + le * k + 0.5, oy + 18 * k, ox + (le + 37) * k, oy + 24 * k, ["10 CM DOBRADOS", "A 90 GRAUS NA FACE"], { h: 2.5, dir: 1 });
    var y2 = oy + 30 * k + 16, k2 = Math.min(1, (cw - 20) / 120); D.texto(x + 5, y2, "JUNTA EM CIMA DE JUNTA NO MEIO DA PAREDE (DE FRENTE)", 2.5, { peso: 0.2 }); y2 += 5; ox = x + 10;
    for (f = 0; f < 4; f++) for (q = 0; q < 3; q++) { a0 = q * 40 - (f === 0 ? 20 : 0); a = Math.max(0, a0); b = Math.min(119, a0 + 39); H.caixa(D, ox + a * k2, y2 + (3 - f) * 20 * k2, (b - a) * k2, 19 * k2, BLO, 0.4, 0.18); if (f === 0 && q === 2) H.caixa(D, ox + 100 * k2, y2 + 60 * k2, 19 * k2, 19 * k2, BLO, 0.4, 0.18); }
    H.ferro(D, ox, y2 + 39.5 * k2, ox + 79.5 * k2, y2 + 39.5 * k2, 0.7, COR); D.cota(ox, y2 + 79 * k2, ox + 39.5 * k2, y2 + 79 * k2, -5, "40"); D.cota(ox + 39.5 * k2, y2 + 79 * k2, ox + 79.5 * k2, y2 + 79 * k2, -5, "40");
    notas(x, ["Fiadas que não casam, ou parede que já estava pronta: a tela dobra 10 cm na face e prende com pino e arruela, o mais perto possível da dobra.", "Junta em cima de junta: primeiro tentar acertar a medida da parede. Se não der, tela de 80 cm cortada do rolo (malha " + TE.ROLO.malha + ", fio " + TE.ROLO.fio + ", SINAPI " + TE.ROLO.cod + "), junta sim, junta não."]);

    /* a lista e a quantidade */
    var yt = y0 + ch + 8, xt = ar.x + 4, cols = [{ t: "TELA", w: 16 }, { t: "PAVIMENTO", w: 36 }, { t: "PAREDE QUE CHEGA", w: 38 }, { t: "NA PAREDE", w: 26 }, { t: "POR QUE", w: 88 }, { t: "MEDIDA (cm)", w: 28 }, { t: "PEÇAS", w: 16 }, { t: "JUNTAS", w: 58 }], larg = cols.reduce(function (s, q) { return s + q.w; }, 0), max = Math.max(4, Math.floor((ar.y + ar.h - yt - 14) / 5));
    var ln = L.map(function (q) { var t = q.t, j = t.juntas; return [t.n, q.p.nome.toUpperCase(), String(t.nome).toUpperCase(), String(t.nomeCom || "-").toUpperCase(), TE.MOTIVO[t.motivo].toUpperCase() + (t.dobra ? " (DOBRADA)" : ""), (t.rolo ? "80" : "50") + " x " + cm(t.larg), String(j.length), j.length > 5 ? j[0] + "ª, " + j[1] + "ª ... " + j[j.length - 1] + "ª" : j.map(function (v) { return v + "ª"; }).join(", ")]; });
    D.texto(xt, yt + 3, "ONDE VAI CADA TELA", D.E.T.marca, { peso: 0.2 }); D.tabela(xt, yt + 6, cols, ln.slice(0, max), { fs: 2.5, fsc: 2.5, hl: 5 }); if (ln.length > max) { D.textos(xt, yt + 13 + max * 5, ["Mais " + (ln.length - max) + " encontro(s) iguais: o número de cada um está na planta da 2ª fiada."], 2.5, { wmax: larg }); c.avisos.push("Quadro de telas: " + (ln.length - max) + " linha(s) não couberam na folha."); }
    var tot = T().resumo([].concat.apply([], L.map(function (q) { return q.t.ys.map(function () { return q.t; }); }))), xq = xt + larg + 12;
    D.texto(xq, yt + 3, "QUANTIDADE", D.E.T.marca, { peso: 0.2 }); D.tabela(xq, yt + 6, [{ t: "TELA", w: 104 }, { t: "PEÇAS", w: 18 }, { t: "TOTAL", w: 26 }, { t: "SINAPI", w: 22 }], tot.map(function (r) { return [TE.nome(r).toUpperCase(), String(r.n), r.rolo ? r.m2.toFixed(2).replace(".", ",") + " m²" : r.m.toFixed(1).replace(".", ",") + " m", r.cod]; }), { fs: 2.5, fsc: 2.5, hl: 5 });
    D.textos(xq, yt + 20 + tot.length * 5, ["No orçamento, a composição de alvenaria de vedação do SINAPI já traz a tela e o pino: não somar de novo.", "Regras de execução: Thomaz et al. (2009), citado em UFSC (2019). Onde há tela, o cálculo não conta com uma parede ajudando a outra."], 2.5, { wmax: 168 });
    return { escala: "INDICADA" };
  }

  var AlvTelaDet = { dados: dados, folha: folha, COR: COR };
  global.AlvTelaDet = AlvTelaDet;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvTelaDet;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
