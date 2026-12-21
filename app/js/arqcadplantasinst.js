/* =====================================================================
 * arqcadplantasinst.js — AS FOLHAS DE INSTALAÇÕES E FORRO DO CADERNO EXECUTIVO (motor PURO, ES5, sem DOM) — Fase 2A, 20/12/2026.
 *   luminotécnico · mapa elétrico · mapa hidráulico · mapa de ar-condicionado · planta de forro
 * Chamado por js/arqcadplantas.js (o despachante), que entrega as ferramentas comuns (preparar a área, planta base, quadros, cores).
 *
 * TUDO VEM DO MODELO: luminárias (tipo, circuito, comando, comprimento da fita), dispositivos elétricos (tomada, interruptor, altura de montagem),
 * peças das instalações (ralo, caixa sifonada, registro…), louças e equipamentos de ar-condicionado (a pegada da família), forros e lajes.
 * O que o modelo NÃO traz (circuito, altura, pontos de água fria/quente/esgoto de cada louça, dreno, tomada alta) sai "informe" em VERMELHO
 * ou vira pendência na coluna de notas — nunca se chuta altura nem ponto. As cotas de eixo até a alvenaria ficam para a próxima fase.
 *
 * Teste: node tools/test-arq-cadplantas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function PL() { return dep("ArqPlantas", "./arqplantas.js"); }
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function maiusc(s) { return txt(s).toUpperCase(); }
  var VERMELHO = "#c00000", RE_AR = /ar.?condicionado|split|evaporadora|condensadora|cassete|fancoil/i, RE_HID = /bacia|lavatorio|lavat[oó]rio|chuveiro|tanque|pia\b|torneira|ducha|vaso|mictorio|bide|cuba/i;
  var TOL_PAV_PECA = 0.1;   /* folga (m) entre a cota do piso do pavimento e a base da peça */
  var ALT_PADRAO = { baixa: 0.4, media: 1.2 };   /* tomada baixa h=0,40 m e média h=1,20 m (a convenção do caderno); só se escreve a altura quando foge dela */

  /* as camadas do mobiliário ficam CLARAS (fundo) enquanto a folha desenha; volta ao fim */
  function mobiliarioClaro(c, fn) {
    var E = c.E || (c.D && c.D.E), cam = E && E.camadas, salvo = {}, ks = ["ARQ-MOVEL", "ARQ-LOUCA"];
    if (cam) ks.forEach(function (k) { if (cam[k]) { salvo[k] = cam[k]; cam[k] = { mm: cam[k].mm, dash: cam[k].dash, cor: "#c9c9c9" }; } });
    try { return fn(); } finally { if (cam) ks.forEach(function (k) { if (salvo[k]) cam[k] = salvo[k]; }); }
  }
  /* ⚠ PAVIMENTO DA PEÇA DE INSTALAÇÃO (revisão 20/12/2026): a peça só tem x,z,y (cota absoluta) e, às vezes, alturaPiso. A folha hidráulica percorria as peças de
     TODOS os pavimentos e testava só a posição em planta: banheiros sobrepostos em dois pavimentos mostravam o MESMO ponto nas duas folhas, e a cota absoluta
     (pc.y) virava "altura de instalação" no pavimento de cima. Aqui: a BASE da peça (y menos a altura do piso, quando a peça a traz) cai no pavimento cuja cota de
     piso é a maior que não passa dela. Peça sem cota e sem pavimento → null (não se chuta pavimento). Devolve { pav, alt } com alt = altura a partir do piso DAQUELE
     pavimento (alturaPiso gravado, senão o nível deduzido y - cota do piso) ou null → "informe". */
  /* ⚠ ACHADO 1 da revisão adversarial 3 (20/12/2026): a peça mais de 0,10 m ABAIXO do piso do térreo (caixa de inspeção no terreno, a -0,30) caía em "null" e sumia da folha sem aviso.
     O projeto Hidro (HidPavimentos.nivelDaPeca) já resolve isso: (a) a marca `nivelId` ("Atribuir pavimento") manda quando o nível ainda existe e a cota da peça cabe na faixa dele
     (do nível até o PRÓXIMO nível, mais a folga de 0,5 m) — forro/cobertura/terreno/fundação não são pavimento; (b) abaixo do primeiro piso a peça fica no PRIMEIRO pavimento (L[0]).
     O caderno e o projeto hidro não podem discordar do pavimento. HidPavimentos fica fora do contexto do caderno em alguns cargas; aí `nivelMarcado` REPRODUZ a mesma regra
     (mesmos filtros e mesma faixa; o teste prova que as duas concordam). A cota da peça sem marca segue a base (y menos alturaPiso) com 0,10 m de folga (contrato da revisão 2:
     2,80 m → térreo, 2,95 m → superior); a folga de 0,5 m do Hidro não é usada aí porque jogaria a peça a 2,80 m no superior. */
  var FORA_NIVEIS = /terreno|funda|sondag|cobertura|telhado/i, FOLGA_HID = 0.5, TOL_PONTA = 0.005;
  function niveisProjeto(niveis) {
    if (Array.isArray(niveis)) return niveis;
    var E = global.BimEdit; try { var L = E && E.niveisAtuais ? E.niveisAtuais() : null; return Array.isArray(L) ? L : []; } catch (e) { return []; }
  }
  /* a cota do nível marcado na peça, se a marca ainda vale para a cota y da peça (NaN = sem cota: a marca basta); senão null */
  function nivelMarcado(nivelId, y, niveis) {
    if (nivelId == null || nivelId === "") return null;
    var HP = dep("HidPavimentos", "./hidpavimentos.js"), cota = null, i;
    if (HP && HP.faixaDoNivel) {
      var fx = HP.faixaDoNivel(nivelId, niveis);
      if (!fx || !fx.nivel || /forro/i.test(fx.nivel.nome)) return null;
      if (isFinite(y) && !(y >= fx.lo - TOL_PONTA && y < fx.hi + FOLGA_HID - TOL_PONTA)) return null;
      return fx.nivel.cota;
    }
    var n = null, prox = null;
    arr(niveis).forEach(function (q) { if (q && q.id != null && String(q.id) === String(nivelId) && isFinite(+q.elevacao) && !FORA_NIVEIS.test(txt(q.nome)) && !/forro/i.test(txt(q.nome))) n = q; });
    if (!n) return null;
    cota = +n.elevacao;
    arr(niveis).forEach(function (q) { if (!q || !isFinite(+q.elevacao)) return; var c = +q.elevacao; if (c > cota + 0.01 && (prox === null || c < prox)) prox = c; });
    var lo = cota - FOLGA_HID, hi = prox === null ? Infinity : prox - FOLGA_HID;
    if (isFinite(y) && !(y >= lo - TOL_PONTA && y < hi + FOLGA_HID - TOL_PONTA)) return null;
    return Math.round(cota * 1e6) / 1e6;
  }
  function pavDaPeca(pavs, pc, niveis) {
    var P = arr(pavs), y = pc && pc.y != null && pc.y !== "" ? Number(pc.y) : NaN, ap = pc && pc.alturaPiso != null && pc.alturaPiso !== "" && isFinite(Number(pc.alturaPiso)) ? Number(pc.alturaPiso) : null, i, k = -1;
    if (pc && typeof pc.pav === "number" && P[pc.pav]) return { pav: pc.pav, alt: ap != null ? ap : (isFinite(y) ? y - num(P[pc.pav].cota, 0) : null) };
    if (!P.length) return null;
    if (pc && pc.nivelId != null && pc.nivelId !== "") {
      var cm = nivelMarcado(pc.nivelId, y, niveisProjeto(niveis)), dm = Infinity;
      if (cm != null) {
        for (i = 0; i < P.length; i++) { var di = Math.abs(num(P[i].cota, 0) - cm); if (di <= 0.3 && di < dm) { dm = di; k = i; } }   /* o pavimento do caderno que é esse nível (0,3 m = a folga que o modelo usa para juntar pisos) */
        if (k >= 0) return { pav: k, alt: ap != null ? ap : (isFinite(y) ? y - num(P[k].cota, 0) : null) };
      }
      k = -1;
    }
    if (!isFinite(y)) return null;
    var base = ap != null ? y - ap : y;
    for (i = 0; i < P.length; i++) if (base >= num(P[i].cota, 0) - TOL_PAV_PECA) k = i;
    if (k < 0) k = 0;   /* abaixo do primeiro piso (terreno, fundação): fica no primeiro pavimento, como no Hidro (L[0]) — nunca descarta */
    return { pav: k, alt: ap != null ? ap : y - num(P[k].cota, 0) };
  }
  function vivos(L, pav) { return arr(L).filter(function (x) { return x && x.status !== "demolido" && (x.pav == null || x.pav === pav); }); }
  function ambienteDe(c, x, z, pav) { var G = GEO(), r = null; arr(c.depois.ambientes).forEach(function (a) { if (!r && a.pav === pav && G.pontoEmPol([x, z], a.pts)) r = a; }); return r; }
  /* nome + sub sem repetir o que o nome já diz ("Tomada 2P+T" + "2P+T 10 A" = "Tomada 2P+T 10 A", não "2P+T 2P+T 10 A") */
  function nomeSub(nome, sub) {
    var a = txt(nome).replace(/\s+/g, " ").trim(), b = txt(sub).replace(/\s+/g, " ").trim(), ta = a.toLowerCase().split(" "), tb = b.split(" "), i, fora = [];
    for (i = 0; i < tb.length; i++) if (ta.indexOf(tb[i].toLowerCase()) < 0) fora.push(tb[i]);
    return fora.length ? (a + " " + fora.join(" ")).trim() : a;
  }
  /* ⚠ o ponto elétrico vem do CENTRO da caixa, que é o eixo da parede: o símbolo cairia em cima da linha da parede. Desliza para a FACE INTERNA
     (a do lado que tem ambiente), com o raio do símbolo encostado nela. Fora de parede (ponto solto no piso) fica onde está. */
  function naFace(c, pav, x, z, raioM) {
    var best = null;
    arr(c.dados.paredes).forEach(function (w) {
      if (w.pav !== pav || w.muro || w.status === "demolido") return;
      var a = num(w.rotY, 0), ux = Math.cos(a), uz = -Math.sin(a), nx = Math.sin(a), nz = Math.cos(a), dx = x - w.cx, dz = z - w.cz, s = dx * ux + dz * uz, d = dx * nx + dz * nz, h = num(w.espessura, 0) / 2;
      if (Math.abs(s) > num(w.comprimento, 0) / 2 + 0.05 || Math.abs(d) > h + 0.03) return;
      if (!best || Math.abs(d) < best.ad) best = { ad: Math.abs(d), w: w, nx: nx, nz: nz, d: d, h: h, s: s, ux: ux, uz: uz };
    });
    if (!best) return [x, z];
    var passo = best.h + raioM + 0.005, lado = 0, k, sg;
    for (k = 0; k < 2 && !lado; k++) {
      sg = k === 0 ? (best.d >= 0 ? 1 : -1) : (best.d >= 0 ? -1 : 1);
      if (ambienteDe(c, best.w.cx + best.ux * best.s + best.nx * sg * passo, best.w.cz + best.uz * best.s + best.nz * sg * passo, best.w.pav)) lado = sg;
    }
    if (!lado) lado = best.d >= 0 ? 1 : -1;
    return [best.w.cx + best.ux * best.s + best.nx * lado * passo, best.w.cz + best.uz * best.s + best.nz * lado * passo];
  }
  function titulo(D, x, y, t, w) { D.texto(x, y + 3.2, t, 3.4, { negrito: true }); D.linha(x, y + 5, x + DS().largTexto(t, 3.4), y + 5, "MET-TITULO"); void w; return 8; }
  function rotuloLivre(D, x, y, t, h, cor) {
    var w = DS().largTexto(t, h) + 0.6, hh = h * 1.2, cands = [[2.2, -0.2], [-2.2 - w, -0.2], [2.2, 3.4], [-2.2 - w, 3.4], [-w / 2, -3.2], [-w / 2, 5.2]], i;
    for (i = 0; i < cands.length; i++) { var bx = [x + cands[i][0], y + cands[i][1] - hh * 0.8, x + cands[i][0] + w, y + cands[i][1] + hh * 0.3]; if (D.livre(bx, 0.25)) { D.texto(x + cands[i][0], y + cands[i][1], t, h, { cor: cor, semCaixa: false }); return true; } }
    return false;
  }
  /* uma legenda: linhas { amostra: function(x, y), t: texto, q: qtd } */
  function legenda(D, ctx, x, y, w, tit, linhas, vazio) {
    var T = D.E.T, yy = y + titulo(D, x, y, tit);
    linhas.forEach(function (L) {
      if (L.amostra) L.amostra(x + 4, yy + 2.4);
      var t = L.t + (L.q != null ? "  -  " + L.q + " un" : ""), hh = T.tabela, wmax = w - 12; while (DS().largTexto(t, hh) > wmax && hh > 1.5) hh -= 0.1;
      D.texto(x + 11, yy + 2.4, t, hh, { meio: true, cor: L.cor }); yy += 6;
    });
    if (!linhas.length && vazio) { D.texto(x, yy + 2.4, vazio, T.tabela, { cor: VERMELHO }); yy += 6; }
    return yy - y + 2;
  }

  /* ---------------------------------------------------------------- luminotécnico */
  var RE_FITA = /fita|led linear|perfil/i;
  function folhaLumino(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true }), res = b.res, prep = b.prep, M = res.M, Ls = vivos(c.dados.luminarias, p.pav), Es = vivos(c.dados.eletricos, p.pav).filter(function (e) { return e.tipo === "interruptor"; });
      var tipos = {}, semCirc = 0, T = D.E.T;
      try {
        Ls.forEach(function (l) {
          var q = M.P(l.x, l.z), fita = RE_FITA.test(txt(l.kind) + " " + txt(l.nomeFam) + " " + txt(l.nomeTipo)) && l.comprimento > 0, chave = (fita ? "fita|" : "") + txt(l.nomeFam || l.nome) + "|" + txt(l.nomeTipo);
          if (fita) {
            var a = num(l.rotY, 0), hl = l.comprimento * M.k / 2, ux = Math.cos(a), uy = -Math.sin(a);
            D.add('<line x1="' + n(q[0] - ux * hl) + '" y1="' + n(q[1] - uy * hl) + '" x2="' + n(q[0] + ux * hl) + '" y2="' + n(q[1] + uy * hl) + '" stroke="' + K.COR.fitaLed + '" stroke-width="0.8" data-cam="ARQ-LUMINARIA"/>');
            D.sg.push([q[0] - ux * hl, q[1] - uy * hl, q[0] + ux * hl, q[1] + uy * hl]); D.sgc.push("ARQ-LUMINARIA");
          } else {
            var r = /plafon|embutido_quadrado|painel/.test(txt(l.kind)) ? 2.2 : 1.4;
            D.circ(q[0], q[1], r, "ARQ-LUMINARIA"); D.linha(q[0] - r, q[1], q[0] + r, q[1], "ARQ-LUMINARIA"); D.linha(q[0], q[1] - r, q[0], q[1] + r, "ARQ-LUMINARIA");
          }
          var rot = txt(l.circuito) || txt(l.comando);
          if (rot) rotuloLivre(D, q[0], q[1], rot, 1.9, K.COR.luz); else semCirc++;
          var t0 = tipos[chave] || (tipos[chave] = { fita: fita, nome: txt(l.nomeFam || l.nome) + (l.nomeTipo ? " - " + l.nomeTipo : ""), q: 0 }); t0.q++;
        });
        Es.forEach(function (e) {
          var fe = naFace(c, p.pav, e.x, e.z, 1.8 / M.k), q = M.P(fe[0], fe[1]); D.circ(q[0], q[1], 1.6, "ARQ-SIMBOLO"); D.texto(q[0], q[1], "S", 1.9, { al: "C", meio: true, cor: K.COR.chave, semCaixa: true });
          if (txt(e.comandos)) rotuloLivre(D, q[0], q[1], txt(e.comandos), 1.9, K.COR.chave);
        });
        K.rotulosDepois(c, D, M, p.pav);
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
        Object.keys(tipos).forEach(function (k) { var t = tipos[k]; L.push({ amostra: function (xx, yy) { if (t.fita) D.add('<line x1="' + n(xx - 3) + '" y1="' + n(yy) + '" x2="' + n(xx + 3) + '" y2="' + n(yy) + '" stroke="' + K.COR.fitaLed + '" stroke-width="0.8"/>'); else { D.circ(xx, yy, 1.8, "ARQ-LUMINARIA"); D.linha(xx - 1.8, yy, xx + 1.8, yy, "ARQ-LUMINARIA"); D.linha(xx, yy - 1.8, xx, yy + 1.8, "ARQ-LUMINARIA"); } }, t: maiusc(t.nome), q: t.q }); });
        if (Es.length) L.push({ amostra: function (xx, yy) { D.circ(xx, yy, 1.8, "ARQ-SIMBOLO"); D.texto(xx, yy, "S", 1.9, { al: "C", meio: true, cor: K.COR.chave, semCaixa: true }); }, t: "INTERRUPTOR (letra = circuito que aciona)", q: Es.length });
        var h = legenda(D, null, x, y, wq, "LEGENDA LUMINOTÉCNICO", L, "o modelo não traz luminária neste pavimento");
        var yy = y + h + 2, notas = ["Letra e número junto do ponto: circuito (ou comando) que a luminária traz no modelo."];
        if (semCirc) { notas.push(semCirc + " luminária(s) sem circuito no modelo: informe o circuito antes de emitir."); c.avisos.push("Folha " + p.numero + ": " + semCirc + " luminária(s) sem circuito: informe."); }
        K.notaAbaixo(c, D, x, yy, wq - 2, notas);
        void T;
      } finally { prep.restaurar(); }
      return { escala: res.escala };
    });
  }

  /* ---------------------------------------------------------------- mapa elétrico */
  function folhaEletrico(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true }), res = b.res, prep = b.prep, M = res.M, Es = vivos(c.dados.eletricos, p.pav), grupos = {}, semAlt = 0;
      try {
        Es.forEach(function (e) {
          var fe = naFace(c, p.pav, e.x, e.z, 1.8 / M.k), q = M.P(fe[0], fe[1]), alt = e.alt, padrao = alt != null && (Math.abs(alt - ALT_PADRAO.baixa) < 0.011 || Math.abs(alt - ALT_PADRAO.media) < 0.011), cor = K.COR.chave, ch;
          if (e.tipo === "interruptor") { D.circ(q[0], q[1], 1.6, "ARQ-SIMBOLO"); D.texto(q[0], q[1], "S", 1.9, { al: "C", meio: true, cor: cor, semCaixa: true }); }
          else if (e.tipo === "tomada") { D.cheio([[q[0] - 1.7, q[1] + 1.4], [q[0] + 1.7, q[1] + 1.4], [q[0], q[1] - 1.7]], cor); }
          else { D.ret(q[0] - 1.4, q[1] - 1.4, 2.8, 2.8, "ARQ-SIMBOLO"); }
          if (alt != null && !padrao) rotuloLivre(D, q[0], q[1], "h=" + br(alt, 2) + " m", 1.8, "#444"); else if (alt == null) semAlt++;
          ch = e.tipo + "|" + (alt == null ? "?" : Math.round(alt * 100)) + "|" + txt(e.nome) + "|" + txt(e.sub);
          var g = grupos[ch] || (grupos[ch] = { tipo: e.tipo, alt: alt, nome: nomeSub(e.nome, e.sub), q: 0 }); g.q++;
        });
        K.rotulosDepois(c, D, M, p.pav);
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
        Object.keys(grupos).sort().forEach(function (k) {
          var g = grupos[k];
          L.push({ amostra: function (xx, yy) { if (g.tipo === "interruptor") { D.circ(xx, yy, 1.8, "ARQ-SIMBOLO"); D.texto(xx, yy, "S", 1.9, { al: "C", meio: true, cor: K.COR.chave, semCaixa: true }); } else if (g.tipo === "tomada") D.cheio([[xx - 1.8, yy + 1.5], [xx + 1.8, yy + 1.5], [xx, yy - 1.8]], K.COR.chave); else D.ret(xx - 1.5, yy - 1.5, 3, 3, "ARQ-SIMBOLO"); },
            t: maiusc(g.nome) + (g.alt != null ? "  h=" + br(g.alt, 2) + " m" : "  h=informe"), q: g.q, cor: g.alt == null ? VERMELHO : null });
        });
        var h = legenda(D, null, x, y, wq, "LEGENDA PONTOS ELÉTRICOS", L, "o modelo não traz ponto elétrico neste pavimento"), yy = y + h + 2, notas = ["Altura (h) em metros, do piso ao centro da caixa; só aparece ao lado do ponto quando foge de h=0,40 m (tomada baixa) e h=1,20 m (média)."];
        if (semAlt) { notas.push(semAlt + " ponto(s) sem altura de montagem no modelo: informe antes de emitir."); c.avisos.push("Folha " + p.numero + ": " + semAlt + " ponto(s) elétrico(s) sem altura: informe."); }
        K.notaAbaixo(c, D, x, yy, wq - 2, notas);
      } finally { prep.restaurar(); }
      return { escala: res.escala };
    });
  }

  /* ---------------------------------------------------------------- mapa hidráulico */
  var COR_SIS = { agua_fria: "af", agua_quente: "aq", esgoto: "esgoto" };
  function folhaHidro(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true }), res = b.res, prep = b.prep, M = res.M, louças = vivos(c.dados.moveis, p.pav).filter(function (m) { return RE_HID.test(txt(m.famId) + " " + txt(m.nome)); });
      var pecas = arr(c.estadoDepois && c.estadoDepois.instalacoes && c.estadoDepois.instalacoes.pecas).filter(function (pc) { return pc && pc.fase !== "demolido" && pc.sistema !== "eletrica"; }), G = GEO(), tipos = {}, nPec = 0, semAltHid = 0;
      try {
        louças.forEach(function (m) {
          var P = arr(m.pts).map(function (q) { return M.Pp(q); }); if (P.length >= 3) D.poli(P, "ARQ-LOUCA", true);
          var t0 = tipos[m.nome] || (tipos[m.nome] = { q: 0 }); t0.q++;
          var q = M.P(m.x, m.z); rotuloLivre(D, q[0], q[1], maiusc(m.nome).slice(0, 22), 1.7, "#444");
        });
        pecas.forEach(function (pc) {
          var pp = pavDaPeca(c.dados.pavimentos, pc); if (!pp || pp.pav !== p.pav) return;   /* só a peça DESTE pavimento */
          if (pc.x == null || pc.z == null || !isFinite(Number(pc.x)) || !isFinite(Number(pc.z))) return;   /* sem posição não há o que desenhar */
          var ptM = [num(pc.x, 0), num(pc.z, 0)];   /* peça fora de ambiente delimitado, com posição conhecida, também se desenha (a folha de pontos a conta) */
          var q = M.P(ptM[0], ptM[1]), cor = K.COR[COR_SIS[pc.sistema] || "esgoto"];
          D.add('<circle cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" r="1.5" fill="' + cor + '" stroke="#111" stroke-width="0.1" data-cam="ARQ-SIMBOLO"/>'); D.sg.push([q[0] - 1.5, q[1] - 1.5, q[0] + 1.5, q[1] + 1.5]); D.sgc.push("ARQ-SIMBOLO");
          var alt = pp.alt;   /* a partir do piso do pavimento da peça, nunca a cota absoluta */
          if (alt == null) { rotuloLivre(D, q[0], q[1], "h=informe", 1.7, VERMELHO); semAltHid++; }
          else if (alt > 0.01) rotuloLivre(D, q[0], q[1], "h=" + br(alt, 2) + " m", 1.7, "#444");
          var k = txt(pc.peca) + "|" + txt(pc.sistema), t1 = tipos["peça:" + k] || (tipos["peça:" + k] = { q: 0, peca: txt(pc.peca).replace(/_/g, " "), sistema: txt(pc.sistema), cor: cor }); t1.q++; nPec++;
        });
        void G; K.rotulosDepois(c, D, M, p.pav);
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
        Object.keys(tipos).forEach(function (k) {
          var t = tipos[k];
          if (/^peça:/.test(k)) L.push({ amostra: function (xx, yy) { D.add('<circle cx="' + n(xx) + '" cy="' + n(yy) + '" r="1.5" fill="' + t.cor + '" stroke="#111" stroke-width="0.1"/>'); }, t: maiusc(t.peca) + " (" + t.sistema.replace(/_/g, " ").toUpperCase() + ")", q: t.q });
          else L.push({ amostra: function (xx, yy) { D.fundo(xx - 2, yy - 1.5, 4, 3, "#e4e4e4"); D.ret(xx - 2, yy - 1.5, 4, 3, "ARQ-FINA"); }, t: maiusc(k), q: t.q });
        });
        var h = legenda(D, null, x, y, wq, "LEGENDA PONTOS HIDRÁULICOS", L, "o modelo não traz ponto hidráulico neste pavimento"), yy = y + h + 2;
        var notas = ["Cores: água fria azul, água quente vermelha, esgoto cinza. Altura (h) em metros, do piso ao centro, escrita ao lado do ponto quando o modelo a traz.",
          "OBS.: os pontos de água fria, água quente e esgoto de cada louça (e as alturas padrão) o modelo não traz: informe antes de emitir. Aparecem só as peças lançadas nas instalações."];
        if (semAltHid) c.avisos.push("Folha " + p.numero + ": " + semAltHid + " peça(s) hidráulica(s) sem altura e sem cota no modelo: informe.");
        if (louças.length && !nPec) c.avisos.push("Folha " + p.numero + ": há louças e nenhuma peça hidráulica lançada nas instalações: informe os pontos de água e esgoto.");
        K.notaAbaixo(c, D, x, yy, wq - 2, notas, null);
      } finally { prep.restaurar(); }
      return { escala: res.escala };
    });
  }

  /* ---------------------------------------------------------------- ar-condicionado */
  function folhaClima(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true }), res = b.res, prep = b.prep, M = res.M, Ms = vivos(c.dados.moveis, p.pav).filter(function (m) { return RE_AR.test(txt(m.famId) + " " + txt(m.nome) + " " + txt(m.categoria)); }), L = [], i = 0;
      try {
        Ms.forEach(function (m) {
          i++; var P = arr(m.pts).map(function (q) { return M.Pp(q); });
          if (P.length >= 3) { D.cheio(P, "#cfe0f5"); D.poli(P, "ARQ-SIMBOLO", true); }
          var q = M.P(m.x, m.z); D.texto(q[0], q[1], "AC" + i, 1.9, { al: "C", meio: true, cor: K.COR.ar, semCaixa: true });
          var a = ambienteDe(c, m.x, m.z, p.pav), eixo = m.h0 != null && m.h1 != null ? Math.round((m.h0 + m.h1) / 2 * 100) : null;
          L.push(["AC" + i, "1", maiusc(m.nome), eixo != null ? { t: String(eixo) + " cm" } : { t: "informe", cor: VERMELHO }, a ? maiusc(a.nome) : ""]);
        });
        K.rotulosDepois(c, D, M, p.pav);
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, t = QD().tabela(D, x, y, wq, "AR CONDICIONADO", [{ t: "ITEM", f: 0.8 }, { t: "QTD", f: 0.6 }, { t: "ESPECIFICAÇÃO", f: 2.4, al: "E" }, { t: ["ALTURA", "EIXO"], f: 1.1 }, { t: "AMBIENTE", f: 1.6, al: "E" }], L);
        K.notaAbaixo(c, D, x, y + t.h + 4, wq - 2, ["Máquina em retângulo azul, pela pegada da família do modelo; altura do eixo = metade da altura da máquina no modelo.", "O dreno (percurso e ponto) e a tomada alta o modelo não traz: informe antes de emitir."]);
        c.avisos.push("Folha " + p.numero + ": dreno e tomada alta de ar-condicionado: o modelo não traz, informe.");
      } finally { prep.restaurar(); }
      return { escala: res.escala };
    });
  }

  /* ---------------------------------------------------------------- forro */
  var TOM_FORRO = { gesso: "#CFE3F3", madeira: "#D9BE9C", outro: "#DEDEDE" };
  function famForro(tipo) { var t = txt(tipo); return /(gesso|drywall)/i.test(t) ? "gesso" : (/(madeira|ripado|lambri|deck)/i.test(t) ? "madeira" : "outro"); }
  /* ⚠ PAVIMENTO DO FORRO (revisão 20/12/2026): o ArqModelo entrega o forro com ambienteId e SEM pav; tratá-lo como térreo jogava a área e a legenda de um forro do
     pavimento superior na folha do térreo. Ordem: pav gravado → pavimento do AMBIENTE do forro (ambienteId) → null (sem ambiente nem pav: térreo, como antes). */
  function pavDoForro(f, ambientes) { return PL().pavDoForro(f, ambientes); }   /* uma só regra, em js/arqplantas.js */
  function folhaForro(c, D, p, K) {
    var prep = K.preparar(c, { extra: 14 }), G = GEO(), res, Fs = arr(c.depois.forros).filter(function (f) { return f.status !== "demolido" && pavDoForro(f, c.depois.ambientes) === p.pav; });
    try {
      /* ⚠ o desenho de base (ArqPlantas.forro) desenhava TODOS os forros e luminárias e o quadro de forros lê o que ele devolve: com o forro do pavimento superior, o térreo
         mostrava a área dele. Pede-se o filtro por pavimento por opção explícita (porPavimento) — a mesma que a folha "Forro de Gesso" usa; as pranchas comuns não mudam. */
      res = K.F.desenharDef({ id: p.id, tipo: "forro", pav: p.pav, titulo: p.titulo, numero: p.numero, porPavimento: true });
      var M = res.M, tipos = {}, fundos = [];
      Fs.forEach(function (f) {
        var P = arr(f.pts).map(function (q) { return M.Pp(q); }); if (P.length < 3) return;
        var fam = famForro(f.tipo); fundos.push('<polygon points="' + DS().pts(P) + '" fill="' + TOM_FORRO[fam] + '" stroke="none"/>');
        var t = tipos[txt(f.tipo)] || (tipos[txt(f.tipo)] = { fam: fam, area: 0 }); t.area += G.areaPol(arr(f.pts));
      });
      D.s = fundos.concat(D.s);   /* o tom por tipo vai por BAIXO de tudo (as linhas e o texto do forro seguem legíveis) */
      var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
      Object.keys(tipos).forEach(function (k) { var t = tipos[k]; L.push({ amostra: function (xx, yy) { D.fundo(xx - 4, yy - 2, 8, 4, TOM_FORRO[t.fam]); D.ret(xx - 4, yy - 2, 8, 4, "ARQ-FINA"); }, t: maiusc(k || "forro") + "  -  " + br(t.area, 2) + " m\u00b2" }); });
      var h = legenda(D, null, x, y, wq, "LEGENDA FORRO", L, "o modelo não traz forro neste pavimento"), yy = y + h + 2;
      /* LAJE: as lajes do modelo acima deste pavimento */
      var pavs = arr(c.dados.pavimentos), cota = num((pavs[p.pav] || {}).cota, 0), prox = pavs[p.pav + 1] ? num(pavs[p.pav + 1].cota, 1e9) : 1e9;
      var lajes = arr(c.dados.lajes).filter(function (l) { return l.status !== "demolido" && !l.piso && l.topo > cota + 1.5 && l.topo <= prox + 0.5; }), LJ = lajes.map(function (l, i) { return ["L" + (i + 1), br(l.espessura * 100, 0) + " cm", br(l.topo, 2), br(l.area, 2)]; });
      if (!LJ.length) LJ = [[{ t: "informe", cor: VERMELHO }, "", "", ""]];
      var tl = QD().tabela(D, x, yy, wq, "LAJE", [{ t: "ITEM", f: 0.7 }, { t: "ESPESSURA", f: 1.2 }, { t: ["COTA TOPO", "(m)"], f: 1.1 }, { t: ["ÁREA", "(m²)"], f: 1.1, al: "D" }], LJ); yy += tl.h + 4;
      var AP = dep("AcoPranchas", "./acopranchas.js"), T = D.E.T;
      D.texto(prep.xQ, yy + 3, "IMPORTANTE", 4, { negrito: true }); yy += 6;
      AP.quebrar("O nível do forro acabado está na etiqueta do ambiente (H = pé-direito). Conferir as alturas no local, com as instalações passadas, antes de executar. O detalhe da tabica (1:10) o modelo não traz: informe.", T.nota, wq - 2).forEach(function (ln) { D.texto(prep.xQ, yy + T.nota * 0.8, ln, T.nota); yy += T.nota * 1.45; });
      c.avisos.push("Folha " + p.numero + ": detalhe da tabica metálica (1:10): o modelo não traz; informe.");
    } finally { prep.restaurar(); }
    return res;
  }

  function desenhar(c, D, p, K) {
    if (p.tipo === "cp-lumino") return folhaLumino(c, D, p, K);
    if (p.tipo === "cp-eletrico") return folhaEletrico(c, D, p, K);
    if (p.tipo === "cp-hidro") return folhaHidro(c, D, p, K);
    if (p.tipo === "cp-clima") return folhaClima(c, D, p, K);
    if (p.tipo === "cp-forro") return folhaForro(c, D, p, K);
    return { escala: "SEM ESCALA" };
  }

  var ArqCadPlantasInst = { pavDaPeca: pavDaPeca, pavDoForro: pavDoForro, desenhar: desenhar, famForro: famForro, TOM_FORRO: TOM_FORRO, ALT_PADRAO: ALT_PADRAO, nomeSub: nomeSub, naFace: naFace };
  global.ArqCadPlantasInst = ArqCadPlantasInst;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadPlantasInst;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
